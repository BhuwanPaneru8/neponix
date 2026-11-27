import type { FastifyInstance } from "fastify";
import { beforeEach, describe, expect, it } from "vitest";
import { auditLog, items, placements } from "../src/db/schema/index.js";
import { assertKindAllowed, buildTree } from "../src/modules/academics/service.js";
import { buildTestApp } from "./support/app.js";
import { createUser, testDatabaseUrl, useTestDatabase } from "./support/db.js";

describe("syllabus tree rules", () => {
  it("only allows subjects at the top level", () => {
    expect(() => assertKindAllowed("subject", null)).not.toThrow();
    expect(() => assertKindAllowed("topic", null)).toThrow(/Top-level/);
  });

  it("requires children to sit deeper than their parent, allowing skipped levels", () => {
    expect(() => assertKindAllowed("chapter", "subject")).not.toThrow();
    expect(() => assertKindAllowed("chapter", "topic")).toThrow();
    expect(() => assertKindAllowed("unit", "unit")).toThrow();
  });

  it("nests and orders a flat list", () => {
    const base = { curriculumId: "c", kind: "topic" as const, code: "x", titleNe: "x", titleEn: "x" };
    const tree = buildTree([
      { ...base, id: "b", parentId: "root", position: 1 },
      { ...base, id: "root", parentId: null, position: 0, kind: "subject" },
      { ...base, id: "a", parentId: "root", position: 0 },
    ]);
    expect(tree).toHaveLength(1);
    expect(tree[0]!.children.map((c) => c.id)).toEqual(["a", "b"]);
  });
});

describe.skipIf(!testDatabaseUrl)("Studio academics API", () => {
  const ctx = useTestDatabase();
  let app: FastifyInstance;
  let adminId: string;

  beforeEach(async () => {
    adminId = await createUser(ctx.db, "Admin");
    const authorId = await createUser(ctx.db, "Author");
    app = await buildTestApp(ctx.db, {
      admin: { id: adminId, roles: ["academic_admin"] },
      author: { id: authorId, roles: ["author"] },
    });
  });

  const call = (
    user: string | null,
    method: "GET" | "POST" | "PATCH" | "PUT" | "DELETE",
    url: string,
    body?: object,
  ) =>
    app.inject({
      method,
      url: `/v1/studio${url}`,
      ...(user ? { headers: { "x-test-user": user } } : {}),
      ...(body ? { payload: body } : {}),
    });

  async function setupCurriculum() {
    const program = (
      await call("admin", "POST", "/programs", { code: "see-grade-10", nameNe: "एसईई", nameEn: "SEE" })
    ).json();
    const curriculum = (
      await call("admin", "POST", `/programs/${program.id}/curricula`, { versionLabel: "CDC-2078" })
    ).json();
    const node = async (parentId: string | null, kind: string, code: string) =>
      (
        await call("admin", "POST", `/curricula/${curriculum.id}/nodes`, {
          parentId,
          kind,
          code,
          titleNe: code,
          titleEn: code,
        })
      ).json();
    return { program, curriculum, node };
  }

  it("requires sign-in and the right role", async () => {
    expect((await call(null, "GET", "/programs")).statusCode).toBe(401);
    expect((await call("author", "GET", "/programs")).statusCode).toBe(200);
    const res = await call("author", "POST", "/programs", { code: "x", nameNe: "x", nameEn: "x" });
    expect(res.statusCode).toBe(403);
    expect(res.json()).toMatchObject({ code: "forbidden" });
  });

  it("rejects invalid input with problem details", async () => {
    const res = await call("admin", "POST", "/programs", { code: "Bad Code", nameNe: "x", nameEn: "x" });
    expect(res.statusCode).toBe(400);
    expect(res.json()).toMatchObject({ code: "validation_failed" });
  });

  it("creates programs and refuses duplicate codes", async () => {
    await setupCurriculum();
    const dup = await call("admin", "POST", "/programs", { code: "see-grade-10", nameNe: "x", nameEn: "x" });
    expect(dup.statusCode).toBe(409);
    expect(dup.json()).toMatchObject({ code: "program_code_taken" });
  });

  it("activating a curriculum retires the previous active one", async () => {
    const { program, curriculum } = await setupCurriculum();
    const next = (
      await call("admin", "POST", `/programs/${program.id}/curricula`, { versionLabel: "CDC-2082" })
    ).json();
    expect((await call("admin", "POST", `/curricula/${curriculum.id}/activate`)).json().status).toBe(
      "active",
    );
    expect((await call("admin", "POST", `/curricula/${next.id}/activate`)).json().status).toBe("active");
    const list = (await call("admin", "GET", `/programs/${program.id}/curricula`)).json();
    expect(list.map((c: { versionLabel: string; status: string }) => [c.versionLabel, c.status])).toEqual([
      ["CDC-2078", "retired"],
      ["CDC-2082", "active"],
    ]);
    expect((await call("admin", "POST", `/curricula/${curriculum.id}/activate`)).statusCode).toBe(409);
  });

  it("builds a nested, ordered tree and enforces the hierarchy", async () => {
    const { curriculum, node } = await setupCurriculum();
    const maths = await node(null, "subject", "maths");
    const sets = await node(maths.id, "chapter", "sets");
    await node(sets.id, "topic", "venn-diagrams");
    await node(sets.id, "topic", "set-operations");

    const tree = (await call("admin", "GET", `/curricula/${curriculum.id}/tree`)).json();
    expect(tree[0].code).toBe("maths");
    expect(tree[0].children[0].children.map((n: { code: string }) => n.code)).toEqual([
      "venn-diagrams",
      "set-operations",
    ]);

    const bad = await call("admin", "POST", `/curricula/${curriculum.id}/nodes`, {
      parentId: null,
      kind: "topic",
      code: "orphan",
      titleNe: "x",
      titleEn: "x",
    });
    expect(bad.statusCode).toBe(400);
    expect(bad.json().code).toBe("invalid_hierarchy");

    const dup = await call("admin", "POST", `/curricula/${curriculum.id}/nodes`, {
      parentId: maths.id,
      kind: "chapter",
      code: "sets",
      titleNe: "x",
      titleEn: "x",
    });
    expect(dup.statusCode).toBe(409);
  });

  it("reorders and moves nodes, renumbering siblings", async () => {
    const { curriculum, node } = await setupCurriculum();
    const maths = await node(null, "subject", "maths");
    const a = await node(maths.id, "chapter", "a");
    const b = await node(maths.id, "chapter", "b");
    const c = await node(maths.id, "chapter", "c");
    const t = await node(a.id, "topic", "t");

    await call("admin", "POST", `/nodes/${c.id}/move`, { parentId: maths.id, position: 0 });
    let tree = (await call("admin", "GET", `/curricula/${curriculum.id}/tree`)).json();
    expect(tree[0].children.map((n: { code: string; position: number }) => [n.code, n.position])).toEqual([
      ["c", 0],
      ["a", 1],
      ["b", 2],
    ]);

    await call("admin", "POST", `/nodes/${t.id}/move`, { parentId: b.id, position: 0 });
    tree = (await call("admin", "GET", `/curricula/${curriculum.id}/tree`)).json();
    const byCode = Object.fromEntries(
      tree[0].children.map((n: { code: string; children: unknown[] }) => [n.code, n.children.length]),
    );
    expect(byCode).toEqual({ a: 0, b: 1, c: 0 });

    const cycle = await call("admin", "POST", `/nodes/${maths.id}/move`, { parentId: b.id, position: 0 });
    expect(cycle.statusCode).toBe(400);
  });

  it("refuses to delete nodes that have content attached, and deletes subtrees otherwise", async () => {
    const { curriculum, node } = await setupCurriculum();
    const maths = await node(null, "subject", "maths");
    const sets = await node(maths.id, "chapter", "sets");
    const topic = await node(sets.id, "topic", "venn");
    const [item] = await ctx.db.orm.insert(items).values({ kind: "lesson", ownerId: adminId }).returning();
    await ctx.db.orm.insert(placements).values({ nodeId: topic.id, itemId: item!.id, role: "lesson" });

    const blocked = await call("admin", "DELETE", `/nodes/${sets.id}`);
    expect(blocked.statusCode).toBe(409);
    expect(blocked.json().code).toBe("node_in_use");

    await ctx.db.orm.delete(placements);
    expect((await call("admin", "DELETE", `/nodes/${sets.id}`)).statusCode).toBe(204);
    const tree = (await call("admin", "GET", `/curricula/${curriculum.id}/tree`)).json();
    expect(tree[0].children).toEqual([]);
  });

  it("validates spec grids against the exam's program", async () => {
    const { program, node } = await setupCurriculum();
    const maths = await node(null, "subject", "maths");
    const sets = await node(maths.id, "chapter", "sets");
    const exam = (
      await call("admin", "POST", `/programs/${program.id}/exams`, {
        body: "NEB",
        name: "SEE 2083",
        validFrom: "2027-03-01",
        validTo: null,
      })
    ).json();

    const row = {
      subjectNodeId: maths.id,
      areaNodeId: sets.id,
      itemType: "written_saq",
      itemCount: 2,
      marksEach: 2,
    };
    const ok = await call("admin", "PUT", `/exams/${exam.id}/spec-grid`, { rows: [row] });
    expect(ok.statusCode).toBe(200);
    expect(ok.json()).toEqual([row]);

    const notSubject = await call("admin", "PUT", `/exams/${exam.id}/spec-grid`, {
      rows: [{ ...row, subjectNodeId: sets.id }],
    });
    expect(notSubject.statusCode).toBe(400);
    expect(notSubject.json().code).toBe("invalid_spec_row");
  });

  it("records an audit entry for every Studio change", async () => {
    const { node } = await setupCurriculum();
    await node(null, "subject", "maths");
    const actions = (await ctx.db.orm.select({ action: auditLog.action }).from(auditLog)).map(
      (r) => r.action,
    );
    expect(actions).toEqual(expect.arrayContaining(["program.create", "curriculum.create", "node.create"]));
  });
});

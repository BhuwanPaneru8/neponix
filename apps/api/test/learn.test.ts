import type { FastifyInstance } from "fastify";
import { beforeEach, describe, expect, it } from "vitest";
import { buildTestApp } from "./support/app.js";
import { createUser, testDatabaseUrl, useTestDatabase } from "./support/db.js";

const para = (v: string) => [{ type: "paragraph", inlines: [{ t: "text", v }] }];

describe.skipIf(!testDatabaseUrl)("student learning API (L-01–L-04, H-01)", () => {
  const ctx = useTestDatabase();
  let app: FastifyInstance;

  beforeEach(async () => {
    const [author, reviewer, admin] = await Promise.all([
      createUser(ctx.db, "Author"),
      createUser(ctx.db, "Reviewer"),
      createUser(ctx.db, "Admin"),
    ]);
    app = await buildTestApp(ctx.db, {
      author: { id: author, roles: ["author"] },
      reviewer: { id: reviewer, roles: ["reviewer"] },
      admin: { id: admin, roles: ["academic_admin"] },
    });
  });

  const studio = async (user: string, method: "GET" | "POST", url: string, body?: object) => {
    const res = await app.inject({
      method,
      url: `/v1/studio${url}`,
      headers: { "x-test-user": user },
      ...(body ? { payload: body } : {}),
    });
    if (res.statusCode >= 400) throw new Error(`${method} ${url}: ${res.body}`);
    return res.json();
  };
  const student = (url: string, headers: Record<string, string> = {}) =>
    app.inject({ method: "GET", url: `/v1${url}`, headers });

  async function node(curriculumId: string, parentId: string | null, kind: string, code: string) {
    return studio("admin", "POST", `/curricula/${curriculumId}/nodes`, {
      parentId,
      kind,
      code,
      titleNe: `${code} ने`,
      titleEn: code,
    });
  }

  /** Creates, reviews and publishes an item, then places it on a node. */
  async function published(nodeId: string, role: string, item: object) {
    const v = await studio("author", "POST", "/items", item);
    await studio("author", "POST", `/versions/${v.id}/submit`);
    await studio("reviewer", "POST", `/versions/${v.id}/review`, { decision: "approve" });
    await studio("admin", "POST", `/versions/${v.id}/publish`);
    await studio("author", "POST", `/items/${v.itemId}/placements`, { nodeId, role });
    return v;
  }

  const lesson = (title: string) => ({ kind: "lesson", body: { ne: para(`${title} पाठ`) }, meta: { title } });
  const question = (title: string) => ({
    kind: "question",
    questionType: "numeric",
    body: { en: para("2 + 2?") },
    answer: { type: "numeric", value: 4, tolerance: 0, explanation: { en: para("Add them") } },
    meta: { title, marks: 1 },
  });

  async function setup({ activate = true, code = "see" } = {}) {
    const program = await studio("admin", "POST", "/programs", { code, nameNe: "एसईई", nameEn: "SEE" });
    const curriculum = await studio("admin", "POST", `/programs/${program.id}/curricula`, {
      versionLabel: "2078",
    });
    if (activate) await studio("admin", "POST", `/curricula/${curriculum.id}/activate`);
    const maths = await node(curriculum.id, null, "subject", "maths");
    const sets = await node(curriculum.id, maths.id, "chapter", "sets");
    const venn = await node(curriculum.id, sets.id, "topic", "venn");
    const union = await node(curriculum.id, sets.id, "topic", "union");
    return { curriculumId: curriculum.id as string, maths, sets, venn, union };
  }

  it("lists only programs with an active curriculum", async () => {
    await setup({ activate: false, code: "draft-program" });
    expect((await student("/catalog")).json()).toEqual({ programs: [] });
    const { curriculumId } = await setup();
    const catalog = (await student("/catalog")).json();
    expect(catalog.programs).toEqual([
      expect.objectContaining({ curriculumId, versionLabel: "2078", nameEn: "SEE" }),
    ]);
  });

  it("returns the outline with published counts rolled up from topics", async () => {
    const { curriculumId, venn, union } = await setup();
    await published(venn.id, "lesson", lesson("Venn"));
    await published(venn.id, "practice", question("Q1"));
    await published(union.id, "practice", question("Q2"));
    // A draft that is placed must not count.
    const draft = await studio("author", "POST", "/items", lesson("Draft"));
    await studio("author", "POST", `/items/${draft.itemId}/placements`, { nodeId: union.id, role: "lesson" });

    const outline = (await student(`/curricula/${curriculumId}/outline`)).json();
    const maths = outline.subjects[0];
    expect(maths.counts).toEqual({ lessons: 1, notes: 0, examples: 0, practice: 2, resources: 0 });
    const sets = maths.children[0];
    expect(
      sets.children.map((t: { code: string; counts: { practice: number } }) => [t.code, t.counts.practice]),
    ).toEqual([
      ["venn", 1],
      ["union", 1],
    ]);
  });

  it("summarises every class's subjects without their chapter trees (D-154)", async () => {
    const { curriculumId, venn } = await setup();
    await published(venn.id, "practice", question("Q1"));
    const res = await student("/catalog/subjects");
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.programs).toHaveLength(1);
    expect(body.programs[0].program.curriculumId).toBe(curriculumId);
    expect(body.programs[0].subjects).toEqual([
      expect.objectContaining({
        code: "maths",
        chapters: 1,
        topics: 2,
        counts: expect.objectContaining({ practice: 1 }),
      }),
    ]);
    expect(body.programs[0].subjects[0]).not.toHaveProperty("children");
  });

  it("serves a topic page with path, lessons first, worked examples with answers, and no practice keys", async () => {
    const { venn } = await setup();
    await published(venn.id, "note", {
      kind: "note",
      body: { en: para("Key points") },
      meta: { title: "Notes" },
    });
    await published(venn.id, "practice", question("Practice Q"));
    await published(venn.id, "example", question("Worked"));
    await published(venn.id, "lesson", lesson("Venn diagrams"));

    const res = await student(`/nodes/${venn.id}`);
    expect(res.statusCode).toBe(200);
    const page = res.json();
    expect(page.path.map((p: { code: string }) => p.code)).toEqual(["maths", "sets"]);
    expect(page.items.map((i: { role: string }) => i.role)).toEqual(["lesson", "example", "note"]);
    expect(page.items.find((i: { role: string }) => i.role === "example").answer).toMatchObject({ value: 4 });
    expect(JSON.stringify(page)).not.toContain("Practice Q");
    expect(page.node.counts).toEqual({ lessons: 1, notes: 1, examples: 1, practice: 1, resources: 0 });
  });

  it("serves a chapter's notes, worked examples and practice summary in one response (D-075)", async () => {
    const { maths, sets, venn, union } = await setup();
    const note = (title: string) => ({
      kind: "note",
      body: { en: para(`${title} points`) },
      meta: { title },
    });
    await published(union.id, "note", note("Union notes"));
    await published(venn.id, "note", note("Venn notes"));
    await published(venn.id, "lesson", lesson("Venn diagrams"));
    await published(venn.id, "example", question("Worked"));
    await published(venn.id, "practice", {
      ...question("Asked"),
      meta: { title: "Asked", marks: 1, pastPaperRef: "SEE 2079" },
    });
    await published(union.id, "practice", question("Fresh"));

    const res = await student(`/chapters/${sets.id}`);
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.chapter).toMatchObject({ id: sets.id, kind: "chapter" });
    expect(body.path.map((p: { code: string }) => p.code)).toEqual(["maths"]);
    expect(body.topics.map((t: { code: string }) => t.code)).toEqual(["venn", "union"]);
    // Syllabus order, each with its topic: Venn comes before Union.
    expect(body.notes.map((e: { node: { code: string } }) => e.node.code)).toEqual(["venn", "union"]);
    expect(body.examples).toHaveLength(1);
    expect(body.examples[0].item.answer).toMatchObject({ value: 4 });
    expect(body.practice).toEqual({ total: 2, pastPaper: 1 });
    // Lesson bodies and practice questions are not sent: the page stays small.
    const raw = JSON.stringify(body);
    expect(raw).not.toContain("Venn diagrams पाठ");
    expect(raw).not.toContain('"Fresh"');

    // A whole subject is not a chapter.
    expect((await student(`/chapters/${maths.id}`)).statusCode).toBe(404);
    expect((await student("/chapters/00000000-0000-4000-8000-000000000000")).statusCode).toBe(404);
  });

  it("hides archived items, and nodes of draft curricula", async () => {
    const { venn } = await setup();
    const v = await published(venn.id, "lesson", lesson("Old"));
    await studio("admin", "POST", `/items/${v.itemId}/archive`);
    expect((await student(`/nodes/${venn.id}`)).json().items).toEqual([]);

    // A second program with a draft curriculum: its nodes are not visible to students.
    const draft = await setup({ activate: false, code: "draft-program" });
    expect((await student(`/nodes/${draft.venn.id}`)).statusCode).toBe(404);
    expect((await student("/nodes/0190d6c4-1d1f-7000-8000-000000000001")).statusCode).toBe(404);
  });

  it("answers 304 when the client already has the current version", async () => {
    const { curriculumId } = await setup();
    const first = await student(`/curricula/${curriculumId}/outline`);
    expect(first.headers["cache-control"]).toContain("public");
    const etag = first.headers.etag as string;
    expect(etag).toMatch(/^W\//);
    const again = await student(`/curricula/${curriculumId}/outline`, { "if-none-match": etag });
    expect(again.statusCode).toBe(304);
    expect(again.body).toBe("");
  });

  it("accepts mistake reports for published versions only, without an account, rate-limited", async () => {
    const { venn } = await setup();
    const v = await published(venn.id, "lesson", lesson("Venn"));
    const report = (itemVersionId: string, note?: string) =>
      app.inject({
        method: "POST",
        url: "/v1/reports",
        payload: { itemVersionId, reason: "typo", ...(note ? { note } : {}) },
      });
    const ok = await report(v.id, "Second line has a typo");
    expect(ok.statusCode).toBe(201);
    const rows = await ctx.db.sql`select reason, note, status, reporter_user_id from content_reports`;
    expect(rows).toEqual([
      { reason: "typo", note: "Second line has a typo", status: "open", reporter_user_id: null },
    ]);

    const draft = await studio("author", "POST", "/items", lesson("Draft"));
    expect((await report(draft.id)).statusCode).toBe(404);

    let last = 0;
    for (let i = 0; i < 10; i++) last = (await report(v.id)).statusCode;
    expect(last).toBe(429);
  });
});

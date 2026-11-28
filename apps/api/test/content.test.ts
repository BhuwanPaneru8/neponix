import type { FastifyInstance } from "fastify";
import { beforeEach, describe, expect, it } from "vitest";
import { buildTestApp } from "./support/app.js";
import { createUser, testDatabaseUrl, useTestDatabase } from "./support/db.js";

const para = (v: string) => [{ type: "paragraph", inlines: [{ t: "text", v }] }];

const mcq = {
  kind: "question",
  questionType: "mcq",
  body: {
    ne: para("२ + २ = ?"),
    options: [
      { id: "a", ne: [{ t: "text", v: "४" }] },
      { id: "b", ne: [{ t: "text", v: "५" }] },
    ],
  },
  answer: { type: "mcq", correct: "a", explanation: { ne: para("२ र २ जोड्दा ४ हुन्छ") } },
  meta: { marks: 1, difficulty: 1, title: "Addition basics" },
};

describe.skipIf(!testDatabaseUrl)("Studio content API", () => {
  const ctx = useTestDatabase();
  let app: FastifyInstance;

  beforeEach(async () => {
    const [author, author2, reviewer, admin] = await Promise.all([
      createUser(ctx.db, "Author"),
      createUser(ctx.db, "Author 2"),
      createUser(ctx.db, "Reviewer"),
      createUser(ctx.db, "Admin"),
    ]);
    app = await buildTestApp(ctx.db, {
      author: { id: author, roles: ["author"] },
      author2: { id: author2, roles: ["author"] },
      reviewer: { id: reviewer, roles: ["reviewer"] },
      admin: { id: admin, roles: ["academic_admin"] },
      support: { id: admin, roles: ["support"] },
    });
  });

  const call = (user: string, method: "GET" | "POST" | "PATCH" | "DELETE", url: string, body?: object) =>
    app.inject({
      method,
      url: `/v1/studio${url}`,
      headers: { "x-test-user": user },
      ...(body ? { payload: body } : {}),
    });

  async function publishedMcq() {
    const v1 = (await call("author", "POST", "/items", mcq)).json();
    await call("author", "POST", `/versions/${v1.id}/submit`);
    await call("reviewer", "POST", `/versions/${v1.id}/review`, { decision: "approve" });
    await call("admin", "POST", `/versions/${v1.id}/publish`);
    return v1;
  }

  it("runs the full lifecycle: draft → review → approve → publish", async () => {
    const created = await call("author", "POST", "/items", mcq);
    expect(created.statusCode).toBe(201);
    const v1 = created.json();
    expect(v1).toMatchObject({ versionNo: 1, state: "draft" });

    expect((await call("author", "POST", `/versions/${v1.id}/submit`)).json().state).toBe("in_review");
    expect(
      (await call("reviewer", "POST", `/versions/${v1.id}/review`, { decision: "approve" })).json().state,
    ).toBe("approved");
    const published = (await call("admin", "POST", `/versions/${v1.id}/publish`)).json();
    expect(published.state).toBe("published");
    expect(published.publishedAt).not.toBeNull();

    const detail = (await call("author", "GET", `/items/${v1.itemId}`)).json();
    expect(detail.item.publishedVersionId).toBe(v1.id);
    expect(detail.item.latest.title).toBe("Addition basics");
  });

  it("refuses to submit an incomplete question and lists the problems", async () => {
    const v1 = (
      await call("author", "POST", "/items", { ...mcq, answer: { type: "mcq", correct: "z" }, meta: {} })
    ).json();
    const res = await call("author", "POST", `/versions/${v1.id}/submit`);
    expect(res.statusCode).toBe(400);
    expect(res.json().code).toBe("incomplete_item");
    expect(res.json().title).toContain("Mark one of the options as correct");
    expect(res.json().title).toContain("Set the marks");
  });

  it("rejects an answer of the wrong type, and answers on lessons", async () => {
    const wrong = await call("author", "POST", "/items", { ...mcq, answer: { type: "numeric", value: 4 } });
    expect(wrong.json().code).toBe("answer_type_mismatch");
    const lesson = await call("author", "POST", "/items", {
      kind: "lesson",
      answer: { type: "mcq", correct: "a" },
    });
    expect(lesson.statusCode).toBe(400);
  });

  it("enforces two-person verification and role rules", async () => {
    const v1 = (await call("author", "POST", "/items", mcq)).json();
    expect((await call("author2", "PATCH", `/versions/${v1.id}`, { meta: { marks: 2 } })).statusCode).toBe(
      403,
    );
    await call("author", "POST", `/versions/${v1.id}/submit`);

    const selfReview = await call("author", "POST", `/versions/${v1.id}/review`, { decision: "approve" });
    expect(selfReview.statusCode).toBe(403);
    expect(
      (await call("author2", "POST", `/versions/${v1.id}/review`, { decision: "approve" })).json().code,
    ).toBe("forbidden");
    expect((await call("support", "POST", "/items", mcq)).statusCode).toBe(403);
    expect((await call("reviewer", "POST", `/versions/${v1.id}/publish`)).json().code).toBe(
      "invalid_transition",
    );

    // An admin who edits someone else's draft becomes lastEditedBy and cannot review it themselves.
    const v2 = (await call("author", "POST", "/items", mcq)).json();
    expect((await call("admin", "PATCH", `/versions/${v2.id}`, { meta: { marks: 2 } })).statusCode).toBe(200);
    await call("author", "POST", `/versions/${v2.id}/submit`);
    const editedReview = await call("admin", "POST", `/versions/${v2.id}/review`, { decision: "approve" });
    expect(editedReview.statusCode).toBe(403);
    expect(editedReview.json().code).toBe("self_review");
  });

  it("locks submitted versions and requires a comment when requesting changes", async () => {
    const v1 = (await call("author", "POST", "/items", mcq)).json();
    await call("author", "POST", `/versions/${v1.id}/submit`);
    expect((await call("author", "PATCH", `/versions/${v1.id}`, { meta: { marks: 2 } })).statusCode).toBe(
      409,
    );

    const noComment = await call("reviewer", "POST", `/versions/${v1.id}/review`, {
      decision: "changes_requested",
    });
    expect(noComment.json().code).toBe("comment_required");
    const back = await call("reviewer", "POST", `/versions/${v1.id}/review`, {
      decision: "changes_requested",
      comment: "Explain why 5 is wrong",
      checklist: { accurate: true, clear: false },
    });
    expect(back.json().state).toBe("changes_requested");
    expect(
      (await call("author", "PATCH", `/versions/${v1.id}`, { meta: { marks: 1, title: "Fixed" } }))
        .statusCode,
    ).toBe(200);

    const reviews = (await call("author", "GET", `/versions/${v1.id}/reviews`)).json();
    expect(reviews).toHaveLength(1);
    expect(reviews[0]).toMatchObject({
      decision: "changes_requested",
      checklist: { accurate: true, clear: false },
    });
  });

  it("corrects a published item through a new version, keeping one published version", async () => {
    const v1 = await publishedMcq();
    const v2 = (await call("author2", "POST", `/items/${v1.itemId}/versions`)).json();
    expect(v2).toMatchObject({ versionNo: 2, state: "draft", body: mcq.body });
    expect((await call("author2", "POST", `/items/${v1.itemId}/versions`)).json().code).toBe(
      "version_in_progress",
    );

    await call("author2", "PATCH", `/versions/${v2.id}`, { meta: { ...mcq.meta, difficulty: 2 } });
    await call("author2", "POST", `/versions/${v2.id}/submit`);
    await call("reviewer", "POST", `/versions/${v2.id}/review`, { decision: "approve" });
    await call("admin", "POST", `/versions/${v2.id}/publish`);

    const detail = (await call("admin", "GET", `/items/${v1.itemId}`)).json();
    expect(detail.item.publishedVersionId).toBe(v2.id);
    expect(detail.versions.map((v: { versionNo: number; state: string }) => [v.versionNo, v.state])).toEqual([
      [2, "published"],
      [1, "archived"],
    ]);
  });

  it("archives a published item", async () => {
    const v1 = await publishedMcq();
    const archived = (await call("admin", "POST", `/items/${v1.itemId}/archive`)).json();
    expect(archived).toMatchObject({ publishedVersionId: null, latest: { state: "archived" } });
    expect(archived.archivedAt).not.toBeNull();
    expect((await call("admin", "POST", `/items/${v1.itemId}/archive`)).json().code).toBe("not_published");
  });

  it("shows reviewers a queue of others' work, oldest first", async () => {
    const a = (await call("author", "POST", "/items", mcq)).json();
    const b = (await call("author2", "POST", "/items", mcq)).json();
    await call("author", "POST", `/versions/${a.id}/submit`);
    await call("author2", "POST", `/versions/${b.id}/submit`);
    const queue = (await call("reviewer", "GET", "/review-queue")).json();
    expect(queue.map((i: { id: string }) => i.id)).toEqual([a.itemId, b.itemId]);
    const ownQueue = (await call("author", "GET", "/review-queue")).json();
    expect(ownQueue.map((i: { id: string }) => i.id)).toEqual([b.itemId]);
  });

  it("lists items with filters and cursor pagination", async () => {
    for (let i = 0; i < 3; i++) await call("author", "POST", "/items", mcq);
    await call("author", "POST", "/items", { kind: "lesson", body: { ne: para("पाठ") } });
    const page1 = (await call("admin", "GET", "/items?kind=question&limit=2")).json();
    expect(page1.items).toHaveLength(2);
    expect(page1.nextCursor).not.toBeNull();
    const page2 = (
      await call("admin", "GET", `/items?kind=question&limit=2&cursor=${page1.nextCursor}`)
    ).json();
    expect(page2.items).toHaveLength(1);
    expect(page2.nextCursor).toBeNull();
    const ids = new Set([...page1.items, ...page2.items].map((i: { id: string }) => i.id));
    expect(ids.size).toBe(3);
    expect((await call("admin", "GET", "/items?state=draft")).json().items).toHaveLength(4);
    const badCursor = Buffer.from("2026-01-01T00:00:00.000Z|not-a-uuid").toString("base64url");
    const badRes = await call("admin", "GET", `/items?cursor=${badCursor}`);
    expect(badRes.statusCode).toBe(400);
    expect(badRes.json().code).toBe("invalid_cursor");
  });

  it("places one item under several nodes without copying it", async () => {
    const program = (
      await call("admin", "POST", "/programs", { code: "see", nameNe: "एसईई", nameEn: "SEE" })
    ).json();
    const curriculum = (
      await call("admin", "POST", `/programs/${program.id}/curricula`, { versionLabel: "v1" })
    ).json();
    const mk = async (parentId: string | null, kind: string, code: string) =>
      (
        await call("admin", "POST", `/curricula/${curriculum.id}/nodes`, {
          parentId,
          kind,
          code,
          titleNe: code,
          titleEn: code,
        })
      ).json();
    const maths = await mk(null, "subject", "maths");
    const t1 = await mk(maths.id, "topic", "t1");
    const t2 = await mk(maths.id, "topic", "t2");

    const item = (await call("author", "POST", "/items", mcq)).json();
    expect(
      (await call("author", "POST", `/items/${item.itemId}/placements`, { nodeId: t1.id, role: "practice" }))
        .statusCode,
    ).toBe(201);
    await call("author", "POST", `/items/${item.itemId}/placements`, { nodeId: t2.id, role: "practice" });
    const dup = await call("author", "POST", `/items/${item.itemId}/placements`, {
      nodeId: t1.id,
      role: "practice",
    });
    expect(dup.json().code).toBe("already_placed");
    const missing = await call("author", "POST", `/items/${item.itemId}/placements`, {
      nodeId: "00000000-0000-4000-8000-000000000000",
      role: "practice",
    });
    expect(missing.json().code).toBe("invalid_node");

    const ofItem = (await call("author", "GET", `/items/${item.itemId}/placements`)).json();
    expect(ofItem.map((p: { nodeId: string }) => p.nodeId).sort()).toEqual([t1.id, t2.id].sort());

    const atT1 = (await call("author", "GET", `/nodes/${t1.id}/placements`)).json();
    expect(atT1).toHaveLength(1);
    expect(atT1[0].item.id).toBe(item.itemId);

    expect(
      (await call("author", "DELETE", `/items/${item.itemId}/placements/${t1.id}/practice`)).statusCode,
    ).toBe(204);
    expect((await call("author", "GET", `/nodes/${t1.id}/placements`)).json()).toEqual([]);
    expect((await call("author", "GET", `/nodes/${t2.id}/placements`)).json()).toHaveLength(1);
  });

  it("validates block content structurally", async () => {
    const res = await call("author", "POST", "/items", {
      kind: "lesson",
      body: { ne: [{ type: "script", src: "x" }] },
    });
    expect(res.statusCode).toBe(400);
    expect(res.json().code).toBe("validation_failed");
  });

  it("lets reviewers and support triage student mistake reports while blocking plain authors", async () => {
    const v1 = await publishedMcq();
    const reportRes = await app.inject({
      method: "POST",
      url: "/v1/reports",
      payload: { itemVersionId: v1.id, reason: "wrong_answer", note: "Option B is better" },
    });
    expect(reportRes.statusCode).toBe(201);
    const { id: reportId } = reportRes.json();

    const list = await call("reviewer", "GET", "/content-reports?status=open");
    expect(list.statusCode).toBe(200);
    expect(list.json()).toHaveLength(1);
    expect(list.json()[0]).toMatchObject({ id: reportId, itemTitle: "Addition basics", status: "open" });

    expect(
      (await call("author", "PATCH", `/content-reports/${reportId}`, { status: "confirmed" })).statusCode,
    ).toBe(403);
    const resolved = await call("support", "PATCH", `/content-reports/${reportId}`, { status: "resolved" });
    expect(resolved.statusCode).toBe(200);
    expect(resolved.json()).toMatchObject({ status: "resolved" });
    expect((await call("reviewer", "GET", "/content-reports/counts")).json()).toMatchObject({
      open: 0,
      resolved: 1,
    });
  });
});

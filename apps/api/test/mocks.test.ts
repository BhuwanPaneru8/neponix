import type { FastifyInstance } from "fastify";
import { beforeEach, describe, expect, it } from "vitest";
import { buildTestApp } from "./support/app.js";
import { createUser, testDatabaseUrl, useTestDatabase } from "./support/db.js";

const para = (v: string) => [{ type: "paragraph", inlines: [{ t: "text", v }] }];

describe.skipIf(!testDatabaseUrl)("mock papers and timed submission (C-07, P-08)", () => {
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

  const studio = async (
    user: string,
    method: "GET" | "POST" | "PUT" | "PATCH",
    url: string,
    body?: object,
  ) => {
    const res = await app.inject({
      method,
      url: `/v1/studio${url}`,
      headers: { "x-test-user": user },
      ...(body ? { payload: body } : {}),
    });
    return res;
  };

  async function publishItem(nodeId: string, item: object) {
    const created = (await studio("author", "POST", "/items", item)).json();
    await studio("author", "POST", `/versions/${created.id}/submit`);
    await studio("reviewer", "POST", `/versions/${created.id}/review`, { decision: "approve" });
    await studio("admin", "POST", `/versions/${created.id}/publish`);
    await studio("author", "POST", `/items/${created.itemId}/placements`, { nodeId, role: "practice" });
    return created as { id: string; itemId: string };
  }

  const mcq = (title: string) => ({
    kind: "question",
    questionType: "mcq",
    body: {
      en: para(`${title}?`),
      options: [
        { id: "a", en: [{ t: "text", v: "4" }] },
        { id: "b", en: [{ t: "text", v: "5" }] },
      ],
    },
    answer: { type: "mcq", correct: "a", explanation: { en: para("Secret explanation") } },
    meta: { title, marks: 1 },
  });

  const saq = (title: string) => ({
    kind: "question",
    questionType: "written_saq",
    body: { en: para(`${title} working`) },
    answer: {
      type: "written_saq",
      modelAnswer: { en: para("Secret model working") },
      scheme: [
        { step: { en: para("Step 1") }, marks: 2 },
        { step: { en: para("Step 2") }, marks: 2 },
      ],
    },
    meta: { title, marks: 4 },
  });

  it("enforces spec grid on publish, omits keys before submit, and grades atomically on submit", async () => {
    const program = (
      await studio("admin", "POST", "/programs", { code: "see", nameNe: "एसईई", nameEn: "SEE" })
    ).json();
    const cur = (
      await studio("admin", "POST", `/programs/${program.id}/curricula`, { versionLabel: "2081" })
    ).json();
    await studio("admin", "POST", `/curricula/${cur.id}/activate`);
    const mkNode = async (parentId: string | null, kind: string, code: string) =>
      (
        await studio("admin", "POST", `/curricula/${cur.id}/nodes`, {
          parentId,
          kind,
          code,
          titleNe: code,
          titleEn: code,
        })
      ).json();

    const maths = await mkNode(null, "subject", "maths");
    const sets = await mkNode(maths.id, "chapter", "sets");
    const venn = await mkNode(sets.id, "topic", "venn");

    const exam = (
      await studio("admin", "POST", `/programs/${program.id}/exams`, {
        body: "NEB",
        name: "SEE Compulsory Maths",
        validFrom: "2026-01-01",
        validTo: null,
      })
    ).json();

    await studio("admin", "PUT", `/exams/${exam.id}/spec-grid`, {
      rows: [
        { subjectNodeId: maths.id, areaNodeId: null, itemType: "mcq", itemCount: 1, marksEach: 1 },
        { subjectNodeId: maths.id, areaNodeId: sets.id, itemType: "written_saq", itemCount: 1, marksEach: 4 },
      ],
    });

    const q1 = await publishItem(venn.id, mcq("MCQ 1"));
    const q2 = await publishItem(venn.id, saq("SAQ 1"));

    const draft = (
      await studio("admin", "POST", "/mocks", {
        examId: exam.id,
        subjectNodeId: maths.id,
        titleNe: "नमुना सेट १",
        titleEn: "Model Set 1",
        durationMin: 180,
      })
    ).json();

    // Missing items fails spec-grid validation on publish.
    expect((await studio("admin", "POST", `/mocks/${draft.id}/publish`)).statusCode).toBe(400);

    await studio("admin", "PUT", `/mocks/${draft.id}/items`, {
      items: [
        { itemId: q1.itemId, section: "Group A", position: 0 },
        { itemId: q2.itemId, section: "Group B", position: 1 },
      ],
    });

    const pub = await studio("admin", "POST", `/mocks/${draft.id}/publish`);
    expect(pub.statusCode).toBe(200);
    expect(pub.json().specCheck.valid).toBe(true);

    // Public list & fetch omit answer keys completely (SR-5).
    const pubList = await app.inject({ method: "GET", url: "/v1/mocks" });
    expect(pubList.statusCode).toBe(200);
    expect(pubList.json()).toHaveLength(1);

    const detail = await app.inject({ method: "GET", url: `/v1/mocks/${draft.id}` });
    expect(detail.statusCode).toBe(200);
    const rawDetail = detail.body;
    expect(rawDetail).not.toContain("Secret explanation");
    expect(rawDetail).not.toContain("Secret model working");

    // Atomic submit reveals keys + grades objective answers cleanly.
    const submitRes = await app.inject({
      method: "POST",
      url: `/v1/mocks/${draft.id}/submit`,
      payload: { answers: [{ versionId: q1.id, answer: { type: "mcq", choice: "a" } }] },
    });
    expect(submitRes.statusCode).toBe(200);
    const graded = submitRes.json();
    expect(graded).toMatchObject({ totalMarks: 5, autoScore: 1, autoMax: 1, selfMax: 4 });
    expect(graded.items[0]).toMatchObject({ correct: true, score: 1, maxScore: 1 });
    expect(graded.items[1].answer.modelAnswer).toBeTruthy();
  });
});

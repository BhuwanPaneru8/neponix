import type { FastifyInstance } from "fastify";
import { beforeEach, describe, expect, it } from "vitest";
import { buildTestApp } from "./support/app.js";
import { createUser, testDatabaseUrl, useTestDatabase } from "./support/db.js";

const para = (v: string) => [{ type: "paragraph", inlines: [{ t: "text", v }] }];

describe.skipIf(!testDatabaseUrl)("practice API (P-01–P-04)", () => {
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
  const check = (versionId: string, answer: object) =>
    app.inject({ method: "POST", url: "/v1/practice/check", payload: { versionId, answer } });

  async function published(nodeId: string, item: object, role = "practice") {
    const v = await studio("author", "POST", "/items", item);
    await studio("author", "POST", `/versions/${v.id}/submit`);
    await studio("reviewer", "POST", `/versions/${v.id}/review`, { decision: "approve" });
    await studio("admin", "POST", `/versions/${v.id}/publish`);
    await studio("author", "POST", `/items/${v.itemId}/placements`, { nodeId, role });
    return v as { id: string; itemId: string };
  }

  const mcq = (title: string, difficulty?: number) => ({
    kind: "question",
    questionType: "mcq",
    body: {
      en: para(`${title}?`),
      options: [
        { id: "a", en: [{ t: "text", v: "4" }] },
        { id: "b", en: [{ t: "text", v: "5" }] },
      ],
    },
    answer: {
      type: "mcq",
      correct: "a",
      whyWrong: { b: { en: para("Count again") } },
      explanation: { en: para("2+2=4") },
    },
    meta: { title, marks: 1, ...(difficulty !== undefined ? { difficulty } : {}) },
  });
  const written = {
    kind: "question",
    questionType: "written_saq",
    body: { en: para("Find n(A∪B)") },
    answer: {
      type: "written_saq",
      modelAnswer: { en: para("30") },
      scheme: [
        { step: { en: para("Formula") }, marks: 1 },
        { step: { en: para("Answer") }, marks: 1 },
      ],
    },
    meta: { title: "Written", marks: 2 },
  };

  async function setup() {
    const program = await studio("admin", "POST", "/programs", {
      code: "see",
      nameNe: "एसईई",
      nameEn: "SEE",
    });
    const c = await studio("admin", "POST", `/programs/${program.id}/curricula`, { versionLabel: "2078" });
    await studio("admin", "POST", `/curricula/${c.id}/activate`);
    const node = (parentId: string | null, kind: string, code: string) =>
      studio("admin", "POST", `/curricula/${c.id}/nodes`, {
        parentId,
        kind,
        code,
        titleNe: code,
        titleEn: code,
      });
    const subject = await node(null, "subject", "maths");
    const chapter = await node(subject.id, "chapter", "sets");
    const t1 = await node(chapter.id, "topic", "t1");
    const t2 = await node(chapter.id, "topic", "t2");
    return { chapter, t1, t2 };
  }

  it("serves topic and chapter sets in syllabus order, without answer keys", async () => {
    const { chapter, t1, t2 } = await setup();
    await published(t2.id, mcq("Second topic"));
    await published(t1.id, mcq("First topic"));
    await published(t1.id, mcq("Example"), "example");

    const topic = (await app.inject({ method: "GET", url: `/v1/nodes/${t1.id}/practice` })).json();
    expect(topic.questions.map((q: { meta: { title: string } }) => q.meta.title)).toEqual(["First topic"]);

    const res = await app.inject({ method: "GET", url: `/v1/nodes/${chapter.id}/practice` });
    expect(res.headers.etag).toBeTruthy();
    const cached = await app.inject({
      method: "GET",
      url: `/v1/nodes/${chapter.id}/practice`,
      headers: { "if-none-match": `"other", ${res.headers.etag}` },
    });
    expect(cached.statusCode).toBe(304);
    const set = res.json();
    expect(set.questions.map((q: { meta: { title: string } }) => q.meta.title)).toEqual([
      "First topic",
      "Second topic",
    ]);
    const raw = JSON.stringify(set);
    expect(raw).not.toContain("correct");
    expect(raw).not.toContain("Count again");
    expect(set.questions[0].body.options).toHaveLength(2);
  });

  it("deduplicates reused questions placed under multiple topics in a chapter", async () => {
    const { chapter, t1, t2 } = await setup();
    const shared = await published(t1.id, mcq("Shared"));
    await studio("author", "POST", `/items/${shared.itemId}/placements`, { nodeId: t2.id, role: "practice" });
    const set = (await app.inject({ method: "GET", url: `/v1/nodes/${chapter.id}/practice` })).json();
    expect(set.questions).toHaveLength(1);
  });

  it("marks answers and only then reveals the key and explanations", async () => {
    const { t1 } = await setup();
    const v = await published(t1.id, mcq("Add"));
    const wrong = (await check(v.id, { type: "mcq", choice: "b" })).json();
    expect(wrong).toMatchObject({ correct: false, score: 0, maxScore: 1, answer: { correct: "a" } });
    expect(wrong.answer.whyWrong.b).toBeTruthy();
    expect((await check(v.id, { type: "mcq", choice: "a" })).json()).toMatchObject({
      correct: true,
      score: 1,
    });
  });

  it("reveals the scheme for written items, for self-marking", async () => {
    const { t1 } = await setup();
    const v = await published(t1.id, written);
    const res = (await check(v.id, { type: "written", reveal: true })).json();
    expect(res).toMatchObject({ correct: null, score: 0, maxScore: 2 });
    expect(res.answer.scheme).toHaveLength(2);
    expect((await check(v.id, { type: "mcq", choice: "a" })).statusCode).toBe(400);
  });

  it("never marks drafts, and still marks a version replaced by a correction", async () => {
    const { t1 } = await setup();
    const draft = await studio("author", "POST", "/items", mcq("Draft"));
    expect((await check(draft.id, { type: "mcq", choice: "a" })).statusCode).toBe(404);

    const v = await published(t1.id, mcq("Corrected"));
    const v2 = await studio("author", "POST", `/items/${v.itemId}/versions`);
    await studio("author", "POST", `/versions/${v2.id}/submit`);
    await studio("reviewer", "POST", `/versions/${v2.id}/review`, { decision: "approve" });
    await studio("admin", "POST", `/versions/${v2.id}/publish`);
    // The old version was seen by students mid-session, so it can still be checked.
    expect((await check(v.id, { type: "mcq", choice: "a" })).json().correct).toBe(true);
    expect((await check(v.id, { type: "mcq", choice: "" })).statusCode).toBe(400);

    // Once archived, the item is withdrawn and its keys are no longer revealed.
    await studio("admin", "POST", `/items/${v.itemId}/archive`);
    expect((await check(v.id, { type: "mcq", choice: "a" })).statusCode).toBe(404);
  });

  it("serves current versions for retrying mistakes, in the requested order", async () => {
    const { t1 } = await setup();
    const a = await published(t1.id, mcq("A"));
    const b = await published(t1.id, mcq("B"));
    const res = await app.inject({ method: "GET", url: `/v1/practice/items?ids=${b.itemId},${a.itemId}` });
    expect(res.json().questions.map((q: { meta: { title: string } }) => q.meta.title)).toEqual(["B", "A"]);
    expect((await app.inject({ method: "GET", url: "/v1/practice/items?ids=nope" })).statusCode).toBe(400);
  });

  it("interleaves revision questions across weak/due topics without revealing keys", async () => {
    const { t1, t2 } = await setup();
    await published(t1.id, mcq("T1-1"));
    await published(t1.id, mcq("T1-2"));
    await published(t2.id, mcq("T2-1"));
    const unknown = "00000000-0000-4000-8000-000000000999";

    const res = await app.inject({
      method: "GET",
      url: `/v1/practice/revision?nodes=${t1.id},${unknown},${t2.id}`,
    });
    expect(res.statusCode).toBe(200);
    const set = res.json();
    expect(set.questions.map((q: { meta: { title: string } }) => q.meta.title)).toEqual([
      "T1-1",
      "T2-1",
      "T1-2",
    ]);
    expect(JSON.stringify(set)).not.toContain("Count again");
    expect((await app.inject({ method: "GET", url: "/v1/practice/revision?nodes=bad" })).statusCode).toBe(
      400,
    );
  });

  it("builds a smart test from the bank, by difficulty and the learner's history, without keys (D-138)", async () => {
    const { t1, t2 } = await setup();
    const easy = await published(t1.id, { ...mcq("Easy"), meta: { title: "Easy", marks: 1, difficulty: 1 } });
    const hard = await published(t1.id, { ...mcq("Hard"), meta: { title: "Hard", marks: 1, difficulty: 5 } });
    await published(t1.id, { ...mcq("Medium"), meta: { title: "Medium", marks: 1, difficulty: 3 } });
    const wrong = await published(t2.id, {
      ...mcq("Wrong before"),
      meta: { title: "Wrong before", marks: 1 },
    });
    const build = (body: object) => app.inject({ method: "POST", url: "/v1/practice/build", payload: body });
    const long = Math.floor(Date.now() / 1000) - 86_400;
    const history = [{ i: wrong.itemId, a: 2, c: 0, s: 0, l: 0, t: long }];

    // Counts only (count 0): what the chosen places hold for this learner.
    const preview = await build({ nodes: [t1.id, t2.id], count: 0, history });
    expect(preview.statusCode).toBe(200);
    expect(preview.json()).toEqual({
      questions: [],
      pool: {
        total: 4,
        easy: 1,
        medium: 2,
        hard: 1,
        fresh: 3,
        practised: 1,
        mistakes: 1,
        due: 1,
        matched: 4,
      },
    });

    const smart = (await build({ nodes: [t1.id, t2.id], count: 4, history })).json();
    expect(smart.questions).toHaveLength(4);
    expect(JSON.stringify(smart)).not.toContain("Count again");
    // The mistake is in, labelled as one; easier questions come first.
    expect(smart.questions.find((q: { itemId: string }) => q.itemId === wrong.itemId)).toMatchObject({
      reason: "mistake",
      nodeId: t2.id,
    });
    expect(smart.questions[0].itemId).toBe(easy.itemId);
    expect(smart.questions.at(-1).itemId).toBe(hard.itemId);

    const hardOnly = (await build({ nodes: [t1.id], count: 10, difficulty: ["hard"], focus: "all" })).json();
    expect(
      hardOnly.questions.map((q: { itemId: string; difficulty: string }) => [q.itemId, q.difficulty]),
    ).toEqual([[hard.itemId, "hard"]]);
    const mistakes = (await build({ nodes: [t1.id, t2.id], count: 10, focus: "mistakes", history })).json();
    expect(mistakes.questions.map((q: { itemId: string }) => q.itemId)).toEqual([wrong.itemId]);

    // Bad requests are refused; unknown places are not found.
    expect((await build({ nodes: [t1.id], count: 101 })).statusCode).toBe(400);
    expect((await build({ nodes: [t1.id], count: 5, focus: "everything" })).statusCode).toBe(400);
    expect((await build({ nodes: [t1.id], count: 5, history: [{ i: "x" }] })).statusCode).toBe(400);
    expect((await build({ nodes: ["00000000-0000-4000-8000-000000000999"], count: 5 })).statusCode).toBe(404);
  });

  it("builds a student's own test from chosen chapters, mixed across them, without keys (D-133)", async () => {
    const { t1, t2 } = await setup();
    for (const title of ["A1", "A2", "A3", "A4"]) await published(t1.id, mcq(title));
    await published(t2.id, mcq("B1"));
    const res = await app.inject({
      method: "GET",
      url: `/v1/practice/custom?nodes=${t1.id},${t2.id}&count=5`,
    });
    expect(res.statusCode).toBe(200);
    const titles: string[] = res.json().questions.map((q: { meta: { title: string } }) => q.meta.title);
    expect(titles).toHaveLength(5);
    // The small topic still gets its question, in the first round.
    expect(titles.slice(0, 2)).toContain("B1");
    expect(new Set(titles).size).toBe(5);
    expect(JSON.stringify(res.json())).not.toContain("Count again");
    // Never more than exist; asking for fewer than 5 or more than 100 is refused.
    const small = await app.inject({ method: "GET", url: `/v1/practice/custom?nodes=${t2.id}&count=20` });
    expect(small.json().questions).toHaveLength(1);
    expect(
      (await app.inject({ method: "GET", url: `/v1/practice/custom?nodes=${t1.id}&count=101` })).statusCode,
    ).toBe(400);
    expect((await app.inject({ method: "GET", url: "/v1/practice/custom?nodes=bad" })).statusCode).toBe(400);
    expect(
      (
        await app.inject({
          method: "GET",
          url: "/v1/practice/custom?nodes=00000000-0000-4000-8000-000000000999",
        })
      ).statusCode,
    ).toBe(404);
  });

  it("filters smart custom tests by difficulty and practice status, and previews pool counts (D-135)", async () => {
    const { t1, t2 } = await setup();
    const easyMastered = await published(t1.id, mcq("EasyMastered", 1));
    await published(t1.id, mcq("MediumUnseen", 3));
    const hardWrong = await published(t2.id, mcq("HardWrong", 5));

    const history = [
      {
        itemId: easyMastered.itemId,
        attempts: 1,
        wrongCount: 0,
        lastCorrect: true,
        lastAnsweredAt: "2026-12-08T10:00:00.000Z",
      },
      {
        itemId: hardWrong.itemId,
        attempts: 1,
        wrongCount: 2,
        lastCorrect: false,
        lastAnsweredAt: "2026-12-08T10:00:00.000Z",
      },
    ];

    const preview = await app.inject({
      method: "POST",
      url: "/v1/practice/custom/preview",
      payload: { nodes: [t1.id, t2.id], history },
    });
    expect(preview.statusCode).toBe(200);
    expect(preview.json()).toEqual({
      total: 3,
      byDifficulty: { easy: 1, medium: 1, hard: 1 },
      byStatus: { unseen: 1, practiced: 2, mistakes: 1 },
    });

    const hardRes = await app.inject({
      method: "POST",
      url: "/v1/practice/custom",
      payload: { nodes: [t1.id, t2.id], count: 10, difficulty: "hard", status: "all", history },
    });
    expect(hardRes.statusCode).toBe(200);
    expect(hardRes.json().questions.map((q: { meta: { title: string } }) => q.meta.title)).toEqual([
      "HardWrong",
    ]);

    const unseenRes = await app.inject({
      method: "POST",
      url: "/v1/practice/custom",
      payload: { nodes: [t1.id, t2.id], count: 10, difficulty: "all", status: "unseen", history },
    });
    expect(unseenRes.statusCode).toBe(200);
    expect(unseenRes.json().questions.map((q: { meta: { title: string } }) => q.meta.title)).toEqual([
      "MediumUnseen",
    ]);
  });
});

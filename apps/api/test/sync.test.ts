import { randomUUID } from "node:crypto";
import type { FastifyInstance } from "fastify";
import { beforeEach, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";
import { createAcademicsService } from "../src/modules/academics/service.js";
import { createAuth } from "../src/modules/identity/auth.js";
import { createOrUpdateStaff } from "../src/modules/identity/staff.js";
import { createCrowdStats } from "../src/modules/sync/service.js";
import { tempMediaStorage } from "./support/app.js";
import { testDatabaseUrl, useTestDatabase } from "./support/db.js";

const ORIGIN = "http://localhost:5183";

describe.skipIf(!testDatabaseUrl)("learner sync", () => {
  const ctx = useTestDatabase();
  let app: FastifyInstance;
  let cookie: string;

  beforeEach(async () => {
    const { resolver, routes } = createAuth({
      db: ctx.db,
      secret: "test-secret-that-is-at-least-32-characters-long",
      baseURL: "http://localhost:4010",
      trustedOrigins: [ORIGIN],
      environment: "test",
      requireEmailVerification: false,
    });
    app = await buildApp({
      config: { LOG_LEVEL: "silent", CORS_ORIGINS: [ORIGIN], APP_VERSION: "test", NODE_ENV: "test" },
      db: ctx.db,
      auth: resolver,
      authRoutes: routes,
      mediaStorage: tempMediaStorage(),
    });
    const res = await app.inject({
      method: "POST",
      url: "/v1/auth/sign-up/email",
      headers: { origin: ORIGIN, "content-type": "application/json" },
      payload: {
        phoneNumber: "9800000001",
        email: "ram@example.com",
        password: "correct-horse-battery-staple",
        name: "Ram",
      },
    });
    const raw = res.headers["set-cookie"];
    cookie = (Array.isArray(raw) ? raw : raw ? [raw] : []).map((c) => c.split(";")[0]).join("; ");
    await push({}, "/v1/consents", { kind: "terms", version: "2026-v1", grantedBy: "self", birthYear: 2004 });
  });

  function push(body: object, url = "/v1/sync", payload?: object) {
    return app.inject({
      method: "POST",
      url,
      headers: { cookie, origin: ORIGIN, "content-type": "application/json" },
      payload: payload ?? { sessions: [], topicCompletions: [], ...body },
    });
  }

  // Regression: a JS Date in a raw SQL fragment was sent as "Fri Nov 20 2026 …" and every
  // topic-completion push failed with 500.
  it("stores topic completions, and the most recent change wins", async () => {
    const nodeId = randomUUID();
    const first = await push({ topicCompletions: [{ nodeId, completedAt: "2026-11-20T08:00:00.000Z" }] });
    expect(first.statusCode).toBe(200);
    expect(first.json().acceptedCompletions).toBe(1);

    // Un-marking it later is accepted…
    const removed = await push({
      topicCompletions: [
        { nodeId, completedAt: "2026-11-20T08:00:00.000Z", removedAt: "2026-11-21T08:00:00.000Z" },
      ],
    });
    expect(removed.json().acceptedCompletions).toBe(1);

    // …but an older copy from another phone does not overwrite it.
    const stale = await push({ topicCompletions: [{ nodeId, completedAt: "2026-11-19T08:00:00.000Z" }] });
    expect(stale.statusCode).toBe(200);
    expect(stale.json().acceptedCompletions).toBe(0);

    const pulled = await app.inject({ method: "GET", url: "/v1/sync", headers: { cookie } });
    expect(pulled.json().topicCompletions).toEqual([
      { nodeId, completedAt: "2026-11-20T08:00:00.000Z", removedAt: "2026-11-21T08:00:00.000Z" },
    ]);
  });

  it("keeps a day's 'today' practice session (D-078)", async () => {
    const id = randomUUID();
    const res = await push({
      sessions: [
        {
          id,
          kind: "today",
          nodeId: null,
          titleNe: "आजको अभ्यास",
          titleEn: "Today's practice",
          startedAt: "2026-11-30T08:00:00.000Z",
          finishedAt: "2026-11-30T08:09:00.000Z",
          responses: [],
        },
      ],
    });
    expect(res.statusCode).toBe(200);
    const pulled = await app.inject({ method: "GET", url: "/v1/sync", headers: { cookie } });
    expect(pulled.json().sessions.map((s: { id: string; kind: string }) => [s.id, s.kind])).toEqual([
      [id, "today"],
    ]);
  });

  it("counts how learners answer each question, for difficulty, without saying who (D-138)", async () => {
    const itemId = randomUUID();
    const versionId = randomUUID();
    const answer = (score: number, marking: "auto" | "self") => ({
      id: randomUUID(),
      itemId,
      versionId,
      questionType: marking === "auto" ? "mcq" : "written_saq",
      score,
      maxScore: 1,
      marking,
      answeredAt: "2026-11-30T08:01:00.000Z",
      nodeId: null,
    });
    const res = await push({
      sessions: [
        {
          id: randomUUID(),
          kind: "custom",
          nodeId: null,
          titleNe: "",
          titleEn: "Your test",
          startedAt: "2026-11-30T08:00:00.000Z",
          finishedAt: "2026-11-30T08:09:00.000Z",
          responses: [answer(1, "auto"), answer(1, "auto"), answer(0, "auto"), answer(0, "self")],
        },
      ],
    });
    expect(res.statusCode).toBe(200);
    const stats = await createCrowdStats(ctx.db)([itemId, randomUUID()]);
    // Self-marked answers do not count; an unanswered question has no entry.
    expect([...stats]).toEqual([[itemId, { attempts: 3, correct: 2 }]]);
  });

  it("keeps saved topics and chapters, and the newest save or un-save wins (D-080)", async () => {
    const admin = await createOrUpdateStaff(ctx.db, {
      email: "admin-sync@example.com",
      password: "correct-horse-battery-staple",
      name: "Admin",
      roles: ["academic_admin"],
    });
    const academics = createAcademicsService(ctx.db);
    const prog = await academics.createProgram(admin.userId, {
      code: "see-sync",
      nameNe: "एसईई",
      nameEn: "SEE",
    });
    const curr = await academics.createCurriculum(admin.userId, prog.id, { versionLabel: "CDC" });
    const subj = await academics.createNode(admin.userId, curr.id, {
      parentId: null,
      kind: "subject",
      code: "maths",
      titleNe: "गणित",
      titleEn: "Maths",
    });
    const ch = await academics.createNode(admin.userId, curr.id, {
      parentId: subj.id,
      kind: "chapter",
      code: "sets",
      titleNe: "समूह",
      titleEn: "Sets",
    });
    const nodeId = ch.id;
    const unknownNodeId = randomUUID();

    await push({
      saved: [
        { nodeId, kind: "chapter", savedAt: "2026-11-20T08:00:00.000Z" },
        { nodeId: unknownNodeId, kind: "topic", savedAt: "2026-11-20T08:00:00.000Z" },
      ],
    });
    // Unknown saved nodeIds are pruned before storage (SR-13).
    const afterFirstPush = (await app.inject({ method: "GET", url: "/v1/sync", headers: { cookie } })).json();
    expect(afterFirstPush.saved).toEqual([{ nodeId, kind: "chapter", savedAt: "2026-11-20T08:00:00.000Z" }]);

    // Un-saved later on one phone…
    await push({
      saved: [
        {
          nodeId,
          kind: "chapter",
          savedAt: "2026-11-20T08:00:00.000Z",
          removedAt: "2026-11-21T08:00:00.000Z",
        },
      ],
    });
    // …an older copy from another phone does not bring it back.
    await push({ saved: [{ nodeId, kind: "chapter", savedAt: "2026-11-19T08:00:00.000Z" }] });
    const pulled = (await app.inject({ method: "GET", url: "/v1/sync", headers: { cookie } })).json();
    expect(pulled.saved).toEqual([
      { nodeId, kind: "chapter", savedAt: "2026-11-20T08:00:00.000Z", removedAt: "2026-11-21T08:00:00.000Z" },
    ]);
    // Apps from before saved items existed still sync.
    expect((await push({}, "/v1/sync", { sessions: [], topicCompletions: [] })).statusCode).toBe(200);
    // A kind the server does not know is refused.
    expect(
      (await push({ saved: [{ nodeId, kind: "lesson", savedAt: "2026-11-22T08:00:00.000Z" }] })).statusCode,
    ).toBe(400);
  });
});

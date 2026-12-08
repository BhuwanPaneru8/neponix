import { randomUUID } from "node:crypto";
import type { FastifyInstance } from "fastify";
import { beforeEach, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";
import { auditLog } from "../src/db/schema/index.js";
import { createAcademicsService } from "../src/modules/academics/service.js";
import { createAuth } from "../src/modules/identity/auth.js";
import { createOrUpdateStaff } from "../src/modules/identity/staff.js";
import { tempMediaStorage } from "./support/app.js";
import { testDatabaseUrl, useTestDatabase } from "./support/db.js";

const ORIGIN = "http://localhost:5183";
const PASSWORD = "correct-horse-battery-staple";

/** D-066: learners can download everything the server holds about them, and delete it. */
describe.skipIf(!testDatabaseUrl)("learner data export and account deletion", () => {
  const ctx = useTestDatabase();
  let app: FastifyInstance;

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
  });

  const cookieOf = (res: { headers: Record<string, unknown> }) => {
    const raw = res.headers["set-cookie"] as string | string[] | undefined;
    const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
    return list.map((c) => c.split(";")[0]).join("; ");
  };
  const json = { origin: ORIGIN, "content-type": "application/json" };

  async function signUpLearnerWithProgress() {
    const res = await app.inject({
      method: "POST",
      url: "/v1/auth/sign-up/email",
      headers: json,
      payload: {
        phoneNumber: "9800000001",
        email: "asha@example.com",
        password: PASSWORD,
        name: "Asha Thapa",
      },
    });
    expect(res.statusCode).toBe(200);
    const cookie = cookieOf(res);
    const post = (url: string, payload: object) =>
      app.inject({ method: "POST", url, headers: { ...json, cookie }, payload });
    await post("/v1/consents", { kind: "terms", version: "2026-v1", grantedBy: "self", birthYear: 2005 });
    const admin = await createOrUpdateStaff(ctx.db, {
      email: "admin-export@example.com",
      password: PASSWORD,
      name: "Admin",
      roles: ["academic_admin"],
    });
    const academics = createAcademicsService(ctx.db);
    const prog = await academics.createProgram(admin.userId, {
      code: "see-exp",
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
    const topic = await academics.createNode(admin.userId, curr.id, {
      parentId: subj.id,
      kind: "topic",
      code: "venn",
      titleNe: "भेन चित्र",
      titleEn: "Venn",
    });
    const sessionId = randomUUID();
    const push = await post("/v1/sync", {
      sessions: [
        {
          id: sessionId,
          kind: "topic",
          nodeId: topic.id,
          titleNe: "समूह",
          titleEn: "Sets",
          startedAt: "2026-11-20T08:00:00.000Z",
          finishedAt: "2026-11-20T08:10:00.000Z",
          responses: [
            {
              id: randomUUID(),
              itemId: randomUUID(),
              versionId: randomUUID(),
              questionType: "mcq",
              score: 1,
              maxScore: 1,
              marking: "auto",
              answeredAt: "2026-11-20T08:05:00.000Z",
              nodeId: null,
            },
          ],
        },
      ],
      topicCompletions: [{ nodeId: topic.id, completedAt: "2026-11-20T08:11:00.000Z" }],
      saved: [{ nodeId: topic.id, kind: "topic", savedAt: "2026-11-20T08:12:00.000Z" }],
      prefs: { schoolName: "Shree Janata Secondary School" },
    });
    expect(push.statusCode).toBe(200);
    return { cookie, sessionId, post };
  }

  it("exports the account, profile, consents and full practice history as a download", async () => {
    const { cookie, sessionId } = await signUpLearnerWithProgress();
    expect((await app.inject({ method: "GET", url: "/v1/me/export" })).statusCode).toBe(401);

    const res = await app.inject({ method: "GET", url: "/v1/me/export", headers: { cookie } });
    expect(res.statusCode).toBe(200);
    expect(res.headers["content-disposition"]).toMatch(
      /^attachment; filename="neponix-my-data-\d{4}-\d{2}-\d{2}\.json"$/,
    );
    expect(res.headers["cache-control"]).toBe("no-store");
    const data = res.json();
    expect(data).toMatchObject({
      format: "neponix-account-export",
      version: 1,
      // The mobile number is the learner's data too (D-131, D-136).
      account: { name: "Asha Thapa", email: "asha@example.com", phoneNumber: "+9779800000001" },
      profile: { birthYear: 2005, schoolName: "Shree Janata Secondary School" },
      consents: [{ kind: "terms", grantedBy: "self" }],
      classrooms: [],
    });
    expect(data.practice.sessions).toHaveLength(1);
    expect(data.practice.sessions[0]).toMatchObject({ id: sessionId, responses: [{ score: 1 }] });
    expect(data.practice.topicCompletions).toHaveLength(1);
    expect(data.practice.saved).toHaveLength(1);
    // Never any credential material.
    expect(res.body).not.toMatch(/password|scrypt|session_token/i);
  });

  it("deletes the account and every learner record only with the current password", async () => {
    const { cookie } = await signUpLearnerWithProgress();
    const [row] = await ctx.db.sql<{ id: string }[]>`select id from users where email = 'asha@example.com'`;
    const userId = row?.id ?? "";
    expect(userId).not.toBe("");
    const del = (payload: object) =>
      app.inject({ method: "POST", url: "/v1/auth/delete-user", headers: { ...json, cookie }, payload });

    expect((await del({})).statusCode).toBe(400);
    expect((await del({ password: "wrong-password-123" })).statusCode).toBeGreaterThanOrEqual(400);
    expect((await ctx.db.sql`select 1 from users where id = ${userId}`).length).toBe(1);

    expect((await del({ password: PASSWORD })).statusCode).toBe(200);

    for (const table of [
      "users",
      "profiles",
      "consents",
      "sessions",
      "accounts",
      "learner_sessions",
      "learner_responses",
      "learner_topic_progress",
      "learner_saved",
    ]) {
      const col = table === "users" ? "id" : "user_id";
      const rows = await ctx.db.sql.unsafe(`select 1 from ${table} where ${col} = $1`, [userId]);
      expect(rows.length, `${table} still has rows`).toBe(0);
    }
    // The old session is dead and the password no longer works.
    expect((await app.inject({ method: "GET", url: "/v1/consents", headers: { cookie } })).statusCode).toBe(
      401,
    );
    const signIn = await app.inject({
      method: "POST",
      url: "/v1/auth/sign-in/email",
      headers: json,
      payload: { email: "asha@example.com", password: PASSWORD },
    });
    expect(signIn.statusCode).toBe(401);

    // The audit trail keeps what happened but no longer points at the person (D-035).
    const audits = await ctx.db.orm.select().from(auditLog);
    expect(audits.some((a) => a.actorUserId === userId)).toBe(false);
    expect(audits.find((a) => a.action === "account.deleted")).toMatchObject({
      actorUserId: null,
      targetId: userId,
    });
  });

  it("refuses to let a staff account delete itself", async () => {
    await createOrUpdateStaff(ctx.db, {
      email: "t@example.com",
      name: "T",
      roles: ["teacher"],
      password: PASSWORD,
    });
    const signIn = await app.inject({
      method: "POST",
      url: "/v1/auth/sign-in/email",
      headers: json,
      payload: { email: "t@example.com", password: PASSWORD },
    });
    const res = await app.inject({
      method: "POST",
      url: "/v1/auth/delete-user",
      headers: { ...json, cookie: cookieOf(signIn) },
      payload: { password: PASSWORD },
    });
    expect(res.statusCode).toBe(403);
    expect((await ctx.db.sql`select 1 from users where email = 't@example.com'`).length).toBe(1);
  });
});

import { randomUUID } from "node:crypto";
import type { FastifyInstance } from "fastify";
import { beforeEach, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";
import { createAcademicsService } from "../src/modules/academics/service.js";
import { createAuth } from "../src/modules/identity/auth.js";
import { createOrUpdateStaff } from "../src/modules/identity/staff.js";
import { tempMediaStorage } from "./support/app.js";
import { testDatabaseUrl, useTestDatabase } from "./support/db.js";

const ORIGIN = "http://localhost:5186";
const PASSWORD = "correct-horse-battery-staple";

describe.skipIf(!testDatabaseUrl)("Classrooms, suspended sign-in block & public notices", () => {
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

  async function signIn(email: string, password = PASSWORD): Promise<string> {
    const res = await app.inject({
      method: "POST",
      url: "/v1/auth/sign-in/email",
      headers: { origin: ORIGIN, "content-type": "application/json" },
      payload: { email, password },
    });
    expect(res.statusCode).toBe(200);
    const raw = res.headers["set-cookie"];
    const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
    return list.map((c) => c.split(";")[0]).join("; ");
  }

  it("blocks suspended users cleanly on sign-in and serves only active public notices", async () => {
    const owner = await createOrUpdateStaff(ctx.db, {
      email: "owner@studio.test",
      name: "Super Admin",
      roles: ["owner"],
      password: PASSWORD,
    });
    const teacher = await createOrUpdateStaff(ctx.db, {
      email: "t1@studio.test",
      name: "Teacher One",
      roles: ["teacher"],
      password: PASSWORD,
    });

    const ownerCookie = await signIn("owner@studio.test");

    // Publish 1 active and 1 paused notice
    await app.inject({
      method: "POST",
      url: "/v1/studio/ops/notices",
      headers: { cookie: ownerCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: {
        titleNe: "सक्रिय सूचना",
        titleEn: "Active Notice",
        bodyNe: "पढाइ जारी राख्नुहोस्।",
        bodyEn: "Keep practising!",
        tone: "info",
        active: true,
      },
    });
    await app.inject({
      method: "POST",
      url: "/v1/studio/ops/notices",
      headers: { cookie: ownerCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: {
        titleNe: "लुकाइएको",
        titleEn: "Hidden Notice",
        bodyNe: "छैन।",
        bodyEn: "Paused.",
        tone: "warning",
        active: false,
      },
    });

    const pubNotices = await app.inject({ method: "GET", url: "/v1/notices" });
    expect(pubNotices.statusCode).toBe(200);
    expect(pubNotices.json()).toHaveLength(1);
    expect(pubNotices.json()[0].titleEn).toBe("Active Notice");

    // Suspend teacher -> sign-in returns 403 directly
    const susp = await app.inject({
      method: "POST",
      url: `/v1/studio/admin/staff/${teacher.userId}/suspend`,
      headers: { cookie: ownerCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { reason: "Testing block" },
    });
    expect(susp.statusCode).toBe(200);

    const blockedSignIn = await app.inject({
      method: "POST",
      url: "/v1/auth/sign-in/email",
      headers: { origin: ORIGIN, "content-type": "application/json" },
      payload: { email: "t1@studio.test", password: PASSWORD },
    });
    expect(blockedSignIn.statusCode).toBe(403);
    expect(owner.userId).toBeTruthy();
  });

  it("supports teacher classroom creation, ownership isolation, student join codes, and assignment tracking", async () => {
    const admin = await createOrUpdateStaff(ctx.db, {
      email: "admin@studio.test",
      name: "Admin",
      roles: ["academic_admin"],
      password: PASSWORD,
    });
    await createOrUpdateStaff(ctx.db, {
      email: "t1@studio.test",
      name: "Teacher One",
      roles: ["teacher"],
      password: PASSWORD,
    });
    await createOrUpdateStaff(ctx.db, {
      email: "t2@studio.test",
      name: "Teacher Two",
      roles: ["teacher"],
      password: PASSWORD,
    });

    const academics = createAcademicsService(ctx.db);
    const prog = await academics.createProgram(admin.userId, {
      code: "see-10",
      nameNe: "एसईई १०",
      nameEn: "SEE Grade 10",
    });
    const curr = await academics.createCurriculum(admin.userId, prog.id, { versionLabel: "CDC-2078" });
    await academics.activateCurriculum(admin.userId, curr.id);
    const maths = await academics.createNode(admin.userId, curr.id, {
      parentId: null,
      kind: "subject",
      code: "maths",
      titleNe: "गणित",
      titleEn: "Mathematics",
    });
    const ch = await academics.createNode(admin.userId, curr.id, {
      parentId: maths.id,
      kind: "chapter",
      code: "sets",
      titleNe: "समूह",
      titleEn: "Sets",
    });

    const t1Cookie = await signIn("t1@studio.test");
    const t2Cookie = await signIn("t2@studio.test");
    const adminCookie = await signIn("admin@studio.test");

    // Teacher 1 creates classroom & chapter assignment
    const created = await app.inject({
      method: "POST",
      url: "/v1/studio/classrooms",
      headers: { cookie: t1Cookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { programId: prog.id, name: "Grade 10 Section A" },
    });
    expect(created.statusCode).toBe(201);
    const cls = created.json();
    expect(cls.joinCode).toHaveLength(6);

    const opensAt = "2026-12-02T04:15:00.000Z";
    const dueAt = "2026-12-05T12:15:00.000Z";
    const assign = await app.inject({
      method: "POST",
      url: `/v1/studio/classrooms/${cls.id}/assignments`,
      headers: { cookie: t1Cookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { title: "Complete Sets Practice", nodeId: ch.id, opensAt, dueAt },
    });
    expect(assign.statusCode).toBe(201);
    expect(assign.json()).toMatchObject({ opensAt, dueAt });

    // An opening time after (or equal to) the due date is refused with 400.
    const invalidWindow = await app.inject({
      method: "POST",
      url: `/v1/studio/classrooms/${cls.id}/assignments`,
      headers: { cookie: t1Cookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { title: "Bad window", nodeId: ch.id, opensAt: dueAt, dueAt: opensAt },
    });
    expect(invalidWindow.statusCode).toBe(400);

    // An assignment with only opensAt, only dueAt, or neither is also valid.
    expect(
      (
        await app.inject({
          method: "POST",
          url: `/v1/studio/classrooms/${cls.id}/assignments`,
          headers: { cookie: t1Cookie, origin: ORIGIN, "content-type": "application/json" },
          payload: { title: "Scheduled start only", nodeId: ch.id, opensAt },
        })
      ).statusCode,
    ).toBe(201);
    expect(
      (
        await app.inject({
          method: "POST",
          url: `/v1/studio/classrooms/${cls.id}/assignments`,
          headers: { cookie: t1Cookie, origin: ORIGIN, "content-type": "application/json" },
          payload: { title: "Anytime practice", nodeId: ch.id },
        })
      ).statusCode,
    ).toBe(201);

    // Work from another program cannot be assigned to this class.
    const other = await academics.createProgram(admin.userId, {
      code: "neb-11",
      nameNe: "कक्षा ११",
      nameEn: "Grade 11",
    });
    const otherCurr = await academics.createCurriculum(admin.userId, other.id, { versionLabel: "2080" });
    const otherSubject = await academics.createNode(admin.userId, otherCurr.id, {
      parentId: null,
      kind: "subject",
      code: "physics",
      titleNe: "भौतिक",
      titleEn: "Physics",
    });
    const foreign = await app.inject({
      method: "POST",
      url: `/v1/studio/classrooms/${cls.id}/assignments`,
      headers: { cookie: t1Cookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { title: "Wrong program", nodeId: otherSubject.id },
    });
    expect(foreign.statusCode).toBe(404);

    // Teachers never see the platform-wide learner directory or company overview; admins do.
    for (const url of ["/v1/studio/admin/learners", "/v1/studio/ops/overview"]) {
      expect((await app.inject({ method: "GET", url, headers: { cookie: t1Cookie } })).statusCode).toBe(403);
      expect((await app.inject({ method: "GET", url, headers: { cookie: adminCookie } })).statusCode).toBe(
        200,
      );
    }

    // Teacher 2 cannot inspect Teacher 1's classroom (403); Admin CAN (200)
    expect(
      (
        await app.inject({
          method: "GET",
          url: `/v1/studio/classrooms/${cls.id}`,
          headers: { cookie: t2Cookie },
        })
      ).statusCode,
    ).toBe(403);
    expect(
      (
        await app.inject({
          method: "GET",
          url: `/v1/studio/classrooms/${cls.id}`,
          headers: { cookie: adminCookie },
        })
      ).statusCode,
    ).toBe(200);

    // Student signs up, joins via 6-char code (lowercase works), sees assignment
    const signUp = await app.inject({
      method: "POST",
      url: "/v1/auth/sign-up/email",
      headers: { origin: ORIGIN, "content-type": "application/json" },
      payload: {
        phoneNumber: "9800000001",
        name: "Suman Rai",
        email: "suman@student.test",
        password: PASSWORD,
      },
    });
    expect(signUp.statusCode).toBe(200);
    const studentCookie = await signIn("suman@student.test");
    // Joining a class shares progress with a teacher, so the learner declares their age first (adult here).
    await app.inject({
      method: "POST",
      url: "/v1/consents",
      headers: { cookie: studentCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { kind: "terms", version: "2026-v1", grantedBy: "self", birthYear: 2005 },
    });

    const joined = await app.inject({
      method: "POST",
      url: "/v1/classrooms/join",
      headers: { cookie: studentCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { joinCode: cls.joinCode.toLowerCase() },
    });
    expect(joined.statusCode).toBe(200);
    expect(joined.json()).toHaveLength(1);
    const setsAssignment = joined
      .json()[0]
      .assignments.find((a: { title: string }) => a.title === "Complete Sets Practice");
    expect(setsAssignment).toMatchObject({
      title: "Complete Sets Practice",
      opensAt,
      dueAt,
      completed: false,
    });

    // Learner syncs one session in this class's program (see-10, 1/1) and one in another (neb-11, 0/1).
    const synced = await app.inject({
      method: "POST",
      url: "/v1/sync",
      headers: { cookie: studentCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: {
        sessions: [
          {
            id: randomUUID(),
            kind: "topic",
            nodeId: ch.id,
            titleNe: "समूह",
            titleEn: "Sets",
            startedAt: "2026-12-01T10:00:00.000Z",
            finishedAt: "2026-12-01T10:05:00.000Z",
            responses: [
              {
                id: randomUUID(),
                itemId: randomUUID(),
                versionId: randomUUID(),
                questionType: "mcq",
                score: 1,
                maxScore: 1,
                marking: "auto",
                answeredAt: "2026-12-01T10:02:00.000Z",
                nodeId: ch.id,
              },
            ],
          },
          {
            id: randomUUID(),
            kind: "topic",
            nodeId: otherSubject.id,
            titleNe: "भौतिक",
            titleEn: "Physics",
            startedAt: "2026-12-02T10:00:00.000Z",
            finishedAt: "2026-12-02T10:05:00.000Z",
            responses: [
              {
                id: randomUUID(),
                itemId: randomUUID(),
                versionId: randomUUID(),
                questionType: "mcq",
                score: 0,
                maxScore: 1,
                marking: "auto",
                answeredAt: "2026-12-02T10:02:00.000Z",
                nodeId: otherSubject.id,
              },
            ],
          },
        ],
        topicCompletions: [],
      },
    });
    expect(synced.statusCode).toBe(200);

    // Teacher 1 sees student in roster with stats scoped to see-10 only (excluding neb-11), never email.
    const detail = await app.inject({
      method: "GET",
      url: `/v1/studio/classrooms/${cls.id}`,
      headers: { cookie: t1Cookie },
    });
    expect(detail.statusCode).toBe(200);
    expect(
      detail.json().assignments.find((a: { title: string }) => a.title === "Complete Sets Practice"),
    ).toMatchObject({ opensAt, dueAt });
    expect(detail.json().members).toHaveLength(1);
    expect(detail.json().members[0]).toMatchObject({
      name: "Suman Rai",
      sessionCount: 1,
      responsesCount: 1,
      accuracyPct: 100,
    });
    expect(detail.json().members[0].lastActiveAt).toBeTruthy();
    expect(detail.json().members[0]).not.toHaveProperty("email");
  });
});

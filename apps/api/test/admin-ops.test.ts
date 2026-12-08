import type { FastifyInstance } from "fastify";
import { beforeEach, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";
import { createAuth } from "../src/modules/identity/auth.js";
import { createOrUpdateStaff } from "../src/modules/identity/staff.js";
import { tempMediaStorage } from "./support/app.js";
import { testDatabaseUrl, useTestDatabase } from "./support/db.js";

const ORIGIN = "http://localhost:5186";
const PASSWORD = "correct-horse-battery-staple";

describe.skipIf(!testDatabaseUrl)("Enterprise Admin RBAC, Staff Governance & Ops", () => {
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

  it("enforces Super Admin hierarchy, prevents privilege escalation, and blocks last-owner lockout", async () => {
    const owner = await createOrUpdateStaff(ctx.db, {
      email: "owner@studio.test",
      name: "Super Admin",
      roles: ["owner"],
      password: PASSWORD,
    });
    await createOrUpdateStaff(ctx.db, {
      email: "admin@studio.test",
      name: "Academic Admin",
      roles: ["academic_admin"],
      password: PASSWORD,
    });

    const ownerCookie = await signIn("owner@studio.test");
    const adminCookie = await signIn("admin@studio.test");

    // Admin CANNOT create an Admin or Super Admin account
    const blockedCreate = await app.inject({
      method: "POST",
      url: "/v1/studio/admin/staff",
      headers: { cookie: adminCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { name: "Rogue Admin", email: "rogue@studio.test", roles: ["academic_admin"] },
    });
    expect(blockedCreate.statusCode).toBe(403);

    // Admin CAN create a Teacher account with an auto-generated temporary password
    const createTeacher = await app.inject({
      method: "POST",
      url: "/v1/studio/admin/staff",
      headers: { cookie: adminCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { name: "Sita Sharma", email: "sita@studio.test", roles: ["teacher"] },
    });
    expect(createTeacher.statusCode).toBe(201);
    const teacherRes = createTeacher.json();
    expect(teacherRes.staff.roles).toEqual(["teacher"]);
    expect(typeof teacherRes.generatedPassword).toBe("string");
    expect(teacherRes.generatedPassword.length).toBeGreaterThanOrEqual(12);

    // Super Admin CAN create another Admin account
    const createAdmin = await app.inject({
      method: "POST",
      url: "/v1/studio/admin/staff",
      headers: { cookie: ownerCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { name: "Second Admin", email: "admin2@studio.test", roles: ["academic_admin"] },
    });
    expect(createAdmin.statusCode).toBe(201);

    // Teacher can sign in with the generated password, but sees no platform-wide learner data (D-057), audit or staff management
    const teacherCookie = await signIn("sita@studio.test", teacherRes.generatedPassword);
    expect(
      (
        await app.inject({
          method: "GET",
          url: "/v1/studio/ops/overview",
          headers: { cookie: teacherCookie },
        })
      ).statusCode,
    ).toBe(403);
    expect(
      (
        await app.inject({
          method: "GET",
          url: "/v1/studio/admin/learners",
          headers: { cookie: teacherCookie },
        })
      ).statusCode,
    ).toBe(403);
    expect(
      (await app.inject({ method: "GET", url: "/v1/studio/admin/staff", headers: { cookie: teacherCookie } }))
        .statusCode,
    ).toBe(403);
    expect(
      (await app.inject({ method: "GET", url: "/v1/studio/ops/audit", headers: { cookie: teacherCookie } }))
        .statusCode,
    ).toBe(403);

    // Last active Super Admin cannot demote themselves or be modified by Admin
    const selfDemote = await app.inject({
      method: "PATCH",
      url: `/v1/studio/admin/staff/${owner.userId}/roles`,
      headers: { cookie: ownerCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { roles: ["academic_admin"] },
    });
    expect(selfDemote.statusCode).toBe(400);

    const adminTouchOwner = await app.inject({
      method: "POST",
      url: `/v1/studio/admin/staff/${owner.userId}/suspend`,
      headers: { cookie: adminCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { reason: "Attempted escalation" },
    });
    expect(adminTouchOwner.statusCode).toBe(403);

    // Suspending the teacher immediately invalidates their active session
    const suspendTeacher = await app.inject({
      method: "POST",
      url: `/v1/studio/admin/staff/${teacherRes.staff.id}/suspend`,
      headers: { cookie: adminCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { reason: "Left school term" },
    });
    expect(suspendTeacher.statusCode).toBe(200);
    expect(suspendTeacher.json().suspendedAt).not.toBeNull();

    expect(
      (await app.inject({ method: "GET", url: "/v1/studio/me", headers: { cookie: teacherCookie } }))
        .statusCode,
    ).toBe(401);

    // Reactivate + Reset Password
    const reactivate = await app.inject({
      method: "POST",
      url: `/v1/studio/admin/staff/${teacherRes.staff.id}/reactivate`,
      headers: { cookie: adminCookie, origin: ORIGIN },
    });
    expect(reactivate.statusCode).toBe(200);
    expect(reactivate.json().suspendedAt).toBeNull();

    const reset = await app.inject({
      method: "POST",
      url: `/v1/studio/admin/staff/${teacherRes.staff.id}/reset-password`,
      headers: { cookie: adminCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: {},
    });
    expect(reset.statusCode).toBe(200);
    expect(typeof reset.json().generatedPassword).toBe("string");
  });

  it("serves learner directory, executive overview, searchable audit log, and platform notices", async () => {
    await createOrUpdateStaff(ctx.db, {
      email: "owner@studio.test",
      name: "Super Admin",
      roles: ["owner"],
      password: PASSWORD,
    });
    await createOrUpdateStaff(ctx.db, {
      email: "author@studio.test",
      name: "Author",
      roles: ["author"],
      password: PASSWORD,
    });

    // Sign up a student learner via public auth route
    const signUp = await app.inject({
      method: "POST",
      url: "/v1/auth/sign-up/email",
      headers: { origin: ORIGIN, "content-type": "application/json" },
      payload: {
        phoneNumber: "9800000001",
        name: "Aarav Karki",
        email: "aarav@student.test",
        password: PASSWORD,
      },
    });
    expect(signUp.statusCode).toBe(200);

    const ownerCookie = await signIn("owner@studio.test");
    const authorCookie = await signIn("author@studio.test");

    // Author cannot access company overview, learners, or audit log
    expect(
      (await app.inject({ method: "GET", url: "/v1/studio/ops/overview", headers: { cookie: authorCookie } }))
        .statusCode,
    ).toBe(403);
    expect(
      (
        await app.inject({
          method: "GET",
          url: "/v1/studio/admin/learners",
          headers: { cookie: authorCookie },
        })
      ).statusCode,
    ).toBe(403);
    expect(
      (await app.inject({ method: "GET", url: "/v1/studio/ops/audit", headers: { cookie: authorCookie } }))
        .statusCode,
    ).toBe(403);

    // Owner sees learner in directory & accurate counts
    const learners = await app.inject({
      method: "GET",
      url: "/v1/studio/admin/learners?q=aarav",
      headers: { cookie: ownerCookie },
    });
    expect(learners.statusCode).toBe(200);
    expect(learners.json().total).toBe(1);
    expect(learners.json().items[0].email).toBe("aarav@student.test");

    // Create, update, list, delete Platform Notice
    const createdNotice = await app.inject({
      method: "POST",
      url: "/v1/studio/ops/notices",
      headers: { cookie: ownerCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: {
        titleNe: "नयाँ SEE अभ्यास सेट",
        titleEn: "New SEE Mock Series Live",
        bodyNe: "सबै ९ विषयका अभ्यास उपलब्ध छन्।",
        bodyEn: "All 9 subjects now have updated practice sets.",
        tone: "info",
        active: true,
      },
    });
    expect(createdNotice.statusCode).toBe(201);
    const noticeId = createdNotice.json().id;

    const patched = await app.inject({
      method: "PATCH",
      url: `/v1/studio/ops/notices/${noticeId}`,
      headers: { cookie: ownerCookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { active: false },
    });
    expect(patched.statusCode).toBe(200);
    expect(patched.json().active).toBe(false);

    const audit = await app.inject({
      method: "GET",
      url: "/v1/studio/ops/audit?actionPrefix=notice.",
      headers: { cookie: ownerCookie },
    });
    expect(audit.statusCode).toBe(200);
    expect(audit.json().total).toBe(2);

    const del = await app.inject({
      method: "DELETE",
      url: `/v1/studio/ops/notices/${noticeId}`,
      headers: { cookie: ownerCookie, origin: ORIGIN },
    });
    expect(del.statusCode).toBe(204);
  });
});

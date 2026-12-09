import type { FastifyInstance } from "fastify";
import { beforeEach, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";
import { auditLog } from "../src/db/schema/index.js";
import { createAuth } from "../src/modules/identity/auth.js";
import { createOrUpdateStaff } from "../src/modules/identity/staff.js";
import { tempMediaStorage } from "./support/app.js";
import { testDatabaseUrl, useTestDatabase } from "./support/db.js";

const ORIGIN = "http://localhost:5174";
const PASSWORD = "correct-horse-battery-staple";

describe.skipIf(!testDatabaseUrl)("staff sign-in (Better Auth)", () => {
  const ctx = useTestDatabase();
  let app: FastifyInstance;

  beforeEach(async () => {
    const { resolver, routes } = createAuth({
      db: ctx.db,
      secret: "test-secret-that-is-at-least-32-characters-long",
      baseURL: "http://localhost:4000",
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

  async function signIn(email: string, password: string) {
    return app.inject({
      method: "POST",
      url: "/v1/auth/sign-in/email",
      headers: { origin: ORIGIN, "content-type": "application/json" },
      payload: { email, password },
    });
  }

  const cookieOf = (res: Awaited<ReturnType<typeof signIn>>) => {
    const raw = res.headers["set-cookie"];
    const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
    return list.map((c) => c.split(";")[0]).join("; ");
  };

  it("signs a staff member in and exposes their roles at /studio/me", async () => {
    await createOrUpdateStaff(ctx.db, {
      email: "Admin@Example.com",
      name: "Admin",
      roles: ["academic_admin"],
      password: PASSWORD,
    });
    const res = await signIn("admin@example.com", PASSWORD);
    expect(res.statusCode).toBe(200);
    const cookie = cookieOf(res);
    expect(cookie).toContain("session_token");

    const me = await app.inject({ method: "GET", url: "/v1/studio/me", headers: { cookie } });
    expect(me.statusCode).toBe(200);
    expect(me.json()).toMatchObject({ email: "admin@example.com", roles: ["academic_admin"] });

    const programs = await app.inject({ method: "GET", url: "/v1/studio/programs", headers: { cookie } });
    expect(programs.statusCode).toBe(200);
  });

  it("rejects a wrong password", async () => {
    await createOrUpdateStaff(ctx.db, {
      email: "a@example.com",
      name: "A",
      roles: ["author"],
      password: PASSWORD,
    });
    const res = await signIn("a@example.com", "wrong-password-123");
    expect(res.statusCode).toBe(401);
    expect(cookieOf(res)).not.toContain("session_token");
  });

  it("allows learner sign-up with zero staff roles, sync access, and guardian consent recording", async () => {
    const signUpRes = await app.inject({
      method: "POST",
      url: "/v1/auth/sign-up/email",
      headers: { origin: ORIGIN, "content-type": "application/json" },
      payload: {
        phoneNumber: "9800000001",
        email: "student@example.com",
        password: PASSWORD,
        name: "Sita Sharma",
      },
    });
    expect(signUpRes.statusCode).toBe(200);
    const cookie = cookieOf(signUpRes);
    expect(cookie).toContain("session_token");

    // Public learners must never receive Studio access.
    expect((await app.inject({ method: "GET", url: "/v1/studio/me", headers: { cookie } })).statusCode).toBe(
      403,
    );

    // Sync endpoint accepts authenticated learners.
    const syncRes = await app.inject({ method: "GET", url: "/v1/sync", headers: { cookie } });
    expect(syncRes.statusCode).toBe(200);

    // Recording under-16 guardian parental consent updates profile birthYear and consent state.
    const consentRes = await app.inject({
      method: "POST",
      url: "/v1/consents",
      headers: { cookie, origin: ORIGIN, "content-type": "application/json" },
      payload: { kind: "parental", version: "2026-v1", grantedBy: "guardian", birthYear: 2012 },
    });
    expect(consentRes.statusCode).toBe(201);

    const statusRes = await app.inject({ method: "GET", url: "/v1/consents", headers: { cookie } });
    expect(statusRes.statusCode).toBe(200);
    expect(statusRes.json()).toMatchObject({
      birthYear: 2012,
      requiresParentalConsent: true,
      hasParentalConsent: true,
    });
  });

  it("returns 401 without a session and 403 for a user with no staff role", async () => {
    expect((await app.inject({ method: "GET", url: "/v1/studio/me" })).statusCode).toBe(401);

    await createOrUpdateStaff(ctx.db, {
      email: "s@example.com",
      name: "S",
      roles: ["support"],
      password: PASSWORD,
    });
    await ctx.db.sql`delete from staff_roles`;
    const cookie = cookieOf(await signIn("s@example.com", PASSWORD));
    expect((await app.inject({ method: "GET", url: "/v1/studio/me", headers: { cookie } })).statusCode).toBe(
      403,
    );
  });

  it("ends the session on sign-out", async () => {
    await createOrUpdateStaff(ctx.db, {
      email: "o@example.com",
      name: "O",
      roles: ["owner"],
      password: PASSWORD,
    });
    const cookie = cookieOf(await signIn("o@example.com", PASSWORD));
    const out = await app.inject({
      method: "POST",
      url: "/v1/auth/sign-out",
      headers: { cookie, origin: ORIGIN },
    });
    expect(out.statusCode).toBe(200);
    expect((await app.inject({ method: "GET", url: "/v1/studio/me", headers: { cookie } })).statusCode).toBe(
      401,
    );
  });

  it("audits staff creation and sign-in", async () => {
    await createOrUpdateStaff(ctx.db, {
      email: "x@example.com",
      name: "X",
      roles: ["reviewer"],
      password: PASSWORD,
    });
    await signIn("x@example.com", PASSWORD);
    const actions = (await ctx.db.orm.select({ action: auditLog.action }).from(auditLog)).map(
      (r) => r.action,
    );
    expect(actions).toEqual(expect.arrayContaining(["staff.created", "auth.sign_in"]));
  });

  it("adds roles to an existing account without changing its password", async () => {
    await createOrUpdateStaff(ctx.db, {
      email: "r@example.com",
      name: "R",
      roles: ["author"],
      password: PASSWORD,
    });
    const again = await createOrUpdateStaff(ctx.db, {
      email: "r@example.com",
      name: "R",
      roles: ["reviewer"],
      password: "another-password-456",
    });
    expect(again.created).toBe(false);
    expect((await signIn("r@example.com", PASSWORD)).statusCode).toBe(200);
    const roles = await ctx.db.sql<{ role: string }[]>`select role from staff_roles order by role`;
    expect(roles.map((r) => r.role)).toEqual(["author", "reviewer"]);
  });

  it("changes a password with the current one, ends other sessions, and audits it", async () => {
    await createOrUpdateStaff(ctx.db, {
      email: "p@example.com",
      name: "P",
      roles: ["author"],
      password: PASSWORD,
    });
    const other = cookieOf(await signIn("p@example.com", PASSWORD));
    const cookie = cookieOf(await signIn("p@example.com", PASSWORD));
    const change = (currentPassword: string, newPassword: string) =>
      app.inject({
        method: "POST",
        url: "/v1/auth/change-password",
        headers: { cookie, origin: ORIGIN, "content-type": "application/json" },
        payload: { currentPassword, newPassword, revokeOtherSessions: true },
      });

    expect((await change("wrong-password-123", "a-brand-new-password")).statusCode).toBe(400);
    expect((await change(PASSWORD, "short")).statusCode).toBe(400);
    expect((await change(PASSWORD, "a-brand-new-password")).statusCode).toBe(200);

    expect((await signIn("p@example.com", PASSWORD)).statusCode).toBe(401);
    expect((await signIn("p@example.com", "a-brand-new-password")).statusCode).toBe(200);
    const otherSession = await app.inject({
      method: "GET",
      url: "/v1/studio/me",
      headers: { cookie: other },
    });
    expect(otherSession.statusCode).toBe(401);
    const audits = await ctx.db.orm.select({ action: auditLog.action }).from(auditLog);
    expect(audits.filter((a) => a.action === "auth.password_change")).toHaveLength(1);
  });

  it("generates a strong one-time password when none is given", async () => {
    const result = await createOrUpdateStaff(ctx.db, {
      email: "g@example.com",
      name: "G",
      roles: ["author"],
    });
    expect(result.generatedPassword?.length).toBeGreaterThanOrEqual(20);
    expect((await signIn("g@example.com", result.generatedPassword!)).statusCode).toBe(200);
  });

  it("registers a new Studio user with a chosen operational role and grants matching access", async () => {
    const register = (payload: Record<string, unknown>) =>
      app.inject({
        method: "POST",
        url: "/v1/studio/register",
        headers: { origin: ORIGIN, "content-type": "application/json" },
        payload,
      });

    const opts = await app.inject({ method: "GET", url: "/v1/studio/register-options" });
    expect(opts.statusCode).toBe(200);
    expect(opts.json()).toEqual({ inviteRequired: false });

    // Owner and Admin self-registration must never be permitted.
    for (const restrictedRole of ["owner", "academic_admin"]) {
      expect(
        (
          await register({
            name: "Sneaky Admin",
            email: `sneaky-${restrictedRole}@example.com`,
            password: PASSWORD,
            role: restrictedRole,
          })
        ).statusCode,
      ).toBe(400);
    }

    const ok = await register({
      name: "Sita Reviewer",
      email: "Sita@Example.com",
      password: PASSWORD,
      role: "reviewer",
    });
    expect(ok.statusCode).toBe(201);
    expect(ok.json()).toMatchObject({
      name: "Sita Reviewer",
      email: "sita@example.com",
      roles: ["reviewer"],
    });

    // Duplicate email is rejected cleanly.
    expect(
      (
        await register({
          name: "Duplicate",
          email: "sita@example.com",
          password: PASSWORD,
          role: "author",
        })
      ).statusCode,
    ).toBe(409);

    // Newly registered reviewer can sign in and access their Studio profile with the selected role.
    const res = await signIn("sita@example.com", PASSWORD);
    expect(res.statusCode).toBe(200);
    const cookie = cookieOf(res);
    const me = await app.inject({ method: "GET", url: "/v1/studio/me", headers: { cookie } });
    expect(me.statusCode).toBe(200);
    expect(me.json()).toMatchObject({ email: "sita@example.com", roles: ["reviewer"] });
    // Reviewer cannot call admin-only endpoints.
    const adminStaff = await app.inject({
      method: "GET",
      url: "/v1/studio/admin/staff",
      headers: { cookie },
    });
    expect(adminStaff.statusCode).toBe(403);
  });

  it("requires STUDIO_SIGNUP_INVITE_CODE when configured for Studio registration", async () => {
    const gated = await buildApp({
      config: {
        LOG_LEVEL: "silent",
        CORS_ORIGINS: [ORIGIN],
        APP_VERSION: "test",
        NODE_ENV: "test",
        STUDIO_SIGNUP_INVITE_CODE: "neponix-team-2026",
      },
      db: ctx.db,
      auth: { resolve: async () => null },
      mediaStorage: tempMediaStorage(),
    });
    const opts = await gated.inject({ method: "GET", url: "/v1/studio/register-options" });
    expect(opts.statusCode).toBe(200);
    expect(opts.json()).toEqual({ inviteRequired: true });

    const attempt = (inviteCode?: string) =>
      gated.inject({
        method: "POST",
        url: "/v1/studio/register",
        headers: { origin: ORIGIN, "content-type": "application/json" },
        payload: {
          name: "Invited Author",
          email: "invited@example.com",
          password: PASSWORD,
          role: "author",
          ...(inviteCode !== undefined ? { inviteCode } : {}),
        },
      });
    expect((await attempt()).statusCode).toBe(403);
    expect((await attempt("wrong-code")).statusCode).toBe(403);
    expect((await attempt("neponix-team-2026")).statusCode).toBe(201);
  });
});

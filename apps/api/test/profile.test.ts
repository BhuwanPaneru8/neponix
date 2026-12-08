import type { FastifyInstance } from "fastify";
import { beforeEach, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";
import { auditLog } from "../src/db/schema/index.js";
import { createAuth } from "../src/modules/identity/auth.js";
import { tempMediaStorage } from "./support/app.js";
import { testDatabaseUrl, useTestDatabase } from "./support/db.js";

const ORIGIN = "http://localhost:5183";
const PASSWORD = "correct-horse-battery-staple";

/** D-136: a learner reads and edits their own profile; the email and birth year stay as they are. */
describe.skipIf(!testDatabaseUrl)("learner profile", () => {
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

  const json = { origin: ORIGIN, "content-type": "application/json" };
  async function signUp(email = "asha@example.com") {
    const res = await app.inject({
      method: "POST",
      url: "/v1/auth/sign-up/email",
      headers: json,
      payload: { phoneNumber: "9800000001", email, password: PASSWORD, name: "Asha Thapa" },
    });
    expect(res.statusCode).toBe(200);
    const raw = res.headers["set-cookie"] as string | string[] | undefined;
    const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
    return list.map((c) => c.split(";")[0]).join("; ");
  }
  const patch = (cookie: string, payload: object) =>
    app.inject({ method: "PATCH", url: "/v1/me/profile", headers: { ...json, cookie }, payload });

  it("needs a signed-in learner", async () => {
    const res = await app.inject({ method: "GET", url: "/v1/me/profile" });
    expect(res.statusCode).toBe(401);
    expect((await patch("", { name: "X" })).statusCode).toBe(401);
  });

  it("returns who the learner is, how they sign in, and where they study", async () => {
    const cookie = await signUp();
    const res = await app.inject({ method: "GET", url: "/v1/me/profile", headers: { cookie } });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body).toMatchObject({
      name: "Asha Thapa",
      email: "asha@example.com",
      phoneNumber: "+9779800000001",
      schoolName: null,
      districtCode: null,
      signInMethods: ["password"],
    });
    expect(Number.isNaN(Date.parse(body.memberSince))).toBe(false);
    expect(body).not.toHaveProperty("birthYear");
  });

  it("saves the name, mobile, school and district, and audits which fields changed", async () => {
    const cookie = await signUp();
    const res = await patch(cookie, {
      name: "  Asha K. Thapa ",
      phoneNumber: "098-1234 5678",
      schoolName: " Shree Janata Secondary School ",
      districtCode: "kaski",
    });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({
      name: "Asha K. Thapa",
      phoneNumber: "+9779812345678",
      schoolName: "Shree Janata Secondary School",
      districtCode: "kaski",
    });
    // Only what is sent changes; an empty school clears it.
    const cleared = await patch(cookie, { schoolName: "" });
    expect(cleared.json()).toMatchObject({ name: "Asha K. Thapa", schoolName: null, districtCode: "kaski" });

    const audits = (await ctx.db.orm.select().from(auditLog)).filter(
      (a) => a.action === "account.profile_updated",
    );
    expect(audits).toHaveLength(2);
    expect(audits[0]?.metadata).toEqual({ fields: ["name", "phoneNumber", "schoolName", "districtCode"] });
    // The log names fields, never the values (D-035).
    expect(JSON.stringify(audits)).not.toContain("9812345678");
  });

  it("refuses a number that is not a Nepali mobile, an empty name, and fields it does not own", async () => {
    const cookie = await signUp();
    const phone = await patch(cookie, { phoneNumber: "12345" });
    expect(phone.statusCode).toBe(400);
    expect(phone.json().code).toBe("invalid_phone_number");
    expect((await patch(cookie, { name: "   " })).statusCode).toBe(400);
    expect((await patch(cookie, { districtCode: "Not A District" })).statusCode).toBe(400);
    // The email and birth year are not editable here.
    expect((await patch(cookie, { email: "other@example.com" })).statusCode).toBe(400);
    expect((await patch(cookie, { birthYear: 1990 })).statusCode).toBe(400);
    const after = await app.inject({ method: "GET", url: "/v1/me/profile", headers: { cookie } });
    expect(after.json()).toMatchObject({ email: "asha@example.com", phoneNumber: "+9779800000001" });
  });

  it("changes only the signed-in learner's own profile", async () => {
    const asha = await signUp("asha@example.com");
    const bina = await signUp("bina@example.com");
    await patch(asha, { schoolName: "Asha's school" });
    const res = await app.inject({ method: "GET", url: "/v1/me/profile", headers: { cookie: bina } });
    expect(res.json().schoolName).toBeNull();
  });
});

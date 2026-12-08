import type { FastifyInstance } from "fastify";
import { beforeEach, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";
import { createAuth } from "../src/modules/identity/auth.js";
import { tempMediaStorage } from "./support/app.js";
import { testDatabaseUrl, useTestDatabase } from "./support/db.js";

const ORIGIN = "http://localhost:5183";
const PASSWORD = "correct-horse-battery-staple";
const EMPTY_PUSH = { sessions: [], topicCompletions: [] };

/** S-06 / D-057: no learner data is stored or shared until the age and guardian-consent rule is met. */
describe.skipIf(!testDatabaseUrl)("learner consent gate", () => {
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
      payload: { phoneNumber: "9800000001", email: "kid@example.com", password: PASSWORD, name: "Asha" },
    });
    expect(res.statusCode).toBe(200);
    const raw = res.headers["set-cookie"];
    const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
    cookie = list.map((c) => c.split(";")[0]).join("; ");
  });

  const post = (url: string, payload: object) =>
    app.inject({
      method: "POST",
      url,
      headers: { cookie, origin: ORIGIN, "content-type": "application/json" },
      payload,
    });
  const consent = (kind: string, grantedBy: string, birthYear?: number) =>
    post("/v1/consents", { kind, version: "2026-v1", grantedBy, ...(birthYear ? { birthYear } : {}) });

  it("refuses to store progress until a birth year is given", async () => {
    const res = await post("/v1/sync", EMPTY_PUSH);
    expect(res.statusCode).toBe(403);
    expect(res.json().code).toBe("age_required");
  });

  it("requires guardian consent for an under-16 learner, and honours revocation", async () => {
    const thisYear = new Date().getUTCFullYear();
    expect((await consent("terms", "self", thisYear - 14)).statusCode).toBe(201);
    const blocked = await post("/v1/sync", EMPTY_PUSH);
    expect(blocked.statusCode).toBe(403);
    expect(blocked.json().code).toBe("parental_consent_required");
    expect((await post("/v1/classrooms/join", { joinCode: "ABCDEF" })).json().code).toBe(
      "parental_consent_required",
    );

    const parental = await consent("parental", "guardian");
    expect(parental.statusCode).toBe(201);
    expect((await post("/v1/sync", EMPTY_PUSH)).statusCode).toBe(200);

    expect((await post(`/v1/consents/${parental.json().id}/revoke`, {})).statusCode).toBe(200);
    expect((await post("/v1/sync", EMPTY_PUSH)).statusCode).toBe(403);
  });

  it("never lets a learner re-declare an older birth year to skip consent", async () => {
    const thisYear = new Date().getUTCFullYear();
    await consent("terms", "self", thisYear - 14);
    await consent("terms", "self", thisYear - 30);
    const status = await app.inject({ method: "GET", url: "/v1/consents", headers: { cookie } });
    expect(status.json()).toMatchObject({ birthYear: thisYear - 14, requiresParentalConsent: true });
    expect((await post("/v1/sync", EMPTY_PUSH)).statusCode).toBe(403);
  });

  it("lets a learner aged 16 or over sync without guardian consent", async () => {
    await consent("terms", "self", new Date().getUTCFullYear() - 17);
    expect((await post("/v1/sync", EMPTY_PUSH)).statusCode).toBe(200);
  });
});

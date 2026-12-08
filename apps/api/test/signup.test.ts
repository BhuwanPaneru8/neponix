import type { FastifyInstance } from "fastify";
import { beforeEach, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";
import { createMailer, type MailMessage, normalizeNepalMobile } from "../src/lib/mailer.js";
import { createAuth } from "../src/modules/identity/auth.js";
import { tempMediaStorage } from "./support/app.js";
import { testDatabaseUrl, useTestDatabase } from "./support/db.js";

const ORIGIN = "http://localhost:5183";
const PASSWORD = "correct-horse-battery-staple";
const json = { origin: ORIGIN, "content-type": "application/json" };

describe("Nepali mobile numbers (D-131)", () => {
  it("accepts the usual ways of writing one and stores +977 and ten digits", () => {
    for (const raw of [
      "9812345678",
      "98 1234 5678",
      "+977 9812345678",
      "9779812345678",
      "09812345678",
      "981-234-5678",
    ]) {
      expect(normalizeNepalMobile(raw), raw).toBe("+9779812345678");
    }
    expect(normalizeNepalMobile("9712345678")).toBe("+9779712345678");
  });
  it("rejects landlines, short numbers, other countries and non-strings", () => {
    for (const raw of [
      "014412345",
      "981234567",
      "98123456789",
      "+919812345678",
      "8812345678",
      "",
      "abc",
      null,
      9812345678,
    ]) {
      expect(normalizeNepalMobile(raw), String(raw)).toBeNull();
    }
  });
});

describe("mailer (D-131)", () => {
  it("logs instead of sending when there is no key outside production", async () => {
    const lines: string[] = [];
    const mailer = createMailer({
      apiKey: undefined,
      from: "Neponix <a@b.c>",
      environment: "development",
      log: (m) => lines.push(m),
    });
    await mailer.send({ to: "x@example.com", subject: "S", text: "123456", html: "<p>123456</p>" });
    expect(lines.join("\n")).toContain("123456");
  });
  it("refuses to pretend in production without a key", async () => {
    const mailer = createMailer({
      apiKey: undefined,
      from: "Neponix <a@b.c>",
      environment: "production",
      log: () => {},
    });
    await expect(mailer.send({ to: "x@example.com", subject: "S", text: "t", html: "h" })).rejects.toThrow(
      /RESEND_API_KEY/,
    );
  });
  it("sends one request to Resend with the key and the message", async () => {
    const calls: { url: string; init: RequestInit }[] = [];
    const fetchImpl = (async (url: string, init: RequestInit) => {
      calls.push({ url, init });
      return new Response("{}", { status: 200 });
    }) as unknown as typeof fetch;
    const mailer = createMailer({
      apiKey: "re_test",
      from: "Neponix <no-reply@neponix.com>",
      environment: "production",
      log: () => {},
      fetchImpl,
    });
    await mailer.send({ to: "x@example.com", subject: "S", text: "t", html: "h" });
    expect(calls).toHaveLength(1);
    expect(calls[0]?.url).toBe("https://api.resend.com/emails");
    const headers = (calls[0]?.init.headers ?? {}) as Record<string, string>;
    expect(headers.authorization).toBe("Bearer re_test");
    expect(JSON.parse(String(calls[0]?.init.body))).toMatchObject({ to: ["x@example.com"], subject: "S" });
  });
});

/** D-131: email sign-up needs a mobile number and a code from the inbox; codes also reset passwords. */
describe.skipIf(!testDatabaseUrl)("learner sign-up with an email code and a mobile number", () => {
  const ctx = useTestDatabase();
  let app: FastifyInstance;
  let sent: MailMessage[];

  beforeEach(async () => {
    sent = [];
    const { resolver, routes } = createAuth({
      db: ctx.db,
      secret: "test-secret-that-is-at-least-32-characters-long",
      baseURL: "http://localhost:4010",
      trustedOrigins: [ORIGIN],
      environment: "test",
      mailer: { send: async (m) => void sent.push(m) },
    });
    app = await buildApp({
      config: { LOG_LEVEL: "silent", CORS_ORIGINS: [ORIGIN], APP_VERSION: "test", NODE_ENV: "test" },
      db: ctx.db,
      auth: resolver,
      authRoutes: routes,
      mediaStorage: tempMediaStorage(),
    });
  });

  const post = (url: string, payload: object, cookie?: string) =>
    app.inject({ method: "POST", url, headers: { ...json, ...(cookie ? { cookie } : {}) }, payload });
  const cookieOf = (res: { headers: Record<string, unknown> }) => {
    const raw = res.headers["set-cookie"] as string | string[] | undefined;
    const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
    return list.map((c) => c.split(";")[0]).join("; ");
  };
  const codeIn = (m: MailMessage | undefined) => /\b(\d{6})\b/.exec(m?.text ?? "")?.[1] ?? "";
  const signUp = (email: string, phoneNumber?: unknown) =>
    post("/v1/auth/sign-up/email", {
      email,
      password: PASSWORD,
      name: "Asha Thapa",
      ...(phoneNumber === undefined ? {} : { phoneNumber }),
    });

  it("tells the app which ways to sign in exist, without secrets", async () => {
    const res = await app.inject({ method: "GET", url: "/v1/auth-options" });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ google: false, emailCode: true });
  });

  it("refuses to create an account without a valid mobile number", async () => {
    for (const phone of [undefined, "", "12345", "+919812345678"]) {
      const res = await signUp("nophone@example.com", phone);
      expect(res.statusCode, String(phone)).toBe(400);
      expect(res.json().code).toBe("INVALID_PHONE_NUMBER");
    }
    expect(sent).toHaveLength(0);
  });

  it("creates the account, emails a code, and only signs in once the code is entered", async () => {
    const res = await signUp("asha@example.com", "98 1234 5678");
    expect(res.statusCode).toBe(200);
    expect(cookieOf(res)).not.toContain("session_token");
    expect(sent).toHaveLength(1);
    expect(sent[0]?.to).toBe("asha@example.com");
    const code = codeIn(sent[0]);
    expect(code).toMatch(/^\d{6}$/);

    // Not yet: the password alone is not enough until the email is confirmed.
    const early = await post("/v1/auth/sign-in/email", { email: "asha@example.com", password: PASSWORD });
    expect(early.statusCode).toBe(403);

    const wrong = await post("/v1/auth/email-otp/verify-email", {
      email: "asha@example.com",
      otp: code === "000000" ? "111111" : "000000",
    });
    expect(wrong.statusCode).toBe(400);

    const ok = await post("/v1/auth/email-otp/verify-email", { email: "asha@example.com", otp: code });
    expect(ok.statusCode).toBe(200);
    const cookie = cookieOf(ok);
    expect(cookie).toContain("session_token");

    const session = await app.inject({ method: "GET", url: "/v1/auth/get-session", headers: { cookie } });
    expect(session.json().user).toMatchObject({
      email: "asha@example.com",
      emailVerified: true,
      phoneNumber: "+9779812345678",
    });

    const later = await post("/v1/auth/sign-in/email", { email: "asha@example.com", password: PASSWORD });
    expect(later.statusCode).toBe(200);
  });

  it("lets two learners share a family mobile number", async () => {
    expect((await signUp("first@example.com", "9812345678")).statusCode).toBe(200);
    expect((await signUp("second@example.com", "+9779812345678")).statusCode).toBe(200);
  });

  it("checks and stores the mobile number when it is changed later", async () => {
    await signUp("ram@example.com", "9800000002");
    const verified = await post("/v1/auth/email-otp/verify-email", {
      email: "ram@example.com",
      otp: codeIn(sent[0]),
    });
    const cookie = cookieOf(verified);
    const bad = await post("/v1/auth/update-user", { phoneNumber: "1234" }, cookie);
    expect(bad.statusCode).toBe(400);
    const good = await post("/v1/auth/update-user", { phoneNumber: "097-1234-5678" }, cookie);
    expect(good.statusCode).toBe(200);
    const session = await app.inject({ method: "GET", url: "/v1/auth/get-session", headers: { cookie } });
    expect(session.json().user.phoneNumber).toBe("+9779712345678");
    // The learner cannot mark the number as verified themselves.
    await post("/v1/auth/update-user", { phoneNumberVerified: true }, cookie);
    const [row] = await ctx.db.sql<
      { v: boolean }[]
    >`select phone_number_verified as v from users where email = 'ram@example.com'`;
    expect(row?.v).toBe(false);
  });

  it("resets a forgotten password with a code sent to the email", async () => {
    await signUp("sita@example.com", "9800000003");
    await post("/v1/auth/email-otp/verify-email", { email: "sita@example.com", otp: codeIn(sent[0]) });
    const ask = await post("/v1/auth/email-otp/request-password-reset", { email: "sita@example.com" });
    expect(ask.statusCode).toBe(200);
    const resetMail = sent.at(-1);
    expect(resetMail?.subject).toMatch(/password reset/i);
    const newPassword = "a-brand-new-long-password";
    const reset = await post("/v1/auth/email-otp/reset-password", {
      email: "sita@example.com",
      otp: codeIn(resetMail),
      password: newPassword,
    });
    expect(reset.statusCode).toBe(200);
    expect(
      (await post("/v1/auth/sign-in/email", { email: "sita@example.com", password: PASSWORD })).statusCode,
    ).toBe(401);
    expect(
      (await post("/v1/auth/sign-in/email", { email: "sita@example.com", password: newPassword })).statusCode,
    ).toBe(200);
  });

  it("never sends a code that signs in without a password", async () => {
    await signUp("hari@example.com", "9800000004");
    const before = sent.length;
    // The answer looks the same as for any email (no hint whether an account exists), but nothing is sent.
    await post("/v1/auth/email-otp/send-verification-otp", { email: "hari@example.com", type: "sign-in" });
    expect(sent.length).toBe(before);
    const res = await post("/v1/auth/sign-in/email-otp", { email: "hari@example.com", otp: "123456" });
    expect(res.statusCode).toBeGreaterThanOrEqual(400);
  });
});

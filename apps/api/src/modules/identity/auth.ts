import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError, createAuthMiddleware, isAPIError } from "better-auth/api";
import { fromNodeHeaders } from "better-auth/node";
import { emailOTP } from "better-auth/plugins";
import { sql } from "drizzle-orm";
import type { FastifyPluginAsync } from "fastify";
import type { Database } from "../../db/client.js";
import { accounts, sessions, users, verifications } from "../../db/schema/index.js";
import type { AuthResolver } from "../../lib/auth.js";
import { codeEmail, type Mailer, normalizeNepalMobile } from "../../lib/mailer.js";
import { recordAudit } from "../ops/audit.js";
import { identityRepo } from "./repo.js";

export interface AuthOptions {
  db: Database;
  secret: string;
  baseURL: string;
  trustedOrigins: string[];
  environment: "development" | "test" | "production";
  /** Sends sign-up and password-reset codes (D-131). */
  mailer?: Mailer | undefined;
  /** Email sign-ups must enter a code from their inbox before they can sign in (D-131). Default true. */
  requireEmailVerification?: boolean | undefined;
  /** "Continue with Google", when its OAuth client is configured (D-131). */
  google?: { clientId: string; clientSecret: string } | undefined;
}

/** Sign-up and profile paths that must carry a valid mobile number (D-131). */
const PHONE_REQUIRED_PATHS = new Set(["/sign-up/email"]);

/**
 * Sign-in for staff and learners (D-026, D-057, D-131). Staff accounts are made by an owner
 * (scripts/create-staff.ts). Learners sign up with email, password and a mobile number and confirm
 * the email with a 6-digit code, or continue with Google and then add their mobile number.
 */
export function createAuth(options: AuthOptions) {
  const { db, environment } = options;
  const requireVerification = options.requireEmailVerification ?? true;
  const mailer = options.mailer;
  const sendCode = async (email: string, kind: "verify" | "reset", code: string) => {
    if (!mailer)
      throw new APIError("INTERNAL_SERVER_ERROR", { message: "Email is not available right now." });
    await mailer.send({ to: email, ...codeEmail(kind, code) });
  };
  const auth = betterAuth({
    appName: "Neponix",
    baseURL: options.baseURL,
    basePath: "/v1/auth",
    secret: options.secret,
    trustedOrigins: options.trustedOrigins,
    database: drizzleAdapter(db.orm, {
      provider: "pg",
      usePlural: true,
      schema: { users, sessions, accounts, verifications },
    }),
    advanced: {
      database: { generateId: "uuid" },
      useSecureCookies: environment === "production",
      ipAddress: { ipAddressHeaders: ["x-client-ip"] },
    },
    emailAndPassword: {
      enabled: true,
      disableSignUp: false,
      minPasswordLength: 12,
      maxPasswordLength: 128,
      requireEmailVerification: requireVerification,
    },
    emailVerification: { autoSignInAfterVerification: true },
    ...(options.google
      ? {
          socialProviders: {
            google: {
              clientId: options.google.clientId,
              clientSecret: options.google.clientSecret,
              prompt: "select_account" as const,
            },
          },
        }
      : {}),
    // Google confirms the email it returns, so a Google sign-in joins an existing account that has
    // the same address instead of making a second one (D-131).
    account: { accountLinking: { enabled: true, trustedProviders: ["google"] } },
    plugins: [
      emailOTP({
        otpLength: 6,
        expiresIn: 600,
        allowedAttempts: 5,
        storeOTP: "hashed",
        sendVerificationOnSignUp: requireVerification,
        overrideDefaultEmailVerification: true,
        // Codes are only for confirming an email or resetting a password, never for signing in.
        disableSignUp: true,
        async sendVerificationOTP({ email, otp, type }) {
          // Sign-in and change-email codes are never sent: a code alone must not open an account.
          if (type === "email-verification") await sendCode(email, "verify", otp);
          else if (type === "forget-password") await sendCode(email, "reset", otp);
        },
      }),
    ],
    session: { expiresIn: 60 * 60 * 24 * 7, updateAge: 60 * 60 * 24 },
    // Learners delete their own account with their current password (D-066). Every learner table
    // cascades from users; audit entries keep the action but lose the actor (D-035).
    user: {
      // The learner's mobile number (D-131). Set at sign-up or later from the account page; never
      // marked verified by the learner (phoneNumberVerified is not an input).
      additionalFields: {
        phoneNumber: { type: "string", required: false, input: true },
      },
      deleteUser: {
        enabled: true,
        beforeDelete: async (user) => {
          if ((await identityRepo.rolesOf(db.orm, user.id)).length > 0) {
            throw new APIError("FORBIDDEN", {
              message: "Staff accounts are removed by an administrator.",
            });
          }
        },
        afterDelete: async (user) => {
          // The person is gone, so the entry has no actor and no contact details.
          await recordAudit(db.orm, {
            actorUserId: null,
            action: "account.deleted",
            targetType: "user",
            targetId: user.id,
          });
        },
      },
    },
    rateLimit: {
      enabled: environment !== "test",
      window: 60,
      max: 100,
      customRules: {
        "/sign-in/email": { window: 60, max: 5 },
        "/sign-up/email": { window: 60, max: 10 },
        "/email-otp/send-verification-otp": { window: 60, max: 3 },
        "/email-otp/verify-email": { window: 60, max: 10 },
        "/email-otp/request-password-reset": { window: 60, max: 3 },
        "/email-otp/reset-password": { window: 60, max: 10 },
        "/update-user": { window: 60, max: 10 },
        "/change-password": { window: 60, max: 5 },
        "/delete-user": { window: 60, max: 5 },
      },
    },
    hooks: {
      // Enforce revoking other sessions on password change server-side (SR-1) and block suspended sign-in.
      before: createAuthMiddleware(async (ctx) => {
        // Deleting an account always needs the password, never just a session (D-066).
        if (ctx.path.startsWith("/delete-user")) {
          const password = (ctx.body as Record<string, unknown> | undefined)?.password;
          if (ctx.path !== "/delete-user" || typeof password !== "string" || password.length === 0) {
            throw new APIError("BAD_REQUEST", { message: "Enter your password to delete your account." });
          }
        }
        // A mobile number is required to create an account and must be a Nepali mobile (D-131).
        const body = ctx.body && typeof ctx.body === "object" ? (ctx.body as Record<string, unknown>) : null;
        if (
          body &&
          (PHONE_REQUIRED_PATHS.has(ctx.path) || (ctx.path === "/update-user" && "phoneNumber" in body))
        ) {
          const phone = normalizeNepalMobile(body.phoneNumber);
          if (!phone) {
            throw new APIError("BAD_REQUEST", {
              message: "Enter a valid mobile number, such as 98XXXXXXXX.",
              code: "INVALID_PHONE_NUMBER",
            });
          }
          body.phoneNumber = phone;
        }
        if (ctx.path === "/change-password" && ctx.body && typeof ctx.body === "object") {
          (ctx.body as Record<string, unknown>).revokeOtherSessions = true;
        }
        if (
          ctx.path === "/sign-in/email" &&
          ctx.body &&
          typeof ctx.body === "object" &&
          typeof (ctx.body as Record<string, unknown>).email === "string"
        ) {
          const email = ((ctx.body as Record<string, unknown>).email as string).trim().toLowerCase();
          const [row] = await db.orm
            .select({ suspendedAt: users.suspendedAt })
            .from(users)
            .where(sql`lower(${users.email}) = ${email}`);
          if (row?.suspendedAt) {
            throw new APIError("FORBIDDEN", {
              message: "This account has been suspended. Contact an administrator.",
            });
          }
        }
      }),
      // Password changes are security events, so they are audited (O-04). Never log the passwords.
      after: createAuthMiddleware(async (ctx) => {
        if (ctx.path !== "/change-password") return;
        const returned = ctx.context.returned;
        if (!returned || isAPIError(returned) || returned instanceof Response) return;
        const userId = (returned as { user?: { id?: string } }).user?.id;
        if (!userId) return;
        await recordAudit(db.orm, {
          actorUserId: userId,
          action: "auth.password_change",
          targetType: "user",
          targetId: userId,
        });
      }),
    },
    databaseHooks: {
      session: {
        create: {
          after: async (session) => {
            await recordAudit(db.orm, {
              actorUserId: session.userId,
              action: "auth.sign_in",
              targetType: "user",
              targetId: session.userId,
            });
          },
        },
      },
    },
  });

  /** Resolves the signed-in user and their staff roles from the session cookie. */
  const resolver: AuthResolver = {
    async resolve(request) {
      const session = await auth.api.getSession({ headers: fromNodeHeaders(request.headers) });
      if (!session) return null;
      return identityRepo.activeAuthState(db.orm, session.user.id);
    },
  };

  /** Mounts Better Auth's endpoints (sign-in, sign-out, session, change password) under /v1/auth. */
  const routes: FastifyPluginAsync = async (app) => {
    // Which sign-in options the app should offer (D-131). Public and cacheable: no secrets.
    app.get("/auth-options", { schema: { hide: true } }, async (_request, reply) => {
      reply.header("cache-control", "public, max-age=300");
      return { google: Boolean(options.google), emailCode: requireVerification };
    });
    app.route({
      method: ["GET", "POST"],
      url: "/auth/*",
      schema: { hide: true },
      async handler(request, reply) {
        const url = new URL(request.url, options.baseURL);
        const headers = fromNodeHeaders(request.headers);
        headers.delete("x-forwarded-for");
        headers.delete("x-real-ip");
        headers.delete("content-length");
        headers.set("x-client-ip", request.ip);
        const canHaveBody = request.method !== "GET" && request.method !== "HEAD";
        const body =
          !canHaveBody || request.body === undefined || request.body === null
            ? undefined
            : JSON.stringify(request.body);
        const response = await auth.handler(
          new Request(url, {
            method: request.method,
            headers,
            ...(body === undefined ? {} : { body }),
          }),
        );
        reply.status(response.status);
        for (const [key, value] of response.headers) {
          if (key.toLowerCase() !== "set-cookie") reply.header(key, value);
        }
        const cookies = response.headers.getSetCookie();
        if (cookies.length > 0) reply.header("set-cookie", cookies);
        return reply.send(response.body ? await response.text() : null);
      },
    });
  };

  return { auth, resolver, routes };
}

export type Auth = ReturnType<typeof createAuth>;

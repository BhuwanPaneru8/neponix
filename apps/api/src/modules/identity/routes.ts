import { timingSafeEqual } from "node:crypto";
import {
  AccountExport,
  AdminStaffQuery,
  AdminStaffRecord,
  ConsentRecord,
  ConsentStatus,
  CreateStaffAccountRequest,
  CreateStaffAccountResponse,
  LearnerListResponse,
  LearnerProfile,
  LearnerQuery,
  RecordConsentRequest,
  ResetStaffPasswordRequest,
  ResetStaffPasswordResponse,
  StaffMe,
  StaffMember,
  StudioRegisterOptions,
  StudioRegisterRequest,
  StudioRegisterResponse,
  SuspendStaffRequest,
  UpdateLearnerProfileRequest,
  UpdateStaffRolesRequest,
} from "@elearning/contracts";
import rateLimit, { type FastifyRateLimitStoreCtor } from "@fastify/rate-limit";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import {
  ADMINS,
  ANY_STAFF,
  type AuthResolver,
  type AuthUser,
  LEARNER_VIEWERS,
  requireStaff,
  requireUser,
} from "../../lib/auth.js";
import { AppError, notFound } from "../../lib/errors.js";
import type { IdentityService } from "./service.js";

const tags = ["studio: identity"];
const IdParam = z.object({ id: z.uuid() });

function constantTimeEquals(a: string, b: string): boolean {
  const left = Buffer.from(a, "utf8");
  const right = Buffer.from(b, "utf8");
  return left.length === right.length && timingSafeEqual(left, right);
}

/** Studio identity routes, mounted under /v1/studio. */
export function identityRoutes(
  identity: IdentityService,
  auth: AuthResolver,
  options: { rateLimitStore?: FastifyRateLimitStoreCtor; signupInviteCode?: string } = {},
): FastifyPluginAsyncZod {
  return async (app) => {
    const { rateLimitStore, signupInviteCode } = options;
    await app.register(rateLimit, {
      global: false,
      skipOnError: true,
      hook: "preHandler",
      keyGenerator: (request) => request.user?.id ?? request.ip,
      ...(rateLimitStore ? { store: rateLimitStore } : {}),
    });
    const staff = { onRequest: requireStaff(auth, ANY_STAFF) };
    const admins = { onRequest: requireStaff(auth, ADMINS) };
    const learnerViewers = { onRequest: requireStaff(auth, LEARNER_VIEWERS) };
    const actor = (request: { user?: AuthUser }): AuthUser => {
      if (!request.user) throw new Error("staff guard did not run");
      return request.user;
    };

    app.get(
      "/register-options",
      { schema: { tags, response: { 200: StudioRegisterOptions } } },
      async () => ({ inviteRequired: Boolean(signupInviteCode) }),
    );

    app.post(
      "/register",
      {
        config: { rateLimit: { max: 10, timeWindow: "1 minute" } },
        schema: { tags, body: StudioRegisterRequest, response: { 201: StudioRegisterResponse } },
      },
      async (req, reply) => {
        if (signupInviteCode && !constantTimeEquals(req.body.inviteCode ?? "", signupInviteCode)) {
          throw new AppError(403, "invalid_invite_code", "Invalid or missing Studio invite code");
        }
        return reply.code(201).send(await identity.registerStudioAccount(req.body));
      },
    );

    app.get("/me", { ...staff, schema: { tags, response: { 200: StaffMe } } }, async (request) => {
      const user = request.user;
      const row = user ? await identity.findUser(user.id) : undefined;
      if (!user || !row) throw notFound("User");
      return { ...row, roles: [...user.roles] };
    });

    /** Names and roles of staff, so the Studio can show who wrote or reviewed what. */
    app.get("/staff", { ...staff, schema: { tags, response: { 200: z.array(StaffMember) } } }, () =>
      identity.staffDirectory(),
    );

    // ── Enterprise Staff Governance & Learner Directory (Admin OS) ──────────

    app.get(
      "/admin/staff",
      {
        ...admins,
        schema: { tags, querystring: AdminStaffQuery, response: { 200: z.array(AdminStaffRecord) } },
      },
      (req) => identity.listAdminStaff(req.query),
    );

    app.post(
      "/admin/staff",
      {
        ...admins,
        schema: { tags, body: CreateStaffAccountRequest, response: { 201: CreateStaffAccountResponse } },
      },
      async (req, reply) => reply.code(201).send(await identity.createStaffAccount(actor(req), req.body)),
    );

    app.patch(
      "/admin/staff/:id/roles",
      {
        ...admins,
        schema: { tags, params: IdParam, body: UpdateStaffRolesRequest, response: { 200: AdminStaffRecord } },
      },
      (req) => identity.updateStaffRoles(actor(req), req.params.id, req.body.roles),
    );

    app.post(
      "/admin/staff/:id/suspend",
      {
        ...admins,
        schema: { tags, params: IdParam, body: SuspendStaffRequest, response: { 200: AdminStaffRecord } },
      },
      (req) => identity.suspendStaff(actor(req), req.params.id, req.body.reason),
    );

    app.post(
      "/admin/staff/:id/reactivate",
      { ...admins, schema: { tags, params: IdParam, response: { 200: AdminStaffRecord } } },
      (req) => identity.reactivateStaff(actor(req), req.params.id),
    );

    app.post(
      "/admin/staff/:id/reset-password",
      {
        ...admins,
        schema: {
          tags,
          params: IdParam,
          body: ResetStaffPasswordRequest,
          response: { 200: ResetStaffPasswordResponse },
        },
      },
      (req) => identity.resetStaffPassword(actor(req), req.params.id, req.body.password),
    );

    app.post(
      "/admin/staff/:id/revoke-sessions",
      {
        ...admins,
        schema: {
          tags,
          params: IdParam,
          response: { 200: z.object({ revokedSessions: z.number().int().nonnegative() }) },
        },
      },
      (req) => identity.revokeUserSessions(actor(req), req.params.id),
    );

    app.get(
      "/admin/learners",
      {
        ...learnerViewers,
        schema: { tags, querystring: LearnerQuery, response: { 200: LearnerListResponse } },
      },
      (req) => identity.listLearners(req.query),
    );
  };
}

/** Learner consent endpoints (S-06, M6), mounted under `/v1`. */
export function learnerIdentityRoutes(
  identity: IdentityService,
  auth: AuthResolver,
  exportSources: Parameters<IdentityService["exportAccount"]>[1],
  rateLimitStore?: FastifyRateLimitStoreCtor,
): FastifyPluginAsyncZod {
  return async (app) => {
    await app.register(rateLimit, {
      global: false,
      skipOnError: true,
      hook: "preHandler",
      keyGenerator: (request) => request.user?.id ?? request.ip,
      ...(rateLimitStore ? { store: rateLimitStore } : {}),
    });
    const authed = { onRequest: requireUser(auth) };
    const actor = (request: { user?: AuthUser }): AuthUser => {
      if (!request.user) throw new Error("user guard did not run");
      return request.user;
    };

    app.addHook("onSend", async (_request, reply, payload) => {
      if (!reply.hasHeader("cache-control")) reply.header("cache-control", "no-store");
      return payload;
    });

    // The learner's own profile (D-136).
    app.get(
      "/me/profile",
      { ...authed, schema: { tags: ["identity"], response: { 200: LearnerProfile } } },
      (req) => identity.learnerProfile(actor(req).id),
    );
    app.patch(
      "/me/profile",
      {
        ...authed,
        config: { rateLimit: { max: 10, timeWindow: "1 minute" } },
        schema: { tags: ["identity"], body: UpdateLearnerProfileRequest, response: { 200: LearnerProfile } },
      },
      (req) => identity.updateLearnerProfile(actor(req).id, req.body),
    );

    // Download everything the server holds about the signed-in learner (D-066).
    app.get(
      "/me/export",
      {
        ...authed,
        config: { rateLimit: { max: 5, timeWindow: "1 minute" } },
        schema: { tags: ["identity"], response: { 200: AccountExport } },
      },
      async (req, reply) => {
        const data = await identity.exportAccount(actor(req).id, exportSources);
        const day = data.exportedAt.slice(0, 10);
        reply.header("content-disposition", `attachment; filename="neponix-my-data-${day}.json"`);
        return data;
      },
    );

    app.get(
      "/consents",
      { ...authed, schema: { tags: ["identity"], response: { 200: ConsentStatus } } },
      (req) => identity.consentStatus(actor(req).id),
    );

    app.post(
      "/consents",
      {
        ...authed,
        schema: { tags: ["identity"], body: RecordConsentRequest, response: { 201: ConsentRecord } },
      },
      async (req, reply) => reply.code(201).send(await identity.recordConsent(actor(req).id, req.body)),
    );

    app.post(
      "/consents/:id/revoke",
      {
        ...authed,
        schema: { tags: ["identity"], params: IdParam, response: { 200: ConsentRecord } },
      },
      (req) => identity.revokeConsent(actor(req).id, req.params.id),
    );
  };
}

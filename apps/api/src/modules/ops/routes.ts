import {
  AuditLogListResponse,
  AuditLogQuery,
  CompanyOverview,
  CreatePlatformNotice,
  MaintenanceSweepResult,
  PlatformNotice,
  RuntimeMetricsSnapshot,
  UpdatePlatformNotice,
} from "@elearning/contracts";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import type { Database } from "../../db/client.js";
import {
  ADMINS,
  type AuthResolver,
  type AuthUser,
  LEARNER_VIEWERS,
  requireStaff,
  type StaffRole,
} from "../../lib/auth.js";
import { registerPublicEtagCache } from "../../lib/http-cache.js";
import type { MetricsCollector } from "../../lib/metrics.js";
import { sweepExpiredRecords } from "./maintenance.js";
import { createOpsService } from "./service.js";

const OPS_ROLES: readonly StaffRole[] = ["owner", "academic_admin", "support"];
const IdParam = z.object({ id: z.uuid() });

export interface OpsRoutesDeps {
  db: Database;
  metrics: MetricsCollector;
  auth: AuthResolver;
}

/** Staff-only runtime observability, overview KPIs, audit logs, notices, and maintenance routes. */
export function opsRoutes({ db, metrics, auth }: OpsRoutesDeps): FastifyPluginAsyncZod {
  const tags = ["studio: ops"];
  const ops = createOpsService(db);

  return async (app) => {
    const opsGuard = { onRequest: requireStaff(auth, OPS_ROLES) };
    const overviewGuard = { onRequest: requireStaff(auth, LEARNER_VIEWERS) };
    const adminGuard = { onRequest: requireStaff(auth, ADMINS) };
    const actor = (request: { user?: AuthUser }): AuthUser => {
      if (!request.user) throw new Error("staff guard did not run");
      return request.user;
    };

    app.get("/ops/overview", { ...overviewGuard, schema: { tags, response: { 200: CompanyOverview } } }, () =>
      ops.companyOverview(),
    );

    app.get(
      "/ops/audit",
      {
        ...adminGuard,
        schema: { tags, querystring: AuditLogQuery, response: { 200: AuditLogListResponse } },
      },
      (req) => ops.listAuditLogs(req.query),
    );

    app.get(
      "/ops/notices",
      { ...adminGuard, schema: { tags, response: { 200: z.array(PlatformNotice) } } },
      () => ops.listNotices(),
    );

    app.post(
      "/ops/notices",
      { ...adminGuard, schema: { tags, body: CreatePlatformNotice, response: { 201: PlatformNotice } } },
      async (req, reply) => reply.code(201).send(await ops.createNotice(actor(req), req.body)),
    );

    app.patch(
      "/ops/notices/:id",
      {
        ...adminGuard,
        schema: { tags, params: IdParam, body: UpdatePlatformNotice, response: { 200: PlatformNotice } },
      },
      (req) => ops.updateNotice(actor(req), req.params.id, req.body),
    );

    app.delete(
      "/ops/notices/:id",
      { ...adminGuard, schema: { tags, params: IdParam } },
      async (req, reply) => {
        await ops.deleteNotice(actor(req), req.params.id);
        return reply.code(204).send();
      },
    );

    app.get(
      "/ops/metrics",
      { ...opsGuard, schema: { tags, response: { 200: RuntimeMetricsSnapshot } } },
      async () => metrics.snapshot(),
    );

    app.post(
      "/ops/maintenance/sweep",
      { ...opsGuard, schema: { tags, response: { 200: MaintenanceSweepResult } } },
      async () => sweepExpiredRecords(db),
    );
  };
}

/** Public student-facing active notices route mounted under `/v1`. */
export function publicOpsRoutes(db: Database): FastifyPluginAsyncZod {
  const ops = createOpsService(db);
  return async (app) => {
    registerPublicEtagCache(app);
    app.get("/notices", { schema: { tags: ["learn"], response: { 200: z.array(PlatformNotice) } } }, () =>
      ops.listActiveNotices(),
    );
  };
}

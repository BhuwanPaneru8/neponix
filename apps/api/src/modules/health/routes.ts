import { HealthResponse } from "@elearning/contracts";
import type { FastifyReply } from "fastify";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";

export interface HealthDeps {
  ping(): Promise<boolean>;
  version: string;
}

const LiveResponse = z.object({
  status: z.literal("ok"),
  version: z.string(),
  uptimeSec: z.number().int().nonnegative(),
  time: z.iso.datetime(),
});

async function respondWithReadiness(deps: HealthDeps, reply: FastifyReply, includeLatencyHeader: boolean) {
  const startNs = process.hrtime.bigint();
  const databaseUp = await deps.ping();
  if (includeLatencyHeader) {
    const pingMs = Math.round((Number(process.hrtime.bigint() - startNs) / 1_000_000) * 100) / 100;
    reply.header("x-db-ping-ms", pingMs.toFixed(2));
  }
  const body: HealthResponse = {
    status: databaseUp ? "ok" : "degraded",
    version: deps.version,
    checks: { database: databaseUp ? "up" : "down" },
    time: new Date().toISOString(),
  };
  return reply.code(databaseUp ? 200 : 503).send(body);
}

/** Liveness and readiness probes: `/health`, `/health/live` (zero-DB), and `/health/ready`. */
export function healthRoutes(deps: HealthDeps): FastifyPluginAsyncZod {
  return async (app) => {
    app.get(
      "/health",
      { schema: { tags: ["ops"], response: { 200: HealthResponse, 503: HealthResponse } } },
      async (_request, reply) => respondWithReadiness(deps, reply, false),
    );

    app.get("/health/live", { schema: { tags: ["ops"], response: { 200: LiveResponse } } }, async () => ({
      status: "ok" as const,
      version: deps.version,
      uptimeSec: Math.round(process.uptime()),
      time: new Date().toISOString(),
    }));

    app.get(
      "/health/ready",
      { schema: { tags: ["ops"], response: { 200: HealthResponse, 503: HealthResponse } } },
      async (_request, reply) => respondWithReadiness(deps, reply, true),
    );
  };
}

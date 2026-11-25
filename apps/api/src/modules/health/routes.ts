import { HealthResponse } from "@elearning/contracts";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";

export interface HealthDeps {
  ping(): Promise<boolean>;
  version: string;
}

/** Liveness and readiness: reports whether the API can reach its database. */
export function healthRoutes(deps: HealthDeps): FastifyPluginAsyncZod {
  return async (app) => {
    app.get(
      "/health",
      { schema: { tags: ["ops"], response: { 200: HealthResponse, 503: HealthResponse } } },
      async (_request, reply) => {
        const databaseUp = await deps.ping();
        const body: HealthResponse = {
          status: databaseUp ? "ok" : "degraded",
          version: deps.version,
          checks: { database: databaseUp ? "up" : "down" },
          time: new Date().toISOString(),
        };
        return reply.code(databaseUp ? 200 : 503).send(body);
      },
    );
  };
}

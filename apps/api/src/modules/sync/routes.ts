import { SyncPullResponse, SyncPushRequest, SyncPushResponse } from "@elearning/contracts";
import rateLimit, { type FastifyRateLimitStoreCtor } from "@fastify/rate-limit";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { type AuthResolver, type AuthUser, requireUser } from "../../lib/auth.js";
import type { SyncService } from "./service.js";

const tags = ["sync"];

/** Authenticated learner sync endpoints (`GET/POST /v1/sync`). */
export function syncRoutes(
  service: SyncService,
  auth: AuthResolver,
  rateLimitStore?: FastifyRateLimitStoreCtor,
): FastifyPluginAsyncZod {
  return async (app) => {
    const authed = { onRequest: requireUser(auth) };
    const actor = (request: { user?: AuthUser }): AuthUser => {
      if (!request.user) throw new Error("user guard did not run");
      return request.user;
    };

    await app.register(rateLimit, {
      global: false,
      skipOnError: true,
      ...(rateLimitStore ? { store: rateLimitStore } : {}),
    });

    app.addHook("onSend", async (_request, reply, payload) => {
      if (!reply.hasHeader("cache-control")) reply.header("cache-control", "no-store");
      return payload;
    });

    app.get("/sync", { ...authed, schema: { tags, response: { 200: SyncPullResponse } } }, (req) =>
      service.pull(actor(req).id),
    );

    app.post(
      "/sync",
      {
        ...authed,
        config: { rateLimit: { max: 60, timeWindow: "1 minute" } },
        schema: { tags, body: SyncPushRequest, response: { 200: SyncPushResponse } },
      },
      (req) => service.push(actor(req).id, req.body),
    );
  };
}

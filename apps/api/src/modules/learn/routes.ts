import { createHash } from "node:crypto";
import { Catalog, ContentReportCreated, CreateContentReport, NodePage, Outline } from "@elearning/contracts";
import rateLimit from "@fastify/rate-limit";
import type { FastifyReply, FastifyRequest } from "fastify";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import type { LearnService } from "./service.js";

const tags = ["learn"];
const IdParam = z.object({ id: z.uuid() });

/**
 * Sends JSON with an ETag and short public caching, answering 304 when the client already has it.
 * Students on weak connections then re-download a page only when its content has changed.
 */
function cached(request: FastifyRequest, reply: FastifyReply, body: unknown) {
  const json = JSON.stringify(body);
  const etag = `W/"${createHash("sha256").update(json).digest("base64url").slice(0, 27)}"`;
  reply
    .header("etag", etag)
    .header("cache-control", "public, max-age=60, stale-while-revalidate=86400")
    .header("vary", "accept-encoding");
  if (request.headers["if-none-match"] === etag) return reply.code(304).send();
  return reply.type("application/json; charset=utf-8").send(json);
}

/** Public, read-only learning routes for students, mounted under /v1. No sign-in is needed (S-01). */
export function learnRoutes(service: LearnService): FastifyPluginAsyncZod {
  return async (app) => {
    await app.register(rateLimit, { global: false });

    app.get("/catalog", { schema: { tags, response: { 200: Catalog } } }, async (req, reply) =>
      cached(req, reply, await service.catalog()),
    );
    app.get(
      "/curricula/:id/outline",
      { schema: { tags, params: IdParam, response: { 200: Outline } } },
      async (req, reply) => cached(req, reply, await service.outline(req.params.id)),
    );
    app.get(
      "/nodes/:id",
      { schema: { tags, params: IdParam, response: { 200: NodePage } } },
      async (req, reply) => cached(req, reply, await service.nodePage(req.params.id)),
    );

    app.post(
      "/reports",
      {
        // Anyone can report without an account, so limit how fast one client can do it.
        config: { rateLimit: { max: 10, timeWindow: "1 minute" } },
        schema: { tags, body: CreateContentReport, response: { 201: ContentReportCreated } },
      },
      async (req, reply) => reply.code(201).send(await service.report(req.body)),
    );
  };
}

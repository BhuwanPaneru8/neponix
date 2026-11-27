import { createHash } from "node:crypto";
import {
  Catalog,
  CheckAnswer,
  CheckResult,
  ContentReportCreated,
  CreateContentReport,
  NodePage,
  Outline,
  PracticeItemsQuery,
  PracticeQuestion,
  PracticeSet,
} from "@elearning/contracts";
import rateLimit from "@fastify/rate-limit";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import type { LearnService } from "./service.js";

const tags = ["learn"];
const IdParam = z.object({ id: z.uuid() });

function matchesIfNoneMatch(header: string | undefined, etag: string): boolean {
  if (!header) return false;
  const norm = (value: string) => value.trim().replace(/^W\//, "");
  const target = norm(etag);
  return header.split(",").some((part) => part.trim() === "*" || norm(part) === target);
}

/** Public, read-only learning routes for students, mounted under /v1. No sign-in is needed (S-01). */
export function learnRoutes(service: LearnService): FastifyPluginAsyncZod {
  return async (app) => {
    await app.register(rateLimit, { global: false });

    // Compute ETags after Fastify's Zod serializer runs, so unmodeled fields (like keys) stay stripped.
    app.addHook("onSend", async (request, reply, payload) => {
      if (request.method !== "GET" || reply.statusCode !== 200 || typeof payload !== "string") return payload;
      const etag = `W/"${createHash("sha256").update(payload).digest("base64url").slice(0, 27)}"`;
      reply
        .header("etag", etag)
        .header("cache-control", "public, max-age=60, stale-while-revalidate=86400")
        .header("vary", "accept-encoding");
      if (matchesIfNoneMatch(request.headers["if-none-match"], etag)) {
        reply.code(304);
        return "";
      }
      return payload;
    });

    app.get("/catalog", { schema: { tags, response: { 200: Catalog } } }, () => service.catalog());
    app.get(
      "/curricula/:id/outline",
      { schema: { tags, params: IdParam, response: { 200: Outline } } },
      (req) => service.outline(req.params.id),
    );
    app.get("/nodes/:id", { schema: { tags, params: IdParam, response: { 200: NodePage } } }, (req) =>
      service.nodePage(req.params.id),
    );

    app.get(
      "/nodes/:id/practice",
      { schema: { tags, params: IdParam, response: { 200: PracticeSet } } },
      (req) => service.practiceSet(req.params.id),
    );
    app.get(
      "/practice/items",
      {
        schema: {
          tags,
          querystring: PracticeItemsQuery,
          response: { 200: z.object({ questions: z.array(PracticeQuestion.omit({ nodeId: true })) }) },
        },
      },
      (req) => service.practiceItems(req.query.ids),
    );
    app.post(
      "/practice/check",
      {
        // Generous enough for a fast student, low enough to stop scripted key harvesting.
        config: { rateLimit: { max: 120, timeWindow: "1 minute" } },
        schema: { tags, body: CheckAnswer, response: { 200: CheckResult } },
      },
      (req) => service.check(req.body),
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

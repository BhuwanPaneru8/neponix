import { createHash } from "node:crypto";
import type { FastifyInstance } from "fastify";

const DEFAULT_CACHE_CONTROL = "public, max-age=60, stale-while-revalidate=86400";

function normalizeEtag(value: string): string {
  return value.trim().replace(/^W\//, "");
}

/**
 * Checks whether an HTTP `If-None-Match` header matches the given weak or strong ETag
 * per RFC 9110 weak comparison (`W/"x"` matches `"x"` and `W/"x"`, plus `*` and lists).
 */
export function matchesIfNoneMatch(header: string | undefined, etag: string): boolean {
  if (!header) return false;
  const target = normalizeEtag(etag);
  return header.split(",").some((part) => {
    const trimmed = part.trim();
    return trimmed === "*" || (trimmed.length > 0 && normalizeEtag(trimmed) === target);
  });
}

/** Computes a compact weak SHA-256 ETag matching our serialized JSON responses. */
export function computeWeakEtag(payload: string): string {
  return `W/"${createHash("sha256").update(payload).digest("base64url").slice(0, 27)}"`;
}

/**
 * Registers ETag + conditional-GET (`304 Not Modified`) caching on public read-only routes.
 * Runs in `onSend` after Fastify's Zod serializer strips any unmodeled fields.
 */
export function registerPublicEtagCache(app: FastifyInstance, options?: { cacheControl?: string }): void {
  const cacheControl = options?.cacheControl ?? DEFAULT_CACHE_CONTROL;

  app.addHook("onSend", async (request, reply, payload) => {
    if (request.method !== "GET" || reply.statusCode !== 200 || typeof payload !== "string") {
      return payload;
    }
    const etag = computeWeakEtag(payload);
    reply.header("etag", etag).header("cache-control", cacheControl).header("vary", "accept-encoding");
    if (matchesIfNoneMatch(request.headers["if-none-match"], etag)) {
      reply.code(304);
      return "";
    }
    return payload;
  });
}

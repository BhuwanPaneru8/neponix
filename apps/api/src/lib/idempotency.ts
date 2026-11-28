import { createHash } from "node:crypto";
import { and, eq, gt } from "drizzle-orm";
import type { FastifyInstance, FastifyRequest } from "fastify";
import type { Database } from "../db/client.js";
import { idempotencyKeys } from "../db/schema/index.js";
import { badRequest, conflict } from "./errors.js";

const IDEMPOTENCY_KEY_RE = /^[\x21-\x7E]{8,128}$/;
const TTL_MS = 24 * 60 * 60 * 1000;

declare module "fastify" {
  interface FastifyRequest {
    idempotency?: {
      scope: string;
      key: string;
      requestHash: string;
      replayed: boolean;
    };
  }
}

/** Validates an `Idempotency-Key` header: 8–128 printable ASCII chars with no whitespace. */
export function validateIdempotencyKey(raw: string): string | null {
  const trimmed = raw.trim();
  return IDEMPOTENCY_KEY_RE.test(trimmed) ? trimmed : null;
}

/** Stable SHA-256 hex digest of a request body so reusing a key with different data fails cleanly. */
export function hashRequestBody(body: unknown): string {
  return createHash("sha256")
    .update(JSON.stringify(body ?? null))
    .digest("hex");
}

function scopeFor(request: FastifyRequest): string {
  const actor = request.user?.id ?? "anon";
  const path = request.routeOptions?.url ?? request.url.split("?")[0] ?? request.url;
  return `${actor}:${request.method}:${path}`;
}

/**
 * Persists successful mutation responses keyed by `(actor:method:route, Idempotency-Key)` so
 * mobile retries over unstable networks never create duplicate records (architecture §4).
 */
export function registerIdempotency(app: FastifyInstance, db: Database): void {
  app.addHook("preHandler", async (request, reply) => {
    if (request.method !== "POST" && request.method !== "PUT" && request.method !== "PATCH") return;
    const rawHeader = request.headers["idempotency-key"];
    if (rawHeader === undefined) return;
    const raw = Array.isArray(rawHeader) ? rawHeader[0] : rawHeader;
    const key = raw ? validateIdempotencyKey(raw) : null;
    if (!key) {
      throw badRequest(
        "invalid_idempotency_key",
        "Idempotency-Key must be 8–128 non-whitespace ASCII characters",
      );
    }

    const scope = scopeFor(request);
    const requestHash = hashRequestBody(request.body);
    const [existing] = await db.orm
      .select({
        requestHash: idempotencyKeys.requestHash,
        statusCode: idempotencyKeys.statusCode,
        responseBody: idempotencyKeys.responseBody,
        contentType: idempotencyKeys.contentType,
      })
      .from(idempotencyKeys)
      .where(
        and(
          eq(idempotencyKeys.scope, scope),
          eq(idempotencyKeys.key, key),
          gt(idempotencyKeys.expiresAt, new Date()),
        ),
      )
      .limit(1);

    if (existing) {
      if (existing.requestHash !== requestHash) {
        throw conflict(
          "idempotency_conflict",
          "Idempotency-Key was already used with a different request payload",
        );
      }
      request.idempotency = { scope, key, requestHash, replayed: true };
      return reply
        .code(existing.statusCode)
        .type(existing.contentType)
        .header("x-idempotent-replayed", "true")
        .send(existing.responseBody);
    }

    request.idempotency = { scope, key, requestHash, replayed: false };
  });

  app.addHook("onSend", async (request, reply, payload) => {
    const state = request.idempotency;
    if (!state || state.replayed || reply.statusCode >= 500 || typeof payload !== "string") {
      return payload;
    }
    const contentType = String(reply.getHeader("content-type") ?? "application/json");
    const expiresAt = new Date(Date.now() + TTL_MS);
    try {
      await db.orm
        .insert(idempotencyKeys)
        .values({
          scope: state.scope,
          key: state.key,
          requestHash: state.requestHash,
          statusCode: reply.statusCode,
          responseBody: payload,
          contentType,
          expiresAt,
        })
        .onConflictDoNothing();
    } catch (err) {
      request.log.warn({ err }, "failed to persist idempotency key");
    }
    return payload;
  });
}

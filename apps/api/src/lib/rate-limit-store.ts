import type { FastifyRateLimitStoreCtor } from "@fastify/rate-limit";
import type { Database } from "../db/client.js";

/**
 * PostgreSQL-backed `@fastify/rate-limit` store using an UNLOGGED table (`rate_limit_buckets`) so
 * multiple API instances behind a load balancer share the exact same limits without Redis.
 */
export function createPostgresRateLimitStore(db: Database): FastifyRateLimitStoreCtor {
  class PostgresRateLimitStore {
    private readonly prefix: string;

    constructor(_options: Record<string, unknown>, prefix = "") {
      this.prefix = prefix;
    }

    incr(
      key: string,
      callback: (error: Error | null, result?: { current: number; ttl: number }) => void,
      timeWindow: number,
      _max: number,
    ): void {
      const scopedKey = `${this.prefix}${key}`;
      const windowMs = Math.max(1000, Math.floor(timeWindow));
      db.sql<{ hits: number; ttl: number }[]>`
        INSERT INTO rate_limit_buckets (key, hits, reset_at)
        VALUES (${scopedKey}, 1, now() + (${windowMs}::text || ' milliseconds')::interval)
        ON CONFLICT (key) DO UPDATE
        SET
          hits = CASE
            WHEN rate_limit_buckets.reset_at <= now() THEN 1
            ELSE rate_limit_buckets.hits + 1
          END,
          reset_at = CASE
            WHEN rate_limit_buckets.reset_at <= now() THEN now() + (${windowMs}::text || ' milliseconds')::interval
            ELSE rate_limit_buckets.reset_at
          END
        RETURNING
          hits,
          GREATEST(0, FLOOR(EXTRACT(EPOCH FROM (reset_at - now())) * 1000))::int AS ttl
      `
        .then(([row]) => {
          callback(null, { current: Number(row?.hits ?? 1), ttl: Number(row?.ttl ?? windowMs) });
        })
        .catch((err: unknown) => {
          callback(err instanceof Error ? err : new Error("rate limit store error"));
        });
    }

    child(routeOptions: { path: string; prefix: string }): PostgresRateLimitStore {
      return new PostgresRateLimitStore({}, `${routeOptions.prefix}${routeOptions.path}:`);
    }
  }

  return PostgresRateLimitStore as unknown as FastifyRateLimitStoreCtor;
}

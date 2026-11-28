import { lt } from "drizzle-orm";
import type { Database } from "../../db/client.js";
import { idempotencyKeys, rateLimitBuckets, sessions, verifications } from "../../db/schema/index.js";

export interface SweepResult {
  idempotencyKeys: number;
  rateLimitBuckets: number;
  sessions: number;
  verifications: number;
  durationMs: number;
}

export interface MaintenanceLogger {
  info(obj: Record<string, unknown>, msg: string): void;
  warn(obj: Record<string, unknown>, msg: string): void;
}

/** Deletes expired operational and authentication tokens so table size remains bounded. */
export async function sweepExpiredRecords(db: Database, now = new Date()): Promise<SweepResult> {
  const startNs = process.hrtime.bigint();

  const expiredIdempotency = await db.orm
    .delete(idempotencyKeys)
    .where(lt(idempotencyKeys.expiresAt, now))
    .returning({ key: idempotencyKeys.key });

  const expiredRateLimits = await db.orm
    .delete(rateLimitBuckets)
    .where(lt(rateLimitBuckets.resetAt, now))
    .returning({ key: rateLimitBuckets.key });

  const expiredSessions = await db.orm
    .delete(sessions)
    .where(lt(sessions.expiresAt, now))
    .returning({ id: sessions.id });

  const expiredVerifications = await db.orm
    .delete(verifications)
    .where(lt(verifications.expiresAt, now))
    .returning({ id: verifications.id });

  const durationMs = Math.round((Number(process.hrtime.bigint() - startNs) / 1_000_000) * 100) / 100;

  return {
    idempotencyKeys: expiredIdempotency.length,
    rateLimitBuckets: expiredRateLimits.length,
    sessions: expiredSessions.length,
    verifications: expiredVerifications.length,
    durationMs,
  };
}

/**
 * Periodically purges expired TTL rows without blocking event-loop shutdown (`timer.unref()`).
 * Guards against overlapping runs when a sweep takes longer than the interval.
 */
export function startMaintenanceSweeper(
  db: Database,
  logger: MaintenanceLogger,
  intervalMs: number,
): { stop(): void; runNow(): Promise<SweepResult> } {
  let running = false;

  const runNow = async (): Promise<SweepResult> => {
    if (running) {
      return { idempotencyKeys: 0, rateLimitBuckets: 0, sessions: 0, verifications: 0, durationMs: 0 };
    }
    running = true;
    try {
      const result = await sweepExpiredRecords(db);
      const totalDeleted =
        result.idempotencyKeys + result.rateLimitBuckets + result.sessions + result.verifications;
      if (totalDeleted > 0) {
        logger.info({ sweep: result }, "expired records purged");
      }
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : "unknown error";
      logger.warn({ err: message }, "maintenance sweep failed");
      throw err;
    } finally {
      running = false;
    }
  };

  const timer = setInterval(() => {
    void runNow().catch(() => {
      // Logged inside runNow; keep interval alive for the next scheduled cycle.
    });
  }, intervalMs);
  timer.unref();

  return {
    stop() {
      clearInterval(timer);
    },
    runNow,
  };
}

import type { SyncPullResponse, SyncPushRequest, SyncPushResponse } from "@elearning/contracts";
import type { Database } from "../../db/client.js";
import {
  crowdStats,
  pullUserState,
  upsertProfilePrefs,
  upsertSaved,
  upsertSessionsAndResponses,
  upsertTopicCompletions,
} from "./repo.js";

/** Idempotent offline-to-cloud progress sync service (M6, D-027). */
export interface SyncDeps {
  /** Identity's consent gate; throws when this learner's data may not be stored yet. */
  assertMayStoreLearningData: (userId: string) => Promise<void>;
  /** Resolves known syllabus nodeIds so fabricated or deleted IDs are pruned before storage (SR-13). */
  existingNodeIds?: (ids: readonly string[]) => Promise<Set<string>>;
}

async function filterSavedNodes(
  items: NonNullable<SyncPushRequest["saved"]>,
  existingNodeIds: NonNullable<SyncDeps["existingNodeIds"]>,
) {
  const known = await existingNodeIds([...new Set(items.map((item) => item.nodeId))]);
  return items.filter((item) => known.has(item.nodeId));
}

export function createSyncService(db: Database, deps: SyncDeps) {
  return {
    pull: (userId: string): Promise<SyncPullResponse> => pullUserState(db.orm, userId),

    /** Every session and topic completion, uncapped, for the learner's data export (D-066). */
    exportAll: (userId: string): Promise<SyncPullResponse> => pullUserState(db.orm, userId, { limit: null }),

    push: async (userId: string, input: SyncPushRequest): Promise<SyncPushResponse> => {
      await deps.assertMayStoreLearningData(userId);
      const saved =
        input.saved?.length && deps.existingNodeIds
          ? await filterSavedNodes(input.saved, deps.existingNodeIds)
          : input.saved;
      return db.orm.transaction(async (tx) => {
        const { acceptedSessions, acceptedResponses } = await upsertSessionsAndResponses(
          tx,
          userId,
          input.sessions,
        );
        const acceptedCompletions = await upsertTopicCompletions(tx, userId, input.topicCompletions);
        await upsertSaved(tx, userId, saved);
        if (input.prefs) await upsertProfilePrefs(tx, userId, input.prefs);
        const state = await pullUserState(tx, userId);

        return {
          acceptedSessions,
          acceptedResponses,
          acceptedCompletions,
          serverTime: state.serverTime,
          state,
        };
      });
    },
  };
}

export type SyncService = ReturnType<typeof createSyncService>;

/**
 * Answer counts per question across all learners, for calibrating difficulty (D-138). Kept for
 * ten minutes per question: counts change slowly, and tests are built often.
 */
export function createCrowdStats(db: Database, ttlMs = 10 * 60_000) {
  const cache = new Map<string, { value: { attempts: number; correct: number } | null; at: number }>();
  return async (itemIds: readonly string[]): Promise<Map<string, { attempts: number; correct: number }>> => {
    const now = Date.now();
    const out = new Map<string, { attempts: number; correct: number }>();
    const missing: string[] = [];
    for (const id of itemIds) {
      const hit = cache.get(id);
      if (hit && now - hit.at < ttlMs) {
        if (hit.value) out.set(id, hit.value);
      } else missing.push(id);
    }
    if (missing.length > 0) {
      const fresh = await crowdStats(db.orm, missing);
      for (const id of missing) {
        const value = fresh.get(id) ?? null;
        cache.set(id, { value, at: now });
        if (value) out.set(id, value);
      }
      // Keep the cache to a bounded size on a small server.
      if (cache.size > 50_000) cache.clear();
    }
    return out;
  };
}

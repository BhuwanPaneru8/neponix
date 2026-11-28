import type { SyncPullResponse, SyncPushRequest, SyncPushResponse } from "@elearning/contracts";
import type { Database } from "../../db/client.js";
import {
  pullUserState,
  upsertProfilePrefs,
  upsertSessionsAndResponses,
  upsertTopicCompletions,
} from "./repo.js";

/** Idempotent offline-to-cloud progress sync service (M6, D-027). */
export interface SyncDeps {
  /** Identity's consent gate; throws when this learner's data may not be stored yet. */
  assertMayStoreLearningData: (userId: string) => Promise<void>;
}

export function createSyncService(db: Database, deps: SyncDeps) {
  return {
    pull: (userId: string): Promise<SyncPullResponse> => pullUserState(db.orm, userId),

    push: async (userId: string, input: SyncPushRequest): Promise<SyncPushResponse> => {
      await deps.assertMayStoreLearningData(userId);
      return db.orm.transaction(async (tx) => {
        const { acceptedSessions, acceptedResponses } = await upsertSessionsAndResponses(
          tx,
          userId,
          input.sessions,
        );
        const acceptedCompletions = await upsertTopicCompletions(tx, userId, input.topicCompletions);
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

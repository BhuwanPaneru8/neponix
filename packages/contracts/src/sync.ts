import { z } from "zod";
import { Locale } from "./common.js";
import { QuestionType } from "./content.js";

/** Learner progress synchronization schemas & deterministic merge helpers (M6, D-027). */

export const SyncMarking = z.enum(["auto", "self"]);
export type SyncMarking = z.infer<typeof SyncMarking>;

export const SyncSessionKind = z.enum(["topic", "retry", "revision", "mock", "today", "custom"]);
export type SyncSessionKind = z.infer<typeof SyncSessionKind>;

const halfStep = (min: number) =>
  z
    .number()
    .min(min)
    .refine((n) => Number.isInteger(n * 2), "must be in 0.5-mark steps");

export const SyncPracticeResponse = z
  .object({
    id: z.uuid(),
    itemId: z.uuid(),
    versionId: z.uuid(),
    questionType: QuestionType,
    score: halfStep(0),
    maxScore: halfStep(0.5),
    marking: SyncMarking,
    answeredAt: z.iso.datetime(),
    nodeId: z.uuid().nullable(),
  })
  .refine((r) => r.score <= r.maxScore, "score cannot exceed maxScore");
export type SyncPracticeResponse = z.infer<typeof SyncPracticeResponse>;

export const SyncPracticeSession = z.object({
  id: z.uuid(),
  kind: SyncSessionKind,
  nodeId: z.uuid().nullable(),
  mockPaperId: z.uuid().nullable().optional(),
  durationSec: z.number().int().nonnegative().optional(),
  titleNe: z.string().max(200),
  titleEn: z.string().max(200),
  startedAt: z.iso.datetime(),
  finishedAt: z.iso.datetime().nullable(),
  responses: z.array(SyncPracticeResponse).max(200),
});
export type SyncPracticeSession = z.infer<typeof SyncPracticeSession>;

export const SyncTopicCompletion = z.object({
  nodeId: z.uuid(),
  completedAt: z.iso.datetime(),
  removedAt: z.iso.datetime().nullable().optional(),
});
export type SyncTopicCompletion = z.infer<typeof SyncTopicCompletion>;

/** What a learner can save to come back to (D-080). */
export const SavedKind = z.enum(["topic", "chapter"]);
export type SavedKind = z.infer<typeof SavedKind>;

/** A saved topic or chapter; un-saving keeps a tombstone so the newest change wins across phones. */
export const SyncSavedItem = z.object({
  nodeId: z.uuid(),
  kind: SavedKind,
  savedAt: z.iso.datetime(),
  removedAt: z.iso.datetime().nullable().optional(),
});
export type SyncSavedItem = z.infer<typeof SyncSavedItem>;

export const SyncPrefs = z.object({
  preferredLocale: Locale.optional(),
  schoolName: z.string().trim().max(120).optional(),
  districtCode: z.string().trim().max(32).optional(),
});
export type SyncPrefs = z.infer<typeof SyncPrefs>;

export const SyncPushRequest = z.object({
  sessions: z.array(SyncPracticeSession).max(100),
  topicCompletions: z.array(SyncTopicCompletion).max(500),
  /** Optional, so app versions from before D-080 still sync. */
  saved: z.array(SyncSavedItem).max(500).default([]),
  prefs: SyncPrefs.optional(),
});
export type SyncPushRequest = z.infer<typeof SyncPushRequest>;

export const SyncPullResponse = z.object({
  serverTime: z.iso.datetime(),
  sessions: z.array(SyncPracticeSession),
  topicCompletions: z.array(SyncTopicCompletion),
  saved: z.array(SyncSavedItem),
});
export type SyncPullResponse = z.infer<typeof SyncPullResponse>;

export const SyncPushResponse = z.object({
  acceptedSessions: z.number().int().nonnegative(),
  acceptedResponses: z.number().int().nonnegative(),
  acceptedCompletions: z.number().int().nonnegative(),
  serverTime: z.iso.datetime(),
  state: SyncPullResponse,
});
export type SyncPushResponse = z.infer<typeof SyncPushResponse>;

function mergeResponses(
  left: readonly SyncPracticeResponse[],
  right: readonly SyncPracticeResponse[],
): SyncPracticeResponse[] {
  const byId = new Map<string, SyncPracticeResponse>();
  for (const r of left) byId.set(r.id, r);
  for (const r of right) {
    if (!byId.has(r.id)) byId.set(r.id, r);
  }
  return Array.from(byId.values()).sort((a, b) => Date.parse(a.answeredAt) - Date.parse(b.answeredAt));
}

function newerFinishedAt(a: string | null, b: string | null): string | null {
  if (!a) return b;
  if (!b) return a;
  return Date.parse(a) >= Date.parse(b) ? a : b;
}

function completionTimestamp(c: SyncTopicCompletion): number {
  const completedMs = Date.parse(c.completedAt);
  const removedMs = c.removedAt ? Date.parse(c.removedAt) : 0;
  return Math.max(Number.isFinite(completedMs) ? completedMs : 0, Number.isFinite(removedMs) ? removedMs : 0);
}

/**
 * Deterministically merges local device progress with server state without creating duplicates.
 * Sessions and responses deduplicate by client UUIDv7; topic completions use last-writer-wins.
 */
export function mergeSyncState(
  local: {
    sessions: readonly SyncPracticeSession[];
    topicCompletions: readonly SyncTopicCompletion[];
  },
  remote: {
    sessions: readonly SyncPracticeSession[];
    topicCompletions: readonly SyncTopicCompletion[];
  },
): {
  sessions: SyncPracticeSession[];
  topicCompletions: SyncTopicCompletion[];
} {
  const sessionMap = new Map<string, SyncPracticeSession>();
  for (const s of [...remote.sessions, ...local.sessions]) {
    const existing = sessionMap.get(s.id);
    if (!existing) {
      sessionMap.set(s.id, {
        id: s.id,
        kind: s.kind,
        nodeId: s.nodeId,
        ...(s.mockPaperId !== undefined ? { mockPaperId: s.mockPaperId } : {}),
        ...(s.durationSec !== undefined ? { durationSec: s.durationSec } : {}),
        titleNe: s.titleNe,
        titleEn: s.titleEn,
        startedAt: s.startedAt,
        finishedAt: s.finishedAt,
        responses: mergeResponses([], s.responses),
      });
      continue;
    }
    const maxDuration =
      existing.durationSec !== undefined || s.durationSec !== undefined
        ? Math.max(existing.durationSec ?? 0, s.durationSec ?? 0)
        : undefined;
    const mergedMockId = existing.mockPaperId ?? s.mockPaperId;
    sessionMap.set(s.id, {
      ...existing,
      ...(mergedMockId !== undefined ? { mockPaperId: mergedMockId } : {}),
      ...(maxDuration !== undefined ? { durationSec: maxDuration } : {}),
      finishedAt: newerFinishedAt(existing.finishedAt, s.finishedAt),
      responses: mergeResponses(existing.responses, s.responses),
    });
  }

  const sessions = Array.from(sessionMap.values()).sort(
    (a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt),
  );

  const completionMap = new Map<string, SyncTopicCompletion>();
  for (const c of [...remote.topicCompletions, ...local.topicCompletions]) {
    const existing = completionMap.get(c.nodeId);
    if (!existing || completionTimestamp(c) >= completionTimestamp(existing)) {
      completionMap.set(c.nodeId, {
        nodeId: c.nodeId,
        completedAt: c.completedAt,
        ...(c.removedAt !== undefined ? { removedAt: c.removedAt } : {}),
      });
    }
  }

  return {
    sessions,
    topicCompletions: Array.from(completionMap.values()),
  };
}

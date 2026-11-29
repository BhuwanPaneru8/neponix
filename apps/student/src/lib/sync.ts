import type { SyncPracticeSession, SyncPushRequest, SyncTopicCompletion } from "@elearning/contracts";
import { api } from "./api.js";
import {
  getPracticeSessions,
  type PracticeResponse,
  type PracticeSession,
  replacePracticeSessions,
} from "./practice.js";
import { applySyncedSaved, applySyncedTopicCompletions, getPrefs, type Prefs } from "./prefs.js";

const SYNC_META_KEY = "learn.sync.v1";

interface SyncMeta {
  lastSyncedAt: string | null;
}

export function getLastSyncedAt(): string | null {
  try {
    const parsed = JSON.parse(localStorage.getItem(SYNC_META_KEY) ?? "null") as SyncMeta | null;
    return typeof parsed?.lastSyncedAt === "string" ? parsed.lastSyncedAt : null;
  } catch {
    return null;
  }
}

export function clearSyncMeta(): void {
  try {
    localStorage.removeItem(SYNC_META_KEY);
  } catch {
    // Ignore restricted storage errors.
  }
}

function saveLastSyncedAt(at: string): void {
  try {
    localStorage.setItem(SYNC_META_KEY, JSON.stringify({ lastSyncedAt: at }));
  } catch {
    // Ignore storage quota errors.
  }
}

/** Maps local device sessions and completion history into a cloud sync payload (M6, D-027). */
export function localToSyncPayload(sessions: readonly PracticeSession[], prefs: Prefs): SyncPushRequest {
  const syncSessions: SyncPracticeSession[] = sessions.slice(0, 100).map((s) => ({
    id: s.id,
    kind: s.kind,
    nodeId: s.nodeId,
    ...(s.mockPaperId !== undefined ? { mockPaperId: s.mockPaperId } : {}),
    ...(s.durationSec !== undefined ? { durationSec: s.durationSec } : {}),
    titleNe: s.title.ne,
    titleEn: s.title.en,
    startedAt: s.startedAt,
    finishedAt: s.finishedAt,
    responses: s.responses.slice(0, 200).map((r) => ({
      id: r.id,
      itemId: r.itemId,
      versionId: r.versionId,
      questionType: r.questionType,
      score: r.score,
      maxScore: r.maxScore,
      marking: r.marking,
      answeredAt: r.answeredAt,
      nodeId: r.nodeId,
    })),
  }));

  const fallbackCompletedAt = new Date().toISOString();
  const completionMap = new Map<string, SyncTopicCompletion>();
  for (const [nodeId, entry] of Object.entries(prefs.doneTopicLog ?? {})) {
    completionMap.set(nodeId, {
      nodeId,
      completedAt: entry.completedAt,
      ...(entry.removedAt !== undefined ? { removedAt: entry.removedAt } : {}),
    });
  }
  for (const nodeId of prefs.doneTopics) {
    if (!completionMap.has(nodeId)) {
      completionMap.set(nodeId, { nodeId, completedAt: fallbackCompletedAt, removedAt: null });
    }
  }

  return {
    sessions: syncSessions,
    topicCompletions: Array.from(completionMap.values()).slice(0, 500),
    saved: Object.entries(prefs.saved ?? {})
      .slice(0, 500)
      .map(([nodeId, e]) => ({
        nodeId,
        kind: e.kind,
        savedAt: e.savedAt,
        ...(e.removedAt !== undefined ? { removedAt: e.removedAt } : {}),
      })),
    prefs: {
      preferredLocale: prefs.locale,
      ...(prefs.school ? { schoolName: prefs.school } : {}),
      ...(prefs.district ? { districtCode: prefs.district } : {}),
    },
  };
}

function newerFinishedAt(a: string | null, b: string | null): string | null {
  if (!a) return b;
  if (!b) return a;
  return Date.parse(a) >= Date.parse(b) ? a : b;
}

/**
 * Merges server sessions into local sessions without dropping local inline question previews
 * used in the device's mistakes list.
 */
export function mergeLocalAndRemoteSessions(
  local: readonly PracticeSession[],
  remote: readonly SyncPracticeSession[],
): PracticeSession[] {
  const localPreviews = new Map<string, PracticeResponse["preview"]>();
  for (const session of local) {
    for (const r of session.responses) {
      localPreviews.set(r.id, r.preview);
    }
  }

  const bySessionId = new Map<string, PracticeSession>();
  for (const s of local) {
    bySessionId.set(s.id, s);
  }

  for (const rs of remote) {
    const convertedResponses: PracticeResponse[] = rs.responses.map((r) => ({
      id: r.id,
      itemId: r.itemId,
      versionId: r.versionId,
      questionType: r.questionType,
      score: r.score,
      maxScore: r.maxScore,
      marking: r.marking,
      answeredAt: r.answeredAt,
      nodeId: r.nodeId,
      preview: localPreviews.get(r.id) ?? {},
    }));

    const existing = bySessionId.get(rs.id);
    if (!existing) {
      bySessionId.set(rs.id, {
        id: rs.id,
        kind: rs.kind,
        nodeId: rs.nodeId,
        ...(rs.mockPaperId !== undefined ? { mockPaperId: rs.mockPaperId } : {}),
        ...(rs.durationSec !== undefined ? { durationSec: rs.durationSec } : {}),
        title: { ne: rs.titleNe, en: rs.titleEn },
        startedAt: rs.startedAt,
        finishedAt: rs.finishedAt,
        responses: convertedResponses,
      });
      continue;
    }

    const mergedResponsesById = new Map<string, PracticeResponse>();
    for (const r of convertedResponses) mergedResponsesById.set(r.id, r);
    for (const r of existing.responses) {
      if (!mergedResponsesById.has(r.id)) mergedResponsesById.set(r.id, r);
    }
    const mergedResponses = Array.from(mergedResponsesById.values()).sort(
      (a, b) => Date.parse(a.answeredAt) - Date.parse(b.answeredAt),
    );
    const maxDuration =
      existing.durationSec !== undefined || rs.durationSec !== undefined
        ? Math.max(existing.durationSec ?? 0, rs.durationSec ?? 0)
        : undefined;
    const mergedMockId = existing.mockPaperId ?? rs.mockPaperId;

    bySessionId.set(rs.id, {
      ...existing,
      ...(mergedMockId !== undefined ? { mockPaperId: mergedMockId } : {}),
      ...(maxDuration !== undefined ? { durationSec: maxDuration } : {}),
      finishedAt: newerFinishedAt(existing.finishedAt, rs.finishedAt),
      responses: mergedResponses,
    });
  }

  return Array.from(bySessionId.values()).sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt));
}

/** Pushes local device progress and merges authoritative server state back to local stores. */
export async function syncNow(): Promise<{
  syncedAt: string;
  acceptedSessions: number;
  acceptedResponses: number;
  acceptedCompletions: number;
}> {
  const localSessions = getPracticeSessions();
  const payload = localToSyncPayload(localSessions, getPrefs());
  const res = await api.syncPush(payload);

  const mergedSessions = mergeLocalAndRemoteSessions(getPracticeSessions(), res.state.sessions);
  replacePracticeSessions(mergedSessions);
  applySyncedTopicCompletions(res.state.topicCompletions);
  // Older servers (before D-080) send no saved items.
  applySyncedSaved(res.state.saved ?? []);
  saveLastSyncedAt(res.serverTime);

  return {
    syncedAt: res.serverTime,
    acceptedSessions: res.acceptedSessions,
    acceptedResponses: res.acceptedResponses,
    acceptedCompletions: res.acceptedCompletions,
  };
}

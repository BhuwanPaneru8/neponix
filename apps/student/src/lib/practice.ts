import type { CustomTestItemHistory, Inline, QuestionType } from "@elearning/contracts";
import { useSyncExternalStore } from "react";

/**
 * Practice history on the device (P-05) until accounts and sync arrive (M6). Records carry client
 * UUIDv7 ids and the exact item version, matching the server's response table, so they can be
 * uploaded later without duplicates (D-027).
 */
export interface PracticeResponse {
  id: string;
  itemId: string;
  versionId: string;
  questionType: QuestionType;
  score: number;
  maxScore: number;
  /** Objective items are marked by the server; written items by the student (labelled as such). */
  marking: "auto" | "self";
  answeredAt: string;
  /** The question's first paragraph, for the mistakes list (maths stays as maths). */
  preview: { ne?: Inline[] | undefined; en?: Inline[] | undefined };
  nodeId: string | null;
  difficulty?: number;
}

export interface PracticeSession {
  id: string;
  kind: "topic" | "retry" | "revision" | "mock" | "today" | "custom";
  nodeId: string | null;
  mockPaperId?: string | null;
  durationSec?: number;
  title: { ne: string; en: string };
  startedAt: string;
  finishedAt: string | null;
  responses: PracticeResponse[];
}

interface Store {
  version: 1;
  sessions: PracticeSession[];
}

const KEY = "learn.practice.v1";
const MAX_SESSIONS = 100;
const EMPTY: Store = { version: 1, sessions: [] };

function load(): Store {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "null") as Store | null;
    return parsed?.version === 1 ? parsed : EMPTY;
  } catch {
    return EMPTY;
  }
}

let store: Store = typeof localStorage === "undefined" ? EMPTY : load();
const listeners = new Set<() => void>();

function save(next: Store) {
  store = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full: keep working in memory for this visit.
  }
  for (const l of listeners) l();
}

export function startSession(session: Omit<PracticeSession, "responses" | "finishedAt">): void {
  save({
    ...store,
    sessions: [{ ...session, responses: [], finishedAt: null }, ...store.sessions].slice(0, MAX_SESSIONS),
  });
}

/** Adds or replaces a response (by item) in a session. */
export function recordResponse(sessionId: string, response: PracticeResponse): void {
  save({
    ...store,
    sessions: store.sessions.map((s) =>
      s.id === sessionId
        ? { ...s, responses: [...s.responses.filter((r) => r.itemId !== response.itemId), response] }
        : s,
    ),
  });
}

export function finishSession(sessionId: string): void {
  save({
    ...store,
    sessions: store.sessions.map((s) =>
      s.id === sessionId ? { ...s, finishedAt: new Date().toISOString() } : s,
    ),
  });
}

export function clearPractice(): void {
  store = EMPTY;
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Storage unavailable: in-memory store is still cleared.
  }
  for (const l of listeners) l();
}

export function reloadPractice(): void {
  store = load();
  for (const l of listeners) l();
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
/** Called on every change to practice history (used by background sync). */
export const subscribePractice = subscribe;

export function getPracticeSessions(): PracticeSession[] {
  return store.sessions;
}

export function replacePracticeSessions(sessions: PracticeSession[]): void {
  save({ ...store, sessions: sessions.slice(0, MAX_SESSIONS) });
}

export function usePractice(): Store {
  return useSyncExternalStore(
    subscribe,
    () => store,
    () => store,
  );
}

/**
 * Mistakes (P-05): items whose most recent answer scored below full marks. Answering an item
 * correctly later removes it, so the list shrinks as the learner improves.
 */
export function mistakesOf(sessions: PracticeSession[]): PracticeResponse[] {
  const latest = new Map<string, PracticeResponse>();
  for (const s of sessions) {
    for (const r of s.responses) {
      const seen = latest.get(r.itemId);
      if (!seen || r.answeredAt > seen.answeredAt) latest.set(r.itemId, r);
    }
  }
  return [...latest.values()]
    .filter((r) => r.score < r.maxScore)
    .sort((a, b) => b.answeredAt.localeCompare(a.answeredAt));
}

/** Flat list of all stored practice responses across local sessions. */
export function allResponses(sessions: PracticeSession[]): PracticeResponse[] {
  return sessions.flatMap((s) => s.responses);
}

/**
 * Aggregates per-item attempt/mistake stats across sessions for the smart custom test selector.
 * Capped to the 2000 most recent items to match the API contract.
 */
export function buildItemHistory(sessions: readonly PracticeSession[]): CustomTestItemHistory[] {
  const byItem = new Map<
    string,
    { itemId: string; attempts: number; wrongCount: number; lastCorrect: boolean; lastAnsweredAt: string }
  >();
  for (const s of sessions) {
    for (const r of s.responses) {
      if (r.maxScore <= 0) continue;
      const correct = r.score >= r.maxScore;
      const cur = byItem.get(r.itemId);
      if (!cur) {
        byItem.set(r.itemId, {
          itemId: r.itemId,
          attempts: 1,
          wrongCount: correct ? 0 : 1,
          lastCorrect: correct,
          lastAnsweredAt: r.answeredAt,
        });
      } else {
        cur.attempts++;
        if (!correct) cur.wrongCount++;
        if (r.answeredAt >= cur.lastAnsweredAt) {
          cur.lastAnsweredAt = r.answeredAt;
          cur.lastCorrect = correct;
        }
      }
    }
  }
  return [...byItem.values()].sort((a, b) => b.lastAnsweredAt.localeCompare(a.lastAnsweredAt)).slice(0, 2000);
}

/** Scores kept apart by who marked them (product rule: self-marked is always labelled). */
export function sessionScore(responses: PracticeResponse[]) {
  const sum = (marking: "auto" | "self") => {
    const rs = responses.filter((r) => r.marking === marking);
    return {
      score: rs.reduce((n, r) => n + r.score, 0),
      max: rs.reduce((n, r) => n + r.maxScore, 0),
      count: rs.length,
    };
  };
  return { auto: sum("auto"), self: sum("self") };
}

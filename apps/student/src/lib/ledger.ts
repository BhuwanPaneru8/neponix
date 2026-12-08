import type { DifficultyBand, ItemHistory } from "@elearning/contracts";
import { useMemo } from "react";
import { type PracticeSession, usePractice } from "./practice.js";

/**
 * What the learner has done with each question, kept on the phone (D-138). It is built from
 * practice sessions and outlives them: the phone keeps the latest 100 sessions, but a test must
 * still know a question was answered months ago. Each question's record only moves forward in
 * time, so reading the same sessions twice (or after a sync) never counts an answer twice.
 * Loaded only by the test pages, so it is not part of the first download.
 */
export interface ItemRecord {
  /** Times answered. */
  a: number;
  /** Times fully correct. */
  c: number;
  /** Correct in a row (0 after a wrong answer). */
  s: number;
  /** Latest answer fully correct: 1, else 0. */
  l: 0 | 1;
  /** Latest answer, seconds since 1970. */
  t: number;
  /** Where the question was answered (a topic or chapter), when known. */
  n: string | null;
  /** The question's difficulty when it was last answered, when known. */
  d?: DifficultyBand;
}

interface Ledger {
  version: 1;
  items: Record<string, ItemRecord>;
}

const KEY = "learn.ledger.v1";
/** Enough for years of practice; the oldest records go first beyond it. */
const MAX_ITEMS = 20_000;
/**
 * Most histories one test request carries: the contracts' HISTORY_MAX, repeated here because the
 * contracts' main entry brings its schema library, which the app does not load (D-047; tested).
 */
export const HISTORY_SENT = 5000;

function load(): Ledger {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "null") as Ledger | null;
    return parsed?.version === 1 ? parsed : { version: 1, items: {} };
  } catch {
    return { version: 1, items: {} };
  }
}

/** Applies sessions to a ledger, oldest answer first; returns whether anything changed. */
export function applySessions(ledger: Ledger, sessions: readonly PracticeSession[]): boolean {
  const answers = sessions
    .flatMap((s) => s.responses)
    .filter((r) => r.maxScore > 0)
    .sort((a, b) => a.answeredAt.localeCompare(b.answeredAt));
  let changed = false;
  for (const r of answers) {
    const t = Math.floor(Date.parse(r.answeredAt) / 1000);
    if (!Number.isFinite(t)) continue;
    const old = ledger.items[r.itemId];
    if (old && t <= old.t) continue;
    const right = r.score >= r.maxScore;
    const d = r.difficulty ?? old?.d;
    ledger.items[r.itemId] = {
      a: (old?.a ?? 0) + 1,
      c: (old?.c ?? 0) + (right ? 1 : 0),
      s: right ? (old?.s ?? 0) + 1 : 0,
      l: right ? 1 : 0,
      t,
      n: r.nodeId ?? old?.n ?? null,
      ...(d ? { d } : {}),
    };
    changed = true;
  }
  const ids = Object.keys(ledger.items);
  if (ids.length > MAX_ITEMS) {
    ids.sort((x, y) => (ledger.items[x]?.t ?? 0) - (ledger.items[y]?.t ?? 0));
    for (const id of ids.slice(0, ids.length - MAX_ITEMS)) delete ledger.items[id];
    changed = true;
  }
  return changed;
}

let cached: Ledger | null = null;

/** The ledger, brought up to date with the sessions on this phone. */
export function currentLedger(sessions: readonly PracticeSession[]): Ledger {
  cached ??= typeof localStorage === "undefined" ? { version: 1, items: {} } : load();
  if (applySessions(cached, sessions)) {
    try {
      localStorage.setItem(KEY, JSON.stringify(cached));
    } catch {
      // Storage full: keep it in memory for this visit.
    }
  }
  return cached;
}

/** Forget the ledger (clearing this phone, switching learner). */
export function clearLedger() {
  cached = { version: 1, items: {} };
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing to clear.
  }
}

/** The ledger as a test request carries it: the most recent answers first, at most HISTORY_MAX. */
export function historyOf(ledger: Ledger): ItemHistory[] {
  return Object.entries(ledger.items)
    .sort(([, x], [, y]) => y.t - x.t)
    .slice(0, HISTORY_SENT)
    .map(([i, r]) => ({ i, a: r.a, c: Math.min(r.c, r.a), s: r.s, l: r.l, t: r.t }));
}

/** The learner's ledger, kept current as they practise. */
export function useLedger(): Ledger {
  const { sessions } = usePractice();
  return useMemo(() => ({ ...currentLedger(sessions) }), [sessions]);
}

/** Read the ledger from storage again (tests, and after another tab changed it). */
export function reloadLedger() {
  cached = null;
}

import type { Locale } from "@elearning/contracts";
import { useSyncExternalStore } from "react";

/**
 * Everything the app remembers about the learner lives on the device until accounts arrive in M6
 * (S-01). Nothing here is sent to the server. School and district are optional (S-05).
 */
/** Light is the default whatever the device setting; dark is an explicit choice (D-163). */
export type ThemeChoice = "light" | "dark";

export interface Prefs {
  version: 1;
  onboarded: boolean;
  locale: Locale;
  theme?: ThemeChoice;
  curriculumId: string | null;
  /** Subject node ids the learner chose; empty means all subjects. */
  subjects: string[];
  school: string;
  district: string;
  /** Topic node ids the learner marked as done. */
  doneTopics: string[];
  /** Timestamps for last-writer-wins cloud sync of doneTopics (M6). */
  doneTopicLog?: Record<string, { completedAt: string; removedAt?: string | null | undefined }>;
  /** The topic the learner last opened, for "Continue". */
  lastTopic: { id: string; titleNe: string; titleEn: string } | null;
  /** Saved topics and chapters, with un-saves kept for last-writer-wins sync (D-080). */
  saved?: Record<string, SavedEntry>;
  /** Weekly questions + completed topics target (defaults to 25, D-113). */
  weeklyGoal?: number;
}

export interface SavedEntry {
  kind: "topic" | "chapter";
  savedAt: string;
  removedAt?: string | null | undefined;
}

const isActive = (e: SavedEntry) => !e.removedAt || Date.parse(e.savedAt) > Date.parse(e.removedAt);
const savedMs = (e: SavedEntry) =>
  Math.max(Date.parse(e.savedAt) || 0, e.removedAt ? Date.parse(e.removedAt) || 0 : 0);

const KEY = "learn.prefs.v1";
const DEFAULTS: Prefs = {
  version: 1,
  onboarded: false,
  locale: "ne",
  theme: "light",
  curriculumId: null,
  subjects: [],
  school: "",
  district: "",
  doneTopics: [],
  lastTopic: null,
};

function load(): Prefs {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULTS;
    const parsed = JSON.parse(raw) as Partial<Prefs>;
    if (parsed.version !== 1) return DEFAULTS;
    // "auto" (follow the device) was retired in D-163: anyone who never picked dark gets light.
    return { ...DEFAULTS, ...parsed, theme: parsed.theme === "dark" ? "dark" : "light" };
  } catch {
    // Private mode or corrupted storage: start fresh rather than crash.
    return DEFAULTS;
  }
}

let current: Prefs = typeof localStorage === "undefined" ? DEFAULTS : load();
const listeners = new Set<() => void>();

export function updatePrefs(patch: Partial<Prefs> | ((p: Prefs) => Partial<Prefs>)): void {
  const next = { ...current, ...(typeof patch === "function" ? patch(current) : patch) };
  current = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked: keep working for this visit.
  }
  for (const l of listeners) l();
}

/** Forgets everything stored on this device (Me → Reset). */
export function resetPrefs(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  current = DEFAULTS;
  for (const l of listeners) l();
}

/** Re-reads storage; used by tests. */
export function reloadPrefs(): void {
  current = load();
  for (const l of listeners) l();
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
/** Called on every change to prefs (used by background sync). */
export const subscribePrefs = subscribe;

export function getPrefs(): Prefs {
  return current;
}

export function usePrefs(): Prefs {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => current,
  );
}

export function toggleTopicDone(id: string, done: boolean): void {
  const now = new Date().toISOString();
  updatePrefs((p) => {
    const prev = p.doneTopicLog?.[id];
    const logEntry = done
      ? { completedAt: now, removedAt: null }
      : { completedAt: prev?.completedAt ?? now, removedAt: now };
    return {
      doneTopics: done ? [...new Set([...p.doneTopics, id])] : p.doneTopics.filter((t) => t !== id),
      doneTopicLog: { ...(p.doneTopicLog ?? {}), [id]: logEntry },
    };
  });
}

function effectiveCompletionMs(entry: {
  completedAt: string;
  removedAt?: string | null | undefined;
}): number {
  const completedMs = Date.parse(entry.completedAt);
  const removedMs = entry.removedAt ? Date.parse(entry.removedAt) : 0;
  return Math.max(Number.isFinite(completedMs) ? completedMs : 0, Number.isFinite(removedMs) ? removedMs : 0);
}

/** Merges server topic completion log using LWW timestamps and rebuilds active `doneTopics`. */
export function applySyncedTopicCompletions(
  completions: readonly { nodeId: string; completedAt: string; removedAt?: string | null | undefined }[],
): void {
  updatePrefs((p) => {
    const log: Record<string, { completedAt: string; removedAt?: string | null | undefined }> = {
      ...(p.doneTopicLog ?? {}),
    };
    const fallbackNow = new Date(0).toISOString();
    for (const id of p.doneTopics) {
      if (!log[id]) log[id] = { completedAt: fallbackNow, removedAt: null };
    }
    for (const incoming of completions) {
      const existing = log[incoming.nodeId];
      if (!existing || effectiveCompletionMs(incoming) >= effectiveCompletionMs(existing)) {
        log[incoming.nodeId] = {
          completedAt: incoming.completedAt,
          ...(incoming.removedAt !== undefined ? { removedAt: incoming.removedAt } : {}),
        };
      }
    }
    const doneTopics = Object.entries(log)
      .filter(([, entry]) => {
        if (!entry.removedAt) return true;
        return Date.parse(entry.completedAt) > Date.parse(entry.removedAt);
      })
      .map(([nodeId]) => nodeId);
    return { doneTopics, doneTopicLog: log };
  });
}

/** Whether a topic or chapter is saved (D-080). */
export const isSaved = (prefs: Prefs, nodeId: string): boolean => {
  const entry = prefs.saved?.[nodeId];
  return entry ? isActive(entry) : false;
};

/** Saved topics and chapters, most recently saved first. */
export function savedList(prefs: Prefs): { nodeId: string; kind: SavedEntry["kind"]; savedAt: string }[] {
  return Object.entries(prefs.saved ?? {})
    .filter(([, e]) => isActive(e))
    .map(([nodeId, e]) => ({ nodeId, kind: e.kind, savedAt: e.savedAt }))
    .sort((a, b) => b.savedAt.localeCompare(a.savedAt));
}

export function toggleSaved(nodeId: string, kind: SavedEntry["kind"], on: boolean): void {
  const now = new Date().toISOString();
  updatePrefs((p) => {
    const prev = p.saved?.[nodeId];
    const entry: SavedEntry = on
      ? { kind, savedAt: now, removedAt: null }
      : { kind, savedAt: prev?.savedAt ?? now, removedAt: now };
    return { saved: { ...(p.saved ?? {}), [nodeId]: entry } };
  });
}

/** Merges saved items from the server; the newest save or un-save of each wins. */
export function applySyncedSaved(
  items: readonly {
    nodeId: string;
    kind: SavedEntry["kind"];
    savedAt: string;
    removedAt?: string | null | undefined;
  }[],
): void {
  updatePrefs((p) => {
    const saved: Record<string, SavedEntry> = { ...(p.saved ?? {}) };
    for (const { nodeId, ...entry } of items) {
      const existing = saved[nodeId];
      if (!existing || savedMs(entry) >= savedMs(existing)) saved[nodeId] = entry;
    }
    return { saved };
  });
}

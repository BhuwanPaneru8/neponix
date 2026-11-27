import type { Locale } from "@elearning/contracts";
import { useSyncExternalStore } from "react";

/**
 * Everything the app remembers about the learner lives on the device until accounts arrive in M6
 * (S-01). Nothing here is sent to the server. School and district are optional (S-05).
 */
export type ThemeChoice = "auto" | "light" | "dark";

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
  /** The topic the learner last opened, for "Continue". */
  lastTopic: { id: string; titleNe: string; titleEn: string } | null;
}

const KEY = "learn.prefs.v1";
const DEFAULTS: Prefs = {
  version: 1,
  onboarded: false,
  locale: "ne",
  theme: "auto",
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
    return parsed.version === 1 ? { ...DEFAULTS, ...parsed } : DEFAULTS;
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

export function usePrefs(): Prefs {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => current,
  );
}

export function toggleTopicDone(id: string, done: boolean): void {
  updatePrefs((p) => ({
    doneTopics: done ? [...new Set([...p.doneTopics, id])] : p.doneTopics.filter((t) => t !== id),
  }));
}

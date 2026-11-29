import type { Locale } from "@elearning/contracts";
import { useSyncExternalStore } from "react";
import { usePrefs } from "./prefs.js";
import { ne } from "./strings/ne.js";

/**
 * Every interface string in Nepali and English (product rule: one choice applies everywhere).
 * The strings live in one file per language (D-082): Nepali, the default, is part of the first
 * download; English loads on demand. TypeScript checks that both files have exactly the same keys.
 */
export type StringKey = keyof typeof import("./strings/en.js")["en"];

const dictionaries: Partial<Record<Locale, Record<StringKey, string>>> = { ne };
const loading = new Map<Locale, Promise<void>>();
const listeners = new Set<() => void>();
let version = 0;

/** Loads a language's strings; resolves at once when they are already here. */
export function loadStrings(locale: Locale): Promise<void> {
  if (dictionaries[locale]) return Promise.resolve();
  let pending = loading.get(locale);
  if (!pending) {
    pending = import("./strings/en.js").then(({ en }) => {
      dictionaries[locale] = en;
      version++;
      for (const l of listeners) l();
    });
    // A failed load (offline before it was cached) can be tried again later.
    pending.catch(() => loading.delete(locale));
    loading.set(locale, pending);
  }
  return pending;
}

const subscribeStrings = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

const NEPALI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

/** Numbers follow the interface language: ५ in Nepali, 5 in English. */
export const formatNumber = (n: number, locale: Locale): string =>
  locale === "ne" ? String(n).replace(/\d/g, (d) => NEPALI_DIGITS[Number(d)] ?? d) : String(n);

export function translate(
  locale: Locale,
  key: StringKey,
  vars: Record<string, string | number> = {},
): string {
  // Until another language arrives (a moment, after switching), Nepali stands in.
  let text: string = (dictionaries[locale] ?? ne)[key];
  for (const [name, value] of Object.entries(vars)) {
    text = text.replaceAll(`{${name}}`, typeof value === "number" ? formatNumber(value, locale) : value);
  }
  return text;
}

/** Translator bound to the learner's language. */
export function useT() {
  const { locale } = usePrefs();
  // Re-render when a language's strings arrive.
  useSyncExternalStore(
    subscribeStrings,
    () => version,
    () => version,
  );
  if (!dictionaries[locale]) void loadStrings(locale);
  const t = (key: StringKey, vars?: Record<string, string | number>) => translate(locale, key, vars);
  return { t, locale, n: (value: number) => formatNumber(value, locale) };
}

/** Title in the learner's language, falling back to the other one. */
export const titleOf = (node: { titleNe: string; titleEn: string }, locale: Locale) =>
  locale === "ne" ? node.titleNe || node.titleEn : node.titleEn || node.titleNe;
/** The same title in the other language, shown smaller so subject terms appear in both (L-03). */
export const otherTitleOf = (node: { titleNe: string; titleEn: string }, locale: Locale) =>
  locale === "ne" ? node.titleEn : node.titleNe;

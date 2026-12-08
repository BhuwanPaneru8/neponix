import type { Locale } from "@elearning/contracts";
import { en } from "./strings/en.js";

/**
 * Every interface string, in English (D-130: the interface is English only; it supersedes the
 * Nepali-first interface of D-082). Lesson content stays bilingual and keeps its own language tabs.
 */
export type StringKey = keyof typeof en;

/** The interface language. Kept as a value so content code can still compare against it. */
export const UI_LOCALE: Locale = "en";

const NEPALI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

/** Numbers in Nepali content use Nepali digits; the interface uses 0–9. */
export const formatNumber = (n: number, locale: Locale): string =>
  locale === "ne" ? String(n).replace(/\d/g, (d) => NEPALI_DIGITS[Number(d)] ?? d) : String(n);

export function translate(
  _locale: Locale,
  key: StringKey,
  vars: Record<string, string | number> = {},
): string {
  let text: string = en[key];
  for (const [name, value] of Object.entries(vars)) text = text.replaceAll(`{${name}}`, String(value));
  return text;
}

/** Translator for the interface. */
export function useT() {
  const t = (key: StringKey, vars?: Record<string, string | number>) => translate(UI_LOCALE, key, vars);
  return { t, locale: UI_LOCALE, n: (value: number) => String(value) };
}

/** A node's title for the interface: English, falling back to Nepali. */
export const titleOf = (node: { titleNe: string; titleEn: string }, locale: Locale = UI_LOCALE) =>
  locale === "ne" ? node.titleNe || node.titleEn : node.titleEn || node.titleNe;
/** The same title in the other language, shown smaller so subject terms appear in both (L-03). */
export const otherTitleOf = (node: { titleNe: string; titleEn: string }, locale: Locale = UI_LOCALE) =>
  locale === "ne" ? node.titleEn : node.titleNe;

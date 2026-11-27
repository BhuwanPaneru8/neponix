import type { Locale } from "@elearning/contracts";
import { formatNumber } from "./i18n.js";

const DAY = 86_400_000;
const WORDS: Record<Locale, { today: string; yesterday: string; daysAgo: (n: string) => string }> = {
  ne: { today: "आज", yesterday: "हिजो", daysAgo: (n) => `${n} दिन अघि` },
  en: { today: "Today", yesterday: "Yesterday", daysAgo: (n) => `${n} days ago` },
};

/**
 * "Today", "Yesterday", "3 days ago" in the learner's language. Relative dates need no calendar,
 * which keeps them correct until a verified Bikram Sambat calendar is added (product rule: BS by
 * default). Older dates fall back to a short Gregorian date.
 */
export function relativeDay(iso: string, locale: Locale, now = new Date()): string {
  const start = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const days = Math.round((start(now) - start(new Date(iso))) / DAY);
  const w = WORDS[locale];
  if (days <= 0) return w.today;
  if (days === 1) return w.yesterday;
  if (days < 30) return w.daysAgo(formatNumber(days, locale));
  return new Intl.DateTimeFormat(locale === "ne" ? "ne-NP" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

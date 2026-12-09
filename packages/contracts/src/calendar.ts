import type { Locale } from "./common.js";

/**
 * Verified Bikram Sambat month-length table covering BS 2075–2086 (2018-04-14 to 2030-04-13 AD) (D-054).
 * Anchor: 2075-01-01 BS = 2018-04-14 AD.
 */
const BS_MONTH_DAYS: Readonly<Record<number, readonly number[]>> = {
  2075: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2076: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2077: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2078: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2079: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2080: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2081: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2082: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2083: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
  2084: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2085: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2086: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
};

export const BS_YEAR_MIN = 2075;
export const BS_YEAR_MAX = 2086;
const ANCHOR_UTC_DAY = Math.floor(Date.UTC(2018, 3, 14) / 86_400_000);
const NEPAL_OFFSET_MS = (5 * 60 + 45) * 60 * 1000;

export const BS_MONTHS_NE = [
  "बैशाख",
  "जेठ",
  "असार",
  "साउन",
  "भदौ",
  "असोज",
  "कात्तिक",
  "मंसिर",
  "पुस",
  "माघ",
  "फागुन",
  "चैत",
] as const;

export const BS_MONTHS_EN = [
  "Baisakh",
  "Jestha",
  "Ashadh",
  "Shrawan",
  "Bhadra",
  "Ashwin",
  "Kartik",
  "Mangsir",
  "Poush",
  "Magh",
  "Falgun",
  "Chaitra",
] as const;

const NEPALI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

function toNepaliDigits(n: number): string {
  return String(n).replace(/\d/g, (d) => NEPALI_DIGITS[Number(d)] ?? d);
}

export interface BsDate {
  year: number;
  /** 1-indexed BS month (`1` = Baisakh .. `12` = Chaitra). */
  month: number;
  day: number;
}

/**
 * Converts a JavaScript `Date` (evaluated in Nepal Standard Time, UTC+05:45) to a verified
 * Bikram Sambat calendar date, or `null` when outside BS 2075–2086.
 */
export function gregorianToBs(date: Date): BsDate | null {
  if (Number.isNaN(date.getTime())) return null;
  const nst = new Date(date.getTime() + NEPAL_OFFSET_MS);
  const utcDay = Math.floor(Date.UTC(nst.getUTCFullYear(), nst.getUTCMonth(), nst.getUTCDate()) / 86_400_000);
  let remaining = utcDay - ANCHOR_UTC_DAY;
  if (remaining < 0) return null;

  for (let year = BS_YEAR_MIN; year <= BS_YEAR_MAX; year += 1) {
    const months = BS_MONTH_DAYS[year];
    if (!months) break;
    for (let m = 0; m < months.length; m += 1) {
      const daysInMonth = months[m] ?? 30;
      if (remaining < daysInMonth) {
        return { year, month: m + 1, day: remaining + 1 };
      }
      remaining -= daysInMonth;
    }
  }
  return null;
}

/** Number of days in a verified Bikram Sambat month (BS 2075–2086), or `null` if out of range. */
export function bsDaysInMonth(year: number, month: number): number | null {
  if (!Number.isInteger(year) || !Number.isInteger(month)) return null;
  if (year < BS_YEAR_MIN || year > BS_YEAR_MAX || month < 1 || month > 12) return null;
  return BS_MONTH_DAYS[year]?.[month - 1] ?? null;
}

/**
 * Converts a verified Bikram Sambat date (BS 2075–2086) into the corresponding Gregorian `Date`
 * at `00:00:00 UTC` (which sits at `05:45` NST on that exact same calendar day), or `null` if invalid.
 */
export function bsToGregorian(bs: BsDate): Date | null {
  const daysInMonth = bsDaysInMonth(bs.year, bs.month);
  if (daysInMonth === null || !Number.isInteger(bs.day) || bs.day < 1 || bs.day > daysInMonth) {
    return null;
  }
  let offset = bs.day - 1;
  for (let y = BS_YEAR_MIN; y < bs.year; y += 1) {
    const months = BS_MONTH_DAYS[y];
    if (!months) return null;
    for (const d of months) offset += d;
  }
  const targetMonths = BS_MONTH_DAYS[bs.year];
  if (!targetMonths) return null;
  for (let m = 0; m < bs.month - 1; m += 1) {
    offset += targetMonths[m] ?? 0;
  }
  return new Date((ANCHOR_UTC_DAY + offset) * 86_400_000);
}

/** Formats a `BsDate` into `"1 Baisakh 2083"` (`en`) or `"१ बैशाख २०८३"` (`ne`). */
export function formatBsShort(bs: BsDate, locale: Locale): string {
  if (locale === "ne") {
    const monthName = BS_MONTHS_NE[bs.month - 1] ?? "";
    return `${toNepaliDigits(bs.day)} ${monthName} ${toNepaliDigits(bs.year)}`;
  }
  const monthName = BS_MONTHS_EN[bs.month - 1] ?? "";
  return `${bs.day} ${monthName} ${bs.year}`;
}

/** Formats a date in Bikram Sambat for Nepali or English interfaces, falling back to ISO date. */
export function formatBsDate(date: Date, locale: Locale): string {
  const bs = gregorianToBs(date);
  if (!bs) {
    return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
  }
  return formatBsShort(bs, locale);
}

/** Formats a date and 24-hour Nepal time (UTC+05:45) in Bikram Sambat, falling back to ISO date. */
export function formatBsDateTime(date: Date, locale: Locale): string {
  if (Number.isNaN(date.getTime())) return "";
  const nst = new Date(date.getTime() + NEPAL_OFFSET_MS);
  const hh = String(nst.getUTCHours()).padStart(2, "0");
  const mm = String(nst.getUTCMinutes()).padStart(2, "0");
  const hm =
    locale === "ne" ? `${hh}:${mm}`.replace(/\d/g, (d) => NEPALI_DIGITS[Number(d)] ?? d) : `${hh}:${mm}`;
  return `${formatBsDate(date, locale)}, ${hm}`;
}

import {
  BS_YEAR_MAX,
  BS_YEAR_MIN,
  type BsDate,
  bsDaysInMonth,
  bsToGregorian,
  formatBsShort,
  gregorianToBs,
} from "@elearning/contracts/calendar";

export type ExamCategory = "board" | "entrance";

export type SecondaryLinkKey = "examCalGpaLink" | "examCalPapersLink" | "examCalTestsLink";

export interface NepalExamTemplate {
  id: string;
  name: string;
  board: string;
  category: ExamCategory;
  /** Typical annual Bikram Sambat month (1 = Baisakh .. 12 = Chaitra). */
  bsMonth: number;
  /** Typical Bikram Sambat start day within that month. */
  bsDay: number;
  primaryTo: string;
  secondaryTo: string;
  secondaryLabelKey: SecondaryLinkKey;
}

export interface ResolvedExam extends NepalExamTemplate {
  bsDate: BsDate;
  bsLabelEn: string;
  bsLabelNe: string;
  adDateIso: string;
  daysRemaining: number;
}

/**
 * Typical annual Nepal national board & entrance examination windows with matching study paths.
 * Exact exam dates are set by NEB, IOE, MEC and PSC notices each year.
 */
export const NEPAL_EXAMS: readonly NepalExamTemplate[] = [
  {
    id: "see",
    name: "SEE (Class 10 Board Exam)",
    board: "NEB / OCE",
    category: "board",
    bsMonth: 12,
    bsDay: 15,
    primaryTo: "/classes/see-grade-10",
    secondaryTo: "/gpa-calculator",
    secondaryLabelKey: "examCalGpaLink",
  },
  {
    id: "neb12",
    name: "NEB Class 12 Board Exam",
    board: "NEB",
    category: "board",
    bsMonth: 1,
    bsDay: 14,
    primaryTo: "/classes/neb-grade-12",
    secondaryTo: "/gpa-calculator",
    secondaryLabelKey: "examCalGpaLink",
  },
  {
    id: "neb11",
    name: "NEB Class 11 Annual Exam",
    board: "NEB / Schools",
    category: "board",
    bsMonth: 2,
    bsDay: 1,
    primaryTo: "/classes/neb-grade-11",
    secondaryTo: "/model-papers",
    secondaryLabelKey: "examCalPapersLink",
  },
  {
    id: "ble",
    name: "BLE (Class 8 Basic Level Exam)",
    board: "Local / CDC",
    category: "board",
    bsMonth: 12,
    bsDay: 4,
    primaryTo: "/classes/foundations-school",
    secondaryTo: "/tests",
    secondaryLabelKey: "examCalTestsLink",
  },
  {
    id: "cee",
    name: "CEE Medical Entrance",
    board: "MEC",
    category: "entrance",
    bsMonth: 5,
    bsDay: 1,
    primaryTo: "/classes/nepal-entrance-loksewa",
    secondaryTo: "/tests",
    secondaryLabelKey: "examCalTestsLink",
  },
  {
    id: "ioe",
    name: "IOE (Pulchowk) BE Entrance",
    board: "TU IOE",
    category: "entrance",
    bsMonth: 5,
    bsDay: 10,
    primaryTo: "/classes/nepal-entrance-loksewa",
    secondaryTo: "/tests",
    secondaryLabelKey: "examCalTestsLink",
  },
  {
    id: "cmat",
    name: "CMAT Management Entrance",
    board: "TU FOM",
    category: "entrance",
    bsMonth: 5,
    bsDay: 20,
    primaryTo: "/classes/nepal-entrance-loksewa",
    secondaryTo: "/tests",
    secondaryLabelKey: "examCalTestsLink",
  },
  {
    id: "loksewa",
    name: "Loksewa (Kharidar / Nayab Subba)",
    board: "PSC Nepal",
    category: "entrance",
    bsMonth: 10,
    bsDay: 25,
    primaryTo: "/classes/nepal-entrance-loksewa",
    secondaryTo: "/tests",
    secondaryLabelKey: "examCalTestsLink",
  },
];

const NST_OFFSET_MS = (5 * 60 + 45) * 60 * 1000;
const MS_PER_DAY = 86_400_000;

function nstUtcDay(date: Date): number {
  const nst = new Date(date.getTime() + NST_OFFSET_MS);
  return Math.floor(Date.UTC(nst.getUTCFullYear(), nst.getUTCMonth(), nst.getUTCDate()) / MS_PER_DAY);
}

function examDateForYear(year: number, month: number, desiredDay: number): { bsDate: BsDate; adDate: Date } {
  const clampedYear = Math.min(BS_YEAR_MAX, Math.max(BS_YEAR_MIN, year));
  const maxDay = bsDaysInMonth(clampedYear, month) ?? 30;
  const bsDate: BsDate = { year: clampedYear, month, day: Math.min(desiredDay, maxDay) };
  const adDate = bsToGregorian(bsDate) ?? new Date();
  return { bsDate, adDate };
}

/** Resolves the next upcoming occurrence of an exam relative to today in Nepal Standard Time. */
export function resolveUpcomingExam(exam: NepalExamTemplate, now = new Date()): ResolvedExam {
  const todayDay = nstUtcDay(now);
  const currentBsYear = gregorianToBs(now)?.year ?? BS_YEAR_MIN;

  let resolved = examDateForYear(currentBsYear, exam.bsMonth, exam.bsDay);
  let targetDay = Math.floor(resolved.adDate.getTime() / MS_PER_DAY);

  if (targetDay < todayDay && currentBsYear < BS_YEAR_MAX) {
    resolved = examDateForYear(currentBsYear + 1, exam.bsMonth, exam.bsDay);
    targetDay = Math.floor(resolved.adDate.getTime() / MS_PER_DAY);
  }

  return {
    ...exam,
    bsDate: resolved.bsDate,
    bsLabelEn: formatBsShort(resolved.bsDate, "en"),
    bsLabelNe: formatBsShort(resolved.bsDate, "ne"),
    adDateIso: resolved.adDate.toISOString().slice(0, 10),
    daysRemaining: Math.max(0, targetDay - todayDay),
  };
}

/** Resolves all major Nepal exams sorted from nearest countdown to furthest. */
export function resolveAllExams(now = new Date()): ResolvedExam[] {
  return NEPAL_EXAMS.map((exam) => resolveUpcomingExam(exam, now)).sort(
    (a, b) => a.daysRemaining - b.daysRemaining || a.name.localeCompare(b.name),
  );
}

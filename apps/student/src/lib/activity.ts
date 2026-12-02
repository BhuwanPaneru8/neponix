import type { PracticeSession } from "./practice.js";

const NEPAL_OFFSET_MS = (5 * 60 + 45) * 60 * 1000;
const DAY_MS = 86_400_000;

export interface ActivityDay {
  dayKey: string;
  /** 0 = Sunday .. 6 = Saturday in Nepal Standard Time. */
  weekday: number;
  count: number;
  isToday: boolean;
}

export interface StudyActivity {
  streakDays: number;
  todayQuestions: number;
  weekDays: ActivityDay[];
}

function toNstMidnightDate(date: Date): Date {
  const shifted = new Date(date.getTime() + NEPAL_OFFSET_MS);
  return new Date(Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate()));
}

/** Converts an instant into `YYYY-MM-DD` evaluated in Nepal Standard Time (UTC+05:45). */
export function nepalDayKey(input: Date | string): string {
  const date = typeof input === "string" ? new Date(input) : input;
  if (Number.isNaN(date.getTime())) return "";
  return toNstMidnightDate(date).toISOString().slice(0, 10);
}

/** Computes consecutive NST study streak and a 7-day rolling activity summary. */
export function computeStudyActivity(sessions: readonly PracticeSession[], now = new Date()): StudyActivity {
  const counts = new Map<string, number>();
  for (const s of sessions) {
    for (const r of s.responses) {
      const key = nepalDayKey(r.answeredAt);
      if (!key) continue;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }

  const todayMidnight = toNstMidnightDate(now);
  const todayKey = todayMidnight.toISOString().slice(0, 10);
  const todayQuestions = counts.get(todayKey) ?? 0;

  let cursorMs = todayMidnight.getTime();
  if (todayQuestions === 0) {
    cursorMs -= DAY_MS;
  }

  let streakDays = 0;
  while (true) {
    const key = new Date(cursorMs).toISOString().slice(0, 10);
    if ((counts.get(key) ?? 0) === 0) break;
    streakDays += 1;
    cursorMs -= DAY_MS;
  }

  const weekDays: ActivityDay[] = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date(todayMidnight.getTime() - offset * DAY_MS);
    const dayKey = d.toISOString().slice(0, 10);
    weekDays.push({
      dayKey,
      weekday: d.getUTCDay(),
      count: counts.get(dayKey) ?? 0,
      isToday: offset === 0,
    });
  }

  return { streakDays, todayQuestions, weekDays };
}

export const WEEKLY_GOAL_CHOICES = [15, 25, 40, 60] as const;
export const DEFAULT_WEEKLY_GOAL = 25;

export interface WeeklyGoalSummary {
  target: number;
  questionsThisWeek: number;
  topicsThisWeek: number;
  completed: number;
  remaining: number;
  reached: boolean;
  weekStartDayKey: string;
  weekEndDayKey: string;
}

/** Clamps stored weekly goal preferences to one of the supported honest milestone options. */
export function normalizeWeeklyGoal(value?: number): number {
  return WEEKLY_GOAL_CHOICES.includes(value as (typeof WEEKLY_GOAL_CHOICES)[number])
    ? (value as number)
    : DEFAULT_WEEKLY_GOAL;
}

/**
 * Counts questions answered and topics finished in the current Sunday–Saturday week (NST, UTC+05:45).
 * Deliberately excludes time spent (D-080 / D-113).
 */
export function computeWeeklyGoal(
  sessions: readonly PracticeSession[],
  doneTopicLog: Record<string, { completedAt: string; removedAt?: string | null | undefined }> | undefined,
  target?: number,
  now = new Date(),
): WeeklyGoalSummary {
  const safeTarget = normalizeWeeklyGoal(target);
  const todayMidnight = toNstMidnightDate(now);
  const weekStartMs = todayMidnight.getTime() - todayMidnight.getUTCDay() * DAY_MS;
  const weekEndMs = weekStartMs + 6 * DAY_MS;
  const weekStartDayKey = new Date(weekStartMs).toISOString().slice(0, 10);
  const weekEndDayKey = new Date(weekEndMs).toISOString().slice(0, 10);
  const inThisWeek = (iso: string): boolean => {
    const key = nepalDayKey(iso);
    return key.length > 0 && key >= weekStartDayKey && key <= weekEndDayKey;
  };

  let questionsThisWeek = 0;
  for (const s of sessions) {
    for (const r of s.responses) {
      if (inThisWeek(r.answeredAt)) questionsThisWeek += 1;
    }
  }

  let topicsThisWeek = 0;
  if (doneTopicLog) {
    for (const entry of Object.values(doneTopicLog)) {
      if (entry.removedAt) continue;
      if (inThisWeek(entry.completedAt)) topicsThisWeek += 1;
    }
  }

  const completed = questionsThisWeek + topicsThisWeek;
  return {
    target: safeTarget,
    questionsThisWeek,
    topicsThisWeek,
    completed,
    remaining: Math.max(0, safeTarget - completed),
    reached: completed >= safeTarget,
    weekStartDayKey,
    weekEndDayKey,
  };
}

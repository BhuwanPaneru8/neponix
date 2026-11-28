import { describe, expect, it } from "vitest";
import { computeStudyActivity, nepalDayKey } from "./activity.js";
import type { PracticeResponse, PracticeSession } from "./practice.js";

function resp(answeredAt: string, idx: number): PracticeResponse {
  return {
    id: `00000000-0000-4000-8000-${String(idx).padStart(12, "0")}`,
    itemId: `10000000-0000-4000-8000-${String(idx).padStart(12, "0")}`,
    versionId: `20000000-0000-4000-8000-${String(idx).padStart(12, "0")}`,
    questionType: "mcq",
    score: 1,
    maxScore: 1,
    marking: "auto",
    answeredAt,
    preview: {},
    nodeId: null,
  };
}

function sessionWith(dates: string[]): PracticeSession {
  return {
    id: "90000000-0000-4000-8000-000000000001",
    kind: "topic",
    nodeId: null,
    title: { ne: "अभ्यास", en: "Practice" },
    startedAt: dates[0] ?? "2026-04-14T06:00:00.000Z",
    finishedAt: null,
    responses: dates.map((d, i) => resp(d, i + 1)),
  };
}

describe("study activity & NST streak", () => {
  it("rolls days at Nepal Standard Time midnight (UTC+05:45)", () => {
    // 2026-04-13T18:14:00Z = 2026-04-13 23:59 NST; 18:16:00Z = 2026-04-14 00:01 NST
    expect(nepalDayKey("2026-04-13T18:14:00.000Z")).toBe("2026-04-13");
    expect(nepalDayKey("2026-04-13T18:16:00.000Z")).toBe("2026-04-14");
  });

  it("computes multi-day streaks and keeps yesterday's active streak alive today", () => {
    const now = new Date("2026-04-14T06:00:00.000Z"); // 2026-04-14 11:45 NST
    const active = computeStudyActivity(
      [
        sessionWith([
          "2026-04-14T03:00:00.000Z",
          "2026-04-14T04:00:00.000Z",
          "2026-04-13T05:00:00.000Z",
          "2026-04-12T05:00:00.000Z",
          "2026-04-10T05:00:00.000Z", // gap on Apr 11 stops streak at 3
        ]),
      ],
      now,
    );
    expect(active.streakDays).toBe(3);
    expect(active.todayQuestions).toBe(2);
    expect(active.weekDays).toHaveLength(7);
    expect(active.weekDays[6]).toMatchObject({ dayKey: "2026-04-14", count: 2, isToday: true });

    const pendingToday = computeStudyActivity(
      [sessionWith(["2026-04-13T05:00:00.000Z", "2026-04-12T05:00:00.000Z"])],
      now,
    );
    expect(pendingToday.todayQuestions).toBe(0);
    expect(pendingToday.streakDays).toBe(2);
  });
});

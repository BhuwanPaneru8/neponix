import { describe, expect, it } from "vitest";
import {
  computeOverallAnalytics,
  computeStudyRecommendations,
  computeTopicMastery,
  daysUntilReview,
  difficultyBandOf,
  dueTopics,
  type MasteryInput,
  seeGradeEstimate,
} from "./mastery.js";

const item = (
  nodeId: string | null,
  score: number,
  maxScore: number,
  answeredAt: string,
  itemId = "item-1",
  difficulty?: number,
): MasteryInput => ({
  itemId,
  nodeId,
  score,
  maxScore,
  answeredAt,
  ...(difficulty !== undefined ? { difficulty } : {}),
});

describe("computeTopicMastery", () => {
  it("skips responses without a topic node or with non-positive maxScore", () => {
    const result = computeTopicMastery([
      item(null, 1, 1, "2026-11-20T10:00:00.000Z"),
      item("t1", 0, 0, "2026-11-20T10:00:00.000Z"),
      item("t2", 2, 2, "2026-11-20T10:00:00.000Z"),
    ]);
    expect(result.map((m) => m.nodeId)).toEqual(["t2"]);
  });

  it("weights more recent attempts more heavily over the last 10 responses", () => {
    // 5 old misses followed by 2 recent full marks -> recency-weighted score rises past weak.
    const responses: MasteryInput[] = [
      item("t1", 0, 1, "2026-11-01T10:00:00.000Z"),
      item("t1", 0, 1, "2026-11-02T10:00:00.000Z"),
      item("t1", 0, 1, "2026-11-03T10:00:00.000Z"),
      item("t1", 1, 1, "2026-11-10T10:00:00.000Z"),
      item("t1", 1, 1, "2026-11-11T10:00:00.000Z"),
      item("t1", 1, 1, "2026-11-12T10:00:00.000Z"),
    ];
    const [m] = computeTopicMastery(responses);
    expect(m?.attempts).toBe(6);
    expect(m?.score).toBeGreaterThan(0.6);
    expect(m?.status).toBe("building");
    expect(m?.lastPracticedAt).toBe("2026-11-12T10:00:00.000Z");
    expect(m?.nextReviewAt).toBe("2026-11-15T10:00:00.000Z");
  });

  it("caps recency window at the most recent 10 attempts", () => {
    const oldMisses = Array.from({ length: 12 }, (_, i) =>
      item("t1", 0, 1, `2026-10-${String(i + 1).padStart(2, "0")}T10:00:00.000Z`),
    );
    const recentStrong = Array.from({ length: 10 }, (_, i) =>
      item("t1", 1, 1, `2026-11-${String(i + 1).padStart(2, "0")}T10:00:00.000Z`),
    );
    const [m] = computeTopicMastery([...oldMisses, ...recentStrong]);
    expect(m?.score).toBeCloseTo(1);
    expect(m?.attempts).toBe(22);
    expect(m?.status).toBe("strong");
    // >= 4 attempts & last 2 >= 0.8 -> 14-day review spacing.
    expect(m?.nextReviewAt).toBe("2026-11-24T10:00:00.000Z");
  });

  it("assigns 1-day, 3-day, 7-day, and 14-day spaced intervals accurately", () => {
    const weak = computeTopicMastery([item("w", 0, 2, "2026-11-10T00:00:00.000Z")])[0];
    const building = computeTopicMastery([item("b", 0.7, 1, "2026-11-10T00:00:00.000Z")])[0];
    const strongShort = computeTopicMastery([
      item("s1", 1, 1, "2026-11-10T00:00:00.000Z"),
      item("s1", 1, 1, "2026-11-11T00:00:00.000Z"),
    ])[0];
    const strongLong = computeTopicMastery([
      item("s2", 1, 1, "2026-11-08T00:00:00.000Z"),
      item("s2", 1, 1, "2026-11-09T00:00:00.000Z"),
      item("s2", 1, 1, "2026-11-10T00:00:00.000Z"),
      item("s2", 0.9, 1, "2026-11-11T00:00:00.000Z"),
    ])[0];

    expect(weak?.status).toBe("weak");
    expect(weak?.nextReviewAt).toBe("2026-11-11T00:00:00.000Z");
    expect(building?.status).toBe("building");
    expect(building?.nextReviewAt).toBe("2026-11-13T00:00:00.000Z");
    expect(strongShort?.status).toBe("strong");
    expect(strongShort?.nextReviewAt).toBe("2026-11-18T00:00:00.000Z");
    expect(strongLong?.status).toBe("strong");
    expect(strongLong?.nextReviewAt).toBe("2026-11-25T00:00:00.000Z");
  });
});

describe("dueTopics and daysUntilReview", () => {
  it("prioritizes weak topics first, then lowest score, then earliest overdue date", () => {
    const masteries = computeTopicMastery([
      item("strongDue", 1, 1, "2026-11-01T00:00:00.000Z"), // due Nov 8
      item("strongNotDue", 1, 1, "2026-11-15T00:00:00.000Z"), // due Nov 22
      item("buildingDue", 0.65, 1, "2026-11-10T00:00:00.000Z"), // due Nov 13
      item("weakRecent", 0.4, 1, "2026-11-18T00:00:00.000Z"), // weak, even though recent
      item("weakLower", 0.2, 1, "2026-11-18T00:00:00.000Z"),
    ]);
    const now = new Date("2026-11-18T12:00:00.000Z");
    const due = dueTopics(masteries, now);
    expect(due.map((m) => m.nodeId)).toEqual(["weakLower", "weakRecent", "buildingDue", "strongDue"]);

    const future = masteries.find((m) => m.nodeId === "strongNotDue");
    expect(future ? daysUntilReview(future.nextReviewAt, now) : -1).toBe(4);
    expect(daysUntilReview("2026-11-08T00:00:00.000Z", now)).toBe(0);
  });
});

describe("seeGradeEstimate", () => {
  it("maps NEB SEE grade thresholds accurately", () => {
    expect(seeGradeEstimate(0.9)).toBe("A+");
    expect(seeGradeEstimate(0.89)).toBe("A");
    expect(seeGradeEstimate(0.8)).toBe("A");
    expect(seeGradeEstimate(0.75)).toBe("B+");
    expect(seeGradeEstimate(0.6)).toBe("B");
    expect(seeGradeEstimate(0.5)).toBe("C+");
    expect(seeGradeEstimate(0.4)).toBe("C");
    expect(seeGradeEstimate(0.35)).toBe("D");
    expect(seeGradeEstimate(0.34)).toBe("NG");
  });
});

describe("difficultyBandOf", () => {
  it("maps 1-2 to easy, 3 or undefined to medium, and 4-5 to hard", () => {
    expect(difficultyBandOf(1)).toBe("easy");
    expect(difficultyBandOf(2)).toBe("easy");
    expect(difficultyBandOf(3)).toBe("medium");
    expect(difficultyBandOf(undefined)).toBe("medium");
    expect(difficultyBandOf(4)).toBe("hard");
    expect(difficultyBandOf(5)).toBe("hard");
  });
});

describe("computeOverallAnalytics and computeStudyRecommendations", () => {
  it("computes overall accuracy, 7d delta, difficulty breakdown, 14-day trend, and grade threshold", () => {
    const now = new Date("2026-12-08T12:00:00.000Z");
    const responses: MasteryInput[] = [
      // Previous 7d window (Nov 25 - Dec 1): 2 wrong, 1 right => 33.3%
      item("t1", 0, 1, "2026-11-26T10:00:00.000Z", "q1", 1),
      item("t1", 0, 1, "2026-11-27T10:00:00.000Z", "q2", 3),
      item("t1", 1, 1, "2026-11-28T10:00:00.000Z", "q3", 5),
      // Recent 7d window (Dec 2 - Dec 8): 7 right (including fixing q1), 1 wrong => 87.5%
      item("t1", 1, 1, "2026-12-03T10:00:00.000Z", "q1", 1),
      item("t1", 1, 1, "2026-12-04T10:00:00.000Z", "q4", 2),
      item("t2", 1, 1, "2026-12-05T10:00:00.000Z", "q5", 3),
      item("t2", 1, 1, "2026-12-06T10:00:00.000Z", "q6", 3),
      item("t2", 1, 1, "2026-12-07T10:00:00.000Z", "q7", 3),
      item("t2", 1, 1, "2026-12-08T08:00:00.000Z", "q8", 3),
      item("t2", 1, 1, "2026-12-08T09:00:00.000Z", "q9", 3),
      item("t2", 0, 1, "2026-12-08T10:00:00.000Z", "q10", 5),
    ];

    const analytics = computeOverallAnalytics(responses, now);
    expect(analytics.totalAttempts).toBe(11);
    expect(analytics.uniqueItems).toBe(10);
    expect(analytics.overallAccuracy).toBeCloseTo(8 / 11);
    expect(analytics.previousAccuracy7d).toBeCloseTo(1 / 3);
    expect(analytics.recentAccuracy7d).toBeCloseTo(7 / 8);
    expect(analytics.accuracyDelta).toBeCloseTo(7 / 8 - 1 / 3);
    expect(analytics.estimatedGrade).toBe("B+");
    expect(analytics.byDifficulty.easy).toEqual({ attempts: 3, correct: 2, accuracy: 2 / 3 });
    expect(analytics.byDifficulty.medium).toEqual({ attempts: 6, correct: 5, accuracy: 5 / 6 });
    expect(analytics.byDifficulty.hard).toEqual({ attempts: 2, correct: 1, accuracy: 0.5 });
    expect(analytics.dailyTrend).toHaveLength(14);
    expect(analytics.dailyTrend[13]).toEqual({
      date: "2026-12-08",
      attempts: 3,
      accuracy: 2 / 3,
    });
    // q1 was fixed later, so only q2 and q10 remain unfixed.
    expect(analytics.unfixedMistakes.map((m) => m.itemId)).toEqual(["q10", "q2"]);

    const masteries = computeTopicMastery(responses);
    const recs = computeStudyRecommendations(masteries, analytics, now);
    expect(recs.length).toBeGreaterThan(0);
    expect(recs[0]?.kind).toBe("mistakes");
    expect(recs[0]?.count).toBe(2);
    expect(recs.some((r) => r.kind === "difficulty_up")).toBe(true);
  });

  it("withholds estimatedGrade when fewer than 10 attempts exist", () => {
    const analytics = computeOverallAnalytics(
      [item("t1", 1, 1, "2026-12-08T10:00:00.000Z", "q1", 2)],
      new Date("2026-12-08T12:00:00.000Z"),
    );
    expect(analytics.estimatedGrade).toBeNull();
  });
});

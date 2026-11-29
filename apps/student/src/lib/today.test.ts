import { describe, expect, it } from "vitest";
import type { PracticeResponse, PracticeSession } from "./practice.js";
import { doneToday, mergeToday, planToday, TODAY_SIZE } from "./today.js";

const now = new Date("2026-11-30T09:00:00.000Z");
const answer = (itemId: string, nodeId: string, score: number, answeredAt: string): PracticeResponse =>
  ({
    itemId,
    versionId: `${itemId}-v`,
    questionType: "mcq",
    score,
    maxScore: 1,
    marking: "auto",
    answeredAt,
    nodeId,
    preview: {},
  }) as PracticeResponse;
const session = (responses: PracticeResponse[], extra: Partial<PracticeSession> = {}): PracticeSession => ({
  id: `s-${Math.random()}`,
  kind: "topic",
  nodeId: null,
  title: { ne: "", en: "" },
  startedAt: "2026-11-20T08:00:00.000Z",
  finishedAt: "2026-11-20T08:10:00.000Z",
  responses,
  ...extra,
});
const topics = ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8"];

describe("today's practice (D-078)", () => {
  it("starts a new learner at the beginning of their subjects", () => {
    const plan = planToday({ sessions: [], practiceTopics: topics, doneTopics: [], currentTopic: null, now });
    expect(plan).toEqual({
      mistakeIds: [],
      nodeIds: ["t1", "t2"],
      counts: { mistakes: 0, due: 0, weak: 0, current: 2 },
    });
  });

  it("puts mistakes and weak or due topics first, then what the learner is reading", () => {
    const history = [
      session([
        // t3: all wrong a while ago, so weak and due.
        answer("q1", "t3", 0, "2026-11-20T08:01:00.000Z"),
        answer("q2", "t3", 0, "2026-11-20T08:02:00.000Z"),
        // t1: right, recently; neither weak nor due.
        answer("q3", "t1", 1, "2026-11-29T08:00:00.000Z"),
      ]),
    ];
    const plan = planToday({
      sessions: history,
      practiceTopics: topics,
      doneTopics: ["t1", "t2"],
      currentTopic: "t4",
      now,
    });
    expect(plan.mistakeIds).toEqual(["q2", "q1"]);
    expect(plan.nodeIds[0]).toBe("t3");
    // Then the current topic and the most recently finished one.
    expect(plan.nodeIds.slice(1)).toEqual(["t4", "t2"]);
    expect(plan.counts).toMatchObject({ mistakes: 2, due: 1, current: 2 });
  });

  it("ignores topics that have no practice", () => {
    const plan = planToday({
      sessions: [],
      practiceTopics: ["t2"],
      doneTopics: [],
      currentTopic: "no-practice",
      now,
    });
    expect(plan.nodeIds).toEqual(["t2"]);
  });

  it("knows when today's set is done, by the phone's calendar day", () => {
    const finished = (at: string) => session([], { kind: "today", finishedAt: at });
    expect(doneToday([finished(now.toISOString())], now)).toBe(true);
    expect(doneToday([finished("2026-11-28T09:00:00.000Z")], now)).toBe(false);
    expect(doneToday([session([], { kind: "today", finishedAt: null })], now)).toBe(false);
    expect(doneToday([session([], { kind: "revision", finishedAt: now.toISOString() })], now)).toBe(false);
  });

  it("merges mistakes and topic questions without repeats, up to the daily size", () => {
    const q = (id: string) => ({ itemId: id });
    const merged = mergeToday(
      [q("a"), q("b")],
      [q("b"), ...Array.from({ length: 20 }, (_, i) => q(`n${i}`))],
    );
    expect(merged).toHaveLength(TODAY_SIZE);
    expect(merged.slice(0, 3).map((x) => x.itemId)).toEqual(["a", "b", "n0"]);
  });
});

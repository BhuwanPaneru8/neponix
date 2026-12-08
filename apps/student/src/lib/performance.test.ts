import { HISTORY_MAX, type OutlineNode } from "@elearning/contracts";
import { describe, expect, it } from "vitest";
import { applySessions, HISTORY_SENT, historyOf, type ItemRecord } from "./ledger.js";
import { computePerformance } from "./performance.js";
import type { PracticeResponse, PracticeSession } from "./practice.js";

const NOW = new Date("2026-12-08T12:00:00.000Z");
const answer = (
  itemId: string,
  at: string,
  right: boolean,
  extra: Partial<PracticeResponse> = {},
): PracticeResponse => ({
  id: `${itemId}-${at}`,
  itemId,
  versionId: "v",
  questionType: "mcq",
  score: right ? 1 : 0,
  maxScore: 1,
  marking: "auto",
  answeredAt: at,
  preview: {},
  nodeId: "sets-t",
  ...extra,
});
const session = (
  responses: PracticeResponse[],
  startedAt = responses[0]?.answeredAt ?? NOW.toISOString(),
): PracticeSession => ({
  id: `s-${startedAt}`,
  kind: "custom",
  nodeId: null,
  title: { ne: "", en: "Your test" },
  startedAt,
  finishedAt: startedAt,
  responses,
});

describe("the question ledger (D-138)", () => {
  it("keeps each question's answers, right-answer run and latest result, counting each answer once", () => {
    const ledger = { version: 1 as const, items: {} as Record<string, ItemRecord> };
    const sessions = [
      session([
        answer("q1", "2026-12-01T08:00:00.000Z", false),
        answer("q1", "2026-12-02T08:00:00.000Z", true),
      ]),
      session([answer("q1", "2026-12-03T08:00:00.000Z", true, { difficulty: "hard" })]),
    ];
    expect(applySessions(ledger, sessions)).toBe(true);
    // Reading the same sessions again (after a sync, say) changes nothing.
    expect(applySessions(ledger, sessions)).toBe(false);
    expect(ledger.items.q1).toMatchObject({ a: 3, c: 2, s: 2, l: 1, n: "sets-t", d: "hard" });
    applySessions(ledger, [session([answer("q1", "2026-12-04T08:00:00.000Z", false)])]);
    expect(ledger.items.q1).toMatchObject({ a: 4, c: 2, s: 0, l: 0 });
  });

  it("sends the most recent histories first, no more than the server accepts", () => {
    expect(HISTORY_SENT).toBe(HISTORY_MAX);
    const items: Record<string, ItemRecord> = {
      old: { a: 1, c: 1, s: 1, l: 1, t: 100, n: null },
      newer: { a: 2, c: 0, s: 0, l: 0, t: 200, n: null },
    };
    expect(historyOf({ version: 1, items })).toEqual([
      { i: "newer", a: 2, c: 0, s: 0, l: 0, t: 200 },
      { i: "old", a: 1, c: 1, s: 1, l: 1, t: 100 },
    ]);
  });
});

describe("performance (D-138)", () => {
  const zero = { lessons: 0, notes: 0, examples: 0, practice: 0, resources: 0 };
  const node = (id: string, kind: string, practice: number, children: OutlineNode[] = []) =>
    ({
      id,
      kind,
      code: id,
      titleNe: id,
      titleEn: id,
      counts: { ...zero, practice },
      children,
    }) as OutlineNode;
  const subjects = [
    node("maths", "subject", 10, [
      node("sets", "chapter", 6, [node("sets-t", "topic", 6)]),
      node("algebra", "chapter", 4, [node("algebra-t", "topic", 4)]),
    ]),
    node("science", "subject", 0),
  ];

  it("adds up answers, accuracy, weeks, days, difficulty, subjects and chapters", () => {
    const sessions = [
      session([
        answer("q1", "2026-12-08T06:00:00.000Z", true, { difficulty: "easy" }),
        answer("q2", "2026-12-08T06:01:00.000Z", true, { difficulty: "hard" }),
        answer("q3", "2026-12-08T06:02:00.000Z", false, { difficulty: "hard", nodeId: "algebra-t" }),
        answer("q4", "2026-12-07T06:02:00.000Z", false, { nodeId: "algebra-t" }),
        answer("q5", "2026-12-07T06:03:00.000Z", false, { nodeId: "algebra-t" }),
      ]),
      session([answer("q6", "2026-11-28T06:00:00.000Z", false)]),
    ];
    const ledger = { version: 1 as const, items: {} as Record<string, ItemRecord> };
    applySessions(ledger, sessions);
    const perf = computePerformance(ledger.items, sessions, subjects, NOW);
    expect(perf.answered).toBe(6);
    expect(perf.accuracy).toBeCloseTo(2 / 6);
    expect(perf.week).toEqual({ answered: 5, accuracy: 2 / 5, previous: 0 });
    expect(perf.streak).toBe(2);
    expect(perf.days).toHaveLength(84);
    expect(perf.days.at(-1)).toEqual({ day: "2026-12-08", answers: 3 });
    expect(perf.byLevel).toEqual([
      { band: "easy", right: 1, answers: 1 },
      { band: "hard", right: 1, answers: 2 },
    ]);
    // Only subjects with questions; coverage counts questions, accuracy counts answers.
    expect(perf.subjects.map((s) => [s.subject.id, s.practised, s.total, s.accuracy])).toEqual([
      ["maths", 6, 10, 2 / 6],
    ]);
    // Chapters with 3 or more answers, weakest first.
    expect(perf.chapters.map((c) => [c.chapter.id, c.answers, c.right])).toEqual([
      ["algebra", 3, 0],
      ["sets", 3, 2],
    ]);
    expect(perf.mistakes).toBe(4);
    expect(perf.due).toBe(0);
  });
});

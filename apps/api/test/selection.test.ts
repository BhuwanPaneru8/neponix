import type { ItemHistory } from "@elearning/contracts";
import { describe, expect, it } from "vitest";
import {
  type Candidate,
  chapterStrength,
  crowdLevel,
  effectiveLevel,
  selectQuestions,
  stateOf,
} from "../src/modules/learn/selection.js";

const NOW = 1_800_000_000;
const DAY = 86_400;
/** A repeatable random sequence. */
const seeded = (seed = 1) => {
  let x = seed;
  return () => {
    x = (x * 16807) % 2147483647;
    return (x - 1) / 2147483646;
  };
};
const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const q = (n: number, nodeId: string, level?: number): Candidate => ({ itemId: id(n), nodeId, level });
const hist = (n: number, h: Partial<ItemHistory>): ItemHistory => ({
  i: id(n),
  a: 1,
  c: 1,
  s: 1,
  l: 1,
  t: NOW - 2 * DAY,
  ...h,
});

describe("difficulty (D-138)", () => {
  it("reads difficulty from how many learners answer right", () => {
    expect(crowdLevel({ attempts: 100, correct: 95 })).toBe(1);
    expect(crowdLevel({ attempts: 100, correct: 60 })).toBe(3);
    expect(crowdLevel({ attempts: 100, correct: 10 })).toBe(5);
  });

  it("trusts the author until enough learners have answered, then moves towards them", () => {
    expect(effectiveLevel(2, undefined)).toBe(2);
    expect(effectiveLevel(undefined, undefined)).toBe(3);
    expect(effectiveLevel(2, { attempts: 3, correct: 0 })).toBe(2);
    const some = effectiveLevel(2, { attempts: 30, correct: 3 });
    expect(some).toBeCloseTo(3.5);
    expect(effectiveLevel(2, { attempts: 3000, correct: 300 })).toBeGreaterThan(4.9);
  });
});

describe("each question's state for the learner", () => {
  it("brings mistakes back after ten minutes and right answers after growing gaps", () => {
    expect(stateOf(undefined, NOW)).toBe("new");
    expect(stateOf(hist(1, { l: 0, s: 0, t: NOW - 60 }), NOW)).toBe("solid");
    expect(stateOf(hist(1, { l: 0, s: 0, t: NOW - 3600 }), NOW)).toBe("mistake");
    expect(stateOf(hist(1, { s: 1, t: NOW - 2 * DAY }), NOW)).toBe("due");
    expect(stateOf(hist(1, { s: 3, t: NOW - 2 * DAY }), NOW)).toBe("solid");
    expect(stateOf(hist(1, { s: 3, t: NOW - 8 * DAY }), NOW)).toBe("due");
    expect(stateOf(hist(1, { s: 40, t: NOW - 30 * DAY }), NOW)).toBe("solid");
  });

  it("measures each chapter's strength from the learner's answers", () => {
    const cands = [q(1, "a"), q(2, "a"), q(3, "b")];
    const strength = chapterStrength(
      cands,
      new Map([
        [id(1), hist(1, { a: 4, c: 4, l: 1 })],
        [id(3), hist(3, { a: 4, c: 0, l: 0, s: 0 })],
      ]),
    );
    expect(strength.get("a")).toBeGreaterThan(0.8);
    expect(strength.get("b")).toBeLessThan(0.3);
    expect(strength.has("c")).toBe(false);
  });
});

describe("smart selection (D-138)", () => {
  const bank = [
    ...Array.from({ length: 20 }, (_, i) => q(i, "sets", (i % 5) + 1)),
    ...Array.from({ length: 20 }, (_, i) => q(100 + i, "algebra", (i % 5) + 1)),
  ];

  it("counts what the chosen places hold, by difficulty and by the learner's history", () => {
    const { pool } = selectQuestions({
      candidates: bank,
      history: [hist(0, { l: 0, s: 0, t: NOW - 3600 }), hist(1, {}), hist(2, { s: 5, t: NOW - DAY })],
      crowd: new Map(),
      count: 0,
      difficulty: [],
      focus: "smart",
      now: NOW,
    });
    expect(pool).toMatchObject({
      total: 40,
      easy: 16,
      medium: 8,
      hard: 16,
      fresh: 37,
      practised: 3,
      mistakes: 1,
    });
    expect(pool.due).toBe(2); // the mistake and the answer due again after a day
  });

  it("puts mistakes first, spreads across chapters, never repeats, and starts easy", () => {
    const { chosen } = selectQuestions({
      candidates: bank,
      history: [hist(3, { l: 0, s: 0, t: NOW - DAY }), hist(104, { l: 0, s: 0, t: NOW - DAY })],
      crowd: new Map(),
      count: 10,
      difficulty: [],
      focus: "smart",
      now: NOW,
      random: seeded(),
    });
    expect(chosen).toHaveLength(10);
    expect(new Set(chosen.map((c) => c.itemId)).size).toBe(10);
    expect(
      chosen
        .filter((c) => c.reason === "mistake")
        .map((c) => c.itemId)
        .sort(),
    ).toEqual([id(104), id(3)].sort());
    const perChapter = (node: string) => chosen.filter((c) => c.nodeId === node).length;
    expect(perChapter("sets")).toBeGreaterThanOrEqual(4);
    expect(perChapter("algebra")).toBeGreaterThanOrEqual(4);
    const order = { easy: 0, medium: 1, hard: 2 };
    const levels = chosen.map((c) => order[c.difficulty]);
    expect(levels).toEqual([...levels].sort((a, b) => a - b));
  });

  it("gives weak chapters more questions, and easier ones", () => {
    const history = [
      // Strong at sets, weak at algebra.
      ...Array.from({ length: 8 }, (_, i) => hist(i, { a: 3, c: 3, s: 3, t: NOW - DAY })),
      ...Array.from({ length: 4 }, (_, i) => hist(100 + i, { a: 3, c: 0, l: 0, s: 0, t: NOW - 60 })),
    ];
    const { chosen } = selectQuestions({
      candidates: bank,
      history,
      crowd: new Map(),
      count: 10,
      difficulty: [],
      focus: "smart",
      now: NOW,
      random: seeded(7),
    });
    const algebra = chosen.filter((c) => c.nodeId === "algebra");
    expect(algebra.length).toBeGreaterThan(chosen.length / 2);
    expect(algebra.filter((c) => c.difficulty === "hard").length).toBeLessThan(algebra.length / 2);
    expect(algebra.some((c) => c.reason === "weak")).toBe(true);
  });

  it("keeps a smart test from being only mistakes while other questions remain", () => {
    const history = Array.from({ length: 30 }, (_, i) =>
      hist(i < 20 ? i : 100 + i - 20, { l: 0, s: 0, t: NOW - DAY }),
    );
    const { chosen } = selectQuestions({
      candidates: bank,
      history,
      crowd: new Map(),
      count: 10,
      difficulty: [],
      focus: "smart",
      now: NOW,
      random: seeded(3),
    });
    expect(chosen.filter((c) => c.reason === "mistake").length).toBe(5);
  });

  it("honours the filters: difficulty, new only, practised only, mistakes only", () => {
    const history = [hist(0, { l: 0, s: 0 }), hist(1, {}), hist(105, {})];
    const base = { candidates: bank, history, crowd: new Map(), count: 50, now: NOW, random: seeded() };
    const hard = selectQuestions({ ...base, difficulty: ["hard"], focus: "all" }).chosen;
    expect(hard.length).toBe(16);
    expect(hard.every((c) => c.difficulty === "hard")).toBe(true);
    const fresh = selectQuestions({ ...base, difficulty: [], focus: "new" }).chosen;
    expect(fresh).toHaveLength(37);
    expect(fresh.some((c) => [id(0), id(1), id(105)].includes(c.itemId))).toBe(false);
    const practised = selectQuestions({ ...base, difficulty: [], focus: "practised" }).chosen;
    expect(practised.map((c) => c.itemId).sort()).toEqual([id(0), id(1), id(105)].sort());
    const wrong = selectQuestions({ ...base, difficulty: [], focus: "mistakes" }).chosen;
    expect(wrong.map((c) => c.itemId)).toEqual([id(0)]);
  });

  it("uses other learners' answers to rate a question the author left unrated", () => {
    const { chosen } = selectQuestions({
      candidates: [q(1, "a"), q(2, "a")],
      history: [],
      crowd: new Map([
        [id(1), { attempts: 500, correct: 25 }],
        [id(2), { attempts: 500, correct: 490 }],
      ]),
      count: 2,
      difficulty: [],
      focus: "all",
      now: NOW,
    });
    expect(chosen.map((c) => [c.itemId, c.difficulty])).toEqual([
      [id(2), "easy"],
      [id(1), "hard"],
    ]);
  });

  it("returns nothing, not an error, when nothing matches", () => {
    const out = selectQuestions({
      candidates: bank,
      history: [],
      crowd: new Map(),
      count: 10,
      difficulty: [],
      focus: "mistakes",
      now: NOW,
    });
    expect(out.chosen).toEqual([]);
    expect(out.pool.matched).toBe(0);
  });
});

import { describe, expect, it } from "vitest";
import {
  allocateDifficultyQuotas,
  type PaperCandidate,
  selectPaperQuestions,
  selectSwapCandidate,
  summarizePool,
} from "./paper-selection.js";

function makeCandidates(): PaperCandidate[] {
  const list: PaperCandidate[] = [];
  const chapters = ["ch1", "ch2", "ch3", "ch4"];
  let idx = 1;
  for (const ch of chapters) {
    for (const [tier, qt, marks] of [
      ["mcq", "mcq", 1],
      ["vsaq", "written_vsaq", 1],
      ["saq", "written_saq", 4],
      ["laq", "written_laq", 8],
    ] as const) {
      for (const level of [1, 2, 3, 4, 5]) {
        list.push({
          itemId: `item-${ch}-${tier}-${level}-${idx++}`,
          nodeId: `${ch}-topic-${(idx % 2) + 1}`,
          chapterId: ch,
          questionType: qt,
          level,
          marks,
        });
      }
    }
  }
  return list;
}

describe("paper-selection engine", () => {
  it("computes accurate pool summary counts across tiers and difficulties", () => {
    const summary = summarizePool(makeCandidates());
    expect(summary.total).toBe(80);
    expect(summary.byTier).toEqual({ mcq: 20, very_short: 20, short: 20, long: 20 });
    expect(summary.byDifficulty).toEqual({ easy: 32, medium: 16, hard: 32 });
  });

  it("allocates difficulty quotas summing to section count via Largest Remainder", () => {
    expect(allocateDifficultyQuotas(10, { easy: 30, medium: 50, hard: 20 }, [])).toEqual({
      easy: 3,
      medium: 5,
      hard: 2,
    });
    expect(allocateDifficultyQuotas(7, { easy: 50, medium: 50, hard: 0 }, ["easy", "medium"])).toEqual({
      easy: 4,
      medium: 3,
      hard: 0,
    });
  });

  it("produces deterministic papers for the same seed and non-overlapping Set B when excluding Set A", () => {
    const candidates = makeCandidates();
    const sections = [
      { id: "a", title: "Group A", tier: "mcq" as const, count: 6, marksPerQuestion: 1 },
      { id: "b", title: "Group B", tier: "very_short" as const, count: 4, marksPerQuestion: 1 },
      { id: "c", title: "Group C", tier: "short" as const, count: 4, marksPerQuestion: 4 },
      { id: "d", title: "Group D", tier: "long" as const, count: 2, marksPerQuestion: 8 },
    ];

    const run1 = selectPaperQuestions({
      candidates,
      sections,
      difficulty: [],
      difficultyMix: { easy: 30, medium: 50, hard: 20 },
      seed: "see-set-a",
    });
    const run2 = selectPaperQuestions({
      candidates,
      sections,
      difficulty: [],
      difficultyMix: { easy: 30, medium: 50, hard: 20 },
      seed: "see-set-a",
    });

    const ids1 = run1.sections.flatMap((s) => s.chosen.map((q) => q.itemId));
    const ids2 = run2.sections.flatMap((s) => s.chosen.map((q) => q.itemId));
    expect(ids1).toEqual(ids2);
    expect(new Set(ids1).size).toBe(16);

    const setB = selectPaperQuestions({
      candidates,
      sections,
      difficulty: [],
      difficultyMix: { easy: 30, medium: 50, hard: 20 },
      excludeItemIds: ids1,
      seed: "see-set-b",
    });
    const idsB = setB.sections.flatMap((s) => s.chosen.map((q) => q.itemId));
    expect(idsB.length).toBe(16);
    for (const id of idsB) {
      expect(ids1).not.toContain(id);
    }
  });

  it("balances chapter coverage across selected chapters", () => {
    const candidates = makeCandidates();
    const result = selectPaperQuestions({
      candidates,
      sections: [
        { id: "a", title: "Group A", tier: "mcq", count: 8, marksPerQuestion: 1 },
        { id: "b", title: "Group B", tier: "short", count: 4, marksPerQuestion: 4 },
      ],
      difficulty: [],
      seed: "balance-check",
    });
    const countsByChapter = new Map<string, number>();
    for (const sec of result.sections) {
      for (const q of sec.chosen) {
        countsByChapter.set(q.chapterId, (countsByChapter.get(q.chapterId) ?? 0) + 1);
      }
    }
    expect(countsByChapter.size).toBe(4);
    for (const count of countsByChapter.values()) {
      expect(count).toBeGreaterThanOrEqual(2);
      expect(count).toBeLessThanOrEqual(4);
    }
  });

  it("reports shortfalls cleanly when requested count exceeds pool size", () => {
    const candidates = makeCandidates().filter((c) => c.chapterId === "ch1");
    const result = selectPaperQuestions({
      candidates,
      sections: [{ id: "long", title: "Group D", tier: "long", count: 12, marksPerQuestion: 8 }],
      difficulty: [],
      seed: "shortfall",
    });
    expect(result.sections[0]?.requested).toBe(12);
    expect(result.sections[0]?.fulfilled).toBe(5);
  });

  it("swaps a single question while respecting exclusions and preferences", () => {
    const candidates = makeCandidates();
    const exclude = candidates.filter((c) => c.chapterId === "ch1").map((c) => c.itemId);
    const swap = selectSwapCandidate({
      candidates,
      tier: "short",
      difficulty: [],
      excludeItemIds: exclude,
      preferredChapterId: "ch2",
      preferredDifficulty: "medium",
      marksPerQuestion: 4,
      seed: "swap-1",
    });
    expect(swap.chosen).not.toBeNull();
    expect(exclude).not.toContain(swap.chosen?.itemId);
    expect(swap.chosen?.chapterId).toBe("ch2");
    expect(swap.chosen?.difficulty).toBe("medium");
    expect(swap.remainingAlternatives).toBeGreaterThan(0);
  });
});

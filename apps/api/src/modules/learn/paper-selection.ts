import {
  bandOf,
  type DifficultyBand,
  type DifficultyCounts,
  type PaperDifficultyMix,
  type PaperSectionSpec,
  type PaperTier,
  type QuestionType,
  type TierCounts,
  tierOfQuestionType,
} from "@elearning/contracts";

/**
 * Pure Smart Question Paper Selection Engine (D-163).
 *
 * Given a candidate pool under the teacher's selected chapters/topics, it builds a balanced,
 * non-repetitive exam paper using:
 * 1. Deterministic seeded PRNG (FNV-1a + Mulberry32) so Set A is reproducible and Set B can
 *    exclude Set A's items cleanly.
 * 2. Largest-remainder difficulty quota allocation across Easy / Medium / Hard.
 * 3. Stratified multi-objective greedy selection balancing chapter coverage, topic diversity,
 *    difficulty quota fulfillment, and marks-per-question alignment.
 * 4. Pedagogical ordering within each section (easier to harder, avoiding adjacent duplicates
 *    from the same topic when possible).
 */

export interface PaperCandidate {
  itemId: string;
  nodeId: string;
  chapterId: string;
  questionType: QuestionType;
  level: number | undefined;
  marks: number | undefined;
}

export interface SelectedPaperCandidate extends PaperCandidate {
  tier: PaperTier;
  difficulty: DifficultyBand;
  levelNow: number;
  marksNow: number;
}

export interface SectionPickResult {
  section: PaperSectionSpec;
  chosen: SelectedPaperCandidate[];
  requested: number;
  fulfilled: number;
}

const DEFAULT_MARKS_BY_TIER: Record<PaperTier, number> = {
  mcq: 1,
  very_short: 1,
  short: 4,
  long: 8,
};

/** FNV-1a 32-bit string hash -> deterministic 32-bit unsigned seed. */
export function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic Mulberry32 PRNG returning floats in [0, 1). */
export function createSeededRng(seed: string): () => number {
  let a = hashSeed(seed) || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function emptyTierCounts(): TierCounts {
  return { mcq: 0, very_short: 0, short: 0, long: 0 };
}

export function emptyDifficultyCounts(): DifficultyCounts {
  return { easy: 0, medium: 0, hard: 0 };
}

function normalizeCandidate(c: PaperCandidate): SelectedPaperCandidate {
  const tier = tierOfQuestionType(c.questionType);
  const levelNow = c.level !== undefined && c.level >= 1 && c.level <= 5 ? c.level : 3;
  const marksNow = c.marks !== undefined && c.marks > 0 ? c.marks : DEFAULT_MARKS_BY_TIER[tier];
  return {
    ...c,
    tier,
    difficulty: bandOf(levelNow),
    levelNow,
    marksNow,
  };
}

/** Deduplicates candidates by `itemId` while preserving first appearance order. */
export function dedupeCandidates(candidates: readonly PaperCandidate[]): SelectedPaperCandidate[] {
  const seen = new Set<string>();
  const out: SelectedPaperCandidate[] = [];
  for (const c of candidates) {
    if (seen.has(c.itemId)) continue;
    seen.add(c.itemId);
    out.push(normalizeCandidate(c));
  }
  return out;
}

/** Computes pool availability counts across tiers and difficulty bands. */
export function summarizePool(candidates: readonly PaperCandidate[]): {
  total: number;
  byTier: TierCounts;
  byDifficulty: DifficultyCounts;
  byTierAndDifficulty: Record<PaperTier, DifficultyCounts>;
} {
  const unique = dedupeCandidates(candidates);
  const byTier = emptyTierCounts();
  const byDifficulty = emptyDifficultyCounts();
  const byTierAndDifficulty: Record<PaperTier, DifficultyCounts> = {
    mcq: emptyDifficultyCounts(),
    very_short: emptyDifficultyCounts(),
    short: emptyDifficultyCounts(),
    long: emptyDifficultyCounts(),
  };

  for (const q of unique) {
    byTier[q.tier] += 1;
    byDifficulty[q.difficulty] += 1;
    byTierAndDifficulty[q.tier][q.difficulty] += 1;
  }

  return {
    total: unique.length,
    byTier,
    byDifficulty,
    byTierAndDifficulty,
  };
}

/**
 * Allocates integer difficulty quotas summing to `count` using the Largest Remainder Method,
 * respecting any `allowedBands` filter.
 */
export function allocateDifficultyQuotas(
  count: number,
  mix: PaperDifficultyMix | undefined,
  allowedBands: readonly DifficultyBand[],
): DifficultyCounts {
  const quotas = emptyDifficultyCounts();
  if (count <= 0) return quotas;

  const activeBands: DifficultyBand[] =
    allowedBands.length > 0 ? [...new Set(allowedBands)] : ["easy", "medium", "hard"];
  const rawWeights: Record<DifficultyBand, number> = {
    easy: activeBands.includes("easy") ? (mix?.easy ?? 30) : 0,
    medium: activeBands.includes("medium") ? (mix?.medium ?? 50) : 0,
    hard: activeBands.includes("hard") ? (mix?.hard ?? 20) : 0,
  };

  let weightSum = rawWeights.easy + rawWeights.medium + rawWeights.hard;
  if (weightSum <= 0) {
    for (const b of activeBands) rawWeights[b] = 1;
    weightSum = activeBands.length;
  }

  const exact = activeBands.map((band) => {
    const share = (count * rawWeights[band]) / weightSum;
    const base = Math.floor(share);
    return { band, base, rem: share - base };
  });

  let assigned = 0;
  for (const e of exact) {
    quotas[e.band] = e.base;
    assigned += e.base;
  }

  exact.sort((a, b) => b.rem - a.rem);
  for (let i = 0; assigned < count && i < exact.length; i++) {
    const entry = exact[i];
    if (!entry) continue;
    quotas[entry.band] += 1;
    assigned += 1;
  }

  return quotas;
}

/** Orders a section's questions easy -> hard while avoiding back-to-back same-topic runs. */
function orderSectionQuestions(questions: SelectedPaperCandidate[]): SelectedPaperCandidate[] {
  if (questions.length <= 2) {
    return [...questions].sort((a, b) => a.levelNow - b.levelNow || a.marksNow - b.marksNow);
  }
  const remaining = [...questions].sort(
    (a, b) => a.levelNow - b.levelNow || a.marksNow - b.marksNow || a.itemId.localeCompare(b.itemId),
  );
  const ordered: SelectedPaperCandidate[] = [];
  while (remaining.length > 0) {
    const prevNodeId = ordered.at(-1)?.nodeId;
    // Prefer the earliest (easiest) question from a different topic than the previous one,
    // within a small difficulty window (+0.6) so pedagogical progression stays intact.
    const headLevel = remaining[0]?.levelNow ?? 3;
    const altIdx = prevNodeId
      ? remaining.findIndex((q) => q.nodeId !== prevNodeId && q.levelNow <= headLevel + 0.6)
      : -1;
    const pickIdx = Math.max(altIdx, 0);
    const [next] = remaining.splice(pickIdx, 1);
    if (next) ordered.push(next);
  }
  return ordered;
}

export interface SelectPaperInput {
  candidates: readonly PaperCandidate[];
  sections: readonly PaperSectionSpec[];
  difficulty: readonly DifficultyBand[];
  difficultyMix?: PaperDifficultyMix | undefined;
  excludeItemIds?: readonly string[] | undefined;
  seed: string;
}

export function selectPaperQuestions(input: SelectPaperInput): {
  sections: SectionPickResult[];
  difficultyBreakdown: DifficultyCounts;
} {
  const rng = createSeededRng(input.seed);
  const excluded = new Set(input.excludeItemIds ?? []);
  const allowedBands = new Set<DifficultyBand>(
    input.difficulty.length > 0 ? input.difficulty : ["easy", "medium", "hard"],
  );

  const pool = dedupeCandidates(input.candidates).filter(
    (q) => !excluded.has(q.itemId) && allowedBands.has(q.difficulty),
  );

  // Track chapter & topic picks globally across all sections for balanced paper coverage.
  const chapterCount = new Map<string, number>();
  const topicCount = new Map<string, number>();
  const usedItems = new Set<string>();
  const difficultyBreakdown = emptyDifficultyCounts();

  const sectionResults: SectionPickResult[] = [];

  for (const section of input.sections) {
    const quotas = allocateDifficultyQuotas(section.count, input.difficultyMix, input.difficulty);
    const sectionBandPicked = emptyDifficultyCounts();
    const chosen: SelectedPaperCandidate[] = [];

    const tierCandidates = pool.filter((q) => q.tier === section.tier && !usedItems.has(q.itemId));
    const available = [...tierCandidates];

    while (chosen.length < section.count && available.length > 0) {
      let bestIdx = -1;
      let bestScore = Number.NEGATIVE_INFINITY;

      for (let i = 0; i < available.length; i++) {
        const q = available[i];
        if (!q) continue;

        const quotaNeed = quotas[q.difficulty] - sectionBandPicked[q.difficulty];
        const quotaBonus = quotaNeed > 0 ? 120 + quotaNeed * 4 : 0;

        const chPenalty = 28 * (chapterCount.get(q.chapterId) ?? 0);
        const topPenalty = 16 * (topicCount.get(q.nodeId) ?? 0);

        const marksDiff = Math.abs(q.marksNow - section.marksPerQuestion);
        const marksBonus = Math.max(0, 15 - marksDiff * 4);

        const score = quotaBonus + marksBonus - chPenalty - topPenalty + rng() * 12;
        if (score > bestScore) {
          bestScore = score;
          bestIdx = i;
        }
      }

      if (bestIdx === -1) break;
      const [picked] = available.splice(bestIdx, 1);
      if (!picked) break;

      chosen.push(picked);
      usedItems.add(picked.itemId);
      sectionBandPicked[picked.difficulty] += 1;
      difficultyBreakdown[picked.difficulty] += 1;
      chapterCount.set(picked.chapterId, (chapterCount.get(picked.chapterId) ?? 0) + 1);
      topicCount.set(picked.nodeId, (topicCount.get(picked.nodeId) ?? 0) + 1);
    }

    sectionResults.push({
      section,
      chosen: orderSectionQuestions(chosen),
      requested: section.count,
      fulfilled: chosen.length,
    });
  }

  return { sections: sectionResults, difficultyBreakdown };
}

export interface SelectSwapInput {
  candidates: readonly PaperCandidate[];
  tier: PaperTier;
  difficulty: readonly DifficultyBand[];
  excludeItemIds: readonly string[];
  preferredChapterId?: string | undefined;
  preferredDifficulty?: DifficultyBand | undefined;
  marksPerQuestion?: number | undefined;
  seed: string;
}

export function selectSwapCandidate(input: SelectSwapInput): {
  chosen: SelectedPaperCandidate | null;
  remainingAlternatives: number;
} {
  const rng = createSeededRng(input.seed);
  const excluded = new Set(input.excludeItemIds);
  const allowedBands = new Set<DifficultyBand>(
    input.difficulty.length > 0 ? input.difficulty : ["easy", "medium", "hard"],
  );

  const eligible = dedupeCandidates(input.candidates).filter(
    (q) => !excluded.has(q.itemId) && q.tier === input.tier && allowedBands.has(q.difficulty),
  );

  if (eligible.length === 0) return { chosen: null, remainingAlternatives: 0 };

  let best: SelectedPaperCandidate | null = null;
  let bestScore = Number.NEGATIVE_INFINITY;

  for (const q of eligible) {
    let score = rng() * 15;
    if (input.preferredDifficulty && q.difficulty === input.preferredDifficulty) score += 40;
    if (input.preferredChapterId && q.chapterId === input.preferredChapterId) score += 25;
    if (input.marksPerQuestion !== undefined) {
      score += Math.max(0, 15 - Math.abs(q.marksNow - input.marksPerQuestion) * 4);
    }
    if (score > bestScore) {
      bestScore = score;
      best = q;
    }
  }

  return {
    chosen: best,
    remainingAlternatives: Math.max(0, eligible.length - 1),
  };
}

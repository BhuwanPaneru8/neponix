import {
  bandOf,
  type DifficultyBand,
  type ItemHistory,
  type PickReason,
  type PracticeFocus,
  type QuestionPool,
} from "@elearning/contracts";

/**
 * Smart test selection (D-138). Pure: given the questions in the chosen places, what the learner
 * has done with each, and how other learners answer them, it picks a balanced test.
 *
 * 1. **Effective difficulty.** The author's level (1–5, 3 when unset) is blended with the level
 *    students' answers imply once enough of them have answered: fewer correct means harder.
 * 2. **Each question's state for this learner** (a Leitner-style schedule): never answered;
 *    last answered wrong (a mistake, back after ten minutes); answered right and due again after
 *    1, 3, 7, 16 or 35 days as the run of right answers grows; or answered right and not yet due.
 * 3. **A priority** for the smart mix: due mistakes first, then due reviews and new questions,
 *    with more weight on weak chapters, on questions near the learner's level there (weaker
 *    chapters get easier questions, stronger ones harder), and a little randomness for variety.
 * 4. **Coverage.** Each extra question from the same chapter counts for less, so a test spreads
 *    across the chosen chapters instead of filling up from one. Mistakes are capped at half of a
 *    smart test while other questions remain, so it never becomes only revision.
 * 5. **Order.** Easier questions come first: a warm start, then the hard ones.
 */

export interface Candidate {
  itemId: string;
  nodeId: string;
  /** The author's level, 1–5, if set. */
  level: number | undefined;
}

export interface CrowdStats {
  attempts: number;
  correct: number;
}

export interface Chosen {
  itemId: string;
  nodeId: string;
  difficulty: DifficultyBand;
  reason: PickReason;
}

type State = "new" | "mistake" | "due" | "solid";

const MINUTE = 60;
const DAY = 86_400;
/** After a run of `n` right answers, the question comes back after INTERVALS[n] (capped). */
const INTERVALS = [10 * MINUTE, 1 * DAY, 3 * DAY, 7 * DAY, 16 * DAY, 35 * DAY] as const;
const RETRY_AFTER = INTERVALS[0];
const LONGEST = INTERVALS[INTERVALS.length - 1] ?? 35 * DAY;
/** Answers from other learners needed before they count as much as the author's level. */
const CROWD_WEIGHT = 30;

/** The level implied by how many learners get a question right. */
export function crowdLevel(stats: CrowdStats): number {
  const p = stats.attempts > 0 ? stats.correct / stats.attempts : 0.5;
  if (p >= 0.85) return 1;
  if (p >= 0.7) return 2;
  if (p >= 0.5) return 3;
  if (p >= 0.3) return 4;
  return 5;
}

/** The author's level, moved towards the learners' as their answers add up. */
export function effectiveLevel(level: number | undefined, stats: CrowdStats | undefined): number {
  const author = level ?? 3;
  if (!stats || stats.attempts < 5) return author;
  const w = stats.attempts / (stats.attempts + CROWD_WEIGHT);
  return author * (1 - w) + crowdLevel(stats) * w;
}

export function stateOf(h: ItemHistory | undefined, now: number): State {
  if (!h) return "new";
  if (h.l === 0) return now - h.t >= RETRY_AFTER ? "mistake" : "solid";
  const wait = INTERVALS[Math.min(h.s, INTERVALS.length - 1)] ?? LONGEST;
  return now - h.t >= wait ? "due" : "solid";
}

/** Was the latest answer wrong? A mistake stays one until answered right (for filters). */
const isMistake = (h: ItemHistory | undefined) => h !== undefined && h.l === 0;

/**
 * Recency-weighted accuracy per chapter from the learner's histories (0–1), with a gentle prior
 * of 0.5 so one answer does not decide a chapter.
 */
export function chapterStrength(
  candidates: readonly Candidate[],
  history: ReadonlyMap<string, ItemHistory>,
): Map<string, number> {
  const sums = new Map<string, { right: number; total: number }>();
  for (const c of candidates) {
    const h = history.get(c.itemId);
    if (!h) continue;
    const s = sums.get(c.nodeId) ?? { right: 0, total: 0 };
    // The latest answer counts double: it is the best sign of where the learner is now.
    s.right += h.c + h.l;
    s.total += h.a + 1;
    sums.set(c.nodeId, s);
  }
  const out = new Map<string, number>();
  for (const [node, s] of sums) out.set(node, (s.right + 1) / (s.total + 2));
  return out;
}

export interface SelectInput {
  candidates: readonly Candidate[];
  history: readonly ItemHistory[];
  crowd: ReadonlyMap<string, CrowdStats>;
  count: number;
  difficulty: readonly DifficultyBand[];
  focus: PracticeFocus;
  /** Seconds since 1970. */
  now: number;
  /** 0 ≤ random() < 1; injected so tests are repeatable. */
  random?: () => number;
}

export function selectQuestions(input: SelectInput): { chosen: Chosen[]; pool: QuestionPool } {
  const random = input.random ?? Math.random;
  const history = new Map(input.history.map((h) => [h.i, h]));
  const seen = new Set<string>();
  const all = input.candidates.filter((c) => !seen.has(c.itemId) && seen.add(c.itemId));
  const rated = all.map((c) => {
    const level = effectiveLevel(c.level, input.crowd.get(c.itemId));
    const h = history.get(c.itemId);
    return { ...c, levelNow: level, band: bandOf(level), h, state: stateOf(h, input.now) };
  });

  const bands = new Set(input.difficulty);
  const inBand = rated.filter((q) => bands.size === 0 || bands.has(q.band));
  const fits = (q: (typeof rated)[number]) => {
    switch (input.focus) {
      case "new":
        return !q.h;
      case "practised":
        return Boolean(q.h);
      case "mistakes":
        return isMistake(q.h);
      default:
        return true;
    }
  };
  const matched = inBand.filter(fits);
  const pool: QuestionPool = {
    total: rated.length,
    easy: rated.filter((q) => q.band === "easy").length,
    medium: rated.filter((q) => q.band === "medium").length,
    hard: rated.filter((q) => q.band === "hard").length,
    fresh: inBand.filter((q) => !q.h).length,
    practised: inBand.filter((q) => q.h).length,
    mistakes: inBand.filter((q) => isMistake(q.h)).length,
    due: inBand.filter((q) => q.state === "due" || q.state === "mistake").length,
    matched: matched.length,
  };
  const count = Math.min(input.count, matched.length);
  if (count === 0) return { chosen: [], pool };

  const strength = chapterStrength(all, history);
  const scored = matched.map((q) => {
    const s = strength.get(q.nodeId) ?? 0.5;
    let priority: number;
    let reason: PickReason;
    if (input.focus === "smart") {
      const base = { mistake: 100, due: 60, new: 50, solid: 8 }[q.state];
      // Weaker chapters get easier questions, stronger ones harder (level 1.5 to 4.5).
      const target = 1.5 + 3 * s;
      const fit = 20 * (1 - Math.min(1, Math.abs(q.levelNow - target) / 3));
      const overdue = q.h && q.state === "due" ? Math.min(20, (input.now - q.h.t) / DAY) : 0;
      priority = base + 35 * (1 - s) + fit + overdue + random() * 15;
      reason =
        q.state === "mistake"
          ? "mistake"
          : q.state === "due"
            ? "review"
            : q.state === "new"
              ? s < 0.6 && strength.has(q.nodeId)
                ? "weak"
                : "new"
              : "practice";
    } else {
      // A filtered test: what the learner asked for, mixed at random, mistakes first among them.
      priority = random() * 100 + (isMistake(q.h) ? 50 : 0);
      reason = isMistake(q.h) ? "mistake" : q.h ? "practice" : "new";
    }
    return { q, priority, reason };
  });

  // Greedy pick with diminishing returns per chapter, so a test covers the chosen chapters.
  const perNode = new Map<string, number>();
  const picked: (typeof scored)[number][] = [];
  const remaining = [...scored];
  const mistakeCap =
    input.focus === "smart" && scored.some((s) => s.q.state !== "mistake")
      ? Math.ceil(count / 2)
      : Number.POSITIVE_INFINITY;
  let mistakes = 0;
  while (picked.length < count && remaining.length > 0) {
    let bestIndex = -1;
    let best = Number.NEGATIVE_INFINITY;
    for (let i = 0; i < remaining.length; i++) {
      const r = remaining[i];
      if (!r) continue;
      if (r.q.state === "mistake" && input.focus === "smart" && mistakes >= mistakeCap) continue;
      const value = r.priority - 14 * (perNode.get(r.q.nodeId) ?? 0);
      if (value > best) {
        best = value;
        bestIndex = i;
      }
    }
    if (bestIndex === -1) break;
    const [r] = remaining.splice(bestIndex, 1);
    if (!r) break;
    picked.push(r);
    perNode.set(r.q.nodeId, (perNode.get(r.q.nodeId) ?? 0) + 1);
    if (r.q.state === "mistake") mistakes += 1;
  }
  // If the mistake cap left room, fill it with the remaining mistakes rather than run short.
  for (const r of remaining) {
    if (picked.length >= count) break;
    picked.push(r);
  }

  const chosen = picked
    .map((r) => ({ r, level: r.q.levelNow }))
    .sort((a, b) => a.level - b.level)
    .map(({ r }) => ({ itemId: r.q.itemId, nodeId: r.q.nodeId, difficulty: r.q.band, reason: r.reason }));
  return { chosen, pool };
}

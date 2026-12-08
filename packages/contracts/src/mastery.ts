/**
 * Pure mastery, spaced-revision, and NEB SEE grade estimation (P-06, P-07, G-01, G-02).
 * Zero runtime dependencies (no Zod) so the student bundle can import from `@elearning/contracts/mastery`
 * without exceeding the 150 KB gzip budget (D-047).
 */

export type MasteryStatus = "weak" | "building" | "strong";
export type SeeGrade = "A+" | "A" | "B+" | "B" | "C+" | "C" | "D" | "NG";

export interface MasteryInput {
  itemId: string;
  nodeId: string | null;
  score: number;
  maxScore: number;
  answeredAt: string;
}

export interface TopicMastery {
  nodeId: string;
  score: number;
  attempts: number;
  lastPracticedAt: string;
  nextReviewAt: string;
  status: MasteryStatus;
}

const DAY_MS = 86_400_000;
const RECENCY_DECAY = 0.75;
const WINDOW_SIZE = 10;

function ratioOf(input: MasteryInput): number {
  return Math.min(1, Math.max(0, input.score / input.maxScore));
}

function statusOf(score: number): MasteryStatus {
  if (score < 0.6) return "weak";
  if (score < 0.8) return "building";
  return "strong";
}

function reviewIntervalDays(status: MasteryStatus, sorted: readonly MasteryInput[]): number {
  if (status === "weak") return 1;
  if (status === "building") return 3;
  const lastTwo = sorted.slice(-2);
  if (sorted.length >= 4 && lastTwo.length === 2 && lastTwo.every((r) => ratioOf(r) >= 0.8)) {
    return 14;
  }
  return 7;
}

/** Computes recency-weighted topic mastery and next spaced-revision timestamps from responses. */
export function computeTopicMastery(responses: readonly MasteryInput[]): TopicMastery[] {
  const byNode = new Map<string, MasteryInput[]>();
  for (const r of responses) {
    if (!r.nodeId || r.maxScore <= 0) continue;
    const list = byNode.get(r.nodeId);
    if (list) list.push(r);
    else byNode.set(r.nodeId, [r]);
  }

  const out: TopicMastery[] = [];
  for (const [nodeId, entries] of byNode) {
    const sorted = [...entries].sort((a, b) => a.answeredAt.localeCompare(b.answeredAt));
    const window = sorted.slice(-WINDOW_SIZE);
    let weightedSum = 0;
    let weightTotal = 0;
    for (let i = 0; i < window.length; i++) {
      const entry = window[i];
      if (!entry) continue;
      const weight = RECENCY_DECAY ** (window.length - 1 - i);
      weightedSum += ratioOf(entry) * weight;
      weightTotal += weight;
    }
    const score = weightTotal > 0 ? weightedSum / weightTotal : 0;
    const status = statusOf(score);
    const lastEntry = sorted[sorted.length - 1];
    const lastPracticedAt = lastEntry?.answeredAt ?? new Date(0).toISOString();
    const lastMs = Date.parse(lastPracticedAt);
    const baseMs = Number.isFinite(lastMs) ? lastMs : 0;
    const nextReviewAt = new Date(baseMs + reviewIntervalDays(status, sorted) * DAY_MS).toISOString();

    out.push({
      nodeId,
      score,
      attempts: sorted.length,
      lastPracticedAt,
      nextReviewAt,
      status,
    });
  }

  return out.sort((a, b) => a.score - b.score || a.nodeId.localeCompare(b.nodeId));
}

/** Topics needing attention now: weak topics plus anything whose spaced-review date has arrived. */
export function dueTopics(masteries: readonly TopicMastery[], now = new Date()): TopicMastery[] {
  const nowMs = now.getTime();
  return masteries
    .filter((m) => m.status === "weak" || Date.parse(m.nextReviewAt) <= nowMs)
    .sort((a, b) => {
      const weakOrder = (a.status === "weak" ? 0 : 1) - (b.status === "weak" ? 0 : 1);
      if (weakOrder !== 0) return weakOrder;
      if (a.score !== b.score) return a.score - b.score;
      return Date.parse(a.nextReviewAt) - Date.parse(b.nextReviewAt);
    });
}

/** Whole days until `nextReviewAt` (0 when already due). */
export function daysUntilReview(nextReviewAt: string, now = new Date()): number {
  const diff = Date.parse(nextReviewAt) - now.getTime();
  if (!Number.isFinite(diff) || diff <= 0) return 0;
  return Math.ceil(diff / DAY_MS);
}

/** Official NEB SEE letter-grade estimate for a score fraction in [0, 1]. */
export function seeGradeEstimate(pct: number): SeeGrade {
  if (pct >= 0.9) return "A+";
  if (pct >= 0.8) return "A";
  if (pct >= 0.7) return "B+";
  if (pct >= 0.6) return "B";
  if (pct >= 0.5) return "C+";
  if (pct >= 0.4) return "C";
  if (pct >= 0.35) return "D";
  return "NG";
}

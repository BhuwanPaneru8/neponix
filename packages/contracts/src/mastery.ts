/**
 * Pure mastery, spaced-revision, and NEB SEE grade estimation (P-06, P-07, G-01, G-02).
 * Zero runtime dependencies (no Zod) so the student bundle can import from `@elearning/contracts/mastery`
 * without exceeding the 150 KB gzip budget (D-047).
 */

export type MasteryStatus = "weak" | "building" | "strong";
export type SeeGrade = "A+" | "A" | "B+" | "B" | "C+" | "C" | "D" | "NG";
export type DifficultyBand = "all" | "easy" | "medium" | "hard";
export type ConcreteDifficulty = "easy" | "medium" | "hard";

/** Maps item difficulty (1-5, defaulting to medium when unset) into 3 student-friendly bands. */
export function difficultyBandOf(difficulty?: number): ConcreteDifficulty {
  if (difficulty !== undefined && difficulty <= 2) return "easy";
  if (difficulty !== undefined && difficulty >= 4) return "hard";
  return "medium";
}

export interface MasteryInput {
  itemId: string;
  nodeId: string | null;
  score: number;
  maxScore: number;
  answeredAt: string;
  difficulty?: number;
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

export interface DifficultyStats {
  attempts: number;
  correct: number;
  accuracy: number | null;
}

export interface DailyTrendPoint {
  date: string;
  attempts: number;
  accuracy: number | null;
}

export interface MistakeSummary {
  itemId: string;
  nodeId: string | null;
  wrongCount: number;
  attempts: number;
  lastAnsweredAt: string;
}

export interface OverallAnalytics {
  totalAttempts: number;
  uniqueItems: number;
  overallAccuracy: number | null;
  recentAccuracy7d: number | null;
  previousAccuracy7d: number | null;
  accuracyDelta: number | null;
  estimatedGrade: SeeGrade | null;
  byDifficulty: Record<ConcreteDifficulty, DifficultyStats>;
  dailyTrend: DailyTrendPoint[];
  unfixedMistakes: MistakeSummary[];
}

export interface StudyRecommendation {
  kind: "mistakes" | "revision" | "difficulty_up" | "fundamentals" | "weak_topic";
  priority: number;
  nodeId?: string;
  targetDifficulty?: ConcreteDifficulty;
  count?: number;
}

function utcDayKey(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

/**
 * Computes rich learner performance analytics from practice responses: accuracy, 7-day trend delta,
 * difficulty breakdown, 14-day daily chart series, and unfixed mistake summaries.
 */
export function computeOverallAnalytics(
  responses: readonly MasteryInput[],
  now = new Date(),
): OverallAnalytics {
  const valid = responses.filter((r) => r.maxScore > 0);
  const nowMs = now.getTime();
  const todayStartMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const window7Start = nowMs - 7 * DAY_MS;
  const window14Start = nowMs - 14 * DAY_MS;

  let totalScore = 0;
  let totalMax = 0;
  let recent7Score = 0;
  let recent7Max = 0;
  let prev7Score = 0;
  let prev7Max = 0;

  const uniqueSet = new Set<string>();
  const byDifficulty: Record<ConcreteDifficulty, DifficultyStats> = {
    easy: { attempts: 0, correct: 0, accuracy: null },
    medium: { attempts: 0, correct: 0, accuracy: null },
    hard: { attempts: 0, correct: 0, accuracy: null },
  };
  const dayBuckets = new Map<string, { attempts: number; score: number; maxScore: number }>();
  const itemStats = new Map<
    string,
    {
      itemId: string;
      nodeId: string | null;
      wrongCount: number;
      attempts: number;
      lastAnsweredAt: string;
      lastScore: number;
      lastMaxScore: number;
    }
  >();

  for (const r of valid) {
    const score = Math.min(r.maxScore, Math.max(0, r.score));
    const isCorrect = score >= r.maxScore;
    totalScore += score;
    totalMax += r.maxScore;
    uniqueSet.add(r.itemId);

    const band = difficultyBandOf(r.difficulty);
    const diffBucket = byDifficulty[band];
    diffBucket.attempts++;
    if (isCorrect) diffBucket.correct++;

    const ms = Date.parse(r.answeredAt);
    if (Number.isFinite(ms)) {
      if (ms >= window7Start && ms <= nowMs) {
        recent7Score += score;
        recent7Max += r.maxScore;
      } else if (ms >= window14Start && ms < window7Start) {
        prev7Score += score;
        prev7Max += r.maxScore;
      }

      const dayKey = utcDayKey(ms);
      const dayEntry = dayBuckets.get(dayKey) ?? { attempts: 0, score: 0, maxScore: 0 };
      dayEntry.attempts++;
      dayEntry.score += score;
      dayEntry.maxScore += r.maxScore;
      dayBuckets.set(dayKey, dayEntry);
    }

    const existing = itemStats.get(r.itemId);
    if (!existing) {
      itemStats.set(r.itemId, {
        itemId: r.itemId,
        nodeId: r.nodeId,
        wrongCount: isCorrect ? 0 : 1,
        attempts: 1,
        lastAnsweredAt: r.answeredAt,
        lastScore: score,
        lastMaxScore: r.maxScore,
      });
    } else {
      existing.attempts++;
      if (!isCorrect) existing.wrongCount++;
      if (r.answeredAt >= existing.lastAnsweredAt) {
        existing.lastAnsweredAt = r.answeredAt;
        existing.lastScore = score;
        existing.lastMaxScore = r.maxScore;
        existing.nodeId = r.nodeId;
      }
    }
  }

  for (const band of ["easy", "medium", "hard"] as const) {
    const d = byDifficulty[band];
    d.accuracy = d.attempts > 0 ? d.correct / d.attempts : null;
  }

  const overallAccuracy = totalMax > 0 ? totalScore / totalMax : null;
  const recentAccuracy7d = recent7Max > 0 ? recent7Score / recent7Max : null;
  const previousAccuracy7d = prev7Max > 0 ? prev7Score / prev7Max : null;
  const accuracyDelta =
    recentAccuracy7d !== null && previousAccuracy7d !== null ? recentAccuracy7d - previousAccuracy7d : null;
  const estimatedGrade =
    valid.length >= 10 && overallAccuracy !== null ? seeGradeEstimate(overallAccuracy) : null;

  const dailyTrend: DailyTrendPoint[] = [];
  for (let i = 13; i >= 0; i--) {
    const date = utcDayKey(todayStartMs - i * DAY_MS);
    const bucket = dayBuckets.get(date);
    dailyTrend.push({
      date,
      attempts: bucket?.attempts ?? 0,
      accuracy: bucket && bucket.maxScore > 0 ? bucket.score / bucket.maxScore : null,
    });
  }

  const unfixedMistakes: MistakeSummary[] = [...itemStats.values()]
    .filter((item) => item.lastScore < item.lastMaxScore)
    .sort((a, b) => b.wrongCount - a.wrongCount || b.lastAnsweredAt.localeCompare(a.lastAnsweredAt))
    .map(({ itemId, nodeId, wrongCount, attempts, lastAnsweredAt }) => ({
      itemId,
      nodeId,
      wrongCount,
      attempts,
      lastAnsweredAt,
    }));

  return {
    totalAttempts: valid.length,
    uniqueItems: uniqueSet.size,
    overallAccuracy,
    recentAccuracy7d,
    previousAccuracy7d,
    accuracyDelta,
    estimatedGrade,
    byDifficulty,
    dailyTrend,
    unfixedMistakes,
  };
}

/**
 * Builds up to 3 prioritized, actionable next-step recommendations from topic mastery and
 * difficulty/mistake analytics.
 */
export function computeStudyRecommendations(
  masteries: readonly TopicMastery[],
  analytics: OverallAnalytics,
  now = new Date(),
): StudyRecommendation[] {
  const recs: StudyRecommendation[] = [];

  if (analytics.unfixedMistakes.length > 0) {
    recs.push({
      kind: "mistakes",
      priority: 100,
      count: analytics.unfixedMistakes.length,
    });
  }

  const due = dueTopics(masteries, now);
  if (due.length > 0) {
    recs.push({
      kind: "revision",
      priority: 90,
      count: due.length,
    });
  }

  const weakest = masteries.find((m) => m.status === "weak");
  if (weakest) {
    recs.push({
      kind: "weak_topic",
      priority: 85,
      nodeId: weakest.nodeId,
    });
  }

  const { easy, medium, hard } = analytics.byDifficulty;
  if (easy.attempts >= 5 && (easy.accuracy ?? 1) < 0.65) {
    recs.push({
      kind: "fundamentals",
      priority: 75,
      targetDifficulty: "easy",
    });
  } else if (
    medium.attempts >= 5 &&
    (medium.accuracy ?? 0) >= 0.8 &&
    (hard.attempts < 5 || (hard.accuracy ?? 0) < 0.7)
  ) {
    recs.push({
      kind: "difficulty_up",
      priority: 70,
      targetDifficulty: "hard",
    });
  }

  return recs.sort((a, b) => b.priority - a.priority).slice(0, 3);
}

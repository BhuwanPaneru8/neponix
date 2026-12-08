import { z } from "zod";
import {
  ItemBody,
  ItemMeta,
  type QuestionAnswer,
  QuestionAnswer as QuestionAnswerSchema,
  QuestionType,
} from "./content.js";
import { type DifficultyBand, difficultyBandOf } from "./mastery.js";

/**
 * Practice (P-01–P-05). Questions are served without their answer keys. Each answer is checked on
 * the server, and only then is the key revealed with the explanation. Attempts are kept on the
 * device until accounts and sync arrive (M6), identified by client UUIDv7s (D-027).
 */

export const PRACTICE_SET_MAX = 20;

/** A question as a student sees it before answering: no answer key. */
export const PracticeQuestion = z.object({
  itemId: z.uuid(),
  versionId: z.uuid(),
  questionType: QuestionType,
  body: ItemBody,
  meta: ItemMeta,
  /** Where the question is placed, for "chapter practice" breakdowns. */
  nodeId: z.uuid(),
});
export type PracticeQuestion = z.infer<typeof PracticeQuestion>;

export const PracticeSet = z.object({ questions: z.array(PracticeQuestion) });
export type PracticeSet = z.infer<typeof PracticeSet>;

export const PracticeItemsQuery = z.object({
  /** Comma-separated item ids, for retrying mistakes; current published versions are served. */
  ids: z
    .string()
    .transform((s) => Array.from(new Set(s.split(",").filter(Boolean))))
    .pipe(z.array(z.uuid()).min(1).max(PRACTICE_SET_MAX)),
});

export const RevisionQuery = z.object({
  /** Prioritized list of topic node ids to build a spaced-revision practice set from. */
  nodes: z
    .string()
    .transform((s) => Array.from(new Set(s.split(",").filter(Boolean))))
    .pipe(z.array(z.uuid()).min(1).max(10)),
});

/** Most questions a student-built test can hold (D-133, expanded D-135). */
export const CUSTOM_TEST_MAX = 100;

export const DifficultyBandSchema = z.enum(["all", "easy", "medium", "hard"]);
export const PracticeStatusFilter = z.enum(["all", "unseen", "practiced", "mistakes"]);
export type PracticeStatusFilter = z.infer<typeof PracticeStatusFilter>;

export const CustomTestItemHistory = z.object({
  itemId: z.uuid(),
  attempts: z.number().int().min(1).max(1000),
  wrongCount: z.number().int().min(0).max(1000),
  lastCorrect: z.boolean(),
  lastAnsweredAt: z.iso.datetime().optional(),
});
export type CustomTestItemHistory = z.infer<typeof CustomTestItemHistory>;

/**
 * "Create your own test" (D-133): chapters or whole subjects to draw from and how many questions.
 */
export const CustomTestQuery = z.object({
  nodes: z
    .string()
    .transform((s) => Array.from(new Set(s.split(",").filter(Boolean))))
    .pipe(z.array(z.uuid()).min(1).max(60)),
  count: z.coerce.number().int().min(5).max(CUSTOM_TEST_MAX).default(20),
});
export type CustomTestQuery = z.infer<typeof CustomTestQuery>;

/** Smart custom test request with difficulty, practice-status filters, and mistake history (D-135). */
export const CustomTestRequest = z.object({
  nodes: z.array(z.uuid()).min(1).max(60),
  count: z.number().int().min(5).max(CUSTOM_TEST_MAX).default(20),
  difficulty: DifficultyBandSchema.default("all"),
  status: PracticeStatusFilter.default("all"),
  history: z.array(CustomTestItemHistory).max(2000).default([]),
});
export type CustomTestRequest = z.infer<typeof CustomTestRequest>;

export const CustomTestPreviewRequest = z.object({
  nodes: z.array(z.uuid()).min(1).max(60),
  history: z.array(CustomTestItemHistory).max(2000).default([]),
});
export type CustomTestPreviewRequest = z.infer<typeof CustomTestPreviewRequest>;

export const CustomTestPoolSummary = z.object({
  total: z.number().int().min(0),
  byDifficulty: z.object({
    easy: z.number().int().min(0),
    medium: z.number().int().min(0),
    hard: z.number().int().min(0),
  }),
  byStatus: z.object({
    unseen: z.number().int().min(0),
    practiced: z.number().int().min(0),
    mistakes: z.number().int().min(0),
  }),
});
export type CustomTestPoolSummary = z.infer<typeof CustomTestPoolSummary>;

const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;

/**
 * Summarizes how many unique questions in a pool match each difficulty band and practice status.
 */
export function summarizeQuestionPool(
  questions: readonly PracticeQuestion[],
  history: readonly CustomTestItemHistory[],
): CustomTestPoolSummary {
  const byItem = new Map(history.map((h) => [h.itemId, h]));
  const seen = new Set<string>();
  const summary: CustomTestPoolSummary = {
    total: 0,
    byDifficulty: { easy: 0, medium: 0, hard: 0 },
    byStatus: { unseen: 0, practiced: 0, mistakes: 0 },
  };
  for (const q of questions) {
    if (seen.has(q.itemId)) continue;
    seen.add(q.itemId);
    summary.total++;
    summary.byDifficulty[difficultyBandOf(q.meta.difficulty)]++;
    const h = byItem.get(q.itemId);
    if (!h) {
      summary.byStatus.unseen++;
    } else {
      summary.byStatus.practiced++;
      if (!h.lastCorrect || h.wrongCount > 0) summary.byStatus.mistakes++;
    }
  }
  return summary;
}

/**
 * Selects questions for a student's custom test using difficulty/status filters, mistake priority,
 * spaced-recency adjustments, and round-robin balance across selected chapters/subjects.
 */
export function selectSmartQuestions(
  questions: readonly PracticeQuestion[],
  placeOf: ReadonlyMap<string, string>,
  opts: {
    count: number;
    difficulty: DifficultyBand;
    status: PracticeStatusFilter;
    history: readonly CustomTestItemHistory[];
    now?: Date;
    random?: () => number;
  },
): PracticeQuestion[] {
  const byItem = new Map(opts.history.map((h) => [h.itemId, h]));
  const nowMs = (opts.now ?? new Date()).getTime();
  const rng = opts.random ?? Math.random;

  const seen = new Set<string>();
  const buckets = new Map<string, Array<{ q: PracticeQuestion; score: number }>>();

  for (const q of questions) {
    if (seen.has(q.itemId)) continue;
    seen.add(q.itemId);

    if (opts.difficulty !== "all" && difficultyBandOf(q.meta.difficulty) !== opts.difficulty) {
      continue;
    }

    const h = byItem.get(q.itemId);
    if (opts.status === "unseen" && h) continue;
    if (opts.status === "practiced" && !h) continue;
    if (opts.status === "mistakes" && (!h || (h.lastCorrect && h.wrongCount === 0))) continue;

    let score = 0;
    if (h && !h.lastCorrect) {
      score = 100 + Math.min(h.wrongCount, 5) * 15;
    } else if (!h) {
      score = 65;
    } else if (h.wrongCount > 0) {
      score = 30;
    } else {
      score = 10;
    }

    if (h?.lastAnsweredAt) {
      const answeredMs = Date.parse(h.lastAnsweredAt);
      if (Number.isFinite(answeredMs)) {
        const ageMs = nowMs - answeredMs;
        if (ageMs > 7 * DAY_MS) score += 15;
        else if (ageMs > 3 * DAY_MS) score += 8;
        else if (ageMs < 2 * HOUR_MS && opts.status !== "mistakes") score -= 20;
      }
    }

    score += rng() * 8;

    const place = placeOf.get(q.nodeId) ?? q.nodeId;
    const bucket = buckets.get(place) ?? [];
    bucket.push({ q, score });
    buckets.set(place, bucket);
  }

  const lists: PracticeQuestion[][] = [];
  for (const entries of buckets.values()) {
    entries.sort((a, b) => b.score - a.score);
    lists.push(entries.map((e) => e.q));
  }

  const picked: PracticeQuestion[] = [];
  for (let round = 0; picked.length < opts.count && lists.some((l) => l.length > round); round++) {
    for (const list of lists) {
      const q = list[round];
      if (q && picked.length < opts.count) picked.push(q);
    }
  }
  return picked;
}

/** What the student answered. Written items are self-marked, so they only ask to reveal. */
export const StudentAnswer = z.discriminatedUnion("type", [
  z.object({ type: z.literal("mcq"), choice: z.string().trim().min(1).max(8) }),
  z.object({ type: z.literal("numeric"), value: z.string().trim().min(1).max(40) }),
  z.object({ type: z.literal("short_exact"), text: z.string().trim().min(1).max(200) }),
  z.object({ type: z.literal("written"), reveal: z.literal(true) }),
]);
export type StudentAnswer = z.infer<typeof StudentAnswer>;

export const CheckAnswer = z.object({ versionId: z.uuid(), answer: StudentAnswer });
export type CheckAnswer = z.infer<typeof CheckAnswer>;

const halfStep = (min: number) =>
  z
    .number()
    .min(min)
    .refine((n) => Number.isInteger(n * 2), "must be in 0.5-mark steps");

export const CheckResult = z.object({
  /** Null for written items, which the student marks against the scheme. */
  correct: z.boolean().nullable(),
  score: halfStep(0),
  maxScore: halfStep(0.5),
  /** The full key with explanations, revealed only after an answer. */
  answer: QuestionAnswerSchema,
});
export type CheckResult = z.infer<typeof CheckResult>;

// ── Marking (pure, shared and unit-tested) ─────────────────────────────────────

const toAscii = (text: string) => text.replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966));

const UNIT_SUFFIX =
  "(?:\\s*(?:%|°)|\\s+[a-zA-Z%°\\u0900-\\u097F][a-zA-Z%°\\u0900-\\u097F./²³\\s0-9]*|[a-zA-Z\\u0900-\\u097F][a-zA-Z%°\\u0900-\\u097F./²³0-9]*)?";
const FRACTION_RE = new RegExp(
  `^([+-]?(?:\\d+\\.?\\d*|\\.\\d+))\\s*\\/\\s*([+-]?(?:\\d+\\.?\\d*|\\.\\d+))${UNIT_SUFFIX}$`,
);
const NUMBER_RE = new RegExp(`^([+-]?(?:\\d+\\.?\\d*|\\.\\d+)(?:[eE][+-]?\\d+)?)${UNIT_SUFFIX}$`);

/**
 * Reads a number the way students type it: Nepali or Western digits, thousands separators,
 * Unicode minus signs, currency prefixes ("Rs. 500", "रु ५००"), fractions ("1/2", "१/२"),
 * scientific notation ("6.67e-11"), decimals, and an optional trailing unit ("200 Rs", "२५ जना").
 */
export function readNumber(raw: string): number | null {
  const text = toAscii(raw)
    .replace(/[−–]/g, "-")
    .replaceAll(",", "")
    .trim()
    .replace(/^(?:rs\.?|npr|रु\.?)\s*/i, "");
  if (!text) return null;

  const frac = FRACTION_RE.exec(text);
  if (frac?.[1] && frac[2]) {
    const num = Number(frac[1]);
    const den = Number(frac[2]);
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null;
    const ratio = num / den;
    return Number.isFinite(ratio) ? ratio : null;
  }

  const match = NUMBER_RE.exec(text);
  if (!match?.[1]) return null;
  const n = Number(match[1]);
  return Number.isFinite(n) ? n : null;
}

/** Normalises short answers: spacing, case (unless required), Unicode form, punctuation and digits. */
export function normaliseShort(text: string, caseSensitive: boolean): string {
  const base = toAscii(text.normalize("NFKC"))
    .replace(/\u200B/g, "")
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[.।?!॥]+$/, "")
    .trim();
  return caseSensitive ? base : base.toLowerCase();
}

/**
 * Marks an objective answer against the key. Objective items are all-or-nothing, worth the item's
 * marks (1 if unset). Written items return null: the student self-marks against the scheme (P-03).
 */
export function markAnswer(
  key: QuestionAnswer,
  answer: StudentAnswer,
  marks: number | undefined,
): { correct: boolean | null; score: number; maxScore: number } {
  if (key.type.startsWith("written_") && "scheme" in key) {
    return {
      correct: null,
      score: 0,
      maxScore: Math.max(
        0.5,
        key.scheme.reduce((sum, s) => sum + s.marks, 0),
      ),
    };
  }
  const maxScore = marks ?? 1;
  let correct = false;
  if (key.type === "mcq" && answer.type === "mcq") correct = answer.choice === key.correct;
  if (key.type === "numeric" && answer.type === "numeric") {
    const n = readNumber(answer.value);
    // Relative float epsilon avoids breaking tiny scientific constants (e.g. G = 6.67e-11) while
    // still absorbing binary rounding such as 0.1 + 0.2.
    if (n !== null) {
      const eps = Math.max(Math.abs(key.value), Math.abs(n)) * 1e-12;
      correct = Math.abs(n - key.value) <= key.tolerance + eps;
    }
  }
  if (key.type === "short_exact" && answer.type === "short_exact") {
    const given = normaliseShort(answer.text, key.caseSensitive);
    correct = given !== "" && key.accepted.some((a) => normaliseShort(a, key.caseSensitive) === given);
  }
  return { correct, score: correct ? maxScore : 0, maxScore };
}

/** True when the answer's shape fits the question type (a written reveal for written items). */
export function answerFits(questionType: QuestionType, answer: StudentAnswer): boolean {
  if (questionType.startsWith("written_")) return answer.type === "written";
  return answer.type === questionType;
}

// ── Smart tests (D-138) ─────────────────────────────────────────────────────────

/** How hard a question is, as students choose it: levels 1–2 easy, 3 medium, 4–5 hard. */
export const DifficultyBand = z.enum(["easy", "medium", "hard"]);
export type DifficultyBand = z.infer<typeof DifficultyBand>;

export function bandOf(level: number): DifficultyBand {
  if (level < 2.5) return "easy";
  if (level < 3.5) return "medium";
  return "hard";
}

/**
 * Which questions a test draws from (D-138): a smart mix (the default), only questions never
 * answered, only ones answered before, only the ones answered wrong, or any.
 */
export const PracticeFocus = z.enum(["smart", "new", "practised", "mistakes", "all"]);
export type PracticeFocus = z.infer<typeof PracticeFocus>;

/** Most questions one built test can hold. */
export const SMART_TEST_MAX = 100;
/** Most question histories a request may carry (the most recent ones). */
export const HISTORY_MAX = 5000;

/**
 * What the learner has done with one question, kept on their phone and sent with a test request
 * so a test can be built for them without an account (D-138). Short keys keep it small on 2G.
 */
export const ItemHistory = z.object({
  /** Question item id. */
  i: z.uuid(),
  /** Times answered. */
  a: z.number().int().min(1).max(100_000),
  /** Times fully correct. */
  c: z.number().int().min(0).max(100_000),
  /** Correct answers in a row, most recent last (0 after a wrong answer). */
  s: z.number().int().min(0).max(1000),
  /** Whether the latest answer was fully correct. */
  l: z.union([z.literal(0), z.literal(1)]),
  /** When it was last answered, in seconds since 1970. */
  t: z.number().int().min(0),
});
export type ItemHistory = z.infer<typeof ItemHistory>;

export const BuildTestRequest = z
  .object({
    /** Chapters, units or whole subjects, from one class or exam program. */
    nodes: z.array(z.uuid()).min(1).max(60),
    /** How many questions; 0 asks only for what is available (the builder's live counts). */
    count: z.number().int().min(0).max(SMART_TEST_MAX),
    /** Empty means any difficulty. */
    difficulty: z.array(DifficultyBand).max(3).default([]),
    focus: PracticeFocus.default("smart"),
    history: z.array(ItemHistory).max(HISTORY_MAX).default([]),
  })
  .strict();
export type BuildTestRequest = z.infer<typeof BuildTestRequest>;
export type BuildTestInput = z.input<typeof BuildTestRequest>;

/** Why a question was chosen, shown to the learner so the test explains itself. */
export const PickReason = z.enum(["mistake", "review", "new", "weak", "practice"]);
export type PickReason = z.infer<typeof PickReason>;

export const SmartQuestion = PracticeQuestion.extend({
  /** Effective difficulty: the author's level, adjusted by how students actually answer it. */
  difficulty: DifficultyBand,
  reason: PickReason,
});
export type SmartQuestion = z.infer<typeof SmartQuestion>;

/** What the chosen places hold, for the builder's live counts. */
export const QuestionPool = z.object({
  total: z.number().int(),
  easy: z.number().int(),
  medium: z.number().int(),
  hard: z.number().int(),
  /** Within the chosen difficulty: never answered, answered before, last answered wrong, due again. */
  fresh: z.number().int(),
  practised: z.number().int(),
  mistakes: z.number().int(),
  due: z.number().int(),
  /** Questions that fit both the difficulty and the focus. */
  matched: z.number().int(),
});
export type QuestionPool = z.infer<typeof QuestionPool>;

export const BuildTestResponse = z.object({ questions: z.array(SmartQuestion), pool: QuestionPool });
export type BuildTestResponse = z.infer<typeof BuildTestResponse>;

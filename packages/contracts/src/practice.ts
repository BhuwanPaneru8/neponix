import { z } from "zod";
import {
  ItemBody,
  ItemMeta,
  type QuestionAnswer,
  QuestionAnswer as QuestionAnswerSchema,
  QuestionType,
} from "./content.js";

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

/** Most questions a student-built test can hold (D-133). */
export const CUSTOM_TEST_MAX = 50;

/**
 * "Create your own test" (D-133): chapters or whole subjects to draw from (one class at a time) and
 * how many questions. Questions are mixed across the chosen places, never more than exist.
 */
export const CustomTestQuery = z.object({
  nodes: z
    .string()
    .transform((s) => Array.from(new Set(s.split(",").filter(Boolean))))
    .pipe(z.array(z.uuid()).min(1).max(40)),
  count: z.coerce.number().int().min(5).max(CUSTOM_TEST_MAX).default(20),
});
export type CustomTestQuery = z.infer<typeof CustomTestQuery>;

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

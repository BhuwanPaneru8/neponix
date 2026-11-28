import { z } from "zod";
import type { Block, Inline } from "./blocks.js";
import {
  ItemBody,
  ItemMeta,
  type McqOption,
  QuestionAnswer,
  QuestionType,
  submitProblems,
} from "./content.js";
import { paragraphsToBlocks, parseInlineText } from "./text.js";

/**
 * Bulk import of questions from a spreadsheet (C-11). One row is one question. The Studio maps
 * rows with `parseQuestionRow` to show problems before anything is sent; the API validates the
 * mapped questions again with the same schemas, so both always agree.
 */

export const IMPORT_MAX_ROWS = 500;
const OPTION_LETTERS = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;

/** Spreadsheet columns, in template order. Headers are matched case-insensitively. */
export const IMPORT_COLUMNS = [
  "type",
  "title",
  "topic",
  "marks",
  "difficulty",
  "past_paper_ref",
  "tags",
  "question_ne",
  "question_en",
  "option_a_ne",
  "option_a_en",
  "option_b_ne",
  "option_b_en",
  "option_c_ne",
  "option_c_en",
  "option_d_ne",
  "option_d_en",
  "correct",
  "tolerance",
  "unit",
  "case_sensitive",
  "model_answer_ne",
  "model_answer_en",
  "scheme_ne",
  "scheme_en",
  "explanation_ne",
  "explanation_en",
] as const;

const KNOWN_COLUMNS = new Set<string>([
  ...IMPORT_COLUMNS,
  ...OPTION_LETTERS.flatMap((l) => [`option_${l}_ne`, `option_${l}_en`]),
]);

/** Columns in a file that import will ignore (usually a typo in a header). */
export const unknownColumns = (headers: readonly string[]): string[] =>
  headers.filter((h) => h !== "" && !KNOWN_COLUMNS.has(h));

export const ImportQuestion = z.object({
  questionType: QuestionType,
  body: ItemBody,
  answer: QuestionAnswer,
  meta: ItemMeta,
  /** Code of the syllabus node to place the question under, in the chosen curriculum. */
  topicCode: z.string().trim().min(1).max(64).optional(),
});
export type ImportQuestion = z.infer<typeof ImportQuestion>;

export const ImportQuestionsRequest = z.object({
  /** Required when any row names a topic. */
  curriculumId: z.uuid().nullable().default(null),
  rows: z.array(ImportQuestion).min(1).max(IMPORT_MAX_ROWS),
  /** Also submit complete questions for review; incomplete ones stay as drafts. */
  submitForReview: z.boolean().default(false),
});
export type ImportQuestionsRequest = z.infer<typeof ImportQuestionsRequest>;

export const ImportQuestionsResult = z.object({
  batchId: z.uuid(),
  created: z.number().int(),
  submitted: z.number().int(),
  placed: z.number().int(),
  itemIds: z.array(z.uuid()),
});
export type ImportQuestionsResult = z.infer<typeof ImportQuestionsResult>;

// ── Row mapping ────────────────────────────────────────────────────────────────

const TYPE_ALIASES: Record<string, QuestionType> = {
  mcq: "mcq",
  multiple_choice: "mcq",
  numeric: "numeric",
  number: "numeric",
  short: "short_exact",
  short_exact: "short_exact",
  short_answer: "short_exact",
  vsaq: "written_vsaq",
  written_vsaq: "written_vsaq",
  saq: "written_saq",
  written_saq: "written_saq",
  laq: "written_laq",
  written_laq: "written_laq",
};

/** Teachers often type Nepali digits (०-९); numbers accept both. */
export const toAsciiDigits = (text: string): string =>
  text.replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966));

function parseNumber(raw: string): number | undefined {
  const text = toAsciiDigits(raw).replaceAll(",", "").trim();
  if (text === "") return undefined;
  const n = Number(text);
  return Number.isFinite(n) ? n : Number.NaN;
}

const blocksOf = (text: string | undefined): Block[] | undefined => {
  const blocks = text ? paragraphsToBlocks(text) : [];
  return blocks.length > 0 ? blocks : undefined;
};
const inlinesOf = (text: string | undefined): Inline[] | undefined =>
  text ? parseInlineText(text.replace(/\s*\r?\n\s*/g, " ")) : undefined;

/** Drops undefined languages so the stored JSON stays minimal. */
function localized<T>(ne: T | undefined, en: T | undefined): { ne?: T; en?: T } {
  return { ...(ne !== undefined ? { ne } : {}), ...(en !== undefined ? { en } : {}) };
}

/** "Find n(A∪B) [1]" → step text and marks. One step per line; marks in trailing brackets. */
function parseScheme(
  text: string | undefined,
  lang: string,
  errors: string[],
): { text: string; marks: number }[] {
  if (!text) return [];
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line, i) => {
      const match = /^(.*?)\s*\[\s*([0-9०-९]+(?:\.[0-9०-९]+)?)\s*\]$/.exec(line);
      if (!match) {
        errors.push(
          `scheme_${lang} line ${i + 1}: end the step with its marks in brackets, like [1] or [0.5]`,
        );
        return { text: line, marks: 0 };
      }
      const marks = Number(toAsciiDigits(match[2] ?? "0"));
      if (!Number.isFinite(marks) || marks < 0.5 || marks > 20 || !Number.isInteger(marks * 2)) {
        errors.push(`scheme_${lang} line ${i + 1}: marks must be in 0.5-mark steps from 0.5 to 20`);
        return { text: match[1] ?? "", marks: 0 };
      }
      return { text: match[1] ?? "", marks };
    });
}

export type ParsedRow =
  | { ok: true; question: ImportQuestion; incomplete: string[] }
  | { ok: false; errors: string[] };

/**
 * Maps one spreadsheet row to a question. `errors` stop the row from importing; `incomplete`
 * lists what would stop it being submitted for review (it still imports as a draft).
 */
export function parseQuestionRow(values: Record<string, string>): ParsedRow {
  const v = (key: string): string | undefined => {
    const text = values[key]?.trim();
    return text ? text : undefined;
  };
  const errors: string[] = [];

  const rawType = v("type");
  const questionType = rawType ? TYPE_ALIASES[rawType.toLowerCase().replace(/[^a-z]+/g, "_")] : undefined;
  if (!rawType) errors.push("type is required (mcq, numeric, short, vsaq, saq or laq)");
  else if (!questionType) errors.push(`type "${rawType}" is not one of mcq, numeric, short, vsaq, saq, laq`);

  const numberField = (
    key: string,
    { int = true, min, max }: { int?: boolean; min: number; max: number },
  ) => {
    const raw = v(key);
    if (raw === undefined) return undefined;
    const n = parseNumber(raw);
    if (n === undefined || Number.isNaN(n) || (int && !Number.isInteger(n)) || n < min || n > max) {
      errors.push(`${key} must be ${int ? "a whole number" : "a number"} from ${min} to ${max}`);
      return undefined;
    }
    return n;
  };

  const marks = numberField("marks", { min: 1, max: 50 });
  const difficulty = numberField("difficulty", { min: 1, max: 5 });
  const tags = v("tags")
    ?.split(/[;,]/)
    .map((t) => t.trim())
    .filter(Boolean);
  const meta = {
    ...(v("title") ? { title: v("title") } : {}),
    ...(marks !== undefined ? { marks } : {}),
    ...(difficulty !== undefined ? { difficulty } : {}),
    ...(v("past_paper_ref") ? { pastPaperRef: v("past_paper_ref") } : {}),
    ...(tags && tags.length > 0 ? { tags } : {}),
  };

  const body: ItemBody = localized(blocksOf(v("question_ne")), blocksOf(v("question_en")));
  const explanation = localized(blocksOf(v("explanation_ne")), blocksOf(v("explanation_en")));
  const withExplanation = Object.keys(explanation).length > 0 ? { explanation } : {};

  let answer: unknown;
  switch (questionType) {
    case "mcq": {
      const options: McqOption[] = OPTION_LETTERS.flatMap((id) => {
        const option = localized(inlinesOf(v(`option_${id}_ne`)), inlinesOf(v(`option_${id}_en`)));
        return Object.keys(option).length > 0 ? [{ id, ...option }] : [];
      });
      body.options = options;
      const correct = v("correct")?.toLowerCase();
      if (!correct) errors.push("correct is required: the letter of the right option, like B");
      else if (!options.some((o) => o.id === correct))
        errors.push(`correct is "${v("correct")}", but there is no option ${correct.toUpperCase()}`);
      answer = { type: "mcq", correct: correct ?? "", ...withExplanation };
      break;
    }
    case "numeric": {
      const value = v("correct") === undefined ? undefined : parseNumber(v("correct") ?? "");
      if (value === undefined || Number.isNaN(value)) errors.push("correct must be the numeric answer");
      const tolerance = numberField("tolerance", { int: false, min: 0, max: 1e9 }) ?? 0;
      answer = {
        type: "numeric",
        value: value ?? 0,
        tolerance,
        ...(v("unit") ? { unit: v("unit") } : {}),
        ...withExplanation,
      };
      break;
    }
    case "short_exact": {
      const accepted = (v("correct") ?? "")
        .split("|")
        .map((a) => a.trim())
        .filter(Boolean);
      const caseSensitive = ["yes", "true", "1", "y"].includes((v("case_sensitive") ?? "").toLowerCase());
      answer = { type: "short_exact", accepted, caseSensitive, ...withExplanation };
      break;
    }
    case "written_vsaq":
    case "written_saq":
    case "written_laq": {
      const ne = parseScheme(v("scheme_ne"), "ne", errors);
      const en = parseScheme(v("scheme_en"), "en", errors);
      if (ne.length === 0 && en.length === 0) {
        errors.push("scheme_ne or scheme_en is required: one marking step per line, ending in [marks]");
      }
      if (ne.length > 0 && en.length > 0) {
        if (ne.length !== en.length) {
          errors.push(`scheme_ne has ${ne.length} steps but scheme_en has ${en.length}`);
        } else if (ne.some((s, i) => s.marks !== en[i]?.marks)) {
          errors.push("scheme_ne and scheme_en give different marks for the same step");
        }
      }
      const steps = Math.max(ne.length, en.length);
      const scheme = Array.from({ length: steps }, (_, i) => ({
        step: localized(blocksOf(ne[i]?.text), blocksOf(en[i]?.text)),
        marks: ne[i]?.marks ?? en[i]?.marks ?? 0,
      }));
      answer = {
        type: questionType,
        modelAnswer: localized(blocksOf(v("model_answer_ne")), blocksOf(v("model_answer_en"))),
        scheme,
        ...withExplanation,
      };
      break;
    }
    default:
      break;
  }

  if (errors.length > 0 || !questionType) return { ok: false, errors };

  const parsed = ImportQuestion.safeParse({
    questionType,
    body,
    answer,
    meta,
    ...(v("topic") ? { topicCode: v("topic")?.toLowerCase() } : {}),
  });
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.issues.map((i) => `${i.path.join(".") || "row"}: ${i.message}`),
    };
  }
  const q = parsed.data;
  return {
    ok: true,
    question: q,
    incomplete: submitProblems("question", q.questionType, q.body, q.answer, q.meta),
  };
}

/** A filled-in example row per question type, used to build the downloadable template. */
export const IMPORT_EXAMPLES: Record<string, string>[] = [
  {
    type: "mcq",
    title: "Cardinality of a union",
    topic: "venn-diagrams",
    marks: "1",
    difficulty: "2",
    past_paper_ref: "SEE 2080 Q1",
    tags: "sets; venn",
    question_ne: "यदि $n(A)=5$, $n(B)=4$ र $n(A\\cap B)=2$ भए $n(A\\cup B)$ कति हुन्छ?",
    question_en: "If $n(A)=5$, $n(B)=4$ and $n(A\\cap B)=2$, what is $n(A\\cup B)$?",
    option_a_ne: "९",
    option_a_en: "9",
    option_b_ne: "७",
    option_b_en: "7",
    option_c_ne: "११",
    option_c_en: "11",
    option_d_ne: "३",
    option_d_en: "3",
    correct: "B",
    explanation_ne: "$n(A\\cup B)=n(A)+n(B)-n(A\\cap B)=5+4-2=7$",
    explanation_en: "$n(A\\cup B)=n(A)+n(B)-n(A\\cap B)=5+4-2=7$",
  },
  {
    type: "numeric",
    title: "Simple interest",
    topic: "",
    marks: "1",
    difficulty: "1",
    question_en: "Find the simple interest on Rs 1000 at 10% per year for 2 years.",
    correct: "200",
    tolerance: "0",
    unit: "Rs",
  },
  {
    type: "short",
    title: "Name of the set symbol",
    marks: "1",
    question_en: "What is the symbol $\\emptyset$ called?",
    correct: "empty set | null set",
  },
  {
    type: "saq",
    title: "Union of two sets",
    marks: "2",
    difficulty: "3",
    question_ne: "$n(A)=20$, $n(B)=15$ र $n(A\\cap B)=5$ भए $n(A\\cup B)$ पत्ता लगाउनुहोस्।",
    model_answer_ne: "$n(A\\cup B)=20+15-5=30$",
    scheme_ne: "सूत्र $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$ लेखेको [1]\nसही उत्तर ३० [1]",
  },
];

import { z } from "zod";
import { ItemBody, ItemMeta, QuestionAnswer, QuestionType } from "./content.js";
import { DifficultyBand } from "./practice.js";

/**
 * Smart Question Paper Generator contracts (D-163).
 *
 * Teachers select a class, subject, chapters or topics, configure exam groups (MCQ, Very Short,
 * Short, Long), marks per question, and difficulty mix, and receive a balanced printable paper
 * together with its Answer Key & Marking Scheme.
 */

export const PaperTier = z.enum(["mcq", "very_short", "short", "long"]);
export type PaperTier = z.infer<typeof PaperTier>;

/** Maps stored question formats into teacher-facing exam paper tiers. */
export function tierOfQuestionType(questionType: QuestionType): PaperTier {
  switch (questionType) {
    case "mcq":
      return "mcq";
    case "written_vsaq":
    case "numeric":
    case "short_exact":
      return "very_short";
    case "written_saq":
      return "short";
    case "written_laq":
      return "long";
  }
}

const halfMark = (min: number, max: number) =>
  z
    .number()
    .min(min)
    .max(max)
    .refine((n) => Number.isInteger(n * 2), "must be in 0.5-mark steps");

export const PaperDifficultyMix = z.object({
  easy: z.number().min(0).max(100),
  medium: z.number().min(0).max(100),
  hard: z.number().min(0).max(100),
});
export type PaperDifficultyMix = z.infer<typeof PaperDifficultyMix>;

export const PaperSectionSpec = z.object({
  id: z.string().trim().min(1).max(32),
  title: z.string().trim().min(1).max(160),
  instruction: z.string().trim().max(300).optional(),
  tier: PaperTier,
  count: z.number().int().min(0).max(60),
  marksPerQuestion: halfMark(0.5, 20),
  /** Optional "Attempt any K questions" rule when `attemptCount < count`. */
  attemptCount: z.number().int().min(1).max(60).optional(),
});
export type PaperSectionSpec = z.infer<typeof PaperSectionSpec>;

export const PaperPoolRequest = z.object({
  nodes: z.array(z.uuid()).min(1).max(200),
});
export type PaperPoolRequest = z.infer<typeof PaperPoolRequest>;

export const TierCounts = z.object({
  mcq: z.number().int().min(0),
  very_short: z.number().int().min(0),
  short: z.number().int().min(0),
  long: z.number().int().min(0),
});
export type TierCounts = z.infer<typeof TierCounts>;

export const DifficultyCounts = z.object({
  easy: z.number().int().min(0),
  medium: z.number().int().min(0),
  hard: z.number().int().min(0),
});
export type DifficultyCounts = z.infer<typeof DifficultyCounts>;

export const PaperPoolResponse = z.object({
  total: z.number().int().min(0),
  byTier: TierCounts,
  byDifficulty: DifficultyCounts,
  byTierAndDifficulty: z.object({
    mcq: DifficultyCounts,
    very_short: DifficultyCounts,
    short: DifficultyCounts,
    long: DifficultyCounts,
  }),
  byNode: z.array(
    z.object({
      nodeId: z.uuid(),
      total: z.number().int().min(0),
      byTier: TierCounts,
    }),
  ),
});
export type PaperPoolResponse = z.infer<typeof PaperPoolResponse>;

export const GeneratePaperRequest = z.object({
  nodes: z.array(z.uuid()).min(1).max(200),
  sections: z.array(PaperSectionSpec).min(1).max(8),
  /** Empty means all difficulty bands are allowed. */
  difficulty: z.array(DifficultyBand).max(3).default([]),
  difficultyMix: PaperDifficultyMix.optional(),
  seed: z.string().trim().min(1).max(64).optional(),
  /** Used for Set B generation or avoiding already-used items. */
  excludeItemIds: z.array(z.uuid()).max(500).default([]),
});
export type GeneratePaperRequest = z.infer<typeof GeneratePaperRequest>;
export type GeneratePaperInput = z.input<typeof GeneratePaperRequest>;

export const PaperQuestion = z.object({
  itemId: z.uuid(),
  versionId: z.uuid(),
  nodeId: z.uuid(),
  nodeTitleNe: z.string(),
  nodeTitleEn: z.string(),
  chapterId: z.uuid(),
  chapterTitleNe: z.string(),
  chapterTitleEn: z.string(),
  questionType: QuestionType,
  tier: PaperTier,
  difficulty: DifficultyBand,
  marks: z.number().positive(),
  body: ItemBody,
  meta: ItemMeta,
  answer: QuestionAnswer,
});
export type PaperQuestion = z.infer<typeof PaperQuestion>;

export const GeneratePaperSection = z.object({
  id: z.string(),
  title: z.string(),
  instruction: z.string().optional(),
  tier: PaperTier,
  marksPerQuestion: z.number(),
  attemptCount: z.number().int().optional(),
  sectionMarks: z.number(),
  questions: z.array(PaperQuestion),
});
export type GeneratePaperSection = z.infer<typeof GeneratePaperSection>;

export const GeneratePaperResponse = z.object({
  seed: z.string(),
  sections: z.array(GeneratePaperSection),
  summary: z.object({
    totalQuestions: z.number().int().min(0),
    totalMarks: z.number().min(0),
    difficultyBreakdown: DifficultyCounts,
    chapterCoverage: z.array(
      z.object({
        nodeId: z.uuid(),
        titleNe: z.string(),
        titleEn: z.string(),
        count: z.number().int().min(0),
        marks: z.number().min(0),
      }),
    ),
    shortfalls: z.array(
      z.object({
        sectionId: z.string(),
        tier: PaperTier,
        requested: z.number().int().min(0),
        fulfilled: z.number().int().min(0),
      }),
    ),
  }),
});
export type GeneratePaperResponse = z.infer<typeof GeneratePaperResponse>;

export const SwapPaperQuestionRequest = z.object({
  nodes: z.array(z.uuid()).min(1).max(200),
  tier: PaperTier,
  difficulty: z.array(DifficultyBand).max(3).default([]),
  excludeItemIds: z.array(z.uuid()).max(500).default([]),
  preferredChapterId: z.uuid().optional(),
  preferredDifficulty: DifficultyBand.optional(),
  marksPerQuestion: halfMark(0.5, 20).optional(),
  seed: z.string().trim().min(1).max(64).optional(),
});
export type SwapPaperQuestionRequest = z.infer<typeof SwapPaperQuestionRequest>;
export type SwapPaperQuestionInput = z.input<typeof SwapPaperQuestionRequest>;

export const SwapPaperQuestionResponse = z.object({
  question: PaperQuestion.nullable(),
  remainingAlternatives: z.number().int().min(0),
});
export type SwapPaperQuestionResponse = z.infer<typeof SwapPaperQuestionResponse>;

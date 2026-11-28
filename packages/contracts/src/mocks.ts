import { z } from "zod";
import type { SpecRow } from "./academics.js";
import { ItemMeta, QuestionAnswer, QuestionType } from "./content.js";
import { PracticeQuestion, StudentAnswer } from "./practice.js";

/**
 * Mock papers and SEE specification-grid validation (C-07, P-08).
 * Answer keys are never included in `PublicMockDetail`; they are returned only by `SubmitMockResult`
 * after the full paper is submitted (SR-5).
 */

export const MockPaperState = z.enum(["draft", "published", "archived"]);
export type MockPaperState = z.infer<typeof MockPaperState>;

export const MockPaperItemInput = z.object({
  itemId: z.uuid(),
  section: z.string().trim().min(1).max(32),
  position: z.number().int().min(0),
});
export type MockPaperItemInput = z.infer<typeof MockPaperItemInput>;

export const CreateMockPaper = z.object({
  examId: z.uuid(),
  subjectNodeId: z.uuid(),
  titleNe: z.string().trim().min(1).max(200),
  titleEn: z.string().trim().min(1).max(200),
  durationMin: z.number().int().min(10).max(300),
});
export type CreateMockPaper = z.infer<typeof CreateMockPaper>;

export const UpdateMockPaper = z
  .object({
    titleNe: z.string().trim().min(1).max(200),
    titleEn: z.string().trim().min(1).max(200),
    durationMin: z.number().int().min(10).max(300),
  })
  .partial()
  .refine((v) => Object.keys(v).length > 0, "at least one field is required");
export type UpdateMockPaper = z.infer<typeof UpdateMockPaper>;

export const ReplaceMockPaperItems = z.object({ items: z.array(MockPaperItemInput).max(200) });
export type ReplaceMockPaperItems = z.infer<typeof ReplaceMockPaperItems>;

export const MockPaperItemDetail = z.object({
  itemId: z.uuid(),
  section: z.string(),
  position: z.number().int(),
  title: z.string().nullable(),
  questionType: QuestionType.nullable(),
  marks: z.number().min(0.5).nullable(),
  published: z.boolean(),
  nodeIds: z.array(z.uuid()),
});
export type MockPaperItemDetail = z.infer<typeof MockPaperItemDetail>;

export const SpecCheckRow = z.object({
  areaNodeId: z.uuid().nullable(),
  itemType: QuestionType,
  marksEach: z.number().int().positive(),
  required: z.number().int().positive(),
  actual: z.number().int().min(0),
  ok: z.boolean(),
});
export type SpecCheckRow = z.infer<typeof SpecCheckRow>;

export const SpecValidation = z.object({
  valid: z.boolean(),
  totalMarks: z.number().min(0),
  specTotalMarks: z.number().min(0),
  problems: z.array(z.string()),
  rows: z.array(SpecCheckRow),
});
export type SpecValidation = z.infer<typeof SpecValidation>;

export const MockPaperSummary = z.object({
  id: z.uuid(),
  examId: z.uuid(),
  examName: z.string(),
  subjectNodeId: z.uuid(),
  titleNe: z.string(),
  titleEn: z.string(),
  durationMin: z.number().int(),
  totalMarks: z.number().min(0),
  itemCount: z.number().int(),
  state: MockPaperState,
  publishedAt: z.iso.datetime().nullable(),
});
export type MockPaperSummary = z.infer<typeof MockPaperSummary>;

export const MockPaperDetail = MockPaperSummary.extend({
  items: z.array(MockPaperItemDetail),
  specCheck: SpecValidation,
});
export type MockPaperDetail = z.infer<typeof MockPaperDetail>;

// ── Student-facing mock contracts ──────────────────────────────────────────────

export const PublicMockPaper = z.object({
  id: z.uuid(),
  examId: z.uuid(),
  examName: z.string(),
  subjectNodeId: z.uuid(),
  titleNe: z.string(),
  titleEn: z.string(),
  durationMin: z.number().int(),
  totalMarks: z.number().min(0),
  questionCount: z.number().int(),
});
export type PublicMockPaper = z.infer<typeof PublicMockPaper>;

export const MockQuestion = PracticeQuestion.omit({ nodeId: true }).extend({
  nodeId: z.uuid().nullable(),
  section: z.string(),
  position: z.number().int(),
  meta: ItemMeta,
});
export type MockQuestion = z.infer<typeof MockQuestion>;

export const PublicMockDetail = PublicMockPaper.extend({
  questions: z.array(MockQuestion),
});
export type PublicMockDetail = z.infer<typeof PublicMockDetail>;

export const SubmitMockAnswer = z.object({
  versionId: z.uuid(),
  answer: StudentAnswer,
});
export type SubmitMockAnswer = z.infer<typeof SubmitMockAnswer>;

export const SubmitMockRequest = z.object({
  answers: z.array(SubmitMockAnswer).max(200),
});
export type SubmitMockRequest = z.infer<typeof SubmitMockRequest>;

export const MockGradedItem = z.object({
  itemId: z.uuid(),
  versionId: z.uuid(),
  nodeId: z.uuid().nullable(),
  section: z.string(),
  questionType: QuestionType,
  correct: z.boolean().nullable(),
  score: z.number().min(0),
  maxScore: z.number().min(0.5),
  answer: QuestionAnswer,
});
export type MockGradedItem = z.infer<typeof MockGradedItem>;

export const SubmitMockResult = z.object({
  mockPaperId: z.uuid(),
  totalMarks: z.number().min(0),
  autoScore: z.number().min(0),
  autoMax: z.number().min(0),
  selfMax: z.number().min(0),
  items: z.array(MockGradedItem),
});
export type SubmitMockResult = z.infer<typeof SubmitMockResult>;

export interface SpecItemInput {
  itemId: string;
  questionType: QuestionType | null;
  marks: number | null;
  published: boolean;
  nodeIds: readonly string[];
}

/**
 * Validates a mock paper's questions against the exam's specification grid for `subjectNodeId`.
 * Area-specific rows are matched first so whole-subject rows don't consume area-scoped questions.
 */
export function validateMockAgainstSpec(
  specRows: readonly SpecRow[],
  subjectNodeId: string,
  paperItems: readonly SpecItemInput[],
  descendantsByArea: ReadonlyMap<string, ReadonlySet<string>>,
): SpecValidation {
  const subjectRows = specRows.filter((r) => r.subjectNodeId === subjectNodeId);
  const specTotalMarks = subjectRows.reduce((sum, r) => sum + r.itemCount * r.marksEach, 0);
  const totalMarks = paperItems.reduce((sum, item) => sum + (item.marks ?? 0), 0);
  const problems: string[] = [];

  if (subjectRows.length === 0) {
    problems.push("Define a specification grid for this subject before publishing");
  }

  const seenIds = new Set<string>();
  let duplicates = 0;
  let unpublished = 0;
  let invalidShape = 0;
  for (const item of paperItems) {
    if (seenIds.has(item.itemId)) duplicates++;
    seenIds.add(item.itemId);
    if (!item.published) unpublished++;
    if (!item.questionType || item.marks === null) invalidShape++;
  }
  if (duplicates > 0) problems.push(`Remove ${duplicates} duplicate question(s)`);
  if (unpublished > 0) problems.push(`${unpublished} question(s) are not published yet`);
  if (invalidShape > 0) problems.push(`${invalidShape} item(s) are not complete questions with marks`);

  // Match area-scoped rows before whole-subject rows so area items satisfy area requirements first.
  const orderedIndices = subjectRows
    .map((_, i) => i)
    .sort((a, b) => {
      const ra = subjectRows[a];
      const rb = subjectRows[b];
      return (ra?.areaNodeId ? 0 : 1) - (rb?.areaNodeId ? 0 : 1);
    });

  const used = new Set<number>();
  const rowResults: SpecCheckRow[] = new Array(subjectRows.length);

  for (const rowIndex of orderedIndices) {
    const row = subjectRows[rowIndex];
    if (!row) continue;
    const areaSet = row.areaNodeId ? descendantsByArea.get(row.areaNodeId) : undefined;
    let actual = 0;
    for (let i = 0; i < paperItems.length && actual < row.itemCount; i++) {
      if (used.has(i)) continue;
      const item = paperItems[i];
      if (!item?.published || !item.questionType || item.marks === null) continue;
      if (item.questionType !== row.itemType) continue;
      if (Math.abs(item.marks - row.marksEach) > 1e-9) continue;
      if (row.areaNodeId !== null && (!areaSet || !item.nodeIds.some((nid) => areaSet.has(nid)))) {
        continue;
      }
      used.add(i);
      actual++;
    }
    const ok = actual === row.itemCount;
    rowResults[rowIndex] = {
      areaNodeId: row.areaNodeId,
      itemType: row.itemType,
      marksEach: row.marksEach,
      required: row.itemCount,
      actual,
      ok,
    };
    if (!ok) {
      problems.push(
        `Spec row (${row.itemType}, ${row.marksEach}m) needs ${row.itemCount} question(s), found ${actual}`,
      );
    }
  }

  const extra = paperItems.length - used.size;
  if (subjectRows.length > 0 && extra > 0) {
    problems.push(`${extra} extra question(s) do not match the specification grid`);
  }

  return {
    valid: problems.length === 0,
    totalMarks,
    specTotalMarks,
    problems,
    rows: rowResults,
  };
}

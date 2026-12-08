import { z } from "zod";
import { hasContent, Inline, LocalizedBlocks, LocalizedInlines } from "./blocks.js";

/** Kinds of reusable content items (architecture §2.1). */
export const ItemKind = z.enum(["lesson", "question", "note", "document"]);
export type ItemKind = z.infer<typeof ItemKind>;

/** Question formats mirroring the SEE specification grid (D-017). */
export const QuestionType = z.enum([
  "mcq",
  "numeric",
  "short_exact",
  "written_vsaq",
  "written_saq",
  "written_laq",
]);
export type QuestionType = z.infer<typeof QuestionType>;

/** Written items are self-marked against a step-wise marking scheme. */
export const isSelfMarked = (type: QuestionType): boolean => type.startsWith("written_");

/** Editorial workflow states (product architecture §3). */
export const VersionState = z.enum([
  "draft",
  "in_review",
  "changes_requested",
  "approved",
  "published",
  "archived",
]);
export type VersionState = z.infer<typeof VersionState>;

/** Where an item appears under a syllabus node (reuse without copying, C-05). */
export const PlacementRole = z.enum(["lesson", "practice", "example", "note", "resource"]);
export type PlacementRole = z.infer<typeof PlacementRole>;

export const ReviewDecision = z.enum(["approve", "changes_requested"]);
export type ReviewDecision = z.infer<typeof ReviewDecision>;

export const ContentReportReason = z.enum(["wrong_answer", "unclear", "typo", "broken_media", "other"]);
export type ContentReportReason = z.infer<typeof ContentReportReason>;
export const ContentReportStatus = z.enum(["open", "confirmed", "rejected", "resolved"]);
export type ContentReportStatus = z.infer<typeof ContentReportStatus>;

// ── Version content ────────────────────────────────────────────────────────────

export const McqOption = z.object({
  id: z.string().regex(/^[a-z0-9]{1,8}$/),
  ne: z.array(Inline).max(200).optional(),
  en: z.array(Inline).max(200).optional(),
});
export type McqOption = z.infer<typeof McqOption>;

/**
 * What a document file is (D-076), so learners can tell notes from a model paper at a glance and
 * lists can be grouped the same way everywhere.
 */
export const DocumentType = z.enum([
  "notes",
  "formula_sheet",
  "model_paper",
  "past_paper",
  "solutions",
  "worksheet",
  "syllabus",
  "other",
]);
export type DocumentType = z.infer<typeof DocumentType>;

/** Which language a document is written in; "both" for bilingual papers. */
export const DocumentLanguage = z.enum(["ne", "en", "both"]);
export type DocumentLanguage = z.infer<typeof DocumentLanguage>;

/**
 * The file behind a document item (D-076). `pages` and `bytes` are copied from the uploaded file
 * by the server, never taken from the client, so the size shown before a download is true.
 */
export const DocumentFile = z.object({
  assetId: z.uuid(),
  type: DocumentType,
  language: DocumentLanguage,
  pages: z.number().int().min(1).max(5000),
  bytes: z.number().int().min(1),
});
export type DocumentFile = z.infer<typeof DocumentFile>;

/** What the student sees. MCQ options live here; the answer key never does. */
export const ItemBody = LocalizedBlocks.extend({
  options: z.array(McqOption).max(8).optional(),
  /** Only for documents: the PDF itself. The localized blocks are its short description. */
  document: DocumentFile.optional(),
});
export type ItemBody = z.infer<typeof ItemBody>;

const explanation = LocalizedBlocks.optional();

export const McqAnswer = z.object({
  type: z.literal("mcq"),
  correct: z.string(),
  /** Why each wrong option is wrong (P-04), keyed by option id. */
  whyWrong: z.record(z.string(), LocalizedBlocks).optional(),
  explanation,
});
export const NumericAnswer = z.object({
  type: z.literal("numeric"),
  value: z.number().finite(),
  tolerance: z.number().min(0).default(0),
  unit: z.string().max(32).optional(),
  explanation,
});
export const ShortExactAnswer = z.object({
  type: z.literal("short_exact"),
  /** May be empty while drafting; submission requires at least one (see submitProblems). */
  accepted: z.array(z.string().trim().min(1).max(200)).max(20),
  caseSensitive: z.boolean().default(false),
  explanation,
});
const halfMark = (min: number, max: number) =>
  z
    .number()
    .min(min)
    .max(max)
    .refine((n) => Number.isInteger(n * 2), "must be in 0.5-mark steps");

export const SchemeStep = z.object({ step: LocalizedBlocks, marks: halfMark(0.5, 20) });
export const WrittenAnswer = z.object({
  type: z.enum(["written_vsaq", "written_saq", "written_laq"]),
  modelAnswer: LocalizedBlocks,
  /** Step-wise marking scheme the student self-marks against (P-03). */
  scheme: z.array(SchemeStep).min(1).max(30),
  explanation,
});

/** The hidden answer key, discriminated by question type. */
export const QuestionAnswer = z.discriminatedUnion("type", [
  McqAnswer,
  NumericAnswer,
  ShortExactAnswer,
  WrittenAnswer,
]);
export type QuestionAnswer = z.infer<typeof QuestionAnswer>;

export const ItemMeta = z.object({
  difficulty: z.number().int().min(1).max(5).optional(),
  marks: halfMark(0.5, 50).optional(),
  pastPaperRef: z.string().max(100).optional(),
  tags: z.array(z.string().trim().min(1).max(40)).max(20).optional(),
  /** Short label shown in Studio lists. */
  title: z.string().trim().max(200).optional(),
});
export type ItemMeta = z.infer<typeof ItemMeta>;

/**
 * Lists what stops a version from being submitted for review. Drafts may be incomplete;
 * submission requires a complete item. Shared by API and Studio so both show the same problems.
 */
export function submitProblems(
  kind: ItemKind,
  questionType: QuestionType | null,
  body: ItemBody,
  answer: QuestionAnswer | null,
  meta: ItemMeta,
): string[] {
  const problems: string[] = [];
  if (kind === "document") {
    // A document is its file; a description is welcome but optional.
    if (!body.document) problems.push("Upload the PDF file");
    if (!meta.title?.trim()) problems.push("Add a title");
    return problems;
  }
  if (!hasContent(body)) problems.push("Add content in Nepali or English");
  if (kind !== "question") return problems;

  if (!answer) return [...problems, "Add the answer"];
  if (answer.type !== questionType) problems.push("Answer type does not match the question type");
  if (meta.marks === undefined) problems.push("Set the marks");

  if (answer.type === "mcq") {
    const ids = (body.options ?? []).map((o) => o.id);
    if (ids.length < 2) problems.push("Add at least two options");
    if (new Set(ids).size !== ids.length) problems.push("Option ids must be unique");
    // The published shape only allows these (D-133); anything else would fail when served.
    if (ids.some((id) => !/^[a-z0-9]{1,8}$/.test(id)))
      problems.push("Option ids must be lowercase letters or digits (a, b, c, d)");
    if (!ids.includes(answer.correct)) problems.push("Mark one of the options as correct");
    if (
      (body.options ?? []).some((o) => ![...(o.ne ?? []), ...(o.en ?? [])].some((n) => n.v.trim().length > 0))
    ) {
      problems.push("Every option needs text");
    }
  }
  if (answer.type === "short_exact" && answer.accepted.length === 0)
    problems.push("Add at least one accepted answer");
  if (answer.type.startsWith("written_") && "scheme" in answer) {
    if (!hasContent(answer.modelAnswer)) problems.push("Add the model answer");
    if (answer.scheme.some((s) => !hasContent(s.step))) {
      problems.push("Describe every marking scheme step");
    }
    const total = answer.scheme.reduce((sum, s) => sum + s.marks, 0);
    if (meta.marks !== undefined && Math.abs(total - meta.marks) > 1e-9) {
      problems.push(`Marking scheme adds up to ${total}, but the question is worth ${meta.marks}`);
    }
  }
  return problems;
}

// ── API shapes ─────────────────────────────────────────────────────────────────

export const CreateItem = z
  .object({
    kind: ItemKind,
    questionType: QuestionType.nullable().default(null),
    body: ItemBody.default({}),
    answer: QuestionAnswer.nullable().default(null),
    meta: ItemMeta.default({}),
  })
  .refine((v) => (v.kind === "question") === (v.questionType !== null), {
    message: "questionType is required for questions and must be null otherwise",
    path: ["questionType"],
  });
export type CreateItem = z.infer<typeof CreateItem>;

export const UpdateVersion = z
  .object({ body: ItemBody, answer: QuestionAnswer.nullable(), meta: ItemMeta })
  .partial()
  .refine((v) => Object.keys(v).length > 0, "at least one field is required");
export type UpdateVersion = z.infer<typeof UpdateVersion>;

export const SubmitReview = z.object({
  decision: ReviewDecision,
  checklist: z.record(z.string(), z.boolean()).default({}),
  comment: z.string().trim().max(4000).optional(),
});
export type SubmitReview = z.infer<typeof SubmitReview>;

export const VersionSummary = z.object({
  id: z.uuid(),
  versionNo: z.number().int(),
  state: VersionState,
  authorId: z.uuid(),
  createdAt: z.iso.datetime(),
});
export type VersionSummary = z.infer<typeof VersionSummary>;

export const ItemVersion = VersionSummary.extend({
  itemId: z.uuid(),
  body: ItemBody,
  answer: QuestionAnswer.nullable(),
  meta: ItemMeta,
  submittedAt: z.iso.datetime().nullable(),
  publishedAt: z.iso.datetime().nullable(),
  updatedAt: z.iso.datetime(),
});
export type ItemVersion = z.infer<typeof ItemVersion>;

export const ItemSummary = z.object({
  id: z.uuid(),
  kind: ItemKind,
  questionType: QuestionType.nullable(),
  ownerId: z.uuid(),
  publishedVersionId: z.uuid().nullable(),
  archivedAt: z.iso.datetime().nullable(),
  latest: VersionSummary.extend({ title: z.string().nullable() }),
});
export type ItemSummary = z.infer<typeof ItemSummary>;

export const ItemDetail = z.object({ item: ItemSummary, versions: z.array(VersionSummary) });
export type ItemDetail = z.infer<typeof ItemDetail>;

export const ItemListQuery = z.object({
  kind: ItemKind.optional(),
  state: VersionState.optional(),
  authorId: z.uuid().optional(),
  /** Searches titles and tags (case-insensitive). */
  q: z.string().trim().min(1).max(100).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  cursor: z.string().optional(),
});
export type ItemListQuery = z.infer<typeof ItemListQuery>;

export const ItemList = z.object({ items: z.array(ItemSummary), nextCursor: z.string().nullable() });
export type ItemList = z.infer<typeof ItemList>;

export const Review = z.object({
  id: z.uuid(),
  itemVersionId: z.uuid(),
  reviewerId: z.uuid(),
  decision: ReviewDecision,
  checklist: z.record(z.string(), z.boolean()),
  comment: z.string().nullable(),
  createdAt: z.iso.datetime(),
});
export type Review = z.infer<typeof Review>;

export const CreatePlacement = z.object({
  nodeId: z.uuid(),
  role: PlacementRole,
  position: z.number().int().min(0).optional(),
});
export type CreatePlacement = z.infer<typeof CreatePlacement>;

export const Placement = z.object({
  nodeId: z.uuid(),
  itemId: z.uuid(),
  role: PlacementRole,
  position: z.number().int(),
  /** Where it is, readable in any curriculum: "SEE (2078) › Compulsory Mathematics › Sets". */
  nodeLabel: z.string().optional(),
});
export type Placement = z.infer<typeof Placement>;

export const NodePlacement = Placement.extend({ item: ItemSummary });
export type NodePlacement = z.infer<typeof NodePlacement>;

export { LocalizedInlines };

/** Number of items per latest-version state, for list tabs and the Studio home. */
export const StateCounts = z.record(VersionState, z.number().int());
export const ItemCounts = z.object({
  all: StateCounts,
  mine: StateCounts,
  /** Items waiting for review that the signed-in person may review (not their own). */
  reviewQueue: z.number().int(),
});
export type ItemCounts = z.infer<typeof ItemCounts>;

// ── Mistake reports triage (C-10) ─────────────────────────────────────────────

export const ContentReportQuery = z.object({
  status: ContentReportStatus.optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
});
export type ContentReportQuery = z.infer<typeof ContentReportQuery>;

export const ContentReportDetail = z.object({
  id: z.uuid(),
  itemId: z.uuid(),
  itemVersionId: z.uuid(),
  itemKind: ItemKind,
  itemTitle: z.string().nullable(),
  versionNo: z.number().int(),
  reason: ContentReportReason,
  note: z.string().nullable(),
  status: ContentReportStatus,
  resolvedBy: z.uuid().nullable(),
  resolvedAt: z.iso.datetime().nullable(),
  createdAt: z.iso.datetime(),
});
export type ContentReportDetail = z.infer<typeof ContentReportDetail>;

export const UpdateContentReport = z.object({ status: ContentReportStatus });
export type UpdateContentReport = z.infer<typeof UpdateContentReport>;

export const ContentReportCounts = z.object({
  open: z.number().int(),
  confirmed: z.number().int(),
  rejected: z.number().int(),
  resolved: z.number().int(),
});
export type ContentReportCounts = z.infer<typeof ContentReportCounts>;

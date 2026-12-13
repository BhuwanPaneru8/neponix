import { z } from "zod";
import { NodeKind } from "./academics.js";
import {
  ContentReportReason,
  DocumentLanguage,
  DocumentType,
  ItemBody,
  ItemKind,
  ItemMeta,
  PlacementRole,
  QuestionAnswer,
  QuestionType,
} from "./content.js";

/**
 * Student-facing, read-only content (L-01–L-04). Only published versions of active curricula are
 * served. Practice answer keys are never included here; worked examples include theirs, because
 * the worked solution is the point of an example.
 */

export const CatalogProgram = z.object({
  id: z.uuid(),
  code: z.string(),
  nameNe: z.string(),
  nameEn: z.string(),
  curriculumId: z.uuid(),
  versionLabel: z.string(),
});
export type CatalogProgram = z.infer<typeof CatalogProgram>;

export const Catalog = z.object({ programs: z.array(CatalogProgram) });
export type Catalog = z.infer<typeof Catalog>;

/** How much published material sits under a node (including its descendants). */
export const NodeCounts = z.object({
  lessons: z.number().int(),
  notes: z.number().int(),
  examples: z.number().int(),
  practice: z.number().int(),
  /** Published document files (D-076). */
  resources: z.number().int(),
});
export type NodeCounts = z.infer<typeof NodeCounts>;

const nodeFields = {
  id: z.uuid(),
  kind: NodeKind,
  code: z.string(),
  titleNe: z.string(),
  titleEn: z.string(),
};

export type OutlineNode = {
  id: string;
  kind: NodeKind;
  code: string;
  titleNe: string;
  titleEn: string;
  counts: NodeCounts;
  children: OutlineNode[];
};
export const OutlineNode: z.ZodType<OutlineNode> = z
  .object({
    ...nodeFields,
    counts: NodeCounts,
    get children() {
      return z.array(OutlineNode);
    },
  })
  .meta({ id: "OutlineNode" });

export const Outline = z.object({ program: CatalogProgram, subjects: z.array(OutlineNode) });
export type Outline = z.infer<typeof Outline>;

/**
 * One subject of a class without its chapter tree: what the home page lists (D-154). All classes
 * together weigh a few kilobytes, where their full outlines weigh over a hundred.
 */
export const SubjectSummary = z.object({
  ...nodeFields,
  counts: NodeCounts,
  /** Chapters (or units) directly under the subject. */
  chapters: z.number().int(),
  /** Topics under those chapters, plus any topic placed directly under the subject. */
  topics: z.number().int(),
});
export type SubjectSummary = z.infer<typeof SubjectSummary>;

export const CatalogSubjects = z.object({
  programs: z.array(z.object({ program: CatalogProgram, subjects: z.array(SubjectSummary) })),
});
export type CatalogSubjects = z.infer<typeof CatalogSubjects>;

/** The summary of one subject from its outline node (shared by the API and its tests). */
export function summarizeSubject(subject: OutlineNode): SubjectSummary {
  const { children, ...rest } = subject;
  return {
    ...rest,
    chapters: children.filter((c) => c.kind === "chapter").length,
    topics: children.reduce((n, c) => n + (c.kind === "chapter" ? c.children.length : 1), 0),
  };
}

export const PathNode = z.object(nodeFields);
export type PathNode = z.infer<typeof PathNode>;

export const PublishedItem = z.object({
  itemId: z.uuid(),
  /** Responses and reports always reference the exact version a student saw. */
  versionId: z.uuid(),
  kind: ItemKind,
  questionType: QuestionType.nullable(),
  role: PlacementRole,
  body: ItemBody,
  meta: ItemMeta,
  /** Only for worked examples; null for everything else. */
  answer: QuestionAnswer.nullable(),
  publishedAt: z.iso.datetime(),
});
export type PublishedItem = z.infer<typeof PublishedItem>;

export const NodePage = z.object({
  node: PathNode.extend({ curriculumId: z.uuid(), counts: NodeCounts }),
  /** From the subject down to the node's parent. */
  path: z.array(PathNode),
  children: z.array(PathNode.extend({ counts: NodeCounts })),
  /** Lessons, notes and worked examples placed directly on this node, in teaching order. */
  items: z.array(PublishedItem),
});
export type NodePage = z.infer<typeof NodePage>;

/** "Report a mistake" (H-01). Works without an account; the note must not contain personal data. */
export const CreateContentReport = z.object({
  itemVersionId: z.uuid(),
  reason: ContentReportReason,
  note: z.string().trim().max(1000).optional(),
});
export type CreateContentReport = z.infer<typeof CreateContentReport>;
export const ContentReportCreated = z.object({ id: z.uuid() });

/**
 * One document file's own page (D-083): the file, where it belongs in the syllabus (class, then
 * subject down to its node) and the other files placed on the same node.
 */
export const FilePage = z.object({
  item: PublishedItem,
  program: CatalogProgram,
  /** From the subject down to and including the node the file is placed on. */
  path: z.array(PathNode).min(1),
  related: z.array(PublishedItem),
  /** Pixel size of the first-page preview (D-086), or null when the file has none. */
  preview: z.object({ width: z.number().int(), height: z.number().int() }).nullable(),
});
export type FilePage = z.infer<typeof FilePage>;

/**
 * Every published file under a node (usually a subject), grouped by the chapter it sits in, in
 * syllabus order; files on the node itself come last (D-130: the "PDF notes & papers" tab).
 */
export const NodeFiles = z.object({
  groups: z.array(z.object({ node: PathNode, items: z.array(PublishedItem) })),
});
export type NodeFiles = z.infer<typeof NodeFiles>;

/**
 * Every model paper (with its solutions) in one place, by class and subject (D-133). A paper and
 * its solutions sit next to each other because their titles sort together ("…: Model Paper 1").
 */
export const ModelPapers = z.object({
  programs: z.array(
    z.object({
      program: CatalogProgram,
      subjects: z.array(z.object({ subject: PathNode, items: z.array(PublishedItem) })),
    }),
  ),
});
export type ModelPapers = z.infer<typeof ModelPapers>;

/** File search (D-085): one query, at most `FILE_SEARCH_MAX` results, each small enough for 2G. */
export const FILE_SEARCH_MAX = 20;
export const FileSearchQuery = z.object({ q: z.string().trim().min(1).max(100) });
export type FileSearchQuery = z.infer<typeof FileSearchQuery>;

export const FileHit = z.object({
  itemId: z.uuid(),
  assetId: z.uuid(),
  /** Empty when the file has no title; the app then shows its type. */
  title: z.string(),
  type: DocumentType,
  language: DocumentLanguage,
  pages: z.number().int(),
  bytes: z.number().int(),
  program: CatalogProgram,
  /** From the subject down to the node it sits on. */
  path: z.array(PathNode).min(1),
});
export type FileHit = z.infer<typeof FileHit>;

export const FileSearch = z.object({ results: z.array(FileHit).max(FILE_SEARCH_MAX) });
export type FileSearch = z.infer<typeof FileSearch>;

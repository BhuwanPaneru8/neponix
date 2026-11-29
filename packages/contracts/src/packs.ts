import { z } from "zod";
import type { Block, LocalizedBlocks } from "./blocks.js";
import { NodeCounts, NodePage, PathNode, PublishedItem } from "./learn.js";
import { imageSrc } from "./media-urls.js";
import { PracticeQuestion } from "./practice.js";

/** Practice questions bundled per syllabus node inside an offline chapter pack (L-07, M5). */
export const ChapterPackPracticeSet = z.object({
  nodeId: z.uuid(),
  questions: z.array(PracticeQuestion),
});
export type ChapterPackPracticeSet = z.infer<typeof ChapterPackPracticeSet>;

/**
 * Self-contained offline study bundle for one chapter and all topics beneath it.
 * Stored in IndexedDB on low-end Android phones alongside pre-warmed 480px WebP diagrams.
 */
export const ChapterPack = z.object({
  packVersion: z.literal(1),
  chapterId: z.uuid(),
  generatedAt: z.iso.datetime(),
  chapter: PathNode,
  nodes: z.array(NodePage),
  practiceSets: z.array(ChapterPackPracticeSet),
  mediaUrls: z.array(z.string()),
  itemCount: z.number().int().nonnegative(),
});
export type ChapterPack = z.infer<typeof ChapterPack>;

function collectMediaFromBlocks(blocks: readonly Block[] | undefined, out: Set<string>): void {
  if (!blocks) return;
  for (const block of blocks) {
    if (block.type === "image") {
      out.add(imageSrc(block.assetId, 480));
    } else if (block.type === "callout" || block.type === "workedStep") {
      collectMediaFromBlocks(block.blocks, out);
    }
  }
}

function collectMediaFromLocalized(lb: LocalizedBlocks | undefined, out: Set<string>): void {
  if (!lb) return;
  collectMediaFromBlocks(lb.ne, out);
  collectMediaFromBlocks(lb.en, out);
}

/**
 * Collects unique, deterministic 480px WebP rendition URLs referenced across all localized bodies
 * (including nested callouts, worked steps, worked-example solutions, and practice questions).
 */
export function extractPackMediaUrls(
  nodes: readonly NodePage[],
  practiceSets: readonly { questions: readonly PracticeQuestion[] }[],
): string[] {
  const urls = new Set<string>();
  for (const page of nodes) {
    for (const item of page.items) {
      collectMediaFromLocalized(item.body, urls);
      if (item.answer) {
        collectMediaFromLocalized(item.answer.explanation, urls);
        if (item.answer.type === "mcq" && item.answer.whyWrong) {
          for (const reason of Object.values(item.answer.whyWrong)) {
            collectMediaFromLocalized(reason, urls);
          }
        } else if (
          item.answer.type === "written_vsaq" ||
          item.answer.type === "written_saq" ||
          item.answer.type === "written_laq"
        ) {
          collectMediaFromLocalized(item.answer.modelAnswer, urls);
          for (const s of item.answer.scheme) {
            collectMediaFromLocalized(s.step, urls);
          }
        }
      }
    }
  }
  for (const set of practiceSets) {
    for (const q of set.questions) {
      collectMediaFromLocalized(q.body, urls);
    }
  }
  return Array.from(urls).sort();
}

/** One note or worked example in a chapter, with the topic it belongs to. */
export const ChapterResourceEntry = z.object({ node: PathNode, item: PublishedItem });
export type ChapterResourceEntry = z.infer<typeof ChapterResourceEntry>;

/**
 * Everything a chapter offers in one place (D-075): its topics, all its revision notes (read or
 * printed as one sheet), its worked examples and a summary of its practice. Lesson bodies and
 * practice questions stay out, so the page stays small on a weak connection.
 */
export const ChapterResources = z.object({
  chapter: PathNode.extend({ curriculumId: z.uuid(), counts: NodeCounts }),
  /** From the subject down to the chapter's parent. */
  path: z.array(PathNode),
  /** The topics to study, in syllabus order (the chapter itself when it has no topics). */
  topics: z.array(PathNode.extend({ counts: NodeCounts })),
  notes: z.array(ChapterResourceEntry),
  examples: z.array(ChapterResourceEntry),
  /** Document files (notes, papers, solutions) on the chapter and its topics (D-076). */
  files: z.array(ChapterResourceEntry),
  practice: z.object({
    total: z.number().int().nonnegative(),
    /** Questions marked as asked in a past exam (`meta.pastPaperRef`). */
    pastPaper: z.number().int().nonnegative(),
  }),
});
export type ChapterResources = z.infer<typeof ChapterResources>;

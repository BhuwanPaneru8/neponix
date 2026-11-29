/**
 * Builds a chapter's resources from its offline pack (D-075). Type-only imports keep this free of
 * Zod, so the student app can use it from `@elearning/contracts/chapter-resources` (D-047).
 */
import type { PathNode } from "./learn.js";
import type { ChapterPack, ChapterResourceEntry, ChapterResources } from "./packs.js";

const pathOf = ({ id, kind, code, titleNe, titleEn }: PathNode): PathNode => ({
  id,
  kind,
  code,
  titleNe,
  titleEn,
});

/**
 * Builds a chapter's resources from its pack. The API and the offline fallback both use this,
 * so the chapter page reads the same with or without a connection.
 */
export function chapterResources(pack: ChapterPack): ChapterResources {
  const root = pack.nodes.find((p) => p.node.id === pack.chapterId);
  if (!root) throw new Error("The pack does not contain its own chapter");
  const leaves = pack.nodes.filter((p) => p.node.id !== pack.chapterId && p.children.length === 0);
  const topics = (leaves.length > 0 ? leaves : [root]).map((p) => ({
    ...pathOf(p.node),
    counts: p.node.counts,
  }));
  const notes: ChapterResourceEntry[] = [];
  const examples: ChapterResourceEntry[] = [];
  const files: ChapterResourceEntry[] = [];
  for (const page of pack.nodes) {
    const node = pathOf(page.node);
    for (const item of page.items) {
      if (item.role === "note") notes.push({ node, item });
      else if (item.role === "example") examples.push({ node, item });
      else if (item.role === "resource") files.push({ node, item });
    }
  }
  const questions = pack.practiceSets.flatMap((s) => s.questions);
  return {
    chapter: root.node,
    path: root.path,
    topics,
    notes,
    examples,
    files,
    practice: {
      total: questions.length,
      pastPaper: questions.filter((q) => Boolean(q.meta.pastPaperRef?.trim())).length,
    },
  };
}

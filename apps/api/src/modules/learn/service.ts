import {
  type Catalog,
  type ChapterPack,
  type ChapterPackPracticeSet,
  type ChapterResources,
  type CheckAnswer,
  type CreateContentReport,
  chapterResources,
  extractPackMediaUrls,
  type FilePage,
  type Node,
  type NodeCounts,
  type NodePage,
  type Outline,
  type OutlineNode,
  type PathNode,
  PRACTICE_SET_MAX,
  type PracticeQuestion,
  type PracticeSet,
} from "@elearning/contracts";
import { notFound } from "../../lib/errors.js";
import type { AcademicsService } from "../academics/service.js";
import type { ContentService } from "../content/service.js";

const ZERO: NodeCounts = { lessons: 0, notes: 0, examples: 0, practice: 0, resources: 0 };
const add = (a: NodeCounts, b: NodeCounts): NodeCounts => ({
  lessons: a.lessons + b.lessons,
  notes: a.notes + b.notes,
  examples: a.examples + b.examples,
  practice: a.practice + b.practice,
  resources: a.resources + b.resources,
});
const pathNode = (n: Node): PathNode => ({
  id: n.id,
  kind: n.kind,
  code: n.code,
  titleNe: n.titleNe,
  titleEn: n.titleEn,
});

/**
 * Student-facing learning reads (L-01–L-04). Owns no tables: it combines the academics module
 * (syllabus) and the content module (published items) through their services.
 */
export function createLearnService(academics: AcademicsService, content: ContentService) {
  /** Counts per node including everything beneath it, so a chapter shows its topics' material. */
  async function rolledUpCounts(nodes: Node[]): Promise<Map<string, NodeCounts>> {
    const direct = await content.publishedCounts(nodes.map((n) => n.id));
    const children = new Map<string | null, Node[]>();
    for (const n of nodes) children.set(n.parentId, [...(children.get(n.parentId) ?? []), n]);
    const total = new Map<string, NodeCounts>();
    const visit = (n: Node): NodeCounts => {
      let sum = direct.get(n.id) ?? ZERO;
      for (const child of children.get(n.id) ?? []) sum = add(sum, visit(child));
      total.set(n.id, sum);
      return sum;
    };
    for (const root of children.get(null) ?? []) visit(root);
    return total;
  }

  const byPosition = (a: Node, b: Node) => a.position - b.position;

  /** Deduplicates by itemId and interleaves across topic buckets up to `limit`. */
  function interleaveQuestions(questions: PracticeQuestion[], limit = PRACTICE_SET_MAX): PracticeQuestion[] {
    const seen = new Set<string>();
    const unique = questions.filter((q) => {
      if (seen.has(q.itemId)) return false;
      seen.add(q.itemId);
      return true;
    });
    const buckets: PracticeQuestion[][] = [];
    const byNode = new Map<string, PracticeQuestion[]>();
    for (const q of unique) {
      let list = byNode.get(q.nodeId);
      if (!list) {
        list = [];
        byNode.set(q.nodeId, list);
        buckets.push(list);
      }
      list.push(q);
    }
    const picked: PracticeQuestion[] = [];
    for (let round = 0; picked.length < limit; round++) {
      let added = false;
      for (const bucket of buckets) {
        const item = bucket[round];
        if (item) {
          picked.push(item);
          added = true;
          if (picked.length >= limit) break;
        }
      }
      if (!added) break;
    }
    return picked;
  }

  async function buildNodePage(
    node: Node,
    curriculumId: string,
    nodes: readonly Node[],
    byId: ReadonlyMap<string, Node>,
    counts: ReadonlyMap<string, NodeCounts>,
  ): Promise<NodePage> {
    const path: PathNode[] = [];
    const visited = new Set<string>([node.id]);
    for (
      let p = node.parentId ? byId.get(node.parentId) : undefined;
      p && !visited.has(p.id);
      p = p.parentId ? byId.get(p.parentId) : undefined
    ) {
      visited.add(p.id);
      path.unshift(pathNode(p));
    }
    return {
      node: { ...pathNode(node), curriculumId, counts: counts.get(node.id) ?? ZERO },
      path,
      children: nodes
        .filter((n) => n.parentId === node.id)
        .sort(byPosition)
        .map((n) => ({ ...pathNode(n), counts: counts.get(n.id) ?? ZERO })),
      items: await content.publishedOnNode(node.id),
    };
  }

  /** Loads a chapter subtree with its published items and practice, as one offline pack. */
  async function buildChapterPack(chapterId: string, { refuseSubject = false } = {}): Promise<ChapterPack> {
    const curriculumId = await academics.curriculumOfNode(chapterId);
    if (!curriculumId) throw notFound("Chapter");
    const { nodes } = await academics.activeCurriculumNodes(curriculumId);
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const root = byId.get(chapterId);
    if (!root || (refuseSubject && root.kind === "subject")) throw notFound("Chapter");
    const counts = await rolledUpCounts(nodes);

    const subtree: Node[] = [];
    const seen = new Set<string>();
    const visit = (node: Node) => {
      if (seen.has(node.id)) return;
      seen.add(node.id);
      subtree.push(node);
      for (const child of nodes.filter((n) => n.parentId === node.id).sort(byPosition)) {
        visit(child);
      }
    };
    visit(root);

    const nodePages = await Promise.all(
      subtree.map((n) => buildNodePage(n, curriculumId, nodes, byId, counts)),
    );
    const order = subtree.map((n) => n.id);
    const questions = await content.practiceOnNodes(order);
    const byNode = new Map<string, PracticeQuestion[]>();
    for (const q of questions) {
      const list = byNode.get(q.nodeId) ?? [];
      list.push(q);
      byNode.set(q.nodeId, list);
    }
    const practiceSets: ChapterPackPracticeSet[] = [];
    for (const id of order) {
      const list = byNode.get(id);
      if (list && list.length > 0) practiceSets.push({ nodeId: id, questions: list });
    }

    return {
      packVersion: 1,
      chapterId,
      generatedAt: new Date().toISOString(),
      chapter: pathNode(root),
      nodes: nodePages,
      practiceSets,
      mediaUrls: extractPackMediaUrls(nodePages, practiceSets),
      itemCount: nodePages.reduce((sum, p) => sum + p.items.length, 0),
    };
  }

  return {
    catalog: async (): Promise<Catalog> => ({ programs: await academics.catalog() }),

    outline: async (curriculumId: string): Promise<Outline> => {
      const { program, nodes } = await academics.activeCurriculumNodes(curriculumId);
      const counts = await rolledUpCounts(nodes);
      const build = (parentId: string | null): OutlineNode[] =>
        nodes
          .filter((n) => n.parentId === parentId)
          .sort(byPosition)
          .map((n) => ({ ...pathNode(n), counts: counts.get(n.id) ?? ZERO, children: build(n.id) }));
      return { program, subjects: build(null) };
    },

    nodePage: async (nodeId: string): Promise<NodePage> => {
      const curriculumId = await academics.curriculumOfNode(nodeId);
      if (!curriculumId) throw notFound("Topic");
      const { nodes } = await academics.activeCurriculumNodes(curriculumId);
      const byId = new Map(nodes.map((n) => [n.id, n]));
      const node = byId.get(nodeId);
      if (!node) throw notFound("Topic");
      const counts = await rolledUpCounts(nodes);
      return buildNodePage(node, curriculumId, nodes, byId, counts);
    },

    /** Bundles an entire chapter subtree (lessons, notes, worked examples, practice) for offline storage. */
    chapterPack: (chapterId: string) => buildChapterPack(chapterId),

    /**
     * A chapter's topics, notes, worked examples and practice summary in one response (D-075).
     * Subjects are refused: they would be the whole syllabus, which the outline already covers.
     */
    chapterResources: async (chapterId: string): Promise<ChapterResources> =>
      chapterResources(await buildChapterPack(chapterId, { refuseSubject: true })),

    /**
     * A document's own page (D-083). The first placement in an active curriculum gives its class and
     * place; a file placed only in draft or retired syllabi is "not found", like those syllabi.
     */
    filePage: async (itemId: string): Promise<FilePage> => {
      const found = await content.publishedDocument(itemId);
      if (!found) throw notFound("File");
      for (const nodeId of found.nodeIds) {
        const curriculumId = await academics.curriculumOfNode(nodeId);
        if (!curriculumId) continue;
        let active: Awaited<ReturnType<AcademicsService["activeCurriculumNodes"]>>;
        try {
          active = await academics.activeCurriculumNodes(curriculumId);
        } catch {
          continue;
        }
        const byId = new Map(active.nodes.map((n) => [n.id, n]));
        const path: PathNode[] = [];
        const seen = new Set<string>();
        for (
          let n = byId.get(nodeId);
          n && !seen.has(n.id);
          n = n.parentId ? byId.get(n.parentId) : undefined
        ) {
          seen.add(n.id);
          path.unshift(pathNode(n));
        }
        if (path.length === 0) continue;
        const related = (await content.publishedOnNode(nodeId)).filter(
          (i) => i.kind === "document" && i.itemId !== itemId,
        );
        return { item: found.item, program: active.program, path, related: related.slice(0, 12) };
      }
      throw notFound("File");
    },

    /** Every published file reachable by students, for the sitemap: its id and node (D-083). */
    publicFiles: async (): Promise<{ itemId: string; nodeId: string }[]> => {
      const seen = new Set<string>();
      return (await content.publishedDocumentPlacements()).filter((p) => {
        if (seen.has(p.itemId)) return false;
        seen.add(p.itemId);
        return true;
      });
    },

    report: (input: CreateContentReport) => content.createReport(input, null),

    /**
     * A practice set for a node (P-01): its own questions and those of every topic beneath it, in
     * syllabus order, capped so a session stays short enough to finish on a phone.
     */
    practiceSet: async (nodeId: string): Promise<PracticeSet> => {
      const curriculumId = await academics.curriculumOfNode(nodeId);
      if (!curriculumId) throw notFound("Topic");
      const { nodes } = await academics.activeCurriculumNodes(curriculumId);
      if (!nodes.some((n) => n.id === nodeId)) throw notFound("Topic");
      const order: string[] = [];
      const visit = (id: string) => {
        order.push(id);
        for (const child of nodes.filter((n) => n.parentId === id).sort(byPosition)) visit(child.id);
      };
      visit(nodeId);
      const rank = new Map(order.map((id, i) => [id, i]));
      const questions = await content.practiceOnNodes(order);
      questions.sort((a, b) => (rank.get(a.nodeId) ?? 0) - (rank.get(b.nodeId) ?? 0));
      return { questions: interleaveQuestions(questions) };
    },

    /** Interleaved revision questions across the learner's weak or due topics (P-06, P-07). */
    revisionSet: async (nodeIds: readonly string[]): Promise<PracticeSet> => {
      const curriculumNodes = new Map<string, Set<string> | null>();
      const activeIds: string[] = [];
      for (const id of nodeIds) {
        const curriculumId = await academics.curriculumOfNode(id);
        if (!curriculumId) continue;
        if (!curriculumNodes.has(curriculumId)) {
          try {
            const { nodes } = await academics.activeCurriculumNodes(curriculumId);
            curriculumNodes.set(curriculumId, new Set(nodes.map((n) => n.id)));
          } catch {
            curriculumNodes.set(curriculumId, null);
          }
        }
        if (curriculumNodes.get(curriculumId)?.has(id)) activeIds.push(id);
      }
      if (activeIds.length === 0) return { questions: [] };
      const rank = new Map(activeIds.map((id, i) => [id, i]));
      const questions = await content.practiceOnNodes(activeIds);
      questions.sort((a, b) => (rank.get(a.nodeId) ?? 0) - (rank.get(b.nodeId) ?? 0));
      return { questions: interleaveQuestions(questions) };
    },

    practiceItems: async (itemIds: readonly string[]) => ({
      questions: await content.practiceByItems(itemIds),
    }),

    check: (input: CheckAnswer) => content.checkAnswer(input),
  };
}

export type LearnService = ReturnType<typeof createLearnService>;

import {
  type Catalog,
  type CheckAnswer,
  type CreateContentReport,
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

const ZERO: NodeCounts = { lessons: 0, notes: 0, examples: 0, practice: 0 };
const add = (a: NodeCounts, b: NodeCounts): NodeCounts => ({
  lessons: a.lessons + b.lessons,
  notes: a.notes + b.notes,
  examples: a.examples + b.examples,
  practice: a.practice + b.practice,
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
      const seen = new Set<string>();
      const unique = questions.filter((q) => {
        if (seen.has(q.itemId)) return false;
        seen.add(q.itemId);
        return true;
      });
      if (unique.length <= PRACTICE_SET_MAX) return { questions: unique };
      // Distribute across descendant topics so chapter practice reaches beyond the first topic.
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
      for (let round = 0; picked.length < PRACTICE_SET_MAX; round++) {
        let added = false;
        for (const bucket of buckets) {
          const item = bucket[round];
          if (item) {
            picked.push(item);
            added = true;
            if (picked.length >= PRACTICE_SET_MAX) break;
          }
        }
        if (!added) break;
      }
      return { questions: picked };
    },

    practiceItems: async (itemIds: readonly string[]) => ({
      questions: await content.practiceByItems(itemIds),
    }),

    check: (input: CheckAnswer) => content.checkAnswer(input),
  };
}

export type LearnService = ReturnType<typeof createLearnService>;

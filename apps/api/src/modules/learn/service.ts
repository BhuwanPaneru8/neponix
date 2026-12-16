import {
  type BuildTestRequest,
  type BuildTestResponse,
  type Catalog,
  type CatalogSubjects,
  type ChapterPack,
  type ChapterPackPracticeSet,
  type ChapterResources,
  type CheckAnswer,
  type CreateContentReport,
  CUSTOM_TEST_MAX,
  chapterResources,
  type DocumentType,
  extractPackMediaUrls,
  FILE_SEARCH_MAX,
  type FileHit,
  type FilePage,
  type FileSearch,
  type GeneratePaperRequest,
  type GeneratePaperResponse,
  type LocalizedBlocks,
  type ModelPapers,
  matchScore,
  type Node,
  type NodeCounts,
  type NodeFiles,
  type NodePage,
  type Outline,
  type OutlineNode,
  type PaperPoolRequest,
  type PaperPoolResponse,
  type PaperQuestion,
  type PathNode,
  PRACTICE_SET_MAX,
  type PracticeQuestion,
  type PracticeSet,
  type SmartQuestion,
  type SwapPaperQuestionRequest,
  type SwapPaperQuestionResponse,
  summarizeSubject,
} from "@elearning/contracts";
import { notFound } from "../../lib/errors.js";
import { memoize } from "../../lib/memo.js";
import type { AcademicsService } from "../academics/service.js";
import type { ContentService } from "../content/service.js";
import {
  type PaperCandidate,
  selectPaperQuestions,
  selectSwapCandidate,
  summarizePool,
} from "./paper-selection.js";
import { selectQuestions } from "./selection.js";

const ZERO: NodeCounts = { lessons: 0, notes: 0, examples: 0, practice: 0, resources: 0 };
const add = (a: NodeCounts, b: NodeCounts): NodeCounts => ({
  lessons: a.lessons + b.lessons,
  notes: a.notes + b.notes,
  examples: a.examples + b.examples,
  practice: a.practice + b.practice,
  resources: a.resources + b.resources,
});
/**
 * The words students use for each kind of file, in both languages, so "model question", "old
 * questions" or "समाधान" find files whose titles don't say it (D-085).
 */
const FILE_TYPE_WORDS: Record<DocumentType, string> = {
  notes: "notes note नोट्स नोट",
  formula_sheet: "formula sheet formulae सूत्र पाना",
  model_paper: "model question paper set मोडेल प्रश्नपत्र प्रश्न",
  past_paper: "past exam paper old question board question विगतको प्रश्नपत्र पुरानो प्रश्न",
  solutions: "solutions answers solved समाधान उत्तर",
  worksheet: "worksheet exercise अभ्यास पाना",
  syllabus: "syllabus curriculum specification grid पाठ्यक्रम",
  other: "file फाइल",
};

/** The plain text of a file's description in both languages, for matching only. */
function descriptionText(body: LocalizedBlocks): string {
  const parts: string[] = [];
  for (const blocks of [body.ne, body.en]) {
    for (const b of blocks ?? []) {
      if (b.type === "paragraph") parts.push(b.inlines.map((n) => n.v).join(""));
    }
  }
  return parts.join(" ");
}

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
/** What the learn module needs from stored documents (D-086), supplied by the media module. */
export interface DocumentReadings {
  documentPreview(assetId: string): Promise<{ width: number; height: number } | null>;
  documentTexts(assetIds: readonly string[]): Promise<Map<string, string>>;
}

const NO_READINGS: DocumentReadings = {
  documentPreview: async () => null,
  documentTexts: async () => new Map(),
};

/** How learners answer each question, for calibrating difficulty (D-138); from the sync module. */
export type CrowdStatsProvider = (
  itemIds: readonly string[],
) => Promise<Map<string, { attempts: number; correct: number }>>;
const NO_CROWD: CrowdStatsProvider = async () => new Map();

export function createLearnService(
  academics: AcademicsService,
  content: ContentService,
  documents: DocumentReadings = NO_READINGS,
  crowd: CrowdStatsProvider = NO_CROWD,
) {
  /** Every node under each chosen place (one class at a time), labelled with that place. */
  async function placesUnder(nodeIds: readonly string[]): Promise<Map<string, string>> {
    const curriculumId = nodeIds[0] ? await academics.curriculumOfNode(nodeIds[0]) : null;
    if (!curriculumId) throw notFound("Topic");
    const { nodes } = await academics.activeCurriculumNodes(curriculumId);
    const children = new Map<string, Node[]>();
    for (const n of nodes) if (n.parentId) children.set(n.parentId, [...(children.get(n.parentId) ?? []), n]);
    const known = new Set(nodes.map((n) => n.id));
    const placeOf = new Map<string, string>();
    for (const root of nodeIds) {
      if (!known.has(root)) continue;
      const stack = [root];
      while (stack.length > 0) {
        const id = stack.pop() as string;
        if (!placeOf.has(id)) placeOf.set(id, root);
        stack.push(...(children.get(id) ?? []).map((c) => c.id));
      }
    }
    if (placeOf.size === 0) throw notFound("Topic");
    return placeOf;
  }

  /**
   * Text read from each PDF, by asset. A stored file never changes, so its text never does; only
   * files not seen yet are asked for. "" marks a file without text, so it isn't asked again.
   */
  const textCache = new Map<string, string>();
  async function textsOf(assetIds: string[]): Promise<Map<string, string>> {
    const missing = assetIds.filter((id) => !textCache.has(id));
    if (missing.length > 0) {
      const found = await documents.documentTexts(missing);
      // Bounded: at about 2 KB of text per file, 20,000 files is 40 MB; beyond that, start over.
      if (textCache.size + missing.length > 20_000) textCache.clear();
      for (const id of missing) textCache.set(id, found.get(id) ?? "");
    }
    return textCache;
  }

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

  async function computeOutline(curriculumId: string): Promise<Outline> {
    const { program, nodes } = await academics.activeCurriculumNodes(curriculumId);
    const counts = await rolledUpCounts(nodes);
    const build = (parentId: string | null): OutlineNode[] =>
      nodes
        .filter((n) => n.parentId === parentId)
        .sort(byPosition)
        .map((n) => ({ ...pathNode(n), counts: counts.get(n.id) ?? ZERO, children: build(n.id) }));
    return { program, subjects: build(null) };
  }

  /**
   * The public reads every visitor triggers (home, class pages, model papers, sitemaps) are kept
   * for 60 s in the process (D-159): a load test of 150 visitors put /v1/model-papers at 4.2 s
   * because each request rebuilt it from the database. 60 s is the `max-age` browsers already get.
   */
  const CACHE_MS = 60_000;
  const outline = memoize(CACHE_MS, computeOutline);
  const catalogPrograms = memoize(CACHE_MS, () => academics.catalog(), 1);

  /**
   * Every model paper and its solutions, by class and subject, in catalog and syllabus order
   * (D-133). A file counts when it is a model or past paper, or solutions whose title names a
   * paper; each is listed once, under the subject it is placed in.
   */
  async function computeModelPapers(): Promise<ModelPapers> {
    const docs = await content.publishedDocuments();
    const isPaper = (d: (typeof docs)[number]) => {
      const type = d.body.document?.type;
      return (
        type === "model_paper" ||
        type === "past_paper" ||
        (type === "solutions" &&
          /model (paper|question)|past (paper|question)|प्रश्नपत्र/i.test(d.meta.title ?? ""))
      );
    };
    const papers = docs.filter(isPaper);
    const programs: ModelPapers["programs"] = [];
    const used = new Set<string>();
    for (const program of await catalogPrograms(undefined)) {
      let active: Awaited<ReturnType<AcademicsService["activeCurriculumNodes"]>>;
      try {
        active = await academics.activeCurriculumNodes(program.curriculumId);
      } catch {
        continue;
      }
      const byId = new Map(active.nodes.map((n) => [n.id, n]));
      const subjectOf = (id: string): Node | undefined => {
        let n = byId.get(id);
        while (n?.parentId) n = byId.get(n.parentId);
        return n;
      };
      const bySubject = new Map<string, ModelPapers["programs"][number]["subjects"][number]["items"]>();
      for (const d of papers) {
        if (used.has(d.itemId)) continue;
        const at = d.nodeIds.find((id) => byId.has(id));
        const subject = at ? subjectOf(at) : undefined;
        if (!subject) continue;
        used.add(d.itemId);
        const list = bySubject.get(subject.id) ?? [];
        list.push({
          itemId: d.itemId,
          versionId: d.versionId,
          kind: "document",
          questionType: null,
          role: "resource",
          body: d.body,
          meta: d.meta,
          answer: null,
          publishedAt: d.publishedAt,
        });
        bySubject.set(subject.id, list);
      }
      const subjects = active.nodes
        .filter((n) => n.parentId === null && bySubject.has(n.id))
        .sort(byPosition)
        .map((n) => ({
          subject: pathNode(n),
          items: (bySubject.get(n.id) ?? []).sort((a, b) =>
            (a.meta.title ?? "").localeCompare(b.meta.title ?? "", "en", { numeric: true }),
          ),
        }));
      if (subjects.length > 0) programs.push({ program: active.program, subjects });
    }
    return { programs };
  }
  const modelPapers = memoize(CACHE_MS, computeModelPapers, 1);

  return {
    catalog: async (): Promise<Catalog> => ({ programs: await catalogPrograms(undefined) }),

    catalogSubjects: async (): Promise<CatalogSubjects> => {
      const programs = await catalogPrograms(undefined);
      const outlines = await Promise.all(programs.map((p) => outline(p.curriculumId)));
      return {
        programs: outlines.map((o) => ({ program: o.program, subjects: o.subjects.map(summarizeSubject) })),
      };
    },

    outline: (curriculumId: string): Promise<Outline> => outline(curriculumId),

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
        const assetId = found.item.body.document?.assetId;
        const preview = assetId ? await documents.documentPreview(assetId) : null;
        return { item: found.item, program: active.program, path, related: related.slice(0, 12), preview };
      }
      throw notFound("File");
    },

    /**
     * Every published file under a node, grouped by the node's direct children (a subject's
     * chapters) in syllabus order, then the files on the node itself (D-130). One query for all
     * documents, so a subject's "PDF notes & papers" tab costs one request.
     */
    nodeFiles: async (nodeId: string): Promise<NodeFiles> => {
      const curriculumId = await academics.curriculumOfNode(nodeId);
      if (!curriculumId) throw notFound("Node");
      const { nodes } = await academics.activeCurriculumNodes(curriculumId);
      const byId = new Map(nodes.map((n) => [n.id, n]));
      const root = byId.get(nodeId);
      if (!root) throw notFound("Node");
      const children = new Map<string, Node[]>();
      for (const n of nodes) {
        if (!n.parentId) continue;
        children.set(n.parentId, [...(children.get(n.parentId) ?? []), n]);
      }
      // Each node under the root belongs to the group of its top-level child (or the root itself).
      const groupOf = new Map<string, string>([[root.id, root.id]]);
      const order: Node[] = [];
      for (const top of (children.get(root.id) ?? []).sort(byPosition)) {
        order.push(top);
        const stack = [top];
        while (stack.length > 0) {
          const n = stack.pop() as Node;
          groupOf.set(n.id, top.id);
          stack.push(...(children.get(n.id) ?? []));
        }
      }
      order.push(root);
      const grouped = new Map<string, NodeFiles["groups"][number]["items"]>();
      for (const doc of await content.publishedDocuments()) {
        const at = doc.nodeIds.find((id) => groupOf.has(id));
        if (!at) continue;
        const key = groupOf.get(at) as string;
        const list = grouped.get(key) ?? [];
        list.push({
          itemId: doc.itemId,
          versionId: doc.versionId,
          kind: "document",
          questionType: null,
          role: "resource",
          body: doc.body,
          meta: doc.meta,
          answer: null,
          publishedAt: doc.publishedAt,
        });
        grouped.set(key, list);
      }
      return {
        groups: order.flatMap((n) => {
          const items = grouped.get(n.id);
          return items && items.length > 0 ? [{ node: pathNode(n), items }] : [];
        }),
      };
    },

    /** Every model paper and its solutions (D-133), kept for 60 s (D-159). */
    modelPapers: (): Promise<ModelPapers> => modelPapers(undefined),

    /**
     * "Create your own test" (D-133): questions from the chosen chapters or subjects and everything
     * under them, mixed so each place gets its share, shuffled within each place, at most `count`.
     */
    customTest: async (nodeIds: readonly string[], count: number): Promise<PracticeSet> => {
      const limit = Math.min(count, CUSTOM_TEST_MAX);
      const placeOf = await placesUnder(nodeIds);
      const questions = await content.practiceOnNodes([...placeOf.keys()]);
      const buckets = new Map<string, PracticeQuestion[]>();
      const seen = new Set<string>();
      for (const q of questions) {
        if (seen.has(q.itemId)) continue;
        seen.add(q.itemId);
        const place = placeOf.get(q.nodeId) as string;
        buckets.set(place, [...(buckets.get(place) ?? []), q]);
      }
      for (const list of buckets.values()) {
        for (let i = list.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [list[i], list[j]] = [list[j] as PracticeQuestion, list[i] as PracticeQuestion];
        }
      }
      // Round-robin across the chosen places, so a large chapter does not crowd out a small one.
      const lists = [...buckets.values()];
      const picked: PracticeQuestion[] = [];
      for (let round = 0; picked.length < limit && lists.some((l) => l.length > round); round++) {
        for (const list of lists) {
          const q = list[round];
          if (q && picked.length < limit) picked.push(q);
        }
      }
      return { questions: picked };
    },

    /**
     * A smart test (D-138): the question bank under the chosen places, rated by effective
     * difficulty and chosen for this learner from the history their phone sends. Only the chosen
     * questions' bodies are read, so a bank of thousands stays quick.
     */
    buildTest: async (input: BuildTestRequest): Promise<BuildTestResponse> => {
      const placeOf = await placesUnder(input.nodes);
      const candidates = await content.practiceCandidates([...placeOf.keys()]);
      const stats = await crowd([...new Set(candidates.map((c) => c.itemId))]);
      const { chosen, pool } = selectQuestions({
        candidates,
        history: input.history,
        crowd: stats,
        count: input.count,
        difficulty: input.difficulty,
        focus: input.focus,
        now: Math.floor(Date.now() / 1000),
      });
      if (chosen.length === 0) return { questions: [], pool };
      const bodies = new Map(
        (await content.practiceByItems(chosen.map((c) => c.itemId))).map((q) => [q.itemId, q]),
      );
      const questions: SmartQuestion[] = chosen.flatMap((c) => {
        const q = bodies.get(c.itemId);
        return q ? [{ ...q, nodeId: c.nodeId, difficulty: c.difficulty, reason: c.reason }] : [];
      });
      return { questions, pool };
    },

    /** Every published file reachable by students, for the sitemap: its id and node (D-083). */
    publicFiles: async (): Promise<
      { itemId: string; nodeId: string; title: string | null; publishedAt: Date | null }[]
    > => {
      const seen = new Set<string>();
      return (await content.publishedDocumentPlacements()).filter((p) => {
        if (seen.has(p.itemId)) return false;
        seen.add(p.itemId);
        return true;
      });
    },

    /**
     * Finds published files by title, type, place and description (D-085). Only files in a syllabus
     * students can see; each is shown at its first placement there, like its own page. Ranked by
     * the shared matcher, then by syllabus order, so results are stable.
     */
    searchFiles: async (query: string): Promise<FileSearch> => {
      const programs = await academics.catalog();
      const places = new Map<
        string,
        { program: (typeof programs)[number]; path: PathNode[]; order: number }
      >();
      let order = 0;
      for (const program of programs) {
        const { nodes } = await academics.activeCurriculumNodes(program.curriculumId);
        const byId = new Map(nodes.map((n) => [n.id, n]));
        const children = new Map<string | null, Node[]>();
        for (const n of nodes) children.set(n.parentId, [...(children.get(n.parentId) ?? []), n]);
        const visit = (n: Node, trail: PathNode[]) => {
          const path = [...trail, pathNode(n)];
          places.set(n.id, { program, path, order: order++ });
          for (const child of (children.get(n.id) ?? []).sort(byPosition)) visit(child, path);
        };
        for (const root of (children.get(null) ?? []).sort(byPosition)) {
          if (byId.has(root.id)) visit(root, []);
        }
      }

      const scored: { hit: FileHit; score: number; order: number }[] = [];
      const docs = await content.publishedDocuments();
      const texts = await textsOf(docs.flatMap((d) => (d.body.document ? [d.body.document.assetId] : [])));
      for (const doc of docs) {
        const file = doc.body.document;
        const place = doc.nodeIds.map((id) => places.get(id)).find((p) => p !== undefined);
        if (!file || !place) continue;
        const title = doc.meta.title?.trim() ?? "";
        const score = matchScore(
          query,
          [title],
          [
            FILE_TYPE_WORDS[file.type],
            ...place.path.flatMap((n) => [n.titleNe, n.titleEn]),
            place.program.nameNe,
            place.program.nameEn,
            place.program.code,
            descriptionText(doc.body),
            // What the PDF itself says on its first pages (D-086).
            texts.get(file.assetId) ?? "",
          ],
        );
        if (score === 0) continue;
        scored.push({
          score,
          order: place.order,
          hit: {
            itemId: doc.itemId,
            assetId: file.assetId,
            title,
            type: file.type,
            language: file.language,
            pages: file.pages,
            bytes: file.bytes,
            program: place.program,
            path: place.path,
          },
        });
      }
      scored.sort((a, b) => b.score - a.score || a.order - b.order || a.hit.title.localeCompare(b.hit.title));
      return { results: scored.slice(0, FILE_SEARCH_MAX).map((s) => s.hit) };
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

    /**
     * Resolves all descendant syllabus nodes under `nodeIds` along with chapter & node metadata
     * for the Question Paper Generator (D-163).
     */
    paperPool: async (input: PaperPoolRequest): Promise<PaperPoolResponse> => {
      const curriculumId = input.nodes[0] ? await academics.curriculumOfNode(input.nodes[0]) : null;
      if (!curriculumId) throw notFound("Topic");
      const { nodes } = await academics.activeCurriculumNodes(curriculumId);
      const byId = new Map(nodes.map((n) => [n.id, n]));
      const children = new Map<string, Node[]>();
      for (const n of nodes) {
        if (n.parentId) children.set(n.parentId, [...(children.get(n.parentId) ?? []), n]);
      }

      const subtreeIdsOf = (rootId: string): string[] => {
        if (!byId.has(rootId)) return [];
        const list: string[] = [];
        const visit = (id: string) => {
          list.push(id);
          for (const child of children.get(id) ?? []) visit(child.id);
        };
        visit(rootId);
        return list;
      };

      const allNodeIds = new Set<string>();
      const nodeDescendants = new Map<string, string[]>();
      for (const rootId of input.nodes) {
        const desc = subtreeIdsOf(rootId);
        nodeDescendants.set(rootId, desc);
        for (const id of desc) allNodeIds.add(id);
      }

      const raw = await content.paperCandidates([...allNodeIds]);
      const chapterOf = (nodeId: string): string => {
        let cur = byId.get(nodeId);
        while (cur && cur.kind !== "chapter" && cur.parentId) {
          cur = byId.get(cur.parentId);
        }
        return cur?.id ?? nodeId;
      };

      const candidates: PaperCandidate[] = raw.map((r) => ({
        ...r,
        chapterId: chapterOf(r.nodeId),
      }));

      const summary = summarizePool(candidates);
      const byNodeList = input.nodes.map((nodeId) => {
        const descSet = new Set(nodeDescendants.get(nodeId) ?? []);
        const nodeCands = candidates.filter((c) => descSet.has(c.nodeId));
        const nodeSummary = summarizePool(nodeCands);
        return { nodeId, total: nodeSummary.total, byTier: nodeSummary.byTier };
      });

      return {
        ...summary,
        byNode: byNodeList,
      };
    },

    /** Generates a balanced, blueprint-aligned printable exam paper with answer key (D-163). */
    generatePaper: async (input: GeneratePaperRequest): Promise<GeneratePaperResponse> => {
      const curriculumId = input.nodes[0] ? await academics.curriculumOfNode(input.nodes[0]) : null;
      if (!curriculumId) throw notFound("Topic");
      const { nodes } = await academics.activeCurriculumNodes(curriculumId);
      const byId = new Map(nodes.map((n) => [n.id, n]));
      const children = new Map<string, Node[]>();
      for (const n of nodes) {
        if (n.parentId) children.set(n.parentId, [...(children.get(n.parentId) ?? []), n]);
      }

      const allNodeIds = new Set<string>();
      const visit = (id: string) => {
        if (!byId.has(id) || allNodeIds.has(id)) return;
        allNodeIds.add(id);
        for (const child of children.get(id) ?? []) visit(child.id);
      };
      for (const rootId of input.nodes) visit(rootId);

      const chapterOf = (nodeId: string): Node | undefined => {
        let cur = byId.get(nodeId);
        while (cur && cur.kind !== "chapter" && cur.parentId) {
          cur = byId.get(cur.parentId);
        }
        return cur ?? byId.get(nodeId);
      };

      const raw = await content.paperCandidates([...allNodeIds]);
      const candidates: PaperCandidate[] = raw.map((r) => ({
        ...r,
        chapterId: chapterOf(r.nodeId)?.id ?? r.nodeId,
      }));

      const seed = input.seed ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      const { sections: pickedSections, difficultyBreakdown } = selectPaperQuestions({
        candidates,
        sections: input.sections,
        difficulty: input.difficulty,
        difficultyMix: input.difficultyMix,
        excludeItemIds: input.excludeItemIds,
        seed,
      });

      const chosenItemIds = pickedSections.flatMap((s) => s.chosen.map((c) => c.itemId));
      const fullRows = await content.paperQuestionsByItems(chosenItemIds);
      const fullById = new Map(fullRows.map((r) => [r.itemId, r]));

      const chapterCoverageMap = new Map<
        string,
        { nodeId: string; titleNe: string; titleEn: string; count: number; marks: number }
      >();
      const shortfalls: GeneratePaperResponse["summary"]["shortfalls"] = [];
      let totalQuestions = 0;
      let totalMarks = 0;

      const sections = pickedSections.map((sec) => {
        if (sec.fulfilled < sec.requested) {
          shortfalls.push({
            sectionId: sec.section.id,
            tier: sec.section.tier,
            requested: sec.requested,
            fulfilled: sec.fulfilled,
          });
        }

        const questions: PaperQuestion[] = sec.chosen.flatMap((c) => {
          const full = fullById.get(c.itemId);
          const node = byId.get(c.nodeId);
          const chapter = chapterOf(c.nodeId);
          if (!full || !node) return [];
          const marks = sec.section.marksPerQuestion;
          const chId = chapter?.id ?? node.id;
          const existingCov = chapterCoverageMap.get(chId) ?? {
            nodeId: chId,
            titleNe: chapter?.titleNe ?? node.titleNe,
            titleEn: chapter?.titleEn ?? node.titleEn,
            count: 0,
            marks: 0,
          };
          existingCov.count += 1;
          existingCov.marks += marks;
          chapterCoverageMap.set(chId, existingCov);
          return [
            {
              itemId: full.itemId,
              versionId: full.versionId,
              nodeId: node.id,
              nodeTitleNe: node.titleNe,
              nodeTitleEn: node.titleEn,
              chapterId: chId,
              chapterTitleNe: chapter?.titleNe ?? node.titleNe,
              chapterTitleEn: chapter?.titleEn ?? node.titleEn,
              questionType: full.questionType,
              tier: c.tier,
              difficulty: c.difficulty,
              marks,
              body: full.body,
              meta: full.meta,
              answer: full.answer,
            },
          ];
        });

        const effectiveCount =
          sec.section.attemptCount !== undefined
            ? Math.min(sec.section.attemptCount, questions.length)
            : questions.length;
        const sectionMarks = effectiveCount * sec.section.marksPerQuestion;
        totalQuestions += questions.length;
        totalMarks += sectionMarks;

        return {
          id: sec.section.id,
          title: sec.section.title,
          ...(sec.section.instruction ? { instruction: sec.section.instruction } : {}),
          tier: sec.section.tier,
          marksPerQuestion: sec.section.marksPerQuestion,
          ...(sec.section.attemptCount !== undefined ? { attemptCount: sec.section.attemptCount } : {}),
          sectionMarks,
          questions,
        };
      });

      return {
        seed,
        sections,
        summary: {
          totalQuestions,
          totalMarks,
          difficultyBreakdown,
          chapterCoverage: [...chapterCoverageMap.values()],
          shortfalls,
        },
      };
    },

    /** Swaps a single question in a generated paper for an unused alternative (D-163). */
    swapPaperQuestion: async (input: SwapPaperQuestionRequest): Promise<SwapPaperQuestionResponse> => {
      const curriculumId = input.nodes[0] ? await academics.curriculumOfNode(input.nodes[0]) : null;
      if (!curriculumId) throw notFound("Topic");
      const { nodes } = await academics.activeCurriculumNodes(curriculumId);
      const byId = new Map(nodes.map((n) => [n.id, n]));
      const children = new Map<string, Node[]>();
      for (const n of nodes) {
        if (n.parentId) children.set(n.parentId, [...(children.get(n.parentId) ?? []), n]);
      }

      const allNodeIds = new Set<string>();
      const visit = (id: string) => {
        if (!byId.has(id) || allNodeIds.has(id)) return;
        allNodeIds.add(id);
        for (const child of children.get(id) ?? []) visit(child.id);
      };
      for (const rootId of input.nodes) visit(rootId);

      const chapterOf = (nodeId: string): Node | undefined => {
        let cur = byId.get(nodeId);
        while (cur && cur.kind !== "chapter" && cur.parentId) {
          cur = byId.get(cur.parentId);
        }
        return cur ?? byId.get(nodeId);
      };

      const raw = await content.paperCandidates([...allNodeIds]);
      const candidates: PaperCandidate[] = raw.map((r) => ({
        ...r,
        chapterId: chapterOf(r.nodeId)?.id ?? r.nodeId,
      }));

      const seed = input.seed ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      const { chosen, remainingAlternatives } = selectSwapCandidate({
        candidates,
        tier: input.tier,
        difficulty: input.difficulty,
        excludeItemIds: input.excludeItemIds,
        preferredChapterId: input.preferredChapterId,
        preferredDifficulty: input.preferredDifficulty,
        marksPerQuestion: input.marksPerQuestion,
        seed,
      });

      if (!chosen) return { question: null, remainingAlternatives: 0 };
      const [full] = await content.paperQuestionsByItems([chosen.itemId]);
      const node = byId.get(chosen.nodeId);
      const chapter = chapterOf(chosen.nodeId);
      if (!full || !node) return { question: null, remainingAlternatives: 0 };

      return {
        question: {
          itemId: full.itemId,
          versionId: full.versionId,
          nodeId: node.id,
          nodeTitleNe: node.titleNe,
          nodeTitleEn: node.titleEn,
          chapterId: chapter?.id ?? node.id,
          chapterTitleNe: chapter?.titleNe ?? node.titleNe,
          chapterTitleEn: chapter?.titleEn ?? node.titleEn,
          questionType: full.questionType,
          tier: chosen.tier,
          difficulty: chosen.difficulty,
          marks: input.marksPerQuestion ?? chosen.marksNow,
          body: full.body,
          meta: full.meta,
          answer: full.answer,
        },
        remainingAlternatives,
      };
    },
  };
}

export type LearnService = ReturnType<typeof createLearnService>;

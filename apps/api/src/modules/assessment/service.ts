import {
  answerFits,
  type CreateMockPaper,
  type MockGradedItem,
  type MockPaperDetail,
  type MockPaperSummary,
  markAnswer,
  type Node,
  type PublicMockDetail,
  type PublicMockPaper,
  type ReplaceMockPaperItems,
  type SubmitMockRequest,
  type SubmitMockResult,
  type UpdateMockPaper,
  validateMockAgainstSpec,
} from "@elearning/contracts";
import type { Database, Queryable, Tx } from "../../db/client.js";
import type { AuthUser } from "../../lib/auth.js";
import { badRequest, conflict, notFound } from "../../lib/errors.js";
import type { AcademicsService } from "../academics/service.js";
import type { ContentService } from "../content/service.js";
import { recordAudit } from "../ops/audit.js";
import { type MockPaperRow, assessmentRepo as repo } from "./repo.js";

function buildDescendantsMap(nodes: readonly Node[]): Map<string, Set<string>> {
  const children = new Map<string, string[]>();
  for (const n of nodes) {
    if (!n.parentId) continue;
    const list = children.get(n.parentId);
    if (list) list.push(n.id);
    else children.set(n.parentId, [n.id]);
  }
  const cache = new Map<string, Set<string>>();
  const visit = (id: string, visiting = new Set<string>()): Set<string> => {
    const existing = cache.get(id);
    if (existing) return existing;
    const out = new Set<string>([id]);
    if (visiting.has(id)) return out;
    visiting.add(id);
    for (const childId of children.get(id) ?? []) {
      for (const desc of visit(childId, visiting)) out.add(desc);
    }
    cache.set(id, out);
    return out;
  };
  for (const n of nodes) visit(n.id);
  return cache;
}

/**
 * Assessment module (C-07, P-08): curated mock papers validated against exam specification grids,
 * plus timed student exam delivery where answer keys remain hidden until full paper submission.
 */
export function createAssessmentService(
  db: Database,
  deps: { academics: AcademicsService; content: ContentService },
) {
  const tx = <T>(work: (t: Tx) => Promise<T>): Promise<T> => db.orm.transaction(work);

  async function requirePaper(t: Queryable, id: string): Promise<MockPaperRow> {
    const paper = await repo.getPaper(t, id);
    if (!paper) throw notFound("Mock paper");
    return paper;
  }

  function toSummary(paper: MockPaperRow, examName: string, itemCount: number): MockPaperSummary {
    return {
      id: paper.id,
      examId: paper.examId,
      examName,
      subjectNodeId: paper.subjectNodeId,
      titleNe: paper.titleNe,
      titleEn: paper.titleEn,
      durationMin: paper.durationMin,
      totalMarks: paper.totalMarks,
      itemCount,
      state: paper.state,
      publishedAt: paper.publishedAt ? paper.publishedAt.toISOString() : null,
    };
  }

  async function buildDetail(paper: MockPaperRow): Promise<MockPaperDetail> {
    const [exam, specRows, treeInfo, rawItems] = await Promise.all([
      deps.academics.getExam(paper.examId),
      deps.academics.getSpecGrid(paper.examId),
      deps.academics.curriculumNodesForNode(paper.subjectNodeId),
      repo.listPaperItems(db.orm, paper.id),
    ]);
    const itemSummaries = await deps.content.itemsForMock(rawItems.map((r) => r.itemId));
    const byId = new Map(itemSummaries.map((s) => [s.itemId, s]));
    const items = rawItems.map((r) => {
      const info = byId.get(r.itemId);
      return {
        itemId: r.itemId,
        section: r.section,
        position: r.position,
        title: info?.title ?? null,
        questionType: info?.questionType ?? null,
        marks: info?.marks ?? null,
        published: info?.published ?? false,
        nodeIds: info?.nodeIds ?? [],
      };
    });
    const descendants = treeInfo ? buildDescendantsMap(treeInfo.nodes) : new Map<string, Set<string>>();
    const specCheck = validateMockAgainstSpec(specRows, paper.subjectNodeId, items, descendants);
    return {
      ...toSummary(paper, exam?.name ?? "", items.length),
      items,
      specCheck,
    };
  }

  return {
    // ── Studio endpoints ───────────────────────────────────────────────────────

    listMocks: async (examId?: string): Promise<MockPaperSummary[]> => {
      const papers = await repo.listPapers(db.orm, examId);
      if (papers.length === 0) return [];
      const [examsMap, counts] = await Promise.all([
        deps.academics.examsByIds(Array.from(new Set(papers.map((p) => p.examId)))),
        repo.countItemsByPaper(
          db.orm,
          papers.map((p) => p.id),
        ),
      ]);
      return papers.map((p) => toSummary(p, examsMap.get(p.examId)?.name ?? "", counts.get(p.id) ?? 0));
    },

    getMock: async (id: string): Promise<MockPaperDetail> => buildDetail(await requirePaper(db.orm, id)),

    createMock: async (actor: AuthUser, input: CreateMockPaper): Promise<MockPaperDetail> => {
      const exam = await deps.academics.getExam(input.examId);
      if (!exam) throw notFound("Exam");
      const treeInfo = await deps.academics.curriculumNodesForNode(input.subjectNodeId);
      const subject = treeInfo?.nodes.find((n) => n.id === input.subjectNodeId);
      if (!treeInfo || !subject || treeInfo.programId !== exam.programId || subject.kind !== "subject") {
        throw badRequest("invalid_subject", "subjectNodeId must be a subject of this exam's program");
      }
      const paper = await tx(async (t) => {
        const created = await repo.insertPaper(t, { ...input, createdBy: actor.id });
        await recordAudit(t, {
          actorUserId: actor.id,
          action: "mock.create",
          targetType: "mock_paper",
          targetId: created.id,
        });
        return created;
      });
      return buildDetail(paper);
    },

    updateMock: async (actor: AuthUser, id: string, input: UpdateMockPaper): Promise<MockPaperDetail> => {
      const updated = await tx(async (t) => {
        const paper = await requirePaper(t, id);
        if (paper.state !== "draft") {
          throw conflict("mock_not_draft", "Only draft mock papers can be edited");
        }
        const patch = {
          ...(input.titleNe !== undefined ? { titleNe: input.titleNe } : {}),
          ...(input.titleEn !== undefined ? { titleEn: input.titleEn } : {}),
          ...(input.durationMin !== undefined ? { durationMin: input.durationMin } : {}),
        };
        const saved = await repo.updatePaper(t, id, patch);
        await recordAudit(t, {
          actorUserId: actor.id,
          action: "mock.update",
          targetType: "mock_paper",
          targetId: id,
        });
        return saved;
      });
      return buildDetail(updated);
    },

    replaceItems: async (
      actor: AuthUser,
      id: string,
      input: ReplaceMockPaperItems,
    ): Promise<MockPaperDetail> => {
      const seen = new Set<string>();
      for (const item of input.items) {
        if (seen.has(item.itemId)) {
          throw badRequest("duplicate_item", "A question may appear only once on a mock paper");
        }
        seen.add(item.itemId);
      }
      const summaries = await deps.content.itemsForMock(input.items.map((i) => i.itemId));
      const byId = new Map(summaries.map((s) => [s.itemId, s]));
      for (const item of input.items) {
        const found = byId.get(item.itemId);
        if (found?.kind !== "question") {
          throw badRequest("invalid_item", "Mock papers can include existing questions only");
        }
      }
      const totalMarks = input.items.reduce((sum, item) => sum + (byId.get(item.itemId)?.marks ?? 0), 0);
      const updated = await tx(async (t) => {
        const paper = await requirePaper(t, id);
        if (paper.state !== "draft") {
          throw conflict("mock_not_draft", "Only draft mock papers can be edited");
        }
        await repo.replacePaperItems(t, id, input.items);
        const saved = await repo.updatePaper(t, id, { totalMarks });
        await recordAudit(t, {
          actorUserId: actor.id,
          action: "mock.items.replace",
          targetType: "mock_paper",
          targetId: id,
          metadata: { count: input.items.length, totalMarks },
        });
        return saved;
      });
      return buildDetail(updated);
    },

    publishMock: async (actor: AuthUser, id: string): Promise<MockPaperDetail> => {
      const paper = await requirePaper(db.orm, id);
      if (paper.state !== "draft") {
        throw conflict("mock_not_draft", "Only draft mock papers can be published");
      }
      const detail = await buildDetail(paper);
      if (!detail.specCheck.valid) {
        throw badRequest("spec_mismatch", detail.specCheck.problems.join("; "));
      }
      const published = await tx(async (t) => {
        const locked = await requirePaper(t, id);
        if (locked.state !== "draft") {
          throw conflict("mock_not_draft", "Only draft mock papers can be published");
        }
        const saved = await repo.updatePaper(t, id, {
          state: "published",
          publishedAt: new Date(),
          totalMarks: detail.specCheck.totalMarks,
        });
        await recordAudit(t, {
          actorUserId: actor.id,
          action: "mock.publish",
          targetType: "mock_paper",
          targetId: id,
        });
        return saved;
      });
      return buildDetail(published);
    },

    archiveMock: async (actor: AuthUser, id: string): Promise<MockPaperDetail> => {
      const archived = await tx(async (t) => {
        const paper = await requirePaper(t, id);
        if (paper.state === "archived") return paper;
        const saved = await repo.updatePaper(t, id, { state: "archived" });
        await recordAudit(t, {
          actorUserId: actor.id,
          action: "mock.archive",
          targetType: "mock_paper",
          targetId: id,
        });
        return saved;
      });
      return buildDetail(archived);
    },

    // ── Public student endpoints (answer keys withheld until full submit) ─────

    listPublicMocks: async (subjectNodeId?: string): Promise<PublicMockPaper[]> => {
      const [papers, activeSubjects] = await Promise.all([
        repo.listPublishedPapers(db.orm, subjectNodeId),
        deps.academics.activeSubjectIds(),
      ]);
      const visible = papers.filter((p) => activeSubjects.has(p.subjectNodeId));
      if (visible.length === 0) return [];
      const [examsMap, counts] = await Promise.all([
        deps.academics.examsByIds(Array.from(new Set(visible.map((p) => p.examId)))),
        repo.countItemsByPaper(
          db.orm,
          visible.map((p) => p.id),
        ),
      ]);
      return visible.map((p) => ({
        id: p.id,
        examId: p.examId,
        examName: examsMap.get(p.examId)?.name ?? "",
        subjectNodeId: p.subjectNodeId,
        titleNe: p.titleNe,
        titleEn: p.titleEn,
        durationMin: p.durationMin,
        totalMarks: p.totalMarks,
        questionCount: counts.get(p.id) ?? 0,
      }));
    },

    getPublicMock: async (id: string): Promise<PublicMockDetail> => {
      const [paper, activeSubjects] = await Promise.all([
        repo.getPaper(db.orm, id),
        deps.academics.activeSubjectIds(),
      ]);
      if (paper?.state !== "published" || !activeSubjects.has(paper.subjectNodeId)) {
        throw notFound("Mock paper");
      }
      const [exam, rawItems] = await Promise.all([
        deps.academics.getExam(paper.examId),
        repo.listPaperItems(db.orm, paper.id),
      ]);
      const itemSummaries = await deps.content.itemsForMock(rawItems.map((r) => r.itemId));
      const byId = new Map(itemSummaries.map((s) => [s.itemId, s]));
      const questions = rawItems.flatMap((r) => {
        const info = byId.get(r.itemId);
        if (!info?.publishedVersion || !info.questionType) return [];
        return [
          {
            itemId: info.itemId,
            versionId: info.publishedVersion.versionId,
            questionType: info.questionType,
            body: info.publishedVersion.body,
            meta: info.publishedVersion.meta,
            nodeId: info.nodeIds[0] ?? null,
            section: r.section,
            position: r.position,
          },
        ];
      });
      return {
        id: paper.id,
        examId: paper.examId,
        examName: exam?.name ?? "",
        subjectNodeId: paper.subjectNodeId,
        titleNe: paper.titleNe,
        titleEn: paper.titleEn,
        durationMin: paper.durationMin,
        totalMarks: paper.totalMarks,
        questionCount: questions.length,
        questions,
      };
    },

    submitMock: async (id: string, input: SubmitMockRequest): Promise<SubmitMockResult> => {
      const [paper, activeSubjects] = await Promise.all([
        repo.getPaper(db.orm, id),
        deps.academics.activeSubjectIds(),
      ]);
      if (paper?.state !== "published" || !activeSubjects.has(paper.subjectNodeId)) {
        throw notFound("Mock paper");
      }
      const rawItems = await repo.listPaperItems(db.orm, paper.id);
      const submittedByVersion = new Map(input.answers.map((a) => [a.versionId, a.answer]));
      const [itemSummaries, answerableMap] = await Promise.all([
        deps.content.itemsForMock(rawItems.map((r) => r.itemId)),
        deps.content.gradeAnswerableVersions(input.answers.map((a) => a.versionId)),
      ]);
      const byItemId = new Map(itemSummaries.map((s) => [s.itemId, s]));

      const answerableByItem = new Map<
        string,
        {
          versionId: string;
          itemId: string;
          questionType: NonNullable<(typeof itemSummaries)[number]["questionType"]>;
          answer: NonNullable<NonNullable<(typeof itemSummaries)[number]["publishedVersion"]>["answer"]>;
          marks: number | undefined;
        }
      >();
      for (const [vid, val] of answerableMap) {
        answerableByItem.set(val.itemId, { versionId: vid, ...val });
      }

      let autoScore = 0;
      let autoMax = 0;
      let selfMax = 0;
      const graded: MockGradedItem[] = [];

      for (const r of rawItems) {
        const info = byItemId.get(r.itemId);
        if (!info) continue;
        // Prefer the version the student answered if a correction was published mid-exam.
        const submittedVer = answerableByItem.get(r.itemId);
        const pub = info.publishedVersion;
        const chosen = submittedVer
          ? submittedVer
          : pub?.answer && info.questionType
            ? {
                versionId: pub.versionId,
                itemId: info.itemId,
                questionType: info.questionType,
                answer: pub.answer,
                marks: pub.meta.marks,
              }
            : null;
        if (!chosen) continue;

        const studentAnswer = submittedByVersion.get(chosen.versionId);
        const isWritten = chosen.questionType.startsWith("written_");
        let res: { correct: boolean | null; score: number; maxScore: number };
        if (studentAnswer) {
          if (!answerFits(chosen.questionType, studentAnswer)) {
            throw badRequest(
              "answer_type_mismatch",
              `Question ${r.itemId} needs a ${chosen.questionType} answer`,
            );
          }
          res = markAnswer(chosen.answer, studentAnswer, chosen.marks);
        } else if (isWritten) {
          res = markAnswer(chosen.answer, { type: "written", reveal: true }, chosen.marks);
        } else {
          res = { correct: false, score: 0, maxScore: chosen.marks ?? 1 };
        }

        if (isWritten) {
          selfMax += res.maxScore;
        } else {
          autoScore += res.score;
          autoMax += res.maxScore;
        }

        graded.push({
          itemId: r.itemId,
          versionId: chosen.versionId,
          nodeId: info.nodeIds[0] ?? null,
          section: r.section,
          questionType: chosen.questionType,
          correct: res.correct,
          score: res.score,
          maxScore: res.maxScore,
          answer: chosen.answer,
        });
      }

      return {
        mockPaperId: paper.id,
        totalMarks: autoMax + selfMax,
        autoScore,
        autoMax,
        selfMax,
        items: graded,
      };
    },
  };
}

export type AssessmentService = ReturnType<typeof createAssessmentService>;

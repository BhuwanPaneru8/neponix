import type {
  CatalogProgram,
  CreateCurriculum,
  CreateExam,
  CreateNode,
  CreateProgram,
  Curriculum,
  Exam,
  MoveNode,
  Node,
  NodeKind,
  NodeTree,
  Program,
  ReplaceSpecGrid,
  SpecRow,
  UpdateNode,
} from "@elearning/contracts";
import type { Database, Queryable, Tx } from "../../db/client.js";
import { badRequest, conflict, isUniqueViolation, notFound } from "../../lib/errors.js";
import { recordAudit } from "../ops/audit.js";
import { academicsRepo as repo } from "./repo.js";

const KIND_DEPTH: Record<NodeKind, number> = { subject: 0, unit: 1, chapter: 2, topic: 3 };

/** Builds the nested syllabus tree from a flat, position-ordered node list. */
export function buildTree(flat: Node[]): NodeTree[] {
  const byId = new Map<string, NodeTree>(flat.map((n) => [n.id, { ...n, children: [] }]));
  const roots: NodeTree[] = [];
  for (const node of byId.values()) {
    const parent = node.parentId ? byId.get(node.parentId) : undefined;
    (parent ? parent.children : roots).push(node);
  }
  const sort = (list: NodeTree[]) => {
    list.sort((a, b) => a.position - b.position);
    for (const n of list) sort(n.children);
  };
  sort(roots);
  return roots;
}

/** Root nodes must be subjects; a child must sit deeper than its parent (levels may be skipped). */
export function assertKindAllowed(kind: NodeKind, parentKind: NodeKind | null): void {
  if (parentKind === null) {
    if (kind !== "subject") throw badRequest("invalid_hierarchy", "Top-level nodes must be subjects");
    return;
  }
  if (KIND_DEPTH[kind] <= KIND_DEPTH[parentKind]) {
    throw badRequest("invalid_hierarchy", `A ${kind} cannot be placed under a ${parentKind}`);
  }
}

async function unique<T>(work: Promise<T>, code: string, message: string): Promise<T> {
  try {
    return await work;
  } catch (error) {
    if (isUniqueViolation(error)) throw conflict(code, message);
    throw error;
  }
}

/** Academics module: programs, curriculum versions, the syllabus tree and exam definitions (C-01, D-007). */
export function createAcademicsService(
  db: Database,
  deps?: { hasPlacementsInNodes?: (nodeIds: readonly string[]) => Promise<boolean> },
) {
  // Every operation runs in one transaction, so its reads, writes and audit entry commit together.
  const tx = <T>(work: (t: Tx) => Promise<T>): Promise<T> => db.orm.transaction(work);

  async function requireCurriculum(t: Queryable, id: string) {
    const curriculum = await repo.getCurriculum(t, id);
    if (!curriculum) throw notFound("Curriculum");
    return curriculum;
  }

  async function requireNode(t: Queryable, id: string) {
    const node = await repo.getNode(t, id);
    if (!node) throw notFound("Node");
    return node;
  }

  return {
    listPrograms: (): Promise<Program[]> => repo.listPrograms(db.orm),

    createProgram: (actorId: string, input: CreateProgram): Promise<Program> =>
      unique(
        tx(async (t) => {
          const program = await repo.insertProgram(t, input);
          await recordAudit(t, {
            actorUserId: actorId,
            action: "program.create",
            targetType: "program",
            targetId: program.id,
          });
          return program;
        }),
        "program_code_taken",
        "A program with this code already exists",
      ),

    listCurricula: async (programId: string): Promise<Curriculum[]> => {
      if (!(await repo.programExists(db.orm, programId))) throw notFound("Program");
      return repo.listCurricula(db.orm, programId);
    },

    createCurriculum: (actorId: string, programId: string, input: CreateCurriculum): Promise<Curriculum> =>
      unique(
        tx(async (t) => {
          if (!(await repo.programExists(t, programId))) throw notFound("Program");
          const curriculum = await repo.insertCurriculum(t, programId, input.versionLabel);
          await recordAudit(t, {
            actorUserId: actorId,
            action: "curriculum.create",
            targetType: "curriculum",
            targetId: curriculum.id,
          });
          return curriculum;
        }),
        "curriculum_version_taken",
        "This program already has a curriculum with that version label",
      ),

    /** Makes a curriculum the program's active one and retires the previous active version. */
    activateCurriculum: (actorId: string, id: string): Promise<Curriculum> =>
      tx(async (t) => {
        const curriculum = await requireCurriculum(t, id);
        await repo.lockProgram(t, curriculum.programId);
        const fresh = await requireCurriculum(t, id);
        if (fresh.status === "retired")
          throw conflict("curriculum_retired", "A retired curriculum cannot be reactivated");
        if (fresh.status !== "active") {
          await repo.retireActive(t, fresh.programId);
          await repo.setCurriculumStatus(t, id, "active");
          await recordAudit(t, {
            actorUserId: actorId,
            action: "curriculum.activate",
            targetType: "curriculum",
            targetId: id,
          });
        }
        return { ...fresh, status: "active" };
      }),

    getTree: async (curriculumId: string): Promise<NodeTree[]> => {
      await requireCurriculum(db.orm, curriculumId);
      return buildTree(await repo.listNodes(db.orm, curriculumId));
    },

    /** Student catalog: programs that have an active curriculum. */
    catalog: (): Promise<CatalogProgram[]> => repo.activeCatalog(db.orm),

    /**
     * The program and every node of an **active** curriculum, for student-facing pages. Draft and
     * retired curricula are invisible to students, so they get "not found".
     */
    activeCurriculumNodes: async (
      curriculumId: string,
    ): Promise<{ program: CatalogProgram; nodes: Node[] }> => {
      const program = (await repo.activeCatalog(db.orm)).find((p) => p.curriculumId === curriculumId);
      if (!program) throw notFound("Curriculum");
      return { program, nodes: await repo.listNodes(db.orm, curriculumId) };
    },

    /** The curriculum a node belongs to (or undefined). */
    curriculumOfNode: async (nodeId: string): Promise<string | undefined> =>
      (await repo.getNode(db.orm, nodeId))?.curriculumId,

    /** Maps node codes to node ids within one curriculum (used by bulk import). Unknown codes are absent. */
    resolveNodeCodes: async (
      curriculumId: string,
      codes: readonly string[],
    ): Promise<Map<string, string>> => {
      await requireCurriculum(db.orm, curriculumId);
      const wanted = new Set(codes);
      const nodes = await repo.listNodes(db.orm, curriculumId);
      return new Map(nodes.filter((n) => wanted.has(n.code)).map((n) => [n.code, n.id]));
    },

    createNode: (actorId: string, curriculumId: string, input: CreateNode): Promise<Node> =>
      unique(
        tx(async (t) => {
          await requireCurriculum(t, curriculumId);
          await repo.lockCurriculum(t, curriculumId);
          let parentKind: NodeKind | null = null;
          if (input.parentId) {
            const parent = await repo.getNode(t, input.parentId);
            if (!parent || parent.curriculumId !== curriculumId) {
              throw badRequest("invalid_parent", "Parent node does not belong to this curriculum");
            }
            await repo.lockNode(t, parent.id);
            parentKind = parent.kind;
          }
          assertKindAllowed(input.kind, parentKind);
          const position = await repo.nextPosition(t, curriculumId, input.parentId);
          const node = await repo.insertNode(t, { ...input, curriculumId, position });
          await recordAudit(t, {
            actorUserId: actorId,
            action: "node.create",
            targetType: "node",
            targetId: node.id,
          });
          return node;
        }),
        "node_code_taken",
        "Another node in this curriculum already uses this code",
      ),

    updateNode: (actorId: string, id: string, input: UpdateNode): Promise<Node> =>
      unique(
        tx(async (t) => {
          await requireNode(t, id);
          const node = await repo.updateNode(t, id, input);
          await recordAudit(t, {
            actorUserId: actorId,
            action: "node.update",
            targetType: "node",
            targetId: id,
            metadata: { fields: Object.keys(input) },
          });
          return node;
        }),
        "node_code_taken",
        "Another node in this curriculum already uses this code",
      ),

    /** Moves a node under a new parent (or reorders it) and renumbers the affected sibling lists. */
    moveNode: (actorId: string, id: string, input: MoveNode): Promise<Node> =>
      tx(async (t) => {
        const initial = await requireNode(t, id);
        await repo.lockCurriculum(t, initial.curriculumId);
        const node = await requireNode(t, id);
        let parentKind: NodeKind | null = null;
        if (input.parentId) {
          const parent = await repo.getNode(t, input.parentId);
          if (!parent || parent.curriculumId !== node.curriculumId) {
            throw badRequest("invalid_parent", "Parent node does not belong to this curriculum");
          }
          if (await repo.isSelfOrDescendant(t, id, parent.id)) {
            throw badRequest("invalid_move", "A node cannot be moved inside itself");
          }
          parentKind = parent.kind;
        }
        assertKindAllowed(node.kind, parentKind);

        const oldSiblings = (await repo.siblingIds(t, node.curriculumId, node.parentId)).filter(
          (s) => s !== id,
        );
        const newSiblings =
          node.parentId === input.parentId
            ? oldSiblings
            : (await repo.siblingIds(t, node.curriculumId, input.parentId)).filter((s) => s !== id);
        const position = Math.min(input.position, newSiblings.length);
        newSiblings.splice(position, 0, id);

        await repo.setParentAndPosition(t, id, input.parentId, position);
        for (const [index, siblingId] of newSiblings.entries()) {
          if (siblingId !== id) await repo.setParentAndPosition(t, siblingId, input.parentId, index);
        }
        if (node.parentId !== input.parentId) {
          for (const [index, siblingId] of oldSiblings.entries()) {
            await repo.setParentAndPosition(t, siblingId, node.parentId, index);
          }
        }
        await recordAudit(t, {
          actorUserId: actorId,
          action: "node.move",
          targetType: "node",
          targetId: id,
          metadata: { from: node.parentId, to: input.parentId, position },
        });
        return requireNode(t, id);
      }),

    /** Deletes a node and its subtree, refusing when content or exam specs depend on it. */
    deleteNode: (actorId: string, id: string): Promise<void> =>
      tx(async (t) => {
        const initial = await requireNode(t, id);
        await repo.lockCurriculum(t, initial.curriculumId);
        const node = await requireNode(t, id);
        const subtree = await repo.subtreeIds(t, id);
        const [hasSpecs, hasPlacements] = await Promise.all([
          repo.hasSpecRowsInNodes(t, subtree),
          deps?.hasPlacementsInNodes ? deps.hasPlacementsInNodes(subtree) : Promise.resolve(false),
        ]);
        if (hasSpecs || hasPlacements) {
          throw conflict("node_in_use", "This node (or a node under it) has content or exam rows attached");
        }
        await repo.deleteNode(t, id);
        await recordAudit(t, {
          actorUserId: actorId,
          action: "node.delete",
          targetType: "node",
          targetId: id,
          metadata: { code: node.code, curriculumId: node.curriculumId },
        });
      }),

    listExams: async (programId: string): Promise<Exam[]> => {
      if (!(await repo.programExists(db.orm, programId))) throw notFound("Program");
      return repo.listExams(db.orm, programId);
    },

    createExam: (actorId: string, programId: string, input: CreateExam): Promise<Exam> =>
      tx(async (t) => {
        if (!(await repo.programExists(t, programId))) throw notFound("Program");
        if (input.validTo !== null && input.validTo < input.validFrom) {
          throw badRequest("invalid_dates", "validTo must not be before validFrom");
        }
        const exam = await repo.insertExam(t, { ...input, programId });
        await recordAudit(t, {
          actorUserId: actorId,
          action: "exam.create",
          targetType: "exam",
          targetId: exam.id,
        });
        return exam;
      }),

    getExam: (examId: string): Promise<Exam | undefined> => repo.getExam(db.orm, examId),

    examsByIds: async (examIds: readonly string[]): Promise<Map<string, Exam>> => {
      const list = await repo.listExamsByIds(db.orm, examIds);
      return new Map(list.map((e) => [e.id, e]));
    },

    activeSubjectIds: (): Promise<Set<string>> => repo.activeSubjectIds(db.orm),

    curriculumNodesForNode: async (
      nodeId: string,
    ): Promise<{ curriculumId: string; programId: string; active: boolean; nodes: Node[] } | undefined> => {
      const node = await repo.getNode(db.orm, nodeId);
      if (!node) return undefined;
      const curriculum = await repo.getCurriculum(db.orm, node.curriculumId);
      if (!curriculum) return undefined;
      const nodes = await repo.listNodes(db.orm, curriculum.id);
      return {
        curriculumId: curriculum.id,
        programId: curriculum.programId,
        active: curriculum.status === "active",
        nodes,
      };
    },

    /**
     * Readable labels for nodes in any curriculum, "SEE (2078) › Compulsory Mathematics › Sets",
     * so Studio can say where an item is placed without loading every syllabus.
     */
    describeNodes: async (ids: readonly string[]): Promise<Map<string, string>> => {
      const labels = new Map<string, string>();
      const programs = new Map((await repo.listPrograms(db.orm)).map((p) => [p.id, p]));
      for (const id of new Set(ids)) {
        if (labels.has(id)) continue;
        const node = await repo.getNode(db.orm, id);
        if (!node) continue;
        const curriculum = await repo.getCurriculum(db.orm, node.curriculumId);
        if (!curriculum) continue;
        const nodes = await repo.listNodes(db.orm, curriculum.id);
        const byId = new Map(nodes.map((n) => [n.id, n]));
        const program = programs.get(curriculum.programId);
        const prefix = `${program?.nameEn ?? "Program"} (${curriculum.versionLabel})`;
        // Label every requested node of this curriculum at once.
        for (const target of ids) {
          const start = byId.get(target);
          if (!start || labels.has(target)) continue;
          const titles: string[] = [];
          const seen = new Set<string>();
          for (
            let n: Node | undefined = start;
            n && !seen.has(n.id);
            n = n.parentId ? byId.get(n.parentId) : undefined
          ) {
            seen.add(n.id);
            titles.unshift(n.titleEn || n.titleNe);
          }
          labels.set(target, [prefix, ...titles].join(" › "));
        }
      }
      return labels;
    },

    getSpecGrid: async (examId: string): Promise<SpecRow[]> => {
      if (!(await repo.getExam(db.orm, examId))) throw notFound("Exam");
      return repo.listSpecRows(db.orm, examId);
    },

    /** Replaces an exam's specification grid; every referenced node must belong to the exam's program. */
    replaceSpecGrid: (actorId: string, examId: string, input: ReplaceSpecGrid): Promise<SpecRow[]> =>
      tx(async (t) => {
        await repo.lockExam(t, examId);
        const exam = await repo.getExam(t, examId);
        if (!exam) throw notFound("Exam");
        const ids = [...new Set(input.rows.flatMap((r) => [r.subjectNodeId, r.areaNodeId ?? []].flat()))];
        const found = await repo.programsOfNodes(t, ids);
        for (const row of input.rows) {
          const subject = found.get(row.subjectNodeId);
          if (!subject || subject.programId !== exam.programId || subject.kind !== "subject") {
            throw badRequest("invalid_spec_row", "subjectNodeId must be a subject of this exam's program");
          }
          if (row.areaNodeId) {
            const area = found.get(row.areaNodeId);
            if (!area || area.programId !== exam.programId) {
              throw badRequest("invalid_spec_row", "areaNodeId must belong to this exam's program");
            }
          }
        }
        await repo.replaceSpecRows(t, examId, input.rows);
        await recordAudit(t, {
          actorUserId: actorId,
          action: "exam.spec_grid.replace",
          targetType: "exam",
          targetId: examId,
          metadata: { rows: input.rows.length },
        });
        return repo.listSpecRows(t, examId);
      }),
  };
}

export type AcademicsService = ReturnType<typeof createAcademicsService>;

import type { Curriculum, Exam, Node, Program, SpecRow, UpdateNode } from "@elearning/contracts";
import { and, asc, eq, inArray, isNull, max, or, sql } from "drizzle-orm";
import type { Queryable, Tx } from "../../db/client.js";
import { curricula, examSpecRows, exams, nodes, programs } from "../../db/schema/index.js";
import { firstOrThrow } from "../../lib/db.js";

// Data access for the academics module. Only this module reads or writes these tables.

const nodeColumns = {
  id: nodes.id,
  curriculumId: nodes.curriculumId,
  parentId: nodes.parentId,
  kind: nodes.kind,
  code: nodes.code,
  titleNe: nodes.titleNe,
  titleEn: nodes.titleEn,
  position: nodes.position,
};

export const academicsRepo = {
  /** Programs with their active curriculum, for the student catalog. */
  activeCatalog: (tx: Queryable) =>
    tx
      .select({
        id: programs.id,
        code: programs.code,
        nameNe: programs.nameNe,
        nameEn: programs.nameEn,
        curriculumId: curricula.id,
        versionLabel: curricula.versionLabel,
      })
      .from(programs)
      .innerJoin(curricula, and(eq(curricula.programId, programs.id), eq(curricula.status, "active")))
      // The order admins set programs up in (SEE first for the launch), then code (D-067).
      .orderBy(asc(programs.createdAt), asc(programs.code)),

  listPrograms: (tx: Queryable): Promise<Program[]> =>
    tx
      .select({ id: programs.id, code: programs.code, nameNe: programs.nameNe, nameEn: programs.nameEn })
      .from(programs)
      .orderBy(asc(programs.code)),

  async insertProgram(tx: Tx, values: Omit<Program, "id">): Promise<Program> {
    return firstOrThrow(
      await tx.insert(programs).values(values).returning({
        id: programs.id,
        code: programs.code,
        nameNe: programs.nameNe,
        nameEn: programs.nameEn,
      }),
    );
  },

  async programExists(tx: Queryable, id: string): Promise<boolean> {
    const rows = await tx.select({ id: programs.id }).from(programs).where(eq(programs.id, id)).limit(1);
    return rows.length > 0;
  },

  listCurricula: (tx: Queryable, programId: string): Promise<Curriculum[]> =>
    tx
      .select({
        id: curricula.id,
        programId: curricula.programId,
        versionLabel: curricula.versionLabel,
        status: curricula.status,
      })
      .from(curricula)
      .where(eq(curricula.programId, programId))
      .orderBy(asc(curricula.createdAt)),

  async getCurriculum(tx: Queryable, id: string): Promise<Curriculum | undefined> {
    const [row] = await tx
      .select({
        id: curricula.id,
        programId: curricula.programId,
        versionLabel: curricula.versionLabel,
        status: curricula.status,
      })
      .from(curricula)
      .where(eq(curricula.id, id));
    return row;
  },

  async insertCurriculum(tx: Tx, programId: string, versionLabel: string): Promise<Curriculum> {
    return firstOrThrow(
      await tx.insert(curricula).values({ programId, versionLabel }).returning({
        id: curricula.id,
        programId: curricula.programId,
        versionLabel: curricula.versionLabel,
        status: curricula.status,
      }),
    );
  },

  async setCurriculumStatus(tx: Tx, id: string, status: Curriculum["status"]): Promise<void> {
    await tx.update(curricula).set({ status }).where(eq(curricula.id, id));
  },

  async retireActive(tx: Tx, programId: string): Promise<void> {
    await tx
      .update(curricula)
      .set({ status: "retired" })
      .where(and(eq(curricula.programId, programId), eq(curricula.status, "active")));
  },

  listNodes: (tx: Queryable, curriculumId: string): Promise<Node[]> =>
    tx
      .select(nodeColumns)
      .from(nodes)
      .where(eq(nodes.curriculumId, curriculumId))
      .orderBy(asc(nodes.position)),

  async getNode(tx: Queryable, id: string): Promise<Node | undefined> {
    const [row] = await tx.select(nodeColumns).from(nodes).where(eq(nodes.id, id));
    return row;
  },

  /** Locks a node row so concurrent moves and reorders of its siblings are serialised. */
  async lockNode(tx: Tx, id: string): Promise<void> {
    await tx.execute(sql`select id from nodes where id = ${id} for update`);
  },

  async lockProgram(tx: Tx, id: string): Promise<void> {
    await tx.execute(sql`select id from programs where id = ${id} for update`);
  },

  async lockCurriculum(tx: Tx, id: string): Promise<void> {
    await tx.execute(sql`select id from curricula where id = ${id} for update`);
  },

  async lockExam(tx: Tx, id: string): Promise<void> {
    await tx.execute(sql`select id from exams where id = ${id} for update`);
  },

  async nextPosition(tx: Tx, curriculumId: string, parentId: string | null): Promise<number> {
    const [row] = await tx
      .select({ value: max(nodes.position) })
      .from(nodes)
      .where(
        and(
          eq(nodes.curriculumId, curriculumId),
          parentId === null ? isNull(nodes.parentId) : eq(nodes.parentId, parentId),
        ),
      );
    return row?.value === null || row?.value === undefined ? 0 : row.value + 1;
  },

  async insertNode(tx: Tx, values: Omit<Node, "id">): Promise<Node> {
    return firstOrThrow(await tx.insert(nodes).values(values).returning(nodeColumns));
  },

  async updateNode(tx: Tx, id: string, values: UpdateNode): Promise<Node> {
    return firstOrThrow(await tx.update(nodes).set(values).where(eq(nodes.id, id)).returning(nodeColumns));
  },

  siblingIds: async (tx: Tx, curriculumId: string, parentId: string | null): Promise<string[]> => {
    const rows = await tx
      .select({ id: nodes.id })
      .from(nodes)
      .where(
        and(
          eq(nodes.curriculumId, curriculumId),
          parentId === null ? isNull(nodes.parentId) : eq(nodes.parentId, parentId),
        ),
      )
      .orderBy(asc(nodes.position), asc(nodes.createdAt));
    return rows.map((r) => r.id);
  },

  async setParentAndPosition(tx: Tx, id: string, parentId: string | null, position: number): Promise<void> {
    await tx.update(nodes).set({ parentId, position }).where(eq(nodes.id, id));
  },

  /** True when `candidateId` is `nodeId` itself or one of its descendants. */
  async isSelfOrDescendant(tx: Tx, nodeId: string, candidateId: string): Promise<boolean> {
    const rows = await tx.execute<{ found: boolean }>(sql`
      with recursive sub as (
        select id from nodes where id = ${nodeId}
        union all
        select n.id from nodes n join sub on n.parent_id = sub.id
      )
      select exists(select 1 from sub where id = ${candidateId}) as found`);
    return Boolean(rows[0]?.found);
  },

  /** Returns `nodeId` and all of its descendants inside the curriculum tree. */
  async subtreeIds(tx: Queryable, nodeId: string): Promise<string[]> {
    const rows = await tx.execute<{ id: string }>(sql`
      with recursive sub as (
        select id from nodes where id = ${nodeId}
        union all
        select n.id from nodes n join sub on n.parent_id = sub.id
      )
      select id from sub`);
    return rows.map((r) => r.id);
  },

  /** True when any exam spec row references one of the given nodes. */
  async hasSpecRowsInNodes(tx: Queryable, nodeIds: readonly string[]): Promise<boolean> {
    if (nodeIds.length === 0) return false;
    const rows = await tx
      .select({ id: examSpecRows.id })
      .from(examSpecRows)
      .where(
        or(inArray(examSpecRows.subjectNodeId, [...nodeIds]), inArray(examSpecRows.areaNodeId, [...nodeIds])),
      )
      .limit(1);
    return rows.length > 0;
  },

  async deleteNode(tx: Tx, id: string): Promise<void> {
    await tx.delete(nodes).where(eq(nodes.id, id));
  },

  listExams: (tx: Queryable, programId: string): Promise<Exam[]> =>
    tx
      .select({
        id: exams.id,
        programId: exams.programId,
        body: exams.body,
        name: exams.name,
        validFrom: exams.validFrom,
        validTo: exams.validTo,
      })
      .from(exams)
      .where(eq(exams.programId, programId))
      .orderBy(asc(exams.validFrom)),

  async getExam(tx: Queryable, id: string): Promise<Exam | undefined> {
    const [row] = await tx
      .select({
        id: exams.id,
        programId: exams.programId,
        body: exams.body,
        name: exams.name,
        validFrom: exams.validFrom,
        validTo: exams.validTo,
      })
      .from(exams)
      .where(eq(exams.id, id));
    return row;
  },

  async insertExam(tx: Tx, values: Omit<Exam, "id">): Promise<Exam> {
    return firstOrThrow(
      await tx.insert(exams).values(values).returning({
        id: exams.id,
        programId: exams.programId,
        body: exams.body,
        name: exams.name,
        validFrom: exams.validFrom,
        validTo: exams.validTo,
      }),
    );
  },

  listSpecRows: (tx: Queryable, examId: string): Promise<SpecRow[]> =>
    tx
      .select({
        subjectNodeId: examSpecRows.subjectNodeId,
        areaNodeId: examSpecRows.areaNodeId,
        itemType: examSpecRows.itemType,
        itemCount: examSpecRows.itemCount,
        marksEach: examSpecRows.marksEach,
      })
      .from(examSpecRows)
      .where(eq(examSpecRows.examId, examId))
      .orderBy(asc(examSpecRows.position)),

  async replaceSpecRows(tx: Tx, examId: string, rows: SpecRow[]): Promise<void> {
    await tx.delete(examSpecRows).where(eq(examSpecRows.examId, examId));
    if (rows.length > 0) {
      await tx.insert(examSpecRows).values(rows.map((r, position) => ({ ...r, examId, position })));
    }
  },

  /** Returns the program id of each node's curriculum, keyed by node id. */
  async programsOfNodes(
    tx: Tx,
    nodeIds: string[],
  ): Promise<Map<string, { programId: string; kind: Node["kind"] }>> {
    if (nodeIds.length === 0) return new Map();
    const rows = await tx
      .select({ id: nodes.id, programId: curricula.programId, kind: nodes.kind })
      .from(nodes)
      .innerJoin(curricula, eq(nodes.curriculumId, curricula.id))
      .where(sql`${nodes.id} in ${nodeIds}`);
    return new Map(rows.map((r) => [r.id, { programId: r.programId, kind: r.kind }]));
  },

  async listExamsByIds(tx: Queryable, ids: readonly string[]): Promise<Exam[]> {
    if (ids.length === 0) return [];
    return tx
      .select({
        id: exams.id,
        programId: exams.programId,
        body: exams.body,
        name: exams.name,
        validFrom: exams.validFrom,
        validTo: exams.validTo,
      })
      .from(exams)
      .where(inArray(exams.id, [...ids]));
  },

  async activeSubjectIds(tx: Queryable): Promise<Set<string>> {
    const rows = await tx
      .select({ id: nodes.id })
      .from(nodes)
      .innerJoin(curricula, eq(nodes.curriculumId, curricula.id))
      .where(and(eq(curricula.status, "active"), eq(nodes.kind, "subject")));
    return new Set(rows.map((r) => r.id));
  },
};

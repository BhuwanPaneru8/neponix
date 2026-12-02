import { and, eq } from "drizzle-orm";
import type { Database, Queryable, Tx } from "../../db/client.js";
import { classroomAssignments, classroomMembers, classrooms, programs } from "../../db/schema/index.js";

/**
 * Data access for the classrooms module (D-059, D-062).
 * Only this module writes `classrooms`, `classroom_members`, and `classroom_assignments`;
 * read-only reporting queries join learner progress and syllabus tables here to avoid N+1 queries.
 */

export interface ClassroomSummaryRow {
  id: string;
  name: string;
  join_code: string;
  program_id: string;
  program_name_en: string;
  teacher_id: string;
  teacher_name: string;
  member_count: number;
  assignment_count: number;
  archived_at: Date | string | null;
  created_at: Date | string;
}

export interface ClassroomMemberRow {
  student_id: string;
  name: string;
  joined_at: Date | string;
  session_count: number;
  responses_count: number;
  accuracy_pct: number | null;
  last_active_at: Date | string | null;
}

export interface ClassroomAssignmentRow {
  id: string;
  classroom_id: string;
  title: string;
  node_id: string | null;
  node_title_en: string | null;
  mock_paper_id: string | null;
  mock_title_en: string | null;
  opens_at: Date | string | null;
  due_at: Date | string | null;
  created_at: Date | string;
  completed_count: number;
}

export interface StudentClassroomRow {
  id: string;
  name: string;
  join_code: string;
  program_name_en: string;
  teacher_name: string;
}

export interface StudentAssignmentRow {
  id: string;
  classroom_id: string;
  title: string;
  node_id: string | null;
  mock_paper_id: string | null;
  opens_at: Date | string | null;
  due_at: Date | string | null;
  completed: boolean;
}

function summarySelect(sql: Database["sql"], where: ReturnType<Database["sql"]>) {
  return sql<ClassroomSummaryRow[]>`
    SELECT
      c.id,
      c.name,
      c.join_code,
      c.program_id,
      p.name_en AS program_name_en,
      c.teacher_id,
      u.name AS teacher_name,
      (SELECT COUNT(*)::int FROM classroom_members cm WHERE cm.classroom_id = c.id) AS member_count,
      (SELECT COUNT(*)::int FROM classroom_assignments ca WHERE ca.classroom_id = c.id) AS assignment_count,
      c.archived_at,
      c.created_at
    FROM classrooms c
    INNER JOIN programs p ON p.id = c.program_id
    INNER JOIN users u ON u.id = c.teacher_id
    ${where}
  `;
}

export const classroomsRepo = {
  async programExists(t: Queryable, programId: string): Promise<boolean> {
    const [prog] = await t.select({ id: programs.id }).from(programs).where(eq(programs.id, programId));
    return Boolean(prog);
  },

  async insertClassroom(
    tx: Tx,
    values: { teacherId: string; programId: string; name: string; joinCode: string },
  ): Promise<{ id: string }> {
    const [row] = await tx.insert(classrooms).values(values).returning({ id: classrooms.id });
    if (!row) throw new Error("classroom insert failed");
    return row;
  },

  async findSummaryById(sql: Database["sql"], classroomId: string): Promise<ClassroomSummaryRow | null> {
    const [row] = await summarySelect(sql, sql`WHERE c.id = ${classroomId}`);
    return row ?? null;
  },

  listSummariesForStaff(
    sql: Database["sql"],
    actorId: string,
    seeAll: boolean,
  ): Promise<ClassroomSummaryRow[]> {
    return summarySelect(
      sql,
      sql`WHERE (${seeAll} OR c.teacher_id = ${actorId}) ORDER BY (c.archived_at IS NOT NULL) ASC, c.created_at DESC`,
    );
  },

  listMembersWithStats(sql: Database["sql"], classroomId: string): Promise<ClassroomMemberRow[]> {
    return sql<ClassroomMemberRow[]>`
      WITH scoped_sessions AS (
        SELECT ls.id, ls.user_id, ls.started_at, ls.finished_at
        FROM learner_sessions ls
        INNER JOIN classrooms c ON c.id = ${classroomId}
        LEFT JOIN nodes n ON n.id = ls.node_id
        LEFT JOIN curricula cn ON cn.id = n.curriculum_id
        LEFT JOIN mock_papers mp ON mp.id = ls.mock_paper_id
        LEFT JOIN nodes mn ON mn.id = mp.subject_node_id
        LEFT JOIN curricula cmn ON cmn.id = mn.curriculum_id
        WHERE cn.program_id = c.program_id OR cmn.program_id = c.program_id
      )
      SELECT
        u.id AS student_id,
        u.name,
        cm.joined_at,
        COALESCE((SELECT COUNT(*)::int FROM scoped_sessions ss WHERE ss.user_id = u.id), 0) AS session_count,
        COALESCE((
          SELECT COUNT(*)::int FROM learner_responses lr
          INNER JOIN scoped_sessions ss ON ss.id = lr.session_id
          WHERE ss.user_id = u.id
        ), 0) AS responses_count,
        (
          SELECT CASE WHEN SUM(lr.max_score_x2) > 0
            THEN ROUND(SUM(lr.score_x2)::numeric * 100 / SUM(lr.max_score_x2))::int
            ELSE NULL END
          FROM learner_responses lr
          INNER JOIN scoped_sessions ss ON ss.id = lr.session_id
          WHERE ss.user_id = u.id
        ) AS accuracy_pct,
        (
          SELECT MAX(COALESCE(ss.finished_at, ss.started_at))
          FROM scoped_sessions ss
          WHERE ss.user_id = u.id
        ) AS last_active_at
      FROM classroom_members cm
      INNER JOIN users u ON u.id = cm.student_id
      WHERE cm.classroom_id = ${classroomId}
      ORDER BY cm.joined_at DESC
    `;
  },

  listAssignmentsForClassroom(sql: Database["sql"], classroomId: string): Promise<ClassroomAssignmentRow[]> {
    return sql<ClassroomAssignmentRow[]>`
      SELECT
        ca.id,
        ca.classroom_id,
        ca.title,
        ca.node_id,
        n.title_en AS node_title_en,
        ca.mock_paper_id,
        mp.title_en AS mock_title_en,
        ca.opens_at,
        ca.due_at,
        ca.created_at,
        (
          SELECT COUNT(DISTINCT cm.student_id)::int
          FROM classroom_members cm
          WHERE cm.classroom_id = ca.classroom_id
            AND (
              (ca.node_id IS NOT NULL AND (
                EXISTS (SELECT 1 FROM learner_sessions ls WHERE ls.user_id = cm.student_id AND ls.node_id = ca.node_id)
                OR EXISTS (SELECT 1 FROM learner_topic_progress ltp WHERE ltp.user_id = cm.student_id AND ltp.node_id = ca.node_id)
              ))
              OR (ca.mock_paper_id IS NOT NULL AND EXISTS (
                SELECT 1 FROM learner_sessions ls WHERE ls.user_id = cm.student_id AND ls.mock_paper_id = ca.mock_paper_id
              ))
            )
        ) AS completed_count
      FROM classroom_assignments ca
      LEFT JOIN nodes n ON n.id = ca.node_id
      LEFT JOIN mock_papers mp ON mp.id = ca.mock_paper_id
      WHERE ca.classroom_id = ${classroomId}
      ORDER BY ca.created_at DESC
    `;
  },

  async findClassroomAuthInfo(
    t: Queryable,
    classroomId: string,
  ): Promise<{ id: string; teacherId: string; programId: string; archivedAt: Date | null } | null> {
    const [row] = await t
      .select({
        id: classrooms.id,
        teacherId: classrooms.teacherId,
        programId: classrooms.programId,
        archivedAt: classrooms.archivedAt,
      })
      .from(classrooms)
      .where(eq(classrooms.id, classroomId));
    return row ?? null;
  },

  async findNodeTitleInProgram(
    sql: Database["sql"],
    nodeId: string,
    programId: string,
  ): Promise<string | null> {
    const [row] = await sql<{ title_en: string }[]>`
      SELECT n.title_en FROM nodes n
      INNER JOIN curricula c ON c.id = n.curriculum_id
      WHERE n.id = ${nodeId} AND c.program_id = ${programId}
    `;
    return row?.title_en ?? null;
  },

  async findPublishedMockTitleInProgram(
    sql: Database["sql"],
    mockPaperId: string,
    programId: string,
  ): Promise<string | null> {
    const [row] = await sql<{ title_en: string }[]>`
      SELECT mp.title_en FROM mock_papers mp
      INNER JOIN nodes n ON n.id = mp.subject_node_id
      INNER JOIN curricula c ON c.id = n.curriculum_id
      WHERE mp.id = ${mockPaperId} AND mp.state = 'published' AND c.program_id = ${programId}
    `;
    return row?.title_en ?? null;
  },

  async insertAssignment(
    tx: Tx,
    values: {
      classroomId: string;
      title: string;
      nodeId: string | null;
      mockPaperId: string | null;
      opensAt: Date | null;
      dueAt: Date | null;
      createdBy: string;
    },
  ) {
    const [inserted] = await tx.insert(classroomAssignments).values(values).returning();
    if (!inserted) throw new Error("assignment insert failed");
    return inserted;
  },

  async deleteAssignment(tx: Tx, classroomId: string, assignmentId: string): Promise<boolean> {
    const deleted = await tx
      .delete(classroomAssignments)
      .where(
        and(eq(classroomAssignments.id, assignmentId), eq(classroomAssignments.classroomId, classroomId)),
      )
      .returning({ id: classroomAssignments.id });
    return deleted.length > 0;
  },

  async deleteMember(tx: Tx, classroomId: string, studentId: string): Promise<boolean> {
    const deleted = await tx
      .delete(classroomMembers)
      .where(and(eq(classroomMembers.classroomId, classroomId), eq(classroomMembers.studentId, studentId)))
      .returning({ studentId: classroomMembers.studentId });
    return deleted.length > 0;
  },

  async archiveClassroom(tx: Tx, classroomId: string): Promise<void> {
    await tx
      .update(classrooms)
      .set({ archivedAt: new Date(), updatedAt: new Date() })
      .where(eq(classrooms.id, classroomId));
  },

  async findActiveByJoinCode(sql: Database["sql"], joinCode: string): Promise<{ id: string } | null> {
    const [row] = await sql<{ id: string }[]>`
      SELECT id FROM classrooms
      WHERE join_code = ${joinCode} AND archived_at IS NULL
    `;
    return row ?? null;
  },

  async insertMember(tx: Tx, classroomId: string, studentId: string): Promise<void> {
    await tx.insert(classroomMembers).values({ classroomId, studentId }).onConflictDoNothing();
  },

  async leaveClassroom(t: Queryable, classroomId: string, studentId: string): Promise<void> {
    await t
      .delete(classroomMembers)
      .where(and(eq(classroomMembers.classroomId, classroomId), eq(classroomMembers.studentId, studentId)));
  },

  listStudentClassrooms(sql: Database["sql"], studentId: string): Promise<StudentClassroomRow[]> {
    return sql<StudentClassroomRow[]>`
      SELECT
        c.id,
        c.name,
        c.join_code,
        p.name_en AS program_name_en,
        u.name AS teacher_name
      FROM classroom_members cm
      INNER JOIN classrooms c ON c.id = cm.classroom_id AND c.archived_at IS NULL
      INNER JOIN programs p ON p.id = c.program_id
      INNER JOIN users u ON u.id = c.teacher_id
      WHERE cm.student_id = ${studentId}
      ORDER BY cm.joined_at DESC
    `;
  },

  listStudentAssignments(sql: Database["sql"], studentId: string): Promise<StudentAssignmentRow[]> {
    return sql<StudentAssignmentRow[]>`
      SELECT
        ca.id,
        ca.classroom_id,
        ca.title,
        ca.node_id,
        ca.mock_paper_id,
        ca.opens_at,
        ca.due_at,
        (
          (ca.node_id IS NOT NULL AND (
            EXISTS (SELECT 1 FROM learner_sessions ls WHERE ls.user_id = ${studentId} AND ls.node_id = ca.node_id)
            OR EXISTS (SELECT 1 FROM learner_topic_progress ltp WHERE ltp.user_id = ${studentId} AND ltp.node_id = ca.node_id)
          ))
          OR (ca.mock_paper_id IS NOT NULL AND EXISTS (
            SELECT 1 FROM learner_sessions ls WHERE ls.user_id = ${studentId} AND ls.mock_paper_id = ca.mock_paper_id
          ))
        ) AS completed
      FROM classroom_assignments ca
      INNER JOIN classroom_members cm ON cm.classroom_id = ca.classroom_id AND cm.student_id = ${studentId}
      ORDER BY ca.due_at ASC NULLS LAST, ca.opens_at ASC NULLS LAST, ca.created_at DESC
    `;
  },
};

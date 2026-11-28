import { randomInt } from "node:crypto";
import type {
  ClassroomAssignmentRecord,
  ClassroomDetail,
  ClassroomMemberRecord,
  ClassroomSummary,
  CreateClassroomAssignmentRequest,
  CreateClassroomRequest,
  StudentClassroom,
} from "@elearning/contracts";
import { and, eq } from "drizzle-orm";
import type { Database } from "../../db/client.js";
import { classroomAssignments, classroomMembers, classrooms, programs } from "../../db/schema/index.js";
import type { AuthUser } from "../../lib/auth.js";
import { conflict, forbidden, notFound } from "../../lib/errors.js";
import { recordAudit } from "../ops/audit.js";

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateJoinCode(): string {
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
  }
  return code;
}

function toIso(val: Date | string): string {
  return val instanceof Date ? val.toISOString() : new Date(val).toISOString();
}

function isoOrNull(val: Date | string | null | undefined): string | null {
  return val ? toIso(val) : null;
}

function assertClassroomOwnerOrAdmin(actor: AuthUser, teacherId: string): void {
  if (actor.roles.some((r) => r === "academic_admin" || r === "owner")) return;
  if (teacherId !== actor.id) throw forbidden();
}

export interface ClassroomsDeps {
  /** Identity's consent gate: joining a class shares the learner's progress with a teacher. */
  assertMayStoreLearningData: (userId: string) => Promise<void>;
}

export function createClassroomsService(db: Database, deps: ClassroomsDeps) {
  async function loadSummary(classroomId: string): Promise<ClassroomSummary | null> {
    const [r] = await db.sql<
      {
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
      }[]
    >`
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
      WHERE c.id = ${classroomId}
    `;
    if (!r) return null;
    return {
      id: r.id,
      name: r.name,
      joinCode: r.join_code,
      programId: r.program_id,
      programNameEn: r.program_name_en,
      teacherId: r.teacher_id,
      teacherName: r.teacher_name,
      memberCount: Number(r.member_count),
      assignmentCount: Number(r.assignment_count),
      archivedAt: isoOrNull(r.archived_at),
      createdAt: toIso(r.created_at),
    };
  }

  return {
    async listForStaff(actor: AuthUser): Promise<ClassroomSummary[]> {
      const seeAll = actor.roles.some((r) => r === "academic_admin" || r === "owner");
      const rows = await db.sql<
        {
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
        }[]
      >`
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
        WHERE (${seeAll} OR c.teacher_id = ${actor.id})
        ORDER BY (c.archived_at IS NOT NULL) ASC, c.created_at DESC
      `;
      return rows.map((r) => ({
        id: r.id,
        name: r.name,
        joinCode: r.join_code,
        programId: r.program_id,
        programNameEn: r.program_name_en,
        teacherId: r.teacher_id,
        teacherName: r.teacher_name,
        memberCount: Number(r.member_count),
        assignmentCount: Number(r.assignment_count),
        archivedAt: isoOrNull(r.archived_at),
        createdAt: toIso(r.created_at),
      }));
    },

    async create(actor: AuthUser, input: CreateClassroomRequest): Promise<ClassroomSummary> {
      const [prog] = await db.orm
        .select({ id: programs.id })
        .from(programs)
        .where(eq(programs.id, input.programId));
      if (!prog) throw notFound("Program");

      for (let attempt = 0; attempt < 5; attempt++) {
        const joinCode = generateJoinCode();
        try {
          const createdId = await db.orm.transaction(async (tx) => {
            const [row] = await tx
              .insert(classrooms)
              .values({
                teacherId: actor.id,
                programId: input.programId,
                name: input.name,
                joinCode,
              })
              .returning({ id: classrooms.id });
            if (!row) throw new Error("classroom insert failed");
            await recordAudit(tx, {
              actorUserId: actor.id,
              action: "classroom.created",
              targetType: "classroom",
              targetId: row.id,
              metadata: { name: input.name, joinCode },
            });
            return row.id;
          });
          const summary = await loadSummary(createdId);
          if (!summary) throw new Error("missing created classroom");
          return summary;
        } catch (err) {
          const code =
            (err as { code?: string; cause?: { code?: string } })?.code ??
            (err as { cause?: { code?: string } })?.cause?.code;
          if (code === "23505" && attempt < 4) continue;
          throw err;
        }
      }
      throw conflict("join_code_collision", "Could not allocate unique join code; try again");
    },

    async detail(actor: AuthUser, classroomId: string): Promise<ClassroomDetail> {
      const summary = await loadSummary(classroomId);
      if (!summary) throw notFound("Classroom");
      assertClassroomOwnerOrAdmin(actor, summary.teacherId);

      const memberRows = await db.sql<
        {
          student_id: string;
          name: string;
          joined_at: Date | string;
          session_count: number;
          responses_count: number;
          accuracy_pct: number | null;
          last_active_at: Date | string | null;
        }[]
      >`
        SELECT
          u.id AS student_id,
          u.name,
          cm.joined_at,
          COALESCE((SELECT COUNT(*)::int FROM learner_sessions ls WHERE ls.user_id = u.id), 0) AS session_count,
          COALESCE((
            SELECT COUNT(*)::int FROM learner_responses lr
            INNER JOIN learner_sessions ls ON ls.id = lr.session_id
            WHERE ls.user_id = u.id
          ), 0) AS responses_count,
          (
            SELECT CASE WHEN SUM(lr.max_score_x2) > 0
              THEN ROUND(SUM(lr.score_x2)::numeric * 100 / SUM(lr.max_score_x2))::int
              ELSE NULL END
            FROM learner_responses lr
            INNER JOIN learner_sessions ls ON ls.id = lr.session_id
            WHERE ls.user_id = u.id
          ) AS accuracy_pct,
          (
            SELECT MAX(COALESCE(ls.finished_at, ls.started_at))
            FROM learner_sessions ls
            WHERE ls.user_id = u.id
          ) AS last_active_at
        FROM classroom_members cm
        INNER JOIN users u ON u.id = cm.student_id
        WHERE cm.classroom_id = ${classroomId}
        ORDER BY cm.joined_at DESC
      `;

      const assignmentRows = await db.sql<
        {
          id: string;
          classroom_id: string;
          title: string;
          node_id: string | null;
          node_title_en: string | null;
          mock_paper_id: string | null;
          mock_title_en: string | null;
          due_at: Date | string | null;
          created_at: Date | string;
          completed_count: number;
        }[]
      >`
        SELECT
          ca.id,
          ca.classroom_id,
          ca.title,
          ca.node_id,
          n.title_en AS node_title_en,
          ca.mock_paper_id,
          mp.title_en AS mock_title_en,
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

      const members: ClassroomMemberRecord[] = memberRows.map((m) => ({
        studentId: m.student_id,
        name: m.name,
        joinedAt: toIso(m.joined_at),
        sessionCount: Number(m.session_count),
        responsesCount: Number(m.responses_count),
        accuracyPct: m.accuracy_pct === null ? null : Number(m.accuracy_pct),
        lastActiveAt: isoOrNull(m.last_active_at),
      }));

      const assignments: ClassroomAssignmentRecord[] = assignmentRows.map((a) => ({
        id: a.id,
        classroomId: a.classroom_id,
        title: a.title,
        nodeId: a.node_id,
        nodeTitleEn: a.node_title_en,
        mockPaperId: a.mock_paper_id,
        mockTitleEn: a.mock_title_en,
        dueAt: isoOrNull(a.due_at),
        completedCount: Number(a.completed_count),
        totalMembers: members.length,
        createdAt: toIso(a.created_at),
      }));

      return { ...summary, members, assignments };
    },

    async createAssignment(
      actor: AuthUser,
      classroomId: string,
      input: CreateClassroomAssignmentRequest,
    ): Promise<ClassroomAssignmentRecord> {
      const [cls] = await db.orm
        .select({
          id: classrooms.id,
          teacherId: classrooms.teacherId,
          programId: classrooms.programId,
          archivedAt: classrooms.archivedAt,
        })
        .from(classrooms)
        .where(eq(classrooms.id, classroomId));
      if (!cls || cls.archivedAt) throw notFound("Classroom");
      assertClassroomOwnerOrAdmin(actor, cls.teacherId);

      // Only work from this class's own program can be assigned, and only mocks learners can open.
      let nodeTitleEn: string | null = null;
      let mockTitleEn: string | null = null;
      if (input.nodeId) {
        const [n] = await db.sql<{ title_en: string }[]>`
          SELECT n.title_en FROM nodes n
          INNER JOIN curricula c ON c.id = n.curriculum_id
          WHERE n.id = ${input.nodeId} AND c.program_id = ${cls.programId}
        `;
        if (!n) throw notFound("Syllabus node");
        nodeTitleEn = n.title_en;
      } else if (input.mockPaperId) {
        const [mp] = await db.sql<{ title_en: string }[]>`
          SELECT mp.title_en FROM mock_papers mp
          INNER JOIN nodes n ON n.id = mp.subject_node_id
          INNER JOIN curricula c ON c.id = n.curriculum_id
          WHERE mp.id = ${input.mockPaperId} AND mp.state = 'published' AND c.program_id = ${cls.programId}
        `;
        if (!mp) throw notFound("Published mock paper");
        mockTitleEn = mp.title_en;
      }

      const row = await db.orm.transaction(async (tx) => {
        const [inserted] = await tx
          .insert(classroomAssignments)
          .values({
            classroomId,
            title: input.title,
            nodeId: input.nodeId ?? null,
            mockPaperId: input.mockPaperId ?? null,
            dueAt: input.dueAt ? new Date(input.dueAt) : null,
            createdBy: actor.id,
          })
          .returning();
        if (!inserted) throw new Error("assignment insert failed");
        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "classroom.assignment_created",
          targetType: "classroom",
          targetId: classroomId,
          metadata: { assignmentId: inserted.id, title: inserted.title },
        });
        return inserted;
      });

      const summary = await loadSummary(classroomId);
      return {
        id: row.id,
        classroomId: row.classroomId,
        title: row.title,
        nodeId: row.nodeId,
        nodeTitleEn,
        mockPaperId: row.mockPaperId,
        mockTitleEn,
        dueAt: isoOrNull(row.dueAt),
        completedCount: 0,
        totalMembers: summary?.memberCount ?? 0,
        createdAt: toIso(row.createdAt),
      };
    },

    async deleteAssignment(actor: AuthUser, classroomId: string, assignmentId: string): Promise<void> {
      const [cls] = await db.orm
        .select({ teacherId: classrooms.teacherId })
        .from(classrooms)
        .where(eq(classrooms.id, classroomId));
      if (!cls) throw notFound("Classroom");
      assertClassroomOwnerOrAdmin(actor, cls.teacherId);

      await db.orm.transaction(async (tx) => {
        const deleted = await tx
          .delete(classroomAssignments)
          .where(
            and(eq(classroomAssignments.id, assignmentId), eq(classroomAssignments.classroomId, classroomId)),
          )
          .returning({ id: classroomAssignments.id });
        if (deleted.length === 0) throw notFound("Assignment");
        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "classroom.assignment_deleted",
          targetType: "classroom",
          targetId: classroomId,
          metadata: { assignmentId },
        });
      });
    },

    async removeMember(actor: AuthUser, classroomId: string, studentId: string): Promise<void> {
      const [cls] = await db.orm
        .select({ teacherId: classrooms.teacherId })
        .from(classrooms)
        .where(eq(classrooms.id, classroomId));
      if (!cls) throw notFound("Classroom");
      assertClassroomOwnerOrAdmin(actor, cls.teacherId);

      await db.orm.transaction(async (tx) => {
        const deleted = await tx
          .delete(classroomMembers)
          .where(
            and(eq(classroomMembers.classroomId, classroomId), eq(classroomMembers.studentId, studentId)),
          )
          .returning({ studentId: classroomMembers.studentId });
        if (deleted.length === 0) throw notFound("Classroom member");
        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "classroom.member_removed",
          targetType: "classroom",
          targetId: classroomId,
          metadata: { studentId },
        });
      });
    },

    async archive(actor: AuthUser, classroomId: string): Promise<ClassroomSummary> {
      const [cls] = await db.orm
        .select({ teacherId: classrooms.teacherId })
        .from(classrooms)
        .where(eq(classrooms.id, classroomId));
      if (!cls) throw notFound("Classroom");
      assertClassroomOwnerOrAdmin(actor, cls.teacherId);

      await db.orm.transaction(async (tx) => {
        await tx
          .update(classrooms)
          .set({ archivedAt: new Date(), updatedAt: new Date() })
          .where(eq(classrooms.id, classroomId));
        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "classroom.archived",
          targetType: "classroom",
          targetId: classroomId,
        });
      });

      const updated = await loadSummary(classroomId);
      if (!updated) throw notFound("Classroom");
      return updated;
    },

    // ── Learner Classroom Endpoints ──────────────────────────────────────────

    async joinByCode(studentId: string, rawCode: string): Promise<StudentClassroom[]> {
      await deps.assertMayStoreLearningData(studentId);
      const joinCode = rawCode.trim().toUpperCase();
      const [cls] = await db.sql<{ id: string }[]>`
        SELECT id FROM classrooms
        WHERE join_code = ${joinCode} AND archived_at IS NULL
      `;
      if (!cls) throw notFound("Class join code");

      await db.orm.transaction(async (tx) => {
        await tx.insert(classroomMembers).values({ classroomId: cls.id, studentId }).onConflictDoNothing();
        await recordAudit(tx, {
          actorUserId: studentId,
          action: "classroom.joined",
          targetType: "classroom",
          targetId: cls.id,
          metadata: { joinCode },
        });
      });

      return this.listMine(studentId);
    },

    async leave(studentId: string, classroomId: string): Promise<void> {
      await db.orm
        .delete(classroomMembers)
        .where(and(eq(classroomMembers.classroomId, classroomId), eq(classroomMembers.studentId, studentId)));
    },

    async listMine(studentId: string): Promise<StudentClassroom[]> {
      const classRows = await db.sql<
        {
          id: string;
          name: string;
          join_code: string;
          program_name_en: string;
          teacher_name: string;
        }[]
      >`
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

      if (classRows.length === 0) return [];

      const assignmentRows = await db.sql<
        {
          id: string;
          classroom_id: string;
          title: string;
          node_id: string | null;
          mock_paper_id: string | null;
          due_at: Date | string | null;
          completed: boolean;
        }[]
      >`
        SELECT
          ca.id,
          ca.classroom_id,
          ca.title,
          ca.node_id,
          ca.mock_paper_id,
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
        ORDER BY ca.due_at ASC NULLS LAST, ca.created_at DESC
      `;

      return classRows.map((c) => ({
        id: c.id,
        name: c.name,
        joinCode: c.join_code,
        programNameEn: c.program_name_en,
        teacherName: c.teacher_name,
        assignments: assignmentRows
          .filter((a) => a.classroom_id === c.id)
          .map((a) => ({
            id: a.id,
            title: a.title,
            nodeId: a.node_id,
            mockPaperId: a.mock_paper_id,
            dueAt: isoOrNull(a.due_at),
            completed: Boolean(a.completed),
          })),
      }));
    },
  };
}

export type ClassroomsService = ReturnType<typeof createClassroomsService>;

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
import type { Database } from "../../db/client.js";
import type { AuthUser } from "../../lib/auth.js";
import { conflict, forbidden, notFound } from "../../lib/errors.js";
import { recordAudit } from "../ops/audit.js";
import { type ClassroomSummaryRow, classroomsRepo as repo } from "./repo.js";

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

function mapSummary(r: ClassroomSummaryRow): ClassroomSummary {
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

function assertClassroomOwnerOrAdmin(actor: AuthUser, teacherId: string): void {
  if (actor.roles.some((r) => r === "academic_admin" || r === "owner")) return;
  if (teacherId !== actor.id) throw forbidden();
}

export interface ClassroomsDeps {
  /** Identity's consent gate: joining a class shares the learner's progress with a teacher. */
  assertMayStoreLearningData: (userId: string) => Promise<void>;
}

export function createClassroomsService(db: Database, deps: ClassroomsDeps) {
  return {
    async listForStaff(actor: AuthUser): Promise<ClassroomSummary[]> {
      const seeAll = actor.roles.some((r) => r === "academic_admin" || r === "owner");
      const rows = await repo.listSummariesForStaff(db.sql, actor.id, seeAll);
      return rows.map(mapSummary);
    },

    async create(actor: AuthUser, input: CreateClassroomRequest): Promise<ClassroomSummary> {
      if (!(await repo.programExists(db.orm, input.programId))) throw notFound("Program");

      for (let attempt = 0; attempt < 5; attempt++) {
        const joinCode = generateJoinCode();
        try {
          const createdId = await db.orm.transaction(async (tx) => {
            const row = await repo.insertClassroom(tx, {
              teacherId: actor.id,
              programId: input.programId,
              name: input.name,
              joinCode,
            });
            await recordAudit(tx, {
              actorUserId: actor.id,
              action: "classroom.created",
              targetType: "classroom",
              targetId: row.id,
              metadata: { name: input.name, joinCode },
            });
            return row.id;
          });
          const summary = await repo.findSummaryById(db.sql, createdId);
          if (!summary) throw new Error("missing created classroom");
          return mapSummary(summary);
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
      const summaryRow = await repo.findSummaryById(db.sql, classroomId);
      if (!summaryRow) throw notFound("Classroom");
      assertClassroomOwnerOrAdmin(actor, summaryRow.teacher_id);

      const [memberRows, assignmentRows] = await Promise.all([
        repo.listMembersWithStats(db.sql, classroomId),
        repo.listAssignmentsForClassroom(db.sql, classroomId),
      ]);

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
        opensAt: isoOrNull(a.opens_at),
        dueAt: isoOrNull(a.due_at),
        completedCount: Number(a.completed_count),
        totalMembers: members.length,
        createdAt: toIso(a.created_at),
      }));

      return { ...mapSummary(summaryRow), members, assignments };
    },

    async createAssignment(
      actor: AuthUser,
      classroomId: string,
      input: CreateClassroomAssignmentRequest,
    ): Promise<ClassroomAssignmentRecord> {
      const cls = await repo.findClassroomAuthInfo(db.orm, classroomId);
      if (!cls || cls.archivedAt) throw notFound("Classroom");
      assertClassroomOwnerOrAdmin(actor, cls.teacherId);

      // Only work from this class's own program can be assigned, and only mocks learners can open.
      let nodeTitleEn: string | null = null;
      let mockTitleEn: string | null = null;
      if (input.nodeId) {
        nodeTitleEn = await repo.findNodeTitleInProgram(db.sql, input.nodeId, cls.programId);
        if (!nodeTitleEn) throw notFound("Syllabus node");
      } else if (input.mockPaperId) {
        mockTitleEn = await repo.findPublishedMockTitleInProgram(db.sql, input.mockPaperId, cls.programId);
        if (!mockTitleEn) throw notFound("Published mock paper");
      }

      const row = await db.orm.transaction(async (tx) => {
        const inserted = await repo.insertAssignment(tx, {
          classroomId,
          title: input.title,
          nodeId: input.nodeId ?? null,
          mockPaperId: input.mockPaperId ?? null,
          opensAt: input.opensAt ? new Date(input.opensAt) : null,
          dueAt: input.dueAt ? new Date(input.dueAt) : null,
          createdBy: actor.id,
        });
        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "classroom.assignment_created",
          targetType: "classroom",
          targetId: classroomId,
          metadata: {
            assignmentId: inserted.id,
            title: inserted.title,
            opensAt: isoOrNull(inserted.opensAt),
            dueAt: isoOrNull(inserted.dueAt),
          },
        });
        return inserted;
      });

      const summary = await repo.findSummaryById(db.sql, classroomId);
      return {
        id: row.id,
        classroomId: row.classroomId,
        title: row.title,
        nodeId: row.nodeId,
        nodeTitleEn,
        mockPaperId: row.mockPaperId,
        mockTitleEn,
        opensAt: isoOrNull(row.opensAt),
        dueAt: isoOrNull(row.dueAt),
        completedCount: 0,
        totalMembers: summary ? Number(summary.member_count) : 0,
        createdAt: toIso(row.createdAt),
      };
    },

    async deleteAssignment(actor: AuthUser, classroomId: string, assignmentId: string): Promise<void> {
      const cls = await repo.findClassroomAuthInfo(db.orm, classroomId);
      if (!cls) throw notFound("Classroom");
      assertClassroomOwnerOrAdmin(actor, cls.teacherId);

      await db.orm.transaction(async (tx) => {
        const deleted = await repo.deleteAssignment(tx, classroomId, assignmentId);
        if (!deleted) throw notFound("Assignment");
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
      const cls = await repo.findClassroomAuthInfo(db.orm, classroomId);
      if (!cls) throw notFound("Classroom");
      assertClassroomOwnerOrAdmin(actor, cls.teacherId);

      await db.orm.transaction(async (tx) => {
        const deleted = await repo.deleteMember(tx, classroomId, studentId);
        if (!deleted) throw notFound("Classroom member");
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
      const cls = await repo.findClassroomAuthInfo(db.orm, classroomId);
      if (!cls) throw notFound("Classroom");
      assertClassroomOwnerOrAdmin(actor, cls.teacherId);

      await db.orm.transaction(async (tx) => {
        await repo.archiveClassroom(tx, classroomId);
        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "classroom.archived",
          targetType: "classroom",
          targetId: classroomId,
        });
      });

      const updated = await repo.findSummaryById(db.sql, classroomId);
      if (!updated) throw notFound("Classroom");
      return mapSummary(updated);
    },

    // ── Learner Classroom Endpoints ──────────────────────────────────────────

    async joinByCode(studentId: string, rawCode: string): Promise<StudentClassroom[]> {
      await deps.assertMayStoreLearningData(studentId);
      const joinCode = rawCode.trim().toUpperCase();
      const cls = await repo.findActiveByJoinCode(db.sql, joinCode);
      if (!cls) throw notFound("Class join code");

      await db.orm.transaction(async (tx) => {
        await repo.insertMember(tx, cls.id, studentId);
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
      await repo.leaveClassroom(db.orm, classroomId, studentId);
    },

    async listMine(studentId: string): Promise<StudentClassroom[]> {
      const classRows = await repo.listStudentClassrooms(db.sql, studentId);
      if (classRows.length === 0) return [];

      const assignmentRows = await repo.listStudentAssignments(db.sql, studentId);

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
            opensAt: isoOrNull(a.opens_at),
            dueAt: isoOrNull(a.due_at),
            completed: Boolean(a.completed),
          })),
      }));
    },
  };
}

export type ClassroomsService = ReturnType<typeof createClassroomsService>;

import { z } from "zod";

export const ClassroomSummary = z.object({
  id: z.uuid(),
  name: z.string(),
  joinCode: z.string(),
  programId: z.uuid(),
  programNameEn: z.string(),
  teacherId: z.uuid(),
  teacherName: z.string(),
  memberCount: z.number().int().nonnegative(),
  assignmentCount: z.number().int().nonnegative(),
  archivedAt: z.iso.datetime().nullable(),
  createdAt: z.iso.datetime(),
});
export type ClassroomSummary = z.infer<typeof ClassroomSummary>;

export const CreateClassroomRequest = z.object({
  programId: z.uuid(),
  name: z.string().trim().min(2).max(120),
});
export type CreateClassroomRequest = z.infer<typeof CreateClassroomRequest>;

/** What a teacher sees about a class member. No email or birth year: a name is enough to teach (data minimisation, D-057). */
export const ClassroomMemberRecord = z.object({
  studentId: z.uuid(),
  name: z.string(),
  joinedAt: z.iso.datetime(),
  sessionCount: z.number().int().nonnegative(),
  responsesCount: z.number().int().nonnegative(),
  accuracyPct: z.number().int().min(0).max(100).nullable(),
  lastActiveAt: z.iso.datetime().nullable(),
});
export type ClassroomMemberRecord = z.infer<typeof ClassroomMemberRecord>;

export const ClassroomAssignmentRecord = z.object({
  id: z.uuid(),
  classroomId: z.uuid(),
  title: z.string(),
  nodeId: z.uuid().nullable(),
  nodeTitleEn: z.string().nullable(),
  mockPaperId: z.uuid().nullable(),
  mockTitleEn: z.string().nullable(),
  opensAt: z.iso.datetime().nullable(),
  dueAt: z.iso.datetime().nullable(),
  completedCount: z.number().int().nonnegative(),
  totalMembers: z.number().int().nonnegative(),
  createdAt: z.iso.datetime(),
});
export type ClassroomAssignmentRecord = z.infer<typeof ClassroomAssignmentRecord>;

export const CreateClassroomAssignmentRequest = z
  .object({
    title: z.string().trim().min(2).max(160),
    nodeId: z.uuid().optional(),
    mockPaperId: z.uuid().optional(),
    opensAt: z.iso.datetime().optional(),
    dueAt: z.iso.datetime().optional(),
  })
  .refine((v) => (v.nodeId !== undefined) !== (v.mockPaperId !== undefined), {
    message: "Provide exactly one of nodeId or mockPaperId",
  })
  .refine((v) => !v.opensAt || !v.dueAt || Date.parse(v.opensAt) < Date.parse(v.dueAt), {
    message: "Opening time must be before the due date",
    path: ["dueAt"],
  });
export type CreateClassroomAssignmentRequest = z.infer<typeof CreateClassroomAssignmentRequest>;

export const ClassroomDetail = ClassroomSummary.extend({
  members: z.array(ClassroomMemberRecord),
  assignments: z.array(ClassroomAssignmentRecord),
});
export type ClassroomDetail = z.infer<typeof ClassroomDetail>;

export const StudentJoinClassroomRequest = z.object({
  joinCode: z.string().trim().min(4).max(12),
});
export type StudentJoinClassroomRequest = z.infer<typeof StudentJoinClassroomRequest>;

export const StudentClassroomAssignment = z.object({
  id: z.uuid(),
  title: z.string(),
  nodeId: z.uuid().nullable(),
  mockPaperId: z.uuid().nullable(),
  opensAt: z.iso.datetime().nullable(),
  dueAt: z.iso.datetime().nullable(),
  completed: z.boolean(),
});
export type StudentClassroomAssignment = z.infer<typeof StudentClassroomAssignment>;

export const StudentClassroom = z.object({
  id: z.uuid(),
  name: z.string(),
  joinCode: z.string(),
  programNameEn: z.string(),
  teacherName: z.string(),
  assignments: z.array(StudentClassroomAssignment),
});
export type StudentClassroom = z.infer<typeof StudentClassroom>;

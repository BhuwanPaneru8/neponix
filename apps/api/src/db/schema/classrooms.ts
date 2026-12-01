import { sql } from "drizzle-orm";
import { check, index, pgTable, primaryKey, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { timestamps } from "./_shared.js";
import { nodes, programs } from "./academics.js";
import { mockPapers } from "./assessment.js";
import { users } from "./identity.js";

/** Teacher-managed classroom cohort with a 6-character join code. */
export const classrooms = pgTable(
  "classrooms",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    teacherId: uuid("teacher_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    programId: uuid("program_id")
      .notNull()
      .references(() => programs.id, { onDelete: "restrict" }),
    name: text("name").notNull(),
    joinCode: text("join_code").notNull().unique(),
    archivedAt: timestamp("archived_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [index("classrooms_teacher_idx").on(t.teacherId, t.archivedAt)],
);

/** Students enrolled in a teacher classroom via join code. */
export const classroomMembers = pgTable(
  "classroom_members",
  {
    classroomId: uuid("classroom_id")
      .notNull()
      .references(() => classrooms.id, { onDelete: "cascade" }),
    studentId: uuid("student_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    joinedAt: timestamp("joined_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    primaryKey({ columns: [t.classroomId, t.studentId] }),
    index("classroom_members_student_idx").on(t.studentId),
  ],
);

/** Practice chapter or timed mock paper assigned to a classroom. */
export const classroomAssignments = pgTable(
  "classroom_assignments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    classroomId: uuid("classroom_id")
      .notNull()
      .references(() => classrooms.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    nodeId: uuid("node_id").references(() => nodes.id, { onDelete: "cascade" }),
    mockPaperId: uuid("mock_paper_id").references(() => mockPapers.id, { onDelete: "cascade" }),
    opensAt: timestamp("opens_at", { withTimezone: true }),
    dueAt: timestamp("due_at", { withTimezone: true }),
    createdBy: uuid("created_by")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("classroom_assignments_classroom_idx").on(t.classroomId, t.createdAt.desc()),
    check(
      "classroom_assignments_target_chk",
      sql`(${t.nodeId} IS NOT NULL) <> (${t.mockPaperId} IS NOT NULL)`,
    ),
    check(
      "classroom_assignments_window_chk",
      sql`${t.opensAt} IS NULL OR ${t.dueAt} IS NULL OR ${t.opensAt} < ${t.dueAt}`,
    ),
  ],
);

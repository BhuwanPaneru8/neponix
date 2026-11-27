import { CurriculumStatus, NodeKind } from "@elearning/contracts";
import { sql } from "drizzle-orm";
import {
  type AnyPgColumn,
  check,
  date,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  unique,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { enumValues, timestamps } from "./_shared.js";
import { questionTypeEnum } from "./enums.js";

export const curriculumStatusEnum = pgEnum("curriculum_status", enumValues(CurriculumStatus));
export const nodeKindEnum = pgEnum("node_kind", enumValues(NodeKind));

export const programs = pgTable("programs", {
  id: uuid("id").primaryKey().defaultRandom(),
  code: text("code").notNull().unique(),
  nameNe: text("name_ne").notNull(),
  nameEn: text("name_en").notNull(),
  ...timestamps,
});

export const curricula = pgTable(
  "curricula",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    programId: uuid("program_id")
      .notNull()
      .references(() => programs.id, { onDelete: "restrict" }),
    versionLabel: text("version_label").notNull(),
    status: curriculumStatusEnum("status").notNull().default("draft"),
    ...timestamps,
  },
  (t) => [
    unique("curricula_program_version_uq").on(t.programId, t.versionLabel),
    // At most one active curriculum per program.
    uniqueIndex("curricula_one_active_idx").on(t.programId).where(sql`${t.status} = 'active'`),
  ],
);

export const nodes = pgTable(
  "nodes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    curriculumId: uuid("curriculum_id")
      .notNull()
      .references(() => curricula.id, { onDelete: "cascade" }),
    parentId: uuid("parent_id").references((): AnyPgColumn => nodes.id, { onDelete: "cascade" }),
    kind: nodeKindEnum("kind").notNull(),
    code: text("code").notNull(),
    titleNe: text("title_ne").notNull(),
    titleEn: text("title_en").notNull(),
    position: integer("position").notNull().default(0),
    ...timestamps,
  },
  (t) => [
    unique("nodes_curriculum_code_uq").on(t.curriculumId, t.code),
    index("nodes_parent_position_idx").on(t.curriculumId, t.parentId, t.position),
    check("nodes_not_own_parent", sql`${t.parentId} IS NULL OR ${t.parentId} <> ${t.id}`),
  ],
);

/** Exam bodies and formats, kept separate from curriculum (D-007). */
export const exams = pgTable(
  "exams",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    programId: uuid("program_id")
      .notNull()
      .references(() => programs.id, { onDelete: "restrict" }),
    body: text("body").notNull(),
    name: text("name").notNull(),
    validFrom: date("valid_from").notNull(),
    validTo: date("valid_to"),
    ...timestamps,
  },
  (t) => [check("exams_valid_range", sql`${t.validTo} IS NULL OR ${t.validTo} >= ${t.validFrom}`)],
);

/** One row of an exam's specification grid. */
export const examSpecRows = pgTable(
  "exam_spec_rows",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    examId: uuid("exam_id")
      .notNull()
      .references(() => exams.id, { onDelete: "cascade" }),
    subjectNodeId: uuid("subject_node_id")
      .notNull()
      .references(() => nodes.id, { onDelete: "restrict" }),
    areaNodeId: uuid("area_node_id").references(() => nodes.id, { onDelete: "restrict" }),
    itemType: questionTypeEnum("item_type").notNull(),
    itemCount: integer("item_count").notNull(),
    marksEach: integer("marks_each").notNull(),
    position: integer("position").notNull().default(0),
  },
  (t) => [
    index("exam_spec_rows_exam_idx").on(t.examId),
    check("exam_spec_rows_positive", sql`${t.itemCount} > 0 AND ${t.marksEach} > 0`),
  ],
);

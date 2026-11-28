import { MockPaperState } from "@elearning/contracts";
import { sql } from "drizzle-orm";
import {
  check,
  doublePrecision,
  index,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { enumValues, timestamps } from "./_shared.js";
import { exams, nodes } from "./academics.js";
import { items } from "./content.js";
import { users } from "./identity.js";

export const mockPaperStateEnum = pgEnum("mock_paper_state", enumValues(MockPaperState));

/** Curated SEE mock exam papers validated against an exam's specification grid (C-07, P-08). */
export const mockPapers = pgTable(
  "mock_papers",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    examId: uuid("exam_id")
      .notNull()
      .references(() => exams.id, { onDelete: "restrict" }),
    subjectNodeId: uuid("subject_node_id")
      .notNull()
      .references(() => nodes.id, { onDelete: "restrict" }),
    titleNe: text("title_ne").notNull(),
    titleEn: text("title_en").notNull(),
    durationMin: integer("duration_min").notNull(),
    totalMarks: doublePrecision("total_marks").notNull().default(0),
    state: mockPaperStateEnum("state").notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    createdBy: uuid("created_by")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),
    ...timestamps,
  },
  (t) => [
    index("mock_papers_exam_idx").on(t.examId),
    index("mock_papers_subject_state_idx").on(t.subjectNodeId, t.state),
    check("mock_papers_positive", sql`${t.durationMin} > 0 AND ${t.totalMarks} >= 0`),
  ],
);

/** Ordered questions belonging to a mock paper, grouped into sections (Group A–D). */
export const mockPaperItems = pgTable(
  "mock_paper_items",
  {
    mockPaperId: uuid("mock_paper_id")
      .notNull()
      .references(() => mockPapers.id, { onDelete: "cascade" }),
    itemId: uuid("item_id")
      .notNull()
      .references(() => items.id, { onDelete: "restrict" }),
    section: text("section").notNull().default("Group A"),
    position: integer("position").notNull().default(0),
  },
  (t) => [
    primaryKey({ columns: [t.mockPaperId, t.itemId] }),
    index("mock_paper_items_order_idx").on(t.mockPaperId, t.position),
  ],
);

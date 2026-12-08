import { sql } from "drizzle-orm";
import { check, index, integer, pgTable, primaryKey, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { users } from "./identity.js";

/** Synced practice & timed mock sessions per signed-in learner (M6, D-027). */
export const learnerSessions = pgTable(
  "learner_sessions",
  {
    id: uuid("id").primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    kind: text("kind").notNull(),
    nodeId: uuid("node_id"),
    mockPaperId: uuid("mock_paper_id"),
    durationSec: integer("duration_sec"),
    titleNe: text("title_ne").notNull().default(""),
    titleEn: text("title_en").notNull().default(""),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull(),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
    syncedAt: timestamp("synced_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("learner_sessions_user_started_idx").on(t.userId, t.startedAt.desc())],
);

/** Synced question responses using client UUIDv7 IDs for idempotent uploads (D-027). */
export const learnerResponses = pgTable(
  "learner_responses",
  {
    id: uuid("id").primaryKey(),
    sessionId: uuid("session_id")
      .notNull()
      .references(() => learnerSessions.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    itemId: uuid("item_id").notNull(),
    itemVersionId: uuid("item_version_id").notNull(),
    nodeId: uuid("node_id"),
    questionType: text("question_type").notNull(),
    /** Marks stored doubled (`0.5` -> `1`) so half-mark scores stay exact integers. */
    scoreX2: integer("score_x2").notNull(),
    maxScoreX2: integer("max_score_x2").notNull(),
    marking: text("marking").notNull(),
    answeredAt: timestamp("answered_at", { withTimezone: true }).notNull(),
  },
  (t) => [
    index("learner_responses_user_answered_idx").on(t.userId, t.answeredAt.desc()),
    index("learner_responses_session_idx").on(t.sessionId),
    // Difficulty calibration counts answers per question across learners (D-138).
    index("learner_responses_item_idx").on(t.itemId),
  ],
);

/** Last-writer-wins topic completion state synced across a learner's devices. */
/** Topics and chapters a learner saved to come back to (D-080). Last change wins, like completions. */
export const learnerSaved = pgTable(
  "learner_saved",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    nodeId: uuid("node_id").notNull(),
    kind: text("kind").notNull(),
    savedAt: timestamp("saved_at", { withTimezone: true }).notNull(),
    removedAt: timestamp("removed_at", { withTimezone: true }),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    primaryKey({ columns: [t.userId, t.nodeId] }),
    check("learner_saved_kind_check", sql`${t.kind} IN ('topic', 'chapter')`),
  ],
);

export const learnerTopicProgress = pgTable(
  "learner_topic_progress",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    nodeId: uuid("node_id").notNull(),
    completedAt: timestamp("completed_at", { withTimezone: true }).notNull(),
    removedAt: timestamp("removed_at", { withTimezone: true }),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.nodeId] })],
);

import {
  ContentReportReason,
  ContentReportStatus,
  ItemKind,
  PlacementRole,
  ReviewDecision,
  VersionState,
} from "@elearning/contracts";
import { sql } from "drizzle-orm";
import {
  type AnyPgColumn,
  check,
  foreignKey,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  unique,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { enumValues, timestamps } from "./_shared.js";
import { nodes } from "./academics.js";
import { questionTypeEnum } from "./enums.js";
import { users } from "./identity.js";

export const itemKindEnum = pgEnum("item_kind", enumValues(ItemKind));
export const versionStateEnum = pgEnum("version_state", enumValues(VersionState));
export const reviewDecisionEnum = pgEnum("review_decision", enumValues(ReviewDecision));
export const placementRoleEnum = pgEnum("placement_role", enumValues(PlacementRole));
export const reportReasonEnum = pgEnum("content_report_reason", enumValues(ContentReportReason));
export const reportStatusEnum = pgEnum("content_report_status", enumValues(ContentReportStatus));
export const mediaKindEnum = pgEnum("media_kind", ["video", "image", "document"]);
export const mediaStatusEnum = pgEnum("media_status", ["uploading", "processing", "ready", "failed"]);

/** Stable identity of a reusable lesson, question or note. */
export const items = pgTable(
  "items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    kind: itemKindEnum("kind").notNull(),
    questionType: questionTypeEnum("question_type"),
    ownerId: uuid("owner_id")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),
    latestVersionId: uuid("latest_version_id").references((): AnyPgColumn => itemVersions.id, {
      onDelete: "set null",
    }),
    publishedVersionId: uuid("published_version_id").references((): AnyPgColumn => itemVersions.id, {
      onDelete: "set null",
    }),
    archivedAt: timestamp("archived_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [
    check(
      "items_question_type_matches_kind",
      sql`(${t.kind} = 'question') = (${t.questionType} IS NOT NULL)`,
    ),
  ],
);

/** Immutable once submitted; edits create a new version (product architecture §3). */
export const itemVersions = pgTable(
  "item_versions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    itemId: uuid("item_id").notNull(),
    versionNo: integer("version_no").notNull(),
    state: versionStateEnum("state").notNull().default("draft"),
    body: jsonb("body").$type<Record<string, unknown>>().notNull().default({}),
    answer: jsonb("answer").$type<Record<string, unknown>>(),
    meta: jsonb("meta").$type<Record<string, unknown>>().notNull().default({}),
    authorId: uuid("author_id")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),
    lastEditedBy: uuid("last_edited_by").references(() => users.id, { onDelete: "set null" }),
    submittedAt: timestamp("submitted_at", { withTimezone: true }),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [
    foreignKey({ columns: [t.itemId], foreignColumns: [items.id], name: "item_versions_item_fk" }).onDelete(
      "cascade",
    ),
    unique("item_versions_item_version_uq").on(t.itemId, t.versionNo),
    // At most one version per item can be in progress at a time.
    uniqueIndex("item_versions_one_open_idx")
      .on(t.itemId)
      .where(sql`${t.state} IN ('draft', 'in_review', 'changes_requested', 'approved')`),
    index("item_versions_state_idx").on(t.state),
  ],
);

export const reviews = pgTable(
  "reviews",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    itemVersionId: uuid("item_version_id")
      .notNull()
      .references(() => itemVersions.id, { onDelete: "cascade" }),
    reviewerId: uuid("reviewer_id")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),
    decision: reviewDecisionEnum("decision").notNull(),
    checklist: jsonb("checklist").$type<Record<string, boolean>>().notNull().default({}),
    comment: text("comment"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("reviews_version_idx").on(t.itemVersionId)],
);

/** Places an item under a syllabus node; the same item may appear in many places (C-05). */
export const placements = pgTable(
  "placements",
  {
    nodeId: uuid("node_id")
      .notNull()
      .references(() => nodes.id, { onDelete: "cascade" }),
    itemId: uuid("item_id")
      .notNull()
      .references(() => items.id, { onDelete: "cascade" }),
    role: placementRoleEnum("role").notNull(),
    position: integer("position").notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.nodeId, t.itemId, t.role] }), index("placements_item_idx").on(t.itemId)],
);

export const mediaAssets = pgTable(
  "media_assets",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    provider: text("provider").notNull(),
    providerRef: text("provider_ref").notNull(),
    kind: mediaKindEnum("kind").notNull(),
    status: mediaStatusEnum("status").notNull().default("uploading"),
    durationSec: integer("duration_sec"),
    renditions: jsonb("renditions").$type<Record<string, unknown>>().notNull().default({}),
    createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
    ...timestamps,
  },
  (t) => [unique("media_assets_provider_ref_uq").on(t.provider, t.providerRef)],
);

/** "Report a mistake" submissions (H-01, C-10). */
export const contentReports = pgTable(
  "content_reports",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    itemId: uuid("item_id")
      .notNull()
      .references(() => items.id, { onDelete: "cascade" }),
    itemVersionId: uuid("item_version_id")
      .notNull()
      .references(() => itemVersions.id, { onDelete: "cascade" }),
    reporterUserId: uuid("reporter_user_id").references(() => users.id, { onDelete: "set null" }),
    reason: reportReasonEnum("reason").notNull(),
    note: text("note"),
    status: reportStatusEnum("status").notNull().default("open"),
    resolvedBy: uuid("resolved_by").references(() => users.id, { onDelete: "set null" }),
    resolvedAt: timestamp("resolved_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("content_reports_status_idx").on(t.status)],
);

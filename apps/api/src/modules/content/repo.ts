import type {
  ContentReportReason as ContentReportReasonType,
  ItemBody,
  ItemKind,
  ItemListQuery,
  ItemMeta,
  PlacementRole,
  QuestionAnswer,
  QuestionType,
  ReviewDecision,
  VersionState,
} from "@elearning/contracts";
import { and, asc, count, desc, eq, gte, ilike, inArray, isNull, lt, max, ne, or, sql } from "drizzle-orm";
import type { Tx } from "../../db/client.js";
import { contentReports, items, itemVersions, placements, reviews } from "../../db/schema/index.js";
import { firstOrThrow } from "../../lib/db.js";

// Data access for the content module. Only this module reads or writes these tables.

export interface VersionRow {
  id: string;
  itemId: string;
  versionNo: number;
  state: VersionState;
  body: ItemBody;
  answer: QuestionAnswer | null;
  meta: ItemMeta;
  authorId: string;
  submittedAt: Date | null;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ItemRow {
  id: string;
  kind: ItemKind;
  questionType: QuestionType | null;
  ownerId: string;
  publishedVersionId: string | null;
  archivedAt: Date | null;
  createdAt: Date;
}

export interface ItemWithLatest extends ItemRow {
  latest: {
    id: string;
    versionNo: number;
    state: VersionState;
    authorId: string;
    createdAt: Date;
    title: string | null;
  };
}

const versionColumns = {
  id: itemVersions.id,
  itemId: itemVersions.itemId,
  versionNo: itemVersions.versionNo,
  state: itemVersions.state,
  body: itemVersions.body,
  answer: itemVersions.answer,
  meta: itemVersions.meta,
  authorId: itemVersions.authorId,
  submittedAt: itemVersions.submittedAt,
  publishedAt: itemVersions.publishedAt,
  createdAt: itemVersions.createdAt,
  updatedAt: itemVersions.updatedAt,
};

const itemColumns = {
  id: items.id,
  kind: items.kind,
  questionType: items.questionType,
  ownerId: items.ownerId,
  publishedVersionId: items.publishedVersionId,
  archivedAt: items.archivedAt,
  createdAt: items.createdAt,
};

/**
 * Item creation time at millisecond precision. Postgres keeps microseconds but JavaScript Dates
 * (and therefore cursors) keep milliseconds, so ordering and cursor comparisons both use this.
 */
const createdMs = sql`date_trunc('milliseconds', ${items.createdAt})`;

/** Escapes LIKE wildcards so a search for "50%" matches the text "50%". */
const escapeLike = (text: string) => text.replace(/[\\%_]/g, (c) => `\\${c}`);

// jsonb columns are written only through validated contracts, so reading them back is typed here.
const asVersion = (row: Record<string, unknown>) => row as unknown as VersionRow;

/** The latest version of every item, as a subquery joined to items. */
function latestVersions(t: Tx) {
  return t
    .selectDistinctOn([itemVersions.itemId], {
      itemId: itemVersions.itemId,
      id: itemVersions.id,
      versionNo: itemVersions.versionNo,
      state: itemVersions.state,
      authorId: itemVersions.authorId,
      createdAt: itemVersions.createdAt,
      title: sql<string | null>`${itemVersions.meta}->>'title'`.as("title"),
      searchText:
        sql<string>`coalesce(${itemVersions.meta}->>'title', '') || ' ' || coalesce(${itemVersions.meta}->>'tags', '')`.as(
          "search_text",
        ),
    })
    .from(itemVersions)
    .orderBy(itemVersions.itemId, desc(itemVersions.versionNo))
    .as("latest");
}

function withLatestSelect(latest: ReturnType<typeof latestVersions>) {
  return {
    ...itemColumns,
    latest: {
      id: latest.id,
      versionNo: latest.versionNo,
      state: latest.state,
      authorId: latest.authorId,
      createdAt: latest.createdAt,
      title: latest.title,
    },
  };
}

export const contentRepo = {
  async insertItem(
    t: Tx,
    values: { kind: ItemKind; questionType: QuestionType | null; ownerId: string },
  ): Promise<string> {
    return firstOrThrow(await t.insert(items).values(values).returning({ id: items.id })).id;
  },

  async insertVersion(
    t: Tx,
    values: {
      itemId: string;
      versionNo: number;
      authorId: string;
      body: ItemBody;
      answer: QuestionAnswer | null;
      meta: ItemMeta;
    },
  ): Promise<VersionRow> {
    return asVersion(firstOrThrow(await t.insert(itemVersions).values(values).returning(versionColumns)));
  },

  async getItem(t: Tx, id: string): Promise<ItemRow | undefined> {
    const [row] = await t.select(itemColumns).from(items).where(eq(items.id, id));
    return row;
  },

  async getItemWithLatest(t: Tx, id: string): Promise<ItemWithLatest | undefined> {
    const latest = latestVersions(t);
    const [row] = await t
      .select(withLatestSelect(latest))
      .from(items)
      .innerJoin(latest, eq(latest.itemId, items.id))
      .where(eq(items.id, id));
    return row;
  },

  /** Lists items with their latest version, newest first, using a keyset cursor (createdAt, id). */
  async listItems(
    t: Tx,
    query: ItemListQuery,
    after?: { createdAt: Date; id: string },
  ): Promise<ItemWithLatest[]> {
    const latest = latestVersions(t);
    const filters = [
      query.kind ? eq(items.kind, query.kind) : undefined,
      query.state ? eq(latest.state, query.state) : undefined,
      query.authorId ? eq(latest.authorId, query.authorId) : undefined,
      query.q ? ilike(latest.searchText, `%${escapeLike(query.q)}%`) : undefined,
      after
        ? or(
            sql`${createdMs} < ${after.createdAt.toISOString()}::timestamptz`,
            and(
              sql`${createdMs} = ${after.createdAt.toISOString()}::timestamptz`,
              sql`${items.id} < ${after.id}::uuid`,
            ),
          )
        : undefined,
    ];
    return t
      .select(withLatestSelect(latest))
      .from(items)
      .innerJoin(latest, eq(latest.itemId, items.id))
      .where(and(...filters))
      .orderBy(desc(createdMs), desc(items.id))
      .limit(query.limit + 1);
  },

  async listVersions(t: Tx, itemId: string) {
    return t
      .select({
        id: itemVersions.id,
        versionNo: itemVersions.versionNo,
        state: itemVersions.state,
        authorId: itemVersions.authorId,
        createdAt: itemVersions.createdAt,
      })
      .from(itemVersions)
      .where(eq(itemVersions.itemId, itemId))
      .orderBy(desc(itemVersions.versionNo));
  },

  async getVersion(t: Tx, id: string, lock = false): Promise<VersionRow | undefined> {
    const query = t.select(versionColumns).from(itemVersions).where(eq(itemVersions.id, id));
    const [row] = lock ? await query.for("update") : await query;
    return row ? asVersion(row) : undefined;
  },

  async latestVersionNo(t: Tx, itemId: string): Promise<number> {
    const [row] = await t
      .select({ value: max(itemVersions.versionNo) })
      .from(itemVersions)
      .where(eq(itemVersions.itemId, itemId));
    return row?.value ?? 0;
  },

  async updateVersion(
    t: Tx,
    id: string,
    patch: Partial<{
      body: ItemBody;
      answer: QuestionAnswer | null;
      meta: ItemMeta;
      state: VersionState;
      submittedAt: Date;
      publishedAt: Date;
    }>,
  ): Promise<VersionRow> {
    return asVersion(
      firstOrThrow(
        await t.update(itemVersions).set(patch).where(eq(itemVersions.id, id)).returning(versionColumns),
      ),
    );
  },

  /** Archives whatever version of the item is currently published, other than `exceptId`. */
  async archivePublished(t: Tx, itemId: string, exceptId: string): Promise<void> {
    await t
      .update(itemVersions)
      .set({ state: "archived" })
      .where(
        and(
          eq(itemVersions.itemId, itemId),
          eq(itemVersions.state, "published"),
          ne(itemVersions.id, exceptId),
        ),
      );
  },

  async setItemPublication(
    t: Tx,
    itemId: string,
    publishedVersionId: string | null,
    archivedAt: Date | null,
  ): Promise<void> {
    await t.update(items).set({ publishedVersionId, archivedAt }).where(eq(items.id, itemId));
  },

  async lockItem(t: Tx, itemId: string): Promise<void> {
    await t.execute(sql`select id from items where id = ${itemId} for update`);
  },

  async insertReview(
    t: Tx,
    values: {
      itemVersionId: string;
      reviewerId: string;
      decision: ReviewDecision;
      checklist: Record<string, boolean>;
      comment: string | null;
    },
  ) {
    return firstOrThrow(await t.insert(reviews).values(values).returning());
  },

  listReviews: (t: Tx, versionId: string) =>
    t.select().from(reviews).where(eq(reviews.itemVersionId, versionId)).orderBy(asc(reviews.createdAt)),

  /** Versions waiting for review, oldest submission first, excluding the reviewer's own work. */
  async reviewQueue(t: Tx, reviewerId: string): Promise<ItemWithLatest[]> {
    const latest = latestVersions(t);
    return t
      .select(withLatestSelect(latest))
      .from(items)
      .innerJoin(latest, eq(latest.itemId, items.id))
      .innerJoin(itemVersions, eq(itemVersions.id, latest.id))
      .where(and(eq(latest.state, "in_review"), ne(latest.authorId, reviewerId)))
      .orderBy(asc(itemVersions.submittedAt))
      .limit(200);
  },

  async nextPlacementPosition(t: Tx, nodeId: string): Promise<number> {
    const [row] = await t
      .select({ value: max(placements.position) })
      .from(placements)
      .where(eq(placements.nodeId, nodeId));
    return row?.value === null || row?.value === undefined ? 0 : row.value + 1;
  },

  async insertPlacement(
    t: Tx,
    values: { nodeId: string; itemId: string; role: PlacementRole; position: number },
  ) {
    return firstOrThrow(await t.insert(placements).values(values).returning());
  },

  async deletePlacement(t: Tx, itemId: string, nodeId: string, role: PlacementRole): Promise<boolean> {
    const rows = await t
      .delete(placements)
      .where(and(eq(placements.itemId, itemId), eq(placements.nodeId, nodeId), eq(placements.role, role)))
      .returning({ itemId: placements.itemId });
    return rows.length > 0;
  },

  placementsOfItem: (t: Tx, itemId: string) =>
    t
      .select({
        nodeId: placements.nodeId,
        itemId: placements.itemId,
        role: placements.role,
        position: placements.position,
      })
      .from(placements)
      .where(eq(placements.itemId, itemId))
      .orderBy(asc(placements.role), asc(placements.position)),

  async placementsOfNode(t: Tx, nodeId: string) {
    const latest = latestVersions(t);
    const rows = await t
      .select({
        placement: {
          nodeId: placements.nodeId,
          itemId: placements.itemId,
          role: placements.role,
          position: placements.position,
        },
        item: itemColumns,
        latest: withLatestSelect(latest).latest,
      })
      .from(placements)
      .innerJoin(items, eq(items.id, placements.itemId))
      .innerJoin(latest, eq(latest.itemId, items.id))
      .where(eq(placements.nodeId, nodeId))
      .orderBy(asc(placements.position));
    return rows.map((r) => ({
      ...r.placement,
      item: { ...r.item, latest: r.latest } satisfies ItemWithLatest,
    }));
  },

  /** Item counts per latest-version state, optionally only for one author's latest versions. */
  async countByState(t: Tx, authorId?: string): Promise<Partial<Record<VersionState, number>>> {
    const latest = latestVersions(t);
    const rows = await t
      .select({ state: latest.state, n: count() })
      .from(latest)
      .where(authorId ? eq(latest.authorId, authorId) : undefined)
      .groupBy(latest.state);
    return Object.fromEntries(rows.map((r) => [r.state, r.n]));
  },

  async countReviewQueue(t: Tx, reviewerId: string): Promise<number> {
    const latest = latestVersions(t);
    const [row] = await t
      .select({ n: count() })
      .from(latest)
      .where(and(eq(latest.state, "in_review"), ne(latest.authorId, reviewerId)));
    return row?.n ?? 0;
  },

  /** Inserts many items at once and returns their ids in input order. */
  async insertItems(
    t: Tx,
    values: { kind: ItemKind; questionType: QuestionType | null; ownerId: string }[],
  ): Promise<string[]> {
    const rows = await t.insert(items).values(values).returning({ id: items.id });
    return rows.map((r) => r.id);
  },

  async insertVersions(
    t: Tx,
    values: {
      itemId: string;
      versionNo: number;
      authorId: string;
      state: VersionState;
      submittedAt: Date | null;
      body: ItemBody;
      answer: QuestionAnswer | null;
      meta: ItemMeta;
    }[],
  ): Promise<void> {
    await t.insert(itemVersions).values(values);
  },

  async insertPlacements(
    t: Tx,
    values: { nodeId: string; itemId: string; role: PlacementRole; position: number }[],
  ): Promise<void> {
    if (values.length > 0) await t.insert(placements).values(values);
  },

  /** Highest placement position per node, for appending imported items after existing ones. */
  async maxPlacementPositions(t: Tx, nodeIds: readonly string[]): Promise<Map<string, number>> {
    if (nodeIds.length === 0) return new Map();
    const rows = await t
      .select({ nodeId: placements.nodeId, value: max(placements.position) })
      .from(placements)
      .where(inArray(placements.nodeId, [...nodeIds]))
      .groupBy(placements.nodeId);
    return new Map(rows.map((r) => [r.nodeId, r.value ?? -1]));
  },

  /** Every review decided in [start, end), with the reviewed version and item (C-08). */
  reviewsInPeriod: (t: Tx, start: Date, end: Date) =>
    t
      .select({
        at: reviews.createdAt,
        reviewerId: reviews.reviewerId,
        decision: reviews.decision,
        versionId: itemVersions.id,
        versionNo: itemVersions.versionNo,
        authorId: itemVersions.authorId,
        itemId: items.id,
        kind: items.kind,
        questionType: items.questionType,
        title: sql<string | null>`${itemVersions.meta}->>'title'`,
      })
      .from(reviews)
      .innerJoin(itemVersions, eq(itemVersions.id, reviews.itemVersionId))
      .innerJoin(items, eq(items.id, itemVersions.itemId))
      .where(and(gte(reviews.createdAt, start), lt(reviews.createdAt, end)))
      .orderBy(asc(reviews.createdAt), asc(reviews.id)),

  /** Published, non-archived placements under the given nodes: one row per placement (students). */
  publishedPlacementCounts: (t: Tx, nodeIds: readonly string[]) =>
    nodeIds.length === 0
      ? Promise.resolve([])
      : t
          .select({ nodeId: placements.nodeId, role: placements.role, n: count() })
          .from(placements)
          .innerJoin(items, eq(items.id, placements.itemId))
          .where(
            and(
              inArray(placements.nodeId, [...nodeIds]),
              sql`${items.publishedVersionId} IS NOT NULL`,
              isNull(items.archivedAt),
            ),
          )
          .groupBy(placements.nodeId, placements.role),

  /** The published version of every item placed on a node in the given roles, in teaching order. */
  publishedOnNode: (t: Tx, nodeId: string, roles: readonly PlacementRole[]) =>
    t
      .select({
        itemId: items.id,
        kind: items.kind,
        questionType: items.questionType,
        role: placements.role,
        position: placements.position,
        versionId: itemVersions.id,
        body: itemVersions.body,
        answer: itemVersions.answer,
        meta: itemVersions.meta,
        publishedAt: itemVersions.publishedAt,
      })
      .from(placements)
      .innerJoin(items, eq(items.id, placements.itemId))
      .innerJoin(itemVersions, eq(itemVersions.id, items.publishedVersionId))
      .where(
        and(eq(placements.nodeId, nodeId), inArray(placements.role, [...roles]), isNull(items.archivedAt)),
      )
      .orderBy(asc(placements.position), asc(items.id)),

  /** Published practice questions placed on any of the given nodes (bodies only; keys stay here). */
  publishedPractice: (t: Tx, nodeIds: readonly string[]) =>
    nodeIds.length === 0
      ? Promise.resolve([])
      : t
          .select({
            itemId: items.id,
            versionId: itemVersions.id,
            questionType: items.questionType,
            body: itemVersions.body,
            meta: itemVersions.meta,
            nodeId: placements.nodeId,
            position: placements.position,
          })
          .from(placements)
          .innerJoin(items, eq(items.id, placements.itemId))
          .innerJoin(itemVersions, eq(itemVersions.id, items.publishedVersionId))
          .where(
            and(
              inArray(placements.nodeId, [...nodeIds]),
              eq(placements.role, "practice"),
              eq(items.kind, "question"),
              isNull(items.archivedAt),
            ),
          )
          .orderBy(asc(placements.position), asc(items.id)),

  /** Current published versions of the given question items (for retrying mistakes). */
  publishedQuestions: (t: Tx, itemIds: readonly string[]) =>
    t
      .select({
        itemId: items.id,
        versionId: itemVersions.id,
        questionType: items.questionType,
        body: itemVersions.body,
        meta: itemVersions.meta,
      })
      .from(items)
      .innerJoin(itemVersions, eq(itemVersions.id, items.publishedVersionId))
      .where(
        and(
          inArray(items.id, [...itemIds]),
          eq(items.kind, "question"),
          isNull(items.archivedAt),
          sql`EXISTS (SELECT 1 FROM ${placements} WHERE ${placements.itemId} = ${items.id} AND ${placements.role} = 'practice')`,
        ),
      ),

  /**
   * A question version students may have seen: the published one, or one replaced since (so a
   * student mid-session can still check an answer after a correction is published).
   */
  async answerableVersion(t: Tx, versionId: string) {
    const [row] = await t
      .select({
        questionType: items.questionType,
        archivedAt: items.archivedAt,
        state: itemVersions.state,
        answer: itemVersions.answer,
        meta: itemVersions.meta,
        publishedAt: itemVersions.publishedAt,
      })
      .from(itemVersions)
      .innerJoin(items, eq(items.id, itemVersions.itemId))
      .where(eq(itemVersions.id, versionId));
    return row;
  },

  /** The item a version belongs to, if that version is the one students currently see. */
  async publishedVersionItem(t: Tx, versionId: string): Promise<string | undefined> {
    const [row] = await t
      .select({ itemId: items.id })
      .from(items)
      .where(and(eq(items.publishedVersionId, versionId), isNull(items.archivedAt)));
    return row?.itemId;
  },

  async insertReport(
    t: Tx,
    values: {
      itemId: string;
      itemVersionId: string;
      reporterUserId: string | null;
      reason: ContentReportReasonType;
      note: string | null;
    },
  ): Promise<string> {
    return firstOrThrow(await t.insert(contentReports).values(values).returning({ id: contentReports.id }))
      .id;
  },
};

import type {
  ContentReportReason as ContentReportReasonType,
  ContentReportStatus,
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
import type { Queryable, Tx } from "../../db/client.js";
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
  lastEditedBy: string | null;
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
  lastEditedBy: itemVersions.lastEditedBy,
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

const titleExpr = sql<string | null>`${itemVersions.meta}->>'title'`;
const searchTextExpr = sql<string>`coalesce(${itemVersions.meta}->>'title', '') || ' ' || coalesce(${itemVersions.meta}->>'tags', '')`;

const itemWithLatestSelect = {
  ...itemColumns,
  latest: {
    id: itemVersions.id,
    versionNo: itemVersions.versionNo,
    state: itemVersions.state,
    authorId: itemVersions.authorId,
    createdAt: itemVersions.createdAt,
    title: titleExpr,
  },
};

export const contentRepo = {
  /** Items that have any version using this document file (D-077: imports never repeat). */
  async itemsWithDocument(t: Queryable, assetId: string): Promise<string[]> {
    const rows = await t
      .selectDistinct({ itemId: itemVersions.itemId })
      .from(itemVersions)
      .where(sql`${itemVersions.body}->'document'->>'assetId' = ${assetId}`);
    return rows.map((r) => r.itemId);
  },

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
    const inserted = asVersion(
      firstOrThrow(await t.insert(itemVersions).values(values).returning(versionColumns)),
    );
    await t.update(items).set({ latestVersionId: inserted.id }).where(eq(items.id, values.itemId));
    return inserted;
  },

  async getItem(t: Queryable, id: string): Promise<ItemRow | undefined> {
    const [row] = await t.select(itemColumns).from(items).where(eq(items.id, id));
    return row;
  },

  async getItemWithLatest(t: Queryable, id: string): Promise<ItemWithLatest | undefined> {
    const [row] = await t
      .select(itemWithLatestSelect)
      .from(items)
      .innerJoin(itemVersions, eq(itemVersions.id, items.latestVersionId))
      .where(eq(items.id, id));
    return row;
  },

  /** Lists items with their latest version, newest first, using a keyset cursor (createdAt, id). */
  async listItems(
    t: Queryable,
    query: ItemListQuery,
    after?: { createdAt: Date; id: string },
  ): Promise<ItemWithLatest[]> {
    const filters = [
      query.kind ? eq(items.kind, query.kind) : undefined,
      query.state ? eq(itemVersions.state, query.state) : undefined,
      query.authorId ? eq(itemVersions.authorId, query.authorId) : undefined,
      query.q ? ilike(searchTextExpr, `%${escapeLike(query.q)}%`) : undefined,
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
      .select(itemWithLatestSelect)
      .from(items)
      .innerJoin(itemVersions, eq(itemVersions.id, items.latestVersionId))
      .where(and(...filters))
      .orderBy(desc(createdMs), desc(items.id))
      .limit(query.limit + 1);
  },

  async listVersions(t: Queryable, itemId: string) {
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

  async getVersion(t: Queryable, id: string, lock = false): Promise<VersionRow | undefined> {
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
      lastEditedBy: string | null;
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

  listReviews: (t: Queryable, versionId: string) =>
    t.select().from(reviews).where(eq(reviews.itemVersionId, versionId)).orderBy(asc(reviews.createdAt)),

  /** Versions waiting for review, oldest submission first, excluding anything the reviewer authored or edited. */
  async reviewQueue(t: Queryable, reviewerId: string, kind?: ItemKind): Promise<ItemWithLatest[]> {
    return t
      .select(itemWithLatestSelect)
      .from(items)
      .innerJoin(itemVersions, eq(itemVersions.id, items.latestVersionId))
      .where(
        and(
          eq(itemVersions.state, "in_review"),
          ne(itemVersions.authorId, reviewerId),
          or(isNull(itemVersions.lastEditedBy), ne(itemVersions.lastEditedBy, reviewerId)),
          kind ? eq(items.kind, kind) : undefined,
        ),
      )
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

  placementsOfItem: (t: Queryable, itemId: string) =>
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

  async placementsOfNode(t: Queryable, nodeId: string) {
    const rows = await t
      .select({
        placement: {
          nodeId: placements.nodeId,
          itemId: placements.itemId,
          role: placements.role,
          position: placements.position,
        },
        item: itemColumns,
        latest: itemWithLatestSelect.latest,
      })
      .from(placements)
      .innerJoin(items, eq(items.id, placements.itemId))
      .innerJoin(itemVersions, eq(itemVersions.id, items.latestVersionId))
      .where(eq(placements.nodeId, nodeId))
      .orderBy(asc(placements.position));
    return rows.map((r) => ({
      ...r.placement,
      item: { ...r.item, latest: r.latest } satisfies ItemWithLatest,
    }));
  },

  /** True when any placement references one of the given syllabus nodes (for academics deleteNode). */
  async hasPlacementsInNodes(t: Queryable, nodeIds: readonly string[]): Promise<boolean> {
    if (nodeIds.length === 0) return false;
    const rows = await t
      .select({ itemId: placements.itemId })
      .from(placements)
      .where(inArray(placements.nodeId, [...nodeIds]))
      .limit(1);
    return rows.length > 0;
  },

  /** Item counts per latest-version state, optionally only for one author's latest versions. */
  async countByState(t: Queryable, authorId?: string): Promise<Partial<Record<VersionState, number>>> {
    const rows = await t
      .select({ state: itemVersions.state, n: count() })
      .from(items)
      .innerJoin(itemVersions, eq(itemVersions.id, items.latestVersionId))
      .where(authorId ? eq(itemVersions.authorId, authorId) : undefined)
      .groupBy(itemVersions.state);
    return Object.fromEntries(rows.map((r) => [r.state, r.n]));
  },

  async countReviewQueue(t: Queryable, reviewerId: string): Promise<number> {
    const [row] = await t
      .select({ n: count() })
      .from(items)
      .innerJoin(itemVersions, eq(itemVersions.id, items.latestVersionId))
      .where(
        and(
          eq(itemVersions.state, "in_review"),
          ne(itemVersions.authorId, reviewerId),
          or(isNull(itemVersions.lastEditedBy), ne(itemVersions.lastEditedBy, reviewerId)),
        ),
      );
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

  /** One published, non-archived document and the nodes it is placed on as a resource (D-083). */
  publishedDocument: (t: Queryable, itemId: string) =>
    t
      .select({
        itemId: items.id,
        kind: items.kind,
        questionType: items.questionType,
        role: placements.role,
        nodeId: placements.nodeId,
        versionId: itemVersions.id,
        body: itemVersions.body,
        meta: itemVersions.meta,
        publishedAt: itemVersions.publishedAt,
      })
      .from(items)
      .innerJoin(itemVersions, eq(itemVersions.id, items.publishedVersionId))
      .innerJoin(placements, and(eq(placements.itemId, items.id), eq(placements.role, "resource")))
      .where(and(eq(items.id, itemId), eq(items.kind, "document"), isNull(items.archivedAt)))
      .orderBy(asc(placements.position), asc(placements.nodeId)),

  /** Every published document with each of its placements, for file search (D-085). */
  publishedDocuments: (t: Queryable) =>
    t
      .select({
        itemId: items.id,
        versionId: itemVersions.id,
        nodeId: placements.nodeId,
        body: itemVersions.body,
        meta: itemVersions.meta,
        publishedAt: itemVersions.publishedAt,
      })
      .from(items)
      .innerJoin(itemVersions, eq(itemVersions.id, items.publishedVersionId))
      .innerJoin(placements, and(eq(placements.itemId, items.id), eq(placements.role, "resource")))
      .where(and(eq(items.kind, "document"), isNull(items.archivedAt)))
      .orderBy(asc(items.id), asc(placements.position), asc(placements.nodeId)),

  /** Every published document placement, for the sitemap: (item, node) pairs. */
  publishedDocumentPlacements: (t: Queryable) =>
    t
      .selectDistinct({
        itemId: items.id,
        nodeId: placements.nodeId,
        title: sql<string | null>`${itemVersions.meta}->>'title'`,
        publishedAt: itemVersions.publishedAt,
      })
      .from(items)
      .innerJoin(placements, and(eq(placements.itemId, items.id), eq(placements.role, "resource")))
      .innerJoin(itemVersions, eq(itemVersions.id, items.publishedVersionId))
      .where(
        and(
          eq(items.kind, "document"),
          sql`${items.publishedVersionId} IS NOT NULL`,
          isNull(items.archivedAt),
        ),
      )
      .orderBy(asc(items.id)),

  /** Published, non-archived placements under the given nodes: one row per placement (students). */
  publishedPlacementCounts: (t: Queryable, nodeIds: readonly string[]) =>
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
  publishedOnNode: (t: Queryable, nodeId: string, roles: readonly PlacementRole[]) =>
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
  publishedPractice: (t: Queryable, nodeIds: readonly string[]) =>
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

  /**
   * The question bank under some places, light enough for thousands of questions (D-138): which
   * question, where it sits and the author's difficulty, without bodies or answers.
   */
  practiceCandidates: (t: Queryable, nodeIds: readonly string[]) =>
    nodeIds.length === 0
      ? Promise.resolve([])
      : t
          .select({
            itemId: items.id,
            nodeId: placements.nodeId,
            difficulty: sql<number | null>`(${itemVersions.meta}->>'difficulty')::int`,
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
  publishedQuestions: (t: Queryable, itemIds: readonly string[]) =>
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

  /** Candidate questions (with type, difficulty, and marks) for the Question Paper Generator. */
  paperCandidates: (t: Queryable, nodeIds: readonly string[]) =>
    nodeIds.length === 0
      ? Promise.resolve([])
      : t
          .select({
            itemId: items.id,
            nodeId: placements.nodeId,
            questionType: items.questionType,
            difficulty: sql<number | null>`(${itemVersions.meta}->>'difficulty')::int`,
            marks: sql<string | null>`(${itemVersions.meta}->>'marks')`,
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

  /** Full published question payloads including answer keys & marking schemes (for teacher papers). */
  publishedQuestionsWithAnswers: (t: Queryable, itemIds: readonly string[]) =>
    itemIds.length === 0
      ? Promise.resolve([])
      : t
          .select({
            itemId: items.id,
            versionId: itemVersions.id,
            questionType: items.questionType,
            body: itemVersions.body,
            answer: itemVersions.answer,
            meta: itemVersions.meta,
          })
          .from(items)
          .innerJoin(itemVersions, eq(itemVersions.id, items.publishedVersionId))
          .where(and(inArray(items.id, [...itemIds]), eq(items.kind, "question"), isNull(items.archivedAt))),

  /**
   * A question version students may have seen: the published one, or one replaced since (so a
   * student mid-session can still check an answer after a correction is published).
   */
  async answerableVersion(t: Queryable, versionId: string) {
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

  /** Batch-loads answerable versions for atomic mock paper submission grading. */
  async answerableVersions(t: Queryable, versionIds: readonly string[]) {
    if (versionIds.length === 0) return [];
    return t
      .select({
        versionId: itemVersions.id,
        itemId: items.id,
        questionType: items.questionType,
        archivedAt: items.archivedAt,
        state: itemVersions.state,
        answer: itemVersions.answer,
        meta: itemVersions.meta,
        publishedAt: itemVersions.publishedAt,
      })
      .from(itemVersions)
      .innerJoin(items, eq(items.id, itemVersions.itemId))
      .where(inArray(itemVersions.id, [...versionIds]));
  },

  /** Metadata, placements, and published payloads of specific items for mock assembly and delivery. */
  async itemsSummaryForMock(t: Queryable, itemIds: readonly string[]) {
    if (itemIds.length === 0) return [];
    const base = await t
      .select({
        itemId: items.id,
        kind: items.kind,
        questionType: items.questionType,
        publishedVersionId: items.publishedVersionId,
        archivedAt: items.archivedAt,
        latestVersionId: itemVersions.id,
        latestTitle: titleExpr,
      })
      .from(items)
      .innerJoin(itemVersions, eq(itemVersions.id, items.latestVersionId))
      .where(inArray(items.id, [...itemIds]));

    const versionIds = Array.from(
      new Set(
        base.flatMap((b) => [b.latestVersionId, ...(b.publishedVersionId ? [b.publishedVersionId] : [])]),
      ),
    );
    const versions =
      versionIds.length === 0
        ? []
        : await t
            .select({
              id: itemVersions.id,
              body: itemVersions.body,
              answer: itemVersions.answer,
              meta: itemVersions.meta,
              publishedAt: itemVersions.publishedAt,
            })
            .from(itemVersions)
            .where(inArray(itemVersions.id, versionIds));

    const itemPlacements = await t
      .select({ itemId: placements.itemId, nodeId: placements.nodeId })
      .from(placements)
      .where(inArray(placements.itemId, [...itemIds]))
      .orderBy(asc(placements.position));

    return { base, versions, itemPlacements };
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

  listReports: (t: Queryable, status: ContentReportStatus | undefined, limit: number) =>
    t
      .select({
        id: contentReports.id,
        itemId: contentReports.itemId,
        itemVersionId: contentReports.itemVersionId,
        itemKind: items.kind,
        itemTitle: sql<string | null>`${itemVersions.meta}->>'title'`,
        versionNo: itemVersions.versionNo,
        reason: contentReports.reason,
        note: contentReports.note,
        status: contentReports.status,
        resolvedBy: contentReports.resolvedBy,
        resolvedAt: contentReports.resolvedAt,
        createdAt: contentReports.createdAt,
      })
      .from(contentReports)
      .innerJoin(items, eq(items.id, contentReports.itemId))
      .innerJoin(itemVersions, eq(itemVersions.id, contentReports.itemVersionId))
      .where(status ? eq(contentReports.status, status) : undefined)
      .orderBy(desc(contentReports.createdAt))
      .limit(limit),

  async getReportDetail(t: Queryable, id: string) {
    const [row] = await t
      .select({
        id: contentReports.id,
        itemId: contentReports.itemId,
        itemVersionId: contentReports.itemVersionId,
        itemKind: items.kind,
        itemTitle: sql<string | null>`${itemVersions.meta}->>'title'`,
        versionNo: itemVersions.versionNo,
        reason: contentReports.reason,
        note: contentReports.note,
        status: contentReports.status,
        resolvedBy: contentReports.resolvedBy,
        resolvedAt: contentReports.resolvedAt,
        createdAt: contentReports.createdAt,
      })
      .from(contentReports)
      .innerJoin(items, eq(items.id, contentReports.itemId))
      .innerJoin(itemVersions, eq(itemVersions.id, contentReports.itemVersionId))
      .where(eq(contentReports.id, id));
    return row;
  },

  async updateReportStatus(
    t: Tx,
    id: string,
    status: ContentReportStatus,
    resolvedBy: string | null,
    resolvedAt: Date | null,
  ): Promise<boolean> {
    const rows = await t
      .update(contentReports)
      .set({ status, resolvedBy, resolvedAt })
      .where(eq(contentReports.id, id))
      .returning({ id: contentReports.id });
    return rows.length > 0;
  },

  async countReportsByStatus(t: Queryable): Promise<Partial<Record<ContentReportStatus, number>>> {
    const rows = await t
      .select({ status: contentReports.status, n: count() })
      .from(contentReports)
      .groupBy(contentReports.status);
    return Object.fromEntries(rows.map((r) => [r.status, r.n]));
  },
};

import { randomUUID } from "node:crypto";
import {
  answerFits,
  type CheckAnswer,
  type CheckResult,
  type ContentReportCounts,
  type ContentReportDetail,
  type ContentReportQuery,
  type ContributionLine,
  type ContributionQuery,
  type ContributionReport,
  type ContributorSummary,
  type CreateContentReport,
  type CreateItem,
  type CreatePlacement,
  type ImportQuestionsRequest,
  type ImportQuestionsResult,
  type ItemBody,
  type ItemCounts,
  type ItemDetail,
  type ItemKind,
  type ItemList,
  type ItemListQuery,
  type ItemMeta,
  type ItemSummary,
  type ItemVersion,
  markAnswer,
  type NodeCounts,
  type NodePlacement,
  type Placement,
  type PlacementRole,
  type PracticeQuestion,
  type PublishedItem,
  periodBounds,
  type QuestionAnswer,
  type QuestionType,
  REPORT_TIMEZONE,
  type Review,
  type SubmitReview,
  submitProblems,
  type UpdateContentReport,
  type UpdateVersion,
  VersionState,
} from "@elearning/contracts";
import { z } from "zod";
import type { Database, Queryable, Tx } from "../../db/client.js";
import type { AuthUser, StaffRole } from "../../lib/auth.js";
import {
  AppError,
  badRequest,
  conflict,
  forbidden,
  isForeignKeyViolation,
  isUniqueViolation,
  notFound,
} from "../../lib/errors.js";
import type { UserRef } from "../identity/service.js";
import { recordAudit, recordAuditBatch } from "../ops/audit.js";
import { type ItemWithLatest, contentRepo as repo, type VersionRow } from "./repo.js";
import { decide, type WorkflowAction } from "./workflow.js";

export const CONTENT_CREATORS: readonly StaffRole[] = ["author", "teacher", "academic_admin", "owner"];
export const REPORT_TRIAGERS: readonly StaffRole[] = [
  "reviewer",
  "teacher",
  "academic_admin",
  "support",
  "owner",
];

const iso = (d: Date) => d.toISOString();
const isoOrNull = (d: Date | null) => (d ? d.toISOString() : null);

export function toVersion(row: VersionRow): ItemVersion {
  return {
    id: row.id,
    itemId: row.itemId,
    versionNo: row.versionNo,
    state: row.state,
    body: row.body,
    answer: row.answer,
    meta: row.meta,
    authorId: row.authorId,
    submittedAt: isoOrNull(row.submittedAt),
    publishedAt: isoOrNull(row.publishedAt),
    createdAt: iso(row.createdAt),
    updatedAt: iso(row.updatedAt),
  };
}

export function toSummary(row: ItemWithLatest): ItemSummary {
  return {
    id: row.id,
    kind: row.kind,
    questionType: row.questionType,
    ownerId: row.ownerId,
    publishedVersionId: row.publishedVersionId,
    archivedAt: isoOrNull(row.archivedAt),
    latest: { ...row.latest, createdAt: iso(row.latest.createdAt) },
  };
}

const encodeCursor = (row: ItemWithLatest) =>
  Buffer.from(`${iso(row.createdAt)}|${row.id}`).toString("base64url");
function decodeCursor(cursor: string): { createdAt: Date; id: string } {
  const [time, id] = Buffer.from(cursor, "base64url").toString().split("|");
  const createdAt = new Date(time ?? "");
  if (!id || !z.uuid().safeParse(id).success || Number.isNaN(createdAt.getTime())) {
    throw badRequest("invalid_cursor", "Invalid cursor");
  }
  return { createdAt, id };
}

/** Throws the HTTP error that matches a workflow refusal. */
function enforce(action: WorkflowAction, version: VersionRow, actor: AuthUser) {
  const decision = decide(action, version, actor);
  if (decision.ok) return decision.next;
  if (decision.code === "invalid_transition") throw conflict("invalid_transition", decision.reason);
  throw new AppError(403, decision.code, decision.reason);
}

function requireRole(actor: AuthUser, roles: readonly StaffRole[]) {
  if (!actor.roles.some((r) => roles.includes(r))) throw forbidden();
}

/** Content module: items, versions, the editorial workflow and placements (C-02–C-06). */
export interface ContentDeps {
  /** Academics: node codes to ids within a curriculum. */
  resolveNodeCodes: (curriculumId: string, codes: readonly string[]) => Promise<Map<string, string>>;
  /** Identity: names and emails of people. */
  usersByIds: (ids: readonly string[]) => Promise<UserRef[]>;
  /** Academics: readable labels for nodes, such as "SEE (2078) › Maths › Sets". */
  describeNodes?: (ids: readonly string[]) => Promise<Map<string, string>>;
  /** Media: the true size and page count of an uploaded PDF, or null if there is none (D-076). */
  documentFacts?: (assetId: string) => Promise<{ bytes: number; pages: number } | null>;
}

export const REPORT_VIEWERS: readonly StaffRole[] = ["academic_admin", "owner"];

/** One published file's place, with what its readable address and sitemap entry need (D-137). */
export interface PublishedPlacement {
  itemId: string;
  nodeId: string;
  title: string | null;
  publishedAt: Date | null;
}

export function createContentService(db: Database, deps: ContentDeps) {
  const tx = <T>(work: (t: Tx) => Promise<T>): Promise<T> => db.orm.transaction(work);

  async function requireVersion(t: Queryable, id: string, lock = false) {
    const version = await repo.getVersion(t, id, lock);
    if (!version) throw notFound("Version");
    return version;
  }

  async function requireItem(t: Queryable, id: string) {
    const item = await repo.getItem(t, id);
    if (!item) throw notFound("Item");
    return item;
  }

  function checkAnswerMatches(questionType: string | null, answer: CreateItem["answer"] | undefined) {
    if (answer === undefined || answer === null) return;
    if (questionType === null) throw badRequest("answer_not_allowed", "Only questions have answers");
    if (answer.type !== questionType)
      throw badRequest("answer_type_mismatch", `Answer must be of type ${questionType}`);
  }

  /**
   * Only documents carry a file, and its size and page count always come from the stored upload,
   * never from the client (D-076).
   */
  async function checkedBody<B extends CreateItem["body"] | undefined>(kind: string, body: B): Promise<B> {
    if (!body?.document) return body;
    if (kind !== "document") throw badRequest("document_not_allowed", "Only documents have a file");
    const facts = await deps.documentFacts?.(body.document.assetId);
    if (!facts) throw badRequest("invalid_document_file", "Upload the PDF again; the file was not found");
    return { ...body, document: { ...body.document, ...facts } };
  }

  return {
    /** Creates an item with its first draft version, authored by the actor. */
    createItem: (actor: AuthUser, input: CreateItem): Promise<ItemVersion> =>
      tx(async (t) => {
        requireRole(actor, CONTENT_CREATORS);
        checkAnswerMatches(input.questionType, input.answer);
        const body = await checkedBody(input.kind, input.body);
        const itemId = await repo.insertItem(t, {
          kind: input.kind,
          questionType: input.questionType,
          ownerId: actor.id,
        });
        const version = await repo.insertVersion(t, {
          itemId,
          versionNo: 1,
          authorId: actor.id,
          body,
          answer: input.answer,
          meta: input.meta,
        });
        await recordAudit(t, {
          actorUserId: actor.id,
          action: "item.create",
          targetType: "item",
          targetId: itemId,
        });
        return toVersion(version);
      }),

    listItems: async (query: ItemListQuery): Promise<ItemList> => {
      const rows = await repo.listItems(db.orm, query, query.cursor ? decodeCursor(query.cursor) : undefined);
      const page = rows.slice(0, query.limit);
      const last = page.at(-1);
      return {
        items: page.map(toSummary),
        nextCursor: rows.length > query.limit && last ? encodeCursor(last) : null,
      };
    },

    getItem: async (id: string): Promise<ItemDetail> => {
      const item = await repo.getItemWithLatest(db.orm, id);
      if (!item) throw notFound("Item");
      const versions = await repo.listVersions(db.orm, id);
      return {
        item: toSummary(item),
        versions: versions.map((v) => ({ ...v, createdAt: iso(v.createdAt) })),
      };
    },

    getVersion: async (id: string): Promise<ItemVersion> => toVersion(await requireVersion(db.orm, id)),

    updateVersion: (actor: AuthUser, id: string, input: UpdateVersion): Promise<ItemVersion> =>
      tx(async (t) => {
        const version = await requireVersion(t, id, true);
        enforce("edit", version, actor);
        const item = await requireItem(t, version.itemId);
        checkAnswerMatches(item.questionType, input.answer);
        const body = await checkedBody(item.kind, input.body);
        const patch = {
          ...(body !== undefined ? { body } : {}),
          ...(input.answer !== undefined ? { answer: input.answer } : {}),
          ...(input.meta !== undefined ? { meta: input.meta } : {}),
          lastEditedBy: actor.id,
        };
        const updated = await repo.updateVersion(t, id, patch);
        await recordAudit(t, {
          actorUserId: actor.id,
          action: "version.edit",
          targetType: "item_version",
          targetId: id,
          metadata: { fields: Object.keys(patch) },
        });
        return toVersion(updated);
      }),

    /** Submits a complete version for review; incomplete versions are refused with the list of problems. */
    submit: (actor: AuthUser, id: string): Promise<ItemVersion> =>
      tx(async (t) => {
        const version = await requireVersion(t, id, true);
        const next = enforce("submit", version, actor);
        const item = await requireItem(t, version.itemId);
        const problems = submitProblems(
          item.kind,
          item.questionType,
          version.body,
          version.answer,
          version.meta,
        );
        if (problems.length > 0) throw badRequest("incomplete_item", problems.join("; "));
        const updated = await repo.updateVersion(t, id, { state: next, submittedAt: new Date() });
        await recordAudit(t, {
          actorUserId: actor.id,
          action: "version.submit",
          targetType: "item_version",
          targetId: id,
        });
        return toVersion(updated);
      }),

    /** Records a review decision; the database also refuses self-review (two-person rule). */
    review: (actor: AuthUser, id: string, input: SubmitReview): Promise<ItemVersion> =>
      tx(async (t) => {
        const version = await requireVersion(t, id, true);
        const action = input.decision === "approve" ? "approve" : "request_changes";
        const next = enforce(action, version, actor);
        if (action === "request_changes" && !input.comment) {
          throw badRequest("comment_required", "Explain what needs to change");
        }
        await repo.insertReview(t, {
          itemVersionId: id,
          reviewerId: actor.id,
          decision: input.decision,
          checklist: input.checklist,
          comment: input.comment ?? null,
        });
        const updated = await repo.updateVersion(t, id, { state: next });
        await recordAudit(t, {
          actorUserId: actor.id,
          action: `version.${action}`,
          targetType: "item_version",
          targetId: id,
        });
        return toVersion(updated);
      }),

    listReviews: async (id: string): Promise<Review[]> => {
      await requireVersion(db.orm, id);
      const rows = await repo.listReviews(db.orm, id);
      return rows.map((r) => ({ ...r, createdAt: iso(r.createdAt) }));
    },

    /** Work waiting for this reviewer, oldest first, optionally one kind (documents arrive in bulk, D-077). */
    reviewQueue: async (actor: AuthUser, kind?: ItemKind): Promise<ItemSummary[]> =>
      (await repo.reviewQueue(db.orm, actor.id, kind)).map(toSummary),

    /** Publishes an approved version; the previously published version is archived. Students always see one. */
    publish: (actor: AuthUser, id: string): Promise<ItemVersion> =>
      tx(async (t) => {
        const version = await requireVersion(t, id, true);
        const next = enforce("publish", version, actor);
        await repo.lockItem(t, version.itemId);
        await repo.archivePublished(t, version.itemId, id);
        const updated = await repo.updateVersion(t, id, { state: next, publishedAt: new Date() });
        await repo.setItemPublication(t, version.itemId, id, null);
        await recordAudit(t, {
          actorUserId: actor.id,
          action: "version.publish",
          targetType: "item_version",
          targetId: id,
        });
        return toVersion(updated);
      }),

    /** Withdraws an item from students by archiving its published version. */
    archiveItem: (actor: AuthUser, itemId: string): Promise<ItemSummary> =>
      tx(async (t) => {
        await repo.lockItem(t, itemId);
        const item = await requireItem(t, itemId);
        if (!item.publishedVersionId)
          throw conflict("not_published", "Only a published item can be archived");
        const version = await requireVersion(t, item.publishedVersionId, true);
        const next = enforce("archive", version, actor);
        await repo.updateVersion(t, version.id, { state: next });
        await repo.setItemPublication(t, itemId, null, new Date());
        await recordAudit(t, {
          actorUserId: actor.id,
          action: "item.archive",
          targetType: "item",
          targetId: itemId,
        });
        const summary = await repo.getItemWithLatest(t, itemId);
        if (!summary) throw notFound("Item");
        return toSummary(summary);
      }),

    /** Starts a new draft from the item's latest version (for corrections after publishing). */
    newVersion: (actor: AuthUser, itemId: string): Promise<ItemVersion> =>
      tx(async (t) => {
        requireRole(actor, CONTENT_CREATORS);
        await repo.lockItem(t, itemId);
        await requireItem(t, itemId);
        const latestNo = await repo.latestVersionNo(t, itemId);
        const versions = await repo.listVersions(t, itemId);
        const latest = versions.find((v) => v.versionNo === latestNo);
        if (!latest) throw notFound("Version");
        if (latest.state !== "published" && latest.state !== "archived") {
          throw conflict("version_in_progress", "This item already has a version in progress");
        }
        const source = await requireVersion(t, latest.id);
        try {
          const created = await repo.insertVersion(t, {
            itemId,
            versionNo: latestNo + 1,
            authorId: actor.id,
            body: source.body,
            answer: source.answer,
            meta: source.meta,
          });
          await recordAudit(t, {
            actorUserId: actor.id,
            action: "version.create",
            targetType: "item_version",
            targetId: created.id,
            metadata: { from: source.id },
          });
          return toVersion(created);
        } catch (error) {
          if (isUniqueViolation(error))
            throw conflict("version_in_progress", "This item already has a version in progress");
          throw error;
        }
      }),

    /** Items that already use this document file, so a bulk import can skip it (D-077). */
    itemsWithDocument: (assetId: string): Promise<string[]> => repo.itemsWithDocument(db.orm, assetId),

    /** Places an item under a syllabus node (reuse without copying). */
    place: (actor: AuthUser, itemId: string, input: CreatePlacement): Promise<Placement> =>
      tx(async (t) => {
        requireRole(actor, CONTENT_CREATORS);
        const item = await requireItem(t, itemId);
        // A file is listed as a resource, and only files are (D-076).
        if ((item.kind === "document") !== (input.role === "resource")) {
          throw badRequest(
            "invalid_role",
            item.kind === "document" ? "Place a document as a resource" : "Only documents are resources",
          );
        }
        try {
          const position = input.position ?? (await repo.nextPlacementPosition(t, input.nodeId));
          const row = await repo.insertPlacement(t, {
            itemId,
            nodeId: input.nodeId,
            role: input.role,
            position,
          });
          await recordAudit(t, {
            actorUserId: actor.id,
            action: "placement.create",
            targetType: "item",
            targetId: itemId,
            metadata: { nodeId: input.nodeId, role: input.role },
          });
          return row;
        } catch (error) {
          if (isUniqueViolation(error))
            throw conflict("already_placed", "The item is already placed there in that role");
          if (isForeignKeyViolation(error)) throw badRequest("invalid_node", "Node does not exist");
          throw error;
        }
      }),

    unplace: (actor: AuthUser, itemId: string, nodeId: string, role: PlacementRole): Promise<void> =>
      tx(async (t) => {
        requireRole(actor, CONTENT_CREATORS);
        if (!(await repo.deletePlacement(t, itemId, nodeId, role))) throw notFound("Placement");
        await recordAudit(t, {
          actorUserId: actor.id,
          action: "placement.delete",
          targetType: "item",
          targetId: itemId,
          metadata: { nodeId, role },
        });
      }),

    placementsOfItem: async (itemId: string): Promise<Placement[]> => {
      await requireItem(db.orm, itemId);
      const rows = await repo.placementsOfItem(db.orm, itemId);
      const labels = (await deps.describeNodes?.(rows.map((r) => r.nodeId))) ?? new Map<string, string>();
      return rows.map((r) => {
        const nodeLabel = labels.get(r.nodeId);
        return nodeLabel ? { ...r, nodeLabel } : r;
      });
    },

    placementsOfNode: async (nodeId: string): Promise<NodePlacement[]> =>
      (await repo.placementsOfNode(db.orm, nodeId)).map((p) => ({ ...p, item: toSummary(p.item) })),

    hasPlacementsInNodes: (nodeIds: readonly string[]): Promise<boolean> =>
      repo.hasPlacementsInNodes(db.orm, nodeIds),

    /** Counts for list tabs and the Studio home. */
    counts: async (actor: AuthUser): Promise<ItemCounts> => {
      const fill = (partial: Partial<Record<VersionState, number>>) =>
        Object.fromEntries(VersionState.options.map((s) => [s, partial[s] ?? 0])) as Record<
          VersionState,
          number
        >;
      const [all, mine, reviewQueue] = await Promise.all([
        repo.countByState(db.orm),
        repo.countByState(db.orm, actor.id),
        repo.countReviewQueue(db.orm, actor.id),
      ]);
      return { all: fill(all), mine: fill(mine), reviewQueue };
    },

    /**
     * Imports questions from a spreadsheet (C-11) in one transaction: either every row is created
     * or none is. Rows become drafts owned by the importer; with `submitForReview`, complete rows
     * go straight to review (a second person must still approve them). Errors name rows by their
     * 1-based position in `rows`.
     */
    importQuestions: async (
      actor: AuthUser,
      input: ImportQuestionsRequest,
    ): Promise<ImportQuestionsResult> => {
      requireRole(actor, CONTENT_CREATORS);
      const codes = [...new Set(input.rows.flatMap((r) => (r.topicCode ? [r.topicCode] : [])))];
      if (codes.length > 0 && !input.curriculumId) {
        throw badRequest("curriculum_required", "Choose the curriculum that the topic codes belong to");
      }
      const nodeIds =
        codes.length > 0 && input.curriculumId
          ? await deps.resolveNodeCodes(input.curriculumId, codes)
          : new Map<string, string>();
      const errors: { row: number; message: string }[] = [];
      input.rows.forEach((r, i) => {
        if (r.answer.type !== r.questionType)
          errors.push({ row: i + 1, message: `Answer must be of type ${r.questionType}` });
        if (r.topicCode && !nodeIds.has(r.topicCode))
          errors.push({ row: i + 1, message: `No topic with code "${r.topicCode}" in this curriculum` });
      });
      if (errors.length > 0) {
        throw new AppError(400, "invalid_import", `${errors.length} problem(s) in the import`, errors);
      }

      return tx(async (t) => {
        const batchId = randomUUID();
        const now = new Date();
        const itemIds = await repo.insertItems(
          t,
          input.rows.map((r) => ({
            kind: "question" as const,
            questionType: r.questionType,
            ownerId: actor.id,
          })),
        );
        let submitted = 0;
        await repo.insertVersions(
          t,
          input.rows.map((r, i) => {
            const complete =
              input.submitForReview &&
              submitProblems("question", r.questionType, r.body, r.answer, r.meta).length === 0;
            if (complete) submitted += 1;
            return {
              itemId: itemIds[i] as string,
              versionNo: 1,
              authorId: actor.id,
              state: complete ? ("in_review" as const) : ("draft" as const),
              submittedAt: complete ? now : null,
              body: r.body,
              answer: r.answer,
              meta: r.meta,
            };
          }),
        );

        const positions = await repo.maxPlacementPositions(t, [...nodeIds.values()]);
        const placementRows = input.rows.flatMap((r, i) => {
          const nodeId = r.topicCode ? nodeIds.get(r.topicCode) : undefined;
          if (!nodeId) return [];
          const position = (positions.get(nodeId) ?? -1) + 1;
          positions.set(nodeId, position);
          return [{ nodeId, itemId: itemIds[i] as string, role: "practice" as const, position }];
        });
        try {
          await repo.insertPlacements(t, placementRows);
        } catch (error) {
          if (isForeignKeyViolation(error))
            throw conflict("node_removed", "A topic was deleted during the import; try again");
          throw error;
        }

        await recordAuditBatch(t, [
          ...itemIds.map((itemId) => ({
            actorUserId: actor.id,
            action: "item.import",
            targetType: "item",
            targetId: itemId,
            metadata: { batchId },
          })),
          {
            actorUserId: actor.id,
            action: "import.questions",
            targetType: "import_batch",
            targetId: batchId,
            metadata: { created: itemIds.length, submitted, placed: placementRows.length },
          },
        ]);
        return { batchId, created: itemIds.length, submitted, placed: placementRows.length, itemIds };
      });
    },

    /**
     * Contributor records for payment (C-08). An approved unit is a version a person wrote that a
     * reviewer approved within the period; corrections (version 2+) are counted separately.
     */
    contributions: async (actor: AuthUser, query: ContributionQuery): Promise<ContributionReport> => {
      requireRole(actor, REPORT_VIEWERS);
      const { start, end } = periodBounds(query);
      // The report contains staff names and emails, so every view or export is audited (O-04).
      const rows = await tx(async (t) => {
        await recordAudit(t, {
          actorUserId: actor.id,
          action: "report.contributions",
          targetType: "report",
          targetId: `${query.from}..${query.to}`,
          metadata: { from: query.from, to: query.to },
        });
        return repo.reviewsInPeriod(t, start, end);
      });
      const people = await deps.usersByIds([...new Set(rows.flatMap((r) => [r.reviewerId, r.authorId]))]);
      const byId = new Map(people.map((p) => [p.id, p]));
      const nameOf = (id: string) => byId.get(id)?.name ?? "Unknown";

      const summaries = new Map<string, ContributorSummary>();
      const summary = (id: string): ContributorSummary => {
        let s = summaries.get(id);
        if (!s) {
          s = {
            userId: id,
            name: nameOf(id),
            email: byId.get(id)?.email ?? "",
            approvedUnits: 0,
            approvedNew: 0,
            approvedCorrections: 0,
            approvedQuestions: 0,
            approvedLessons: 0,
            approvedNotes: 0,
            reviewsApproved: 0,
            reviewsChangesRequested: 0,
          };
          summaries.set(id, s);
        }
        return s;
      };

      const lines: ContributionLine[] = [];
      for (const r of rows) {
        const base = {
          at: iso(r.at),
          itemId: r.itemId,
          versionId: r.versionId,
          versionNo: r.versionNo,
          kind: r.kind,
          questionType: r.questionType,
          title: r.title,
          decision: r.decision,
        };
        const reviewer = summary(r.reviewerId);
        if (r.decision === "approve") reviewer.reviewsApproved += 1;
        else reviewer.reviewsChangesRequested += 1;
        lines.push({ ...base, role: "reviewer", userId: r.reviewerId, name: reviewer.name });

        if (r.decision === "approve") {
          const author = summary(r.authorId);
          author.approvedUnits += 1;
          if (r.versionNo === 1) author.approvedNew += 1;
          else author.approvedCorrections += 1;
          if (r.kind === "question") author.approvedQuestions += 1;
          else if (r.kind === "lesson") author.approvedLessons += 1;
          else author.approvedNotes += 1;
          lines.push({ ...base, role: "author", userId: r.authorId, name: author.name });
        }
      }
      const contributors = [...summaries.values()].sort(
        (a, b) => b.approvedUnits - a.approvedUnits || a.name.localeCompare(b.name),
      );
      return { from: query.from, to: query.to, timezone: REPORT_TIMEZONE, contributors, lines };
    },

    // ── Student-facing reads (published content only) ──────────────────────────

    /** Direct counts of published material per node, by placement role. */
    publishedCounts: async (nodeIds: readonly string[]): Promise<Map<string, NodeCounts>> => {
      const counts = new Map<string, NodeCounts>();
      for (const row of await repo.publishedPlacementCounts(db.orm, nodeIds)) {
        const c = counts.get(row.nodeId) ?? { lessons: 0, notes: 0, examples: 0, practice: 0, resources: 0 };
        if (row.role === "lesson") c.lessons += row.n;
        else if (row.role === "note") c.notes += row.n;
        else if (row.role === "example") c.examples += row.n;
        else if (row.role === "resource") c.resources += row.n;
        else c.practice += row.n;
        counts.set(row.nodeId, c);
      }
      return counts;
    },

    /**
     * Lessons, then worked examples, then notes, then files placed on a node, as students see them. Practice
     * items are left out: their answer keys must never reach the page before an attempt (M3).
     */
    publishedOnNode: async (nodeId: string): Promise<PublishedItem[]> => {
      const rows = await repo.publishedOnNode(db.orm, nodeId, ["lesson", "example", "note", "resource"]);
      const order: Record<string, number> = { lesson: 0, example: 1, note: 2, resource: 3 };
      return rows
        .sort((a, b) => (order[a.role] ?? 9) - (order[b.role] ?? 9))
        .map((r) => ({
          itemId: r.itemId,
          versionId: r.versionId,
          kind: r.kind,
          questionType: r.questionType,
          role: r.role,
          body: r.body as ItemBody,
          meta: r.meta as ItemMeta,
          answer: r.role === "example" ? ((r.answer as QuestionAnswer | null) ?? null) : null,
          publishedAt: (r.publishedAt ?? new Date(0)).toISOString(),
        }));
    },

    /**
     * One published document with the nodes it is placed on (D-083), or null when it is not
     * published, archived, not a document, or placed nowhere (students cannot reach it).
     */
    publishedDocument: async (itemId: string): Promise<{ item: PublishedItem; nodeIds: string[] } | null> => {
      const rows = await repo.publishedDocument(db.orm, itemId);
      const first = rows[0];
      if (!first) return null;
      return {
        item: {
          itemId: first.itemId,
          versionId: first.versionId,
          kind: first.kind,
          questionType: first.questionType,
          role: first.role,
          body: first.body as ItemBody,
          meta: first.meta as ItemMeta,
          answer: null,
          publishedAt: (first.publishedAt ?? new Date(0)).toISOString(),
        },
        nodeIds: [...new Set(rows.map((r) => r.nodeId))],
      };
    },

    /** Every published document, with the nodes it is placed on in placement order (D-085). */
    publishedDocuments: async (): Promise<
      {
        itemId: string;
        versionId: string;
        body: ItemBody;
        meta: ItemMeta;
        publishedAt: string;
        nodeIds: string[];
      }[]
    > => {
      const byItem = new Map<
        string,
        {
          itemId: string;
          versionId: string;
          body: ItemBody;
          meta: ItemMeta;
          publishedAt: string;
          nodeIds: string[];
        }
      >();
      for (const row of await repo.publishedDocuments(db.orm)) {
        const doc = byItem.get(row.itemId);
        if (doc) doc.nodeIds.push(row.nodeId);
        else
          byItem.set(row.itemId, {
            itemId: row.itemId,
            versionId: row.versionId,
            body: row.body as ItemBody,
            meta: row.meta as ItemMeta,
            publishedAt: (row.publishedAt ?? new Date(0)).toISOString(),
            nodeIds: [row.nodeId],
          });
      }
      return [...byItem.values()];
    },

    /** (item, node) pairs for every published document, for the sitemap (D-083). */
    publishedDocumentPlacements: (): Promise<PublishedPlacement[]> =>
      repo.publishedDocumentPlacements(db.orm),

    /** Records a student's mistake report against the exact published version they saw (H-01). */
    createReport: (input: CreateContentReport, reporterUserId: string | null): Promise<{ id: string }> =>
      tx(async (t) => {
        const itemId = await repo.publishedVersionItem(t, input.itemVersionId);
        if (!itemId) throw notFound("Published content");
        const id = await repo.insertReport(t, {
          itemId,
          itemVersionId: input.itemVersionId,
          reporterUserId,
          reason: input.reason,
          note: input.note ? input.note : null,
        });
        return { id };
      }),

    /** Lists student mistake reports for Studio triage (C-10). */
    listReports: async (query: ContentReportQuery): Promise<ContentReportDetail[]> => {
      const rows = await repo.listReports(db.orm, query.status, query.limit);
      return rows.map((r) => ({
        ...r,
        resolvedAt: isoOrNull(r.resolvedAt),
        createdAt: iso(r.createdAt),
      }));
    },

    reportCounts: async (): Promise<ContentReportCounts> => {
      const partial = await repo.countReportsByStatus(db.orm);
      return {
        open: partial.open ?? 0,
        confirmed: partial.confirmed ?? 0,
        rejected: partial.rejected ?? 0,
        resolved: partial.resolved ?? 0,
      };
    },

    triageReport: (actor: AuthUser, id: string, input: UpdateContentReport): Promise<ContentReportDetail> =>
      tx(async (t) => {
        requireRole(actor, REPORT_TRIAGERS);
        const isReopen = input.status === "open";
        const updated = await repo.updateReportStatus(
          t,
          id,
          input.status,
          isReopen ? null : actor.id,
          isReopen ? null : new Date(),
        );
        if (!updated) throw notFound("Content report");
        await recordAudit(t, {
          actorUserId: actor.id,
          action: "report.triage",
          targetType: "content_report",
          targetId: id,
          metadata: { status: input.status },
        });
        const row = await repo.getReportDetail(t, id);
        if (!row) throw notFound("Content report");
        return {
          ...row,
          resolvedAt: isoOrNull(row.resolvedAt),
          createdAt: iso(row.createdAt),
        };
      }),

    // ── Practice (P-01–P-04) ───────────────────────────────────────────────────

    /** Published practice questions on the given nodes, without answer keys. */
    practiceOnNodes: async (nodeIds: readonly string[]): Promise<PracticeQuestion[]> =>
      (await repo.publishedPractice(db.orm, nodeIds)).flatMap((r) =>
        r.questionType
          ? [
              {
                itemId: r.itemId,
                versionId: r.versionId,
                questionType: r.questionType,
                body: r.body as ItemBody,
                meta: r.meta as ItemMeta,
                nodeId: r.nodeId,
              },
            ]
          : [],
      ),

    /** The light question bank under some places, for smart tests (D-138). */
    practiceCandidates: async (
      nodeIds: readonly string[],
    ): Promise<{ itemId: string; nodeId: string; level: number | undefined }[]> =>
      (await repo.practiceCandidates(db.orm, nodeIds)).map((r) => ({
        itemId: r.itemId,
        nodeId: r.nodeId,
        level: r.difficulty !== null && r.difficulty >= 1 && r.difficulty <= 5 ? r.difficulty : undefined,
      })),

    /** Current versions of specific questions (retrying mistakes), keeping the requested order. */
    practiceByItems: async (itemIds: readonly string[]): Promise<Omit<PracticeQuestion, "nodeId">[]> => {
      const rows = await repo.publishedQuestions(db.orm, itemIds);
      const byId = new Map(rows.map((r) => [r.itemId, r]));
      return itemIds.flatMap((id) => {
        const r = byId.get(id);
        return r?.questionType
          ? [
              {
                itemId: r.itemId,
                versionId: r.versionId,
                questionType: r.questionType,
                body: r.body as ItemBody,
                meta: r.meta as ItemMeta,
              },
            ]
          : [];
      });
    },

    /** Candidate metadata for Question Paper Generator selection. */
    paperCandidates: async (nodeIds: readonly string[]) =>
      (await repo.paperCandidates(db.orm, nodeIds)).flatMap((r) =>
        r.questionType
          ? [
              {
                itemId: r.itemId,
                nodeId: r.nodeId,
                questionType: r.questionType,
                level:
                  r.difficulty !== null && r.difficulty >= 1 && r.difficulty <= 5 ? r.difficulty : undefined,
                marks: r.marks !== null && Number.isFinite(Number(r.marks)) ? Number(r.marks) : undefined,
              },
            ]
          : [],
      ),

    /** Full published questions with answer keys & marking schemes for printable teacher papers. */
    paperQuestionsByItems: async (itemIds: readonly string[]) => {
      const rows = await repo.publishedQuestionsWithAnswers(db.orm, itemIds);
      const byId = new Map(rows.map((r) => [r.itemId, r]));
      return itemIds.flatMap((id) => {
        const r = byId.get(id);
        return r?.questionType && r.answer
          ? [
              {
                itemId: r.itemId,
                versionId: r.versionId,
                questionType: r.questionType,
                body: r.body as ItemBody,
                answer: r.answer as QuestionAnswer,
                meta: r.meta as ItemMeta,
              },
            ]
          : [];
      });
    },

    /** Marks one answer and reveals the key with its explanations (P-02, P-04). */
    checkAnswer: async (input: CheckAnswer): Promise<CheckResult> => {
      const v = await repo.answerableVersion(db.orm, input.versionId);
      // Only versions of non-archived items that were ever shown to students; drafts and reviews stay private.
      const seen =
        v &&
        v.archivedAt === null &&
        (v.state === "published" || (v.state === "archived" && v.publishedAt !== null));
      if (!v || !seen || !v.questionType || !v.answer) throw notFound("Question");
      if (!answerFits(v.questionType, input.answer)) {
        throw badRequest("answer_type_mismatch", `This question needs a ${v.questionType} answer`);
      }
      const key = v.answer as QuestionAnswer;
      return { ...markAnswer(key, input.answer, (v.meta as ItemMeta).marks), answer: key };
    },

    /** Item summaries + current published question payloads for mock paper validation and delivery. */
    itemsForMock: async (itemIds: readonly string[]) => {
      const res = await repo.itemsSummaryForMock(db.orm, itemIds);
      if (Array.isArray(res)) return [];
      const versionById = new Map(res.versions.map((v) => [v.id, v]));
      const nodesByItem = new Map<string, string[]>();
      for (const p of res.itemPlacements) {
        const list = nodesByItem.get(p.itemId);
        if (list) list.push(p.nodeId);
        else nodesByItem.set(p.itemId, [p.nodeId]);
      }
      return res.base.map((b) => {
        const latest = versionById.get(b.latestVersionId);
        const pub =
          b.publishedVersionId && b.archivedAt === null ? versionById.get(b.publishedVersionId) : undefined;
        const activeMeta = ((pub ?? latest)?.meta ?? {}) as ItemMeta;
        return {
          itemId: b.itemId,
          kind: b.kind,
          questionType: b.questionType,
          title: b.latestTitle,
          marks: activeMeta.marks ?? null,
          published: Boolean(pub),
          nodeIds: nodesByItem.get(b.itemId) ?? [],
          publishedVersion: pub
            ? {
                versionId: pub.id,
                body: pub.body as ItemBody,
                meta: pub.meta as ItemMeta,
                answer: (pub.answer as QuestionAnswer | null) ?? null,
              }
            : null,
        };
      });
    },

    /** Grades a batch of mock answers atomically against answerable question versions. */
    gradeAnswerableVersions: async (versionIds: readonly string[]) => {
      const rows = await repo.answerableVersions(db.orm, versionIds);
      return new Map(
        rows
          .filter(
            (v) =>
              v.archivedAt === null &&
              (v.state === "published" || (v.state === "archived" && v.publishedAt !== null)) &&
              v.questionType !== null &&
              v.answer !== null,
          )
          .map((v) => [
            v.versionId,
            {
              itemId: v.itemId,
              questionType: v.questionType as QuestionType,
              answer: v.answer as QuestionAnswer,
              marks: (v.meta as ItemMeta).marks,
            },
          ]),
      );
    },
  };
}

export type ContentService = ReturnType<typeof createContentService>;

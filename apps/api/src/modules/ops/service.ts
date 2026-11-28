import {
  type AuditLogListResponse,
  type AuditLogQuery,
  type CompanyOverview,
  type CreatePlatformNotice,
  type PlatformNotice,
  type StaffRole,
  StaffRole as StaffRoleSchema,
  type UpdatePlatformNotice,
} from "@elearning/contracts";
import { desc, eq } from "drizzle-orm";
import type { Database } from "../../db/client.js";
import { platformNotices } from "../../db/schema/index.js";
import type { AuthUser } from "../../lib/auth.js";
import { notFound } from "../../lib/errors.js";
import { recordAudit } from "./audit.js";

function toNotice(row: typeof platformNotices.$inferSelect): PlatformNotice {
  return {
    id: row.id,
    titleNe: row.titleNe,
    titleEn: row.titleEn,
    bodyNe: row.bodyNe,
    bodyEn: row.bodyEn,
    tone: row.tone,
    active: row.active,
    createdBy: row.createdBy,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

/** Company operations, KPI overview, security audit logs, and notices service. */
export function createOpsService(db: Database) {
  return {
    async companyOverview(): Promise<CompanyOverview> {
      const [learnerRow] = await db.sql<
        {
          total: number;
          active_7d: number;
          minors_pending: number;
        }[]
      >`
        SELECT
          COUNT(*)::int AS total,
          COUNT(*) FILTER (
            WHERE EXISTS (
              SELECT 1 FROM learner_sessions ls
              WHERE ls.user_id = u.id AND ls.started_at >= now() - interval '7 days'
            )
          )::int AS active_7d,
          COUNT(*) FILTER (
            WHERE p.birth_year IS NOT NULL
              AND (EXTRACT(YEAR FROM now())::int - p.birth_year) < 16
              AND NOT EXISTS (
                SELECT 1 FROM consents c
                WHERE c.user_id = u.id AND c.kind = 'parental' AND c.revoked_at IS NULL
              )
          )::int AS minors_pending
        FROM users u
        LEFT JOIN profiles p ON p.user_id = u.id
        WHERE NOT EXISTS (SELECT 1 FROM staff_roles sr WHERE sr.user_id = u.id)
      `;

      const [learningRow] = await db.sql<
        {
          total_sessions: number;
          total_responses: number;
          avg_accuracy_pct: number | null;
        }[]
      >`
        SELECT
          (SELECT COUNT(*)::int FROM learner_sessions) AS total_sessions,
          (SELECT COUNT(*)::int FROM learner_responses) AS total_responses,
          (
            SELECT CASE WHEN SUM(max_score_x2) > 0
              THEN ROUND(SUM(score_x2)::numeric * 100 / SUM(max_score_x2))::int
              ELSE NULL END
            FROM learner_responses
          ) AS avg_accuracy_pct
      `;

      const [contentRow] = await db.sql<
        {
          published_lessons: number;
          published_questions: number;
          published_mocks: number;
          in_review: number;
          open_reports: number;
        }[]
      >`
        SELECT
          COUNT(*) FILTER (WHERE i.archived_at IS NULL AND i.published_version_id IS NOT NULL AND i.kind IN ('lesson', 'note'))::int AS published_lessons,
          COUNT(*) FILTER (WHERE i.archived_at IS NULL AND i.published_version_id IS NOT NULL AND i.kind = 'question')::int AS published_questions,
          (SELECT COUNT(*)::int FROM mock_papers WHERE state = 'published') AS published_mocks,
          COUNT(*) FILTER (WHERE iv.state = 'in_review')::int AS in_review,
          (SELECT COUNT(*)::int FROM content_reports WHERE status = 'open') AS open_reports
        FROM items i
        LEFT JOIN item_versions iv ON iv.id = i.latest_version_id
      `;

      const [staffSummary] = await db.sql<
        {
          total: number;
          active: number;
          suspended: number;
        }[]
      >`
        SELECT
          COUNT(*)::int AS total,
          COUNT(*) FILTER (WHERE u.suspended_at IS NULL)::int AS active,
          COUNT(*) FILTER (WHERE u.suspended_at IS NOT NULL)::int AS suspended
        FROM users u
        WHERE EXISTS (SELECT 1 FROM staff_roles sr WHERE sr.user_id = u.id)
      `;

      const roleRows = await db.sql<{ role: StaffRole; cnt: number }[]>`
        SELECT sr.role, COUNT(DISTINCT sr.user_id)::int AS cnt
        FROM staff_roles sr
        GROUP BY sr.role
      `;

      const byRole = Object.fromEntries(StaffRoleSchema.options.map((r) => [r, 0])) as Record<
        StaffRole,
        number
      >;
      for (const rr of roleRows) {
        if (rr.role in byRole) byRole[rr.role] = Number(rr.cnt);
      }

      const programRows = await db.sql<
        {
          code: string;
          name_en: string;
          subjects: number;
          chapters: number;
          published_items: number;
          published_mocks: number;
        }[]
      >`
        SELECT
          p.code,
          p.name_en,
          COUNT(DISTINCT sn.id) FILTER (WHERE sn.kind = 'subject')::int AS subjects,
          COUNT(DISTINCT sn.id) FILTER (WHERE sn.kind = 'chapter')::int AS chapters,
          (
            SELECT COUNT(DISTINCT pl.item_id)::int
            FROM placements pl
            INNER JOIN nodes sn2 ON sn2.id = pl.node_id
            INNER JOIN items it ON it.id = pl.item_id AND it.published_version_id IS NOT NULL AND it.archived_at IS NULL
            WHERE sn2.curriculum_id = c.id
          ) AS published_items,
          (
            SELECT COUNT(*)::int
            FROM mock_papers mp
            INNER JOIN exams ex ON ex.id = mp.exam_id
            WHERE ex.program_id = p.id AND mp.state = 'published'
          ) AS published_mocks
        FROM programs p
        INNER JOIN curricula c ON c.program_id = p.id AND c.status = 'active'
        LEFT JOIN nodes sn ON sn.curriculum_id = c.id
        GROUP BY p.id, p.code, p.name_en, c.id
        ORDER BY p.code ASC
      `;

      return {
        learners: {
          total: Number(learnerRow?.total ?? 0),
          active7d: Number(learnerRow?.active_7d ?? 0),
          minorsRequiringConsent: Number(learnerRow?.minors_pending ?? 0),
        },
        learning: {
          totalSessions: Number(learningRow?.total_sessions ?? 0),
          totalResponses: Number(learningRow?.total_responses ?? 0),
          avgAccuracyPct:
            learningRow?.avg_accuracy_pct === null || learningRow?.avg_accuracy_pct === undefined
              ? null
              : Number(learningRow.avg_accuracy_pct),
        },
        content: {
          publishedLessons: Number(contentRow?.published_lessons ?? 0),
          publishedQuestions: Number(contentRow?.published_questions ?? 0),
          publishedMocks: Number(contentRow?.published_mocks ?? 0),
          inReview: Number(contentRow?.in_review ?? 0),
          openMistakeReports: Number(contentRow?.open_reports ?? 0),
        },
        staff: {
          total: Number(staffSummary?.total ?? 0),
          active: Number(staffSummary?.active ?? 0),
          suspended: Number(staffSummary?.suspended ?? 0),
          byRole,
        },
        programs: programRows.map((p) => ({
          code: p.code,
          nameEn: p.name_en,
          subjects: Number(p.subjects),
          chapters: Number(p.chapters),
          publishedItems: Number(p.published_items),
          publishedMocks: Number(p.published_mocks),
        })),
      };
    },

    async listAuditLogs(query: AuditLogQuery): Promise<AuditLogListResponse> {
      const search = query.q?.trim().toLowerCase() ?? "";
      const hasSearch = search.length > 0;
      const likeSearch = `%${search}%`;
      const prefix = query.actionPrefix?.trim() ?? "";
      const hasPrefix = prefix.length > 0;
      const likePrefix = `${prefix}%`;

      const rows = await db.sql<
        {
          id: string;
          action: string;
          target_type: string;
          target_id: string | null;
          actor_id: string | null;
          actor_name: string | null;
          actor_email: string | null;
          metadata: Record<string, unknown> | string;
          at: Date | string;
          total_count: number;
        }[]
      >`
        SELECT
          al.id,
          al.action,
          al.target_type,
          al.target_id,
          al.actor_user_id AS actor_id,
          u.name AS actor_name,
          u.email AS actor_email,
          al.metadata,
          al.at,
          COUNT(*) OVER()::int AS total_count
        FROM audit_log al
        LEFT JOIN users u ON u.id = al.actor_user_id
        WHERE (${!hasPrefix} OR al.action LIKE ${likePrefix})
          AND (${!hasSearch} OR lower(al.action) LIKE ${likeSearch}
            OR lower(al.target_type) LIKE ${likeSearch}
            OR lower(COALESCE(al.target_id, '')) LIKE ${likeSearch}
            OR lower(COALESCE(u.name, '')) LIKE ${likeSearch}
            OR lower(COALESCE(u.email, '')) LIKE ${likeSearch})
        ORDER BY al.at DESC
        LIMIT ${query.limit}
        OFFSET ${query.offset}
      `;

      const total = rows[0] ? Number(rows[0].total_count) : 0;
      return {
        items: rows.map((r) => ({
          id: r.id,
          action: r.action,
          targetType: r.target_type,
          targetId: r.target_id,
          actorId: r.actor_id,
          actorName: r.actor_name,
          actorEmail: r.actor_email,
          metadata:
            typeof r.metadata === "string"
              ? (JSON.parse(r.metadata) as Record<string, unknown>)
              : (r.metadata ?? {}),
          at: r.at instanceof Date ? r.at.toISOString() : new Date(r.at).toISOString(),
        })),
        total,
      };
    },

    async listNotices(): Promise<PlatformNotice[]> {
      const rows = await db.orm
        .select()
        .from(platformNotices)
        .orderBy(desc(platformNotices.active), desc(platformNotices.createdAt));
      return rows.map(toNotice);
    },

    async listActiveNotices(): Promise<PlatformNotice[]> {
      const rows = await db.orm
        .select()
        .from(platformNotices)
        .where(eq(platformNotices.active, true))
        .orderBy(desc(platformNotices.createdAt))
        .limit(5);
      return rows.map(toNotice);
    },

    async createNotice(actor: AuthUser, input: CreatePlatformNotice): Promise<PlatformNotice> {
      return db.orm.transaction(async (tx) => {
        const [row] = await tx
          .insert(platformNotices)
          .values({
            titleNe: input.titleNe,
            titleEn: input.titleEn,
            bodyNe: input.bodyNe,
            bodyEn: input.bodyEn,
            tone: input.tone,
            active: input.active,
            createdBy: actor.id,
          })
          .returning();
        if (!row) throw new Error("platform notice insert failed");
        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "notice.created",
          targetType: "notice",
          targetId: row.id,
          metadata: { titleEn: row.titleEn, tone: row.tone, active: row.active },
        });
        return toNotice(row);
      });
    },

    async updateNotice(actor: AuthUser, id: string, input: UpdatePlatformNotice): Promise<PlatformNotice> {
      return db.orm.transaction(async (tx) => {
        const [row] = await tx
          .update(platformNotices)
          .set({ ...input, updatedAt: new Date() })
          .where(eq(platformNotices.id, id))
          .returning();
        if (!row) throw notFound("Notice");
        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "notice.updated",
          targetType: "notice",
          targetId: row.id,
          metadata: { active: row.active, tone: row.tone },
        });
        return toNotice(row);
      });
    },

    async deleteNotice(actor: AuthUser, id: string): Promise<void> {
      await db.orm.transaction(async (tx) => {
        const deleted = await tx
          .delete(platformNotices)
          .where(eq(platformNotices.id, id))
          .returning({ id: platformNotices.id });
        if (deleted.length === 0) throw notFound("Notice");
        await recordAudit(tx, {
          actorUserId: actor.id,
          action: "notice.deleted",
          targetType: "notice",
          targetId: id,
        });
      });
    },
  };
}

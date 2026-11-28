import { z } from "zod";
import { StaffRole } from "./identity.js";

/** Executive company-wide KPI & curriculum readiness overview (Admin OS). */
export const CompanyProgramOverview = z.object({
  code: z.string(),
  nameEn: z.string(),
  subjects: z.number().int().nonnegative(),
  chapters: z.number().int().nonnegative(),
  publishedItems: z.number().int().nonnegative(),
  publishedMocks: z.number().int().nonnegative(),
});
export type CompanyProgramOverview = z.infer<typeof CompanyProgramOverview>;

export const CompanyOverview = z.object({
  learners: z.object({
    total: z.number().int().nonnegative(),
    active7d: z.number().int().nonnegative(),
    minorsRequiringConsent: z.number().int().nonnegative(),
  }),
  learning: z.object({
    totalSessions: z.number().int().nonnegative(),
    totalResponses: z.number().int().nonnegative(),
    avgAccuracyPct: z.number().int().min(0).max(100).nullable(),
  }),
  content: z.object({
    publishedLessons: z.number().int().nonnegative(),
    publishedQuestions: z.number().int().nonnegative(),
    publishedMocks: z.number().int().nonnegative(),
    inReview: z.number().int().nonnegative(),
    openMistakeReports: z.number().int().nonnegative(),
  }),
  staff: z.object({
    total: z.number().int().nonnegative(),
    active: z.number().int().nonnegative(),
    suspended: z.number().int().nonnegative(),
    byRole: z.record(StaffRole, z.number().int().nonnegative()),
  }),
  programs: z.array(CompanyProgramOverview),
});
export type CompanyOverview = z.infer<typeof CompanyOverview>;

/** Searchable security & operations audit trail entry. */
export const AuditLogQuery = z.object({
  q: z.string().trim().max(120).optional(),
  actionPrefix: z.string().trim().max(64).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  offset: z.coerce.number().int().min(0).default(0),
});
export type AuditLogQuery = z.infer<typeof AuditLogQuery>;

export const AuditLogRecord = z.object({
  id: z.uuid(),
  action: z.string(),
  targetType: z.string(),
  targetId: z.string().nullable(),
  actorId: z.uuid().nullable(),
  actorName: z.string().nullable(),
  actorEmail: z.string().nullable(),
  metadata: z.record(z.string(), z.unknown()),
  at: z.iso.datetime(),
});
export type AuditLogRecord = z.infer<typeof AuditLogRecord>;

export const AuditLogListResponse = z.object({
  items: z.array(AuditLogRecord),
  total: z.number().int().nonnegative(),
});
export type AuditLogListResponse = z.infer<typeof AuditLogListResponse>;

/** Runtime HTTP telemetry & TTL sweep shapes matching `/v1/studio/ops/*`. */
export const RuntimeMetricsSnapshot = z.object({
  uptimeSec: z.number(),
  inFlight: z.number().int(),
  totalRequests: z.number().int(),
  slowRequests: z.number().int(),
  statusClasses: z.object({
    "2xx": z.number().int(),
    "3xx": z.number().int(),
    "4xx": z.number().int(),
    "5xx": z.number().int(),
  }),
  latencyMs: z.object({
    sampleCount: z.number().int(),
    p50: z.number(),
    p95: z.number(),
    p99: z.number(),
    max: z.number(),
  }),
  memoryMb: z.object({
    rss: z.number(),
    heapUsed: z.number(),
  }),
});
export type RuntimeMetricsSnapshot = z.infer<typeof RuntimeMetricsSnapshot>;

export const MaintenanceSweepResult = z.object({
  idempotencyKeys: z.number().int(),
  rateLimitBuckets: z.number().int(),
  sessions: z.number().int(),
  verifications: z.number().int(),
  durationMs: z.number(),
});
export type MaintenanceSweepResult = z.infer<typeof MaintenanceSweepResult>;

/** Bilingual company announcements / platform notices. */
export const NoticeTone = z.enum(["info", "warning", "success"]);
export type NoticeTone = z.infer<typeof NoticeTone>;

export const PlatformNotice = z.object({
  id: z.uuid(),
  titleNe: z.string(),
  titleEn: z.string(),
  bodyNe: z.string(),
  bodyEn: z.string(),
  tone: NoticeTone,
  active: z.boolean(),
  createdBy: z.uuid().nullable(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});
export type PlatformNotice = z.infer<typeof PlatformNotice>;

export const CreatePlatformNotice = z.object({
  titleNe: z.string().trim().min(2).max(160),
  titleEn: z.string().trim().min(2).max(160),
  bodyNe: z.string().trim().min(2).max(1000),
  bodyEn: z.string().trim().min(2).max(1000),
  tone: NoticeTone.default("info"),
  active: z.boolean().default(true),
});
export type CreatePlatformNotice = z.infer<typeof CreatePlatformNotice>;

export const UpdatePlatformNotice = z.object({
  titleNe: z.string().trim().min(2).max(160).optional(),
  titleEn: z.string().trim().min(2).max(160).optional(),
  bodyNe: z.string().trim().min(2).max(1000).optional(),
  bodyEn: z.string().trim().min(2).max(1000).optional(),
  tone: NoticeTone.optional(),
  active: z.boolean().optional(),
});
export type UpdatePlatformNotice = z.infer<typeof UpdatePlatformNotice>;

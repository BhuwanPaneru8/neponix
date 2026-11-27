import { z } from "zod";
import { ItemKind, QuestionType, ReviewDecision } from "./content.js";

/**
 * Contributor records (C-08): who authored and reviewed what, and approved units per period,
 * exportable for payment. Periods are whole days in Nepal time (UTC+05:45).
 */

export const REPORT_TIMEZONE = "Asia/Kathmandu";
const NEPAL_OFFSET = "+05:45";
const DAY_MS = 86_400_000;

const Period = z.object({ from: z.iso.date(), to: z.iso.date() });

const checkPeriod = <T extends z.ZodType<{ from: string; to: string }>>(schema: T) =>
  schema
    .refine((q) => q.from <= q.to, { message: "from must be on or before to", path: ["to"] })
    .refine((q) => periodBounds(q).end.getTime() - periodBounds(q).start.getTime() <= 367 * DAY_MS, {
      message: "the period can be at most one year",
      path: ["to"],
    });

export const ContributionQuery = checkPeriod(Period);
export type ContributionQuery = z.infer<typeof ContributionQuery>;

/** CSV export: one row per person ("summary") or per authored or reviewed version ("lines"). */
export const ContributionCsvQuery = checkPeriod(
  Period.extend({ view: z.enum(["summary", "lines"]).default("summary") }),
);
export type ContributionCsvQuery = z.infer<typeof ContributionCsvQuery>;

/** Start (inclusive) and end (exclusive) instants of a period of Nepal calendar days. */
export function periodBounds(q: { from: string; to: string }): { start: Date; end: Date } {
  const start = new Date(`${q.from}T00:00:00${NEPAL_OFFSET}`);
  const end = new Date(new Date(`${q.to}T00:00:00${NEPAL_OFFSET}`).getTime() + DAY_MS);
  return { start, end };
}

export const ContributorSummary = z.object({
  userId: z.uuid(),
  name: z.string(),
  email: z.string(),
  /** Versions this person wrote that were approved in the period: the payable unit. */
  approvedUnits: z.number().int(),
  approvedNew: z.number().int(),
  approvedCorrections: z.number().int(),
  approvedQuestions: z.number().int(),
  approvedLessons: z.number().int(),
  approvedNotes: z.number().int(),
  reviewsApproved: z.number().int(),
  reviewsChangesRequested: z.number().int(),
});
export type ContributorSummary = z.infer<typeof ContributorSummary>;

export const ContributionLine = z.object({
  at: z.iso.datetime(),
  role: z.enum(["author", "reviewer"]),
  userId: z.uuid(),
  name: z.string(),
  itemId: z.uuid(),
  versionId: z.uuid(),
  versionNo: z.number().int(),
  kind: ItemKind,
  questionType: QuestionType.nullable(),
  title: z.string().nullable(),
  decision: ReviewDecision,
});
export type ContributionLine = z.infer<typeof ContributionLine>;

export const ContributionReport = z.object({
  from: z.iso.date(),
  to: z.iso.date(),
  timezone: z.literal(REPORT_TIMEZONE),
  contributors: z.array(ContributorSummary),
  lines: z.array(ContributionLine),
});
export type ContributionReport = z.infer<typeof ContributionReport>;

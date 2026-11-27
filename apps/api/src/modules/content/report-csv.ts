import { type ContributionReport, toCsv } from "@elearning/contracts";

/** Kathmandu local time for spreadsheets ("2026-11-25 14:05"), since payment periods are local days. */
const nepalTime = (iso: string) =>
  new Date(new Date(iso).getTime() + (5 * 60 + 45) * 60_000).toISOString().slice(0, 16).replace("T", " ");

/** The contributor report as CSV: one row per person, or one row per authored or reviewed version. */
export function contributionsCsv(report: ContributionReport, view: "summary" | "lines"): string {
  if (view === "lines") {
    return toCsv([
      ["Time (Nepal)", "Person", "Role", "Decision", "Kind", "Question type", "Title", "Version", "Item ID"],
      ...report.lines.map((l) => [
        nepalTime(l.at),
        l.name,
        l.role,
        l.decision === "approve" ? "approved" : "changes requested",
        l.kind,
        l.questionType ?? "",
        l.title ?? "",
        l.versionNo,
        l.itemId,
      ]),
    ]);
  }
  return toCsv([
    [
      "Name",
      "Email",
      "Approved units",
      "New items",
      "Corrections",
      "Questions",
      "Lessons",
      "Notes",
      "Reviews: approved",
      "Reviews: changes requested",
      "Period",
    ],
    ...report.contributors.map((c) => [
      c.name,
      c.email,
      c.approvedUnits,
      c.approvedNew,
      c.approvedCorrections,
      c.approvedQuestions,
      c.approvedLessons,
      c.approvedNotes,
      c.reviewsApproved,
      c.reviewsChangesRequested,
      `${report.from} to ${report.to} (Nepal time)`,
    ]),
  ]);
}

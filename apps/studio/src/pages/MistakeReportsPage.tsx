import type { ContentReportReason, ContentReportStatus } from "@elearning/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Flag, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { api } from "../api/studio.js";
import { useMe } from "../auth/useMe.js";
import { useToast } from "../components/feedback.js";
import { Button, Card, EmptyState, ErrorNote, Loading, PageHeader, Segmented } from "../components/ui.js";
import { can } from "../lib/permissions.js";

const REASON_LABELS: Record<ContentReportReason, string> = {
  wrong_answer: "Wrong answer",
  unclear: "Hard to understand",
  typo: "Typo",
  broken_media: "Broken media",
  other: "Other",
};

const STATUS_LABELS: Record<ContentReportStatus, string> = {
  open: "Open",
  confirmed: "Confirmed",
  resolved: "Resolved",
  rejected: "Rejected",
};

type Filter = ContentReportStatus | "all";

/**
 * Student-submitted mistake reports triage queue (C-10, H-01). Reviewers and support can confirm,
 * jump straight to the reported item to start a correction, and mark reports resolved.
 */
export function MistakeReportsPage() {
  const me = useMe();
  const toast = useToast();
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<Filter>("open");
  const status = filter === "all" ? undefined : filter;

  const reports = useQuery({
    queryKey: ["content-reports", filter],
    queryFn: () => api.contentReports(status),
  });
  const counts = useQuery({
    queryKey: ["content-report-counts"],
    queryFn: api.contentReportCounts,
    enabled: can.triageReports(me),
  });

  const triage = useMutation({
    mutationFn: ({ id, next }: { id: string; next: ContentReportStatus }) => api.triageReport(id, next),
    onSuccess: async (updated) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["content-reports"] }),
        queryClient.invalidateQueries({ queryKey: ["content-report-counts"] }),
      ]);
      toast(`Marked report as ${STATUS_LABELS[updated.status].toLowerCase()}`);
    },
  });

  const editable = can.triageReports(me);
  const openCount = counts.data?.open;

  return (
    <div className="page">
      <PageHeader
        title="Mistake reports"
        subtitle="Reports sent by students from lessons and practice questions. Inspect the item, start a correction if needed, then mark resolved."
      />
      <div className="toolbar">
        <Segmented<Filter>
          label="Report status"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "open", label: openCount !== undefined ? `Open (${openCount})` : "Open" },
            { value: "confirmed", label: "Confirmed" },
            { value: "resolved", label: "Resolved" },
            { value: "rejected", label: "Rejected" },
            { value: "all", label: "All" },
          ]}
        />
      </div>

      <ErrorNote error={reports.error ?? triage.error} />
      {reports.isPending ? <Loading rows={5} /> : null}
      {reports.data && reports.data.length === 0 ? (
        <EmptyState icon={Flag} title="No reports in this view">
          Student reports for typos, wrong answers, or broken diagrams appear here.
        </EmptyState>
      ) : null}

      {reports.data && reports.data.length > 0 ? (
        <Card bodyClassName="">
          <table className="table">
            <thead>
              <tr>
                <th>Content item</th>
                <th>Reason</th>
                <th>Note</th>
                <th>Status</th>
                <th>Reported</th>
                {editable ? <th aria-label="Actions" /> : null}
              </tr>
            </thead>
            <tbody>
              {reports.data.map((r) => (
                <tr key={r.id}>
                  <td>
                    <Link to={`/items/${r.itemId}`} style={{ fontWeight: 500 }}>
                      {r.itemTitle ?? "Untitled item"}
                    </Link>
                    <div className="subtle">
                      {r.itemKind} · v{r.versionNo}
                    </div>
                  </td>
                  <td>{REASON_LABELS[r.reason]}</td>
                  <td style={{ maxWidth: 280 }}>{r.note ?? <span className="subtle">–</span>}</td>
                  <td>
                    <span
                      className={`badge badge--${r.status === "resolved" ? "published" : r.status === "confirmed" ? "approved" : r.status === "rejected" ? "archived" : "in_review"}`}
                    >
                      {STATUS_LABELS[r.status]}
                    </span>
                  </td>
                  <td className="subtle">{r.createdAt.slice(0, 10)}</td>
                  {editable ? (
                    <td>
                      <div className="row" style={{ justifyContent: "flex-end" }}>
                        {r.status === "open" ? (
                          <Button
                            size="sm"
                            icon={Check}
                            loading={triage.isPending && triage.variables?.id === r.id}
                            onClick={() => triage.mutate({ id: r.id, next: "confirmed" })}
                          >
                            Confirm
                          </Button>
                        ) : null}
                        {r.status === "open" || r.status === "confirmed" ? (
                          <Button
                            size="sm"
                            variant="primary"
                            icon={Check}
                            loading={triage.isPending && triage.variables?.id === r.id}
                            onClick={() => triage.mutate({ id: r.id, next: "resolved" })}
                          >
                            Resolve
                          </Button>
                        ) : null}
                        {r.status === "open" || r.status === "confirmed" ? (
                          <Button
                            size="sm"
                            variant="ghost"
                            icon={X}
                            loading={triage.isPending && triage.variables?.id === r.id}
                            onClick={() => triage.mutate({ id: r.id, next: "rejected" })}
                          >
                            Reject
                          </Button>
                        ) : null}
                        {r.status === "resolved" || r.status === "rejected" ? (
                          <Button
                            size="sm"
                            variant="ghost"
                            icon={RotateCcw}
                            loading={triage.isPending && triage.variables?.id === r.id}
                            onClick={() => triage.mutate({ id: r.id, next: "open" })}
                          >
                            Reopen
                          </Button>
                        ) : null}
                      </div>
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      ) : null}
    </div>
  );
}

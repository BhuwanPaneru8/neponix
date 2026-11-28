import { useQuery } from "@tanstack/react-query";
import { RefreshCw, ScrollText, Search } from "lucide-react";
import { useState } from "react";
import { api } from "../api/studio.js";
import { useMe } from "../auth/useMe.js";
import { Alert, Button, EmptyState, ErrorNote, Loading, PageHeader, TimeAgo } from "../components/ui.js";
import { can } from "../lib/permissions.js";

const ACTION_GROUPS = [
  { value: "", label: "All actions" },
  { value: "auth.", label: "Auth & sign-ins" },
  { value: "staff.", label: "Staff & RBAC changes" },
  { value: "item.", label: "Content workflow" },
  { value: "report.", label: "Mistake report triage" },
  { value: "notice.", label: "Platform notices" },
  { value: "consent.", label: "Minors consent" },
];

export function AuditLogPage() {
  const me = useMe();
  const [q, setQ] = useState("");
  const [actionPrefix, setActionPrefix] = useState("");

  const auditQuery = useQuery({
    queryKey: ["ops-audit", q, actionPrefix],
    queryFn: () =>
      api.opsAudit({
        ...(q.trim() ? { q: q.trim() } : {}),
        ...(actionPrefix ? { actionPrefix } : {}),
        limit: 100,
      }),
    enabled: can.viewAuditLog(me),
  });

  if (!can.viewAuditLog(me)) {
    return (
      <div className="page">
        <PageHeader title="Security & Audit Log" subtitle="Restricted to Admin and Super Admin accounts." />
        <Alert tone="warning" title="Admin access required">
          Audit trails are visible only to Admins and Super Admins.
        </Alert>
      </div>
    );
  }

  const rows = auditQuery.data?.items ?? [];

  return (
    <div className="page">
      <PageHeader
        title="Security & Audit Log"
        subtitle="Immutable record of sign-ins, role changes, suspensions, content approvals, report triage, and notices."
        actions={
          <Button icon={RefreshCw} onClick={() => auditQuery.refetch()} loading={auditQuery.isFetching}>
            Refresh
          </Button>
        }
      />

      <ErrorNote error={auditQuery.error} />

      <div className="toolbar">
        <div className="search">
          <Search size={16} aria-hidden />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search actor, action, or target ID"
            aria-label="Search audit log"
          />
        </div>
        <select
          value={actionPrefix}
          onChange={(e) => setActionPrefix(e.target.value)}
          aria-label="Filter by event category"
        >
          {ACTION_GROUPS.map((g) => (
            <option key={g.label} value={g.value}>
              {g.label}
            </option>
          ))}
        </select>
        {auditQuery.data ? <span className="subtle">{auditQuery.data.total} total events</span> : null}
      </div>

      {auditQuery.isPending ? (
        <Loading />
      ) : rows.length === 0 ? (
        <EmptyState icon={ScrollText} title="No audit events match">
          Try clearing filters to view all recorded system activity.
        </EmptyState>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Actor</th>
                <th>Action</th>
                <th>Target</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((ev) => {
                const badgeTone = ev.action.startsWith("staff.")
                  ? "red"
                  : ev.action.startsWith("auth.")
                    ? "blue"
                    : ev.action.startsWith("notice.")
                      ? "violet"
                      : "green";
                const metaPairs = Object.entries(ev.metadata);
                return (
                  <tr key={ev.id}>
                    <td className="subtle" style={{ whiteSpace: "nowrap" }}>
                      <TimeAgo iso={ev.at} />
                    </td>
                    <td>
                      {ev.actorName ? (
                        <div>
                          <div style={{ fontWeight: 500 }}>{ev.actorName}</div>
                          <div className="subtle">{ev.actorEmail}</div>
                        </div>
                      ) : (
                        <span className="subtle">System / CLI</span>
                      )}
                    </td>
                    <td>
                      <span className={`badge badge--${badgeTone}`}>{ev.action}</span>
                    </td>
                    <td className="mono subtle">
                      {ev.targetType}
                      {ev.targetId ? `:${ev.targetId.slice(0, 8)}` : ""}
                    </td>
                    <td className="subtle">
                      {metaPairs.length > 0
                        ? metaPairs
                            .map(([k, v]) => `${k}=${Array.isArray(v) ? v.join(",") : String(v)}`)
                            .join(" · ")
                        : "–"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

import { useQuery } from "@tanstack/react-query";
import { ClipboardCheck, PartyPopper } from "lucide-react";
import { useMemo } from "react";
import { useNavigate } from "react-router";
import { api } from "../api/studio.js";
import {
  EmptyState,
  ErrorNote,
  Loading,
  PageHeader,
  TimeAgo,
  TypeIcon,
  typeLabel,
} from "../components/ui.js";

/** Work waiting for review, oldest first, never including the reviewer's own items. */
export function ReviewQueuePage() {
  const navigate = useNavigate();
  const queue = useQuery({ queryKey: ["review-queue"], queryFn: api.reviewQueue });
  const staff = useQuery({ queryKey: ["staff"], queryFn: api.staff, staleTime: 5 * 60_000 });
  const names = useMemo(() => new Map((staff.data ?? []).map((s) => [s.id, s.name])), [staff.data]);
  return (
    <div className="page">
      <PageHeader
        title="Review"
        subtitle="Oldest first. Check accuracy, syllabus alignment, language and the marking scheme. You never see your own work here."
      />
      {queue.isPending ? <Loading rows={5} /> : null}
      <ErrorNote error={queue.error} />
      {queue.data?.length === 0 ? (
        <EmptyState icon={PartyPopper} title="All caught up">
          Nothing is waiting for your review right now.
        </EmptyState>
      ) : null}
      {queue.data && queue.data.length > 0 ? (
        <div className="table-wrap">
          <table className="table table--interactive">
            <thead>
              <tr>
                <th>Item</th>
                <th>Author</th>
                <th className="num">Version</th>
                <th>Written</th>
              </tr>
            </thead>
            <tbody>
              {queue.data.map((item) => (
                <tr key={item.id} onClick={() => navigate(`/items/${item.id}`)}>
                  <td>
                    <div className="cell-title">
                      <TypeIcon kind={item.kind} />
                      <div>
                        <a
                          href={`/items/${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/items/${item.id}`);
                          }}
                        >
                          {item.latest.title || "Untitled"}
                        </a>
                        <div className="subtle">{typeLabel(item)}</div>
                      </div>
                    </div>
                  </td>
                  <td className="nowrap">{names.get(item.latest.authorId) ?? "–"}</td>
                  <td className="num">
                    v{item.latest.versionNo}
                    {item.latest.versionNo > 1 ? (
                      <span className="badge badge--violet" style={{ marginLeft: 6 }}>
                        Correction
                      </span>
                    ) : null}
                  </td>
                  <td className="subtle nowrap">
                    <TimeAgo iso={item.latest.createdAt} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {queue.data && queue.data.length > 0 ? (
        <p className="subtle row" style={{ marginTop: "var(--space-3)" }}>
          <ClipboardCheck size={14} aria-hidden /> {queue.data.length} waiting
        </p>
      ) : null}
    </div>
  );
}

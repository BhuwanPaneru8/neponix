import { ItemKind } from "@elearning/contracts";
import { useQuery } from "@tanstack/react-query";
import { ClipboardCheck, PartyPopper, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { api } from "../api/studio.js";
import {
  EmptyState,
  ErrorNote,
  Loading,
  PageHeader,
  Segmented,
  TimeAgo,
  TypeIcon,
  typeLabel,
} from "../components/ui.js";

/** Work waiting for review, oldest first, never including the reviewer's own items. */
export function ReviewQueuePage() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const kind = ItemKind.safeParse(params.get("kind")).data;
  const [filterText, setFilterText] = useState("");
  const queue = useQuery({ queryKey: ["review-queue", kind], queryFn: () => api.reviewQueue(kind) });
  const staff = useQuery({ queryKey: ["staff"], queryFn: api.staff, staleTime: 5 * 60_000 });
  const names = useMemo(() => new Map((staff.data ?? []).map((s) => [s.id, s.name])), [staff.data]);

  const items = useMemo(() => {
    const all = queue.data ?? [];
    const q = filterText.trim().toLowerCase();
    if (!q) return all;
    return all.filter((item) => {
      const title = (item.latest.title ?? "Untitled").toLowerCase();
      const author = (names.get(item.latest.authorId) ?? "").toLowerCase();
      return title.includes(q) || author.includes(q);
    });
  }, [queue.data, filterText, names]);

  return (
    <div className="page">
      <PageHeader
        title="Review"
        subtitle="Oldest first. Check accuracy, syllabus alignment, language and the marking scheme. You never see your own work here."
      />
      <div className="toolbar">
        <Segmented
          label="Show"
          value={kind ?? "all"}
          onChange={(v) => setParams(v === "all" ? {} : { kind: v }, { replace: true })}
          options={[
            { value: "all", label: "Everything" },
            { value: "question", label: "Questions" },
            { value: "lesson", label: "Lessons" },
            { value: "note", label: "Notes" },
            { value: "document", label: "Documents" },
          ]}
        />
        <div className="search" style={{ marginLeft: "auto" }}>
          <Search size={16} aria-hidden />
          <input
            type="search"
            aria-label="Filter queue by title or author"
            placeholder="Filter by title or author"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
          />
        </div>
      </div>
      {queue.isPending ? <Loading rows={5} /> : null}
      <ErrorNote error={queue.error} />
      {queue.data?.length === 0 ? (
        <EmptyState icon={PartyPopper} title="All caught up">
          Nothing is waiting for your review right now.
        </EmptyState>
      ) : null}
      {queue.data && queue.data.length > 0 && items.length === 0 ? (
        <EmptyState icon={Search} title="No matching items in review queue">
          Try clearing your title or author filter.
        </EmptyState>
      ) : null}
      {items.length > 0 ? (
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
              {items.map((item) => (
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
          {/* The queue shows the oldest 200; there may be more behind them. */}
          <ClipboardCheck size={14} aria-hidden />{" "}
          {filterText.trim()
            ? `Showing ${items.length} of ${queue.data.length} waiting`
            : `${queue.data.length >= 200 ? "200+" : queue.data.length} waiting`}
        </p>
      ) : null}
    </div>
  );
}

import { type ItemKind, QuestionType, type VersionState } from "@elearning/contracts";
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ChevronDown,
  FileSpreadsheet,
  Library,
  NotebookPen,
  Plus,
  Rocket,
  Search,
  Send,
  StickyNote,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { api } from "../api/studio.js";
import { useMe } from "../auth/useMe.js";
import { useConfirm, useMenu, useToast } from "../components/feedback.js";
import {
  Button,
  EmptyState,
  ErrorNote,
  Loading,
  PageHeader,
  QUESTION_LABELS,
  Segmented,
  StateBadge,
  TimeAgo,
  TypeIcon,
  typeLabel,
} from "../components/ui.js";
import { can } from "../lib/permissions.js";

export { typeLabel } from "../components/ui.js";

const STATE_TABS: { value: VersionState | ""; label: string }[] = [
  { value: "", label: "All" },
  { value: "draft", label: "Drafts" },
  { value: "changes_requested", label: "Changes requested" },
  { value: "in_review", label: "In review" },
  { value: "approved", label: "Approved" },
  { value: "published", label: "Published" },
  { value: "archived", label: "Archived" },
];

/** Debounces a value so search runs when typing pauses, not on every key. */
function useDebounced<T>(value: T, ms = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return debounced;
}

/** Question bank and content list (Studio screen 6). Filters live in the URL, so views can be shared. */
export function ItemsPage() {
  const me = useMe();
  const navigate = useNavigate();
  const toast = useToast();
  const confirm = useConfirm();
  const queryClient = useQueryClient();
  const [params, setParams] = useSearchParams();
  const kind = (params.get("kind") ?? "") as ItemKind | "";
  const state = (params.get("state") ?? "") as VersionState | "";
  const mine = params.get("mine") === "1";
  const [search, setSearch] = useState(params.get("q") ?? "");
  const q = useDebounced(search.trim());
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [bulkBusy, setBulkBusy] = useState<"submit" | "publish" | null>(null);

  const setParam = (key: string, value: string | null) =>
    setParams(
      (p) => {
        const next = new URLSearchParams(p);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );
  // biome-ignore lint/correctness/useExhaustiveDependencies: only the debounced text should update the URL.
  useEffect(() => {
    setParam("q", q || null);
  }, [q]);

  const counts = useQuery({ queryKey: ["counts"], queryFn: api.counts });
  const staff = useQuery({ queryKey: ["staff"], queryFn: api.staff, staleTime: 5 * 60_000 });
  const names = useMemo(() => new Map((staff.data ?? []).map((s) => [s.id, s.name])), [staff.data]);

  const list = useInfiniteQuery({
    queryKey: ["items", kind, state, mine, q],
    queryFn: ({ pageParam }) =>
      api.items({
        ...(kind ? { kind } : {}),
        ...(state ? { state } : {}),
        ...(mine ? { authorId: me.id } : {}),
        ...(q ? { q } : {}),
        ...(pageParam ? { cursor: pageParam } : {}),
        limit: 50,
      }),
    initialPageParam: "",
    getNextPageParam: (last) => last.nextCursor ?? undefined,
  });
  const items = list.data?.pages.flatMap((p) => p.items) ?? [];
  const countSource = mine ? counts.data?.mine : counts.data?.all;
  const filtered = Boolean(kind || state || mine || q);

  // biome-ignore lint/correctness/useExhaustiveDependencies: clear selection whenever list filters change.
  useEffect(() => {
    setSelectedIds(new Set());
  }, [kind, state, mine, q]);

  const selectedItems = useMemo(() => items.filter((item) => selectedIds.has(item.id)), [items, selectedIds]);
  const submittable = useMemo(
    () => selectedItems.filter((item) => can.edit(me, item.latest)),
    [selectedItems, me],
  );
  const publishable = useMemo(
    () => selectedItems.filter((item) => can.publish(me, item.latest)),
    [selectedItems, me],
  );
  const allSelected = items.length > 0 && items.every((item) => selectedIds.has(item.id));

  const toggleAll = () => {
    setSelectedIds(allSelected ? new Set() : new Set(items.map((item) => item.id)));
  };

  const toggleOne = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const refreshAfterBulk = async () => {
    for (const key of ["items", "counts", "review-queue"]) {
      await queryClient.invalidateQueries({ queryKey: [key] });
    }
    setSelectedIds(new Set());
  };

  const runBulkSubmit = async () => {
    if (submittable.length === 0) return;
    setBulkBusy("submit");
    try {
      const results = await Promise.allSettled(submittable.map((item) => api.submit(item.latest.id)));
      const ok = results.filter((r) => r.status === "fulfilled").length;
      await refreshAfterBulk();
      toast(
        ok === submittable.length
          ? `Submitted ${ok} item${ok === 1 ? "" : "s"} for review`
          : `Submitted ${ok} of ${submittable.length} (open incomplete items to fix validation errors)`,
        ok === submittable.length ? "success" : "info",
      );
    } finally {
      setBulkBusy(null);
    }
  };

  const runBulkPublish = async () => {
    if (publishable.length === 0) return;
    const confirmed = await confirm({
      title: `Publish ${publishable.length} item${publishable.length === 1 ? "" : "s"}?`,
      message: "Published items become visible to students right away.",
      confirmLabel: "Publish",
    });
    if (!confirmed) return;
    setBulkBusy("publish");
    try {
      const results = await Promise.allSettled(publishable.map((item) => api.publish(item.latest.id)));
      const ok = results.filter((r) => r.status === "fulfilled").length;
      await refreshAfterBulk();
      toast(`Published ${ok} of ${publishable.length} item${publishable.length === 1 ? "" : "s"}`);
    } finally {
      setBulkBusy(null);
    }
  };

  return (
    <div className="page">
      <PageHeader
        title="Content"
        subtitle="Lessons, notes and the question bank. Everything is reviewed by a second person before students see it."
        actions={
          can.createContent(me) ? (
            <>
              <Button icon={FileSpreadsheet} onClick={() => navigate("/import")}>
                Import
              </Button>
              <NewItemMenu openOnMount={params.get("new") === "1"} />
            </>
          ) : null
        }
      />

      <div className="toolbar">
        <Segmented
          label="State"
          value={state}
          onChange={(v) => setParam("state", v || null)}
          options={STATE_TABS.map((t) => ({
            ...t,
            ...(countSource
              ? {
                  count: t.value
                    ? countSource[t.value]
                    : Object.values(countSource).reduce((sum, n) => sum + n, 0),
                }
              : {}),
          }))}
        />
      </div>
      <div className="toolbar">
        <div className="search">
          <Search size={16} aria-hidden />
          <input
            type="search"
            aria-label="Search titles and tags"
            placeholder="Search titles and tags"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select aria-label="Kind" value={kind} onChange={(e) => setParam("kind", e.target.value || null)}>
          <option value="">All kinds</option>
          <option value="question">Questions</option>
          <option value="lesson">Lessons</option>
          <option value="note">Notes</option>
          <option value="document">Documents (PDF)</option>
        </select>
        <label className="check">
          <input
            type="checkbox"
            checked={mine}
            onChange={(e) => setParam("mine", e.target.checked ? "1" : null)}
          />
          Only my work
        </label>
      </div>

      <ErrorNote error={list.error} />
      {list.isPending ? <Loading rows={6} /> : null}
      {list.isSuccess && items.length === 0 ? (
        filtered ? (
          <EmptyState icon={Search} title="Nothing matches these filters">
            Try another state, or clear the search.
          </EmptyState>
        ) : (
          <EmptyState
            icon={Library}
            title="No content yet"
            action={
              can.createContent(me) ? (
                <Button variant="primary" icon={FileSpreadsheet} onClick={() => navigate("/import")}>
                  Import questions
                </Button>
              ) : undefined
            }
          >
            Write the first question, or bring in existing questions from a spreadsheet.
          </EmptyState>
        )
      ) : null}
      {selectedIds.size > 0 ? (
        <section className="bulk-bar" aria-label="Bulk actions">
          <span>
            <strong>{selectedIds.size}</strong> selected
          </span>
          <span className="row row--wrap" style={{ gap: "var(--space-2)" }}>
            {submittable.length > 0 ? (
              <Button
                size="sm"
                icon={Send}
                loading={bulkBusy === "submit"}
                disabled={bulkBusy !== null}
                onClick={() => void runBulkSubmit()}
              >
                Submit ({submittable.length})
              </Button>
            ) : null}
            {publishable.length > 0 ? (
              <Button
                size="sm"
                variant="primary"
                icon={Rocket}
                loading={bulkBusy === "publish"}
                disabled={bulkBusy !== null}
                onClick={() => void runBulkPublish()}
              >
                Publish ({publishable.length})
              </Button>
            ) : null}
            <Button size="sm" variant="ghost" icon={X} onClick={() => setSelectedIds(new Set())}>
              Clear
            </Button>
          </span>
        </section>
      ) : null}
      {items.length > 0 ? (
        <div className="table-wrap">
          <table className="table table--interactive">
            <thead>
              <tr>
                <th style={{ width: 36 }}>
                  <input
                    type="checkbox"
                    aria-label="Select all loaded items"
                    checked={allSelected}
                    onChange={toggleAll}
                  />
                </th>
                <th>Title</th>
                <th>State</th>
                <th>Author</th>
                <th className="num">Version</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} onClick={() => navigate(`/items/${item.id}`)}>
                  <td onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      aria-label={`Select ${item.latest.title || "Untitled"}`}
                      checked={selectedIds.has(item.id)}
                      onChange={() => toggleOne(item.id)}
                    />
                  </td>
                  <td>
                    <div className="cell-title">
                      <TypeIcon kind={item.kind} />
                      <div>
                        <Link to={`/items/${item.id}`} onClick={(e) => e.stopPropagation()}>
                          {item.latest.title || <span className="muted">Untitled</span>}
                        </Link>
                        <div className="subtle">{typeLabel(item)}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <StateBadge state={item.latest.state} />
                  </td>
                  <td className="nowrap">{names.get(item.latest.authorId) ?? "–"}</td>
                  <td className="num">v{item.latest.versionNo}</td>
                  <td className="nowrap subtle">
                    <TimeAgo iso={item.latest.createdAt} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {list.hasNextPage ? (
        <div className="row" style={{ justifyContent: "center", marginTop: "var(--space-4)" }}>
          <Button onClick={() => list.fetchNextPage()} loading={list.isFetchingNextPage}>
            Load more
          </Button>
        </div>
      ) : null}
    </div>
  );
}

const QUESTION_HINTS: Record<QuestionType, string> = {
  mcq: "Four options, one correct, with why each wrong one is wrong",
  numeric: "A number, with an allowed margin and unit",
  short_exact: "A word or short phrase, with accepted spellings",
  written_vsaq: "1-mark written answer, self-marked",
  written_saq: "2–3 mark written answer with a marking scheme",
  written_laq: "4–5 mark worked answer with a marking scheme",
};

function NewItemMenu({ openOnMount }: { openOnMount: boolean }) {
  const navigate = useNavigate();
  const menu = useMenu();
  // biome-ignore lint/correctness/useExhaustiveDependencies: open once when arriving from "New content".
  useEffect(() => {
    if (openOnMount) menu.setOpen(true);
  }, []);
  const create = useMutation({
    mutationFn: (choice: string) => {
      const isQuestion = QuestionType.safeParse(choice).success;
      return api.createItem(
        isQuestion
          ? { kind: "question", questionType: choice as QuestionType }
          : { kind: choice as "lesson" | "note" | "document", questionType: null },
      );
    },
    onSuccess: (version) => navigate(`/items/${version.itemId}`),
  });
  return (
    <div className="menu-anchor" ref={menu.ref}>
      <Button
        variant="primary"
        icon={Plus}
        aria-haspopup="menu"
        aria-expanded={menu.open}
        onClick={menu.toggle}
        loading={create.isPending}
      >
        New <ChevronDown size={14} aria-hidden />
      </Button>
      {menu.open ? (
        <div className="menu menu--down" role="menu" style={{ width: 320 }}>
          <div className="menu__label">Question</div>
          {QuestionType.options.map((q) => (
            <button
              key={q}
              type="button"
              role="menuitem"
              className="menu__item"
              onClick={() => create.mutate(q)}
            >
              <TypeIcon kind="question" />
              <span>
                {QUESTION_LABELS[q]}
                <small>{QUESTION_HINTS[q]}</small>
              </span>
            </button>
          ))}
          <div className="menu__sep" />
          <div className="menu__label">Learning material</div>
          <button
            type="button"
            role="menuitem"
            className="menu__item"
            onClick={() => create.mutate("lesson")}
          >
            <span className="type-icon type-icon--lesson" aria-hidden>
              <NotebookPen size={16} />
            </span>
            <span>
              Lesson<small>Explanation with worked examples</small>
            </span>
          </button>
          <button type="button" role="menuitem" className="menu__item" onClick={() => create.mutate("note")}>
            <span className="type-icon type-icon--note" aria-hidden>
              <StickyNote size={16} />
            </span>
            <span>
              Note<small>Short revision note or formula sheet</small>
            </span>
          </button>
          <button
            type="button"
            role="menuitem"
            className="menu__item"
            onClick={() => create.mutate("document")}
          >
            <TypeIcon kind="document" />
            <span>
              Document (PDF)<small>Notes, model paper, solutions or syllabus as a file</small>
            </span>
          </button>
          {create.error ? <ErrorNote error={create.error} /> : null}
        </div>
      ) : null}
    </div>
  );
}

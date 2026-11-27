import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  type LucideIcon,
  MessageSquareWarning,
  PencilLine,
  Plus,
} from "lucide-react";
import { Link, useNavigate } from "react-router";
import { api } from "../api/studio.js";
import { useMe } from "../auth/useMe.js";
import {
  Button,
  Card,
  EmptyState,
  ErrorNote,
  Loading,
  StateBadge,
  TimeAgo,
  TypeIcon,
  typeLabel,
} from "../components/ui.js";
import { can } from "../lib/permissions.js";

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

/** Studio home: what needs this person's attention now, and the way into everything else. */
export function HomePage() {
  const me = useMe();
  const navigate = useNavigate();
  const counts = useQuery({ queryKey: ["counts"], queryFn: api.counts });
  const changes = useQuery({
    queryKey: ["items", "home-changes", me.id],
    queryFn: () => api.items({ authorId: me.id, state: "changes_requested", limit: 5 }),
    enabled: can.createContent(me),
  });
  const drafts = useQuery({
    queryKey: ["items", "home-drafts", me.id],
    queryFn: () => api.items({ authorId: me.id, state: "draft", limit: 5 }),
    enabled: can.createContent(me),
  });
  const firstName = me.name.split(/\s+/)[0] ?? me.name;
  const c = counts.data;
  const continueItems = Array.from(
    new Map([...(changes.data?.items ?? []), ...(drafts.data?.items ?? [])].map((i) => [i.id, i])).values(),
  ).slice(0, 6);

  return (
    <div className="page">
      <section className="hero">
        <h1 className="hero__title">
          {greeting()}, {firstName}
        </h1>
        <p className="hero__text">
          Every question you write and check here reaches students preparing for SEE across Nepal. Accuracy
          first, always.
        </p>
        <div className="row row--wrap" style={{ marginTop: "var(--space-5)" }}>
          {can.createContent(me) ? (
            <Button variant="primary" icon={Plus} onClick={() => navigate("/content?new=1")}>
              New content
            </Button>
          ) : null}
          {can.reviewAny(me) ? (
            <Button icon={ClipboardCheck} onClick={() => navigate("/review")}>
              Open review queue
            </Button>
          ) : null}
          {can.createContent(me) ? (
            <Button icon={FileSpreadsheet} onClick={() => navigate("/import")}>
              Import from spreadsheet
            </Button>
          ) : null}
        </div>
      </section>

      <ErrorNote error={counts.error} />
      <div className="grid-4" style={{ marginBottom: "var(--space-6)" }}>
        {can.createContent(me) ? (
          <>
            <Stat
              to="/content?state=changes_requested&mine=1"
              icon={MessageSquareWarning}
              tone="red"
              label="Changes requested"
              value={c?.mine.changes_requested}
              hint="Your items to fix"
            />
            <Stat
              to="/content?state=draft&mine=1"
              icon={PencilLine}
              tone="violet"
              label="Your drafts"
              value={c?.mine.draft}
              hint="Not yet submitted"
            />
          </>
        ) : null}
        {can.reviewAny(me) ? (
          <Stat
            to="/review"
            icon={ClipboardCheck}
            tone="amber"
            label="Waiting for your review"
            value={c?.reviewQueue}
            hint="Written by others"
          />
        ) : null}
        <Stat
          to="/content?state=published"
          icon={CheckCircle2}
          tone="green"
          label="Published"
          value={c?.all.published}
          hint="Live for students"
        />
        {can.editCurriculum(me) ? (
          <Stat
            to="/content?state=approved"
            icon={CheckCircle2}
            tone="blue"
            label="Approved"
            value={c?.all.approved}
            hint="Ready to publish"
          />
        ) : null}
      </div>

      {can.createContent(me) ? (
        <Card
          title="Continue where you left off"
          description="Your items with requested changes come first."
          actions={
            <Link to="/content?mine=1" className="btn btn--ghost btn--sm">
              All your work <ArrowRight size={14} aria-hidden />
            </Link>
          }
          bodyClassName=""
        >
          {changes.isPending || drafts.isPending ? (
            <div className="card__body">
              <Loading />
            </div>
          ) : continueItems.length === 0 ? (
            <div className="card__body">
              <EmptyState
                icon={PencilLine}
                title="Nothing in progress"
                action={
                  <Button variant="primary" icon={Plus} onClick={() => navigate("/content?new=1")}>
                    Write a question
                  </Button>
                }
              >
                Start a question or lesson, or import a batch of questions from a spreadsheet.
              </EmptyState>
            </div>
          ) : (
            <div>
              {continueItems.map((item) => (
                <Link key={item.id} to={`/items/${item.id}`} className="list-link">
                  <TypeIcon kind={item.kind} />
                  <span className="grow">
                    <span style={{ display: "block", fontWeight: 500 }}>
                      {item.latest.title || "Untitled"}
                    </span>
                    <span className="subtle">
                      {typeLabel(item)} · v{item.latest.versionNo} · created{" "}
                      <TimeAgo iso={item.latest.createdAt} />
                    </span>
                  </span>
                  <StateBadge state={item.latest.state} />
                </Link>
              ))}
            </div>
          )}
        </Card>
      ) : null}
    </div>
  );
}

function Stat({
  to,
  icon: Icon,
  tone,
  label,
  value,
  hint,
}: {
  to: string;
  icon: LucideIcon;
  tone: "red" | "violet" | "amber" | "green" | "blue";
  label: string;
  value: number | undefined;
  hint: string;
}) {
  return (
    <Link to={to} className="card stat">
      <span className="stat__label">
        <span className={`stat__icon tone-${tone}`}>
          <Icon size={16} aria-hidden />
        </span>
        {label}
      </span>
      <span className="stat__value">{value ?? "–"}</span>
      <span className="stat__hint">{hint}</span>
    </Link>
  );
}

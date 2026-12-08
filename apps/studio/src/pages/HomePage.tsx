import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  Flag,
  GraduationCap,
  ListTree,
  type LucideIcon,
  MessageSquareWarning,
  PencilLine,
  Plus,
  School,
  ShieldCheck,
  Users,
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
import { can, ROLE_LABELS } from "../lib/permissions.js";

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

/** Studio home: executive operations overview + editorial task queue scoped cleanly by role. */
export function HomePage() {
  const me = useMe();
  const navigate = useNavigate();
  const showOverview = can.viewCompanyOverview(me);
  const counts = useQuery({ queryKey: ["counts"], queryFn: api.counts });
  const overview = useQuery({
    queryKey: ["ops-overview"],
    queryFn: api.opsOverview,
    enabled: showOverview,
  });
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
  const ov = overview.data;
  const continueItems = Array.from(
    new Map([...(changes.data?.items ?? []), ...(drafts.data?.items ?? [])].map((i) => [i.id, i])).values(),
  ).slice(0, 6);

  return (
    <div className="page">
      <section className="hero">
        <div className="row" style={{ gap: "8px", marginBottom: "var(--space-2)", flexWrap: "wrap" }}>
          {me.roles.map((r) => (
            <span
              key={r}
              style={{
                fontSize: "var(--text-xs)",
                fontWeight: 600,
                padding: "2px 10px",
                borderRadius: "var(--radius-full)",
                background: "rgb(255 255 255 / 0.16)",
                color: "#fff",
              }}
            >
              {ROLE_LABELS[r] ?? r}
            </span>
          ))}
        </div>
        <h1 className="hero__title">
          {greeting()}, {firstName}
        </h1>
        <p className="hero__text">
          {showOverview
            ? "Company control plane for Nepal Grades 1–12, SEE, NEB, Loksewa & Skills curriculum quality, learners, staff RBAC, and runtime reliability."
            : "Every lesson, question, and mock you write or check here reaches learners across Grades 1–12, SEE, NEB, Loksewa & Skills across Nepal."}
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
          {can.manageStaff(me) ? (
            <Button icon={ShieldCheck} onClick={() => navigate("/staff")}>
              Manage staff & roles
            </Button>
          ) : null}
          {can.viewLearners(me) ? (
            <Button icon={GraduationCap} onClick={() => navigate("/learners")}>
              Learners directory
            </Button>
          ) : null}
          {can.viewSystemOps(me) ? (
            <Button icon={Activity} onClick={() => navigate("/system")}>
              System & health
            </Button>
          ) : null}
          {can.createContent(me) ? (
            <Button icon={FileSpreadsheet} onClick={() => navigate("/import")}>
              Import spreadsheet
            </Button>
          ) : null}
        </div>
      </section>

      <ErrorNote error={counts.error ?? overview.error} />

      <div style={{ marginBottom: "var(--space-5)" }}>
        <Card
          title="Your Studio access"
          description={`Tools unlocked for ${me.roles.map((r) => ROLE_LABELS[r] ?? r).join(", ")}`}
        >
          <div className="row row--wrap" style={{ gap: "var(--space-2)" }}>
            <Link to="/content" className="btn btn--secondary btn--sm">
              <PencilLine size={14} aria-hidden /> Content Workspace
            </Link>
            {can.reviewAny(me) ? (
              <Link to="/review" className="btn btn--secondary btn--sm">
                <ClipboardCheck size={14} aria-hidden /> Review Submissions
              </Link>
            ) : null}
            {can.manageClassrooms(me) ? (
              <Link to="/classrooms" className="btn btn--secondary btn--sm">
                <School size={14} aria-hidden /> Teacher Classrooms
              </Link>
            ) : null}
            {can.editCurriculum(me) ? (
              <Link to="/curriculum" className="btn btn--secondary btn--sm">
                <ListTree size={14} aria-hidden /> Curriculum Tree
              </Link>
            ) : null}
            {can.triageReports(me) ? (
              <Link to="/mistakes" className="btn btn--secondary btn--sm">
                <Flag size={14} aria-hidden /> Mistake Reports
              </Link>
            ) : null}
            {can.manageStaff(me) ? (
              <Link to="/staff" className="btn btn--secondary btn--sm">
                <ShieldCheck size={14} aria-hidden /> Staff &amp; Roles
              </Link>
            ) : null}
            {can.viewLearners(me) ? (
              <Link to="/learners" className="btn btn--secondary btn--sm">
                <GraduationCap size={14} aria-hidden /> Learners Directory
              </Link>
            ) : null}
            {can.viewSystemOps(me) ? (
              <Link to="/system" className="btn btn--secondary btn--sm">
                <Activity size={14} aria-hidden /> System &amp; Health
              </Link>
            ) : null}
          </div>
        </Card>
      </div>

      {showOverview && ov ? (
        <>
          <div className="grid-4" style={{ marginBottom: "var(--space-5)" }}>
            <Stat
              to="/learners"
              icon={GraduationCap}
              tone="blue"
              label="Registered learners"
              value={ov.learners.total}
              hint={`${ov.learners.active7d} active (7d) · ${ov.learners.minorsRequiringConsent} consent pending`}
            />
            <Stat
              to="/learners"
              icon={Activity}
              tone="green"
              label="Synced practice"
              value={ov.learning.totalSessions}
              hint={
                ov.learning.avgAccuracyPct !== null
                  ? `${ov.learning.totalResponses} answers · ${ov.learning.avgAccuracyPct}% accuracy`
                  : `${ov.learning.totalResponses} recorded answers`
              }
            />
            <Stat
              to="/mistakes"
              icon={Flag}
              tone={ov.content.openMistakeReports > 0 ? "red" : "green"}
              label="Open mistake reports"
              value={ov.content.openMistakeReports}
              hint={`${ov.content.inReview} items waiting for review`}
            />
            <Stat
              to={can.manageStaff(me) ? "/staff" : "/reports"}
              icon={Users}
              tone="violet"
              label="Team & staff"
              value={ov.staff.active}
              hint={`${ov.staff.byRole.teacher ?? 0} teachers · ${ov.staff.suspended} suspended`}
            />
          </div>

          <div style={{ marginBottom: "var(--space-6)" }}>
            <Card
              title="Nepal Curriculum Coverage & Live Assets"
              description={`${ov.content.publishedLessons + ov.content.publishedQuestions} published lessons/questions and ${ov.content.publishedMocks} live mock papers across official CDC/NEB tracks.`}
              bodyClassName=""
            >
              <div className="table-wrap" style={{ border: 0, boxShadow: "none" }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Program</th>
                      <th className="num">Subjects</th>
                      <th className="num">Chapters</th>
                      <th className="num">Published Items</th>
                      <th className="num">Live Mock Papers</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ov.programs.map((p) => (
                      <tr key={p.code}>
                        <td>
                          <strong>{p.nameEn}</strong> <span className="tag">{p.code}</span>
                        </td>
                        <td className="num">{p.subjects}</td>
                        <td className="num">{p.chapters}</td>
                        <td className="num">{p.publishedItems}</td>
                        <td className="num">{p.publishedMocks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </>
      ) : null}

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

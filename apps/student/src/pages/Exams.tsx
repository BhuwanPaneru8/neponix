import type { PublicMockPaper } from "@elearning/contracts";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Clock, FileCheck2 } from "lucide-react";
import { Link } from "react-router";
import { EmptyState, ErrorState, Skeleton } from "../components/ui.js";
import { api } from "../lib/api.js";
import { useAllOutlines } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { mainClassesFirst, programLabel } from "../lib/programs.js";
import { useDocumentTitle } from "../lib/title.js";

/** Mock exams (P-08), grouped by class and subject so a learner finds their paper quickly (D-067). */
export function Exams() {
  const { t, locale } = useT();
  useDocumentTitle(t("examsTitle"));
  const mocks = useQuery({
    queryKey: ["mocks"],
    queryFn: ({ signal }) => api.mocks(undefined, signal),
    staleTime: 5 * 60_000,
  });
  const { entries, isLoading } = useAllOutlines();

  const groups = entries
    .map(({ program, outline }) => {
      const subjects = (outline?.subjects ?? [])
        .map((subject) => ({
          subject,
          papers: (mocks.data ?? []).filter((m) => m.subjectNodeId === subject.id),
        }))
        .filter((s) => s.papers.length > 0);
      return { program, subjects };
    })
    .filter((g) => g.subjects.length > 0);
  // Class 10, 11, 12 first, then the other courses (D-133).
  const order = mainClassesFirst(groups.map((g) => g.program)).map((p) => p.id);
  groups.sort((a, b) => order.indexOf(a.program.id) - order.indexOf(b.program.id));

  return (
    <div className="page page--wide">
      <h1 className="page-title">{t("examsTitle")}</h1>
      <p className="muted page-sub">{t("examsIntro")}</p>
      <nav className="toolbar" aria-label={t("examsToolsLabel")}>
        <Link to="/exam-calendar" className="button button--secondary button--sm">
          {t("navExamCalendar")}
        </Link>
        <Link to="/gpa-calculator" className="button button--secondary button--sm">
          {t("navGpa")}
        </Link>
      </nav>
      {mocks.error ? (
        <ErrorState onRetry={() => void mocks.refetch()} />
      ) : mocks.isPending || isLoading ? (
        <Skeleton lines={4} />
      ) : groups.length === 0 ? (
        <EmptyState icon={FileCheck2} title={t("examsEmpty")}>
          <Link to="/subjects" className="button button--primary">
            {t("landingBrowse")}
          </Link>
        </EmptyState>
      ) : (
        groups.map(({ program, subjects }) => (
          <section key={program.id} className="section" aria-labelledby={`exams-${program.id}`}>
            <h2 id={`exams-${program.id}`} className="section__title">
              {programLabel(program)}
            </h2>
            <div className="card-grid">
              {subjects.flatMap(({ subject, papers }) =>
                papers.map((mock) => (
                  <MockCard key={mock.id} mock={mock} eyebrow={titleOf(subject, locale)} />
                )),
              )}
            </div>
          </section>
        ))
      )}
    </div>
  );
}

export function MockCard({ mock, eyebrow }: { mock: PublicMockPaper; eyebrow?: string }) {
  const { t, locale } = useT();
  return (
    <Link to={`/mocks/${mock.id}`} className="mock-card">
      <div className="mock-card__body">
        <span className="mock-card__eyebrow">{eyebrow ?? mock.examName}</span>
        <span className="mock-card__title">{titleOf(mock, locale)}</span>
        <span className="mock-card__meta">
          <Clock size={14} aria-hidden /> {t("mockDurationMin", { n: mock.durationMin })} ·{" "}
          {t("marks", { n: mock.totalMarks })} · {t("mockQuestionsCount", { n: mock.questionCount })}
        </span>
      </div>
      <ArrowRight size={18} aria-hidden className="home-mistakes__chevron" />
    </Link>
  );
}

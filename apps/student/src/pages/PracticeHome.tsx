import "katex/dist/katex.min.css";
import { computeTopicMastery, dueTopics } from "@elearning/contracts/mastery";
import { InlinesView } from "@elearning/renderer";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BookOpen,
  CircleCheckBig,
  Clock,
  FileCheck2,
  History,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import { Link } from "react-router";
import { EmptyState } from "../components/ui.js";
import { api } from "../lib/api.js";
import { pick } from "../lib/content.js";
import { useOutline } from "../lib/data.js";
import { relativeDay } from "../lib/dates.js";
import { titleOf, useT } from "../lib/i18n.js";
import { topicsInOrder } from "../lib/outline.js";
import { allResponses, mistakesOf, sessionScore, usePractice } from "../lib/practice.js";

/** Practice destination: spaced revision, mistakes to fix (P-05), and recent sessions. */
export function PracticeHome() {
  const { t, locale, n } = useT();
  const { sessions } = usePractice();
  const { outline } = useOutline();
  const mocksQuery = useQuery({
    queryKey: ["mocks"],
    queryFn: ({ signal }) => api.mocks(undefined, signal),
    retry: false,
  });
  const subjectIds = new Set((outline.data?.subjects ?? []).map((s) => s.id));
  const mocks = (mocksQuery.data ?? []).filter(
    (mock) => subjectIds.size === 0 || subjectIds.has(mock.subjectNodeId),
  );
  const mistakes = mistakesOf(sessions);
  const due = dueTopics(computeTopicMastery(allResponses(sessions)));
  const recent = sessions.filter((s) => s.responses.length > 0).slice(0, 8);
  const topicRefs = new Map(topicsInOrder(outline.data?.subjects ?? []).map((ref) => [ref.topic.id, ref]));

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">{t("practiceTitle")}</h1>
          <p className="muted page-sub">{t("practiceIntro")}</p>
        </div>
        <Link to="/progress" className="section__link">
          {t("seeProgress")}
        </Link>
      </div>

      {due.length > 0 ? (
        <section className="revision-card">
          <div className="revision-card__head">
            <span className="revision-card__icon" aria-hidden>
              <RefreshCw size={20} />
            </span>
            <div>
              <h2 className="revision-card__title">{t("revisionTitle")}</h2>
              <p className="revision-card__sub">
                {t(due.length === 1 ? "revisionDueCount1" : "revisionDueCount", { n: due.length })}
              </p>
            </div>
          </div>
          {topicRefs.size > 0 ? (
            <ul className="revision-chips">
              {due.slice(0, 3).map((m) => {
                const ref = topicRefs.get(m.nodeId);
                if (!ref) return null;
                return (
                  <li key={m.nodeId} className="revision-chip">
                    <span>{titleOf(ref.topic, locale)}</span>
                    <span className={`mastery-pill mastery-pill--${m.status}`}>
                      {n(Math.round(m.score * 100))}%
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : null}
          <Link to="/practice/revision" className="button button--primary button--block">
            {t("revisionStart")} <ArrowRight size={18} aria-hidden />
          </Link>
        </section>
      ) : null}

      <section className="mistakes-card">
        <div className="mistakes-card__head">
          <span className="mistakes-card__icon" aria-hidden>
            <RotateCcw size={22} />
          </span>
          <div>
            <h2 className="mistakes-card__title">{t("mistakesTitle")}</h2>
            <p className="mistakes-card__sub">
              {mistakes.length > 0
                ? t(mistakes.length === 1 ? "mistakesCount1" : "mistakesCount", { n: mistakes.length })
                : recent.length > 0
                  ? t("noMistakes")
                  : t("mistakesEmpty")}
            </p>
          </div>
        </div>
        {mistakes.length > 0 ? (
          <>
            <ul className="mistake-list">
              {mistakes.slice(0, 5).map((m) => {
                const preview = pick(m.preview, locale);
                return (
                  <li key={m.itemId} lang={preview.shown}>
                    <InlinesView inlines={preview.content ?? []} />
                  </li>
                );
              })}
            </ul>
            <Link to="/practice/mistakes" className="button button--primary button--block">
              {t("practiceMistakes")} <ArrowRight size={18} aria-hidden />
            </Link>
          </>
        ) : null}
      </section>

      {mocks.length > 0 ? (
        <section className="section">
          <h2 className="section__title">
            <FileCheck2 size={18} aria-hidden className="inline-icon" /> {t("mockExamsTitle")}
          </h2>
          <div className="stack">
            {mocks.map((mock) => (
              <Link key={mock.id} to={`/mocks/${mock.id}`} className="mock-card">
                <div className="mock-card__body">
                  <span className="mock-card__eyebrow">{mock.examName}</span>
                  <span className="mock-card__title">{titleOf(mock, locale)}</span>
                  <span className="mock-card__meta">
                    <Clock size={14} aria-hidden /> {t("mockDurationMin", { n: mock.durationMin })} ·{" "}
                    {t("marks", { n: mock.totalMarks })} ·{" "}
                    {t("mockQuestionsCount", { n: mock.questionCount })}
                  </span>
                </div>
                <ArrowRight size={18} aria-hidden className="home-mistakes__chevron" />
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section">
        <h2 className="section__title">
          <History size={18} aria-hidden className="inline-icon" /> {t("history")}
        </h2>
        {recent.length === 0 ? (
          <EmptyState icon={BookOpen} title={t("historyEmpty")}>
            <p>{t("startPracticeHint")}</p>
            <Link to="/subjects" className="button button--primary">
              {t("browseTopics")}
            </Link>
          </EmptyState>
        ) : (
          <ul className="history">
            {recent.map((s) => {
              const { auto, self } = sessionScore(s.responses);
              const score = auto.score + self.score;
              const max = auto.max + self.max;
              const pct = max > 0 ? score / max : 0;
              const target =
                s.kind === "retry"
                  ? "/practice/mistakes"
                  : s.kind === "revision"
                    ? "/practice/revision"
                    : s.kind === "mock"
                      ? s.mockPaperId
                        ? `/mocks/${s.mockPaperId}`
                        : "/practice"
                      : `/practice/${s.nodeId}`;
              return (
                <li key={s.id}>
                  <Link to={target} className="history__row">
                    <span
                      className={`history__badge ${pct >= 0.8 ? "is-high" : pct >= 0.5 ? "is-mid" : "is-low"}`}
                      aria-hidden
                    >
                      {pct >= 0.8 ? <CircleCheckBig size={18} /> : <RotateCcw size={16} />}
                    </span>
                    <span className="history__text">
                      <span className="history__title">
                        {s.kind === "retry"
                          ? t("retrySession")
                          : s.kind === "revision"
                            ? t("revisionSession")
                            : titleOf({ titleNe: s.title.ne, titleEn: s.title.en }, locale)}
                      </span>
                      <span className="history__meta">
                        {relativeDay(s.startedAt, locale)} · {t("scoreOf", { score, max })}
                        {self.count > 0 ? ` · ${t("selfMarked")}` : ""}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

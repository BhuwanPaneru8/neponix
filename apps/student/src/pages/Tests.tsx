import type { OutlineNode } from "@elearning/contracts";
import { computeOverallAnalytics, computeTopicMastery, dueTopics } from "@elearning/contracts/mastery";
import { InlinesView } from "@elearning/renderer";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link, useSearchParams } from "react-router";
import { TodayCard } from "../components/TodayCard.js";
import { Breadcrumbs, ErrorState, Skeleton } from "../components/ui.js";
import { api } from "../lib/api.js";
import { pick } from "../lib/content.js";
import { useAllOutlines } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { allResponses, mistakesOf, usePractice } from "../lib/practice.js";
import { mainClassesFirst, programInfo, shortName } from "../lib/programs.js";
import { usePageMeta } from "../lib/title.js";
import { useTodayPlan } from "../lib/today.js";

/** The exam-preparation track (Loksewa, IOE, CEE…) gets its own section (D-133). */
const EXAMS = "nepal-entrance-loksewa";

const plural = (n: number | undefined, one: string, many: string) =>
  `${(n ?? 0).toLocaleString("en")} ${n === 1 ? one : many}`;

/**
 * Tests (D-133), `/tests`: one place for every kind of question practice. Build your own test,
 * timed mock tests and model papers first; then practice by class, subject and chapter; then the
 * entrance and Loksewa exams. The learner's own sets (today's practice, mistakes) come first.
 */
export function Tests() {
  const { t, locale } = useT();
  const [params, setParams] = useSearchParams();
  const { catalog, entries } = useAllOutlines();
  const { sessions } = usePractice();
  const today = useTodayPlan();
  const mocks = useQuery({
    queryKey: ["mocks"],
    queryFn: ({ signal }) => api.mocks(undefined, signal),
    staleTime: 5 * 60_000,
    retry: false,
  });
  usePageMeta({ title: t("testsTitle"), description: t("testsDescription") });

  const withPractice = (subjects: OutlineNode[] | undefined) =>
    (subjects ?? []).filter((s) => s.counts.practice > 0);
  const classes = mainClassesFirst(entries.map((e) => e.program))
    .filter((p) => p.code !== EXAMS)
    .map((p) => ({
      program: p,
      subjects: withPractice(entries.find((e) => e.program.code === p.code)?.outline?.subjects),
    }))
    .filter((c) => c.subjects.length > 0);
  const exams = withPractice(entries.find((e) => e.program.code === EXAMS)?.outline?.subjects);
  const current = classes.find((c) => c.program.code === params.get("class")) ?? classes[0];
  const mistakes = mistakesOf(sessions);
  const responses = allResponses(sessions);
  const analytics = computeOverallAnalytics(responses);
  const due = dueTopics(computeTopicMastery(responses));
  const totalBankQuestions = entries.reduce(
    (sum, e) => sum + (e.outline?.subjects.reduce((s, sub) => s + sub.counts.practice, 0) ?? 0),
    0,
  );

  // Build smart recommended target nodes: due/weak topics first, then current class subjects.
  const smartNodes = [
    ...new Set([
      ...due.slice(0, 6).map((m) => m.nodeId),
      ...(current?.subjects.slice(0, 4).map((s) => s.id) ?? []),
    ]),
  ].slice(0, 8);
  const smartTestTo =
    smartNodes.length > 0
      ? `/practice/custom?nodes=${smartNodes.join(",")}&count=20`
      : mistakes.length > 0
        ? "/practice/mistakes"
        : "/tests/create";

  const showToday =
    Boolean(today.plan) &&
    !today.done &&
    ((today.plan?.nodeIds.length ?? 0) > 0 || (today.plan?.mistakeIds.length ?? 0) > 0);

  return (
    <>
      <div className="page-band">
        <div className="container page-head">
          <Breadcrumbs items={[{ label: t("navHome"), to: "/" }, { label: t("testsTitle") }]} />
          <h1 className="page-head__title">{t("testsTitle")}</h1>
          <p className="page-head__lead">{t("testsLead")}</p>
        </div>
      </div>

      <div className="container page-body stack-lg">
        {totalBankQuestions > 0 || analytics.totalAttempts > 0 ? (
          <section className="bank-stats" aria-label={t("testsBankQuestions")}>
            <div className="bank-stat">
              <span className="bank-stat__value">{totalBankQuestions.toLocaleString("en")}</span>
              <span className="bank-stat__label">{t("testsBankQuestions")}</span>
            </div>
            <div className="bank-stat">
              <span className="bank-stat__value">{analytics.uniqueItems.toLocaleString("en")}</span>
              <span className="bank-stat__label">{t("testsPracticedCount")}</span>
            </div>
            <div className="bank-stat">
              <span className="bank-stat__value">
                {analytics.overallAccuracy !== null ? `${Math.round(analytics.overallAccuracy * 100)}%` : "—"}
              </span>
              <span className="bank-stat__label">{t("testsOverallAccuracy")}</span>
            </div>
            <Link to="/practice/mistakes" className="bank-stat bank-stat--link">
              <span className="bank-stat__value">{mistakes.length.toLocaleString("en")}</span>
              <span className="bank-stat__label">{t("testsActiveMistakes")}</span>
            </Link>
          </section>
        ) : null}

        {totalBankQuestions > 0 ? (
          <section className="smart-banner" aria-labelledby="smart-test-title">
            <div className="smart-banner__body">
              <span className="smart-banner__kicker">
                <Sparkles size={15} aria-hidden /> {t("testsSmartKicker")}
              </span>
              <h2 id="smart-test-title" className="smart-banner__title">
                {t("testsSmartTitle")}
              </h2>
              <p className="smart-banner__text">
                {analytics.unfixedMistakes.length > 0
                  ? t("testsSmartTextMistakes", { n: analytics.unfixedMistakes.length })
                  : t("testsSmartTextFresh")}
              </p>
            </div>
            <Link to={smartTestTo} className="button button--primary">
              {t("testsSmartCta")} <ArrowRight size={18} aria-hidden />
            </Link>
          </section>
        ) : null}

        {showToday || mistakes.length > 0 ? (
          <div className="mine-grid">
            {showToday && today.plan ? <TodayCard plan={today.plan} /> : null}
            {mistakes.length > 0 ? (
              <section className="mistakes" aria-labelledby="mistakes-title">
                <h2 id="mistakes-title" className="mistakes__title">
                  {t("mistakesTitle")}
                </h2>
                <p className="mistakes__sub">
                  {t(mistakes.length === 1 ? "mistakesCount1" : "mistakesCount", { n: mistakes.length })}
                </p>
                <ul className="list mistakes__list">
                  {mistakes.slice(0, 3).map((m) => {
                    const preview = pick(m.preview, locale);
                    return (
                      <li key={m.itemId} className="list-row" lang={preview.shown}>
                        <span className="list-row__body mistakes__preview">
                          <InlinesView inlines={preview.content ?? []} />
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <Link to="/practice/mistakes" className="button button--primary">
                  {t("practiceMistakes")} <ArrowRight size={18} aria-hidden />
                </Link>
              </section>
            ) : null}
          </div>
        ) : null}

        <div className="card-grid card-grid--3">
          <Link to="/tests/create" className="tile">
            <span className="tile__kicker">{t("testsCreateKicker")}</span>
            <span className="tile__title tile__title--sm">{t("testsCreateTitle")}</span>
            <span className="tile__text">{t("testsCreateText")}</span>
            <span className="tile__link">{t("testsCreateLink")}</span>
          </Link>
          <Link to="/exams" className="tile">
            <span className="tile__kicker">
              {mocks.data ? plural(mocks.data.length, "timed test", "timed tests") : t("testsTimed")}
            </span>
            <span className="tile__title tile__title--sm">{t("navExams")}</span>
            <span className="tile__text">{t("testsMocksText")}</span>
            <span className="tile__link">{t("testsMocksLink")}</span>
          </Link>
          <Link to="/model-papers" className="tile">
            <span className="tile__kicker">{t("testsPapersKicker")}</span>
            <span className="tile__title tile__title--sm">{t("navPapers")}</span>
            <span className="tile__text">{t("testsPapersText")}</span>
            <span className="tile__link">{t("testsPapersLink")}</span>
          </Link>
        </div>

        <section aria-labelledby="by-class-title">
          <h2 id="by-class-title" className="h2">
            {t("testsByClass")}
          </h2>
          <p className="h2-lead">{t("testsByClassLead")}</p>
          {catalog.error ? (
            <ErrorState onRetry={() => void catalog.refetch()} />
          ) : !current ? (
            <Skeleton lines={6} />
          ) : (
            <>
              <div className="directory-tabs" role="tablist" aria-label={t("testsByClass")}>
                {classes.map((c) => {
                  const selected = c.program.code === current.program.code;
                  return (
                    <button
                      key={c.program.id}
                      type="button"
                      role="tab"
                      id={`tests-tab-${c.program.code}`}
                      aria-selected={selected}
                      aria-controls="tests-panel"
                      tabIndex={selected ? 0 : -1}
                      className="directory-tabs__tab"
                      onClick={() => setParams({ class: c.program.code }, { replace: true })}
                    >
                      {programInfo(c.program).name}
                    </button>
                  );
                })}
              </div>
              <div id="tests-panel" role="tabpanel" aria-labelledby={`tests-tab-${current.program.code}`}>
                <SubjectGrid subjects={current.subjects} />
              </div>
            </>
          )}
        </section>

        {exams.length > 0 ? (
          <section aria-labelledby="exams-title">
            <h2 id="exams-title" className="h2">
              {t("testsExamsTitle")}
            </h2>
            <p className="h2-lead">{t("testsExamsLead")}</p>
            <SubjectGrid subjects={exams} />
          </section>
        ) : null}
      </div>
    </>
  );
}

/** Subjects with their question counts; each opens the subject's Practice tab. */
function SubjectGrid({ subjects }: { subjects: OutlineNode[] }) {
  return (
    <ul className="directory__grid">
      {subjects.map((s) => (
        <li key={s.id}>
          <Link to={`/subjects/${s.id}?view=practice`} className="directory__row">
            <span className="directory__name">{shortName(titleOf(s))}</span>
            <span className="directory__meta">
              {plural(s.counts.practice, "question", "questions")} ·{" "}
              {plural(s.children.filter((c) => c.counts.practice > 0).length, "chapter", "chapters")}
            </span>
            <ArrowRight size={18} aria-hidden className="directory__go" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

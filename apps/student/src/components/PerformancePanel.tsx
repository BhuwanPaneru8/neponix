import "../lib/strings/load-pages.js";
import { formatBsDate } from "@elearning/contracts/calendar";
import { ArrowRight, Flame, RotateCcw, Sparkles, Target, TrendingDown, TrendingUp } from "lucide-react";
import { Link } from "react-router";
import { titleOf, useT } from "../lib/i18n.js";
import type { Performance } from "../lib/performance.js";
import { type PracticeSession, sessionScore } from "../lib/practice.js";
import { shortName } from "../lib/programs.js";

/** Blank cells before the first day, so each row is one weekday (Sunday first). */
const PAD_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri"];
const pct = (x: number | null) => (x === null ? "–" : `${Math.round(x * 100)}%`);
/** Four shades of practice for the calendar: none, a little, some, a lot. */
const shade = (n: number) => (n === 0 ? 0 : n < 5 ? 1 : n < 15 ? 2 : n < 30 ? 3 : 4);
const smartTest = (nodes: readonly string[], count = 10) =>
  `/practice/custom?${new URLSearchParams({ nodes: nodes.join(","), count: String(count), minutes: "0", focus: "smart" }).toString()}`;

/**
 * The learner's performance at a glance (D-138): headline numbers, a 12-week practice calendar,
 * accuracy by difficulty, each subject's coverage and accuracy, the chapters to work on, and
 * one-tap tests for each of them.
 */
export function PerformancePanel({
  perf,
  sessions,
}: {
  perf: Performance;
  sessions: readonly PracticeSession[];
}) {
  const { t, locale } = useT();
  const delta =
    perf.week.accuracy !== null && perf.week.previous !== null
      ? Math.round((perf.week.accuracy - perf.week.previous) * 100)
      : null;
  const weakest = perf.chapters.filter((c) => c.accuracy < 0.8).slice(0, 5);
  const strongest = [...perf.chapters]
    .reverse()
    .filter((c) => c.accuracy >= 0.8)
    .slice(0, 3);
  const allSubjects = perf.subjects.map((s) => s.subject.id);
  const recent = sessions.filter((s) => s.responses.length > 0).slice(0, 5);

  return (
    <div className="perf stack-lg">
      <dl className="perf-kpis">
        <div>
          <dt>{t("perfAnswered")}</dt>
          <dd>{perf.answered.toLocaleString("en")}</dd>
        </div>
        <div>
          <dt>{t("perfAccuracy")}</dt>
          <dd>{pct(perf.accuracy)}</dd>
        </div>
        <div>
          <dt>{t("perfThisWeek")}</dt>
          <dd>
            {pct(perf.week.accuracy)}
            {delta !== null && delta !== 0 ? (
              <span className={`perf-delta ${delta > 0 ? "is-up" : "is-down"}`}>
                {delta > 0 ? <TrendingUp size={14} aria-hidden /> : <TrendingDown size={14} aria-hidden />}
                {t("perfVsLastWeek", { sign: delta > 0 ? "+" : "", n: delta })}
              </span>
            ) : null}
          </dd>
        </div>
        <div>
          <dt>{t("perfStreak")}</dt>
          <dd>
            <Flame size={18} aria-hidden className="perf-flame" />
            {perf.streak === 1 ? t("perfStreakDay") : t("perfStreakDays", { n: perf.streak })}
          </dd>
        </div>
      </dl>

      <div className="perf-actions">
        {perf.mistakes > 0 ? (
          <Link to="/practice/mistakes" className="perf-action">
            <RotateCcw size={18} aria-hidden />
            <span>
              <strong>{perf.mistakes}</strong>{" "}
              {t(perf.mistakes === 1 ? "perfMistakesOpen1" : "perfMistakesOpen")}
            </span>
            <ArrowRight size={16} aria-hidden />
          </Link>
        ) : null}
        {perf.due > 0 ? (
          <Link to="/tests/create?focus=practised" className="perf-action">
            <Target size={18} aria-hidden />
            <span>
              <strong>{perf.due}</strong> {t(perf.due === 1 ? "perfDueReviews1" : "perfDueReviews")}
            </span>
            <ArrowRight size={16} aria-hidden />
          </Link>
        ) : null}
        {allSubjects.length > 0 ? (
          <Link to={smartTest(allSubjects, 20)} className="perf-action perf-action--primary">
            <Sparkles size={18} aria-hidden />
            <span>{t("perfStartSmart")}</span>
            <ArrowRight size={16} aria-hidden />
          </Link>
        ) : null}
      </div>

      <section className="perf-card" aria-labelledby="perf-activity">
        <h2 id="perf-activity" className="perf-card__title">
          {t("perfActivity")}
        </h2>
        <div className="heatmap" role="img" aria-label={t("perfActivity")}>
          {/* Rows are Sunday to Saturday, as on a Nepali calendar: pad the first week. */}
          {PAD_KEYS.slice(0, new Date(`${perf.days[0]?.day ?? "2026-01-04"}T00:00:00Z`).getUTCDay()).map(
            (key) => (
              <span key={key} className="heatmap__day heatmap__day--pad" />
            ),
          )}
          {perf.days.map((d) => (
            <span
              key={d.day}
              className={`heatmap__day heatmap__day--${shade(d.answers)}`}
              title={t("perfActivityDay", { date: d.day, n: d.answers })}
            />
          ))}
        </div>
        <p className="heatmap__legend" aria-hidden>
          {t("perfLess")}
          {[0, 1, 2, 3, 4].map((s) => (
            <span key={s} className={`heatmap__day heatmap__day--${s}`} />
          ))}
          {t("perfMore")}
        </p>
      </section>

      <div className="perf-pair">
        <section className="perf-card" aria-labelledby="perf-levels">
          <h2 id="perf-levels" className="perf-card__title">
            {t("perfByLevel")}
          </h2>
          {perf.byLevel.length === 0 ? (
            <p className="subtle">{t("perfLevelNone")}</p>
          ) : (
            <ul className="level-breakdown__list">
              {perf.byLevel.map((l) => (
                <li key={l.band}>
                  <span className={`level-pill level-pill--${l.band}`}>{t(`level_${l.band}`)}</span>
                  <span className="level-breakdown__bar" aria-hidden>
                    <span style={{ width: `${Math.round((100 * l.right) / l.answers)}%` }} />
                  </span>
                  <span className="level-breakdown__text">{pct(l.right / l.answers)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="perf-card" aria-labelledby="perf-recent">
          <h2 id="perf-recent" className="perf-card__title">
            {t("perfRecent")}
          </h2>
          {recent.length === 0 ? (
            <p className="subtle">{t("perfNoData")}</p>
          ) : (
            <ul className="perf-recent">
              {recent.map((s) => {
                const { auto } = sessionScore(s.responses);
                const ok = s.responses.filter((r) => r.marking === "auto" && r.score >= r.maxScore).length;
                return (
                  <li key={s.id}>
                    <span className="perf-recent__title">{locale === "ne" ? s.title.ne : s.title.en}</span>
                    <span className="subtle">
                      {t("perfRecentLine", {
                        date: formatBsDate(new Date(s.startedAt), locale),
                        right: ok,
                        total: auto.count,
                      })}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {perf.subjects.length > 0 ? (
        <section className="perf-card" aria-labelledby="perf-subjects">
          <h2 id="perf-subjects" className="perf-card__title">
            {t("perfSubjects")}
          </h2>
          <ul className="perf-subjects">
            {perf.subjects.map((s) => (
              <li key={s.subject.id}>
                <div className="perf-subjects__head">
                  <span className="perf-subjects__name">{shortName(titleOf(s.subject))}</span>
                  <span className="perf-subjects__acc">
                    {s.accuracy === null ? "" : t("perfSubjectAccuracy", { n: Math.round(s.accuracy * 100) })}
                  </span>
                </div>
                <span className="perf-bar" aria-hidden>
                  <span style={{ width: `${Math.round((100 * s.practised) / Math.max(1, s.total))}%` }} />
                </span>
                <div className="perf-subjects__foot">
                  <span className="subtle">{t("perfCoverage", { done: s.practised, total: s.total })}</span>
                  <Link to={`/tests/create?subject=${s.subject.id}`} className="text-link">
                    {t("perfPractise")} →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {weakest.length > 0 ? (
        <section className="perf-card" aria-labelledby="perf-weak">
          <h2 id="perf-weak" className="perf-card__title">
            {t("perfWeakest")}
          </h2>
          <p className="subtle">{t("perfWeakestLead")}</p>
          <ul className="perf-chapters">
            {weakest.map((c) => (
              <li key={c.chapter.id}>
                <span className="perf-chapters__text">
                  <span className="perf-chapters__name">{titleOf(c.chapter)}</span>
                  <span className="subtle">{shortName(titleOf(c.subject))}</span>
                </span>
                <span className={`mastery-pill mastery-pill--${c.accuracy < 0.6 ? "weak" : "building"}`}>
                  {pct(c.accuracy)}
                </span>
                <Link to={smartTest([c.chapter.id])} className="button button--secondary button--sm">
                  {t("perfPractise")}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {strongest.length > 0 ? (
        <section className="perf-card" aria-labelledby="perf-strong">
          <h2 id="perf-strong" className="perf-card__title">
            {t("perfStrongest")}
          </h2>
          <ul className="perf-chapters">
            {strongest.map((c) => (
              <li key={c.chapter.id}>
                <span className="perf-chapters__text">
                  <span className="perf-chapters__name">{titleOf(c.chapter)}</span>
                  <span className="subtle">{shortName(titleOf(c.subject))}</span>
                </span>
                <span className="mastery-pill mastery-pill--strong">{pct(c.accuracy)}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

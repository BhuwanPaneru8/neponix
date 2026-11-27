import "katex/dist/katex.min.css";
import { InlinesView } from "@elearning/renderer";
import { ArrowRight, BookOpen, CircleCheckBig, History, RotateCcw } from "lucide-react";
import { Link } from "react-router";
import { EmptyState } from "../components/ui.js";
import { pick } from "../lib/content.js";
import { relativeDay } from "../lib/dates.js";
import { titleOf, useT } from "../lib/i18n.js";
import { mistakesOf, sessionScore, usePractice } from "../lib/practice.js";

/** Practice destination: mistakes to fix (P-05) and recent sessions. Revision and mocks join in M4. */
export function PracticeHome() {
  const { t, locale } = useT();
  const { sessions } = usePractice();
  const mistakes = mistakesOf(sessions);
  const recent = sessions.filter((s) => s.responses.length > 0).slice(0, 8);

  return (
    <div className="page">
      <h1 className="page-title">{t("practiceTitle")}</h1>
      <p className="muted page-sub">{t("practiceIntro")}</p>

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
              const target = s.kind === "retry" ? "/practice/mistakes" : `/practice/${s.nodeId}`;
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

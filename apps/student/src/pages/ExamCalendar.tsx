import "../lib/strings/load-pages.js";
import {
  BS_MONTHS_EN,
  BS_MONTHS_NE,
  BS_YEAR_MAX,
  BS_YEAR_MIN,
  type BsDate,
  bsDaysInMonth,
  bsToGregorian,
  formatBsShort,
  gregorianToBs,
} from "@elearning/contracts/calendar";
import { ArrowRight, Calendar, Clock, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ShareButton } from "../components/ShareButton.js";
import { Breadcrumbs } from "../components/ui.js";
import { type ExamCategory, resolveAllExams } from "../lib/exams-calendar.js";
import { useT } from "../lib/i18n.js";
import { useJsonLd, usePageMeta } from "../lib/title.js";

type ConverterMode = "bs-to-ad" | "ad-to-bs";
type FilterChoice = "all" | ExamCategory;

const BS_YEARS = Array.from({ length: BS_YEAR_MAX - BS_YEAR_MIN + 1 }, (_, i) => BS_YEAR_MIN + i);

function todayIsoInNepal(now: Date): string {
  const nst = new Date(now.getTime() + (5 * 60 + 45) * 60 * 1000);
  return nst.toISOString().slice(0, 10);
}

function parseIsoDateUtc(iso: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const date = new Date(`${iso}T06:00:00.000Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatLongGregorian(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function clampBsDate(year: number, month: number, day: number): BsDate {
  const maxDay = bsDaysInMonth(year, month) ?? 30;
  return { year, month, day: Math.min(Math.max(1, day), maxDay) };
}

/**
 * Interactive Nepal Exam Calendar & Bikram Sambat (BS) ↔ AD Date Converter.
 * Lazy-loaded so visitors opening lessons or home pay zero bundle cost.
 */
export function ExamCalendar() {
  const { t } = useT();
  const [now] = useState(() => new Date());
  const todayBs = gregorianToBs(now) ?? { year: 2083, month: 1, day: 1 };
  const todayIso = todayIsoInNepal(now);

  usePageMeta({
    title: t("examCalPageTitle"),
    description: t("examCalPageDescription"),
  });
  useJsonLd("exam-calendar", {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: t("examCalPageTitle"),
    description: t("examCalPageDescription"),
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    url: `${window.location.origin}/exam-calendar`,
    provider: { "@type": "EducationalOrganization", name: "Neponix", url: window.location.origin },
  });

  const [mode, setMode] = useState<ConverterMode>("bs-to-ad");
  const [bsInput, setBsInput] = useState<BsDate>(todayBs);
  const [adInput, setAdInput] = useState<string>(todayIso);
  const [filter, setFilter] = useState<FilterChoice>("all");

  const daysInSelectedMonth = bsDaysInMonth(bsInput.year, bsInput.month) ?? 30;
  const dayOptions = useMemo(
    () => Array.from({ length: daysInSelectedMonth }, (_, i) => i + 1),
    [daysInSelectedMonth],
  );

  const bsConvertedDate = useMemo(() => bsToGregorian(bsInput), [bsInput]);
  const adParsedDate = useMemo(() => parseIsoDateUtc(adInput), [adInput]);
  const adConvertedBs = useMemo(() => (adParsedDate ? gregorianToBs(adParsedDate) : null), [adParsedDate]);

  const exams = useMemo(() => resolveAllExams(now), [now]);
  const visibleExams = useMemo(
    () => (filter === "all" ? exams : exams.filter((e) => e.category === filter)),
    [exams, filter],
  );

  const resetConverter = () => {
    setBsInput(todayBs);
    setAdInput(todayIso);
  };

  const nextExam = exams[0];
  const shareText = nextExam
    ? `Next Nepal board/entrance countdown on Neponix: ${nextExam.name} in ${nextExam.daysRemaining} days (${nextExam.bsLabelEn}), plus BS ↔ AD date converter.`
    : t("examCalPageDescription");

  return (
    <>
      <div className="page-band">
        <div className="container page-head">
          <Breadcrumbs items={[{ label: t("navHome"), to: "/" }, { label: t("navExamCalendar") }]} />
          <div className="cal-head-row">
            <div>
              <h1 className="page-head__title">{t("examCalTitle")}</h1>
              <p className="page-head__lead">{t("examCalLead")}</p>
            </div>
            <ShareButton
              title={t("examCalPageTitle")}
              text={shareText}
              url={`${window.location.origin}/exam-calendar`}
              variant="button"
            />
          </div>
          <div className="cal-today">
            <Calendar size={16} aria-hidden />
            <span>
              <strong>{t("examCalTodayLabel")}:</strong> {formatBsShort(todayBs, "en")} (
              {formatBsShort(todayBs, "ne")}) · {todayIso}
            </span>
          </div>
        </div>
      </div>

      <div className="container page-body stack-lg">
        <section className="cal-converter" aria-labelledby="bs-conv-title">
          <div className="cal-converter__head">
            <div>
              <h2 id="bs-conv-title" className="h3">
                {t("examCalConvTitle")}
              </h2>
              <p className="muted">{t("examCalConvSub")}</p>
            </div>
            <div className="cal-converter__tools">
              <div className="directory-tabs" role="tablist" aria-label={t("examCalConvTitle")}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "bs-to-ad"}
                  className="directory-tabs__tab"
                  onClick={() => setMode("bs-to-ad")}
                >
                  {t("examCalModeBsToAd")}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "ad-to-bs"}
                  className="directory-tabs__tab"
                  onClick={() => setMode("ad-to-bs")}
                >
                  {t("examCalModeAdToBs")}
                </button>
              </div>
              <button type="button" className="button button--ghost button--sm" onClick={resetConverter}>
                <RotateCcw size={15} aria-hidden /> {t("examCalTodayBtn")}
              </button>
            </div>
          </div>

          <div className="cal-converter__body">
            {mode === "bs-to-ad" ? (
              <div className="cal-fields">
                <label className="cal-field">
                  <span>{t("examCalYear")}</span>
                  <select
                    aria-label={t("examCalYear")}
                    value={bsInput.year}
                    onChange={(e) => {
                      const nextYear = Number(e.target.value);
                      setBsInput((prev) => clampBsDate(nextYear, prev.month, prev.day));
                    }}
                  >
                    {BS_YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y} BS
                      </option>
                    ))}
                  </select>
                </label>

                <label className="cal-field">
                  <span>{t("examCalMonth")}</span>
                  <select
                    aria-label={t("examCalMonth")}
                    value={bsInput.month}
                    onChange={(e) => {
                      const nextMonth = Number(e.target.value);
                      setBsInput((prev) => clampBsDate(prev.year, nextMonth, prev.day));
                    }}
                  >
                    {BS_MONTHS_EN.map((name, idx) => {
                      const monthNum = idx + 1;
                      return (
                        <option key={name} value={monthNum}>
                          {monthNum}. {name} ({BS_MONTHS_NE[idx]})
                        </option>
                      );
                    })}
                  </select>
                </label>

                <label className="cal-field">
                  <span>{t("examCalDay")}</span>
                  <select
                    aria-label={t("examCalDay")}
                    value={bsInput.day}
                    onChange={(e) => {
                      const nextDay = Number(e.target.value);
                      setBsInput((prev) => clampBsDate(prev.year, prev.month, nextDay));
                    }}
                  >
                    {dayOptions.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            ) : (
              <div className="cal-fields">
                <label className="cal-field">
                  <span>{t("examCalAdInput")}</span>
                  <input
                    type="date"
                    aria-label={t("examCalAdInput")}
                    min="2018-04-14"
                    max="2030-04-13"
                    value={adInput}
                    onChange={(e) => setAdInput(e.target.value)}
                  />
                </label>
              </div>
            )}

            <div className="cal-result" aria-live="polite">
              <span className="cal-result__label">{t("examCalResultLabel")}</span>
              {mode === "bs-to-ad" ? (
                bsConvertedDate ? (
                  <>
                    <strong className="cal-result__value">{formatLongGregorian(bsConvertedDate)}</strong>
                    <span className="cal-result__meta">
                      ISO: {bsConvertedDate.toISOString().slice(0, 10)} · {formatBsShort(bsInput, "ne")}
                    </span>
                  </>
                ) : (
                  <p className="muted">{t("examCalOutOfRange")}</p>
                )
              ) : adConvertedBs && adParsedDate ? (
                <>
                  <strong className="cal-result__value">{formatBsShort(adConvertedBs, "en")}</strong>
                  <span className="cal-result__meta">
                    {formatBsShort(adConvertedBs, "ne")} · {formatLongGregorian(adParsedDate)}
                  </span>
                </>
              ) : (
                <p className="muted">{t("examCalOutOfRange")}</p>
              )}
            </div>
          </div>
        </section>

        <section className="stack" aria-labelledby="upcoming-exams-title">
          <div className="cal-upcoming-head">
            <h2 id="upcoming-exams-title" className="h2">
              {t("examCalUpcomingTitle")}
            </h2>
            <div className="directory-tabs" role="tablist" aria-label={t("examCalUpcomingTitle")}>
              <button
                type="button"
                role="tab"
                aria-selected={filter === "all"}
                className="directory-tabs__tab"
                onClick={() => setFilter("all")}
              >
                {t("examCalFilterAll")}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === "board"}
                className="directory-tabs__tab"
                onClick={() => setFilter("board")}
              >
                {t("examCalFilterBoard")}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === "entrance"}
                className="directory-tabs__tab"
                onClick={() => setFilter("entrance")}
              >
                {t("examCalFilterEntrance")}
              </button>
            </div>
          </div>

          <div className="cal-grid">
            {visibleExams.map((exam) => (
              <article key={exam.id} className="cal-card">
                <div className="cal-card__top">
                  <span className="cal-card__board">{exam.board}</span>
                  <span className="cal-days">
                    <Clock size={14} aria-hidden />{" "}
                    {exam.daysRemaining === 0
                      ? t("examCalTodayBadge")
                      : t("examCalDaysLeft", { n: String(exam.daysRemaining) })}
                  </span>
                </div>
                <h3 className="cal-card__title">{exam.name}</h3>
                <p className="cal-card__dates">
                  <strong>{exam.bsLabelEn}</strong> ({exam.bsLabelNe}) · {exam.adDateIso}
                </p>
                <div className="cal-actions">
                  <Link to={exam.primaryTo} className="button button--primary button--sm">
                    {t("examCalStudyNotes")} <ArrowRight size={14} aria-hidden />
                  </Link>
                  <Link to={exam.secondaryTo} className="button button--secondary button--sm">
                    {t(exam.secondaryLabelKey)}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p className="muted cal-note">{t("examCalWindowNote")}</p>
        </section>
      </div>
    </>
  );
}

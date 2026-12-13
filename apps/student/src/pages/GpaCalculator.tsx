import "../lib/strings/load-pages.js";
import { Calculator, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { ShareButton } from "../components/ShareButton.js";
import { Breadcrumbs } from "../components/ui.js";
import {
  CDC_GRADE_BANDS,
  calculateGpa,
  evaluateSubject,
  GPA_PRESETS,
  type GpaPresetId,
  type SubjectMarkInput,
} from "../lib/gpa.js";
import { useT } from "../lib/i18n.js";
import { useJsonLd, usePageMeta } from "../lib/title.js";

const PRESET_ORDER: GpaPresetId[] = ["see", "neb_science", "neb_management"];

function clonePreset(id: GpaPresetId): SubjectMarkInput[] {
  return GPA_PRESETS[id].subjects.map((s) => ({ ...s }));
}

const numVal = (raw: string, fallback: number): number => {
  if (raw.trim() === "") return 0;
  const n = Number(raw);
  return Number.isFinite(n) ? n : fallback;
};

/**
 * Interactive SEE & NEB GPA Calculator (CDC 2078 directive, amended 2080).
 * Lazy-loaded so visitors opening lessons or home pay zero JS bundle cost.
 */
export function GpaCalculator() {
  const { t } = useT();
  const [preset, setPreset] = useState<GpaPresetId>("see");
  const [subjects, setSubjects] = useState<SubjectMarkInput[]>(() => clonePreset("see"));

  usePageMeta({
    title: t("gpaPageTitle"),
    description: t("gpaPageDescription"),
  });
  useJsonLd("gpa-calculator", {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: t("gpaPageTitle"),
    description: t("gpaPageDescription"),
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    url: `${window.location.origin}/gpa-calculator`,
    provider: { "@type": "EducationalOrganization", name: "Neponix", url: window.location.origin },
  });

  const summary = calculateGpa(subjects);

  const selectPreset = (next: GpaPresetId) => {
    setPreset(next);
    setSubjects(clonePreset(next));
  };

  const updateRow = (id: string, patch: Partial<SubjectMarkInput>) => {
    setSubjects((prev) => prev.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  };

  const removeRow = (id: string) => {
    setSubjects((prev) => (prev.length > 1 ? prev.filter((row) => row.id !== id) : prev));
  };

  const addSubject = () => {
    setSubjects((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}-${prev.length + 1}`,
        name: `Subject ${prev.length + 1}`,
        creditHour: 4,
        theory: 55,
        theoryFull: 75,
        practical: 22,
        practicalFull: 25,
      },
    ]);
  };

  const shareText =
    summary.gpa !== null
      ? `My ${GPA_PRESETS[preset].label} GPA is ${summary.gpa.toFixed(2)} (Grade ${summary.overallGrade}, ${summary.overallPct.toFixed(1)}%) on Neponix CDC 2078 Calculator!`
      : `Checking my ${GPA_PRESETS[preset].label} grades (${summary.ngCount} NG under CDC 2078 35% Theory / 40% Practical rules) on Neponix.`;

  return (
    <>
      <div className="page-band">
        <div className="container page-head">
          <Breadcrumbs items={[{ label: t("navHome"), to: "/" }, { label: t("navGpa") }]} />
          <h1 className="page-head__title">{t("gpaTitle")}</h1>
          <p className="page-head__lead">{t("gpaLead")}</p>
        </div>
      </div>

      <div className="container page-body stack-lg">
        <div className="directory-tabs" role="tablist" aria-label={t("gpaStreamLabel")}>
          {PRESET_ORDER.map((id) => {
            const selected = preset === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                className="directory-tabs__tab"
                onClick={() => selectPreset(id)}
              >
                {GPA_PRESETS[id].label}
              </button>
            );
          })}
        </div>

        <section className={`gpa-summary${summary.ngCount > 0 ? " gpa-summary--ng" : ""}`} aria-live="polite">
          <div className="gpa-summary__score">
            <span className="gpa-summary__eyebrow">{t("gpaOverallLabel")}</span>
            <strong className="gpa-summary__value">
              {summary.gpa !== null ? summary.gpa.toFixed(2) : "NG"}
            </strong>
            <span className={`gpa-grade-pill${summary.overallGrade === "NG" ? " is-ng" : ""}`}>
              Grade {summary.overallGrade}
            </span>
          </div>
          <div className="gpa-summary__details">
            <p className="gpa-summary__meta">
              {t("gpaSummarySub", {
                pct: summary.overallPct.toFixed(1),
                credits: String(summary.totalCreditHours),
                count: String(summary.rows.length),
              })}
            </p>
            {summary.ngCount > 0 ? (
              <p className="gpa-summary__note is-ng">{t("gpaNgAlert", { n: String(summary.ngCount) })}</p>
            ) : (
              <p className="gpa-summary__note">{t("gpaPassNote")}</p>
            )}
            <div className="gpa-summary__actions">
              <ShareButton
                title={t("gpaPageTitle")}
                text={shareText}
                url={`${window.location.origin}/gpa-calculator`}
                variant="button"
              />
              <button
                type="button"
                className="button button--ghost"
                onClick={() => setSubjects(clonePreset(preset))}
              >
                <RotateCcw size={16} aria-hidden /> {t("gpaReset")}
              </button>
            </div>
          </div>
        </section>

        <section className="gpa-card" aria-label={GPA_PRESETS[preset].label}>
          <div className="gpa-card__head">
            <div>
              <h2 className="h3">{GPA_PRESETS[preset].label}</h2>
              <p className="muted">{GPA_PRESETS[preset].subtitle}</p>
            </div>
            <button type="button" className="button button--secondary button--sm" onClick={addSubject}>
              <Plus size={16} aria-hidden /> {t("gpaAddSubject")}
            </button>
          </div>

          <div className="gpa-table-wrap">
            <table className="gpa-table">
              <thead>
                <tr>
                  <th>{t("gpaSubject")}</th>
                  <th>{t("gpaCreditHour")}</th>
                  <th>{t("gpaTheory")} (≥35%)</th>
                  <th>{t("gpaPractical")} (≥40%)</th>
                  <th>{t("gpaTotal")}</th>
                  <th>{t("gpaGrade")}</th>
                  <th aria-label="Remove" />
                </tr>
              </thead>
              <tbody>
                {subjects.map((row, idx) => {
                  const evalRow = summary.rows[idx] ?? evaluateSubject(row);
                  const theoryLow = evalRow.theoryPct < 35;
                  const practicalLow = evalRow.practicalPct !== null && evalRow.practicalPct < 40;
                  return (
                    <tr key={row.id} className={evalRow.grade === "NG" ? "is-ng-row" : undefined}>
                      <td>
                        <input
                          type="text"
                          aria-label={`${t("gpaSubject")} ${idx + 1}`}
                          value={row.name}
                          onChange={(e) => updateRow(row.id, { name: e.target.value })}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min={0.5}
                          max={16}
                          step={0.5}
                          className="gpa-num"
                          aria-label={`${row.name} ${t("gpaCreditHour")}`}
                          value={row.creditHour}
                          onChange={(e) =>
                            updateRow(row.id, { creditHour: numVal(e.target.value, row.creditHour) })
                          }
                        />
                      </td>
                      <td>
                        <div className={`gpa-mark-pair${theoryLow ? " is-low" : ""}`}>
                          <input
                            type="number"
                            min={0}
                            max={row.theoryFull}
                            step={0.5}
                            className="gpa-num"
                            aria-label={`${row.name} ${t("gpaTheory")} obtained`}
                            value={row.theory}
                            onChange={(e) => updateRow(row.id, { theory: numVal(e.target.value, 0) })}
                          />
                          <span>/</span>
                          <input
                            type="number"
                            min={1}
                            max={200}
                            className="gpa-num"
                            aria-label={`${row.name} ${t("gpaTheory")} full marks`}
                            value={row.theoryFull}
                            onChange={(e) =>
                              updateRow(row.id, { theoryFull: Math.max(1, numVal(e.target.value, 75)) })
                            }
                          />
                        </div>
                      </td>
                      <td>
                        <div className={`gpa-mark-pair${practicalLow ? " is-low" : ""}`}>
                          <input
                            type="number"
                            min={0}
                            max={row.practicalFull}
                            step={0.5}
                            className="gpa-num"
                            disabled={row.practicalFull === 0}
                            aria-label={`${row.name} ${t("gpaPractical")} obtained`}
                            value={row.practical}
                            onChange={(e) => updateRow(row.id, { practical: numVal(e.target.value, 0) })}
                          />
                          <span>/</span>
                          <input
                            type="number"
                            min={0}
                            max={200}
                            className="gpa-num"
                            aria-label={`${row.name} ${t("gpaPractical")} full marks`}
                            value={row.practicalFull}
                            onChange={(e) => {
                              const nextFull = Math.max(0, numVal(e.target.value, 0));
                              updateRow(row.id, {
                                practicalFull: nextFull,
                                practical: Math.min(row.practical, nextFull),
                              });
                            }}
                          />
                        </div>
                      </td>
                      <td className="gpa-total-cell">
                        <strong>
                          {evalRow.total}/{evalRow.totalFull}
                        </strong>{" "}
                        <span className="muted">({evalRow.totalPct.toFixed(0)}%)</span>
                      </td>
                      <td>
                        <span className={`gpa-grade-pill${evalRow.grade === "NG" ? " is-ng" : ""}`}>
                          {evalRow.grade}
                          {evalRow.gradePoint !== null ? ` · ${evalRow.gradePoint.toFixed(1)}` : ""}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="icon-button"
                          aria-label={`Remove ${row.name}`}
                          disabled={subjects.length <= 1}
                          onClick={() => removeRow(row.id)}
                        >
                          <Trash2 size={16} aria-hidden />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="gpa-card" aria-labelledby="cdc-scale-title">
          <div className="gpa-card__head">
            <h2 id="cdc-scale-title" className="h3">
              <Calculator size={18} aria-hidden className="inline-icon" /> {t("gpaScaleTitle")}
            </h2>
          </div>
          {/* The scale is wider than a phone: the keyboard can focus it to scroll it (WCAG 2.1.1). */}
          {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be focusable. */}
          <div className="gpa-table-wrap" tabIndex={0}>
            <table className="gpa-table gpa-scale-table">
              <thead>
                <tr>
                  <th>Percent Range</th>
                  <th>Letter Grade</th>
                  <th>Grade Point (GP)</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {CDC_GRADE_BANDS.map((band, i) => {
                  const prev = CDC_GRADE_BANDS[i - 1];
                  const range =
                    band.grade === "A+"
                      ? "90% and above"
                      : band.grade === "NG"
                        ? "Below 35% Theory (or <40% Practical)"
                        : `${band.minPercent}% to below ${prev?.minPercent ?? 100}%`;
                  return (
                    <tr key={band.grade}>
                      <td>{range}</td>
                      <td>
                        <strong>{band.grade}</strong>
                      </td>
                      <td>{band.gradePoint !== null ? band.gradePoint.toFixed(1) : "—"}</td>
                      <td>{band.label}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="gpa-links">
            <Link to="/classes/see-grade-10" className="button button--secondary button--sm">
              SEE Class 10 notes
            </Link>
            <Link to="/classes/neb-grade-12" className="button button--secondary button--sm">
              NEB Class 12 notes
            </Link>
            <Link to="/exams" className="button button--primary button--sm">
              Take a timed mock test
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

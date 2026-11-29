import type { Locale } from "@elearning/contracts";
import { Check } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Logo } from "../components/Logo.js";
import { Button, ErrorState, Skeleton } from "../components/ui.js";
import { useOutline } from "../lib/data.js";
import { PROVINCES } from "../lib/districts.js";
import { titleOf, useT } from "../lib/i18n.js";
import { updatePrefs, usePrefs } from "../lib/prefs.js";
import { usePageMeta } from "../lib/title.js";

/** Onboarding in at most three steps (S-05): language → subjects → optional school and district. */
export function Onboarding() {
  const { t, locale } = useT();
  usePageMeta({ title: t("landingStart"), noindex: true });
  const prefs = usePrefs();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const { outline, program, catalog } = useOutline();
  const [subjects, setSubjects] = useState<string[]>(prefs.subjects);
  const [school, setSchool] = useState(prefs.school);
  const [district, setDistrict] = useState(prefs.district);

  const finish = () => {
    updatePrefs({
      onboarded: true,
      subjects,
      school: school.trim(),
      district,
      curriculumId: program?.curriculumId ?? null,
    });
    navigate("/", { replace: true });
  };

  return (
    <div className="onboarding">
      <div className="onboarding__top">
        <span className="brand-lockup">
          <Logo size={36} />
          <span className="brand-lockup__name">{t("appName")}</span>
        </span>
        <span className="onboarding__step">{t("stepOf", { n: step, total: 3 })}</span>
      </div>
      <div className="steps-bar" aria-hidden>
        {[1, 2, 3].map((s) => (
          <span key={s} className={s <= step ? "is-on" : ""} />
        ))}
      </div>

      {step === 1 ? (
        <section className="onboarding__body">
          <h1 className="onboarding__title">{t("chooseLanguage")}</h1>
          <p className="muted">{t("chooseLanguageHint")}</p>
          <div className="choices choices--big" role="radiogroup" aria-label={t("chooseLanguage")}>
            {(
              [
                ["ne", "नेपाली", "Nepali"],
                ["en", "English", "अंग्रेजी"],
              ] as [Locale, string, string][]
            ).map(([value, label, sub]) => (
              <label key={value} className={`choice choice--card${locale === value ? " is-selected" : ""}`}>
                <input
                  type="radio"
                  name="locale"
                  checked={locale === value}
                  onChange={() => updatePrefs({ locale: value })}
                />
                <span>
                  <strong lang={value}>{label}</strong>
                  <small>{sub}</small>
                </span>
                <Check size={20} aria-hidden className="choice__tick" />
              </label>
            ))}
          </div>
          <div className="onboarding__actions">
            <Button variant="primary" block onClick={() => setStep(2)}>
              {t("continue")}
            </Button>
            <p className="subtle center">{t("noAccountNeeded")}</p>
          </div>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="onboarding__body">
          {(catalog.data?.programs.length ?? 0) > 1 ? (
            <>
              <p className="muted">{t("programHint")}</p>
              <fieldset className="lang-switch lang-switch--wide">
                <legend className="visually-hidden">{t("program")}</legend>
                {catalog.data?.programs.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={program?.curriculumId === p.curriculumId}
                    onClick={() => {
                      setSubjects([]);
                      updatePrefs({ curriculumId: p.curriculumId, subjects: [], lastTopic: null });
                    }}
                  >
                    {locale === "ne" ? p.nameNe : p.nameEn}
                  </button>
                ))}
              </fieldset>
            </>
          ) : null}
          <h1 className="onboarding__title">{t("chooseSubjects")}</h1>
          <p className="muted">{t("chooseSubjectsHint")}</p>
          {catalog.error || outline.error ? (
            <ErrorState onRetry={() => void (catalog.error ? catalog.refetch() : outline.refetch())} />
          ) : outline.isPending ? (
            <Skeleton lines={4} />
          ) : (
            <div className="choices choices--big">
              {outline.data?.subjects.map((s) => (
                <label
                  key={s.id}
                  className={`choice choice--card${subjects.includes(s.id) ? " is-selected" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={subjects.includes(s.id)}
                    onChange={(e) =>
                      setSubjects(e.target.checked ? [...subjects, s.id] : subjects.filter((x) => x !== s.id))
                    }
                  />
                  <span>
                    <strong>{titleOf(s, locale)}</strong>
                    <small>
                      {s.counts.lessons > 0
                        ? t(s.counts.lessons === 1 ? "lesson1" : "lessons", { n: s.counts.lessons })
                        : t("comingSoon")}
                    </small>
                  </span>
                  <Check size={20} aria-hidden className="choice__tick" />
                </label>
              ))}
            </div>
          )}
          <div className="onboarding__actions">
            <Button variant="primary" block disabled={subjects.length === 0} onClick={() => setStep(3)}>
              {t("continue")}
            </Button>
            <Button variant="ghost" block onClick={() => setStep(1)}>
              {t("back")}
            </Button>
          </div>
        </section>
      ) : null}

      {step === 3 ? (
        <section className="onboarding__body">
          <h1 className="onboarding__title">{t("aboutYou")}</h1>
          <p className="muted">{t("aboutYouHint")}</p>
          <label className="field">
            <span className="field__label">{t("school")}</span>
            <input
              value={school}
              maxLength={120}
              autoComplete="organization"
              onChange={(e) => setSchool(e.target.value)}
            />
          </label>
          <label className="field">
            <span className="field__label">{t("district")}</span>
            <select value={district} onChange={(e) => setDistrict(e.target.value)}>
              <option value="">{t("chooseDistrict")}</option>
              {PROVINCES.map((p) => (
                <optgroup key={p.en} label={locale === "ne" ? p.ne : p.en}>
                  {p.districts.map(([code, ne, en]) => (
                    <option key={code} value={code}>
                      {locale === "ne" ? ne : en}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <div className="onboarding__actions">
            <Button variant="primary" block onClick={finish}>
              {t("startLearning")}
            </Button>
            <Button
              variant="ghost"
              block
              onClick={() => {
                setSchool("");
                setDistrict("");
                updatePrefs({
                  onboarded: true,
                  subjects,
                  school: "",
                  district: "",
                  curriculumId: program?.curriculumId ?? null,
                });
                navigate("/", { replace: true });
              }}
            >
              {t("skip")}
            </Button>
          </div>
        </section>
      ) : null}
    </div>
  );
}

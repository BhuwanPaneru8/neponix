import { ChevronRight, HelpCircle, Languages, ShieldCheck, SunMoon, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ConfirmSheet } from "../components/ConfirmSheet.js";
import { Button } from "../components/ui.js";
import { useOutline } from "../lib/data.js";
import { PROVINCES } from "../lib/districts.js";
import { titleOf, useT } from "../lib/i18n.js";
import { clearPractice } from "../lib/practice.js";
import { resetPrefs, type ThemeChoice, updatePrefs, usePrefs } from "../lib/prefs.js";

/** Me / settings (screen 15): language, appearance, profile, subjects, help and privacy. */
export function Me() {
  const { t, locale } = useT();
  const prefs = usePrefs();
  const navigate = useNavigate();
  const { outline } = useOutline();
  const [school, setSchool] = useState(prefs.school);
  const [district, setDistrict] = useState(prefs.district);
  const [savedAt, setSavedAt] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);
  const theme = prefs.theme ?? "auto";

  return (
    <div className="page">
      <h1 className="page-title">{t("meTitle")}</h1>

      <section className="settings-card">
        <h2 className="settings-card__title">
          <Languages size={18} aria-hidden /> {t("language")}
        </h2>
        <fieldset className="lang-switch lang-switch--wide">
          <legend className="visually-hidden">{t("language")}</legend>
          {(["ne", "en"] as const).map((l) => (
            <button
              key={l}
              type="button"
              lang={l}
              aria-pressed={locale === l}
              onClick={() => updatePrefs({ locale: l })}
            >
              {l === "ne" ? "नेपाली" : "English"}
            </button>
          ))}
        </fieldset>
      </section>

      <section className="settings-card">
        <h2 className="settings-card__title">
          <SunMoon size={18} aria-hidden /> {t("appearance")}
        </h2>
        <fieldset className="lang-switch lang-switch--wide">
          <legend className="visually-hidden">{t("appearance")}</legend>
          {(
            [
              ["auto", "themeAuto"],
              ["light", "themeLight"],
              ["dark", "themeDark"],
            ] as [ThemeChoice, "themeAuto" | "themeLight" | "themeDark"][]
          ).map(([value, key]) => (
            <button
              key={value}
              type="button"
              aria-pressed={theme === value}
              onClick={() => updatePrefs({ theme: value })}
            >
              {t(key)}
            </button>
          ))}
        </fieldset>
      </section>

      <section className="settings-card">
        <h2 className="settings-card__title">{t("mySubjects")}</h2>
        <div className="choices">
          {outline.data?.subjects.map((s) => (
            <label key={s.id} className="choice">
              <input
                type="checkbox"
                checked={prefs.subjects.length === 0 || prefs.subjects.includes(s.id)}
                onChange={(e) => {
                  const current =
                    prefs.subjects.length === 0
                      ? (outline.data?.subjects.map((x) => x.id) ?? [])
                      : prefs.subjects;
                  const next = e.target.checked ? [...current, s.id] : current.filter((x) => x !== s.id);
                  if (next.length > 0) updatePrefs({ subjects: next });
                }}
              />
              <span>{titleOf(s, locale)}</span>
            </label>
          ))}
        </div>
      </section>

      <form
        className="settings-card"
        onSubmit={(e) => {
          e.preventDefault();
          updatePrefs({ school: school.trim(), district });
          setSavedAt(Date.now());
        }}
      >
        <h2 className="settings-card__title">{t("profile")}</h2>
        <label className="field">
          <span className="field__label">{t("school")}</span>
          <input value={school} maxLength={120} onChange={(e) => setSchool(e.target.value)} />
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
        <div className="row">
          <Button type="submit" variant="primary">
            {t("save")}
          </Button>
          {savedAt ? (
            <span className="subtle" role="status">
              {t("saved")}
            </span>
          ) : null}
        </div>
      </form>

      <nav className="settings-card settings-card--links">
        <Link to="/help" className="settings-link">
          <HelpCircle size={18} aria-hidden /> <span>{t("help")}</span> <ChevronRight size={18} aria-hidden />
        </Link>
      </nav>

      <section className="settings-card">
        <h2 className="settings-card__title">
          <ShieldCheck size={18} aria-hidden /> {t("privacy")}
        </h2>
        <p className="muted">{t("privacyText")}</p>
        <Button icon={Trash2} className="button--danger" onClick={() => setConfirmReset(true)}>
          {t("resetDevice")}
        </Button>
      </section>
      {confirmReset ? (
        <ConfirmSheet
          title={t("resetDevice")}
          text={t("resetConfirm")}
          confirm={t("resetDevice")}
          cancel={t("cancel")}
          danger
          onConfirm={() => {
            resetPrefs();
            clearPractice();
            navigate("/welcome", { replace: true });
          }}
          onCancel={() => setConfirmReset(false)}
        />
      ) : null}
    </div>
  );
}

/** Help (screen 18): short answers to the questions students ask most. */
export function Help() {
  const { t } = useT();
  const faqs = [
    ["faq1q", "faq1a"],
    ["faq2q", "faq2a"],
    ["faq3q", "faq3a"],
    ["faq4q", "faq4a"],
  ] as const;
  return (
    <div className="page">
      <h1 className="page-title">{t("helpTitle")}</h1>
      <div className="faq">
        {faqs.map(([q, a]) => (
          <details key={q} className="faq__item">
            <summary>{t(q)}</summary>
            <p>{t(a)}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

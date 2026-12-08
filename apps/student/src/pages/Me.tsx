import { formatBsDate } from "@elearning/contracts/calendar";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ChevronRight,
  Cloud,
  Download,
  FileDown,
  GraduationCap,
  HelpCircle,
  LogOut,
  RefreshCw,
  ShieldCheck,
  SunMoon,
  Target,
  Trash2,
  UserX,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ConfirmSheet } from "../components/ConfirmSheet.js";
import { DeleteAccountSheet } from "../components/DeleteAccountSheet.js";
import { MyClasses } from "../components/MyClasses.js";
import { SavedList } from "../components/SavedList.js";
import { Button } from "../components/ui.js";
import { normalizeWeeklyGoal, WEEKLY_GOAL_CHOICES } from "../lib/activity.js";
import { api } from "../lib/api.js";
import { useOfflinePacks, useOutline } from "../lib/data.js";
import { PROVINCES } from "../lib/districts.js";
import { titleOf, useT } from "../lib/i18n.js";
import { clearPractice } from "../lib/practice.js";
import { resetPrefs, type ThemeChoice, updatePrefs, usePrefs } from "../lib/prefs.js";
import { programInfo, sortPrograms } from "../lib/programs.js";
import { clearSyncMeta, getLastSyncedAt, syncNow } from "../lib/sync.js";
import { useDocumentTitle } from "../lib/title.js";

/** Me / settings (screen 15): language, appearance, profile, subjects, help and privacy. */
export function Me() {
  const { t, locale } = useT();
  useDocumentTitle(t("meTitle"));
  const prefs = usePrefs();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { outline, catalog, program } = useOutline();
  const { packs, removePack, clearAllPacks } = useOfflinePacks();
  const session = useQuery({
    queryKey: ["auth-session"],
    queryFn: ({ signal }) => api.authSession(signal),
    staleTime: 60_000,
    retry: false,
  });
  const totalPackKb = packs.reduce((sum, p) => sum + p.sizeKb, 0);
  const [school, setSchool] = useState(prefs.school);
  const [district, setDistrict] = useState(prefs.district);
  const [savedAt, setSavedAt] = useState(0);
  const [syncing, setSyncing] = useState(false);
  const [syncState, setSyncState] = useState<"idle" | "done" | "error">("idle");
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(() => getLastSyncedAt());
  const [confirmSwitch, setConfirmSwitch] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadFailed, setDownloadFailed] = useState(false);
  const [accountDeleted, setAccountDeleted] = useState(false);
  const theme = prefs.theme ?? "auto";

  const handleSync = async () => {
    setSyncing(true);
    setSyncState("idle");
    try {
      const res = await syncNow();
      setLastSyncedAt(res.syncedAt);
      setSyncState("done");
    } catch {
      setSyncState("error");
    } finally {
      setSyncing(false);
    }
  };

  const handleDownload = async () => {
    setDownloading(true);
    setDownloadFailed(false);
    try {
      const { blob, filename } = await api.downloadMyData();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.append(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      setDownloadFailed(true);
    } finally {
      setDownloading(false);
    }
  };

  const handleAccountDeleted = async (alsoClearDevice: boolean) => {
    setConfirmDelete(false);
    clearSyncMeta();
    setLastSyncedAt(null);
    if (alsoClearDevice) {
      resetPrefs();
      clearPractice();
      void clearAllPacks();
    }
    await queryClient.invalidateQueries({ queryKey: ["auth-session"] });
    if (alsoClearDevice) navigate("/welcome", { replace: true });
    else setAccountDeleted(true);
  };

  const handleSwitchLearner = async () => {
    try {
      await api.signOut();
    } catch {
      // Clear local device state even if offline when switching learners on a shared phone.
    }
    resetPrefs();
    clearPractice();
    clearSyncMeta();
    await queryClient.invalidateQueries({ queryKey: ["auth-session"] });
    navigate("/welcome", { replace: true });
  };

  return (
    <>
      <div className="page-band">
        <div className="container page-head">
          <h1 className="page-head__title">
            {session.data?.user ? session.data.user.name || t("meTitle") : t("meTitle")}
          </h1>
          <p className="page-head__lead">{session.data?.user ? session.data.user.email : t("meGuestLead")}</p>
          {!session.data?.user ? (
            <div className="page-head__actions">
              <Link to="/account?mode=signup" className="button button--primary">
                {t("createAccount")}
              </Link>
              <Link to="/account" className="button button--secondary">
                {t("signIn")}
              </Link>
            </div>
          ) : null}
        </div>
      </div>
      <div className="container page-body">
        <div className="settings-columns">
          <SavedList />
          <MyClasses signedIn={Boolean(session.data?.user)} />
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

          <section className="settings-card" id="weekly-goal" aria-labelledby="weekly-goal-heading">
            <h2 id="weekly-goal-heading" className="settings-card__title">
              <Target size={18} aria-hidden /> {t("weeklyGoalTargetLabel")}
            </h2>
            <p className="muted settings-card__desc">{t("weeklyGoalIntro")}</p>
            <fieldset className="lang-switch lang-switch--wide">
              <legend className="visually-hidden">{t("weeklyGoalTargetLabel")}</legend>
              {WEEKLY_GOAL_CHOICES.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  aria-pressed={normalizeWeeklyGoal(prefs.weeklyGoal) === choice}
                  onClick={() => updatePrefs({ weeklyGoal: choice })}
                >
                  {t("weeklyGoalOption", { n: choice })}
                </button>
              ))}
            </fieldset>
          </section>

          {(catalog.data?.programs.length ?? 0) > 1 ? (
            <section className="settings-card">
              <h2 className="settings-card__title">
                <GraduationCap size={18} aria-hidden /> {t("program")}
              </h2>
              <select
                aria-label={t("program")}
                value={program?.curriculumId ?? ""}
                onChange={(e) => updatePrefs({ curriculumId: e.target.value, subjects: [], lastTopic: null })}
              >
                {sortPrograms(catalog.data?.programs ?? []).map((p) => (
                  <option key={p.id} value={p.curriculumId}>
                    {programInfo(p).name}
                    {programInfo(p).board ? ` (${programInfo(p).board})` : ""}
                  </option>
                ))}
              </select>
            </section>
          ) : null}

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

          <section className="settings-card">
            <h2 className="settings-card__title">
              <Download size={18} aria-hidden /> {t("offlineDownloadsTitle")}
            </h2>
            {packs.length === 0 ? (
              <p className="muted">{t("offlineDownloadsEmpty")}</p>
            ) : (
              <>
                <p className="subtle">
                  {t(packs.length === 1 ? "offlineDownloadsTotal1" : "offlineDownloadsTotal", {
                    n: packs.length,
                    kb: totalPackKb,
                  })}
                </p>
                <ul className="offline-list">
                  {packs.map((pack) => (
                    <li key={pack.chapterId} className="offline-row">
                      <Link to={`/chapters/${pack.chapterId}`} className="offline-row__link">
                        <span className="offline-row__title">{titleOf(pack, locale)}</span>
                        <span className="offline-row__meta">
                          {t("offlineSavedSize", { kb: pack.sizeKb })}
                        </span>
                      </Link>
                      <button
                        type="button"
                        className="offline-row__remove"
                        onClick={() => void removePack(pack.chapterId)}
                      >
                        {t("offlineRemove")}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section className="settings-card">
            <h2 className="settings-card__title">
              <Cloud size={18} aria-hidden /> {t("cloudSyncTitle")}
            </h2>
            {session.data?.user ? (
              <>
                <p className="muted">
                  {t("cloudSyncSignedIn", { name: session.data.user.name || session.data.user.email })}
                </p>
                {lastSyncedAt ? (
                  <p className="subtle">
                    {t("lastSyncedOn", { date: formatBsDate(new Date(lastSyncedAt), locale) })}
                  </p>
                ) : null}
                <div className="row" style={{ flexWrap: "wrap" }}>
                  <Button icon={RefreshCw} disabled={syncing} onClick={() => void handleSync()}>
                    {syncing ? t("cloudSyncing") : t("cloudSyncNow")}
                  </Button>
                  <Button icon={LogOut} onClick={() => setConfirmSwitch(true)}>
                    {t("switchLearner")}
                  </Button>
                </div>
                {syncState === "done" ? (
                  <p className="subtle" role="status">
                    {t("cloudSyncDone")}
                  </p>
                ) : syncState === "error" ? (
                  <p className="offline-err" role="status">
                    {t("cloudSyncFailed")}
                  </p>
                ) : null}
                <div className="settings-subsection">
                  <h3 className="settings-subsection__title">{t("yourData")}</h3>
                  <p className="subtle">{t("yourDataText")}</p>
                  <div className="row" style={{ flexWrap: "wrap" }}>
                    <Button icon={FileDown} disabled={downloading} onClick={() => void handleDownload()}>
                      {downloading ? t("preparingDownload") : t("downloadMyData")}
                    </Button>
                    <Button icon={UserX} className="button--danger" onClick={() => setConfirmDelete(true)}>
                      {t("deleteAccount")}
                    </Button>
                  </div>
                  {downloadFailed ? (
                    <p className="offline-err" role="status">
                      {t("downloadFailed")}
                    </p>
                  ) : null}
                </div>
              </>
            ) : (
              <div className="stack">
                {accountDeleted ? (
                  <p className="subtle" role="status">
                    {t("accountDeleted")}
                  </p>
                ) : null}
                <p className="muted">{t("cloudSyncGuest")}</p>
                <Link to="/account" className="button button--primary" style={{ alignSelf: "flex-start" }}>
                  {t("signInOrCreate")}
                </Link>
              </div>
            )}
          </section>

          <nav className="settings-card settings-card--links">
            <Link to="/help" className="settings-link">
              <HelpCircle size={18} aria-hidden /> <span>{t("help")}</span>{" "}
              <ChevronRight size={18} aria-hidden />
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
        </div>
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
              clearSyncMeta();
              void clearAllPacks();
              navigate("/welcome", { replace: true });
            }}
            onCancel={() => setConfirmReset(false)}
          />
        ) : null}
        {confirmDelete ? (
          <DeleteAccountSheet
            onDeleted={(alsoClearDevice) => void handleAccountDeleted(alsoClearDevice)}
            onCancel={() => setConfirmDelete(false)}
          />
        ) : null}
        {confirmSwitch ? (
          <ConfirmSheet
            title={t("switchLearner")}
            text={t("switchLearnerConfirm")}
            confirm={t("switchLearner")}
            cancel={t("cancel")}
            danger
            onConfirm={() => void handleSwitchLearner()}
            onCancel={() => setConfirmSwitch(false)}
          />
        ) : null}
      </div>
    </>
  );
}

/** Help (screen 18): short answers to the questions students ask most. */
export function Help() {
  const { t } = useT();
  useDocumentTitle(t("helpTitle"));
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

import "../lib/strings/load-pages.js";
import type { LearnerProfile } from "@elearning/contracts";
import { formatBsDate } from "@elearning/contracts/calendar";
import { chapterPath } from "@elearning/contracts/paths";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BadgeCheck,
  BookOpen,
  ChevronRight,
  Cloud,
  Download,
  FileDown,
  HelpCircle,
  KeyRound,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  SunMoon,
  Trash2,
  UserRound,
  UserX,
} from "lucide-react";
import { type FormEvent, type ReactNode, useId, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ConfirmSheet } from "../components/ConfirmSheet.js";
import { DeleteAccountSheet } from "../components/DeleteAccountSheet.js";
import { MyClasses } from "../components/MyClasses.js";
import { SavedList } from "../components/SavedList.js";
import { Button } from "../components/ui.js";
import { normalizeWeeklyGoal, WEEKLY_GOAL_CHOICES } from "../lib/activity.js";
import { type AuthSessionUser, api, HttpError } from "../lib/api.js";
import { authApi, authErrorMessage, looksLikeMobile } from "../lib/auth.js";
import { useOfflinePacks, useOutline } from "../lib/data.js";
import { PROVINCES } from "../lib/districts.js";
import { titleOf, useT } from "../lib/i18n.js";
import { clearLedger } from "../lib/ledger.js";
import { initialsOf } from "../lib/people.js";
import { clearPractice, usePractice } from "../lib/practice.js";
import { resetPrefs, savedList, type ThemeChoice, updatePrefs, usePrefs } from "../lib/prefs.js";
import { mainClassesFirst, programInfo } from "../lib/programs.js";
import { clearSyncMeta, getLastSyncedAt, syncNow } from "../lib/sync.js";
import { useDocumentTitle } from "../lib/title.js";

type T = ReturnType<typeof useT>["t"];

/** "+9779812345678" → "+977 981-2345678", the way Nepali mobiles are usually written. */
export function formatMobile(phone: string | null): string | null {
  if (!phone) return null;
  const m = /^\+977(\d{3})(\d{7})$/.exec(phone);
  return m ? `+977 ${m[1]}-${m[2]}` : phone;
}

export const districtName = (code: string | null): string | null => {
  if (!code) return null;
  for (const p of PROVINCES) for (const [c, , en] of p.districts) if (c === code) return en;
  return null;
};

const SECTIONS = [
  ["details", "profSecDetails"],
  ["study", "profSecStudy"],
  ["library", "profSecLibrary"],
  ["device", "profSecDevice"],
  ["security", "profSecSecurity"],
  ["help", "profSecHelp"],
] as const;

/**
 * The learner's profile (D-136), `/me`: who they are, what they study, what they saved, this
 * phone's settings, sign-in and security, and their data. Guests see the same page for this phone.
 */
export function Me() {
  const { t } = useT();
  useDocumentTitle(t("meTitle"));
  const session = useQuery({
    queryKey: ["auth-session"],
    queryFn: ({ signal }) => api.authSession(signal),
    staleTime: 60_000,
    retry: false,
  });
  const user = session.data?.user ?? null;
  const profile = useQuery({
    queryKey: ["my-profile"],
    queryFn: ({ signal }) => api.profile(signal),
    enabled: Boolean(user),
    staleTime: 60_000,
    retry: 1,
  });
  const [accountDeleted, setAccountDeleted] = useState(false);

  return (
    <>
      <ProfileHeader user={user} profile={profile.data ?? null} loading={session.isPending} />
      <div className="container page-body profile-layout">
        <nav className="profile-nav" aria-label={t("profNavLabel")}>
          <ul>
            {SECTIONS.map(([id, key]) => (
              <li key={id}>
                <a href={`#${id}`}>{t(key)}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="profile-main">
          {accountDeleted ? (
            <p className="notice" role="status">
              {t("accountDeleted")}
            </p>
          ) : null}
          <ProfileSection id="details" title={t("profSecDetails")} icon={UserRound}>
            {user ? (
              profile.data ? (
                <AccountDetails profile={profile.data} />
              ) : profile.isError ? (
                <div className="settings-card">
                  <p className="muted">{t("profLoadFailed")}</p>
                  <Button onClick={() => void profile.refetch()}>{t("retry")}</Button>
                </div>
              ) : (
                <div className="settings-card">
                  <div className="skeleton skeleton--row" aria-busy="true" />
                  <div className="skeleton skeleton--row" />
                </div>
              )
            ) : (
              <DeviceDetails />
            )}
          </ProfileSection>

          <ProfileSection id="study" title={t("profSecStudy")} icon={BookOpen}>
            <StudyPreferences />
          </ProfileSection>

          <ProfileSection id="library" title={t("profSecLibrary")} icon={BadgeCheck}>
            <div className="profile-pair">
              <SavedList />
              <MyClasses signedIn={Boolean(user)} />
            </div>
          </ProfileSection>

          <ProfileSection id="device" title={t("profSecDevice")} icon={Smartphone}>
            <ThisPhone />
          </ProfileSection>

          <ProfileSection id="security" title={t("profSecSecurity")} icon={ShieldCheck}>
            {user ? (
              <Security
                user={user}
                profile={profile.data ?? null}
                onDeleted={() => setAccountDeleted(true)}
              />
            ) : (
              <div className="settings-card">
                <p className="muted">{t("cloudSyncGuest")}</p>
                <div className="row row--wrap">
                  <Link to="/account?mode=signup" className="button button--primary">
                    {t("createAccount")}
                  </Link>
                  <Link to="/account" className="button button--secondary">
                    {t("signIn")}
                  </Link>
                </div>
              </div>
            )}
          </ProfileSection>

          <ProfileSection id="help" title={t("profSecHelp")} icon={HelpCircle}>
            <HelpAndPrivacy />
          </ProfileSection>
        </div>
      </div>
    </>
  );
}

function ProfileSection({
  id,
  title,
  icon: Icon,
  children,
}: {
  id: string;
  title: string;
  icon: typeof UserRound;
  children: ReactNode;
}) {
  return (
    <section id={id} className="profile-section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="profile-section__title">
        <Icon size={18} aria-hidden /> {title}
      </h2>
      {children}
    </section>
  );
}

/** Name, contact, class and a few honest numbers; for guests, an invitation to keep their work. */
function ProfileHeader({
  user,
  profile,
  loading,
}: {
  user: AuthSessionUser | null;
  profile: LearnerProfile | null;
  loading: boolean;
}) {
  const { t, locale } = useT();
  const prefs = usePrefs();
  const { sessions } = usePractice();
  const { program } = useOutline();
  const answered = sessions.reduce((n, s) => n + s.responses.length, 0);
  const info = program ? programInfo(program) : null;
  const name = profile?.name ?? user?.name ?? "";
  const stats: [number, string][] = [
    [prefs.doneTopics.length, t("profStatTopics")],
    [answered, t("profStatQuestions")],
    [savedList(prefs).length, t("profStatSaved")],
  ];
  return (
    <div className="page-band">
      <div className="container profile-head">
        <div className="profile-head__id">
          <span className={`profile-avatar${user ? "" : " profile-avatar--guest"}`} aria-hidden>
            {user ? initialsOf(name || user.email) : <UserRound size={30} />}
          </span>
          <div className="profile-head__text">
            <h1 className="profile-head__name">
              {loading ? t("meTitle") : user ? name || user.email : t("profGuestName")}
            </h1>
            {user ? (
              <p className="profile-head__meta">
                <span>{user.email}</span>
                {info ? <span>{info.board ? `${info.name} · ${info.board}` : info.name}</span> : null}
                {profile ? (
                  <span>
                    {t("profMemberSince", { date: formatBsDate(new Date(profile.memberSince), locale) })}
                  </span>
                ) : null}
              </p>
            ) : (
              <p className="profile-head__lead">{t("profGuestLead")}</p>
            )}
          </div>
        </div>
        {!user && !loading ? (
          <div className="page-head__actions">
            <Link to="/account?mode=signup" className="button button--primary">
              {t("createAccount")}
            </Link>
            <Link to="/account" className="button button--secondary">
              {t("signIn")}
            </Link>
          </div>
        ) : null}
        <dl className="profile-stats">
          {stats.map(([n, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{n.toLocaleString("en")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/** One "label: value" line in a details card. */
function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="detail-row">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function DistrictSelect({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const { t } = useT();
  return (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{t("chooseDistrict")}</option>
      {PROVINCES.map((p) => (
        <optgroup key={p.en} label={p.en}>
          {p.districts.map(([code, , en]) => (
            <option key={code} value={code}>
              {en}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}

/** A signed-in learner's details, kept on their account (D-136), shown first and edited in place. */
function AccountDetails({ profile }: { profile: LearnerProfile }) {
  const { t } = useT();
  const queryClient = useQueryClient();
  const prefs = usePrefs();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [school, setSchool] = useState("");
  const [district, setDistrict] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const startEditing = () => {
    setName(profile.name);
    setPhone(profile.phoneNumber?.replace(/^\+977/, "") ?? "");
    // What a learner typed on this phone before signing in is offered, not lost.
    setSchool(profile.schoolName ?? prefs.school);
    setDistrict(profile.districtCode ?? prefs.district);
    setError(null);
    setSaved(false);
    setEditing(true);
  };

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError(t("profNameRequired"));
    if (!looksLikeMobile(phone)) return setError(t("authPhoneInvalid"));
    setBusy(true);
    setError(null);
    try {
      const next = await api.updateProfile({
        name: name.trim(),
        phoneNumber: phone.trim(),
        schoolName: school.trim(),
        districtCode: district,
      });
      queryClient.setQueryData(["my-profile"], next);
      updatePrefs({ school: next.schoolName ?? "", district: next.districtCode ?? "" });
      await queryClient.invalidateQueries({ queryKey: ["auth-session"] });
      setEditing(false);
      setSaved(true);
    } catch (err) {
      setError(
        err instanceof HttpError && err.message === "invalid_phone_number"
          ? t("authPhoneInvalid")
          : t("profSaveFailed"),
      );
    } finally {
      setBusy(false);
    }
  };

  if (!editing) {
    return (
      <div className="settings-card">
        <div className="settings-card__head">
          <p className="muted settings-card__desc">{t("profDetailsLead")}</p>
          <Button className="button--sm" onClick={startEditing}>
            {t("profEdit")}
          </Button>
        </div>
        <dl className="detail-list">
          <DetailRow label={t("fullName")}>{profile.name}</DetailRow>
          <DetailRow label={t("email")}>
            <span>{profile.email}</span>{" "}
            {profile.emailVerified ? (
              <span className="badge badge--done">{t("profVerified")}</span>
            ) : (
              <span className="badge">{t("profNotVerified")}</span>
            )}
          </DetailRow>
          <DetailRow label={t("authPhone")}>
            {formatMobile(profile.phoneNumber) ?? <span className="subtle">{t("profNotSet")}</span>}
          </DetailRow>
          <DetailRow label={t("school")}>
            {profile.schoolName ?? <span className="subtle">{t("profNotSet")}</span>}
          </DetailRow>
          <DetailRow label={t("district")}>
            {districtName(profile.districtCode) ?? <span className="subtle">{t("profNotSet")}</span>}
          </DetailRow>
        </dl>
        {saved ? (
          <p className="subtle" role="status">
            {t("profSaved")}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form className="settings-card" onSubmit={(e) => void save(e)} noValidate>
      <label className="field">
        <span className="field__label">{t("fullName")}</span>
        <input
          value={name}
          required
          maxLength={80}
          autoComplete="name"
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <div className="field">
        <span className="field__label">{t("email")}</span>
        <input value={profile.email} readOnly aria-describedby="email-locked" className="field__readonly" />
        <span id="email-locked" className="field__hint">
          {t("profEmailLocked")}
        </span>
      </div>
      <div className="field">
        <label className="field__label" htmlFor="profile-phone">
          {t("authPhone")}
        </label>
        <span className="auth__phone">
          <span aria-hidden>+977</span>
          <input
            id="profile-phone"
            aria-describedby="profile-phone-hint"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="98XXXXXXXX"
            maxLength={16}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </span>
        <span id="profile-phone-hint" className="field__hint">
          {t("authPhoneHint")}
        </span>
      </div>
      <label className="field">
        <span className="field__label">
          {t("school")} <span className="subtle">{t("optional")}</span>
        </span>
        <input value={school} maxLength={120} onChange={(e) => setSchool(e.target.value)} />
      </label>
      <div className="field">
        <label className="field__label" htmlFor="profile-district">
          {t("district")} <span className="subtle">{t("optional")}</span>
        </label>
        <DistrictSelect id="profile-district" value={district} onChange={setDistrict} />
      </div>
      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : null}
      <div className="row row--wrap">
        <Button type="submit" variant="primary" disabled={busy}>
          {busy ? t("authWorking") : t("profSaveChanges")}
        </Button>
        <Button onClick={() => setEditing(false)} disabled={busy}>
          {t("cancel")}
        </Button>
      </div>
    </form>
  );
}

/** Without an account, school and district stay on this phone (S-05). */
function DeviceDetails() {
  const { t } = useT();
  const prefs = usePrefs();
  const [school, setSchool] = useState(prefs.school);
  const [district, setDistrict] = useState(prefs.district);
  const [savedAt, setSavedAt] = useState(0);
  return (
    <form
      className="settings-card"
      onSubmit={(e) => {
        e.preventDefault();
        updatePrefs({ school: school.trim(), district });
        setSavedAt(Date.now());
      }}
    >
      <p className="muted settings-card__desc">{t("profDetailsGuest")}</p>
      <label className="field">
        <span className="field__label">{t("school")}</span>
        <input value={school} maxLength={120} onChange={(e) => setSchool(e.target.value)} />
      </label>
      <div className="field">
        <label className="field__label" htmlFor="device-district">
          {t("district")}
        </label>
        <DistrictSelect id="device-district" value={district} onChange={setDistrict} />
      </div>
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
  );
}

/** Class, subjects and weekly goal: what Home and Today's practice are built from. */
function StudyPreferences() {
  const { t } = useT();
  const prefs = usePrefs();
  const { outline, catalog, program } = useOutline();
  const programs = mainClassesFirst(catalog.data?.programs ?? []);
  const subjects = outline.data?.subjects ?? [];
  return (
    <div className="settings-card">
      <p className="muted settings-card__desc">{t("profStudyLead")}</p>
      {programs.length > 1 ? (
        <label className="field">
          <span className="field__label">{t("profClass")}</span>
          <select
            value={program?.curriculumId ?? ""}
            onChange={(e) => updatePrefs({ curriculumId: e.target.value, subjects: [], lastTopic: null })}
          >
            {programs.map((p) => (
              <option key={p.id} value={p.curriculumId}>
                {programInfo(p).name}
                {programInfo(p).board ? ` (${programInfo(p).board})` : ""}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      {subjects.length > 0 ? (
        <fieldset className="field field--plain">
          <legend className="field__label">{t("mySubjects")}</legend>
          <div className="choices">
            {subjects.map((s) => (
              <label key={s.id} className="choice">
                <input
                  type="checkbox"
                  checked={prefs.subjects.length === 0 || prefs.subjects.includes(s.id)}
                  onChange={(e) => {
                    const current = prefs.subjects.length === 0 ? subjects.map((x) => x.id) : prefs.subjects;
                    const next = e.target.checked ? [...current, s.id] : current.filter((x) => x !== s.id);
                    if (next.length > 0) updatePrefs({ subjects: next });
                  }}
                />
                <span>{titleOf(s)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      <fieldset className="field field--plain" id="weekly-goal">
        <legend className="field__label">{t("weeklyGoalTargetLabel")}</legend>
        <span className="field__hint">{t("weeklyGoalIntro")}</span>
        <div className="lang-switch lang-switch--wide">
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
        </div>
      </fieldset>
    </div>
  );
}

/** Appearance and downloaded chapters belong to this phone, signed in or not. */
function ThisPhone() {
  const { t } = useT();
  const prefs = usePrefs();
  const { packs, removePack } = useOfflinePacks();
  const theme = prefs.theme ?? "light";
  const totalKb = packs.reduce((sum, p) => sum + p.sizeKb, 0);
  return (
    <div className="profile-pair">
      <div className="settings-card">
        <h3 className="settings-card__title">
          <SunMoon size={18} aria-hidden /> {t("appearance")}
        </h3>
        <fieldset className="lang-switch lang-switch--wide">
          <legend className="visually-hidden">{t("appearance")}</legend>
          {(
            [
              ["light", "themeLight"],
              ["dark", "themeDark"],
            ] as [ThemeChoice, "themeLight" | "themeDark"][]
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
      </div>
      {/* Saving chapters offline is no longer offered (D-163); learners who already saved some can still remove them. */}
      {packs.length > 0 ? (
        <div className="settings-card">
          <h3 className="settings-card__title">
            <Download size={18} aria-hidden /> {t("offlineDownloadsTitle")}
          </h3>
          <>
            <p className="subtle">
              {t(packs.length === 1 ? "offlineDownloadsTotal1" : "offlineDownloadsTotal", {
                n: packs.length,
                kb: totalKb,
              })}
            </p>
            <ul className="offline-list">
              {packs.map((pack) => (
                <li key={pack.chapterId} className="offline-row">
                  <Link
                    to={chapterPath({ id: pack.chapterId, titleEn: pack.titleEn, titleNe: pack.titleNe })}
                    className="offline-row__link"
                  >
                    <span className="offline-row__title">{titleOf(pack)}</span>
                    <span className="offline-row__meta">{t("offlineSavedSize", { kb: pack.sizeKb })}</span>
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
        </div>
      ) : null}
    </div>
  );
}

/** How the learner signs in, their password, backup, signing out, and their data (D-066, D-131). */
function Security({
  user,
  profile,
  onDeleted,
}: {
  user: AuthSessionUser;
  profile: LearnerProfile | null;
  onDeleted: () => void;
}) {
  const { t, locale } = useT();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { clearAllPacks } = useOfflinePacks();
  const methods = profile?.signInMethods ?? [];
  const hasPassword = methods.includes("password");
  const [syncing, setSyncing] = useState(false);
  const [syncState, setSyncState] = useState<"idle" | "done" | "error">("idle");
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(() => getLastSyncedAt());
  const [confirmSignOut, setConfirmSignOut] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadFailed, setDownloadFailed] = useState(false);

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

  const handleSignOut = async () => {
    try {
      await api.signOut();
    } catch {
      // Clear this phone even when offline, so the next student starts clean.
    }
    resetPrefs();
    clearPractice();
    clearLedger();
    clearSyncMeta();
    queryClient.removeQueries({ queryKey: ["my-profile"] });
    await queryClient.invalidateQueries({ queryKey: ["auth-session"] });
    navigate("/welcome", { replace: true });
  };

  const handleDeleted = async (alsoClearDevice: boolean) => {
    setConfirmDelete(false);
    clearSyncMeta();
    if (alsoClearDevice) {
      resetPrefs();
      clearPractice();
      clearLedger();
      void clearAllPacks();
    }
    queryClient.removeQueries({ queryKey: ["my-profile"] });
    await queryClient.invalidateQueries({ queryKey: ["auth-session"] });
    if (alsoClearDevice) navigate("/welcome", { replace: true });
    else onDeleted();
  };

  return (
    <>
      <div className="settings-card">
        <h3 className="settings-card__title">
          <KeyRound size={18} aria-hidden /> {t("profSignInMethods")}
        </h3>
        <ul className="method-list">
          <li className="method-row">
            <span className="method-row__text">
              <span className="method-row__name">{t("profMethodPassword")}</span>
              <span className="subtle">{hasPassword ? user.email : t("profNoPassword")}</span>
            </span>
            {hasPassword ? <span className="badge badge--done">{t("profOn")}</span> : null}
          </li>
          {methods.includes("google") ? (
            <li className="method-row">
              <span className="method-row__text">
                <span className="method-row__name">{t("profMethodGoogle")}</span>
                <span className="subtle">{user.email}</span>
              </span>
              <span className="badge badge--done">{t("profConnected")}</span>
            </li>
          ) : null}
        </ul>
        {profile ? hasPassword ? <ChangePassword /> : <SetPassword email={profile.email} /> : null}
      </div>

      <div className="settings-card">
        <h3 className="settings-card__title">
          <Cloud size={18} aria-hidden /> {t("cloudSyncTitle")}
        </h3>
        <p className="muted">{t("profSyncLead")}</p>
        {lastSyncedAt ? (
          <p className="subtle">
            {t("lastSyncedOn", { date: formatBsDate(new Date(lastSyncedAt), locale) })}
          </p>
        ) : null}
        <div className="row row--wrap">
          <Button icon={RefreshCw} disabled={syncing} onClick={() => void handleSync()}>
            {syncing ? t("cloudSyncing") : t("cloudSyncNow")}
          </Button>
          <Button icon={LogOut} onClick={() => setConfirmSignOut(true)}>
            {t("profSignOut")}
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
      </div>

      <div className="settings-card">
        <h3 className="settings-card__title">
          <FileDown size={18} aria-hidden /> {t("yourData")}
        </h3>
        <p className="muted">{t("yourDataText")}</p>
        <div className="row row--wrap">
          <Button icon={FileDown} disabled={downloading} onClick={() => void handleDownload()}>
            {downloading ? t("preparingDownload") : t("downloadMyData")}
          </Button>
          <Button
            icon={UserX}
            className="button--danger"
            disabled={profile !== null && !hasPassword}
            onClick={() => setConfirmDelete(true)}
          >
            {t("deleteAccount")}
          </Button>
        </div>
        {profile && !hasPassword ? <p className="subtle">{t("profDeleteNeedsPassword")}</p> : null}
        {downloadFailed ? (
          <p className="offline-err" role="status">
            {t("downloadFailed")}
          </p>
        ) : null}
      </div>

      {confirmSignOut ? (
        <ConfirmSheet
          title={t("profSignOut")}
          text={t("switchLearnerConfirm")}
          confirm={t("profSignOut")}
          cancel={t("cancel")}
          onConfirm={() => void handleSignOut()}
          onCancel={() => setConfirmSignOut(false)}
        />
      ) : null}
      {confirmDelete ? (
        <DeleteAccountSheet
          onDeleted={(alsoClearDevice) => void handleDeleted(alsoClearDevice)}
          onCancel={() => setConfirmDelete(false)}
        />
      ) : null}
    </>
  );
}

function PasswordField({
  label,
  value,
  onChange,
  autoComplete,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete: "current-password" | "new-password";
  hint?: string;
}) {
  const id = useId();
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="password"
        required
        minLength={autoComplete === "new-password" ? 12 : 1}
        maxLength={128}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        {...(hint ? { "aria-describedby": `${id}-hint` } : {})}
      />
      {hint ? (
        <span id={`${id}-hint`} className="field__hint">
          {hint}
        </span>
      ) : null}
    </div>
  );
}

/** Checks shared by both password forms; null when the new password is fine. */
function newPasswordProblem(t: T, next: string, confirm: string): string | null {
  if (next.length < 12) return t("passwordHint");
  if (next !== confirm) return t("profPasswordMismatch");
  return null;
}

function ChangePassword() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const problem = !current ? t("profCurrentPasswordRequired") : newPasswordProblem(t, next, confirm);
    if (problem) return setError(problem);
    setBusy(true);
    setError(null);
    try {
      await authApi.changePassword(current, next);
      setOpen(false);
      setDone(true);
      setCurrent("");
      setNext("");
      setConfirm("");
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  if (!open) {
    return (
      <div className="stack-sm">
        {done ? (
          <p className="subtle" role="status">
            {t("profPasswordChanged")}
          </p>
        ) : null}
        <div>
          <Button
            icon={KeyRound}
            onClick={() => {
              setDone(false);
              setOpen(true);
            }}
          >
            {t("profChangePassword")}
          </Button>
        </div>
      </div>
    );
  }
  return (
    <form className="settings-subsection" onSubmit={(e) => void submit(e)} noValidate>
      <h4 className="settings-subsection__title">{t("profChangePassword")}</h4>
      <PasswordField
        label={t("profCurrentPassword")}
        value={current}
        onChange={setCurrent}
        autoComplete="current-password"
      />
      <PasswordField
        label={t("profNewPassword")}
        value={next}
        onChange={setNext}
        autoComplete="new-password"
        hint={t("passwordHint")}
      />
      <PasswordField
        label={t("profConfirmPassword")}
        value={confirm}
        onChange={setConfirm}
        autoComplete="new-password"
      />
      <p className="subtle">{t("profPasswordOtherDevices")}</p>
      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : null}
      <div className="row row--wrap">
        <Button type="submit" variant="primary" disabled={busy}>
          {busy ? t("authWorking") : t("profChangePassword")}
        </Button>
        <Button onClick={() => setOpen(false)} disabled={busy}>
          {t("cancel")}
        </Button>
      </div>
    </form>
  );
}

/**
 * A Google-only learner adds a password with a code sent to their email: the same reset flow as
 * "Forgot password", which creates the password when there is none (D-131, D-136).
 */
function SetPassword({ email }: { email: string }) {
  const { t } = useT();
  const queryClient = useQueryClient();
  const [step, setStep] = useState<"idle" | "code">("idle");
  const [code, setCode] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (task: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await task();
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };
  const sendCode = () =>
    void run(async () => {
      await authApi.requestReset(email);
      setStep("code");
    });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const problem = code.length !== 6 ? t("profCodeRequired") : newPasswordProblem(t, next, confirm);
    if (problem) return setError(problem);
    void run(async () => {
      await authApi.resetPassword(email, code, next);
      await queryClient.invalidateQueries({ queryKey: ["my-profile"] });
    });
  };

  if (step === "idle") {
    return (
      <div className="stack-sm">
        <p className="muted">{t("profSetPasswordWhy")}</p>
        <div>
          <Button icon={KeyRound} disabled={busy} onClick={sendCode}>
            {busy ? t("authWorking") : t("profSetPassword")}
          </Button>
        </div>
        {error ? (
          <p className="error" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    );
  }
  return (
    <form className="settings-subsection" onSubmit={submit} noValidate>
      <h4 className="settings-subsection__title">{t("profSetPassword")}</h4>
      <p className="subtle" role="status">
        {t("authCodeSent", { email })}
      </p>
      <label className="field">
        <span className="field__label">{t("authCode")}</span>
        <input
          className="field__code"
          required
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
        />
      </label>
      <PasswordField
        label={t("profNewPassword")}
        value={next}
        onChange={setNext}
        autoComplete="new-password"
        hint={t("passwordHint")}
      />
      <PasswordField
        label={t("profConfirmPassword")}
        value={confirm}
        onChange={setConfirm}
        autoComplete="new-password"
      />
      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : null}
      <div className="row row--wrap">
        <Button type="submit" variant="primary" disabled={busy}>
          {busy ? t("authWorking") : t("profSetPassword")}
        </Button>
        <Button onClick={() => setStep("idle")} disabled={busy}>
          {t("cancel")}
        </Button>
      </div>
    </form>
  );
}

function HelpAndPrivacy() {
  const { t } = useT();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { clearAllPacks } = useOfflinePacks();
  const [confirmReset, setConfirmReset] = useState(false);
  return (
    <>
      <nav className="settings-card settings-card--links" aria-label={t("profSecHelp")}>
        <Link to="/help" className="settings-link">
          <HelpCircle size={18} aria-hidden /> <span>{t("help")}</span> <ChevronRight size={18} aria-hidden />
        </Link>
        <Link to="/privacy" className="settings-link">
          <ShieldCheck size={18} aria-hidden /> <span>{t("profPrivacyPolicy")}</span>{" "}
          <ChevronRight size={18} aria-hidden />
        </Link>
      </nav>
      <div className="settings-card">
        <p className="muted">{t("privacyText")}</p>
        <div>
          <Button icon={Trash2} className="button--danger" onClick={() => setConfirmReset(true)}>
            {t("resetDevice")}
          </Button>
        </div>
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
            clearLedger();
            clearSyncMeta();
            void clearAllPacks();
            queryClient.removeQueries({ queryKey: ["my-profile"] });
            navigate("/welcome", { replace: true });
          }}
          onCancel={() => setConfirmReset(false)}
        />
      ) : null}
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
    ["faq5q", "faq5a"],
    ["faq6q", "faq6a"],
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

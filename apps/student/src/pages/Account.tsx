import "../lib/strings/load-pages.js";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { type FormEvent, useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router";
import { Logo } from "../components/Logo.js";
import { api } from "../lib/api.js";
import { AuthError, authApi, authErrorMessage, looksLikeMobile } from "../lib/auth.js";
import { type StringKey, useT } from "../lib/i18n.js";
import { syncNow } from "../lib/sync.js";
import { useDocumentTitle } from "../lib/title.js";

type Mode = "signin" | "signup" | "verify" | "forgot" | "reset";
const CURRENT_YEAR = new Date().getUTCFullYear();

/** Consent records the server needs before it stores any learner data (D-057). */
async function recordConsents(birthYear: number, under16: boolean) {
  await api.recordConsent({ kind: "terms", version: "2026-v1", grantedBy: "self", birthYear });
  if (under16)
    await api.recordConsent({ kind: "parental", version: "2026-v1", grantedBy: "guardian", birthYear });
}

/**
 * Sign in or create an account (D-057, D-131): Google, or email with a password, a mobile number
 * and a 6-digit code from the inbox. Reading never needs an account; this only saves progress.
 */
export function Account() {
  const { t } = useT();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [params] = useSearchParams();
  const session = useQuery({
    queryKey: ["auth-session"],
    queryFn: ({ signal }) => api.authSession(signal),
    retry: false,
  });
  const options = useQuery({ queryKey: ["auth-options"], queryFn: authApi.options, staleTime: 5 * 60_000 });
  const [mode, setMode] = useState<Mode>(params.get("mode") === "signup" ? "signup" : "signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [birthYearRaw, setBirthYearRaw] = useState("");
  const [guardianOk, setGuardianOk] = useState(false);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(
    params.get("error") === "google" ? t("authGoogleFailed") : null,
  );
  const [notice, setNotice] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  // The tab names the step on screen, so "Check your email" is never left titled "Sign in".
  const titles: Record<Mode, StringKey> = {
    signin: "signIn",
    signup: "createAccount",
    verify: "authVerifyTitle",
    forgot: "authForgotTitle",
    reset: "authResetTitle",
  };
  useDocumentTitle(t(titles[mode]));

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const birthYear = /^\d{4}$/.test(birthYearRaw.trim()) ? Number(birthYearRaw.trim()) : null;
  const validYear = birthYear !== null && birthYear >= 1920 && birthYear <= CURRENT_YEAR;
  const under16 = validYear && CURRENT_YEAR - (birthYear ?? 0) < 16;

  if (session.data?.user && mode !== "verify") return <Navigate to="/me" replace />;

  const go = (next: Mode) => {
    setMode(next);
    setError(null);
    setNotice(null);
    setCode("");
  };
  const finish = async (withConsent: boolean) => {
    if (withConsent && birthYear !== null) await recordConsents(birthYear, under16);
    await syncNow().catch(() => {});
    await queryClient.invalidateQueries({ queryKey: ["auth-session"] });
    navigate("/me", { replace: true });
  };
  const run = async (task: () => Promise<void>) => {
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      await task();
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const signIn = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      try {
        await authApi.signIn(email.trim(), password);
        await finish(false);
      } catch (err) {
        // Signed up but never entered the code: send a fresh one and ask for it.
        if (err instanceof AuthError && err.code === "EMAIL_NOT_VERIFIED") {
          await authApi.sendCode(email.trim()).catch(() => {});
          setCooldown(60);
          setMode("verify");
          setNotice(t("authCodeSent", { email: email.trim() }));
          return;
        }
        throw err;
      }
    });
  };

  const signUp = (e: FormEvent) => {
    e.preventDefault();
    if (!looksLikeMobile(phone)) return setError(t("authPhoneInvalid"));
    if (password.length < 12) return setError(t("passwordHint"));
    if (!validYear) return setError(t("birthYearRequired"));
    if (under16 && !guardianOk) return setError(t("guardianConsentRequired"));
    void run(async () => {
      await authApi.signUp({ name: name.trim(), email: email.trim(), password, phoneNumber: phone.trim() });
      setCooldown(60);
      setMode("verify");
    });
  };

  const verify = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      await authApi.verifyEmail(email.trim(), code.trim());
      await finish(validYear);
    });
  };

  const resend = () =>
    void run(async () => {
      await authApi.sendCode(email.trim());
      setCooldown(60);
      setNotice(t("authCodeSent", { email: email.trim() }));
    });

  const forgot = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      await authApi.requestReset(email.trim());
      setCooldown(60);
      setMode("reset");
      setNotice(t("authResetSent", { email: email.trim() }));
    });
  };

  const reset = (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 12) return setError(t("passwordHint"));
    void run(async () => {
      await authApi.resetPassword(email.trim(), code.trim(), password);
      await authApi.signIn(email.trim(), password);
      await finish(false);
    });
  };

  const google = () =>
    void run(async () => {
      await authApi.google("/me");
    });

  return (
    <div className="auth">
      <div className="auth__card">
        <Link to="/" className="auth__brand" aria-label={t("navHome")}>
          <Logo size={22} />
        </Link>

        {mode === "signin" || mode === "signup" ? (
          <>
            <h1 className="auth__title">{mode === "signin" ? t("authSignInTitle") : t("authSignUpTitle")}</h1>
            <p className="auth__lead">{mode === "signin" ? t("authSignInLead") : t("authSignUpLead")}</p>
            {options.data?.google ? (
              <>
                <button
                  type="button"
                  className="button button--secondary button--block auth__google"
                  onClick={google}
                  disabled={busy}
                >
                  <GoogleMark /> {t("authGoogle")}
                </button>
                <p className="auth__or">
                  <span>{t("authOr")}</span>
                </p>
              </>
            ) : null}
          </>
        ) : null}

        {error ? (
          <p className="auth__error" role="alert">
            {error}
          </p>
        ) : null}
        {notice ? (
          <p className="auth__notice" role="status">
            {notice}
          </p>
        ) : null}

        {mode === "signin" ? (
          <form onSubmit={signIn} className="auth__form" noValidate>
            <Field label={t("email")}>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field>
            <Field
              label={t("password")}
              aside={
                <button type="button" className="auth__link" onClick={() => go("forgot")}>
                  {t("authForgot")}
                </button>
              }
            >
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>
            <button type="submit" className="button button--primary button--block" disabled={busy}>
              {busy ? t("authWorking") : t("signIn")}
            </button>
            <p className="auth__switch">
              {t("authNoAccount")}{" "}
              <button type="button" className="auth__link" onClick={() => go("signup")}>
                {t("createAccount")}
              </button>
            </p>
          </form>
        ) : null}

        {mode === "signup" ? (
          <form onSubmit={signUp} className="auth__form" noValidate>
            <Field label={t("fullName")}>
              <input
                required
                maxLength={100}
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Field>
            <Field label={t("email")}>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field>
            <Field label={t("authPhone")} hint={t("authPhoneHint")}>
              <div className="auth__phone">
                <span aria-hidden>+977</span>
                <input
                  type="tel"
                  required
                  inputMode="tel"
                  autoComplete="tel-national"
                  placeholder="98XXXXXXXX"
                  maxLength={16}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </Field>
            <Field label={t("password")} hint={t("passwordHint")}>
              <input
                type="password"
                required
                minLength={12}
                maxLength={128}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>
            <Field label={t("birthYear")} hint={t("birthYearWhy")}>
              <input
                required
                type="number"
                min={1920}
                max={CURRENT_YEAR}
                inputMode="numeric"
                placeholder="2009"
                value={birthYearRaw}
                onChange={(e) => setBirthYearRaw(e.target.value)}
              />
            </Field>
            {under16 ? (
              <label className="auth__check">
                <input
                  type="checkbox"
                  checked={guardianOk}
                  onChange={(e) => setGuardianOk(e.target.checked)}
                />
                <span>{t("guardianConsentLabel")}</span>
              </label>
            ) : null}
            <button type="submit" className="button button--primary button--block" disabled={busy}>
              {busy ? t("authWorking") : t("createAccount")}
            </button>
            <p className="auth__fine">
              {t("authAgree")} <Link to="/privacy">{t("footerPrivacy")}</Link>.
            </p>
            <p className="auth__switch">
              {t("authHaveAccount")}{" "}
              <button type="button" className="auth__link" onClick={() => go("signin")}>
                {t("signIn")}
              </button>
            </p>
          </form>
        ) : null}

        {mode === "verify" ? (
          <form onSubmit={verify} className="auth__form" noValidate>
            <h1 className="auth__title">{t("authVerifyTitle")}</h1>
            <p className="auth__lead">{t("authVerifyLead", { email: email.trim() })}</p>
            <Field label={t("authCode")}>
              <input
                className="auth__code"
                required
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              />
            </Field>
            <button
              type="submit"
              className="button button--primary button--block"
              disabled={busy || code.length !== 6}
            >
              {busy ? t("authWorking") : t("authVerify")}
            </button>
            <p className="auth__switch">
              {t("authNoCode")}{" "}
              <button type="button" className="auth__link" onClick={resend} disabled={cooldown > 0 || busy}>
                {cooldown > 0 ? t("authResendIn", { s: cooldown }) : t("authResend")}
              </button>
            </p>
          </form>
        ) : null}

        {mode === "forgot" ? (
          <form onSubmit={forgot} className="auth__form" noValidate>
            <h1 className="auth__title">{t("authForgotTitle")}</h1>
            <p className="auth__lead">{t("authForgotLead")}</p>
            <Field label={t("email")}>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field>
            <button type="submit" className="button button--primary button--block" disabled={busy}>
              {busy ? t("authWorking") : t("authSendCode")}
            </button>
            <p className="auth__switch">
              <button type="button" className="auth__link" onClick={() => go("signin")}>
                {t("authBackToSignIn")}
              </button>
            </p>
          </form>
        ) : null}

        {mode === "reset" ? (
          <form onSubmit={reset} className="auth__form" noValidate>
            <h1 className="auth__title">{t("authResetTitle")}</h1>
            <Field label={t("authCode")}>
              <input
                className="auth__code"
                required
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              />
            </Field>
            <Field label={t("authNewPassword")} hint={t("passwordHint")}>
              <input
                type="password"
                required
                minLength={12}
                maxLength={128}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>
            <button
              type="submit"
              className="button button--primary button--block"
              disabled={busy || code.length !== 6}
            >
              {busy ? t("authWorking") : t("authResetSave")}
            </button>
            <p className="auth__switch">
              <button type="button" className="auth__link" onClick={() => go("signin")}>
                {t("authBackToSignIn")}
              </button>
            </p>
          </form>
        ) : null}
      </div>
      <p className="auth__foot">{t("authFoot")}</p>
    </div>
  );
}

/**
 * After "Continue with Google" for a new learner, or any learner without a mobile number: the
 * number (required) and, if missing, the birth year and guardian consent (D-057, D-131).
 */
export function CompleteAccount() {
  const { t } = useT();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const session = useQuery({
    queryKey: ["auth-session"],
    queryFn: ({ signal }) => api.authSession(signal),
    retry: false,
  });
  const consent = useQuery({
    queryKey: ["consent-status"],
    queryFn: ({ signal }) => api.consentStatus(signal),
    enabled: Boolean(session.data?.user),
    retry: false,
  });
  const [phone, setPhone] = useState("");
  const [birthYearRaw, setBirthYearRaw] = useState("");
  const [guardianOk, setGuardianOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useDocumentTitle(t("authCompleteTitle"));

  if (session.isPending) return <div className="auth" aria-busy="true" />;
  const user = session.data?.user;
  if (!user) return <Navigate to="/account" replace />;
  const needsYear = !consent.data?.birthYear;
  if (user.phoneNumber && consent.isSuccess && !needsYear) return <Navigate to="/me" replace />;

  const birthYear = /^\d{4}$/.test(birthYearRaw.trim()) ? Number(birthYearRaw.trim()) : null;
  const validYear = birthYear !== null && birthYear >= 1920 && birthYear <= CURRENT_YEAR;
  const under16 = validYear && CURRENT_YEAR - (birthYear ?? 0) < 16;

  const save = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!user.phoneNumber && !looksLikeMobile(phone)) return setError(t("authPhoneInvalid"));
    if (needsYear && !validYear) return setError(t("birthYearRequired"));
    if (needsYear && under16 && !guardianOk) return setError(t("guardianConsentRequired"));
    setBusy(true);
    void (async () => {
      try {
        if (!user.phoneNumber) await authApi.updatePhone(phone.trim());
        if (needsYear && birthYear !== null) await recordConsents(birthYear, under16);
        await syncNow().catch(() => {});
        await queryClient.invalidateQueries({ queryKey: ["auth-session"] });
        await queryClient.invalidateQueries({ queryKey: ["consent-status"] });
        navigate("/me", { replace: true });
      } catch (err) {
        setError(authErrorMessage(err));
      } finally {
        setBusy(false);
      }
    })();
  };

  return (
    <div className="auth">
      <div className="auth__card">
        <Link to="/" className="auth__brand" aria-label={t("navHome")}>
          <Logo size={22} />
        </Link>
        <h1 className="auth__title">{t("authCompleteTitle")}</h1>
        <p className="auth__lead">{t("authCompleteLead", { name: user.name || user.email })}</p>
        {error ? (
          <p className="auth__error" role="alert">
            {error}
          </p>
        ) : null}
        <form onSubmit={save} className="auth__form" noValidate>
          {!user.phoneNumber ? (
            <Field label={t("authPhone")} hint={t("authPhoneHint")}>
              <div className="auth__phone">
                <span aria-hidden>+977</span>
                <input
                  type="tel"
                  required
                  inputMode="tel"
                  autoComplete="tel-national"
                  placeholder="98XXXXXXXX"
                  maxLength={16}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </Field>
          ) : null}
          {needsYear ? (
            <Field label={t("birthYear")} hint={t("birthYearWhy")}>
              <input
                required
                type="number"
                min={1920}
                max={CURRENT_YEAR}
                inputMode="numeric"
                placeholder="2009"
                value={birthYearRaw}
                onChange={(e) => setBirthYearRaw(e.target.value)}
              />
            </Field>
          ) : null}
          {needsYear && under16 ? (
            <label className="auth__check">
              <input type="checkbox" checked={guardianOk} onChange={(e) => setGuardianOk(e.target.checked)} />
              <span>{t("guardianConsentLabel")}</span>
            </label>
          ) : null}
          <button type="submit" className="button button--primary button--block" disabled={busy}>
            {busy ? t("authWorking") : t("authCompleteSave")}
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  aside,
  children,
}: {
  label: string;
  hint?: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  const field = (
    // biome-ignore lint/a11y/noLabelWithoutControl: the control is passed in as children.
    <label className="auth__field">
      <span className="auth__label">{label}</span>
      {children}
      {hint ? <span className="auth__hint">{hint}</span> : null}
    </label>
  );
  // A link beside the label (such as "Forgot password?") sits outside the <label>: a label names
  // the first control inside it, so a button there would take the input's name away.
  return aside ? (
    <div className="auth__field-wrap">
      {field}
      <span className="auth__aside">{aside}</span>
    </div>
  ) : (
    field
  );
}

/** Google's "G", drawn in its own colours as Google's sign-in guidelines ask. */
function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"
      />
    </svg>
  );
}

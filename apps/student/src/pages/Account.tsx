import { useQueryClient } from "@tanstack/react-query";
import { ShieldCheck } from "lucide-react";
import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router";
import { AppBar } from "../components/Shell.js";
import { Button } from "../components/ui.js";
import { api } from "../lib/api.js";
import { useT } from "../lib/i18n.js";
import { syncNow } from "../lib/sync.js";

/** Optional learner account sign-in / creation + under-16 parental consent flow (M6, S-06). */
export function Account() {
  const { t } = useT();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [birthYearRaw, setBirthYearRaw] = useState("");
  const [guardianOk, setGuardianOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parsedBirthYear = birthYearRaw.trim().length === 4 ? Number.parseInt(birthYearRaw.trim(), 10) : null;
  const currentYear = new Date().getUTCFullYear();
  const isUnder16 =
    parsedBirthYear !== null &&
    Number.isFinite(parsedBirthYear) &&
    currentYear - parsedBirthYear < 16 &&
    parsedBirthYear >= 1920 &&
    parsedBirthYear <= currentYear;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password.length < 12) {
      setError(t("passwordHint"));
      return;
    }
    const validYear = parsedBirthYear !== null && parsedBirthYear >= 1920 && parsedBirthYear <= currentYear;
    if (mode === "signup" && !validYear) {
      setError(t("birthYearRequired"));
      return;
    }
    if (mode === "signup" && isUnder16 && !guardianOk) {
      setError(t("guardianConsentRequired"));
      return;
    }

    setBusy(true);
    try {
      if (mode === "signin") {
        await api.signIn(email.trim(), password);
      } else {
        await api.signUp(name.trim(), email.trim(), password);
        await api.recordConsent({
          kind: "terms",
          version: "2026-v1",
          grantedBy: "self",
          ...(parsedBirthYear !== null ? { birthYear: parsedBirthYear } : {}),
        });
        if (isUnder16) {
          await api.recordConsent({
            kind: "parental",
            version: "2026-v1",
            grantedBy: "guardian",
            ...(parsedBirthYear !== null ? { birthYear: parsedBirthYear } : {}),
          });
        }
      }
      await syncNow();
      await queryClient.invalidateQueries({ queryKey: ["auth-session"] });
      navigate("/me", { replace: true });
    } catch {
      setError(t("authFailed"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page">
      <AppBar back="/me" title={t("accountTitle")} />
      <h1 className="page-title">{t("accountTitle")}</h1>

      <div className="settings-card">
        <fieldset className="lang-switch lang-switch--wide">
          <legend className="visually-hidden">{t("accountTitle")}</legend>
          {(["signin", "signup"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => {
                setMode(m);
                setError(null);
              }}
            >
              {t(m === "signin" ? "signIn" : "createAccount")}
            </button>
          ))}
        </fieldset>

        <form onSubmit={(e) => void submit(e)} className="stack" style={{ marginTop: "var(--space-4)" }}>
          {mode === "signup" ? (
            <label className="field">
              <span className="field__label">{t("fullName")}</span>
              <input
                required
                maxLength={100}
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          ) : null}

          <label className="field">
            <span className="field__label">{t("email")}</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label className="field">
            <span className="field__label">{t("password")}</span>
            <input
              type="password"
              required
              minLength={12}
              maxLength={128}
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span className="subtle">{t("passwordHint")}</span>
          </label>

          {mode === "signup" ? (
            <label className="field">
              <span className="field__label">{t("birthYear")}</span>
              <input
                required
                aria-describedby="birth-year-why"
                type="number"
                min={1920}
                max={currentYear}
                inputMode="numeric"
                placeholder="2010"
                value={birthYearRaw}
                onChange={(e) => setBirthYearRaw(e.target.value)}
              />
              <span className="subtle" id="birth-year-why">
                {t("birthYearWhy")}
              </span>
            </label>
          ) : null}

          {mode === "signup" && isUnder16 ? (
            <label className="choice">
              <input type="checkbox" checked={guardianOk} onChange={(e) => setGuardianOk(e.target.checked)} />
              <span>
                <ShieldCheck size={16} aria-hidden style={{ verticalAlign: "text-bottom" }} />{" "}
                {t("guardianConsentLabel")}
              </span>
            </label>
          ) : null}

          {error ? (
            <p className="offline-err" role="alert">
              {error}
            </p>
          ) : null}

          <Button type="submit" variant="primary" disabled={busy}>
            {t(mode === "signin" ? "signIn" : "createAccount")}
          </Button>
        </form>
      </div>
    </div>
  );
}

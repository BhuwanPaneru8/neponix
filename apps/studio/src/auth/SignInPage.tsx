import type { StudioSignupRole } from "@elearning/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Eye, EyeOff, KeyRound, Lock, Mail, Monitor, Moon, Sun, User } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { api } from "../api/studio.js";
import { Logo } from "../components/Logo.js";
import { ErrorNote } from "../components/ui.js";
import { type ThemeChoice, useTheme } from "../lib/theme.js";
import { ME_KEY, useMeQuery } from "./useMe.js";

type AuthMode = "signin" | "signup";

const ROLE_OPTIONS: {
  role: StudioSignupRole;
  label: string;
  access: string;
}[] = [
  { role: "author", label: "Author", access: "Create & edit lessons, notes, MCQs & PDFs" },
  { role: "reviewer", label: "Reviewer", access: "Review submissions & triage mistake reports" },
  { role: "teacher", label: "Teacher", access: "Manage classrooms, write content & review" },
  { role: "support", label: "Support", access: "View learners, mistake reports & system health" },
];

const THEME_INFO: Record<ThemeChoice, { next: ThemeChoice; label: string; icon: typeof Sun }> = {
  system: { next: "light", label: "System", icon: Monitor },
  light: { next: "dark", label: "Light", icon: Sun },
  dark: { next: "system", label: "Dark", icon: Moon },
};

export function SignInPage() {
  const me = useMeQuery();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [theme, setTheme] = useTheme();
  const [mode, setMode] = useState<AuthMode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<StudioSignupRole>("author");
  const [inviteCode, setInviteCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  const registerOptions = useQuery({
    queryKey: ["studio-register-options"],
    queryFn: api.registerOptions,
    enabled: mode === "signup",
    staleTime: 60_000,
    retry: false,
  });
  const inviteRequired = registerOptions.data?.inviteRequired ?? false;

  const signIn = useMutation({
    mutationFn: () => api.signIn(email.trim(), password),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ME_KEY });
      navigate("/", { replace: true });
    },
  });

  const signUp = useMutation({
    mutationFn: async () => {
      const cleanEmail = email.trim();
      const trimmedInvite = inviteCode.trim();
      await api.register({
        name: name.trim(),
        email: cleanEmail,
        password,
        role,
        ...(trimmedInvite ? { inviteCode: trimmedInvite } : {}),
      });
      await api.signIn(cleanEmail, password);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ME_KEY });
      navigate("/", { replace: true });
    },
  });

  if (me.data) return <Navigate to="/" replace />;

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setForgotOpen(false);
    signIn.reset();
    signUp.reset();
  };

  const activeError = mode === "signin" ? signIn.error : signUp.error;
  const pending = signIn.isPending || signUp.isPending;

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (mode === "signin") signIn.mutate();
    else signUp.mutate();
  };

  const currentTheme = THEME_INFO[theme];
  const nextThemeLabel = THEME_INFO[currentTheme.next].label;
  const ThemeIcon = currentTheme.icon;

  return (
    <main className="auth-shell">
      <button
        type="button"
        className="auth-theme-toggle"
        aria-label={`Theme: ${currentTheme.label}. Switch to ${nextThemeLabel}`}
        onClick={() => setTheme(currentTheme.next)}
      >
        <ThemeIcon size={15} aria-hidden />
        <span>{currentTheme.label}</span>
      </button>
      <div className="auth-box">
        <header className="auth-header">
          <div className="auth-header__logo">
            <Logo size={40} />
          </div>
          <h1>Neponix Studio</h1>
          <p className="auth-header__sub">
            {mode === "signin"
              ? "Enter your credentials to access Studio"
              : "Quick sign up with your Studio role"}
          </p>
        </header>

        <form className="auth-card" onSubmit={onSubmit}>
          <div className="auth-tabs" role="tablist" aria-label="Studio authentication">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "signin"}
              className="auth-tab"
              onClick={() => switchMode("signin")}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "signup"}
              className="auth-tab"
              onClick={() => switchMode("signup")}
            >
              Sign Up
            </button>
          </div>

          {mode === "signup" ? (
            <div className="auth-field">
              <label htmlFor="auth-name" className="auth-field__label">
                Full name
              </label>
              <div className="auth-input-wrap">
                <User size={16} className="auth-input-icon" aria-hidden />
                <input
                  id="auth-name"
                  type="text"
                  autoComplete="name"
                  placeholder="eg: Sita Sharma"
                  minLength={2}
                  maxLength={120}
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
          ) : null}

          <div className="auth-field">
            <label htmlFor="auth-email" className="auth-field__label">
              Email address
            </label>
            <div className="auth-input-wrap">
              <Mail size={16} className="auth-input-icon" aria-hidden />
              <input
                id="auth-email"
                type="email"
                autoComplete={mode === "signin" ? "username" : "email"}
                placeholder="eg: name@neponix.edu.np"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="auth-field">
            <div className="auth-field__head">
              <label htmlFor="auth-password" className="auth-field__label">
                Password
              </label>
              {mode === "signin" ? (
                <button type="button" className="auth-link" onClick={() => setForgotOpen((open) => !open)}>
                  Forgot password?
                </button>
              ) : (
                <span className="auth-field__hint">Min 12 characters</span>
              )}
            </div>
            <div className="auth-input-wrap">
              <Lock size={16} className="auth-input-icon" aria-hidden />
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                placeholder="••••••••••••"
                minLength={mode === "signup" ? 12 : undefined}
                maxLength={128}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="auth-input-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
              </button>
            </div>
          </div>

          {forgotOpen && mode === "signin" ? (
            <p className="auth-info" role="note">
              Studio passwords are reset by a Super Admin from Staff &amp; Roles. Ask an owner to issue a
              temporary reset password.
            </p>
          ) : null}

          {mode === "signup" && inviteRequired ? (
            <div className="auth-field">
              <label htmlFor="auth-invite" className="auth-field__label">
                Team invite code
              </label>
              <div className="auth-input-wrap">
                <KeyRound size={16} className="auth-input-icon" aria-hidden />
                <input
                  id="auth-invite"
                  type="text"
                  autoComplete="off"
                  placeholder="Enter Studio invite code"
                  required
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                />
              </div>
            </div>
          ) : null}

          {mode === "signup" ? (
            <fieldset className="auth-roles">
              <legend className="auth-field__label">Studio role &amp; access</legend>
              <div className="auth-role-grid">
                {ROLE_OPTIONS.map((option) => {
                  const selected = role === option.role;
                  return (
                    <button
                      key={option.role}
                      type="button"
                      className={`auth-role-option${selected ? " is-selected" : ""}`}
                      aria-pressed={selected}
                      onClick={() => setRole(option.role)}
                    >
                      <span className="auth-role-option__head">
                        <strong>{option.label}</strong>
                        {selected ? <Check size={14} aria-hidden /> : null}
                      </span>
                      <span className="auth-role-option__desc">{option.access}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          <ErrorNote error={activeError} />

          <button type="submit" className="auth-submit" disabled={pending}>
            {pending
              ? mode === "signin"
                ? "Signing in…"
                : "Creating account…"
              : mode === "signin"
                ? "Log In"
                : "Create Account & Enter"}
          </button>

          <p className="auth-switch">
            {mode === "signin" ? (
              <>
                New to the team?{" "}
                <button type="button" className="auth-link" onClick={() => switchMode("signup")}>
                  Sign up with role
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button type="button" className="auth-link" onClick={() => switchMode("signin")}>
                  Sign in
                </button>
              </>
            )}
          </p>
        </form>
      </div>
    </main>
  );
}

import { useQuery } from "@tanstack/react-query";
import {
  BookOpen,
  ChartNoAxesColumnIncreasing,
  FileCheck2,
  Home,
  Languages,
  NotebookPen,
  Search,
  UserRound,
  WifiOff,
} from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate, useSearchParams } from "react-router";
import { api } from "../lib/api.js";
import { useCurriculum, useOnline } from "../lib/data.js";
import { type StringKey, useT } from "../lib/i18n.js";
import { updatePrefs } from "../lib/prefs.js";
import { Logo } from "./Logo.js";

type NavItem = { to: string; label: StringKey; icon: typeof Home; end?: boolean };

/** Primary sections, in the same order everywhere (D-067). */
const PRIMARY: NavItem[] = [
  { to: "/", label: "navHome", icon: Home, end: true },
  { to: "/subjects", label: "navSubjects", icon: BookOpen },
  { to: "/practice", label: "navPractice", icon: NotebookPen },
  { to: "/exams", label: "navExams", icon: FileCheck2 },
  { to: "/progress", label: "navProgress", icon: ChartNoAxesColumnIncreasing },
];

/** Phone tabs: five thumb-sized targets. Mock exams live inside Practice on a phone. */
const TABS: NavItem[] = [
  PRIMARY[0] as NavItem,
  PRIMARY[1] as NavItem,
  PRIMARY[2] as NavItem,
  PRIMARY[4] as NavItem,
  { to: "/me", label: "navMe", icon: UserRound },
];

/** Pages that belong to a section without living under its address (lessons are part of Subjects). */
const SECTION_ALIASES: Record<string, string[]> = {
  "/subjects": ["/learn/"],
  "/me": ["/account", "/help"],
};
function inSection(to: string, pathname: string, isActive: boolean): boolean {
  return isActive || (SECTION_ALIASES[to] ?? []).some((prefix) => pathname.startsWith(prefix));
}

/** The signed-in learner, if any (shared with the Me page through the same query key). */
function useSessionUser() {
  const session = useQuery({
    queryKey: ["auth-session"],
    queryFn: ({ signal }) => api.authSession(signal),
    staleTime: 60_000,
    retry: false,
  });
  return session.data?.user ?? null;
}

/**
 * The site frame for every page except focus mode (practice, mock exams): a header with the main
 * sections, search, language and account; the page; a footer; and on phones a bottom tab bar.
 */
export function Shell() {
  const { t } = useT();
  const online = useOnline();
  const { pathname } = useLocation();
  const tabClass =
    (to: string) =>
    ({ isActive }: { isActive: boolean }) =>
      `tabbar__item${inSection(to, pathname, isActive) ? " active" : ""}`;

  // New page, new reading position.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on every navigation by design.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="shell">
      <a href="#main" className="skip-link">
        {t("skipToContent")}
      </a>
      <SiteHeader />
      {!online ? (
        <div className="offline" role="status">
          <WifiOff size={16} aria-hidden /> {t("offline")}
        </div>
      ) : null}
      <main id="main" className="shell__main" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
      <nav className="tabbar" aria-label={t("mainNav")}>
        {TABS.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end ?? false} className={tabClass(to)}>
            <Icon size={22} aria-hidden />
            <span>{t(label)}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

function SiteHeader() {
  const { t } = useT();
  const { pathname } = useLocation();
  const user = useSessionUser();
  const initial = (user?.name || user?.email || "?").trim().charAt(0).toUpperCase();
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-brand" aria-label={`${t("appName")}, ${t("navHome")}`}>
          <Logo size={32} />
          <span className="site-brand__name">{t("appName")}</span>
        </Link>
        <nav className="site-nav" aria-label={t("mainNav")}>
          {PRIMARY.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end ?? false}
              className={({ isActive }) =>
                `site-nav__link${inSection(to, pathname, isActive) ? " active" : ""}`
              }
            >
              {t(label)}
            </NavLink>
          ))}
        </nav>
        <SearchBox className="site-header__search" shortcut />
        <div className="site-header__actions">
          <NavLink to="/search" className="icon-button site-header__search-link" aria-label={t("navSearch")}>
            <Search size={20} aria-hidden />
          </NavLink>
          <LanguageToggle />
          {user ? (
            <NavLink
              to="/me"
              className="avatar-link site-header__me"
              aria-label={`${t("navMe")}: ${user.name || user.email}`}
            >
              <span className="avatar" aria-hidden>
                {initial}
              </span>
            </NavLink>
          ) : (
            <>
              <NavLink to="/me" className="icon-button site-header__me" aria-label={t("navMe")}>
                <UserRound size={20} aria-hidden />
              </NavLink>
              <Link to="/account" className="button button--primary site-header__signin">
                {t("signIn")}
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

/** Site search box; submitting opens the search page. `shortcut`: "/" focuses it from anywhere. */
export function SearchBox({
  className,
  autoFocus,
  shortcut,
}: {
  className?: string;
  autoFocus?: boolean;
  shortcut?: boolean;
}) {
  const { t } = useT();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { pathname } = useLocation();
  const input = useRef<HTMLInputElement>(null);
  const current = pathname === "/search" ? (params.get("q") ?? "") : "";
  const [q, setQ] = useState(current);
  useEffect(() => setQ(current), [current]);
  useEffect(() => {
    if (!shortcut) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target?.closest("input, textarea, select, [contenteditable='true']");
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcut]);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const query = q.trim();
    navigate(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
  };
  return (
    // biome-ignore lint/a11y/useSemanticElements: <search> is too new for older Android browsers; role="search" is equivalent.
    <form role="search" className={`search-box ${className ?? ""}`} onSubmit={submit}>
      <Search size={18} aria-hidden className="search-box__icon" />
      <input
        ref={input}
        type="search"
        name="q"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={shortcut ? t("navSearch") : t("searchPlaceholder")}
        aria-label={t("navSearch")}
        aria-keyshortcuts={shortcut ? "/" : undefined}
        enterKeyHint="search"
        maxLength={80}
        // biome-ignore lint/a11y/noAutofocus: only on the search page, where typing is the whole task.
        autoFocus={autoFocus ?? false}
      />
      {shortcut && !q ? (
        <kbd className="search-box__kbd" title={t("searchShortcut")}>
          /
        </kbd>
      ) : null}
    </form>
  );
}

/** One tap switches the whole interface; the label is written in the language it switches to. */
function LanguageToggle({ className }: { className?: string }) {
  const { t, locale } = useT();
  const next = locale === "ne" ? "en" : "ne";
  return (
    <button
      type="button"
      className={`lang-toggle ${className ?? ""}`}
      aria-label={`${t("switchLanguage")}: ${next === "en" ? "English" : "नेपाली"}`}
      onClick={() => updatePrefs({ locale: next })}
    >
      <Languages size={16} aria-hidden />
      <span lang={next}>{next === "en" ? "English" : "नेपाली"}</span>
    </button>
  );
}

function SiteFooter() {
  const { t, locale } = useT();
  const { catalog } = useCurriculum();
  const programs = catalog.data?.programs ?? [];
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link to="/" className="site-brand">
            <Logo size={32} />
            <span className="site-brand__name">{t("appName")}</span>
          </Link>
          <p>{t("footerTagline")}</p>
          <div className="site-footer__lang">
            <span className="visually-hidden">{t("footerLanguage")}</span>
            <LanguageToggle />
          </div>
        </div>
        {programs.length > 0 ? (
          <nav aria-labelledby="footer-classes" className="site-footer__col">
            <h2 id="footer-classes">{t("footerClasses")}</h2>
            <ul>
              {programs.map((p) => (
                <li key={p.id}>
                  <Link to={`/subjects?class=${encodeURIComponent(p.code)}`}>
                    {locale === "ne" ? p.nameNe : p.nameEn}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <nav aria-labelledby="footer-learn" className="site-footer__col">
          <h2 id="footer-learn">{t("footerLearn")}</h2>
          <ul>
            <li>
              <Link to="/subjects">{t("navSubjects")}</Link>
            </li>
            <li>
              <Link to="/practice">{t("navPractice")}</Link>
            </li>
            <li>
              <Link to="/exams">{t("navExams")}</Link>
            </li>
            <li>
              <Link to="/progress">{t("navProgress")}</Link>
            </li>
            <li>
              <Link to="/search">{t("navSearch")}</Link>
            </li>
          </ul>
        </nav>
        <nav aria-labelledby="footer-support" className="site-footer__col">
          <h2 id="footer-support">{t("footerSupport")}</h2>
          <ul>
            <li>
              <Link to="/help">{t("help")}</Link>
            </li>
            <li>
              <Link to="/about">{t("footerAbout")}</Link>
            </li>
            <li>
              <Link to="/privacy">{t("footerPrivacy")}</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="site-footer__mountains" aria-hidden>
        <Mountains />
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Neponix</span>
        <span>{t("footerMadeFor")}</span>
      </div>
    </footer>
  );
}

/** The brand's Himalaya line (D-051), drawn with currentColor so it follows the theme. */
export function Mountains({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      focusable="false"
      aria-hidden="true"
    >
      <path
        d="M0 120 L0 92 L90 64 L150 80 L240 30 L300 58 L360 44 L450 86 L540 22 L610 52 L660 40 L760 88 L850 36 L920 62 L990 18 L1060 60 L1130 48 L1200 76 L1200 120 Z"
        fill="currentColor"
        opacity="0.5"
      />
      <path
        d="M0 120 L0 104 L120 82 L210 98 L330 70 L420 96 L520 64 L640 100 L760 72 L880 98 L1000 66 L1100 94 L1200 84 L1200 120 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Top bar for inner pages on phones: back button and a title. */
export function AppBar({ title, back }: { title?: string; back?: string }) {
  const { t } = useT();
  return (
    <header className="appbar">
      {back ? (
        <NavLink to={back} className="appbar__back" aria-label={t("back")}>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </NavLink>
      ) : null}
      {title ? <span className="appbar__title">{title}</span> : null}
    </header>
  );
}

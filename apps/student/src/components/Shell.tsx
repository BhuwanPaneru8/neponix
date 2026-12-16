import { useQuery } from "@tanstack/react-query";
import { ChevronDown, Menu, Search, WifiOff, X } from "lucide-react";
import { type FormEvent, lazy, Suspense, useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate, useSearchParams } from "react-router";
import { api } from "../lib/api.js";
import { useCurriculum, useOnline } from "../lib/data.js";
import { useT } from "../lib/i18n.js";
import { initialsOf } from "../lib/people.js";
import { classPath, programInfo, sortPrograms } from "../lib/programs.js";
import { READ_PARAM } from "../lib/reader.js";
import { Logo } from "./Logo.js";

/** The signed-in learner, if any (shared with the account pages through the same query key). */
function useSessionUser() {
  const session = useQuery({
    queryKey: ["auth-session"],
    queryFn: ({ signal }) => api.authSession(signal),
    staleTime: 60_000,
    retry: false,
  });
  return session.data?.user ?? null;
}

/** Programs split into the three main classes (their own menu items) and the rest ("More"). */
function usePrograms() {
  const { catalog } = useCurriculum();
  const all = sortPrograms(catalog.data?.programs ?? []);
  const main = all.filter((p) => programInfo(p).main);
  // Menus read Class 10, 11, 12 from left to right, the way students count.
  main.sort((a, b) => programInfo(a).name.localeCompare(programInfo(b).name, "en", { numeric: true }));
  return { all, main, more: all.filter((p) => !programInfo(p).main) };
}

/** True when a class page, or a page inside that class, is open. */
function useActiveClass(): string | null {
  const { pathname } = useLocation();
  const m = /^\/classes\/([^/]+)/.exec(pathname);
  return m?.[1] ? decodeURIComponent(m[1]) : null;
}

/**
 * The website frame for every page except focus mode (practice, mock tests): header, page, footer
 * (D-130). Phones get the same header with a menu button instead of a bottom tab bar.
 */
/** The PDF reader panel (D-134) loads only when a file is opened. */
const ReaderPanel = lazy(async () => ({ default: (await import("./ReaderPanel.js")).ReaderPanel }));

function Reader() {
  const [params] = useSearchParams();
  const itemId = params.get(READ_PARAM);
  if (!itemId) return null;
  return (
    <Suspense fallback={null}>
      <ReaderPanel key={itemId} itemId={itemId} />
    </Suspense>
  );
}

export function Shell() {
  const { t } = useT();
  const online = useOnline();
  const { pathname } = useLocation();
  const user = useSessionUser();

  // New page, new reading position.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on every navigation by design.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // A mobile number is required for every learner account (D-131): Google sign-ins add it first.
  if (user && !user.phoneNumber && !pathname.startsWith("/account")) {
    return <Navigate to="/account/complete" replace />;
  }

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
      <Reader />
    </div>
  );
}

function SiteHeader() {
  const { t } = useT();
  const user = useSessionUser();
  const { main, more } = usePrograms();
  const active = useActiveClass();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const initial = initialsOf(user?.name || user?.email || "");
  const link = ({ isActive }: { isActive: boolean }) => `nav-link${isActive ? " is-active" : ""}`;

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="brand" aria-label={`${t("appName")}, ${t("navHome")}`}>
          <Logo size={20} />
          <span className="brand__name">{t("appName")}</span>
        </Link>

        <nav className="site-nav" aria-label={t("mainNav")}>
          {main.map((p) => (
            <NavLink
              key={p.id}
              to={classPath(p.code)}
              className={() => `nav-link${active === p.code ? " is-active" : ""}`}
            >
              {programInfo(p).name}
            </NavLink>
          ))}
          {more.length > 0 ? (
            <MoreMenu
              label={t("navMore")}
              items={more.map((p) => ({ to: classPath(p.code), label: programInfo(p).name }))}
              active={more.some((p) => p.code === active)}
            />
          ) : null}
          <NavLink to="/model-papers" className={link}>
            {t("navPapers")}
          </NavLink>
          <NavLink
            to="/tests"
            className={({ isActive }) =>
              link({ isActive: isActive || pathname === "/exams" || pathname.startsWith("/tests") })
            }
          >
            {t("navTests")}
          </NavLink>
          <NavLink to="/blog" className={link}>
            {t("navBlog")}
          </NavLink>
          <MoreMenu
            label={t("navTools")}
            items={[
              { to: "/exam-calendar", label: t("navExamCalendar") },
              { to: "/gpa-calculator", label: t("navGpa") },
              { to: "/exams", label: t("navExams") },
              { to: "/tests/create", label: t("testsCreateTitle") },
            ]}
            active={pathname === "/exam-calendar" || pathname === "/gpa-calculator"}
          />
        </nav>

        <div className="site-header__end">
          <SearchBox className="site-header__search" shortcut />
          <Link to="/search" className="icon-button site-header__search-link" aria-label={t("navSearch")}>
            <Search size={20} aria-hidden />
          </Link>
          {user ? (
            <Link
              to="/me"
              className="avatar-link"
              aria-label={`${t("navAccount")}: ${user.name || user.email}`}
            >
              <span className="avatar" aria-hidden>
                {initial}
              </span>
            </Link>
          ) : (
            <Link to="/account" className="button button--secondary button--sm site-header__signin">
              {t("signIn")}
            </Link>
          )}
          <button
            type="button"
            className="icon-button site-header__menu"
            aria-label={t("navMenu")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} aria-hidden />
          </button>
        </div>
      </div>
      {/* Rendered at the end of <body>: the header's blur would otherwise trap a fixed sheet inside it. */}
      {menuOpen
        ? createPortal(<MobileMenu signedIn={Boolean(user)} onClose={closeMenu} />, document.body)
        : null}
    </header>
  );
}

/** "More ▾": the other programs. Closes on a click outside, Escape or opening a page. */
function MoreMenu({
  label,
  items,
  active,
}: {
  label: string;
  items: { to: string; label: string }[];
  active: boolean;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const id = useId();
  const { pathname } = useLocation();
  // biome-ignore lint/correctness/useExhaustiveDependencies: close whenever the page changes.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <div className="more-menu" ref={box}>
      <button
        type="button"
        className={`nav-link nav-link--button${active ? " is-active" : ""}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <ChevronDown size={16} aria-hidden className="nav-link__chevron" />
      </button>
      {open ? (
        <ul className="more-menu__list" id={id}>
          {items.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="more-menu__item">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** The phone menu: a full-height sheet with search and every section. */
function MobileMenu({ signedIn, onClose }: { signedIn: boolean; onClose: () => void }) {
  const { t } = useT();
  const { main, more } = usePrograms();
  const { pathname } = useLocation();
  const first = useRef(pathname);
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (pathname !== first.current) onClose();
  }, [pathname, onClose]);
  useEffect(() => {
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [onClose]);
  return (
    <div className="mobile-menu" role="dialog" aria-modal="true" aria-label={t("navMenu")}>
      <div className="mobile-menu__top">
        <Link to="/" className="brand" onClick={onClose}>
          <Logo size={20} />
          <span className="brand__name">{t("appName")}</span>
        </Link>
        <button
          ref={closeButton}
          type="button"
          className="icon-button"
          aria-label={t("navCloseMenu")}
          onClick={onClose}
        >
          <X size={22} aria-hidden />
        </button>
      </div>
      <div className="mobile-menu__body">
        <SearchBox />
        <nav aria-label={t("mainNav")}>
          <p className="mobile-menu__label">{t("footerClasses")}</p>
          <ul className="mobile-menu__list">
            {[...main, ...more].map((p) => (
              <li key={p.id}>
                <Link to={classPath(p.code)}>
                  <span>{programInfo(p).name}</span>
                  <small>{programInfo(p).board}</small>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mobile-menu__label">{t("footerLearn")}</p>
          <ul className="mobile-menu__list">
            <li>
              <Link to="/model-papers">{t("navPapers")}</Link>
            </li>
            <li>
              <Link to="/tests">{t("navTests")}</Link>
            </li>
            <li>
              <Link to="/blog">{t("navBlog")}</Link>
            </li>
            <li>
              <Link to="/tests/create">{t("testsCreateTitle")}</Link>
            </li>
            <li>
              <Link to="/paper-generator">{t("navPaperGenerator")}</Link>
            </li>
            <li>
              <Link to="/exams">{t("navExams")}</Link>
            </li>
            <li>
              <Link to="/gpa-calculator">{t("navGpa")}</Link>
            </li>
            <li>
              <Link to="/exam-calendar">{t("navExamCalendar")}</Link>
            </li>
            <li>
              <Link to="/progress">{t("navProgress")}</Link>
            </li>
            <li>
              <Link to="/help">{t("help")}</Link>
            </li>
            <li>
              <Link to="/contact">{t("footerContact")}</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="mobile-menu__foot">
        <Link to={signedIn ? "/me" : "/account"} className="button button--primary button--block">
          {signedIn ? t("navAccount") : t("signIn")}
        </Link>
      </div>
    </div>
  );
}

/** Site search box; submitting opens the search page. `shortcut`: "/" focuses it from anywhere. */
export function SearchBox({
  className,
  autoFocus,
  shortcut,
  large,
}: {
  className?: string;
  autoFocus?: boolean;
  shortcut?: boolean;
  large?: boolean;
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
    <form
      role="search"
      className={`search-box${large ? " search-box--large" : ""} ${className ?? ""}`}
      onSubmit={submit}
    >
      <Search size={large ? 20 : 17} aria-hidden className="search-box__icon" />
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
      {large ? (
        <button type="submit" className="button button--primary search-box__submit">
          {t("navSearch")}
        </button>
      ) : null}
    </form>
  );
}

function SiteFooter() {
  const { t } = useT();
  const { main, more } = usePrograms();
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link to="/" className="brand">
            <Logo size={20} />
            <span className="brand__name">{t("appName")}</span>
          </Link>
          <p>{t("footerTagline")}</p>
        </div>
        {main.length > 0 ? (
          <nav aria-labelledby="footer-classes" className="site-footer__col">
            <h2 id="footer-classes">{t("footerClasses")}</h2>
            <ul>
              {main.map((p) => (
                <li key={p.id}>
                  <Link to={classPath(p.code)}>
                    {programInfo(p).name} {programInfo(p).board ? `(${programInfo(p).board})` : ""}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        {more.length > 0 ? (
          <nav aria-labelledby="footer-more" className="site-footer__col">
            <h2 id="footer-more">{t("footerMore")}</h2>
            <ul>
              {more.map((p) => (
                <li key={p.id}>
                  <Link to={classPath(p.code)}>{programInfo(p).name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <nav aria-labelledby="footer-learn" className="site-footer__col">
          <h2 id="footer-learn">{t("footerLearn")}</h2>
          <ul>
            <li>
              <Link to="/model-papers">{t("navPapers")}</Link>
            </li>
            <li>
              <Link to="/tests">{t("navTests")}</Link>
            </li>
            <li>
              <Link to="/blog">{t("navBlog")}</Link>
            </li>
            <li>
              <Link to="/tests/create">{t("testsCreateTitle")}</Link>
            </li>
            <li>
              <Link to="/paper-generator">{t("navPaperGenerator")}</Link>
            </li>
            <li>
              <Link to="/exams">{t("navExams")}</Link>
            </li>
            <li>
              <Link to="/gpa-calculator">{t("navGpa")}</Link>
            </li>
            <li>
              <Link to="/exam-calendar">{t("navExamCalendar")}</Link>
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
              <Link to="/about">{t("footerAbout")}</Link>
            </li>
            <li>
              <Link to="/help">{t("help")}</Link>
            </li>
            <li>
              <Link to="/privacy">{t("footerPrivacy")}</Link>
            </li>
            <li>
              <Link to="/contact">{t("footerContact")}</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Neponix</span>
        <span>{t("footerMadeFor")}</span>
      </div>
    </footer>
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

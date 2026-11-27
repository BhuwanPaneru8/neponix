import { BookOpen, Home, NotebookPen, UserRound, WifiOff } from "lucide-react";
import { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router";
import { useOnline } from "../lib/data.js";
import { useT } from "../lib/i18n.js";

/** App frame: content, an offline banner, and bottom navigation sized for thumbs. */
export function Shell() {
  const { t } = useT();
  const online = useOnline();
  const { pathname } = useLocation();

  // New page, new reading position.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on every navigation by design.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="shell">
      {!online ? (
        <div className="offline" role="status">
          <WifiOff size={16} aria-hidden /> {t("offline")}
        </div>
      ) : null}
      <main className="shell__main">
        <Outlet />
      </main>
      <nav className="tabbar" aria-label={t("appName")}>
        <NavLink to="/" end className="tabbar__item">
          <Home size={22} aria-hidden />
          <span>{t("navHome")}</span>
        </NavLink>
        <NavLink to="/subjects" className="tabbar__item">
          <BookOpen size={22} aria-hidden />
          <span>{t("navSubjects")}</span>
        </NavLink>
        <NavLink to="/practice" className="tabbar__item">
          <NotebookPen size={22} aria-hidden />
          <span>{t("navPractice")}</span>
        </NavLink>
        <NavLink to="/me" className="tabbar__item">
          <UserRound size={22} aria-hidden />
          <span>{t("navMe")}</span>
        </NavLink>
      </nav>
    </div>
  );
}

/** Top bar for inner pages: back button and a title. */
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

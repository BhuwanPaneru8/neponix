import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BarChart3,
  ClipboardCheck,
  FileSpreadsheet,
  GraduationCap,
  Home,
  Image,
  Library,
  ListTree,
  LogOut,
  Menu,
  Monitor,
  Moon,
  Sun,
  Table2,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate } from "react-router";
import { api } from "../api/studio.js";
import { MeContext, useMeQuery } from "../auth/useMe.js";
import { can } from "../lib/permissions.js";
import { type ThemeChoice, useTheme } from "../lib/theme.js";
import { useMenu } from "./feedback.js";
import { Avatar, Button, ErrorNote, Loading } from "./ui.js";

const ROLE_LABELS: Record<string, string> = {
  author: "Author",
  reviewer: "Reviewer",
  academic_admin: "Academic admin",
  support: "Support",
  owner: "Owner",
};

/** Signed-in shell: sidebar navigation plus the current page. Redirects to sign-in when signed out. */
export function Layout() {
  const me = useMeQuery();
  const location = useLocation();
  const [navOpen, setNavOpen] = useState(false);
  const counts = useQuery({
    queryKey: ["counts"],
    queryFn: api.counts,
    enabled: !!me.data,
    refetchInterval: 60_000,
  });

  // Close the mobile drawer after navigating.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on every route change by design.
  useEffect(() => setNavOpen(false), [location.pathname]);

  if (me.isPending)
    return (
      <div className="page">
        <Loading />
      </div>
    );
  if (me.error)
    return (
      <div className="page">
        <ErrorNote error={me.error} />
      </div>
    );
  if (!me.data) return <Navigate to="/sign-in" replace />;
  const user = me.data;
  const queue = counts.data?.reviewQueue ?? 0;

  return (
    <MeContext.Provider value={user}>
      <div className="app" data-nav-open={navOpen}>
        <aside className="sidebar" aria-label="Studio navigation">
          <Link to="/" className="brand">
            <span className="brand__mark">
              <GraduationCap size={18} aria-hidden />
            </span>
            <span>
              <span className="brand__name">Studio</span>
              <span className="brand__sub">Content workspace</span>
            </span>
          </Link>
          <nav className="nav" aria-label="Main">
            <NavItem to="/" icon={Home} label="Home" end />
            <NavItem to="/content" icon={Library} label="Content" />
            {can.reviewAny(user) ? (
              <NavItem to="/review" icon={ClipboardCheck} label="Review" badge={queue} />
            ) : null}
            {can.createContent(user) ? (
              <>
                <NavItem to="/import" icon={FileSpreadsheet} label="Import" />
                <NavItem to="/media" icon={Image} label="Media" />
              </>
            ) : null}
            <div className="nav__section">Syllabus</div>
            <NavItem to="/curriculum" icon={ListTree} label="Curriculum" />
            <NavItem to="/exams" icon={Table2} label="Exam formats" />
            {can.viewReports(user) ? (
              <>
                <div className="nav__section">Team</div>
                <NavItem to="/reports" icon={BarChart3} label="Contributions" />
              </>
            ) : null}
          </nav>
          <div className="sidebar__footer">
            <UserMenu name={user.name} roles={user.roles.map((r) => ROLE_LABELS[r] ?? r).join(", ")} />
          </div>
        </aside>
        {navOpen ? <div className="scrim" onClick={() => setNavOpen(false)} aria-hidden /> : null}
        <div className="main">
          <div className="mobilebar">
            <Button
              variant="ghost"
              icon={Menu}
              aria-label="Open navigation"
              onClick={() => setNavOpen(true)}
            />
            <span className="brand__name">Studio</span>
          </div>
          <Outlet />
        </div>
      </div>
    </MeContext.Provider>
  );
}

function NavItem({
  to,
  icon: Icon,
  label,
  badge,
  end,
}: {
  to: string;
  icon: typeof Home;
  label: string;
  badge?: number;
  end?: boolean;
}) {
  return (
    <NavLink to={to} end={end ?? false} className="nav__item">
      <Icon size={18} aria-hidden />
      {label}
      {badge ? (
        <span className="nav__badge">
          {badge > 99 ? "99+" : badge}
          <span className="visually-hidden"> waiting</span>
        </span>
      ) : null}
    </NavLink>
  );
}

const THEMES: { value: ThemeChoice; label: string; icon: typeof Sun }[] = [
  { value: "system", label: "Match device", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

function UserMenu({ name, roles }: { name: string; roles: string }) {
  const menu = useMenu();
  const [theme, setTheme] = useTheme();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const signOut = useMutation({
    mutationFn: api.signOut,
    onSettled: () => {
      queryClient.clear();
      navigate("/sign-in", { replace: true });
    },
  });
  return (
    <div className="menu-anchor" ref={menu.ref}>
      <button
        type="button"
        className="user-button"
        aria-haspopup="menu"
        aria-expanded={menu.open}
        onClick={menu.toggle}
      >
        <Avatar name={name} />
        <span className="grow">
          <span className="user-button__name">{name}</span>
          <span className="user-button__roles" style={{ display: "block" }}>
            {roles}
          </span>
        </span>
      </button>
      {menu.open ? (
        <div className="menu menu--up" role="menu">
          <Link to="/account" className="menu__item" role="menuitem" onClick={() => menu.setOpen(false)}>
            <UserRound size={16} aria-hidden /> Account and password
          </Link>
          <div className="menu__sep" />
          <div className="menu__label">Theme</div>
          {THEMES.map((t) => (
            <button
              key={t.value}
              type="button"
              className="menu__item"
              role="menuitemradio"
              aria-checked={theme === t.value}
              onClick={() => setTheme(t.value)}
            >
              <t.icon size={16} aria-hidden /> {t.label}
            </button>
          ))}
          <div className="menu__sep" />
          <button type="button" className="menu__item" role="menuitem" onClick={() => signOut.mutate()}>
            <LogOut size={16} aria-hidden /> Sign out
          </button>
        </div>
      ) : null}
    </div>
  );
}

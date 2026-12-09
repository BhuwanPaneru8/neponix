import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Activity,
  BarChart3,
  ClipboardCheck,
  FileCheck2,
  FileSpreadsheet,
  Flag,
  GraduationCap,
  Home,
  Image,
  Library,
  ListTree,
  LogOut,
  Menu,
  Monitor,
  Moon,
  Plus,
  School,
  ScrollText,
  Search,
  ShieldCheck,
  Sun,
  Table2,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate } from "react-router";
import { api } from "../api/studio.js";
import { MeContext, useMeQuery } from "../auth/useMe.js";
import { can, ROLE_LABELS } from "../lib/permissions.js";
import { type ThemeChoice, useTheme } from "../lib/theme.js";
import { CommandPalette } from "./CommandPalette.js";
import { useMenu } from "./feedback.js";
import { Logo } from "./Logo.js";
import { Avatar, Button, ErrorNote, Loading } from "./ui.js";

/** Signed-in shell: sidebar navigation plus the current page. Redirects to sign-in when signed out. */
export function Layout() {
  const me = useMeQuery();
  const location = useLocation();
  const [navOpen, setNavOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const counts = useQuery({
    queryKey: ["counts"],
    queryFn: api.counts,
    enabled: !!me.data,
    refetchInterval: 60_000,
  });
  const reportCounts = useQuery({
    queryKey: ["content-report-counts"],
    queryFn: api.contentReportCounts,
    enabled: !!me.data && can.triageReports(me.data),
    refetchInterval: 60_000,
  });

  // Close the mobile drawer after navigating.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on every route change by design.
  useEffect(() => {
    setNavOpen(false);
  }, [location.pathname]);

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
  const openReports = reportCounts.data?.open ?? 0;

  return (
    <MeContext.Provider value={user}>
      <div className="app" data-nav-open={navOpen}>
        <aside className="sidebar" aria-label="Studio navigation">
          <Link to="/" className="brand">
            <Logo size={32} />
            <span>
              <span className="brand__name">Neponix Studio</span>
              <span className="brand__sub">Nepal Learning OS</span>
            </span>
          </Link>
          {can.createContent(user) ? (
            <div style={{ padding: "0 var(--space-2) var(--space-2)" }}>
              <Link to="/content?new=1" className="btn btn--primary" style={{ width: "100%" }}>
                <Plus size={16} aria-hidden /> New content
              </Link>
            </div>
          ) : null}
          <div style={{ padding: "0 var(--space-2) var(--space-2)" }}>
            <button
              type="button"
              className="sidebar__search"
              aria-label="Open quick jump (Ctrl+K or Cmd+K)"
              onClick={() => setPaletteOpen(true)}
            >
              <Search size={15} aria-hidden />
              <span className="grow">Quick jump…</span>
              <kbd className="kbd">⌘K</kbd>
            </button>
          </div>
          <nav className="nav" aria-label="Main">
            <NavItem to="/" icon={Home} label="Overview" end />
            <div className="nav__section">Academics & Content</div>
            <NavItem to="/content" icon={Library} label="Content" />
            {can.reviewAny(user) ? (
              <NavItem to="/review" icon={ClipboardCheck} label="Review" badge={queue} />
            ) : null}
            {can.triageReports(user) ? (
              <NavItem to="/mistakes" icon={Flag} label="Mistake reports" badge={openReports} />
            ) : null}
            {can.createContent(user) ? (
              <>
                <NavItem to="/import" icon={FileSpreadsheet} label="Import" />
                <NavItem to="/media" icon={Image} label="Media" />
              </>
            ) : null}
            <NavItem to="/curriculum" icon={ListTree} label="Curriculum" />
            <NavItem to="/exams" icon={Table2} label="Exam formats" />
            <NavItem to="/mocks" icon={FileCheck2} label="Mock papers" />

            {can.manageStaff(user) || can.viewLearners(user) || can.manageClassrooms(user) ? (
              <>
                <div className="nav__section">People & Access</div>
                {can.manageClassrooms(user) ? (
                  <NavItem to="/classrooms" icon={School} label="Classrooms" />
                ) : null}
                {can.manageStaff(user) ? (
                  <NavItem to="/staff" icon={ShieldCheck} label="Staff & Roles" />
                ) : null}
                {can.viewLearners(user) ? (
                  <NavItem to="/learners" icon={GraduationCap} label="Learners" />
                ) : null}
              </>
            ) : null}

            {can.viewReports(user) || can.viewAuditLog(user) || can.viewSystemOps(user) ? (
              <>
                <div className="nav__section">Operations & Security</div>
                {can.viewReports(user) ? (
                  <NavItem to="/reports" icon={BarChart3} label="Contributions" />
                ) : null}
                {can.viewAuditLog(user) ? <NavItem to="/audit" icon={ScrollText} label="Audit Log" /> : null}
                {can.viewSystemOps(user) ? (
                  <NavItem to="/system" icon={Activity} label="System & Health" />
                ) : null}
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
            <span className="brand__name grow">Neponix Studio</span>
            <Button
              variant="ghost"
              icon={Search}
              aria-label="Open quick jump"
              onClick={() => setPaletteOpen(true)}
            />
          </div>
          <Outlet />
        </div>
      </div>
      <CommandPalette
        user={user}
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        reviewQueueCount={queue}
        openReportsCount={openReports}
      />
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

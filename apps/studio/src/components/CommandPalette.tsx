import type { StaffMe } from "@elearning/contracts";
import {
  Activity,
  BarChart3,
  ClipboardCheck,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Flag,
  GraduationCap,
  Home,
  Image,
  Library,
  ListTree,
  type LucideIcon,
  Plus,
  School,
  ScrollText,
  Search,
  ShieldCheck,
  Table2,
  UserRound,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { can } from "../lib/permissions.js";

interface PaletteCommand {
  id: string;
  label: string;
  group: "Quick actions" | "Navigation";
  to: string;
  icon: LucideIcon;
  keywords?: string;
  badge?: number;
}

function buildCommands(user: StaffMe, reviewQueueCount: number, openReportsCount: number): PaletteCommand[] {
  const items: PaletteCommand[] = [];

  if (can.createContent(user)) {
    items.push(
      {
        id: "action-new-content",
        label: "New content",
        group: "Quick actions",
        to: "/content?new=1",
        icon: Plus,
        keywords: "create question note lesson document",
      },
      {
        id: "action-bulk-pdfs",
        label: "Bulk upload PDFs",
        group: "Quick actions",
        to: "/import?tab=pdfs",
        icon: FileText,
        keywords: "upload pdf batch notes model paper worksheet",
      },
      {
        id: "action-import-csv",
        label: "Import questions (CSV)",
        group: "Quick actions",
        to: "/import",
        icon: FileSpreadsheet,
        keywords: "spreadsheet excel csv upload",
      },
    );
  }

  items.push(
    {
      id: "nav-overview",
      label: "Overview",
      group: "Navigation",
      to: "/",
      icon: Home,
      keywords: "home dashboard",
    },
    {
      id: "nav-content",
      label: "Content",
      group: "Navigation",
      to: "/content",
      icon: Library,
      keywords: "items questions lessons notes documents",
    },
  );

  if (can.reviewAny(user)) {
    items.push({
      id: "nav-review",
      label: "Review queue",
      group: "Navigation",
      to: "/review",
      icon: ClipboardCheck,
      keywords: "approve check pending submissions",
      ...(reviewQueueCount > 0 ? { badge: reviewQueueCount } : {}),
    });
  }

  if (can.triageReports(user)) {
    items.push({
      id: "nav-mistakes",
      label: "Mistake reports",
      group: "Navigation",
      to: "/mistakes",
      icon: Flag,
      keywords: "student errors flagged content reports",
      ...(openReportsCount > 0 ? { badge: openReportsCount } : {}),
    });
  }

  if (can.createContent(user)) {
    items.push({
      id: "nav-media",
      label: "Media",
      group: "Navigation",
      to: "/media",
      icon: Image,
      keywords: "images photos diagrams upload",
    });
  }

  items.push(
    {
      id: "nav-curriculum",
      label: "Curriculum",
      group: "Navigation",
      to: "/curriculum",
      icon: ListTree,
      keywords: "syllabus nodes subjects chapters topics",
    },
    {
      id: "nav-exams",
      label: "Exam formats",
      group: "Navigation",
      to: "/exams",
      icon: Table2,
      keywords: "specification grid neb see",
    },
    {
      id: "nav-mocks",
      label: "Mock papers",
      group: "Navigation",
      to: "/mocks",
      icon: FileCheck2,
      keywords: "practice exams model sets",
    },
  );

  if (can.manageClassrooms(user)) {
    items.push({
      id: "nav-classrooms",
      label: "Classrooms",
      group: "Navigation",
      to: "/classrooms",
      icon: School,
      keywords: "teachers cohorts assignments",
    });
  }

  if (can.manageStaff(user)) {
    items.push({
      id: "nav-staff",
      label: "Staff & Roles",
      group: "Navigation",
      to: "/staff",
      icon: ShieldCheck,
      keywords: "permissions team users admin",
    });
  }

  if (can.viewLearners(user)) {
    items.push({
      id: "nav-learners",
      label: "Learners",
      group: "Navigation",
      to: "/learners",
      icon: GraduationCap,
      keywords: "students accounts directory",
    });
  }

  if (can.viewReports(user)) {
    items.push({
      id: "nav-contributions",
      label: "Contributions",
      group: "Navigation",
      to: "/reports",
      icon: BarChart3,
      keywords: "analytics throughput csv",
    });
  }

  if (can.viewAuditLog(user)) {
    items.push({
      id: "nav-audit",
      label: "Audit Log",
      group: "Navigation",
      to: "/audit",
      icon: ScrollText,
      keywords: "security events history",
    });
  }

  if (can.viewSystemOps(user)) {
    items.push({
      id: "nav-system",
      label: "System & Health",
      group: "Navigation",
      to: "/system",
      icon: Activity,
      keywords: "metrics maintenance notices status",
    });
  }

  items.push({
    id: "nav-account",
    label: "Account and password",
    group: "Navigation",
    to: "/account",
    icon: UserRound,
    keywords: "profile security change password",
  });

  return items;
}

/** Keyboard-first Command Palette (`Cmd+K` / `Ctrl+K`) filtered by the user's Studio permissions. */
export function CommandPalette({
  user,
  open,
  onOpenChange,
  reviewQueueCount,
  openReportsCount,
}: {
  user: StaffMe;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reviewQueueCount: number;
  openReportsCount: number;
}) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const commands = useMemo(
    () => buildCommands(user, reviewQueueCount, openReportsCount),
    [user, reviewQueueCount, openReportsCount],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.keywords?.toLowerCase().includes(q) ?? false),
    );
  }, [commands, query]);

  useEffect(() => {
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      } else if (open && event.key === "Escape") {
        event.preventDefault();
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  const choose = (item: PaletteCommand) => {
    onOpenChange(false);
    navigate(item.to);
  };

  if (!open) return null;

  const groups: ("Quick actions" | "Navigation")[] = ["Quick actions", "Navigation"];

  return (
    <div className="cmdk-layer">
      <button
        type="button"
        className="cmdk-backdrop"
        aria-label="Close quick jump"
        tabIndex={-1}
        onClick={() => onOpenChange(false)}
      />
      <div className="cmdk" role="dialog" aria-modal="true" aria-label="Quick jump">
        <div className="cmdk__head">
          <Search size={16} className="cmdk__search-icon" aria-hidden />
          <input
            ref={inputRef}
            type="text"
            className="cmdk__input"
            placeholder="Jump to a page or action…"
            aria-label="Jump to a page or action"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" && filtered.length > 0) {
                e.preventDefault();
                setActiveIndex((i) => (i + 1) % filtered.length);
              } else if (e.key === "ArrowUp" && filtered.length > 0) {
                e.preventDefault();
                setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
              } else if (e.key === "Enter" && filtered[safeIndex]) {
                e.preventDefault();
                choose(filtered[safeIndex]);
              } else if (e.key === "Escape") {
                e.preventDefault();
                onOpenChange(false);
              }
            }}
          />
          <kbd className="kbd">Esc</kbd>
        </div>

        <div className="cmdk__list">
          {filtered.length === 0 ? (
            <p className="cmdk__empty">No matching Studio pages or actions.</p>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((item) => item.group === group);
              if (groupItems.length === 0) return null;
              return (
                <div key={group} className="cmdk__section">
                  <div className="cmdk__group">{group}</div>
                  {groupItems.map((item) => {
                    const idx = filtered.indexOf(item);
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className="cmdk__item"
                        data-active={idx === safeIndex}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => choose(item)}
                      >
                        <Icon size={16} aria-hidden />
                        <span className="grow">{item.label}</span>
                        {item.badge ? <span className="cmdk__badge">{item.badge}</span> : null}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="cmdk__foot">
          <span>
            <kbd className="kbd">↑</kbd> <kbd className="kbd">↓</kbd> to navigate
          </span>
          <span>
            <kbd className="kbd">↵</kbd> to open
          </span>
        </div>
      </div>
    </div>
  );
}

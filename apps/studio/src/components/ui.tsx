import type { ItemSummary, QuestionType, VersionState } from "@elearning/contracts";
import {
  AlertTriangle,
  BookOpen,
  CircleAlert,
  FileText,
  type LucideIcon,
  NotebookPen,
  SquareCheckBig,
  StickyNote,
} from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ApiError } from "../api/client.js";

// ── Buttons ────────────────────────────────────────────────────────────────────

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "danger-ghost";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  icon?: LucideIcon;
  /** Shows a spinner and disables the button. */
  loading?: boolean;
  block?: boolean;
}

export function Button({
  variant = "secondary",
  size = "md",
  icon: Icon,
  loading = false,
  block = false,
  className,
  children,
  disabled,
  type = "button",
  ...rest
}: ButtonProps) {
  const classes = [
    "btn",
    variant !== "secondary" ? `btn--${variant}` : "",
    size !== "md" ? `btn--${size}` : "",
    !children ? "btn--icon" : "",
    block ? "btn--block" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
  const iconSize = size === "sm" ? 14 : 16;
  return (
    <button
      className={classes}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <span className="spinner" aria-hidden />
      ) : Icon ? (
        <Icon size={iconSize} aria-hidden />
      ) : null}
      {children}
    </button>
  );
}

// ── Page structure ─────────────────────────────────────────────────────────────

export function PageHeader({
  title,
  subtitle,
  crumbs,
  actions,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  crumbs?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="page-header">
      <div className="grow">
        {crumbs ? (
          <nav className="crumbs" aria-label="Breadcrumb">
            {crumbs}
          </nav>
        ) : null}
        <h1 className="page-header__title">{title}</h1>
        {subtitle ? <p className="page-header__subtitle">{subtitle}</p> : null}
      </div>
      {actions ? <div className="page-header__actions">{actions}</div> : null}
    </header>
  );
}

export function Card({
  title,
  description,
  actions,
  footer,
  children,
  className,
  bodyClassName,
}: {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={`card ${className ?? ""}`}>
      {title ? (
        <div className="card__header">
          <div className="grow">
            <h2 className="card__title">{title}</h2>
            {description ? <p className="card__description">{description}</p> : null}
          </div>
          {actions}
        </div>
      ) : null}
      {children !== undefined ? <div className={bodyClassName ?? "card__body"}>{children}</div> : null}
      {footer ? <div className="card__footer">{footer}</div> : null}
    </section>
  );
}

export function EmptyState({
  icon: Icon = BookOpen,
  title,
  children,
  action,
}: {
  icon?: LucideIcon;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">
        <Icon size={22} aria-hidden />
      </div>
      <p className="empty-state__title">{title}</p>
      {children ? <p className="empty-state__text">{children}</p> : null}
      {action}
    </div>
  );
}

/** Kept for small inline empty messages. */
export function Empty({ children }: { children: ReactNode }) {
  return <p className="empty">{children}</p>;
}

export function Alert({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "warning" | "danger" | "success";
  title?: ReactNode;
  children?: ReactNode;
}) {
  const Icon = tone === "danger" ? CircleAlert : tone === "warning" ? AlertTriangle : CircleAlert;
  return (
    <div className={`alert alert--${tone}`} role={tone === "danger" ? "alert" : "status"}>
      <Icon size={18} aria-hidden />
      <div className="grow">
        {title ? <div className="alert__title">{title}</div> : null}
        {children}
      </div>
    </div>
  );
}

/** Shows an error message from a failed request or mutation, or nothing. */
export function ErrorNote({ error }: { error: unknown }) {
  if (!error) return null;
  const message =
    error instanceof ApiError || error instanceof Error ? error.message : "Something went wrong";
  const details = error instanceof ApiError ? error.errors : undefined;
  return (
    <div className="alert alert--danger" role="alert">
      <CircleAlert size={18} aria-hidden />
      <div className="grow">
        <div>{message}</div>
        {details && details.length > 0 ? (
          <ul>
            {details.slice(0, 20).map((d) => (
              <li key={`${d.row ?? ""}-${d.message}`}>
                {d.row ? `Row ${d.row}: ` : ""}
                {d.message}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

export function Loading({ label = "Loading…", rows = 3 }: { label?: string; rows?: number }) {
  return (
    <div className="loading" role="status" aria-label={label}>
      {Array.from({ length: rows }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: placeholder rows have no identity.
        <div key={i} className="skeleton" style={{ width: `${Math.max(35, 90 - i * 10)}%` }} />
      ))}
    </div>
  );
}

// ── Forms ──────────────────────────────────────────────────────────────────────

export function Field({
  label,
  hint,
  children,
  inline = false,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  inline?: boolean;
}) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: the control is passed in as children.
    <label className={`field${inline ? " field--inline" : ""}`}>
      <span className="field__label">{label}</span>
      {children}
      {hint ? <span className="field__hint">{hint}</span> : null}
    </label>
  );
}

/** Two or more mutually exclusive options shown as a segmented control. */
export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: ReactNode; count?: number }[];
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <div className="segmented" role="tablist" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={value === o.value}
          onClick={() => onChange(o.value)}
        >
          {o.label}
          {o.count !== undefined ? <span className="count">{o.count}</span> : null}
        </button>
      ))}
    </div>
  );
}

// ── Content labels ─────────────────────────────────────────────────────────────

export const STATE_LABELS: Record<VersionState, string> = {
  draft: "Draft",
  in_review: "In review",
  changes_requested: "Changes requested",
  approved: "Approved",
  published: "Published",
  archived: "Archived",
};

export function StateBadge({ state }: { state: VersionState }) {
  return <span className={`badge badge--dot badge--${state}`}>{STATE_LABELS[state]}</span>;
}

export const QUESTION_LABELS: Record<QuestionType, string> = {
  mcq: "Multiple choice",
  numeric: "Numeric",
  short_exact: "Short answer",
  written_vsaq: "Written · very short",
  written_saq: "Written · short",
  written_laq: "Written · long",
};

export const typeLabel = (item: Pick<ItemSummary, "kind" | "questionType">) =>
  item.questionType
    ? QUESTION_LABELS[item.questionType]
    : item.kind === "lesson"
      ? "Lesson"
      : item.kind === "document"
        ? "Document (PDF)"
        : "Note";

const TYPE_ICONS = {
  lesson: NotebookPen,
  question: SquareCheckBig,
  note: StickyNote,
  document: FileText,
} as const;

export function TypeIcon({ kind }: { kind: ItemSummary["kind"] }) {
  const Icon = TYPE_ICONS[kind];
  return (
    <span className={`type-icon type-icon--${kind}`} aria-hidden>
      <Icon size={16} />
    </span>
  );
}

export function Avatar({ name }: { name: string }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
  return (
    <span className="avatar" aria-hidden>
      {initials || "?"}
    </span>
  );
}

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const STEPS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 31_536_000],
  ["month", 2_592_000],
  ["week", 604_800],
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
];

/** "3 hours ago", with the exact time on hover. */
export function TimeAgo({ iso }: { iso: string }) {
  const seconds = (new Date(iso).getTime() - Date.now()) / 1000;
  const [unit, size] = STEPS.find(([, s]) => Math.abs(seconds) >= s) ?? ["second", 1];
  const text = unit === "second" ? "just now" : rtf.format(Math.round(seconds / size), unit);
  return (
    <time dateTime={iso} title={new Date(iso).toLocaleString()}>
      {text}
    </time>
  );
}

/** "1 question", "3 questions". */
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

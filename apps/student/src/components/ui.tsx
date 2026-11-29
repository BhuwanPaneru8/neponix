import { AlertCircle, ChevronLeft, type LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { Link } from "react-router";
import { useT } from "../lib/i18n.js";
import { useJsonLd, usePageMeta } from "../lib/title.js";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  icon?: LucideIcon | undefined;
  block?: boolean | undefined;
  ref?: Ref<HTMLButtonElement>;
}

export function Button({
  variant = "secondary",
  icon: Icon,
  block,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`button button--${variant}${block ? " button--block" : ""}${className ? ` ${className}` : ""}`}
      {...rest}
    >
      {Icon ? <Icon size={18} aria-hidden /> : null}
      {children}
    </button>
  );
}

export function Skeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="skeleton-group" aria-busy="true" aria-live="polite">
      {Array.from({ length: lines }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: placeholder rows have no identity.
        <div key={i} className="skeleton" style={{ width: `${Math.max(40, 92 - i * 12)}%` }} />
      ))}
    </div>
  );
}

/** Error state with a retry, shown in place of content. */
export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  const { t } = useT();
  return (
    <div className="state" role="alert">
      <AlertCircle size={32} aria-hidden className="state__icon state__icon--danger" />
      <p className="state__title">{t("errorTitle")}</p>
      <p className="state__text">{t("errorText")}</p>
      {onRetry ? (
        <Button variant="primary" onClick={onRetry}>
          {t("retry")}
        </Button>
      ) : null}
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="state">
      <Icon size={32} aria-hidden className="state__icon" />
      <p className="state__title">{title}</p>
      {children ? <div className="state__text">{children}</div> : null}
    </div>
  );
}

export function NotFound() {
  const { t } = useT();
  usePageMeta({ title: t("notFound"), noindex: true });
  return (
    <div className="state">
      <p className="state__title">{t("notFound")}</p>
      <Link to="/" className="button button--primary">
        {t("goHome")}
      </Link>
    </div>
  );
}

/** A thin progress bar with an accessible label. */
export function Progress({ value, max, label }: { value: number; max: number; label: string }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div
      className="progress"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label}
    >
      <div className="progress__bar" style={{ width: `${pct}%` }} />
    </div>
  );
}

/** A ring that fills to show a score from 0 to 1, with the score in words for screen readers. */
export function ScoreRing({ value, label }: { value: number; label: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(1, value));
  const { n } = useT();
  return (
    <div className="score-ring" role="img" aria-label={label}>
      <svg viewBox="0 0 120 120" width="132" height="132" aria-hidden>
        <circle cx="60" cy="60" r={r} className="score-ring__track" />
        <circle
          cx="60"
          cy="60"
          r={r}
          className="score-ring__value"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          transform="rotate(-90 60 60)"
        />
      </svg>
      <span className="score-ring__text" aria-hidden>
        {n(Math.round(pct * 100))}%
      </span>
    </div>
  );
}

/**
 * Where am I? The full trail on wide screens; on phones one "‹ parent" link, which is what a thumb
 * needs. The last item is the current page.
 */
export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  const { t } = useT();
  const parent = [...items].reverse().find((item) => item.to);
  useJsonLd("breadcrumbs", {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.to ? { item: new URL(item.to, window.location.origin).href } : {}),
    })),
  });
  return (
    <nav className="crumbs" aria-label={t("breadcrumb")}>
      {parent?.to ? (
        <Link to={parent.to} className="crumbs__back">
          <ChevronLeft size={18} aria-hidden />
          <span>{parent.label}</span>
        </Link>
      ) : null}
      <ol className="crumbs__list">
        {items.map((item, i) => (
          <li key={item.to ?? item.label}>
            {item.to && i < items.length - 1 ? (
              <Link to={item.to}>{item.label}</Link>
            ) : (
              <span aria-current={i === items.length - 1 ? "page" : undefined}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

import { AlertCircle, type LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router";
import { useT } from "../lib/i18n.js";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  icon?: LucideIcon;
  block?: boolean;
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
        <div key={i} className="skeleton" style={{ width: `${92 - i * 14}%` }} />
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

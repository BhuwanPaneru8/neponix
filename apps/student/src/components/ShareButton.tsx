import "../lib/strings/load-pages.js";
import { Check, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useT } from "../lib/i18n.js";

/**
 * 1-tap sharing (D-141): opens the device's native share sheet (Viber, WhatsApp, etc.) when
 * available, and falls back to copying the URL (or summary + URL) to the clipboard.
 */
export function ShareButton({
  title,
  text,
  url,
  label,
  variant = "action",
}: {
  title: string;
  text?: string | undefined;
  url?: string | undefined;
  label?: string | undefined;
  variant?: "action" | "button";
}) {
  const { t } = useT();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleShare = async () => {
    const shareUrl = url ?? window.location.href;
    const nav = navigator as Navigator & {
      share?: (data: { title?: string; text?: string; url?: string }) => Promise<void>;
    };
    if (typeof nav.share === "function") {
      try {
        await nav.share({ title, ...(text ? { text } : {}), url: shareUrl });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }
    const payload = text ? `${text}\n${shareUrl}` : shareUrl;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(payload);
        setCopied(true);
      } catch {
        // Clipboard access denied in non-secure/restricted environments.
      }
    }
  };

  const Icon = copied ? Check : Share2;
  const textLabel = copied ? t("shareCopied") : (label ?? t("share"));
  const cls = variant === "button" ? "button button--secondary no-print" : "save-button no-print";

  return (
    <button
      type="button"
      className={`${cls}${copied ? " is-copied" : ""}`}
      aria-label={textLabel}
      onClick={() => void handleShare()}
    >
      <Icon size={variant === "button" ? 16 : 18} aria-hidden /> <span aria-live="polite">{textLabel}</span>
    </button>
  );
}

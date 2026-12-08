import "../lib/strings/load-pages.js";
import type { ContentReportReason } from "@elearning/contracts";
import { Flag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { api } from "../lib/api.js";
import { type StringKey, useT } from "../lib/i18n.js";
import { Button } from "./ui.js";

const REASONS: [ContentReportReason, StringKey][] = [
  ["wrong_answer", "reasonWrongAnswer"],
  ["unclear", "reasonUnclear"],
  ["typo", "reasonTypo"],
  ["broken_media", "reasonBrokenMedia"],
  ["other", "reasonOther"],
];

/** "Report a mistake" (H-01): a bottom sheet linked to the exact version on screen. */
export function ReportButton({ versionId }: { versionId: string }) {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="report-link" onClick={() => setOpen(true)}>
        <Flag size={14} aria-hidden /> {t("reportMistake")}
      </button>
      {open ? <ReportSheet versionId={versionId} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function ReportSheet({ versionId, onClose }: { versionId: string; onClose: () => void }) {
  const { t } = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  const [reason, setReason] = useState<ContentReportReason | null>(null);
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal?.();
    return () => d?.close?.();
  }, []);

  const send = async () => {
    if (!reason) return;
    setState("sending");
    try {
      await api.report(versionId, reason, note);
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape is handled natively by <dialog> onCancel.
    <dialog
      ref={dialog}
      className="sheet"
      aria-labelledby={state === "sent" ? "report-sent-title" : "report-title"}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      {state === "sent" ? (
        <div className="sheet__body">
          <p id="report-sent-title" className="sheet__thanks" role="status">
            {t("reportThanks")}
          </p>
          <Button variant="primary" block onClick={onClose}>
            {t("continue")}
          </Button>
        </div>
      ) : (
        <div className="sheet__body">
          <h2 id="report-title" className="sheet__title">
            {t("reportTitle")}
          </h2>
          <div className="choices" role="radiogroup" aria-labelledby="report-title">
            {REASONS.map(([value, key]) => (
              <label key={value} className="choice">
                <input
                  type="radio"
                  name="reason"
                  value={value}
                  checked={reason === value}
                  onChange={() => setReason(value)}
                />
                <span>{t(key)}</span>
              </label>
            ))}
          </div>
          <label className="field">
            <span className="field__label">{t("reportNote")}</span>
            <textarea rows={3} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} />
            <span className="field__hint">{t("reportNoteHint")}</span>
          </label>
          {state === "failed" ? (
            <p className="error" role="alert">
              {t("reportFailed")}
            </p>
          ) : null}
          <div className="sheet__actions">
            <Button onClick={onClose}>{t("cancel")}</Button>
            <Button variant="primary" disabled={!reason || state === "sending"} onClick={send}>
              {t("send")}
            </Button>
          </div>
        </div>
      )}
    </dialog>
  );
}

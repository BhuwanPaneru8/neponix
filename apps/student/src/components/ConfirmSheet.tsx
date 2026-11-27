import { useEffect, useRef } from "react";
import { Button } from "./ui.js";

/** A mobile bottom-sheet confirmation dialog (replaces jarring native browser confirm popups). */
export function ConfirmSheet({
  title,
  text,
  confirm,
  cancel,
  danger,
  onConfirm,
  onCancel,
}: {
  title: string;
  text: string;
  confirm: string;
  cancel: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) {
      if (d.showModal) d.showModal();
      else d.setAttribute("open", "");
    }
    return () => d?.close?.();
  }, []);
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape is handled natively by <dialog> onCancel.
    <dialog
      ref={dialog}
      className="sheet"
      aria-labelledby="confirm-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
    >
      <div className="sheet__body">
        <h2 id="confirm-title" className="sheet__title">
          {title}
        </h2>
        <p className="muted">{text}</p>
        <div className="sheet__actions">
          <Button className={danger ? "button--danger" : undefined} onClick={onConfirm}>
            {confirm}
          </Button>
          <Button variant="primary" onClick={onCancel}>
            {cancel}
          </Button>
        </div>
      </div>
    </dialog>
  );
}

import "../lib/strings/load-pages.js";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { api, HttpError } from "../lib/api.js";
import { useT } from "../lib/i18n.js";
import { Button } from "./ui.js";

/**
 * Permanent account deletion (D-066). The current password is always required, and the learner
 * chooses whether progress saved on this phone goes too (on by default, for shared phones).
 */
export function DeleteAccountSheet({
  onDeleted,
  onCancel,
}: {
  onDeleted: (alsoClearDevice: boolean) => void;
  onCancel: () => void;
}) {
  const { t } = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  const [password, setPassword] = useState("");
  const [alsoDevice, setAlsoDevice] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) {
      if (d.showModal) d.showModal();
      else d.setAttribute("open", "");
    }
    return () => d?.close?.();
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!password || busy) return;
    setBusy(true);
    setError(null);
    try {
      await api.deleteAccount(password);
      onDeleted(alsoDevice);
    } catch (err) {
      const wrong = err instanceof HttpError && (err.status === 400 || err.status === 401);
      setError(t(wrong ? "deleteWrongPassword" : "deleteFailed"));
      setBusy(false);
    }
  };

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape is handled natively by <dialog> onCancel.
    <dialog
      ref={dialog}
      className="sheet"
      aria-labelledby="delete-account-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy) onCancel();
      }}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onCancel();
      }}
    >
      <form className="sheet__body" onSubmit={(e) => void submit(e)}>
        <h2 id="delete-account-title" className="sheet__title">
          {t("deleteAccount")}
        </h2>
        <p className="muted">{t("deleteAccountText")}</p>
        <label className="field">
          <span className="field__label">{t("deleteAccountPassword")}</span>
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <label className="choice">
          <input type="checkbox" checked={alsoDevice} onChange={(e) => setAlsoDevice(e.target.checked)} />
          <span>{t("deleteAlsoDevice")}</span>
        </label>
        {error ? (
          <p className="offline-err" role="alert">
            {error}
          </p>
        ) : null}
        <div className="sheet__actions">
          <Button type="submit" className="button--danger" disabled={busy || !password}>
            {busy ? t("deletingAccount") : t("deleteAccountConfirm")}
          </Button>
          <Button variant="primary" onClick={onCancel} disabled={busy}>
            {t("cancel")}
          </Button>
        </div>
      </form>
    </dialog>
  );
}

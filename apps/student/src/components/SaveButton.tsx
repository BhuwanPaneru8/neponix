import "../lib/strings/load-pages.js";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { useT } from "../lib/i18n.js";
import { isSaved, type SavedEntry, toggleSaved, usePrefs } from "../lib/prefs.js";

/** Save a topic or chapter to come back to (D-080). Works without an account; syncs with one. */
export function SaveButton({
  nodeId,
  kind,
  title,
}: {
  nodeId: string;
  kind: SavedEntry["kind"];
  title: string;
}) {
  const { t } = useT();
  const prefs = usePrefs();
  const saved = isSaved(prefs, nodeId);
  const Icon = saved ? BookmarkCheck : Bookmark;
  return (
    <button
      type="button"
      className={`save-button no-print${saved ? " is-saved" : ""}`}
      aria-pressed={saved}
      aria-label={t(saved ? "savedLabel" : "saveLabel", { title })}
      onClick={() => toggleSaved(nodeId, kind, !saved)}
    >
      <Icon size={18} aria-hidden /> {t(saved ? "bookmarkSaved" : "bookmarkSave")}
    </button>
  );
}

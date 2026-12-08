import "../lib/strings/load-pages.js";
import { chapterPath, topicPath } from "@elearning/contracts/paths";
import { Bookmark } from "lucide-react";
import { Link } from "react-router";
import { useAllOutlines } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { locateNode } from "../lib/outline.js";
import { savedList, usePrefs } from "../lib/prefs.js";

/** The learner's saved topics and chapters, newest first (D-080). */
export function SavedList() {
  const { t, locale } = useT();
  const prefs = usePrefs();
  const { entries } = useAllOutlines();
  const wanted = savedList(prefs);
  // Until every class's syllabus has loaded, a saved item may not be found yet: don't say "none".
  const loading = wanted.length > 0 && (entries.length === 0 || entries.some((e) => !e.outline));
  const items = wanted.flatMap((s) => {
    for (const { outline } of entries) {
      const hit = outline ? locateNode(outline.subjects, s.nodeId) : null;
      if (hit) return [{ ...s, ...hit }];
    }
    return [];
  });
  return (
    <section className="settings-card saved-card" aria-labelledby="saved-title">
      <h2 id="saved-title" className="settings-card__title">
        <Bookmark size={18} aria-hidden /> {t("savedTitle")}
      </h2>
      {items.length === 0 && loading ? (
        <div className="skeleton skeleton--row" aria-busy="true" />
      ) : items.length === 0 ? (
        <p className="muted">{t("savedEmpty")}</p>
      ) : (
        <ul className="offline-list">
          {items.map(({ nodeId, kind, node, subject }) => (
            <li key={nodeId} className="offline-row">
              <Link
                to={kind === "chapter" ? chapterPath(node) : topicPath(node)}
                className="offline-row__link"
              >
                <span className="offline-row__title">{titleOf(node, locale)}</span>
                <span className="offline-row__meta">
                  {t(kind === "chapter" ? "savedChapter" : "savedTopic")} · {titleOf(subject, locale)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

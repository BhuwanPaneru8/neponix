import type { PublishedItem } from "@elearning/contracts";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { useFileSize } from "../lib/file-size.js";
import { type StringKey, useT } from "../lib/i18n.js";
import { useOpenFile } from "../lib/reader.js";

/**
 * One file in a list (D-130): what it is, its title, pages and size. A tap opens it in the reader
 * panel over this page (D-134); the link itself is the file's own page, for new tabs and sharing.
 */
export function FileRow({ item, context }: { item: PublishedItem; context?: string | undefined }) {
  const { t } = useT();
  const size = useFileSize();
  const openFile = useOpenFile();
  const file = item.body.document;
  if (!file) return null;
  const type = t(`docType_${file.type}` as StringKey);
  const title = item.meta.title?.trim() || type;
  return (
    <Link to={`/files/${item.itemId}`} onClick={openFile(item.itemId)} className="list-row file-row">
      <span className={`file-row__icon file-row__icon--${file.type}`} aria-hidden>
        PDF
      </span>
      <span className="list-row__body">
        <span className="list-row__title">{title}</span>
        <span className="list-row__sub">
          {type}
          {context ? ` · ${context}` : ""} ·{" "}
          {t(file.pages === 1 ? "docPages1" : "docPages", { n: file.pages })} · {size(file.bytes)}
        </span>
      </span>
      <ChevronRight size={18} aria-hidden className="list-row__end" />
    </Link>
  );
}

/** A model or past paper, or the solutions to one (D-133); the rest are notes and sheets. */
export function isPaper(item: PublishedItem): boolean {
  const type = item.body.document?.type;
  return (
    type === "model_paper" ||
    type === "past_paper" ||
    (type === "solutions" &&
      /model (paper|question)|past (paper|question)|प्रश्नपत्र/i.test(item.meta.title ?? ""))
  );
}

/** Files in the order students look for them: notes first, then sheets, practice, papers. */
const ORDER = [
  "notes",
  "formula_sheet",
  "worksheet",
  "solutions",
  "model_paper",
  "past_paper",
  "syllabus",
  "other",
];
export function sortFiles<T extends { item: PublishedItem }>(files: T[]): T[] {
  const rank = (f: T) => ORDER.indexOf(f.item.body.document?.type ?? "other");
  return [...files].sort(
    (a, b) =>
      rank(a) - rank(b) ||
      (a.item.meta.title ?? "").localeCompare(b.item.meta.title ?? "", "en", { numeric: true }),
  );
}

/** A titled list of files; nothing when there are none. */
export function FileList({
  files,
  className,
}: {
  files: { item: PublishedItem; context?: string | undefined }[];
  className?: string;
}) {
  if (files.length === 0) return null;
  return (
    <ul className={`list ${className ?? ""}`}>
      {files.map(({ item, context }) => (
        <li key={item.versionId}>
          <FileRow item={item} context={context} />
        </li>
      ))}
    </ul>
  );
}

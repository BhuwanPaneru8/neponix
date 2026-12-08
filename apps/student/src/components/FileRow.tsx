import type { PublishedItem } from "@elearning/contracts";
import { filePath } from "@elearning/contracts/paths";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { useFileSize } from "../lib/file-size.js";
import { type StringKey, useT } from "../lib/i18n.js";
import { useOpenFile } from "../lib/reader.js";

/**
 * One file in a list (D-130): what it is, its title, pages and size. A tap opens it in the reader
 * panel over this page (D-134); the link itself is the file's own page, for new tabs and sharing.
 */
export function FileRow({
  item,
  context,
  shortTitle,
}: {
  item: PublishedItem;
  context?: string | undefined;
  /** Under a subject heading, drop the subject from the title ("Maths: Model Paper 1" → "Model Paper 1"). */
  shortTitle?: boolean | undefined;
}) {
  const { t } = useT();
  const size = useFileSize();
  const openFile = useOpenFile();
  const file = item.body.document;
  if (!file) return null;
  const type = t(`docType_${file.type}` as StringKey);
  const full = item.meta.title?.trim() || type;
  const title = shortTitle ? withoutLeadIn(full) : full;
  return (
    <Link
      to={filePath({ itemId: item.itemId, title: item.meta.title })}
      onClick={openFile(item.itemId)}
      className="list-row file-row"
    >
      <span className={`file-row__icon file-row__icon--${file.type}`} aria-hidden>
        PDF
      </span>
      <span className="list-row__body">
        <span className="list-row__title" title={title === full ? undefined : full}>
          {title}
        </span>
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

/**
 * A title without its lead-in, for lists that already name the subject: "अनिवार्य गणित (Compulsory
 * Mathematics): Model Paper 1" → "Model Paper 1". Titles with no lead-in are kept as they are.
 */
export function withoutLeadIn(title: string): string {
  const i = title.indexOf(": ");
  if (i <= 0) return title;
  const rest = title.slice(i + 2).trim();
  return rest ? rest.charAt(0).toLocaleUpperCase("en") + rest.slice(1) : title;
}

/** A titled list of files; nothing when there are none. */
export function FileList({
  files,
  className,
  shortTitles,
}: {
  files: { item: PublishedItem; context?: string | undefined }[];
  className?: string;
  shortTitles?: boolean;
}) {
  if (files.length === 0) return null;
  return (
    <ul className={`list ${className ?? ""}`}>
      {files.map(({ item, context }) => (
        <li key={item.versionId}>
          <FileRow item={item} context={context} shortTitle={shortTitles} />
        </li>
      ))}
    </ul>
  );
}

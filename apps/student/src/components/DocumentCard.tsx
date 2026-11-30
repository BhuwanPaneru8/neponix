import type { DocumentFile, PublishedItem } from "@elearning/contracts";
import { documentSrc } from "@elearning/contracts/media-urls";
import { Download, ExternalLink, FileText } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { type StringKey, useT } from "../lib/i18n.js";
import { ReportButton } from "./ReportSheet.js";

/**
 * Document files (D-076). Kept apart from the lesson cards so pages in the first download (subject
 * pages) can list files without loading the maths renderer.
 */
/** "1.4 MB" or "320 KB", in the learner's numerals. */
function useFileSize() {
  const { t } = useT();
  return (bytes: number) =>
    bytes >= 1024 * 1024
      ? t("docSizeMb", { n: Math.round((bytes / (1024 * 1024)) * 10) / 10 })
      : t("docSizeKb", { n: Math.max(1, Math.round(bytes / 1024)) });
}

/** A safe file name for "Download": the title, without characters phones reject. */
const fileName = (title: string) =>
  `${
    title
      .replace(/[\\/:*?"<>|]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 120) || "Neponix"
  }.pdf`;

/**
 * A document file (D-076): what it is, how many pages, how big and in which language, before the
 * learner spends data on it. "Open" uses the phone's own PDF viewer; "Download" keeps a copy.
 */
export function DocumentCard({
  item,
  context,
  description,
  onOwnPage = false,
}: {
  item: PublishedItem;
  /** Where it belongs, such as its topic, shown on lists that gather many topics. */
  context?: string;
  /** The rendered description; pages without the maths renderer leave it out. */
  description?: ReactNode;
  /** On the file's own page the title is the page heading, so the card leaves it out (D-083). */
  onOwnPage?: boolean;
}) {
  const { t } = useT();
  const size = useFileSize();
  const file: DocumentFile | undefined = item.body.document;
  if (!file) return null;
  const title = item.meta.title?.trim() || t(`docType_${file.type}` as StringKey);
  const href = documentSrc(file.assetId);
  const sizeText = size(file.bytes);
  return (
    <section className={`doc-card${onOwnPage ? " doc-card--page" : ""}`} aria-label={title}>
      <span className="doc-card__icon" aria-hidden>
        <FileText size={22} />
        <span className="doc-card__ext">PDF</span>
      </span>
      <div className="doc-card__body">
        {onOwnPage ? null : (
          <p className="doc-card__type">
            {t(`docType_${file.type}` as StringKey)}
            {context ? <span className="doc-card__context"> · {context}</span> : null}
          </p>
        )}
        {onOwnPage ? null : (
          <h3 className="doc-card__title">
            {/* Every file has its own page: a link that can be shared and found by search (D-083). */}
            <Link to={`/files/${item.itemId}`}>{title}</Link>
          </h3>
        )}
        <p className="doc-card__meta">
          <span>{t(file.pages === 1 ? "docPages1" : "docPages", { n: file.pages })}</span>
          <span>{sizeText}</span>
          <span>{t(`docLang_${file.language}` as StringKey)}</span>
        </p>
        {description ? <div className="doc-card__desc">{description}</div> : null}
        <div className="doc-card__actions no-print">
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="button button--secondary"
            aria-label={t("docOpenLabel", { title, size: sizeText })}
          >
            <ExternalLink size={16} aria-hidden /> {t("docOpen")}
          </a>
          <a
            href={href}
            download={fileName(title)}
            className="button button--ghost"
            aria-label={t("docDownloadLabel", { title, size: sizeText })}
          >
            <Download size={16} aria-hidden /> {t("docDownload")}
          </a>
          <span className="doc-card__report">
            <ReportButton versionId={item.versionId} />
          </span>
        </div>
      </div>
    </section>
  );
}

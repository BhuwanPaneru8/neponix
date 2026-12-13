import "../lib/strings/load-pages.js";
import { chapterPath, filePath, subjectPath, topicPath } from "@elearning/contracts/paths";
import { useCanonicalAddress, usePageId } from "../lib/address.js";
import "katex/dist/katex.min.css";
import type { PathNode } from "@elearning/contracts";
import { documentPreviewJpeg, documentPreviewSrc, documentSrc } from "@elearning/contracts/media-urls";
import { ArrowRight, BookOpen, Download } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { FileList, saveDataOn, sortFiles } from "../components/FileRow.js";
import { DocumentDescription } from "../components/LearnCards.js";
import { ReportButton } from "../components/ReportSheet.js";
import { ShareButton } from "../components/ShareButton.js";
import { Breadcrumbs, ErrorState, NotFound } from "../components/ui.js";
import { HttpError } from "../lib/api.js";
import { useFilePage } from "../lib/data.js";
import { useFileSize } from "../lib/file-size.js";
import { type StringKey, titleOf, useT } from "../lib/i18n.js";
import { classPath, programInfo, shortName } from "../lib/programs.js";
import { pdfFileName, READ_PARAM, type ReaderState, readerSearch } from "../lib/reader.js";
import { useJsonLd, usePageMeta } from "../lib/title.js";

const placeHref = (n: PathNode) =>
  n.kind === "subject" ? subjectPath(n) : n.kind === "topic" ? topicPath(n) : chapterPath(n);

/**
 * A file's own page (D-083, D-130), `/files/:id`: what it is, where it belongs and the files beside
 * it. One address per file, so it can be shared and found by search. Arriving here opens the PDF in
 * the reader panel (D-134); closing it shows this page, with its first page and a Read button.
 */
export function FilePage() {
  const id = usePageId();
  const { t } = useT();
  const size = useFileSize();
  const query = useFilePage(id);
  const data = query.data;
  useCanonicalAddress(data ? filePath({ itemId: data.item.itemId, title: data.item.meta.title }) : null);
  const location = useLocation();
  const navigate = useNavigate();
  const details = (location.state as ReaderState)?.details === true;

  // Open the reader once on arrival, unless the learner asked for the details.
  const opened = useRef(false);
  // biome-ignore lint/correctness/useExhaustiveDependencies: once per file, when it is known to exist.
  useEffect(() => {
    if (opened.current || !query.data || details) return;
    opened.current = true;
    if (new URLSearchParams(location.search).get(READ_PARAM) !== id)
      navigate({ search: readerSearch(location.search, id), hash: location.hash }, { replace: true });
  }, [query.data, id]);
  const file = data?.item.body.document;
  const typeLabel = file ? t(`docType_${file.type}` as StringKey) : "";
  const title = data ? data.item.meta.title?.trim() || typeLabel : null;
  const place = data?.path.at(-1);
  const info = data ? programInfo(data.program) : null;
  const subject = data?.path[0];
  const subjectName = subject ? shortName(titleOf(subject)) : "";
  const placeText = data
    ? data.path.map((p, i) => (i === 0 ? shortName(titleOf(p)) : titleOf(p))).join(" › ")
    : "";

  usePageMeta({
    title: title && info ? `${title} · ${info.name} ${subjectName} ${typeLabel} PDF` : null,
    description:
      data && file && info
        ? t("metaFile", {
            type: typeLabel,
            place: placeText,
            class: info.name,
            pages: t(file.pages === 1 ? "docPages1" : "docPages", { n: file.pages }),
          })
        : null,
  });
  useJsonLd(
    "file",
    data && file && title && info
      ? {
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: title,
          learningResourceType: typeLabel,
          educationalLevel: info.name,
          inLanguage: file.language === "both" ? ["ne", "en"] : file.language,
          isAccessibleForFree: true,
          url: `${window.location.origin}/files/${data.item.itemId}`,
          ...(data.preview
            ? { thumbnailUrl: `${window.location.origin}${documentPreviewJpeg(file.assetId)}` }
            : {}),
          encoding: { "@type": "MediaObject", encodingFormat: "application/pdf" },
          provider: { "@type": "Organization", name: "Neponix", url: window.location.origin },
        }
      : null,
  );

  if (query.error)
    return query.error instanceof HttpError && query.error.status === 404 ? (
      <NotFound />
    ) : (
      <div className="container">
        <ErrorState onRetry={() => void query.refetch()} />
      </div>
    );
  if (!data || !file || !title || !place || !info)
    return (
      <div className="container page-head route-fallback" aria-busy="true">
        <div className="skeleton skeleton--line" style={{ width: "30%" }} />
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--card" />
      </div>
    );

  const src = documentSrc(file.assetId);
  const related = sortFiles(data.related.map((item) => ({ item })));

  return (
    <div className="container file-page">
      <Breadcrumbs
        items={[
          { label: info.name, to: classPath(data.program.code) },
          ...data.path.map((p, i) => ({
            label: i === 0 ? shortName(titleOf(p)) : titleOf(p),
            to: placeHref(p),
          })),
          { label: title },
        ]}
      />
      <header className="file-head">
        <div className="file-head__text">
          <p className="doc-head__eyebrow">
            {typeLabel} · {info.name} {subjectName}
          </p>
          <h1 className="file-head__title">{title}</h1>
          <p className="page-head__meta">
            <span>{t(file.pages === 1 ? "docPages1" : "docPages", { n: file.pages })}</span>
            <span>{size(file.bytes)}</span>
            <span>{t(`docLang_${file.language}` as StringKey)}</span>
          </p>
        </div>
        <div className="file-head__actions">
          <a href={src} download={pdfFileName(title)} className="button button--secondary">
            <Download size={16} aria-hidden /> {t("docDownload")}
          </a>
          <ShareButton
            title={title}
            url={`${window.location.origin}${filePath({ itemId: data.item.itemId, title: data.item.meta.title })}`}
            variant="button"
          />
          <ReportButton versionId={data.item.versionId} />
        </div>
      </header>

      <div className="file-cover">
        {data.preview && !saveDataOn() ? (
          <Link
            to={{ search: readerSearch(location.search, id) }}
            state={{ reader: true } satisfies ReaderState}
            className="file-cover__page"
            tabIndex={-1}
            aria-hidden
          >
            <img
              src={documentPreviewSrc(file.assetId, 320)}
              srcSet={`${documentPreviewSrc(file.assetId, 320)} 320w, ${documentPreviewSrc(file.assetId, 640)} 640w`}
              sizes="200px"
              width={320}
              height={Math.round((320 * data.preview.height) / data.preview.width)}
              alt=""
              decoding="async"
            />
          </Link>
        ) : null}
        <div className="file-cover__text">
          <p>{t("readerLead")}</p>
          <Link
            to={{ search: readerSearch(location.search, id) }}
            state={{ reader: true } satisfies ReaderState}
            className="button button--primary button--lg"
          >
            <BookOpen size={18} aria-hidden /> {t("readerRead")}
          </Link>
        </div>
      </div>

      <div className="file-page__desc">
        <DocumentDescription item={data.item} readIn="en" />
      </div>

      <div className="file-page__below">
        <section aria-labelledby="file-place">
          <h2 id="file-place" className="h3">
            {t("filePlaceTitle")}
          </h2>
          <Link to={placeHref(place)} className="list-row file-page__place">
            <span className="list-row__body">
              <span className="list-row__title">{t("fileOpenPlace", { place: titleOf(place) })}</span>
              <span className="list-row__sub">
                {info.name} · {placeText}
              </span>
            </span>
            <ArrowRight size={18} aria-hidden className="list-row__end" />
          </Link>
        </section>
        {related.length > 0 ? (
          <section aria-labelledby="file-more">
            <h2 id="file-more" className="h3">
              {t("fileMoreTitle")}
            </h2>
            <FileList files={related} />
          </section>
        ) : null}
      </div>
    </div>
  );
}

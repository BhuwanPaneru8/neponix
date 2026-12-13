import "../lib/strings/load-pages.js";
import { documentPreviewSrc, documentSrc } from "@elearning/contracts/media-urls";
import { filePath } from "@elearning/contracts/paths";
import { Info, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { HttpError } from "../lib/api.js";
import { useFilePage } from "../lib/data.js";
import { useFileSize } from "../lib/file-size.js";
import { type StringKey, titleOf, useT } from "../lib/i18n.js";
import { programInfo, shortName } from "../lib/programs.js";
import { pdfFileName, type ReaderState, readerSearch } from "../lib/reader.js";
import { PdfViewer } from "./PdfViewer.js";

/**
 * The PDF reader (D-134): a panel that slides over the page from the right and fills the screen's
 * height (the whole screen on phones and tablets), so pages are as large as they can be. It is a
 * modal dialog: focus stays inside, Escape or Back closes it, and the page behind keeps its place.
 */
export function ReaderPanel({ itemId }: { itemId: string }) {
  const { t } = useT();
  const navigate = useNavigate();
  const location = useLocation();
  const size = useFileSize();
  const query = useFilePage(itemId);
  const dialog = useRef<HTMLDialogElement>(null);
  const pushed = (location.state as ReaderState)?.reader === true;

  const close = useCallback(() => {
    if (pushed) navigate(-1);
    else
      navigate(
        { pathname: location.pathname, search: readerSearch(location.search, null), hash: location.hash },
        { replace: true },
      );
  }, [pushed, navigate, location.pathname, location.search, location.hash]);

  // Open as a modal (top layer, page behind inert) and stop the page behind from scrolling.
  useEffect(() => {
    const d = dialog.current;
    // Whatever opened the reader gets focus back when it closes (the dialog is gone by then).
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (d && !d.open) {
      if (typeof d.showModal === "function") d.showModal();
      else d.setAttribute("open", "");
    }
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = before;
      if (d?.open) d.close();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  const data = query.data;
  const file = data?.item.body.document;
  const typeLabel = file ? t(`docType_${file.type}` as StringKey) : "";
  const title = data ? data.item.meta.title?.trim() || typeLabel : "";
  const info = data ? programInfo(data.program) : null;
  const subject = data?.path[0];

  const head = (
    <div className="pdf-reader__head">
      {/* Focus starts on Close, and again once the file has loaded and the bar is redrawn. */}
      {/* biome-ignore lint/a11y/noAutofocus: a modal dialog moves focus into itself (WCAG 2.4.3). */}
      <button type="button" className="icon-button" onClick={close} aria-label={t("readerClose")} autoFocus>
        <X size={20} aria-hidden />
      </button>
      <div className="pdf-reader__title">
        <h2 id="reader-title" className="pdf-reader__name">
          {title || t("pdfLoading")}
        </h2>
        {info ? (
          <p className="pdf-reader__sub">
            {typeLabel} · {info.name}
            {subject ? ` ${shortName(titleOf(subject))}` : ""}
          </p>
        ) : null}
      </div>
      {data ? (
        <Link
          to={filePath({ itemId, title: data.item.meta.title })}
          state={{ details: true } satisfies ReaderState}
          className="icon-button"
          aria-label={t("readerDetails")}
          title={t("readerDetails")}
        >
          <Info size={18} aria-hidden />
        </Link>
      ) : null}
    </div>
  );

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: the click only catches the backdrop; Escape closes via onCancel.
    <dialog
      ref={dialog}
      className="pdf-reader"
      aria-labelledby="reader-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        // A click on the dimmed backdrop lands on the dialog itself, outside the panel: close.
        if (e.target === e.currentTarget) close();
      }}
    >
      {data && file ? (
        <PdfViewer
          variant="panel"
          head={head}
          src={documentSrc(file.assetId)}
          poster={documentPreviewSrc(file.assetId, 640)}
          title={title}
          pages={file.pages}
          downloadName={pdfFileName(title)}
          sizeText={size(file.bytes)}
        />
      ) : (
        <section className="pdf pdf--panel">
          <div className="pdf__bar">{head}</div>
          <div className="pdf__failed">
            {query.error ? (
              <p>
                {query.error instanceof HttpError && query.error.status === 404
                  ? t("readerMissing")
                  : t("pdfFailed")}
              </p>
            ) : (
              <p aria-busy="true">{t("pdfLoading")}</p>
            )}
          </div>
        </section>
      )}
    </dialog>
  );
}

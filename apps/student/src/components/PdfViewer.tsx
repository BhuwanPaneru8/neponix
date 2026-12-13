import "../lib/strings/load-pages.js";
import { Download, Maximize, Minimize, Minus, Plus, RotateCcw } from "lucide-react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { useT } from "../lib/i18n.js";

type Status = "loading" | "ready" | "failed";

/** Space above the first page and between pages, matching .pdf__pages-list in site.css. */
const PAGE_TOP = 16;
const PAGE_GAP = 14;

/** Zoom steps relative to "fit to width". */
const ZOOMS = [0.6, 0.75, 0.9, 1, 1.25, 1.5, 1.75, 2, 2.5, 3];
const MIN_ZOOM = 0.6;
const MAX_ZOOM = 3;

/**
 * Reads a PDF inside Neponix (D-130): pages drawn as the reader scrolls near them, sized to the
 * screen and sharp on high-density phones, with page, zoom, full-screen and download controls.
 * pdf.js loads only here, so other pages never pay for it.
 */
export function PdfViewer({
  src,
  title,
  pages: expectedPages,
  downloadName,
  sizeText,
  fallback,
  head,
  poster,
  variant = "inline",
}: {
  src: string;
  /**
   * A small image of page 1 (the file's preview, D-076), shown in its place until pdf.js has drawn
   * it: on a slow connection the reader opens on the page itself, not a blank sheet (D-158).
   */
  poster?: string;
  title: string;
  pages: number;
  downloadName: string;
  /** The file's size, shown on the "Open" button when Data Saver is on. */
  sizeText: string;
  /** Shown if the file cannot be drawn here (old browser, network failure). */
  fallback?: ReactNode;
  /** The reader panel's own heading (close, title), shown at the start of the toolbar (D-134). */
  head?: ReactNode;
  /** "panel" fills the reader panel edge to edge, with larger pages. */
  variant?: "inline" | "panel";
}) {
  const { t } = useT();
  const frame = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [ratio, setRatio] = useState(Math.SQRT2); // height / width of page 1; A4 until known
  const [width, setWidth] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [current, setCurrent] = useState(1);
  const [full, setFull] = useState(false);
  // With Data Saver on, nothing is downloaded until the reader asks (D-086).
  const [wanted, setWanted] = useState(() => !saveDataOn());
  const numPages = doc?.numPages ?? expectedPages;

  // Load the library and the document.
  useEffect(() => {
    if (!wanted) return;
    let cancelled = false;
    let loaded: PDFDocumentProxy | null = null;
    setStatus("loading");
    setDoc(null);
    (async () => {
      try {
        const [pdfjs, worker] = await Promise.all([
          import("pdfjs-dist"),
          import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
        ]);
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
        const task = pdfjs.getDocument({ url: src, disableAutoFetch: false, withCredentials: false });
        loaded = await task.promise;
        if (cancelled) {
          void loaded.loadingTask.destroy();
          return;
        }
        const first = await loaded.getPage(1);
        const v = first.getViewport({ scale: 1 });
        setRatio(v.height / v.width);
        setDoc(loaded);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("failed");
      }
    })();
    return () => {
      cancelled = true;
      if (loaded) void loaded.loadingTask.destroy();
    };
  }, [src, wanted]);

  // Track the available width, so "fit to width" follows rotation and window size.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    // Old browsers without ResizeObserver: measure once.
    if (typeof ResizeObserver === "undefined") {
      setWidth(Math.floor(el.clientWidth || 360));
      return;
    }
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.floor(entry.contentRect.width));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Full screen follows the browser's own state (Escape leaves it).
  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === frame.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFull = useCallback(() => {
    const el = frame.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (el.requestFullscreen) void el.requestFullscreen().catch(() => setFull((v) => !v));
    else setFull((v) => !v);
  }, []);

  const step = (dir: 1 | -1) =>
    setZoom((z) => {
      const i = ZOOMS.findIndex((x) => x >= z - 0.001);
      const next = ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, (i === -1 ? ZOOMS.length - 1 : i) + dir))];
      return next ?? z;
    });

  // Pages as wide as the screen allows: a thin margin on phones, a comfortable column on desktops.
  const panel = variant === "panel";
  const gutter = width < 640 ? (panel ? 6 : 12) : 24;
  const fitWidth = Math.max(240, Math.min(width - gutter * 2, panel ? 1040 : 920));
  const pageWidth = Math.round(fitWidth * zoom);
  const pageHeight = Math.round(pageWidth * ratio);

  // The page in the middle of the viewer is the current page (pages share page 1's size).
  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const middle = el.scrollTop + el.clientHeight / 2 - PAGE_TOP;
    setCurrent(Math.min(numPages, Math.max(1, Math.floor(middle / (pageHeight + PAGE_GAP)) + 1)));
  };

  return (
    <section
      ref={frame}
      className={`pdf${panel ? " pdf--panel" : ""}${full ? " pdf--full" : ""}`}
      aria-label={t("pdfViewerLabel", { title })}
    >
      <div className="pdf__bar">
        {head}
        <span className="pdf__pages" aria-live="polite">
          {status === "ready" ? (
            head ? (
              <>
                <span aria-hidden>
                  {current} / {numPages}
                </span>
                <span className="visually-hidden">{t("pdfPageOf", { n: current, total: numPages })}</span>
              </>
            ) : (
              t("pdfPageOf", { n: current, total: numPages })
            )
          ) : wanted ? (
            head ? null : (
              t("pdfLoading")
            )
          ) : (
            t("pdfPages", { n: numPages })
          )}
        </span>
        <div className="pdf__tools">
          <button
            type="button"
            className="icon-button"
            onClick={() => step(-1)}
            aria-label={t("pdfZoomOut")}
            disabled={zoom <= MIN_ZOOM}
          >
            <Minus size={18} aria-hidden />
          </button>
          <button type="button" className="pdf__zoom" onClick={() => setZoom(1)} aria-label={t("pdfFit")}>
            {zoom === 1 ? <RotateCcw size={14} aria-hidden /> : null}
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            className="icon-button"
            onClick={() => step(1)}
            aria-label={t("pdfZoomIn")}
            disabled={zoom >= MAX_ZOOM}
          >
            <Plus size={18} aria-hidden />
          </button>
          <span className="pdf__sep" aria-hidden />
          <button
            type="button"
            className="icon-button"
            onClick={toggleFull}
            aria-label={full ? t("pdfExitFull") : t("pdfFull")}
          >
            {full ? <Minimize size={18} aria-hidden /> : <Maximize size={18} aria-hidden />}
          </button>
          <a
            href={src}
            download={downloadName}
            className="icon-button"
            aria-label={t("docDownload")}
            title={t("docDownload")}
          >
            <Download size={18} aria-hidden />
          </a>
        </div>
      </div>
      {/* Focusable so keyboard users can scroll the pages with the arrow keys (WCAG 2.1.1). */}
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be reachable by keyboard. */}
      <div ref={scroller} className="pdf__scroll" tabIndex={0} onScroll={onScroll}>
        {!wanted ? (
          <div className="pdf__failed">
            <p>{t("pdfSaveData")}</p>
            <button type="button" className="button button--primary" onClick={() => setWanted(true)}>
              {t("pdfOpenSaveData", { size: sizeText })}
            </button>
            {fallback}
          </div>
        ) : status === "failed" ? (
          <div className="pdf__failed">
            <p>{t("pdfFailed")}</p>
            {fallback}
          </div>
        ) : width > 0 ? (
          <div className="pdf__pages-list" style={{ width: pageWidth }} aria-busy={status !== "ready"}>
            {Array.from({ length: numPages }, (_, i) => (
              <PdfPage
                // biome-ignore lint/suspicious/noArrayIndexKey: pages are fixed and ordered.
                key={i}
                doc={doc}
                index={i + 1}
                width={pageWidth}
                height={pageHeight}
                label={t("pdfPageOf", { n: i + 1, total: numPages })}
                poster={i === 0 ? poster : undefined}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** True when the phone asks sites to save data (Android Chrome's "Lite mode", D-086). */
function saveDataOn(): boolean {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return connection?.saveData === true;
}

/** One page: a placeholder of the right size, drawn when it comes near the screen. */
function PdfPage({
  doc,
  index,
  width,
  height,
  label,
  poster,
}: {
  doc: PDFDocumentProxy | null;
  index: number;
  width: number;
  height: number;
  label: string;
  poster?: string | undefined;
}) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [near, setNear] = useState(index <= 2);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    // Old browsers without IntersectionObserver: draw every page rather than none.
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const nearObserver = new IntersectionObserver(([e]) => e?.isIntersecting && setNear(true), {
      rootMargin: "800px 0px",
    });
    nearObserver.observe(el);
    return () => nearObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!doc || !near || !canvas.current || width === 0) return;
    let cancelled = false;
    let task: { cancel(): void; promise: Promise<void> } | null = null;
    (async () => {
      try {
        const page = await doc.getPage(index);
        if (cancelled || !canvas.current) return;
        const base = page.getViewport({ scale: 1 });
        // Sharp on high-density screens, capped so low-end phones keep their memory.
        const density = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: (width / base.width) * density });
        const c = canvas.current;
        c.width = Math.floor(viewport.width);
        c.height = Math.floor(viewport.height);
        task = page.render({ canvas: c, viewport });
        await task.promise;
      } catch {
        // A cancelled render (zoom changed) or a broken page: the placeholder stays.
      }
    })();
    return () => {
      cancelled = true;
      task?.cancel();
    };
  }, [doc, near, index, width]);

  return (
    <div ref={box} className="pdf__page" style={{ width, height }} role="img" aria-label={label}>
      {poster ? <img className="pdf__poster" src={poster} alt="" decoding="async" /> : null}
      <canvas ref={canvas} style={{ width, height }} />
    </div>
  );
}

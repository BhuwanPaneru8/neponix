import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { createCanvas } from "@napi-rs/canvas";

/**
 * Reads what a PDF shows (D-086): an image of its first page, so students see a file before
 * spending data on it, and the text of its first pages, so search can find it by what it says.
 * pdf.js (Mozilla, Apache-2.0) does both; in Node it draws with @napi-rs/canvas (MIT, prebuilt,
 * no system packages). Only staff upload PDFs, but the files still come from outside: pdf.js 6
 * never evaluates code from a PDF, scripts and forms are not run, fonts are drawn as paths rather
 * than installed, and the work is bounded in pages, pixels, characters and time.
 */

const require = createRequire(import.meta.url);
const PDFJS_DIR = dirname(require.resolve("pdfjs-dist/package.json"));
// pdf.js reads these from disk in Node; the trailing slash is required.
const STANDARD_FONTS = `${join(PDFJS_DIR, "standard_fonts")}/`;
const CMAPS = `${join(PDFJS_DIR, "cmaps")}/`;

export interface PdfReading {
  /** PNG of the first page, `width` × `height` pixels; null when it could not be drawn. */
  firstPage: { png: Buffer; width: number; height: number } | null;
  /** Text of the first pages, single-spaced, at most `maxTextChars` characters. */
  text: string;
}

export interface PdfReadOptions {
  /** The first page is drawn this many pixels wide (portrait pages); height is capped at twice it. */
  width?: number;
  maxTextPages?: number;
  maxTextChars?: number;
  timeoutMs?: number;
}

type PdfJs = typeof import("pdfjs-dist/legacy/build/pdf.mjs");
let pdfjs: Promise<PdfJs> | null = null;
/** Loaded on first use: most API processes never read a PDF. */
const loadPdfJs = () => {
  pdfjs ??= import("pdfjs-dist/legacy/build/pdf.mjs");
  return pdfjs;
};

function withTimeout<T>(work: Promise<T>, ms: number, onTimeout: () => void): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  return Promise.race([
    work,
    new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        onTimeout();
        reject(new Error(`PDF reading took longer than ${ms} ms`));
      }, ms);
    }),
  ]).finally(() => clearTimeout(timer));
}

/**
 * Draws the first page and collects text. Never throws for a bad or strange PDF: the upload has
 * already been checked (`checkDocument`), and a missing preview must not stop a file being added.
 * It returns what it could read, and `firstPage: null` when drawing failed.
 */
export async function readPdf(input: Buffer, options: PdfReadOptions = {}): Promise<PdfReading> {
  const { width = 640, maxTextPages = 3, maxTextChars = 2000, timeoutMs = 20_000 } = options;
  const { getDocument } = await loadPdfJs();
  const task = getDocument({
    // pdf.js may take ownership of the bytes it is given, so it gets a copy.
    data: new Uint8Array(input),
    disableFontFace: true,
    useSystemFonts: false,
    standardFontDataUrl: STANDARD_FONTS,
    cMapUrl: CMAPS,
    cMapPacked: true,
    verbosity: 0,
  });
  const result: PdfReading = { firstPage: null, text: "" };
  const work = (async () => {
    const doc = await task.promise;
    try {
      try {
        const page = await doc.getPage(1);
        const base = page.getViewport({ scale: 1 });
        const scale = Math.min(width / base.width, (width * 2) / base.height);
        const viewport = page.getViewport({ scale });
        const w = Math.max(1, Math.round(viewport.width));
        const h = Math.max(1, Math.round(viewport.height));
        const canvas = createCanvas(w, h);
        await page.render({
          // pdf.js is typed for the browser's canvas; @napi-rs/canvas implements the same API.
          canvas: canvas as unknown as NonNullable<Parameters<typeof page.render>[0]["canvas"]>,
          viewport,
          // Pages without a background would come out transparent; paper is white.
          background: "#ffffff",
        }).promise;
        result.firstPage = { png: canvas.toBuffer("image/png"), width: w, height: h };
        page.cleanup();
      } catch {
        result.firstPage = null;
      }
      const parts: string[] = [];
      let length = 0;
      for (let n = 1; n <= Math.min(doc.numPages, maxTextPages) && length < maxTextChars; n++) {
        try {
          const content = await (await doc.getPage(n)).getTextContent();
          for (const item of content.items) {
            if ("str" in item && item.str.trim()) {
              parts.push(item.str);
              length += item.str.length + 1;
            }
          }
        } catch {
          // A page whose text can't be read is skipped; the rest still helps search.
        }
      }
      result.text = parts.join(" ").replace(/\s+/g, " ").trim().slice(0, maxTextChars);
    } finally {
      await task.destroy();
    }
  })();
  try {
    await withTimeout(work, timeoutMs, () => void task.destroy());
  } catch {
    // Keep whatever was read before the failure or timeout.
  }
  return result;
}

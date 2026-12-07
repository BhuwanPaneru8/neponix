import { DOCUMENT_PREVIEW_WIDTHS, type DocumentPreviewWidth } from "@elearning/contracts";
import sharp from "sharp";
import { type PdfReadOptions, readPdf } from "./pdf-reader.js";
import { preetiToUnicode } from "./preeti.js";

/** What Neponix keeps from reading a PDF (D-086). Stored with the asset; bump `version` to redo all. */
export interface DocumentReading {
  version: number;
  /** Pixel size of the largest preview; null when the first page could not be drawn. */
  preview: { width: number; height: number; widths: DocumentPreviewWidth[] } | null;
  /** Text of the first pages for search, or "" (scans, or fonts that don't map to real letters). */
  text: string;
}

export const READING_VERSION = 2;

/**
 * Text from PDFs typed in old Nepali fonts such as Preeti comes out as scrambled Latin, because
 * those fonts draw Devanagari over Latin letters: "ljifo sf]8" for "विषय कोड". Such text would only
 * match the wrong searches, so it is converted to Unicode when valid or dropped. Real English and
 * Unicode Nepali rarely put ] { } \ ; or | inside a word; scrambled text does it all the time.
 */
export function looksScrambled(text: string): boolean {
  const words = text.split(/\s+/).filter((w) => /[a-z]/i.test(w));
  if (words.length < 8) return false;
  const odd = words.filter((w) => /[a-z][\]{}\\;|@][a-z]?|[\]{}\\|][a-z]/i.test(w)).length;
  return odd / words.length > 0.08;
}

/**
 * Returns searchable text from extracted PDF text (D-086, D-105). Plain English or Unicode Nepali
 * passes through; scrambled Preeti text is converted to Unicode Devanagari if it produces valid
 * Devanagari, or dropped to "" if it still looks like unreadable font noise.
 */
export function extractSearchableText(extracted: string): string {
  // pdf.js can return NUL and other control characters for some glyphs. Postgres rejects "\u0000"
  // in JSON (22P05), which made the whole upload fail (D-128). Tabs and line breaks stay.
  // biome-ignore lint/suspicious/noControlCharactersInRegex: removing control characters is the point
  const raw = extracted.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
  if (!looksScrambled(raw)) return raw;
  const converted = preetiToUnicode(raw);
  const nonSpace = converted.replace(/\s+/g, "");
  if (!nonSpace) return "";
  const devanagariCount = (nonSpace.match(/[\u0900-\u097F]/g) ?? []).length;
  const looksDevanagari = devanagariCount >= 10 || devanagariCount / nonSpace.length >= 0.2;
  if (!looksDevanagari || looksScrambled(converted)) return "";
  return converted.slice(0, 2000);
}

/**
 * Reads an already-checked PDF: WebP previews of its first page at the preview widths and its
 * text. Never throws; what can't be read is left out.
 */
export async function readDocument(
  data: Buffer,
  options: PdfReadOptions = {},
): Promise<{ reading: DocumentReading; previews: Map<DocumentPreviewWidth, Buffer> }> {
  const widest = Math.max(...DOCUMENT_PREVIEW_WIDTHS);
  const { firstPage, text } = await readPdf(data, { width: widest, ...options });
  const previews = new Map<DocumentPreviewWidth, Buffer>();
  let preview: DocumentReading["preview"] = null;
  if (firstPage) {
    try {
      for (const width of DOCUMENT_PREVIEW_WIDTHS) {
        previews.set(
          width,
          await sharp(firstPage.png)
            .resize({ width: Math.min(width, firstPage.width), withoutEnlargement: true })
            // Pages are mostly text: a little lower quality keeps letters sharp and files small.
            .webp({ quality: 70, effort: 4 })
            .toBuffer(),
        );
      }
      preview = { width: firstPage.width, height: firstPage.height, widths: [...DOCUMENT_PREVIEW_WIDTHS] };
    } catch {
      previews.clear();
    }
  }
  return {
    reading: { version: READING_VERSION, preview, text: extractSearchableText(text) },
    previews,
  };
}

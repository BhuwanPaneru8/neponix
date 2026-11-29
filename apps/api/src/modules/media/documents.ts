import { PDFDocument } from "pdf-lib";
import { badRequest } from "../../lib/errors.js";

export interface CheckedDocument {
  pages: number;
}

/** PDFs start with "%PDF-" (allowing a little junk before it, as readers do). */
const PDF_MAGIC = Buffer.from("%PDF-");

/**
 * Checks an uploaded document before it is stored (D-076). The type is read from the bytes, not
 * the request. The file must open as a PDF, must not be password-protected (students could not
 * read it) and must have at least one page. The original bytes are kept unchanged, so what the
 * author uploaded is exactly what students download.
 */
export async function checkDocument(input: Buffer): Promise<CheckedDocument> {
  const start = input.subarray(0, 1024).indexOf(PDF_MAGIC);
  if (start < 0) throw badRequest("unsupported_document", "Upload a PDF file");
  let pdf: PDFDocument;
  try {
    pdf = await PDFDocument.load(input, { updateMetadata: false, throwOnInvalidObject: false });
  } catch (error) {
    if (error instanceof Error && /encrypted/i.test(error.message)) {
      throw badRequest("encrypted_document", "Remove the password from the PDF, then upload it again");
    }
    throw badRequest("invalid_document", "The file is not a readable PDF");
  }
  let pages = 0;
  try {
    // A damaged file may load but have no readable page tree.
    pages = pdf.getPageCount();
  } catch {
    throw badRequest("invalid_document", "The file is not a readable PDF");
  }
  if (pages < 1) throw badRequest("invalid_document", "The PDF has no pages");
  return { pages };
}

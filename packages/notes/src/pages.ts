/**
 * The number of pages in a PDF that Chromium wrote: its `/Type /Page` objects, not the
 * `/Type /Pages` tree nodes. Used to keep a tighter copy of a document only when it saves a page
 * (D-123).
 */
export function countPages(pdf: Uint8Array): number {
  return (
    Buffer.from(pdf)
      .toString("latin1")
      .match(/\/Type\s*\/Page[^s]/g) ?? []
  ).length;
}

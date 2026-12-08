import type { MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router";

/**
 * The PDF reader panel (D-134) opens over the page the learner is on, named in the address as
 * `?read=<item id>`: Back (or Android's back gesture) closes it and leaves them where they were, and
 * the address can be shared. Links still point at the file's own page, `/files/:id`, so a new tab,
 * a copied link and search engines get that page.
 */
export const READ_PARAM = "read";

/** Set on the history entry the reader pushed, so closing it can simply go back. */
export type ReaderState = { reader?: boolean; details?: boolean } | null;

export function readerSearch(search: string, itemId: string | null): string {
  const params = new URLSearchParams(search);
  if (itemId) params.set(READ_PARAM, itemId);
  else params.delete(READ_PARAM);
  const next = params.toString();
  return next ? `?${next}` : "";
}

/** Opens a file in the reader panel on a plain click; modified clicks keep the link's own behaviour. */
export function useOpenFile() {
  const navigate = useNavigate();
  const location = useLocation();
  return (itemId: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(
      { pathname: location.pathname, search: readerSearch(location.search, itemId), hash: location.hash },
      { state: { reader: true } satisfies ReaderState },
    );
  };
}

/** A safe file name for "Download": the title, without characters phones reject. */
export const pdfFileName = (title: string) =>
  `${
    title
      .replace(/[\\/:*?"<>|]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 120) || "Neponix"
  }.pdf`;

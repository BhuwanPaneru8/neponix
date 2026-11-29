import { useEffect } from "react";

/** Sets the browser tab title for a page: "Page · Neponix" (or just "Neponix" on the home page). */
export function useDocumentTitle(title: string | null | undefined) {
  useEffect(() => {
    document.title = title ? `${title} · Neponix` : "Neponix · SEE तयारी";
  }, [title]);
}

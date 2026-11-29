import { useEffect, useState } from "react";

/**
 * Which section is being read, for a pinned section menu (class hub D-072, chapter page D-075).
 * Starts on the first section; does nothing until `ready` (the sections exist in the page).
 */
export function useScrollSpy(ids: readonly string[], ready: boolean): string {
  const [current, setCurrent] = useState(ids[0] ?? "");
  const key = ids.join(",");
  useEffect(() => {
    if (!ready || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible[0]) setCurrent(visible[0].target.id);
      },
      { rootMargin: "-130px 0px -60% 0px" },
    );
    for (const id of key.split(",")) {
      const el = id ? document.getElementById(id) : null;
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ready, key]);
  return current;
}

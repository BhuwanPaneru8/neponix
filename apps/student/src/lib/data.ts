import { useQuery } from "@tanstack/react-query";
import { useSyncExternalStore } from "react";
import { api } from "./api.js";
import { usePrefs } from "./prefs.js";

/** The catalog, and the curriculum the learner uses (their choice, else the first available). */
export function useCurriculum() {
  const prefs = usePrefs();
  const catalog = useQuery({
    queryKey: ["catalog"],
    queryFn: ({ signal }) => api.catalog(signal),
    staleTime: 10 * 60_000,
  });
  const programs = catalog.data?.programs ?? [];
  const program = programs.find((p) => p.curriculumId === prefs.curriculumId) ?? programs[0] ?? null;
  return { catalog, program, curriculumId: program?.curriculumId ?? null };
}

export function useOutline() {
  const { catalog, program, curriculumId } = useCurriculum();
  const outline = useQuery({
    queryKey: ["outline", curriculumId],
    queryFn: ({ signal }) => api.outline(curriculumId as string, signal),
    enabled: curriculumId !== null,
    staleTime: 5 * 60_000,
  });
  return {
    catalog,
    program,
    outline,
    isLoading: catalog.isPending || (curriculumId !== null && outline.isPending),
    retry: () => (catalog.error ? catalog.refetch() : outline.refetch()),
  };
}

export function useNodePage(id: string) {
  return useQuery({
    queryKey: ["node", id],
    queryFn: ({ signal }) => api.node(id, signal),
    staleTime: 5 * 60_000,
    enabled: id !== "",
  });
}

/** Tracks the browser's connection state for the offline banner. */
const subscribeOnline = (cb: () => void) => {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
};
export const useOnline = () =>
  useSyncExternalStore(
    subscribeOnline,
    () => navigator.onLine,
    () => true,
  );

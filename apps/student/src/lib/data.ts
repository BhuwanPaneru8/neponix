import { chapterResources } from "@elearning/contracts/chapter-resources";
import { useMutation, useQueries, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useSyncExternalStore } from "react";
import { api, HttpError } from "./api.js";
import {
  type DownloadedPackMeta,
  getChapterPack,
  getOfflineNodePage,
  getOfflinePracticeSet,
  listDownloadedPacks,
  removeChapterPack,
  saveChapterPack,
} from "./offline-packs.js";
import { usePrefs } from "./prefs.js";

/** Fetches a node page from the API and falls back to saved offline chapter packs on network failure. */
export async function fetchNodePageWithOfflineFallback(id: string, signal?: AbortSignal) {
  try {
    return await api.node(id, signal);
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) throw err;
    const offline = await getOfflineNodePage(id);
    if (offline) return offline;
    throw err;
  }
}

/** A chapter's resources (D-075); offline, they are rebuilt from the downloaded chapter pack. */
export async function fetchChapterWithOfflineFallback(id: string, signal?: AbortSignal) {
  try {
    return await api.chapter(id, signal);
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) throw err;
    const pack = await getChapterPack(id);
    if (pack) return chapterResources(pack);
    throw err;
  }
}

export function useChapter(id: string) {
  return useQuery({
    queryKey: ["chapter", id],
    queryFn: ({ signal }) => fetchChapterWithOfflineFallback(id, signal),
    staleTime: 5 * 60_000,
    // A missing chapter will not appear on retry; show "not found" at once.
    retry: (count, err) => !(err instanceof HttpError && err.status === 404) && count < 2,
    enabled: id !== "",
  });
}

/** Every file under a subject, grouped by chapter, for its "PDF notes & papers" tab (D-130). */
export function useNodeFiles(id: string, enabled = true) {
  return useQuery({
    queryKey: ["node-files", id],
    queryFn: ({ signal }) => api.nodeFiles(id, signal),
    staleTime: 5 * 60_000,
    enabled: enabled && id !== "",
  });
}

/** One file's own page (D-083). */
export function useFilePage(id: string) {
  return useQuery({
    queryKey: ["file", id],
    queryFn: ({ signal }) => api.file(id, signal),
    staleTime: 5 * 60_000,
    retry: (count, err) => !(err instanceof HttpError && err.status === 404) && count < 2,
    enabled: id !== "",
  });
}

/** Files matching a search (D-085). Needs a connection, as opening a file does. */
export function useFileSearch(query: string) {
  return useQuery({
    queryKey: ["file-search", query],
    queryFn: ({ signal }) => api.searchFiles(query, signal),
    staleTime: 5 * 60_000,
    retry: 1,
    enabled: query !== "",
  });
}

/** Fetches a practice set from the API and falls back to saved offline chapter packs when offline. */
export async function fetchPracticeSetWithOfflineFallback(nodeId: string, signal?: AbortSignal) {
  try {
    return await api.practiceSet(nodeId, signal);
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) throw err;
    const offline = await getOfflinePracticeSet(nodeId);
    if (offline) return offline;
    throw err;
  }
}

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

/** The learner's own class outline; `enabled: false` skips the download (visitors on Home). */
export function useOutline(enabled = true) {
  const { catalog, program, curriculumId } = useCurriculum();
  const outline = useQuery({
    queryKey: ["outline", curriculumId],
    queryFn: ({ signal }) => api.outline(curriculumId as string, signal),
    enabled: enabled && curriculumId !== null,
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

/** The outline of one curriculum, whichever program it belongs to (public links, D-067). */
export function useOutlineOf(curriculumId: string | null) {
  return useQuery({
    queryKey: ["outline", curriculumId],
    queryFn: ({ signal }) => api.outline(curriculumId as string, signal),
    enabled: curriculumId !== null,
    staleTime: 5 * 60_000,
  });
}

/** Every program with its outline, for site-wide search and the class picker (D-067). */
/** Every class's subjects with their counts (D-154): a few KB, where all outlines are 100+ KB. */
export function useCatalogSubjects() {
  return useQuery({
    queryKey: ["catalog-subjects"],
    queryFn: ({ signal }) => api.catalogSubjects(signal),
    staleTime: 10 * 60_000,
  });
}

/** The classes on offer (shared with the header and every class list). */
export function useCatalog() {
  return useQuery({
    queryKey: ["catalog"],
    queryFn: ({ signal }) => api.catalog(signal),
    staleTime: 10 * 60_000,
  });
}

export function useAllOutlines() {
  const catalog = useCatalog();
  const programs = catalog.data?.programs ?? [];
  const outlines = useQueries({
    queries: programs.map((p) => ({
      queryKey: ["outline", p.curriculumId],
      queryFn: ({ signal }: { signal: AbortSignal }) => api.outline(p.curriculumId, signal),
      staleTime: 5 * 60_000,
    })),
  });
  return {
    catalog,
    entries: programs.map((program, i) => ({ program, outline: outlines[i]?.data })),
    isLoading: catalog.isPending || outlines.some((o) => o.isPending),
    error: catalog.error ?? outlines.find((o) => o.error)?.error ?? null,
  };
}

export function useNodePage(id: string) {
  return useQuery({
    queryKey: ["node", id],
    queryFn: ({ signal }) => fetchNodePageWithOfflineFallback(id, signal),
    staleTime: 5 * 60_000,
    enabled: id !== "",
  });
}

/** Manages downloaded offline chapter packs stored in IndexedDB (L-07, M5). */
export function useOfflinePacks() {
  const queryClient = useQueryClient();
  const list = useQuery({
    queryKey: ["offline-packs"],
    queryFn: () => listDownloadedPacks(),
    staleTime: Number.POSITIVE_INFINITY,
  });
  const packs = list.data ?? [];
  const byChapterId = useMemo(
    () => new Map<string, DownloadedPackMeta>(packs.map((p) => [p.chapterId, p])),
    [packs],
  );

  const downloadMutation = useMutation({
    mutationFn: async (chapterId: string) => {
      const pack = await api.chapterPack(chapterId);
      return saveChapterPack(pack);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["offline-packs"] });
    },
  });

  const removeMutation = useMutation({
    mutationFn: (chapterId: string) => removeChapterPack(chapterId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["offline-packs"] });
    },
  });

  const clearAllPacks = async () => {
    const existing = await listDownloadedPacks();
    await Promise.all(existing.map((p) => removeChapterPack(p.chapterId)));
    await queryClient.invalidateQueries({ queryKey: ["offline-packs"] });
  };

  return {
    packs,
    byChapterId,
    downloadPack: (chapterId: string) => downloadMutation.mutateAsync(chapterId),
    removePack: (chapterId: string) => removeMutation.mutateAsync(chapterId),
    clearAllPacks,
  };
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

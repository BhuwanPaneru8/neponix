import type { ChapterPack, NodePage, PracticeSet } from "@elearning/contracts";

export interface DownloadedPackMeta {
  chapterId: string;
  titleNe: string;
  titleEn: string;
  downloadedAt: string;
  itemCount: number;
  nodeCount: number;
  sizeKb: number;
}

interface StoredPackRecord {
  meta: DownloadedPackMeta;
  pack: ChapterPack;
}

export interface OfflinePackStore {
  saveChapterPack(pack: ChapterPack): Promise<DownloadedPackMeta>;
  getChapterPack(chapterId: string): Promise<ChapterPack | null>;
  listDownloadedPacks(): Promise<DownloadedPackMeta[]>;
  removeChapterPack(chapterId: string): Promise<void>;
  getOfflineNodePage(nodeId: string): Promise<NodePage | null>;
  getOfflinePracticeSet(nodeId: string): Promise<PracticeSet | null>;
}

interface PackBackend {
  put(record: StoredPackRecord): Promise<void>;
  get(chapterId: string): Promise<StoredPackRecord | null>;
  getAll(): Promise<StoredPackRecord[]>;
  delete(chapterId: string): Promise<void>;
}

const DB_NAME = "elearning-packs-v1";
const STORE_NAME = "packs";
const IMAGES_CACHE = "images-v1";

/** Estimates serialized UTF-8 byte footprint of an offline chapter pack in kibibytes. */
export function estimatePackSizeKb(pack: ChapterPack): number {
  const json = JSON.stringify(pack);
  const bytes = new TextEncoder().encode(json).byteLength;
  return Math.max(1, Math.ceil(bytes / 1024));
}

function createMemoryBackend(): PackBackend {
  const map = new Map<string, StoredPackRecord>();
  return {
    async put(record) {
      map.set(record.meta.chapterId, record);
    },
    async get(chapterId) {
      return map.get(chapterId) ?? null;
    },
    async getAll() {
      return Array.from(map.values());
    },
    async delete(chapterId) {
      map.delete(chapterId);
    },
  };
}

function openPackDb(idb: IDBFactory): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = idb.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "meta.chapterId" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Failed to open IndexedDB"));
  });
}

function txRequest<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("IndexedDB request failed"));
  });
}

function createIndexedDbBackend(idb: IDBFactory): PackBackend {
  return {
    async put(record) {
      const db = await openPackDb(idb);
      try {
        const tx = db.transaction(STORE_NAME, "readwrite");
        await txRequest(tx.objectStore(STORE_NAME).put(record));
      } finally {
        db.close();
      }
    },
    async get(chapterId) {
      const db = await openPackDb(idb);
      try {
        const tx = db.transaction(STORE_NAME, "readonly");
        const result = (await txRequest(tx.objectStore(STORE_NAME).get(chapterId))) as
          | StoredPackRecord
          | undefined;
        return result ?? null;
      } finally {
        db.close();
      }
    },
    async getAll() {
      const db = await openPackDb(idb);
      try {
        const tx = db.transaction(STORE_NAME, "readonly");
        return (await txRequest(tx.objectStore(STORE_NAME).getAll())) as StoredPackRecord[];
      } finally {
        db.close();
      }
    },
    async delete(chapterId) {
      const db = await openPackDb(idb);
      try {
        const tx = db.transaction(STORE_NAME, "readwrite");
        await txRequest(tx.objectStore(STORE_NAME).delete(chapterId));
      } finally {
        db.close();
      }
    },
  };
}

async function warmPackImages(urls: readonly string[]): Promise<void> {
  if (urls.length === 0 || !("caches" in globalThis)) return;
  try {
    const cache = await globalThis.caches.open(IMAGES_CACHE);
    await Promise.allSettled(
      urls.map(async (url) => {
        if (await cache.match(url)) return;
        const response = await fetch(url);
        if (response.ok) await cache.put(url, response);
      }),
    );
  } catch {
    // Cache Storage may be unavailable or over quota; keep the saved pack usable.
  }
}

/**
 * Asks the service worker to fetch the rest of the app (every screen, the PDF reader, maths fonts)
 * so a saved chapter opens offline (D-156). A first visit only caches what it loaded; the full app
 * comes down here, when the learner has chosen to save something. Resolves when done, or after
 * `timeoutMs` (the chapter itself is already saved, so a slow network never blocks the learner).
 */
export async function warmAppForOffline(timeoutMs = 60_000): Promise<boolean> {
  const sw = globalThis.navigator?.serviceWorker;
  if (!sw || typeof MessageChannel === "undefined") return false;
  try {
    const registration = await Promise.race([
      sw.ready,
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 3_000)),
    ]);
    const worker = registration?.active;
    if (!worker) return false;
    return await new Promise<boolean>((resolve) => {
      const channel = new MessageChannel();
      const timer = setTimeout(() => resolve(false), timeoutMs);
      channel.port1.onmessage = (event) => {
        clearTimeout(timer);
        resolve(Boolean(event.data?.ok));
      };
      worker.postMessage({ type: "warm-offline" }, [channel.port2]);
    });
  } catch {
    return false;
  }
}

/**
 * Creates a chapter pack store backed by IndexedDB in the browser or an in-memory fallback when
 * IndexedDB is absent (unit tests or restricted private-browsing modes).
 */
export function createOfflinePackStore(customBackend?: PackBackend): OfflinePackStore {
  const memoryFallback = createMemoryBackend();
  const resolveBackend = (): PackBackend => {
    if (customBackend) return customBackend;
    if ("indexedDB" in globalThis && globalThis.indexedDB) {
      return createIndexedDbBackend(globalThis.indexedDB);
    }
    return memoryFallback;
  };

  return {
    async saveChapterPack(pack) {
      const meta: DownloadedPackMeta = {
        chapterId: pack.chapterId,
        titleNe: pack.chapter.titleNe,
        titleEn: pack.chapter.titleEn,
        downloadedAt: new Date().toISOString(),
        itemCount: pack.itemCount,
        nodeCount: pack.nodes.length,
        sizeKb: estimatePackSizeKb(pack),
      };
      await resolveBackend().put({ meta, pack });
      await Promise.all([warmPackImages(pack.mediaUrls), warmAppForOffline()]);
      return meta;
    },

    async getChapterPack(chapterId) {
      const record = await resolveBackend().get(chapterId);
      return record?.pack ?? null;
    },

    async listDownloadedPacks() {
      const records = await resolveBackend().getAll();
      return records.map((r) => r.meta).sort((a, b) => b.downloadedAt.localeCompare(a.downloadedAt));
    },

    async removeChapterPack(chapterId) {
      await resolveBackend().delete(chapterId);
    },

    async getOfflineNodePage(nodeId) {
      const records = await resolveBackend().getAll();
      for (const { pack } of records) {
        const found = pack.nodes.find((n) => n.node.id === nodeId);
        if (found) return found;
      }
      return null;
    },

    async getOfflinePracticeSet(nodeId) {
      const records = await resolveBackend().getAll();
      for (const { pack } of records) {
        const set = pack.practiceSets.find((s) => s.nodeId === nodeId);
        if (set) return { questions: set.questions };
        const page = pack.nodes.find((n) => n.node.id === nodeId);
        if (page) {
          // If querying a chapter/parent node stored in this pack, gather all questions beneath it.
          const subtreeIds = new Set<string>([nodeId]);
          let grew = true;
          while (grew) {
            grew = false;
            for (const p of pack.nodes) {
              if (!subtreeIds.has(p.node.id) && p.path.some((ancestor) => subtreeIds.has(ancestor.id))) {
                subtreeIds.add(p.node.id);
                grew = true;
              }
            }
          }
          const combined = pack.practiceSets
            .filter((s) => subtreeIds.has(s.nodeId))
            .flatMap((s) => s.questions);
          return { questions: combined };
        }
      }
      return null;
    },
  };
}

const defaultStore = createOfflinePackStore();

export const saveChapterPack = (pack: ChapterPack) => defaultStore.saveChapterPack(pack);
export const getChapterPack = (chapterId: string) => defaultStore.getChapterPack(chapterId);
export const listDownloadedPacks = () => defaultStore.listDownloadedPacks();
export const removeChapterPack = (chapterId: string) => defaultStore.removeChapterPack(chapterId);
export const getOfflineNodePage = (nodeId: string) => defaultStore.getOfflineNodePage(nodeId);
export const getOfflinePracticeSet = (nodeId: string) => defaultStore.getOfflinePracticeSet(nodeId);

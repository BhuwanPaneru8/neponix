import type { ChapterPack } from "@elearning/contracts";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HttpError } from "./api.js";
import { fetchNodePageWithOfflineFallback, fetchPracticeSetWithOfflineFallback } from "./data.js";
import {
  createOfflinePackStore,
  estimatePackSizeKb,
  removeChapterPack,
  saveChapterPack,
  warmAppForOffline,
} from "./offline-packs.js";

const CHAPTER_ID = "11111111-1111-4111-8111-111111111111";
const TOPIC_ID = "22222222-2222-4222-8222-222222222222";
const CURR_ID = "33333333-3333-4333-8333-333333333333";
const ITEM_ID = "44444444-4444-4444-8444-444444444444";
const VER_ID = "55555555-5555-4555-8555-555555555555";

function samplePack(): ChapterPack {
  return {
    packVersion: 1,
    chapterId: CHAPTER_ID,
    generatedAt: "2026-01-01T00:00:00.000Z",
    chapter: { id: CHAPTER_ID, kind: "chapter", code: "C1", titleNe: "अध्याय १", titleEn: "Sets" },
    nodes: [
      {
        node: {
          id: CHAPTER_ID,
          kind: "chapter",
          code: "C1",
          titleNe: "अध्याय १",
          titleEn: "Sets",
          curriculumId: CURR_ID,
          counts: { lessons: 0, notes: 0, examples: 0, practice: 1, resources: 0 },
        },
        path: [],
        children: [
          {
            id: TOPIC_ID,
            kind: "topic",
            code: "T1",
            titleNe: "समुच्चय",
            titleEn: "Venn Diagrams",
            counts: { lessons: 1, notes: 0, examples: 0, practice: 1, resources: 0 },
          },
        ],
        items: [],
      },
      {
        node: {
          id: TOPIC_ID,
          kind: "topic",
          code: "T1",
          titleNe: "समुच्चय",
          titleEn: "Venn Diagrams",
          curriculumId: CURR_ID,
          counts: { lessons: 1, notes: 0, examples: 0, practice: 1, resources: 0 },
        },
        path: [{ id: CHAPTER_ID, kind: "chapter", code: "C1", titleNe: "अध्याय १", titleEn: "Sets" }],
        children: [],
        items: [],
      },
    ],
    practiceSets: [
      {
        nodeId: TOPIC_ID,
        questions: [
          {
            itemId: ITEM_ID,
            versionId: VER_ID,
            questionType: "mcq",
            body: { en: [{ type: "paragraph", inlines: [{ t: "text", v: "Which set is empty?" }] }] },
            meta: {},
            nodeId: TOPIC_ID,
          },
        ],
      },
    ],
    mediaUrls: [],
    itemCount: 0,
  };
}

describe("offline-packs", () => {
  afterEach(async () => {
    vi.unstubAllGlobals();
    await removeChapterPack(CHAPTER_ID);
  });

  it("estimates pack size in KiB", () => {
    expect(estimatePackSizeKb(samplePack())).toBeGreaterThanOrEqual(1);
  });

  it("saves, lists, reads offline nodes/practice, and deletes chapter packs", async () => {
    const store = createOfflinePackStore();
    const meta = await store.saveChapterPack(samplePack());
    expect(meta.chapterId).toBe(CHAPTER_ID);
    expect(meta.nodeCount).toBe(2);

    const listed = await store.listDownloadedPacks();
    expect(listed).toHaveLength(1);
    expect(listed[0]?.titleEn).toBe("Sets");

    const loadedPack = await store.getChapterPack(CHAPTER_ID);
    expect(loadedPack?.chapter.titleEn).toBe("Sets");

    const offlineTopic = await store.getOfflineNodePage(TOPIC_ID);
    expect(offlineTopic?.node.titleEn).toBe("Venn Diagrams");

    const topicPractice = await store.getOfflinePracticeSet(TOPIC_ID);
    expect(topicPractice?.questions).toHaveLength(1);

    const chapterPractice = await store.getOfflinePracticeSet(CHAPTER_ID);
    expect(chapterPractice?.questions).toHaveLength(1);

    await store.removeChapterPack(CHAPTER_ID);
    expect(await store.listDownloadedPacks()).toEqual([]);
    expect(await store.getOfflineNodePage(TOPIC_ID)).toBeNull();
  });

  it("falls back to downloaded packs when offline, while rethrowing 404 responses", async () => {
    await saveChapterPack(samplePack());
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));

    const page = await fetchNodePageWithOfflineFallback(TOPIC_ID);
    expect(page.node.titleEn).toBe("Venn Diagrams");

    const set = await fetchPracticeSetWithOfflineFallback(TOPIC_ID);
    expect(set.questions).toHaveLength(1);

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(JSON.stringify({ message: "Not found" }), { status: 404 })),
    );
    await expect(fetchNodePageWithOfflineFallback(TOPIC_ID)).rejects.toBeInstanceOf(HttpError);
  });
});

describe("warmAppForOffline (D-156)", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("asks the active service worker for the full app and waits for its answer", async () => {
    const posted: unknown[] = [];
    const worker = {
      postMessage: (data: unknown, ports: MessagePort[]) => {
        posted.push(data);
        ports[0]?.postMessage({ ok: true });
      },
    };
    vi.stubGlobal("navigator", { serviceWorker: { ready: Promise.resolve({ active: worker }) } });
    await expect(warmAppForOffline(1_000)).resolves.toBe(true);
    expect(posted).toEqual([{ type: "warm-offline" }]);
  });

  it("gives up quietly without a service worker or an answer", async () => {
    vi.stubGlobal("navigator", {});
    await expect(warmAppForOffline(50)).resolves.toBe(false);
    vi.stubGlobal("navigator", {
      serviceWorker: { ready: Promise.resolve({ active: { postMessage: () => {} } }) },
    });
    await expect(warmAppForOffline(50)).resolves.toBe(false);
  });
});

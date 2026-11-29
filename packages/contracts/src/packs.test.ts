import { describe, expect, it } from "vitest";
import { ChapterPack, extractPackMediaUrls } from "./packs.js";

const UUID1 = "11111111-1111-4111-8111-111111111111";
const UUID2 = "22222222-2222-4222-8222-222222222222";
const ASSET_A = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const ASSET_B = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
const ASSET_C = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";
const ITEM1 = "33333333-3333-4333-8333-333333333333";
const VER1 = "44444444-4444-4444-8444-444444444444";
const CURR1 = "55555555-5555-4555-8555-555555555555";

describe("ChapterPack & extractPackMediaUrls", () => {
  it("extracts deduplicated sorted 480px rendition URLs from top-level and nested blocks", () => {
    const nodes: ChapterPack["nodes"] = [
      {
        node: {
          id: UUID2,
          kind: "topic",
          code: "T1",
          titleNe: "शीर्षक",
          titleEn: "Topic",
          curriculumId: CURR1,
          counts: { lessons: 1, notes: 0, examples: 0, practice: 1, resources: 0 },
        },
        path: [],
        children: [],
        items: [
          {
            itemId: ITEM1,
            versionId: VER1,
            kind: "lesson",
            questionType: null,
            role: "lesson",
            body: {
              en: [
                { type: "image", assetId: ASSET_B, alt: "Diagram B" },
                {
                  type: "callout",
                  variant: "tip",
                  blocks: [{ type: "image", assetId: ASSET_A, alt: "Nested A" }],
                },
              ],
              ne: [
                {
                  type: "workedStep",
                  n: 1,
                  blocks: [{ type: "image", assetId: ASSET_B, alt: "Duplicate B" }],
                },
              ],
            },
            meta: {},
            answer: null,
            publishedAt: "2026-01-01T00:00:00.000Z",
          },
        ],
      },
    ];

    const practiceSets: ChapterPack["practiceSets"] = [
      {
        nodeId: UUID2,
        questions: [
          {
            itemId: ITEM1,
            versionId: VER1,
            questionType: "mcq",
            body: { en: [{ type: "image", assetId: ASSET_C, alt: "Question diagram C" }] },
            meta: {},
            nodeId: UUID2,
          },
        ],
      },
    ];

    const urls = extractPackMediaUrls(nodes, practiceSets);
    expect(urls).toEqual([
      `/v1/media/images/${ASSET_A}/480.webp`,
      `/v1/media/images/${ASSET_B}/480.webp`,
      `/v1/media/images/${ASSET_C}/480.webp`,
    ]);

    const parsed = ChapterPack.parse({
      packVersion: 1,
      chapterId: UUID1,
      generatedAt: "2026-01-01T00:00:00.000Z",
      chapter: { id: UUID1, kind: "chapter", code: "C1", titleNe: "अध्याय", titleEn: "Chapter" },
      nodes,
      practiceSets,
      mediaUrls: urls,
      itemCount: 1,
    });
    expect(parsed.chapterId).toBe(UUID1);
    expect(parsed.mediaUrls).toHaveLength(3);
  });

  it("returns empty array when no media blocks exist", () => {
    expect(extractPackMediaUrls([], [])).toEqual([]);
  });
});

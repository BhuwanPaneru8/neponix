import { describe, expect, it } from "vitest";
import { chapterResources } from "./chapter-resources.js";
import type { NodePage, PublishedItem } from "./learn.js";
import { type ChapterPack, ChapterResources } from "./packs.js";

const CURR = "55555555-5555-4555-8555-555555555555";
const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const zero = { lessons: 0, notes: 0, examples: 0, practice: 0, resources: 0 };
const para = (v: string) => [{ type: "paragraph" as const, inlines: [{ t: "text" as const, v }] }];

const item = (n: number, role: PublishedItem["role"]): PublishedItem => ({
  itemId: id(100 + n),
  versionId: id(200 + n),
  kind: role === "lesson" ? "lesson" : role === "note" ? "note" : "question",
  questionType: role === "example" ? "numeric" : null,
  role,
  body: { en: para(`${role} ${n}`) },
  meta: {},
  answer: role === "example" ? { type: "numeric", value: 4, tolerance: 0 } : null,
  publishedAt: "2026-01-01T00:00:00.000Z",
});

const page = (
  n: number,
  kind: "chapter" | "topic",
  items: PublishedItem[],
  children: number[] = [],
): NodePage => ({
  node: {
    id: id(n),
    kind,
    code: `n${n}`,
    titleNe: `ने ${n}`,
    titleEn: `En ${n}`,
    curriculumId: CURR,
    counts: zero,
  },
  path: [{ id: id(9), kind: "subject", code: "maths", titleNe: "गणित", titleEn: "Maths" }],
  children: children.map((c) => ({
    id: id(c),
    kind: "topic",
    code: `n${c}`,
    titleNe: "",
    titleEn: "",
    counts: zero,
  })),
  items,
});

const pack = (nodes: NodePage[], questions: { pastPaperRef?: string }[] = []): ChapterPack => ({
  packVersion: 1,
  chapterId: id(1),
  generatedAt: "2026-01-01T00:00:00.000Z",
  chapter: { id: id(1), kind: "chapter", code: "n1", titleNe: "", titleEn: "" },
  nodes,
  practiceSets: [
    {
      nodeId: id(2),
      questions: questions.map((meta, i) => ({
        itemId: id(300 + i),
        versionId: id(400 + i),
        questionType: "numeric",
        body: { en: para("2 + 2?") },
        meta,
        nodeId: id(2),
      })),
    },
  ],
  mediaUrls: [],
  itemCount: 0,
});

describe("chapterResources (D-075)", () => {
  it("gathers notes and examples in syllabus order with their topic, and leaves lessons out", () => {
    const result = chapterResources(
      pack(
        [
          page(1, "chapter", [item(1, "note")], [2, 3]),
          page(2, "topic", [item(2, "lesson"), item(3, "example"), item(4, "note")]),
          page(3, "topic", [item(5, "note"), item(6, "example")]),
        ],
        [{ pastPaperRef: "SEE 2079 Q3" }, {}, { pastPaperRef: "  " }],
      ),
    );
    expect(ChapterResources.parse(result)).toEqual(result);
    expect(result.chapter.id).toBe(id(1));
    expect(result.path.map((p) => p.code)).toEqual(["maths"]);
    expect(result.topics.map((t) => t.id)).toEqual([id(2), id(3)]);
    expect(result.notes.map((e) => [e.node.id, e.item.itemId])).toEqual([
      [id(1), id(101)],
      [id(2), id(104)],
      [id(3), id(105)],
    ]);
    expect(result.examples.map((e) => e.item.itemId)).toEqual([id(103), id(106)]);
    // A blank past-paper reference does not count as asked in an exam.
    expect(result.practice).toEqual({ total: 3, pastPaper: 1 });
    // Topic entries carry no curriculum or counts, only what the page shows.
    expect(Object.keys(result.notes[0]?.node ?? {}).sort()).toEqual([
      "code",
      "id",
      "kind",
      "titleEn",
      "titleNe",
    ]);
  });

  it("treats a chapter without topics as its own single topic", () => {
    const result = chapterResources(pack([page(1, "chapter", [item(1, "note")])]));
    expect(result.topics.map((t) => t.id)).toEqual([id(1)]);
    expect(result.practice).toEqual({ total: 0, pastPaper: 0 });
  });

  it("refuses a pack that does not contain its own chapter", () => {
    expect(() => chapterResources(pack([page(2, "topic", [])]))).toThrow();
  });
});

import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { AppError } from "../src/lib/errors.js";
import {
  OG_HEIGHT,
  OG_WIDTH,
  type OgLearn,
  ogImagePath,
  parseChallengeBeat,
  parseNodeList,
  renderOgPng,
  renderOgSvg,
  resolveOgCard,
  wrapLines,
} from "../src/modules/seo/og-image.js";

const progId = "11111111-1111-4111-8111-111111111111";
const curId = "22222222-2222-4222-8222-222222222222";
const subId = "33333333-3333-4333-8333-333333333333";
const chId = "44444444-4444-4444-8444-444444444444";
const topicId = "55555555-5555-4555-8555-555555555555";
const counts = { lessons: 1, notes: 2, examples: 1, practice: 12, resources: 1 };

const programObj = {
  id: progId,
  code: "see-grade-10",
  nameNe: "कक्षा १० (SEE)",
  nameEn: "SEE Grade 10",
  curriculumId: curId,
  versionLabel: "CDC 2081",
};

const subjectNode = {
  id: subId,
  curriculumId: curId,
  parentId: null,
  kind: "subject" as const,
  code: "compulsory-mathematics",
  titleNe: "अनिवार्य गणित",
  titleEn: "Compulsory Mathematics",
  position: 0,
  status: "published" as const,
};

const chapterNode = {
  id: chId,
  curriculumId: curId,
  parentId: subId,
  kind: "chapter" as const,
  code: "sets",
  titleNe: "समूह र भेन चित्र",
  titleEn: "Sets & Venn Diagrams",
  position: 0,
  status: "published" as const,
};

const topicNode = {
  id: topicId,
  curriculumId: curId,
  parentId: chId,
  kind: "topic" as const,
  code: "venn",
  titleNe: "भेन चित्र",
  titleEn: "Venn Diagrams",
  position: 0,
  status: "published" as const,
};

const mockLearn: OgLearn = {
  catalog: async () => ({ programs: [programObj] }),
  outline: async () => ({
    program: programObj,
    subjects: [
      {
        ...subjectNode,
        counts,
        children: [{ ...chapterNode, counts, children: [{ ...topicNode, counts, children: [] }] }],
      },
    ],
  }),
  nodePage: async (id: string) => {
    if (id === subId) {
      return {
        node: { ...subjectNode, counts },
        path: [],
        children: [{ ...chapterNode, counts }],
        items: [],
      };
    }
    if (id === chId) {
      return {
        node: { ...chapterNode, counts },
        path: [
          {
            id: subId,
            kind: "subject",
            code: subjectNode.code,
            titleNe: subjectNode.titleNe,
            titleEn: subjectNode.titleEn,
          },
        ],
        children: [{ ...topicNode, counts }],
        items: [],
      };
    }
    if (id === topicId) {
      return {
        node: { ...topicNode, counts },
        path: [
          {
            id: subId,
            kind: "subject",
            code: subjectNode.code,
            titleNe: subjectNode.titleNe,
            titleEn: subjectNode.titleEn,
          },
          {
            id: chId,
            kind: "chapter",
            code: chapterNode.code,
            titleNe: chapterNode.titleNe,
            titleEn: chapterNode.titleEn,
          },
        ],
        children: [],
        items: [],
      };
    }
    throw new AppError(404, "not_found", "Not found");
  },
  chapterResources: async (id: string) => {
    if (id !== chId) throw new AppError(404, "not_found", "Not found");
    return {
      chapter: { ...chapterNode, counts },
      path: [
        {
          id: subId,
          kind: "subject",
          code: subjectNode.code,
          titleNe: subjectNode.titleNe,
          titleEn: subjectNode.titleEn,
        },
      ],
      topics: [{ ...topicNode, counts }],
      notes: [],
      examples: [],
      files: [],
      practice: { total: 12, pastPaper: 2 },
    };
  },
};

describe("OG card helpers and PNG renderer", () => {
  it("strictly validates numeric beat scores and UUID lists", () => {
    expect(parseChallengeBeat("8/10")).toEqual({ score: "8", max: "10", percent: 80 });
    expect(parseChallengeBeat(" 7.5 / 10 ")).toBeNull();
    expect(parseChallengeBeat("7.5/10.0")).toEqual({ score: "7.5", max: "10", percent: 75 });
    expect(parseChallengeBeat("12/10")).toBeNull();
    expect(parseChallengeBeat("8/0")).toBeNull();
    expect(parseChallengeBeat("abc/10")).toBeNull();
    expect(parseChallengeBeat("8/600")).toBeNull();

    expect(parseNodeList(`${chId}, bad-id, ${chId}, ${topicId}`)).toEqual([chId, topicId]);
    expect(ogImagePath("/practice/custom", { nodes: `${chId},${topicId}`, beat: "8/10" })).toBe(
      `/v1/seo/og.png?path=%2Fpractice%2Fcustom&nodes=${encodeURIComponent(`${chId},${topicId}`)}&beat=8%2F10`,
    );
  });

  it("wraps long headings cleanly without losing words before ellipsis", () => {
    expect(wrapLines("Sets & Venn Diagrams for Class 10", 18, 2)).toEqual(["Sets & Venn", "Diagrams for…"]);
    expect(wrapLines("Line\n\tBreak   Clean", 40, 2)).toEqual(["Line Break Clean"]);
  });

  it("renders valid XML SVG with escaped characters and Neponix branding", () => {
    const svg = renderOgSvg({
      tone: "challenge",
      badge: "QUIZ CHALLENGE",
      eyebrow: "Class 10 · Maths",
      title: 'Sets & "Subsets" <Test>',
      subtitle: "A friend challenged you",
      challengeScore: { score: "9", max: "10", percent: 90 },
    });
    expect(svg).toContain('width="1200" height="630"');
    expect(svg).toContain("QUIZ CHALLENGE");
    expect(svg).toContain("Sets &amp; &quot;Subsets&quot; &lt;Test&gt;");
    expect(svg).toContain("9 / 10");
    expect(svg).toContain("90% to beat");
    expect(svg).toContain("neponix.com");
  });

  it("rasterizes bilingual chapter cards and challenge cards to 1200x630 PNGs", async () => {
    const chapterCard = await resolveOgCard(mockLearn, `/chapters/sets-${chId}`);
    expect(chapterCard).toMatchObject({
      badge: "CHAPTER NOTES",
      eyebrow: "Class 10 · Compulsory Mathematics",
      title: "Sets & Venn Diagrams",
      subtitle: "समूह र भेन चित्र",
      footer: "12 questions · Free",
    });
    if (!chapterCard) throw new Error("expected card");
    const chapterPng = await renderOgPng(chapterCard);
    expect(chapterPng.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
    const chapterMeta = await sharp(chapterPng).metadata();
    expect(chapterMeta).toMatchObject({ format: "png", width: OG_WIDTH, height: OG_HEIGHT });

    const challengeCard = await resolveOgCard(
      mockLearn,
      `/practice/${chId}`,
      new URLSearchParams({ beat: "8/10", title: "UNTRUSTED PHISHING TEXT" }),
    );
    expect(challengeCard).toMatchObject({
      tone: "challenge",
      badge: "QUIZ CHALLENGE",
      title: "Sets & Venn Diagrams",
      challengeScore: { score: "8", max: "10", percent: 80 },
    });
    expect(JSON.stringify(challengeCard)).not.toContain("PHISHING");
    if (!challengeCard) throw new Error("expected card");
    const challengePng = await renderOgPng(challengeCard);
    const challengeMeta = await sharp(challengePng).metadata();
    expect(challengeMeta).toMatchObject({ format: "png", width: OG_WIDTH, height: OG_HEIGHT });
  });

  it("resolves class, subject, topic, tools, and custom quiz challenges, and rejects private or invalid targets", async () => {
    expect(await resolveOgCard(mockLearn, "/classes/see-grade-10")).toMatchObject({
      badge: "CLASS HUB",
      title: "Class 10 (SEE)",
    });
    expect(await resolveOgCard(mockLearn, `/subjects/maths-${subId}`)).toMatchObject({
      badge: "SUBJECT",
      title: "Compulsory Mathematics",
    });
    expect(await resolveOgCard(mockLearn, `/learn/venn-${topicId}`)).toMatchObject({
      badge: "TOPIC LESSON",
      title: "Venn Diagrams",
    });
    expect(await resolveOgCard(mockLearn, "/gpa-calculator")).toMatchObject({
      badge: "GPA CALCULATOR",
    });
    expect(
      await resolveOgCard(
        mockLearn,
        "/practice/custom",
        new URLSearchParams({ nodes: `${chId},${topicId}`, beat: "7/10", title: "Ignore me" }),
      ),
    ).toMatchObject({
      tone: "challenge",
      badge: "QUIZ CHALLENGE",
      title: "Sets & Venn Diagrams + 1 more",
      challengeScore: { score: "7", max: "10", percent: 70 },
    });
    expect(await resolveOgCard(mockLearn, "/practice/mistakes")).toBeNull();
    expect(await resolveOgCard(mockLearn, "/practice/revision")).toBeNull();
    expect(await resolveOgCard(mockLearn, "/practice/today")).toBeNull();
    expect(await resolveOgCard(mockLearn, "/does-not-exist")).toBeNull();
  });
});

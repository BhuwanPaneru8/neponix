import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App.js";
import { reloadPrefs } from "./lib/prefs.js";

const IDS = {
  curriculum: "00000000-0000-4000-8000-000000000001",
  program: "00000000-0000-4000-8000-000000000002",
  subject: "00000000-0000-4000-8000-000000000010",
  chapter1: "00000000-0000-4000-8000-000000000011",
  topic1: "00000000-0000-4000-8000-000000000012",
  q1: "00000000-0000-4000-8000-000000000101",
  q2: "00000000-0000-4000-8000-000000000102",
  q3: "00000000-0000-4000-8000-000000000103",
};

const para = (v: string) => [{ type: "paragraph", inlines: [{ t: "text", v }] }];

function jsonRes(body: unknown) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

describe("Question Paper Generator (/paper-generator)", () => {
  beforeEach(() => {
    localStorage.clear();
    reloadPrefs();
    let genCount = 0;

    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = typeof input === "string" ? input : input.toString();
        if (url.endsWith("/v1/auth/get-session")) return jsonRes({ user: null });
        if (url.endsWith("/v1/catalog")) {
          return jsonRes({
            programs: [
              {
                id: IDS.program,
                code: "see-grade-10",
                nameNe: "कक्षा १० (SEE)",
                nameEn: "Class 10 (SEE)",
                curriculumId: IDS.curriculum,
              },
            ],
          });
        }
        if (url.includes(`/v1/curricula/${IDS.curriculum}/outline`)) {
          return jsonRes({
            curriculumId: IDS.curriculum,
            subjects: [
              {
                id: IDS.subject,
                parentId: null,
                kind: "subject",
                code: "see-maths",
                titleNe: "अनिवार्य गणित",
                titleEn: "Compulsory Mathematics",
                position: 1,
                counts: { lessons: 1, notes: 1, examples: 1, practice: 15, resources: 0 },
                children: [
                  {
                    id: IDS.chapter1,
                    parentId: IDS.subject,
                    kind: "chapter",
                    code: "sets",
                    titleNe: "समूह",
                    titleEn: "Sets",
                    position: 1,
                    counts: { lessons: 1, notes: 1, examples: 1, practice: 15, resources: 0 },
                    children: [
                      {
                        id: IDS.topic1,
                        parentId: IDS.chapter1,
                        kind: "topic",
                        code: "venn",
                        titleNe: "भेनचित्र",
                        titleEn: "Venn Diagrams",
                        position: 1,
                        counts: { lessons: 1, notes: 1, examples: 1, practice: 15, resources: 0 },
                        children: [],
                      },
                    ],
                  },
                ],
              },
            ],
          });
        }
        if (url.endsWith("/v1/paper-generator/pool")) {
          return jsonRes({
            total: 20,
            byTier: { mcq: 5, very_short: 5, short: 5, long: 5 },
            byDifficulty: { easy: 6, medium: 8, hard: 6 },
            byTierAndDifficulty: {
              mcq: { easy: 2, medium: 2, hard: 1 },
              very_short: { easy: 2, medium: 2, hard: 1 },
              short: { easy: 1, medium: 2, hard: 2 },
              long: { easy: 1, medium: 2, hard: 2 },
            },
            byNode: [
              { nodeId: IDS.chapter1, total: 20, byTier: { mcq: 5, very_short: 5, short: 5, long: 5 } },
            ],
          });
        }
        if (url.endsWith("/v1/paper-generator/generate")) {
          genCount += 1;
          const isSetB = genCount > 1;
          return jsonRes({
            seed: isSetB ? "set-b-seed" : "set-a-seed",
            sections: [
              {
                id: "grp-a",
                title: "Group 'A' — Very Short Answer Questions",
                tier: "very_short",
                marksPerQuestion: 1,
                sectionMarks: 1,
                questions: [
                  {
                    itemId: isSetB ? IDS.q3 : IDS.q1,
                    versionId: "00000000-0000-4000-8000-000000000201",
                    nodeId: IDS.topic1,
                    nodeTitleNe: "भेनचित्र",
                    nodeTitleEn: "Venn Diagrams",
                    chapterId: IDS.chapter1,
                    chapterTitleNe: "समूह",
                    chapterTitleEn: "Sets",
                    questionType: "written_vsaq",
                    tier: "very_short",
                    difficulty: "easy",
                    marks: 1,
                    body: {
                      en: para(isSetB ? "Define universal set." : "Define cardinality of a set."),
                      ne: para("समूहको गणनात्मकता परिभाषित गर्नुहोस्।"),
                    },
                    meta: { marks: 1, difficulty: 1 },
                    answer: {
                      type: "written_vsaq",
                      modelAnswer: { en: para("Number of elements in a finite set.") },
                      scheme: [{ marks: 1, step: { en: para("Accurate definition.") } }],
                    },
                  },
                ],
              },
            ],
            summary: {
              totalQuestions: 1,
              totalMarks: 1,
              difficultyBreakdown: { easy: 1, medium: 0, hard: 0 },
              chapterCoverage: [
                { nodeId: IDS.chapter1, titleNe: "समूह", titleEn: "Sets", count: 1, marks: 1 },
              ],
              shortfalls: [],
            },
          });
        }
        if (url.endsWith("/v1/paper-generator/swap")) {
          return jsonRes({
            question: {
              itemId: IDS.q2,
              versionId: "00000000-0000-4000-8000-000000000202",
              nodeId: IDS.topic1,
              nodeTitleNe: "भेनचित्र",
              nodeTitleEn: "Venn Diagrams",
              chapterId: IDS.chapter1,
              chapterTitleNe: "समूह",
              chapterTitleEn: "Sets",
              questionType: "written_vsaq",
              tier: "very_short",
              difficulty: "medium",
              marks: 1,
              body: { en: para("Write the formula for n(A ∪ B).") },
              meta: { marks: 1, difficulty: 3 },
              answer: {
                type: "written_vsaq",
                modelAnswer: { en: para("n(A) + n(B) - n(A ∩ B)") },
                scheme: [{ marks: 1, step: { en: para("Correct formula.") } }],
              },
            },
            remainingAlternatives: 3,
          });
        }
        return new Response("Not found", { status: 404 });
      }),
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("generates an A4 paper, swaps a question, generates Set B, and toggles the Answer Key", async () => {
    const user = userEvent.setup();
    render(<App initialPath="/paper-generator" />);

    expect(await screen.findByRole("heading", { name: "Question Paper Generator" })).toBeTruthy();
    expect(await screen.findByText("20 questions available")).toBeTruthy();

    await user.click(screen.getAllByRole("button", { name: /Generate paper/i })[0]!);

    const paper = await screen.findByRole("article", { name: "Printable exam paper" });
    expect(within(paper).getByText("Define cardinality of a set.")).toBeTruthy();

    await user.click(within(paper).getByRole("button", { name: /Swap/i }));
    expect(await within(paper).findByText("Write the formula for n(A ∪ B).")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: /Generate Set B/i }));
    expect(await within(paper).findByText("Define universal set.")).toBeTruthy();
    expect(within(paper).getByText("Set B")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: /Show Answer Key/i }));
    const keySheet = await screen.findByRole("article", {
      name: "Teacher's Answer Key & Marking Scheme",
    });
    expect(within(keySheet).getByText("Number of elements in a finite set.")).toBeTruthy();
  });
});

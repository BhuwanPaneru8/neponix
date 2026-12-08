import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App.js";
import { reloadPractice } from "./lib/practice.js";
import { reloadPrefs } from "./lib/prefs.js";

const curriculum = "00000000-0000-4000-8000-000000000001";
const maths = "00000000-0000-4000-8000-000000000010";
const sets = "00000000-0000-4000-8000-000000000011";
const venn = "00000000-0000-4000-8000-000000000012";
const algebra = "00000000-0000-4000-8000-000000000013";

const zero = { lessons: 0, notes: 0, examples: 0, practice: 0, resources: 0 };
const outline = [
  {
    id: maths,
    kind: "subject",
    code: "maths",
    titleNe: "गणित",
    titleEn: "Compulsory Mathematics",
    counts: { ...zero, lessons: 2, practice: 10 },
    children: [
      {
        id: sets,
        kind: "chapter",
        code: "sets",
        titleNe: "समूह",
        titleEn: "Sets",
        counts: { ...zero, lessons: 2, practice: 10 },
        children: [
          {
            id: venn,
            kind: "topic",
            code: "venn",
            titleNe: "भेन चित्र",
            titleEn: "Venn diagrams",
            counts: { ...zero, lessons: 1, practice: 5 },
            children: [],
          },
          {
            id: algebra,
            kind: "topic",
            code: "algebra",
            titleNe: "बीजगणित",
            titleEn: "Algebraic sets",
            counts: { ...zero, lessons: 1, practice: 5 },
            children: [],
          },
        ],
      },
    ],
  },
];

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(
    "learn.prefs.v1",
    JSON.stringify({
      version: 1,
      onboarded: true,
      locale: "en",
      subjects: [maths],
      doneTopics: [],
    }),
  );
  reloadPrefs();
  reloadPractice();
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string) => {
      if (input === "/v1/catalog")
        return Response.json({
          programs: [
            {
              id: "p",
              code: "see-grade-10",
              nameNe: "SEE",
              nameEn: "SEE Grade 10",
              curriculumId: curriculum,
              versionLabel: "2078",
            },
          ],
        });
      if (input === `/v1/curricula/${curriculum}/outline`)
        return Response.json({ program: {}, subjects: outline });
      return Response.json({}, { status: 404 });
    }),
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("progress analytics dashboard (D-135)", () => {
  it("renders KPIs, study coach, difficulty breakdown, 14-day SVG trend, and mistake notebook", async () => {
    const now = new Date();
    const daysAgo = (d: number) => new Date(now.getTime() - d * 86_400_000).toISOString();
    const resp = (id: string, nodeId: string, score: number, dayOffset: number, difficulty: number) => ({
      id: `r-${id}`,
      itemId: `item-${id}`,
      versionId: `ver-${id}`,
      questionType: "mcq",
      score,
      maxScore: 1,
      marking: "auto",
      answeredAt: daysAgo(dayOffset),
      preview: { en: [{ t: "text", v: `Question ${id}` }] },
      nodeId,
      difficulty,
    });

    localStorage.setItem(
      "learn.practice.v1",
      JSON.stringify({
        version: 1,
        sessions: [
          {
            id: "s1",
            kind: "custom",
            nodeId: null,
            title: { ne: "अभ्यास", en: "Custom practice" },
            startedAt: daysAgo(1),
            finishedAt: daysAgo(1),
            responses: [
              resp("1", venn, 1, 1, 1),
              resp("2", venn, 1, 1, 2),
              resp("3", venn, 1, 2, 3),
              resp("4", venn, 1, 2, 3),
              resp("5", venn, 1, 3, 3),
              resp("6", venn, 1, 4, 3),
              resp("7", venn, 1, 5, 3),
              resp("8", algebra, 0, 1, 5),
              resp("9", algebra, 1, 2, 4),
              resp("10", algebra, 0, 1, 5),
            ],
          },
        ],
      }),
    );
    reloadPractice();

    render(<App initialPath="/progress" />);
    expect(await screen.findByRole("heading", { level: 1, name: "My progress" })).toBeTruthy();

    // KPI cards: 8/10 = 80% accuracy, 10 answers, 1 topic mastered (venn), SEE grade A
    expect(screen.getByText("Overall accuracy")).toBeTruthy();
    expect(screen.getByText("80%")).toBeTruthy();
    expect(screen.getByText("Estimated SEE grade")).toBeTruthy();
    expect(screen.getByText("A")).toBeTruthy();

    // Smart study coach recommends clearing the 2 unfixed mistakes
    expect(screen.getByRole("heading", { name: "Next best steps" })).toBeTruthy();
    expect(screen.getByText("Clear 2 unfixed mistakes")).toBeTruthy();

    // Difficulty breakdown & 14-day SVG trend
    expect(screen.getByRole("heading", { name: "Performance by difficulty" })).toBeTruthy();
    expect(screen.getByText("2/2 correct", { exact: false })).toBeTruthy();
    expect(screen.getByText("5/5 correct", { exact: false })).toBeTruthy();
    expect(screen.getByText("1/3 correct", { exact: false })).toBeTruthy();
    expect(
      screen.getByRole("img", { name: "14-day practice bar chart showing 10 total questions answered" }),
    ).toBeTruthy();

    // Mistake notebook lists the unfixed mistakes
    expect(screen.getByRole("heading", { name: "Mistake notebook" })).toBeTruthy();
    expect(screen.getByText("Question 8")).toBeTruthy();
    expect(screen.getByText("Question 10")).toBeTruthy();
  });
});

import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App.js";
import { reloadPractice } from "./lib/practice.js";
import { reloadPrefs } from "./lib/prefs.js";

/** Tests hub, the test builder and the model papers section (D-133). */
const curriculum = "00000000-0000-4000-8000-000000000001";
const maths = "00000000-0000-4000-8000-000000000010";
const sets = "00000000-0000-4000-8000-000000000011";
const algebra = "00000000-0000-4000-8000-000000000014";
const science = "00000000-0000-4000-8000-000000000020";
const zero = { lessons: 0, notes: 0, examples: 0, practice: 0, resources: 0 };
const node = (id: string, kind: string, en: string, practice: number, children: unknown[] = []) => ({
  id,
  kind,
  code: en.toLowerCase(),
  titleNe: en,
  titleEn: en,
  counts: { ...zero, practice },
  children,
});
const outline = [
  node(maths, "subject", "Compulsory Mathematics", 30, [
    node(sets, "chapter", "Sets", 12),
    node(algebra, "chapter", "Algebra", 18),
  ]),
  node(science, "subject", "Science", 0),
];
const para = (v: string) => [{ type: "paragraph", inlines: [{ t: "text", v }] }];
const question = {
  itemId: "00000000-0000-4000-8000-000000000101",
  versionId: "00000000-0000-4000-8000-000000000201",
  questionType: "mcq",
  body: {
    en: para("2 + 2 = ?"),
    options: [
      { id: "a", en: [{ t: "text", v: "4" }] },
      { id: "b", en: [{ t: "text", v: "5" }] },
    ],
  },
  meta: { title: "Q1", marks: 1 },
  nodeId: sets,
};
const paper = {
  itemId: "doc-paper",
  versionId: "00000000-0000-4000-8000-0000000000f2",
  kind: "document",
  questionType: null,
  role: "resource",
  body: {
    en: para("A full paper"),
    document: {
      assetId: "00000000-0000-4000-8000-0000000000d1",
      type: "model_paper",
      language: "en",
      pages: 8,
      bytes: 400000,
    },
  },
  meta: { title: "SEE Maths model paper 2082" },
  answer: null,
  publishedAt: "2026-11-27T00:00:00.000Z",
};

let requests: string[];
let builds: {
  nodes: string[];
  count: number;
  difficulty: string[];
  focus: string;
  history: { i: string }[];
}[];
beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(
    "learn.prefs.v1",
    JSON.stringify({ version: 1, onboarded: true, locale: "en", subjects: [maths], doneTopics: [] }),
  );
  reloadPrefs();
  reloadPractice();
  requests = [];
  builds = [];
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string, init?: RequestInit) => {
      requests.push(input);
      if (input === "/v1/practice/build") {
        const body = JSON.parse(String(init?.body));
        builds.push(body);
        const pool = {
          total: 30,
          easy: 10,
          medium: 12,
          hard: 8,
          fresh: 25,
          practised: 5,
          mistakes: 2,
          due: 3,
          matched: 18,
        };
        return Response.json(
          body.count === 0
            ? { questions: [], pool }
            : { questions: [{ ...question, difficulty: "hard", reason: "mistake" }], pool },
        );
      }
      const program = {
        id: "p",
        code: "see-grade-10",
        nameNe: "SEE",
        nameEn: "SEE Grade 10",
        curriculumId: curriculum,
        versionLabel: "2078",
      };
      if (input === "/v1/catalog") return Response.json({ programs: [program] });
      if (input === `/v1/curricula/${curriculum}/outline`)
        return Response.json({ program: {}, subjects: outline });
      if (input.startsWith("/v1/practice/custom?")) return Response.json({ questions: [question] });
      if (input === "/v1/model-papers")
        return Response.json({
          programs: [
            {
              program,
              subjects: [
                {
                  subject: {
                    id: maths,
                    kind: "subject",
                    code: "maths",
                    titleNe: "गणित",
                    titleEn: "Compulsory Mathematics",
                  },
                  items: [paper],
                },
              ],
            },
          ],
        });
      if (input.startsWith("/v1/mocks")) return Response.json({ mocks: [] });
      return Response.json({}, { status: 404 });
    }),
  );
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("tests hub (D-133)", () => {
  it("gathers the test builder, mock tests, model papers and practice by class", async () => {
    render(<App initialPath="/tests" />);
    expect(await screen.findByRole("heading", { level: 1, name: "Tests" })).toBeTruthy();
    expect(screen.getAllByRole("link", { name: /Create your own test/ })[0]?.getAttribute("href")).toBe(
      "/tests/create",
    );
    const byClass = (await screen.findByRole("heading", { name: "Practise by class" })).closest("section");
    // Only subjects with questions are offered.
    expect(
      await within(byClass as HTMLElement).findByRole("link", { name: /Compulsory Mathematics/ }),
    ).toBeTruthy();
    expect(within(byClass as HTMLElement).queryByRole("link", { name: /Science/ })).toBeNull();
  });

  it("builds a smart, timed test from chosen chapters, difficulty and focus, and runs it (D-138)", async () => {
    // One question answered wrong before, on this phone: the builder sends it as history.
    localStorage.setItem(
      "learn.practice.v1",
      JSON.stringify({
        version: 1,
        sessions: [
          {
            id: "s1",
            kind: "topic",
            nodeId: sets,
            title: { ne: "", en: "Sets" },
            startedAt: "2026-12-01T08:00:00.000Z",
            finishedAt: "2026-12-01T08:05:00.000Z",
            responses: [
              {
                id: "r1",
                itemId: question.itemId,
                versionId: question.versionId,
                questionType: "mcq",
                score: 0,
                maxScore: 1,
                marking: "auto",
                answeredAt: "2026-12-01T08:01:00.000Z",
                preview: {},
                nodeId: sets,
              },
            ],
          },
        ],
      }),
    );
    reloadPractice();
    const user = userEvent.setup();
    render(<App initialPath={`/tests/create?subject=${maths}`} />);
    // Every chapter of the subject starts chosen.
    const setsBox = (await screen.findByRole("checkbox", { name: /Sets/ })) as HTMLInputElement;
    expect(setsBox.checked).toBe(true);
    await user.click(screen.getByRole("checkbox", { name: /Algebra/ }));
    await user.click(screen.getByRole("button", { name: /^Hard/ }));
    await user.click(screen.getByRole("radio", { name: /My mistakes/ }));
    // Live counts for these choices.
    expect(await screen.findByText("18 questions match")).toBeTruthy();
    expect(screen.getByText("25 not practised · 2 to fix · 3 due for review")).toBeTruthy();
    const preview = builds.at(-1);
    expect(preview).toMatchObject({ nodes: [sets], count: 0, difficulty: ["hard"], focus: "mistakes" });
    expect(preview?.history.map((h) => h.i)).toEqual([question.itemId]);

    await user.click(screen.getByRole("button", { name: "10" }));
    await user.click(screen.getByRole("button", { name: "15 min" }));
    await user.click(screen.getByRole("button", { name: "Start a 10-question test" }));

    expect(await screen.findByText("2 + 2 = ?")).toBeTruthy();
    expect(builds.at(-1)).toMatchObject({
      nodes: [sets],
      count: 10,
      difficulty: ["hard"],
      focus: "mistakes",
    });
    // The question says how hard it is and why it was chosen.
    expect(screen.getByText("Hard")).toBeTruthy();
    expect(screen.getByText("You got this wrong before. Try it again.")).toBeTruthy();
    expect(screen.getByLabelText(/Time left: 1[45]:\d\d/)).toBeTruthy();
  });

  it("offers one-tap smart practice for the learner's class", async () => {
    render(<App initialPath="/tests" />);
    const smart = await screen.findByRole("link", { name: /Smart practice/ });
    const href = new URL(smart.getAttribute("href") ?? "", "http://x");
    expect(href.pathname).toBe("/practice/custom");
    expect(href.searchParams.get("focus")).toBe("smart");
    expect(href.searchParams.get("nodes")).toBe(maths);
  });

  it("needs at least one chapter to start", async () => {
    const user = userEvent.setup();
    render(<App initialPath="/tests/create" />);
    await user.click(await screen.findByRole("button", { name: "Clear all" }));
    expect((screen.getByRole("button", { name: /^Start a/ }) as HTMLButtonElement).disabled).toBe(true);
  });
});

describe("model papers (D-133)", () => {
  it("lists every model paper by class and subject", async () => {
    render(<App initialPath="/model-papers" />);
    expect(await screen.findByRole("heading", { level: 1, name: "Model papers" })).toBeTruthy();
    const group = await screen.findByRole("region", { name: /Compulsory Mathematics/ });
    expect(
      within(group)
        .getByRole("link", { name: /SEE Maths model paper 2082/ })
        .getAttribute("href"),
    ).toMatch(/^\/files\//);
  });
});

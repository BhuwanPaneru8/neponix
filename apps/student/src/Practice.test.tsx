import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App.js";
import { mistakesOf, reloadPractice } from "./lib/practice.js";
import { reloadPrefs } from "./lib/prefs.js";
import { uuidv7 } from "./lib/uuid.js";

/** A readable address for a page (D-137): "/learn/venn-diagrams-<id>"; old id-only links still open. */
const readable = (kind: string, id: string, rest = "") =>
  new RegExp(`^/${kind}/(?:[a-z0-9-]+-)?${id}${rest.replace(/[?]/g, "\\?")}$`);

const topic = "00000000-0000-4000-8000-000000000012";
const para = (v: string) => [{ type: "paragraph", inlines: [{ t: "text", v }] }];
const q = (n: number, questionType: string, body: object, marks = 1) => ({
  itemId: `00000000-0000-4000-8000-00000000010${n}`,
  versionId: `00000000-0000-4000-8000-00000000020${n}`,
  questionType,
  body,
  meta: { title: `Q${n}`, marks },
  nodeId: topic,
});
const questions = [
  q(1, "mcq", {
    en: para("2 + 2 = ?"),
    options: [
      { id: "a", en: [{ t: "text", v: "4" }] },
      { id: "b", en: [{ t: "text", v: "5" }] },
    ],
  }),
  q(2, "numeric", { en: para("Find n_o(M)") }),
  q(3, "written_saq", { en: para("Show your working") }, 2),
];
const keys: Record<string, object> = {
  [questions[0]?.versionId as string]: {
    type: "mcq",
    correct: "a",
    whyWrong: { b: { en: para("You added one too many") } },
    explanation: { en: para("Two and two make four") },
  },
  [questions[1]?.versionId as string]: { type: "numeric", value: 25, tolerance: 0 },
  [questions[2]?.versionId as string]: {
    type: "written_saq",
    modelAnswer: { en: para("The full working") },
    scheme: [
      { step: { en: para("Writes the formula") }, marks: 1 },
      { step: { en: para("Correct answer") }, marks: 1 },
    ],
  },
};

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(
    "learn.prefs.v1",
    JSON.stringify({ version: 1, onboarded: true, locale: "en", subjects: [], doneTopics: [] }),
  );
  reloadPrefs();
  reloadPractice();
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string, init?: RequestInit) => {
      if (input === `/v1/nodes/${topic}/practice`) return Response.json({ questions });
      if (input === `/v1/nodes/${topic}`)
        return Response.json({
          node: {
            id: topic,
            kind: "topic",
            code: "venn",
            titleNe: "भेन चित्र",
            titleEn: "Venn diagrams",
            curriculumId: "c",
            counts: {},
          },
          path: [],
          children: [],
          items: [],
        });
      if (input === "/v1/practice/check") {
        const { versionId, answer } = JSON.parse(String(init?.body));
        const key = keys[versionId] as { type: string; correct?: string; value?: number };
        if (answer.type === "written")
          return Response.json({ correct: null, score: 0, maxScore: 2, answer: key });
        const correct =
          answer.type === "mcq"
            ? answer.choice === key.correct
            : Number(answer.value.replace("२५", "25")) === key.value;
        return Response.json({ correct, score: correct ? 1 : 0, maxScore: 1, answer: key });
      }
      if (input.startsWith("/v1/practice/items?ids="))
        return Response.json({ questions: questions.slice(0, 1) });
      return Response.json({}, { status: 404 });
    }),
  );
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("practice session", () => {
  it("checks objective answers, explains mistakes, self-marks written work and reports honestly", async () => {
    const user = userEvent.setup();
    render(<App initialPath={`/practice/${topic}`} />);

    // MCQ: nothing is revealed until the answer is checked.
    expect(await screen.findByText("Question 1 of 3")).toBeTruthy();
    const check = screen.getByRole("button", { name: "Check" }) as HTMLButtonElement;
    expect(check.disabled).toBe(true);
    await user.click(screen.getByRole("radio", { name: /5/ }));
    await user.click(check);
    expect(await screen.findByText("Not quite")).toBeTruthy();
    expect(screen.getByText("You added one too many")).toBeTruthy(); // P-04: why the wrong option is wrong
    expect(screen.getByText("Two and two make four")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /Next question/ }));

    // Numeric, typed with Nepali digits.
    expect(screen.getByText("Question 2 of 3")).toBeTruthy();
    await user.type(screen.getByLabelText("Your answer"), "२५");
    await user.keyboard("{Enter}");
    expect(await screen.findByText("Correct!")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /Next question/ }));

    // Written: on paper first, then the scheme, ticked by the student (P-03).
    expect(screen.getByText(/This is a written question/)).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Show the model answer" }));
    expect(await screen.findByText("The full working")).toBeTruthy();
    await user.click(screen.getByLabelText(/Writes the formula/));
    await user.click(screen.getByRole("button", { name: "Save my marks (1/2)" }));
    // Learners can still adjust self-marked steps before moving on.
    await user.click(screen.getByRole("button", { name: "Edit marks" }));
    await user.click(screen.getByRole("button", { name: "Save my marks (1/2)" }));
    await user.click(screen.getByRole("button", { name: /See results/ }));

    expect(await screen.findByText("Practice complete")).toBeTruthy();
    expect(screen.getByText("1 of 2 correct")).toBeTruthy();
    expect(screen.getByText(/Self-marked · 1 of 2 marks/)).toBeTruthy();
    expect(screen.getByRole("link", { name: /Try my mistakes again/ })).toBeTruthy();

    // Stored on the device, ready to sync later: the wrong MCQ and the partly marked written answer.
    const stored = JSON.parse(localStorage.getItem("learn.practice.v1") ?? "{}");
    expect(stored.sessions[0].responses).toHaveLength(3);
    expect(stored.sessions[0].responses.map((r: { marking: string }) => r.marking).sort()).toEqual([
      "auto",
      "auto",
      "self",
    ]);
    expect(
      mistakesOf(stored.sessions)
        .map((m) => m.itemId)
        .sort(),
    ).toEqual([questions[0]?.itemId, questions[2]?.itemId].sort());
  });

  it("asks before leaving a session with saved answers", async () => {
    const user = userEvent.setup();
    HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
      this.open = true;
    };
    render(<App initialPath={`/practice/${topic}`} />);
    await user.click(await screen.findByRole("radio", { name: /4/ }));
    await user.click(screen.getByRole("button", { name: "Check" }));
    await screen.findByText("Correct!");
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.getByText("Leave this practice?")).toBeTruthy();
    expect(screen.getByText("The answers you have already checked are saved.")).toBeTruthy();
  });

  it("lists mistakes on the Practice tab and retries them", async () => {
    const at = new Date().toISOString();
    localStorage.setItem(
      "learn.practice.v1",
      JSON.stringify({
        version: 1,
        sessions: [
          {
            id: uuidv7(),
            kind: "topic",
            nodeId: topic,
            title: { ne: "भेन चित्र", en: "Venn diagrams" },
            startedAt: at,
            finishedAt: at,
            responses: [
              {
                id: uuidv7(),
                itemId: questions[0]?.itemId,
                versionId: questions[0]?.versionId,
                questionType: "mcq",
                score: 0,
                maxScore: 1,
                marking: "auto",
                answeredAt: at,
                preview: { en: [{ t: "text", v: "2 + 2 = ?" }] },
                nodeId: topic,
              },
            ],
          },
        ],
      }),
    );
    reloadPractice();
    const user = userEvent.setup();
    render(<App initialPath="/tests" />);
    expect(await screen.findByText("1 question to try again")).toBeTruthy();
    expect(screen.getByText("2 + 2 = ?")).toBeTruthy();
    await user.click(screen.getByRole("link", { name: /Try my mistakes again/ }));
    expect(await screen.findByText("Question 1 of 1")).toBeTruthy();
  });

  it("links chapter practice results back to the chapter page (D-075)", async () => {
    const chapter = "00000000-0000-4000-8000-000000000011";
    const subject = "00000000-0000-4000-8000-000000000010";
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string) => {
        if (input === `/v1/nodes/${chapter}/practice`) return Response.json({ questions: [questions[0]] });
        if (input === `/v1/nodes/${chapter}`)
          return Response.json({
            node: {
              id: chapter,
              kind: "chapter",
              code: "sets",
              titleNe: "समूह",
              titleEn: "Sets",
              curriculumId: "c",
              counts: {},
            },
            path: [{ id: subject, kind: "subject", code: "maths", titleNe: "गणित", titleEn: "Maths" }],
            children: [],
            items: [],
          });
        if (input === "/v1/practice/check")
          return Response.json({
            correct: true,
            score: 1,
            maxScore: 1,
            answer: keys[questions[0]?.versionId as string],
          });
        return Response.json({}, { status: 404 });
      }),
    );
    const user = userEvent.setup();
    render(<App initialPath={`/practice/${chapter}`} />);
    await user.click(await screen.findByRole("radio", { name: /4/ }));
    await user.click(screen.getByRole("button", { name: "Check" }));
    await user.click(await screen.findByRole("button", { name: /See results/ }));
    const back = (await screen.findByRole("link", { name: "Back to chapter" })) as HTMLAnchorElement;
    expect(back.getAttribute("href")).toMatch(readable("chapters", chapter));
  });

  it("serves spaced revision for due topics and renders /progress and subject mastery badges", async () => {
    const curriculum = "00000000-0000-4000-8000-000000000001";
    const subject = "00000000-0000-4000-8000-000000000010";
    const chapter = "00000000-0000-4000-8000-000000000011";
    const strongTopic = "00000000-0000-4000-8000-000000000013";
    const oldDate = "2026-11-01T10:00:00.000Z";
    const outlineResponse = {
      program: { id: "p", code: "see", nameNe: "एसईई", nameEn: "SEE" },
      subjects: [
        {
          id: subject,
          kind: "subject",
          code: "maths",
          titleNe: "गणित",
          titleEn: "Compulsory Mathematics",
          counts: { lessons: 2, notes: 0, examples: 0, practice: 2 },
          children: [
            {
              id: chapter,
              kind: "chapter",
              code: "sets",
              titleNe: "समूह",
              titleEn: "Sets",
              counts: { lessons: 2, notes: 0, examples: 0, practice: 2 },
              children: [
                {
                  id: topic,
                  kind: "topic",
                  code: "venn",
                  titleNe: "भेन चित्र",
                  titleEn: "Venn diagrams",
                  counts: { lessons: 1, notes: 0, examples: 0, practice: 1 },
                  children: [],
                },
                {
                  id: strongTopic,
                  kind: "topic",
                  code: "union",
                  titleNe: "युनियन",
                  titleEn: "Union",
                  counts: { lessons: 1, notes: 0, examples: 0, practice: 1 },
                  children: [],
                },
              ],
            },
          ],
        },
      ],
    };
    localStorage.setItem(
      "learn.prefs.v1",
      JSON.stringify({ version: 1, onboarded: true, locale: "en", subjects: [subject], doneTopics: [] }),
    );
    localStorage.setItem(
      "learn.practice.v1",
      JSON.stringify({
        version: 1,
        sessions: [
          {
            id: uuidv7(),
            kind: "topic",
            nodeId: topic,
            title: { ne: "भेन चित्र", en: "Venn diagrams" },
            startedAt: oldDate,
            finishedAt: oldDate,
            responses: [
              {
                id: uuidv7(),
                itemId: questions[0]?.itemId,
                versionId: questions[0]?.versionId,
                questionType: "mcq",
                score: 0,
                maxScore: 1,
                marking: "auto",
                answeredAt: oldDate,
                preview: { en: [{ t: "text", v: "2 + 2 = ?" }] },
                nodeId: topic,
              },
              {
                id: uuidv7(),
                itemId: questions[1]?.itemId,
                versionId: questions[1]?.versionId,
                questionType: "numeric",
                score: 1,
                maxScore: 1,
                marking: "auto",
                answeredAt: new Date().toISOString(),
                preview: { en: [{ t: "text", v: "Find n_o(M)" }] },
                nodeId: strongTopic,
              },
            ],
          },
        ],
      }),
    );
    reloadPrefs();
    reloadPractice();

    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string) => {
        if (input === "/v1/catalog")
          return Response.json({
            programs: [
              {
                id: "p",
                code: "see",
                nameNe: "एसईई",
                nameEn: "SEE",
                curriculumId: curriculum,
                versionLabel: "2078",
              },
            ],
          });
        if (input === `/v1/curricula/${curriculum}/outline`) return Response.json(outlineResponse);
        // A subject page asks for its own node to learn which class it belongs to (D-067).
        if (input === `/v1/nodes/${subject}`)
          return Response.json({
            node: { ...outlineResponse.subjects[0], children: undefined, curriculumId: curriculum },
            path: [],
            children: [],
            items: [],
          });
        if (input.startsWith("/v1/practice/revision?nodes="))
          return Response.json({ questions: [questions[0]] });
        if (input === "/v1/practice/check")
          return Response.json({
            correct: true,
            score: 1,
            maxScore: 1,
            answer: keys[questions[0]?.versionId as string],
          });
        return Response.json({}, { status: 404 });
      }),
    );

    const user = userEvent.setup();
    render(<App initialPath="/progress" />);
    expect(await screen.findByRole("heading", { name: "My progress" })).toBeTruthy();
    expect(screen.getByText("Topics to focus on")).toBeTruthy();
    expect(screen.getByText("Strong topics")).toBeTruthy();
    expect(screen.getByText("1 strong · 0 building · 1 needs work")).toBeTruthy();

    await user.click(screen.getByRole("link", { name: /Start revision/ }));
    expect(await screen.findByText("Question 1 of 1")).toBeTruthy();
    await user.click(screen.getByRole("radio", { name: /4/ }));
    await user.click(screen.getByRole("button", { name: "Check" }));
    await user.click(await screen.findByRole("button", { name: /See results/ }));
    expect(await screen.findByText("Revision session")).toBeTruthy();

    const stored = JSON.parse(localStorage.getItem("learn.practice.v1") ?? "{}");
    expect(stored.sessions[0].kind).toBe("revision");

    // Subject syllabus shows updated mastery badges (Union strong, Venn diagrams still needs work after 1 miss + 1 hit).
    cleanup();
    render(<App initialPath={`/subjects/${subject}`} />);
    expect(await screen.findByRole("heading", { name: "Compulsory Mathematics" })).toBeTruthy();
    expect(screen.getByText("Strong")).toBeTruthy();
    expect(screen.getByText("Needs work")).toBeTruthy();
  });

  it("shows friend's target banner and lets a learner beat a shared quiz challenge", async () => {
    const base = vi.mocked(fetch).getMockImplementation()!;
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (input === `/v1/nodes/${topic}/practice`) {
        return Response.json({ questions: [questions[0]] });
      }
      return base(input, init);
    });

    const user = userEvent.setup();
    render(<App initialPath={`/practice/${topic}?beat=0/1`} />);

    expect(await screen.findByText(/Friend's target: 0\/1 \(0%\)/)).toBeTruthy();
    await user.click(screen.getByRole("radio", { name: /4/ }));
    await user.click(screen.getByRole("button", { name: "Check" }));
    await user.click(await screen.findByRole("button", { name: /See results/ }));

    expect(await screen.findByText(/You beat your friend's score! \(1\/1 vs 0\/1\)/)).toBeTruthy();
    expect(screen.getByRole("button", { name: "Challenge a friend" })).toBeTruthy();
  });
});

describe("uuidv7", () => {
  it("makes time-ordered version 7 UUIDs", () => {
    const a = uuidv7(1_700_000_000_000);
    const b = uuidv7(1_700_000_000_001);
    expect(a).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(a < b).toBe(true);
  });
});

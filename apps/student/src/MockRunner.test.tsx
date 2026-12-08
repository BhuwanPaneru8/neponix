import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App.js";
import { reloadPractice } from "./lib/practice.js";
import { reloadPrefs } from "./lib/prefs.js";

const mockId = "00000000-0000-4000-8000-000000000801";
const subjectId = "00000000-0000-4000-8000-000000000010";
const chapterId = "00000000-0000-4000-8000-000000000011";
const topicId = "00000000-0000-4000-8000-000000000012";
const curriculumId = "00000000-0000-4000-8000-000000000001";
const para = (v: string) => [{ type: "paragraph", inlines: [{ t: "text", v }] }];

const mockDetail = {
  id: mockId,
  examId: "00000000-0000-4000-8000-000000000701",
  examName: "SEE Compulsory Maths",
  subjectNodeId: subjectId,
  titleNe: "नमुना सेट १",
  titleEn: "SEE Model Set 1",
  durationMin: 180,
  totalMarks: 5,
  questionCount: 2,
  questions: [
    {
      itemId: "00000000-0000-4000-8000-000000000101",
      versionId: "00000000-0000-4000-8000-000000000201",
      questionType: "mcq",
      body: {
        en: para("What is 2 + 2?"),
        options: [
          { id: "a", en: [{ t: "text", v: "4" }] },
          { id: "b", en: [{ t: "text", v: "5" }] },
        ],
      },
      meta: { title: "Q1", marks: 1 },
      nodeId: topicId,
      section: "Group A",
      position: 0,
    },
    {
      itemId: "00000000-0000-4000-8000-000000000102",
      versionId: "00000000-0000-4000-8000-000000000202",
      questionType: "written_saq",
      body: { en: para("Solve for x") },
      meta: { title: "Q2", marks: 4 },
      nodeId: topicId,
      section: "Group B",
      position: 1,
    },
  ],
};

let submittedPayload: unknown = null;

beforeEach(() => {
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
    this.open = true;
  };
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
    this.open = false;
  };
  localStorage.clear();
  localStorage.setItem(
    "learn.prefs.v1",
    JSON.stringify({ version: 1, onboarded: true, locale: "en", subjects: [subjectId], doneTopics: [] }),
  );
  reloadPrefs();
  reloadPractice();
  submittedPayload = null;
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string, init?: RequestInit) => {
      if (input === "/v1/mocks") return Response.json([mockDetail]);
      if (input === `/v1/mocks/${mockId}`) return Response.json(mockDetail);
      if (input === `/v1/mocks/${mockId}/submit` && init?.method === "POST") {
        submittedPayload = JSON.parse(String(init.body));
        return Response.json({
          mockPaperId: mockId,
          totalMarks: 5,
          autoScore: 1,
          autoMax: 1,
          selfMax: 4,
          items: [
            {
              itemId: mockDetail.questions[0]?.itemId,
              versionId: mockDetail.questions[0]?.versionId,
              nodeId: topicId,
              section: "Group A",
              questionType: "mcq",
              correct: true,
              score: 1,
              maxScore: 1,
              answer: { type: "mcq", correct: "a", explanation: { en: para("Two plus two equals four.") } },
            },
            {
              itemId: mockDetail.questions[1]?.itemId,
              versionId: mockDetail.questions[1]?.versionId,
              nodeId: topicId,
              section: "Group B",
              questionType: "written_saq",
              correct: null,
              score: 0,
              maxScore: 4,
              answer: {
                type: "written_saq",
                modelAnswer: { en: para("Full proof") },
                scheme: [
                  { step: { en: para("Correct equation") }, marks: 2 },
                  { step: { en: para("Final value") }, marks: 2 },
                ],
              },
            },
          ],
        });
      }
      if (input === "/v1/catalog")
        return Response.json({
          programs: [
            {
              id: "p",
              code: "see",
              nameNe: "एसईई",
              nameEn: "SEE",
              curriculumId,
              versionLabel: "2081",
            },
          ],
        });
      if (input === `/v1/curricula/${curriculumId}/outline`)
        return Response.json({
          program: {},
          subjects: [
            {
              id: subjectId,
              kind: "subject",
              code: "maths",
              titleNe: "गणित",
              titleEn: "Maths",
              counts: { lessons: 1, notes: 0, examples: 0, practice: 2 },
              children: [
                {
                  id: chapterId,
                  kind: "chapter",
                  code: "sets",
                  titleNe: "समूह",
                  titleEn: "Sets",
                  counts: { lessons: 1, notes: 0, examples: 0, practice: 2 },
                  children: [
                    {
                      id: topicId,
                      kind: "topic",
                      code: "venn",
                      titleNe: "भेन चित्र",
                      titleEn: "Venn diagrams",
                      counts: { lessons: 1, notes: 0, examples: 0, practice: 2 },
                      children: [],
                    },
                  ],
                },
              ],
            },
          ],
        });
      return Response.json({}, { status: 404 });
    }),
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("MockRunner (P-08)", () => {
  it("runs a timed mock without revealing keys until submit, then grades & updates self-marked SEE grade", async () => {
    const user = userEvent.setup();
    render(<App initialPath={`/mocks/${mockId}`} />);

    // Intro brief
    expect(await screen.findByRole("heading", { name: "SEE Model Set 1" })).toBeTruthy();
    expect(screen.getByText(/180 min/)).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /Begin exam/ }));

    // Running: keys hidden, timer visible, answer Q1 & move to written Q2
    expect(screen.getByText(/Question 1 of 2/)).toBeTruthy();
    expect(screen.queryByText("Two plus two equals four.")).toBeNull();
    await user.click(screen.getByRole("radio", { name: /4/ }));
    await user.click(screen.getByRole("button", { name: /Next question/ }));

    expect(screen.getByText(/Question 2 of 2/)).toBeTruthy();
    expect(screen.queryByText("Full proof")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Submit paper" }));

    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("You have answered 1 of 2 questions.")).toBeTruthy();
    await user.click(within(dialog).getByRole("button", { name: "Submit paper" }));

    // Results screen: keys revealed, separated auto & self totals, honest SEE grade estimate
    expect(await screen.findByRole("heading", { name: "Mock test results" })).toBeTruthy();
    expect(submittedPayload).toEqual({
      answers: [{ versionId: mockDetail.questions[0]?.versionId, answer: { type: "mcq", choice: "a" } }],
    });
    expect(screen.getByText("Estimated SEE grade: NG")).toBeTruthy();
    expect(screen.getByText(/Marked automatically · 1 of 1 marks/)).toBeTruthy();

    // Tick both written marking scheme steps -> combined score reaches 5/5 (A+)
    await user.click(screen.getByLabelText(/Correct equation/));
    await user.click(screen.getByLabelText(/Final value/));
    expect(screen.getByText("Estimated SEE grade: A+")).toBeTruthy();
    expect(screen.getByText(/Self-marked · 4 of 4 marks/)).toBeTruthy();
    expect(screen.getByText("Topic breakdown")).toBeTruthy();

    const stored = JSON.parse(localStorage.getItem("learn.practice.v1") ?? "{}");
    expect(stored.sessions[0].kind).toBe("mock");
    expect(stored.sessions[0].mockPaperId).toBe(mockId);
    expect(stored.sessions[0].responses).toHaveLength(2);
  });
});

describe("unfinished mock attempts (D-069)", () => {
  it("saves answers on the phone and resumes them, with the clock still running", async () => {
    const user = userEvent.setup();
    const first = render(<App initialPath={`/mocks/${mockId}`} />);
    await user.click(await screen.findByRole("button", { name: /Begin exam/ }));
    await user.click(screen.getByRole("radio", { name: /4/ }));
    await user.click(screen.getByRole("button", { name: /Next question/ }));
    // The app closes mid-exam.
    first.unmount();

    // Ten minutes later the learner comes back to the same paper.
    const later = Date.now() + 10 * 60_000;
    vi.spyOn(Date, "now").mockReturnValue(later);
    render(<App initialPath={`/mocks/${mockId}`} />);
    expect(await screen.findByText("You have an unfinished attempt")).toBeTruthy();
    // 180-minute paper, 10 minutes gone: about 170 minutes left, never the full time again.
    expect(screen.getByText(/2:(49:5\d|50:00) left/)).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /Continue/ }));
    // Back on the question they were on, with the earlier answer kept.
    expect(screen.getByText(/Question 2 of 2/)).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /Previous/ }));
    expect((screen.getByRole("radio", { name: /4/ }) as HTMLInputElement).checked).toBe(true);
  });

  it("offers a fresh start and forgets the saved attempt", async () => {
    const user = userEvent.setup();
    const first = render(<App initialPath={`/mocks/${mockId}`} />);
    await user.click(await screen.findByRole("button", { name: /Begin exam/ }));
    await user.click(screen.getByRole("radio", { name: /4/ }));
    first.unmount();
    render(<App initialPath={`/mocks/${mockId}`} />);
    await user.click(await screen.findByRole("button", { name: "Start again" }));
    expect(localStorage.getItem("learn.mock-attempts.v1")).toBeNull();
    expect(screen.getByRole("button", { name: /Begin exam/ })).toBeTruthy();
  });
});

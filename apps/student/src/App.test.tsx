import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App.js";
import { reloadPrefs } from "./lib/prefs.js";

const ids = {
  curriculum: "00000000-0000-4000-8000-000000000001",
  maths: "00000000-0000-4000-8000-000000000010",
  sets: "00000000-0000-4000-8000-000000000011",
  venn: "00000000-0000-4000-8000-000000000012",
  union: "00000000-0000-4000-8000-000000000013",
  science: "00000000-0000-4000-8000-000000000020",
  lessonVersion: "00000000-0000-4000-8000-000000000100",
  exampleVersion: "00000000-0000-4000-8000-000000000101",
};
const zero = { lessons: 0, notes: 0, examples: 0, practice: 0 };
const node = (
  id: string,
  kind: string,
  code: string,
  ne: string,
  en: string,
  counts = zero,
  children: unknown[] = [],
) => ({
  id,
  kind,
  code,
  titleNe: ne,
  titleEn: en,
  counts,
  children,
});
const venn = node(ids.venn, "topic", "venn", "भेन चित्र", "Venn diagrams", {
  ...zero,
  lessons: 1,
  examples: 1,
  practice: 3,
});
const union = node(ids.union, "topic", "union", "युनियन", "Union", { ...zero, lessons: 1 });
const sets = node(
  ids.sets,
  "chapter",
  "sets",
  "समूह",
  "Sets",
  { ...zero, lessons: 2, examples: 1, practice: 3 },
  [venn, union],
);
const maths = node(ids.maths, "subject", "maths", "अनिवार्य गणित", "Compulsory Mathematics", sets.counts, [
  sets,
]);
const science = node(ids.science, "subject", "science", "विज्ञान", "Science", zero, []);
const para = (v: string) => [{ type: "paragraph", inlines: [{ t: "text", v }] }];

const venPage = {
  node: { ...venn, children: undefined, curriculumId: ids.curriculum },
  path: [maths, sets].map(({ counts: _c, children: _ch, ...rest }) => rest),
  children: [],
  items: [
    {
      itemId: "i1",
      versionId: ids.lessonVersion,
      kind: "lesson",
      questionType: null,
      role: "lesson",
      body: { ne: para("भेन चित्र पाठ"), en: para("Venn lesson text") },
      meta: { title: "Venn" },
      answer: null,
      publishedAt: "2026-11-27T00:00:00.000Z",
    },
    {
      itemId: "i2",
      versionId: ids.exampleVersion,
      kind: "question",
      questionType: "numeric",
      role: "example",
      body: { en: para("How many like neither?") },
      meta: { title: "Example", marks: 2 },
      answer: { type: "numeric", value: 5, tolerance: 0 },
      publishedAt: "2026-11-27T00:00:00.000Z",
    },
  ],
};

let reports: unknown[];
beforeEach(() => {
  // jsdom lacks the modal dialog API; open and close are enough for these tests.
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
    this.open = true;
  };
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
    this.open = false;
  };
  localStorage.clear();
  reloadPrefs();
  reports = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string, init?: RequestInit) => {
      if (input === "/v1/catalog")
        return Response.json({
          programs: [
            {
              id: "p",
              code: "see",
              nameNe: "एसईई",
              nameEn: "SEE",
              curriculumId: ids.curriculum,
              versionLabel: "2078",
            },
          ],
        });
      if (input === `/v1/curricula/${ids.curriculum}/outline`)
        return Response.json({ program: {}, subjects: [maths, science] });
      if (input === `/v1/nodes/${ids.venn}`) return Response.json(venPage);
      if (input === `/v1/nodes/${ids.maths}`)
        return Response.json({
          node: { ...maths, children: undefined, curriculumId: ids.curriculum },
          path: [],
          children: [],
          items: [],
        });
      if (input === "/v1/reports" && init?.method === "POST") {
        reports.push(JSON.parse(String(init.body)));
        return Response.json({ id: "r" }, { status: 201 });
      }
      return Response.json({ title: "Not found" }, { status: 404 });
    }),
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const onboard = (prefs: object = {}) => {
  localStorage.setItem(
    "learn.prefs.v1",
    JSON.stringify({
      version: 1,
      onboarded: true,
      locale: "en",
      subjects: [ids.maths],
      doneTopics: [],
      ...prefs,
    }),
  );
  reloadPrefs();
};

describe("student app", () => {
  it("shows visitors a landing page with their class, and opens lessons without any setup", async () => {
    const user = userEvent.setup();
    render(<App initialPath="/" />);
    expect(
      await screen.findByRole("heading", { level: 1, name: "राम्रोसँग सिक्नुहोस्। अझ धेरै हासिल गर्नुहोस्।" }),
    ).toBeTruthy();
    // The class picker comes from the live catalog.
    // The class card (the footer also links each class, further down the page).
    await user.click((await screen.findAllByRole("link", { name: /एसईई/ }))[0] as HTMLElement);
    expect(await screen.findByRole("heading", { name: "विषयहरू" })).toBeTruthy();
    expect(screen.getAllByText("अनिवार्य गणित").length).toBeGreaterThan(0);
    // Nothing was forced: still not onboarded.
    expect(JSON.parse(localStorage.getItem("learn.prefs.v1") ?? "{}").onboarded).not.toBe(true);
  });

  it("finds subjects, chapters and topics from the site search, in either language", async () => {
    render(<App initialPath="/search?q=venn" />);
    expect(await screen.findByText(/१ नतिजा/)).toBeTruthy();
    const result = screen.getByRole("link", { name: /भेन चित्र/ });
    expect(result.getAttribute("href")).toBe(`/learn/${ids.venn}`);
  });

  it("onboards in three steps without an account, then suggests where to start", async () => {
    const user = userEvent.setup();
    render(<App initialPath="/welcome" />);
    expect(await screen.findByText("कुन भाषामा पढ्न चाहनुहुन्छ?")).toBeTruthy();
    expect(screen.getByText("खाता बनाउनु पर्दैन।")).toBeTruthy();

    await user.click(screen.getByLabelText(/English/));
    expect(screen.getByText("Which language do you want to learn in?")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Continue" }));

    expect(await screen.findByText("Which subjects are you studying?")).toBeTruthy();
    const next = screen.getByRole("button", { name: "Continue" }) as HTMLButtonElement;
    expect(next.disabled).toBe(true);
    await user.click(await screen.findByLabelText(/Compulsory Mathematics/));
    expect(screen.getByText("Coming soon")).toBeTruthy(); // Science has no lessons yet.
    await user.click(next);

    expect(screen.getByText("Step 3 of 3")).toBeTruthy();
    await user.selectOptions(screen.getByLabelText("District"), "kaski");
    await user.click(screen.getByRole("button", { name: "Start learning" }));

    expect(await screen.findByText("Start here")).toBeTruthy();
    expect(screen.getAllByText("Venn diagrams").length).toBeGreaterThan(0);
    expect(screen.getByText("0 of 2 topics done")).toBeTruthy();
    const saved = JSON.parse(localStorage.getItem("learn.prefs.v1") ?? "{}");
    expect(saved).toMatchObject({ onboarded: true, locale: "en", district: "kaski", subjects: [ids.maths] });
  });

  it("shows a lesson, hides the worked solution until asked, and records progress", async () => {
    onboard();
    const user = userEvent.setup();
    render(<App initialPath={`/learn/${ids.venn}`} />);
    expect(await screen.findByRole("heading", { name: "Venn diagrams" })).toBeTruthy();
    expect(screen.getByText("भेन चित्र")).toBeTruthy(); // the other-language title (L-03)
    expect(screen.getByText("Venn lesson text")).toBeTruthy();
    expect(screen.queryByText("5")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Show the solution" }));
    expect(screen.getByText("5")).toBeTruthy();
    expect(screen.getByRole("link", { name: /Practise.*3 questions · about 5 min/ })).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "नेपाली" }));
    expect(screen.getByText("भेन चित्र पाठ")).toBeTruthy();
    // The example exists only in English, and says so.
    expect(screen.getByText("Only available in English")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "I've finished this topic" }));
    const saved = JSON.parse(localStorage.getItem("learn.prefs.v1") ?? "{}");
    expect(saved.doneTopics).toEqual([ids.venn]);
    expect(saved.lastTopic).toMatchObject({ id: ids.venn });
    expect(screen.getByRole("link", { name: /Next topic.*Union/ })).toBeTruthy();
  });

  it("sends a mistake report for the exact version on screen", async () => {
    onboard();
    const user = userEvent.setup();
    render(<App initialPath={`/learn/${ids.venn}`} />);
    await screen.findByText("Venn lesson text");
    await user.click(screen.getAllByRole("button", { name: "Report a mistake" })[0] as HTMLElement);
    const dialog = screen.getByRole("dialog");
    const send = within(dialog).getByRole("button", { name: "Send" }) as HTMLButtonElement;
    expect(send.disabled).toBe(true);
    await user.click(within(dialog).getByLabelText("There's a typo"));
    await user.type(within(dialog).getByLabelText(/More detail/), "Line 2");
    await user.click(send);
    expect(await screen.findByText("Thank you! Our teachers will check this and fix it.")).toBeTruthy();
    expect(reports).toEqual([{ itemVersionId: ids.lessonVersion, reason: "typo", note: "Line 2" }]);
  });

  it("switches the whole interface to Nepali, with Nepali numerals", async () => {
    onboard({ doneTopics: [ids.venn] });
    const user = userEvent.setup();
    render(<App initialPath="/me" />);
    await user.click(await screen.findByRole("button", { name: "नेपाली" }));
    expect(screen.getByRole("heading", { name: "म" })).toBeTruthy();
    await user.click(screen.getAllByRole("link", { name: "गृह" })[0] as HTMLElement);
    expect(await screen.findByText("१/२ शीर्षक पूरा")).toBeTruthy();
    expect(document.documentElement.lang).toBe("ne");
  });

  it("shows a chapter list with done and coming-soon topics", async () => {
    onboard({ doneTopics: [ids.venn] });
    render(<App initialPath={`/subjects/${ids.maths}`} />);
    expect(await screen.findByRole("heading", { name: "Compulsory Mathematics" })).toBeTruthy();
    expect(screen.getByText("Sets")).toBeTruthy();
    expect(screen.getByLabelText("Done")).toBeTruthy();
    expect(screen.getByText("3 practice questions", { exact: false })).toBeTruthy();
  });

  it("tells learners when they are offline", async () => {
    onboard();
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    render(<App initialPath="/" />);
    expect(
      await screen.findByText("You're offline. Only pages you've opened before are available."),
    ).toBeTruthy();
  });

  it("clears both prefs and practice history when resetting device data", async () => {
    onboard();
    localStorage.setItem("learn.practice.v1", JSON.stringify({ version: 1, sessions: [{ id: "s1" }] }));
    const user = userEvent.setup();
    render(<App initialPath="/me" />);
    await user.click(await screen.findByRole("button", { name: "Clear all data on this phone" }));
    const dialog = screen.getByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Clear all data on this phone" }));
    expect(localStorage.getItem("learn.prefs.v1")).toBeNull();
    expect(localStorage.getItem("learn.practice.v1")).toBeNull();
    expect(await screen.findByText("कुन भाषामा पढ्न चाहनुहुन्छ?")).toBeTruthy();
  });

  it("lets learners switch between auto, light, and dark themes in Me", async () => {
    onboard();
    const user = userEvent.setup();
    render(<App initialPath="/me" />);
    await user.click(await screen.findByRole("button", { name: "Dark" }));
    expect(document.documentElement.dataset.theme).toBe("dark");
    await user.click(screen.getByRole("button", { name: "Auto" }));
    expect(document.documentElement.dataset.theme).toBeUndefined();
  });
});

describe("navigation", () => {
  it("survives browsers whose scroll methods return a promise", async () => {
    // Recent Chromium returns a Promise from window.scrollTo; an effect must never return it.
    vi.spyOn(window, "scrollTo").mockImplementation((() => Promise.resolve()) as never);
    onboard();
    const user = userEvent.setup();
    render(<App initialPath="/" />);
    await screen.findByText("Start here");
    await user.click(screen.getAllByRole("link", { name: "Me" })[0] as HTMLElement);
    expect(await screen.findByRole("heading", { name: "Me" })).toBeTruthy();
    await user.click(screen.getAllByRole("link", { name: "Home" })[0] as HTMLElement);
    expect(await screen.findByText("Start here")).toBeTruthy();
  });
});

describe("account data (D-066)", () => {
  const signedInFetch = (deletePassword: string, calls: string[]) =>
    vi.fn(async (input: string, init?: RequestInit) => {
      calls.push(`${init?.method ?? "GET"} ${input}`);
      if (input === "/v1/auth/get-session")
        return Response.json({ user: { id: "u1", name: "Asha", email: "asha@example.com" } });
      if (input === "/v1/catalog") return Response.json({ programs: [] });
      if (input === "/v1/me/export")
        return new Response(JSON.stringify({ format: "neponix-account-export" }), {
          headers: { "content-disposition": 'attachment; filename="neponix-my-data-2026-11-29.json"' },
        });
      if (input === "/v1/auth/delete-user") {
        const { password } = JSON.parse(String(init?.body));
        return password === deletePassword
          ? Response.json({ success: true })
          : Response.json({ message: "Invalid password" }, { status: 400 });
      }
      return Response.json({ title: "Not found" }, { status: 404 });
    });

  it("downloads the learner's data as a file", async () => {
    onboard();
    const calls: string[] = [];
    vi.stubGlobal("fetch", signedInFetch("right-password-123", calls));
    const createObjectURL = vi.fn(() => "blob:export");
    vi.stubGlobal("URL", Object.assign(URL, { createObjectURL, revokeObjectURL: vi.fn() }));
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    const user = userEvent.setup();
    render(<App initialPath="/me" />);
    await user.click(await screen.findByRole("button", { name: "Download my data" }));
    expect(calls).toContain("GET /v1/me/export");
    expect(createObjectURL).toHaveBeenCalledOnce();
    expect(click).toHaveBeenCalledOnce();
  });

  it("deletes the account only with the right password, then clears this phone", async () => {
    onboard();
    localStorage.setItem("learn.practice.v1", JSON.stringify({ version: 1, sessions: [{ id: "s1" }] }));
    const calls: string[] = [];
    vi.stubGlobal("fetch", signedInFetch("right-password-123", calls));
    const user = userEvent.setup();
    render(<App initialPath="/me" />);
    await user.click(await screen.findByRole("button", { name: "Delete my account" }));
    const dialog = screen.getByRole("dialog");
    const confirm = within(dialog).getByRole("button", { name: "Delete permanently" }) as HTMLButtonElement;
    expect(confirm.disabled).toBe(true);
    expect(
      (within(dialog).getByLabelText("Also clear progress saved on this phone") as HTMLInputElement).checked,
    ).toBe(true);

    await user.type(within(dialog).getByLabelText("Enter your password to confirm"), "wrong-password");
    await user.click(confirm);
    expect(await within(dialog).findByText("That password isn't right.")).toBeTruthy();
    expect(localStorage.getItem("learn.practice.v1")).not.toBeNull();

    const field = within(dialog).getByLabelText("Enter your password to confirm");
    await user.clear(field);
    await user.type(field, "right-password-123");
    await user.click(confirm);
    expect(await screen.findByText("कुन भाषामा पढ्न चाहनुहुन्छ?")).toBeTruthy();
    expect(localStorage.getItem("learn.prefs.v1")).toBeNull();
    expect(localStorage.getItem("learn.practice.v1")).toBeNull();
    expect(calls.filter((c) => c === "POST /v1/auth/delete-user")).toHaveLength(2);
  });
});

describe("site navigation (D-067)", () => {
  it("keeps Subjects highlighted while reading a lesson, with a breadcrumb back to the subject", async () => {
    onboard();
    render(<App initialPath={`/learn/${ids.venn}`} />);
    await screen.findByRole("heading", { level: 1, name: "Venn diagrams" });
    const tabs = document.querySelector(".tabbar") as HTMLElement;
    expect(within(tabs).getByRole("link", { name: "Subjects" }).className).toContain("active");
    expect(within(tabs).getByRole("link", { name: "Home" }).className).not.toContain("active");
    const crumbs = screen.getByRole("navigation", { name: "You are here" });
    expect(
      within(crumbs).getAllByRole("link", { name: "Compulsory Mathematics" })[0]?.getAttribute("href"),
    ).toBe(`/subjects/${ids.maths}`);
    expect(document.title).toBe("Venn diagrams · Neponix");
  });
});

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
const zero = { lessons: 0, notes: 0, examples: 0, practice: 0, resources: 0 };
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

const strip = ({ counts: _c, children: _ch, ...rest }: ReturnType<typeof node>) => rest;
const noteItem = {
  itemId: "i3",
  versionId: "00000000-0000-4000-8000-000000000102",
  kind: "note",
  questionType: null,
  role: "note",
  body: { ne: para("भेनका मुख्य कुरा"), en: para("Venn key points") },
  meta: {},
  answer: null,
  publishedAt: "2026-11-27T00:00:00.000Z",
};
const docItem = (title: string, type: string, versionId: string) => ({
  itemId: `doc-${versionId}`,
  versionId,
  kind: "document",
  questionType: null,
  role: "resource",
  body: {
    en: para(`${title} description`),
    document: {
      assetId: "00000000-0000-4000-8000-0000000000d1",
      type,
      language: "both",
      pages: 12,
      bytes: 1468006,
    },
  },
  meta: { title },
  answer: null,
  publishedAt: "2026-11-27T00:00:00.000Z",
});

/** GET /v1/chapters/:id for Sets (D-075). */
const setsChapter = {
  chapter: { ...strip(sets), curriculumId: ids.curriculum, counts: sets.counts },
  path: [strip(maths)],
  topics: [venn, union].map((t) => ({ ...strip(t), counts: t.counts })),
  notes: [{ node: strip(venn), item: noteItem }],
  examples: [{ node: strip(venn), item: venPage.items[1] }],
  files: [
    {
      node: strip(venn),
      item: docItem("Sets formula sheet", "formula_sheet", "00000000-0000-4000-8000-0000000000f1"),
    },
  ],
  practice: { total: 3, pastPaper: 1 },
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
      if (input === `/v1/chapters/${ids.sets}`) return Response.json(setsChapter);
      if (input.startsWith("/v1/search/files?")) return Response.json({ results: [] });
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
    // The class directory lists subjects from the live catalog, and leads to the class hub.
    expect(await screen.findByRole("tab", { name: "एसईई", selected: true })).toBeTruthy();
    expect((await screen.findAllByText("अनिवार्य गणित")).length).toBeGreaterThan(0);
    await user.click(screen.getByRole("link", { name: /एसईई: विषय, अभ्यास र मोडेल परीक्षा/ }));
    expect(await screen.findByRole("heading", { level: 1, name: "एसईई" })).toBeTruthy();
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
    click.mockRestore();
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

describe("search-engine metadata (D-068)", () => {
  const meta = (key: string) =>
    document.head.querySelector<HTMLMetaElement>(`meta[name="${key}"], meta[property="${key}"]`)?.content;

  it("describes a lesson, gives it one canonical address and marks it as a free lesson", async () => {
    onboard();
    render(<App initialPath={`/learn/${ids.venn}`} />);
    await screen.findByRole("heading", { level: 1, name: "Venn diagrams" });
    expect(meta("description")).toBe(
      "Venn diagrams (Compulsory Mathematics): lesson, worked examples and practice, in Nepali and English.",
    );
    expect(meta("robots")).toBe("index, follow");
    expect(meta("og:title")).toBe("Venn diagrams · Neponix");
    expect(document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href).toBe(
      `${window.location.origin}/learn/${ids.venn}`,
    );
    const lesson = JSON.parse(document.getElementById("ld-lesson")?.textContent ?? "{}");
    expect(lesson).toMatchObject({
      "@type": "LearningResource",
      name: "Venn diagrams",
      isAccessibleForFree: true,
    });
    const crumbs = JSON.parse(document.getElementById("ld-breadcrumbs")?.textContent ?? "{}");
    expect(crumbs["@type"]).toBe("BreadcrumbList");
    expect(crumbs.itemListElement[0]).toMatchObject({ position: 1, name: "Compulsory Mathematics" });
  });

  it("keeps personal pages out of search results", async () => {
    onboard();
    render(<App initialPath="/me" />);
    await screen.findByRole("heading", { name: "Me" });
    expect(meta("robots")).toBe("noindex, follow");
  });
});

describe("class hub (D-072)", () => {
  it("gathers a class's subjects, chapter practice and status in one page", async () => {
    onboard();
    render(<App initialPath="/classes/see" />);
    expect(await screen.findByRole("heading", { level: 1, name: "SEE" })).toBeTruthy();
    expect(screen.getByText("Syllabus 2078")).toBeTruthy();
    expect(screen.getByText("2 subjects · 1 chapters · 2 topics")).toBeTruthy();
    // With no class chosen yet, the first class is the learner's.
    expect(screen.getByText("Your class")).toBeTruthy();
    const subjects = screen.getByRole("region", { name: "Subjects" });
    expect(
      within(subjects)
        .getByRole("link", { name: /Compulsory Mathematics/ })
        .getAttribute("href"),
    ).toBe(`/subjects/${ids.maths}`);
    const practice = screen.getByRole("region", { name: "Practise by chapter" });
    const sets = within(practice).getByRole("link", { name: /Sets/ });
    expect(sets.getAttribute("href")).toBe(`/practice/${ids.sets}`);
    expect(within(sets).getByText("3 practice questions")).toBeTruthy();
    expect(document.title).toBe("SEE · Neponix");
  });

  it("shows not found for a class that doesn't exist", async () => {
    onboard();
    render(<App initialPath="/classes/no-such-class" />);
    expect(await screen.findByText("We couldn't find this page", {}, { timeout: 5000 })).toBeTruthy();
  });
});

describe("chapter page (D-075)", () => {
  it("gathers a chapter's topics, key points, worked examples and practice in one page", async () => {
    onboard();
    const user = userEvent.setup();
    render(<App initialPath={`/chapters/${ids.sets}`} />);
    expect(await screen.findByRole("heading", { level: 1, name: "Sets" })).toBeTruthy();
    expect(document.title).toBe("Sets · Compulsory Mathematics · Neponix");
    expect(screen.getByText("2 topics")).toBeTruthy();
    expect(screen.getByText("1 key-point note")).toBeTruthy();
    expect(screen.getByText("1 worked example")).toBeTruthy();
    expect(screen.getByText("0 of 2 topics done")).toBeTruthy();
    expect(screen.getByRole("link", { name: /Start the chapter/ }).getAttribute("href")).toBe(
      `/learn/${ids.venn}`,
    );

    // Only the sections that have something are in the section menu.
    const menu = screen.getByRole("navigation", { name: "Sections of this chapter" });
    expect(
      within(menu)
        .getAllByRole("link")
        .map((a) => a.textContent),
    ).toEqual(["Topics", "Key points", "Worked examples", "Files", "Practice"]);

    const notes = screen.getByRole("region", { name: "Key points" });
    expect(within(notes).getByText("Venn key points")).toBeTruthy();
    expect(within(notes).getByRole("link", { name: "Venn diagrams" }).getAttribute("href")).toBe(
      `/learn/${ids.venn}`,
    );
    expect(within(notes).getByRole("button", { name: "Print or save as PDF" })).toBeTruthy();
    // The notes exist in both languages, so the sheet can be read in Nepali.
    await user.click(within(notes).getByRole("button", { name: "नेपाली" }));
    expect(within(notes).getByText("भेनका मुख्य कुरा")).toBeTruthy();

    const examples = screen.getByRole("region", { name: "Worked examples" });
    expect(within(examples).queryByText("5")).toBeNull();
    await user.click(within(examples).getByRole("button", { name: "Show the solution" }));
    expect(within(examples).getByText("5")).toBeTruthy();

    const practice = screen.getByRole("region", { name: "Practice" });
    expect(within(practice).getByText("3 practice questions · 1 asked in a past exam")).toBeTruthy();
    expect(within(practice).getByRole("link").getAttribute("href")).toBe(`/practice/${ids.sets}`);
  });

  it("continues from the first unfinished topic", async () => {
    onboard({ doneTopics: [ids.venn] });
    render(<App initialPath={`/chapters/${ids.sets}`} />);
    const next = await screen.findByRole("link", { name: /Continue: Union/ });
    expect(next.getAttribute("href")).toBe(`/learn/${ids.union}`);
    expect(screen.getByText("1 of 2 topics done")).toBeTruthy();
  });

  it("is linked from the topic's breadcrumb and from search", async () => {
    onboard();
    render(<App initialPath={`/learn/${ids.venn}`} />);
    const crumbs = await screen.findByRole("navigation", { name: "You are here" });
    // Both the phone's back link and the full trail lead to the chapter.
    const toChapter = within(crumbs).getAllByRole("link", { name: "Sets" });
    expect(toChapter.map((a) => a.getAttribute("href"))).toEqual(
      toChapter.map(() => `/chapters/${ids.sets}`),
    );
    cleanup();
    render(<App initialPath="/search?q=sets" />);
    const hit = await screen.findByRole("link", { name: /^Sets/ });
    expect(hit.getAttribute("href")).toBe(`/chapters/${ids.sets}`);
  });

  it("shows not found for a chapter that doesn't exist", async () => {
    onboard();
    render(<App initialPath="/chapters/00000000-0000-4000-8000-000000000999" />);
    expect(await screen.findByText("We couldn't find this page")).toBeTruthy();
  });
});

describe("document files (D-076)", () => {
  it("lists a chapter's files with type, pages, size and language before download", async () => {
    onboard();
    render(<App initialPath={`/chapters/${ids.sets}`} />);
    const files = await screen.findByRole("region", { name: "Files" });
    const card = within(files).getByRole("region", { name: "Sets formula sheet" });
    expect(within(card).getByText("Formula sheet")).toBeTruthy();
    expect(within(card).getByText(/Venn diagrams/)).toBeTruthy();
    expect(within(card).getByText("12 pages")).toBeTruthy();
    expect(within(card).getByText("1.4 MB")).toBeTruthy();
    expect(within(card).getByText("In Nepali and English")).toBeTruthy();
    const open = within(card).getByRole("link", { name: "Open Sets formula sheet (PDF, 1.4 MB)" });
    expect(open.getAttribute("href")).toBe("/v1/media/documents/00000000-0000-4000-8000-0000000000d1.pdf");
    const download = within(card).getByRole("link", { name: "Download Sets formula sheet (PDF, 1.4 MB)" });
    expect(download.getAttribute("download")).toBe("Sets formula sheet.pdf");
    expect(screen.getByText("1 file")).toBeTruthy();
  });

  it("gathers whole-subject files, such as model papers, in the class hub", async () => {
    onboard();
    const withFiles = { ...maths, counts: { ...maths.counts, resources: 1 } };
    const base = vi.mocked(fetch).getMockImplementation();
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (input === `/v1/curricula/${ids.curriculum}/outline`)
        return Response.json({ program: {}, subjects: [withFiles, science] });
      if (input === `/v1/nodes/${ids.maths}`)
        return Response.json({
          node: { ...withFiles, children: undefined, curriculumId: ids.curriculum },
          path: [],
          children: [],
          items: [docItem("SEE model paper 2081", "model_paper", "00000000-0000-4000-8000-0000000000f2")],
        });
      return (base as typeof fetch)(input, init);
    });
    render(<App initialPath="/classes/see" />);
    const files = await screen.findByRole("region", { name: "Files" });
    const card = within(files).getByRole("region", { name: "SEE model paper 2081" });
    expect(within(card).getByText("Model question paper")).toBeTruthy();
    expect(within(card).getByText(/Compulsory Mathematics/)).toBeTruthy();
    const menu = screen.getByRole("navigation", { name: "Sections of this class" });
    expect(within(menu).getByRole("link", { name: "Files" })).toBeTruthy();
  });
});

describe("a file's own page (D-083)", () => {
  const sheet = docItem("Sets formula sheet", "formula_sheet", "00000000-0000-4000-8000-0000000000f1");
  const paper = docItem("Sets past questions", "past_paper", "00000000-0000-4000-8000-0000000000f3");

  it("links each file card to its page, which shows where it belongs and the files beside it", async () => {
    onboard();
    const base = vi.mocked(fetch).getMockImplementation();
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (input === `/v1/files/${sheet.itemId}`)
        return Response.json({
          item: sheet,
          program: {
            id: "p",
            code: "see",
            nameNe: "एसईई",
            nameEn: "SEE",
            curriculumId: ids.curriculum,
            versionLabel: "2078",
          },
          path: [strip(maths), strip(sets)],
          related: [paper],
          preview: { width: 640, height: 906 },
        });
      return (base as typeof fetch)(input, init);
    });
    render(<App initialPath={`/chapters/${ids.sets}`} />);
    const files = await screen.findByRole("region", { name: "Files" });
    const link = within(files).getByRole("link", { name: "Sets formula sheet" });
    expect(link.getAttribute("href")).toBe(`/files/${sheet.itemId}`);
    await userEvent.setup().click(link);

    // The page's code loads on first visit (lazy route), which can take a moment in a full run.
    expect(
      await screen.findByRole("heading", { level: 1, name: "Sets formula sheet" }, { timeout: 5000 }),
    ).toBeTruthy();
    const crumbs = screen.getByRole("navigation", { name: "You are here" });
    expect(within(crumbs).getByRole("link", { name: "SEE" }).getAttribute("href")).toBe("/classes/see");
    // The file's own card keeps Open and Download, without repeating the title.
    const card = screen.getByRole("region", { name: "Sets formula sheet" });
    expect(within(card).queryByRole("heading")).toBeNull();
    expect(within(card).getByRole("link", { name: "Open Sets formula sheet (PDF, 1.4 MB)" })).toBeTruthy();
    expect(within(card).getByText("Sets formula sheet description")).toBeTruthy();
    // Its first page, sized before it loads so nothing jumps (D-086).
    const page = screen.getByRole("img", { name: "First page of Sets formula sheet" });
    expect(page.getAttribute("src")).toBe(
      "/v1/media/documents/00000000-0000-4000-8000-0000000000d1/preview-320.webp",
    );
    expect(page.getAttribute("height")).toBe("453");
    const place = screen.getByRole("link", { name: /Go to Sets/ });
    expect(place.getAttribute("href")).toBe(`/chapters/${ids.sets}`);
    const more = screen.getByRole("region", { name: /More files here/ });
    expect(within(more).getByRole("link", { name: "Sets past questions" }).getAttribute("href")).toBe(
      `/files/${paper.itemId}`,
    );
    expect(document.title).toBe("Sets formula sheet · Formula sheet · Compulsory Mathematics · Neponix");
  });

  it("is found by site search, ranked first when the words match a file (D-085)", async () => {
    onboard();
    const base = vi.mocked(fetch).getMockImplementation();
    const asked: string[] = [];
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (String(input).startsWith("/v1/search/files?")) {
        asked.push(String(input));
        return Response.json({
          results: [
            {
              itemId: paper.itemId,
              title: "SEE Model Question 2081",
              type: "model_paper",
              language: "ne",
              pages: 8,
              bytes: 524288,
              program: {
                id: "p",
                code: "see",
                nameNe: "एसईई",
                nameEn: "SEE",
                curriculumId: ids.curriculum,
                versionLabel: "2078",
              },
              path: [strip(maths)],
            },
          ],
        });
      }
      return (base as typeof fetch)(input, init);
    });
    render(<App initialPath="/search?q=model%20question%202081" />);
    const files = await screen.findByRole("region", { name: "Files" });
    const hit = within(files).getByRole("link", { name: /SEE Model Question 2081/ });
    expect(hit.getAttribute("href")).toBe(`/files/${paper.itemId}`);
    expect(within(hit).getByText("Model question paper · 8 pages · 512 KB")).toBeTruthy();
    expect(within(hit).getByText("SEE › Compulsory Mathematics")).toBeTruthy();
    expect(screen.getByText('1 result for "model question 2081"')).toBeTruthy();
    expect(asked).toEqual(["/v1/search/files?q=model%20question%202081"]);
  });

  it("still shows syllabus results when files can't be searched", async () => {
    onboard();
    const base = vi.mocked(fetch).getMockImplementation();
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (String(input).startsWith("/v1/search/files?")) throw new TypeError("offline");
      return (base as typeof fetch)(input, init);
    });
    render(<App initialPath="/search?q=venn" />);
    expect(await screen.findByRole("link", { name: /Venn diagrams/ })).toBeTruthy();
    expect(
      await screen.findByText(
        "Files couldn't be searched just now. Check your connection.",
        {},
        { timeout: 5000 },
      ),
    ).toBeTruthy();
  });

  it("waits for a tap before loading the first page when Data Saver is on (D-086)", async () => {
    onboard();
    vi.stubGlobal("navigator", Object.assign(Object.create(navigator), { connection: { saveData: true } }));
    const base = vi.mocked(fetch).getMockImplementation();
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (input === `/v1/files/${sheet.itemId}`)
        return Response.json({
          item: sheet,
          program: {
            id: "p",
            code: "see",
            nameNe: "एसईई",
            nameEn: "SEE",
            curriculumId: ids.curriculum,
            versionLabel: "2078",
          },
          path: [strip(maths), strip(sets)],
          related: [],
          preview: { width: 640, height: 906 },
        });
      return (base as typeof fetch)(input, init);
    });
    render(<App initialPath={`/files/${sheet.itemId}`} />);
    const show = await screen.findByRole("button", { name: "Show the first page" }, { timeout: 5000 });
    expect(screen.queryByRole("img", { name: /First page of/ })).toBeNull();
    await userEvent.setup().click(show);
    expect(screen.getByRole("img", { name: "First page of Sets formula sheet" })).toBeTruthy();
  });

  it("says not found for a file that is not published", async () => {
    onboard();
    render(<App initialPath="/files/00000000-0000-4000-8000-000000000999" />);
    expect(await screen.findByText("We couldn't find this page")).toBeTruthy();
    expect(screen.queryByRole("link", { name: /Open/ })).toBeNull();
  });
});

describe("today's practice (D-078)", () => {
  it("offers one short daily set on Home, starting with the learner's current topic", async () => {
    onboard();
    render(<App initialPath="/" />);
    const card = await screen.findByRole("link", { name: /Today's practice/ });
    expect(card.getAttribute("href")).toBe("/practice/today");
    expect(within(card).getByText("About 10 minutes")).toBeTruthy();
    expect(within(card).getByText("What you're learning now")).toBeTruthy();
  });
});

describe("saved topics and chapters (D-080)", () => {
  it("saves a lesson and a chapter, and lists them in Me", async () => {
    onboard();
    const user = userEvent.setup();
    render(<App initialPath={`/learn/${ids.venn}`} />);
    const save = await screen.findByRole("button", { name: "Save Venn diagrams" });
    expect(save.getAttribute("aria-pressed")).toBe("false");
    await user.click(save);
    expect(screen.getByRole("button", { name: "Venn diagrams is saved" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
    cleanup();

    render(<App initialPath={`/chapters/${ids.sets}`} />);
    await user.click(await screen.findByRole("button", { name: "Save Sets" }));
    cleanup();

    render(<App initialPath="/me" />);
    const saved = await screen.findByRole("region", { name: "Saved" });
    const links = await within(saved).findAllByRole("link");
    // Newest first.
    expect(links.map((a) => a.getAttribute("href"))).toEqual([`/chapters/${ids.sets}`, `/learn/${ids.venn}`]);
    expect(within(saved).getByText(/Chapter · Compulsory Mathematics/)).toBeTruthy();
  });
});

describe("classes and teachers' work (D-081)", () => {
  const classroom = {
    id: "00000000-0000-4000-8000-0000000000c1",
    name: "10 A Maths",
    joinCode: "MATHS10A",
    programNameEn: "SEE",
    teacherName: "Sita Sharma",
    assignments: [
      {
        id: "00000000-0000-4000-8000-0000000000a1",
        title: "Read Venn diagrams",
        nodeId: ids.venn,
        mockPaperId: null,
        opensAt: null,
        dueAt: "2020-01-01T00:00:00.000Z",
        completed: false,
      },
      {
        id: "00000000-0000-4000-8000-0000000000a2",
        title: "Sets chapter",
        nodeId: ids.sets,
        mockPaperId: null,
        opensAt: null,
        dueAt: null,
        completed: true,
      },
    ],
  };
  const signedInFetch = (joined: boolean) => {
    const base = vi.mocked(fetch).getMockImplementation() as typeof fetch;
    let inClass = joined;
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (input === "/v1/auth/get-session")
        return Response.json({ user: { id: "u1", name: "Asha", email: "asha@example.com" } });
      if (input === "/v1/classrooms/mine") return Response.json(inClass ? [classroom] : []);
      if (input === "/v1/classrooms/join" && init?.method === "POST") {
        const { joinCode } = JSON.parse(String(init.body)) as { joinCode: string };
        if (joinCode !== "MATHS10A") return Response.json({ code: "not_found" }, { status: 404 });
        inClass = true;
        return Response.json([classroom]);
      }
      if (input === "/v1/sync") return Response.json({ code: "age_required" }, { status: 403 });
      return base(input, init);
    });
  };

  it("asks visitors to sign in before joining a class", async () => {
    onboard();
    render(<App initialPath="/me" />);
    const classes = await screen.findByRole("region", { name: "My classes" });
    expect(within(classes).getByRole("link", { name: "Sign in" }).getAttribute("href")).toBe("/account");
  });

  it("joins with the teacher's code, explaining a wrong code, and lists the work set", async () => {
    onboard();
    signedInFetch(false);
    const user = userEvent.setup();
    render(<App initialPath="/me" />);
    const classes = await screen.findByRole("region", { name: "My classes" });
    const input = await within(classes).findByRole("textbox", { name: /Class code/ });
    await user.type(input, "wrong1");
    await user.click(within(classes).getByRole("button", { name: "Join class" }));
    expect(await within(classes).findByRole("alert")).toHaveProperty(
      "textContent",
      "No class has that code. Check the letters.",
    );
    await user.clear(input);
    await user.type(input, "maths10a");
    await user.click(within(classes).getByRole("button", { name: "Join class" }));
    expect(await within(classes).findByText("10 A Maths")).toBeTruthy();
    expect(within(classes).getByText("Teacher: Sita Sharma")).toBeTruthy();
    const work = within(classes).getByRole("link", { name: /Read Venn diagrams/ });
    expect(work.getAttribute("href")).toBe(`/learn/${ids.venn}`);
    expect(within(work).getByText(/Overdue/)).toBeTruthy();
    // A chapter opens its chapter page, and finished work is marked done.
    const chapter = within(classes).getByRole("link", { name: /Sets chapter/ });
    expect(chapter.getAttribute("href")).toBe(`/chapters/${ids.sets}`);
    expect(within(chapter).getByLabelText("Done")).toBeTruthy();
  });

  it("shows unfinished work from the teacher on Home", async () => {
    onboard();
    signedInFetch(true);
    render(<App initialPath="/" />);
    const work = await screen.findByRole("region", { name: "From your teacher" });
    expect(
      within(work)
        .getAllByRole("link")
        .map((a) => a.textContent),
    ).toEqual([expect.stringContaining("Read Venn diagrams")]);
  });

  it("shows scheduled test windows with BS date/time and blocks opening before opensAt", async () => {
    onboard();
    const base = vi.mocked(fetch).getMockImplementation() as typeof fetch;
    const scheduled = {
      ...classroom,
      assignments: [
        {
          id: "00000000-0000-4000-8000-0000000000a3",
          title: "Scheduled Sets Test",
          nodeId: ids.sets,
          mockPaperId: null,
          // 2026-04-14 10:15 NST (1 Baisakh 2083) — past relative to 2026-12-01, test both past and future
          opensAt: "2026-04-14T04:30:00.000Z",
          dueAt: "2029-04-14T11:30:00.000Z",
          completed: false,
        },
        {
          id: "00000000-0000-4000-8000-0000000000a4",
          title: "Upcoming Mock Exam",
          nodeId: null,
          mockPaperId: "00000000-0000-4000-8000-0000000000m1",
          // 2029-04-14 10:15 NST -> 1 Baisakh 2086, 10:15 (in the future)
          opensAt: "2029-04-14T04:30:00.000Z",
          dueAt: "2029-04-15T04:30:00.000Z",
          completed: false,
        },
      ],
    };
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (input === "/v1/auth/get-session")
        return Response.json({ user: { id: "u1", name: "Asha", email: "asha@example.com" } });
      if (input === "/v1/classrooms/mine") return Response.json([scheduled]);
      if (input === "/v1/sync") return Response.json({ code: "age_required" }, { status: 403 });
      return base(input, init);
    });

    render(<App initialPath="/me" />);
    const classes = await screen.findByRole("region", { name: "My classes" });
    // Past opensAt is open and links to the chapter with its scheduled BS due date+time.
    const openLink = await within(classes).findByRole("link", { name: /Scheduled Sets Test/ });
    expect(openLink.getAttribute("href")).toBe(`/chapters/${ids.sets}`);
    // Future opensAt is shown as "Opens ..." in BS time and is NOT a clickable link.
    expect(within(classes).getByText("Upcoming Mock Exam")).toBeTruthy();
    expect(within(classes).queryByRole("link", { name: /Upcoming Mock Exam/ })).toBeNull();
    expect(within(classes).getByText(/Opens 1 Baisakh 2086, 10:15/)).toBeTruthy();
    expect(within(classes).getByLabelText("Not open yet")).toBeTruthy();
  });

  it("lets the learner change their weekly goal in Me and tracks progress on Home and Progress", async () => {
    const nowIso = new Date().toISOString();
    onboard({
      doneTopics: [ids.venn],
      doneTopicLog: { [ids.venn]: { completedAt: nowIso } },
    });
    const user = userEvent.setup();
    render(<App initialPath="/me" />);

    const goalCard = await screen.findByRole("region", { name: "Weekly target" });
    expect(within(goalCard).getByRole("button", { name: "25 / week", pressed: true })).toBeTruthy();
    await user.click(within(goalCard).getByRole("button", { name: "15 / week" }));
    expect(within(goalCard).getByRole("button", { name: "15 / week", pressed: true })).toBeTruthy();

    await user.click(screen.getAllByRole("link", { name: "Home" })[0]!);
    const homeGoal = await screen.findByRole("region", { name: "Weekly goal" });
    expect(within(homeGoal).getByText("1 of 15 this week")).toBeTruthy();
    expect(within(homeGoal).getByText("0 questions · 1 topics")).toBeTruthy();
    expect(within(homeGoal).getByText("14 left this week")).toBeTruthy();

    await user.click(screen.getAllByRole("link", { name: "Progress" })[0]!);
    const progressGoal = await screen.findByRole("region", { name: "Weekly goal" });
    expect(within(progressGoal).getByText("1 of 15 this week")).toBeTruthy();
  });
});

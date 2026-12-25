import { type OutlineNode, summarizeSubject } from "@elearning/contracts";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App.js";
import { clearPractice, finishSession, recordResponse, startSession } from "./lib/practice.js";
import { getPrefs, reloadPrefs } from "./lib/prefs.js";
import { setServerRenderedPath } from "./lib/title.js";

/** A readable address for a page (D-137): "/learn/venn-diagrams-<id>"; old id-only links still open. */
const readable = (kind: string, id: string, rest = "") =>
  new RegExp(`^/${kind}/(?:[a-z0-9-]+-)?${id}${rest.replace(/[?]/g, "\\?")}$`);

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
  // Item ids are UUIDs, like the version's, so readable addresses can find them (D-137).
  itemId: versionId.replace(/^0{8}/, "11111111"),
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
              code: "see-grade-10",
              nameNe: "एसईई",
              nameEn: "SEE Grade 10",
              curriculumId: ids.curriculum,
              versionLabel: "CDC-2078",
            },
          ],
        });
      if (input === `/v1/curricula/${ids.curriculum}/outline`)
        return Response.json({ program: {}, subjects: [maths, science] });
      if (input === "/v1/catalog/subjects")
        return Response.json({
          programs: [
            {
              program: { code: "see-grade-10" },
              subjects: [maths, science].map((s) => summarizeSubject(s as OutlineNode)),
            },
          ],
        });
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
      await screen.findByRole("heading", {
        level: 1,
        name: "Notes, practice and model papers for Class 10, 11 and 12",
      }),
    ).toBeTruthy();
    // Classes come from the live catalog and lead to the class page (D-130).
    await user.click(await screen.findByRole("link", { name: /Open Class 10/ }));
    expect(await screen.findByRole("heading", { level: 1, name: "Class 10" })).toBeTruthy();
    expect((await screen.findAllByText("Compulsory Mathematics")).length).toBeGreaterThan(0);
    // Nothing was forced: still not onboarded.
    expect(JSON.parse(localStorage.getItem("learn.prefs.v1") ?? "{}").onboarded).not.toBe(true);
  });

  it("finds subjects, chapters and topics from the site search, in either language", async () => {
    render(<App initialPath="/search?q=venn" />);
    expect(await screen.findByText(/1 result/)).toBeTruthy();
    const result = screen.getByRole("link", { name: /Venn diagrams/ });
    expect(result.getAttribute("href")).toMatch(readable("learn", ids.venn));
  });

  it("onboards in two steps without an account, then shows the learner's own next steps", async () => {
    const user = userEvent.setup();
    render(<App initialPath="/welcome" />);
    // English only (D-130): the first step is the subjects, not a language.
    expect(await screen.findByText("Which subjects are you studying?")).toBeTruthy();
    expect(screen.getByText("Step 1 of 2")).toBeTruthy();
    const next = screen.getByRole("button", { name: "Continue" }) as HTMLButtonElement;
    expect(next.disabled).toBe(true);
    await user.click(await screen.findByLabelText(/Compulsory Mathematics/));
    expect(screen.getByText("Coming soon")).toBeTruthy(); // Science has no lessons yet.
    await user.click(next);

    expect(screen.getByText("Step 2 of 2")).toBeTruthy();
    await user.selectOptions(screen.getByLabelText("District"), "kaski");
    await user.click(screen.getByRole("button", { name: "Start learning" }));

    expect(await screen.findByRole("heading", { name: "Your learning" })).toBeTruthy();
    const saved = JSON.parse(localStorage.getItem("learn.prefs.v1") ?? "{}");
    expect(saved).toMatchObject({ onboarded: true, district: "kaski", subjects: [ids.maths] });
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
    expect(screen.getByRole("link", { name: /Next.*Union/ })).toBeTruthy();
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

  it("shows the interface in English, with lesson content still in both languages (D-130)", async () => {
    onboard({ doneTopics: [ids.venn] });
    render(<App initialPath="/me" />);
    expect(await screen.findByRole("heading", { level: 1, name: "Your profile" })).toBeTruthy();
    // No interface language switch any more; lessons keep their own tabs.
    expect(screen.queryByRole("button", { name: "नेपाली" })).toBeNull();
    expect(document.documentElement.lang).toBe("en");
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
    expect(await screen.findByText("Which subjects are you studying?")).toBeTruthy();
  });

  it("opens in light and lets learners switch to dark and back in Me (D-163)", async () => {
    onboard();
    const user = userEvent.setup();
    render(<App initialPath="/me" />);
    await user.click(await screen.findByRole("button", { name: "Dark" }));
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(screen.queryByRole("button", { name: "Auto" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "Light" }));
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("treats the retired auto theme as light (D-163)", async () => {
    localStorage.setItem(
      "learn.prefs.v1",
      JSON.stringify({
        version: 1,
        onboarded: true,
        locale: "en",
        theme: "auto",
        subjects: [],
        doneTopics: [],
      }),
    );
    reloadPrefs();
    expect(getPrefs().theme).toBe("light");
  });
});

describe("navigation", () => {
  it("survives browsers whose scroll methods return a promise", async () => {
    // Recent Chromium returns a Promise from window.scrollTo; an effect must never return it.
    vi.spyOn(window, "scrollTo").mockImplementation((() => Promise.resolve()) as never);
    onboard();
    const user = userEvent.setup();
    render(<App initialPath="/" />);
    await screen.findByRole("heading", { name: "Your learning" });
    await user.click(screen.getAllByRole("link", { name: "Tests" })[0] as HTMLElement);
    expect(await screen.findByRole("heading", { level: 1, name: "Tests" })).toBeTruthy();
    await user.click(screen.getAllByRole("link", { name: /Neponix, Home/ })[0] as HTMLElement);
    expect(await screen.findByRole("heading", { name: "Your learning" })).toBeTruthy();
  });
});

describe("account data (D-066)", () => {
  const signedInFetch = (deletePassword: string, calls: string[]) =>
    vi.fn(async (input: string, init?: RequestInit) => {
      calls.push(`${init?.method ?? "GET"} ${input}`);
      if (input === "/v1/auth/get-session")
        return Response.json({
          user: { id: "u1", name: "Asha", email: "asha@example.com", phoneNumber: "+9779800000001" },
        });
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
    expect(await screen.findByText("Which subjects are you studying?")).toBeTruthy();
    expect(localStorage.getItem("learn.prefs.v1")).toBeNull();
    expect(localStorage.getItem("learn.practice.v1")).toBeNull();
    expect(calls.filter((c) => c === "POST /v1/auth/delete-user")).toHaveLength(2);
  });
});

describe("site navigation (D-067)", () => {
  it("shows the lesson inside its class, subject and chapter, with the chapter list alongside (D-130)", async () => {
    onboard();
    render(<App initialPath={`/learn/${ids.venn}`} />);
    await screen.findByRole("heading", { level: 1, name: "Venn diagrams" });
    const crumbs = screen.getByRole("navigation", { name: "You are here" });
    expect(within(crumbs).getByRole("link", { name: "Class 10" }).getAttribute("href")).toBe(
      "/classes/see-grade-10",
    );
    expect(within(crumbs).getByRole("link", { name: "Compulsory Mathematics" }).getAttribute("href")).toMatch(
      readable("subjects", ids.maths),
    );
    // The header marks the lesson's class as the current section.
    const main = screen.getByRole("navigation", { name: "Main menu" });
    expect(within(main).getByRole("link", { name: "Class 10" }).className).not.toContain("is-active");
    const side = await screen.findByRole("navigation", { name: "Chapters in this subject" });
    expect(within(side).getByRole("link", { name: "Venn diagrams" }).getAttribute("aria-current")).toBe(
      "page",
    );
    expect(document.title).toBe("Venn diagrams · Neponix");
  });
});

describe("contact (D-140)", () => {
  it("shows the email to write to and copy, and is linked from the footer", async () => {
    onboard();
    const user = userEvent.setup();
    const writeText = vi.fn(async () => {});
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    render(<App initialPath="/" />);
    const footer = await screen.findByRole("navigation", { name: "Neponix" });
    expect(within(footer).getByRole("link", { name: "Contact" }).getAttribute("href")).toBe("/contact");
    await user.click(within(footer).getByRole("link", { name: "Contact" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Contact us" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "contact.neponix@gmail.com" }).getAttribute("href")).toBe(
      "mailto:contact.neponix@gmail.com",
    );
    expect(screen.getByRole("link", { name: /Write an email/ }).getAttribute("href")).toBe(
      "mailto:contact.neponix@gmail.com",
    );
    await user.click(screen.getByRole("button", { name: /Copy address/ }));
    expect(writeText).toHaveBeenCalledWith("contact.neponix@gmail.com");
    expect(await screen.findByText("Copied")).toBeTruthy();
  });
});

describe("search-engine metadata (D-068)", () => {
  const meta = (key: string) =>
    document.head.querySelector<HTMLMetaElement>(`meta[name="${key}"], meta[property="${key}"]`)?.content;

  it("keeps the head the server wrote for this address, then writes its own after a move (D-137)", async () => {
    onboard();
    document.title = "Venn diagrams · Class 10 Compulsory Mathematics · Neponix";
    for (const old of document.head.querySelectorAll('meta[name="description"]')) old.remove();
    const description = document.createElement("meta");
    description.name = "description";
    description.content = "Server description";
    document.head.append(description);
    // The server answers old addresses with a redirect, so it only ever renders the readable one.
    setServerRenderedPath(`/learn/venn-diagrams-${ids.venn}`);
    const user = userEvent.setup();
    render(<App initialPath={`/learn/venn-diagrams-${ids.venn}`} />);
    await screen.findByRole("heading", { level: 1, name: "Venn diagrams" });
    expect(document.title).toBe("Venn diagrams · Class 10 Compulsory Mathematics · Neponix");
    expect(meta("description")).toBe("Server description");
    expect(document.getElementById("ld-breadcrumbs")).toBeNull();
    // Moving to another page: the app writes that page's head itself.
    const crumbs = screen.getByRole("navigation", { name: "You are here" });
    await user.click(within(crumbs).getAllByRole("link", { name: "Sets" })[0] as HTMLElement);
    await screen.findByRole("heading", { level: 1, name: /Sets/ });
    await waitFor(() => expect(document.title).toMatch(/^Sets/));
    description.remove();
  });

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
    expect(crumbs.itemListElement.map((c: { name: string }) => c.name)).toContain("Compulsory Mathematics");
  });

  it("keeps personal pages out of search results", async () => {
    onboard();
    render(<App initialPath="/me" />);
    await screen.findByRole("heading", { level: 1, name: "Your profile" });
    // The head is written just after the page appears.
    await waitFor(() => expect(meta("robots")).toBe("noindex, follow"));
  });
});

describe("class hub (D-072)", () => {
  it("leads straight to the class's subjects, with nothing else in the way (D-161)", async () => {
    onboard();
    render(<App initialPath="/classes/see-grade-10" />);
    expect(await screen.findByRole("heading", { level: 1, name: "Class 10" })).toBeTruthy();
    expect(screen.getByText("CDC 2078 syllabus")).toBeTruthy();
    expect(screen.getByText("2 subjects")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Make this my class" })).toBeTruthy();
    const subjects = screen.getByRole("region", { name: "Subjects" });
    expect(
      within(subjects)
        .getByRole("link", { name: /Compulsory Mathematics/ })
        .getAttribute("href"),
    ).toMatch(readable("subjects", ids.maths));
    // No class pills, no "ways to study" cards, no repeated notes, papers or practice lists.
    expect(screen.queryByRole("navigation", { name: /All classes/ })).toBeNull();
    expect(screen.queryByRole("link", { name: /Learn topic by topic/ })).toBeNull();
    expect(screen.queryByRole("region", { name: "Practise by chapter" })).toBeNull();
    expect(screen.getByRole("link", { name: /Class 10 model papers/ }).getAttribute("href")).toBe(
      "/model-papers?class=see-grade-10",
    );
    expect(document.title).toBe("Class 10 (SEE) notes, model papers and practice · Neponix");
  });

  it("names a subject's four tabs in order, each with its own address (D-161)", async () => {
    onboard();
    render(<App initialPath={`/subjects/${ids.maths}?view=digital`} />);
    const tabs = await screen.findByRole("navigation", { name: "Ways to study this subject" });
    const links = within(tabs).getAllByRole("link");
    expect(links.map((l) => l.querySelector(".view-tabs__name")?.textContent)).toEqual([
      "PDF notes",
      "Digital notes",
      "Model papers",
      "Practice & tests",
    ]);
    expect(links.map((l) => new URL(l.getAttribute("href") ?? "", "http://x").search)).toEqual([
      "?view=notes",
      "?view=digital",
      "?view=papers",
      "?view=practice",
    ]);
    expect(links[1]?.getAttribute("aria-current")).toBe("page");
    // Digital notes: the chapters with their topics.
    expect(screen.getByRole("link", { name: "Venn diagrams" })).toBeTruthy();
  });

  it("lists every class's subjects on Home, one tab per class (D-130)", async () => {
    const user = userEvent.setup();
    render(<App initialPath="/" />);
    const tablist = await screen.findByRole("tablist", { name: "Browse subjects by class" });
    const tab = within(tablist).getByRole("tab", { name: "Class 10" });
    expect(tab.getAttribute("aria-selected")).toBe("true");
    await user.click(tab);
    const panel = screen.getByRole("tabpanel");
    expect(
      within(panel)
        .getByRole("link", { name: /Compulsory Mathematics/ })
        .getAttribute("href"),
    ).toMatch(readable("subjects", ids.maths));
    expect(
      within(panel)
        .getByRole("link", { name: /Open Class 10/ })
        .getAttribute("href"),
    ).toBe("/classes/see-grade-10");
    expect(within(panel).getByText(/1 chapter · 2 topics/)).toBeTruthy();
    // A visitor's Home lists subjects from the small summary, never a whole class outline (D-154).
    const asked = vi.mocked(fetch).mock.calls.map(([input]) => String(input));
    expect(asked).toContain("/v1/catalog/subjects");
    expect(asked.some((u) => u.endsWith("/outline"))).toBe(false);
  });

  it("shows a subject's PDFs by chapter in its own tab (D-130)", async () => {
    onboard();
    const base = vi.mocked(fetch).getMockImplementation();
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (input === `/v1/nodes/${ids.maths}/files`)
        return Response.json({
          groups: [
            {
              node: strip(sets),
              items: [docItem("Sets formula sheet", "formula_sheet", "00000000-0000-4000-8000-0000000000f1")],
            },
          ],
        });
      return (base as typeof fetch)(input, init);
    });
    render(<App initialPath={`/subjects/${ids.maths}?view=notes`} />);
    const tabs = await screen.findByRole("navigation", { name: "Ways to study this subject" });
    expect(
      within(tabs)
        .getByRole("link", { name: /PDF notes/ })
        .getAttribute("aria-current"),
    ).toBe("page");
    const group = await screen.findByRole("region", { name: /Chapter 1\s*Sets/ });
    expect(
      within(group)
        .getByRole("link", { name: /Sets formula sheet/ })
        .getAttribute("href"),
    ).toMatch(/^\/files\//);
  });

  it("lists a subject's model papers and timed mock tests in the Papers tab (D-133)", async () => {
    onboard();
    const base = vi.mocked(fetch).getMockImplementation();
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (input === `/v1/nodes/${ids.maths}/files`)
        return Response.json({
          groups: [
            {
              node: strip(maths),
              items: [
                docItem("SEE Maths model paper 2082", "model_paper", "00000000-0000-4000-8000-0000000000f2"),
                docItem("Sets formula sheet", "formula_sheet", "00000000-0000-4000-8000-0000000000f1"),
              ],
            },
          ],
        });
      return (base as typeof fetch)(input, init);
    });
    render(<App initialPath={`/subjects/${ids.maths}?view=papers`} />);
    const tabs = await screen.findByRole("navigation", { name: "Ways to study this subject" });
    expect(
      within(tabs)
        .getByRole("link", { name: /Model papers/ })
        .getAttribute("aria-current"),
    ).toBe("page");
    expect(await screen.findByRole("link", { name: /SEE Maths model paper 2082/ })).toBeTruthy();
    // Notes stay in the Notes tab.
    expect(screen.queryByRole("link", { name: /Sets formula sheet/ })).toBeNull();
  });

  it("offers whole-subject practice and a custom test under Practice & tests (D-133, D-161)", async () => {
    onboard();
    render(<App initialPath={`/subjects/${ids.maths}?view=practice`} />);
    await screen.findByRole("navigation", { name: "Ways to study this subject" });
    const builds = await screen.findAllByRole("link", { name: /Create your own test/ });
    expect(builds.map((a) => a.getAttribute("href"))).toContain(`/tests/create?subject=${ids.maths}`);
    expect((await screen.findAllByRole("link", { name: /Sets/ })).length).toBeGreaterThan(0);
  });

  it("shows not found for a class that doesn't exist", async () => {
    onboard();
    render(<App initialPath="/classes/no-such-class" />);
    expect(await screen.findByText("We couldn't find this page", {}, { timeout: 5000 })).toBeTruthy();
  });
});

describe("chapter page (D-075)", () => {
  it("splits a chapter into PDF notes, Digital notes and Practice & tests (D-161)", async () => {
    onboard();
    const user = userEvent.setup();
    render(<App initialPath={`/chapters/${ids.sets}?view=digital`} />);
    expect(await screen.findByRole("heading", { level: 1, name: "Sets" })).toBeTruthy();
    // The class is added to the title once the subject's class has loaded.
    await waitFor(() => expect(document.title).toBe("Sets · Class 10 Compulsory Mathematics · Neponix"));
    expect(screen.getAllByText("2 topics").length).toBeGreaterThan(0);
    expect(screen.getByText("1 worked example")).toBeTruthy();
    expect(screen.getByText("0 of 2 topics done")).toBeTruthy();
    // Saving chapters offline is no longer offered (D-163).
    expect(screen.queryByRole("button", { name: /Save offline/ })).toBeNull();
    expect(screen.getByRole("link", { name: /Start the chapter/ }).getAttribute("href")).toMatch(
      readable("learn", ids.venn),
    );

    const notes = screen.getByRole("region", { name: "Key points" });
    expect(within(notes).getByText("Venn key points")).toBeTruthy();
    expect(within(notes).getByRole("link", { name: "Venn diagrams" }).getAttribute("href")).toMatch(
      readable("learn", ids.venn),
    );
    expect(within(notes).queryByRole("button", { name: /print|pdf/i })).toBeNull();
    // The notes exist in both languages, so the sheet can be read in Nepali.
    await user.click(within(notes).getByRole("button", { name: "नेपाली" }));
    expect(within(notes).getByText("भेनका मुख्य कुरा")).toBeTruthy();

    const examples = screen.getByRole("region", { name: "Worked examples" });
    expect(within(examples).queryByText("5")).toBeNull();
    await user.click(within(examples).getByRole("button", { name: "Show the solution" }));
    expect(within(examples).getByText("5")).toBeTruthy();

    // Digital notes hold no PDFs; the PDF list is its own tab.
    expect(screen.queryByRole("region", { name: "PDF notes and practice sheets" })).toBeNull();

    const tabs = screen.getByRole("navigation", { name: "Ways to study this chapter" });
    expect(
      within(tabs)
        .getAllByRole("link")
        .map((l) => l.querySelector(".view-tabs__name")?.textContent),
    ).toEqual(["PDF notes", "Digital notes", "Practice & tests"]);
    await user.click(within(tabs).getByRole("link", { name: /Practice & tests/ }));
    const practice = await screen.findByRole("region", { name: "Practice" });
    const [start, build] = within(practice).getAllByRole("link");
    expect(start?.getAttribute("href")).toBe(`/practice/${ids.sets}`);
    expect(within(start as HTMLElement).getByText(/3 questions · 1 from past papers/)).toBeTruthy();
    expect(build?.getAttribute("href")).toBe(`/tests/create?subject=${ids.maths}&chapter=${ids.sets}`);
    expect(screen.queryByRole("region", { name: "Key points" })).toBeNull();
  });

  it("continues from the first unfinished topic", async () => {
    onboard({ doneTopics: [ids.venn] });
    render(<App initialPath={`/chapters/${ids.sets}`} />);
    const next = await screen.findByRole("link", { name: "Continue reading" });
    expect(next.getAttribute("href")).toMatch(readable("learn", ids.union));
    expect(screen.getByText("1 of 2 topics done")).toBeTruthy();
  });

  it("is linked from the topic's breadcrumb and from search", async () => {
    onboard();
    render(<App initialPath={`/learn/${ids.venn}`} />);
    const crumbs = await screen.findByRole("navigation", { name: "You are here" });
    // Both the phone's back link and the full trail lead to the chapter.
    const toChapter = within(crumbs).getAllByRole("link", { name: "Sets" });
    expect(toChapter.map((a) => a.getAttribute("href"))).toEqual(
      toChapter.map(() => `/chapters/sets-${ids.sets}`),
    );
    cleanup();
    render(<App initialPath="/search?q=sets" />);
    const hit = await screen.findByRole("link", { name: /^Sets/ });
    expect(hit.getAttribute("href")).toMatch(readable("chapters", ids.sets));
  });

  it("shows not found for a chapter that doesn't exist", async () => {
    onboard();
    render(<App initialPath="/chapters/00000000-0000-4000-8000-000000000999" />);
    expect(await screen.findByText("We couldn't find this page")).toBeTruthy();
  });
});

describe("document files (D-076)", () => {
  it("lists a chapter's files with type, pages and size, each opening inside Neponix (D-130)", async () => {
    onboard();
    render(<App initialPath={`/chapters/${ids.sets}`} />);
    const files = await screen.findByRole("region", { name: "PDF notes and practice sheets" });
    const row = within(files).getByRole("link", { name: /Sets formula sheet/ });
    expect(row.getAttribute("href")).toMatch(/^\/files\/.*0000000000f1$/);
    expect(row.getAttribute("target")).toBeNull();
    expect(within(row).getByText(/Formula sheet · Venn diagrams · 12 pages · 1.4 MB/)).toBeTruthy();
    // A chapter with PDFs opens on its PDF notes tab.
    const tabs = screen.getByRole("navigation", { name: "Ways to study this chapter" });
    expect(
      within(tabs)
        .getByRole("link", { name: /PDF notes.*1 PDF/ })
        .getAttribute("aria-current"),
    ).toBe("page");
  });
});

describe("a file's own page (D-083)", () => {
  const sheet = docItem("Sets formula sheet", "formula_sheet", "00000000-0000-4000-8000-0000000000f1");
  const paper = docItem("Sets past questions", "past_paper", "00000000-0000-4000-8000-0000000000f3");

  it("opens a file in the reader over the page, with its own page one tap away (D-134)", async () => {
    onboard();
    const base = vi.mocked(fetch).getMockImplementation();
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (input === `/v1/files/${sheet.itemId}`)
        return Response.json({
          item: sheet,
          program: {
            id: "p",
            code: "see-grade-10",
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
    const files = await screen.findByRole("region", { name: "PDF notes and practice sheets" });
    const link = within(files).getByRole("link", { name: /Sets formula sheet/ });
    expect(link.getAttribute("href")).toMatch(readable("files", sheet.itemId));
    const user = userEvent.setup();
    await user.click(link);

    // The reader opens over the chapter, which stays where it was behind it.
    const reader = await screen.findByRole("dialog", { name: "Sets formula sheet" }, { timeout: 5000 });
    expect(within(reader).getByRole("region", { name: "Sets formula sheet, PDF" })).toBeTruthy();
    expect(within(reader).getByRole("link", { name: "Download" }).getAttribute("download")).toBe(
      "Sets formula sheet.pdf",
    );
    expect(screen.getByRole("region", { name: "PDF notes and practice sheets", hidden: true })).toBeTruthy();
    await user.click(within(reader).getByRole("button", { name: "Close the PDF" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(screen.getByRole("region", { name: "PDF notes and practice sheets" })).toBeTruthy();

    // "About this file" leads to the file's own page.
    await user.click(within(files).getByRole("link", { name: /Sets formula sheet/ }));
    await user.click(
      within(await screen.findByRole("dialog", { name: "Sets formula sheet" })).getByRole("link", {
        name: "About this file",
      }),
    );

    // The page's code loads on first visit (lazy route), which can take a moment in a full run.
    expect(
      await screen.findByRole("heading", { level: 1, name: "Sets formula sheet" }, { timeout: 5000 }),
    ).toBeTruthy();
    const crumbs = screen.getByRole("navigation", { name: "You are here" });
    expect(within(crumbs).getByRole("link", { name: "Class 10" }).getAttribute("href")).toBe(
      "/classes/see-grade-10",
    );
    // Read in the reader from here, and still downloadable.
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getAllByRole("link", { name: /Read the PDF/ }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Download" })[0]?.getAttribute("download")).toBe(
      "Sets formula sheet.pdf",
    );
    expect(screen.getByText("Sets formula sheet description")).toBeTruthy();
    const place = screen.getByRole("link", { name: /Go to Sets/ });
    expect(place.getAttribute("href")).toMatch(readable("chapters", ids.sets));
    const more = screen.getByRole("region", { name: "More in this chapter" });
    expect(
      within(more)
        .getByRole("link", { name: /Sets past questions/ })
        .getAttribute("href"),
    ).toMatch(readable("files", paper.itemId));
    await waitFor(() =>
      expect(document.title).toBe(
        "Sets formula sheet · Class 10 Compulsory Mathematics Formula sheet PDF · Neponix",
      ),
    );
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
              assetId: paper.body.document?.assetId ?? "00000000-0000-4000-8000-000000000001",
              title: "SEE Model Question 2081",
              type: "model_paper",
              language: "ne",
              pages: 8,
              bytes: 524288,
              program: {
                id: "p",
                code: "see-grade-10",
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
    expect(hit.getAttribute("href")).toMatch(readable("files", paper.itemId));
    expect(within(hit).getByText("Model question paper · 8 pages · 512 KB")).toBeTruthy();
    expect(within(hit).getByText("Class 10 › Compulsory Mathematics")).toBeTruthy();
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

  it("waits for a tap before loading anything when Data Saver is on (D-086)", async () => {
    onboard();
    vi.stubGlobal(
      "navigator",
      Object.create(navigator, { connection: { value: { saveData: true } }, onLine: { value: true } }),
    );
    const base = vi.mocked(fetch).getMockImplementation();
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (input === `/v1/files/${sheet.itemId}`)
        return Response.json({
          item: sheet,
          program: {
            id: "p",
            code: "see-grade-10",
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
    // The reader opens, but the PDF waits for a tap; so does the first-page picture behind it.
    const reader = await screen.findByRole("dialog", { name: "Sets formula sheet" }, { timeout: 5000 });
    expect(within(reader).getByRole("button", { name: /Open the PDF · 1\.4 MB/ })).toBeTruthy();
    expect(document.querySelector(".file-cover img")).toBeNull();
    await userEvent.setup().click(within(reader).getByRole("button", { name: "Close the PDF" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Sets formula sheet" })).toBeTruthy();
    expect(document.querySelector(".file-cover img")).toBeNull();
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
    expect(links.map((a) => a.getAttribute("href"))).toEqual([
      `/chapters/sets-${ids.sets}`,
      `/learn/venn-diagrams-${ids.venn}`,
    ]);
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
        return Response.json({
          user: { id: "u1", name: "Asha", email: "asha@example.com", phoneNumber: "+9779800000001" },
        });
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
    expect(work.getAttribute("href")).toMatch(readable("learn", ids.venn));
    expect(within(work).getByText(/Overdue/)).toBeTruthy();
    // A chapter opens its chapter page, and finished work is marked done.
    const chapter = within(classes).getByRole("link", { name: /Sets chapter/ });
    expect(chapter.getAttribute("href")).toMatch(readable("chapters", ids.sets));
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
        return Response.json({
          user: { id: "u1", name: "Asha", email: "asha@example.com", phoneNumber: "+9779800000001" },
        });
      if (input === "/v1/classrooms/mine") return Response.json([scheduled]);
      if (input === "/v1/sync") return Response.json({ code: "age_required" }, { status: 403 });
      return base(input, init);
    });

    render(<App initialPath="/me" />);
    const classes = await screen.findByRole("region", { name: "My classes" });
    // Past opensAt is open and links to the chapter with its scheduled BS due date+time.
    const openLink = await within(classes).findByRole("link", { name: /Scheduled Sets Test/ });
    expect(openLink.getAttribute("href")).toMatch(readable("chapters", ids.sets));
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

    const goalCard = await screen.findByRole("group", { name: "Weekly target" });
    expect(within(goalCard).getByRole("button", { name: "25 / week", pressed: true })).toBeTruthy();
    await user.click(within(goalCard).getByRole("button", { name: "15 / week" }));
    expect(within(goalCard).getByRole("button", { name: "15 / week", pressed: true })).toBeTruthy();

    await user.click(screen.getAllByRole("link", { name: /Neponix, Home/ })[0]!);
    const homeGoal = await screen.findByRole("region", { name: "Weekly goal" });
    expect(within(homeGoal).getByText("1 of 15 this week")).toBeTruthy();
    expect(within(homeGoal).getByText("0 questions · 1 topic")).toBeTruthy();
    expect(within(homeGoal).getByText("14 left this week")).toBeTruthy();

    await user.click(screen.getAllByRole("link", { name: "Progress" })[0]!);
    const progressGoal = await screen.findByRole("region", { name: "Weekly goal" });
    expect(within(progressGoal).getByText("1 of 15 this week")).toBeTruthy();
  });

  it("exposes GPA calculator and Exam calendar on Home, Desktop Tools menu, and shows streak momentum", async () => {
    const nowIso = new Date().toISOString();
    startSession({
      id: "s-streak",
      kind: "topic",
      nodeId: ids.venn,
      title: { ne: "भेन्न", en: "Venn diagrams" },
      startedAt: nowIso,
    });
    recordResponse("s-streak", {
      id: "r-streak",
      itemId: "q1",
      versionId: "v1",
      questionType: "mcq",
      score: 1,
      maxScore: 1,
      marking: "auto",
      answeredAt: nowIso,
      preview: {},
      nodeId: ids.venn,
    });
    finishSession("s-streak");
    onboard();
    const user = userEvent.setup();
    try {
      render(<App initialPath="/" />);

      const toolsSection = await screen.findByRole("region", { name: "Free tools for Nepal exams" });
      expect(
        within(toolsSection)
          .getByRole("link", { name: /GPA calculator/i })
          .getAttribute("href"),
      ).toBe("/gpa-calculator");
      expect(
        within(toolsSection)
          .getByRole("link", { name: /Exam calendar/i })
          .getAttribute("href"),
      ).toBe("/exam-calendar");

      const homeGoal = await screen.findByRole("region", { name: "Weekly goal" });
      expect(within(homeGoal).getByText("1-day streak")).toBeTruthy();

      const mainNav = screen.getByRole("navigation", { name: "Main menu" });
      await user.click(within(mainNav).getByRole("button", { name: "Tools" }));
      expect(within(mainNav).getByRole("link", { name: "Exam calendar" }).getAttribute("href")).toBe(
        "/exam-calendar",
      );
    } finally {
      clearPractice();
    }
  });

  it("shows quick tools on empty Search and filters results by kind", async () => {
    const user = userEvent.setup();
    render(<App initialPath="/search" />);
    const quick = await screen.findByRole("region", { name: "Popular searches & tools" });
    expect(within(quick).getByRole("link", { name: "GPA calculator" }).getAttribute("href")).toBe(
      "/gpa-calculator",
    );
    expect(within(quick).getByRole("link", { name: "Exam calendar" }).getAttribute("href")).toBe(
      "/exam-calendar",
    );

    cleanup();
    const base = vi.mocked(fetch).getMockImplementation()!;
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (String(input).startsWith("/v1/search/files?")) {
        return Response.json({
          results: [
            {
              itemId: "00000000-0000-4000-8000-0000000000f9",
              assetId: "00000000-0000-4000-8000-0000000000f8",
              title: "Sets model question 2082",
              type: "model_paper",
              language: "en",
              pages: 6,
              bytes: 300000,
              program: {
                id: "p",
                code: "see-grade-10",
                nameNe: "एसईई",
                nameEn: "SEE Grade 10",
                curriculumId: ids.curriculum,
                versionLabel: "CDC-2078",
              },
              path: [strip(maths), strip(sets)],
            },
          ],
        });
      }
      return base(input, init);
    });

    render(<App initialPath="/search?q=sets" />);
    expect(await screen.findByText(/2 results/)).toBeTruthy();
    await user.click(screen.getByRole("tab", { name: /Files \(1\)/ }));
    expect(screen.getByText("Sets model question 2082")).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Chapters" })).toBeNull();
  });

  it("filters model papers by subject or keyword on /model-papers", async () => {
    const base = vi.mocked(fetch).getMockImplementation()!;
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (input === "/v1/model-papers") {
        return Response.json({
          programs: [
            {
              program: {
                id: "p",
                code: "see-grade-10",
                nameNe: "एसईई",
                nameEn: "SEE Grade 10",
                curriculumId: ids.curriculum,
                versionLabel: "CDC-2078",
              },
              subjects: [
                {
                  subject: strip(maths),
                  items: [docItem("SEE Maths Set 1", "model_paper", "00000000-0000-4000-8000-0000000000e1")],
                },
                {
                  subject: strip(science),
                  items: [
                    docItem("SEE Science Set 1", "model_paper", "00000000-0000-4000-8000-0000000000e2"),
                  ],
                },
              ],
            },
          ],
        });
      }
      return base(input, init);
    });

    const user = userEvent.setup();
    render(<App initialPath="/model-papers" />);
    expect(await screen.findByText("SEE Maths Set 1")).toBeTruthy();
    expect(screen.getByText("SEE Science Set 1")).toBeTruthy();

    await user.selectOptions(screen.getByLabelText("Filter by subject"), ids.science);
    expect(screen.queryByText("SEE Maths Set 1")).toBeNull();
    expect(screen.getByText("SEE Science Set 1")).toBeTruthy();
  });
});

describe("blog (D-162)", () => {
  const summary = {
    slug: "how-to-get-a-plus-in-see",
    title: "How to Get A+ in SEE: Grading Rules and a Plan for 90%",
    description: "What A+ in SEE really takes.",
    category: "SEE",
    kicker: "Class 10 · SEE",
    readingMinutes: 5,
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
  };
  const other = {
    ...summary,
    slug: "see-preparation-study-plan",
    title: "SEE Preparation: A 100-Day Study Plan",
  };
  beforeEach(() => {
    const base = vi.mocked(fetch).getMockImplementation();
    vi.mocked(fetch).mockImplementation(async (input, init) => {
      if (input === "/v1/blog") return Response.json({ posts: [summary, other] });
      if (input === "/v1/blog/how-to-get-a-plus-in-see")
        return Response.json({
          ...summary,
          author: "Neponix",
          reviewedBy: "Bhuwan Paneru",
          body: [{ type: "paragraph", inlines: [{ t: "text", v: "An A+ in SEE means 90% or more." }] }],
          links: [{ title: "GPA calculator", text: "Check your GPA.", href: "/gpa-calculator" }],
          sources: [{ title: "National Examinations Board", url: "https://www.neb.gov.np/" }],
        });
      return (base as typeof fetch)(input, init);
    });
  });

  it("lists every study guide as a card linking to its own page", async () => {
    render(<App initialPath="/blog" />);
    expect(await screen.findByRole("heading", { level: 1, name: "Study guides and exam tips" })).toBeTruthy();
    const card = await screen.findByRole("link", { name: /How to Get A\+ in SEE/ });
    expect(card.getAttribute("href")).toBe("/blog/how-to-get-a-plus-in-see");
    expect(screen.getAllByRole("article")).toHaveLength(2);
  });

  it("shows a post with its byline, quicklinks into Neponix, sources and more guides", async () => {
    render(<App initialPath="/blog/how-to-get-a-plus-in-see" />);
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "How to Get A+ in SEE: Grading Rules and a Plan for 90%",
      }),
    ).toBeTruthy();
    expect(screen.getByText("An A+ in SEE means 90% or more.")).toBeTruthy();
    expect(screen.getByText(/By Neponix, reviewed by Bhuwan Paneru/)).toBeTruthy();
    const links = screen.getByRole("region", { name: "Continue on Neponix" });
    expect(
      within(links)
        .getByRole("link", { name: /GPA calculator/ })
        .getAttribute("href"),
    ).toBe("/gpa-calculator");
    const source = screen.getByRole("link", { name: /National Examinations Board/ });
    expect(source.getAttribute("rel")).toContain("noopener");
    const more = await screen.findByRole("region", { name: "More study guides" });
    expect(
      within(more)
        .getByRole("link", { name: /SEE Preparation/ })
        .getAttribute("href"),
    ).toBe("/blog/see-preparation-study-plan");
    await waitFor(() =>
      expect(document.title).toBe("How to Get A+ in SEE: Grading Rules and a Plan for 90% · Neponix"),
    );
  });

  it("shows not found for a post that doesn't exist", async () => {
    render(<App initialPath="/blog/no-such-post" />);
    expect(await screen.findByText("We couldn't find this page")).toBeTruthy();
  });
});

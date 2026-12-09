import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App.js";

const ME = {
  id: "11111111-1111-4111-8111-111111111111",
  name: "Asha",
  email: "asha@example.com",
  roles: ["author"],
};
const NOW = "2026-11-25T10:00:00.000Z";
const ITEM = {
  id: "22222222-2222-4222-8222-222222222222",
  kind: "question",
  questionType: "mcq",
  ownerId: ME.id,
  publishedVersionId: null,
  archivedAt: null,
  latest: {
    id: "33333333-3333-4333-8333-333333333333",
    versionNo: 1,
    state: "draft",
    authorId: ME.id,
    createdAt: NOW,
    title: "Sets basics",
  },
};

const ZERO = { draft: 0, in_review: 0, changes_requested: 0, approved: 0, published: 0, archived: 0 };

type Handler = (init: RequestInit | undefined) => Response;
let routes: Record<string, Handler>;
let signedIn: boolean;
let activeMe: { id: string; name: string; email: string; roles: string[] };

beforeEach(() => {
  localStorage.clear();
  signedIn = false;
  activeMe = { ...ME };
  routes = {
    "GET /v1/studio/me": () =>
      signedIn
        ? Response.json(activeMe)
        : Response.json(
            { type: "about:blank", title: "Sign-in required", status: 401, code: "unauthorized" },
            { status: 401 },
          ),
    "GET /v1/studio/register-options": () => Response.json({ inviteRequired: false }),
    "POST /v1/studio/register": (init) => {
      const body = JSON.parse(String(init?.body));
      activeMe = {
        id: "99999999-9999-4999-8999-999999999999",
        name: body.name,
        email: body.email.toLowerCase(),
        roles: [body.role],
      };
      return Response.json(activeMe, { status: 201 });
    },
    "POST /v1/auth/sign-in/email": (init) => {
      const body = JSON.parse(String(init?.body));
      if (body.password !== "correct-password" && body.password !== "strong-password-123")
        return Response.json(
          { message: "Invalid email or password", code: "INVALID_EMAIL_OR_PASSWORD" },
          { status: 401 },
        );
      signedIn = true;
      return Response.json({ token: "x" });
    },
    "GET /v1/studio/items": () => Response.json({ items: [ITEM], nextCursor: null }),
    "GET /v1/studio/items/counts": () =>
      Response.json({
        all: { ...ZERO, draft: 1, published: 4 },
        mine: { ...ZERO, draft: 1 },
        reviewQueue: 0,
      }),
    "GET /v1/studio/reports/content/counts": () => Response.json({ open: 2, resolved: 1, dismissed: 0 }),
    "GET /v1/studio/staff": () => Response.json([{ id: ME.id, name: "Asha", roles: ["author"] }]),
    "GET /v1/studio/programs": () => Response.json([]),
  };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string, init?: RequestInit) => {
      const path = input.split("?")[0];
      const handler = routes[`${init?.method ?? "GET"} ${path}`];
      if (!handler) throw new Error(`Unexpected request ${init?.method} ${input}`);
      return handler(init);
    }),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Studio", () => {
  it("sends signed-out users to sign-in and shows auth errors", async () => {
    const user = userEvent.setup();
    render(<App initialPath="/" />);
    expect(await screen.findByRole("heading", { name: "Neponix Studio" })).toBeTruthy();
    expect(screen.queryByRole("tab", { name: /Mobile/i })).toBeNull();

    await user.type(screen.getByLabelText("Email address"), "asha@example.com");
    await user.type(screen.getByLabelText("Password"), "wrong-password");
    await user.click(screen.getByRole("button", { name: "Log In" }));
    expect((await screen.findByRole("alert")).textContent).toContain("Invalid email or password");
  });

  it("signs in and lands on home with counts and work to continue", async () => {
    const user = userEvent.setup();
    render(<App initialPath="/sign-in" />);
    await user.type(await screen.findByLabelText("Email address"), "asha@example.com");
    await user.type(screen.getByLabelText("Password"), "correct-password");
    await user.click(screen.getByRole("button", { name: "Log In" }));

    expect(await screen.findByRole("heading", { name: /Asha$/ })).toBeTruthy();
    expect(await screen.findByText("Continue where you left off")).toBeTruthy();
    expect(await screen.findAllByText("Sets basics")).not.toHaveLength(0);
    // Authors do not see the review queue or team reports.
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).queryByText("Review")).toBeNull();
    expect(within(nav).queryByText("Contributions")).toBeNull();
    expect(within(nav).getByText("Import")).toBeTruthy();
  });

  it("lets a new user sign up quickly with a chosen role and enter Studio with matching access", async () => {
    const user = userEvent.setup();
    render(<App initialPath="/sign-in" />);
    await user.click(await screen.findByRole("tab", { name: "Sign Up" }));

    await user.type(screen.getByLabelText("Full name"), "Sita Reviewer");
    await user.type(screen.getByLabelText("Email address"), "sita@example.com");
    await user.type(screen.getByLabelText("Password"), "strong-password-123");
    await user.click(screen.getByRole("button", { name: /Reviewer/ }));
    await user.click(screen.getByRole("button", { name: "Create Account & Enter" }));

    expect(await screen.findByRole("heading", { name: /Sita$/ })).toBeTruthy();
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByText("Review")).toBeTruthy();
    expect(within(nav).getByText("Mistake reports")).toBeTruthy();
    expect(within(nav).queryByText("Staff & Roles")).toBeNull();
  });

  it("lists content with type, state and author, and filters through the URL", async () => {
    signedIn = true;
    const user = userEvent.setup();
    render(<App initialPath="/content" />);
    expect(await screen.findByRole("heading", { name: "Content" })).toBeTruthy();
    const row = (await screen.findByText("Sets basics")).closest("tr");
    expect(row).not.toBeNull();
    expect(within(row as HTMLElement).getByText("Multiple choice")).toBeTruthy();
    expect(within(row as HTMLElement).getByText("Draft")).toBeTruthy();
    expect(within(row as HTMLElement).getByText("Asha")).toBeTruthy();

    await user.type(screen.getByLabelText("Search titles and tags"), "sets");
    await vi.waitFor(() => {
      const calls = (fetch as unknown as { mock: { calls: [string][] } }).mock.calls.map((c) => c[0]);
      expect(calls.some((url) => url.includes("q=sets"))).toBe(true);
    });
  });

  it("checks a CSV before import and shows ready, draft and error rows", async () => {
    signedIn = true;
    const user = userEvent.setup();
    const { container } = render(<App initialPath="/import" />);
    expect(await screen.findByRole("heading", { name: "Import questions" })).toBeTruthy();
    const csv = [
      "type,title,marks,question_en,correct",
      "numeric,Area,1,Area of a square of side 3?,9",
      "short,Capital,,Capital of Nepal?,Kathmandu",
      "essay,Bad,1,?,x",
    ].join("\n");
    const input = container.querySelector('input[type="file"][accept*="csv"]') as HTMLInputElement;
    await user.upload(input, new File([csv], "questions.csv", { type: "text/csv" }));

    expect(await screen.findByText("1 ready")).toBeTruthy();
    expect(screen.getByText("1 will be drafts")).toBeTruthy();
    expect(screen.getByText("1 with errors")).toBeTruthy();
    expect(screen.getByText("Set the marks")).toBeTruthy();
    expect(screen.getByText(/type "essay" is not one of/)).toBeTruthy();
    const importButton = screen.getByRole("button", { name: /Import 2 questions/ }) as HTMLButtonElement;
    expect(importButton.disabled).toBe(true);
    await user.click(screen.getByLabelText("Skip the row with errors"));
    expect(importButton.disabled).toBe(false);
  });

  it("validates a new password before sending it", async () => {
    signedIn = true;
    const user = userEvent.setup();
    render(<App initialPath="/account" />);
    expect(await screen.findByRole("heading", { name: "Account" })).toBeTruthy();
    await user.type(screen.getByLabelText("Current password"), "old-password-123");
    await user.type(screen.getByLabelText(/^New password/), "short");
    expect(screen.getByText("7 more characters needed")).toBeTruthy();
    await user.clear(screen.getByLabelText(/^New password/));
    await user.type(screen.getByLabelText(/^New password/), "a-much-longer-password");
    await user.type(screen.getByLabelText("Repeat new password"), "a-different-password");
    expect(screen.getByText("The new passwords do not match.")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Change password" }) as HTMLButtonElement).disabled).toBe(
      true,
    );
  });

  it("shows mock papers and specification-grid compliance on /mocks", async () => {
    signedIn = true;
    const programId = "44444444-4444-4444-8444-444444444444";
    const curriculumId = "55555555-5555-4555-8555-555555555555";
    const subjectId = "66666666-6666-4666-8666-666666666666";
    const examId = "77777777-7777-4777-8777-777777777777";
    const mockId = "88888888-8888-4888-8888-888888888888";
    routes["GET /v1/studio/programs"] = () =>
      Response.json([{ id: programId, code: "see", nameNe: "एसईई", nameEn: "SEE" }]);
    routes[`GET /v1/studio/programs/${programId}/curricula`] = () =>
      Response.json([{ id: curriculumId, programId, versionLabel: "2081", status: "active" }]);
    routes[`GET /v1/studio/curricula/${curriculumId}/tree`] = () =>
      Response.json([
        {
          id: subjectId,
          curriculumId,
          parentId: null,
          kind: "subject",
          code: "maths",
          titleNe: "गणित",
          titleEn: "Maths",
          position: 0,
          children: [],
        },
      ]);
    routes[`GET /v1/studio/programs/${programId}/exams`] = () =>
      Response.json([
        { id: examId, programId, body: "NEB", name: "SEE Maths", validFrom: "2026-01-01", validTo: null },
      ]);
    routes["GET /v1/studio/mocks"] = () =>
      Response.json([
        {
          id: mockId,
          examId,
          examName: "SEE Maths",
          subjectNodeId: subjectId,
          titleNe: "नमुना १",
          titleEn: "Model Set 1",
          durationMin: 180,
          totalMarks: 75,
          itemCount: 1,
          state: "draft",
          publishedAt: null,
        },
      ]);
    routes[`GET /v1/studio/mocks/${mockId}`] = () =>
      Response.json({
        id: mockId,
        examId,
        examName: "SEE Maths",
        subjectNodeId: subjectId,
        titleNe: "नमुना १",
        titleEn: "Model Set 1",
        durationMin: 180,
        totalMarks: 1,
        itemCount: 1,
        state: "draft",
        publishedAt: null,
        items: [
          {
            itemId: ITEM.id,
            section: "Group A",
            position: 0,
            title: "Sets basics",
            questionType: "mcq",
            marks: 1,
            published: true,
            nodeIds: [subjectId],
          },
        ],
        specCheck: {
          valid: true,
          totalMarks: 1,
          specTotalMarks: 1,
          problems: [],
          rows: [{ areaNodeId: null, itemType: "mcq", marksEach: 1, required: 1, actual: 1, ok: true }],
        },
      });
    render(<App initialPath="/mocks" />);
    expect(await screen.findByRole("heading", { name: "Mock papers" })).toBeTruthy();
    expect(await screen.findByText("Matches specification grid · 1 / 1 marks")).toBeTruthy();
    expect(screen.getByText("Sets basics")).toBeTruthy();
  });

  it("lets reviewers triage student mistake reports on /mistakes", async () => {
    signedIn = true;
    const reportId = "99999999-9999-4999-8999-999999999999";
    let status: "open" | "resolved" = "open";
    routes["GET /v1/studio/me"] = () => Response.json({ ...ME, roles: ["reviewer"] });
    routes["GET /v1/studio/content-reports/counts"] = () =>
      Response.json({
        open: status === "open" ? 1 : 0,
        confirmed: 0,
        rejected: 0,
        resolved: status === "resolved" ? 1 : 0,
      });
    routes["GET /v1/studio/content-reports"] = () =>
      Response.json(
        status === "open"
          ? [
              {
                id: reportId,
                itemId: ITEM.id,
                itemVersionId: ITEM.latest.id,
                itemKind: "question",
                itemTitle: "Sets basics",
                versionNo: 1,
                reason: "wrong_answer",
                note: "Option B should be 5",
                status: "open",
                resolvedBy: null,
                resolvedAt: null,
                createdAt: NOW,
              },
            ]
          : [],
      );
    routes[`PATCH /v1/studio/content-reports/${reportId}`] = () => {
      status = "resolved";
      return Response.json({
        id: reportId,
        itemId: ITEM.id,
        itemVersionId: ITEM.latest.id,
        itemKind: "question",
        itemTitle: "Sets basics",
        versionNo: 1,
        reason: "wrong_answer",
        note: "Option B should be 5",
        status: "resolved",
        resolvedBy: ME.id,
        resolvedAt: NOW,
        createdAt: NOW,
      });
    };

    const user = userEvent.setup();
    render(<App initialPath="/mistakes" />);
    expect(await screen.findByRole("heading", { name: "Mistake reports" })).toBeTruthy();
    expect(await screen.findByText("Wrong answer")).toBeTruthy();
    expect(screen.getByText("Option B should be 5")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Resolve" }));
    expect(await screen.findByText("No reports in this view")).toBeTruthy();
  });

  it("shows a friendly page for an address Studio doesn't have", async () => {
    signedIn = true;
    render(<App initialPath="/items?kind=document" />);
    expect(await screen.findByRole("heading", { name: "Page not found" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Go to the dashboard" }).getAttribute("href")).toBe("/");
  });

  it("opens Cmd+K quick jump, respects role permissions, filters and navigates", async () => {
    signedIn = true;
    const user = userEvent.setup();
    render(<App initialPath="/" />);
    expect(await screen.findByRole("heading", { name: /Asha$/ })).toBeTruthy();

    await user.keyboard("{Control>}k{/Control}");
    const dialog = await screen.findByRole("dialog", { name: "Quick jump" });
    expect(within(dialog).queryByText("Staff & Roles")).toBeNull();
    expect(within(dialog).queryByText("Review queue")).toBeNull();
    expect(within(dialog).getByText("Bulk upload PDFs")).toBeTruthy();

    const input = within(dialog).getByLabelText("Jump to a page or action");
    await user.type(input, "curr");
    await user.keyboard("{Enter}");
    expect(await screen.findByRole("heading", { name: "Curriculum" })).toBeTruthy();
  });

  it("queues multiple PDFs and uploads them into document items", async () => {
    signedIn = true;
    const assetId = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
    const itemId = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
    const versionId = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";
    routes["POST /v1/studio/media/documents"] = () =>
      Response.json({
        id: assetId,
        kind: "document",
        status: "ready",
        bytes: 4096,
        width: null,
        height: null,
        pages: 4,
        createdBy: ME.id,
        createdAt: NOW,
      });
    routes["POST /v1/studio/items"] = () =>
      Response.json(
        {
          id: versionId,
          itemId,
          versionNo: 1,
          state: "draft",
          authorId: ME.id,
          createdAt: NOW,
          body: {},
          answer: null,
          meta: {},
          submittedAt: null,
          publishedAt: null,
          updatedAt: NOW,
        },
        { status: 201 },
      );
    routes[`PATCH /v1/studio/versions/${versionId}`] = (init) => {
      const patch = JSON.parse(String(init?.body));
      return Response.json({
        id: versionId,
        itemId,
        versionNo: 1,
        state: "draft",
        authorId: ME.id,
        createdAt: NOW,
        body: patch.body ?? {},
        answer: null,
        meta: patch.meta ?? {},
        submittedAt: null,
        publishedAt: null,
        updatedAt: NOW,
      });
    };

    const user = userEvent.setup();
    const { container } = render(<App initialPath="/import" />);
    expect(await screen.findByRole("heading", { name: "Import questions" })).toBeTruthy();
    await user.click(screen.getByRole("tab", { name: "PDF documents" }));
    expect(await screen.findByRole("heading", { name: "Bulk upload PDFs" })).toBeTruthy();

    const pdfInput = container.querySelector('input[type="file"][accept*="pdf"]') as HTMLInputElement;
    await user.upload(
      pdfInput,
      new File(["%PDF-1.4 mock"], "class-10-science-notes.pdf", { type: "application/pdf" }),
    );

    const titleInput = (await screen.findByLabelText(
      "Title for class-10-science-notes.pdf",
    )) as HTMLInputElement;
    expect(titleInput.value).toBe("Class 10 science notes");

    await user.click(screen.getByRole("button", { name: "Upload 1 PDF" }));
    expect(await screen.findByText("1 uploaded")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Class 10 science notes" }).getAttribute("href")).toBe(
      `/items/${itemId}`,
    );
  });

  it("cycles Light and Dark theme from the Studio sign-in screen", async () => {
    delete document.documentElement.dataset.theme;
    const user = userEvent.setup();
    render(<App initialPath="/sign-in" />);
    const toggle = await screen.findByRole("button", { name: /Theme:/i });
    await user.click(toggle);
    expect(document.documentElement.dataset.theme).toBe("light");
    await user.click(toggle);
    expect(document.documentElement.dataset.theme).toBe("dark");
  });

  it("filters Studio review queue items by title and author name", async () => {
    signedIn = true;
    const reviewerId = "99999999-9999-4999-8999-999999999998";
    const s1 = {
      ...ITEM,
      id: "22222222-2222-4222-8222-222222222221",
      latest: { ...ITEM.latest, title: "Optics ray diagram", authorId: ME.id, state: "in_review" },
    };
    const s2 = {
      ...ITEM,
      id: "22222222-2222-4222-8222-222222222229",
      latest: {
        ...ITEM.latest,
        title: "Trigonometry identity",
        authorId: "88888888-8888-4888-8888-888888888881",
        state: "in_review",
      },
    };
    routes["GET /v1/studio/me"] = () =>
      Response.json({ id: reviewerId, name: "Ramesh", email: "ramesh@example.com", roles: ["reviewer"] });
    routes["GET /v1/studio/staff"] = () =>
      Response.json([
        { id: ME.id, name: "Asha", roles: ["author"] },
        { id: "88888888-8888-4888-8888-888888888881", name: "Bikash", roles: ["author"] },
      ]);
    routes["GET /v1/studio/review-queue"] = () => Response.json([s1, s2]);

    const user = userEvent.setup();
    render(<App initialPath="/review" />);
    expect(await screen.findByText("Optics ray diagram")).toBeTruthy();
    expect(screen.getByText("Trigonometry identity")).toBeTruthy();

    const filterInput = screen.getByLabelText("Filter queue by title or author");
    await user.type(filterInput, "bikash");
    expect(screen.queryByText("Optics ray diagram")).toBeNull();
    expect(screen.getByText("Trigonometry identity")).toBeTruthy();
    expect(screen.getByText("Showing 1 of 2 waiting")).toBeTruthy();
  });
});

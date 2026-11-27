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

beforeEach(() => {
  localStorage.clear();
  signedIn = false;
  routes = {
    "GET /v1/studio/me": () =>
      signedIn
        ? Response.json(ME)
        : Response.json(
            { type: "about:blank", title: "Sign-in required", status: 401, code: "unauthorized" },
            { status: 401 },
          ),
    "POST /v1/auth/sign-in/email": (init) => {
      const body = JSON.parse(String(init?.body));
      if (body.password !== "correct-password")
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
    expect(await screen.findByRole("heading", { name: "Sign in to Studio" })).toBeTruthy();

    await user.type(screen.getByLabelText("Email"), "asha@example.com");
    await user.type(screen.getByLabelText("Password"), "wrong-password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect((await screen.findByRole("alert")).textContent).toContain("Invalid email or password");
  });

  it("signs in and lands on home with counts and work to continue", async () => {
    const user = userEvent.setup();
    render(<App initialPath="/sign-in" />);
    await user.type(await screen.findByLabelText("Email"), "asha@example.com");
    await user.type(screen.getByLabelText("Password"), "correct-password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    expect(await screen.findByRole("heading", { name: /Asha$/ })).toBeTruthy();
    expect(await screen.findByText("Continue where you left off")).toBeTruthy();
    expect(await screen.findAllByText("Sets basics")).not.toHaveLength(0);
    // Authors do not see the review queue or team reports.
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).queryByText("Review")).toBeNull();
    expect(within(nav).queryByText("Contributions")).toBeNull();
    expect(within(nav).getByText("Import")).toBeTruthy();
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
});

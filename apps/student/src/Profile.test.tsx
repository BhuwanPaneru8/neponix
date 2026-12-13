import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App.js";
import { initialsOf } from "./lib/people.js";
import { reloadPractice } from "./lib/practice.js";
import { reloadPrefs } from "./lib/prefs.js";
import { setServerRenderedPath } from "./lib/title.js";
import { districtName, formatMobile } from "./pages/Me.js";

/** The learner's profile (D-136). */
const curriculum = "00000000-0000-4000-8000-000000000001";
const baseProfile = {
  name: "Asha Thapa",
  email: "asha@example.com",
  emailVerified: true,
  phoneNumber: "+9779800000001",
  memberSince: "2026-11-01T00:00:00.000Z",
  schoolName: null as string | null,
  districtCode: null as string | null,
  signInMethods: ["password"] as string[],
};

let calls: { method: string; url: string; body: unknown }[];
let profile: typeof baseProfile;

function stubFetch() {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string, init?: RequestInit) => {
      const method = init?.method ?? "GET";
      const body = init?.body ? JSON.parse(String(init.body)) : undefined;
      calls.push({ method, url: input, body });
      if (input === "/v1/auth/get-session")
        return Response.json({
          user: { id: "u1", name: profile.name, email: profile.email, phoneNumber: profile.phoneNumber },
        });
      if (input === "/v1/catalog")
        return Response.json({
          programs: [
            {
              id: "p",
              code: "see-grade-10",
              nameNe: "एसईई",
              nameEn: "SEE Grade 10",
              curriculumId: curriculum,
              versionLabel: "CDC-2078",
            },
          ],
        });
      if (input === `/v1/curricula/${curriculum}/outline`)
        return Response.json({ program: {}, subjects: [] });
      if (input === "/v1/me/profile" && method === "GET") return Response.json(profile);
      if (input === "/v1/me/profile" && method === "PATCH") {
        if (body.phoneNumber === "9700000000")
          return Response.json({ code: "invalid_phone_number" }, { status: 400 });
        profile = {
          ...profile,
          name: body.name,
          phoneNumber: `+977${String(body.phoneNumber).replace(/\D/g, "").slice(-10)}`,
          schoolName: body.schoolName || null,
          districtCode: body.districtCode || null,
        };
        return Response.json(profile);
      }
      if (input === "/v1/auth/change-password")
        return body.currentPassword === "old-password-123"
          ? Response.json({ token: "t" })
          : Response.json({ code: "INVALID_PASSWORD", message: "Invalid password" }, { status: 400 });
      if (input === "/v1/auth/email-otp/request-password-reset") return Response.json({ success: true });
      return Response.json({ title: "Not found" }, { status: 404 });
    }),
  );
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(
    "learn.prefs.v1",
    JSON.stringify({
      version: 1,
      onboarded: true,
      locale: "en",
      curriculumId: curriculum,
      subjects: [],
      doneTopics: ["a", "b", "c"],
      school: "Typed before signing in",
    }),
  );
  reloadPrefs();
  reloadPractice();
  calls = [];
  profile = { ...baseProfile };
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  stubFetch();
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("profile helpers", () => {
  it("shows initials, Nepali mobiles and district names the way people write them", () => {
    expect(initialsOf("Asha Kumari Thapa")).toBe("AT");
    expect(initialsOf("asha")).toBe("A");
    expect(initialsOf("  ")).toBe("?");
    expect(formatMobile("+9779812345678")).toBe("+977 981-2345678");
    expect(formatMobile(null)).toBeNull();
    expect(districtName("kaski")).toBe("Kaski");
    expect(districtName("nowhere")).toBeNull();
  });
});

describe("the signed-in profile (D-136)", () => {
  it("leads with who the learner is, their class and honest numbers", async () => {
    render(<App initialPath="/me" />);
    expect(await screen.findByRole("heading", { level: 1, name: "Asha Thapa" })).toBeTruthy();
    expect(await screen.findByText("Class 10 · SEE")).toBeTruthy();
    expect(await screen.findByText(/^Member since /)).toBeTruthy();
    const topics = screen.getByText("Topics finished").parentElement as HTMLElement;
    expect(within(topics).getByText("3")).toBeTruthy();
    const details = screen.getByRole("region", { name: "Personal details" });
    expect(await within(details).findByText("+977 980-0000001")).toBeTruthy();
    expect(within(details).getByText("Verified")).toBeTruthy();
    expect(within(details).getAllByText("Not added")).toHaveLength(2);
  });

  it("edits the details in place, keeps the email fixed, and offers what was typed on this phone", async () => {
    const user = userEvent.setup();
    render(<App initialPath="/me" />);
    const details = await screen.findByRole("region", { name: "Personal details" });
    await user.click(await within(details).findByRole("button", { name: "Edit" }));
    expect(within(details).getByDisplayValue("asha@example.com")).toHaveProperty("readOnly", true);
    const school = within(details).getByRole("textbox", { name: /School name/ });
    expect(school).toHaveProperty("value", "Typed before signing in");

    const phone = within(details).getByRole("textbox", { name: /Mobile number/ });
    await user.clear(phone);
    await user.type(phone, "123");
    await user.click(within(details).getByRole("button", { name: "Save changes" }));
    expect(within(details).getByRole("alert").textContent).toMatch(/valid mobile/i);
    expect(calls.some((c) => c.method === "PATCH")).toBe(false);

    await user.clear(phone);
    await user.type(phone, "9812345678");
    await user.clear(school);
    await user.type(school, "Shree Janata School");
    await user.selectOptions(within(details).getByRole("combobox", { name: /District/ }), "kaski");
    await user.click(within(details).getByRole("button", { name: "Save changes" }));

    expect(await within(details).findByText("Your profile is saved.")).toBeTruthy();
    expect(within(details).getByText("Shree Janata School")).toBeTruthy();
    expect(within(details).getByText("Kaski")).toBeTruthy();
    expect(calls.find((c) => c.method === "PATCH")?.body).toEqual({
      name: "Asha Thapa",
      phoneNumber: "9812345678",
      schoolName: "Shree Janata School",
      districtCode: "kaski",
    });
  });

  it("says when the server refuses the mobile number", async () => {
    const user = userEvent.setup();
    render(<App initialPath="/me" />);
    const details = await screen.findByRole("region", { name: "Personal details" });
    await user.click(await within(details).findByRole("button", { name: "Edit" }));
    const phone = within(details).getByRole("textbox", { name: /Mobile number/ });
    await user.clear(phone);
    await user.type(phone, "9700000000");
    await user.click(within(details).getByRole("button", { name: "Save changes" }));
    expect((await within(details).findByRole("alert")).textContent).toMatch(/valid mobile/i);
  });

  it("changes the password only with matching new passwords and the right current one", async () => {
    const user = userEvent.setup();
    render(<App initialPath="/me" />);
    const security = await screen.findByRole("region", { name: "Sign-in and security" });
    await user.click(await within(security).findByRole("button", { name: "Change password" }));
    const current = within(security).getByLabelText("Current password");
    const next = within(security).getByLabelText("New password");
    const again = within(security).getByLabelText("Type the new password again");
    await user.type(current, "wrong-password");
    await user.type(next, "a-new-long-password");
    await user.type(again, "a-different-password");
    const submit = within(security).getAllByRole("button", { name: "Change password" }).at(-1) as HTMLElement;
    await user.click(submit);
    expect(within(security).getByRole("alert").textContent).toBe("The two new passwords don't match.");

    await user.clear(again);
    await user.type(again, "a-new-long-password");
    await user.click(submit);
    expect((await within(security).findByRole("alert")).textContent).toBe(
      "Your current password isn't right.",
    );

    await user.clear(current);
    await user.type(current, "old-password-123");
    await user.click(submit);
    expect(await within(security).findByText(/Other devices have been signed out/)).toBeTruthy();
    expect(
      calls.find(
        (c) =>
          c.url === "/v1/auth/change-password" &&
          (c.body as { currentPassword: string }).currentPassword === "old-password-123",
      )?.body,
    ).toMatchObject({
      newPassword: "a-new-long-password",
      revokeOtherSessions: true,
    });
  });

  it("lets a Google-only learner set a password by email code, and explains why delete needs one", async () => {
    profile = { ...baseProfile, signInMethods: ["google"] };
    const user = userEvent.setup();
    render(<App initialPath="/me" />);
    const security = await screen.findByRole("region", { name: "Sign-in and security" });
    expect(await within(security).findByText("Connected")).toBeTruthy();
    expect(within(security).getByText("No password yet")).toBeTruthy();
    expect(within(security).getByRole("button", { name: "Delete my account" })).toHaveProperty(
      "disabled",
      true,
    );
    await user.click(within(security).getByRole("button", { name: "Set a password" }));
    expect(await within(security).findByText(/asha@example.com/, { selector: "[role=status]" })).toBeTruthy();
    expect(calls.some((c) => c.url === "/v1/auth/email-otp/request-password-reset")).toBe(true);
    expect(within(security).getByLabelText("6-digit code")).toBeTruthy();
  });
});

describe("the guest profile", () => {
  it("keeps school and district on this phone and invites the learner to keep their work", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string) => {
        if (input === "/v1/auth/get-session") return Response.json(null);
        if (input === "/v1/catalog") return Response.json({ programs: [] });
        return Response.json({ title: "Not found" }, { status: 404 });
      }),
    );
    render(<App initialPath="/me" />);
    expect(await screen.findByRole("heading", { level: 1, name: "Your profile" })).toBeTruthy();
    const details = screen.getByRole("region", { name: "Personal details" });
    expect(within(details).getByText(/Saved on this phone only/)).toBeTruthy();
    expect(screen.getAllByRole("link", { name: "Create account" })[0]?.getAttribute("href")).toBe(
      "/account?mode=signup",
    );
  });
});

describe("the sign-in form", () => {
  it("names every field for screen readers, including the password beside its reset link", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string) => {
        if (input === "/v1/auth/get-session") return Response.json(null);
        if (input === "/v1/catalog") return Response.json({ programs: [] });
        if (input === "/v1/auth-options") return Response.json({ google: true });
        return Response.json({ title: "Not found" }, { status: 404 });
      }),
    );
    // The server sends private pages with the site's generic head; the tab still says what this is.
    setServerRenderedPath("/account");
    render(<App initialPath="/account" />);
    expect(await screen.findByRole("heading", { level: 1, name: "Sign in to Neponix" })).toBeTruthy();
    await waitFor(() => expect(document.title).toBe("Sign in · Neponix"));
    setServerRenderedPath(null);
    expect((screen.getByLabelText("Email") as HTMLInputElement).type).toBe("email");
    expect((screen.getByLabelText("Password") as HTMLInputElement).type).toBe("password");
    expect(screen.getByRole("button", { name: "Forgot password?" })).toBeTruthy();
  });
});

describe("the privacy page (D-160)", () => {
  it("says what is kept, who handles it, how to reach us and when it last changed", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string) => {
        if (input === "/v1/auth/get-session") return Response.json(null);
        if (input === "/v1/catalog") return Response.json({ programs: [] });
        return Response.json({ title: "Not found" }, { status: 404 });
      }),
    );
    render(<App initialPath="/privacy" />);
    expect(await screen.findByRole("heading", { level: 1, name: "Privacy" })).toBeTruthy();
    for (const heading of [
      "With an account",
      "Signing in with Google",
      "Where it is kept",
      "Cookies and tracking",
      "Questions about your data",
    ]) {
      expect(screen.getByRole("heading", { level: 2, name: heading })).toBeTruthy();
    }
    expect(screen.getByText(/mobile number and birth year/)).toBeTruthy();
    expect(screen.getByText(/Profile → Sign-in and security/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "contact.neponix@gmail.com" }).getAttribute("href")).toBe(
      "mailto:contact.neponix@gmail.com",
    );
    expect(screen.getByText(/^Last updated/)).toBeTruthy();
  });
});

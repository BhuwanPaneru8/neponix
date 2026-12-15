import { createHash } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import postgres from "postgres";
import { e2eDatabaseUrl } from "./env.js";

/**
 * Skips onboarding by storing finished preferences, as a returning learner's phone would have.
 * The interface is English only (D-130); lessons stay readable in Nepali and English.
 */
async function returningLearner(page: Page) {
  await page.addInitScript(() => {
    if (!localStorage.getItem("learn.prefs.v1")) {
      localStorage.setItem(
        "learn.prefs.v1",
        JSON.stringify({ version: 1, onboarded: true, locale: "en", subjects: [], doneTopics: [] }),
      );
    }
  });
}

/** Class 10 → Compulsory Mathematics → the first lesson, the way a learner gets there (D-130). */
async function openVennLesson(page: Page) {
  await page.goto("/classes/see-grade-10");
  await page
    .getByRole("link", { name: /Compulsory Mathematics/ })
    .first()
    .click();
  await expect(page.getByRole("heading", { level: 1, name: "Compulsory Mathematics" })).toBeVisible();
  // A subject opens on its PDF notes; the lessons are under Digital notes (D-161).
  await page
    .getByRole("navigation", { name: /Ways to study/ })
    .getByRole("link", { name: /Digital notes/ })
    .click();
  await expect(page).toHaveURL(/\?view=digital$/);
  await page.getByRole("link", { name: "Venn diagrams" }).first().click();
  await expect(page.getByRole("heading", { level: 1, name: "Venn diagrams" })).toBeVisible();
}

test("J-A: first visit to the first lesson, without an account", async ({ page }) => {
  const started = Date.now();
  await page.goto("/");
  // Visitors see what Neponix is, and reach a lesson without any setup (D-067, D-130).
  await expect(
    page.getByRole("heading", { level: 1, name: "Notes, practice and model papers for Class 10, 11 and 12" }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: /^Class 10/ })
    .first()
    .click();
  await expect(page.getByRole("heading", { level: 1, name: "Class 10" })).toBeVisible();
  await page
    .getByRole("link", { name: /Compulsory Mathematics/ })
    .first()
    .click();
  await page
    .getByRole("navigation", { name: /Ways to study/ })
    .getByRole("link", { name: /Digital notes/ })
    .click();
  await page.getByRole("link", { name: "Venn diagrams" }).first().click();

  await expect(page.getByRole("heading", { level: 1, name: "Venn diagrams" })).toBeVisible();
  await expect(page.getByText(/A Venn diagram shows sets/)).toBeVisible();
  await expect(page.locator(".katex").first()).toBeVisible();
  // Under two minutes from first open to reading (time-to-first-lesson; the target is ≤2 min to practice).
  expect(Date.now() - started).toBeLessThan(120_000);

  await page.getByRole("button", { name: "Show the solution" }).click();
  await expect(page.getByRole("button", { name: "Show the solution" })).toHaveCount(0);

  await page.getByRole("button", { name: "I've finished this topic" }).click();
  await expect(page.getByRole("button", { name: "Finished" })).toBeVisible();
  await page.getByRole("link", { name: /Next/ }).last().click();
  await expect(page.getByRole("heading", { level: 1, name: "Problems with two sets" })).toBeVisible();

  await page.getByRole("link", { name: "Neponix, Home" }).first().click();
  await expect(page.getByRole("link", { name: /Continue/ }).first()).toContainText("Problems with two sets");
});

test("lessons can be read in either language", async ({ page }) => {
  await returningLearner(page);
  await openVennLesson(page);
  await expect(page.getByText(/A Venn diagram shows sets/)).toBeVisible();
  await page.getByRole("button", { name: "नेपाली", exact: true }).click();
  await expect(page.getByText(/भेन चित्रले समूहहरूलाई/)).toBeVisible();
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByText(/A Venn diagram shows sets/)).toBeVisible();
});

test("H-01: a mistake report reaches the database, linked to the version on screen", async ({ page }) => {
  await returningLearner(page);
  const sql = postgres(e2eDatabaseUrl, { max: 1 });
  const before = (await sql`select count(*)::int as n from content_reports`)[0]?.n ?? 0;

  await openVennLesson(page);
  await page.getByRole("button", { name: "Report a mistake" }).first().click();
  const sheet = page.getByRole("dialog");
  await sheet.getByText("It's hard to understand").click();
  await sheet.getByLabel(/More detail/).fill("The second list item is confusing");
  await sheet.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("Thank you! Our teachers will check this and fix it.")).toBeVisible();

  const rows = await sql`select reason, note from content_reports order by created_at desc limit 1`;
  const after = (await sql`select count(*)::int as n from content_reports`)[0]?.n ?? 0;
  await sql.end();
  expect(after).toBe(before + 1);
  expect(rows[0]).toEqual({ reason: "unclear", note: "The second list item is confusing" });
});

test("P-01–P-05: a practice session with feedback, self-marking, results and mistakes", async ({ page }) => {
  await returningLearner(page);
  await openVennLesson(page);
  await page.getByRole("link", { name: /Practise.*3 questions/ }).click();

  await expect(page.getByText("Question 1 of 3")).toBeVisible();
  await expect(page.getByRole("navigation")).toHaveCount(0); // focus mode: no site menus
  await page.getByRole("radio", { name: /21/ }).check({ force: true });
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/The 4 in both were counted twice/)).toBeVisible();
  await page.getByRole("button", { name: /Next question/ }).click();

  await page.getByLabel("Your answer").fill("Empty Set.");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Correct!")).toBeVisible();
  await page.getByRole("button", { name: /Next question/ }).click();

  await page.getByRole("button", { name: "Show the model answer" }).click();
  await page.getByText("Correct answer: 23 students").click();
  await page.getByRole("button", { name: "Save my marks (1/2)" }).click();
  await page.getByRole("button", { name: /See results/ }).click();

  await expect(page.getByRole("heading", { name: "Practice complete" })).toBeVisible();
  await expect(page.getByText("1 of 2 correct")).toBeVisible();
  await expect(page.getByText(/Self-marked · 1 of 2 marks/)).toBeVisible();

  await page.getByRole("link", { name: /Try my mistakes again/ }).click();
  await expect(page.getByText("Question 1 of 2")).toBeVisible();
  await page.getByRole("button", { name: "Close" }).click();
  await page.goto("/tests");
  await expect(page.getByText("2 questions to try again", { exact: true })).toBeVisible();
});

test("D-050: a lesson opened once can be read again offline", async ({ page, context }) => {
  await returningLearner(page);
  await page.goto("/");
  // Wait until the service worker controls the page, then open the lesson so it is cached.
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await openVennLesson(page);
  await expect(page.getByText(/A Venn diagram shows sets/)).toBeVisible();
  await expect(page.locator(".katex").first()).toBeVisible();
  const lessonUrl = page.url();

  await context.setOffline(true);
  await page.goto(lessonUrl);
  await expect(
    page.getByText("You're offline. Only pages you've opened before are available."),
  ).toBeVisible();
  await expect(page.getByText(/A Venn diagram shows sets/)).toBeVisible();
  await expect(page.locator(".katex").first()).toBeVisible();
  await context.setOffline(false);
});

test("D-156: a first visit caches only what it loaded, not the whole app", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => navigator.serviceWorker.ready);
  const cached = await page.evaluate(async () => {
    const keys = await (await caches.open("assets-v1")).keys();
    return keys.map((k) => new URL(k.url).pathname);
  });
  // The entry scripts, styles and font are kept for next time; the PDF reader and maths fonts are not.
  expect(cached.some((p) => p.endsWith(".css"))).toBe(true);
  expect(cached.some((p) => /\/pdf-[^/]+\.js$/.test(p))).toBe(false);
  expect(cached.some((p) => p.includes("KaTeX"))).toBe(false);
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`key screens have no serious accessibility problems (WCAG 2.2 AA, ${colorScheme})`, async ({
    page,
  }) => {
    // About twenty screens, each measured by axe: more than the default 30 seconds on a slow machine.
    test.setTimeout(120_000);
    // Reduced motion: the app switches animations off, so axe measures final colours, not a fade-in.
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    // The Content-Security-Policy (D-079) must not block anything the app itself uses.
    const blocked: string[] = [];
    page.on("console", (msg) => {
      if (/Content Security Policy/i.test(msg.text())) blocked.push(msg.text());
    });
    await returningLearner(page);
    // Light is the default whatever the device says (D-163); dark is the choice made in Profile.
    if (colorScheme === "dark") {
      await page.addInitScript(() => {
        const prefs = JSON.parse(localStorage.getItem("learn.prefs.v1") ?? "{}");
        localStorage.setItem("learn.prefs.v1", JSON.stringify({ ...prefs, theme: "dark" }));
      });
    }
    const check = async (name: string) => {
      // Nothing may be wider than the phone: sideways scrolling breaks reading and the fixed bars.
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `${name}: page is ${overflow}px wider than the screen`).toBeLessThanOrEqual(0);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(
        serious.map(
          (v) =>
            `${name}: ${v.id} ${v.help} → ${v.nodes.map((n) => `${n.target.join(" ")} ${n.failureSummary ?? ""}`).join(" | ")}`,
        ),
      ).toEqual([]);
    };

    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await check("home");
    await page.goto("/classes/see-grade-10");
    await expect(page.getByRole("heading", { level: 1, name: "Class 10" })).toBeVisible();
    await check("class hub");
    await page
      .getByRole("link", { name: /Compulsory Mathematics/ })
      .first()
      .click();
    await expect(page.getByRole("heading", { level: 1, name: "Compulsory Mathematics" })).toBeVisible();
    await check("subject");
    for (const tab of ["Model papers", "Practice & tests", "Digital notes"]) {
      const tabs = page.getByRole("navigation", { name: /Ways to study/ });
      await tabs.getByRole("link", { name: new RegExp(tab) }).click();
      await expect(tabs.getByRole("link", { name: new RegExp(tab) })).toHaveAttribute("aria-current", "page");
      await check(`subject: ${tab}`);
    }
    await page.getByRole("link", { name: "Venn diagrams" }).first().click();
    await expect(page.locator(".katex").first()).toBeVisible();
    await check("lesson");
    await page.getByRole("link", { name: /Practise.*3 questions/ }).click();
    await expect(page.getByText("Question 1 of 3")).toBeVisible();
    await check("practice question");
    await page.getByRole("radio").first().check({ force: true });
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.locator(".feedback")).toBeVisible();
    await check("practice feedback");
    await page.goto("/me");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await check("me");
    await page.goto("/account");
    await expect(page.getByRole("heading", { level: 1, name: "Sign in to Neponix" })).toBeVisible();
    await check("sign in");
    await page.goto("/account?mode=signup");
    await expect(page.getByRole("heading", { level: 1, name: "Create your account" })).toBeVisible();
    await check("create account");
    await page.goto("/progress");
    await check("progress");
    await page.goto("/tests");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await check("tests");
    await page.goto("/exams");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await check("exams");
    await page.goto("/model-papers");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await check("model papers");
    await page.goto("/search?q=sets");
    await expect(page.getByText(/result/).first()).toBeVisible();
    // The chapter's formula sheet is found too, from the real API (D-085).
    await expect(page.locator("main a[href^='/files/']").first()).toBeVisible();
    await check("search");
    // The chapter page (D-075), reached from its search result.
    await page.locator("main a[href^='/chapters/']").first().click();
    await expect(page.getByRole("heading", { level: 1, name: "Sets" })).toBeVisible();
    await check("chapter page");
    const chapterTabs = page.getByRole("navigation", { name: "Ways to study this chapter" });
    for (const tab of ["Digital notes", "Practice & tests"]) {
      await chapterTabs.getByRole("link", { name: new RegExp(tab) }).click();
      await check(`chapter: ${tab}`);
    }
    // Back returns to the previous tab: each tab is its own address (D-161).
    await page.goBack();
    await expect(chapterTabs.getByRole("link", { name: /Digital notes/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await chapterTabs.getByRole("link", { name: /PDF notes/ }).click();
    // The PDF reader (D-134) over the chapter page, and the PDF really served as a PDF.
    const fileHref = (await page.locator("main a[href^='/files/']").first().getAttribute("href")) ?? "";
    await page.locator("main a[href^='/files/']").first().click();
    const reader = page.getByRole("dialog");
    await expect(reader).toBeVisible();
    await expect(reader.locator(".pdf__page canvas").first()).toBeVisible();
    await check("pdf reader");
    const download = reader.locator("a[download]").first();
    const file = await page.request.get((await download.getAttribute("href")) ?? "");
    expect(file.status()).toBe(200);
    expect(file.headers()["content-type"]).toBe("application/pdf");
    await page.keyboard.press("Escape");
    await expect(reader).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1, name: "Sets" })).toBeVisible();
    // The file's own page (D-083): opened from a link it starts in the reader; closing shows the page.
    await page.goto(fileHref);
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("heading", { level: 1, name: /formula sheet/i })).toBeVisible();
    await check("file page");
    await page.goto("/blog");
    await expect(page.getByRole("heading", { level: 1, name: "Study guides and exam tips" })).toBeVisible();
    await check("blog");
    await page
      .getByRole("link", { name: /How to Get A\+ in SEE/ })
      .first()
      .click();
    await expect(page.getByRole("heading", { level: 1, name: /How to Get A\+ in SEE/ })).toBeVisible();
    await check("blog post");
    await page.goto("/privacy");
    await check("privacy");
    await page.goto("/gpa-calculator");
    await check("gpa calculator");
    await page.goto("/exam-calendar");
    await check("exam calendar");
    // The visitor landing page.
    await page.evaluate(() => {
      const prefs = JSON.parse(localStorage.getItem("learn.prefs.v1") ?? "{}");
      localStorage.setItem("learn.prefs.v1", JSON.stringify({ ...prefs, onboarded: false }));
    });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await check("landing");
    expect(blocked, "the Content-Security-Policy blocked something").toEqual([]);
  });
}

test("M5: downloads a chapter pack and reads its lesson offline", async ({ page, context }) => {
  await returningLearner(page);
  await page.goto("/");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();

  await openVennLesson(page);
  const lessonHref = new URL(page.url()).pathname;
  await page.getByRole("link", { name: "Sets" }).first().click();
  await expect(page.getByRole("heading", { level: 1, name: "Sets" })).toBeVisible();
  const chapterHref = new URL(page.url()).pathname;
  // Saving a chapter also brings down the rest of the app for offline use (D-156).
  await page.getByRole("button", { name: "Save offline" }).first().click();
  await expect(page.getByText(/Offline · \d+ KB/).first()).toBeVisible();

  await page.goto("/me");
  await expect(page.getByRole("heading", { name: "Downloaded chapters" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Sets/ }).first()).toBeVisible();

  await context.setOffline(true);
  await page.goto(lessonHref);
  await expect(
    page.getByText("You're offline. Only pages you've opened before are available."),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 1, name: "Venn diagrams" })).toBeVisible();
  await expect(page.locator(".katex").first()).toBeVisible();
  // The chapter page is rebuilt from the downloaded pack (D-075).
  await page.goto(`${chapterHref}?view=digital`);
  await expect(page.getByRole("heading", { level: 1, name: "Sets" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Key points" })).toBeVisible();
  await context.setOffline(false);
});

test("M6: creates an under-16 learner account with guardian consent and syncs progress", async ({ page }) => {
  await returningLearner(page);
  const email = `learner-${Date.now()}@example.com`;
  await page.goto("/me");
  await page.getByRole("link", { name: "Create account" }).first().click();
  await expect(page).toHaveURL(/\/account\?mode=signup$/);

  await page.getByLabel("Full name").fill("Ramesh Adhikari");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel(/Mobile number/).fill("9800000000");
  await page.getByLabel(/^Password/).fill("student-pass-1234");
  await page.getByLabel(/Birth year/).fill("2012");

  const consentBox = page.getByRole("checkbox");
  await expect(consentBox).toBeVisible();
  await page.locator("form").getByRole("button", { name: "Create account" }).click();
  await expect(page.getByText("Parent or guardian consent is required for learners under 16.")).toBeVisible();

  await consentBox.check();
  await page.locator("form").getByRole("button", { name: "Create account" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Check your email" })).toBeVisible();
  await expect(page).toHaveTitle("Check your email · Neponix");

  // Development only logs the emailed code (D-131); the test sets a code of its own instead. The
  // auth library keeps only the code's SHA-256 (base64url) and the attempts so far.
  const code = "246810";
  const sql = postgres(e2eDatabaseUrl, { max: 1 });
  const hash = createHash("sha256").update(code).digest("base64url");
  const updated = await sql`
    update verifications set value = ${`${hash}:0`}
    where identifier = ${`email-verification-otp-${email}`}`;
  await sql.end();
  expect(updated.count).toBe(1);
  await page.getByLabel("6-digit code").fill(code);
  await page.getByRole("button", { name: "Confirm email" }).click();

  await expect(page).toHaveURL(/\/me$/);
  await expect(page.getByRole("heading", { level: 1, name: "Ramesh Adhikari" })).toBeVisible();
  await expect(page.getByText(email).first()).toBeVisible();

  // Learner sessions are never granted Studio roles.
  const studioCheck = await page.request.get("/v1/studio/me");
  expect(studioCheck.status()).toBe(403);
});

test("D-113: sets weekly learning goal in Me and tracks completed work on Home and Progress", async ({
  page,
}) => {
  await returningLearner(page);
  await page.goto("/me");

  const goalSettings = page.getByRole("group", { name: "Weekly target" });
  await expect(goalSettings.getByRole("button", { name: "25 / week", pressed: true })).toBeVisible();
  await goalSettings.getByRole("button", { name: "15 / week" }).click();
  await expect(goalSettings.getByRole("button", { name: "15 / week", pressed: true })).toBeVisible();

  await openVennLesson(page);
  await page.getByRole("button", { name: "I've finished this topic" }).click();
  await expect(page.getByRole("button", { name: "Finished" })).toBeVisible();

  await page.getByRole("link", { name: "Neponix, Home" }).first().click();
  const homeGoal = page.getByRole("region", { name: "Weekly goal" });
  await expect(homeGoal.getByText("1 of 15 this week")).toBeVisible();
  await expect(homeGoal.getByText("0 questions · 1 topic")).toBeVisible();
  await expect(homeGoal.getByText("14 left this week")).toBeVisible();

  await page.goto("/progress");
  const progressGoal = page.getByRole("region", { name: "Weekly goal" });
  await expect(progressGoal.getByText("1 of 15 this week")).toBeVisible();
});

test("D-162: the blog is in the menu, and each guide leads into the matching resources", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.locator(".mobile-menu").getByRole("link", { name: "Blog", exact: true }).click();
  await expect(page).toHaveURL(/\/blog$/);
  await page
    .getByRole("link", { name: /SEE Compulsory Maths/ })
    .first()
    .click();
  await expect(page.getByRole("heading", { level: 1, name: /SEE Compulsory Maths/ })).toBeVisible();
  // Its maths is drawn, and its quicklinks point at the live Class 10 maths pages (D-161 tabs).
  await expect(page.locator(".katex").first()).toBeVisible();
  const links = page.getByRole("region", { name: "Continue on Neponix" });
  await links.getByRole("link", { name: /Compulsory Maths digital notes/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Compulsory Mathematics" })).toBeVisible();
  await expect(page).toHaveURL(/\?view=digital$/);
});

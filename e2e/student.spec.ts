import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import postgres from "postgres";
import { e2eDatabaseUrl } from "./env.js";

/** Skips onboarding by storing finished preferences, as a returning learner's phone would have. */
async function returningLearner(page: Page, locale: "ne" | "en" = "ne") {
  await page.addInitScript((lang) => {
    if (!localStorage.getItem("learn.prefs.v1")) {
      localStorage.setItem(
        "learn.prefs.v1",
        JSON.stringify({ version: 1, onboarded: true, locale: lang, subjects: [], doneTopics: [] }),
      );
    }
  }, locale);
}

/** A bottom-tab link (on a phone the same words also appear in the footer). */
const tab = (page: Page, name: string) => page.locator(".tabbar").getByRole("link", { name, exact: true });

test("J-A: first visit to the first lesson, without an account", async ({ page }) => {
  const started = Date.now();
  await page.goto("/");
  // Visitors see what Neponix is first; personalising is one tap away, never forced (D-067).
  await expect(
    page.getByRole("heading", { level: 1, name: "राम्रोसँग सिक्नुहोस्। अझ धेरै हासिल गर्नुहोस्।" }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: /पढ्न सुरु गर्नुहोस्/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/welcome$/);
  await expect(page.getByRole("heading", { name: "कुन भाषामा पढ्न चाहनुहुन्छ?" })).toBeVisible();
  await expect(page.getByText("खाता बनाउनु पर्दैन।")).toBeVisible();

  await page.getByRole("button", { name: "अगाडि बढ्नुहोस्" }).click();
  await page.getByText("अनिवार्य गणित").click();
  await page.getByRole("button", { name: "अगाडि बढ्नुहोस्" }).click();
  await page.getByRole("button", { name: "पढ्न सुरु गर्नुहोस्" }).click();

  const start = page.getByRole("link", { name: /यहाँबाट सुरु गर्नुहोस्/ });
  await expect(start).toContainText("भेन चित्र");
  await start.click();

  await expect(page.getByRole("heading", { level: 1, name: "भेन चित्र" })).toBeVisible();
  await expect(page.getByText(/भेन चित्रले समूहहरूलाई/)).toBeVisible();
  await expect(page.locator(".katex").first()).toBeVisible();
  // Under two minutes from first open to reading (time-to-first-lesson; the target is ≤2 min to practice).
  expect(Date.now() - started).toBeLessThan(120_000);

  await page.getByRole("button", { name: "हल हेर्नुहोस्" }).click();
  await expect(page.getByText("अंक विभाजन")).toBeVisible();

  await page.getByRole("button", { name: "यो शीर्षक पूरा भयो" }).click();
  await expect(page.getByRole("button", { name: "पूरा भयो" })).toBeVisible();
  await page.getByRole("link", { name: /अर्को शीर्षक/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "दुई समूहका समस्या" })).toBeVisible();

  await tab(page, "गृह").click();
  await expect(page.getByRole("link", { name: /पढाइ जारी राख्नुहोस्/ })).toContainText("दुई समूहका समस्या");
  await expect(page.getByText("१/३ शीर्षक पूरा").first()).toBeVisible();
});

test("the whole app switches to English, and lessons can be read in either language", async ({ page }) => {
  await returningLearner(page);
  await page.goto("/me");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await tab(page, "Subjects").click();
  await expect(page.getByRole("heading", { name: "Subjects" })).toBeVisible();
  await page.getByRole("link", { name: /Compulsory Mathematics/ }).click();
  await page.getByRole("link", { name: "Venn diagrams" }).click();
  await expect(page.getByText(/A Venn diagram shows sets/)).toBeVisible();
  await page.getByRole("button", { name: "नेपाली", exact: true }).click();
  await expect(page.getByText(/भेन चित्रले समूहहरूलाई/)).toBeVisible();
});

test("H-01: a mistake report reaches the database, linked to the version on screen", async ({ page }) => {
  await returningLearner(page, "en");
  const sql = postgres(e2eDatabaseUrl, { max: 1 });
  const before = (await sql`select count(*)::int as n from content_reports`)[0]?.n ?? 0;

  await page.goto("/subjects");
  await page.getByRole("link", { name: /Compulsory Mathematics/ }).click();
  await page.getByRole("link", { name: "Venn diagrams" }).click();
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
  await returningLearner(page, "en");
  await page.goto("/subjects");
  await page.getByRole("link", { name: /Compulsory Mathematics/ }).click();
  await page.getByRole("link", { name: "Venn diagrams" }).click();
  await page.getByRole("link", { name: /Practise/ }).click();

  await expect(page.getByText("Question 1 of 3")).toBeVisible();
  await expect(page.getByRole("navigation")).toHaveCount(0); // focus mode: no tab bar
  await page.getByRole("radio", { name: "21" }).check({ force: true });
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
  await expect(page.locator(".mistakes-card").getByText("2 questions to try again")).toBeVisible();
});

test("D-050: a lesson opened once can be read again offline", async ({ page, context }) => {
  await returningLearner(page, "en");
  await page.goto("/");
  // Wait until the service worker controls the page, then open the lesson so it is cached.
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await page.getByRole("link", { name: /Start here/ }).click();
  await expect(page.getByText(/A Venn diagram shows sets/)).toBeVisible();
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

for (const colorScheme of ["light", "dark"] as const) {
  test(`key screens have no serious accessibility problems (WCAG 2.2 AA, ${colorScheme})`, async ({
    page,
  }) => {
    // About sixteen screens, each measured by axe: more than the default 30 seconds on a slow machine.
    test.setTimeout(90_000);
    // Reduced motion: the app switches animations off, so axe measures final colours, not a fade-in.
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    // The Content-Security-Policy (D-079) must not block anything the app itself uses.
    const blocked: string[] = [];
    page.on("console", (msg) => {
      if (/Content Security Policy/i.test(msg.text())) blocked.push(msg.text());
    });
    await returningLearner(page);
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
    await expect(page.getByRole("link", { name: /यहाँबाट सुरु गर्नुहोस्/ })).toBeVisible();
    await check("home");
    await tab(page, "विषय").click();
    await expect(page.getByRole("heading", { name: "विषयहरू" })).toBeVisible();
    await check("subjects");
    await page.getByRole("link", { name: /अनिवार्य गणित/ }).click();
    await expect(page.getByRole("heading", { name: "अनिवार्य गणित" })).toBeVisible();
    await check("subject");
    await page.getByRole("link", { name: "भेन चित्र" }).click();
    await expect(page.locator(".katex").first()).toBeVisible();
    await check("lesson");
    await tab(page, "म").click();
    await check("me");
    await page.getByRole("link", { name: /साइन इन वा खाता बनाउनुहोस्/ }).click();
    await expect(page.getByRole("heading", { name: "विद्यार्थी खाता" })).toBeVisible();
    await check("account");
    await tab(page, "अभ्यास").click();
    await check("practice tab");
    await page.goto("/progress");
    await check("progress");
    await page.goto("/subjects");
    await page.getByRole("link", { name: /अनिवार्य गणित/ }).click();
    await page.getByRole("link", { name: "भेन चित्र" }).click();
    await page.getByRole("link", { name: /अभ्यास गर्नुहोस्/ }).click();
    await expect(page.getByText("प्रश्न १ / ३")).toBeVisible();
    await check("practice question");
    await page.getByRole("radio").first().check({ force: true });
    await page.getByRole("button", { name: "जाँच गर्नुहोस्" }).click();
    await expect(page.locator(".feedback")).toBeVisible();
    await check("practice feedback");
    await page.goto("/exams");
    await expect(page.getByRole("heading", { level: 1, name: "मोडेल परीक्षा" })).toBeVisible();
    await check("exams");
    await page.goto("/search?q=समूह");
    await expect(page.getByText(/नतिजा/)).toBeVisible();
    // The chapter's formula sheet is found too, from the real API (D-085).
    await expect(page.getByRole("region", { name: "फाइल" }).locator("a[href^='/files/']")).toBeVisible();
    await check("search");
    // The chapter page (D-075), reached from its search result.
    await page.locator("a[href^='/chapters/']").first().click();
    await expect(page.getByRole("heading", { level: 2, name: "मुख्य कुराहरू" })).toBeVisible();
    // Its PDF formula sheet (D-076) is listed and really served as a PDF.
    const pdf = page.getByRole("link", { name: /खोल्नुहोस् \(PDF/ }).first();
    await expect(pdf).toBeVisible();
    const file = await page.request.get((await pdf.getAttribute("href")) ?? "");
    expect(file.status()).toBe(200);
    expect(file.headers()["content-type"]).toBe("application/pdf");
    await check("chapter page");
    // The file's own page (D-083), from its card's title.
    await page.locator("a[href^='/files/']").first().click();
    await expect(page.getByRole("heading", { level: 1, name: /formula sheet/i })).toBeVisible();
    // Its first page, drawn on upload, really loads (D-086).
    const firstPage = page.getByRole("img", { name: /पहिलो पाना/ });
    await expect(firstPage).toBeVisible();
    await expect
      .poll(() => firstPage.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
      .toBeGreaterThan(0);
    await check("file page");
    await page.goto("/privacy");
    await check("privacy");
    await page.goto("/classes/see-grade-10");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await check("class hub");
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
  await returningLearner(page, "en");
  await page.goto("/");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();

  await tab(page, "Subjects").click();
  await expect(page).toHaveURL(/\/subjects$/);
  await page.locator(".subject-card", { hasText: "Compulsory Mathematics" }).click();
  await page.getByRole("button", { name: "Save offline" }).first().click();
  await expect(page.getByText(/Offline · \d+ KB/).first()).toBeVisible();

  await page.getByRole("link", { name: "Me", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Downloaded chapters" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Sets/ })).toBeVisible();

  await tab(page, "Subjects").click();
  await expect(page).toHaveURL(/\/subjects$/);
  await page.locator(".subject-card", { hasText: "Compulsory Mathematics" }).click();
  await expect(page).toHaveURL(/\/subjects\/.+/);
  const lessonHref = await page.getByRole("link", { name: "Venn diagrams" }).getAttribute("href");
  if (!lessonHref) throw new Error("missing lesson href");
  const chapterHref = await page.locator("a.chapter__title--link", { hasText: "Sets" }).getAttribute("href");
  if (!chapterHref) throw new Error("missing chapter href");

  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.goto(lessonHref);
  await expect(
    page.getByText("You're offline. Only pages you've opened before are available."),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 1, name: "Venn diagrams" })).toBeVisible();
  await expect(page.locator(".katex").first()).toBeVisible();
  // The chapter page is rebuilt from the downloaded pack (D-075).
  await page.goto(chapterHref);
  await expect(page.getByRole("heading", { level: 1, name: "Sets" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Key points" })).toBeVisible();
  await context.setOffline(false);
});

test("M6: creates an under-16 learner account with guardian consent and syncs progress", async ({ page }) => {
  await returningLearner(page, "en");
  await page.goto("/me");
  await page.getByRole("link", { name: /Sign in or create account/ }).click();
  await expect(page).toHaveURL(/\/account$/);

  await page.getByRole("button", { name: "Create account" }).click();
  await page.getByLabel("Full name").fill("Ramesh Adhikari");
  await page.getByLabel("Email").fill(`learner-${Date.now()}@example.com`);
  await page.getByLabel("Password").fill("student-pass-1234");
  await page.getByLabel(/Birth year/).fill("2012");

  const consentBox = page.getByRole("checkbox");
  await expect(consentBox).toBeVisible();
  await page.locator("form").getByRole("button", { name: "Create account" }).click();
  await expect(page.getByText("Parent or guardian consent is required for learners under 16.")).toBeVisible();

  await consentBox.check();
  await page.locator("form").getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/me$/);
  await expect(page.getByText("Signed in as Ramesh Adhikari")).toBeVisible();
  await expect(page.getByText(/Last synced:/)).toBeVisible();

  // Confirm learner sessions are never granted Studio roles.
  const studioCheck = await page.request.get("/v1/studio/me");
  expect(studioCheck.status()).toBe(403);
});

test("D-113: sets weekly learning goal in Me and tracks completed work on Home and Progress", async ({
  page,
}) => {
  await returningLearner(page, "en");
  await page.goto("/me");

  const goalSettings = page.getByRole("region", { name: "Weekly target" });
  await expect(goalSettings.getByRole("button", { name: "25 / week", pressed: true })).toBeVisible();
  await goalSettings.getByRole("button", { name: "15 / week" }).click();
  await expect(goalSettings.getByRole("button", { name: "15 / week", pressed: true })).toBeVisible();

  await tab(page, "Subjects").click();
  await page.locator(".subject-card", { hasText: "Compulsory Mathematics" }).click();
  await page.getByRole("link", { name: "Venn diagrams" }).click();
  await page.getByRole("button", { name: "I've finished this topic" }).click();
  await expect(page.getByRole("button", { name: "Finished" })).toBeVisible();

  await tab(page, "Home").click();
  const homeGoal = page.getByRole("region", { name: "Weekly goal" });
  await expect(homeGoal.getByText("1 of 15 this week")).toBeVisible();
  await expect(homeGoal.getByText("0 questions · 1 topics")).toBeVisible();
  await expect(homeGoal.getByText("14 left this week")).toBeVisible();

  await page.goto("/progress");
  const progressGoal = page.getByRole("region", { name: "Weekly goal" });
  await expect(progressGoal.getByText("1 of 15 this week")).toBeVisible();
});

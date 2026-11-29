// Captures real screenshots of the student app for the home page showcase (D-070):
// public/showcase/{lesson,practice,home}-{ne,en}.webp. Nothing is mocked up: these are the live
// screens, rendered from the seeded demo content.
//
//   npm run dev:api & npm run dev:student      (with `npm run seed:demo -w apps/api` done once)
//   node apps/student/scripts/showcase.mjs [http://localhost:5183]
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const base = process.argv[2] ?? "http://localhost:5183";
const out = fileURLToPath(new URL("../public/showcase/", import.meta.url));
mkdirSync(out, { recursive: true });

const api = async (path) => (await fetch(base + path)).json();
const { programs } = await api("/v1/catalog");
const see = programs.find((p) => p.code.startsWith("see")) ?? programs[0];
const outline = await api(`/v1/curricula/${see.curriculumId}/outline`);
const maths = outline.subjects.find((s) => s.code === "maths") ?? outline.subjects[0];
const sets = maths.children[0];
const venn = sets.children[0];
const nextTopic = sets.children[1];

const browser = await chromium.launch();

async function capture(locale) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
    colorScheme: "light",
  });
  await context.addInitScript(
    ([prefs]) => {
      if (!localStorage.getItem("showcase.init")) {
        localStorage.clear();
        localStorage.setItem("learn.prefs.v1", prefs);
        localStorage.setItem("showcase.init", "1");
      }
    },
    [
      JSON.stringify({
        version: 1,
        onboarded: true,
        locale,
        subjects: [],
        doneTopics: [venn.id],
        lastTopic: { id: nextTopic.id, titleNe: nextTopic.titleNe, titleEn: nextTopic.titleEn },
        curriculumId: see.curriculumId,
        theme: "light",
      }),
    ],
  );
  const page = await context.newPage();
  const shot = async (name) => {
    await page.waitForTimeout(400);
    const png = await page.screenshot({ type: "png" });
    await sharp(png)
      .resize({ width: 640 })
      .webp({ quality: 76, effort: 6 })
      .toFile(`${out}${name}-${locale}.webp`);
    console.log(`wrote public/showcase/${name}-${locale}.webp`);
  };

  // 1. A real lesson, with maths.
  await page.goto(`${base}/learn/${venn.id}`);
  await page.locator(".katex").first().waitFor();
  await shot("lesson");

  // 2. Practice feedback on a wrong answer: why it's wrong, the right one, the explanation.
  await page.goto(`${base}/practice/${venn.id}`);
  const action = page.locator(".action-bar button");
  await action.waitFor();
  for (let guard = 0; guard < 6 && (await page.locator(".answers label").count()) === 0; guard++) {
    await action.click(); // written questions: show model answer → save → next
    await page.waitForTimeout(250);
  }
  await page.locator(".answers label").first().click();
  await action.click();
  await page.locator(".feedback").waitFor();
  await page.evaluate(() => window.scrollTo(0, 0));
  await shot("practice");

  // 3. The learner's home: where they stopped and what comes next.
  await page.goto(`${base}/`);
  await page.locator(".next-card").waitFor();
  await shot("home");
  await context.close();
}

await capture("ne");
await capture("en");
await browser.close();

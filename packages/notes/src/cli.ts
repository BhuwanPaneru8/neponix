import { existsSync, readFileSync } from "node:fs";
import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";
import { parseFrontMatter, renderBody, SourceError } from "./markdown.js";
import { countPages } from "./pages.js";
import { documentHtml } from "./template.js";

/**
 * Builds every resource under a content folder into branded PDFs (D-087).
 *
 *   npm run notes:build -- <content folder> [--only <text>] [--html]
 *
 * Output goes to `<content folder>/dist`, mirroring the source folders, one PDF per source named
 * by its `code`. With --html the HTML is kept next to each PDF for quick previews in a browser.
 * The build stops at the first source with a mistake (bad maths, a Venn diagram whose numbers
 * don't add up, missing front matter), naming the file and what to fix.
 */

interface Config {
  site: string;
  /** The look every resource gets unless its front matter says otherwise (D-089). */
  style?: "printed" | "handwritten";
}

async function sources(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "dist" || entry.name === "node_modules") continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await sources(path)));
    else if (entry.name.endsWith(".md") && !/^readme\.md$/i.test(entry.name)) out.push(path);
  }
  return out.sort();
}

let base = process.cwd();

async function main() {
  const args = process.argv.slice(2);
  // npm runs workspace scripts inside the package; paths are meant from where the command was typed.
  base = process.env.INIT_CWD ?? process.cwd();
  const root = resolve(
    base,
    args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--only") ?? "content",
  );
  const only = args.includes("--only") ? (args[args.indexOf("--only") + 1] ?? "") : "";
  const keepHtml = args.includes("--html");
  if (!existsSync(root)) throw new Error(`no content folder at ${root}`);
  const configPath = join(root, "neponix.json");
  const config: Config = {
    site: "",
    ...(existsSync(configPath) ? JSON.parse(readFileSync(configPath, "utf8")) : {}),
  };
  const outRoot = join(root, "dist");

  const files = (await sources(root)).filter((f) => !only || f.includes(only));
  if (files.length === 0) {
    console.log("No sources found.");
    return;
  }

  const browser = await chromium.launch();
  try {
    // Lay pages out at the printed text width (A4 less 18 mm margins: 174 mm = 658 px) and in
    // print styles, so the checks below measure what will be printed (D-096).
    const page = await browser.newPage({ viewport: { width: 658, height: 930 } });
    await page.emulateMedia({ media: "print" });
    for (const file of files) {
      const rel = relative(root, file);
      let html: string;
      let code: string;
      try {
        const { meta, body } = parseFrontMatter(await readFile(file, "utf8"));
        meta.style ||= config.style ?? "printed";
        html = documentHtml(
          meta,
          renderBody(body, {
            number: meta.number,
            language: meta.language,
            hand: meta.style === "handwritten" && meta.type !== "model_paper",
            paper: meta.type === "model_paper",
          }),
          config,
        );
        code = meta.code;
      } catch (error) {
        if (error instanceof SourceError) throw new Error(`${rel}: ${error.message}`);
        throw error;
      }
      const outDir = join(outRoot, dirname(rel));
      await mkdir(outDir, { recursive: true });
      const htmlPath = join(outDir, `${code}.html`);
      const pdfPath = join(outDir, `${code}.pdf`);
      await writeFile(htmlPath, html);
      await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      // A formula wider than the page is scaled down to fit. Handwriting is wider than print, so
      // this happens more in handwritten notes; a big reduction means the formula should be
      // written over several lines instead, and the build says so.
      const squeezed = await page.evaluate(() => {
        const notes: string[] = [];
        for (const el of document.querySelectorAll<HTMLElement>(".math-display")) {
          if (el.scrollWidth <= el.clientWidth + 1) continue;
          const scale = Math.max(0.6, (el.clientWidth / el.scrollWidth) * 0.98);
          el.style.fontSize = `${scale}em`;
          if (scale < 0.85) notes.push(`${Math.round(scale * 100)}%: ${el.textContent?.slice(0, 60) ?? ""}`);
        }
        return notes;
      });
      for (const note of squeezed)
        console.warn(`  ! ${rel}: a formula was shrunk to ${note}… (split it into lines)`);
      const pdfOptions = { preferCSSPageSize: true, printBackground: true, outline: true, tagged: true };
      let pdf = await page.pdf(pdfOptions);
      let pages = countPages(pdf);
      // A document that runs a few lines onto one more page is tried once more with slightly
      // tighter spacing; the tighter copy is kept only if it saves the page (D-123).
      if (pages > 1) {
        await page.evaluate(() => document.documentElement.classList.add("fit"));
        const tight = await page.pdf(pdfOptions);
        const tightPages = countPages(tight);
        if (tightPages < pages) {
          pdf = tight;
          pages = tightPages;
        }
      }
      await writeFile(pdfPath, pdf);
      if (!keepHtml) await import("node:fs/promises").then((fs) => fs.rm(htmlPath));
      const size = (await stat(pdfPath)).size;
      console.log(`✓ ${relative(base, pdfPath)}  ${pages} pages, ${Math.round(size / 1024)} KB`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((error: unknown) => {
  console.error(`✗ ${(error as Error).message}`);
  process.exit(1);
});

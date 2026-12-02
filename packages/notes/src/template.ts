import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { FrontMatter, Rendered, ResourceType } from "./markdown.js";

const require = createRequire(import.meta.url);
const here = dirname(fileURLToPath(import.meta.url));
const fileUrl = (path: string) => pathToFileURL(path).href;

const KATEX_CSS = fileUrl(require.resolve("katex/dist/katex.min.css"));
/** Source Serif 4 to read, Source Sans 3 for headings, and their Devanagari partners. All OFL. */
const FONTS = [
  ...[400, 600, 700].map((w) => `@fontsource/source-serif-4/${w}.css`),
  "@fontsource/source-serif-4/400-italic.css",
  ...[400, 600, 700].map((w) => `@fontsource/source-sans-3/${w}.css`),
  ...[400, 600, 700].map((w) => `@fontsource/noto-serif-devanagari/${w}.css`),
  ...[400, 500, 600, 700].map((w) => `@fontsource/mukta/${w}.css`),
  // Kalam (Indian Type Foundry): handwriting for the teacher's pen, Latin and Devanagari.
  ...[400, 700].map((w) => `@fontsource/kalam/${w}.css`),
].map((css) => fileUrl(require.resolve(css)));
const STYLES = fileUrl(join(here, "styles.css"));
const HAND = fileUrl(join(here, "hand.css"));
const MARK = readFileSync(join(here, "../../design/brand/mark.svg"), "utf8")
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace('role="img" aria-label="Neponix"', 'aria-hidden="true"')
  // In print the mark is black, like the rest of the page.
  .replace(/fill="#2f45c9"/g, 'fill="#111"');

export const TYPE_LABEL: Record<ResourceType, { en: string; ne: string }> = {
  notes: { en: "Chapter notes", ne: "अध्याय नोट्स" },
  formula_sheet: { en: "Formula & key points", ne: "मुख्य बुँदा" },
  practice: { en: "Practice sheet", ne: "अभ्यास पाना" },
  solutions: { en: "Solutions", ne: "समाधान" },
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** CSS strings for the page margin boxes (running header and footer). */
const cssString = (s: string) => `"${s.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;

export interface PageOptions {
  /** Shown in the footer, such as "neponix.com"; empty until the domain is chosen. */
  site: string;
}

/** The whole document: masthead on page 1, contents for notes, then the body. */
/**
 * What the page calls the chapter: the source's own `chapter` ("Chapter 4", "Unit 9", "Grammar 1"),
 * so a science unit or an English grammar topic is not relabelled "Chapter". Nepali pages use the
 * chapter text when it is written in Nepali ("एकाइ ५"), and otherwise say पाठ.
 */
export function chapterLabel(meta: Pick<FrontMatter, "chapter" | "number" | "language">): string {
  if (!meta.number) return meta.chapter;
  if (meta.language === "ne")
    return /[\u0900-\u097F]/.test(meta.chapter) ? meta.chapter : `पाठ ${meta.number}`;
  return meta.chapter || `Chapter ${meta.number}`;
}

export function documentHtml(meta: FrontMatter, body: Rendered, options: PageOptions): string {
  const ne = meta.language === "ne";
  const hand = meta.style === "handwritten";
  const type = TYPE_LABEL[meta.type];
  const draft = meta.reviewedBy ? "" : ne ? "मस्यौदा" : "Draft";
  const footerLeft = ["Neponix", options.site, draft, `${meta.code} · v${meta.version}`]
    .filter(Boolean)
    .join("   ·   ");
  // The closing line sits in the first page's footer, above the file code, so it never spills
  // onto a page of its own after the last line of a one-page sheet.
  const closing = ne
    ? "सबै विद्यार्थीका लागि नि:शुल्क · गल्ती भेटिए यो फाइलको पेजबाट जानकारी दिनुहोस्।"
    : "Free for every student in Nepal · found a mistake? Report it on this file’s page.";
  const label = chapterLabel(meta);
  const headerRight = [label, meta.title].filter(Boolean).join(" · ");
  // No contents box: real notes start with the notes (D-093). Long resources may opt in later.
  const contents =
    meta.type === "notes" && body.headings.length > 99
      ? `<nav class="contents" aria-label="Contents"><p class="contents__title">${ne ? "विषयसूची" : "Contents"}</p><ol>${body.headings
          .map(
            (h) =>
              `<li><a href="#${h.id}">${h.no ? `<span class="contents__no">${esc(h.no)}</span>` : ""}${esc(h.text)}</a></li>`,
          )
          .join("")}</ol></nav>`
      : "";
  const kicker = meta.number
    ? `${label}${meta.type === "notes" ? "" : ` · ${ne ? type.ne : type.en}`}`
    : ne
      ? type.ne
      : type.en;
  return `<!doctype html>
<html lang="${ne ? "ne" : "en"}">
<head>
<meta charset="utf-8">
<title>${esc(`${meta.title} · ${type.en} · ${meta.class} ${meta.subject} · Neponix`)}</title>
<meta name="author" content="Neponix">
<meta name="description" content="${esc(meta.subtitle || `${type.en} for ${meta.chapter}, ${meta.subject}, ${meta.class}`)}">
${FONTS.map((href) => `<link rel="stylesheet" href="${href}">`).join("\n")}
<link rel="stylesheet" href="${KATEX_CSS}">
<link rel="stylesheet" href="${STYLES}">
${hand ? `<link rel="stylesheet" href="${HAND}">` : ""}
<style>
@page {
  @top-left { content: ${cssString(`${meta.class} · ${meta.subject}`)}; }
  @top-right { content: ${cssString(headerRight)}; }
  @bottom-left { content: ${cssString(footerLeft)}; }${ne ? "\n  @bottom-right { content: counter(page, devanagari); }" : ""}
}
@page :first {
  @top-left { content: none; }
  @top-right { content: none; }
  @bottom-left { content: ${cssString(closing)} "\\A" ${cssString(footerLeft)}; white-space: pre; }
}
</style>
</head>
<body class="doc doc--${meta.type}${ne ? " doc--ne" : ""}${hand ? " doc--hand" : ""}">
<header class="masthead">
  <div class="masthead__bar">
    <span class="brand">${MARK}Neponix</span>
    <span>${esc(meta.class)} · ${esc(meta.subject)}</span>
  </div>
  <div class="masthead__head">
    ${meta.number ? `<span class="masthead__number" aria-hidden="true">${esc(meta.number)}</span>` : "<span></span>"}
    <div>
      <p class="masthead__kicker">${esc(kicker)}</p>
      <h1 class="masthead__title">${esc(meta.title)}${meta.chapterNe && !ne ? `<span class="masthead__title-ne" lang="ne">${esc(meta.chapterNe)}</span>` : ""}</h1>
    </div>
  </div>

</header>
${contents}
<main class="content">
${body.html}
</main>
</body>
</html>`;
}

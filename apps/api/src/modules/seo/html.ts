import {
  type Block,
  expandTextMarkup,
  type Inline,
  imageSrc,
  type LocalizedBlocks,
  stripTextMarkup,
} from "@elearning/contracts";
import katex from "katex";

/**
 * Lesson content as plain, semantic HTML for search engines and link previews (D-084). It mirrors
 * the student renderer's structure (headings, paragraphs, lists, tables, figures) without its
 * styling; maths becomes MathML, which browsers draw natively and crawlers read as text.
 */

export const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function mathHtml(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, { output: "mathml", displayMode, throwOnError: false, strict: false });
  } catch {
    return `<code>${escapeHtml(latex)}</code>`;
  }
}

export function inlinesHtml(inlines: readonly Inline[] | undefined): string {
  // Older lessons may hold "**bold**" or "{{term|gloss}}" as raw text (D-153).
  return expandTextMarkup(inlines ?? [])
    .map((n) => {
      if (n.t === "math") return mathHtml(n.v, false);
      let html = escapeHtml(n.v);
      for (const mark of n.marks ?? []) {
        if (mark === "bold") html = `<strong>${html}</strong>`;
        else if (mark === "italic") html = `<em>${html}</em>`;
        else html = `<u>${html}</u>`;
      }
      return html;
    })
    .join("");
}

/** Plain text of inlines, for descriptions (maths kept as its TeX source). */
export const inlinesText = (inlines: readonly Inline[] | undefined) =>
  expandTextMarkup(inlines ?? [])
    .map((n) => n.v)
    .join("");

function blockHtml(block: Block): string {
  switch (block.type) {
    case "heading":
      // The page's own title is the h1, so lesson headings start one level below it.
      return `<h${block.level + 1}>${escapeHtml(stripTextMarkup(block.text))}</h${block.level + 1}>`;
    case "paragraph":
      return `<p>${inlinesHtml(block.inlines)}</p>`;
    case "math":
      return `<div>${mathHtml(block.latex, true)}</div>`;
    case "image": {
      const size = block.width && block.height ? ` width="${block.width}" height="${block.height}"` : "";
      const caption = block.caption?.length ? `<figcaption>${inlinesHtml(block.caption)}</figcaption>` : "";
      return `<figure><img src="${imageSrc(block.assetId, 480)}" alt="${escapeHtml(block.alt)}" loading="lazy"${size}>${caption}</figure>`;
    }
    case "video":
      return `<p>${escapeHtml(block.title)}</p>`;
    case "list": {
      const tag = block.ordered ? "ol" : "ul";
      return `<${tag}>${block.items.map((i) => `<li>${inlinesHtml(i)}</li>`).join("")}</${tag}>`;
    }
    case "table": {
      const head = `<tr>${block.headers.map((h) => `<th scope="col">${inlinesHtml(h)}</th>`).join("")}</tr>`;
      const rows = block.rows.map((r) => `<tr>${r.map((c) => `<td>${inlinesHtml(c)}</td>`).join("")}</tr>`);
      const caption = block.caption?.length ? `<caption>${inlinesHtml(block.caption)}</caption>` : "";
      return `<table>${caption}<thead>${head}</thead><tbody>${rows.join("")}</tbody></table>`;
    }
    case "formulaCard":
      return `<div><h3>${escapeHtml(stripTextMarkup(block.title))}</h3><div>${mathHtml(block.latex, true)}</div></div>`;
    case "diagram":
      return `<figure>${block.title ? `<h3>${escapeHtml(block.title)}</h3>` : ""}${
        block.caption?.length ? `<figcaption>${inlinesHtml(block.caption)}</figcaption>` : ""
      }</figure>`;
    case "quickCheck":
      return `<div><p>${inlinesHtml(block.prompt)}</p></div>`;
    case "explorer":
      return `<div><h3>${escapeHtml(block.title)}</h3>${
        block.description ? `<p>${escapeHtml(stripTextMarkup(block.description))}</p>` : ""
      }</div>`;
    case "callout":
    case "workedStep":
      return `<div>${blocksHtml(block.blocks)}</div>`;
  }
}

export const blocksHtml = (blocks: readonly Block[] | undefined) => (blocks ?? []).map(blockHtml).join("");

/** Both languages, each marked with its own `lang`, so searches in Nepali and English both match. */
export function localizedHtml(body: LocalizedBlocks | undefined): string {
  const parts: string[] = [];
  if (body?.ne?.length) parts.push(`<section lang="ne">${blocksHtml(body.ne)}</section>`);
  if (body?.en?.length) parts.push(`<section lang="en">${blocksHtml(body.en)}</section>`);
  return parts.join("");
}

/** The first paragraph's text, for a page description when nothing better exists. */
export function firstText(body: LocalizedBlocks | undefined): string {
  for (const blocks of [body?.ne, body?.en]) {
    for (const b of blocks ?? []) {
      if (b.type === "paragraph") {
        const text = inlinesText(b.inlines).trim();
        if (text) return text;
      }
    }
  }
  return "";
}

/** Shortens to about `max` characters at a word boundary (search results show ~155). */
export function clip(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).trimEnd()}…`;
}

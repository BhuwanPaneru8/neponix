import { type Block, type BlogPost, type BlogSource, parseInlineText } from "@elearning/contracts";

/**
 * How a blog post is written in the repository (D-162). The body is short Markdown-like text that
 * becomes structured blocks when the server starts (D-031: blocks are what is stored and served,
 * never HTML). Only what posts need:
 *
 *   ## Heading / ### Smaller heading
 *   Paragraphs separated by blank lines, with **bold** and $maths$.
 *   - list items (or "1. " for a numbered list)
 *   | table | rows |   (first row is the header; a |---| row is skipped)
 *   > tip: a callout (tip, note, key, mistake, warning)
 */
export function markdownBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of text.replaceAll("\r\n", "\n").split(/\n\s*\n/)) {
    const lines = chunk
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const first = lines[0];
    if (!first) continue;
    if (first.startsWith("### ")) blocks.push({ type: "heading", level: 3, text: first.slice(4).trim() });
    else if (first.startsWith("## ")) blocks.push({ type: "heading", level: 2, text: first.slice(3).trim() });
    else if (lines.every((l) => l.startsWith("- "))) {
      blocks.push({ type: "list", ordered: false, items: lines.map((l) => parseInlineText(l.slice(2))) });
    } else if (lines.every((l) => /^\d+\. /.test(l))) {
      blocks.push({
        type: "list",
        ordered: true,
        items: lines.map((l) => parseInlineText(l.replace(/^\d+\. /, ""))),
      });
    } else if (lines.every((l) => l.startsWith("|"))) {
      const cells = (l: string) =>
        l
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((c) => parseInlineText(c.trim()));
      const rows = lines.filter((l) => !/^\|[\s:|-]+\|$/.test(l)).map(cells);
      const [headers, ...body] = rows;
      if (!headers || body.length === 0) throw new Error(`A table needs a header and a row: ${first}`);
      blocks.push({ type: "table", headers, rows: body });
    } else if (first.startsWith("> ")) {
      const all = lines.map((l) => l.replace(/^> ?/, "")).join(" ");
      const m = /^(tip|note|key|mistake|warning):\s*(.*)$/i.exec(all);
      if (!m)
        throw new Error(
          `A callout starts "> tip:", "> note:", "> key:", "> mistake:" or "> warning:": ${first}`,
        );
      const variant = CALLOUTS[(m[1] ?? "").toLowerCase()] ?? "note";
      blocks.push({
        type: "callout",
        variant,
        blocks: [{ type: "paragraph", inlines: parseInlineText(m[2] ?? "") }],
      });
    } else {
      blocks.push({ type: "paragraph", inlines: parseInlineText(lines.join(" ")) });
    }
  }
  return blocks;
}

const CALLOUTS: Record<string, "tip" | "note" | "keyPoint" | "commonMistake" | "warning"> = {
  tip: "tip",
  note: "note",
  key: "keyPoint",
  mistake: "commonMistake",
  warning: "warning",
};

/**
 * A quicklink as written in a post. Class and subject links name their curriculum codes, which
 * stay the same across databases; the API turns them into live addresses (subject ids differ
 * between servers) and drops any that no longer exist.
 */
export type BlogLinkSource =
  | { kind: "page"; href: string; title: string; text: string }
  | { kind: "class"; program: string; title: string; text: string }
  | {
      kind: "subject";
      program: string;
      subject: string;
      view?: "notes" | "digital" | "papers" | "practice";
      title: string;
      text: string;
    };

export interface BlogPostSource
  extends Omit<BlogPost, "body" | "links" | "readingMinutes" | "author" | "sources"> {
  body: string;
  links: BlogLinkSource[];
  sources: BlogSource[];
}

/** About 200 words a minute, the usual reading speed for study material on a phone. */
export function readingMinutes(body: string): number {
  const words = body.split(/\s+/).filter((w) => /\w/.test(w)).length;
  return Math.max(1, Math.round(words / 200));
}

export const wordCount = (body: string) => body.split(/\s+/).filter((w) => /\w/.test(w)).length;

import type { Block, Inline } from "./blocks.js";

/**
 * Authors type text with maths between dollar signs: "Force $F = ma$ acts". `\$` is a literal
 * dollar sign. An unclosed `$` stays plain text, so typing never loses characters.
 */
export function parseInlineText(text: string): Inline[] {
  const out: Inline[] = [];
  let buffer = "";
  let i = 0;
  const flush = () => {
    if (buffer) out.push({ t: "text", v: buffer });
    buffer = "";
  };
  while (i < text.length) {
    const ch = text.charAt(i);
    if (ch === "\\" && text.charAt(i + 1) === "$") {
      buffer += "$";
      i += 2;
      continue;
    }
    if (ch === "$") {
      const end = findClosing(text, i + 1);
      if (end > i + 1) {
        flush();
        out.push({ t: "math", v: text.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }
    buffer += ch;
    i += 1;
  }
  flush();
  return out;
}

function findClosing(text: string, from: number): number {
  for (let j = from; j < text.length; j++) {
    if (text.charAt(j) === "\\" && text.charAt(j + 1) === "$") {
      j += 1;
      continue;
    }
    if (text.charAt(j) === "$") return j;
  }
  return -1;
}

/** Inverse of parseInlineText (formatting marks are not editable in this text form). */
export function serializeInlines(inlines: readonly Inline[]): string {
  return inlines.map((n) => (n.t === "math" ? `$${n.v}$` : n.v.replaceAll("$", "\\$"))).join("");
}

const DISPLAY_MATH = /^\$\$([\s\S]+)\$\$$/;

/**
 * Plain-text paragraphs (separated by blank lines) ⇄ blocks, for short fields and spreadsheet
 * import. A paragraph that is exactly `$$…$$` becomes a display maths block.
 */
export function paragraphsToBlocks(text: string): Block[] {
  return text
    .replaceAll("\r\n", "\n")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p): Block => {
      const display = DISPLAY_MATH.exec(p)?.[1]?.trim();
      return display ? { type: "math", latex: display } : { type: "paragraph", inlines: parseInlineText(p) };
    });
}

export function blocksToParagraphs(blocks: readonly Block[] | undefined): string {
  return (blocks ?? [])
    .map((b) => {
      if (b.type === "paragraph") return serializeInlines(b.inlines);
      if (b.type === "math") return `$$${b.latex}$$`;
      return "";
    })
    .filter(Boolean)
    .join("\n\n");
}

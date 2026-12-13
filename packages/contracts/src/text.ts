import type { Block, Inline, LeafBlock } from "./blocks.js";

/**
 * Light text markup inside a text inline (D-153): `**key words**` is bold, and `{{term|gloss}}`
 * is a key term with its translation, shown as "**term** (gloss)". Bold needs text right inside
 * both pairs of stars, so "2 ** 3" or an unclosed "**" stay as typed.
 */
const TEXT_MARKUP = /\*\*(?=\S)([^*]*?[^\s*])\*\*|\{\{([^{}|]+)\|([^{}]+)\}\}/g;

const hasTextMarkup = (v: string) => v.includes("**") || v.includes("{{");

type Marks = Extract<Inline, { t: "text" }>["marks"];

function withBold(marks: Marks): NonNullable<Marks> {
  const list = marks ?? [];
  return list.includes("bold") ? list : [...list, "bold"];
}

function expandText(v: string, marks: Marks): Inline[] {
  const out: Inline[] = [];
  const push = (text: string, m: Marks) => {
    if (!text) return;
    const prev = out.at(-1);
    if (prev?.t === "text" && (prev.marks ?? []).join() === (m ?? []).join()) {
      prev.v += text;
      return;
    }
    out.push(m && m.length > 0 ? { t: "text", v: text, marks: m } : { t: "text", v: text });
  };
  let last = 0;
  for (const match of v.matchAll(TEXT_MARKUP)) {
    const at = match.index ?? 0;
    push(v.slice(last, at), marks);
    if (match[1] !== undefined) {
      push(match[1], withBold(marks));
    } else {
      push((match[2] ?? "").trim(), withBold(marks));
      push(` (${(match[3] ?? "").trim()})`, marks);
    }
    last = at + match[0].length;
  }
  push(v.slice(last), marks);
  return out;
}

/**
 * Turns `**bold**` and `{{term|gloss}}` written inside text inlines into real formatting. Lessons
 * published before D-153 still carry the raw markup, so the student renderer and the search-engine
 * HTML both read inlines through this; inlines without markup come back unchanged.
 */
export function expandTextMarkup(inlines: readonly Inline[]): readonly Inline[] {
  if (!inlines.some((n) => n.t === "text" && hasTextMarkup(n.v))) return inlines;
  return inlines.flatMap((n) => (n.t === "text" && hasTextMarkup(n.v) ? expandText(n.v, n.marks) : [n]));
}

/** The same markup removed from a plain-text field (titles, descriptions): "**a**" reads "a". */
export function stripTextMarkup(text: string): string {
  if (!hasTextMarkup(text)) return text;
  return text.replace(TEXT_MARKUP, (_all, bold?: string, term?: string, gloss?: string) =>
    bold !== undefined ? bold : `${(term ?? "").trim()} (${(gloss ?? "").trim()})`,
  );
}

/**
 * Authors type text with maths between dollar signs: "Force $F = ma$ acts". `\$` is a literal
 * dollar sign. An unclosed `$` stays plain text, so typing never loses characters. `**bold**` and
 * `{{term|gloss}}` outside maths become formatting (see `expandTextMarkup`).
 */
export function parseInlineText(text: string): Inline[] {
  return [...expandTextMarkup(parseDollarText(text))];
}

function parseDollarText(text: string): Inline[] {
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
    if (ch === "\\") {
      buffer += ch;
      i += 1;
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

function isEscaped(text: string, index: number): boolean {
  let backslashes = 0;
  for (let k = index - 1; k >= 0 && text.charAt(k) === "\\"; k--) backslashes += 1;
  return backslashes % 2 === 1;
}

function findClosing(text: string, from: number): number {
  for (let j = from; j < text.length; j++) {
    if (text.charAt(j) === "$" && !isEscaped(text, j)) return j;
  }
  return -1;
}

/** Inverse of parseInlineText: bold comes back as `**…**`; italic and underline are not editable here. */
export function serializeInlines(inlines: readonly Inline[]): string {
  return inlines
    .map((n) => {
      if (n.t === "math") return `$${n.v}$`;
      const text = n.v.replaceAll("$", "\\$");
      return n.marks?.includes("bold") && text.trim() === text && text ? `**${text}**` : text;
    })
    .join("");
}

const DISPLAY_MATH = /^\$\$([\s\S]+)\$\$$/;

/**
 * Plain-text paragraphs (separated by blank lines) ⇄ blocks, for short fields and spreadsheet
 * import. A paragraph that is exactly `$$…$$` becomes a display maths block.
 */
export function paragraphsToBlocks(text: string): LeafBlock[] {
  return text
    .replaceAll("\r\n", "\n")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p): LeafBlock => {
      const display = DISPLAY_MATH.exec(p)?.[1]?.trim();
      return display && !display.includes("$$")
        ? { type: "math", latex: display }
        : { type: "paragraph", inlines: parseInlineText(p) };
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

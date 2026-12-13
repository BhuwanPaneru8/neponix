import { type Blocks, expandTextMarkup, type Inline, type Locale } from "@elearning/contracts";

/** Content in the chosen language, or the other one when it is missing (product rule: visible fallback). */
export function pick<T>(
  value: { ne?: T | undefined; en?: T | undefined },
  locale: Locale,
): { content: T | undefined; shown: Locale } {
  const other: Locale = locale === "ne" ? "en" : "ne";
  const has = (v: T | undefined) => v !== undefined && !(Array.isArray(v) && v.length === 0);
  return has(value[locale])
    ? { content: value[locale], shown: locale }
    : { content: value[other], shown: other };
}

/** The first paragraph of a body, kept short, for previews in lists (mistakes, results). */
export function firstParagraph(blocks: Blocks | undefined): Inline[] | undefined {
  const p = blocks?.find((b) => b.type === "paragraph");
  if (p?.type !== "paragraph") return undefined;
  const out: Inline[] = [];
  let length = 0;
  // Markup is expanded before cutting, so a preview never ends inside "**…" (D-153).
  for (const inline of expandTextMarkup(p.inlines)) {
    if (length > 140) break;
    if (inline.t === "text") {
      const room = 160 - length;
      out.push(inline.v.length > room ? { ...inline, v: `${inline.v.slice(0, room).trimEnd()}…` } : inline);
      length += inline.v.length;
    } else {
      out.push(inline);
      length += 10;
    }
  }
  return out;
}

/**
 * Search matching shared by the student app (syllabus search) and the API (file search), so both
 * rank the same way (D-067, D-085). No schema library here: the student bundle imports it directly.
 */

const DEVANAGARI_ZERO = 0x0966;

/**
 * Lower-case, accents removed, Devanagari digits as ASCII, single spaces: "Venn  Diagrams" matches
 * "venn diagrams", and "२०८१" matches "2081".
 */
export function normalise(text: string): string {
  return text
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - DEVANAGARI_ZERO))
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Words students add that say nothing about what they want ("class 10 maths notes pdf"). They are
 * ignored when every other word must appear, unless the query is made only of them.
 */
const FILLER = new Set([
  "pdf",
  "of",
  "for",
  "the",
  "and",
  "with",
  "in",
  "a",
  "class",
  "grade",
  "कक्षा",
  "को",
  "का",
  "र",
]);

/** "maths" finds "mathematics" and "notes" finds "note": a trailing plural s is optional. */
function containsWord(haystack: string, word: string): boolean {
  if (haystack.includes(word)) return true;
  return word.length > 3 && word.endsWith("s") && haystack.includes(word.slice(0, -1));
}

/**
 * How well a query matches: 3 = a title starts with it, 2 = a word in a title starts with it, 1 =
 * every meaningful word appears somewhere in the titles or the `context` (place, type, description),
 * 0 = no match. Titles count for the strong matches; context only helps a query find its file.
 */
export function matchScore(
  query: string,
  titles: readonly string[],
  context: readonly string[] = [],
): number {
  const q = normalise(query);
  if (!q) return 0;
  const normalisedTitles = titles.map(normalise).filter(Boolean);
  let best = 0;
  for (const title of normalisedTitles) {
    if (title.startsWith(q)) return 3;
    if (title.includes(` ${q}`)) best = 2;
  }
  if (best > 0) return best;
  const words = q.split(" ");
  const meaningful = words.filter((w) => !FILLER.has(w));
  const required = meaningful.length > 0 ? meaningful : words;
  const haystack = [...normalisedTitles, ...context.map(normalise)].join(" | ");
  return required.every((w) => containsWord(haystack, w)) ? 1 : 0;
}

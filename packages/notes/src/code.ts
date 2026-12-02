/**
 * Program listings and their output (D-104).
 *
 * ```c Sum of two numbers
 * #include <stdio.h>
 * …
 * ```
 *
 * ```output
 * Enter two numbers: ⟨5 7⟩
 * Sum = 12
 * ```
 *
 * A code fence (c, js, html, css, sql, php, qbasic) is shown as a labelled listing; comments are dimmed.
 * An output fence shows what the program prints; text in ⟨ ⟩ is what the user types (one ⟨ ⟩ per
 * line of input), drawn as keyboard input. `npm run notes:check-code` compiles every C listing and
 * runs each one that is followed by an output block, feeding it the ⟨ ⟩ input, so a listing can
 * never disagree with the output printed under it. QBASIC listings are run the same way by a small
 * interpreter (qbasic.ts, D-115).
 */

export const CODE_LANGS: Record<string, string> = {
  c: "C",
  cpp: "C++",
  js: "JavaScript",
  html: "HTML",
  css: "CSS",
  sql: "SQL",
  php: "PHP",
  qbasic: "QBASIC",
  // Pseudocode and plain layouts: the same panel, without a language label.
  text: "",
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Comment syntax per language: line comments and block comments. */
const COMMENTS: Record<string, RegExp> = {
  c: /\/\/[^\n]*|\/\*[\s\S]*?\*\//g,
  cpp: /\/\/[^\n]*|\/\*[\s\S]*?\*\//g,
  js: /\/\/[^\n]*|\/\*[\s\S]*?\*\//g,
  php: /\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\//g,
  css: /\/\*[\s\S]*?\*\//g,
  sql: /--[^\n]*/g,
  html: /<!--[\s\S]*?-->/g,
  // Strings are matched too, so an apostrophe inside "Ram's" is not taken for a comment.
  qbasic: /"[^"\n]*"|'[^\n]*|\bREM\b[^\n]*/g,
};

/** Listings longer than this many lines may break across pages. */
export const LONG_LISTING = 16;

/** The listing as HTML: escaped, with comments dimmed. */
export function codeHtml(lang: string, source: string, title = ""): string {
  const src = source.replace(/\s+$/, "");
  const re = COMMENTS[lang];
  let body = "";
  let at = 0;
  if (re) {
    for (const m of src.matchAll(re)) {
      if (m[0].startsWith('"')) continue;
      body += `${esc(src.slice(at, m.index))}<span class="code__comment">${esc(m[0])}</span>`;
      at = (m.index ?? 0) + m[0].length;
    }
  }
  body += esc(src.slice(at));
  const label = CODE_LANGS[lang] ?? lang.toUpperCase();
  const head =
    label || title
      ? `<figcaption class="code__head">${label ? `<span class="code__lang">${esc(label)}</span>` : ""}${title ? `<span class="code__title">${esc(title)}</span>` : ""}</figcaption>`
      : "";
  // A long listing may continue on the next page rather than leave a gap before it (D-116).
  const long = src.split("\n").length > LONG_LISTING ? " code--long" : "";
  return `<figure class="code code--${lang}${long}">${head}<pre><code>${body}</code></pre></figure>`;
}

export interface ProgramOutput {
  /** What the user types, one line per ⟨ ⟩. */
  stdin: string;
  /** What the program itself prints: the block without the typed input. */
  stdout: string;
}

const INPUT = /⟨([^⟩]*)⟩/g;

/** Splits an output block into the typed input and the program's own output. */
export function parseOutput(source: string): ProgramOutput {
  const text = source.replace(/\s+$/, "");
  const inputs = [...text.matchAll(INPUT)].map((m) => m[1] ?? "");
  // Typed input ends with Enter: on the screen the next output starts on a new line, but the
  // program itself never printed that newline, so it is removed along with the input.
  const stdout = text.replace(/⟨[^⟩]*⟩\n?/g, "");
  return { stdin: inputs.length ? `${inputs.join("\n")}\n` : "", stdout };
}

/** The output block as HTML, typed input drawn as keyboard input. */
export function outputHtml(source: string): string {
  const text = source.replace(/\s+$/, "");
  let body = "";
  let at = 0;
  for (const m of text.matchAll(INPUT)) {
    body += `${esc(text.slice(at, m.index))}<kbd>${esc(m[1] ?? "")}</kbd>`;
    at = (m.index ?? 0) + m[0].length;
  }
  body += esc(text.slice(at));
  return `<figure class="code code--output"><figcaption class="code__head"><span class="code__lang">Output</span></figcaption><pre><code>${body}</code></pre></figure>`;
}

/** The widest line of a listing as printed: tags dropped, each entity one character. */
function widest(figure: string): number {
  const pre = /<pre><code>([\s\S]*?)<\/code><\/pre>/.exec(figure)?.[1] ?? "";
  const text = pre.replace(/<[^>]+>/g, "").replace(/&[a-z#0-9]+;/g, "x");
  return Math.max(0, ...text.split("\n").map((l) => l.length));
}

/** Code lines and output lines that fit side by side in the text column (D-116). */
export const PAIR_CODE_WIDTH = 52;
export const PAIR_OUTPUT_WIDTH = 34;

/**
 * Sets a listing and the output that follows it side by side when both are narrow, as a teacher
 * writes a program with its output beside it: half the height, so a short program no longer
 * pushes a gap onto the page before it (D-116). Wide listings stay one above the other.
 */
export function pairListings(html: string): string {
  return html.replace(
    /(<figure class="code code--(?!output")[^"]*">(?:(?!<\/figure>)[\s\S])*<\/figure>)\s*(<figure class="code code--output">(?:(?!<\/figure>)[\s\S])*<\/figure>)/g,
    (all, code: string, output: string) =>
      widest(code) <= PAIR_CODE_WIDTH && widest(output) <= PAIR_OUTPUT_WIDTH
        ? `<div class="code-pair${code.includes("code--long") ? " code-pair--long" : ""}">${code}${output}</div>`
        : all,
  );
}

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
 * A code fence (c, js, html, css, sql, php) is shown as a labelled listing; comments are dimmed.
 * An output fence shows what the program prints; text in ⟨ ⟩ is what the user types (one ⟨ ⟩ per
 * line of input), drawn as keyboard input. `npm run notes:check-code` compiles every C listing and
 * runs each one that is followed by an output block, feeding it the ⟨ ⟩ input, so a listing can
 * never disagree with the output printed under it.
 */

export const CODE_LANGS: Record<string, string> = {
  c: "C",
  cpp: "C++",
  js: "JavaScript",
  html: "HTML",
  css: "CSS",
  sql: "SQL",
  php: "PHP",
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
};

/** The listing as HTML: escaped, with comments dimmed. */
export function codeHtml(lang: string, source: string, title = ""): string {
  const src = source.replace(/\s+$/, "");
  const re = COMMENTS[lang];
  let body = "";
  let at = 0;
  if (re) {
    for (const m of src.matchAll(re)) {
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
  return `<figure class="code code--${lang}">${head}<pre><code>${body}</code></pre></figure>`;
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

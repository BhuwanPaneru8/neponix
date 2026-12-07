import katex from "katex";
import MarkdownIt from "markdown-it";
import container from "markdown-it-container";
import { ChartError, ogiveSvg, parseOgive, parseTree, treeSvg } from "./charts.js";
import { ChemistryError, equationHtml, structureSvg } from "./chemistry.js";
import { CODE_LANGS, codeHtml, outputHtml, pairListings } from "./code.js";
import { FigureError, figureSvg, parseFigure } from "./geometry.js";
import { GraphError, graphSvg, parseGraph } from "./graph.js";
import { cycleSvg, flowSvg, punnettHtml, raysFigure, ScienceError } from "./science.js";
import { sketchifySvg } from "./sketch.js";
import { parseSolid, SolidError, solidSvg } from "./solids.js";
import { describeVenn, parseVenn, VennError, vennSvg } from "./venn.js";

/**
 * A Neponix resource source file (D-087): YAML-like front matter, then Markdown with
 *
 * - maths: `$…$` inline and `$$…$$` on their own lines (KaTeX, drawn at build time; no scripts);
 * - boxes: `::: definition Title`, `::: example`, `::: solution`, `::: tip`, `::: mistake`,
 *   `::: remember`, `::: note`, `::: check`, `::: formula`, `::: objectives`, `::: question 3` (marks; `#11` sets its number),
 *   `::: answer`, `::: columns`, `::: grid` (small diagrams side by side), each closed by `:::`.
 *   A box inside a box uses a longer fence outside: `:::: example` … `::: solution` … `:::` … `::::`;
 * - bilingual terms: `{{Union|सम्मिलन}}`, so Nepali-medium students meet both words;
 * - figures: fenced ```venn blocks, computed and checked (see venn.ts), and ```drawing Caption
 *   blocks holding hand-written SVG (shapes and text only), and ```solid Caption blocks that draw
 *   pyramids, cones, cylinders, rooms and the like from a short description (see solids.ts);
 *   captions are numbered "Figure 2.1";
 * - `number: 2` in the front matter numbers sections 2.1, 2.2 …, examples and figures;
 * - the teacher's pen: `[[margin note]]`, `==underlined==`, `((circled))` in red ink, and
 *   `!!highlighted!!` in yellow;
 * - `::: idea` (the chapter in a few lines, at the top) and `::: summary` (all formulas, at the end);
 * - `\newpage` on its own line.
 *
 * Raw HTML is switched off: every resource looks the same and nothing unexpected gets in.
 */

export type ResourceType = "notes" | "formula_sheet" | "practice" | "solutions" | "model_paper";

export interface FrontMatter {
  type: ResourceType;
  title: string;
  subtitle: string;
  class: string;
  subject: string;
  chapter: string;
  chapterNe: string;
  /** Chapter number for section, example and figure numbers ("2" gives 2.1, Example 2.3); optional. */
  number: string;
  language: "en" | "ne" | "both";
  code: string;
  version: string;
  /** Who checked it (two-person review, D-076); empty means a draft and is printed as such. */
  reviewedBy: string;
  /** "handwritten" (D-089) or "printed"; empty takes the content folder's default. */
  style: "" | "printed" | "handwritten";
  /** Model papers (D-118): the exam line ("SEE 2080 (2024)"), time, full marks and where the questions come from. */
  exam: string;
  time: string;
  fullMarks: string;
  source: string;
}

export class SourceError extends Error {}

const TYPES: ResourceType[] = ["notes", "formula_sheet", "practice", "solutions", "model_paper"];

function parseStyle(value: string): FrontMatter["style"] {
  if (value === "" || value === "printed" || value === "handwritten") return value;
  throw new SourceError('style must be "printed" or "handwritten"');
}

export function parseFrontMatter(source: string): { meta: FrontMatter; body: string } {
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(source);
  if (!m) throw new SourceError("the file must start with front matter between --- lines");
  const fields = new Map<string, string>();
  for (const line of (m[1] ?? "").split("\n")) {
    const f = /^([A-Za-z]+)\s*:\s*(.*)$/.exec(line);
    if (f?.[1]) fields.set(f[1], (f[2] ?? "").trim().replace(/^"(.*)"$/, "$1"));
  }
  const need = (k: string) => {
    const v = fields.get(k);
    if (!v) throw new SourceError(`front matter needs "${k}"`);
    return v;
  };
  const type = need("type") as ResourceType;
  if (!TYPES.includes(type)) throw new SourceError(`type must be one of ${TYPES.join(", ")}`);
  const language = (fields.get("language") ?? "en") as FrontMatter["language"];
  if (!["en", "ne", "both"].includes(language)) throw new SourceError("language must be en, ne or both");
  return {
    meta: {
      type,
      title: need("title"),
      subtitle: fields.get("subtitle") ?? "",
      class: need("class"),
      subject: need("subject"),
      chapter: need("chapter"),
      chapterNe: fields.get("chapterNe") ?? "",
      number: fields.get("number") ?? "",
      language,
      code: need("code"),
      version: fields.get("version") ?? "1",
      reviewedBy: fields.get("reviewedBy") ?? "",
      style: parseStyle(fields.get("style") ?? ""),
      exam: fields.get("exam") ?? "",
      time: fields.get("time") ?? "",
      fullMarks: fields.get("fullMarks") ?? "",
      source: fields.get("source") ?? "",
    },
    body: m[2] ?? "",
  };
}

/** Block labels in the language of the document. Plain words, no icons: a handout, not an app. */
const LABELS: Record<"en" | "ne", Record<string, string>> = {
  en: {
    definition: "Definition",
    theorem: "Theorem",
    formula: "Formula",
    example: "Example",
    solution: "Solution",
    tip: "Exam tip",
    mistake: "Common mistake",
    remember: "Remember",
    note: "Note",
    check: "Check yourself",
    objectives: "You will learn",
    answer: "Answers",
    idea: "The big idea",
    summary: "The chapter at a glance",
    figure: "Figure",
  },
  ne: {
    definition: "परिभाषा",
    theorem: "प्रमेय",
    formula: "सूत्र",
    example: "उदाहरण",
    solution: "समाधान",
    tip: "परीक्षाका लागि",
    mistake: "प्रायः हुने गल्ती",
    remember: "याद राख्नुहोस्",
    note: "ध्यान दिनुहोस्",
    check: "आफैँ जाँच्नुहोस्",
    objectives: "यस पाठमा",
    answer: "उत्तर",
    idea: "मूल कुरा",
    summary: "एक नजरमा",
    figure: "चित्र",
  },
};
const BOXES = Object.keys(LABELS.en).filter((k) => k !== "figure");

/**
 * Hand-drawn figures (```drawing): SVG written by our authors for geometry, apparatus and the like.
 * Only drawing elements are allowed; anything that could run or fetch is refused.
 */
export function checkDrawing(svg: string): string {
  const trimmed = svg.trim();
  if (!/^<svg[\s>]/.test(trimmed) || !trimmed.endsWith("</svg>")) {
    throw new SourceError("a drawing must be one <svg>…</svg> element");
  }
  if (
    /<(script|foreignObject|iframe|image|use[^>]*href="(?!#))/i.test(trimmed) ||
    /\son\w+\s*=/i.test(trimmed)
  ) {
    throw new SourceError("a drawing may only contain shapes and text (no scripts, images or events)");
  }
  if (/(href|src)\s*=\s*"(?!#)/i.test(trimmed))
    throw new SourceError("a drawing may not link outside itself");
  return trimmed;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function renderMath(tex: string, display: boolean, where: string): string {
  // The pen marks work only in text: ((…)) inside maths would print its brackets.
  if (/\(\([^()]+\)\)/.test(tex))
    throw new SourceError(
      `a ((circled)) answer is inside maths ${where}: write it after the maths, in the text`,
    );
  try {
    return katex.renderToString(tex, {
      displayMode: display,
      throwOnError: true,
      strict: "ignore",
      output: "html",
    });
  } catch (error) {
    throw new SourceError(`maths can't be drawn ${where}: $${tex}$ (${(error as Error).message})`);
  }
}

export interface Rendered {
  html: string;
  /** Plain outline for the table of contents: level-2 headings. */
  headings: { id: string; no: string; text: string }[];
}

/** Turns a source body into HTML. Throws SourceError/VennError with the line to fix. */
export function renderBody(
  body: string,
  doc: { number?: string; language?: FrontMatter["language"]; hand?: boolean; paper?: boolean } = {},
): Rendered {
  const labels = LABELS[doc.language === "ne" ? "ne" : "en"];
  const digits = doc.language === "ne" ? toNepaliDigits : (n: number | string) => String(n);
  // "2.3" in a chapter numbered 2; plain "3" when the document has no chapter number.
  const numbered = (n: number) => (doc.number ? `${digits(doc.number)}.${digits(n)}` : digits(n));
  const math: string[] = [];
  const stash = (html: string) => `@@M${math.push(html) - 1}@@`;
  // A mark between a Devanagari letter and its vowel sign (**भ**ुलो) breaks the letter apart in
  // print: the vowel sign shows on a dotted circle. Mark the whole word instead.
  body.split("\n").forEach((lineText, i) => {
    if (
      /[\u0915-\u0939\u0958-\u095F](\*\*|\*|==|!!|\)\)|\]\])[\u0900-\u0903\u093A-\u094F\u0955-\u0957]/u.test(
        lineText,
      ) ||
      /\u094D(\*\*|\*|==|!!|\)\)|\]\])[\u0915-\u0939]/u.test(lineText)
    )
      throw new SourceError(
        `line ${i + 1}: a mark splits a letter from its vowel sign; bold or mark the whole word: ${lineText.trim().slice(0, 60)}`,
      );
  });

  // Chemical equations (D-096), checked for balance: `ce 2Mg + O2 -> 2MgO` in a sentence, or a
  // ```ce block with one equation per line, centred like display maths.
  const lineOf = (offset: number) => body.slice(0, offset).split("\n").length;
  const equation = (eq: string, offset: number) => {
    try {
      return equationHtml(eq);
    } catch (error) {
      if (error instanceof ChemistryError)
        throw new SourceError(`equation near line ${lineOf(offset)}: ${error.message}`);
      throw error;
    }
  };
  let text = body.replace(/^```ce[ \t]*\n([\s\S]*?)^```[ \t]*$/gm, (_, block: string, offset: number) => {
    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => `<div class="ce-line">${equation(l, offset)}</div>`);
    return `\n${stash(`<div class="ce-block">${lines.join("")}</div>`)}\n`;
  });
  text = text.replace(/`ce ([^`\n]+)`/g, (_, eq: string, offset: number) => stash(equation(eq, offset)));

  // Code is literal (D-104): fenced blocks and inline code are set aside before the maths, terms
  // and pen marks below, so `$x`, `a == b && c == d` or `((n))` in a program stay as written.
  const literal: string[] = [];
  const shield = (code: string) => `@@L${literal.push(code) - 1}@@`;
  text = text.replace(/^(`{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, (block: string) => shield(block));
  text = text.replace(/`[^`\n]+`/g, (code: string) => shield(code));

  // Maths first, so Markdown never sees (and mangles) TeX. Display maths sits on its own lines.
  text = text.replace(
    /^\s*\$\$([\s\S]+?)\$\$\s*$/gm,
    (_, tex: string) => `\n${stash(renderMath(tex.trim(), true, "(display)"))}\n`,
  );
  text = text.replace(
    /(^|[^\\$])\$([^$\n]+?)\$/g,
    (_, before: string, tex: string) => before + stash(renderMath(tex, false, "(inline)")),
  );
  text = text.replace(/\\\$/g, "$");
  // Bilingual terms.
  text = text.replace(/\{\{([^|}]+)\|([^}]+)\}\}/g, (_, en: string, ne: string) =>
    stash(
      `<span class="term"><span class="term__en">${escapeHtml(en.trim())}</span> <span class="term__ne" lang="ne">${escapeHtml(ne.trim())}</span></span>`,
    ),
  );
  text = text.replace(/^\\newpage\s*$/gm, () => stash('<div class="page-break"></div>'));

  const md = new MarkdownIt({ html: false, typographer: true, linkify: false });
  // Curly quotes yes, but no symbol replacements: "(c)" is a question part, not ©.
  md.disable("replacements");

  // The teacher's pen (D-088): a few handwritten marks on the printed page, in red ink.
  //   [[note]]  a margin note beside the paragraph it starts
  //   ==text==  underlined by hand
  //   ((text))  circled by hand, usually a final answer
  const pen = (cls: string, inner: string) => stash(`<span class="${cls}">${md.renderInline(inner)}</span>`);
  text = text.replace(/\[\[([^\]\n]+)\]\]/g, (_, note: string) => pen("hand-note", note.trim()));
  text = text.replace(/==([^=\n]+)==/g, (_, inner: string) => pen("hand-underline", inner));
  // A circle may hold brackets one level deep: ((±(3 + 2i))).
  text = text.replace(/\(\(((?:[^()\n]|\([^()\n]*\))+)\)\)/g, (_, inner: string) =>
    pen("hand-circle", inner),
  );
  // Letters and notices (D-120): a line "@right मिति: २०८२/०५/१२" sits at the right margin and
  // "@center सूचना" is centred; " // " inside it breaks the line (निवेदक // नाम // ठेगाना).
  text = text.replace(/^@(right|center)[ \t]+(.+)$/gm, (_, side: string, inner: string) =>
    stash(
      `<span class="align-${side}">${inner
        .split(/\s\/\/\s/)
        .map((part) => md.renderInline(part.trim()))
        .join("<br>")}</span>`,
    ),
  );
  //   !!text!!  yellow highlighter
  text = text.replace(/!!([^!\n]+)!!/g, (_, inner: string) => pen("hand-highlight", inner));
  // Punctuation stays on the same line as the maths before it ("… = 45." never wraps the dot alone).
  text = text.replace(/(@@M\d+@@)([.,;:!?)])/g, (_, ph: string, mark: string) =>
    stash(`<span class="nobr">${ph}${mark}</span>`),
  );

  // Numbering: worked examples and questions count up through the document.
  let exampleNo = 0;
  let questionNo = 0;
  for (const name of BOXES.concat(["question", "columns", "grid"])) {
    md.use(container, name, {
      render(tokens: { info: string; nesting: number }[], idx: number) {
        const token = tokens[idx];
        if (!token) return "";
        if (token.nesting !== 1)
          return name === "columns" || name === "grid" ? "</div>" : "</div></section>\n";
        const arg = token.info.trim().slice(name.length).trim();
        if (name === "columns") return '<div class="columns">';
        if (name === "grid") return '<div class="grid">';
        if (name === "question") {
          // "::: question 2 #11" numbers this question 11 (and the next 12), as on the paper it answers.
          const set = /#(\d+)/.exec(arg);
          questionNo = set ? Number(set[1]) : questionNo + 1;
          const rest = arg.replace(/#\d+/, "").trim();
          const marks = /^\d+(\.\d+)?$/.test(rest) ? rest : "";
          return `<section class="question"><header class="question__head"><span class="question__no">${digits(questionNo)}</span>${
            marks ? `<span class="question__marks">[${digits(marks)}]</span>` : ""
          }</header><div class="question__body">`;
        }
        let label = labels[name] ?? name;
        if (name === "example") {
          exampleNo += 1;
          label = `${label} ${numbered(exampleNo)}`;
        }
        const title = arg ? `<span class="box__title">${md.renderInline(arg)}</span>` : "";
        return `<section class="box box--${name}"><header class="box__head"><span class="box__label">${label}</span>${title}</header><div class="box__body">`;
      },
    });
  }

  // ```venn and ```drawing blocks become numbered figures; other fences stay code.
  let figureNo = 0;
  // A model paper's figures are unnumbered, as on the printed paper (D-118).
  const numberCaption = (html: string) =>
    html.replace("<figcaption>", () => {
      if (doc.paper) return "<figcaption>";
      figureNo += 1;
      return `<figcaption><span class="fig-no">${labels.figure} ${numbered(figureNo)}</span>`;
    });
  const defaultFence = md.renderer.rules.fence;
  md.renderer.rules.fence = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const info = token?.info.trim() ?? "";
    const line = (token?.map?.[0] ?? 0) + 1;
    if (token && info === "venn") {
      try {
        const spec = parseVenn(token.content);
        return numberCaption(vennSvg(spec, describeVenn(spec), { hand: doc.hand === true }));
      } catch (error) {
        if (error instanceof VennError)
          throw new SourceError(`Venn diagram near line ${line}: ${error.message}`);
        throw error;
      }
    }
    // Geometry figures, ogives and probability trees (D-091): drawn and checked from data.
    const drawn: Record<string, (src: string, o: { hand: boolean; seed: number }) => string> = {
      figure: (src, o) => figureSvg(parseFigure(src), o),
      ogive: (src, o) => ogiveSvg(parseOgive(src), o),
      tree: (src, o) => treeSvg(parseTree(src), o),
      cycle: (src, o) => cycleSvg(src, o),
      flow: (src, o) => flowSvg(src, o),
      punnett: (src) => punnettHtml(src),
      rays: (src, o) => raysFigure(src, o),
      // Structural formulas (D-096): valency and molecular formula checked.
      structure: (src, o) => structureSvg(src, o),
      // Graphs of functions (D-100): plotted from the equation; marked points checked.
      graph: (src, o) => graphSvg(parseGraph(src), o),
    };
    const kind = info.split(/\s+/)[0] ?? "";
    const draw = drawn[kind];
    if (token && draw) {
      let svg: string;
      try {
        svg = draw(token.content, { hand: doc.hand === true, seed: line * 13 + 7 });
      } catch (error) {
        if (
          error instanceof FigureError ||
          error instanceof ChartError ||
          error instanceof ScienceError ||
          error instanceof ChemistryError ||
          error instanceof GraphError
        ) {
          throw new SourceError(`${kind} near line ${line}: ${error.message}`);
        }
        throw error;
      }
      let caption = info.slice(kind.length).trim();
      const size = /^(small|right)(?:\s|$)/.exec(caption)?.[1];
      if (size) caption = caption.slice(size.length).trim();
      return numberCaption(
        `<figure class="figure figure--${kind}${size ? ` figure--${size}` : ""}">${svg}${caption ? `<figcaption>${md.renderInline(caption)}</figcaption>` : ""}</figure>`,
      );
    }
    if (token && (info === "solid" || info.startsWith("solid "))) {
      let svg: string;
      try {
        svg = solidSvg(parseSolid(token.content), { hand: doc.hand === true, seed: line * 17 + 3 });
      } catch (error) {
        if (error instanceof SolidError) throw new SourceError(`solid near line ${line}: ${error.message}`);
        throw error;
      }
      let caption = info.slice("solid".length).trim();
      const size = /^(small|right)(?:\s|$)/.exec(caption)?.[1];
      if (size) caption = caption.slice(size.length).trim();
      return numberCaption(
        `<figure class="figure figure--solid${size ? ` figure--${size}` : ""}">${svg}${caption ? `<figcaption>${md.renderInline(caption)}</figcaption>` : ""}</figure>`,
      );
    }
    if (token && (info === "drawing" || info.startsWith("drawing "))) {
      let svg: string;
      try {
        svg = checkDrawing(token.content);
      } catch (error) {
        throw new SourceError(`drawing near line ${line}: ${(error as Error).message}`);
      }
      if (doc.hand) svg = sketchifySvg(svg, line * 19 + 5);
      let caption = info.slice("drawing".length).trim();
      // "```drawing small Caption" keeps a simple figure compact, so it fits where it belongs.
      // "```drawing right Caption" sets it beside the text that follows, as a teacher sketches in
      // the margin: the text keeps filling the page instead of leaving a gap (D-096).
      // "```drawing wide Caption" spans the text column, for a detailed labelled diagram (D-107).
      const size = /^(small|right|wide)(?:\s|$)/.exec(caption)?.[1];
      if (size) caption = caption.slice(size.length).trim();
      return numberCaption(
        `<figure class="figure figure--drawing${size ? ` figure--${size}` : ""}">${svg}${caption ? `<figcaption>${md.renderInline(caption)}</figcaption>` : ""}</figure>`,
      );
    }
    // Program listings and their output (D-104): checked by `npm run notes:check-code`.
    if (token && kind in CODE_LANGS) return codeHtml(kind, token.content, info.slice(kind.length).trim());
    if (token && kind === "output") return outputHtml(token.content);
    return defaultFence ? defaultFence(tokens, idx, options, env, self) : "";
  };

  // Level-2 headings get anchors for the contents list.
  const headings: Rendered["headings"] = [];
  md.renderer.rules.heading_open = (tokens, idx, options, _env, self) => {
    const token = tokens[idx];
    const inline = tokens[idx + 1];
    if (token?.tag === "h2" && inline) {
      const id = `s${headings.length + 1}`;
      token.attrSet("id", id);
      const no = doc.number ? numbered(headings.length + 1) : "";
      headings.push({ id, no, text: inline.content.replace(/@@M\d+@@/g, "").trim() });
      // The heading text gets its own span, so it can carry a highlighter swipe (D-094).
      return `${self.renderToken(tokens, idx, options)}${no ? `<span class="h-no">${no}</span>` : ""}<span class="h-text">`;
    }
    return self.renderToken(tokens, idx, options);
  };
  md.renderer.rules.heading_close = (tokens, idx, options, _env, self) =>
    tokens[idx]?.tag === "h2"
      ? `</span>${self.renderToken(tokens, idx, options)}`
      : self.renderToken(tokens, idx, options);

  text = text.replace(/@@L(\d+)@@/g, (_, i: string) => literal[Number(i)] ?? "");
  let html = md.render(text);
  // Display maths and page breaks were on their own lines, so Markdown wrapped them in <p>.
  html = html.replace(/<p>(@@M\d+@@)<\/p>/g, (_, ph: string) => {
    const index = Number(ph.slice(3, -2));
    const content = math[index] ?? "";
    return content.includes("katex-display") ? `<div class="math-display">${content}</div>` : content;
  });
  // Twice: a stash may hold another (punctuation kept with its maths).
  // Placeholders can nest (maths inside a margin note inside a kept-together phrase): restore
  // until none are left.
  for (let pass = 0; pass < 5 && html.includes("@@M"); pass++)
    html = html.replace(/@@M(\d+)@@/g, (_, i: string) => math[Number(i)] ?? "");
  html = pairListings(html);
  // On a model paper, marks written at the end of a line, "[2]", "[2.5 + 2.5]" or "[10 × 1 = 10]", sit at the right
  // margin as on the printed paper (D-118).
  if (doc.paper)
    html = html.replace(
      /\s\[([0-9०-९]+(?:\.[0-9०-९]+)?(?:\s*[×x+]\s*[0-9०-९]+(?:\.[0-9०-९]+)?)*(?:\s*=\s*[0-9०-९]+)?)\](?=\s*(?:<\/p>|<\/li>|<br>|<\/h3>|<ul>|<ol>|\n))/g,
      (_, m: string) => ` <span class="mk">[${m}]</span>`,
    );
  return { html, headings };
}

const NE_DIGITS = "०१२३४५६७८९";
export const toNepaliDigits = (n: number | string) =>
  String(n).replace(/\d/g, (d) => NE_DIGITS[Number(d)] ?? d);

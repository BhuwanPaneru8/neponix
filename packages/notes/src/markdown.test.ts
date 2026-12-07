import { describe, expect, it } from "vitest";
import { parseFrontMatter, renderBody, SourceError } from "./markdown.js";

const FRONT = `---
type: notes
title: Sets
class: SEE · Class 10
subject: Compulsory Mathematics
chapter: Chapter 1
code: see-10-cmath-01-sets-notes
---
`;

describe("Neponix resource sources (D-087)", () => {
  it("reads front matter, and refuses files without what a resource needs", () => {
    const { meta, body } = parseFrontMatter(`${FRONT}Hello`);
    expect(meta).toMatchObject({
      type: "notes",
      title: "Sets",
      language: "en",
      version: "1",
      reviewedBy: "",
    });
    expect(body).toBe("Hello");
    expect(() => parseFrontMatter("No front matter")).toThrow(SourceError);
    expect(() => parseFrontMatter(FRONT.replace("type: notes", "type: poster"))).toThrow(/type must be/);
    expect(() => parseFrontMatter(FRONT.replace("title: Sets\n", ""))).toThrow(/needs "title"/);
    expect(parseFrontMatter(`${FRONT}`.replace("---\n\n", "")).meta.style).toBe("");
    expect(parseFrontMatter(FRONT.replace("type: notes", "type: notes\nstyle: handwritten")).meta.style).toBe(
      "handwritten",
    );
    expect(() => parseFrontMatter(FRONT.replace("type: notes", "type: notes\nstyle: comic"))).toThrow(
      /style must be/,
    );
  });

  it("draws maths at build time, inline and on its own line, and keeps escaped dollars", () => {
    const { html } = renderBody("If $n(A) = 5$ then\n\n$$n(A \\cup B) = 9$$\n\nIt costs \\$5.");
    expect(html).toContain('class="katex"');
    expect(html).toContain('<div class="math-display">');
    expect(html).toContain("It costs $5.");
    expect(html).not.toContain("@@M");
  });

  it("names the broken maths instead of printing it", () => {
    expect(() => renderBody("Bad $\\frac{1}{$ here")).toThrow(/maths can't be drawn/);
  });

  it("keeps question parts as typed: (c) is not ©", () => {
    expect(renderBody("(a) one, (b) two, (c) three").html).toContain("(c) three");
  });

  it("draws the teacher's pen marks, even around maths followed by punctuation", () => {
    const { html } = renderBody(
      "[[Learn this.]] So $x = 2$.\n\nHence, $x =$ (($\\frac{1}{2}$ or $-3$)). !!Key line!! and ==this==.",
    );
    expect(html).toContain('<span class="hand-note">Learn this.</span>');
    expect(html).toMatch(/<span class="hand-circle"><span class="katex">[\s\S]*or [\s\S]*<\/span><\/span>\./);
    expect(html).not.toContain("((");
    expect(html).toContain('<span class="hand-highlight">Key line</span>');
    expect(html).toContain('<span class="hand-underline">this</span>');
  });

  it("keeps punctuation on the same line as the maths before it", () => {
    expect(renderBody("So $x = 2$.").html).toMatch(
      /<span class="nobr"><span class="katex">[\s\S]*<\/span>\.<\/span>/,
    );
  });

  it("renders labelled boxes, numbered examples and questions, and boxes inside boxes", () => {
    const { html } = renderBody(
      ":::: example A survey\nQuestion\n\n::: solution\nWorking\n:::\n::::\n\n:::: example\nNext\n::::\n\n::: question 3\nFind $x$.\n:::",
      { number: "2" },
    );
    expect(html).toContain('<span class="box__label">Example 2.1</span>');
    expect(html).toContain('<span class="box__label">Example 2.2</span>');
    expect(html).toContain('<span class="box__title">A survey</span>');
    expect(html).toContain('class="box box--solution"');
    expect(html).toContain('<span class="question__no">1</span><span class="question__marks">[3]</span>');
    expect(html).not.toContain(":::");
  });

  it("shows bilingual terms and refuses raw HTML", () => {
    const { html } = renderBody("The {{union|संयोजन}} of sets. <script>alert(1)</script>");
    expect(html).toContain('<span class="term__ne" lang="ne">संयोजन</span>');
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });

  it("turns venn blocks into checked diagrams, naming the line of a mistake", () => {
    expect(renderBody("```venn\nsets: A | B\ntotals: A=5 B=4 AB=2\n```").html).toContain(
      'class="figure figure--venn"',
    );
    expect(() => renderBody("Text\n\n```venn\nsets: A | B\ntotals: A=1 B=4 AB=2\n```")).toThrow(
      /Venn diagram near line 3: these totals give region a = -1/,
    );
  });

  it("numbers sections for the contents list, in the document's language", () => {
    const { headings, html } = renderBody(
      "## Introduction\n\nText\n\n## The formula $n(A)$\n\n### Not listed",
      { number: "3" },
    );
    expect(headings).toEqual([
      { id: "s1", no: "3.1", text: "Introduction" },
      { id: "s2", no: "3.2", text: "The formula" },
    ]);
    expect(html).toContain(
      '<h2 id="s1"><span class="h-no">3.1</span><span class="h-text">Introduction</span></h2>',
    );
    const nepali = renderBody("## परिचय\n\n:::: example\nप्रश्न\n::::", { number: "12", language: "ne" });
    expect(nepali.headings[0]?.no).toBe("१२.१");
    expect(nepali.html).toContain('<span class="box__label">उदाहरण १२.१</span>');
    const paper = renderBody("::: question 4\nप्रश्न\n:::", { number: "1", language: "ne" });
    expect(paper.html).toContain(
      '<span class="question__no">१</span><span class="question__marks">[४]</span>',
    );
  });

  it("numbers figures, and accepts hand-drawn SVG with shapes and text only", () => {
    const { html } = renderBody(
      '```drawing A right-angled triangle\n<svg viewBox="0 0 10 10"><path d="M0 0L10 10"/><text x="1" y="1">A</text></svg>\n```',
      { number: "10" },
    );
    expect(html).toContain(
      '<figcaption><span class="fig-no">Figure 10.1</span>A right-angled triangle</figcaption>',
    );
    const svg = '<svg viewBox="0 0 10 10"><path d="M0 0L10 10"/></svg>';
    const beside = renderBody(`\`\`\`drawing right Field lines\n${svg}\n\`\`\``).html;
    expect(beside).toContain('<figure class="figure figure--drawing figure--right">');
    expect(beside).toContain("</span>Field lines</figcaption>");
    const wide = renderBody(`\`\`\`drawing wide A plant cell\n${svg}\n\`\`\``).html;
    expect(wide).toContain('<figure class="figure figure--drawing figure--wide">');
    expect(wide).toContain("</span>A plant cell</figcaption>");
    // Only the word itself sets the size: "right-angled" is part of the caption.
    expect(renderBody(`\`\`\`drawing right-angled corner\n${svg}\n\`\`\``).html).toContain(
      '<figure class="figure figure--drawing">',
    );
    const bad = (svg: string) => () => renderBody(`\`\`\`drawing\n${svg}\n\`\`\``);
    expect(bad("<svg><script>alert(1)</script></svg>")).toThrow(/shapes and text/);
    expect(bad('<svg><rect onclick="x()"/></svg>')).toThrow(/shapes and text/);
    expect(bad('<svg><a href="https://example.com"><text>x</text></a></svg>')).toThrow(/link outside/);
    expect(bad("<div>not svg</div>")).toThrow(/one <svg>/);
  });
});

describe("chemical equations in sources (D-096)", () => {
  it("renders inline and block equations, and stops on an unbalanced one with its line", () => {
    const { html } = renderBody(
      "Magnesium burns: `ce 2Mg + O2 -> 2MgO`.\n\n```ce\nZn + CuSO4 -> ZnSO4 + Cu\n```",
    );
    expect(html).toContain('<span class="ce">2Mg + O<sub>2</sub>');
    expect(html).toContain(
      '<div class="ce-block"><div class="ce-line"><span class="ce">Zn + CuSO<sub>4</sub>',
    );
    expect(() => renderBody("Line one\n\n```ce\nFe + O2 -> Fe2O3\n```")).toThrow(
      /equation near line 3: "Fe \+ O2 -> Fe2O3" is not balanced/,
    );
  });
  it("stops when a circled answer is written inside maths", () => {
    expect(() => renderBody("$$x = ((5))$$")).toThrow(/circled/);
  });
  it("circles an answer that holds brackets", () => {
    const { html } = renderBody("The roots are ((±(3 + 2i))).");
    expect(html).toContain('class="hand-circle">±(3 + 2i)</span>');
  });
});

describe("model papers (D-118)", () => {
  const source = `---
type: model_paper
title: "अनिवार्य गणित (Compulsory Mathematics)"
exam: "SEE 2080 (2024) · Model Question · Set 1"
time: "3 hours"
fullMarks: "75"
class: SEE · Class 10
subject: Compulsory Mathematics
chapter: Model question, set 1
language: both
source: "Questions: NEB model question, SEE 2080"
code: see-10-cmath-model-1-paper
---
1. A question.
   - (a) First part. [1]
   - (b) Second part. [2]
`;

  it("reads the exam, time, full marks and source", () => {
    const { meta } = parseFrontMatter(source);
    expect(meta.type).toBe("model_paper");
    expect(meta.exam).toBe("SEE 2080 (2024) · Model Question · Set 1");
    expect(meta.fullMarks).toBe("75");
    expect(meta.source).toBe("Questions: NEB model question, SEE 2080");
  });

  it("sets marks at the end of a line at the right margin, only on a model paper", () => {
    const { body } = parseFrontMatter(source);
    const html = renderBody(body, { paper: true }).html;
    expect(html).toContain('First part. <span class="mk">[1]</span>');
    expect(html).toContain('<span class="mk">[2]</span>');
    expect(renderBody(body).html).not.toContain('class="mk"');
  });

  it("sets decimal marks such as [2.5 + 2.5] at the right margin", () => {
    const html = renderBody("1. Answer from the table. [2.5 + 2.5]\n2. Next. [2 + 1.5 + 1.5]\n", {
      paper: true,
    }).html;
    expect(html).toContain('<span class="mk">[2.5 + 2.5]</span>');
    expect(html).toContain('<span class="mk">[2 + 1.5 + 1.5]</span>');
  });
});

describe("question numbers (D-118)", () => {
  it("can start numbering at a given question, then continue", () => {
    const html = renderBody("::: question 2 #11\nA\n:::\n\n::: question 3\nB\n:::\n").html;
    expect(html).toContain('<span class="question__no">11</span><span class="question__marks">[2]</span>');
    expect(html).toContain('<span class="question__no">12</span><span class="question__marks">[3]</span>');
  });
  it("stops when a mark splits a Devanagari letter from its vowel sign", () => {
    expect(() => renderBody("**ठ**ुलो गाउँ")).toThrow(/vowel sign/);
    expect(() => renderBody("**ठुलो** गाउँ")).not.toThrow();
    expect(() => renderBody("घाम लाग्**दा** हिँड्यौँ")).toThrow(/vowel sign/);
    expect(() => renderBody("| **ँ / ं** | चन्द्रबिन्दु |")).not.toThrow();
  });
  it("sets letter lines at the right or centre", () => {
    const { html } = renderBody("@right निवेदक // **सुजिता थापा**\n\n@center सूचना");
    expect(html).toContain('<span class="align-right">निवेदक<br><strong>सुजिता थापा</strong></span>');
    expect(html).toContain('<span class="align-center">सूचना</span>');
  });
});

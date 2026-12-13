import { describe, expect, it } from "vitest";
import {
  blocksToParagraphs,
  expandTextMarkup,
  paragraphsToBlocks,
  parseInlineText,
  serializeInlines,
  stripTextMarkup,
} from "./text.js";

describe("inline text with $maths$", () => {
  it("splits text and maths", () => {
    expect(parseInlineText("बल $F = ma$ हो")).toEqual([
      { t: "text", v: "बल " },
      { t: "math", v: "F = ma" },
      { t: "text", v: " हो" },
    ]);
  });

  it("keeps escaped and unclosed dollars as text, and closes math after \\\\", () => {
    expect(parseInlineText("costs \\$5")).toEqual([{ t: "text", v: "costs $5" }]);
    expect(parseInlineText("typing $x")).toEqual([{ t: "text", v: "typing $x" }]);
    expect(parseInlineText("$$")).toEqual([{ t: "text", v: "$$" }]);
    expect(parseInlineText("$a \\\\$ end")).toEqual([
      { t: "math", v: "a \\\\" },
      { t: "text", v: " end" },
    ]);
  });

  it("does not merge consecutive display math blocks inside one paragraph", () => {
    expect(paragraphsToBlocks("$$a=1$$\n$$b=2$$")).toHaveLength(1);
    expect(paragraphsToBlocks("$$a=1$$\n$$b=2$$")[0]).toMatchObject({ type: "paragraph" });
  });

  it("round-trips", () => {
    for (const text of ["a $x^2$ b", "price \\$3 and $y$", "plain", "$\\frac{1}{2}$"]) {
      expect(serializeInlines(parseInlineText(text))).toBe(text);
    }
  });

  it("converts blank-line separated paragraphs", () => {
    const blocks = paragraphsToBlocks("first $a$\n\nsecond");
    expect(blocks).toHaveLength(2);
    expect(blocksToParagraphs(blocks)).toBe("first $a$\n\nsecond");
  });

  it("turns a $$…$$ paragraph into a display maths block and back", () => {
    const blocks = paragraphsToBlocks("Solve:\r\n\r\n$$x^2 = 4$$");
    expect(blocks).toEqual([
      { type: "paragraph", inlines: [{ t: "text", v: "Solve:" }] },
      { type: "math", latex: "x^2 = 4" },
    ]);
    expect(blocksToParagraphs(blocks)).toBe("Solve:\n\n$$x^2 = 4$$");
  });
});

describe("**bold** and {{term|gloss}} markup (D-153)", () => {
  it("parses bold and key terms outside maths", () => {
    expect(parseInlineText("In a {{Venn diagram|भेन-चित्र}}, **U** is $**$ here")).toEqual([
      { t: "text", v: "In a " },
      { t: "text", v: "Venn diagram", marks: ["bold"] },
      { t: "text", v: " (भेन-चित्र), " },
      { t: "text", v: "U", marks: ["bold"] },
      { t: "text", v: " is " },
      { t: "math", v: "**" },
      { t: "text", v: " here" },
    ]);
  });

  it("leaves stars that are not markup as typed", () => {
    for (const text of ["2 ** 3", "a ** b ** c", "unclosed **bold", "****", "x*y*z"]) {
      expect(parseInlineText(text)).toEqual([{ t: "text", v: text }]);
    }
  });

  it("expands published inlines that still carry raw markup, keeping other marks", () => {
    expect(
      expandTextMarkup([
        { t: "text", v: "**Key** idea", marks: ["italic"] },
        { t: "math", v: "x" },
      ]),
    ).toEqual([
      { t: "text", v: "Key", marks: ["italic", "bold"] },
      { t: "text", v: " idea", marks: ["italic"] },
      { t: "math", v: "x" },
    ]);
    const plain = [{ t: "text" as const, v: "nothing to do" }];
    expect(expandTextMarkup(plain)).toBe(plain);
  });

  it("strips markup from plain-text fields", () => {
    expect(stripTextMarkup("**Rule:** use {{SI|एसआई}} units")).toBe("Rule: use SI (एसआई) units");
    expect(stripTextMarkup("no markup")).toBe("no markup");
  });

  it("round-trips bold through the text form", () => {
    for (const text of ["**Note:** $x$ is **big**", "plain **b**"]) {
      expect(serializeInlines(parseInlineText(text))).toBe(text);
    }
  });
});

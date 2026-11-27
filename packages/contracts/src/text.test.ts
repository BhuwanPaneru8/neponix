import { describe, expect, it } from "vitest";
import { blocksToParagraphs, paragraphsToBlocks, parseInlineText, serializeInlines } from "./text.js";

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

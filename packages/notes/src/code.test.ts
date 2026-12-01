import { describe, expect, it } from "vitest";
import { codeHtml, outputHtml, parseOutput } from "./code.js";
import { renderBody } from "./markdown.js";

describe("program listings and output (D-104)", () => {
  it("escapes code and dims comments", () => {
    const html = codeHtml(
      "c",
      "#include <stdio.h>\nint main() { // start\n  return 0; /* done */\n}",
      "Hello",
    );
    expect(html).toContain("#include &lt;stdio.h&gt;");
    expect(html).toContain('<span class="code__comment">// start</span>');
    expect(html).toContain('<span class="code__comment">/* done */</span>');
    expect(html).toContain('<span class="code__lang">C</span>');
    expect(html).toContain('<span class="code__title">Hello</span>');
  });

  it("separates typed input from the program's own output", () => {
    const out = parseOutput("Enter two numbers: ⟨5 7⟩\nSum = 12\n");
    expect(out.stdin).toBe("5 7\n");
    expect(out.stdout).toBe("Enter two numbers: Sum = 12");
    expect(parseOutput("Hello\n").stdin).toBe("");
    const two = parseOutput("a: ⟨1⟩\nb: ⟨2⟩\n3");
    expect(two.stdin).toBe("1\n2\n");
    expect(two.stdout).toBe("a: b: 3");
  });

  it("draws typed input as keyboard input", () => {
    expect(outputHtml("n = ⟨4 < 5⟩\nok")).toContain("n = <kbd>4 &lt; 5</kbd>\nok");
  });

  it("renders code and output fences in notes", () => {
    const { html } = renderBody("```c Add\nint x = 1;\n```\n\n```output\nx = ⟨1⟩\n```\n");
    expect(html).toContain('class="code code--c"');
    expect(html).toContain('class="code code--output"');
    expect(html).toContain("<kbd>1</kbd>");
  });
});

import { describe, expect, it } from "vitest";
import { codeHtml, outputHtml, pairListings, parseOutput } from "./code.js";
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

  it("labels QBASIC and dims ' and REM comments, but not an apostrophe inside a string", () => {
    const html = codeHtml("qbasic", "REM Sum\nPRINT \"Ram's\" ' name\nCLS");
    expect(html).toContain('<span class="code__lang">QBASIC</span>');
    expect(html).toContain('<span class="code__comment">REM Sum</span>');
    expect(html).toContain('PRINT "Ram\'s" <span class="code__comment">\' name</span>');
  });

  it("sets a narrow listing beside its output, and keeps a wide one above it", () => {
    const narrow = `${codeHtml("c", "int main(void) { return 0; }")}\n${outputHtml("Sum = 12")}`;
    expect(pairListings(narrow)).toMatch(/^<div class="code-pair"><figure class="code code--c">/);
    const wide = `${codeHtml("c", `printf("${"x".repeat(60)}");`)}\n${outputHtml("Sum = 12")}`;
    expect(pairListings(wide)).toBe(wide);
    const longOutput = `${codeHtml("c", "x")}\n${outputHtml("y".repeat(40))}`;
    expect(pairListings(longOutput)).toBe(longOutput);
    // A listing without output never reaches across other content to a later pair.
    const apart = `${codeHtml("text", "OPEN")}\n<p>text</p>\n${narrow}`;
    expect(pairListings(apart)).toBe(`${codeHtml("text", "OPEN")}\n<p>text</p>\n${pairListings(narrow)}`);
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

  it("shows text blocks (pseudocode) in the same panel without a label", () => {
    const html = codeHtml("text", "READ A\nPRINT A");
    expect(html).toContain('class="code code--text"');
    expect(html).not.toContain("code__head");
  });

  it("draws typed input as keyboard input", () => {
    expect(outputHtml("n = ⟨4 < 5⟩\nok")).toContain("n = <kbd>4 &lt; 5</kbd>\nok");
  });

  it("keeps code literal: no maths, pen marks or terms inside code", () => {
    const { html } = renderBody(
      "Use `$x . $y` and `a == b && c == d`.\n\n```c\nif (a == b && c == d) x = ((n));\n```\n\n```php\n$sum = $a + $b;\n```\n",
    );
    expect(html).toContain("$x . $y");
    expect(html).toContain("a == b &amp;&amp; c == d");
    expect(html).toContain("((n))");
    expect(html).toContain("$sum = $a + $b;");
    expect(html).not.toContain("hand-underline");
    expect(html).not.toContain("katex");
  });

  it("renders code and output fences in notes", () => {
    const { html } = renderBody("```c Add\nint x = 1;\n```\n\n```output\nx = ⟨1⟩\n```\n");
    expect(html).toContain('class="code code--c"');
    expect(html).toContain('class="code code--output"');
    expect(html).toContain("<kbd>1</kbd>");
  });
});

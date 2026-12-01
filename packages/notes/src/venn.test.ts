import { describe, expect, it } from "vitest";
import { derived, parseVenn, regionsFromTotals, VennError, vennSvg } from "./venn.js";

describe("Venn diagrams drawn from data (D-087)", () => {
  it("computes the eight regions from what a problem gives", () => {
    const totals = new Map(Object.entries({ U: 120, A: 60, B: 50, C: 40, AB: 20, BC: 15, CA: 10, ABC: 5 }));
    const r = regionsFromTotals(3, totals);
    expect(r).toEqual({ a: 35, b: 20, c: 20, ab: 15, bc: 10, ca: 5, abc: 5, none: 10 });
    expect(derived(3, r)).toMatchObject({
      exactly1: 75,
      exactly2: 30,
      atleast2: 35,
      union: 110,
      none: 10,
      u: 120,
    });
  });

  it("computes two-set regions", () => {
    const r = regionsFromTotals(2, new Map(Object.entries({ U: 45, A: 28, B: 22, AB: 12 })));
    expect(r).toEqual({ a: 16, b: 10, ab: 12, none: 7 });
  });

  it("stops the build when the numbers in a problem can't be true", () => {
    // 30 in A and B, but only 25 in A: a negative region.
    expect(() => parseVenn("sets: A | B\ntotals: U=50 A=25 B=40 AB=30")).toThrow(/region a = -5/);
    // More people inside the circles than in the survey.
    expect(() => parseVenn("sets: A | B\ntotals: U=20 A=15 B=12 AB=5")).toThrow(/region none = -2/);
  });

  it("checks an author's stated answers against the diagram", () => {
    const source =
      "sets: T = Tea | C = Coffee | M = Milk\ntotals: U=120 A=60 B=50 C=40 AB=20 BC=15 CA=10 ABC=5";
    expect(() => parseVenn(`${source}\nexpect: exactly1=75 none=10`)).not.toThrow();
    expect(() => parseVenn(`${source}\nexpect: exactly1=70`)).toThrow(
      "expected exactly1 = 70, but the diagram gives 75",
    );
    expect(() => parseVenn(`${source}\nexpect: everything=1`)).toThrow(/unknown expect/);
  });

  it("draws algebra and element lists as written, without checking them", () => {
    const spec = parseVenn("sets: A | B | C\nregions: a=20-x abc=x ca=2,4");
    expect(spec.regions).toEqual({ a: "20−x", abc: "x", ca: "2, 4" });
    expect(() => parseVenn("sets: A | B\nregions: a=x\nexpect: union=3")).toThrow(VennError);
  });

  it("refuses what it can't draw, with a message an author can act on", () => {
    expect(() => parseVenn("sets: A")).toThrow(/2 or 3 sets/);
    expect(() => parseVenn("sets: A | B\nshade: abc")).toThrow(/can't shade "abc"/);
    expect(() => parseVenn("sets: A | B\nregions: q=1")).toThrow(/unknown region "q"/);
    expect(() => parseVenn("sets: A | B\nthis is not a field")).toThrow(/can't read the line/);
  });

  it("makes an accessible, escaped SVG with shaded regions clipped to the frame", () => {
    const spec = parseVenn("sets: A = <Maths> | B\nshade: a\ncaption: Only A");
    const svg = vennSvg(spec, "Sets A and B; only A is shaded");
    expect(svg).toContain('role="img"');
    expect(svg).toContain("<desc");
    expect(svg).toContain("&lt;Maths&gt;");
    expect(svg).not.toContain("<Maths>");
    expect(svg).toContain("<figcaption>Only A</figcaption>");
    // Shading: inside A, outside B (mask), within the rounded frame.
    expect(svg).toMatch(/clip-path="url\(#v\d+u\)"><g clip-path="url\(#v\d+c0\)"><g mask="url\(#v\d+m1\)">/);
  });
});

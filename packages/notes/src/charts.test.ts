import { describe, expect, it } from "vitest";
import { medianOf, ogiveSvg, outcomes, parseOgive, parseTree, treeSvg } from "./charts.js";
import { figureSvg, parseFigure } from "./geometry.js";

describe("geometry figures (D-091)", () => {
  const source =
    'A = (0, 0)\nB = (6, 0)\nC = (2, 3)\npolygon A B C\nangle C A B "60°"\nright C A B\nticks A B 1\nshade A B C';

  it("draws named points, lines, angle marks and labels, by hand or straight", () => {
    const spec = parseFigure(source);
    expect([...spec.points.keys()]).toEqual(["A", "B", "C"]);
    const svg = figureSvg(spec, { hand: true, seed: 3 });
    expect(svg).toMatch(/^<svg class="geo"/);
    expect(svg).toContain(">60°<");
    expect(svg).toContain('class="fg-point">A<');
    expect(figureSvg(spec, { hand: true, seed: 3 })).toBe(svg);
  });

  it("stops at mistakes with the line number", () => {
    expect(() => parseFigure("A = (0, 0)\nsegment A Z")).toThrow('line 2: no point named "Z"');
    expect(() => parseFigure("A = (0, 0)\nzoom A")).toThrow('line 2: unknown command "zoom"');
    expect(() => parseFigure("A = (0, 0)\nB = (1, 1)\npolygon A B")).toThrow("polygon needs 3 points");
  });

  it("escapes text written on the figure", () => {
    const svg = figureSvg(parseFigure('A = (0, 0)\nB = (4, 0)\nsegment A B "<b>"'));
    expect(svg).toContain("&lt;b&gt;");
    expect(svg).not.toContain("<b>");
  });
});

describe("ogives (D-091)", () => {
  const spec = parseOgive("classes: 0-10 10-20 20-30 30-40 40-50\nf: 5 8 12 9 6\nshow: less more median");

  it("computes the median the way the formula does", () => {
    expect(medianOf(spec)).toBeCloseTo(25.83, 2);
    expect(ogiveSvg(spec)).toContain("Md ≈ 25.83");
  });

  it("refuses broken tables", () => {
    expect(() => parseOgive("classes: 0-10 10-20\nf: 5")).toThrow(/one frequency for each/);
    expect(() => parseOgive("classes: 0-10 20-30\nf: 5 6")).toThrow(/continuous/);
    expect(() => parseOgive("classes: 0to10 10-20\nf: 1 2")).toThrow(/should look like 10-20/);
  });
});

describe("probability trees (D-091)", () => {
  it("multiplies along each path and keeps the fractions as written on the branches", () => {
    const roots = parseTree("R 3/5\n  R 2/4\n  B 2/4\nB 2/5\n  R 3/4\n  B 1/4");
    expect(outcomes(roots).map((o) => `${o.path.join("")}=${o.p[0]}/${o.p[1]}`)).toEqual([
      "RR=3/10",
      "RB=3/10",
      "BR=3/10",
      "BB=1/10",
    ]);
    const svg = treeSvg(roots);
    expect(svg).toContain(">2/4<");
    expect(svg).toContain(">3/10<");
  });

  it("stops when branches from one point don't add up to 1", () => {
    expect(() => parseTree("H 1/2\nT 1/3")).toThrow("the branches from the start add up to 5/6, not 1");
    expect(() => parseTree("H 1/2\n  H 1/2\n  T 1/4\nT 1/2")).toThrow(/after H add up to 3\/4/);
    expect(() => parseTree("heads half")).toThrow(/should look like/);
  });
});

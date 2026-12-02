import { describe, expect, it } from "vitest";
import { GraphError, graphSvg, parseExpression, parseGraph } from "./graph.js";

describe("expressions", () => {
  it("reads implicit products, powers and functions", () => {
    expect(parseExpression("2x^2 - 3x + 1")(2)).toBe(3);
    expect(parseExpression("3(x+1)")(1)).toBe(6);
    expect(parseExpression("-x^2")(3)).toBe(-9);
    expect(parseExpression("2^-1")(0)).toBe(0.5);
    expect(parseExpression("sin(pi/2)")(0)).toBeCloseTo(1);
    expect(parseExpression("xsin x")(Math.PI / 2)).toBeCloseTo(Math.PI / 2);
    expect(parseExpression("abs(x - 2)")(0)).toBe(2);
    expect(parseExpression("e^x")(0)).toBe(1);
    expect(parseExpression("x^(1/3)")(-8)).toBeCloseTo(-2);
    expect(parseExpression("1/(x - 1)")(3)).toBe(0.5);
  });
  it("refuses unknown names", () => {
    expect(() => parseExpression("2y + 1")).toThrow(GraphError);
  });
});

describe("graphs", () => {
  it("checks that a marked point lies on its curve", () => {
    expect(() => parseGraph("plot: x^2 - 1\npoint: 1, 0 | A | on 1")).not.toThrow();
    expect(() => parseGraph("plot: x^2 - 1\npoint: 1, 1 | A | on 1")).toThrow(/not on y = x\^2 - 1/);
  });
  it("breaks a curve at an asymptote instead of joining across it", () => {
    const svg = graphSvg(parseGraph("x: -4 4\ny: -4 4\nplot: 1/x"));
    const curves = svg.match(/stroke-width="1.7"/g) ?? [];
    expect(curves.length).toBe(2);
  });
  it("lets each axis fill the frame with scale: free, for rupees against units", () => {
    const equal = graphSvg(parseGraph("x: 0 7\ny: 0 170\nplot: 100/x"));
    const free = graphSvg(parseGraph("x: 0 7\ny: 0 170\nscale: free\nplot: 100/x"));
    const width = (svg: string) => Number(/viewBox="0 0 ([\d.]+)/.exec(svg)?.[1]);
    expect(width(equal)).toBeLessThan(60);
    expect(width(free)).toBeGreaterThan(300);
    expect(() => parseGraph("scale: tight")).toThrow(/scale: write "free"/);
  });
  it("keeps |x| inside a label and allows an empty label", () => {
    const spec = parseGraph("plot: abs(x) | y = |x|\npoint: 0, 0 | | on 1");
    expect(spec.plots[0]?.label).toBe("y = |x|");
    expect(spec.points[0]?.label).toBe("");
    expect(spec.points[0]?.on).toBe(1);
  });
  it("leaves a step function's steps unjoined", () => {
    const svg = graphSvg(parseGraph("x: -2 2\ny: -2 2\nplot: floor(x)"));
    expect((svg.match(/stroke-width="1.7"/g) ?? []).length).toBe(4);
  });
  it("labels x marks in multiples of π", () => {
    const svg = graphSvg(parseGraph("x: 0 2pi\ny: -1 1\nticks: pi/2\nplot: sin x"));
    expect(svg).toContain(">π/2<");
    expect(svg).toContain(">3π/2<");
    expect(svg).toContain(">2π<");
  });
  it("draws only the stretch asked for", () => {
    const svg = graphSvg(parseGraph("x: -2 2\ny: -2 2\nplot: x | from 0 to 1"));
    const d = /<path d="(M[^"]+)" fill="none" stroke="#c42a2a" stroke-width="1.7"/.exec(svg)?.[1] ?? "";
    expect(d.startsWith("M137 137")).toBe(true);
  });
  it("shades the area under a curve", () => {
    const svg = graphSvg(parseGraph("x: 0 3\ny: 0 5\nplot: x^2\nshade: 1 | from 0 to 2"));
    expect(svg).toContain('fill-opacity="0.13"');
    expect(() => parseGraph("plot: x\nshade: 2 | from 0 to 1")).toThrow(/no plot 2/);
  });
  it("works out a feasible region and checks its corners", () => {
    const src =
      "x: -1 7\ny: -1 6\nregion: x + 2y <= 8\nregion: 3x + 2y <= 12\nregion: x >= 0\nregion: y >= 0\n";
    expect(() => parseGraph(`${src}corner: 0, 0\ncorner: 4, 0\ncorner: 2, 3\ncorner: 0, 4`)).not.toThrow();
    expect(() => parseGraph(`${src}corner: 0, 0\ncorner: 4, 0\ncorner: 3, 2\ncorner: 0, 4`)).toThrow(
      /not a corner/,
    );
    expect(() => parseGraph(`${src}corner: 0, 0\ncorner: 4, 0\ncorner: 0, 4`)).toThrow(
      /also has the corner \(2, 3\)/,
    );
    expect(graphSvg(parseGraph(src))).toContain('fill-opacity="0.14"');
  });
  it("uses equal units on both axes", () => {
    const svg = graphSvg(parseGraph("x: -2 2\ny: -1 3\nplot: x"));
    expect(svg).toContain('viewBox="0 0 274 274"');
  });
});

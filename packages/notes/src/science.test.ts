import { describe, expect, it } from "vitest";
import {
  cycleSvg,
  flowSvg,
  gametes,
  lensImage,
  punnett,
  punnettHtml,
  raysFigure,
  ScienceError,
} from "./science.js";

describe("Punnett squares (D-092)", () => {
  it("works out gametes for one or two genes, and for sex chromosomes", () => {
    expect(gametes("Tt")).toEqual(["T", "t"]);
    expect(gametes("TtRr")).toEqual(["TR", "Tr", "tR", "tr"]);
    expect(gametes("XY")).toEqual(["X", "Y"]);
    expect(() => gametes("Tr")).toThrow(/not a pair of alleles/);
  });

  it("computes the monohybrid ratios Mendel found", () => {
    const r = punnett("cross: Tt x Tt\ntraits: T = tall | t = dwarf");
    expect([...r.genotypes]).toEqual([
      ["TT", 1],
      ["Tt", 2],
      ["tt", 1],
    ]);
    expect([...r.phenotypes]).toEqual([
      ["tall", 3],
      ["dwarf", 1],
    ]);
  });

  it("stops the build when the stated ratio is wrong", () => {
    expect(() => punnett("cross: Tt x tt\ntraits: T = tall | t = dwarf\nexpect: tall=3 dwarf=1")).toThrow(
      "expected tall = 3, but the cross gives 2 out of 4",
    );
    expect(() => punnett("cross: Tt and tt")).toThrow(/write the cross like/);
  });

  it("handles sex determination and shows the simplified ratio", () => {
    const html = punnettHtml("cross: XX x XY\ntraits: XX = girl | XY = boy\nexpect: girl=2 boy=2");
    expect(html).toContain("2 girl : 2 boy (= 1 : 1)");
  });
});

describe("cycles and flows (D-092)", () => {
  it("draws every stage, by hand when asked", () => {
    const svg = cycleSvg("Egg | 3 days\nLarva\nPupa\nAdult", { hand: true, seed: 2 });
    for (const stage of ["Egg", "Larva", "Pupa", "Adult", "3 days"]) expect(svg).toContain(`>${stage}<`);
    expect(flowSvg("direction: right\nA\nB")).toContain(">B<");
    expect(() => cycleSvg("Only one")).toThrow(ScienceError);
  });

  it("keeps flows at text size; across the page, each box is as wide as its name (D-096)", () => {
    const svg = flowSvg("direction: right\nSource\nTransmitter\nUser");
    // Widths 88 + 143 + 70, two gaps of 24, a margin of 10 each side: 369 units at 0.7.
    expect(svg).toContain('class="sci flow--fixed" width="258" viewBox="0 0 369 54"');
    // Down the page: boxes 170 wide plus margins, the same scale.
    expect(flowSvg("A\nB")).toContain('class="sci flow--fixed" width="133" viewBox="0 0 190 110"');
  });
});

describe("lens ray diagrams (D-095)", () => {
  it("places the image of a convex lens by the lens formula", () => {
    expect(lensImage("convex", 10, 30).v).toBeCloseTo(15);
    expect(lensImage("convex", 10, 30).nature).toMatch(/between F and 2F.*real, inverted, diminished/);
    expect(lensImage("convex", 10, 20).nature).toMatch(/at 2F.*same size/);
    expect(lensImage("convex", 10, 15).nature).toMatch(/beyond 2F.*magnified/);
    expect(lensImage("convex", 10, 10).v).toBeNull();
    const virtual = lensImage("convex", 10, 5);
    expect(virtual.v).toBeCloseTo(-10);
    expect(virtual.nature).toMatch(/virtual, erect, magnified/);
  });

  it("always gives a virtual, erect, diminished image for a concave lens", () => {
    const img = lensImage("concave", 10, 20);
    expect(img.v).toBeCloseTo(-20 / 3);
    expect(img.nature).toMatch(/virtual, erect, diminished/);
  });

  it("draws the figure and states the image, and rejects bad input", () => {
    const html = raysFigure("lens: convex\nf: 10\nu: 30");
    expect(html).toContain("<svg");
    expect(html).toContain("real, inverted, diminished");
    expect(() => raysFigure("lens: flat\nf: 10\nu: 30")).toThrow(ScienceError);
    expect(() => raysFigure("lens: convex\nf: 0\nu: 30")).toThrow(/focal length/);
  });
});

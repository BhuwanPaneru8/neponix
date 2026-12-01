import { describe, expect, it } from "vitest";
import { parseSolid, SHAPES, SolidError, solidSvg } from "./solids.js";

describe("solids drawn from a description (D-090)", () => {
  it("reads the shape and its labels", () => {
    const spec = parseSolid("shape: pyramid\nlabels: a = 12 cm | h = 8 cm | l");
    expect(spec.shape).toBe("pyramid");
    expect([...spec.labels]).toEqual([
      ["a", "a = 12 cm"],
      ["h", "h = 8 cm"],
      ["l", "l"],
    ]);
  });

  it("refuses unknown shapes and labels a shape doesn't have, saying what is allowed", () => {
    expect(() => parseSolid("shape: star")).toThrow(/shape must be one of/);
    expect(() => parseSolid("shape: cone\nlabels: a")).toThrow(/a cone has labels r, h, l, not "a"/);
    expect(() => parseSolid("nonsense")).toThrow(SolidError);
  });

  it("draws every shape, with hidden edges dashed and escaped labels", () => {
    for (const shape of Object.keys(SHAPES)) {
      const svg = solidSvg(parseSolid(`shape: ${shape}`), { hand: true, seed: 5 });
      expect(svg).toMatch(/^<svg class="solid"/);
      expect(svg).toContain("<path ");
    }
    const cone = solidSvg(parseSolid("shape: cone\nlabels: r = <7> cm | h | l"));
    expect(cone).toContain("stroke-dasharray");
    expect(cone).toContain("r = &lt;7&gt; cm");
    expect(cone).toContain('class="sk-label sk-label--red">l<');
  });

  it("draws the same picture from the same seed", () => {
    const spec = parseSolid("shape: cylinder-cone\nlabels: r | H | h | l");
    expect(solidSvg(spec, { hand: true, seed: 9 })).toBe(solidSvg(spec, { hand: true, seed: 9 }));
    expect(solidSvg(spec, { hand: true, seed: 9 })).not.toBe(solidSvg(spec, { hand: true, seed: 10 }));
  });
});

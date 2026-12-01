import { describe, expect, it } from "vitest";
import { random, sketchCircle, sketchHatch, sketchRect } from "./sketch.js";
import { parseVenn, vennSvg } from "./venn.js";

describe("hand-drawn shapes (D-089)", () => {
  it("draws the same picture every time from the same seed, and a different one from another", () => {
    expect(sketchCircle(100, 100, 50, 7)).toBe(sketchCircle(100, 100, 50, 7));
    expect(sketchCircle(100, 100, 50, 7)).not.toBe(sketchCircle(100, 100, 50, 8));
    const a = random(3);
    const b = random(3);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it("traces a circle twice and stays close to the true circle", () => {
    const svg = sketchCircle(200, 150, 90, 11);
    expect(svg.match(/<path /g)).toHaveLength(2);
    const numbers = [...svg.matchAll(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g)].map((m) => [
      Number(m[1]),
      Number(m[2]),
    ]);
    for (const [x, y] of numbers) {
      // Control points sit near the circle too: never more than a few per cent off.
      expect(Math.abs(Math.hypot((x ?? 0) - 200, (y ?? 0) - 150) - 90)).toBeLessThan(90 * 0.12);
    }
  });

  it("draws rectangles as four strokes and hatching as one path", () => {
    expect(sketchRect(10, 10, 100, 50, 1).match(/<path /g)).toHaveLength(4);
    expect(sketchHatch(100, 80, 2).match(/<path /g)).toHaveLength(1);
  });

  it("uses hand-drawn shapes only for handwritten notes", () => {
    const spec = parseVenn("sets: A | B\nshade: ab");
    const drawnCircle = 'fill="none" stroke="#111" stroke-width="1.6"';
    expect(vennSvg(spec, "d")).toContain(drawnCircle);
    const hand = vennSvg(spec, "d", { hand: true });
    expect(hand).not.toContain(drawnCircle);
    expect(hand).toContain('stroke-linecap="round"');
  });
});

describe("hand-sketching an author's drawing (D-092)", () => {
  it("re-draws lines, rectangles, circles and polylines at their real positions", async () => {
    const { sketchifySvg } = await import("./sketch.js");
    const svg = sketchifySvg(
      '<svg><line x1="10" y1="20" x2="110" y2="20" stroke="#000" stroke-width="2"/><rect x="0" y="0" width="50" height="30"/><circle cx="60" cy="60" r="10" fill="#ff0"/><polyline points="0,0 10,10 20,0"/><text x="5" y="5">a</text></svg>',
      4,
    );
    expect(svg).not.toContain("<line");
    expect(svg).not.toContain("M0 0Q0 0 0 0");
    expect(svg).toMatch(/<path d="M\d+(\.\d)? 2\d/); // the line still starts near y = 20
    expect(svg).toContain('fill="#ff0"'); // filled shapes keep their fill
    expect(svg).toContain("<text");
    expect(svg.match(/<path /g)?.length).toBeGreaterThanOrEqual(4);
  });
});

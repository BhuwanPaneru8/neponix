/**
 * Hand-drawn shapes for handwritten notes (D-089). Lines wobble a little, circles don't quite
 * close, and each shape is traced twice with a lighter second stroke, the way a pen goes over a
 * line. The wobble comes from a seeded random sequence, so the same source always draws the same
 * picture (builds are repeatable and diffs stay quiet). Everything stays vector: sharp in print.
 */

/** A small, fast seeded random generator (mulberry32). */
export function random(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => Math.round(n * 10) / 10;

/** A smooth path through points (Catmull–Rom turned into cubic Béziers). */
export function smooth(points: [number, number][]): string {
  if (points.length < 2) return "";
  const [first] = points;
  let d = `M${f(first?.[0] ?? 0)} ${f(first?.[1] ?? 0)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    if (!p0 || !p1 || !p2 || !p3) continue;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += `C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

/** One pen stroke around a circle: starts anywhere, overshoots a little past the start. */
function circleStroke(cx: number, cy: number, r: number, rnd: () => number): string {
  const start = rnd() * Math.PI * 2;
  const turn = Math.PI * 2 * (1.03 + rnd() * 0.05);
  const steps = 22;
  const wobble = r * 0.016;
  const points: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const a = start + (turn * i) / steps;
    // The radius drifts slowly, as a hand does, rather than jittering point to point.
    const rr = r + Math.sin(a * 2 + start) * wobble + (rnd() - 0.5) * wobble * 0.8;
    points.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  return smooth(points);
}

/** One pen stroke along a straight line, slightly bowed, with the ends a touch long. */
export function lineStroke(x1: number, y1: number, x2: number, y2: number, rnd: () => number): string {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const over = 1.5 + rnd() * 2.5;
  const bow = (rnd() - 0.5) * Math.min(4, len * 0.012);
  const sx = x1 - ux * over * rnd();
  const sy = y1 - uy * over * rnd();
  const ex = x2 + ux * over * rnd();
  const ey = y2 + uy * over * rnd();
  const mx = (sx + ex) / 2 - uy * bow;
  const my = (sy + ey) / 2 + ux * bow;
  return `M${f(sx)} ${f(sy)}Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}`;
}

export interface Pen {
  ink?: string;
  width?: number;
}

/** A hand-drawn circle: a firm stroke and a lighter second pass. */
export function sketchCircle(cx: number, cy: number, r: number, seed: number, pen: Pen = {}): string {
  const rnd = random(seed);
  const ink = pen.ink ?? "#1d1c1a";
  const w = pen.width ?? 1.7;
  return `<path d="${circleStroke(cx, cy, r, rnd)}" fill="none" stroke="${ink}" stroke-width="${w}" stroke-linecap="round"/><path d="${circleStroke(cx, cy, r, rnd)}" fill="none" stroke="${ink}" stroke-width="${f(w * 0.55)}" stroke-linecap="round" opacity="0.55"/>`;
}

/** A hand-drawn rectangle: four separate strokes that cross at the corners. */
export function sketchRect(x: number, y: number, w: number, h: number, seed: number, pen: Pen = {}): string {
  const rnd = random(seed);
  const ink = pen.ink ?? "#1d1c1a";
  const sw = pen.width ?? 1.5;
  const edges: [number, number, number, number][] = [
    [x, y, x + w, y],
    [x + w, y, x + w, y + h],
    [x + w, y + h, x, y + h],
    [x, y + h, x, y],
  ];
  return edges
    .map(
      ([a, b, c, d]) =>
        `<path d="${lineStroke(a, b, c, d, rnd)}" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/>`,
    )
    .join("");
}

/** Pencil hatching across an area: lines at about 45°, unevenly spaced, slightly wavy. */
export function sketchHatch(width: number, height: number, seed: number, ink = "#57534e"): string {
  const rnd = random(seed);
  const strokes: string[] = [];
  for (let x = -height; x < width; x += 6.5 + rnd() * 2) {
    strokes.push(lineStroke(x, height + 4, x + height, -4, rnd));
  }
  return `<path d="${strokes.join("")}" fill="none" stroke="${ink}" stroke-width="1.1" stroke-linecap="round" opacity="0.85"/>`;
}

/** One pen stroke around an ellipse, overshooting a little, like circleStroke. */
function ellipseStroke(cx: number, cy: number, rx: number, ry: number, rnd: () => number): string {
  const start = rnd() * Math.PI * 2;
  const turn = Math.PI * 2 * (1.03 + rnd() * 0.04);
  const steps = 24;
  const points: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const a = start + (turn * i) / steps;
    const k = 1 + Math.sin(a * 2 + start) * 0.015 + (rnd() - 0.5) * 0.012;
    points.push([cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)]);
  }
  return smooth(points);
}

const attrsOf = (tag: string): Map<string, string> => {
  const out = new Map<string, string>();
  for (const m of tag.matchAll(/([a-zA-Z][\w:-]*)="([^"]*)"/g)) if (m[1]) out.set(m[1], m[2] ?? "");
  return out;
};

/**
 * Re-draws the plain shapes of an author's SVG by hand (D-092): lines, rectangles, circles,
 * ellipses, polylines and polygons become pen strokes; filled shapes keep their fill with a
 * hand-drawn outline on top. Paths and text are left as they are. Repeatable from the seed.
 */
export function sketchifySvg(svg: string, seed: number): string {
  const rnd = random(seed);
  const num = (a: Map<string, string>, k: string) => Number(a.get(k) ?? 0);
  return svg.replace(
    /<(line|rect|circle|ellipse|polyline|polygon)\b([^>]*?)\/>/g,
    (whole, kind: string, rest: string) => {
      const a = attrsOf(rest);
      const keep = ["stroke", "stroke-width", "stroke-dasharray", "class", "opacity"]
        .filter((k) => a.has(k))
        .map((k) => `${k}="${a.get(k)}"`)
        .join(" ");
      const strokeAttrs = `fill="none" stroke-linecap="round" stroke-linejoin="round" ${keep}${a.has("stroke") ? "" : ` stroke="#1d1c1a"`}`;
      const fill = a.get("fill");
      const filled = fill && fill !== "none" ? whole.replace(/stroke="[^"]*"/, 'stroke="none"') : "";
      let d = "";
      if (kind === "line") d = lineStroke(num(a, "x1"), num(a, "y1"), num(a, "x2"), num(a, "y2"), rnd);
      else if (kind === "rect") {
        const [x, y, w, h] = [num(a, "x"), num(a, "y"), num(a, "width"), num(a, "height")];
        d = [
          lineStroke(x, y, x + w, y, rnd),
          lineStroke(x + w, y, x + w, y + h, rnd),
          lineStroke(x + w, y + h, x, y + h, rnd),
          lineStroke(x, y + h, x, y, rnd),
        ].join("");
      } else if (kind === "circle")
        d = ellipseStroke(num(a, "cx"), num(a, "cy"), num(a, "r"), num(a, "r"), rnd);
      else if (kind === "ellipse")
        d = ellipseStroke(num(a, "cx"), num(a, "cy"), num(a, "rx"), num(a, "ry"), rnd);
      else {
        const values = (a.get("points") ?? "")
          .trim()
          .split(/[\s,]+/)
          .map(Number);
        const pts: [number, number][] = [];
        for (let i = 0; i + 1 < values.length; i += 2) pts.push([values[i] ?? 0, values[i + 1] ?? 0]);
        if (kind === "polygon" && pts[0]) pts.push(pts[0]);
        d = pts
          .slice(1)
          .map((p, i) => lineStroke(pts[i]?.[0] ?? 0, pts[i]?.[1] ?? 0, p[0], p[1], rnd))
          .join("");
      }
      return `${filled}<path d="${d}" ${strokeAttrs}/>`;
    },
  );
}

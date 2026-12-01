import { lineStroke, random, sketchCircle, smooth } from "./sketch.js";

/**
 * Geometry figures from a short description (D-091): points by coordinates (y up, any unit),
 * then what to draw. The picture is scaled to fit; every named point is labelled away from the
 * middle of the figure unless told otherwise.
 *
 * ```figure Parallelograms on the same base
 * A = (0, 0)
 * B = (6, 0)
 * C = (8, 3)
 * D = (2, 3)
 * polygon A B C D
 * segment D B dashed
 * angle D A B "60°"
 * right D E B
 * ticks A B 1
 * arrows A B 1
 * shade A B D
 * ```
 *
 * Commands: polygon, segment, ray, circle (O r | O through P), arc (O r from to, degrees),
 * angle P Q R "text", right P Q R, ticks P Q n, arrows P Q n, shade P Q R…, dot P, text x y "…",
 * label P above|below|left|right|above-left|…, hide P. Add `dashed` or `red` to a line command,
 * and "text" to a segment to write along it. Mistakes stop the build with the line number.
 */

export class FigureError extends Error {}

type Pt = { x: number; y: number };
type Style = { dashed: boolean; red: boolean; text: string };

interface Command {
  kind: string;
  args: string[];
  numbers: number[];
  style: Style;
  line: number;
}

export interface FigureSpec {
  points: Map<string, Pt>;
  commands: Command[];
  placement: Map<string, string>;
  hidden: Set<string>;
}

const NUM = /^-?\d+(\.\d+)?$/;

export function parseFigure(source: string): FigureSpec {
  const points = new Map<string, Pt>();
  const commands: Command[] = [];
  const placement = new Map<string, string>();
  const hidden = new Set<string>();
  source.split("\n").forEach((raw, i) => {
    const line = i + 1;
    const text = raw.replace(/#.*$/, "").trim();
    if (!text) return;
    const point = /^([A-Za-z][A-Za-z0-9']*)\s*=\s*\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)$/.exec(text);
    if (point?.[1]) {
      points.set(point[1], { x: Number(point[2]), y: Number(point[3]) });
      return;
    }
    const quoted = /"([^"]*)"/.exec(text)?.[1] ?? "";
    const words = text
      .replace(/"[^"]*"/, "")
      .trim()
      .split(/\s+/);
    const [kind = "", ...rest] = words;
    const style: Style = { dashed: rest.includes("dashed"), red: rest.includes("red"), text: quoted };
    const args = rest.filter((w) => w !== "dashed" && w !== "red");
    const numbers = args.filter((a) => NUM.test(a)).map(Number);
    const names = args.filter((a) => !NUM.test(a) && a !== "through" && a !== "from" && a !== "to");
    if (kind === "label") {
      placement.set(names[0] ?? "", names[1] ?? "");
      return;
    }
    if (kind === "hide") {
      for (const n of names) hidden.add(n);
      return;
    }
    const known = [
      "polygon",
      "segment",
      "ray",
      "circle",
      "arc",
      "angle",
      "right",
      "ticks",
      "arrows",
      "shade",
      "dot",
      "text",
    ];
    if (!known.includes(kind)) throw new FigureError(`line ${line}: unknown command "${kind}"`);
    commands.push({ kind, args: names, numbers, style, line });
  });
  for (const c of commands) {
    for (const n of c.args) {
      if (!points.has(n)) throw new FigureError(`line ${c.line}: no point named "${n}"`);
    }
    const need: Record<string, number> = {
      polygon: 3,
      segment: 2,
      ray: 2,
      angle: 3,
      right: 3,
      ticks: 2,
      arrows: 2,
      shade: 3,
      dot: 1,
    };
    if ((need[c.kind] ?? 0) > c.args.length) {
      throw new FigureError(`line ${c.line}: ${c.kind} needs ${need[c.kind]} points`);
    }
  }
  return { points, commands, placement, hidden };
}

const INK = "#1d1c1a";
const RED = "#c42a2a";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const f = (n: number) => Math.round(n * 10) / 10;

/** The figure as SVG, about 360 units wide. */
export function figureSvg(spec: FigureSpec, options: { hand?: boolean; seed?: number } = {}): string {
  const hand = options.hand === true;
  const rnd = random(options.seed ?? 1);
  const all = [...spec.points.values()];
  if (all.length === 0) throw new FigureError("a figure needs at least one point");

  // Fit everything (points and circles) into the picture.
  let minX = Math.min(...all.map((p) => p.x));
  let maxX = Math.max(...all.map((p) => p.x));
  let minY = Math.min(...all.map((p) => p.y));
  let maxY = Math.max(...all.map((p) => p.y));
  for (const c of spec.commands) {
    if (c.kind !== "circle") continue;
    const o = spec.points.get(c.args[0] ?? "");
    const r = radiusOf(spec, c);
    if (o) {
      minX = Math.min(minX, o.x - r);
      maxX = Math.max(maxX, o.x + r);
      minY = Math.min(minY, o.y - r);
      maxY = Math.max(maxY, o.y + r);
    }
  }
  const width = 360;
  const pad = 34;
  const k = (width - 2 * pad) / Math.max(maxX - minX, 1e-6);
  const height = Math.max(120, (maxY - minY) * k + 2 * pad);
  const X = (p: Pt) => pad + (p.x - minX) * k;
  const Y = (p: Pt) => height - pad - (p.y - minY) * k;
  const P = (name: string) => {
    const p = spec.points.get(name) as Pt;
    return { x: X(p), y: Y(p) };
  };
  const centre = {
    x: all.reduce((s, p) => s + X(p), 0) / all.length,
    y: all.reduce((s, p) => s + Y(p), 0) / all.length,
  };

  const parts: string[] = [];
  const back: string[] = [];
  const stroke = (d: string, s: Partial<Style> = {}, w = hand ? 1.6 : 1.3) =>
    `<path d="${d}" fill="none" stroke="${s.red ? RED : INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${
      s.dashed ? ` stroke-dasharray="${hand ? "6 5" : "5 4"}"` : ""
    }/>`;
  const seg = (a: Pt, b: Pt, s: Partial<Style> = {}, w?: number) =>
    stroke(hand ? lineStroke(a.x, a.y, b.x, b.y, rnd) : `M${f(a.x)} ${f(a.y)}L${f(b.x)} ${f(b.y)}`, s, w);
  const arcPath = (c: Pt, r: number, a0: number, a1: number) => {
    const steps = Math.max(8, Math.ceil(Math.abs(a1 - a0) / 8));
    const pts: [number, number][] = [];
    for (let i = 0; i <= steps; i++) {
      const a = ((a0 + ((a1 - a0) * i) / steps) * Math.PI) / 180;
      const rr = r * (1 + (hand ? (rnd() - 0.5) * 0.006 : 0));
      pts.push([c.x + rr * Math.cos(a), c.y - rr * Math.sin(a)]);
    }
    return smooth(pts);
  };
  const text = (x: number, y: number, t: string, cls = "fg-label", anchor = "middle") =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" dominant-baseline="middle" class="${cls}">${esc(t)}</text>`;
  const angleOf = (from: Pt, to: Pt) => (Math.atan2(-(to.y - from.y), to.x - from.x) * 180) / Math.PI;

  for (const c of spec.commands) {
    const pts = c.args.map(P);
    switch (c.kind) {
      case "polygon":
        pts.forEach((a, i) => {
          parts.push(seg(a, pts[(i + 1) % pts.length] as Pt, c.style));
        });
        break;
      case "segment": {
        const [a, b] = pts as [Pt, Pt];
        parts.push(seg(a, b, c.style));
        if (c.style.text) {
          // Text on the outer side of the segment.
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          let nx = -(b.y - a.y);
          let ny = b.x - a.x;
          const len = Math.hypot(nx, ny) || 1;
          nx /= len;
          ny /= len;
          if (
            (mx + nx - centre.x) ** 2 + (my + ny - centre.y) ** 2 <
            (mx - nx - centre.x) ** 2 + (my - ny - centre.y) ** 2
          ) {
            nx = -nx;
            ny = -ny;
          }
          parts.push(
            text(mx + nx * 15, my + ny * 15, c.style.text, c.style.red ? "fg-label fg-red" : "fg-label"),
          );
        }
        break;
      }
      case "ray": {
        const [a, b] = pts as [Pt, Pt];
        const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        const extra = 40;
        parts.push(
          seg(a, { x: b.x + ((b.x - a.x) / len) * extra, y: b.y + ((b.y - a.y) / len) * extra }, c.style),
        );
        break;
      }
      case "circle": {
        const o = pts[0] as Pt;
        const r = radiusOf(spec, c) * k;
        if (hand) {
          parts.push(
            sketchCircle(o.x, o.y, r, Math.floor(rnd() * 1e6), { width: 1.5, ink: c.style.red ? RED : INK }),
          );
        } else {
          parts.push(
            `<circle cx="${f(o.x)}" cy="${f(o.y)}" r="${f(r)}" fill="none" stroke="${c.style.red ? RED : INK}" stroke-width="1.3"${c.style.dashed ? ' stroke-dasharray="5 4"' : ""}/>`,
          );
        }
        break;
      }
      case "arc": {
        const o = pts[0] as Pt;
        const [r = 1, a0 = 0, a1 = 90] = c.numbers;
        parts.push(stroke(arcPath(o, r * k, a0, a1), c.style, 1.1));
        break;
      }
      case "angle": {
        const [a, q, b] = pts as [Pt, Pt, Pt];
        let s0 = angleOf(q, a);
        let s1 = angleOf(q, b);
        let sweep = (s1 - s0 + 360) % 360;
        if (sweep > 180) {
          [s0, s1] = [s1, s0];
          sweep = 360 - sweep;
        }
        const r = 22;
        parts.push(stroke(arcPath(q, r, s0, s0 + sweep), { red: true }, 1.3));
        if (c.style.text) {
          const mid = ((s0 + sweep / 2) * Math.PI) / 180;
          parts.push(
            text(q.x + Math.cos(mid) * (r + 15), q.y - Math.sin(mid) * (r + 15), c.style.text, "fg-angle"),
          );
        }
        break;
      }
      case "right": {
        const [a, q, b] = pts as [Pt, Pt, Pt];
        const u = unit(q, a);
        const v = unit(q, b);
        const s = 11;
        const p1 = { x: q.x + u.x * s, y: q.y + u.y * s };
        const p3 = { x: q.x + v.x * s, y: q.y + v.y * s };
        const p2 = { x: p1.x + v.x * s, y: p1.y + v.y * s };
        parts.push(seg(p1, p2, {}, 1.1), seg(p2, p3, {}, 1.1));
        break;
      }
      case "ticks":
      case "arrows": {
        const [a, b] = pts as [Pt, Pt];
        const n = Math.max(1, Math.min(3, c.numbers[0] ?? 1));
        const u = unit(a, b);
        const nrm = { x: -u.y, y: u.x };
        const m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        for (let i = 0; i < n; i++) {
          const o = (i - (n - 1) / 2) * 6;
          const cx = m.x + u.x * o;
          const cy = m.y + u.y * o;
          if (c.kind === "ticks") {
            parts.push(
              seg(
                { x: cx - nrm.x * 6, y: cy - nrm.y * 6 },
                { x: cx + nrm.x * 6, y: cy + nrm.y * 6 },
                {},
                1.2,
              ),
            );
          } else {
            const tip = { x: cx + u.x * 4, y: cy + u.y * 4 };
            parts.push(
              seg({ x: tip.x - u.x * 7 + nrm.x * 5, y: tip.y - u.y * 7 + nrm.y * 5 }, tip, {}, 1.2),
              seg({ x: tip.x - u.x * 7 - nrm.x * 5, y: tip.y - u.y * 7 - nrm.y * 5 }, tip, {}, 1.2),
            );
          }
        }
        break;
      }
      case "shade": {
        const d = `${pts.map((p, i) => `${i ? "L" : "M"}${f(p.x)} ${f(p.y)}`).join("")}Z`;
        back.push(`<path d="${d}" fill="${hand ? "#fff1a8" : "#ececec"}" opacity="${hand ? 0.8 : 1}"/>`);
        break;
      }
      case "dot": {
        const p = pts[0] as Pt;
        parts.push(`<circle cx="${f(p.x)}" cy="${f(p.y)}" r="2.6" fill="${INK}"/>`);
        break;
      }
      case "text": {
        const [x = 0, y = 0] = c.numbers;
        parts.push(
          text(X({ x, y }), Y({ x, y }), c.style.text, c.style.red ? "fg-label fg-red" : "fg-label"),
        );
        break;
      }
    }
  }

  // Point labels, pushed away from the middle of the figure (or where the author says).
  const dirs: Record<string, [number, number]> = {
    above: [0, -1],
    below: [0, 1],
    left: [-1, 0],
    right: [1, 0],
    "above-left": [-0.75, -0.75],
    "above-right": [0.75, -0.75],
    "below-left": [-0.75, 0.75],
    "below-right": [0.75, 0.75],
  };
  for (const [name] of spec.points) {
    if (spec.hidden.has(name)) continue;
    const p = P(name);
    let d = dirs[spec.placement.get(name) ?? ""];
    if (!d) {
      const dx = p.x - centre.x;
      const dy = p.y - centre.y;
      const len = Math.hypot(dx, dy);
      d = len < 1 ? [0, -1] : [dx / len, dy / len];
    }
    parts.push(text(p.x + d[0] * 15, p.y + d[1] * 15, name, "fg-point"));
  }

  return `<svg class="geo" viewBox="0 0 ${width} ${f(height)}" role="img" aria-label="Geometry figure with points ${esc([...spec.points.keys()].join(", "))}" xmlns="http://www.w3.org/2000/svg">${back.join("")}${parts.join("")}</svg>`;
}

function unit(a: Pt, b: Pt): Pt {
  const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  return { x: (b.x - a.x) / len, y: (b.y - a.y) / len };
}

function radiusOf(spec: FigureSpec, c: Command): number {
  if (c.args[1]) {
    const o = spec.points.get(c.args[0] ?? "") as Pt;
    const p = spec.points.get(c.args[1]) as Pt;
    return Math.hypot(p.x - o.x, p.y - o.y);
  }
  return c.numbers[0] ?? 1;
}

import { lineStroke, random, smooth } from "./sketch.js";

/**
 * Solids drawn from a short description (D-090), for mensuration chapters:
 *
 * ```solid A square-based pyramid
 * shape: pyramid
 * labels: a = 12 cm | h = 8 cm | l
 * ```
 *
 * Shapes: pyramid, cone, cylinder, hemisphere, sphere, cylinder-cone, cone-hemisphere,
 * cylinder-hemisphere and room. Hidden edges are dashed, heights get a right-angle mark, and the
 * slant height of a pyramid or cone is drawn in red. In handwritten notes every line is drawn by
 * hand (seeded, so builds repeat); in printed notes the same lines are straight.
 */

export class SolidError extends Error {}

export const SHAPES = {
  pyramid: ["a", "h", "l", "e"],
  cone: ["r", "h", "l"],
  cylinder: ["r", "h"],
  hemisphere: ["r"],
  sphere: ["r"],
  "cylinder-cone": ["r", "H", "h", "l"],
  "cone-hemisphere": ["r", "h", "l"],
  "cylinder-hemisphere": ["r", "h"],
  room: ["l", "b", "h", "door", "window"],
} as const;
export type Shape = keyof typeof SHAPES;

export interface SolidSpec {
  shape: Shape;
  /** Label text by key; a key given alone ("l") is drawn as just its letter. */
  labels: Map<string, string>;
}

export function parseSolid(source: string): SolidSpec {
  const fields = new Map<string, string>();
  for (const line of source.split("\n")) {
    if (!line.trim()) continue;
    const m = /^\s*([a-z]+)\s*:\s*(.*)$/.exec(line);
    if (!m?.[1]) throw new SolidError(`can't read the line "${line.trim()}"`);
    fields.set(m[1], (m[2] ?? "").trim());
  }
  const shape = fields.get("shape") as Shape | undefined;
  if (!shape || !(shape in SHAPES)) {
    throw new SolidError(`shape must be one of ${Object.keys(SHAPES).join(", ")}`);
  }
  const allowed: readonly string[] = SHAPES[shape];
  const labels = new Map<string, string>();
  for (const part of (fields.get("labels") ?? "").split("|")) {
    const text = part.trim();
    if (!text) continue;
    const key = /^([A-Za-z]+)/.exec(text)?.[1] ?? "";
    if (!allowed.includes(key)) {
      throw new SolidError(`a ${shape} has labels ${allowed.join(", ")}, not "${key}"`);
    }
    labels.set(key, text);
  }
  return { shape, labels };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const INK = "#1d1c1a";
const RED = "#c42a2a";

/** Draws lines, ellipse arcs and labels, by hand or straight. */
class Pen {
  private readonly rnd: () => number;
  readonly parts: string[] = [];
  constructor(
    private readonly hand: boolean,
    seed: number,
  ) {
    this.rnd = random(seed);
  }

  private stroke(d: string, o: { dash?: boolean; ink?: string; w?: number }) {
    const ink = o.ink ?? INK;
    const w = o.w ?? (this.hand ? 1.6 : 1.3);
    const dash = o.dash ? ` stroke-dasharray="${this.hand ? "6 5" : "5 4"}"` : "";
    this.parts.push(
      `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash}/>`,
    );
  }

  line(x1: number, y1: number, x2: number, y2: number, o: { dash?: boolean; ink?: string; w?: number } = {}) {
    this.stroke(this.hand ? lineStroke(x1, y1, x2, y2, this.rnd) : `M${x1} ${y1}L${x2} ${y2}`, o);
  }

  /** Part of an ellipse from angle t0 to t1 (radians; 0 is the right, π/2 the front/bottom). */
  arc(
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    t0: number,
    t1: number,
    o: { dash?: boolean; ink?: string; w?: number } = {},
  ) {
    const steps = 28;
    const pts: [number, number][] = [];
    const wob = this.hand ? Math.max(rx, ry) * 0.012 : 0;
    for (let i = 0; i <= steps; i++) {
      const t = t0 + ((t1 - t0) * i) / steps;
      const k = 1 + (wob ? ((this.rnd() - 0.5) * wob) / Math.max(rx, ry) : 0);
      pts.push([cx + rx * k * Math.cos(t), cy + ry * k * Math.sin(t)]);
    }
    this.stroke(smooth(pts), o);
  }

  /** A small right-angle mark at (x, y), opening towards (dx, dy) along the base and up. */
  rightAngle(x: number, y: number, dx: number) {
    const s = 13;
    this.line(x + dx * s, y, x + dx * s, y - s, { w: 1 });
    this.line(x + dx * s, y - s, x, y - s, { w: 1 });
  }

  label(
    x: number,
    y: number,
    text: string | undefined,
    anchor: "start" | "middle" | "end" = "middle",
    red = false,
  ) {
    if (!text) return;
    this.parts.push(
      `<text x="${x}" y="${y}" text-anchor="${anchor}" class="sk-label${red ? " sk-label--red" : ""}">${esc(text)}</text>`,
    );
  }
}

const PI = Math.PI;

function cone(p: Pen, L: Map<string, string>, cx: number, baseY: number, apexY: number, rx: number) {
  const ry = rx * 0.3;
  p.line(cx, apexY, cx - rx, baseY);
  p.line(cx, apexY, cx + rx, baseY);
  p.arc(cx, baseY, rx, ry, 0, PI);
  p.arc(cx, baseY, rx, ry, PI, 2 * PI, { dash: true });
  p.line(cx, apexY, cx, baseY, { dash: true });
  p.rightAngle(cx, baseY, 1);
  p.line(cx, baseY, cx + rx, baseY, { dash: true });
  p.label(cx - 8, (apexY + baseY) / 2 + 10, L.get("h"), "end");
  p.label(cx + rx / 2, baseY + ry + 20, L.get("r"));
  p.label(cx + rx / 2 + 16, (apexY + baseY) / 2, L.get("l"), "start", true);
}

function cylinder(p: Pen, cx: number, topY: number, bottomY: number, rx: number, top = true) {
  const ry = rx * 0.3;
  if (top) p.arc(cx, topY, rx, ry, 0, 2 * PI);
  p.line(cx - rx, topY, cx - rx, bottomY);
  p.line(cx + rx, topY, cx + rx, bottomY);
  p.arc(cx, bottomY, rx, ry, 0, PI);
  p.arc(cx, bottomY, rx, ry, PI, 2 * PI, { dash: true });
}

function dome(p: Pen, cx: number, y: number, r: number) {
  p.arc(cx, y, r, r, PI, 2 * PI);
}

/** The solid as a figure. `hand` draws it by hand; `seed` makes the drawing repeatable. */
export function solidSvg(spec: SolidSpec, options: { hand?: boolean; seed?: number } = {}): string {
  const hand = options.hand === true;
  const p = new Pen(hand, options.seed ?? 1);
  const L = spec.labels;
  let w = 340;
  let h = 300;
  switch (spec.shape) {
    case "cone":
      cone(p, L, 170, 245, 45, 85);
      break;
    case "pyramid": {
      h = 290;
      const FL: [number, number] = [70, 250];
      const FR: [number, number] = [235, 250];
      const BR: [number, number] = [285, 200];
      const BL: [number, number] = [120, 200];
      const O: [number, number] = [(FL[0] + BR[0]) / 2, (FL[1] + BR[1]) / 2];
      const V: [number, number] = [O[0], 40];
      const M: [number, number] = [(FL[0] + FR[0]) / 2, FL[1]];
      p.line(...FL, ...FR);
      p.line(...FR, ...BR);
      p.line(...BL, ...FL, { dash: true });
      p.line(...BL, ...BR, { dash: true });
      p.line(...V, ...FL);
      p.line(...V, ...FR);
      p.line(...V, ...BR);
      p.line(...V, ...BL, { dash: true });
      p.line(...V, ...O, { dash: true });
      p.line(...O, ...M, { dash: true });
      p.line(...V, ...M, { dash: true, ink: RED });
      p.label(M[0], FL[1] + 30, L.get("a"));
      p.label(V[0] + 10, (V[1] + O[1]) / 2 + 30, L.get("h"), "start");
      p.label((V[0] + M[0]) / 2 - 12, (V[1] + M[1]) / 2 + 22, L.get("l"), "end", true);
      p.label((V[0] + BR[0]) / 2 + 12, (V[1] + BR[1]) / 2, L.get("e"), "start");
      break;
    }
    case "cylinder": {
      cylinder(p, 170, 70, 240, 85);
      p.line(170, 70, 255, 70, { dash: true });
      p.label(212, 58, L.get("r"));
      p.label(267, 160, L.get("h"), "start");
      break;
    }
    case "hemisphere": {
      h = 230;
      dome(p, 170, 180, 110);
      p.arc(170, 180, 110, 30, 0, PI);
      p.arc(170, 180, 110, 30, PI, 2 * PI, { dash: true });
      p.line(170, 180, 280, 180, { dash: true });
      p.label(225, 172, L.get("r"));
      break;
    }
    case "sphere": {
      h = 280;
      p.arc(170, 140, 115, 115, 0, 2 * PI);
      p.arc(170, 140, 115, 32, 0, PI);
      p.arc(170, 140, 115, 32, PI, 2 * PI, { dash: true });
      p.line(170, 140, 285, 140, { dash: true });
      p.label(228, 132, L.get("r"));
      break;
    }
    case "cylinder-cone": {
      h = 385;
      const rx = 80;
      const junction = 190;
      const ry = rx * 0.3;
      p.line(170, 40, 170 - rx, junction);
      p.line(170, 40, 170 + rx, junction);
      p.line(170, 40, 170, junction, { dash: true });
      p.rightAngle(170, junction, 1);
      p.arc(170, junction, rx, ry, 0, PI);
      p.arc(170, junction, rx, ry, PI, 2 * PI, { dash: true });
      cylinder(p, 170, junction, 320, rx, false);
      p.line(170, 320, 250, 320, { dash: true });
      p.label(162, 125, L.get("h"), "end");
      p.label(170 + rx / 2 + 16, 110, L.get("l"), "start", true);
      p.label(262, 262, L.get("H"), "start");
      p.label(210, 370, L.get("r"));
      break;
    }
    case "cone-hemisphere": {
      h = 360;
      const rx = 75;
      const junction = 140;
      const ry = rx * 0.3;
      dome(p, 170, junction, rx);
      p.arc(170, junction, rx, ry, 0, PI);
      p.arc(170, junction, rx, ry, PI, 2 * PI, { dash: true });
      p.line(170 - rx, junction, 170, 335);
      p.line(170 + rx, junction, 170, 335);
      p.line(170, junction, 170, 335, { dash: true });
      p.line(170, junction, 170 + rx, junction, { dash: true });
      p.label(208, junction - 34, L.get("r"));
      p.label(162, 245, L.get("h"), "end");
      p.label(170 + rx / 2 + 14, 250, L.get("l"), "start", true);
      break;
    }
    case "cylinder-hemisphere": {
      h = 340;
      const rx = 80;
      const top = 140;
      dome(p, 170, top, rx);
      const ry = rx * 0.3;
      p.arc(170, top, rx, ry, 0, PI);
      p.arc(170, top, rx, ry, PI, 2 * PI, { dash: true });
      cylinder(p, 170, top, 300, rx, false);
      p.line(170, top, 250, top, { dash: true });
      p.label(210, top - 34, L.get("r"));
      p.label(262, 225, L.get("h"), "start");
      break;
    }
    case "room": {
      w = 380;
      h = 290;
      const [x0, y0, fw, fh, dx, dy] = [40, 90, 220, 170, 80, -55];
      // Front face, then the top and right faces going back.
      p.line(x0, y0, x0 + fw, y0);
      p.line(x0 + fw, y0, x0 + fw, y0 + fh);
      p.line(x0 + fw, y0 + fh, x0, y0 + fh);
      p.line(x0, y0 + fh, x0, y0);
      p.line(x0, y0, x0 + dx, y0 + dy);
      p.line(x0 + fw, y0, x0 + fw + dx, y0 + dy);
      p.line(x0 + dx, y0 + dy, x0 + fw + dx, y0 + dy);
      p.line(x0 + fw + dx, y0 + dy, x0 + fw + dx, y0 + fh + dy);
      p.line(x0 + fw, y0 + fh, x0 + fw + dx, y0 + fh + dy);
      p.line(x0, y0 + fh, x0 + dx, y0 + fh + dy, { dash: true });
      p.line(x0 + dx, y0 + fh + dy, x0 + fw + dx, y0 + fh + dy, { dash: true });
      p.line(x0 + dx, y0 + dy, x0 + dx, y0 + fh + dy, { dash: true });
      if (L.has("door")) {
        p.line(x0 + 22, y0 + fh, x0 + 22, y0 + 62);
        p.line(x0 + 22, y0 + 62, x0 + 68, y0 + 62);
        p.line(x0 + 68, y0 + 62, x0 + 68, y0 + fh);
      }
      if (L.has("window")) {
        p.line(x0 + 140, y0 + 50, x0 + 200, y0 + 50);
        p.line(x0 + 200, y0 + 50, x0 + 200, y0 + 100);
        p.line(x0 + 200, y0 + 100, x0 + 140, y0 + 100);
        p.line(x0 + 140, y0 + 100, x0 + 140, y0 + 50);
        p.line(x0 + 170, y0 + 50, x0 + 170, y0 + 100, { w: 1 });
      }
      p.label(x0 + fw / 2, y0 + fh + 28, L.get("l"));
      p.label(x0 + fw + dx / 2 + 14, y0 + fh + dy / 2 + 16, L.get("b"), "start");
      p.label(x0 - 8, y0 + fh / 2 + 4, L.get("h"), "end");
      break;
    }
  }
  return `<svg class="solid" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(describeSolid(spec))}" xmlns="http://www.w3.org/2000/svg">${p.parts.join("")}</svg>`;
}

/** A plain description for screen readers and search. */
export function describeSolid(spec: SolidSpec): string {
  const name = spec.shape.replace("-", " with a ");
  const labels = [...spec.labels.values()].join(", ");
  return `A ${name}${labels ? ` labelled ${labels}` : ""}.`;
}

import { lineStroke, random, smooth } from "./sketch.js";

/**
 * Charts computed from data (D-091): ogives for statistics and tree diagrams for probability.
 * The numbers are worked out by the build, never typed into the picture, and checked: a tree's
 * branches from one point must add up to 1.
 *
 * ```ogive Less than and more than ogives
 * classes: 0-10 10-20 20-30 30-40 40-50
 * f: 5 8 12 9 6
 * show: less more median
 * ```
 *
 * ```tree Two draws without replacement
 * R 3/5
 *   R 2/4
 *   B 2/4
 * B 2/5
 *   R 3/4
 *   B 1/4
 * ```
 */

export class ChartError extends Error {}

const INK = "#1d1c1a";
const RED = "#c42a2a";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const f = (n: number) => Math.round(n * 10) / 10;

function drawer(hand: boolean, seed: number) {
  const rnd = random(seed);
  return {
    line(
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      o: { red?: boolean; dash?: boolean; w?: number } = {},
    ) {
      const d = hand ? lineStroke(x1, y1, x2, y2, rnd) : `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`;
      return `<path d="${d}" fill="none" stroke="${o.red ? RED : INK}" stroke-width="${o.w ?? (hand ? 1.5 : 1.2)}" stroke-linecap="round"${o.dash ? ' stroke-dasharray="5 4"' : ""}/>`;
    },
    curve(points: [number, number][], o: { red?: boolean } = {}) {
      return `<path d="${smooth(points)}" fill="none" stroke="${o.red ? RED : INK}" stroke-width="${hand ? 1.8 : 1.5}" stroke-linecap="round"/>`;
    },
    text(x: number, y: number, t: string, cls = "ch-label", anchor = "middle") {
      return `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" dominant-baseline="middle" class="${cls}">${esc(t)}</text>`;
    },
  };
}

// ── Ogives ────────────────────────────────────────────────────────────────────────────────

export interface OgiveSpec {
  classes: [number, number][];
  f: number[];
  show: Set<string>;
}

export function parseOgive(source: string): OgiveSpec {
  const fields = new Map<string, string>();
  for (const line of source.split("\n")) {
    const m = /^\s*([a-z]+)\s*:\s*(.*)$/.exec(line);
    if (m?.[1]) fields.set(m[1], (m[2] ?? "").trim());
    else if (line.trim()) throw new ChartError(`can't read the line "${line.trim()}"`);
  }
  const classes = (fields.get("classes") ?? "")
    .split(/\s+/)
    .filter(Boolean)
    .map((c) => {
      const m = /^(-?\d+(?:\.\d+)?)-(-?\d+(?:\.\d+)?)$/.exec(c);
      if (!m) throw new ChartError(`class "${c}" should look like 10-20`);
      return [Number(m[1]), Number(m[2])] as [number, number];
    });
  const freq = (fields.get("f") ?? "").split(/\s+/).filter(Boolean).map(Number);
  if (classes.length < 2) throw new ChartError("give at least two classes");
  if (freq.length !== classes.length || freq.some((n) => !Number.isFinite(n) || n < 0)) {
    throw new ChartError(`give one frequency for each of the ${classes.length} classes`);
  }
  for (let i = 1; i < classes.length; i++) {
    if (classes[i]?.[0] !== classes[i - 1]?.[1])
      throw new ChartError("classes must be continuous (10-20 20-30 …)");
  }
  const show = new Set((fields.get("show") ?? "less").split(/[\s,]+/).filter(Boolean));
  return { classes, f: freq, show };
}

/** The median by the formula, used to mark the ogives. */
export function medianOf(spec: OgiveSpec): number {
  const N = spec.f.reduce((s, n) => s + n, 0);
  let cf = 0;
  for (let i = 0; i < spec.f.length; i++) {
    const fi = spec.f[i] ?? 0;
    const [L, U] = spec.classes[i] as [number, number];
    if (cf + fi >= N / 2) return L + ((N / 2 - cf) / fi) * (U - L);
    cf += fi;
  }
  return spec.classes.at(-1)?.[1] ?? 0;
}

export function ogiveSvg(spec: OgiveSpec, options: { hand?: boolean; seed?: number } = {}): string {
  const d = drawer(options.hand === true, options.seed ?? 1);
  const N = spec.f.reduce((s, n) => s + n, 0);
  const x0 = spec.classes[0]?.[0] ?? 0;
  const x1 = spec.classes.at(-1)?.[1] ?? 1;
  const W = 380;
  const H = 280;
  const left = 46;
  const bottom = H - 38;
  const top = 18;
  const right = W - 16;
  const X = (v: number) => left + ((v - x0) / (x1 - x0)) * (right - left - 10);
  const Y = (v: number) => bottom - (v / N) * (bottom - top - 12);
  const parts: string[] = [];
  parts.push(d.line(left, bottom, right, bottom), d.line(left, bottom, left, top));
  // Axis ticks: class boundaries on x, a few round values on y.
  for (const [L] of spec.classes)
    parts.push(d.line(X(L), bottom, X(L), bottom + 5, { w: 1 }), d.text(X(L), bottom + 15, String(L)));
  parts.push(d.line(X(x1), bottom, X(x1), bottom + 5, { w: 1 }), d.text(X(x1), bottom + 15, String(x1)));
  const step = [1, 2, 5, 10, 20, 25, 50, 100, 200].find((s) => N / s <= 6) ?? 500;
  for (let v = step; v <= N; v += step)
    parts.push(
      d.line(left - 5, Y(v), left, Y(v), { w: 1 }),
      d.text(left - 9, Y(v), String(v), "ch-label", "end"),
    );
  parts.push(
    d.text((left + right) / 2, H - 6, "Class boundaries", "ch-axis"),
    d.text(12, (top + bottom) / 2 - 10, "cf", "ch-axis"),
  );

  let cf = 0;
  const less: [number, number][] = [[X(x0), Y(0)]];
  spec.classes.forEach(([, U], i) => {
    cf += spec.f[i] ?? 0;
    less.push([X(U), Y(cf)]);
  });
  let rest = N;
  const more: [number, number][] = [];
  spec.classes.forEach(([L], i) => {
    more.push([X(L), Y(rest)]);
    rest -= spec.f[i] ?? 0;
  });
  more.push([X(x1), Y(0)]);

  const dots = (pts: [number, number][]) =>
    pts.map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="2.8" fill="${INK}"/>`).join("");
  if (spec.show.has("less"))
    parts.push(
      d.curve(less),
      dots(less),
      d.text((less.at(-1)?.[0] ?? 0) - 12, (less.at(-1)?.[1] ?? 0) - 2, "less than", "ch-note", "end"),
    );
  if (spec.show.has("more"))
    parts.push(
      d.curve(more, { red: true }),
      dots(more),
      d.text((more[0]?.[0] ?? 0) + 12, (more[0]?.[1] ?? 0) - 4, "more than", "ch-note ch-red", "start"),
    );
  if (spec.show.has("median")) {
    const m = medianOf(spec);
    parts.push(
      d.line(left, Y(N / 2), X(m), Y(N / 2), { dash: true }),
      d.line(X(m), Y(N / 2), X(m), bottom, { dash: true, red: true }),
    );
    parts.push(
      d.text(X(m), bottom - 10, `Md ≈ ${Math.round(m * 100) / 100}`, "ch-note ch-red", "start"),
      d.text(left + 4, Y(N / 2) - 9, `N/2 = ${N / 2}`, "ch-note", "start"),
    );
  }
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ogive of a frequency distribution with N = ${N}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg>`;
}

/** A point beside the middle of a branch, offset at right angles to it (up for upper branches). */
function beside(x1: number, y1: number, x2: number, y2: number): [number, number] {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  let nx = -dy / len;
  let ny = dx / len;
  const upper = y2 < y1;
  if ((upper && ny > 0) || (!upper && ny < 0)) {
    nx = -nx;
    ny = -ny;
  }
  return [(x1 + x2) / 2 + nx * 11, (y1 + y2) / 2 + ny * 11];
}

// ── Probability trees ─────────────────────────────────────────────────────────────────────

type Frac = [number, number];
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const norm = ([n, d]: Frac): Frac => {
  const g = gcd(n, d) || 1;
  return [n / g, d / g];
};
const mul = (a: Frac, b: Frac): Frac => norm([a[0] * b[0], a[1] * b[1]]);
const add = (a: Frac, b: Frac): Frac => norm([a[0] * b[1] + b[0] * a[1], a[1] * b[1]]);
const show = ([n, d]: Frac) => (d === 1 ? String(n) : `${n}/${d}`);

export interface TreeNode {
  name: string;
  p: Frac;
  /** The probability as written ("2/4"), shown on the branch so students see where it came from. */
  label: string;
  children: TreeNode[];
}

export function parseTree(source: string): TreeNode[] {
  const roots: TreeNode[] = [];
  const stack: { indent: number; node: TreeNode }[] = [];
  for (const raw of source.split("\n")) {
    if (!raw.trim()) continue;
    const indent = raw.length - raw.trimStart().length;
    const m = /^(\S+)\s+(\d+)(?:\/(\d+))?$/.exec(raw.trim());
    if (!m?.[1]) throw new ChartError(`"${raw.trim()}" should look like "H 1/2"`);
    const node: TreeNode = {
      name: m[1],
      p: norm([Number(m[2]), Number(m[3] ?? 1)]),
      label: m[3] ? `${m[2]}/${m[3]}` : (m[2] ?? ""),
      children: [],
    };
    while (stack.length && (stack.at(-1)?.indent ?? 0) >= indent) stack.pop();
    const parent = stack.at(-1)?.node;
    (parent ? parent.children : roots).push(node);
    stack.push({ indent, node });
  }
  const check = (group: TreeNode[], where: string) => {
    if (group.length === 0) return;
    const total = group.reduce<Frac>((s, n) => add(s, n.p), [0, 1]);
    if (total[0] !== total[1]) throw new ChartError(`the branches ${where} add up to ${show(total)}, not 1`);
    for (const n of group) check(n.children, `after ${n.name}`);
  };
  check(roots, "from the start");
  return roots;
}

/** Every outcome (path) with its probability, the product along its branches. */
export function outcomes(roots: TreeNode[]): { path: string[]; p: Frac }[] {
  const out: { path: string[]; p: Frac }[] = [];
  const walk = (n: TreeNode, path: string[], p: Frac) => {
    const here = mul(p, n.p);
    if (n.children.length === 0) out.push({ path: [...path, n.name], p: here });
    for (const c of n.children) walk(c, [...path, n.name], here);
  };
  for (const r of roots) walk(r, [], [1, 1]);
  return out;
}

export function treeSvg(roots: TreeNode[], options: { hand?: boolean; seed?: number } = {}): string {
  const d = drawer(options.hand === true, options.seed ?? 1);
  const leaves = outcomes(roots);
  const depth = Math.max(...leaves.map((l) => l.path.length));
  const W = 430;
  const rowH = 36;
  const H = Math.max(120, leaves.length * rowH + 26);
  const colW = (W - 190) / depth;
  const parts: string[] = [];
  let leafIndex = 0;
  const place = (n: TreeNode, level: number, from: [number, number]): number => {
    let y: number;
    if (n.children.length === 0) {
      y = 26 + leafIndex * rowH + rowH / 2;
      leafIndex += 1;
    } else {
      const ys: number[] = [];
      const x = 24 + (level + 1) * colW;
      for (const c of n.children) ys.push(place(c, level + 1, [x + 14, 0]));
      y = ys.reduce((s, v) => s + v, 0) / ys.length;
      // Children were drawn before the parent's y was known: draw their branches now.
      n.children.forEach((c, i) => {
        const cy = ys[i] ?? 0;
        const cx = 24 + (level + 2) * colW;
        parts.push(
          d.line(x + 12, y, cx - 12, cy),
          // Upper branches are labelled above the line, lower ones below, so labels never collide.
          d.text(...beside(x + 12, y, cx - 12, cy), c.label, "ch-prob"),
          d.text(cx, cy, c.name, "ch-node"),
        );
      });
    }
    void from;
    return y;
  };
  const rootX = 24;
  const ys = roots.map((r) => place(r, 0, [rootX, 0]));
  const startY = ys.reduce((s, v) => s + v, 0) / ys.length;
  roots.forEach((r, i) => {
    const y = ys[i] ?? 0;
    const x = 24 + colW;
    parts.push(
      d.line(rootX, startY, x - 12, y),
      d.text(...beside(rootX, startY, x - 12, y), r.label, "ch-prob"),
      d.text(x, y, r.name, "ch-node"),
    );
  });
  // Outcomes and their probabilities down the right-hand side.
  const ox = 24 + depth * colW + 26;
  leaves.forEach((l, i) => {
    const y = 26 + i * rowH + rowH / 2;
    parts.push(
      d.text(ox, y, l.path.join(""), "ch-node", "start"),
      d.text(W - 8, y, show(l.p), "ch-prob ch-red", "end"),
    );
  });
  parts.push(d.text(ox, 8, "Outcome", "ch-axis", "start"), d.text(W - 8, 8, "Probability", "ch-axis", "end"));
  return `<svg class="chart chart--tree" viewBox="0 0 ${W} ${f(H)}" role="img" aria-label="Probability tree with ${leaves.length} outcomes" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg>`;
}

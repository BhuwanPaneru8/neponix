import { lineStroke, random } from "./sketch.js";

/**
 * Graphs of functions, plotted from their equations (D-100). The author writes the equation;
 * the build samples it and draws the curve, so a curve can never be drawn wrong by hand. Marked
 * points are checked: a point said to lie on a curve must satisfy its equation, or the build stops.
 *
 * ```graph Caption
 * x: -3 3
 * y: -2 5
 * plot: x^2 - 1 | y = x² − 1
 * plot: 2x + 1 | dashed red
 * point: 1, 0 | A | on 1
 * vline: 0.5 | x = 1/2
 * hline: 1
 * ```
 *
 * `plot:` takes an expression in x (+ − * / ^, implicit products such as 2x and 3(x+1), sin cos
 * tan sec cosec cot exp ln log sqrt abs, pi and e), then optional parts after `|`: a label,
 * `dashed`, `red`, `ink` (black), `at 1.5` (where the label goes), `from 0 to 2` (draw only that stretch). `point:` takes x, y, an optional label, an optional `on N` (the Nth plot) and
 * `open` for a hollow dot. `vline:` and `hline:` draw dashed guide lines (asymptotes, levels).
 * `region: x + 2y <= 8 | label` adds an inequality to a feasible region (shaded, its boundary drawn);
 * `corner: 2, 3 | B` marks a corner, and the build stops unless the corners given are exactly
 * the corners of the region. `shade: 1 | from 0 to 2` shades the area between plot 1 and the x-axis.
 * `ticks:` sets the step of the axis marks (default 1), or x and y steps (`ticks: 2 5`); `ticks: pi/2`
 * marks x in multiples of π. `size: wide` uses the full width;
 * `size: small` keeps a margin sketch compact; `scale: free` lets each axis fill the frame (for
 * economics graphs, where y is in rupees and x in units). Parts are separated by " | " with
 * spaces, so a label may itself contain |x|.
 */

export class GraphError extends Error {}

/** A function of x (and, for the inequalities of a feasible region, y). */
type Fn = (x: number, y?: number) => number;

// ── A small, safe expression parser (no eval) ─────────────────────────────────────────────

const FUNCS: Record<string, (v: number) => number> = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  sec: (v) => 1 / Math.cos(v),
  cosec: (v) => 1 / Math.sin(v),
  cot: (v) => 1 / Math.tan(v),
  exp: Math.exp,
  ln: Math.log,
  log: Math.log10,
  sqrt: Math.sqrt,
  abs: Math.abs,
  asin: Math.asin,
  acos: Math.acos,
  atan: Math.atan,
  floor: Math.floor,
};

type Tok = { t: "num"; v: number } | { t: "id"; v: string } | { t: "op"; v: string };

function tokenize(src: string, allowY: boolean): Tok[] {
  const out: Tok[] = [];
  const s = src.replace(/−/g, "-").replace(/·|×/g, "*").replace(/π/g, "pi");
  let i = 0;
  while (i < s.length) {
    const c = s[i] ?? "";
    if (/\s/.test(c)) {
      i++;
    } else if (/[0-9.]/.test(c)) {
      const m = /^[0-9]*\.?[0-9]+/.exec(s.slice(i));
      if (!m) throw new GraphError(`can't read the number at "${s.slice(i)}"`);
      out.push({ t: "num", v: Number(m[0]) });
      i += m[0].length;
    } else if (/[a-z]/i.test(c)) {
      const m = /^[a-z]+/i.exec(s.slice(i));
      const word = (m?.[0] ?? "").toLowerCase();
      // Split runs such as "xsin" or "pix" into known words: functions first, then x, pi, e.
      let w = word;
      while (w.length) {
        const fn = Object.keys(FUNCS)
          .sort((a, b) => b.length - a.length)
          .find((k) => w.startsWith(k));
        const name =
          fn ??
          (w.startsWith("pi") ? "pi" : w[0] === "x" || (allowY && w[0] === "y") || w[0] === "e" ? w[0] : "");
        if (!name) throw new GraphError(`unknown name "${word}" in "${src}"`);
        out.push({ t: "id", v: name });
        w = w.slice(name.length);
      }
      i += word.length;
    } else if ("+-*/^()".includes(c)) {
      out.push({ t: "op", v: c });
      i++;
    } else {
      throw new GraphError(`unexpected "${c}" in "${src}"`);
    }
  }
  return out;
}

/** Parses an expression in x into a function. Precedence: + − < * / (and implicit) < unary − < ^. */
export function parseExpression(src: string, allowY = false): Fn {
  const toks = tokenize(src, allowY);
  let p = 0;
  const peek = () => toks[p];
  const isOp = (v: string) => {
    const k = peek();
    return k?.t === "op" && k.v === v;
  };
  const startsFactor = () => {
    const k = peek();
    return !!k && (k.t === "num" || k.t === "id" || (k.t === "op" && k.v === "("));
  };

  function expr(): Fn {
    let left = term();
    while (isOp("+") || isOp("-")) {
      const op = (toks[p++] as Tok).v;
      const a = left;
      const b = term();
      left = op === "+" ? (x, y) => a(x, y) + b(x, y) : (x, y) => a(x, y) - b(x, y);
    }
    return left;
  }
  function term(): Fn {
    let left = unary();
    for (;;) {
      if (isOp("*") || isOp("/")) {
        const op = (toks[p++] as Tok).v;
        const a = left;
        const b = unary();
        left = op === "*" ? (x, y) => a(x, y) * b(x, y) : (x, y) => a(x, y) / b(x, y);
      } else if (startsFactor()) {
        const a = left;
        const b = power();
        left = (x, y) => a(x, y) * b(x, y);
      } else return left;
    }
  }
  function unary(): Fn {
    if (isOp("-")) {
      p++;
      const a = unary();
      return (x, y) => -a(x, y);
    }
    if (isOp("+")) {
      p++;
      return unary();
    }
    return power();
  }
  function power(): Fn {
    const base = atom();
    if (isOp("^")) {
      p++;
      const e = unary();
      return (x, y) => {
        const b = base(x, y);
        const n = e(x, y);
        // Odd roots of negatives, e.g. x^(1/3), stay real.
        if (b < 0 && !Number.isInteger(n)) {
          const inv = 1 / n;
          if (
            Number.isInteger(Math.round(inv)) &&
            Math.abs(inv - Math.round(inv)) < 1e-9 &&
            Math.round(inv) % 2
          )
            return -((-b) ** n);
        }
        return b ** n;
      };
    }
    return base;
  }
  function atom(): Fn {
    const k = toks[p++];
    if (!k) throw new GraphError(`"${src}" ends too soon`);
    if (k.t === "num") return () => k.v;
    if (k.t === "op" && k.v === "(") {
      const inner = expr();
      if (!isOp(")")) throw new GraphError(`missing ")" in "${src}"`);
      p++;
      return inner;
    }
    if (k.t === "id") {
      if (k.v === "x") return (x) => x;
      if (k.v === "y") return (_x, y) => y ?? 0;
      if (k.v === "pi") return () => Math.PI;
      if (k.v === "e") return () => Math.E;
      const fn = FUNCS[k.v];
      if (fn) {
        const arg = power();
        return (x, y) => fn(arg(x, y));
      }
    }
    throw new GraphError(`unexpected "${k.v}" in "${src}"`);
  }

  const fn = expr();
  if (p !== toks.length) throw new GraphError(`can't read "${src}" past "${String(toks[p]?.v)}"`);
  return fn;
}

// ── Spec ──────────────────────────────────────────────────────────────────────────────────

interface Plot {
  fn: Fn;
  src: string;
  label: string;
  dashed: boolean;
  red: boolean;
  /** Black even when it is the first plot (which is red unless told otherwise). */
  ink: boolean;
  /** Where along x the label sits (`at 1.5`); otherwise near the end of the curve. */
  labelAt?: number | undefined;
  /** Only this stretch of x is drawn (`from 0 to 2`): a segment rather than a whole line. */
  from?: number | undefined;
  to?: number | undefined;
}
interface Point {
  x: number;
  y: number;
  label: string;
  on: number;
  open: boolean;
}
export interface GraphSpec {
  x: [number, number];
  y: [number, number];
  ticks: number;
  yTicks: number;
  /** x marks are multiples of π (written `ticks: pi/2`), labelled π/2, π, 3π/2 … */
  piTicks: number;
  wide: boolean;
  small: boolean;
  /** `scale: free`: each axis fills the frame (economics and statistics, where y is in rupees). */
  freeScale: boolean;
  plots: Plot[];
  points: Point[];
  vlines: { at: number; label: string }[];
  hlines: { at: number; label: string }[];
  /** Areas between a plot and the x-axis: `shade: 1 | from 0 to 2`. */
  shades: { plot: number; from: number; to: number }[];
  /** A feasible region: half-planes a·x + b·y + c ≤ 0, each from an inequality such as x + 2y <= 8. */
  region: { a: number; b: number; c: number; src: string; label: string; labelAt?: number | undefined }[];
  corners: { x: number; y: number; label: string }[];
  labelX: string;
  labelY: string;
}

const num = (s: string, what: string): number => {
  const v = parseExpression(s.trim())(0);
  if (!Number.isFinite(v)) throw new GraphError(`${what} "${s}" is not a number`);
  return v;
};

export function parseGraph(source: string): GraphSpec {
  const spec: GraphSpec = {
    x: [-5, 5],
    y: [-5, 5],
    ticks: 1,
    yTicks: 1,
    piTicks: 0,
    wide: false,
    small: false,
    freeScale: false,
    plots: [],
    points: [],
    vlines: [],
    hlines: [],
    shades: [],
    region: [],
    corners: [],
    labelX: "x",
    labelY: "y",
  };
  for (const raw of source.split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const m = /^([a-z]+):\s*(.*)$/.exec(line);
    if (!m) throw new GraphError(`can't read "${line}"`);
    const key = m[1] ?? "";
    // Parts are separated by " | " (with spaces), so a label can itself hold |x|.
    const parts = (m[2] ?? "").split(/\s\|(?=\s)/).map((s) => s.trim());
    const head = parts[0] ?? "";
    const opts = parts.slice(1);
    const range = (): [number, number] => {
      const [a, b] = head.split(/\s+/);
      const lo = num(a ?? "", key);
      const hi = num(b ?? "", key);
      if (!(hi > lo)) throw new GraphError(`${key}: the range must go from low to high`);
      return [lo, hi];
    };
    if (key === "x") spec.x = range();
    else if (key === "y") spec.y = range();
    else if (key === "ticks") {
      const [tx, ty] = head.split(/\s+/);
      spec.ticks = num(tx ?? "", "ticks");
      spec.yTicks = ty ? num(ty, "ticks") : /pi|π/.test(tx ?? "") ? 1 : spec.ticks;
      const m = /^(?:pi|π)(?:\/(\d+))?$/.exec(tx ?? "");
      if (/pi|π/.test(tx ?? "") && !m) throw new GraphError("ticks: write π steps as pi, pi/2, pi/3 …");
      if (m) spec.piTicks = Number(m[1] ?? 1);
    } else if (key === "size") {
      if (!["wide", "small"].includes(head)) throw new GraphError('size: write "wide" or "small"');
      spec.wide = head === "wide";
      spec.small = head === "small";
    } else if (key === "scale") {
      if (head !== "free") throw new GraphError('scale: write "free" (each axis fills the frame)');
      spec.freeScale = true;
    } else if (key === "axes") {
      const [lx, ly] = head.split(/\s+/);
      spec.labelX = lx ?? "x";
      spec.labelY = ly ?? "y";
    } else if (key === "plot") {
      const src = head.replace(/^y\s*=\s*/, "");
      const flags = opts.filter((o) => /^(dashed|red|ink)( (dashed|red|ink))?$/.test(o));
      const at = opts.find((o) => /^at\s+\S+$/.test(o));
      const span = opts.find((o) => /^from\s+\S+\s+to\s+\S+$/.test(o));
      const label = opts.find((o) => !flags.includes(o) && o !== at && o !== span) ?? "";
      const [, fromS, toS] = span ? (/^from\s+(\S+)\s+to\s+(\S+)$/.exec(span) ?? []) : [];
      spec.plots.push({
        fn: parseExpression(src),
        src,
        label,
        dashed: flags.some((o) => o.includes("dashed")),
        red: flags.some((o) => o.includes("red")),
        ink: flags.some((o) => o.includes("ink")),
        labelAt: at ? num(at.slice(2), "label at") : undefined,
        from: fromS ? num(fromS, "from") : undefined,
        to: toS ? num(toS, "to") : undefined,
      });
    } else if (key === "point") {
      const [px, py] = head.split(",");
      if (py === undefined) throw new GraphError(`point: write it as "x, y"`);
      const onOpt = opts.find((o) => /^on\s+\d+$/.test(o));
      const open = opts.includes("open");
      const label = opts.find((o) => o !== onOpt && o !== "open") ?? "";
      spec.points.push({
        x: num(px ?? "", "point x"),
        y: num(py, "point y"),
        label,
        on: onOpt ? Number(onOpt.split(/\s+/)[1]) : 0,
        open,
      });
    } else if (key === "vline") spec.vlines.push({ at: num(head, "vline"), label: opts[0] ?? "" });
    else if (key === "hline") spec.hlines.push({ at: num(head, "hline"), label: opts[0] ?? "" });
    else if (key === "region") {
      const at = opts.find((o) => /^at\s+\S+$/.test(o));
      spec.region.push({
        ...halfPlane(head),
        src: head,
        label: opts.find((o) => o !== at) ?? "",
        labelAt: at ? num(at.slice(2), "label at") : undefined,
      });
    } else if (key === "corner") {
      const [cx, cy] = head.split(",");
      if (cy === undefined) throw new GraphError('corner: write it as "x, y"');
      spec.corners.push({ x: num(cx ?? "", "corner x"), y: num(cy, "corner y"), label: opts[0] ?? "" });
    } else if (key === "shade") {
      const m2 = /^from\s+(\S+)\s+to\s+(\S+)$/.exec(opts[0] ?? "");
      if (!m2) throw new GraphError('shade: write it as "shade: 1 | from 0 to 2"');
      spec.shades.push({ plot: Number(head), from: num(m2[1] ?? "", "from"), to: num(m2[2] ?? "", "to") });
    } else throw new GraphError(`unknown line "${key}:"`);
  }
  if (!spec.plots.length && !spec.points.length && !spec.region.length)
    throw new GraphError("nothing to draw: add a plot: line");
  for (const sh of spec.shades)
    if (!spec.plots[sh.plot - 1]) throw new GraphError(`shade: there is no plot ${sh.plot}`);
  // Points said to lie on a curve must satisfy its equation.
  for (const pt of spec.points) {
    if (!pt.on) continue;
    const plot = spec.plots[pt.on - 1];
    if (!plot)
      throw new GraphError(`point (${pt.x}, ${pt.y}) is "on ${pt.on}", but there is no plot ${pt.on}`);
    const v = plot.fn(pt.x);
    const tol = 0.006 * Math.max(1, Math.abs(v));
    if (!(Math.abs(v - pt.y) <= tol))
      throw new GraphError(
        `point (${pt.x}, ${pt.y}) is not on y = ${plot.src}: at x = ${pt.x}, y = ${Math.round(v * 1000) / 1000}`,
      );
  }
  // The corners written in the notes must be exactly the corners of the feasible region.
  if (spec.region.length) {
    const poly = feasible(spec);
    if (poly.length < 3)
      throw new GraphError("the region is empty inside the window: check the inequalities");
    const near = (a: [number, number], x: number, y: number) =>
      Math.hypot(a[0] - x, a[1] - y) < 1e-6 * (1 + Math.abs(x) + Math.abs(y));
    for (const c of spec.corners)
      if (!poly.some((v) => near(v, c.x, c.y)))
        throw new GraphError(
          `corner (${c.x}, ${c.y}) is not a corner of the region; its corners are ${poly.map(([x, y]) => `(${fmt(x)}, ${fmt(y)})`).join(" ")}`,
        );
    const [x0, x1] = spec.x;
    const [y0, y1] = spec.y;
    const onEdge = ([x, y]: [number, number]) =>
      [x0, x1].some((e) => Math.abs(x - e) < 1e-9) || [y0, y1].some((e) => Math.abs(y - e) < 1e-9);
    if (spec.corners.length && !poly.some(onEdge)) {
      const missing = poly.filter(([x, y]) => !spec.corners.some((c) => near([x, y], c.x, c.y)));
      if (missing.length)
        throw new GraphError(
          `the region also has the corner${missing.length > 1 ? "s" : ""} ${missing.map(([x, y]) => `(${fmt(x)}, ${fmt(y)})`).join(" ")}: add ${missing.length > 1 ? "them" : "it"}`,
        );
    }
  }
  return spec;
}

/** Reads a linear inequality such as "3x + 2y <= 12" as a·x + b·y + c ≤ 0. */
function halfPlane(src: string): { a: number; b: number; c: number } {
  const m = /^(.*?)(<=|>=|≤|≥|<|>)(.*)$/.exec(src);
  if (!m) throw new GraphError(`region: "${src}" needs <= or >=`);
  const lhs = parseExpression(m[1] ?? "", true);
  const rhs = parseExpression(m[3] ?? "", true);
  const f = (x: number, y: number) => lhs(x, y) - rhs(x, y);
  const c = f(0, 0);
  const a = f(1, 0) - c;
  const b = f(0, 1) - c;
  if (
    Math.abs(f(2, 3) - (2 * a + 3 * b + c)) > 1e-9 ||
    Math.abs(f(-1.5, 0.5) - (-1.5 * a + 0.5 * b + c)) > 1e-9
  )
    throw new GraphError(`region: "${src}" is not linear`);
  if (!a && !b) throw new GraphError(`region: "${src}" has no x or y`);
  const sign = m[2] === ">=" || m[2] === "≥" || m[2] === ">" ? -1 : 1;
  return { a: sign * a, b: sign * b, c: sign * c };
}

/** The window clipped by every half-plane of the region (Sutherland–Hodgman), as a polygon. */
function feasible(spec: GraphSpec): [number, number][] {
  const [x0, x1] = spec.x;
  const [y0, y1] = spec.y;
  let poly: [number, number][] = [
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
  ];
  for (const h of spec.region) {
    const val = ([x, y]: [number, number]) => h.a * x + h.b * y + h.c;
    const out: [number, number][] = [];
    poly.forEach((p, i) => {
      const q = poly[(i + 1) % poly.length] as [number, number];
      const vp = val(p);
      const vq = val(q);
      if (vp <= 1e-12) out.push(p);
      if ((vp < -1e-12 && vq > 1e-12) || (vp > 1e-12 && vq < -1e-12)) {
        const t = vp / (vp - vq);
        out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
      }
    });
    poly = out;
  }
  // Snap tiny rounding and drop repeated points.
  const snapped = poly.map(
    ([x, y]) => [Math.round(x * 1e9) / 1e9, Math.round(y * 1e9) / 1e9] as [number, number],
  );
  return snapped.filter((p, i) => {
    const q = snapped[(i + 1) % snapped.length] as [number, number];
    return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-9;
  });
}

// ── Drawing ───────────────────────────────────────────────────────────────────────────────

const INK = "#1d1c1a";
const RED = "#c42a2a";
const r1 = (n: number) => Math.round(n * 10) / 10;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const fmt = (v: number) => {
  const r = Math.round(v * 100) / 100;
  return r < 0 ? `−${-r}` : String(r);
};

export function graphSvg(spec: GraphSpec, options: { hand?: boolean; seed?: number } = {}): string {
  const hand = options.hand === true;
  const rnd = random(options.seed ?? 1);
  const [x0, x1] = spec.x;
  const [y0, y1] = spec.y;
  // Equal scales on both axes where that fits, so circles look round and slopes look true.
  const maxW = spec.wide ? 440 : spec.small ? 210 : 280;
  const maxH = spec.small ? 170 : 230;
  const unit = Math.min(maxW / (x1 - x0), maxH / (y1 - y0));
  // With `scale: free`, each axis fills the frame instead (y in rupees against x in units).
  const unitX = spec.freeScale ? maxW / (x1 - x0) : unit;
  const unitY = spec.freeScale ? maxH / (y1 - y0) : unit;
  const pad = 22;
  const W = (x1 - x0) * unitX + pad * 2;
  const H = (y1 - y0) * unitY + pad * 2;
  const X = (v: number) => pad + (v - x0) * unitX;
  const Y = (v: number) => pad + (y1 - v) * unitY;
  const parts: string[] = [];
  const line = (
    a: number,
    b: number,
    c: number,
    d: number,
    o: { red?: boolean; dash?: boolean; w?: number } = {},
  ) => {
    const path = hand ? lineStroke(a, b, c, d, rnd) : `M${r1(a)} ${r1(b)}L${r1(c)} ${r1(d)}`;
    return `<path d="${path}" fill="none" stroke="${o.red ? RED : INK}" stroke-width="${o.w ?? (hand ? 1.4 : 1.1)}" stroke-linecap="round"${o.dash ? ' stroke-dasharray="5 4"' : ""}/>`;
  };
  const text = (x: number, y: number, t: string, cls: string, anchor = "middle") =>
    `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor}" dominant-baseline="middle" class="${cls}">${esc(t)}</text>`;

  // Axes through the origin when it is in view, otherwise along the edges.
  const ax = y0 <= 0 && 0 <= y1 ? Y(0) : Y(y0);
  const ay = x0 <= 0 && 0 <= x1 ? X(0) : X(x0);
  parts.push(line(X(x0) - 8, ax, X(x1) + 10, ax), line(ay, Y(y0) + 8, ay, Y(y1) - 10));
  parts.push(
    `<path d="M${r1(X(x1) + 10)} ${r1(ax)}l-7 -3.5v7z" fill="${INK}"/>`,
    `<path d="M${r1(ay)} ${r1(Y(y1) - 10)}l-3.5 7h7z" fill="${INK}"/>`,
    text(X(x1) + 12, ax + 11, spec.labelX, "gr-axis", "end"),
    text(ay + 9, Y(y1) - 9, spec.labelY, "gr-axis", "start"),
  );
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
  const xLabel = (v: number) => {
    if (!spec.piTicks) return fmt(v);
    const d0 = spec.piTicks;
    const n0 = Math.round((v / Math.PI) * d0);
    const g = gcd(n0, d0) || 1;
    const [n, d] = [n0 / g, d0 / g];
    const top = Math.abs(n) === 1 ? "π" : `${Math.abs(n)}π`;
    return `${n < 0 ? "−" : ""}${top}${d === 1 ? "" : `/${d}`}`;
  };
  const marks = (
    lo: number,
    hi: number,
    step: number,
    draw: (v: number, labelled: boolean) => void,
    u = unit,
  ) => {
    const every = Math.max(1, Math.ceil(22 / (step * u)));
    let k = 0;
    for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + 1e-9; v += step, k++) {
      if (Math.abs(v) < 1e-9) continue;
      draw(v, k % every === 0);
    }
  };
  marks(
    x0,
    x1,
    spec.ticks,
    (v, labelled) => {
      parts.push(line(X(v), ax - 3, X(v), ax + 3, { w: 1 }));
      if (labelled) parts.push(text(X(v), ax + 12, xLabel(v), "gr-tick"));
    },
    unitX,
  );
  marks(
    y0,
    y1,
    spec.yTicks,
    (v, labelled) => {
      parts.push(line(ay - 3, Y(v), ay + 3, Y(v), { w: 1 }));
      if (labelled) parts.push(text(ay - 6, Y(v), fmt(v), "gr-tick", "end"));
    },
    unitY,
  );
  if (x0 <= 0 && 0 <= x1 && y0 <= 0 && 0 <= y1) parts.push(text(ay - 6, ax + 11, "O", "gr-tick", "end"));

  // A feasible region: shaded, with its boundary lines drawn across the window and its corners marked.
  if (spec.region.length) {
    const poly = feasible(spec);
    parts.unshift(
      `<path d="M${poly.map(([x, y]) => `${r1(X(x))} ${r1(Y(y))}`).join("L")}Z" fill="#c42a2a" fill-opacity="0.14" stroke="none"/>`,
    );
    for (const h of spec.region) {
      // Where the line a·x + b·y + c = 0 crosses the window's edges.
      const hits: [number, number][] = [];
      if (Math.abs(h.b) > 1e-12)
        for (const x of [x0, x1]) {
          const y = -(h.a * x + h.c) / h.b;
          if (y >= y0 - 1e-9 && y <= y1 + 1e-9) hits.push([x, y]);
        }
      if (Math.abs(h.a) > 1e-12)
        for (const y of [y0, y1]) {
          const x = -(h.b * y + h.c) / h.a;
          if (x >= x0 - 1e-9 && x <= x1 + 1e-9) hits.push([x, y]);
        }
      const onAxis = (!h.a && !h.c) || (!h.b && !h.c);
      if (hits.length < 2 || onAxis) continue;
      // From the lower end to the upper end; the label sits just inside the upper end.
      hits.sort((u, v) => v[1] - u[1] || u[0] - v[0]);
      const top = hits[0];
      const bottom = hits.at(-1);
      if (!top || !bottom) continue;
      parts.push(line(X(bottom[0]), Y(bottom[1]), X(top[0]), Y(top[1]), { w: hand ? 1.6 : 1.3 }));
      if (h.label) {
        // At x = `at` along the line (y = `at` for a vertical line), else just inside its upper end.
        let px = top[0];
        let py = top[1];
        let dy = 12;
        if (h.labelAt !== undefined) {
          if (Math.abs(h.b) > 1e-12) [px, py] = [h.labelAt, -(h.a * h.labelAt + h.c) / h.b];
          else [px, py] = [-(h.b * h.labelAt + h.c) / h.a, h.labelAt];
          dy = -10;
        }
        const anchorEnd = X(px) + 8 + h.label.length * 7.5 > W;
        parts.push(
          text(
            X(px) + (anchorEnd ? -6 : 6),
            Math.max(12, Math.min(H - 12, Y(py) + dy)),
            h.label,
            "gr-note halo",
            anchorEnd ? "end" : "start",
          ),
        );
      }
    }
    for (const c of spec.corners) {
      parts.push(`<circle cx="${r1(X(c.x))}" cy="${r1(Y(c.y))}" r="3.2" fill="${INK}"/>`);
      if (c.label) parts.push(text(X(c.x) + 6, Y(c.y) - 10, c.label, "gr-note halo", "start"));
    }
  }
  // Shaded areas go under everything else.
  for (const sh of spec.shades) {
    const fn = spec.plots[sh.plot - 1]?.fn;
    if (!fn) continue;
    const pts: string[] = [];
    for (let i = 0; i <= 200; i++) {
      const x = sh.from + ((sh.to - sh.from) * i) / 200;
      const y = Math.min(Math.max(fn(x), y0), y1);
      pts.push(`${r1(X(x))} ${r1(Y(y))}`);
    }
    const base = Math.min(Math.max(0, y0), y1);
    parts.unshift(
      `<path d="M${r1(X(sh.from))} ${r1(Y(base))}L${pts.join("L")}L${r1(X(sh.to))} ${r1(Y(base))}Z" fill="#c42a2a" fill-opacity="0.13" stroke="none"/>`,
    );
  }
  for (const g of spec.vlines)
    parts.push(
      line(X(g.at), Y(y0), X(g.at), Y(y1), { dash: true, w: 1 }),
      g.label ? text(X(g.at) + 5, Y(y1) + 6, g.label, "gr-note", "start") : "",
    );
  for (const g of spec.hlines)
    parts.push(
      line(X(x0), Y(g.at), X(x1), Y(g.at), { dash: true, w: 1 }),
      g.label ? text(X(x1), Y(g.at) - 8, g.label, "gr-note", "end") : "",
    );

  // Curves: sampled finely, broken where they leave the window or jump (asymptotes).
  const margin = (y1 - y0) * 0.02;
  spec.plots.forEach((pl, idx) => {
    const n = 600;
    const runs: [number, number][][] = [];
    let run: [number, number][] = [];
    let prev = Number.NaN;
    const lo = Math.max(x0, pl.from ?? x0);
    const hi = Math.min(x1, pl.to ?? x1);
    for (let i = 0; i <= n; i++) {
      const x = lo + ((hi - lo) * i) / n;
      const y = pl.fn(x);
      const inside = Number.isFinite(y) && y >= y0 - margin && y <= y1 + margin;
      // A step of more than 20 px between neighbouring samples (under 1 px apart) is a jump: an
      // asymptote or a step function, never a stretch of curve.
      const jump = Number.isFinite(prev) && Math.abs(y - prev) * unitY > 20;
      if (!inside || jump) {
        if (run.length > 1) runs.push(run);
        run = [];
        if (inside) run.push([X(x), Y(y)]);
      } else run.push([X(x), Y(Math.min(Math.max(y, y0 - margin), y1 + margin))]);
      prev = y;
    }
    if (run.length > 1) runs.push(run);
    const colour = pl.red ? RED : pl.ink ? INK : idx === 0 ? RED : INK;
    for (const r of runs) {
      const d = r.map(([a, b], i) => `${i ? "L" : "M"}${r1(a)} ${r1(b)}`).join("");
      parts.push(
        `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${hand ? 2 : 1.7}" stroke-linecap="round" stroke-linejoin="round"${pl.dashed ? ' stroke-dasharray="6 4"' : ""}/>`,
      );
    }
    // The label sits by the curve's last visible stretch, inside the window.
    if (pl.label && runs.length) {
      let lx: number;
      let ly: number;
      if (pl.labelAt !== undefined) {
        lx = X(pl.labelAt);
        ly = Y(pl.fn(pl.labelAt));
      } else {
        const last = runs.at(-1) ?? [];
        [lx, ly] = last[Math.floor(last.length * 0.82)] ?? last.at(-1) ?? [0, 0];
      }
      // Beside the curve, on the side away from it: below-right of a rising curve, above-right of
      // a falling one; mirrored to the left when the label would run off the edge.
      const xs = (lx - pad) / unitX + x0;
      const h = (x1 - x0) / 400;
      const rising = pl.fn(xs + h) >= pl.fn(xs - h);
      const room = lx + 10 + pl.label.length * 7.5 < W;
      const dy = (rising === room ? 1 : -1) * 13;
      const tx = room ? lx + 7 : lx - 7;
      const ty = Math.max(12, Math.min(H - 12, ly + dy));
      parts.push(
        text(tx, ty, pl.label, `gr-label${colour === RED ? " gr-red" : ""} halo`, room ? "start" : "end"),
      );
    }
  });

  for (const pt of spec.points) {
    const cx = X(pt.x);
    const cy = Y(pt.y);
    parts.push(
      `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="3.2" fill="${pt.open ? "var(--paper,#fff)" : INK}" stroke="${INK}" stroke-width="1.3"/>`,
    );
    if (pt.label) {
      const right = cx + 9 + pt.label.length * 7.5 < W;
      parts.push(text(cx + (right ? 7 : -7), cy - 10, pt.label, "gr-note halo", right ? "start" : "end"));
    }
  }
  const aria = spec.plots.map((p) => `y = ${p.src}`).join(", ");
  return `<svg class="chart graph" viewBox="0 0 ${r1(W)} ${r1(H)}" width="${Math.round(W)}" role="img" aria-label="Graph of ${esc(aria || "points")}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg>`;
}

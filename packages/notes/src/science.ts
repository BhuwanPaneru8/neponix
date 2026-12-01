import { lineStroke, random, smooth } from "./sketch.js";

/**
 * Science diagrams from a short description (D-092).
 *
 * ```cycle Life cycle of a honeybee
 * Egg | 3 days
 * Larva | 6 days
 * Pupa | 7–14 days
 * Adult
 * ```
 *
 * ```flow Levels of classification
 * direction: down
 * Kingdom
 * Phylum
 * Class
 * ```
 *
 * ```punnett Tall × tall (both Tt)
 * cross: Tt x Tt
 * traits: T = tall | t = dwarf
 * expect: tall=3 dwarf=1
 * ```
 *
 * A Punnett square is computed: gametes, offspring and ratios come from the parents, and
 * `expect` checks the ratio the text states. In handwritten notes every line is drawn by hand.
 */

export class ScienceError extends Error {}

const INK = "#1d1c1a";
const RED = "#c42a2a";
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const f = (n: number) => Math.round(n * 10) / 10;

function pen(hand: boolean, seed: number) {
  const rnd = random(seed);
  const line = (x1: number, y1: number, x2: number, y2: number, red = false, w = hand ? 1.5 : 1.2) =>
    `<path d="${hand ? lineStroke(x1, y1, x2, y2, rnd) : `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`}" fill="none" stroke="${red ? RED : INK}" stroke-width="${w}" stroke-linecap="round"/>`;
  const arrowHead = (x: number, y: number, angle: number, red = false) => {
    const a1 = angle + Math.PI - 0.45;
    const a2 = angle + Math.PI + 0.45;
    return (
      line(x, y, x + 9 * Math.cos(a1), y + 9 * Math.sin(a1), red, 1.4) +
      line(x, y, x + 9 * Math.cos(a2), y + 9 * Math.sin(a2), red, 1.4)
    );
  };
  const box = (x: number, y: number, w: number, h: number) =>
    line(x, y, x + w, y) + line(x + w, y, x + w, y + h) + line(x + w, y + h, x, y + h) + line(x, y + h, x, y);
  const arc = (cx: number, cy: number, r: number, a0: number, a1: number, red = false) => {
    const pts: [number, number][] = [];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const a = a0 + ((a1 - a0) * i) / steps;
      const rr = r * (1 + (hand ? (rnd() - 0.5) * 0.01 : 0));
      pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
    }
    return `<path d="${smooth(pts)}" fill="none" stroke="${red ? RED : INK}" stroke-width="${hand ? 1.6 : 1.3}" stroke-linecap="round"/>`;
  };
  const text = (x: number, y: number, t: string, cls: string, anchor = "middle") =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" dominant-baseline="middle" class="${cls}">${esc(t)}</text>`;
  return { line, arrowHead, box, arc, text };
}

// ── Cycles ────────────────────────────────────────────────────────────────────────────────

export function parseStages(source: string): { name: string; note: string }[] {
  const stages = source
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !/^direction\s*:/.test(l))
    .map((l) => {
      const [name = "", note = ""] = l.split("|").map((s) => s.trim());
      return { name, note };
    });
  if (stages.length < 2) throw new ScienceError("give at least two stages, one per line");
  return stages;
}

export function cycleSvg(source: string, options: { hand?: boolean; seed?: number } = {}): string {
  const stages = parseStages(source);
  const p = pen(options.hand === true, options.seed ?? 1);
  const n = stages.length;
  // More stages need a bigger ring, so names and arrows don't crowd each other.
  const R = 100 + Math.max(0, n - 4) * 12;
  const W = 2 * R + 170;
  const H = 2 * R + 70;
  const cx = W / 2;
  const cy = H / 2;
  const parts: string[] = [];
  const angleOf = (i: number) => -Math.PI / 2 + (2 * Math.PI * i) / n;
  // Arrows along the circle between stages, leaving room for the stage names.
  for (let i = 0; i < n; i++) {
    // Leave just enough of the ring free for the stage name (about 48 units each side).
    const gap = Math.min(48 / R, Math.PI / n - 0.12);
    const a0 = angleOf(i) + gap;
    const a1 = angleOf(i + 1) - gap;
    parts.push(p.arc(cx, cy, R, a0, a1, true));
    const ex = cx + R * Math.cos(a1);
    const ey = cy + R * Math.sin(a1);
    parts.push(p.arrowHead(ex, ey, a1 + Math.PI / 2, true));
  }
  stages.forEach((s, i) => {
    const a = angleOf(i);
    const x = cx + R * Math.cos(a);
    const y = cy + R * Math.sin(a);
    parts.push(p.text(x, s.note ? y - 7 : y, s.name, "sc-stage"));
    if (s.note) parts.push(p.text(x, y + 13, s.note, "sc-note"));
  });
  return `<svg class="sci" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`Cycle: ${stages.map((s) => s.name).join(" → ")} → back to ${stages[0]?.name ?? ""}`)}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg>`;
}

// ── Flows ─────────────────────────────────────────────────────────────────────────────────

export function flowSvg(source: string, options: { hand?: boolean; seed?: number } = {}): string {
  const across = /^\s*direction\s*:\s*right\s*$/m.test(source);
  const stages = parseStages(source);
  const p = pen(options.hand === true, options.seed ?? 1);
  const parts: string[] = [];
  // Down the page, boxes share the width of the longest name (handwriting is wide). Across the
  // page, each box is as wide as its own name, so a chain of five still reads at text size.
  const longest = Math.max(...stages.map((st) => st.name.length));
  const widthOf = (name: string) =>
    across ? Math.max(70, Math.min(170, name.length * 11 + 22)) : Math.max(170, longest * 11 + 24);
  const gap = across ? 24 : 22;
  const bh = 34;
  const xs: number[] = [];
  let run = 10;
  for (const st of stages) {
    xs.push(run);
    run += widthOf(st.name) + gap;
  }
  const hasNotes = stages.some((s) => s.note);
  // Room for the notes beside a downward flow: as long as the longest one (about 10 units a
  // letter in handwriting), so none is cut off.
  const noteRoom = Math.max(0, ...stages.map((st) => st.note.length)) * 10 + 20;
  const W = across ? run - gap + 10 : widthOf("") + 20 + (hasNotes ? noteRoom : 0);
  const H = across ? bh + (hasNotes ? 40 : 20) : stages.length * (bh + gap) - gap + 20;
  stages.forEach((s, i) => {
    const bw = widthOf(s.name);
    const x = across ? (xs[i] ?? 10) : 10;
    const y = across ? 10 : 10 + i * (bh + gap);
    parts.push(p.box(x, y, bw, bh), p.text(x + bw / 2, y + bh / 2, s.name, "sc-stage"));
    if (s.note)
      parts.push(
        p.text(
          across ? x + bw / 2 : x + bw + 10,
          across ? y + bh + 14 : y + bh / 2,
          s.note,
          "sc-note",
          across ? "middle" : "start",
        ),
      );
    if (i < stages.length - 1) {
      if (across) {
        parts.push(
          p.line(x + bw + 3, y + bh / 2, x + bw + gap - 4, y + bh / 2, true),
          p.arrowHead(x + bw + gap - 4, y + bh / 2, 0, true),
        );
      } else {
        parts.push(
          p.line(x + bw / 2, y + bh + 3, x + bw / 2, y + bh + gap - 4, true),
          p.arrowHead(x + bw / 2, y + bh + gap - 4, Math.PI / 2, true),
        );
      }
    }
  });
  // A flow keeps a fixed scale (0.7 px per unit), instead of being stretched or squeezed to the
  // column, so its words match the text around it, whichever way it runs.
  const size = ` class="sci flow--fixed" width="${Math.round(W * 0.7)}"`;
  return `<svg${size} viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(stages.map((s) => s.name).join(" → "))}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg>`;
}

// ── Punnett squares ───────────────────────────────────────────────────────────────────────

/** Gametes of a genotype: "Tt" → T, t; "TtRr" → TR, Tr, tR, tr; "XY" → X, Y. */
export function gametes(genotype: string): string[] {
  if (/^[XY]{2}$/.test(genotype)) return [genotype[0] ?? "", genotype[1] ?? ""];
  if (genotype.length % 2 !== 0 || !/^[A-Za-z]+$/.test(genotype)) {
    throw new ScienceError(`"${genotype}" should be pairs of letters, like Tt or TtRr`);
  }
  const pairs: string[][] = [];
  for (let i = 0; i < genotype.length; i += 2) {
    const a = genotype[i] ?? "";
    const b = genotype[i + 1] ?? "";
    if (a.toLowerCase() !== b.toLowerCase())
      throw new ScienceError(`"${a}${b}" is not a pair of alleles of one gene`);
    pairs.push([a, b]);
  }
  let out = [""];
  for (const [a = "", b = ""] of pairs) out = out.flatMap((g) => [g + a, g + b]);
  return out;
}

/** Puts each pair of alleles in the usual order: capital first ("tT" → "Tt"), X before Y. */
function combine(g1: string, g2: string): string {
  if (/^[XY]$/.test(g1) && /^[XY]$/.test(g2)) return [g1, g2].sort().join("");
  let out = "";
  for (let i = 0; i < g1.length; i++) {
    const pair = [g1[i] ?? "", g2[i] ?? ""].sort((a, b) => (a === b ? 0 : a === a.toUpperCase() ? -1 : 1));
    out += pair.join("");
  }
  return out;
}

export interface PunnettResult {
  rows: string[];
  cols: string[];
  cells: string[][];
  genotypes: Map<string, number>;
  phenotypes: Map<string, number>;
}

export function punnett(source: string): PunnettResult {
  const fields = new Map<string, string>();
  for (const line of source.split("\n")) {
    const m = /^\s*([a-z]+)\s*:\s*(.*)$/.exec(line);
    if (m?.[1]) fields.set(m[1], (m[2] ?? "").trim());
    else if (line.trim()) throw new ScienceError(`can't read the line "${line.trim()}"`);
  }
  const cross = /^(\S+)\s*[x×]\s*(\S+)$/.exec(fields.get("cross") ?? "");
  if (!cross?.[1] || !cross[2]) throw new ScienceError('write the cross like "cross: Tt x tt"');
  const rows = gametes(cross[1]);
  const cols = gametes(cross[2]);
  const cells = rows.map((r) => cols.map((c) => combine(r, c)));

  // Traits: "T = tall | t = dwarf" (dominance by capitals) or whole genotypes "XX = girl | XY = boy".
  const traitMap = new Map<string, string>();
  for (const part of (fields.get("traits") ?? "").split("|")) {
    const [k = "", v = ""] = part.split("=").map((s) => s.trim());
    if (k) traitMap.set(k, v);
  }
  const phenotypeOf = (g: string): string => {
    if (traitMap.has(g)) return traitMap.get(g) ?? g;
    const names: string[] = [];
    for (let i = 0; i < g.length; i += 2) {
      const pair = g.slice(i, i + 2);
      const dominant = pair.split("").find((a) => a === a.toUpperCase());
      const allele = dominant ?? pair[0] ?? "";
      names.push(traitMap.get(allele) ?? (dominant ? allele : allele));
    }
    return names.join(" ");
  };
  const genotypes = new Map<string, number>();
  const phenotypes = new Map<string, number>();
  for (const g of cells.flat()) {
    genotypes.set(g, (genotypes.get(g) ?? 0) + 1);
    const ph = phenotypeOf(g);
    phenotypes.set(ph, (phenotypes.get(ph) ?? 0) + 1);
  }
  for (const part of (fields.get("expect") ?? "").split(/\s+(?=[^=\s]+=)/)) {
    if (!part.trim()) continue;
    const [k = "", v = ""] = part.split("=").map((s) => s.trim());
    const got = phenotypes.get(k) ?? genotypes.get(k) ?? 0;
    if (got !== Number(v)) {
      throw new ScienceError(
        `expected ${k} = ${v}, but the cross gives ${got} out of ${cells.flat().length}`,
      );
    }
  }
  return { rows, cols, cells, genotypes, phenotypes };
}

const gcdOf = (a: number, b: number): number => (b ? gcdOf(b, a % b) : a);

/** "1 TT : 2 Tt : 1 tt", or "2 girl : 2 boy (= 1 : 1)" when the counts share a factor. */
const ratio = (m: Map<string, number>) => {
  const parts = [...m];
  const text = parts.map(([k, n]) => `${n} ${k}`).join(" : ");
  const g = parts.reduce((acc, [, n]) => gcdOf(acc, n), 0);
  return g > 1 && parts.length > 1 ? `${text} (= ${parts.map(([, n]) => n / g).join(" : ")})` : text;
};

/** The square as an HTML table with the ratios under it. */
export function punnettHtml(source: string): string {
  const r = punnett(source);
  const head = `<tr><th class="pn-corner"></th>${r.cols.map((c) => `<th class="pn-gamete">${esc(c)}</th>`).join("")}</tr>`;
  const body = r.rows
    .map(
      (row, i) =>
        `<tr><th class="pn-gamete">${esc(row)}</th>${(r.cells[i] ?? []).map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`,
    )
    .join("");
  return `<div class="punnett"><table class="pn-table">${head}${body}</table><p class="pn-ratio"><span>Genotypes:</span> ${esc(ratio(r.genotypes))}<br><span>Phenotypes:</span> ${esc(ratio(r.phenotypes))}</p></div>`;
}

// ── Lens ray diagrams ─────────────────────────────────────────────────────────────────────

export interface LensImage {
  /** Image distance (Cartesian: positive on the far side), or null when the image is at infinity. */
  v: number | null;
  magnification: number | null;
  nature: string;
}

/** Where the image is and what it is like, from the lens formula 1/v − 1/u = 1/f (D-095). */
export function lensImage(kind: "convex" | "concave", f: number, u: number | "infinity"): LensImage {
  const F = kind === "convex" ? f : -f;
  if (u === "infinity") {
    return kind === "convex"
      ? { v: f, magnification: 0, nature: "at F: real, inverted and highly diminished (a point)" }
      : {
          v: -f,
          magnification: 0,
          nature: "at F on the object's side: virtual, erect and highly diminished",
        };
  }
  const us = -u;
  const inv = 1 / F + 1 / us;
  if (Math.abs(inv) < 1e-9)
    return { v: null, magnification: null, nature: "at infinity: real, inverted and highly magnified" };
  const v = 1 / inv;
  const m = v / us;
  const size =
    Math.abs(Math.abs(m) - 1) < 1e-6
      ? "the same size as the object"
      : Math.abs(m) > 1
        ? "magnified"
        : "diminished";
  if (v > 0) {
    const where = Math.abs(v - 2 * f) < 1e-6 ? "at 2F" : v > 2 * f ? "beyond 2F" : "between F and 2F";
    return { v, magnification: m, nature: `${where} on the other side: real, inverted, ${size}` };
  }
  return { v, magnification: m, nature: `on the same side as the object: virtual, erect, ${size}` };
}

export function raysFigure(source: string, options: { hand?: boolean; seed?: number } = {}): string {
  const fields = new Map<string, string>();
  for (const line of source.split("\n")) {
    const m = /^\s*([a-z]+)\s*:\s*(.*)$/.exec(line);
    if (m?.[1]) fields.set(m[1], (m[2] ?? "").trim());
    else if (line.trim()) throw new ScienceError(`can't read the line "${line.trim()}"`);
  }
  const kind = fields.get("lens");
  if (kind !== "convex" && kind !== "concave") throw new ScienceError('lens must be "convex" or "concave"');
  const f = Number(fields.get("f"));
  if (!(f > 0)) throw new ScienceError("f must be a positive number (the focal length)");
  const uText = fields.get("u") ?? "";
  const u: number | "infinity" = uText === "infinity" ? "infinity" : Number(uText);
  if (u !== "infinity" && !(u > 0)) throw new ScienceError('u must be a positive distance or "infinity"');
  const img = lensImage(kind, f, u);
  const p = pen(options.hand === true, options.seed ?? 1);
  const red = true;

  // Fit object, image and both 2F points; heights from the object.
  const uu = u === "infinity" ? 2.6 * f : u;
  const left = Math.max(uu, 2.3 * f, img.v !== null && img.v < 0 ? -img.v : 0) + 0.25 * f;
  const right = Math.max(2.3 * f, img.v !== null && img.v > 0 ? img.v : 0) + 0.25 * f;
  const W = 440;
  const k = (W - 40) / (left + right);
  const X = (x: number) => 20 + (x + left) * k;
  const h = 0.55 * f;
  const imageH = img.magnification !== null && img.v !== null ? img.magnification * h : 0;
  const top = Math.max(h, Math.abs(imageH), 0.7 * f) * 1.15;
  const H = Math.max(140, 2 * top * k + 40);
  const Y = (y: number) => H / 2 - y * k;
  const parts: string[] = [];
  // Axis, lens, marks.
  parts.push(p.line(10, Y(0), W - 10, Y(0), false, 1.1));
  const lt = Y(top * 0.92);
  const lb = Y(-top * 0.92);
  if (kind === "convex") {
    parts.push(
      `<path d="M${X(0)} ${lt} Q${X(0) + 14} ${H / 2} ${X(0)} ${lb} Q${X(0) - 14} ${H / 2} ${X(0)} ${lt} Z" fill="#fdfaf0" stroke="${INK}" stroke-width="1.6"/>`,
    );
  } else {
    parts.push(
      `<path d="M${X(0) - 9} ${lt} L${X(0) + 9} ${lt} Q${X(0) + 2} ${H / 2} ${X(0) + 9} ${lb} L${X(0) - 9} ${lb} Q${X(0) - 2} ${H / 2} ${X(0) - 9} ${lt} Z" fill="#fdfaf0" stroke="${INK}" stroke-width="1.6"/>`,
    );
  }
  for (const [x, t] of [
    [-2 * f, "2F"],
    [-f, "F"],
    [f, "F"],
    [2 * f, "2F"],
  ] as const) {
    parts.push(p.line(X(x), Y(0) - 4, X(x), Y(0) + 4, false, 1.1), p.text(X(x), Y(0) + 15, t, "sc-note"));
  }
  parts.push(p.text(X(0) + 12, Y(0) + 15, "O", "sc-note", "start"));

  const seg = (x1: number, y1: number, x2: number, y2: number, dashed = false) =>
    dashed
      ? `<path d="M${f2(X(x1))} ${f2(Y(y1))}L${f2(X(x2))} ${f2(Y(y2))}" fill="none" stroke="${RED}" stroke-width="1.2" stroke-dasharray="5 4"/>`
      : p.line(X(x1), Y(y1), X(x2), Y(y2), red, 1.5);
  const edgeX = right;
  // Extend the line through (x1,y1)-(x2,y2) to x = xe.
  const at = (x1: number, y1: number, x2: number, y2: number, xe: number) =>
    y1 + ((y2 - y1) * (xe - x1)) / (x2 - x1);

  if (u === "infinity") {
    for (const y0 of [h, h * 0.45, -h * 0.45]) {
      parts.push(seg(-left + 0.1 * f, y0, 0, y0));
      if (kind === "convex") {
        parts.push(seg(0, y0, edgeX, at(0, y0, f, 0, edgeX)));
      } else {
        parts.push(seg(0, y0, edgeX, at(-f, 0, 0, y0, edgeX)), seg(-f, 0, 0, y0, true));
      }
    }
  } else {
    const ox = -u;
    parts.push(p.line(X(ox), Y(0), X(ox), Y(h), false, 2), p.arrowHead(X(ox), Y(h), -Math.PI / 2));
    parts.push(p.text(X(ox), Y(h) - 10, "object", "sc-note"));
    // Ray 1: parallel to the axis, then through (or away from) F.
    parts.push(seg(ox, h, 0, h));
    if (kind === "convex") parts.push(seg(0, h, edgeX, at(0, h, f, 0, edgeX)));
    else parts.push(seg(0, h, edgeX, at(-f, 0, 0, h, edgeX)), seg(-f, 0, 0, h, true));
    // Ray 2: straight through the optical centre.
    parts.push(seg(ox, h, edgeX, at(ox, h, 0, 0, edgeX)));
    if (img.v !== null && img.magnification !== null) {
      const vx = img.v;
      const vy = imageH;
      const virtual = vx < 0;
      if (virtual) {
        // Dashed backward extensions to where the image appears.
        if (kind === "convex") parts.push(seg(0, h, vx, vy, true));
        parts.push(seg(ox, h, vx, vy, true));
      }
      parts.push(
        virtual
          ? `<path d="M${f2(X(vx))} ${f2(Y(0))}L${f2(X(vx))} ${f2(Y(vy))}" fill="none" stroke="${RED}" stroke-width="2" stroke-dasharray="5 4"/>`
          : p.line(X(vx), Y(0), X(vx), Y(vy), true, 2),
        p.arrowHead(X(vx), Y(vy), vy > 0 ? -Math.PI / 2 : Math.PI / 2, true),
        kind === "concave"
          ? p.text(X(vx), Y(0) + 30, "image", "sc-note")
          : p.text(X(vx), vy > 0 ? Y(vy) - 10 : Y(vy) + 16, "image", "sc-note"),
      );
    }
  }
  const svg = `<svg class="sci rays" viewBox="0 0 ${W} ${f2(H)}" role="img" aria-label="${esc(`Ray diagram, ${kind} lens: image ${img.nature}`)}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg>`;
  return `${svg}<p class="rays__note"><strong>Image:</strong> ${esc(img.nature)}</p>`;
}

const f2 = (n: number) => Math.round(n * 10) / 10;

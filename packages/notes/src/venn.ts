import { sketchCircle, sketchHatch, sketchRect } from "./sketch.js";

/**
 * Venn diagrams drawn from data (D-087). An author writes what the problem says; the diagram is
 * computed, so the numbers in it are always consistent, and the build stops when they are not.
 *
 * ```venn
 * sets: A = Mathematics | B = Science | C = English
 * totals: U=100 A=45 B=50 C=60 AB=20 BC=25 CA=15 ABC=10
 * expect: exactly2=30 none=15
 * ```
 *
 * Instead of `totals`, `regions` gives the eight (or four) regions directly; values may be
 * algebra such as `x` or `20-x`, which is drawn but not checked. `shade` fills regions to show a
 * set operation (A∪B, A∩B′…), with a hatch so it survives black-and-white photocopying.
 */

export type Region2 = "a" | "b" | "ab" | "none";
export type Region3 = "a" | "b" | "c" | "ab" | "bc" | "ca" | "abc" | "none";
type Region = Region2 | Region3;

export interface VennSpec {
  sets: { key: string; name: string }[];
  regions: Partial<Record<Region, string>>;
  shade: Region[];
  caption: string;
  /** Show region names (n₀(A) …) where no value is given. */
  symbols: boolean;
}

export class VennError extends Error {}

const REGIONS2: Region2[] = ["a", "b", "ab", "none"];
const REGIONS3: Region3[] = ["a", "b", "c", "ab", "bc", "ca", "abc", "none"];

function parseNumbers(text: string): Map<string, number> {
  const out = new Map<string, number>();
  for (const part of text.trim().split(/\s+/).filter(Boolean)) {
    const m = /^([A-Za-z0-9_]+)=(-?\d+(?:\.\d+)?)$/.exec(part);
    if (!m?.[1] || m[2] === undefined) throw new VennError(`"${part}" should look like A=45`);
    out.set(m[1].toUpperCase(), Number(m[2]));
  }
  return out;
}

/** Regions from totals, by inclusion–exclusion. Every region must come out a whole number ≥ 0. */
export function regionsFromTotals(count: 2 | 3, t: Map<string, number>): Record<string, number> {
  const get = (k: string) => {
    const v = t.get(k);
    if (v === undefined) throw new VennError(`totals is missing ${k}`);
    return v;
  };
  let r: Record<string, number>;
  if (count === 2) {
    const ab = get("AB");
    r = { a: get("A") - ab, b: get("B") - ab, ab };
    if (t.has("U")) r.none = get("U") - (r.a ?? 0) - (r.b ?? 0) - ab;
  } else {
    const abc = get("ABC");
    const ab = get("AB") - abc;
    const bc = get("BC") - abc;
    const ca = get("CA") - abc;
    r = {
      a: get("A") - ab - ca - abc,
      b: get("B") - ab - bc - abc,
      c: get("C") - bc - ca - abc,
      ab,
      bc,
      ca,
      abc,
    };
    if (t.has("U")) {
      const inside = Object.values(r).reduce((s, v) => s + v, 0);
      r.none = get("U") - inside;
    }
  }
  for (const [k, v] of Object.entries(r)) {
    if (v < 0 || !Number.isInteger(v)) {
      throw new VennError(`these totals give region ${k} = ${v}; check the numbers`);
    }
  }
  return r;
}

/** Derived quantities authors can assert with `expect:`. */
export function derived(count: 2 | 3, r: Record<string, number>): Record<string, number> {
  const v = (k: string) => r[k] ?? 0;
  if (count === 2) {
    return {
      only_a: v("a"),
      only_b: v("b"),
      both: v("ab"),
      exactly1: v("a") + v("b"),
      union: v("a") + v("b") + v("ab"),
      none: v("none"),
      u: v("a") + v("b") + v("ab") + v("none"),
    };
  }
  const exactly1 = v("a") + v("b") + v("c");
  const exactly2 = v("ab") + v("bc") + v("ca");
  return {
    only_a: v("a"),
    only_b: v("b"),
    only_c: v("c"),
    only_ab: v("ab"),
    only_bc: v("bc"),
    only_ca: v("ca"),
    all: v("abc"),
    exactly1,
    exactly2,
    atleast2: exactly2 + v("abc"),
    union: exactly1 + exactly2 + v("abc"),
    none: v("none"),
    u: exactly1 + exactly2 + v("abc") + v("none"),
  };
}

/** Parses a ```venn block. Throws VennError with a message an author can act on. */
export function parseVenn(source: string): VennSpec {
  const fields = new Map<string, string>();
  for (const line of source.split("\n")) {
    const m = /^\s*([a-z]+)\s*:\s*(.*)$/.exec(line);
    if (m?.[1]) fields.set(m[1], (m[2] ?? "").trim());
    else if (line.trim()) throw new VennError(`can't read the line "${line.trim()}"`);
  }
  const sets = (fields.get("sets") ?? "")
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => {
      const [key = "", ...name] = s.split("=");
      return { key: key.trim(), name: name.join("=").trim() };
    });
  if (sets.length !== 2 && sets.length !== 3)
    throw new VennError("give 2 or 3 sets, like: sets: A = Maths | B = Science");
  const count = sets.length as 2 | 3;
  const valid: Region[] = count === 2 ? REGIONS2 : REGIONS3;

  let regions: Partial<Record<Region, string>> = {};
  let numeric: Record<string, number> | null = null;
  if (fields.has("totals")) {
    numeric = regionsFromTotals(count, parseNumbers(fields.get("totals") ?? ""));
    regions = Object.fromEntries(Object.entries(numeric).map(([k, v]) => [k, String(v)]));
  } else if (fields.has("regions")) {
    const all: Record<string, number> = {};
    let allNumbers = true;
    for (const part of (fields.get("regions") ?? "").split(/\s+/).filter(Boolean)) {
      const [k = "", ...rest] = part.split("=");
      const value = rest.join("=");
      if (!valid.includes(k as Region)) throw new VennError(`unknown region "${k}"; use ${valid.join(", ")}`);
      // "20-x" reads as 20 − x; "8,10" lists elements and reads as "8, 10".
      regions[k as Region] = value.replace(/-/g, "−").replace(/,/g, ", ");
      if (/^\d+$/.test(value)) all[k] = Number(value);
      else allNumbers = false;
    }
    if (allNumbers && Object.keys(all).length > 0) numeric = all;
  }

  if (fields.has("expect")) {
    if (!numeric) throw new VennError("expect needs numbers (totals, or numeric regions)");
    const facts = derived(count, numeric);
    for (const [key, want] of parseNumbers(fields.get("expect") ?? "")) {
      const name = key.toLowerCase();
      const got = facts[name];
      if (got === undefined)
        throw new VennError(`unknown expect "${name}"; use ${Object.keys(facts).join(", ")}`);
      if (got !== want) throw new VennError(`expected ${name} = ${want}, but the diagram gives ${got}`);
    }
  }

  const shade = (fields.get("shade") ?? "")
    .split(/[\s,]+/)
    .filter(Boolean)
    .map((s) => {
      if (!valid.includes(s as Region)) throw new VennError(`can't shade "${s}"; use ${valid.join(", ")}`);
      return s as Region;
    });

  return {
    sets,
    regions,
    shade,
    caption: fields.get("caption") ?? "",
    symbols: fields.get("symbols") === "yes",
  };
}

// ── Drawing ───────────────────────────────────────────────────────────────────────────────────

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

interface Layout {
  width: number;
  height: number;
  circles: { cx: number; cy: number }[];
  r: number;
  points: Record<string, [number, number]>;
  labels: [number, number, "start" | "middle" | "end"][];
}

const LAYOUT2: Layout = {
  width: 420,
  height: 268,
  r: 88,
  circles: [
    { cx: 160, cy: 146 },
    { cx: 260, cy: 146 },
  ],
  points: { a: [118, 150], b: [302, 150], ab: [210, 150], none: [34, 238] },
  labels: [
    [58, 44, "start"],
    [390, 44, "end"],
  ],
};

const LAYOUT3: Layout = {
  width: 420,
  height: 382,
  r: 92,
  circles: [
    { cx: 160, cy: 152 },
    { cx: 260, cy: 152 },
    { cx: 210, cy: 239 },
  ],
  points: {
    a: [118, 129],
    b: [302, 129],
    c: [210, 295],
    ab: [210, 117],
    bc: [256, 213],
    ca: [164, 213],
    abc: [210, 183],
    none: [34, 352],
  },
  labels: [
    [58, 44, "start"],
    [390, 44, "end"],
    [390, 352, "end"],
  ],
};

const SYMBOL: Record<Region, (k: string[]) => string> = {
  a: (k) => `n₀(${k[0]})`,
  b: (k) => `n₀(${k[1]})`,
  c: (k) => `n₀(${k[2]})`,
  ab: (k) => `n₀(${k[0]}∩${k[1]})`,
  bc: (k) => `n₀(${k[1]}∩${k[2]})`,
  ca: (k) => `n₀(${k[2]}∩${k[0]})`,
  abc: (k) => `n(${k[0]}∩${k[1]}∩${k[2]})`,
  none: () => "",
};

/** Which circles a region is inside of, by index. */
const INSIDE: Record<Region, number[]> = {
  a: [0],
  b: [1],
  c: [2],
  ab: [0, 1],
  bc: [1, 2],
  ca: [2, 0],
  abc: [0, 1, 2],
  none: [],
};

let uid = 0;

/** The diagram as inline SVG: print-sharp, accessible (title + description), grayscale-safe. */
export function vennSvg(spec: VennSpec, describe: string, options: { hand?: boolean } = {}): string {
  const hand = options.hand === true;
  const L = spec.sets.length === 2 ? LAYOUT2 : LAYOUT3;
  const n = L.circles.length;
  const id = `v${++uid}`;
  const keys = spec.sets.map((s) => s.key);
  const ux = 14;
  const uy = 14;
  const uw = L.width - 28;
  const uh = L.height - 28;

  const hatch: string[] = [];
  for (let x = -L.height; x < L.width; x += 7) {
    hatch.push(`M${x} ${L.height}L${x + L.height} 0`);
  }
  const defs: string[] = [
    `<clipPath id="${id}u"><rect x="${ux}" y="${uy}" width="${uw}" height="${uh}"/></clipPath>`,
    hand
      ? // Pencil shading: a soft yellow wash (a highlighter) with hatching over it.
        `<g id="${id}h"><rect x="0" y="0" width="${L.width}" height="${L.height}" fill="#fff1a8" opacity="0.75"/>${sketchHatch(L.width, L.height, uid * 7 + 3)}</g>`
      : `<g id="${id}h"><rect x="0" y="0" width="${L.width}" height="${L.height}" fill="#ececec"/><path d="${hatch.join("")}" stroke="#555" stroke-width="1" fill="none"/></g>`,
  ];
  L.circles.forEach((c, i) => {
    defs.push(`<clipPath id="${id}c${i}"><circle cx="${c.cx}" cy="${c.cy}" r="${L.r}"/></clipPath>`);
    defs.push(
      `<mask id="${id}m${i}"><rect x="0" y="0" width="${L.width}" height="${L.height}" fill="#fff"/><circle cx="${c.cx}" cy="${c.cy}" r="${L.r}" fill="#000"/></mask>`,
    );
  });

  const regionsOrder = (n === 2 ? REGIONS2 : REGIONS3) as Region[];
  const shading = spec.shade
    .map((region) => {
      const inside = INSIDE[region];
      const outside = [...Array(n).keys()].filter((i) => !inside.includes(i));
      // Outside circles are cut away with masks, nested so each removes its own circle.
      let shape = `<use href="#${id}h"/>`;
      for (const i of outside) shape = `<g mask="url(#${id}m${i})">${shape}</g>`;
      for (const i of inside) shape = `<g clip-path="url(#${id}c${i})">${shape}</g>`;
      return `<g clip-path="url(#${id}u)">${shape}</g>`;
    })
    .join("");

  const circles = L.circles
    .map((c, i) =>
      hand
        ? sketchCircle(c.cx, c.cy, L.r, uid * 31 + i * 7 + 1)
        : `<circle cx="${c.cx}" cy="${c.cy}" r="${L.r}" fill="none" stroke="#111" stroke-width="1.6"/>`,
    )
    .join("");
  const frame = hand
    ? sketchRect(ux, uy, uw, uh, uid * 13 + 5, { width: 1.4 })
    : `<rect x="${ux}" y="${uy}" width="${uw}" height="${uh}" fill="none" stroke="#111" stroke-width="1.2"/>`;

  const labels = spec.sets
    .map((s, i) => {
      const [x, y, anchor] = L.labels[i] ?? [0, 0, "middle"];
      const name = s.name ? `<tspan class="vn-name" dx="6">${esc(s.name)}</tspan>` : "";
      return `<text x="${x}" y="${y}" text-anchor="${anchor}" class="vn-set">${esc(s.key)}${name}</text>`;
    })
    .join("");

  const values = regionsOrder
    .map((region) => {
      const [x, y] = L.points[region] ?? [0, 0];
      const value = spec.regions[region];
      if (value !== undefined && value !== "") {
        return `<text x="${x}" y="${y}" text-anchor="${region === "none" ? "start" : "middle"}" dominant-baseline="middle" class="vn-val">${esc(value)}</text>`;
      }
      if (spec.symbols && region !== "none") {
        return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" class="vn-sym">${esc(SYMBOL[region](keys))}</text>`;
      }
      return "";
    })
    .join("");

  const svg = `<svg class="venn" viewBox="0 0 ${L.width} ${L.height}" role="img" aria-labelledby="${id}t ${id}d" xmlns="http://www.w3.org/2000/svg">
<title id="${id}t">Venn diagram</title><desc id="${id}d">${esc(describe)}</desc>
<defs>${defs.join("")}</defs>
${hand ? "" : `<rect x="${ux}" y="${uy}" width="${uw}" height="${uh}" fill="#fff"/>`}
${shading}${frame}
${circles}<text x="${ux + 14}" y="44" class="vn-set">U</text>${labels}${values}
</svg>`;
  return `<figure class="figure figure--venn">${svg}${
    spec.caption ? `<figcaption>${esc(spec.caption)}</figcaption>` : ""
  }</figure>`;
}

/** A plain-language description of the diagram for screen readers and search. */
export function describeVenn(spec: VennSpec): string {
  const names = spec.sets.map((s) => (s.name ? `${s.key} (${s.name})` : s.key)).join(", ");
  const values = Object.entries(spec.regions)
    .map(
      ([k, v]) =>
        `${k === "none" ? "outside all sets" : `${k.toUpperCase().split("").join("∩")} only`}: ${v}`,
    )
    .join("; ");
  const shaded = spec.shade.length ? ` Shaded: ${spec.shade.join(", ")}.` : "";
  return `Sets ${names} in a universal set U.${values ? ` ${values}.` : ""}${shaded}`;
}

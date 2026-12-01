import { lineStroke, random } from "./sketch.js";

/**
 * Structural formulas drawn from a text sketch, and checked (D-096).
 *
 * ```structure Ethanol
 * formula: C2H5OH
 *     H   H
 *     |   |
 * H - C - C - O - H
 *     |   |
 *     H   H
 * ```
 *
 * Atoms are element symbols (C, H, O, N, Cl …). Bonds join the nearest atoms on the same line
 * (`-` single, `=` double, `#` or `≡` triple) or in the same column (`|` single, `"` or `‖`
 * double), or along a diagonal (`/`, `\\`). The build checks every atom's valency (carbon 4, oxygen 2, hydrogen 1 …) and, when a
 * `formula:` line is given, that the drawing really has that formula. So a missing hydrogen or a
 * five-bonded carbon stops the build instead of reaching a student.
 */

export class ChemistryError extends Error {}

/** Usual valencies in the SEE and NEB courses. */
const VALENCY: Record<string, number> = {
  H: 1,
  C: 4,
  N: 3,
  O: 2,
  S: 2,
  F: 1,
  Cl: 1,
  Br: 1,
  I: 1,
};

const ELEMENT_NAME: Record<string, string> = {
  H: "hydrogen",
  C: "carbon",
  N: "nitrogen",
  O: "oxygen",
  S: "sulphur",
  F: "fluorine",
  Cl: "chlorine",
  Br: "bromine",
  I: "iodine",
};

interface Atom {
  symbol: string;
  row: number;
  col: number; // first column of the symbol
  bonds: number;
}

interface Bond {
  a: Atom;
  b: Atom;
  order: 1 | 2 | 3;
  vertical: boolean;
}

/** Diagonal bonds: `/` runs up-right, `\` runs down-right. */
const DIAGONAL: Record<string, [number, number]> = { "/": [-1, 1], "\\": [1, 1] };

export interface Structure {
  atoms: Atom[];
  bonds: Bond[];
  /** Counts of each element, e.g. { C: 2, H: 6, O: 1 }. */
  counts: Map<string, number>;
  rows: number;
  cols: number;
}

const HORIZONTAL: Record<string, 1 | 2 | 3> = { "-": 1, "=": 2, "#": 3, "≡": 3 };
const VERTICAL: Record<string, 1 | 2> = { "|": 1, '"': 2, "‖": 2 };

/** Element counts from a written formula: "C2H5OH", "C3H5(OH)3", "CH3COOH", "[Cu(NH3)4]". */
export function parseFormula(text: string): Map<string, number> {
  // Square brackets (complex ions) group atoms exactly as round ones do.
  const s = text.replace(/\s+/g, "").replace(/\[/g, "(").replace(/\]/g, ")");
  let i = 0;
  const group = (): Map<string, number> => {
    const counts = new Map<string, number>();
    const add = (el: string, n: number) => counts.set(el, (counts.get(el) ?? 0) + n);
    while (i < s.length && s[i] !== ")") {
      let inner: Map<string, number>;
      if (s[i] === "(") {
        i++;
        inner = group();
        if (s[i] !== ")") throw new ChemistryError(`the formula "${text}" has a "(" without ")"`);
        i++;
      } else {
        const m = /^[A-Z][a-z]?/.exec(s.slice(i));
        if (!m) throw new ChemistryError(`can't read the formula "${text}" at "${s.slice(i)}"`);
        i += m[0].length;
        inner = new Map([[m[0], 1]]);
      }
      const d = /^\d+/.exec(s.slice(i));
      const times = d ? Number(d[0]) : 1;
      if (d) i += d[0].length;
      for (const [el, n] of inner) add(el, n * times);
    }
    return counts;
  };
  const counts = group();
  if (i < s.length) throw new ChemistryError(`the formula "${text}" has a ")" without "("`);
  if (counts.size === 0) throw new ChemistryError("the formula is empty");
  return counts;
}

/** The molecular formula in the usual order: C, then H, then the rest alphabetically. */
export function formulaText(counts: Map<string, number>): string {
  const order = [...counts.keys()].sort((x, y) => {
    const rank = (e: string) => (e === "C" ? 0 : e === "H" ? 1 : 2);
    return rank(x) - rank(y) || x.localeCompare(y);
  });
  return order.map((el) => `${el}${(counts.get(el) ?? 0) > 1 ? counts.get(el) : ""}`).join("");
}

export function parseStructure(source: string): { structure: Structure; formula: string | undefined } {
  const lines = source.replace(/\t/g, "    ").split("\n");
  let formula: string | undefined;
  const grid: string[] = [];
  for (const line of lines) {
    const m = /^\s*formula\s*:\s*(.+)$/.exec(line);
    if (m?.[1]) formula = m[1].trim();
    else grid.push(line.replace(/\s+$/, ""));
  }
  while (grid.length && !grid[0]?.trim()) grid.shift();
  while (grid.length && !grid[grid.length - 1]?.trim()) grid.pop();
  if (!grid.length) throw new ChemistryError("draw the structure below the formula line");

  // Find the atoms: an upper-case letter, maybe followed by a lower-case one (Cl, Br).
  const atoms: Atom[] = [];
  const atomAt = new Map<string, Atom>(); // "row,col" → atom covering that cell
  grid.forEach((line, row) => {
    for (let col = 0; col < line.length; col++) {
      const ch = line[col] ?? "";
      if (/[A-Z]/.test(ch)) {
        const next = line[col + 1] ?? "";
        const symbol = /[a-z]/.test(next) ? ch + next : ch;
        if (VALENCY[symbol] === undefined) {
          throw new ChemistryError(
            `"${symbol}" (line ${row + 1}) is not an element these drawings know: ${Object.keys(VALENCY).join(", ")}`,
          );
        }
        const atom: Atom = { symbol, row, col, bonds: 0 };
        atoms.push(atom);
        for (let k = 0; k < symbol.length; k++) atomAt.set(`${row},${col + k}`, atom);
        col += symbol.length - 1;
      } else if (/[a-z0-9]/.test(ch)) {
        throw new ChemistryError(
          `"${ch}" on line ${row + 1}: draw every atom on its own (write H - C - H, not CH3)`,
        );
      } else if (
        ch !== " " &&
        HORIZONTAL[ch] === undefined &&
        VERTICAL[ch] === undefined &&
        DIAGONAL[ch] === undefined
      ) {
        throw new ChemistryError(
          `"${ch}" on line ${row + 1} is not a bond: use - = # across, | " down, / \\ diagonally`,
        );
      }
    }
  });
  if (!atoms.length) throw new ChemistryError("the drawing has no atoms");

  const bonds: Bond[] = [];
  const bonded = new Set<string>();
  const join = (a: Atom, b: Atom, order: 1 | 2 | 3, vertical: boolean) => {
    const key = [atoms.indexOf(a), atoms.indexOf(b)].sort((x, y) => x - y).join("-");
    if (bonded.has(key)) return; // "- -" between the same two atoms is still one bond
    bonded.add(key);
    a.bonds += order;
    b.bonds += order;
    bonds.push({ a, b, order, vertical });
  };
  grid.forEach((line, row) => {
    for (let col = 0; col < line.length; col++) {
      const ch = line[col] ?? "";
      const h = HORIZONTAL[ch];
      const v = VERTICAL[ch];
      if (h) {
        let l = col - 1;
        while (l >= 0 && (line[l] === " " || HORIZONTAL[line[l] ?? ""] === h)) l--;
        let r = col + 1;
        while (r < line.length && (line[r] === " " || HORIZONTAL[line[r] ?? ""] === h)) r++;
        const a = atomAt.get(`${row},${l}`);
        const b = atomAt.get(`${row},${r}`);
        if (!a || !b)
          throw new ChemistryError(`the bond "${ch}" on line ${row + 1} needs an atom on each side`);
        join(a, b, h, false);
      } else if (v) {
        let u = row - 1;
        while (u >= 0 && ((grid[u]?.[col] ?? " ") === " " || VERTICAL[grid[u]?.[col] ?? ""] === v)) u--;
        let d = row + 1;
        while (d < grid.length && ((grid[d]?.[col] ?? " ") === " " || VERTICAL[grid[d]?.[col] ?? ""] === v))
          d++;
        const a = atomAt.get(`${u},${col}`);
        const b = atomAt.get(`${d},${col}`);
        if (!a || !b) {
          throw new ChemistryError(
            `the bond "${ch}" on line ${row + 1} needs an atom straight above and below it`,
          );
        }
        join(a, b, v, true);
      } else if (DIAGONAL[ch]) {
        const [dr, dc] = DIAGONAL[ch];
        const walk = (sign: number) => {
          let r = row + sign * dr;
          let c = col + sign * dc;
          while (grid[r]?.[c] === " " || grid[r]?.[c] === ch) {
            r += sign * dr;
            c += sign * dc;
          }
          return atomAt.get(`${r},${c}`);
        };
        const a = walk(-1);
        const b = walk(1);
        if (!a || !b) {
          throw new ChemistryError(
            `the bond "${ch}" on line ${row + 1} needs an atom at each end of its line`,
          );
        }
        join(a, b, 1, false);
      }
    }
  });

  for (const atom of atoms) {
    const need = VALENCY[atom.symbol] ?? 0;
    if (atom.bonds !== need) {
      const name = ELEMENT_NAME[atom.symbol] ?? atom.symbol;
      throw new ChemistryError(
        `the ${atom.symbol} on line ${atom.row + 1} has ${atom.bonds} bond${atom.bonds === 1 ? "" : "s"}, but ${name} needs ${need}`,
      );
    }
  }

  const counts = new Map<string, number>();
  for (const atom of atoms) counts.set(atom.symbol, (counts.get(atom.symbol) ?? 0) + 1);
  if (formula !== undefined) {
    const stated = parseFormula(formula);
    const same = stated.size === counts.size && [...stated].every(([el, n]) => counts.get(el) === n);
    if (!same) {
      throw new ChemistryError(
        `the formula says ${formulaText(stated)}, but the drawing is ${formulaText(counts)}`,
      );
    }
  }
  const cols = Math.max(...grid.map((l) => l.length));
  return { structure: { atoms, bonds, counts, rows: grid.length, cols }, formula };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const r1 = (n: number) => Math.round(n * 10) / 10;

/** Draw the checked structure. In handwritten notes every bond is drawn by hand. */
export function structureSvg(source: string, options: { hand?: boolean; seed?: number } = {}): string {
  const { structure, formula } = parseStructure(source);
  const hand = options.hand === true;
  const rnd = random(options.seed ?? 1);
  const CW = 11; // width of one character cell
  const RH = 20; // height of one line
  const PAD = 8;
  const cx = (a: Atom) => PAD + (a.col + a.symbol.length / 2) * CW;
  const cy = (a: Atom) => PAD + a.row * RH + RH / 2;
  const halfW = (a: Atom) => (a.symbol.length === 1 ? 7 : 11);
  const HALF_H = 12.5;
  const stroke = (x1: number, y1: number, x2: number, y2: number) =>
    `<path d="${hand ? lineStroke(x1, y1, x2, y2, rnd) : `M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`}" fill="none" stroke="#1d1c1a" stroke-width="${hand ? 1.5 : 1.3}" stroke-linecap="round"/>`;

  const parts: string[] = [];
  for (const bond of structure.bonds) {
    const ax = cx(bond.a);
    const ay = cy(bond.a);
    const bx = cx(bond.b);
    const by = cy(bond.b);
    const len = Math.hypot(bx - ax, by - ay) || 1;
    const ux = (bx - ax) / len;
    const uy = (by - ay) / len;
    // Stop each bond at an ellipse round the symbol, so it never touches the letters.
    const clear = (a: Atom) => 1 / Math.hypot(ux / (halfW(a) + 2.5), uy / HALF_H);
    const x1 = ax + ux * clear(bond.a);
    const y1 = ay + uy * clear(bond.a);
    const x2 = bx - ux * clear(bond.b);
    const y2 = by - uy * clear(bond.b);
    const offsets = bond.order === 1 ? [0] : bond.order === 2 ? [-2.4, 2.4] : [-3.6, 0, 3.6];
    for (const o of offsets) parts.push(stroke(x1 - uy * o, y1 + ux * o, x2 - uy * o, y2 + ux * o));
  }
  for (const atom of structure.atoms) {
    parts.push(
      `<text x="${r1(cx(atom))}" y="${r1(cy(atom))}" text-anchor="middle" dominant-baseline="central" class="ch-atom">${esc(atom.symbol)}</text>`,
    );
  }
  const W = PAD * 2 + structure.cols * CW;
  const H = PAD * 2 + structure.rows * RH;
  const label = `Structural formula, ${formulaText(structure.counts)}${formula ? ` (${formula})` : ""}`;
  return `<svg class="chem" viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg>`;
}

// ── Chemical equations (D-096) ──────────────────────────────────────────────────────────────

/** Every element symbol, so a typo such as "Mq" or "CL" stops the build. */
const ELEMENTS = new Set(
  (
    "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr " +
    "Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb " +
    "Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr " +
    "Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og"
  ).split(" "),
);

const STATE = /\((s|l|g|aq)\)$/;
/** An ion's charge, written after a caret: Fe^3+, SO4^2-, H^+, e^- (D-103). */
const CHARGE = /\^(\d*)([+-])$/;
const ARROW = /\s*(<=>|->)(?:\[([^\]]*)\])?\s*/;

interface Species {
  /** As written, without the coefficient: "CuSO4·5H2O", "CO2↑", "heat". */
  text: string;
  coefficient: string;
  /** null for words such as "heat" or "energy", which are not counted. */
  counts: Map<string, number> | null;
  /** Total charge of this species, coefficient included: 2e^- is −2. */
  charge: number;
}

function parseSpecies(raw: string, equation: string): Species {
  const s = raw.trim();
  if (!s) throw new ChemistryError(`"${equation}" has an empty side or a stray "+"`);
  if (/^[a-z]/.test(s) && !/^e\^-/.test(s)) return { text: s, coefficient: "", counts: null, charge: 0 };
  const m = /^(\d*)\s*(.+)$/.exec(s);
  const coefficient = m?.[1] ?? "";
  const text = m?.[2] ?? s;
  // Leave out the gas and precipitate arrows, the state and the charge, then count each part of a hydrate.
  const ion = text.replace(/[↑↓]$/, "").replace(STATE, "");
  const cm = CHARGE.exec(ion);
  const unit = cm ? (cm[2] === "-" ? -1 : 1) * Number(cm[1] || 1) : 0;
  const bare = ion.replace(CHARGE, "");
  const k = Number(coefficient || 1);
  // An electron has no atoms, only its charge.
  if (bare === "e") {
    if (unit !== -1) throw new ChemistryError(`write an electron as e^- in "${equation}"`);
    return { text, coefficient, counts: new Map(), charge: -k };
  }
  const counts = new Map<string, number>();
  for (const part of bare.split(/[·.]/)) {
    const pm = /^(\d*)(.+)$/.exec(part);
    const times = Number(pm?.[1] || 1);
    for (const [el, n] of parseFormula(pm?.[2] ?? part)) {
      if (!ELEMENTS.has(el)) throw new ChemistryError(`"${el}" in "${equation}" is not an element symbol`);
      counts.set(el, (counts.get(el) ?? 0) + n * times);
    }
  }
  for (const [el, n] of counts) counts.set(el, n * k);
  return { text, coefficient, counts, charge: unit * k };
}

export interface Equation {
  left: Species[];
  right: Species[];
  arrow: "->" | "<=>";
  condition: string;
}

/** Reads "2KClO3 ->[heat, MnO2] 2KCl + 3O2↑" and checks that it is balanced. */
export function parseEquation(source: string): Equation {
  const eq = source.trim();
  const parts = eq.split(ARROW);
  // split() with two capture groups gives [left, arrow, condition, right].
  if (parts.length !== 4) {
    throw new ChemistryError(`"${eq}" needs exactly one arrow: -> (or <=> for a reversible reaction)`);
  }
  const [lhs = "", arrow = "->", condition = "", rhs = ""] = parts;
  const side = (text: string) => text.split(/(?<=\s)\+(?=\s)/).map((sp) => parseSpecies(sp, eq));
  const left = side(lhs);
  const right = side(rhs);
  const total = (list: Species[]) => {
    const all = new Map<string, number>();
    for (const sp of list) for (const [el, n] of sp.counts ?? []) all.set(el, (all.get(el) ?? 0) + n);
    return all;
  };
  const before = total(left);
  const after = total(right);
  const elements = [...new Set([...before.keys(), ...after.keys()])];
  const off = elements.filter((el) => (before.get(el) ?? 0) !== (after.get(el) ?? 0));
  const charge = (list: Species[]) => list.reduce((sum, sp) => sum + sp.charge, 0);
  const signed = (n: number) => (n > 0 ? `+${n}` : `${n}`);
  const details = off.map((el) => `${el} ${before.get(el) ?? 0} → ${after.get(el) ?? 0}`);
  if (charge(left) !== charge(right))
    details.push(`charge ${signed(charge(left))} → ${signed(charge(right))}`);
  if (details.length) throw new ChemistryError(`"${eq}" is not balanced: ${details.join(", ")}`);
  return { left, right, arrow: arrow === "<=>" ? "<=>" : "->", condition: condition.trim() };
}

/** "CuSO4·5H2O" → CuSO<sub>4</sub>·5H<sub>2</sub>O; states and gas arrows kept. */
function formulaHtml(text: string): string {
  const state = STATE.exec(text.replace(/[↑↓]$/, ""))?.[0] ?? "";
  const mark = /[↑↓]$/.exec(text)?.[0] ?? "";
  const ion = text.replace(/[↑↓]$/, "").replace(STATE, "");
  const cm = CHARGE.exec(ion);
  const bare = ion.replace(CHARGE, "");
  const formula = esc(bare)
    .replace(/\./g, "·")
    .replace(/([A-Za-z)\]])(\d+)/g, "$1<sub>$2</sub>");
  const sup = cm ? `<sup>${cm[1]}${cm[2] === "-" ? "−" : "+"}</sup>` : "";
  return `${formula}${sup}${state ? `<span class="ce-state">${state}</span>` : ""}${mark}`;
}

export function equationHtml(source: string): string {
  const eq = parseEquation(source);
  const species = (sp: Species) =>
    sp.counts === null ? esc(sp.text) : `${sp.coefficient}${formulaHtml(sp.text)}`;
  const side = (list: Species[]) => list.map(species).join(" + ");
  const cond = eq.condition
    ? `<span class="ce-cond">${eq.condition
        .split(/\s*,\s*/)
        .map((c) => (/[A-Z]/.test(c) && /\d/.test(c) ? formulaHtml(c) : esc(c)))
        .join(", ")}</span>`
    : "";
  const arrow = `<span class="ce-arrow${cond ? " ce-arrow--cond" : ""}">${cond}<span class="ce-arrow__line">${eq.arrow === "<=>" ? "⇌" : cond ? "⟶" : "→"}</span></span>`;
  return `<span class="ce">${side(eq.left)} ${arrow} ${side(eq.right)}</span>`;
}

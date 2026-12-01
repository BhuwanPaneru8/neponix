import { describe, expect, it } from "vitest";
import {
  equationHtml,
  formulaText,
  parseEquation,
  parseFormula,
  parseStructure,
  structureSvg,
} from "./chemistry.js";

const ETHANOL = `
formula: C2H5OH
    H   H
    |   |
H - C - C - O - H
    |   |
    H   H`;

describe("formulas (D-096)", () => {
  it("counts elements, including brackets", () => {
    expect([...parseFormula("C2H5OH")]).toEqual([
      ["C", 2],
      ["H", 6],
      ["O", 1],
    ]);
    expect(formulaText(parseFormula("C3H5(OH)3"))).toBe("C3H8O3");
    expect(formulaText(parseFormula("CH3Cl"))).toBe("CH3Cl");
    expect(() => parseFormula("C2(H")).toThrow(/without "\)"/);
  });
});

describe("structural formulas (D-096)", () => {
  it("reads atoms and bonds and checks the stated formula", () => {
    const { structure } = parseStructure(ETHANOL);
    expect(formulaText(structure.counts)).toBe("C2H6O");
    expect(structure.bonds).toHaveLength(8);
  });

  it("reads double and triple bonds, across and down", () => {
    const ethene = parseStructure("formula: C2H4\nH       H\n \\     /\n  C = C\n /     \\\nH       H");
    expect(ethene.structure.bonds.some((b) => b.order === 2)).toBe(true);
    const ethyne = parseStructure("formula: C2H2\nH - C # C - H");
    expect(ethyne.structure.bonds.find((b) => b.order === 3)).toBeTruthy();
    const methanal = parseStructure('formula: CH2O\n    O\n    "\nH - C - H');
    expect(methanal.structure.bonds.find((b) => b.vertical && b.order === 2)).toBeTruthy();
  });

  it("stops the build when an atom has the wrong number of bonds", () => {
    expect(() => parseStructure("H - C - H")).toThrow("the C on line 1 has 2 bonds, but carbon needs 4");
    expect(() => parseStructure("    H\n    |\nH - C - H\n    |\n    H\n    |\n    H")).toThrow(
      /hydrogen needs 1/,
    );
  });

  it("stops the build when the drawing doesn't match the formula", () => {
    expect(() => parseStructure(ETHANOL.replace("C2H5OH", "C2H6"))).toThrow(
      "the formula says C2H6, but the drawing is C2H6O",
    );
  });

  it("refuses condensed groups, unknown elements and dangling bonds", () => {
    expect(() => parseStructure("CH3 - CH3")).toThrow(/draw every atom on its own/);
    expect(() => parseStructure("Xe")).toThrow(/not an element/);
    expect(() => parseStructure("H -")).toThrow(/needs an atom on each side/);
    expect(() => parseStructure("H\n \\")).toThrow(/needs an atom at each end/);
  });

  it("draws an SVG with every atom, by hand when asked, the same way each time", () => {
    const svg = structureSvg(ETHANOL);
    expect(svg.match(/class="ch-atom"/g)).toHaveLength(9);
    expect(svg).toContain('aria-label="Structural formula, C2H6O (C2H5OH)"');
    const hand1 = structureSvg(ETHANOL, { hand: true, seed: 4 });
    expect(hand1).toBe(structureSvg(ETHANOL, { hand: true, seed: 4 }));
    expect(hand1).not.toBe(svg);
  });
});

describe("chemical equations (D-096)", () => {
  it("accepts balanced equations, with words, states, hydrates and conditions", () => {
    expect(() => parseEquation("2Mg + O2 -> 2MgO")).not.toThrow();
    expect(() => parseEquation("CaO + H2O -> Ca(OH)2 + heat")).not.toThrow();
    expect(() => parseEquation("2KClO3 ->[heat, MnO2] 2KCl + 3O2↑")).not.toThrow();
    expect(() => parseEquation("CuSO4·5H2O ->[heat] CuSO4 + 5H2O")).not.toThrow();
    expect(() => parseEquation("N2(g) + 3H2(g) <=>[Fe] 2NH3(g)")).not.toThrow();
    expect(parseEquation("N2 + 3H2 <=> 2NH3").arrow).toBe("<=>");
  });

  it("stops the build on an unbalanced equation, naming what is off", () => {
    expect(() => parseEquation("Al + O2 -> Al2O3")).toThrow(
      '"Al + O2 -> Al2O3" is not balanced: Al 1 → 2, O 2 → 3',
    );
    expect(() => parseEquation("4Al + 3O2 -> 2Al2O3")).not.toThrow();
  });

  it("refuses typos in element symbols, missing arrows and stray plus signs", () => {
    expect(() => parseEquation("Mq + O2 -> MqO2")).toThrow(/"Mq" .* is not an element symbol/);
    expect(() => parseEquation("H2 + Cl2 = 2HCl")).toThrow(/needs exactly one arrow/);
    expect(() => parseEquation("H2 +  + Cl2 -> 2HCl")).toThrow(/stray "\+"/);
  });

  it("reads ions and electrons, and checks that charge balances as well as atoms", () => {
    expect(() => parseEquation("Fe^3+ + e^- -> Fe^2+")).not.toThrow();
    expect(() => parseEquation("Cu^2+(aq) + 2e^- -> Cu(s)")).not.toThrow();
    expect(() => parseEquation("MnO4^- + 8H^+ + 5e^- -> Mn^2+ + 4H2O")).not.toThrow();
    expect(() => parseEquation("Ag^+(aq) + Cl^-(aq) -> AgCl↓")).not.toThrow();
    expect(() => parseEquation("Fe^3+ + 2e^- -> Fe^2+")).toThrow(
      '"Fe^3+ + 2e^- -> Fe^2+" is not balanced: charge +1 → +2',
    );
    expect(() => parseEquation("Zn + Cu^2+ -> Zn^2+ + Cu")).not.toThrow();
    expect(() => parseEquation("Zn + Cu^+ -> Zn^2+ + Cu")).toThrow(/charge \+1 → \+2/);
  });

  it("reads complex ions in square brackets", () => {
    expect(() => parseEquation("Cu^2+ + 4NH3 -> [Cu(NH3)4]^2+")).not.toThrow();
    expect(() => parseEquation("[Fe(H2O)6]^2+ + NO -> [Fe(H2O)5(NO)]^2+ + H2O")).not.toThrow();
    expect(() => parseEquation("Cu^2+ + 3NH3 -> [Cu(NH3)4]^2+")).toThrow(/N 3 → 4/);
    expect(equationHtml("Cu^2+ + 4NH3 -> [Cu(NH3)4]^2+")).toContain(
      "[Cu(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup>",
    );
  });

  it("writes charges as superscripts", () => {
    const html = equationHtml("Cu^2+(aq) + 2e^- -> Cu(s)");
    expect(html).toContain("Cu<sup>2+</sup>");
    expect(html).toContain("2e<sup>−</sup>");
    expect(equationHtml("MnO4^- + 8H^+ + 5e^- -> Mn^2+ + 4H2O")).toContain("MnO<sub>4</sub><sup>−</sup>");
  });

  it("writes subscripts, states and the condition over the arrow", () => {
    const html = equationHtml("2KClO3 ->[heat, MnO2] 2KCl + 3O2↑");
    expect(html).toContain("2KClO<sub>3</sub>");
    expect(html).toContain('<span class="ce-cond">heat, MnO<sub>2</sub></span>');
    expect(html).toContain("3O<sub>2</sub>↑");
    expect(equationHtml("NaCl(aq) + AgNO3(aq) -> AgCl↓ + NaNO3(aq)")).toContain(
      'NaCl<span class="ce-state">(aq)</span>',
    );
  });
});

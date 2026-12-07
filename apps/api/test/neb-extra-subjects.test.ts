import { describe, expect, it } from "vitest";
import {
  NEB_CLASS_11_EXTRA_NODES,
  NEB_CLASS_12_EXTRA_NODES,
} from "../src/scripts/curriculum/neb-extra-subjects.js";
import { SEE_SYLLABUS_NODES } from "../src/scripts/curriculum/see-syllabus.js";

describe("syllabus added for the full launch (D-128)", () => {
  for (const [label, nodes, cls] of [
    ["Class 11", NEB_CLASS_11_EXTRA_NODES, "11"],
    ["Class 12", NEB_CLASS_12_EXTRA_NODES, "12"],
  ] as const) {
    it(`${label}: Business Studies and Social Studies, each chapter under a subject defined first`, () => {
      const codes = nodes.map((n) => n.code);
      expect(new Set(codes).size).toBe(codes.length);
      const subjects = nodes.filter((n) => n.kind === "subject").map((n) => n.code);
      expect(subjects).toEqual([`c${cls}-business`, `c${cls}-social`]);
      nodes.forEach((n, i) => {
        expect(n.titleNe.trim()).not.toBe("");
        expect(n.titleEn.trim()).not.toBe("");
        if (n.kind === "chapter") {
          expect(n.parentCode && subjects.includes(n.parentCode)).toBeTruthy();
          expect(codes.indexOf(n.parentCode as string)).toBeLessThan(i);
          expect(n.code.startsWith(`c${cls}-${n.parentCode === `c${cls}-business` ? "bus" : "soc"}-`)).toBe(
            true,
          );
        }
      });
      expect(nodes.filter((n) => n.kind === "chapter").length).toBe(25);
    });
  }

  it("SEE gains Health and Physical Education and Population Education for their model papers", () => {
    const subjects = SEE_SYLLABUS_NODES.filter((n) => n.kind === "subject").map((n) => n.code);
    expect(subjects).toContain("health-physical-education");
    expect(subjects).toContain("population-education");
    expect(new Set(SEE_SYLLABUS_NODES.map((n) => n.code)).size).toBe(SEE_SYLLABUS_NODES.length);
  });
});

import { submitProblems } from "@elearning/contracts";
import { describe, expect, it } from "vitest";
import { p } from "../src/scripts/curriculum/helpers.js";
import { NEB11_MGMT_WRITTEN_SPECS } from "../src/scripts/curriculum/written-bank-neb11-mgmt.js";
import { NEB11_STEM_WRITTEN_SPECS } from "../src/scripts/curriculum/written-bank-neb11-stem.js";
import { NEB12_MGMT_WRITTEN_SPECS } from "../src/scripts/curriculum/written-bank-neb12-mgmt.js";
import { NEB12_STEM_WRITTEN_SPECS } from "../src/scripts/curriculum/written-bank-neb12-stem.js";
import { SEE_HUM_WRITTEN_SPECS } from "../src/scripts/curriculum/written-bank-see-hum.js";
import { SEE_STEM_WRITTEN_SPECS } from "../src/scripts/curriculum/written-bank-see-stem.js";

const ALL_SPECS = [
  ...SEE_STEM_WRITTEN_SPECS,
  ...SEE_HUM_WRITTEN_SPECS,
  ...NEB11_STEM_WRITTEN_SPECS,
  ...NEB11_MGMT_WRITTEN_SPECS,
  ...NEB12_STEM_WRITTEN_SPECS,
  ...NEB12_MGMT_WRITTEN_SPECS,
];

describe("Curriculum-aligned written question bank quality (D-165)", () => {
  it("contains at least 180 bilingual written questions across SEE, NEB 11, and NEB 12", () => {
    expect(ALL_SPECS.length).toBeGreaterThanOrEqual(180);
  });

  it("has globally unique codes, valid scheme sums, and passes submitProblems", () => {
    const seenCodes = new Set<string>();
    const tierCounts = { vsaq: 0, saq: 0, laq: 0 };

    for (const spec of ALL_SPECS) {
      expect(seenCodes.has(spec.code)).toBe(false);
      seenCodes.add(spec.code);
      tierCounts[spec.tier] += 1;

      const schemeTotal = spec.scheme.reduce((sum, s) => sum + s.marks, 0);
      expect(schemeTotal).toBe(spec.marks);

      const qType =
        spec.tier === "vsaq" ? "written_vsaq" : spec.tier === "saq" ? "written_saq" : "written_laq";
      const problems = submitProblems(
        "question",
        qType,
        { en: [p(spec.promptEn)], ne: [p(spec.promptNe ?? spec.promptEn)] },
        {
          type: qType,
          modelAnswer: { en: [p(spec.answerEn)], ne: [p(spec.answerNe ?? spec.answerEn)] },
          scheme: spec.scheme.map((st) => ({
            marks: st.marks,
            step: { en: [p(st.en)], ne: [p(st.ne ?? st.en)] },
          })),
        },
        { title: `WQB ${spec.code}`, marks: spec.marks, difficulty: spec.difficulty },
      );
      expect(problems).toEqual([]);
    }

    expect(tierCounts.vsaq).toBeGreaterThan(30);
    expect(tierCounts.saq).toBeGreaterThan(60);
    expect(tierCounts.laq).toBeGreaterThan(30);
  });
});

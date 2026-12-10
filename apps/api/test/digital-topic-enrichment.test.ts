import { submitProblems } from "@elearning/contracts";
import { describe, expect, it } from "vitest";
import { type DigitalTopicSpec, enrichDigitalTopicLesson } from "../src/scripts/curriculum/helpers.js";
import { NEB11_WAVE5_TOPICS, NEB12_WAVE5_TOPICS } from "../src/scripts/curriculum/neb-deep-wave5.js";
import { NEB11_WAVE6_TOPICS, NEB12_WAVE6_TOPICS } from "../src/scripts/curriculum/neb-wave6-complete.js";
import { NEB11_BUSINESS_TOPICS } from "../src/scripts/curriculum/neb11-business-topics.js";
import { NEB11_CORE_TOPICS } from "../src/scripts/curriculum/neb11-core-topics.js";
import { NEB11_REMAINING_TOPICS } from "../src/scripts/curriculum/neb11-remaining-topics.js";
import { NEB11_SOCIAL_TOPICS } from "../src/scripts/curriculum/neb11-social-topics.js";
import { NEB12_BUSINESS_TOPICS } from "../src/scripts/curriculum/neb12-business-topics.js";
import { NEB12_CORE_TOPICS } from "../src/scripts/curriculum/neb12-core-topics.js";
import { NEB12_REMAINING_TOPICS } from "../src/scripts/curriculum/neb12-remaining-topics.js";
import { NEB12_SOCIAL_TOPICS } from "../src/scripts/curriculum/neb12-social-topics.js";
import { OPEN_ENGLISH_TOPICS } from "../src/scripts/curriculum/open-english-topics.js";
import { OPEN_ENTRANCE_BANK_TOPICS } from "../src/scripts/curriculum/open-entrance-banks-lessons.js";
import { OPEN_ENTRANCE_TOPICS } from "../src/scripts/curriculum/open-entrance-topics.js";
import { OPEN_FOUNDATIONS_TOPICS } from "../src/scripts/curriculum/open-foundations-topics.js";
import { OPEN_PROGRAMMING_TOPICS } from "../src/scripts/curriculum/open-programming-topics.js";
import { SEE_ACCOUNT_COMPLETE_TOPICS } from "../src/scripts/curriculum/see-account-complete.js";
import { SEE_COMP_ACC_TOPICS } from "../src/scripts/curriculum/see-comp-acc-topics.js";
import { SEE_ENGLISH_COMPLETE_TOPICS } from "../src/scripts/curriculum/see-english-complete.js";
import { SEE_HPE_POP_TOPICS } from "../src/scripts/curriculum/see-hpe-pop-topics.js";
import { SEE_MATHS_TOPICS_PART1 } from "../src/scripts/curriculum/see-maths-topics-1.js";
import { SEE_MATHS_TOPICS_PART2 } from "../src/scripts/curriculum/see-maths-topics-2.js";
import { SEE_NEPALI_COMPLETE_TOPICS } from "../src/scripts/curriculum/see-nepali-complete.js";
import { SEE_OPTMATH_TOPICS } from "../src/scripts/curriculum/see-optmath-topics.js";
import { SEE_REMAINING_TOPICS } from "../src/scripts/curriculum/see-remaining-topics.js";
import { SEE_SCIENCE_TOPICS_BIO } from "../src/scripts/curriculum/see-science-topics-bio.js";
import { SEE_SCIENCE_TOPICS_CHEM } from "../src/scripts/curriculum/see-science-topics-chem.js";
import { SEE_SCIENCE_TOPICS_PHYS } from "../src/scripts/curriculum/see-science-topics-phys.js";

const ALL_TOPIC_BANKS: ReadonlyArray<{ name: string; topics: readonly DigitalTopicSpec[] }> = [
  { name: "SEE Maths Part 1", topics: SEE_MATHS_TOPICS_PART1 },
  { name: "SEE Maths Part 2", topics: SEE_MATHS_TOPICS_PART2 },
  { name: "SEE Science Bio", topics: SEE_SCIENCE_TOPICS_BIO },
  { name: "SEE Science Physics", topics: SEE_SCIENCE_TOPICS_PHYS },
  { name: "SEE Science Chem", topics: SEE_SCIENCE_TOPICS_CHEM },
  { name: "SEE Opt Maths", topics: SEE_OPTMATH_TOPICS },
  { name: "SEE Comp & Acc", topics: SEE_COMP_ACC_TOPICS },
  { name: "SEE Account Complete", topics: SEE_ACCOUNT_COMPLETE_TOPICS },
  { name: "SEE English Complete", topics: SEE_ENGLISH_COMPLETE_TOPICS },
  { name: "SEE Nepali Complete", topics: SEE_NEPALI_COMPLETE_TOPICS },
  { name: "SEE Remaining", topics: SEE_REMAINING_TOPICS },
  { name: "SEE HPE & Population", topics: SEE_HPE_POP_TOPICS },
  { name: "NEB 11 Core", topics: NEB11_CORE_TOPICS },
  { name: "NEB 11 Business Studies", topics: NEB11_BUSINESS_TOPICS },
  { name: "NEB 11 Social Studies", topics: NEB11_SOCIAL_TOPICS },
  { name: "NEB 12 Core", topics: NEB12_CORE_TOPICS },
  { name: "NEB 12 Business Studies", topics: NEB12_BUSINESS_TOPICS },
  { name: "NEB 12 Social Studies", topics: NEB12_SOCIAL_TOPICS },
  { name: "NEB 11 Remaining", topics: NEB11_REMAINING_TOPICS },
  { name: "NEB 12 Remaining", topics: NEB12_REMAINING_TOPICS },
  { name: "NEB 11 Wave 5", topics: NEB11_WAVE5_TOPICS },
  { name: "NEB 12 Wave 5", topics: NEB12_WAVE5_TOPICS },
  { name: "NEB 11 Wave 6", topics: NEB11_WAVE6_TOPICS },
  { name: "NEB 12 Wave 6", topics: NEB12_WAVE6_TOPICS },
  { name: "Open Entrance", topics: OPEN_ENTRANCE_TOPICS },
  { name: "Open Entrance Banks", topics: OPEN_ENTRANCE_BANK_TOPICS },
  { name: "Open English", topics: OPEN_ENGLISH_TOPICS },
  { name: "Open Foundations", topics: OPEN_FOUNDATIONS_TOPICS },
  { name: "Open Programming", topics: OPEN_PROGRAMMING_TOPICS },
];

describe("digital topic enrichment (D-144)", () => {
  it("enriches every digital topic note with valid bilingual quickCheck and non-duplicating formulaCard", () => {
    let checkedTopics = 0;

    for (const bank of ALL_TOPIC_BANKS) {
      expect(bank.topics.length, `${bank.name} topic count`).toBeGreaterThan(0);

      for (const spec of bank.topics) {
        checkedTopics += 1;
        const enriched = enrichDigitalTopicLesson(spec);

        const problems = submitProblems("lesson", null, enriched, null, {
          title: `${spec.prefix} — Lesson`,
        });
        expect(problems, `${bank.name}:${spec.code} submit validation`).toEqual([]);

        const neQuickChecks = enriched.ne.filter((b) => b.type === "quickCheck");
        const enQuickChecks = enriched.en.filter((b) => b.type === "quickCheck");
        expect(neQuickChecks.length, `${spec.code} ne quickCheck`).toBeGreaterThanOrEqual(1);
        expect(enQuickChecks.length, `${spec.code} en quickCheck`).toBeGreaterThanOrEqual(1);
      }
    }

    expect(checkedTopics).toBeGreaterThan(200);
  });

  it("does not duplicate formulaCard or quickCheck on already upgraded flagship lessons", () => {
    const flagged = SEE_MATHS_TOPICS_PART1.find((t) => t.code === "math-02-t1-annual-half-yearly");
    expect(flagged).toBeDefined();
    if (!flagged) return;

    const enriched = enrichDigitalTopicLesson(flagged);
    expect(enriched.ne.filter((b) => b.type === "quickCheck")).toHaveLength(1);
    expect(enriched.en.filter((b) => b.type === "quickCheck")).toHaveLength(1);
    expect(enriched.ne.filter((b) => b.type === "formulaCard")).toHaveLength(1);
    expect(enriched.en.filter((b) => b.type === "formulaCard")).toHaveLength(1);
  });
});

import { bandOf, hasContent, submitProblems } from "@elearning/contracts";
import { describe, expect, it } from "vitest";
import {
  NEB_CLASS_11_EXTRA_NODES,
  NEB_CLASS_12_EXTRA_NODES,
} from "../src/scripts/curriculum/neb-extra-subjects.js";
import { CLASS_11_NODES, CLASS_12_NODES } from "../src/scripts/curriculum/neb-syllabus.js";
import { ENTRANCE_NODES } from "../src/scripts/curriculum/open-tracks-syllabus.js";
import { type BankQuestionSpec, toCreateItem } from "../src/scripts/curriculum/question-bank-helper.js";
import { SEE_SYLLABUS_NODES } from "../src/scripts/curriculum/see-syllabus.js";
import { WAVE24_SEE_QUESTIONS } from "../src/scripts/curriculum/wave24-see-question-bank.js";
import { WAVE25_ENTRANCE_QUESTIONS } from "../src/scripts/curriculum/wave25-entrance-question-bank.js";
import {
  WAVE26_NEB11_QUESTIONS,
  WAVE26_NEB12_QUESTIONS,
} from "../src/scripts/curriculum/wave26-neb-question-bank.js";
import { WAVE27_SEE_ELECTIVES_QUESTIONS } from "../src/scripts/curriculum/wave27-see-electives-question-bank.js";
import { WAVE28_ENTRANCE_DEEP_QUESTIONS } from "../src/scripts/curriculum/wave28-entrance-deep-bank.js";
import {
  WAVE29_NEB11_DEEP_QUESTIONS,
  WAVE29_NEB12_DEEP_QUESTIONS,
} from "../src/scripts/curriculum/wave29-neb-deep-bank.js";
import { WAVE30_SEE_CORE_DEEP_QUESTIONS } from "../src/scripts/curriculum/wave30-see-core-deep-bank.js";
import { WAVE31_ENTRANCE_MASTERY_QUESTIONS } from "../src/scripts/curriculum/wave31-entrance-mastery-bank.js";
import {
  WAVE32_ENTRANCE_CAPSTONE_QUESTIONS,
  WAVE32_NEB11_CAPSTONE_QUESTIONS,
  WAVE32_NEB12_CAPSTONE_QUESTIONS,
  WAVE32_SEE_CAPSTONE_QUESTIONS,
} from "../src/scripts/curriculum/wave32-master-capstone-bank.js";
import {
  WAVE33_NEB11_THIN_QUESTIONS,
  WAVE33_NEB12_THIN_QUESTIONS,
  WAVE33_SEE_THIN_QUESTIONS,
} from "../src/scripts/curriculum/wave33-medium-hard-core-bank.js";
import { WAVE34_ENTRANCE_HARD_QUESTIONS } from "../src/scripts/curriculum/wave34-entrance-hard-bank.js";
import {
  WAVE35_NEB11_STEM_QUESTIONS,
  WAVE35_NEB12_STEM_QUESTIONS,
} from "../src/scripts/curriculum/wave35-neb-stem-hard-bank.js";
import {
  WAVE37_NEB11_QUESTIONS,
  WAVE37_NEB12_QUESTIONS,
} from "../src/scripts/curriculum/wave37-neb-management-bio-cs-bank.js";
import {
  WAVE38_NEB11_HUM_MGMT_QUESTIONS,
  WAVE38_NEB12_HUM_MGMT_QUESTIONS,
  WAVE38_SEE_HUMANITIES_QUESTIONS,
} from "../src/scripts/curriculum/wave38-see-neb-humanities-mgmt-bank.js";
import {
  WAVE39_IOE_CEE_SET2_QUESTIONS,
  WAVE39_LOKSEWA_CMAT_SET2_QUESTIONS,
} from "../src/scripts/curriculum/wave39-entrance-set2-bank.js";
import {
  WAVE40_NEB11_BOARD_SET2_QUESTIONS,
  WAVE40_NEB12_BOARD_SET2_QUESTIONS,
  WAVE40_SEE_BOARD_SET2_QUESTIONS,
} from "../src/scripts/curriculum/wave40-see-neb-deep-100-bank.js";
import {
  WAVE41_ENTRANCE_SET3_QUESTIONS,
  WAVE41_NEB11_SET3_QUESTIONS,
  WAVE41_NEB12_SET3_QUESTIONS,
  WAVE41_SEE_SET3_QUESTIONS,
} from "../src/scripts/curriculum/wave41-milestone-1000-bank.js";
import {
  WAVE42_BACHELOR_QUESTIONS,
  WAVE42_ENGLISH_QUESTIONS,
  WAVE42_FOUNDATIONS_QUESTIONS,
  WAVE42_PRIMARY_QUESTIONS,
  WAVE42_PROGRAMMING_QUESTIONS,
  WAVE42_SEE_HPE_POP_QUESTIONS,
} from "../src/scripts/curriculum/wave42-platform-completion-bank.js";

function validateBank(
  name: string,
  specs: readonly BankQuestionSpec[],
  expectedCount: number,
  minPerBand: number,
  minPerLetter: number,
  validCodes: ReadonlySet<string>,
  seenTitles: Set<string>,
) {
  expect(specs.length).toBe(expectedCount);

  const bands = { easy: 0, medium: 0, hard: 0 };
  const correctIds = { a: 0, b: 0, c: 0, d: 0 };

  for (const spec of specs) {
    expect(validCodes.has(spec.nodeCode), `${name}: missing nodeCode ${spec.nodeCode}`).toBe(true);
    expect(seenTitles.has(spec.title), `${name}: duplicate title "${spec.title}"`).toBe(false);
    seenTitles.add(spec.title);

    const item = toCreateItem(spec);
    const problems = submitProblems(item.kind, item.questionType, item.body, item.answer, item.meta);
    expect(problems, `${spec.title}: ${problems.join(", ")}`).toEqual([]);

    expect(hasContent({ ne: item.body.ne })).toBe(true);
    expect(hasContent({ en: item.body.en })).toBe(true);
    expect(item.answer?.type).toBe("mcq");
    if (item.answer?.type === "mcq") {
      expect(hasContent({ ne: item.answer.explanation?.ne })).toBe(true);
      expect(hasContent({ en: item.answer.explanation?.en })).toBe(true);
      expect(Object.keys(item.answer.whyWrong ?? {}).length).toBeGreaterThanOrEqual(2);
    }

    bands[bandOf(spec.difficulty)]++;
    correctIds[spec.correct]++;
  }

  expect(bands.easy, `${name} easy count`).toBeGreaterThanOrEqual(minPerBand);
  expect(bands.medium, `${name} medium count`).toBeGreaterThanOrEqual(minPerBand);
  expect(bands.hard, `${name} hard count`).toBeGreaterThanOrEqual(minPerBand);

  for (const letter of ["a", "b", "c", "d"] as const) {
    expect(correctIds[letter], `${name} correct option '${letter}'`).toBeGreaterThanOrEqual(minPerLetter);
  }
}

describe("question bank quality gate (D-137, D-138, D-139, D-140, D-141, D-142, D-143, D-144)", () => {
  it("validates Wave 24 SEE through Wave 42 Platform-Completion question banks (1100 MCQs)", () => {
    const seeCodes = new Set(SEE_SYLLABUS_NODES.map((n) => n.code));
    const entranceCodes = new Set(ENTRANCE_NODES.map((n) => n.code));
    const neb11Codes = new Set([...CLASS_11_NODES, ...NEB_CLASS_11_EXTRA_NODES].map((n) => n.code));
    const neb12Codes = new Set([...CLASS_12_NODES, ...NEB_CLASS_12_EXTRA_NODES].map((n) => n.code));
    const primaryCodes = new Set([
      "pri-math-core",
      "pri-science-core",
      "pri-english-core",
      "pri-nepali-social-core",
    ]);
    const foundationsCodes = new Set([
      "fnd-math-numbers",
      "fnd-math-algebra",
      "fnd-math-geometry",
      "fnd-sci-matter",
      "fnd-sci-physics",
      "fnd-sci-biology",
      "fnd-ble-core",
    ]);
    const englishCodes = new Set([
      "eng-g-tenses-verbs",
      "eng-g-voice-speech",
      "eng-g-clauses-tags",
      "eng-w-academic-pro",
      "eng-w-speaking-vocab",
    ]);
    const programmingCodes = new Set([
      "prog-py-basics",
      "prog-py-applied",
      "prog-web-core",
      "prog-core-dev",
      "prog-office-core",
    ]);
    const bachelorCodes = new Set(["bac-cs-core", "bac-mgmt-core", "bac-career-core"]);
    const seenTitles = new Set<string>();

    validateBank("Wave 24 SEE", WAVE24_SEE_QUESTIONS, 48, 12, 8, seeCodes, seenTitles);
    validateBank("Wave 25 Entrance", WAVE25_ENTRANCE_QUESTIONS, 48, 12, 8, entranceCodes, seenTitles);
    validateBank("Wave 26 NEB 11", WAVE26_NEB11_QUESTIONS, 24, 6, 4, neb11Codes, seenTitles);
    validateBank("Wave 26 NEB 12", WAVE26_NEB12_QUESTIONS, 24, 6, 4, neb12Codes, seenTitles);
    validateBank("Wave 27 SEE Electives", WAVE27_SEE_ELECTIVES_QUESTIONS, 48, 12, 8, seeCodes, seenTitles);
    validateBank(
      "Wave 28 Entrance Deep",
      WAVE28_ENTRANCE_DEEP_QUESTIONS,
      48,
      12,
      8,
      entranceCodes,
      seenTitles,
    );
    validateBank("Wave 29 NEB 11 Deep", WAVE29_NEB11_DEEP_QUESTIONS, 24, 6, 4, neb11Codes, seenTitles);
    validateBank("Wave 29 NEB 12 Deep", WAVE29_NEB12_DEEP_QUESTIONS, 24, 6, 4, neb12Codes, seenTitles);
    validateBank("Wave 30 SEE Core Deep", WAVE30_SEE_CORE_DEEP_QUESTIONS, 48, 12, 8, seeCodes, seenTitles);
    validateBank(
      "Wave 31 Entrance Mastery",
      WAVE31_ENTRANCE_MASTERY_QUESTIONS,
      48,
      12,
      8,
      entranceCodes,
      seenTitles,
    );
    validateBank("Wave 32 SEE Capstone", WAVE32_SEE_CAPSTONE_QUESTIONS, 16, 4, 4, seeCodes, seenTitles);
    validateBank("Wave 32 NEB 11 Capstone", WAVE32_NEB11_CAPSTONE_QUESTIONS, 8, 2, 2, neb11Codes, seenTitles);
    validateBank("Wave 32 NEB 12 Capstone", WAVE32_NEB12_CAPSTONE_QUESTIONS, 8, 2, 2, neb12Codes, seenTitles);
    validateBank(
      "Wave 32 Entrance Capstone",
      WAVE32_ENTRANCE_CAPSTONE_QUESTIONS,
      16,
      4,
      4,
      entranceCodes,
      seenTitles,
    );
    validateBank("Wave 33 SEE Core Thin", WAVE33_SEE_THIN_QUESTIONS, 16, 3, 4, seeCodes, seenTitles);
    validateBank("Wave 33 NEB 11 Thin", WAVE33_NEB11_THIN_QUESTIONS, 16, 2, 4, neb11Codes, seenTitles);
    validateBank("Wave 33 NEB 12 Thin", WAVE33_NEB12_THIN_QUESTIONS, 16, 2, 4, neb12Codes, seenTitles);
    validateBank(
      "Wave 34 Entrance Hard",
      WAVE34_ENTRANCE_HARD_QUESTIONS,
      48,
      8,
      12,
      entranceCodes,
      seenTitles,
    );
    validateBank("Wave 35 NEB 11 STEM", WAVE35_NEB11_STEM_QUESTIONS, 24, 4, 6, neb11Codes, seenTitles);
    validateBank("Wave 35 NEB 12 STEM", WAVE35_NEB12_STEM_QUESTIONS, 24, 4, 6, neb12Codes, seenTitles);
    validateBank("Wave 37 NEB 11 Bio/CS/Acc/Eco", WAVE37_NEB11_QUESTIONS, 32, 4, 8, neb11Codes, seenTitles);
    validateBank("Wave 37 NEB 12 Bio/CS/Acc/Eco", WAVE37_NEB12_QUESTIONS, 32, 4, 8, neb12Codes, seenTitles);
    validateBank(
      "Wave 38 SEE Humanities/Mgmt",
      WAVE38_SEE_HUMANITIES_QUESTIONS,
      32,
      4,
      8,
      seeCodes,
      seenTitles,
    );
    validateBank(
      "Wave 38 NEB 11 Hum/Mgmt",
      WAVE38_NEB11_HUM_MGMT_QUESTIONS,
      24,
      4,
      6,
      neb11Codes,
      seenTitles,
    );
    validateBank(
      "Wave 38 NEB 12 Hum/Mgmt",
      WAVE38_NEB12_HUM_MGMT_QUESTIONS,
      24,
      4,
      6,
      neb12Codes,
      seenTitles,
    );
    validateBank(
      "Wave 39 IOE/CEE Set 2",
      WAVE39_IOE_CEE_SET2_QUESTIONS,
      48,
      8,
      12,
      entranceCodes,
      seenTitles,
    );
    validateBank(
      "Wave 39 Loksewa/CMAT Set 2",
      WAVE39_LOKSEWA_CMAT_SET2_QUESTIONS,
      32,
      6,
      8,
      entranceCodes,
      seenTitles,
    );
    validateBank(
      "Wave 40 SEE STEM/Electives Set 2",
      WAVE40_SEE_BOARD_SET2_QUESTIONS,
      40,
      8,
      10,
      seeCodes,
      seenTitles,
    );
    validateBank(
      "Wave 40 NEB 11 Board Set 2",
      WAVE40_NEB11_BOARD_SET2_QUESTIONS,
      32,
      6,
      8,
      neb11Codes,
      seenTitles,
    );
    validateBank(
      "Wave 40 NEB 12 Board Set 2",
      WAVE40_NEB12_BOARD_SET2_QUESTIONS,
      28,
      6,
      7,
      neb12Codes,
      seenTitles,
    );
    validateBank("Wave 41 SEE Set 3", WAVE41_SEE_SET3_QUESTIONS, 24, 4, 6, seeCodes, seenTitles);
    validateBank("Wave 41 NEB 11 Set 3", WAVE41_NEB11_SET3_QUESTIONS, 24, 4, 6, neb11Codes, seenTitles);
    validateBank("Wave 41 NEB 12 Set 3", WAVE41_NEB12_SET3_QUESTIONS, 24, 4, 6, neb12Codes, seenTitles);
    validateBank(
      "Wave 41 Entrance Set 3",
      WAVE41_ENTRANCE_SET3_QUESTIONS,
      28,
      6,
      7,
      entranceCodes,
      seenTitles,
    );
    validateBank(
      "Wave 42 SEE HPE & Population",
      WAVE42_SEE_HPE_POP_QUESTIONS,
      20,
      4,
      5,
      seeCodes,
      seenTitles,
    );
    validateBank("Wave 42 Primary Basic", WAVE42_PRIMARY_QUESTIONS, 16, 4, 4, primaryCodes, seenTitles);
    validateBank("Wave 42 Foundations", WAVE42_FOUNDATIONS_QUESTIONS, 16, 4, 4, foundationsCodes, seenTitles);
    validateBank("Wave 42 English", WAVE42_ENGLISH_QUESTIONS, 16, 4, 4, englishCodes, seenTitles);
    validateBank("Wave 42 Programming", WAVE42_PROGRAMMING_QUESTIONS, 16, 4, 4, programmingCodes, seenTitles);
    validateBank("Wave 42 Bachelor", WAVE42_BACHELOR_QUESTIONS, 16, 4, 4, bachelorCodes, seenTitles);
    expect(seenTitles.size).toBe(1100);
  });
});

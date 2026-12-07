import type { ReplaceSpecGrid } from "@elearning/contracts";
import type { AcademicsService } from "../../modules/academics/service.js";
import type { AssessmentService } from "../../modules/assessment/service.js";
import { BACHELOR_CAREER_TOPICS } from "./bachelor-career-topics.js";
import type { DigitalTopicSpec, SeedStats, StaffPool } from "./helpers.js";
import { NEB11_WAVE5_TOPICS, NEB12_WAVE5_TOPICS } from "./neb-deep-wave5.js";
import { NEB11_WAVE6_TOPICS, NEB12_WAVE6_TOPICS } from "./neb-wave6-complete.js";
import { NEB11_CORE_TOPICS } from "./neb11-core-topics.js";
import { NEB11_REMAINING_TOPICS } from "./neb11-remaining-topics.js";
import { NEB12_CORE_TOPICS } from "./neb12-core-topics.js";
import { NEB12_REMAINING_TOPICS } from "./neb12-remaining-topics.js";
import { OPEN_ENGLISH_TOPICS } from "./open-english-topics.js";
import { OPEN_ENTRANCE_TOPICS } from "./open-entrance-topics.js";
import { OPEN_FOUNDATIONS_TOPICS } from "./open-foundations-topics.js";
import { OPEN_PROGRAMMING_TOPICS } from "./open-programming-topics.js";
import type { OpenLearningSyllabi } from "./open-tracks-syllabus.js";
import { WAVE7_BLE_TOPICS, WAVE7_ENTRANCE_LIFE_TOPICS, WAVE7_OFFICE_TOPICS } from "./open-wave7-expansion.js";
import { WAVE8_DEV_TOPICS, WAVE8_ENGLISH_TOPICS, WAVE8_LOKSEWA_IQ_TOPICS } from "./open-wave8-expansion.js";
import { WAVE9_CTEVT_CITIZEN_TOPICS, WAVE9_FOUNDATIONS_TOPICS } from "./open-wave9-expansion.js";
import { PRIMARY_BASIC_TOPICS } from "./primary-basic-topics.js";
import { SEE_ACCOUNT_COMPLETE_TOPICS } from "./see-account-complete.js";
import { SEE_ENGLISH_COMPLETE_TOPICS } from "./see-english-complete.js";
import { SEE_NEPALI_COMPLETE_TOPICS } from "./see-nepali-complete.js";
import { SEE_OPTMATH_TOPICS } from "./see-optmath-topics.js";
import { SEE_REMAINING_TOPICS } from "./see-remaining-topics.js";
import { SEE_SCIENCE_TOPICS_BIO } from "./see-science-topics-bio.js";
import { SEE_SCIENCE_TOPICS_CHEM } from "./see-science-topics-chem.js";
import { SEE_SCIENCE_TOPICS_PHYS } from "./see-science-topics-phys.js";
import type { SeeSyllabusResult } from "./see-syllabus.js";
import {
  BACHELOR_CAREER_WAVE10_TOPICS,
  NEB11_WAVE10_TOPICS,
  NEB12_WAVE10_TOPICS,
} from "./wave10-milestone.js";
import { NEB11_WAVE11_TOPICS, NEB12_WAVE11_TOPICS, OPEN_SKILLS_WAVE11_TOPICS } from "./wave11-nepal-depth.js";
import { NEB11_WAVE12_TOPICS, NEB12_WAVE12_TOPICS, PRIMARY_WAVE12_TOPICS } from "./wave12-core-depth.js";
import {
  BACHELOR_WAVE13_TOPICS,
  NEB11_WAVE13_TOPICS,
  NEB12_WAVE13_TOPICS,
  PROG_WAVE13_TOPICS,
  SEE_ECON_WAVE13_TOPICS,
} from "./wave13-depth-and-mocks.js";
import {
  NEB11_WAVE14_TOPICS,
  NEB12_WAVE14_TOPICS,
  OPEN_ENTRANCE_WAVE14_TOPICS,
  PRIMARY_WAVE14_TOPICS,
  PROG_WAVE14_TOPICS,
} from "./wave14-complete-coverage.js";
import {
  FOUNDATIONS_WAVE15_TOPICS,
  NEB11_WAVE15_TOPICS,
  NEB12_WAVE15_TOPICS,
  OPEN_ENGLISH_WAVE15_TOPICS,
} from "./wave15-stem-and-writing.js";
import { OPEN_IQ_WAVE16_TOPICS, SEE_WAVE16_TOPICS } from "./wave16-see-iq-csit.js";
import {
  BACHELOR_CAREER_WAVE17_TOPICS,
  NEB11_WAVE17_TOPICS,
  NEB12_WAVE17_TOPICS,
  PRIMARY_WAVE17_TOPICS,
  PROG_WAVE17_TOPICS,
} from "./wave17-milestone-500.js";
import {
  BACHELOR_WAVE18_TOPICS,
  NEB11_WAVE18_TOPICS,
  NEB12_WAVE18_TOPICS,
} from "./wave18-management-languages.js";
import {
  NEB11_WAVE19_TOPICS,
  NEB12_WAVE19_TOPICS,
  PRIMARY_WAVE19_TOPICS,
  PROG_WAVE19_TOPICS,
} from "./wave19-languages-web-mocks.js";
import {
  ENGLISH_WAVE20_TOPICS,
  ENTRANCE_WAVE20_TOPICS,
  NEB11_WAVE20_TOPICS,
  NEB12_WAVE20_TOPICS,
  PROG_WAVE20_TOPICS,
} from "./wave20-milestone-550.js";
import { NEB11_WAVE21_TOPICS, NEB12_WAVE21_TOPICS, SEE_WAVE21_TOPICS } from "./wave21-stem-depth-50mocks.js";
import { NEB12_WAVE22_TOPICS, SEE_WAVE22_TOPICS } from "./wave22-board-depth-55mocks.js";
import { ENTRANCE_WAVE23_TOPICS, NEB12_WAVE23_TOPICS, SEE_WAVE23_TOPICS } from "./wave23-launch-600.js";

interface OpenSectionSpec {
  section: string;
  topics: readonly DigitalTopicSpec[];
}

interface OpenMockDef {
  titleNe: string;
  titleEn: string;
  subjectCode: string;
  durationMin: number;
  sections: readonly OpenSectionSpec[];
}

const marksOf = (t: DigitalTopicSpec): number =>
  t.practice.marks ?? (t.practice.questionType === "mcq" ? 1 : 2);

function buildSpecRows(subjectNodeId: string, topics: readonly DigitalTopicSpec[]): ReplaceSpecGrid["rows"] {
  const buckets = new Map<string, { itemType: "mcq" | "numeric"; marksEach: number; itemCount: number }>();
  for (const t of topics) {
    const itemType = t.practice.questionType;
    const marksEach = marksOf(t);
    const key = `${itemType}:${marksEach}`;
    const existing = buckets.get(key);
    if (existing) {
      existing.itemCount += 1;
    } else {
      buckets.set(key, { itemType, marksEach, itemCount: 1 });
    }
  }
  return Array.from(buckets.values()).map((b) => ({
    subjectNodeId,
    areaNodeId: null,
    itemType: b.itemType,
    itemCount: b.itemCount,
    marksEach: b.marksEach,
  }));
}

async function seedProgramMockExam(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  programId: string,
  nodes: Map<string, string>,
  examName: string,
  defs: readonly OpenMockDef[],
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  let exam = (await academics.listExams(programId)).find((e) => e.name === examName);
  exam ??= await academics.createExam(people.admin.id, programId, {
    body: "Neponix Open Assessment",
    name: examName,
    validFrom: "2026-01-01",
    validTo: null,
  });

  const specRows: ReplaceSpecGrid["rows"] = [];
  const prepared: {
    def: OpenMockDef;
    subjectNodeId: string;
    flatItems: { itemId: string; section: string; position: number }[];
  }[] = [];

  for (const def of defs) {
    const subjectNodeId = nodes.get(def.subjectCode);
    if (!subjectNodeId) {
      throw new Error(`Missing open mock subject node "${def.subjectCode}" for "${def.titleEn}"`);
    }
    const uniqueTopics: DigitalTopicSpec[] = [];
    const seenIds = new Set<string>();
    const flatItems: { itemId: string; section: string; position: number }[] = [];
    let pos = 0;

    for (const sec of def.sections) {
      for (const topic of sec.topics) {
        const title = `${topic.prefix} — Practice`;
        const itemId = existingTitles.get(title);
        if (!itemId) {
          throw new Error(`Missing open mock practice item "${title}"`);
        }
        if (seenIds.has(itemId)) continue;
        seenIds.add(itemId);
        uniqueTopics.push(topic);
        flatItems.push({ itemId, section: sec.section, position: pos++ });
      }
    }

    specRows.push(...buildSpecRows(subjectNodeId, uniqueTopics));
    prepared.push({ def, subjectNodeId, flatItems });
  }

  await academics.replaceSpecGrid(people.admin.id, exam.id, { rows: specRows });

  const existingMocks = await assessment.listMocks(exam.id);
  for (const { def, subjectNodeId, flatItems } of prepared) {
    const already = existingMocks.find((m) => m.titleEn === def.titleEn && m.state === "published");
    if (already) {
      stats.mocksSkipped += 1;
      continue;
    }
    const draft = await assessment.createMock(people.admin, {
      examId: exam.id,
      subjectNodeId,
      titleNe: def.titleNe,
      titleEn: def.titleEn,
      durationMin: def.durationMin,
    });
    await assessment.replaceItems(people.admin, draft.id, { items: flatItems });
    await assessment.publishMock(people.admin, draft.id);
    stats.mocksCreated += 1;
  }
}

/** Publishes 5 timed interactive mock exams across Loksewa/IQ, Entrance/CTEVT, BLE, English & Coding. */
export async function seedOpenMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  syllabi: OpenLearningSyllabi,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const allEntrance = [
    ...OPEN_ENTRANCE_TOPICS,
    ...WAVE7_ENTRANCE_LIFE_TOPICS,
    ...WAVE8_LOKSEWA_IQ_TOPICS,
    ...WAVE9_CTEVT_CITIZEN_TOPICS,
  ];
  const lokGkTopics = allEntrance.filter((t) => t.parentCode === "ent-lok-core");
  const iqTopics = allEntrance.filter((t) => t.parentCode === "ent-iq-core");
  const ioeCeeCtevtTopics = allEntrance.filter((t) => t.parentCode === "ent-ioe-cee-core");

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    syllabi.entrance.programId,
    syllabi.entrance.nodes,
    "Nepal Entrance, Loksewa & CTEVT Mock Series",
    [
      {
        titleNe: "लोकसेवा प्रथम पत्र (सामान्य ज्ञान, संविधान, बैंकिङ र IQ) — नमुना सेट १",
        titleEn: "Loksewa First Paper (GK, Constitution, Banking & IQ) — Mock 1",
        subjectCode: "ent-loksewa",
        durationMin: 30,
        sections: [
          { section: "Group A (GK, Constitution & Banking)", topics: lokGkTopics },
          { section: "Group B (Mental Agility & IQ)", topics: iqTopics },
        ],
      },
      {
        titleNe: "IOE / CEE / CMAT / CTEVT प्रवेश परीक्षा गति अभ्यास — नमुना सेट १",
        titleEn: "IOE / CEE / CMAT / CTEVT Entrance Speed Mock 1",
        subjectCode: "ent-ioe-cee",
        durationMin: 25,
        sections: [{ section: "Entrance Core Speed Drill", topics: ioeCeeCtevtTopics }],
      },
    ],
    stats,
    existingTitles,
  );

  const allFoundations = [...OPEN_FOUNDATIONS_TOPICS, ...WAVE7_BLE_TOPICS, ...WAVE9_FOUNDATIONS_TOPICS];
  const fndMathBleTopics = allFoundations.filter(
    (t) => t.parentCode === "fnd-ble-core" || t.parentCode.startsWith("fnd-math-"),
  );
  const fndSciTopics = allFoundations.filter((t) => t.parentCode.startsWith("fnd-sci-"));

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    syllabi.foundations.programId,
    syllabi.foundations.nodes,
    "BLE Class 8 & School Foundations Practice Series",
    [
      {
        titleNe: "BLE कक्षा ८ र आधारभूत गणित/विज्ञान — नमुना अभ्यास सेट १",
        titleEn: "BLE Class 8 & Foundations Mastery — Practice Mock 1",
        subjectCode: "fnd-ble",
        durationMin: 30,
        sections: [
          { section: "Group A (BLE & Mathematics)", topics: fndMathBleTopics },
          { section: "Group B (Science Foundations)", topics: fndSciTopics },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const allEnglish = [...OPEN_ENGLISH_TOPICS, ...WAVE8_ENGLISH_TOPICS];
  const engGrammarTopics = allEnglish.filter((t) => t.parentCode.startsWith("eng-g-"));
  const engWritingTopics = allEnglish.filter((t) => t.parentCode.startsWith("eng-w-"));

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    syllabi.english.programId,
    syllabi.english.nodes,
    "English Grammar & Communication Test Series",
    [
      {
        titleNe: "अङ्ग्रेजी व्याकरण, लेखन र संवाद दक्षता — नमुना अभ्यास सेट १",
        titleEn: "English Grammar & Communication Mastery — Practice Mock 1",
        subjectCode: "eng-grammar",
        durationMin: 25,
        sections: [
          { section: "Group A (Grammar Mechanics)", topics: engGrammarTopics },
          { section: "Group B (Writing & Spoken Fluency)", topics: engWritingTopics },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const allCoding = [...OPEN_PROGRAMMING_TOPICS, ...WAVE7_OFFICE_TOPICS, ...WAVE8_DEV_TOPICS];
  const pyWebTopics = allCoding.filter(
    (t) => t.parentCode.startsWith("prog-py-") || t.parentCode === "prog-web-core",
  );
  const coreCyberTopics = allCoding.filter(
    (t) => t.parentCode === "prog-core-dev" || t.parentCode === "prog-office-core",
  );

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    syllabi.programming.programId,
    syllabi.programming.nodes,
    "Programming, Web Dev & Cyber Safety Assessment",
    [
      {
        titleNe: "Python, वेब डेभलपमेन्ट र साइबर सुरक्षा — नमुना अभ्यास सेट १",
        titleEn: "Python, Web Dev & Digital Safety — Practice Mock 1",
        subjectCode: "prog-python",
        durationMin: 25,
        sections: [
          { section: "Group A (Python & Web Engineering)", topics: pyWebTopics },
          { section: "Group B (CS Core, Git & Cyber Safety)", topics: coreCyberTopics },
        ],
      },
    ],
    stats,
    existingTitles,
  );
}

/** Publishes 3 final timed mocks covering Primary (1–5), Bachelor/Career, and SEE Commerce/Languages. */
export async function seedWave10ExtraMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  primaryTrack: SeeSyllabusResult,
  bachelorTrack: SeeSyllabusResult,
  seeSyllabus: SeeSyllabusResult,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedProgramMockExam(
    academics,
    assessment,
    people,
    primaryTrack.programId,
    primaryTrack.nodes,
    "Primary & Basic School Assessment Series",
    [
      {
        titleNe: "आधारभूत तह (कक्षा १–५) रमाइलो अभ्यास — नमुना सेट १",
        titleEn: "Primary & Basic School (Grades 1–5) Quiz — Mock 1",
        subjectCode: "pri-math",
        durationMin: 20,
        sections: [
          {
            section: "Group A (Maths & Science)",
            topics: PRIMARY_BASIC_TOPICS.filter(
              (t) => t.parentCode === "pri-math-core" || t.parentCode === "pri-science-core",
            ),
          },
          {
            section: "Group B (English & Nepali Surroundings)",
            topics: PRIMARY_BASIC_TOPICS.filter(
              (t) => t.parentCode === "pri-english-core" || t.parentCode === "pri-nepali-social-core",
            ),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const allBachelor = [...BACHELOR_CAREER_TOPICS, ...BACHELOR_CAREER_WAVE10_TOPICS];
  await seedProgramMockExam(
    academics,
    assessment,
    people,
    bachelorTrack.programId,
    bachelorTrack.nodes,
    "Bachelor CSIT, BBS & Career Readiness Series",
    [
      {
        titleNe: "स्नातक CSIT/BBS र करिअर तत्परता — नमुना सेट १",
        titleEn: "Bachelor CSIT, BBS & Career Readiness — Mock 1",
        subjectCode: "bac-cs",
        durationMin: 25,
        sections: [
          {
            section: "Group A (Computer Science, Cloud & System Design)",
            topics: allBachelor.filter((t) => t.parentCode === "bac-cs-core"),
          },
          {
            section: "Group B (Finance, Business & Career Skills)",
            topics: allBachelor.filter(
              (t) => t.parentCode === "bac-mgmt-core" || t.parentCode === "bac-career-core",
            ),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    seeSyllabus.programId,
    seeSyllabus.nodes,
    "SEE Commerce & Languages Practice Series",
    [
      {
        titleNe: "एसईई लेखाशास्त्र, अंग्रेजी र नेपाली व्याकरण — नमुना अभ्यास सेट १",
        titleEn: "SEE Accountancy, English & Nepali Mastery — Practice Mock 1",
        subjectCode: "optional-account",
        durationMin: 25,
        sections: [
          { section: "Group A (Office & Accountancy)", topics: SEE_ACCOUNT_COMPLETE_TOPICS },
          { section: "Group B (Compulsory English)", topics: SEE_ENGLISH_COMPLETE_TOPICS.slice(0, 6) },
          { section: "Group C (Compulsory Nepali)", topics: SEE_NEPALI_COMPLETE_TOPICS.slice(0, 6) },
        ],
      },
    ],
    stats,
    existingTitles,
  );
}

/** Publishes 4 NEB Class 11 & 12 Biology and Accounting/Economics timed mock exams. */
export async function seedNebWave11ExtraMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  class11: SeeSyllabusResult,
  class12: SeeSyllabusResult,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const allNeb11 = [
    ...NEB11_CORE_TOPICS,
    ...NEB11_REMAINING_TOPICS,
    ...NEB11_WAVE5_TOPICS,
    ...NEB11_WAVE6_TOPICS,
    ...NEB11_WAVE10_TOPICS,
    ...NEB11_WAVE11_TOPICS,
  ];
  const allNeb12 = [
    ...NEB12_CORE_TOPICS,
    ...NEB12_REMAINING_TOPICS,
    ...NEB12_WAVE5_TOPICS,
    ...NEB12_WAVE6_TOPICS,
    ...NEB12_WAVE10_TOPICS,
    ...NEB12_WAVE11_TOPICS,
  ];

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class11.programId,
    class11.nodes,
    "NEB Class 11 Biology & Management Practice Series",
    [
      {
        titleNe: "NEB कक्षा ११ जीवविज्ञान (वनस्पति र प्राणीशास्त्र) — अभ्यास सेट १",
        titleEn: "NEB Class 11 Biology — Practice Mock 1",
        subjectCode: "c11-biology",
        durationMin: 20,
        sections: [
          { section: "Group A (Botany)", topics: allNeb11.filter((t) => t.parentCode === "c11-bio-botany") },
          {
            section: "Group B (Zoology)",
            topics: allNeb11.filter((t) => t.parentCode === "c11-bio-zoology"),
          },
        ],
      },
      {
        titleNe: "NEB कक्षा ११ लेखाशास्त्र र अर्थशास्त्र — अभ्यास सेट १",
        titleEn: "NEB Class 11 Accounting & Economics — Practice Mock 1",
        subjectCode: "c11-account",
        durationMin: 20,
        sections: [
          {
            section: "Group A (Accountancy)",
            topics: allNeb11.filter((t) => t.parentCode.startsWith("c11-acc-")),
          },
          {
            section: "Group B (Economics)",
            topics: allNeb11.filter((t) => t.parentCode.startsWith("c11-eco-")),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class12.programId,
    class12.nodes,
    "NEB Class 12 Biology & Management Practice Series",
    [
      {
        titleNe: "NEB कक्षा १२ जीवविज्ञान (वनस्पति र प्राणीशास्त्र) — बोर्ड अभ्यास सेट १",
        titleEn: "NEB Class 12 Biology — Board Practice Mock 1",
        subjectCode: "c12-biology",
        durationMin: 20,
        sections: [
          { section: "Group A (Botany)", topics: allNeb12.filter((t) => t.parentCode === "c12-bio-botany") },
          {
            section: "Group B (Zoology)",
            topics: allNeb12.filter((t) => t.parentCode === "c12-bio-zoology"),
          },
        ],
      },
      {
        titleNe: "NEB कक्षा १२ लेखाशास्त्र र अर्थशास्त्र — बोर्ड अभ्यास सेट १",
        titleEn: "NEB Class 12 Accounting & Economics — Board Practice Mock 1",
        subjectCode: "c12-account",
        durationMin: 20,
        sections: [
          {
            section: "Group A (Accountancy)",
            topics: allNeb12.filter((t) => t.parentCode.startsWith("c12-acc-")),
          },
          {
            section: "Group B (Economics)",
            topics: allNeb12.filter((t) => t.parentCode.startsWith("c12-eco-")),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );
}

/** Publishes 2 NEB Class 11 & 12 Compulsory English & Nepali timed language mocks. */
export async function seedNebWave12LanguageMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  class11: SeeSyllabusResult,
  class12: SeeSyllabusResult,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const neb11LangTopics = [...NEB11_REMAINING_TOPICS, ...NEB11_WAVE6_TOPICS, ...NEB11_WAVE12_TOPICS];
  const neb12LangTopics = [...NEB12_REMAINING_TOPICS, ...NEB12_WAVE6_TOPICS, ...NEB12_WAVE12_TOPICS];

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class11.programId,
    class11.nodes,
    "NEB Class 11 Compulsory Languages Practice Series",
    [
      {
        titleNe: "NEB कक्षा ११ अनिवार्य अंग्रेजी र नेपाली — अभ्यास सेट १",
        titleEn: "NEB Class 11 Compulsory English & Nepali — Practice Mock 1",
        subjectCode: "c11-english",
        durationMin: 20,
        sections: [
          {
            section: "Group A (Compulsory English)",
            topics: neb11LangTopics.filter((t) => t.parentCode === "c11-eng-lang-lit"),
          },
          {
            section: "Group B (Compulsory Nepali)",
            topics: neb11LangTopics.filter((t) => t.parentCode === "c11-nep-sahitya"),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class12.programId,
    class12.nodes,
    "NEB Class 12 Compulsory Languages Practice Series",
    [
      {
        titleNe: "NEB कक्षा १२ अनिवार्य अंग्रेजी र नेपाली — बोर्ड अभ्यास सेट १",
        titleEn: "NEB Class 12 Compulsory English & Nepali — Board Practice Mock 1",
        subjectCode: "c12-english",
        durationMin: 20,
        sections: [
          {
            section: "Group A (Compulsory English)",
            topics: neb12LangTopics.filter((t) => t.parentCode === "c12-eng-board"),
          },
          {
            section: "Group B (Compulsory Nepali)",
            topics: neb12LangTopics.filter((t) => t.parentCode === "c12-nep-board"),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );
}

/** Publishes 2 timed mocks for SEE Optional Economics & Social Studies and NEB Class 11 Computer Science. */
export async function seedWave13ExtraMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  seeSyllabus: SeeSyllabusResult,
  class11: SeeSyllabusResult,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const seeEconTopics = [
    ...SEE_REMAINING_TOPICS.filter((t) => t.parentCode.startsWith("econ-")),
    ...SEE_ECON_WAVE13_TOPICS,
  ];
  const seeSocTopics = SEE_REMAINING_TOPICS.filter((t) => t.parentCode.startsWith("soc-"));

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    seeSyllabus.programId,
    seeSyllabus.nodes,
    "SEE Optional Economics & Social Studies Practice Series",
    [
      {
        titleNe: "एसईई ऐच्छिक अर्थशास्त्र र सामाजिक अध्ययन — नमुना अभ्यास सेट १",
        titleEn: "SEE Optional Economics & Social Studies — Practice Mock 1",
        subjectCode: "optional-economics",
        durationMin: 25,
        sections: [
          { section: "Group A (Optional Economics)", topics: seeEconTopics },
          { section: "Group B (Social Studies)", topics: seeSocTopics },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const neb11CsTopics = [
    ...NEB11_CORE_TOPICS,
    ...NEB11_REMAINING_TOPICS,
    ...NEB11_WAVE5_TOPICS,
    ...NEB11_WAVE6_TOPICS,
    ...NEB11_WAVE13_TOPICS,
  ];

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class11.programId,
    class11.nodes,
    "NEB Class 11 Computer Science Practice Series",
    [
      {
        titleNe: "NEB कक्षा ११ कम्प्युटर विज्ञान (प्रणाली र C प्रोग्रामिङ) — अभ्यास सेट १",
        titleEn: "NEB Class 11 Computer Science — Practice Mock 1",
        subjectCode: "c11-computer",
        durationMin: 20,
        sections: [
          {
            section: "Group A (Computer Systems & Logic)",
            topics: neb11CsTopics.filter((t) => t.parentCode === "c11-comp-system-logic"),
          },
          {
            section: "Group B (C Programming & Web Tech)",
            topics: neb11CsTopics.filter((t) => t.parentCode === "c11-comp-c-web"),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );
}

/** Publishes 2 timed mocks for NEB Class 11 Chemistry and Nepal Smart Citizen & Life Skills. */
export async function seedWave14ExtraMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  class11: SeeSyllabusResult,
  openSyllabi: OpenLearningSyllabi,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const neb11ChemTopics = [
    ...NEB11_CORE_TOPICS,
    ...NEB11_REMAINING_TOPICS,
    ...NEB11_WAVE5_TOPICS,
    ...NEB11_WAVE10_TOPICS,
    ...NEB11_WAVE14_TOPICS,
  ];
  const chemPartACodes = new Set([
    "c11-che-stoichiometry",
    "c11-che-atomic-bonding",
    "c11-che-periodic-redox",
  ]);
  const chemPartBCodes = new Set(["c11-che-inorganic", "c11-che-organic"]);

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class11.programId,
    class11.nodes,
    "NEB Class 11 Chemistry Practice Series",
    [
      {
        titleNe: "NEB कक्षा ११ रसायनशास्त्र — अभ्यास सेट १",
        titleEn: "NEB Class 11 Chemistry — Practice Mock 1",
        subjectCode: "c11-chemistry",
        durationMin: 20,
        sections: [
          {
            section: "Group A (Physical & Atomic Chemistry)",
            topics: neb11ChemTopics.filter((t) => chemPartACodes.has(t.parentCode)),
          },
          {
            section: "Group B (Inorganic & Organic Chemistry)",
            topics: neb11ChemTopics.filter((t) => chemPartBCodes.has(t.parentCode)),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const lifeCitizenTopics = [
    ...OPEN_ENTRANCE_TOPICS,
    ...WAVE7_ENTRANCE_LIFE_TOPICS,
    ...WAVE9_CTEVT_CITIZEN_TOPICS,
    ...OPEN_SKILLS_WAVE11_TOPICS,
    ...OPEN_ENTRANCE_WAVE14_TOPICS,
  ].filter((t) => t.parentCode === "ent-life-core");

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    openSyllabi.entrance.programId,
    openSyllabi.entrance.nodes,
    "Nepal Smart Citizen & Practical Life Skills Series",
    [
      {
        titleNe: "नेपाल नागरिक सीप, ड्राइभिङ लिखित र वित्तीय सुरक्षा — नमुना सेट १",
        titleEn: "Nepal Driving Likhit, Finance & Smart Citizen Quiz — Mock 1",
        subjectCode: "ent-life",
        durationMin: 20,
        sections: [{ section: "Smart Citizen, Finance & Safety", topics: lifeCitizenTopics }],
      },
    ],
    stats,
    existingTitles,
  );
}

/** Publishes 2 combined NEB Class 11 & 12 STEM revision mocks (28 -> 30 total mocks). */
export async function seedWave15ExtraMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  class11: SeeSyllabusResult,
  class12: SeeSyllabusResult,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const neb11StemTopics = [...NEB11_WAVE5_TOPICS, ...NEB11_WAVE10_TOPICS, ...NEB11_WAVE15_TOPICS];
  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class11.programId,
    class11.nodes,
    "NEB Class 11 Combined STEM Mock Series",
    [
      {
        titleNe: "NEB कक्षा ११ भौतिकशास्त्र र गणित संयुक्त — अभ्यास सेट २",
        titleEn: "NEB Class 11 Physics & Maths Combined — Practice Mock 2",
        subjectCode: "c11-physics",
        durationMin: 25,
        sections: [
          {
            section: "Group A (Physics Mechanics & Waves)",
            topics: neb11StemTopics.filter((t) => t.parentCode.startsWith("c11-phy-")),
          },
          {
            section: "Group B (Mathematics Algebra, Trig & Calculus)",
            topics: neb11StemTopics.filter((t) => t.parentCode.startsWith("c11-mat-")),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const neb12PhyTopics = [...NEB12_WAVE10_TOPICS, ...NEB12_WAVE14_TOPICS].filter((t) =>
    t.parentCode.startsWith("c12-phy-"),
  );
  const neb12CheTopics = [...NEB12_WAVE10_TOPICS, ...NEB12_WAVE13_TOPICS, ...NEB12_WAVE15_TOPICS].filter(
    (t) => t.parentCode.startsWith("c12-che-"),
  );
  const neb12MatTopics = [...NEB12_WAVE10_TOPICS, ...NEB12_WAVE14_TOPICS, ...NEB12_WAVE15_TOPICS].filter(
    (t) => t.parentCode.startsWith("c12-mat-"),
  );

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class12.programId,
    class12.nodes,
    "NEB Class 12 Combined STEM Mock Series",
    [
      {
        titleNe: "NEB कक्षा १२ भौतिकशास्त्र, रसायन र गणित — बोर्ड पुनरावलोकन सेट २",
        titleEn: "NEB Class 12 Physics, Chemistry & Maths — Board Revision Mock 2",
        subjectCode: "c12-physics",
        durationMin: 30,
        sections: [
          { section: "Group A (Physics)", topics: neb12PhyTopics },
          { section: "Group B (Chemistry)", topics: neb12CheTopics },
          { section: "Group C (Mathematics)", topics: neb12MatTopics },
        ],
      },
    ],
    stats,
    existingTitles,
  );
}

/** Publishes 2 timed mocks for SEE Humanities/Econ/Computer and Loksewa IQ/Aptitude (30 -> 32). */
export async function seedWave16ExtraMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  seeSyllabus: SeeSyllabusResult,
  openSyllabi: OpenLearningSyllabi,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const seeSocGroup = [
    ...SEE_REMAINING_TOPICS.filter((t) => t.parentCode.startsWith("soc-")).slice(0, 4),
    ...SEE_WAVE16_TOPICS.filter((t) => t.parentCode.startsWith("soc-")),
  ];
  const seeEconCompGroup = SEE_WAVE16_TOPICS.filter(
    (t) => t.parentCode.startsWith("econ-") || t.parentCode.startsWith("comp-"),
  );

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    seeSyllabus.programId,
    seeSyllabus.nodes,
    "SEE Combined Humanities, Economics & Computer Mock Series",
    [
      {
        titleNe: "एसईई सामाजिक, अर्थशास्त्र र कम्प्युटर — बोर्ड पुनरावलोकन सेट २",
        titleEn: "SEE Social Studies, Economics & Computer — Board Revision Mock 2",
        subjectCode: "social-studies",
        durationMin: 25,
        sections: [
          { section: "Group A (Social Studies & History)", topics: seeSocGroup },
          { section: "Group B (Economics & Computer Science)", topics: seeEconCompGroup },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const verbalAnalyticalIq = [...OPEN_ENTRANCE_TOPICS, ...WAVE8_LOKSEWA_IQ_TOPICS].filter(
    (t) => t.parentCode === "ent-iq-core",
  );

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    openSyllabi.entrance.programId,
    openSyllabi.entrance.nodes,
    "Loksewa IQ & Aptitude Speed Series",
    [
      {
        titleNe: "लोकसेवा IQ र संख्यात्मक अभिरुचि (Non-Verbal र गणितीय) — गति सेट २",
        titleEn: "Loksewa IQ & Quantitative Aptitude — Speed Mock 2",
        subjectCode: "ent-iq",
        durationMin: 20,
        sections: [
          { section: "Group A (Verbal & Analytical IQ)", topics: verbalAnalyticalIq },
          { section: "Group B (Non-Verbal & Quantitative Aptitude)", topics: OPEN_IQ_WAVE16_TOPICS },
        ],
      },
    ],
    stats,
    existingTitles,
  );
}

/** Publishes 2 timed mocks for Primary Mastery Quiz 2 & Software Engineering/TypeScript (32 -> 34). */
export async function seedWave17ExtraMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  primaryTrack: SeeSyllabusResult,
  openSyllabi: OpenLearningSyllabi,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const allExtraPrimary = [...PRIMARY_WAVE12_TOPICS, ...PRIMARY_WAVE14_TOPICS, ...PRIMARY_WAVE17_TOPICS];

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    primaryTrack.programId,
    primaryTrack.nodes,
    "Primary & Basic School Mastery Series",
    [
      {
        titleNe: "आधारभूत तह (कक्षा १–५) दक्षता अभ्यास — नमुना सेट २",
        titleEn: "Primary & Basic School (Grades 1–5) — Mastery Quiz 2",
        subjectCode: "pri-science",
        durationMin: 20,
        sections: [
          {
            section: "Group A (Maths & Science)",
            topics: allExtraPrimary.filter(
              (t) => t.parentCode === "pri-math-core" || t.parentCode === "pri-science-core",
            ),
          },
          {
            section: "Group B (English & Nepali Surroundings)",
            topics: allExtraPrimary.filter(
              (t) => t.parentCode === "pri-english-core" || t.parentCode === "pri-nepali-social-core",
            ),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const allEngGroup = [...PROG_WAVE13_TOPICS, ...PROG_WAVE14_TOPICS, ...PROG_WAVE17_TOPICS];

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    openSyllabi.programming.programId,
    openSyllabi.programming.nodes,
    "Software Engineering & Web Skills Series",
    [
      {
        titleNe: "सफ्टवेयर इन्जिनियरिङ, Linux, TypeScript र GitHub — नमुना सेट २",
        titleEn: "Software Engineering, Linux, TypeScript & GitHub — Mock 2",
        subjectCode: "prog-core",
        durationMin: 25,
        sections: [
          {
            section: "Group A (Linux, Python Testing & Core DSA)",
            topics: allEngGroup.filter(
              (t) => t.parentCode === "prog-core-dev" || t.parentCode === "prog-py-applied",
            ),
          },
          {
            section: "Group B (REST APIs, TypeScript & Office Dashboards)",
            topics: allEngGroup.filter(
              (t) => t.parentCode === "prog-web-core" || t.parentCode === "prog-office-core",
            ),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );
}

/** Publishes 2 NEB Class 11 & 12 Economics timed mock exams on uncovered subjects (34 -> 36). */
export async function seedWave18ExtraMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  class11: SeeSyllabusResult,
  class12: SeeSyllabusResult,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const neb11EcoTopics = [
    ...NEB11_REMAINING_TOPICS,
    ...NEB11_WAVE6_TOPICS,
    ...NEB11_WAVE13_TOPICS,
    ...NEB11_WAVE18_TOPICS,
  ].filter((t) => t.parentCode.startsWith("c11-eco-"));

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class11.programId,
    class11.nodes,
    "NEB Class 11 Economics Mock Series",
    [
      {
        titleNe: "NEB कक्षा ११ अर्थशास्त्र (सूक्ष्म र नेपाल अर्थतन्त्र) — समयबद्ध नमुना परीक्षा",
        titleEn: "NEB Class 11 Economics — Timed Mock Test",
        subjectCode: "c11-economics",
        durationMin: 25,
        sections: [
          {
            section: "Group A (Microeconomics: Utility, Elasticity & Production)",
            topics: neb11EcoTopics.filter((t) => t.parentCode === "c11-eco-micro"),
          },
          {
            section: "Group B (Macroeconomics & Sectors of Nepal Economy)",
            topics: neb11EcoTopics.filter((t) => t.parentCode === "c11-eco-macro-nepal"),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const neb12EcoTopics = [
    ...NEB12_REMAINING_TOPICS,
    ...NEB12_WAVE6_TOPICS,
    ...NEB12_WAVE12_TOPICS,
    ...NEB12_WAVE18_TOPICS,
  ].filter((t) => t.parentCode.startsWith("c12-eco-"));

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class12.programId,
    class12.nodes,
    "NEB Class 12 Economics Mock Series",
    [
      {
        titleNe: "NEB कक्षा १२ अर्थशास्त्र (बजार, साधन मूल्य र समष्टिगत नीति) — समयबद्ध नमुना परीक्षा",
        titleEn: "NEB Class 12 Economics — Timed Mock Test",
        subjectCode: "c12-economics",
        durationMin: 25,
        sections: [
          {
            section: "Group A (Market Structures & Factor Pricing)",
            topics: neb12EcoTopics.filter((t) => t.parentCode === "c12-eco-market"),
          },
          {
            section: "Group B (Banking, Fiscal Policy, Trade & Index Numbers)",
            topics: neb12EcoTopics.filter((t) => t.parentCode === "c12-eco-macro"),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );
}

/** Publishes 4 timed mock exams reaching 40 total mocks across SEE English, SEE Nepali, BBS/BBA Mgmt & Web Dev (36 -> 40). */
export async function seedWave19ExtraMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  seeSyllabus: SeeSyllabusResult,
  bachelorTrack: SeeSyllabusResult,
  openSyllabi: OpenLearningSyllabi,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedProgramMockExam(
    academics,
    assessment,
    people,
    seeSyllabus.programId,
    seeSyllabus.nodes,
    "SEE Compulsory English Mock Series",
    [
      {
        titleNe: "SEE अनिवार्य अंग्रेजी (व्याकरण र पठन कौशल) — समयबद्ध नमुना परीक्षा",
        titleEn: "SEE Compulsory English — Timed Mock Test",
        subjectCode: "compulsory-english",
        durationMin: 25,
        sections: [
          {
            section: "Group A (Core Grammar, Speech, Voice & Conditionals)",
            topics: SEE_ENGLISH_COMPLETE_TOPICS.slice(0, 9),
          },
          {
            section: "Group B (Clauses, Functional Writing & Vocabulary)",
            topics: SEE_ENGLISH_COMPLETE_TOPICS.slice(9),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    seeSyllabus.programId,
    seeSyllabus.nodes,
    "SEE Compulsory Nepali Mock Series",
    [
      {
        titleNe: "SEE अनिवार्य नेपाली (व्याकरण र साहित्य बोध) — समयबद्ध नमुना परीक्षा",
        titleEn: "SEE Compulsory Nepali — Timed Mock Test",
        subjectCode: "compulsory-nepali",
        durationMin: 25,
        sections: [
          {
            section: "Group A (साहित्य, शब्दवर्ग, काल र वाच्य)",
            topics: SEE_NEPALI_COMPLETE_TOPICS.slice(0, 8),
          },
          {
            section: "Group B (कारक, समास, वाक्य परिवर्तन र रचना)",
            topics: SEE_NEPALI_COMPLETE_TOPICS.slice(8),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const mgmtTopics = [
    ...BACHELOR_CAREER_TOPICS,
    ...BACHELOR_CAREER_WAVE10_TOPICS,
    ...BACHELOR_WAVE13_TOPICS,
    ...BACHELOR_WAVE18_TOPICS,
  ].filter((t) => t.parentCode === "bac-mgmt-core");

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    bachelorTrack.programId,
    bachelorTrack.nodes,
    "BBS / BBA Management & Finance Mock Series",
    [
      {
        titleNe: "BBS / BBA व्यवस्थापन, फाइनान्स (WACC/TVM) र HRM — समयबद्ध नमुना परीक्षा",
        titleEn: "BBS / BBA Management, Finance & HRM — Timed Mock Test",
        subjectCode: "bac-mgmt",
        durationMin: 25,
        sections: [
          {
            section: "Group A (Corporate Finance, Ratios, TVM & WACC)",
            topics: mgmtTopics.slice(0, 5),
          },
          {
            section: "Group B (Marketing, Statistics, Nepal Labour Law & HRM)",
            topics: mgmtTopics.slice(5),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const webTopics = [
    ...OPEN_PROGRAMMING_TOPICS,
    ...WAVE8_DEV_TOPICS,
    ...PROG_WAVE13_TOPICS,
    ...PROG_WAVE17_TOPICS,
    ...PROG_WAVE19_TOPICS,
  ].filter((t) => t.parentCode === "prog-web-core");

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    openSyllabi.programming.programId,
    openSyllabi.programming.nodes,
    "Web Development & Frontend Mock Series",
    [
      {
        titleNe: "वेब डेभलपमेन्ट (HTML/CSS, React, TypeScript र OWASP सुरक्षा) — समयबद्ध नमुना परीक्षा",
        titleEn: "Web Development, CSS, TypeScript & Security — Timed Mock Test",
        subjectCode: "prog-web",
        durationMin: 25,
        sections: [
          {
            section: "Group A (HTML, CSS Flexbox/Grid, DOM & Fetch API)",
            topics: webTopics.slice(0, 5),
          },
          {
            section: "Group B (React Hooks, REST APIs, TypeScript & OWASP Security)",
            topics: webTopics.slice(5),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );
}

/** Publishes 9 timed mocks covering all remaining uncovered subjects for 100% subject mock coverage (40 -> 49). */
export async function seedWave20ExtraMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  class11: SeeSyllabusResult,
  class12: SeeSyllabusResult,
  primaryTrack: SeeSyllabusResult,
  bachelorTrack: SeeSyllabusResult,
  openSyllabi: OpenLearningSyllabi,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const neb11NepTopics = [
    ...NEB11_REMAINING_TOPICS,
    ...NEB11_WAVE6_TOPICS,
    ...NEB11_WAVE12_TOPICS,
    ...NEB11_WAVE17_TOPICS,
    ...NEB11_WAVE18_TOPICS,
    ...NEB11_WAVE19_TOPICS,
    ...NEB11_WAVE20_TOPICS,
  ].filter((t) => t.parentCode === "c11-nep-sahitya");

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class11.programId,
    class11.nodes,
    "NEB Class 11 Nepali Mock Series",
    [
      {
        titleNe: "NEB कक्षा ११ अनिवार्य नेपाली (व्याकरण, कारक, वाच्य र समीक्षा) — समयबद्ध नमुना परीक्षा",
        titleEn: "NEB Class 11 Nepali — Timed Mock Test",
        subjectCode: "c11-nepali",
        durationMin: 25,
        sections: [
          { section: "Group A (साहित्य, वर्णविन्यास, सन्धि र समास)", topics: neb11NepTopics.slice(0, 4) },
          { section: "Group B (धातु, वाच्य, कारक, निवेदन र संक्षेपीकरण)", topics: neb11NepTopics.slice(4) },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const neb12NepTopics = [
    ...NEB12_REMAINING_TOPICS,
    ...NEB12_WAVE6_TOPICS,
    ...NEB12_WAVE12_TOPICS,
    ...NEB12_WAVE17_TOPICS,
    ...NEB12_WAVE18_TOPICS,
    ...NEB12_WAVE19_TOPICS,
    ...NEB12_WAVE20_TOPICS,
  ].filter((t) => t.parentCode === "c12-nep-board");

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class12.programId,
    class12.nodes,
    "NEB Class 12 Nepali Mock Series",
    [
      {
        titleNe: "NEB कक्षा १२ अनिवार्य नेपाली (व्याकरण, वाक्य र रचना कौशल) — समयबद्ध नमुना परीक्षा",
        titleEn: "NEB Class 12 Nepali — Timed Mock Test",
        subjectCode: "c12-nepali",
        durationMin: 25,
        sections: [
          { section: "Group A (प्रतिवेदन, ह्रस्व–दीर्घ, उपसर्ग र प्रत्यय)", topics: neb12NepTopics.slice(0, 4) },
          { section: "Group B (वाक्य परिवर्तन, भाव विस्तार, उखान र निबन्ध)", topics: neb12NepTopics.slice(4) },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const allPrimary = [
    ...PRIMARY_BASIC_TOPICS,
    ...PRIMARY_WAVE12_TOPICS,
    ...PRIMARY_WAVE14_TOPICS,
    ...PRIMARY_WAVE17_TOPICS,
    ...PRIMARY_WAVE19_TOPICS,
  ];

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    primaryTrack.programId,
    primaryTrack.nodes,
    "Primary English Mock Series",
    [
      {
        titleNe: "आधारभूत तह अंग्रेजी (कक्षा १–५ Phonics, Grammar र Story) — समयबद्ध क्विज",
        titleEn: "Primary English (Grades 1–5) — Timed Quiz",
        subjectCode: "pri-english",
        durationMin: 20,
        sections: [
          {
            section: "English Reading, Sentences & Conjunctions",
            topics: allPrimary.filter((t) => t.parentCode === "pri-english-core"),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    primaryTrack.programId,
    primaryTrack.nodes,
    "Primary Nepali & Social Mock Series",
    [
      {
        titleNe: "आधारभूत तह नेपाली र सामाजिक परिवेश (कक्षा १–५) — समयबद्ध क्विज",
        titleEn: "Primary Nepali & Social (Grades 1–5) — Timed Quiz",
        subjectCode: "pri-nepali-social",
        durationMin: 20,
        sections: [
          {
            section: "Nepali Literacy, Culture & Civic Habits",
            topics: allPrimary.filter((t) => t.parentCode === "pri-nepali-social-core"),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const allFoundations = [
    ...OPEN_FOUNDATIONS_TOPICS,
    ...WAVE9_FOUNDATIONS_TOPICS,
    ...FOUNDATIONS_WAVE15_TOPICS,
  ];
  const fndMathTopics = allFoundations.filter((t) => t.parentCode.startsWith("fnd-math-"));
  const fndSciTopics = allFoundations.filter((t) => t.parentCode.startsWith("fnd-sci-"));

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    openSyllabi.foundations.programId,
    openSyllabi.foundations.nodes,
    "Core Maths Foundations Mock Series",
    [
      {
        titleNe: "आधारभूत माध्यमिक गणित (कक्षा ६–९: सङ्ख्या, बीजगणित र ज्यामिति) — समयबद्ध परीक्षा",
        titleEn: "Core Mathematics Foundations (Grades 6–9) — Timed Mock Test",
        subjectCode: "fnd-math",
        durationMin: 25,
        sections: [
          { section: "Group A (Number Sense & Algebra)", topics: fndMathTopics.slice(0, 6) },
          { section: "Group B (Geometry, Mensuration & Proofs)", topics: fndMathTopics.slice(6) },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    openSyllabi.foundations.programId,
    openSyllabi.foundations.nodes,
    "Core Science Foundations Mock Series",
    [
      {
        titleNe: "आधारभूत माध्यमिक विज्ञान (कक्षा ६–९: पदार्थ, भौतिक र जीवविज्ञान) — समयबद्ध परीक्षा",
        titleEn: "Core Science Foundations (Grades 6–9) — Timed Mock Test",
        subjectCode: "fnd-science",
        durationMin: 25,
        sections: [
          { section: "Group A (Matter & Physics Basics)", topics: fndSciTopics.slice(0, 6) },
          { section: "Group B (Cells, Environment & Optics)", topics: fndSciTopics.slice(6) },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const engWritingTopics = [
    ...OPEN_ENGLISH_TOPICS,
    ...WAVE8_ENGLISH_TOPICS,
    ...OPEN_SKILLS_WAVE11_TOPICS,
    ...OPEN_ENGLISH_WAVE15_TOPICS,
    ...ENGLISH_WAVE20_TOPICS,
  ].filter((t) => t.parentCode.startsWith("eng-w-"));

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    openSyllabi.english.programId,
    openSyllabi.english.nodes,
    "Practical English Writing & IELTS Mock Series",
    [
      {
        titleNe: "व्यावहारिक अंग्रेजी लेखन, बोल्ने कला र IELTS — समयबद्ध परीक्षा",
        titleEn: "Practical Writing, IELTS & Spoken English — Timed Mock Test",
        subjectCode: "eng-writing",
        durationMin: 25,
        sections: [
          {
            section: "Group A (Academic Reports, Letters & IELTS Writing)",
            topics: engWritingTopics.filter((t) => t.parentCode === "eng-w-academic-pro"),
          },
          {
            section: "Group B (Spoken Functions, Presentations & Cue Cards)",
            topics: engWritingTopics.filter((t) => t.parentCode === "eng-w-speaking-vocab"),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const officeTopics = [
    ...OPEN_PROGRAMMING_TOPICS,
    ...WAVE7_OFFICE_TOPICS,
    ...OPEN_SKILLS_WAVE11_TOPICS,
    ...PROG_WAVE17_TOPICS,
    ...PROG_WAVE19_TOPICS,
    ...PROG_WAVE20_TOPICS,
  ].filter((t) => t.parentCode === "prog-office-core");

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    openSyllabi.programming.programId,
    openSyllabi.programming.nodes,
    "Office Productivity & Digital Safety Mock Series",
    [
      {
        titleNe: "Office उत्पादकता, Excel XLOOKUP/Pivot र डिजिटल सुरक्षा — समयबद्ध परीक्षा",
        titleEn: "Office Productivity, Excel & Digital Safety — Timed Mock Test",
        subjectCode: "prog-office",
        durationMin: 25,
        sections: [
          {
            section: "Group A (Word, Excel Formulas, Dashboards & Preeti)",
            topics: officeTopics.slice(0, 5),
          },
          {
            section: "Group B (Pivot Tables, Cloud Permissions & Cyber Safety)",
            topics: officeTopics.slice(5),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const bacCareerTopics = [
    ...BACHELOR_CAREER_TOPICS,
    ...BACHELOR_CAREER_WAVE10_TOPICS,
    ...BACHELOR_CAREER_WAVE17_TOPICS,
  ].filter((t) => t.parentCode === "bac-career-core");

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    bachelorTrack.programId,
    bachelorTrack.nodes,
    "Bachelor Career, IELTS/PTE & Study Science Mock Series",
    [
      {
        titleNe: "स्नातक करियर, IELTS/PTE, STAR अन्तर्वार्ता र Study Science — समयबद्ध परीक्षा",
        titleEn: "Career, IELTS/PTE, Interviews & Study Science — Timed Mock Test",
        subjectCode: "bac-career",
        durationMin: 25,
        sections: [
          { section: "Group A (IELTS/PTE, Research & Time Science)", topics: bacCareerTopics.slice(0, 5) },
          { section: "Group B (Portfolios, GitHub, CV & STAR Interviews)", topics: bacCareerTopics.slice(5) },
        ],
      },
    ],
    stats,
    existingTitles,
  );
}

/** Publishes 3 Set-2 mocks surpassing 50 total mocks (49 -> 52): Loksewa GK, IOE/CEE Speed & NEB 11 STEM. */
export async function seedWave21ExtraMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  class11: SeeSyllabusResult,
  openSyllabi: OpenLearningSyllabi,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const lokTopics = [...OPEN_ENTRANCE_WAVE14_TOPICS, ...ENTRANCE_WAVE20_TOPICS].filter(
    (t) => t.parentCode === "ent-lok-core" || t.parentCode === "ent-life-core",
  );

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    openSyllabi.entrance.programId,
    openSyllabi.entrance.nodes,
    "Loksewa GK & Nepal Systems Set 2",
    [
      {
        titleNe: "लोकसेवा GK, बजेट, नदी/निकुञ्ज, PAN र MeroShare प्रणाली — नमुना सेट २",
        titleEn: "Loksewa GK, Nepal Budget, Rivers & Practical Systems — Mock Set 2",
        subjectCode: "ent-loksewa",
        durationMin: 25,
        sections: [
          {
            section: "Group A (Loksewa Budget, Rivers, Parks & Ramsar)",
            topics: lokTopics.filter((t) => t.parentCode === "ent-lok-core"),
          },
          {
            section: "Group B (Nepal Tax, Banking & Citizen Systems)",
            topics: lokTopics.filter((t) => t.parentCode === "ent-life-core"),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const ioeIqTopics = [
    ...OPEN_ENTRANCE_WAVE14_TOPICS,
    ...OPEN_IQ_WAVE16_TOPICS,
    ...ENTRANCE_WAVE20_TOPICS,
  ].filter((t) => t.parentCode === "ent-ioe-cee-core" || t.parentCode === "ent-iq-core");

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    openSyllabi.entrance.programId,
    openSyllabi.entrance.nodes,
    "IOE / CEE Entrance Speed Set 2",
    [
      {
        titleNe: "IOE / CEE प्रवेश परीक्षा र IQ गति अभ्यास — नमुना सेट २",
        titleEn: "IOE / CEE Entrance & Aptitude — Speed Mock Set 2",
        subjectCode: "ent-ioe-cee",
        durationMin: 25,
        sections: [
          {
            section: "Group A (IOE / CEE STEM Speed Shortcuts)",
            topics: ioeIqTopics.filter((t) => t.parentCode === "ent-ioe-cee-core"),
          },
          {
            section: "Group B (Quantitative & Reasoning Aptitude)",
            topics: ioeIqTopics.filter((t) => t.parentCode === "ent-iq-core"),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class11.programId,
    class11.nodes,
    "NEB Class 11 Physics & Chemistry Set 2",
    [
      {
        titleNe: "NEB कक्षा ११ भौतिकशास्त्र र रसायन न्यूमेरिकल अभ्यास — नमुना सेट २",
        titleEn: "NEB Class 11 Physics & Chemistry Numericals — Practice Mock Set 2",
        subjectCode: "c11-chemistry",
        durationMin: 25,
        sections: [
          {
            section: "Group A (Physics Errors, Relative Velocity, Pulleys & Banking)",
            topics: NEB11_WAVE21_TOPICS.filter((t) => t.parentCode.startsWith("c11-phy-")),
          },
          {
            section: "Group B (Chemistry Gases, Equilibrium, Industrial & Alkenes)",
            topics: NEB11_WAVE21_TOPICS.filter((t) => t.parentCode.startsWith("c11-che-")),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );
}

/** Publishes 3 Set-2 board revision mocks for SEE Maths, NEB 12 Chemistry/Bio & NEB 12 Maths (52 -> 55). */
export async function seedWave22ExtraMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  seeSyllabus: SeeSyllabusResult,
  class12: SeeSyllabusResult,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const seeMathA = SEE_WAVE22_TOPICS.filter(
    (t) =>
      t.parentCode === "math-03-growth-depreciation" ||
      t.parentCode === "math-04-currency-exchange" ||
      t.parentCode === "math-07-quadratic-equations",
  );
  const seeMathB = [
    ...SEE_WAVE22_TOPICS.filter(
      (t) =>
        t.parentCode === "math-12-circles" ||
        t.parentCode === "math-13-trigonometry" ||
        t.parentCode === "math-15-probability",
    ),
    ...SEE_WAVE21_TOPICS.filter((t) => t.parentCode.startsWith("optm-")),
  ];

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    seeSyllabus.programId,
    seeSyllabus.nodes,
    "SEE Compulsory Mathematics Set 2",
    [
      {
        titleNe: "SEE अनिवार्य गणित (व्यावसायिक गणित, वृत्त, त्रिकोणमिति र सम्भाव्यता) — नमुना सेट २",
        titleEn: "SEE Compulsory Mathematics — Timed Mock Set 2",
        subjectCode: "compulsory-mathematics",
        durationMin: 25,
        sections: [
          { section: "Group A (Growth, Exchange Rate & Quadratic Equations)", topics: seeMathA },
          { section: "Group B (Circle Theorems, Height/Distance & Probability)", topics: seeMathB },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const neb12Che = [...NEB12_WAVE21_TOPICS, ...NEB12_WAVE22_TOPICS].filter((t) =>
    t.parentCode.startsWith("c12-che-"),
  );
  const neb12Bio = [...NEB12_WAVE17_TOPICS, ...NEB12_WAVE22_TOPICS].filter((t) =>
    t.parentCode.startsWith("c12-bio-"),
  );

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class12.programId,
    class12.nodes,
    "NEB Class 12 Chemistry & Biology Set 2",
    [
      {
        titleNe: "NEB कक्षा १२ रसायनशास्त्र र जीवविज्ञान बोर्ड अभ्यास — नमुना सेट २",
        titleEn: "NEB Class 12 Chemistry & Biology Board Revision — Mock Set 2",
        subjectCode: "c12-chemistry",
        durationMin: 25,
        sections: [
          { section: "Group A (Transition Metals, Electrochemistry, Hess & Aldol)", topics: neb12Che },
          { section: "Group B (Heart ECG, Plant Hormones & Nephron Physiology)", topics: neb12Bio },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const neb12Mat = [
    ...NEB12_WAVE14_TOPICS,
    ...NEB12_WAVE15_TOPICS,
    ...NEB12_WAVE21_TOPICS,
    ...NEB12_WAVE22_TOPICS,
  ].filter((t) => t.parentCode.startsWith("c12-mat-"));

  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class12.programId,
    class12.nodes,
    "NEB Class 12 Mathematics Set 2",
    [
      {
        titleNe: "NEB कक्षा १२ गणित (De Moivre, Conics, Differential Eq & Integration) — नमुना सेट २",
        titleEn: "NEB Class 12 Mathematics Board Revision — Mock Set 2",
        subjectCode: "c12-mathematics",
        durationMin: 25,
        sections: [{ section: "Algebra, Conics, Vector Proofs & Calculus", topics: neb12Mat }],
      },
    ],
    stats,
    existingTitles,
  );
}

/** Publishes 5 launch-milestone timed mocks across SEE Science/OptMaths, NEB12 Bio, IQ & Driving/Citizen (55 -> 60). */
export async function seedWave23ExtraMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  seeSyllabus: SeeSyllabusResult,
  class12: SeeSyllabusResult,
  openSyllabi: OpenLearningSyllabi,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const seeScienceTopics = [...SEE_WAVE22_TOPICS, ...SEE_WAVE23_TOPICS].filter((t) =>
    t.parentCode.startsWith("sci-"),
  );
  await seedProgramMockExam(
    academics,
    assessment,
    people,
    seeSyllabus.programId,
    seeSyllabus.nodes,
    "SEE Science & Technology Board Set 2",
    [
      {
        titleNe: "SEE कक्षा १० विज्ञान तथा प्रविधि (भौतिक, रसायन र जीवविज्ञान) — नमुना सेट २",
        titleEn: "SEE Science & Technology — Board Mastery Mock Set 2",
        subjectCode: "science-technology",
        durationMin: 25,
        sections: [
          {
            section: "Physics, Optics & Electricity",
            topics: [...SEE_SCIENCE_TOPICS_PHYS.slice(0, 3), ...seeScienceTopics],
          },
          {
            section: "Chemistry & Biology",
            topics: [...SEE_SCIENCE_TOPICS_CHEM.slice(0, 3), ...SEE_SCIENCE_TOPICS_BIO.slice(4, 6)],
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const seeOptMatTopics = [...SEE_WAVE21_TOPICS, ...SEE_WAVE23_TOPICS].filter((t) =>
    t.parentCode.startsWith("optm-"),
  );
  await seedProgramMockExam(
    academics,
    assessment,
    people,
    seeSyllabus.programId,
    seeSyllabus.nodes,
    "SEE Optional Mathematics Board Set 2",
    [
      {
        titleNe: "SEE कक्षा १० ऐच्छिक गणित (त्रिकोणमिति, मेट्रिक्स र LP) — नमुना सेट २",
        titleEn: "SEE Optional Mathematics — Board Mastery Mock Set 2",
        subjectCode: "optional-mathematics",
        durationMin: 25,
        sections: [
          {
            section: "Algebra, Matrices, Trigonometry & Linear Programming",
            topics: [...SEE_OPTMATH_TOPICS.slice(0, 5), ...seeOptMatTopics],
          },
          {
            section: "Coordinate Geometry, Vectors & Transformations",
            topics: SEE_OPTMATH_TOPICS.slice(6, 10),
          },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const neb12BioSet2 = [
    ...NEB12_WAVE6_TOPICS,
    ...NEB12_WAVE11_TOPICS,
    ...NEB12_WAVE17_TOPICS,
    ...NEB12_WAVE22_TOPICS,
    ...NEB12_WAVE23_TOPICS,
  ].filter((t) => t.parentCode.startsWith("c12-bio-"));
  await seedProgramMockExam(
    academics,
    assessment,
    people,
    class12.programId,
    class12.nodes,
    "NEB Class 12 Biology Mastery Set 2",
    [
      {
        titleNe: "NEB कक्षा १२ जीवविज्ञान (आणविक जीवविज्ञान, पादप हर्मोन र शरीरक्रिया) — नमुना सेट २",
        titleEn: "NEB Class 12 Biology — Molecular Genetics & Physiology Mock Set 2",
        subjectCode: "c12-biology",
        durationMin: 25,
        sections: [{ section: "Botany, Molecular Genetics & Human Physiology", topics: neb12BioSet2 }],
      },
    ],
    stats,
    existingTitles,
  );

  const iqSet3Topics = [
    ...OPEN_ENTRANCE_TOPICS.filter((t) => t.parentCode === "ent-iq-core").slice(0, 2),
    ...WAVE8_LOKSEWA_IQ_TOPICS,
    ...OPEN_IQ_WAVE16_TOPICS,
    ...ENTRANCE_WAVE23_TOPICS.filter((t) => t.parentCode === "ent-iq-core"),
  ];
  await seedProgramMockExam(
    academics,
    assessment,
    people,
    openSyllabi.entrance.programId,
    openSyllabi.entrance.nodes,
    "Loksewa & CMAT Quantitative Aptitude Set 3",
    [
      {
        titleNe: "लोकसेवा, CMAT र IQ संख्यात्मक अभिरुचि (Permutation, Probability र Aptitude) — नमुना सेट ३",
        titleEn: "Loksewa, CMAT & Quantitative IQ — Speed Mock Set 3",
        subjectCode: "ent-iq",
        durationMin: 20,
        sections: [
          { section: "Analytical Logic, Counting, Probability & Speed Aptitude", topics: iqSet3Topics },
        ],
      },
    ],
    stats,
    existingTitles,
  );

  const drivingCitizenTopics = [
    ...WAVE9_CTEVT_CITIZEN_TOPICS,
    ...OPEN_SKILLS_WAVE11_TOPICS,
    ...OPEN_ENTRANCE_WAVE14_TOPICS,
    ...ENTRANCE_WAVE20_TOPICS,
    ...ENTRANCE_WAVE23_TOPICS,
  ].filter((t) => t.parentCode === "ent-life-core");
  await seedProgramMockExam(
    academics,
    assessment,
    people,
    openSyllabi.entrance.programId,
    openSyllabi.entrance.nodes,
    "Nepal Driving Likhit, Citizen & Finance Set 2",
    [
      {
        titleNe: "नेपाल ड्राइभिङ लाइसेन्स लिखित, ७०% ट्रायल, PAN र शेयर बजार — नमुना सेट २",
        titleEn: "Nepal Driving License Likhit, Trial & Citizen Finance — Mock Set 2",
        subjectCode: "ent-life",
        durationMin: 20,
        sections: [
          { section: "DoTM Driving Likhit, 70% Trial & Citizen Finance", topics: drivingCitizenTopics },
        ],
      },
    ],
    stats,
    existingTitles,
  );
}

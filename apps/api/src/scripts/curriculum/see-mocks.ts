import type { AcademicsService } from "../../modules/academics/service.js";
import type { AssessmentService } from "../../modules/assessment/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import type { MathsSeedOutput } from "./see-maths-part1.js";

interface MockPaperDef {
  titleNe: string;
  titleEn: string;
  subjectNodeId: string;
  durationMin: number;
  groups: { section: string; itemIds: string[] }[];
}

async function ensurePublishedMockPaper(
  assessment: AssessmentService,
  people: StaffPool,
  examId: string,
  existingMocks: Awaited<ReturnType<AssessmentService["listMocks"]>>,
  def: MockPaperDef,
  stats: SeedStats,
): Promise<void> {
  const already = existingMocks.find((m) => m.titleEn === def.titleEn && m.state === "published");
  if (already) {
    stats.mocksSkipped += 1;
    return;
  }
  const draft = await assessment.createMock(people.admin, {
    examId,
    subjectNodeId: def.subjectNodeId,
    titleNe: def.titleNe,
    titleEn: def.titleEn,
    durationMin: def.durationMin,
  });
  const flatItems: { itemId: string; section: string; position: number }[] = [];
  let pos = 0;
  for (const g of def.groups) {
    for (const itemId of g.itemIds) {
      flatItems.push({ itemId, section: g.section, position: pos++ });
    }
  }
  await assessment.replaceItems(people.admin, draft.id, { items: flatItems });
  await assessment.publishMock(people.admin, draft.id);
  stats.mocksCreated += 1;
}

function resolveByTitle(existingTitles: Map<string, string>, title: string): string {
  const found = existingTitles.get(title);
  if (!found) throw new Error(`Missing item "${title}" for mock paper`);
  return found;
}

const SEE_EXAM_NAME = "SEE Practice Mock Series (CDC-2078)";

export async function seedSeeMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  programId: string,
  nodes: Map<string, string>,
  mathsItems: MathsSeedOutput["mockItemIds"],
  scienceItems: MathsSeedOutput["mockItemIds"],
  optMathsItems: MathsSeedOutput["mockItemIds"],
  computerItems: MathsSeedOutput["mockItemIds"],
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const mathsId = nodes.get("compulsory-mathematics");
  const scienceId = nodes.get("science-technology");
  const optMathsId = nodes.get("optional-mathematics");
  const computerId = nodes.get("computer-science");
  if (!mathsId || !scienceId || !optMathsId || !computerId) {
    throw new Error("Missing subject node for mock papers");
  }

  let exam = (await academics.listExams(programId)).find((e) => e.name === SEE_EXAM_NAME);
  exam ??= await academics.createExam(people.admin.id, programId, {
    body: "CDC / NEB Nepal",
    name: SEE_EXAM_NAME,
    validFrom: "2026-01-01",
    validTo: null,
  });
  const examId = exam.id;

  const idOf = (title: string) => resolveByTitle(existingTitles, title);

  const mathsNumerics = [
    idOf("SEE Math 02 Numeric: 2-Year Annual CI"),
    idOf("SEE Math 13 Numeric: Distance Using Angle of Elevation"),
  ];
  const mathsSaq2 = [
    idOf("SEE Math 08 SAQ: Rational Difference Simplification"),
    idOf("SEE Math 11 SAQ: Justification in Construction"),
  ];
  const mathsSaq3 = [
    idOf("SEE Math 03 SAQ: Motorcycle Depreciation"),
    idOf("SEE Math 09 SAQ: Exponential Equation Solution"),
    idOf("SEE Math 15 SAQ: Two-Child Probability Outcomes"),
  ];

  const scienceNumerics = [
    idOf("SEE Sci 08 Numeric: Hydraulic Lift Force Multiplication"),
    idOf("SEE Sci 09 Numeric: Heating Water Specific Heat Calculation"),
    idOf("SEE Sci 11 Numeric: Step-Down Transformer Voltage"),
  ];

  const optMathsNumerics = [
    idOf("SEE OptMath 01 Numeric: Inverse Function Value"),
    idOf("SEE OptMath 06 Numeric: Orthogonal Vectors Constant k"),
  ];

  await academics.replaceSpecGrid(people.admin.id, examId, {
    rows: [
      {
        subjectNodeId: mathsId,
        areaNodeId: null,
        itemType: "mcq",
        itemCount: mathsItems.mcq.length,
        marksEach: 1,
      },
      {
        subjectNodeId: mathsId,
        areaNodeId: null,
        itemType: "numeric",
        itemCount: mathsNumerics.length,
        marksEach: 2,
      },
      {
        subjectNodeId: mathsId,
        areaNodeId: null,
        itemType: "written_saq",
        itemCount: mathsSaq2.length,
        marksEach: 2,
      },
      {
        subjectNodeId: mathsId,
        areaNodeId: null,
        itemType: "written_saq",
        itemCount: mathsSaq3.length,
        marksEach: 3,
      },
      {
        subjectNodeId: mathsId,
        areaNodeId: null,
        itemType: "written_laq",
        itemCount: mathsItems.laq.length,
        marksEach: 4,
      },
      {
        subjectNodeId: scienceId,
        areaNodeId: null,
        itemType: "mcq",
        itemCount: scienceItems.mcq.length,
        marksEach: 1,
      },
      {
        subjectNodeId: scienceId,
        areaNodeId: null,
        itemType: "numeric",
        itemCount: scienceNumerics.length,
        marksEach: 2,
      },
      {
        subjectNodeId: scienceId,
        areaNodeId: null,
        itemType: "written_saq",
        itemCount: scienceItems.saq.length,
        marksEach: 2,
      },
      {
        subjectNodeId: scienceId,
        areaNodeId: null,
        itemType: "written_laq",
        itemCount: scienceItems.laq.length,
        marksEach: 4,
      },
      {
        subjectNodeId: optMathsId,
        areaNodeId: null,
        itemType: "mcq",
        itemCount: optMathsItems.mcq.length,
        marksEach: 1,
      },
      {
        subjectNodeId: optMathsId,
        areaNodeId: null,
        itemType: "numeric",
        itemCount: optMathsNumerics.length,
        marksEach: 2,
      },
      {
        subjectNodeId: optMathsId,
        areaNodeId: null,
        itemType: "written_saq",
        itemCount: optMathsItems.saq.length,
        marksEach: 4,
      },
      {
        subjectNodeId: optMathsId,
        areaNodeId: null,
        itemType: "written_laq",
        itemCount: optMathsItems.laq.length,
        marksEach: 4,
      },
      {
        subjectNodeId: computerId,
        areaNodeId: null,
        itemType: "mcq",
        itemCount: computerItems.mcq.length,
        marksEach: 1,
      },
      {
        subjectNodeId: computerId,
        areaNodeId: null,
        itemType: "written_saq",
        itemCount: computerItems.saq.length,
        marksEach: 4,
      },
      {
        subjectNodeId: computerId,
        areaNodeId: null,
        itemType: "written_laq",
        itemCount: computerItems.laq.length,
        marksEach: 4,
      },
    ],
  });

  const existingMocks = await assessment.listMocks(examId);

  const papers: MockPaperDef[] = [
    {
      titleNe: "एसईई अनिवार्य गणित — नमुना अभ्यास सेट १",
      titleEn: "SEE Compulsory Mathematics — Practice Mock 1",
      subjectNodeId: mathsId,
      durationMin: 45,
      groups: [
        { section: "Group A (MCQ)", itemIds: mathsItems.mcq },
        { section: "Group B (Numeric)", itemIds: mathsNumerics },
        { section: "Group C (Short Answer)", itemIds: [...mathsSaq2, ...mathsSaq3] },
        { section: "Group D (Long Answer)", itemIds: mathsItems.laq },
      ],
    },
    {
      titleNe: "एसईई विज्ञान तथा प्रविधि — नमुना अभ्यास सेट १",
      titleEn: "SEE Science & Technology — Practice Mock 1",
      subjectNodeId: scienceId,
      durationMin: 45,
      groups: [
        { section: "Group A (MCQ)", itemIds: scienceItems.mcq },
        { section: "Group B (Numeric)", itemIds: scienceNumerics },
        { section: "Group C (Short Answer)", itemIds: scienceItems.saq },
        { section: "Group D (Long Answer)", itemIds: scienceItems.laq },
      ],
    },
    {
      titleNe: "एसईई ऐच्छिक गणित — नमुना अभ्यास सेट १",
      titleEn: "SEE Optional Mathematics — Practice Mock 1",
      subjectNodeId: optMathsId,
      durationMin: 30,
      groups: [
        { section: "Group A (MCQ)", itemIds: optMathsItems.mcq },
        { section: "Group B (Numeric)", itemIds: optMathsNumerics },
        { section: "Group C (Short Answer)", itemIds: optMathsItems.saq },
        { section: "Group D (Long Answer)", itemIds: optMathsItems.laq },
      ],
    },
    {
      titleNe: "एसईई कम्प्युटर विज्ञान — नमुना अभ्यास सेट १",
      titleEn: "SEE Computer Science — Practice Mock 1",
      subjectNodeId: computerId,
      durationMin: 25,
      groups: [
        { section: "Group A (Objective MCQ)", itemIds: computerItems.mcq },
        { section: "Group B (Number System & Binary)", itemIds: computerItems.saq },
        { section: "Group C (QBASIC File Handling)", itemIds: computerItems.laq },
      ],
    },
  ];

  for (const paper of papers) {
    await ensurePublishedMockPaper(assessment, people, examId, existingMocks, paper, stats);
  }
}

const NEB_11_EXAM_NAME = "NEB Class 11 Practice Series (CDC-2076)";

export async function seedNeb11Mocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  programId: string,
  nodes: Map<string, string>,
  physicsItems: MathsSeedOutput["mockItemIds"],
  mathsItems: MathsSeedOutput["mockItemIds"],
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const phyId = nodes.get("c11-physics");
  const matId = nodes.get("c11-mathematics");
  if (!phyId || !matId) throw new Error("Missing Class 11 Physics/Mathematics subject nodes");

  let exam = (await academics.listExams(programId)).find((e) => e.name === NEB_11_EXAM_NAME);
  exam ??= await academics.createExam(people.admin.id, programId, {
    body: "NEB Nepal",
    name: NEB_11_EXAM_NAME,
    validFrom: "2026-01-01",
    validTo: null,
  });
  const examId = exam.id;

  const idOf = (title: string) => resolveByTitle(existingTitles, title);

  const phyNumerics = [
    idOf("NEB 11 Phy 02 Numeric: Maximum Height of Projectile"),
    idOf("NEB 11 Phy 04 Numeric: Stopping Work Magnitude"),
  ];
  const matNumerics = [
    idOf("NEB 11 Math Numeric: Standard Limit Evaluation"),
    idOf("NEB 11 Math 01 Numeric: Modulus of Complex Number"),
  ];

  await academics.replaceSpecGrid(people.admin.id, examId, {
    rows: [
      {
        subjectNodeId: phyId,
        areaNodeId: null,
        itemType: "mcq",
        itemCount: physicsItems.mcq.length,
        marksEach: 1,
      },
      {
        subjectNodeId: phyId,
        areaNodeId: null,
        itemType: "numeric",
        itemCount: phyNumerics.length,
        marksEach: 2,
      },
      {
        subjectNodeId: phyId,
        areaNodeId: null,
        itemType: "written_saq",
        itemCount: physicsItems.saq.length,
        marksEach: 3,
      },
      {
        subjectNodeId: phyId,
        areaNodeId: null,
        itemType: "written_laq",
        itemCount: physicsItems.laq.length,
        marksEach: 4,
      },
      {
        subjectNodeId: matId,
        areaNodeId: null,
        itemType: "mcq",
        itemCount: mathsItems.mcq.length,
        marksEach: 1,
      },
      {
        subjectNodeId: matId,
        areaNodeId: null,
        itemType: "numeric",
        itemCount: matNumerics.length,
        marksEach: 2,
      },
      {
        subjectNodeId: matId,
        areaNodeId: null,
        itemType: "written_saq",
        itemCount: mathsItems.saq.length,
        marksEach: 3,
      },
      {
        subjectNodeId: matId,
        areaNodeId: null,
        itemType: "written_laq",
        itemCount: mathsItems.laq.length,
        marksEach: 4,
      },
    ],
  });

  const existingMocks = await assessment.listMocks(examId);

  const papers: MockPaperDef[] = [
    {
      titleNe: "एनईबी कक्षा ११ भौतिकशास्त्र — अभ्यास सेट १",
      titleEn: "NEB Class 11 Physics — Practice Mock 1",
      subjectNodeId: phyId,
      durationMin: 20,
      groups: [
        { section: "Group A (MCQ)", itemIds: physicsItems.mcq },
        { section: "Group B (Numerical)", itemIds: phyNumerics },
        { section: "Group C (Short Answer)", itemIds: physicsItems.saq },
        { section: "Group D (Long Answer)", itemIds: physicsItems.laq },
      ],
    },
    {
      titleNe: "एनईबी कक्षा ११ गणित — अभ्यास सेट १",
      titleEn: "NEB Class 11 Mathematics — Practice Mock 1",
      subjectNodeId: matId,
      durationMin: 20,
      groups: [
        { section: "Group A (MCQ)", itemIds: mathsItems.mcq },
        { section: "Group B (Numeric)", itemIds: matNumerics },
        { section: "Group C (Short Answer)", itemIds: mathsItems.saq },
        { section: "Group D (Long Answer)", itemIds: mathsItems.laq },
      ],
    },
  ];

  for (const paper of papers) {
    await ensurePublishedMockPaper(assessment, people, examId, existingMocks, paper, stats);
  }
}

const NEB_12_EXAM_NAME = "NEB Class 12 Board Practice (CDC-2076)";

export async function seedNebMocks(
  academics: AcademicsService,
  assessment: AssessmentService,
  people: StaffPool,
  programId: string,
  nodes: Map<string, string>,
  physicsItems: MathsSeedOutput["mockItemIds"],
  chemistryItems: MathsSeedOutput["mockItemIds"],
  mathsItems: MathsSeedOutput["mockItemIds"],
  computerItems: MathsSeedOutput["mockItemIds"],
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const phyId = nodes.get("c12-physics");
  const cheId = nodes.get("c12-chemistry");
  const matId = nodes.get("c12-mathematics");
  const csId = nodes.get("c12-computer");
  if (!phyId || !cheId || !matId || !csId) {
    throw new Error("Missing Class 12 subject nodes for board mocks");
  }

  let exam = (await academics.listExams(programId)).find((e) => e.name === NEB_12_EXAM_NAME);
  exam ??= await academics.createExam(people.admin.id, programId, {
    body: "NEB Nepal",
    name: NEB_12_EXAM_NAME,
    validFrom: "2026-01-01",
    validTo: null,
  });
  const examId = exam.id;

  const idOf = (title: string) => resolveByTitle(existingTitles, title);

  const phyNumerics = [idOf("NEB 12 Phy Numeric: Carnot Heat Engine Percentage Efficiency")];
  const cheNumerics = [idOf("NEB 12 Che Numeric: Acid-Base Titration Volume")];
  const matNumerics = [idOf("NEB 12 Math Numeric: Parabola Latus Rectum Length")];

  await academics.replaceSpecGrid(people.admin.id, examId, {
    rows: [
      {
        subjectNodeId: phyId,
        areaNodeId: null,
        itemType: "mcq",
        itemCount: physicsItems.mcq.length,
        marksEach: 1,
      },
      {
        subjectNodeId: phyId,
        areaNodeId: null,
        itemType: "numeric",
        itemCount: phyNumerics.length,
        marksEach: 2,
      },
      {
        subjectNodeId: phyId,
        areaNodeId: null,
        itemType: "written_saq",
        itemCount: physicsItems.saq.length,
        marksEach: 3,
      },
      {
        subjectNodeId: phyId,
        areaNodeId: null,
        itemType: "written_laq",
        itemCount: physicsItems.laq.length,
        marksEach: 4,
      },
      {
        subjectNodeId: cheId,
        areaNodeId: null,
        itemType: "mcq",
        itemCount: chemistryItems.mcq.length,
        marksEach: 1,
      },
      {
        subjectNodeId: cheId,
        areaNodeId: null,
        itemType: "numeric",
        itemCount: cheNumerics.length,
        marksEach: 2,
      },
      {
        subjectNodeId: cheId,
        areaNodeId: null,
        itemType: "written_saq",
        itemCount: chemistryItems.saq.length,
        marksEach: 3,
      },
      {
        subjectNodeId: cheId,
        areaNodeId: null,
        itemType: "written_laq",
        itemCount: chemistryItems.laq.length,
        marksEach: 4,
      },
      {
        subjectNodeId: matId,
        areaNodeId: null,
        itemType: "mcq",
        itemCount: mathsItems.mcq.length,
        marksEach: 1,
      },
      {
        subjectNodeId: matId,
        areaNodeId: null,
        itemType: "numeric",
        itemCount: matNumerics.length,
        marksEach: 2,
      },
      {
        subjectNodeId: matId,
        areaNodeId: null,
        itemType: "written_saq",
        itemCount: mathsItems.saq.length,
        marksEach: 3,
      },
      {
        subjectNodeId: matId,
        areaNodeId: null,
        itemType: "written_laq",
        itemCount: mathsItems.laq.length,
        marksEach: 4,
      },
      {
        subjectNodeId: csId,
        areaNodeId: null,
        itemType: "mcq",
        itemCount: computerItems.mcq.length,
        marksEach: 1,
      },
      {
        subjectNodeId: csId,
        areaNodeId: null,
        itemType: "written_saq",
        itemCount: computerItems.saq.length,
        marksEach: 3,
      },
      {
        subjectNodeId: csId,
        areaNodeId: null,
        itemType: "written_laq",
        itemCount: computerItems.laq.length,
        marksEach: 4,
      },
    ],
  });

  const existingMocks = await assessment.listMocks(examId);

  const papers: MockPaperDef[] = [
    {
      titleNe: "एनईबी कक्षा १२ भौतिकशास्त्र — बोर्ड अभ्यास सेट १",
      titleEn: "NEB Class 12 Physics — Board Practice Mock 1",
      subjectNodeId: phyId,
      durationMin: 20,
      groups: [
        { section: "Group A (MCQ)", itemIds: physicsItems.mcq },
        { section: "Group B (Numerical)", itemIds: phyNumerics },
        { section: "Group C (Short Answer)", itemIds: physicsItems.saq },
        { section: "Group D (Long Answer)", itemIds: physicsItems.laq },
      ],
    },
    {
      titleNe: "एनईबी कक्षा १२ रसायनशास्त्र — बोर्ड अभ्यास सेट १",
      titleEn: "NEB Class 12 Chemistry — Board Practice Mock 1",
      subjectNodeId: cheId,
      durationMin: 20,
      groups: [
        { section: "Group A (MCQ)", itemIds: chemistryItems.mcq },
        { section: "Group B (Volumetric Numerical)", itemIds: cheNumerics },
        { section: "Group C (Short Answer)", itemIds: chemistryItems.saq },
        { section: "Group D (Long Answer)", itemIds: chemistryItems.laq },
      ],
    },
    {
      titleNe: "एनईबी कक्षा १२ गणित — बोर्ड अभ्यास सेट १",
      titleEn: "NEB Class 12 Mathematics — Board Practice Mock 1",
      subjectNodeId: matId,
      durationMin: 20,
      groups: [
        { section: "Group A (MCQ)", itemIds: mathsItems.mcq },
        { section: "Group B (Numeric)", itemIds: matNumerics },
        { section: "Group C (Short Answer)", itemIds: mathsItems.saq },
        { section: "Group D (Long Answer)", itemIds: mathsItems.laq },
      ],
    },
    {
      titleNe: "एनईबी कक्षा १२ कम्प्युटर विज्ञान — बोर्ड अभ्यास सेट १",
      titleEn: "NEB Class 12 Computer Science — Board Practice Mock 1",
      subjectNodeId: csId,
      durationMin: 20,
      groups: [
        { section: "Group A (Objective MCQ)", itemIds: computerItems.mcq },
        { section: "Group B (SQL & Normalization SAQ)", itemIds: computerItems.saq },
        { section: "Group C (RDBMS LAQ)", itemIds: computerItems.laq },
      ],
    },
  ];

  for (const paper of papers) {
    await ensurePublishedMockPaper(assessment, people, examId, existingMocks, paper, stats);
  }
}

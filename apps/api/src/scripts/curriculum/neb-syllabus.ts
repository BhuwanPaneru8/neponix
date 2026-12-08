import type { AuthUser } from "../../lib/auth.js";
import type { AcademicsService } from "../../modules/academics/service.js";
import { ensureNode, type SeedStats } from "./helpers.js";
import { NEB_CLASS_11_EXTRA_NODES, NEB_CLASS_12_EXTRA_NODES } from "./neb-extra-subjects.js";
import type { SeeSyllabusResult, SyllabusNodeDef } from "./see-syllabus.js";

export const CLASS_11_NODES: SyllabusNodeDef[] = [
  // 1. Physics (Phy. 101)
  {
    code: "c11-physics",
    parentCode: null,
    kind: "subject",
    titleNe: "भौतिकशास्त्र कक्षा ११",
    titleEn: "Physics (Class 11)",
  },
  {
    code: "c11-phy-units-vectors",
    parentCode: "c11-physics",
    kind: "chapter",
    titleNe: "एकाइ १: भौतिक राशि र भेक्टर",
    titleEn: "Unit 1: Physical Quantities & Vectors",
  },
  {
    code: "c11-phy-kinematics",
    parentCode: "c11-physics",
    kind: "chapter",
    titleNe: "एकाइ २: गतिकी र प्रक्षेपण गति",
    titleEn: "Unit 2: Kinematics & Projectile Motion",
  },
  {
    code: "c11-phy-dynamics",
    parentCode: "c11-physics",
    kind: "chapter",
    titleNe: "एकाइ ३: बल, संवेग र घर्षण",
    titleEn: "Unit 3: Dynamics, Momentum & Friction",
  },
  {
    code: "c11-phy-work-energy",
    parentCode: "c11-physics",
    kind: "chapter",
    titleNe: "एकाइ ४: कार्य, ऊर्जा, शक्ति र वृत्ताकार गति",
    titleEn: "Unit 4: Work, Energy, Power & Circular Motion",
  },
  {
    code: "c11-phy-heat-optics",
    parentCode: "c11-physics",
    kind: "chapter",
    titleNe: "एकाइ ५: ताप, प्रकाश र स्थिर विद्युत्",
    titleEn: "Unit 5: Heat, Geometrical Optics & Electrostatics",
  },

  // 2. Chemistry (Che. 101)
  {
    code: "c11-chemistry",
    parentCode: null,
    kind: "subject",
    titleNe: "रसायनशास्त्र कक्षा ११",
    titleEn: "Chemistry (Class 11)",
  },
  {
    code: "c11-che-stoichiometry",
    parentCode: "c11-chemistry",
    kind: "chapter",
    titleNe: "एकाइ १: मोल अवधारणा र स्टोइकियोमेट्री",
    titleEn: "Unit 1: Stoichiometry & States of Matter",
  },
  {
    code: "c11-che-atomic-bonding",
    parentCode: "c11-chemistry",
    kind: "chapter",
    titleNe: "एकाइ २: पारमाणविक संरचना र रासायनिक बन्धन",
    titleEn: "Unit 2: Atomic Structure, VSEPR & Bonding",
  },
  {
    code: "c11-che-periodic-redox",
    parentCode: "c11-chemistry",
    kind: "chapter",
    titleNe: "एकाइ ३: आवधिक तालिका र अक्सिडेसन-रिडक्सन",
    titleEn: "Unit 3: Periodic Trends & Redox Equilibrium",
  },
  {
    code: "c11-che-inorganic",
    parentCode: "c11-chemistry",
    kind: "chapter",
    titleNe: "एकाइ ४: अधातु र धातु रसायन",
    titleEn: "Unit 4: Non-Metals, Metallurgy & Applied Chem",
  },
  {
    code: "c11-che-organic",
    parentCode: "c11-chemistry",
    kind: "chapter",
    titleNe: "एकाइ ५: प्राङ्गारिक रसायन र हाइड्रोकार्बन",
    titleEn: "Unit 5: Organic Fundamentals & Hydrocarbons",
  },

  // 3. Mathematics (Mat. 007)
  {
    code: "c11-mathematics",
    parentCode: null,
    kind: "subject",
    titleNe: "गणित कक्षा ११",
    titleEn: "Mathematics (Class 11)",
  },
  {
    code: "c11-mat-algebra",
    parentCode: "c11-mathematics",
    kind: "chapter",
    titleNe: "एकाइ १: तर्कशास्त्र, वास्तविक सङ्ख्या र म्याट्रिक्स",
    titleEn: "Unit 1: Algebra, Matrices & Complex Numbers",
  },
  {
    code: "c11-mat-trig-geo",
    parentCode: "c11-mathematics",
    kind: "chapter",
    titleNe: "एकाइ २: त्रिकोणमिति र विश्लेषणात्मक ज्यामिति",
    titleEn: "Unit 2: Trigonometry & Analytic Geometry",
  },
  {
    code: "c11-mat-vectors-stats",
    parentCode: "c11-mathematics",
    kind: "chapter",
    titleNe: "एकाइ ३: भेक्टर, तथ्याङ्क र सम्भाव्यता",
    titleEn: "Unit 3: Vectors, Statistics & Probability",
  },
  {
    code: "c11-mat-calculus",
    parentCode: "c11-mathematics",
    kind: "chapter",
    titleNe: "एकाइ ४: सीमा, अवकलन र समाकलन",
    titleEn: "Unit 4: Limits, Derivatives & Antiderivatives",
  },

  // 4. Biology (Bio. 201)
  {
    code: "c11-biology",
    parentCode: null,
    kind: "subject",
    titleNe: "जीवविज्ञान कक्षा ११",
    titleEn: "Biology (Class 11)",
  },
  {
    code: "c11-bio-botany",
    parentCode: "c11-biology",
    kind: "chapter",
    titleNe: "एकाइ १: जैविक अणु र वनस्पतिशास्त्र (Botany)",
    titleEn: "Unit 1: Biomolecules, Cell Biology & Botany",
  },
  {
    code: "c11-bio-zoology",
    parentCode: "c11-biology",
    kind: "chapter",
    titleNe: "एकाइ २: प्राणी वर्गीकरण र शारीरिक संरचना (Zoology)",
    titleEn: "Unit 2: Animal Diversity, Frog & Human Ecology",
  },

  // 5. Computer Science (Com. 427)
  {
    code: "c11-computer",
    parentCode: null,
    kind: "subject",
    titleNe: "कम्प्युटर विज्ञान कक्षा ११",
    titleEn: "Computer Science (Class 11)",
  },
  {
    code: "c11-comp-system-logic",
    parentCode: "c11-computer",
    kind: "chapter",
    titleNe: "एकाइ १: कम्प्युटर प्रणाली र बुलियन तर्क",
    titleEn: "Unit 1: Computer Architecture, Boolean Logic & OS",
  },
  {
    code: "c11-comp-c-web",
    parentCode: "c11-computer",
    kind: "chapter",
    titleNe: "एकाइ २: C प्रोग्रामिङ र HTML/CSS वेब प्रविधि",
    titleEn: "Unit 2: C Programming, Web Tech I & Cyber Law",
  },

  // 6. Accounting (Acc. 103)
  {
    code: "c11-account",
    parentCode: null,
    kind: "subject",
    titleNe: "लेखाशास्त्र कक्षा ११",
    titleEn: "Accounting (Class 11)",
  },
  {
    code: "c11-acc-principles",
    parentCode: "c11-account",
    kind: "chapter",
    titleNe: "एकाइ १: लेखा सिद्धान्त, जर्नल र सन्तुलन परीक्षण",
    titleEn: "Unit 1: GAAP, Journal, Ledger & Cash Book",
  },
  {
    code: "c11-acc-adjustments",
    parentCode: "c11-account",
    kind: "chapter",
    titleNe: "एकाइ २: ह्रास, वित्तीय विवरण र सरकारी लेखा",
    titleEn: "Unit 2: Depreciation, Final Accounts & Govt Accounting",
  },

  // 7. Economics (Eco. 303)
  {
    code: "c11-economics",
    parentCode: null,
    kind: "subject",
    titleNe: "अर्थशास्त्र कक्षा ११",
    titleEn: "Economics (Class 11)",
  },
  {
    code: "c11-eco-micro",
    parentCode: "c11-economics",
    kind: "chapter",
    titleNe: "एकाइ १: माग, आपूर्ति र लोचदारता",
    titleEn: "Unit 1: Demand, Supply, Elasticity & Production",
  },
  {
    code: "c11-eco-macro-nepal",
    parentCode: "c11-economics",
    kind: "chapter",
    titleNe: "एकाइ २: राष्ट्रिय आय, मुद्रास्फीति र नेपाली अर्थतन्त्र",
    titleEn: "Unit 2: National Income, Inflation & Nepal Economy",
  },

  // 8–9. Compulsory English & Nepali
  {
    code: "c11-english",
    parentCode: null,
    kind: "subject",
    titleNe: "अनिवार्य अङ्ग्रेजी कक्षा ११",
    titleEn: "Compulsory English (Class 11)",
  },
  {
    code: "c11-eng-lang-lit",
    parentCode: "c11-english",
    kind: "chapter",
    titleNe: "भाषा विकास र साहित्य",
    titleEn: "Language Development & Literature",
  },
  {
    code: "c11-nepali",
    parentCode: null,
    kind: "subject",
    titleNe: "अनिवार्य नेपाली कक्षा ११",
    titleEn: "Compulsory Nepali (Class 11)",
  },
  {
    code: "c11-nep-sahitya",
    parentCode: "c11-nepali",
    kind: "chapter",
    titleNe: "साहित्य र व्यावहारिक व्याकरण",
    titleEn: "Literature, Comprehension & Grammar",
  },
];

export const CLASS_12_NODES: SyllabusNodeDef[] = [
  // 1. Physics (Phy. 102)
  {
    code: "c12-physics",
    parentCode: null,
    kind: "subject",
    titleNe: "भौतिकशास्त्र कक्षा १२",
    titleEn: "Physics (Class 12)",
  },
  {
    code: "c12-phy-mechanics",
    parentCode: "c12-physics",
    kind: "chapter",
    titleNe: "एकाइ १: घूर्णन गति, आवर्त गति र तरल यान्त्रिकी",
    titleEn: "Unit 1: Rotational Dynamics, SHM & Fluid Mechanics",
  },
  {
    code: "c12-phy-thermo-waves",
    parentCode: "c12-physics",
    kind: "chapter",
    titleNe: "एकाइ २: उष्मागतिकी र तरङ्ग प्रकाशिकी",
    titleEn: "Unit 2: Thermodynamics, Waves & Wave Optics",
  },
  {
    code: "c12-phy-em-ac",
    parentCode: "c12-physics",
    kind: "chapter",
    titleNe: "एकाइ ३: विद्युत्-चुम्बकीय उपपादन र प्रत्यावर्ती धारा (AC)",
    titleEn: "Unit 3: Electromagnetism & Alternating Current",
  },
  {
    code: "c12-phy-modern",
    parentCode: "c12-physics",
    kind: "chapter",
    titleNe: "एकाइ ४: आधुनिक भौतिकशास्त्र र अर्धचालक",
    titleEn: "Unit 4: Photoelectric Effect, Nuclear & Semiconductors",
  },

  // 2. Chemistry (Che. 102)
  {
    code: "c12-chemistry",
    parentCode: null,
    kind: "subject",
    titleNe: "रसायनशास्त्र कक्षा १२",
    titleEn: "Chemistry (Class 12)",
  },
  {
    code: "c12-che-physical",
    parentCode: "c12-chemistry",
    kind: "chapter",
    titleNe: "एकाइ १: भोल्युमेट्रिक, आयनिक सन्तुलन र गतिकी",
    titleEn: "Unit 1: Volumetric, Ionic Equilibrium & Kinetics",
  },
  {
    code: "c12-che-electro-thermo",
    parentCode: "c12-chemistry",
    kind: "chapter",
    titleNe: "एकाइ २: उष्मारसायन र विद्युत्-रसायन",
    titleEn: "Unit 2: Chemical Thermodynamics & Electrochemistry",
  },
  {
    code: "c12-che-inorganic",
    parentCode: "c12-chemistry",
    kind: "chapter",
    titleNe: "एकाइ ३: सङ्क्रमण धातु र कोअर्डिनेसन रसायन",
    titleEn: "Unit 3: Transition Metals, Heavy Metals & Applied Chem",
  },
  {
    code: "c12-che-organic",
    parentCode: "c12-chemistry",
    kind: "chapter",
    titleNe: "एकाइ ४: हेलोएल्केन, अल्कोहल, कार्बोनिल र एमिन",
    titleEn: "Unit 4: Organic Functional Groups & Biomolecules",
  },

  // 3. Mathematics (Mat. 008)
  {
    code: "c12-mathematics",
    parentCode: null,
    kind: "subject",
    titleNe: "गणित कक्षा १२",
    titleEn: "Mathematics (Class 12)",
  },
  {
    code: "c12-mat-algebra",
    parentCode: "c12-mathematics",
    kind: "chapter",
    titleNe: "एकाइ १: क्रमचय-सञ्चय, बाइनोमियल र सम्मिश्र सङ्ख्या",
    titleEn: "Unit 1: Permutation, Binomial Theorem & Complex Nos.",
  },
  {
    code: "c12-mat-geo-vectors",
    parentCode: "c12-mathematics",
    kind: "chapter",
    titleNe: "एकाइ २: शङ्कु परिच्छेद (Conics) र ३डी ज्यामिति",
    titleEn: "Unit 2: Conic Sections, Vectors & Matrices",
  },
  {
    code: "c12-mat-calculus",
    parentCode: "c12-mathematics",
    kind: "chapter",
    titleNe: "एकाइ ३: एल-हस्पितल नियम, समाकलन र अवकल समीकरण",
    titleEn: "Unit 3: Derivatives, Integration & Diff. Equations",
  },

  // 4. Biology (Bio. 202)
  {
    code: "c12-biology",
    parentCode: null,
    kind: "subject",
    titleNe: "जीवविज्ञान कक्षा १२",
    titleEn: "Biology (Class 12)",
  },
  {
    code: "c12-bio-botany",
    parentCode: "c12-biology",
    kind: "chapter",
    titleNe: "एकाइ १: वनस्पति शरीरक्रिया र आनुवंशिकी",
    titleEn: "Unit 1: Plant Anatomy, Physiology & Genetics",
  },
  {
    code: "c12-bio-zoology",
    parentCode: "c12-biology",
    kind: "chapter",
    titleNe: "एकाइ २: मानव शरीरक्रिया र जैवप्रविधि",
    titleEn: "Unit 2: Human Physiology, Development & Biotech",
  },

  // 5. Computer Science (Com. 428)
  {
    code: "c12-computer",
    parentCode: null,
    kind: "subject",
    titleNe: "कम्प्युटर विज्ञान कक्षा १२",
    titleEn: "Computer Science (Class 12)",
  },
  {
    code: "c12-comp-dbms-net",
    parentCode: "c12-computer",
    kind: "chapter",
    titleNe: "एकाइ १: DBMS/SQL, डेटा सञ्चार र नेटवर्किङ",
    titleEn: "Unit 1: RDBMS & SQL, Networking & Web Tech II",
  },
  {
    code: "c12-comp-c-oop",
    parentCode: "c12-computer",
    kind: "chapter",
    titleNe: "एकाइ २: C पोइन्टर/फाइल, OOP र सफ्टवेयर मोडेल",
    titleEn: "Unit 2: C Pointers/Files, OOP & SDLC",
  },

  // 6. Accounting (Acc. 104)
  {
    code: "c12-account",
    parentCode: null,
    kind: "subject",
    titleNe: "लेखाशास्त्र कक्षा १२",
    titleEn: "Accounting (Class 12)",
  },
  {
    code: "c12-acc-company",
    parentCode: "c12-account",
    kind: "chapter",
    titleNe: "एकाइ १: सेयर पुँजी, ऋणपत्र र नगद प्रवाह विवरण",
    titleEn: "Unit 1: Share Capital, NFRS Statements & Cash Flow",
  },
  {
    code: "c12-acc-cost",
    parentCode: "c12-account",
    kind: "chapter",
    titleNe: "एकाइ २: लागत लेखा, FIFO/LIFO र लागत मिलान",
    titleEn: "Unit 2: Cost Accounting, Inventory & Cost Reconciliation",
  },

  // 7. Economics (Eco. 304)
  {
    code: "c12-economics",
    parentCode: null,
    kind: "subject",
    titleNe: "अर्थशास्त्र कक्षा १२",
    titleEn: "Economics (Class 12)",
  },
  {
    code: "c12-eco-market",
    parentCode: "c12-economics",
    kind: "chapter",
    titleNe: "एकाइ १: लागत-आम्दानी वक्र र मूल्य निर्धारण",
    titleEn: "Unit 1: Revenue/Cost Curves & Factor Pricing",
  },
  {
    code: "c12-eco-macro",
    parentCode: "c12-economics",
    kind: "chapter",
    titleNe: "एकाइ २: मौद्रिक नीति, सरकारी वित्त र विकास योजना",
    titleEn: "Unit 2: Banking, Public Finance, Trade & Index Nos.",
  },

  // 8–9. Compulsory English & Nepali
  {
    code: "c12-english",
    parentCode: null,
    kind: "subject",
    titleNe: "अनिवार्य अङ्ग्रेजी कक्षा १२",
    titleEn: "Compulsory English (Class 12)",
  },
  {
    code: "c12-eng-board",
    parentCode: "c12-english",
    kind: "chapter",
    titleNe: "अङ्ग्रेजी पठन, लेखन र समालोचना",
    titleEn: "Critical Reading, Academic Writing & Literature",
  },
  {
    code: "c12-nepali",
    parentCode: null,
    kind: "subject",
    titleNe: "अनिवार्य नेपाली कक्षा १२",
    titleEn: "Compulsory Nepali (Class 12)",
  },
  {
    code: "c12-nep-board",
    parentCode: "c12-nepali",
    kind: "chapter",
    titleNe: "नेपाली बोध, अभिव्यक्ति र व्याकरण",
    titleEn: "Comprehension, Essay & Nepali Grammar",
  },
];

/** Ensures a program, active curriculum, and syllabus tree exist idempotently. */
export async function ensureProgramTree(
  academics: AcademicsService,
  admin: AuthUser,
  code: string,
  nameNe: string,
  nameEn: string,
  versionLabel: string,
  defs: SyllabusNodeDef[],
  stats: SeedStats,
): Promise<SeeSyllabusResult> {
  let program = (await academics.listPrograms()).find((p) => p.code === code);
  program ??= await academics.createProgram(admin.id, { code, nameNe, nameEn });

  const curricula = await academics.listCurricula(program.id);
  let curriculum = curricula.find((c) => c.status === "active") ?? curricula[0];
  curriculum ??= await academics.createCurriculum(admin.id, program.id, { versionLabel });
  if (curriculum.status !== "active") {
    curriculum = await academics.activateCurriculum(admin.id, curriculum.id);
  }

  const nodes = new Map<string, string>();
  for (const def of defs) {
    const parentId = def.parentCode ? (nodes.get(def.parentCode) ?? null) : null;
    if (def.parentCode && !parentId) {
      throw new Error(`Missing parent node "${def.parentCode}" for "${def.code}"`);
    }
    const id = await ensureNode(
      academics,
      admin,
      curriculum.id,
      parentId,
      def.kind,
      def.code,
      def.titleNe,
      def.titleEn,
      stats,
    );
    nodes.set(def.code, id);
  }

  return { programId: program.id, curriculumId: curriculum.id, nodes };
}

export const ensureNebClass11Syllabus = (academics: AcademicsService, admin: AuthUser, stats: SeedStats) =>
  ensureProgramTree(
    academics,
    admin,
    "neb-grade-11",
    "एनईबी कक्षा ११",
    "NEB Class 11",
    "CDC-2076",
    [...CLASS_11_NODES, ...NEB_CLASS_11_EXTRA_NODES],
    stats,
  );

export const ensureNebClass12Syllabus = (academics: AcademicsService, admin: AuthUser, stats: SeedStats) =>
  ensureProgramTree(
    academics,
    admin,
    "neb-grade-12",
    "एनईबी कक्षा १२",
    "NEB Class 12",
    "CDC-2076",
    [...CLASS_12_NODES, ...NEB_CLASS_12_EXTRA_NODES],
    stats,
  );

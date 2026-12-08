import type { AuthUser } from "../../lib/auth.js";
import type { AcademicsService } from "../../modules/academics/service.js";
import type { SeedStats } from "./helpers.js";
import { ensureProgramTree } from "./neb-syllabus.js";
import type { SeeSyllabusResult, SyllabusNodeDef } from "./see-syllabus.js";

const FOUNDATIONS_NODES: SyllabusNodeDef[] = [
  {
    code: "fnd-math",
    parentCode: null,
    kind: "subject",
    titleNe: "आधारभूत गणित (कक्षा ६–९)",
    titleEn: "Core Mathematics Foundations",
  },
  {
    code: "fnd-math-numbers",
    parentCode: "fnd-math",
    kind: "chapter",
    titleNe: "एकाइ १: संख्या प्रणाली, भिन्न, दशमलव र प्रतिशत",
    titleEn: "Unit 1: Number Systems, Fractions & Percentages",
  },
  {
    code: "fnd-math-algebra",
    parentCode: "fnd-math",
    kind: "chapter",
    titleNe: "एकाइ २: आधारभूत बीजगणित र रैखिक समीकरण",
    titleEn: "Unit 2: Basic Algebra & Linear Equations",
  },
  {
    code: "fnd-math-geometry",
    parentCode: "fnd-math",
    kind: "chapter",
    titleNe: "एकाइ ३: व्यावहारिक ज्यामिति र क्षेत्रमिति",
    titleEn: "Unit 3: Practical Geometry & Mensuration",
  },
  {
    code: "fnd-science",
    parentCode: null,
    kind: "subject",
    titleNe: "आधारभूत विज्ञान (कक्षा ६–९)",
    titleEn: "Core Science Foundations",
  },
  {
    code: "fnd-sci-matter",
    parentCode: "fnd-science",
    kind: "chapter",
    titleNe: "एकाइ १: पदार्थ, परमाणु र अम्ल–क्षार",
    titleEn: "Unit 1: Matter, Atoms & Acids-Bases",
  },
  {
    code: "fnd-sci-physics",
    parentCode: "fnd-science",
    kind: "chapter",
    titleNe: "एकाइ २: बल, गति, ऊर्जा र विद्युत",
    titleEn: "Unit 2: Motion, Energy & Electricity",
  },
  {
    code: "fnd-sci-biology",
    parentCode: "fnd-science",
    kind: "chapter",
    titleNe: "एकाइ ३: कोष, वनस्पति र मानव शरीर",
    titleEn: "Unit 3: Cells, Plants & Human Body",
  },
  {
    code: "fnd-ble",
    parentCode: null,
    kind: "subject",
    titleNe: "आधारभूत तह (कक्षा ८ / BLE) विशेष तयारी",
    titleEn: "BLE Grade 8 Exam Essentials",
  },
  {
    code: "fnd-ble-core",
    parentCode: "fnd-ble",
    kind: "chapter",
    titleNe: "BLE गणित र विज्ञानका मुख्य विषय",
    titleEn: "BLE Simple Interest, Tax & Geometry Proofs",
  },
];

const ENGLISH_NODES: SyllabusNodeDef[] = [
  {
    code: "eng-grammar",
    parentCode: null,
    kind: "subject",
    titleNe: "सम्पूर्ण अङ्ग्रेजी व्याकरण (Complete Grammar)",
    titleEn: "Complete English Grammar",
  },
  {
    code: "eng-g-tenses-verbs",
    parentCode: "eng-grammar",
    kind: "chapter",
    titleNe: "काल, कर्ता–क्रिया मेल, Articles र Prepositions",
    titleEn: "Tenses, Agreement, Articles & Prepositions",
  },
  {
    code: "eng-g-voice-speech",
    parentCode: "eng-grammar",
    kind: "chapter",
    titleNe: "वाच्य, प्रत्यक्ष/परोक्ष कथन र सर्तवाचक वाक्य",
    titleEn: "Active/Passive Voice, Reported Speech & Conditionals",
  },
  {
    code: "eng-g-clauses-tags",
    parentCode: "eng-grammar",
    kind: "chapter",
    titleNe: "प्रश्न ट्याग, संयोजक र Modal Auxiliary Verbs",
    titleEn: "Question Tags, Connectives & Modals",
  },
  {
    code: "eng-writing",
    parentCode: null,
    kind: "subject",
    titleNe: "व्यावहारिक लेखन र अङ्ग्रेजी संवाद (Writing & Speaking)",
    titleEn: "Practical Writing & Spoken English",
  },
  {
    code: "eng-w-academic-pro",
    parentCode: "eng-writing",
    kind: "chapter",
    titleNe: "निबन्ध, पत्र, इमेल र बायोडाटा (CV) लेखन",
    titleEn: "Letters, Essays, Emails & CV Writing",
  },
  {
    code: "eng-w-speaking-vocab",
    parentCode: "eng-writing",
    kind: "chapter",
    titleNe: "पठन रणनीति, दैनिक अङ्ग्रेजी संवाद र Idioms",
    titleEn: "Reading Strategy, Daily Spoken English & Idioms",
  },
];

const PROGRAMMING_NODES: SyllabusNodeDef[] = [
  {
    code: "prog-python",
    parentCode: null,
    kind: "subject",
    titleNe: "पाइथन प्रोग्रामिङ (Python from Zero)",
    titleEn: "Python Programming from Zero",
  },
  {
    code: "prog-py-basics",
    parentCode: "prog-python",
    kind: "chapter",
    titleNe: "एकाइ १: पाइथनका आधारभूत अवधारणा",
    titleEn: "Unit 1: Python Fundamentals",
  },
  {
    code: "prog-py-applied",
    parentCode: "prog-python",
    kind: "chapter",
    titleNe: "एकाइ २: फाइल, अपवाद (Exceptions) र OOP",
    titleEn: "Unit 2: Files, Exceptions & OOP",
  },
  {
    code: "prog-web",
    parentCode: null,
    kind: "subject",
    titleNe: "वेब विकास (HTML, CSS र JavaScript)",
    titleEn: "Web Development: HTML, CSS & JavaScript",
  },
  {
    code: "prog-web-core",
    parentCode: "prog-web",
    kind: "chapter",
    titleNe: "आधुनिक वेब निर्माणका मूल स्तम्भ",
    titleEn: "Modern Web Essentials",
  },
  {
    code: "prog-core",
    parentCode: null,
    kind: "subject",
    titleNe: "C प्रोग्रामिङ, SQL र डेभलपर उपकरण",
    titleEn: "C Programming, SQL & Developer Tools",
  },
  {
    code: "prog-core-dev",
    parentCode: "prog-core",
    kind: "chapter",
    titleNe: "C पोइन्टर, डाटाबेस SQL, Git र बाइनरी प्रणाली",
    titleEn: "C Pointers, SQL, Git & Number Systems",
  },
  {
    code: "prog-office",
    parentCode: null,
    kind: "subject",
    titleNe: "अफिस उत्पादकता र साइबर सुरक्षा",
    titleEn: "Office Productivity & Digital Safety",
  },
  {
    code: "prog-office-core",
    parentCode: "prog-office",
    kind: "chapter",
    titleNe: "एक्सेल सूत्र र अनलाइन सुरक्षा अभ्यास",
    titleEn: "Excel Formulas & Internet Security",
  },
];

export const ENTRANCE_NODES: SyllabusNodeDef[] = [
  {
    code: "ent-loksewa",
    parentCode: null,
    kind: "subject",
    titleNe: "लोकसेवा सामान्य ज्ञान, संविधान र नेपाल परिचय",
    titleEn: "Loksewa GK, Constitution & Nepal",
  },
  {
    code: "ent-lok-core",
    parentCode: "ent-loksewa",
    kind: "chapter",
    titleNe: "नेपालको भूगोल, संविधान २०७२, इतिहास र विश्व",
    titleEn: "Nepal Geography, Constitution 2072, History & Global Affairs",
  },
  {
    code: "ent-iq",
    parentCode: null,
    kind: "subject",
    titleNe: "बौद्धिक परीक्षण (IQ) र तार्किक गणित",
    titleEn: "IQ, Quantitative Aptitude & Logic",
  },
  {
    code: "ent-iq-core",
    parentCode: "ent-iq",
    kind: "chapter",
    titleNe: "श्रेणी, कोडिङ, दिशा–दुरी र समय–कार्य सूत्र",
    titleEn: "Series, Coding, Logic & Aptitude Shortcuts",
  },
  {
    code: "ent-ioe-cee",
    parentCode: null,
    kind: "subject",
    titleNe: "IOE इन्जिनियरिङ र CEE मेडिकल प्रवेश परीक्षा",
    titleEn: "IOE Engineering & CEE Medical High-Yield",
  },
  {
    code: "ent-ioe-cee-core",
    parentCode: "ent-ioe-cee",
    kind: "chapter",
    titleNe: "भौतिकशास्त्र, क्याल्कुलस, जीवविज्ञान र अर्ग्यानिक रसायन",
    titleEn: "Physics, Calculus, Biology & Organic Chemistry Shortcuts",
  },
  {
    code: "ent-life",
    parentCode: null,
    kind: "subject",
    titleNe: "वित्तीय साक्षरता र नेपालका व्यावहारिक प्रणाली",
    titleEn: "Financial Literacy & Nepal Practical Systems",
  },
  {
    code: "ent-life-core",
    parentCode: "ent-life",
    kind: "chapter",
    titleNe: "बैंकिङ, नेप्से (NEPSE) सेयर, बजेट र PAN/कर",
    titleEn: "Banking, NEPSE Shares, Budgeting & PAN/Tax",
  },
  {
    code: "ent-ioe-be",
    parentCode: null,
    kind: "subject",
    titleNe: "IOE (BE इन्जिनियरिङ) प्रश्न बैंक",
    titleEn: "IOE (BE Engineering) Question Bank",
  },
  {
    code: "ent-ioe-physics",
    parentCode: "ent-ioe-be",
    kind: "chapter",
    titleNe: "IOE भौतिकशास्त्र (Physics)",
    titleEn: "IOE Physics",
  },
  {
    code: "ent-ioe-chemistry",
    parentCode: "ent-ioe-be",
    kind: "chapter",
    titleNe: "IOE रसायनशास्त्र (Chemistry)",
    titleEn: "IOE Chemistry",
  },
  {
    code: "ent-ioe-maths",
    parentCode: "ent-ioe-be",
    kind: "chapter",
    titleNe: "IOE गणित (Mathematics)",
    titleEn: "IOE Mathematics",
  },
  {
    code: "ent-ioe-english",
    parentCode: "ent-ioe-be",
    kind: "chapter",
    titleNe: "IOE अङ्ग्रेजी (English)",
    titleEn: "IOE English",
  },
  {
    code: "ent-cee-med",
    parentCode: null,
    kind: "subject",
    titleNe: "CEE (MBBS / मेडिकल) प्रश्न बैंक",
    titleEn: "CEE (Medical / MBBS) Question Bank",
  },
  {
    code: "ent-cee-zoology",
    parentCode: "ent-cee-med",
    kind: "chapter",
    titleNe: "CEE प्राणीशास्त्र (Zoology)",
    titleEn: "CEE Zoology",
  },
  {
    code: "ent-cee-botany",
    parentCode: "ent-cee-med",
    kind: "chapter",
    titleNe: "CEE वनस्पतिशास्त्र (Botany)",
    titleEn: "CEE Botany",
  },
  {
    code: "ent-cee-physics",
    parentCode: "ent-cee-med",
    kind: "chapter",
    titleNe: "CEE भौतिकशास्त्र (Physics)",
    titleEn: "CEE Physics",
  },
  {
    code: "ent-cee-chemistry",
    parentCode: "ent-cee-med",
    kind: "chapter",
    titleNe: "CEE रसायनशास्त्र (Chemistry)",
    titleEn: "CEE Chemistry",
  },
  {
    code: "ent-cee-mat",
    parentCode: "ent-cee-med",
    kind: "chapter",
    titleNe: "CEE मानसिक क्षमता परीक्षण (MAT)",
    titleEn: "CEE Mental Agility Test (MAT)",
  },
  {
    code: "ent-cmat-csit",
    parentCode: null,
    kind: "subject",
    titleNe: "CMAT / BSc CSIT प्रवेश प्रश्न बैंक",
    titleEn: "CMAT & BSc CSIT Entrance Bank",
  },
  {
    code: "ent-cmat-quant",
    parentCode: "ent-cmat-csit",
    kind: "chapter",
    titleNe: "परिमाणात्मक क्षमता (Quantitative)",
    titleEn: "Quantitative Ability",
  },
  {
    code: "ent-cmat-verbal",
    parentCode: "ent-cmat-csit",
    kind: "chapter",
    titleNe: "भाषिक क्षमता (Verbal Ability)",
    titleEn: "Verbal Ability",
  },
  {
    code: "ent-cmat-logic",
    parentCode: "ent-cmat-csit",
    kind: "chapter",
    titleNe: "तार्किक र सामान्य ज्ञान (Logic & GK)",
    titleEn: "Logical Reasoning & GK",
  },
];

export interface OpenLearningSyllabi {
  foundations: SeeSyllabusResult;
  english: SeeSyllabusResult;
  programming: SeeSyllabusResult;
  entrance: SeeSyllabusResult;
}

/** Creates and activates the 4 universal open-learning programs (Foundations, English, Programming, Entrance/Life Skills). */
export async function ensureOpenLearningSyllabi(
  academics: AcademicsService,
  admin: AuthUser,
  stats: SeedStats,
): Promise<OpenLearningSyllabi> {
  const foundations = await ensureProgramTree(
    academics,
    admin,
    "foundations-school",
    "आधारभूत विद्यालय (कक्षा ६–९ / BLE)",
    "School Foundations (Grades 6–9 & BLE)",
    "Open-2082",
    FOUNDATIONS_NODES,
    stats,
  );
  const english = await ensureProgramTree(
    academics,
    admin,
    "english-communication",
    "अङ्ग्रेजी व्याकरण र संवाद",
    "English Grammar, Writing & Communication",
    "Open-2082",
    ENGLISH_NODES,
    stats,
  );
  const programming = await ensureProgramTree(
    academics,
    admin,
    "programming-digital-skills",
    "प्रोग्रामिङ र डिजिटल सीप",
    "Programming, Web Dev & Digital Skills",
    "Open-2082",
    PROGRAMMING_NODES,
    stats,
  );
  const entrance = await ensureProgramTree(
    academics,
    admin,
    "nepal-entrance-loksewa",
    "प्रवेश परीक्षा, लोकसेवा र जीवनोपयोगी सीप",
    "Nepal Entrance, Loksewa & Practical Skills",
    "Open-2082",
    ENTRANCE_NODES,
    stats,
  );
  return { foundations, english, programming, entrance };
}

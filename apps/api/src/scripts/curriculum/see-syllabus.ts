import type { NodeKind } from "@elearning/contracts";
import type { AuthUser } from "../../lib/auth.js";
import type { AcademicsService } from "../../modules/academics/service.js";
import { ensureNode, type SeedStats } from "./helpers.js";

export interface SyllabusNodeDef {
  code: string;
  kind: NodeKind;
  parentCode: string | null;
  titleNe: string;
  titleEn: string;
}

export interface SeeSyllabusResult {
  programId: string;
  curriculumId: string;
  nodes: Map<string, string>;
}

const COMPULSORY_MATHS = "compulsory-mathematics";
const SCIENCE_TECH = "science-technology";
const COMPULSORY_ENGLISH = "compulsory-english";
const COMPULSORY_NEPALI = "compulsory-nepali";
const SOCIAL_STUDIES = "social-studies";
const OPTIONAL_MATHS = "optional-mathematics";
const OPTIONAL_ECONOMICS = "optional-economics";
const OPTIONAL_ACCOUNT = "optional-account";
const COMPUTER_SCIENCE = "computer-science";

/**
 * Official CDC Secondary Education Curriculum (SEE Grade 10, CDC-2078/2080) node tree covering
 * all 9 subjects and their complete unit/chapter structures in Nepali and English.
 * Preserves existing demo codes (`compulsory-mathematics-sets*`, `compulsory-mathematics-compound-interest`,
 * `science-technology-force`) so existing links and E2E flows remain untouched.
 */
export const SEE_SYLLABUS_NODES: SyllabusNodeDef[] = [
  // 1. Compulsory Mathematics (14 CDC chapters; Sets keeps its 3 existing sub-topics)
  {
    code: COMPULSORY_MATHS,
    parentCode: null,
    kind: "subject",
    titleNe: "अनिवार्य गणित",
    titleEn: "Compulsory Mathematics",
  },
  {
    code: `${COMPULSORY_MATHS}-sets`,
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "समूह",
    titleEn: "Sets",
  },
  {
    code: `${COMPULSORY_MATHS}-sets-venn-diagrams`,
    parentCode: `${COMPULSORY_MATHS}-sets`,
    kind: "topic",
    titleNe: "भेन चित्र",
    titleEn: "Venn diagrams",
  },
  {
    code: `${COMPULSORY_MATHS}-sets-two-sets`,
    parentCode: `${COMPULSORY_MATHS}-sets`,
    kind: "topic",
    titleNe: "दुई समूहका समस्या",
    titleEn: "Problems with two sets",
  },
  {
    code: `${COMPULSORY_MATHS}-sets-three-sets`,
    parentCode: `${COMPULSORY_MATHS}-sets`,
    kind: "topic",
    titleNe: "तीन समूहका समस्या",
    titleEn: "Problems with three sets",
  },
  {
    code: `${COMPULSORY_MATHS}-compound-interest`,
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "चक्रवृद्धि ब्याज",
    titleEn: "Compound Interest",
  },
  {
    code: "math-03-growth-depreciation",
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "जनसङ्ख्या वृद्धि र ह्रास",
    titleEn: "Population Growth & Depreciation",
  },
  {
    code: "math-04-currency-exchange",
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "मुद्रा र विनिमय दर",
    titleEn: "Currency & Exchange Rate",
  },
  {
    code: "math-05-mensuration",
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "क्षेत्रफल र आयतन",
    titleEn: "Area & Volume (Mensuration)",
  },
  {
    code: "math-06-sequence-series",
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "अनुक्रम र श्रेणी",
    titleEn: "Sequence & Series",
  },
  {
    code: "math-07-quadratic-equations",
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "वर्ग समीकरण",
    titleEn: "Quadratic Equations",
  },
  {
    code: "math-08-algebraic-fractions",
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "बीजीय भिन्न",
    titleEn: "Algebraic Fractions",
  },
  {
    code: "math-09-indices",
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "घाताङ्क",
    titleEn: "Indices",
  },
  {
    code: "math-10-triangles-quads",
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "त्रिभुज र चतुर्भुज",
    titleEn: "Triangles & Quadrilaterals",
  },
  {
    code: "math-11-construction",
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "रचना",
    titleEn: "Geometric Construction",
  },
  {
    code: "math-12-circles",
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "वृत्त",
    titleEn: "Circles",
  },
  {
    code: "math-13-trigonometry",
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "त्रिकोणमिति (उचाइ र दूरी)",
    titleEn: "Trigonometry (Height & Distance)",
  },
  {
    code: "math-14-statistics",
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "तथ्याङ्कशास्त्र",
    titleEn: "Statistics",
  },
  {
    code: "math-15-probability",
    parentCode: COMPULSORY_MATHS,
    kind: "chapter",
    titleNe: "सम्भाव्यता",
    titleEn: "Probability",
  },

  // 2. Science and Technology (19 official CDC units; Unit 7 keeps existing code `science-technology-force`)
  {
    code: SCIENCE_TECH,
    parentCode: null,
    kind: "subject",
    titleNe: "विज्ञान तथा प्रविधि",
    titleEn: "Science and Technology",
  },
  {
    code: "sci-01-scientific-learning",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ १: वैज्ञानिक सिकाइ",
    titleEn: "Unit 1: Scientific Learning",
  },
  {
    code: "sci-02-classification",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ २: सजीवहरूको वर्गीकरण",
    titleEn: "Unit 2: Classification of Living Beings",
  },
  {
    code: "sci-03-honey-bee",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ ३: माहुरीको जीवनचक्र",
    titleEn: "Unit 3: Life Cycle of Honey Bee",
  },
  {
    code: "sci-04-heredity",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ ४: वंशाणुगत",
    titleEn: "Unit 4: Heredity",
  },
  {
    code: "sci-05-life-process",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ ५: शारीरिक संरचना र जीवन प्रक्रिया",
    titleEn: "Unit 5: Physiological Structure & Life Process",
  },
  {
    code: "sci-06-nature-environment",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ ६: प्रकृति र वातावरण",
    titleEn: "Unit 6: Nature and the Environment",
  },
  {
    code: `${SCIENCE_TECH}-force`,
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ ७: बल र चाल (गुरुत्वाकर्षण)",
    titleEn: "Unit 7: Force, Motion & Gravitation",
  },
  {
    code: "sci-08-pressure",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ ८: चाप",
    titleEn: "Unit 8: Pressure",
  },
  {
    code: "sci-09-heat",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ ९: ताप",
    titleEn: "Unit 9: Heat",
  },
  {
    code: "sci-10-wave-light",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ १०: तरङ्ग र प्रकाश",
    titleEn: "Unit 10: Wave and Light",
  },
  {
    code: "sci-11-electricity-magnetism",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ ११: विद्युत् र चुम्बकत्व",
    titleEn: "Unit 11: Current Electricity & Magnetism",
  },
  {
    code: "sci-12-universe",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ १२: ब्रह्माण्ड",
    titleEn: "Unit 12: The Universe",
  },
  {
    code: "sci-13-ict",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ १३: सूचना तथा सञ्चार प्रविधि",
    titleEn: "Unit 13: Information & Communication Tech",
  },
  {
    code: "sci-14-elements",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ १४: तत्वहरूको वर्गीकरण",
    titleEn: "Unit 14: Classification of Elements",
  },
  {
    code: "sci-15-chemical-reactions",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ १५: रासायनिक प्रतिक्रिया",
    titleEn: "Unit 15: Chemical Reactions",
  },
  {
    code: "sci-16-gases",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ १६: केही ग्यासहरू",
    titleEn: "Unit 16: Some Gases",
  },
  {
    code: "sci-17-metals",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ १७: धातुहरू",
    titleEn: "Unit 17: Metals",
  },
  {
    code: "sci-18-hydrocarbons",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ १८: हाइड्रोकार्बन र यसका यौगिकहरू",
    titleEn: "Unit 18: Hydrocarbons & Its Compounds",
  },
  {
    code: "sci-19-daily-chemicals",
    parentCode: SCIENCE_TECH,
    kind: "chapter",
    titleNe: "एकाइ १९: दैनिक जीवनमा प्रयोग हुने रसायनहरू",
    titleEn: "Unit 19: Chemicals Used in Daily Life",
  },

  // 3. Compulsory English (18 CDC units)
  {
    code: COMPULSORY_ENGLISH,
    parentCode: null,
    kind: "subject",
    titleNe: "अनिवार्य अङ्ग्रेजी",
    titleEn: "Compulsory English",
  },
  {
    code: "eng-01-current-affairs",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ १: समसामयिक विषय र मुद्दा",
    titleEn: "Unit 1: Current Affairs & Issues",
  },
  {
    code: "eng-02-festivals",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ २: चाडपर्व र उत्सव",
    titleEn: "Unit 2: Festivals & Celebrations",
  },
  {
    code: "eng-03-health-wellness",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ ३: स्वास्थ्य र तन्दुरुस्ती",
    titleEn: "Unit 3: Health & Wellness",
  },
  {
    code: "eng-04-work-leisure",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ ४: काम र फुर्सद",
    titleEn: "Unit 4: Work & Leisure",
  },
  {
    code: "eng-05-science-experiment",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ ५: विज्ञान र प्रयोग",
    titleEn: "Unit 5: Science & Experiment",
  },
  {
    code: "eng-06-food-cuisine",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ ६: खाना र परिकार",
    titleEn: "Unit 6: Food & Cuisine",
  },
  {
    code: "eng-07-cyber-security",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ ७: साइबर सुरक्षा",
    titleEn: "Unit 7: Cyber Security",
  },
  {
    code: "eng-08-hobbies-interests",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ ८: रुचि र सोख",
    titleEn: "Unit 8: Hobbies & Interests",
  },
  {
    code: "eng-09-history-culture",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ ९: इतिहास र संस्कृति",
    titleEn: "Unit 9: History & Culture",
  },
  {
    code: "eng-10-games-sports",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ १०: खेलकुद",
    titleEn: "Unit 10: Games & Sports",
  },
  {
    code: "eng-11-ethics-morality",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ ११: नैतिकता र आचरण",
    titleEn: "Unit 11: Ethics & Morality",
  },
  {
    code: "eng-12-nature-development",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ १२: प्रकृति र विकास",
    titleEn: "Unit 12: Nature & Development",
  },
  {
    code: "eng-13-globalization",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ १३: भूमण्डलीकरण र बसाइँसराइ",
    titleEn: "Unit 13: Globalization & Migration",
  },
  {
    code: "eng-14-travel-adventure",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ १४: यात्रा र साहसिक कार्य",
    titleEn: "Unit 14: Travel & Adventure",
  },
  {
    code: "eng-15-people-places",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ १५: व्यक्ति र स्थान",
    titleEn: "Unit 15: People & Places",
  },
  {
    code: "eng-16-success-celebration",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ १६: सफलता र उत्सव",
    titleEn: "Unit 16: Success & Celebration",
  },
  {
    code: "eng-17-countries-towns",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ १७: देश र सहरहरू",
    titleEn: "Unit 17: Countries & Towns",
  },
  {
    code: "eng-18-media-entertainment",
    parentCode: COMPULSORY_ENGLISH,
    kind: "chapter",
    titleNe: "एकाइ १८: सञ्चार र मनोरञ्जन",
    titleEn: "Unit 18: Media & Entertainment",
  },

  // 4. Compulsory Nepali (16 CDC units)
  {
    code: COMPULSORY_NEPALI,
    parentCode: null,
    kind: "subject",
    titleNe: "अनिवार्य नेपाली",
    titleEn: "Compulsory Nepali",
  },
  {
    code: "nep-01-ujyalo-yatra",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ १: उज्यालो यात्रा",
    titleEn: "Lesson 1: Ujyalo Yatra (Poem)",
  },
  {
    code: "nep-02-ghargajdo",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ २: घरझगडा",
    titleEn: "Lesson 2: Gharjhagada (Story)",
  },
  {
    code: "nep-03-chikitsa-bigyan",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ ३: चिकित्सा विज्ञान र आयुर्वेद",
    titleEn: "Lesson 3: Medical Science & Ayurveda",
  },
  {
    code: "nep-04-yesto-kahilai-nahos",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ ४: यस्तो कहिल्यै नहोस्",
    titleEn: "Lesson 4: Yesto Kahilai Nahos",
  },
  {
    code: "nep-05-laxmi-prasad",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ ५: लक्ष्मीप्रसाद देवकोटा",
    titleEn: "Lesson 5: Laxmi Prasad Devkota",
  },
  {
    code: "nep-06-adhikar-thulo-ki-kartavya",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ ६: अधिकार ठुलो कि कर्तव्य ठुलो ?",
    titleEn: "Lesson 6: Rights vs Duties (Debate)",
  },
  {
    code: "nep-07-satru",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ ७: शत्रु",
    titleEn: "Lesson 7: Shatru (Story)",
  },
  {
    code: "nep-08-nepali-hamro-shram",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ ८: नेपाली हाम्रो श्रम र सिप",
    titleEn: "Lesson 8: Nepali Labour & Skill",
  },
  {
    code: "nep-09-mero-desh-ko-shiksha",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ ९: मेरो देशको शिक्षा",
    titleEn: "Lesson 9: Education of My Country",
  },
  {
    code: "nep-10-byabasayik-chithi",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ १०: व्यावसायिक चिठी",
    titleEn: "Lesson 10: Business Letters",
  },
  {
    code: "nep-11-kartavya",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ ११: कर्तव्य",
    titleEn: "Lesson 11: Kartavya (Duty)",
  },
  {
    code: "nep-12-pablo-picasso",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ १२: पाब्लो पिकासो",
    titleEn: "Lesson 12: Pablo Picasso (Biography)",
  },
  {
    code: "nep-13-pakhnau",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ १३: पखनाऊ",
    titleEn: "Lesson 13: Pakhnau (Play)",
  },
  {
    code: "nep-14-ghar-ko-maya",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ १४: घरको माया",
    titleEn: "Lesson 14: Love for Home",
  },
  {
    code: "nep-15-gau-mathi-euta-kabita",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ १५: गाउँमाथि एउटा कविता",
    titleEn: "Lesson 15: A Poem Over the Village",
  },
  {
    code: "nep-16-aayam",
    parentCode: COMPULSORY_NEPALI,
    kind: "chapter",
    titleNe: "पाठ १६: आयाम (व्याकरण र रचना)",
    titleEn: "Lesson 16: Dimensions & Grammar",
  },

  // 5. Social Studies (9 CDC units summarizing the 72 lessons)
  {
    code: SOCIAL_STUDIES,
    parentCode: null,
    kind: "subject",
    titleNe: "सामाजिक अध्ययन",
    titleEn: "Social Studies",
  },
  {
    code: "soc-01-we-and-society",
    parentCode: SOCIAL_STUDIES,
    kind: "chapter",
    titleNe: "एकाइ १: हामी र हाम्रो समाज",
    titleEn: "Unit 1: We and Our Society",
  },
  {
    code: "soc-02-development",
    parentCode: SOCIAL_STUDIES,
    kind: "chapter",
    titleNe: "एकाइ २: विकास र विकासका पूर्वाधार",
    titleEn: "Unit 2: Development & Infrastructure",
  },
  {
    code: "soc-03-tradition-values",
    parentCode: SOCIAL_STUDIES,
    kind: "chapter",
    titleNe: "एकाइ ३: हाम्रा सामाजिक मूल्य र मान्यता",
    titleEn: "Unit 3: Our Social Values & Norms",
  },
  {
    code: "soc-04-social-problems",
    parentCode: SOCIAL_STUDIES,
    kind: "chapter",
    titleNe: "एकाइ ४: सामाजिक समस्या र समाधान",
    titleEn: "Unit 4: Social Problems & Solutions",
  },
  {
    code: "soc-05-civic-sense",
    parentCode: SOCIAL_STUDIES,
    kind: "chapter",
    titleNe: "एकाइ ५: नागरिक चेतना",
    titleEn: "Unit 5: Civic Awareness & Constitution",
  },
  {
    code: "soc-06-our-earth",
    parentCode: SOCIAL_STUDIES,
    kind: "chapter",
    titleNe: "एकाइ ६: हाम्रो पृथ्वी",
    titleEn: "Unit 6: Our Earth & Geography",
  },
  {
    code: "soc-07-our-past",
    parentCode: SOCIAL_STUDIES,
    kind: "chapter",
    titleNe: "एकाइ ७: हाम्रो विगत",
    titleEn: "Unit 7: Our Past & History of Nepal",
  },
  {
    code: "soc-08-economic-activities",
    parentCode: SOCIAL_STUDIES,
    kind: "chapter",
    titleNe: "एकाइ ८: आर्थिक क्रियाकलाप",
    titleEn: "Unit 8: Economic Activities",
  },
  {
    code: "soc-09-international-relations",
    parentCode: SOCIAL_STUDIES,
    kind: "chapter",
    titleNe: "एकाइ ९: अन्तर्राष्ट्रिय सम्बन्ध र सहयोग",
    titleEn: "Unit 9: International Relations & Co-op",
  },

  // 6. Optional Mathematics (8 CDC units)
  {
    code: OPTIONAL_MATHS,
    parentCode: null,
    kind: "subject",
    titleNe: "ऐच्छिक गणित",
    titleEn: "Optional Mathematics",
  },
  {
    code: "optm-01-algebra",
    parentCode: OPTIONAL_MATHS,
    kind: "chapter",
    titleNe: "एकाइ १: बीजगणित (फलन, बहुपद, रेखीय योजना)",
    titleEn: "Unit 1: Algebra (Functions, Polynomials, LP)",
  },
  {
    code: "optm-02-continuity",
    parentCode: OPTIONAL_MATHS,
    kind: "chapter",
    titleNe: "एकाइ २: सीमा र निरन्तरता",
    titleEn: "Unit 2: Limits & Continuity",
  },
  {
    code: "optm-03-matrix",
    parentCode: OPTIONAL_MATHS,
    kind: "chapter",
    titleNe: "एकाइ ३: म्याट्रिक्स र क्र्यामरको नियम",
    titleEn: "Unit 3: Matrices & Cramer's Rule",
  },
  {
    code: "optm-04-coordinate-geometry",
    parentCode: OPTIONAL_MATHS,
    kind: "chapter",
    titleNe: "एकाइ ४: निर्देशाङ्क ज्यामिति",
    titleEn: "Unit 4: Coordinate Geometry",
  },
  {
    code: "optm-05-trigonometry",
    parentCode: OPTIONAL_MATHS,
    kind: "chapter",
    titleNe: "एकाइ ५: त्रिकोणमिति",
    titleEn: "Unit 5: Trigonometry",
  },
  {
    code: "optm-06-vectors",
    parentCode: OPTIONAL_MATHS,
    kind: "chapter",
    titleNe: "एकाइ ६: भेक्टर",
    titleEn: "Unit 6: Vectors",
  },
  {
    code: "optm-07-transformation",
    parentCode: OPTIONAL_MATHS,
    kind: "chapter",
    titleNe: "एकाइ ७: रूपान्तरण",
    titleEn: "Unit 7: Transformation",
  },
  {
    code: "optm-08-statistics",
    parentCode: OPTIONAL_MATHS,
    kind: "chapter",
    titleNe: "एकाइ ८: तथ्याङ्कशास्त्र (प्रसरण र विचलन)",
    titleEn: "Unit 8: Statistics (Quartiles & Deviation)",
  },

  // 7. Optional Economics (6 CDC units covering 16 chapters)
  {
    code: OPTIONAL_ECONOMICS,
    parentCode: null,
    kind: "subject",
    titleNe: "ऐच्छिक अर्थशास्त्र",
    titleEn: "Optional Economics",
  },
  {
    code: "econ-01-basic-concepts",
    parentCode: OPTIONAL_ECONOMICS,
    kind: "chapter",
    titleNe: "एकाइ १: अर्थशास्त्रका आधारभूत अवधारणा",
    titleEn: "Unit 1: Basic Concepts & Resource Allocation",
  },
  {
    code: "econ-02-microeconomics",
    parentCode: OPTIONAL_ECONOMICS,
    kind: "chapter",
    titleNe: "एकाइ २: सूक्ष्म अर्थशास्त्र (आम्दानी र लागत)",
    titleEn: "Unit 2: Microeconomics (Revenue, Cost & Market)",
  },
  {
    code: "econ-03-macroeconomics",
    parentCode: OPTIONAL_ECONOMICS,
    kind: "chapter",
    titleNe: "एकाइ ३: समष्टिगत अर्थशास्त्र र सरकारी वित्त",
    titleEn: "Unit 3: Macroeconomics, Public Finance & Trade",
  },
  {
    code: "econ-04-development",
    parentCode: OPTIONAL_ECONOMICS,
    kind: "chapter",
    titleNe: "एकाइ ४: विकास अर्थशास्त्र",
    titleEn: "Unit 4: Development Economics",
  },
  {
    code: "econ-05-nepal-economy",
    parentCode: OPTIONAL_ECONOMICS,
    kind: "chapter",
    titleNe: "एकाइ ५: नेपालको अर्थतन्त्र",
    titleEn: "Unit 5: Economy of Nepal (Agri, Industry, Tourism)",
  },
  {
    code: "econ-06-quantitative",
    parentCode: OPTIONAL_ECONOMICS,
    kind: "chapter",
    titleNe: "एकाइ ६: अर्थशास्त्रमा परिमाणात्मक प्रविधि",
    titleEn: "Unit 6: Quantitative Techniques & Central Tendency",
  },

  // 8. Optional Office Management & Accountancy (16 CDC chapters)
  {
    code: OPTIONAL_ACCOUNT,
    parentCode: null,
    kind: "subject",
    titleNe: "कार्यालय सञ्चालन र लेखा",
    titleEn: "Office Management & Accountancy",
  },
  {
    code: "acc-01-office-management",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय १: कार्यालय व्यवस्थापन र कार्यविधि",
    titleEn: "Ch 1: Office Management & Procedure",
  },
  {
    code: "acc-02-filing-indexing",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय २: फाइलिङ र अनुक्रमणिका",
    titleEn: "Ch 2: Filing & Indexing",
  },
  {
    code: "acc-03-bank-insurance",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय ३: बैंक, बिमा र वित्तीय संस्था",
    titleEn: "Ch 3: Bank, Insurance & Financial Institutions",
  },
  {
    code: "acc-04-tax",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय ४: करको परिचय",
    titleEn: "Ch 4: Introduction to Tax",
  },
  {
    code: "acc-05-business-accounting",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय ५: व्यावसायिक लेखा",
    titleEn: "Ch 5: Business Accounting",
  },
  {
    code: "acc-06-bank-reconciliation",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय ६: बैंक हिसाब मिलान विवरण",
    titleEn: "Ch 6: Bank Reconciliation Statement",
  },
  {
    code: "acc-07-accounting-errors",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय ७: लेखा त्रुटिहरू र सच्याइ",
    titleEn: "Ch 7: Accounting Errors & Rectification",
  },
  {
    code: "acc-08-final-accounts",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय ८: अन्तिम खाता",
    titleEn: "Ch 8: Final Accounts",
  },
  {
    code: "acc-09-govt-accounting",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय ९: नेपालको सरकारी लेखा प्रणाली",
    titleEn: "Ch 9: Government Accounting System of Nepal",
  },
  {
    code: "acc-10-revenue-accounting",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय १०: राजस्व लेखा",
    titleEn: "Ch 10: Revenue Accounting",
  },
  {
    code: "acc-11-expenditure-accounting",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय ११: सरकारी खर्चको लेखा",
    titleEn: "Ch 11: Government Expenditure Accounting",
  },
  {
    code: "acc-12-store-accounting",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय १२: जिन्सी लेखा",
    titleEn: "Ch 12: Store Accounting",
  },
  {
    code: "acc-13-fund-retention",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय १३: कोष र धरौटी लेखा",
    titleEn: "Ch 13: Fund & Retention Accounting",
  },
  {
    code: "acc-14-audit",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय १४: आन्तरिक नियन्त्रण र लेखापरीक्षण",
    titleEn: "Ch 14: Internal Control & Auditing",
  },
  {
    code: "acc-15-govt-agencies",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय १५: सरकारी लेखा प्रणालीका निकायहरू",
    titleEn: "Ch 15: Agencies in Government Accounting",
  },
  {
    code: "acc-16-it-accounting",
    parentCode: OPTIONAL_ACCOUNT,
    kind: "chapter",
    titleNe: "अध्याय १६: लेखामा सूचना प्रविधि",
    titleEn: "Ch 16: IT in Office & Accounting",
  },

  // 9. Computer Science (10 CDC units)
  {
    code: COMPUTER_SCIENCE,
    parentCode: null,
    kind: "subject",
    titleNe: "कम्प्युटर विज्ञान",
    titleEn: "Computer Science",
  },
  {
    code: "comp-1-1-networking",
    parentCode: COMPUTER_SCIENCE,
    kind: "chapter",
    titleNe: "एकाइ १.१: कम्प्युटर नेटवर्क र दूरसञ्चार",
    titleEn: "Unit 1.1: Networking & Telecommunication",
  },
  {
    code: "comp-1-2-ict-ethics",
    parentCode: COMPUTER_SCIENCE,
    kind: "chapter",
    titleNe: "एकाइ १.२: आईसीटीमा नैतिक र सामाजिक मुद्दा",
    titleEn: "Unit 1.2: Ethical & Social Issues in ICT",
  },
  {
    code: "comp-1-3-security",
    parentCode: COMPUTER_SCIENCE,
    kind: "chapter",
    titleNe: "एकाइ १.३: कम्प्युटर सुरक्षा",
    titleEn: "Unit 1.3: Computer Security",
  },
  {
    code: "comp-1-4-ecommerce",
    parentCode: COMPUTER_SCIENCE,
    kind: "chapter",
    titleNe: "एकाइ १.४: ई-कमर्स",
    titleEn: "Unit 1.4: E-Commerce",
  },
  {
    code: "comp-1-5-contemporary-tech",
    parentCode: COMPUTER_SCIENCE,
    kind: "chapter",
    titleNe: "एकाइ १.५: समकालीन प्रविधि (AI, Cloud, IoT)",
    titleEn: "Unit 1.5: Contemporary Technology",
  },
  {
    code: "comp-1-6-number-system",
    parentCode: COMPUTER_SCIENCE,
    kind: "chapter",
    titleNe: "एकाइ १.६: अङ्क प्रणाली (Number System)",
    titleEn: "Unit 1.6: Number System",
  },
  {
    code: "comp-2-1-dbms",
    parentCode: COMPUTER_SCIENCE,
    kind: "chapter",
    titleNe: "एकाइ २.१: डाटाबेस व्यवस्थापन प्रणाली (DBMS)",
    titleEn: "Unit 2.1: Database Management System",
  },
  {
    code: "comp-3-1-qbasic",
    parentCode: COMPUTER_SCIENCE,
    kind: "chapter",
    titleNe: "एकाइ ३.१: QBASIC प्रोग्रामिङ समीक्षा",
    titleEn: "Unit 3.1: Programming in QBASIC",
  },
  {
    code: "comp-3-2-modular",
    parentCode: COMPUTER_SCIENCE,
    kind: "chapter",
    titleNe: "एकाइ ३.२: मोड्युलर प्रोग्रामिङ (SUB/FUNCTION)",
    titleEn: "Unit 3.2: Modular Programming in QBASIC",
  },
  {
    code: "comp-3-3-file-handling",
    parentCode: COMPUTER_SCIENCE,
    kind: "chapter",
    titleNe: "एकाइ ३.३: QBASIC मा फाइल ह्यान्डलिङ",
    titleEn: "Unit 3.3: File Handling in QBASIC",
  },

  // 10–11. Optional Health & Physical Education and Population Education (complete chapters, D-152)
  {
    code: "health-physical-education",
    parentCode: null,
    kind: "subject",
    titleNe: "स्वास्थ्य तथा शारीरिक शिक्षा",
    titleEn: "Health and Physical Education",
  },
  {
    code: "hpe-01-body-fitness",
    parentCode: "health-physical-education",
    kind: "chapter",
    titleNe: "एकाइ १: मानव शरीर प्रणाली र शारीरिक तन्दुरुस्ती",
    titleEn: "Unit 1: Human Body Systems & Physical Fitness",
  },
  {
    code: "hpe-02-nutrition-diseases",
    parentCode: "health-physical-education",
    kind: "chapter",
    titleNe: "एकाइ २: सन्तुलित पोषण र सर्ने/नसर्ने रोग नियन्त्रण",
    titleEn: "Unit 2: Balanced Nutrition & Disease Prevention",
  },
  {
    code: "hpe-03-first-aid-safety",
    parentCode: "health-physical-education",
    kind: "chapter",
    titleNe: "एकाइ ३: प्राथमिक उपचार, सुरक्षा र सामुदायिक स्वास्थ्य",
    titleEn: "Unit 3: First Aid, Safety & Community Health",
  },
  {
    code: "hpe-04-sports-yoga",
    parentCode: "health-physical-education",
    kind: "chapter",
    titleNe: "एकाइ ४: एथलेटिक्स, खेलकुद नियम र योगाभ्यास",
    titleEn: "Unit 4: Athletics, Sports Rules & Yoga Practice",
  },
  {
    code: "population-education",
    parentCode: null,
    kind: "subject",
    titleNe: "जनसङ्ख्या शिक्षा",
    titleEn: "Population Education",
  },
  {
    code: "pop-01-demography-indicators",
    parentCode: "population-education",
    kind: "chapter",
    titleNe: "एकाइ १: जनसाङ्ख्यिक सूचक र जनसङ्ख्या परिवर्तनका तत्वहरू",
    titleEn: "Unit 1: Demographic Indicators & Population Change",
  },
  {
    code: "pop-02-population-environment",
    parentCode: "population-education",
    kind: "chapter",
    titleNe: "एकाइ २: जनसङ्ख्या, वातावरण र दिगो विकास",
    titleEn: "Unit 2: Population, Environment & Sustainable Development",
  },
  {
    code: "pop-03-reproductive-health",
    parentCode: "population-education",
    kind: "chapter",
    titleNe: "एकाइ ३: किशोरावस्था, प्रजनन स्वास्थ्य र सुरक्षित मातृत्व",
    titleEn: "Unit 3: Adolescence, Reproductive Health & Safe Motherhood",
  },
  {
    code: "pop-04-population-management",
    parentCode: "population-education",
    kind: "chapter",
    titleNe: "एकाइ ४: जनसङ्ख्या व्यवस्थापन, बसाइँसराइ र गुणस्तरीय जीवन",
    titleEn: "Unit 4: Population Management, Migration & Quality of Life",
  },
];

export async function ensureSeeSyllabus(
  academics: AcademicsService,
  admin: AuthUser,
  stats: SeedStats,
): Promise<SeeSyllabusResult> {
  let program = (await academics.listPrograms()).find((p) => p.code === "see-grade-10");
  program ??= await academics.createProgram(admin.id, {
    code: "see-grade-10",
    nameNe: "एसईई कक्षा १०",
    nameEn: "SEE Grade 10",
  });

  const curricula = await academics.listCurricula(program.id);
  let curriculum = curricula.find((c) => c.status === "active") ?? curricula[0];
  curriculum ??= await academics.createCurriculum(admin.id, program.id, { versionLabel: "CDC-2078" });
  if (curriculum.status !== "active") {
    curriculum = await academics.activateCurriculum(admin.id, curriculum.id);
  }

  const nodes = new Map<string, string>();
  for (const def of SEE_SYLLABUS_NODES) {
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

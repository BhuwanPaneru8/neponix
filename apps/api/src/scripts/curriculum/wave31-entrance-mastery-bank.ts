import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

/**
 * Wave 31 — Entrance & Loksewa Mastery Bank (48 MCQs).
 * 16 IOE (Physics/Chem/Maths/English), 16 CEE (Zoo/Bot/Physics/Chem/MAT),
 * 8 Loksewa (GK & IQ), and 8 CMAT / BSc CSIT (Quant, Verbal, Logic).
 * Balanced 16 Easy (1-2), 16 Medium (3), 16 Hard (4-5) and 12 each across a/b/c/d.
 */
export const WAVE31_ENTRANCE_MASTERY_QUESTIONS: BankQuestionSpec[] = [
  // ── IOE BE Engineering Mastery (16 MCQs) ──────────────────────────────────
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Mastery Phys 01: Angular Momentum Dimension & Unit",
    difficulty: 1,
    marks: 1,
    tags: ["ioe", "physics", "units"],
    ne: "कोणीय संवेग (Angular momentum $L = I\\omega$) को SI एकाइ कुन हो ?",
    en: "What is the SI unit of **angular momentum** ($L = I\\omega$)?",
    options: [
      {
        id: "a",
        ne: "$\\text{kg}\\cdot\\text{m}^2\\text{/s}$ ($\\text{J}\\cdot\\text{s}$)",
        en: "$\\text{kg}\\cdot\\text{m}^2\\text{/s}$ ($\\text{J}\\cdot\\text{s}$)",
      },
      { id: "b", ne: "$\\text{kg}\\cdot\\text{m/s}$", en: "$\\text{kg}\\cdot\\text{m/s}$" },
      { id: "c", ne: "$\\text{N}\\cdot\\text{m}$", en: "$\\text{N}\\cdot\\text{m}$" },
      {
        id: "d",
        ne: "$\\text{kg}\\cdot\\text{m}^2\\text{/s}^2$",
        en: "$\\text{kg}\\cdot\\text{m}^2\\text{/s}^2$",
      },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$\\text{kg}\\cdot\\text{m/s}$ त रेखीय संवेग (Linear momentum $p$) को एकाइ हो।",
        en: "kg·m/s is linear momentum.",
      },
      c: {
        ne: "$\\text{N}\\cdot\\text{m}$ बल आघूर्ण (Torque) र जुल कार्यको एकाइ हो।",
        en: "N·m is torque / Joule.",
      },
    },
    explanation: {
      ne: "$L = mvr \\implies \\text{kg}\\cdot(\\text{m/s})\\cdot\\text{m} = \\text{kg}\\cdot\\text{m}^2/\\text{s} = \\text{J}\\cdot\\text{s}$।",
      en: "$[L] = [m][v][r] = \\text{kg}\\cdot\\text{m}^2/\\text{s} = \\text{J}\\cdot\\text{s}$.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Mastery Phys 02: Venturimeter & Bernoulli Dynamic Pressure",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "physics", "fluids"],
    ne: "क्षैतिज पाइपको साँघुरो भाग (Throat) मा तरलको वेग बढ्दा बरनौलीको प्रमेय अनुसार स्थैतिक चाप (Static pressure) मा के परिवर्तन आउँछ ?",
    en: "When an incompressible fluid enters a narrower constriction in a horizontal pipe, Bernoulli's principle states that **static pressure**:",
    options: [
      { id: "a", ne: "बढ्छ (Increases)", en: "Increases" },
      { id: "b", ne: "घट्छ (Decreases)", en: "Decreases" },
      { id: "c", ne: "स्थिर रहन्छ", en: "Remains constant" },
      { id: "d", ne: "शून्य हुन्छ", en: "Becomes zero" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "निरन्तरता समीकरण ($A_1 v_1 = A_2 v_2$) ले वेग बढाउँछ, र $P + \\frac{1}{2}\\rho v^2 = \\text{constant}$ ले चाप घटाउँछ।",
        en: "Higher dynamic pressure (½ρv²) lowers static pressure P.",
      },
      c: {
        ne: "गतिज ऊर्जा बढ्दा कुल ऊर्जा स्थिर राख्न चाप घट्नैपर्छ।",
        en: "Pressure must drop so total head stays constant.",
      },
    },
    explanation: {
      ne: "$P + \\frac{1}{2}\\rho v^2 = \\text{constant}$ अनुसार साँघुरो ठाउँमा वेग $v$ बढ्दा चाप **$P$ घट्छ**।",
      en: "Horizontal Bernoulli's law $P + \\frac{1}{2}\\rho v^2 = \\text{const}$ implies higher speed → lower static pressure.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Mastery Phys 03: Biot-Savart Field at Circular Coil Centre",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "physics", "magnetism"],
    ne: "अर्धव्यास $r$ र $N$ फेरा भएको वृत्ताकार कुण्डलीमा $I$ धारा बग्दा यसको **केन्द्रमा** उत्पन्न चुम्बकीय क्षेत्र $B$ कति हुन्छ ?",
    en: "A circular coil of $N$ turns and radius $r$ carries steady current $I$. The magnetic field $B$ at its **centre** is:",
    options: [
      { id: "a", ne: "$\\frac{\\mu_0 I}{2\\pi r}$", en: "$\\frac{\\mu_0 I}{2\\pi r}$" },
      { id: "b", ne: "$\\frac{\\mu_0 N I}{4\\pi r}$", en: "$\\frac{\\mu_0 N I}{4\\pi r}$" },
      { id: "c", ne: "$\\frac{\\mu_0 N I}{2r}$", en: "$\\frac{\\mu_0 N I}{2r}$" },
      { id: "d", ne: "$\\mu_0 N I r$", en: "$\\mu_0 N I r$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$\\frac{\\mu_0 I}{2\\pi r}$ त अनन्त लामो **सिधा तार** बाट $r$ दूरीको क्षेत्र हो।",
        en: "μ₀I/(2πr) is for a long straight wire, where π remains.",
      },
      b: {
        ne: "एक अर्धवृत्त ($\\pi$ रेडियन) मा पो $4r$ तल आउँछ; पूर्ण वृत्तमा $2r$ हुन्छ।",
        en: "For full 2π angle, 2π/(4π) cancels π leaving 2r in denominator.",
      },
    },
    explanation: {
      ne: "बायो–साभार नियम समाकलन गर्दा पूर्ण वृत्ताकार लुपको केन्द्रमा $B = \\frac{\\mu_0 N I}{2r}$ प्राप्त हुन्छ।",
      en: "Integrating Biot-Savart around $2\\pi$ gives $B = \\frac{\\mu_0 N I}{2r}$.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Mastery Phys 04: Brewster Polarizing Angle Condition",
    difficulty: 5,
    marks: 1,
    tags: ["ioe", "physics", "optics"],
    ne: "कुनै पारदर्शी माध्यम (अपवर्तनाङ्क $\\mu = \\sqrt{3}$) मा परावर्तित प्रकाश पूर्ण रूपमा समतल ध्रुवीकृत (**Plane polarized**) हुन **ब्रुस्टर कोण ($i_p$)** कति हुनुपर्छ ?",
    en: "What is the **Brewster (polarizing) angle $i_p$** for glass of refractive index $\\mu = \\sqrt{3}$?",
    options: [
      { id: "a", ne: "$30^\\circ$", en: "$30^\\circ$" },
      { id: "b", ne: "$45^\\circ$", en: "$45^\\circ$" },
      { id: "c", ne: "$53^\\circ$", en: "$53^\\circ$" },
      { id: "d", ne: "$60^\\circ$", en: "$60^\\circ$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$\\tan 30^\\circ = 1/\\sqrt{3}$ हुन्छ, यहाँ $\\mu = \\sqrt{3}$ छ।",
        en: "tan 60° = √3, whereas tan 30° = 1/√3.",
      },
      b: { ne: "$45^\\circ$ मा अपवर्तनाङ्क $\\mu = 1$ हुन्छ।", en: "tan 45° = 1." },
    },
    explanation: {
      ne: "ब्रुस्टरको नियम $\\tan i_p = \\mu = \\sqrt{3} \\implies i_p = 60^\\circ$ (जहाँ परावर्तित र अपवर्तित किरण बीच $90^\\circ$ कोण हुन्छ)।",
      en: "Brewster's Law: $\\tan i_p = \\mu = \\sqrt{3} \\implies i_p = 60^\\circ$.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Mastery Chem 01: Strongest Hydrogen Bonding Pair",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "chemistry", "bonding"],
    ne: "निम्न हाइड्राइडहरूमध्ये अणुहरू बीच **सबैभन्दा बलियो अन्तरआणविक हाइड्रोजन बन्धन** कुनमा पाइन्छ ?",
    en: "Which hydride exhibits the **strongest hydrogen bonding** per molecule in liquid/condensed state?",
    options: [
      { id: "a", ne: "$\\text{HF}$", en: "$\\text{HF}$" },
      { id: "b", ne: "$\\text{HCl}$", en: "$\\text{HCl}$" },
      { id: "c", ne: "$\\text{HBr}$", en: "$\\text{HBr}$" },
      { id: "d", ne: "$\\text{CH}_4$", en: "$\\text{CH}_4$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "क्लोरिनको आकार ठूलो र विद्युत्ऋणात्मकता कम हुने भएकाले HCl मा सामान्य H-bonding हुँदैन।",
        en: "Cl is too large to form strong H-bonds like F, O, or N.",
      },
      d: {
        ne: "$\\text{CH}_4$ अध्रुवीय अणु हो, हाइड्रोजन बन्धन बन्दैन।",
        en: "CH4 is non-polar with only weak dispersion forces.",
      },
    },
    explanation: {
      ne: "फ्लोरिन ($F$) आवर्त तालिकाको **सबैभन्दा विद्युत्ऋणात्मक** तत्व (४.०) भएकाले $\\text{H}-\\text{F}\\cdots\\text{H}-\\text{F}$ बन्धन अत्यन्त बलियो हुन्छ।",
      en: "Fluorine's highest electronegativity makes individual $\\text{H}-\\text{F}$ hydrogen bonds strongest.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Mastery Chem 02: Ostwald Dilution Law Weak Acid Ionization",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "chemistry", "equilibrium"],
    ne: "कमजोर मोनोबेसिक अम्लको $0.1\\text{ M}$ घोलमा वियोजन मात्रा ($\\alpha$) $= 0.01$ छ भने अम्ल वियोजन स्थिराङ्क ($K_a \\approx c\\alpha^2$) कति हुन्छ ?",
    en: "A $0.1\\text{ M}$ weak acid is $1\\%$ ionized ($\\alpha = 0.01$). Estimate its acid dissociation constant $K_a$:",
    options: [
      { id: "a", ne: "$10^{-3}$", en: "$10^{-3}$" },
      { id: "b", ne: "$10^{-5}$", en: "$10^{-5}$" },
      { id: "c", ne: "$10^{-4}$", en: "$10^{-4}$" },
      { id: "d", ne: "$10^{-2}$", en: "$10^{-2}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$c\\alpha = 0.1 \\times 0.01 = 10^{-3}$ त $[\\text{H}^+]$ आयन सान्द्रता हो, $K_a$ मा $\\alpha^2$ हुन्छ।",
        en: "10⁻³ is [H⁺] = cα; remember Ka = cα².",
      },
      c: {
        ne: "$\\alpha = 10^{-2} \\implies \\alpha^2 = 10^{-4}$, र $0.1 \\times 10^{-4} = 10^{-5}$।",
        en: "0.1 × (0.01)² = 10⁻⁵.",
      },
    },
    explanation: {
      ne: "$K_a = c\\alpha^2 = 0.1 \\times (0.01)^2 = 10^{-1} \\times 10^{-4} = 10^{-5}$।",
      en: "By Ostwald dilution law, $K_a \\approx c\\alpha^2 = (0.1)(10^{-2})^2 = 10^{-5}$.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Mastery Chem 03: IUPAC Naming & Stereocentres Lactic Acid",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "chemistry", "isomerism"],
    ne: "ल्याक्टिक अम्ल ($\\text{CH}_3-\\text{CH(OH)}-\\text{COOH}$) ले प्रकाश सक्रियता (**Optical activity**) देखाउनुको मुख्य कारण के हो ?",
    en: "Why is **lactic acid** ($\\text{CH}_3-\\text{CH(OH)}-\\text{COOH}$) optically active?",
    options: [
      {
        id: "a",
        ne: "कार्बोक्सिल समूह ($-\\text{COOH}$) को उपस्थिति",
        en: "Presence of a carboxylic acid group",
      },
      { id: "b", ne: "ज्यामितीय *cis-trans* समावयवता", en: "Cis-trans geometric isomerism" },
      {
        id: "c",
        ne: "चार फरक समूह जोडिएको काइरल कार्बन (Chiral carbon / Asymmetric C-2)",
        en: "Presence of an asymmetric **chiral carbon** attached to four different groups",
      },
      { id: "d", ne: "दोहोरो बन्धन (C=C)", en: "Alkene double bond" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "प्रोपेनोइक अम्ल वा एसिटिक अम्लमा $-\\text{COOH}$ भए पनि काइरल केन्द्र नहुँदा प्रकाश सक्रिय हुँदैन।",
        en: "Acetic acid has -COOH yet is optically inactive.",
      },
      b: { ne: "ल्याक्टिक अम्लमा C=C द्विबन्ध छैन।", en: "No C=C double bond exists between sp³ carbons." },
    },
    explanation: {
      ne: "मध्य कार्बन (C-2) चार भिन्न समूहहरू (`-H`, `-OH`, `-CH3`, `-COOH`) सँग जोडिएकाले यो **काइरल (Chiral)** भई $d/l$ रूप दिन्छ।",
      en: "Carbon-2 binds four distinct groups (`H`, `OH`, `CH3`, `COOH`), forming non-superimposable enantiomers.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Mastery Chem 04: Grignard Reagent Synthesis of Secondary Alcohol",
    difficulty: 5,
    marks: 1,
    tags: ["ioe", "chemistry", "organic"],
    ne: "ग्रिग्नार्ड अभिकर्मक ($\\text{RMgX}$) सँग कुन कार्बोनिल यौगिकको प्रतिक्रिया र हाइड्रोलाइसिस गर्दा **सेकेन्डरी ($2^\\circ$) अल्कोहल** प्राप्त हुन्छ ?",
    en: "Which reactant converts a Grignard reagent ($\\text{RMgX}$), followed by acidic hydrolysis, into a **secondary ($2^\\circ$) alcohol**?",
    options: [
      { id: "a", ne: "फर्माल्डिहाइड ($\\text{HCHO}$)", en: "Formaldehyde ($\\text{HCHO}$)" },
      { id: "b", ne: "एसिटोन ($\\text{CH}_3\\text{COCH}_3$)", en: "Acetone ($\\text{CH}_3\\text{COCH}_3$)" },
      { id: "c", ne: "$\\text{CO}_2$ (सुख्खा बरफ)", en: "Carbon dioxide ($\\text{CO}_2$)" },
      {
        id: "d",
        ne: "एसिटाल्डिहाइड ($\\text{CH}_3\\text{CHO}$ — वा $\\text{HCHO}$ बाहेक अन्य एल्डिहाइड)",
        en: "Acetaldehyde ($\\text{CH}_3\\text{CHO}$) or any higher aldehyde",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "फर्माल्डिहाइडले सधैँ **प्राइमरी ($1^\\circ$) अल्कोहल** दिन्छ।",
        en: "HCHO yields primary (1°) alcohols.",
      },
      b: {
        ne: "किटोन ($\\text{CH}_3\\text{COCH}_3$) सँग प्रतिक्रिया गर्दा **टर्सियरी ($3^\\circ$) अल्कोहल** बन्छ।",
        en: "Ketones yield tertiary (3°) alcohols.",
      },
    },
    explanation: {
      ne: "$\\text{HCHO} \\to 1^\\circ$ अल्कोहल, उच्च एल्डिहाइड ($\\text{R}'\\text{CHO}$) $\\to 2^\\circ$ अल्कोहल, र किटोन $\\to 3^\\circ$ अल्कोहल।",
      en: "Aldehydes higher than formaldehyde carry one R' group + incoming R group → **secondary ($2^\\circ$) alcohol**.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Mastery Math 01: Circle Tangency to X-Axis Condition",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "maths", "conics"],
    ne: "यदि वृत्त $x^2 + y^2 + 2gx + 2fy + c = 0$ ले **X-अक्ष (X-axis)** लाई स्पर्श गर्दछ भने कुन सम्बन्ध सत्य हुन्छ ?",
    en: "A circle $x^2 + y^2 + 2gx + 2fy + c = 0$ is **tangent to the X-axis** if and only if:",
    options: [
      { id: "a", ne: "$g^2 = c$", en: "$g^2 = c$" },
      { id: "b", ne: "$f^2 = c$", en: "$f^2 = c$" },
      { id: "c", ne: "$g^2 + f^2 = c$", en: "$g^2 + f^2 = c$" },
      { id: "d", ne: "$c = 0$", en: "$c = 0$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$f^2 = c$ तब हुन्छ जब वृत्तले **Y-अक्ष** लाई स्पर्श गर्छ।",
        en: "f² = c applies when the circle touches the Y-axis.",
      },
      d: {
        ne: "$c = 0$ केवल मूलबिन्दु $(0,0)$ बाट जाने वृत्तको शर्त हो।",
        en: "c = 0 means passing through the origin.",
      },
    },
    explanation: {
      ne: "X-अक्ष ($y=0$) राख्दा $x^2 + 2gx + c = 0$ का मूल बराबर हुन $(2g)^2 - 4c = 0 \\implies g^2 = c$ चाहिन्छ।",
      en: "Setting $y=0$ yields $x^2 + 2gx + c = 0$; single tangency root requires $g^2 - c = 0 \\implies g^2 = c$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Mastery Math 02: Binomial Coefficient Independent Term",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "maths", "binomial"],
    ne: "$\\left(x + \\frac{1}{x}\\right)^6$ को विस्तारमा **$x$ रहित स्वतन्त्र पद (Term independent of $x$)** कुन हो ?",
    en: "Find the **term independent of $x$** in the binomial expansion of $\\left(x + \\frac{1}{x}\\right)^6$.",
    options: [
      { id: "a", ne: "$15$", en: "$15$" },
      { id: "b", ne: "$20$", en: "$20$" },
      { id: "c", ne: "$6$", en: "$6$" },
      { id: "d", ne: "$1$", en: "$1$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\binom{6}{2} = 15$ मा $x^2$ बाँकी रहन्छ ($r = 3$ चाहिन्छ)।",
        en: "r = 3 gives balanced powers x³·(1/x)³ = x⁰.",
      },
      c: { ne: "$\\binom{6}{1} = 6$ मा $x^4$ आउँछ।", en: "Evaluate middle term C(6, 3) = 20." },
    },
    explanation: {
      ne: "$T_{r+1} = \\binom{6}{r} x^{6-2r}$ मा $6 - 2r = 0 \\implies r = 3 \\implies \\binom{6}{3} = \\frac{6\\times 5\\times 4}{6} = 20$।",
      en: "Setting $6 - 2r = 0 \\implies r = 3$, coefficient is $\\binom{6}{3} = 20$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Mastery Math 03: Matrix Inverse Determinant Zero Trap",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "maths", "matrices"],
    ne: "यदि $\\det(A) = 5$ भएको $3 \\times 3$ वर्ग म्याट्रिक्स $A$ छ भने $\\det(2A)$ को मान कति हुन्छ ?",
    en: "If $A$ is a $3 \\times 3$ square matrix with $\\det(A) = 5$, what is $\\det(2A)$?",
    options: [
      { id: "a", ne: "$10$", en: "$10$" },
      { id: "b", ne: "$20$", en: "$20$" },
      { id: "c", ne: "$40$", en: "$40$" },
      { id: "d", ne: "$25$", en: "$25$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$k = 2$ प्रत्येक ३ पंक्तिबाट बाहिर आउने भएकाले $2^3 = 8$ ले गुणन हुन्छ, $2$ ले मात्र होइन!",
        en: "det(kA) = kⁿ det(A) for n×n matrices, so factor out 2³ = 8.",
      },
      b: {
        ne: "$2^2 \\times 5 = 20$ त $2\\times 2$ म्याट्रिक्सको लागि मात्र हो।",
        en: "2²×5 applies to 2×2 matrices.",
      },
    },
    explanation: {
      ne: "$n \\times n$ म्याट्रिक्समा $\\det(kA) = k^n \\det(A) \\implies \\det(2A) = 2^3 \\times 5 = 40$।",
      en: "$\\det(2A) = 2^3 \\det(A) = 8 \\times 5 = 40$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Mastery Math 04: Area Enclosed by y = x^2 and y = 4",
    difficulty: 5,
    marks: 1,
    tags: ["ioe", "maths", "calculus"],
    ne: "परवलय $y = x^2$ र रेखा $y = 4$ बीच घेरिएको क्षेत्रफल (Area in square units) कति हुन्छ ?",
    en: "Calculate the area bounded between the parabola $y = x^2$ and the horizontal line $y = 4$.",
    options: [
      { id: "a", ne: "$\\frac{16}{3}$", en: "$\\frac{16}{3}$" },
      { id: "b", ne: "$8$", en: "$8$" },
      { id: "c", ne: "$16$", en: "$16$" },
      { id: "d", ne: "$\\frac{32}{3}$", en: "$\\frac{32}{3}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$16/3$ केवल प्रथम चतुर्थांश ($x \\ge 0$) तिरको आधा क्षेत्रफल हो; पूरा क्षेत्रफल $[-2, 2]$ समेट्छ।",
        en: "Integrate over full [-2, 2], twice [0, 2].",
      },
      b: {
        ne: "$\\int_{-2}^{2}(4-x^2)dx$ गणना गर्दा $32/3$ आउँछ।",
        en: "2[4x - x³/3] from 0 to 2 = 2(8 - 8/3) = 32/3.",
      },
    },
    explanation: {
      ne: "काटिने बिन्दु $x = \\pm 2$: क्षेत्रफल $= 2\\int_{0}^{2}(4 - x^2)\\,dx = 2\\left[4x - \\frac{x^3}{3}\\right]_0^2 = 2\\left(8 - \\frac{8}{3}\\right) = \\frac{32}{3}$।",
      en: "$A = \\int_{-2}^2 (4 - x^2)\\,dx = 2(8 - 8/3) = \\frac{32}{3}$.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Mastery Eng 01: Question Tag With Negative Polarity",
    difficulty: 1,
    marks: 1,
    tags: ["ioe", "english", "grammar"],
    ne: "सही Question Tag छान्नुहोस्: `Hardly anyone attended the seminar, ______?`",
    en: "Supply the correct question tag: `Hardly anyone attended the seminar, ______?`",
    options: [
      { id: "a", ne: "`did they`", en: "`did they`" },
      { id: "b", ne: "`didn't they`", en: "`didn't they`" },
      { id: "c", ne: "`did he`", en: "`did he`" },
      { id: "d", ne: "`weren't they`", en: "`weren't they`" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`Hardly` नकारात्मक भाव बोक्ने क्रियाविशेषण भएकाले ट्याग **सकारात्मक (`did they`)** चाहिन्छ।",
        en: "`Hardly` makes the clause negative, requiring a positive tag.",
      },
      c: {
        ne: "`anyone / someone / nobody` का लागि ट्यागमा बहुवचन सर्वनाम `they` राखिन्छ।",
        en: "Indefinite pronouns like `anyone` take `they` in tags.",
      },
    },
    explanation: {
      ne: "`Hardly`, `scarcely`, `seldom` जस्ता शब्दले वाक्यलाई ऋणात्मक बनाउने हुनाले Past Simple को सकारात्मक ट्याग **`did they?`** लाग्छ।",
      en: "`Hardly` is negative in sense, and `anyone` pairs with `they` → `did they?`",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Mastery Eng 02: Subjunctive 'It is high time + Past Tense'",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "english", "grammar"],
    ne: "खाली ठाउँ भर्नुहोस्: `It is high time we ______ preparing for the entrance.`",
    en: "Choose the correct form: `It is high time we ______ preparing for the entrance.`",
    options: [
      { id: "a", ne: "`start`", en: "`start`" },
      { id: "b", ne: "`started`", en: "`started`" },
      { id: "c", ne: "`will start`", en: "`will start`" },
      { id: "d", ne: "`have started`", en: "`have started`" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`It is high time + Subject` पछि सधैँ Past Simple (`V2`) प्रयोग गरिन्छ।",
        en: "Idiomatic `It is high time + subject` always takes past simple.",
      },
      c: { ne: "भविष्यत् `will` यस संरचनामा अशुद्ध हुन्छ।", en: "Never follow `It is high time` with `will`." },
    },
    explanation: {
      ne: "`It is high time + S + V2` संरचनाले 'तुरुन्त गर्नुपर्ने समय भइसक्यो' जनाउँछ, त्यसैले **`started`** सही हो।",
      en: "The unreal-past subjunctive pattern `It is high time + Subject + V2` requires `started`.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Mastery Eng 03: Silent Letter Phonetics ('Subtle' & 'Debt')",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "english", "phonetics"],
    ne: "कुन शब्दको जोडीमा व्यञ्जन वर्ण **`b`** दुवैमा **मौन (Silent)** रहन्छ ?",
    en: "In which pair of words is the letter **`b` silent** in both pronunciations?",
    options: [
      { id: "a", ne: "`number`, `timber`", en: "`number`, `timber`" },
      { id: "b", ne: "`amber`, `combat`", en: "`amber`, `combat`" },
      { id: "c", ne: "`subtle`, `debt`", en: "`subtle`, `debt`" },
      { id: "d", ne: "`ribbon`, `cabin`", en: "`ribbon`, `cabin`" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`number` र `timber` दुवैमा `b` स्पष्ट उच्चारण हुन्छ।",
        en: "`b` is pronounced in both number and timber.",
      },
      d: { ne: "`ribbon` र `cabin` मा `b` उच्चारण हुन्छ।", en: "`b` is clearly sounded." },
    },
    explanation: {
      ne: "`subtle` (/ˈsʌtl/) र `debt` (/det/) मा `t` अघि आएको **`b`** उच्चारण गरिँदैन (जस्तै `doubt`, `comb`, `thumb`)।",
      en: "Both `subtle` and `debt` keep the letter `b` silent.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Mastery Eng 04: Causative Verb 'Have Someone Do / Done'",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "english", "grammar"],
    ne: "`I had the mechanic ______ my motorbike brakes yesterday.`",
    en: "Complete with the correct causative form: `I had the mechanic ______ my motorbike brakes yesterday.`",
    options: [
      { id: "a", ne: "`to check`", en: "`to check`" },
      { id: "b", ne: "`checked`", en: "`checked`" },
      { id: "c", ne: "`checking`", en: "`checking`" },
      { id: "d", ne: "`check`", en: "`check`" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`get someone TO do` हुन्छ, तर `have someone` पछि bare infinitive (`V1`) लाग्छ।",
        en: "`get` takes `to + V1`, whereas `have + agent` takes bare `V1`.",
      },
      b: {
        ne: "`had my brakes CHECKED` कर्म (object) सँग प्रयोग हुन्छ, कर्ता (`mechanic`) सँग होइन।",
        en: "Past participle `checked` applies to passive `had my brakes checked`.",
      },
    },
    explanation: {
      ne: "Active causative: `have + agent + bare infinitive (check)` र `get + agent + to check`।",
      en: "`have + person + V1` takes the bare infinitive **`check`**.",
    },
  },

  // ── CEE Medical / MBBS Mastery (16 MCQs) ──────────────────────────────────
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Mastery Zoo 01: Largest Endocrine & Exocrine Mixed Gland",
    difficulty: 1,
    marks: 1,
    tags: ["cee", "zoology", "endocrinology"],
    ne: "मानव शरीरमा इन्जाइम (Exocrine) र हर्मोन (Endocrine) दुवै स्राव गर्ने **मिश्रित ग्रन्थि (Heterocrine / Mixed gland)** कुन हो ?",
    en: "Which human organ functions as a **mixed (both exocrine and endocrine)** gland?",
    options: [
      { id: "a", ne: "प्यानक्रियाज (Pancreas)", en: "Pancreas" },
      { id: "b", ne: "थाइरोइड ग्रन्थि", en: "Thyroid gland" },
      { id: "c", ne: "पिट्युटरी ग्रन्थि", en: "Pituitary gland" },
      { id: "d", ne: "एड्रेनल ग्रन्थि", en: "Adrenal gland" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "थाइरोइड नलीविहीन शुद्ध Endocrine ग्रन्थि हो।", en: "Thyroid is strictly ductless endocrine." },
      c: { ne: "पिट्युटरी शुद्ध Endocrine मास्टर ग्रन्थि हो।", en: "Pituitary is purely endocrine." },
    },
    explanation: {
      ne: "प्यानक्रियाजका एसिनी (Acini) ले पाचक रस (Exocrine) र Islets of Langerhans ले इन्सुलिन/ग्लुकागन हर्मोन (Endocrine) निकाल्छन्।",
      en: "Pancreas secretes pancreatic juice into the duodenum (exocrine) and insulin/glucagon into blood (endocrine).",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Mastery Zoo 02: Oxygen Dissociation Bohr Effect Shift",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "zoology", "respiration"],
    ne: "तन्तुहरूमा उच्च $\\text{pCO}_2$, कम $\\text{pH}$ (अम्लीय) र तापक्रम बढ्दा अक्सिहेमोग्लोबिन विघटन वक्ररेखा कतातिर सर्छ (**Bohr Effect**) ?",
    en: "High $\\text{pCO}_2$, low pH (acidic), and elevated temperature at active tissues shift the oxygen-haemoglobin dissociation curve (**Bohr effect**):",
    options: [
      {
        id: "a",
        ne: "बायाँतिर (Shift to Left — $\\text{O}_2$ आकर्षण बढ्छ)",
        en: "To the Left (higher O₂ affinity)",
      },
      {
        id: "b",
        ne: "दायाँतिर (Shift to Right — तन्तुमा $\\text{O}_2$ छिटो छोडिन्छ)",
        en: "To the Right (promoting O₂ unloading)",
      },
      { id: "c", ne: "अपरिवर्तित रहन्छ", en: "No shift occurs" },
      { id: "d", ne: "रेखीय सिधा बन्छ", en: "Becomes a straight vertical line" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "कम $\\text{CO}_2$ र उच्च $\\text{pH}$ भएको फोक्सोमा मात्र बायाँ सर्छ।",
        en: "Low CO₂ and high pH at lungs shift the curve left.",
      },
      c: {
        ne: "व्यायाम गर्दा कोषलाई बढी अक्सिजन पुर्‍याउन दायाँ सर्नु अनिवार्य हुन्छ।",
        en: "Metabolically active tissues unload more O₂ via a rightward shift.",
      },
    },
    explanation: {
      ne: "उच्च $\\text{CO}_2$/$\\text{H}^+$ ले हेमोग्लोबिनको अक्सिजन बाँध्ने क्षमता घटाई वक्ररेखालाई **दायाँ (Right)** सार्छ — जसले तन्तुमा $\\text{O}_2$ मुक्त गर्छ।",
      en: "Acidic pH / high $\\text{CO}_2$ shifts the curve **right**, reducing affinity so active muscles receive extra $\\text{O}_2$.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Mastery Zoo 03: Vitamin K & Prothrombin Blood Clotting Factor",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "zoology", "vitamins"],
    ne: "कलेजोमा रगत जम्न आवश्यक प्रोटिन **प्रोथ्रोम्बिन (Prothrombin)** संश्लेषणका लागि कुन भिटामिन अनिवार्य छ ?",
    en: "Which vitamin is essential for hepatic synthesis of **prothrombin** (clotting Factor II) and normal blood coagulation?",
    options: [
      { id: "a", ne: "भिटामिन A", en: "Vitamin A" },
      { id: "b", ne: "भिटामिन C", en: "Vitamin C" },
      { id: "c", ne: "भिटामिन K (फाइलोक्युनोन)", en: "Vitamin K" },
      { id: "d", ne: "भिटामिन D", en: "Vitamin D" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "भिटामिन A को कमीले रतन्धो (Night blindness) हुन्छ।",
        en: "Vitamin A deficiency causes night blindness.",
      },
      b: { ne: "भिटामिन C कोलाजेन संश्लेषण र स्कर्भी रोकथामका लागि हो।", en: "Vitamin C prevents scurvy." },
    },
    explanation: {
      ne: "**भिटामिन K** लाई एन्टि-हेमोरेजिक भिटामिन भनिन्छ, जसले कलेजोमा Clotting Factors II, VII, IX, X बनाउँछ।",
      en: "**Vitamin K** enables gamma-carboxylation of clotting factors (including prothrombin) in the liver.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Mastery Zoo 04: Cranial Nerve Total Pairs Number in Mammals",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "zoology", "neurology"],
    ne: "स्तनधारी प्राणी (मानिस, खरायो) को मस्तिष्कबाट जम्मा कति जोडी **कपाल स्नायु (Cranial nerves)** निस्कन्छन् ?",
    en: "How many pairs of **cranial nerves** arise from the brain in humans and mammals (amniotes)?",
    options: [
      { id: "a", ne: "$10$ जोडी", en: "$10$ pairs" },
      { id: "b", ne: "$31$ जोडी", en: "$31$ pairs" },
      { id: "c", ne: "$8$ जोडी", en: "$8$ pairs" },
      { id: "d", ne: "$12$ जोडी", en: "$12$ pairs" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$10$ जोडी कपाल स्नायु भ्यागुता (Amphibians) र माछामा पाइन्छन्।",
        en: "10 pairs occur in anamniotes like frogs and fishes.",
      },
      b: { ne: "$31$ जोडी त मेरुदण्ड स्नायु (Spinal nerves) हुन्।", en: "31 pairs are human spinal nerves." },
    },
    explanation: {
      ne: "मानव मस्तिष्कबाट **१२ जोडी कपाल स्नायु** (I Olfactory देखि XII Hypoglossal सम्म) र मेरुदण्डबाट ३१ जोडी स्नायु निस्कन्छन्।",
      en: "Mammals, birds, and reptiles possess **12 pairs** of cranial nerves.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Mastery Bot 01: Xylem Dead Vessels Water Conduction",
    difficulty: 1,
    marks: 1,
    tags: ["cee", "botany", "anatomy"],
    ne: "उच्च श्रेणीका बिरुवामा जराबाट पातसम्म पानी र खनिज लवण माथि पुर्‍याउने मुख्य वाहिनी तन्तु कुन हो ?",
    en: "Which vascular tissue transports water and dissolved mineral ions unidirectionally from roots to shoots?",
    options: [
      { id: "a", ne: "जाइलम (Xylem)", en: "Xylem" },
      { id: "b", ne: "फ्लोएम (Phloem)", en: "Phloem" },
      { id: "c", ne: "कोलेनकाइमा", en: "Collenchyma" },
      { id: "d", ne: "एपिडर्मिस", en: "Epidermis" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "फ्लोएमले पातमा बनेको सुक्रोज खाना द्वि-दिशामा ओसारपसार (Translocation) गर्छ।",
        en: "Phloem translocates organic sugars bidirectionally.",
      },
      c: {
        ne: "कोलेनकाइमाले लचिलो यान्त्रिक आधार दिन्छ।",
        en: "Collenchyma provides flexible mechanical support.",
      },
    },
    explanation: {
      ne: "ट्र्याकिड्स र भेसेल्स (Vessels) मार्फत **Xylem** ले ट्रान्सपिरेसन खिचावले पानी माथि लैजान्छ।",
      en: "**Xylem** vessels and tracheids conduct water upward via transpiration pull.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Mastery Bot 02: Kranz Anatomy Characteristic in C4 Leaves",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "botany", "anatomy"],
    ne: "भास्कुलर बन्डल वरिपरि ठूला बन्डल–सिथ कोषहरूको माला जस्तो **क्र्यान्ज एनाटोमी (Kranz Anatomy)** कुन प्रकारका बिरुवामा पाइन्छ ?",
    en: "**Kranz anatomy** (wreath-like bundle sheath cells packed with agranal chloroplasts around vascular bundles) is diagnostic of:",
    options: [
      { id: "a", ne: "गहुँ र धान जस्ता $C_3$ बिरुवा", en: "$C_3$ plants (wheat, rice)" },
      { id: "b", ne: "मकै, जुनेलो र उखु जस्ता $C_4$ बिरुवा", en: "$C_4$ plants (maize, sorghum, sugarcane)" },
      { id: "c", ne: "जलीय सेवाल (Algae)", en: "Aquatic green algae" },
      { id: "d", ne: "ब्रायोफाइट (Mosses)", en: "Bryophytes" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$C_3$ बिरुवामा बन्डल–सिथमा क्लोरोप्लास्टयुक्त Kranz चक्र हुँदैन र फोटोरेस्पिरेसन उच्च हुन्छ।",
        en: "C3 leaves lack Kranz anatomy.",
      },
      c: { ne: "सेवालमा भास्कुलर बन्डल नै हुँदैन।", en: "Algae lack vascular tissues completely." },
    },
    explanation: {
      ne: "Kranz anatomy ले बन्डल–सिथ कोषमा RuBisCO वरपर उच्च $\\text{CO}_2$ एकाग्र गरी फोटोरेस्पिरेसन शून्य पार्छ — जुन **$C_4$ बिरुवा** को पहिचान हो।",
      en: "**$C_4$ plants** evolve Kranz anatomy to concentrate $\\text{CO}_2$ around RuBisCO and eliminate photorespiration.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Mastery Bot 03: Nitrogenase Enzyme & Leghemoglobin Function",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "botany", "nutrition"],
    ne: "कोसे बाली (Legumes) का जराको गाँठामा पाइने गुलाबी वर्णक **लेगहेमोग्लोबिन (Leghemoglobin)** को मुख्य कार्य के हो ?",
    en: "In legume root nodules, what essential function does the pink pigment **leghemoglobin** serve?",
    options: [
      { id: "a", ne: "प्रकाश संश्लेषणमा सूर्यको प्रकाश सोस्नु", en: "Capturing light for photosynthesis" },
      { id: "b", ne: "अमोनियालाई नाइट्रेटमा अक्सिडाइज गर्नु", en: "Oxidizing ammonia to nitrate" },
      {
        id: "c",
        ne: "नाइट्रोजिनेज इन्जाइमलाई निष्क्रिय हुनबाट जोगाउन अक्सिजन स्काभेन्जर (Oxygen scavenger) बन्नु",
        en: "Acting as an **oxygen scavenger** to protect $\\text{O}_2$-sensitive nitrogenase",
      },
      { id: "d", ne: "फस्फोरस भण्डारण गर्नु", en: "Storing inorganic phosphate" },
    ],
    correct: "c",
    whyWrong: {
      b: {
        ne: "नाइट्राइफिकेसन *Nitrosomonas* र *Nitrobacter* ले गर्छन्।",
        en: "Nitrification is done by chemoautotrophic bacteria.",
      },
      d: { ne: "यो अक्सिजन बाँध्ने हेम प्रोटिन हो।", en: "It binds dissolved oxygen." },
    },
    explanation: {
      ne: "*Rhizobium* को **Nitrogenase** इन्जाइम अक्सिजनसँग अत्यन्त संवेदनशील (Anaerobic) हुने भएकाले Leghemoglobin ले $\\text{O}_2$ सोसेर सुरक्षा गर्छ।",
      en: "**Leghemoglobin** buffers free $\\text{O}_2$ low so anaerobic nitrogenase continues fixing $\\text{N}_2 \\to \\text{NH}_3$.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Mastery Bot 04: Net ATP Yield of Glycolysis Per Glucose",
    difficulty: 5,
    marks: 1,
    tags: ["cee", "botany", "respiration"],
    ne: "साइटोप्लाज्ममा एक अणु ग्लुकोजको **ग्लाइकोलाइसिस (Glycolysis)** हुँदा अक्सिजन बिना नै प्राप्त हुने **खुद ATP (Net direct ATP)** कति अणु हुन्छन् ?",
    en: "What is the **net direct ATP gain** (substrate-level phosphorylation) from one glucose molecule during **glycolysis**?",
    options: [
      { id: "a", ne: "$4$ ATP", en: "$4$ ATP" },
      { id: "b", ne: "$36$ ATP", en: "$36$ ATP" },
      { id: "c", ne: "$38$ ATP", en: "$38$ ATP" },
      { id: "d", ne: "$2$ ATP (४ उत्पादन − २ खर्च)", en: "$2$ ATP ($4$ made $-$ $2$ consumed)" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$4$ कुल (Gross) उत्पादन हो; सुरुका २ चरणमा $2$ ATP खर्च हुने हुँदा खुद लाभ २ मात्र रहन्छ।",
        en: "4 is gross production; subtract 2 invested ATP in priming steps.",
      },
      c: {
        ne: "$38$ पूरा अक्सिजनी श्वसन (ETS सहित) को कुल गणना हो।",
        en: "38 includes Krebs cycle + oxidative phosphorylation.",
      },
    },
    explanation: {
      ne: "ग्लाइकोलाइसिसमा २ ATP लगानी गरी ४ ATP र २ NADH बन्ने हुनाले खुद प्रत्यक्ष लाभ **$2\\text{ ATP}$** हुन्छ।",
      en: "Glycolysis consumes $2$ ATP and yields $4$ ATP ($+2\\text{ NADH}$), leaving a net of **$2$ ATP**.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "CEE Mastery Phys 01: Kirchhoff Current Law Charge Conservation",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "physics", "electricity"],
    ne: "किर्चहफको जंक्सन नियम (**KCL: $\\sum I = 0$**) र लुप नियम (**KVL: $\\sum \\mathcal{E} = \\sum IR$**) क्रमशः कुन संरक्षण नियममा आधारित छन् ?",
    en: "Kirchhoff's **Current Law (KCL)** and **Voltage Law (KVL)** express conservation of:",
    options: [
      { id: "a", ne: "KCL: आवेश (Charge); KVL: ऊर्जा (Energy)", en: "KCL: Charge; KVL: Energy" },
      { id: "b", ne: "KCL: ऊर्जा; KVL: आवेश", en: "KCL: Energy; KVL: Charge" },
      { id: "c", ne: "दुवै संवेग संरक्षणमा", en: "Both linear momentum" },
      { id: "d", ne: "KCL: शक्ति; KVL: बल", en: "KCL: Power; KVL: Force" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "जंक्सनमा आवेश जम्मा नहुनु Charge conservation (KCL) र बन्द लुपमा विभव शून्य हुनु Energy conservation (KVL) हो।",
        en: "Charge doesn't pile up at a node (KCL); closed electrostatic path work is zero (KVL).",
      },
      d: { ne: "बल संरक्षण यहाँ लागू हुँदैन।", en: "Charge and energy govern circuit laws." },
    },
    explanation: {
      ne: "KCL **विद्युतीय आवेश संरक्षण** र KVL **ऊर्जा संरक्षण** मा आधारित छन्।",
      en: "KCL = Conservation of Electric Charge; KVL = Conservation of Energy.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "CEE Mastery Phys 02: Ultrasonic Frequency Range Above 20 kHz",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "physics", "sound"],
    ne: "चमेरोले नेभिगेसन र अस्पतालमा अल्ट्रासाउन्ड इमेजिङका लागि प्रयोग हुने **पराश्रव्य ध्वनि (Ultrasonic waves)** को आवृत्ति कति हुन्छ ?",
    en: "**Ultrasonic sound waves** used by bats and medical ultrasound scanners have frequencies:",
    options: [
      { id: "a", ne: "$20\\text{ Hz}$ भन्दा कम", en: "Below $20\\text{ Hz}$" },
      {
        id: "b",
        ne: "$20\\text{ kHz}$ ($20,000\\text{ Hz}$) भन्दा बढी",
        en: "Greater than $20\\text{ kHz}$ ($20,000\\text{ Hz}$)",
      },
      {
        id: "c",
        ne: "$20\\text{ Hz}$ देखि $20\\text{ kHz}$ बीच मात्र",
        en: "Strictly $20\\text{ Hz}$ to $20\\text{ kHz}$",
      },
      { id: "d", ne: "$0\\text{ Hz}$ (स्थिर)", en: "$0\\text{ Hz}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$20\\text{ Hz}$ भन्दा कम ध्वनिलाई **अवश्रव्य (Infrasonic)** भनिन्छ (हात्ती, भूकम्प)।",
        en: "Below 20 Hz is Infrasonic.",
      },
      c: {
        ne: "$20\\text{ Hz}$–$20\\text{ kHz}$ मानव श्रवण सीमा (Audible range) हो।",
        en: "20 Hz–20 kHz is the human audible range.",
      },
    },
    explanation: {
      ne: "मानव कानले सुन्न नसक्ने **$> 20,000\\text{ Hz}$** आवृत्तिको ध्वनिलाई अल्ट्रासोनिक भनिन्छ।",
      en: "Frequencies above $20\\text{ kHz}$ are ultrasonic.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "CEE Mastery Phys 03: Lens Immersion Convex Focal Length Increase",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "physics", "optics"],
    ne: "यदि काँचको ($\\mu_g = 1.5$) उत्तल लेन्सलाई पानीमा ($\\mu_w = 1.33$) डुबाइयो भने हावाको तुलनामा यसको केन्द्रीकरण दूरी (Focal length) मा के हुन्छ ?",
    en: "When a glass converging lens ($\\mu_g = 1.5$) is immersed in water ($\\mu_w = 1.33$), compared to air its focal length:",
    options: [
      { id: "a", ne: "घट्छ", en: "Decreases" },
      { id: "b", ne: "शून्य हुन्छ", en: "Becomes zero" },
      {
        id: "c",
        ne: "बढ्छ (लगभग ४ गुणा) तर उत्तल नै रहन्छ",
        en: "Increases (~4× larger) while staying converging",
      },
      { id: "d", ne: "अपरिवर्तित रहन्छ", en: "Remains unchanged" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "माध्यमसँगको सापेक्ष अपवर्तनाङ्क ($1.5/1.33 - 1$) घट्ने हुँदा किरण कम मोडिन्छ र फोकस टाढा सर्छ ($f$ बढ्छ)।",
        en: "Lower relative refractive index reduces bending power, making f longer.",
      },
      d: {
        ne: "लेन्स निर्माता सूत्रमा सापेक्ष $\\mu_g/\\mu_m$ आउने हुनाले माध्यम बदल्दा $f$ पक्कै बदलिन्छ।",
        en: "Lens Maker's formula depends directly on surrounding index.",
      },
    },
    explanation: {
      ne: "$\\frac{1}{f} = \\left(\\frac{\\mu_g}{\\mu_m} - 1\\right)(\\dots)$। पानीमा $(1.5/1.33 - 1) \\approx 0.128$ र हावामा $(1.5 - 1) = 0.5$ हुने भएकाले फोकल लम्बाइ करिब **४ गुणा बढ्छ**।",
      en: "Relative index factor drops from $0.5$ to $0.128$, making $f_{\\text{water}} \\approx 4 f_{\\text{air}}$.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "CEE Mastery Chem 01: Essential Amino Acid Definition & Example",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "chemistry", "biomolecules"],
    ne: "रासायनिक रूपमा ग्लुकोज र फ्रुक्टोज एकआपसमा **ग्लुकोसाइड बन्धन** द्वारा जोडिँदा बन्ने डाइस्याकराइड (**Sucrose**) को जल-विश्लेषण गर्दा के प्राप्त हुन्छ ?",
    en: "Acid hydrolysis of the disaccharide **sucrose** (table sugar) yields an equimolar mixture of:",
    options: [
      { id: "a", ne: "दुई अणु ग्लुकोज मात्र", en: "Two molecules of Glucose" },
      { id: "b", ne: "ग्लुकोज र ग्यालेक्टोज", en: "Glucose + Galactose" },
      { id: "c", ne: "दुई अणु फ्रुक्टोज मात्र", en: "Two molecules of Fructose" },
      { id: "d", ne: "ग्लुकोज र फ्रुक्टोज (Invert sugar)", en: "Glucose + Fructose (Invert sugar)" },
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "ग्लुकोज + ग्लुकोज त माल्टोज (Maltose) ले दिन्छ।", en: "Maltose hydrolyzes to Glucose + Glucose." },
      b: {
        ne: "ग्लुकोज + ग्यालेक्टोज दूधको चिनी ल्याक्टोज (Lactose) बाट आउँछ।",
        en: "Lactose yields Glucose + Galactose.",
      },
    },
    explanation: {
      ne: "सुक्रोज ($\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$) को हाइड्रोलाइसिसबाट $\\alpha$-D-Glucose र $\\beta$-D-Fructose प्राप्त हुन्छन्।",
      en: "Sucrose $\\xrightarrow{\\text{H}_3\\text{O}^+} \\text{D-Glucose} + \\text{D-Fructose}$.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "CEE Mastery Chem 02: Tollens' Silver Mirror Test Aldehyde vs Ketone",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "chemistry", "organic"],
    ne: "**टोलेन अभिकर्मक (Tollens' reagent — अमोनियायुक्त $\\text{AgNO}_3$)** सँग तताउँदा उज्यालो चाँदीको ऐना (**Silver mirror**) कुन यौगिकले दिन्छ ?",
    en: "Which compound reacts with **Tollens' reagent** (ammoniacal silver nitrate) to deposit a bright **silver mirror**?",
    options: [
      {
        id: "a",
        ne: "प्रोपानाल / बेन्जाल्डिहाइड (एल्डिहाइड समूह $-\\text{CHO}$)",
        en: "Propanal or Benzaldehyde (Aldehydes)",
      },
      { id: "b", ne: "प्रोपानोन / एसिटोन ($\\text{CH}_3\\text{COCH}_3$)", en: "Acetone (Ketone)" },
      { id: "c", ne: "इथानोल", en: "Ethanol" },
      { id: "d", ne: "डाइइथाइल इथर", en: "Diethyl ether" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "किटोनहरूले कमजोर अक्सिकारक Tollens' अभिकर्मकलाई अपचयन गर्दैनन्।",
        en: "Ketones resist mild oxidation by Tollens' reagent.",
      },
      c: { ne: "साधारण अल्कोहलले चाँदीको ऐना बनाउँदैन।", en: "Simple alcohols fail Tollens' test." },
    },
    explanation: {
      ne: "एल्डिहाइड ($-\\text{CHO}$) ले $[\\text{Ag(NH}_3)_2]^+$ आयनलाई धातु चाँदी ($\text{Ag}\\downarrow$) मा अपचयन गरी सिसामा चाँदीको ऐना बनाउँछ।",
      en: "Aldehydes reduce $\\text{Ag}^+$ in Tollens' reagent to metallic silver mirror.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "CEE Mastery Chem 03: Coordination Number & IUPAC Potassium Ferrocyanide",
    difficulty: 5,
    marks: 1,
    tags: ["cee", "chemistry", "coordination"],
    ne: "जटिल यौगिक $\\text{K}_4[\\text{Fe(CN)}_6]$ मा केन्द्रीय धातु आइरन ($\text{Fe}$) को **अक्सिडेशन अवस्था र समन्वय सङ्ख्या (Coordination number)** क्रमशः कति हुन्छन् ?",
    en: "In potassium ferrocyanide $\\text{K}_4[\\text{Fe(CN)}_6]$, the **oxidation state** and **coordination number** of Fe are:",
    options: [
      { id: "a", ne: "$+3$ र $6$", en: "$+3$ and $6$" },
      { id: "b", ne: "$+2$ र $6$", en: "$+2$ and $6$" },
      { id: "c", ne: "$+4$ र $4$", en: "$+4$ and $4$" },
      { id: "d", ne: "$+2$ र $4$", en: "$+2$ and $4$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$+3$ त पोटासियम फेरीसायनाइड $\\text{K}_3[\\text{Fe(CN)}_6]$ मा हुन्छ।",
        en: "+3 occurs in K3[Fe(CN)6] (ferricyanide).",
      },
      c: {
        ne: "$6$ वटा मोनोडेन्टेट $\\text{CN}^-$ लिग्यान्ड भएकाले समन्वय सङ्ख्या ६ नै हुन्छ।",
        en: "Six CN⁻ ligands enforce coordination number 6.",
      },
    },
    explanation: {
      ne: "$4(+1) + x + 6(-1) = 0 \\implies x = +2$, र ६ वटा एकदन्ती $\\text{CN}^-$ लिग्यान्ड जोडिएकाले समन्वय सङ्ख्या **$6$**।",
      en: "$4(+1) + \\text{Fe} + 6(-1) = 0 \\implies \\text{Fe} = +2$; 6 monodentate $\\text{CN}^-$ ligands give CN $= 6$.",
    },
  },
  {
    nodeCode: "ent-cee-mat",
    title: "CEE Mastery MAT 01: Alphabet Reverse Position Sum = 27",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "mat", "coding"],
    ne: "यदि `A = 1`, `B = 2`, ..., `Z = 26` क्रममा अङ्ग्रेजी वर्णमालाको उल्टो तर्फबाट `G` अक्षर कति औँ स्थानमा पर्छ ?",
    en: "In standard alphabetical numbering (`A=1` to `Z=26`), what is the position of letter **`G`** when counted **from the reverse end (`Z=1`)**?",
    options: [
      { id: "a", ne: "$19$", en: "$19$" },
      { id: "b", ne: "$21$", en: "$21$" },
      { id: "c", ne: "$20$", en: "$20$" },
      { id: "d", ne: "$7$", en: "$7$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "उल्टो स्थान सूत्र `26 - forward` होइन, **`27 - forward`** हुन्छ! `27 - 7 = 20`।",
        en: "Use 27 - forward position (because Z=1, not 0): 27 - 7 = 20.",
      },
      d: { ne: "$7$ अगाडि (`A`) तर्फबाट `G` को स्थान हो।", en: "7 is G's forward position from A." },
    },
    explanation: {
      ne: "अगाडि + पछाडिको स्थान योगफल सधैँ $27$ हुन्छ: $27 - 7 = 20$।",
      en: "Reverse position $= 27 - \\text{forward}(G) = 27 - 7 = 20$.",
    },
  },
  {
    nodeCode: "ent-cee-mat",
    title: "CEE Mastery MAT 02: Mirror Image Clock Time Subtraction from 11:60",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "mat", "mirror"],
    ne: "यदि भित्ते घडीमा वास्तविक समय **४:२०** बजेको छ भने ऐनामा हेर्दा कति बजेको देखिन्छ ?",
    en: "A wall clock shows **4:20**. What time appears in its vertical **mirror image**?",
    options: [
      { id: "a", ne: "८:४०", en: "8:40" },
      { id: "b", ne: "७:२०", en: "7:20" },
      { id: "c", ne: "८:२०", en: "8:20" },
      { id: "d", ne: "७:४०", en: "7:40" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`12:00` (`11:60`) बाट घटाउँदा: ११ − ४ = ७ र ६० − २० = ४० हुन्छ (`7:40`)।",
        en: "Subtract from 11:60: 11 - 4 = 7, 60 - 20 = 40 → 7:40.",
      },
      c: { ne: "घण्टा र मिनेट दुवै १२:०० बाट घटाउनुपर्छ।", en: "Subtract minutes from 60 as well." },
    },
    explanation: {
      ne: "ऐना प्रतिबिम्ब समय $= 11:60 - 4:20 = 7:40$।",
      en: "Mirror time $= 11\\text{h}\\,60\\text{m} - 4\\text{h}\\,20\\text{m} = 7:40$.",
    },
  },

  // ── Loksewa GK & IQ Mastery (8 MCQs) ──────────────────────────────────────
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Mastery GK 01: First Elected Prime Minister of Nepal",
    difficulty: 1,
    marks: 1,
    tags: ["loksewa", "gk", "history"],
    ne: "नेपालको इतिहासमा आम निर्वाचन २०१५ पछि बन्नुभएका **प्रथम जननिर्वाचित प्रधानमन्त्री** को हुनुहुन्छ ?",
    en: "Who became Nepal's **first democratically elected Prime Minister** following the 2015 BS (1959) general election?",
    options: [
      { id: "a", ne: "विश्वेश्वरप्रसाद कोइराला (B.P. Koirala)", en: "Bishweshwar Prasad Koirala (B.P. Koirala)" },
      { id: "b", ne: "मातृकाप्रसाद कोइराला", en: "Matrika Prasad Koirala" },
      { id: "c", ne: "कृष्णप्रसाद भट्टराई", en: "Krishna Prasad Bhattarai" },
      { id: "d", ne: "टङ्कप्रसाद आचार्य", en: "Tanka Prasad Acharya" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "मातृकाप्रसाद २००८ सालमा राजाले नियुक्त गर्नुभएको पहिलो गैर-राणा प्र.म. हुनुहुन्थ्यो।",
        en: "Matrika Prasad was appointed after the 2007 revolution, not via national election.",
      },
      c: {
        ne: "कृष्णप्रसाद भट्टराई २०४७ अन्तरिम सरकारको प्र.म. हुनुहुन्थ्यो।",
        en: "K.P. Bhattarai led the 2047 interim government.",
      },
    },
    explanation: {
      ne: "वि.सं. २०१६ जेठ १३ गते **बी.पी. कोइराला** दुई-तिहाइ बहुमतका साथ नेपालका प्रथम जननिर्वाचित प्रधानमन्त्री बन्नुभएको थियो।",
      en: "**B.P. Koirala** took office in Jestha 2016 BS as Nepal's first elected Prime Minister.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Mastery GK 02: Deepest Lake & Largest Lake of Nepal",
    difficulty: 2,
    marks: 1,
    tags: ["loksewa", "gk", "geography"],
    ne: "नेपालको **सबैभन्दा ठूलो ताल रारा** मुगु जिल्लामा पर्दछ भने **सबैभन्दा गहिरो ताल** कुन हो ?",
    en: "Rara Lake (Mugu) is Nepal's largest lake. Which lake in Dolpa district is recognized as Nepal's **deepest lake**?",
    options: [
      { id: "a", ne: "तिलिचो ताल (मनाङ)", en: "Tilicho Lake" },
      { id: "b", ne: "शे–फोक्सुण्डो ताल (डोल्पा — १४५/६५० मि. मान्यता अनुसार)", en: "Shey-Phoksundo Lake (Dolpa)" },
      { id: "c", ne: "फेवा ताल (कास्की)", en: "Phewa Lake" },
      { id: "d", ne: "गोसाइँकुण्ड (रसुवा)", en: "Gosainkunda" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "तिलिचो ताल उच्च स्थानमा रहेको तालहरूमध्ये प्रसिद्ध छ, तर सबैभन्दा गहिरो शे–फोक्सुण्डो हो।",
        en: "Tilicho is famed for high altitude; Shey-Phoksundo is deepest.",
      },
      c: { ne: "फेवा र बेगनास पोखरा उपत्यकाका प्रमुख ताल हुन्।", en: "Phewa is Kaski's valley lake." },
    },
    explanation: {
      ne: "डोल्पा जिल्लामा अवस्थित Y-आकारको **शे–फोक्सुण्डो ताल** नेपालको सबैभन्दा गहिरो ताल हो।",
      en: "Y-shaped **Shey-Phoksundo Lake** in Dolpa is Nepal's deepest lake.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Mastery GK 03: First Nepali Ramsar Wetland Site",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "gk", "environment"],
    ne: "रामसार सूची (Ramsar Wetland Site) मा सूचीकृत नेपालको **पहिलो सिमसार क्षेत्र (सन् १९८७)** कुन हो ?",
    en: "Which wetland was the **first site from Nepal listed under the Ramsar Convention** (1987)?",
    options: [
      { id: "a", ne: "बीसहजारी ताल (चितवन)", en: "Beeshazari Lake" },
      { id: "b", ne: "घोडाघोडी ताल (कैलाली)", en: "Ghodaghodi Lake" },
      {
        id: "c",
        ne: "कोशी टप्पु वन्यजन्तु आरक्ष (Koshi Tappu Wildlife Reserve)",
        en: "Koshi Tappu Wildlife Reserve",
      },
      { id: "d", ne: "माईपोखरी (इलाम)", en: "Mai Pokhari" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "बीसहजारी, घोडाघोडी र जगदीशपुर सन् २००३ मा थपिएका हुन्।",
        en: "Beeshazari and Ghodaghodi joined in 2003.",
      },
      d: { ne: "माईपोखरी सन् २००८ मा सूचीकृत भएको हो।", en: "Mai Pokhari was listed in 2008." },
    },
    explanation: {
      ne: "सुनसरी, सप्तरी र उदयपुरमा फैलिएको **कोशी टप्पु वन्यजन्तु आरक्ष** सन् १९८७ डिसेम्बर १७ मा नेपालको पहिलो रामसार क्षेत्र बनेको थियो।",
      en: "**Koshi Tappu Wildlife Reserve** became Nepal's first Ramsar site on Dec 17, 1987.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Mastery GK 04: Nepal Local Level Governments Count 753",
    difficulty: 4,
    marks: 1,
    tags: ["loksewa", "gk", "governance"],
    ne: "संघीय संरचना अनुसार नेपालका कुल **७५३ स्थानीय तह** मध्ये कति वटा **महानगरपालिका, उपमहानगरपालिका र नगरपालिका** पर्दछन् ?",
    en: "Out of Nepal's **753 local levels**, the official counts of Metropolitan cities, Sub-metropolitan cities, and Municipalities are:",
    options: [
      {
        id: "a",
        ne: "४ महानगर, ११ उपमहानगर, २६० नगरपालिका",
        en: "4 Metro, 11 Sub-metro, 260 Municipalities",
      },
      {
        id: "b",
        ne: "६ महानगर, १३ उपमहानगर, २८० नगरपालिका",
        en: "6 Metro, 13 Sub-metro, 280 Municipalities",
      },
      {
        id: "c",
        ne: "७ महानगर, ११ उपमहानगर, २७५ नगरपालिका",
        en: "7 Metro, 11 Sub-metro, 275 Municipalities",
      },
      {
        id: "d",
        ne: "६ महानगरपालिका, ११ उपमहानगरपालिका, २७६ नगरपालिका (र ४६० गाउँपालिका)",
        en: "6 Metropolitan, 11 Sub-metropolitan, 276 Municipalities (+ 460 Rural Municipalities)",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "जम्मा स्थानीय तह योग: $6 + 11 + 276 + 460 = 753$ हुन्छ।",
        en: "Sum equals 753: 6 + 11 + 276 + 460 = 753.",
      },
      b: { ne: "गाउँपालिकाको सङ्ख्या ४६० छ।", en: "Check exact numbers: 6, 11, 276, 460." },
    },
    explanation: {
      ne: "नेपालमा **६ महानगरपालिका, ११ उपमहानगरपालिका, २७६ नगरपालिका (कुल २९३ न.पा.) र ४६० गाउँपालिका** गरी जम्मा ७५३ स्थानीय तह छन्।",
      en: "Nepal has **6 Metropolitan + 11 Sub-metropolitan + 276 Urban + 460 Rural = 753** local units.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Mastery IQ 01: Direction Sense Net Displacement Triangle",
    difficulty: 2,
    marks: 1,
    tags: ["loksewa", "iq", "direction"],
    ne: "राम उत्तरतर्फ **८ कि.मि.** हिँडेर दायाँ मोडिई **६ कि.मि.** पूर्वतर्फ गयो भने ऊ सुरुको बिन्दुबाट कति सोझो दूरी (Shortest distance) मा छ ?",
    en: "Ram walks **8 km North**, then turns right and walks **6 km East**. How far is he in a straight line from his starting point?",
    options: [
      { id: "a", ne: "$10\\text{ km}$", en: "$10\\text{ km}$" },
      { id: "b", ne: "$14\\text{ km}$", en: "$14\\text{ km}$" },
      { id: "c", ne: "$2\\text{ km}$", en: "$2\\text{ km}$" },
      { id: "d", ne: "$12\\text{ km}$", en: "$12\\text{ km}$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$8 + 6 = 14$ त कुल हिँडेको दूरी हो, सुरु बिन्दुबाट सोझो कर्ण दूरी होइन।",
        en: "14 km is total path length, not shortest Euclidean distance.",
      },
      d: {
        ne: "पाइथागोरस साध्य $\\sqrt{8^2 + 6^2} = \\sqrt{100} = 10$ हुन्छ।",
        en: "Use sqrt(8² + 6²) = 10 km.",
      },
    },
    explanation: {
      ne: "उत्तर र पूर्व बीच $90^\\circ$ कोण बन्ने भएकाले दूरी $= \\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = 10\\text{ km}$।",
      en: "Pythagorean hypotenuse: $\\sqrt{8^2 + 6^2} = 10\\text{ km}$.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Mastery IQ 02: Seating Rank From Both Ends",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "iq", "ranking"],
    ne: "एक लाइनमा हरि अगाडिबाट **१४ औँ** र पछाडिबाट **१९ औँ** स्थानमा छ भने लाइनमा जम्मा कति जना व्यक्ति छन् ?",
    en: "In a queue, Hari ranks **14th from the front** and **19th from the back**. How many total people are in the queue?",
    options: [
      { id: "a", ne: "$33$", en: "$33$" },
      { id: "b", ne: "$32$", en: "$32$" },
      { id: "c", ne: "$34$", en: "$34$" },
      { id: "d", ne: "$31$", en: "$31$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$14 + 19 = 33$ मा हरि दुवैतिरबाट दुई पटक गनिएको छ, त्यसैले $1$ घटाउनुपर्छ।",
        en: "Adding 14 + 19 double-counts Hari; subtract 1.",
      },
      c: { ne: "सूत्र `Total = Left + Right - 1` हो।", en: "Use L + R - 1 = 32." },
    },
    explanation: {
      ne: "कुल सङ्ख्या $= 14 + 19 - 1 = 32$।",
      en: "Total $= 14 + 19 - 1 = 32$.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Mastery IQ 03: Ratio of Ages Future Projection",
    difficulty: 4,
    marks: 1,
    tags: ["loksewa", "iq", "age"],
    ne: "हाल पिता र पुत्रको उमेर अनुपात $4:1$ छ। यदि ५ वर्षपछि तिनीहरूको उमेरको योगफल **६० वर्ष** हुन्छ भने पुत्रको **हालको उमेर** कति हो ?",
    en: "The current ratio of a father's age to his son's age is $4:1$. In $5$ years, the sum of their ages will be $60$. What is the son's **present age**?",
    options: [
      { id: "a", ne: "$12$ वर्ष", en: "$12$ years" },
      { id: "b", ne: "$15$ वर्ष", en: "$15$ years" },
      { id: "c", ne: "$10$ वर्ष", en: "$10$ years" },
      { id: "d", ne: "$8$ वर्ष", en: "$8$ years" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "यदि पुत्र १२ वर्ष भए हालको योग $60$ हुन्छ, तर ६० योग **५ वर्षपछि** मात्र पुग्ने भनिएको छ।",
        en: "If son = 12, current sum is 60; the question says sum becomes 60 AFTER 5 years.",
      },
      d: {
        ne: "५ वर्षमा दुवै जनाको ५–५ गरी जम्मा १० वर्ष बढ्छ: $(4x+5)+(x+5)=60$।",
        en: "Both age by 5 years (total +10): 5x + 10 = 60 -> x = 10.",
      },
    },
    explanation: {
      ne: "हालको योगफल $= 60 - (5 + 5) = 50$। अतः $4x + x = 50 \\implies 5x = 50 \\implies x = 10$ वर्ष।",
      en: "Present sum $= 60 - 10 = 50$; $5x = 50 \\implies x = 10$ years.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Mastery IQ 04: Painted Cube Corner vs One-Face Cuts",
    difficulty: 5,
    marks: 1,
    tags: ["loksewa", "iq", "spatial"],
    ne: "एक ठूलो रातो रङ्गिएको घनलाई बराबर **६४ साना घन ($4\\times 4\\times 4$)** मा काटिँदा **ठ्याक्कै ३ सतहमा रङ्ग लागेका** साना घन कति वटा हुन्छन् ?",
    en: "A large painted wooden cube is sliced into $64$ equal small cubes ($4\\times 4\\times 4$). How many small cubes have paint on **exactly 3 faces**?",
    options: [
      { id: "a", ne: "$16$", en: "$16$" },
      { id: "b", ne: "$24$", en: "$24$" },
      { id: "c", ne: "$12$", en: "$12$" },
      { id: "d", ne: "$8$ (सबै कुनाका घन सधैँ ८)", en: "$8$ (always the $8$ corners)" },
    ],
    correct: "d",
    whyWrong: {
      b: {
        ne: "$24$ घनमा ठ्याक्कै २ सतह रङ्ग हुन्छन् (`12 edges × (4-2)` = 24)।",
        en: "24 is the number of 2-face painted edge cubes.",
      },
      c: {
        ne: "$12$ घनको किनारा सङ्ख्या हो, कुना सङ्ख्या ८ हुन्छ।",
        en: "A cube has 12 edges and 8 vertices/corners.",
      },
    },
    explanation: {
      ne: "जुनसुकै $n\\times n\\times n$ ($n\\ge 2$) घनमा ठीक ३ सतह रङ्गिएका साना घन कुनामा मात्र हुने भएकाले सधैँ **८ वटा** हुन्छन्।",
      en: "Only corner vertices have 3 exposed faces; every cube has **8 corners**.",
    },
  },

  // ── CMAT / BSc CSIT Mastery (8 MCQs) ─────────────────────────────────────
  {
    nodeCode: "ent-cmat-quant",
    title: "CMAT Mastery Quant 01: Profit Percentage On Cost Price",
    difficulty: 1,
    marks: 1,
    tags: ["cmat", "csit", "quant"],
    ne: "कुनै सामान **रु. ५००** मा किनेर **रु. ६००** मा बेच्दा कति प्रतिशत नाफा हुन्छ ?",
    en: "An item bought for **Rs. 500** is sold for **Rs. 600**. Find the profit percentage.",
    options: [
      { id: "a", ne: "$20\\%$", en: "$20\\%$" },
      { id: "b", ne: "$16.67\\%$", en: "$16.67\\%$" },
      { id: "c", ne: "$25\\%$", en: "$25\\%$" },
      { id: "d", ne: "$10\\%$", en: "$10\\%$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "नाफा प्रतिशत सधैँ क्रयमूल्य (CP = 500) मा निकालिन्छ, विक्रयमूल्य (SP = 600) मा होइन।",
        en: "Profit % divides by Cost Price (500), not Selling Price (600).",
      },
      c: { ne: "रु. १०० नाफा / ५०० = $20\\%$, न कि $25\\%$।", en: "100 / 500 = 20%." },
    },
    explanation: {
      ne: "$\\text{Profit } \\% = \\frac{600 - 500}{500} \\times 100\\% = \\frac{100}{500} \\times 100\\% = 20\\%$।",
      en: "$\\text{Profit } \\% = \\frac{100}{500} \\times 100\\% = 20\\%$.",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "CMAT Mastery Quant 02: Train Crossing Platform Length Speed",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "csit", "quant"],
    ne: "$150\\text{ m}$ लामो रेलगाडी $54\\text{ km/hr}$ ($= 15\\text{ m/s}$) गतिमा गुड्दा $300\\text{ m}$ लामो पुल पार गर्न कति सेकेन्ड लाग्छ ?",
    en: "A $150\\text{ m}$ long train running at $54\\text{ km/hr}$ ($15\\text{ m/s}$) crosses a $300\\text{ m}$ bridge in how many seconds?",
    options: [
      { id: "a", ne: "$20\\text{ s}$", en: "$20\\text{ s}$" },
      { id: "b", ne: "$30\\text{ s}$", en: "$30\\text{ s}$" },
      { id: "c", ne: "$10\\text{ s}$", en: "$10\\text{ s}$" },
      { id: "d", ne: "$25\\text{ s}$", en: "$25\\text{ s}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "पुल पार गर्दा रेलले पुल मात्र होइन आफ्नै लम्बाइ पनि पार गर्नुपर्छ ($300 + 150 = 450\\text{ m}$)।",
        en: "Include the train's own 150 m length: total distance = 450 m.",
      },
      c: {
        ne: "$10\\text{ s}$ केवल १५० मि. खम्बा पार गर्न लाग्ने समय हो।",
        en: "10 s is for crossing a point pole.",
      },
    },
    explanation: {
      ne: "कुल दूरी $= 150 + 300 = 450\\text{ m}$; समय $= \\frac{450}{15} = 30\\text{ s}$।",
      en: "Total distance $= 150 + 300 = 450\\text{ m} \\implies t = 450 / 15 = 30\\text{ s}$.",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "CMAT Mastery Quant 03: Two-Variable Mixture Ratio Balancing",
    difficulty: 4,
    marks: 1,
    tags: ["cmat", "csit", "quant"],
    ne: "$60\\text{ L}$ दूध र पानीको मिश्रणमा दूध र पानीको अनुपात $2:1$ छ। अनुपात **$1:2$** बनाउन थप कति लिटर पानी थप्नुपर्छ ?",
    en: "A $60\\text{ L}$ mixture contains milk and water in ratio $2:1$. How many litres of **water must be added** to reverse the ratio to **$1:2$**?",
    options: [
      { id: "a", ne: "$30\\text{ L}$", en: "$30\\text{ L}$" },
      { id: "b", ne: "$40\\text{ L}$", en: "$40\\text{ L}$" },
      { id: "c", ne: "$60\\text{ L}$", en: "$60\\text{ L}$" },
      { id: "d", ne: "$20\\text{ L}$", en: "$20\\text{ L}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सुरुमा दूध $= 40\\text{ L}$, पानी $= 20\\text{ L}$ छ। अनुपात $1:2$ हुँदा पानी दूधको दोब्बर ($80\\text{ L}$) चाहिन्छ।",
        en: "Milk stays 40 L; 1:2 requires 80 L total water, so add 80 - 20 = 60 L.",
      },
      b: {
        ne: "$40\\text{ L}$ थप्दा जम्मा पानी ६० लि. भई अनुपात $40:60 = 2:3$ मात्र हुन्छ।",
        en: "Adding 40 L gives 40:60 (2:3), not 1:2.",
      },
    },
    explanation: {
      ne: "सुरुमा दूध $= 40\\text{ L}$, पानी $= 20\\text{ L}$। थपेको पानी $x$ हुँदा $\\frac{40}{20+x} = \\frac{1}{2} \\implies 20 + x = 80 \\implies x = 60\\text{ L}$।",
      en: "$\\frac{40}{20 + x} = \\frac{1}{2} \\implies x = 60\\text{ L}$.",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "CMAT Mastery Verbal 01: Antonym of 'Benevolent'",
    difficulty: 2,
    marks: 1,
    tags: ["cmat", "csit", "verbal"],
    ne: "`Benevolent` (परोपकारी / दयालु) शब्दको ठिक **विपरीतार्थक (Antonym)** शब्द कुन हो ?",
    en: "Choose the most accurate **antonym** for **`benevolent`**:",
    options: [
      { id: "a", ne: "`Generous`", en: "`Generous`" },
      { id: "b", ne: "`Altruistic`", en: "`Altruistic`" },
      { id: "c", ne: "`Compassionate`", en: "`Compassionate`" },
      { id: "d", ne: "`Malevolent` (दुष्ट / द्वेषपूर्ण)", en: "`Malevolent`" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`Generous`, `Altruistic`, `Compassionate` सबै `Benevolent` का समानार्थी हुन्।",
        en: "Generous/altruistic/compassionate are synonyms.",
      },
      b: { ne: "`Altruistic` परोपकारी हुनु हो।", en: "Altruistic aligns in meaning with benevolent." },
    },
    explanation: {
      ne: "`Bene-` (भलो/असल) को विपरीत `Male-` (खराब/हानिकारक) मूलबाट **`Malevolent`** शब्द बन्छ।",
      en: "Latin root `bene` (good) pairs inversely with `male` (evil) → **`malevolent`**.",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "CMAT Mastery Verbal 02: Idiom Meaning ('Break the ice')",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "csit", "verbal"],
    ne: "अङ्ग्रेजी मुहावरा **`Break the ice`** को सही अर्थ कुन हो ?",
    en: "What does the idiom **`to break the ice`** mean?",
    options: [
      {
        id: "a",
        ne: "अप्ठ्यारो मौनता तोडेर सहज संवाद सुरु गर्नु",
        en: "To overcome initial awkwardness and start conversation warmly",
      },
      { id: "b", ne: "चिसो पानीमा हिउँ फुटाउनु", en: "Literally shatter frozen ice for drinking" },
      { id: "c", ne: "सम्बन्ध सधैँका लागि तोड्नु", en: "End a friendship permanently" },
      { id: "d", ne: "काम बीचैमा छोड्नु", en: "Quit an assignment halfway" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "मुहावराले शाब्दिक होइन लाक्षणिक अर्थ दिन्छ।",
        en: "Idioms convey figurative rather than literal meanings.",
      },
      c: {
        ne: "यसले सम्बन्ध जोड्न सुरुवात गर्नु जनाउँछ, तोड्नु होइन।",
        en: "It eases tension to connect, not sever ties.",
      },
    },
    explanation: {
      ne: "नयाँ समूह वा बैठकमा संकोच र सन्नाटा तोडेर कुराकानी थालनी गर्नुलाई `Break the ice` भनिन्छ।",
      en: "`Break the ice` means easing social tension to get conversation flowing.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "CMAT Mastery Logic 01: CSIT OSI Layer Data Link MAC Address",
    difficulty: 2,
    marks: 1,
    tags: ["csit", "cmat", "networking"],
    ne: "७-तह OSI मोडलमा भौतिक **MAC ठेगाना (Physical Address)** र फ्रेमिङ कुन तहमा सञ्चालन हुन्छ ?",
    en: "Which OSI Reference Model layer handles physical **MAC addressing** and error-checked frames?",
    options: [
      { id: "a", ne: "Network Layer (Layer 3)", en: "Network Layer (Layer 3)" },
      { id: "b", ne: "Data Link Layer (Layer 2)", en: "Data Link Layer (Layer 2)" },
      { id: "c", ne: "Transport Layer (Layer 4)", en: "Transport Layer (Layer 4)" },
      { id: "d", ne: "Session Layer (Layer 5)", en: "Session Layer (Layer 5)" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "Network Layer (Layer 3) ले तार्किक **IP ठेगाना** र राउटिङ हेर्छ।",
        en: "Layer 3 handles logical IP addresses and routing.",
      },
      c: {
        ne: "Transport Layer (Layer 4) ले TCP/UDP पोर्ट र सेग्मेन्ट हेर्छ।",
        en: "Layer 4 handles TCP/UDP ports.",
      },
    },
    explanation: {
      ne: "Layer 2 (**Data Link Layer**) ले MAC ठेगाना प्रयोग गरी स्थानीय LAN भित्र Switch मार्फत फ्रेम पठाउँछ।",
      en: "**Data Link Layer (Layer 2)** formats frames and resolves hardware MAC addresses.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "CMAT Mastery Logic 02: Stack LIFO Operation Sequence Output",
    difficulty: 3,
    marks: 1,
    tags: ["csit", "logic", "data-structures"],
    ne: "खाली **Stack (LIFO)** मा क्रमशः `PUSH(5)`, `PUSH(9)`, `POP()`, `PUSH(3)`, `POP()` चलाएपछि अब माथि (**Top**) मा कुन मान रहन्छ ?",
    en: "Starting with an empty **Stack (LIFO)**, execute: `PUSH(5)`, `PUSH(9)`, `POP()`, `PUSH(3)`, `POP()`. What element remains at the top?",
    options: [
      { id: "a", ne: "$9$", en: "$9$" },
      { id: "b", ne: "$3$", en: "$3$" },
      { id: "c", ne: "$5$", en: "$5$" },
      { id: "d", ne: "स्ट्याक खाली हुन्छ", en: "Stack is empty" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "`9` पहिलो `POP()` मै बाहिरिइसकेको छ।", en: "9 was popped by the first POP()." },
      b: { ne: "`3` दोस्रो `POP()` ले बाहिर निकालिसक्यो।", en: "3 was popped by the second POP()." },
    },
    explanation: {
      ne: "`[5]` $\\to$ `[5, 9]` $\\to$ POP (`[5]`) $\\to$ `[5, 3]` $\\to$ POP (`[5]` बाँकी)। अतः **5** माथि रहन्छ।",
      en: "After popping 9 then popping 3, **`5`** stays at the top of the stack.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "CMAT Mastery Logic 03: Two's Complement Binary Negative Representation",
    difficulty: 3,
    marks: 1,
    tags: ["csit", "logic", "binary"],
    ne: "८-बिट **2's Complement** प्रणालीमा `0000 0110` ($+6$) को ऋणात्मक रूप **$-6$** कसरी लेखिन्छ ?",
    en: "In 8-bit **2's complement** binary representation, how is **$-6$** written (given $+6 = 0000\\,0110_2$)?",
    options: [
      { id: "a", ne: "`1111 1001`", en: "`1111 1001`" },
      { id: "b", ne: "`1000 0110`", en: "`1000 0110`" },
      { id: "c", ne: "`1111 1011`", en: "`1111 1011`" },
      { id: "d", ne: "`1111 1010`", en: "`1111 1010`" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`1111 1001` त **1's complement** मात्र हो; यसमा $+1$ जोड्न बाँकी छ।",
        en: "1111 1001 is 1's complement; add 1 to obtain 2's complement.",
      },
      b: { ne: "`1000 0110` Signed-magnitude रूप हो।", en: "1000 0110 is sign-magnitude representation." },
    },
    explanation: {
      ne: "1's complement (`1111 1001`) + `1` = **`1111 1010`**।",
      en: "Flip bits of `0000 0110` → `1111 1001`, add `1` → **`1111 1010`**.",
    },
  },
];

/** Publishes all 48 Entrance & Loksewa mastery bank questions idempotently. */
export async function seedWave31EntranceMasteryBank(
  content: ContentService,
  people: StaffPool,
  entranceNodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedQuestionBank(
    content,
    people,
    entranceNodes,
    WAVE31_ENTRANCE_MASTERY_QUESTIONS,
    stats,
    existingTitles,
  );
}

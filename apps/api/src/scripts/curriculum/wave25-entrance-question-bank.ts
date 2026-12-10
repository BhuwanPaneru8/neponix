import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

/**
 * Wave 25 — Entrance & Loksewa High-Yield Question Bank (48 MCQs: 16 IOE, 16 CEE, 8 Loksewa, 8 CMAT/CSIT).
 * 16 Easy (difficulty 1-2), 16 Medium (difficulty 3), 16 Hard (difficulty 4-5).
 */
export const WAVE25_ENTRANCE_QUESTIONS: BankQuestionSpec[] = [
  // ── IOE Engineering Entrance (16 questions) ─────────────────────────────────
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Bank Phys 01: Dimensions of Planck's Constant",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "physics", "dimensions"],
    ne: "प्ल्याङ्क स्थिराङ्क ($h$) को विमीय सूत्र (Dimensional formula) कुन भौतिक राशिसँग बराबर हुन्छ ?",
    en: "The dimensional formula of Planck's constant ($h$) is identical to that of:",
    options: [
      { id: "a", ne: "रेखीय संवेग (Linear momentum)", en: "Linear momentum" },
      { id: "b", ne: "कोणीय संवेग (Angular momentum)", en: "Angular momentum" },
      { id: "c", ne: "बल आघूर्ण (Torque)", en: "Torque" },
      { id: "d", ne: "सामर्थ्य (Power)", en: "Power" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "रेखीय संवेग $[MLT^{-1}]$ हो, तर $h = E/f \\implies [ML^2T^{-1}]$।",
        en: "Linear momentum is [MLT⁻¹], whereas h is [ML²T⁻¹].",
      },
      c: { ne: "टर्क ऊर्जाजस्तै $[ML^2T^{-2}]$ हुन्छ।", en: "Torque has dimensions of energy [ML²T⁻²]." },
    },
    explanation: {
      ne: "$h = E/\\nu \\implies [ML^2T^{-2}]/[T^{-1}] = [ML^2T^{-1}]$, जुन कोणीय संवेग $L = mvr$ सँग बराबर छ।",
      en: "$[h] = [E]/[\\nu] = [ML^2T^{-1}]$, matching angular momentum $L = mvr$.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Bank Phys 02: Projectile Angle for Equal Range and Max Height",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "physics", "kinematics"],
    ne: "प्रक्षेपणको (Projectile) कुन कोण $\\theta$ मा क्षैतिज दूरी (Range) र अधिकतम उचाइ बराबर हुन्छन् ?",
    en: "At what angle of projection $\\theta$ is the horizontal range equal to the maximum height of a projectile?",
    options: [
      { id: "a", ne: "$\\tan^{-1}(4)$", en: "$\\tan^{-1}(4)$" },
      { id: "b", ne: "$45^\\circ$", en: "$45^\\circ$" },
      { id: "c", ne: "$\\tan^{-1}(2)$", en: "$\\tan^{-1}(2)$" },
      { id: "d", ne: "$60^\\circ$", en: "$60^\\circ$" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "$45^\\circ$ मा $R = 4H$ हुन्छ, $R = H$ होइन।", en: "At 45°, R = 4H rather than R = H." },
      c: {
        ne: "सूत्र $R = \\frac{4H}{\\tan\\theta}$ प्रयोग गर्दा $\\tan\\theta = 4$ आउँछ।",
        en: "Using R tan θ = 4H gives tan θ = 4.",
      },
    },
    explanation: {
      ne: "$\\frac{u^2 \\sin 2\\theta}{g} = \\frac{u^2 \\sin^2\\theta}{2g} \\implies 2\\sin\\theta\\cos\\theta = \\frac{\\sin^2\\theta}{2} \\implies \\tan\\theta = 4$।",
      en: "Equating $R = H$ yields $2\\cos\\theta = \\frac{1}{2}\\sin\\theta \\implies \\theta = \\tan^{-1}(4)$.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Bank Phys 03: Carnot Engine Maximum Efficiency",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "physics", "thermodynamics"],
    ne: "एक कार्नो इन्जिन (Carnot engine) $227^\\circ\\text{C}$ र $27^\\circ\\text{C}$ तापक्रम बिच चल्छ। यसको अधिकतम दक्षता कति हुन्छ ?",
    en: "A Carnot engine operates between $227^\\circ\\text{C}$ and $27^\\circ\\text{C}$. What is its maximum possible efficiency?",
    options: [
      { id: "a", ne: "$88\\%$", en: "$88\\%$" },
      { id: "b", ne: "$20\\%$", en: "$20\\%$" },
      { id: "c", ne: "$40\\%$", en: "$40\\%$" },
      { id: "d", ne: "$60\\%$", en: "$60\\%$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सेल्सियस होइन, केल्भिन (Kelvin) तापक्रम प्रयोग गर्नुहोस्।",
        en: "Convert °C to Kelvin first before computing 1 - T2/T1.",
      },
      d: {
        ne: "$T_2/T_1 = 300/500 = 0.6$ हो; दक्षता $1 - 0.6 = 0.4$ (४०%) हुन्छ।",
        en: "300/500 = 0.6, so efficiency is 1 - 0.6 = 40%, not 60%.",
      },
    },
    explanation: {
      ne: "$T_1 = 500\\text{ K}, T_2 = 300\\text{ K} \\implies \\eta = 1 - \\frac{300}{500} = 0.4 = 40\\%$।",
      en: "$T_1 = 500\\text{ K}, T_2 = 300\\text{ K} \\implies \\eta = 1 - 300/500 = 40\\%$.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Bank Phys 04: Wire Stretched to Double Length Resistance",
    difficulty: 5,
    marks: 1,
    tags: ["ioe", "physics", "electricity"],
    ne: "समान आयतन कायम राख्दै $10\\ \\Omega$ अवरोध भएको तारलाई तानेर लम्बाइ **दोब्बर** बनाइयो। नयाँ अवरोध कति हुन्छ ?",
    en: "A $10\\ \\Omega$ wire is stretched uniformly to **double** its length at constant volume. Find its new resistance.",
    options: [
      { id: "a", ne: "$20\\ \\Omega$", en: "$20\\ \\Omega$" },
      { id: "b", ne: "$30\\ \\Omega$", en: "$30\\ \\Omega$" },
      { id: "c", ne: "$5\\ \\Omega$", en: "$5\\ \\Omega$" },
      { id: "d", ne: "$40\\ \\Omega$", en: "$40\\ \\Omega$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "लम्बाइ दोब्बर हुँदा क्षेत्रफल पनि आधा हुन्छ, त्यसैले $R \\propto l^2$ हुन्छ।",
        en: "Cross-sectional area also halves at constant volume, so R scales as n².",
      },
      c: {
        ne: "तार तानेपछि अवरोध घट्दैन, बढ्छ।",
        en: "Stretching increases resistance rather than decreasing it.",
      },
    },
    explanation: {
      ne: "आयतन स्थिर रहँदा $R' = n^2 R = 2^2 \\times 10 = 40\\ \\Omega$।",
      en: "At constant volume, $R' = n^2 R = 2^2 \\times 10 = 40\\ \\Omega$.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Bank Chem 01: Hybridisation of Carbon in Ethyne",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "chemistry", "bonding"],
    ne: "इथाइन ($\\text{C}_2\\text{H}_2$) मा प्रत्येक कार्बन परमाणुको हाइब्रिडाइजेसन (Hybridisation) के हुन्छ ?",
    en: "What is the hybridisation state of each carbon atom in ethyne ($\\text{C}_2\\text{H}_2$)?",
    options: [
      { id: "a", ne: "$sp$", en: "$sp$" },
      { id: "b", ne: "$sp^2$", en: "$sp^2$" },
      { id: "c", ne: "$sp^3$", en: "$sp^3$" },
      { id: "d", ne: "$dsp^2$", en: "$dsp^2$" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "$sp^2$ इथिन ($\\text{C}_2\\text{H}_4$) मा हुन्छ।", en: "sp² occurs in ethene (double bond)." },
      c: { ne: "$sp^3$ इथेन ($\\text{C}_2\\text{H}_6$) मा हुन्छ।", en: "sp³ occurs in ethane (single bonds)." },
    },
    explanation: {
      ne: "इथाइनमा २ $\\sigma$ र २ $\\pi$ बन्धन भएकाले कार्बन **$sp$** हाइब्रिडाइज्ड र रेखीय ($180^\\circ$) हुन्छ।",
      en: "Each carbon in $\\text{H-C}\\equiv\\text{C-H}$ forms $2\\sigma$ bonds, giving **$sp$** hybridisation.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Bank Chem 02: pH of 0.001 M HCl Solution",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "chemistry", "ionic-equilibrium"],
    ne: "$25^\\circ\\text{C}$ मा $0.001\\text{ M}$ $\\text{HCl}$ घोलको $\\text{pH}$ मान कति हुन्छ ?",
    en: "What is the $\\text{pH}$ of a $0.001\\text{ M}$ $\\text{HCl}$ aqueous solution at $25^\\circ\\text{C}$?",
    options: [
      { id: "a", ne: "$1$", en: "$1$" },
      { id: "b", ne: "$3$", en: "$3$" },
      { id: "c", ne: "$11$", en: "$11$" },
      { id: "d", ne: "$2$", en: "$2$" },
    ],
    correct: "b",
    whyWrong: {
      c: {
        ne: "$11$ त क्षारीय $\\text{pOH}$ हो; $\\text{HCl}$ कडा अम्ल हो।",
        en: "11 would be basic; HCl is a strong acid (pH < 7).",
      },
      d: { ne: "$0.001 = 10^{-3}$ हो, $10^{-2}$ होइन।", en: "0.001 is 10⁻³, so -log(10⁻³) = 3." },
    },
    explanation: {
      ne: "$[\\text{H}^+] = 10^{-3}\\text{ M} \\implies \\text{pH} = -\\log_{10}(10^{-3}) = 3$।",
      en: "$\\text{pH} = -\\log_{10}(10^{-3}) = 3$.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Bank Chem 03: Faraday's First Law Copper Deposition",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "chemistry", "electrochemistry"],
    ne: "$\\text{CuSO}_4$ को घोलबाट $1$ मोल तामा ($\text{Cu}$) जम्मा गर्न कति फ्याराडे (Faraday) चार्ज आवश्यक पर्दछ ?",
    en: "How many Faradays of electricity are required to deposit $1\\text{ mol}$ of copper from $\\text{CuSO}_4$ solution?",
    options: [
      { id: "a", ne: "$1\\text{ F}$", en: "$1\\text{ F}$" },
      { id: "b", ne: "$0.5\\text{ F}$", en: "$0.5\\text{ F}$" },
      { id: "c", ne: "$2\\text{ F}$", en: "$2\\text{ F}$" },
      { id: "d", ne: "$4\\text{ F}$", en: "$4\\text{ F}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$\\text{Cu}^{2+}$ आयनलाई २ इलेक्ट्रोन चाहिन्छ।",
        en: "Cu²⁺ requires 2 electrons per ion, not 1.",
      },
      d: {
        ne: "प्रतिक्रिया $\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$ हो।",
        en: "Reduction is Cu²⁺ + 2e⁻ → Cu, needing 2 F per mole.",
      },
    },
    explanation: {
      ne: "$1$ मोल $\\text{Cu}^{2+}$ घटाउन $2$ मोल इलेक्ट्रोन अर्थात् **$2\\text{ F}$** चार्ज चाहिन्छ।",
      en: "$\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$ requires $2\\text{ F}$ per mole.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Bank Chem 04: First-Order Reaction Half-Life Independence",
    difficulty: 5,
    marks: 1,
    tags: ["ioe", "chemistry", "kinetics"],
    ne: "पहिलो क्रमको प्रतिक्रिया (First-order reaction) को अर्ध-आयु ($t_{1/2} = 0.693/k$) प्रारम्भिक सान्द्रता $[A]_0$ मा कसरी निर्भर हुन्छ ?",
    en: "For a first-order reaction, how does the half-life ($t_{1/2}$) depend on the initial concentration $[A]_0$?",
    options: [
      { id: "a", ne: "$[A]_0$ सँग समानुपातिक", en: "Directly proportional to $[A]_0$" },
      { id: "b", ne: "$[A]_0$ सँग व्युत्क्रमानुपातिक", en: "Inversely proportional to $[A]_0$" },
      { id: "c", ne: "$[A]_0^2$ सँग व्युत्क्रमानुपातिक", en: "Inversely proportional to $[A]_0^2$" },
      { id: "d", ne: "$[A]_0$ बाट स्वतन्त्र (Independent)", en: "Independent of $[A]_0$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "यो शून्य-क्रम (Zero-order) प्रतिक्रियाको गुण हो।",
        en: "Proportional to [A]0 holds for zero-order reactions.",
      },
      b: {
        ne: "यो दोस्रो-क्रम (Second-order) प्रतिक्रियाको गुण हो।",
        en: "Inversely proportional to [A]0 holds for second-order reactions.",
      },
    },
    explanation: {
      ne: "पहिलो क्रमको लागि $t_{1/2} = \\frac{\\ln 2}{k}$, जसमा $[A]_0$ पद नै हुँदैन।",
      en: "$t_{1/2} = \\frac{0.693}{k}$ contains no $[A]_0$ term, so it is independent of initial concentration.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Bank Math 01: Standard Trigonometric Limit",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "maths", "limits"],
    ne: "मान निकाल्नुहोस्: $\\lim_{x \\to 0} \\frac{\\sin 5x}{3x}$",
    en: "Evaluate: $\\lim_{x \\to 0} \\frac{\\sin 5x}{3x}$",
    options: [
      { id: "a", ne: "$\\frac{5}{3}$", en: "$\\frac{5}{3}$" },
      { id: "b", ne: "$\\frac{3}{5}$", en: "$\\frac{3}{5}$" },
      { id: "c", ne: "$1$", en: "$1$" },
      { id: "d", ne: "$0$", en: "$0$" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "अंश र हर उल्टो नपार्नुहोस्।", en: "Numerator carries 5, denominator carries 3." },
      c: { ne: "$\\frac{\\sin kx}{x} \\to k$ हुन्छ, $1$ होइन।", en: "lim (sin 5x)/x = 5, not 1." },
    },
    explanation: {
      ne: "$\\frac{5}{3} \\lim_{x\\to 0}\\frac{\\sin 5x}{5x} = \\frac{5}{3} \\times 1 = \\frac{5}{3}$।",
      en: "$\\frac{5}{3} \\lim_{x\\to 0}\\frac{\\sin 5x}{5x} = \\frac{5}{3}$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Bank Math 02: Derivative of Exponential Composite",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "maths", "calculus"],
    ne: "यदि $y = e^{x^2}$ भए $\\frac{dy}{dx}$ कति हुन्छ ?",
    en: "If $y = e^{x^2}$, find $\\frac{dy}{dx}$.",
    options: [
      { id: "a", ne: "$e^{x^2}$", en: "$e^{x^2}$" },
      { id: "b", ne: "$2x e^{x^2}$", en: "$2x e^{x^2}$" },
      { id: "c", ne: "$x^2 e^{x^2 - 1}$", en: "$x^2 e^{x^2 - 1}$" },
      { id: "d", ne: "$2 e^{2x}$", en: "$2 e^{2x}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "Chain rule अनुसार $x^2$ को अवकलज $2x$ ले गुणा गर्नुपर्छ।",
        en: "Apply the chain rule: multiply by d/dx(x²) = 2x.",
      },
      c: {
        ne: "Power rule होइन, Exponential rule प्रयोग हुन्छ।",
        en: "This is an exponential function, not a power function.",
      },
    },
    explanation: {
      ne: "शृङ्खला नियम (Chain rule): $\\frac{d}{dx}(e^{x^2}) = e^{x^2} \\cdot 2x = 2xe^{x^2}$।",
      en: "By the chain rule, $\\frac{dy}{dx} = 2x e^{x^2}$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Bank Math 03: Definite Integral of Sine over Zero to Pi",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "maths", "calculus"],
    ne: "मान निकाल्नुहोस्: $\\int_0^\\pi \\sin x\\,dx$",
    en: "Evaluate the definite integral: $\\int_0^\\pi \\sin x\\,dx$",
    options: [
      { id: "a", ne: "$0$", en: "$0$" },
      { id: "b", ne: "$1$", en: "$1$" },
      { id: "c", ne: "$2$", en: "$2$" },
      { id: "d", ne: "$-2$", en: "$-2$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$0$ देखि $2\\pi$ सम्म समाकलन गर्दा मात्र $0$ हुन्छ।",
        en: "The integral is 0 over [0, 2π], not [0, π].",
      },
      b: { ne: "$1$ त $[0, \\pi/2]$ को क्षेत्रफल मात्र हो।", en: "1 is the area over [0, π/2] only." },
    },
    explanation: {
      ne: "$[-\\cos x]_0^\\pi = -\\cos\\pi - (-\\cos 0) = -(-1) + 1 = 2$।",
      en: "$[-\\cos x]_0^\\pi = -(-1) - (-1) = 2$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Bank Math 04: Perpendicular Vector Dot Product",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "maths", "vectors"],
    ne: "यदि भेक्टर $\\vec{a} = 2\\hat{i} + k\\hat{j} - \\hat{k}$ र $\\vec{b} = 3\\hat{i} - 2\\hat{j} + 4\\hat{k}$ **लम्ब (Perpendicular)** भए $k$ को मान कति हुन्छ ?",
    en: "If $\\vec{a} = 2\\hat{i} + k\\hat{j} - \\hat{k}$ and $\\vec{b} = 3\\hat{i} - 2\\hat{j} + 4\\hat{k}$ are **perpendicular**, find $k$.",
    options: [
      { id: "a", ne: "$-1$", en: "$-1$" },
      { id: "b", ne: "$2$", en: "$2$" },
      { id: "c", ne: "$3$", en: "$3$" },
      { id: "d", ne: "$1$", en: "$1$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$6 - 2k - 4 = 0 \\implies 2 - 2k = 0 \\implies k = +1$।",
        en: "6 - 2k - 4 = 0 solves to 2k = 2, so k = +1.",
      },
      b: {
        ne: "अदिश गुणनफल शून्यसँग बराबर गर्नुहोस्।",
        en: "Set dot product equal to 0: 2(3) + k(-2) + (-1)(4) = 0.",
      },
    },
    explanation: {
      ne: "$\\vec{a}\\cdot\\vec{b} = 6 - 2k - 4 = 0 \\implies 2k = 2 \\implies k = 1$।",
      en: "$\\vec{a}\\cdot\\vec{b} = 6 - 2k - 4 = 0 \\implies k = 1$.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Bank Eng 01: Subject-Verb Agreement with 'Neither...Nor'",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "english", "grammar"],
    ne: "सही क्रिया छान्नुहोस्: *Neither the teacher nor the students ____ aware of the schedule change.*",
    en: "Choose the correct verb: *Neither the teacher nor the students ____ aware of the schedule change.*",
    options: [
      { id: "a", ne: "was", en: "was" },
      { id: "b", ne: "were", en: "were" },
      { id: "c", ne: "has been", en: "has been" },
      { id: "d", ne: "is", en: "is" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "'Neither...nor' मा क्रिया नजिकको कर्ता ('the students' — बहुवचन) अनुसार हुन्छ।",
        en: "With 'neither...nor', the verb agrees with the nearer subject ('students', plural).",
      },
      c: { ne: "'has been' एकवचन क्रिया हो।", en: "'has been' is singular." },
    },
    explanation: {
      ne: "नजिकको कर्ता *the students* बहुवचन भएकाले **were** सही हुन्छ।",
      en: "The nearer subject *the students* is plural, so **were** is correct.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Bank Eng 02: Correct Preposition After 'Accused'",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "english", "prepositions"],
    ne: "खाली ठाउँ भर्नुहोस्: *He was accused ____ leaking the blueprint.*",
    en: "Fill in the blank: *He was accused ____ leaking the blueprint.*",
    options: [
      { id: "a", ne: "for", en: "for" },
      { id: "b", ne: "with", en: "with" },
      { id: "c", ne: "of", en: "of" },
      { id: "d", ne: "about", en: "about" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "अङ्ग्रेजीमा 'accuse' पछि सधैँ 'of' आउँछ ('charge' पछि 'with')।",
        en: "'Accuse' collocates with 'of' (unlike 'charge with').",
      },
      b: { ne: "'charged with' हुन्छ तर 'accused of' हुन्छ।", en: "Use 'charged with', 'accused of'." },
    },
    explanation: {
      ne: "**accused of + V-ing/noun** मानक अङ्ग्रेजी प्रयोग हो।",
      en: "**Accused of** is the fixed collocation.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Bank Eng 03: Third Conditional Sentence Structure",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "english", "conditionals"],
    ne: "वाक्य पूरा गर्नुहोस्: *If she had studied harder, she ____ the entrance exam.*",
    en: "Complete the sentence: *If she had studied harder, she ____ the entrance exam.*",
    options: [
      { id: "a", ne: "will pass", en: "will pass" },
      { id: "b", ne: "would pass", en: "would pass" },
      { id: "c", ne: "had passed", en: "had passed" },
      { id: "d", ne: "would have passed", en: "would have passed" },
    ],
    correct: "d",
    whyWrong: {
      b: {
        ne: "'If + had + V3' भएको Type 3 conditional मा मुख्य खण्डमा 'would have + V3' आउँछ।",
        en: "Type 3 conditional requires 'would have + past participle'.",
      },
      c: { ne: "मुख्य खण्डमा modal ('would have') चाहिन्छ।", en: "Main clause needs 'would have passed'." },
    },
    explanation: {
      ne: "Type 3 (भूतकालको काल्पनिक अवस्था): `If + S + had + V3, S + would have + V3`।",
      en: "Third conditional uses `If + past perfect, ... would have + V3`.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Bank Eng 04: Word Stress Syllable Identification",
    difficulty: 5,
    marks: 1,
    tags: ["ioe", "english", "phonetics"],
    ne: "शब्द *'photography'* मा प्राथमिक शब्द-बल (Primary stress) कुन अक्षरखण्ड (Syllable) मा पर्दछ ?",
    en: "In the word *'photography'*, on which syllable does the primary stress fall?",
    options: [
      { id: "a", ne: "दोस्रो (-TOG-)", en: "Second (-TOG-)" },
      { id: "b", ne: "पहिलो (PHO-)", en: "First (PHO-)" },
      { id: "c", ne: "तेस्रो (-ra-)", en: "Third (-ra-)" },
      { id: "d", ne: "चौथो (-phy)", en: "Fourth (-phy)" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "'photograph' मा पहिलो अक्षरमा बल पर्छ, तर '-y' प्रत्यय लाग्दा एक स्थान पछाडि सर्छ।",
        en: "'PHO-tograph' stresses the 1st, but '-graphy' shifts stress to the 2nd: pho-TOG-ra-phy.",
      },
      c: {
        ne: "'-graphy' शब्दमा अन्तिमबाट तेस्रोमा stress पर्छ।",
        en: "Words ending in -graphy take antepenultimate stress.",
      },
    },
    explanation: {
      ne: "`-graphy` बाट अन्त्य हुने शब्दमा अन्तिमबाट तेस्रो (pho-**TOG**-ra-phy, दोस्रो) खण्डमा बल पर्दछ।",
      en: "Suffix `-graphy` pulls primary stress onto the preceding syllable: pho-**TOG**-ra-phy.",
    },
  },

  // ── CEE Medical Entrance (16 questions) ─────────────────────────────────────
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Bank Zoo 01: Powerhouse of Cell ATP Synthesis",
    difficulty: 1,
    marks: 1,
    tags: ["cee", "zoology", "cell-biology"],
    ne: "युकेरियोटिक कोषमा अक्सिडेटिभ फस्फोरिलेसनद्वारा **ATP उत्पादन** गर्ने प्रमुख अङ्ग कुन हो ?",
    en: "Which eukaryotic organelle is the primary site of **ATP production** via oxidative phosphorylation?",
    options: [
      { id: "a", ne: "राइबोसोम", en: "Ribosome" },
      { id: "b", ne: "माइटोकन्ड्रिया", en: "Mitochondria" },
      { id: "c", ne: "गल्गी बडी", en: "Golgi apparatus" },
      { id: "d", ne: "लाइसोसोम", en: "Lysosome" },
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "राइबोसोम प्रोटिन संश्लेषणको केन्द्र हो।", en: "Ribosomes synthesize proteins." },
      d: {
        ne: "लाइसोसोम पाचन इन्जाइम (Suicidal bag) को थैली हो।",
        en: "Lysosomes contain hydrolytic enzymes.",
      },
    },
    explanation: {
      ne: "माइटोकन्ड्रियाको क्रिस्टी (Cristae) मा इलेक्ट्रॉन ट्रान्सपोर्ट र ATP संश्लेषण हुन्छ।",
      en: "Mitochondrial inner membrane (cristae) houses the ETC and ATP synthase.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Bank Zoo 02: Human Heart Pacemaker Node",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "zoology", "physiology"],
    ne: "मानव मुटुको **प्राकृतिक पेसमेकर (Natural pacemaker)** भनेर कुन भागलाई चिनिन्छ ?",
    en: "Which structure is known as the **natural pacemaker** of the human heart?",
    options: [
      { id: "a", ne: "SA नोड (Sinoatrial node)", en: "SA node" },
      { id: "b", ne: "AV नोड", en: "AV node" },
      { id: "c", ne: "बन्डल अफ हिस", en: "Bundle of His" },
      { id: "d", ne: "पुरकिन्जे फाइबर", en: "Purkinje fibres" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "AV नोडले आवेग रोकेर भ्यान्ट्रिकलमा पठाउँछ, सुरुवात SA नोडले गर्छ।",
        en: "AV node relays the impulse; SA node initiates it.",
      },
      d: {
        ne: "पुरकिन्जे फाइबरले भ्यान्ट्रिकलको भित्तामा आवेग फैलाउँछन्।",
        en: "Purkinje fibres distribute impulses through ventricular walls.",
      },
    },
    explanation: {
      ne: "दायाँ आलिन्द (Right atrium) को माथिल्लो कुनामा रहेको **SA नोड** ले मुटुको धड्कन (~72/min) सुरु गर्छ।",
      en: "The **SA node** in the right atrium initiates rhythmic cardiac impulses (~72 bpm).",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Bank Zoo 03: Functional Unit of Kidney",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "zoology", "excretion"],
    ne: "मानव मृगौलामा अल्ट्राफिल्ट्रेसन कहाँ सम्पन्न हुन्छ ?",
    en: "Where does ultrafiltration occur inside a human nephron?",
    options: [
      { id: "a", ne: "हेन्लेको लुप (Loop of Henle)", en: "Loop of Henle" },
      { id: "b", ne: "डिस्टल कन्भोल्युटेड ट्युब्युल", en: "Distal convoluted tubule" },
      { id: "c", ne: "ग्लोमेरुलस र बोम्यान क्याप्सुल", en: "Glomerulus and Bowman's capsule" },
      { id: "d", ne: "कलेक्टिङ डक्ट", en: "Collecting duct" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "हेन्लेको लुप पिसाब गाढा (Concentration) बनाउने भाग हो।",
        en: "Loop of Henle concentrates urine via countercurrent mechanism.",
      },
      d: {
        ne: "कलेक्टिङ डक्टले अन्तिम पानी पुनःशोषण गर्छ।",
        en: "Collecting duct performs final ADH-regulated water reabsorption.",
      },
    },
    explanation: {
      ne: "उच्च रक्तचापका कारण **ग्लोमेरुलस** बाट **बोम्यान क्याप्सुल** मा रगत छानिने प्रक्रिया नै अल्ट्राफिल्ट्रेसन हो।",
      en: "High hydrostatic pressure in the **glomerulus** filters plasma into **Bowman's capsule**.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Bank Zoo 04: Bohr Effect on Oxyhaemoglobin Curve",
    difficulty: 5,
    marks: 1,
    tags: ["cee", "zoology", "respiration"],
    ne: "तन्तुमा $\\text{CO}_2$ र $\\text{H}^+$ बढ्दा (pH घट्दा) अक्सिहेमोग्लोबिन विघटन वक्र (Dissociation curve) कतातिर सर्छ ?",
    en: "When tissue $\\text{CO}_2$ rises and pH drops (Bohr effect), which way does the oxyhaemoglobin dissociation curve shift?",
    options: [
      { id: "a", ne: "बायाँतिर (Left shift)", en: "To the left" },
      { id: "b", ne: "कुनै परिवर्तन हुँदैन", en: "No shift" },
      { id: "c", ne: "माथितिर मात्र", en: "Vertically upward" },
      {
        id: "d",
        ne: "दायाँतिर (Right shift — छिटो $\\text{O}_2$ छोड्छ)",
        en: "To the right (promotes $\\text{O}_2$ unloading)",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "बायाँ सरेमा हेमोग्लोबिनले अक्सिजन कसेर समात्छ (फोक्सोमा उच्च pH मा)।",
        en: "Left shift increases O2 affinity (seen in lungs at lower CO2 / higher pH).",
      },
      b: {
        ne: "अम्लता र तापक्रमले वक्रलाई स्पष्ट रूपले सार्छ।",
        en: "Both pH and temperature shift the sigmoid curve.",
      },
    },
    explanation: {
      ne: "बोहर प्रभावअनुसार उच्च $\\text{CO}_2$ र कम pH ले वक्रलाई **दायाँतिर** सार्छ ताकि सक्रिय तन्तुले बढी $\\text{O}_2$ पाओस्।",
      en: "The Bohr effect shifts the curve **right**, lowering Hb affinity so active tissues unload $\\text{O}_2$ readily.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Bank Bot 01: Primary Product of Light Reaction",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "botany", "photosynthesis"],
    ne: "प्रकाश संश्लेषणको प्रकाश प्रतिक्रिया (Light reaction) कहाँ हुन्छ र यसले के उत्पादन गर्छ ?",
    en: "Where does the light-dependent reaction of photosynthesis occur, and what assimilatory power does it produce?",
    options: [
      { id: "a", ne: "थाइलाकोइड झिल्ली (Grana), ATP र NADPH", en: "Thylakoid membrane (Grana), ATP & NADPH" },
      { id: "b", ne: "स्ट्रोमा (Stroma), ग्लुकोज", en: "Stroma, Glucose" },
      { id: "c", ne: "साइटोप्लाज्म, पाइरुभेट", en: "Cytoplasm, Pyruvate" },
      { id: "d", ne: "माइटोकन्ड्रिया, $\\text{CO}_2$", en: "Mitochondria, $\\text{CO}_2$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "स्ट्रोमामा केल्भिन चक्र (Dark reaction) भई ग्लुकोज बन्छ।",
        en: "Stroma is where the Calvin cycle fixes CO2 into sugar.",
      },
      c: { ne: "साइटोप्लाज्ममा ग्लाइकोलाइसिस हुन्छ।", en: "Glycolysis happens in the cytoplasm." },
    },
    explanation: {
      ne: "क्लोरोप्लास्टको **थाइलाकोइड (Grana)** मा प्रकाश प्रतिक्रिया भई **ATP र NADPH** (साथै $\\text{O}_2$) बन्छ।",
      en: "Thylakoid membranes generate **ATP and NADPH** (and release $\\text{O}_2$ from photolysis of water).",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Bank Bot 02: First Stable Product in C4 Plants",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "botany", "photosynthesis"],
    ne: "मकै र उखु जस्ता $C_4$ बिरुवामा $\\text{CO}_2$ स्थिरीकरणपछि बन्ने **पहिलो स्थिर यौगिक** कुन हो ?",
    en: "What is the **first stable product** of $\\text{CO}_2$ fixation in $C_4$ plants such as maize and sugarcane?",
    options: [
      { id: "a", ne: "३-फस्फोग्लिसरिक अम्ल (3-PGA)", en: "3-Phosphoglyceric acid (3-PGA)" },
      { id: "b", ne: "अक्सालोएसिटिक अम्ल (OAA — 4C)", en: "Oxaloacetic acid (OAA — 4C)" },
      { id: "c", ne: "रिबुलोज बाइफस्फेट (RuBP)", en: "RuBP" },
      { id: "d", ne: "म्यालिक अम्ल", en: "Malic acid" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "3-PGA (३-कार्बन) त $C_3$ बिरुवाको पहिलो उत्पादन हो।",
        en: "3-PGA is the first stable product of C3 plants.",
      },
      c: {
        ne: "RuBP त $C_3$ चक्रको $\\text{CO}_2$ ग्राहक (Acceptor) हो।",
        en: "RuBP is the CO2 acceptor in C3 plants.",
      },
    },
    explanation: {
      ne: "मेसोफिल कोषमा PEP कार्बोक्सिलेजले $\\text{CO}_2$ ग्रहण गरी ४-कार्बन **OAA** बनाउँछ।",
      en: "PEP carboxylase fixes $\\text{CO}_2$ into 4-carbon **OAA** in mesophyll cells.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Bank Bot 03: Double Fertilisation Endosperm Ploidy",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "botany", "reproduction"],
    ne: "आवृतबीजी (Angiosperms) बिरुवामा दोहोरो निषेचन (Double fertilisation) पछि बन्ने **इन्डोस्पर्म (Endosperm)** को प्लोइडी के हुन्छ ?",
    en: "In angiosperms, what is the ploidy of the **primary endosperm nucleus** formed via double fertilisation?",
    options: [
      { id: "a", ne: "ह्याप्लोइड ($n$)", en: "Haploid ($n$)" },
      { id: "b", ne: "डिप्लोइड ($2n$)", en: "Diploid ($2n$)" },
      { id: "c", ne: "ट्रिप्लोइड ($3n$)", en: "Triploid ($3n$)" },
      { id: "d", ne: "टेट्राप्लोइड ($4n$)", en: "Tetraploid ($4n$)" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "जिम्नोस्पर्ममा मात्र इन्डोस्पर्म ह्याप्लोइड ($n$) हुन्छ।",
        en: "Endosperm is haploid in gymnosperms, not angiosperms.",
      },
      b: { ne: "$2n$ भ्रूण (Zygote) को प्लोइडी हो।", en: "2n is the zygote's ploidy." },
    },
    explanation: {
      ne: "एउटा नर ग्यामेट ($n$) + दुई पोलार न्युक्लिआई ($n+n$) मिलेर **ट्रिप्लोइड ($3n$)** इन्डोस्पर्म बन्छ।",
      en: "Triple fusion of one male gamete ($n$) with two polar nuclei ($2n$) forms a **triploid ($3n$)** endosperm.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "CEE Bank Phys 01: Escaping Earth's Gravity Velocity",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "physics", "gravitation"],
    ne: "पृथ्वीको सतहबाट कुनै पिण्डको पलायन वेग (Escape velocity) कति हुन्छ र के यो प्रक्षेपित पिण्डको पिण्डमा निर्भर हुन्छ ?",
    en: "What is Earth's escape velocity, and does it depend on the mass of the launched object?",
    options: [
      { id: "a", ne: "$7.9\\text{ km/s}$, पिण्डमा निर्भर हुन्छ", en: "$7.9\\text{ km/s}$, depends on mass" },
      { id: "b", ne: "$11.2\\text{ km/s}$, पिण्डमा निर्भर हुन्छ", en: "$11.2\\text{ km/s}$, depends on mass" },
      { id: "c", ne: "$7.9\\text{ km/s}$, स्वतन्त्र हुन्छ", en: "$7.9\\text{ km/s}$, independent of mass" },
      {
        id: "d",
        ne: "$11.2\\text{ km/s}$, पिण्डबाट स्वतन्त्र हुन्छ",
        en: "$11.2\\text{ km/s}$, independent of mass",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$7.9\\text{ km/s}$ त कक्षीय वेग (Orbital velocity) हो।",
        en: "7.9 km/s is near-surface orbital velocity, not escape velocity.",
      },
      b: {
        ne: "$v_e = \\sqrt{2gR}$ मा वस्तुको पिण्ड $m$ पर्दैन।",
        en: "v_e = √(2gR) does not depend on projectile mass m.",
      },
    },
    explanation: {
      ne: "$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2\\text{ km/s}$, जुन प्रक्षेपित पिण्डको पिण्डबाट स्वतन्त्र हुन्छ।",
      en: "$v_e = \\sqrt{2gR} \\approx 11.2\\text{ km/s}$, independent of the object's mass.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "CEE Bank Phys 02: Photoelectric Threshold Frequency",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "physics", "modern-physics"],
    ne: "फोटोइलेक्ट्रिक प्रभावमा उत्सर्जित फोटोइलेक्ट्रोनको अधिकतम गतिज ऊर्जा (Max KE) केमा निर्भर हुन्छ ?",
    en: "In the photoelectric effect, the maximum kinetic energy of emitted photoelectrons depends on:",
    options: [
      { id: "a", ne: "आपतित प्रकाशको आवृत्ति (Frequency)", en: "Frequency of incident light" },
      { id: "b", ne: "प्रकाशको तीव्रता (Intensity)", en: "Intensity of incident light" },
      { id: "c", ne: "प्रकाश परेको समय", en: "Duration of exposure" },
      { id: "d", ne: "धातुको पाताको क्षेत्रफल", en: "Area of the metal plate" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "तीव्रताले इलेक्ट्रोनको सङ्ख्या (Current) बढाउँछ, अधिकतम ऊर्जा होइन।",
        en: "Intensity increases photocurrent (number of electrons), not max KE.",
      },
      c: {
        ne: "इलेक्ट्रोन उत्सर्जन तुरुन्तै ($<10^{-9}\\text{ s}$) हुन्छ।",
        en: "Emission is instantaneous above threshold frequency.",
      },
    },
    explanation: {
      ne: "आइन्स्टाइनको समीकरण $KE_{\\max} = h\\nu - \\phi_0$ अनुसार यो **आवृत्ति ($\\nu$)** मा निर्भर हुन्छ।",
      en: "By Einstein's equation $KE_{\\max} = h\\nu - \\phi_0$, max KE depends linearly on **frequency**.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "CEE Bank Phys 03: Logic Gate NAND Universal Output",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "physics", "electronics"],
    ne: "यदि २-इनपुट **NAND गेट** का दुवै इनपुट $A=1$ र $B=1$ भए आउटपुट $Y$ कति हुन्छ ?",
    en: "For a 2-input **NAND gate**, if both inputs are $A = 1$ and $B = 1$, what is the output $Y$?",
    options: [
      { id: "a", ne: "$1$", en: "$1$" },
      { id: "b", ne: "$0$", en: "$0$" },
      { id: "c", ne: "$2$", en: "$2$" },
      { id: "d", ne: "अनिश्चित", en: "Undefined" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$1$ AND गेटको आउटपुट हो; NAND ले त्यसलाई उल्ट्याउँछ।",
        en: "1 is the AND output; NAND inverts it to 0.",
      },
      c: { ne: "डिजिटल तर्कमा ० र १ मात्र हुन्छन्।", en: "Binary logic outputs are only 0 or 1." },
    },
    explanation: {
      ne: "$Y = \\overline{A \\cdot B} = \\overline{1 \\cdot 1} = \\overline{1} = 0$।",
      en: "$Y = \\overline{1 \\cdot 1} = 0$.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "CEE Bank Chem 01: Aromaticity Hückel 4n+2 Rule",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "chemistry", "organic"],
    ne: "हकेल नियम (Hückel rule) अनुसार समतलीय चक्रीय प्रणाली एरोम्याटिक (Aromatic) हुन कतिवटा $\\pi$ इलेक्ट्रोन चाहिन्छ ?",
    en: "According to Hückel's rule, how many delocalised $\\pi$ electrons must a planar conjugated ring have to be **aromatic**?",
    options: [
      { id: "a", ne: "$4n$", en: "$4n$" },
      { id: "b", ne: "$2n + 1$", en: "$2n + 1$" },
      { id: "c", ne: "$4n + 2$", en: "$4n + 2$" },
      { id: "d", ne: "$2n - 2$", en: "$2n - 2$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$4n$ $\\pi$ इलेक्ट्रोन भए एन्टि-एरोम्याटिक (Anti-aromatic) हुन्छ।",
        en: "4n π electrons make a planar conjugated ring anti-aromatic.",
      },
      b: {
        ne: "बिजोर इलेक्ट्रोन भए मुक्त मूलक (Radical) हुन्छ।",
        en: "Aromatic systems always have an even number of π electrons.",
      },
    },
    explanation: {
      ne: "बेन्जिनमा $n=1 \\implies 4(1)+2 = 6\\ \\pi$ इलेक्ट्रोन हुन्छन् (हकेल **$4n+2$** नियम)।",
      en: "Hückel's rule requires $(4n+2)\\ \\pi$ electrons (e.g. benzene has $6$ for $n=1$).",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "CEE Bank Chem 02: Tollens' Reagent Aldehyde Test",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "chemistry", "organic"],
    ne: "टोलेन्स अभिकर्मक (Tollens' reagent) सँग तताउँदा **चाँदीको ऐना (Silver mirror)** कुन यौगिकले दिन्छ ?",
    en: "Which functional group gives a positive **silver mirror test** with Tollens' reagent?",
    options: [
      { id: "a", ne: "किटोन (Ketone)", en: "Ketone" },
      { id: "b", ne: "इथर (Ether)", en: "Ether" },
      { id: "c", ne: "अल्केन (Alkane)", en: "Alkane" },
      { id: "d", ne: "एल्डिहाइड (Aldehyde)", en: "Aldehyde" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "साधारण किटोनहरूले टोलेन्स अभिकर्मक घटाउन सक्दैनन्।",
        en: "Simple ketones do not reduce Tollens' reagent.",
      },
      b: { ne: "इथर रासायनिक रूपमा निष्क्रिय हुन्छ।", en: "Ethers do not undergo oxidation by Tollens' reagent." },
    },
    explanation: {
      ne: "एल्डिहाइड ($R\\text{-CHO}$) ले $[\\text{Ag(NH}_3)_2]^+$ लाई धातु चाँदी ($\\text{Ag}$) मा घटाउँछ।",
      en: "Aldehydes reduce ammoniacal silver nitrate to metallic silver.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "CEE Bank Chem 03: Bond Order of Oxygen Molecule O2",
    difficulty: 5,
    marks: 1,
    tags: ["cee", "chemistry", "mo-theory"],
    ne: "मोलिक्युलर अर्बाइटल सिद्धान्त (MOT) अनुसार $\\text{O}_2$ अणुको बन्धन क्रम (Bond order) र चुम्बकीय गुण के हो ?",
    en: "According to Molecular Orbital Theory, what are the bond order and magnetic behaviour of $\\text{O}_2$?",
    options: [
      { id: "a", ne: "$2$, पाराम्याग्नेटिक (Paramagnetic)", en: "$2$, paramagnetic" },
      { id: "b", ne: "$2$, डायम्याग्नेटिक (Diamagnetic)", en: "$2$, diamagnetic" },
      { id: "c", ne: "$2.5$, पाराम्याग्नेटिक", en: "$2.5$, paramagnetic" },
      { id: "d", ne: "$1$, डायम्याग्नेटिक", en: "$1$, diamagnetic" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$\\pi^*_{2p}$ कक्षमा २ जोडी नमिलेका (Unpaired) इलेक्ट्रोन भएकाले $\\text{O}_2$ पाराम्याग्नेटिक हुन्छ।",
        en: "O2 has 2 unpaired electrons in π*2p orbitals, making it paramagnetic.",
      },
      c: { ne: "$2.5$ त $\\text{O}_2^+$ आयनको बन्धन क्रम हो।", en: "2.5 is the bond order of O2⁺." },
    },
    explanation: {
      ne: "$BO = \\frac{10 - 6}{2} = 2$ र २ ओटा अयुग्मित इलेक्ट्रोन भएकाले **पाराम्याग्नेटिक** हुन्छ।",
      en: "$BO = (10-6)/2 = 2$, and two unpaired $\\pi^*$ electrons make $\\text{O}_2$ paramagnetic.",
    },
  },
  {
    nodeCode: "ent-cee-mat",
    title: "CEE Bank MAT 01: Number Series Alternating Differences",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "mat", "series"],
    ne: "श्रेणी पूरा गर्नुहोस्: $2, 6, 12, 20, 30, ?$",
    en: "Find the next number in the series: $2, 6, 12, 20, 30, ?$",
    options: [
      { id: "a", ne: "$40$", en: "$40$" },
      { id: "b", ne: "$42$", en: "$42$" },
      { id: "c", ne: "$44$", en: "$44$" },
      { id: "d", ne: "$38$", en: "$38$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "अन्तर क्रमशः $+4, +6, +8, +10, +12$ ले बढिरहेको छ।",
        en: "Differences increase by 2 each step: +4, +6, +8, +10, +12.",
      },
      c: { ne: "$30 + 12 = 42$ हुन्छ, $44$ होइन।", en: "30 + 12 = 42." },
    },
    explanation: {
      ne: "ढाँचा $n(n+1)$ हो: $6 \\times 7 = 42$ (वा $30 + 12 = 42$)।",
      en: "Pattern is $n(n+1)$: $6 \\times 7 = 42$.",
    },
  },
  {
    nodeCode: "ent-cee-mat",
    title: "CEE Bank MAT 02: Clock Angle at 3:30",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "mat", "clocks"],
    ne: "दिउँसो $3:30$ बज्दा घडीको घण्टा र मिनेट सुई बिच कति डिग्रीको कोण बन्छ ?",
    en: "What is the acute angle between the hour and minute hands of a clock at $3:30$?",
    options: [
      { id: "a", ne: "$90^\\circ$", en: "$90^\\circ$" },
      { id: "b", ne: "$60^\\circ$", en: "$60^\\circ$" },
      { id: "c", ne: "$75^\\circ$", en: "$75^\\circ$" },
      { id: "d", ne: "$105^\\circ$", en: "$105^\\circ$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$3:30$ मा घण्टा सुई ३ र ४ को ठिक बीच ($105^\\circ$) मा सरिसकेको हुन्छ।",
        en: "At 3:30 the hour hand has moved halfway past 3 to 105°.",
      },
      b: {
        ne: "$180^\\circ - 105^\\circ = 75^\\circ$ हुन्छ, $60^\\circ$ होइन।",
        en: "|30(3) - 5.5(30)| = |90 - 165| = 75°.",
      },
    },
    explanation: {
      ne: "$\\theta = |30H - 5.5M| = |90 - 165| = 75^\\circ$।",
      en: "$\\theta = |30(3) - 5.5(30)| = 75^\\circ$.",
    },
  },
  {
    nodeCode: "ent-cee-mat",
    title: "CEE Bank MAT 03: Missing Term in Letter-Number Matrix",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "mat", "coding"],
    ne: "यदि $\\text{CAT} = 24$ र $\\text{DOG} = 26$ भए $\\text{NEPAL}$ को कोड मान कति हुन्छ ?",
    en: "If $\\text{CAT} = 24$ and $\\text{DOG} = 26$, what is the value of $\\text{NEPAL}$?",
    options: [
      { id: "a", ne: "$46$", en: "$46$" },
      { id: "b", ne: "$48$", en: "$48$" },
      { id: "c", ne: "$52$", en: "$52$" },
      { id: "d", ne: "$50$", en: "$50$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "वर्णमालाको स्थान मान जोड्नुहोस्: $14 + 5 + 16 + 1 + 12$।",
        en: "Sum alphabetical positions: 14 + 5 + 16 + 1 + 12 = 48.",
      },
      c: { ne: "जम्मा योग $48$ हुन्छ।", en: "Check addition carefully: 19 + 16 + 1 + 12 = 48." },
    },
    explanation: {
      ne: "$\\text{N}(14)+\\text{E}(5)+\\text{P}(16)+\\text{A}(1)+\\text{L}(12) = 48$।",
      en: "Alphabetical sum: $14+5+16+1+12 = 48$.",
    },
  },

  // ── Loksewa PSC (8 questions: 4 GK + 4 IQ) ──────────────────────────────────
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Bank GK 01: Smallest District of Nepal by Area",
    difficulty: 1,
    marks: 1,
    tags: ["loksewa", "gk", "nepal-geography"],
    ne: "क्षेत्रफलका हिसाबले नेपालको **सबैभन्दा सानो जिल्ला** कुन हो ?",
    en: "Which is the **smallest district of Nepal** by land area?",
    options: [
      { id: "a", ne: "भक्तपुर ($119\\text{ sq. km}$)", en: "Bhaktapur ($119\\text{ sq. km}$)" },
      { id: "b", ne: "ललितपुर", en: "Lalitpur" },
      { id: "c", ne: "मनाङ", en: "Manang" },
      { id: "d", ne: "तेह्रथुम", en: "Terhathum" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "ललितपुर भक्तपुरभन्दा ठुलो छ ($385\\text{ sq. km}$)।",
        en: "Lalitpur is larger (385 sq. km) than Bhaktapur.",
      },
      c: {
        ne: "मनाङ सबैभन्दा कम जनसङ्ख्या भएको जिल्ला हो, क्षेत्रफलमा सानो होइन।",
        en: "Manang has the smallest population, not area.",
      },
    },
    explanation: {
      ne: "**भक्तपुर** ($119\\text{ वर्ग कि.मि.}$) क्षेत्रफलमा सबैभन्दा सानो र **डोल्पा** ($7,889\\text{ वर्ग कि.मि.}$) सबैभन्दा ठुलो जिल्ला हो।",
      en: "**Bhaktapur** ($119\\text{ km}^2$) is the smallest district by area; Dolpa is the largest.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Bank GK 02: Promulgation Date of Constitution 2072",
    difficulty: 1,
    marks: 1,
    tags: ["loksewa", "gk", "constitution"],
    ne: "नेपालको वर्तमान संविधान (२०७२) कहिले जारी गरिएको थियो ?",
    en: "On which Bikram Sambat date was the Constitution of Nepal 2072 promulgated?",
    options: [
      { id: "a", ne: "२०७२ जेठ १५", en: "2072 Jestha 15" },
      { id: "b", ne: "२०७२ असोज ३", en: "2072 Ashwin 3" },
      { id: "c", ne: "२०७२ वैशाख १२", en: "2072 Baisakh 12" },
      { id: "d", ne: "२०७२ मङ्सिर ८", en: "2072 Mangsir 8" },
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "जेठ १५ गणतन्त्र दिवस (२०६५) हो।", en: "Jestha 15 is Republic Day." },
      c: { ne: "२०७२ वैशाख १२ विनाशकारी भूकम्प गएको दिन हो।", en: "Baisakh 12 was the 2072 Gorkha earthquake." },
    },
    explanation: {
      ne: "**२०७२ असोज ३** (20 Sept 2015) मा राष्ट्रपति डा. रामवरण यादवद्वारा संविधान जारी गरिएको थियो।",
      en: "The Constitution of Nepal was promulgated on **2072 Ashwin 3** (20 September 2015).",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Bank GK 03: Fundamental Rights Count & Right to Education",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "gk", "constitution"],
    ne: "नेपालको संविधान २०७२ को कुन धारामा **शिक्षासम्बन्धी हक** को व्यवस्था गरिएको छ ?",
    en: "Which Article of the Constitution of Nepal 2072 guarantees the **Right relating to Education**?",
    options: [
      { id: "a", ne: "धारा १८", en: "Article 18" },
      { id: "b", ne: "धारा २७", en: "Article 27" },
      { id: "c", ne: "धारा ३१", en: "Article 31" },
      { id: "d", ne: "धारा ३५", en: "Article 35" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "धारा १८ समानताको हक हो।", en: "Article 18 is Right to Equality." },
      b: { ne: "धारा २७ सूचनाको हक हो।", en: "Article 27 is Right to Information." },
      d: { ne: "धारा ३५ स्वास्थ्यसम्बन्धी हक हो।", en: "Article 35 is Right relating to Health." },
    },
    explanation: {
      ne: "भाग ३ को **धारा ३१** ले आधारभूत शिक्षा अनिवार्य तथा निःशुल्क र माध्यमिक शिक्षा निःशुल्क हुने हक सुनिश्चित गरेको छ।",
      en: "**Article 31** guarantees compulsory/free basic education and free secondary education.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Bank GK 04: UN Headquarters & Nepal Membership Year",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "gk", "international"],
    ne: "नेपालले संयुक्त राष्ट्रसंघ (UN) को सदस्यता कुन मितिमा प्राप्त गरेको थियो ?",
    en: "On which date did Nepal become a member of the United Nations (UN)?",
    options: [
      { id: "a", ne: "१९५० डिसेम्बर १४", en: "14 December 1950" },
      { id: "b", ne: "१९५६ जनवरी १", en: "1 January 1956" },
      { id: "c", ne: "१९६० अक्टोबर २४", en: "24 October 1960" },
      { id: "d", ne: "१९५५ डिसेम्बर १४", en: "14 December 1955" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "नेपालले १९४९ मा आवेदन दिए पनि १९५५ मा मात्र सदस्यता पाएको हो।",
        en: "Nepal applied earlier but joined in December 1955.",
      },
      c: { ne: "अक्टोबर २४ UN स्थापना दिवस (१९४५) हो।", en: "24 October is UN Day (1945)." },
    },
    explanation: {
      ne: "नेपाल **१९५५ डिसेम्बर १४** (२०१२ मङ्सिर २९) मा १६ राष्ट्रहरूसँगै UN को सदस्य बनेको थियो।",
      en: "Nepal joined the UN on **14 December 1955**.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Bank IQ 01: Direction & Displacement Pythagoras",
    difficulty: 2,
    marks: 1,
    tags: ["loksewa", "iq", "direction"],
    ne: "सीता घरबाट $6\\text{ km}$ पूर्वतर्फ हिँडेर बायाँ मोडिन्छिन् र $8\\text{ km}$ उत्तर हिँड्छिन्। उनी घरबाट कति दूरीमा छिन् ?",
    en: "Sita walks $6\\text{ km}$ East from home, turns left and walks $8\\text{ km}$ North. How far is she from home?",
    options: [
      { id: "a", ne: "$10\\text{ km}$", en: "$10\\text{ km}$" },
      { id: "b", ne: "$14\\text{ km}$", en: "$14\\text{ km}$" },
      { id: "c", ne: "$2\\text{ km}$", en: "$2\\text{ km}$" },
      { id: "d", ne: "$12\\text{ km}$", en: "$12\\text{ km}$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$14\\text{ km}$ जम्मा हिँडेको दूरी हो, सिधा दूरी (Displacement) होइन।",
        en: "14 km is total path length, not shortest straight-line distance.",
      },
      d: {
        ne: "पाइथागोरस $\\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$ लगाउनुहोस्।",
        en: "Use Pythagoras: √(6² + 8²) = 10 km.",
      },
    },
    explanation: {
      ne: "सिधा दूरी $= \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = 10\\text{ km}$।",
      en: "Shortest distance $= \\sqrt{6^2 + 8^2} = 10\\text{ km}$.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Bank IQ 02: Work and Time Combined Rate",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "iq", "work-time"],
    ne: "$A$ ले एक काम $12$ दिनमा र $B$ ले सोही काम $24$ दिनमा पूरा गर्छ। दुवै मिलेर कति दिनमा पूरा गर्लान् ?",
    en: "$A$ finishes a task in $12$ days and $B$ finishes it in $24$ days. Working together, how many days will they take?",
    options: [
      { id: "a", ne: "$18$ दिन", en: "$18$ days" },
      { id: "b", ne: "$8$ दिन", en: "$8$ days" },
      { id: "c", ne: "$6$ दिन", en: "$6$ days" },
      { id: "d", ne: "$12$ दिन", en: "$12$ days" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "औसत निकाल्ने होइन; दुवै मिलेर काम गर्दा समय $12$ दिनभन्दा कम लाग्छ।",
        en: "Working together must take fewer than 12 days.",
      },
      c: {
        ne: "$\\frac{12 \\times 24}{12 + 24} = \\frac{288}{36} = 8$ दिन हुन्छ।",
        en: "(12 × 24) / (12 + 24) = 288 / 36 = 8 days.",
      },
    },
    explanation: {
      ne: "संयुक्त समय $= \\frac{ab}{a+b} = \\frac{12 \\times 24}{36} = 8$ दिन।",
      en: "Combined time $= \\frac{12 \\times 24}{12 + 24} = 8$ days.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Bank IQ 03: Percentage Successive Increase-Decrease",
    difficulty: 4,
    marks: 1,
    tags: ["loksewa", "iq", "percentage"],
    ne: "कुनै वस्तुको मूल्य सुरुमा $20\\%$ बढाएर पछि $20\\%$ घटाइयो भने समग्रमा कति परिवर्तन हुन्छ ?",
    en: "A price is increased by $20\\%$ and then decreased by $20\\%$. What is the net percentage change?",
    options: [
      { id: "a", ne: "कुनै परिवर्तन हुँदैन ($0\\%$)", en: "No change ($0\\%$)" },
      { id: "b", ne: "$4\\%$ वृद्धि", en: "$4\\%$ increase" },
      { id: "c", ne: "$4\\%$ कमी (Loss)", en: "$4\\%$ decrease" },
      { id: "d", ne: "$2\\%$ कमी", en: "$2\\%$ decrease" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "दोस्रो $20\\%$ कमी बढेको $120$ मा गणना हुने भएकाले घट्छ।",
        en: "The 20% drop applies to the higher base (120), leaving 96.",
      },
      b: {
        ne: "समान $x\\%$ वृद्धि र कमीमा सधैँ $(x^2/100)\\%$ हानि/कमी हुन्छ।",
        en: "Equal % up and down always results in a net decrease of x²/100%.",
      },
    },
    explanation: {
      ne: "$100 \\xrightarrow{+20\\%} 120 \\xrightarrow{-20\\%} 96$, अर्थात् **$4\\%$ कमी**।",
      en: "$100 \\rightarrow 120 \\rightarrow 96$: net **$4\\%$ decrease**.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Bank IQ 04: Age Ratio Linear Equation",
    difficulty: 5,
    marks: 1,
    tags: ["loksewa", "iq", "ratio"],
    ne: "बुबा र छोराको हालको उमेरको अनुपात $5:2$ छ। $6$ वर्षपछि उनीहरूको उमेरको योगफल $68$ वर्ष हुन्छ भने छोराको हालको उमेर कति होला ?",
    en: "The current age ratio of father to son is $5:2$. After $6$ years, the sum of their ages will be $68$. Find the son's current age.",
    options: [
      { id: "a", ne: "$14$ वर्ष", en: "$14$ years" },
      { id: "b", ne: "$18$ वर्ष", en: "$18$ years" },
      { id: "c", ne: "$20$ वर्ष", en: "$20$ years" },
      { id: "d", ne: "$16$ वर्ष", en: "$16$ years" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "६ वर्षपछि दुवैको उमेरमा ६-६ वर्ष (जम्मा १२ वर्ष) थपिन्छ।",
        en: "Both ages increase by 6 (total +12), so current sum = 68 - 12 = 56.",
      },
      b: {
        ne: "$5x + 2x = 56 \\implies 7x = 56 \\implies x = 8$, छोरा $= 2(8) = 16$।",
        en: "7x = 56 gives x = 8, so son = 2x = 16.",
      },
    },
    explanation: {
      ne: "हालको योग $= 68 - 12 = 56$। $5x + 2x = 56 \\implies x = 8 \\implies$ छोरा $= 2 \\times 8 = 16$ वर्ष।",
      en: "Present sum $= 68 - 12 = 56$; $7x = 56 \\implies x = 8$; son $= 2x = 16$ years.",
    },
  },

  // ── CMAT / BSc CSIT (8 questions) ───────────────────────────────────────────
  {
    nodeCode: "ent-cmat-quant",
    title: "CMAT Bank Quant 01: Profit Percentage on Cost vs Selling Price",
    difficulty: 2,
    marks: 1,
    tags: ["cmat", "csit", "quant"],
    ne: "यदि $15$ ओटा कलमको क्रय मूल्य ($CP$) $12$ ओटा कलमको विक्रय मूल्य ($SP$) सँग बराबर छ भने नाफा प्रतिशत कति होला ?",
    en: "If the cost price of $15$ pens equals the selling price of $12$ pens, what is the profit percentage?",
    options: [
      { id: "a", ne: "$25\\%$", en: "$25\\%$" },
      { id: "b", ne: "$20\\%$", en: "$20\\%$" },
      { id: "c", ne: "$15\\%$", en: "$15\\%$" },
      { id: "d", ne: "$30\\%$", en: "$30\\%$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "नाफा $3/15$ मा होइन, बेचेको $12$ मा ($3/12 = 25\\%$) गणना हुन्छ।",
        en: "Profit % = (15 - 12) / 12 × 100 = 25%, not 3/15.",
      },
      c: { ne: "सही सूत्र $\\frac{15-12}{12} \\times 100\\%$ हो।", en: "Use denominator 12 (items sold)." },
    },
    explanation: {
      ne: "$15\\,CP = 12\\,SP \\implies \\frac{SP}{CP} = \\frac{15}{12} = 1.25 \\implies 25\\%$ नाफा।",
      en: "$SP/CP = 15/12 = 1.25$, giving a **$25\\%$** profit.",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "CMAT Bank Quant 02: Train Crossing Platform Time",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "quant", "speed-distance"],
    ne: "$150\\text{ m}$ लामो रेल $54\\text{ km/h}$ गतिमा गुड्दै $250\\text{ m}$ लामो पुल पार गर्न कति सेकेन्ड लगाउँछ ?",
    en: "A $150\\text{ m}$ train running at $54\\text{ km/h}$ crosses a $250\\text{ m}$ bridge. How many seconds does it take?",
    options: [
      { id: "a", ne: "$16.67\\text{ s}$", en: "$16.67\\text{ s}$" },
      { id: "b", ne: "$26.67\\text{ s}$", en: "$26.67\\text{ s}$" },
      { id: "c", ne: "$10\\text{ s}$", en: "$10\\text{ s}$" },
      { id: "d", ne: "$20\\text{ s}$", en: "$20\\text{ s}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "रेलको आफ्नै लम्बाइ $150\\text{ m}$ पनि जोड्नुपर्छ ($150+250=400\\text{ m}$)।",
        en: "Total distance = train + bridge = 150 + 250 = 400 m.",
      },
      c: {
        ne: "$54\\text{ km/h} = 54 \\times \\frac{5}{18} = 15\\text{ m/s}$ हुन्छ।",
        en: "54 km/h = 15 m/s; 400 / 15 = 26.67 s.",
      },
    },
    explanation: {
      ne: "गति $= 54 \\times \\frac{5}{18} = 15\\text{ m/s}$, कुल दूरी $= 400\\text{ m} \\implies t = \\frac{400}{15} = 26.67\\text{ s}$।",
      en: "Speed $= 15\\text{ m/s}$, total distance $= 400\\text{ m}$, so $t = 400/15 = 26.67\\text{ s}$.",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "CMAT Bank Quant 03: Average Speed Over Equal Distances",
    difficulty: 4,
    marks: 1,
    tags: ["cmat", "quant", "averages"],
    ne: "एक गाडी $40\\text{ km/h}$ गतिमा सहर $A$ बाट $B$ जान्छ र $60\\text{ km/h}$ गतिमा फर्कन्छ। सम्पूर्ण यात्राको औसत गति कति होला ?",
    en: "A car travels from $A$ to $B$ at $40\\text{ km/h}$ and returns at $60\\text{ km/h}$. Find its average speed for the round trip.",
    options: [
      { id: "a", ne: "$50\\text{ km/h}$", en: "$50\\text{ km/h}$" },
      { id: "b", ne: "$45\\text{ km/h}$", en: "$45\\text{ km/h}$" },
      { id: "c", ne: "$48\\text{ km/h}$", en: "$48\\text{ km/h}$" },
      { id: "d", ne: "$52\\text{ km/h}$", en: "$52\\text{ km/h}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "समान दूरीमा औसत गति हरात्मक माध्य $\\frac{2ab}{a+b}$ हुन्छ, साधारण औसत होइन।",
        en: "For equal distances, use the harmonic mean 2ab/(a+b), not (a+b)/2.",
      },
      b: { ne: "$\\frac{2(40)(60)}{40+60} = \\frac{4800}{100} = 48$।", en: "2 × 40 × 60 / 100 = 48 km/h." },
    },
    explanation: {
      ne: "औसत गति $= \\frac{2 v_1 v_2}{v_1 + v_2} = \\frac{2 \\times 40 \\times 60}{100} = 48\\text{ km/h}$।",
      en: "Harmonic mean $= \\frac{2 \\times 40 \\times 60}{40 + 60} = 48\\text{ km/h}$.",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "CMAT Bank Verbal 01: Synonym of 'Pragmatic'",
    difficulty: 2,
    marks: 1,
    tags: ["cmat", "verbal", "vocabulary"],
    ne: "शब्द **'Pragmatic'** को सबैभन्दा नजिकको समानार्थी शब्द (Synonym) कुन हो ?",
    en: "Which word is closest in meaning to **'Pragmatic'**?",
    options: [
      { id: "a", ne: "Idealistic (आदर्शवादी)", en: "Idealistic" },
      { id: "b", ne: "Practical (व्यावहारिक)", en: "Practical" },
      { id: "c", ne: "Stubborn (जिद्दी)", en: "Stubborn" },
      { id: "d", ne: "Vague (अस्पष्ट)", en: "Vague" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "'Idealistic' त व्यावहारिकताको विपरीत भाव हो।",
        en: "Idealistic is nearly opposite to pragmatic.",
      },
      d: { ne: "'Vague' को अर्थ अस्पष्ट हुन्छ।", en: "Vague means unclear." },
    },
    explanation: {
      ne: "**Pragmatic** को अर्थ सिद्धान्तभन्दा वास्तविक र **व्यावहारिक (Practical)** परिणाममा आधारित हुनु हो।",
      en: "**Pragmatic** means dealing with things sensibly and realistically (**Practical**).",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "CMAT Bank Verbal 02: Analogy — Scalpel : Surgeon",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "verbal", "analogy"],
    ne: "समान सम्बन्ध भएको जोडी छान्नुहोस्: **Scalpel : Surgeon :: ?**",
    en: "Choose the pair with the same relationship: **Scalpel : Surgeon :: ?**",
    options: [
      { id: "a", ne: "Chisel : Sculptor", en: "Chisel : Sculptor" },
      { id: "b", ne: "Hammer : Nail", en: "Hammer : Nail" },
      { id: "c", ne: "Hospital : Patient", en: "Hospital : Patient" },
      { id: "d", ne: "Pen : Paper", en: "Pen : Paper" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "हथौडा र किला दुवै उपकरण/सामग्री हुन् (Tool : User होइन)।",
        en: "Hammer : Nail is Tool : Object, not Tool : Professional.",
      },
      d: { ne: "कलम र कागज उपकरण-सामग्री जोडी हो।", en: "Pen : Paper is Tool : Medium." },
    },
    explanation: {
      ne: "जसरी **Scalpel** शल्यचिकित्सक (Surgeon) को मुख्य उपकरण हो, **Chisel** मूर्तिकार (Sculptor) को उपकरण हो।",
      en: "Tool-to-practitioner relationship: a **chisel** is used by a **sculptor**.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "CMAT / CSIT Bank Logic 01: Binary to Decimal Conversion",
    difficulty: 1,
    marks: 1,
    tags: ["csit", "cmat", "binary"],
    ne: "बाइनरी सङ्ख्या $(10110)_2$ को दशमलव (Decimal) मान कति हुन्छ ?",
    en: "Convert the binary number $(10110)_2$ to decimal.",
    options: [
      { id: "a", ne: "$18$", en: "$18$" },
      { id: "b", ne: "$20$", en: "$20$" },
      { id: "c", ne: "$22$", en: "$22$" },
      { id: "d", ne: "$26$", en: "$26$" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "$16 + 0 + 4 + 2 + 0 = 22$ हुन्छ, $18$ होइन।", en: "16 + 4 + 2 = 22." },
      b: { ne: "दायाँबाट दोस्रो स्थान $2^1 = 2$ पनि जोड्नुपर्छ।", en: "Include the 2¹ bit as well." },
    },
    explanation: {
      ne: "$1(2^4) + 0(2^3) + 1(2^2) + 1(2^1) + 0(2^0) = 16 + 4 + 2 = 22$।",
      en: "$16 + 0 + 4 + 2 + 0 = 22$.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "CMAT / CSIT Bank Logic 02: Syllogism Deduction",
    difficulty: 4,
    marks: 1,
    tags: ["cmat", "csit", "logic"],
    ne: "कथन: (१) सबै ल्यापटप कम्प्युटर हुन्। (२) केही ट्याब्लेट ल्यापटप हुन्। निष्कर्ष के निश्चित सत्य हो ?",
    en: "Statements: (1) All laptops are computers. (2) Some tablets are laptops. Which conclusion necessarily follows?",
    options: [
      { id: "a", ne: "सबै ट्याब्लेट कम्प्युटर हुन्", en: "All tablets are computers" },
      { id: "b", ne: "केही कम्प्युटर ल्यापटप होइनन्", en: "Some computers are not laptops" },
      { id: "c", ne: "कुनै ट्याब्लेट कम्प्युटर होइन", en: "No tablet is a computer" },
      { id: "d", ne: "केही ट्याब्लेट कम्प्युटर हुन्", en: "Some tablets are computers" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "केवल 'केही' ट्याब्लेट मात्र ल्यापटप भएकाले सबै भन्न मिल्दैन।",
        en: "Only 'some' tablets are laptops, so 'all' is unwarranted.",
      },
      b: {
        ne: "नकारात्मक निष्कर्ष सकारात्मक कथनबाट स्वतः निस्कँदैन।",
        en: "Cannot deduce a negative from two universal/particular affirmatives.",
      },
    },
    explanation: {
      ne: "ल्यापटपभित्र पर्ने ट्याब्लेटहरू स्वतः कम्प्युटरभित्र पर्दछन्, त्यसैले **केही ट्याब्लेट कम्प्युटर हुन्** निश्चित छ।",
      en: "The tablets that are laptops are necessarily computers, so **some tablets are computers**.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "CMAT / CSIT Bank Logic 03: Binary Search Worst-Case Complexity",
    difficulty: 5,
    marks: 1,
    tags: ["csit", "algorithms", "complexity"],
    ne: "क्रमबद्ध ($Sorted$) $N$ ओटा तत्वहरूको एरेमा **Binary Search** ले सबैभन्दा खराब अवस्थामा (Worst case) कति तुलना गर्दछ ?",
    en: "What is the worst-case time complexity of **Binary Search** on a sorted array of $N$ elements?",
    options: [
      { id: "a", ne: "$O(\\log N)$", en: "$O(\\log N)$" },
      { id: "b", ne: "$O(N)$", en: "$O(N)$" },
      { id: "c", ne: "$O(N\\log N)$", en: "$O(N\\log N)$" },
      { id: "d", ne: "$O(1)$", en: "$O(1)$" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "$O(N)$ त Linear Search को जटिलता हो।", en: "O(N) is for Linear Search." },
      c: {
        ne: "$O(N\\log N)$ त Merge Sort / Quick Sort को औसत समय हो।",
        en: "O(N log N) is comparison sorting complexity.",
      },
    },
    explanation: {
      ne: "प्रत्येक चरणमा खोजिने दायरा आधा हुने भएकाले Binary Search को समय जटिलता **$O(\\log N)$** हुन्छ।",
      en: "Halving the search interval each step gives **$O(\\log N)$** time complexity.",
    },
  },
];

/** Publishes all 48 Entrance & Loksewa difficulty-graded bank questions idempotently. */
export async function seedWave25EntranceQuestionBank(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedQuestionBank(content, people, nodes, WAVE25_ENTRANCE_QUESTIONS, stats, existingTitles);
}

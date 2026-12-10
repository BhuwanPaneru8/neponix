import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

/**
 * Wave 29 — NEB Class 11 Deep Question Bank (24 MCQs).
 * 8 Easy (1-2), 8 Medium (3), 8 Hard (4-5); balanced 6 each across a/b/c/d.
 */
export const WAVE29_NEB11_DEEP_QUESTIONS: BankQuestionSpec[] = [
  {
    nodeCode: "c11-phy-units-vectors",
    title: "NEB 11 Deep Phys 01: Scalar Cross vs Vector Dot Condition",
    difficulty: 1,
    marks: 1,
    tags: ["neb11", "physics", "vectors"],
    ne: "दुई अशून्य भेक्टर $\\vec{A}$ र $\\vec{B}$ समानान्तर (Parallel) हुँदा कुन गुणनफल शून्य हुन्छ ?",
    en: "If two non-zero vectors $\\vec{A}$ and $\\vec{B}$ are **parallel** ($\\theta = 0^\\circ$), which product is zero?",
    options: [
      {
        id: "a",
        ne: "$\\vec{A} \\times \\vec{B}$ (सदिश गुणनफल)",
        en: "$\\vec{A} \\times \\vec{B}$ (Cross product)",
      },
      {
        id: "b",
        ne: "$\\vec{A} \\cdot \\vec{B}$ (अदिश गुणनफल)",
        en: "$\\vec{A} \\cdot \\vec{B}$ (Dot product)",
      },
      { id: "c", ne: "$|\\vec{A} + \\vec{B}|$", en: "$|\\vec{A} + \\vec{B}|$" },
      { id: "d", ne: "कुनै पनि शून्य हुँदैन", en: "Neither is zero" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "अदिश गुणनफल $\\vec{A}\\cdot\\vec{B} = AB\\cos 0^\\circ = AB$ अधिकतम हुन्छ।",
        en: "Dot product is maximum AB at 0°, not zero.",
      },
      c: { ne: "समान दिशामा योगफल $A + B$ हुन्छ।", en: "Parallel vector sum magnitude is A + B." },
    },
    explanation: {
      ne: "$|\\vec{A} \\times \\vec{B}| = AB\\sin 0^\\circ = 0$ हुने भएकाले समानान्तर भेक्टरको क्रस गुणनफल शून्य हुन्छ।",
      en: "Cross product magnitude $AB\\sin\\theta$ vanishes at $\\theta = 0^\\circ$.",
    },
  },
  {
    nodeCode: "c11-phy-kinematics",
    title: "NEB 11 Deep Phys 02: Complementary Angles Same Projectile Range",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "physics", "kinematics"],
    ne: "समान प्रारम्भिक वेग $u$ बाट $30^\\circ$ र अर्को कुन प्रक्षेपण कोणमा बल फ्याँक्दा **समान तेर्सो परास (Equal horizontal range)** प्राप्त हुन्छ ?",
    en: "For the same launch speed $u$, which angle gives the **exact same horizontal range** as $30^\\circ$?",
    options: [
      { id: "a", ne: "$45^\\circ$", en: "$45^\\circ$" },
      { id: "b", ne: "$60^\\circ$", en: "$60^\\circ$" },
      { id: "c", ne: "$15^\\circ$", en: "$15^\\circ$" },
      { id: "d", ne: "$75^\\circ$", en: "$75^\\circ$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$45^\\circ$ मा परास अधिकतम ($u^2/g$) हुन्छ।",
        en: "45° yields maximum range, different from 30°.",
      },
      c: {
        ne: "पूरक कोण $90^\\circ - 30^\\circ = 60^\\circ$ चाहिन्छ।",
        en: "Range matches for complementary angles θ and 90° - θ.",
      },
    },
    explanation: {
      ne: "$\\sin(2\\theta) = \\sin(2(90^\\circ-\\theta))$ हुने हुँदा $30^\\circ$ र $90^\\circ-30^\\circ = 60^\\circ$ ले बराबर परास दिन्छन्।",
      en: "Complementary angles $30^\\circ$ and $90^\\circ - 30^\\circ = 60^\\circ$ share identical $\\sin 2\\theta$.",
    },
  },
  {
    nodeCode: "c11-phy-dynamics",
    title: "NEB 11 Deep Phys 03: Impulse & Change in Momentum Area",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "physics", "mechanics"],
    ne: "कुनै कणमा लाग्ने **बल-समय ग्राफ ($F$-$t$ graph)** मुनिको क्षेत्रफलले कुन भौतिक राशिलाई जनाउँछ ?",
    en: "The area enclosed under a **Force vs Time ($F$–$t$)** curve represents:",
    options: [
      { id: "a", ne: "गरिएको कार्य (Work done)", en: "Work done" },
      { id: "b", ne: "शक्ति (Power)", en: "Power" },
      {
        id: "c",
        ne: "आवेग / संवेग परिवर्तन (Impulse = $\\Delta p$)",
        en: "Impulse (Change in momentum $\\Delta p$)",
      },
      { id: "d", ne: "प्रवेग (Acceleration)", en: "Acceleration" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "कार्य बल-विस्थापन ($F$-$x$) ग्राफमुनिको क्षेत्रफल हो।",
        en: "Work is the area under a Force vs Displacement graph.",
      },
      d: {
        ne: "बललाई पिण्डले भाग गर्दा प्रवेग आउँछ, क्षेत्रफल होइन।",
        en: "Force divided by mass gives acceleration.",
      },
    },
    explanation: {
      ne: "न्यूटनको दोस्रो नियमअनुसार $J = \\int F\\,dt = \\Delta p$ (आवेग = संवेग परिवर्तन)।",
      en: "By Newton's second law, $\\int F\\,dt = \\Delta p$ equals impulse.",
    },
  },
  {
    nodeCode: "c11-phy-work-energy",
    title: "NEB 11 Deep Phys 04: Coefficient of Restitution Perfectly Inelastic Collision",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "physics", "collisions"],
    ne: "पूर्णतया अप्रत्यास्थ टक्कर (**Perfectly inelastic collision**) का लागि प्रत्यास्थापन गुणक ($e$) को मान कति हुन्छ ?",
    en: "What is the value of the coefficient of restitution ($e$) for a **perfectly inelastic collision**?",
    options: [
      { id: "a", ne: "$e = 1$", en: "$e = 1$" },
      { id: "b", ne: "$e = 0.5$", en: "$e = 0.5$" },
      { id: "c", ne: "$e = \\infty$", en: "$e = \\infty$" },
      { id: "d", ne: "$e = 0$", en: "$e = 0$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$e = 1$ पूर्णतया प्रत्यास्थ (Perfectly elastic) टक्करका लागि हो।",
        en: "e = 1 is for a perfectly elastic collision.",
      },
      b: {
        ne: "$0 < e < 1$ आंशिक अप्रत्यास्थ टक्करमा पर्छ।",
        en: "0 < e < 1 represents partially inelastic collisions.",
      },
    },
    explanation: {
      ne: "टक्करपछि दुवै पिण्ड आपसमा टाँसिएर एउटै वेगले हिँड्ने हुनाले सापेक्ष पृथक्करण वेग शून्य भई $e = 0$ हुन्छ।",
      en: "Sticking together means zero relative speed of separation, so $e = 0$.",
    },
  },
  {
    nodeCode: "c11-phy-heat-optics",
    title: "NEB 11 Deep Phys 05: Convex Mirror Focal Length Sign & Field of View",
    difficulty: 5,
    marks: 1,
    tags: ["neb11", "physics", "optics"],
    ne: "वक्रता अर्धव्यास $R = +40\\text{ cm}$ भएको उत्तल दर्पण (Convex mirror) बाट $20\\text{ cm}$ अगाडि वस्तु राख्दा प्रतिबिम्ब कहाँ बन्छ ?",
    en: "An object is placed $20\\text{ cm}$ in front of a convex mirror of radius of curvature $R = 40\\text{ cm}$. Where is the image formed?",
    options: [
      {
        id: "a",
        ne: "दर्पण पछाडि $+10\\text{ cm}$ (आभासी र सीधा)",
        en: "$+10\\text{ cm}$ behind the mirror (virtual, erect)",
      },
      { id: "b", ne: "दर्पण अगाडि $-10\\text{ cm}$", en: "$-10\\text{ cm}$ in front" },
      { id: "c", ne: "अनन्तमा ($\\infty$)", en: "At infinity" },
      { id: "d", ne: "दर्पण पछाडि $+20\\text{ cm}$", en: "$+20\\text{ cm}$ behind the mirror" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "उत्तल दर्पणले सधैँ दर्पण **पछाडि** धनात्मक दिशामा आभासी प्रतिबिम्ब बनाउँछ।",
        en: "Convex mirrors always form virtual images behind the mirror (+v).",
      },
      c: {
        ne: "$f = +20\\text{ cm}$ र $u = -20\\text{ cm}$ हुँदा $\\frac{1}{v} = \\frac{1}{20} - \\frac{1}{-20} = \\frac{1}{10}$ हुन्छ, $0$ होइन।",
        en: "Watch sign convention: u = -20 cm and f = +20 cm do not cancel.",
      },
    },
    explanation: {
      ne: "$f = +R/2 = +20\\text{ cm},\\; u = -20\\text{ cm}$। $\\frac{1}{v} = \\frac{1}{20} - \\frac{1}{-20} = \\frac{2}{20} \\implies v = +10\\text{ cm}$।",
      en: "$\\frac{1}{v} = \\frac{1}{20} - \\frac{1}{-20} = \\frac{1}{10} \\implies v = +10\\text{ cm}$ behind mirror.",
    },
  },
  {
    nodeCode: "c11-che-stoichiometry",
    title: "NEB 11 Deep Chem 01: Avogadro Number Molecules in 44g CO2",
    difficulty: 1,
    marks: 1,
    tags: ["neb11", "chemistry", "mole"],
    ne: "STP मा $22\\text{ g}$ कार्बन डाइअक्साइड ($\text{CO}_2$, मोलर पिण्ड $= 44\\text{ g/mol}$) मा कति मोल ग्यास हुन्छ ?",
    en: "How many moles of gas are present in $22\\text{ g}$ of $\\text{CO}_2$ (molar mass $= 44\\text{ g/mol}$)?",
    options: [
      { id: "a", ne: "$1\\text{ mol}$", en: "$1\\text{ mol}$" },
      { id: "b", ne: "$0.5\\text{ mol}$", en: "$0.5\\text{ mol}$" },
      { id: "c", ne: "$2\\text{ mol}$", en: "$2\\text{ mol}$" },
      { id: "d", ne: "$0.25\\text{ mol}$", en: "$0.25\\text{ mol}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$1\\text{ mol}$ को पिण्ड $44\\text{ g}$ हुन्छ, $22\\text{ g}$ आधा हो।",
        en: "1 mol weighs 44 g; 22 g is half a mole.",
      },
      c: {
        ne: "$n = \\text{mass}/M = 22/44$ हो, $44/22$ होइन।",
        en: "Divide given mass by molar mass: 22 / 44 = 0.5.",
      },
    },
    explanation: {
      ne: "मोल सङ्ख्या $n = \\frac{22}{44} = 0.5\\text{ mol}$।",
      en: "$n = \\frac{22\\text{ g}}{44\\text{ g/mol}} = 0.5\\text{ mol}$.",
    },
  },
  {
    nodeCode: "c11-che-atomic-bonding",
    title: "NEB 11 Deep Chem 02: Pauli Exclusion Principle Electron Capacity",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "chemistry", "atomic"],
    ne: "प्रमुख क्वान्टम सङ्ख्या $n = 3$ भएको M-शेल (M-shell) मा अधिकतम कति वटा इलेक्ट्रोन अटाउन सक्छन् ?",
    en: "What is the maximum electron capacity of the $n = 3$ (**M-shell**)?",
    options: [
      { id: "a", ne: "$8$", en: "$8$" },
      { id: "b", ne: "$32$", en: "$32$" },
      { id: "c", ne: "$18$", en: "$18$" },
      { id: "d", ne: "$9$", en: "$9$" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "$8$ त $n = 2$ (L-शेल) को क्षमता हो।", en: "8 applies to n = 2 (2×2² = 8)." },
      d: {
        ne: "$n^2 = 9$ कुल कक्षक (Orbitals) सङ्ख्या हो; प्रति कक्षक २ इलेक्ट्रोन अटाउँछन्।",
        en: "9 is the number of orbitals (n²); multiply by 2 for electrons.",
      },
    },
    explanation: {
      ne: "कुनै शेलमा अधिकतम इलेक्ट्रोन $= 2n^2 = 2(3)^2 = 18$ ($3s^2\\,3p^6\\,3d^{10}$)।",
      en: "Maximum electrons per shell $= 2n^2 = 2(3)^2 = 18$.",
    },
  },
  {
    nodeCode: "c11-che-periodic-redox",
    title: "NEB 11 Deep Chem 03: Oxidation Number of Cr in Dichromate",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "chemistry", "redox"],
    ne: "डाइक्रोमेट आयन $\\text{Cr}_2\\text{O}_7^{2-}$ मा प्रत्येक क्रोमियम ($\\text{Cr}$) परमाणुको अक्सिडेशन सङ्ख्या कति हुन्छ ?",
    en: "Determine the oxidation number of **Cr** in the dichromate ion $\\text{Cr}_2\\text{O}_7^{2-}$.",
    options: [
      { id: "a", ne: "$+3$", en: "$+3$" },
      { id: "b", ne: "$+7$", en: "$+7$" },
      { id: "c", ne: "$+12$", en: "$+12$" },
      { id: "d", ne: "$+6$", en: "$+6$" },
    ],
    correct: "d",
    whyWrong: {
      b: {
        ne: "$+7$ पोटासियम परम्याङ्गनेट ($\\text{MnO}_4^-$) मा $\\text{Mn}$ को मान हो।",
        en: "+7 is Mn in permanganate; dichromate yields +6 per Cr.",
      },
      c: {
        ne: "$+12$ दुवै क्रोमियमको योग हो, प्रति परमाणु आधा गर्नुपर्छ।",
        en: "+12 is total for two Cr atoms; divide by 2.",
      },
    },
    explanation: {
      ne: "$2x + 7(-2) = -2 \\implies 2x = +12 \\implies x = +6$।",
      en: "$2x - 14 = -2 \\implies 2x = 12 \\implies x = +6$.",
    },
  },
  {
    nodeCode: "c11-che-organic",
    title: "NEB 11 Deep Chem 04: Wurtz Reaction Alkane Synthesis",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "chemistry", "organic"],
    ne: "सुख्खा इथर (Dry ether) को उपस्थितिमा मिथाइल आयोडाइड ($\\text{CH}_3\\text{I}$) लाई सोडियम धातुसँग तताउँदा कुन **उर्ट्ज अभिक्रिया (Wurtz reaction)** उत्पाद बन्छ ?",
    en: "Heating methyl iodide ($\\text{CH}_3\\text{I}$) with sodium in **dry ether** (Wurtz reaction) produces:",
    options: [
      { id: "a", ne: "इथेन ($\\text{C}_2\\text{H}_6$)", en: "Ethane ($\\text{C}_2\\text{H}_6$)" },
      { id: "b", ne: "मिथेन ($\\text{CH}_4$)", en: "Methane ($\\text{CH}_4$)" },
      { id: "c", ne: "इथिन ($\\text{C}_2\\text{H}_4$)", en: "Ethene ($\\text{C}_2\\text{H}_4$)" },
      { id: "d", ne: "मिथानोल", en: "Methanol" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "उर्ट्ज अभिक्रियाले कार्बन शृङ्खला दोब्बर बनाउँछ, त्यसैले १ कार्बनबाट मिथेन बन्दैन।",
        en: "Wurtz coupling doubles the alkyl group, so methane cannot form.",
      },
      c: { ne: "यहाँ संतृप्त अल्केन बन्छ, अल्किन होइन।", en: "Wurtz synthesis forms saturated alkanes." },
    },
    explanation: {
      ne: "$2\\text{CH}_3\\text{I} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{CH}_3-\\text{CH}_3 + 2\\text{NaI}$ (**Ethane**)।",
      en: "$2\\text{CH}_3\\text{I} + 2\\text{Na} \\to \\text{C}_2\\text{H}_6 + 2\\text{NaI}$.",
    },
  },
  {
    nodeCode: "c11-mat-algebra",
    title: "NEB 11 Deep Math 01: Cube Roots of Unity Sum Identity",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "maths", "complex"],
    ne: "यदि $\\omega$ एकाइको काल्पनिक घनमूल (Cube root of unity) हो भने $(1 + \\omega - \\omega^2)^3$ को मान कति हुन्छ ?",
    en: "If $\\omega$ is a non-real cube root of unity, evaluate $(1 + \\omega - \\omega^2)^3$.",
    options: [
      { id: "a", ne: "$8$", en: "$8$" },
      { id: "b", ne: "$-8$", en: "$-8$" },
      { id: "c", ne: "$0$", en: "$0$" },
      { id: "d", ne: "$1$", en: "$1$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$(-2\\omega^2)^3 = -8\\omega^6 = -8(1) = -8$ हुन्छ, ऋणात्मक चिन्ह बाँकी रहन्छ।",
        en: "Cubing -2 gives -8, and (ω²)³ = ω⁶ = 1.",
      },
      c: {
        ne: "$1 + \\omega + \\omega^2 = 0$ हो, यहाँ $-\\omega^2$ छ।",
        en: "Here we have 1 + ω - ω² = -2ω², not 0.",
      },
    },
    explanation: {
      ne: "$1 + \\omega = -\\omega^2$ राख्दा $(-2\\omega^2)^3 = -8(\\omega^3)^2 = -8(1) = -8$।",
      en: "Substituting $1 + \\omega = -\\omega^2$ yields $(-2\\omega^2)^3 = -8\\omega^6 = -8$.",
    },
  },
  {
    nodeCode: "c11-mat-trig-geo",
    title: "NEB 11 Deep Math 02: Distance Between Two Parallel Lines",
    difficulty: 5,
    marks: 1,
    tags: ["neb11", "maths", "coordinate"],
    ne: "दुई समानान्तर रेखाहरू $3x + 4y - 5 = 0$ र $6x + 8y + 15 = 0$ बीचको लम्ब दूरी (Perpendicular distance) कति हुन्छ ?",
    en: "Find the perpendicular distance between the parallel lines $3x + 4y - 5 = 0$ and $6x + 8y + 15 = 0$.",
    options: [
      { id: "a", ne: "$4$ एकाइ", en: "$4$ units" },
      { id: "b", ne: "$2$ एकाइ", en: "$2$ units" },
      { id: "c", ne: "$2.5$ एकाइ ($5/2$)", en: "$2.5$ units ($5/2$)" },
      { id: "d", ne: "$1$ एकाइ", en: "$1$ unit" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सूत्र लगाउनुअघि दुवै रेखाको $x, y$ गुणांक बराबर पार्न दोस्रो रेखालाई २ ले भाग गर्नुपर्छ।",
        en: "Make x and y coefficients equal before computing |c1 - c2|.",
      },
      b: { ne: "$|(-5) - (7.5)| / 5 = 12.5 / 5 = 2.5$ हुन्छ।", en: "|-5 - 7.5| / √(3²+4²) = 12.5 / 5 = 2.5." },
    },
    explanation: {
      ne: "दोस्रो रेखालाई २ ले भाग गर्दा $3x + 4y + 7.5 = 0$। दूरी $= \\frac{|-5 - 7.5|}{\\sqrt{3^2+4^2}} = \\frac{12.5}{5} = 2.5$।",
      en: "Rewrite line 2 as $3x + 4y + 7.5 = 0$: $d = \\frac{|-5 - 7.5|}{5} = 2.5$.",
    },
  },
  {
    nodeCode: "c11-mat-calculus",
    title: "NEB 11 Deep Math 03: Derivative of ln(sec x)",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "maths", "calculus"],
    ne: "$\\frac{d}{dx}[\\ln(\\sec x)]$ को अवकलन गुणक के हुन्छ ?",
    en: "Compute $\\frac{d}{dx}[\\ln(\\sec x)]$.",
    options: [
      { id: "a", ne: "$\\cos x$", en: "$\\cos x$" },
      { id: "b", ne: "$\\cot x$", en: "$\\cot x$" },
      { id: "c", ne: "$\\sec^2 x$", en: "$\\sec^2 x$" },
      { id: "d", ne: "$\\tan x$", en: "$\\tan x$" },
    ],
    correct: "d",
    whyWrong: {
      b: { ne: "$\\cot x$ त $\\ln(\\sin x)$ को डेरिभेटिभ हो।", en: "cot x is d/dx[ln(sin x)]." },
      c: { ne: "$\\sec^2 x$ त $\\tan x$ को डेरिभेटिभ हो।", en: "sec² x is d/dx[tan x]." },
    },
    explanation: {
      ne: "Chain rule: $\\frac{1}{\\sec x} \\cdot (\\sec x \\tan x) = \\tan x$।",
      en: "$\\frac{1}{\\sec x}\\cdot \\sec x\\tan x = \\tan x$.",
    },
  },
  {
    nodeCode: "c11-mat-vectors-stats",
    title: "NEB 11 Deep Math 04: Collinear Three Vectors Condition",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "maths", "vectors"],
    ne: "यदि $\\vec{a}, \\vec{b}, \\vec{c}$ तीन समतलीय (Coplanar) भेक्टर हुन् भने यिनीहरूको स्केलर ट्रिपल गुणनफल $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\vec{a}\\cdot(\\vec{b}\\times\\vec{c})$ कति हुन्छ ?",
    en: "Three non-zero vectors $\\vec{a}, \\vec{b}, \\vec{c}$ are **coplanar** if and only if their scalar triple product $\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})$ equals:",
    options: [
      { id: "a", ne: "$0$", en: "$0$" },
      { id: "b", ne: "$1$", en: "$1$" },
      { id: "c", ne: "$-1$", en: "$-1$" },
      { id: "d", ne: "$\\infty$", en: "$\\infty$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "एकाइ आयतन भएको लम्ब एकाइ भेक्टर $[\\hat{i}\\;\\hat{j}\\;\\hat{k}] = 1$ हुन्छ, ती समतलीय होइनन्।",
        en: "[i j k] = 1 represents non-coplanar unit cube volume.",
      },
      c: {
        ne: "समतलीय भेक्टरले बन्ने समानान्तरषटफलक (Parallelepiped) को आयतन शून्य हुन्छ।",
        en: "Coplanar vectors enclose zero 3D volume.",
      },
    },
    explanation: {
      ne: "समतलीय भेक्टरले घेरिएको समानान्तरषटफलकको आयतन $0$ हुने भएकाले $\\vec{a}\\cdot(\\vec{b}\\times\\vec{c}) = 0$ हुन्छ।",
      en: "Scalar triple product gives parallelepiped volume, which is $0$ when coplanar.",
    },
  },
  {
    nodeCode: "c11-bio-botany",
    title: "NEB 11 Deep Bio 01: Powerhouse of Cell ATP Synthesis Site",
    difficulty: 1,
    marks: 1,
    tags: ["neb11", "biology", "cytology"],
    ne: "माइटोकन्ड्रियाको भित्री झिल्लीका औँला जस्ता मोडहरू (**Cristae**) मा कुन अक्सिजनयुक्त ऊर्जा प्रतिक्रिया सम्पन्न हुन्छ ?",
    en: "The inner membrane infoldings (**cristae**) of mitochondria carry oxysomes ($F_0$–$F_1$) responsible for:",
    options: [
      { id: "a", ne: "प्रकाश संश्लेषण", en: "Photosynthesis" },
      { id: "b", ne: "अक्सिडेटिभ फस्फोरिलेसन (ATP संश्लेषण)", en: "Oxidative phosphorylation (ATP synthesis)" },
      { id: "c", ne: "लिपिड पाचन (Lysosome)", en: "Intracellular digestion" },
      { id: "d", ne: "स्पिन्डल फाइबर निर्माण", en: "Mitotic spindle formation" },
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "प्रकाश संश्लेषण क्लोरोप्लास्टमा हुन्छ।", en: "Photosynthesis occurs in chloroplasts." },
      c: { ne: "कोशिकीय पाचन लाइसोसोम (Lysosome) को काम हो।", en: "Lysosomes digest worn-out organelles." },
    },
    explanation: {
      ne: "Cristae मा रहेको $F_0$–$F_1$ कण (ATP synthase) र इलेक्ट्रोन यातायात शृङ्खलाले कोशिकाका लागि **ATP** उत्पादन गर्छ।",
      en: "Cristae house the Electron Transport Chain and ATP synthase particles.",
    },
  },
  {
    nodeCode: "c11-bio-zoology",
    title: "NEB 11 Deep Bio 02: Flame Cells Excretory Organ Phylum",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "biology", "zoology"],
    ne: "उत्सर्जन तथा परासरण नियमनका लागि **ज्वाला कोष (Flame cells / Protonephridia)** कुन फाइलमको विशिष्ट पहिचान हो ?",
    en: "**Flame cells** (solenocytes) for osmoregulation and excretion are characteristic of which phylum?",
    options: [
      { id: "a", ne: "एनेलिडा (Annelida — गँड्यौला)", en: "Annelida" },
      { id: "b", ne: "आर्थ्रोपोडा (Arthropoda — कीरा)", en: "Arthropoda" },
      { id: "c", ne: "प्लाटीहेल्मिन्थेस (Platyhelminthes — चेप्टे जुका)", en: "Platyhelminthes (Flatworms)" },
      { id: "d", ne: "निडारिया (Cnidaria — हाइड्रा)", en: "Cnidaria" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "एनेलिडामा नेफ्रिडिया (Nephridia) हुन्छन्।", en: "Annelids excrete via nephridia." },
      b: { ne: "कीराहरूमा माल्पिघियन नलिका (Malpighian tubules) हुन्छन्।", en: "Insects use Malpighian tubules." },
    },
    explanation: {
      ne: "टेपवर्म र लिभर फ्लुक जस्ता Platyhelminthes मा फ्लेम सेल (Flame cells) ले उत्सर्जन गर्छन्।",
      en: "Flatworms (Platyhelminthes) rely on flame cells for osmoregulation.",
    },
  },
  {
    nodeCode: "c11-comp-system-logic",
    title: "NEB 11 Deep Comp 01: NOR & NAND Universal Gate Property",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "computer", "logic"],
    ne: "कुनै पनि आधारभूत वा जटिल बूलियन सर्किट बनाउन सक्षम **सार्वभौमिक गेटहरू (Universal Gates)** कुन-कुन हुन् ?",
    en: "Which pair of logic gates are known as **Universal Gates** because any Boolean circuit can be built exclusively from either one?",
    options: [
      { id: "a", ne: "`AND` र `OR`", en: "`AND` and `OR`" },
      { id: "b", ne: "`XOR` र `XNOR`", en: "`XOR` and `XNOR`" },
      { id: "c", ne: "`NOT` र `AND`", en: "`NOT` and `AND`" },
      { id: "d", ne: "`NAND` र `NOR`", en: "`NAND` and `NOR`" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`AND` र `OR` मात्रबाट `NOT` (इन्भर्सन) बनाउन सकिँदैन।",
        en: "AND/OR lack inversion (NOT), so they are not universal alone.",
      },
      b: { ne: "`XOR` र `XNOR` सार्वभौमिक गेट होइनन्।", en: "XOR/XNOR are derived gates, not universal." },
    },
    explanation: {
      ne: "`NAND` वा `NOR` गेटमध्ये एउटै प्रकारबाट `NOT`, `AND` र `OR` तीनवटै आधारभूत गेट बनाउन सकिने भएकाले यिनीहरूलाई Universal Gates भनिन्छ।",
      en: "Either `NAND` alone or `NOR` alone can implement `NOT`, `AND`, and `OR`.",
    },
  },
  {
    nodeCode: "c11-comp-c-web",
    title: "NEB 11 Deep Comp 02: C Pointer Dereference Value Output",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "computer", "c"],
    ne: 'C प्रोग्राम `int a = 15, *p = &a; *p = *p + 5; printf("%d", a);` चलाउँदा पर्दामा के छापिन्छ ?',
    en: 'What does the C snippet `int a = 15, *p = &a; *p += 5; printf("%d", a);` output?',
    options: [
      { id: "a", ne: "`20`", en: "`20`" },
      { id: "b", ne: "`15`", en: "`15`" },
      { id: "c", ne: "`a` को मेमोरी ठेगाना", en: "Memory address of `a`" },
      { id: "d", ne: "कम्पाइल त्रुटि", en: "Compile error" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "`*p` ले सीधै `a` को मेमोरी लोकेसन परिमार्जन गर्छ।", en: "Modifying *p mutates `a` in place." },
      c: {
        ne: "`printf` मा `p` होइन `a` को मान `%d` ले छापिएको छ।",
        en: "The format prints `a`, not pointer `p`.",
      },
    },
    explanation: {
      ne: "`p` ले `a` को ठेगाना बोकेको हुँदा `*p += 5` ले `a` कै मान `15` बाट `20` बनाउँछ।",
      en: "`*p` dereferences `a`, updating `a` to `15 + 5 = 20`.",
    },
  },
  {
    nodeCode: "c11-acc-principles",
    title: "NEB 11 Deep Acc 01: Going Concern Accounting Assumption",
    difficulty: 1,
    marks: 1,
    tags: ["neb11", "accountancy", "concepts"],
    ne: "व्यवसाय अनिश्चित कालसम्म निरन्तर चलिरहन्छ भन्ने मान्यता राख्ने लेखा अवधारणा (**Accounting Concept**) कुन हो ?",
    en: "Which accounting concept assumes that a business enterprise will continue operating for the foreseeable future rather than liquidating?",
    options: [
      { id: "a", ne: "मुद्रा मापन अवधारणा (Money Measurement)", en: "Money Measurement Concept" },
      { id: "b", ne: "निरन्तरता अवधारणा (Going Concern Concept)", en: "Going Concern Concept" },
      { id: "c", ne: "रूढीवादिता अवधारणा (Conservatism)", en: "Conservatism Principle" },
      { id: "d", ne: "एकरूपता (Consistency)", en: "Consistency Concept" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "मुद्रा मापनले पैसामा नाप्न मिल्ने कारोबार मात्र अभिलेख गर्ने भन्छ।",
        en: "Money measurement filters non-monetary events.",
      },
      c: {
        ne: "रूढीवादिताले सम्भावित नोक्सानी अघि नै देखाउने तर नाफा नदेखाउने सिकाउँछ।",
        en: "Conservatism anticipates losses, not gains.",
      },
    },
    explanation: {
      ne: "**Going Concern** मान्यताकै आधारमा स्थिर सम्पत्तिमा प्रत्येक वर्ष ह्रासकट्टी (Depreciation) र दीर्घकालीन दायित्व वर्गीकरण गरिन्छ।",
      en: "**Going Concern** justifies depreciating fixed assets over their useful lives.",
    },
  },
  {
    nodeCode: "c11-acc-adjustments",
    title: "NEB 11 Deep Acc 02: Depreciation Under Written Down Value Method",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "accountancy", "depreciation"],
    ne: "रु. १,००,००० को मेसिनमा वार्षिक $10\\%$ ले **घट्दो शेष विधि (Diminishing Balance / WDV)** अनुसार ह्रासकट्टी काट्दा दोस्रो वर्षको ह्रास रकम कति हुन्छ ?",
    en: "A machine costing Rs. $100,000$ is depreciated at $10\\%$ p.a. under the **Diminishing Balance (WDV) Method**. What is Year 2 depreciation?",
    options: [
      { id: "a", ne: "रु. १०,०००", en: "Rs. 10,000" },
      { id: "b", ne: "रु. ८,१००", en: "Rs. 8,100" },
      { id: "c", ne: "रु. ९,०००", en: "Rs. 9,000" },
      { id: "d", ne: "रु. ८१,०००", en: "Rs. 81,000" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "रु. १०,००० स्थिर किस्ता विधि (Straight Line Method) मा हुन्छ।",
        en: "Rs. 10,000 each year is Straight Line Method.",
      },
      d: {
        ne: "रु. ८१,००० त दोस्रो वर्षपछिको बाँकी पुस्तक मूल्य (Book Value) हो।",
        en: "Rs. 81,000 is the ending Book Value after Year 2.",
      },
    },
    explanation: {
      ne: "पहिलो वर्ष ह्रास $= 10\\% \\text{ of } 100,000 = 10,000 \\implies$ शेष $= 90,000$। दोस्रो वर्ष ह्रास $= 10\\% \\text{ of } 90,000 = \\text{रु. } 9,000$।",
      en: "After Year 1 WDV is $100,000 - 10,000 = 90,000$; Year 2 depreciation $= 10\\% \\times 90,000 = \\text{Rs. } 9,000$.",
    },
  },
  {
    nodeCode: "c11-eco-micro",
    title: "NEB 11 Deep Eco 01: Law of Diminishing Marginal Utility Zero Point",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "economics", "utility"],
    ne: "जब उपभोक्ताले प्राप्त गर्ने **कुल उपयोगिता (Total Utility, TU)** अधिकतम बिन्दु (Point of Satiety) मा पुग्छ, तब **सीमान्त उपयोगिता (Marginal Utility, MU)** कति हुन्छ ?",
    en: "When **Total Utility (TU)** reaches its maximum (Point of Satiety), **Marginal Utility (MU)** equals:",
    options: [
      { id: "a", ne: "अधिकतम धनात्मक", en: "Maximum positive" },
      { id: "b", ne: "न्यूनतम तर ऋणात्मक", en: "Negative" },
      { id: "c", ne: "अनन्त", en: "Infinite" },
      { id: "d", ne: "शून्य ($0$)", en: "Zero ($0$)" },
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "MU उच्च हुँदा TU तीव्र गतिमा बढिरहेको मात्र हुन्छ।", en: "When MU is positive, TU is still rising." },
      b: { ne: "MU ऋणात्मक भएपछि TU घट्न थाल्छ।", en: "Once MU becomes negative, TU starts falling." },
    },
    explanation: {
      ne: "$\\text{MU} = \\frac{\\Delta \\text{TU}}{\\Delta Q}$। TU शिखरमा पुग्दा थप एकाइबाट प्राप्त लाभ शून्य ($\\text{MU}=0$) हुन्छ।",
      en: "TU peaks precisely when slope $\\text{MU} = 0$.",
    },
  },
  {
    nodeCode: "c11-eco-macro-nepal",
    title: "NEB 11 Deep Eco 02: Agriculture Share & Remittance Role in Nepal",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "economics", "nepal"],
    ne: "नेपालको अर्थतन्त्रमा कुल श्रमशक्तिमध्ये सबैभन्दा धेरै जनसङ्ख्या रोजगारीमा आबद्ध रहेको मुख्य क्षेत्र कुन हो ?",
    en: "Which sector still employs the **largest share of Nepal's active labour force**, despite services leading GDP share?",
    options: [
      { id: "a", ne: "कृषि क्षेत्र (Agriculture sector)", en: "Agriculture sector" },
      { id: "b", ne: "खानी तथा उत्खनन", en: "Mining & Quarrying" },
      { id: "c", ne: "विमान सेवा", en: "Aviation" },
      { id: "d", ne: "हेभी म्यानुफ्याक्चरिङ", en: "Heavy manufacturing" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "खानी क्षेत्रको रोजगार हिस्सा नगण्य छ।", en: "Mining accounts for a tiny fraction of jobs." },
      d: { ne: "उत्पादन उद्योगको हिस्सा सीमित छ।", en: "Manufacturing employs far fewer workers than farming." },
    },
    explanation: {
      ne: "नेपालमा सेवा क्षेत्रले GDP मा ठूलो योगदान दिए पनि करिब आधाभन्दा बढी कार्यशील श्रमशक्ति **कृषि क्षेत्र**मै संलग्न छ।",
      en: "Over half of Nepal's working population remains engaged in **agriculture**.",
    },
  },
  {
    nodeCode: "c11-phy-heat-optics",
    title: "NEB 11 Deep Phys 06: Stefan-Boltzmann Fourth Power Radiation Law",
    difficulty: 5,
    marks: 1,
    tags: ["neb11", "physics", "heat"],
    ne: "यदि एक पूर्ण कालो वस्तु (Black body) को परम तापक्रम $T$ (केल्भिनमा) **दोब्बर** पारिएमा प्रति सेकेन्ड उत्सर्जित विकिरण ऊर्जा ($E$) कति गुणा बढ्छ ?",
    en: "If the absolute temperature $T$ (in Kelvin) of an ideal blackbody is **doubled**, the radiated power ($E$) increases by a factor of:",
    options: [
      { id: "a", ne: "$4$ गुणा", en: "$4$ times" },
      { id: "b", ne: "$16$ गुणा", en: "$16$ times" },
      { id: "c", ne: "$8$ गुणा", en: "$8$ times" },
      { id: "d", ne: "$2$ गुणा", en: "$2$ times" },
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "स्टेफानको नियममा $T^2$ होइन, चौथो घात $T^4$ हुन्छ।", en: "Stefan's Law scales as T⁴, not T²." },
      c: { ne: "$2^4 = 16$ हुन्छ, $2^3 = 8$ होइन।", en: "2⁴ = 16, not 8." },
    },
    explanation: {
      ne: "स्टेफान-बोल्ट्जम्यान नियमअनुसार $E = \\sigma T^4 \\implies T \\to 2T$ हुँदा $E' = (2)^4 E = 16E$।",
      en: "By Stefan-Boltzmann law $E \\propto T^4$, doubling $T$ raises radiation $2^4 = 16$-fold.",
    },
  },
  {
    nodeCode: "c11-che-organic",
    title: "NEB 11 Deep Chem 05: Ozonolysis of Ethene Product",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "chemistry", "organic"],
    ne: "इथिन ($\\text{CH}_2=\\text{CH}_2$) को रिडक्टिभ ओजोनोलाइसिस ($\\text{O}_3$ त्यसपछि $\\text{Zn}/\\text{H}_2\\text{O}$) गर्दा कुन यौगिक प्राप्त हुन्छ ?",
    en: "Reductive ozonolysis ($\\text{O}_3$, followed by $\\text{Zn}/\\text{H}_2\\text{O}$) of ethene yields two molecules of:",
    options: [
      { id: "a", ne: "एसिटाल्डिहाइड ($\\text{CH}_3\\text{CHO}$)", en: "Acetaldehyde" },
      { id: "b", ne: "इथानोल ($\\text{C}_2\\text{H}_5\\text{OH}$)", en: "Ethanol" },
      {
        id: "c",
        ne: "फर्माल्डिहाइड / मिथानाल ($\\text{HCHO}$)",
        en: "Formaldehyde / Methanal ($\\text{HCHO}$)",
      },
      { id: "d", ne: "एसिटिक अम्ल", en: "Acetic acid" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "२-ब्युटिनको ओजोनोलाइसिस गर्दा पो एसिटाल्डिहाइड बन्छ।", en: "Acetaldehyde forms from but-2-ene." },
      b: {
        ne: "ओजोनोलाइसिसले कार्बोनिल यौगिक (एल्डिहाइड/किटोन) बनाउँछ, अल्कोहल होइन।",
        en: "Ozonolysis cleaves C=C into carbonyls.",
      },
    },
    explanation: {
      ne: "द्विबन्ध बीचबाट काटिई दुवै छेउमा $=\\text{O}$ जोडिँदा $2\\,\\text{HCHO}$ (Methanal) प्राप्त हुन्छ।",
      en: "Cleaving $\\text{CH}_2=\\text{CH}_2$ yields two $1$-carbon carbonyl units: $2\\,\\text{HCHO}$.",
    },
  },
  {
    nodeCode: "c11-mat-calculus",
    title: "NEB 11 Deep Math 05: Inflection Point Concavity Condition",
    difficulty: 5,
    marks: 1,
    tags: ["neb11", "maths", "calculus"],
    ne: "कुनै बिन्दुमा वक्रको अवतलता (Concavity) परिवर्तन हुने **नति परिवर्तन बिन्दु (Point of Inflection)** मा $f''(x)$ को मान कति हुन्छ ?",
    en: "At a smooth **point of inflection** where concavity flips sign, what must $f''(x)$ equal?",
    options: [
      { id: "a", ne: "धनात्मक ($> 0$)", en: "Strictly positive ($> 0$)" },
      { id: "b", ne: "ऋणात्मक ($< 0$)", en: "Strictly negative ($< 0$)" },
      { id: "c", ne: "$1$", en: "$1$" },
      { id: "d", ne: "शून्य ($f''(x) = 0$ र चिन्ह बदल्ने)", en: "$0$ (with concavity sign change)" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$f''(x) > 0$ त स्थानीय न्यूनतम (Local minimum) बिन्दुको चिन्ह हो।",
        en: "f''(x) > 0 implies concave up (minimum if f'=0).",
      },
      b: {
        ne: "$f''(x) < 0$ स्थानीय अधिकतम (Local maximum) बिन्दुमा हुन्छ।",
        en: "f''(x) < 0 implies concave down (maximum if f'=0).",
      },
    },
    explanation: {
      ne: "दोस्रो डेरिभेटिभ $f''(x) = 0$ भई त्यस बिन्दुवरिपरि धनात्मकबाट ऋणात्मक (वा उल्टो) चिन्ह बदलिएमा Point of Inflection बन्छ।",
      en: "A point of inflection occurs where $f''(x) = 0$ and changes sign across $x$.",
    },
  },
];

/**
 * Wave 29 — NEB Class 12 Deep Question Bank (24 MCQs).
 * 8 Easy (1-2), 8 Medium (3), 8 Hard (4-5); balanced 6 each across a/b/c/d.
 */
export const WAVE29_NEB12_DEEP_QUESTIONS: BankQuestionSpec[] = [
  {
    nodeCode: "c12-phy-mechanics",
    title: "NEB 12 Deep Phys 01: Simple Pendulum Time Period Length Factor",
    difficulty: 1,
    marks: 1,
    tags: ["neb12", "physics", "shm"],
    ne: "यदि एक सरल लोलक (Simple pendulum) को लम्बाइ **$4$ गुणा** बढाइयो भने यसको आवर्तकाल ($T$) कति गुणा हुन्छ ?",
    en: "If the effective length $L$ of a simple pendulum is increased by **$4$ times**, its time period $T$ becomes:",
    options: [
      { id: "a", ne: "$2$ गुणा", en: "$2$ times" },
      { id: "b", ne: "$4$ गुणा", en: "$4$ times" },
      { id: "c", ne: "आधा ($1/2$)", en: "Half ($1/2$)" },
      { id: "d", ne: "$16$ गुणा", en: "$16$ times" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "$T \\propto \\sqrt{L}$ हुन्छ, रेखीय होइन।", en: "T scales with sqrt(L), not linearly with L." },
      c: { ne: "लम्बाइ बढ्दा आवर्तकाल बढ्छ, घट्दैन।", en: "Longer pendulum swings slower (larger T)." },
    },
    explanation: {
      ne: "$T = 2\\pi\\sqrt{L/g}$ अनुसार $T' = \\sqrt{4} T = 2T$।",
      en: "Since $T \\propto \\sqrt{L}$, multiplying $L$ by $4$ doubles $T$.",
    },
  },
  {
    nodeCode: "c12-phy-thermo-waves",
    title: "NEB 12 Deep Phys 02: Standing Wave Distance Between Nodes",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "physics", "waves"],
    ne: "प्रगामी तरङ्गहरूको अध्यारोपणबाट बन्ने **अप्रगामी तरङ्ग (Stationary wave)** मा दुई क्रमागत निस्पन्द (Consecutive Nodes) बीचको दूरी कति हुन्छ ?",
    en: "What is the distance between two **consecutive nodes** in a stationary (standing) wave of wavelength $\\lambda$?",
    options: [
      { id: "a", ne: "$\\lambda$", en: "$\\lambda$" },
      { id: "b", ne: "$\\lambda / 2$", en: "$\\lambda / 2$" },
      { id: "c", ne: "$\\lambda / 4$", en: "$\\lambda / 4$" },
      { id: "d", ne: "$2\\lambda$", en: "$2\\lambda$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\lambda$ पूरा तरङ्गदैर्घ्य हो जसमा ३ निस्पन्द (२ लुप) अटाउँछन्।",
        en: "One full wavelength spans two loops (three nodes).",
      },
      c: {
        ne: "$\\lambda / 4$ एक निस्पन्द र निकटतम प्रस्पन्द (Node to Antinode) बीचको दूरी हो।",
        en: "λ/4 is node-to-antinode spacing.",
      },
    },
    explanation: {
      ne: "एक लुपको लम्बाइ अर्थात् दुई नजिकैका Nodes बीचको दूरी **$\\lambda / 2$** हुन्छ।",
      en: "Consecutive nodes (or antinodes) are separated by $\\lambda / 2$.",
    },
  },
  {
    nodeCode: "c12-phy-em-ac",
    title: "NEB 12 Deep Phys 03: Faraday's Law & Lenz's Law Conservation",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "physics", "electromagnetism"],
    ne: "विद्युत् चुम्बकीय प्रेरणमा प्रेरित धाराको दिशा बताउने **लेन्जको नियम (Lenz's Law)** कुन भौतिक संरक्षण नियमको प्रत्यक्ष परिणाम हो ?",
    en: "**Lenz's Law** for the direction of induced EMF directly expresses conservation of:",
    options: [
      { id: "a", ne: "आवेश संरक्षण (Charge)", en: "Electric charge" },
      { id: "b", ne: "संवेग संरक्षण (Momentum)", en: "Linear momentum" },
      { id: "c", ne: "ऊर्जा संरक्षण (Energy)", en: "Energy" },
      { id: "d", ne: "कोणीय संवेग", en: "Angular momentum" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "आवेश संरक्षण किर्चहफको पहिलो नियम (KCL) सँग सम्बन्धित छ।",
        en: "Charge conservation underlies Kirchhoff's Current Law.",
      },
      b: {
        ne: "चुम्बक धकेल्दा विरोधको विरुद्ध यान्त्रिक कार्य विद्युत् ऊर्जामा बदलिन्छ।",
        en: "Mechanical work done against opposing magnetic force converts to electrical energy.",
      },
    },
    explanation: {
      ne: "प्रेरित ई.एम.एफ. ले सधैँ आफूलाई उत्पन्न गर्ने कारणको विरोध गर्छ, जसका लागि गरिएको यान्त्रिक कार्य नै विद्युत् ऊर्जा बन्छ — अर्थात् **ऊर्जा संरक्षण**।",
      en: "Opposing the flux change requires mechanical input work that converts into Joule heating / electrical energy (Conservation of Energy).",
    },
  },
  {
    nodeCode: "c12-phy-modern",
    title: "NEB 12 Deep Phys 04: Logic of Full-Wave Bridge Rectifier Diodes",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "physics", "electronics"],
    ne: "एक मानक **पूर्ण-तरङ्ग ब्रिज रेक्टिफायर (Bridge Rectifier)** बनाउन कति वटा P-N जंक्सन डायोड आवश्यक पर्दछन् ?",
    en: "How many semiconductor P-N junction diodes are used in a standard **full-wave bridge rectifier**?",
    options: [
      { id: "a", ne: "$1$ डायोड", en: "$1$ diode" },
      { id: "b", ne: "$2$ डायोड", en: "$2$ diodes" },
      { id: "c", ne: "$3$ डायोड", en: "$3$ diodes" },
      { id: "d", ne: "$4$ डायोड", en: "$4$ diodes" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$1$ डायोडले केवल अर्ध-तरङ्ग (Half-wave) रेक्टिफायर बनाउँछ।",
        en: "1 diode gives half-wave rectification only.",
      },
      b: {
        ne: "$2$ डायोडले सेन्टर-ट्याप फुल-वेभ बनाउँछ; ब्रिजमा ४ चाहिन्छ।",
        en: "2 diodes need a center-tapped transformer; bridge needs 4.",
      },
    },
    explanation: {
      ne: "Bridge rectifier मा ४ डायोड जोडी प्रत्येक अर्ध-चक्रमा २ डायोड सञ्चालन भई सेन्टर-ट्याप बिना पूर्ण DC उत्पादन गर्छन्।",
      en: "A bridge rectifier arranges **4 diodes** so opposing pairs conduct during positive and negative AC half-cycles.",
    },
  },
  {
    nodeCode: "c12-che-physical",
    title: "NEB 12 Deep Chem 01: pH of 0.005 M Sulfuric Acid",
    difficulty: 5,
    marks: 1,
    tags: ["neb12", "chemistry", "ionic-equilibrium"],
    ne: "पूर्ण आयनीकरण मान्दा $0.005\\text{ M}$ सल्फ्युरिक अम्ल ($\\text{H}_2\\text{SO}_4$) घोलको **$\\text{pH}$ मान** कति हुन्छ ?",
    en: "Assuming complete dissociation, calculate the **pH** of $0.005\\text{ M}$ $\\text{H}_2\\text{SO}_4$ solution.",
    options: [
      { id: "a", ne: "$2$", en: "$2$" },
      { id: "b", ne: "$2.3$", en: "$2.3$" },
      { id: "c", ne: "$3$", en: "$3$" },
      { id: "d", ne: "$1.7$", en: "$1.7$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "द्विक्षारकीय अम्ल $\\text{H}_2\\text{SO}_4$ ले २ मोल $\\text{H}^+$ दिने भएकाले $[\\text{H}^+] = 2 \\times 0.005 = 0.01\\text{ M}$ हुन्छ।",
        en: "Remember basicity = 2: [H⁺] = 2 × 0.005 = 0.01 M.",
      },
      c: { ne: "$10^{-3}$ हुँदा मात्र $\\text{pH}=3$ हुन्छ।", en: "[H⁺] = 10⁻² M gives pH = 2, not 3." },
    },
    explanation: {
      ne: "$[\\text{H}^+] = 2 \\times 0.005 = 0.01 = 10^{-2}\\text{ M} \\implies \\text{pH} = -\\log(10^{-2}) = 2$।",
      en: "Dibasic $\\text{H}_2\\text{SO}_4$ gives $[\\text{H}^+] = 0.01\\text{ M} = 10^{-2}\\text{ M} \\implies \\text{pH} = 2$.",
    },
  },
  {
    nodeCode: "c12-che-electro-thermo",
    title: "NEB 12 Deep Chem 02: Spontaneity Criterion via Gibbs Free Energy",
    difficulty: 1,
    marks: 1,
    tags: ["neb12", "chemistry", "thermodynamics"],
    ne: "स्थिर तापक्रम र चापमा कुनै रासायनिक प्रक्रिया **स्वतःस्फूर्त (Spontaneous)** हुन गिब्स मुक्त ऊर्जा परिवर्तन ($\\Delta G$) कस्तो हुनुपर्छ ?",
    en: "At constant temperature and pressure, a reaction is **thermodynamically spontaneous** when Gibbs free energy change $\\Delta G$ is:",
    options: [
      { id: "a", ne: "$\\Delta G > 0$ (धनात्मक)", en: "$\\Delta G > 0$ (Positive)" },
      { id: "b", ne: "$\\Delta G < 0$ (ऋणात्मक)", en: "$\\Delta G < 0$ (Negative)" },
      { id: "c", ne: "$\\Delta G = 0$", en: "$\\Delta G = 0$" },
      { id: "d", ne: "$\\Delta S < 0$ सधैँ", en: "Always $\\Delta S < 0$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\Delta G > 0$ प्रक्रिया गैर-स्वतःस्फूर्त (Non-spontaneous) हुन्छ।",
        en: "ΔG > 0 is non-spontaneous.",
      },
      c: {
        ne: "$\\Delta G = 0$ साम्यावस्था (Equilibrium) मा मात्र हुन्छ।",
        en: "ΔG = 0 denotes chemical equilibrium.",
      },
    },
    explanation: {
      ne: "$\\Delta G = \\Delta H - T\\Delta S < 0$ हुँदा प्रक्रिया बाह्य ऊर्जा बिना स्वतः अगाडि बढ्छ।",
      en: "Spontaneous processes decrease free energy: $\\Delta G < 0$.",
    },
  },
  {
    nodeCode: "c12-che-inorganic",
    title: "NEB 12 Deep Chem 03: Transition Metal Variable Oxidation States",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "chemistry", "d-block"],
    ne: "$3d$ संक्रमण शृङ्खलाका तत्वहरूले विभिन्न अक्सिडेशन अवस्था र रङ्गीन आयनहरू बनाउनुको मुख्य कारण के हो ?",
    en: "Why do $3d$ transition metals exhibit variable oxidation states and coloured ions?",
    options: [
      { id: "a", ne: "पूर्ण रूपमा भरिएका $s$-कक्षकहरू", en: "Completely filled $s$-orbitals" },
      { id: "b", ne: "उच्च परमाणु आयतन", en: "Very large atomic radius" },
      {
        id: "c",
        ne: "आंशिक भरिएका $(n-1)d$ र $ns$ कक्षकको ऊर्जा नजिक हुनु तथा $d$–$d$ संक्रमण",
        en: "Similar energy of $(n-1)d$ and $ns$ electrons & $d$–$d$ transitions",
      },
      { id: "d", ne: "निष्क्रिय जोडी प्रभाव (Inert pair effect)", en: "Inert pair effect alone" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "आंशिक भरिएका $d$-कक्षक ($d^1$–$d^9$) नै रङ्ग र चुम्बकीय गुणका कारण हुन्।",
        en: "Partially filled d-orbitals enable d-d electronic transitions.",
      },
      d: {
        ne: "Inert pair effect मुख्यतः भारी $p$-ब्लक तत्वहरू (Pb, Bi) मा देखिन्छ।",
        en: "Inert pair effect is prominent in heavy p-block elements.",
      },
    },
    explanation: {
      ne: "$(n-1)d$ र $ns$ कक्षकको ऊर्जा अन्तर कम हुँदा दुवैबाट इलेक्ट्रोन सहभागी हुन्छन्, र लिग्यान्डले $d$-कक्षक विभाजन गर्दा रङ्ग देखिन्छ।",
      en: "Close energies of $(n-1)d$ and $ns$ levels permit multiple oxidation states, while split $d$-orbitals produce colour.",
    },
  },
  {
    nodeCode: "c12-che-organic",
    title: "NEB 12 Deep Chem 04: Hofmann Bromamide Degradation Carbon Loss",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "chemistry", "organic"],
    ne: "प्रोपनामाइड ($\\text{CH}_3\\text{CH}_2\\text{CONH}_2$) मा $\\text{Br}_2 / \\text{KOH}$ सँग **हफम्यान ब्रोमामाइड अभिक्रिया** गराउँदा कुन प्राथमिक एमिन बन्छ ?",
    en: "Treating propanamide ($\\text{CH}_3\\text{CH}_2\\text{CONH}_2$) with $\\text{Br}_2$ and $\\text{KOH}$ (Hofmann bromamide reaction) yields:",
    options: [
      { id: "a", ne: "प्रोपान-१-एमिन", en: "Propan-1-amine" },
      { id: "b", ne: "मिथानएमिन", en: "Methanamine" },
      { id: "c", ne: "ब्युटानएमिन", en: "Butanamine" },
      {
        id: "d",
        ne: "इथानएमिन ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$ — १ कार्बन कम)",
        en: "Ethanamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$)",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "कार्बोनिल समूह ($-\\text{CO}-$) हटेर १ कार्बन कम हुने भएकाले ३ होइन २ कार्बनको एमिन बन्छ।",
        en: "Step-down reaction loses the carbonyl carbon: 3C amide → 2C amine.",
      },
      b: { ne: "२ कार्बन होइन १ कार्बन मात्र घट्छ।", en: "Only one carbon is lost as carbonate." },
    },
    explanation: {
      ne: "हफम्यान ब्रोमामाइड क्षय अभिक्रियामा $-\\text{CONH}_2$ बाट $\\text{C=O}$ हटी $-\\text{NH}_2$ बन्छ, अतः प्रोपनामाइड $\\to$ **इथानएमिन**।",
      en: "$\\text{R-CONH}_2 + \\text{Br}_2 + 4\\text{KOH} \\to \\text{R-NH}_2 + \\text{K}_2\\text{CO}_3 + 2\\text{KBr} + 2\\text{H}_2\\text{O}$.",
    },
  },
  {
    nodeCode: "c12-mat-algebra",
    title: "NEB 12 Deep Math 01: Distinct Permutations of 'MISSISSIPPI'",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "maths", "combinatorics"],
    ne: "`BANANA` शब्दका अक्षरहरू प्रयोग गरी कति वटा भिन्न शब्द/क्रमबद्धता बनाउन सकिन्छ ?",
    en: "How many distinct arrangements can be formed using all letters of the word **`BANANA`**?",
    options: [
      { id: "a", ne: "$60$", en: "$60$" },
      { id: "b", ne: "$720$", en: "$720$" },
      { id: "c", ne: "$120$", en: "$120$" },
      { id: "d", ne: "$30$", en: "$30$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$6! = 720$ त दोहोरिएका अक्षर नभएको भए मात्र हुन्थ्यो।",
        en: "6! counts repeated A's and N's multiple times.",
      },
      c: {
        ne: "यहाँ ३ वटा `A` र २ वटा `N` दुवैको फ्याक्टोरियलले भाग गर्नुपर्छ।",
        en: "Divide 6! by both 3! (for A) and 2! (for N).",
      },
    },
    explanation: {
      ne: "कुल ६ अक्षर (`A` ३ पटक, `N` २ पटक): $\\frac{6!}{3!\\,2!} = \\frac{720}{6 \\times 2} = 60$।",
      en: "$\\frac{6!}{3!\\,2!} = \\frac{720}{12} = 60$.",
    },
  },
  {
    nodeCode: "c12-mat-geo-vectors",
    title: "NEB 12 Deep Math 02: Angle Between Planes via Normal Vectors",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "maths", "3d-geometry"],
    ne: "समतल $2x - y + 3z = 5$ सँग **अभिलम्ब (Normal)** भेक्टर कुन हो ?",
    en: "Which direction vector is **normal (perpendicular)** to the plane $2x - y + 3z = 5$?",
    options: [
      { id: "a", ne: "$(2, 1, 3)$", en: "$(2, 1, 3)$" },
      { id: "b", ne: "$(2, -1, 3)$", en: "$(2, -1, 3)$" },
      { id: "c", ne: "$(2, -1, 5)$", en: "$(2, -1, 5)$" },
      { id: "d", ne: "$(1, 1, 1)$", en: "$(1, 1, 1)$" },
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "$y$ को गुणांक $-1$ छ, $+1$ होइन।", en: "Keep the negative sign on the y coefficient." },
      c: {
        ne: "दायाँ पक्षको स्थिराङ्क $5$ अभिलम्बको घटक होइन।",
        en: "Constant 5 is not a normal component; read (a, b, c) for x, y, z.",
      },
    },
    explanation: {
      ne: "$ax + by + cz = d$ समतलको अभिलम्ब दिशानिर्देश अनुपात $(a, b, c) = (2, -1, 3)$ हुन्छ।",
      en: "The normal vector to $ax + by + cz = d$ is $\\langle a, b, c\\rangle = \\langle 2, -1, 3\\rangle$.",
    },
  },
  {
    nodeCode: "c12-mat-calculus",
    title: "NEB 12 Deep Math 03: L'Hopital's Rule Exponential Limit",
    difficulty: 5,
    marks: 1,
    tags: ["neb12", "maths", "calculus"],
    ne: "$\\lim_{x \\to 0} \\frac{e^{2x} - 1 - 2x}{x^2}$ को मान कति हुन्छ ?",
    en: "Evaluate $\\lim_{x \\to 0} \\frac{e^{2x} - 1 - 2x}{x^2}$ using L'Hôpital's Rule.",
    options: [
      { id: "a", ne: "$0$", en: "$0$" },
      { id: "b", ne: "$1$", en: "$1$" },
      { id: "c", ne: "$2$", en: "$2$" },
      { id: "d", ne: "$4$", en: "$4$" },
    ],
    correct: "c",
    whyWrong: {
      b: {
        ne: "दोस्रो डेरिभेटिभ $4e^{2x} / 2 = 2e^{2x} \\to 2$ आउँछ, $1$ होइन।",
        en: "Second derivative gives 4e^(2x) / 2 = 2.",
      },
      d: {
        ne: "हर $x^2$ को दोस्रो डेरिभेटिभ $2$ ले भाग गर्न नबिर्सनुहोस्।",
        en: "Remember to divide 4 by d²/dx²(x²) = 2.",
      },
    },
    explanation: {
      ne: "पहिलो पटक $0/0$: $\\frac{2e^{2x}-2}{2x}$, पुनः $0/0$: $\\lim_{x\\to 0}\\frac{4e^{2x}}{2} = 2$।",
      en: "Applying L'Hôpital twice: $\\lim_{x\\to 0} \\frac{4e^{2x}}{2} = 2$.",
    },
  },
  {
    nodeCode: "c12-bio-botany",
    title: "NEB 12 Deep Bio 01: Semiconservative DNA Replication Enzyme",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "biology", "genetics"],
    ne: "DNA प्रतिकृति (Replication) का क्रममा **हाइड्रोजन बन्धन तोडेर दुई रेशा (Strands) अलग पार्ने** इन्जाइम कुन हो ?",
    en: "Which enzyme unwinds the double helix by breaking hydrogen bonds at the **replication fork**?",
    options: [
      { id: "a", ne: "डीएनए लाइगेज (DNA Ligase)", en: "DNA Ligase" },
      { id: "b", ne: "आरएनए प्राइमेज", en: "RNA Primase" },
      { id: "c", ne: "टेलिमेरेज", en: "Telomerase" },
      { id: "d", ne: "ह्यालिकेज (DNA Helicase)", en: "DNA Helicase" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "DNA Ligase ले त ओकाजाकी खण्डहरूलाई जोड्ने ('आणविक गम') काम गर्छ।",
        en: "DNA Ligase seals nicks between Okazaki fragments.",
      },
      b: { ne: "Primase ले सानो RNA प्राइमर थप्छ, हेलिक्स खोल्दैन।", en: "Primase synthesizes short RNA primers." },
    },
    explanation: {
      ne: "**DNA Helicase** ले पूरक बेस जोडी बीचको हाइड्रोजन बन्धन खोली Y-आकारको रेप्लिकेसन फोर्क बनाउँछ।",
      en: "**DNA Helicase** unzips the parental DNA strands by breaking hydrogen bonds.",
    },
  },
  {
    nodeCode: "c12-bio-zoology",
    title: "NEB 12 Deep Bio 02: Insulin Hormone Pancreatic Cell Source",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "biology", "endocrinology"],
    ne: "रगतमा चिनी (Glucose) को मात्रा घटाउने **इन्सुलिन (Insulin)** हर्मोन प्यानक्रियाजको कुन कोषबाट स्रावित हुन्छ ?",
    en: "Which cells within the **Islets of Langerhans** of the pancreas secrete **insulin**?",
    options: [
      { id: "a", ne: "बिटा कोष (Beta / $\\beta$-cells)", en: "Beta ($\\beta$) cells" },
      { id: "b", ne: "अल्फा कोष ($\\alpha$-cells)", en: "Alpha ($\\alpha$) cells" },
      { id: "c", ne: "डेल्टा कोष ($\\delta$-cells)", en: "Delta ($\\delta$) cells" },
      { id: "d", ne: "थाइरोइड फोलिकुलर कोष", en: "Thyroid follicular cells" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "अल्फा कोषले ग्लुकागन (Glucagon) स्राव गर्छ, जसले रगतमा ग्लुकोज बढाउँछ।",
        en: "Alpha cells secrete glucagon, which raises blood glucose.",
      },
      c: { ne: "डेल्टा कोषले सोमाटोस्ट्याटिन निकाल्छ।", en: "Delta cells secrete somatostatin." },
    },
    explanation: {
      ne: "Islets of Langerhans का **$\\beta$-कोषहरू** ले इन्सुलिन उत्पादन गरी रगतको ग्लुकोजलाई ग्लाइकोजेनमा भण्डारण गराउँछन्।",
      en: "Pancreatic **beta cells** secrete insulin to promote cellular glucose uptake and glycogenesis.",
    },
  },
  {
    nodeCode: "c12-comp-dbms-net",
    title: "NEB 12 Deep Comp 01: SQL DELETE vs TRUNCATE Table",
    difficulty: 1,
    marks: 1,
    tags: ["neb12", "computer", "sql"],
    ne: "SQL मा तालिकाको **संरचना (Structure) राख्दै सबै पङ्क्ति (Rows) छिटो मेटाउने** र रोलब्याक नहुने DDL कमान्ड कुन हो ?",
    en: "Which SQL **DDL** command removes all rows from a table permanently while keeping its column schema intact?",
    options: [
      { id: "a", ne: "`DROP TABLE`", en: "`DROP TABLE`" },
      { id: "b", ne: "`TRUNCATE TABLE`", en: "`TRUNCATE TABLE`" },
      { id: "c", ne: "`ALTER TABLE`", en: "`ALTER TABLE`" },
      { id: "d", ne: "`SELECT *`", en: "`SELECT *`" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`DROP TABLE` ले डेटा सँगसँगै तालिकाको संरचना नै मेटाउँछ।",
        en: "DROP TABLE destroys the table schema itself.",
      },
      c: {
        ne: "`ALTER TABLE` स्तम्भ थप्न वा परिमार्जन गर्न मात्र हो।",
        en: "ALTER modifies table columns/constraints.",
      },
    },
    explanation: {
      ne: "`TRUNCATE TABLE` ले डेटा पङ्क्ति मात्र खाली गर्छ तर तालिकाको स्तम्भ परिभाषा सुरक्षित रहन्छ।",
      en: "`TRUNCATE TABLE` deallocates all data pages rapidly while preserving table structure.",
    },
  },
  {
    nodeCode: "c12-comp-c-oop",
    title: "NEB 12 Deep Comp 02: OOP Encapsulation vs Polymorphism",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "computer", "oop"],
    ne: "वस्तुमुखी प्रोग्रामिङ (OOP) मा एउटै नामको फंक्सन वा अपरेटरले परिस्थितिअनुसार **भिन्न कार्य गर्ने क्षमता** लाई के भनिन्छ ?",
    en: "In Object-Oriented Programming, allowing one function or method name to exhibit **different behaviours** depending on input/object type is:",
    options: [
      { id: "a", ne: "इनक्याप्सुलेसन (Encapsulation)", en: "Encapsulation" },
      { id: "b", ne: "इनहेरिटेन्स (Inheritance)", en: "Inheritance" },
      { id: "c", ne: "पोलिमर्फिज्म (Polymorphism)", en: "Polymorphism" },
      { id: "d", ne: "डेटाबेस इन्डेक्सिङ", en: "Database Indexing" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "Encapsulation भनेको डेटा र कोडलाई एउटै क्लासमा बाँध्ने र डेटा लुकाउने तरिका हो।",
        en: "Encapsulation bundles data and hides implementation details.",
      },
      b: {
        ne: "Inheritance मा बाल क्लासले अभिभावक क्लासका गुण सार्छ।",
        en: "Inheritance derives child classes from parent classes.",
      },
    },
    explanation: {
      ne: "Method overloading र overriding मार्फत 'एउटै इन्टरफेस, अनेक रूप' दिने सिद्धान्त नै **Polymorphism** हो।",
      en: "**Polymorphism** ('many forms') includes compile-time overloading and runtime overriding.",
    },
  },
  {
    nodeCode: "c12-acc-company",
    title: "NEB 12 Deep Acc 01: Share Forfeiture Reissue Discount Limit",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "accountancy", "shares"],
    ne: "कम्पनीले जफत (Forfeit) गरेको शेयर पुनः जारी (Reissue) गर्दा दिन सकिने **अधिकतम छुट (Maximum discount)** कतिभन्दा बढी हुनु हुँदैन ?",
    en: "When forfeited shares are reissued, the **maximum discount** allowed cannot exceed:",
    options: [
      { id: "a", ne: "शेयरको अङ्कित मूल्य (Face value) जति", en: "The full face value" },
      { id: "b", ne: "भुक्तानी हुन बाँकी रकम (Calls in arrear)", en: "The unpaid calls in arrear" },
      { id: "c", ne: "अङ्कित मूल्यको $10\\%$", en: "$10\\%$ of face value" },
      {
        id: "d",
        ne: "ती जफत शेयरमा पहिले नै प्राप्त भइसकेको रकम (Amount already paid / forfeited)",
        en: "The amount already received and credited to Share Forfeiture A/c",
      },
    ],
    correct: "d",
    whyWrong: {
      b: {
        ne: "नतिरेको रकमभन्दा होइन, पहिले असुल भइसकेको रकम बराबर मात्र छुट दिन मिल्छ।",
        en: "Limit is the paid-in forfeited amount, not the unpaid balance.",
      },
      c: {
        ne: "१०% सीमा यहाँ लागू हुँदैन; प्राप्त रकम बराबर छुट दिन पाइन्छ।",
        en: "Reissue discount can go up to whatever was previously received.",
      },
    },
    explanation: {
      ne: "पहिले प्राप्त रकम Share Forfeiture A/c मा जम्मा हुने भएकाले सो खाताको मौज्दातभन्दा बढी छुट दिन पाइँदैन; बचेको रकम Capital Reserve मा सारिन्छ।",
      en: "Discount on reissue is capped at the credit available in the **Share Forfeiture Account**.",
    },
  },
  {
    nodeCode: "c12-acc-cost",
    title: "NEB 12 Deep Acc 02: EOQ Formula Square Root Relation",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "accountancy", "costing"],
    ne: "सामग्री नियन्त्रणमा यदि वार्षिक माग $A = 4,000\\text{ units}$, प्रति अर्डर लागत $O = \\text{रु. } 50$ र प्रति एकाइ भण्डारण खर्च $C = \\text{रु. } 10$ भए **EOQ** कति एकाइ हुन्छ ?",
    en: "Compute **Economic Order Quantity (EOQ)** given Annual demand $A = 4,000\\text{ units}$, Ordering cost $O = \\text{Rs. } 50$, Carrying cost $C = \\text{Rs. } 10/\\text{unit}$.",
    options: [
      { id: "a", ne: "$200\\text{ units}$", en: "$200\\text{ units}$" },
      { id: "b", ne: "$400\\text{ units}$", en: "$400\\text{ units}$" },
      { id: "c", ne: "$100\\text{ units}$", en: "$100\\text{ units}$" },
      { id: "d", ne: "$40,000\\text{ units}$", en: "$40,000\\text{ units}$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$\\sqrt{2 \\times 4000 \\times 50 / 10} = \\sqrt{40000} = 200$ हुन्छ।",
        en: "sqrt(40,000) is 200, not 400.",
      },
      d: {
        ne: "४०,००० को वर्गमूल (Square root) निकाल्न बिर्सनुभयो!",
        en: "Remember to take the square root of 2AO/C.",
      },
    },
    explanation: {
      ne: "$\\text{EOQ} = \\sqrt{\\frac{2AO}{C}} = \\sqrt{\\frac{2 \\times 4,000 \\times 50}{10}} = \\sqrt{40,000} = 200\\text{ units}$।",
      en: "$\\text{EOQ} = \\sqrt{\\frac{2(4000)(50)}{10}} = \\sqrt{40,000} = 200\\text{ units}$.",
    },
  },
  {
    nodeCode: "c12-eco-market",
    title: "NEB 12 Deep Eco 01: Perfect Competition Price Taker AR = MR",
    difficulty: 1,
    marks: 1,
    tags: ["neb12", "economics", "market"],
    ne: "**पूर्ण प्रतिस्पर्धा बजार (Perfect Competition)** मा एउटा फर्मको औसत आय ($AR$) र सीमान्त आय ($MR$) वक्ररेखा कस्तो हुन्छ ?",
    en: "Under **Perfect Competition**, a price-taking firm faces an $AR$ and $MR$ curve that is:",
    options: [
      { id: "a", ne: "तलतिर ढल्केको (Downward sloping)", en: "Downward sloping" },
      { id: "b", ne: "तेर्सो सिधा रेखा ($P = AR = MR$)", en: "Horizontal straight line ($P = AR = MR$)" },
      { id: "c", ne: "ठाडो सिधा रेखा", en: "Vertical straight line" },
      { id: "d", ne: "U-आकारको", en: "U-shaped" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "तलतिर ढल्केको $AR$ र $MR$ एकाधिकार (Monopoly) वा अपूर्ण प्रतिस्पर्धामा हुन्छ।",
        en: "Downward sloping AR/MR applies to monopoly/monopolistic competition.",
      },
      d: {
        ne: "लागत वक्रहरू (SAC, AVC) U-आकारका हुन्छन्, आय वक्र होइन।",
        en: "Short-run average cost curves are U-shaped.",
      },
    },
    explanation: {
      ne: "बजार मूल्य स्थिर रहने हुँदा प्रत्येक अतिरिक्त एकाइ उही मूल्य $P$ मा बिक्छ, अतः $P = AR = MR$ तेर्सो (पूर्ण लोचदार) हुन्छ।",
      en: "Every unit sells at the constant market price $P$, making $P = AR = MR$ a horizontal line.",
    },
  },
  {
    nodeCode: "c12-eco-macro",
    title: "NEB 12 Deep Eco 02: Investment Multiplier Formula From MPC",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "economics", "macro"],
    ne: "यदि सीमान्त उपभोग प्रवृत्ति (**MPC**) $= 0.8$ छ भने केन्सको **लगानी गुणक (Investment Multiplier $k$)** कति हुन्छ ?",
    en: "If the Marginal Propensity to Consume (**MPC**) is $0.8$, what is the Keynesian **Investment Multiplier ($k$)**?",
    options: [
      { id: "a", ne: "$1.25$", en: "$1.25$" },
      { id: "b", ne: "$4$", en: "$4$" },
      { id: "c", ne: "$5$", en: "$5$" },
      { id: "d", ne: "$8$", en: "$8$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$1 / 0.8 = 1.25$ होइन; सूत्र $1 / (1 - \\text{MPC})$ हो।",
        en: "Denominator is MPS = 1 - MPC = 0.2, not MPC.",
      },
      b: { ne: "$k = 1 / 0.2 = 5$ हुन्छ, $4$ होइन।", en: "1 / 0.2 = 5." },
    },
    explanation: {
      ne: "$k = \\frac{1}{1 - \\text{MPC}} = \\frac{1}{1 - 0.8} = \\frac{1}{0.2} = 5$।",
      en: "$k = \\frac{1}{1 - 0.8} = \\frac{1}{0.2} = 5$.",
    },
  },
  {
    nodeCode: "c12-phy-mechanics",
    title: "NEB 12 Deep Phys 05: Terminal Velocity Dependence on Sphere Radius",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "physics", "viscosity"],
    ne: "स्टोक्सको नियम (Stokes' Law) अनुसार श्यान तरलमा खस्दै गरेको सानो गोलाकार कणको **अन्तिम वेग (Terminal velocity $v_t$)** यसको अर्धव्यास $r$ सँग कसरी समानुपातिक हुन्छ ?",
    en: "By Stokes' Law, the **terminal velocity ($v_t$)** of a small sphere falling through a viscous fluid scales with radius $r$ as:",
    options: [
      { id: "a", ne: "$v_t \\propto r$", en: "$v_t \\propto r$" },
      { id: "b", ne: "$v_t \\propto 1/r$", en: "$v_t \\propto 1/r$" },
      { id: "c", ne: "$v_t \\propto 1/r^2$", en: "$v_t \\propto 1/r^2$" },
      { id: "d", ne: "$v_t \\propto r^2$", en: "$v_t \\propto r^2$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "श्यान बल $\\propto r$ भए पनि वजन $\\propto r^3$ हुने हुँदा अन्तिम वेग $\\propto r^2$ आउँछ।",
        en: "Weight scales as r³ while drag scales as r·v, yielding v_t ∝ r².",
      },
      b: { ne: "ठूला थोपाहरू साना थोपाभन्दा छिटो खस्छन्।", en: "Larger drops fall faster." },
    },
    explanation: {
      ne: "$v_t = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta} \\implies v_t \\propto r^2$।",
      en: "Stokes' terminal velocity equation gives $v_t \\propto r^2$.",
    },
  },
  {
    nodeCode: "c12-che-physical",
    title: "NEB 12 Deep Chem 05: Normality vs Molarity of 1 M H3PO4",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "chemistry", "volumetric"],
    ne: "त्रि-क्षारकीय अम्ल फस्फोरिक एसिड ($1\\text{ M } \\text{H}_3\\text{PO}_4$) को पूर्ण उदासीनीकरणमा **नर्म्यालिटी (Normality)** कति हुन्छ ?",
    en: "What is the **Normality** of a $1\\text{ M}$ $\\text{H}_3\\text{PO}_4$ solution in a reaction neutralizing all three acidic protons?",
    options: [
      { id: "a", ne: "$3\\text{ N}$", en: "$3\\text{ N}$" },
      { id: "b", ne: "$1\\text{ N}$", en: "$1\\text{ N}$" },
      { id: "c", ne: "$1/3\\text{ N}$", en: "$1/3\\text{ N}$" },
      { id: "d", ne: "$2\\text{ N}$", en: "$2\\text{ N}$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$1\\text{ N}$ त एक-क्षारकीय ($\text{HCl}$) मा मात्र बराबर हुन्छ।",
        en: "Normality equals Molarity only when n-factor = 1.",
      },
      c: {
        ne: "गुणन गर्नुपर्छ: $N = M \\times \\text{n-factor} = 1 \\times 3 = 3\\text{ N}$।",
        en: "Multiply Molarity by basicity (3).",
      },
    },
    explanation: {
      ne: "तीनवटा प्रतिस्थापनीय $\\text{H}^+$ हुने भएकाले $n\\text{-factor} = 3 \\implies N = 1 \\times 3 = 3\\text{ N}$।",
      en: "Normality $= \\text{Molarity} \\times \\text{basicity} = 1 \\times 3 = 3\\text{ N}$.",
    },
  },
  {
    nodeCode: "c12-mat-calculus",
    title: "NEB 12 Deep Math 04: Standard Substitution Integral dx/(1 + x^2)",
    difficulty: 5,
    marks: 1,
    tags: ["neb12", "maths", "integration"],
    ne: "निश्चित समाकलन $\\int_{0}^{1} \\frac{1}{1 + x^2}\\,dx$ को ठ्याक्कै मान कति हुन्छ ?",
    en: "Compute the exact value of $\\int_{0}^{1} \\frac{dx}{1 + x^2}$.",
    options: [
      { id: "a", ne: "$\\frac{\\pi}{2}$", en: "$\\frac{\\pi}{2}$" },
      { id: "b", ne: "$\\frac{\\pi}{4}$", en: "$\\frac{\\pi}{4}$" },
      { id: "c", ne: "$\\ln 2$", en: "$\\ln 2$" },
      { id: "d", ne: "$1$", en: "$1$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\tan^{-1}(1) = \\pi/4$ हुन्छ, $\\pi/2$ त $\\tan^{-1}(\\infty)$ को मान हो।",
        en: "arctan(1) = π/4 (45°), whereas arctan(∞) = π/2.",
      },
      c: { ne: "$\\ln(1+x^2)$ हुन अंशमा $2x$ चाहिन्थ्यो।", en: "Numerator has 1, not 2x." },
    },
    explanation: {
      ne: "$[\\tan^{-1} x]_0^1 = \\tan^{-1}(1) - \\tan^{-1}(0) = \\frac{\\pi}{4} - 0 = \\frac{\\pi}{4}$।",
      en: "$[\\tan^{-1}(x)]_0^1 = \\frac{\\pi}{4}$.",
    },
  },
  {
    nodeCode: "c12-phy-em-ac",
    title: "NEB 12 Deep Phys 06: Transformer Turns Ratio Voltage Step-Up",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "physics", "ac"],
    ne: "एक आदर्श ट्रान्सफर्मरको प्राइमरीमा $200$ फेरा (Turns) र सेकेन्डरीमा $1,000$ फेरा छन्। प्राइमरीमा $220\\text{ V}$ AC दिँदा सेकेन्डरी भोल्टेज कति आउँछ ?",
    en: "An ideal transformer has $200$ primary turns and $1,000$ secondary turns. If $220\\text{ V}$ AC is applied to the primary, what is the secondary voltage?",
    options: [
      { id: "a", ne: "$44\\text{ V}$", en: "$44\\text{ V}$" },
      { id: "b", ne: "$220\\text{ V}$", en: "$220\\text{ V}$" },
      { id: "c", ne: "$1,100\\text{ V}$", en: "$1,100\\text{ V}$" },
      { id: "d", ne: "$4,400\\text{ V}$", en: "$4,400\\text{ V}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सेकेन्डरी फेरा बढी भएकाले यो Step-up ट्रान्सफर्मर हो, भोल्टेज घट्दैन।",
        en: "Ns > Np makes it a step-up transformer, so Vs > Vp.",
      },
      b: { ne: "फेरा अनुपात $1000/200 = 5$ ले भोल्टेज गुणन हुन्छ।", en: "Multiply by turns ratio 1000 / 200 = 5." },
    },
    explanation: {
      ne: "$\\frac{V_s}{V_p} = \\frac{N_s}{N_p} \\implies V_s = 220 \\times \\frac{1000}{200} = 220 \\times 5 = 1,100\\text{ V}$।",
      en: "$V_s = V_p \\frac{N_s}{N_p} = 220 \\times 5 = 1,100\\text{ V}$.",
    },
  },
  {
    nodeCode: "c12-che-organic",
    title: "NEB 12 Deep Chem 05: Lucas Reagent Distinction of Alcohols",
    difficulty: 5,
    marks: 1,
    tags: ["neb12", "chemistry", "organic"],
    ne: "**लुकास अभिकर्मक (Lucas Reagent: निर्जल $\\text{ZnCl}_2 + \\text{सान्द्र HCl}$)** सँग कोठाको तापक्रममै तुरुन्तै धमिलोपन (Immediate turbidity) कुन अल्कोहलले दिन्छ ?",
    en: "Which alcohol gives **immediate turbidity** at room temperature when treated with **Lucas reagent** ($\\text{conc. HCl} + \\text{anhyd. ZnCl}_2$)?",
    options: [
      { id: "a", ne: "प्राइमरी अल्कोहल ($1^\\circ$ — मिथानोल)", en: "Primary ($1^\\circ$) alcohol" },
      { id: "b", ne: "सेकेन्डरी अल्कोहल ($2^\\circ$ — प्रोपान-२-अल)", en: "Secondary ($2^\\circ$) alcohol" },
      { id: "c", ne: "फिनोल", en: "Phenol" },
      {
        id: "d",
        ne: "टर्सियरी अल्कोहल ($3^\\circ$ — २-मिथाइलप्रोपान-२-अल)",
        en: "Tertiary ($3^\\circ$) alcohol",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$1^\\circ$ अल्कोहलले तताए बिना कोठाको तापक्रममा धमिलोपन दिँदैन।",
        en: "1° alcohols do not react appreciably at room temperature.",
      },
      b: {
        ne: "$2^\\circ$ अल्कोहलमा धमिलोपन आउन करिब ५ मिनेट समय लाग्छ।",
        en: "2° alcohols produce turbidity after ~5 minutes.",
      },
    },
    explanation: {
      ne: "सबैभन्दा स्थिर $3^\\circ$ कार्बोक्याटायन छिटो बन्ने हुनाले **टर्सियरी ($3^\\circ$) अल्कोहल** ले तुरुन्तै अघुलनशील अल्काइल क्लोराइडको धमिलो तह बनाउँछ।",
      en: "$3^\\circ$ alcohols form the most stable $3^\\circ$ carbocation, giving **immediate turbidity**.",
    },
  },
];

/** Publishes all 48 NEB Class 11 & 12 deep questions idempotently. */
export async function seedWave29NebDeepBank(
  content: ContentService,
  people: StaffPool,
  class11Nodes: Map<string, string>,
  class12Nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedQuestionBank(content, people, class11Nodes, WAVE29_NEB11_DEEP_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(content, people, class12Nodes, WAVE29_NEB12_DEEP_QUESTIONS, stats, existingTitles);
}

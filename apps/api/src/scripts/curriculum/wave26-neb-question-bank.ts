import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

/**
 * Wave 26 — NEB Class 11 Difficulty-Graded Question Bank (24 MCQs: 8 Easy, 8 Medium, 8 Hard).
 */
export const WAVE26_NEB11_QUESTIONS: BankQuestionSpec[] = [
  {
    nodeCode: "c11-phy-units-vectors",
    title: "NEB 11 Bank Phys 01: Scalar Product of Orthogonal Vectors",
    difficulty: 1,
    marks: 1,
    tags: ["neb11", "physics", "vectors"],
    ne: "दुई परस्पर लम्ब (Orthogonal) इकाई भेक्टरहरू $\\hat{i}$ र $\\hat{j}$ को अदिश गुणनफल $\\hat{i} \\cdot \\hat{j}$ कति हुन्छ ?",
    en: "What is the dot product $\\hat{i} \\cdot \\hat{j}$ of two orthogonal unit vectors?",
    options: [
      { id: "a", ne: "$1$", en: "$1$" },
      { id: "b", ne: "$0$", en: "$0$" },
      { id: "c", ne: "$-1$", en: "$-1$" },
      { id: "d", ne: "$\\hat{k}$", en: "$\\hat{k}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\hat{i}\\cdot\\hat{i} = 1$ हुन्छ, तर $\\cos 90^\\circ = 0$ हो।",
        en: "i·i = 1, whereas cos 90° = 0.",
      },
      d: {
        ne: "$\\hat{k}$ क्रस गुणनफल $\\hat{i} \\times \\hat{j}$ को मान हो।",
        en: "k̂ is the cross product i × j.",
      },
    },
    explanation: {
      ne: "$\\hat{i}\\cdot\\hat{j} = (1)(1)\\cos 90^\\circ = 0$।",
      en: "Since the angle between $\\hat{i}$ and $\\hat{j}$ is $90^\\circ$, $\\hat{i}\\cdot\\hat{j} = 0$.",
    },
  },
  {
    nodeCode: "c11-phy-kinematics",
    title: "NEB 11 Bank Phys 02: Velocity at Top of Vertical Throw",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "physics", "kinematics"],
    ne: "सिधा माथि फालिएको बल अधिकतम उचाइमा पुग्दा यसको तात्क्षणिक वेग र प्रवेग क्रमशः कति हुन्छन् ?",
    en: "At the highest point of a vertically thrown ball's path, its instantaneous velocity and acceleration are:",
    options: [
      { id: "a", ne: "$v = 0$, $a = g$ तलतिर", en: "$v = 0$, $a = g$ downward" },
      { id: "b", ne: "$v = 0$, $a = 0$", en: "$v = 0$, $a = 0$" },
      { id: "c", ne: "$v = u$, $a = 0$", en: "$v = u$, $a = 0$" },
      { id: "d", ne: "$v = g$, $a = 0$", en: "$v = g$, $a = 0$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "शीर्ष बिन्दुमा वेग क्षणभर शून्य भए पनि गुरुत्वप्रवेग $g$ सधैँ तलतिर लागिरहन्छ।",
        en: "Gravity g continues acting downward even at the instant v = 0.",
      },
      c: { ne: "वेग घटेर शून्यमा पुग्छ।", en: "Vertical velocity drops to 0 at the peak." },
    },
    explanation: {
      ne: "अधिकतम उचाइमा $v = 0$ हुन्छ, तर पृथ्वीको गुरुत्वाकर्षणका कारण प्रवेग $a = g$ तलतिर स्थिर रहन्छ।",
      en: "Velocity momentarily becomes $0$, while acceleration remains $g$ downward.",
    },
  },
  {
    nodeCode: "c11-phy-dynamics",
    title: "NEB 11 Bank Phys 03: Impulse-Momentum Theorem",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "physics", "dynamics"],
    ne: "कुनै वस्तुमा $20\\text{ N}$ बल $0.5\\text{ s}$ सम्म लगाइँदा संवेगमा हुने परिवर्तन (Impulse) कति हुन्छ ?",
    en: "A $20\\text{ N}$ force acts on a body for $0.5\\text{ s}$. What is the change in linear momentum?",
    options: [
      { id: "a", ne: "$40\\text{ N}\\cdot\\text{s}$", en: "$40\\text{ N}\\cdot\\text{s}$" },
      { id: "b", ne: "$20\\text{ N}\\cdot\\text{s}$", en: "$20\\text{ N}\\cdot\\text{s}$" },
      { id: "c", ne: "$10\\text{ N}\\cdot\\text{s}$", en: "$10\\text{ N}\\cdot\\text{s}$" },
      { id: "d", ne: "$5\\text{ N}\\cdot\\text{s}$", en: "$5\\text{ N}\\cdot\\text{s}$" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "बललाई समयले भाग होइन, गुणा गर्नुहोस्।", en: "Impulse = F × t, do not divide." },
      b: { ne: "$20 \\times 0.5 = 10$ हुन्छ।", en: "20 × 0.5 = 10 N·s." },
    },
    explanation: {
      ne: "$\\Delta p = F \\Delta t = 20 \\times 0.5 = 10\\text{ N}\\cdot\\text{s}$।",
      en: "Impulse $= F \\Delta t = 20 \\times 0.5 = 10\\text{ N}\\cdot\\text{s}$.",
    },
  },
  {
    nodeCode: "c11-phy-work-energy",
    title: "NEB 11 Bank Phys 04: Momentum-Kinetic Energy Scaling",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "physics", "work-energy"],
    ne: "यदि एक पिण्डको गतिज ऊर्जा (Kinetic energy) **४ गुणा** बढाइयो भने यसको रेखीय संवेग (Momentum) कति गुणा बढ्छ ?",
    en: "If the kinetic energy of a body is increased **4 times**, its linear momentum increases by a factor of:",
    options: [
      { id: "a", ne: "$4$ गुणा", en: "$4$ times" },
      { id: "b", ne: "$16$ गुणा", en: "$16$ times" },
      { id: "c", ne: "$8$ गुणा", en: "$8$ times" },
      { id: "d", ne: "$2$ गुणा", en: "$2$ times" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$p = \\sqrt{2mK}$ भएकाले संवेग $\\sqrt{K}$ सँग समानुपातिक हुन्छ।",
        en: "Since p = √(2mK), momentum scales with √K.",
      },
      b: { ne: "ऊर्जा ४ गुणा हुँदा संवेग $\\sqrt{4} = 2$ गुणा मात्र बढ्छ।", en: "√4 = 2, not 16." },
    },
    explanation: {
      ne: "$p = \\sqrt{2mK} \\implies p' = \\sqrt{2m(4K)} = 2p$।",
      en: "Using $p = \\sqrt{2mK}$, $4K$ gives $2p$.",
    },
  },
  {
    nodeCode: "c11-phy-heat-optics",
    title: "NEB 11 Bank Phys 05: Critical Angle & Refractive Index",
    difficulty: 5,
    marks: 1,
    tags: ["neb11", "physics", "optics"],
    ne: "कुनै माध्यमको अपवर्तनाङ्क (Refractive index) $\\mu = \\sqrt{2}$ भए हावामा यसको क्रान्तिकारी कोण (Critical angle) कति हुन्छ ?",
    en: "If a transparent medium has refractive index $\\mu = \\sqrt{2}$, find its critical angle with respect to air.",
    options: [
      { id: "a", ne: "$45^\\circ$", en: "$45^\\circ$" },
      { id: "b", ne: "$30^\\circ$", en: "$30^\\circ$" },
      { id: "c", ne: "$60^\\circ$", en: "$60^\\circ$" },
      { id: "d", ne: "$90^\\circ$", en: "$90^\\circ$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$30^\\circ$ क्रान्तिकारी कोण $\\mu = 2$ (जस्तै हीरा नजिक) मा हुन्छ।",
        en: "30° corresponds to μ = 2.",
      },
      c: { ne: "$\\sin C = 1/\\sqrt{2}$ को मान $45^\\circ$ हो।", en: "arcsin(1/√2) = 45°." },
    },
    explanation: {
      ne: "$\\sin C = \\frac{1}{\\mu} = \\frac{1}{\\sqrt{2}} \\implies C = 45^\\circ$।",
      en: "$\\sin C = 1/\\sqrt{2} \\implies C = 45^\\circ$.",
    },
  },
  {
    nodeCode: "c11-che-stoichiometry",
    title: "NEB 11 Bank Chem 01: STP Volume of 1 Mole Gas",
    difficulty: 1,
    marks: 1,
    tags: ["neb11", "chemistry", "stoichiometry"],
    ne: "STP ($273.15\\text{ K}, 1\\text{ atm}$) मा १ मोल आदर्श ग्यासले ओगट्ने आयतन कति हुन्छ ?",
    en: "What volume does $1\\text{ mole}$ of an ideal gas occupy at STP ($273.15\\text{ K}, 1\\text{ atm}$)?",
    options: [
      { id: "a", ne: "$11.2\\text{ L}$", en: "$11.2\\text{ L}$" },
      { id: "b", ne: "$22.4\\text{ L}$", en: "$22.4\\text{ L}$" },
      { id: "c", ne: "$44.8\\text{ L}$", en: "$44.8\\text{ L}$" },
      { id: "d", ne: "$24.0\\text{ L}$", en: "$24.0\\text{ L}$" },
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "$11.2\\text{ L}$ आधा मोलको आयतन हो।", en: "11.2 L is for 0.5 mol." },
      c: { ne: "$44.8\\text{ L}$ दुई मोलको आयतन हो।", en: "44.8 L is for 2 mol." },
    },
    explanation: {
      ne: "आभोगाद्रो नियमअनुसार STP मा १ मोल ग्यासको आयतन **$22.4\\text{ L}$** हुन्छ।",
      en: "Molar volume of an ideal gas at $0^\\circ\\text{C}, 1\\text{ atm}$ is **$22.4\\text{ L}$**.",
    },
  },
  {
    nodeCode: "c11-che-atomic-bonding",
    title: "NEB 11 Bank Chem 02: Pauli Exclusion Quantum Numbers",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "chemistry", "atomic-structure"],
    ne: "$n = 3$ र $l = 2$ भएका इलेक्ट्रोनहरू कुन सब-सेल (Subshell) मा पर्छन् र यसमा अधिकतम कति इलेक्ट्रोन अटाउँछन् ?",
    en: "Electrons with $n = 3$ and $l = 2$ belong to which subshell, and what is its maximum electron capacity?",
    options: [
      { id: "a", ne: "$3p$, $6$ इलेक्ट्रोन", en: "$3p$, $6$ electrons" },
      { id: "b", ne: "$3s$, $2$ इलेक्ट्रोन", en: "$3s$, $2$ electrons" },
      { id: "c", ne: "$3d$, $10$ इलेक्ट्रोन", en: "$3d$, $10$ electrons" },
      { id: "d", ne: "$4d$, $10$ इलेक्ट्रोन", en: "$4d$, $10$ electrons" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$p$ सब-सेलका लागि $l = 1$ हुन्छ, $l = 2$ होइन।",
        en: "p subshell corresponds to l = 1, whereas l = 2 is d.",
      },
      d: { ne: "मुख्य क्वान्टम सङ्ख्या $n = 3$ दिएकाले कक्ष $3d$ हुन्छ।", en: "n = 3 gives 3d, not 4d." },
    },
    explanation: {
      ne: "$l = 2$ ले $d$-सबसेल जनाउँछ ($2(2l+1) = 10$ इलेक्ट्रोन), त्यसैले यो **$3d$** हो।",
      en: "$l = 2$ denotes $d$ ($5$ orbitals $\\times 2 = 10$ electrons), so **$3d$**.",
    },
  },
  {
    nodeCode: "c11-che-periodic-redox",
    title: "NEB 11 Bank Chem 03: Oxidation Number of Cr in Dichromate",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "chemistry", "redox"],
    ne: "पोटासियम डाइक्रोमेट ($\\text{K}_2\\text{Cr}_2\\text{O}_7$) मा क्रोमियम ($\\text{Cr}$) को अक्सिडेसन सङ्ख्या कति हुन्छ ?",
    en: "What is the oxidation number of chromium ($\\text{Cr}$) in $\\text{K}_2\\text{Cr}_2\\text{O}_7$?",
    options: [
      { id: "a", ne: "$+3$", en: "$+3$" },
      { id: "b", ne: "$+7$", en: "$+7$" },
      { id: "c", ne: "$+4$", en: "$+4$" },
      { id: "d", ne: "$+6$", en: "$+6$" },
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "$+3$ घटाइएको अवस्था ($\\text{Cr}^{3+}$) हो।", en: "+3 is the reduced Cr³⁺ state." },
      b: { ne: "$+7$ $\\text{KMnO}_4$ मा $\\text{Mn}$ को अक्सिडेसन सङ्ख्या हो।", en: "+7 is Mn in KMnO4." },
    },
    explanation: {
      ne: "$2(+1) + 2x + 7(-2) = 0 \\implies 2x = 12 \\implies x = +6$।",
      en: "$2(+1) + 2x - 14 = 0 \\implies x = +6$.",
    },
  },
  {
    nodeCode: "c11-che-organic",
    title: "NEB 11 Bank Chem 04: Markovnikov Addition Product",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "chemistry", "organic"],
    ne: "प्रोपिन ($\\text{CH}_3\\text{-CH=CH}_2$) सँग $\\text{HBr}$ को योग हुँदा (पेरअक्साइड बिना) मार्कोभनिकोभ नियमअनुसार मुख्य उत्पादन के बन्छ ?",
    en: "Addition of $\\text{HBr}$ to propene ($\\text{CH}_3\\text{-CH=CH}_2$) without peroxides yields mainly:",
    options: [
      { id: "a", ne: "2-ब्रोमोप्रोपेन", en: "2-Bromopropane" },
      { id: "b", ne: "1-ब्रोमोप्रोपेन", en: "1-Bromopropane" },
      { id: "c", ne: "1,2-डाइब्रोमोप्रोपेन", en: "1,2-Dibromopropane" },
      { id: "d", ne: "प्रोपाइन", en: "Propyne" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "1-ब्रोमोप्रोपेन पेरअक्साइडको उपस्थितिमा (Anti-Markovnikov) मात्र मुख्य बन्छ।",
        en: "1-Bromopropane is major only with peroxides (Kharasch effect).",
      },
      c: {
        ne: "$\\text{HBr}$ को योगले एक मात्र $\\text{Br}$ जोडिन्छ।",
        en: "HBr adds one H and one Br across the double bond.",
      },
    },
    explanation: {
      ne: "अधिक स्थिर $2^\\circ$ कार्बोक्याटायन बन्ने हुँदा $\\text{Br}^-$ मध्य कार्बन (C-2) मा जोडिन्छ: **2-ब्रोमोप्रोपेन**।",
      en: "Via the more stable $2^\\circ$ carbocation, $\\text{Br}^-$ attaches to C-2 giving **2-bromopropane**.",
    },
  },
  {
    nodeCode: "c11-mat-algebra",
    title: "NEB 11 Bank Math 01: Modulus of Complex Number",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "maths", "complex-numbers"],
    ne: "सम्मिश्र सङ्ख्या $z = 3 - 4i$ को मोडुलस $|z|$ कति हुन्छ ?",
    en: "What is the modulus $|z|$ of the complex number $z = 3 - 4i$?",
    options: [
      { id: "a", ne: "$7$", en: "$7$" },
      { id: "b", ne: "$5$", en: "$5$" },
      { id: "c", ne: "$1$", en: "$1$" },
      { id: "d", ne: "$25$", en: "$25$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$|3 - 4i| = \\sqrt{3^2 + (-4)^2} = 5$, $3+4$ होइन।",
        en: "Modulus uses √(a² + b²), not |a| + |b|.",
      },
      d: { ne: "$25$ त $|z|^2$ हो, वर्गमूल निकाल्नुहोस्।", en: "25 is |z|²; take the square root." },
    },
    explanation: {
      ne: "$|z| = \\sqrt{3^2 + (-4)^2} = \\sqrt{9 + 16} = 5$।",
      en: "$|z| = \\sqrt{3^2 + (-4)^2} = 5$.",
    },
  },
  {
    nodeCode: "c11-mat-trig-geo",
    title: "NEB 11 Bank Math 02: Perpendicular Straight Lines Condition",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "maths", "coordinate-geometry"],
    ne: "रेखा $2x + 3y - 5 = 0$ सँग लम्ब हुने सरल रेखाको ढलान (Slope) कति हुन्छ ?",
    en: "What is the slope of any straight line perpendicular to $2x + 3y - 5 = 0$?",
    options: [
      { id: "a", ne: "$-\\frac{2}{3}$", en: "$-\\frac{2}{3}$" },
      { id: "b", ne: "$\\frac{2}{3}$", en: "$\\frac{2}{3}$" },
      { id: "c", ne: "$\\frac{3}{2}$", en: "$\\frac{3}{2}$" },
      { id: "d", ne: "$-\\frac{3}{2}$", en: "$-\\frac{3}{2}$" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "$-2/3$ दिइएको रेखाकै ढलान हो (समानान्तर रेखाको)।", en: "-2/3 is the slope of a parallel line." },
      d: { ne: "$m_1 m_2 = -1$ हुन चिह्न पनि उल्टो हुनुपर्छ।", en: "(-2/3)(-3/2) = +1, not -1." },
    },
    explanation: {
      ne: "दिइएको रेखाको ढलान $m_1 = -2/3$, त्यसैले लम्ब रेखाको $m_2 = -1/m_1 = \\frac{3}{2}$।",
      en: "Given $m_1 = -2/3$, perpendicular slope $m_2 = -1/m_1 = \\frac{3}{2}$.",
    },
  },
  {
    nodeCode: "c11-mat-calculus",
    title: "NEB 11 Bank Math 03: Derivative of ln(sin x)",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "maths", "calculus"],
    ne: "यदि $y = \\ln(\\sin x)$ भए $\\frac{dy}{dx}$ कति हुन्छ ?",
    en: "If $y = \\ln(\\sin x)$, find $\\frac{dy}{dx}$.",
    options: [
      { id: "a", ne: "$\\tan x$", en: "$\\tan x$" },
      { id: "b", ne: "$\\sec x$", en: "$\\sec x$" },
      { id: "c", ne: "$\\frac{1}{\\sin x}$", en: "$\\frac{1}{\\sin x}$" },
      { id: "d", ne: "$\\cot x$", en: "$\\cot x$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$\\frac{\\cos x}{\\sin x} = \\cot x$ हुन्छ, $\\tan x$ होइन।",
        en: "cos x / sin x = cot x, not tan x.",
      },
      c: {
        ne: "Chain rule अनुसार $\\sin x$ को अवकलज $\\cos x$ ले गुणा गर्नुपर्छ।",
        en: "Multiply by d/dx(sin x) = cos x.",
      },
    },
    explanation: {
      ne: "$\\frac{dy}{dx} = \\frac{1}{\\sin x} \\cdot \\cos x = \\cot x$।",
      en: "$\\frac{d}{dx}\\ln(\\sin x) = \\frac{\\cos x}{\\sin x} = \\cot x$.",
    },
  },
  {
    nodeCode: "c11-mat-vectors-stats",
    title: "NEB 11 Bank Math 04: Standard Deviation Shift Invariance",
    difficulty: 5,
    marks: 1,
    tags: ["neb11", "maths", "statistics"],
    ne: "यदि तथ्याङ्क सेटको मानक विचलन (Standard deviation) $\\sigma = 6$ छ र प्रत्येक मानमा $10$ जोडिएमा नयाँ मानक विचलन कति हुन्छ ?",
    en: "A dataset has standard deviation $\\sigma = 6$. If $10$ is added to every observation, the new standard deviation is:",
    options: [
      { id: "a", ne: "$6$", en: "$6$" },
      { id: "b", ne: "$16$", en: "$16$" },
      { id: "c", ne: "$60$", en: "$60$" },
      { id: "d", ne: "$\\sqrt{16}$", en: "$\\sqrt{16}$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "स्थिराङ्क जोड्दा मध्यक $10$ ले बढ्छ तर फैलावट (Dispersion) बदलिँदैन।",
        en: "Adding a constant shifts the mean, leaving spread unchanged.",
      },
      c: {
        ne: "गुणा गर्दा मात्र $\\sigma$ सोही अनुपातमा बदलिन्छ।",
        en: "Scaling multiplies σ, shifting does not.",
      },
    },
    explanation: {
      ne: "मानक विचलन मूलबिन्दुको परिवर्तन (Change of origin) बाट स्वतन्त्र हुने भएकाले **$6$** नै रहन्छ।",
      en: "Standard deviation is invariant under change of origin, so it stays **$6$**.",
    },
  },
  {
    nodeCode: "c11-bio-botany",
    title: "NEB 11 Bank Bio 01: Crossing Over Stage in Meiosis",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "biology", "cell-division"],
    ne: "मियोसिस-I को प्रोफेज-I को कुन उप-चरणमा **क्रसिङ ओभर (Crossing over)** हुन्छ ?",
    en: "During which substage of Prophase I of meiosis does **crossing over** take place?",
    options: [
      { id: "a", ne: "लेप्टोटिन (Leptotene)", en: "Leptotene" },
      { id: "b", ne: "प्याकिटिन (Pachytene)", en: "Pachytene" },
      { id: "c", ne: "जाइगोटिन (Zygotene)", en: "Zygotene" },
      { id: "d", ne: "डायकाइनेसिस", en: "Diakinesis" },
    ],
    correct: "b",
    whyWrong: {
      c: {
        ne: "जाइगोटिनमा समजात क्रोमोजोम जोडी (Synapsis) मात्र बन्छन्।",
        en: "Zygotene is synapsis (pairing); crossing over happens next in pachytene.",
      },
      d: {
        ne: "डायकाइनेसिसमा कायाज्माटाको टर्मिनलाइजेसन हुन्छ।",
        en: "Diakinesis is terminalisation of chiasmata.",
      },
    },
    explanation: {
      ne: "**प्याकिटिन** मा नन-सिस्टर क्रोमेटिडबिच जीन साटासाट (Crossing over) हुन्छ।",
      en: "Recombinase-mediated **crossing over** occurs during **pachytene**.",
    },
  },
  {
    nodeCode: "c11-bio-zoology",
    title: "NEB 11 Bank Bio 02: Malarial Parasite Infective Stage",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "biology", "protozoa"],
    ne: "पोथी एनोफिलिस लामखुट्टेले टोक्दा मानिसमा प्रवेश गर्ने **प्लाज्मोडियम** को सङ्क्रामक अवस्था (Infective stage) कुन हो ?",
    en: "Which stage of *Plasmodium* is infective to humans when transmitted by a female *Anopheles* mosquito?",
    options: [
      { id: "a", ne: "मेरोजोइट (Merozoite)", en: "Merozoite" },
      { id: "b", ne: "ट्रफोजोइट", en: "Trophozoite" },
      { id: "c", ne: "स्पोरोजोइट (Sporozoite)", en: "Sporozoite" },
      { id: "d", ne: "ग्यामेटोसाइट", en: "Gametocyte" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "मेरोजोइट कलेजो र रातो रक्तकोषभित्र बन्ने अवस्था हो।",
        en: "Merozoites are released inside human liver/RBCs.",
      },
      d: {
        ne: "ग्यामेटोसाइट लामखुट्टेका लागि सङ्क्रामक अवस्था हो।",
        en: "Gametocytes are infective to the mosquito, not humans.",
      },
    },
    explanation: {
      ne: "लामखुट्टेको लार ग्रन्थीमा रहेका **स्पोरोजोइट** टोकाइबाट मानव रगतमा प्रवेश गर्छन्।",
      en: "**Sporozoites** from mosquito salivary glands enter human blood and migrate to the liver.",
    },
  },
  {
    nodeCode: "c11-comp-system-logic",
    title: "NEB 11 Bank Comp 01: Two's Complement Representation",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "computer", "digital-logic"],
    ne: "८-बिट बाइनरीमा $00001010$ (दशमलव $10$) को **2's complement** कति हुन्छ ?",
    en: "What is the 8-bit **2's complement** of `00001010` ($10_{10}$)?",
    options: [
      { id: "a", ne: "`11110101`", en: "`11110101`" },
      { id: "b", ne: "`11110111`", en: "`11110111`" },
      { id: "c", ne: "`11110100`", en: "`11110100`" },
      { id: "d", ne: "`11110110`", en: "`11110110`" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`11110101` त 1's complement मात्र हो; यसमा `1` जोड्नुहोस्।",
        en: "11110101 is the 1's complement; add 1 to get 2's complement.",
      },
      c: { ne: "बिट उल्ट्याएर `1` जोड्दा `11110110` आउँछ।", en: "Flip bits (11110101) + 1 = 11110110." },
    },
    explanation: {
      ne: "1's complement $= 11110101$, त्यसमा $+1$ जोड्दा **11110110** ($-10$) प्राप्त हुन्छ।",
      en: "Invert all bits (`11110101`) and add `1` to get `11110110`.",
    },
  },
  {
    nodeCode: "c11-comp-c-web",
    title: "NEB 11 Bank Comp 02: C Loop Post-Test Behaviour",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "computer", "c-programming"],
    ne: "C प्रोग्रामिङमा यदि सर्त सुरुमै `false` छ भने पनि कम्तीमा **एक पटक** अनिवार्य चल्ने लुप कुन हो ?",
    en: "In C programming, which loop executes its body **at least once** even if the condition is initially false?",
    options: [
      { id: "a", ne: "`do...while` लुप", en: "`do...while` loop" },
      { id: "b", ne: "`while` लुप", en: "`while` loop" },
      { id: "c", ne: "`for` लुप", en: "`for` loop" },
      { id: "d", ne: "`if...else`", en: "`if...else`" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`while` लुप प्रवेश-नियन्त्रित (Entry-controlled) लुप हो।",
        en: "while checks the condition before entering.",
      },
      c: { ne: "`for` लुप पनि सुरुमै सर्त जाँच गर्छ।", en: "for is also entry-controlled." },
    },
    explanation: {
      ne: "`do...while` निकास-नियन्त्रित (Exit-controlled) लुप भएकाले कम्तीमा १ पटक चल्छ।",
      en: "`do...while` evaluates its condition at the bottom, guaranteeing at least one iteration.",
    },
  },
  {
    nodeCode: "c11-acc-principles",
    title: "NEB 11 Bank Acc 01: Matching Principle in Accounting",
    difficulty: 1,
    marks: 1,
    tags: ["neb11", "account", "principles"],
    ne: "कुन लेखा सिद्धान्तले निश्चित अवधिको आम्दानीलाई सोही अवधिको खर्चसँग मिलान गरी शुद्ध नाफा निकाल्न निर्देश गर्दछ ?",
    en: "Which accounting concept requires revenues of a period to be compared with expenses incurred in earning them?",
    options: [
      { id: "a", ne: "दोहोरो पहलू (Dual aspect)", en: "Dual aspect concept" },
      { id: "b", ne: "मिलान सिद्धान्त (Matching concept)", en: "Matching concept" },
      { id: "c", ne: "ऐतिहासिक लागत अवधारणा", en: "Historical cost concept" },
      { id: "d", ne: "व्यापारिक अस्तित्व (Business entity)", en: "Business entity concept" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "Dual aspect ले प्रत्येक कारोबारको डेबिट र क्रेडिट प्रभाव बराबर हुन्छ भन्छ।",
        en: "Dual aspect states Assets = Liabilities + Capital.",
      },
      d: {
        ne: "Business entity ले मालिक र व्यवसायलाई अलग मान्छ।",
        en: "Business entity separates owner from business.",
      },
    },
    explanation: {
      ne: "**Matching concept** ले सही नाफा/नोक्सान पत्ता लगाउन आम्दानी र सम्बन्धित खर्च एकै अवधिमा मिलान गर्छ।",
      en: "The **matching concept** matches period revenues with the expenses incurred to generate them.",
    },
  },
  {
    nodeCode: "c11-acc-adjustments",
    title: "NEB 11 Bank Acc 02: Treatment of Outstanding Expenses",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "account", "final-accounts"],
    ne: "Trial Balance को समायोजन (Adjustment) मा दिइएको **तिर्न बाँकी खर्च (Outstanding expenses)** लाई Final Accounts मा कहाँ देखाइन्छ ?",
    en: "How are **outstanding expenses** given in adjustments treated in Final Accounts?",
    options: [
      { id: "a", ne: "सम्बन्धित खर्चमा घटाउने र Assets मा देखाउने", en: "Deduct from expense and show as Asset" },
      { id: "b", ne: "P&L Credit मा मात्र देखाउने", en: "Show on Credit of P&L only" },
      {
        id: "c",
        ne: "सम्बन्धित खर्चमा जोड्ने र Liabilities मा देखाउने",
        en: "Add to concerned expense and show as Current Liability",
      },
      { id: "d", ne: "Trading Account मा मात्र देखाउने", en: "Show in Trading Account only" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "यो विवरण खर्च नतिरेको नभई अग्रिम भुक्तानी (Prepaid) का लागि हुन्छ।",
        en: "Deducting & showing as asset is for prepaid expenses.",
      },
      b: {
        ne: "तिर्न बाँकी खर्च दायित्व (Liability) हो, आम्दानी होइन।",
        en: "Outstanding expense is a liability, not income.",
      },
    },
    explanation: {
      ne: "तिर्न बाँकी खर्च चालु अवधिकै खर्च भएकाले **सम्बन्धित खर्चमा जोडिन्छ** र Balance Sheet को **दायित्व (Liabilities)** मा राखिन्छ।",
      en: "Add to the respective expense in Trading/P&L and list under **Current Liabilities**.",
    },
  },
  {
    nodeCode: "c11-eco-micro",
    title: "NEB 11 Bank Eco 01: Law of Demand Slope",
    difficulty: 1,
    marks: 1,
    tags: ["neb11", "economics", "micro"],
    ne: "अन्य कुरा समान रहेमा वस्तुको मूल्य र माग परिमाणबिच विपरीत सम्बन्ध हुने भएकाले **माग वक्र (Demand curve)** कस्तो ढलानको हुन्छ ?",
    en: "Because price and quantity demanded move inversely (*ceteris paribus*), the **demand curve** normally slopes:",
    options: [
      { id: "a", ne: "माथिबाट दायाँतिर तल झुकेको (Downward sloping)", en: "Downward from left to right" },
      { id: "b", ne: "बायाँबाट दायाँतिर माथि उठेको", en: "Upward from left to right" },
      { id: "c", ne: "X-अक्षसँग समानान्तर", en: "Horizontal" },
      { id: "d", ne: "Y-अक्षसँग समानान्तर", en: "Vertical" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "माथि उठेको वक्र आपूर्ति वक्र (Supply curve) हो।",
        en: "Upward slope belongs to the supply curve.",
      },
      c: {
        ne: "तेर्सो वक्र पूर्ण लोचदार (Perfectly elastic) मागको विशेष अवस्था हो।",
        en: "Horizontal is perfectly elastic demand only.",
      },
    },
    explanation: {
      ne: "मूल्य बढ्दा माग घट्ने नकारात्मक सम्बन्धका कारण माग वक्र बायाँबाट दायाँ **तलतिर झुकेको** हुन्छ।",
      en: "Inverse price-quantity relation produces a **downward-sloping** demand curve.",
    },
  },
  {
    nodeCode: "c11-eco-macro-nepal",
    title: "NEB 11 Bank Eco 02: GDP vs GNP Net Factor Income",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "economics", "macro"],
    ne: "यदि $\\text{GDP}$ मा विदेशबाट प्राप्त खुद कारक आम्दानी ($\\text{NFIA}$) जोडियो भने कुन समष्टिगत सूचक प्राप्त हुन्छ ?",
    en: "Adding Net Factor Income from Abroad ($\\text{NFIA}$) to $\\text{GDP}$ yields:",
    options: [
      { id: "a", ne: "$\\text{NDP}$", en: "$\\text{NDP}$" },
      { id: "b", ne: "$\\text{NNP}$", en: "$\\text{NNP}$" },
      { id: "c", ne: "$\\text{DPI}$", en: "$\\text{DPI}$" },
      { id: "d", ne: "$\\text{GNP}$", en: "$\\text{GNP}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$\\text{NDP} = \\text{GDP} - \\text{Depreciation}$ हुन्छ।",
        en: "NDP subtracts depreciation from GDP.",
      },
      b: {
        ne: "$\\text{NNP} = \\text{GNP} - \\text{Depreciation}$ हुन्छ।",
        en: "NNP also subtracts depreciation.",
      },
    },
    explanation: {
      ne: "$\\text{GNP} = \\text{GDP} + \\text{NFIA}$। नेपालको सन्दर्भमा रेमिट्यान्स/विदेशी आम्दानीले यो अन्तर महत्त्वपूर्ण बनाउँछ।",
      en: "$\\text{GNP} = \\text{GDP} + \\text{NFIA}$.",
    },
  },
  {
    nodeCode: "c11-phy-work-energy",
    title: "NEB 11 Bank Phys 06: Escape Velocity Ratio Planet",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "physics", "gravitation"],
    ne: "एक ग्रहको पिण्ड पृथ्वीको $2$ गुणा र अर्धव्यास पृथ्वीको आधा ($R/2$) भए त्यहाँको पलायन वेग पृथ्वीको तुलनामा कति गुणा हुन्छ ?",
    en: "A planet has twice Earth's mass and half Earth's radius. Its escape velocity is how many times Earth's escape velocity?",
    options: [
      { id: "a", ne: "$4$ गुणा", en: "$4$ times" },
      { id: "b", ne: "$2$ गुणा", en: "$2$ times" },
      { id: "c", ne: "$\\sqrt{2}$ गुणा", en: "$\\sqrt{2}$ times" },
      { id: "d", ne: "$8$ गुणा", en: "$8$ times" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$v_e = \\sqrt{2GM/R}$ मा वर्गमूल लिन नबिर्सिनुहोस् ($\\sqrt{4} = 2$)।",
        en: "Take the square root of 2 / (1/2) = 4, giving 2.",
      },
      c: {
        ne: "अर्धव्यास आधा हुँदा मुनिको $1/2$ माथि गएर $2 \\times 2 = 4$ बन्छ।",
        en: "2M / (R/2) = 4(M/R); √4 = 2.",
      },
    },
    explanation: {
      ne: "$v_e' = \\sqrt{\\frac{2G(2M)}{R/2}} = \\sqrt{4 \\cdot \\frac{2GM}{R}} = 2 v_e$।",
      en: "$v_e' = \\sqrt{4} \\, v_e = 2 v_e$.",
    },
  },
  {
    nodeCode: "c11-che-periodic-redox",
    title: "NEB 11 Bank Chem 05: Limiting Reagent Stoichiometry",
    difficulty: 5,
    marks: 1,
    tags: ["neb11", "chemistry", "stoichiometry"],
    ne: "$2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$ प्रतिक्रियामा $4\\text{ mol}$ $\\text{H}_2$ र $1.5\\text{ mol}$ $\\text{O}_2$ मिसाउँदा कति मोल पानी बन्छ ?",
    en: "In $2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$, mixing $4\\text{ mol}$ $\\text{H}_2$ and $1.5\\text{ mol}$ $\\text{O}_2$ yields how many moles of $\\text{H}_2\\text{O}$?",
    options: [
      { id: "a", ne: "$4\\text{ mol}$", en: "$4\\text{ mol}$" },
      { id: "b", ne: "$1.5\\text{ mol}$", en: "$1.5\\text{ mol}$" },
      { id: "c", ne: "$3\\text{ mol}$", en: "$3\\text{ mol}$" },
      { id: "d", ne: "$5.5\\text{ mol}$", en: "$5.5\\text{ mol}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$4\\text{ mol}$ $\\text{H}_2$ को लागि $2\\text{ mol}$ $\\text{O}_2$ चाहिन्थ्यो, तर $\\text{O}_2$ केवल $1.5\\text{ mol}$ छ।",
        en: "O2 is limiting (1.5 mol < 2 mol needed for 4 mol H2).",
      },
      b: {
        ne: "$1\\text{ mol}$ $\\text{O}_2$ बाट $2\\text{ mol}$ $\\text{H}_2\\text{O}$ बन्छ।",
        en: "1 mol O2 produces 2 mol H2O, so 1.5 mol produces 3 mol.",
      },
    },
    explanation: {
      ne: "$\\text{O}_2$ सीमित अभिकर्मक (Limiting reagent) हो, त्यसैले $1.5 \\times 2 = 3\\text{ mol}$ $\\text{H}_2\\text{O}$ बन्छ।",
      en: "$\\text{O}_2$ ($1.5\\text{ mol}$) is limiting, forming $1.5 \\times 2 = 3\\text{ mol}$ $\\text{H}_2\\text{O}$.",
    },
  },
  {
    nodeCode: "c11-mat-calculus",
    title: "NEB 11 Bank Math 05: Indefinite Integral of sec²x",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "maths", "calculus"],
    ne: "मान निकाल्नुहोस्: $\\int \\sec^2(3x)\\,dx$",
    en: "Evaluate: $\\int \\sec^2(3x)\\,dx$",
    options: [
      { id: "a", ne: "$\\frac{1}{3}\\tan(3x) + C$", en: "$\\frac{1}{3}\\tan(3x) + C$" },
      { id: "b", ne: "$3\\tan(3x) + C$", en: "$3\\tan(3x) + C$" },
      { id: "c", ne: "$\\tan(3x) + C$", en: "$\\tan(3x) + C$" },
      { id: "d", ne: "$\\sec(3x)\\tan(3x) + C$", en: "$\\sec(3x)\\tan(3x) + C$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "अवकलनमा $3$ ले गुणा हुन्छ, समाकलनमा $3$ ले भाग गर्नुपर्छ।",
        en: "Divide by 3 when integrating; multiplying is for differentiation.",
      },
      c: { ne: "$3x$ को गुणांक $1/3$ छुटेको छ।", en: "Include the 1/3 factor from u-substitution u = 3x." },
    },
    explanation: {
      ne: "$\\int \\sec^2(kx)\\,dx = \\frac{1}{k}\\tan(kx) + C = \\frac{1}{3}\\tan(3x) + C$।",
      en: "$\\int \\sec^2(3x)\\,dx = \\frac{1}{3}\\tan(3x) + C$.",
    },
  },
];

/**
 * Wave 26 — NEB Class 12 Difficulty-Graded Question Bank (24 MCQs: 8 Easy, 8 Medium, 8 Hard).
 */
export const WAVE26_NEB12_QUESTIONS: BankQuestionSpec[] = [
  {
    nodeCode: "c12-phy-mechanics",
    title: "NEB 12 Bank Phys 01: Moment of Inertia of Solid Cylinder",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "physics", "rotational"],
    ne: "पिण्ड $M$ र अर्धव्यास $R$ भएको ठोस बेलना (Solid cylinder) को आफ्नो अक्षको वरिपरि जडत्व आघूर्ण (Moment of inertia) कति हुन्छ ?",
    en: "What is the moment of inertia of a uniform solid cylinder of mass $M$ and radius $R$ about its symmetry axis?",
    options: [
      { id: "a", ne: "$MR^2$", en: "$MR^2$" },
      { id: "b", ne: "$\\frac{1}{2}MR^2$", en: "$\\frac{1}{2}MR^2$" },
      { id: "c", ne: "$\\frac{2}{5}MR^2$", en: "$\\frac{2}{5}MR^2$" },
      { id: "d", ne: "$\\frac{1}{12}MR^2$", en: "$\\frac{1}{12}MR^2$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$MR^2$ खोक्रो बेलना वा रिङ (Ring) को जडत्व आघूर्ण हो।",
        en: "MR² is for a hollow cylinder or thin ring.",
      },
      c: { ne: "$\\frac{2}{5}MR^2$ ठोस गोला (Solid sphere) को हो।", en: "2/5 MR² is for a solid sphere." },
    },
    explanation: {
      ne: "ठोस बेलना वा डिस्कको अक्ष वरिपरिको जडत्व आघूर्ण **$\\frac{1}{2}MR^2$** हुन्छ।",
      en: "A solid cylinder/disc has $I = \\frac{1}{2}MR^2$ about its central axis.",
    },
  },
  {
    nodeCode: "c12-phy-thermo-waves",
    title: "NEB 12 Bank Phys 02: Open vs Closed Organ Pipe Fundamental",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "physics", "waves"],
    ne: "समान लम्बाइ $L$ भएका खुला (Open) र बन्द (Closed) अर्गन पाइपका आधारभूत आवृत्तिहरू ($f_{\\text{open}} : f_{\\text{closed}}$) को अनुपात कति हुन्छ ?",
    en: "What is the ratio of the fundamental frequencies of an open organ pipe to a closed organ pipe of the same length $L$?",
    options: [
      { id: "a", ne: "$1:2$", en: "$1:2$" },
      { id: "b", ne: "$2:3$", en: "$2:3$" },
      { id: "c", ne: "$2:1$", en: "$2:1$" },
      { id: "d", ne: "$4:1$", en: "$4:1$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "खुला पाइपको आधारभूत आवृत्ति $v/(2L)$ बन्द पाइपको $v/(4L)$ को दोब्बर हुन्छ।",
        en: "Open pipe v/(2L) is twice closed pipe v/(4L), so 2:1.",
      },
      d: { ne: "अनुपात $4:2 = 2:1$ हुन्छ।", en: "(v/2L) / (v/4L) = 2:1." },
    },
    explanation: {
      ne: "$f_{\\text{open}} = \\frac{v}{2L}$ र $f_{\\text{closed}} = \\frac{v}{4L} \\implies$ अनुपात **$2:1$**।",
      en: "$\\frac{v/2L}{v/4L} = 2:1$.",
    },
  },
  {
    nodeCode: "c12-phy-em-ac",
    title: "NEB 12 Bank Phys 03: LCR Series Resonance Condition",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "physics", "ac-circuits"],
    ne: "श्रेणीक्रम LCR परिपथमा **अनुनाद (Resonance)** को अवस्थामा इम्पिडेन्स $Z$ कति हुन्छ र पावर फ्याक्टर ($\\cos\\phi$) कति हुन्छ ?",
    en: "At **resonance** in a series LCR AC circuit, what are the impedance $Z$ and power factor $\\cos\\phi$?",
    options: [
      { id: "a", ne: "$Z = R$, $\\cos\\phi = 1$", en: "$Z = R$, $\\cos\\phi = 1$" },
      { id: "b", ne: "$Z = 0$, $\\cos\\phi = 0$", en: "$Z = 0$, $\\cos\\phi = 0$" },
      { id: "c", ne: "$Z = X_L + X_C$, $\\cos\\phi = 0.5$", en: "$Z = X_L + X_C$, $\\cos\\phi = 0.5$" },
      { id: "d", ne: "$Z = \\infty$, $\\cos\\phi = 1$", en: "$Z = \\infty$, $\\cos\\phi = 1$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "अनुनादमा $X_L = X_C$ ले एकअर्कालाई काट्छ तर अवरोध $R$ बाँकी नै रहन्छ।",
        en: "XL and XC cancel, leaving minimum impedance Z = R (not 0).",
      },
      d: {
        ne: "इम्पिडेन्स अधिकतम होइन, न्यूनतम ($Z = R$) हुन्छ ताकि करेन्ट अधिकतम बगोस्।",
        en: "Series resonance gives minimum impedance and maximum current.",
      },
    },
    explanation: {
      ne: "$X_L = X_C \\implies Z = \\sqrt{R^2 + 0} = R$ र $\\cos\\phi = R/Z = 1$।",
      en: "At $X_L = X_C$, $Z = R$ (minimum) and $\\cos\\phi = R/Z = 1$.",
    },
  },
  {
    nodeCode: "c12-phy-modern",
    title: "NEB 12 Bank Phys 04: Radioactive Decay Remaining Fraction",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "physics", "radioactivity"],
    ne: "कुनै रेडियोधर्मी तत्वको अर्ध-आयु (Half-life) $10$ दिन छ। $30$ दिनपछि सुरुवाती मात्राको कति भाग क्षय हुन **बाँकी** रहन्छ ?",
    en: "A radioactive isotope has a half-life of $10$ days. What fraction of the initial sample remains **undecayed** after $30$ days?",
    options: [
      { id: "a", ne: "$\\frac{1}{3}$", en: "$\\frac{1}{3}$" },
      { id: "b", ne: "$\\frac{1}{4}$", en: "$\\frac{1}{4}$" },
      { id: "c", ne: "$\\frac{1}{16}$", en: "$\\frac{1}{16}$" },
      { id: "d", ne: "$\\frac{1}{8}$", en: "$\\frac{1}{8}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "रेडियोधर्मी क्षय घाताङ्कीय हुन्छ: $30/10 = 3$ अर्ध-आयु $\\implies (1/2)^3$।",
        en: "3 half-lives give (1/2)³ = 1/8, not 1/3.",
      },
      b: { ne: "$1/4$ दुई अर्ध-आयु ($20$ दिन) पछि मात्र हुन्छ।", en: "1/4 is after 2 half-lives (20 days)." },
    },
    explanation: {
      ne: "$n = 30/10 = 3 \\implies \\frac{N}{N_0} = \\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$।",
      en: "$n = 3$ half-lives $\\implies N/N_0 = (1/2)^3 = 1/8$.",
    },
  },
  {
    nodeCode: "c12-che-physical",
    title: "NEB 12 Bank Chem 01: Colligative Property Molality Dependence",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "chemistry", "solutions"],
    ne: "तलकामध्ये कुन एकाग्रता एकाइ **तापक्रमबाट स्वतन्त्र** (Temperature independent) हुन्छ ?",
    en: "Which concentration unit is **independent of temperature**?",
    options: [
      { id: "a", ne: "मोलारिटी (Molarity, $M$)", en: "Molarity ($M$)" },
      { id: "b", ne: "नर्मालिटी (Normality, $N$)", en: "Normality ($N$)" },
      { id: "c", ne: "मोलालिटी (Molality, $m$)", en: "Molality ($m$)" },
      { id: "d", ne: "वजन/आयतन प्रतिशत ($w/v\\%$)", en: "$w/v\\%$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "मोलारिटीमा घोलको आयतन (Litre) पर्ने भएकाले तापक्रमसँगै बदलिन्छ।",
        en: "Molarity uses solution volume, which expands with temperature.",
      },
      b: { ne: "नर्मालिटी पनि आयतनमा निर्भर हुन्छ।", en: "Normality also depends on volume." },
    },
    explanation: {
      ne: "**मोलालिटी** ($\\text{moles}/\\text{kg solvent}$) मा पिण्ड मात्र हुने भएकाले तापक्रमसँग बदलिँदैन।",
      en: "**Molality** depends purely on mass of solvent, not volume.",
    },
  },
  {
    nodeCode: "c12-che-electro-thermo",
    title: "NEB 12 Bank Chem 02: Gibbs Free Energy Spontaneity Criterion",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "chemistry", "thermodynamics"],
    ne: "स्थिर तापक्रम र चापमा कुनै रासायनिक प्रक्रिया **स्वतःस्फूर्त (Spontaneous)** हुन गिब्स मुक्त ऊर्जा परिवर्तन ($\\Delta G$) कस्तो हुनुपर्छ ?",
    en: "At constant temperature and pressure, a process is **spontaneous** when the Gibbs free energy change ($\\Delta G$) is:",
    options: [
      { id: "a", ne: "$\\Delta G < 0$ (ऋणात्मक)", en: "$\\Delta G < 0$ (Negative)" },
      { id: "b", ne: "$\\Delta G > 0$ (धनात्मक)", en: "$\\Delta G > 0$ (Positive)" },
      { id: "c", ne: "$\\Delta G = 0$", en: "$\\Delta G = 0$" },
      { id: "d", ne: "$\\Delta H > 0$ र $\\Delta S < 0$", en: "$\\Delta H > 0$ and $\\Delta S < 0$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$\\Delta G > 0$ हुँदा प्रक्रिया अस्वतःस्फूर्त (Non-spontaneous) हुन्छ।",
        en: "ΔG > 0 is non-spontaneous.",
      },
      c: { ne: "$\\Delta G = 0$ ले सन्तुलन अवस्था (Equilibrium) जनाउँछ।", en: "ΔG = 0 represents equilibrium." },
    },
    explanation: {
      ne: "अस्वतःस्फूर्त होइन, **स्वतःस्फूर्त** प्रतिक्रियाको लागि **$\\Delta G < 0$** अनिवार्य छ।",
      en: "**$\\Delta G < 0$** is the thermodynamic criterion for spontaneity at constant $T, P$.",
    },
  },
  {
    nodeCode: "c12-che-inorganic",
    title: "NEB 12 Bank Chem 03: Transition Metal Coloured Ions",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "chemistry", "d-block"],
    ne: "निम्नमध्ये कुन आयनमा **$d-d$ इलेक्ट्रोन संक्रमण** सम्भव नभएकाले **रङ्गहीन (Colourless)** हुन्छ ?",
    en: "Which of the following ions is **colourless** in aqueous solution due to absence of unpaired $d$-electrons?",
    options: [
      { id: "a", ne: "$\\text{Cu}^{2+}$ ($3d^9$)", en: "$\\text{Cu}^{2+}$ ($3d^9$)" },
      { id: "b", ne: "$\\text{Zn}^{2+}$ ($3d^{10}$)", en: "$\\text{Zn}^{2+}$ ($3d^{10}$)" },
      { id: "c", ne: "$\\text{Fe}^{3+}$ ($3d^5$)", en: "$\\text{Fe}^{3+}$ ($3d^5$)" },
      { id: "d", ne: "$\\text{Ti}^{3+}$ ($3d^1$)", en: "$\\text{Ti}^{3+}$ ($3d^1$)" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\text{Cu}^{2+}$ मा १ अयुग्मित इलेक्ट्रोन ($3d^9$) भएकाले निलो रङ्गको हुन्छ।",
        en: "Cu²⁺ (3d⁹) is blue.",
      },
      d: { ne: "$\\text{Ti}^{3+}$ ($3d^1$) बैजनी रङ्गको हुन्छ।", en: "Ti³⁺ (3d¹) is purple." },
    },
    explanation: {
      ne: "**$\\text{Zn}^{2+}$** मा पूर्ण भरिएको $3d^{10}$ कक्ष हुने भएकाले $d-d$ संक्रमण हुँदैन र रङ्गहीन हुन्छ।",
      en: "Completely filled $3d^{10}$ in **$\\text{Zn}^{2+}$** prevents $d-d$ transitions.",
    },
  },
  {
    nodeCode: "c12-che-organic",
    title: "NEB 12 Bank Chem 04: Cannizzaro Reaction Requirement",
    difficulty: 5,
    marks: 1,
    tags: ["neb12", "chemistry", "organic"],
    ne: "निम्नमध्ये कुन यौगिकले सान्द्र $\\text{NaOH}$ सँग **क्यानिजारो प्रतिक्रिया (Cannizzaro reaction)** दिन्छ ?",
    en: "Which compound undergoes the **Cannizzaro reaction** with concentrated $\\text{NaOH}$?",
    options: [
      { id: "a", ne: "एसिटाल्डिहाइड ($\\text{CH}_3\\text{CHO}$)", en: "Acetaldehyde" },
      { id: "b", ne: "प्रोपानाल", en: "Propanal" },
      { id: "c", ne: "फर्माल्डिहाइड ($\\text{HCHO}$)", en: "Formaldehyde ($\\text{HCHO}$)" },
      { id: "d", ne: "एसिटोन ($\\text{CH}_3\\text{COCH}_3$)", en: "Acetone" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "एसिटाल्डिहाइडमा $\\alpha$-हाइड्रोजन भएकाले Aldol संघनन दिन्छ, Cannizzaro होइन।",
        en: "Acetaldehyde has α-hydrogens and gives Aldol condensation.",
      },
      d: { ne: "एसिटोन किटोन हो र $\\alpha$-हाइड्रोजनयुक्त छ।", en: "Acetone undergoes Aldol reaction." },
    },
    explanation: {
      ne: "$\\alpha$-हाइड्रोजन **नभएका** एल्डिहाइड ($\\text{HCHO}, \\text{C}_6\\text{H}_5\\text{CHO}$) ले मात्र Cannizzaro प्रतिक्रिया दिन्छन्।",
      en: "Only aldehydes lacking $\\alpha$-hydrogens (like **$\\text{HCHO}$**) undergo Cannizzaro disproportionation.",
    },
  },
  {
    nodeCode: "c12-mat-algebra",
    title: "NEB 12 Bank Math 01: Binomial Middle Term Coefficient",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "maths", "binomial"],
    ne: "विस्तार $(x + 2)^6$ मा कुल कति ओटा पद हुन्छन् र मध्य पद (Middle term) कुन हो ?",
    en: "How many terms are in the expansion of $(x + 2)^6$, and which term is the middle term?",
    options: [
      { id: "a", ne: "$6$ पद, तेस्रो पद", en: "$6$ terms, $3^{\\text{rd}}$ term" },
      { id: "b", ne: "$7$ पद, तेस्रो पद", en: "$7$ terms, $3^{\\text{rd}}$ term" },
      { id: "c", ne: "$6$ पद, चौथो पद", en: "$6$ terms, $4^{\\text{th}}$ term" },
      { id: "d", ne: "$7$ पद, चौथो पद", en: "$7$ terms, $4^{\\text{th}}$ term" },
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "$(a+b)^n$ मा $n+1 = 7$ पद हुन्छन्।", en: "Number of terms is n + 1 = 7." },
      b: { ne: "$7$ पदको ठ्याक्कै बीचको पद $(7+1)/2 = 4$ औँ पद हो।", en: "Middle of 7 terms is the 4th term." },
    },
    explanation: {
      ne: "पद सङ्ख्या $= 6 + 1 = 7$; मध्य पद $= \\left(\\frac{6}{2} + 1\\right) = 4^{\\text{th}}$ पद।",
      en: "$6+1 = 7$ terms; middle term is $(\\frac{6}{2} + 1) = 4^{\\text{th}}$ term.",
    },
  },
  {
    nodeCode: "c12-mat-geo-vectors",
    title: "NEB 12 Bank Math 02: Parabola Focus Coordinates",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "maths", "conics"],
    ne: "प्याराबोला $y^2 = 12x$ को नाभि (Focus) को निर्देशाङ्क कति हुन्छ ?",
    en: "What are the coordinates of the focus of the parabola $y^2 = 12x$?",
    options: [
      { id: "a", ne: "$(3, 0)$", en: "$(3, 0)$" },
      { id: "b", ne: "$(0, 3)$", en: "$(0, 3)$" },
      { id: "c", ne: "$(12, 0)$", en: "$(12, 0)$" },
      { id: "d", ne: "$(-3, 0)$", en: "$(-3, 0)$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$y^2 = 4ax$ X-अक्षतर्फ खुल्छ, त्यसैले नाभि X-अक्षमा $(a, 0)$ हुन्छ।",
        en: "y² = 4ax opens rightward, so focus lies on the x-axis at (a, 0).",
      },
      c: { ne: "$4a = 12 \\implies a = 3$, $12$ होइन।", en: "4a = 12 gives a = 3." },
    },
    explanation: {
      ne: "$4a = 12 \\implies a = 3$, त्यसैले नाभि $= (a, 0) = (3, 0)$।",
      en: "Comparing with $y^2 = 4ax$, $a = 3$, so focus is **$(3, 0)$**.",
    },
  },
  {
    nodeCode: "c12-mat-calculus",
    title: "NEB 12 Bank Math 03: Integration by Parts Standard Form",
    difficulty: 5,
    marks: 1,
    tags: ["neb12", "maths", "calculus"],
    ne: "समाकलन $\\int x e^x\\,dx$ को मान कति हुन्छ ?",
    en: "Evaluate $\\int x e^x\\,dx$.",
    options: [
      { id: "a", ne: "$x e^x + C$", en: "$x e^x + C$" },
      { id: "b", ne: "$(x - 1)e^x + C$", en: "$(x - 1)e^x + C$" },
      { id: "c", ne: "$(x + 1)e^x + C$", en: "$(x + 1)e^x + C$" },
      { id: "d", ne: "$\\frac{x^2}{2}e^x + C$", en: "$\\frac{x^2}{2}e^x + C$" },
    ],
    correct: "b",
    whyWrong: {
      c: {
        ne: "अवकलन गर्दा $(x+1)e^x$ आउँछ, समाकलनमा घटाउ चिह्न हुन्छ।",
        en: "d/dx(x e^x) = (x+1)e^x; integration by parts gives (x-1)e^x.",
      },
      d: { ne: "दुई फलनको गुणनफललाई अलग-अलग समाकलन गर्न मिल्दैन।", en: "Do not integrate factors separately." },
    },
    explanation: {
      ne: "Integration by parts: $x\\int e^x\\,dx - \\int (1\\cdot e^x)\\,dx = x e^x - e^x + C = (x-1)e^x + C$।",
      en: "Integrating by parts gives $x e^x - e^x + C = (x-1)e^x + C$.",
    },
  },
  {
    nodeCode: "c12-bio-botany",
    title: "NEB 12 Bank Bio 01: Okazaki Fragments on Lagging Strand",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "biology", "genetics"],
    ne: "DNA प्रतिकृति (Replication) का क्रममा **ओकाजाकी खण्डहरू (Okazaki fragments)** कुन स्ट्रेन्डमा बन्छन् र कसले जोड्छ ?",
    en: "During DNA replication, **Okazaki fragments** are synthesized on which strand and joined by which enzyme?",
    options: [
      { id: "a", ne: "Leading strand, DNA polymerase", en: "Leading strand, DNA polymerase" },
      { id: "b", ne: "Lagging strand, Helicase", en: "Lagging strand, Helicase" },
      { id: "c", ne: "Lagging strand, DNA ligase", en: "Lagging strand, DNA ligase" },
      { id: "d", ne: "Template strand, Primase", en: "Template strand, Primase" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "Leading strand मा संश्लेषण निरन्तर हुन्छ, खण्डहरू बन्दैनन्।",
        en: "Leading strand synthesis is continuous.",
      },
      b: {
        ne: "Helicase ले DNA को डबल हेलिक्स खोल्छ, खण्ड जोड्दैन।",
        en: "Helicase unwinds DNA; DNA ligase joins fragments.",
      },
    },
    explanation: {
      ne: "$5'\\to 3'$ दिशामा मात्र बन्ने भएकाले **Lagging strand** मा खण्डहरू बन्छन् र **DNA ligase** ले जोड्छ।",
      en: "Discontinuous fragments on the **lagging strand** are sealed by **DNA ligase**.",
    },
  },
  {
    nodeCode: "c12-bio-zoology",
    title: "NEB 12 Bank Bio 02: Insulin Secretion Beta Cells",
    difficulty: 1,
    marks: 1,
    tags: ["neb12", "biology", "endocrinology"],
    ne: "रगतमा चिनी (Glucose) को मात्रा घटाउने **इन्सुलिन (Insulin)** हर्मोन प्यान्क्रियाजको कुन कोषबाट स्रावित हुन्छ ?",
    en: "Which cells of the pancreatic islets secrete **insulin** to lower blood glucose?",
    options: [
      { id: "a", ne: "अल्फा कोष (Alpha cells)", en: "Alpha cells" },
      { id: "b", ne: "डेल्टा कोष (Delta cells)", en: "Delta cells" },
      { id: "c", ne: "G-कोष", en: "G-cells" },
      { id: "d", ne: "बिटा कोष (Beta cells)", en: "Beta cells" },
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "अल्फा कोषले रगतमा चिनी बढाउने ग्लुकागन (Glucagon) निकाल्छ।", en: "Alpha cells secrete glucagon." },
      b: { ne: "डेल्टा कोषले सोमाटोस्टाटिन निकाल्छ।", en: "Delta cells secrete somatostatin." },
    },
    explanation: {
      ne: "Islets of Langerhans का **बिटा ($\beta$) कोषहरू** ले इन्सुलिन उत्पादन गर्छन्।",
      en: "**Beta cells** of Islets of Langerhans secrete insulin.",
    },
  },
  {
    nodeCode: "c12-comp-dbms-net",
    title: "NEB 12 Bank Comp 01: SQL Primary Key Constraint",
    difficulty: 1,
    marks: 1,
    tags: ["neb12", "computer", "dbms"],
    ne: "रिलेसनल डाटाबेस (RDBMS) मा तालिकाको प्रत्येक पङ्क्ति (Row) लाई अद्वितीय रूपमा चिनाउने कुञ्जी (Key) का दुई अनिवार्य गुण के हुन् ?",
    en: "What are the two mandatory properties of a **Primary Key** in a relational database table?",
    options: [
      { id: "a", ne: "`UNIQUE` र `NOT NULL`", en: "`UNIQUE` and `NOT NULL`" },
      { id: "b", ne: "`NULL` र `DUPLICATE`", en: "`NULL` and `DUPLICATE`" },
      { id: "c", ne: "`FOREIGN` र `DEFAULT`", en: "`FOREIGN` and `DEFAULT`" },
      { id: "d", ne: "`INDEX` र `VARCHAR`", en: "`INDEX` and `VARCHAR`" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "Primary Key कहिल्यै खाली (NULL) वा दोहोरिएको (Duplicate) हुन सक्दैन।",
        en: "A primary key can never be NULL or duplicated.",
      },
      c: { ne: "Foreign Key ले अर्को तालिकासँग सम्बन्ध जोड्छ।", en: "Foreign key references another table." },
    },
    explanation: {
      ne: "प्रत्येक रेकर्ड अलग चिन्न Primary Key सधैँ **UNIQUE** र **NOT NULL** हुनैपर्छ।",
      en: "Every primary key value must be **UNIQUE** and **NOT NULL**.",
    },
  },
  {
    nodeCode: "c12-comp-c-oop",
    title: "NEB 12 Bank Comp 02: C Pointer Dereference Value",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "computer", "c-programming"],
    ne: 'C कोड: `int x = 15, *p = &x; *p = *p + 5; printf("%d", x);` ले के आउटपुट दिन्छ ?',
    en: 'What does the C snippet `int x = 15, *p = &x; *p = *p + 5; printf("%d", x);` print?',
    options: [
      { id: "a", ne: "`15`", en: "`15`" },
      { id: "b", ne: "`20`", en: "`20`" },
      { id: "c", ne: "`5`", en: "`5`" },
      { id: "d", ne: "Compile error", en: "Compile error" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`*p` ले `x` कै मेमोरी ठेगानाको मान परिवर्तन गर्छ।",
        en: "Modifying *p directly updates x in memory.",
      },
      c: { ne: "$15 + 5 = 20$ हुन्छ।", en: "15 + 5 = 20." },
    },
    explanation: {
      ne: "`p` ले `x` को ठेगाना बोकेको हुनाले `*p = *p + 5` ले `x` लाई **२०** बनाउँछ।",
      en: "`p` points to `x`, so `*p += 5` updates `x` to **20**.",
    },
  },
  {
    nodeCode: "c12-acc-company",
    title: "NEB 12 Bank Acc 01: Pro-rata Share Forfeiture Capital",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "account", "shares"],
    ne: "जफत गरिएका सेयरहरू (Forfeited shares) पुनः जारी गरिसकेपछि Share Forfeiture Account को बाँकी बचत कहाँ ट्रान्सफर गरिन्छ ?",
    en: "After re-issue of forfeited shares, any remaining credit balance in Share Forfeiture Account is transferred to:",
    options: [
      { id: "a", ne: "General Reserve", en: "General Reserve" },
      { id: "b", ne: "Profit & Loss Account", en: "Profit & Loss Account" },
      { id: "c", ne: "Capital Reserve", en: "Capital Reserve" },
      { id: "d", ne: "Securities Premium", en: "Securities Premium" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सेयर जफतीबाट हुने नाफा पूँजीगत नाफा (Capital profit) हो, सामान्य जगेडा होइन।",
        en: "Forfeiture surplus is a capital profit, so it goes to Capital Reserve.",
      },
      b: {
        ne: "यो नियमित व्यापारिक नाफा नभएकाले P&L मा जाँदैन।",
        en: "Capital gains are not credited to regular P&L.",
      },
    },
    explanation: {
      ne: "पुनः जारीपछिको सेयर जफती नाफा पूँजीगत प्रकृतिको भएकाले **Capital Reserve** मा सार्ने गरिन्छ।",
      en: "Surplus on re-issue of forfeited shares is transferred to **Capital Reserve**.",
    },
  },
  {
    nodeCode: "c12-acc-cost",
    title: "NEB 12 Bank Acc 02: EOQ Square-Root Formula",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "account", "costing"],
    ne: "वार्षिक माग $A = 1,600$ युनिट, अर्डर लागत $O = \\text{रु. } 50$ र भण्डारण लागत $C = \\text{रु. } 4$ प्रति युनिट भए **Economic Order Quantity (EOQ)** कति हुन्छ ?",
    en: "If annual demand $A = 1,600$ units, ordering cost $O = \\text{Rs. } 50$, and carrying cost $C = \\text{Rs. } 4/\\text{unit}$, find **EOQ**.",
    options: [
      { id: "a", ne: "$100$ युनिट", en: "$100$ units" },
      { id: "b", ne: "$400$ युनिट", en: "$400$ units" },
      { id: "c", ne: "$250$ युनिट", en: "$250$ units" },
      { id: "d", ne: "$200$ युनिट", en: "$200$ units" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$\\sqrt{\\frac{2\\times 1600\\times 50}{4}} = \\sqrt{40,000} = 200$ हुन्छ।",
        en: "√((2 × 1600 × 50) / 4) = √40,000 = 200.",
      },
      b: { ne: "$2AO/C$ को वर्गमूल लिन नबिर्सिनुहोस्।", en: "Take the square root in the EOQ formula." },
    },
    explanation: {
      ne: "$\\text{EOQ} = \\sqrt{\\frac{2AO}{C}} = \\sqrt{\\frac{2\\times 1600\\times 50}{4}} = \\sqrt{40,000} = 200$ युनिट।",
      en: "$\\text{EOQ} = \\sqrt{40,000} = 200$ units.",
    },
  },
  {
    nodeCode: "c12-eco-market",
    title: "NEB 12 Bank Eco 01: Perfect Competition Marginal Revenue",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "economics", "market"],
    ne: "**पूर्ण प्रतिस्पर्धात्मक बजार (Perfect competition)** मा फर्मको मूल्य $P$, औसत आय ($AR$) र सीमान्त आय ($MR$) बिचको सम्बन्ध के हुन्छ ?",
    en: "Under **perfect competition**, what is the relationship between price ($P$), average revenue ($AR$), and marginal revenue ($MR$)?",
    options: [
      { id: "a", ne: "$P = AR = MR$", en: "$P = AR = MR$" },
      { id: "b", ne: "$P = AR > MR$", en: "$P = AR > MR$" },
      { id: "c", ne: "$P < AR = MR$", en: "$P < AR = MR$" },
      { id: "d", ne: "$AR < MR$", en: "$AR < MR$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$AR > MR$ एकाधिकार (Monopoly) बजारको विशेषता हो।",
        en: "AR > MR occurs in monopoly / imperfect competition.",
      },
      c: { ne: "मूल्य र औसत आय हमेशा बराबर ($P = AR$) हुन्छन्।", en: "Price always equals average revenue." },
    },
    explanation: {
      ne: "फर्म मूल्य-ग्राहक (Price taker) हुने भएकाले प्रत्येक अतिरिक्त एकाइ उही मूल्यमा बिक्री हुन्छ: **$P = AR = MR$**।",
      en: "Every unit sells at the constant market price, so **$P = AR = MR$**.",
    },
  },
  {
    nodeCode: "c12-eco-macro",
    title: "NEB 12 Bank Eco 02: NRB Monetary Policy Repo Rate",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "economics", "monetary-policy"],
    ne: "बजारमा मुद्रास्फीति (Inflation) नियन्त्रण गर्न **नेपाल राष्ट्र बैंक** ले नीतिगत ब्याजदर (Policy / Bank rate) के गर्दछ ?",
    en: "To curb rising inflation, what action does **Nepal Rastra Bank** take with its policy/bank rate?",
    options: [
      { id: "a", ne: "ब्याजदर घटाउँछ", en: "Lowers the policy rate" },
      { id: "b", ne: "ब्याजदर बढाउँछ (Tight monetary policy)", en: "Raises the policy rate (contractionary)" },
      { id: "c", ne: "CRR शून्य बनाउँछ", en: "Sets CRR to zero" },
      { id: "d", ne: "खुला बजारमा ऋणपत्र किन्छ", en: "Buys government bonds to inject liquidity" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "दर घटाउँदा बजारमा तरलता र खर्च झन् बढेर महँगी बढ्छ।",
        en: "Lowering rates stimulates borrowing and worsens inflation.",
      },
      d: { ne: "ऋणपत्र किन्दा बजारमा पैसा थपिन्छ (Expansionary)।", en: "Buying bonds injects liquidity." },
    },
    explanation: {
      ne: "ब्याजदर र CRR **बढाउँदा** कर्जा प्रवाह घट्छ र समग्र माग नियन्त्रण भई मुद्रास्फीति घट्छ।",
      en: "Raising policy rates tightens credit growth and cools aggregate demand.",
    },
  },
  {
    nodeCode: "c12-phy-em-ac",
    title: "NEB 12 Bank Phys 05: Wheatstone Bridge Balance Condition",
    difficulty: 1,
    marks: 1,
    tags: ["neb12", "physics", "circuits"],
    ne: "सन्तुलित ह्विटस्टोन ब्रिज (Balanced Wheatstone bridge) मा चार अवरोध $P, Q, R, S$ बिचको सम्बन्ध के हुन्छ ?",
    en: "What is the balance condition for four resistances $P, Q, R, S$ in a Wheatstone bridge?",
    options: [
      { id: "a", ne: "$P + Q = R + S$", en: "$P + Q = R + S$" },
      { id: "b", ne: "$PR = QS$", en: "$PR = QS$" },
      { id: "c", ne: "$\\frac{P}{Q} = \\frac{R}{S}$", en: "$\\frac{P}{Q} = \\frac{R}{S}$" },
      { id: "d", ne: "$PQ = RS$", en: "$PQ = RS$" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "योगफल होइन, अनुपात बराबर हुनुपर्छ।", en: "Ratios are equal, not sums." },
      d: {
        ne: "$P/Q = R/S \\implies PS = QR$ हुन्छ, $PQ = RS$ होइन।",
        en: "Cross-multiplying P/Q = R/S gives PS = QR.",
      },
    },
    explanation: {
      ne: "ग्याल्भानोमिटरमा शून्य विक्षेप हुँदा **$\\frac{P}{Q} = \\frac{R}{S}$** हुन्छ।",
      en: "Null deflection occurs when **$\\frac{P}{Q} = \\frac{R}{S}$**.",
    },
  },
  {
    nodeCode: "c12-che-electro-thermo",
    title: "NEB 12 Bank Chem 05: Standard Hydrogen Electrode Potential",
    difficulty: 1,
    marks: 1,
    tags: ["neb12", "chemistry", "electrochemistry"],
    ne: "$298\\text{ K}$ र $1\\text{ atm}$ मा **मानक हाइड्रोजन इलेक्ट्रोड (SHE)** को मानक इलेक्ट्रोड विभव कति मानिन्छ ?",
    en: "What is the assigned standard electrode potential of the **Standard Hydrogen Electrode (SHE)** at $298\\text{ K}$?",
    options: [
      { id: "a", ne: "$+1.00\\text{ V}$", en: "$+1.00\\text{ V}$" },
      { id: "b", ne: "$-1.00\\text{ V}$", en: "$-1.00\\text{ V}$" },
      { id: "c", ne: "$+0.76\\text{ V}$", en: "$+0.76\\text{ V}$" },
      { id: "d", ne: "$0.00\\text{ V}$", en: "$0.00\\text{ V}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "SHE लाई सन्दर्भ बिन्दु (Reference) मानिएकाले ठीक शून्य भोल्ट तोकिएको छ।",
        en: "SHE is the zero-volt reference electrode.",
      },
      c: {
        ne: "$0.76\\text{ V}$ जिङ्क (Zn) को मानक अक्सिडेसन विभव हो।",
        en: "+0.76 V is Zn's oxidation potential.",
      },
    },
    explanation: {
      ne: "सबै इलेक्ट्रोड विभव नाप्ने सन्दर्भका रूपमा SHE को मानक विभव **$0.00\\text{ V}$** तोकिएको छ।",
      en: "By IUPAC convention, $E^\\circ_{\\text{SHE}} = 0.00\\text{ V}$ at all temperatures.",
    },
  },
  {
    nodeCode: "c12-mat-calculus",
    title: "NEB 12 Bank Math 04: Differential Equation Order & Degree",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "maths", "differential-equations"],
    ne: "अवकल समीकरण $\\left(\\frac{d^2y}{dx^2}\\right)^3 + \\left(\\frac{dy}{dx}\\right)^4 + y = 0$ को क्रम (Order) र घात (Degree) क्रमशः कति हुन् ?",
    en: "Find the **order** and **degree** of $\\left(\\frac{d^2y}{dx^2}\\right)^3 + \\left(\\frac{dy}{dx}\\right)^4 + y = 0$.",
    options: [
      { id: "a", ne: "Order 2, Degree 3", en: "Order 2, Degree 3" },
      { id: "b", ne: "Order 2, Degree 4", en: "Order 2, Degree 4" },
      { id: "c", ne: "Order 3, Degree 2", en: "Order 3, Degree 2" },
      { id: "d", ne: "Order 1, Degree 4", en: "Order 1, Degree 4" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "घात (Degree) उच्चतम अवकलज ($d^2y/dx^2$) को घात ३ हो, $dy/dx$ को ४ होइन।",
        en: "Degree is the power of the HIGHEST-order derivative (3, not 4).",
      },
      c: { ne: "Order र Degree उल्टो नपार्नुहोस्।", en: "Order is 2 (second derivative), degree is 3." },
    },
    explanation: {
      ne: "उच्चतम अवकलज $d^2y/dx^2$ भएकाले **Order = 2** र यसको घात **Degree = 3** हुन्छ।",
      en: "Highest derivative is $d^2y/dx^2$ (order $2$) raised to power $3$ (degree $3$).",
    },
  },
  {
    nodeCode: "c12-phy-modern",
    title: "NEB 12 Bank Phys 06: de Broglie Wavelength Formula",
    difficulty: 5,
    marks: 1,
    tags: ["neb12", "physics", "quantum"],
    ne: "यदि एक इलेक्ट्रोनलाई $V$ भोल्ट विभवान्तरबाट त्वरित (Accelerate) गरिएमा यसको डी-ब्रोग्ली तरङ्गदैर्घ्य ($\\lambda$) कति हुन्छ ?",
    en: "When an electron is accelerated through a potential difference $V$, how does its de Broglie wavelength $\\lambda$ scale?",
    options: [
      { id: "a", ne: "$\\lambda \\propto V$", en: "$\\lambda \\propto V$" },
      {
        id: "b",
        ne: "$\\lambda \\propto \\frac{1}{\\sqrt{V}}$",
        en: "$\\lambda \\propto \\frac{1}{\\sqrt{V}}$",
      },
      { id: "c", ne: "$\\lambda \\propto \\frac{1}{V}$", en: "$\\lambda \\propto \\frac{1}{V}$" },
      { id: "d", ne: "$\\lambda \\propto \\sqrt{V}$", en: "$\\lambda \\propto \\sqrt{V}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "भोल्टेज बढ्दा गतिज ऊर्जा र संवेग बढ्छन्, त्यसैले तरङ्गदैर्घ्य घट्छ।",
        en: "Higher V increases momentum, shortening wavelength.",
      },
      c: {
        ne: "संवेग $p = \\sqrt{2meV}$ भएकाले $1/\\sqrt{V}$ सँग समानुपातिक हुन्छ।",
        en: "p scales with √V, so λ = h/p scales with 1/√V.",
      },
    },
    explanation: {
      ne: "$\\lambda = \\frac{h}{\\sqrt{2meV}} \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$, अर्थात् **$\\lambda \\propto 1/\\sqrt{V}$**।",
      en: "$\\lambda = h/\\sqrt{2meV} \\propto 1/\\sqrt{V}$.",
    },
  },
  {
    nodeCode: "c12-che-organic",
    title: "NEB 12 Bank Chem 06: Cannizzaro Reaction Condition",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "chemistry", "organic"],
    ne: "निम्नमध्ये कुन यौगिकले सान्द्र $NaOH$ सँग **क्यानिजारो (Cannizzaro) अभिक्रिया** दिन्छ ?",
    en: "Which compound undergoes the **Cannizzaro reaction** on heating with concentrated $NaOH$?",
    options: [
      { id: "a", ne: "एसिटाल्डिहाइड ($CH_3CHO$)", en: "Acetaldehyde ($CH_3CHO$)" },
      { id: "b", ne: "एसिटोन ($CH_3COCH_3$)", en: "Acetone ($CH_3COCH_3$)" },
      { id: "c", ne: "प्रोपानाल ($CH_3CH_2CHO$)", en: "Propanal ($CH_3CH_2CHO$)" },
      { id: "d", ne: "बेन्जाल्डिहाइड ($C_6H_5CHO$)", en: "Benzaldehyde ($C_6H_5CHO$)" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$CH_3CHO$ मा $\\alpha$-हाइड्रोजन हुने भएकाले अल्डोल सङ्घनन दिन्छ।",
        en: "CH₃CHO has α-hydrogens, so it undergoes aldol condensation instead.",
      },
      b: {
        ne: "एसिटोनमा ६ वटा $\\alpha$-हाइड्रोजन हुन्छन्, यो किटोन हो।",
        en: "Acetone is a ketone with α-hydrogens and gives aldol reaction.",
      },
    },
    explanation: {
      ne: "$\\alpha$-हाइड्रोजन नभएका एल्डिहाइडहरू ($HCHO, C_6H_5CHO$) ले सान्द्र क्षारसँग असमानुपातन (Disproportionation) गरी अल्कोहल र कार्बोक्सिलिक अम्लको लवण बनाउँछन्।",
      en: "Aldehydes lacking α-hydrogens ($HCHO$, $C_6H_5CHO$) disproportionate into an alcohol and a carboxylate salt.",
    },
  },
];

/** Publishes all 48 NEB Class 11 & 12 difficulty-graded bank questions idempotently. */
export async function seedWave26NebQuestionBank(
  content: ContentService,
  people: StaffPool,
  class11Nodes: Map<string, string>,
  class12Nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedQuestionBank(content, people, class11Nodes, WAVE26_NEB11_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(content, people, class12Nodes, WAVE26_NEB12_QUESTIONS, stats, existingTitles);
}

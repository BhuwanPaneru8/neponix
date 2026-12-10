import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

/**
 * Wave 35 NEB Class 11 STEM Hard Question Bank (24 MCQs: 8 Physics, 8 Chemistry, 8 Mathematics).
 * Difficulty mix: 4 Easy (2), 10 Medium (3), 10 Hard (4-5). Balanced 6a / 6b / 6c / 6d.
 */
export const WAVE35_NEB11_STEM_QUESTIONS: BankQuestionSpec[] = [
  // Physics (8)
  {
    nodeCode: "c11-phy-units-vectors",
    title: "NEB 11 Bank W35 Phy 01: Dimensions of Planck's Constant",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "physics", "dimensions"],
    ne: "प्लाङ्क स्थिराङ्क $h$ को विमीय सूत्र तलकामध्ये कुन भौतिक राशिसँग ठ्याक्कै समान हुन्छ ?",
    en: "The dimensional formula of Planck's constant $h$ is identical to that of:",
    options: [
      { id: "a", ne: "कोणीय संवेग (Angular Momentum)", en: "Angular Momentum" },
      { id: "b", ne: "रेखीय संवेग (Linear Momentum)", en: "Linear Momentum" },
      { id: "c", ne: "शक्ति (Power)", en: "Power" },
      { id: "d", ne: "टर्क (Torque)", en: "Torque" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "रेखीय संवेगको विमा $[MLT^{-1}]$ हुन्छ, जसमा $L^2$ हुँदैन।",
        en: "Linear momentum has dimensions $[MLT^{-1}]$, missing a power of $L$.",
      },
      d: {
        ne: "टर्क $[ML^2T^{-2}]$ ऊर्जा बराबर हुन्छ; $h = E/\\nu$ मा अतिरिक्त $T$ गुणा हुन्छ।",
        en: "Torque has dimensions of energy $[ML^2T^{-2}]$ rather than action $[ML^2T^{-1}]$.",
      },
    },
    explanation: {
      ne: "$h = E/\\nu \\implies [ML^2T^{-2}]/[T^{-1}] = [ML^2T^{-1}]$, जुन कोणीय संवेग $L = mvr$ ($[M][LT^{-1}][L]$) बराबर हुन्छ।",
      en: "$[h] = [E/\\nu] = [ML^2T^{-2}]/[T^{-1}] = [ML^2T^{-1}]$, matching Angular Momentum $[mvr]$.",
    },
  },
  {
    nodeCode: "c11-phy-units-vectors",
    title: "NEB 11 Bank W35 Phy 02: Mass Dimension in [F, V, T] System",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "physics", "dimensional-analysis"],
    ne: "यदि बल $F$, वेग $V$ र समय $T$ लाई आधारभूत (Fundamental) एकाइ मानिएमा **पिण्ड (Mass $M$)** को विमीय सूत्र के हुन्छ ?",
    en: "If Force ($F$), Velocity ($V$), and Time ($T$) are chosen as fundamental quantities, what are the dimensions of **Mass**?",
    options: [
      { id: "a", ne: "$[F V T^{-1}]$", en: "$[F V T^{-1}]$" },
      { id: "b", ne: "$[F V^{-1} T]$", en: "$[F V^{-1} T]$" },
      { id: "c", ne: "$[F V^{-1} T^{-1}]$", en: "$[F V^{-1} T^{-1}]$" },
      { id: "d", ne: "$[F V T]$", en: "$[F V T]$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$F = M \\frac{V}{T} \\implies M = \\frac{FT}{V}$ हुन्छ; घाताङ्क उल्टिएको छ।",
        en: "From $F = M a = M V/T$, solving for $M$ puts $V$ in the denominator and $T$ in the numerator.",
      },
      c: {
        ne: "$[FV^{-1}T^{-1}]$ त $[MT^{-2}]$ बन्छ, पिण्ड होइन।",
        en: "$[FV^{-1}T^{-1}]$ leaves a $T^{-2}$ factor remaining.",
      },
    },
    explanation: {
      ne: "न्युटनीय समीकरण $F = m a = m\\frac{V}{T} \\implies m = \\frac{FT}{V} = [F V^{-1} T^1]$।",
      en: "From $F = m \\frac{V}{T}$, rearranging gives $m = \\frac{F T}{V} = [F V^{-1} T]$.",
    },
  },
  {
    nodeCode: "c11-phy-kinematics",
    title: "NEB 11 Bank W35 Phy 03: Projectile Max Range vs Max Height",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "physics", "projectile"],
    ne: "समान प्रारम्भिक वेगले प्रक्षेपण गरिएको वस्तुले अधिकतम क्षैतिज दुरी $R_{\\max}$ (४५° कोणमा) तय गर्दा प्राप्त अधिकतम उचाइ $H$ सँग के सम्बन्ध हुन्छ ?",
    en: "When a projectile achieves its maximum horizontal range $R_{\\max}$ (at $\\theta = 45^\\circ$), how does $R_{\\max}$ relate to the peak height $H$ attained?",
    options: [
      { id: "a", ne: "$R_{\\max} = 2H$", en: "$R_{\\max} = 2H$" },
      { id: "b", ne: "$R_{\\max} = \\sqrt{2}H$", en: "$R_{\\max} = \\sqrt{2}H$" },
      { id: "c", ne: "$R_{\\max} = 4H$", en: "$R_{\\max} = 4H$" },
      { id: "d", ne: "$R_{\\max} = 8H$", en: "$R_{\\max} = 8H$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "प्रक्षेपण कोण $45^\\circ$ मा $\\tan 45^\\circ = 1$ तर $H = \\frac{R\\tan\\theta}{4}$ सूत्रमा हर ४ ले भाग गर्छ।",
        en: "Recall $H = \\frac{R\\tan\\theta}{4}$; at $\\theta=45^\\circ$, $H = R_{\\max}/4$, not $R_{\\max}/2$.",
      },
      d: {
        ne: "$8H$ दोब्बर अनुमान हो।",
        en: "$8H$ doubles the actual ratio.",
      },
    },
    explanation: {
      ne: "$R_{\\max} = \\frac{u^2}{g}$ र ४५° मा $H = \\frac{u^2\\sin^2 45^\\circ}{2g} = \\frac{u^2}{4g} \\implies R_{\\max} = 4H$।",
      en: "At $45^\\circ$, $H = \\frac{u^2(1/2)}{2g} = \\frac{u^2}{4g}$, while $R_{\\max} = \\frac{u^2}{g} = 4H$.",
    },
  },
  {
    nodeCode: "c11-phy-dynamics",
    title: "NEB 11 Bank W35 Phy 04: Vector Impulse on Elastic Rebound",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "physics", "momentum"],
    ne: "$15\\text{ m/s}$ वेगमा लम्बवत भित्तामा ठोक्किएको $0.2\\text{ kg}$ बल समान $15\\text{ m/s}$ गतिमा फर्कियो भने भित्ताले लगाएको आवेग (Impulse) कति हुन्छ ?",
    en: "A $0.2\\text{ kg}$ ball strikes a rigid wall perpendicularly at $15\\text{ m/s}$ and rebounds at $15\\text{ m/s}$. Find the magnitude of impulse imparted.",
    options: [
      { id: "a", ne: "$0\\text{ N}\\cdot\\text{s}$", en: "$0\\text{ N}\\cdot\\text{s}$" },
      { id: "b", ne: "$3.0\\text{ N}\\cdot\\text{s}$", en: "$3.0\\text{ N}\\cdot\\text{s}$" },
      { id: "c", ne: "$1.5\\text{ N}\\cdot\\text{s}$", en: "$1.5\\text{ N}\\cdot\\text{s}$" },
      { id: "d", ne: "$6.0\\text{ N}\\cdot\\text{s}$", en: "$6.0\\text{ N}\\cdot\\text{s}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "संवेग सदिश राशि भएकोले दिशा उल्टिँदा परिवर्तन $0$ होइन दोब्बर हुन्छ।",
        en: "Momentum is a vector; reversing direction doubles the change rather than canceling it.",
      },
      b: {
        ne: "$0.2 \\times 15 = 3.0$ त केवल प्रारम्भिक संवेग मात्र हो, दिशा परिवर्तन $2mv$ निकाल्नुपर्छ।",
        en: "$3.0$ is only $mv$; normal rebound requires $|\\Delta p| = 2mv$.",
      },
    },
    explanation: {
      ne: "आवेग $|J| = |p_f - p_i| = m|v - (-v)| = 2(0.2)(15) = 6.0\\text{ N}\\cdot\\text{s}$।",
      en: "Since velocity reverses sign, $|\\Delta p| = 2mv = 2(0.2)(15) = 6.0\\text{ N}\\cdot\\text{s}$.",
    },
  },
  {
    nodeCode: "c11-phy-dynamics",
    title: "NEB 11 Bank W35 Phy 05: Frictionless Banked Track Angle",
    difficulty: 5,
    marks: 1,
    tags: ["neb-11", "physics", "circular-motion"],
    ne: "वक्रता त्रिज्या $R = 40\\text{ m}$ भएको घर्षणरहित (Frictionless) सडकमा गाडी $20\\text{ m/s}$ गतिमा सुरक्षित मोडिन आवश्यक बैंकिङ कोण $\\theta$ कति हुनुपर्छ ? ($g = 10\\text{ m/s}^2$)",
    en: "Find the banking angle $\\theta$ needed for a car to turn safely at $20\\text{ m/s}$ on a frictionless circular curve of radius $R = 40\\text{ m}$ ($g = 10\\text{ m/s}^2$).",
    options: [
      { id: "a", ne: "$30^\\circ$", en: "$30^\\circ$" },
      { id: "b", ne: "$45^\\circ$", en: "$45^\\circ$" },
      { id: "c", ne: "$60^\\circ$", en: "$60^\\circ$" },
      { id: "d", ne: "$37^\\circ$", en: "$37^\\circ$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\tan 30^\\circ = 1/\\sqrt{3} \\approx 0.58$ आउँछ, तर यहाँ $\\tan\\theta = 400/400 = 1$ छ।",
        en: "The speed ratio $\\frac{v^2}{Rg} = \\frac{400}{400} = 1$, which does not match $\\tan 30^\\circ$.",
      },
      c: {
        ne: "$60^\\circ$ का लागि $\\tan\\theta = \\sqrt{3} \\approx 1.73$ चाहिन्थ्यो।",
        en: "$\\tan 60^\\circ = \\sqrt{3}$, whereas here $\\tan\\theta = 1$.",
      },
    },
    explanation: {
      ne: "घर्षणरहित बैंकिङ सूत्र $\\tan\\theta = \\frac{v^2}{Rg} = \\frac{20^2}{40\\times 10} = \\frac{400}{400} = 1 \\implies \\theta = 45^\\circ$।",
      en: "Ideal banking gives $\\tan\\theta = \\frac{v^2}{Rg} = \\frac{400}{400} = 1 \\implies \\theta = 45^\\circ$.",
    },
  },
  {
    nodeCode: "c11-phy-work-energy",
    title: "NEB 11 Bank W35 Phy 06: Kinetic Energy Rise from +50% Momentum",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "physics", "energy"],
    ne: "यदि कुनै वस्तुको रेखीय संवेग (Momentum $p$) लाई **$50\\%$** ले बढाइयो भने त्यसको गतिज ऊर्जा (Kinetic Energy) कति प्रतिशतले बढ्छ ?",
    en: "If the linear momentum of a body increases by **$50\\%$**, by what percentage does its kinetic energy increase?",
    options: [
      { id: "a", ne: "$50\\%$", en: "$50\\%$" },
      { id: "b", ne: "$225\\%$", en: "$225\\%$" },
      { id: "c", ne: "$125\\%$", en: "$125\\%$" },
      { id: "d", ne: "$100\\%$", en: "$100\\%$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$K = p^2 / (2m)$ वर्गमा समानुपातिक हुन्छ, रेखीय $p$ मा होइन।",
        en: "Kinetic energy varies with $p^2$, not linearly with $p$.",
      },
      b: {
        ne: "$225\\%$ नयाँ KE को मूल्य ($2.25K$) हो; प्रतिशत **वृद्धि** $225\\% - 100\\% = 125\\%$ हुन्छ।",
        en: "$225\\%$ is the new total value ($2.25 K$); the percentage **increase** is $125\\%$.",
      },
    },
    explanation: {
      ne: "$p' = 1.5 p \\implies K' = (1.5)^2 K = 2.25 K$। वृद्धि $= (2.25 - 1) \\times 100\\% = 125\\%$।",
      en: "Since $K = \\frac{p^2}{2m}$, $p' = 1.5 p \\implies K' = 2.25 K$, a net increase of **$125\\%$**.",
    },
  },
  {
    nodeCode: "c11-phy-heat-optics",
    title: "NEB 11 Bank W35 Phy 07: Focal Length of Lens Immersed in Liquid",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "physics", "geometrical-optics"],
    ne: "हावामा $+20\\text{ cm}$ फोकल लम्बाइ भएको काँच ($\\mu_g = 1.5$) को उत्तल लेन्सलाई अपवर्तनाङ्क $\\mu_l = 1.25$ भएको तरलमा डुबाउँदा नयाँ फोकल लम्बाइ कति हुन्छ ?",
    en: "A glass convex lens ($\\mu_g = 1.5$) has $f = +20\\text{ cm}$ in air. When immersed in a liquid of refractive index $\\mu_l = 1.25$, find its new focal length.",
    options: [
      { id: "a", ne: "$+8\\text{ cm}$", en: "$+8\\text{ cm}$" },
      { id: "b", ne: "$+25\\text{ cm}$", en: "$+25\\text{ cm}$" },
      { id: "c", ne: "$-50\\text{ cm}$", en: "$-50\\text{ cm}$" },
      { id: "d", ne: "$+50\\text{ cm}$", en: "$+50\\text{ cm}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "माध्यमको अपवर्तनाङ्क हावाभन्दा बढी हुँदा लेन्सको क्षमता घट्छ र फोकल लम्बाइ बढ्छ।",
        en: "Lowering the relative index contrast weakens focusing power and increases focal length.",
      },
      c: {
        ne: "$\\mu_l < \\mu_g$ ($1.25 < 1.5$) भएकाले उत्तल लेन्स नै रहन्छ, चिन्ह ऋणात्मक हुँदैन।",
        en: "Since $\\mu_l < \\mu_g$, the lens stays converging (positive $f$).",
      },
    },
    explanation: {
      ne: "$\\frac{f_l}{f_a} = \\frac{\\mu_g - 1}{(\\mu_g/\\mu_l) - 1} = \\frac{1.5 - 1}{(1.5/1.25) - 1} = \\frac{0.5}{0.2} = 2.5 \\implies f_l = 2.5 \\times 20 = +50\\text{ cm}$।",
      en: "From the Lens Maker's formula, $\\frac{f_l}{f_a} = \\frac{1.5 - 1}{1.2 - 1} = 2.5 \\implies f_l = 2.5 \\times 20 = +50\\text{ cm}$.",
    },
  },
  {
    nodeCode: "c11-phy-heat-optics",
    title: "NEB 11 Bank W35 Phy 08: Adiabatic vs Isothermal PV Curve Slope",
    difficulty: 5,
    marks: 1,
    tags: ["neb-11", "physics", "thermodynamics"],
    ne: "आदर्श द्वि-परमाण्विक ग्यास ($\\gamma = 1.4$) का लागि P–V चित्रमा **रुद्धोष्म (Adiabatic) वक्रको ढलान** र **समतापीय (Isothermal) वक्रको ढलान** बीचको अनुपात कति हुन्छ ?",
    en: "For an ideal diatomic gas ($\\gamma = 1.4$), what is the ratio of the **adiabatic slope** to the **isothermal slope** at an intersection on a P–V diagram?",
    options: [
      { id: "a", ne: "$1.4$ (अर्थात् $\\gamma$ गुणा भिरालो)", en: "$1.4$ (steeper by factor $\\gamma$)" },
      { id: "b", ne: "$1.0$ (बराबर ढलान)", en: "$1.0$" },
      { id: "c", ne: "$0.71$ ($1/\\gamma$)", en: "$0.71$ ($1/\\gamma$)" },
      { id: "d", ne: "$\\gamma - 1 = 0.4$", en: "$\\gamma - 1 = 0.4$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "समतापीयमा $PV=k$ तर रुद्धोष्ममा $PV^\\gamma=k$ भएकाले ढलान बराबर हुँदैन।",
        en: "Because $\\gamma > 1$, an adiabatic curve drops noticeably steeper than an isotherm.",
      },
      c: {
        ne: "अनुपात $\\frac{(dP/dV)_{\\text{adia}}}{(dP/dV)_{\\text{iso}}} = \\gamma$ हुन्छ, $1/\\gamma$ होइन।",
        en: "The ratio is $\\gamma$, not $1/\\gamma$.",
      },
    },
    explanation: {
      ne: "समतापीय ढलान $-P/V$ र रुद्धोष्म ढलान $-\\gamma P/V$ हुनाले दुवैको अनुपात **$\\gamma = 1.4$** हुन्छ।",
      en: "Isothermal slope $= -P/V$ and Adiabatic slope $= -\\gamma P/V$, giving ratio $= \\gamma = 1.4$.",
    },
  },

  // Chemistry (8)
  {
    nodeCode: "c11-che-stoichiometry",
    title: "NEB 11 Bank W35 Che 01: Limiting Reagent in Water Synthesis",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "chemistry", "stoichiometry"],
    ne: "$6\\text{ g}$ हाइड्रोजन ($\\text{H}_2$) र $32\\text{ g}$ अक्सिजन ($\\text{O}_2$) बीच प्रतिक्रिया गराउँदा कति ग्राम पानी ($\\text{H}_2\\text{O}$) बन्छ र कुन अभिकर्मक बाँकी रहन्छ ?",
    en: "When $6\\text{ g}$ $\\text{H}_2$ reacts with $32\\text{ g}$ $\\text{O}_2$ ($2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$), what mass of $\\text{H}_2\\text{O}$ forms and which reactant remains in excess?",
    options: [
      {
        id: "a",
        ne: "$38\\text{ g}$ पानी, केही बाँकी नरहने",
        en: "$38\\text{ g}$ $\\text{H}_2\\text{O}$, none left",
      },
      {
        id: "b",
        ne: "$54\\text{ g}$ पानी, $16\\text{ g}$ $\\text{O}_2$ बाँकी",
        en: "$54\\text{ g}$ $\\text{H}_2\\text{O}$, $16\\text{ g}$ $\\text{O}_2$ left",
      },
      {
        id: "c",
        ne: "$36\\text{ g}$ पानी, $2\\text{ g}$ $\\text{H}_2$ बाँकी",
        en: "$36\\text{ g}$ $\\text{H}_2\\text{O}$, $2\\text{ g}$ $\\text{H}_2$ unreacted",
      },
      {
        id: "d",
        ne: "$18\\text{ g}$ पानी, $16\\text{ g}$ $\\text{O}_2$ बाँकी",
        en: "$18\\text{ g}$ $\\text{H}_2\\text{O}$, $16\\text{ g}$ $\\text{O}_2$ left",
      },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "द्रव्यमान संरक्षण भए पनि मोल अनुपात $2:1$ नपुग्दा अतिरिक्त $\\text{H}_2$ प्रयोग हुँदैन।",
        en: "Stoichiometry consumes only $4\\text{ g}$ $\\text{H}_2$ with $32\\text{ g}$ $\\text{O}_2$.",
      },
      b: {
        ne: "$32\\text{ g}$ $\\text{O}_2 = 1\\text{ mol}$ ले जम्मा $2\\text{ mol}$ पानी मात्र दिन सक्छ ($36\\text{ g}$), $54\\text{ g}$ होइन।",
        en: "$\text{O}_2$ ($1\\text{ mol}$) is the limiting reagent and cannot yield $3\\text{ mol}$ ($54\\text{ g}$) of water.",
      },
    },
    explanation: {
      ne: "$\\text{O}_2 = 32/32 = 1\\text{ mol}$ (सीमित अभिकर्मक) ले $2\\text{ mol}$ ($4\\text{ g}$) $\\text{H}_2$ सँग मिलेर $2\\text{ mol}$ ($36\\text{ g}$) $\\text{H}_2\\text{O}$ बनाउँछ र $6 - 4 = 2\\text{ g}$ $\\text{H}_2$ बाँकी रहन्छ।",
      en: "$1\\text{ mol}$ $\\text{O}_2$ limits the reaction to $2\\text{ mol}$ $\\text{H}_2$ ($4\\text{ g}$), forming $2\\text{ mol}$ ($36\\text{ g}$) $\\text{H}_2\\text{O}$ and leaving $2\\text{ g}$ $\\text{H}_2$ unreacted.",
    },
  },
  {
    nodeCode: "c11-che-atomic-bonding",
    title: "NEB 11 Bank W35 Che 02: Radial & Angular Nodes in 3p Orbital",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "chemistry", "atomic-structure"],
    ne: "$3p$ अर्बाइटलमा **त्रिज्यीय नोड (Radial nodes)** र **कोणीय नोड (Angular nodes)** को सङ्ख्या क्रमशः कति-कति हुन्छ ?",
    en: "Find the number of **radial nodes** and **angular nodes** respectively in a $3p$ orbital:",
    options: [
      { id: "a", ne: "$2$ र $1$", en: "$2$ and $1$" },
      { id: "b", ne: "$1$ र $2$", en: "$1$ and $2$" },
      { id: "c", ne: "$3$ र $1$", en: "$3$ and $1$" },
      { id: "d", ne: "$1$ र $1$", en: "$1$ and $1$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "त्रिज्यीय नोड $n - l - 1 = 3 - 1 - 1 = 1$ हुन्छ, $2$ होइन।",
        en: "Radial nodes $= n - l - 1 = 3 - 1 - 1 = 1$, not $2$.",
      },
      b: {
        ne: "$p$-कक्षका लागि $l = 1$ भएकाले कोणीय नोड $1$ मात्र हुन्छ।",
        en: "For a $p$ orbital, angular nodes $= l = 1$.",
      },
    },
    explanation: {
      ne: "$3p$ मा $n=3, l=1$। कोणीय नोड $= l = 1$ र त्रिज्यीय नोड $= n - l - 1 = 3 - 1 - 1 = 1$।",
      en: "For $3p$ ($n=3, l=1$): radial nodes $= n - l - 1 = 1$ and angular nodes $= l = 1$ (total nodes $= n - 1 = 2$).",
    },
  },
  {
    nodeCode: "c11-che-atomic-bonding",
    title: "NEB 11 Bank W35 Che 03: Formal Charge on Central Oxygen of Ozone",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "chemistry", "chemical-bonding"],
    ne: "ओजोन ($\\text{O}_3$: $\\text{O}=\\text{O}-\\text{O}$) को ल्युइस संरचनामा **केन्द्रीय अक्सिजन परमाणु** को औपचारिक चार्ज (Formal Charge) कति हुन्छ ?",
    en: "In the Lewis structure of Ozone ($\\text{O}_3$), what is the **formal charge** on the central oxygen atom?",
    options: [
      { id: "a", ne: "$+1$", en: "$+1$" },
      { id: "b", ne: "$0$", en: "$0$" },
      { id: "c", ne: "$-1$", en: "$-1$" },
      { id: "d", ne: "$+2$", en: "$+2$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "डबल–बन्ध जोडिएको एक छेउको अक्सिजनको मात्र Formal charge $0$ हुन्छ; केन्द्रीय परमाणुमा ३ बन्ध र १ लोन पेयर छ।",
        en: "The doubly-bonded terminal oxygen has $0$ formal charge; central O has 3 bonds + 1 lone pair.",
      },
      c: {
        ne: "एकल–बन्ध जोडिएको छेउको अक्सिजनको Formal charge $-1$ हुन्छ।",
        en: "$-1$ belongs to the singly-bonded terminal oxygen.",
      },
    },
    explanation: {
      ne: "केन्द्रीय $\\text{O}$ मा १ लोन पेयर ($2e^-$) र ३ बन्ध ($6$ बन्डिङ $e^-$): $FC = V - L - \\frac{B}{2} = 6 - 2 - \\frac{6}{2} = +1$।",
      en: "Central oxygen holds $1$ lone pair ($2$) and $3$ bonds ($6$): $FC = 6 - 2 - 6/2 = +1$.",
    },
  },
  {
    nodeCode: "c11-che-periodic-redox",
    title: "NEB 11 Bank W35 Che 04: Chlorine vs Fluorine Electron Affinity",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "chemistry", "periodicity"],
    ne: "आवर्त सारणीमा **सबसे अधिक ऋणात्मक इलेक्ट्रोन गेन एन्थाल्पी (Highest Electron Affinity)** भएको तत्त्व फ्लोरिन नभई क्लोरिन ($\text{Cl}$) किन हो ?",
    en: "Why does **Chlorine ($\text{Cl}$)** have a higher negative electron gain enthalpy (electron affinity) than Fluorine ($\text{F}$)?",
    options: [
      {
        id: "a",
        ne: "क्लोरिनको विद्युत्-ऋणात्मकता फ्लोरिनभन्दा बढी भएकाले",
        en: "Chlorine has higher electronegativity than Fluorine",
      },
      {
        id: "b",
        ne: "फ्लोरिनको सानो $2p$ कक्षमा पहिले नै इलेक्ट्रोन घनत्व उच्च भई भित्रिने इलेक्ट्रोनसँग प्रतिकर्षण हुने हुनाले",
        en: "Compact $2p$ orbitals in Fluorine cause strong inter-electronic repulsion toward incoming electrons",
      },
      { id: "c", ne: "फ्लोरिन ठोस अवस्थामा रहने भएकाले", en: "Fluorine exists as a solid" },
      { id: "d", ne: "क्लोरिनमा $d$-कक्ष पूर्ण भरिएको हुनाले", en: "Chlorine has filled $3d$ orbitals" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "विद्युत्-ऋणात्मकता फ्लोरिन ($4.0$) को सबैभन्दा बढी हो, क्लोरिन ($3.16$) को होइन।",
        en: "Fluorine is still the most electronegative element ($4.0 > 3.16$).",
      },
      c: {
        ne: "फ्लोरिन कोठाको तापक्रममा ग्यास नै हो।",
        en: "Fluorine is a diatomic gas at room temperature.",
      },
    },
    explanation: {
      ne: "$\\text{F}$ को सानो $2p$ कक्षमा कडा प्रतिकर्षण हुने हुँदा ठूलो $3p$ कक्ष भएको **क्लोरिन ($\\text{Cl}$)** ले सहजै इलेक्ट्रोन ग्रहण गर्छ ($\\text{Cl} > \\text{F} > \\text{Br} > \\text{I}$)।",
      en: "Incoming electrons face stronger crowding inside $\\text{F}$'s tiny $2p$ shell than inside $\\text{Cl}$'s roomier $3p$ shell.",
    },
  },
  {
    nodeCode: "c11-che-periodic-redox",
    title: "NEB 11 Bank W35 Che 05: Kp and Kc Relation for Haber Synthesis",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "chemistry", "equilibrium"],
    ne: "ग्यासीय सन्तुलन प्रतिक्रिया $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ का लागि $K_p$ र $K_c$ बीचको सही सम्बन्ध कुन हो ?",
    en: "For the gaseous equilibrium $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$, choose the correct relation between $K_p$ and $K_c$:",
    options: [
      { id: "a", ne: "$K_p = K_c (RT)^2$", en: "$K_p = K_c (RT)^2$" },
      { id: "b", ne: "$K_p = K_c (RT)^{-1}$", en: "$K_p = K_c (RT)^{-1}$" },
      { id: "c", ne: "$K_p = K_c$", en: "$K_p = K_c$" },
      { id: "d", ne: "$K_p = K_c (RT)^{-2}$", en: "$K_p = K_c (RT)^{-2}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "उत्पाद मोल $2$ र अभिकर्मक मोल $1+3=4$ भएकाले $\\Delta n_g = 2 - 4 = -2$ हुन्छ, $+2$ होइन।",
        en: "$\\Delta n_g = n_{\\text{products}} - n_{\\text{reactants}} = 2 - 4 = -2$, not $+2$.",
      },
      c: {
        ne: "$K_p = K_c$ त केवल $\\Delta n_g = 0$ हुँदा मात्र हुन्छ।",
        en: "$K_p = K_c$ only holds when $\\Delta n_g = 0$.",
      },
    },
    explanation: {
      ne: "$\\Delta n_g = 2 - (1 + 3) = -2$ भएकाले $K_p = K_c(RT)^{\\Delta n_g} = K_c(RT)^{-2}$।",
      en: "From $K_p = K_c (RT)^{\\Delta n_g}$ with $\\Delta n_g = 2 - 4 = -2$, we get $K_p = K_c(RT)^{-2}$.",
    },
  },
  {
    nodeCode: "c11-che-inorganic",
    title: "NEB 11 Bank W35 Che 06: Ostwald Nitric Acid Process Catalyst",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "chemistry", "inorganic"],
    ne: "औद्योगिक **ओस्टवाल्ड विधि (Ostwald Process)** बाट नाइट्रिक अम्ल ($\text{HNO}_3$) बनाउँदा $\\text{NH}_3$ को उत्प्रेरित अक्सीकरणमा कुन उत्प्रेरक प्रयोग गरिन्छ ?",
    en: "Which catalyst is used in the **Ostwald process** for oxidizing ammonia ($\\text{NH}_3 \\to \\text{NO}$) during nitric acid manufacture?",
    options: [
      {
        id: "a",
        ne: "प्लाटिनम–रोडियम जाली ($\\text{Pt/Rh}$ gauze)",
        en: "Platinum–Rhodium ($\text{Pt/Rh}$) gauze at ~1100 K",
      },
      {
        id: "b",
        ne: "भ्यानेडियम पेन्टाअक्साइड ($\\text{V}_2\\text{O}_5$)",
        en: "Vanadium pentoxide ($\\text{V}_2\\text{O}_5$)",
      },
      { id: "c", ne: "फलाम + मोलिब्डेनम ($\\text{Fe/Mo}$)", en: "Finely divided Iron with Molybdenum" },
      { id: "d", ne: "निकल ($\text{Ni}$)", en: "Nickel catalyst" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$\\text{V}_2\\text{O}_5$ Contact Process बाट सल्फ्युरिक अम्ल ($\text{H}_2\\text{SO}_4$) बनाउँदा प्रयोग हुन्छ।",
        en: "$\\text{V}_2\\text{O}_5$ is the Contact process catalyst for $\\text{H}_2\\text{SO}_4$.",
      },
      c: {
        ne: "$\\text{Fe/Mo}$ Haber Process बाट एमोनिया उत्पादनमा प्रयोग हुन्छ।",
        en: "$\\text{Fe/Mo}$ catalyzes ammonia synthesis in Haber's process.",
      },
    },
    explanation: {
      ne: "ओस्टवाल्ड विधिमा $4\\text{NH}_3 + 5\\text{O}_2 \\xrightarrow{\\text{Pt/Rh}} 4\\text{NO} + 6\\text{H}_2\\text{O}$ का लागि **$\\text{Pt/Rh}$ जाली** प्रयोग गरिन्छ।",
      en: "Hot **$\\text{Pt/Rh}$ gauze** catalyzes rapid ammonia oxidation to $\\text{NO}$ in the Ostwald process.",
    },
  },
  {
    nodeCode: "c11-che-inorganic",
    title: "NEB 11 Bank W35 Che 07: Why K₂CO₃ Cannot Use Solvay Process",
    difficulty: 5,
    marks: 1,
    tags: ["neb-11", "chemistry", "s-block"],
    ne: "$\\text{Na}_2\\text{CO}_3$ को सट्टा पोटासियम कार्बोनेट (**$\\text{K}_2\\text{CO}_3$**) लाई **सोल्भे अमोनिया–सोडा विधि (Solvay Process)** बाट किन उत्पादन गर्न सकिँदैन ?",
    en: "Why can Potassium Carbonate (**$\\text{K}_2\\text{CO}_3$**) **NOT** be manufactured by the Solvay ammonia–soda process?",
    options: [
      { id: "a", ne: "पोटासियम क्लोराइड पानीमा अघुलनशील हुने भएकाले", en: "KCl is completely insoluble in brine" },
      {
        id: "b",
        ne: "पोटासियम बाइकार्बोनेट ($\\text{KHCO}_3$) पानीमा उच्च घुलनशील भई थिग्रिएर (Precipitate) नछुट्टिने भएकाले",
        en: "$\\text{KHCO}_3$ is too soluble in water to precipitate like $\\text{NaHCO}_3$",
      },
      {
        id: "c",
        ne: "अमोनियाले पोटासियमसँग विस्फोटक यौगिक बनाउने हुनाले",
        en: "Ammonia explodes with aqueous $\\text{K}^+$",
      },
      {
        id: "d",
        ne: "$\\text{KHCO}_3$ तताउँदा विच्छेदन नहुने भएकाले",
        en: "$\\text{KHCO}_3$ never decomposes upon heating",
      },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\text{KCl}$ पानीमा अत्यन्त घुलनशील लवण हो।",
        en: "$\\text{KCl}$ is highly water-soluble.",
      },
      d: {
        ne: "समस्या थिग्रिन (Precipitation) नसक्नु हो, तताएर $\\text{CO}_2$ निकाल्नु होइन।",
        en: "The bottleneck occurs earlier: $\\text{KHCO}_3$ refuses to crystallize out of solution.",
      },
    },
    explanation: {
      ne: "सोल्भे विधिको सफलता चिसो नुनिलो घोलबाट $\\text{NaHCO}_3$ कम घुलनशील भई थिग्रिनुमा निर्भर गर्छ; तर **$\\text{KHCO}_3$ पानीमा धेरै घुलनशील** हुने हुनाले छान्न सकिँदैन।",
      en: "The Solvay process relies on sparing solubility of $\\text{NaHCO}_3$ to precipitate crystals; **$\\text{KHCO}_3$ remains dissolved** in the aqueous brine.",
    },
  },
  {
    nodeCode: "c11-che-organic",
    title: "NEB 11 Bank W35 Che 08: Lassaigne's Nitroprusside Test for Sulphur",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "chemistry", "organic-analysis"],
    ne: "कार्बनिक यौगिकमा सल्फर ($\\text{S}$) को पहिचान गर्न लसाइन (Lassaigne's) सोडियम फ्युजन रसलाई **सोडियम नाइट्रोप्रुसाइड** सँग मिलाउँदा कुन रङ आउँछ ?",
    en: "In Lassaigne's test for sulphur in organic compounds, treating sodium fusion extract with **sodium nitroprusside** produces which color?",
    options: [
      { id: "a", ne: "प्रसियन नीलो (Prussian Blue)", en: "Prussian Blue" },
      { id: "b", ne: "रगत रातो (Blood Red)", en: "Blood Red" },
      {
        id: "c",
        ne: "बैजनी रङ (Violet: $\\text{Na}_4[\\text{Fe(CN)}_5\\text{NOS}]$)",
        en: "Violet color ($\\text{Na}_4[\\text{Fe(CN)}_5\\text{NOS}]$)",
      },
      { id: "d", ne: "पहेंलो अवक्षेप", en: "Canary yellow precipitate" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "Prussian Blue रङ नाइट्रोजन ($\\text{N}$) परीक्षणमा आउँछ।",
        en: "Prussian blue indicates Nitrogen ($\\text{CN}^-$), not Sulphur alone.",
      },
      b: {
        ne: "रगत रातो (Blood red) $\\text{FeCl}_3$ सँग नाइट्रोजन र सल्फर **दुवै** सँगै हुँदा ($\text{SCN}^-$) आउँछ।",
        en: "Blood-red with $\\text{FeCl}_3$ detects both N and S together ($\text{Fe(SCN)}_3$).",
      },
    },
    explanation: {
      ne: "$\\text{S}^{2-} + [\\text{Fe(CN)}_5\\text{NO}]^{2-} \\to [\\text{Fe(CN)}_5\\text{NOS}]^{4-}$ ले गाढा **बैजनी रङ (Violet)** दिन्छ।",
      en: "Sulphide ions combine with nitroprusside to yield the characteristic **violet** complex $[\\text{Fe(CN)}_5\\text{NOS}]^{4-}$.",
    },
  },

  // Mathematics (8)
  {
    nodeCode: "c11-mat-algebra",
    title: "NEB 11 Bank W35 Mat 01: Proper Subsets Count of a 4-Element Set",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "maths", "sets"],
    ne: "यदि समूह $A = \\{1, 2, 3, 4\\}$ मा ४ वटा सदस्य छन् भने यसका **उचित उपसमूहहरू (Proper Subsets)** को सङ्ख्या कति हुन्छ ?",
    en: "If set $A = \\{1, 2, 3, 4\\}$ contains $4$ elements, how many **proper subsets** does $A$ have?",
    options: [
      { id: "a", ne: "$15$", en: "$15$" },
      { id: "b", ne: "$16$", en: "$16$" },
      { id: "c", ne: "$14$", en: "$14$" },
      { id: "d", ne: "$8$", en: "$8$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$16 = 2^4$ जम्मा उपसमूह सङ्ख्या हो; उचित उपसमूहमा $A$ स्वयम् नपर्ने हुँदा १ घटाउनुपर्छ।",
        en: "$2^4 = 16$ counts all subsets including $A$ itself; subtract $1$ for proper subsets.",
      },
      c: {
        ne: "रिक्त समूह $\\emptyset$ उचित उपसमूहमा गनिन्छ ($2^4 - 1 = 15$, $14$ होइन)।",
        en: "The empty set $\\emptyset$ is a valid proper subset of a non-empty set.",
      },
    },
    explanation: {
      ne: "कुल उपसमूह $2^4 = 16$ बाट $A$ आफैँलाई घटाउँदा उचित उपसमूह $= 2^4 - 1 = 15$।",
      en: "Number of proper subsets of an $n$-element set $= 2^n - 1 = 2^4 - 1 = 15$.",
    },
  },
  {
    nodeCode: "c11-mat-algebra",
    title: "NEB 11 Bank W35 Mat 02: Cube Roots of Unity Value",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "maths", "complex-numbers"],
    ne: "यदि $\\omega$ एकाइको काल्पनिक घनमूल (Cube root of unity) हो भने $(1 + \\omega - \\omega^2)^6$ को मान कति हुन्छ ?",
    en: "If $\\omega$ is a complex cube root of unity, evaluate $(1 + \\omega - \\omega^2)^6$.",
    options: [
      { id: "a", ne: "$-64$", en: "$-64$" },
      { id: "b", ne: "$64$", en: "$64$" },
      { id: "c", ne: "$64\\omega$", en: "$64\\omega$" },
      { id: "d", ne: "$32$", en: "$32$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$(-2)^6 = +64$ जोड घाताङ्कले धनात्मक बनाउँछ र $\\omega^{12} = (\\omega^3)^4 = 1$ हुन्छ।",
        en: "Even exponent $6$ makes $(-2)^6 = +64$, and $\\omega^{12} = 1$.",
      },
      c: {
        ne: "$\\omega^{12} = 1$ हुने हुँदा अन्तिम उत्तर वास्तविक सङ्ख्या $64$ आउँछ।",
        en: "Since $12$ is divisible by $3$, $\\omega^{12} = 1$.",
      },
    },
    explanation: {
      ne: "$1 + \\omega = -\\omega^2 \\implies (-\\omega^2 - \\omega^2)^6 = (-2\\omega^2)^6 = 64\\omega^{12} = 64(1) = 64$।",
      en: "Using $1 + \\omega = -\\omega^2$: $(-2\\omega^2)^6 = 64\\omega^{12} = 64(\\omega^3)^4 = 64$.",
    },
  },
  {
    nodeCode: "c11-mat-trig-geo",
    title: "NEB 11 Bank W35 Mat 03: General Solution of Trigonometric Sine",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "maths", "trigonometry"],
    ne: "त्रिकोणमितीय समीकरण $\\sin\\theta = \\frac{1}{2}$ को व्यापक हल (General solution) के हो ?",
    en: "Find the general solution of $\\sin\\theta = \\frac{1}{2}$ ($n \\in \\mathbb{Z}$).",
    options: [
      {
        id: "a",
        ne: "$\\theta = 2n\\pi \\pm \\frac{\\pi}{6}$",
        en: "$\\theta = 2n\\pi \\pm \\frac{\\pi}{6}$",
      },
      { id: "b", ne: "$\\theta = n\\pi + \\frac{\\pi}{6}$", en: "$\\theta = n\\pi + \\frac{\\pi}{6}$" },
      {
        id: "c",
        ne: "$\\theta = n\\pi + (-1)^n \\frac{\\pi}{6}$",
        en: "$\\theta = n\\pi + (-1)^n \\frac{\\pi}{6}$",
      },
      {
        id: "d",
        ne: "$\\theta = n\\pi + (-1)^n \\frac{\\pi}{3}$",
        en: "$\\theta = n\\pi + (-1)^n \\frac{\\pi}{3}$",
      },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$2n\\pi \\pm \\alpha$ त $\\cos\\theta = \\cos\\alpha$ को व्यापक सूत्र हो।",
        en: "$2n\\pi \\pm \\alpha$ is the general solution for $\\cos\\theta = \\cos\\alpha$.",
      },
      b: {
        ne: "$n\\pi + \\alpha$ त $\\tan\\theta = \\tan\\alpha$ का लागि हो।",
        en: "$n\\pi + \\alpha$ belongs to $\\tan\\theta$.",
      },
    },
    explanation: {
      ne: "$\\sin\\theta = \\sin(\\pi/6)$ को व्यापक हल $\\theta = n\\pi + (-1)^n \\frac{\\pi}{6}$ ($n\\in\\mathbb{Z}$) हुन्छ।",
      en: "$\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n\\alpha$ with principal angle $\\alpha = \\frac{\\pi}{6}$.",
    },
  },
  {
    nodeCode: "c11-mat-trig-geo",
    title: "NEB 11 Bank W35 Mat 04: Angle Between Pair of Homogeneous Lines",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "maths", "pair-of-lines"],
    ne: "सरल रेखाहरूको जोडी $x^2 - 5xy + 6y^2 = 0$ बीचको न्यून कोण $\\theta$ कति हुन्छ ?",
    en: "Find the acute angle $\\theta$ between the pair of lines $x^2 - 5xy + 6y^2 = 0$.",
    options: [
      { id: "a", ne: "$\\tan^{-1}(1)$ ($45^\\circ$)", en: "$45^\\circ$" },
      { id: "b", ne: "$\\tan^{-1}(5/7)$", en: "$\\tan^{-1}(5/7)$" },
      { id: "c", ne: "$\\tan^{-1}(1/5)$", en: "$\\tan^{-1}(1/5)$" },
      { id: "d", ne: "$\\tan^{-1}(1/7)$", en: "$\\tan^{-1}(1/7)$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$45^\\circ$ हुन $a+b = 2\\sqrt{h^2-ab}$ बराबर हुनुपर्थ्यो; यहाँ $a+b=7$ र $2\\sqrt{1/4}=1$ छ।",
        en: "$\\tan\\theta = \\frac{2\\sqrt{h^2-ab}}{a+b} = \\frac{1}{7} \\neq 1$.",
      },
      b: {
        ne: "$h^2 - ab = 25/4 - 6 = 1/4$ हुन्छ, अतः वर्गमूल $\\frac{1}{2}$ मात्र आउँछ।",
        en: "$h^2 - ab = \\frac{25}{4} - 6 = \\frac{1}{4}$, so numerator is $2(1/2) = 1$, not $5$.",
      },
    },
    explanation: {
      ne: "$a=1, 2h=-5, b=6$: $\\tan\\theta = \\left|\\frac{2\\sqrt{(5/2)^2 - 6}}{1 + 6}\\right| = \\frac{2(1/2)}{7} = \\frac{1}{7} \\implies \\theta = \\tan^{-1}(1/7)$।",
      en: "Factoring gives $(x-2y)(x-3y)=0$ ($m_1=1/2, m_2=1/3$); $\\tan\\theta = \\frac{1/2 - 1/3}{1 + 1/6} = \\frac{1}{7}$.",
    },
  },
  {
    nodeCode: "c11-mat-vectors-stats",
    title: "NEB 11 Bank W35 Mat 05: Linear Scaling Effect on Standard Deviation",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "maths", "statistics"],
    ne: "कुनै तथ्याङ्क समूहको विचलन वर्ग (Variance $\\sigma^2$) = **$9$** छ। यदि हरेक अङ्कलाई **$-2$ ले गुणन गरी $5$ जोडियो** भने नयाँ **मानक विचलन (Standard Deviation)** कति हुन्छ ?",
    en: "A dataset has Variance $= 9$. If every value $x_i$ is transformed to $y_i = -2x_i + 5$, what is the new **Standard Deviation**?",
    options: [
      { id: "a", ne: "$-6$", en: "$-6$" },
      { id: "b", ne: "$11$", en: "$11$" },
      { id: "c", ne: "$36$", en: "$36$" },
      { id: "d", ne: "$6$", en: "$6$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "मानक विचलन कहिल्यै ऋणात्मक हुँदैन; मापाङ्क $|-2| = 2$ लिइन्छ।",
        en: "Standard deviation is non-negative: multiply by $|-2| = +2$.",
      },
      c: {
        ne: "$36$ त नयाँ **Variance** ($\\sigma_y^2 = 4\\times 9$) हो; मानक विचलन $\\sqrt{36} = 6$ हुन्छ।",
        en: "$36$ is the new Variance; take its square root for Standard Deviation.",
      },
    },
    explanation: {
      ne: "पुरानो $\\sigma_x = \\sqrt{9} = 3$। स्थानान्तरण $+5$ ले फैलावट बदल्दैन, अतः $\\sigma_y = |-2|\\sigma_x = 2 \\times 3 = 6$।",
      en: "Shifting by $+5$ leaves spread unchanged; scaling multiplies SD by $|-2|$: $\\sigma_y = 2\\sqrt{9} = 6$.",
    },
  },
  {
    nodeCode: "c11-mat-vectors-stats",
    title: "NEB 11 Bank W35 Mat 06: Coplanarity via Scalar Triple Product",
    difficulty: 5,
    marks: 1,
    tags: ["neb-11", "maths", "vectors"],
    ne: "तीन सदिशहरू $\\vec{a} = \\hat{i} + \\hat{j}$, $\\vec{b} = \\hat{j} + \\hat{k}$ र $\\vec{c} = \\lambda\\hat{i} + 2\\hat{j} + \\hat{k}$ एउटै समतल (**Coplanar**) मा परेमा $\\lambda$ को मान कति हुन्छ ?",
    en: "For what value of $\\lambda$ are the vectors $\\vec{a} = \\hat{i} + \\hat{j}$, $\\vec{b} = \\hat{j} + \\hat{k}$, and $\\vec{c} = \\lambda\\hat{i} + 2\\hat{j} + \\hat{k}$ **coplanar**?",
    options: [
      { id: "a", ne: "$0$", en: "$0$" },
      { id: "b", ne: "$2$", en: "$2$" },
      { id: "c", ne: "$1$", en: "$1$" },
      { id: "d", ne: "$-1$", en: "$-1$" },
    ],
    correct: "c",
    whyWrong: {
      b: {
        ne: "डिटरमिनेन्ट विस्तार गर्दा $-1 + \\lambda = 0 \\implies \\lambda = 1$ हुन्छ, $2$ होइन।",
        en: "Setting the $3\\times 3$ scalar triple product determinant to $0$ yields $-1 + \\lambda = 0$.",
      },
      d: {
        ne: "$\\lambda = -1$ राख्दा $[\\vec{a}\\ \\vec{b}\\ \\vec{c}] = -2 \\neq 0$ हुन्छ।",
        en: "$\\lambda = -1$ gives determinant $-2 \\neq 0$.",
      },
    },
    explanation: {
      ne: "$\\begin{vmatrix}1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ \\lambda & 2 & 1\\end{vmatrix} = 1(1-2) - 1(0-\\lambda) = \\lambda - 1 = 0 \\implies \\lambda = 1$ (जहाँ $\\vec{c} = \\vec{a}+\\vec{b}$)।",
      en: "Coplanarity demands determinant $= 0 \\implies \\lambda - 1 = 0 \\implies \\lambda = 1$ (notice $\\vec{c} = \\vec{a} + \\vec{b}$).",
    },
  },
  {
    nodeCode: "c11-mat-calculus",
    title: "NEB 11 Bank W35 Mat 07: Derivative of ln(sec x + tan x)",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "maths", "derivatives"],
    ne: "$\\frac{d}{dx}\\left[\\ln(\\sec x + \\tan x)\\right]$ बराबर के हुन्छ ?",
    en: "Compute the derivative $\\frac{d}{dx}\\left[\\ln(\\sec x + \\tan x)\\right]$.",
    options: [
      { id: "a", ne: "$\\tan x$", en: "$\\tan x$" },
      { id: "b", ne: "$\\sec x$", en: "$\\sec x$" },
      { id: "c", ne: "$\\csc x$", en: "$\\csc x$" },
      { id: "d", ne: "$\\sec x \\tan x$", en: "$\\sec x \\tan x$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\tan x$ त $\\ln(\\sec x)$ को अवकलन हो।",
        en: "$\\tan x$ is the derivative of $\\ln(\\sec x)$.",
      },
      d: {
        ne: "अंशमा रहेको $\\sec x(\\tan x + \\sec x)$ बाट हर को $(\\sec x + \\tan x)$ काटिने हुँदा केवल $\\sec x$ बाँकी रहन्छ।",
        en: "The common $(\\sec x + \\tan x)$ factor cancels out between numerator and denominator.",
      },
    },
    explanation: {
      ne: "$\\frac{\\sec x\\tan x + \\sec^2 x}{\\sec x + \\tan x} = \\frac{\\sec x(\\tan x + \\sec x)}{\\sec x + \\tan x} = \\sec x$।",
      en: "Chain rule gives $\\frac{\\sec x\\tan x + \\sec^2 x}{\\sec x + \\tan x} = \\sec x$.",
    },
  },
  {
    nodeCode: "c11-mat-calculus",
    title: "NEB 11 Bank W35 Mat 08: Removable Discontinuity Limit",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "maths", "limits"],
    ne: "सीमा $\\lim_{x\\to 2} \\frac{x^2 - 4}{x - 2}$ को मान कति हुन्छ ?",
    en: "Evaluate the limit $\\lim_{x\\to 2} \\frac{x^2 - 4}{x - 2}$.",
    options: [
      { id: "a", ne: "$4$", en: "$4$" },
      { id: "b", ne: "$0$", en: "$0$" },
      { id: "c", ne: "$2$", en: "$2$" },
      { id: "d", ne: "$\\infty$", en: "$\\infty$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$0/0$ अनिर्णय रूप हो; खण्डीकरण नगरी शून्य लेख्न मिल्दैन।",
        en: "$0/0$ is indeterminate; cancel $(x-2)$ first before substituting $x=2$.",
      },
      c: {
        ne: "काटेपछि $(x+2)$ मा $x=2$ राख्दा $2+2 = 4$ हुन्छ।",
        en: "Evaluating $x+2$ at $x=2$ gives $4$, not $2$.",
      },
    },
    explanation: {
      ne: "$\\frac{(x-2)(x+2)}{x-2} = x+2 \\to 2+2 = 4$।",
      en: "Factoring cancels $(x-2)$, leaving $\\lim_{x\\to 2}(x+2) = 4$.",
    },
  },
];

/**
 * Wave 35 NEB Class 12 STEM Hard Question Bank (24 MCQs: 8 Physics, 8 Chemistry, 8 Mathematics).
 * Difficulty mix: 4 Easy (2), 10 Medium (3), 10 Hard (4-5). Balanced 6a / 6b / 6c / 6d.
 */
export const WAVE35_NEB12_STEM_QUESTIONS: BankQuestionSpec[] = [
  // Physics (8)
  {
    nodeCode: "c12-phy-mechanics",
    title: "NEB 12 Bank W35 Phy 01: SI Unit of Coefficient of Viscosity",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "physics", "fluid-mechanics"],
    ne: "श्यानता गुणांक (Coefficient of Viscosity $\\eta$) को मानक **SI एकाइ** कुन हो ?",
    en: "What is the standard **SI unit** of Coefficient of Viscosity ($\\eta$)?",
    options: [
      {
        id: "a",
        ne: "$\\text{N}\\cdot\\text{s}\\cdot\\text{m}^{-2}$ ($\\text{Pa}\\cdot\\text{s}$)",
        en: "$\\text{N}\\cdot\\text{s}\\cdot\\text{m}^{-2}$ ($\\text{Pa}\\cdot\\text{s}$)",
      },
      {
        id: "b",
        ne: "$\\text{N}\\cdot\\text{m}^{-1}$ (सतह तनाव एकाइ)",
        en: "$\\text{N}\\cdot\\text{m}^{-1}$",
      },
      {
        id: "c",
        ne: "Poise ($\\text{dyne}\\cdot\\text{s}\\cdot\\text{cm}^{-2}$, CGS एकाइ)",
        en: "Poise (CGS)",
      },
      { id: "d", ne: "$\\text{J}\\cdot\\text{s}$", en: "$\\text{J}\\cdot\\text{s}$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$\\text{N/m}$ सतह तनाव (Surface Tension) को SI एकाइ हो।",
        en: "$\\text{N/m}$ is the SI unit of Surface Tension.",
      },
      c: {
        ne: "Poise CGS एकाइ हो ($1\\text{ Pa}\\cdot\\text{s} = 10\\text{ Poise}$)।",
        en: "Poise is the CGS unit; SI requires $\\text{Pa}\\cdot\\text{s}$ ($\\text{N}\\cdot\\text{s}/\\text{m}^2$).",
      },
    },
    explanation: {
      ne: "न्युटनीय श्यानता नियम $\\eta = \\frac{F}{A(dv/dy)}$ बाट $\\frac{\\text{N}}{\\text{m}^2\\cdot\\text{s}^{-1}} = \\text{N}\\cdot\\text{s}\\cdot\\text{m}^{-2}$ ($\\text{Pa}\\cdot\\text{s}$)।",
      en: "From $F = \\eta A \\frac{dv}{dy}$, SI unit is $\\text{N}\\cdot\\text{m}^{-2}\\cdot\\text{s} = \\text{Pa}\\cdot\\text{s}$.",
    },
  },
  {
    nodeCode: "c12-phy-mechanics",
    title: "NEB 12 Bank W35 Phy 02: Rotational KE on Contracting Moment of Inertia",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "physics", "angular-momentum"],
    ne: "बाह्य टर्क शून्य हुँदा घुमिरहेको बरफ–नर्तकीले हात भित्र तानेर आफ्नो जडत्व आघूर्ण ($I$) **आधा** बनाउँछिन् भने उनको घुमाइ गतिज ऊर्जा ($K_{\\text{rot}}$) कति हुन्छ ?",
    en: "With zero external torque, a spinning ice skater pulls her arms inward, halving her moment of inertia ($I$). What happens to her rotational kinetic energy?",
    options: [
      { id: "a", ne: "अपरिवर्तित रहन्छ", en: "Remains unchanged" },
      { id: "b", ne: "दोब्बर ($2\\times$) हुन्छ", en: "Doubles ($2\\times$)" },
      { id: "c", ne: "चार गुणा ($4\\times$) हुन्छ", en: "Quadruples ($4\\times$)" },
      { id: "d", ne: "आधा हुन्छ", en: "Halves" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "कोणीय संवेग $L = I\\omega$ अचर रहन्छ, तर भित्री मांसपेशी कार्यले गतिज ऊर्जा बढाउँछ।",
        en: "Angular momentum $L$ stays conserved, NOT kinetic energy (internal work increases KE).",
      },
      c: {
        ne: "$K = \\frac{L^2}{2I}$ मा $I$ आधा हुँदा $K$ ठ्याक्कै $2$ गुणा मात्र बढ्छ, $4$ गुणा होइन।",
        en: "Since $K = \\frac{L^2}{2I}$ and $L$ is constant, halving $I$ multiplies $K$ by $2$, not $4$.",
      },
    },
    explanation: {
      ne: "$L = I\\omega$ स्थिर रहँदा $K = \\frac{L^2}{2I} \\propto \\frac{1}{I}$ हुन्छ; अतः $I$ आधा भए $K$ **दोब्बर** हुन्छ।",
      en: "With $L$ constant, $K = \\frac{L^2}{2I}$ varies inversely with $I$, so $I \\to I/2$ doubles kinetic energy.",
    },
  },
  {
    nodeCode: "c12-phy-thermo-waves",
    title: "NEB 12 Bank W35 Phy 03: Doppler Effect Moving Siren Frequency",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "physics", "doppler"],
    ne: "$300\\text{ Hz}$ आवृत्तिको साइरन बजाउँदै $30\\text{ m/s}$ वेगमा स्थिर श्रोतातर्फ आइरहेको एम्बुलेन्सको सुनिएको आवृत्ति कति हुन्छ ? (ध्वनि वेग $v = 330\\text{ m/s}$)",
    en: "An ambulance emitting a $300\\text{ Hz}$ siren moves toward a stationary listener at $30\\text{ m/s}$. Find the observed frequency (speed of sound $= 330\\text{ m/s}$).",
    options: [
      { id: "a", ne: "$275\\text{ Hz}$", en: "$275\\text{ Hz}$" },
      { id: "b", ne: "$327.3\\text{ Hz}$", en: "$327.3\\text{ Hz}$" },
      { id: "c", ne: "$330\\text{ Hz}$", en: "$330\\text{ Hz}$" },
      { id: "d", ne: "$360\\text{ Hz}$", en: "$360\\text{ Hz}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "स्रोत नजिक आउँदा आवृत्ति बढ्छ, घट्दैन ($330/360$ टाढा जाँदा आउँछ)।",
        en: "Approach raises pitch; $275\\text{ Hz}$ corresponds to the source moving away.",
      },
      b: {
        ne: "$300\\times \\frac{360}{330}$ श्रोता आउँदा लाग्छ; स्रोत आउँदा हरमा $v - v_s$ घट्छ।",
        en: "Moving source alters the denominator ($v - v_s$), not the numerator.",
      },
    },
    explanation: {
      ne: "$f' = f \\left(\\frac{v}{v - v_s}\\right) = 300 \\times \\frac{330}{330 - 30} = 300 \\times \\frac{330}{300} = 330\\text{ Hz}$।",
      en: "By Doppler's law, $f' = 300 \\cdot \\frac{330}{330 - 30} = 330\\text{ Hz}$.",
    },
  },
  {
    nodeCode: "c12-phy-thermo-waves",
    title: "NEB 12 Bank W35 Phy 04: Closed vs Open Organ Pipe Overtone Ratio",
    difficulty: 5,
    marks: 1,
    tags: ["neb-12", "physics", "organ-pipe"],
    ne: "समान लम्बाइ $L$ भएका एक बन्द अर्गन पाइपको **दोस्रो अधिसुर (2nd Overtone = 5th Harmonic)** र खुला अर्गन पाइपको **पहिलो अधिसुर (1st Overtone = 2nd Harmonic)** आवृत्तिको अनुपात कति हुन्छ ?",
    en: "For two organ pipes of equal length $L$, find the frequency ratio of the **2nd overtone of a closed pipe** to the **1st overtone of an open pipe**:",
    options: [
      { id: "a", ne: "$5 : 2$", en: "$5 : 2$" },
      { id: "b", ne: "$3 : 2$", en: "$3 : 2$" },
      { id: "c", ne: "$3 : 4$", en: "$3 : 4$" },
      { id: "d", ne: "$5 : 4$", en: "$5 : 4$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "खुला पाइपको आधारभूत $v/2L$ भए पनि पहिलो अधिसुर $2(v/2L) = v/L$ हुन्छ, अतः अनुपात $(5/4) : 1 = 5:4$।",
        en: "An open pipe's 1st overtone is $2\\left(\\frac{v}{2L}\\right) = \\frac{v}{L}$, giving $\\frac{5v/4L}{v/L} = 5:4$.",
      },
      c: {
        ne: "$3:4$ त बन्द पाइपको पहिलो अधिसुर ($3v/4L$) र खुलाको पहिलो अधिसुर बीचको अनुपात हो।",
        en: "Closed pipe 2nd overtone uses the $5$th harmonic ($5v/4L$), since even harmonics vanish.",
      },
    },
    explanation: {
      ne: "बन्द पाइपका हार्मोनिक विषम ($1, 3, 5$) हुनाले २nd overtone $= \\frac{5v}{4L}$। खुलाको १st overtone $= \\frac{2v}{2L} = \\frac{v}{L}$। अनुपात $= \\frac{5/4}{1} = 5 : 4$।",
      en: "Closed 2nd overtone $= \\frac{5v}{4L}$ and Open 1st overtone $= \\frac{2v}{2L} = \\frac{v}{L}$; ratio $= 5 : 4$.",
    },
  },
  {
    nodeCode: "c12-phy-em-ac",
    title: "NEB 12 Bank W35 Phy 05: Series LCR AC Resonance Power Factor",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "physics", "ac-circuits"],
    ne: "श्रेणीक्रम LCR प्रत्यावर्ती परिपथ **अनुनाद (Resonance)** अवस्थामा पुग्दा ($X_L = X_C$), परिपथको प्रतिबाधा ($Z$) र पावर फ्याक्टर ($\\cos\\phi$) क्रमशः कति हुन्छन् ?",
    en: "At series LCR **resonance** ($X_L = X_C$), what are the circuit's total impedance ($Z$) and power factor ($\\cos\\phi$)?",
    options: [
      {
        id: "a",
        ne: "$Z = \\sqrt{R^2 + X_L^2},\\ \\cos\\phi = 0$",
        en: "$Z = \\sqrt{R^2 + X_L^2},\\ \\cos\\phi = 0$",
      },
      {
        id: "b",
        ne: "$Z = R$ (न्यूनतम), $\\cos\\phi = 1$ (अधिकतम)",
        en: "$Z = R$ (minimum), $\\cos\\phi = 1$ (maximum)",
      },
      { id: "c", ne: "$Z = 0,\\ \\cos\\phi = 1$", en: "$Z = 0,\\ \\cos\\phi = 1$" },
      { id: "d", ne: "$Z = R,\\ \\cos\\phi = 0.5$", en: "$Z = R,\\ \\cos\\phi = 0.5$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "अनुनादमा $X_L - X_C = 0$ भई प्रतिबाधा केवल शुद्ध प्रतिरोध $R$ बराबर मात्र बाँकी रहन्छ।",
        en: "Inductive and capacitive reactances cancel exactly at resonance.",
      },
      c: {
        ne: "परिपथमा प्रतिरोध $R$ रहँदासम्म प्रतिबाधा $R$ बराबर नै रहन्छ, शून्य हुँदैन।",
        en: "Resistance $R$ keeps minimum impedance at $Z = R$, never $0$.",
      },
    },
    explanation: {
      ne: "$X_L = X_C$ हुँदा $Z = \\sqrt{R^2 + (X_L - X_C)^2} = R$ (धारा अधिकतम) र $\\cos\\phi = R/Z = 1$ हुन्छ।",
      en: "At resonance $X_L = X_C$, impedance reaches its minimum $Z = R$, current peaks, and phase angle $\\phi = 0 \\implies \\cos\\phi = 1$.",
    },
  },
  {
    nodeCode: "c12-phy-em-ac",
    title: "NEB 12 Bank W35 Phy 06: Galvanometer Shunt Calculation",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "physics", "instruments"],
    ne: "$20\\,\\Omega$ प्रतिरोध र $5\\text{ mA}$ पूर्ण–विक्षेपण धारा भएको ग्याल्भानोमिटरलाई **$5\\text{ A}$** सम्म नाप्ने एमिटरमा रूपान्तरण गर्न समानान्तरमा जोडिने शन्ट प्रतिरोध ($S$) लगभग कति हुनुपर्छ ?",
    en: "A galvanometer ($R_g = 20\\,\\Omega$, $I_g = 5\\text{ mA}$) is converted into an ammeter reading up to $5\\text{ A}$. Calculate the approximate parallel shunt $S$.",
    options: [
      { id: "a", ne: "$2.0\\,\\Omega$", en: "$2.0\\,\\Omega$" },
      { id: "b", ne: "$0.20\\,\\Omega$", en: "$0.20\\,\\Omega$" },
      { id: "c", ne: "$0.02\\,\\Omega$", en: "$0.02\\,\\Omega$" },
      { id: "d", ne: "$20{,}000\\,\\Omega$ श्रेणीक्रममा", en: "$20{,}000\\,\\Omega$ in series" },
    ],
    correct: "c",
    whyWrong: {
      b: {
        ne: "$0.005 \\times 20 = 0.1$ लाई $5$ ले भाग गर्दा $0.02\\,\\Omega$ आउँछ, $0.20$ दशमलव स्थान त्रुटि हो।",
        en: "$(0.005 \\times 20) / 4.995 \\approx 0.02\\,\\Omega$, not $0.20\\,\\Omega$.",
      },
      d: {
        ne: "श्रेणीक्रममा उच्च प्रतिरोध जोड्दा भोल्टमिटर बन्छ, एमिटर होइन।",
        en: "High series resistance converts a galvanometer into a voltmeter, not an ammeter.",
      },
    },
    explanation: {
      ne: "$S = \\frac{I_g R_g}{I - I_g} = \\frac{0.005 \\times 20}{5 - 0.005} = \\frac{0.1}{4.995} \\approx 0.02\\,\\Omega$।",
      en: "Shunt $S = \\frac{I_g R_g}{I - I_g} = \\frac{5\\times 10^{-3}\\times 20}{4.995} \\approx 0.02\\,\\Omega$.",
    },
  },
  {
    nodeCode: "c12-phy-modern",
    title: "NEB 12 Bank W35 Phy 07: Bragg's First-Order X-Ray Angle",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "physics", "xray-diffraction"],
    ne: "अन्तर–समतल दुरी $d = 1.5\\text{ \\AA}$ भएको क्रिस्टलमा $\\lambda = 1.5\\text{ \\AA}$ को X-ray पहिलो क्रम ($n=1$) मा विवर्तन हुँदा **ग्लेन्सिङ कोण ($\\theta$)** कति हुन्छ ?",
    en: "X-rays of wavelength $\\lambda = 1.5\\text{ \\AA}$ undergo first-order ($n=1$) Bragg reflection from crystal planes spaced at $d = 1.5\\text{ \\AA}$. Find the glancing angle $\\theta$.",
    options: [
      { id: "a", ne: "$45^\\circ$", en: "$45^\\circ$" },
      { id: "b", ne: "$60^\\circ$", en: "$60^\\circ$" },
      { id: "c", ne: "$90^\\circ$", en: "$90^\\circ$" },
      { id: "d", ne: "$30^\\circ$", en: "$30^\\circ$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "ब्राग समीकरण $2d\\sin\\theta = n\\lambda$ मा $2$ गुणक आउँछ; त्यसैले $\\sin\\theta = 1/2$ आउँछ।",
        en: "Remember factor $2$ in $2d\\sin\\theta = n\\lambda$, yielding $\\sin\\theta = 1/2$.",
      },
      c: {
        ne: "$90^\\circ$ त $\\lambda = 2d$ ($3.0\\text{ \\AA}$) हुँदा आउँछ।",
        en: "$90^\\circ$ occurs only when $\\lambda = 2d$.",
      },
    },
    explanation: {
      ne: "$2d\\sin\\theta = n\\lambda \\implies 2(1.5)\\sin\\theta = 1(1.5) \\implies \\sin\\theta = \\frac{1}{2} \\implies \\theta = 30^\\circ$।",
      en: "From $2d\\sin\\theta = n\\lambda$, $\\sin\\theta = \\frac{1 \\times 1.5}{2 \\times 1.5} = \\frac{1}{2} \\implies \\theta = 30^\\circ$.",
    },
  },
  {
    nodeCode: "c12-phy-modern",
    title: "NEB 12 Bank W35 Phy 08: Bohr Orbit de Broglie Wavelength Scaling",
    difficulty: 5,
    marks: 1,
    tags: ["neb-12", "physics", "bohr-model"],
    ne: "हाइड्रोजन परमाणुको बोहर मोडलमा तेस्रो कक्ष ($n=3$) र पहिलो कक्ष ($n=1$) मा परिक्रमा गर्ने इलेक्ट्रोनको **डी–ब्रोग्ली तरङ्ग लम्बाइ ($\\lambda_3 : \\lambda_1$)** को अनुपात कति हुन्छ ?",
    en: "In the Bohr hydrogen atom, find the ratio of an electron's **de Broglie wavelength** in the $3$rd orbit to that in the $1$st orbit ($\\lambda_3 : \\lambda_1$).",
    options: [
      { id: "a", ne: "$3 : 1$", en: "$3 : 1$" },
      { id: "b", ne: "$9 : 1$", en: "$9 : 1$" },
      { id: "c", ne: "$1 : 3$", en: "$1 : 3$" },
      { id: "d", ne: "$1 : 9$", en: "$1 : 9$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$9 : 1$ कक्ष त्रिज्या $r_n \\propto n^2$ को अनुपात हो, तर $\\lambda_n = \\frac{2\\pi r_n}{n} \\propto n$ हुन्छ।",
        en: "$9 : 1$ is the radius ratio ($r_n \\propto n^2$), whereas circumference holds $n$ wavelengths ($2\\pi r_n = n\\lambda_n$).",
      },
      c: {
        ne: "$1 : 3$ वेग $v_n \\propto 1/n$ को अनुपात हो; $\\lambda = h/(mv) \\propto n$ बढ्छ।",
        en: "$1 : 3$ is the velocity ratio ($v_n \\propto 1/n$); $\\lambda$ varies inversely with $v$, giving $3:1$.",
      },
    },
    explanation: {
      ne: "बोहर क्वान्टमीकरण $2\\pi r_n = n\\lambda_n$ र $r_n \\propto n^2 \\implies \\lambda_n \\propto n$। तसर्थ $\\lambda_3 : \\lambda_1 = 3 : 1$।",
      en: "From $v_n \\propto 1/n$, $\\lambda_n = \\frac{h}{mv_n} \\propto n$ (likewise $2\\pi r_n = n\\lambda_n$), giving $\\lambda_3 : \\lambda_1 = 3 : 1$.",
    },
  },

  // Chemistry (8)
  {
    nodeCode: "c12-che-physical",
    title: "NEB 12 Bank W35 Che 01: Normality of Tribasic Phosphoric Acid",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "chemistry", "volumetric"],
    ne: "$0.5\\text{ M}$ फस्फोरिक अम्ल (**$\\text{H}_3\\text{PO}_4$**, क्षारीयता = ३) घोलको **नर्मालिटी (Normality)** कति हुन्छ ?",
    en: "What is the **Normality** of a $0.5\\text{ M}$ aqueous solution of tribasic phosphoric acid ($\\text{H}_3\\text{PO}_4$)?",
    options: [
      { id: "a", ne: "$0.5\\text{ N}$", en: "$0.5\\text{ N}$" },
      { id: "b", ne: "$1.0\\text{ N}$", en: "$1.0\\text{ N}$" },
      { id: "c", ne: "$1.5\\text{ N}$", en: "$1.5\\text{ N}$" },
      { id: "d", ne: "$0.167\\text{ N}$", en: "$0.167\\text{ N}$" },
    ],
    correct: "c",
    whyWrong: {
      b: {
        ne: "क्षारीयता $2$ भएको भए ($\\text{H}_3\\text{PO}_3$ मा) $1.0\\text{ N}$ हुन्थ्यो; $\\text{H}_3\\text{PO}_4$ मा तीन $\\text{O-H}$ प्रोटोन विस्थापन हुन्छन्।",
        en: "$1.0\\text{ N}$ holds for dibasic $\\text{H}_3\\text{PO}_3$, whereas $\\text{H}_3\\text{PO}_4$ is tribasic.",
      },
      d: {
        ne: "$N = M \\times n$ गुणन गरिन्छ, भाग होइन।",
        en: "Normality $= \\text{Molarity} \\times \\text{Basicity}$, not divided.",
      },
    },
    explanation: {
      ne: "$N = M \\times \\text{basicity} = 0.5 \\times 3 = 1.5\\text{ N}$।",
      en: "Since $\\text{H}_3\\text{PO}_4$ donates $3\\text{ H}^+$ ions, $N = 0.5 \\times 3 = 1.5\\text{ N}$.",
    },
  },
  {
    nodeCode: "c12-che-physical",
    title: "NEB 12 Bank W35 Che 02: Colligative Boiling Elevation & van't Hoff",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "chemistry", "colligative"],
    ne: "समान $0.1\\text{ m}$ मोलालिटी भएका निम्नलिखित जलीय घोलमध्ये कसको **क्वथनाङ्क (Boiling point) सबैभन्दा उच्च** हुन्छ ?",
    en: "Among the following $0.1\\text{ m}$ aqueous solutions, which exhibits the **highest boiling point**?",
    options: [
      { id: "a", ne: "$0.1\\text{ m}$ ग्लुकोज ($i=1$)", en: "$0.1\\text{ m}$ Glucose" },
      { id: "b", ne: "$0.1\\text{ m}$ $\\text{NaCl}$ ($i=2$)", en: "$0.1\\text{ m}$ $\\text{NaCl}$" },
      { id: "c", ne: "$0.1\\text{ m}$ $\\text{MgCl}_2$ ($i=3$)", en: "$0.1\\text{ m}$ $\\text{MgCl}_2$" },
      {
        id: "d",
        ne: "$0.1\\text{ m}$ $\\text{Al}_2(\\text{SO}_4)_3$ ($i=5$)",
        en: "$0.1\\text{ m}$ $\\text{Al}_2(\\text{SO}_4)_3$",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "ग्लुकोज आयनीकरण नहुने भएकाले $i=1$ भई न्यूनतम उन्नयन दिन्छ।",
        en: "Glucose is a non-electrolyte ($i=1$) and produces the lowest boiling point here.",
      },
      c: {
        ne: "$\\text{MgCl}_2$ ले ३ आयन मात्र दिन्छ; $\\text{Al}_2(\\text{SO}_4)_3$ ले २ $\\text{Al}^{3+} + 3\\text{ SO}_4^{2-} = 5$ आयन दिन्छ।",
        en: "$\\text{MgCl}_2$ gives $3$ ions vs $5$ ions from $\\text{Al}_2(\\text{SO}_4)_3$.",
      },
    },
    explanation: {
      ne: "$\\Delta T_b = i K_b m$ मा मोलालिटी समान हुँदा अधिकतम आयन सङ्ख्या ($i = 2+3 = 5$) भएको $\\text{Al}_2(\\text{SO}_4)_3$ को क्वथनाङ्क उच्च हुन्छ।",
      en: "Boiling point elevation $\\Delta T_b = i K_b m$ peaks for $\\text{Al}_2(\\text{SO}_4)_3$ because complete dissociation yields $i = 5$ particles.",
    },
  },
  {
    nodeCode: "c12-che-electro-thermo",
    title: "NEB 12 Bank W35 Che 03: Gibbs Spontaneity Condition (+ΔH, +ΔS)",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "chemistry", "thermodynamics"],
    ne: "यदि कुनै रासायनिक प्रतिक्रिया उष्माशोषी (**$\\Delta H > 0$**) छ र एन्ट्रोपी परिवर्तन धनात्मक (**$\\Delta S > 0$**) छ भने उक्त प्रतिक्रिया स्वतः (Spontaneous) कहिले हुन्छ ?",
    en: "When an endothermic reaction ($\\Delta H > 0$) has a positive entropy change ($\\Delta S > 0$), when is it thermodynamically **spontaneous**?",
    options: [
      {
        id: "a",
        ne: "उच्च तापक्रममा मात्र (जब $T\\Delta S > \\Delta H$)",
        en: "Only at sufficiently high temperatures (where $T\\Delta S > \\Delta H$)",
      },
      { id: "b", ne: "निम्न तापक्रममा मात्र", en: "Only at low temperatures" },
      { id: "c", ne: "सबै तापक्रममा स्वतः हुन्छ", en: "Spontaneous at all temperatures" },
      { id: "d", ne: "कुनै पनि तापक्रममा सम्भव हुँदैन", en: "Non-spontaneous at all temperatures" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "कम $T$ मा $\\Delta H$ प्रभावी हुने हुँदा $\\Delta G > 0$ (अस्वतः) रहन्छ।",
        en: "At low $T$, positive $\\Delta H$ dominates, keeping $\\Delta G > 0$.",
      },
      c: {
        ne: "सबै तापक्रममा स्वतः हुन $\\Delta H < 0$ र $\\Delta S > 0$ हुनुपर्थ्यो।",
        en: "All-temperature spontaneity requires $\\Delta H < 0$ and $\\Delta S > 0$.",
      },
    },
    explanation: {
      ne: "$\\Delta G = \\Delta H - T\\Delta S < 0$ हुन $+\\Delta H$ लाई जित्ने गरी तापक्रम $T > \\frac{\\Delta H}{\\Delta S}$ (उच्च) हुनुपर्छ।",
      en: "Since $\\Delta G = \\Delta H - T\\Delta S$, a positive $\\Delta H$ requires high $T$ so $T\\Delta S > \\Delta H$, making $\\Delta G < 0$.",
    },
  },
  {
    nodeCode: "c12-che-electro-thermo",
    title: "NEB 12 Bank W35 Che 04: Nernst Equation EMF Calculation at 298 K",
    difficulty: 5,
    marks: 1,
    tags: ["neb-12", "chemistry", "nernst-equation"],
    ne: "$298\\text{ K}$ मा डेनियल सेल $\\text{Zn} | \\text{Zn}^{2+}(1\\text{ M}) || \\text{Cu}^{2+}(0.01\\text{ M}) | \\text{Cu}$ ($E^\\circ_{\\text{cell}} = 1.10\\text{ V}$) को सेल विभव $E_{\\text{cell}}$ कति हुन्छ ?",
    en: "At $298\\text{ K}$, compute $E_{\\text{cell}}$ for $\\text{Zn} | \\text{Zn}^{2+}(1\\text{ M}) || \\text{Cu}^{2+}(0.01\\text{ M}) | \\text{Cu}$, given $E^\\circ_{\\text{cell}} = 1.10\\text{ V}$.",
    options: [
      { id: "a", ne: "$1.159\\text{ V}$", en: "$1.159\\text{ V}$" },
      { id: "b", ne: "$1.041\\text{ V}$", en: "$1.041\\text{ V}$" },
      { id: "c", ne: "$1.070\\text{ V}$", en: "$1.070\\text{ V}$" },
      { id: "d", ne: "$0.982\\text{ V}$", en: "$0.982\\text{ V}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "उत्पाद $[\\text{Zn}^{2+}] = 1\\text{ M}$ उच्च र अभिकर्मक $[\\text{Cu}^{2+}] = 0.01\\text{ M}$ कम हुँदा विभव घट्छ, बढ्दैन।",
        en: "Diluting the reactant $\\text{Cu}^{2+}$ lowers $E_{\\text{cell}}$ below $E^\\circ$.",
      },
      c: {
        ne: "$\\log_{10}(1/0.01) = 2$ राख्दा $0.0591$ घट्छ ($1.10 - 0.0591 = 1.041\\text{ V}$), आधा होइन।",
        en: "$\\log_{10}(100) = 2$ cancels the $2$ in the denominator, subtracting a full $0.0591\\text{ V}$.",
      },
    },
    explanation: {
      ne: "$E = 1.10 - \\frac{0.0591}{2}\\log_{10}\\frac{1}{0.01} = 1.10 - 0.02955(2) = 1.10 - 0.0591 \\approx 1.041\\text{ V}$।",
      en: "$E = 1.10 - \\frac{0.0591}{2}\\log_{10}(100) = 1.10 - 0.0591 = 1.041\\text{ V}$.",
    },
  },
  {
    nodeCode: "c12-che-inorganic",
    title: "NEB 12 Bank W35 Che 05: Roasting vs Calcination of Ores",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "chemistry", "metallurgy"],
    ne: "धातुकर्ममा सल्फाइड अयस्क (जस्तै $\\text{ZnS}$) लाई **प्रशस्त हावा ($\text{O}_2$)** को उपस्थितिमा पग्लिने बिन्दुभन्दा तल तताई अक्साइडमा बदल्ने प्रक्रियालाई के भनिन्छ ?",
    en: "In metallurgy, heating a sulphide ore (e.g., $\\text{ZnS}$) strongly below its melting point in **excess air** to convert it to oxide is called:",
    options: [
      { id: "a", ne: "प्रगलन (Smelting)", en: "Smelting" },
      { id: "b", ne: "निस्तापन (Calcination)", en: "Calcination" },
      { id: "c", ne: "जोन रिफाइनिङ", en: "Zone Refining" },
      { id: "d", ne: "भर्जन (Roasting)", en: "Roasting" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "Smelting पग्लिने तापक्रमभन्दा माथि कोक/कार्बनले अक्साइडलाई धातुमा अवकरण गर्ने प्रक्रिया हो।",
        en: "Smelting reduces metallic oxides at or above fusion using carbon/CO.",
      },
      b: {
        ne: "Calcination हावाको अनुपस्थिति वा सीमित हावामा कार्बोनेट अयस्क ($\\text{CaCO}_3$) तताउन प्रयोग हुन्छ।",
        en: "Calcination heats carbonate ores in the *absence/limited* supply of air.",
      },
    },
    explanation: {
      ne: "**Roasting (भर्जन)** सल्फाइड अयस्कका लागि अतिरिक्त हावा ($\\text{O}_2$) सहित गरिन्छ ($2\\text{ZnS} + 3\\text{O}_2 \\to 2\\text{ZnO} + 2\\text{SO}_2$)।",
      en: "**Roasting** converts sulphide ores to oxides in excess air, whereas **Calcination** treats carbonates/hydrates in limited/absent air.",
    },
  },
  {
    nodeCode: "c12-che-inorganic",
    title: "NEB 12 Bank W35 Che 06: IUPAC Naming of Cobalt(III) Complex",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "chemistry", "coordination"],
    ne: "सङ्कुल यौगिक **$[\\text{Co}(\\text{NH}_3)_5\\text{Cl}]\\text{Cl}_2$** को सही IUPAC नाम र कोबाल्टको अक्सीकरण सङ्ख्या कुन हो ?",
    en: "Select the correct IUPAC name and Cobalt oxidation state for **$[\\text{Co}(\\text{NH}_3)_5\\text{Cl}]\\text{Cl}_2$**:",
    options: [
      {
        id: "a",
        ne: "`Pentaamminechloridocobalt(III) chloride` ($+3$)",
        en: "`Pentaamminechloridocobalt(III) chloride` ($+3$)",
      },
      {
        id: "b",
        ne: "`Chloridopentaamminecobalt(II) chloride` ($+2$)",
        en: "`Chloridopentaamminecobalt(II) chloride` ($+2$)",
      },
      {
        id: "c",
        ne: "`Pentaamminecobalt(III) trichloride`",
        en: "`Pentaamminecobalt(III) trichloride`",
      },
      {
        id: "d",
        ne: "`Pentaaminechloridocobaltate(III) chloride`",
        en: "`Pentaaminechloridocobaltate(III) chloride`",
      },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "लिगान्ड वर्णानुक्रममा `ammine` पछि `chlorido` आउँछ र कोबाल्टको चार्ज $+3$ हुन्छ।",
        en: "Alphabetically `ammine` precedes `chlorido`, and Co oxidation state is $+3$ ($x - 1 - 2 = 0$).",
      },
      d: {
        ne: "सङ्कुल धनायन (Cationic complex) भएकाले `-ate` प्रत्यय लाग्दैन।",
        en: "The complex is cationic, so it uses `cobalt`, not anionic `cobaltate`.",
      },
    },
    explanation: {
      ne: "कोबाल्टको चार्ज $x + 5(0) + (-1) + 2(-1) = 0 \\implies x = +3$। वर्णानुक्रम र धनायन नाम: **`Pentaamminechloridocobalt(III) chloride`**।",
      en: "Alphabetical ligands (`ammine` before `chlorido`), neutral $+3$ Cobalt complex ion -> **`Pentaamminechloridocobalt(III) chloride`**.",
    },
  },
  {
    nodeCode: "c12-che-organic",
    title: "NEB 12 Bank W35 Che 07: Carbylamine Specific Test for 1° Amines",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "chemistry", "amines"],
    ne: "क्लोरोफर्म ($\\text{CHCl}_3$) र अल्कोहोलिक $\\text{KOH}$ सँग तताउँदा अति दुर्गन्धित आइसोसायनाइड बनाउने **Carbylamine Test** कुन यौगिकले मात्र दिन्छ ?",
    en: "Which class of compounds exclusively gives a positive **Carbylamine (Isocyanide) test** on heating with $\\text{CHCl}_3$ and alcoholic $\\text{KOH}$?",
    options: [
      { id: "a", ne: "द्वितीयक एमिन ($2^\\circ$) मात्र", en: "Secondary amines ($2^\\circ$) only" },
      {
        id: "b",
        ne: "प्राथमिक एमिन ($1^\\circ$ — एलिफेटिक तथा एरोम्याटिक दुवै)",
        en: "Primary amines ($1^\\circ$ — both aliphatic and aromatic)",
      },
      { id: "c", ne: "तृतीयक एमिन ($3^\\circ$) मात्र", en: "Tertiary amines ($3^\\circ$) only" },
      { id: "d", ne: "एमाइड ($\\text{RCONH}_2$) मात्र", en: "Acid amides only" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$2^\\circ$ एमिनमा हाइड्रोजन नपुग्ने भएकाले आइसोसायनाइड बन्दैन ($2^\\circ$ ले Liebermann nitroso परीक्षण दिन्छ)।",
        en: "$2^\\circ$ amines lack two N–H hydrogens to form isocyanide ($R\\text{NC}$).",
      },
      c: {
        ne: "$3^\\circ$ एमिनमा N–H बन्ध नै नहुने भएकाले प्रतिक्रिया हुँदैन।",
        en: "$3^\\circ$ amines carry zero N–H hydrogens and fail the carbylamine test.",
      },
    },
    explanation: {
      ne: "$R\\text{-NH}_2 + \\text{CHCl}_3 + 3\\text{KOH} \\to R\\text{-NC} + 3\\text{KCl} + 3\\text{H}_2\\text{O}$ प्रतिक्रिया **$1^\\circ$ एमिन** ले मात्र दिन्छ।",
      en: "Strictly **primary amines ($1^\\circ$)** form foul-smelling isocyanides ($R\\text{-N}\\equiv\\text{C}$) in the Carbylamine test.",
    },
  },
  {
    nodeCode: "c12-che-organic",
    title: "NEB 12 Bank W35 Che 08: Reimer–Tiemann Product on Phenol",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "chemistry", "phenols"],
    ne: "**फिनोल (Phenol)** लाई क्लोरोफर्म ($\\text{CHCl}_3$) र $\\text{NaOH}$ सँग तताई अम्लीकरण गर्दा (Reimer–Tiemann Reaction) बन्ने मुख्य उत्पादन कुन हो ?",
    en: "What is the major organic product of the **Reimer–Tiemann reaction** when **Phenol** is treated with $\\text{CHCl}_3 + \\text{aq. NaOH}$ followed by acidification?",
    options: [
      { id: "a", ne: "बेन्जोइक अम्ल", en: "Benzoic acid" },
      { id: "b", ne: "पिक्रिक अम्ल", en: "Picric acid" },
      {
        id: "c",
        ne: "सालिसिलाल्डिहाइड (2-हाइड्रोक्सीबेन्जाल्डिहाइड)",
        en: "Salicylaldehyde (o-hydroxybenzaldehyde)",
      },
      { id: "d", ne: "सालिसिलिक अम्ल ($\\text{CCl}_4$ प्रयोगमा)", en: "Salicylic acid" },
    ],
    correct: "c",
    whyWrong: {
      b: {
        ne: "पिक्रिक अम्ल सान्द्र $\\text{HNO}_3$ सँग नाइट्रेसन गर्दा बन्छ।",
        en: "Picric acid forms from Phenol nitration with concentrated $\\text{HNO}_3$.",
      },
      d: {
        ne: "सालिसिलिक अम्ल त $\\text{NaOH} + \\text{CO}_2$ (Kolbe's reaction) वा $\\text{CCl}_4$ प्रयोग गर्दा बन्छ; $\\text{CHCl}_3$ ले एल्डिहाइड ($-\\text{CHO}$) दिन्छ।",
        en: "Kolbe reaction (or $\\text{CCl}_4$) gives Salicylic acid; $\\text{CHCl}_3$ installs an ortho $-\\text{CHO}$ aldehyde group.",
      },
    },
    explanation: {
      ne: "$\\text{CHCl}_3/\\text{NaOH}$ बाट बन्ने डाइक्लोरोकार्बिन ($:\\text{CCl}_2$) इलेक्ट्रोन–स्नेहीले फिनोक्साइडको ortho स्थानमा आक्रमण गरी **सालिसिलाल्डिहाइड** दिन्छ।",
      en: "Dichlorocarbene ($:\\text{CCl}_2$) attacks phenoxide's ortho position in the Reimer–Tiemann reaction, yielding **Salicylaldehyde**.",
    },
  },

  // Mathematics (8)
  {
    nodeCode: "c12-mat-algebra",
    title: "NEB 12 Bank W35 Mat 01: Distinct Permutations of 'NEPAL'",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "maths", "permutations"],
    ne: "`NEPAL` शब्दका सबै ५ भिन्न अक्षरहरू प्रयोग गरी अर्थपूर्ण वा अर्थहीन जम्मा कतिवटा शब्द बनाउन सकिन्छ ?",
    en: "How many distinct 5-letter arrangements can be formed using all letters of the word `NEPAL` without repetition?",
    options: [
      { id: "a", ne: "$120$", en: "$120$" },
      { id: "b", ne: "$60$", en: "$60$" },
      { id: "c", ne: "$24$", en: "$24$" },
      { id: "d", ne: "$25$", en: "$25$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$60 = 5!/2!$ तब मात्र आउँछ जब कुनै एक अक्षर दोहोरिएको हुन्छ; `NEPAL` का पाँचै अक्षर भिन्न छन्।",
        en: "$60$ would apply if one letter repeated twice; all 5 letters of `NEPAL` are unique.",
      },
      c: {
        ne: "$24 = 4!$ ले केवल ४ अक्षरको क्रमचय दिन्छ।",
        en: "$24$ is $4!$, whereas all $5$ letters are arranged.",
      },
    },
    explanation: {
      ne: "५ भिन्न अक्षरको क्रमचय सङ्ख्या $5! = 5\\times 4\\times 3\\times 2\\times 1 = 120$।",
      en: "Five distinct letters yield $P(5,5) = 5! = 120$ arrangements.",
    },
  },
  {
    nodeCode: "c12-mat-algebra",
    title: "NEB 12 Bank W35 Mat 02: Binomial Term Independent of x",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "maths", "binomial-theorem"],
    ne: "द्विपद प्रसार $\\left(x^2 + \\frac{1}{x}\\right)^6$ मा **$x$ बाट स्वतन्त्र पद (Term independent of $x$)** को मान कति हुन्छ ?",
    en: "Find the **term independent of $x$** in the binomial expansion of $\\left(x^2 + \\frac{1}{x}\\right)^6$.",
    options: [
      { id: "a", ne: "$20$", en: "$20$" },
      { id: "b", ne: "$15$", en: "$15$" },
      { id: "c", ne: "$6$", en: "$6$" },
      { id: "d", ne: "$30$", en: "$30$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$20 = \\binom{6}{3}$ मा $x$ को घात $2(3)-3 = 3$ बाँकी रहन्छ, शून्य होइन।",
        en: "At $r=3$, the exponent on $x$ is $12 - 9 = 3 \\neq 0$.",
      },
      c: {
        ne: "$\\binom{6}{4} = \\frac{6\\times 5}{2} = 15$ हुन्छ, $\\binom{6}{5} = 6$ होइन।",
        en: "$r = 4$ gives $\\binom{6}{4} = 15$, not $6$.",
      },
    },
    explanation: {
      ne: "सामान्य पद $T_{r+1} = \\binom{6}{r} x^{2(6-r)} x^{-r} = \\binom{6}{r} x^{12-3r}$। $12-3r=0 \\implies r=4 \\implies \\binom{6}{4} = 15$।",
      en: "Exponent $2(6-r) - r = 12 - 3r = 0 \\implies r = 4$, giving coefficient $\\binom{6}{4} = 15$.",
    },
  },
  {
    nodeCode: "c12-mat-geo-vectors",
    title: "NEB 12 Bank W35 Mat 03: Hyperbola Eccentricity Computation",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "maths", "conics"],
    ne: "अतिपरवलय (Hyperbola) $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$ को **उत्केन्द्रता (Eccentricity $e$)** कति हुन्छ ?",
    en: "Calculate the **eccentricity ($e$)** of the hyperbola $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$.",
    options: [
      { id: "a", ne: "$\\frac{\\sqrt{7}}{4}$", en: "$\\frac{\\sqrt{7}}{4}$" },
      { id: "b", ne: "$\\frac{5}{3}$", en: "$\\frac{5}{3}$" },
      { id: "c", ne: "$\\frac{5}{4}$", en: "$\\frac{5}{4}$" },
      { id: "d", ne: "$\\frac{4}{5}$", en: "$\\frac{4}{5}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$\\frac{\\sqrt{7}}{4}$ दीर्घवृत्त ($+$ चिन्ह समीकरण) को लागि आउँछ; अतिपरवलयमा $e > 1$ हुन्छ।",
        en: "$\\sqrt{1 - b^2/a^2}$ is for an ellipse; hyperbola uses $+$ inside the radical so $e > 1$.",
      },
      d: {
        ne: "अतिपरवलयको उत्केन्द्रता सधैँ $1$ भन्दा बढी हुन्छ।",
        en: "A hyperbola strictly has $e > 1$.",
      },
    },
    explanation: {
      ne: "$a^2 = 16, b^2 = 9$ बाट $e = \\sqrt{1 + \\frac{b^2}{a^2}} = \\sqrt{1 + \\frac{9}{16}} = \\frac{5}{4}$।",
      en: "Here $a^2=16, b^2=9$, so $e = \\sqrt{1 + \\frac{9}{16}} = \\sqrt{\\frac{25}{16}} = \\frac{5}{4}$.",
    },
  },
  {
    nodeCode: "c12-mat-geo-vectors",
    title: "NEB 12 Bank W35 Mat 04: Equal-Angle 3D Direction Cosines",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "maths", "3d-geometry"],
    ne: "कुनै सरल रेखाले धनात्मक $X, Y, Z$ अक्षहरूसँग **समान कोण** बनाउँछ भने त्यसको दिशा कोसाइनहरू (**Direction Cosines**) के हुन्छन् ?",
    en: "If a line makes **equal angles** with all three positive coordinate axes, find its **direction cosines** $(l, m, n)$:",
    options: [
      { id: "a", ne: "$(1, 1, 1)$", en: "$(1, 1, 1)$" },
      {
        id: "b",
        ne: "$\\left(\\frac{1}{3}, \\frac{1}{3}, \\frac{1}{3}\\right)$",
        en: "$\\left(\\frac{1}{3}, \\frac{1}{3}, \\frac{1}{3}\\right)$",
      },
      {
        id: "c",
        ne: "$\\left(\\frac{1}{2}, \\frac{1}{2}, \\frac{1}{2}\\right)$",
        en: "$\\left(\\frac{1}{2}, \\frac{1}{2}, \\frac{1}{2}\\right)$",
      },
      {
        id: "d",
        ne: "$\\left(\\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}\\right)$",
        en: "$\\left(\\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}\\right)$",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$(1, 1, 1)$ Direction Ratios हुन्; $l^2+m^2+n^2 = 1$ शर्त पूरा गर्दैन।",
        en: "$(1,1,1)$ are direction ratios, failing $l^2+m^2+n^2=1$.",
      },
      b: {
        ne: "$(1/3)^2 + (1/3)^2 + (1/3)^2 = 1/3 \\neq 1$ हुन्छ।",
        en: "Direction cosines satisfy sum of *squares* $= 1$, not sum $= 1$.",
      },
    },
    explanation: {
      ne: "$l=m=n$ र $l^2+m^2+n^2 = 1 \\implies 3l^2 = 1 \\implies l = m = n = \\frac{1}{\\sqrt{3}}$।",
      en: "Setting $l=m=n$ in $l^2+m^2+n^2=1$ yields $3l^2 = 1 \\implies l = m = n = \\frac{1}{\\sqrt{3}}$.",
    },
  },
  {
    nodeCode: "c12-mat-calculus",
    title: "NEB 12 Bank W35 Mat 05: Substitution Integral ∫ eˣ(1+x)/cos²(xeˣ) dx",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "maths", "integration"],
    ne: "अनिश्चित समाकलन $\\int \\frac{e^x(1 + x)}{\\cos^2(x e^x)}\\,dx$ बराबर के हुन्छ ?",
    en: "Evaluate $\\int \\frac{e^x(1 + x)}{\\cos^2(x e^x)}\\,dx$.",
    options: [
      { id: "a", ne: "$\\sec(xe^x) + C$", en: "$\\sec(xe^x) + C$" },
      { id: "b", ne: "$\\ln|\\cos(xe^x)| + C$", en: "$\\ln|\\cos(xe^x)| + C$" },
      { id: "c", ne: "$-\\cot(xe^x) + C$", en: "$-\\cot(xe^x) + C$" },
      { id: "d", ne: "$\\tan(x e^x) + C$", en: "$\\tan(x e^x) + C$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$\\int \\sec^2 u\\,du = \\tan u$ हुन्छ, $\\sec u$ होइन।",
        en: "The antiderivative of $\\sec^2 u$ is $\\tan u$, not $\\sec u$.",
      },
      c: {
        ne: "$-\\cot u$ त $\\int \\csc^2 u\\,du$ बाट आउँछ।",
        en: "$-\\cot u$ is the integral of $\\csc^2 u$.",
      },
    },
    explanation: {
      ne: "$u = x e^x$ मान्दा $du = e^x(1+x)\\,dx$। अतः $\\int \\sec^2 u\\,du = \\tan(xe^x) + C$।",
      en: "Substitute $u = xe^x \\implies du = (1+x)e^x\\,dx$, turning the integral into $\\int \\sec^2 u\\,du = \\tan(xe^x) + C$.",
    },
  },
  {
    nodeCode: "c12-mat-calculus",
    title: "NEB 12 Bank W35 Mat 06: Separable Differential Equation dy/dx = e^(x-y)",
    difficulty: 5,
    marks: 1,
    tags: ["neb-12", "maths", "differential-equations"],
    ne: "अवकलन समीकरण $\\frac{dy}{dx} = e^{x - y}$ को सामान्य हल (General solution) के हो ?",
    en: "Solve the separable differential equation $\\frac{dy}{dx} = e^{x - y}$.",
    options: [
      { id: "a", ne: "$e^{y-x} = C$", en: "$e^{y-x} = C$" },
      { id: "b", ne: "$e^y + e^x = C$", en: "$e^y + e^x = C$" },
      { id: "c", ne: "$e^y = e^x + C$", en: "$e^y = e^x + C$" },
      { id: "d", ne: "$y = x + C$", en: "$y = x + C$" },
    ],
    correct: "c",
    whyWrong: {
      b: {
        ne: "$e^y\\,dy = e^x\\,dx$ मा दायाँतर्फ $+e^x$ सँगै बायाँ $e^y$ हुनाले $e^y - e^x = C$ वा $e^y = e^x + C$ बन्छ।",
        en: "Moving $e^x$ to the left flips its sign: $e^y - e^x = C$, not $e^y + e^x = C$.",
      },
      d: {
        ne: "$e^y = e^x + C$ लाई सिधै $y = x + C$ लेख्न पाइँदैन (जब $C \\neq 0$)।",
        en: "$e^y = e^x + C$ does not reduce linearly when $C \\neq 0$.",
      },
    },
    explanation: {
      ne: "$\\frac{dy}{dx} = \\frac{e^x}{e^y} \\implies \\int e^y\\,dy = \\int e^x\\,dx \\implies e^y = e^x + C$।",
      en: "Separating variables gives $\\int e^y\\,dy = \\int e^x\\,dx \\implies e^y = e^x + C$.",
    },
  },
  {
    nodeCode: "c12-mat-calculus",
    title: "NEB 12 Bank W35 Mat 07: L'Hôpital Limit (tan x - x) / x³",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "maths", "lhopital"],
    ne: "$\\lim_{x\\to 0}\\frac{\\tan x - x}{x^3}$ को मान कति हुन्छ ?",
    en: "Evaluate $\\lim_{x\\to 0}\\frac{\\tan x - x}{x^3}$.",
    options: [
      { id: "a", ne: "$0$", en: "$0$" },
      { id: "b", ne: "$\\frac{1}{3}$", en: "$\\frac{1}{3}$" },
      { id: "c", ne: "$1$", en: "$1$" },
      { id: "d", ne: "$\\frac{1}{6}$", en: "$\\frac{1}{6}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "पहिलो अवकलन पछि पनि $\\frac{\\sec^2 x - 1}{3x^2} = \\frac{\\tan^2 x}{3x^2}$ को सीमा $1/3$ आउँछ, $0$ होइन।",
        en: "Apply L'Hôpital carefully: $\\frac{\\sec^2 x - 1}{3x^2} = \\frac{1}{3}\\left(\\frac{\\tan x}{x}\\right)^2 \\to \\frac{1}{3}$.",
      },
      d: {
        ne: "$1/6$ त $\\lim_{x\\to 0}\\frac{x - \\sin x}{x^3}$ को मान हो, $\\tan x$ मा $+1/3$ हुन्छ।",
        en: "$1/6$ is the magnitude for $\\frac{x - \\sin x}{x^3}$; $\\tan x$ has Taylor term $+x^3/3$.",
      },
    },
    explanation: {
      ne: "एल–हस्पिटल एक पटक लगाउँदा $\\lim_{x\\to 0}\\frac{\\sec^2 x - 1}{3x^2} = \\lim_{x\\to 0}\\frac{\\tan^2 x}{3x^2} = \\frac{1}{3}$।",
      en: "One L'Hôpital step yields $\\lim_{x\\to 0}\\frac{\\tan^2 x}{3x^2} = \\frac{1}{3}$ (or from $\\tan x = x + \\frac{x^3}{3} + \\dots$).",
    },
  },
  {
    nodeCode: "c12-mat-algebra",
    title: "NEB 12 Bank W35 Mat 08: Matrix Invertibility Determinant Rule",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "maths", "matrices"],
    ne: "कुनै वर्ग म्याट्रिक्स $A$ को व्युत्क्रम (**$A^{-1}$**) अस्तित्वमा रहने (Invertible हुने) आवश्यक र पर्याप्त शर्त कुन हो ?",
    en: "A square matrix $A$ possesses a multiplicative inverse ($A^{-1}$) if and only if:",
    options: [
      {
        id: "a",
        ne: "$\\det(A) \\neq 0$ (अर्थात् Non-singular matrix)",
        en: "$\\det(A) \\neq 0$ (Non-singular)",
      },
      { id: "b", ne: "$\\det(A) = 0$ (Singular matrix)", en: "$\\det(A) = 0$ (Singular)" },
      { id: "c", ne: "म्याट्रिक्स सधैँ विकर्ण (Diagonal) हुनुपर्छ", en: "$A$ must be a diagonal matrix" },
      { id: "d", ne: "म्याट्रिक्सको ट्रेस $\\text{tr}(A) = 1$ हुनुपर्छ", en: "$\\text{tr}(A) = 1$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$A^{-1} = \\frac{\\text{adj}(A)}{|A|}$ मा $|A| = 0$ भए शून्यले भाग लाग्न नसक्ने हुँदा व्युत्क्रम हुँदैन।",
        en: "Since $A^{-1} = \\frac{1}{|A|}\\text{adj}(A)$, $\\det(A) = 0$ makes $A$ singular (non-invertible).",
      },
      c: {
        ne: "कुनै पनि वर्ग म्याट्रिक्स जसको डिटरमिनेन्ट अशून्य छ, त्यो व्युत्क्रमणीय हुन्छ।",
        en: "Any square matrix with non-zero determinant is invertible, not just diagonal ones.",
      },
    },
    explanation: {
      ne: "$A^{-1} = \\frac{1}{\\det(A)}\\operatorname{adj}(A)$ बाट म्याट्रिक्स व्युत्क्रमणीय हुन $\\det(A) \\neq 0$ अनिवार्य छ।",
      en: "A square matrix is invertible **iff $\\det(A) \\neq 0$** (non-singular).",
    },
  },
];

/**
 * Seeds Wave 35 NEB Class 11 & 12 STEM Hard MCQs (48 questions total).
 */
export async function seedWave35NebStemHardBank(
  content: ContentService,
  people: StaffPool,
  class11Nodes: Map<string, string>,
  class12Nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedQuestionBank(content, people, class11Nodes, WAVE35_NEB11_STEM_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(content, people, class12Nodes, WAVE35_NEB12_STEM_QUESTIONS, stats, existingTitles);
}

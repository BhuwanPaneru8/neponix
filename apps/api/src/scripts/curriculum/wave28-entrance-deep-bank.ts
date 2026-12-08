import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

/**
 * Wave 28 — Entrance & Loksewa Deep Practice Question Bank (48 MCQs).
 * 16 IOE (BE Engineering), 16 CEE (MBBS/Medical), 8 Loksewa (GK & IQ), 8 CMAT/BSc CSIT.
 * Balanced across 16 Easy (1-2), 16 Medium (3), 16 Hard (4-5) and options a/b/c/d (12 each).
 */
export const WAVE28_ENTRANCE_DEEP_QUESTIONS: BankQuestionSpec[] = [
  // ── IOE BE Engineering Entrance (16 MCQs) ─────────────────────────────────
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Deep Phys 01: Escape Velocity Ratio with Radius",
    difficulty: 1,
    marks: 1,
    tags: ["ioe", "physics", "gravitation"],
    ne: "पृथ्वीको पलायन वेग (Escape velocity) करिब $11.2\\text{ km/s}$ छ। समान घनत्व तर पृथ्वीभन्दा **दोब्बर अर्धव्यास (Radius)** भएको ग्रहको पलायन वेग कति हुन्छ ?",
    en: "Earth's escape velocity is $11.2\\text{ km/s}$. A planet with the **same density** but **twice Earth's radius** has an escape velocity of:",
    options: [
      { id: "a", ne: "$22.4\\text{ km/s}$", en: "$22.4\\text{ km/s}$" },
      { id: "b", ne: "$11.2\\text{ km/s}$", en: "$11.2\\text{ km/s}$" },
      { id: "c", ne: "$15.8\\text{ km/s}$", en: "$15.8\\text{ km/s}$" },
      { id: "d", ne: "$5.6\\text{ km/s}$", en: "$5.6\\text{ km/s}$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "घनत्व स्थिर राखी अर्धव्यास बढाउँदा पिण्ड $R^3$ ले बढ्छ, त्यसैले $v_e$ स्थिर रहँदैन।",
        en: "At constant density, mass scales as R³, so v_e increases linearly with R.",
      },
      c: {
        ne: "पिण्ड स्थिर हुँदा पो $v_e \\propto 1/\\sqrt{R}$ हुन्छ; यहाँ घनत्व स्थिर छ।",
        en: "Constant density means v_e = R·sqrt(8πGρ/3) ∝ R.",
      },
    },
    explanation: {
      ne: "$v_e = \\sqrt{\\frac{2GM}{R}} = R\\sqrt{\\frac{8}{3}\\pi G\\rho}$ भएकाले समान घनत्वमा $v_e \\propto R$, अतः $2 \\times 11.2 = 22.4\\text{ km/s}$।",
      en: "Since $M = \\frac{4}{3}\\pi R^3\\rho$, $v_e \\propto R$ at constant density: $2 \\times 11.2 = 22.4\\text{ km/s}$.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Deep Phys 02: Moment of Inertia Parallel Axis Theorem",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "physics", "rotational"],
    ne: "पिण्ड $M$ र अर्धव्यास $R$ भएको पातलो चक्का (Uniform disc) को स्पर्शरेखा (Tangent) र तल (Plane) मा रहेको अक्षको वरिपरि जडत्वाघूर्ण (Moment of inertia) कति हुन्छ ?",
    en: "What is the moment of inertia of a uniform circular disc ($M, R$) about a **tangent lying in its plane**?",
    options: [
      { id: "a", ne: "$\\frac{3}{2}MR^2$", en: "$\\frac{3}{2}MR^2$" },
      { id: "b", ne: "$\\frac{5}{4}MR^2$", en: "$\\frac{5}{4}MR^2$" },
      { id: "c", ne: "$\\frac{1}{2}MR^2$", en: "$\\frac{1}{2}MR^2$" },
      { id: "d", ne: "$\\frac{5}{2}MR^2$", en: "$\\frac{5}{2}MR^2$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\frac{3}{2}MR^2$ त चक्काको तलसँग **लम्ब (Perpendicular)** स्पर्शरेखाको लागि हो।",
        en: "3/2 MR² is for a tangent perpendicular to the plane of the disc.",
      },
      c: {
        ne: "$\\frac{1}{2}MR^2$ केन्द्रबाट जाने लम्ब अक्षको लागि मात्र हो।",
        en: "1/2 MR² is about the central perpendicular axis.",
      },
    },
    explanation: {
      ne: "व्यासको वरिपरि $I_d = \\frac{1}{4}MR^2$। समानान्तर अक्ष प्रमेयले $I = I_d + MR^2 = \\frac{1}{4}MR^2 + MR^2 = \\frac{5}{4}MR^2$।",
      en: "About a diameter $I_d = \\frac{1}{4}MR^2$; by Parallel Axis Theorem, $I = \\frac{1}{4}MR^2 + MR^2 = \\frac{5}{4}MR^2$.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Deep Phys 03: Carnot Engine Efficiency Change",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "physics", "thermodynamics"],
    ne: "एक कार्नोट इन्जिनले $127^\\circ\\text{C}$ र $27^\\circ\\text{C}$ तापक्रम बीच काम गर्दछ। यदि सिङ्कको तापक्रम कति घटाइएमा दक्षता (Efficiency) $50\\%$ पुग्छ ?",
    en: "A Carnot engine operates between $127^\\circ\\text{C}$ and $27^\\circ\\text{C}$. To raise its efficiency to $50\\%$ (keeping source fixed), the sink must be cooled to:",
    options: [
      { id: "a", ne: "$200^\\circ\\text{C}$", en: "$200^\\circ\\text{C}$" },
      { id: "b", ne: "$100\\text{ K}$", en: "$100\\text{ K}$" },
      {
        id: "c",
        ne: "$-73^\\circ\\text{C}$ ($200\\text{ K}$)",
        en: "$-73^\\circ\\text{C}$ ($200\\text{ K}$)",
      },
      { id: "d", ne: "$0^\\circ\\text{C}$", en: "$0^\\circ\\text{C}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सेल्सियस होइन केल्भिन तापक्रम $T_1 = 400\\text{ K}$ प्रयोग गर्नुपर्छ।",
        en: "Always convert temperatures to Kelvin first.",
      },
      b: {
        ne: "$T_2 = 200\\text{ K}$ हुन्छ, $100\\text{ K}$ हुँदा दक्षता $75\\%$ पुग्छ।",
        en: "100 K gives 75% efficiency, whereas 50% requires T2 = 200 K.",
      },
    },
    explanation: {
      ne: "$T_1 = 127+273 = 400\\text{ K}$। $\\eta = 1 - \\frac{T_2}{T_1} = 0.5 \\implies T_2 = 200\\text{ K} = 200 - 273 = -73^\\circ\\text{C}$।",
      en: "$T_1 = 400\\text{ K}$. Setting $1 - T_2/400 = 0.5$ gives $T_2 = 200\\text{ K} = -73^\\circ\\text{C}$.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Deep Phys 04: Young's Double Slit Fringe Width in Water",
    difficulty: 5,
    marks: 1,
    tags: ["ioe", "physics", "optics"],
    ne: "हावामा गरिएको यङ्गको द्वि-छिद्र (YDSE) प्रयोगलाई अपवर्तनाङ्क $\\mu = 4/3$ भएको पानीमा डुबाइएमा फ्रिन्ज चौडाइ (Fringe width $\\beta$) मा कस्तो परिवर्तन आउँछ ?",
    en: "If Young's double-slit experiment is immersed completely in water of refractive index $\\mu = 4/3$, the fringe width $\\beta$ becomes:",
    options: [
      { id: "a", ne: "$\\frac{4}{3}$ गुणा बढ्छ", en: "$\\frac{4}{3}$ times larger" },
      { id: "b", ne: "अपरिवर्तित रहन्छ", en: "Unchanged" },
      { id: "c", ne: "अर्को रङ्गको बन्छ र हराउँछ", en: "Vanishes completely" },
      { id: "d", ne: "$\\frac{3}{4}$ गुणा घट्छ", en: "$\\frac{3}{4}$ of its air value" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "माध्यममा तरङ्गदैर्घ्य $\\lambda' = \\lambda / \\mu$ ले घट्छ, बढ्दैन।",
        en: "Wavelength decreases in denser medium: λ' = λ/μ.",
      },
      b: {
        ne: "फ्रिन्ज चौडाइ $\\beta = \\lambda D/d$ तरङ्गदैर्घ्यसँग समानुपातिक हुन्छ।",
        en: "Fringe width scales with medium wavelength.",
      },
    },
    explanation: {
      ne: "पानीमा $\\lambda_{\\text{water}} = \\frac{\\lambda_{\\text{air}}}{\\mu}$ हुने भएकाले $\\beta' = \\frac{\\beta}{4/3} = \\frac{3}{4}\\beta$ हुन्छ।",
      en: "In a medium of index $\\mu$, $\\lambda' = \\lambda/\\mu$, so $\\beta' = \\beta/\\mu = \\frac{3}{4}\\beta$.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Deep Chem 01: Hybridization of XeF4",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "chemistry", "bonding"],
    ne: "जेनन टेट्राफ्लोराइड ($XeF_4$) मा केन्द्रीय परमाणु $Xe$ को संकरण (Hybridization) र ज्यामिति के हुन्छ ?",
    en: "What are the **hybridization** and molecular geometry of $\\text{XeF}_4$?",
    options: [
      { id: "a", ne: "$sp^3d^2$, वर्ग समतलीय (Square planar)", en: "$sp^3d^2$, Square planar" },
      { id: "b", ne: "$sp^3$, चतुष्फलकीय (Tetrahedral)", en: "$sp^3$, Tetrahedral" },
      { id: "c", ne: "$dsp^2$, वर्ग समतलीय (Square planar)", en: "$dsp^2$, Square planar" },
      { id: "d", ne: "$sp^3d$, सी-स (See-saw)", en: "$sp^3d$, See-saw" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$Xe$ मा ४ बन्ध र २ लोन पेयर (जम्मा ६ स्टेरिक संख्या) हुने भएकाले $sp^3$ हुँदैन।",
        en: "Steric number is 4σ + 2 LP = 6, not 4.",
      },
      c: {
        ne: "$dsp^2$ आन्तरिक d-कक्षक संकरण संक्रमण धातु कम्प्लेक्समा मात्र हुन्छ।",
        en: "Main-group Xe uses outer d orbitals (sp³d²), not dsp².",
      },
    },
    explanation: {
      ne: "$Xe$ का ८ संयोजक इलेक्ट्रोनमध्ये ४ ले $F$ सँग बन्ध र बाँकी २ लोन पेयर बनाउँछन्: $4 + 2 = 6 \\implies sp^3d^2$ र २ लोन पेयर विपरीत बसेर **Square planar** आकार दिन्छन्।",
      en: "4 bond pairs + 2 lone pairs = 6 ($sp^3d^2$); axial lone pairs yield a **square planar** shape.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Deep Chem 02: First Order Reaction Half-Life Independence",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "chemistry", "kinetics"],
    ne: "प्रथम कोटिको रासायनिक अभिक्रिया (First-order reaction) $75\\%$ पूरा हुन $40\\text{ min}$ लाग्छ भने यसको अर्धायु ($t_{1/2}$) कति हुन्छ ?",
    en: "A first-order reaction is $75\\%$ complete in $40\\text{ minutes}$. What is its half-life ($t_{1/2}$)?",
    options: [
      { id: "a", ne: "$10\\text{ min}$", en: "$10\\text{ min}$" },
      { id: "b", ne: "$20\\text{ min}$", en: "$20\\text{ min}$" },
      { id: "c", ne: "$30\\text{ min}$", en: "$30\\text{ min}$" },
      { id: "d", ne: "$26.7\\text{ min}$", en: "$26.7\\text{ min}$" },
    ],
    correct: "b",
    whyWrong: {
      c: {
        ne: "प्रथम कोटिमा अर्धायु सान्द्रतामा निर्भर हुँदैन, त्यसैले $50\\% \\to 75\\%$ पनि उही १ अर्धायु लाग्छ।",
        en: "75% completion equals 2 half-lives: t_75% = 2 × t_1/2.",
      },
      d: {
        ne: "सीधा अनुपात $40 \\times 50/75$ शून्य कोटिका लागि मात्र लागू हुन्छ।",
        en: "Direct proportion only holds for zero-order kinetics.",
      },
    },
    explanation: {
      ne: "प्रथम कोटिमा $50\\%$ घट्न $t_{1/2}$ र अर्को आधा अर्थात् कुल $75\\%$ सकिन $2t_{1/2}$ लाग्छ: $2t_{1/2} = 40 \\implies t_{1/2} = 20\\text{ min}$।",
      en: "$75\\%$ completion leaves $25\\% = (1/2)^2$, taking two half-lives: $t_{1/2} = 40/2 = 20\\text{ min}$.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Deep Chem 03: Faraday's First Law Charge Calculation",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "chemistry", "electrochemistry"],
    ne: "पग्लिएको $Al_2O_3$ बाट $1\\text{ mol}$ एल्युमिनियम ($Al^{3+} + 3e^- \\to Al$) जम्मा गर्न कति फ्याराडे (Faraday) विद्युत् आवश्यक पर्छ ?",
    en: "How many Faradays of charge are required to deposit $1\\text{ mol}$ of aluminium from molten $\\text{Al}_2\\text{O}_3$?",
    options: [
      { id: "a", ne: "$1\\text{ F}$", en: "$1\\text{ F}$" },
      { id: "b", ne: "$2\\text{ F}$", en: "$2\\text{ F}$" },
      { id: "c", ne: "$3\\text{ F}$", en: "$3\\text{ F}$" },
      { id: "d", ne: "$6\\text{ F}$", en: "$6\\text{ F}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$1\\text{ F}$ ले $1\\text{ mol}$ एकसंयोजी ($Na^+$ वा $Ag^+$) मात्र घटाउँछ।",
        en: "1 F reduces 1 mol of univalent ions only.",
      },
      d: {
        ne: "$6\\text{ F}$ ले $Al_2O_3$ को पूरा $1\\text{ mol}$ अर्थात् $2\\text{ mol } Al$ जम्मा गर्छ।",
        en: "6 F deposits 2 mol of Al, not 1 mol.",
      },
    },
    explanation: {
      ne: "$\\text{Al}^{3+} + 3e^- \\to \\text{Al}$ अनुसार $1\\text{ mol Al}$ का लागि $3\\text{ mol}$ इलेक्ट्रोन अर्थात् **$3\\text{ F}$** चाहिन्छ।",
      en: "Each $\\text{Al}^{3+}$ consumes $3$ electrons, so $1\\text{ mol Al}$ needs $3\\text{ F}$.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Deep Chem 04: Aldol Condensation Alpha-Hydrogen Test",
    difficulty: 5,
    marks: 1,
    tags: ["ioe", "chemistry", "organic"],
    ne: "निम्नमध्ये कुन यौगिकले तनु $NaOH$ को उपस्थितिमा **अल्डोल सङ्घनन (Aldol Condensation)** दिन्छ ?",
    en: "Which carbonyl compound undergoes **aldol condensation** with dilute aqueous $\\text{NaOH}$?",
    options: [
      { id: "a", ne: "फर्माल्डिहाइड ($HCHO$)", en: "Formaldehyde ($\\text{HCHO}$)" },
      { id: "b", ne: "बेन्जाल्डिहाइड ($C_6H_5CHO$)", en: "Benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$)" },
      { id: "c", ne: "२,२-डाइमिथाइलप्रोपानाल ($(CH_3)_3CCHO$)", en: "2,2-Dimethylpropanal" },
      { id: "d", ne: "प्रोपानाल ($CH_3CH_2CHO$)", en: "Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$HCHO$ मा $\\alpha$-कार्बन नै छैन, त्यसैले Cannizzaro दिन्छ।",
        en: "HCHO has no α-carbon/α-hydrogen.",
      },
      b: { ne: "बेन्जाल्डिहाइडमा $\\alpha$-हाइड्रोजन हुँदैन।", en: "Benzaldehyde lacks an α-hydrogen." },
    },
    explanation: {
      ne: "अल्डोल प्रतिक्रियाका लागि कम्तीमा एक $\\alpha$-हाइड्रोजन अनिवार्य हुन्छ; प्रोपानालमा $-CH_2-$ मा $\\alpha$-H उपलब्ध छ।",
      en: "Aldol condensation requires an enolizable $\\alpha$-hydrogen, present in propanal's $-\\text{CH}_2-$ group.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Deep Math 01: Limit of (sin 5x) / (3x) as x -> 0",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "maths", "limits"],
    ne: "$\\lim_{x \\to 0} \\frac{\\sin 5x}{\\tan 3x}$ को मान कति हुन्छ ?",
    en: "Evaluate $\\lim_{x \\to 0} \\frac{\\sin 5x}{\\tan 3x}$.",
    options: [
      { id: "a", ne: "$\\frac{5}{3}$", en: "$\\frac{5}{3}$" },
      { id: "b", ne: "$\\frac{3}{5}$", en: "$\\frac{3}{5}$" },
      { id: "c", ne: "$1$", en: "$1$" },
      { id: "d", ne: "$0$", en: "$0$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "अंशमा $\\sin 5x$ र हरमा $\\tan 3x$ छ, उल्टो होइन।",
        en: "Ratio of coefficients is 5/3, not 3/5.",
      },
      c: {
        ne: "सादा $\\sin x/x$ मात्र $1$ हुन्छ; कोणको गुणक गणना गर्नुपर्छ।",
        en: "Include the coefficients 5 and 3.",
      },
    },
    explanation: {
      ne: "$\\lim_{x\\to 0}\\frac{\\sin 5x}{5x}\\cdot\\frac{3x}{\\tan 3x}\\cdot\\frac{5}{3} = 1 \\cdot 1 \\cdot \\frac{5}{3} = \\frac{5}{3}$।",
      en: "Divide numerator and denominator by $x$: $\\frac{(\\sin 5x)/x}{(\\tan 3x)/x} \\to \\frac{5}{3}$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Deep Math 02: Dot & Cross Product Identity |a x b|^2 + (a.b)^2",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "maths", "vectors"],
    ne: "यदि $|\\vec{a}| = 3$ र $|\\vec{b}| = 4$ छ भने $|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2$ को मान कति हुन्छ ?",
    en: "If $|\\vec{a}| = 3$ and $|\\vec{b}| = 4$, compute $|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2$.",
    options: [
      { id: "a", ne: "$25$", en: "$25$" },
      { id: "b", ne: "$144$", en: "$144$" },
      { id: "c", ne: "$12$", en: "$12$" },
      { id: "d", ne: "$7$", en: "$7$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$3^2 + 4^2 = 25$ होइन, Lagrange identity अनुसार $|a|^2 |b|^2$ हुन्छ।",
        en: "Lagrange's identity equals |a|²|b|², not |a|² + |b|².",
      },
      c: { ne: "वर्ग गर्न बिर्सनुभयो: $12^2 = 144$।", en: "Forgot to square |a||b| = 12." },
    },
    explanation: {
      ne: "$|a|^2|b|^2(\\sin^2\\theta + \\cos^2\\theta) = |a|^2|b|^2 = 9 \\times 16 = 144$।",
      en: "By Lagrange's identity, $|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2 = 9\\times 16 = 144$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Deep Math 03: Definite Integral Symmetry Property",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "maths", "calculus"],
    ne: "$\\int_{0}^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx$ को मान कति हुन्छ ?",
    en: "Evaluate the definite integral $\\int_{0}^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx$.",
    options: [
      { id: "a", ne: "$\\frac{\\pi}{2}$", en: "$\\frac{\\pi}{2}$" },
      { id: "b", ne: "$\\pi$", en: "$\\pi$" },
      { id: "c", ne: "$\\frac{\\pi}{4}$", en: "$\\frac{\\pi}{4}$" },
      { id: "d", ne: "$1$", en: "$1$" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "$2I = \\pi/2$ आउँछ, त्यसैले $I = \\pi/4$ हुन्छ।", en: "2I = π/2, so divide by 2 to get I = π/4." },
      d: {
        ne: "सीमा $0$ देखि $\\pi/2$ मा समाकलित गर्दा मान $\\pi$ को गुणक आउँछ।",
        en: "Check King's property f(π/2 - x).",
      },
    },
    explanation: {
      ne: "$I = \\int_0^{\\pi/2} f(x)dx$ मा $x \\to \\frac{\\pi}{2}-x$ राखी जोड्दा $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$।",
      en: "Using $\\int_0^a f(x)dx = \\int_0^a f(a-x)dx$ and adding gives $2I = \\pi/2 \\implies I = \\pi/4$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Deep Math 04: Parabola Latus Rectum Length",
    difficulty: 5,
    marks: 1,
    tags: ["ioe", "maths", "conics"],
    ne: "परवलय (Parabola) $3y^2 = 16x$ को लम्ब जीवा (Latus rectum) को लम्बाइ कति हुन्छ ?",
    en: "What is the length of the **latus rectum** of the parabola $3y^2 = 16x$?",
    options: [
      { id: "a", ne: "$16$", en: "$16$" },
      { id: "b", ne: "$\\frac{4}{3}$", en: "$\\frac{4}{3}$" },
      { id: "c", ne: "$\\frac{8}{3}$", en: "$\\frac{8}{3}$" },
      { id: "d", ne: "$\\frac{16}{3}$", en: "$\\frac{16}{3}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "पहिले $y^2 = 4ax$ मानक रूपमा लैजान $3$ ले भाग गर्नुपर्छ।",
        en: "Rewrite in standard form y² = (16/3)x first.",
      },
      b: {
        ne: "$4/3$ त नाभि दूरी $a$ मात्र हो; लम्ब जीवा $4a$ हुन्छ।",
        en: "4/3 is a (focal distance); latus rectum is 4a = 16/3.",
      },
    },
    explanation: {
      ne: "$y^2 = \\frac{16}{3}x$ लाई $y^2 = 4ax$ सँग तुलना गर्दा लम्ब जीवाको लम्बाइ $= 4a = \\frac{16}{3}$।",
      en: "Comparing $y^2 = \\frac{16}{3}x$ with $y^2 = 4ax$ yields latus rectum $= 4a = \\frac{16}{3}$.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Deep Eng 01: Subject-Verb Agreement with 'Neither...nor'",
    difficulty: 1,
    marks: 1,
    tags: ["ioe", "english", "grammar"],
    ne: "वाक्य पूरा गर्नुहोस्: `Neither the teacher nor the students ______ present in the lab.`",
    en: "Choose the grammatically correct verb: `Neither the teacher nor the students ______ present in the lab.`",
    options: [
      { id: "a", ne: "`were`", en: "`were`" },
      { id: "b", ne: "`was`", en: "`was`" },
      { id: "c", ne: "`is`", en: "`is`" },
      { id: "d", ne: "`has been`", en: "`has been`" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`nor` पछि निकटतम कर्ता `students` बहुवचन भएकाले क्रिया पनि बहुवचन `were` चाहिन्छ।",
        en: "Verb agrees with the nearer subject `students` (plural).",
      },
      c: { ne: "`is` एकवचन कर्तासँग मात्र प्रयोग हुन्छ।", en: "`is` is singular." },
    },
    explanation: {
      ne: "`Neither...nor` वा `Either...or` मा क्रिया सधैँ `nor/or` पछिको **निकटतम कर्ता** (`students` — plural) अनुसार रहन्छ।",
      en: "Under the proximity rule for `neither...nor`, the verb agrees with plural `students` → `were`.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Deep Eng 02: Preposition After 'Comprise' vs 'Consist'",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "english", "usage"],
    ne: "सही वाक्य छान्नुहोस् (Active Voice):",
    en: "Select the sentence with **correct active usage**:",
    options: [
      {
        id: "a",
        ne: "`The syllabus comprises of five units.`",
        en: "`The syllabus comprises of five units.`",
      },
      { id: "b", ne: "`The syllabus comprises five units.`", en: "`The syllabus comprises five units.`" },
      { id: "c", ne: "`The syllabus consists five units.`", en: "`The syllabus consists five units.`" },
      {
        id: "d",
        ne: "`The syllabus is comprise of five units.`",
        en: "`The syllabus is comprise of five units.`",
      },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "Active voice मा `comprise` पछि `of` राखिँदैन (`consist of` मात्र प्रयोग हुन्छ)।",
        en: "Do not put `of` after active `comprise`.",
      },
      c: { ne: "`consist` पछि अनिवार्य `of` चाहिन्छ।", en: "`consist` requires `of`." },
    },
    explanation: {
      ne: "`comprise` बराबर `consist of` हुन्छ; तसर्थ Active मा `The syllabus comprises five units` शुद्ध हो।",
      en: "`Comprise` means 'consist of' and takes a direct object without `of` in active voice.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Deep Eng 03: Stress Shift in Noun vs Verb Homographs",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "english", "phonetics"],
    ne: "अङ्ग्रेजी शब्द `PROject` (नाम / Noun: परियोजना) र `proJECT` (क्रिया / Verb) मा क्रमशः कुन शब्दांश (Syllable) मा प्राथमिक जोड (Primary stress) पर्छ ?",
    en: "In the English pair `project` (Noun) vs `project` (Verb), primary stress falls on:",
    options: [
      { id: "a", ne: "दुवैमा दोस्रो शब्दांशमा", en: "Second syllable in both" },
      { id: "b", ne: "नाममा दोस्रो, क्रियामा पहिलो", en: "Second syllable (Noun), first syllable (Verb)" },
      {
        id: "c",
        ne: "नाममा पहिलो (`PRO-ject`), क्रियामा दोस्रो (`pro-JECT`)",
        en: "First syllable (Noun: `PRO-ject`), second syllable (Verb: `pro-JECT`)",
      },
      { id: "d", ne: "दुवैमा पहिलो शब्दांशमा", en: "First syllable in both" },
    ],
    correct: "c",
    whyWrong: {
      b: {
        ne: "दुई-शब्दांश भएका Noun/Verb जोडीमा नाम (Noun) मा प्रायः पहिलो र क्रिया (Verb) मा दोस्रो शब्दांशमा जोड पर्छ।",
        en: "Two-syllable noun/verb pairs stress the 1st syllable for nouns and 2nd for verbs.",
      },
      d: {
        ne: "उच्चारण भिन्न हुने भएकाले दुवै एउटै शब्दांशमा जोर हुँदैन।",
        en: "Stress shifts depending on grammatical category.",
      },
    },
    explanation: {
      ne: "`PREsent/preSENT`, `REcord/reCORD`, `PROject/proJECT` जस्ता शब्दमा **नाममा पहिलो** र **क्रियामा दोस्रो** शब्दांशमा Stress लाग्छ।",
      en: "Just like `REcord`/`reCORD` and `OBject`/`obJECT`, nouns stress the 1st syllable and verbs the 2nd.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Deep Eng 04: Conditional Inversion ('Had I known...')",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "english", "grammar"],
    ne: "`If he had studied harder, he would have topped the exam.` को बराबर संक्षिप्त (Inverted) रूप कुन हो ?",
    en: "Which inverted structure equals `If he had studied harder, he would have topped the exam.`?",
    options: [
      {
        id: "a",
        ne: "`Did he study harder, he would have topped.`",
        en: "`Did he study harder, he would have topped.`",
      },
      {
        id: "b",
        ne: "`Were he studied harder, he would have topped.`",
        en: "`Were he studied harder, he would have topped.`",
      },
      {
        id: "c",
        ne: "`Should he studied harder, he would have topped.`",
        en: "`Should he studied harder, he would have topped.`",
      },
      {
        id: "d",
        ne: "`Had he studied harder, he would have topped the exam.`",
        en: "`Had he studied harder, he would have topped the exam.`",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`would have topped` Type 3 (Past Unreal) भएकाले `Had + S + V3` चाहिन्छ, `Did` होइन।",
        en: "Type 3 inversion moves `Had`, not `Did`.",
      },
      c: { ne: "`Should` Type 1 मा मात्र प्रयोग हुन्छ।", en: "`Should` belongs to Type 1 conditions." },
    },
    explanation: {
      ne: "Third Conditional मा `If` हटाउँदा सहायक क्रिया `Had` कर्ताअगाडि आउँछ: `Had + Subject + V3`।",
      en: "Omitting `If` in a Type 3 conditional inverts `Had` before the subject: `Had he studied...`.",
    },
  },

  // ── CEE Medical / MBBS Entrance (16 MCQs) ─────────────────────────────────
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Deep Zoo 01: Universal Recipient Blood Group",
    difficulty: 1,
    marks: 1,
    tags: ["cee", "zoology", "blood"],
    ne: "कुन रक्त समूहलाई **विश्वव्यापी प्रापक (Universal Recipient)** भनिन्छ किनकि यसमा प्लाज्मा एन्टिबडी हुँदैनन् ?",
    en: "Which ABO blood group is called the **universal recipient** because its plasma lacks both anti-A and anti-B antibodies?",
    options: [
      { id: "a", ne: "AB समूह ($AB^+$)", en: "Blood group AB" },
      { id: "b", ne: "O समूह ($O^-$)", en: "Blood group O" },
      { id: "c", ne: "A समूह", en: "Blood group A" },
      { id: "d", ne: "B समूह", en: "Blood group B" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "O समूह विश्वव्यापी **दाता** (Universal Donor) हो, प्रापक होइन।",
        en: "Group O is universal donor because RBCs lack A/B antigens.",
      },
      c: { ne: "A समूहको प्लाज्मामा anti-B एन्टिबडी हुन्छ।", en: "Group A has anti-B antibodies in plasma." },
    },
    explanation: {
      ne: "AB रगतको रातो रक्तकोषमा A र B दुवै एन्टिजेन तर प्लाज्मामा कुनै एन्टिबडी नहुने हुँदा सबै समूहको रगत लिन सक्छ।",
      en: "Group AB has both A and B antigens and zero ABO plasma antibodies.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Deep Zoo 02: Pacemaker of the Human Heart",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "zoology", "cardiology"],
    ne: "मानव मुटुको **प्राकृतिक पेसमेकर (Natural Pacemaker)** कहाँ अवस्थित हुन्छ जसले धड्कनको आवेग सुरु गर्छ ?",
    en: "The **natural pacemaker** of the human heart (SA node) is located in the:",
    options: [
      { id: "a", ne: "बायाँ अलिन्द (Left atrium)", en: "Left atrium" },
      {
        id: "b",
        ne: "दायाँ अलिन्द (Right atrium, upper corner)",
        en: "Upper right corner of the right atrium",
      },
      { id: "c", ne: "बायाँ निलय (Left ventricle)", en: "Left ventricle" },
      { id: "d", ne: "पर्किन्जे रेशा (Purkinje fibres)", en: "Purkinje fibres" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "SA नोड सधैँ दायाँ अलिन्दको माथिल्लो भित्ता (superior vena cava नजिक) मा हुन्छ।",
        en: "SA node lies in the right atrium near the superior vena cava opening.",
      },
      d: {
        ne: "Purkinje fibres ले आवेग निलयको मांसपेशीमा मात्र पुर्‍याउँछन्, सुरु गर्दैनन्।",
        en: "Purkinje fibres conduct the impulse through ventricles rather than initiating pace.",
      },
    },
    explanation: {
      ne: "Sinoatrial (SA) node दायाँ अलिन्दमा रही प्रति मिनेट करिब $70–75$ पटक विद्युतीय आवेग उत्पन्न गर्छ।",
      en: "The Sinoatrial (SA) node in the right atrium initiates action potentials (~72 bpm).",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Deep Zoo 03: Functional Unit of Kidney & Loop of Henle",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "zoology", "excretion"],
    ne: "नेफ्रोनको कुन भागले प्रतितप्रवाह तन्त्र (Counter-current mechanism) मार्फत **पिसाब गाढा (Concentrate)** बनाउन प्रमुख भूमिका खेल्छ ?",
    en: "Which part of the nephron generates the medullary osmotic gradient essential for **concentrating urine** via counter-current multiplication?",
    options: [
      { id: "a", ne: "बोमनको क्याप्सुल (Bowman's capsule)", en: "Bowman's capsule" },
      { id: "b", ne: "PCT (समीपस्थ कुण्डलित नली)", en: "Proximal convoluted tubule (PCT)" },
      { id: "c", ne: "हेन्लेको लुप (Loop of Henle) र भासा रेक्टा", en: "Loop of Henle & vasa recta" },
      { id: "d", ne: "मूत्रथैली (Urinary bladder)", en: "Urinary bladder" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "बोमनको क्याप्सुलमा अल्ट्राफिल्ट्रेसन मात्र हुन्छ।",
        en: "Bowman's capsule performs glomerular ultrafiltration.",
      },
      b: {
        ne: "PCT ले मुख्यतः ग्लुकोज, एमिनो एसिड र ~६५% पानी पुनःशोषण गर्छ तर हाइपरटोनिक ग्रेडिएन्ट बनाउँदैन।",
        en: "PCT reabsorbs nutrients iso-osmotically.",
      },
    },
    explanation: {
      ne: "मेडुलामा पसेको **Loop of Henle** र त्यसको समानान्तर **Vasa recta** ले काउन्टर-करेन्ट तन्त्र चलाएर पिसाब गाढा बनाउँछन्।",
      en: "The Loop of Henle (counter-current multiplier) and vasa recta (exchanger) maintain high medullary osmolarity.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Deep Zoo 04: Plasmodium Infective Stage to Humans",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "zoology", "parasitology"],
    ne: "पोथी एनोफिलिज लामखुट्टेले टोक्दा **मलेरिया परजीवी (Plasmodium)** कुन संक्रामक अवस्थामा मानव रगतमा प्रवेश गर्छ ?",
    en: "When an infected female *Anopheles* mosquito bites a human, *Plasmodium* enters the bloodstream as:",
    options: [
      { id: "a", ne: "मेरोज्वाइट (Merozoite)", en: "Merozoite" },
      { id: "b", ne: "ट्रोफोज्वाइट (Trophozoite)", en: "Trophozoite" },
      { id: "c", ne: "उकाइनेट (Ookinete)", en: "Ookinete" },
      { id: "d", ne: "स्पोरोज्वाइट (Sporozoite)", en: "Sporozoite" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "मेरोज्वाइट कलेजो र RBC भित्र अलैङ्गिक विभाजन (Schizogony) पछि बन्छ।",
        en: "Merozoites are released after liver/RBC schizogony.",
      },
      c: {
        ne: "उकाइनेट लामखुट्टेको पेटमा बन्ने चलायमान जाइगोट हो।",
        en: "Ookinete forms inside the mosquito midgut.",
      },
    },
    explanation: {
      ne: "लामखुट्टेको र्‍याल ग्रन्थिमा जम्मा भएका हँसिया आकारका **Sporozoites** मानवमा संक्रामक अवस्था हुन्।",
      en: "Sickle-shaped **sporozoites** stored in mosquito salivary glands are the infective stage to humans.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Deep Bot 01: Site of Calvin Cycle (Dark Reaction)",
    difficulty: 1,
    marks: 1,
    tags: ["cee", "botany", "photosynthesis"],
    ne: "क्लोरोप्लास्टको कुन भागमा **क्याल्विन चक्र (Calvin Cycle / Dark Reaction)** सम्पन्न हुन्छ ?",
    en: "Where inside the chloroplast does the **Calvin cycle** (carbon fixation) occur?",
    options: [
      { id: "a", ne: "स्ट्रोमा (Stroma)", en: "Stroma" },
      { id: "b", ne: "थाइलाकोइड झिल्ली (Thylakoid membrane / Grana)", en: "Thylakoid membrane (Grana)" },
      { id: "c", ne: "माइटोकन्ड्रियल क्रिस्टे", en: "Mitochondrial cristae" },
      { id: "d", ne: "राइबोसोम", en: "Ribosome" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "थाइलाकोइड/ग्रानामा प्रकाश प्रतिक्रिया (Light reaction: ATP र NADPH उत्पादन) हुन्छ।",
        en: "Grana/thylakoids host the light-dependent reactions.",
      },
      c: {
        ne: "क्रिस्टेमा कोशिकीय श्वसनको ETS हुन्छ, प्रकाश संश्लेषण होइन।",
        en: "Cristae belong to mitochondria for aerobic respiration.",
      },
    },
    explanation: {
      ne: "ग्रानाबाट बनेको ATP र NADPH प्रयोग गरी **Stroma** भित्र RuBisCO इन्जाइमले $\\text{CO}_2$ स्थिरीकरण गर्छ।",
      en: "Light reactions happen in thylakoid membranes, whereas enzymatic $\\text{CO}_2$ fixation occurs in the **stroma**.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Deep Bot 02: C4 Plants First Stable CO2 Fixation Product",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "botany", "photosynthesis"],
    ne: "मकै र उखु जस्ता $C_4$ बिरुवामा PEP कार्बोक्सिलेजद्वारा $\\text{CO}_2$ स्थिरीकरण गर्दा बन्ने **पहिलो स्थायी यौगिक** कुन हो ?",
    en: "What is the **first stable product** of $\\text{CO}_2$ fixation in $C_4$ plants like maize and sugarcane?",
    options: [
      { id: "a", ne: "३-PGA (३-कार्बन यौगिक)", en: "3-Phosphoglycerate (3-PGA)" },
      { id: "b", ne: "अक्सालोएसिटिक अम्ल (OAA — ४-कार्बन यौगिक)", en: "Oxaloacetic acid (OAA — 4C)" },
      { id: "c", ne: "पाइरुभिक अम्ल", en: "Pyruvic acid" },
      { id: "d", ne: "म्यालिक अम्ल (Malate) होइन — पहिले OAA बन्छ!", en: "RuBP" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "३-PGA त $C_3$ चक्रको पहिलो स्थायी यौगिक हो।",
        en: "3-PGA is the first stable product in C3 plants.",
      },
      d: {
        ne: "RuBP $C_3$ मा $\\text{CO}_2$ ग्राहक अणु हो, उत्पादन होइन।",
        en: "RuBP is the C3 acceptor molecule.",
      },
    },
    explanation: {
      ne: "मेसोफिल कोषमा $\\text{PEP (3C)} + \\text{HCO}_3^- \\xrightarrow{\\text{PEPcase}} \\text{OAA (4C)}$ बन्ने हुनाले यिनलाई $C_4$ बिरुवा भनिन्छ।",
      en: "In mesophyll cells, PEPcase fixes carbon into 4-carbon **oxaloacetic acid (OAA)**.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Deep Bot 03: Plant Hormone for Apical Dominance & Parthenocarpy",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "botany", "phytohormones"],
    ne: "कुन पादप हर्मोनले **शीर्ष प्रभाविता (Apical Dominance)** कायम राख्छ र बीजरहित फल (Parthenocarpy) बनाउन मद्दत गर्छ ?",
    en: "Which plant hormone maintains **apical dominance** and induces parthenocarpy (seedless tomatoes)?",
    options: [
      { id: "a", ne: "साइटोकाइनिन (Cytokinin)", en: "Cytokinin" },
      { id: "b", ne: "एब्सिसिक अम्ल (ABA)", en: "Abscisic acid (ABA)" },
      { id: "c", ne: "अक्सिन (Auxin — IAA)", en: "Auxin (IAA)" },
      { id: "d", ne: "इथिलीन (Ethylene)", en: "Ethylene" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "साइटोकाइनिनले पार्श्व कोपिला (Lateral buds) बढाई शीर्ष प्रभाविता घटाउँछ।",
        en: "Cytokinin promotes lateral bud outgrowth, opposing apical dominance.",
      },
      b: {
        ne: "ABA तनाव हर्मोन (Stress hormone) हो जसले रन्ध्र बन्द गर्छ।",
        en: "ABA inhibits growth and induces stomatal closure.",
      },
    },
    explanation: {
      ne: "शूट टिपमा बन्ने **Auxin (IAA)** ले तल्ला पार्श्व कोपिलाको वृद्धि रोकी शीर्ष प्रभाविता र अनिषेकफलन गराउँछ।",
      en: "**Auxin** synthesized at shoot apices inhibits lateral buds (apical dominance) and stimulates parthenocarpic fruit set.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Deep Bot 04: Triple Fusion & Endosperm Ploidy in Angiosperms",
    difficulty: 5,
    marks: 1,
    tags: ["cee", "botany", "reproduction"],
    ne: "फूल फुल्ने बिरुवा (Angiosperms) मा **द्वैत निषेचन (Double Fertilization)** अन्तर्गत त्रिक संलयन (Triple fusion) बाट बन्ने भ्रूणपोष (Endosperm) को क्रोमोजोम संख्या कति गुणित (Ploidy) हुन्छ ?",
    en: "In angiosperms, **triple fusion** during double fertilization produces primary endosperm nucleus (PEN) that is:",
    options: [
      { id: "a", ne: "अगुणित ($n$)", en: "Haploid ($n$)" },
      { id: "b", ne: "द्विगुणित ($2n$)", en: "Diploid ($2n$)" },
      { id: "c", ne: "चतुर्गुणित ($4n$)", en: "Tetraploid ($4n$)" },
      { id: "d", ne: "त्रिगुणित ($3n$)", en: "Triploid ($3n$)" },
    ],
    correct: "d",
    whyWrong: {
      b: {
        ne: "अण्डा कोष र एक नर युग्मक मिलेर बन्ने जाइगोट पो $2n$ हुन्छ।",
        en: "Syngamy yields a diploid (2n) zygote; triple fusion involves three haploid nuclei.",
      },
      a: {
        ne: "अनावृतबीजी (Gymnosperms) को भ्रूणपोष मात्र निषेचनअगाडि नै अगुणित ($n$) हुन्छ।",
        en: "Haploid (n) endosperm is characteristic of gymnosperms.",
      },
    },
    explanation: {
      ne: "एक अगुणित नर युग्मक ($n$) + दुई ध्रुवीय न्युक्लियस ($n + n$) मिल्दा त्रिगुणित **$3n$ भ्रूणपोष** बन्छ।",
      en: "One haploid male gamete ($n$) fuses with the two polar nuclei ($n+n$), yielding a **triploid ($3n$) endosperm**.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "CEE Deep Phys 01: SI Unit of Magnetic Flux & Tesla Relation",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "physics", "magnetism"],
    ne: "चुम्बकीय प्रवाह घनत्व (Magnetic field $B$) को एकाइ टेस्ला (Tesla) तलका मध्ये कुनसँग बराबर छ ?",
    en: "One **Tesla** (unit of magnetic flux density $B$) is equivalent to:",
    options: [
      {
        id: "a",
        ne: "$\\text{Wb/m}^2$ ($\\text{N}\\cdot\\text{A}^{-1}\\text{m}^{-1}$)",
        en: "$\\text{Wb/m}^2$ ($\\text{N}\\cdot\\text{A}^{-1}\\text{m}^{-1}$)",
      },
      { id: "b", ne: "$\\text{Wb}\\cdot\\text{m}^2$", en: "$\\text{Wb}\\cdot\\text{m}^2$" },
      { id: "c", ne: "$\\text{J/A}$", en: "$\\text{J/A}$" },
      { id: "d", ne: "$\\text{V}\\cdot\\text{s}$", en: "$\\text{V}\\cdot\\text{s}$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$\\Phi = B \\cdot A$ भएकाले $B = \\Phi / A = \\text{Wb/m}^2$ हुन्छ।",
        en: "Divide flux (Wb) by area (m²), do not multiply.",
      },
      d: {
        ne: "$\\text{V}\\cdot\\text{s}$ त चुम्बकीय प्रवाह (Weber) मात्र हो।",
        en: "V·s equals Weber (magnetic flux), not Tesla.",
      },
    },
    explanation: {
      ne: "$B = \\frac{\\Phi}{A} = \\frac{\\text{Wb}}{\\text{m}^2}$ र लोरेन्ज बल $F = BIl$ बाट $B = \\frac{F}{Il} = \\text{N}/(\\text{A}\\cdot\\text{m})$।",
      en: "$1\\text{ T} = 1\\text{ Wb/m}^2 = 1\\text{ N}\\cdot\\text{A}^{-1}\\text{m}^{-1}$.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "CEE Deep Phys 02: Equivalent Resistance in Parallel Wire Stretch",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "physics", "electricity"],
    ne: "यदि प्रतिरोध $R$ भएको तामाको तारलाई आयतन स्थिर राखी **दोब्बर लम्बाइ ($2L$)** मा तन्काइयो भने नयाँ प्रतिरोध कति हुन्छ ?",
    en: "A wire of resistance $R$ is stretched uniformly at constant volume to **twice its original length**. Its new resistance becomes:",
    options: [
      { id: "a", ne: "$2R$", en: "$2R$" },
      { id: "b", ne: "$4R$", en: "$4R$" },
      { id: "c", ne: "$R/2$", en: "$R/2$" },
      { id: "d", ne: "$8R$", en: "$8R$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "लम्बाइ दोब्बर हुँदा अनुप्रस्थ काट क्षेत्रफल $A$ पनि आधा हुन्छ, त्यसैले केवल $2R$ हुँदैन।",
        en: "Stretching halves cross-sectional area A too.",
      },
      c: {
        ne: "तार तन्काउँदा प्रतिरोध घट्दैन, $n^2$ गुणाले बढ्छ।",
        en: "Resistance increases when stretched, not decreases.",
      },
    },
    explanation: {
      ne: "आयतन $AL$ स्थिर भएकाले $R = \\rho\\frac{L^2}{V} \\propto L^2$, अतः $L \\to 2L \\implies R' = 2^2 R = 4R$।",
      en: "At constant volume, $R = \\rho L^2/V \\propto L^2$, so doubling length multiplies resistance by $2^2 = 4$.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "CEE Deep Phys 03: de Broglie Wavelength Proton vs Alpha Particle",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "physics", "modern"],
    ne: "समान विभवान्तर $V$ बाट त्वरित गरिएको प्रोटोन ($m, q$) र अल्फा कण ($4m, 2q$) को डी-ब्रोग्ली तरङ्गदैर्घ्य अनुपात $\\lambda_p : \\lambda_\\alpha$ कति हुन्छ ?",
    en: "A proton ($m, q$) and an $\\alpha$-particle ($4m, 2q$) are accelerated from rest through the same potential difference $V$. The ratio $\\lambda_p : \\lambda_\\alpha$ is:",
    options: [
      { id: "a", ne: "$2 : 1$", en: "$2 : 1$" },
      { id: "b", ne: "$4 : 1$", en: "$4 : 1$" },
      { id: "c", ne: "$2\\sqrt{2} : 1$", en: "$2\\sqrt{2} : 1$" },
      { id: "d", ne: "$1 : 2$", en: "$1 : 2$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "पिण्ड र आवेश दुवैको गुणनफल $mq$ को वर्गमूल लिनुपर्छ: $\\sqrt{4 \\times 2} = \\sqrt{8}$।",
        en: "Both m and q are larger for alpha: √(4×2) = √8 = 2√2.",
      },
      d: { ne: "हल्का कण (प्रोटोन) को तरङ्गदैर्घ्य लामो हुन्छ।", en: "Lighter particles have longer wavelength." },
    },
    explanation: {
      ne: "$\\lambda = \\frac{h}{\\sqrt{2mqV}} \\implies \\frac{\\lambda_p}{\\lambda_\\alpha} = \\sqrt{\\frac{m_\\alpha q_\\alpha}{m_p q_p}} = \\sqrt{4 \\times 2} = 2\\sqrt{2} : 1$।",
      en: "With $\\lambda \\propto 1/\\sqrt{mq}$, $\\lambda_p / \\lambda_\\alpha = \\sqrt{4\\cdot 2} = 2\\sqrt{2} : 1$.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "CEE Deep Chem 01: Strongest Acid Among Oxyacids of Chlorine",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "chemistry", "inorganic"],
    ne: "निम्न क्लोरिनका अक्सिअम्लहरू (Oxyacids) मध्ये जलीय घोलमा **सबैभन्दा बलियो अम्ल (Strongest acid)** कुन हो ?",
    en: "Which oxyacid of chlorine is the **strongest acid** in aqueous solution?",
    options: [
      { id: "a", ne: "$\\text{HOCl}$", en: "$\\text{HOCl}$" },
      { id: "b", ne: "$\\text{HClO}_2$", en: "$\\text{HClO}_2$" },
      { id: "c", ne: "$\\text{HClO}_3$", en: "$\\text{HClO}_3$" },
      { id: "d", ne: "$\\text{HClO}_4$ (परक्लोरिक अम्ल)", en: "$\\text{HClO}_4$ (Perchloric acid)" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$HOCl$ मा क्लोरिनको अक्सिडेशन संख्या $+1$ मात्र छ, यो कमजोर अम्ल हो।",
        en: "HOCl (+1 oxidation state) is a weak acid.",
      },
      c: {
        ne: "$HClO_3$ (+5) बलियो भए पनि $+7$ अवस्थाको $HClO_4$ को कन्जुगेट बेस बढी स्थिर हुन्छ।",
        en: "ClO4⁻ is more resonance-stabilized than ClO3⁻.",
      },
    },
    explanation: {
      ne: "केन्द्रीय परमाणुको अक्सिडेशन अवस्था जति उच्च (+7 in $\\text{HClO}_4$), कन्जुगेट बेस $\\text{ClO}_4^-$ त्यति धेरै अनुनाद-स्थिर र अम्ल त्यति बलियो हुन्छ।",
      en: "Acid strength increases with central atom oxidation state: $\\text{HOCl} < \\text{HClO}_2 < \\text{HClO}_3 < \\text{HClO}_4$.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "CEE Deep Chem 02: IUPAC Name of Neo-Pentane",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "chemistry", "organic"],
    ne: "**नियो-पेन्टेन (Neopentane)** अणु $C(CH_3)_4$ को सही IUPAC नाम कुन हो ?",
    en: "What is the correct IUPAC name of **neopentane**, $\\text{C}(\\text{CH}_3)_4$?",
    options: [
      { id: "a", ne: "२,२-डाइमिथाइलप्रोपेन (2,2-Dimethylpropane)", en: "2,2-Dimethylpropane" },
      { id: "b", ne: "२-मिथाइलब्युटेन", en: "2-Methylbutane" },
      { id: "c", ne: "पेन्टेन", en: "Pentane" },
      { id: "d", ne: "१,१,१-ट्राइमिथाइलइथेन", en: "1,1,1-Trimethylethane" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "२-मिथाइलब्युटेन त **आइसो-पेन्टेन** (Isopentane) को नाम हो।", en: "2-Methylbutane is isopentane." },
      d: {
        ne: "सबैभन्दा लामो कार्बन श्रृंखला ३ कार्बन (प्रोपेन) को छ, २ कार्बनको होइन।",
        en: "Longest continuous carbon chain contains 3 carbons (propane), not 2.",
      },
    },
    explanation: {
      ne: "मुख्य ३-कार्बन श्रृंखलामा दुवै मिथाइल शाखा बीचको कार्बन २ मा बसेको हुनाले **2,2-dimethylpropane** नाम हुन्छ।",
      en: "Longest chain has 3 carbons with two methyl groups on C-2 → **2,2-dimethylpropane**.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "CEE Deep Chem 03: Van't Hoff Factor for Dilute K4[Fe(CN)6]",
    difficulty: 5,
    marks: 1,
    tags: ["cee", "chemistry", "solutions"],
    ne: "पूर्ण वियोजन (100% dissociation) मान्दा जटिल लवण $\\text{K}_4[\\text{Fe(CN)}_6]$ को भ्यान्ट हफ गुणक (**van't Hoff factor $i$**) कति हुन्छ ?",
    en: "Assuming complete dissociation in dilute water, what is the **van't Hoff factor ($i$)** of $\\text{K}_4[\\text{Fe(CN)}_6]$?",
    options: [
      { id: "a", ne: "$11$", en: "$11$" },
      { id: "b", ne: "$5$", en: "$5$" },
      { id: "c", ne: "$2$", en: "$2$" },
      { id: "d", ne: "$7$", en: "$7$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "कोष्ठकभित्रका लिग्यान्ड $\\text{CN}^-$ पानीमा छुट्टिँदैनन्!",
        en: "Ligands inside the coordination sphere do not ionize.",
      },
      c: {
        ne: "जम्मा ४ पोटासियम र १ फेरोसायनाइड गरी कुल ५ आयन बन्छन्।",
        en: "Four K⁺ plus one [Fe(CN)6]⁴⁻ totals 5 ions, not 2.",
      },
    },
    explanation: {
      ne: "$\\text{K}_4[\\text{Fe(CN)}_6] \\to 4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-}$ बाट कुल $4 + 1 = 5$ आयन बन्ने भएकाले $i = 5$ हुन्छ।",
      en: "Dissociation yields $4\\text{ K}^+$ and $1\\text{ [Fe(CN)}_6]^{4-}$ ions → $i = 5$.",
    },
  },
  {
    nodeCode: "ent-cee-mat",
    title: "CEE Deep MAT 01: Blood Relation Deduction Puzzle",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "mat", "reasoning"],
    ne: "एक फोटोतर्फ औँल्याउँदै सीताले भनिन्, 'ऊ मेरो हजुरबुबाका एकमात्र छोराको छोरा हो।' सीतासँग फोटोको व्यक्तिको नाता के पर्छ ?",
    en: "Pointing to a photograph, Sita says, 'He is the son of the only son of my grandfather.' How is the boy in the photo related to Sita?",
    options: [
      { id: "a", ne: "काका (Uncle)", en: "Uncle" },
      { id: "b", ne: "बुबा (Father)", en: "Father" },
      { id: "c", ne: "दाइ वा भाइ (Brother)", en: "Brother" },
      { id: "d", ne: "छोरा (Son)", en: "Son" },
    ],
    correct: "c",
    whyWrong: {
      b: {
        ne: "हजुरबुबाका एकमात्र छोरा सीताका बुबा हुन्; बुबाको छोरा चाहिँ भाइ/दाइ हुन्छ।",
        en: "Grandfather's only son is Sita's father; his son is her brother.",
      },
      a: { ne: "'एकमात्र छोरा' भनेकाले काका सम्भव छैन।", en: "'Only son' rules out uncles." },
    },
    explanation: {
      ne: "सीताको हजुरबुबाको एकमात्र छोरा = सीताका बुबा; र बुबाको छोरा = सीताको **दाइ वा भाइ**।",
      en: "Only son of Sita's grandfather = Sita's father; son of Sita's father = her **brother**.",
    },
  },
  {
    nodeCode: "ent-cee-mat",
    title: "CEE Deep MAT 02: Number Matrix Missing Cell Rule",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "mat", "series"],
    ne: "अङ्क श्रेणी **3, 10, 29, 66, 127, ?** मा प्रश्नवाचक चिन्हको स्थानमा कुन सङ्ख्या आउँछ ?",
    en: "Find the next term in the series: **3, 10, 29, 66, 127, ?**",
    options: [
      { id: "a", ne: "$196$", en: "$196$" },
      { id: "b", ne: "$216$", en: "$216$" },
      { id: "c", ne: "$214$", en: "$214$" },
      { id: "d", ne: "$218$", en: "$218$" },
    ],
    correct: "d",
    whyWrong: {
      b: {
        ne: "$216 = 6^3$ हो, तर यहाँ प्रत्येक पद $n^3 + 2$ नियममा छ।",
        en: "Series follows n³ + 2, so add 2 to 6³ = 216.",
      },
      c: { ne: "$6^3 - 2 = 214$ हो, जबकि सबै पद $+2$ नियममा छन्।", en: "Pattern uses +2, not -2." },
    },
    explanation: {
      ne: "$1^3+2=3,\\; 2^3+2=10,\\; 3^3+2=29,\\; 4^3+2=66,\\; 5^3+2=127 \\implies 6^3+2 = 216+2 = 218$।",
      en: "Each term follows $n^3 + 2$ for $n = 1, 2, 3, 4, 5 \\implies 6^3 + 2 = 218$.",
    },
  },

  // ── Loksewa GK & IQ (8 MCQs) ──────────────────────────────────────────────
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Deep GK 01: Seven Provinces of Nepal Count",
    difficulty: 1,
    marks: 1,
    tags: ["loksewa", "gk", "nepal"],
    ne: "नेपालको संविधान २०७२ अनुसार नेपालमा जम्मा कति वटा **जिल्ला (Districts)** कायम गरिएका छन् ?",
    en: "How many administrative **districts** exist in Nepal under the federal constitution structure?",
    options: [
      { id: "a", ne: "$77$ जिल्ला", en: "$77$ districts" },
      { id: "b", ne: "$75$ जिल्ला", en: "$75$ districts" },
      { id: "c", ne: "$78$ जिल्ला", en: "$78$ districts" },
      { id: "d", ne: "$76$ जिल्ला", en: "$76$ districts" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "नवलपरासी र रुकुम विभाजन भई पूर्वी/पश्चिमी बनेपछि $75$ बाट $77$ पुगेको हो।",
        en: "Splitting Nawalparasi and Rukum increased the total from 75 to 77.",
      },
      c: { ne: "कुल स्थानीय तह $753$ र जिल्ला $77$ वटा छन्।", en: "There are 77 districts across 7 provinces." },
    },
    explanation: {
      ne: "नवलपरासी (बर्दघाट सुस्ता पूर्व र पश्चिम) र रुकुम (पूर्व र पश्चिम) विभाजनपछि नेपालमा **७७ जिल्ला** रहेका छन्।",
      en: "Following the split of Nawalparasi and Rukum, Nepal comprises **77 districts**.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Deep GK 02: Deepest Gorge & Kaligandaki Basin",
    difficulty: 2,
    marks: 1,
    tags: ["loksewa", "gk", "geography"],
    ne: "अन्नपूर्ण र धवलागिरि हिमालको बीचबाट बग्ने विश्वकै गहिरो **अन्ध गल्छी (Dana Gorge)** कुन नदीले बनाएको हो ?",
    en: "Which river in Nepal carves the world's deepest gorge (**Andha Galchi / Dana Gorge**) between Annapurna and Dhaulagiri?",
    options: [
      { id: "a", ne: "कर्णाली नदी", en: "Karnali River" },
      { id: "b", ne: "कालीगण्डकी नदी", en: "Kaligandaki River" },
      { id: "c", ne: "अरुण नदी", en: "Arun River" },
      { id: "d", ne: "त्रिशूली नदी", en: "Trishuli River" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "कर्णाली नेपालको सबैभन्दा लामो नदी ($507\\text{ km}$) हो, अन्ध गल्छी म्याग्दीको कालीगण्डकीमा पर्छ।",
        en: "Karnali is Nepal's longest river; Dana Gorge is formed by the Kaligandaki in Myagdi.",
      },
      c: { ne: "अरुण नदीले अरुण उपत्यका बनाएको छ।", en: "Arun flows through the eastern Arun Valley." },
    },
    explanation: {
      ne: "मुस्ताङबाट बग्दै आउने **कालीगण्डकी नदी** ले म्याग्दीको दाना क्षेत्रमा करिब ५,५७० मिटर गहिरो अन्ध गल्छी बनाएको छ।",
      en: "The **Kaligandaki River** flows between two 8,000ers in Myagdi to carve the deep Dana Gorge.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Deep GK 03: Fundamental Rights Articles in Constitution 2072",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "gk", "constitution"],
    ne: "नेपालको संविधान २०७२ को भाग ३ मा जम्मा कति वटा **मौलिक हक (Fundamental Rights)** को व्यवस्था गरिएको छ ?",
    en: "How many **Fundamental Rights** are enshrined in Part 3 (Articles 16–46) of the Constitution of Nepal 2072?",
    options: [
      { id: "a", ne: "$25$ वटा", en: "$25$" },
      { id: "b", ne: "$33$ वटा", en: "$33$" },
      { id: "c", ne: "$31$ वटा (धारा १६ देखि ४६ सम्म)", en: "$31$ (Articles 16 to 46)" },
      { id: "d", ne: "$13$ वटा", en: "$13$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "भाग ३ मा धारा १६ बाट ४६ सम्म गन्दा ३१ वटा मौलिक हक पुग्छन्।",
        en: "Count inclusive from Article 16 through 46 = 31 rights.",
      },
      d: {
        ne: "१३ वटा त २०४७ सालको संविधानमा वा अन्य अनुसूचीमा थिएन; मौलिक हक ३१ छन्।",
        en: "There are 31 fundamental rights in the 2072 Constitution.",
      },
    },
    explanation: {
      ne: "नेपालको संविधानको भाग ३ मा धारा १६ (सम्मानपूर्वक बाँच्न पाउने हक) देखि धारा ४६ (संवैधानिक उपचारको हक) सम्म **३१ मौलिक हक** छन्।",
      en: "Part 3 spans Articles 16 through 46, guaranteeing **31 Fundamental Rights**.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Deep GK 04: Nepal Ratification of UN Charter & SAARC HQ",
    difficulty: 4,
    marks: 1,
    tags: ["loksewa", "gk", "international"],
    ne: "नेपाल संयुक्त राष्ट्रसङ्घ (UNO) को सदस्य **सन् १९५५ डिसेम्बर १४** मा बन्दा नेपालले सदस्यताका लागि कहिले आवेदन दिएको थियो ?",
    en: "Nepal was admitted to the United Nations on December 14, 1955. In which year did Nepal submit its formal UN membership application?",
    options: [
      { id: "a", ne: "सन् १९५१ फेब्रुअरी", en: "February 1951" },
      { id: "b", ne: "सन् १९५५ जनवरी", en: "January 1955" },
      { id: "c", ne: "सन् १९४५ अक्टोबर", en: "October 1945" },
      { id: "d", ne: "सन् १९४९ फेब्रुअरी १३", en: "February 13, 1949" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "१९४९ मा पद्मशमशेर होइन मोहनशमशेरको पालामा आवेदन दिइएको थियो।",
        en: "Application was sent in February 1949 during Mohan Shumsher's premiership.",
      },
      c: { ne: "१९४५ अक्टोबर २४ UNO स्थापना मिति हो।", en: "October 1945 was the UN founding date." },
    },
    explanation: {
      ne: "नेपालले **सन् १९४९ फेब्रुअरी १३** मा आवेदन पठाएको थियो र 'प्याकेज डिल' अन्तर्गत **१९५५ डिसेम्बर १४** मा १६ राष्ट्रसँगै UN सदस्य बनेको हो।",
      en: "Nepal applied on **Feb 13, 1949** and gained admission alongside 15 nations on Dec 14, 1955.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Deep IQ 01: Clock Angle at 3:30",
    difficulty: 2,
    marks: 1,
    tags: ["loksewa", "iq", "clock"],
    ne: "घडीमा ठिक **३:३०** बज्दा घण्टा सुई र मिनेट सुईबीच कति डिग्रीको न्यून कोण बन्छ ?",
    en: "What is the acute angle between the hour hand and minute hand of a clock at **3:30**?",
    options: [
      { id: "a", ne: "$75^\\circ$", en: "$75^\\circ$" },
      { id: "b", ne: "$90^\\circ$", en: "$90^\\circ$" },
      { id: "c", ne: "$60^\\circ$", en: "$60^\\circ$" },
      { id: "d", ne: "$105^\\circ$", en: "$105^\\circ$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "३:३० मा घण्टा सुई ३ मा स्थिर नबसी ३ र ४ को ठीक बीच ($105^\\circ$) मा सरिसकेको हुन्छ।",
        en: "The hour hand moves 15° past 3 in 30 minutes.",
      },
      d: {
        ne: "$105^\\circ$ केवल घण्टा सुईको १२ बाट कोण हो, दुई सुईबीचको फरक होइन।",
        en: "Subtract minute hand position 180° - 105° = 75°.",
      },
    },
    explanation: {
      ne: "सूत्र $\\theta = |30H - \\frac{11}{2}M| = |30(3) - 5.5(30)| = |90 - 165| = 75^\\circ$।",
      en: "$\\theta = |30(3) - \\frac{11}{2}(30)| = |90 - 165| = 75^\\circ$.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Deep IQ 02: Coding-Decoding Alphabet Shift",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "iq", "coding"],
    ne: "यदि कुनै कोड भाषामा `NEPAL` लाई `OGSFP` लेखिन्छ भने `WATER` लाई के लेखिन्छ ?",
    en: "In a certain code, `NEPAL` (+1, +2, +3, +4, +5) is written as `OGSFP`. How is `WATER` written in that code?",
    options: [
      { id: "a", ne: "`XCVIW`", en: "`XCVIW`" },
      { id: "b", ne: "`XCWIW`", en: "`XCWIW`" },
      { id: "c", ne: "`XBVIW`", en: "`XBVIW`" },
      { id: "d", ne: "`XCWIV`", en: "`XCWIV`" },
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "तेस्रो अक्षर T + 3 = W हुन्छ, V होइन।", en: "3rd letter T + 3 = W (20 + 3 = 23)." },
      c: { ne: "दोस्रो अक्षर A + 2 = C र तेस्रो T + 3 = W हुन्छ।", en: "Check +2 on A -> C and +3 on T -> W." },
    },
    explanation: {
      ne: "प्रत्येक अक्षरमा क्रमशः $+1, +2, +3, +4, +5$ जोड्दा: W+1=X, A+2=C, T+3=W, E+4=I, R+5=W $\\implies$ **`XCWIW`**।",
      en: "W+1=X, A+2=C, T+3=W, E+4=I, R+5=W → **`XCWIW`**.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Deep IQ 03: Calendar Day of Week Forward Offset",
    difficulty: 4,
    marks: 1,
    tags: ["loksewa", "iq", "calendar"],
    ne: "यदि आज **सोमबार** हो भने ठिक **६५ दिनपछि** कुन बार पर्छ ?",
    en: "If today is **Monday**, what day of the week will it be after **65 days**?",
    options: [
      { id: "a", ne: "मङ्गलबार (Tuesday)", en: "Tuesday" },
      { id: "b", ne: "बिहीबार (Thursday)", en: "Thursday" },
      { id: "c", ne: "बुधबार (Wednesday)", en: "Wednesday" },
      { id: "d", ne: "शुक्रबार (Friday)", en: "Friday" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$65 \\div 7$ मा शेष $2$ आउँछ ($63 + 2$), त्यसैले सोमबार + २ दिन = बुधबार।",
        en: "65 mod 7 = 2, not 1.",
      },
      b: { ne: "सोमबारमा ३ होइन २ दिन मात्र जोड्नुहोस्।", en: "Add 2 days to Monday -> Wednesday." },
    },
    explanation: {
      ne: "$65 = 9 \\times 7 + 2$ भएकाले २ अतिरिक्त दिन (Odd days) बाँकी रहन्छन्: सोमबार + २ = **बुधबार**।",
      en: "$65 \\equiv 2 \\pmod 7$; Monday $+ 2\\text{ days} =$ **Wednesday**.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Deep IQ 04: Venn Diagram Total Set Exclusion",
    difficulty: 5,
    marks: 1,
    tags: ["loksewa", "iq", "venn"],
    ne: "६० जना विद्यार्थीको कक्षामा ३५ जनाले नेपाली, ३० जनाले अङ्ग्रेजी मन पराउँछन् र ५ जनाले दुवै मन पराउँदैनन् भने **कति जनाले दुवै विषय** मन पराउँछन् ?",
    en: "In a class of 60 students, 35 like Nepali, 30 like English, and 5 like neither. How many like **both**?",
    options: [
      { id: "a", ne: "$5$", en: "$5$" },
      { id: "b", ne: "$15$", en: "$15$" },
      { id: "c", ne: "$20$", en: "$20$" },
      { id: "d", ne: "$10$", en: "$10$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$35 + 30 - 60 = 5$ लेख्दा 'कुनै पनि मन नपराउने ५ जना' घटाउन छुटेको छ।",
        en: "Union is 60 - 5 = 55, so 35 + 30 - 55 = 10.",
      },
      b: {
        ne: "अङ्क योग जाँच्नुहोस्: $25 + 10 + 20 + 5 = 60$।",
        en: "Check total: 25 (only N) + 10 (both) + 20 (only E) + 5 (neither) = 60.",
      },
    },
    explanation: {
      ne: "$n(N\\cup E) = 60 - 5 = 55 \\implies n(N\\cap E) = 35 + 30 - 55 = 10$।",
      en: "At least one $= 60 - 5 = 55$; both $= 35 + 30 - 55 = 10$.",
    },
  },

  // ── CMAT & BSc CSIT (8 MCQs) ──────────────────────────────────────────────
  {
    nodeCode: "ent-cmat-quant",
    title: "CMAT Deep Quant 01: Successive Percentage Discount Net Effect",
    difficulty: 1,
    marks: 1,
    tags: ["cmat", "csit", "quant"],
    ne: "$20\\%$ र $10\\%$ का दुई क्रमिक छुट (Successive discounts) कुन एकल छुट प्रतिशत बराबर हुन्छ ?",
    en: "Two successive discounts of $20\\%$ and $10\\%$ are equivalent to a single discount of:",
    options: [
      { id: "a", ne: "$28\\%$", en: "$28\\%$" },
      { id: "b", ne: "$30\\%$", en: "$30\\%$" },
      { id: "c", ne: "$25\\%$", en: "$25\\%$" },
      { id: "d", ne: "$22\\%$", en: "$22\\%$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "दोस्रो छुट घटिसकेको मूल्य $80$ मा लाग्ने भएकाले सोझै $20+10=30\\%$ हुँदैन।",
        en: "The second discount applies to 80%, not 100%.",
      },
      c: { ne: "सूत्र $a + b - \\frac{ab}{100}$ प्रयोग गर्नुहोस्।", en: "Use a + b - ab/100 = 30 - 2 = 28%." },
    },
    explanation: {
      ne: "१०० बाट २०% घट्दा ८०, अनि ८० को १०% (=८) घट्दा ७२ $\\implies$ जम्मा छुट $= 100 - 72 = 28\\%$।",
      en: "$100 \\times 0.8 \\times 0.9 = 72$, yielding an effective discount of $28\\%$.",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "CMAT Deep Quant 02: Work & Time Combined Efficiency",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "csit", "quant"],
    ne: "$A$ ले एक काम $12$ दिनमा र $B$ ले सोही काम $18$ दिनमा पूरा गर्दछन्। दुवै मिलेर सँगै काम गरे कति दिनमा सकिन्छ ?",
    en: "$A$ can finish a task in $12$ days and $B$ in $18$ days. Working together, how long will they take?",
    options: [
      { id: "a", ne: "$15$ दिन", en: "$15$ days" },
      { id: "b", ne: "$7.2$ दिन ($7\\frac{1}{5}$)", en: "$7.2$ days" },
      { id: "c", ne: "$6$ दिन", en: "$6$ days" },
      { id: "d", ne: "$8$ दिन", en: "$8$ days" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "दुवै मिलेर काम छिटो सक्छन्; औसत $(12+18)/2$ लिन मिल्दैन।",
        en: "Joint time must be shorter than 12 days.",
      },
      c: {
        ne: "$12$ र $12$ दिन भए मात्र ६ दिन लाग्छ; यहाँ $18 > 12$ छ।",
        en: "Two 12-day workers would take 6 days; B is slower.",
      },
    },
    explanation: {
      ne: "संयुक्त समय $= \\frac{12 \\times 18}{12 + 18} = \\frac{216}{30} = 7.2$ दिन।",
      en: "Combined rate $= \\frac{1}{12} + \\frac{1}{18} = \\frac{5}{36}$ per day $\\implies \\frac{36}{5} = 7.2$ days.",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "CMAT Deep Quant 03: Compound vs Simple Interest 2-Year Difference",
    difficulty: 4,
    marks: 1,
    tags: ["cmat", "csit", "quant"],
    ne: "यदि $10\\%$ वार्षिक ब्याजदरमा २ वर्षका लागि चक्रवृद्धि ब्याज र साधारण ब्याजबीचको अन्तर **रु. २५** छ भने मूलधन $P$ कति होला ?",
    en: "If the difference between Compound Interest and Simple Interest at $10\\%$ p.a. for $2$ years is **Rs. 25**, find the principal $P$.",
    options: [
      { id: "a", ne: "रु. १,२५०", en: "Rs. 1,250" },
      { id: "b", ne: "रु. ५,०००", en: "Rs. 5,000" },
      { id: "c", ne: "रु. २,५००", en: "Rs. 2,500" },
      { id: "d", ne: "रु. २,०००", en: "Rs. 2,000" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "रुपैयाँ १,२५० को २ वर्षे CI-SI फरक $1250 \\times 0.01 = 12.5$ मात्र हुन्छ।",
        en: "At Rs. 1,250, 1% difference is only Rs. 12.5.",
      },
      b: { ne: "५,००० मा फरक रु. ५० आउँछ।", en: "Rs. 5,000 yields Rs. 50 difference." },
    },
    explanation: {
      ne: "२ वर्षे सूत्र $\\text{CI} - \\text{SI} = P\\left(\\frac{R}{100}\\right)^2 \\implies 25 = P(0.1)^2 = 0.01P \\implies P = \\text{रु. } 2,500$।",
      en: "$25 = P\\left(\\frac{10}{100}\\right)^2 = 0.01P \\implies P = \\text{Rs. } 2,500$.",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "CMAT Deep Verbal 01: Synonym of 'Ephemeral'",
    difficulty: 2,
    marks: 1,
    tags: ["cmat", "csit", "verbal"],
    ne: "अङ्ग्रेजी शब्द **`Ephemeral`** को सबैभन्दा मिल्दो समानार्थी (Synonym) कुन हो ?",
    en: "Choose the closest synonym for **`ephemeral`**:",
    options: [
      { id: "a", ne: "`Eternal` (शाश्वत)", en: "`Eternal`" },
      { id: "b", ne: "`Ponderous` (गह्रौँ)", en: "`Ponderous`" },
      { id: "c", ne: "`Meticulous` (सूक्ष्मदर्शी)", en: "`Meticulous`" },
      { id: "d", ne: "`Transitory` / Short-lived (क्षणभङ्गुर)", en: "`Transitory` (short-lived)" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`Eternal` त `Ephemeral` को ठिक विपरीतार्थक (Antonym) शब्द हो।",
        en: "`Eternal` is the exact antonym.",
      },
      c: {
        ne: "`Meticulous` भनेको अत्यन्त सावधान र मिहिनेती हुनु हो।",
        en: "`Meticulous` means showing great attention to detail.",
      },
    },
    explanation: {
      ne: "`Ephemeral` को अर्थ अति छोटो समय मात्र टिक्ने वा क्षणभङ्गुर (**Transitory / Fleeting**) हुन्छ।",
      en: "`Ephemeral` means lasting for a very short time → **transitory**.",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "CMAT Deep Verbal 02: Analogy Relationship (Architect : Blueprint)",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "csit", "verbal"],
    ne: "सम्बन्ध पूरा गर्नुहोस् — **`Architect : Blueprint :: Author : ?`**",
    en: "Complete the analogy — **`Architect : Blueprint :: Author : ?`**",
    options: [
      { id: "a", ne: "`Manuscript` (पाण्डुलिपि / मस्यौदा)", en: "`Manuscript`" },
      { id: "b", ne: "`Library` (पुस्तकालय)", en: "`Library`" },
      { id: "c", ne: "`Printer` (मुद्रक)", en: "`Printer`" },
      { id: "d", ne: "`Cement` (सिमेन्ट)", en: "`Cement`" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "पुस्तकालय भण्डारण स्थल हो, निर्माणाधीन योजना/मस्यौदा होइन।",
        en: "A library stores finished books rather than being the author's drafted plan.",
      },
      c: {
        ne: "मुद्रकले छाप्ने काम गर्छ, लेखकले लेख्ने प्रारम्भिक मस्यौदा `Manuscript` हो।",
        en: "Printer produces copies, whereas the author creates the manuscript.",
      },
    },
    explanation: {
      ne: "जसरी वास्तुकारले भवन बनाउनुअघि `Blueprint` तयार गर्छ, लेखकले पुस्तक प्रकाशनअघि `Manuscript` तयार गर्छ।",
      en: "An architect produces a blueprint as the foundational work before construction; an author writes a **manuscript** before publication.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "CMAT Deep Logic 01: BSc CSIT Boolean XOR Gate Truth Output",
    difficulty: 2,
    marks: 1,
    tags: ["csit", "cmat", "logic"],
    ne: "डिजिटल लजिकमा दुई-इनपुट **XOR गेट ($A \\oplus B$)** ले कहिले Output **`1`** दिन्छ ?",
    en: "In digital logic, a two-input **XOR gate ($A \\oplus B$)** outputs **`1`** if and only if:",
    options: [
      { id: "a", ne: "दुवै इनपुट `1` हुँदा", en: "Both inputs are `1`" },
      { id: "b", ne: "दुवै इनपुट फरक हुँदा (`A ≠ B`)", en: "The inputs differ (`0,1` or `1,0`)" },
      { id: "c", ne: "दुवै इनपुट बराबर हुँदा (`0,0` वा `1,1`)", en: "Both inputs are identical" },
      { id: "d", ne: "दुवै इनपुट `0` हुँदा", en: "Both inputs are `0`" },
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "दुवै `1` मा `AND` र `OR` गेटले `1` दिन्छन्, `XOR` ले `0` दिन्छ।", en: "1 XOR 1 evaluates to 0." },
      c: {
        ne: "समान इनपुटमा `1` दिने त `XNOR` (Equivalence) गेट हो।",
        en: "Identical inputs give 1 in XNOR, not XOR.",
      },
    },
    explanation: {
      ne: "Exclusive-OR ($A\\oplus B = A\\bar{B} + \\bar{A}B$) ले ठीक एक इनपुट `1` हुँदा मात्र **`1`** दिन्छ।",
      en: "XOR detects inequality: output is `1` when inputs are `(0,1)` or `(1,0)`.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "CMAT Deep Logic 02: Syllogism Conclusion Validity",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "csit", "logic"],
    ne: "कथन: (१) सबै ल्यापटप मेसिन हुन्। (२) केही मेसिन महंगा छन्। कुन निष्कर्ष **निश्चित सत्य** छ ?",
    en: "Statements: (1) All laptops are machines. (2) Some machines are expensive. Which conclusion follows logically?",
    options: [
      { id: "a", ne: "सबै ल्यापटप महंगा छन्।", en: "All laptops are expensive." },
      { id: "b", ne: "केही ल्यापटप महंगा छन्।", en: "Some laptops are expensive." },
      {
        id: "c",
        ne: "दुवै (क) र (ख) अनिश्चित छन् — कुनै पनि निष्कर्ष अनिवार्य छैन।",
        en: "Neither conclusion definitely follows.",
      },
      { id: "d", ne: "कुनै पनि मेसिन ल्यापटप होइन।", en: "No machine is a laptop." },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "'महंगा मेसिन' को भाग 'ल्यापटप' भित्र पर्नैपर्छ भन्ने कुनै ग्यारेन्टी छैन।",
        en: "The expensive subset of machines may lie entirely outside laptops.",
      },
      b: {
        ne: "'केही ल्यापटप महंगा छन्' सम्भावना मात्र हो, तार्किक निष्कर्ष होइन।",
        en: "Possibility is not logical necessity.",
      },
    },
    explanation: {
      ne: "कथन १ ले Laptop ⊂ Machine र कथन २ ले केही Machine महंगा भन्छ, जुन ल्यापटपबाहिरका मेसिन पनि हुन सक्छन्। तसर्थ कुनै अनिवार्य निष्कर्ष निस्कँदैन।",
      en: "Middle term 'machines' is undistributed in both premises, so laptops and expensive items need not overlap.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "CMAT Deep Logic 03: Binary Bitwise Time Complexity Lookup",
    difficulty: 3,
    marks: 1,
    tags: ["csit", "logic", "algorithms"],
    ne: "$1,024$ तत्व भएको क्रमबद्ध (Sorted) सूचीमा **बाइनरी खोज (Binary Search)** ले अधिकतम कति तुलना (Comparisons) मा नतिजा दिन्छ ?",
    en: "In a sorted list of $1,024$ items, roughly how many comparisons does **Binary Search** need in the worst case?",
    options: [
      { id: "a", ne: "$512$", en: "$512$" },
      { id: "b", ne: "$1,024$", en: "$1,024$" },
      { id: "c", ne: "$32$", en: "$32$" },
      {
        id: "d",
        ne: "$\\approx 10$ ($\\lceil\\log_2 1024\\rceil + 1$)",
        en: "$\\approx 10$–$11$ ($\\log_2 1024 = 10$)",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$512$ त Linear search को औसत तुलना हो।",
        en: "512 is average linear search cost, not binary search.",
      },
      c: {
        ne: "$32 = \\sqrt{1024}$ हो, जबकि बाइनरी खोज $O(\\log_2 n)$ समयमा चल्छ।",
        en: "Binary search scales as log2(n) = 10, not sqrt(n).",
      },
    },
    explanation: {
      ne: "हरेक चरणमा खोज क्षेत्र आधा हुँदै जाने भएकाले $2^{10} = 1,024 \\implies \\log_2(1024) = 10$ (वा ११) तुलनामै खोज सकिन्छ।",
      en: "Halving $1,024 = 2^{10}$ elements each step finishes in $O(\\log_2 n) \\approx 10$–$11$ steps.",
    },
  },
];

/** Publishes all 48 deep IOE/CEE/Loksewa/CMAT-CSIT questions idempotently. */
export async function seedWave28EntranceDeepBank(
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
    WAVE28_ENTRANCE_DEEP_QUESTIONS,
    stats,
    existingTitles,
  );
}

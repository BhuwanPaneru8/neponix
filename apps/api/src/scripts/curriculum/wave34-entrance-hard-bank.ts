import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

/**
 * Wave 34 Entrance & Loksewa High-Yield Hard Question Bank (48 MCQs):
 * 16 IOE (BE) + 16 CEE (MBBS) + 8 Loksewa/IQ + 8 CMAT/CSIT.
 * Difficulty mix: 8 Easy / 18 Medium / 22 Hard. Balanced 12a / 12b / 12c / 12d.
 */
export const WAVE34_ENTRANCE_HARD_QUESTIONS: BankQuestionSpec[] = [
  // ── IOE Physics (4) ─────────────────────────────────────────────────────────
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Bank W34 Phy 01: Earth Escape Velocity Independence",
    difficulty: 2,
    marks: 2,
    tags: ["ioe", "physics", "gravitation"],
    ne: "पृथ्वीको सतहबाट प्रक्षेपण कोण $\\theta$ मा प्रक्षेपित $m$ पिण्डको वस्तुका लागि पलायन वेग (Escape Velocity $v_e \\approx 11.2\\text{ km/s}$) केमा निर्भर गर्दैन ?",
    en: "For a body of mass $m$ launched at angle $\\theta$ from Earth's surface, the escape velocity ($v_e \\approx 11.2\\text{ km/s}$) is independent of:",
    options: [
      {
        id: "a",
        ne: "प्रक्षेपित वस्तुको पिण्ड $m$ र प्रक्षेपण कोण $\\theta$ दुवैमा",
        en: "Both the projectile mass $m$ and launch angle $\\theta$",
      },
      { id: "b", ne: "पृथ्वीको पिण्ड $M$", en: "Mass of Earth $M$" },
      { id: "c", ne: "पृथ्वीको त्रिज्या $R$", en: "Radius of Earth $R$" },
      { id: "d", ne: "गुरुत्वाकर्षण स्थिराङ्क $G$", en: "Universal gravitational constant $G$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$v_e = \\sqrt{\\frac{2GM}{R}}$ मा पृथ्वीको पिण्ड $M$ प्रत्यक्ष समावेश हुन्छ।",
        en: "$v_e = \\sqrt{\\frac{2GM}{R}}$ depends directly on Earth's mass $M$.",
      },
      c: {
        ne: "पृथ्वीको त्रिज्या $R$ (वा प्रक्षेपण उचाइ $R+h$) मा पलायन वेग निर्भर गर्छ।",
        en: "$v_e$ varies inversely with $\\sqrt{R}$.",
      },
    },
    explanation: {
      ne: "$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}$ ले केवल ग्रहको पिण्ड र त्रिज्या बोक्छ; वस्तुको पिण्ड $m$ र कोण $\\theta$ मा निर्भर गर्दैन।",
      en: "Since $v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}$, projectile mass $m$ cancels out and kinetic energy is scalar, making $v_e$ independent of angle $\\theta$.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Bank W34 Phy 02: Moment of Inertia of Solid Sphere About Tangent",
    difficulty: 3,
    marks: 2,
    tags: ["ioe", "physics", "rotational-dynamics"],
    ne: "पिण्ड $M$ र त्रिज्या $R$ भएको ठोस गोलाको सतहलाई छुने **स्पर्शरेखा अक्ष (Tangent axis)** को सापेक्ष जडत्व आघूर्ण कति हुन्छ ?",
    en: "What is the moment of inertia of a uniform solid sphere (mass $M$, radius $R$) about a **tangent** line on its surface?",
    options: [
      { id: "a", ne: "$\\frac{2}{5}MR^2$", en: "$\\frac{2}{5}MR^2$" },
      { id: "b", ne: "$\\frac{7}{5}MR^2$", en: "$\\frac{7}{5}MR^2$" },
      { id: "c", ne: "$\\frac{5}{3}MR^2$", en: "$\\frac{5}{3}MR^2$" },
      { id: "d", ne: "$\\frac{2}{3}MR^2$", en: "$\\frac{2}{3}MR^2$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\frac{2}{5}MR^2$ त केन्द्रबाट जाने व्यास (Diameter) को सापेक्ष मात्र हो।",
        en: "$\\frac{2}{5}MR^2$ is about the center diameter; apply the parallel axis theorem for a tangent.",
      },
      c: {
        ne: "$\\frac{5}{3}MR^2$ त खोक्रो (Hollow) गोलाको स्पर्शरेखा सापेक्ष जडत्व आघूर्ण हो।",
        en: "$\\frac{5}{3}MR^2$ corresponds to a hollow spherical shell, not a solid sphere.",
      },
    },
    explanation: {
      ne: "समानान्तर अक्ष प्रमेयबाट $I_{\\text{tangent}} = I_{\\text{cm}} + MR^2 = \\frac{2}{5}MR^2 + MR^2 = \\frac{7}{5}MR^2$।",
      en: "By the parallel-axis theorem, $I_{\\text{tangent}} = \\frac{2}{5}MR^2 + MR^2 = \\frac{7}{5}MR^2$.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Bank W34 Phy 03: Carnot Engine Source Temperature Boost",
    difficulty: 4,
    marks: 2,
    tags: ["ioe", "physics", "thermodynamics"],
    ne: "सिङ्क तापक्रम $27^\\circ\\text{C}$ भएको कार्नोट इन्जिनको दक्षता $40\\%$ छ। सिङ्क स्थिर राखी दक्षता $50\\%$ पुर्‍याउन स्रोत (Source) को तापक्रम कति केल्भिन बढाउनुपर्छ ?",
    en: "A Carnot engine with sink at $27^\\circ\\text{C}$ has $40\\%$ efficiency. Keeping the sink fixed, by how much must source temperature rise to achieve $50\\%$ efficiency?",
    options: [
      { id: "a", ne: "$50\\text{ K}$", en: "$50\\text{ K}$" },
      { id: "b", ne: "$150\\text{ K}$", en: "$150\\text{ K}$" },
      { id: "c", ne: "$100\\text{ K}$", en: "$100\\text{ K}$" },
      { id: "d", ne: "$200\\text{ K}$", en: "$200\\text{ K}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "स्रोत तापक्रम पहिले $500\\text{ K}$ छ र पछि $600\\text{ K}$ चाहिन्छ, अतः अन्तर $100\\text{ K}$ हो।",
        en: "$T_1$ rises from $500\\text{ K}$ to $600\\text{ K}$, a $100\\text{ K}$ increment.",
      },
      b: {
        ne: "$27^\\circ\\text{C} = 300\\text{ K}$ प्रयोग गर्नुपर्छ।",
        en: "Convert $27^\\circ\\text{C}$ to $300\\text{ K}$ first.",
      },
    },
    explanation: {
      ne: "$T_2 = 300\\text{ K}$। पहिले $0.4 = 1 - \\frac{300}{T_1} \\implies T_1 = 500\\text{ K}$। पछि $0.5 = 1 - \\frac{300}{T_1'} \\implies T_1' = 600\\text{ K}$। वृद्धि $= 600 - 500 = 100\\text{ K}$।",
      en: "Initial $T_1 = \\frac{300}{1 - 0.4} = 500\\text{ K}$; required $T_1' = \\frac{300}{1 - 0.5} = 600\\text{ K}$. Increase $= 100\\text{ K}$.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Bank W34 Phy 04: YDSE Fringe Width in Water",
    difficulty: 5,
    marks: 2,
    tags: ["ioe", "physics", "wave-optics"],
    ne: "हावामा गरिएको यङको दोहोरो चिरा (YDSE) प्रयोगमा फ्रिन्ज चौडाइ $\\beta = 0.8\\text{ mm}$ छ। सम्पूर्ण उपकरणलाई पानीमा ($\\mu = 4/3$) डुबाउँदा नयाँ फ्रिन्ज चौडाइ कति हुन्छ ?",
    en: "In Young's Double Slit Experiment, the fringe width in air is $0.8\\text{ mm}$. When the setup is immersed in water ($\\mu = 4/3$), find the new fringe width.",
    options: [
      { id: "a", ne: "$1.07\\text{ mm}$", en: "$1.07\\text{ mm}$" },
      { id: "b", ne: "$0.8\\text{ mm}$", en: "$0.8\\text{ mm}$" },
      { id: "c", ne: "$0.4\\text{ mm}$", en: "$0.4\\text{ mm}$" },
      { id: "d", ne: "$0.6\\text{ mm}$", en: "$0.6\\text{ mm}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "पानीमा तरङ्ग लम्बाइ $\\lambda' = \\lambda/\\mu$ घट्ने हुनाले फ्रिन्ज चौडाइ घट्छ, बढ्दैन।",
        en: "Wavelength shrinks by $\\mu$ in a denser medium, so fringe width decreases.",
      },
      b: {
        ne: "आवृत्ति स्थिर रहे पनि माध्यमको अपवर्तनाङ्क $\\mu$ ले तरङ्ग लम्बाइ र $\\beta$ घटाउँछ।",
        en: "Fringe spacing scales inversely with refractive index $\\mu$.",
      },
    },
    explanation: {
      ne: "$\\beta' = \\frac{\\beta}{\\mu} = \\frac{0.8}{4/3} = 0.8 \\times 0.75 = 0.6\\text{ mm}$।",
      en: "In water, $\\beta' = \\frac{\\lambda D}{\\mu d} = \\frac{\\beta}{\\mu} = \\frac{0.8}{4/3} = 0.6\\text{ mm}$.",
    },
  },

  // ── IOE Chemistry (4) ───────────────────────────────────────────────────────
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Bank W34 Che 01: Faraday Charge for Aluminium Deposition",
    difficulty: 2,
    marks: 2,
    tags: ["ioe", "chemistry", "electrochemistry"],
    ne: "पिघलिएको $\\text{Al}_2\\text{O}_3$ बाट **१ मोल ($27\\text{ g}$) आल्मुनियम** विद्युत् विच्छेदन (Electrolysis) द्वारा प्राप्त गर्न कति फ्याराडे (Faradays) आवेश आवश्यक पर्छ ?",
    en: "How many Faradays of electricity are required to deposit **$1\\text{ mol}$ ($27\\text{ g}$) of Al** from molten $\\text{Al}_2\\text{O}_3$?",
    options: [
      { id: "a", ne: "$1\\text{ F}$", en: "$1\\text{ F}$" },
      { id: "b", ne: "$3\\text{ F}$", en: "$3\\text{ F}$" },
      { id: "c", ne: "$2\\text{ F}$", en: "$2\\text{ F}$" },
      { id: "d", ne: "$6\\text{ F}$", en: "$6\\text{ F}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$1\\text{ F}$ ले केवल $\\text{Al}^{3+}$ को $9\\text{ g}$ (१ ग्राम-तुल्य) मात्र दिन्छ।",
        en: "$1\\text{ F}$ deposits $1$ gram-equivalent ($27/3 = 9\\text{ g}$), not $1\\text{ mol}$.",
      },
      d: {
        ne: "$6\\text{ F}$ ले $\\text{Al}_2\\text{O}_3$ को १ अणु अर्थात् $2\\text{ mol}$ Al दिन्छ।",
        en: "$6\\text{ F}$ reduces $2\\text{ mol}$ of $\\text{Al}^{3+}$, not $1\\text{ mol}$.",
      },
    },
    explanation: {
      ne: "प्रतिक्रिया $\\text{Al}^{3+} + 3e^- \\to \\text{Al}$ अनुसार १ मोल $\\text{Al}^{3+}$ अवकरण गर्न **३ मोल इलेक्ट्रोन अर्थात् $3\\text{ F}$** चाहिन्छ।",
      en: "From $\\text{Al}^{3+} + 3e^- \\to \\text{Al}$, $1\\text{ mol}$ of $\\text{Al}$ requires **$3\\text{ mol } e^- = 3\\text{ F}$**.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Bank W34 Che 02: Inductive (-I) Acidic Strength Order",
    difficulty: 3,
    marks: 2,
    tags: ["ioe", "chemistry", "organic-acids"],
    ne: "प्रतिक्रियाशील $-I$ प्रभाव (Inductive effect) का आधारमा तलका कार्बोक्सिलिक अम्लहरूको अम्लीय शक्तिको **सही घट्दो क्रम** कुन हो ?",
    en: "Arrange the following carboxylic acids in **correct decreasing order of acidic strength** using the $-I$ inductive effect:",
    options: [
      {
        id: "a",
        ne: "$\\text{CH}_3\\text{COOH} > \\text{CH}_2\\text{ClCOOH} > \\text{CHCl}_2\\text{COOH} > \\text{CCl}_3\\text{COOH}$",
        en: "$\\text{CH}_3\\text{COOH} > \\text{CH}_2\\text{ClCOOH} > \\text{CHCl}_2\\text{COOH} > \\text{CCl}_3\\text{COOH}$",
      },
      {
        id: "b",
        ne: "$\\text{CHCl}_2\\text{COOH} > \\text{CCl}_3\\text{COOH} > \\text{CH}_2\\text{ClCOOH} > \\text{CH}_3\\text{COOH}$",
        en: "$\\text{CHCl}_2\\text{COOH} > \\text{CCl}_3\\text{COOH} > \\text{CH}_2\\text{ClCOOH} > \\text{CH}_3\\text{COOH}$",
      },
      {
        id: "c",
        ne: "$\\text{CCl}_3\\text{COOH} > \\text{CHCl}_2\\text{COOH} > \\text{CH}_2\\text{ClCOOH} > \\text{CH}_3\\text{COOH}$",
        en: "$\\text{CCl}_3\\text{COOH} > \\text{CHCl}_2\\text{COOH} > \\text{CH}_2\\text{ClCOOH} > \\text{CH}_3\\text{COOH}$",
      },
      {
        id: "d",
        ne: "$\\text{CH}_2\\text{ClCOOH} > \\text{CCl}_3\\text{COOH} > \\text{CHCl}_2\\text{COOH} > \\text{CH}_3\\text{COOH}$",
        en: "$\\text{CH}_2\\text{ClCOOH} > \\text{CCl}_3\\text{COOH} > \\text{CHCl}_2\\text{COOH} > \\text{CH}_3\\text{COOH}$",
      },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "मिथाइल समूह ($+I$) ले कन्जुगेट बेस अस्थिर बनाई अम्लीयता घटाउँछ, क्लोरिन ($-I$) ले बढाउँछ।",
        en: "Methyl exerts $+I$ destabilizing carboxylate; $-I$ halogens strengthen acidity.",
      },
      b: {
        ne: "तीन क्लोरिन भएको $\\text{CCl}_3\\text{COOH}$ मा $-I$ प्रभाव दुई क्लोरिनभन्दा बढी हुन्छ।",
        en: "Three chlorine atoms exert a stronger $-I$ pull than two.",
      },
    },
    explanation: {
      ne: "अत्यधिक विद्युत्-ऋणात्मक $-I$ क्लोरिन परमाणु सङ्ख्या बढेसँगै $-\\text{COO}^-$ ऋणायन अधिक स्थिर हुने भएकाले अम्लीय शक्ति $\\text{CCl}_3 > \\text{CHCl}_2 > \\text{CH}_2\\text{Cl} > \\text{CH}_3$ हुन्छ।",
      en: "Each added electron-withdrawing $-\\text{Cl}$ group stabilizes the conjugate carboxylate anion, maximizing strength in $\\text{CCl}_3\\text{COOH}$.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Bank W34 Che 03: van't Hoff Factor for Coordination Complex",
    difficulty: 4,
    marks: 2,
    tags: ["ioe", "chemistry", "solutions", "coordination"],
    ne: "जलीय घोलमा पूर्ण वियोजन (100% dissociation) मान्दा जटिल लवण $\\text{K}_4[\\text{Fe(CN)}_6]$ को **van't Hoff factor ($i$)** कति हुन्छ ?",
    en: "Assuming $100\\%$ dissociation in aqueous solution, what is the **van't Hoff factor ($i$)** of $\\text{K}_4[\\text{Fe(CN)}_6]$?",
    options: [
      { id: "a", ne: "$4$", en: "$4$" },
      { id: "b", ne: "$11$", en: "$11$" },
      { id: "c", ne: "$7$", en: "$7$" },
      { id: "d", ne: "$5$", en: "$5$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$4$ $\\text{K}^+$ आयन सँगै $1$ जटिल आयन $[\\text{Fe(CN)}_6]^{4-}$ पनि गणना हुन्छ ($4 + 1 = 5$)।",
        en: "You must count the complex anion $[\\text{Fe(CN)}_6]^{4-}$ alongside the $4\\text{ K}^+$ ions.",
      },
      b: {
        ne: "को-अर्डिनेसन कोष्ठक भित्रको $\\text{CN}^-$ र $\\text{Fe}^{2+}$ घोलमा छुट्टिँदैन।",
        en: "Ligands inside the coordination sphere do not ionize in water.",
      },
    },
    explanation: {
      ne: "$\\text{K}_4[\\text{Fe(CN)}_6] \\to 4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-}$ बाट कुल $4 + 1 = 5$ आयन बन्छन्, अतः $i = 5$।",
      en: "Dissociation yields $4\\text{ K}^+$ cations and $1\\,[\\text{Fe(CN)}_6]^{4-}$ complex anion, giving $i = 4 + 1 = 5$.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Bank W34 Che 04: First-Order Half-Life Ratio t₉₉.₉% / t₅₀%",
    difficulty: 5,
    marks: 2,
    tags: ["ioe", "chemistry", "kinetics"],
    ne: "प्रथम-क्रम प्रतिक्रिया (First-order reaction) का लागि $99.9\\%$ पूर्ण हुन लाग्ने समय ($t_{99.9\\%}$) अर्ध-आयु ($t_{1/2}$) को लगभग कति गुणा हुन्छ ?",
    en: "For a first-order reaction, how many half-lives ($t_{1/2}$) equal the time needed for **$99.9\\%$ completion** ($t_{99.9\\%}$)?",
    options: [
      { id: "a", ne: "लगभग $10\\times t_{1/2}$", en: "Approximately $10\\,t_{1/2}$" },
      { id: "b", ne: "$2\\times t_{1/2}$", en: "$2\\,t_{1/2}$" },
      { id: "c", ne: "$5\\times t_{1/2}$", en: "$5\\,t_{1/2}$" },
      { id: "d", ne: "$3.3\\times t_{1/2}$", en: "$3.3\\,t_{1/2}$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$2\\,t_{1/2}$ ले $75\\%$ मात्र पूरा गर्छ, $99.9\\%$ होइन।",
        en: "$2\\,t_{1/2}$ corresponds to $75\\%$ completion.",
      },
      d: {
        ne: "$3.32\\,t_{1/2}$ ले $90\\%$ पूरा हुने समय $t_{90\\%}$ दिन्छ।",
        en: "$3.32\\,t_{1/2}$ gives $90\\%$ completion ($1/10$ remaining).",
      },
    },
    explanation: {
      ne: "$99.9\\%$ सकिँदा $\\frac{1}{1000} \\approx \\left(\\frac{1}{2}\\right)^{10}$ बाँकी रहन्छ ($2^{10} = 1024$), अतः $t_{99.9\\%} = \\frac{3}{\\log_{10} 2} t_{1/2} \\approx 9.97\\,t_{1/2} \\approx 10\\,t_{1/2}$।",
      en: "Remaining reactant is $0.1\\% = 10^{-3} \\approx 2^{-10}$ ($2^{10}=1024$), giving $t_{99.9\\%} / t_{1/2} = \\frac{3}{0.301} \\approx 10$.",
    },
  },

  // ── IOE Maths (4) ───────────────────────────────────────────────────────────
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Bank W34 Mat 01: King's Property Definite Integral Trick",
    difficulty: 3,
    marks: 2,
    tags: ["ioe", "maths", "integration"],
    ne: "निश्चित समाकलन $\\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x}\\,dx$ को मान कति हुन्छ ?",
    en: "Evaluate the classic King's-property definite integral $\\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x}\\,dx$.",
    options: [
      { id: "a", ne: "$\\frac{\\pi}{2}$", en: "$\\frac{\\pi}{2}$" },
      { id: "b", ne: "$\\pi$", en: "$\\pi$" },
      { id: "c", ne: "$\\frac{\\pi}{4}$", en: "$\\frac{\\pi}{4}$" },
      { id: "d", ne: "$\\frac{\\pi}{8}$", en: "$\\frac{\\pi}{8}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2}$ आउँछ, तसर्थ $I$ निकाल्न २ ले भाग गर्न नबिर्सनुहोस्।",
        en: "Remember $2I = \\pi/2$, so $I = \\pi/4$.",
      },
      d: {
        ne: "$\\pi/8$ आउन सीमा $[0, \\pi/4]$ हुनुपर्थ्यो।",
        en: "$\\pi/8$ is half of the actual integral.",
      },
    },
    explanation: {
      ne: "$I = \\int_0^{\\pi/2}\\frac{\\sin x}{\\sin x+\\cos x}dx$ मा $x \\to \\frac{\\pi}{2}-x$ राख्दा $I = \\int_0^{\\pi/2}\\frac{\\cos x}{\\sin x+\\cos x}dx$। दुवै जोड्दा $2I = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$।",
      en: "Applying $\\int_0^a f(x)dx = \\int_0^a f(a-x)dx$ gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2}$, so $I = \\frac{\\pi}{4}$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Bank W34 Mat 02: Area Between Parabola and Line",
    difficulty: 4,
    marks: 2,
    tags: ["ioe", "maths", "area-under-curve"],
    ne: "परवलय $y^2 = 4x$ र सरल रेखा $y = 2x$ द्वारा घेरिएको क्षेत्रफल कति वर्ग एकाइ हुन्छ ?",
    en: "Find the area enclosed between the parabola $y^2 = 4x$ and the line $y = 2x$.",
    options: [
      { id: "a", ne: "$\\frac{2}{3}$", en: "$\\frac{2}{3}$" },
      { id: "b", ne: "$\\frac{4}{3}$", en: "$\\frac{4}{3}$" },
      { id: "c", ne: "$1$", en: "$1$" },
      { id: "d", ne: "$\\frac{1}{3}$", en: "$\\frac{1}{3}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$2/3$ त $y^2 = 4ax$ र $y = x$ ($a=1/4$ आदि फरक रेखा) वा $\\frac{8a^2}{3m^3}$ बिना $2$ भाग गर्दा आउँछ।",
        en: "$2/3$ doubles the true bounded area.",
      },
      b: {
        ne: "सर्टकट $\\frac{8a^2}{3m^3}$ मा $a=1, m=2$ राख्दा $\\frac{8(1)}{3(8)} = \\frac{1}{3}$ हुन्छ।",
        en: "Substituting $a=1, m=2$ into $\\frac{8a^2}{3m^3}$ gives $\\frac{1}{3}$, not $\\frac{4}{3}$.",
      },
    },
    explanation: {
      ne: "प्रतिच्छेदन $(0,0)$ र $(1,2)$। सर्टकट $\\frac{8a^2}{3m^3}$ ($a=1, m=2$) वा $\\int_0^1 (2\\sqrt{x} - 2x)\\,dx = \\frac{4}{3} - 1 = \\frac{1}{3}$।",
      en: "Intersections are $(0,0)$ and $(1,2)$: $\\int_0^1 (2\\sqrt{x} - 2x)\\,dx = \\left[\\frac{4}{3}x^{3/2} - x^2\\right]_0^1 = \\frac{1}{3}$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Bank W34 Mat 03: Angle Between 3D Unit-Sum Vectors",
    difficulty: 4,
    marks: 2,
    tags: ["ioe", "maths", "vectors"],
    ne: "दुई सदिशहरू $\\vec{a} = \\hat{i} + \\hat{j}$ र $\\vec{b} = \\hat{j} + \\hat{k}$ बीचको कोण $\\theta$ कति हुन्छ ?",
    en: "Find the angle between vectors $\\vec{a} = \\hat{i} + \\hat{j}$ and $\\vec{b} = \\hat{j} + \\hat{k}$.",
    options: [
      { id: "a", ne: "$60^\\circ$ ($\\frac{\\pi}{3}$)", en: "$60^\\circ$ ($\\frac{\\pi}{3}$)" },
      { id: "b", ne: "$45^\\circ$ ($\\frac{\\pi}{4}$)", en: "$45^\\circ$ ($\\frac{\\pi}{4}$)" },
      { id: "c", ne: "$90^\\circ$ ($\\frac{\\pi}{2}$)", en: "$90^\\circ$ ($\\frac{\\pi}{2}$)" },
      { id: "d", ne: "$30^\\circ$ ($\\frac{\\pi}{6}$)", en: "$30^\\circ$ ($\\frac{\\pi}{6}$)" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|} = \\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2}$ हो, $\\frac{1}{\\sqrt{2}}$ होइन।",
        en: "The cosine ratio evaluates to $1/2$, not $1/\\sqrt{2}$.",
      },
      c: {
        ne: "तिनीहरूको Dot product $\\vec{a}\\cdot\\vec{b} = 1 \\neq 0$ भएकाले लम्बवत होइनन्।",
        en: "Their dot product is $1$, not $0$.",
      },
    },
    explanation: {
      ne: "$\\cos\\theta = \\frac{0+1+0}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} \\implies \\theta = 60^\\circ$।",
      en: "$\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|} = \\frac{1}{2} \\implies \\theta = 60^\\circ$ ($\\pi/3$).",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Bank W34 Mat 04: Linear First-Order ODE Integrating Factor",
    difficulty: 5,
    marks: 2,
    tags: ["ioe", "maths", "differential-equations"],
    ne: "रैखिक अवकलन समीकरण $\\frac{dy}{dx} + y\\cot x = 2\\cos x$ को सामान्य समाधान (General solution) के हो ?",
    en: "Find the general solution of the linear differential equation $\\frac{dy}{dx} + y\\cot x = 2\\cos x$.",
    options: [
      { id: "a", ne: "$y\\cos x = \\sin^2 x + C$", en: "$y\\cos x = \\sin^2 x + C$" },
      { id: "b", ne: "$y\\sin x = \\sin^2 x + C$", en: "$y\\sin x = \\sin^2 x + C$" },
      { id: "c", ne: "$y\\sin x = \\cos^2 x + C$", en: "$y\\sin x = \\cos^2 x + C$" },
      { id: "d", ne: "$y\\sin x = 2\\sin x + C$", en: "$y\\sin x = 2\\sin x + C$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "समाकलन गुणक $IF = e^{\\int \\cot x\\,dx} = e^{\\ln(\\sin x)} = \\sin x$ हुन्छ, $\\cos x$ होइन।",
        en: "The integrating factor is $e^{\\int \\cot x\\,dx} = \\sin x$, not $\\cos x$.",
      },
      c: {
        ne: "$\\int \\sin(2x)\\,dx = -\\frac{\\cos(2x)}{2} = \\sin^2 x + C'$ हुन्छ; चिन्ह र गुणांक $+\\sin^2 x$ हो।",
        en: "Integrating $2\\sin x \\cos x$ gives $+\\sin^2 x + C$, not $+\\cos^2 x$.",
      },
    },
    explanation: {
      ne: "$IF = e^{\\int \\cot x\\,dx} = \\sin x$। अतः $y\\sin x = \\int 2\\cos x\\sin x\\,dx = \\sin^2 x + C$।",
      en: "The integrating factor is $e^{\\ln|\\sin x|} = \\sin x$, yielding $y\\sin x = \\int 2\\sin x\\cos x\\,dx = \\sin^2 x + C$.",
    },
  },

  // ── IOE English (4) ─────────────────────────────────────────────────────────
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Bank W34 Eng 01: Unreal Subjunctive Conditionals",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "english", "conditionals"],
    ne: "`If I ____ the dean of engineering, I would expand robotics labs immediately.` सही विकल्प छान्नुहोस्:",
    en: "Choose the correct subjunctive verb: `If I ____ the dean of engineering, I would expand robotics labs immediately.`",
    options: [
      { id: "a", ne: "`am`", en: "`am`" },
      { id: "b", ne: "`had been`", en: "`had been`" },
      { id: "c", ne: "`will be`", en: "`will be`" },
      { id: "d", ne: "`were`", en: "`were`" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "काल्पनिक वर्तमान अवस्थामा `would expand` सँग `am` मिल्दैन।",
        en: "Present `am` contradicts the counterfactual `would expand` main clause.",
      },
      b: {
        ne: "`had been` त `would have expanded` (Type 3) सँग मात्र आउँछ।",
        en: "`had been` pairs with `would have + V3`, whereas the main clause is `would expand`.",
      },
    },
    explanation: {
      ne: "वर्तमान विपरीत/काल्पनिक (Type-2) शर्तमा सबै कर्ता (`I, he, she`) सँग औपचारिक अङ्ग्रेजीमा **`were`** प्रयोग गरिन्छ।",
      en: "In formal Type-2 hypotheticals, the subjunctive **`were`** is required for all subjects.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Bank W34 Eng 02: Primary Stress Pattern Analysis",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "english", "stress"],
    ne: "निम्नलिखित शब्दहरूमध्ये **पहिलो अक्षर (First syllable)** मा प्राथमिक बलाघात (Primary stress) पर्ने शब्द कुन हो ?",
    en: "Which word below carries **primary stress on its first syllable**?",
    options: [
      { id: "a", ne: "`advertise` (`'AD-ver-tise`)", en: "`advertise`" },
      { id: "b", ne: "`advertisement` (`ad-'VER-tise-ment`)", en: "`advertisement` (BrE)" },
      { id: "c", ne: "`economy` (`e-'CO-no-my`)", en: "`economy`" },
      { id: "d", ne: "`photography` (`pho-'TO-gra-phy`)", en: "`photography`" },
    ],
    correct: "a",
    whyWrong: {
      c: {
        ne: "`-y` अन्त्य हुने `e-'CO-no-my` मा दोस्रो अक्षरमा बलाघात पर्छ।",
        en: "`economy` is stressed on the second syllable (`e-'CO-no-my`).",
      },
      d: {
        ne: "`pho-'TO-gra-phy` मा दोस्रो अक्षर (`-TO-`) मा बलाघात पर्छ।",
        en: "`photography` has primary stress on the second syllable (`-TO-`).",
      },
    },
    explanation: {
      ne: "`'AD-ver-tise` मा पहिलो अक्षरमा बलाघात पर्छ, जबकि बाँकी तीनै शब्दमा दोस्रो अक्षरमा बलाघात पर्दछ।",
      en: "`'AD-ver-tise` places primary stress on syllable 1; the other three stress syllable 2.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Bank W34 Eng 03: Vocabulary Antonym — EPHEMERAL",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "english", "vocabulary"],
    ne: "`EPHEMERAL` (क्षणिक / अल्पकालीन) शब्दको सटीक **विपरितार्थी (Antonym)** कुन हो ?",
    en: "Select the closest **antonym** of `EPHEMERAL`:",
    options: [
      { id: "a", ne: "`fleeting`", en: "`fleeting`" },
      { id: "b", ne: "`perpetual`", en: "`perpetual`" },
      { id: "c", ne: "`transient`", en: "`transient`" },
      { id: "d", ne: "`evanescent`", en: "`evanescent`" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`fleeting` र `transient` त `ephemeral` कै पर्यायवाची (Synonyms) हुन्।",
        en: "`fleeting` and `transient` are synonyms of `ephemeral`.",
      },
      d: {
        ne: "`evanescent` को अर्थ पनि छिट्टै हराउने (क्षणिक) नै हुन्छ।",
        en: "`evanescent` also means quickly fading.",
      },
    },
    explanation: {
      ne: "`Ephemeral` को अर्थ छोटो समय टिक्ने हो भने **`perpetual`** को अर्थ अनन्त वा निरन्तर टिक्ने हुन्छ।",
      en: "`Ephemeral` means short-lived, whereas **`perpetual`** means everlasting or permanent.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Bank W34 Eng 04: Prepositional Collocations",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "english", "prepositions"],
    ne: "`The athlete was disqualified ____ competing because she failed to abide ____ the code.` सही Preposition जोडी छान्नुहोस्:",
    en: "Fill the blanks: `The athlete was disqualified ____ competing because she failed to abide ____ the code.`",
    options: [
      { id: "a", ne: "`for, with`", en: "`for, with`" },
      { id: "b", ne: "`to, to`", en: "`to, to`" },
      { id: "c", ne: "`from, by`", en: "`from, by`" },
      { id: "d", ne: "`of, on`", en: "`of, on`" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`abide` सँग `with` (व्यक्तिसँग बस्नु) होइन, नियम पालना गर्न `abide by` लाग्छ।",
        en: "To follow rules requires `abide by`, whereas `comply` takes `with`.",
      },
      b: {
        ne: "`disqualified` पछि क्रियाको `-ing` रूप हुँदा `from` प्रयोग हुन्छ, `to` होइन।",
        en: "`disqualified` pairs with `from + gerund`, never `to`.",
      },
    },
    explanation: {
      ne: "मानक Collocations: **`disqualified from`** (`-ing` रूप) र **`abide by`** (नियम/संहिता पालना गर्नु)।",
      en: "Fixed English collocations are **`disqualified from`** (`+ gerund`) and **`abide by`** (a rule or code).",
    },
  },

  // ── CEE Zoology (4) ─────────────────────────────────────────────────────────
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Bank W34 Zoo 01: Bile Juice — Emulsification Without Enzymes",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "zoology", "digestion"],
    ne: "मानव पाचन प्रणालीमा कलेजोले स्राव गर्ने **पित्त रस (Bile Juice)** को मुख्य कार्य र इन्जाइमबारे सत्य कथन कुन हो ?",
    en: "Which statement accurately describes human **bile juice** secreted by hepatocytes?",
    options: [
      {
        id: "a",
        ne: "यसमा कुनै पाचक इन्जाइम हुँदैन, तर पित्त लवणले चिल्लो पदार्थको इमल्सिफिकेसन (Emulsification) गर्छ",
        en: "Contains NO digestive enzymes, yet bile salts emulsify fats into tiny micelles",
      },
      {
        id: "b",
        ne: "यसमा लाइपेज र एमाइलेज प्रशस्त मात्रामा हुन्छ",
        en: "Rich in amylase and bile lipase",
      },
      {
        id: "c",
        ne: "यो पित्ताशयमा उत्पादन भई अम्लीय माध्यम बनाउँछ",
        en: "Synthesized by the gall bladder to acidify chyme",
      },
      {
        id: "d",
        ne: "यसले प्रोटिनलाई एमिनो अम्लमा टुक्र्याउँछ",
        en: "Hydrolyzes peptides into amino acids",
      },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "पित्त रसमा कुनै पनि पाचक इन्जाइम हुँदैन; लाइपेज अग्न्याशय (Pancreas) बाट आउँछ।",
        en: "Bile has zero enzymes; lipases come from pancreatic and gastric secretions.",
      },
      c: {
        ne: "पित्त कलेजो (Liver) मा बन्छ, पित्ताशयमा जम्मा मात्र हुन्छ र यो क्षारीय हुन्छ।",
        en: "Bile is made in the liver (only stored/concentrated in the gall bladder) and is alkaline.",
      },
    },
    explanation: {
      ne: "पित्त रसमा पाचक इन्जाइम शून्य भए पनि सोडियम ग्लाइकोकोलेट/टरोकोलेट लवणले बोसोका ठूला डल्लालाई साना कणमा (Emulsification) फुटाएर लाइपेजको कार्य सहज बनाउँछ।",
      en: "Bile lacks enzymes completely, yet alkaline bile salts break large fat globules into emulsified droplets so pancreatic lipase can act efficiently.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Bank W34 Zoo 02: Anatomical Location of SA Node Pacemaker",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "zoology", "circulation"],
    ne: "मानव मुटुको प्राकृतिक पेसमेकर **SA Node (Sino-Atrial Node)** ठ्याक्कै कहाँ अवस्थित हुन्छ ?",
    en: "Where is the heart's natural pacemaker, the **SA Node**, anatomically located?",
    options: [
      { id: "a", ne: "बायाँ अलिन्दको तल्लो भित्तामा", en: "Lower left corner of Left Atrium" },
      {
        id: "b",
        ne: "दायाँ अलिन्द (Right Atrium) को माथिल्लो दाहिने कुनामा",
        en: "Upper right corner of Right Atrium",
      },
      { id: "c", ne: "अलिन्द–निलय सेप्टमको तल्लो भागमा", en: "Base of inter-atrial septum near AV valve" },
      { id: "d", ne: "बायाँ निलयको भित्तामा (Purkinje fibres सँगै)", en: "Wall of Left Ventricle" },
    ],
    correct: "b",
    whyWrong: {
      c: {
        ne: "त्यहाँ **AV Node** हुन्छ, SA Node होइन।",
        en: "The lower right inter-atrial septum houses the **AV Node**, not the SA node.",
      },
      d: {
        ne: "Purkinje fibres निलयको मांसपेशीमा आवेग फैलाउन मात्र छन्।",
        en: "Purkinje fibres spread excitation across ventricles; rhythm starts in the right atrium.",
      },
    },
    explanation: {
      ne: "SA Node **दायाँ अलिन्दको माथिल्लो दाहिने कुनामा** (Superior vena cava खुल्ने स्थान नजिक) रहन्छ र प्रति मिनेट ७०–७५ आवेग उत्पन्न गर्छ।",
      en: "The **SA Node** sits in the **upper right wall of the right atrium** near the superior vena cava opening (~70–75 action potentials/min).",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Bank W34 Zoo 03: Bohr Effect — Right Shift of Oxyhaemoglobin Curve",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "zoology", "respiration"],
    ne: "सक्रिय तन्तुहरूमा अक्सिहिमोग्लोबिन वियोजन वक्र **दायाँतिर सर्ने (Right Shift / Bohr Effect)** अवस्था कुन हो ?",
    en: "Which tissue condition causes the **oxygen–haemoglobin dissociation curve to shift to the right (Bohr effect)**?",
    options: [
      { id: "a", ne: "कम $p\\text{CO}_2$ र उच्च pH (क्षारीय)", en: "Low $p\\text{CO}_2$ and high pH" },
      { id: "b", ne: "कम तापक्रम र कम 2,3-BPG", en: "Low temperature and low 2,3-BPG" },
      {
        id: "c",
        ne: "उच्च $p\\text{CO}_2$, उच्च $\\text{H}^+$ (कम pH) र उच्च तापक्रम",
        en: "High $p\\text{CO}_2$, high $\\text{H}^+$ (low pH), and high temperature",
      },
      {
        id: "d",
        ne: "फिटल हिमोग्लोबिन (HbF) र उच्च $p\\text{O}_2$",
        en: "Fetal haemoglobin (HbF) and high $p\\text{O}_2$",
      },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "कम $p\\text{CO}_2$ र उच्च pH (फोक्सोको अल्वियोली अवस्था) ले वक्रलाई **बायाँ** सार्छ र $\\text{O}_2$ बाँध्न मद्दत गर्छ।",
        en: "Low $p\\text{CO}_2$ and high pH (as in lungs) shift the curve **left**, favoring $\\text{O}_2$ loading.",
      },
      d: {
        ne: "फिटल HbF को अक्सिजन आकर्षण बढी हुने हुँदा वक्र बायाँतिर रहन्छ।",
        en: "HbF has higher $\\text{O}_2$ affinity than adult HbA, sitting shifted to the left.",
      },
    },
    explanation: {
      ne: "सक्रिय कोषमा उच्च $p\\text{CO}_2$, अम्लीय pH र तापक्रम वृद्धिले हिमोग्लोबिनबाट $\\text{O}_2$ छोड्न सघाउँछ (Right Shift / Bohr effect)।",
      en: "Elevated $p\\text{CO}_2$, lower pH, higher temperature, and higher 2,3-BPG decrease $\\text{O}_2$ affinity, shifting the curve **right** to unload $\\text{O}_2$ in metabolizing tissues.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Bank W34 Zoo 04: Neuronal Na⁺/K⁺ ATPase Ion Stoichiometry",
    difficulty: 5,
    marks: 1,
    tags: ["cee", "zoology", "neurobiology"],
    ne: "न्युरोनको विश्राम झिल्ली विभव ($-70\\text{ mV}$) कायम राख्न **सोडियम–पोटासियम पम्प ($\\text{Na}^+/\\text{K}^+$ ATPase)** ले प्रत्येक ATP खर्चमा कति आयन सार्छ ?",
    en: "To maintain the resting membrane potential ($-70\\text{ mV}$), how many ions does the **$\text{Na}^+/\\text{K}^+$ ATPase pump** transport per ATP hydrolyzed?",
    options: [
      {
        id: "a",
        ne: "$2\\text{ Na}^+$ बाहिर, $3\\text{ K}^+$ भित्र",
        en: "$2\\text{ Na}^+$ out for $3\\text{ K}^+$ in",
      },
      {
        id: "b",
        ne: "$3\\text{ Na}^+$ भित्र, $2\\text{ K}^+$ बाहिर",
        en: "$3\\text{ Na}^+$ in for $2\\text{ K}^+$ out",
      },
      {
        id: "c",
        ne: "$1\\text{ Na}^+$ र $1\\text{ K}^+$ बराबर साटासाट",
        en: "$1\\text{ Na}^+$ exchanged for $1\\text{ K}^+$",
      },
      {
        id: "d",
        ne: "$3\\text{ Na}^+$ बाहिर र $2\\text{ K}^+$ भित्र",
        en: "$3\\text{ Na}^+$ outward and $2\\text{ K}^+$ inward",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "सङ्ख्या उल्टो छ: बाहिर निष्कासन $3\\text{ Na}^+$ र भित्र प्रवेश $2\\text{ K}^+$ हुन्छ।",
        en: "The ratio is reversed: 3 sodium leave while 2 potassium enter.",
      },
      b: {
        ne: "बाह्य कोषीय तरलमा $\\text{Na}^+$ उच्च राख्ने भएकाले पम्पले सोडियम बाहिर फ्याँक्छ, भित्र होइन।",
        en: "Sodium is actively pumped outward to keep extracellular $\\text{Na}^+$ high.",
      },
    },
    explanation: {
      ne: "विश्राम अवस्थामा इलेक्ट्रोजेनिक पम्पले हरेक ATP मा **$3\\text{ Na}^+$ बाहिर र $2\\text{ K}^+$ भित्र** पम्प गरी भित्रपट्टि ऋणात्मक चार्ज कायम राख्छ।",
      en: "The electrogenic pump exports **$3\\text{ Na}^+$ out** and imports **$2\\text{ K}^+$ in** per ATP, maintaining the polarized resting gradient.",
    },
  },

  // ── CEE Botany (4) ──────────────────────────────────────────────────────────
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Bank W34 Bot 01: Angiosperm Double Fertilization & Triple Fusion",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "botany", "reproduction"],
    ne: "आवृतबीजी (Angiosperms) मा **त्रि-संलयन (Triple Fusion)** बाट बन्ने **प्राथमिक भ्रूणपोष केन्द्रक (PEN)** को गुणसूत्र स्तर (Ploidy) के हुन्छ ?",
    en: "In angiosperms, what is the ploidy of the **Primary Endosperm Nucleus (PEN)** formed by triple fusion?",
    options: [
      { id: "a", ne: "डिप्लोइड ($2n$)", en: "Diploid ($2n$)" },
      { id: "b", ne: "ट्रिप्लोइड ($3n$)", en: "Triploid ($3n$)" },
      { id: "c", ne: "ह्याप्लोइड ($n$)", en: "Haploid ($n$)" },
      { id: "d", ne: "टेट्राप्लोइड ($4n$)", en: "Tetraploid ($4n$)" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "डिप्लोइड ($2n$) त Zygote (अण्डा + एक नर युग्मक) हो, भ्रूणपोष (PEN) होइन।",
        en: "The zygote is $2n$ (syngamy), whereas PEN is formed by triple fusion.",
      },
      c: {
        ne: "ह्याप्लोइड ($n$) युग्मक र जिम्नोस्पर्म भ्रूणपोषमा हुन्छ, आवृतबीजीमा ३n हुन्छ।",
        en: "Endosperm in gymnosperms is $n$ (pre-fertilization), whereas in angiosperms it is $3n$.",
      },
    },
    explanation: {
      ne: "एक ह्याप्लोइड नर युग्मक ($n$) दुई ध्रुवीय केन्द्रक ($n+n = 2n$) सँग मिल्दा **$3n$ (ट्रिप्लोइड)** प्राथमिक भ्रूणपोष केन्द्रक बन्छ।",
      en: "Fusion of one haploid male gamete ($n$) with the two polar nuclei / diploid central cell ($2n$) creates the **triploid ($3n$) PEN**.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Bank W34 Bot 02: Gibberellin Role in Bolting & Malting",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "botany", "hormones"],
    ne: "गोभी र चुकन्दरजस्ता रोजेट बिरुवामा पुष्पनअघि डाँठको अस्वाभाविक लम्बाइ वृद्धि (**Bolting**) गराउने र जौ मा अल्फा–एमाइलेज उत्तेजित गर्ने हर्मोन कुन हो ?",
    en: "Which plant hormone induces **bolting** (internode elongation prior to flowering) in rosette plants and $\\alpha$-amylase synthesis in barley aleurone?",
    options: [
      { id: "a", ne: "इथिलिन (Ethylene)", en: "Ethylene" },
      { id: "b", ne: "एब्सिसिक अम्ल (ABA)", en: "Abscisic Acid (ABA)" },
      { id: "c", ne: "जिबेरेलिन (Gibberellin / $\\text{GA}_3$)", en: "Gibberellin ($\\text{GA}_3$)" },
      { id: "d", ne: "साइटोकाइनिन", en: "Cytokinin" },
    ],
    correct: "c",
    whyWrong: {
      b: {
        ne: "ABA ले बीउ सुषुप्तता (Dormancy) बढाउँछ; जिबेरेलिनले सुषुप्तता तोड्छ।",
        en: "ABA induces dormancy and stomatal closure—antagonistic to Gibberellin.",
      },
      d: {
        ne: "साइटोकाइनिन मुख्यतः कोष विभाजन र पात बूढो हुन नदिन (Richmond-Lang effect) काम गर्छ।",
        en: "Cytokinin stimulates cell division and delays senescence.",
      },
    },
    explanation: {
      ne: "**जिबेरेलिन ($\\text{GA}_3$)** ले कोष लम्ब्याएर Bolting गराउँछ र माल्टिङ उद्योगमा अंकुरण गति बढाउन α-amylase सक्रिय गर्छ।",
      en: "**Gibberellin ($\\text{GA}_3$)** promotes internode elongation (bolting), breaks seed dormancy, and triggers $\\alpha$-amylase in malting.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Bank W34 Bot 03: DNA Ligase Joining Okazaki Fragments",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "botany", "dna-replication"],
    ne: "DNA प्रतिकृति (Replication) का क्रममा **Lagging strand** मा बन्ने **ओकाजाकी खण्डहरू (Okazaki fragments)** लाई जोडेर अविच्छिन्न शृङ्खला बनाउने इन्जाइम कुन हो ?",
    en: "Which enzyme seals the nicks between **Okazaki fragments** on the lagging strand during DNA replication?",
    options: [
      { id: "a", ne: "हेलिकेज (Helicase)", en: "DNA Helicase" },
      { id: "b", ne: "प्राइमेज (Primase)", en: "RNA Primase" },
      { id: "c", ne: "टोपोआइसोमेरेज", en: "Topoisomerase (DNA Gyrase)" },
      { id: "d", ne: "DNA लाइगेज (DNA Ligase)", en: "DNA Ligase" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "Helicase ले दुई DNA धागा बीचको हाइड्रोजन बन्ध खोल्छ।",
        en: "Helicase unwinds the double helix at the replication fork.",
      },
      c: {
        ne: "Topoisomerase ले घुमाउरो तनाव (Supercoiling) कम गर्छ, खण्ड जोड्दैन।",
        en: "Topoisomerase relieves supercoiling tension ahead of the fork.",
      },
    },
    explanation: {
      ne: "**DNA लाइगेज** ले सन्निहित ओकाजाकी खण्डहरू बीच फस्फोडाइस्टर बन्ध (Phosphodiester bond) निर्माण गरी लैगिङ धागो पूर्ण बनाउँछ।",
      en: "**DNA Ligase** catalyzes phosphodiester bond formation to join adjacent Okazaki fragments after RNA primers are replaced.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Bank W34 Bot 04: Proton Gradient Direction in Chloroplasts",
    difficulty: 5,
    marks: 1,
    tags: ["cee", "botany", "chemiosmosis"],
    ne: "प्रकाश संश्लेषणमा केमियोस्मोटिक $\\text{ATP}$ संश्लेषण हुँदा क्लोरोप्लास्टमा प्रोटोन ($\\text{H}^+$) कहाँ जम्मा भई कतातिर बग्छन् ?",
    en: "During chemiosmotic ATP synthesis in chloroplasts, where do protons ($\text{H}^+$) accumulate and in which direction do they flow through ATP synthase?",
    options: [
      {
        id: "a",
        ne: "थाइलाकोइड ल्युमेन (Lumen) मा उच्च जम्मा भई Stroma तर्फ निस्कन्छन्",
        en: "Accumulate inside Thylakoid Lumen and flow outward into the Stroma",
      },
      {
        id: "b",
        ne: "Stroma मा उच्च जम्मा भई Lumen तर्फ पस्छन्",
        en: "Accumulate in Stroma and flow inward to Thylakoid Lumen",
      },
      {
        id: "c",
        ne: "बाहिरी र भित्री झिल्लीको अन्तरालमा जम्मा हुन्छन्",
        en: "Accumulate only in the outer chloroplast intermembrane space",
      },
      {
        id: "d",
        ne: "प्रोटोन ग्रेडिएन्ट बिना सिधै NADPH बाट ATP बन्छ",
        en: "No proton gradient forms; NADPH converts straight to ATP",
      },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "माइटोकोन्ड्रियामा Intermembrane space -> Matrix तर्फ बग्छ भने क्लोरोप्लास्टमा Lumen मा $\\text{H}^+$ उच्च भई Stroma मा आउँछ।",
        en: "In chloroplasts, water photolysis and PQ pump drop pH inside the **lumen**, so $\\text{H}^+$ exits into the **stroma**.",
      },
      c: {
        ne: "ATP संश्लेषण थाइलाकोइड झिल्लीमा हुन्छ, बाहिरी आवरण झिल्लीमा होइन।",
        en: "Photophosphorylation occurs across the thylakoid membrane, not the outer envelope.",
      },
    },
    explanation: {
      ne: "पानी विच्छेदन ($2\\text{H}_2\\text{O} \\to 4\\text{H}^+ + \\text{O}_2$) र प्लास्टोक्विनोन पम्पले **Thylakoid Lumen** मा उच्च प्रोटोन (कम pH) बनाउँछन् र ती $CF_0–CF_1$ मार्फत **Stroma** तर्फ निस्कँदा ATP बन्छ।",
      en: "Water splitting and plastoquinone proton shuttling acidify the **thylakoid lumen**; passive efflux of $\\text{H}^+$ into the **stroma** drives $CF_0$–$CF_1$ ATP synthesis.",
    },
  },

  // ── CEE Physics (3) ─────────────────────────────────────────────────────────
  {
    nodeCode: "ent-cee-physics",
    title: "CEE Bank W34 Phy 01: Terminal Velocity of Coalesced Droplets",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "physics", "viscosity"],
    ne: "समान आकारका **८ साना पानीका थोपाहरू** प्रत्येक स्थिर टर्मिनल वेग $v$ मा खसिरहेका थिए। यदि ती मिलेर **१ ठूलो थोपा** बन्यो भने नयाँ टर्मिनल वेग कति हुन्छ ?",
    en: "If **8 identical small droplets** falling at terminal velocity $v$ coalesce to form **1 single big drop**, what is the new terminal velocity?",
    options: [
      { id: "a", ne: "$2v$", en: "$2v$" },
      { id: "b", ne: "$8v$", en: "$8v$" },
      { id: "c", ne: "$4v$", en: "$4v$" },
      { id: "d", ne: "$\\frac{v}{4}$", en: "$\\frac{v}{4}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "त्रिज्या २ गुणा ($R=2r$) भए पनि स्टोकको नियमअनुसार $v_t \\propto r^2$ हुने भएकाले $2^2 = 4$ गुणा हुन्छ।",
        en: "Radius doubles ($8^{1/3}=2$), and terminal velocity scales with $r^2$, giving $4v$, not $2v$.",
      },
      b: {
        ne: "आयतन ८ गुणा भए पनि वेग $n^{2/3} v = 8^{2/3} v = 4v$ हुन्छ, $8v$ होइन।",
        en: "Terminal velocity scales as $n^{2/3} v = 4v$, not $nv$.",
      },
    },
    explanation: {
      ne: "आयतन संरक्षणबाट $\\frac{4}{3}\\pi R^3 = 8\\cdot\\frac{4}{3}\\pi r^3 \\implies R = 2r$। स्टोक्स नियम $v_t \\propto r^2$ बाट $v' = (2)^2 v = 4v$।",
      en: "Volume conservation gives $R = 8^{1/3}r = 2r$. Since $v_t \\propto r^2$, $v_t' = (R/r)^2 v = 4v$.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "CEE Bank W34 Phy 02: Electron de Broglie Wavelength at 100 V",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "physics", "modern-physics"],
    ne: "$100\\text{ V}$ विभवान्तरबाट त्वरित इलेक्ट्रोनको **डी–ब्रोग्ली तरङ्ग लम्बाइ ($\\lambda$)** लगभग कति हुन्छ ?",
    en: "Compute the approximate **de Broglie wavelength ($\\lambda$)** of an electron accelerated from rest through $100\\text{ V}$.",
    options: [
      { id: "a", ne: "$12.27\\text{ \\AA}$", en: "$12.27\\text{ \\AA}$" },
      { id: "b", ne: "$0.123\\text{ \\AA}$", en: "$0.123\\text{ \\AA}$" },
      { id: "c", ne: "$2.45\\text{ \\AA}$", en: "$2.45\\text{ \\AA}$" },
      { id: "d", ne: "$1.227\\text{ \\AA}$", en: "$1.227\\text{ \\AA}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$12.27\\text{ \\AA}$ त $V = 1\\text{ V}$ हुँदा आउँछ; $\\sqrt{100} = 10$ ले भाग गर्नुपर्छ।",
        en: "$12.27\\text{ \\AA}$ is for $V = 1\\text{ V}$; divide by $\\sqrt{100} = 10$.",
      },
      b: {
        ne: "$12.27/100$ गर्दा दशमलव एक स्थान बढी सरिन्छ; $\\sqrt{V}$ ले भाग गर्ने हो, $V$ ले होइन।",
        en: "You divided by $V$ instead of $\\sqrt{V}$.",
      },
    },
    explanation: {
      ne: "सर्टकट $\\lambda = \\frac{12.27}{\\sqrt{V}}\\,\\text{\\AA} = \\frac{12.27}{\\sqrt{100}} = 1.227\\text{ \\AA}$ ($0.1227\\text{ nm}$)।",
      en: "Using $\\lambda = \\frac{12.27}{\\sqrt{V}}\\,\\text{\\AA}$, for $V = 100\\text{ V}$, $\\lambda = \\frac{12.27}{10} = 1.227\\text{ \\AA}$.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "CEE Bank W34 Phy 03: Einstein Photoelectric Work Function",
    difficulty: 5,
    marks: 1,
    tags: ["cee", "physics", "photoelectric"],
    ne: "जब $4.0\\text{ eV}$ ऊर्जा भएका फोटोनहरू धातु सतहमा पर्छन् तब निस्केका फोटो–इलेक्ट्रोनको स्टपिङ पोटेन्सियल $1.5\\text{ V}$ नापियो। धातुको **कार्य फलन (Work function $\\phi_0$)** कति हो ?",
    en: "When $4.0\\text{ eV}$ photons hit a metal surface, the stopping potential is $1.5\\text{ V}$. What is the metal's **work function ($\\phi_0$)**?",
    options: [
      { id: "a", ne: "$2.5\\text{ eV}$", en: "$2.5\\text{ eV}$" },
      { id: "b", ne: "$5.5\\text{ eV}$", en: "$5.5\\text{ eV}$" },
      { id: "c", ne: "$1.5\\text{ eV}$", en: "$1.5\\text{ eV}$" },
      { id: "d", ne: "$2.67\\text{ eV}$", en: "$2.67\\text{ eV}$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "कार्य फलन घटाइन्छ ($\\phi_0 = h\\nu - eV_0$), जोडिँदैन।",
        en: "Stopping kinetic energy is subtracted from photon energy: $\\phi_0 = h\\nu - eV_0$.",
      },
      c: {
        ne: "$1.5\\text{ eV}$ अधिकतम गतिज ऊर्जा ($K_{\\max}$) हो, कार्य फलन होइन।",
        en: "$1.5\\text{ eV}$ is $K_{\\max}$, not $\\phi_0$.",
      },
    },
    explanation: {
      ne: "आइन्स्टाइन समीकरण $h\\nu = \\phi_0 + eV_0 \\implies \\phi_0 = 4.0 - 1.5 = 2.5\\text{ eV}$।",
      en: "By Einstein's equation, $\\phi_0 = h\\nu - eV_0 = 4.0 - 1.5 = 2.5\\text{ eV}$.",
    },
  },

  // ── CEE Chemistry (3) ───────────────────────────────────────────────────────
  {
    nodeCode: "ent-cee-chemistry",
    title: "CEE Bank W34 Che 01: Aldol Condensation Requirement (Alpha-H)",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "chemistry", "carbonyls"],
    ne: "निम्नलिखित कार्बोनिल यौगिकहरूमध्ये तनु क्षार ($\\text{dil. NaOH}$) को उपस्थितिमा **Aldol Condensation** नदेखाई **Cannizzaro Reaction** देखाउने जोडी कुन हो ?",
    en: "Which pair of carbonyl compounds lacks $\\alpha$-hydrogen and therefore undergoes the **Cannizzaro reaction** instead of Aldol condensation?",
    options: [
      {
        id: "a",
        ne: "$\\text{CH}_3\\text{CHO}$ र $\\text{CH}_3\\text{CH}_2\\text{CHO}$",
        en: "$\\text{CH}_3\\text{CHO}$ and $\\text{CH}_3\\text{CH}_2\\text{CHO}$",
      },
      {
        id: "b",
        ne: "$\\text{HCHO}$ (फर्माल्डिहाइड) र $\\text{C}_6\\text{H}_5\\text{CHO}$ (बेन्जाल्डिहाइड)",
        en: "$\\text{HCHO}$ and $\\text{C}_6\\text{H}_5\\text{CHO}$",
      },
      {
        id: "c",
        ne: "$\\text{CH}_3\\text{COCH}_3$ र $\\text{CH}_3\\text{CHO}$",
        en: "$\\text{CH}_3\\text{COCH}_3$ and $\\text{CH}_3\\text{CHO}$",
      },
      {
        id: "d",
        ne: "$\\text{CH}_3\\text{CH}_2\\text{COCH}_3$ र $\\text{HCHO}$",
        en: "$\\text{CH}_3\\text{CH}_2\\text{COCH}_3$ and $\\text{HCHO}$",
      },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "एसिटाल्डिहाइड र प्रोपनाल्डिहाइड दुवैमा $\\alpha$-हाइड्रोजन हुनाले Aldol हुन्छ।",
        en: "Both $\\text{CH}_3\\text{CHO}$ and $\\text{CH}_3\\text{CH}_2\\text{CHO}$ possess $\\alpha$-H atoms and undergo Aldol.",
      },
      c: {
        ne: "एसिटोन ($\\text{CH}_3\\text{COCH}_3$) मा ६ वटा $\\alpha$-हाइड्रोजन छन्।",
        en: "Acetone has 6 $\\alpha$-H atoms.",
      },
    },
    explanation: {
      ne: "$\\text{HCHO}$ र $\\text{C}_6\\text{H}_5\\text{CHO}$ (तथा $(\\text{CH}_3)_3\\text{C-CHO}$) मा $\\alpha$-हाइड्रोजन शून्य हुनाले सान्द्र क्षारमा डिस्पप्रोपोर्सनेसन (**Cannizzaro**) प्रतिक्रिया गर्छन्।",
      en: "Aldehydes lacking $\\alpha$-hydrogens ($\\text{HCHO}$ and $\\text{C}_6\\text{H}_5\\text{CHO}$) cannot form enolates and undergo **Cannizzaro disproportionation**.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "CEE Bank W34 Che 02: Equivalent Weight of KMnO₄ in Acidic Medium",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "chemistry", "redox"],
    ne: "अम्लीय माध्यम ($\\text{H}_2\\text{SO}_4$) मा $\\text{KMnO}_4$ ले ओक्सिडाइजिङ एजेन्टको काम गर्दा यसको समतुल्य भार (Equivalent Weight) आणविक भार $M$ ($158$) को कति हुन्छ ?",
    en: "In strongly acidic medium, what is the equivalent weight of oxidizing agent $\\text{KMnO}_4$ in terms of its molar mass $M = 158$?",
    options: [
      { id: "a", ne: "$M$ ($158$)", en: "$M$ ($158$)" },
      { id: "b", ne: "$M / 3$ ($52.67$)", en: "$M / 3$ ($52.67$)" },
      { id: "c", ne: "$M / 5$ ($31.6$)", en: "$M / 5$ ($31.6$)" },
      { id: "d", ne: "$M / 1$ ($158$)", en: "$M / 1$ ($158$)" },
    ],
    correct: "c",
    whyWrong: {
      b: {
        ne: "$M / 3$ त तटस्थ वा कमजोर क्षारीय माध्यममा ($\\text{MnO}_4^- \\to \\text{MnO}_2$) हुन्छ।",
        en: "$M / 3$ applies in neutral or faintly alkaline medium ($\\text{MnO}_4^- \\to \\text{MnO}_2$).",
      },
      d: {
        ne: "$M / 1$ त अत्यधिक क्षारीय माध्यममा ($\\text{MnO}_4^- \\to \\text{MnO}_4^{2-}$) हुन्छ।",
        en: "$M / 1$ corresponds to strongly alkaline medium ($\\text{Mn}^{7+} \\to \\text{Mn}^{6+}$).",
      },
    },
    explanation: {
      ne: "अम्लीय माध्यममा $\\text{MnO}_4^- (+7) + 8\\text{H}^+ + 5e^- \\to \\text{Mn}^{2+} (+2) + 4\\text{H}_2\\text{O}$ मा ५ इलेक्ट्रोन स्थानान्तरण हुने हुँदा $E = \\frac{M}{5} = 31.6$।",
      en: "Acidic reduction converts $\\text{Mn}^{7+}$ to $\\text{Mn}^{2+}$ ($n = 5$), so $E = M/5 = 158/5 = 31.6$.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "CEE Bank W34 Che 03: Molecular Orbital Bond Order of O₂ Species",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "chemistry", "mot"],
    ne: "मोलिक्युलर अर्बाइटल थ्योरी (MOT) अनुसार तलका अक्सिजन प्रजातिमध्ये **सबैभन्दा उच्च Bond Order र सबैभन्दा छोटो Bond Length** कुनको हुन्छ ?",
    en: "According to Molecular Orbital Theory (MOT), which oxygen species has the **highest bond order** and **shortest bond length**?",
    options: [
      { id: "a", ne: "$\\text{O}_2^{2-}$ (परोक्साइड आयन)", en: "$\\text{O}_2^{2-}$" },
      { id: "b", ne: "$\\text{O}_2^{-}$ (सुपरोक्साइड आयन)", en: "$\\text{O}_2^{-}$" },
      { id: "c", ne: "$\\text{O}_2$ (तटस्थ अणु)", en: "$\\text{O}_2$" },
      { id: "d", ne: "$\\text{O}_2^{+}$ (डायोक्सिजेनाइल धनायन)", en: "$\\text{O}_2^{+}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$\\text{O}_2^{2-}$ को Bond order $1.0$ हुन्छ (सबैभन्दा लामो बन्ध)।",
        en: "$\\text{O}_2^{2-}$ has the lowest bond order ($1.0$) and longest bond.",
      },
      b: {
        ne: "$\\text{O}_2^{-}$ मा $\\pi^*$ एन्टिबोन्डिङ कक्षमा थप इलेक्ट्रोन जाँदा Bond order $1.5$ मा झर्छ।",
        en: "$\\text{O}_2^{-}$ adds an antibonding electron, dropping bond order to $1.5$.",
      },
    },
    explanation: {
      ne: "$\\text{O}_2$ ($BO=2.0$) बाट एन्टिबोन्डिङ $\\pi^* 2p$ इलेक्ट्रोन हट्दा $\\text{O}_2^+$ को Bond order **$2.5$** पुग्छ, अतः बन्ध बलियो र छोटो हुन्छ।",
      en: "Removing an antibonding $\\pi^* 2p$ electron from $\\text{O}_2$ raises $\\text{O}_2^+$'s bond order to **$2.5$** ($\\text{O}_2^+ > \\text{O}_2 > \\text{O}_2^- > \\text{O}_2^{2-}$).",
    },
  },

  // ── CEE MAT (2) ─────────────────────────────────────────────────────────────
  {
    nodeCode: "ent-cee-mat",
    title: "CEE Bank W34 MAT 01: Clock Hands Exact Coincidence Time",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "mat", "clocks"],
    ne: "$4:00$ र $5:00$ बजेको बीचमा घण्टा र मिनेटको सुई ठ्याक्कै कति मिनेटमा एकआपसमा **खप्टिन्छन् (Coincide)** ?",
    en: "At what exact minute past $4$ o'clock do the hour and minute hands of a clock **coincide (overlap)**?",
    options: [
      { id: "a", ne: "$4$ बजेर $20$ मिनेट", en: "$4:20$" },
      { id: "b", ne: "$4$ बजेर $21\\frac{9}{11}$ मिनेट", en: "$4$ hours $21\\frac{9}{11}$ minutes" },
      { id: "c", ne: "$4$ बजेर $22\\frac{2}{11}$ मिनेट", en: "$4$ hours $22\\frac{2}{11}$ minutes" },
      { id: "d", ne: "$4$ बजेर $24$ मिनेट", en: "$4:24$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$4:20$ मा मिनेटको सुई $4$ मा पुगे पनि घण्टाको सुई $4$ बाट $10^\\circ$ अगाडि सरिसकेको हुन्छ।",
        en: "At $4:20$, the hour hand has already advanced $10^\\circ$ past the $4$ mark.",
      },
      c: {
        ne: "$\\frac{240}{11} = 21$ शेष $9$ आउँछ ($21\\frac{9}{11}$), $22\\frac{2}{11}$ होइन।",
        en: "Dividing $240$ by $11$ gives $21$ remainder $9$, not $22$ remainder $2$.",
      },
    },
    explanation: {
      ne: "कोण $\\theta = 0^\\circ \\implies 30(4) = \\frac{11}{2}M \\implies M = \\frac{240}{11} = 21\\frac{9}{11}$ मिनेट।",
      en: "Set $|30H - \\frac{11}{2}M| = 0$ with $H = 4$: $M = \\frac{240}{11} = 21\\frac{9}{11}$ minutes past $4$.",
    },
  },
  {
    nodeCode: "ent-cee-mat",
    title: "CEE Bank W34 MAT 02: Cubic-Offset Number Series (n³ + 2)",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "mat", "series"],
    ne: "श्रेणी $3, 10, 29, 66, 127, ?$ मा प्रश्नचिन्ह भएको ठाउँमा उपयुक्त सङ्ख्या छान्नुहोस्:",
    en: "Find the next term in the series: $3, 10, 29, 66, 127, ?$",
    options: [
      { id: "a", ne: "$198$", en: "$198$" },
      { id: "b", ne: "$216$", en: "$216$" },
      { id: "c", ne: "$218$", en: "$218$" },
      { id: "d", ne: "$224$", en: "$224$" },
    ],
    correct: "c",
    whyWrong: {
      b: {
        ne: "$6^3 = 216$ मात्र हो; प्रत्येक पद $n^3 + 2$ ढाँचामा भएकाले $+2$ जोड्नुपर्छ।",
        en: "$216$ is $6^3$ without the $+2$ pattern offset.",
      },
      d: {
        ne: "तेस्रो अन्तर (Third difference) अचर $6$ रहेको छ, अतः अर्को पद $127 + 91 = 218$ हुन्छ।",
        en: "The 2nd differences increase by $6$ ($12, 18, 24, 30$), so next step adds $61 + 30 = 91 \\to 218$.",
      },
    },
    explanation: {
      ne: "नियम $T_n = n^3 + 2$: $1^3+2=3,\\ 2^3+2=10,\\ 3^3+2=29,\\ 4^3+2=66,\\ 5^3+2=127 \\implies 6^3+2 = 218$।",
      en: "Each term obeys $n^3 + 2$: $1^3+2=3, \\dots, 5^3+2=127$, so the 6th term is $6^3 + 2 = 218$.",
    },
  },

  // ── Loksewa & IQ (8) ────────────────────────────────────────────────────────
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Bank W34 GK 01: First National Park of Nepal",
    difficulty: 2,
    marks: 2,
    tags: ["loksewa", "gk", "nepal-conservation"],
    ne: "नेपालको पहिलो राष्ट्रिय निकुञ्ज (स्थापित वि.सं. २०३० / ई.सं. १९७३) र युनेस्को विश्व सम्पदा सूचीमा सूचीकृत प्राकृतिक सम्पदा कुन हो ?",
    en: "Which is Nepal's **first established National Park** (1973 AD / 2030 BS) and a UNESCO Natural World Heritage Site?",
    options: [
      { id: "a", ne: "सगरमाथा राष्ट्रिय निकुञ्ज", en: "Sagarmatha National Park" },
      { id: "b", ne: "बर्दिया राष्ट्रिय निकुञ्ज", en: "Bardiya National Park" },
      { id: "c", ne: "रारा राष्ट्रिय निकुञ्ज", en: "Rara National Park" },
      { id: "d", ne: "चितवन राष्ट्रिय निकुञ्ज", en: "Chitwan National Park" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "सगरमाथा राष्ट्रिय निकुञ्ज वि.सं. २०३२ (१९७६) मा स्थापित भएको हो, चितवनभन्दा पछि।",
        en: "Sagarmatha National Park was gazetted in 1976 (2032 BS), after Chitwan.",
      },
      c: {
        ne: "रारा नेपालको क्षेत्रफलमा सबैभन्दा सानो (१०६ वर्ग कि.मि.) निकुञ्ज हो, पहिलो होइन।",
        en: "Rara is Nepal's smallest national park by area ($106\\text{ km}^2$), not the oldest.",
      },
    },
    explanation: {
      ne: "**चितवन राष्ट्रिय निकुञ्ज** (स्थापना २०३० BS) नेपालको पहिलो राष्ट्रिय निकुञ्ज हो जसलाई ई.सं. १९८४ मा युनेस्को विश्व सम्पदा सूचीमा समावेश गरियो।",
      en: "**Chitwan National Park** (gazetted in 1973 AD / 2030 BS) is Nepal's first national park and was inscribed by UNESCO in 1984.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Bank W34 GK 02: SAARC Secretariat Founding in Kathmandu",
    difficulty: 3,
    marks: 2,
    tags: ["loksewa", "gk", "saarc"],
    ne: "दक्षिण एसियाली क्षेत्रीय सहयोग संगठन (SAARC) को **सचिवालय** काठमाडौँमा कहिले स्थापना भएको हो ?",
    en: "When was the **SAARC Secretariat** officially inaugurated in Kathmandu, Nepal?",
    options: [
      { id: "a", ne: "जनवरी १६, १९८७ (वि.सं. २०४३ माघ २)", en: "16 January 1987" },
      { id: "b", ne: "डिसेम्बर ८, १९८५ (ढाका शिखर सम्मेलन)", en: "8 December 1985" },
      { id: "c", ne: "नोभेम्बर ४, १९८७", en: "4 November 1987" },
      { id: "d", ne: "जनवरी २६, १९९०", en: "26 January 1990" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "डिसेम्बर ८, १९८५ मा ढाकामा सार्क बडापत्र (Charter) मा हस्ताक्षर भई संगठन स्थापना भएको हो, काठमाडौँ सचिवालय होइन।",
        en: "8 December 1985 was the signing of the SAARC Charter in Dhaka, Bangladesh.",
      },
      c: {
        ne: "तेस्रो शिखर सम्मेलन काठमाडौँमा १९८७ नोभेम्बर २–४ मा भएको थियो; सचिवालय जनवरी १६ मै खुलेको हो।",
        en: "November 1987 was the 3rd SAARC Summit; the Secretariat opened in January 1987.",
      },
    },
    explanation: {
      ne: "वि.सं. २०४३ माघ २ (जनवरी १६, १९८७) मा तत्कालीन राजा वीरेन्द्रबाट काठमाडौँमा **SAARC सचिवालय** को उद्घाटन गरिएको थियो।",
      en: "The **SAARC Secretariat** in Kathmandu was inaugurated on **16 January 1987**, with Bangladesh's Abul Ahsan as the first Secretary General.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Bank W34 GK 03: Mahendra (East-West) Highway Endpoints",
    difficulty: 3,
    marks: 2,
    tags: ["loksewa", "gk", "nepal-geography"],
    ne: "नेपालको पूर्व–पश्चिम **महेन्द्र राजमार्ग** (लम्बाइ लगभग १,०२७.६७ कि.मि.) ले कुन दुई सीमा विन्दुलाई जोड्छ ?",
    en: "Nepal's **East–West (Mahendra) Highway** (~$1{,}027.67\\text{ km}$) connects which eastern and western border endpoints?",
    options: [
      { id: "a", ne: "विराटनगर र नेपालगन्ज", en: "Biratnagar to Nepalgunj" },
      {
        id: "b",
        ne: "काँकडभिट्टा (झापा) र गड्डाचौकी / बनबासा (कञ्चनपुर)",
        en: "Kakarbhitta (Jhapa) to Gaddachauki (Kanchanpur)",
      },
      { id: "c", ne: "पशुपतिनगर (इलाम) र दार्चुला", en: "Pashupatinagar to Darchula" },
      { id: "d", ne: "भद्रपुर र धनगढी", en: "Bhadrapur to Dhangadhi" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "विराटनगर र नेपालगन्ज तराईका प्रमुख शहर भए पनि महेन्द्र राजमार्गका सीमानाका विन्दु होइनन्।",
        en: "Both Biratnagar and Nepalgunj lie off the East–West Highway main line via north–south feeder roads.",
      },
      c: {
        ne: "पशुपतिनगर इलाममा मेची राजमार्गसँग र महाकाली कोरिडोर दार्चुलातिर पर्दछ।",
        en: "Pashupatinagar is on Mechi Highway; Darchula lies far north of the Terai alignment.",
      },
    },
    explanation: {
      ne: "वि.सं. २०१९ मा शिलान्यास गरिएको महेन्द्र राजमार्गले पूर्वमा मेची पुल (**काँकडभिट्टा, झापा**) देखि पश्चिममा महाकाली (**गड्डाचौकी, कञ्चनपुर**) जोड्छ।",
      en: "The Mahendra Highway spans the Terai from **Kakarbhitta (Jhapa)** on the Mechi border to **Gaddachauki (Kanchanpur)** on the Mahakali.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Bank W34 GK 04: Constitution Art. 279 Treaty Ratification",
    difficulty: 4,
    marks: 2,
    tags: ["loksewa", "constitution", "parliament"],
    ne: "नेपालको संविधान २०७२ को धारा २७९ अनुसार **शान्ति र मैत्री, सुरक्षा, नेपालको सिमाना र प्राकृतिक स्रोत** सम्बन्धी सन्धि अनुमोदन गर्न सङ्घीय संसदको कति बहुमत चाहिन्छ ?",
    en: "Under Article 279 of Nepal's Constitution 2072, what parliamentary majority is required to ratify treaties on **peace/friendship, defense, borders, or natural resources**?",
    options: [
      { id: "a", ne: "प्रतिनिधिसभाको साधारण बहुमत (५१%)", en: "Simple majority of House of Representatives" },
      { id: "b", ne: "राष्ट्रियसभाको साधारण बहुमत मात्र", en: "Simple majority of National Assembly only" },
      {
        id: "c",
        ne: "सङ्घीय संसदका दुवै सदनमा तत्काल कायम रहेका सम्पूर्ण सदस्यको दुई तिहाइ ($2/3$) बहुमत",
        en: "Two-thirds ($2/3$) majority of the total current members of both Houses of Federal Parliament",
      },
      {
        id: "d",
        ne: "सर्वोच्च अदालत र मन्त्रिपरिषद्को सहमति",
        en: "Cabinet resolution + Supreme Court endorsement",
      },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "साधारण बहुमत साधारण प्रकृतिका (दीर्घकालीन व्यापक/गम्भीर असर नपर्ने) सन्धिमा मात्र पर्याप्त हुन्छ।",
        en: "Simple majority suffices only for non-extensive natural-resource treaties without grave national impact.",
      },
      b: {
        ne: "सन्धि अनुमोदन प्रक्रियामा राष्ट्रियसभा एक्लैले निर्णय गर्दैन।",
        en: "Ratification requires joint parliamentary authority, not the Upper House alone.",
      },
    },
    explanation: {
      ne: "संविधानको धारा २७९(२) अनुसार राष्ट्रका ४ संवेदनशील क्षेत्रका सन्धि **दुवै सदनका तत्काल कायम कुल सदस्य सङ्ख्याको दुई तिहाइ ($2/3$)** बहुमतले अनुमोदन गर्नुपर्छ।",
      en: "Article 279(2) mandates a **$2/3$ majority of total existing members of both Houses** for peace, defense, boundary, and major resource-sharing treaties.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Bank W34 IQ 01: Relative Speed Train Crossing Bridge",
    difficulty: 3,
    marks: 2,
    tags: ["iq", "aptitude", "train-problems"],
    ne: "$150\\text{ m}$ लामो रेलले एउटा बिजुलीको खम्बालाई $10\\text{ सेकेन्ड}$ मा पार गर्छ। त्यही गतिमा $300\\text{ m}$ लामो पुल पार गर्न उक्त रेललाई कति समय लाग्छ ?",
    en: "A $150\\text{ m}$ long train crosses a telegraph pole in $10\\text{ seconds}$. How long will it take at the same speed to cross a $300\\text{ m}$ bridge?",
    options: [
      { id: "a", ne: "$15\\text{ सेकेन्ड}$", en: "$15\\text{ s}$" },
      { id: "b", ne: "$20\\text{ सेकेन्ड}$", en: "$20\\text{ s}$" },
      { id: "c", ne: "$25\\text{ सेकेन्ड}$", en: "$25\\text{ s}$" },
      { id: "d", ne: "$30\\text{ सेकेन्ड}$", en: "$30\\text{ s}$" },
    ],
    correct: "d",
    whyWrong: {
      b: {
        ne: "$20\\text{ s}$ मा रेलले $300\\text{ m}$ मात्र हिँड्छ, तर पुल पार गर्न रेलको आफ्नै लम्बाइ $150\\text{ m}$ पनि थप्नुपर्छ।",
        en: "$20\\text{ s}$ covers only $300\\text{ m}$; add the train's own $150\\text{ m}$ length.",
      },
      c: {
        ne: "कुल दुरी $150 + 300 = 450\\text{ m}$ र गति $15\\text{ m/s}$ बाट $30\\text{ s}$ आउँछ।",
        en: "Distance $450\\text{ m} \\div 15\\text{ m/s} = 30\\text{ s}$.",
      },
    },
    explanation: {
      ne: "गति $= \\frac{150}{10} = 15\\text{ m/s}$। पुल पार गर्ने समय $= \\frac{150 + 300}{15} = \\frac{450}{15} = 30\\text{ सेकेन्ड}$।",
      en: "Speed $= 150/10 = 15\\text{ m/s}$; bridge crossing time $= \\frac{150 + 300}{15} = 30\\text{ seconds}$.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Bank W34 IQ 02: Pipes & Cisterns (Inlet vs Outlet)",
    difficulty: 3,
    marks: 2,
    tags: ["iq", "aptitude", "pipes-cisterns"],
    ne: "धारा $A$ ले खाली ट्याङ्की $12\\text{ घण्टा}$ मा भर्छ र प्वाल $B$ ले भरिएको ट्याङ्की $18\\text{ घण्टा}$ मा रित्याउँछ। दुवै सँगै खोल्दा ट्याङ्की कति घण्टामा भरिन्छ ?",
    en: "Pipe $A$ fills a tank in $12\\text{ hours}$ and leak $B$ empties it in $18\\text{ hours}$. Opened together, in how many hours does the tank fill?",
    options: [
      { id: "a", ne: "$36\\text{ घण्टा}$", en: "$36\\text{ hours}$" },
      { id: "b", ne: "$15\\text{ घण्टा}$", en: "$15\\text{ hours}$" },
      { id: "c", ne: "$7.2\\text{ घण्टा}$", en: "$7.2\\text{ hours}$" },
      { id: "d", ne: "$30\\text{ घण्टा}$", en: "$30\\text{ hours}$" },
    ],
    correct: "a",
    whyWrong: {
      c: {
        ne: "$7.2\\text{ h}$ त दुवै पाइप **भर्ने** ($\\frac{1}{12}+\\frac{1}{18}$) भएको खण्डमा मात्र आउँछ; यहाँ $B$ ले रित्याउँछ।",
        en: "$7.2\\text{ h}$ is when both pipes fill together; here pipe $B$ drains the tank.",
      },
      d: {
        ne: "ल.स. ३६ एकाइ मान्दा $A = +3$ र $B = -2$ अर्थात् प्रति घण्टा $+1$ एकाइ भरिन्छ।",
        en: "Net hourly fill is $\\frac{1}{12} - \\frac{1}{18} = \\frac{1}{36}$.",
      },
    },
    explanation: {
      ne: "१ घण्टामा भरिएको भाग $= \\frac{1}{12} - \\frac{1}{18} = \\frac{3-2}{36} = \\frac{1}{36}$। अतः पूरा ट्याङ्की **$36\\text{ घण्टा}$** मा भरिन्छ।",
      en: "Net hourly rate $= \\frac{1}{12} - \\frac{1}{18} = \\frac{1}{36}$, so the tank fills in **$36\\text{ hours}$**.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Bank W34 IQ 03: Century Odd Days in Calendar",
    difficulty: 4,
    marks: 2,
    tags: ["iq", "aptitude", "calendar"],
    ne: "कुनै १ शताब्दी अर्थात् **पहिलो १०० वर्षमा** जम्मा कति वटा **अतिरिक्त दिन (Odd days)** हुन्छन् ?",
    en: "How many **odd days** are contained in the first **$100$ years** of the Gregorian calendar?",
    options: [
      { id: "a", ne: "$6$ दिन", en: "$6$ odd days" },
      { id: "b", ne: "$5$ दिन", en: "$5$ odd days" },
      { id: "c", ne: "$3$ दिन", en: "$3$ odd days" },
      { id: "d", ne: "$1$ दिन", en: "$1$ odd day" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "वर्ष $100$ लाई $400$ ले भाग नजाने हुँदा त्यो लीप वर्ष होइन; केवल $24$ लीप र $76$ साधारण वर्ष हुन्छन्।",
        en: "Year $100$ is NOT a leap year ($400 \\nmid 100$), giving $24$ leap years instead of $25$.",
      },
      c: {
        ne: "$3$ odd days त $200$ वर्षमा ($10 \\bmod 7 = 3$) हुन्छ।",
        en: "$3$ odd days is for $200$ years; $100$ years has $5$.",
      },
    },
    explanation: {
      ne: "$100$ वर्ष = $24$ लीप वर्ष $+ 76$ साधारण वर्ष $= 24(2) + 76(1) = 124\\text{ दिन}$। $124 \\div 7$ गर्दा शेष **$5$ odd days** आउँछ।",
      en: "$100$ years $= 24$ leap $+ 76$ ordinary $= 124$ extra days $\\implies 124 \\equiv 5 \\pmod 7$.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Bank W34 IQ 04: Linear Age Ratio Problem",
    difficulty: 5,
    marks: 2,
    tags: ["iq", "aptitude", "ages"],
    ne: "बाबु र छोराको हालको उमेरको योगफल **५० वर्ष** छ। **५ वर्षअघि** बाबुको उमेर छोराको उमेरको ७ गुणा थियो भने हाल तिनीहरूको उमेर क्रमशः कति-कति वर्ष हो ?",
    en: "The sum of the present ages of a father and his son is **$50$ years**. Five years ago, the father was **$7$ times** as old as his son. What are their present ages?",
    options: [
      { id: "a", ne: "$35$ र $15$ वर्ष", en: "$35$ and $15$ years" },
      { id: "b", ne: "$42$ र $8$ वर्ष", en: "$42$ and $8$ years" },
      { id: "c", ne: "$40$ र $10$ वर्ष", en: "$40$ and $10$ years" },
      { id: "d", ne: "$45$ र $5$ वर्ष", en: "$45$ and $5$ years" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "५ वर्षअघि $30$ र $10$ को अनुपात ३ गुणा मात्र हुन्छ, ७ गुणा होइन।",
        en: "5 years ago $35/15 \\to 30/10 = 3\\times$, not $7\\times$.",
      },
      d: {
        ne: "५ वर्षअघि छोरा ० वर्षको भई अनुपात अर्थहीन हुन्छ।",
        en: "5 years ago a 5-year-old son would be age $0$.",
      },
    },
    explanation: {
      ne: "५ वर्षअघिको योगफल $= 50 - 10 = 40$। छोरा $x$ र बाबु $7x$ मान्दा $8x = 40 \\implies x = 5$। हाल उमेर बाबु $35+5 = 40$ र छोरा $5+5 = 10$ वर्ष।",
      en: "Sum of ages 5 years ago $= 50 - 10 = 40$. With ratio $7:1$, son was $40/8 = 5$ and father $35$; today they are **$40$ and $10$**.",
    },
  },

  // ── CMAT & BSc CSIT (8) ─────────────────────────────────────────────────────
  {
    nodeCode: "ent-cmat-quant",
    title: "CMAT Bank W34 Qnt 01: Average of First Five Primes",
    difficulty: 2,
    marks: 1,
    tags: ["cmat", "quant", "averages"],
    ne: "पहिलो **५ वटा रूढ सङ्ख्या (Prime numbers)** को औसत (Mean) कति हुन्छ ?",
    en: "What is the arithmetic mean of the **first five prime numbers**?",
    options: [
      { id: "a", ne: "$5.4$", en: "$5.4$" },
      { id: "b", ne: "$5.6$", en: "$5.6$" },
      { id: "c", ne: "$5.0$", en: "$5.0$" },
      { id: "d", ne: "$7.8$", en: "$7.8$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$1$ रूढ सङ्ख्या होइन! यदि $1$ लाई जोडेमा $(1+2+3+5+7)/5 = 3.6$ आउँथ्यो; पहिलो ५ रूढ सङ्ख्या $2, 3, 5, 7, 11$ हुन्।",
        en: "$1$ is NOT prime; the first five primes are $2, 3, 5, 7, 11$.",
      },
      c: {
        ne: "योगफल $28$ लाई ५ ले भाग गर्दा $5.6$ हुन्छ, $5.0$ होइन।",
        en: "$28 \\div 5 = 5.6$, not $5.0$.",
      },
    },
    explanation: {
      ne: "पहिलो ५ रूढ सङ्ख्याहरू $2, 3, 5, 7, 11$ को योगफल $= 28$ र औसत $= \\frac{28}{5} = 5.6$।",
      en: "The first 5 primes are $2, 3, 5, 7, 11$, summing to $28$. Mean $= 28/5 = 5.6$.",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "CMAT Bank W34 Qnt 02: Compound Ratio Chaining",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "quant", "ratios"],
    ne: "यदि $A : B = 2 : 3$ र $B : C = 4 : 5$ भए संयुक्त अनुपात **$A : B : C$** कति हुन्छ ?",
    en: "If $A : B = 2 : 3$ and $B : C = 4 : 5$, find the combined ratio **$A : B : C$**.",
    options: [
      { id: "a", ne: "$2 : 3 : 5$", en: "$2 : 3 : 5$" },
      { id: "b", ne: "$6 : 12 : 15$", en: "$6 : 12 : 15$" },
      { id: "c", ne: "$8 : 12 : 15$", en: "$8 : 12 : 15$" },
      { id: "d", ne: "$8 : 15 : 12$", en: "$8 : 15 : 12$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "मध्यम पद $B$ को मान दुवैमा बराबर नबनाई सिधै जोड्न मिल्दैन ($3 \\neq 4$)।",
        en: "You must equalize the common term $B$ ($\\text{LCM}(3,4)=12$) before combining.",
      },
      d: {
        ne: "$C$ को मान $5\\times 3 = 15$ अन्त्यमा आउनुपर्छ।",
        en: "Term order must match $A : B : C$, putting $15$ at the end.",
      },
    },
    explanation: {
      ne: "$B$ लाई ल.स. $12$ बनाउँदा $A:B = 8:12$ र $B:C = 12:15 \\implies A:B:C = 8 : 12 : 15$।",
      en: "Scale the first ratio by $4$ ($8:12$) and the second by $3$ ($12:15$) to obtain $8:12:15$.",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "CMAT Bank W34 Qnt 03: Compound Interest Exponential Multiple",
    difficulty: 4,
    marks: 1,
    tags: ["cmat", "quant", "compound-interest"],
    ne: "चक्रवृद्धि ब्याजमा राखिएको सावाँ **४ वर्षमा दोब्बर ($2\\times$)** हुन्छ भने सोही ब्याजदरमा कति वर्षमा **८ गुणा ($8\\times$)** हुन्छ ?",
    en: "A principal invested at compound interest **doubles in $4$ years**. At the same rate, in how many years will it become **$8$ times** itself?",
    options: [
      { id: "a", ne: "$16\\text{ वर्ष}$", en: "$16\\text{ years}$" },
      { id: "b", ne: "$8\\text{ वर्ष}$", en: "$8\\text{ years}$" },
      { id: "c", ne: "$28\\text{ वर्ष}$", en: "$28\\text{ years}$" },
      { id: "d", ne: "$12\\text{ वर्ष}$", en: "$12\\text{ years}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "चक्रवृद्धि ब्याज गुणोत्तर श्रेणीमा बढ्छ: ४ वर्षमा $2\\times$, ८ वर्षमा $4\\times$, १२ वर्षमा $8\\times$, १६ वर्षमा त $16\\times$ हुन्छ।",
        en: "In 16 years it becomes $2^4 = 16$ times, not $8$ times.",
      },
      c: {
        ne: "$28\\text{ वर्ष}$ त साधारण ब्याजको हिसाबमा आउँछ, चक्रवृद्धिमा होइन।",
        en: "$28$ years is for simple interest ($4 \\times 7$), not compounding.",
      },
    },
    explanation: {
      ne: "$8 = 2^3$ भएकाले दोब्बर हुने अवधि ४ वर्षलाई घाताङ्क ३ ले गुणन गर्दा $4 \\times 3 = 12\\text{ वर्ष}$ लाग्छ।",
      en: "Since $8 = 2^3$, compounding multiplies by $2$ every $4$ years: $3 \\times 4 = 12\\text{ years}$.",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "CMAT Bank W34 Vrb 01: Idiom Meaning — Burn the Midnight Oil",
    difficulty: 2,
    marks: 1,
    tags: ["cmat", "verbal", "idioms"],
    ne: "अङ्ग्रेजी मुहावरा **`to burn the midnight oil`** को सही अर्थ कुन हो ?",
    en: "What is the exact meaning of the English idiom **`to burn the midnight oil`**?",
    options: [
      { id: "a", ne: "राति अबेरसम्म बसेर कठिन अध्ययन वा काम गर्नु", en: "To work or study late into the night" },
      { id: "b", ne: "इन्धन वा पैसा अनावश्यक खर्च गर्नु", en: "To waste fuel or resources recklessly" },
      { id: "c", ne: "रिसमा आएर ठूलो विवाद निम्त्याउनु", en: "To escalate an argument angrily" },
      { id: "d", ne: "असम्भव कार्य गर्न खोज्नु", en: "To chase an impossible goal" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "यसको शाब्दिक अर्थ तेल जलाउनु भए पनि लाक्षणिक अर्थ परिश्रमपूर्वक राति ढिलासम्म पढ्नु/काम गर्नु हो।",
        en: "The idiom refers figuratively to studying or working diligently late at night, not wasting oil.",
      },
      c: {
        ne: "'आगोमा घिउ थप्नु' चाहिँ `add fuel to the fire` हो।",
        en: "Escalating an argument corresponds to `add fuel to the fire`.",
      },
    },
    explanation: {
      ne: "**`Burn the midnight oil`** भनेको बिजुली नहुँदा बत्ती बालेर रातभर पढ्ने पुरानो प्रचलनबाट आएको मुहावरा हो जसको अर्थ **राति अबेरसम्म मिहिनेत गर्नु** हो।",
      en: "**`To burn the midnight oil`** means to read, study, or work diligently late into the night.",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "CMAT Bank W34 Vrb 02: One-Word Substitution — Polyglot",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "verbal", "vocabulary"],
    ne: "`One who knows and speaks several languages fluently` — यस वाक्यांशका लागि एकल शब्द (One-word substitution) के हो ?",
    en: "Give one word for: `A person who knows and speaks many languages fluently`.",
    options: [
      { id: "a", ne: "`Philanthropist`", en: "`Philanthropist`" },
      { id: "b", ne: "`Polyglot`", en: "`Polyglot`" },
      { id: "c", ne: "`Stoic`", en: "`Stoic`" },
      { id: "d", ne: "`Iconoclast`", en: "`Iconoclast`" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`Philanthropist` भन्नाले परोपकारी व्यक्ति (मानवता प्रेमी) बुझिन्छ।",
        en: "A `philanthropist` donates wealth or time for human welfare.",
      },
      c: {
        ne: "`Stoic` सुख-दुःखमा विचलित नहुने व्यक्ति हो।",
        en: "A `stoic` endures pain/pleasure without showing outward emotion.",
      },
    },
    explanation: {
      ne: "ग्रीक शब्द *poly* (धेरै) र *glotta* (जिब्रो/भाषा) बाट बनेको **`Polyglot`** ले बहुभाषी व्यक्ति जनाउँछ।",
      en: "From Greek *poly* (many) + *glotta* (tongue), **`Polyglot`** designates someone fluent in many languages.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "CMAT Bank W34 Log 01: Positive Syllogism Deduction",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "csit", "syllogism"],
    ne: "कथन: **'केही कोडरहरू गेमर हुन्। सबै गेमरहरू चिन्तक हुन्।'** यसबाट निश्चित रूपमा निस्कने निष्कर्ष कुन हो ?",
    en: "Statements: **'Some coders are gamers. All gamers are thinkers.'** Which conclusion **definitely follows**?",
    options: [
      { id: "a", ne: "केही कोडरहरू चिन्तक हुन्", en: "Some coders are thinkers" },
      { id: "b", ne: "सबै कोडरहरू गेमर हुन्", en: "All coders are gamers" },
      { id: "c", ne: "सबै चिन्तकहरू कोडर हुन्", en: "All thinkers are coders" },
      { id: "d", ne: "कुनै पनि कोडर चिन्तक होइन", en: "No coder is a thinker" },
    ],
    correct: "a",
    whyWrong: {
      c: {
        ne: "'केही कोडर चिन्तक हुन्' बाट 'सबै चिन्तक कोडर हुन्' कहिल्यै प्रमाणित हुँदैन।",
        en: "`Some A are B` never implies `All B are A`.",
      },
      b: {
        ne: "कथनले 'केही कोडर' मात्र गेमर भनेको छ, 'सबै' होइन।",
        en: "The premise only quantifies `Some coders`, not all.",
      },
    },
    explanation: {
      ne: "गेमर समूह पूर्णतः चिन्तकभित्र पर्ने र केही कोडर गेमर समूहमा पर्ने हुँदा भेन-चित्रमा **'केही कोडरहरू चिन्तक हुन्'** अनिवार्य सत्य हुन्छ।",
      en: "Every coder in the gamer overlap also sits inside the thinker circle, guaranteeing **Some coders are thinkers**.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "CMAT Bank W34 Log 02: Binary Addition in CSIT Entrance",
    difficulty: 4,
    marks: 1,
    tags: ["csit", "cmat", "binary-arithmetic"],
    ne: "बाइनरी योगफल निकाल्नुहोस्: $(1011)_2 + (0111)_2 = ?$",
    en: "Compute the exact binary sum: $(1011)_2 + (0111)_2 = ?$",
    options: [
      { id: "a", ne: "$(10000)_2$", en: "$(10000)_2$" },
      { id: "b", ne: "$(10100)_2$", en: "$(10100)_2$" },
      { id: "c", ne: "$(11010)_2$", en: "$(11010)_2$" },
      { id: "d", ne: "$(10010)_2$", en: "$(10010)_2$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$10000_2 = 16$, जबकि $11 + 7 = 18$ हुन्छ।",
        en: "$10000_2 = 16$, whereas $11 + 7 = 18$.",
      },
      b: {
        ne: "$10100_2 = 20$ हुन्छ, जुन २ ले बढी हो।",
        en: "$10100_2 = 20$, two too high.",
      },
    },
    explanation: {
      ne: "$1011_2 = 11$ र $0111_2 = 7$। योगफल $11 + 7 = 18 = 16 + 2 = (10010)_2$।",
      en: "Converting to decimal checks quickly: $11 + 7 = 18 = 2^4 + 2^1 = (10010)_2$.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "CMAT Bank W34 Log 03: Minimum NOR Gates for OR Gate",
    difficulty: 5,
    marks: 1,
    tags: ["csit", "logic-gates", "boolean"],
    ne: "युनिभर्सल गेट प्रयोग गरी मानक २-इनपुट **`OR` गेट** निर्माण गर्न न्यूनतम कतिवटा २-इनपुट **`NOR` गेट** चाहिन्छन् ?",
    en: "What is the minimum number of 2-input **`NOR` gates** needed to implement a 2-input **`OR` gate**?",
    options: [
      { id: "a", ne: "$2$ वटा `NOR` गेट", en: "$2$ `NOR` gates" },
      { id: "b", ne: "$3$ वटा `NOR` गेट", en: "$3$ `NOR` gates" },
      { id: "c", ne: "$4$ वटा `NOR` गेट", en: "$4$ `NOR` gates" },
      { id: "d", ne: "$1$ वटा मात्र `NOR` गेट", en: "$1$ `NOR` gate" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`NOR` बाट `AND` बनाउन ३ वटा चाहिन्छ, `OR` बनाउन केवल २ वटा काफी हुन्छ।",
        en: "Implementing `AND` from `NOR` takes 3 gates; `OR` takes only 2.",
      },
      d: {
        ne: "१ वटा `NOR` ले $\\overline{A+B}$ (inverted OR) मात्र दिन्छ।",
        en: "A single `NOR` yields inverted $\\overline{A+B}$, requiring a 2nd `NOR` inverter.",
      },
    },
    explanation: {
      ne: "पहिलो `NOR` ले $\\overline{A+B}$ दिन्छ र दोस्रो `NOR` (दुवै इनपुट जोडी `NOT` बनाइएको) ले $\\overline{\\overline{A+B}} = A+B$ दिन्छ — जम्मा **२ वटा `NOR` गेट**।",
      en: "Gate 1 produces $\\overline{A+B}$, and Gate 2 with both inputs tied together inverts it to $\\overline{\\overline{A+B}} = A+B$ — **2 `NOR` gates** total.",
    },
  },
];

/**
 * Seeds Wave 34 Entrance & Loksewa High-Yield Hard MCQs (48 questions) under `nepal-entrance-loksewa`.
 */
export async function seedWave34EntranceHardBank(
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
    WAVE34_ENTRANCE_HARD_QUESTIONS,
    stats,
    existingTitles,
  );
}

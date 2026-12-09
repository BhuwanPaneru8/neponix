import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

const optText = (id: "a" | "b" | "c" | "d", ne: string, en: string) => ({ id, ne, en });

/**
 * Wave 39 IOE & CEE Entrance Set 2 Question Bank (48 bilingual MCQs).
 * Distribution: 24 IOE (6 Phy, 6 Che, 6 Math, 6 Eng) + 24 CEE (6 Zoo, 6 Bot, 4 Phy, 4 Che, 4 MAT)
 *               | 10 Easy, 20 Medium, 18 Hard | exact 12a/12b/12c/12d.
 */
export const WAVE39_IOE_CEE_SET2_QUESTIONS: BankQuestionSpec[] = [
  // ── IOE Physics (1–6: a,b,c,d,a,b) ─────────────────────────────────────────────────────
  {
    nodeCode: "ent-ioe-physics",
    title: "Wave 39 IOE/CEE Set 2 #1 — Moment of inertia of solid sphere vs hollow sphere",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "physics", "rotational-motion"],
    ne: "समान पिण्ड $M$ र समान अर्धव्यास $R$ भएको एउटा **ठोस गोला (Solid Sphere)** र एउटा **खोक्रो गोला (Hollow Sphere)** झुकाइएको सतहमा नचिप्ली गुडाउँदा कुन पहिले फेदमा पुग्छ र किन ?",
    en: "A uniform **solid sphere** and a thin **hollow sphere** of equal mass $M$ and radius $R$ roll down an incline without slipping from rest. Which reaches the bottom first?",
    options: [
      optText(
        "a",
        "ठोस गोला, किनकि यसको जडत्व आघूर्ण ($\\frac{2}{5}MR^2 < \\frac{2}{3}MR^2$) कम भई रेखीय गति बढी हुन्छ",
        "Solid sphere, because its smaller rotational inertia ($\\frac{2}{5}MR^2 < \\frac{2}{3}MR^2$) yields greater linear acceleration",
      ),
      optText(
        "b",
        "खोक्रो गोला, किनकि यसको जडत्व आघूर्ण बढी हुन्छ",
        "Hollow sphere, because its rotational inertia is larger",
      ),
      optText("c", "दुवै ठीक सँगै पुग्छन्", "Both arrive simultaneously regardless of shape"),
      optText("d", "पिण्ड बराबर भएकाले घूर्णन ऊर्जा शून्य हुन्छ", "Equal mass eliminates rotational kinetic energy"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "बढी जडत्व आघूर्णले स्थितिज ऊर्जाको धेरै हिस्सा घूर्णनमा खर्च गर्छ, जसले रेखीय गति घटाउँछ।",
        en: "Larger $I/(MR^2)$ traps more potential energy in rotation, slowing down translation.",
      },
      c: {
        ne: "आकार गुणक $\\beta = I/(MR^2)$ फरक हुँदा त्वरण $a = \\frac{g\\sin\\theta}{1+\\beta}$ फरक हुन्छ।",
        en: "Translation acceleration depends inversely on $1 + I/(MR^2)$.",
      },
      d: {
        ne: "शुद्ध गुडाईमा घूर्णन गतिज ऊर्जा सधैँ धनात्मक हुन्छ।",
        en: "Pure rolling splits mechanical energy into translation plus rotation.",
      },
    },
    explanation: {
      ne: "$a = \\frac{g\\sin\\theta}{1 + I/(MR^2)}$ मा ठोस गोलाका लागि $\\frac{I}{MR^2} = \\frac{2}{5} = 0.4$ र खोक्रो गोलाका लागि $\\frac{2}{3} \\approx 0.67$ हुँदा ठोस गोला छिटो गुड्दछ।",
      en: "Acceleration $a = \\frac{g\\sin\\theta}{1 + \\beta}$ is larger for smaller $\\beta = I/(MR^2)$ ($0.4$ solid vs $0.67$ hollow).",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "Wave 39 IOE/CEE Set 2 #2 — Carnot engine efficiency between reservoirs",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "physics", "thermodynamics"],
    ne: "एउटा आदर्श कार्नो इन्जिन **$327^\\circ\\text{C}$** र **$27^\\circ\\text{C}$** तापमान भण्डारबिच चल्दछ। यसको अधिकतम सम्भावित दक्षता (**Carnot Efficiency**) कति प्रतिशत हुन्छ ?",
    en: "An ideal Carnot heat engine operates between reservoirs at **$327^\\circ\\text{C}$** and **$27^\\circ\\text{C}$**. What is its maximum efficiency?",
    options: [
      optText("a", "$91.7\\%$", "$91.7\\%$"),
      optText("b", "$50\\%$", "$50\\%$"),
      optText("c", "$60\\%$", "$60\\%$"),
      optText("d", "$40\\%$", "$40\\%$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "सेल्सियस होइन केल्भिन तापमान ($T_1 = 600\\text{ K}, T_2 = 300\\text{ K}$) प्रयोग गर्नुपर्छ।",
        en: "Temperatures must be converted to Kelvin ($600\\text{ K}$ and $300\\text{ K}$), not left in $^\\circ\\text{C}$.",
      },
      c: { ne: "$1 - 300/600 = 0.50$, $0.60$ होइन।", en: "$1 - 300/600 = 0.5$, not $0.6$." },
      d: { ne: "सही अनुपात $300/600 = 1/2$ बाट ५०% आउँछ।", en: "Efficiency equals $1 - T_2/T_1 = 50\\%$." },
    },
    explanation: {
      ne: "$T_1 = 327 + 273 = 600\\text{ K}$, $T_2 = 27 + 273 = 300\\text{ K}$; $\\eta = 1 - \\frac{300}{600} = \\mathbf{50\\%}$।",
      en: "Converting to Kelvin gives $T_H = 600\\text{ K}, T_C = 300\\text{ K}$, so $\\eta = 1 - 300/600 = \\mathbf{50\\%}$.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "Wave 39 IOE/CEE Set 2 #3 — Parallel plate capacitor dielectric insertion",
    difficulty: 4,
    marks: 2,
    tags: ["ioe", "physics", "electrostatics"],
    ne: "ब्याट्रीबाट छुट्याइएको आवेशित समानान्तर प्लेट क्यापासिटोरका प्लेटहरूबिच डाइइलेक्ट्रिक स्थिराङ्क **$K = 4$** भएको स्ल्याब राख्दा संचित ऊर्जा ($U$) मा कस्तो परिवर्तन आउँछ ?",
    en: "A parallel-plate capacitor is charged, **disconnected from the battery**, and then filled with a dielectric slab of constant **$K = 4$**. How does stored electrostatic energy change?",
    options: [
      optText("a", "४ गुणा बढ्छ", "Increases by a factor of $4$"),
      optText("b", "अपरिवर्तित रहन्छ", "Remains unchanged"),
      optText("c", "एक–चौथाइ ($U/4$) मा झर्छ", "Drops to one-fourth ($U/4$)"),
      optText("d", "शून्य हुन्छ", "Becomes zero"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "ब्याट्री जोडिएकै अवस्थामा ($V$ स्थिर) मात्र ऊर्जा $K$ गुणा बढ्छ; यहाँ आवेश $Q$ स्थिर छ।",
        en: "Energy scales as $K$ only when the battery remains connected ($V$ fixed).",
      },
      b: {
        ne: "धारिता $C' = KC$ बढेपछि $U' = Q^2/(2KC)$ ले घट्छ।",
        en: "Increasing capacitance at constant charge lowers stored potential energy.",
      },
      d: {
        ne: "आवेश $Q$ सुरक्षित रहने हुँदा ऊर्जा शून्य हुँदैन।",
        en: "Conserved charge maintains positive field energy.",
      },
    },
    explanation: {
      ne: "ब्याट्री नजोडिएकोले आवेश $Q$ स्थिर रहन्छ र $C' = 4C$ हुँदा $U' = \\frac{Q^2}{2(4C)} = \\mathbf{U/4}$ हुन्छ।",
      en: "With $Q$ isolated and fixed, $U' = \\frac{Q^2}{2(KC)} = \\mathbf{U/4}$ ($1/4$ initial energy; the difference goes into mechanical pull work).",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "Wave 39 IOE/CEE Set 2 #4 — RLC series resonance impedance minimum",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "physics", "ac-circuits"],
    ne: "श्रृङ्खलामा जोडिएको **RLC AC परिपथ** अनुनाद आवृत्ति (Resonance Frequency, $X_L = X_C$) मा हुँदा परिपथको कुल इम्पिडेन्स ($Z$) र पावर फ्याक्टर ($\\cos\\phi$) क्रमशः कति हुन्छन् ?",
    en: "At series **RLC resonance** ($X_L = X_C$), what are the circuit impedance $Z$ and power factor $\\cos\\phi$?",
    options: [
      optText("a", "$Z = X_L$ र $\\cos\\phi = 0$", "$Z = X_L$ and $\\cos\\phi = 0$"),
      optText(
        "b",
        "$Z = \\sqrt{R^2 + X_L^2}$ र $\\cos\\phi = 0.5$",
        "$Z = \\sqrt{R^2 + X_L^2}$ and $\\cos\\phi = 0.5$",
      ),
      optText("c", "$Z = 0$ र $\\cos\\phi = \\infty$", "$Z = 0$ and $\\cos\\phi = \\infty$"),
      optText(
        "d",
        "$Z = R$ (न्यूनतम, शुद्ध प्रतिरोधात्मक) र $\\cos\\phi = 1$",
        "$Z = R$ (minimum, purely resistive) and $\\cos\\phi = 1$",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "अनुनादमा $X_L - X_C = 0$ भई शुद्ध प्रतिरोधमात्र बाँकी रहन्छ।",
        en: "Reactances cancel completely at resonance.",
      },
      b: {
        ne: "अशून्य फेज कोण गैर–अनुनादी आवृत्तिमा मात्र हुन्छ।",
        en: "Off-resonance phase shifts reduce $\\cos\\phi < 1$.",
      },
      c: { ne: "पावर फ्याक्टर $\\cos\\phi$ कहिल्यै १ भन्दा बढी हुँदैन।", en: "$\\cos\\phi$ cannot exceed $1$." },
    },
    explanation: {
      ne: "$Z = \\sqrt{R^2 + (X_L - X_C)^2}$ मा $X_L = X_C$ राख्दा $Z_{\\min} = \\mathbf{R}$, करेन्ट अधिकतम र $\\cos\\phi = R/Z = \\mathbf{1}$ हुन्छ।",
      en: "Cancelling inductive and capacitive reactance gives minimum impedance $Z = \\mathbf{R}$, in-phase current, and unity power factor ($\\mathbf{1}$).",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "Wave 39 IOE/CEE Set 2 #5 — de Broglie wavelength ratio proton vs alpha particle",
    difficulty: 4,
    marks: 2,
    tags: ["ioe", "physics", "modern-physics"],
    ne: "एउटा **प्रोटोन** (पिण्ड $m$, आवेश $e$) र एउटा **अल्फा कण** (पिण्ड $4m$, आवेश $2e$) लाई विश्राम अवस्थाबाट समान विभवान्तर $V$ द्वारा प्रवेगित गरिँदा तिनका **डी–ब्रोग्ली तरङ्गदैर्घ्यको अनुपात** $\\lambda_p : \\lambda_\\alpha$ कति हुन्छ ?",
    en: "A **proton** ($m, e$) and an **alpha particle** ($4m, 2e$) are accelerated from rest through the same potential $V$. What is the ratio of their de Broglie wavelengths $\\lambda_p : \\lambda_\\alpha$?",
    options: [
      optText("a", "$2\\sqrt{2} : 1$", "$2\\sqrt{2} : 1$"),
      optText("b", "$1 : 2\\sqrt{2}$", "$1 : 2\\sqrt{2}$"),
      optText("c", "$2 : 1$", "$2 : 1$"),
      optText("d", "$4 : 1$", "$4 : 1$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "हल्का प्रोटोनको संवेग कम र तरङ्गदैर्घ्य **बढी** हुन्छ।",
        en: "Lighter proton has smaller momentum and therefore longer wavelength.",
      },
      c: {
        ne: "पिण्ड अनुपात ४ र आवेश अनुपात २ को गुणनफलको वर्गमूल $\\sqrt{8} = 2\\sqrt{2}$ हुन्छ।",
        en: "Check $\\sqrt{m_\\alpha q_\\alpha / (m_p q_p)} = \\sqrt{4 \\times 2} = 2\\sqrt{2}$.",
      },
      d: { ne: "वर्गमूल नलिई ४ निकालिएको छ।", en: "You omitted the square root on $8$." },
    },
    explanation: {
      ne: "$\\lambda = \\frac{h}{\\sqrt{2mqV}} \\implies \\frac{\\lambda_p}{\\lambda_\\alpha} = \\sqrt{\\frac{m_\\alpha q_\\alpha}{m_p q_p}} = \\sqrt{4 \\times 2} = \\mathbf{2\\sqrt{2}:1}$।",
      en: "Since $\\lambda \\propto 1/\\sqrt{mq}$, $\\lambda_p / \\lambda_\\alpha = \\sqrt{4 \\times 2} = \\mathbf{2\\sqrt{2}:1}$.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "Wave 39 IOE/CEE Set 2 #6 — Brewster angle polarization reflected-refracted 90 deg",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "physics", "optics", "polarization"],
    ne: "$n = \\sqrt{3}$ अपवर्तनाङ्क भएको काँचको स्ल्याबमा प्रकाश खस्दा **परावर्तित किरण पूर्णतः समतल ध्रुवीकृत (Brewster's Angle)** हुन आपतन कोण कति डिग्री हुनुपर्छ ?",
    en: "At what angle of incidence (**Brewster's Angle**) is reflected light completely plane-polarized from glass of refractive index $n = \\sqrt{3}$?",
    options: [
      optText("a", "$30^\\circ$", "$30^\\circ$"),
      optText("b", "$60^\\circ$", "$60^\\circ$"),
      optText("c", "$45^\\circ$", "$45^\\circ$"),
      optText("d", "$90^\\circ$", "$90^\\circ$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\tan 30^\\circ = 1/\\sqrt{3}$ हुन्छ; यहाँ $\\tan\\theta_B = \\sqrt{3}$ छ।",
        en: "$\\tan 30^\\circ = 1/\\sqrt{3}$, whereas $\\tan\\theta_B = \\sqrt{3}$.",
      },
      c: { ne: "$\\tan 45^\\circ = 1$ हुन्छ।", en: "$45^\\circ$ corresponds to $n = 1$." },
      d: { ne: "$90^\\circ$ त ग्रेजिङ आपतन हो।", en: "$90^\\circ$ is grazing incidence." },
    },
    explanation: {
      ne: "ब्रुस्टरको नियम $\\tan\\theta_B = n = \\sqrt{3} \\implies \\theta_B = \\mathbf{60^\\circ}$ (जहाँ परावर्तित र अपवर्तित किरणबिच $90^\\circ$ कोण हुन्छ)।",
      en: "By **Brewster's Law**, $\\tan\\theta_B = n = \\sqrt{3} \\implies \\theta_B = \\mathbf{60^\\circ}$.",
    },
  },

  // ── IOE Chemistry (7–12: c,d,a,b,c,d) ──────────────────────────────────────────────────
  {
    nodeCode: "ent-ioe-chemistry",
    title: "Wave 39 IOE/CEE Set 2 #7 — Van 't Hoff factor for K4[Fe(CN)6] complete dissociation",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "chemistry", "solutions", "coordination"],
    ne: "$\\text{K}_4[\\text{Fe(CN)}_6]$ को तनु जलीय घोलमा **पूर्ण आयनीकरण (100% Dissociation)** हुँदा भ्यान 'ट होफ गुणक (**Van 't Hoff Factor, $i$**) कति हुन्छ ?",
    en: "Assuming $100\\%$ dissociation in dilute aqueous solution, what is the **Van 't Hoff factor ($i$)** of potassium ferrocyanide, $\\text{K}_4[\\text{Fe(CN)}_6]$?",
    options: [
      optText("a", "$2$", "$2$"),
      optText("b", "$11$", "$11$"),
      optText(
        "c",
        "$5$ ($4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-}$)",
        "$5$ ($4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-}$)",
      ),
      optText("d", "$7$", "$7$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "यो सरल AB लवण होइन; ४ पोटासियम आयन र १ कम्प्लेक्स आयन बन्छन्।",
        en: "Dissociation releases 4 $\\text{K}^+$ ions plus 1 complex ion.",
      },
      b: {
        ne: "समन्वय कोष्ठ $[\\text{Fe(CN)}_6]^{4-}$ भित्रका लिगान्ड $\\text{CN}^-$ पानीमा टुक्रिँदैनन्।",
        en: "Coordinated cyanide ligands inside brackets do not ionize in solution.",
      },
      d: { ne: "यहाँ जम्मा $4 + 1 = 5$ आयनमात्र निस्कन्छन्।", en: "Total ions formed $= 4 + 1 = 5$." },
    },
    explanation: {
      ne: "$\\text{K}_4[\\text{Fe(CN)}_6] \\to 4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-}$ बाट कुल **५ आयन** निस्कने भएकाले $i = \\mathbf{5}$ हुन्छ।",
      en: "The complex anion remains intact, producing $4 + 1 = \\mathbf{5}$ dissolved ions per formula unit ($i = 5$).",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "Wave 39 IOE/CEE Set 2 #8 — Cannizzaro disproportionation of aldehydes without alpha-H",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "chemistry", "organic", "aldehydes"],
    ne: "सान्द्र $\\text{NaOH}$ सँग तताउँदा कुन एल्डिहाइडले **क्यानिजारो प्रतिक्रिया (Cannizzaro Disproportionation Reaction)** दिन्छ ?",
    en: "Which carbonyl compound undergoes **Cannizzaro reaction** when heated with concentrated $\\text{NaOH}$?",
    options: [
      optText("a", "एसिटाल्डिहाइड ($\\text{CH}_3\\text{CHO}$)", "Acetaldehyde ($\\text{CH}_3\\text{CHO}$)"),
      optText(
        "b",
        "प्रोपानल ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)",
        "Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)",
      ),
      optText("c", "एसिटोन ($\\text{CH}_3\\text{COCH}_3$)", "Acetone ($\\text{CH}_3\\text{COCH}_3$)"),
      optText(
        "d",
        "बेन्जाल्डिहाइड / फर्माल्डिहाइड ($\\text{C}_6\\text{H}_5\\text{CHO}$ / $\\text{HCHO}$ — $\\alpha$-H विहीन)",
        "Benzaldehyde or Formaldehyde (lacking $\\alpha$-hydrogen)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$\\text{CH}_3\\text{CHO}$ मा ३ वटा $\\alpha$-हाइड्रोजन हुने भएकाले यसले Aldol Condensation दिन्छ।",
        en: "Acetaldehyde has $\\alpha$-hydrogens and undergoes Aldol condensation instead.",
      },
      b: {
        ne: "प्रोपानलमा $\\alpha$-CH₂ समूह भएकाले Aldol प्रतिक्रिया हुन्छ।",
        en: "Propanal contains two $\\alpha$-hydrogens.",
      },
      c: {
        ne: "एसिटोन किटोन हो र ६ $\\alpha$-H सहित Aldol दिन्छ।",
        en: "Acetone is a ketone with six $\\alpha$-hydrogens.",
      },
    },
    explanation: {
      ne: "$\\alpha$-हाइड्रोजन नभएका एल्डिहाइड ($\\text{HCHO}, \\text{C}_6\\text{H}_5\\text{CHO}$) ले मात्र **Cannizzaro** मा एउटै अणुबाट अल्कोहल र कार्बोक्सिलिक लवण बनाउँछन्।",
      en: "Only aldehydes **without $\\alpha$-hydrogens** ($\\text{HCHO}$, $\\text{PhCHO}$) undergo Cannizzaro self-redox.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "Wave 39 IOE/CEE Set 2 #9 — First-order half-life independence from concentration",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "chemistry", "kinetics"],
    ne: "कुनै **प्रथम–कोटि प्रतिक्रिया (First-Order Reaction)** को अर्धायु $t_{1/2} = 20\\text{ min}$ छ। प्रारम्भिक सान्द्रता दोब्बर पारेर $2[A]_0$ बनाइयो भने नयाँ अर्धायु कति मिनेट हुन्छ ?",
    en: "A **first-order reaction** has a half-life $t_{1/2} = 20\\text{ min}$. If the initial reactant concentration is doubled to $2[A]_0$, what is the new half-life?",
    options: [
      optText(
        "a",
        "$20\\text{ min}$ नै रहन्छ (प्रारम्भिक सान्द्रतामा स्वतन्त्र)",
        "Remains $20\\text{ min}$ (independent of initial concentration)",
      ),
      optText("b", "$40\\text{ min}$ हुन्छ", "Doubles to $40\\text{ min}$"),
      optText("c", "$10\\text{ min}$ मा झर्छ", "Halves to $10\\text{ min}$"),
      optText("d", "$80\\text{ min}$ हुन्छ", "$80\\text{ min}$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "शून्य–कोटि ($t_{1/2} = [A]_0/(2k)$) मा मात्र अर्धायु सान्द्रतासँग समानुपातिक हुन्छ।",
        en: "Half-life doubles with $[A]_0$ only for zero-order reactions.",
      },
      c: {
        ne: "दोस्रो–कोटि ($t_{1/2} = 1/(k[A]_0)$) मा मात्र दोब्बर सान्द्रतामा अर्धायु आधी हुन्छ।",
        en: "Halving occurs in second-order kinetics ($t_{1/2} \\propto 1/[A]_0$).",
      },
      d: { ne: "प्रथम–कोटि अर्धायु $0.693/k$ स्थिर रहन्छ।", en: "First-order $t_{1/2}$ never scales by $4$." },
    },
    explanation: {
      ne: "$t_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}$ मा $[A]_0$ नहुनाले **प्रथम कोटिको अर्धायु सधैँ स्थिर ($20\\text{ min}$)** रहन्छ।",
      en: "For first-order decay, $t_{1/2} = \\frac{0.693}{k}$ contains no $[A]_0$ term, staying invariant at **$20\\text{ min}$**.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "Wave 39 IOE/CEE Set 2 #10 — Ionic radius isoelectronic series F- vs Na+ vs Mg2+",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "chemistry", "periodicity"],
    ne: "दिएका समइलेक्ट्रोनिक ($10e^-$) आयनहरूलाई **त्रिज्या बढ्दो क्रममा (Smallest to Largest)** मिलाउँदा सही क्रम कुन हो ?",
    en: "Arrange the isoelectronic species ($10e^-$ each) in **increasing order of ionic radius** (smallest to largest): $\\text{F}^-, \\text{Na}^+, \\text{O}^{2-}, \\text{Mg}^{2+}$.",
    options: [
      optText(
        "a",
        "$\\text{O}^{2-} < \\text{F}^- < \\text{Na}^+ < \\text{Mg}^{2+}$",
        "$\\text{O}^{2-} < \\text{F}^- < \\text{Na}^+ < \\text{Mg}^{2+}$",
      ),
      optText(
        "b",
        "$\\text{Mg}^{2+} < \\text{Na}^+ < \\text{F}^- < \\text{O}^{2-}$",
        "$\\text{Mg}^{2+} < \\text{Na}^+ < \\text{F}^- < \\text{O}^{2-}$",
      ),
      optText(
        "c",
        "$\\text{Na}^+ < \\text{Mg}^{2+} < \\text{O}^{2-} < \\text{F}^-$",
        "$\\text{Na}^+ < \\text{Mg}^{2+} < \\text{O}^{2-} < \\text{F}^-$",
      ),
      optText("d", "सबैको त्रिज्या बराबर हुन्छ", "All have identical radii"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "यो घट्दो क्रम (बढ्दो होइन) हो; उच्च धनात्मक न्युक्लियर आवेशले इलेक्ट्रॉन भित्र तान्छ।",
        en: "This is reversed (decreasing); higher $Z$ contracts the same 10-electron cloud.",
      },
      c: {
        ne: "$\\text{Mg}^{2+}$ ($Z=12$) $\\text{Na}^+$ ($Z=11$) भन्दा सानो र $\\text{O}^{2-}$ ($Z=8$) सबैभन्दा ठुलो हुन्छ।",
        en: "$Z=12$ contracts more strongly than $Z=11$.",
      },
      d: {
        ne: "समान इलेक्ट्रॉन भए पनि प्रोटोन संख्या फरक हुँदा $Z_{\\text{eff}}$ भिन्न हुन्छ।",
        en: "Different nuclear charges alter size.",
      },
    },
    explanation: {
      ne: "समइलेक्ट्रोनिक समूहमा परमाणु सङ्ख्या $Z$ जति बढी हुन्छ त्रिज्या त्यति **सानो** हुन्छ: **$\\text{Mg}^{2+} (12) < \\text{Na}^+ (11) < \\text{F}^- (9) < \\text{O}^{2-} (8)$**।",
      en: "Among $10e^-$ isoelectronic ions, radius shrinks as nuclear charge $Z$ rises: **$\\text{Mg}^{2+} < \\text{Na}^+ < \\text{F}^- < \\text{O}^{2-}$**.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "Wave 39 IOE/CEE Set 2 #11 — Faraday first law copper mass from 9650 C",
    difficulty: 4,
    marks: 2,
    tags: ["ioe", "chemistry", "electrochemistry"],
    ne: "$\\text{CuSO}_4$ घोलमा **$9650\\text{ C}$** विद्युत चार्ज प्रवाहित गर्दा क्याथोडमा जम्मा हुने तामा (**$\\text{Cu}$, $M = 63.5\\text{ g/mol}$**) को पिण्ड कति ग्राम हुन्छ ? ($1\\text{ F} = 96500\\text{ C/mol}$)",
    en: "When **$9650\\text{ C}$** passes through aqueous $\\text{CuSO}_4$, what mass of copper ($M = 63.5\\text{ g/mol}$) deposits at the cathode? ($1\\text{ F} = 96500\\text{ C/mol}$)",
    options: [
      optText("a", "$6.35\\text{ g}$", "$6.35\\text{ g}$"),
      optText("b", "$63.5\\text{ g}$", "$63.5\\text{ g}$"),
      optText("c", "$3.175\\text{ g}$", "$3.175\\text{ g}$"),
      optText("d", "$1.588\\text{ g}$", "$1.588\\text{ g}$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$ मा $n = 2$ (समतुल्य भार $= 63.5/2 = 31.75$) लिन बिर्सनुभएको छ।",
        en: "Remember $n = 2$ electrons per $\\text{Cu}^{2+}$ ion (Equivalent weight $= 31.75\\text{ g}$).",
      },
      b: {
        ne: "९६५० कूलम्ब केवल $0.1\\text{ Faraday}$ मात्र हो।",
        en: "$9650\\text{ C} = 0.1\\text{ F}$, not $2\\text{ F}$.",
      },
      d: { ne: "भाग २ मात्र हुन्छ, ४ होइन।", en: "Check $0.1 \\times 63.5 / 2 = 3.175\\text{ g}$." },
    },
    explanation: {
      ne: "$w = \\frac{M \\cdot Q}{n \\cdot F} = \\frac{63.5 \\times 9650}{2 \\times 96500} = \\frac{31.75}{10} = \\mathbf{3.175\\text{ g}}$।",
      en: "Faraday's law gives $w = \\frac{63.5}{2} \\times \\frac{9650}{96500} = \\mathbf{3.175\\text{ g}}$.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "Wave 39 IOE/CEE Set 2 #12 — IUPAC name & Hybridization in K3[Fe(CN)6]",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "chemistry", "coordination"],
    ne: "प्रबल लिगान्ड $\\text{CN}^-$ भएको **$[\\text{Fe(CN)}_6]^{3-}$** आयनमा $\\text{Fe}^{3+}$ ($d^5$) को **हाइब्रिडाइजेसन** र अयुग्मित इलेक्ट्रॉन सङ्ख्या क्रमशः कति हुन्छन् ?",
    en: "In the hexacyanoferrate(III) complex **$[\\text{Fe(CN)}_6]^{3-}$** containing strong-field $\\text{CN}^-$ ligands ($d^5$), what are the central metal's **hybridization and unpaired electrons**?",
    options: [
      optText("a", "$sp^3d^2$ र $5$ अयुग्मित इलेक्ट्रॉन", "$sp^3d^2$ and $5$ unpaired electrons"),
      optText("b", "$sp^3$ र $4$ अयुग्मित इलेक्ट्रॉन", "$sp^3$ and $4$ unpaired electrons"),
      optText("c", "$dsp^2$ र $0$ अयुग्मित इलेक्ट्रॉन", "$dsp^2$ and $0$ unpaired electrons"),
      optText(
        "d",
        "$d^2sp^3$ (Low-spin भित्री कक्ष) र $1$ अयुग्मित इलेक्ट्रॉन",
        "$d^2sp^3$ (low-spin inner orbital) and $1$ unpaired electron",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "प्रबल लिगान्ड $\\text{CN}^-$ ले $3d$ इलेक्ट्रॉन जोडी बनाएर **Low-spin** कम्प्लेक्स बनाउँछ ($sp^3d^2$ कमजोर लिगान्ड $\\text{F}^-$ मा मात्र हुन्छ)।",
        en: "Strong-field $\\text{CN}^-$ pairs up $3d$ electrons into inner-orbital $d^2sp^3$ rather than high-spin $sp^3d^2$.",
      },
      b: {
        ne: "समन्वय संख्या ६ भएकाले अक्टाहेड्रल $d^2sp^3$ हुन्छ, टेट्राहेड्रल $sp^3$ होइन।",
        en: "Coordination number 6 is octahedral, not $sp^3$.",
      },
      c: {
        ne: "$\\text{Fe}^{3+}$ ($3d^5$) मा ५ विषम संख्या भएकाले जोडी गर्दा पनि **१ अयुग्मित इलेक्ट्रॉन** बाँकी नै रहन्छ ($[\\uparrow\\downarrow][\\uparrow\\downarrow][\\uparrow]$)।",
        en: "Five $3d$ electrons cannot pair to zero; one unpaired electron remains.",
      },
    },
    explanation: {
      ne: "$\\text{CN}^-$ ले $t_{2g}$ मा इलेक्ट्रॉन जोडी बनाउँदा दुई $d$-कक्ष खाली भई **$d^2sp^3$** र $t_{2g}^5$ मा **$1$ अयुग्मित इलेक्ट्रॉन** रहन्छ।",
      en: "Pairing five $3d$ electrons into three $t_{2g}$ orbitals vacates two $3d$ orbitals for **$d^2sp^3$**, leaving **$1$ unpaired electron**.",
    },
  },

  // ── IOE Mathematics (13–18: a,b,c,d,a,b) ────────────────────────────────────────────────
  {
    nodeCode: "ent-ioe-maths",
    title: "Wave 39 IOE/CEE Set 2 #13 — Limit (tan x - sin x)/x^3 evaluation",
    difficulty: 4,
    marks: 2,
    tags: ["ioe", "maths", "calculus", "limits"],
    ne: "सीमाको मान निकाल्नुहोस्: $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$",
    en: "Evaluate the limit: $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$",
    options: [
      optText("a", "$\\frac{1}{2}$", "$\\frac{1}{2}$"),
      optText("b", "$1$", "$1$"),
      optText("c", "$0$", "$0$"),
      optText("d", "$\\frac{1}{6}$", "$\\frac{1}{6}$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$1 - \\cos x \\approx x^2/2$ हुने भएकाले हरमा $2$ आउँछ।",
        en: "Remember $1 - \\cos x \\sim \\frac{x^2}{2}$, introducing a factor of $\\frac{1}{2}$.",
      },
      c: {
        ne: "$0/0$ अनिर्धारित रूपलाई सरल बनाएपछि अशून्य मान $1/2$ निस्कन्छ।",
        en: "Factoring $\\sin x$ cancels the $x^3$ denominator to a non-zero limit.",
      },
      d: {
        ne: "$1/6$ $\\frac{x - \\sin x}{x^3}$ को सीमा हो।",
        en: "$\\frac{1}{6}$ is the limit of $(x - \\sin x)/x^3$.",
      },
    },
    explanation: {
      ne: "$\\frac{\\sin x (1 - \\cos x)}{x^3 \\cos x} = \\left(\\frac{\\sin x}{x}\\right)\\left(\\frac{1 - \\cos x}{x^2}\\right)\\frac{1}{\\cos x} \\to 1 \\cdot \\frac{1}{2} \\cdot 1 = \\mathbf{\\frac{1}{2}}$।",
      en: "Rewriting as $\\frac{\\sin x}{x} \\cdot \\frac{1 - \\cos x}{x^2} \\cdot \\frac{1}{\\cos x}$ yields $1 \\cdot \\frac{1}{2} \\cdot 1 = \\mathbf{\\frac{1}{2}}$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "Wave 39 IOE/CEE Set 2 #14 — Eigenvalues product & sum of 2x2 matrix",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "maths", "matrices", "linear-algebra"],
    ne: "यदि म्याट्रिक्स $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$ छ भने यसका आइगेन–मानहरू (Eigenvalues) को **योग र गुणनफल** क्रमशः कति हुन्छन् ?",
    en: "For the matrix $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix}$, find the **sum and product** of its eigenvalues respectively:",
    options: [
      optText("a", "$5$ र $14$", "$5$ and $14$"),
      optText("b", "$9$ र $14$", "$9$ and $14$"),
      optText("c", "$9$ र $26$", "$9$ and $26$"),
      optText("d", "$14$ र $9$", "$14$ and $9$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "ट्रेस ($\\text{Trace} = 5 + 4 = 9$) आइगेन–मानको योग हुन्छ।",
        en: "Sum of eigenvalues equals Trace $= 5 + 4 = 9$.",
      },
      c: {
        ne: "डिटरमिनेन्ट $5(4) - 2(3) = 20 - 6 = 14$ हुन्छ, $+6$ होइन।",
        en: "Determinant is $20 - 6 = 14$, not $20 + 6$.",
      },
      d: {
        ne: "क्रम उल्टो (पहिले योग ९ अनि गुणनफल १४) दिइएको छ।",
        en: "Order swapped: sum is $9$ and product is $14$.",
      },
    },
    explanation: {
      ne: "कुनै पनि वर्ग म्याट्रिक्सका **Eigenvalues को योग = Trace** ($5+4=9$) र **गुणनफल = Determinant** ($20-6=14$) हुन्छन्।",
      en: "$\\sum \\lambda_i = \\text{tr}(A) = 5 + 4 = \\mathbf{9}$ and $\\prod \\lambda_i = \\det(A) = 20 - 6 = \\mathbf{14}$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "Wave 39 IOE/CEE Set 2 #15 — Definite integral King property sin^n/(sin^n+cos^n)",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "maths", "integration"],
    ne: "निश्चित समाकलनको मान निकाल्नुहोस्: $\\int_0^{\\pi/2} \\frac{\\sin^{5} x}{\\sin^{5} x + \\cos^{5} x}\\,dx$",
    en: "Evaluate the definite integral: $\\int_0^{\\pi/2} \\frac{\\sin^{5} x}{\\sin^{5} x + \\cos^{5} x}\\,dx$",
    options: [
      optText("a", "$\\pi$", "$\\pi$"),
      optText("b", "$\\frac{\\pi}{2}$", "$\\frac{\\pi}{2}$"),
      optText("c", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{4}$"),
      optText("d", "$\\frac{1}{5}$", "$\\frac{1}{5}$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "कुनै सर्टकट सूत्र $\\int_0^{\\pi/2} \\frac{f(\\sin x)}{f(\\sin x)+f(\\cos x)} dx = \\pi/4$ ले दिन्छ।",
        en: "Too large; $2I = \\pi/2 \\implies I = \\pi/4$.",
      },
      b: {
        ne: "$\\pi/2$ त $I + I = 2I$ को मान हो, २ ले भाग गर्न बाँकी छ।",
        en: "$\\pi/2$ is $2I$; divide by $2$ to get $\\pi/4$.",
      },
      d: { ne: "घाताङ्क ५ ले उत्तरमा असर गर्दैन।", en: "Result is independent of the positive exponent $n=5$." },
    },
    explanation: {
      ne: "King's Property ($x \\mapsto \\frac{\\pi}{2} - x$) प्रयोग गरी दुवै जोड्दा $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\mathbf{\\frac{\\pi}{4}}$।",
      en: "Substituting $x \\to \\frac{\\pi}{2}-x$ and adding yields $2I = \\frac{\\pi}{2}$, hence $I = \\mathbf{\\frac{\\pi}{4}}$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "Wave 39 IOE/CEE Set 2 #16 — Eccentricity of ellipse 9x^2 + 25y^2 = 225",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "maths", "conics"],
    ne: "दीर्घवृत्त (**Ellipse**) **$9x^2 + 25y^2 = 225$** को उत्केन्द्रता (**Eccentricity, $e$**) कति हुन्छ ?",
    en: "What is the **eccentricity ($e$)** of the ellipse **$9x^2 + 25y^2 = 225$**?",
    options: [
      optText("a", "$\\frac{3}{5}$", "$\\frac{3}{5}$"),
      optText("b", "$\\frac{16}{25}$", "$\\frac{16}{25}$"),
      optText("c", "$\\frac{5}{4}$", "$\\frac{5}{4}$"),
      optText("d", "$\\frac{4}{5}$", "$\\frac{4}{5}$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$b/a = 3/5$; सूत्र $e = \\sqrt{1 - b^2/a^2}$ प्रयोग गर्नुहोस्।",
        en: "$3/5$ is $b/a$, not $\\sqrt{1 - (b/a)^2}$.",
      },
      b: { ne: "वर्गमूल नलिई $e^2 = 16/25$ मात्र निकालिएको छ।", en: "Remember to take $\\sqrt{16/25} = 4/5$." },
      c: {
        ne: "दीर्घवृत्तको उत्केन्द्रता सधैँ $1$ भन्दा सानो ($e < 1$) हुन्छ।",
        en: "Eccentricity of an ellipse is always strictly less than $1$.",
      },
    },
    explanation: {
      ne: "$\\frac{x^2}{25} + \\frac{y^2}{9} = 1 \\implies a^2 = 25, b^2 = 9 \\implies e = \\sqrt{1 - \\frac{9}{25}} = \\sqrt{\\frac{16}{25}} = \\mathbf{\\frac{4}{5}}$।",
      en: "Standard form $\\frac{x^2}{25}+\\frac{y^2}{9}=1$ gives $e = \\sqrt{1 - 9/25} = \\mathbf{4/5}$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "Wave 39 IOE/CEE Set 2 #17 — Vector cross product perpendicular unit vector",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "maths", "vectors"],
    ne: "यदि $\\vec{a} = \\hat{i} + \\hat{j}$ र $\\vec{b} = \\hat{j} + \\hat{k}$ छ भने दुवै भेक्टरप्रति लम्ब एकाइ भेक्टर (**Unit vector perpendicular to both**) को परिमाण सहित एक रूप कुन हो ?",
    en: "Find a **unit vector perpendicular to both** $\\vec{a} = \\hat{i} + \\hat{j}$ and $\\vec{b} = \\hat{j} + \\hat{k}$:",
    options: [
      optText(
        "a",
        "$\\frac{1}{\\sqrt{3}}(\\hat{i} - \\hat{j} + \\hat{k})$",
        "$\\frac{1}{\\sqrt{3}}(\\hat{i} - \\hat{j} + \\hat{k})$",
      ),
      optText(
        "b",
        "$\\frac{1}{\\sqrt{3}}(\\hat{i} + \\hat{j} + \\hat{k})$",
        "$\\frac{1}{\\sqrt{3}}(\\hat{i} + \\hat{j} + \\hat{k})$",
      ),
      optText("c", "$\\hat{i} - \\hat{j} + \\hat{k}$", "$\\hat{i} - \\hat{j} + \\hat{k}$"),
      optText(
        "d",
        "$\\frac{1}{\\sqrt{2}}(\\hat{i} - \\hat{k})$",
        "$\\frac{1}{\\sqrt{2}}(\\hat{i} - \\hat{k})$",
      ),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$\\vec{a}\\cdot(\\hat{i}+\\hat{j}+\\hat{k}) = 2 \\neq 0$, लम्ब नै छैन।",
        en: "Dot product with $\\vec{a}$ is $2 \\neq 0$, so it is not perpendicular.",
      },
      c: {
        ne: "यो एकाइ भेक्टर होइन (परिमाण $\\sqrt{3}$ छ)।",
        en: "Not normalized (magnitude equals $\\sqrt{3}$, not $1$).",
      },
      d: { ne: "$\\vec{a}$ सँग डट प्रोडक्ट $1 \\neq 0$ हुन्छ।", en: "Not orthogonal to $\\vec{a}$." },
    },
    explanation: {
      ne: "$\\vec{a} \\times \\vec{b} = \\begin{vmatrix}\\hat{i}&\\hat{j}&\\hat{k}\\\\1&1&0\\\\0&1&1\\end{vmatrix} = \\hat{i} - \\hat{j} + \\hat{k}$; एकाइ रूप $\\mathbf{\\frac{1}{\\sqrt{3}}(\\hat{i} - \\hat{j} + \\hat{k})}$।",
      en: "$\\vec{a} \\times \\vec{b} = \\hat{i} - \\hat{j} + \\hat{k}$ of magnitude $\\sqrt{3}$, giving unit vector **$\\frac{\\hat{i} - \\hat{j} + \\hat{k}}{\\sqrt{3}}$**.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "Wave 39 IOE/CEE Set 2 #18 — Binomial expansion middle term coefficient",
    difficulty: 4,
    marks: 2,
    tags: ["ioe", "maths", "algebra", "binomial"],
    ne: "$\\left(x - \\frac{2}{x}\\right)^6$ को द्विपद प्रसार (Binomial Expansion) मा **$x$ बाट स्वतन्त्र पद (Constant / Middle Term)** को मान कति हुन्छ ?",
    en: "Find the **term independent of $x$** in the binomial expansion of $\\left(x - \\frac{2}{x}\\right)^6$.",
    options: [
      optText("a", "$+160$", "$+160$"),
      optText("b", "$-160$", "$-160$"),
      optText("c", "$+20$", "$+20$"),
      optText("d", "$-20$", "$-20$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$r = 3$ विषम हुँदा $(-2)^3 = -8$ बाट चिह्न **ऋणात्मक** आउँछ।",
        en: "Because $r=3$ is odd, $(-2)^3 = -8$ makes the constant term negative.",
      },
      c: {
        ne: "$\\binom{6}{3} = 20$ मात्र लिई $(-2)^3$ गुणा गर्न छुटेको छ।",
        en: "Forgot to multiply $\\binom{6}{3}$ by $(-2)^3$.",
      },
      d: { ne: "$(-2)^3 = -8$ समावेश गर्नुपर्छ।", en: "Missing the $8$ factor from $(-2)^3$." },
    },
    explanation: {
      ne: "$T_{r+1} = \\binom{6}{r} x^{6-2r} (-2)^r$; $6 - 2r = 0 \\implies r = 3$; मान $= \\binom{6}{3}(-2)^3 = 20(-8) = \\mathbf{-160}$।",
      en: "Setting $6 - 2r = 0$ gives $r = 3$, yielding $\\binom{6}{3}(-2)^3 = 20 \\times (-8) = \\mathbf{-160}$.",
    },
  },

  // ── IOE English (19–24: c,d,a,b,c,d) ───────────────────────────────────────────────────
  {
    nodeCode: "ent-ioe-english",
    title: "Wave 39 IOE/CEE Set 2 #19 — Primary syllable stress on '-tion / -ity' words",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "english", "phonetics", "stress"],
    ne: "अङ्ग्रेजी शब्द **'electricity'** र **'examination'** मा प्राथमिक बलाघात (**Primary Stress**) क्रमशः कुन अक्षरांश (Syllable) मा पर्दछ ?",
    en: "On which syllable does the **primary word stress** fall in **'e-lec-TRI-ci-ty'** and **'ex-am-i-NA-tion'** respectively?",
    options: [
      optText("a", "दुवैमा पहिलो अक्षरांश (1st syllable)", "First syllable in both"),
      optText("b", "दुवैमा अन्तिम अक्षरांश (Last syllable)", "Final syllable in both"),
      optText(
        "c",
        "क्रमशः '-ity' र '-tion' भन्दा ठीक अघिको अक्षरांश (-TRI- र -NA-)",
        "Penultimate/antepenultimate right BEFORE `-ity` and `-tion` (`-TRI-` and `-NA-`)",
      ),
      optText("d", "अङ्ग्रेजी बहु–अक्षरे शब्दमा बलाघात हुँदैन", "Polysyllabic words carry no stress"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`-ity` र `-tion` प्रत्यय आउँदा stress पछाडितिर सरेर ठीक अघिल्लो अक्षरांशमा पर्छ।",
        en: "Suffixes `-ity` and `-tion` pull stress just before the suffix.",
      },
      b: { ne: "यी प्रत्यय स्वयं unstressed रहन्छन्।", en: "`-ity` and `-tion` themselves remain unstressed." },
      d: {
        ne: "बलाघात (Word stress) IOE अङ्ग्रेजीको नियमित परीक्षा खण्ड हो।",
        en: "Primary word stress is vital in English phonology.",
      },
    },
    explanation: {
      ne: "**Suffix Rule:** `-ity`, `-tion`, `-sion`, `-ic` प्रत्ययको **ठीक अघिल्लो syllable** मा primary stress पर्छ (`/ɪˌlekˈtrɪsəti/`, `/ɪɡˌzæmɪˈneɪʃn/`)।",
      en: "Words ending in `-ity` and `-tion` place primary stress **immediately before the suffix** (`elec-TRI-city`, `exami-NA-tion`).",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "Wave 39 IOE/CEE Set 2 #20 — Idiom 'burn the midnight oil' contextual meaning",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "english", "vocabulary", "idioms"],
    ne: 'IOE वाक्यमा *"To clear Pulchowk entrance with a top rank, Ramesh has been burning the midnight oil"* मा **burning the midnight oil** को अर्थ के हो ?',
    en: 'In the sentence *"Ramesh has been burning the midnight oil before the IOE exam,"* what does the idiom **burn the midnight oil** mean?',
    options: [
      optText("a", "दिउँसै कोठामा बत्ती बालेर सुत्नु", "Wasting electricity while sleeping"),
      optText("b", "सबै नोटबुक जलाउनु", "Destroying study notes"),
      optText("c", "अनावश्यक गफगाफमा समय फाल्नु", "Gossiping all evening"),
      optText(
        "d",
        "राति अबेरसम्म कडा मिहिनेत गरी अध्ययन वा कार्य गर्नु",
        "Studying or working diligently late into the night",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "शाब्दिक अर्थ होइन परिश्रम जनाउने इडियम हो।",
        en: "Idioms carry figurative rather than literal electrical meanings.",
      },
      b: { ne: "पढाइ छोड्ने होइन समर्पित अभ्यास जनाउँछ।", en: "Opposite sense." },
      c: { ne: "यो एकाग्र मिहिनेतको प्रतीक हो।", en: "Denotes disciplined work." },
    },
    explanation: {
      ne: "**Burn the midnight oil** पुरानो मट्टीतेल बत्तीको समयदेखि 'राति अबेरसम्म लगनशील भई पढ्नु/काम गर्नु' अर्थमा प्रचलित छ।",
      en: "**Burn the midnight oil** figuratively means working or studying hard late through the night.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "Wave 39 IOE/CEE Set 2 #21 — Preposition collocation 'complies with' & 'proficient in'",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "english", "prepositions"],
    ne: 'सही Preposition जोडी छान्नुहोस्: "This bridge design strictly complies ________ Nepal Building Code, and the architect is proficient ________ structural CAD."',
    en: 'Select the accurate preposition pair: "This bridge design strictly complies ________ the code, and the engineer is proficient ________ structural CAD."',
    options: [
      optText("a", "with ... in", "with ... in"),
      optText("b", "to ... on", "to ... on"),
      optText("c", "by ... at", "by ... at"),
      optText("d", "for ... with", "for ... with"),
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "`comply` सँग `with` आउँछ (`to` होइन)।", en: "`comply` collocates with `with`, never `to`." },
      c: {
        ne: "`proficient` ले सीप क्षेत्र जनाउन `in` (वा `at`) लिन्छ तर `comply by` अशुद्ध छ।",
        en: "`comply by` is incorrect collocation.",
      },
      d: {
        ne: "`comply with` मानक स्थिर संयोजन हो।",
        en: "Fixed collocations are `comply with` and `proficient in`.",
      },
    },
    explanation: {
      ne: "मानक अङ्ग्रेजी Collocation: **`comply with`** (नियम पालना गर्नु) र **`proficient in`** (कुनै विधामा निपुण हुनु)।",
      en: "Standard prepositional idioms are **`comply with`** regulations and **`proficient in`** a skill.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "Wave 39 IOE/CEE Set 2 #22 — Dangling modifier error correction",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "english", "syntax", "modifiers"],
    ne: "Dangling Modifier दोष नभएको **शुद्ध वाक्य** कुन हो ?",
    en: "Identify the sentence that is **free from any dangling modifier error**:",
    options: [
      optText(
        "a",
        "Walking across the Suspension Bridge, the Trishuli River roared far below.",
        "Walking across the suspension bridge, the Trishuli River roared far below.",
      ),
      optText(
        "b",
        "Walking across the suspension bridge, hikers heard the Trishuli River roaring far below.",
        "Walking across the suspension bridge, hikers heard the Trishuli River roaring far below.",
      ),
      optText(
        "c",
        "Having solved the circuit, the voltmeter reading stabilized.",
        "Having solved the circuit, the voltmeter reading stabilized.",
      ),
      optText(
        "d",
        "To pass the entrance, ten mock tests were attempted.",
        "To pass the entrance, ten mock tests were attempted.",
      ),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "पुलमा हिँड्ने काम **नदी** ले गर्न सक्दैन; कमालगत्तै वास्तविक कर्ता `hikers` आउनुपर्छ।",
        en: "The river cannot walk across a bridge (`Trishuli River` mis-attaches to `Walking`).",
      },
      c: {
        ne: "`voltmeter reading` ले परिपथ (Circuit) हल गर्न सक्दैन।",
        en: "A voltmeter reading cannot solve a circuit.",
      },
      d: {
        ne: "`ten mock tests` ले परीक्षा उत्तीर्ण गर्न चाहँदैन, विद्यार्थीले चाहन्छ।",
        en: "Mock tests do not aspire to pass an entrance exam.",
      },
    },
    explanation: {
      ne: "शुरुवाती Participle / Infinitive वाक्यांशको कर्ता मुख्य उपवाक्यको **ठीक कर्ता (`hikers`)** सँग मेल खानुपर्छ।",
      en: "Participial openers must modify the immediately following subject (**`hikers`**, who actually do the walking).",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "Wave 39 IOE/CEE Set 2 #23 — Antonym of 'mitigate' (alleviate vs aggravate)",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "english", "vocabulary"],
    ne: "**'MITIGATE'** (तीव्रता वा क्षति कम गर्नु) शब्दको सबैभन्दा सटीक **विपरीतार्थी (Antonym)** कुन हो ?",
    en: "Choose the closest **antonym** of the verb **MITIGATE**:",
    options: [
      optText("a", "alleviate", "alleviate"),
      optText("b", "assuage", "assuage"),
      optText("c", "aggravate", "aggravate"),
      optText("d", "moderate", "moderate"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`alleviate` त पीडा वा भार हल्का पार्नु (**समानार्थी**) हो।",
        en: "`alleviate` is a synonym meaning to ease.",
      },
      b: { ne: "`assuage` ले पनि तीव्रता घटाउनु भन्ने समान अर्थ दिन्छ।", en: "`assuage` is another close synonym." },
      d: { ne: "`moderate` ले तीव्रता सन्तुलन र कम गर्छ।", en: "`moderate` also softens intensity." },
    },
    explanation: {
      ne: "`mitigate` = कम/हल्का बनाउनु; यसको विपरीत **`aggravate`** (समस्या वा पीडा झन् गम्भीर र तीव्र पार्नु) हो।",
      en: "**`aggravate`** means to worsen or intensify a problem, opposing **mitigate**.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "Wave 39 IOE/CEE Set 2 #24 — Subjunctive/formal conditional 'Were it not for...'",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "english", "syntax", "conditionals"],
    ne: "`If it were not for hydroelectricity...` को औपचारिक उल्टाइएको रूप (**Inverted Conditional**) सही वाक्य कुन हो ?",
    en: "Which inverted formal conditional accurately replaces `If it were not for solar microgrids, remote clinics would lose refrigeration`?",
    options: [
      optText(
        "a",
        "Was it not for solar microgrids, remote clinics would lose refrigeration.",
        "Was it not for solar microgrids, remote clinics would lose refrigeration.",
      ),
      optText(
        "b",
        "Did it not for solar microgrids, remote clinics would lose refrigeration.",
        "Did it not for solar microgrids, remote clinics would lose refrigeration.",
      ),
      optText(
        "c",
        "If were it not for solar microgrids, remote clinics would lose refrigeration.",
        "If were it not for solar microgrids, remote clinics would lose refrigeration.",
      ),
      optText(
        "d",
        "Were it not for solar microgrids, remote clinics would lose refrigeration.",
        "Were it not for solar microgrids, remote clinics would lose refrigeration.",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "काल्पनिक शर्तमा `Was` होइन **`Were`** अनिवार्य हुन्छ।",
        en: "Formal Type-2 inversion requires subjunctive `Were`, not `Was`.",
      },
      b: {
        ne: "`Did it not` ले `were ... for` संरचना बदल्न सक्दैन।",
        en: "`Did` is ungrammatical in this idiom.",
      },
      c: {
        ne: "`If` हटाएपछि मात्र `Were it...` Inversion गरिन्छ (`If` र उल्टिएको क्रिया सँगै राखिँदैन)।",
        en: "Inversion omits `If`; using both `If` and inverted `Were` is redundant.",
      },
    },
    explanation: {
      ne: "Type-2 inversion: `If` हटाएर **`Were + it + not + for + NP`** राखिन्छ।",
      en: "Dropping `If` produces the formal inverted structure **`Were it not for ...`**.",
    },
  },

  // ── CEE Zoology (25–30: a,b,c,d,a,b) ───────────────────────────────────────────────────
  {
    nodeCode: "ent-cee-zoology",
    title: "Wave 39 IOE/CEE Set 2 #25 — Plasmodium infective stage in humans vs mosquito",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "zoology", "parasitology"],
    ne: "औलो रोगको परजीवी *Plasmodium vivax* ले पोथी एनोफिलिज लामखुट्टेको टोकाइबाट **मानव शरीरमा प्रवेश गर्दा कुन सङ्क्रामक अवस्था (Infective Stage)** मा हुन्छ ?",
    en: "Which **infective stage** of *Plasmodium* is inoculated into human blood when an infected female *Anopheles* mosquito bites?",
    options: [
      optText("a", "स्पोरोजोइट (Sporozoite)", "Sporozoite"),
      optText("b", "ट्रोफोजोइट (Trophozoite)", "Trophozoite"),
      optText("c", "ओओकिनेट (Ookinete)", "Ookinete"),
      optText("d", "मिरोजोइट (Merozoite)", "Merozoite"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "ट्रोफोजोइट मानव RBC भित्रको पोषण अवस्था हो।",
        en: "Trophozoite is the feeding ring stage inside human RBCs.",
      },
      c: {
        ne: "ओओकिनेट लामखुट्टेको आन्द्रामा बन्ने गतिशील जायगोट अवस्था हो।",
        en: "Ookinete develops inside the mosquito gut.",
      },
      d: {
        ne: "मिरोजोइट कलेजो/RBC फुटेर निस्कने अवस्था हो।",
        en: "Merozoites release from liver and erythrocytic schizonts.",
      },
    },
    explanation: {
      ne: "लामखुट्टेको र्‍याल ग्रन्थिमा जम्मा भएका हँसिया आकारका **स्पोरोजोइट (Sporozoites)** मानव रगतमा प्रवेश गरी कलेजोमा पुग्दछन्।",
      en: "Motile **sporozoites** residing in mosquito salivary glands initiate human malaria infection by invading hepatocytes.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "Wave 39 IOE/CEE Set 2 #26 — Hardy-Weinberg equilibrium genotype frequency",
    difficulty: 4,
    marks: 2,
    tags: ["cee", "zoology", "genetics", "evolution"],
    ne: "हार्डी–वाइनबर्ग सन्तुलनमा रहेको मानव जनसङ्ख्यामा **$9\\%$ व्यक्ति** अप्रभावी आनुवंशिक लक्षण ($aa$) बाट प्रभावित छन्। सो जनसङ्ख्यामा **वाहक (Heterozygous Carriers, $Aa$)** को प्रतिशत कति हुन्छ ?",
    en: "In a population in **Hardy–Weinberg equilibrium**, **$9\\%$** display a recessive phenotype ($aa$). What percentage of the population are **heterozygous carriers ($Aa$)**?",
    options: [
      optText("a", "$21\\%$", "$21\\%$"),
      optText("b", "$42\\%$", "$42\\%$"),
      optText("c", "$49\\%$", "$49\\%$"),
      optText("d", "$30\\%$", "$30\\%$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$pq = 0.21$ हो तर वाहक आवृत्ति $2pq$ (२ ले गुणा) हुन्छ।",
        en: "Remember heterozygotes equal **$2pq$** ($2 \\times 0.21 = 0.42$), not $pq$.",
      },
      c: {
        ne: "$49\\%$ ($p^2 = 0.7^2$) त होमोझाइगस डोमिनेन्ट ($AA$) को हिस्सा हो।",
        en: "$49\\%$ represents homozygous dominant $AA$ ($p^2$).",
      },
      d: {
        ne: "$30\\%$ त केवल अप्रभावी एलिल आवृत्ति $q = 0.3$ हो।",
        en: "$0.30$ is allele frequency $q$, not genotype frequency.",
      },
    },
    explanation: {
      ne: "$q^2 = 0.09 \\implies q = 0.3 \\implies p = 1 - 0.3 = 0.7$; वाहक $2pq = 2(0.7)(0.3) = 0.42 = \\mathbf{42\\%}$।",
      en: "$q = \\sqrt{0.09} = 0.3 \\implies p = 0.7 \\implies 2pq = 2(0.7)(0.3) = \\mathbf{42\\%}$.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "Wave 39 IOE/CEE Set 2 #27 — Loop of Henle countercurrent multiplier NaCl vs water",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "zoology", "excretion", "physiology"],
    ne: "मानव नेफ्रोनको **हेन्लेको लुप (Loop of Henle)** को कुन भाग **पानीप्रति अपारगम्य** भएर सक्रियतापूर्वक $\\text{Na}^+$ र $\\text{Cl}^-$ बाहिर पम्प गरी मेडुलरी हाइपरओस्मोलारिटी बनाउँछ ?",
    en: "In a juxtamedullary nephron, which segment of the **Loop of Henle** is **water-impermeable** and actively transports $\\text{NaCl}$ into the medullary interstitium?",
    options: [
      optText("a", "समीपस्थ कुण्डलित नलिका (PCT)", "Proximal Convoluted Tubule (PCT)"),
      optText("b", "ओर्हलो पातलो खण्ड (Descending limb)", "Thin descending limb"),
      optText("c", "उकालो बाक्लो खण्ड (Thick Ascending Limb)", "Thick ascending limb (TAL)"),
      optText("d", "बोम्यान क्याप्सुल", "Bowman's capsule"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "PCT मा पानी र ग्लुकोज दुवै भारी मात्रामा पुनरावशोषण हुन्छ।",
        en: "PCT is highly water-permeable via AQP1 channels.",
      },
      b: {
        ne: "Descending Limb पानीप्रति पारगम्य र नुनप्रति लगभग अपारगम्य हुन्छ।",
        en: "The descending limb allows water exit rather than active $\\text{NaCl}$ pumping.",
      },
      d: { ne: "बोम्यान क्याप्सुल केवल अल्ट्राफिल्ट्रेसन गर्छ।", en: "Bowman's capsule receives glomerular filtrate." },
    },
    explanation: {
      ne: "**Descending Limb** बाट पानी मात्र निस्कन्छ भने **Thick Ascending Limb** ले पानी नछोडी $\\text{Na}^+/\\text{K}^+/2\\text{Cl}^-$ बाहिर पम्प गर्छ (Countercurrent Multiplier)।",
      en: "The **thick ascending limb** actively extrudes $\\text{NaCl}$ while blocking water escape, establishing the medullary osmotic gradient.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "Wave 39 IOE/CEE Set 2 #28 — Sliding filament H-zone & I-band shortening",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "zoology", "muscles"],
    ne: "स्केलेटल मांसपेशी संकुचनको **Sliding Filament Theory** अनुसार सार्कोमियर संकुचित हुँदा कुन ब्यान्ड वा जोनको लम्बाइ **स्थिर (Unchanged)** रहन्छ ?",
    en: "According to the **Sliding Filament Model** of skeletal muscle contraction, which band **stays completely constant in length** during shortening?",
    options: [
      optText("a", "I–ब्यान्ड (I-band)", "I-band"),
      optText("b", "H–जोन (H-zone)", "H-zone"),
      optText("c", "Z–रेखाबिचको दूरी (Sarcomere length)", "Sarcomere (Z-to-Z distance)"),
      optText(
        "d",
        "A–ब्यान्ड (A-band = मायोसिन मोटो फिलामेन्टको लम्बाइ)",
        "A-band (length of thick myosin filaments)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "एक्टिन भित्र सरिँदा I–ब्यान्ड छोटो हुन्छ।", en: "I-band narrows during contraction." },
      b: {
        ne: "अधिकतम संकुचनमा H–जोन साँघुरिँदै लगभग हराउँछ।",
        en: "H-zone shrinks or disappears as actin slides inward.",
      },
      c: {
        ne: "दुवै Z–रेखा नजिक आउँदा सार्कोमियर छोटो हुन्छ।",
        en: "Z-discs pull closer together, shortening the sarcomere.",
      },
    },
    explanation: {
      ne: "मायोसिन फिलामेन्ट आफैँ नछोटिने हुँदा **A–ब्यान्ड अपरिवर्तित रहन्छ**, जबकि I–ब्यान्ड र H–जोन साँघुरिन्छन्।",
      en: "Neither actin nor myosin molecules shrink themselves—their overlap increases, so the **A-band retains constant length**.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "Wave 39 IOE/CEE Set 2 #29 — Hepatic portal vein direction vs systemic veins",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "zoology", "circulation"],
    ne: "**हेपाटिक पोर्टल शिरा (Hepatic Portal Vein)** ले पोषक तत्वयुक्त रगत सिधै हृदयमा नलगी कहाँबाट कहाँ पुर्‍याउँछ ?",
    en: "Where does the **Hepatic Portal Vein** carry nutrient-rich venous blood before it reaches systemic heart chambers?",
    options: [
      optText(
        "a",
        "आन्द्रा / पाचन पथका केशिकाबाट कलेजो (Liver) मा",
        "From gastrointestinal tract capillaries directly to the Liver",
      ),
      optText("b", "मृगौलाबाट फोक्सोमा", "From kidneys to lungs"),
      optText("c", "मुटुबाट मस्तिष्कमा", "From heart to brain"),
      optText("d", "कलेजोबाट सिधै प्लीहा (Spleen) मा", "From liver to spleen"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "रेनल शिरा रगत इन्फिरियर भेना काभामा लैजान्छ।",
        en: "Renal veins drain into the inferior vena cava.",
      },
      c: { ne: "क्यारोटिड धमनीले रगत मस्तिष्कमा लैजान्छ।", en: "Carotid arteries supply the brain." },
      d: {
        ne: "दिशा उल्टो छ: प्लीहा र आन्द्राबाट रगत कलेजोमा जान्छ।",
        en: "Flow goes from GI tract/spleen TO the liver.",
      },
    },
    explanation: {
      ne: "पाचन नलीबाट अवशोषित ग्लुकोज/एमिनो एसिड र विषालु पदार्थ पहिले **कलेजोमा** प्रशोधन/भण्डारण हुन **Hepatic Portal Vein** ले ल्याउँछ।",
      en: "The **hepatic portal vein** delivers absorbed nutrients from GI capillaries directly to hepatic sinusoids for metabolic regulation and detoxification.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "Wave 39 IOE/CEE Set 2 #30 — Immunoglobulin crossing placenta IgG vs colostrum IgA",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "zoology", "immunology"],
    ne: "गर्भको साल (Placenta) पार गरी शिशुलाई **प्राकृतिक निष्क्रिय प्रतिरक्षा** दिने एन्टिबडी र आमाको पहेँलो पहिलो दूध (**Colostrum**) मा पाइने एन्टिबडी क्रमशः कुन हुन् ?",
    en: "Which human **immunoglobulins** respectively (1) cross the **placenta** to protect the fetus and (2) abound in maternal **colostrum**?",
    options: [
      optText("a", "IgM र IgE", "IgM and IgE"),
      optText(
        "b",
        "IgG (Placenta पार गर्ने) र IgA (Colostrum मा प्रचुर)",
        "IgG (crosses placenta) and IgA (abundant in colostrum)",
      ),
      optText("c", "IgD र IgM", "IgD and IgM"),
      optText("d", "IgE र IgD", "IgE and IgD"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "IgM ठुलो पेन्टामर भएकाले साल पार गर्न सक्दैन र IgE एलर्जीमा सक्रिय हुन्छ।",
        en: "Pentameric IgM cannot cross the placenta; IgE mediates allergy.",
      },
      c: { ne: "IgD B–कोष रिसेप्टरमा हुन्छ।", en: "IgD sits predominantly on B-cell surfaces." },
      d: {
        ne: "IgE मास्ट कोषसँग जोडिन्छ, दुध/सालको मुख्य रक्षक होइन।",
        en: "Neither IgE nor IgD dominates maternal passive transfer.",
      },
    },
    explanation: {
      ne: "**IgG** सानो मोनोमर भएकाले साल पार गर्छ; स्रावित डाइमर **IgA** आमाको कोलोस्ट्रम र आँसु/र्‍यालमा शिशुको आन्द्रा जोगाउन हुन्छ।",
      en: "Monomeric **IgG** crosses the placenta, whereas secretory **IgA** protects the newborn's mucosal gut via colostrum.",
    },
  },

  // ── CEE Botany (31–36: c,d,a,b,c,d) ────────────────────────────────────────────────────
  {
    nodeCode: "ent-cee-botany",
    title: "Wave 39 IOE/CEE Set 2 #31 — Kranz anatomy & first stable product of C4 plants",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "botany", "photosynthesis", "c4"],
    ne: "मकै र उखु जस्ता **C4 बिरुवा** को मेसोफिल कोषमा $\\text{CO}_2$ स्थिरीकरण गर्दा बन्ने **पहिलो स्थिर यौगिक** कुन हो र पातको शरीररचना कस्तो हुन्छ ?",
    en: "In **C4 plants** (e.g., maize, sugarcane), what is the **first stable carbon fixation product** and what distinctive leaf anatomy characterizes them?",
    options: [
      optText(
        "a",
        "3-PGA (३–कार्बन) र स्पन्जी मेसोफिलमात्र",
        "3-PGA (3-carbon) with standard dorsiventral anatomy",
      ),
      optText("b", "ग्लुकोज मात्र", "Direct free glucose"),
      optText(
        "c",
        "अक्सालोएसिटिक एसिड (OAA, ४–कार्बन) र क्र्यान्ज शरीररचना (Kranz Anatomy)",
        "Oxaloacetic acid (OAA, 4-carbon) and Kranz Anatomy",
      ),
      optText("d", "साइट्रिक एसिड (६–कार्बन)", "Citric acid (6-carbon)"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "3-PGA केल्विन चक्र (C3 बिरुवा) को पहिलो स्थिर यौगिक हो।",
        en: "3-PGA is the first stable product in C3 plants.",
      },
      b: { ne: "ग्लुकोज बहु–चरण केल्विन चक्रपछि बन्छ।", en: "Sugars synthesize downstream via the Calvin cycle." },
      d: {
        ne: "साइट्रिक एसिड माइटोकन्ड्रियाको क्रेब्स चक्रमा बन्छ।",
        en: "Citrate belongs to mitochondrial Krebs cycle.",
      },
    },
    explanation: {
      ne: "PEP कार्बोक्सिलेज (PEPcase) ले मेसोफिलमा **४–कार्बन OAA** बनाउँछ र Bundle Sheath कोषको माला आकार (**Kranz Anatomy**) ले फोटोरेस्पिरेसन रोक्छ।",
      en: "PEP carboxylase forms 4-carbon **OAA** in mesophyll cells, while dimorphic chloroplasts in **Kranz Anatomy** bundle-sheath cells suppress photorespiration.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "Wave 39 IOE/CEE Set 2 #32 — Okazaki fragments & DNA Polymerase 5'->3' direction",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "botany", "molecular-biology", "dna"],
    ne: "DNA प्रतिकृति (Replication) मा **ल्यागिङ स्ट्र्यान्ड (Lagging Strand)** टुक्रा–टुक्रा (**Okazaki Fragments**) मा किन संश्लेषण हुन्छ र तिनलाई कसले जोड्छ ?",
    en: "During DNA replication, why is the **lagging strand** synthesized discontinuously as **Okazaki fragments**, and which enzyme seals them?",
    options: [
      optText(
        "a",
        "DNA पोलिमरेजले ३'→५' दिशामा मात्र काम गर्ने भएकाले; हेलीकेजले जोड्छ",
        "Because DNA polymerase works $3' \\to 5'$ only; sealed by helicase",
      ),
      optText(
        "b",
        "DNA पोलिमरेजले प्राइमर नचाहिने भएकाले; प्राइमेजले जोड्छ",
        "Because polymerase needs no primer; sealed by primase",
      ),
      optText(
        "c",
        "टोपोआइसोमेरेजले एकल धागो काट्ने भएकाले",
        "Because topoisomerase cuts both strands continuously",
      ),
      optText(
        "d",
        "DNA पोलिमरेजले सधैँ **$5' \\to 3'$ दिशामा मात्र** न्युक्लियोटाइड थप्न सक्ने भएकाले; **DNA Ligase** ले जोड्छ",
        "Because DNA polymerase adds nucleotides **strictly $5' \\to 3'$**; sealed by **DNA Ligase**",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "DNA पोलिमरेजले कहिल्यै ३'→५' दिशामा पलिमराइज गर्दैन (५'→३' मात्र)।",
        en: "All DNA polymerases synthesize strictly $5' \\to 3'$.",
      },
      b: {
        ne: "DNA प्रतिकृतिलाई RNA प्राइमर चाहिन्छ र प्राइमेजले प्राइमर बनाउँछ, निक जोड्दैन।",
        en: "Primase synthesizes short RNA primers.",
      },
      c: {
        ne: "टोपोआइसोमेरेज (Gyrase) ले सुपरकोइलिङ तनाव घटाउँछ।",
        en: "Topoisomerase relieves torsional strain.",
      },
    },
    explanation: {
      ne: "रेप्लिकेसन फोर्क खुल्दा प्रतिसमान्तर खाकामा DNA पोलिमरेज **$5' \\to 3'$ मात्र** चल्ने हुँदा साना ओकाजाकी टुक्रा बन्छन् जसलाई पछि **DNA Ligase** ले सिउँछ।",
      en: "Strict **$5' \\to 3'$** polymerization on the opposite-polarity template necessitates backward **Okazaki fragments**, later joined by **DNA Ligase**.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "Wave 39 IOE/CEE Set 2 #33 — EcoRI palindromic restriction recognition site",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "botany", "biotech"],
    ne: "रिकम्बिनेन्ट DNA प्रविधिमा *E. coli* RY13 बाट निकालिने **EcoRI** रेस्ट्रिक्सन इन्डोनुक्लिएजले कुन **प्यालिन्ड्रोमिक अनुक्रम** पहिचान गरी काट्छ ?",
    en: "Which palindromic double-stranded sequence is specifically recognized and cleaved (with sticky ends) by **EcoRI**?",
    options: [
      optText("a", "`5'-G|AATTC-3'` / `3'-CTTAA|G-5'`", "`5'-G|AATTC-3'` / `3'-CTTAA|G-5'`"),
      optText("b", "`5'-AAG|CTT-3'`", "`5'-AAG|CTT-3'` (HindIII)"),
      optText("c", "`5'-GGATCC-3'`", "`5'-GGATCC-3'` (BamHI)"),
      optText("d", "`5'-CTGCAG-3'`", "`5'-CTGCAG-3'`"),
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "`5'-AAGCTT-3'` HindIII को साइट हो।", en: "`AAGCTT` is cut by HindIII." },
      c: { ne: "`5'-GGATCC-3'` BamHI को पहिचान साइट हो।", en: "`GGATCC` is BamHI's recognition sequence." },
      d: { ne: "`5'-CTGCAG-3'` PstI को अनुक्रम हो।", en: "`CTGCAG` is recognized by PstI." },
    },
    explanation: {
      ne: "**EcoRI** ले `5'-G↓AATTC-3'` बिचमा काटेर `AATT` सिंगल–स्ट्र्यान्डेड **Sticky Ends** सिर्जना गर्छ।",
      en: "**EcoRI** cleaves between G and A inside `5'-GAATTC-3'`, yielding 4-base `$5'$` sticky overhangs.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "Wave 39 IOE/CEE Set 2 #34 — Ecological pyramid of energy always upright",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "botany", "ecology"],
    ne: "पारिस्थितिक प्रणाली (Ecosystem) जस्तोसुकै भए पनि **ऊर्जाको पिरामिड (Pyramid of Energy)** सधैँ कस्तो हुन्छ ?",
    en: "Regardless of whether the ecosystem is terrestrial forest, grassland, or deep ocean, the **ecological Pyramid of Energy** is always:",
    options: [
      optText("a", "समुद्रमा उल्टो (Inverted)", "Inverted in marine food chains"),
      optText(
        "b",
        "सधैँ ठाडो र सिधा (Always Upright — लिन्डम्यानको १०% ऊर्जा नियमका कारण)",
        "Always upright (due to Lindeman's 10% energy-transfer law & heat loss)",
      ),
      optText("c", "केवल स्पिन्डल आकारको (Spindle-shaped)", "Spindle-shaped"),
      optText("d", "शीर्ष मांसाहारीमा सबैभन्दा फराकिलो", "Widest at apex carnivores"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "समुद्री फाइटोप्ल्याङ्क्टन–माछा प्रणालीमा **बायोमास पिरामिड** उल्टो हुन सक्छ तर ऊर्जा पिरामिड होइन।",
        en: "Biomass pyramids invert in aquatic oceans, never energy pyramids.",
      },
      c: {
        ne: "रूख पारिस्थितिकीमा सङ्ख्या पिरामिड स्पिन्डल आकारको हुन सक्छ।",
        en: "Tree numbers pyramids can be spindle-shaped.",
      },
      d: {
        ne: "हरेक तहमा ~९०% ऊर्जा श्वसन तापमा नष्ट हुने हुँदा शीर्ष तहमा सबैभन्दा कम ऊर्जा हुन्छ।",
        en: "Thermodynamics forces energy upward levels to shrink.",
      },
    },
    explanation: {
      ne: "ऊष्मागतिकीको दोस्रो नियम र **१०% नियम** अनुसार प्रत्येक पोषण तहमा ~९०% ऊर्जा तापमा खेर जाने हुँदा **Pyramid of Energy कहिल्यै उल्टो हुँदैन**।",
      en: "Since ~90% of chemical energy dissipates as respiratory heat per trophic step (**10% Law**), **energy pyramids are universally upright**.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "Wave 39 IOE/CEE Set 2 #35 — Water potential Psi_w = Psi_s + Psi_p at plasmolysis",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "botany", "plant-physiology"],
    ne: "कुनै पूर्ण रूपमा फुलेको (Fully Turgid) वनस्पति कोषमा **टर्गर दबाब ($\\Psi_p$)** र **अस्मोटिक विभव ($\\Psi_s$)** को योगफल अर्थात् कुल **जल विभव ($\\Psi_w$)** कति हुन्छ ?",
    en: "In a **fully turgid** plant cell, what is the net **water potential ($\\Psi_w = \\Psi_s + \\Psi_p$)** when osmotic uptake stops?",
    options: [
      optText("a", "$\\Psi_s$ को दोब्बर", "Double $\\Psi_s$"),
      optText("b", "अधिकतम ऋणात्मक", "Maximally negative"),
      optText(
        "c",
        "शून्य ($Psi_w = 0$, किनकि $\\Psi_p = -\\Psi_s$)",
        "Zero ($\\Psi_w = 0$, since $\\Psi_p = -\\Psi_s$)",
      ),
      optText("d", "अनन्त", "Infinite"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "फुलेको कोषमा टर्गर दबाब धनात्मक र अस्मोटिक विभव ऋणात्मक भई आपसमा काटिन्छन्।",
        en: "Positive $\\Psi_p$ cancels negative $\\Psi_s$.",
      },
      b: {
        ne: "न्यूनतम/फ्ल्यासिड (Plasmolysed) कोषमा $\\Psi_p = 0 \\implies \\Psi_w = \\Psi_s < 0$ हुन्छ।",
        en: "A flaccid cell has $\\Psi_p = 0$ so $\\Psi_w = \\Psi_s < 0$.",
      },
      d: { ne: "सन्तुलित शुद्ध पानीको विभव ० बार हुन्छ।", en: "Equilibrium with pure water matches $0$." },
    },
    explanation: {
      ne: "शुद्ध पानीको जल विभव ० हो। पूर्ण फुलेको कोषमा भित्ताको **$\\Psi_p = |\\Psi_s|$** हुने हुँदा $\\Psi_w = \\Psi_s + \\Psi_p = \\mathbf{0}$ भई पानी प्रवेश रोकिन्छ।",
      en: "At full turgidity, positive wall turgor pressure balances negative solute potential: **$\\Psi_w = \\Psi_s + \\Psi_p = 0$**.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "Wave 39 IOE/CEE Set 2 #36 — Dihybrid test cross phenotypic ratio 1:1:1:1",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "botany", "genetics", "mendel"],
    ne: "मेन्डेलको नियमअनुसार **द्विसङ्कर परीक्षण क्रस ($RrYy \\times rryy$)** बाट प्राप्त सन्ततिमा स्वतन्त्र वर्गीकरण हुँदा **फिनोटाइपिक अनुपात** कति आउँछ ?",
    en: "Assuming unlinked genes with independent assortment, what is the **phenotypic ratio** of a **dihybrid test cross ($RrYy \\times rryy$)**?",
    options: [
      optText("a", "$9 : 3 : 3 : 1$", "$9 : 3 : 3 : 1$"),
      optText("b", "$3 : 1$", "$3 : 1$"),
      optText("c", "$1 : 2 : 1$", "$1 : 2 : 1$"),
      optText("d", "$1 : 1 : 1 : 1$", "$1 : 1 : 1 : 1$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$9:3:3:1$ $F_1$ हेटरोझाइगस स्वपरागण ($RrYy \\times RrYy$) को नतिजा हो, टेस्ट क्रसको होइन।",
        en: "$9:3:3:1$ comes from selfing $F_1 \\times F_1$ ($RrYy \\times RrYy$).",
      },
      b: { ne: "$3:1$ एकसङ्कर ($Rr \\times Rr$) को नतिजा हो।", en: "$3:1$ is monohybrid $F_2$." },
      c: {
        ne: "$1:2:1$ अपूर्ण प्रभुत्व वा एकसङ्कर जिनोटाइप अनुपात हो।",
        en: "$1:2:1$ is monohybrid genotypic or incomplete dominance ratio.",
      },
    },
    explanation: {
      ne: "$RrYy$ ले चार बराबर युग्मक ($RY, Ry, rY, ry$) र $rryy$ ले केवल $ry$ दिने हुँदा ४ फिनोटाइप बराबर **$1:1:1:1$** आउँछन् (विचलन भए Linkage बुझिन्छ)।",
      en: "The heterozygote yields 4 gametes ($RY, Ry, rY, ry$) crossed to $ry$, producing **$1:1:1:1$** phenotypes.",
    },
  },

  // ── CEE Physics, Chemistry & MAT (37–48: a,b,c,d, a,b,c,d, a,b,c,d) ──────────────────────
  {
    nodeCode: "ent-cee-physics",
    title: "Wave 39 IOE/CEE Set 2 #37 — Lens maker power in water vs air reduction",
    difficulty: 4,
    marks: 2,
    tags: ["cee", "physics", "optics"],
    ne: "हावामा **$+5\\text{ D}$** क्षमता ($n_g = 1.5$) भएको काँचको उत्तल लेन्सलाई पानी ($n_w = 4/3$) मा पूर्णतः डुबाउँदा यसको नयाँ फोकल लम्बाइ ($f_w$) र क्षमतामा के हुन्छ ?",
    en: "A converging glass lens ($n_g = 1.5$) has power **$+5\\text{ D}$** ($f = 20\\text{ cm}$) in air. Immersed completely in water ($n_w = 4/3$), what happens to its focal length and power?",
    options: [
      optText(
        "a",
        "फोकल लम्बाइ ४ गुणा बढेर $80\\text{ cm}$ र क्षमता घटेर $+1.25\\text{ D}$ हुन्छ",
        "Focal length quadruples to $80\\text{ cm}$ and power drops to $+1.25\\text{ D}$",
      ),
      optText(
        "b",
        "लेन्स अवतल (Diverging) बन्छ र फोकल लम्बाइ ऋणात्मक हुन्छ",
        "Lens flips diverging with negative focal length",
      ),
      optText(
        "c",
        "फोकल लम्बाइ घटेर $5\\text{ cm}$ र क्षमता $+20\\text{ D}$ हुन्छ",
        "Focal length shrinks to $5\\text{ cm}$ ($+20\\text{ D}$)",
      ),
      optText("d", "कुनै परिवर्तन आउँदैन", "Unchanged at $20\\text{ cm}$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$n_g = 1.5 > n_w = 1.33$ भएकोले उत्तल नै रहन्छ (कन्भेक्स–टु–डाइभर्जिङ केवल $n_{\\text{medium}} > n_g$ मा हुन्छ)।",
        en: "Since $1.5 > 4/3$, the lens stays converging.",
      },
      c: {
        ne: "सापेक्ष अपवर्तनाङ्क घट्दा प्रकाश कम मोडिन्छ, त्यसैले फोकल लम्बाइ **बढ्छ** र क्षमता **घट्छ**।",
        en: "Smaller index contrast reduces bending, lengthening $f$ and lowering power.",
      },
      d: {
        ne: "लेन्सको क्षमता बाहिरी माध्यमको अपवर्तनाङ्कमा निर्भर हुन्छ।",
        en: "Refraction always depends on relative index $n_g / n_m$.",
      },
    },
    explanation: {
      ne: "$\\frac{f_w}{f_a} = \\frac{n_g - 1}{(n_g/n_w) - 1} = \\frac{0.5}{(1.5 / 1.333) - 1} = \\frac{0.5}{0.125} = 4 \\implies f_w = 4 \\times 20 = \\mathbf{80\\text{ cm}}$ ($+1.25\\text{ D}$)।",
      en: "Relative index $1.5 / (4/3) = 1.125$ gives $\\frac{f_w}{f_a} = \\frac{1.5 - 1}{1.125 - 1} = 4 \\implies f_w = \\mathbf{80\\text{ cm}}$ ($+1.25\\text{ D}$).",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "Wave 39 IOE/CEE Set 2 #38 — Simple pendulum lift upward acceleration period",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "physics", "shm"],
    ne: "एक सरल पेन्डुलमको आवर्तकाल $T$ छ। यदि यसलाई **$a = 3g$ माथितिरको त्वरण** मा उड्दै गरेको रकेट/लिफ्टभित्र राखेमा नयाँ आवर्तकाल कति हुन्छ ?",
    en: "A simple pendulum has period $T$ at rest. Placed inside a lift accelerating **upward at $a = 3g$**, what is its new time period?",
    options: [
      optText("a", "$2T$", "$2T$"),
      optText("b", "$\\frac{T}{2}$", "$\\frac{T}{2}$"),
      optText("c", "$\\frac{T}{4}$", "$\\frac{T}{4}$"),
      optText("d", "$\\frac{T}{\\sqrt{3}}$", "$\\frac{T}{\\sqrt{3}}$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "प्रभावी गुरुत्व $g_{\\text{eff}} = g + a = 4g$ **बढ्दा** दोलन छिटो भई आवर्तकाल **घट्छ**।",
        en: "Higher effective gravity makes the pendulum swing faster (shorter $T$).",
      },
      c: {
        ne: "आवर्तकाल $\\sqrt{g_{\\text{eff}}}$ सँग व्युत्क्रमानुपाती हुन्छ; $\\sqrt{4} = 2$, ४ होइन।",
        en: "Period scales as $1/\\sqrt{g_{\\text{eff}}} = 1/\\sqrt{4} = 1/2$.",
      },
      d: { ne: "$g_{\\text{eff}} = g + 3g = 4g$ लिनुपर्छ, $3g$ होइन।", en: "Add $g + a = g + 3g = 4g$." },
    },
    explanation: {
      ne: "माथितिर त्वरण $a = 3g$ हुँदा $g_{\\text{eff}} = g + 3g = 4g$; तसर्थ $T' = 2\\pi\\sqrt{\\frac{L}{4g}} = \\mathbf{\\frac{T}{2}}$।",
      en: "$g_{\\text{eff}} = g + 3g = 4g \\implies T' = T / \\sqrt{4} = \\mathbf{T/2}$.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "Wave 39 IOE/CEE Set 2 #39 — Nuclear half-life activity remaining after 3 half-lives",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "physics", "radioactivity"],
    ne: "कुनै रेडियोधर्मी समस्थानिकको अर्धायु $8\\text{ days}$ छ। **$24\\text{ days}$ पछि** मूल सक्रिय परमाणुहरूमध्ये कति **अंश क्षय भइसक्छ (Decayed fraction)** ?",
    en: "A medical radioisotope has half-life $8\\text{ days}$. After **$24\\text{ days}$**, what **fraction has DECAYED**?",
    options: [
      optText("a", "$\\frac{1}{8}$", "$\\frac{1}{8}$"),
      optText("b", "$\\frac{1}{4}$", "$\\frac{1}{4}$"),
      optText("c", "$\\frac{7}{8}$", "$\\frac{7}{8}$"),
      optText("d", "$\\frac{3}{4}$", "$\\frac{3}{4}$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$1/8$ त **बाँकी रहेको (Remaining)** अंश हो; प्रश्नले क्षय भइसकेको (Decayed) सोधेको छ!",
        en: "$1/8$ is the *remaining* undecayed fraction; the question asks for *decayed*.",
      },
      b: { ne: "यहाँ $n = 24/8 = 3$ अर्धायु बितेका छन्।", en: "$n = 24 / 8 = 3$ half-lives have elapsed." },
      d: { ne: "$3/4$ २ अर्धायु पछि क्षय हुने अंश हो।", en: "$3/4$ corresponds to 2 half-lives." },
    },
    explanation: {
      ne: "$n = 24/8 = 3 \\implies$ बाँकी $N/N_0 = (1/2)^3 = 1/8$; क्षय भएको अंश $= 1 - 1/8 = \\mathbf{7/8}$ ($87.5\\%$)।",
      en: "After $n=3$ half-lives, $1/8$ remains, meaning $1 - 1/8 = \\mathbf{7/8}$ has decayed.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "Wave 39 IOE/CEE Set 2 #40 — Diode logic gate forward bias p-n junction depletion",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "physics", "semiconductors"],
    ne: "P–N जंक्सन डायोडलाई **फरवार्ड बायस (Forward Bias)** मा जोड्दा डिप्लेसन लेयरको चौडाइ र अवरोध विभव (**Barrier Potential**) मा के हुन्छ ?",
    en: "When a semiconductor **p–n junction diode** is **forward biased**, how do the **depletion layer width** and **effective barrier height** change?",
    options: [
      optText("a", "दुवै अनन्त रूपमा बढ्छन्", "Both increase sharply"),
      optText("b", "चौडाइ बढ्छ तर अवरोध विभव घट्छ", "Width expands while barrier height drops"),
      optText("c", "कुनै परिवर्तन हुँदैन", "Neither changes"),
      optText(
        "d",
        "डिप्लेसन लेयरको चौडाइ र अवरोध विभव दुवै घट्छन् (करेन्ट बग्न सहज हुन्छ)",
        "Both depletion width and barrier potential decrease, permitting conduction",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "बढ्ने घटना **रिभर्स बायस (Reverse Bias)** मा हुन्छ।",
        en: "Reverse bias widens the depletion region and raises the barrier.",
      },
      b: {
        ne: "लागू गरिएको भोल्टेजले आन्तरिक विद्युत क्षेत्रको विरोध गर्दा दुवै सँगै घट्छन्।",
        en: "Opposing electric fields shrink both barrier height and width simultaneously.",
      },
      c: { ne: "बायसिङले वाहक वितरण प्रत्यक्ष बदल्छ।", en: "External bias directly modulates depletion width." },
    },
    explanation: {
      ne: "फरवार्ड बायस ($P \\to +, N \\to -$) ले आन्तरिक अवरोध क्षेत्रको विरोध गर्ने हुँदा **डिप्लेसन तह पातलो र अवरोध विभव कम** हुन्छ।",
      en: "Forward bias pushes majority carriers toward the junction, narrowing the **depletion layer** and lowering the **potential barrier**.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "Wave 39 IOE/CEE Set 2 #41 — Peptide bond resonance & planar nature in proteins",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "chemistry", "biomolecules"],
    ne: "प्रोटिनमा दुई एमिनो एसिड जोड्ने **पेप्टाइड बन्ध ($-\\text{CO}-\\text{NH}-$)** किन आंशिक दोहोरो–बन्ध गुणसहित **समतलीय (Planar)** र कडा हुन्छ ?",
    en: "Why does the **peptide bond ($-\\text{CO}-\\text{NH}-$)** in proteins exhibit **partial double-bond character and planar geometry**?",
    options: [
      optText(
        "a",
        "नाइट्रोजनको लोन–पेयर र कार्बोनिल $C=O$ बिचको रेजोनेन्स (Resonance) का कारण",
        "Due to resonance delocalization between nitrogen's lone pair and the carbonyl $C=O$ group",
      ),
      optText("b", "C र N बिच आयनिक बन्ध हुने भएकाले", "Due to pure ionic attraction"),
      optText("c", "नाइट्रोजन $sp^3d^2$ हाइब्रिडाइज्ड भएकाले", "Because nitrogen is $sp^3d^2$ hybridized"),
      optText("d", "पेप्टाइड बन्धमा कार्बन नहुने भएकाले", "Because it contains no carbon"),
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "पेप्टाइड बन्ध सहसंयोजक एमाइड (Amide) बन्ध हो।", en: "Peptide bonds are covalent amide linkages." },
      c: {
        ne: "रेजोनेन्सले N लाई $sp^2$ त्रिकोणीय समतलीय बनाउँछ।",
        en: "Resonance forces trigonal planar $sp^2$ character on amide N.",
      },
      d: { ne: "कार्बोनिल कार्बन मुख्य सदस्य हो।", en: "Amide carbon is directly bonded to N." },
    },
    explanation: {
      ne: "कार्बोनिल अक्सिजन र नाइट्रोजनको लोन पेयरबिच अनुनाद (**$-\\text{C}(=\\text{O})-\\text{NH}- \\leftrightarrow -\\text{C}(\\text{O}^-)=\\text{N}^+\\text{H}-$**) ले $40\\%$ दोहोरो–बन्ध गुण र समतलता दिन्छ।",
      en: "Delocalization of N's lone pair into $\\pi^*_{C=O}$ creates ~40% $\\text{C}=\\text{N}$ double-bond character, locking all 6 peptide-plane atoms flat.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "Wave 39 IOE/CEE Set 2 #42 — Henderson-Hasselbalch buffer pH calculation",
    difficulty: 4,
    marks: 2,
    tags: ["cee", "chemistry", "ionic-equilibrium"],
    ne: "एसिटिक एसिड ($pK_a = 4.76$) को **$0.1\\text{ M}$** र सोडियम एसिटेट लवणको **$1.0\\text{ M}$** मिलाएर बनाइएको बफर घोलको **$\\text{pH}$** कति हुन्छ ?",
    en: "Calculate the **$\text{pH}$** of an acidic buffer containing **$0.1\\text{ M}$ acetic acid** ($pK_a = 4.76$) and **$1.0\\text{ M}$ sodium acetate**.",
    options: [
      optText("a", "$4.76$", "$4.76$"),
      optText("b", "$5.76$", "$5.76$"),
      optText("c", "$3.76$", "$3.76$"),
      optText("d", "$7.00$", "$7.00$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\text{pH} = pK_a$ केवल $[\\text{Salt}] = [\\text{Acid}]$ बराबर हुँदा मात्र हुन्छ।",
        en: "$\\text{pH} = pK_a$ holds only when salt and acid concentrations are equal.",
      },
      c: {
        ne: "लवण (Conjugate base) अम्लभन्दा १० गुणा **बढी** हुँदा $\\text{pH}$ १ एकाइले माथि जान्छ, तल होइन।",
        en: "Higher salt-to-acid ratio ($10:1$) shifts $\\text{pH}$ UP by $+1$.",
      },
      d: { ne: "अम्लीय बफरको pH ७ होइन ५.७६ हुन्छ।", en: "Compute $4.76 + \\log_{10}(1.0/0.1)$." },
    },
    explanation: {
      ne: "$\\text{pH} = pK_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]} = 4.76 + \\log(1.0/0.1) = 4.76 + 1 = \\mathbf{5.76}$।",
      en: "Using Henderson–Hasselbalch: $\\text{pH} = 4.76 + \\log_{10}(10) = \\mathbf{5.76}$.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "Wave 39 IOE/CEE Set 2 #43 — SN1 carbocation rearrangement stability order",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "chemistry", "organic", "haloalkanes"],
    ne: "जलीय एसीटोनमा **SN1 जलविश्लेषण (Hydrolysis)** दर सबैभन्दा छिटो कुन अल्काइल ह्यालाइडमा हुन्छ ?",
    en: "Which alkyl bromide undergoes **SN1 solvolysis** fastest in aqueous acetone?",
    options: [
      optText("a", "$\\text{CH}_3\\text{Br}$", "$\\text{CH}_3\\text{Br}$"),
      optText("b", "$\\text{CH}_3\\text{CH}_2\\text{Br}$", "$\\text{CH}_3\\text{CH}_2\\text{Br}$"),
      optText(
        "c",
        "$(\\text{CH}_3)_3\\text{CBr}$ (3° / तृतीयक ब्युटाइल ब्रोमाइड)",
        "$(\\text{CH}_3)_3\\text{CBr}$ (tert-butyl bromide)",
      ),
      optText(
        "d",
        "$(\\text{CH}_3)_2\\text{CHBr}$ (2°)",
        "$(\\text{CH}_3)_2\\text{CHBr}$ (isopropyl bromide)",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$\\text{CH}_3^+$ अत्यन्त अस्थिर हुने हुँदा SN2 बाट मात्र छिटो चल्छ।",
        en: "Methyl halides favor SN2 and form an unstable $\\text{CH}_3^+$.",
      },
      b: {
        ne: "प्राथमिक ($1^\\circ$) कार्बोक्याटायन कम स्थिर हुन्छ।",
        en: "Primary carbocations are very unstable.",
      },
      d: {
        ne: "द्वितीयक ($2^\\circ$) भन्दा तृतीयक ($3^\\circ$) कार्बोक्याटायन ९ $\\alpha$-H को हाइपरकन्जुगेसनले धेरै स्थिर हुन्छ।",
        en: "$3^\\circ$ tert-butyl cation is stabilized by nine $\\alpha$-H hyperconjugation bonds.",
      },
    },
    explanation: {
      ne: "SN1 गति दर कार्बोक्याटायन स्थिरता ($3^\\circ > 2^\\circ > 1^\\circ > \\text{Me}$) मा निर्भर गर्ने भएकाले **$(\\text{CH}_3)_3\\text{CBr}$** सर्वाधिक छिटो प्रतिक्रिया गर्छ।",
      en: "SN1 rate tracks carbocation stability ($3^\\circ > 2^\\circ > 1^\\circ$), making **tert-butyl bromide** the fastest.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "Wave 39 IOE/CEE Set 2 #44 — Ozone depletion Freon Cl free radical catalysis",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "chemistry", "environmental"],
    ne: "समतापमण्डल (Stratosphere) मा **CFCs (Freon)** ले ओजोन तह ($\text{O}_3$) क्षय गर्दा कुन अत्यन्त सक्रिय **चेन उत्प्रेरक (Chain Catalyst)** मुक्त हुन्छ ?",
    en: "In the stratosphere, UV photolysis of CFCs releases which reactive species that catalytically destroys thousands of **ozone ($\text{O}_3$)** molecules?",
    options: [
      optText("a", "$\\text{Na}^+$ आयन", "$\\text{Na}^+$ ions"),
      optText("b", "$\\text{N}_2$ अक्रिय ग्याँस", "Inert $\\text{N}_2$"),
      optText("c", "$\\text{H}_2\\text{O}$ बाफमात्र", "Neutral water vapor"),
      optText(
        "d",
        "क्लोरीन मुक्त मूलक (**$\\text{Cl}^\\bullet$** Free Radical)",
        "Chlorine free radical (**$\\text{Cl}^\\bullet$**)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "क्षारीय धातु आयन समतापमण्डलीय ग्याँसमा हुँदैन।", en: "Sodium ions do not arise from Freon gases." },
      b: {
        ne: "नाइट्रोजन सामान्य वायुमण्डलको स्थिर प्रमुख ग्याँस हो।",
        en: "Dinitrogen is non-reactive in this cycle.",
      },
      c: {
        ne: "CFC मा $\\text{C}-\\text{Cl}$ बन्ध UV ले भाँचिँदा क्लोरिन रेडिकल निस्कन्छ।",
        en: "UV breaks weaker $\\text{C}-\\text{Cl}$ bonds in CFCs.",
      },
    },
    explanation: {
      ne: "$\\text{Cl}^\\bullet + \\text{O}_3 \\to \\text{ClO}^\\bullet + \\text{O}_2$ र $\\text{ClO}^\\bullet + \\text{O} \\to \\text{Cl}^\\bullet + \\text{O}_2$ चक्रबाट एउटा **$\\text{Cl}^\\bullet$** ले लाखौँ $\\text{O}_3$ नष्ट गर्छ।",
      en: "Photolysis generates **$\\text{Cl}^\\bullet$**, which regenerates continuously while converting $\\text{O}_3 + \\text{O} \\to 2\\text{O}_2$.",
    },
  },
  {
    nodeCode: "ent-cee-mat",
    title: "Wave 39 IOE/CEE Set 2 #45 — Clock angle between hour and minute hands at 3:40",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "mat", "clocks"],
    ne: "यदि घडीमा **३:४० (3:40)** बजेको छ भने **घण्टा सुई र मिनेट सुईबिचको न्यून कोण** कति डिग्री हुन्छ ?",
    en: "What is the acute angle between the hour hand and minute hand of a clock at **3:40**?",
    options: [
      optText("a", "$130^\\circ$", "$130^\\circ$"),
      optText("b", "$150^\\circ$", "$150^\\circ$"),
      optText("c", "$120^\\circ$", "$120^\\circ$"),
      optText("d", "$110^\\circ$", "$110^\\circ$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "घण्टा सुई ३ मा स्थिर नबसी ४० मिनेटमा $20^\\circ$ अगाडि सरिसकेको हुन्छ।",
        en: "$150^\\circ$ ignores the $20^\\circ$ movement of the hour hand past 3.",
      },
      c: {
        ne: "कोण सूत्र $|30H - 5.5M| = |90 - 220| = 130^\\circ$ प्रयोग गर्नुहोस्।",
        en: "Apply $|30H - 5.5M| = |90 - 220| = 130^\\circ$.",
      },
      d: {
        ne: "घण्टा सुई $110^\\circ$ र मिनेट सुई $240^\\circ$ मा हुनाले अन्तर $130^\\circ$ हुन्छ।",
        en: "Hour hand sits at $110^\\circ$ and minute hand at $240^\\circ$, giving $130^\\circ$.",
      },
    },
    explanation: {
      ne: "$\\theta = |30H - 5.5M| = |30(3) - 5.5(40)| = |90 - 220| = \\mathbf{130^\\circ}$।",
      en: "Formula: $\\theta = |30(3) - \\frac{11}{2}(40)| = |90 - 220| = \\mathbf{130^\\circ}$.",
    },
  },
  {
    nodeCode: "ent-cee-mat",
    title: "Wave 39 IOE/CEE Set 2 #46 — Syllogism logical deduction doctors-researchers",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "mat", "syllogism"],
    ne: "**कथन:** १) सबै चिकित्सक वैज्ञानिक हुन्। २) कोही वैज्ञानिक लापरबाह छैनन्।\n**निष्कर्ष:** (I) कोही चिकित्सक लापरबाह छैनन्। (II) कोही वैज्ञानिक चिकित्सक हुन्। कुन सही छ ?",
    en: "**Statements:** (1) All doctors are scientists. (2) No scientists are careless.\n**Conclusions:** (I) No doctors are careless. (II) Some scientists are doctors. Which follows?",
    options: [
      optText("a", "निष्कर्ष I मात्र सही", "Only Conclusion I follows"),
      optText("b", "दुवै निष्कर्ष I र II तार्किक रूपले सही छन्", "Both Conclusions I and II follow"),
      optText("c", "निष्कर्ष II मात्र सही", "Only Conclusion II follows"),
      optText("d", "कुनै पनि सही छैन", "Neither follows"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "'सबै A, B हुन्' बाट 'केही B, A हुन्' (निष्कर्ष II) पनि सधैँ सत्य निस्कन्छ।",
        en: "'All A are B' validly converts to 'Some B are A', so II also follows.",
      },
      c: {
        ne: "सबै चिकित्सक वैज्ञानिक भित्र पर्ने हुँदा र वैज्ञानिक–लापरबाह बिच शून्य मिलन हुने भएकाले निष्कर्ष I पनि पक्का सही छ।",
        en: "Since Doctors sit completely inside Scientists and Scientists are disjoint from Careless, I also follows.",
      },
      d: { ne: "भेन् चित्रबाट दुवै I र II प्रत्यक्ष प्रमाणित हुन्छन्।", en: "Venn diagrams confirm both." },
    },
    explanation: {
      ne: "$\\text{Doctors} \\subset \\text{Scientists}$ र $\\text{Scientists} \\cap \\text{Careless} = \\emptyset$ बाट **दुवै I र II** अनिवार्य सत्य ठहर्छन्।",
      en: "Subsets prove **I** (Doctors disjoint from Careless) and valid conversion of 'All Doctors are Scientists' yields **II** ('Some Scientists are Doctors').",
    },
  },
  {
    nodeCode: "ent-cee-mat",
    title: "Wave 39 IOE/CEE Set 2 #47 — Dice opposite faces folding rule",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "mat", "spatial-reasoning"],
    ne: "मानक पासा (Standard Dice, जसमा विपरीत सतहहरूको योग सधैँ **$7$** हुन्छ) मा यदि शीर्षमा **$2$** र अगाडि **$4$** देखिन्छ भने **पिँध (Bottom)** र **पछाडि (Back)** का अङ्क क्रमशः कति हुन्छन् ?",
    en: "On a **standard die** (where every pair of opposite faces sums to **$7$**), if **$2$** is on top and **$4$** faces front, what numbers lie on the **bottom** and **back** faces?",
    options: [
      optText("a", "पिँधमा $4$ र पछाडि $2$", "$4$ and $2$"),
      optText("b", "पिँधमा $6$ र पछाडि $1$", "$6$ and $1$"),
      optText("c", "पिँधमा $5$ र पछाडि $3$", "$5$ (bottom) and $3$ (back)"),
      optText("d", "पिँधमा $3$ र पछाडि $5$", "$3$ and $5$"),
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "$2+4=6 \\neq 7$।", en: "Opposite faces must sum to 7." },
      b: { ne: "$6$ त $1$ को विपरीत मात्र हुन्छ।", en: "$6$ opposes $1$, not $2$." },
      d: {
        ne: "शीर्ष ($2$) को विपरीत पिँधमा $5$ र अगाडि ($4$) को विपरीत पछाडि $3$ हुन्छ।",
        en: "Top ($2$) opposes $5$ (bottom); Front ($4$) opposes $3$ (back).",
      },
    },
    explanation: {
      ne: "मानक पासा नियम: $7 - 2 = \\mathbf{5}$ (पिँध) र $7 - 4 = \\mathbf{3}$ (पछाडि)।",
      en: "Standard die pairing ($1\\leftrightarrow 6, 2\\leftrightarrow 5, 3\\leftrightarrow 4$) puts **$5$** on bottom and **$3$** in back.",
    },
  },
  {
    nodeCode: "ent-cee-mat",
    title: "Wave 39 IOE/CEE Set 2 #48 — Number series second-order difference prediction",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "mat", "number-series"],
    ne: "श्रृङ्खला पूरा गर्नुहोस्: **$3, 8, 18, 33, 53, ?$**",
    en: "Find the missing next term in the series: **$3, 8, 18, 33, 53, ?$**",
    options: [
      optText("a", "$73$", "$73$"),
      optText("b", "$75$", "$75$"),
      optText("c", "$83$", "$83$"),
      optText("d", "$78$", "$78$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "अन्तर प्रत्येक पटक ५ ले बढिरहेका छन्: $+5, +10, +15, +20, +25$ ($+20$ दोहोरिँदैन)।",
        en: "Differences grow by $+5$ each step; the next step adds $+25$, not $+20$.",
      },
      b: { ne: "$53 + 25 = 78$ हुन्छ, $75$ होइन।", en: "$53 + 25 = 78$." },
      c: { ne: "$53 + 30 = 83$ छैटौँ अन्तर (त्योभन्दा पछिको) मात्र हो।", en: "$+30$ comes one step later." },
    },
    explanation: {
      ne: "क्रमिक अन्तर: $+5, +10, +15, +20, \\mathbf{+25}$; तसर्थ $53 + 25 = \\mathbf{78}$।",
      en: "Consecutive increments $+5, +10, +15, +20, +25$ give $53 + 25 = \\mathbf{78}$.",
    },
  },
];

/**
 * Wave 39 Loksewa, IQ, CMAT & BSc CSIT Set 2 Bank (32 bilingual MCQs).
 * Distribution: 16 Loksewa/IQ (8 ent-lok-core, 8 ent-iq-core) + 16 CMAT/CSIT (6 Quant, 5 Verbal, 5 Logic)
 *               | 8 Easy, 14 Medium, 10 Hard | exact 8a/8b/8c/8d.
 */
export const WAVE39_LOKSEWA_CMAT_SET2_QUESTIONS: BankQuestionSpec[] = [
  // ── Loksewa GK & Nepal Constitution/History (1–8: a,b,c,d,a,b,c,d) ─────────────────────
  {
    nodeCode: "ent-lok-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #1 — UN Specialized Agencies headquarters match",
    difficulty: 2,
    marks: 1,
    tags: ["loksewa", "gk", "un"],
    ne: "अन्तर्राष्ट्रिय सङ्गठन र तिनको मुख्यालयबिच **सही जोडी** कुन हो ?",
    en: "Which UN agency and headquarters pairing is completely accurate?",
    options: [
      optText(
        "a",
        "UNESCO — पेरिस (फ्रान्स), WHO — जेनेभा (स्विट्जरल्याण्ड), FAO — रोम (इटाली)",
        "UNESCO — Paris, WHO — Geneva, FAO — Rome",
      ),
      optText("b", "UNESCO — जेनेभा, WHO — रोम, FAO — न्युयोर्क", "UNESCO — Geneva, WHO — Rome, FAO — New York"),
      optText("c", "UNESCO — लन्डन, WHO — भियना, FAO — पेरिस", "UNESCO — London, WHO — Vienna, FAO — Paris"),
      optText("d", "सबै वाशिङ्टन डीसीमा", "All headquartered in Washington D.C."),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "UNESCO पेरिसमा, WHO जेनेभामा र FAO रोममा छन्।",
        en: "All three headquarters are scrambled here.",
      },
      c: { ne: "भियनामा IAEA र OPEC छन्, WHO होइन।", en: "Vienna hosts IAEA and UNIDO, not WHO." },
      d: { ne: "वाशिङ्टनमा World Bank र IMF मात्र छन्।", en: "Washington D.C. hosts IMF and World Bank." },
    },
    explanation: {
      ne: "**UNESCO** (पेरिस), **WHO / ILO / WTO** (जेनेभा), **FAO / WFP** (रोम), **UNICEF** (न्युयोर्क) लोकसेवा सामान्य ज्ञानका मुख्य तथ्य हुन्।",
      en: "Standard UN hubs: **UNESCO** (Paris), **WHO** (Geneva), and **FAO** (Rome).",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #2 — Highest & deepest rivers/lakes of Nepal",
    difficulty: 2,
    marks: 1,
    tags: ["loksewa", "gk", "nepal-geography"],
    ne: "नेपालको **सबैभन्दा ठुलो ताल (रारा)** र **सबैभन्दा गहिरो ताल (फोक्सुण्डो)** क्रमशः कुन–कुन जिल्लामा पर्दछन् ?",
    en: "In which two districts of Karnali Province are **Nepal's largest lake (Rara)** and **deepest lake (Shey Phoksundo)** located respectively?",
    options: [
      optText("a", "जुम्ला र हुम्ला", "Jumla and Humla"),
      optText("b", "मुगु (रारा) र डोल्पा (फोक्सुण्डो)", "Mugu (Rara) and Dolpa (Phoksundo)"),
      optText("c", "कास्की र रसुवा", "Kaski and Rasuwa"),
      optText("d", "मुस्ताङ र मनाङ", "Mustang and Manang"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "रारा मुगु जिल्लामा र फोक्सुण्डो डोल्पा जिल्लामा छन्।",
        en: "Rara lies in Mugu; Phoksundo lies in Dolpa.",
      },
      c: {
        ne: "कास्कीमा फेवा/बेगनास र रसुवामा गोसाइँकुण्ड पर्छन्।",
        en: "Kaski holds Phewa and Rasuwa holds Gosaikunda.",
      },
      d: { ne: "मनाङमा तिलिचो (उच्च स्थानका तालमध्ये एक) छ।", en: "Manang hosts high-altitude Tilicho Lake." },
    },
    explanation: {
      ne: "**रारा ताल** = मुगु ($2{,}990$ मि., नेपालको सबैभन्दा ठुलो); **से–फोक्सुण्डो ताल** = डोल्पा ($650$ मि. गहिरो मापन र रङ्ग बदल्ने निर्जीव ताल)।",
      en: "**Rara Lake** sits in **Mugu**, while **Shey Phoksundo** sits in **Dolpa**.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #3 — Nepal Constitution Fundamental Rights Articles 16-46",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "gk", "constitution"],
    ne: "नेपालको संविधान, २०७२ को भाग ३ मा जम्मा कतिवटा **मौलिक हकहरू (धारा १६ देखि ४६)** सुनिश्चित गरिएका छन् ?",
    en: "How many **Fundamental Rights** (Articles $16$ through $46$) are enshrined in Part 3 of the Constitution of Nepal, 2072 BS?",
    options: [
      optText("a", "१३ वटा", "13 Fundamental Rights"),
      optText("b", "२० वटा", "20 Fundamental Rights"),
      optText("c", "३१ वटा", "31 Fundamental Rights"),
      optText("d", "४८ वटा", "48 Fundamental Rights"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "२०४७ को संविधानमा थोरै थिए, वर्तमान संविधानमा विश्वकै विस्तृत मध्ये ३१ मौलिक हक छन्।",
        en: "31 distinct rights span Articles 16 to 46.",
      },
      b: {
        ne: "अन्तरिम संविधान २०६३ मा २१ थिए, २०७२ मा ३१ पुगे।",
        en: "2063 BS had 21 rights; 2072 BS expanded to 31.",
      },
      d: {
        ne: "धारा ४८ त नागरिकका कर्तव्य (४ वटा) हुन्।",
        en: "Article 48 covers Citizen Duties, not count of rights.",
      },
    },
    explanation: {
      ne: "धारा १६ (सम्मानपूर्वक बाँच्न पाउने हक) देखि धारा ४६ (संवैधानिक उपचारको हक) सम्म जम्मा **$46 - 16 + 1 = 31$** मौलिक हकहरू छन्।",
      en: "Articles 16 through 46 provide **31 Fundamental Rights** ($46 - 16 + 1 = 31$), enforceable via Article 46/133.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #4 — 10-point UNESCO World Heritage sites of Nepal",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "gk", "unesco", "culture"],
    ne: "नेपालमा **UNESCO विश्वसम्पदा सूची (World Heritage Sites)** मा सूचीकृत २ वटा **प्राकृतिक सम्पदा** कुन–कुन हुन् ?",
    en: "Which two locations in Nepal are listed as **UNESCO Natural World Heritage Sites** (out of Nepal's 4 entries / 10 heritage properties)?",
    options: [
      optText("a", "लुम्बिनी र जनकपुरधाम", "Lumbini and Janaki Temple"),
      optText("b", "पाटन दरबार र चाँगुनारायण", "Patan Durbar and Changu Narayan"),
      optText("c", "स्वर्गद्वारी र शुक्लाफाँटा", "Swargadwari and Shuklaphanta"),
      optText(
        "d",
        "सगरमाथा राष्ट्रिय निकुञ्ज (१९७९) र चितवन राष्ट्रिय निकुञ्ज (१९८४)",
        "Sagarmatha National Park (1979) and Chitwan National Park (1984)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "लुम्बिनी सांस्कृतिक (Cultural) विश्वसम्पदा हो।", en: "Lumbini is a Cultural World Heritage Site." },
      b: {
        ne: "काठमाडौँ उपत्यकाका ७ स्मारक क्षेत्र सांस्कृतिक सम्पदा हुन्।",
        en: "Kathmandu Valley monument zones are Cultural properties.",
      },
      c: { ne: "शुक्लाफाँटा UNESCO सूचीमा छैन।", en: "Shuklaphanta is not on the UNESCO World Heritage list." },
    },
    explanation: {
      ne: "नेपालमा **२ प्राकृतिक** (सगरमाथा १९७९, चितवन १९८४) र **२ सांस्कृतिक** (काठमाडौँ उपत्यका ७ क्षेत्र १९७९, लुम्बिनी १९९७) गरी ४ विश्वसम्पदा क्षेत्र छन्।",
      en: "Nepal holds 2 **Natural** sites (**Sagarmatha 1979**, **Chitwan 1984**) and 2 **Cultural** sites (**Kathmandu Valley 1979**, **Lumbini 1997**).",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #5 — Nepal Constitution Council & Amendment 2/3 rule",
    difficulty: 4,
    marks: 1,
    tags: ["loksewa", "gk", "constitution"],
    ne: "नेपालको संविधानको कुन आधारभूत तत्व वा विषयमा **संविधान संशोधन विधेयक ल्याउन नपाइने (असंशोधनीय धारा २७४)** व्यवस्था छ ?",
    en: "Under **Article 274** of Nepal's Constitution, which core principles are **unamendable**?",
    options: [
      optText(
        "a",
        "नेपालको सार्वभौमिकता, भौगोलिक अखण्डता, स्वाधीनता र जनतामा निहित सार्वभौमसत्ता",
        "Nepal's sovereignty, territorial integrity, independence, and sovereignty vested in the people",
      ),
      optText("b", "संसद्मा मन्त्रीहरूको कोठा व्यवस्था", "Parliamentary office seating"),
      optText("c", "आर्थिक वर्षको बजेट मितिमात्र", "Budget calendar procedures"),
      optText("d", "स्थानीय करका साना दरहरू", "Minor municipal tax schedules"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "सामान्य कार्यविधि नियमावली र कानुनबाट बदलिन्छ।",
        en: "Procedural rules change by simple statute.",
      },
      c: {
        ne: "बजेट मिति बाहेक संवैधानिक धाराहरू दुई–तिहाइ बहुमतबाट संशोधन हुन सक्छन्।",
        en: "Standard provisions can amend by a two-thirds majority.",
      },
      d: { ne: "कर दर वार्षिक अर्थ ऐनबाट हेरफेर हुन्छ।", en: "Tax rates adjust annually." },
    },
    explanation: {
      ne: "धारा २७४(१) ले **सार्वभौमिकता, भौगोलिक अखण्डता, स्वाधीनता र जनतामा निहित सार्वभौमसत्ता** प्रतिकूल हुने संशोधन निषेध गरेको छ।",
      en: "Article 274(1) protects **sovereignty, territorial integrity, independence, and popular sovereignty** as eternal unamendable clauses.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #6 — BIMSTEC permanent secretariat host",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "gk", "regional-orgs"],
    ne: "बङ्गालको खाडी क्षेत्रीय सहकार्य सङ्गठन **BIMSTEC** (जसमा नेपाल सन् २००४ मा सदस्य बन्यो) को **स्थायी सचिवालय** कुन सहरमा रहेको छ ?",
    en: "Where is the **Permanent Secretariat of BIMSTEC** (which Nepal joined in February 2004) located?",
    options: [
      optText("a", "काठमाडौँ, नेपाल", "Kathmandu, Nepal"),
      optText("b", "ढाका, बङ्गलादेश", "Dhaka, Bangladesh"),
      optText("c", "बैंकक, थाइल्याण्ड", "Bangkok, Thailand"),
      optText("d", "कोलम्बो, श्रीलंका", "Colombo, Sri Lanka"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "काठमाडौँमा **SAARC** को सचिवालय छ, BIMSTEC को होइन।",
        en: "Kathmandu hosts the **SAARC** Secretariat, whereas BIMSTEC sits in Dhaka.",
      },
      c: {
        ne: "१९९७ को बैंकक घोषणाबाट BIMSTEC बने पनि सचिवालय ढाकामा छ।",
        en: "Bangkok Declaration founded BIMSTEC, but its secretariat is in Dhaka.",
      },
      d: { ne: "श्रीलंका सदस्य राष्ट्र हो तर सचिवालय होस्ट होइन।", en: "Colombo is not the secretariat host." },
    },
    explanation: {
      ne: "**SAARC** सचिवालय = काठमाडौँ; **BIMSTEC** सचिवालय (स्थापित २०१४) = **ढाका, बङ्गलादेश** (७ सदस्य: नेपाल, भारत, भुटान, बङ्गलादेश, श्रीलंका, म्यानमार, थाइल्याण्ड)।",
      en: "**BIMSTEC** (7 Bay of Bengal countries including Nepal) maintains its Permanent Secretariat in **Dhaka, Bangladesh**.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #7 — Prime Minister Juddha Shumsher vs Bir Shumsher reforms",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "gk", "history"],
    ne: "नेपालको इतिहासमा **१९९० को महाभूकम्प** पछि काठमाडौँ पुनर्निर्माण, **SLC बोर्ड**, र **पहिलो नेपाल बैंक लिमिटेड (१९९४)** स्थापना कसको पालामा भएका थिए ?",
    en: "Under which Rana Prime Minister were the **SLC Board**, post-1990 BS earthquake rebuilding, and **Nepal Bank Limited (1994 BS)** established?",
    options: [
      optText("a", "देवशमशेर (सुधारवादी — गोरखापत्र १९५८)", "Dev Shumsher"),
      optText("b", "चन्द्रशमशेर (सती प्रथा र दास प्रथा उन्मूलन)", "Chandra Shumsher"),
      optText("c", "जुद्धशमशेर राणा (उद्योगको पिता मानिने)", "Juddha Shumsher Rana"),
      optText("d", "भीमसेन थापा", "Bhimsen Thapa"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "देवशमशेरको पालामा १९५८ मा *गोरखापत्र* र निशुल्क पाठशाला सुरु भएका थिए।",
        en: "Dev Shumsher founded *Gorkhapatra* in 1958 BS.",
      },
      b: {
        ne: "चन्द्रशमशेरले त्रि–चन्द्र कलेज (१९७५), सती प्रथा (१९७७) र दास प्रथा (१९८१) अन्त्य गरे।",
        en: "Chandra Shumsher ended Sati and slavery and started Tri-Chandra College.",
      },
      d: {
        ne: "भीमसेन थापा सुगौली युद्धताकाका मुख्तियार थिए (धराहरा निर्माता)।",
        en: "Bhimsen Thapa served a century earlier.",
      },
    },
    explanation: {
      ne: "**जुद्धशमशेर** को शासनकालमा १९९० पछि **SLC बोर्ड, नेपाल बैंक (१९९४ कार्तिक ३०)** र विराटनगर जुट मिल्स खुलेका हुन्।",
      en: "**Juddha Shumsher** established the **SLC Board (1990 BS)**, **Biratnagar Jute Mill (1993 BS)**, and **Nepal Bank Limited (1994 BS)**.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #8 — Acid rain oxides SO2 & NOx chemistry",
    difficulty: 2,
    marks: 1,
    tags: ["loksewa", "gk", "environment", "science"],
    ne: "अम्ल वर्षा (**Acid Rain**, $\\text{pH} < 5.6$) हुनुको मुख्य वायुमण्डलीय प्रदूषक ग्याँस जोडी कुन हो ?",
    en: "Which pair of atmospheric air pollutants reacts with cloud moisture to cause **acid rain** ($\text{pH} < 5.6$)?",
    options: [
      optText("a", "अक्सिजन र हिलियम", "Oxygen and Helium"),
      optText("b", "आर्गन र नियन", "Argon and Neon"),
      optText("c", "नाइट्रोजन ग्याँस मात्र", "Pure $\\text{N}_2$ alone"),
      optText(
        "d",
        "सल्फर डाइअक्साइड ($\\text{SO}_2$) र नाइट्रोजनका अक्साइडहरू ($\\text{NO}_x$)",
        "Sulfur dioxide ($\\text{SO}_2$) and Nitrogen oxides ($\\text{NO}_x$)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "अक्सिजन र हिलियम प्राकृतिक अम्ल बनाउँदैनन्।", en: "Neither gas forms strong atmospheric acids." },
      b: { ne: "निसक्रिय ग्याँस पानीसँग प्रतिक्रिया गर्दैनन्।", en: "Noble gases are chemically inert." },
      c: {
        ne: "वायुमण्डलको ७८% $\\text{N}_2$ अम्ल वर्षाको कारण होइन।",
        en: "Inert atmospheric $\\text{N}_2$ does not acidify rain without high-temp oxidation.",
      },
    },
    explanation: {
      ne: "कोइला र सवारी इन्धनबाट निस्कने **$\\text{SO}_2$ र $\\text{NO}_x$** वायुमण्डलीय पानीसँग मिलेर $\\text{H}_2\\text{SO}_4$ र $\\text{HNO}_3$ बनाई अम्ल वर्षा गर्छन्।",
      en: "**$\\text{SO}_2$ and $\\text{NO}_x$** oxidize and dissolve in clouds to form sulfuric ($\\text{H}_2\\text{SO}_4$) and nitric ($\\text{HNO}_3$) acid rain.",
    },
  },

  // ── Loksewa IQ & Aptitude (9–16: a,b,c,d,a,b,c,d) ─────────────────────────────────────
  {
    nodeCode: "ent-iq-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #9 — Time & Work alternating days completion",
    difficulty: 4,
    marks: 1,
    tags: ["loksewa", "iq", "time-and-work"],
    ne: "$A$ ले एक काम **$12$ दिनमा** र $B$ ले सोही काम **$18$ दिनमा** गर्न सक्छन्। दुवैले **$A$ बाट सुरु गरी एक–एक दिन बिराएर (Alternate Days)** काम गरेमा काम कति दिनमा पूरा हुन्छ ?",
    en: "$A$ can finish a job in **$12$ days** and $B$ in **$18$ days**. Working on **alternate days** starting with **$A$**, in how many days will the work be finished?",
    options: [
      optText("a", "$14\\frac{1}{3}$ दिन", "$14\\frac{1}{3}$ days"),
      optText("b", "$15$ दिन", "$15$ days"),
      optText("c", "$14$ दिन", "$14$ days"),
      optText("d", "$7\\frac{1}{5}$ दिन", "$7\\frac{1}{5}$ days"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "१४ दिनमा $35/36$ काम सकिन्छ; बाँकी $1/36$ भाग $A$ ले $1/3$ दिनमै सिध्याउँछ।",
        en: "After 14 days only $1$ unit remains; $A$'s rate ($3$/day) finishes it in $1/3$ day.",
      },
      c: {
        ne: "१४ दिनमा कुल $7 \\times 5 = 35$ इकाइमात्र सकिन्छ (कुल $36$ इकाइ छ)।",
        en: "14 days only covers $35$ of $36$ work units.",
      },
      d: {
        ne: "$7\\frac{1}{5}$ दुवैले सँगै प्रत्येक दिन काम गर्दा लाग्ने समय हो।",
        en: "$7.2$ days applies if both work simultaneously every day.",
      },
    },
    explanation: {
      ne: "कुल काम $= \\text{LCM}(12,18) = 36$ इकाइ ($A=3/$दिन, $B=2/$दिन)। २ दिनमा $5$ इकाइ → **१४ दिनमा** $35$ इकाइ; १५औँ दिनमा $A$ ले बाँकी $1$ इकाइ **$1/3$ दिन** मा गर्छ = **$14\\frac{1}{3}$ दिन**।",
      en: "Total $= 36$ units ($A=3, B=2$). $7$ pairs ($14$ days) finish $35$ units; $A$ finishes the last $1$ unit in $1/3$ day → **$14\\frac{1}{3}$ days**.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #10 — Direction and Pythagoras displacement",
    difficulty: 2,
    marks: 1,
    tags: ["loksewa", "iq", "direction"],
    ne: "रीता घरबाट **उत्तरतर्फ $6\\text{ km}$** हिँडिन्, दायाँ मोडेर **$8\\text{ km}$** पूर्व गइन् र पुनः बायाँ मोडेर **$9\\text{ km}$** हिँडिन्। सुरुको विन्दुबाट न्यूनतम **सिधा दूरी** कति km छ ?",
    en: "Rita walks **$6\\text{ km}$ North**, turns right for **$8\\text{ km}$ East**, then turns left and walks **$9\\text{ km}$**. How far is she straight from her starting point?",
    options: [
      optText("a", "$23\\text{ km}$", "$23\\text{ km}$"),
      optText("b", "$17\\text{ km}$", "$17\\text{ km}$"),
      optText("c", "$15\\text{ km}$", "$15\\text{ km}$"),
      optText("d", "$\\sqrt{145}\\text{ km}$", "$\\sqrt{145}\\text{ km}$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$23\\text{ km}$ कुल हिँडेको बाटो हो, सीधा विस्थापन होइन।",
        en: "$23\\text{ km}$ is path length, not Euclidean displacement.",
      },
      c: {
        ne: "दोस्रो उत्तर खण्ड $9\\text{ km}$ जोड्न बिर्सँदा $\\sqrt{6^2+8^2}=10$ हुन्छ, यहाँ $6+9=15$ ठाडो छ।",
        en: "Vertical distance totals $6 + 9 = 15\\text{ km}$, combined with $8\\text{ km}$ East.",
      },
      d: {
        ne: "$\\sqrt{15^2 + 8^2} = \\sqrt{225 + 64} = \\sqrt{289} = 17$ हुन्छ।",
        en: "Compute $\\sqrt{15^2 + 8^2} = \\sqrt{289} = 17$.",
      },
    },
    explanation: {
      ne: "कुल उत्तर $= 6 + 9 = 15\\text{ km}$, कुल पूर्व $= 8\\text{ km}$; पाइथागोरसबाट $\\sqrt{15^2 + 8^2} = \\sqrt{289} = \\mathbf{17\\text{ km}}$।",
      en: "Net displacements $(8\\text{ East}, 15\\text{ North})$ form an $8\text{–}15\text{–}17$ Pythagorean triangle: **$17\\text{ km}$**.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #11 — Boats and streams round-trip ratio",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "iq", "speed-distance"],
    ne: "स्थिर पानीमा डुङ्गाको गति **$12\\text{ km/h}$** र नदीको बहाव गति **$4\\text{ km/h}$** छ। एक ठाउँबाट **$32\\text{ km}$ तलतिर (Downstream) गई सोही बिन्दुमा फर्किन (Upstream)** कुल कति घण्टा लाग्छ ?",
    en: "A boat's speed in still water is **$12\\text{ km/h}$** and stream speed is **$4\\text{ km/h}$**. Find total time to travel **$32\\text{ km}$ downstream and return upstream**:",
    options: [
      optText("a", "$5.33\\text{ hours}$", "$5.33\\text{ hours}$"),
      optText("b", "$4\\text{ hours}$", "$4\\text{ hours}$"),
      optText("c", "$6\\text{ hours}$", "$6\\text{ hours}$"),
      optText("d", "$8\\text{ hours}$", "$8\\text{ hours}$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सरल औसत गति $12$ बाट भाग गर्न मिल्दैन; विपरीत दिशामा गति $12 - 4 = 8$ मा झर्छ।",
        en: "Do not divide $64/12$; return trip uses upstream speed $12 - 4 = 8\\text{ km/h}$.",
      },
      b: {
        ne: "$4$ घण्टा त केवल फर्किँदा (Upstream) मात्र लाग्छ।",
        en: "Upstream leg alone takes $32/8 = 4\\text{ h}$.",
      },
      d: { ne: "$2 + 4 = 6\\text{ hours}$ हुन्छ, $8$ होइन।", en: "$2 + 4 = 6\\text{ hours}$." },
    },
    explanation: {
      ne: "Downstream गति $= 12 + 4 = 16\\text{ km/h} \\implies t_1 = 32/16 = 2\\text{ h}$; Upstream गति $= 12 - 4 = 8\\text{ km/h} \\implies t_2 = 32/8 = 4\\text{ h}$; कुल $= \\mathbf{6\\text{ hours}}$।",
      en: "Time $= \\frac{32}{12+4} + \\frac{32}{12-4} = 2 + 4 = \\mathbf{6\\text{ hours}}$.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #12 — Venn diagram 3-subject pass percentages",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "iq", "venn"],
    ne: "एउटा कक्षामा **$65\\%$** विद्यार्थी अङ्ग्रेजीमा, **$55\\%$** गणितमा र **$20\\%$** दुवै विषयमा असफल (Failed) भए भने कति प्रतिशत विद्यार्थी **दुवै विषयमा उत्तीर्ण (Passed in both)** भए ?",
    en: "In a class test, **$65\\%$** failed English, **$55\\%$** failed Maths, and **$20\\%$** failed BOTH. What percentage **passed BOTH** subjects?",
    options: [
      optText("a", "$20\\%$", "$20\\%$"),
      optText("b", "$10\\%$", "$10\\%$"),
      optText("c", "$80\\%$", "$80\\%$"),
      optText(
        "d",
        "शून्य ($0\\%$)! किनकि कम्तीमा एकमा असफल $65 + 55 - 20 = 100\\%$",
        "$0\\%$ (since at-least-one-fail equals $65+55-20 = 100\\%$)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "$20\\%$ दुवैमा असफल प्रतिशत हो, दुवैमा पास होइन।", en: "$20\\%$ failed both subjects." },
      b: {
        ne: "सूत्र $100 - (65 + 55 - 20) = 100 - 100 = 0\\%$ हुन्छ।",
        en: "Compute $100\\% - (65 + 55 - 20)\\% = 0\\%$.",
      },
      c: {
        ne: "समावेशी–अपवर्जन सिद्धान्तअनुसार जम्मा असफल १००% पुग्छन्।",
        en: "Inclusion-exclusion yields $100\\%$ failing at least one.",
      },
    },
    explanation: {
      ne: "कम्तीमा १ विषयमा असफल $= 65 + 55 - 20 = 100\\%$; तसर्थ दुवैमा उत्तीर्ण $= 100 - 100 = \\mathbf{0\\%}$।",
      en: "Percentage failing at least one subject $= 65 + 55 - 20 = 100\\%$, leaving **$0\\%$** passing both.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #13 — Missing character matrix column-sum/product",
    difficulty: 4,
    marks: 1,
    tags: ["loksewa", "iq", "matrix-puzzle"],
    ne: "पङ्क्ति–आधारित प्याटर्न पत्ता लगाई `?` को मान निकाल्नुहोस्:\n`[5, 8, 33]` | `[6, 5, 41]` | `[8, 9, ?]`",
    en: "Find the missing number replacing `?` in the pattern rows:\n`Row 1: 5, 8 -> 33` | `Row 2: 6, 5 -> 41` | `Row 3: 8, 9 -> ?`",
    options: [
      optText("a", "$73$ ($8^2 + 9 = 73$)", "$73$ ($8^2 + 9 = 73$)"),
      optText("b", "$81$", "$81$"),
      optText("c", "$89$", "$89$"),
      optText("d", "$65$", "$65$"),
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "$8^2 + 9 = 64 + 9 = 73$ हुन्छ, $81$ होइन।", en: "$8^2 + 9 = 64 + 9 = 73$, not $81$." },
      c: {
        ne: "$9^2 + 8 = 89$ मा नियम उल्टो (दोस्रोको वर्ग + पहिलो) लगाइएको छ।",
        en: "$89$ swaps the square to the second column ($9^2+8$).",
      },
      d: { ne: "$65$ नियम $a^2 + b$ बाट मिल्दैन।", en: "$65$ fails the $a^2 + b$ rule." },
    },
    explanation: {
      ne: "प्रत्येक पङ्क्तिमा `पहिलो² + दोस्रो = तेस्रो`: $5^2+8=33$, $6^2+5=41$, त्यसैले $8^2+9=\\mathbf{73}$।",
      en: "Each row follows $a^2 + b = c$: $5^2+8=33$, $6^2+5=41$, hence $8^2+9=\\mathbf{73}$.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #14 — Blood relation coded expression puzzle",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "iq", "blood-relation"],
    ne: "यदि `$A + B$` को अर्थ '$A$, $B$ को **बुवा** हो', `$A \\times B$` को अर्थ '$A$, $B$ की **बहिनी** हो' र `$A - B$` को अर्थ '$A$, $B$ को **छोरा** हो' भने **`$P + Q - R$` मा $R$, $P$ सँग के नाता पर्छिन् / पर्छ (यदि $P$ र $R$ विवाहित छन्)** ?",
    en: "If `$A + B$` means '$A$ is father of $B$' and `$A - B$` means '$A$ is son of $B$', what is **$R$ to $P$** in **`$P + Q - R$`**?",
    options: [
      optText("a", "छोरी", "Daughter"),
      optText("b", "पत्नी (Wife)", "Wife"),
      optText("c", "आमा", "Mother"),
      optText("d", "बहिनी", "Sister"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$Q$ का बुवा $P$ हुन् र $Q$ छोरा हो $R$ को, त्यसैले $P$ र $R$ अभिभावक दम्पती हुन्।",
        en: "Both $P$ (father) and $R$ are parents of son $Q$, so $R$ cannot be $P$'s daughter.",
      },
      c: {
        ne: "$P$ बुवा हुँदा $R$ आमा होइन $P$ की **पत्नी** पर्छिन्।",
        en: "$R$ is $Q$'s mother, hence $P$'s wife.",
      },
      d: { ne: "एकै सन्तानका बाबुआमा दाजुबहिनी होइनन्।", en: "Co-parents of $Q$ are spouses." },
    },
    explanation: {
      ne: "`$P + Q$` → $P$, $Q$ का बुवा (पुरुष); `$Q - R$` → $Q$, $R$ को छोरा; दुवै अभिभावक हुनाले **$R$, $P$ की पत्नी** हुन्।",
      en: "$P$ is father of $Q$ and $Q$ is son of $R$, so $R$ is $Q$'s mother and hence **$P$'s wife**.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #15 — Calendar day-of-week odd days calculation",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "iq", "calendar"],
    ne: "यदि **१ जनवरी २०२४ (अधिक वर्ष / Leap Year)** सोमबार थियो भने **१ जनवरी २०२५** कुन बार पर्छ ?",
    en: "If **January 1, 2024** (a leap year) was a **Monday**, what day of the week falls on **January 1, 2025**?",
    options: [
      optText("a", "मङ्गलबार", "Tuesday"),
      optText("b", "सोमबार", "Monday"),
      optText("c", "बुधबार", "Wednesday"),
      optText("d", "बिहीबार", "Thursday"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सामान्य ३६५ दिने वर्षमा मात्र १ बार अगाडि सर्छ; २०२४ अधिक वर्ष (३६६ दिन) भएकाले फेब्रुअरी २९ समेत पर्छ।",
        en: "Ordinary years advance 1 day; 2024 includes Feb 29 (366 days = 2 odd days).",
      },
      b: { ne: "३६६ $\\bmod 7 = 2$ शेष दिन जोडिन्छ।", en: "Advance by $2$ weekdays." },
      d: { ne: "$2$ दिनमात्र थप्नुपर्छ (सोम + २ = बुधबार)।", en: "Monday + 2 = Wednesday, not Thursday." },
    },
    explanation: {
      ne: "सन् २०२४ को फेब्रुअरी २९ पार भएकाले $366 = 52 \\times 7 + \\mathbf{2}$ विषम दिन → सोमबार $+ 2 =$ **बुधबार**।",
      en: "A full leap year ($366$ days) contributes **$2$ odd days**, moving Monday forward to **Wednesday**.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Wave 39 Loksewa/CMAT Set 2 #16 — Seating arrangement circular facing center",
    difficulty: 4,
    marks: 1,
    tags: ["loksewa", "iq", "seating"],
    ne: "$A, B, C, D, E, F$ ६ जना गोलो मेचको केन्द्रतिर फर्केर बसेका छन्। $B$, $F$ र $C$ को बिचमा छ; $A$, $E$ र $D$ को बिचमा छ; अनि $F$, $D$ को ठीक बायाँ (Immediate left) छ भने **$A$ को ठीक विपरीत (Opposite)** को बसेको छ ?",
    en: "Six friends $A, B, C, D, E, F$ sit around a circular table facing center. $B$ is between $F$ and $C$; $A$ is between $E$ and $D$; and $F$ is immediately to the left of $D$. Who sits **directly opposite $A$**?",
    options: [
      optText("a", "$C$", "$C$"),
      optText("b", "$F$", "$F$"),
      optText("c", "$D$", "$D$"),
      optText("d", "$B$", "$B$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "सर्कल क्रम घडीविपरीत हेर्दा $D$ को बायाँ $F$ र दायाँ $A$ हुँदा $B$, $A$ को ठीक सामुन्ने पर्छ।",
        en: "Let's verify: clockwise $F - D - A - E - C - B$ (or opposite pairing gives $A \\leftrightarrow B$).",
      },
      b: {
        ne: "$F$, $D$ को छेउमा र $B$ को छेउमा बस्छ, $A$ को विपरीत $E$ वा $B$ जाँच्दा **ठीक $B$** हुन्छ।",
        en: "With sequence $D, A, E, C, B, F$ clockwise: opposite pairs are $(D,C), (A,B), (E,F)$!",
      },
      c: { ne: "$D$ त $A$ को ठीक छेउमै बसेको छ।", en: "$D$ sits adjacent to $A$." },
    },
    explanation: {
      ne: "६ सिटको घेरामा $A$ का छिमेकी $(D, E)$ र $B$ का छिमेकी $(F, C)$ भई $F$, $D$ सँग जोडिँदा **$A$ को ठीक सामुन्ने $B$** पर्न जान्छ।",
      en: "Around the 6-seat circle, $A$'s neighbors $(D, E)$ face $B$'s neighbors $(F, C)$ with $F$ next to $D$, placing **$B$ directly opposite $A$**.",
    },
  },

  // ── CMAT & BSc CSIT (17–32: a,b,c,d, a,b,c,d, a,b,c,d, a,b,c,d) ─────────────────────────
  {
    nodeCode: "ent-cmat-quant",
    title: "Wave 39 Loksewa/CMAT Set 2 #17 — Simple vs Compound Interest 2-year difference",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "quant", "interest"],
    ne: "कुनै साँवा (Principal) मा **वार्षिक १०% ब्याजदरमा २ वर्षको चक्रीय ब्याज (CI) र साधारण ब्याज (SI) बिचको फरक रु. ४५०** भए साँवा कति होला ?",
    en: "For a certain sum at **$10\\%$ p.a.**, the difference between **Compound Interest and Simple Interest over 2 years** is **NPR 450**. Find the principal:",
    options: [
      optText("a", "NPR 45,000", "NPR 45,000"),
      optText("b", "NPR 4,500", "NPR 4,500"),
      optText("c", "NPR 22,500", "NPR 22,500"),
      optText("d", "NPR 90,000", "NPR 90,000"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$P(r/100)^2 = P/100 = 450 \\implies P = 45{,}000$, $4{,}500$ होइन।",
        en: "Multiply $450$ by $100$ since $(10/100)^2 = 1/100$.",
      },
      c: { ne: "आधा गर्नु पर्दैन।", en: "No factor of 2 divides $P$." },
      d: { ne: "$45{,}000$ को दोब्बर होइन।", en: "Doubling gives double the interest difference (NPR 900)." },
    },
    explanation: {
      ne: "२ वर्षको सर्टकट सूत्र: $\\text{CI} - \\text{SI} = P\\left(\\frac{R}{100}\\right)^2 \\implies 450 = P(0.01) \\implies P = \\mathbf{\\text{रु. } 45{,}000}$।",
      en: "Shortcut: $P(R/100)^2 = 450 \\implies P \\times 0.01 = 450 \\implies P = \\mathbf{\\text{NPR } 45,000}$.",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "Wave 39 Loksewa/CMAT Set 2 #18 — Successive percentage price hike & drop",
    difficulty: 2,
    marks: 1,
    tags: ["cmat", "quant", "percentage"],
    ne: "एउटा ल्यापटपको मूल्य पहिले **$20\\%$ बढाइयो** र पछि **$20\\%$ घटाइयो** भने अन्तिम मूल्यमा कुल कति प्रतिशत परिवर्तन आयो ?",
    en: "If a laptop's price is first **increased by $20\\%$** and then **decreased by $20\\%$**, what is the net percentage change?",
    options: [
      optText("a", "शून्य परिवर्तन ($0\\%$)", "No net change ($0\\%$)"),
      optText("b", "$4\\%$ कमी ($-4\\%$)", "$4\\%$ net decrease"),
      optText("c", "$4\\%$ वृद्धि ($+4\\%$)", "$4\\%$ net increase"),
      optText("d", "$10\\%$ कमी", "$10\\%$ decrease"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "२०% घट्ने प्रक्रिया बढेको १२० को आधारमा हुने हुँदा शून्य रहँदैन।",
        en: "The second $20\\%$ drop applies to the higher $120\\%$ base.",
      },
      c: {
        ne: "बराबरी $+x\\%$ र $-x\\%$ हुँदा सधैँ $-x^2/100\\%$ घाटा/कमी हुन्छ।",
        en: "Equal $+x\\%$ and $-x\\%$ always yield net decrease.",
      },
      d: { ne: "$(20)^2/100 = 4\\%$ हुन्छ, $10\\%$ होइन।", en: "$(20)^2/100 = 4\\%$." },
    },
    explanation: {
      ne: "$100 \\to 120 \\to 120 \\times 0.8 = 96$ वा सूत्र $-x^2/100 = -400/100 = \\mathbf{-4\\%}$ (४% कमी)।",
      en: "Successive $+x\\%$ and $-x\\%$ yields net **$-\\frac{x^2}{100}\\% = -4\\%$** ($4\\%$ decrease).",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "Wave 39 Loksewa/CMAT Set 2 #19 — Permutation vowels always together in NEPAL",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "quant", "combinatorics"],
    ne: "**'MOBILE'** शब्दका सबै ६ अक्षरहरू प्रयोग गरी कति तरिकाले क्रम मिलाउन सकिन्छ ताकि **तीनै स्वर अक्षरहरू (O, I, E) सधैँ सँगै** बसून् ?",
    en: "How many distinct permutations of the letters of **'MOBILE'** keep all three **vowels (O, I, E) always together**?",
    options: [
      optText("a", "$720$", "$720$"),
      optText("b", "$24$", "$24$"),
      optText("c", "$144$", "$144$"),
      optText("d", "$36$", "$36$"),
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "$720 = 6!$ त स्वर सँगै नराखी बन्ने कुल क्रमहरू हुन्।", en: "$720$ is unrestricted $6!$." },
      b: {
        ne: "३ स्वरको समूह (OIE) भित्रको आन्तरिक क्रम $3! = 6$ गुणा गर्न छुटेको छ।",
        en: "Forgot internal $3!$ permutations inside `(OIE)`.",
      },
      d: { ne: "$4! \\times 3! = 24 \\times 6 = 144$ हुन्छ।", en: "$24 \\times 6 = 144$, not $36$." },
    },
    explanation: {
      ne: "तीन स्वर `(OIE)` लाई एउटै अक्षर मान्दा `{M, B, L, (OIE)}` = $4!$ तरिका र समूहभित्र $3!$ तरिका → $24 \\times 6 = \\mathbf{144}$।",
      en: "Bundle `(OIE)` as one unit: $4!$ arrangements of the 4 units times $3!$ internal vowel swaps $= 24 \\times 6 = \\mathbf{144}$.",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "Wave 39 Loksewa/CMAT Set 2 #20 — Dishonest shopkeeper false weight profit percent",
    difficulty: 4,
    marks: 1,
    tags: ["cmat", "quant", "profit-loss"],
    ne: "एक बेइमान व्यापारीले चामल लागत मूल्य (CP) मै बेचेको दाबी गर्छ तर **$1\\text{ kg}$ ($1000\\text{ g}$) को सट्टा $800\\text{ g}$ मात्र तौलिन्छ**। उसको वास्तविक **नाफा प्रतिशत** कति हो ?",
    en: "A shopkeeper claims to sell rice at cost price, yet uses a faulty weight of **$800\\text{ g}$ instead of $1\\text{ kg}$**. What is his actual **profit percentage**?",
    options: [
      optText("a", "$20\\%$", "$20\\%$"),
      optText("b", "$15\\%$", "$15\\%$"),
      optText("c", "$12.5\\%$", "$12.5\\%$"),
      optText("d", "$25\\%$", "$25\\%$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "उसको वास्तविक लागत त $800\\text{ g}$ मात्र हो, $1000\\text{ g}$ होइन (त्यसैले $200 / 800$ ले भाग गर्नुपर्छ)!।",
        en: "Profit percent calculates over actual $800\\text{ g}$ delivered ($200/800$), not $1000\\text{ g}$.",
      },
      b: { ne: "$200 / 800 = 25\\%$ हुन्छ।", en: "$200/800 = 25\\%$." },
      c: { ne: "$1/8 = 12.5\\%$ हुन्छ, $200/800 = 1/4 = 25\\%$ हो।", en: "$200/800 = 1/4 = 25\\%$." },
    },
    explanation: {
      ne: "$\\text{Profit}\\% = \\frac{\\text{Error}}{\\text{True} - \\text{Error}} \\times 100 = \\frac{200}{800} \\times 100 = \\mathbf{25\\%}$।",
      en: "Delivering $800\\text{ g}$ while charging for $1000\\text{ g}$ yields $\\frac{200}{800} \\times 100 = \\mathbf{25\\%}$ profit.",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "Wave 39 Loksewa/CMAT Set 2 #21 — Mixture and Alligation 12% vs 20% salt solutions",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "quant", "alligation"],
    ne: "**$12\\%$** नुन घोल र **$20\\%$** नुन घोललाई कुन अनुपातमा मिसाउँदा ठिक **$15\\%$** नुन घोल तयार हुन्छ ?",
    en: "In what ratio must **$12\\%$** and **$20\\%$** saline solutions be mixed to obtain a **$15\\%$** mixture?",
    options: [
      optText("a", "$5 : 3$", "$5 : 3$"),
      optText("b", "$3 : 5$", "$3 : 5$"),
      optText("c", "$4 : 5$", "$4 : 5$"),
      optText("d", "$2 : 3$", "$2 : 3$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "लक्ष्य १५% **१२% को नजिक** भएकाले १२% घोलको मात्रा **बढी** ($20-15 = 5$ भाग) र २०% को ($15-12 = 3$ भाग) हुनुपर्छ।",
        en: "Ratio is $(20-15) : (15-12) = 5 : 3$, not reversed ($3:5$).",
      },
      c: { ne: "अन्तर $20-15=5$ र $15-12=3$ मात्र हुन्छ।", en: "Alligation differences are $5$ and $3$." },
      d: { ne: "गलत क्रस–अन्तर।", en: "Check $20 - 15 = 5$ and $15 - 12 = 3$." },
    },
    explanation: {
      ne: "Rule of Alligation: $\\frac{Q_1}{Q_2} = \\frac{20 - 15}{15 - 12} = \\mathbf{5 : 3}$।",
      en: "Alligation cross-difference: $(20 - 15) : (15 - 12) = \\mathbf{5 : 3}$.",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "Wave 39 Loksewa/CMAT Set 2 #22 — Probability of sum 9 rolling two dice",
    difficulty: 2,
    marks: 1,
    tags: ["cmat", "quant", "probability"],
    ne: "दुईवटा निष्पक्ष पासा सँगै फ्याँक्दा दुवै पासाको सतहमा आएको अङ्कको **योगफल $9$** आउने सम्भाव्यता कति हुन्छ ?",
    en: "Two fair six-sided dice are rolled simultaneously. What is the **probability of obtaining a sum of $9$**?",
    options: [
      optText("a", "$\\frac{1}{12}$", "$\\frac{1}{12}$"),
      optText("b", "$\\frac{1}{9}$ ($\\frac{4}{36}$)", "$\\frac{1}{9}$ ($\\frac{4}{36}$)"),
      optText("c", "$\\frac{1}{6}$", "$\\frac{1}{6}$"),
      optText("d", "$\\frac{5}{36}$", "$\\frac{5}{36}$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "योग ९ दिने ४ जोडी $((3,6), (4,5), (5,4), (6,3))$ छन्, ३ होइन।",
        en: "There are $4$ outcomes summing to $9$, not $3$.",
      },
      c: { ne: "$6/36 = 1/6$ योग ७ आउने सम्भाव्यता हो।", en: "$6/36$ corresponds to a sum of $7$." },
      d: { ne: "$5/36$ योग ६ वा ८ आउने सम्भाव्यता हो।", en: "$5/36$ gives sums of $6$ or $8$." },
    },
    explanation: {
      ne: "कुल परिणाम $= 36$; अनुकूल जोडी $= \\{(3,6), (4,5), (5,4), (6,3)\\} = 4$; सम्भाव्यता $= \\frac{4}{36} = \\mathbf{\\frac{1}{9}}$।",
      en: "Four of $36$ equally likely outcomes $((3,6),(4,5),(5,4),(6,3))$ sum to $9$: $P = 4/36 = \\mathbf{1/9}$.",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "Wave 39 Loksewa/CMAT Set 2 #23 — Vocabulary analogy Ephemeral : Permanent",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "verbal", "analogy"],
    ne: "दिएको जोडीको समान सम्बन्ध (Analogy) छान्नुहोस्: **EPHEMERAL : PERMANENT :: ?**",
    en: "Select the word pair sharing the same antonymous relationship as **EPHEMERAL : PERMANENT :: ________ : ________**:",
    options: [
      optText("a", "fragile : delicate", "fragile : delicate"),
      optText("b", "arduous : strenuous", "arduous : strenuous"),
      optText("c", "frugal : extravagant", "frugal : extravagant"),
      optText("d", "lucid : transparent", "lucid : transparent"),
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "`fragile` र `delicate` समानार्थी (Synonyms) हुन्।", en: "Fragile and delicate are synonyms." },
      b: { ne: "`arduous` र `strenuous` समानार्थी हुन्।", en: "Both mean difficult/effortful." },
      d: { ne: "`lucid` र `transparent` समान अर्थका शब्द हुन्।", en: "Both mean clear." },
    },
    explanation: {
      ne: "`ephemeral` (क्षणभङ्गुर) ↔ `permanent` (स्थायी) **विपरीतार्थी जोडी** हुन्; त्यस्तै **`frugal` (मितव्ययी) ↔ `extravagant` (खर्चालु)** विपरीत जोडी हो।",
      en: "**Ephemeral** (short-lived) opposes **Permanent**, just as **Frugal** (thrifty) opposes **Extravagant**.",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "Wave 39 Loksewa/CMAT Set 2 #24 — One-word substitution 'Ubiquitous' meaning",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "verbal", "vocabulary"],
    ne: "**'एकै समयमा सर्वत्र / हरेक ठाउँमा विद्यमान वा पाइने'** वस्तु बुझाउन अङ्ग्रेजीमा कुन एक शब्द (One-word substitution) प्रयोग हुन्छ ?",
    en: "Choose the single English word meaning **'present, appearing, or found everywhere simultaneously'**:",
    options: [
      optText("a", "Clandestine", "Clandestine"),
      optText("b", "Ephemeral", "Ephemeral"),
      optText("c", "Reclusive", "Reclusive"),
      optText("d", "Ubiquitous", "Ubiquitous"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`Clandestine` को अर्थ गोप्य वा लुकाएर गरिएको हुन्छ।",
        en: "Clandestine means kept secret or illicit.",
      },
      b: { ne: "`Ephemeral` भन्नाले अल्पकालीन/क्षणिक बुझिन्छ।", en: "Ephemeral means short-lived." },
      c: { ne: "`Reclusive` भन्नाले एकान्तवासी बुझिन्छ।", en: "Reclusive means solitary/avoiding company." },
    },
    explanation: {
      ne: "**Ubiquitous** (जस्तै 'Smartphones have become ubiquitous across Nepal') को अर्थ **सर्वव्यापी** हुन्छ।",
      en: "**Ubiquitous** denotes seeming to exist everywhere at once.",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "Wave 39 Loksewa/CMAT Set 2 #25 — Contextual precision 'Pragmatic' vs 'Dogmatic'",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "verbal", "sentence-completion"],
    ne: 'वाक्य पूरा गर्नुहोस्: "Rather than clinging to rigid ideology, the mayor adopted a ________ approach focused on measurable waste-collection results."',
    en: 'Complete with exact academic diction: "Rather than clinging to rigid ideology, the mayor adopted a ________ approach focused on measurable results."',
    options: [
      optText("a", "pragmatic", "pragmatic"),
      optText("b", "dogmatic", "dogmatic"),
      optText("c", "capricious", "capricious"),
      optText("d", "obsolete", "obsolete"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`dogmatic` त कठोर अन्धविश्वासी ('rigid ideology' को समान) हो; यहाँ विपरीत भाव चाहिन्छ।",
        en: "`dogmatic` matches `rigid ideology` rather than contrasting with it.",
      },
      c: { ne: "`capricious` मनमौजी र अस्थिर स्वभाव हो।", en: "`capricious` means unpredictable." },
      d: { ne: "`obsolete` पुरानो/अप्रचलित हो।", en: "`obsolete` means outdated." },
    },
    explanation: {
      ne: "**`pragmatic`** (व्यावहारिक र परिणाममुखी) ले कठोर विचारधारा (`rigid ideology`) सँग स्पष्ट सन्तुलित विरोधाभास जनाउँछ।",
      en: "**`pragmatic`** (practical, evidence-driven) cleanly contrasts with `rigid ideology`.",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "Wave 39 Loksewa/CMAT Set 2 #26 — Commonly confused words 'stationary' vs 'stationery'",
    difficulty: 2,
    marks: 1,
    tags: ["cmat", "verbal", "homophones"],
    ne: 'दुवै खालि स्थान भर्नुहोस्: "While the bus remained ________ at traffic lights, I bought pens from the ________ shop."',
    en: 'Pick the exact homophone pair: "While the bus remained ________ at traffic lights, I bought notebooks from the ________ shop."',
    options: [
      optText("a", "stationery ... stationary", "stationery ... stationary"),
      optText("b", "stationary ... stationery", "stationary ... stationery"),
      optText("c", "stationary ... stationary", "stationary ... stationary"),
      optText("d", "stationery ... stationery", "stationery ... stationery"),
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "क्रम उल्टो छ (`-ary` स्थिर अडिएको, `-ery` लेखन सामग्री)।", en: "The meanings are inverted." },
      c: {
        ne: "दुवैमा `-ary` मिल्दैन; कागज–कलम पसल `stationery` हो।",
        en: "Writing supplies always spell with `-ery`.",
      },
      d: { ne: "बस अडिएको अवस्था `stationary` (`-ary`) हो।", en: "A stopped vehicle is `stationary`." },
    },
    explanation: {
      ne: "स्मरण सूत्र: **Stati**on**a**ry = **A**t rest (स्थिर); **Stati**on**e**ry = **E**nvelopes & **E**rasers (मसलन्द सामग्री)।",
      en: "Memory cue: **station**a**ry** (standing still) vs **station**e**ry** (paper & pens).",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "Wave 39 Loksewa/CMAT Set 2 #27 — Idiom 'cut corners' precise usage",
    difficulty: 2,
    marks: 1,
    tags: ["cmat", "verbal", "idioms"],
    ne: '"The bridge contractor was fined for **cutting corners** on steel reinforcement." यहाँ **cutting corners** ले के जनाउँछ ?',
    en: 'What does **cutting corners** mean in the sentence *"The contractor was fined for cutting corners on steel quality"*?',
    options: [
      optText("a", "डिजाइनमा गोलाकार कुना बनाउनु", "Rounding sharp bridge edges visually"),
      optText("b", "सड़क चौडा पार्न जग्गा थप्नु", "Expanding highway shoulders"),
      optText(
        "c",
        "लागत र समय जोगाउन गुणस्तर वा सुरक्षा मापदण्डमा सम्झौता/हचुवा गर्नु",
        "Taking cheap shortcuts that compromise quality or safety rules",
      ),
      optText("d", "निर्धारित समयभन्दा दोब्बर बलियो निर्माण गर्नु", "Building twice as strong as specified"),
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "यो ज्यामितीय कटाइ होइन लाक्षणिक अर्थ हो।", en: "Not literal geometry." },
      b: {
        ne: "यसले जग्गा विस्तार होइन गुणस्तर कटौती जनाउँछ।",
        en: "Denotes lowering standards to save money/time.",
      },
      d: { ne: "ठीक उल्टो कमजोर काम गर्नु हो।", en: "Opposite sense." },
    },
    explanation: {
      ne: "**Cut corners** भन्नाले पैसा वा समय बचाउन नियम, प्रक्रिया वा **गुणस्तरमा कमी** गर्नु बुझिन्छ।",
      en: "**To cut corners** means doing something hastily or cheaply at the expense of required quality/standards.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "Wave 39 Loksewa/CMAT Set 2 #28 — Statement & Assumption logical validity",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "csit", "logic"],
    ne: "**कथन:** 'नेपाल टेलिकमले ग्रामीण विद्यालयमा उच्चगतिको फाइबर इन्टरनेट निशुल्क जडान गर्ने निर्णय गर्‍यो।'\n**पूर्वधारणा (Assumptions):** (I) ग्रामीण विद्यालयमा डिजिटल सिकाइको आवश्यकता र उपयोगिता छ। (II) इन्टरनेट जोडेपछि सबै शिक्षक तुरुन्त राजीनामा दिनेछन्। कुन पूर्वधारणा अन्तर्निहित छ ?",
    en: "**Statement:** 'The ministry will deploy free broadband fiber to rural public schools.'\n**Assumptions:** (I) Rural schools can meaningfully benefit from internet-enabled digital learning. (II) Teachers will resign once fiber arrives. Which is implicit?",
    options: [
      optText("a", "I र II दुवै", "Both I and II"),
      optText("b", "II मात्र", "Only II"),
      optText("c", "कुनै होइन", "Neither"),
      optText("d", "पूर्वधारणा I मात्र अन्तर्निहित (Implicit) छ", "Only Assumption I is implicit"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "शिक्षकले राजीनामा दिनेछन् भन्ने कुरा असंगत र कथनविपरीत छ।",
        en: "Teacher resignation contradicts the purpose of digital deployment.",
      },
      b: { ne: "II पूर्णतः निराधार छ।", en: "Assumption II is absurd." },
      c: {
        ne: "लगानीको सकारात्मक उद्देश्य (I) सधैँ योजनामा अन्तर्निहित हुन्छ।",
        en: "Policy action assumes positive utility (I).",
      },
    },
    explanation: {
      ne: "कुनै पनि सरकारी/सामाजिक कदम पछाडि त्यो सेवा उपयोगी र लाभदायक हुन्छ भन्ने सकारात्मक **पूर्वधारणा I** अन्तर्निहित रहन्छ।",
      en: "Every public investment logically presumes positive benefit (**Assumption I**).",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "Wave 39 Loksewa/CMAT Set 2 #29 — CSIT Logic gate NAND truth & binary XOR",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "csit", "logic", "binary"],
    ne: "दुई बाइनरी शब्द **`1011`** र **`1101`** बिच **Bitwise XOR ($oplus$)** अपरेसन गर्दा नतिजा कति आउँछ ?",
    en: "Compute the **Bitwise XOR ($\\oplus$)** result between the 4-bit binary strings **`1011`** and **`1101`**:",
    options: [
      optText("a", "`0110`", "`0110`"),
      optText("b", "`1111`", "`1111`"),
      optText("c", "`1001`", "`1001`"),
      optText("d", "`0001`", "`0001`"),
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "`1111` Bitwise **OR** बाट आउँछ।", en: "`1111` is Bitwise OR." },
      c: { ne: "`1001` Bitwise **AND** बाट आउँछ।", en: "`1001` is Bitwise AND." },
      d: { ne: "असमान बिट (`0^1`, `1^0`) दुवैमा XOR ले `1` दिन्छ।", en: "Differing bits yield `1` under XOR." },
    },
    explanation: {
      ne: "`1^1=0`, `0^1=1`, `1^0=1`, `1^1=0` → नतिजा **`0110`** (समान बिट हुँदा `0`, फरक बिट हुँदा `1`)।",
      en: "Bit by bit: `1^1=0`, `0^1=1`, `1^0=1`, `1^1=0` → **`0110`**.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "Wave 39 Loksewa/CMAT Set 2 #30 — Coding-decoding letter shift cipher",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "csit", "logic", "coding"],
    ne: "यदि एक कूटभाषामा **`NEPAL`** लाई **`PGRCN`** लेखिन्छ भने **`DHARAN`** लाई सोही कूटभाषामा के लेखिन्छ ?",
    en: "In a cipher code, if **`NEPAL`** is written as **`PGRCN`**, how is **`DHARAN`** written in that same code?",
    options: [
      optText("a", "`EIBSBO`", "`EIBSBO`"),
      optText("b", "`FJCTCP`", "`FJCTCP`"),
      optText("c", "`CGBQZM`", "`CGBQZM`"),
      optText("d", "`GKDUDQ`", "`GKDUDQ`"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "यो `+1` सिफ्टमात्र हो; `NEPAL -> PGRCN` मा हरेक अक्षर `+2` अगाडि सारिएको छ।",
        en: "`+1` shift fails to match `N -> P` (`+2`).",
      },
      c: { ne: "`-1` पछाडि होइन `+2` अगाडि जानुपर्छ।", en: "Cipher shifts forward `+2`, not `-1`." },
      d: { ne: "`+3` सिफ्ट लाग्दैन (`D+2=F`, not `G`)।", en: "`+3` gives `G`, whereas `+2` gives `F`." },
    },
    explanation: {
      ne: "प्रत्येक अक्षरमा **`+2`** जोड्दा: `D+2=F, H+2=J, A+2=C, R+2=T, A+2=C, N+2=P` = **`FJCTCP`**।",
      en: "Uniform `+2` Caesar shift turns `DHARAN` into **`FJCTCP`**.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "Wave 39 Loksewa/CMAT Set 2 #31 — Nepal national parks & highest peak GK",
    difficulty: 2,
    marks: 1,
    tags: ["cmat", "logic", "gk", "nepal"],
    ne: "नेपालको **क्षेत्रफलका हिसाबले सबैभन्दा ठुलो राष्ट्रिय निकुञ्ज (Shey-Phoksundo)** र **पहिलो राष्ट्रिय निकुञ्ज (Chitwan, 1973)** क्रमशः कुन हुन् ?",
    en: "Identify **Nepal's largest National Park by area** and **first established National Park (1973)** respectively:",
    options: [
      optText("a", "सगरमाथा र लाङटाङ", "Sagarmatha and Langtang"),
      optText("b", "रारा र बर्दिया", "Rara and Bardiya"),
      optText(
        "c",
        "शे–फोक्सुण्डो राष्ट्रिय निकुञ्ज (३,५५५ वर्ग कि.मि.) र चितवन राष्ट्रिय निकुञ्ज (१९७३)",
        "Shey-Phoksundo National Park (largest, 3,555 sq km) and Chitwan National Park (first, 1973)",
      ),
      optText("d", "खप्तड र मकालु बरुण", "Khaptad and Makalu Barun"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सगरमाथा सानो उच्च हिमाली निकुञ्ज हो र १९७६ मा बनेको हो।",
        en: "Sagarmatha (1976) is neither the largest nor the first.",
      },
      b: {
        ne: "रारा क्षेत्रफलमा सबैभन्दा **सानो** राष्ट्रिय निकुञ्ज ($106\\text{ sq km}$) हो!",
        en: "Rara ($106\\text{ sq km}$) is actually Nepal's *smallest* national park.",
      },
      d: {
        ne: "चितवन नेपालको ऐतिहासिक प्रथम राष्ट्रिय निकुञ्ज हो।",
        en: "Chitwan preceded Khaptad and Makalu Barun.",
      },
    },
    explanation: {
      ne: "सबैभन्दा **ठुलो = शे–फोक्सुण्डो ($3{,}555\\text{ km}^2$)**, सबैभन्दा **सानो = रारा ($106\\text{ km}^2$)** र **पहिलो = चितवन (वि.सं. २०३०)**।",
      en: "**Shey-Phoksundo** ($3,555\\text{ km}^2$) is Nepal's largest national park, while **Chitwan** (1973) was the first.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "Wave 39 Loksewa/CMAT Set 2 #32 — Data Sufficiency algebraic uniqueness",
    difficulty: 4,
    marks: 1,
    tags: ["cmat", "logic", "data-sufficiency"],
    ne: "**प्रश्न:** वास्तविक सङ्ख्या $x$ को मान कति हो?\n**कथन I:** $x^2 = 25$  |  **कथन II:** $x > 0$। यी दुई कथन पर्याप्तताका आधारमा कुन निष्कर्ष सही छ ?",
    en: "**Data Sufficiency Question:** What is the unique real value of $x$?\n**Statement I:** $x^2 = 25$  |  **Statement II:** $x > 0$. Which sufficiency conclusion holds?",
    options: [
      optText("a", "कथन I एक्लै पर्याप्त छ", "Statement I alone is sufficient"),
      optText("b", "कथन II एक्लै पर्याप्त छ", "Statement II alone is sufficient"),
      optText("c", "दुवै सँगै मिलाउँदा पनि उत्तर आउँदैन", "Both statements together are still insufficient"),
      optText(
        "d",
        "एक्लाएक्लै अपर्याप्त तर **दुवै कथन I र II सँगै मिलाउँदा ($x = +5$) पर्याप्त** छन्",
        "Neither alone is sufficient, but **both Statements I & II together uniquely determine $x = +5$**",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$x^2 = 25$ बाट $+5$ र $-5$ दुई मान आउँछन्, अद्वितीय मान आउँदैन।",
        en: "Statement I allows both $+5$ and $-5$.",
      },
      b: { ne: "$x > 0$ अनन्त मानहरूको खुला दायरा हो।", en: "Statement II alone permits any positive number." },
      c: { ne: "दुवै मिलाउँदा $x = +5$ निश्चित भइहाल्छ।", en: "Together $x$ must equal $+5$." },
    },
    explanation: {
      ne: "कथन I ले $x \\in \\{+5, -5\\}$ दिन्छ र कथन II ($x > 0$) ले ऋणात्मक $-5$ हटाएर अद्वितीय **$x = 5$** तय गर्छ।",
      en: "I yields $\\pm 5$ and II eliminates $-5$, so **both together** are necessary and sufficient.",
    },
  },
];

/** Publishes 80 Wave 39 Entrance Set 2 MCQs (IOE, CEE, Loksewa, IQ, CMAT/CSIT). */
export async function seedWave39EntranceSet2Bank(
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
    WAVE39_IOE_CEE_SET2_QUESTIONS,
    stats,
    existingTitles,
  );
  await seedQuestionBank(
    content,
    people,
    entranceNodes,
    WAVE39_LOKSEWA_CMAT_SET2_QUESTIONS,
    stats,
    existingTitles,
  );
}

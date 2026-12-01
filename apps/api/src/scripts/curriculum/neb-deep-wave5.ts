import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  type DigitalTopicSpec,
  list,
  m,
  opt,
  p,
  publishDigitalTopics,
  type SeedStats,
  type StaffPool,
  step,
  table,
  whyWrong,
} from "./helpers.js";

/**
 * NEB Class 11 Deeper Coverage (Wave 5) — 8 essential board & entrance topics.
 */
export const NEB11_WAVE5_TOPICS: DigitalTopicSpec[] = [
  {
    parentCode: "c11-phy-heat-optics",
    code: "c11-phy-t6-prism-lensmakers-refraction",
    titleNe: "प्रिज्म न्यूनतम विचलन र लेन्स निर्माता सूत्र (Lens Maker's)",
    titleEn: "Prism Minimum Deviation & Lens Maker's Formula",
    prefix: "NEB 11 Physics 6: Prism & Lens Maker",
    lessonNe: [
      m(
        "\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}, \\qquad \\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)",
      ),
      p("न्यूनतम विचलन ($\\delta_m$) मा आपतन कोण $i = e$ र किरण प्रिज्मको आधारसँग समानान्तर जान्छ।"),
    ],
    lessonEn: [
      p(
        "At **minimum deviation ($\\delta_m$)**, light traverses a prism symmetrically ($i_1 = i_2$, $r_1 = r_2 = A/2$). Combine with **Lens Maker's Formula** $\\frac{1}{f} = (\\frac{\\mu_L}{\\mu_m} - 1)(\\frac{1}{R_1} - \\frac{1}{R_2})$ (note: immersing a glass lens inside water reduces focal power cleanly!).",
      ),
    ],
    noteNe: [p("पातलो प्रिज्म ($A < 10^\\circ$) का लागि विचलन सूत्र सरल भई **$\\delta = (\\mu - 1)A$** बन्छ।")],
    noteEn: [
      p(
        "For symmetric biconvex glass lens ($R_1 = +R, R_2 = -R, \\mu = 1.5$), Lens Maker simplifies cleanly to **$f = R$** in air!",
      ),
    ],
    exampleNe: [
      p("$60^\\circ$ प्रिज्म कोण र न्यूनतम विचलन $30^\\circ$ भए प्रिज्मको आवर्तनाङ्क $\\mu$ निकाल्नुहोस्।"),
      step(
        1,
        "$\\mu = \\frac{\\sin((60+30)/2)}{\\sin(60/2)} = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\frac{1/\\sqrt{2}}{1/2} = \\sqrt{2} \\approx 1.414$।",
      ),
    ],
    exampleEn: [
      p("Calculate small-angle deviation of a $6^\\circ$ crown glass prism ($\\mu = 1.5$)."),
      step(1, "$\\delta = (1.5 - 1) \\times 6^\\circ = 3^\\circ$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि सानो कोण $A = 8^\\circ$ भएको सिसाको प्रिज्मको आवर्तनाङ्क $\\mu = 1.5$ छ भने न्यूनतम विचलन कोण $\\delta$ (डिग्रीमा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A thin prism of refracting angle $A = 8^\\circ$ has refractive index $\\mu = 1.5$. Find deviation $\\delta$ (in degrees).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 4,
        tolerance: 0.05,
        unit: "deg",
        explanation: {
          ne: [p("$\\delta = (\\mu - 1)A = (1.5 - 1) \\times 8^\\circ = 4^\\circ$।")],
          en: [p("$\\delta = (1.5 - 1) \\times 8^\\circ = 4^\\circ$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-phy-heat-optics",
    code: "c11-phy-t7-capacitors-series-parallel-energy",
    titleNe: "सन्धारित्र (Capacitor): श्रेणी/समानान्तर र संचित ऊर्जा (½CV²)",
    titleEn: "Parallel-Plate Capacitor, Series/Parallel Combination & Energy",
    prefix: "NEB 11 Physics 7: Capacitors & Energy",
    lessonNe: [
      p(
        "समानान्तर पाता सन्धारित्रको धारिता $C = \\frac{K\\varepsilon_0 A}{d}$; **समानान्तर क्रममा** $C_p = C_1 + C_2$ र **श्रेणी क्रममा** $\\frac{1}{C_s} = \\frac{1}{C_1} + \\frac{1}{C_2}$ (अवरोधकको ठीक उल्टो!)।",
      ),
      m("U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV"),
    ],
    lessonEn: [
      p(
        "Unlike resistors, capacitors add directly in **Parallel** ($C_p = C_1 + C_2$, shared voltage) and reciprocally in **Series** ($\\frac{1}{C_s} = \\frac{1}{C_1} + \\frac{1}{C_2}$, shared charge $Q$). Inserting a dielectric slab of constant $K$ raises capacitance $K$-fold.",
      ),
    ],
    noteNe: [
      p(
        "ब्याट्री जोडी राखी डाइइलेक्ट्रिक पसाउँदा $V$ स्थिर भई ऊर्जा **$K$ गुणा बढ्छ**; ब्याट्री हटाएर पसाउँदा $Q$ स्थिर भई ऊर्जा **$K$ गुणा घट्छ**!",
      ),
    ],
    noteEn: [
      p(
        "When two equal capacitors $C$ are joined in series, equivalent capacitance is $C/2$; in parallel, $2C$.",
      ),
    ],
    exampleNe: [
      p("$10\\,\\mu\\text{F}$ सन्धारित्रलाई $100\\text{ V}$ ले चार्ज गर्दा संचित ऊर्जा कति जुल हुन्छ ?"),
      step(
        1,
        "$U = \\frac{1}{2}(10 \\times 10^{-6})(100)^2 = 5 \\times 10^{-6} \\times 10^4 = 0.05\\text{ J}$।",
      ),
    ],
    exampleEn: [
      p("Find equivalent capacitance of $3\\,\\mu\\text{F}$ and $6\\,\\mu\\text{F}$ in series."),
      step(1, "$C_s = \\frac{3 \\times 6}{3 + 6} = \\frac{18}{9} = 2\\,\\mu\\text{F}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "$4\\,\\mu\\text{F}$ र $12\\,\\mu\\text{F}$ का दुई सन्धारित्रलाई श्रेणीक्रम (Series) मा जोड्दा समतुल्य धारिता ($\\mu\\text{F}$ मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Two capacitors of $4\\,\\mu\\text{F}$ and $12\\,\\mu\\text{F}$ are connected in **series**. Find equivalent capacitance (in $\\mu\\text{F}$).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 3,
        tolerance: 0.01,
        unit: "uF",
        explanation: {
          ne: [p("$C_s = \\frac{4 \\times 12}{4 + 12} = \\frac{48}{16} = 3\\,\\mu\\text{F}$।")],
          en: [p("$\\frac{4 \\times 12}{4 + 12} = 3\\,\\mu\\text{F}$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-che-atomic-bonding",
    code: "c11-che-t6-hydrogen-bonding-dipole-fajans",
    titleNe: "रासायनिक बन्धन: हाइड्रोजन बन्धन, द्विध्रुव आघूर्ण र फजान्स नियम",
    titleEn: "Hydrogen Bonding, Dipole Moment & Fajans Polarisation Rules",
    prefix: "NEB 11 Chemistry 6: H-Bond & Fajans Rule",
    lessonNe: [
      p(
        "**हाइड्रोजन बन्धन ($F, O, N$ सँग मात्र):** पानी कोठाको तापक्रममा तरल ($100^\\circ\\text{C}$ मा उम्लने) हुनु र बरफ पानीमा तैरनु (खुल्ला पिँजडा संरचना) अन्तर–आणविक H–बन्धनको कारण हो। **फजान्स नियम:** सानो धनायन + ठुलो ऋणायन $\\implies$ उच्च ध्रुवीकरण र बढी सहसंयोजक गुण (*Covalent character*)!",
      ),
    ],
    lessonEn: [
      p(
        "Strong **Intermolecular H-bonding** (in $\\text{HF, H}_2\\text{O, NH}_3$) elevates boiling points dramatically, while intramolecular H-bonding makes **o-nitrophenol** steam-volatile compared to **p-nitrophenol**. Symmetric shapes ($\\text{CO}_2, \\text{BF}_3, \\text{CCl}_4$) cancel bond dipoles for zero net dipole moment.",
      ),
    ],
    noteNe: [
      p(
        "**$\\text{NH}_3$ vs $\\text{NF}_3$:** दुवै पिरामिड भए पनि $\\text{NH}_3$ को लोन पेयर र N–H बन्ध एकै दिशामा जोडिने हुँदा द्विध्रुव आघूर्ण धेरै उच्च हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Order of covalent character in Lithium halides (Fajans): **LiI > LiBr > LiCl > LiF** (largest anion polarises most).",
      ),
    ],
    exampleNe: [
      p("किन $H_2O$ तरल तर उही समूहको भारी अणु $H_2S$ कोठामा ग्यास हुन्छ ?"),
      step(
        1,
        "अक्सिजनको उच्च विद्युत ऋणात्मकता ($3.5$) ले पानीमा बलियो अन्तर–आणविक **हाइड्रोजन बन्धन** बनाउँछ, जुन सल्फर ($H_2S$) मा बन्दैन।",
      ),
    ],
    exampleEn: [
      p("Which has zero net dipole moment: $\\text{CO}_2$ or $\\text{SO}_2$?"),
      step(
        1,
        "$\\text{CO}_2$ is linear ($180^\\circ$) so opposing $C=O$ dipoles cancel to **$0$**; $\\text{SO}_2$ is bent ($\\approx 119^\\circ$) with non-zero dipole.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "अन्तर–आणविक हाइड्रोजन बन्धन बनाउने क्षमता नभएकाले तलकामध्ये कुन यौगिक कोठाको तापक्रममा **ग्यास** का रूपमा पाइन्छ ?",
        ),
      ],
      en: [
        p(
          "Which hydride lacks intermolecular hydrogen bonding and exists as a gas at room temperature while its oxygen analogue is liquid?",
        ),
      ],
      options: [
        opt("a", "$\\text{H}_2\\text{O}$", "H2O"),
        opt("b", "$\\text{H}_2\\text{S}$", "H2S"),
        opt("c", "$\\text{CH}_3\\text{CH}_2\\text{OH}$", "Ethanol"),
        opt("d", "$\\text{HCOOH}$", "Formic acid"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "पानीमा बलियो O–H हाइड्रोजन बन्धन हुन्छ।", en: "Water forms extensive H-bonds." },
          c: { ne: "इथेनोलमा –OH हाइड्रोजन बन्धन हुन्छ।", en: "Ethanol forms H-bonds via –OH." },
          d: { ne: "फर्मिक अम्ल डाइमर हाइड्रोजन बन्धन बनाउँछ।", en: "Formic acid forms H-bonded dimers." },
        }),
        explanation: {
          ne: [p("$\\text{H}_2\\text{S}$ मा सल्फरको विद्युत ऋणात्मकता कम हुँदा हाइड्रोजन बन्धन बन्दैन।")],
          en: [
            p(
              "Sulphur is insufficiently electronegative to form H-bonds, leaving $\\text{H}_2\\text{S}$ a gas.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-che-organic",
    code: "c11-che-t7-benzene-aromaticity-electrophilic",
    titleNe: "बेन्जिन, हकेलको नियम (4n+2) र इलेक्ट्रोफिलिक प्रतिस्थापन",
    titleEn: "Aromaticity (Huckel 4n+2), Benzene Resonance & Electrophilic Substitution",
    prefix: "NEB 11 Chemistry 7: Benzene & Aromaticity",
    lessonNe: [
      p(
        "**हकेल नियम (Huckel's Rule):** समतलीय, चक्रीय र पूर्ण संयुग्मित (Conjugated) प्रणालीमा **$(4n + 2)\\pi$ इलेक्ट्रोन ($2, 6, 10, 14\\dots$)** भएमा **एरोम्याटिक** हुन्छ (बेन्जिन = $6\\pi$ इलेक्ट्रोन)। बेन्जिनमा दोहोरो बन्धन भए पनि **असाधारण अनुनाद स्थिरता ($150\\text{ kJ/mol}$)** का कारण जोड प्रतिक्रिया होइन **इलेक्ट्रोफिलिक प्रतिस्थापन** (Nitration, Friedel-Crafts, Sulphonation) दिन्छ!",
      ),
    ],
    lessonEn: [
      p(
        "**Huckel's Rule:** Planar conjugated rings with **$(4n+2)\\pi$ electrons** ($6$ in Benzene/Pyridine, $10$ in Naphthalene) show extraordinary **aromatic resonance stability**. Thus Benzene resists addition reactions and undergoes **Electrophilic Aromatic Substitution** (e.g., Nitration generating **$NO_2^+$ nitronium ion** via $\\text{HNO}_3 + 2\\text{H}_2\\text{SO}_4$).",
      ),
    ],
    noteNe: [
      p(
        "बेन्जिन रिंगमा **$-OH, -NH_2, -CH_3, -Cl$** समूहले *Ortho/Para* निर्देशन दिन्छन्; **$-NO_2, -CHO, -COOH$** ले *Meta* निर्देशन (Deactivating) दिन्छन्!",
      ),
    ],
    noteEn: [
      p(
        "Notice in Nitration mixing mixture, $\\text{H}_2\\text{SO}_4$ acts as acid while $\\text{HNO}_3$ acts as a proton-accepting base to release $\\text{NO}_2^+$!",
      ),
    ],
    exampleNe: [
      p("नाइट्रेसन (Nitration) प्रतिक्रियामा बेन्जिनमाथि आक्रमण गर्ने सक्रिय इलेक्ट्रोफाइल कुन हो ?"),
      step(
        1,
        "**नाइट्रोनियम आयन ($\\text{NO}_2^+$)** — सान्द्र $\\text{HNO}_3$ र सान्द्र $\\text{H}_2\\text{SO}_4$ बाट उत्पन्न हुन्छ।",
      ),
    ],
    exampleEn: [
      p("Use Huckel's $4n+2$ rule on Naphthalene ($10\\pi$ electrons) and Cyclobutadiene ($4\\pi$)."),
      step(
        1,
        "Naphthalene satisfies $4(2)+2 = 10$ (**Aromatic**); Cyclobutadiene has $4\\pi$ ($4n$, **Anti-aromatic**).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "बेन्जिन ($\\text{C}_6\\text{H}_6$) वलयमा डेलोकलाइज्ड भएर घुमिरहने जम्मा **पाई ($\\pi$) इलेक्ट्रोन** संख्या कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "How many delocalised $\\pi$-electrons circulate inside one Benzene ($\\text{C}_6\\text{H}_6$) aromatic ring?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 6,
        tolerance: 0,
        explanation: {
          ne: [p("३ ओटा दोहोरो बन्धन $\\times 2$ इलेक्ट्रोन $= 6\\,\\pi$ इलेक्ट्रोन ($4n+2$ मा $n=1$)।")],
          en: [p("Three alternating double bonds contribute $3 \\times 2 = 6\\,\\pi$ electrons.")],
        },
      },
    },
  },
  {
    parentCode: "c11-mat-algebra",
    code: "c11-mat-t5-induction-inequalities-am-gm",
    titleNe: "गणितीय आगमन (Induction) र AM ≥ GM असमिका सम्बन्ध",
    titleEn: "Mathematical Induction Proofs & AM-GM Inequality",
    prefix: "NEB 11 Maths 5: Induction & AM-GM",
    lessonNe: [
      p(
        "कुनै कथन $P(n)$ सबै प्राकृतिक संख्याका लागि प्रमाणित गर्ने ३ चरण (**Mathematical Induction**): **(१) Base step $n=1$ सत्य देखाउने**, **(२) Inductive assumption $P(k)$ सत्य मान्ने**, **(३) $P(k+1)$ प्रमाणित गर्ने**। साथै धनात्मक संख्याका लागि **$\\text{AM} \\ge \\text{GM}$** (बराबर हुँदा जब सबै संख्या समान): $\\frac{a+b}{2} \\ge \\sqrt{ab}$।",
      ),
    ],
    lessonEn: [
      p(
        "Master **AM $\\ge$ GM $\\ge$ HM** for positive numbers ($\\text{AM} = \\text{GM}$ iff $a = b$), giving effortless minimum bounds like $x + \\frac{1}{x} \\ge 2$ for $x > 0$ and $(a+b)(b+c)(c+a) \\ge 8abc$.",
      ),
    ],
    noteNe: [
      p(
        "धनात्मक $x > 0$ का लागि $x + \\frac{9}{x}$ को न्यूनतम मान कति हुन्छ? AM–GM बाट $\\frac{x + 9/x}{2} \\ge \\sqrt{9} = 3 \\implies$ **न्यूनतम $= 6$**!",
      ),
    ],
    noteEn: [
      p(
        "Recall exact power sum identities proved cleanly by Induction: $\\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}$ and $\\sum_{k=1}^{n} k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$.",
      ),
    ],
    exampleNe: [
      p("यदि $x > 0$ छ भने $4x + \\frac{1}{x}$ को न्यूनतम मान निकाल्नुहोस्।"),
      step(1, "AM $\\ge$ GM: $\\frac{4x + 1/x}{2} \\ge \\sqrt{4x \\cdot \\frac{1}{x}} = \\sqrt{4} = 2$।"),
      step(2, "न्यूनतम मान $= 2 \\times 2 = 4$ (जब $4x = 1/x \\implies x = 0.5$)।"),
    ],
    exampleEn: [
      p("Evaluate $1^2 + 2^2 + \\dots + 10^2$ via the standard Induction formula."),
      step(1, "$\\frac{10 \\times 11 \\times 21}{6} = 5 \\times 11 \\times 7 = 385$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "AM $\\ge$ GM असमिका प्रयोग गरी धनात्मक वास्तविक संख्या $x > 0$ का लागि $x + \\frac{16}{x}$ को न्यूनतम मान कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Using $\\text{AM} \\ge \\text{GM}$, find the minimum possible value of $x + \\frac{16}{x}$ for any positive real $x > 0$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 8,
        tolerance: 0.01,
        explanation: {
          ne: [p("$\\frac{x + 16/x}{2} \\ge \\sqrt{16} = 4 \\implies x + \\frac{16}{x} \\ge 8$।")],
          en: [p("$\\frac{x + 16/x}{2} \\ge \\sqrt{x \\cdot 16/x} = 4 \\implies \\min = 8$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-mat-calculus",
    code: "c11-mat-t6-antiderivatives-basic-integration",
    titleNe: "प्रति–अवकलज (Antiderivatives / Indefinite Integrals) र वक्र क्षेत्रफल",
    titleEn: "Antiderivatives, Basic Integration Rules & Area Under Curves",
    prefix: "NEB 11 Maths 6: Antiderivatives & Area",
    lessonNe: [
      p("अवकलनको ठीक उल्टो प्रक्रिया **समाकलन ($\\int f(x)\\,dx$)** हो:"),
      m(
        "\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\;(n\\neq -1), \\quad \\int \\frac{1}{x}\\,dx = \\ln|x| + C, \\quad \\int e^{ax}\\,dx = \\frac{e^{ax}}{a} + C",
      ),
      p("अनिश्चित समाकलनमा स्वेच्छ अचर **`+ C`** लेख्न कहिल्यै नबिर्सनुहोस्!"),
    ],
    lessonEn: [
      p(
        "Reversing differentiation recovers families of antiderivatives shifted vertically by integration constant `+ C`. Area enclosed between curve $y = f(x) \\ge 0$ and the X-axis across $[a, b]$ equals $\\int_a^b y\\,dx$.",
      ),
    ],
    noteNe: [
      p(
        "यदि $\\int (ax+b)^n\\,dx$ छ भने $x$ को गुणांक **`a`** ले भाग गर्न नबिर्सनुहोस्: $\\frac{(ax+b)^{n+1}}{a(n+1)} + C$।",
      ),
    ],
    noteEn: [
      p(
        "Watch trig signs carefully: derivative of $\\cos x$ is $-\\sin x$, so **$\\int \\sin x\\,dx = -\\cos x + C$** and **$\\int \\cos x\\,dx = +\\sin x + C$**.",
      ),
    ],
    exampleNe: [
      p("समाकलन गर्नुहोस्: $\\int (4x^3 - 6x + 5)\\,dx$।"),
      step(1, "$4\\frac{x^4}{4} - 6\\frac{x^2}{2} + 5x + C = x^4 - 3x^2 + 5x + C$।"),
    ],
    exampleEn: [
      p("Find area bounded by $y = 3x^2$, the X-axis, and lines $x = 1$ to $x = 3$."),
      step(1, "$\\int_1^3 3x^2\\,dx = [x^3]_1^3 = 27 - 1 = 26\\text{ sq. units}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("वक्र $y = 3x^2$ र X-अक्ष बिच $x = 0$ देखि $x = 2$ सम्मको क्षेत्रफल कति वर्ग एकाइ हुन्छ ?")],
      en: [p("Calculate the area under curve $y = 3x^2$ bounded by the X-axis from $x = 0$ to $x = 2$.")],
      answer: {
        type: "numeric",
        value: 8,
        tolerance: 0.01,
        explanation: {
          ne: [p("$\\int_0^2 3x^2\\,dx = [x^3]_0^2 = 2^3 - 0 = 8$।")],
          en: [p("$[x^3]_0^2 = 8$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-bio-botany",
    code: "c11-bio-t3-bryophytes-pteridophytes-gymnosperms",
    titleNe: "वनस्पति विविधता: लाइकेन, मस (Funaria), उन्यु (Dryopteris) र सल्ला (Pinus)",
    titleEn: "Alternation of Generations: Moss, Fern (Dryopteris) & Pinus",
    prefix: "NEB 11 Biology 3: Cryptogams & Gymnosperms",
    lessonNe: [
      p(
        "वनस्पति क्रमविकासमा **पीढी एकान्तरण (Alternation of Generations: Gametophyte $n$ ↔ Sporophyte $2n$)** को स्पष्ट परिवर्तन देखिन्छ:",
      ),
      table(
        ["समूह / उदाहरण", "प्रमुख (Dominant) अवस्था", "मुख्य विशिष्टता"],
        [
          [
            "ब्रायोफाइटा (*Funaria / Marchantia*)",
            "**Gametophyte ($n$)** (स्वतन्त्र)",
            "संवहन तन्तु हुँदैन; निषेचनमा पानी अनिवार्य",
          ],
          [
            "टेरिडोफाइटा (*Dryopteris* उन्यु)",
            "**Sporophyte ($2n$)** (स्वतन्त्र)",
            "प्रोथ्यालस ($n$) मुटु आकारको; Circinate vernation",
          ],
          [
            "अनावृतबीजी (*Pinus* सल्ला)",
            "**Sporophyte ($2n$)** (बलियो रूख)",
            "सपखेटा परागकण (Winged pollen), नाङ्गो बीउ",
          ],
        ],
        "वनस्पति पीढी एकान्तरण तुलना",
      ),
    ],
    lessonEn: [
      p(
        "Notice the evolutionary shift in dominant phase: **Moss (*Funaria*)** has a photosynthetic dominant **gametophyte ($n$)** with dependent sporophyte; **Fern (*Dryopteris*)** switches to a dominant vascular **sporophyte ($2n$)** and independent heart-shaped **prothallus ($n$)**; **Pine (*Pinus*)** retains female gametophyte inside ovules producing **naked winged seeds** and **mycorrhizal** roots.",
      ),
    ],
    noteNe: [
      p(
        "**लाइकेन (Lichen):** शैवाल (Phycobiont) र ढुसी (Mycobiont) को सहजीवी सम्बन्ध — वायुमा **$SO_2$ प्रदूषण सूचक** (प्रदूषित शहरमा लाइकेन उम्रँदैन)!",
      ),
    ],
    noteEn: [
      p(
        "Pinus pollen grains carry two air sacs (**wings**) for wind pollination (*anemophily*); yellow spring dust bursts are often called `'sulphur showers'`.",
      ),
    ],
    exampleNe: [
      p("उन्यु (*Dryopteris*) को प्रोथ्यालस के हो र क्रोमोजोम स्तर ($n$ वा $2n$) के हुन्छ ?"),
      step(
        1,
        "बीजाणु (Spore) बाट उमारिएको सानो, हरियो, स्वतन्त्र मुटु आकारको संरचना **प्रोथ्यालस** हो जुन अगुणित (**Haploid $n$**) ग्यामेटोफाइट हुन्छ।",
      ),
    ],
    exampleEn: [
      p("Why are Lichens strong biological indicators of clean mountain air?"),
      step(
        1,
        "Lichens absorb moisture and minerals directly from air without protective cuticles, dying rapidly under **sulphur dioxide ($SO_2$)** pollution.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "टेरिडोफाइटा समूहको उन्यु (*Dryopteris*) मा हरियो, स्वतन्त्र र मुटु आकारको अगुणित ग्यामेटोफाइट संरचनालाई के भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "In *Dryopteris* (Fern), what is the small green heart-shaped independent haploid gametophyte called?",
        ),
      ],
      options: [
        opt("a", "प्रोटोनेमा (Protonema)", "Protonema"),
        opt("b", "प्रोथ्यालस (Prothallus)", "Prothallus"),
        opt("c", "कोनिडिया (Conidia)", "Conidia"),
        opt("d", "इन्फ्लोरेसेन्स", "Inflorescence"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "प्रोटोनेमा मस (Funaria) को तन्तु अवस्था हो।", en: "Protonema occurs in mosses (Funaria)." },
          c: { ne: "कोनिडिया ढुसीको अलैङ्गिक बीजाणु हो।", en: "Conidia are fungal asexual spores." },
          d: { ne: "फूल फुल्ने बिरुवाको पुष्पक्रम हो।", en: "Flower cluster." },
        }),
        explanation: {
          ne: [p("उन्युको स्पोरबाट बन्ने हरियो मुटु आकारको ग्यामेटोफाइट **प्रोथ्यालस (Prothallus)** हो।")],
          en: [p("A fern's independent green heart-shaped gametophyte is its **prothallus**.")],
        },
      },
    },
  },
  {
    parentCode: "c11-comp-system-logic",
    code: "c11-comp-t2-architecture-cpu-bus-memory-os",
    titleNe: "कम्प्युटर आर्किटेक्चर: ALU/CU/Registers, Cache र OS प्रकार",
    titleEn: "Computer Architecture: Fetch-Decode-Execute Cycle, Bus & Memory Hierarchy",
    prefix: "NEB 11 Computer 3: CPU & Architecture",
    lessonNe: [
      p(
        "CPU भित्र **CU** (नियन्त्रण), **ALU** (गणना/तर्क), र उच्च–गतिको आन्तरिक भण्डारण **Registers (PC, MAR, MDR, IR, Accumulator)** रहन्छन्। गति र मूल्यको पिरामिड: **Registers (सबैभन्दा छिटो) $\\to$ L1/L2 Cache (SRAM) $\\to$ RAM (DRAM) $\\to$ SSD/HDD**।",
      ),
    ],
    lessonEn: [
      p(
        "Trace every CPU instruction via the **Fetch–Decode–Execute cycle**: **Program Counter (PC)** holds the next instruction address $\\to$ **MAR/MDR** fetch it into **Instruction Register (IR)** $\\to$ CU decodes $\\to$ ALU executes. Memory connects over **Address Bus** (unidirectional), **Data Bus** (bidirectional), and **Control Bus**.",
      ),
    ],
    noteNe: [
      p("**SRAM** (Cache — महँगो र छिटो, रिफ्रेस नचाहिने) vs **DRAM** (मुख्य RAM — क्यापासिटर प्रयोग, रिफ्रेस चाहिने)।"),
    ],
    noteEn: [
      p(
        "Cache speeds up execution using **Locality of Reference** (Temporal: recently used data; Spatial: nearby addresses).",
      ),
    ],
    exampleNe: [
      p("कुन CPU रेजिस्टरले सधैँ अर्को पालोमा चल्ने निर्देशको स्मृति ठेगाना राख्दछ ?"),
      step(1, "**Program Counter (PC)** — हरेक Fetch सँगै स्वतः अर्को ठेगानामा सर्छ (Branch/Jump बाहेक)।"),
    ],
    exampleEn: [
      p("Why is Address Bus unidirectional while Data Bus is bidirectional?"),
      step(
        1,
        "The CPU always *sends* memory addresses outward to RAM/I/O, whereas data flows *both* read (into CPU) and write (out to RAM).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("CPU भित्र अर्को चरणमा कार्यान्वयन हुने निर्देशको मेमोरी ठेगाना राख्ने विशेष रेजिस्टर कुन हो ?")],
      en: [p("Which CPU register holds the memory address of the **next instruction** to be fetched?")],
      options: [
        opt("a", "Accumulator (AC)", "Accumulator (AC)"),
        opt("b", "Program Counter (PC)", "Program Counter (PC)"),
        opt("c", "Status Flag", "Status Flag Register"),
        opt("d", "Stack Base Only", "BIOS ROM"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Accumulator ले ALU गणनाको मध्यवर्ती परिणाम राख्छ।",
            en: "Accumulator stores arithmetic intermediate results.",
          },
          c: {
            ne: "Status Flag ले शून्य/ऋणात्मक/क्यारी स्थिति देखाउँछ।",
            en: "Status Flags indicate zero/carry/overflow.",
          },
          d: { ne: "BIOS फर्मवेयर मेमोरी हो, रेजिस्टर होइन।", en: "BIOS ROM is non-volatile firmware." },
        }),
        explanation: {
          ne: [p("**Program Counter (PC)** ले सधैँ आउँदो निर्देशको ठेगाना देखाउँछ।")],
          en: [p("The **Program Counter (PC)** tracks the next instruction address to fetch.")],
        },
      },
    },
  },
];

/**
 * NEB Class 12 Deeper Board Coverage (Wave 5) — 8 essential board topics.
 */
export const NEB12_WAVE5_TOPICS: DigitalTopicSpec[] = [
  {
    parentCode: "c12-phy-thermo-waves",
    code: "c12-phy-t7-standing-waves-organ-pipes-doppler",
    titleNe: "अर्ग्यान पाइप (Closed vs Open), अप्रगामी तरङ्ग र डप्लर प्रभाव",
    titleEn: "Standing Waves in Organ Pipes, Beat Frequency & Doppler Effect",
    prefix: "NEB 12 Physics 7: Sound Waves & Organ Pipes",
    lessonNe: [
      m(
        "f_{\\text{closed}} = \\frac{v}{4L} \\;(\\text{केवल विषम: } 1,3,5\\dots), \\quad f_{\\text{open}} = \\frac{v}{2L} \\;(\\text{सबै हार्मोनिक: } 1,2,3\\dots), \\quad f' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)",
      ),
      p(
        "खुल्ला पाइपले सबै हार्मोनिक दिई मधुर ध्वनि बनाउँछ, तर बन्द पाइपले केवल विषम (Odd harmonics) दिन्छ; अन्त सुधार (**End correction $e = 0.6r$**) खुल्ला मुखमा जोडिन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "**Standing sound waves** form a pressure/displacement **node at closed ends** and **antinode at open ends**—making an **open pipe's fundamental frequency $f_{\\text{open}} = \\frac{v}{2L}$ twice as high** as an identical-length closed pipe ($f_{\\text{closed}} = \\frac{v}{4L}$)! In **Doppler effect**, use upper signs when source and listener approach (pitch rises).",
      ),
    ],
    noteNe: [p("समान लम्बाइको **खुल्ला अर्ग्यान पाइप** को आधारभूत आवृत्ति **बन्द पाइपको ठीक दोब्बर** हुन्छ!")],
    noteEn: [
      p(
        "**Beat frequency** $|f_1 - f_2|$ detects tiny tuning mismatches between two forks (humans clearly hear $< 10\\text{ Hz}$ beats).",
      ),
    ],
    exampleNe: [
      p("$340\\text{ m/s}$ ध्वनि वेगमा $0.5\\text{ m}$ लामो दुवै मुख खुल्ला पाइपको आधारभूत आवृत्ति कति हुन्छ ?"),
      step(1, "$f = \\frac{v}{2L} = \\frac{340}{2 \\times 0.5} = 340\\text{ Hz}$।"),
    ],
    exampleEn: [
      p(
        "Two tuning forks $256\\text{ Hz}$ and $260\\text{ Hz}$ sound together. How many beats are heard in $5\\text{ s}$?",
      ),
      step(1, "Beat rate $= |260 - 256| = 4\\text{ Hz} \\implies 4 \\times 5 = 20$ beats."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "ध्वनि वेग $340\\text{ m/s}$ हुँदा $1\\text{ m}$ लामो एक छेउ **बन्द (Closed)** अर्ग्यान पाइपको आधारभूत आवृत्ति ($\\text{Hz}$ मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Find the fundamental frequency (in $\\text{Hz}$) of a $1\\text{ m}$ **closed** organ pipe when speed of sound is $340\\text{ m/s}$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 85,
        tolerance: 0.1,
        unit: "Hz",
        explanation: {
          ne: [p("बन्द पाइप: $f_1 = \\frac{v}{4L} = \\frac{340}{4 \\times 1} = 85\\text{ Hz}$।")],
          en: [p("$f_1 = v / (4L) = 340 / 4 = 85\\text{ Hz}$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-phy-thermo-waves",
    code: "c12-phy-t8-diffraction-polarisation-brewster",
    titleNe: "प्रकाशको विवर्तन (Diffraction), ध्रुवीकरण र ब्रुस्टर नियम",
    titleEn: "Single-Slit Diffraction, Malus's Law & Brewster's Polarisation",
    prefix: "NEB 12 Physics 8: Diffraction & Polarisation",
    lessonNe: [
      p(
        "**ध्रुवीकरण (Polarisation)** ले प्रकाश अनुप्रस्थ (Transverse) तरङ्ग हो भनी प्रमाणित गर्छ (ध्वनि अनुदैर्ध्य भएकाले ध्रुवीकृत हुँदैन)।",
      ),
      m(
        "\\mu = \\tan i_p \\;(\\text{ब्रुस्टर नियम: परावर्तित र आवर्तित किरण } 90^\\circ), \\qquad I = I_0\\cos^2\\theta \\;(\\text{मालस नियम})",
      ),
    ],
    lessonEn: [
      p(
        "**Diffraction** bends waves around tiny obstacles; in single-slit Fraunhofer pattern, central bright fringe is **twice as wide** as side fringes (**$a\\sin\\theta = n\\lambda$ marks minima!**). **Brewster's Angle ($\\tan i_p = \\mu$)** produces completely plane-polarised reflected light when reflected and refracted rays sit at $90^\\circ$.",
      ),
    ],
    noteNe: [
      p(
        "दोहोरो स्लिट Interference मा $d\\sin\\theta = n\\lambda$ ले **उज्यालो (Maxima)** दिन्छ, तर एकल स्लिट Diffraction मा $a\\sin\\theta = n\\lambda$ ले **अँध्यारो (Minima)** दिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Unpolarised light passing through the first Polaroid loses half its intensity ($I_0/2$); Malus's $I = I_1\\cos^2\\theta$ then applies to the second analyser.",
      ),
    ],
    exampleNe: [
      p("सिसाको आवर्तनाङ्क $\\mu = \\sqrt{3}$ छ भने ध्रुवीकरण कोण (Brewster angle $i_p$) निकाल्नुहोस्।"),
      step(1, "$\\tan i_p = \\sqrt{3} \\implies i_p = 60^\\circ$।"),
    ],
    exampleEn: [
      p(
        "Polarised light ($I_1 = 40\\text{ W/m}^2$) passes an analyser oriented at $60^\\circ$. Find transmitted intensity.",
      ),
      step(1, "$I = 40 \\cos^2 60^\\circ = 40 \\times 0.25 = 10\\text{ W/m}^2$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एक पारदर्शक माध्यमको ध्रुवीकरण कोण $i_p = 45^\\circ$ छ भने ब्रुस्टरको नियमअनुसार माध्यमको आवर्तनाङ्क $\\mu$ कति हुन्छ ?",
        ),
      ],
      en: [
        p("If a medium has Brewster polarising angle $i_p = 45^\\circ$, find its refractive index $\\mu$."),
      ],
      answer: {
        type: "numeric",
        value: 1,
        tolerance: 0.01,
        explanation: {
          ne: [p("$\\mu = \\tan 45^\\circ = 1$।")],
          en: [p("$\\mu = \\tan 45^\\circ = 1$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-phy-modern",
    code: "c12-phy-t9-bohr-hydrogen-xrays-logic-gates",
    titleNe: "बोरको हाइड्रोजन स्पेक्ट्रम (Lyman/Balmer), एक्स–रे र डिजिटल तर्क",
    titleEn: "Bohr Energy Levels, Hydrogen Spectrum Series & Bragg's X-Ray Law",
    prefix: "NEB 12 Physics 9: Bohr Model & X-Rays",
    lessonNe: [
      p(
        "हाइड्रोजन परमाणुमा $n$-औँ कक्षको ऊर्जा $E_n = -\\frac{13.6}{n^2}\\text{ eV}$। इलेक्ट्रोन उच्च कक्षबाट तल झर्दा फोटोन उत्सर्जन हुन्छ:",
      ),
      list([
        "**लाइमन (Lyman, $n_1=1$):** पराबैंगनी (UV); **बामर (Balmer, $n_1=2$):** देखिने प्रकाश (Visible); **पास्चेन ($n_1=3$):** अवरक्त (IR)।",
        "**ब्रागको एक्स–रे विवर्तन नियम:** **$2d\\sin\\theta = n\\lambda$**; न्यूनतम X-ray तरङ्ग लम्बाइ **$\\lambda_{\\min} = \\frac{hc}{eV}$**।",
      ]),
    ],
    lessonEn: [
      p(
        "Bohr's quantised Hydrogen levels satisfy **$E_n = -\\frac{13.6}{n^2}\\text{ eV}$** ($E_1 = -13.6\\text{ eV}$, $E_2 = -3.4\\text{ eV}$, $E_3 = -1.51\\text{ eV}$). Jumping to $n_1=1$ emits **UV Lyman**, to $n_1=2$ emits **Visible Balmer**. Continuous X-ray cutoff satisfies $\\lambda_{\\min} \\approx \\frac{12400}{V\\text{ (Volts)}}\\text{ \\AA}$.",
      ),
    ],
    noteNe: [
      p(
        "आयनन विभव (Ionisation energy) भन्नाले भुइँ कक्ष ($n=1$) बाट इलेक्ट्रोन अनन्त ($n=\\infty, E=0$) मा पुर्‍याउन चाहिने **$+13.6\\text{ eV}$** ऊर्जा हो!",
      ),
    ],
    noteEn: [
      p("For Helium-like ion $Z$, scale energy cleanly by $Z^2$: $E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$."),
    ],
    exampleNe: [
      p("हाइड्रोजन इलेक्ट्रोन $n = 2$ बाट $n = 1$ मा झर्दा कति ऊर्जा ($\\text{eV}$ मा) को फोटोन निस्कन्छ ?"),
      step(1, "$\\Delta E = (-3.4) - (-13.6) = 10.2\\text{ eV}$ (Lyman-$\\alpha$ फोटोन)।"),
    ],
    exampleEn: [
      p("Which Hydrogen series lies in the Visible electromagnetic spectrum?"),
      step(1, "**Balmer series** (electron drops from $n \\ge 3$ down to $n_1 = 2$)."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "हाइड्रोजन परमाणुको दोस्रो कक्ष ($n = 2$) मा रहेको इलेक्ट्रोनको ऊर्जा कति $\\text{eV}$ (ऋणात्मक चिह्नसहित, जस्तै `-3.4`) हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Calculate the Bohr energy (in $\\text{eV}$, including negative sign) of an electron in the $n = 2$ orbit of Hydrogen.",
        ),
      ],
      answer: {
        type: "numeric",
        value: -3.4,
        tolerance: 0.05,
        unit: "eV",
        explanation: {
          ne: [p("$E_2 = -\\frac{13.6}{2^2} = -\\frac{13.6}{4} = -3.4\\text{ eV}$।")],
          en: [p("$E_2 = -13.6 / 4 = -3.4\\text{ eV}$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-che-physical",
    code: "c12-che-t5-ionic-solubility-product-common-ion",
    titleNe: "घुलनशीलता गुणनफल (Ksp), सामान्य आयन प्रभाव र Ostwald तनुता नियम",
    titleEn: "Solubility Product (Ksp), Precipitation Criterion & Common-Ion Effect",
    prefix: "NEB 12 Chemistry 5: Ksp & Ionic Equilibrium",
    lessonNe: [
      p(
        "थोरै घुलनशील लवण (जस्तै $\\text{AgCl}$, $\\text{CaF}_2$) का लागि संतृप्त घोलमा आयन साद्रताको गुणनफल नै **$K_{sp}$**:",
      ),
      list([
        "**$AB$ प्रकार ($\\text{AgCl}$):** $K_{sp} = S^2$; **$AB_2$ प्रकार ($\\text{CaF}_2, \\text{PbCl}_2$):** $K_{sp} = 4S^3$।",
        "**अवक्षेपण सर्त:** यदि आयनिक गुणनफल **$Q_{sp} > K_{sp}$** भएमा ठोस **अवक्षेप (Precipitate)** बन्छ!",
        "**सामान्य आयन प्रभाव (Common-Ion Effect):** बलियो इलेक्ट्रोलाइट ($\\text{NH}_4\\text{Cl}$) थप्दा कमजोर आधार ($\\text{NH}_4\\text{OH}$) को आयनीकरण दबाइन्छ (**Group III** हाइड्रोक्साइड मात्र छान्ने रासायनिक आधार!)।",
      ]),
    ],
    lessonEn: [
      p(
        "Relate molar solubility $S$ to **$K_{sp}$**: $S^2$ (1:1 salt), $4S^3$ (1:2 salt), $27S^4$ (1:3 salt). Adding a common ion suppresses dissociation via Le Chatelier's shift—explaining why **$\\text{NH}_4\\text{Cl}$ + $\\text{NH}_4\\text{OH}$** precipitates Group III cations selectively while keeping soluble $\\text{Mg}^{2+}$ dissolved!",
      ),
    ],
    noteNe: [
      p(
        "प्रयोगशालामा सामान्य नुन ($\\text{NaCl}$) शुद्धीकरण गर्न संतृप्त घोलमा **HCl ग्यास** पठाउँदा $Cl^-$ आयन बढेर **$[Na^+][Cl^-] > K_{sp}$** भई शुद्ध NaCl तल थिग्रन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Salt hydrolysis: $\\text{NH}_4\\text{Cl}$ (weak base + strong acid) gives **acidic** solution ($pH < 7$); $\\text{CH}_3\\text{COONa}$ gives **basic** solution ($pH > 7$).",
      ),
    ],
    exampleNe: [
      p(
        "यदि $\\text{AgCl}$ को घुलनशीलता गुणनफल $K_{sp} = 1 \\times 10^{-10}$ छ भने मोलर घुलनशीलता $S$ कति हुन्छ ?",
      ),
      step(1, "$S = \\sqrt{K_{sp}} = \\sqrt{10^{-10}} = 10^{-5}\\text{ mol/L}$।"),
    ],
    exampleEn: [
      p(
        "Write $K_{sp}$ expression in terms of solubility $S$ for Calcium Phosphate $\\text{Ca}_3(\\text{PO}_4)_2$.",
      ),
      step(1, "$(3S)^3 (2S)^2 = 27S^3 \\cdot 4S^2 = \\mathbf{108 S^5}$."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "कुनै लवणको संतृप्त घोलमा ठोस पदार्थ **अवक्षेपित (Precipitate)** हुन आयनिक गुणनफल ($Q_{sp}$) र घुलनशीलता गुणनफल ($K_{sp}$) बिच कुन सर्त हुनुपर्छ ?",
        ),
      ],
      en: [p("Precipitation of a sparingly soluble salt begins whenever:")],
      options: [
        opt("a", "$Q_{sp} < K_{sp}$", "Qsp < Ksp"),
        opt("b", "$Q_{sp} = K_{sp}$", "Qsp = Ksp"),
        opt("c", "$Q_{sp} > K_{sp}$", "Qsp > Ksp"),
        opt("d", "$K_{sp} = 0$", "Ksp = 0"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "$Q_{sp} < K_{sp}$ मा घोल असन्तृप्त हुन्छ (अवक्षेप बन्दैन)।",
            en: "Unsaturated solution; no precipitate forms.",
          },
          b: { ne: "$Q_{sp} = K_{sp}$ ठ्याक्कै संतृप्त सन्तुलन हो।", en: "Exactly saturated equilibrium." },
          d: { ne: "घुलनशीलता स्थिराङ्क सामान्यतः धनात्मक हुन्छ।", en: "Ksp is non-zero constant." },
        }),
        explanation: {
          ne: [p("अतिरिक्त आयन साद्रता **$Q_{sp} > K_{sp}$** पुग्दा मात्र सन्तुलन पछाडि सरी अवक्षेप बन्दछ।")],
          en: [
            p(
              "When ionic product **$Q_{sp} > K_{sp}$**, the solution is supersaturated and precipitates cleanly.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-che-organic",
    code: "c12-che-t6-amines-diazonium-polymers-drugs",
    titleNe: "एमिन (1°, 2°, 3° छान्ने Carbylamine), डायजोनियम लवण र पोलिमर",
    titleEn: "Amines (Hinsberg/Carbylamine Tests), Diazonium Salts & Polymers",
    prefix: "NEB 12 Chemistry 6: Amines, Diazonium & Polymers",
    lessonNe: [
      list([
        "**Carbylamine परीक्षण ($1^\\circ$ एमिन मात्र):** $R-NH_2 + \\text{CHCl}_3 + 3\\text{KOH} \\to R-NC\\text{ (अत्यन्त गन्हाउने Isocyanide)}$ — $2^\\circ$ र $3^\\circ$ ले दिँदैनन्!",
        "**क्षारीयता क्रम (जलीय घोलमा):** $(C_2H_5)_2NH \\; (2^\\circ) > (C_2H_5)_3N \\; (3^\\circ) > C_2H_5NH_2 \\; (1^\\circ) > NH_3 > \\text{Aniline}$।",
        "**बेंजीन डायजोनियम क्लोराइड ($\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$, $0–5^\\circ\\text{C}$):** स्यान्डमेयर प्रतिक्रिया ($CuCl \\to PhCl$), फिनोल बनाउने, र सल्फा/डाइ (**Azo dye**)! **पोलिमर:** **Nylon-6,6** (Hexamethylene diamine + Adipic acid), **Bakelite** (Phenol + Formaldehyde — थर्मोसेटिङ)!",
      ]),
    ],
    lessonEn: [
      p(
        "Differentiate **$1^\\circ$ amines** immediately via the foul-smelling **Carbylamine test** ($\\text{CHCl}_3 + \\text{alc. KOH}$). **Diazotisation** of Aniline with $\\text{NaNO}_2 + \\text{HCl}$ at **$0–5^\\circ\\text{C}$** produces Benzene Diazonium Chloride—the versatile hub for Sandmeyer haloarenes and vivid orange **Azo Dyes**.",
      ),
    ],
    noteNe: [
      p(
        "**Aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$)** मा इलेक्ट्रोन जोडी बेन्जिन रिंगभित्र अनुनादमा जाने हुँदा यो अमोनिया ($NH_3$) भन्दा **कमजोर क्षार** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Distinguish **Thermoplastics** (Polythene, PVC — remouldable on heating) from **Thermosetting Polymers** (Bakelite, Melamine — cross-linked, never soften on heating).",
      ),
    ],
    exampleNe: [
      p("डायजोटाइजेसन प्रतिक्रिया किन सधैँ बरफको चिसो **$0–5^\\circ\\text{C}$** तापक्रममा मात्र गरिन्छ ?"),
      step(
        1,
        "उच्च तापक्रममा अस्थिर डायजोनियम लवण तुरुन्तै पानीसँग प्रतिक्रिया गरी फिनोल र नाइट्रोजन ग्यास ($\\text{N}_2$) मा विघटित हुन्छ!",
      ),
    ],
    exampleEn: [
      p("Name the two monomers that undergo condensation polymerisation to yield **Nylon-6,6**."),
      step(1, "**Hexamethylene diamine** ($6$ C atoms) + **Adipic acid** ($6$ C atoms), releasing water."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "प्राथमिक ($1^\\circ$), द्वितीयक ($2^\\circ$) र तृतीयक ($3^\\circ$) एमिनमध्ये कुनले क्लोरोफर्म र KOH सँग गन्हाउने आइसोसायनाइड (Carbylamine परीक्षण) दिन्छ ?",
        ),
      ],
      en: [
        p(
          "Which amine class selectively gives a positive foul-smelling **Carbylamine (Isocyanide)** test with $\\text{CHCl}_3$ and alcoholic $\\text{KOH}$?",
        ),
      ],
      options: [
        opt("a", "प्राथमिक एमिन ($1^\\circ$) मात्र", "Primary amines (1°) only"),
        opt("b", "द्वितीयक एमिन ($2^\\circ$) मात्र", "Secondary amines (2°) only"),
        opt("c", "तृतीयक एमिन ($3^\\circ$) मात्र", "Tertiary amines (3°) only"),
        opt("d", "क्वाटरनरी अमोनियम लवण", "Quaternary ammonium salts"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "$2^\\circ$ एमिनमा हाइड्रोजन १ मात्र हुँदा आइसोसायनाइड बन्दैन।",
            en: "Secondary amines fail Carbylamine.",
          },
          c: { ne: "$3^\\circ$ एमिनमा N–H बन्ध नै हुँदैन।", en: "Tertiary amines have no N–H hydrogens." },
          d: { ne: "लवणले प्रतिक्रिया गर्दैन।", en: "Unreactive." },
        }),
        explanation: {
          ne: [
            p(
              "क्लोरोफर्म र क्षारसँग केबल **प्राथमिक ($1^\\circ$) एमिन** (अलिफ्याटिक वा एरोम्याटिक दुवै) ले आइसोसायनाइड दिन्छ।",
            ),
          ],
          en: [p("Both aliphatic and aromatic **$1^\\circ$ amines** give the Carbylamine reaction cleanly.")],
        },
      },
    },
  },
  {
    parentCode: "c12-mat-algebra",
    code: "c12-mat-t4-lpp-simplex-gaussian-elimination",
    titleNe: "म्याट्रिक्स पङ्क्ति रूपान्तरण (Gauss Elimination) र Simplex / LPP",
    titleEn: "Gaussian Elimination (Row Echelon), Inverse & LPP Corner Solutions",
    prefix: "NEB 12 Maths 5: Gauss Elimination & Systems",
    lessonNe: [
      p(
        "तीन अज्ञात ($x, y, z$) युक्त रैखिक समीकरण हल गर्न **Gaussian Elimination / Row-Equivalent Method** ले Augmented म्याट्रिक्स $[A\\mid B]$ लाई माथिल्लो त्रिकोणात्मक (Upper triangular / Row Echelon) रूपमा लगेर **Back-substitution** बाट सरल तरिकाले मान निकाल्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Convert augmented matrix $[A\\mid B]$ systematically into **Row-Echelon form** via elementary row operations ($R_i \\leftrightarrow R_j$, $kR_i$, $R_i + kR_j$), then back-substitute from $z \\to y \\to x$. Compare rank consistency: no solution iff a row reads `[0 0 0 | non-zero]`!",
      ),
    ],
    noteNe: [
      p("एकपटक **Back-substitution** बाट $(x, y, z)$ निकालेपछि तीनमध्ये एक समीकरणमा राखेर तत्काल रुजु गर्नुहोस्!"),
    ],
    noteEn: [
      p(
        "Gauss–Jordan keeps eliminating upward until the left block becomes the **Identity matrix $I$**, reading $[I\\mid X]$ directly.",
      ),
    ],
    exampleNe: [
      p("यदि Row-Echelon अन्त्यमा तेस्रो पङ्क्ति `0 0 3 | 12` छ र दोस्रो `0 2 1 | 6` छ भने $z$ र $y$ निकाल्नुहोस्।"),
      step(1, "$3z = 12 \\implies z = 4$।"),
      step(2, "$2y + 4 = 6 \\implies 2y = 2 \\implies y = 1$।"),
    ],
    exampleEn: [
      p("State what augmented row `[0  0  0  |  5]` implies about a $3\\times 3$ linear system."),
      step(1, "$0x + 0y + 0z = 5$ is impossible $\\implies$ system is **inconsistent (No Solution)**."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "माथिल्लो त्रिकोणात्मक प्रणाली $2y + 3z = 16$ र $4z = 16$ मा Back-substitution बाट **$y$** को मान कति निस्कन्छ ?",
        ),
      ],
      en: [p("In upper-triangular system $2y + 3z = 16$ and $4z = 16$, find $y$ by back-substitution.")],
      answer: {
        type: "numeric",
        value: 2,
        tolerance: 0,
        explanation: {
          ne: [p("$z = 16/4 = 4 \\implies 2y + 12 = 16 \\implies 2y = 4 \\implies y = 2$।")],
          en: [p("$z = 4 \\implies 2y + 3(4) = 16 \\implies y = 2$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-mat-calculus",
    code: "c12-mat-t5-hyperbolic-partial-derivatives",
    titleNe: "हाइपरबोलिक फलन (sinh x, cosh x) र Mean Value Theorem (Rolle)",
    titleEn: "Hyperbolic Functions, Rolle's Theorem & Lagrange Mean Value Theorem",
    prefix: "NEB 12 Maths 6: Hyperbolic & Mean Value",
    lessonNe: [
      m(
        "\\cosh^2 x - \\sinh^2 x = 1, \\qquad \\frac{d}{dx}(\\sinh x) = \\cosh x, \\qquad \\frac{d}{dx}(\\cosh x) = +\\sinh x",
      ),
      p(
        "**Lagrange Mean Value Theorem (LMVT):** बन्द अन्तराल $[a,b]$ मा निरन्तर र खुला $(a,b)$ मा अवकलनीय भए कम्तीमा एक $c \\in (a,b)$ मा **$f'(c) = \\frac{f(b) - f(a)}{b - a}$** हुन्छ (यदि $f(a)=f(b)$ भए **Rolle's Theorem**: $f'(c) = 0$)।",
      ),
    ],
    lessonEn: [
      p(
        "Note the sign difference for Hyperbolic derivatives: both $(\\sinh x)' = \\cosh x$ AND $(\\cosh x)' = +\\sinh x$ are positive! By **Lagrange MVT**, average slope across $[a,b]$ equals instantaneous tangent slope **$f'(c) = \\frac{f(b) - f(a)}{b - a}$** at some interior point $c$.",
      ),
    ],
    noteNe: [
      p(
        "$f(x) = |x|$ बिन्दु $x = 0$ मा निरन्तर छ तर **अवकलनीय छैन** (तीखो कुना / Sharp corner), त्यसैले $[-1, 1]$ मा Rolle's Theorem लागु हुँदैन!",
      ),
    ],
    noteEn: [
      p("Evaluate $\\cosh(0) = 1$ and $\\sinh(0) = 0$ from definitions $\\frac{e^x \\pm e^{-x}}{2}$."),
    ],
    exampleNe: [
      p("$f(x) = x^2 - 4x + 5$ मा अन्तराल $[0, 4]$ भित्र Rolle's Theorem प्रमाणित गरी $c$ निकाल्नुहोस्।"),
      step(1, "बहुपद भएकाले $[0,4]$ मा निरन्तर, $(0,4)$ मा अवकलनीय, र $f(0) = 5 = f(4)$।"),
      step(2, "$f'(c) = 2c - 4 = 0 \\implies c = 2 \\in (0, 4)$।"),
    ],
    exampleEn: [
      p("Find $c$ guaranteed by LMVT for $f(x) = x^2$ on $[1, 3]$."),
      step(1, "$f'(c) = 2c = \\frac{9 - 1}{3 - 1} = 4 \\implies c = 2$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "अन्तराल $[1, 5]$ मा फलन $f(x) = x^2 - 6x + 8$ का लागि रोलेको साध्य (Rolle's Theorem) सन्तुष्ट गर्ने $c$ को मान कति हुन्छ ?",
        ),
      ],
      en: [
        p("Find the value $c \\in (1, 5)$ satisfying Rolle's Theorem for $f(x) = x^2 - 6x + 8$ on $[1, 5]$."),
      ],
      answer: {
        type: "numeric",
        value: 3,
        tolerance: 0.01,
        explanation: {
          ne: [p("$f(1) = 3 = f(5)$; $f'(c) = 2c - 6 = 0 \\implies c = 3$।")],
          en: [p("$f(1) = 3 = f(5)$; $f'(c) = 2c - 6 = 0 \\implies c = 3$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-bio-botany",
    code: "c12-bio-t3-transpiration-photosynthesis-c3-c4",
    titleNe: "वाष्पोत्सर्जन (Stomata K⁺ सिद्धान्त) र प्रकाशसंश्लेषण (C₃ vs C₄ चक्र)",
    titleEn: "Stomatal Transpiration (K⁺ Pump) & C3 vs C4 Photosynthesis",
    prefix: "NEB 12 Biology 3: Transpiration & C3/C4",
    lessonNe: [
      p(
        "स्टोमाटा खुल्नु र बन्द हुनुमा प्रकाशमा रक्षक कोष (Guard cells) भित्र **$K^+$ (पोटासियम आयन) पसेर** टर्गर चाप बढ्नु मुख्य कारण हो (**Levitt's $K^+$ theory**), जबकि खडेरीमा **ABA हर्मोन** ले बन्द गर्छ।",
      ),
      table(
        ["विशेषता", "C₃ बिरुवा (धान, गहुँ)", "C₄ बिरुवा (मकै, उखु)"],
        [
          ["Kranz एनाटोमी", "हुँदैन", "**हुन्छ** (Mesophyll + Bundle sheath)"],
          ["प्रथम स्थिर उत्पाद", "3-PGA (३ कार्बन)", "**OAA (४ कार्बन)** (PEP Carboxylase द्वारा)"],
          ["Photorespiration", "उच्च (तातोमा ऊर्जा नष्ट)", "लगभग **शून्य (बढी दक्ष)**"],
        ],
        "C₃ र C₄ प्रकाशसंश्लेषण तुलना",
      ),
    ],
    lessonEn: [
      p(
        "During daylight, active **$K^+$ influx** lowers guard-cell water potential, drawing water by osmosis so stomata open. **Light Reaction** (Thylakoid) splits water to yield ATP + NADPH + $O_2$, powering **Calvin ($C_3$) Cycle** inside Stroma. **$C_4$ crops** (maize, sugarcane) prevent wasteful photorespiration via **Kranz anatomy** and PEPcase.",
      ),
    ],
    noteNe: [
      p(
        "गिट्टेसन (**Guttation**) र वाष्पोत्सर्जन भिन्न हुन्: **Guttation** बिहानपख पातको छेउ (**Hydathodes**) बाट तरल पानीका थोपा चुहिनु हो, वाष्प होइन!",
      ),
    ],
    noteEn: [
      p(
        "Remember locations: **Light Reaction** occurs on **Thylakoid/Grana membranes**; **Dark Reaction (Calvin Cycle)** occurs in the **Chloroplast Stroma**.",
      ),
    ],
    exampleNe: [
      p("उखु वा मकै किन तातो र सुक्खा घाममा धान/गहुँ भन्दा बढी उत्पादनशील हुन्छन् ?"),
      step(
        1,
        "$C_4$ क्रान्ज एनाटोमी र PEP Carboxylase ले $CO_2$ केन्द्रित राखी **Photorespiration हानि शून्य** बनाउँछन्।",
      ),
    ],
    exampleEn: [
      p("Identify the plant hormone triggering stomatal closure during drought stress."),
      step(1, "**Abscisic Acid (ABA)** — often called the stress hormone."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "मकै र उखु जस्ता $C_4$ वनस्पतिमा प्रकाशसंश्लेषणको गाढा प्रतिक्रिया कहाँ पहिलो ४–कार्बन यौगिक (OAA) बन्छ र तिनको पातको विशेष संरचनालाई के भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "Which distinctive leaf anatomical arrangement minimises photorespiration in $C_4$ plants like maize and sugarcane?",
        ),
      ],
      options: [
        opt("a", "Casparian strip", "Casparian strip"),
        opt("b", "Kranz anatomy (क्रान्ज एनाटोमी)", "Kranz anatomy"),
        opt("c", "Lenticel pore", "Lenticels"),
        opt("d", "Hydathode", "Hydathodes"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "क्यास्पेरियन पट्टी जराको इन्डोडर्मिसमा हुन्छ।", en: "Found in root endodermis." },
          c: { ne: "लेन्टिसेल बिरुवाको बोक्राको ग्यास छिद्र हो।", en: "Bark gas pores." },
          d: { ne: "हाइडाथोड थोपा पानी चुहाउने छिद्र (Guttation) हो।", en: "Guttation pores on leaf tips." },
        }),
        explanation: {
          ne: [
            p(
              "$C_4$ बिरुवाका संवहन बन्डल वरिपरि बाक्लो हरितकणयुक्त कोषको घेरा नै **क्रान्ज एनाटोमी (Kranz anatomy)** हो।",
            ),
          ],
          en: [
            p(
              "**Kranz anatomy** wraps bundle-sheath cells in a wreath around veins to eliminate photorespiration.",
            ),
          ],
        },
      },
    },
  },
];

/** Populates 8 NEB Class 11 deep-dive topics (Wave 5). */
export async function seedNeb11Wave5Topics(
  academics: AcademicsService,
  content: ContentService,
  people: StaffPool,
  curriculumId: string,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await publishDigitalTopics(
    academics,
    content,
    people,
    curriculumId,
    nodes,
    NEB11_WAVE5_TOPICS,
    stats,
    existingTitles,
  );
}

/** Populates 8 NEB Class 12 deep-dive topics (Wave 5). */
export async function seedNeb12Wave5Topics(
  academics: AcademicsService,
  content: ContentService,
  people: StaffPool,
  curriculumId: string,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await publishDigitalTopics(
    academics,
    content,
    people,
    curriculumId,
    nodes,
    NEB12_WAVE5_TOPICS,
    stats,
    existingTitles,
  );
}

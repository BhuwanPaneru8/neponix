import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  list,
  m,
  opt,
  p,
  publishItemIfMissing,
  type SeedStats,
  type StaffPool,
  step,
  table,
  whyWrong,
} from "./helpers.js";

import { type Neb11MockPools, seedNebClass11Part2 } from "./neb-class11-part2.js";

export async function seedNebClass11(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<Neb11MockPools> {
  const n = (code: string) => {
    const id = nodes.get(code);
    if (!id) throw new Error(`Missing Class 11 node: ${code}`);
    return id;
  };
  const pub = (
    nodeCode: string,
    role: "lesson" | "note" | "example" | "practice",
    item: Parameters<typeof publishItemIfMissing>[4],
  ) => publishItemIfMissing(content, people, n(nodeCode), role, item, stats, existingTitles);

  // ── Physics 11 ─────────────────────────────────────────────────────────────
  await pub("c11-phy-units-vectors", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Phy 01 Lesson: Dimensional Analysis & Vector Products" },
    body: {
      ne: [
        list([
          "**विमीय विश्लेषण (Dimensional Analysis):** समीकरणको वैधता जाँच्न र भौतिक राशिबिच सम्बन्ध स्थापित गर्न `[M^a L^b T^c]` प्रयोग गरिन्छ। गुरुत्वाकर्षण स्थिराङ्क $G$ को विमा $[M^{-1}L^3T^{-2}]$ हुन्छ।",
          "**अदिश र सदिश गुणनफल:** $\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta$ (कार्य $= \\vec{F}\\cdot\\vec{d}$), र $\\vec{A}\\times\\vec{B} = AB\\sin\\theta\\,\\hat{n}$ (बलआघूर्ण $\\vec{\\tau} = \\vec{r}\\times\\vec{F}$)।",
        ]),
      ],
      en: [
        list([
          "**Dimensional Analysis:** Checks equation homogeneity and derives scaling relations via $[M^a L^b T^c]$. Universal gravitational constant $G = \\frac{Fr^2}{m_1 m_2}$ has dimensions $[M^{-1} L^3 T^{-2}]$.",
          "**Vector Dot vs Cross Product:** Scalar dot product $\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta$ vanishes for perpendicular vectors; vector cross product $|\\vec{A}\\times\\vec{B}| = AB\\sin\\theta$ gives parallelogram area.",
        ]),
      ],
    },
  });

  await pub("c11-phy-kinematics", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Phy 02 Lesson: Projectile Trajectory, Height, Time & Range" },
    body: {
      ne: [
        p("क्षितिजसँग $\\theta$ कोण बनाई $u$ प्रारम्भिक वेगले फ्याँकिएको प्रक्षेप्यको पथ पारबोलिक (Parabolic) हुन्छ:"),
        m(
          "y = x\\tan\\theta - \\frac{g x^2}{2u^2\\cos^2\\theta}, \\quad T = \\frac{2u\\sin\\theta}{g}, \\quad H = \\frac{u^2\\sin^2\\theta}{2g}, \\quad R = \\frac{u^2\\sin 2\\theta}{g}",
        ),
        callout(
          "keyPoint",
          "अधिकतम क्षितिज दूरी (Range) $\\theta = 45^\\circ$ मा प्राप्त हुन्छ र पूरक कोण $\\theta$ तथा $90^\\circ - \\theta$ ले समान क्षितिज दूरी दिन्छन्।",
        ),
      ],
      en: [
        p(
          "A projectile launched at speed $u$ and angle $\\theta$ above the horizontal follows a parabolic path under constant downward acceleration $g$:",
        ),
        m(
          "y = x\\tan\\theta - \\frac{g x^2}{2u^2\\cos^2\\theta}, \\quad T = \\frac{2u\\sin\\theta}{g}, \\quad H = \\frac{u^2\\sin^2\\theta}{2g}, \\quad R = \\frac{u^2\\sin 2\\theta}{g}",
        ),
        callout(
          "keyPoint",
          "Maximum range occurs at $\\theta = 45^\\circ$ ($R_{\\max} = \\frac{u^2}{g}$), and complementary angles ($\\theta$ and $90^\\circ - \\theta$) yield identical horizontal ranges.",
        ),
      ],
    },
  });

  await pub("c11-phy-kinematics", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "NEB 11 Phy 02 Numeric: Maximum Height of Projectile", marks: 2, difficulty: 2 },
    body: {
      ne: [
        p(
          "एउटा बललाई क्षितिजसँग $30^\\circ$ कोण बनाई $20\\text{ m/s}$ वेगले प्रक्षेपण गर्दा प्राप्त हुने अधिकतम उचाइ ($H$, मिटरमा) कति हुन्छ ? ($g = 10\\text{ m/s}^2$) ",
        ),
      ],
      en: [
        p(
          "A ball is projected at $20\\text{ m/s}$ at $30^\\circ$ above the horizontal. Calculate its maximum vertical height $H$ in metres ($g = 10\\text{ m/s}^2$).",
        ),
      ],
    },
    answer: {
      type: "numeric",
      value: 5,
      tolerance: 0.1,
      unit: "m",
      explanation: {
        ne: [
          p(
            "$H = \\frac{u^2\\sin^2\\theta}{2g} = \\frac{400 \\times (0.5)^2}{2 \\times 10} = \\frac{100}{20} = 5\\text{ m}$।",
          ),
        ],
        en: [
          p(
            "$H = \\frac{20^2 \\cdot \\sin^2 30^\\circ}{2(10)} = \\frac{400 \\times 0.25}{20} = 5\\text{ m}$.",
          ),
        ],
      },
    },
  });

  await pub("c11-phy-dynamics", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Phy 03–05 Overview: Momentum Conservation, Work-Energy & Optics" },
    body: {
      ne: [
        list([
          "**संवेग संरक्षण र घर्षण:** बाह्य बल शून्य हुँदा कुल रेखीय संवेग $\\sum m_i\\vec{v}_i$ संरक्षित रहन्छ; सीमा घर्षण $f_s = \\mu_s R$।",
          "**कार्य-ऊर्जा साध्य:** कुल कार्य गतिज ऊर्जाको परिवर्तनसँग बराबर हुन्छ ($W = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$)।",
          "**थर्मोडाइनामिक्स र प्रकाश:** समतापीय (Isothermal) र रुद्धोष्म (Adiabatic, $PV^\\gamma = \\text{const}$) प्रक्रम, तथा लेन्स निर्माता सूत्र $\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$।",
        ]),
      ],
      en: [
        list([
          "**Dynamics & Friction:** Conservation of linear momentum governs recoil and collisions; limiting static friction obeys $f_{\\max} = \\mu_s R$ with angle of repose $\\tan\\theta = \\mu_s$.",
          "**Work-Energy & Circular Motion:** Centripetal force $F_c = \\frac{mv^2}{r}$ directs radially inward while net work equals $\\Delta KE$.",
          "**Heat & Optics:** Calorimetry, linear/cubical expansion ($\\gamma = 3\\alpha$), mirror/lens makers equations, and dispersion through thin prisms.",
        ]),
      ],
    },
  });

  // ── Chemistry 11 ───────────────────────────────────────────────────────────
  await pub("c11-che-atomic-bonding", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Che 02 Lesson: Quantum Numbers, Aufbau ($Z\\le 30$) & VSEPR" },
    body: {
      ne: [
        list([
          "**चार क्वान्टम सङ्ख्या:** मुख्य ($n$: कोष), एजिमुथल ($l = 0\\dots n-1$: $s,p,d,f$), चुम्बकीय ($m = -l\\dots +l$) र स्पिन ($s = \\pm \\frac{1}{2}$)। पावलीको निषेध नियमअनुसार एउटै परमाणुका दुई इलेक्ट्रोनका चारै क्वान्टम सङ्ख्या समान हुँदैनन्।",
          "**अफबाउ अपवाद:** अर्ध-भरिएका ($d^5$) र पूर्ण-भरिएका ($d^{10}$) कक्षको अतिरिक्त स्थिरताका कारण $\\text{Cr}\\;(Z=24): [Ar]3d^5 4s^1$ र $\\text{Cu}\\;(Z=29): [Ar]3d^{10} 4s^1$ हुन्छ।",
          "**VSEPR र हाइब्रिडाइजेसन:** $\\text{CH}_4$ ($sp^3$, $109.5^\\circ$ चतुष्फलकीय), $\\text{NH}_3$ ($107^\\circ$ पिरामिडल), $\\text{H}_2\\text{O}$ ($104.5^\\circ$ V-आकार)।",
        ]),
      ],
      en: [
        list([
          "**Quantum Numbers & Principles:** Principal ($n$), Azimuthal ($l$), Magnetic ($m_l$), and Spin ($m_s = \\pm 1/2$). Hund's rule pairs electrons only after degenerate orbitals are singly occupied.",
          "**Exceptional Configurations ($Z\\le 30$):** Half-filled $3d^5$ and fully-filled $3d^{10}$ stability yields $\\text{Cr}\\;(Z=24): [Ar]\\,3d^5 4s^1$ and $\\text{Cu}\\;(Z=29): [Ar]\\,3d^{10} 4s^1$.",
          "**VSEPR & Hybridisation:** $sp$ linear ($180^\\circ$, $\\text{BeCl}_2$), $sp^2$ trigonal planar ($120^\\circ$, $\\text{BF}_3$), $sp^3$ tetrahedral ($109.5^\\circ$, $\\text{CH}_4$), compressed by lone pairs in $\\text{NH}_3$ ($107^\\circ$) and $\\text{H}_2\\text{O}$ ($104.5^\\circ$).",
        ]),
      ],
    },
  });

  await pub("c11-che-atomic-bonding", "practice", {
    kind: "question",
    questionType: "mcq",
    meta: { title: "NEB 11 Che 02 MCQ: Electronic Configuration of Chromium", marks: 1, difficulty: 2 },
    body: {
      ne: [p("क्रोमियम ($Z = 24$) को सही ग्राउन्ड-स्टेट इलेक्ट्रोन विन्यास कुन हो ?")],
      en: [p("Which is the correct ground-state valence configuration of Chromium ($\\text{Cr}, Z = 24$)?")],
      options: [
        opt("a", "$[Ar]\\,3d^4 4s^2$", "$[Ar]\\,3d^4 4s^2$"),
        opt("b", "$[Ar]\\,3d^5 4s^1$", "$[Ar]\\,3d^5 4s^1$"),
        opt("c", "$[Ar]\\,3d^6 4s^0$", "$[Ar]\\,3d^6 4s^0$"),
        opt("d", "$[Ar]\\,3d^3 4s^2 4p^1$", "$[Ar]\\,3d^3 4s^2 4p^1$"),
      ],
    },
    answer: {
      type: "mcq",
      correct: "b",
      whyWrong: whyWrong({
        a: {
          ne: "$3d^4$ भन्दा अर्ध-भरिएको $3d^5$ कक्ष बढी स्थिर हुन्छ।",
          en: "Promoting one $4s$ electron creates an extra-stable half-filled $3d^5$ sub-shell.",
        },
        c: { ne: "$4s$ बाट दुवै इलेक्ट्रोन सर्दैनन्।", en: "Only one $4s$ electron promotes." },
        d: { ne: "$4p$ कक्ष $3d$ भन्दा उच्च ऊर्जाको हुन्छ।", en: "$4p$ fills after $3d$." },
      }),
      explanation: {
        ne: [p("अर्ध-भरिएको $3d^5$ र $4s^1$ विन्यासमा विनिमय ऊर्जा र सममितिले स्थिरता दिन्छ।")],
        en: [p("Symmetry and exchange energy stabilise the half-filled $3d^5 4s^1$ configuration.")],
      },
    },
  });

  // ── Mathematics 11 ─────────────────────────────────────────────────────────
  await pub("c11-mat-calculus", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Math 04 Lesson: Limits, First Principles & Standard Derivatives" },
    body: {
      ne: [
        table(
          ["मानक सूत्र", "अभिव्यक्ति"],
          [
            [
              "सीमा सूत्र",
              "$\\lim_{x\\to a}\\frac{x^n - a^n}{x - a} = na^{n-1},\\quad \\lim_{\\theta\\to 0}\\frac{\\sin\\theta}{\\theta} = 1$",
            ],
            [
              "अवकलन (Derivative)",
              "$\\frac{d}{dx}(x^n) = nx^{n-1},\\; \\frac{d}{dx}(\\sin x) = \\cos x,\\; \\frac{d}{dx}(e^x) = e^x,\\; \\frac{d}{dx}(\\ln x) = \\frac{1}{x}$",
            ],
            [
              "समाकलन (Antiderivative)",
              "$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C\\;(n\\neq -1),\\quad \\int \\frac{1}{x}\\,dx = \\ln|x| + C$",
            ],
          ],
          "कक्षा ११ क्याल्कुलस प्रमुख सूत्रहरू",
        ),
      ],
      en: [
        table(
          ["Topic", "Key Formula"],
          [
            [
              "Algebraic & Trig Limits",
              "$\\lim_{x\\to a}\\frac{x^n - a^n}{x - a} = na^{n-1},\\quad \\lim_{\\theta\\to 0}\\frac{\\sin\\theta}{\\theta} = 1$",
            ],
            [
              "Core Derivatives",
              "$\\frac{d}{dx}(x^n) = nx^{n-1},\\; \\frac{d}{dx}(\\sin x) = \\cos x,\\; \\frac{d}{dx}(\\cos x) = -\\sin x$",
            ],
            [
              "Basic Antiderivatives",
              "$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C\\;(n\\neq -1),\\quad \\int e^x\\,dx = e^x + C$",
            ],
          ],
          "NEB Class 11 Calculus Reference",
        ),
      ],
    },
  });

  await pub("c11-mat-calculus", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "NEB 11 Math Numeric: Standard Limit Evaluation", marks: 2, difficulty: 2 },
    body: {
      ne: [p("सीमाको मान निकाल्नुहोस्: $\\lim_{x\\to 2} \\frac{x^3 - 8}{x - 2}$")],
      en: [p("Evaluate the limit: $\\lim_{x\\to 2} \\frac{x^3 - 8}{x - 2}$")],
    },
    answer: {
      type: "numeric",
      value: 12,
      tolerance: 0.01,
      explanation: {
        ne: [p("$na^{n-1} = 3 \\times 2^{3-1} = 3 \\times 4 = 12$।")],
        en: [p("Using $\\lim_{x\\to a}\\frac{x^n - a^n}{x - a} = na^{n-1}$: $3(2)^2 = 12$.")],
      },
    },
  });

  // ── Biology, Computer, Account, Economics, English & Nepali 11 ─────────────
  await pub("c11-bio-botany", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Bio Lesson: Prokaryotic vs Eukaryotic Cells, Mitosis & Meiosis" },
    body: {
      ne: [
        p(
          "युक्यारियोटिक कोषमा स्पष्ट केन्द्रक झिल्ली र झिल्लीयुक्त अङ्गाणु (माइटोकन्ड्रिया, क्लोरोप्लास्ट) हुन्छन् भने प्रोक्यारियोटिक (जस्तै जीवाणु) मा ७०S राइबोजोम र नग्न DNA मात्र हुन्छ।",
        ),
      ],
      en: [
        p(
          "Eukaryotic cells possess a double-membrane nucleus, $80\\text{S}$ ribosomes, and organelles, whereas Prokaryotes (Bacteria, Archaea) have $70\\text{S}$ ribosomes and naked circular DNA. Meiosis I reduces chromosome count from diploid ($2n$) to haploid ($n$) via crossing over at pachytene.",
        ),
      ],
    },
  });

  await pub("c11-comp-system-logic", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 CS Lesson: Logic Gates, De Morgan's Laws & C Arrays/Loops" },
    body: {
      ne: [
        p(
          "बुलियन बीजगणितमा मुख्य तर्कद्वारहरू AND, OR, NOT र युनिभर्सल गेटहरू NAND/NOR हुन्। डी-मोर्गनको नियम: $\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$ र $\\overline{A\\cdot B} = \\overline{A}+\\overline{B}$।",
        ),
      ],
      en: [
        p(
          "Basic logic gates (AND, OR, NOT) combine with Universal Gates (**NAND**, **NOR**) and XOR. De Morgan's Laws state $\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$ and $\\overline{A\\cdot B} = \\overline{A}+\\overline{B}$. In Class 11 C programming, arrays store homogeneous contiguous data indexed from `0` to `n-1`.",
        ),
      ],
    },
  });

  await pub("c11-acc-principles", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Acc Lesson: Golden Rules, Subsidiary Books & Straight-Line Depreciation" },
    body: {
      ne: [
        p(
          "लेखामानक (GAAP) अन्तर्गत व्यवसाय स्वामित्व भिन्नता (Business Entity), निरन्तरता (Going Concern) र उपार्जन (Accrual) प्रमुख हुन्। स्थिर सम्पत्तिमा वार्षिक ह्रास: $\\text{Straight Line} = \\frac{\\text{Cost} - \\text{Scrap}}{\\text{Life}}$ र घट्दो मौज्दात (WDV) विधि प्रयोग गरिन्छ।",
        ),
      ],
      en: [
        p(
          "Double-entry accounting classifies accounts into Personal (*Debit receiver, Credit giver*), Real (*Debit what comes in, Credit what goes out*), and Nominal (*Debit expenses/losses, Credit incomes/gains*). Fixed-asset depreciation follows Straight-Line or Diminishing Balance methods.",
        ),
      ],
    },
  });

  await pub("c11-eco-micro", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Econ Lesson: Laws of Demand/Supply & Price Elasticity" },
    body: {
      ne: [
        p(
          "अन्य कुरा यथावत् रहँदा मूल्य र माग परिमाणबिच विपरीत सम्बन्ध हुन्छ (Law of Demand)। मूल्य लोचदारता: $E_p = -\\frac{\\Delta Q}{\\Delta P}\\cdot\\frac{P}{Q}$।",
        ),
      ],
      en: [
        p(
          "Ceteris paribus, quantity demanded falls as price rises (Law of Demand), while market equilibrium clears at $Q_d = Q_s$. Price Elasticity of Demand $E_p = \\left|\\frac{\\Delta Q}{\\Delta P}\\cdot\\frac{P}{Q}\\right|$ classifies goods as elastic ($E_p > 1$), unitary ($1$), or inelastic ($< 1$).",
        ),
      ],
    },
  });

  await pub("c11-eng-lang-lit", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Eng/Nep Overview: Essay, Critical Review & Literary Analysis" },
    body: {
      ne: [
        p(
          "कक्षा ११ अङ्ग्रेजी र नेपालीमा पाठगत सारांश, पात्र-चित्रण, समालोचनात्मक उत्तर तथा निबन्ध/चिठी लेखनमा स्पष्ट परिचय, विश्लेषणात्मक मध्यभाग र निष्कर्ष संरचना अपनाइन्छ।",
        ),
      ],
      en: [
        p(
          "NEB Class 11 Language & Literature tests literary theme analysis (stories, poems, essays, dramas), critical short responses, essay structuring, and formal correspondence.",
        ),
      ],
    },
  });

  await pub("c11-nep-sahitya", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Nep Guide: भावविस्तार र समालोचनात्मक व्याख्या विधि" },
    body: {
      ne: [
        step(1, "प्रसङ्ग: दिइएको पद्यांश वा गद्यांश कुन पाठ र लेखकबाट लिइएको हो, सङ्क्षिप्त परिचय दिनुहोस्।"),
        step(2, "व्याख्या र विश्लेषण: मुख्य विचार, शब्दचयन, अलङ्कार र सामाजिक/दार्शनिक सन्देश स्पष्ट पार्नुहोस्।"),
        step(3, "निष्कर्ष: एक-दुई वाक्यमा मूल सन्देश समेट्नुहोस्।"),
      ],
      en: [
        step(1, "Context (*Prasanga*): Identify the text, genre, and author concisely."),
        step(2, "Analysis (*Vyakhya*): Unpack the core theme, imagery, and socio-literary significance."),
        step(3, "Conclusion (*Nishkarsha*): Summarize the central message clearly."),
      ],
    },
  });

  return seedNebClass11Part2(content, people, nodes, stats, existingTitles);
}

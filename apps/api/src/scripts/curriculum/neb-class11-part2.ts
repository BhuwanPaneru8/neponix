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
  schemeStep,
  table,
  whyWrong,
} from "./helpers.js";
import type { MathsSeedOutput } from "./see-maths-part1.js";

export interface Neb11MockPools {
  physicsMock: MathsSeedOutput["mockItemIds"];
  mathsMock: MathsSeedOutput["mockItemIds"];
}

export async function seedNebClass11Part2(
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

  const phyMcq: string[] = [];
  const phySaq: string[] = [];
  const phyLaq: string[] = [];
  const matMcq: string[] = [];
  const matSaq: string[] = [];
  const matLaq: string[] = [];

  // ── Physics 11 Unit 4 & Unit 5 ─────────────────────────────────────────────
  await pub("c11-phy-work-energy", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Phy 04 Lesson: Work-Energy Theorem, Power & Banking of Roads" },
    body: {
      ne: [
        list([
          "**कार्य-ऊर्जा साध्य:** कुल परिणामी बलले गरेको कार्य पिण्डको गतिज ऊर्जा परिवर्तनसँग बराबर हुन्छ ($W = \\Delta KE = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$)।",
          "**यान्त्रिक ऊर्जा संरक्षण:** केवल संरक्षी बल (जस्तै गुरुत्वाकर्षण) कार्यरत रहँदा $K + U = \\text{अचर}$ हुन्छ।",
          "**वृत्ताकार गति र सडकको बैंकिङ:** अभिकेन्द्रीय बल $F_c = \\frac{mv^2}{r}$; घर्षणरहित मोडमा सुरक्षित बैंकिङ कोण $\\tan\\theta = \\frac{v^2}{rg}$।",
        ]),
      ],
      en: [
        list([
          "**Work-Energy Theorem:** Net work done on a body equals change in its kinetic energy: $W = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$, and instantaneous power $P = \\vec{F}\\cdot\\vec{v}$.",
          "**Conservation of Mechanical Energy:** Under conservative forces alone, total mechanical energy $E = K + U$ stays constant throughout free fall or pendulum swing.",
          "**Uniform Circular Motion & Banked Curves:** Radial centripetal force $F_c = \\frac{mv^2}{r}$ bends velocity direction; ideal banking angle satisfies $\\tan\\theta = \\frac{v^2}{rg}$.",
        ]),
      ],
    },
  });

  phyMcq.push(
    await pub("c11-phy-work-energy", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "NEB 11 Phy 04 MCQ: Banking Angle of Circular Track", marks: 1, difficulty: 2 },
      body: {
        ne: [
          p(
            "अर्धव्यास $r$ भएको घर्षणरहित वृत्ताकार सडकमा $v$ गतिमा गाडी सुरक्षित मोडाउन बैंकिङ कोण $\\theta$ कति हुनुपर्छ ?",
          ),
        ],
        en: [
          p(
            "What is the ideal banking angle $\\theta$ for a frictionless circular road of radius $r$ and speed $v$?",
          ),
        ],
        options: [
          opt(
            "a",
            "$\\tan^{-1}\\left(\\frac{rg}{v^2}\\right)$",
            "$\\tan^{-1}\\left(\\frac{rg}{v^2}\\right)$",
          ),
          opt(
            "b",
            "$\\tan^{-1}\\left(\\frac{v^2}{rg}\\right)$",
            "$\\tan^{-1}\\left(\\frac{v^2}{rg}\\right)$",
          ),
          opt(
            "c",
            "$\\sin^{-1}\\left(\\frac{v^2}{rg}\\right)$",
            "$\\sin^{-1}\\left(\\frac{v^2}{rg}\\right)$",
          ),
          opt(
            "d",
            "$\\cos^{-1}\\left(\\frac{v^2}{rg}\\right)$",
            "$\\cos^{-1}\\left(\\frac{v^2}{rg}\\right)$",
          ),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "अंश र हर उल्टो परेको छ।", en: "Ratio $v^2/(rg)$ is inverted." },
          c: {
            ne: "$N\\sin\\theta$ र $N\\cos\\theta$ को अनुपात $\\tan\\theta$ दिन्छ।",
            en: "Dividing $N\\sin\\theta$ by $N\\cos\\theta$ gives $\\tan\\theta$.",
          },
          d: { ne: "ऊर्ध्व र क्षितिज सन्तुलनले $\\tan\\theta$ दिन्छ।", en: "Force ratio yields $\\tan\\theta$." },
        }),
        explanation: {
          ne: [
            p(
              "$N\\sin\\theta = \\frac{mv^2}{r}$ र $N\\cos\\theta = mg$ लाई भाग गर्दा $\\tan\\theta = \\frac{v^2}{rg}$ आउँछ।",
            ),
          ],
          en: [
            p("Dividing $N\\sin\\theta = mv^2/r$ by $N\\cos\\theta = mg$ gives $\\tan\\theta = v^2/(rg)$."),
          ],
        },
      },
    }),
  );

  await pub("c11-phy-work-energy", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "NEB 11 Phy 04 Numeric: Stopping Work Magnitude", marks: 2, difficulty: 1 },
    body: {
      ne: [
        p(
          "$4\\text{ kg}$ पिण्डको वस्तु $5\\text{ m/s}$ वेगले गुडिरहेको छ। यसलाई पूर्ण रूपमा रोक्न घर्षणले गर्नुपर्ने कार्यको परिमाण (जुलमा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A $4\\text{ kg}$ block slides at $5\\text{ m/s}$. Calculate the magnitude of work (in Joules) required to bring it completely to rest.",
        ),
      ],
    },
    answer: {
      type: "numeric",
      value: 50,
      tolerance: 0.1,
      unit: "J",
      explanation: {
        ne: [p("$|W| = \\frac{1}{2}mv^2 = \\frac{1}{2}(4)(5^2) = 50\\text{ J}$।")],
        en: [p("By work-energy theorem, $|W| = \\Delta K = \\frac{1}{2}(4)(5)^2 = 50\\text{ J}$.")],
      },
    },
  });

  phySaq.push(
    await pub("c11-phy-work-energy", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "NEB 11 Phy 04 SAQ: Proof of Work-Energy Theorem", marks: 3, difficulty: 2 },
      body: {
        ne: [p("कार्य-ऊर्जा साध्य (Work-Energy Theorem) लेख्नुहोस् र अचर बलका लागि प्रमाणित गर्नुहोस्।")],
        en: [p("State the Work-Energy Theorem and derive it for a body under a constant net force.")],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "अचर बल $F$ ले दूरी $s$ पार गर्दा $v^2 = u^2 + 2as \\implies as = \\frac{v^2-u^2}{2}$। तसर्थ $W = Fs = mas = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2 = \\Delta K$।",
            ),
          ],
          en: [
            p(
              "Theorem: Net work done equals change in kinetic energy. From $v^2 - u^2 = 2as$, substituting $a = F/m$ yields $Fs = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$.",
            ),
          ],
        },
        scheme: [
          schemeStep(1, "कार्य-ऊर्जा साध्यको सही कथन", "Clear statement of Work-Energy Theorem"),
          schemeStep(
            2,
            "$v^2 = u^2 + 2as$ र $F = ma$ बाट $W = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$ प्रमाण",
            "Complete algebraic derivation from $v^2 = u^2 + 2as$ and $F = ma$",
          ),
        ],
      },
    }),
  );

  phyLaq.push(
    await pub("c11-phy-work-energy", "practice", {
      kind: "question",
      questionType: "written_laq",
      meta: { title: "NEB 11 Phy 04 LAQ: Mechanics of Banked Circular Road", marks: 4, difficulty: 3 },
      body: {
        ne: [
          p(
            "मोडिएको सडकको बैंकिङ किन गरिन्छ ? घर्षणरहित बैंकिङ गरिएको सडकका लागि बैंकिङ कोण $\\theta$ को सूत्र व्युत्पत्ति गर्नुहोस्।",
          ),
        ],
        en: [
          p(
            "Explain why outer edges of curved highways are banked, and derive the expression $\\tan\\theta = \\frac{v^2}{rg}$ for an ideally banked curve.",
          ),
        ],
      },
      answer: {
        type: "written_laq",
        modelAnswer: {
          ne: [
            p(
              "अभिकेन्द्रीय बल टायर र सडकको घर्षणमा मात्र भर नपरोस् भनी सडक बाहिरी किनार उठाइन्छ। $N\\cos\\theta = mg$ र $N\\sin\\theta = \\frac{mv^2}{r}$ बाट $\\tan\\theta = \\frac{v^2}{rg}$।",
            ),
          ],
          en: [
            p(
              "Banking tilts the normal reaction $N$ inward so its horizontal component $N\\sin\\theta$ supplies centripetal force $\\frac{mv^2}{r}$ without relying on tyre friction, while $N\\cos\\theta = mg$. Dividing gives $\\tan\\theta = \\frac{v^2}{rg}$.",
            ),
          ],
        },
        scheme: [
          schemeStep(1, "बैंकिङको भौतिक आवश्यकता", "State physical purpose of banking curves"),
          schemeStep(1, "ऊर्ध्वाधर सन्तुलन $N\\cos\\theta = mg$", "Vertical equilibrium equation"),
          schemeStep(
            1,
            "क्षितिज अभिकेन्द्रीय बल $N\\sin\\theta = \\frac{mv^2}{r}$",
            "Centripetal force equation",
          ),
          schemeStep(
            1,
            "अन्तिम सूत्र $\\tan\\theta = \\frac{v^2}{rg}$",
            "Divide and conclude $\\tan\\theta = v^2/(rg)$",
          ),
        ],
      },
    }),
  );

  await pub("c11-phy-heat-optics", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Phy 05 Lesson: Thermal Expansion, Snell's Law & Gauss's Theorem" },
    body: {
      ne: [
        table(
          ["शाखा", "मुख्य सूत्र", "नोट"],
          [
            [
              "तापीय प्रसार र क्यालोरीमेट्री",
              "$\\gamma = 3\\alpha,\\; Q = mc\\Delta T$",
              "घनाकार प्रसार $\\gamma$ रेखीयको तेब्बर",
            ],
            [
              "प्रकाशिकी (Optics)",
              "$\\mu_1\\sin i = \\mu_2\\sin r,\\; \\sin i_c = \\frac{1}{\\mu}$",
              "पूर्ण आन्तरिक परावर्तन ($i > i_c$)",
            ],
            [
              "स्थिर विद्युत्",
              "$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2},\\; \\Phi = \\frac{q}{\\varepsilon_0}$",
              "कूलम्ब र गाउसको नियम",
            ],
          ],
          "कक्षा ११ ताप, प्रकाश र स्थिर विद्युत्",
        ),
      ],
      en: [
        table(
          ["Topic", "Key Formula", "Exam Point"],
          [
            [
              "Thermal Expansion & Heat",
              "$\\beta = 2\\alpha,\\; \\gamma = 3\\alpha,\\; Q = mc\\Delta\\theta$",
              "Water anomalies between $0^\\circ\\text{C}$ and $4^\\circ\\text{C}$",
            ],
            [
              "Geometrical Optics",
              "$\\mu_1\\sin i = \\mu_2\\sin r,\\; \\delta = (\\mu - 1)A$",
              "Total internal reflection requires denser-to-rarer incidence with $i > i_c$",
            ],
            [
              "Electrostatics",
              "$\\Phi_E = \\oint\\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}$",
              "Gauss's law simplifies symmetric spheres and cylinders",
            ],
          ],
          "Class 11 Heat, Optics & Electrostatics Reference",
        ),
      ],
    },
  });

  phyMcq.push(
    await pub("c11-phy-heat-optics", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: {
        title: "NEB 11 Phy 05 MCQ: Linear and Cubical Thermal Expansivity Ratio",
        marks: 1,
        difficulty: 1,
      },
      body: {
        ne: [
          p(
            "समदैशिक (Isotropic) ठोस पदार्थको रेखीय प्रसार गुणांक $\\alpha$ र घनाकार प्रसार गुणांक $\\gamma$ बिचको सम्बन्ध के हो ?",
          ),
        ],
        en: [
          p(
            "For an isotropic solid, how are cubical expansivity $\\gamma$ and linear expansivity $\\alpha$ related?",
          ),
        ],
        options: [
          opt("a", "$\\gamma = \\alpha$", "$\\gamma = \\alpha$"),
          opt("b", "$\\gamma = 2\\alpha$", "$\\gamma = 2\\alpha$"),
          opt("c", "$\\gamma = 3\\alpha$", "$\\gamma = 3\\alpha$"),
          opt("d", "$\\gamma = \\alpha/3$", "$\\gamma = \\alpha/3$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "आयातन तीनै अक्षमा फैलिन्छ।", en: "Volume expands along three axes." },
          b: {
            ne: "$2\\alpha$ क्षेत्रफल प्रसार ($\\beta$) हो।",
            en: "$2\\alpha$ is superficial expansivity $\\beta$.",
          },
          d: { ne: "$\\alpha = \\gamma/3$ हुन्छ।", en: "$\\alpha$ is $\\gamma/3$, not the reverse." },
        }),
        explanation: {
          ne: [p("लम्बाइ, चौडाइ र उचाइ तीनैतिर प्रसार हुने भएकाले $\\gamma = 3\\alpha$ हुन्छ।")],
          en: [
            p(
              "Expansion occurs equally along $x, y, z$, giving $(1+\\alpha\\Delta T)^3 \\approx 1 + 3\\alpha\\Delta T \\implies \\gamma = 3\\alpha$.",
            ),
          ],
        },
      },
    }),
  );

  phySaq.push(
    await pub("c11-phy-heat-optics", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: {
        title: "NEB 11 Phy 05 SAQ: Total Internal Reflection & Critical Angle",
        marks: 3,
        difficulty: 2,
      },
      body: {
        ne: [
          p(
            "पूर्ण आन्तरिक परावर्तन (Total Internal Reflection) का दुई सर्तहरू लेख्नुहोस् र $\\mu = \\frac{1}{\\sin i_c}$ सम्बन्ध व्युत्पत्ति गर्नुहोस्।",
          ),
        ],
        en: [
          p(
            "State two necessary conditions for Total Internal Reflection and prove $\\mu = \\frac{1}{\\sin i_c}$ for glass-air boundary.",
          ),
        ],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "सर्तहरू: (१) प्रकाश सघन माध्यमबाट विरल माध्यममा जानुपर्छ, (२) आपतन कोण क्रान्तिक कोणभन्दा ठूलो ($i > i_c$) हुनुपर्छ। स्नेलको नियमबाट $\\mu\\sin i_c = 1\\cdot\\sin 90^\\circ \\implies \\mu = \\frac{1}{\\sin i_c}$।",
            ),
          ],
          en: [
            p(
              "Conditions: light travels from denser to rarer medium and angle of incidence exceeds critical angle ($i > i_c$). At $i = i_c$, $r = 90^\\circ$, so Snell's law gives $\\mu\\sin i_c = 1\\cdot\\sin 90^\\circ \\implies \\mu = \\frac{1}{\\sin i_c}$.",
            ),
          ],
        },
        scheme: [
          schemeStep(1, "सघन-बाट-विरल माध्यम र $i > i_c$ दुवै सर्त", "State both conditions clearly"),
          schemeStep(
            2,
            "स्नेलको नियम प्रयोग गरी $\\mu = \\frac{1}{\\sin i_c}$ प्रमाण",
            "Apply Snell's law at $r = 90^\\circ$ to derive relation",
          ),
        ],
      },
    }),
  );

  // ── Chemistry 11 Remaining 4 Units ─────────────────────────────────────────
  await pub("c11-che-stoichiometry", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Che 01 Lesson: Mole Concept, Limiting Reactant & Ideal Gas Equation" },
    body: {
      ne: [
        m("n = \\frac{m}{M} = \\frac{N}{N_A} = \\frac{V_{\\text{STP}}}{22.4\\text{ L}}, \\qquad PV = nRT"),
        p(
          "सबैभन्दा पहिले समाप्त हुने र उत्पादको मात्रा सीमित गर्ने अभिकारकलाई **Limiting Reactant** भनिन्छ। वास्तविक ग्यासले उच्च चाप र न्यून तापक्रममा भ्यान डर वाल्स समीकरण पालना गर्छन्।",
        ),
      ],
      en: [
        m("n = \\frac{m}{M} = \\frac{N}{N_A} = \\frac{V_{\\text{STP}}}{22.4\\text{ L}}, \\qquad PV = nRT"),
        p(
          "Avogadro's number $N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$ links mass, particle count, and STP molar gas volume ($22.4\\text{ L}$). The reactant consumed first—the **limiting reagent**—determines maximum theoretical yield.",
        ),
      ],
    },
  });

  await pub("c11-che-stoichiometry", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "NEB 11 Che 01 Numeric: Moles in 22 g Carbon Dioxide", marks: 2, difficulty: 1 },
    body: {
      ne: [
        p("$22\\text{ g}$ कार्बन डाइअक्साइड ($\\text{CO}_2$, आणविक पिण्ड $44\\text{ g/mol}$) मा कति मोल हुन्छ ?"),
      ],
      en: [
        p(
          "Calculate the number of moles present in $22\\text{ g}$ of $\\text{CO}_2$ (molar mass $44\\text{ g/mol}$).",
        ),
      ],
    },
    answer: {
      type: "numeric",
      value: 0.5,
      tolerance: 0.01,
      unit: "mol",
      explanation: {
        ne: [p("$n = \\frac{m}{M} = \\frac{22}{44} = 0.5\\text{ mol}$।")],
        en: [p("$n = \\frac{22}{44} = 0.5\\text{ mol}$.")],
      },
    },
  });

  await pub("c11-che-periodic-redox", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Che 03 Lesson: Periodic Trends & Balancing Redox Equations" },
    body: {
      ne: [
        list([
          "**आवधिक प्रवृत्ति:** आवर्तमा बायाँबाट दायाँ जाँदा परमाणु आकार घट्छ र आयनन ऊर्जा (IE) तथा विद्युत्-ऋणात्मकता (EN) बढ्छ। समूहमा तल जाँदा आकार बढ्छ।",
          "**अक्सिडेसन र रिडक्सन:** इलेक्ट्रोन त्याग (Oxidation, O.N. वृद्धि) र इलेक्ट्रोन ग्रहण (Reduction, O.N. ह्रास); आयन-इलेक्ट्रोन र अक्सिडेसन सङ्ख्या विधिबाट सन्तुलन गरिन्छ।",
        ]),
      ],
      en: [
        list([
          "**Modern Periodic Trends:** Across a period, effective nuclear charge rises: atomic radius decreases while ionisation enthalpy and electronegativity increase. Notice half-filled stability anomalies ($\\text{N} > \\text{O}$ in $IE_1$).",
          "**Redox Reactions & Chemical Equilibrium:** Oxidation increases oxidation number; Le Chatelier's Principle predicts equilibrium shifts under concentration, pressure, and temperature changes.",
        ]),
      ],
    },
  });

  await pub("c11-che-periodic-redox", "practice", {
    kind: "question",
    questionType: "mcq",
    meta: { title: "NEB 11 Che 03 MCQ: Highest Electronegative Element", marks: 1, difficulty: 1 },
    body: {
      ne: [p("पौलिंग स्केलमा सबैभन्दा उच्च विद्युत्-ऋणात्मकता (Electronegativity) भएको तत्व कुन हो ?")],
      en: [p("Which element possesses the highest electronegativity on the Pauling scale?")],
      options: [
        opt("a", "अक्सिजन ($\\text{O}$)", "Oxygen ($\\text{O}$)"),
        opt("b", "फ्लोरिन ($\\text{F}$)", "Fluorine ($\\text{F}$)"),
        opt("c", "क्लोरिन ($\\text{Cl}$)", "Chlorine ($\\text{Cl}$)"),
        opt("d", "नाइट्रोजन ($\\text{N}$)", "Nitrogen ($\\text{N}$)"),
      ],
    },
    answer: {
      type: "mcq",
      correct: "b",
      whyWrong: whyWrong({
        a: { ne: "अक्सिजन ($3.44$) दोस्रो उच्च हो।", en: "Oxygen ($3.44$) ranks second." },
        c: {
          ne: "क्लोरिनको इलेक्ट्रोन एफिनिटी उच्च तर EN ($3.16$) कम छ।",
          en: "Chlorine has higher electron affinity, lower EN ($3.16$).",
        },
        d: { ne: "नाइट्रोजनको EN $3.04$ हुन्छ।", en: "Nitrogen EN is $3.04$." },
      }),
      explanation: {
        ne: [p("फ्लोरिन ($3.98$) आवर्त तालिकाको सबैभन्दा उच्च विद्युत्-ऋणात्मक तत्व हो।")],
        en: [p("Fluorine ($EN = 3.98$) has small atomic radius and high nuclear attraction.")],
      },
    },
  });

  await pub("c11-che-inorganic", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Che 04 Lesson: Allotropes, Ammonia (Haber), Nitric/Sulphuric Acid & Metallurgy" },
    body: {
      ne: [
        list([
          "**अपररूपता (Allotropy):** कार्बन (हीरा $sp^3$ कुचालक, ग्राफाइट $sp^2$ सुचालक); सल्फर (रोम्बिक र मोनोक्लिनिक); ओजोन पृथ्वीको पराबैंगनी कवच हो।",
          "**औद्योगिक रसायन:** हेबर प्रक्रिया ($\\text{NH}_3$), ओस्टवाल्ड ($\\text{HNO}_3$), र कन्ट्याक्ट प्रक्रिया ($\\text{H}_2\\text{SO}_4$, $\\text{V}_2\\text{O}_5$ उत्प्रेरक)।",
          "**धातुविज्ञान:** क्रसिङ $\\to$ सान्द्रीकरण (Froth flotation सल्फाइड अयस्कका लागि) $\\to$ रोस्टिङ/क्याल्सिनेसन $\\to$ स्मेल्टिङ $\\to$ शोधन।",
        ]),
      ],
      en: [
        list([
          "**Non-Metals & Allotropes:** Diamond ($sp^3$ hard insulator) vs Graphite ($sp^2$ layered conductor); Haber process ($\\text{Fe}/\\text{Mo}$), Ostwald ($\\text{Pt}$ gauze), Contact process ($\\text{V}_2\\text{O}_5$).",
          "**Metallurgy Principles:** Ore concentration (froth flotation for sulphide ores), Roasting vs Calcination, Blast/Smelting reduction, and Electrolytic refining.",
        ]),
      ],
    },
  });

  await pub("c11-che-organic", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Che 05 Lesson: IUPAC Nomenclature, Markovnikov Rule & Aromaticity" },
    body: {
      ne: [
        list([
          "**IUPAC नामाकरण:** प्रमुख क्रियात्मक समूह (Carboxylic > Aldehyde > Ketone > Alcohol) छानी सबैभन्दा लामो शृङ्खला गनिन्छ।",
          "**मार्कोभ्निकोभ नियम:** असममित अल्किनमा HX जोड्दा $\\text{H}^+$ बढी हाइड्रोजन भएको कार्बनमा र $\\text{X}^-$ कम हाइड्रोजन भएकोमा जोडिन्छ।",
          "**हकेल नियम (Aromaticity):** समतलीय, चक्रीय र संयुग्मित प्रणालीमा $(4n + 2)\\pi$ इलेक्ट्रोन ($n=1 \\implies 6\\pi$ जस्तै बेन्जिन) भएमा एरोम्याटिक हुन्छ।",
        ]),
      ],
      en: [
        list([
          "**IUPAC & Isomerism:** Longest continuous carbon chain containing principal functional group + lowest locant numbering; structural and geometrical (*cis/trans*) isomerism.",
          "**Alkenes & Alkynes:** **Markovnikov's Rule** places proton on the carbon with more hydrogens (via more stable $2^\\circ/3^\\circ$ carbocation); Ozonolysis locates double-bond position cleanly.",
          "**Benzene Aromaticity:** Planar cyclic conjugation obeying Hückel's $(4n + 2)\\pi$ electron rule ($6\\pi$ in benzene), favouring electrophilic substitution.",
        ]),
      ],
    },
  });

  // ── Mathematics 11 Remaining 3 Units ───────────────────────────────────────
  await pub("c11-mat-algebra", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Math 01 Lesson: Mathematical Logic, Complex Numbers & Matrices" },
    body: {
      ne: [
        table(
          ["विषय", "प्रमुख सूत्र / गुण"],
          [
            ["तर्कशास्त्र (Logic)", "$p\\implies q \\equiv \\neg p\\lor q$; विपरीत: $\\neg q\\implies \\neg p$"],
            ["सम्मिश्र सङ्ख्या", "$z = x + iy,\\; |z| = \\sqrt{x^2+y^2},\\; z\\bar{z} = |z|^2,\\; i^2 = -1$"],
            [
              "म्याट्रिक्स र डिटरमिनेन्ट",
              "$A^{-1} = \\frac{1}{|A|}\\text{Adj}(A)\\;(|A|\\neq 0)$; एकल म्याट्रिक्स $|A|=0$",
            ],
          ],
          "एकाइ १ बीजगणित सार तालिका",
        ),
      ],
      en: [
        table(
          ["Subtopic", "Core Identity"],
          [
            [
              "Logic & Real System",
              "De Morgan: $\\neg(p\\land q) \\equiv \\neg p\\lor\\neg q$; Triangle inequality $|a+b|\\le |a|+|b|$",
            ],
            ["Complex Numbers", "$z = x + iy,\\; |z| = \\sqrt{x^2+y^2},\\; z\\bar{z} = |z|^2$"],
            ["Matrices & Determinants", "Non-singular matrix ($|A|\\neq 0$) satisfies $AA^{-1} = I$"],
          ],
          "NEB Class 11 Unit 1 Reference",
        ),
      ],
    },
  });

  matMcq.push(
    await pub("c11-mat-algebra", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "NEB 11 Math 01 MCQ: Singular Matrix Determinant Value", marks: 1, difficulty: 1 },
      body: {
        ne: [
          p(
            "यदि म्याट्रिक्स $A = \\begin{pmatrix} k & 4 \\\\ 3 & 6 \\end{pmatrix}$ एकल (Singular) छ भने $k$ को मान कति हुन्छ ?",
          ),
        ],
        en: [
          p(
            "If matrix $A = \\begin{pmatrix} k & 4 \\\\ 3 & 6 \\end{pmatrix}$ is singular, find the value of $k$.",
          ),
        ],
        options: [
          opt("a", "$1$", "$1$"),
          opt("b", "$2$", "$2$"),
          opt("c", "$3$", "$3$"),
          opt("d", "$8$", "$8$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "$1\\times 6 - 12 = -6\\neq 0$।", en: "$6 - 12 = -6 \\neq 0$." },
          c: { ne: "$3\\times 6 - 12 = 6\\neq 0$।", en: "$18 - 12 = 6 \\neq 0$." },
          d: { ne: "$8\\times 6 - 12 = 36\\neq 0$।", en: "$48 - 12 = 36 \\neq 0$." },
        }),
        explanation: {
          ne: [p("एकल म्याट्रिक्सका लागि $|A| = 0 \\implies 6k - 12 = 0 \\implies k = 2$।")],
          en: [p("For a singular matrix, $\\det(A) = 6k - 12 = 0 \\implies k = 2$.")],
        },
      },
    }),
  );

  await pub("c11-mat-algebra", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "NEB 11 Math 01 Numeric: Modulus of Complex Number", marks: 2, difficulty: 1 },
    body: {
      ne: [p("सम्मिश्र सङ्ख्या $z = 3 - 4i$ को मापाङ्क (Modulus) $|z|$ कति हुन्छ ?")],
      en: [p("Calculate the modulus $|z|$ of the complex number $z = 3 - 4i$.")],
    },
    answer: {
      type: "numeric",
      value: 5,
      tolerance: 0.01,
      explanation: {
        ne: [p("$|z| = \\sqrt{3^2 + (-4)^2} = \\sqrt{9 + 16} = 5$।")],
        en: [p("$|z| = \\sqrt{3^2 + (-4)^2} = \\sqrt{25} = 5$.")],
      },
    },
  });

  matSaq.push(
    await pub("c11-mat-algebra", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "NEB 11 Math 01 SAQ: Conjugate Product Identity Proof", marks: 3, difficulty: 2 },
      body: {
        ne: [
          p(
            "कुनै सम्मिश्र सङ्ख्या $z = x + iy$ का लागि $z\\bar{z} = |z|^2$ र $\\frac{1}{z} = \\frac{\\bar{z}}{|z|^2}$ प्रमाणित गर्नुहोस्।",
          ),
        ],
        en: [
          p(
            "For any non-zero complex number $z = x + iy$, prove $z\\bar{z} = |z|^2$ and $z^{-1} = \\frac{\\bar{z}}{|z|^2}$.",
          ),
        ],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "$\\bar{z} = x - iy$। $z\\bar{z} = (x+iy)(x-iy) = x^2 - i^2y^2 = x^2 + y^2 = |z|^2$। दोनों पक्षलाई $z|z|^2$ ले भाग गर्दा $\\frac{1}{z} = \\frac{\\bar{z}}{|z|^2}$।",
            ),
          ],
          en: [
            p(
              "$\\bar{z} = x - iy \\implies z\\bar{z} = x^2 - (iy)^2 = x^2 + y^2 = |z|^2$. Dividing by $z|z|^2$ gives $z^{-1} = \\frac{\\bar{z}}{|z|^2}$.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "सही संयुग्मी $\\bar{z} = x - iy$ र विस्तार",
            "Write $\\bar{z} = x - iy$ and multiply $z\\bar{z}$",
          ),
          schemeStep(
            1,
            "$i^2 = -1$ राखी $|z|^2$ प्रमाणित",
            "Substitute $i^2 = -1$ to obtain $x^2 + y^2 = |z|^2$",
          ),
          schemeStep(
            1,
            "व्युत्क्रम $z^{-1} = \\frac{\\bar{z}}{|z|^2}$ निष्कर्ष",
            "Deduce $z^{-1} = \\frac{\\bar{z}}{|z|^2}$",
          ),
        ],
      },
    }),
  );

  await pub("c11-mat-trig-geo", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Math 02 Lesson: General Trig Equations, Pair of Lines & Circles" },
    body: {
      ne: [
        list([
          "**सामान्य त्रिकोणमितीय हल:** $\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n\\alpha$; $\\cos\\theta = \\cos\\alpha \\implies \\theta = 2n\\pi \\pm \\alpha$।",
          "**सरल रेखा जोडी:** $ax^2 + 2hxy + by^2 = 0$ बिचको कोण $\\tan\\theta = \\pm\\frac{2\\sqrt{h^2-ab}}{a+b}$; लम्ब सर्त $a + b = 0$।",
          "**वृत्त समीकरण:** $x^2 + y^2 + 2gx + 2fy + c = 0$ को केन्द्र $(-g, -f)$ र अर्धव्यास $\\sqrt{g^2+f^2-c}$।",
        ]),
      ],
      en: [
        list([
          "**General Trig Solutions:** $\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n\\alpha$; $\\tan\\theta = \\tan\\alpha \\implies \\theta = n\\pi + \\alpha$.",
          "**Pair of Straight Lines:** Homogeneous $ax^2 + 2hxy + by^2 = 0$ represents lines through origin, orthogonal iff $a + b = 0$ and coincident iff $h^2 = ab$.",
          "**Circle & Tangent:** General circle $x^2 + y^2 + 2gx + 2fy + c = 0$ has centre $(-g, -f)$ and tangent condition $|\\text{dist}(\\text{centre}, \\text{line})| = r$.",
        ]),
      ],
    },
  });

  matMcq.push(
    await pub("c11-mat-trig-geo", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "NEB 11 Math 02 MCQ: Orthogonal Pair of Lines Condition", marks: 1, difficulty: 1 },
      body: {
        ne: [p("समीकरण $3x^2 - 7xy + ky^2 = 0$ ले दुई लम्बवत् रेखा जनाउँछ भने $k$ को मान कति हुन्छ ?")],
        en: [
          p("If $3x^2 - 7xy + ky^2 = 0$ represents a pair of perpendicular lines, what is the value of $k$?"),
        ],
        options: [
          opt("a", "$3$", "$3$"),
          opt("b", "$-3$", "$-3$"),
          opt("c", "$7$", "$7$"),
          opt("d", "$0$", "$0$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "$a + b = 3 + 3 = 6 \\neq 0$।", en: "$a + b = 6 \\neq 0$." },
          c: { ne: "$xy$ गुणांक लम्ब सर्तमा आउँदैन।", en: "Perpendicularity depends on $a + b = 0$, not $h$." },
          d: { ne: "$3 + 0 \\neq 0$।", en: "$a + b \\neq 0$." },
        }),
        explanation: {
          ne: [p("लम्ब रेखा जोडीका लागि $a + b = 0 \\implies 3 + k = 0 \\implies k = -3$।")],
          en: [
            p("Two lines in $ax^2 + 2hxy + by^2 = 0$ are perpendicular when $a + b = 0 \\implies k = -3$."),
          ],
        },
      },
    }),
  );

  matSaq.push(
    await pub("c11-mat-trig-geo", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: {
        title: "NEB 11 Math 02 SAQ: Solving Quadratic Trigonometric Equation",
        marks: 3,
        difficulty: 2,
      },
      body: {
        ne: [
          p(
            "$0^\\circ \\le \\theta \\le 90^\\circ$ अन्तरालमा हल गर्नुहोस्: $2\\cos^2\\theta - 3\\cos\\theta + 1 = 0$",
          ),
        ],
        en: [
          p("Solve for $0^\\circ \\le \\theta \\le 90^\\circ$: $2\\cos^2\\theta - 3\\cos\\theta + 1 = 0$"),
        ],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "$(2\\cos\\theta - 1)(\\cos\\theta - 1) = 0 \\implies \\cos\\theta = \\frac{1}{2}$ वा $1 \\implies \\theta = 0^\\circ, 60^\\circ$।",
            ),
          ],
          en: [
            p(
              "Factorising: $(2\\cos\\theta - 1)(\\cos\\theta - 1) = 0 \\implies \\cos\\theta = \\frac{1}{2}$ or $1 \\implies \\theta = 0^\\circ, 60^\\circ$.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "सही गुणनखण्ड $(2\\cos\\theta - 1)(\\cos\\theta - 1) = 0$",
            "Factorise quadratic in $\\cos\\theta$",
          ),
          schemeStep(1, "$\\cos\\theta = 1 \\implies \\theta = 0^\\circ$", "Find root $\\theta = 0^\\circ$"),
          schemeStep(
            1,
            "$\\cos\\theta = \\frac{1}{2} \\implies \\theta = 60^\\circ$",
            "Find root $\\theta = 60^\\circ$",
          ),
        ],
      },
    }),
  );

  await pub("c11-mat-vectors-stats", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Math 03 Lesson: Skewness, Standard Deviation & Bayes' Theorem" },
    body: {
      ne: [
        m(
          "\\sigma = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{N}}, \\qquad CV = \\frac{\\sigma}{\\bar{x}}\\times 100\\%, \\qquad P(A\\mid B) = \\frac{P(A\\cap B)}{P(B)}",
        ),
        p(
          "कार्ल पियर्सनको विषमता गुणांक $Sk_p = \\frac{\\bar{x} - M_o}{\\sigma}$ र भेक्टर $\\vec{a}\\perp\\vec{b} \\iff \\vec{a}\\cdot\\vec{b} = 0$ परीक्षामा बारम्बार सोधिन्छ।",
        ),
      ],
      en: [
        m(
          "\\sigma = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{N}}, \\qquad CV = \\frac{\\sigma}{\\bar{x}}\\times 100\\%, \\qquad P(E_i\\mid A) = \\frac{P(E_i)P(A\\mid E_i)}{\\sum P(E_k)P(A\\mid E_k)}",
        ),
        p(
          "Lower Coefficient of Variation ($CV$) indicates more consistent data. Vectors coplanarity obeys $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\vec{a}\\cdot(\\vec{b}\\times\\vec{c}) = 0$.",
        ),
      ],
    },
  });

  matMcq.push(
    await pub("c11-mat-vectors-stats", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: {
        title: "NEB 11 Math 03 MCQ: Independent Events Intersection Probability",
        marks: 1,
        difficulty: 1,
      },
      body: {
        ne: [p("यदि $A$ र $B$ स्वतन्त्र घटनाहरू हुन् र $P(A) = 0.4$, $P(B) = 0.5$ छन् भने $P(A\\cup B)$ कति हुन्छ ?")],
        en: [
          p("If $A$ and $B$ are independent events with $P(A) = 0.4$ and $P(B) = 0.5$, find $P(A\\cup B)$."),
        ],
        options: [
          opt("a", "$0.9$", "$0.9$"),
          opt("b", "$0.7$", "$0.7$"),
          opt("c", "$0.2$", "$0.2$"),
          opt("d", "$0.8$", "$0.8$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "$P(A\\cap B) = 0.2$ घटाउन छुटेको छ।", en: "Forgot to subtract $P(A\\cap B) = 0.2$." },
          c: { ne: "$0.2$ केवल $P(A\\cap B)$ हो।", en: "$0.2$ is $P(A\\cap B)$ alone." },
          d: { ne: "गलत जोड-घटाउ।", en: "Check inclusion-exclusion arithmetic." },
        }),
        explanation: {
          ne: [p("$P(A\\cap B) = 0.4\\times 0.5 = 0.2 \\implies P(A\\cup B) = 0.4 + 0.5 - 0.2 = 0.7$।")],
          en: [p("$P(A\\cap B) = P(A)P(B) = 0.2$, so $P(A\\cup B) = 0.4 + 0.5 - 0.2 = 0.7$.")],
        },
      },
    }),
  );

  matLaq.push(
    await pub("c11-mat-vectors-stats", "practice", {
      kind: "question",
      questionType: "written_laq",
      meta: {
        title: "NEB 11 Math 03 LAQ: Variance & Standard Deviation Computation",
        marks: 4,
        difficulty: 2,
      },
      body: {
        ne: [
          p(
            "अवलोकनहरू $2, 4, 6, 8, 10$ को माध्य $\\bar{x}$, प्रसरण (Variance $\\sigma^2$) र मानक विचलन ($\\sigma$) निकाल्नुहोस्।",
          ),
        ],
        en: [
          p(
            "Find the mean $\\bar{x}$, variance $\\sigma^2$, and standard deviation $\\sigma$ of observations $2, 4, 6, 8, 10$.",
          ),
        ],
      },
      answer: {
        type: "written_laq",
        modelAnswer: {
          ne: [
            p(
              "$\\bar{x} = 30/5 = 6$; वर्ग विचलन योग $16+4+0+4+16 = 40$; $\\sigma^2 = 40/5 = 8$; $\\sigma = \\sqrt{8} = 2\\sqrt{2}$।",
            ),
          ],
          en: [
            p(
              "$\\bar{x} = 6$. Sum of squared deviations $\\sum(x-\\bar{x})^2 = (-4)^2+(-2)^2+0+2^2+4^2 = 40$. Variance $\\sigma^2 = 40/5 = 8$, $\\sigma = 2\\sqrt{2}$.",
            ),
          ],
        },
        scheme: [
          schemeStep(1, "सही माध्य $\\bar{x} = 6$", "Compute mean $\\bar{x} = 6$"),
          schemeStep(
            1,
            "विचलन वर्ग तालिका र $\\sum(x_i - \\bar{x})^2 = 40$",
            "Compute deviations and sum of squares $40$",
          ),
          schemeStep(1, "प्रसरण $\\sigma^2 = 8$", "Compute variance $\\sigma^2 = 8$"),
          schemeStep(1, "मानक विचलन $\\sigma = 2\\sqrt{2}$", "Conclude $\\sigma = 2\\sqrt{2}$"),
        ],
      },
    }),
  );

  // ── Biology, Computer Science, Account & Economics 11 Remaining Units ──────
  await pub("c11-bio-zoology", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Bio 02 Lesson: Animal Phyla, Frog (Rana tigrina) & Nepal Ecology" },
    body: {
      ne: [
        list([
          "**प्राणी वर्गीकरण:** Porifera (छिद्रित शरीर) $\\to$ Annelida (खण्डीकृत, केचुवा) $\\to$ Arthropoda (जोडिएका खुट्टा, सबैभन्दा ठूलो सङ्घ) $\\to$ Chordata (नोटोकोर्ड र पृष्ठ नलीदार स्नायु रज्जु)।",
          "**भ्यागुता (*Rana tigrina*):** ३-कोष्ठी मुटु (२ एट्रिया + १ भेन्ट्रिकल), छाला (Cutaneous) र फोक्सो श्वसन।",
          "**पारिस्थितिकी:** १०% ऊर्जा नियम (लिन्डेम्यान), नेपालका राष्ट्रिय निकुञ्ज (सगरमाथा, चितवन, बर्दिया) र दुर्लभ वन्यजन्तु संरक्षण।",
        ]),
      ],
      en: [
        list([
          "**Non-Chordates & Chordates:** Diagnostic symmetry, coelom, and organ-level progression from *Porifera* and *Plasmodium* malaria life cycle through Earthworm, Frog (*Rana tigrina*, 3-chambered heart), to Mammals.",
          "**Ecology & Wildlife Conservation:** 10% trophic energy pyramid, biogeochemical C/N cycles, and Nepal's Ramsar wetlands and national parks.",
        ]),
      ],
    },
  });

  await pub("c11-bio-zoology", "practice", {
    kind: "question",
    questionType: "mcq",
    meta: { title: "NEB 11 Bio 02 MCQ: Chambers in Frog Heart", marks: 1, difficulty: 1 },
    body: {
      ne: [p("भ्यागुता (*Rana tigrina*) को मुटुमा कतिवटा कोष्ठ (Chambers) हुन्छन् ?")],
      en: [p("How many chambers are present in the heart of an adult frog (*Rana tigrina*)?")],
      options: [
        opt("a", "$2$", "$2$"),
        opt("b", "$3$", "$3$"),
        opt("c", "$4$", "$4$"),
        opt("d", "$1$", "$1$"),
      ],
    },
    answer: {
      type: "mcq",
      correct: "b",
      whyWrong: whyWrong({
        a: { ne: "माछामा २ कोष्ठ हुन्छन्।", en: "Fish possess 2-chambered venous hearts." },
        c: { ne: "चरा र स्तनधारीमा ४ कोष्ठ हुन्छन्।", en: "Birds and mammals have 4 chambers." },
        d: { ne: "गलत विकल्प।", en: "Incorrect vertebrate chamber count." },
      }),
      explanation: {
        ne: [p("उभयचर भ्यागुतामा २ ओटा एट्रिया र १ ओटा भेन्ट्रिकल गरी ३ कोष्ठ हुन्छन्।")],
        en: [p("Amphibians possess a 3-chambered heart (two atria + one undivided ventricle).")],
      },
    },
  });

  await pub("c11-comp-c-web", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 CS 02 Lesson: C Functions/Strings, HTML5/CSS & ETA 2063" },
    body: {
      ne: [
        list([
          "**C प्रोग्रामिङ:** `for`/`while`/`do-while` लूप, `switch`, प्रयोगकर्ता-परिभाषित फंक्सन (Call by Value) र स्ट्रिङ फंक्सन (`strlen`, `strcpy`, `strcmp`)।",
          "**वेब प्रविधि I:** HTML5 सिमान्टिक ट्याग (`<header>`, `<nav>`, `<main>`, `<form>`) र CSS Box Model (Content $\\to$ Padding $\\to$ Border $\\to$ Margin)।",
          "**साइबर कानुन:** नेपालको विद्युतीय कारोबार ऐन २०६३ (ETA 2063) ले डिजिटल हस्ताक्षर र साइबर अपराध दण्डको व्यवस्था गर्छ।",
        ]),
      ],
      en: [
        list([
          "**C Programming II:** Loop control (`break`/`continue`), 1D/2D arrays, string utilities (`strlen`, `strcmp`), and user-defined functions.",
          "**Web Technology I:** HTML5 structural semantics, accessible forms/tables, CSS selectors, specificity, and the Box Model.",
          "**Information Security & Cyber Law:** Cryptography basics, digital signatures, and Nepal's Electronic Transaction Act 2063.",
        ]),
      ],
    },
  });

  await pub("c11-comp-c-web", "practice", {
    kind: "question",
    questionType: "mcq",
    meta: { title: "NEB 11 CS 02 MCQ: C Array First Element Index", marks: 1, difficulty: 1 },
    body: {
      ne: [p("C भाषामा `int marks[10];` एरेको पहिलो तत्वको इन्डेक्स कति हुन्छ ?")],
      en: [p("In C programming, what is the index of the first element in `int marks[10];`?")],
      options: [
        opt("a", "`1`", "`1`"),
        opt("b", "`0`", "`0`"),
        opt("c", "`9`", "`9`"),
        opt("d", "`10`", "`10`"),
      ],
    },
    answer: {
      type: "mcq",
      correct: "b",
      whyWrong: whyWrong({
        a: { ne: "C मा १-आधारित इन्डेक्सिङ हुँदैन।", en: "C arrays are zero-indexed, not one-indexed." },
        c: { ne: "`9` अन्तिम (दशौँ) तत्वको इन्डेक्स हो।", en: "`9` is the last element." },
        d: { ne: "`marks[10]` सीमा बाहिर जान्छ।", en: "`marks[10]` is out of bounds." },
      }),
      explanation: {
        ne: [p("C मा एरे सधैँ `0` बाट सुरु भई `n-1` सम्म जान्छ।")],
        en: [p("Zero-based indexing starts at `marks[0]` and ends at `marks[9]`.")],
      },
    },
  });

  await pub("c11-acc-adjustments", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Acc 02 Lesson: Depreciation Methods, Final Adjustments & Reserves" },
    body: {
      ne: [
        callout(
          "keyPoint",
          "अन्तिम खाता समायोजन: बक्यौता खर्च (Outstanding Expense) सम्बन्धित खर्चमा जोडिन्छ र दायित्वमा देखाइन्छ; अग्रिम भुक्तानी (Prepaid) खर्चबाट घटाई सम्पत्तिमा राखिन्छ।",
        ),
        p(
          "सरल रेखा विधि (SLM) मा वार्षिक ह्रास स्थिर रहन्छ भने घट्दो मौज्दात विधि (DBM) मा प्रत्येक वर्षको सुरु मूल्यमा प्रतिशत काटिन्छ।",
        ),
      ],
      en: [
        callout(
          "keyPoint",
          "Every closing adjustment affects two places: e.g. Outstanding Salary adds to Salary in P&L Debit and appears under Current Liabilities on the Balance Sheet.",
        ),
        p(
          "Covers Straight-Line vs Written-Down Value depreciation, Provisions for Bad Debts, Capital vs Revenue expenditure, and Single-Entry statement of affairs.",
        ),
      ],
    },
  });

  await pub("c11-acc-adjustments", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "NEB 11 Acc 02 Numeric: Annual Straight-Line Depreciation", marks: 2, difficulty: 1 },
    body: {
      ne: [
        p(
          "रु. ५०,००० मा खरिद गरिएको मेसिनको अनुमानित जीवनकाल ५ वर्ष र स्क्र्याप मूल्य रु. ५,००० छ भने सरल रेखा विधिअनुसार वार्षिक ह्रास (रु. मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A machine bought for Rs. 50,000 has a 5-year useful life and Rs. 5,000 scrap value. Calculate annual depreciation (Rs.) under Straight-Line Method.",
        ),
      ],
    },
    answer: {
      type: "numeric",
      value: 9000,
      tolerance: 1,
      unit: "Rs.",
      explanation: {
        ne: [p("$\\text{Depreciation} = \\frac{50000 - 5000}{5} = \\text{रु. } 9,000$।")],
        en: [p("$\\frac{50000 - 5000}{5} = \\text{Rs. } 9,000$.")],
      },
    },
  });

  await pub("c11-eco-macro-nepal", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 11 Econ 02 Lesson: National Income Accounting, Inflation & Nepal Resources" },
    body: {
      ne: [
        list([
          "**राष्ट्रिय आय मापन:** उत्पादन विधि (Value Added), आय विधि ($W+R+I+\\Pi$), र खर्च विधि ($C+I+G+(X-M)$)।",
          "**मुद्रास्फीति:** माग-प्रेरित (Demand-Pull) र लागत-प्रेरित (Cost-Push) मूल्यवृद्धि; क्रयशक्ति घट्ने समस्या।",
          "**नेपालको आर्थिक संरचना:** जलस्रोत ($83,000\\text{ MW}$ सम्भावना), वन, पर्यटन र विप्रेषणमा आधारित तर कृषि आधुनिकीकरण आवश्यक।",
        ]),
      ],
      en: [
        list([
          "**National Income Identities:** $\\text{GDP}_{MP} = C + I + G + (X - M)$; $\\text{NNP}_{FC} = \\text{GNP}_{MP} - \\text{Depreciation} - \\text{Net Indirect Taxes}$.",
          "**Inflation & Money:** Fisher's Equation $MV = PT$; Quantity Theory distinguishes demand-pull vs cost-push inflation.",
          "**Nepalese Economy:** Resource endowment (hydropower, forests, biodiversity), poverty alleviation, and agricultural transformation.",
        ]),
      ],
    },
  });

  await pub("c11-eco-macro-nepal", "practice", {
    kind: "question",
    questionType: "mcq",
    meta: { title: "NEB 11 Econ 02 MCQ: Expenditure Method GDP Identity", marks: 1, difficulty: 1 },
    body: {
      ne: [p("खर्च विधि (Expenditure Method) बाट बाजार मूल्यमा $\\text{GDP}$ को सही सूत्र कुन हो ?")],
      en: [p("Which expression represents $\\text{GDP}$ at market price by the Expenditure Method?")],
      options: [
        opt("a", "$C + I + G + (X - M)$", "$C + I + G + (X - M)$"),
        opt("b", "$C + I + G - (X + M)$", "$C + I + G - (X + M)$"),
        opt("c", "$C + I - G + X$", "$C + I - G + X$"),
        opt("d", "$W + R + I$", "$W + R + I$"),
      ],
    },
    answer: {
      type: "mcq",
      correct: "a",
      whyWrong: whyWrong({
        b: { ne: "आयात $M$ मात्र घटाइन्छ, निर्यात $X$ जोडिन्छ।", en: "Exports $X$ add to domestic expenditure." },
        c: { ne: "सरकारी खर्च $G$ जोडिन्छ।", en: "Government spending $G$ is positive." },
        d: { ne: "यो आय विधिको आंशिक भाग हो।", en: "That belongs to the income approach." },
      }),
      explanation: {
        ne: [p("$\\text{GDP}_{MP} = C + I + G + (X - M)$।")],
        en: [p("Private consumption $C$ + Investment $I$ + Govt spending $G$ + Net exports $(X - M)$.")],
      },
    },
  });

  return {
    physicsMock: { mcq: phyMcq, saq: phySaq, laq: phyLaq },
    mathsMock: { mcq: matMcq, saq: matSaq, laq: matLaq },
  };
}

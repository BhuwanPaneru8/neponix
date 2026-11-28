import type { ContentService } from "../../modules/content/service.js";
import {
  list,
  opt,
  p,
  publishItemIfMissing,
  type SeedStats,
  type StaffPool,
  schemeStep,
  table,
  whyWrong,
} from "./helpers.js";
import { seedNebClass12Part2 } from "./neb-class12-part2.js";
import type { MathsSeedOutput } from "./see-maths-part1.js";

export interface Neb12SeedOutput {
  physicsMock: MathsSeedOutput["mockItemIds"];
  chemistryMock: MathsSeedOutput["mockItemIds"];
  mathsMock: MathsSeedOutput["mockItemIds"];
  computerMock: MathsSeedOutput["mockItemIds"];
}

export async function seedNebClass12(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<Neb12SeedOutput> {
  const n = (code: string) => {
    const id = nodes.get(code);
    if (!id) throw new Error(`Missing Class 12 node: ${code}`);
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
  const cheMcq: string[] = [];
  const cheSaq: string[] = [];
  const cheLaq: string[] = [];

  // ── Physics 12 (Mechanics, Thermo/Optics, EM/AC, Modern) ───────────────────
  await pub("c12-phy-mechanics", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Phy 01 Lesson: Rotational Dynamics, SHM & Fluid Mechanics" },
    body: {
      ne: [
        table(
          ["विषय", "प्रमुख सूत्र", "महत्त्वपूर्ण बुँदा"],
          [
            [
              "जडत्व आघूर्ण ($I$)",
              "रड केन्द्र $\\frac{1}{12}ML^2$, चक्का $\\frac{1}{2}MR^2$, ठोस गोला $\\frac{2}{5}MR^2$",
              "कोणीय संवेग संरक्षण: $I_1\\omega_1 = I_2\\omega_2$",
            ],
            [
              "सरल आवर्त गति (SHM)",
              "$a = -\\omega^2 y,\\quad T_{\\text{pendulum}} = 2\\pi\\sqrt{\\frac{L}{g}}$",
              "स्प्रिङ: $T = 2\\pi\\sqrt{\\frac{m}{k}}$",
            ],
            [
              "बर्नौली र स्टोक्स नियम",
              "$P + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{const}$",
              "अन्तिम वेग $v_t = \\frac{2r^2(\\rho-\\sigma)g}{9\\eta}$",
            ],
          ],
          "कक्षा १२ यान्त्रिकी सूत्र तालिका",
        ),
      ],
      en: [
        table(
          ["Unit", "Core Formulas", "Board Key Takeaways"],
          [
            [
              "Rotational Dynamics",
              "$\\tau = I\\alpha,\\; K_{\\text{rot}} = \\frac{1}{2}I\\omega^2,\\; I_{\\text{rod, end}} = \\frac{1}{3}ML^2$",
              "Angular momentum $L = I\\omega$ stays conserved if $\\tau_{\\text{ext}} = 0$",
            ],
            [
              "Periodic Motion (SHM)",
              "$v = \\omega\\sqrt{a^2 - y^2},\\; T = 2\\pi\\sqrt{\\frac{L}{g}}$",
              "Simple pendulum $T$ is independent of bob mass",
            ],
            [
              "Fluid Dynamics",
              "$A_1 v_1 = A_2 v_2,\\; P + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{const}$",
              "Stokes' drag $F = 6\\pi\\eta rv$; Venturimeter measures flow rate",
            ],
          ],
          "Class 12 Mechanics Quick Reference",
        ),
      ],
    },
  });

  phyMcq.push(
    await pub("c12-phy-mechanics", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "NEB 12 Phy MCQ: Solid Sphere Moment of Inertia", marks: 1, difficulty: 1 },
      body: {
        ne: [
          p("पिण्ड $M$ र अर्धव्यास $R$ भएको ठोस गोलाको व्यासको परितः जडत्व आघूर्ण (Moment of Inertia) कति हुन्छ ?"),
        ],
        en: [
          p(
            "What is the moment of inertia of a uniform solid sphere of mass $M$ and radius $R$ about its diameter?",
          ),
        ],
        options: [
          opt("a", "$\\frac{1}{2}MR^2$", "$\\frac{1}{2}MR^2$"),
          opt("b", "$\\frac{2}{5}MR^2$", "$\\frac{2}{5}MR^2$"),
          opt("c", "$\\frac{2}{3}MR^2$", "$\\frac{2}{3}MR^2$"),
          opt("d", "$MR^2$", "$MR^2$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "$\\frac{1}{2}MR^2$ चक्का वा ठोस बेलनाको हो।",
            en: "$\\frac{1}{2}MR^2$ is for a flat circular disc or cylinder.",
          },
          c: {
            ne: "$\\frac{2}{3}MR^2$ खोक्रो गोला (Spherical shell) को हो।",
            en: "$\\frac{2}{3}MR^2$ is for a thin hollow spherical shell.",
          },
          d: { ne: "$MR^2$ गोलाकार औँठी (Ring) को हो।", en: "$MR^2$ is for a hoop/ring." },
        }),
        explanation: {
          ne: [
            p(
              "व्यासको परितः ठोस गोलाको जडत्व आघूर्ण $\\frac{2}{5}MR^2$ र स्पर्शरेखाको परितः $\\frac{7}{5}MR^2$ हुन्छ।",
            ),
          ],
          en: [
            p(
              "By integration, $I = \\frac{2}{5}MR^2$ about any diameter (and $\\frac{7}{5}MR^2$ about a tangent via parallel axis theorem).",
            ),
          ],
        },
      },
    }),
  );

  await pub("c12-phy-thermo-waves", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Phy 02 Lesson: Thermodynamics Laws, Carnot Engine & Wave Optics" },
    body: {
      ne: [
        list([
          "**उष्मागतिकी:** पहिलो नियम $dQ = dU + dW$ (ऊर्जा संरक्षण); कार्नो इन्जिनको दक्षता $\\eta = 1 - \\frac{T_2}{T_1}$ (तापक्रम केल्भिनमा अनिवार्य)।",
          "**तरङ्ग प्रकाशिकी:** यङको डबल-स्लिटमा फ्रिन्ज चौडाइ $\\beta = \\frac{\\lambda D}{d}$; विवर्तन ग्रेटिङ $d\\sin\\theta = n\\lambda$; ध्रुवीकरणमा ब्रुस्टर नियम $\\mu = \\tan i_p$।",
        ]),
      ],
      en: [
        list([
          "**Thermodynamics:** First law $dQ = dU + PdV$; Adiabatic $PV^\\gamma = \\text{const}$; Second law forbids 100% heat-to-work efficiency; Carnot efficiency $\\eta = 1 - \\frac{T_{\\text{sink}}}{T_{\\text{source}}}$ (Kelvin).",
          "**Wave Optics:** YDSE constructive interference path difference $n\\lambda$, fringe width $\\beta = \\frac{\\lambda D}{d}$; Brewster's polarizing angle $\\mu = \\tan i_p$.",
        ]),
      ],
    },
  });

  await pub("c12-phy-thermo-waves", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "NEB 12 Phy Numeric: Carnot Heat Engine Percentage Efficiency", marks: 2, difficulty: 2 },
    body: {
      ne: [
        p(
          "एउटा कार्नो इन्जिन $500\\text{ K}$ र $300\\text{ K}$ तापक्रमबिच चल्छ भने यसको प्रतिशत दक्षता ($\\%$) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A Carnot engine operates between a source at $500\\text{ K}$ and a sink at $300\\text{ K}$. Find its thermal efficiency (in %).",
        ),
      ],
    },
    answer: {
      type: "numeric",
      value: 40,
      tolerance: 0.1,
      unit: "%",
      explanation: {
        ne: [p("$\\eta = \\left(1 - \\frac{300}{500}\\right)\\times 100\\% = 0.4 \\times 100\\% = 40\\%$।")],
        en: [p("$\\eta = \\left(1 - \\frac{300}{500}\\right) \\times 100\\% = 40\\%$.")],
      },
    },
  });

  await pub("c12-phy-em-ac", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Phy 03 Lesson: AC LCR Series Resonance, Kirchhoff & Magnetic Field" },
    body: {
      ne: [
        p(
          "श्रृङ्खलाबद्ध LCR परिपथमा प्रतिबाधा $Z = \\sqrt{R^2 + (X_L - X_C)^2}$ जहाँ $X_L = 2\\pi f L$ र $X_C = \\frac{1}{2\\pi f C}$। अनुनाद (Resonance, $X_L = X_C$) मा आवृत्ति $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$ भई अधिकतम धारा प्रवाह हुन्छ।",
        ),
      ],
      en: [
        p(
          "In a series RLC AC circuit, impedance is $Z = \\sqrt{R^2 + (X_L - X_C)^2}$, RMS current is $I_{\\text{rms}} = I_0/\\sqrt{2}$, and average power $P = V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi$. Resonance occurs when $X_L = X_C$ at $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$. Kirchhoff's rules and Biot-Savart / Ampere laws anchor DC circuit and magnetic calculations.",
        ),
      ],
    },
  });

  await pub("c12-phy-modern", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Phy 04 Lesson: Photoelectric Effect, Bohr Atom, Nuclear & Diodes" },
    body: {
      ne: [
        list([
          "**फोटोइलेक्ट्रिक प्रभाव:** आइन्स्टाइन समीकरण $hf = \\phi_0 + \\frac{1}{2}mv_{\\max}^2 = hf_0 + eV_s$ जहाँ $\\phi_0$ कार्य-फलन र $V_s$ रोक्ने विभव हो।",
          "**बोर परमाणु र रेडियोधर्मिता:** हाइड्रोजन ऊर्जा स्तर $E_n = -\\frac{13.6}{n^2}\\text{ eV}$, अर्ध-आयु $T_{1/2} = \\frac{0.693}{\\lambda}$।",
          "**अर्धचालक र लजिक:** P-N जङ्क्सन डायोड Rectifier (AC $\\to$ DC) मा प्रयोग हुन्छ; पूर्ण तरङ्ग रेक्टिफायरले दुवै अर्ध-चक्र रूपान्तरण गर्छ।",
        ]),
      ],
      en: [
        list([
          "**Photoelectric Effect:** Einstein's equation $hf = \\phi_0 + K_{\\max} = hf_0 + eV_s$. Stopping potential $V_s$ rises linearly with frequency above threshold $f_0$, independent of light intensity.",
          "**Bohr Model & Radioactivity:** $E_n = -\\frac{13.6}{n^2}\\text{ eV}$, De Broglie wavelength $\\lambda = \\frac{h}{mv}$, Radioactive decay law $N = N_0 e^{-\\lambda t}$ with $T_{1/2} = \\frac{\\ln 2}{\\lambda}$.",
          "**Semiconductors:** Diodes pass forward bias and enable half/full-wave bridge rectification; NAND and NOR act as universal digital gates.",
        ]),
      ],
    },
  });

  phySaq.push(
    await pub("c12-phy-em-ac", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "NEB 12 Phy SAQ: Series LCR Resonance & Power Factor", marks: 3, difficulty: 2 },
      body: {
        ne: [
          p(
            "श्रृङ्खलाबद्ध LCR परिपथमा अनुनाद (Resonance) को अवस्था लेखी अनुनाद आवृत्ति $f_0$ निकाल्ने सूत्र स्थापित गर्नुहोस्। अनुनादमा पावर फ्याक्टर ($\\cos\\phi$) कति हुन्छ ?",
          ),
        ],
        en: [
          p(
            "State the resonance condition in a series LCR circuit, derive the resonant frequency $f_0$, and give its power factor ($\\cos\\phi$).",
          ),
        ],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "अनुनादमा $X_L = X_C \\implies 2\\pi f_0 L = \\frac{1}{2\\pi f_0 C} \\implies f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$। यहाँ $Z = R$ भएकाले पावर फ्याक्टर $\\cos\\phi = \\frac{R}{Z} = 1$ हुन्छ।",
            ),
          ],
          en: [
            p(
              "At resonance $X_L = X_C \\implies 2\\pi f_0 L = \\frac{1}{2\\pi f_0 C} \\implies f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$. Since $Z = R$, $\\cos\\phi = \\frac{R}{Z} = 1$.",
            ),
          ],
        },
        scheme: [
          schemeStep(1, "$X_L = X_C$ अवस्था उल्लेख", "State resonance condition $X_L = X_C$"),
          schemeStep(
            1,
            "$f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$ व्युत्पत्ति",
            "Derive $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$",
          ),
          schemeStep(1, "पावर फ्याक्टर $\\cos\\phi = 1$ (अधिकतम)", "Conclude power factor $\\cos\\phi = 1$"),
        ],
      },
    }),
  );

  phyLaq.push(
    await pub("c12-phy-modern", "practice", {
      kind: "question",
      questionType: "written_laq",
      meta: {
        title: "NEB 12 Phy LAQ: Einstein Photoelectric Work Function & Stopping Potential",
        marks: 4,
        difficulty: 2,
      },
      body: {
        ne: [
          p(
            "आइन्स्टाइनको फोटोइलेक्ट्रिक समीकरण लेख्नुहोस्। यदि धातुको कार्य-फलन $\\phi_0 = 2.0\\text{ eV}$ छ र $3.5\\text{ eV}$ ऊर्जा भएको फोटोन खस्दा निस्कने इलेक्ट्रोनको अधिकतम गतिज ऊर्जा ($\\text{eV}$ मा) र रोक्ने विभव ($V_s$) निकाल्नुहोस्।",
          ),
        ],
        en: [
          p(
            "Write Einstein's photoelectric equation. If a photon of energy $3.5\\text{ eV}$ strikes a metal surface of work function $2.0\\text{ eV}$, calculate the maximum kinetic energy of photoelectrons and the stopping potential $V_s$.",
          ),
        ],
      },
      answer: {
        type: "written_laq",
        modelAnswer: {
          ne: [
            p(
              "$hf = \\phi_0 + K_{\\max}$। यहाँ $K_{\\max} = 3.5 - 2.0 = 1.5\\text{ eV}$ र $eV_s = 1.5\\text{ eV} \\implies V_s = 1.5\\text{ V}$।",
            ),
          ],
          en: [
            p(
              "Equation: $E = \\phi_0 + K_{\\max}$. $K_{\\max} = 3.5 - 2.0 = 1.5\\text{ eV}$, so stopping potential $V_s = 1.5\\text{ V}$.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "सही आइन्स्टाइन समीकरण $E = \\phi_0 + K_{\\max}$",
            "State $E = \\phi_0 + K_{\\max}$ accurately",
          ),
          schemeStep(
            2,
            "अधिकतम गतिज ऊर्जा $K_{\\max} = 1.5\\text{ eV}$",
            "Compute $K_{\\max} = 3.5 - 2.0 = 1.5\\text{ eV}$",
          ),
          schemeStep(1, "रोक्ने विभव $V_s = 1.5\\text{ V}$", "Derive stopping potential $V_s = 1.5\\text{ V}$"),
        ],
      },
    }),
  );

  // ── Chemistry 12 (Physical, Electro, Inorganic, Organic) ───────────────────
  await pub("c12-che-physical", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Che 01 Lesson: Normality, pH/Buffer & Chemical Kinetics" },
    body: {
      ne: [
        table(
          ["शाखा", "प्रमुख सूत्र", "महत्त्वपूर्ण बुँदा"],
          [
            [
              "भोल्युमेट्रिक विश्लेषण",
              "$N = \\text{n-factor}\\times M,\\quad N_1 V_1 = N_2 V_2$",
              "प्राथमिक मानक: $\\text{Na}_2\\text{CO}_3$, Oxalic acid",
            ],
            [
              "आयनिक सन्तुलन",
              "$pH = -\\log_{10}[H^+],\\; pH + pOH = 14$",
              "बफर विलयन, साझा आयन प्रभाव र $K_{sp}$",
            ],
            [
              "रासायनिक गतिकी",
              "पहिलो क्रम: $t_{1/2} = \\frac{0.693}{k}$",
              "पहिलो क्रमको अर्ध-आयु प्रारम्भिक गाढापनमा निर्भर गर्दैन",
            ],
          ],
          "कक्षा १२ भौतिक रसायन सूत्र तालिका",
        ),
      ],
      en: [
        table(
          ["Topic", "Key Equations", "Exam Concept"],
          [
            [
              "Volumetric Analysis",
              "$N = \\frac{\\text{wt. (g)}}{\\text{Eq. wt}\\times V\\text{ (L)}},\\quad N_1 V_1 = N_2 V_2$",
              "Primary standards must be pure, stable & non-hygroscopic (e.g., $\\text{Na}_2\\text{CO}_3$)",
            ],
            [
              "Ionic Equilibrium",
              "$pH = -\\log_{10}[H^+],\\; K_w = [H^+][OH^-] = 10^{-14}$",
              "Precipitation occurs when Ionic Product $> K_{sp}$",
            ],
            [
              "Chemical Kinetics",
              "Zero-order $[A] = [A]_0 - kt$; 1st-order $t_{1/2} = \\frac{0.693}{k}$",
              "Order can be fractional/zero; molecularity is always a positive integer",
            ],
          ],
          "NEB Class 12 Physical Chemistry",
        ),
      ],
    },
  });

  await pub("c12-che-physical", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "NEB 12 Che Numeric: Acid-Base Titration Volume", marks: 2, difficulty: 2 },
    body: {
      ne: [
        p(
          "$20\\text{ mL}$ को $0.5\\text{ N}\\;\\text{HCl}$ लाई पूर्ण रूपमा उदासिन पार्न $0.2\\text{ N}\\;\\text{NaOH}$ को कति $\\text{mL}$ आयतन आवश्यक पर्छ ?",
        ),
      ],
      en: [
        p(
          "What volume (in $\\text{mL}$) of $0.2\\text{ N}\\;\\text{NaOH}$ is required to completely neutralise $20\\text{ mL}$ of $0.5\\text{ N}\\;\\text{HCl}$?",
        ),
      ],
    },
    answer: {
      type: "numeric",
      value: 50,
      tolerance: 0.1,
      unit: "mL",
      explanation: {
        ne: [
          p("$N_1 V_1 = N_2 V_2 \\implies 0.5 \\times 20 = 0.2 \\times V_2 \\implies V_2 = 50\\text{ mL}$।"),
        ],
        en: [p("By $N_1 V_1 = N_2 V_2$: $V_2 = \\frac{20 \\times 0.5}{0.2} = 50\\text{ mL}$.")],
      },
    },
  });

  cheMcq.push(
    await pub("c12-che-physical", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "NEB 12 Che MCQ: First-Order Half-Life Independence", marks: 1, difficulty: 1 },
      body: {
        ne: [
          p(
            "प्रथम क्रमको रासायनिक प्रतिक्रिया (First-Order Reaction) को अर्ध-आयु ($t_{1/2}$) प्रारम्भिक गाढापन $[A]_0$ सँग कसरी सम्बन्धित हुन्छ ?",
          ),
        ],
        en: [
          p(
            "How does the half-life ($t_{1/2}$) of a first-order reaction depend on initial reactant concentration $[A]_0$?",
          ),
        ],
        options: [
          opt("a", "$[A]_0$ सँग समानुपातिक हुन्छ", "Directly proportional to $[A]_0$"),
          opt("b", "$[A]_0$ मा निर्भर गर्दैन (स्वतन्त्र हुन्छ)", "Independent of $[A]_0$"),
          opt("c", "$[A]_0$ सँग व्युत्क्रमानुपातिक हुन्छ", "Inversely proportional to $[A]_0$"),
          opt("d", "$[A]_0^2$ मा निर्भर हुन्छ", "Proportional to $[A]_0^2$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "यो शून्य क्रम (Zero order, $t_{1/2} = [A]_0 / 2k$) को गुण हो।",
            en: "Proportionality to $[A]_0$ holds for zero-order reactions.",
          },
          c: {
            ne: "यो दोस्रो क्रम (Second order) को गुण हो।",
            en: "Inverse proportionality holds for second-order reactions.",
          },
          d: {
            ne: "प्रथम क्रममा $t_{1/2} = 0.693/k$ स्थिर रहन्छ।",
            en: "$t_{1/2} = 0.693/k$ has no $[A]_0$ term.",
          },
        }),
        explanation: {
          ne: [
            p(
              "$t_{1/2} = \\frac{\\ln 2}{k} = \\frac{0.693}{k}$, जसमा $[A]_0$ नहुनाले यो प्रारम्भिक गाढापनबाट स्वतन्त्र हुन्छ।",
            ),
          ],
          en: [p("First-order $t_{1/2} = \\frac{0.693}{k}$ depends solely on rate constant $k$.")],
        },
      },
    }),
  );

  await pub("c12-che-electro-thermo", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Che 02 Lesson: Enthalpy, Gibbs Free Energy & Electrochemistry" },
    body: {
      ne: [
        p(
          "स्वतस्फूर्त प्रतिक्रियाका लागि गिब्स मुक्त ऊर्जा परिवर्तन $\\Delta G = \\Delta H - T\\Delta S < 0$ हुनुपर्छ। विद्युत्-रसायनमा फ्याराडेको नियम $m = ZIt$ र मानक सेल EMF $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$ हुन्छ।",
        ),
      ],
      en: [
        p(
          "A reaction is spontaneous when Gibbs free energy change $\\Delta G = \\Delta H - T\\Delta S < 0$. In electrochemistry, $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$ and Faraday's first law relates mass deposited to charge ($m = ZIt$).",
        ),
      ],
    },
  });

  await pub("c12-che-inorganic", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Che 03 Lesson: Transition Metals, Steel/Copper Extraction & Cement" },
    body: {
      ne: [
        p(
          "संक्रमण तत्व ($d$-ब्लक) ले परिवर्तनशील अक्सिडेसन अवस्था, रङ्गिन आयन र जटिल यौगिक (Coordination complexes) बनाउँछन्। हेमाटाइटबाट ब्लास्ट फर्नेसमा फलाम, चाल्कोपाइराइटबाट तामा निष्कासन तथा सिमेन्ट/कागज उद्योग नेपालका व्यावहारिक रसायन विषय हुन्।",
        ),
      ],
      en: [
        p(
          "$d$-block Transition Metals exhibit variable oxidation states, paramagnetism, coloured complexes, and catalytic activity. Applied Class 12 units cover blast-furnace extraction of Cast Iron & Steel, Copper from chalcopyrite, Zinc/Mercury, and Portland cement manufacture.",
        ),
      ],
    },
  });

  await pub("c12-che-organic", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Che 04 Lesson: Haloalkanes, Lucas Test, Aldol/Cannizzaro & Amines" },
    body: {
      ne: [
        table(
          ["परीक्षण / प्रतिक्रिया", "अभिकर्मक र उद्देश्य", "मुख्य अवलोकन"],
          [
            [
              "लुकास परीक्षण ($1^\\circ, 2^\\circ, 3^\\circ$ अल्कोहल)",
              "निर्जल $\\text{ZnCl}_2 + \\text{conc. HCl}$",
              "$3^\\circ$: तुरुन्त धमिलो; $2^\\circ$: ५ मिनेटमा; $1^\\circ$: कोठाको तापमा हुँदैन",
            ],
            [
              "आयोडोफर्म परीक्षण",
              "$\\text{I}_2 + \\text{NaOH}$ ($\\text{CH}_3\\text{CO}-$ वा $\\text{CH}_3\\text{CH(OH)}-$)",
              "पहेँलो $\\text{CHI}_3$ अवक्षेप बन्छ",
            ],
            [
              "अल्डोल vs क्यानिजारो",
              "$\\alpha$-हाइड्रोजन भएको vs नभएको एल्डिहाइड + क्षार",
              "अल्डोल ($\\beta$-hydroxy aldehyde); क्यानिजारो ($\\text{HCHO}$ बाट आत्म-अक्सिडेसन/रिडक्सन)",
            ],
            [
              "कार्बाइलएमिन परीक्षण",
              "प्राथमिक एमिन + $\\text{CHCl}_3 + \\text{alc. KOH}$",
              "अत्यन्त दुर्गन्धित आइसोसायनाइड गन्ध ($1^\\circ$ एमिन मात्र)",
            ],
          ],
          "कक्षा १२ प्राङ्गारिक रसायन प्रमुख पहिचान परीक्षण",
        ),
      ],
      en: [
        table(
          ["Name Reaction / Test", "Reagents & Substrate", "Key Outcome"],
          [
            [
              "Lucas Test ($1^\\circ, 2^\\circ, 3^\\circ$ Alcohol)",
              "Anhydrous $\\text{ZnCl}_2 + \\text{conc. HCl}$",
              "$3^\\circ$: instant turbidity; $2^\\circ$: ~5 min; $1^\\circ$: no turbidity at room temp",
            ],
            [
              "Iodoform Test",
              "$\\text{I}_2 + \\text{NaOH}$ (tests $\\text{CH}_3\\text{CO}-$ / ethanol)",
              "Yellow precipitate of $\\text{CHI}_3$ (ethanal gives positive; methanal does not)",
            ],
            [
              "Aldol vs Cannizzaro",
              "Dilute vs Conc. $\\text{NaOH}$ on aldehydes",
              "$\\alpha$-H present $\\to$ Aldol; no $\\alpha$-H ($\\text{HCHO}$, $\\text{C}_6\\text{H}_5\\text{CHO}$) $\\to$ Cannizzaro",
            ],
            [
              "Hoffmann Bromamide",
              "Amide + $\\text{Br}_2 + 4\\text{KOH}$",
              "Steps down by 1 carbon to form $1^\\circ$ amine",
            ],
          ],
          "NEB Class 12 Organic Chemistry Board Guide",
        ),
      ],
    },
  });

  cheSaq.push(
    await pub("c12-che-organic", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: {
        title: "NEB 12 Che SAQ: Distinguishing 1, 2, 3 Degree Alcohols via Lucas Test",
        marks: 3,
        difficulty: 2,
      },
      body: {
        ne: [
          p(
            "लुकास अभिकर्मक के हो ? यसको सहायताले प्राथमिक ($1^\\circ$), द्वितीयक ($2^\\circ$) र तृतीयक ($3^\\circ$) अल्कोहल कसरी छुट्याइन्छ, रासायनिक समीकरण सहित लेख्नुहोस्।",
          ),
        ],
        en: [
          p(
            "What is Lucas reagent? How is it used to distinguish primary ($1^\\circ$), secondary ($2^\\circ$), and tertiary ($3^\\circ$) alcohols?",
          ),
        ],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "निर्जल $\\text{ZnCl}_2$ र सान्द्र $\\text{HCl}$ को मिश्रण लुकास अभिकर्मक हो। $3^\\circ$ अल्कोहलले तुरुन्तै धमिलो $\\text{RCl}$ दिन्छ, $2^\\circ$ ले ५–१० मिनेटमा र $1^\\circ$ ले तताएमा मात्र दिन्छ।",
            ),
          ],
          en: [
            p(
              "An equimolar mixture of anhydrous $\\text{ZnCl}_2$ and concentrated $\\text{HCl}$. $3^\\circ$ alcohols turn cloudy immediately ($S_N1$ carbocation stability), $2^\\circ$ in ~5 min, and $1^\\circ$ show no turbidity at room temperature.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "लुकास अभिकर्मक (निर्जल $\\text{ZnCl}_2 + \\text{conc. HCl}$)",
            "Define Lucas reagent as anhydrous $\\text{ZnCl}_2 + \\text{conc. HCl}$",
          ),
          schemeStep(
            2,
            "$3^\\circ$ तुरुन्त, $2^\\circ$ ५ मिनेट, $1^\\circ$ नदेखिने भिन्नता र समीकरण",
            "State reaction speeds for $3^\\circ, 2^\\circ, 1^\\circ$ alcohols with equation",
          ),
        ],
      },
    }),
  );

  cheLaq.push(
    await pub("c12-che-organic", "practice", {
      kind: "question",
      questionType: "written_laq",
      meta: {
        title: "NEB 12 Che LAQ: SN1 vs SN2 Reaction Mechanism in Haloalkanes",
        marks: 4,
        difficulty: 3,
      },
      body: {
        ne: [
          p(
            "$S_N1$ र $S_N2$ न्युक्लियोफिलिक प्रतिस्थापन प्रतिक्रियाबिच गति-निर्धारण चरण, क्रियाशीलता क्रम ($1^\\circ, 2^\\circ, 3^\\circ$) र स्टेरियोकेमिस्ट्रीको आधारमा तुलना गर्नुहोस्।",
          ),
        ],
        en: [
          p(
            "Compare $S_N1$ and $S_N2$ nucleophilic substitution mechanisms in haloalkanes with respect to rate law, number of steps, reactivity order, and stereochemistry.",
          ),
        ],
      },
      answer: {
        type: "written_laq",
        modelAnswer: {
          ne: [
            p(
              "$S_N1$: २ चरण (कार्बोक्याटायन बन्ने), $r = k[RX]$, क्रम $3^\\circ > 2^\\circ > 1^\\circ$, रेसिमाइजेसन। $S_N2$: १ चरण, $r = k[RX][Nu^-]$, क्रम $1^\\circ > 2^\\circ > 3^\\circ$, वाल्डेन इन्भर्सन।",
            ),
          ],
          en: [
            p(
              "$S_N1$: two steps via carbocation, unimolecular $r = k[RX]$, reactivity $3^\\circ > 2^\\circ > 1^\\circ$, racemisation. $S_N2$: single concerted step, bimolecular $r = k[RX][Nu^-]$, reactivity $1^\\circ > 2^\\circ > 3^\\circ$, 100% Walden inversion.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "चरण र कार्बोक्याटायन vs ट्रान्जिसन अवस्था",
            "Contrast 2-step carbocation vs 1-step transition state",
          ),
          schemeStep(1, "गति नियम ($k[RX]$ vs $k[RX][Nu^-]$)", "Give first-order vs second-order rate laws"),
          schemeStep(
            1,
            "अल्काइल हलाइड क्रियाशीलता क्रम",
            "State opposite $3^\\circ > 2^\\circ > 1^\\circ$ vs $1^\\circ > 2^\\circ > 3^\\circ$ orders",
          ),
          schemeStep(1, "रेसिमाइजेसन र वाल्डेन इन्भर्सन", "Contrast racemisation vs backside inversion"),
        ],
      },
    }),
  );

  // ── Remaining Class 12 Subjects (Math, Bio, CS, Account, Econ, Eng, Nep) ───
  await pub("c12-mat-algebra", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Math Lesson: Binomial Theorem, De Moivre, L'Hopital & Diff Eq" },
    body: {
      ne: [
        list([
          "**क्रमचय र बाइनोमियल:** $P(n,r) = \\frac{n!}{(n-r)!}$, $C(n,r) = \\frac{n!}{r!(n-r)!}$; $(a+x)^n$ मा सामान्य पद $T_{r+1} = C(n,r)\\,a^{n-r}x^r$।",
          "**डी मोइभर साध्य:** $(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta$ र एककका घनमूल $1+\\omega+\\omega^2 = 0,\\; \\omega^3 = 1$।",
          "**एल-हस्पितल र अवकल समीकरण:** $0/0$ वा $\\infty/\\infty$ रूपमा $\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f'(x)}{g'(x)}$; र $\\frac{dy}{dx} + Py = Q$ मा समाकलन गुणक $I.F. = e^{\\int P\\,dx}$।",
        ]),
      ],
      en: [
        list([
          "**Algebra:** $C(n,r)$ binomial general term $T_{r+1} = C(n,r)\\,a^{n-r}x^r$; De Moivre's Theorem $(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta$ and cube roots of unity ($1 + \\omega + \\omega^2 = 0, \\omega^3 = 1$).",
          "**Conic Sections:** Standard parabola ($y^2 = 4ax$), ellipse ($\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$), hyperbola ($\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$).",
          "**Calculus:** L'Hopital's Rule for $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$, integration by parts $\\int u\\,dv = uv - \\int v\\,du$, and first-order linear ODE $\\frac{dy}{dx} + Py = Q$ solved via $I.F. = e^{\\int P\\,dx}$.",
        ]),
      ],
    },
  });

  await pub("c12-bio-botany", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Bio Lesson: Plant Physiology, DNA Replication & Human Immunity" },
    body: {
      ne: [
        p(
          "वनस्पतिमा वाष्पोत्सर्जन र रन्ध्र नियन्त्रण (K+ पम्प सिद्धान्त), C3 vs C4 प्रकाशसंश्लेषण, DNA अर्ध-संरक्षित प्रतिकृति (Semi-conservative replication) र मानव शरीरमा प्रतिरक्षा र खोप प्रणाली प्रमुख परीक्षा विषय हुन्।",
        ),
      ],
      en: [
        p(
          "Class 12 Biology pairs plant anatomy/physiology (vascular bundles, transpiration, $C_3$ Calvin vs $C_4$ Hatch-Slack photosynthesis, semi-conservative DNA replication & Genetic Code) with human physiology (digestion, respiration, immunity, endocrine regulation, and CRISPR/biotech).",
        ),
      ],
    },
  });

  await pub("c12-comp-c-oop", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 CS Lesson: RDBMS Normalization, C Pointers/Files & OOP Pillars" },
    body: {
      ne: [
        list([
          "**DBMS र SQL:** 1NF (परमाणु मान), 2NF (आंशिक निर्भरता हटाउने), 3NF (संक्रामक निर्भरता हटाउने); SQL (`SELECT`, `JOIN`, `CREATE TABLE`)।",
          '**C पोइन्टर र फाइल:** `*ptr` ले मेमोरी ठेगाना होल्ड गर्छ; `FILE *fp = fopen(..., "r/w/a")` र `fprintf`/`fscanf`।',
          "**OOP र SDLC:** Encapsulation, Inheritance, Polymorphism र Abstraction; Waterfall vs Agile सफ्टवेयर मोडेल।",
        ]),
      ],
      en: [
        list([
          "**RDBMS & Normalization:** 1NF (atomic attributes), 2NF (no partial functional dependency), 3NF (no transitive dependency) + SQL DDL/DML.",
          '**C Pointers & File I/O:** Dynamic memory allocation and `fopen()`/`fclose()` (`"r"`, `"w"`, `"a"`) streams.',
          "**OOP & SDLC:** Classes/Objects, Encapsulation, Inheritance, Polymorphism, client-side JavaScript & server-side PHP fundamentals, Waterfall vs Agile development.",
        ]),
      ],
    },
  });

  await pub("c12-acc-company", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: {
      title: "NEB 12 Acc Lesson: Share Forfeiture, Cash Flow (Operating/Investing/Financing) & Costing",
    },
    body: {
      ne: [
        list([
          "**सेयर पुँजी र जफत (Forfeiture):** कल रकम नतिर्दा सेयर जफत गरी पुनः जारी (Re-issue) गरिन्छ र शेष नाफा पुँजीगत जगेडा (Capital Reserve) मा सारिन्छ।",
          "**नगद प्रवाह विवरण (Cash Flow):** सञ्चालन (Operating), लगानी (Investing) र वित्तीय (Financing) गतिविधिअनुसार नगद प्रवाह विभाजन गरिन्छ।",
          "**लागत लेखा:** FIFO र Weighted Average स्टक मूल्याङ्कन, EOQ सूत्र $\\sqrt{\\frac{2AO}{C}}$, र लागत-वित्तीय नाफा मिलान विवरण।",
        ]),
      ],
      en: [
        list([
          "**Company Shares & Debentures:** Issuing shares at par/premium, forfeiture on call arrears, re-issue, and transferring net forfeiture surplus to Capital Reserve.",
          "**Cash Flow Statement:** Categorises cash inflows/outflows cleanly into Operating, Investing, and Financing activities.",
          "**Cost Accounting:** Inventory valuation (FIFO & Weighted Average), Economic Order Quantity $\\text{EOQ} = \\sqrt{\\frac{2AO}{C}}$, Unit Cost Sheet, and Cost-Financial Reconciliation.",
        ]),
      ],
    },
  });

  await pub("c12-eco-macro", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Econ Lesson: Monetary Policy, WTO, SDGs & Laspeyres/Paasche Index" },
    body: {
      ne: [
        p(
          "केन्द्रीय बैंक (NRB) ले बैंक दर, CRR र खुला बजार कारोबारमार्फत मुद्राप्रदाय र मुद्रास्फीति नियन्त्रण गर्छ। मूल्य सूचकाङ्क: लास्पेयरेस $P_{01}^L = \\frac{\\sum p_1 q_0}{\\sum p_0 q_0}\\times 100$ र पाasche $P_{01}^P = \\frac{\\sum p_1 q_1}{\\sum p_0 q_1}\\times 100$।",
        ),
      ],
      en: [
        p(
          "Central Bank (**NRB**) uses bank rate, Cash Reserve Ratio (CRR), and open market operations for monetary stability alongside Fiscal Policy (deficit financing), WTO/SAFTA trade rules, Nepal's SDGs 2030, and Index Numbers (**Laspeyres**, **Paasche**, **Fisher Ideal Index** $\\sqrt{L \\times P}$).",
        ),
      ],
    },
  });

  await pub("c12-eng-board", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Eng/Nep Board Guide: Synthesis, Literary Essays & Academic Syntax" },
    body: {
      ne: [
        p(
          "कक्षा १२ बोर्ड परीक्षामा अङ्ग्रेजी र नेपाली दुवैमा सटिक पठन-बोध, समालोचनात्मक टिप्पणी, प्रतिवेदन लेखन र उच्च व्याकरण शुद्धतामा विशेष ध्यान दिनुपर्छ।",
        ),
      ],
      en: [
        p(
          "NEB Class 12 English & Nepali board exams assess concise reading synthesis, critical commentary on prescribed literature, structured reports/articles, and precise academic grammar.",
        ),
      ],
    },
  });

  const part2 = await seedNebClass12Part2(content, people, nodes, stats, existingTitles);

  return {
    physicsMock: { mcq: phyMcq, saq: phySaq, laq: phyLaq },
    chemistryMock: { mcq: cheMcq, saq: cheSaq, laq: cheLaq },
    mathsMock: part2.mathsMock,
    computerMock: part2.computerMock,
  };
}

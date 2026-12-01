import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  h,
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
import type { MathsSeedOutput } from "./see-maths-part1.js";

export async function seedSeeSciencePhys(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<MathsSeedOutput> {
  const n = (code: string) => {
    const id = nodes.get(code);
    if (!id) throw new Error(`Missing physics node: ${code}`);
    return id;
  };
  const pub = (
    nodeCode: string,
    role: "lesson" | "note" | "example" | "practice",
    item: Parameters<typeof publishItemIfMissing>[4],
  ) => publishItemIfMissing(content, people, n(nodeCode), role, item, stats, existingTitles);

  const mcq: string[] = [];
  const saq: string[] = [];
  const laq: string[] = [];

  // ── Unit 7: Force, Motion & Gravitation ────────────────────────────────────
  await pub("science-technology-force", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 07 Lesson: Gravitation, g Variation & Free Fall" },
    body: {
      ne: [
        p(
          "न्युटनको विश्वव्यापी गुरुत्वाकर्षण नियमअनुसार ब्रह्माण्डका कुनै दुई पिण्डबिच लाग्ने आकर्षण बल तिनीहरूको पिण्डको गुणनफलसँग समानुपातिक र केन्द्रबिचको दूरीको वर्गसँग व्युत्क्रमानुपातिक हुन्छ:",
        ),
        m(
          "F = \\frac{G\\, m_1 m_2}{d^2}, \\qquad G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2",
        ),
        h("गुरुत्व प्रवेग ($g$) र यसको परिवर्तन"),
        m("g = \\frac{GM}{R^2}"),
        list([
          "**स्वतन्त्र खसाइ र पिण्ड:** $g = \\frac{GM}{R^2}$ मा खस्ने वस्तुको पिण्ड $m$ नहुने हुनाले हावाको अवरोध नभए हलुको र गरुङ्गो वस्तु सँगै खस्छन्।",
          "**ध्रुव vs भूमध्यरेखा:** पृथ्वी ध्रुवमा थोरै चेप्टो ($R_p < R_e$) हुने भएकाले $g_{\\text{ध्रुव}} \\approx 9.83\\text{ m/s}^2 > g_{\\text{भूमध्यरेखा}} \\approx 9.78\\text{ m/s}^2$ हुन्छ।",
          "**उचाइ र गहिराइ:** सतहभन्दा माथि जाँदा वा भित्र खन्दा $g$ घट्छ र पृथ्वीको केन्द्रमा $g = 0$ हुन्छ।",
          "**स्वतन्त्र खसाइ र भारहीनता:** जब वस्तु गुरुत्व बलको मात्र प्रभावमा खस्छ ($a = g$), तब आभासी तौल $W = m(g - g) = 0$ भई भारहीनता अनुभव हुन्छ।",
        ]),
      ],
      en: [
        p(
          "Newton's Universal Law of Gravitation states that the attractive force between any two masses is directly proportional to the product of their masses and inversely proportional to the square of the distance between their centres:",
        ),
        m(
          "F = \\frac{G\\, m_1 m_2}{d^2}, \\qquad G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2",
        ),
        h("Acceleration Due to Gravity ($g$)"),
        m("g = \\frac{GM}{R^2}"),
        list([
          "**Independence of mass:** Since $g$ depends only on planet mass $M$ and radius $R$, a coin and a feather reach the ground together in a vacuum (Feather & Coin experiment).",
          "**Variation of $g$:** $g$ is greater at the poles ($9.83\\text{ m/s}^2$) than at the equator ($9.78\\text{ m/s}^2$) because Earth bulges at the equator ($R_e > R_p$). $g$ decreases with altitude and becomes $0$ at Earth's centre.",
          "**Free Fall & Weightlessness:** During free fall ($a = g$), apparent weight is $W = m(g - a) = 0$ (e.g., orbiting astronauts).",
        ]),
      ],
    },
  });

  await pub("science-technology-force", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 07 Example: Weight on Earth vs Moon & Mass Scaling" },
    body: {
      ne: [
        p(
          "६० के.जी. पिण्ड भएको व्यक्तिको पृथ्वी ($g = 9.8\\text{ m/s}^2$) र चन्द्रमा ($g_m = 1.67\\text{ m/s}^2$) मा तौल कति हुन्छ ?",
        ),
        step(1, "पृथ्वीमा तौल: $W_e = mg_e = 60 \\times 9.8 = 588\\text{ N}$।"),
        step(
          2,
          "चन्द्रमामा पिण्ड अपरिवर्तित $60\\text{ kg}$ नै रहन्छ; तौल $W_m = 60 \\times 1.67 = 100.2\\text{ N}$।",
        ),
      ],
      en: [
        p(
          "Calculate the weight of a $60\\text{ kg}$ person on Earth ($g = 9.8\\text{ m/s}^2$) and on the Moon ($g_m = 1.67\\text{ m/s}^2$).",
        ),
        step(1, "Weight on Earth: $W_e = mg_e = 60 \\times 9.8 = 588\\text{ N}$."),
        step(
          2,
          "Mass stays constant at $60\\text{ kg}$; weight on the Moon: $W_m = 60 \\times 1.67 = 100.2\\text{ N}$.",
        ),
      ],
    },
  });

  mcq.push(
    await pub("science-technology-force", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Sci 07 MCQ: Effect of Doubling Mass & Halving Distance", marks: 1, difficulty: 2 },
      body: {
        ne: [
          p("दुईवटा पिण्डहरूको मान दोब्बर र दूरी आधा पार्दा तिनीहरूबिच लाग्ने गुरुत्वाकर्षण बल पहिलेभन्दा कति गुणा हुन्छ ?"),
        ],
        en: [
          p(
            "If the mass of both objects is doubled and the distance between them is halved, the gravitational force becomes:",
          ),
        ],
        options: [
          opt("a", "$4$ गुणा", "$4$ times"),
          opt("b", "$8$ गुणा", "$8$ times"),
          opt("c", "$16$ गुणा", "$16$ times"),
          opt("d", "आधा", "Half"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "पिण्ड दोब्बर गर्दा मात्र $2 \\times 2 = 4$ गुणा हुन्छ; दूरी आधा गर्दा $1/(1/2)^2 = 4$ गुणा थपिन्छ।",
            en: "Doubling masses gives $\\times 4$, and halving distance adds another $\\times 4$.",
          },
          b: { ne: "दूरीको वर्ग गर्न छुटेको छ।", en: "Distance must be squared in $d^2$." },
          d: { ne: "बल घट्दैन, बढ्छ।", en: "Force increases substantially." },
        }),
        explanation: {
          ne: [p("$F' = \\frac{G(2m_1)(2m_2)}{(d/2)^2} = \\frac{4}{1/4}F = 16F$।")],
          en: [p("$F' = \\frac{G(2m_1)(2m_2)}{(d/2)^2} = 16 \\frac{Gm_1m_2}{d^2} = 16F$.")],
        },
      },
    }),
  );

  // ── Unit 8: Pressure ───────────────────────────────────────────────────────
  await pub("sci-08-pressure", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 08 Lesson: Pascal's Law, Upthrust & Archimedes' Principle" },
    body: {
      ne: [
        list([
          "**पास्कलको नियम:** बन्द भाँडामा रहेको तरलमा दिइएको चाप चारैतर्फ बराबर प्रसारण हुन्छ ($\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$)। प्रयोग: हाइड्रोलिक ब्रेक, हाइड्रोलिक प्रेस र कार लिफ्ट।",
          "**ऊर्ध्वचाप (Upthrust):** तरल वा ग्यासले डुबेको वस्तुमाथि माथितिर लगाउने बल $U = V\\rho g$।",
          "**आर्किमिडिजको सिद्धान्त:** तरलमा आंशिक वा पूर्ण डुबाउँदा घट्ने आभासी तौल वस्तुले विस्थापित गरेको तरलको तौलसँग बराबर हुन्छ।",
          "**तैरने नियम:** तैरने वस्तुको तौल विस्थापित तरलको तौलसँग बराबर हुन्छ; वस्तुको घनत्व तरलको भन्दा कम हुँदा वस्तु तैरिन्छ।",
        ]),
        callout(
          "tip",
          "समान पिण्ड भएको ताजा पानीभन्दा नुनिलो समुद्रको पानीको घनत्व बढी हुने भएकाले समुद्रमा पौडिन र जहाज तैरिन सजिलो हुन्छ।",
        ),
      ],
      en: [
        list([
          "**Pascal's Law:** Pressure applied to an enclosed incompressible fluid transmits equally in all directions ($\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$). Used in hydraulic brakes and hydraulic lifts.",
          "**Upthrust (Buoyant Force):** Upward force exerted by a fluid: $U = V\\rho g$.",
          "**Archimedes' Principle:** When a body is partially or wholly immersed in a fluid, the upthrust equals the weight of fluid displaced.",
          "**Law of Floatation:** A floating body displaces its own weight of fluid ($W_{\\text{body}} = W_{\\text{displaced liquid}}$). Saltwater has higher density than freshwater, giving greater upthrust per unit immersed volume.",
        ]),
      ],
    },
  });

  await pub("sci-08-pressure", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "SEE Sci 08 Numeric: Hydraulic Lift Force Multiplication", marks: 2, difficulty: 2 },
    body: {
      ne: [
        p(
          "एउटा हाइड्रोलिक प्रेसको सानो पिस्टनको क्षेत्रफल $10\\text{ cm}^2$ र ठुलो पिस्टनको क्षेत्रफल $100\\text{ cm}^2$ छ। सानो पिस्टनमा $50\\text{ N}$ बल लगाउँदा ठुलो पिस्टनमा कति न्युटन बल उत्पन्न हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A hydraulic lift has small piston area $10\\text{ cm}^2$ and large piston area $100\\text{ cm}^2$. What force in Newtons is produced when $50\\text{ N}$ is applied to the small piston?",
        ),
      ],
    },
    answer: {
      type: "numeric",
      value: 500,
      tolerance: 0.5,
      unit: "N",
      explanation: {
        ne: [p("$F_2 = F_1 \\times \\frac{A_2}{A_1} = 50 \\times \\frac{100}{10} = 500\\text{ N}$।")],
        en: [p("By Pascal's law: $F_2 = 50 \\times \\frac{100}{10} = 500\\text{ N}$.")],
      },
    },
  });

  // ── Unit 9: Heat ───────────────────────────────────────────────────────────
  await pub("sci-09-heat", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 09 Lesson: Anomalous Expansion of Water & Specific Heat" },
    body: {
      ne: [
        p(
          "**ताप ऊर्जा (Heat)** अणुहरूको कुल गतिज ऊर्जा हो (SI एकाइ जुल $\\text{J}$) भने **तापक्रम (Temperature)** औसत गतिज ऊर्जाको मापन हो (SI एकाइ केल्भिन $\\text{K}$)।",
        ),
        list([
          "**पानीको असाधारण प्रसार (Anomalous Expansion):** पानीलाई $0^\\circ\\text{C}$ बाट $4^\\circ\\text{C}$ सम्म तताउँदा आयतन बढ्नुको सट्टा घट्छ। त्यसैले $4^\\circ\\text{C}$ मा पानीको घनत्व अधिकतम ($1000\\text{ kg/m}^3$) हुन्छ र जाडोमा तलाउको पिँध $4^\\circ\\text{C}$ मै तरल रही जलचर जोगिन्छन्।",
          "**विशिष्ट तापधारण क्षमता ($s$):** $1\\text{ kg}$ वस्तुको तापक्रम $1^\\circ\\text{C}$ बढाउन चाहिने ताप: $Q = ms\\Delta t$। पानीको उच्च $s = 4200\\text{ J kg}^{-1}{^\\circ\\text{C}}^{-1}$ हुने भएकाले कार रेडिएटर र तताउने थैलीमा प्रयोग हुन्छ।",
          "**तापमापी रूपान्तरण:** $\\frac{C}{100} = \\frac{F - 32}{180} = \\frac{K - 273}{100}$।",
        ]),
      ],
      en: [
        p(
          "**Heat** is the sum of molecular kinetic energies (SI unit: Joule $\\text{J}$), while **Temperature** measures the average kinetic energy per molecule (SI unit: Kelvin $\\text{K}$).",
        ),
        list([
          "**Anomalous Expansion of Water:** Between $0^\\circ\\text{C}$ and $4^\\circ\\text{C}$, water contracts when heated and expands when cooled, reaching maximum density at $4^\\circ\\text{C}$. Surface ice insulates $4^\\circ\\text{C}$ liquid below, preserving aquatic life in frozen lakes.",
          "**Specific Heat Capacity ($s$):** Heat absorbed/released is $Q = m s \\Delta t$. Water's very high specific heat ($4200\\text{ J kg}^{-1}\\,{^\\circ\\text{C}}^{-1}$) makes it ideal for cooling engines and coastal climate moderation.",
          "**Scale Conversion:** $\\frac{C}{100} = \\frac{F - 32}{180} = \\frac{K - 273}{100}$.",
        ]),
      ],
    },
  });

  await pub("sci-09-heat", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "SEE Sci 09 Numeric: Heating Water Specific Heat Calculation", marks: 2, difficulty: 2 },
    body: {
      ne: [
        p(
          "$2\\text{ kg}$ पानीको तापक्रम $20^\\circ\\text{C}$ बाट $70^\\circ\\text{C}$ पुर्याउन कति जुल ($\\text{J}$) ताप चाहिन्छ ? (पानीको $s = 4200\\text{ J/kg}\\,{^\\circ\\text{C}}$)",
        ),
      ],
      en: [
        p(
          "How much heat in Joules is needed to raise the temperature of $2\\text{ kg}$ of water from $20^\\circ\\text{C}$ to $70^\\circ\\text{C}$? ($s = 4200\\text{ J/kg}\\,{^\\circ\\text{C}}$)",
        ),
      ],
    },
    answer: {
      type: "numeric",
      value: 420000,
      tolerance: 100,
      unit: "J",
      explanation: {
        ne: [p("$Q = ms\\Delta t = 2 \\times 4200 \\times (70 - 20) = 420,000\\text{ J}$।")],
        en: [p("$Q = 2 \\times 4200 \\times 50 = 420,000\\text{ J}$ ($420\\text{ kJ}$).")],
      },
    },
  });

  // ── Unit 10: Wave and Light ────────────────────────────────────────────────
  await pub("sci-10-wave-light", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 10 Lesson: Refraction, Total Internal Reflection, Lenses & Eye Defects" },
    body: {
      ne: [
        list([
          "**प्रकाशको आवर्तन र TIR:** घना माध्यमबाट विरल माध्यममा जाँदा आपतन कोण क्रान्तिक कोण ($c$) भन्दा ठुलो भए पूर्ण आन्तरिक परावर्तन (TIR) हुन्छ (उदाहरण: अप्टिकल फाइबर, हीरा टल्कनु, मरीचिका)।",
          "**लेन्स र क्षमता ($P$):** $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}$, आवर्धन $m = \\frac{v}{u}$, र लेन्स क्षमता $P = \\frac{1}{f\\text{ (m)}}$ डायोप्टर ($D$)।",
        ]),
        table(
          ["दृष्टि दोष", "कारण र प्रतिबिम्ब बन्ने स्थान", "सुधार (चस्मा)"],
          [
            ["अदुरदृष्टि (Myopia)", "आँखाको गोला लाम्चो हुनु / रेटिना अगाडि नै प्रतिबिम्ब बन्नु", "कन्केभ (अवतल) लेन्स"],
            ["दुरदृष्टि (Hypermetropia)", "आँखाको लेन्स पातलो हुनु / रेटिना पछाडि प्रतिबिम्ब बन्नु", "कन्भेक्स (उत्तल) लेन्स"],
          ],
          "आँखाका मुख्य दृष्टि दोष र उपचार",
        ),
      ],
      en: [
        list([
          "**Refraction & Total Internal Reflection (TIR):** When light travels from a denser to rarer medium at $i > c$, it reflects completely inside—used in optical fibres, endoscopes, and explaining diamond brilliance and mirages.",
          "**Lens Power:** $P = \\frac{1}{f\\text{ (in metres)}}$ Dioptres ($+D$ for convex/converging, $-D$ for concave/diverging).",
        ]),
        table(
          ["Eye Defect", "Cause & Image Position", "Correction"],
          [
            [
              "Myopia (Short-sightedness)",
              "Elongated eyeball / thick lens; image forms *in front of* retina",
              "Diverging (Concave) lens",
            ],
            [
              "Hypermetropia (Long-sightedness)",
              "Short eyeball / thin lens; image forms *behind* retina",
              "Converging (Convex) lens",
            ],
          ],
          "Common Human Eye Defects",
        ),
      ],
    },
  });

  mcq.push(
    await pub("sci-10-wave-light", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Sci 10 MCQ: Lens Correction for Myopia", marks: 1, difficulty: 1 },
      body: {
        ne: [p("टाढाको वस्तु स्पष्ट नदेख्ने तर नजिकको स्पष्ट देख्ने दृष्टि दोष (Myopia) सुधार गर्न कुन लेन्स प्रयोग गरिन्छ ?")],
        en: [p("Which lens corrects myopia (difficulty seeing distant objects clearly)?")],
        options: [
          opt("a", "कन्भेक्स (उत्तल) लेन्स", "Convex (converging) lens"),
          opt("b", "कन्केभ (अवतल) लेन्स", "Concave (diverging) lens"),
          opt("c", "समतल सिसा", "Plane glass"),
          opt("d", "प्रिज्म", "Triangular prism"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "उत्तल लेन्सले दुरदृष्टि (Hypermetropia) सुधार गर्छ।", en: "Convex lenses correct hypermetropia." },
          c: { ne: "समतल सिसाले किरण अपसारण गर्दैन।", en: "Plane glass does not diverge rays." },
          d: { ne: "प्रिज्मले प्रकाश विभाजन गर्छ।", en: "A prism disperses light." },
        }),
        explanation: {
          ne: [p("कन्केभ लेन्सले किरणलाई फिजारेर प्रतिबिम्ब ठीक रेटिनामा बनाउँछ।")],
          en: [
            p(
              "A diverging concave lens spreads incoming rays so the eye focuses distant objects onto the retina.",
            ),
          ],
        },
      },
    }),
  );

  // ── Unit 11: Current Electricity & Magnetism ───────────────────────────────
  await pub("sci-11-electricity-magnetism", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 11 Lesson: AC/DC, Electromagnetic Induction & Transformers" },
    body: {
      ne: [
        p(
          "चल्ने चुम्बकीय फ्लक्समा परिवर्तन हुँदा चालकमा विद्युत् वाहक बल (EMF) उत्पन्न हुनुलाई विद्युत्-चुम्बकीय उपपादन (Electromagnetic Induction) भनिन्छ (फ्याराडेको नियम)। यसै सिद्धान्तमा डाइनामो, जेनेरेटर र ट्रान्सफर्मर चल्छन्।",
        ),
        h("ट्रान्सफर्मर (Transformer Equation)"),
        m("\\frac{V_s}{V_p} = \\frac{N_s}{N_p}"),
        list([
          "**स्टेप-अप ट्रान्सफर्मर ($N_s > N_p$):** न्यून AC भोल्टेजलाई उच्च भोल्टेज बनाउँछ (विद्युत् प्रसारण लाइनमा प्रयोग)।",
          "**स्टेप-डाउन ट्रान्सफर्मर ($N_s < N_p$):** उच्च AC भोल्टेजलाई घरायसी प्रयोग (२२० V वा चार्जर) का लागि कम भोल्टेज बनाउँछ।",
          "**ल्यामिनेटेड फलामको कोर:** भँवर धारा (Eddy current) र ताप ऊर्जा क्षय घटाउन पातला पाता जोडी कोर बनाइन्छ।",
        ]),
      ],
      en: [
        p(
          "Changing magnetic flux across a conductor induces an electromotive force (Faraday's Law of Electromagnetic Induction), powering dynamos, AC generators, and transformers.",
        ),
        h("Transformer Turns Ratio"),
        m("\\frac{V_s}{V_p} = \\frac{N_s}{N_p}"),
        list([
          "**Step-up ($N_s > N_p$):** Raises voltage for efficient long-distance transmission.",
          "**Step-down ($N_s < N_p$):** Lowers high voltage for household appliances and phone chargers ($220\\text{ V} \\to 5\\text{–}12\\text{ V}$). Note: Transformers operate **only on AC**, never steady DC.",
          "**Soft iron laminated core:** Thin insulated iron sheets reduce eddy-current heat loss.",
        ]),
      ],
    },
  });

  await pub("sci-11-electricity-magnetism", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "SEE Sci 11 Numeric: Step-Down Transformer Voltage", marks: 2, difficulty: 2 },
    body: {
      ne: [
        p(
          "एउटा ट्रान्सफर्मरको प्राथमिक कुण्डलीमा ४४० फन्का र द्वितीयक कुण्डलीमा ११० फन्का छन्। प्राथमिकमा $220\\text{ V}$ AC दिँदा द्वितीयकबाट कति भोल्ट ($\\text{V}$) निस्कन्छ ?",
        ),
      ],
      en: [
        p(
          "A transformer has $440$ primary turns and $110$ secondary turns. If $220\\text{ V}$ AC is supplied to the primary coil, what is the secondary output voltage (in $\\text{V}$)?",
        ),
      ],
    },
    answer: {
      type: "numeric",
      value: 55,
      tolerance: 0.1,
      unit: "V",
      explanation: {
        ne: [p("$V_s = V_p \\times \\frac{N_s}{N_p} = 220 \\times \\frac{110}{440} = 55\\text{ V}$।")],
        en: [p("$V_s = 220 \\times \\frac{110}{440} = 55\\text{ V}$ (step-down transformer).")],
      },
    },
  });

  // ── Unit 12: The Universe ──────────────────────────────────────────────────
  await pub("sci-12-universe", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 12 Lesson: Big Bang, Hubble's Law & Fate of the Universe" },
    body: {
      ne: [
        list([
          "**बिग ब्याङ्ग सिद्धान्त:** करिब १३.८ अर्ब वर्षअघि अत्यन्त घन र तातो बिन्दुको महाविस्फोटबाट ब्रह्माण्ड सुरु भई निरन्तर फैलिँदै गएको छ।",
          "**हबलको नियम:** टाढाका तारापुञ्जहरू (Galaxies) पृथ्वीबाट जति टाढा छन्, त्यति नै उच्च वेगले टाढा गइरहेका छन्: $v = H_0 d$ (रेड-सिफ्टद्वारा प्रमाणित)।",
          "**गुरुत्वाकर्षण र भविष्य:** ब्रह्माण्डको औसत घनत्व क्रान्तिक घनत्वभन्दा कम भए सधैँ फैलिइरहन्छ (Open Universe), बराबर भए Flat र बढी भए पुनः खुम्चिएर Big Crunch हुन सक्छ।",
        ]),
      ],
      en: [
        list([
          "**Big Bang Theory:** The universe began ~13.8 billion years ago from an extraordinarily hot, dense state and has been expanding ever since (supported by Cosmic Microwave Background radiation).",
          "**Hubble's Law ($v = H_0 d$):** Redshift observations show distant galaxies recede faster proportionally to their distance $d$.",
          "**Gravity & Future:** Gravity pulls matter inward against expansion; whether expansion continues forever (Open), coasts (Flat), or collapses in a Big Crunch (Closed) depends on cosmic density and dark energy.",
        ]),
      ],
    },
  });

  mcq.push(
    await pub("sci-12-universe", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Sci 12 MCQ: Evidence of Expanding Universe", marks: 1, difficulty: 1 },
      body: {
        ne: [p("हबलको नियम ($v = H_0 d$) र ब्रह्माण्ड फैलिरहेको कुराको प्रमुख खगोलीय प्रमाण के हो ?")],
        en: [
          p("Which astronomical observation supports Hubble's law ($v = H_0 d$) and the expanding universe?"),
        ],
        options: [
          opt(
            "a",
            "टाढाका तारापुञ्जको प्रकाशमा देखिने रेड-सिफ्ट (Redshift)",
            "Redshift observed in light from distant galaxies",
          ),
          opt("b", "चन्द्रमाको ग्रहण", "Lunar eclipses"),
          opt("c", "पृथ्वीको दैनिक परिक्रमा", "Earth's daily rotation"),
          opt("d", "समुद्री ज्वारभाटा", "Ocean tides"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: { ne: "चन्द्र ग्रहण पृथ्वीको छायाका कारण हुन्छ।", en: "Lunar eclipses come from Earth's shadow." },
          c: { ne: "यो दिन-रातको कारण हो।", en: "Causes day and night." },
          d: { ne: "ज्वारभाटा चन्द्रमा र सूर्यको गुरुत्वले हुन्छ।", en: "Tides come from Moon/Sun gravity." },
        }),
        explanation: {
          ne: [p("तारापुञ्ज टाढिँदा तरङ्ग लम्बाइ बढेर रातो रङतिर सर्ने (Redshift) देखिन्छ।")],
          en: [
            p(
              "As galaxies move away, emitted wavelengths stretch towards the red end of the spectrum (cosmological redshift).",
            ),
          ],
        },
      },
    }),
  );

  return { mockItemIds: { mcq, saq, laq } };
}

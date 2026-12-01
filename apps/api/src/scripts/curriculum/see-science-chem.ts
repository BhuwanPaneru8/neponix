import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  h,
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
import type { MathsSeedOutput } from "./see-maths-part1.js";

export async function seedSeeScienceChem(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<MathsSeedOutput> {
  const n = (code: string) => {
    const id = nodes.get(code);
    if (!id) throw new Error(`Missing chemistry node: ${code}`);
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

  // ── Unit 14: Classification of Elements ────────────────────────────────────
  await pub("sci-14-elements", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 14 Lesson: Modern Periodic Table, Sub-Shells & Trends" },
    body: {
      ne: [
        p(
          "आधुनिक आवधिक नियम (Modern Periodic Law) अनुसार तत्वहरूको भौतिक र रासायनिक गुण पारमाणविक सङ्ख्या (Atomic Number) को आवधिक फलन हुन्छ। यसमा १८ समूह र ७ आवर्त (Periods) छन्।",
        ),
        table(
          ["प्रवृत्ति", "बायाँबाट दायाँ (आवर्तमा)", "माथिबाट तल (समूहमा)"],
          [
            ["पारमाणविक आकार", "घट्छ (बढ्दो न्युक्लियर चार्जका कारण)", "बढ्छ (नयाँ कक्ष थपिने हुनाले)"],
            ["धातु गुण र क्रियाशीलता", "धातु घट्छ, अधातु गुण बढ्छ", "धातु क्रियाशीलता बढ्छ ($Li < Na < K$)"],
            ["अधातु क्रियाशीलता", "ह्यालोजनतिर बढ्छ", "माथिबाट तल घट्छ ($F > Cl > Br > I$)"],
          ],
          "आधुनिक आवधिक तालिकाका प्रवृत्तिहरू",
        ),
        callout(
          "keyPoint",
          "$Z=20$ (क्याल्सियम) सम्म सब-शेल विन्यास क्रम: $1s^2\\;2s^2\\;2p^6\\;3s^2\\;3p^6\\;4s^2$ (जस्तै सोडियम $Z=11$: $1s^2\\,2s^2\\,2p^6\\,3s^1$, s-ब्लक)।",
        ),
      ],
      en: [
        p(
          "Moseley's Modern Periodic Law organizes elements by atomic number ($Z$) across 18 groups and 7 periods divided into $s, p, d, f$ blocks.",
        ),
        table(
          ["Property", "Across a Period (Left $\\to$ Right)", "Down a Group (Top $\\to$ Bottom)"],
          [
            ["Atomic radius", "Decreases (stronger nuclear pull)", "Increases (new shells added)"],
            ["Metallic reactivity", "Decreases; non-metallic character rises", "Increases ($Li < Na < K$)"],
            [
              "Non-metallic reactivity",
              "Increases towards Group 17",
              "Decreases ($F_2 > Cl_2 > Br_2 > I_2$)",
            ],
          ],
          "Periodic Trends Summary",
        ),
        callout(
          "keyPoint",
          "Sub-shell electronic configuration order up to $Z = 20$ (Calcium): $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,4s^2$. Metals sit on the left/centre, non-metals on the right, and metalloids along the staircase.",
        ),
      ],
    },
  });

  saq.push(
    await pub("sci-14-elements", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "SEE Sci 14 SAQ: Reactivity of Group 1 & Group 17", marks: 2, difficulty: 2 },
      body: {
        ne: [
          p(
            "समूह IA (क्षारीय धातु) मा पोटासियम ($K$) सोडियम ($Na$) भन्दा बढी क्रियाशील हुन्छ तर समूह VIIA (ह्यालोजन) मा फ्लोरिन ($F$) क्लोरिन ($Cl$) भन्दा बढी क्रियाशील हुन्छ, किन ?",
          ),
        ],
        en: [
          p(
            "Explain why potassium ($K$) is more reactive than sodium ($Na$) in Group 1, whereas fluorine ($F$) is more reactive than chlorine ($Cl$) in Group 17.",
          ),
        ],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "$K$ को आकार ठुलो हुँदा बाहिरी इलेक्ट्रोन गुमाउन सजिलो हुने भएकाले धातु क्रियाशीलता बढ्छ। तर सानो आकार र उच्च विद्युत्-ऋणात्मकताले $F$ ले इलेक्ट्रोन छिटो तान्ने हुँदा अधातु क्रियाशीलता माथिबाट तल घट्छ।",
            ),
          ],
          en: [
            p(
              "Larger atomic radius down Group 1 lets $K$ lose its outer valence electron more easily. Down Group 17, smaller size and stronger nuclear pull help $F$ gain an electron more readily than $Cl$.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "$K$ ले सजिलै इलेक्ट्रोन गुमाउने कारण",
            "Explain $K$ loses outer electron more easily (larger radius)",
          ),
          schemeStep(
            1,
            "$F$ ले छिटो इलेक्ट्रोन ग्रहण गर्ने कारण",
            "Explain $F$ gains electron more readily (smaller size / higher electronegativity)",
          ),
        ],
      },
    }),
  );

  // ── Unit 15: Chemical Reactions ────────────────────────────────────────────
  await pub("sci-15-chemical-reactions", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 15 Lesson: Reaction Types & Factors Affecting Rate" },
    body: {
      ne: [
        list([
          "**संयोजन (Combination):** $2\\text{Mg} + \\text{O}_2 \\to 2\\text{MgO}$",
          "**विच्छेदन (Decomposition):** $2\\text{KClO}_3 \\xrightarrow{\\Delta, \\text{MnO}_2} 2\\text{KCl} + 3\\text{O}_2\\uparrow$",
          "**विस्थापन (Displacement):** $\\text{Zn} + \\text{H}_2\\text{SO}_4 \\to \\text{ZnSO}_4 + \\text{H}_2\\uparrow$",
          "**उदासिनीकरण (Acid-Base):** $\\text{NaOH} + \\text{HCl} \\to \\text{NaCl} + \\text{H}_2\\text{O}$",
        ]),
        callout(
          "keyPoint",
          "रासायनिक प्रतिक्रियाको दर बढाउने कारकहरू: उच्च गाढापन (Concentration), उच्च तापक्रम, सानो कण (धुलो/बढी सतह क्षेत्रफल) र धनात्मक उत्प्रेरक (Positive Catalyst जस्तै $\\text{MnO}_2$)।",
        ),
      ],
      en: [
        list([
          "**Combination:** $2\\text{Mg} + \\text{O}_2 \\to 2\\text{MgO}$",
          "**Decomposition:** $2\\text{KClO}_3 \\xrightarrow{\\Delta, \\text{MnO}_2} 2\\text{KCl} + 3\\text{O}_2\\uparrow$",
          "**Single Displacement:** $\\text{Zn} + \\text{H}_2\\text{SO}_4 \\to \\text{ZnSO}_4 + \\text{H}_2\\uparrow$",
          "**Double Displacement / Neutralisation:** $\\text{NaOH} + \\text{HCl} \\to \\text{NaCl} + \\text{H}_2\\text{O}$",
        ]),
        callout(
          "keyPoint",
          "Rate of reaction increases with higher temperature, higher reactant concentration, greater surface area (powder vs lumps), and a positive catalyst (such as $\\text{MnO}_2$ speeding $\\text{H}_2\\text{O}_2$ decomposition).",
        ),
      ],
    },
  });

  mcq.push(
    await pub("sci-15-chemical-reactions", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Sci 15 MCQ: Role of MnO2 Catalyst", marks: 1, difficulty: 1 },
      body: {
        ne: [
          p(
            "हाइड्रोजन पेरोक्साइड ($\\text{H}_2\\text{O}_2$) को विच्छेदनमा म्याङ्गानिज डाइअक्साइड ($\\text{MnO}_2$) ले कस्तो भूमिका खेल्छ ?",
          ),
        ],
        en: [
          p(
            "What role does manganese dioxide ($\\text{MnO}_2$) play in the decomposition of hydrogen peroxide ($\\text{H}_2\\text{O}_2$)?",
          ),
        ],
        options: [
          opt("a", "धनात्मक उत्प्रेरक (प्रतिक्रियाको गति बढाउँछ)", "Positive catalyst (speeds up the reaction)"),
          opt("b", "ऋणात्मक उत्प्रेरक (गति घटाउँछ)", "Negative catalyst (slows the reaction)"),
          opt("c", "मुख्य अम्ल (Reactant)", "Primary acid reactant"),
          opt("d", "रासायनिक रूपमा खपत भएर ग्यास बन्छ", "Consumed completely to form hydrogen gas"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "ग्लिसरोलले $\\text{H}_2\\text{O}_2$ मा ऋणात्मक उत्प्रेरकको काम गर्छ, $\\text{MnO}_2$ ले गति बढाउँछ।",
            en: "Glycerol slows $\\text{H}_2\\text{O}_2$ decomposition; $\\text{MnO}_2$ accelerates it.",
          },
          c: {
            ne: "उत्प्रेरक रासायनिक प्रतिक्रियामा खपत हुँदैन।",
            en: "Catalysts remain chemically unchanged after the reaction.",
          },
          d: { ne: "उत्प्रेरकको पिण्ड र गुण यथावत् रहन्छ।", en: "Catalysts are regenerated unchanged." },
        }),
        explanation: {
          ne: [
            p(
              "$2\\text{H}_2\\text{O}_2 \\xrightarrow{\\text{MnO}_2} 2\\text{H}_2\\text{O} + \\text{O}_2\\uparrow$ मा $\\text{MnO}_2$ धनात्मक उत्प्रेरक हो।",
            ),
          ],
          en: [
            p("$\\text{MnO}_2$ lowers activation energy and speeds oxygen release as a positive catalyst."),
          ],
        },
      },
    }),
  );

  // ── Unit 16: Some Gases (4 Marks LAQ Unit) ─────────────────────────────────
  await pub("sci-16-gases", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 16 Lesson: CO2 & NH3 Laboratory Prep, Acid Rain & Greenhouse Effect" },
    body: {
      ne: [
        table(
          ["ग्यास", "प्रयोगशाला समीकरण", "सङ्कलन विधि र परीक्षण"],
          [
            [
              "कार्बन डाइअक्साइड ($\\text{CO}_2$)",
              "$\\text{CaCO}_3 + 2\\text{HCl} \\to \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2\\uparrow$",
              "हावाको माथिल्लो विस्थापन; चुनपानी ($\\text{Ca(OH)}_2$) दुधिलो बनाउँछ",
            ],
            [
              "एमोनिया ($\\text{NH}_3$)",
              "$2\\text{NH}_4\\text{Cl} + \\text{Ca(OH)}_2 \\xrightarrow{\\Delta} \\text{CaCl}_2 + 2\\text{H}_2\\text{O} + 2\\text{NH}_3\\uparrow$",
              "हावाको तल्लो विस्थापन (हल्का); रातो लिटमस निलो बनाउँछ (क्षारीय)",
            ],
          ],
          "प्रयोगशालामा $\\text{CO}_2$ र $\\text{NH}_3$ तयारी",
        ),
        callout(
          "commonMistake",
          "$\\text{CO}_2$ बनाउँदा $\\text{H}_2\\text{SO}_4$ प्रयोग गरिँदैन किनकि अघुलनशील $\\text{CaSO}_4$ को तह बसी प्रतिक्रिया रोकिन्छ। एमोनिया सुकाउन $\\text{CaO}$ (क्विकलाइम) प्रयोग गरिन्छ, अम्ल वा $\\text{CaCl}_2$ होइन।",
        ),
        h("अम्ल वर्षा र हरितगृह प्रभाव"),
        p(
          "$\\text{SO}_2$ र $\\text{NO}_2$ वर्षात्को पानीमा घुलेर अम्ल वर्षा ($\\text{pH} < 5.6$) बनाउँछन् जसले माटो, बाली र सङ्गमरमरका स्मारक नष्ट गर्छ। हरितगृह ग्यास ($\\text{CO}_2, \\text{CH}_4$) ले पृथ्वीको तापक्रम बढाउँछन्।",
        ),
      ],
      en: [
        table(
          ["Gas", "Balanced Lab Equation", "Collection & Identification"],
          [
            [
              "Carbon dioxide ($\\text{CO}_2$)",
              "$\\text{CaCO}_3 + 2\\text{HCl} \\to \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2\\uparrow$",
              "Upward displacement of air (heavier); turns lime water milky",
            ],
            [
              "Ammonia ($\\text{NH}_3$)",
              "$2\\text{NH}_4\\text{Cl} + \\text{Ca(OH)}_2 \\xrightarrow{\\Delta} \\text{CaCl}_2 + 2\\text{H}_2\\text{O} + 2\\text{NH}_3\\uparrow$",
              "Downward displacement of air (lighter); turns moist red litmus blue",
            ],
          ],
          "Laboratory Preparation of $\\text{CO}_2$ and $\\text{NH}_3$",
        ),
        callout(
          "commonMistake",
          "Never use dilute $\\text{H}_2\\text{SO}_4$ with marble chips for $\\text{CO}_2$ because insoluble $\\text{CaSO}_4$ coats the marble. Always dry $\\text{NH}_3$ with quicklime ($\\text{CaO}$)—never $\\text{H}_2\\text{SO}_4$ or fused $\\text{CaCl}_2$.",
        ),
        h("Acid Rain & Greenhouse Effect"),
        p(
          "$\\text{SO}_2$ and $\\text{NO}_x$ dissolve in rain to form $\\text{H}_2\\text{SO}_4$ and $\\text{HNO}_3$ (acid rain), corroding marble and acidifying lakes. Excess $\\text{CO}_2$ and $\\text{CH}_4$ trap infrared radiation, driving global warming.",
        ),
      ],
    },
  });

  laq.push(
    await pub("sci-16-gases", "practice", {
      kind: "question",
      questionType: "written_laq",
      meta: { title: "SEE Sci 16 LAQ: Lab Preparation & Precautions of Ammonia", marks: 4, difficulty: 2 },
      body: {
        ne: [
          p(
            "प्रयोगशालामा एमोनिया ग्यास कसरी तयार पारिन्छ ? (क) सन्तुलित रासायनिक समीकरण, (ख) ग्यास जम्मा गर्ने तरिका र सुकाउने पदार्थ, तथा (ग) दुई उपयोगिता लेख्नुहोस्।",
          ),
        ],
        en: [
          p(
            "Describe laboratory preparation of ammonia gas: (a) balanced chemical equation, (b) collection method and drying agent with reason, and (c) two industrial/daily uses.",
          ),
        ],
      },
      answer: {
        type: "written_laq",
        modelAnswer: {
          ne: [
            p(
              "$2\\text{NH}_4\\text{Cl} + \\text{Ca(OH)}_2 \\xrightarrow{\\Delta} \\text{CaCl}_2 + 2\\text{H}_2\\text{O} + 2\\text{NH}_3\\uparrow$। हावाभन्दा हल्का र पानीमा घुलनशील भएकाले हावाको तल्लो विस्थापनबाट जम्मा गरिन्छ र सुकाउन $\\text{CaO}$ को टावर प्रयोग हुन्छ। उपयोग: युरिया मल निर्माण, बरफ कारखाना (प्रशीतक)।",
            ),
          ],
          en: [
            p(
              "$2\\text{NH}_4\\text{Cl} + \\text{Ca(OH)}_2 \\xrightarrow{\\Delta} \\text{CaCl}_2 + 2\\text{H}_2\\text{O} + 2\\text{NH}_3\\uparrow$. Collected by downward displacement of air in an inverted gas jar (lighter than air, highly water-soluble) and dried over quicklime ($\\text{CaO}$). Uses: urea fertiliser manufacture and refrigeration.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "सन्तुलित समीकरण $2\\text{NH}_4\\text{Cl}+\\text{Ca(OH)}_2 \\to \\text{CaCl}_2+2\\text{H}_2\\text{O}+2\\text{NH}_3$",
            "Balanced lab equation with $\\text{NH}_4\\text{Cl}$ and $\\text{Ca(OH)}_2$",
          ),
          schemeStep(
            2,
            "उल्टो जारमा तल्लो विस्थापन र क्विकलाइम ($\\text{CaO}$) द्वारा सुकाउने कारण",
            "Downward displacement of air + drying with $\\text{CaO}$",
          ),
          schemeStep(
            1,
            "युरिया मल र प्रशीतक जस्ता दुई उपयोगिता",
            "Any two valid uses (fertilisers, coolant, nitric acid)",
          ),
        ],
      },
    }),
  );

  // ── Unit 17: Metals ────────────────────────────────────────────────────────
  await pub("sci-17-metals", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 17 Lesson: Minerals, Principal Ores & Metallurgy" },
    body: {
      ne: [
        p(
          "जमिनमुनि पाइने प्राकृतिक यौगिक **खनिज (Mineral)** हुन् भने आर्थिक रूपले नाफामूलक ढङ्गमा धातु निकाल्न सकिने खनिज **धाउ (Ore)** हुन्। सबै धाउ खनिज हुन् तर सबै खनिज धाउ होइनन्।",
        ),
        table(
          ["धातु", "प्रमुख धाउहरू", "रासायनिक सूत्र"],
          [
            [
              "फलाम (Iron)",
              "हेमाटाइट, म्याग्नेटाइट, पाइराइट",
              "$\\text{Fe}_2\\text{O}_3,\\; \\text{Fe}_3\\text{O}_4,\\; \\text{FeS}_2$",
            ],
            [
              "तामा (Copper)",
              "चाल्कोपाइराइट, चाल्कोसाइट, क्युप्राइट",
              "$\\text{CuFeS}_2,\\; \\text{Cu}_2\\text{S},\\; \\text{Cu}_2\\text{O}$",
            ],
            [
              "एल्युमिनियम (Al)",
              "बक्साइट, क्रायोलाइट",
              "$\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O},\\; \\text{Na}_3\\text{AlF}_6$",
            ],
            ["चाँदी (Silver)", "अर्जेन्टाइट, हर्न सिल्भर", "$\\text{Ag}_2\\text{S},\\; \\text{AgCl}$"],
          ],
          "नेपाल र विश्वका मुख्य धातु र तिनका धाउ",
        ),
        p(
          "धातु निष्कासन चरण: पिसाई $\\to$ गाढापन (Gravity separation / Froth flotation) $\\to$ रोस्टिङ (अक्सिजनको उपस्थितिमा सल्फाइड) वा क्याल्सिनेसन (अक्सिजन बिना कार्बोनेट) $\\to$ रिडक्सन / स्मेल्टिङ $\\to$ शुद्धीकरण (Electro-refining)।",
        ),
      ],
      en: [
        p(
          "Naturally occurring compounds in Earth's crust are **minerals**; minerals from which metals can be extracted profitably are **ores**. Every ore is a mineral, but not every mineral is an ore.",
        ),
        table(
          ["Metal", "Principal Ores", "Chemical Formula"],
          [
            [
              "Iron (Fe)",
              "Haematite, Magnetite, Siderite",
              "$\\text{Fe}_2\\text{O}_3,\\; \\text{Fe}_3\\text{O}_4,\\; \\text{FeCO}_3$",
            ],
            [
              "Copper (Cu)",
              "Chalcopyrite, Chalcocite, Cuprite",
              "$\\text{CuFeS}_2,\\; \\text{Cu}_2\\text{S},\\; \\text{Cu}_2\\text{O}$",
            ],
            [
              "Aluminium (Al)",
              "Bauxite, Cryolite",
              "$\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O},\\; \\text{Na}_3\\text{AlF}_6$",
            ],
            ["Silver (Ag)", "Argentite, Horn silver", "$\\text{Ag}_2\\text{S},\\; \\text{AgCl}$"],
          ],
          "Important Ores of SEE Exam Metals",
        ),
        p(
          "Metallurgy pipeline: Crushing $\\to$ Concentration (gravity separation / froth flotation) $\\to$ Oxidation (**Roasting** in excess air vs **Calcination** in limited air) $\\to$ Reduction (Smelting) $\\to$ Refining.",
        ),
      ],
    },
  });

  mcq.push(
    await pub("sci-17-metals", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Sci 17 MCQ: Principal Ore of Aluminium", marks: 1, difficulty: 1 },
      body: {
        ne: [p("एल्युमिनियम धातुको मुख्य धाउ (Ore) कुन हो ?")],
        en: [p("Which of the following is the principal ore of aluminium?")],
        options: [
          opt("a", "हेमाटाइट", "Haematite"),
          opt("b", "चाल्कोपाइराइट", "Chalcopyrite"),
          opt("c", "बक्साइट", "Bauxite"),
          opt("d", "अर्जेन्टाइट", "Argentite"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "हेमाटाइट फलामको धाउ हो।", en: "Haematite is an iron ore." },
          b: { ne: "चाल्कोपाइराइट तामाको धाउ हो।", en: "Chalcopyrite is a copper ore." },
          d: { ne: "अर्जेन्टाइट चाँदीको धाउ हो।", en: "Argentite is a silver ore." },
        }),
        explanation: {
          ne: [p("बक्साइट ($\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O}$) एल्युमिनियमको प्रमुख धाउ हो।")],
          en: [
            p(
              "Bauxite ($\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O}$) is the main commercial ore of aluminium.",
            ),
          ],
        },
      },
    }),
  );

  // ── Unit 18: Hydrocarbons & Its Compounds ──────────────────────────────────
  await pub("sci-18-hydrocarbons", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 18 Lesson: Alkanes, Alkenes, Alkynes & Alcohols" },
    body: {
      ne: [
        table(
          ["समूह र सामान्य सूत्र", "बन्धन (Bond)", "३ कार्बनसम्मका सदस्य र उपयोग"],
          [
            [
              "अल्केन ($\\text{C}_n\\text{H}_{2n+2}$, संतृप्त)",
              "एकल ($-\\text{C}-\\text{C}-$)",
              "मिथेन ($\\text{CH}_4$), इथेन ($\\text{C}_2\\text{H}_6$), प्रोपेन ($\\text{C}_3\\text{H}_8$)",
            ],
            [
              "अल्किन ($\\text{C}_n\\text{H}_{2n}$, असंतृप्त)",
              "दोहोरो ($=\\text{C}=\\text{C}=$)",
              "इथिन ($\\text{C}_2\\text{H}_4$, फल पकाउन), प्रोपिन ($\\text{C}_3\\text{H}_6$)",
            ],
            [
              "अल्काइन ($\\text{C}_n\\text{H}_{2n-2}$, असंतृप्त)",
              "तेहोरो ($-\\text{C}\\equiv\\text{C}-$)",
              "इथाइन ($\\text{C}_2\\text{H}_2$, वेल्डिङ), प्रोपाइन ($\\text{C}_3\\text{H}_4$)",
            ],
          ],
          "हाइड्रोकार्बन वर्गीकरण",
        ),
        list([
          "**मोनोहाइड्रिक अल्कोहल:** मिथानोल ($\\text{CH}_3\\text{OH}$, विषाक्त औद्योगिक घोलक) र इथानोल ($\\text{C}_2\\text{H}_5\\text{OH}$, स्यानिटाइजर र इन्धन)।",
          "**ट्राइहाइड्रिक अल्कोहल:** ग्लिसेरोल ($\\text{C}_3\\text{H}_5(\\text{OH})_3$, छाला नरम पार्ने कस्मेटिक र औषधिमा)।",
        ]),
      ],
      en: [
        table(
          ["Homologous Series", "Carbon Bond", "Members up to C3 & Uses"],
          [
            [
              "Alkanes ($\\text{C}_n\\text{H}_{2n+2}$, saturated)",
              "Single ($-\\text{C}-\\text{C}-$)",
              "Methane ($\\text{CH}_4$, biogas), Ethane ($\\text{C}_2\\text{H}_6$), Propane ($\\text{C}_3\\text{H}_8$, LPG)",
            ],
            [
              "Alkenes ($\\text{C}_n\\text{H}_{2n}$, unsaturated)",
              "Double ($\\text{C}=\\text{C}$)",
              "Ethene ($\\text{C}_2\\text{H}_4$, plastic/fruit ripening), Propene ($\\text{C}_3\\text{H}_6$)",
            ],
            [
              "Alkynes ($\\text{C}_n\\text{H}_{2n-2}$, unsaturated)",
              "Triple ($\\text{C}\\equiv\\text{C}$)",
              "Ethyne ($\\text{C}_2\\text{H}_2$, oxy-acetylene welding), Propyne ($\\text{C}_3\\text{H}_4$)",
            ],
          ],
          "Hydrocarbons Summary",
        ),
        list([
          "**Monohydric Alcohols ($1\\;-\\text{OH}$):** Methanol ($\\text{CH}_3\\text{OH}$, industrial solvent) and Ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$, spirit lamps, sanitiser, beverages).",
          "**Trihydric Alcohol ($3\\;-\\text{OH}$):** Glycerol ($\\text{C}_3\\text{H}_5(\\text{OH})_3$ or propane-1,2,3-triol, humectant in skin creams and soaps).",
        ]),
      ],
    },
  });

  mcq.push(
    await pub("sci-18-hydrocarbons", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Sci 18 MCQ: Structural Recognition of Glycerol", marks: 1, difficulty: 2 },
      body: {
        ne: [p("तीनवटा हाइड्रोक्सिल समूह ($-\\text{OH}$) भएको ट्राइहाइड्रिक अल्कोहल कुन हो ?")],
        en: [p("Which compound is a trihydric alcohol containing three $-\\text{OH}$ groups?")],
        options: [
          opt("a", "मिथानोल ($\\text{CH}_3\\text{OH}$)", "Methanol ($\\text{CH}_3\\text{OH}$)"),
          opt(
            "b",
            "इथानोल ($\\text{C}_2\\text{H}_5\\text{OH}$)",
            "Ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$)",
          ),
          opt(
            "c",
            "ग्लिसेरोल ($\\text{C}_3\\text{H}_5(\\text{OH})_3$)",
            "Glycerol ($\\text{C}_3\\text{H}_5(\\text{OH})_3$)",
          ),
          opt("d", "प्रोपेन ($\\text{C}_3\\text{H}_8$)", "Propane ($\\text{C}_3\\text{H}_8$)"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "मिथानोलमा १ मात्र $-\\text{OH}$ समूह हुन्छ (मोनोहाइड्रिक)।",
            en: "Methanol has 1 hydroxyl group.",
          },
          b: { ne: "इथानोलमा पनि १ मात्र $-\\text{OH}$ समूह हुन्छ।", en: "Ethanol is monohydric." },
          d: { ne: "प्रोपेन संतृप्त हाइड्रोकार्बन हो, अल्कोहल होइन।", en: "Propane is an alkane, not an alcohol." },
        }),
        explanation: {
          ne: [p("ग्लिसेरोल (Propane-1,2,3-triol) तीनवटा $-\\text{OH}$ समूहयुक्त ट्राइहाइड्रिक अल्कोहल हो।")],
          en: [p("Glycerol has three hydroxyl ($-\\text{OH}$) groups attached to a 3-carbon chain.")],
        },
      },
    }),
  );

  // ── Unit 19: Chemicals Used in Daily Life ──────────────────────────────────
  await pub("sci-19-daily-chemicals", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 19 Lesson: Food Preservatives, Soap vs Detergent & Chemical Pollution" },
    body: {
      ne: [
        table(
          ["तुलना आधार", "साबुन (Soap)", "डिटरजेन्ट (Detergent)"],
          [
            [
              "रासायनिक प्रकृति",
              "उच्च फ्याटी एसिडका सोडियम वा पोटासियम लवण",
              "पेट्रोलियम सल्फोनेट लवण (Soapless soap)",
            ],
            [
              "कठोर पानी (Hard water)",
              "कठोर पानीमा कम फिज आउँछ (Scum बन्छ)",
              "कठोर पानीमा पनि राम्रो फिज र सफाइ दिन्छ",
            ],
            [
              "वातावरणीय असर",
              "पूर्ण जैविक-विघटनशील (Biodegradable)",
              "केही प्रकार जैविक-विघटन नहुने हुँदा जल प्रदूषण गर्छन्",
            ],
          ],
          "साबुन र डिटरजेन्टबिच भिन्नता",
        ),
        list([
          "**खाद्य परिरक्षक (Preservatives):** नुन, चिनी, भिनेगर, तेल (घरेलु) र सोडियम बेन्जोएट/सल्फर डाइअक्साइड (रासायनिक)।",
          "**प्राकृतिक सफाइ:** रीठा (सपोनिन), कागती (साइट्रिक अम्ल), खरानी (क्षारीय पोटास)।",
          "**कीटनाशक सावधानी र रासायनिक प्रदूषण:** DDT जस्ता अ-विघटनशील विषादीको सट्टा जैविक विधि र उचित मात्रा प्रयोग गरी प्लास्टिक जलाउने कार्य रोक्नुपर्छ।",
        ]),
      ],
      en: [
        table(
          ["Feature", "Soap", "Detergent"],
          [
            [
              "Chemical nature",
              "Sodium/potassium salts of long-chain fatty acids",
              "Petrochemical alkylbenzene sulphonate salts",
            ],
            [
              "In hard water",
              "Forms insoluble scum with $\\text{Ca}^{2+}/\\text{Mg}^{2+}$",
              "Produces lather freely even in hard water",
            ],
            [
              "Biodegradability",
              "100% biodegradable, eco-friendly",
              "Some synthetic branched types resist breakdown and pollute water",
            ],
          ],
          "Soap vs Synthetic Detergent",
        ),
        list([
          "**Food Preservation:** First-line methods include drying, refrigeration, salt/sugar curing, oil, vinegar, and controlled chemical preservatives like sodium benzoate.",
          "**Traditional Cleansers:** *Reetha* (natural saponin surfactant), lemon (citric acid), and wood ash (alkaline potassium carbonate).",
          "**Pesticide Safety & Chemical Pollution:** Avoid persistent organochlorines (DDT), observe waiting periods before harvest, wear protective gear when spraying, and replace single-use plastics.",
        ]),
      ],
    },
  });

  saq.push(
    await pub("sci-19-daily-chemicals", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "SEE Sci 19 SAQ: Why Detergents Clean Better in Hard Water", marks: 2, difficulty: 2 },
      body: {
        ne: [
          p(
            "कठोर पानीमा लुगा धुँदा साबुनभन्दा डिटरजेन्ट किन बढी प्रभावकारी हुन्छ ? रासायनिक कारण सहित दुई बुँदामा लेख्नुहोस्।",
          ),
        ],
        en: [
          p(
            "Why are detergents more effective than soaps for washing clothes in hard water? Give two reasons.",
          ),
        ],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "१. कठोर पानीका $\\text{Ca}^{2+}$ र $\\text{Mg}^{2+}$ आयनसँग साबुनले अघुलनशील लेउ (Scum) बनाउँछ तर डिटरजेन्टले बनाउँदैन। २. डिटरजेन्टको सफा गर्ने क्षमता र घुलनशीलता कठोर पानीमा पनि उच्च रहन्छ।",
            ),
          ],
          en: [
            p(
              "1. Hard water contains $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$ ions that precipitate soap as insoluble scum, whereas detergent salts remain soluble. 2. Detergents produce lather and remove grease readily without wasting surfactant.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "$\\text{Ca}^{2+}/\\text{Mg}^{2+}$ सँग साबुनले लेउ (Scum) बनाउने उल्लेख",
            "Explain soap forms insoluble scum with $\\text{Ca}^{2+}/\\text{Mg}^{2+}$ ions",
          ),
          schemeStep(
            1,
            "डिटरजेन्ट घुलनशील रही फिज दिने उल्लेख",
            "Explain detergents stay soluble and lather in hard water",
          ),
        ],
      },
    }),
  );

  return { mockItemIds: { mcq, saq, laq } };
}

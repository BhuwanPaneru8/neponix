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

export async function seedSeeScienceBio(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<MathsSeedOutput> {
  const n = (code: string) => {
    const id = nodes.get(code);
    if (!id) throw new Error(`Missing science node: ${code}`);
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

  // ── Unit 1: Scientific Learning ────────────────────────────────────────────
  await pub("sci-01-scientific-learning", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 01 Lesson: Variables, Units & Equation Validity" },
    body: {
      ne: [
        p(
          "वैज्ञानिक प्रयोग निष्पक्ष बनाउन चरहरू (Variables) छुट्याउनुपर्छ: स्वतन्त्र चर (अध्ययनकर्ताले बदल्ने), आश्रित चर (मापन गरिने परिणाम) र नियन्त्रित चर (स्थिर राखिने अवस्था)।",
        ),
        table(
          ["आधारभूत राशि (Fundamental)", "SI एकाइ", "सङ्केत", "व्युत्पन्न उदाहरण"],
          [
            [
              "लम्बाइ, पिण्ड, समय",
              "मिटर, किलोग्राम, सेकेन्ड",
              "$\\text{m}, \\text{kg}, \\text{s}$",
              "गति $\\text{m/s}$, त्वरण $\\text{m/s}^2$",
            ],
            [
              "तापक्रम, विद्युत् धारा",
              "केल्भिन, एम्पियर",
              "$\\text{K}, \\text{A}$",
              "बल $1\\text{ N} = 1\\text{ kg}\\cdot\\text{m/s}^2$",
            ],
            [
              "पदार्थ मात्रा, ज्योति तीव्रता",
              "मोल, क्यान्डेला",
              "$\\text{mol}, \\text{cd}$",
              "चाप $1\\text{ Pa} = 1\\text{ kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$",
            ],
          ],
          "SI आधारभूत र व्युत्पन्न एकाइहरू",
        ),
        callout(
          "keyPoint",
          "कुनै समीकरण वैध (Unit-wise homogeneous) हुन दायाँ र बायाँ दुवै पक्षका आधारभूत एकाइहरूको घात बराबर हुनुपर्छ। जस्तै $s = ut + \\frac{1}{2}at^2$ मा प्रत्येक पदको एकाइ $\\text{m}$ हुन्छ।",
        ),
      ],
      en: [
        p(
          "Fair scientific experiments separate three variables: the independent variable (deliberately changed), the dependent variable (measured effect), and controlled variables (kept constant so results remain valid).",
        ),
        table(
          ["Fundamental Quantity", "SI Base Unit", "Symbol", "Derived Unit Breakdown"],
          [
            [
              "Length, Mass, Time",
              "metre, kilogram, second",
              "$\\text{m}, \\text{kg}, \\text{s}$",
              "Force $1\\text{ N} = 1\\text{ kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$",
            ],
            [
              "Temp, Electric current",
              "kelvin, ampere",
              "$\\text{K}, \\text{A}$",
              "Work $1\\text{ J} = 1\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$",
            ],
            [
              "Amount, Luminous intensity",
              "mole, candela",
              "$\\text{mol}, \\text{cd}$",
              "Pressure $1\\text{ Pa} = 1\\text{ kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$",
            ],
          ],
          "7 SI Base Units vs Derived Units",
        ),
        callout(
          "keyPoint",
          "Dimensional / unit analysis checks whether every additive term in an equation has identical fundamental units (e.g., in $v^2 = u^2 + 2as$, every term is $\\text{m}^2\\cdot\\text{s}^{-2}$).",
        ),
      ],
    },
  });

  mcq.push(
    await pub("sci-01-scientific-learning", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Sci 01 MCQ: Fundamental Units in Newton", marks: 1, difficulty: 1 },
      body: {
        ne: [p("बलको SI एकाइ न्युटन ($\\text{N}$) मा कुन-कुन आधारभूत एकाइहरू संलग्न हुन्छन् ?")],
        en: [p("Which combination of fundamental SI units forms 1 Newton ($\\text{N}$)?")],
        options: [
          opt(
            "a",
            "$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-1}$",
            "$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-1}$",
          ),
          opt(
            "b",
            "$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$",
            "$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$",
          ),
          opt(
            "c",
            "$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$",
            "$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$",
          ),
          opt(
            "d",
            "$\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$",
            "$\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$",
          ),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "यो संवेग ($p = mv$) को एकाइ हो।", en: "That is the unit of momentum ($mv$)." },
          c: { ne: "यो कार्य वा ऊर्जा (जुल) को एकाइ हो।", en: "That is the unit of work/energy (Joule)." },
          d: { ne: "यो चाप (पास्कल) को एकाइ हो।", en: "That is the unit of pressure (Pascal)." },
        }),
        explanation: {
          ne: [
            p(
              "$F = ma$ बाट $1\\text{ N} = 1\\text{ kg} \\times 1\\text{ m/s}^2 = \\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$।",
            ),
          ],
          en: [
            p(
              "From $F = ma$: $1\\text{ N} = 1\\text{ kg} \\times 1\\text{ m/s}^2 = \\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$.",
            ),
          ],
        },
      },
    }),
  );

  // ── Unit 2: Classification of Living Beings ────────────────────────────────
  await pub("sci-02-classification", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 02 Lesson: Five Kingdoms, Angiosperms & Vertebrates" },
    body: {
      ne: [
        p(
          "आर.एच. ह्विटेकर (R.H. Whittaker) को पाँच-जगत प्रणालीअनुसार सजीवहरूलाई मोनेरा, प्रोटिस्टा, फन्जाइ, प्लान्टी र एनिमेलियामा बाँडिन्छ। सरलबाट जटिल सजीवको क्रमिक विकास (उद्विकास) सँग वर्गीकरण सिधै जोडिएको छ।",
        ),
        table(
          ["उप-विभाग / वर्ग", "प्रमुख विशेषता", "उदाहरण"],
          [
            ["अल्गी (Thallophyta)", "जरा, काण्ड, पात नछुट्टिएको, हरितकणयुक्त", "स्पाइरोगाइरा, युलोथ्रिक्स"],
            ["ब्रायोफाइटा", "नमीमा हुने उभयचर बिरुवा, संवाहक नली नभएको", "मर्स्यान्टिया, मस (Funaria)"],
            ["टेरिडोफाइटा", "संवाहक तन्तु भएको तर बिउ नलाग्ने", "उन्यु (Fern), लाइकोपोडियम"],
            ["जिम्नोस्पर्म", "खुला बिउ, फल नलाग्ने, शङ्कु आकार", "सल्ला (Pine), साइकस (Cycas)"],
            [
              "एन्जियोस्पर्म",
              "फूल र फलभित्र ढाकिएको बिउ (एकदलीय र द्विदलीय)",
              "धान, मकै (एकदलीय); केराउ, आँप (द्विदलीय)",
            ],
          ],
          "वनस्पति जगत (Plantae) को वर्गीकरण",
        ),
        callout(
          "tip",
          "साइकस (Cycas) मा जरा, काण्ड र पात स्पष्ट भए तापनि यथार्थ फूल र फल नबन्ने तथा बिउ खुला रहने हुनाले जिम्नोस्पर्ममा राखिन्छ।",
        ),
      ],
      en: [
        p(
          "Whittaker's Five-Kingdom System (Monera, Protista, Fungi, Plantae, Animalia) reflects organic evolution—from prokaryotic unicellular microbes to complex multicellular plants and vertebrates.",
        ),
        table(
          ["Division", "Distinguishing Features", "Examples"],
          [
            [
              "Algae (Thallophyta)",
              "Undifferentiated thallus, autotrophic, aquatic",
              "Spirogyra, Chlamydomonas",
            ],
            ["Bryophyta", "Amphibian plants; no vascular tissues", "Riccia, Marchantia, Moss"],
            [
              "Pteridophyta",
              "True roots/stems/leaves + vascular tissue; no seeds",
              "Dryopteris (Fern), Lycopodium",
            ],
            ["Gymnosperms", "Cones present, naked seeds (no fruit/ovary)", "Pinus (Pine), Cycas"],
            [
              "Angiosperms",
              "True flowers & enclosed seeds (Monocot vs Dicot)",
              "Rice, Maize (Monocot); Pea, Mango (Dicot)",
            ],
          ],
          "Classification of Kingdom Plantae",
        ),
        callout(
          "tip",
          "Why is Cycas placed in Gymnosperms? Because it bears naked ovules/seeds on megasporophylls without an enclosing ovary or true fruit.",
        ),
      ],
    },
  });

  saq.push(
    await pub("sci-02-classification", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "SEE Sci 02 SAQ: Monocot vs Dicot & Pteridophyta", marks: 2, difficulty: 2 },
      body: {
        ne: [p("साइकस (Cycas) लाई जिम्नोस्पर्ममा राख्नुका कुनै दुई वैज्ञानिक कारण लेख्नुहोस्।")],
        en: [
          p(
            "State any two scientific reasons for classifying *Cycas* under Gymnosperms rather than Angiosperms.",
          ),
        ],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [p("१. साइकसमा वास्तविक फूल र फल नबन्ने भई अण्डाशय हुँदैन। २. यसको बिउ फलभित्र नढाकिई खुला रहन्छ।")],
          en: [
            p(
              "1. *Cycas* produces naked seeds without a fruit wall/ovary. 2. It bears reproductive cones rather than true flowers.",
            ),
          ],
        },
        scheme: [
          schemeStep(1, "खुला बिउ / अण्डाशय नहुनु उल्लेख", "Mention naked seeds / absence of ovary or fruit"),
          schemeStep(1, "वास्तविक फूल नफुली शङ्कु बन्नु उल्लेख", "Mention absence of true flowers (bears cones)"),
        ],
      },
    }),
  );

  // ── Unit 3: Life Cycle of Honey Bee ────────────────────────────────────────
  await pub("sci-03-honey-bee", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 03 Lesson: Castes & Complete Metamorphosis of Honey Bee" },
    body: {
      ne: [
        p(
          "मौरी एक सामाजिक कीरा हो जसले अण्डा $\\to$ लार्भा $\\to$ प्युपा $\\to$ वयस्क गरी पूर्ण कायान्तरण (Complete Metamorphosis) पूरा गर्छ।",
        ),
        table(
          ["जात (Caste)", "लिङ्ग र गुणसूत्र", "आहार र कार्य"],
          [
            ["रानी (Queen)", "प्रजननशील पोथी ($2n=32$)", "जीवनभर रोयल जेली खान्छिन्; अण्डा पार्छिन्"],
            ["भाले (Drone)", "प्रजननशील भाले ($n=16$, अनिषेकजनन)", "रानीसँग समागम (Mating) गरी वंश निरन्तरता दिन्छ"],
            ["कर्मेरी (Worker)", "बाँझो पोथी ($2n=32$)", "फूलको रस, पराग सङ्कलन, घार निर्माण र सुरक्षा"],
          ],
        ),
        callout(
          "keyPoint",
          "पहिलो ३ दिनसम्म सबै लार्भालाई रोयल जेली खुवाइन्छ; त्यसपछि रानी बन्ने लार्भालाई मात्र जीवनभर रोयल जेली र कर्मेरी/भालेलाई मह-पराग (Bee bread) खुवाइन्छ।",
        ),
      ],
      en: [
        p(
          "Honey bees live in organised colonies and undergo complete metamorphosis: Egg (3 days) $\\to$ Larva $\\to$ Pupa $\\to$ Adult.",
        ),
        table(
          ["Caste", "Sex & Chromosome Set", "Nutrition & Role"],
          [
            ["Queen", "Fertile female ($2n = 32$)", "Fed royal jelly throughout life; lays ~1500 eggs/day"],
            [
              "Drone",
              "Fertile male ($n = 16$, parthenogenesis)",
              "Develops from unfertilised eggs; mates with virgin queen",
            ],
            [
              "Worker",
              "Sterile female ($2n = 32$)",
              "Smallest but most numerous; foraging, nursing, hive cleaning & defence",
            ],
          ],
        ),
        callout(
          "keyPoint",
          "All larvae receive royal jelly for the first 3 days; continuing royal jelly produces a Queen, whereas switching to bee bread (nectar + pollen) produces Workers.",
        ),
      ],
    },
  });

  mcq.push(
    await pub("sci-03-honey-bee", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Sci 03 MCQ: Haploid Drone Origin", marks: 1, difficulty: 2 },
      body: {
        ne: [p("माहुरीको भाले (Drone) कसरी विकसित हुन्छ र यसको कोषमा कति गुणसूत्र हुन्छन् ?")],
        en: [p("How does a honey bee drone develop and how many chromosomes does it carry?")],
        options: [
          opt("a", "निषेचित अण्डाबाट, $32$ गुणसूत्र", "From a fertilised egg, 32 chromosomes"),
          opt(
            "b",
            "अनिषेचित अण्डाबाट (Parthenogenesis), $16$ गुणसूत्र",
            "From an unfertilised egg (parthenogenesis), 16 chromosomes",
          ),
          opt("c", "रोयल जेली खाएर, $32$ गुणसूत्र", "By eating royal jelly throughout life, 32 chromosomes"),
          opt("d", "प्युपा अवस्थाबाट, $64$ गुणसूत्र", "From a diploid pupa, 64 chromosomes"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "निषेचित अण्डाबाट रानी वा कर्मेरी पोथी बन्छन्।",
            en: "Fertilised eggs develop into females (Queen or Worker).",
          },
          c: { ne: "रोयल जेली खाँदा रानी बन्छिन्।", en: "Exclusive royal jelly creates a Queen." },
          d: { ne: "भाले ह्यप्लोइड ($n=16$) हुन्छ।", en: "Drones are haploid ($n=16$)." },
        }),
        explanation: {
          ne: [p("माहुरीमा अनिषेचित अण्डाबाट अनिषेकजनन (Parthenogenesis) द्वारा $n=16$ गुणसूत्र भएको भाले जन्मिन्छ।")],
          en: [
            p("By arrhenotokous parthenogenesis, unfertilised eggs develop into haploid drones ($n=16$)."),
          ],
        },
      },
    }),
  );

  // ── Unit 4: Heredity (Highest Weightage: 7 Marks) ──────────────────────────
  await pub("sci-04-heredity", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 04 Lesson: DNA vs RNA, Cell Division & Mendel's Laws" },
    body: {
      ne: [
        p(
          "एसईई विज्ञानमा वंशाणुगत (Heredity) एकाइले सर्वाधिक ७ अङ्क ओगट्छ। कोष विभाजन, क्रोमोजोम, डीएनए र मेन्डलका एक-सङ्कर प्रजनन नियम यसका मुख्य स्तम्भ हुन्।",
        ),
        table(
          ["आधार", "DNA (Deoxyribonucleic Acid)", "RNA (Ribonucleic Acid)"],
          [
            ["शृङ्खला (Strand)", "दोहोरो घुमाउरो (Double-stranded helix)", "एकल शृङ्खला (Single-stranded)"],
            ["चिनी (Sugar)", "डिअक्सिराइबोज (Deoxyribose)", "राइबोज (Ribose)"],
            ["नाइट्रोजिनस बेस", "$A, T, G, C$ (थाइमिन हुन्छ)", "$A, U, G, C$ (युरासिल हुन्छ)"],
            ["मुख्य कार्य", "वंशाणुगत गुण सार्नु", "प्रोटिन संश्लेषण गर्नु"],
          ],
          "DNA र RNA बिचका मुख्य भिन्नताहरू",
        ),
        h("मेन्डलको एक-सङ्कर प्रजनन (Monohybrid Cross)"),
        p(
          "शुद्ध अग्लो केराउ ($TT$) र शुद्ध होचो केराउ ($tt$) बिच प्रजनन गराउँदा $F_1$ पुस्तामा सबै वर्णसङ्कर अग्लो ($Tt$) बन्छन् (प्रबलताको नियम)। $F_2$ पुस्तामा स्व-परागसेचन गराउँदा फेनोटाइपिक अनुपात **$3:1$** र जेनोटाइपिक अनुपात **$1:2:1$** ($TT : Tt : tt$) प्राप्त हुन्छ।",
        ),
        callout(
          "tip",
          "मेन्डलले केराउ (*Pisum sativum*) छान्नुको कारण: छोटो जीवनचक्र, स्पष्ट विपरीत जोडा गुणहरू, र स्व- तथा पर-परागसेचन दुवै सम्भव हुनु।",
        ),
      ],
      en: [
        p(
          "Heredity carries the highest weight in SEE Science (7 marks). Focus cleanly on Mitosis vs Meiosis, DNA vs RNA, sex determination ($XX/XY$), and Mendel's Monohybrid Cross.",
        ),
        table(
          ["Feature", "DNA", "RNA"],
          [
            ["Structure", "Double-stranded helix", "Single-stranded"],
            ["Pentose sugar", "Deoxyribose", "Ribose"],
            [
              "Nitrogen bases",
              "Adenine, **Thymine**, Guanine, Cytosine",
              "Adenine, **Uracil**, Guanine, Cytosine",
            ],
            ["Primary role", "Stores & transmits hereditary traits", "Protein synthesis"],
          ],
          "DNA vs RNA Comparison",
        ),
        h("Mendel's Monohybrid Cross ($TT \\times tt$)"),
        p(
          "Crossing pure tall ($TT$) and pure dwarf ($tt$) pea plants gives all hybrid tall ($Tt$) plants in $F_1$ (Law of Dominance). Selfing $F_1$ ($Tt \\times Tt$) gives $F_2$ progeny $TT, Tt, Tt, tt$: **Phenotypic ratio $3:1$** and **Genotypic ratio $1:2:1$** (Law of Segregation).",
        ),
        callout(
          "tip",
          "In humans, females are homogametic ($44 + XX$) while males are heterogametic ($44 + XY$); thus sperm chromosomes ($X$ vs $Y$) determine the child's sex.",
        ),
      ],
    },
  });

  laq.push(
    await pub("sci-04-heredity", "practice", {
      kind: "question",
      questionType: "written_laq",
      meta: { title: "SEE Sci 04 LAQ: Monohybrid Cross & Sex Determination", marks: 4, difficulty: 2 },
      body: {
        ne: [
          p(
            "शुद्ध कालो ($BB$) र शुद्ध सेतो ($bb$) रौँ भएको मुसाबिच प्रजनन गराई चार्टद्वारा $F_1$ र $F_2$ पुस्ताको नतिजा देखाउनुहोस्, तथा दुवै पुस्ताको फेनोटाइपिक र जेनोटाइपिक अनुपात लेख्नुहोस्।",
          ),
        ],
        en: [
          p(
            "Draw a genetic cross chart between a pure black coat mouse ($BB$) and a pure white coat mouse ($bb$) up to the $F_2$ generation, and state both phenotypic and genotypic ratios.",
          ),
        ],
      },
      answer: {
        type: "written_laq",
        modelAnswer: {
          ne: [
            p(
              "$F_1$: सबै $Bb$ (कालो)। $F_2$: $BB, Bb, Bb, bb$। फेनोटाइपिक अनुपात $= 3:1$ (३ कालो : १ सेतो), जेनोटाइपिक अनुपात $= 1:2:1$ ($1\\,BB : 2\\,Bb : 1\\,bb$)।",
            ),
          ],
          en: [
            p(
              "$F_1$: all hybrid black ($Bb$). $F_2$ ($Bb \\times Bb$): $BB, Bb, Bb, bb$. Phenotypic ratio $= 3:1$ (black:white); Genotypic ratio $= 1:2:1$.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "$F_1$ पुस्ताका युग्मक र सन्तति $Bb$ सही चार्ट",
            "Correct $P_1 \\to F_1$ cross producing $100\\%\\;Bb$",
          ),
          schemeStep(
            2,
            "$F_2$ पनेट स्क्वायर / चार्ट ($BB, Bb, Bb, bb$)",
            "Accurate $F_2$ Punnett square showing $BB, Bb, Bb, bb$",
          ),
          schemeStep(
            1,
            "फेनोटाइपिक अनुपात $3:1$ र जेनोटाइपिक $1:2:1$",
            "State phenotypic ($3:1$) and genotypic ($1:2:1$) ratios",
          ),
        ],
      },
    }),
  );

  // ── Unit 5: Physiological Structure & Life Process ─────────────────────────
  await pub("sci-05-life-process", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 05 Lesson: Human Blood, Heart Circulation & Metabolic Disorders" },
    body: {
      ne: [
        p("मानव रक्तसञ्चार प्रणालीमा रगत (प्लाज्मा ५५%, रक्तकोष ४५%), मुटु र रक्तनलीहरू (धमनी, शिरा, केशिका) पर्दछन्।"),
        table(
          ["रक्तनली", "दिशा र भित्ता", "भल्भ र रगत"],
          [
            [
              "धमनी (Artery)",
              "मुटुबाट अङ्गतिर; बाक्लो र लचिलो भित्ता",
              "भल्भ हुँदैन; पल्मोनरी धमनी बाहेक अक्सिजनयुक्त रगत",
            ],
            [
              "शिरा (Vein)",
              "अङ्गबाट मुटुतिर; पातलो भित्ता",
              "रगत पछाडि नफर्कियोस् भनी भल्भ हुन्छ; पल्मोनरी शिरा बाहेक अशुद्ध रगत",
            ],
            ["केशिका (Capillary)", "एउटै कोष तह जति पातलो", "रगत र कोषबिच ग्यास तथा पोषक तत्त्व आदानप्रदान"],
          ],
        ),
        list([
          "**पल्मोनरी रक्तसञ्चार:** दायाँ भेन्ट्रिकल $\\to$ फोक्सो $\\to$ बायाँ एट्रियम।",
          "**सिस्टेमिक रक्तसञ्चार:** बायाँ भेन्ट्रिकल $\\to$ महाधमनी (Aorta) $\\to$ शरीर $\\to$ दायाँ एट्रियम।",
          "**हृदयाघात, मधुमेह र युरिक एसिड:** कोरोनरी धमनी थुनिएमा हृदयाघात, इन्सुलिन कमीले रगतमा ग्लुकोज बढे मधुमेह र प्युरिन चयापचय बिग्रिँदा युरिक एसिड बढ्छ।",
        ]),
      ],
      en: [
        p(
          "Human blood circulation transports oxygen, nutrients, hormones, and wastes via plasma (55%), blood corpuscles (RBC/WBC/platelets, 45%), the 4-chambered heart, and three vessel types.",
        ),
        table(
          ["Vessel", "Direction & Wall", "Valves & Blood Carried"],
          [
            [
              "Artery",
              "Away from heart; thick elastic wall, high pressure",
              "No valves; oxygenated blood (except pulmonary artery)",
            ],
            [
              "Vein",
              "Towards heart; thinner wall, wider lumen",
              "Valves present to prevent backflow; deoxygenated (except pulmonary vein)",
            ],
            ["Capillary", "One-cell thick wall", "Site of $O_2$, $CO_2$, and nutrient exchange with tissues"],
          ],
        ),
        list([
          "**Pulmonary circulation:** Right ventricle $\\to$ Pulmonary artery $\\to$ Lungs $\\to$ Left atrium.",
          "**Systemic circulation:** Left ventricle $\\to$ Aorta $\\to$ Body organs $\\to$ Vena cava $\\to$ Right atrium.",
          "**Lifestyle Disorders:** Blocked coronary arteries trigger heart attacks; insulin deficiency raises blood sugar (Diabetes mellitus); excess uric acid from purine breakdown deposits in joints (gout).",
        ]),
      ],
    },
  });

  mcq.push(
    await pub("sci-05-life-process", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Sci 05 MCQ: Valve Between Left Atrium & Left Ventricle", marks: 1, difficulty: 1 },
      body: {
        ne: [p("मानव मुटुको बायाँ एट्रियम र बायाँ भेन्ट्रिकलको बिचमा कुन भल्भ रहेको हुन्छ ?")],
        en: [
          p(
            "Which valve guards the opening between the left atrium and the left ventricle of the human heart?",
          ),
        ],
        options: [
          opt("a", "ट्राइकस्पिड भल्भ (Tricuspid)", "Tricuspid valve"),
          opt("b", "बाइकस्पिड / माइट्रल भल्भ (Bicuspid)", "Bicuspid / Mitral valve"),
          opt("c", "पल्मोनरी सेमिलुनर भल्भ", "Pulmonary semilunar valve"),
          opt("d", "एओर्टिक सेमिलुनर भल्भ", "Aortic semilunar valve"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "ट्राइकस्पिड भल्भ दायाँ एट्रियम र दायाँ भेन्ट्रिकलबिच हुन्छ।",
            en: "Tricuspid separates the right atrium and right ventricle.",
          },
          c: { ne: "यो दायाँ भेन्ट्रिकल र पल्मोनरी धमनीबिच हुन्छ।", en: "Guards the pulmonary artery exit." },
          d: { ne: "यो बायाँ भेन्ट्रिकल र महाधमनी (Aorta) बिच हुन्छ।", en: "Guards the aorta exit." },
        }),
        explanation: {
          ne: [p("बायाँतर्फ दुई पातायुक्त बाइकस्पिड (Mitral) भल्भ हुन्छ।")],
          en: [
            p("The bicuspid (mitral) valve prevents backflow from the left ventricle into the left atrium."),
          ],
        },
      },
    }),
  );

  // ── Unit 6: Nature and the Environment ─────────────────────────────────────
  await pub("sci-06-nature-environment", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 06 Lesson: Climate Change, Rare Wildlife & Medicinal Plants of Nepal" },
    body: {
      ne: [
        p(
          "जलवायु परिवर्तन, लोपोन्मुख वन्यजन्तु संरक्षण र नेपालका दुर्लभ तथा औषधीय वनस्पतिहरू कक्षा १० को महत्त्वपूर्ण वातावरणीय एकाइ हो।",
        ),
        list([
          "**जलवायु परिवर्तन कारण र असर:** हरितगृह ग्यास उत्सर्जन र वन फँडानीले हिमनदी पग्लने, असमय वर्षा र हिमताल विस्फोट (GLOF) को जोखिम बढ्छ।",
          "**संरक्षित तथा दुर्लभ वन्यजन्तु:** एकसिङ्गे गैँडा, पाटे बाघ, हिउँ चितुवा, रातो पाण्डा (हाब्रे), अर्ना र घडीयाल गोही।",
          "**औषधीय तथा दुर्लभ वनस्पति:** यार्सागुम्बा (*Ophiocordyceps*), पाँचऔँले, सर्पगन्धा (*Rauvolfia*), लौठसल्ला (*Taxus*), जटामसी र नीम।",
        ]),
      ],
      en: [
        p(
          "Unit 6 connects global climate change to Nepal's biodiversity, protected species, and traditional Himalayan medicinal flora.",
        ),
        list([
          "**Climate Change:** Rising greenhouse gases accelerate Himalayan glacier retreat, trigger erratic monsoons, and heighten glacial lake outburst flood (GLOF) hazards.",
          "**Endangered Animals of Nepal:** One-horned rhinoceros, Royal Bengal tiger, Snow leopard, Red panda, Gharial, and Wild water buffalo (*Arna*).",
          "**Rare & Medicinal Plants:** *Yarsagumba* (vitality tonic), *Panch Aule*, *Sarpagandha* (blood pressure/antihypertensive), *Lauth Salla* (*Taxus wallichiana*, source of anti-cancer taxol), and *Jatamansi*.",
        ]),
      ],
    },
  });

  saq.push(
    await pub("sci-06-nature-environment", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "SEE Sci 06 SAQ: Biodiversity & Medicinal Plant Uses", marks: 2, difficulty: 1 },
      body: {
        ne: [p("नेपालमा पाइने कुनै दुई दुर्लभ औषधीय वनस्पतिको नाम लेखी तिनीहरूको एक-एक उपयोगिता उल्लेख गर्नुहोस्।")],
        en: [p("Name any two rare medicinal plants found in Nepal and state one medicinal use of each.")],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "१. सर्पगन्धा: उच्च रक्तचाप नियन्त्रण गर्ने औषधि बनाउन। २. लौठसल्ला (*Taxus wallichiana*): क्यान्सर प्रतिरोधी औषधि (Taxol) निर्माणमा।",
            ),
          ],
          en: [
            p(
              "1. *Sarpagandha* (*Rauvolfia serpentina*): used to treat high blood pressure/insomnia. 2. *Lauth Salla* (*Taxus wallichiana*): yields taxol used in cancer therapy.",
            ),
          ],
        },
        scheme: [
          schemeStep(1, "पहिलो औषधीय वनस्पतिको नाम र उपयोग", "First medicinal plant name + accurate use"),
          schemeStep(1, "दोस्रो औषधीय वनस्पतिको नाम र उपयोग", "Second medicinal plant name + accurate use"),
        ],
      },
    }),
  );

  // ── Unit 13: ICT & Netizenship ─────────────────────────────────────────────
  await pub("sci-13-ict", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Sci 13 Lesson: Digital Signals, Netizenship & Audio/Video Tools" },
    body: {
      ne: [
        p(
          "डिजिटल सङ्केत (Digital Signal) ले बाइनरी अङ्क `0` र `1` मा सूचना प्रसारण गर्छ, जुन एनालग सङ्केतभन्दा कम अवरोध (Noise) र उच्च सुरक्षामा आधारित हुन्छ।",
        ),
        list([
          "**डिजिटल प्रविधिका असर र असल नेटिजनसिप:** साइबर बुलिङ, स्क्रिन लत र गोपनीयता भङ्गबाट बच्न कडा पासवर्ड, मर्यादित अनलाइन व्यवहार र अनलाइन प्रतिष्ठा (Online Reputation) को रक्षा आवश्यक छ।",
          "**अडियो/भिडियो सम्पादन सफ्टवेयर:** अडियो (Audacity, GarageBand) र भिडियो (OpenShot, Kdenlive, DaVinci Resolve) बाट क्लिप काट्ने (Trim) र जोड्ने (Merge) गरिन्छ।",
        ]),
      ],
      en: [
        p(
          "Digital signals encode data in discrete binary digits (`0` and `1`), resisting electrical noise far better than continuous analog waves.",
        ),
        list([
          "**Digital Citizenship (Netizenship):** Protect your online reputation by verifying sources before sharing, using strong unique passwords/2FA, respecting copyright, and avoiding cyberbullying.",
          "**Audio & Video Production:** Tools such as Audacity (audio) and OpenShot / Kdenlive / CapCut (video) let creators cut noisy segments, merge clips, and adjust timelines.",
        ]),
      ],
    },
  });

  mcq.push(
    await pub("sci-13-ict", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Sci 13 MCQ: Advantage of Digital Signal", marks: 1, difficulty: 1 },
      body: {
        ne: [p("एनालग सङ्केतको तुलनामा डिजिटल सङ्केत प्रसारणको प्रमुख फाइदा कुन हो ?")],
        en: [p("What is a major advantage of transmitting digital signals over analog signals?")],
        options: [
          opt(
            "a",
            "बाइनरी स्तरका कारण अवरोध (Noise) प्रतिरोधी र त्रुटि जाँच्न सजिलो हुन्छ",
            "Noise resistance and easy error detection using discrete binary states",
          ),
          opt("b", "यसलाई कहिल्यै बिजुली चाहिँदैन", "It requires zero electrical power"),
          opt("c", "असीमित अनन्त भोल्टेज तह प्रसारण गर्छ", "It transmits continuous infinite voltage levels"),
          opt("d", "इन्टरनेटमा चल्न सक्दैन", "It cannot traverse fibre-optic networks"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: { ne: "प्रसारणमा ऊर्जा आवश्यक पर्छ।", en: "All electronic transmission uses power." },
          c: {
            ne: "निरन्तर तरङ्ग एनालगको गुण हो, डिजिटलको होइन।",
            en: "Continuous waveforms describe analog signals.",
          },
          d: {
            ne: "आधुनिक इन्टरनेट र फाइबर डिजिटलमै चल्छ।",
            en: "Modern internet and optical fibre rely on digital transmission.",
          },
        }),
        explanation: {
          ne: [p("`0` र `1` दुई मात्र अवस्था हुने हुँदा बाहिरी अवरोधबाट सूचना सजिलै बिग्रिँदैन र पुनः निर्माण गर्न सकिन्छ।")],
          en: [
            p(
              "Discrete `0` and `1` voltage levels can be cleanly regenerated without accumulating analog noise.",
            ),
          ],
        },
      },
    }),
  );

  return { mockItemIds: { mcq, saq, laq } };
}

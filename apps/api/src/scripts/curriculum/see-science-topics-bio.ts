import {
  callout,
  type DigitalTopicSpec,
  diagram,
  list,
  opt,
  p,
  quickCheck,
  step,
  table,
  whyWrong,
} from "./helpers.js";

/**
 * SEE Grade 10 Science & Technology — Units 1–6 (Scientific Learning & Biology).
 * 12 granular, CDC-aligned bilingual topic pages (2 per official unit).
 */
export const SEE_SCIENCE_TOPICS_BIO: DigitalTopicSpec[] = [
  // ── Unit 1: Scientific Learning ────────────────────────────────────────────
  {
    parentCode: "sci-01-scientific-learning",
    code: "sci-01-t1-experimental-variables",
    titleNe: "वैज्ञानिक अध्ययनका चरहरू र प्रयोगको योजना",
    titleEn: "Variables, Control Groups & Fair Experiments",
    prefix: "SEE Science Unit 1: Scientific Variables",
    lessonNe: [
      p(
        "प्रयोगमा परीक्षण गरिने कारकहरूलाई **चर (Variables)** भनिन्छ। निष्पक्ष प्रयोग (Fair test) का लागि एक समयमा एउटै स्वतन्त्र चर मात्र परिवर्तन गरिन्छ:",
      ),
      list([
        "**स्वतन्त्र चर (Independent Variable):** अनुसन्धानकर्ताले जानीजानी परिवर्तन गर्ने कारक (जस्तै: बिरुवामा दिइने मलको मात्रा)।",
        "**आश्रित चर (Dependent Variable):** स्वतन्त्र चरको परिवर्तनअनुसार नापिने नतिजा (जस्तै: बिरुवाको उचाइ)।",
        "**नियन्त्रित चर (Controlled Variables):** नतिजा प्रभावित नहोस् भनी स्थिर राखिने अन्य कारक (माटो, पानी, सूर्यको प्रकाश)।",
      ]),
    ],
    lessonEn: [
      p(
        "In a scientific investigation, changing **one variable at a time** keeps the experiment fair and isolates cause and effect:",
      ),
      table(
        ["Variable Type", "Role in Experiment", "Example (Plant Growth)"],
        [
          ["Independent Variable", "Changed deliberately by the experimenter", "Amount of compost added"],
          ["Dependent Variable", "Measured outcome responding to change", "Stem height after 14 days"],
          ["Controlled Variables", "Kept identical across all setups", "Sunlight, pot size, water volume"],
        ],
        "Classification of Experimental Variables",
      ),
    ],
    noteNe: [
      callout("commonMistake", "तथ्याङ्क ग्राफमा X-अक्षमा स्वतन्त्र चर र Y-अक्षमा आश्रित चर राखिन्छ — उल्टो नलेख्नुहोस्।"),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Plot the independent variable on the horizontal axis (X-axis) and the dependent variable on the vertical axis (Y-axis).",
      ),
    ],
    exampleNe: [
      p(
        "तातो पानीमा चिनी कति छिटो घुल्छ भनी जाँच्न तापक्रम $20^\\circ\\text{C}, 40^\\circ\\text{C}, 60^\\circ\\text{C}$ मा ५ ग्राम चिनी घुल्ने समय नापियो।",
      ),
      step(1, "स्वतन्त्र चर: पानीको तापक्रम (परिवर्तन गरिएको कारक)।"),
      step(2, "आश्रित चर: चिनी घुल्न लाग्ने समय।"),
      step(3, "नियन्त्रित चर: चिनीको मात्रा ($5\\text{ g}$), पानीको आयतन र चलाउने गति।"),
    ],
    exampleEn: [
      p(
        "A student times how fast $5\\text{ g}$ of sugar dissolves in $100\\text{ mL}$ of water at $20^\\circ\\text{C}, 40^\\circ\\text{C},$ and $60^\\circ\\text{C}$.",
      ),
      step(1, "Independent variable: water temperature."),
      step(2, "Dependent variable: dissolving time (in seconds)."),
      step(
        3,
        "Controlled variables: sugar mass ($5\\text{ g}$), water volume ($100\\text{ mL}$), stirring rate.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("एउटा प्रयोगमा उचाइअनुसार हावाको चाप नापिएको छ। यहाँ 'उचाइ' (Altitude) कुन प्रकारको चर हो ?")],
      en: [
        p(
          "In an investigation measuring atmospheric pressure at different altitudes, what type of variable is altitude?",
        ),
      ],
      options: [
        opt("a", "स्वतन्त्र चर (Independent variable)", "Independent variable"),
        opt("b", "आश्रित चर (Dependent variable)", "Dependent variable"),
        opt("c", "नियन्त्रित चर (Controlled variable)", "Controlled variable"),
        opt("d", "अपरामितिक चर (Random noise)", "Random extraneous variable"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "हावाको चाप उचाइमा निर्भर हुने भएकाले चाप आश्रित चर हो।",
            en: "Air pressure depends on altitude, so pressure is the dependent variable.",
          },
          c: {
            ne: "उचाइ त बदलिएर परीक्षण गरिएको छ, स्थिर राखिएको छैन।",
            en: "Altitude is varied deliberately rather than held constant.",
          },
          d: { ne: "यो व्यवस्थित रूपमा चयन गरिएको कारक हो।", en: "Altitude is chosen systematically." },
        }),
        explanation: {
          ne: [p("अनुसन्धानकर्ताले छनोट गर्ने कारक 'उचाइ' स्वतन्त्र चर हो र त्यसमा निर्भर 'चाप' आश्रित चर हो।")],
          en: [
            p(
              "Altitude is varied to observe changes in atmospheric pressure, making altitude the independent variable.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "sci-01-scientific-learning",
    code: "sci-01-t2-si-units-dimensional-check",
    titleNe: "मूल एकाइ, व्युत्पन्न एकाइ र एकरूपता जाँच",
    titleEn: "SI Fundamental Units, Derived Units & Dimensional Consistency",
    prefix: "SEE Science Unit 1: SI & Derived Units",
    lessonNe: [
      p(
        "SI प्रणालीमा **७ मूल एकाइ** हुन्छन् (मिटर $\\text{m}$, किलोग्राम $\\text{kg}$, सेकेन्ड $\\text{s}$, केल्भिन $\\text{K}$, एम्पियर $\\text{A}$, क्यान्डेला $\\text{cd}$, मोल $\\text{mol}$)। यिनैबाट बनेका एकाइ **व्युत्पन्न एकाइ (Derived Units)** हुन्:",
      ),
      table(
        ["भौतिक राशि", "सूत्र", "मूल एकाइमा रूप"],
        [
          ["बल (Force, N)", "$F = m \\times a$", "$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$"],
          ["कार्य / ऊर्जा (Work, J)", "$W = F \\times d$", "$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$"],
          ["चाप (Pressure, Pa)", "$P = F / A$", "$\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$"],
          ["सामर्थ्य (Power, W)", "$P = W / t$", "$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}$"],
        ],
        "प्रमुख व्युत्पन्न एकाइहरू",
      ),
    ],
    lessonEn: [
      p(
        "The **SI system** builds all measurements from **7 fundamental units** ($\\text{m, kg, s, K, A, cd, mol}$). Valid physics equations must be **dimensionally homogeneous** (LHS fundamental units = RHS fundamental units):",
      ),
      table(
        ["Derived Quantity", "Formula", "Fundamental SI Form"],
        [
          ["Force ($\\text{N}$)", "$F = m \\times a$", "$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$"],
          [
            "Work / Energy ($\\text{J}$)",
            "$W = F \\cdot d$",
            "$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$",
          ],
          ["Pressure ($\\text{Pa}$)", "$P = F / A$", "$\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$"],
          ["Power ($\\text{W}$)", "$P = W / t$", "$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}$"],
        ],
        "Derived Quantities in Fundamental Units",
      ),
    ],
    noteNe: [p("कुनै पनि समीकरण ठीक छ भनी जाँच्न बायाँ पक्ष (LHS) र दायाँ पक्ष (RHS) का मूल एकाइ बराबर हुनुपर्छ।")],
    noteEn: [
      p(
        "When checking an equation like $v^2 = u^2 + 2as$, ignore dimensionless constants like $2$ and verify each term reduces to $\\text{m}^2\\cdot\\text{s}^{-2}$.",
      ),
    ],
    exampleNe: [
      p("$s = ut + \\frac{1}{2}at^2$ समीकरण एकाइका दृष्टिले ठीक छ भनी जाँच्नुहोस्।"),
      step(1, "बायाँ पक्ष $s$ को एकाइ $= \\text{m}$।"),
      step(
        2,
        "दायाँ पक्ष: $(ut)$ को एकाइ $= (\\text{m/s}) \\times \\text{s} = \\text{m}$; र $(at^2)$ को एकाइ $= (\\text{m/s}^2)\\times \\text{s}^2 = \\text{m}$।",
      ),
      step(3, "तीनै पदको एकाइ $\\text{m}$ भएकाले समीकरण एकरूप (Consistent) छ।"),
    ],
    exampleEn: [
      p("Check dimensional consistency of $P = h d g$ (liquid pressure)."),
      step(
        1,
        "LHS Pressure $P$ has unit $\\text{Pa} = \\text{N/m}^2 = \\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$.",
      ),
      step(
        2,
        "RHS $h \\cdot d \\cdot g$ has unit $\\text{m} \\times (\\text{kg}\\cdot\\text{m}^{-3}) \\times (\\text{m}\\cdot\\text{s}^{-2}) = \\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$.",
      ),
      step(3, "LHS = RHS $\\implies$ equation is dimensionally valid."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("जुल (Joule) लाई SI का मूल एकाइहरूमा लेख्दा कुन सही हुन्छ ?")],
      en: [p("Which expression represents 1 Joule ($\\text{J}$) in terms of SI fundamental units?")],
      options: [
        opt(
          "a",
          "$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$",
          "$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$",
        ),
        opt(
          "b",
          "$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$",
          "$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$",
        ),
        opt(
          "c",
          "$\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$",
          "$\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$",
        ),
        opt(
          "d",
          "$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}$",
          "$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}$",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "यो बल (Newton) को मूल एकाइ हो।", en: "That is the Newton (force)." },
          c: { ne: "यो चाप (Pascal) को मूल एकाइ हो।", en: "That is the Pascal (pressure)." },
          d: { ne: "यो सामर्थ्य (Watt) को मूल एकाइ हो।", en: "That is the Watt (power)." },
        }),
        explanation: {
          ne: [
            p(
              "$1\\text{ J} = 1\\text{ N}\\cdot\\text{m} = (\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2})\\cdot\\text{m} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$।",
            ),
          ],
          en: [
            p(
              "$1\\text{ J} = 1\\text{ N}\\cdot\\text{m} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$.",
            ),
          ],
        },
      },
    },
  },

  // ── Unit 2: Classification of Living Beings ────────────────────────────────
  {
    parentCode: "sci-02-classification",
    code: "sci-02-t1-plant-phyla-bryo-pterido-gymno-angio",
    titleNe: "वनस्पति जगतको वर्गीकरण (शैवालदेखि आवृतबीजी)",
    titleEn: "Plant Classification: Thallophyta to Angiosperms",
    prefix: "SEE Science Unit 2: Plant Classification",
    lessonNe: [
      p("जरा, काण्ड, पात, संवहन तन्तु (Xylem/Phloem) र फल–फूलको विकासका आधारमा वनस्पतिलाई प्रमुख उपविभागमा बाँडिन्छ:"),
      table(
        ["विभाग", "संवहन तन्तु", "बीउ / फल", "उदाहरण"],
        [
          ["शैवाल (Thallophyta)", "छैन", "बीउ/फूल नहुने, प्रायः जलीय", "स्पाइरोगाइरा, युलोथ्रिक्स"],
          ["ब्रायोफाइटा (Bryophyta)", "छैन", "ओसिलो जमिनमा, राइजोइड हुने (वनस्पति उभयचर)", "मर्क्यान्सिया, मस"],
          ["टेरिडोफाइटा (Pteridophyta)", "छ", "बीउ हुँदैन, स्पोर्स (Spores) बाट प्रजनन", "उन्यु (Fern), लाइकोपोडियम"],
          ["अनावृतबीजी (Gymnosperm)", "छ", "नाङ्गो बीउ (फल भित्र नहुने), शङ्कु (Cone)", "सल्ला (Pine), धुपी, साइकस"],
          ["आवृतबीजी (Angiosperm)", "छ", "फलभित्र सुरक्षित बीउ, फूल फुल्ने", "धान (एकदलीय), सिमी (द्विदलीय)"],
        ],
        "वनस्पति वर्गीकरण तुलना तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Plant divisions progress from simple water-dwelling thallophytes to vascular, seed-bearing flowering plants:",
      ),
      table(
        ["Division / Sub-division", "Vascular Tissue", "Key Reproductive Feature", "Examples"],
        [
          ["Algae / Thallophyta", "Absent", "Undifferentiated thallus; aquatic", "Spirogyra, Chlamydomonas"],
          ["Bryophyta", "Absent", "Amphibians of plant kingdom; rhizoids", "Moss (Funaria), Marchantia"],
          [
            "Pteridophyta",
            "Present",
            "True roots/stems/leaves; spores (no seeds)",
            "Fern (Dryopteris), Horsetail",
          ],
          ["Gymnosperms", "Present", "Naked seeds on cones; needle leaves", "Pinus (Pine), Cycas"],
          [
            "Angiosperms",
            "Present",
            "Seeds enclosed inside fruit; true flowers",
            "Maize (Monocot), Mustard (Dicot)",
          ],
        ],
        "SEE Plant Kingdom Hierarchy",
      ),
    ],
    noteNe: [
      p(
        "**एकदलीय (Monocot):** एउटा बीजपत्र, समानान्तर नसा र झ्याङ्गे जरा (धान, मकै, गहुँ)। **द्विदलीय (Dicot):** दुई बीजपत्र, जालोदार नसा र मूल जरा (केराउ, तोरी, आँप)।",
      ),
    ],
    noteEn: [
      p(
        "**Monocot vs Dicot:** Monocots have 1 cotyledon, parallel leaf venation, and fibrous roots; Dicots have 2 cotyledons, reticulate venation, and taproots.",
      ),
    ],
    exampleNe: [
      p("ब्रायोफाइटालाई किन 'वनस्पति जगतको उभयचर (Amphibian)' भनिन्छ ?"),
      step(1, "यी जमिनमा ओसिलो ठाउँमा उम्रन्छन् तर"),
      step(2, "निषेचन (Fertilisation) का लागि भाले युग्मक पौडिएर पोथीमा पुग्न अनिवार्य रूपमा पानी चाहिन्छ।"),
    ],
    exampleEn: [
      p("Identify the plant division for a coniferous pine tree (*Pinus*)."),
      step(
        1,
        "It has xylem and phloem, needle-like leaves, and woody cones bearing **naked seeds** (not enclosed in fruits).",
      ),
      step(2, "Therefore, it belongs to **Gymnosperms**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("बीउ नहुने तर संवहन तन्तु (Xylem र Phloem) र वास्तविक जरा–पात भएका वनस्पति कुन विभागमा पर्दछन् ?")],
      en: [
        p(
          "Which plant division possesses true vascular tissue (xylem and phloem) but reproduces via spores without producing seeds?",
        ),
      ],
      options: [
        opt("a", "ब्रायोफाइटा (Bryophyta)", "Bryophyta"),
        opt("b", "टेरिडोफाइटा (Pteridophyta)", "Pteridophyta"),
        opt("c", "अनावृतबीजी (Gymnosperms)", "Gymnosperms"),
        opt("d", "शैवाल (Thallophyta)", "Thallophyta"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "ब्रायोफाइटामा संवहन तन्तु हुँदैन।", en: "Bryophytes lack xylem and phloem." },
          c: { ne: "जिम्नोस्पर्ममा नाङ्गो बीउ हुन्छ।", en: "Gymnosperms produce naked seeds." },
          d: {
            ne: "थ्यालोफाइटामा जरा, काण्ड र संवहन तन्तु हुँदैन।",
            en: "Thallophytes lack roots and vascular tissue.",
          },
        }),
        explanation: {
          ne: [p("उन्यु जस्ता टेरिडोफाइटा संवहन तन्तु हुने तर बीउ रहित (स्पोरबाट प्रजनन गर्ने) पहिलो स्थलीय वनस्पति हुन्।")],
          en: [
            p(
              "Pteridophytes (ferns) are vascular cryptogams—they have xylem/phloem and reproduce by spores.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "sci-02-classification",
    code: "sci-02-t2-invertebrate-chordate-classes",
    titleNe: "मेरुदण्ड नभएका र मेरुदण्ड भएका जन्तुका वर्गहरू",
    titleEn: "Invertebrate Phyla & Vertebrate Classes",
    prefix: "SEE Science Unit 2: Animal Classification",
    lessonNe: [
      p(
        "जन्तु जगतलाई मेरुदण्ड (Notochord/Vertebral column) का आधारमा ९ मेरुदण्डहीन फाइला र ५ मेरुदण्डीय वर्गमा वर्गीकरण गरिन्छ:",
      ),
      list([
        "**पोरिफेरा → एनेलिडा → आर्थ्रोपोडा → मोलस्का → इकाइनोडर्माटा:** आर्थ्रोपोडा (कीरा/माकुरा) सबैभन्दा ठुलो फाइलम हो (जोडिएको खुट्टा, काइटिन बाहिरी कङ्काल)।",
        "**पिसेस (माछा):** २ कोठे मुटु, गिल्स, चिसो रगत। **एम्फिबिया (भ्यागुता):** ३ कोठे मुटु, पानी र जमिन। **रेप्टिलिया (छेपारो):** ३ कोठे मुटु (गोही अपवाद), शल्का भएको छाला।",
        "**एभ्स (चरा) र म्यामलिया (स्तनधारी):** ४ कोठे मुटु, तातो रगत (Warm-blooded), फोक्सोबाट श्वासप्रश्वास; स्तनधारीमा स्तनग्रन्थि र पसिना ग्रन्थि हुन्छ।",
      ]),
    ],
    lessonEn: [
      p("Key distinguishing traits tested in SEE Animal Classification questions:"),
      table(
        ["Group / Class", "Heart Chambers", "Thermoregulation & Key Trait"],
        [
          [
            "Arthropoda (Phylum)",
            "Open tubular",
            "Largest phylum; jointed appendages & chitin exoskeleton (Crab, Honeybee)",
          ],
          ["Echinodermata", "Water vascular", "Exclusively marine; radial symmetry, tube feet (Starfish)"],
          ["Pisces / Amphibia", "2 / 3 chambers", "Cold-blooded; gills (fish) vs moist skin/lungs (frog)"],
          ["Reptilia", "3 chambers*", "Cold-blooded; dry epidermal scales (Crocodile has 4 chambers)"],
          [
            "Aves & Mammalia",
            "4 chambers",
            "Warm-blooded; feathers & pneumatic bones (Aves) vs mammary glands & hair (Mammalia)",
          ],
        ],
        "Vertebrates & Major Invertebrate Traits",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "चमेरो (Bat) र ह्वेल (Whale) क्रमशः उड्ने र पानीमा बस्ने भए पनि यिनीहरू बच्चा जन्माएर दूध खुवाउने भएकाले **स्तनधारी (Mammalia)** वर्गमा पर्दछन्।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Bats (flying) and whales/dolphins (aquatic) are **Mammals**—they breathe with lungs, have four-chambered hearts, and feed young with mammary glands.",
      ),
    ],
    exampleNe: [
      p("तारामाछा (Starfish) माछा भएर पनि किन पिसेस (Pisces) वर्गमा नपरेको ?"),
      step(1, "तारामाछामा मेरुदण्ड (Vertebral column) र पखेटा (Fins) हुँदैनन्।"),
      step(
        2,
        "यसमा काँडे छाला र 'Water vascular system / Tube feet' हुने भएकाले यो **इकाइनोडर्माटा (Echinodermata)** फाइलममा पर्छ।",
      ),
    ],
    exampleEn: [
      p("Classify *Sycon*, Earthworm, Seahorse, and Bat into their phylum/class."),
      step(1, "*Sycon* $\\to$ Porifera; Earthworm $\\to$ Annelida (segmented body)."),
      step(2, "Seahorse $\\to$ Class Pisces (bony vertebrate with gills); Bat $\\to$ Class Mammalia."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("चिसो रगत भएको, शल्कादार सुक्खा छाला र ३ कोठे मुटु भएको मेरुदण्डीय वर्ग कुन हो ?")],
      en: [
        p(
          "Which cold-blooded vertebrate class has dry epidermal scales and typically a three-chambered heart?",
        ),
      ],
      options: [
        opt("a", "एम्फिबिया (Amphibia)", "Amphibia"),
        opt("b", "रेप्टिलिया (Reptilia)", "Reptilia"),
        opt("c", "एभ्स (Aves)", "Aves"),
        opt("d", "पिसेस (Pisces)", "Pisces"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "एम्फिबियाको छाला ओसिलो र शल्काविहीन हुन्छ।", en: "Amphibians have moist, scaleless skin." },
          c: {
            ne: "चरा तातो रगत भएको र ४ कोठे मुटु भएको वर्ग हो।",
            en: "Birds are warm-blooded with four-chambered hearts.",
          },
          d: { ne: "माछामा २ कोठे मुटु हुन्छ।", en: "Fishes have two-chambered hearts." },
        }),
        explanation: {
          ne: [p("सर्प, छेपारो, कछुवा आदि रेप्टिलिया वर्गमा पर्छन् जसमा सुक्खा शल्कादार छाला र प्रायः ३ कोठे मुटु हुन्छ।")],
          en: [p("Reptiles have dry horny scales and a 3-chambered heart (except crocodiles with 4).")],
        },
      },
    },
  },

  // ── Unit 3: Honey Bee ──────────────────────────────────────────────────────
  {
    parentCode: "sci-03-honey-bee",
    code: "sci-03-t1-castes-queen-drone-worker",
    titleNe: "मौरीको घारको संरचना: रानी, भाले र कर्मी मौरी",
    titleEn: "Honey Bee Castes: Queen, Drone & Worker",
    prefix: "SEE Science Unit 3: Honey Bee Castes",
    lessonNe: [
      p(
        "मौरी एक सामाजिक कीरा हो। एउटै घारमा **रानी (Queen)**, **भाले (Drone)** र **कर्मी (Worker)** गरी ३ जात (Castes) मिलेर बस्छन्:",
      ),
      table(
        ["जात", "प्रजनन अवस्था र क्रोमोजोम", "संख्या", "प्रमुख कार्य"],
        [
          [
            "रानी (Queen)",
            "प्रजननशील पोथी ($2n = 32$)",
            "घारमा १ मात्र",
            "दैनिक १५००–३००० अण्डा पार्नु र फेरोमोन निकाल्नु",
          ],
          [
            "भाले (Drone)",
            "प्रजननशील भाले ($n = 16$, अनिषेचित अण्डाबाट)",
            "केही सय",
            "नयाँ रानीसँग प्रजनन (Nuptial flight)",
          ],
          [
            "कर्मी (Worker)",
            "अप्रजननशील पोथी ($2n = 32$)",
            "२०,०००–८०,०००",
            "रस/पराग संकलन, मह/मैन बनाउने, लार्भा हुर्काउने र रक्षा",
          ],
        ],
        "मौरीका तीन जातहरूको तुलना",
      ),
    ],
    lessonEn: [
      p(
        "A honey bee colony exhibits strict **division of labour** among three castes differing in chromosome count, size, and role:",
      ),
      table(
        ["Caste", "Sex & Ploidy", "Diet on Day 4–6", "Primary Colony Role"],
        [
          [
            "Queen",
            "Fertile female ($2n = 32$)",
            "Royal jelly exclusively",
            "Lays eggs & coordinates colony via pheromones",
          ],
          [
            "Drone",
            "Fertile male ($n = 16$, parthenogenetic)",
            "Bee bread (pollen + honey)",
            "Mates with virgin queen on nuptial flight",
          ],
          [
            "Worker",
            "Sterile female ($2n = 32$)",
            "Bee bread after Day 3",
            "Forages nectar/pollen, builds wax combs, feeds brood, guards hive",
          ],
        ],
        "Comparison of Honey Bee Castes",
      ),
    ],
    noteNe: [
      p(
        "निषेचित अण्डाबाट बनेका लार्भालाई पूरै समय **शाही आहार (Royal jelly)** खुवाए **रानी** र ३ दिनपछि **मह–पराग (Bee bread)** खुवाए **कर्मी** बन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Both queens and workers hatch from fertilised ($2n$) eggs; continuous royal jelly makes a queen, whereas switching to bee bread after Day 3 makes a worker.",
      ),
    ],
    exampleNe: [
      p("नेपालमा पालिने प्रमुख मौरीका प्रजाति र मह बनाउँदा परागसेचनको फाइदा लेख्नुहोस्।"),
      step(
        1,
        "नेपाली स्थानीय मौरी: *Apis cerana* (सेरेना) र *Apis laboriosa* (भिर मौरी); व्यावसायिक उन्नत जात: *Apis mellifera*।",
      ),
      step(
        2,
        "मौरीले रस सङ्कलन गर्दा बालीनालीमा परपरागसेचन (Cross-pollination) बढाएर तोरी, सुन्तला र तरकारीको उत्पादन २०–३०% सम्म बढाउँछ।",
      ),
    ],
    exampleEn: [
      p("Why are drones genetically haploid ($n = 16$) while worker bees are diploid ($2n = 32$)?"),
      step(
        1,
        "Drones develop from **unfertilised eggs** through **parthenogenesis**, receiving only the queen's $16$ chromosomes.",
      ),
      step(
        2,
        "Workers and queens develop from **fertilised eggs**, combining $16$ from the queen and $16$ from a drone.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("अनिषेचित अण्डा (Parthenogenesis) बाट विकसित हुने मौरीको जात कुन हो ?")],
      en: [p("Which honey bee caste develops from unfertilised eggs by parthenogenesis?")],
      options: [
        opt("a", "रानी मौरी (Queen)", "Queen"),
        opt("b", "भाले मौरी (Drone)", "Drone"),
        opt("c", "कर्मी मौरी (Worker)", "Worker"),
        opt("d", "रानी र कर्मी दुवै", "Both Queen and Worker"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "रानी निषेचित ($2n$) अण्डाबाट बन्छ।", en: "Queens develop from fertilised ($2n$) eggs." },
          c: { ne: "कर्मी निषेचित ($2n$) अण्डाबाट बन्छ।", en: "Workers develop from fertilised ($2n$) eggs." },
          d: { ne: "दुवै निषेचित अण्डाबाट बन्छन्।", en: "Both develop from fertilised eggs." },
        }),
        explanation: {
          ne: [
            p("भाले मौरी (Drone) मात्र अनिषेचित अण्डाबाट अयुग्मकी जनन (Parthenogenesis) द्वारा जन्मन्छ ($n = 16$)।"),
          ],
          en: [p("Drones alone develop from unfertilised eggs and are haploid ($n = 16$).")],
        },
      },
    },
  },
  {
    parentCode: "sci-03-honey-bee",
    code: "sci-03-t2-life-cycle-royal-jelly",
    titleNe: "मौरीको जीवनचक्र र पूर्ण कायान्तरण",
    titleEn: "Complete Metamorphosis & Honey Bee Life Cycle",
    prefix: "SEE Science Unit 3: Honey Bee Life Cycle",
    lessonNe: [
      p(
        "मौरीमा **अण्डा → लार्भा → प्युपा → वयस्क (Egg → Larva → Pupa → Adult)** गरी चार चरणको **पूर्ण कायान्तरण (Complete metamorphosis)** हुन्छ:",
      ),
      table(
        ["जात", "अण्डा (दिन)", "लार्भा (दिन)", "प्युपा (दिन)", "कुल अवधि"],
        [
          ["रानी (Queen)", "३ दिन", "५ दिन", "८ दिन", "१६ दिन"],
          ["कर्मी (Worker)", "३ दिन", "६ दिन", "१२ दिन", "२१ दिन"],
          ["भाले (Drone)", "३ दिन", "७ दिन", "१४ दिन", "२४ दिन"],
        ],
        "मौरीको जीवनचक्र अवधि",
      ),
    ],
    lessonEn: [
      p(
        "The honey bee undergoes **complete metamorphosis (holometabolism)** across four distinct stages inside wax cells:",
      ),
      table(
        ["Caste", "Egg Stage", "Larva Stage", "Pupa Stage", "Total Time to Adult"],
        [
          ["Queen", "3 days", "5 days", "8 days", "16 days"],
          ["Worker", "3 days", "6 days", "12 days", "21 days"],
          ["Drone", "3 days", "7 days", "14 days", "24 days"],
        ],
        "Duration of Metamorphosis by Caste",
      ),
    ],
    noteNe: [
      p(
        "तीनओटै जातमा **अण्डा चरण ३ दिन** समान हुन्छ; प्युपा चरणमा कोष मैनले टालिन्छ (Capping) र लार्भा रेशमको कोया भित्र वयस्कमा रूपान्तरण हुन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Notice that the **egg stage lasts 3 days in all three castes**; workers develop in 21 days, queens fastest in 16 days (aided by royal jelly), and drones slowest in 24 days.",
      ),
    ],
    exampleNe: [
      p("रानी मौरी केवल १६ दिनमा र कर्मी मौरी २१ दिनमा वयस्क हुनुको कारण के हो ?"),
      step(
        1,
        "रानीको लार्भालाई प्रोटिन, भिटामिन र हर्मोनयुक्त शाही आहार निरन्तर खुवाइन्छ र उसको कोष (Queen cell) ठुलो र ठाडो हुन्छ।",
      ),
      step(2, "कर्मीको लार्भालाई ३ दिनपछि साधारण मह–पराग मात्र दिइने हुँदा पूर्ण विकास हुन ५ दिन बढी (२१ दिन) लाग्छ।"),
    ],
    exampleEn: [
      p("How can a beekeeper identify a hive in the pupa stage without disturbing larvae?"),
      step(
        1,
        "Workers seal each cell with a porous **wax cap** right at the end of the larval feeding stage.",
      ),
      step(
        2,
        "Inside the sealed (capped) cell, the inactive **pupa** spins a cocoon and develops wings, legs, and compound eyes.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("अण्डा पारेको दिनदेखि कर्मी मौरी (Worker bee) वयस्क भएर कोषबाट बाहिर निस्कन जम्मा कति दिन लाग्छ ?")],
      en: [
        p(
          "How many total days does it take a worker honey bee to develop from a newly laid egg into an adult?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 21,
        tolerance: 0,
        unit: "days",
        explanation: {
          ne: [p("३ (अण्डा) + ६ (लार्भा) + १२ (प्युपा) = २१ दिन।")],
          en: [p("Egg (3) + Larva (6) + Pupa (12) = 21 days.")],
        },
      },
    },
  },

  // ── Unit 4: Heredity ───────────────────────────────────────────────────────
  {
    parentCode: "sci-04-heredity",
    code: "sci-04-t1-mitosis-meiosis-dna-rna",
    titleNe: "माइटोसिस, मियोसिस, DNA र RNA",
    titleEn: "Mitosis vs Meiosis & DNA / RNA Structure",
    prefix: "SEE Science Unit 4: Mitosis, Meiosis & DNA",
    lessonNe: [
      p("शरीरको वृद्धि र प्रजननका लागि दुई प्रकारका कोष विभाजन हुन्छन्:"),
      table(
        ["विशेषता", "माइटोसिस (Mitosis)", "मियोसिस (Meiosis)"],
        [
          ["कहाँ हुन्छ ?", "कायिक कोष (Somatic cells)", "प्रजनन कोष (Germ cells — अण्डाशय/वृषण)"],
          ["सन्तति कोष र क्रोमोजोम", "२ कोष ($2n$ समान)", "४ युग्मक कोष ($n$ आधा)"],
          ["क्रसिङ ओभर (Crossing over)", "हुँदैन (भिन्नता आउँदैन)", "प्याकिटिन चरणमा हुन्छ (वंशाणुगत भिन्नता)"],
        ],
        "माइटोसिस र मियोसिस बिच भिन्नता",
      ),
      p(
        "**DNA** दोहोरो कुण्डल (Double helix, डिअक्सिराइबोज सुगर, **A-T, G-C**) हो भने **RNA** एकल तन्तु (राइबोज सुगर, **A-U, G-C**) हो।",
      ),
    ],
    lessonEn: [
      p("**Cell division** preserves chromosome number across generations and tissues:"),
      table(
        ["Feature", "Mitosis", "Meiosis"],
        [
          ["Location", "Somatic (body) cells", "Gonads (testis/ovary producing gametes)"],
          [
            "Daughter cells",
            "2 diploid ($2n$) identical cells",
            "4 haploid ($n$) genetically varied gametes",
          ],
          [
            "Biological role",
            "Growth, tissue repair, asexual reproduction",
            "Sexual reproduction & genetic variation (crossing over)",
          ],
        ],
        "Comparison of Mitosis and Meiosis",
      ),
      p(
        "**DNA** is double-stranded with deoxyribose sugar and bases **A, T, G, C**; **RNA** is single-stranded with ribose sugar and **Uracil (U)** replacing Thymine.",
      ),
    ],
    noteNe: [
      p(
        "मानिसको कायिक कोषमा **$46$ ($23$ जोडा)** क्रोमोजोम हुन्छन् भने शुक्रकीट र डिम्बमा मियोसिसपछि **$23$ ओटा** मात्र हुन्छन्।",
      ),
    ],
    noteEn: [
      p(
        "Human somatic cells contain $2n = 46$ chromosomes ($22$ autosome pairs + $1$ sex pair XX/XY); gametes hold $n = 23$.",
      ),
    ],
    exampleNe: [
      p("मेयोसिस कोष विभाजन नभएमा लैङ्गिक प्रजननमा के असर पर्छ ?"),
      step(1, "युग्मकहरू आधा ($n$) नभई $2n$ नै रहन्थे।"),
      step(2, "प्रत्येक पुस्तामा क्रोमोजोम संख्या दोब्बर हुँदै $46 \\to 92 \\to 184$ पुगेर प्रजातिको अस्तित्व नै नष्ट हुन्थ्यो।"),
    ],
    exampleEn: [
      p(
        "A frog somatic cell has $2n = 26$ chromosomes. How many chromosomes are present after (a) mitosis, (b) meiosis?",
      ),
      step(1, "After mitosis: **26 chromosomes** in each of the 2 daughter cells."),
      step(2, "After meiosis: **13 chromosomes** ($n = 13$) in each of the 4 gametes."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("मियोसिस कोष विभाजनको कुन चरणमा क्रसिङ ओभर (Crossing over) भएर सन्ततिमा भिन्नता देखा पर्छ ?")],
      en: [p("During meiosis, at which stage does crossing over occur to create genetic variation?")],
      options: [
        opt("a", "प्रोफेज–I को प्याकिटिन (Pachytene)", "Prophase I (Pachytene)"),
        opt("b", "मेटाफेज–I (Metaphase I)", "Metaphase I"),
        opt("c", "एनाफेज–II (Anaphase II)", "Anaphase II"),
        opt("d", "इन्टरफेज (Interphase)", "Interphase"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "मेटाफेज–I मा जोडा क्रोमोजोम मध्य रेखामा मात्र बस्छन्।",
            en: "Homologous pairs merely align at the equator in Metaphase I.",
          },
          c: { ne: "एनाफेज–II मा सिस्टर क्रोमाटिड छुट्टिन्छन्।", en: "Sister chromatids separate in Anaphase II." },
          d: { ne: "इन्टरफेजमा DNA प्रतिलिपि बन्छ।", en: "DNA replicates during S-phase of Interphase." },
        }),
        explanation: {
          ne: [p("प्रोफेज–I को प्याकिटिन उपचरणमा समजात क्रोमोजोमका खण्ड साटासाट (Crossing over) हुन्छ।")],
          en: [p("Non-sister chromatids exchange segments during Pachytene of Prophase I.")],
        },
      },
    },
  },
  {
    parentCode: "sci-04-heredity",
    code: "sci-04-t2-mendel-laws-ivf-sex",
    titleNe: "मेन्डलका वंशाणुगत नियम र लिङ्ग निर्धारण",
    titleEn: "Mendel's Laws, Sex Determination & IVF",
    prefix: "SEE Science Unit 4: Mendel & Heredity",
    lessonNe: [
      p("केराउको बोट (*Pisum sativum*) मा प्रयोग गरी ग्रेगर मेन्डलले ३ नियम प्रतिपादन गरे:"),
      diagram(
        {
          kind: "barChart",
          unit: "parts",
          bars: [
            { label: "गोलो-पहेँलो (9)", value: 9, tone: "primary" },
            { label: "गोलो-हरियो (3)", value: 3, tone: "success" },
            { label: "चाउरी-पहेँलो (3)", value: 3, tone: "warning" },
            { label: "चाउरी-हरियो (1)", value: 1, tone: "neutral" },
          ],
        },
        "मेन्डलको द्विसङ्कर क्रस $F_2$ फेनोटाइप अनुपात (9 : 3 : 3 : 1)",
        "स्वतन्त्र विन्यास (Independent Assortment) का कारण चारैवटा लक्षण सन्तुलनमा देखा पर्छन्।",
      ),
      list([
        "**प्रबलताको नियम (Law of Dominance):** शुद्ध अग्लो ($TT$) र शुद्ध होचो ($tt$) बिच क्रस गर्दा $F_1$ पुस्तामा सबै वर्णसङ्कर अग्लो ($Tt$) मात्र देखिन्छ।",
        "**पृथक्कीकरणको नियम (Law of Segregation):** $F_1$ ($Tt$) बिच स्वपरागसेचन गर्दा $F_2$ पुस्तामा **फेनोटाइप अनुपात $3:1$** र **जेनोटाइप अनुपात $1:2:1$** ($TT : Tt : tt$) आउँछ।",
        "**स्वतन्त्र विन्यासको नियम (Independent Assortment):** द्विसङ्कर क्रस (Dihybrid cross) मा $F_2$ फेनोटाइप अनुपात **$9:3:3:1$** हुन्छ।",
      ]),
      quickCheck(
        "यदि दुई विषमयुग्मजी अग्लो केराउका बोट ($Tt \\times Tt$) बीच क्रस गरिएमा होचो बोट ($tt$) आउने सम्भावना कति प्रतिशत हुन्छ ?",
        [
          { id: "a", text: "$75\\%$" },
          { id: "b", text: "$50\\%$" },
          { id: "c", text: "$25\\%$" },
          { id: "d", text: "$0\\%$" },
        ],
        "c",
        "$Tt \\times Tt \\implies TT, Tt, Tt, tt$ मध्ये ४ मा १ ($25\\%$) शुद्ध होचो ($tt$) र ७५% अग्लो हुन्छ।",
      ),
    ],
    lessonEn: [
      p("Mendel derived inheritance laws by crossing true-breeding pea plants (*Pisum sativum*):"),
      diagram(
        {
          kind: "barChart",
          unit: "ratio",
          bars: [
            { label: "Round Yellow (9)", value: 9, tone: "primary" },
            { label: "Round Green (3)", value: 3, tone: "success" },
            { label: "Wrinkled Yellow (3)", value: 3, tone: "warning" },
            { label: "Wrinkled Green (1)", value: 1, tone: "neutral" },
          ],
        },
        "Mendel's Dihybrid Cross F2 Phenotypic Ratio (9:3:3:1)",
        "Out of 16 offspring, independent assortment yields four distinct phenotype combinations.",
      ),
      list([
        "**Monohybrid Cross ($TT \\times tt$):** $F_1$ is $100\\%$ heterozygous Tall ($Tt$). Selfing $F_1$ yields $F_2$ **phenotypic ratio $3:1$** (Tall:Dwarf) and **genotypic ratio $1:2:1$** ($TT:Tt:tt$).",
        "**Dihybrid Cross ($RRYY \\times rryy$):** $F_2$ phenotypic ratio is **$9:3:3:1$**, proving alleles of different genes assort independently.",
        "**Human Sex Determination:** Mothers contribute only **X** ($22+X$); fathers contribute either **X** or **Y** ($22+X$ or $22+Y$). Thus **XX $\\to$ Daughter**, **XY $\\to$ Son** ($50\\%$ probability each).",
      ]),
      quickCheck(
        "Crossing two heterozygous tall pea plants ($Tt \\times Tt$) produces what percentage of **dwarf ($tt$)** offspring?",
        [
          { id: "a", text: "$75\\%$" },
          { id: "b", text: "$50\\%$" },
          { id: "c", text: "$25\\%$" },
          { id: "d", text: "$0\\%$" },
        ],
        "c",
        "$F_2$ genotypes are $1\\,TT : 2\\,Tt : 1\\,tt$, so $1/4 = 25\\%$ are dwarf.",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "छोरा वा छोरी जन्मनु **बाबुको शुक्रकीट ($X$ वा $Y$)** मा निर्भर हुन्छ, आमाको डिम्ब सधैँ $X$ मात्र हुने भएकाले महिलालाई दोष दिनु अवैज्ञानिक हो।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "In *In Vitro Fertilisation (IVF)*, sperm and egg fuse in a sterile lab petri dish and the early embryo is transferred into the mother's uterus—no genetic alteration occurs.",
      ),
    ],
    exampleNe: [
      p(
        "कालो भुवा ($BB$) र सेतो भुवा ($bb$) भएको खरायोबिच क्रस गर्दा $F_2$ पुस्ताको फेनोटाइप र जेनोटाइप अनुपात निकाल्नुहोस्।",
      ),
      step(1, "$F_1$ पुस्ता: $BB \\times bb \\implies$ सबै वर्णसङ्कर कालो ($Bb$)।"),
      step(2, "$F_2$ पुस्ता ($Bb \\times Bb$): सन्तति $BB, Bb, Bb, bb$।"),
      step(
        3,
        "फेनोटाइप $= 3\\text{ कालो} : 1\\text{ सेतो}$; जेनोटाइप $= 1\\text{ }BB : 2\\text{ }Bb : 1\\text{ }bb$।",
      ),
    ],
    exampleEn: [
      p(
        "Predict the $F_2$ genotype and phenotype ratios when pure tall ($TT$) and pure dwarf ($tt$) pea plants are crossed.",
      ),
      step(1, "$F_1$: All $Tt$ (tall)."),
      step(2, "Punnett square for $Tt \\times Tt$ produces $TT, Tt, Tt, tt$."),
      step(3, "Phenotypic ratio = **3 Tall : 1 Dwarf**; Genotypic ratio = **1 TT : 2 Tt : 1 tt**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "मेन्डलको एकसङ्कर (Monohybrid) क्रसको $F_2$ पुस्तामा प्राप्त हुने **जेनोटाइपिक अनुपात** (Genotypic ratio) कति हुन्छ ?",
        ),
      ],
      en: [p("What is the $F_2$ genotypic ratio of Mendel's monohybrid cross ($Tt \\times Tt$)?")],
      options: [
        opt("a", "$3:1$", "$3:1$"),
        opt("b", "$1:2:1$", "$1:2:1$"),
        opt("c", "$9:3:3:1$", "$9:3:3:1$"),
        opt("d", "$2:1$", "$2:1$"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "$3:1$ बाहिरी स्वरूप अर्थात् फेनोटाइपिक अनुपात हो।", en: "$3:1$ is the phenotypic ratio." },
          c: {
            ne: "$9:3:3:1$ द्विसङ्कर क्रसको फेनोटाइप अनुपात हो।",
            en: "$9:3:3:1$ is the dihybrid phenotypic ratio.",
          },
          d: { ne: "$2:1$ सामान्य मेन्डेलियन अनुपात होइन।", en: "$2:1$ is not the standard monohybrid ratio." },
        }),
        explanation: {
          ne: [p("$Tt \\times Tt$ क्रसमा $1\\,TT : 2\\,Tt : 1\\,tt$ जेनोटाइप अनुपात प्राप्त हुन्छ।")],
          en: [p("$Tt \\times Tt$ produces $1\\,TT : 2\\,Tt : 1\\,tt$ genotypes.")],
        },
      },
    },
  },

  // ── Unit 5: Physiological Structure & Life Process ─────────────────────────
  {
    parentCode: "sci-05-life-process",
    code: "sci-05-t1-blood-cells-circulation",
    titleNe: "रक्त कोषहरू (RBC, WBC, प्लेटलेट्स) र रक्तसञ्चार",
    titleEn: "Blood Components & Double Blood Circulation",
    prefix: "SEE Science Unit 5: Blood & Circulation",
    lessonNe: [
      p("रगत $55\\%$ **प्लाज्मा** र $45\\%$ **रक्तकोषहरू** मिलेर बनेको तरल संयोजी तन्तु हो:"),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "दायाँ निलय (RV)", detail: "अशुद्ध रगत पल्मोनरी धमनीबाट", tone: "neutral" },
            { label: "फोक्सो (Lungs)", detail: "CO₂ बाहिर, O₂ युक्त शुद्ध रगत", tone: "success" },
            { label: "बायाँ अलिन्द/निलय", detail: "पल्मोनरी शिरा → महाधमनी (Aorta)", tone: "primary" },
            { label: "शरीरका तन्तुहरू", detail: "कोषमा O₂ वितरण, महाशिरा फिर्ता", tone: "warning" },
          ],
        },
        "मानव मुटुको दोहोरो रक्तसञ्चार प्रवाह (Double Circulation)",
        "एउटै चक्रमा रगत मुटुभित्र दुई पटक प्रवेश गर्छ: पल्मोनरी (फोक्सो) र सिस्टेमिक (शरीर)।",
      ),
      table(
        ["रक्तकोष", "न्यूक्लियस र आयु", "मुख्य कार्य", "कमी / अधिक रोग"],
        [
          [
            "RBC (रातो रक्तकोष)",
            "नहुने (स्तनधारी), १२० दिन",
            "हेमोग्लोबिनद्वारा $O_2$ वहन",
            "अल्पता: रक्तअल्पता (Anaemia)",
          ],
          ["WBC (सेतो रक्तकोष)", "हुने, ७–१४ दिन", "रोगाणुसँग लड्ने (रोग प्रतिरोध)", "अधिकता: ल्युकेमिया (रक्त क्यान्सर)"],
          [
            "प्लेटलेट्स (Thrombocytes)",
            "नहुने, ५–९ दिन",
            "घाउमा रगत जमाउने (Clotting)",
            "कमी: अत्यधिक रक्तस्राव / हेमोफिलिया",
          ],
        ],
        "मानव रक्त कोषहरूको तालिका",
      ),
      p(
        "मानिसमा **दोहोरो रक्तसञ्चार** हुन्छ: **पल्मोनरी सञ्चार** (मुटु $\\leftrightarrow$ फोक्सो, $O_2$ युक्त पार्न) र **सिस्टेमिक सञ्चार** (मुटु $\\leftrightarrow$ सम्पूर्ण शरीर)।",
      ),
      quickCheck(
        "अशुद्ध (Deoxygenated) रगत बोक्ने एकमात्र धमनी (Artery) कुन हो ?",
        [
          { id: "a", text: "महाधमनी (Aorta)" },
          { id: "b", text: "पल्मोनरी धमनी (Pulmonary Artery)" },
          { id: "c", text: "पल्मोनरी शिरा (Pulmonary Vein)" },
          { id: "d", text: "कोरोनरी धमनी (Coronary Artery)" },
        ],
        "b",
        "**पल्मोनरी धमनी** ले दायाँ निलयबाट अशुद्ध रगत फोक्सोमा पुर्‍याउँछ; पल्मोनरी शिराले चाहिँ शुद्ध रगत फोक्सोबाट मुटुमा ल्याउँछ।",
      ),
    ],
    lessonEn: [
      p(
        "Human blood consists of $55\\%$ **plasma** and $45\\%$ **blood corpuscles**, pumped through a closed **double circulatory system**:",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Right Ventricle", detail: "Deoxygenated via Pulmonary Artery", tone: "neutral" },
            { label: "Lungs", detail: "Gas exchange: drops CO₂, picks O₂", tone: "success" },
            { label: "Left Atrium/Ventricle", detail: "Pulmonary Vein → Aorta", tone: "primary" },
            { label: "Body Tissues", detail: "O₂ delivered → Vena Cava return", tone: "warning" },
          ],
        },
        "Double Circulation Pathway (Pulmonary + Systemic)",
        "Blood visits the heart twice per full circuit, keeping oxygenated and deoxygenated blood separate.",
      ),
      table(
        ["Blood Cell", "Lifespan & Nucleus", "Primary Function", "Disorder on Imbalance"],
        [
          [
            "RBC (Erythrocytes)",
            "~120 days; no nucleus",
            "Haemoglobin transports $O_2$",
            "Low RBC/Hb $\\to$ Anaemia",
          ],
          [
            "WBC (Leukocytes)",
            "~7–14 days; nucleated",
            "Phagocytosis & antibody immunity",
            "Excessive abnormal WBC $\\to$ Leukaemia",
          ],
          [
            "Platelets",
            "~5–9 days; fragments",
            "Triggers fibrinogen clot formation",
            "Low platelets $\\to$ Prolonged bleeding",
          ],
        ],
        "Blood Corpuscles Comparison",
      ),
      quickCheck(
        "Which blood vessel is the sole **artery** carrying **deoxygenated** blood away from the heart?",
        [
          { id: "a", text: "Aorta" },
          { id: "b", text: "Pulmonary Artery" },
          { id: "c", text: "Pulmonary Vein" },
          { id: "d", text: "Superior Vena Cava" },
        ],
        "b",
        "The **Pulmonary Artery** carries deoxygenated blood from the right ventricle to the lungs.",
      ),
    ],
    noteNe: [
      p(
        "सामान्यतया **धमनी (Artery)** ले शुद्ध अक्सिजनयुक्त रगत र **शिरा (Vein)** ले अशुद्ध रगत बोक्छ, तर **पल्मोनरी धमनी** ले अशुद्ध र **पल्मोनरी शिरा** ले शुद्ध रगत बोक्छ।",
      ),
    ],
    noteEn: [
      p(
        "**Artery vs Vein exception:** All arteries carry oxygenated blood *except* the **Pulmonary Artery** (right ventricle $\\to$ lungs); all veins carry deoxygenated blood *except* the **Pulmonary Vein**.",
      ),
    ],
    exampleNe: [
      p("रातो रक्तकोषको कमी (Anaemia) हुँदा मान्छे किन छिट्टै थाक्छ ?"),
      step(1, "RBC भित्रको हेमोग्लोबिनले फोक्सोबाट कोषहरूमा अक्सिजन पुर्‍याउँछ।"),
      step(2, "कम RBC हुँदा कोषीय श्वासप्रश्वासबाट पर्याप्त ATP ऊर्जा नबन्ने हुँदा कमजोरी र श्वास बढ्ने लक्षण देखिन्छ।"),
    ],
    exampleEn: [
      p("Trace the blood flow path from the Right Ventricle back to the Left Ventricle."),
      step(
        1,
        "Right Ventricle $\\to$ Pulmonary Artery $\\to$ Lungs (gas exchange) $\\to$ Pulmonary Vein $\\to$ Left Auricle.",
      ),
      step(2, "Left Auricle $\\to$ Bicuspid (Mitral) Valve $\\to$ Left Ventricle (pumps to Aorta)."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("फोक्सोबाट अक्सिजनयुक्त शुद्ध रगत मुटुको बायाँ अलिन्द (Left Auricle) मा ल्याउने रक्तनली कुन हो ?")],
      en: [
        p("Which blood vessel carries oxygenated blood from the lungs into the left auricle of the heart?"),
      ],
      options: [
        opt("a", "पल्मोनरी धमनी (Pulmonary artery)", "Pulmonary artery"),
        opt("b", "पल्मोनरी शिरा (Pulmonary vein)", "Pulmonary vein"),
        opt("c", "महादामिनी (Aorta)", "Aorta"),
        opt("d", "सुपीरियर भेनाकाभा (Superior vena cava)", "Superior vena cava"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "पल्मोनरी धमनीले दायाँ निलयबाट अशुद्ध रगत फोक्सोमा लैजान्छ।",
            en: "The pulmonary artery carries deoxygenated blood from the heart to the lungs.",
          },
          c: {
            ne: "महाधमनीले बायाँ निलयबाट शरीरभरि रगत पठाउँछ।",
            en: "The aorta distributes blood from the left ventricle to the body.",
          },
          d: {
            ne: "भेनाकाभाले शरीरबाट अशुद्ध रगत दायाँ अलिन्दमा ल्याउँछ।",
            en: "Vena cava returns deoxygenated body blood to the right auricle.",
          },
        }),
        explanation: {
          ne: [p("पल्मोनरी शिरा मात्र यस्तो शिरा हो जसले फोक्सोबाट शुद्ध (अक्सिजनयुक्त) रगत बायाँ अलिन्दमा ल्याउँछ।")],
          en: [p("The pulmonary vein is the sole vein carrying oxygenated blood back to the left auricle.")],
        },
      },
    },
  },
  {
    parentCode: "sci-05-life-process",
    code: "sci-05-t2-blood-pressure-heart-valves",
    titleNe: "रक्तचाप, मुटुका भल्भ र युरिक एसिड / मधुमेह",
    titleEn: "Blood Pressure, Heart Valves & Metabolic Care",
    prefix: "SEE Science Unit 5: Blood Pressure & Valves",
    lessonNe: [
      p("मुटु खुम्चिँदा (Systole) र खुल्दा (Diastole) धमनीको भित्तामा पर्ने चाप नै **रक्तचाप (Blood Pressure)** हो:"),
      list([
        "**सामान्य रक्तचाप:** **$120/80\\text{ mmHg}$** ($120$ सिस्टोलिक / $80$ डायस्टोलिक), स्फिग्मोम्यानोमिटरले नापिन्छ।",
        "**उच्च रक्तचाप (Hypertension):** लगातार $\\ge 140/90\\text{ mmHg}$ (धेरै नुन, मोटोपन, तनाव प्रमुख कारण)।",
        "**मुटुका ४ भल्भ:** ट्राइकस्पिड (दायाँ अलिन्द–निलय), बाइकस्पिड/माइट्रल (बायाँ अलिन्द–निलय), र दुई सेमील्युनार भल्भ (रगत उल्टो बग्न नदिन)।",
      ]),
    ],
    lessonEn: [
      p(
        "Heart valves enforce **one-way blood flow**, while arterial pressure rises and falls with each cardiac cycle:",
      ),
      list([
        "**Normal Blood Pressure:** **$120/80\\text{ mmHg}$** (Systolic $120\\text{ mmHg}$ during ventricular contraction / Diastolic $80\\text{ mmHg}$ during relaxation), measured by a **sphygmomanometer**.",
        "**Heart Valves:** Tricuspid (RA $\\to$ RV), Bicuspid/Mitral (LA $\\to$ LV), Pulmonary & Aortic Semilunar valves prevent backflow.",
        "**Blood Glucose & Uric Acid:** Normal fasting glucose is $70–100\\text{ mg/dL}$ (diabetes when insulin is deficient); excess purines raise uric acid causing gout in joints.",
      ]),
    ],
    noteNe: [
      p(
        "मुटुको धड्कनमा आउने 'लब–डब' आवाज भल्भहरू बन्द हुँदा उत्पन्न हुन्छ; बायाँ निलयको भित्ता शरीरभरि रगत पठाउन सबैभन्दा बाक्लो हुन्छ।",
      ),
    ],
    noteEn: [
      p(
        "The Left Ventricle has the thickest muscular wall because it must pump blood through the aorta to the entire body rather than just to the lungs.",
      ),
    ],
    exampleNe: [
      p("एक व्यक्तिमा रक्तचाप $150/95\\text{ mmHg}$ देखियो। यसको अर्थ र नियन्त्रणका उपाय लेख्नुहोस्।"),
      step(
        1,
        "सिस्टोलिक ($150$) र डायस्टोलिक ($95$) दुवै सामान्य ($120/80$) भन्दा बढी भएकाले यो **उच्च रक्तचाप (Hypertension)** हो।",
      ),
      step(2, "नुन र चिल्लो घटाउने, नियमित व्यायाम गर्ने र चिकित्सकको सल्लाहमा उपचार गर्ने।"),
    ],
    exampleEn: [
      p("Differentiate between Haemophilia and Hypertension in SEE exams."),
      step(
        1,
        "**Haemophilia** is a sex-linked genetic disorder where clotting factors fail so small cuts bleed dangerously.",
      ),
      step(
        2,
        "**Hypertension** is persistently elevated arterial pressure ($\\ge 140/90\\text{ mmHg}$) raising stroke and heart attack risk.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("स्वस्थ वयस्क मानिसको सामान्य सिस्टोलिक (Systolic) रक्तचाप कति $\\text{mmHg}$ हुन्छ ?")],
      en: [p("What is the normal resting systolic blood pressure of a healthy adult (in $\\text{mmHg}$)?")],
      answer: {
        type: "numeric",
        value: 120,
        tolerance: 0,
        unit: "mmHg",
        explanation: {
          ne: [p("सामान्य रक्तचाप $120/80\\text{ mmHg}$ हुन्छ, जसमा सिस्टोलिक चाप $120\\text{ mmHg}$ हो।")],
          en: [p("Normal BP is $120/80\\text{ mmHg}$, where the top systolic value is $120\\text{ mmHg}$.")],
        },
      },
    },
  },

  // ── Unit 6: Nature & Environment ───────────────────────────────────────────
  {
    parentCode: "sci-06-nature-environment",
    code: "sci-06-t1-climate-change-greenhouse",
    titleNe: "हरितगृह प्रभाव र जलवायु परिवर्तन",
    titleEn: "Greenhouse Effect, Global Warming & Climate Change",
    prefix: "SEE Science Unit 6: Greenhouse Effect & Climate",
    lessonNe: [
      p(
        "वायुमण्डलमा रहेका **$CO_2, CH_4, N_2O, \\text{CFCs}$** र जलवाष्पले सूर्यको छोटो तरङ्ग प्रवेश गर्न दिई पृथ्वीबाट फर्कने लामो अवरक्त (Infrared) विकिरणलाई रोकेर पृथ्वी तातो राख्ने प्रक्रिया **हरितगृह प्रभाव (Greenhouse Effect)** हो।",
      ),
      list([
        "**अतिरिक्त हरितगृह ग्यास (अत्यधिक जीवाश्म इन्धन, वन फँडानी):** विश्वव्यापी उष्णता (Global warming) निम्त्याउँछ।",
        "**नेपालमा असर:** हिमताल विस्फोट (GLOF), हिमनदी पग्लने, अनियमित मनसुन, खडेरी र डेंगु/मलेरिया जस्ता रोग पहाडतिर सर्नु।",
      ]),
    ],
    lessonEn: [
      p(
        "Short-wavelength solar radiation warms Earth's surface, and greenhouse gases ($CO_2, CH_4, N_2O,$ water vapour, CFCs) trap outgoing **long-wavelength infrared heat**:",
      ),
      list([
        "**Natural vs Enhanced Effect:** Natural greenhouse trapping keeps Earth habitable ($\\approx 15^\\circ\\text{C}$ average instead of $-18^\\circ\\text{C}$); excess fossil-fuel $CO_2$ and methane cause **Global Warming**.",
        "**Impacts in Nepal:** Rapid Himalayan glacier retreat, Glacial Lake Outburst Floods (GLOFs), erratic monsoon floods/droughts, and upward shift of vector-borne diseases.",
      ]),
    ],
    noteNe: [
      p(
        "सूर्यबाट आउने पराबैंगनी (UV) किरण **ओजोन तह ($O_3$, स्ट्राटोस्फियर)** ले रोक्छ, हरितगृह प्रभावले होइन — यी दुई अवधारणा नझुक्किनुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Do not confuse **Ozone depletion** (increased UV rays due to CFCs in the stratosphere) with **Global warming** (trapped IR heat from $CO_2/CH_4$).",
      ),
    ],
    exampleNe: [
      p("हिमालय क्षेत्रमा हरितगृह प्रभाव न्यूनीकरणका ३ व्यावहारिक उपाय लेख्नुहोस्।"),
      step(1, "जीवाश्म इन्धन (डिजेल/कोइला) को सट्टा जलविद्युत, सौर्य ऊर्जा र विद्युतीय सवारी साधनको प्रयोग बढाउने।"),
      step(2, "सामुदायिक वन संरक्षण र वृक्षारोपणद्वारा कार्बन सोस्ने (Carbon sink) क्षमता बढाउने।"),
    ],
    exampleEn: [
      p("Explain why carbon dioxide ($CO_2$) is the top priority target in climate mitigation."),
      step(
        1,
        "Fossil-fuel combustion, cement production, and deforestation release billions of tonnes of $CO_2$ yearly.",
      ),
      step(
        2,
        "Each $CO_2$ molecule stays in the atmosphere for centuries, absorbing infrared radiation and steadily raising global temperature.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("पृथ्वीको वायुमण्डलमा तातोपन रोक्न हरितगृह ग्यासहरूले मुख्यतः कुन विकिरण सोस्छन् ?")],
      en: [p("Which type of radiation do greenhouse gases primarily absorb and trap in Earth's atmosphere?")],
      options: [
        opt("a", "पराबैंगनी (Ultraviolet) किरण", "Ultraviolet radiation"),
        opt("b", "लामो तरङ्गको अवरक्त (Infrared) विकिरण", "Long-wave infrared radiation"),
        opt("c", "एक्स–रे (X-rays)", "X-rays"),
        opt("d", "गामा विकिरण (Gamma rays)", "Gamma rays"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "UV किरण ओजोन तहले सोस्छ।", en: "Stratospheric ozone absorbs incoming UV radiation." },
          c: { ne: "एक्स–रे हरितगृह प्रभावको कारक होइन।", en: "X-rays do not drive the greenhouse effect." },
          d: {
            ne: "गामा विकिरण माथिल्लो वायुमण्डलमै रोकिन्छ।",
            en: "Gamma rays are absorbed in the upper atmosphere.",
          },
        }),
        explanation: {
          ne: [p("तातो पृथ्वीले उत्सर्जन गर्ने लामो तरङ्गको अवरक्त (Infrared) ताप हरितगृह ग्यासले रोक्छ।")],
          en: [p("Greenhouse gases absorb outgoing long-wavelength infrared heat radiated by Earth.")],
        },
      },
    },
  },
  {
    parentCode: "sci-06-nature-environment",
    code: "sci-06-t2-rare-plants-conservation",
    titleNe: "नेपालका लोपोन्मुख जडीबुटी र वन्यजन्तु संरक्षण",
    titleEn: "Rare Medicinal Plants & Endangered Species of Nepal",
    prefix: "SEE Science Unit 6: Conservation & Herbs",
    lessonNe: [
      p(
        "नेपालमा जैविक विविधता र परम्परागत आयुर्वेदिक जडीबुटी संरक्षणका लागि **स्व–स्थान (In-situ)** (राष्ट्रिय निकुञ्ज, संरक्षण क्षेत्र) र **पर–स्थान (Ex-situ)** (वनस्पति उद्यान, चिडियाखाना) विधि अपनाइन्छ:",
      ),
      table(
        ["प्रजाति / जडीबुटी", "वैज्ञानिक नाम / क्षेत्र", "उपयोग / संरक्षण स्थिति"],
        [
          [
            "यार्सागुम्बा (Yarsagumba)",
            "*Ophiocordyceps sinensis* (उच्च हिमाली)",
            "टोनिक र प्रतिरोधात्मक औषधि; अत्यधिक सङ्कलनले जोखिम",
          ],
          [
            "पाँचऔँले र सर्पगन्धा",
            "*Dactylorhiza* / *Rauvolfia serpentina*",
            "घाउ र उच्च रक्तचापको औषधि; सङ्कटापन्न जडीबुटी",
          ],
          [
            "एकसिङ्गे गैंडा र पाटे बाघ",
            "चितवन / बर्दिया तराई क्षेत्र",
            "बासस्थान संरक्षण र चोरीसिकारी नियन्त्रणले संख्या वृद्धि",
          ],
          [
            "हाब्रे (Red Panda) र हिउँचितुवा",
            "लाङटाङ / सगरमाथा / शे–फोक्सुण्डो",
            "संरक्षित स्तनधारी; निगालो वन र हिमाली पारिस्थितिकी सूचक",
          ],
        ],
        "नेपालका प्रमुख जडीबुटी र संरक्षित वन्यजन्तु",
      ),
    ],
    lessonEn: [
      p(
        "Nepal safeguards rare biodiversity through **in-situ conservation** (12 National Parks, 6 Conservation Areas) and **ex-situ conservation** (Botanical Gardens, Central Zoo):",
      ),
      table(
        ["Species / Medicinal Herb", "Habitat Belt", "Importance & Status"],
        [
          [
            "Yarsagumba (*Ophiocordyceps*)",
            "Alpine meadows ($3500–5000\\text{ m}$)",
            "High-value tonic; vulnerable to over-harvesting",
          ],
          [
            "Sarpagandha (*Rauvolfia serpentina*)",
            "Terai & Siwalik forests",
            "Yields reserpine for hypertension; endangered herb",
          ],
          [
            "Yew / *Taxus wallichiana* (Lauth salla)",
            "Temperate forests",
            "Source of taxol (anti-cancer); CITES-listed",
          ],
          [
            "One-horned Rhino & Bengal Tiger",
            "Chitwan / Bardiya National Parks",
            "Flagship protected mammals recovering under anti-poaching patrols",
          ],
        ],
        "Nepal Conservation & Medicinal Flora Highlights",
      ),
    ],
    noteNe: [
      p(
        "**लौठ सल्ला (Taxus):** क्यान्सर विरुद्धको औषधि 'ट्याक्सोल' बनाउन प्रयोग हुन्छ। **घ्यु कुमारी र तुलसी:** घरआँगनमै पाइने महत्त्वपूर्ण औषधीय वनस्पति हुन्।",
      ),
    ],
    noteEn: [
      p(
        "Remember the two conservation modes: **In-situ** protects organisms inside their natural ecosystem (National Parks), while **Ex-situ** preserves them outside (Seed banks, Zoos, Botanical Gardens).",
      ),
    ],
    exampleNe: [
      p("जडीबुटी दिगो रूपमा सङ्कलन गर्ने २ नियम बताउनुहोस्।"),
      step(1, "सम्पूर्ण बिरुवा जरासहित नउखेली पाकेको भाग वा आवश्यक पात–डाँठ मात्र टिप्ने।"),
      step(2, "बीउ छरेर पुनरुत्पादन (Regeneration) सुनिश्चित गर्न केही स्वस्थ बिरुवा क्षेत्रमै छोड्ने।"),
    ],
    exampleEn: [
      p("Give two examples each of In-situ and Ex-situ conservation in Nepal."),
      step(1, "**In-situ:** Chitwan National Park, Annapurna Conservation Area (ACA)."),
      step(2, "**Ex-situ:** National Botanical Garden (Godawari), Central Zoo (Jawalakhel)."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("उच्च रक्तचाप (High blood pressure) को औषधि बनाउन प्रयोग हुने नेपालको सङ्कटापन्न जडीबुटी कुन हो ?")],
      en: [
        p(
          "Which endangered medicinal plant of Nepal yields alkaloids used to treat high blood pressure (hypertension)?",
        ),
      ],
      options: [
        opt("a", "सर्पगन्धा (*Rauvolfia serpentina*)", "Sarpagandha (Rauvolfia serpentina)"),
        opt("b", "तितेपाती (*Artemisia*)", "Titepati (Mugwort)"),
        opt("c", "घ्युकुमारी (*Aloe vera*)", "Aloe vera"),
        opt("d", "अमला (*Phyllanthus emblica*)", "Amla"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "तितेपाती कीटनाशक र घाउमा प्रयोग हुन्छ।",
            en: "Mugwort is used mainly as an antiseptic/insecticide.",
          },
          c: {
            ne: "घ्युकुमारी छाला पोल्दा र पाचनमा प्रयोग हुन्छ।",
            en: "Aloe vera is used for burns and skincare.",
          },
          d: { ne: "अमला भिटामिन C को स्रोत हो।", en: "Amla is mainly a Vitamin C tonic." },
        }),
        explanation: {
          ne: [p("सर्पगन्धाको जरामा पाइने 'रेसरपिन' (Reserpine) तत्व उच्च रक्तचापको औषधिमा प्रयोग हुन्छ।")],
          en: [p("*Rauvolfia serpentina* (Sarpagandha) roots yield reserpine, used against hypertension.")],
        },
      },
    },
  },
];

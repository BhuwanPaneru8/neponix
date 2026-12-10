import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

/**
 * Wave 37 NEB Class 11 Bio/CS/Accountancy/Economics Bank (32 bilingual Medium/Hard MCQs).
 * Distribution: 8 Bio, 8 CS, 8 Account, 8 Economics | 4 Easy, 14 Medium, 14 Hard | 8a/8b/8c/8d.
 */
export const WAVE37_NEB11_QUESTIONS: BankQuestionSpec[] = [
  // ── Biology: Botany (c11-bio-botany, 1–4: a,b,c,d) ─────────────────────────────────────
  {
    nodeCode: "c11-bio-botany",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #1 — Binomial nomenclature author format",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "biology", "botany", "taxonomy"],
    ne: "द्विनाम नामकरण प्रणाली (Binomial Nomenclature) अनुसार *Mangifera indica* Linn. मा 'Linn.' ले के जनाउँछ ?",
    en: "In the scientific name *Mangifera indica* Linn., what does 'Linn.' signify under binomial nomenclature?",
    options: [
      optText(
        "a",
        "यो नाम सर्वप्रथम प्रकाशित गर्ने वैज्ञानिक लिनियसको संक्षिप्त नाम",
        "Carolus Linnaeus, the taxonomist who first validly published the name",
      ),
      optText("b", "आँपको स्थानीय नेपाली जातको नाम", "The local Nepalese cultivar variety"),
      optText("c", "फूल फुल्ने मौसमको सङ्केत", "The tropical flowering season"),
      optText("d", "बिरुवाको क्रोमोजोम सङ्ख्या", "The diploid chromosome count"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "प्रजाति र उपजाति इटालिकमा लेखिन्छन्; 'Linn.' लेखकको उद्धरण हो।",
        en: "Cultivars are not italicized Latin author abbreviations.",
      },
      c: { ne: "वर्गीकरण नामकरणमा मौसम उल्लेख गरिँदैन।", en: "Binomial names do not encode harvest seasons." },
      d: {
        ne: "क्रोमोजोम संख्या नामको पछाडि लेखिँदैन।",
        en: "Chromosome counts are cytogenetic data, not author citations.",
      },
    },
    explanation: {
      ne: "ICBN नियमअनुसार द्विनाम (*Genus species*) पछाडि रोमन लिपिमा वैज्ञानिक (Carolus Linnaeus) को संक्षिप्त नाम राखिन्छ।",
      en: "International Code conventions cite the original publishing author in upright Roman text after *Genus species*.",
    },
  },
  {
    nodeCode: "c11-bio-botany",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #2 — Crossing over stage in meiosis I",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "biology", "cell-division"],
    ne: "मियोसिस I को प्रोफेज I अन्तर्गत कुन उप–चरणमा समजात क्रोमोजोमबिच **क्रसिङ ओभर (Crossing Over)** सम्पन्न हुन्छ ?",
    en: "During which sub-stage of Prophase I in meiosis does **crossing over** between non-sister chromatids occur?",
    options: [
      optText("a", "लेप्टोटिन (Leptotene)", "Leptotene"),
      optText("b", "प्याकिटिन (Pachytene)", "Pachytene"),
      optText("c", "जायगोटिन (Zygotene)", "Zygotene"),
      optText("d", "डायाकाइनेसिस (Diakinesis)", "Diakinesis"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "लेप्टोटिनमा क्रोमोजोम पातला धागोजस्तै संकुचन हुन्छन्।",
        en: "Leptotene initiates chromosome condensation.",
      },
      c: {
        ne: "जायगोटिनमा समजात जोडीको सिनेप्सिस (Synapsis) हुन्छ।",
        en: "Zygotene accomplishes homologous pairing (synapsis).",
      },
      d: {
        ne: "डायाकाइनेसिसमा टर्मिनलाइजेसन भई न्युक्लियर झिल्ली बिलीन हुन्छ।",
        en: "Diakinesis completes terminalisation before metaphase I.",
      },
    },
    explanation: {
      ne: "सिनेप्सिस (Zygotene) पछि **प्याकिटिन (Pachytene)** चरणमा रिकम्बिनेज इन्जाइमको मद्दतले जीन साटासाट (Crossing Over) हुन्छ।",
      en: "Homologous non-sister chromatids exchange genetic segments via recombinase during **Pachytene**, creating variation.",
    },
  },
  {
    nodeCode: "c11-bio-botany",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #3 — Bryophyte protonema & dominant phase",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "biology", "bryophytes"],
    ne: "ब्रायोफाइटा (*Funaria* मोस) को जीवनचक्रमा **प्रभुत्वशाली र स्वतन्त्र प्रकाश–संश्लेषक अवस्था** कुन हो ?",
    en: "In the life cycle of a moss (*Funaria*, Bryophyta), which generation forms the **dominant, photosynthetic plant body**?",
    options: [
      optText("a", "डिप्लोइड स्पोरोफाइट", "Diploid sporophyte"),
      optText("b", "प्रारम्भिक युग्मनज", "Zygote alone"),
      optText("c", "ह्याप्लोइड ग्यामेटोफाइट (Gametophyte)", "Haploid gametophyte"),
      optText("d", "मेगास्पोरोजियम", "Megasporangium"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "मोसको स्पोरोफाइट (Foot, Seta, Capsule) पोषणका लागि ग्यामेटोफाइटमा आश्रित हुन्छ।",
        en: "The moss sporophyte remains attached to and dependent upon the gametophyte.",
      },
      b: {
        ne: "युग्मनज एककोषीय डिप्लोइड अवस्था मात्र हो।",
        en: "The zygote develops into the short-lived sporophyte.",
      },
      d: {
        ne: "ब्रायोफाइटा होमोस्पोरस हुन्छन्, अलग मेगास्पोरोजियम हुँदैन।",
        en: "Mosses lack heterosporous megasporangia.",
      },
    },
    explanation: {
      ne: "थ्यालोफाइटा र ब्रायोफाइटामा **ह्याप्लोइड ग्यामेटोफाइट ($n$)** मुख्य हरियो बोट हुन्छ भने स्पोरोफाइट आश्रित रहन्छ।",
      en: "Unlike vascular plants, bryophytes exhibit a dominant haploid **gametophyte ($n$)** that nurtures the attached sporophyte ($2n$).",
    },
  },
  {
    nodeCode: "c11-bio-botany",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #4 — Nitrogen fixation enzyme and leghaemoglobin",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "biology", "ecology", "monera"],
    ne: "कोसेबालीको जराको गाँठोमा *Rhizobium* ब्याक्टेरियाले **नाइट्रोजिनेज इन्जाइम** जोगाउन कुन अक्सिजन–अवशोषक पिग्मेन्टको सहारा लिन्छ ?",
    en: "Inside legume root nodules, which pigment shields *Rhizobium*'s oxygen-sensitive **nitrogenase enzyme** during nitrogen fixation?",
    options: [
      optText("a", "क्लोरोफिल–a", "Chlorophyll-a"),
      optText("b", "फाइकोसाइनिन", "Phycocyanin"),
      optText("c", "क्यारोटिनोइड", "Carotenoid"),
      optText("d", "लेगहिमोग्लोबिन (Leghaemoglobin)", "Leghaemoglobin"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "क्लोरोफिल हरियो पातमा प्रकाश अवशोषणका लागि हुन्छ, जराको गाँठोमा होइन।",
        en: "Chlorophyll harvests light in shoots, not anaerobic root nodules.",
      },
      b: {
        ne: "फाइकोसाइनिन साइनोब्याक्टेरियाको नीलो रङ्गकण हो।",
        en: "Phycocyanin is a cyanobacterial accessory pigment.",
      },
      c: {
        ne: "क्यारोटिनोइड फलफूल/पातको पहेँलो–सुन्तला रङ्गकण हो।",
        en: "Carotenoids function in photoprotection and plastids.",
      },
    },
    explanation: {
      ne: "गुलाबी रङ्गको **लेगहिमोग्लोबिन** अक्सिजन संवाहक (O₂ scavenger) बनेर अक्सिजनविहीन अवस्था राखी नाइट्रोजिनेज सक्रिय बनाउँछ।",
      en: "Pink **leghaemoglobin** scavenges free oxygen inside nodules, preserving anaerobic conditions for **nitrogenase** activity.",
    },
  },

  // ── Biology: Zoology (c11-bio-zoology, 5–8: b,c,d,a) ──────────────────────────────────
  {
    nodeCode: "c11-bio-zoology",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #5 — Flame cells in Platyhelminthes",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "biology", "zoology", "animalia"],
    ne: "चेप्टे जुका (Platyhelminthes) वर्गका जीवहरूमा **उत्सर्जन र परासरण नियमन (Excretion & Osmoregulation)** गर्ने विशेष कोष कुन हो ?",
    en: "Which specialized excretory and osmoregulatory structures are characteristic of **Platyhelminthes** (flatworms)?",
    options: [
      optText("a", "माल्पिजियन नलिका (Malpighian tubules)", "Malpighian tubules"),
      optText("b", "ज्वाला कोष / प्रोटोनेफ्रिडिया (Flame cells)", "Flame cells (protonephridia)"),
      optText("c", "हरित ग्रन्थि (Green glands)", "Antennal / Green glands"),
      optText("d", "बोजनस अङ्ग (Organ of Bojanus)", "Organ of Bojanus"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "माल्पिजियन नलिका कीट (Arthropoda) वर्गको उत्सर्जन अङ्ग हो।",
        en: "Malpighian tubules are excretory organs of insects.",
      },
      c: {
        ne: "हरित ग्रन्थि झिङ्गेमाछा (Crustacea) मा पाइन्छ।",
        en: "Green glands belong to crustaceans such as prawns.",
      },
      d: {
        ne: "बोजनस अङ्ग मोलस्का (Mollusca) मा पाइन्छ।",
        en: "Organ of Bojanus is excretory in bivalve molluscs.",
      },
    },
    explanation: {
      ne: "चेप्टे जुकामा झिल्मिल हल्लिने सिलियायुक्त **फ्लेम सेल (Flame cells)** ले उत्सर्जन र पानी सन्तुलन गर्छन्।",
      en: "Ciliated **flame cells (solenocytes / protonephridia)** drive waste fluid outward in flatworms like *Planaria* and *Taenia*.",
    },
  },
  {
    nodeCode: "c11-bio-zoology",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #6 — Earthworm typhlosole function",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "biology", "zoology", "earthworm"],
    ne: "गँड्यौला (*Pheretima posthuma*) को आन्द्राको २६औँ खण्डपछि पाइने **टाइफ्लोसोल (Typhlosole)** को मुख्य कार्य के हो ?",
    en: "What is the primary adaptive function of the intestinal **typhlosole** starting behind segment 26 in an earthworm (*Pheretima*)?",
    options: [
      optText("a", "कैलकेरियस कोषबाट रगत पम्प गर्नु", "Pumping blood through dorsal vessels"),
      optText("b", "काइटिनको खोल बनाउनु", "Secreting the outer cuticle layer"),
      optText(
        "c",
        "आन्द्रामा पाचन रित्तिएपछि अवशोषण सतह क्षेत्रफल धेरै बढाउनु",
        "Greatly increasing the effective surface area for nutrient absorption",
      ),
      optText("d", "प्रजननका बेला शुक्रकीट भण्डारण गर्नु", "Storing spermatozoa during copulation"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "पृष्ठीय रक्तनली र पार्श्व मुटुहरूले रगत पम्प गर्छन्।",
        en: "Lateral hearts and dorsal vessels propel blood.",
      },
      b: { ne: "एपिडर्मिसले बाहिरी क्युटिकल स्राव गर्छ।", en: "Epidermal cells secrete the thin cuticle." },
      d: {
        ne: "स्पर्माथेका (Spermathecae) ले शुक्रकीट भण्डारण गर्छ।",
        en: "Spermathecae store spermatozoa in segments 6–9.",
      },
    },
    explanation: {
      ne: "पृष्ठीय भित्ता भित्रतिर दोब्रिएको **टाइफ्लोसोल** ले पचेको खानाको अवशोषण क्षेत्रफल कैयौँ गुणा बढाउँछ।",
      en: "The median dorsal infolding (**typhlosole**) in segments 27+ boosts digestive absorption efficiency in *Pheretima*.",
    },
  },
  {
    nodeCode: "c11-bio-zoology",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #7 — Frog 3-chambered heart mixing mechanism",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "biology", "zoology", "frog"],
    ne: "भ्यागुता (*Rana tigrina*) को तीन–कक्षीय मुटुमा एकमात्र **भेन्ट्रिकल (Ventricle)** हुँदा पनि शुद्ध र अशुद्ध रगत पूर्णतया नमिसिन कुन संरचनाले मद्दत गर्छ ?",
    en: "In the 3-chambered heart of a frog (*Rana tigrina*), which structure inside the **truncus arteriosus** directs oxygenated and deoxygenated streams selectively?",
    options: [
      optText("a", "बाइकस्पिड भल्भमात्र", "Only the left bicuspid valve"),
      optText("b", "फोसा ओभालिस", "Fossa ovalis"),
      optText("c", "सिनो–एट्रियल नोडमात्र", "Sino-atrial pacemaker node alone"),
      optText(
        "d",
        "स्पाइरल भल्भ (Spiral Valve) र भेन्ट्रिकलका स्पन्जी खाल्टाहरू",
        "Spiral valve along with spongy ventricular trabeculae",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "एट्रियो–भेन्ट्रिकुलर भल्भले रगत पछाडि फर्कन रोक्छ तर ट्रङ्कस नलीमा दिशा दिँदैन।",
        en: "AV valves prevent backflow, whereas aortic arch sorting occurs downstream.",
      },
      b: {
        ne: "फोसा ओभालिस स्तनधारीको इन्टरएट्रियल सेप्टममा हुन्छ।",
        en: "Fossa ovalis is a mammalian fetal remnant.",
      },
      c: {
        ne: "SA नोडले धड्कनको विद्युतीय संकेत सुरु गर्छ।",
        en: "The pacemaker initiates contraction, not blood separation.",
      },
    },
    explanation: {
      ne: "स्पन्जी ट्राबिकुली र **ट्रङ्कस आर्टेरियोससको स्पाइरल भल्भ** ले अशुद्ध रगत पल्मोक्युटेनियस आर्च र शुद्ध रगत सिस्टेमिक/क्यारोटिड आर्चतर्फ मोड्दछन्।",
      en: "Trabeculae and the **spiral valve** inside the truncus arteriosus route deoxygenated flow to skin/lungs and oxygenated blood to body/head.",
    },
  },
  {
    nodeCode: "c11-bio-zoology",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #8 — Endemic Himalayan red panda conservation status",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "biology", "zoology", "conservation"],
    ne: "नेपालको लाङटाङ, कञ्चनजङ्घा र ढोरपाटन क्षेत्रमा पाइने **रातो पाण्डा (Red Panda / *Ailurus fulgens*)** को मुख्य आहारा र IUCN संरक्षण श्रेणी क्रमशः के हुन् ?",
    en: "What are the primary diet and IUCN conservation status of the **Red Panda** (*Ailurus fulgens*) found in Nepal's Langtang and Kanchenjunga regions?",
    options: [
      optText("a", "बाँस/निगालोका पात र संकटापन्न (Endangered)", "Bamboo/ringal shoots and Endangered"),
      optText("b", "समुद्री माछा र कम चिन्ताजनक (Least Concern)", "Marine fish and Least Concern"),
      optText("c", "केवल सिनो मासु र लोपोन्मुख (Extinct)", "Carrion meat and Extinct"),
      optText("d", "मरुभूमि सिउँडी र असुरक्षित होइन", "Desert cacti and Data Deficient"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "रातो पाण्डा उच्च पहाडी निगालो वनमा बस्ने शाकाहारी/सर्वाहारी र संकटापन्न प्राणी हो।",
        en: "Red pandas inhabit temperate bamboo forests, not marine coasts.",
      },
      c: { ne: "यो जीवित तर संकटापन्न स्तनधारी हो।", en: "*Ailurus fulgens* is Endangered, not extinct." },
      d: {
        ne: "नेपालका २२००–४८०० मि. उचाइका वन यसका वासस्थान हुन्।",
        en: "It lives in temperate Himalayan bamboo forests.",
      },
    },
    explanation: {
      ne: "**रातो पाण्डा (*Ailurus fulgens*)** बाँस/निगालोमा निर्भर रहन्छ र नेपालको राष्ट्रिय निकुञ्ज ऐन तथा IUCN अनुसार **Endangered** श्रेणीमा संरक्षित छ।",
      en: "*Ailurus fulgens* feeds overwhelmingly on temperate Himalayan bamboo and is listed as **Endangered** on the IUCN Red List.",
    },
  },

  // ── Computer Science (c11-comp-system-logic & c11-comp-c-web, 9–16: c,d,a,b,d,a,b,c) ──
  {
    nodeCode: "c11-comp-system-logic",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #9 — 2's complement representation of -45",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "cs", "number-system", "binary"],
    ne: "८–बिट साइनड पद्धतिमा **$-45$** को **2's Complement बाइनरी रूप** कति हुन्छ ?",
    en: "What is the **8-bit 2's complement** binary representation of the signed decimal integer **$-45$**?",
    options: [
      optText("a", "`00101101`", "`00101101`"),
      optText("b", "`11010010`", "`11010010`"),
      optText("c", "`11010011`", "`11010011`"),
      optText("d", "`10101101`", "`10101101`"),
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "`00101101` सकारात्मक $+45$ हो।", en: "`00101101` equals $+45$." },
      b: {
        ne: "`11010010` 1's Complement हो; 1 थप्न बाँकी छ।",
        en: "`11010010` is 1's complement before adding 1.",
      },
      d: { ne: "`10101101` Sign-Magnitude रूप हो।", en: "`10101101` is sign-magnitude notation." },
    },
    explanation: {
      ne: "$45_{10} = 00101101_2$ → 1's comp $= 11010010$ → $+1 = \\mathbf{11010011}$।",
      en: "$+45 = 00101101$ → invert bits ($11010010$) → add $1$ → **$11010011$**.",
    },
  },
  {
    nodeCode: "c11-comp-system-logic",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #10 — De Morgan's Law in Boolean algebra",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "cs", "boolean-logic"],
    ne: "बुलियन बीजगणितमा डि मोर्गनको नियम (De Morgan's Theorem) अनुसार **$\\overline{A + \\overline{B}}$** कसको बराबर हुन्छ ?",
    en: "Applying De Morgan's Laws, which expression equals **$\\overline{A + \\overline{B}}$**?",
    options: [
      optText("a", "$A \\cdot B$", "$A \\cdot B$"),
      optText("b", "$\\overline{A} + B$", "$\\overline{A} + B$"),
      optText("c", "$\\overline{A} \\cdot \\overline{B}$", "$\\overline{A} \\cdot \\overline{B}$"),
      optText("d", "$\\overline{A} \\cdot B$", "$\\overline{A} \\cdot B$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "पहिलो चरणमा OR लाई AND मा बदल्दा $A$ माथि पनि कम्प्लिमेन्ट आउँछ।",
        en: "Applying complement turns $A$ into $\\overline{A}$.",
      },
      b: { ne: "चिह्न $+$ गुणन $\\cdot$ मा परिवर्तन हुनुपर्छ।", en: "OR flips to AND under De Morgan's theorem." },
      c: {
        ne: "$\\overline{\\overline{B}}$ सरल भई $B$ बन्छ।",
        en: "Double negation yields $\\overline{\\overline{B}} = B$.",
      },
    },
    explanation: {
      ne: "$\\overline{A + \\overline{B}} = \\overline{A} \\cdot \\overline{\\overline{B}} = \\overline{A} \\cdot B$।",
      en: "By De Morgan's first law and involution, $\\overline{A + \\overline{B}} = \\overline{A} \\cdot \\overline{\\overline{B}} = \\mathbf{\\overline{A} \\cdot B}$.",
    },
  },
  {
    nodeCode: "c11-comp-system-logic",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #11 — Virtual memory thrashing phenomenon",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "cs", "operating-system"],
    ne: "अपरेटिङ सिस्टममा CPU वास्तविक कार्य गर्नुभन्दा **RAM र डिस्कबिच लगातार पेज स्व्यापिङ (Page Swapping) मै व्यस्त हुँदा प्रणाली अत्यधिक सुस्त हुने** अवस्थालाई के भनिन्छ ?",
    en: "In an operating system, what condition occurs when excessive **page swapping between RAM and disk** leaves the CPU almost zero time for real execution?",
    options: [
      optText("a", "थ्र्यासिङ (Thrashing)", "Thrashing"),
      optText("b", "बफरिङ (Buffering)", "Buffering"),
      optText("c", "स्पुलिङ (Spooling)", "Spooling"),
      optText("d", "कम्पाइलिङ (Compiling)", "Compiling"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "बफरिङ गति भिन्नता मिलाउन अस्थायी मेमोरी प्रयोग गर्ने विधि हो।",
        en: "Buffering temporarily holds data to smooth I/O speed differences.",
      },
      c: {
        ne: "स्पुलिङ प्रिन्टर जस्ता ढिला यन्त्रका लागि कतार बनाउने प्रक्रिया हो।",
        en: "Spooling queues slow peripheral jobs like printing.",
      },
      d: {
        ne: "कम्पाइलिङ स्रोत कोडलाई मेसिन कोडमा अनुवाद गर्ने कार्य हो।",
        en: "Compiling translates high-level source code to machine code.",
      },
    },
    explanation: {
      ne: "धेरै प्रक्रिया एकैचोटि चल्दा पेज फल्ट अत्यधिक भई सिस्टम पर्फर्मेन्स झर्नुलाई **Thrashing** भनिन्छ।",
      en: "**Thrashing** happens when working sets exceed physical RAM frames, causing continuous disk paging and collapsing CPU throughput.",
    },
  },
  {
    nodeCode: "c11-comp-system-logic",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #12 — Universal gates equivalence",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "cs", "logic-gates"],
    ne: "**XOR गेट ($A \\oplus B$)** निर्माण गर्न न्यूनतम कतिवटा **दुई–इनपुट NAND गेटहरू** आवश्यक पर्दछन् ?",
    en: "What is the minimum number of **2-input NAND gates** needed to construct a 2-input **XOR** gate ($A \\oplus B$)?",
    options: [
      optText("a", "२ वटा", "2 gates"),
      optText("b", "४ वटा", "4 gates"),
      optText("c", "३ वटा", "3 gates"),
      optText("d", "६ वटा", "6 gates"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "२ NAND गेटले AND वा OR सम्भव हुँदैन; कम्तीमा २ त AND का लागि मात्र लाग्छन्।",
        en: "2 NAND gates cannot construct an XOR gate.",
      },
      c: { ne: "३ NAND गेटले २–इनपुट OR गेट बनाउँछ, XOR होइन।", en: "3 NAND gates implement a 2-input OR gate." },
      d: {
        ne: "६ होइन, ४ वटा मानक दोस्रो–स्तर NAND संरचनाबाट XOR बन्छ।",
        en: "Only 4 NAND gates are required (though unoptimized SOP uses more).",
      },
    },
    explanation: {
      ne: "$A \\oplus B = \\overline{\\overline{A \\cdot \\overline{A\\cdot B}} \\cdot \\overline{B \\cdot \\overline{A\\cdot B}}}$ मा ठीक **४ वटा NAND गेट** लाग्दछन्।",
      en: "Sharing the middle term $\\overline{A \\cdot B}$ across two branches yields XOR using **4 NAND gates**.",
    },
  },
  {
    nodeCode: "c11-comp-c-web",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #13 — C post-increment operator evaluation",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "cs", "c-programming"],
    ne: "C कोड खण्डमा `int a = 5, b; b = a++ + 10;` कार्यान्वयन भएपछि `a` र `b` को मान क्रमशः कति हुन्छ ?",
    en: "After executing the C statements `int a = 5, b; b = a++ + 10;`, what are the resulting values of `a` and `b`?",
    options: [
      optText("a", "`a = 6, b = 16`", "`a = 6, b = 16`"),
      optText("b", "`a = 5, b = 15`", "`a = 5, b = 15`"),
      optText("c", "`a = 5, b = 16`", "`a = 5, b = 16`"),
      optText("d", "`a = 6, b = 15`", "`a = 6, b = 15`"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "प्रि–इन्क्रिमेन्ट `++a` भएको भए मात्र `b = 16` हुन्थ्यो।",
        en: "`b = 16` would occur with pre-increment `++a`.",
      },
      b: {
        ne: "`a++` ले पछि `a` को मान बढाएर `6` बनाउँछ।",
        en: "Postfix increment still increments `a` to `6` after evaluation.",
      },
      c: {
        ne: "`b` ले पुरानो मान `5 + 10 = 15` पाउँछ र `a` `6` हुन्छ।",
        en: "`b` receives `5 + 10 = 15`, while `a` becomes `6`.",
      },
    },
    explanation: {
      ne: "पोस्ट–इन्क्रिमेन्ट (`a++`) ले पहिले हालको मान `5` अभिव्यक्तिमा दिन्छ (`b = 15`) र लगत्तै `a` लाई `6` बनाउँछ।",
      en: "Post-increment `a++` supplies the original value `5` to compute `b = 15`, then increments `a` to `6`.",
    },
  },
  {
    nodeCode: "c11-comp-c-web",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #14 — CSS box-sizing border-box behavior",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "cs", "web", "css"],
    ne: "CSS मा `box-sizing: border-box;` सेट गर्दा `width: 200px; padding: 20px; border: 5px solid;` दिइएको तत्वको कुल बाहिरी चौडाइ कति हुन्छ ?",
    en: "With CSS `box-sizing: border-box;`, what is the total rendered outer width of a box styled `width: 200px; padding: 20px; border: 5px solid;`?",
    options: [
      optText("a", "`200px`", "`200px`"),
      optText("b", "`250px`", "`250px`"),
      optText("c", "`240px`", "`240px`"),
      optText("d", "`150px`", "`150px`"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`250px` (`200 + 2×20 + 2×5`) डिफल्ट `content-box` मा मात्र हुन्छ।",
        en: "`250px` happens under `content-box`, not `border-box`.",
      },
      c: {
        ne: "बर्डर र प्याडिङ दुवै `200px` भित्रै समायोजित हुन्छन्।",
        en: "Both border and padding sit inside the declared width.",
      },
      d: {
        ne: "कुल बाहिरी चौडाइ तोकिएकै `200px` रहन्छ (`150px` भित्री कन्टेन्ट चौडाइ मात्र हो)।",
        en: "`150px` is the inner content width; total rendered box width stays `200px`.",
      },
    },
    explanation: {
      ne: "`border-box` ले `padding` र `border` दुवैलाई निर्दिष्ट `width: 200px` भित्रै समेट्छ।",
      en: "`box-sizing: border-box` includes padding and border inside the specified `200px` width rather than adding outward.",
    },
  },
  {
    nodeCode: "c11-comp-c-web",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #15 — HTML semantic accessibility landmarks",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "cs", "html5", "web"],
    ne: "HTML5 मा स्क्रिन–रिडर र सर्च इन्जिनका लागि पृष्ठको मुख्य शीर्ष–नेभिगेसन मेनु समेट्न सबैभन्दा उपयुक्त **सिमान्टिक ट्याग** कुन हो ?",
    en: "Which HTML5 **semantic landmark element** should wrap a webpage's primary navigation links for accessibility and SEO?",
    options: [
      optText("a", '`<div class="menu">`', '`<div class="menu">`'),
      optText("b", "`<nav>`", "`<nav>`"),
      optText("c", "`<span>`", "`<span>`"),
      optText("d", "`<table>`", "`<table>`"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`<div>` गैर–सिमान्टिक कन्टेनर हो; स्क्रिन–रिडरले नेभिगेसनको अर्थ पाउँदैन।",
        en: "`<div>` carries no semantic landmark role for assistive tools.",
      },
      c: { ne: "`<span>` इनलाइन टेक्स्ट र्‍यापर हो।", en: "`<span>` is an inline non-semantic wrapper." },
      d: {
        ne: "`<table>` डेटा तालिकाका लागि हो, मेनु लेआउटका लागि होइन।",
        en: "Using `<table>` for layout harms screen readers.",
      },
    },
    explanation: {
      ne: "`<nav>` ट्यागले प्रमुख नेभिगेसन लिंकहरू स्पष्ट पहिचान गराई किबोर्ड तथा स्क्रिन–रिडर नेभिगेसन सहज बनाउँछ।",
      en: "`<nav>` marks major navigation blocks natively for assistive technologies and web crawlers.",
    },
  },
  {
    nodeCode: "c11-comp-c-web",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #16 — C break vs continue inside loop",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "cs", "c-programming"],
    ne: 'C लुप `for(int i=1; i<=5; i++) { if(i==3) continue; if(i==5) break; printf("%d ", i); }` को आउटपुट के हुन्छ ?',
    en: 'What is printed by the C loop: `for(int i=1; i<=5; i++) { if(i==3) continue; if(i==5) break; printf("%d ", i); }`?',
    options: [
      optText("a", "`1 2 3 4 5`", "`1 2 3 4 5`"),
      optText("b", "`1 2 3 4`", "`1 2 3 4`"),
      optText("c", "`1 2 4`", "`1 2 4`"),
      optText("d", "`1 2`", "`1 2`"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`i==3` मा `continue` ले छाड्छ र `i==5` मा `break` ले लुप रोक्छ।",
        en: "`3` is skipped by `continue` and `5` terminates via `break`.",
      },
      b: { ne: "`i==3` प्रिन्ट हुँदैन।", en: "`3` is skipped by `continue`." },
      d: {
        ne: "`continue` ले `i=4` iteration जारी राख्छ।",
        en: "`continue` skips only iteration `3`, so `4` still prints.",
      },
    },
    explanation: {
      ne: "`i=1,2` प्रिन्ट हुन्छ, `i=3` मा `continue` ले `printf` छाड्छ, `i=4` प्रिन्ट हुन्छ, अनि `i=5` मा `break` ले लुप समाप्त गर्छ।",
      en: "`continue` skips printing at `i=3` while continuing to `i=4`; `break` terminates the loop immediately at `i=5`.",
    },
  },

  // ── Accountancy (c11-acc-principles & c11-acc-adjustments, 17–24: a,b,c,d,b,c,d,a) ─────
  {
    nodeCode: "c11-acc-principles",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #17 — Prudence / Conservatism accounting convention",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "accountancy", "gaap"],
    ne: "**अन्तिम मौज्दात (Closing Stock)** को लागत मूल्य रु. १,२०,००० र बजार मूल्य रु. १,०५,००० छ भने लेखाङ्कनको **सतर्कता मान्यता (Conservatism Principle)** अनुसार कुन मूल्यमा देखाइन्छ ?",
    en: "If Closing Stock has cost NPR 1,20,000 and Net Realisable Value NPR 1,05,000, at which value is it recorded under the **Conservatism (Prudence) Concept**?",
    options: [
      optText("a", "रु. १,०५,००० (दुवैमध्ये कम मूल्य)", "NPR 1,05,000 (lower of cost or market)"),
      optText("b", "रु. १,२०,००० (उच्चतर मूल्य)", "NPR 1,20,000 always"),
      optText("c", "दुवैको औसत रु. १,१२,५००", "Average NPR 1,12,500"),
      optText("d", "बिक्री मूल्यको ५०%", "50% of cost"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "बजार मूल्य घटिसक्दा पनि लागत राख्दा नाफा र सम्पत्ति कृत्रिम रूपमा बढ्छ।",
        en: "Valuing above market value overstates assets and profit.",
      },
      c: { ne: "औसत मूल्य लेखा मानकअनुसार अमान्य छ।", en: "Accounting standards do not average cost and NRV." },
      d: { ne: "मनमानी प्रतिशत प्रयोग गरिँदैन।", en: "Arbitrary percentages violate GAAP/NFRS." },
    },
    explanation: {
      ne: "**Conservatism** अनुसार 'भविष्यका सम्भावित नोक्सानीको व्यवस्था गर, तर अप्रत्यक्ष नाफा अग्रिम नलेऊ' नियमले लागत र बजार मूल्यमध्ये **कम** लिइन्छ।",
      en: "**Prudence / Conservatism** anticipates all probable losses by valuing inventory at the **lower of cost or NRV**.",
    },
  },
  {
    nodeCode: "c11-acc-principles",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #18 — Errors of Principle vs Trial Balance",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "accountancy", "trial-balance"],
    ne: "व्यवसायले नयाँ **मेसिन खरिद गरी रु. ८०,००० नगद** भुक्तानी गर्दा लेखापालले **Purchase Account** डेबिट गर्‍यो। यो कस्तो गल्ती हो र Trial Balance मा कस्तो असर पर्छ ?",
    en: "A firm buys machinery for cash NPR 80,000, but the clerk debits **Purchases A/c**. Which error is this and how does it affect the **Trial Balance**?",
    options: [
      optText(
        "a",
        "लिपिक गल्ती (Error of Commission) — सन्तुलन मिल्दैन",
        "Error of Commission — Trial Balance disagrees",
      ),
      optText(
        "b",
        "सैद्धान्तिक गल्ती (Error of Principle) — Trial Balance बराबर नै मिल्छ",
        "Error of Principle — Trial Balance still tallies",
      ),
      optText("c", "क्षतिपूरक गल्ती", "Compensating error only"),
      optText("d", "पूर्ण लोप गल्ती (Error of Omission)", "Error of Complete Omission"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "पुँजीगत खर्चलाई राजस्व खर्चमा राख्नु सैद्धान्तिक गल्ती हो र डेबिट–क्रेडिट रकम समान छ।",
        en: "Misclassifying capital vs revenue expenditure is an Error of Principle, and debits equal credits.",
      },
      c: { ne: "यो दुई अलग गल्ती आपसमा काटिने गल्ती होइन।", en: "It is a single misclassification entry." },
      d: {
        ne: "लेखा पूर्णतया छुटेको होइन, गलत खातामा चढेको हो।",
        en: "The transaction was recorded, just in the wrong class of account.",
      },
    },
    explanation: {
      ne: "पुँजीगत र चालू खर्चबिचको भेद नबुझी गलत खातामा रु. ८०,००० डेबिट गरिएकाले **Error of Principle** हो र ट्रायल ब्यालेन्स मिल्छ नै।",
      en: "Debiting Purchases (revenue) instead of Machinery (capital) is an **Error of Principle**; equal debit/credit means the Trial Balance still agrees.",
    },
  },
  {
    nodeCode: "c11-acc-principles",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #19 — Three-column cash book contra entry",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "accountancy", "cash-book"],
    ne: "तीन–महले नगदी किताब (Three-Column Cash Book) मा **'कार्यालय प्रयोगका लागि बैंकबाट रु. १५,००० झिकियो'** को कारोबारलाई के भनिन्छ र कसरी अभिलेख गरिन्छ ?",
    en: "In a Three-Column Cash Book, how is **'Withdrew cash NPR 15,000 from Bank for office use'** recorded?",
    options: [
      optText("a", "केवल बैंक महलको क्रेडिटमा मात्र", "Recorded on Bank credit side only"),
      optText("b", "ड्रइङ्स खातामा मात्र डेबिट", "Debited to Drawings A/c only"),
      optText(
        "c",
        "कन्ट्रा एन्ट्री ('C'): Cash डेबिट र Bank क्रेडिट दुवै महलमा",
        "Contra entry ('C'): Cash column debited and Bank column credited",
      ),
      optText("d", "बिक्री महलमा चढाइन्छ", "Entered in Sales Day Book"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "नगद र बैंक दुवै महल प्रभावित हुने हुँदा एकतर्फी पोस्टिङ अधुरो हुन्छ।",
        en: "Both Cash and Bank columns change simultaneously.",
      },
      b: {
        ne: "कार्यालय प्रयोगका लागि झिकिएको नगद मालिकको व्यक्तिगत खर्च (Drawings) होइन।",
        en: "Drawings apply only to personal proprietor withdrawals.",
      },
      d: {
        ne: "Sales Day Book केवल उधारो माल बिक्रीका लागि हो।",
        en: "Sales Day Book records credit sales of goods only.",
      },
    },
    explanation: {
      ne: "नगद र बैंक एकैसाथ उल्टो दिशामा चल्ने **Contra Entry ('C')** मा Cash महल **Dr.** र Bank महल **Cr.** गरिन्छ, लेजरमा अलग पोस्टिङ हुँदैन।",
      en: "A **Contra Entry ('C')** posts both Cash Receipt (Dr.) and Bank Payment (Cr.) inside the Cash Book itself with no extra ledger posting.",
    },
  },
  {
    nodeCode: "c11-acc-principles",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #20 — Bank Reconciliation overdraft effect",
    difficulty: 4,
    marks: 2,
    tags: ["neb11", "accountancy", "brs"],
    ne: "नगदी किताब (Cash Book) अनुसार **बैंक ओभरड्राफ्ट (क्रेडिट मौज्दात) रु. ५०,०००** छ। ग्राहकले सिधै बैंकमा रु. १२,००० जम्मा गरेको तर Cash Book मा नचढेको भए BRS मा Pass Book मौज्दात कति निस्कन्छ ?",
    en: "Cash Book shows a **Bank Overdraft (Cr.) of NPR 50,000**. A customer deposited NPR 12,000 directly into the bank, not yet recorded in Cash Book. What Pass Book balance results in the BRS?",
    options: [
      optText("a", "NPR 62,000 Overdraft", "NPR 62,000 Overdraft"),
      optText("b", "NPR 62,000 Favourable", "NPR 62,000 Favourable"),
      optText("c", "NPR 38,000 Favourable", "NPR 38,000 Favourable"),
      optText("d", "NPR 38,000 Overdraft", "NPR 38,000 Overdraft"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "सिधै जम्मा भएको रकमले बैंक ऋण (Overdraft) घटाउँछ, बढाउँदैन।",
        en: "A direct deposit reduces overdraft debt rather than increasing it.",
      },
      b: {
        ne: "५० हजार ऋणबाट १२ हजार घट्दा पनि अझै ३८ हजार ओभरड्राफ्ट नै बाँकी रहन्छ।",
        en: "After deducting NPR 12,000, NPR 38,000 overdraft still remains.",
      },
      c: {
        ne: "बैंक ऋण अझै पूर्ण रूपमा तिरिएको छैन।",
        en: "The balance remains an overdraft, not positive favourable.",
      },
    },
    explanation: {
      ne: "ओभरड्राफ्ट `(-50,000)` मा बैंकमा सिधै जम्मा भएको `+12,000` जोडिँदा Pass Book मौज्दात **`-38,000` अर्थात् रु. ३८,००० ओभरड्राफ्ट** हुन्छ।",
      en: "Starting from $-50,000$ overdraft, adding the direct bank deposit $+12,000$ lowers the overdraft to **NPR 38,000 Overdraft**.",
    },
  },
  {
    nodeCode: "c11-acc-adjustments",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #21 — Straight line vs WDV depreciation value",
    difficulty: 3,
    marks: 2,
    tags: ["neb11", "accountancy", "depreciation"],
    ne: "रु. २,००,००० को मेसिनमा वार्षिक **१०% ह्रासकट्टी (WDV / घट्दो शेष विधि)** अनुसार **दोस्रो वर्षको अन्त्यमा** पुस्तक मूल्य (Book Value) कति हुन्छ ?",
    en: "A machine costing NPR 2,00,000 is depreciated at **10% p.a. under Diminishing Balance (WDV)** method. What is its book value at the **end of Year 2**?",
    options: [
      optText("a", "NPR 1,60,000", "NPR 1,60,000"),
      optText("b", "NPR 1,62,000", "NPR 1,62,000"),
      optText("c", "NPR 1,80,000", "NPR 1,80,000"),
      optText("d", "NPR 1,70,000", "NPR 1,70,000"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "रु. १,६०,००० सोझो रेखा विधि (SLM: ४०,००० घट्दा) बाट आउँछ।",
        en: "NPR 1,60,000 results from Straight Line Method ($2,00,000 - 2 \\times 20,000$).",
      },
      c: { ne: "रु. १,८०,००० पहिलो वर्षको अन्त्यको मान हो।", en: "NPR 1,80,000 is the value after Year 1 only." },
      d: {
        ne: "१०% र १०% क्रमिक घट्दा $0.9 \\times 0.9 = 0.81$ गुणन हुन्छ।",
        en: "Year 2 depreciation is 10% of NPR 1,80,000 (NPR 18,000).",
      },
    },
    explanation: {
      ne: "वर्ष १: $2{,}00{,}000 - 20{,}000 = 1{,}80{,}000$; वर्ष २: $1{,}80{,}000 - 18{,}000 = \\mathbf{1{,}62{,}000}$।",
      en: "After Year 1: $2,00,000 \\times 0.9 = 1,80,000$; after Year 2: $1,80,000 \\times 0.9 = \\mathbf{1,62,000}$.",
    },
  },
  {
    nodeCode: "c11-acc-adjustments",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #22 — Provision for Doubtful Debts net effect",
    difficulty: 4,
    marks: 2,
    tags: ["neb11", "accountancy", "final-accounts"],
    ne: "ट्रायल ब्यालेन्समा Debtors रु. १,००,००० र पुरानो Provision रु. २,००० छ। समायोजनमा Further Bad Debt रु. ४,००० र **नयाँ ५% Provision** बनाउनु परेमा P&L को डेबिटमा खुद कति खर्च देखाइन्छ ?",
    en: "Trial Balance shows Debtors NPR 1,00,000 and Old Provision NPR 2,000. Adjustments: Further Bad Debt NPR 4,000 and **New Provision @ 5%**. What net amount is debited to P&L A/c?",
    options: [
      optText("a", "NPR 9,000", "NPR 9,000"),
      optText("b", "NPR 8,800", "NPR 8,800"),
      optText("c", "NPR 6,800", "NPR 6,800"),
      optText("d", "NPR 4,800", "NPR 4,800"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "नयाँ Provision कुल रु. १ लाखमा होइन, Good Debtors रु. ९६,००० मा र Old Provision रु. २,००० घटाउनुपर्छ।",
        en: "Calculate new provision on Net Debtors (NPR 96,000) and deduct Old Provision.",
      },
      b: {
        ne: "पुरानो Provision रु. २,००० क्रेडिटबाट घटाउन छुटेको छ।",
        en: "You forgot to subtract the existing Old Provision of NPR 2,000.",
      },
      d: {
        ne: "४,००० + ४,८०० - २,००० = ६,८०० हुन्छ, ४,८०० होइन।",
        en: "NPR 4,800 is only the New Provision figure, ignoring Further Bad Debts.",
      },
    },
    explanation: {
      ne: "Good Debtors $= 1{,}00{,}000 - 4{,}000 = 96{,}000$; New Prov. $= 5\\% \\text{ of } 96{,}000 = 4{,}800$; खुद P&L डेबिट $= 4{,}000 + 4{,}800 - 2{,}000 = \\mathbf{6{,}800}$।",
      en: "Net Debtors $= 96,000$ → New Provision $= 4,800$ → P&L debit $= 4,000 + 4,800 - 2,000 = \\mathbf{6,800}$.",
    },
  },
  {
    nodeCode: "c11-acc-adjustments",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #23 — Prepaid insurance dual treatment",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "accountancy", "final-accounts"],
    ne: "अन्तिम खाता (Final Accounts) को समायोजनमा दिइएको **अग्रिम भुक्तानी गरिएको बीमा (Prepaid Insurance)** को दोहोरो लेखा व्यवहार कुन हो ?",
    en: "How is **Prepaid Insurance** appearing exclusively in the **Adjustments** treated in Final Accounts?",
    options: [
      optText(
        "a",
        "P&L मा बीमा खर्चमा जोड्ने र वासलातको दायित्वमा राख्ने",
        "Added to Insurance in P&L and shown under Liabilities",
      ),
      optText("b", "Trading A/c डेबिटमा मात्र राख्ने", "Debited in Trading A/c only"),
      optText("c", "पूँजीबाट सिधै घटाउने", "Deducted from Capital in Balance Sheet"),
      optText(
        "d",
        "P&L को बीमा खर्चबाट घटाउने र वासलातको चालू सम्पत्ति (Current Assets) मा राख्ने",
        "Deducted from Insurance in P&L and shown under Current Assets",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "अग्रिम खर्च आगामी वर्षको हक भएकाले चालू वर्षको खर्चबाट घटाइन्छ र सम्पत्ति बन्छ।",
        en: "Prepaid expenses belong to next period (reduce current expense, become asset).",
      },
      b: {
        ne: "बीमा अप्रत्यक्ष प्रशासनिक खर्च भएकाले P&L र Balance Sheet मा जान्छ।",
        en: "Insurance belongs in P&L and Balance Sheet, not Trading A/c.",
      },
      c: {
        ne: "यो सम्पत्ति हो, पूँजी कटौती होइन।",
        en: "Prepaid expense is a Current Asset, not a drawing or loss.",
      },
    },
    explanation: {
      ne: "Accrual अवधारणाअनुसार आगामी वर्षको अग्रिम रकम P&L को बीमा खर्चबाट **घटाइन्छ** र प्राप्त हुन बाँकी सेवाको रूपमा **Current Assets** मा राखिन्छ।",
      en: "Under accrual accounting, unexpired **Prepaid Insurance** is **subtracted** from P&L Insurance expense and listed as a **Current Asset**.",
    },
  },
  {
    nodeCode: "c11-acc-adjustments",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #24 — General vs Specific Reserve in Nepal NGOs/Firms",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "accountancy", "reserves"],
    ne: "**Capital Reserve (पुँजीगत जगेडा कोष)** सामान्यतया कस्तो स्रोतबाट सिर्जना हुन्छ र कुन कार्यमा प्रयोग गर्न पाइँदैन ?",
    en: "**Capital Reserve** is typically created from which source, and how is its distribution restricted?",
    options: [
      optText(
        "a",
        "स्थायी सम्पत्ति बिक्री नाफा / सेयर प्रिमियम जस्ता पुँजीगत नाफा; सामान्य नगद लाभांश बाँड्न पाइँदैन",
        "Non-operating capital profits (e.g., profit on sale of fixed assets); generally unavailable for cash dividends",
      ),
      optText(
        "b",
        "दैनिक माल बिक्रीको नियमित नाफा; बोनस/लाभांशमा अनिवार्य बाँडिने",
        "Regular daily trading profit; freely distributed as cash dividend",
      ),
      optText("c", "कर्मचारीको तलब काटेर राखिने कोष", "Payroll deduction fund only"),
      optText("d", "बैंक ओभरड्राफ्टबाट सिर्जना हुने कोष", "Created automatically by bank overdrafts"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "नियमित सञ्चालन नाफाबाट Revenue / General Reserve बन्छ।",
        en: "Revenue Reserves come from regular operating profits.",
      },
      c: {
        ne: "कर्मचारी संचय/उपदान कोष अलग दायित्व हो।",
        en: "Employee provident/gratuity funds are liabilities.",
      },
      d: { ne: "बैंक ऋणबाट कुनै जगेडा कोष सिर्जना हुँदैन।", en: "Loans create liabilities, never reserves." },
    },
    explanation: {
      ne: "पुँजीगत कारोबार (स्थायी सम्पत्ति पुनर्मूल्याङ्कन/बिक्री नाफा) बाट बन्ने **Capital Reserve** पुँजीगत नोक्सान अपलेखन वा बोनस सेयरमा मात्र प्रयोग हुन्छ।",
      en: "**Capital Reserves** arise from non-trading capital gains and are restricted from regular cash dividend payouts.",
    },
  },

  // ── Economics (c11-eco-micro & c11-eco-macro-nepal, 25–32: c,d,a,b,d,a,b,c) ──────────
  {
    nodeCode: "c11-eco-micro",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #25 — Cross elasticity of substitute goods",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "economics", "micro", "elasticity"],
    ne: "चिया र कफी जस्ता **प्रतिस्थापन वस्तुहरू (Substitute Goods)** का लागि मागको **छड्के लोच (Cross Elasticity of Demand, $E_{xy}$)** को चिह्न सधैँ कस्तो हुन्छ ?",
    en: "For two **substitute goods** such as tea and coffee, what is the sign of the **Cross Elasticity of Demand ($E_{xy}$)**?",
    options: [
      optText("a", "शून्य (Zero)", "Zero ($E_{xy} = 0$)"),
      optText("b", "ऋणात्मक (Negative)", "Negative ($E_{xy} < 0$)"),
      optText("c", "धनात्मक (Positive, $E_{xy} > 0$)", "Positive ($E_{xy} > 0$)"),
      optText("d", "अपरिभाषित (Undefined)", "Undefined"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "असम्बन्धित वस्तु (जस्तै नुन र साइकल) मा $E_{xy} = 0$ हुन्छ।",
        en: "Unrelated goods exhibit $E_{xy} = 0$.",
      },
      b: {
        ne: "पूरक वस्तु (Complementary: कार र पेट्रोल) मा $E_{xy} < 0$ हुन्छ।",
        en: "Complementary goods show negative cross elasticity.",
      },
      d: {
        ne: "दुवै वस्तुको मूल्य र परिमाण प्रतिशत परिवर्तनबाट स्पष्ट परिभाषित हुन्छ।",
        en: "Percentage ratios yield a well-defined finite sign.",
      },
    },
    explanation: {
      ne: "कफीको मूल्य बढ्दा चियाको माग पनि **बढ्ने** हुँदा दुवै एउटै दिशामा चल्छन् र $E_{xy} > 0$ (धनात्मक) हुन्छ।",
      en: "A price hike in coffee shifts buyers toward tea, so $\\%\\Delta Q_{\\text{tea}}$ and $\\%\\Delta P_{\\text{coffee}}$ share the **same positive sign**.",
    },
  },
  {
    nodeCode: "c11-eco-micro",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #26 — Point elasticity of linear demand at midpoint",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "economics", "micro"],
    ne: "यदि रैखिक माग वक्र $P = 100 - 2Q$ को मध्यबिन्दु ($Q = 25, P = 50$) मा बिन्दु लोच (**Point Price Elasticity**) नापियो भने $|E_p|$ कति हुन्छ ?",
    en: "On a linear downward-sloping demand curve $P = 100 - 2Q$, what is the absolute **point price elasticity $|E_p|$** exactly at the midpoint ($Q = 25, P = 50$)?",
    options: [
      optText("a", "$0$", "$0$"),
      optText("b", "$0.5$", "$0.5$"),
      optText("c", "$\\infty$", "$\\infty$"),
      optText("d", "$1$ (Unitary Elastic)", "$1$ (Unitary Elastic)"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "क्षैतिज अक्ष (X-axis) को छेउबिन्दु $P=0$ मा मात्र $E_p = 0$ हुन्छ।",
        en: "$|E_p| = 0$ occurs only at the horizontal intercept ($P=0$).",
      },
      b: { ne: "मध्यबिन्दुभन्दा तलतिर $|E_p| < 1$ हुन्छ।", en: "Points below the midpoint are inelastic ($< 1$)." },
      c: {
        ne: "ठाडो अक्ष (Y-axis) को छेउबिन्दु $Q=0$ मा मात्र $E_p = \\infty$ हुन्छ।",
        en: "$|E_p| = \\infty$ holds at the vertical intercept ($Q=0$).",
      },
    },
    explanation: {
      ne: "$|E_p| = \\left|\\frac{dQ}{dP}\\right| \\cdot \\frac{P}{Q} = \\frac{1}{2} \\cdot \\frac{50}{25} = \\mathbf{1}$ (रैखिक माग रेखाको मध्यबिन्दुमा सधैँ एकाइ लोच हुन्छ)।",
      en: "By the geometric segment rule, the midpoint of any straight-line demand curve has lower/upper segment ratio equal to **$1$**.",
    },
  },
  {
    nodeCode: "c11-eco-micro",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #27 — AP vs MP intersection at maximum AP",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "economics", "production"],
    ne: "परिवर्तनशील अनुपातको नियम (Law of Variable Proportions) मा **औसत उत्पादन (AP)** अधिकतम हुँदा **सीमान्त उत्पादन (MP)** सँग कस्तो सम्बन्ध हुन्छ ?",
    en: "Under the Law of Variable Proportions, what relation holds between **Average Product (AP)** and **Marginal Product (MP)** at the exact point where **AP reaches its maximum**?",
    options: [
      optText("a", "$MP = AP$ (MP ले AP लाई माथिबाट काट्छ)", "$MP = AP$ (MP intersects AP from above)"),
      optText("b", "$MP = 0$ (MP शून्य हुन्छ)", "$MP = 0$"),
      optText("c", "$MP > AP$ निरन्तर रहन्छ", "$MP > AP$"),
      optText("d", "$MP < 0$ (MP ऋणात्मक भइसकेको हुन्छ)", "$MP < 0$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$MP = 0$ हुँदा **कुल उत्पादन (TP)** अधिकतम हुन्छ, AP होइन।",
        en: "$MP = 0$ marks the maximum of Total Product (TP), not AP.",
      },
      c: {
        ne: "AP बढुन्जेल $MP > AP$ हुन्छ; अधिकतम बिन्दुमा बराबर हुन्छ।",
        en: "$MP > AP$ only while AP is still rising.",
      },
      d: {
        ne: "MP ऋणात्मक तेस्रो चरणमा हुन्छ, दोस्रो चरण सुरु हुनुअघि होइन।",
        en: "$MP < 0$ marks Stage III after TP declines.",
      },
    },
    explanation: {
      ne: "प्रथम चरणको अन्त्य र दोस्रो चरणको सुरुवातमा **AP अधिकतम हुँदा $MP = AP$** भई MP तल झर्दै काट्दछ।",
      en: "At the boundary between Stage I and Stage II of production, **AP peaks where $MP = AP$** as MP slopes downward.",
    },
  },
  {
    nodeCode: "c11-eco-micro",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #28 — Opportunity cost calculation for land use",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "economics", "basic-concepts"],
    ne: "एउटा किसानले आफ्नो १ बिघा खेतमा धान रोप्दा रु. ६०,०००, मकै रोप्दा रु. ४५,००० र तोरी रोप्दा रु. ३५,००० नाफा पाउँछन्। **धान खेती रोज्दाको अवसर लागत (Opportunity Cost)** कति हो ?",
    en: "A plot can earn profit of NPR 60,000 from rice, NPR 45,000 from maize, or NPR 35,000 from mustard. If the farmer chooses **rice**, what is the **opportunity cost**?",
    options: [
      optText("a", "NPR 80,000 (बाँकी दुवैको योग)", "NPR 80,000 (sum of both)"),
      optText(
        "b",
        "NPR 45,000 (अर्को सर्वोत्तम त्यागेको विकल्प — मकै)",
        "NPR 45,000 (next best foregone alternative — maize)",
      ),
      optText("c", "NPR 35,000 (सबैभन्दा कम विकल्प)", "NPR 35,000"),
      optText("d", "NPR 15,000 (भिन्नता मात्र)", "NPR 15,000"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "एउटै जग्गामा मकै र तोरी दुवै एकैचोटि त्यागिएका मानिँदैनन्, केवल **दोस्रो सर्वोत्तम विकल्प** लिइन्छ।",
        en: "Opportunity cost equals the single **next-best** alternative foregone, not all others combined.",
      },
      c: {
        ne: "सबैभन्दा कमजोर विकल्प होइन, अर्को उत्कृष्ट विकल्प लिइन्छ।",
        en: "It excludes inferior options like NPR 35,000.",
      },
      d: {
        ne: "१५,००० अतिरिक्त लाभ (Economic Rent/Margin) हो।",
        en: "NPR 15,000 is the net gain over maize, not the foregone value.",
      },
    },
    explanation: {
      ne: "अवसर लागत भनेको छनोट गरिएको विकल्पका कारण त्याग्नुपरेको **दोस्रो सर्वोत्तम विकल्प (रु. ४५,०००)** को मूल्य हो।",
      en: "**Opportunity cost** equals the value of the **next highest-valued alternative sacrificed** (NPR 45,000 from maize).",
    },
  },
  {
    nodeCode: "c11-eco-macro-nepal",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #29 — Nominal vs Real GDP & GDP Deflator",
    difficulty: 4,
    marks: 2,
    tags: ["neb11", "economics", "macro", "gdp"],
    ne: "कुनै वर्षको **मौद्रिक GDP (Nominal GDP) रु. ६,००० अर्ब** र मूल्य सूचकाङ्क (**GDP Deflator**) **125** भएमा **वास्तविक GDP (Real GDP)** कति अर्ब रुपैयाँ हुन्छ ?",
    en: "If a country's **Nominal GDP is NPR 6,000 billion** and its **GDP Deflator is 125**, what is the **Real GDP**?",
    options: [
      optText("a", "NPR 7,500 billion", "NPR 7,500 billion"),
      optText("b", "NPR 5,000 billion", "NPR 5,000 billion"),
      optText("c", "NPR 6,125 billion", "NPR 6,125 billion"),
      optText("d", "NPR 4,800 billion", "NPR 4,800 billion"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "गुणा होइन, मूल्य सूचकाङ्क १२५ ले भाग गरी १०० ले गुणा गर्नुपर्छ।",
        en: "Divide by the deflator ($125/100$), do not multiply.",
      },
      b: { ne: "$6000 / 1.2 = 5000$ हुन्छ तर यहाँ डिफ्लेटर $1.25$ छ।", en: "That uses $120$ instead of $125$." },
      c: { ne: "सूचकाङ्क जोडिँदैन।", en: "Nominal GDP is deflated proportionally, not added." },
    },
    explanation: {
      ne: "$\\text{Real GDP} = \\frac{\\text{Nominal GDP}}{\\text{GDP Deflator}} \\times 100 = \\frac{6000}{125} \\times 100 = \\mathbf{4{,}800}$ अर्ब।",
      en: "$\\text{Real GDP} = (6000 / 125) \\times 100 = \\mathbf{\\text{NPR } 4{,}800\\text{ billion}}$.",
    },
  },
  {
    nodeCode: "c11-eco-macro-nepal",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #30 — Direct vs Indirect taxes in Nepal",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "economics", "nepal-economy", "tax"],
    ne: "नेपालको कर प्रणालीमा कुन कर **प्रत्यक्ष कर (Direct Tax)** को उदाहरण हो जसको कर–भार अरूमा सार्न मिल्दैन ?",
    en: "Which revenue source in Nepal is a **Direct Tax** whose burden cannot legally be shifted onto another buyer?",
    options: [
      optText("a", "संस्थागत र व्यक्तिगत आयकर (Income Tax)", "Corporate & Personal Income Tax"),
      optText("b", "मूल्य अभिवृद्धि कर (१३% VAT)", "13% Value Added Tax (VAT)"),
      optText("c", "अन्तःशुल्क (Excise Duty)", "Excise Duty"),
      optText("d", "भन्सार महसुल (Customs Duty)", "Customs Import Duty"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "VAT को कर–भार व्यापारीबाट अन्तिम उपभोक्तामा सरिन्छ (अप्रत्यक्ष कर)।",
        en: "VAT is shifted onto consumers via retail prices (Indirect Tax).",
      },
      c: {
        ne: "अन्तःशुल्क उत्पादकबाट उपभोक्ताको मूल्यमा जोडिन्छ।",
        en: "Excise duty is passed into product prices.",
      },
      d: {
        ne: "आयातकर्ताले तिर्ने भन्सार महसुल वस्तुको मूल्यमा उपभोक्ताले बेहोर्छन्।",
        en: "Customs duties shift downstream to buyers.",
      },
    },
    explanation: {
      ne: "**आयकर (Income Tax)** र घरजग्गा सम्पत्ति कर प्रत्यक्ष कर हुन् जहाँ करदाता (Impact) र भार बेहोर्ने (Incidence) एउटै व्यक्ति हुन्छन्।",
      en: "**Income tax** has identical impact and incidence on the earner, making it a progressive **Direct Tax**.",
    },
  },
  {
    nodeCode: "c11-eco-macro-nepal",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #31 — Remittance vs productive capital formation risk",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "economics", "nepal-economy"],
    ne: "नेपालमा **विप्रेषण (Remittance)** ले गरिबी घटाउन र विदेशी मुद्रा सञ्चिति जोगाउन ठुलो योगदान गरे पनि दीर्घकालीन आर्थिक जोखिम के देखिन्छ ?",
    en: "While **remittances** have lowered poverty and bolstered Nepal's foreign reserves, what major **structural macroeconomic risk** arises when inflows fuel mostly consumption?",
    options: [
      optText(
        "a",
        "आन्तरिक उद्योग र निर्यात प्रतिस्पर्धामै तुरुन्त विस्फोटक वृद्धि",
        "Immediate boom in domestic manufacturing exports",
      ),
      optText(
        "b",
        "आयातमुखी उपभोग, कृषि श्रमिक अभाव र व्यापार घाटा झन् फराकिलो हुनु (Dutch-disease effect)",
        "Import-driven consumption, rural labor shortages & widened trade deficit",
      ),
      optText("c", "व्यावसायिक बैंकमा तरलता स्थायी रूपमा शून्य हुनु", "Permanent elimination of bank deposits"),
      optText("d", "विदेशी मुद्रा विनिमय दर पूर्ण निष्क्रिय हुनु", "Disappearance of exchange rate conversion"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "रेमिट्यान्स मुख्यतः उपभोग र जग्गामा खर्च हुँदा स्वदेशी उद्योग उत्पादन घट्ने जोखिम रहन्छ।",
        en: "Consumption-heavy remittances often squeeze rather than boost domestic manufacturing.",
      },
      c: {
        ne: "रेमिट्यान्सले बैंक निक्षेप र तरलता बढाउन मद्दत नै गर्छ।",
        en: "Remittances actually inject deposits into banking liquidity.",
      },
      d: {
        ne: "विप्रेषण भित्रिँदा विदेशी विनिमय कारोबार झन् बढ्छ।",
        en: "Foreign exchange inflows actively support Nepal's currency peg.",
      },
    },
    explanation: {
      ne: "उत्पादनशील पुँजी (जलविद्युत, कृषि उद्यम, प्रविधि) मा लगानी नहुँदा रेमिट्यान्स **आयात र उपभोग** मै खर्च भई व्यापार घाटा र परनिर्भरता बढ्छ।",
      en: "Without channelling savings into domestic capital formation, remittance-led demand stimulates **imports** and worsens structural trade deficits.",
    },
  },
  {
    nodeCode: "c11-eco-macro-nepal",
    title: "Wave 37 NEB 11 Bio/CS/Acc/Eco #32 — Agricultural commercialization bottlenecks in Nepal",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "economics", "nepal-economy"],
    ne: "नेपालको कुल रोजगारीमा करिब ६०% जनशक्ति कृषिमा संलग्न भए पनि **कुल गार्हस्थ उत्पादन (GDP) मा करिब २४% मात्र योगदान** रहनुको मुख्य आर्थिक कारण कुन हो ?",
    en: "Even though roughly 60% of Nepal's labor force is engaged in agriculture, it contributes only ~24% of GDP primarily because of:",
    options: [
      optText(
        "a",
        "अति–उच्च यान्त्रिकीकरण र विशाल कर्पोरेट फार्म",
        "Excessive mechanization and mega corporate farms",
      ),
      optText("b", "कृषि उत्पादनको मूल्य अन्तर्राष्ट्रिय बजारमा शून्य हुनु", "Zero global market value for farm crops"),
      optText(
        "c",
        "अल्प–सिँचाइ, टुक्रे जमिन, मनसुन निर्भरता र न्यून श्रम उत्पादकत्व (प्रच्छन्न बेरोजगारी)",
        "Fragmented holdings, monsoon dependence, low productivity & disguised unemployment",
      ),
      optText("d", "किसानमा आयकर ८०% लागू हुनु", "An 80% income tax rate on smallholder farmers"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "नेपालको कृषि अझै मुख्यतः निर्वाहमुखी र कम यान्त्रिकीकृत छ।",
        en: "Nepalese agriculture remains mostly small-scale and under-mechanized.",
      },
      b: {
        ne: "अलैँची, चिया, कफी र ताजा तरकारीको उच्च निर्यात सम्भावना छ।",
        en: "High-value mountain agro-goods command strong prices.",
      },
      d: { ne: "नेपालमा कृषि आयमा त्यस्तो कर लाग्दैन।", en: "Smallholder farm incomes are largely exempt." },
    },
    explanation: {
      ne: "ठुलो जनशक्ति साना जमिनमा थुप्रिँदा **सीमान्त उत्पादकत्व न्यून (Disguised Unemployment)** रही कृषि योगदान श्रम हिस्साको तुलनामा कम देखिन्छ।",
      en: "High labor concentration on tiny, rain-fed plots creates **disguised unemployment** and low output per worker.",
    },
  },
];

/**
 * Wave 37 NEB Class 12 Bio/CS/Accountancy/Economics Bank (32 bilingual Medium/Hard MCQs).
 * Distribution: 8 Bio, 8 CS, 8 Account, 8 Economics | 4 Easy, 14 Medium, 14 Hard | 8a/8b/8c/8d.
 */
export const WAVE37_NEB12_QUESTIONS: BankQuestionSpec[] = [
  // ── Biology: Botany (c12-bio-botany, 1–4: a,b,c,d) ─────────────────────────────────────
  {
    nodeCode: "c12-bio-botany",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #1 — Double fertilization endosperm ploidy",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "biology", "botany"],
    ne: "एन्जियोस्पर्म बिरुवामा दोहोरो निषेचन (Double Fertilization) पश्चात् **प्राथमिक एन्डोस्पर्म न्युक्लियस (PEN)** को प्लोइडी स्तर कति हुन्छ ?",
    en: "Following **double fertilization** in typical angiosperms, what is the ploidy level of the **Primary Endosperm Nucleus (PEN)**?",
    options: [
      optText("a", "ट्रिप्लोइड ($3n$)", "Triploid ($3n$)"),
      optText("b", "डिप्लोइड ($2n$)", "Diploid ($2n$)"),
      optText("c", "ह्याप्लोइड ($n$)", "Haploid ($n$)"),
      optText("d", "टेट्राप्लोइड ($4n$)", "Tetraploid ($4n$)"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "डिप्लोइड ($2n$) भ्रूण (Zygote) को हुन्छ, एन्डोस्पर्मको होइन।",
        en: "The embryo/zygote is diploid ($2n$), whereas PEN is triploid.",
      },
      c: {
        ne: "जिम्नोस्पर्ममा मात्र एन्डोस्पर्म निषेचनअघि नै ह्याप्लोइड ($n$) हुन्छ।",
        en: "Gymnosperm female gametophyte tissue is haploid ($n$).",
      },
      d: {
        ne: "दोहोरो निषेचनले १ न्युक्लियस ($n$) + २ ध्रुवीय न्युक्लियस ($2n$) जोड्छ।",
        en: "Triple fusion sums $n + 2n = 3n$, not $4n$.",
      },
    },
    explanation: {
      ne: "एउटा भाले युग्मक ($n$) र दुई ध्रुवीय न्युक्लियस ($n+n$) को **Triple Fusion** बाट बन्ने पोषक एन्डोस्पर्म **$3n$** हुन्छ।",
      en: "Triple fusion of one male gamete ($n$) with the diploid secondary nucleus ($2n$) creates the **triploid ($3n$)** nutritive endosperm.",
    },
  },
  {
    nodeCode: "c12-bio-botany",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #2 — Lac operon structural genes and induction",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "biology", "genetics", "lac-operon"],
    ne: "*E. coli* को **Lac Operon** मा माध्यममा **ल्याक्टोज (Inducer)** थप्दा कुन घटना घट्छ ?",
    en: "In *E. coli*'s **Lac Operon**, what directly happens when **lactose (allolactose)** enters the cell as an inducer?",
    options: [
      optText(
        "a",
        "रिप्रेसर प्रोटिन अपरेटर (Operator) मा अझ कस्सिएर टाँसिन्छ",
        "Repressor binds tighter to the operator to block RNA polymerase",
      ),
      optText(
        "b",
        "इन्ड्युसर रिप्रेसरसँग जोडिएर अपरेटर मुक्त हुन्छ र $lacZ, lacY, lacA$ ट्रान्सक्रिप्सन चल्छ",
        "Inducer inactivates the repressor, freeing the operator so RNA polymerase transcribes $lacZ, lacY, lacA$",
      ),
      optText("c", "$lacI$ जीन पूर्णतया नष्ट हुन्छ", "$lacI$ regulatory gene is permanently deleted"),
      optText("d", "DNA प्रतिकृति रोकिन्छ", "DNA replication halts immediately"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "ग्लुकोज मात्र हुँदा (ल्याक्टोज नहुँदा) रिप्रेसरले अपरेटर रोक्छ।",
        en: "Operator blockage occurs in the absence of lactose.",
      },
      c: {
        ne: "$lacI$ जीनले निरन्तर रिप्रेसर बनाइरहन्छ; नष्ट हुँदैन।",
        en: "$lacI$ continues encoding the repressor protein.",
      },
      d: {
        ne: "Lac operon ल्याक्टोज पचाउने एन्जाइम नियमन हो, DNA प्रतिकृति रोक्दैन।",
        en: "Lactose induction enables sugar metabolism rather than halting replication.",
      },
    },
    explanation: {
      ne: "एलो–ल्याक्टोज **रिप्रेसर प्रोटिन** मा टाँसिँदा त्यसको आकार बदलिन्छ र RNA पोलिमरेजले $\\beta$-galactosidase ($lacZ$) आदि जीन ट्रान्सक्राइब गर्छ।",
      en: "Allolactose changes the repressor's conformation so it detaches from the operator, switching ON **$\beta$-galactosidase**, permease, and transacetylase.",
    },
  },
  {
    nodeCode: "c12-bio-botany",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #3 — Photolysis site & PS II oxygen evolution",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "biology", "photosynthesis"],
    ne: "प्रकाश–संश्लेषणको प्रकाश प्रतिक्रियामा पानी विच्छेदन (**Photolysis of Water**) कहाँ हुन्छ र कुन तत्वहरू यसका को–फ्याक्टर हुन् ?",
    en: "During the light reaction of photosynthesis, where does **photolysis of water** occur and which mineral ions act as essential cofactors?",
    options: [
      optText(
        "a",
        "स्ट्रोमामा; $\\text{Fe}^{2+}$ र $\\text{Na}^+$",
        "Inside the stroma; $\\text{Fe}^{2+}$ and $\\text{Na}^+$",
      ),
      optText("b", "माइटोकन्ड्रियाको क्रिस्टीमा; $\\text{Cu}^{2+}$", "Mitochondrial cristae; $\\text{Cu}^{2+}$"),
      optText(
        "c",
        "थायलाकोइड लुमेन (PS II) तर्फ; $\\text{Mn}^{2+}$ र $\\text{Cl}^-$ आयन",
        "Inner thylakoid lumen side of PS II; $\\text{Mn}^{2+}$ and $\\text{Cl}^-$ ions",
      ),
      optText("d", "साइटोप्लाज्ममा; $\\text{K}^+$ आयन", "Cytosol; $\\text{K}^+$ ions"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "स्ट्रोमामा केल्विन चक्र (Dark Reaction) चल्छ, PS II जल–विच्छेदन होइन।",
        en: "Calvin cycle runs in the stroma; water splitting lies on the PS II lumen side.",
      },
      b: { ne: "माइटोकन्ड्रिया श्वसन अङ्ग हो, प्रकाश–संश्लेषण होइन।", en: "Mitochondria carry out respiration." },
      d: {
        ne: "पोटासियम रन्ध्र खोल्न/बन्द गर्नमा भूमिका खेल्छ।",
        en: "$\\text{K}^+$ regulates stomatal guard-cell turgor.",
      },
    },
    explanation: {
      ne: "PS II सँग जोडिएको अक्सिजन–इभल्भिङ कम्प्लेक्समा **$2\\text{H}_2\\text{O} \\to 4\\text{H}^+ + 4e^- + \\text{O}_2$** प्रतिक्रिया $\\text{Mn}^{2+}$ र $\\text{Cl}^-$ को सहायताले थायलाकोइड भित्री सतहमा हुन्छ।",
      en: "The Oxygen-Evolving Complex on **PS II (lumen side)** splits water using a **$\text{Mn}^{2+}/\\text{Cl}^-$** cluster.",
    },
  },
  {
    nodeCode: "c12-bio-botany",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #4 — Auxin vs Cytokinin root-shoot ratio",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "biology", "biotech", "hormones"],
    ne: "प्लान्ट टिस्यु कल्चरमा **अक्सिन (Auxin)** को सापेक्षतामा **साइटोकाइनिन (Cytokinin)** को अनुपात उच्च राख्दा क्यालस (Callus) बाट के विकसित हुन्छ ?",
    en: "In plant tissue culture (micropropagation), maintaining a **high Cytokinin-to-Auxin ratio** in the nutrient medium primarily induces:",
    options: [
      optText("a", "केवल जरा विकास (Rhizogenesis)", "Root differentiation only (rhizogenesis)"),
      optText("b", "तुरुन्त पात पहेँलो भई झर्ने (Senescence)", "Immediate leaf yellowing and senescence"),
      optText("c", "फूल ओइलाउने (Epinasty)", "Epinasty and abscission"),
      optText(
        "d",
        "काण्ड र मुना पलाउने (Caulogenesis / Shoot bud formation)",
        "Shoot bud differentiation (caulogenesis)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "उच्च अक्सिन : कम साइटोकाइनिन अनुपातले जरा (Rooting) उत्प्रेरित गर्छ।",
        en: "High Auxin / low Cytokinin stimulates root formation.",
      },
      b: {
        ne: "साइटोकाइनिनले पात बुढ्यौली (Senescence) रोक्छ (Richmond–Lang effect)।",
        en: "Cytokinins actually delay leaf senescence.",
      },
      c: { ne: "इथिलिन र ABA पात झर्ने र वृद्ध अवस्था हर्मोन हुन्।", en: "Ethylene drives epinasty and abscission." },
    },
    explanation: {
      ne: "स्कूग र मिलरको मोर्फोजेनेसिस नियमअनुसार **उच्च Cytokinin/Auxin → Shoot (काण्ड)** र **उच्च Auxin/Cytokinin → Root (जरा)** पलाउँछन्।",
      en: "Skoog & Miller showed a **high Cytokinin : Auxin ratio triggers shoot buds**, whereas high Auxin triggers roots.",
    },
  },

  // ── Biology: Zoology (c12-bio-zoology, 5–8: b,c,d,a) ──────────────────────────────────
  {
    nodeCode: "c12-bio-zoology",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #5 — FSH vs LH surge and corpus luteum",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "biology", "reproduction"],
    ne: "मानव मासिक धर्म चक्रको लगभग **१४औँ दिनमा अण्डोत्सर्ग (Ovulation)** ट्रिगर गर्ने र त्यसपछि **कर्पस ल्युटियम** निर्माणमा भूमिका खेल्ने पिट्युटरी हर्मोन कुन हो ?",
    en: "Which anterior pituitary hormone triggers **ovulation around Day 14** of the human menstrual cycle and promotes **corpus luteum** formation?",
    options: [
      optText("a", "अक्सिटोसिन (Oxytocin)", "Oxytocin"),
      optText("b", "ल्युटिनाइजिङ हर्मोन (LH — LH Surge)", "Luteinizing Hormone (LH surge)"),
      optText("c", "प्रोल्याक्टिन (Prolactin)", "Prolactin"),
      optText("d", "क्याल्सिटोनिन (Calcitonin)", "Calcitonin"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "अक्सिटोसिन पछाडिको पिट्युटरीबाट प्रसव संकुचन र दुध निष्कासनका लागि निस्कन्छ।",
        en: "Oxytocin from the posterior pituitary drives labor contractions and milk let-down.",
      },
      c: {
        ne: "प्रोल्याक्टिनले स्तन ग्रन्थिमा दुध उत्पादन गर्छ।",
        en: "Prolactin stimulates milk synthesis post-delivery.",
      },
      d: {
        ne: "क्याल्सिटोनिन थाइरोइड ग्रन्थिबाट रगतको क्याल्सियम घटाउन निस्कन्छ।",
        en: "Calcitonin lowers blood calcium levels.",
      },
    },
    explanation: {
      ne: "एस्ट्रोजेन उच्च हुँदा पिट्युटरीबाट हुने तीव्र **LH Surge** ले ग्राफियन फोलिकल फुटाली अण्डोत्सर्ग गराउँछ र बाँकी भागलाई **कर्पस ल्युटियम** मा बदल्छ।",
      en: "A sharp mid-cycle **LH surge** ruptures the mature Graafian follicle (ovulation) and transforms it into the progesterone-secreting **corpus luteum**.",
    },
  },
  {
    nodeCode: "c12-bio-zoology",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #6 — Saltatory conduction along myelinated axon",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "biology", "nervous-system"],
    ne: "माइलिनेटेड न्युरोन (Myelinated Axon) मा स्नायु आवेग किन धेरै तीव्र गतिमा प्रसारण हुन्छ ?",
    en: "Why do action potentials propagate much **faster along myelinated axons** compared with unmyelinated fibers of the same diameter?",
    options: [
      optText(
        "a",
        "माइलिन सिथले एक्सनभरि एकनासले $\\text{Na}^+$ च्यानल खोल्ने हुँदा",
        "Myelin opens sodium channels continuously along the whole axon",
      ),
      optText(
        "b",
        "माइलिन सिथभित्र रासायनिक न्युरोट्रान्समिटर भरिने हुँदा",
        "Myelin sheaths store neurotransmitters internally",
      ),
      optText(
        "c",
        "आवेग केवल माइलिनरहित नोड्स अफ रानभियर (Nodes of Ranvier) बिच **साल्टेटरी कन्डक्सन** द्वारा उफ्रेर चल्ने हुँदा",
        "Action potentials jump rapidly between Nodes of Ranvier via **saltatory conduction**",
      ),
      optText("d", "माइलिनले एक्सनको व्यास शून्य बनाउने हुँदा", "Myelin shrinks axon diameter to zero"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "माइलिन सिथ विद्युतीय इन्सुलेटर हो; च्यानलहरू नोड्स अफ रानभियरमा मात्र केन्द्रित हुन्छन्।",
        en: "Myelin insulates membrane ion flow; voltage-gated channels cluster at Nodes of Ranvier.",
      },
      b: {
        ne: "न्युरोट्रान्समिटर सिन्याप्टिक टर्मिनलमा मात्र हुन्छन्।",
        en: "Neurotransmitters reside in presynaptic axon terminals.",
      },
      d: {
        ne: "व्यास शून्य हुँदैन; थक्लो प्रतिरोध घटी गति बढ्छ।",
        en: "Larger diameter and myelin resistance increase conduction speed.",
      },
    },
    explanation: {
      ne: "माइलिन इन्सुलेटर भएकोले आवेग एक **Node of Ranvier** बाट अर्को नोडमा उफ्रिँदै (**Saltatory Conduction**) $100+\\text{ m/s}$ गतिमा सर्दछ।",
      en: "Myelin prevents charge leakage so depolarization leaps from one **Node of Ranvier** to the next (**saltatory conduction**), accelerating speed and saving ATP.",
    },
  },
  {
    nodeCode: "c12-bio-zoology",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #7 — Bohrs effect and Hb-O2 curve right shift",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "biology", "physiology"],
    ne: "चयापचय सक्रिय तन्तु (जस्तै दौडँदा मांसपेशी) मा कुन अवस्थाका कारण अक्सीहिमोग्लोबिन विघटन वक्र **दायाँतिर सर्छ (Bohr Effect)** र छिटो $O_2$ छोडिन्छ ?",
    en: "In actively respiring muscle tissues, which condition shifts the **oxygen–haemoglobin dissociation curve to the right** (**Bohr effect**), unloading more $\\text{O}_2$?",
    options: [
      optText(
        "a",
        "कम $\\text{pCO}_2$, उच्च $\\text{pH}$ र कम तापक्रम",
        "Low $\\text{pCO}_2$, high $\\text{pH}$, and low temperature",
      ),
      optText("b", "फोक्सोमा उच्च अक्सिजन आंशिक चाप", "High alveolar $\\text{pO}_2$ only"),
      optText("c", "कार्बन मोनोअक्साइडको विषाक्तता", "Carbon monoxide poisoning"),
      optText(
        "d",
        "उच्च $\\text{pCO}_2$, उच्च $\\text{H}^+$ (कम $\\text{pH}$) र उच्च तापक्रम",
        "High $\\text{pCO}_2$, elevated $\\text{H}^+$ (low $\\text{pH}$), and higher temperature",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "यी अवस्था फोक्सोमा पाइन्छन् र वक्रलाई बायाँ सारेर अक्सिजन बाँध्छन्।",
        en: "Those alveolar conditions shift the curve LEFT to enhance $\\text{O}_2$ binding.",
      },
      b: {
        ne: "उच्च $\\text{pO}_2$ ले हिमोग्लोबिन लोडिङ बढाउँछ।",
        en: "High $\\text{pO}_2$ saturates haemoglobin.",
      },
      c: {
        ne: "CO ले Hb लाई बाँधेर वक्र बायाँ सार्छ र अक्सिजन छोड्न दिँदैन।",
        en: "CO shifts the curve left and impairs oxygen unloading.",
      },
    },
    explanation: {
      ne: "मांसपेशीमा $\\text{CO}_2$ र ल्याक्टिक एसिड ($\text{H}^+$) अनि तापक्रम बढ्दा Hb को अक्सिजनप्रति आकर्षण घट्छ र **दायाँ सरेर तन्तुलाई छिटो $\\text{O}_2$ मिल्छ**।",
      en: "**Bohr effect:** High $\\text{pCO}_2$, lower $\\text{pH}$, and heat in working tissues shift the curve **right**, liberating oxygen where needed most.",
    },
  },
  {
    nodeCode: "c12-bio-zoology",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #8 — Cell-mediated vs Humoral immunity (T vs B cells)",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "biology", "immunology"],
    ne: "अङ्ग प्रत्यारोपण (Organ Transplant) पछि शरीरले बाह्य अङ्ग **अस्वीकार (Graft Rejection)** गर्नुमा मुख्य भूमिका कुन प्रतिरक्षा प्रणालीको हुन्छ ?",
    en: "Which immune mechanism is primarily responsible for **allograft (organ transplant) rejection** in humans?",
    options: [
      optText(
        "a",
        "T–लिम्फोसाइटमा आधारित कोषीय प्रतिरक्षा (Cell-Mediated Immunity)",
        "Cell-mediated immunity led by T-lymphocytes (Cytotoxic T-cells)",
      ),
      optText("b", "रातो रक्तकोष (RBC) को हेमोग्लोबिन", "Erythrocyte haemoglobin"),
      optText("c", "प्लेटलेट्सद्वारा रगत जमाउने प्रक्रिया", "Platelet clotting cascade"),
      optText("d", "केवल आमाशयको HCl अम्ल", "Gastric hydrochloric acid"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "RBC ले अक्सिजन बोक्छ, प्रत्यारोपण अस्वीकार गर्दैन।",
        en: "Red blood cells transport respiratory gases.",
      },
      c: {
        ne: "प्लेटलेट्सले घाउमा रगत जम्न मद्दत गर्छन्।",
        en: "Platelets drive hemostasis, not MHC graft rejection.",
      },
      d: { ne: "HCl जन्मजात रासायनिक अवरोध हो।", en: "Stomach acid provides non-specific pathogen defense." },
    },
    explanation: {
      ne: "**T–लिम्फोसाइट (Cell-Mediated Immunity)** ले दाता अङ्गका असमान MHC एन्टिजेन पहिचान गरी ग्राफ्ट अस्वीकार गर्छ (त्यसैले immunosuppressants दिइन्छ)।",
      en: "Recipient **T-cells (Cell-Mediated Immunity)** recognize non-self donor MHC proteins and destroy transplanted tissues unless suppressed.",
    },
  },

  // ── Computer Science (c12-comp-dbms-net & c12-comp-c-oop, 9–16: c,d,a,b,d,a,b,c) ────────
  {
    nodeCode: "c12-comp-dbms-net",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #9 — Database 2NF vs 3NF transitive dependency",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "cs", "dbms", "normalization"],
    ne: "डाटाबेस सामान्यीकरण (Normalization) मा यदि टेबल 2NF मा छ तर एक नन–की एट्रिब्युट अर्को **नन–की एट्रिब्युटमा निर्भर (Transitive Dependency)** छ भने कुन नियमले त्यो हटाउँछ ?",
    en: "In relational database normalization, eliminating **transitive dependency** (a non-key attribute depending on another non-key attribute) satisfies which normal form?",
    options: [
      optText("a", "1NF (First Normal Form)", "1NF (First Normal Form)"),
      optText("b", "2NF (Second Normal Form)", "2NF (Second Normal Form)"),
      optText("c", "3NF (Third Normal Form)", "3NF (Third Normal Form)"),
      optText("d", "Unnormalized Form", "UNF"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "1NF ले बहु–मान (Multi-valued) समूह हटाई परमाणु मान (Atomic values) राख्छ।",
        en: "1NF enforces atomic column values with no repeating groups.",
      },
      b: {
        ne: "2NF ले आंशिक निर्भरता (Partial Dependency) हटाउँछ, ट्रान्जिटिभ होइन।",
        en: "2NF removes partial dependencies on composite primary keys.",
      },
      d: { ne: "UNF ले अनियमित दोहोरिने डेटा राख्छ।", en: "UNF lacks any normalization guarantees." },
    },
    explanation: {
      ne: "**1NF** = Atomic values; **2NF** = आंशिक निर्भरता हटाउनु; **3NF** = ट्रान्जिटिभ निर्भरता ($A \\to B \\to C$) हटाउनु।",
      en: "A relation in 2NF with **zero transitive dependencies** between non-prime attributes satisfies **Third Normal Form (3NF)**.",
    },
  },
  {
    nodeCode: "c12-comp-dbms-net",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #10 — SQL WHERE vs HAVING aggregate filtering",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "cs", "sql", "dbms"],
    ne: "`GROUP BY dept` पछि **औसत तलब `AVG(salary) > 50000`** भएका विभाग मात्र छान्न कुन SQL क्लज प्रयोग गर्नुपर्छ ?",
    en: "After grouping employee rows with `GROUP BY dept`, which SQL clause must filter groups where **`AVG(salary) > 50000`**?",
    options: [
      optText("a", "`WHERE AVG(salary) > 50000`", "`WHERE AVG(salary) > 50000`"),
      optText("b", "`ORDER BY AVG(salary) > 50000`", "`ORDER BY AVG(salary) > 50000`"),
      optText("c", "`FILTER AVG(salary)`", "`FILTER AVG(salary)`"),
      optText("d", "`HAVING AVG(salary) > 50000`", "`HAVING AVG(salary) > 50000`"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`WHERE` ले समूह बनाउनुअघि व्यक्तिगत रो (Row) छान्छ; यसमा एग्रिगेट फङ्सन चल्दैन।",
        en: "`WHERE` filters raw rows before `GROUP BY` and rejects aggregate functions.",
      },
      b: {
        ne: "`ORDER BY` ले केवल क्रम मिलाउँछ (Sorting), छनोट गर्दैन।",
        en: "`ORDER BY` sorts results rather than filtering groups.",
      },
      c: {
        ne: "`GROUP BY` पछि मानक SQL मा `HAVING` प्रयोग गरिन्छ।",
        en: "Standard grouped filtering uses `HAVING`.",
      },
    },
    explanation: {
      ne: "व्यक्तिगत रोका लागि `WHERE` र `GROUP BY` पछि एग्रिगेट शर्तका लागि **`HAVING`** प्रयोग गरिन्छ।",
      en: "**`HAVING`** evaluates aggregate conditions (`COUNT`, `SUM`, `AVG`) across groups formed by `GROUP BY`.",
    },
  },
  {
    nodeCode: "c12-comp-dbms-net",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #11 — OSI Network Layer vs Transport Layer PDU",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "cs", "networking", "osi"],
    ne: "OSI मोडलको कुन तहले **IP तार्किक ठेगाना (Logical Addressing) र उत्तम मार्ग निर्धारण (Routing)** गर्छ अनि त्यहाँ डेटा एकाइलाई के भनिन्छ ?",
    en: "Which OSI layer performs **logical IP addressing and packet routing**, and what is its Protocol Data Unit (PDU) called?",
    options: [
      optText("a", "नेटवर्क तह (Layer 3) — Packet", "Network Layer (Layer 3) — Packet"),
      optText("b", "डेटा लिंक तह (Layer 2) — Packet", "Data Link Layer (Layer 2) — Packet"),
      optText("c", "ट्रान्सपोर्ट तह (Layer 4) — Frame", "Transport Layer (Layer 4) — Frame"),
      optText("d", "फिजिकल तह (Layer 1) — Segment", "Physical Layer (Layer 1) — Segment"),
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "Layer 2 ले MAC ठेगाना र **Frames** चलाउँछ।", en: "Layer 2 uses MAC addresses and Frames." },
      c: {
        ne: "Layer 4 ले TCP/UDP पोर्ट र **Segments/Datagrams** चलाउँछ।",
        en: "Transport Layer (Layer 4) uses Segments/Datagrams and ports.",
      },
      d: { ne: "Layer 1 ले भौतिक सिग्नल र **Bits** प्रसारण गर्छ।", en: "Physical Layer transmits raw Bits." },
    },
    explanation: {
      ne: "राउटरले **Layer 3 (Network Layer)** मा **Packets** र **IP Address** प्रयोग गरी नेटवर्कहरूबिच मार्गनिर्धारण गर्छ।",
      en: "**Layer 3 (Network Layer)** encapsulates data into **Packets**, attaching source/destination IP addresses for inter-network routing.",
    },
  },
  {
    nodeCode: "c12-comp-dbms-net",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #12 — Class C /24 IPv4 usable host count",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "cs", "networking", "ip"],
    ne: "`192.168.10.0/24` (Submask `255.255.255.0`) नेटवर्कमा यन्त्रहरूलाई तोक्न मिल्ने **उपयोगी (Usable) होस्ट IP ठेगाना** अधिकतम कतिवटा हुन्छन् ?",
    en: "How many **usable host IP addresses** exist inside the IPv4 subnet `192.168.10.0/24` (`255.255.255.0`)?",
    options: [
      optText("a", "$256$ वटा", "$256$"),
      optText("b", "$254$ वटा ($2^8 - 2$)", "$254$ ($2^8 - 2$)"),
      optText("c", "$255$ वटा", "$255$"),
      optText("d", "$128$ वटा", "$128$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "पहिलो ठेगाना नेटवर्क ID (`.0`) र अन्तिम ब्रोडकास्ट (`.255`) आरक्षित हुन्छन्।",
        en: "Network address (`.0`) and Broadcast address (`.255`) cannot be assigned to hosts.",
      },
      c: { ne: "२ वटा ठेगाना घटाउनुपर्छ, १ होइन।", en: "Subtract 2 reserved addresses, not 1." },
      d: { ne: "$128$ मान `/25` सबनेटमा हुन्छ ($2^7$ कुल)।", en: "`/25` has 128 total (126 usable) addresses." },
    },
    explanation: {
      ne: "$32 - 24 = 8$ होस्ट बिट → $2^8 - 2 = 256 - 2 = \\mathbf{254}$ उपयोगी ठेगाना (`192.168.10.1` देखि `.254`)।",
      en: "With $8$ host bits, $2^8 - 2 = \\mathbf{254}$ usable host IPs exist after reserving Network ID and Broadcast ID.",
    },
  },
  {
    nodeCode: "c12-comp-c-oop",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #13 — C pointer dereferencing & swap",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "cs", "c-programming", "pointers"],
    ne: "C कोडमा `int x = 10, *p = &x; *p = *p + 5;` चलेपछि `x` को मान कति हुन्छ ?",
    en: "After executing the C statements `int x = 10, *p = &x; *p = *p + 5;`, what is the value of `x`?",
    options: [
      optText("a", "$10$ नै रहन्छ", "Remains $10$"),
      optText("b", "कम्पाइल त्रुटि हुन्छ", "Compile error"),
      optText("c", "$5$ हुन्छ", "Becomes $5$"),
      optText("d", "$15$ हुन्छ", "Becomes $15$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`*p` ले सिधै `x` कै मेमोरी ठेगानामा मान परिमार्जन गर्छ।",
        en: "`*p` modifies the memory cell occupied by `x` directly.",
      },
      b: {
        ne: "पोइन्टर इनिशियलाइजेसन र डिरेफरेन्स पूर्णतया वैध छन्।",
        en: "Both pointer assignment and dereferencing are valid C syntax.",
      },
      c: { ne: "मान जोडिएको हो, प्रतिस्थापन होइन।", en: "`10 + 5 = 15`, not `5`." },
    },
    explanation: {
      ne: "`p` मा `x` को ठेगाना छ; `*p = *p + 5` ले सिधै `x` को मान $10 + 5 = \\mathbf{15}$ बनाउँछ (Call by Reference को आधार)।",
      en: "`*p` dereferences `x`'s address, updating `x` in place to $10 + 5 = \\mathbf{15}$.",
    },
  },
  {
    nodeCode: "c12-comp-c-oop",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #14 — OOP Encapsulation vs Polymorphism",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "cs", "oop"],
    ne: "Object-Oriented Programming (OOP) मा एउटै फंक्सन नाम (जस्तै `draw()`) ले फरक–फरक क्लास (`Circle`, `Square`) अनुसार फरक व्यवहार देखाउने गुणलाई के भनिन्छ ?",
    en: "In Object-Oriented Programming (OOP), what feature allows the **same method name** (e.g., `draw()`) to behave differently across `Circle` and `Square` classes?",
    options: [
      optText("a", "बहुरूपता (Polymorphism)", "Polymorphism"),
      optText("b", "इन्क्याप्सुलेसन (Encapsulation) मात्र", "Encapsulation alone"),
      optText("c", "मोड्युलर लिङ्किङ", "Static linking"),
      optText("d", "डिस्ट्रक्टर (Destructor)", "Destructor invocation"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "Encapsulation डेटा र मेथडलाई एउटै क्लासमा सुरक्षित (Data Hiding) राख्ने प्रक्रिया हो।",
        en: "Encapsulation bundles data and methods while restricting direct access.",
      },
      c: { ne: "लिङ्किङ बिल्ड–टाइम प्रक्रिया हो।", en: "Linking combines object files during compilation." },
      d: { ne: "डिस्ट्रक्टरले मेमोरी खाली गर्छ।", en: "A destructor frees object resources at destruction." },
    },
    explanation: {
      ne: "**Polymorphism** (*poly* = अनेक, *morph* = रूप) ले मेथड ओभरलोडिङ र ओभरराइडिङमार्फत एउटै इन्टरफेसबाट फरक व्यवहार दिन्छ।",
      en: "**Polymorphism** enables one shared interface (`draw()`) to execute distinct class-specific implementations via overriding or overloading.",
    },
  },
  {
    nodeCode: "c12-comp-c-oop",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #15 — C file handling append mode 'a' vs 'w'",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "cs", "c-programming", "file-handling"],
    ne: "C फाइल ह्यान्डलिङमा पहिले नै डेटा रहेको `student.dat` फाइलको **पुरानो डेटा नमेटाई अन्तिममा नयाँ रेकर्ड थप्न** कुन फाइल मोड प्रयोग गर्नुपर्छ ?",
    en: "In C file handling, which file mode opens an existing `student.dat` file to **add new records at the end without erasing old data**?",
    options: [
      optText("a", '`"w"`', '`"w"`'),
      optText("b", '`"a"` (Append mode)', '`"a"` (Append mode)'),
      optText("c", '`"r"`', '`"r"`'),
      optText("d", '`"wb+"`', '`"wb+"`'),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: '`"w"` ले फाइलको पुरानो सबै डेटा मेटाएर खाली (Truncate) पार्छ।',
        en: '`"w"` truncates an existing file to zero length, wiping prior records.',
      },
      c: {
        ne: '`"r"` केवल पढ्नका लागि मात्र हो (Write गर्न दिँदैन)।',
        en: '`"r"` opens read-only and cannot write records.',
      },
      d: {
        ne: '`"wb+"` ले पनि अवस्थित फाइलको सामग्री सून्य पार्छ।',
        en: '`"wb+"` truncates existing contents on open.',
      },
    },
    explanation: {
      ne: 'Append मोड **`"a"`** (वा बाइनरीमा `"ab"`) ले फाइल पोइन्टर अन्तिममा राखी पुरानो रेकर्ड सुरक्षित गर्छ।',
      en: '**`"a"`** preserves existing contents and places the write cursor at EOF to append new records safely.',
    },
  },
  {
    nodeCode: "c12-comp-c-oop",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #16 — JavaScript async fetch JSON handling",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "cs", "javascript", "web"],
    ne: "आधुनिक JavaScript मा `fetch(url)` बाट आएको HTTP रेस्पोन्सलाई प्रमिस चेन वा `async/await` मा JSON वस्तुमा रूपान्तरण गर्न कुन विधि `await` गरिन्छ ?",
    en: "In modern JavaScript `async/await`, after `const res = await fetch(url);`, which asynchronous method parses the response body into a JS object?",
    options: [
      optText("a", "`JSON.stringify(res)`", "`JSON.stringify(res)`"),
      optText("b", "`res.bodyText()`", "`res.bodyText()`"),
      optText("c", "`await res.json()`", "`await res.json()`"),
      optText("d", "`res.parseXML()`", "`res.parseXML()`"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`JSON.stringify()` ले JS वस्तुलाई स्ट्रिङमा बदल्छ र `Response` स्ट्रीम पढ्दैन।",
        en: "`JSON.stringify` serializes objects and does not read a `Response` stream.",
      },
      b: {
        ne: "`bodyText()` मानक Fetch API विधि होइन (`res.text()` हुन्छ तर त्यो स्ट्रिङ हो)।",
        en: "`bodyText()` does not exist; `res.text()` returns raw text, not parsed JSON.",
      },
      d: {
        ne: "`parseXML()` मानक Fetch API विधि होइन।",
        en: "`parseXML()` is not a standard Fetch `Response` method.",
      },
    },
    explanation: {
      ne: "`res.json()` ले रेस्पोन्स स्ट्रीम पढेर JSON पार्स गर्ने Promise फर्काउने भएकाले **`await res.json()`** लेखिन्छ।",
      en: "`res.json()` asynchronously reads the stream and resolves to the parsed JavaScript value.",
    },
  },

  // ── Accountancy (c12-acc-company & c12-acc-cost, 17–24: a,b,c,d,b,c,d,a) ─────────────
  {
    nodeCode: "c12-acc-company",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #17 — Forfeiture and Reissue Capital Reserve transfer",
    difficulty: 4,
    marks: 2,
    tags: ["neb12", "accountancy", "company", "shares"],
    ne: "रु. १०० अंकित मूल्यको १,००० सेयर (जसमा रु. ७० तिरिएको थियो) जफत गरी सोही सेयर **प्रति सेयर रु. ८५ पूर्ण भुक्तानी** मा पुनः जारी (Reissue) गरियो। **Capital Reserve** मा कति रकम ट्रान्सफर हुन्छ ?",
    en: "1,000 shares of NPR 100 each (NPR 70 paid up) were forfeited and **reissued at NPR 85 per share fully paid**. How much transfers to **Capital Reserve**?",
    options: [
      optText("a", "NPR 55,000", "NPR 55,000"),
      optText("b", "NPR 70,000", "NPR 70,000"),
      optText("c", "NPR 15,000", "NPR 15,000"),
      optText("d", "NPR 85,000", "NPR 85,000"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "पुनः जारी गर्दा प्रति सेयर रु. १५ छुट (Reissue Discount = १५,०००) घटाउनुपर्छ।",
        en: "You must deduct the NPR 15/share reissue discount (NPR 15,000).",
      },
      c: {
        ne: "१५,००० छुट रकम हो; खुद नाफा ७०,००० - १५,००० = ५५,००० हुन्छ।",
        en: "NPR 15,000 is the reissue discount deducted, not the final surplus.",
      },
      d: {
        ne: "रु. ८५,००० बैंकमा प्राप्त पुनः जारी रकम हो, जगेडा कोष होइन।",
        en: "NPR 85,000 is the reissue cash proceeds.",
      },
    },
    explanation: {
      ne: "Forfeited Credit $= 1{,}000 \\times 70 = 70{,}000$; Reissue Discount $= 1{,}000 \\times (100 - 85) = 15{,}000$; Capital Reserve $= 70{,}000 - 15{,}000 = \\mathbf{55{,}000}$।",
      en: "Forfeited balance ($70,000$) minus reissue discount ($15,000$) leaves **NPR 55,000** for **Capital Reserve**.",
    },
  },
  {
    nodeCode: "c12-acc-company",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #18 — Current Ratio after paying current liability",
    difficulty: 4,
    marks: 2,
    tags: ["neb12", "accountancy", "ratios"],
    ne: "कुनै कम्पनीको **Current Ratio $2:1$** (Current Assets रु. २,००,०००, Current Liabilities रु. १,००,०००) छ। कम्पनीले **रु. ५०,००० का Creditors नगदमा भुक्तानी** गरेमा नयाँ Current Ratio कति हुन्छ ?",
    en: "A company has Current Assets NPR 2,00,000 and Current Liabilities NPR 1,00,000 (Ratio $2:1$). After paying **NPR 50,000 to Creditors in cash**, what is the new **Current Ratio**?",
    options: [
      optText("a", "$2:1$ नै रहन्छ", "Remains $2:1$"),
      optText("b", "$3:1$ (बढेर)", "$3:1$ (improves)"),
      optText("c", "$1.5:1$ (घटेर)", "$1.5:1$ (falls)"),
      optText("d", "$2.5:1$", "$2.5:1$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$CA$ र $CL$ दुवैबाट समान रकम घट्दा $1:1$ बाहेकका अनुपातमा परिवर्तन आउँछ।",
        en: "Equal reductions alter any ratio not initially equal to $1:1$.",
      },
      c: {
        ne: "अनुपात $150{,}000 / 50{,}000 = 3:1$ भई **बढ्दछ**।",
        en: "Reducing both numerator and denominator from $2:1$ raises the ratio to $3:1$.",
      },
      d: {
        ne: "$(200{,}000 - 50{,}000) / 50{,}000 = 3.0$, $2.5$ होइन।",
        en: "$1,50,000 / 50,000 = 3.0$, not $2.5$.",
      },
    },
    explanation: {
      ne: "नयाँ $CA = 2{,}00{,}000 - 50{,}000 = 1{,}50{,}000$; नयाँ $CL = 1{,}00{,}000 - 50{,}000 = 50{,}000$; अनुपात $= 1{,}50{,}000 : 50{,}000 = \\mathbf{3:1}$।",
      en: "New $CA = 1,50,000$ and New $CL = 50,000$, raising the **Current Ratio** from $2:1$ to **$3:1$**.",
    },
  },
  {
    nodeCode: "c12-acc-company",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #19 — Cash Flow Statement Operating vs Financing item",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "accountancy", "cash-flow"],
    ne: "नेपाल लेखा मानक (NAS 7 / Indirect Method) अन्तर्गत **Cash Flow Statement** बनाउँदा **'नयाँ इक्विटी सेयर जारी गरी प्राप्त रु. ५,००,०००'** र **'डिबेन्चर ब्याज भुक्तानी'** सामान्यतया कुन गतिविधिमा राखिन्छन् ?",
    en: "In a **Cash Flow Statement**, under which activity are **cash proceeds from issuing equity shares** and **repayment of debentures/long-term loans** classified?",
    options: [
      optText("a", "सञ्चालन गतिविधि (Operating Activities)", "Operating Activities"),
      optText("b", "लगानी गतिविधि (Investing Activities)", "Investing Activities"),
      optText("c", "वित्तीय गतिविधि (Financing Activities)", "Financing Activities"),
      optText("d", "अन्तिम मौज्दात समायोजन मात्र", "Cash Equivalents only"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "Operating Activities मा दैनिक माल खरिद–बिक्री, देनदार, लेनदार र सञ्चालन खर्च आउँछन्।",
        en: "Operating Activities reflect working capital and day-to-day trading cash flows.",
      },
      b: {
        ne: "Investing Activities मा स्थायी सम्पत्ति (Land, Plant) र दीर्घकालीन लगानी खरिद–बिक्री आउँछ।",
        en: "Investing Activities track purchases/sales of non-current assets and investments.",
      },
      d: {
        ne: "यी नगद आउने र जाने वास्तविक वित्तीय प्रवाह हुन्।",
        en: "They alter capital/debt structure and cash balance directly.",
      },
    },
    explanation: {
      ne: "पुँजी र दीर्घकालीन ऋणको आकार बदलेर नगद भित्रिने/बाहिरिने कारोबार **Financing Activities** मा पर्दछन्।",
      en: "Issuing shares, borrowing/repaying long-term loans, and paying dividends/financing interest affect capital structure under **Financing Activities**.",
    },
  },
  {
    nodeCode: "c12-acc-company",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #20 — Debentures issued at discount vs collateral",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "accountancy", "debentures"],
    ne: "एउटा कम्पनीले रु. १,००० अंकित मूल्यको ५०० थान **१०% डिबेन्चर ५% छुट (Discount)** मा जारी गर्‍यो। कम्पनीको वास्तविक ऋण दायित्व (**Debentures A/c क्रेडिट**) कति हुनेछ ?",
    en: "A company issues 500 units of **10% Debentures of NPR 1,000 each at a 5% discount**. What exact amount is credited to **10% Debentures A/c**?",
    options: [
      optText("a", "NPR 4,75,000", "NPR 4,75,000"),
      optText("b", "NPR 5,25,000", "NPR 5,25,000"),
      optText("c", "NPR 25,000", "NPR 25,000"),
      optText("d", "NPR 5,00,000 (पूर्ण अंकित मूल्य)", "NPR 5,00,000 (full face value)"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "रु. ४,७५,००० नगद/बैंकमा प्राप्त (Bank Dr.) रकम हो; डिबेन्चर खातामा पूर्ण अंकित मूल्य क्रेडिट हुन्छ।",
        en: "NPR 4,75,000 is the net cash proceeds debited to Bank.",
      },
      b: {
        ne: "प्रिमियम वा छुट जस्तोसुकै भए पनि Debentures A/c अंकित मूल्यमै क्रेडिट हुन्छ।",
        en: "Debentures A/c always carries nominal par value.",
      },
      c: {
        ne: "रु. २५,००० छुट रकम (*Discount on Issue*) हो।",
        en: "NPR 25,000 is debited to Discount on Issue of Debentures.",
      },
    },
    explanation: {
      ne: "ब्याज र फिर्ता भुक्तानी सधैँ **अंकित मूल्य (Face Value = रु. ५,००,०००)** मा हुने हुँदा **10% Debentures A/c** पूर्ण रु. ५,००,००० ले क्रेडिट हुन्छ।",
      en: "Bank receives NPR 4,75,000 and Discount is debited NPR 25,000, while **10% Debentures A/c** is credited at **full par value NPR 5,00,000**.",
    },
  },
  {
    nodeCode: "c12-acc-cost",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #21 — Cost Sheet Prime Cost & Factory Cost",
    difficulty: 3,
    marks: 2,
    tags: ["neb12", "accountancy", "cost-accounting"],
    ne: "लागत पाना (Cost Sheet) मा Direct Materials रु. १,२०,०००, Direct Wages रु. ८०,०००, Direct Expenses रु. २०,००० र **Factory Overhead रु. ५०,०००** छ भने **Prime Cost** कति हुन्छ ?",
    en: "Given Direct Materials NPR 1,20,000, Direct Wages NPR 80,000, Direct Expenses NPR 20,000, and Factory Overhead NPR 50,000, what is **Prime Cost**?",
    options: [
      optText("a", "NPR 2,70,000", "NPR 2,70,000"),
      optText("b", "NPR 2,20,000", "NPR 2,20,000"),
      optText("c", "NPR 2,00,000", "NPR 2,00,000"),
      optText("d", "NPR 2,50,000", "NPR 2,50,000"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "रु. २,७०,००० **Factory / Works Cost** हो (Prime Cost + Factory Overhead)।",
        en: "NPR 2,70,000 is Works/Factory Cost, which adds Factory Overhead.",
      },
      c: {
        ne: "Direct Expenses रु. २०,००० पनि Prime Cost मा जोडिन्छ।",
        en: "Include Direct Expenses (NPR 20,000) in Prime Cost.",
      },
      d: {
        ne: "Factory Overhead होइन Direct Expenses जोड्नुपर्छ।",
        en: "Factory Overhead is indirect, so it enters Works Cost after Prime Cost.",
      },
    },
    explanation: {
      ne: "$\\text{Prime Cost} = \\text{Direct Materials} + \\text{Direct Wages} + \\text{Direct Expenses} = 1{,}20{,}000 + 80{,}000 + 20{,}000 = \\mathbf{2{,}20{,}000}$।",
      en: "$\\text{Prime Cost} = 1,20,000 + 80,000 + 20,000 = \\mathbf{\\text{NPR } 2,20,000}$. Factory Overhead is added afterward.",
    },
  },
  {
    nodeCode: "c12-acc-cost",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #22 — Economic Order Quantity (EOQ) calculation",
    difficulty: 4,
    marks: 2,
    tags: ["neb12", "accountancy", "cost-accounting", "eoq"],
    ne: "वार्षिक कच्चा माल माग $A = 2{,}000\\text{ units}$, प्रति अर्डर लागत $O = \\text{Rs. } 100$ र प्रति इकाइ वार्षिक भण्डारण लागत $C = \\text{Rs. } 10$ छ भने **आर्थिक अर्डर परिमाण (EOQ)** कति हुन्छ ?",
    en: "If Annual Requirement $A = 2,000\\text{ units}$, Ordering Cost $O = \\text{NPR } 100$/order, and Carrying Cost $C = \\text{NPR } 10$/unit/yr, what is the **EOQ**?",
    options: [
      optText("a", "$400$ units", "$400$ units"),
      optText("b", "$100$ units", "$100$ units"),
      optText("c", "$200$ units", "$200$ units"),
      optText("d", "$20$ units", "$20$ units"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "वर्गमूल लिनुअघि नै $40{,}000 / 100$ वा दोब्बर गणना त्रुटि भएको छ।",
        en: "Remember to take the square root of $40,000$.",
      },
      b: {
        ne: "सूत्रमा $2 \\times A \\times O$ को **$2$** गुणक छुट्दा $\\sqrt{20000}$ आयो होला।",
        en: "Missing the factor of $2$ inside $\\sqrt{2AO/C}$ gives the wrong value.",
      },
      d: {
        ne: "$\\sqrt{400} = 20$ तर यहाँ $\\sqrt{40{,}000} = 200$ आउँछ।",
        en: "Watch the zeroes: $\\sqrt{40,000} = 200$.",
      },
    },
    explanation: {
      ne: "$\\text{EOQ} = \\sqrt{\\frac{2 A O}{C}} = \\sqrt{\\frac{2 \\times 2{,}000 \\times 100}{10}} = \\sqrt{40{,}000} = \\mathbf{200\\text{ units}}$।",
      en: "$\\text{EOQ} = \\sqrt{(2 \\times 2000 \\times 100) / 10} = \\sqrt{40000} = \\mathbf{200\\text{ units}}$.",
    },
  },
  {
    nodeCode: "c12-acc-cost",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #23 — FIFO vs LIFO inventory valuation under inflation",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "accountancy", "inventory", "cost-accounting"],
    ne: "बजारमा कच्चा मालको **मूल्य लगातार बढिरहँदा (Inflation)** स्टक निर्गमनका लागि **FIFO विधि** प्रयोग गर्दा **अन्तिम मौज्दात (Closing Stock)** को मूल्य LIFO को तुलनामा कस्तो हुन्छ ?",
    en: "During periods of **rising prices (inflation)**, how does **Closing Inventory value under FIFO** compare with LIFO?",
    options: [
      optText(
        "a",
        "कम हुन्छ किनकि पुराना सस्ता इकाइ बाँकी रहन्छन्",
        "Lower, because cheap early units remain in stock",
      ),
      optText("b", "समान नै रहन्छ", "Identical under both methods"),
      optText("c", "शून्य हुन्छ", "Always equals zero"),
      optText(
        "d",
        "बढी हुन्छ किनकि पछि किनिएका महँगा इकाइहरू गोदाममा बाँकी रहन्छन्",
        "Higher, because recent higher-cost purchases remain in closing inventory",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "सस्ता पुराना इकाइ गोदाममा LIFO मा मात्र बाँकी रहन्छन्।",
        en: "LIFO leaves earlier low-cost units in closing inventory.",
      },
      b: {
        ne: "मूल्य स्थिर हुँदा मात्र FIFO र LIFO बराबर हुन्छन्।",
        en: "Identical values occur only when prices never change.",
      },
      c: { ne: "गोदाममा माल रहँदा मूल्य शून्य हुँदैन।", en: "Ending stock retains positive latest-batch cost." },
    },
    explanation: {
      ne: "**FIFO (First-In, First-Out)** मा सस्ता पुराना इकाइ पहिले उत्पादनमा जाने हुँदा अन्त्यमा **नवीनतम महँगो मूल्यको स्टक बाँकी रही Closing Stock र नाफा उच्च देखिन्छ**।",
      en: "**FIFO** charges older, cheaper layers to cost of issues first, leaving **recent expensive batches** in ending inventory during inflation.",
    },
  },
  {
    nodeCode: "c12-acc-cost",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #24 — Piece-rate vs Time-rate wage formula",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "accountancy", "labour-cost"],
    ne: "प्रति इकाइ रु. २५ को ज्याला दर (Piece-Rate) र मानक ८ घण्टाको अवधिमा एक कामदारले ६० इकाइ उत्पादन गर्छ भने निजको कुल ज्याला र **इकाइगत लागत र दक्षता प्रेरणा** कुन प्रणालीमा आधारित छ ?",
    en: "A worker produces 60 units in 8 hours at NPR 25/unit. Under **Piece-Rate Wage System**, what is total earning and which direct incentive does it reward?",
    options: [
      optText(
        "a",
        "रु. १,५०० — आउटपुट परिणाम (Production volume) बढाउन प्रत्यक्ष प्रोत्साहन",
        "NPR 1,500 — directly rewards higher physical output",
      ),
      optText("b", "रु. २०० — केवल समय बिताएको आधारमा", "NPR 200 — pays strictly by clock hours"),
      optText("c", "रु. १,००० — निश्चित मासिक तलब", "NPR 1,000 — flat monthly salary"),
      optText("d", "रु. ३,००० — दोब्बर ओभरटाइम", "NPR 3,000 — automatic double time"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "यो समय–दर (Time-Rate) को विशेषता हो, अनि गणना $60 \\times 25 = 1500$ हो।",
        en: "Clock hours define Time-Rate wages, and $60 \\times 25 = 1,500$.",
      },
      c: {
        ne: "$60 \\times 25 = 1{,}500$ हुन्छ, $1{,}000$ होइन।",
        en: "$60 \\times 25 = 1,500$, not $1,000$.",
      },
      d: { ne: "यहाँ ओभरटाइम भनिएको छैन।", en: "No overtime premium is stated." },
    },
    explanation: {
      ne: "$60 \\times 25 = \\mathbf{\\text{रु. } 1{,}500}$; Piece-Rate प्रणालीले दक्ष कामदारलाई बढी उत्पादन गरी बढी कमाउने प्रत्यक्ष प्रोत्साहन दिन्छ (गुणस्तर नियन्त्रण आवश्यक पर्छ)।",
      en: "Total wages $= 60 \\times 25 = \\mathbf{\\text{NPR } 1,500}$; piece-rate plans directly reward worker speed and output quantity (requiring quality inspection).",
    },
  },

  // ── Economics (c12-eco-market & c12-eco-macro, 25–32: c,d,a,b,d,a,b,c) ────────────────
  {
    nodeCode: "c12-eco-market",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #25 — Perfect competition profit max MC=MR",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "economics", "market"],
    ne: "**पूर्ण प्रतिस्पर्धा बजार (Perfect Competition)** मा फर्मको अल्पकालीन सन्तुलन र **अधिकतम नाफा** प्राप्त गर्न कुन दुई शर्त पूरा हुनुपर्छ ?",
    en: "Under **Perfect Competition**, what are the **first-order and second-order conditions** for a firm's profit-maximizing equilibrium output?",
    options: [
      optText("a", "$P < AVC$ र $MC$ घट्दो हुनु", "$P < AVC$ and falling $MC$"),
      optText("b", "$MR > MC$ निरन्तर हुनु", "$MR > MC$ always"),
      optText(
        "c",
        "$MC = MR$ (वा $P$) र $MC$ वक्रले $MR$ लाई **तलबाट काट्नुपर्छ** (अर्थात् $MC$ बढ्दो हुनु)",
        "$MC = MR$ ($P$), and the $MC$ curve cuts $MR$ **from below** (rising $MC$)",
      ),
      optText("d", "$TR = TC$ मात्र", "Zero economic revenue"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$P < AVC$ हुँदा फर्मले उत्पादन नै बन्द (Shut down) गर्छ र घट्दो $MC$ बिन्दु नाफा न्यूनतम (अस्थिर) हुन्छ।",
        en: "If $P < AVC$, the firm shuts down; falling $MC$ yields minimum profit.",
      },
      b: {
        ne: "$MR > MC$ रहँदा उत्पादन अझ बढाएर नाफा थप्न सकिन्छ।",
        en: "As long as $MR > MC$, expanding output increases profit.",
      },
      d: {
        ne: "$TR = TC$ केवल Break-Even बिन्दु हो, अधिकतम नाफा होइन।",
        en: "$TR = TC$ only marks zero profit (break-even).",
      },
    },
    explanation: {
      ne: "सन्तुलनका २ शर्त: (१) **$MC = MR$** र (२) **$MC$ वक्रले $MR$ लाई तलबाट काट्नुपर्छ** (बढ्दो सीमामा)।",
      en: "Equilibrium holds where **$MC = MR$** and **$MC$ is upward-sloping**, cutting horizontal $MR$ from below.",
    },
  },
  {
    nodeCode: "c12-eco-market",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #26 — Price discrimination under monopoly",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "economics", "monopoly"],
    ne: "कुनै **एकाधिकार फर्म (Discriminating Monopoly)** ले एउटै वस्तु दुई फरक बजारमा **फरक–फरक मूल्यमा बेच्न** मूल्य–लचिलोपनको आधारमा कस्तो नीति लिन्छ ?",
    en: "When a **price-discriminating monopolist** sells across two isolated markets with differing elasticities, which market is charged the **higher price**?",
    options: [
      optText(
        "a",
        "अधिक लचिलो माग (High elasticity) भएको बजारमा",
        "The market with higher elasticity of demand",
      ),
      optText("b", "पूर्ण प्रतिस्पर्धी विदेशी बजारमा", "A perfectly elastic world market"),
      optText("c", "दुवै बजारमा सधैँ बराबर मूल्य", "Identical prices in both segments"),
      optText(
        "d",
        "कम लचिलो / बेलोचदार माग (Inelastic demand) भएको बजारमा",
        "The market with more inelastic (lower $|E_p|$) demand",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "लचिलो बजारमा मूल्य बढाउँदा ग्राहक तुरुन्त अन्यत्र भाग्छन्, त्यसैले त्यहाँ कम मूल्य राखिन्छ।",
        en: "High-elasticity buyers cut purchases sharply if price rises, forcing a lower price there.",
      },
      b: {
        ne: "पूर्ण लचिलो बजारमा एकाधिकारीले मूल्य बढाउन सक्दैन (Dumping उदाहरण)।",
        en: "Perfectly elastic markets only accept the low competitive price.",
      },
      c: { ne: "समान मूल्य राख्नु विभेदीकरण होइन।", en: "Equal pricing contradicts price discrimination." },
    },
    explanation: {
      ne: "$MR = P(1 - 1/|E_p|)$ बराबरी राख्दा **$MR_1 = MR_2$** हुन **कम लोच ($|E_p|$ सानो)** भएको बजारमा **उच्च मूल्य** तोकिन्छ।",
      en: "Equalizing marginal revenue $MR_1 = MR_2$ via $P(1 - 1/|E_p|)$ dictates a **higher price where demand is less elastic**.",
    },
  },
  {
    nodeCode: "c12-eco-market",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #27 — Monopolistic competition excess capacity long run",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "economics", "monopolistic-competition"],
    ne: "दीर्घकालमा **एकाधिकारी प्रतिस्पर्धा (Monopolistic Competition)** मा नयाँ फर्महरूको प्रवेशका कारण सन्तुलन हुँदा कस्तो नतिजा आउँछ ?",
    en: "In the **long run under Monopolistic Competition**, free entry and exit drive equilibrium to what characteristic outcome?",
    options: [
      optText(
        "a",
        "सामान्य नाफा मात्र (Zero Economic Profit, $P = LAC$), तर न्यूनतम LAC भन्दा कम उत्पादन (Excess Capacity)",
        "Normal profit ($P = LAC$) at less than minimum-cost scale (Excess Capacity)",
      ),
      optText("b", "स्थायी असामान्य नाफा ($P > LAC$)", "Permanent supernormal profit ($P > LAC$)"),
      optText("c", "$P = MC = \\min(LAC)$", "Productive efficiency $P = MC = \\min(LAC)$"),
      optText("d", "एउटै समरूप वस्तु (Homogeneous good)", "Homogeneous output across all firms"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "स्वतन्त्र प्रवेशले दीर्घकालमा असामान्य नाफा समाप्त पार्छ।",
        en: "Free entry competes away supernormal profits in the long run.",
      },
      c: {
        ne: "$P = MC = \\min(LAC)$ केवल पूर्ण प्रतिस्पर्धामा हुन्छ; यहाँ माग वक्र तल झर्ने भएकाले स्पर्श बिन्दु न्यूनतमभन्दा बायाँ हुन्छ।",
        en: "A downward-sloping demand curve touches LAC to the left of its minimum.",
      },
      d: {
        ne: "यहाँ वस्तु विभेदीकरण (Product Differentiation) मुख्य गुण हो।",
        en: "Product differentiation defines monopolistic competition.",
      },
    },
    explanation: {
      ne: "झुकेको माग वक्र **LAC वक्रको घट्दो भागमा स्पर्श** हुने हुँदा फर्मले **सामान्य नाफा** कमाउँछ तर पूर्ण क्षमताभन्दा कम उत्पादन (**Excess Capacity**) राख्छ।",
      en: "Tangency on the falling portion of LAC yields **zero economic profit** ($AR = LAC$) while leaving unexploited **excess capacity**.",
    },
  },
  {
    nodeCode: "c12-eco-market",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #28 — Shutdown point P < AVC in short run",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "economics", "cost"],
    ne: "अल्पकालमा कुनै फर्मको उत्पादन लागत: $\\text{AFC} = \\text{Rs. } 20$, $\\text{AVC} = \\text{Rs. } 50$ छ। बजार मूल्य **रु. ४५** झरेमा फर्मले के गर्नुपर्छ ?",
    en: "In the short run, a firm's $\\text{AFC} = \\text{NPR } 20$ and $\\text{AVC} = \\text{NPR } 50$. If market price drops to **NPR 45**, the rational decision is to:",
    options: [
      optText("a", "घाटा सहन भए पनि पूर्ण क्षमतामा चलाइरहने", "Keep producing because revenue covers AFC"),
      optText(
        "b",
        "तुरुन्त उत्पादन बन्द गर्ने (Shut Down), किनकि मूल्य $P < AVC$ छ",
        "Shut down temporarily, because price fails to cover AVC ($45 < 50$)",
      ),
      optText("c", "स्थायी लागत बढाएर मूल्य घटाउने", "Expand fixed plant capacity"),
      optText("d", "कामदार सङ्ख्या दोब्बर पार्ने", "Double variable labor inputs"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "चलाइरहँदा प्रति इकाइ रु. ५ अतिरिक्त परिवर्तनीय घाटा थपिन्छ (कुल घाटा २५ हुन्छ)।",
        en: "Operating adds NPR 5/unit variable loss on top of sunk fixed cost (total loss > AFC).",
      },
      c: { ne: "अल्पकालमा स्थायी लागत परिवर्तन हुँदैन।", en: "Fixed plant is fixed in the short run." },
      d: { ne: "थप उत्पादनले घाटा झन् बढाउँछ।", en: "Adding labor worsens operating losses." },
    },
    explanation: {
      ne: "**Shut-down Rule:** यदि $P < \\text{AVC}$ भएमा फर्म चलाउँदा स्थिर लागतबाहेक परिवर्तनीय खर्च पनि नउठ्ने हुँदा उत्पादन **रोक्नु नै न्यूनतम घाटा** हो।",
      en: "Since $P = 45 < \\text{AVC} = 50$, shutting down caps losses at fixed cost rather than burning an extra NPR 5 per unit.",
    },
  },
  {
    nodeCode: "c12-eco-macro",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #29 — Keynesian Investment Multiplier MPC calculation",
    difficulty: 4,
    marks: 2,
    tags: ["neb12", "economics", "macro", "keynesian"],
    ne: "केन्सको मोडलमा यदि **सीमान्त उपभोग प्रवृत्ति $\\text{MPC} = 0.8$** छ र स्वायत्त सरकारी लगानी **$\\Delta I = \\text{Rs. } 50\\text{ करोड}** बढ्यो भने **राष्ट्रिय आयमा कुल वृद्धि ($\\Delta Y$)** कति करोड हुन्छ ?",
    en: "In the simple Keynesian model, if **$\\text{MPC} = 0.8$** and autonomous investment increases by **$\\Delta I = \\text{NPR } 50\\text{ crore}$**, what is the total increase in **National Income ($\\Delta Y$)**?",
    options: [
      optText("a", "NPR 62.5 crore", "NPR 62.5 crore"),
      optText("b", "NPR 100 crore", "NPR 100 crore"),
      optText("c", "NPR 40 crore", "NPR 40 crore"),
      optText("d", "NPR 250 crore", "NPR 250 crore"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "गुणक $k = 1 / (1 - 0.8) = 5$ हुन्छ, $1.25$ होइन।",
        en: "Multiplier $k = 1 / 0.2 = 5$, not $1 / 0.8$.",
      },
      b: { ne: "$k = 2$ केवल $\\text{MPC} = 0.5$ मा हुन्छ।", en: "$k=2$ corresponds to $\\text{MPC} = 0.5$." },
      c: {
        ne: "$0.8 \\times 50$ पहिलो राउन्डको उपभोग मात्र हो, कुल आय वृद्धि होइन।",
        en: "$40$ is just the first-round induced consumption.",
      },
    },
    explanation: {
      ne: "लगानी गुणक $k = \\frac{1}{1 - \\text{MPC}} = \\frac{1}{1 - 0.8} = 5$; तसर्थ $\\Delta Y = 5 \\times 50 = \\mathbf{\\text{रु. } 250\\text{ करोड}}$।",
      en: "Multiplier $k = 1 / (1 - 0.8) = 5$, yielding $\\Delta Y = 5 \\times 50 = \\mathbf{\\text{NPR } 250\\text{ crore}}$.",
    },
  },
  {
    nodeCode: "c12-eco-macro",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #30 — Monetary Policy Cash Reserve Ratio (CRR) contraction",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "economics", "monetary-policy", "nrb"],
    ne: "नेपाल राष्ट्र बैंकले बजारको उच्च मुद्रास्फीति (महँगी) नियन्त्रण गर्न वाणिज्य बैंकहरूको **अनिवार्य नगद अनुपात (CRR)** र **बैंक दर (Bank Rate)** बढाउँदा के असर पर्छ ?",
    en: "When **Nepal Rastra Bank** raises both the **Cash Reserve Ratio (CRR)** and **Bank Rate**, what macroeconomic effect follows?",
    options: [
      optText(
        "a",
        "बैंकहरूको कर्जा सिर्जना क्षमता घट्छ, मुद्रा आपूर्ति संकुचित हुन्छ र महँगी नियन्त्रणमा मद्दत पुग्छ",
        "Bank credit creation slows, money supply contracts, helping curb demand-pull inflation",
      ),
      optText("b", "बजारमा सस्तो कर्जा र मुद्रा प्रवाह अनियन्त्रित रूपले बढ्छ", "Credit expansion surges unchecked"),
      optText("c", "बैंकको ब्याजदर शून्यमा झर्छ", "Market interest rates fall to zero"),
      optText("d", "सरकारी राजस्व कर शून्य हुन्छ", "Fiscal tax collections disappear"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "यो संकुचनकारी (Contractionary) मौद्रिक नीति हो, विस्तारकारी होइन।",
        en: "Higher CRR and Bank Rate are contractionary tools, not expansionary.",
      },
      c: {
        ne: "CRR र Bank Rate बढ्दा कर्जाको ब्याजदर अझ **बढ्छ**।",
        en: "Tighter liquidity pushes market lending rates upward.",
      },
      d: {
        ne: "कर दर मौद्रिक नीतिले होइन वित्तीय नीति (बजेट) ले तय गर्छ।",
        en: "Tax rates sit under fiscal policy.",
      },
    },
    explanation: {
      ne: "बढी CRR ले बैंकको ऋण दिन मिल्ने रकम राष्ट्र बैंकमै रोक्छ र उच्च Bank Rate ले कर्जा महँगो बनाउँदा **मुद्रास्फीति नियन्त्रण** हुन्छ।",
      en: "Higher **CRR** locks up lendable reserves while a higher **Bank Rate** increases borrowing costs, cooling aggregate demand.",
    },
  },
  {
    nodeCode: "c12-eco-macro",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #31 — Demand-pull vs Cost-push inflation",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "economics", "inflation"],
    ne: "अन्तर्राष्ट्रिय बजारमा कच्चा तेल र ढुवानी भाडा अत्यधिक बढेर वस्तु उत्पादन खर्च माथि उक्लिँदा सिर्जना हुने मूल्यवृद्धिलाई के भनिन्छ ?",
    en: "Rising general prices driven by soaring **imported crude oil, freight, and raw material production costs** exemplify:",
    options: [
      optText("a", "माग–जन्य मुद्रास्फीति (Demand-Pull)", "Demand-pull inflation"),
      optText("b", "लागत–जन्य मुद्रास्फीति (Cost-Push Inflation)", "Cost-push inflation"),
      optText("c", "अवस्फीति (Deflation)", "Deflation"),
      optText("d", "कर–मुक्ति समृद्धि", "Tax-free deflation"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "Demand-Pull अत्यधिक कुल माग ('too much money chasing too few goods') बाट आउँछ।",
        en: "Demand-pull arises when aggregate demand outpaces full-employment supply.",
      },
      c: {
        ne: "Deflation सामान्य मूल्यस्तर घट्ने अवस्था हो।",
        en: "Deflation denotes falling general price levels.",
      },
      d: { ne: "उच्च उत्पादन लागतले मूल्य बढाउँछ, घटाउँदैन।", en: "Higher input costs push prices up." },
    },
    explanation: {
      ne: "कच्चा पदार्थ, इन्धन वा ज्याला लागत बढ्दा समग्र आपूर्ति वक्र बायाँ सरी **लागत–जन्य मुद्रास्फीति (Cost-Push Inflation)** हुन्छ।",
      en: "Higher energy, wage, or import-input costs shift Aggregate Supply leftward, causing **cost-push inflation**.",
    },
  },
  {
    nodeCode: "c12-eco-macro",
    title: "Wave 37 NEB 12 Bio/CS/Acc/Eco #32 — Balance of Payments (BoP) Current vs Capital account",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "economics", "bop", "trade"],
    ne: "नेपालको **भुक्तानी सन्तुलन (Balance of Payments — BoP)** तालिकामा वस्तु आयात–निर्यात, पर्यटन सेवा र **विदेशबाट प्राप्त विप्रेषण (Remittance)** मुख्यतः कुन खातामा अभिलेख गरिन्छन् ?",
    en: "In Nepal's **Balance of Payments (BoP)** accounts, under which main account are merchandise trade, tourism services, and **worker remittances (secondary income)** recorded?",
    options: [
      optText("a", "आधिकारिक सञ्चिति लेखामात्र", "Official Reserve Account only"),
      optText("b", "वित्तीय खाता (Financial Account — FDI)", "Financial Account (FDI)"),
      optText("c", "चालु खाता (Current Account)", "Current Account"),
      optText("d", "भूल र चूक खाता (Errors & Omissions)", "Errors & Omissions"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "आधिकारिक सञ्चितिले कुल BoP बचत वा घाटाको समायोजन देखाउँछ।",
        en: "Official reserves balance overall BoP surplus or deficit.",
      },
      b: {
        ne: "FDI र वैदेशिक ऋण Financial / Capital Account मा पर्दछन्।",
        en: "Foreign direct investment and external loans enter the Financial/Capital account.",
      },
      d: {
        ne: "Errors & Omissions तथ्याङ्कगत फरक मिलाउने शेष मात्र हो।",
        en: "Errors & Omissions reconciles statistical discrepancies.",
      },
    },
    explanation: {
      ne: "वस्तु व्यापार, सेवा (पर्यटन/यातायात), प्राथमिक आय र **रेमिट्यान्स (स्थानान्तरण आय)** सबै **चालु खाता (Current Account)** मा चढ्छन्।",
      en: "Merchandise trade, travel/services, investment income, and current transfers (**remittances**) together comprise the **Current Account**.",
    },
  },
];

function optText(id: "a" | "b" | "c" | "d", ne: string, en: string) {
  return { id, ne, en };
}

/** Publishes 64 Wave 37 NEB Class 11 & 12 Biology, CS, Accountancy & Economics MCQs. */
export async function seedWave37NebMgmtBioCsBank(
  content: ContentService,
  people: StaffPool,
  class11Nodes: Map<string, string>,
  class12Nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedQuestionBank(content, people, class11Nodes, WAVE37_NEB11_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(content, people, class12Nodes, WAVE37_NEB12_QUESTIONS, stats, existingTitles);
}

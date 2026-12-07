import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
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
import type { OpenLearningSyllabi } from "./open-tracks-syllabus.js";

/**
 * Wave 11 (Part A) — 3 NEB Class 11 Biology & Accountancy topics for deeper coverage
 * and richer Biology + Management mock exam banks.
 */
export const NEB11_WAVE11_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c11-bio-botany",
    code: "c11-bio-t4-cell-cycle-mitosis-meiosis",
    titleNe: "कोशिका चक्र, समसूत्रण (Mitosis) र अर्धसूत्रण (Meiosis): क्रसिङ ओभर र महत्व",
    titleEn: "Cell Cycle, Mitosis & Meiosis: Crossing Over & Biological Significance",
    prefix: "NEB 11 Biology 6: Cell Cycle, Mitosis & Meiosis",
    lessonNe: [
      p(
        "जीवको वृद्धि, मर्मत र प्रजननका लागि कोशिका विभाजन अनिवार्य छ। **Interphase** ($G_1 \\rightarrow S \\rightarrow G_2$) मा तयारी हुन्छ र **$S$-phase (Synthesis phase)** मा DNA प्रतिकृति भई मात्रा **$2C$ बाट $4C$** पुग्छ (गुणसूत्र सङ्ख्या $2n$ नै रहन्छ!)।",
      ),
      table(
        ["अवस्था / विशेषता", "समसूत्रण (Mitosis)", "अर्धसूत्रण (Meiosis)"],
        [
          ["**कहाँ हुन्छ ?**", "कायिक कोशिका (Somatic cells)", "प्रजनन कोशिका (Germ cells / Gonads)"],
          ["**बन्ने पुत्री कोशिका**", "$2$ समान द्विगुणित ($2n$) कोशिका", "$4$ आनुवंशिक रूपमा फरक अगुणित ($n$) कोशिका"],
          [
            "**Crossing Over (Chiasmata)**",
            "हुँदैन (No synapsis)",
            "**Pachytene** (Prophase I) मा Recombinase द्वारा",
          ],
          [
            "**गुणसूत्र अलग हुने क्रम**",
            "Anaphase मा Sister chromatids अलग",
            "Anaphase I मा Homologous chromosomes, Anaphase II मा Chromatids",
          ],
        ],
        "Mitosis र Meiosis बीच NEB Class 11 प्रमुख तुलना",
      ),
      callout(
        "keyPoint",
        "**Meiosis I का ५ उप-अवस्था (L-Z-P-D-D क्रम):** Leptotene (condensation) $\\rightarrow$ Zygotene (**Synapsis / Synaptonemal complex**) $\\rightarrow$ **Pachytene (Crossing over)** $\\rightarrow$ Diplotene (**Chiasmata X-आकार दृश्य**) $\\rightarrow$ Diakinesis (**Terminalisation**)।",
      ),
    ],
    lessonEn: [
      p(
        "During the eukaryotic **Cell Cycle**, **Interphase** occupies over $90\\%$ of the duration ($G_1$, $S$, $G_2$). In the **$S$ (Synthesis) phase**, DNA content doubles from **$2C$ to $4C$**, whereas chromosome number stays **$2n$**.",
      ),
      list([
        "**Mitosis (Equational Division):** Produces $2$ genetically identical diploid ($2n$) cells for growth, regeneration, and vegetative propagation. Metaphase shows chromosomes aligned at the equatorial plate (best stage to study morphology!).",
        "**Meiosis (Reductional Division):** Cuts chromosome number in half ($2n \\rightarrow n$) so gametes maintain constant species ploidy upon fertilization, while **Crossing Over** at **Pachytene** creates genetic variation for evolution.",
      ]),
    ],
    noteNe: [
      p(
        "**Metaphase** गुणसूत्रको आकार–प्रकार र **Karyotype** अध्ययन गर्ने सर्वोत्तम अवस्था हो। **$G_0$ (Quiescent stage)** मा रहेका हृदय स्नायु कोशिका विभाजन नगरी सक्रिय रहन्छन्।",
      ),
    ],
    noteEn: [
      p(
        "**Mnemonic for Prophase I:** *Lazy Zebra Painted Dark Dots* = **L**eptotene $\\rightarrow$ **Z**ygotene (Synapsis) $\\rightarrow$ **P**achytene (Crossing over) $\\rightarrow$ **D**iplotene (Chiasmata) $\\rightarrow$ **D**iakinesis (Terminalisation).",
      ),
    ],
    exampleNe: [
      p(
        "यदि मूल मातृकोशिकामा $2n = 46$ गुणसूत्र छन् र त्यसले **Meiosis** पूरा गर्यो भने प्रत्येक युग्मक (gamete) मा कति गुणसूत्र हुन्छन् ?",
      ),
      step(
        1,
        "Meiosis I ले समजात गुणसूत्र ($2n = 46$) लाई आधा गरेर $n = \\mathbf{23}$ बनाउँछ, त्यसैले प्रत्येक $4$ पुत्री कोशिकामा **$23$ गुणसूत्र** हुन्छन्।",
      ),
    ],
    exampleEn: [
      p(
        "An onion root-tip cell has $2n = 16$ chromosomes ($2C$ DNA at $G_1$). Find DNA amount and chromosome count right after $S$-phase.",
      ),
      step(
        1,
        "DNA doubles ($2C \\rightarrow \\mathbf{4C}$) while centromeres stay joined, so chromosome number remains **$16$**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p("अर्धसूत्रण (Meiosis I) को Prophase I भित्र **Crossing over (आनुवंशिक अंश साटासाट)** कुन उप-अवस्थामा हुन्छ ?"),
      ],
      en: [
        p(
          "During which sub-stage of Prophase I of meiosis does **crossing over** between non-sister chromatids occur?",
        ),
      ],
      options: [
        opt("a", "Zygotene", "Zygotene"),
        opt("b", "Pachytene", "Pachytene"),
        opt("c", "Diplotene", "Diplotene"),
        opt("d", "Diakinesis", "Diakinesis"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Zygotene मा समजात गुणसूत्रको जोडी (**Synapsis**) बन्छ, crossing over त्यसपछि हुन्छ।",
            en: "Zygotene only pairs homologous chromosomes (synapsis) before crossing over.",
          },
          c: {
            ne: "Diplotene मा synaptonemal complex घुलेर **Chiasmata** प्रष्ट देखिन्छ।",
            en: "Diplotene dissolves the synaptonemal complex, revealing X-shaped chiasmata.",
          },
          d: {
            ne: "Diakinesis मा chiasmata को **Terminalisation** पूरा हुन्छ।",
            en: "Diakinesis completes terminalisation of chiasmata before Metaphase I.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-bio-botany",
    code: "c11-bio-t5-plant-tissues-anatomy-monocot-dicot",
    titleNe: "वनस्पति ऊतक (Meristematic र Permanent) तथा Dicot–Monocot काण्ड/जरा संरचना",
    titleEn: "Plant Tissues & Anatomy: Meristematic, Vascular Bundles & Dicot vs Monocot Comparison",
    prefix: "NEB 11 Biology 7: Plant Tissues & Anatomy",
    lessonNe: [
      p(
        "विभाजन क्षमताको आधारमा वनस्पति ऊतक **Meristematic** (लगातार विभाजन हुने — Apical, Intercalary, Lateral cambium) र **Permanent** (सरल: Parenchyma, Collenchyma, Sclerenchyma; जटिल: **Xylem र Phloem**) गरी दुई प्रकारका हुन्छन्।",
      ),
      table(
        ["बनावट / लक्षण", "Dicot Stem (द्विदलीय काण्ड)", "Monocot Stem (एकदलीय काण्ड)"],
        [
          [
            "**Vascular Bundles को व्यवस्था**",
            "एउटा **Ring (घेरा)** मा व्यवस्थित",
            "Ground tissue भरि **छरिएको (Scattered)**",
          ],
          [
            "**Cambium र द्वितीयक वृद्धि**",
            "**Open** (Cambium छ, मोटाइ बढ्छ)",
            "**Closed** (Cambium छैन, मोटाइ खासै बढ्दैन)",
          ],
          [
            "**Xylem व्यवस्था**",
            "**Endarch** (काण्ड) vs **Exarch** (जरा)",
            "**Endarch** (Y-shaped वा V-shaped मा ४ वटा मुख्य भाँडा)",
          ],
          [
            "**Pith र Hypodermis**",
            "प्रष्ट **Pith**; **Collenchymatous** Hypodermis",
            "प्रष्ट Pith हुँदैन; **Sclerenchymatous** Hypodermis",
          ],
        ],
        "NEB Class 11 वनस्पति विज्ञान: Dicot र Monocot काण्डको मुख्य फरक",
      ),
    ],
    lessonEn: [
      p(
        "**Simple Permanent Tissues:** **Parenchyma** (living, thin cellulose walls for storage & photosynthesis), **Collenchyma** (living, uneven pectin-cellulose corners giving flexible mechanical strength to dicot stems), and **Sclerenchyma** (dead, lignified thick walls for rigidity).",
      ),
      callout(
        "note",
        "**Root vs Stem Vascular Key:** Roots have **radial** vascular bundles with **exarch xylem** (protoxylem toward periphery; **Casparian strips** of suberin in endodermis). Stems have **conjoint, collateral** bundles with **endarch xylem** (protoxylem toward pith/center).",
      ),
    ],
    noteNe: [
      p(
        "अधिकांश **Angiosperms** को **Phloem** मा **Sieve tubes** (परिपक्व अवस्थामा केन्द्रक हुँदैन तर जिवितै रहन्छ!), **Companion cells**, Phloem parenchyma र Phloem fibres पाइन्छन्। Companion cells ले Sieve tubes को दबाब नियन्त्रण गर्छन्।",
      ),
    ],
    noteEn: [
      p(
        "**Monocot Root vs Dicot Root:** Dicot roots normally have $2$–$4$ xylem arcs (diarch–tetrarch) with secondary growth and small pith; monocot roots are **polyarch** ($>6$ xylem bundles) with a large central pith and no secondary growth.",
      ),
    ],
    exampleNe: [
      p("मकै (Monocot) को जरा र केराउ (Dicot) को जराको अनुप्रस्थ काट (T.S.) कसरी तुरुन्तै छुट्याउने ?"),
      step(
        1,
        "मकैको जरामा $>6$ (**Polyarch**) Xylem गुच्छा र ठूलो केन्द्रीय Pith हुन्छ, जबकि केराउको जरामा $2$–$4$ (**Diarch–Tetrarch**) Xylem गुच्छा र सानो Pith मात्र हुन्छ।",
      ),
    ],
    exampleEn: [
      p("Why do dicot tree trunks form annual growth rings while coconut/bamboo monocot stems do not?"),
      step(
        1,
        "Dicot stems possess **fascicular vascular cambium** (**open** vascular bundles) producing seasonal secondary xylem rings; monocot bundles are **closed** (no cambium).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("द्विदलीय काण्ड (**Dicot Stem**) को Vascular Bundle कस्तो हुन्छ ?")],
      en: [p("How are vascular bundles characterized in a typical **Dicot Stem**?")],
      options: [
        opt("a", "Scattered, Closed र Exarch", "Scattered, Closed and Exarch"),
        opt(
          "b",
          "Ring मा व्यवस्थित, Conjoint, Collateral, Open र Endarch",
          "Arranged in a ring, Conjoint, Collateral, Open and Endarch",
        ),
        opt("c", "Radial, Polyarch र Exarch", "Radial, Polyarch and Exarch"),
        opt(
          "d",
          "Ring मा व्यवस्थित तर Closed (Cambium रहित)",
          "Arranged in a ring but Closed (without cambium)",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Scattered र Closed Monocot stem को लक्षण हो, Exarch होइन (Exarch जरामा हुन्छ)।",
            en: "Scattered and closed applies to monocot stems, while exarch occurs in roots.",
          },
          c: {
            ne: "Radial, Polyarch र Exarch जरा (**Monocot Root**) को पहिचान हो।",
            en: "Radial, polyarch and exarch bundles belong to monocot roots.",
          },
          d: {
            ne: "Dicot stem मा **Vascular cambium** हुने हुँदा bundle **Open** हुन्छ (द्वितीयक वृद्धिका लागि)।",
            en: "Dicot stems contain vascular cambium between xylem and phloem, making them open.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-acc-principles",
    code: "c11-acc-t5-bank-reconciliation-rectification-errors",
    titleNe: "बैंक हिसाब मिलान विवरण (BRS) र गल्ती सुधार (Rectification of Errors)",
    titleEn: "Bank Reconciliation Statement (BRS) & Rectification of Accounting Errors",
    prefix: "NEB 11 Account 5: BRS & Error Rectification",
    lessonNe: [
      p(
        "**Cash Book (बैंक महल)** र बैंकले दिने **Pass Book / Bank Statement** बीच मितिको फरक (Timing difference), सीधै बैंकले काटेको/जम्मा गरेको रकम र त्रुटिका कारणले भिन्नता आउँदा **BRS (Bank Reconciliation Statement)** बनाइन्छ।",
      ),
      table(
        ["घटना (Transaction)", "Cash Book (Dr. Balance) बाट सुरु गर्दा", "Pass Book (Cr. Balance) बाट सुरु गर्दा"],
        [
          ["Cheque issued तर भुक्तानी नभएको (Unpresented)", "**Add (+)** गर्ने (बैंकमा घटेन)", "**Less (−)** गर्ने"],
          ["Cheque deposited तर संकलन नभएको (Uncollected)", "**Less (−)** गर्ने (बैंकमा चढेन)", "**Add (+)** गर्ने"],
          ["बैंकले ब्याज दियो वा ग्राहकले सीधै जम्मा गर्यो", "**Add (+)** गर्ने", "**Less (−)** गर्ने"],
          ["Bank charges वा Standing order भुक्तानी", "**Less (−)** गर्ने", "**Add (+)** गर्ने"],
        ],
        "BRS को सुनौलो नियम (अर्को पुस्तक जुन बिन्दुमा छ, त्यहीँ पुर्याऊ!)",
      ),
      callout(
        "tip",
        "**Rectification of Errors मुख्य सूत्र:** One-sided errors (Trial Balance असमान बनाउने — जस्तै Casting/Posting गल्ती) सच्याउन **Suspense Account** प्रयोग हुन्छ; Two-sided errors (Omission, Commission, Principle — जस्तै मेसिनरी किन्दा Wages वा Purchases डेबिट गरिनु) ले Trial Balance नबिगार्ने हुँदा सीधा **Journal Entry** बाट सच्याइन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "The golden rule for **BRS** is **Start book = Action target**: if you start from **Cash Book Debit (favourable) balance**, adjust it to match what the **Pass Book** shows; if **Overdraft** is given, reverse the sign (or treat overdraft as negative).",
      ),
      p(
        "For **Rectification of Errors**: (1) Write the **Wrong Entry** actually passed, (2) Write the **Correct Entry** that should have been passed, and (3) Cancel wrong debits/credits and insert missing ones to get the **Rectifying Journal Entry**.",
      ),
    ],
    noteNe: [
      p(
        "**Error of Principle (सिद्धान्तको गल्ती):** पुँजीगत खर्च (Capital Expenditure, जस्तै रु. $50,000$ को फर्निचर वा मेसिन खरिद) लाई आयगत खर्च (**Purchases वा Repairs Account**) मा डेबिट गर्नु Trial Balance मा देखिँदैन — सच्याउन *Machinery A/c Dr. / To Purchases (or Repairs) A/c* लेखिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "**Trial Balance check trap:** An error of **complete omission** or **compensating error** or **error of principle** does **not** disturb the agreement of a Trial Balance, whereas partial omission or wrong-side posting opens a **Suspense Account**.",
      ),
    ],
    exampleNe: [
      p("मेसिनरी जडान खर्च रु. $4,000$ लाई गल्तीले **Wages Account** मा डेबिट गरिएछ। सुधार जर्नल प्रविष्टि लेख्नुहोस्।"),
      step(
        1,
        "सम्पत्ति खरिद/जडान पुँजीगत खर्च भएकाले `Machinery A/c Dr. 4,000` हुनुपर्थ्यो। सुधार प्रविष्टि: **Machinery A/c Dr. 4,000 / To Wages A/c 4,000**।",
      ),
    ],
    exampleEn: [
      p(
        "Cash Book bank Dr. balance = Rs. $25,000$. Cheques issued but not presented = Rs. $6,000$; Bank charges debited in Pass Book = Rs. $500$. Find Pass Book balance.",
      ),
      step(1, "$25,000 + 6,000 - 500 = \\mathbf{\\text{Rs. } 30,500}$ (Credit balance as per Pass Book)."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "Cash Book अनुसार बैंकको अनुकुल (Debit) मौज्दात **रु. $40,000$** छ। यदि **रु. $8,000$** का चेक काटिएका तर बैंकबाट भुक्तानी नभएका (Unpresented) र **रु. $3,000$** का चेक जम्मा गरिएका तर संकलन नभएका (Uncredited) छन् भने **Pass Book अनुसार मौज्दात (रु. मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Cash Book shows a favourable (Debit) bank balance of **Rs. 40,000**. Cheques issued but not presented for payment total **Rs. 8,000**, and cheques deposited but not yet cleared total **Rs. 3,000**. Calculate the **Pass Book balance (in Rs.)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 45000,
        tolerance: 0,
        explanation: {
          ne: [p("$40,000 + 8,000 - 3,000 = \\text{रु. } 45,000$।")],
          en: [p("$40,000 + 8,000 - 3,000 = \\text{Rs. } 45,000$ (Credit balance).")],
        },
      },
    },
  },
];

/**
 * Wave 11 (Part B) — 3 NEB Class 12 Biology & Cost Accountancy topics.
 */
export const NEB12_WAVE11_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c12-bio-botany",
    code: "c12-bio-t4-cellular-respiration-glycolysis-krebs-atp",
    titleNe: "कोशीय श्वसन: Glycolysis, Krebs Cycle, ETS र ATP ऊर्जा गणना",
    titleEn: "Cellular Respiration: Glycolysis, Krebs Cycle, Electron Transport System & ATP Balance",
    prefix: "NEB 12 Biology 6: Cellular Respiration & ATP",
    lessonNe: [
      p(
        "ग्लुकोज ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) को ऑक्सीकरणबाट कोषीय ऊर्जा (**ATP**) प्राप्त हुने प्रक्रिया नै कोशीय श्वसन हो। अक्सिजनको उपस्थितिमा हुने **Aerobic Respiration** ले १ अणु ग्लुकोजबाट करिब **$36$–$38$ ATP** दिन्छ भने अक्सिजनरहित **Anaerobic / Fermentation** ले केवल **$2$ ATP** मात्र दिन्छ।",
      ),
      m(
        "\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\longrightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + 38\\text{ ATP (or 36 ATP)}",
      ),
      table(
        ["चरण (Stage)", "कोषभित्रको स्थान (Site)", "मुख्य उत्पादन / निष्कर्ष"],
        [
          [
            "**१. Glycolysis (EMP Path)**",
            "**Cytoplasm / Cytosol**",
            "$1$ Glucose $\\rightarrow 2$ **Pyruvate**, नेट **$2$ ATP** + $2$ NADH (O₂ नचाहिने!)",
          ],
          [
            "**२. Link Reaction & Krebs (TCA)**",
            "**Mitochondrial Matrix**",
            "Acetyl-CoA प्रवेश; $\\text{CO}_2$ निस्कन्छ; $1$ Pyruvate बाट $4$ NADH, $1$ $\\text{FADH}_2$, $1$ GTP/ATP",
          ],
          [
            "**३. Electron Transport System (ETS)**",
            "**Inner Mitochondrial Membrane (Cristae)**",
            "अक्सिजन अन्तिम e⁻ ग्राहक; $1\\text{ NADH} \\approx 3\\text{ ATP}$, $1\\text{ FADH}_2 \\approx 2\\text{ ATP}$",
          ],
        ],
        "Aerobic Respiration का तीन प्रमुख चरण — NEB Class 12 & CEE High-Yield",
      ),
    ],
    lessonEn: [
      p(
        "Recall the classical NEB ATP accounting per glucose molecule ($1\\text{ NADH} \\rightarrow 3\\text{ ATP}$, $1\\text{ FADH}_2 \\rightarrow 2\\text{ ATP}$): Glycolysis yields **$2$ ATP + $2$ NADH**; Link reaction yields **$2$ NADH**; two turns of the **Krebs Cycle** yield **$2$ GTP (ATP) + $6$ NADH + $2$ $\\text{FADH}_2$** — totaling **$38$ ATP** (or $36$ ATP if cytosolic NADH uses the glycerol-3-phosphate shuttle).",
      ),
      p(
        "**Respiratory Quotient ($RQ$):** $\\text{RQ} = \\frac{\\text{Volume of CO}_2\\text{ evolved}}{\\text{Volume of O}_2\\text{ consumed}}$ equals **$1.0$** for carbohydrates, **$\\approx 0.7$** for fats, **$\\approx 0.9$** for proteins, and **$\\infty$** in anaerobic respiration.",
      ),
    ],
    noteNe: [
      p(
        "**CEE / NEB Trap:** Krebs cycle को सबै इन्जाइमहरू Mitochondrial Matrix मा हुन्छन् तर एउटा मात्र अपवाद **Succinate Dehydrogenase** चाहिँ Inner Mitochondrial Membrane मा टाँसिएर रहन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Why is **Glycolysis** universal across aerobes and anaerobes? Because its $10$-step cytosolic enzyme pathway requires **no oxygen** and operates before pyruvate either enters mitochondria or undergoes alcoholic/lactic fermentation.",
      ),
    ],
    exampleNe: [
      p(
        "मानिसको मांसपेशीमा तीव्र दौडपछि अक्सिजन अभावमा **Lactic Acid** जम्दा बाउँडिने समस्या हुन्छ — त्यतिबेला १ अणु ग्लुकोजबाट कति नेट ATP बन्छ ?",
      ),
      step(
        1,
        "अक्सिजन बिना Glycolysis मात्र चल्छ र Pyruvate lactate मा बदलिन्छ; तसर्थ नेट लाभ केवल **$2$ ATP** मात्र हुन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "Calculate the Respiratory Quotient ($RQ$) if a germinating starchy seed releases $45\\text{ mL}$ $\\text{CO}_2$ while consuming $45\\text{ mL}$ $\\text{O}_2$.",
      ),
      step(1, "$RQ = 45 / 45 = \\mathbf{1.0}$ (characteristic of carbohydrate substrate)."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "कोषभित्र **Glycolysis** प्रक्रिया कहाँ सम्पन्न हुन्छ र $1$ अणु ग्लुकोजबाट नेट कति प्रत्यक्ष (Substrate-level) ATP प्राप्त हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Where does **Glycolysis** take place in a eukaryotic cell, and what is its net direct ATP gain per glucose molecule?",
        ),
      ],
      options: [
        opt("a", "Mitochondrial Matrix मा, $36$ ATP", "Mitochondrial Matrix, 36 ATP"),
        opt("b", "Cytoplasm (Cytosol) मा, नेट $2$ ATP", "Cytoplasm (Cytosol), net 2 ATP"),
        opt("c", "Cristae मा, नेट $4$ ATP", "Cristae, net 4 ATP"),
        opt("d", "Chloroplast Stroma मा, नेट $2$ ATP", "Chloroplast Stroma, net 2 ATP"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Mitochondrial Matrix मा **Krebs Cycle** हुन्छ र $36$–$38$ त पूरा Aerobic श्वसनको कुल योग हो।",
            en: "The Krebs cycle occurs in the mitochondrial matrix, and 36–38 ATP is the entire aerobic total.",
          },
          c: {
            ne: "Cristae मा ETS चल्छ; Glycolysis मा $4$ ATP बने पनि $2$ ATP खर्च हुने हुँदा नेट **$2$ ATP** हुन्छ।",
            en: "ETS runs on cristae; glycolysis produces 4 ATP gross but consumes 2 ATP, leaving a net of 2 ATP.",
          },
          d: {
            ne: "Chloroplast Stroma मा प्रकाश संश्लेषणको **Calvin Cycle** चल्छ, श्वसन होइन।",
            en: "The chloroplast stroma hosts the Calvin cycle of photosynthesis, not glycolysis.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-bio-botany",
    code: "c12-bio-t5-biotechnology-recombinant-dna-pcr-gmo",
    titleNe: "जैवप्रविधि (Biotechnology): Recombinant DNA, PCR, Tissue Culture र कृषि उपयोग",
    titleEn: "Biotechnology: Recombinant DNA Technology, PCR, Plant Tissue Culture & GMO Applications",
    prefix: "NEB 12 Biology 7: rDNA, PCR & Biotech",
    lessonNe: [
      p(
        "**Biotechnology** ले जीव, कोष वा अणु (DNA/इन्जाइम) को उपयोग गरी मानव उपयोगी औषधि (जस्तै मानव **Insulin — Humulin**), रोगप्रतिरोधी बाली (**Bt-Cotton / Golden Rice**) र रोग निदान (**PCR**) सम्भव बनाउँछ।",
      ),
      list([
        "**आणविक कैँची (Restriction Endonucleases):** जस्तै **EcoRI**, जसले विशेष **Palindromic sequence** ($5'\\text{-GAATTC-}3'$) मा काटेर *Sticky ends* बनाउँछ; **DNA Ligase** ले चाहेको जिन र **Plasmid vector (जस्तै pBR322)** जोड्छ।",
        "**PCR (Polymerase Chain Reaction):** Kary Mullis द्वारा विकसित DNA का करोडौँ प्रतिलिपि बनाउने विधि — ३ चरण: **(1) Denaturation ($94^\\circ\\text{C}$)**, **(2) Annealing ($50$–$60^\\circ\\text{C}$)** र **(3) Extension ($72^\\circ\\text{C}$, तापप्रतिरोधी *Taq Polymerase* बाट)**।",
        "**Plant Tissue Culture (Micropropagation):** विरुवाको सानो भाग (**Explant**) मा **Totipotency** (सम्पूर्ण बोट बन्ने क्षमता) प्रयोग गरी MS Medium मा **Callus** वा भाइरसरहित बिरुवा (अलैँची, केरा, सुनाखरी) उत्पादन गरिन्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "**Three Pillars for NEB Class 12 Biology:**\n1. **rDNA Toolkit:** *Restriction enzymes* cut palindromic DNA sites; *DNA ligase* seals sugar-phosphate backbones into plasmid vectors (*Ti-plasmid* of *Agrobacterium tumefaciens* is nature's genetic engineer for dicots).\n2. **PCR Thermal Cycle:** **Denature** ($94^\\circ\\text{C}$) $\\rightarrow$ **Anneal** primers ($55^\\circ\\text{C}$) $\\rightarrow$ **Extend** ($72^\\circ\\text{C}$ via thermostable **Taq polymerase** from *Thermus aquaticus*). After $n$ cycles, DNA copies amplify by **$2^n$**.\n3. **Biopharma & Agri-Biotech:** *Golden Rice* (enriched with $\\beta$-carotene for Vitamin A), *Bt-crops* (*Bacillus thuringiensis* crystal toxin gene), and recombinant human insulin.",
      ),
    ],
    noteNe: [
      p(
        "**PCR गणना सूत्र:** $n$ चक्रपछि DNA अणु सङ्ख्या $= \\mathbf{2^n}$ हुन्छ। जस्तै $10$ चक्रमा $2^{10} = 1024$ प्रतिलिपि बन्छन्, र **Taq Polymerase** नहालेमा $94^\\circ\\text{C}$ तापमै सामान्य इन्जाइम नष्ट हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Gel Electrophoresis rule:** DNA is negatively charged (phosphate groups), so fragments migrate toward the **anode (+)**; smaller fragments travel faster and farther down the agarose gel.",
      ),
    ],
    exampleNe: [
      p(
        "यदि एउटा मात्र लक्ष्य DNA खण्डबाट सुरु गरी **PCR** मेसिनमा लगातार **$5$ चक्र** चलाइयो भने जम्मा कति प्रतिलिपि (copies) बन्छन् ?",
      ),
      step(1, "प्रति चक्र सङ्ख्या दोब्बर हुने हुँदा $\\text{Copies} = 2^5 = \\mathbf{32}$ प्रतिलिपि तयार हुन्छन्।"),
    ],
    exampleEn: [
      p(
        "Which bacterium provides the Ti-plasmid widely used to transfer desirable genes into dicot crop plants?",
      ),
      step(
        1,
        "***Agrobacterium tumefaciens*** carries the Tumor-inducing (Ti) plasmid (disarmed before agricultural gene delivery).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p("**PCR** प्रविधिमा $72^\\circ\\text{C}$ उच्च तापक्रममा नबिग्रने र नयाँ DNA तन्तु बनाउने मुख्य इन्जाइम कुन हो ?"),
      ],
      en: [
        p(
          "Which thermostable enzyme extends primers at $72^\\circ\\text{C}$ during **Polymerase Chain Reaction (PCR)**?",
        ),
      ],
      options: [
        opt("a", "DNA Ligase", "DNA Ligase"),
        opt("b", "EcoRI Endonuclease", "EcoRI Endonuclease"),
        opt("c", "Taq DNA Polymerase", "Taq DNA Polymerase"),
        opt("d", "Reverse Transcriptase", "Reverse Transcriptase"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "DNA Ligase ले दुई DNA खण्डको Nick जोड्छ, PCR मा उच्च तापमा तन्तु बनाउँदैन।",
            en: "DNA ligase joins DNA fragments rather than synthesizing strands at high temperature in PCR.",
          },
          b: {
            ne: "EcoRI आनुवंशिक कैँची (Restriction enzyme) हो जसले DNA काट्छ।",
            en: "EcoRI is a restriction endonuclease that cuts DNA at palindromic sites.",
          },
          d: {
            ne: "Reverse Transcriptase ले RNA बाट cDNA बनाउँछ, मानक PCR मा तापप्रतिरोधी हुँदैन।",
            en: "Reverse transcriptase synthesizes cDNA from RNA and is not the thermostable PCR polymerase.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-acc-cost",
    code: "c12-acc-t4-cost-sheet-fifo-lifo-overhead",
    titleNe: "लागत तालिका (Cost Sheet), स्टक मूल्याङ्कन (FIFO/LIFO) र Overhead बाँडफाँट",
    titleEn: "Cost Sheet Preparation, Inventory Valuation (FIFO/LIFO) & Overhead Apportionment",
    prefix: "NEB 12 Account 5: Cost Sheet & Inventory",
    lessonNe: [
      p(
        "निर्माण कम्पनीमा प्रत्येक एकाइको उत्पादन लागत, नाफा र बिक्री मूल्य पत्ता लगाउन **Cost Sheet** तयार गरिन्छ। Cost Sheet को क्रमबद्ध संरचना सम्झन सके NEB Class 12 को पूरा अङ्क सजिलै आउँछ:",
      ),
      m(
        "\\text{Prime Cost} = \\text{Direct Materials Consumed} + \\text{Direct Labour} + \\text{Direct Expenses}",
      ),
      m(
        "\\text{Works (Factory) Cost} = \\text{Prime Cost} + \\text{Factory Overhead} + \\text{Op. WIP} - \\text{Cl. WIP}",
      ),
      table(
        ["चरण / शीर्षक", "समावेश खर्च र समायोजन", "उदाहरण / ध्यान दिनुपर्ने"],
        [
          [
            "**१. Direct Material Consumed**",
            "$\\text{Opening RM} + \\text{Purchases} + \\text{Carriage Inward} - \\text{Closing RM}$",
            "Scrap बिक्री भए Factory Cost बाट घटाउने",
          ],
          [
            "**२. Cost of Production**",
            "$\\text{Works Cost} + \\text{Office \\& Administration Overhead}$",
            "कार्यालय भाडा, लेखापाल तलब",
          ],
          [
            "**३. Cost of Goods Sold (COGS)**",
            "$\\text{Cost of Production} + \\text{Op. Finished Goods} - \\text{Cl. Finished Goods}$",
            "बिक्री भएको मालको वास्तविक लागत",
          ],
          [
            "**४. Total Cost & Sales**",
            "$\\text{COGS} + \\text{Selling \\& Distribution Overhead} + \\text{Profit}$",
            "विज्ञापन, सेल्समेन कमिसन, Carriage Outward",
          ],
        ],
        "NEB Class 12 Cost Sheet ढाँचा",
      ),
    ],
    lessonEn: [
      p(
        "**FIFO vs LIFO Stock Ledger (Store Card):**\n- **FIFO (First-In, First-Out):** Oldest purchase lot is issued first to production; therefore **closing stock is valued at latest purchase prices** (gives higher closing inventory and profit during inflation, and is allowed under Nepal NAS / IFRS!).\n- **LIFO (Last-In, First-Out):** Latest receipt batch is issued first; closing inventory reflects oldest prices.",
      ),
      callout(
        "warning",
        "**NEB Exam Exclusion Trap:** Purely financial items such as **Dividend paid, Income tax, Interest on debentures, Goodwill written off, Donation, and Discount on issue of shares** NEVER enter a Cost Sheet (they appear only in Cost-Financial Reconciliation Statement!).",
      ),
    ],
    noteNe: [
      p(
        "**Cost of Goods Sold नाफा सूत्र:** यदि Sales मा $20\\%$ नाफा (**$20\\%$ on Sales**) दिइएको छ तर तिमीसँग Total Cost छ भने $\\text{Profit} = \\text{Total Cost} \\times \\frac{20}{100 - 20} = \\mathbf{25\\%\\text{ on Cost}}$ हुन्छ — यो NEB मा बारम्बार आउने ट्रिक हो!",
      ),
    ],
    noteEn: [
      p(
        "**Margin conversion trick:** A profit of $\\frac{1}{5}$ ($20\\%$) on **Sales** equals $\\frac{1}{5 - 1} = \\frac{1}{4}$ ($25\\%$) on **Total Cost**!",
      ),
    ],
    exampleNe: [
      p(
        "यदि Direct Material Consumed रु. $1,20,000$, Direct Wages रु. $80,000$ र Factory Overhead रु. $50,000$ छ (WIP शून्य छ) भने **Prime Cost** र **Factory Cost** कति हुन्छन् ?",
      ),
      step(
        1,
        "$\\text{Prime Cost} = 1,20,000 + 80,000 = \\mathbf{\\text{रु. } 2,00,000}$; $\\text{Factory Cost} = 2,00,000 + 50,000 = \\mathbf{\\text{रु. } 2,50,000}$।",
      ),
    ],
    exampleEn: [
      p(
        "Purchases: Jan 1 ($100$ units @ Rs. $10$), Jan 10 ($100$ units @ Rs. $14$). On Jan 15, $120$ units are issued under **FIFO**. Find closing stock value.",
      ),
      step(
        1,
        "Under FIFO, $100$ units @ $10$ + $20$ units @ $14$ are issued; remaining **$80$ units @ Rs. $14$ = Rs. $1,120$**.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "कुनै उत्पादनको **Prime Cost रु. $3,00,000$**, Factory Overhead **रु. $60,000$**, र Office Overhead **रु. $40,000$** छ (WIP र Finished Goods स्टक शून्य छ)। यदि कम्पनीले Total Cost मा **$20\\%$ नाफा** जोड्छ भने **बिक्री मूल्य (Sales, रु. मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A product has **Prime Cost = Rs. 3,00,000**, **Factory Overhead = Rs. 60,000**, and **Office Overhead = Rs. 40,000** (no opening/closing WIP or finished goods, and zero selling overhead). If profit is **20% on Total Cost**, find the **Selling Price (in Rs.)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 480000,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "Total Cost $= 3,00,000 + 60,000 + 40,000 = \\text{रु. } 4,00,000$। नाफा $= 20\\%\\text{ of } 4,00,000 = 80,000 \\implies \\text{Sales} = \\text{रु. } 4,80,000$।",
            ),
          ],
          en: [
            p(
              "Total Cost $= 3,00,000 + 60,000 + 40,000 = \\text{Rs. } 4,00,000$. Profit $= 20\\% = 80,000 \\implies \\text{Sales} = \\text{Rs. } 4,80,000$.",
            ),
          ],
        },
      },
    },
  },
];

/**
 * Wave 11 (Part C) — 3 School Foundations / BLE Class 8 high-search topics
 * (Nepal Geography & Rivers, Nepali Grammar Karak/Samas/Sandhi, BLE Mensuration).
 */
export const FOUNDATIONS_WAVE11_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "fnd-ble-core",
    code: "fnd-ble-t7-nepal-geography-rivers-climate-zones",
    titleNe: "नेपालको भूगोल, ३ नदी प्रणाली र ५ हावापानी क्षेत्र (BLE कक्षा ६–८ सामाजिक)",
    titleEn: "Geography of Nepal: Three River Systems, Ecological Belts & Five Climate Zones",
    prefix: "BLE Class 8 Geography: Nepal Regions & Rivers",
    lessonNe: [
      p(
        "नेपाल क्षेत्रफल ($1,47,516\\text{ वर्ग कि.मि.}$) मा सानो भए पनि उचाइ ६० मिटर (झापाको केचनाकवल/धनुषाको मुसहरनिया $59$ मि.) देखि विश्वको सर्वोच्च शिखर **सगरमाथा ($8,848.86\\text{ मि.}$)** सम्म फैलिएको विविधतापूर्ण देश हो।",
      ),
      table(
        ["भौगोलिक प्रदेश / नदी प्रणाली", "क्षेत्रफल र उचाइ", "प्रमुख नदी / विशेषता"],
        [
          [
            "**हिमाली प्रदेश (Mountain)**",
            "$15\\%$ क्षेत्रफल ($3,000$–$8,848.86\\text{ मि.}$)",
            "यार्सागुम्बा, चौँरी, विश्वका १० अग्ला मध्ये **८** हिमाल (सगरमाथा, कञ्चनजङ्घा, ल्होत्से, मकालु, चोयु, धौलागिरी, मनास्लु, अन्नपूर्ण)",
          ],
          [
            "**पहाडी प्रदेश (Hill)**",
            "$68\\%$ क्षेत्रफल ($600$–$3,000\\text{ मि.}$)",
            "काठमाडौं र पोखरा उपत्यका; सबैभन्दा बढी विविधता र बस्ती",
          ],
          [
            "**तराई प्रदेश (Terai)**",
            "$17\\%$ क्षेत्रफल ($59$–$600\\text{ मि.}$)",
            "नेपालको अन्न भण्डार (Granary of Nepal), बाक्लो जनघनत्व",
          ],
          [
            "**कोशी / गण्डकी / कर्णाली**",
            "सप्तकोशी ($7$), सप्तगण्डकी ($7$), कर्णाली",
            "सबैभन्दा ठूलो **कोशी**, सबैभन्दा गहिरो **गण्डकी**, सबैभन्दा लामो **कर्णाली ($507\\text{ कि.मि.}$)**",
          ],
        ],
        "नेपालको भौगोलिक र नदी प्रणाली सारांश (BLE & लोकसेवा उपयोगी)",
      ),
    ],
    lessonEn: [
      p(
        "Nepal spans **$800\\text{ km}$ East–West** and ~$193\\text{ km}$ North–South, rising across five distinct climate zones within $200\\text{ km}$: **Sub-tropical** ($<1200\\text{ m}$ Terai/Dun valleys), **Warm Temperate** ($1200$–$2100\\text{ m}$), **Cool Temperate** ($2100$–$3300\\text{ m}$), **Alpine** ($3300$–$5000\\text{ m}$ alpine meadows), and **Tundra / Nival** ($>5000\\text{ m}$ perpetual snow line).",
      ),
      callout(
        "note",
        "**Nepal River Grading & Quick Fact:** First-grade snow-fed perennial rivers originate in the Himalayas (**Koshi, Gandaki, Karnali, Mahakali**); second-grade rivers originate in Mahabharat hills (Mechi, Kankai, Bagmati, Tinau, Rapti, Babai). Nepal's total **East–West Highway (Mahendra Rajmarg)** runs across the Terai plains from Kakarbhitta to Gaddachauki.",
      ),
    ],
    noteNe: [
      p(
        "**सप्तकोशीका ७ सहायक नदी:** इन्द्रावती, सुनकोशी, तामाकोशी, लिखु, दूधकोशी, अरुण र तमोर (अरुण सबैभन्दा लामो सहायक हो भने सप्तकोशी पूर्वी नेपालको सबैभन्दा ठूलो जलभण्डार हो)।",
      ),
    ],
    noteEn: [
      p(
        "**Key numbers to memorize:** Mountain = **$15\\%$** area, Hill = **$68\\%$**, Terai = **$17\\%$**. Longest river inside Nepal = **Karnali ($507\\text{ km}$)**; deepest = **Gandaki**; largest drainage basin = **Koshi**.",
      ),
    ],
    exampleNe: [
      p(
        "यदि तिमी $1,600\\text{ मिटर}$ उचाइमा रहेको काठमाडौं र पोखरा आसपासमा बस्छौ भने त्यो कुन हावापानी र भौगोलिक प्रदेशमा पर्छ ?",
      ),
      step(
        1,
        "$600$–$3,000\\text{ मि.}$ भएकाले यो **पहाडी प्रदेश** र $1,200$–$2,100\\text{ मि.}$ बीच पर्ने **न्यानो समशीतोष्ण (Warm Temperate)** हावापानी क्षेत्र हो।",
      ),
    ],
    exampleEn: [
      p("Name Nepal's highest, largest-basin, deepest, and longest river inside Nepal respectively."),
      step(
        1,
        "Highest peak: **Sagarmatha ($8,848.86\\text{ m}$)**; Largest river: **Koshi**; Deepest: **Gandaki**; Longest: **Karnali ($507\\text{ km}$)**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("नेपालको भौगोलिक विभाजन अनुसार कुन प्रदेशले देशको सबैभन्दा बढी क्षेत्रफल (**$68\\%$**) ओगटेको छ ?")],
      en: [p("Which ecological belt covers the largest land area (**68%**) of Nepal?")],
      options: [
        opt("a", "हिमाली प्रदेश (Mountain Region)", "Mountain Region (Himal)"),
        opt("b", "पहाडी प्रदेश (Hill Region)", "Hill Region (Pahad)"),
        opt("c", "तराई प्रदेश (Terai Region)", "Terai Region"),
        opt("d", "भित्री मधेस मात्र (Inner Terai only)", "Inner Terai only"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "हिमाली प्रदेशले नेपालको करिब **$15\\%$** क्षेत्रफल ओगट्छ।",
            en: "The Mountain region covers roughly 15% of Nepal.",
          },
          c: {
            ne: "तराई प्रदेशले नेपालको करिब **$17\\%$** क्षेत्रफल ओगट्छ।",
            en: "The Terai region covers roughly 17% of Nepal.",
          },
          d: {
            ne: "भित्री मधेस तराई/चुरे-महाभारत उपत्यका खण्डभित्र पर्छ, $68\\%$ पहाडी क्षेत्र हो।",
            en: "Inner Terai valleys are only part of the southern belt, whereas the Hill region accounts for 68%.",
          },
        }),
      },
    },
  },
  {
    parentCode: "fnd-ble-core",
    code: "fnd-ble-t8-nepali-karak-bibhakti-samas-sandhi",
    titleNe: "नेपाली व्याकरण: कारक, विभक्ति, समास र सन्धि (कक्षा ६–८ BLE र SEE आधार)",
    titleEn: "Nepali Grammar Essentials: Karak, Bibhakti, Samas & Sandhi for School Exams",
    prefix: "BLE Class 8 Nepali Grammar: Karak & Samas",
    lessonNe: [
      p(
        "नेपाली व्याकरणमा शुद्ध वाक्य बनाउन **कारक (Case)** र **विभक्ति (Case markers)** तथा शब्द निर्माणमा **समास (Compounding)** र **सन्धि (Sound joining)** को ज्ञान हुनै पर्छ।",
      ),
      table(
        ["कारक", "विभक्ति चिह्न", "उदाहरण र पहिचान प्रश्न"],
        [
          ["**१. कर्ता कारक**", "शून्य ($\u2205$) वा **ले**", "*किसान**ले** खेत जोते।* (कसले ?)"],
          [
            "**२. कर्म कारक**",
            "शून्य वा **लाई**",
            "*भाइले **किताब** पढ्यो / आमाले छोरा**लाई** बोलाउनुभयो।* (के / कसलाई ?)",
          ],
          ["**३. करण कारक**", "**ले, बाट, द्वारा** (साधन)", "*कलम**ले** लेख्यो / बस**बाट** आयो।* (के साधनले ?)"],
          ["**४. सम्प्रदान कारक**", "**लाई, निम्ति, लागि**", "*गरीब**लाई** कपडा दिइयो।* (कसका निम्ति ?)"],
          [
            "**५. अपादान कारक**",
            "**बाट, देखि** (छुट्टिने)",
            "*रुख**बाट** पात झर्यो / हिमाल**देखि**।* (कहाँबाट अलग ?)",
          ],
          ["**६. अधिकरण कारक**", "**मा, माथि, तिर, भित्र**", "*चरा गुँड**मा** बस्यो।* (कहाँ / स्थान ?)"],
        ],
        "नेपाली ६ कारक र विभक्ति — एउटै तालिकामा प्रष्ट",
      ),
    ],
    lessonEn: [
      p(
        "**Distinguishing `-ले` and `-बाट` easily:**\n- **Karta vs Karan (`-ले`):** If `-ले` marks the **doer** (*राम**ले** भात खायो*), it is **कर्ता कारक**; if `-ले` marks the **tool/instrument** (*हँसिया**ले** घाँस काट्यो*), it is **करण कारक**.\n- **Karan vs Apadan (`-बाट`):** If `-बाट` marks the **means of action** (*कलमबाट लेख्यो*), it is **करण**; if `-बाट` marks **separation or starting point** (*घरबाट गयो / रुखबाट खस्यो*), it is **अपादान**.",
      ),
      p(
        "**Samas vs Sandhi:** **Sandhi** blends two adjacent sounds (वर्णहरू) — *विद्या + आलय = विद्यालय* (दीर्घ सन्धि); **Samas** merges two meaningful words dropping vibhakti — *माता र पिता = मातापिता* (**द्वन्द्व समास**), *नीलो कमल = नीलकमल* (**कर्मधारय**), *दश आनन भएको = दशानन* (**बहुव्रीहि**)।",
      ),
    ],
    noteNe: [
      p(
        "**परीक्षा जाल:** *'ऊ काठमाडौंबाट आयो'* र *'ऊ कलमले लेख्छ'* मध्ये पहिलो **अपादान** (छुट्टिएको स्थान) र दोस्रो **करण** (लेख्ने साधन) कारक हुन्!",
      ),
    ],
    noteEn: [
      p(
        "**Quick Samas shortcut:** When both words carry equal weight joined by *र* (*हावापानी, दाजुभाइ*), pick **द्वन्द्व समास**; when the first word is a number (*त्रिभुज, चौबाटो, पञ्चरत्न*), pick **द्विगु समास**.",
      ),
    ],
    exampleNe: [
      p("'विद्यार्थीले **चक्कुले** स्याउ काट्यो।' यस वाक्यमा रेखांकित शब्द **'चक्कुले'** कुन कारक र विभक्ति हो ?"),
      step(
        1,
        "चक्कु काट्ने **साधन** (instrument) भएको हुनाले **करण कारक, तृतीया विभक्ति ('ले')** हो (जबकि 'विद्यार्थीले' कर्ता कारक हो)।",
      ),
    ],
    exampleEn: [
      p("Break down the compound word **'मातापिता'** (Samas Vigraha) and name its Samas type."),
      step(
        1,
        "*माता र पिता = मातापिता* — both terms hold equal importance, so it is **द्वन्द्व समास (Dwandwa Samas)**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("'रुखबाट पहेँलो पात झर्यो।' यस वाक्यमा **'रुखबाट'** कुन कारक हो ?")],
      en: [
        p(
          "In the Nepali sentence 'रुखबाट पहेँलो पात झर्यो।' (A yellow leaf fell from the tree), which Karak is **'रुखबाट'**?",
        ),
      ],
      options: [
        opt("a", "करण कारक (साधन)", "Karan Karak (Instrument)"),
        opt("b", "अपादान कारक (छुट्टिने भाव)", "Apadan Karak (Separation)"),
        opt("c", "अधिकरण कारक (स्थान)", "Adhikaran Karak (Location)"),
        opt("d", "सम्प्रदान कारक (दिने भाव)", "Sampradan Karak (Recipient)"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "रुख काम गर्ने साधन होइन, पात रुखबाट अलग भएको छ।",
            en: "The tree is not a tool here; the leaf physically separates from it.",
          },
          c: {
            ne: "अधिकरण कारकमा 'मा / भित्र / माथि' जस्ता विभक्ति लाग्छन्।",
            en: "Adhikaran uses locative markers like -मा or -माथि.",
          },
          d: {
            ne: "सम्प्रदान कसैलाई केही दिँदा वा कसैको निम्ति कार्य गर्दा प्रयोग हुन्छ।",
            en: "Sampradan indicates a recipient (-लाई / -लागि).",
          },
        }),
      },
    },
  },
  {
    parentCode: "fnd-ble-core",
    code: "fnd-ble-t9-ble-mensuration-triangles-pythagoras-model",
    titleNe: "BLE ज्यामिति र क्षेत्रमिति: पाइथागोरस प्रमेय, समतल आकृति र ठोसको आयतन",
    titleEn: "BLE Geometry & Mensuration: Pythagoras Theorem, Area of Polygons & Prism Volume",
    prefix: "BLE Class 8 Mensuration: Pythagoras & Solids",
    lessonNe: [
      p(
        "दैनिक जीवनमा जग्गा नाप्न, कोठामा रङ लगाउन वा ट्याङ्कीको पानी अटाउने क्षमता निकाल्न **क्षेत्रमिति (Mensuration)** प्रयोग हुन्छ। समकोण त्रिभुजमा भुजाको नाप पत्ता लगाउन **पाइथागोरस प्रमेय** सबैभन्दा महत्वपूर्ण सूत्र हो।",
      ),
      m(
        "h^2 = p^2 + b^2, \\qquad A_{\\text{triangle}} = \\frac{1}{2}\\times b \\times h, \\qquad V_{\\text{cuboid}} = l \\times b \\times h, \\qquad A_{\\text{circle}} = \\pi r^2",
      ),
      table(
        ["आकृति / ठोस", "क्षेत्रफल / परिमिति / आयतन सूत्र", "प्रयोग हुने प्रश्न"],
        [
          [
            "**समकोण त्रिभुज ($90^\\circ$)**",
            "कर्ण $h = \\sqrt{p^2 + b^2}$",
            "भर्याङ, रूख वा चङ्गाको उचाइ ($3\\text{-}4\\text{-}5, 5\\text{-}12\\text{-}13$)",
          ],
          [
            "**समबाहु त्रिभुज / हेरोन**",
            "क्षेत्रफल $= \\frac{\\sqrt{3}}{4}a^2$ वा $\\sqrt{s(s-a)(s-b)(s-c)}$",
            "सबै भुजा बराबर वा ३ भुजा दिइएको त्रिभुज",
          ],
          [
            "**४ भित्ता र भुइँ (4 Walls)**",
            "$A_{\\text{4 walls}} = 2h(l + b)$",
            "कोठामा रङ लगाउने वा कार्पेट बिछ्याउने खर्च",
          ],
          [
            "**बेलना (Cylinder)**",
            "$V = \\pi r^2 h$, $CSA = 2\\pi r h$, $TSA = 2\\pi r(r + h)$",
            "गोलो पानी ट्याङ्की वा पाइप क्षमता",
          ],
        ],
        "BLE कक्षा ८ क्षेत्रमिति प्रमुख सूत्र तालिका",
      ),
    ],
    lessonEn: [
      p(
        "**High-Speed BLE Exam Tips:**\n1. Memorize common **Pythagorean Triplets**: **$(3, 4, 5)$**, **$(5, 12, 13)$**, **$(8, 15, 17)$**, and **$(7, 24, 25)$** — multiples like $(6, 8, 10)$ save minutes!\n2. For **Area of $4$ Walls**, remember **Perimeter of floor $\\times$ Height** = **$2(l + b) \\times h$**; subtract window/door area before multiplying by painting rate!\n3. **Unit Guard:** Always verify whether measurements are in $\\text{cm}$ vs $\\text{m}$, and recall **$1\\text{ m}^3 = 1,000\\text{ litres}$**.",
      ),
    ],
    noteNe: [
      p(
        "**त्रिज्या र व्यास जाल:** प्रश्नमा व्यास ($d = 14\\text{ cm}$) दिएको छ भने पहिला आधा गरेर **$r = 7\\text{ cm}$** निकाल्नुहोस्, नत्र क्षेत्रफल वा आयतन ४ गुणा गल्ती आउँछ!",
      ),
    ],
    noteEn: [
      p(
        "Notice how every **uniform prism/cylinder** follows one master rule: **Volume = Base Area $\\times$ Height** and **Lateral Surface Area = Base Perimeter $\\times$ Height**!",
      ),
    ],
    exampleNe: [
      p(
        "एक कोठाको लम्बाइ $8\\text{ m}$, चौडाइ $5\\text{ m}$ र उचाइ $3\\text{ m}$ छ। यदि कोठाका **$4$ भित्ताको क्षेत्रफल** निकाल्नुपरे कति $\\text{m}^2$ हुन्छ ?",
      ),
      step(
        1,
        "$A_{\\text{4 walls}} = 2h(l + b) = 2 \\times 3 \\times (8 + 5) = 6 \\times 13 = \\mathbf{78\\text{ m}^2}$।",
      ),
    ],
    exampleEn: [
      p(
        "A $13\\text{ m}$ ladder leans against a vertical wall with its foot $5\\text{ m}$ away from the wall. How high up the wall does it reach?",
      ),
      step(
        1,
        "$p = \\sqrt{h^2 - b^2} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = \\mathbf{12\\text{ m}}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "एउटा समकोण त्रिभुजको आधार ($b$) **$12\\text{ cm}$** र लम्ब ($p$) **$5\\text{ cm}$** छ भने त्यस त्रिभुजको **कर्ण (Hypotenuse, cm मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A right-angled triangle has base **$12\\text{ cm}$** and perpendicular height **$5\\text{ cm}$**. Calculate its **hypotenuse (in cm)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 13,
        tolerance: 0,
        explanation: {
          ne: [p("$h = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = \\sqrt{169} = 13\\text{ cm}$।")],
          en: [p("$h = \\sqrt{12^2 + 5^2} = \\sqrt{169} = 13\\text{ cm}$ (5–12–13 Pythagorean triplet).")],
        },
      },
    },
  },
];

/**
 * Wave 11 (Part D) — 3 practical career & digital life skills across Programming/Office,
 * English (IELTS/PTE), and Citizen Finance/Consumer Rights.
 */
export const OPEN_SKILLS_WAVE11_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "prog-office-core",
    code: "prog-off-t7-excel-vlookup-xlookup-pivottables",
    titleNe: "Excel VLOOKUP, XLOOKUP, PivotTables र व्यावसायिक रिपोर्टिङ सीप",
    titleEn: "Excel VLOOKUP, XLOOKUP, PivotTables & Office Reporting Mastery",
    prefix: "Office Skills 7: Excel Lookups & PivotTables",
    lessonNe: [
      p(
        "नेपालका बैंक, NGO/INGO, लेखा र कर्पोरेट अफिसको अन्तर्वार्तामा सबैभन्दा बढी सोधिने Excel सीप **VLOOKUP / XLOOKUP**, **IFERROR / SUMIFS** र **PivotTable** हो — जसले हजारौँ हरफको तथ्याङ्कलाई १० सेकेन्डमै सफा रिपोर्टमा बदल्छ।",
      ),
      table(
        ["फंक्सन / उपकरण", "सही सिन्ट्याक्स / प्रयोग", "कहिले र किन प्रयोग गर्ने ?"],
        [
          [
            "**`VLOOKUP`**",
            "`=VLOOKUP(lookup_val, table, col_num, FALSE)`",
            "अन्तिममा **`FALSE` (वा `0`)** राख्न नबिर्सनुहोस् — exact match का लागि!",
          ],
          [
            "**`XLOOKUP`**",
            '`=XLOOKUP(val, lookup_col, return_col, "Not Found")`',
            "बायाँ–दायाँ दुवैतिर खोज्न मिल्ने आधुनिक सूत्र (column गन्नु पर्दैन!)",
          ],
          [
            "**`SUMIFS`**",
            '`=SUMIFS(sum_range, crit_range1, "Kathmandu")`',
            "एक वा धेरै शर्त (जस्तै जिल्ला + महिना) अनुसार कुल जोड निकाल्न",
          ],
          [
            "**PivotTable**",
            "`Insert -> PivotTable` (Rows, Columns, Values, Filters)",
            "एक लाइन सूत्र नलेखी जिल्ला/शाखा अनुसार बिक्री/खर्च सार निकाल्न",
          ],
        ],
        "नेपाल अफिस कार्यस्थलका ४ अनिवार्य Excel सीप",
      ),
    ],
    lessonEn: [
      p(
        "**Avoid the #1 VLOOKUP Mistake:** Omitting the 4th argument defaults to `TRUE` (approximate match), silently returning **wrong** student grades or staff salaries! Always write **`FALSE`** (or `0`) for exact ID/name matching, and lock your lookup range with **`$`** (e.g., `$A$2:$D$500`) before dragging down.",
      ),
      callout(
        "tip",
        '**Excel Audit Formula:** Combine `=IFERROR(VLOOKUP(A2, $F$2:$H$100, 3, FALSE), "Missing")` so missing IDs display a clean label instead of ugly `#N/A` errors on printed office reports.',
      ),
    ],
    noteNe: [
      p(
        "**VLOOKUP को सीमा:** `VLOOKUP` ले सधैँ तालिकाको **पहिलो बायाँ स्तम्भ (leftmost column)** मा मात्र खोजेर दायाँतिरको मान ल्याउँछ; बायाँतिरको मान तान्न **`INDEX-MATCH`** वा **`XLOOKUP`** चाहिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "**Pro reporting habit:** Format your source dataset as an Excel Table (**`Ctrl + T`**) before building a **PivotTable** — when new monthly rows are added, simply right-click **Refresh** and every chart/summary updates automatically.",
      ),
    ],
    exampleNe: [
      p(
        "यदि `A2:C50` तालिकामा स्तम्भ A = Roll No, स्तम्भ B = Name, स्तम्भ C = Marks छ र `E2` मा भएको Roll No को **Marks** ठ्याक्कै मिलाएर तान्न कुन सूत्र लेखिन्छ ?",
      ),
      step(
        1,
        "Marks तेस्रो स्तम्भ (`3`) मा भएकाले र exact match चाहिने हुँदा **`=VLOOKUP(E2, $A$2:$C$50, 3, FALSE)`** लेखिन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "Why does `=VLOOKUP(105, A2:C20, 2)` sometimes return the wrong person's name when IDs are unsorted?",
      ),
      step(
        1,
        "Because omitting the 4th argument defaults to `TRUE` (approximate match); adding **`, FALSE`** forces an exact lookup.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "Excel को **`VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])`** सूत्रमा **ठ्याक्कै मिल्ने (Exact Match)** नतिजा पाउन चौथो तर्क के राख्नुपर्छ ?",
        ),
      ],
      en: [
        p(
          "In Excel's `VLOOKUP`, what should the 4th argument (`range_lookup`) be set to for an **exact match**?",
        ),
      ],
      options: [
        opt("a", "`TRUE` वा खाली छोड्ने", "`TRUE` or leave blank"),
        opt("b", "`FALSE` वा `0`", "`FALSE` or `0`"),
        opt("c", "`EXACT` लेख्ने", "Write `EXACT`"),
        opt("d", "`-1` लेख्ने", "Write `-1`"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "`TRUE` वा खाली छोड्दा Approximate match चल्छ जसले क्रमबद्ध नभएको डाटामा गलत नतिजा दिन्छ।",
            en: "`TRUE` or blank selects approximate match, returning wrong values on unsorted keys.",
          },
          c: {
            ne: "`EXACT` भन्ने चौथो विकल्प `VLOOKUP` मा मान्य हुँदैन, बुलीयन `FALSE`/`0` प्रयोग हुन्छ।",
            en: "`VLOOKUP` expects boolean `FALSE` (or `0`), not the string `EXACT`.",
          },
          d: {
            ne: "`-1` (`XLOOKUP` को खोज क्रम) हो, `VLOOKUP` को Exact match तर्क होइन।",
            en: "`-1` is an `XLOOKUP` search-mode flag, not `VLOOKUP`'s exact match argument.",
          },
        }),
      },
    },
  },
  {
    parentCode: "eng-w-speaking-vocab",
    code: "eng-t13-ielts-pte-reading-writing-strategy",
    titleNe: "IELTS र PTE परीक्षा रणनीति: Reading (TFNG), Writing Task 2 र Speaking",
    titleEn: "IELTS & PTE Exam Strategy: True/False/Not Given, Task 2 Essays & Fluency Scoring",
    prefix: "English Exam Prep 13: IELTS & PTE Strategy",
    lessonNe: [
      p(
        "उच्च शिक्षा वा विदेश अध्ययनका लागि **IELTS / PTE** दिने नेपाली विद्यार्थीहरूले अंग्रेजी जान्दाजान्दै पनि परीक्षाको ढाँचा (**True / False / Not Given** र **Cohesion**) नबुझ्दा ६.५–७.५ Band गुमाउँछन्। सही रणनीतिले छोटो समयमै अङ्क बढाउँछ।",
      ),
      table(
        ["खण्ड (Module)", "सामान्य नेपाली गल्ती", "Band 7.5+ उच्च अङ्क रणनीति"],
        [
          [
            "**Reading: True / False / NG**",
            "आफ्नो सामान्य ज्ञानबाट *True/False* अनुमान गर्नु",
            "**False** = अनुच्छेदले सीधै खण्डन गर्छ; **Not Given** = अनुच्छेदमा त्यो तुलना/सूचना नै छैन!",
          ],
          [
            "**Writing Task 2**",
            "लामो तर अस्पष्ट परिचय र असम्बन्धित उदाहरण",
            "**४ अनुच्छेद** (Intro, Body 1 PEEL, Body 2 PEEL, Conclusion); प्रत्येक खण्डमा एउटै स्पष्ट मूल तर्क",
          ],
          [
            "**PTE Speaking (RA / RS)**",
            "उच्चारण मिलाउन बिस्तारै अड्की–अड्की बोल्नु",
            "समान गति (**Oral Fluency** > Accent!), माइक्रोफोन मुखको ठीक तल/छेउ ($45^\\circ$) राखी नअड्किई बोल्ने",
          ],
        ],
        "IELTS / PTE उच्च ब्यान्ड रणनीति सारांश",
      ),
    ],
    lessonEn: [
      p(
        "**Mastering IELTS Writing Task 2 (40 minutes, 250+ words):**\n1. **Spend 5 minutes planning:** Decide your exact thesis and $2$ clear Body ideas before typing or writing a single sentence.\n2. **Use PEEL inside each Body paragraph:** **P**oint (topic sentence) $\\rightarrow$ **E**xplanation (why/how) $\\rightarrow$ **E**xample (specific realistic case) $\\rightarrow$ **L**ink back to question.\n3. **Vocabulary accuracy beats rare words:** Natural collocations (*mitigate traffic congestion, foster digital literacy*) score higher than forced memorised idioms!",
      ),
    ],
    noteNe: [
      p(
        '**True vs False vs Not Given सूत्र:** प्रश्नको कथनलाई *"यसको ठ्याक्कै उल्टो कुरा अनुच्छेदमा लेखिएको छ त?"* भनी जाँच्नुहोस् — उत्तर *छ* भए **FALSE**, तर *छैन र प्रमाणित पनि हुँदैन* भए **NOT GIVEN** छान्नुहोस्!',
      ),
    ],
    noteEn: [
      p(
        "**PTE Read Aloud golden rule:** Never pause >$3$ seconds (microphone closes automatically!) and never go back to self-correct a stumbled word — keep smooth rhythm.",
      ),
    ],
    exampleNe: [
      p(
        "अनुच्छेद: *'Kathmandu established its first trolleybus route in 1975 with Chinese support.'* कथन: *'Nepal's 1975 trolleybus was cheaper than petrol buses.'* यो True, False वा Not Given के हो ?",
      ),
      step(1, "अनुच्छेदमा मूल्य तुलना (cheaper/expensive) उल्लेखै नभएकोले, खण्डन पनि छैन — सही उत्तर **NOT GIVEN** हो।"),
    ],
    exampleEn: [
      p(
        "Passage: *'Remote work reduced daily commuting emissions in 2022.'* Statement: *'Remote work increased commuting emissions in 2022.'* Identify T/F/NG.",
      ),
      step(
        1,
        "The passage explicitly states the opposite (*reduced* vs *increased*), so the statement is **FALSE**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "IELTS Reading मा यदि प्रश्नको कथनमा भएको दाबी अनुच्छेदमा **न त प्रमाणित हुन्छ, न त त्यसको उल्टो कुरा नै लेखिएको छ** भने सही उत्तर के हुन्छ ?",
        ),
      ],
      en: [
        p(
          "In IELTS Reading, when a statement is **neither confirmed nor explicitly contradicted** anywhere in the passage, what is the correct answer?",
        ),
      ],
      options: [
        opt("a", "TRUE", "TRUE"),
        opt("b", "FALSE", "FALSE"),
        opt("c", "NOT GIVEN", "NOT GIVEN"),
        opt("d", "अनुमान गरेर TRUE वा FALSE मध्ये एक", "Guess either TRUE or FALSE"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "अनुच्छेदमा स्पष्ट समर्थन नभएसम्म TRUE लेख्न मिल्दैन।",
            en: "TRUE requires explicit supporting evidence in the text.",
          },
          b: {
            ne: "FALSE तब मात्र हुन्छ जब अनुच्छेदले प्रश्नको भनाइलाई प्रत्यक्ष रूपमै उल्टो प्रमाणित गर्छ।",
            en: "FALSE is used only when the passage directly contradicts the claim.",
          },
          d: {
            ne: "अनुमान गर्दा प्रायः नकारात्मक बानी बस्छ; सूचना अभाव नै NOT GIVEN को परिभाषा हो।",
            en: "Absence of evidence in the passage directly defines NOT GIVEN.",
          },
        }),
      },
    },
  },
  {
    parentCode: "ent-life-core",
    code: "ent-life-t10-consumer-rights-remittance-digital-banking-nepal",
    titleNe: "नेपालमा उपभोक्ता अधिकार, रेमिट्यान्स माध्यम र सुरक्षित डिजिटल बैंकिङ (ConnectIPS / QR)",
    titleEn: "Consumer Rights in Nepal, Official Remittance Channels & Digital Banking Safety",
    prefix: "Life Skills 10: Consumer Rights & Digital Banking",
    lessonNe: [
      p(
        "नेपालमा **उपभोक्ता संरक्षण ऐन २०७५** ले प्रत्येक नागरिकलाई गुणस्तरीय वस्तु/सेवा पाउने, MRP/अधिकतम खुद्रा मूल्य र म्याद (Expiry date) हेर्ने तथा ठगी विरुद्ध **बिल (VAT/PAN Invoice)** माग्ने कानुनी अधिकार दिएको छ।",
      ),
      list([
        "**औपचारिक रेमिट्यान्स (Legal Banking / Remittance vs Hundi):** बैंक वा इजाजतप्राप्त रेमिट मार्फत पठाउँदा रसिद, कानुनी सुरक्षा, विदेशी मुद्रा सञ्चिति र **IPO / श्रम स्वीकृति सुविधा** मिल्छ; **हुण्डी (Hundi)** गैरकानुनी र पैसा डुब्ने जोखिमपूर्ण कारोबार हो।",
        "**डिजिटल बैंकिङ (ConnectIPS, Fonepay QR, Mobile Banking):** भुक्तानी गर्दा सधैँ स्क्रिनमा देखिएको **मर्चेन्ट नाम र रकम** जाँच्नुहोस्; OTP, PIN वा स्क्रिन-सेयरिङ एप कसैसँग नबाँड्नुहोस्।",
        "**उजुरी र सहायता (Grievance Channels):** कालोबजारी वा म्याद गुज्रिएको सामान भेटिए **वाणिज्य, आपूर्ति तथा उपभोक्ता संरक्षण विभाग (टोल-फ्री ११३७)** मा उजुरी गर्न सकिन्छ; साइबर/बैंक ठगीमा तुरुन्त बैंक र **नेपाल प्रहरी साइबर ब्यूरो** मा खबर गर्नुपर्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "**Three Everyday Financial Safeguards in Nepal:**\n1. **Always demand a printed/electronic bill & inspect labels:** Check Manufacturing Date, Expiry Date, Batch No., and MRP — packaged goods cannot legally be sold above MRP.\n2. **Never confuse 'Receive Money' with 'Enter PIN':** Entering your mobile banking PIN/MPIN or reading out a $6$-digit **OTP** **sends money OUT** — you NEVER need to enter a PIN or share an OTP to *receive* a prize, refund, or remittance!\n3. **Use Regulated Remittance & ConnectIPS:** Formal remittance builds verifiable bank statements needed for loans, visas, and special migrant-worker IPO quotas.",
      ),
    ],
    noteNe: [
      p(
        "**सधैँ याद राख्नुपर्ने नियम:** पैसा **आउन (Receive)** कहिल्यै **PIN र OTP** हान्नु पर्दैन! यदि कसैले 'इनाम/रिफन्ड पाउन OTP पठाउनुस् वा लिंक थिची PIN हान्नुस्' भन्छ भने त्यो $100\\%$ ठगी हो।",
      ),
    ],
    noteEn: [
      p(
        "Notice how checking the merchant's verified QR beneficiary name *before* typing your MPIN stops $99\\%$ of QR-sticker swap scams at busy shops.",
      ),
    ],
    exampleNe: [
      p("कुनै पसलले रु. $100$ MRP लेखिएको सामान म्याद सकिएको अवस्थामा रु. $130$ मा बेच्यो भने उपभोक्ताले के–के गर्नुपर्छ ?"),
      step(
        1,
        "सामान नकिन्ने, पक्का बिल सहित प्रमाण राख्ने र उपभोक्ता संरक्षण विभागको हेल्पलाइन (**११३७**) वा स्थानीय पालिका बजार अनुगमन समितिमा उजुरी गर्ने।",
      ),
    ],
    exampleEn: [
      p(
        "Someone calls claiming you won a festival cashback on your wallet and asks for the 6-digit SMS OTP to 'credit' the prize. What should you do?",
      ),
      step(
        1,
        "Hang up immediately and **never share the OTP** — OTPs authorize account logins or outgoing transfers, never incoming credits.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "डिजिटल वालेट वा मोबाइल बैंकिङ प्रयोग गर्दा यदि अपरिचित व्यक्तिले **'तपाईँको खातामा पैसा/पुरस्कार पठाउन SMS मा आएको ६ अङ्कको OTP भन्नुहोस्'** भन्यो भने सही कदम के हो ?",
        ),
      ],
      en: [
        p(
          "When using mobile banking or a digital wallet, if a stranger asks for your **6-digit SMS OTP 'to send prize money or a refund into your account'**, what should you do?",
        ),
      ],
      options: [
        opt("a", "छिटो पैसा आउँछ भनी OTP तुरुन्तै बताउने", "Share the OTP immediately to receive the money faster"),
        opt(
          "b",
          "कहिल्यै OTP नबताउने — किनकि OTP खातामा पहुँच र पैसा बाहिर पठाउन मात्र चाहिन्छ",
          "Never share the OTP — OTPs are only used to authorize logins or outgoing debits",
        ),
        opt("c", "केवल अन्तिम ३ अङ्क मात्र बताउने", "Share only the last 3 digits of the OTP"),
        opt("d", "आफ्नो MPIN चाहिँ सिधै पठाउने", "Send your MPIN instead of the OTP"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "OTP बताउँदा ठगले तपाईँको खाताबाट पैसा निकाल्छ, पठाउँदैन!",
            en: "Sharing an OTP lets the scammer log in and drain your account.",
          },
          c: {
            ne: "आंशिक OTP र खाता विवरण पनि सुरक्षित राख्नु पर्छ र संवाद तुरुन्त बन्द गर्नुपर्छ।",
            en: "Even partial codes and engagement help social-engineering scammers.",
          },
          d: {
            ne: "MPIN बताउनु भनेको खाताको साँचो सिधै सुम्पनु बराबर हो!",
            en: "Sharing your MPIN hands direct control of your funds to the caller.",
          },
        }),
      },
    },
  },
];

export async function seedNeb11Wave11Topics(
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
    NEB11_WAVE11_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedNeb12Wave11Topics(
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
    NEB12_WAVE11_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedOpenWave11Topics(
  academics: AcademicsService,
  content: ContentService,
  people: StaffPool,
  syllabi: OpenLearningSyllabi,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.foundations.curriculumId,
    syllabi.foundations.nodes,
    FOUNDATIONS_WAVE11_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.programming.curriculumId,
    syllabi.programming.nodes,
    OPEN_SKILLS_WAVE11_TOPICS.filter((t) => t.parentCode.startsWith("prog-")),
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.english.curriculumId,
    syllabi.english.nodes,
    OPEN_SKILLS_WAVE11_TOPICS.filter((t) => t.parentCode.startsWith("eng-")),
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    syllabi.entrance.curriculumId,
    syllabi.entrance.nodes,
    OPEN_SKILLS_WAVE11_TOPICS.filter((t) => t.parentCode.startsWith("ent-")),
    stats,
    existingTitles,
  );
}

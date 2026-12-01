import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  type DigitalTopicSpec,
  list,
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
 * NEB Class 12 Remaining Units — 12 bilingual board topics completing all 9 Class 12 subjects.
 */
export const NEB12_REMAINING_TOPICS: DigitalTopicSpec[] = [
  {
    parentCode: "c12-che-inorganic",
    code: "c12-che-t4-transition-metals-copper-iron-cement",
    titleNe: "संक्रमणकालीन धातु (d-ब्लक), तामा–जस्ता–फलाम र सिमेन्ट रसायन",
    titleEn: "Transition Metals (d-Block), Copper/Zinc Metallurgy & Cement",
    prefix: "NEB 12 Chemistry 4: d-Block & Metallurgy",
    lessonNe: [
      p(
        "**d-ब्लक (Transition metals):** अपूर्ण d-उपकक्ष भएकाले परिवर्तनशील संयोजकता (**$Fe^{2+}/Fe^{3+}, Cu^+/Cu^{2+}$**), रङ्गिन आयन (d–d संक्रमण), संकर यौगिक (**Complexes**) र उत्प्रेरक गुण देखाउँछन्।",
      ),
      p(
        "**सिमेन्ट कच्चा पदार्थ:** चुनढुङ्गा ($CaCO_3$) + माटो (Silica/Alumina) लाई तताई क्लिन्कर बनाएपछि **२–३% जिप्सम ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$)** जम्ने गति नियन्त्रण (*Setting delay*) गर्न मिसाइन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "**Transition elements** exhibit variable oxidation states, paramagnetic character (unpaired d-electrons), catalytic activity ($Fe, V_2O_5, Ni$), and coloured hydrated ions ($Sc^{3+}$ and $Zn^{2+}$ are **colourless** because $3d^0$ and $3d^{10}$ lack d–d transitions!). **Cement setting:** Gypsum slows rapid flash-setting of tricalcium aluminate.",
      ),
    ],
    noteNe: [
      p(
        "**$Zn^{2+}$ ($3d^{10}$) र $Cu^+$ ($3d^{10}$)** आयनमा अयुग्मित d-इलेक्ट्रोन शून्य हुने हुँदा तिनीहरू **रङ्गहीन र डायम्याग्नेटिक** हुन्छन् — बोर्ड MCQ प्रश्न!",
      ),
    ],
    noteEn: [
      p(
        "Identify alloys for Nepal exams: **Brass** ($Cu + Zn$), **Bronze** ($Cu + Sn$), **Stainless Steel** ($Fe + Cr + Ni + C$).",
      ),
    ],
    exampleNe: [
      p("पोर्टल्यान्ड सिमेन्ट बनाउँदा क्लिन्करमा **जिप्सम** किन मिसाइन्छ ?"),
      step(
        1,
        "सिमेन्ट पानीसँग तुरुन्तै कडा हुन नदिई काम गर्न पर्याप्त **Initial setting time** दिन जिप्समले मंदक (Retarder) को काम गर्छ।",
      ),
    ],
    exampleEn: [
      p("Why is Zinc ($Z=30$) often excluded from strict Transition Metals despite lying in the d-block?"),
      step(
        1,
        "Both ground-state $Zn$ ($3d^{10}4s^2$) and its sole common ion $Zn^{2+}$ ($3d^{10}$) have **completely filled d-orbitals**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("सिमेन्ट पानी मिसाउनेबित्तिकै तुरुन्त नहोस् भनी जम्ने समय नियन्त्रण गर्न कुन पदार्थ मिसाइन्छ ?")],
      en: [
        p(
          "Which mineral additive is ground with cement clinker to slow down flash setting and increase working time?",
        ),
      ],
      options: [
        opt("a", "सल्फर धुलो", "Powdered Sulphur"),
        opt("b", "जिप्सम ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$)", "Gypsum (CaSO4.2H2O)"),
        opt("c", "खाने नुन (NaCl)", "Sodium Chloride"),
        opt("d", "फस्फोरस", "Phosphorus"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "सल्फर सिमेन्ट सेटिङमा राखिँदैन।", en: "Sulphur is not used for cement setting." },
          c: { ne: "नुनले रडमा खिया लगाउँछ।", en: "Salt corrodes steel rebar." },
          d: { ne: "फस्फोरस मिल्दैन।", en: "Not used in cement hydration control." },
        }),
        explanation: {
          ne: [p("२–३% **जिप्सम** ले ट्राइक्याल्सियम एल्युमिनेटको छिटो प्रतिक्रिया रोकेर जम्ने समय व्यवस्थित गर्छ।")],
          en: [p("Adding $2–3\\%$ **Gypsum** regulates the hydration rate of cement.")],
        },
      },
    },
  },
  {
    parentCode: "c12-mat-geo-vectors",
    code: "c12-mat-t3-conics-ellipse-parabola-cross",
    titleNe: "शङ्कव खण्ड (Parabola, Ellipse, Hyperbola) र भेक्टर क्रस गुणनफल",
    titleEn: "Conic Sections (Parabola, Ellipse, Hyperbola) & Cross Product",
    prefix: "NEB 12 Maths 3: Conic Sections & Vectors",
    lessonNe: [
      table(
        ["आकृति", "मानक समीकरण", "उत्केन्द्रता ($e$) / मुख्य विशेषता"],
        [
          ["परवलय (Parabola)", "$y^2 = 4ax$", "$e = 1$; नाभि $(a, 0)$, लेटस रेक्टम $= 4a$"],
          [
            "दीर्घवृत्त (Ellipse)",
            "$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\;(a>b)$",
            "$e < 1$; $b^2 = a^2(1-e^2)$, लेटस रेक्टम $= \\frac{2b^2}{a}$",
          ],
          [
            "अतिपरवलय (Hyperbola)",
            "$\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$",
            "$e > 1$; $b^2 = a^2(e^2-1)$",
          ],
        ],
        "शङ्कव खण्ड सूत्र सार",
      ),
    ],
    lessonEn: [
      p(
        "Master **Eccentricity ($e$)** cleanly: **$e = 1$ (Parabola)**, **$0 < e < 1$ (Ellipse)**, **$e > 1$ (Hyperbola)**. Vector **Cross Product** $\\vec{a} \\times \\vec{b}$ gives perpendicular area vector ($|\\vec{a}\\times\\vec{b}| = \\text{Parallelogram area}$; $\\frac{1}{2}|\\vec{a}\\times\\vec{b}| = \\text{Triangle area}$).",
      ),
    ],
    noteNe: [
      p(
        "भेक्टर क्रस गुणनफल अक्रमविनिमेय हुन्छ: **$\\vec{a} \\times \\vec{b} = -(\\vec{b} \\times \\vec{a})$** र समानान्तर सदिशमा $\\vec{a} \\times \\vec{b} = \\vec{0}$ हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Three vectors $\\vec{a}, \\vec{b}, \\vec{c}$ are **coplanar** iff their Scalar Triple Product **$[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\vec{a}\\cdot(\\vec{b}\\times\\vec{c}) = 0$**.",
      ),
    ],
    exampleNe: [
      p("दीर्घवृत्त $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ को उत्केन्द्रता $e$ र नाभि (Foci) निकाल्नुहोस्।"),
      step(1, "$a = 5, b = 4 \\implies e = \\sqrt{1 - \\frac{16}{25}} = \\frac{3}{5}$।"),
      step(2, "नाभि $(\\pm ae, 0) = (\\pm 3, 0)$।"),
    ],
    exampleEn: [
      p("Find focus and latus rectum length of parabola $y^2 = 12x$."),
      step(1, "$4a = 12 \\implies a = 3$. Focus $= (3, 0)$; Latus Rectum $= 4a = 12$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("परवलय $y^2 = 16x$ को नाभिलम्ब (Latus Rectum) को लम्बाइ कति एकाइ हुन्छ ?")],
      en: [p("Find the length of the Latus Rectum of the parabola $y^2 = 16x$.")],
      answer: {
        type: "numeric",
        value: 16,
        tolerance: 0,
        explanation: {
          ne: [p("मानक रूप $y^2 = 4ax$ सँग तुलना गर्दा लेटस रेक्टम $4a = 16$ हुन्छ।")],
          en: [p("Comparing with $y^2 = 4ax$, latus rectum length $= 4a = 16$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-bio-zoology",
    code: "c12-bio-t2-nervous-kidney-biotech-pcr",
    titleNe: "मानव स्नायु प्रणाली, नेफ्रोन, खोप र बायोटेक्नोलोजी (PCR / rDNA)",
    titleEn: "Human Nervous System, Nephron Filtration & Biotech (rDNA / PCR)",
    prefix: "NEB 12 Biology 2: Physiology & Biotech",
    lessonNe: [
      list([
        "**स्नायु र मृगौला:** **Cerebrum** (बुद्धि/स्मरण), **Cerebellum** (शरीर सन्तुलन), **Medulla oblongata** (मुटु/श्वास नियन्त्रण)। **Nephron** मा Ultrafiltration (**Glomerulus**) र पछि **PCT/Loop of Henle** बाट पुनरवशोषण हुन्छ।",
        "**बायोटेक्नोलोजी:** **Restriction Endonuclease ('आणविक कैँची / Molecular scissors')** ले निश्चित पालिन्ड्रोम क्रम काट्छ; **DNA Ligase** ले जोड्छ; **PCR (Polymerase Chain Reaction)** ले *Taq Polymerase* प्रयोग गरी छोटो समयमा लाखौँ DNA प्रतिलिपि बनाउँछ।",
      ]),
    ],
    lessonEn: [
      p(
        "Key Grade 12 Zoology & Biotech anchors: **Cerebellum** coordinates balance/posture, **Medulla** runs autonomic breathing/heartbeat, and **Antidiuretic Hormone (ADH)** concentrates urine in collecting ducts. In **Genetic Engineering**, Restriction enzymes cut DNA cleanly, **DNA Ligase** glues plasmid recombinant joints, and **PCR** amplifies DNA via Denaturation ($94^\\circ\\text{C}$) $\\to$ Annealing $\\to$ Extension ($72^\\circ\\text{C}$, heat-stable *Taq* polymerase).",
      ),
    ],
    noteNe: [
      p(
        "**पोलिमरेज चेन रियाक्सन (PCR)** मा $n$ चक्रपछि DNA अणु संख्या **$2^n$** गुणाले बढ्छ ($10$ चक्रमा $2^{10} = 1,024$ गुणा)!",
      ),
    ],
    noteEn: [
      p(
        "**Action potential** nerve transmission jumps fast across myelinated **Nodes of Ranvier** (Saltatory conduction).",
      ),
    ],
    exampleNe: [
      p("Recombinant DNA प्रविधिमा 'आणविक कैँची' र 'आणविक गम (Glue)' कसलाई भनिन्छ ?"),
      step(1, "आणविक कैँची = **Restriction Endonuclease**; आणविक गम = **DNA Ligase**।"),
    ],
    exampleEn: [
      p("Identify the three thermal steps in one PCR amplification cycle."),
      step(
        1,
        "Denaturation ($\\sim 94^\\circ\\text{C}$) $\\to$ Primer Annealing ($\\sim 55^\\circ\\text{C}$) $\\to$ Extension by *Taq* polymerase ($72^\\circ\\text{C}$).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("मानव मस्तिष्कको कुन भागले शरीरको सन्तुलन (Posture and equilibrium) र ऐच्छिक मांसपेशी समन्वय नियन्त्रण गर्छ ?"),
      ],
      en: [
        p("Which part of the human brain maintains body balance, posture, and smooth muscular coordination?"),
      ],
      options: [
        opt("a", "मेडुला अब्लङ्गोटा (Medulla oblongata)", "Medulla oblongata"),
        opt("b", "सेरिबेलम (Cerebellum)", "Cerebellum"),
        opt("c", "हाइपोथ्यालामस (Hypothalamus)", "Hypothalamus"),
        opt("d", "अल्फाक्टरी लोब", "Olfactory lobe"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "मेडुलाले मुटु र श्वासप्रश्वास जस्ता अनैच्छिक कार्य हेर्छ।",
            en: "Medulla controls involuntary breathing and heart rate.",
          },
          c: {
            ne: "हाइपोथ्यालामस भोक, प्यास र ताप नियन्त्रण गर्छ।",
            en: "Hypothalamus regulates temperature and hunger.",
          },
          d: { ne: "अल्फाक्टरी लोब गन्धका लागि हो।", en: "Olfactory lobe processes smell." },
        }),
        explanation: {
          ne: [p("**सेरिबेलम (Cerebellum / सानो मस्तिष्क)** ले हिँडाइ र शरीरको सन्तुलन मिलाउँछ।")],
          en: [p("The **Cerebellum** coordinates balance and fine motor posture.")],
        },
      },
    },
  },
  {
    parentCode: "c12-comp-c-oop",
    code: "c12-comp-t2-c-pointers-files-oop-sdlc",
    titleNe: "कक्षा १२ C फाइल/स्ट्रक्चर/पोइन्टर, OOP र SDLC विकास मोडेल",
    titleEn: "Class 12 C Struct/Files, OOP Principles, JavaScript/PHP & SDLC",
    prefix: "NEB 12 Computer 2: C Files, OOP & SDLC",
    lessonNe: [
      list([
        '**C Structures र फाइल:** `FILE *fp = fopen("data.txt", "w"); fprintf(fp, ...); fclose(fp);` र संरचना `struct Book { char title[40]; float price; };`।',
        "**OOP का ४ स्तम्भ:** **Encapsulation** (डेटा लुकाउनु), **Abstraction**, **Inheritance** (गुण उत्तराधिकार), **Polymorphism** (एक रूप अनेक व्यवहार)।",
        "**SDLC मोडेल:** Feasibility → Analysis → Design → Coding → Testing → Implementation → Maintenance (**Waterfall** क्रमिक vs **Agile/Spiral** पुनरावृत्ति र जोखिम विश्लेषण)।",
      ]),
    ],
    lessonEn: [
      p(
        "Master NEB Class 12 Section B/C pillars: C **`struct`** groups mixed fields while **`FILE *fp`** opens sequential/binary files (`r, w, a, rb, wb`). **OOP** boosts modularity via Encapsulation, Inheritance & Polymorphism, while **SDLC Feasibility Study** verifies Technical, Economic, Legal, and Operational viability before coding.",
      ),
    ],
    noteNe: [
      p(
        "C फाइलमा **`fprintf/fscanf`** पाठ (Text) फाइलका लागि र **`fwrite/fread`** स्ट्रक्चर सहितको बाइनरी (`.dat`) फाइलका लागि प्रयोग हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Remember **TELOS Feasibility** check in SDLC: Technical, Economic, Legal, Operational, and Schedule feasibility.",
      ),
    ],
    exampleNe: [
      p("`struct Emp { int id; char name[30]; };` लेखिएमा `struct Emp e1;` को `id` कसरी भरिन्छ ?"),
      step(1, "डट अपरेटर (Dot operator) बाट: `e1.id = 101;` (वा पोइन्टर भए `ptr->id = 101;`)।"),
    ],
    exampleEn: [
      p("Distinguish between **Black-Box** and **White-Box** testing in SDLC."),
      step(
        1,
        "**Black-Box** checks inputs vs expected outputs without reading code internals; **White-Box** inspects internal logic branches and paths.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "अब्जेक्ट–ओरिएन्टेड प्रोग्रामिङ (OOP) मा पहिले नै बनेको मूल क्लास (Parent class) का गुणहरू नयाँ चाइल्ड क्लासमा सर्ने विशेषतालाई के भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "In OOP, which mechanism lets a new subclass reuse properties and methods defined in an existing parent class?",
        ),
      ],
      options: [
        opt("a", "Polymorphism", "Polymorphism"),
        opt("b", "Inheritance", "Inheritance"),
        opt("c", "Compilation", "Compilation"),
        opt("d", "Recursion", "Recursion"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Polymorphism एकै नामको फरक रूप हो।",
            en: "Polymorphism lets one interface take multiple behaviours.",
          },
          c: { ne: "कम्पाइलेसन भाषा अनुवाद प्रक्रिया हो।", en: "Compilation translates source code." },
          d: { ne: "रिकर्सन फलनले आफैँलाई बोलाउने तरिका हो।", en: "Recursion is self-calling functions." },
        }),
        explanation: {
          ne: [p("**Inheritance** ले कोड पुन: प्रयोग गर्दै Parent बाट Child क्लासमा गुण सार्छ।")],
          en: [p("**Inheritance** passes attributes and methods from superclass to subclass cleanly.")],
        },
      },
    },
  },
  {
    parentCode: "c12-acc-cost",
    code: "c12-acc-t2-cost-sheet-fifo-lifo-reconciliation",
    titleNe: "लागत लेखा (Cost Sheet), स्टक मूल्याङ्कन (FIFO/LIFO) र Cost Reconciliation",
    titleEn: "Cost Sheet Components, FIFO Inventory Valuation & Reconciliation",
    prefix: "NEB 12 Accounting 2: Costing & FIFO",
    lessonNe: [
      p(
        "**लागत पत्र (Cost Sheet) चरण:** Direct Material + Direct Labour + Direct Expenses = **Prime Cost** $\\to$ + Factory Overhead = **Works/Factory Cost** $\\to$ + Office/Admin Overhead = **Cost of Production** $\\to$ + Selling Overhead = **Total Cost (+ Profit = Sales)**।",
      ),
      p(
        "**FIFO (First-In First-Out):** पहिले किनेको सामान पहिले बेचिन्छ (महँगी बढ्दा अन्तिम स्टक मूल्य उच्च देखिन्छ); **Cost vs Financial Reconciliation:** वित्तीय नाफा र लागत नाफा बिचको फरक (Over/Under absorption, लाभांश, कर, गुडविल राइट–अफ) मिलाइन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Build a **Cost Sheet** cleanly step-by-step: **Prime Cost** (directs) $\\to$ **Factory Cost** (+ factory OH & WIP adj.) $\\to$ **Cost of Production** (+ admin OH) $\\to$ **Cost of Goods Sold** (+ Op FG - Cl FG) $\\to$ **Total Cost** (+ selling OH). Track **FIFO** issues from oldest stock batches first.",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Cost Reconciliation** मा आयकर (Income tax), बैंक ब्याज र लाभांश वित्तीय खातामा मात्र देखिने हुँदा लागत खातासँग मिलाउँदा सही चिह्न (+/-) ध्यान दिनुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Remember Financial-only expenses (Income Tax, Donations, Dividends, Preliminary expenses written off) appear only in Financial P&L, NEVER in Cost Sheet!",
      ),
    ],
    exampleNe: [
      p(
        "Direct Material = रु. ४०,०००, Direct Labour = रु. २५,००० र Direct Expenses = रु. ५,००० भए **Prime Cost** निकाल्नुहोस्।",
      ),
      step(1, "Prime Cost $= 40,000 + 25,000 + 5,000 = \\text{रु. } 70,000$।"),
    ],
    exampleEn: [
      p(
        "Given Opening Stock $100$ units @ Rs. $10$, Purchase $200$ units @ Rs. $12$, and Issue $150$ units under **FIFO**. Find Closing Stock value.",
      ),
      step(
        1,
        "FIFO issues all $100$ @ Rs. $10$ + $50$ @ Rs. $12$, leaving $150$ units @ Rs. $12 = \\text{Rs. } 1,800$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "यदि Direct Material रु. $60,000$, Direct Wages रु. $30,000$, र Factory Overhead रु. $20,000$ भए **प्रारम्भिक लागत (Prime Cost, रु. मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Given Direct Material = Rs. $60,000$, Direct Wages = Rs. $30,000$, and Factory Overhead = Rs. $20,000$, calculate **Prime Cost** (in Rs.).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 90000,
        tolerance: 1,
        unit: "Rs.",
        explanation: {
          ne: [
            p(
              "Prime Cost मा प्रत्यक्ष खर्च मात्र जोडिन्छ: $60,000 + 30,000 = \\text{रु. } 90,000$ (Factory overhead त्यसपछि जोडिन्छ)।",
            ),
          ],
          en: [
            p(
              "Prime Cost includes only direct costs: $60,000 + 30,000 = \\text{Rs. } 90,000$ (Factory Overhead enters Factory Cost next).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-eco-market",
    code: "c12-eco-t1-perfect-competition-monopoly-factor",
    titleNe: "बजार संरचना (पूर्ण प्रतिस्पर्धा vs एकाधिकार) र उत्पादन साधन मूल्य",
    titleEn: "Price & Output Under Perfect Competition & Monopoly + Factor Pricing",
    prefix: "NEB 12 Economics 1: Market & Factor Pricing",
    lessonNe: [
      p(
        "फर्मको सन्तुलन र अधिकतम नाफाका **२ अनिवार्य सर्त**: **(१) $MR = MC$** र **(२) $MC$ वक्रले $MR$ लाई तलबाट काट्नुपर्छ**।",
      ),
      table(
        ["बजार प्रकार", "क्रेता/विक्रेता र वस्तु", "दीर्घकालीन नाफा र मूल्य शक्ति"],
        [
          [
            "**पूर्ण प्रतिस्पर्धा**",
            "असंख्य, समरूप वस्तु, स्वतन्त्र प्रवेश/बहिर्गमन",
            "Price taker ($P = AR = MR$); दीर्घकालमा **सामान्य नाफा मात्र** ($P = \\min LAC$)",
          ],
          [
            "**एकाधिकार (Monopoly)**",
            "एउटै विक्रेता, नजिकको विकल्प नहुने",
            "Price maker ($AR > MR$); प्रवेश अवरोधले **असामान्य नाफा** सम्भव",
          ],
        ],
        "पूर्ण प्रतिस्पर्धा र एकाधिकार तुलना",
      ),
    ],
    lessonEn: [
      p(
        "Profit maximisation universally requires **$MC = MR$** with **$MC$ rising ($MC$ cuts $MR$ from below)**. Under **Perfect Competition**, free entry drives long-run equilibrium to normal profit ($P = AR = MR = \\min LAC$), while **Monopoly** exhibits $AR > MR$ and can preserve supernormal profit ($AR > AC$).",
      ),
    ],
    noteNe: [
      p(
        "रिकार्डोको लगान सिद्धान्तअनुसार आर्थिक लगान (**Rent**) मूल्य निर्धारण गर्ने कारण होइन, बरु उच्च मूल्यका कारण जमिनमा उत्पन्न हुने अतिरिक्त प्रतिफल हो!",
      ),
    ],
    noteEn: [
      p(
        "Marginal Productivity Theory pays each factor (labour/capital) according to its Marginal Revenue Product ($MRP = MP \\times MR$).",
      ),
    ],
    exampleNe: [
      p(
        "एउटा प्रतिस्पर्धी फर्मको कुल खर्च $TC = 50 + 10Q$ र बजार मूल्य $P = 20$ भए के फर्म सन्तुलनमा रहँदा $MC$ स्थिर रहन्छ ?",
      ),
      step(
        1,
        "यहाँ $MC = \\frac{d(TC)}{dQ} = 10$ स्थिर र $MR = 20$ भएकाले उत्पादन विस्तार फाइदाजनक रहिरहन्छ (वास्तविक $U$-आकार $MC$ मा $MC=MR$ जहाँ $MC$ बढ्दो छ त्यहाँ सन्तुलन हुन्छ)।",
      ),
    ],
    exampleEn: [
      p("State why $MR$ lies below the Demand ($AR$) curve under Monopoly."),
      step(
        1,
        "To sell an extra unit, a monopolist must lower the price not only for the additional unit but across all prior units—pushing $MR < P$.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("कुनै पनि बजारमा उत्पादक फर्मको **अधिकतम नाफा सन्तुलन** का लागि कुन दुई सर्त पूरा हुनुपर्छ ?")],
      en: [p("Which two conditions must hold for any firm to reach profit-maximising equilibrium?")],
      options: [
        opt("a", "$AR = AC$ र $AC$ बढ्दो", "AR = AC and AC rising"),
        opt("b", "$MR = MC$ र $MC$ वक्रले $MR$ लाई तलबाट काटेको", "MR = MC and MC cuts MR from below"),
        opt("c", "$TR = TC$ र $P = 0$", "TR = TC and P = 0"),
        opt("d", "$MC$ घट्दो क्रममा रहनुपर्ने", "MC falling continuously"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "$AR = AC$ त केबल Break-even बिन्दु हो।",
            en: "$AR = AC$ is only zero-supernormal profit break-even.",
          },
          c: { ne: "$TR = TC$ मा नाफा शून्य हुन्छ।", en: "Break-even point." },
          d: {
            ne: "घट्दो $MC$ सँग $MR = MC$ न्यूनतम नाफा वा अस्थिर बिन्दु हुन्छ।",
            en: "Falling MC violates second-order profit max condition.",
          },
        }),
        explanation: {
          ne: [p("प्रथम सर्त $MR = MC$ र द्वितीय सर्त $MC$ बढ्दै तलबाट काटेको हुनुपर्छ।")],
          en: [p("$MR = MC$ (first-order) and $MC$ rising cleanly past $MR$ (second-order).")],
        },
      },
    },
  },
  {
    parentCode: "c12-eco-macro",
    code: "c12-eco-t2-central-banking-public-finance-trade",
    titleNe: "केन्द्रीय बैंकको मौद्रिक नीति, सार्वजनिक ऋण र तुलनात्मक लाभ व्यापार",
    titleEn: "NRB Monetary Policy Tools, Public Finance & Comparative Advantage",
    prefix: "NEB 12 Economics 2: Banking, Finance & Trade",
    lessonNe: [
      p(
        "**नेपाल राष्ट्र बैंक (NRB)** का **परिमाणात्मक मौद्रिक उपकरण:** **Bank Rate**, **CRR (अनिवार्य नगद मौज्दात)**, **SLR**, र **Open Market Operations (OMO)** — मुद्रास्फीति नियन्त्रणमा CRR/Bank Rate बढाइन्छ!",
      ),
      p(
        "**रिकार्डोको तुलनात्मक लाभ सिद्धान्त:** एक देश दुवै वस्तुमा अकुशल भए पनि तुलनात्मक रूपमा कम अवसर लागत भएको वस्तु निर्यात गरी दुवै देशले व्यापार लाभ पाउँछन्।",
      ),
    ],
    lessonEn: [
      p(
        "Differentiate **Monetary Policy** (NRB tunes Bank Rate, **CRR**, **SLR**, Open Market Ops to curb inflation) from **Fiscal Policy** (Ministry of Finance uses Taxation & Public Expenditure). International trade flourishes when nations specialise by **Comparative Cost Advantage** (Ricardo).",
      ),
    ],
    noteNe: [
      p(
        "**घाटा वित्त (Deficit Financing):** राजस्वभन्दा खर्च बढी भएमा आन्तरिक/बाह्य ऋण वा केन्द्रीय बैंकबाट स्रोत जुटाउनु — अत्यधिक भएमा मुद्रास्फीति बढाउँछ।",
      ),
    ],
    noteEn: [
      p(
        "Raising **CRR (Cash Reserve Ratio)** forces commercial banks to lock more cash with NRB, shrinking credit creation and cooling inflation.",
      ),
    ],
    exampleNe: [
      p("यदि मुद्रास्फीति (महँगी) धेरै बढ्यो भने केन्द्रीय बैंकले **CRR र Bank Rate** बढाउँछ कि घटाउँछ ?"),
      step(1, "**बढाउँछ** — बैंकसँग ऋण दिन मिल्ने पैसा घटेर ब्याज महँगो हुन्छ र बजारमा मुद्रा प्रवाह/माग नियन्त्रित हुन्छ।"),
    ],
    exampleEn: [
      p("Contrast **Balance of Trade (BOT)** vs **Balance of Payments (BOP)**."),
      step(
        1,
        "**BOT** tracks only visible goods exports minus imports; **BOP** records ALL visible goods + invisible services + remittances + capital flows.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("मुद्रास्फीति (Inflation) नियन्त्रण गर्न केन्द्रीय बैंकले **अनिवार्य नगद मौज्दात (CRR)** र बैंक दर के गर्नुपर्छ ?")],
      en: [
        p(
          "To combat high inflation, how should a Central Bank adjust the Cash Reserve Ratio (CRR) and Bank Rate?",
        ),
      ],
      options: [
        opt("a", "दुवै घटाउनुपर्छ (Decrease both)", "Decrease both"),
        opt("b", "दुवै बढाउनुपर्छ (Increase both)", "Increase both"),
        opt("c", "CRR हटाई असीमित नोट छाप्नुपर्छ", "Remove CRR and print unlimited notes"),
        opt("d", "ब्याजदर शून्य बनाइदिनुपर्छ", "Set all interest rates to zero"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "घटाउँदा बजारमा पैसा अझै बढेर महँगी झन् चुलिन्छ।",
            en: "Lowering CRR/rates injects more liquidity and worsens inflation.",
          },
          c: { ne: "असीमित नोट छाप्दा अति-मुद्रास्फीति हुन्छ।", en: "Causes hyperinflation." },
          d: { ne: "शून्य ब्याजले अत्यधिक ऋण माग बढाउँछ।", en: "Zero rates stimulate excessive borrowing." },
        }),
        explanation: {
          ne: [p("CRR र Bank Rate बढाउँदा बैंकको ऋण प्रवाह संकुचित भई अत्यधिक माग र मूल्य वृद्धि नियन्त्रण हुन्छ।")],
          en: [
            p(
              "Tightening monetary policy by **raising CRR and Bank Rate** shrinks excess liquidity and curbs inflation.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-eng-board",
    code: "c12-eng-t1-critical-reading-academic-writing",
    titleNe: "कक्षा १२ अङ्ग्रेजी: Critical Reading, Memo/Press Release र Grammar",
    titleEn: "Class 12 English: Critical Essays, Memos/Minutes & Grammar Traps",
    prefix: "NEB 12 English: Critical Writing & Grammar",
    lessonNe: [
      p(
        "NEB कक्षा १२ बोर्ड परीक्षामा अनिवार्य प्रश्नहरू: **Academic Summary & Critical Response**, **Office Memo / Meeting Minutes / Press Release / CV + Cover Letter**, र उच्च–स्तरीय **Grammar (Subjunctive: *I wish I were*, Cleft sentences: *It was ... who*, Passive reporting: *It is believed that...*)**।",
      ),
    ],
    lessonEn: [
      p(
        "Excel on NEB Class 12 English writing tasks: keep **Meeting Minutes** strictly objective in reported past tense (`Resolved that...`), structure **Press Releases** under `FOR IMMEDIATE RELEASE` with 5Ws, and master **Subjunctive/Wish forms** (*I wish I **knew** / If only I **had studied***) and **Passive reporting** (*He is said **to have left***).",
      ),
    ],
    noteNe: [p("`wish` सँग वर्तमान पछुतो भए **$V_2 / were$**, र बितेको भूत पछुतो भए **$had + V_3$** राख्नुहोस्!")],
    noteEn: [
      p(
        "Parallel structure matters cleanly inside essays: *He likes **reading**, **writing**, and **debating*** (match `-ing` forms uniformly).",
      ),
    ],
    exampleNe: [
      p(
        "सुधार्नुहोस्: *I wish I have a laptop right now.* र *People say that he works hard.* (Passive reporting)",
      ),
      step(1, "*I wish I **had** a laptop right now.*"),
      step(2, "**It is said that he works hard.** (वा **He is said to work hard.**)"),
    ],
    exampleEn: [
      p("Rewrite cleanly with Cleft focus on *Sita*: *Sita won the National Essay Award last month.*"),
      step(1, "**It was Sita who won the National Essay Award last month.**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("वाक्य पूरा गर्नुहोस्: *I wish I ______ harder before last week's Physics exam!*")],
      en: [
        p(
          "Choose the grammatically accurate wish-clause for a past regret: *I wish I ______ harder before last week's Physics exam!*",
        ),
      ],
      options: [
        opt("a", "study", "study"),
        opt("b", "studied", "studied"),
        opt("c", "had studied", "had studied"),
        opt("d", "will study", "will study"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "वर्तमान क्रिया मिल्दैन।", en: "Simple present does not express unreal regret." },
          b: {
            ne: "'studied' हालको इच्छाको लागि हो; 'last week's exam' बितेको पछुतो हो।",
            en: "Simple past expresses present regret; 'last week' is past.",
          },
          d: { ne: "भविष्य क्रिया मिल्दैन।", en: "'will' cannot express past regret." },
        }),
        explanation: {
          ne: [
            p("बितिसकेको समयप्रति पछुतो (*last week*) देखाउन `wish + had + V₃` (**had studied**) प्रयोग गरिन्छ।"),
          ],
          en: [p("Past unreal regret with `wish` uses Past Perfect (**had studied**).")],
        },
      },
    },
  },
  {
    parentCode: "c12-nep-board",
    code: "c12-nep-t1-pratibedan-tippani-alankar-chhanda",
    titleNe: "कक्षा १२ नेपाली: टिप्पणी, प्रतिवेदन, छन्द/अलंकार र वाक्य परिवर्तन",
    titleEn: "Class 12 Nepali: Office Tippani, Reports, Chhanda/Alankar & Syntax",
    prefix: "NEB 12 Nepali: Tippani, Chhanda & Grammar",
    lessonNe: [
      list([
        "**सरकारी टिप्पणी आदेश:** विषय, सन्दर्भ, कानुनी/बजेट आधार (कनिष्ठ अधिकृतको मस्यौदा) र निर्णयार्थ पेस $\\to$ **सदर/निर्णय** (वरिष्ठ अधिकारीको हस्ताक्षर) हुने प्रशासनिक दस्तावेज।",
        "**छन्द र अलंकार:** **शाार्दूलविक्रीडित** (१९ अक्षर), **मन्दाक्रान्ता** (१७ अक्षर), **अनुप्रास** (एउटै वर्ण पुनरावृत्ति), **उपमा / रूपक / उत्प्रेक्षा** (*मानौँ/जस्तो*)।",
        "**वाक्य परिवर्तन:** सरल ↔ संयुक्त ↔ मिश्र वाक्य, र उक्ति परिवर्तन (प्रत्यक्ष ↔ अप्रत्यक्ष)।",
      ]),
    ],
    lessonEn: [
      p(
        "Key NEB Class 12 Nepali distinctions: **टिप्पणी (Tippani)** is an upward internal administrative memo proposing a decision for approval, **उपमा (Simile)** pairs markers like *जस्तै/सरि*, **रूपक (Metaphor)** equates directly (*मुखचन्द्र*), and **वाक्य संश्लेषण** turns 2 simple sentences into **संयुक्त** (*र, तर*) or **मिश्र** (*जब...तब, किनभने*).",
      ),
    ],
    noteNe: [
      p(
        "**मिश्र वाक्य** मा एउटा मुख्य र एक वा बढी आश्रित उपवाक्य हुन्छन् (*जब परिश्रम गरिन्छ, तब सफलता मिल्छ*); **संयुक्त वाक्य** मा दुई स्वतन्त्र वाक्य संयोजक (*र, तर, वा*) ले जोडिन्छन्।",
      ),
    ],
    noteEn: [
      p(
        "Note syllable counts for Class 12 poetic metres: **अनष्टुप् (8)**, **इन्द्रवज्रा/उपजाति (11)**, **वसन्ततिलका (14)**, **मन्दाक्रान्ता (17)**, **शार्दूलविक्रीडित (19)**.",
      ),
    ],
    exampleNe: [
      p("सरल वाक्य बनाउनुहोस्: *जब घाम झुल्कियो तब चराहरू गाउन थाले।*"),
      step(1, "**घाम झुल्केपछि चराहरू गाउन थाले।** (एउटै समापिका क्रिया 'थाले' मात्र राख्ने)।"),
    ],
    exampleEn: [
      p(
        "Differentiate between **अनुप्रास** (alliteration) and **यमक** (repeated word with different meanings).",
      ),
      step(
        1,
        "अनुप्रास repeats consonant sounds (*चञ्चल चित्त*); यमक repeats the same word with two distinct meanings (*कनक* = gold / datura).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नेपाली वाक्य *'पानी पर्‍यो र बाटो हिलो भयो'* संरचनाका आधारमा कुन प्रकारको वाक्य हो ?")],
      en: [p("Structurally, what sentence type is *'पानी पर्‍यो र बाटो हिलो भयो'*?")],
      options: [
        opt("a", "सरल वाक्य (Simple)", "Saral Vakya (Simple)"),
        opt("b", "संयुक्त वाक्य (Compound)", "Samyukta Vakya (Compound)"),
        opt("c", "मिश्र वाक्य (Complex)", "Mishra Vakya (Complex)"),
        opt("d", "अपूर्ण वाक्य (Fragment)", "Incomplete sentence"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "सरल वाक्यमा एउटै मात्र समापिका क्रिया हुन्छ।",
            en: "Simple sentences have only one finite clause.",
          },
          c: {
            ne: "मिश्र वाक्यमा मुख्य र आश्रित (जस्तै 'यदि...भने') उपवाक्य हुन्छ।",
            en: "Complex requires subordinate dependency.",
          },
          d: { ne: "दुवै पूर्ण वाक्य हुन्।", en: "Both clauses are complete." },
        }),
        explanation: {
          ne: [p("दुई स्वतन्त्र उपवाक्यहरू समान संयोजक **'र'** ले जोडिएका हुनाले **संयुक्त वाक्य (Compound)** हो।")],
          en: [p("Two independent clauses joined by coordinating conjunction `'र'` form a **संयुक्त वाक्य**.")],
        },
      },
    },
  },
  {
    parentCode: "c12-phy-mechanics",
    code: "c12-phy-t5-bernoulli-viscosity-surface-tension",
    titleNe: "सतह तनाव (Surface Tension), श्यानता (Stokes) र बर्नोली प्रमेय",
    titleEn: "Surface Tension, Stokes' Viscosity & Bernoulli's Principle",
    prefix: "NEB 12 Physics 5: Fluid Mechanics",
    lessonNe: [
      list([
        "**सतह तनाव ($T = \\frac{F}{l}$):** वर्षाको थोपा गोलाकार हुनु, केशिका नलीमा पानी चढ्नु (**$h = \\frac{2T\\cos\\theta}{r\\rho g}$**)।",
        "**स्टोक्सको नियम:** $F = 6\\pi\\eta rv$; नियत सीमा वेग (Terminal velocity) **$v_t = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta}$**।",
        "**बर्नोली प्रमेय:** असम्पीड्य र अश्यान तरल प्रवाहमा **$\\text{चाप } P + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{स्थिर}$** (वेग बढ्दा चाप घट्छ — हवाइजहाजको पखेटा उठ्नु!)।",
      ]),
    ],
    lessonEn: [
      p(
        "**Bernoulli's Principle** ($P + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{const}$) explains airplane lift, atomisers, and blowing roofs off in high winds (faster air above lowers pressure). **Stokes' Terminal Velocity** scales as **$v_t \\propto r^2$**—tiny mist drops drift slowly while big raindrops fall fast.",
      ),
    ],
    noteNe: [p("तापक्रम बढाउँदा **तरलको श्यानता घट्छ** (मह पातलो हुन्छ), तर **ग्यासको श्यानता बढ्छ**!")],
    noteEn: [
      p(
        "Soap/detergent lowers surface tension of water cleanly so it wets clothes and penetrates pores deeply.",
      ),
    ],
    exampleNe: [
      p("एउटा सिसाको केशिका नलीको अर्धव्यास आधा ($r/2$) पारिएमा नली भित्र पानी चढ्ने उचाइ $h$ कति हुन्छ ?"),
      step(
        1,
        "$h \\propto \\frac{1}{r}$ (Jurin's Law) $\\implies$ अर्धव्यास आधा हुँदा उचाइ **दोब्बर ($2h$)** हुन्छ।",
      ),
    ],
    exampleEn: [
      p("By Continuity Equation ($A_1 v_1 = A_2 v_2$), if pipe diameter halves, how does flow speed change?"),
      step(
        1,
        "Area $A \\propto d^2$ drops to $\\frac{1}{4}$, so flow speed $v$ **quadruples ($4\\times$)**!",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "अविरलताको समीकरण ($A_1 v_1 = A_2 v_2$) अनुसार $4\\text{ cm}^2$ काटक्षेत्रमा पानीको वेग $3\\text{ m/s}$ छ भने $2\\text{ cm}^2$ साँघुरो नलीमा वेग ($\\text{m/s}$ मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "By Continuity Equation ($A_1 v_1 = A_2 v_2$), water flows at $3\\text{ m/s}$ through a $4\\text{ cm}^2$ pipe. Find speed (in $\\text{m/s}$) when the area narrows to $2\\text{ cm}^2$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 6,
        tolerance: 0.01,
        unit: "m/s",
        explanation: {
          ne: [p("$4 \\times 3 = 2 \\times v_2 \\implies v_2 = 6\\text{ m/s}$।")],
          en: [p("$4 \\times 3 / 2 = 6\\text{ m/s}$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-phy-em-ac",
    code: "c12-phy-t6-biot-savart-ampere-lorentz",
    titleNe: "बायोट–साभार्ट नियम, एम्पियर नियम र लरेन्ट्ज चुम्बकीय बल",
    titleEn: "Biot-Savart Law, Ampere's Law & Force on Moving Charges",
    prefix: "NEB 12 Physics 6: Electromagnetism",
    lessonNe: [
      p(
        "धारावाहक तारबाट चुम्बकीय क्षेत्र **बायोट–साभार्ट नियम ($dB = \\frac{\\mu_0 I\\,dl\\sin\\theta}{4\\pi r^2}$)**: सिधा अनन्त तारमा $B = \\frac{\\mu_0 I}{2\\pi r}$ र $N$-फन्का वृत्ताकार कुण्डलको केन्द्रमा $B = \\frac{\\mu_0 N I}{2r}$। लरेन्ट्ज चुम्बकीय बल **$F = qvB\\sin\\theta$**।",
      ),
    ],
    lessonEn: [
      p(
        "Central field of a circular $N$-turn loop: $B = \\frac{\\mu_0 N I}{2R}$; solenoid interior field: $B = \\mu_0 n I$. Force on moving charge $F = qvB\\sin\\theta$ turns perpendicular paths into circles of radius $r = \\frac{mv}{qB}$ without changing particle speed/kinetic energy!",
      ),
    ],
    noteNe: [
      p(
        "समान दिशामा धारा बग्ने दुई समानान्तर तारहरू **आकर्षित** हुन्छन्, र विपरीत दिशामा बग्ने तारहरू **विकर्षित** हुन्छन्!",
      ),
    ],
    noteEn: [
      p(
        "Magnetic force $q(\\vec{v}\\times\\vec{B})$ always acts perpendicular to velocity, so it **does zero work** on a free charge.",
      ),
    ],
    exampleNe: [
      p("इलेक्ट्रोन चुम्बकीय क्षेत्रको **समानान्तर** ($\\theta = 0^\\circ$) प्रवेश गरेमा कति चुम्बकीय बल लाग्छ ?"),
      step(1, "$F = qvB\\sin 0^\\circ = 0$ — अर्थात् सीधा अगाडि बढ्छ (कुनै विचलन हुँदैन)।"),
    ],
    exampleEn: [
      p("Two parallel wires carry $I_1, I_2$ in the **same direction**. Do they attract or repel?"),
      step(1, "Like parallel currents **attract**; opposite anti-parallel currents repel."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि $2\\text{ C}$ आवेश $5\\text{ m/s}$ वेगले $4\\text{ T}$ को चुम्बकीय क्षेत्रमा **लम्ब ($90^\\circ$)** प्रवेश गरेमा लाग्ने बल (N मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A $2\\text{ C}$ charge enters a $4\\text{ T}$ magnetic field perpendicularly ($90^\\circ$) at $5\\text{ m/s}$. Find the magnetic force (in $\\text{N}$).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 40,
        tolerance: 0.1,
        unit: "N",
        explanation: {
          ne: [p("$F = qvB\\sin 90^\\circ = 2 \\times 5 \\times 4 \\times 1 = 40\\text{ N}$।")],
          en: [p("$F = 2 \\times 5 \\times 4 = 40\\text{ N}$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-mat-calculus",
    code: "c12-mat-t3-tangents-maxima-minima-curves",
    titleNe: "स्पर्शरेखा, अभिलम्ब र उच्चतम/न्यूनतम मान (Maxima & Minima)",
    titleEn: "Tangents, Normals & Second-Derivative Maxima/Minima Applications",
    prefix: "NEB 12 Maths 4: Tangents & Maxima/Minima",
    lessonNe: [
      p(
        "वक्र $y = f(x)$ को बिन्दु $(x_1, y_1)$ मा स्पर्शरेखा झुकाव $m = f'(x_1)$ र अभिलम्ब झुकाव $-\\frac{1}{m}$ हुन्छ। **स्थिर बिन्दु ($f'(x) = 0$) परीक्षण:** यदि **$f''(x) < 0 \\implies$ उच्चतम (Local Max)**; यदि **$f''(x) > 0 \\implies$ न्यूनतम (Local Min)**!",
      ),
    ],
    lessonEn: [
      p(
        "Solve NEB optimization word problems systematically: write target quantity $y(x)$ in one variable, set **$f'(x) = 0$** to locate critical points, and test **$f''(x)$** (**$< 0$ = Maximum**, **$> 0$ = Minimum**).",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "दोस्रो डेरिभेटिभ $f''(x) < 0$ (ऋणात्मक) हुँदा **अधिकतम (Maximum)** र $> 0$ (धनात्मक) हुँदा **न्यूनतम (Minimum)** हुन्छ — उल्टो नठान्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Negative second derivative ($f'' < 0$, concave down) means **Maximum**; positive ($f'' > 0$, concave up) means **Minimum**!",
      ),
    ],
    exampleNe: [
      p("फलन $f(x) = -x^2 + 6x + 5$ को उच्चतम मान (Maximum value) निकाल्नुहोस्।"),
      step(1, "$f'(x) = -2x + 6 = 0 \\implies x = 3$।"),
      step(2, "$f''(3) = -2 < 0$ (Max) $\\implies f(3) = -9 + 18 + 5 = 14$।"),
    ],
    exampleEn: [
      p("Two positive numbers sum to $20$. What values maximise their product?"),
      step(
        1,
        "$P(x) = x(20 - x) = 20x - x^2$; $P'(x) = 20 - 2x = 0 \\implies x = 10$ ($10$ and $10$, product $100$).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("यदि फलन $f(x) = x^2 - 8x + 25$ छ भने $f(x)$ को **न्यूनतम मान (Minimum value)** कति हुन्छ ?")],
      en: [p("Find the minimum value of the quadratic function $f(x) = x^2 - 8x + 25$.")],
      answer: {
        type: "numeric",
        value: 9,
        tolerance: 0,
        explanation: {
          ne: [p("$f'(x) = 2x - 8 = 0 \\implies x = 4$ ($f''=2>0$); $f(4) = 16 - 32 + 25 = 9$।")],
          en: [p("Critical point $x = 4$ ($f''=2>0$); $f(4) = 16 - 32 + 25 = 9$.")],
        },
      },
    },
  },
];

/** Populates remaining 12 NEB Class 12 topics completing all 9 Class 12 subjects. */
export async function seedNeb12RemainingTopics(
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
    NEB12_REMAINING_TOPICS,
    stats,
    existingTitles,
  );
}

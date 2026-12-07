import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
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
import { ensureProgramTree } from "./neb-syllabus.js";
import type { SeeSyllabusResult, SyllabusNodeDef } from "./see-syllabus.js";

const PRIMARY_BASIC_NODES: SyllabusNodeDef[] = [
  {
    code: "pri-math",
    parentCode: null,
    kind: "subject",
    titleNe: "आधारभूत गणित (कक्षा १–५)",
    titleEn: "Primary Mathematics (Grades 1–5)",
  },
  {
    code: "pri-math-core",
    parentCode: "pri-math",
    kind: "chapter",
    titleNe: "संख्या ज्ञान, चार क्रिया, भिन्न, समय र नेपाली मुद्रा",
    titleEn: "Number Sense, Four Operations, Fractions, Shapes, Time & Money",
  },
  {
    code: "pri-science",
    parentCode: null,
    kind: "subject",
    titleNe: "मेरो विज्ञान र वातावरण (कक्षा १–५)",
    titleEn: "Primary Science & Environment (Grades 1–5)",
  },
  {
    code: "pri-science-core",
    parentCode: "pri-science",
    kind: "chapter",
    titleNe: "सजीव–निर्जीव, मानव शरीर, पानी–हावा र सौर्यमण्डल",
    titleEn: "Living World, Human Senses, Weather, Water Cycle & Solar System",
  },
  {
    parentCode: null,
    code: "pri-english",
    kind: "subject",
    titleNe: "आधारभूत अंग्रेजी (कक्षा १–५)",
    titleEn: "Primary English (Grades 1–5)",
  },
  {
    code: "pri-english-core",
    parentCode: "pri-english",
    kind: "chapter",
    titleNe: "अक्षर, ध्वनि (Phonics), नाम–क्रिया र सरल वाक्य निर्माण",
    titleEn: "Alphabet, Phonics, Naming & Action Words & Simple Conversation",
  },
  {
    code: "pri-nepali-social",
    parentCode: null,
    kind: "subject",
    titleNe: "मेरो नेपाली र हाम्रो सेरोफेरो (कक्षा १–५)",
    titleEn: "Primary Nepali & Social Surroundings (Grades 1–5)",
  },
  {
    code: "pri-nepali-social-core",
    parentCode: "pri-nepali-social",
    kind: "chapter",
    titleNe: "नेपाली वर्णमाला, मात्रा, राष्ट्रिय चिह्न, परिवार र असल बानी",
    titleEn: "Nepali Varnamala, National Symbols, Festivals & Good Habits",
  },
];

/**
 * 9th Program: Primary & Basic School (Grades 1–5) — 16 bilingual foundational modules.
 */
export const PRIMARY_BASIC_TOPICS: readonly DigitalTopicSpec[] = [
  // ── Primary Mathematics (4 topics) ──────────────────────────────────────────
  {
    parentCode: "pri-math-core",
    code: "pri-math-t1-numbers-place-value-nepali-english",
    titleNe: "संख्या ज्ञान र स्थानीय मान (एक, दश, सय, हजार, लाख र करोड)",
    titleEn: "Place Value (Ones to Lakhs / Millions) & Nepali-English Number Names",
    prefix: "Primary Math 1: Place Value & Numbers",
    lessonNe: [
      p(
        "कुनै पनि संख्यामा अंक कुन स्थानमा बसेको छ भन्ने आधारमा त्यसको मूल्य बदलिन्छ — यसलाई **स्थानीय मान (Place Value)** भनिन्छ। नेपालमा हामी **एक, दश, सय, हजार, दश हजार, लाख, दश लाख, करोड** प्रणाली प्रयोग गर्छौँ (अल्पविराम पछाडिबाट ३–२–२ अंकमा लगाइन्छ: `१,२५,४००`)।",
      ),
      table(
        ["अंक स्थान", "नेपाली प्रणाली", "अन्तर्राष्ट्रिय प्रणाली (International)"],
        [
          ["$10^3$ (1,000)", "एक हजार (One Thousand)", "One Thousand"],
          ["$10^5$ (1,00,000)", "**एक लाख (1 Lakh)**", "One Hundred Thousand (100k)"],
          ["$10^6$ (10,00,000)", "**दश लाख (10 Lakhs)**", "**One Million (1 Million)**"],
          ["$10^7$ (1,00,00,000)", "**एक करोड (1 Crore)**", "Ten Million (10 Million)"],
        ],
        "नेपाली र अन्तर्राष्ट्रिय संख्या प्रणाली तुलना",
      ),
    ],
    lessonEn: [
      p(
        "**Face Value** of a digit never changes (`5` in `4,528` has face value `5`), while **Place Value** multiplies the digit by its place column (`5 × 100 = 500`). Notice comma placement clearly: **Nepali System** groups `3, 2, 2` from the right (`12,34,567`), whereas **International System** groups `3, 3, 3` (`1,234,567`).",
      ),
      list([
        "**Quick Conversion Anchor:** $10\\text{ Lakhs} = 1\\text{ Million}$; $1\\text{ Crore} = 10\\text{ Million}$.",
        "**Expanded Form:** $4,528 = 4000 + 500 + 20 + 8$.",
      ]),
    ],
    noteNe: [
      p(
        "**याद राख्ने सूत्र:** संख्या लेख्दा दायाँबाट क्रमशः **एक, दश, सय** (३ अंक), अनि **हजार–दशहजार** (२ अंक), अनि **लाख–दशलाख** (२ अंक) गरी अल्पविराम लगाउँदा पढ्न कहिल्यै बिग्रँदैन!",
      ),
    ],
    noteEn: [
      p(
        "Comparison helper: First count total digits (`5`-digit is always bigger than `4`-digit); if digits tie, compare starting from the **leftmost (biggest)** place!",
      ),
    ],
    exampleNe: [
      p("संख्या `3,48,215` मा अंक **`4`** को स्थानीय मान कति हुन्छ ?"),
      step(1, "दायाँबाट स्थान गन्दा: ५ (एक), १ (दश), २ (सय), ८ (हजार), **४ (दश हजार)**।"),
      step(2, "स्थानीय मान $= 4 \\times 10,000 = 40,000$।"),
    ],
    exampleEn: [
      p("Write `6,04,509` in Expanded Form and International Million/Thousand words."),
      step(
        1,
        "Expanded: $600,000 + 4,000 + 500 + 9$; International: **Six hundred four thousand five hundred nine** (`604,509`).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "अन्तर्राष्ट्रिय प्रणालीको **१ मिलियन (1 Million / 10,00,000)** बराबर नेपाली प्रणालीमा कति **लाख (Lakhs)** हुन्छ ?",
        ),
      ],
      en: [p("How many **Lakhs** make **1 Million** ($1,000,000$)?")],
      answer: {
        type: "numeric",
        value: 10,
        tolerance: 0,
        explanation: {
          ne: [p("$1\\text{ Lakh} = 1,00,000$ भएकाले $10 \\times 1,00,000 = 10,00,000 = 1\\text{ Million}$।")],
          en: [p("Since $1\\text{ Lakh} = 100,000$, ten Lakhs equal $1,000,000$ ($1\\text{ Million}$).")],
        },
      },
    },
  },
  {
    parentCode: "pri-math-core",
    code: "pri-math-t2-addition-subtraction-multiplication-division",
    titleNe: "चार आधारभूत क्रिया: जोड, घटाउ (सापटी), गुणन र भाग",
    titleEn: "Four Arithmetic Operations: Carry Addition, Borrow Subtraction, Multiplication & Division",
    prefix: "Primary Math 2: Four Operations",
    lessonNe: [
      p(
        "दैनिक पसलको हिसाबदेखि उच्च गणितसम्म चार आधारभूत क्रिया **जोड (+), घटाउ (-), गुणन (×) र भाग (÷)** रीड हुन्। गुणन भनेको **बारम्बार उही संख्या जोड्नु** हो र भाग भनेको **बराबर समूहमा बाँड्नु** हो!",
      ),
      list([
        "**हाते जोड (Carry Addition):** एकको स्थान जोड्दा `१०` वा बढी आए दायाँको अंक तल लेखी दशको अंक अर्को बायाँ स्तम्भमा (हासिल/Carry) थपिन्छ।",
        "**सापटी घटाउ (Borrow Subtraction):** सानो अंकबाट ठूलो अंक नघट्दा बायाँ छेउको स्थानबाट **`१` (जसको मूल्य अर्को स्तम्भमा `१०` हुन्छ)** सापटी ल्याइन्छ।",
        "**भाग प्रमाणित गर्ने सुनौलो जाँच:** **भाज्य (Dividend) $= (\\text{भाजक} \\times \\text{भागफल}) + \\text{शेष}$** — उत्तर ठीक छ कि छैन तुरुन्तै जाँच्न सकिन्छ!",
      ]),
    ],
    lessonEn: [
      p(
        "Build rock-solid speed across all four operations:\n- **Column Alignment Rule:** Always line up the **Ones column vertically** on the right before adding or subtracting!\n- **Multiplication as Arrays:** $4 \\times 6$ means 4 rows of 6 objects $= 24$ (and **order can swap**: $4 \\times 6 = 6 \\times 4$).\n- **Division Check Identity:** $\\text{Dividend} = \\text{Divisor} \\times \\text{Quotient} + \\text{Remainder}$ (where Remainder is always smaller than Divisor!).",
      ),
    ],
    noteNe: [
      p(
        "**शून्यको चमत्कार नियम:** (१) कुनै पनि संख्यालाई **`0` ले गुणन गर्दा सधैँ `0`** नै हुन्छ ($75 \\times 0 = 0$); (२) **`0` मा `1` जोड्दा `1`** हुन्छ, तर **`0` ले कुनै संख्यालाई भाग गर्न मिल्दैन!**",
      ),
    ],
    noteEn: [
      p(
        "Watch out when borrowing across zero (`500 - 237`): rewrite $500$ mentally as $4\\text{ hundreds}, 9\\text{ tens}, 10\\text{ ones}$ so subtracting `237` gives `263` effortlessly!",
      ),
    ],
    exampleNe: [
      p(
        "यदि एउटा झोलामा `8` ओटा सुन्तला अटाउँछन् भने `50` ओटा सुन्तला प्याक गर्दा कति ओटा झोला भरिन्छन् र कति सुन्तला बाँकी रहन्छन् ?",
      ),
      step(1, "$50 \\div 8$ गर्दा $8 \\times 6 = 48$ र शेष $= 50 - 48 = 2$।"),
      step(2, "**६ ओटा पूर्ण झोला** भरिन्छन् र **२ ओटा सुन्तला** बाँकी रहन्छन्।"),
    ],
    exampleEn: [
      p("Subtract $402 - 168$ carefully using regrouping."),
      step(
        1,
        "Regroup $40\\text{ tens}$ into $39\\text{ tens} + 10\\text{ ones}$, so Ones $= 12 - 8 = 4$, Tens $= 9 - 6 = 3$, Hundreds $= 3 - 1 = 2$ → **$234$**.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एक विद्यालयका ७ ओटा कक्षामा प्रत्येकमा ३५ जना विद्यार्थी छन् र अर्को पसलबाट थप १५ जना विद्यार्थी जोडिए भने जम्मा कति विद्यार्थी भए ?",
        ),
      ],
      en: [
        p(
          "If 7 classrooms each have 35 students and 15 new students join today, how many students are there in total?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 260,
        tolerance: 0,
        explanation: {
          ne: [p("पहिले गुणन: $7 \\times 35 = 245$, अनि जोड: $245 + 15 = 260$।")],
          en: [p("First multiply $7 \\times 35 = 245$, then add $15$ → $260$.")],
        },
      },
    },
  },
  {
    parentCode: "pri-math-core",
    code: "pri-math-t3-fractions-decimals-everyday-sharing",
    titleNe: "भिन्न (Fraction) र दशमलव (Decimal): रोटी र दैनिक बाँडफाँडबाट सरल सिकाइ",
    titleEn: "Fractions & Decimals through Everyday Roti Sharing & Visual Parts",
    prefix: "Primary Math 3: Fractions & Decimals",
    lessonNe: [
      p(
        "एउटा सिङ्गो रोटी वा स्याउलाई बराबर भागमा बाँड्दा **भिन्न (Fraction)** बन्छ। माथिको संख्यालाई **अंश (Numerator — कति भाग लिइयो)** र तलको संख्यालाई **हर (Denominator — जम्मा कति बराबर भाग पारियो)** भनिन्छ: जस्तै $\\frac{3}{4}$।",
      ),
      table(
        ["सामान्य भिन्न", "दैनिक अर्थ (रोटी/रुपैयाँ)", "समान दशमलव (Decimal) / प्रतिशत"],
        [
          ["$\\frac{1}{2}$ (आधा)", "२ बराबर टुक्रामा १ भाग", "**0.5** (50%)"],
          ["$\\frac{1}{4}$ (चौथाइ / पावा)", "४ बराबर टुक्रामा १ भाग", "**0.25** (25%)"],
          ["$\\frac{3}{4}$ (तीन चौथाइ)", "४ बराबर टुक्रामा ३ भाग", "**0.75** (75%)"],
          ["$\\frac{1}{10}$ (दशांश)", "१० बराबर भागमा १ भाग (रु. १ मा १० पैसा)", "**0.1** (10%)"],
        ],
        "सामान्य भिन्न र दशमलव रूपायन तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Key Fraction skills for Grades 1–5:\n- **Equivalent Fractions:** Multiplying numerator & denominator by the same number keeps the share identical ($\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6}$).\n- **Like Fractions Addition:** Same denominator? Add ONLY the numerators! $\\frac{2}{7} + \\frac{3}{7} = \\frac{5}{7}$ (NEVER add denominators to get `14`!).\n- **Decimals (`0.1`, `0.01`):** Place after decimal point = **Tenths** ($\\frac{1}{10}$), next = **Hundredths** ($\\frac{1}{100}$), matching **Nepali Rupees & Paisa** (`Rs 5.25` = 5 Rupees and 25 Hundredths/Paisa!).",
      ),
    ],
    noteNe: [
      p(
        "**खबरदार गल्ती:** $\\frac{1}{4} + \\frac{1}{4} = \\frac{2}{4} = \\frac{1}{2}$ हुन्छ — तलको हर `4 + 4 = 8` कहिल्यै नजोड्नुहोस्! र $0.5 > 0.25$ हुन्छ ($0.5 = 0.50$)! ",
      ),
    ],
    noteEn: [
      p(
        "Smart decimal tip: Add a trailing zero when comparing! To compare $0.4$ vs $0.38$, rewrite $0.4$ as **$0.40$** → clearly $0.40 > 0.38$!",
      ),
    ],
    exampleNe: [
      p("रिताले एउटा केकलाई ८ बराबर टुक्रा पारी ३ टुक्रा भाइलाई र २ टुक्रा आमालाई दिइन् भने अब कति भाग केक बाँकी छ ?"),
      step(1, "दिएको जम्मा भाग $= \\frac{3}{8} + \\frac{2}{8} = \\frac{5}{8}$।"),
      step(2, "बाँकी भाग $= \\frac{8}{8} - \\frac{5}{8} = \\mathbf{\\frac{3}{8}}$।"),
    ],
    exampleEn: [
      p("Convert $\\frac{3}{4}$ and $2\\frac{1}{5}$ cleanly into decimals."),
      step(
        1,
        "$\\frac{3}{4} = \\frac{75}{100} = \\mathbf{0.75}$; $2\\frac{1}{5} = 2 + \\frac{2}{10} = \\mathbf{2.2}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("दिनेशले रु. ५.५० को सिसाकलम र रु. १४.५० को कापी किन्यो भने उसले जम्मा कति रुपैयाँ तिर्‍यो ?")],
      en: [
        p(
          "Dinesh buys a pencil for Rs. 5.50 and a notebook for Rs. 14.50. How much did he spend in total (in Rs.)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 20,
        tolerance: 0,
        explanation: {
          ne: [p("$5.50 + 14.50 = 20.00 = \\text{रु. } 20$।")],
          en: [p("$5.50 + 14.50 = \\text{Rs. } 20$.")],
        },
      },
    },
  },
  {
    parentCode: "pri-math-core",
    code: "pri-math-t4-shapes-time-clock-nepal-money",
    titleNe: "ज्यामितीय आकार, घडी हेर्ने तरिका, नेपाली पात्रो र रुपैयाँ–पैसा हिसाब",
    titleEn: "2D & 3D Shapes, Telling Time, Calendar & Nepali Money (Rupees & Paisa)",
    prefix: "Primary Math 4: Shapes, Time & Money",
    lessonNe: [
      p(
        "हाम्रो वरिपरिका वस्तुहरू विभिन्न आकारका हुन्छन्: समतल (**2D**: त्रिभुज, वर्ग, आयत, वृत्त) र ठोस (**3D**: घन/Cube, गोला/Sphere, बेलना/Cylinder, शङ्कु/Cone)। साथै घडी, समय रूपान्तरण र **नेपाली रुपैयाँ–पैसा (१ रुपैयाँ = १०० पैसा)** दैनिक जीवनका अत्यावश्यक सीप हुन्।",
      ),
      table(
        ["इकाइ विषय", "मुख्य सम्बन्ध / सूत्र", "दैनिक उदाहरण"],
        [
          [
            "**समय (Time)**",
            "१ घण्टा = **६० मिनेट**; १ मिनेट = **६० सेकेन्ड**",
            "२ घण्टा १५ मिनेट = `120 + 15 = 135` मिनेट",
          ],
          [
            "**घडी सुई (Clock)**",
            "छोटो सुई = **घण्टा (Hour)**; लामो सुई = **मिनेट (×5)**",
            "छोटो ३ मा र लामो ६ मा भए = **३:३०** (साढे तीन)",
          ],
          ["**मुद्रा (Money)**", "**रु. १ = १०० पैसा**", "रु. ३ र ५० पैसा = **३५० पैसा** वा `रु. 3.50`"],
          [
            "**परिमाप (Perimeter)**",
            "आकारको **बाहिरी घेराको कुल लम्बाइ**",
            "आयतको परिमाप $= 2 \\times (l + b)$",
          ],
        ],
        "समय, मुद्रा र ज्यामितीय परिमापका आधारभूत नियम",
      ),
    ],
    lessonEn: [
      p(
        "Count **2D sides/corners** & **3D faces/edges/vertices**:\n- A **Cube** (dice/rubik's) has **6 square faces, 12 edges, 8 corners (vertices)**.\n- Reading an **Analog Clock:** Multiply the Big Hand's pointed number by **5** to get minutes (`3` on big hand = `15` min → *quarter past*; `6` = `30` min → *half past*; `9` = `45` min → *quarter to next hour*).\n- **Calendar Facts:** `1 Year = 12 Months = 365 Days` (`366` in a Leap Year, e.g., 2024/2028); Nepali **Bikram Sambat (BS)** months range from 29 to 32 days starting in **Baisakh**!",
      ),
    ],
    noteNe: [
      p(
        "**क्षेत्रफल vs परिमाप:** खेतमा **तारबार (Fence)** लगाउन **परिमाप (Perimeter)** चाहिन्छ, तर कोठामा **कार्पेट बिछ्याउन** **क्षेत्रफल ($l \\times b$)** चाहिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Nepali notes & coins quick check: Adding time (`2 hr 45 min + 1 hr 30 min`) → `75 min` becomes **`1 hr 15 min`**, giving **`4 hr 15 min`** (always regroup at `60` minutes, NOT `100`!).",
      ),
    ],
    exampleNe: [
      p("एउटा आयताकार खेलमैदानको लम्बाइ `25 m` र चौडाइ `15 m` छ भने १ फन्को घुम्दा कति मिटर हिँडिन्छ ?"),
      step(1, "१ फन्को = परिमाप $= 2 \\times (25 + 15) = 2 \\times 40 = \\mathbf{80\\text{ मिटर}}$।"),
    ],
    exampleEn: [
      p("School begins at 9:30 AM and closes at 3:45 PM. How long is the school day?"),
      step(1, "9:30 AM to 3:30 PM = **6 hours**; plus 15 minutes = **6 hours 15 minutes**."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एउटा घनाकार (Cube) बाकसमा जम्मा कति ओटा सतह (Faces) र कुना (Vertices) हुन्छन् — दुवैको **योगफल (`Faces + Vertices`)** कति हुन्छ ?",
        ),
      ],
      en: [p("In a solid **Cube** (like a dice), what is the sum of its total **Faces + Vertices**?")],
      answer: {
        type: "numeric",
        value: 14,
        tolerance: 0,
        explanation: {
          ne: [p("Cube मा **6 सतह (Faces)** र **8 कुना (Vertices)** हुन्छन् → $6 + 8 = 14$।")],
          en: [p("A cube has $6$ faces and $8$ vertices: $6 + 8 = 14$.")],
        },
      },
    },
  },
  // ── Primary Science (4 topics) ──────────────────────────────────────────────
  {
    parentCode: "pri-science-core",
    code: "pri-sci-t1-living-nonliving-plants-animals",
    titleNe: "सजीव र निर्जीव वस्तु, बिरुवाका भाग र जीवजन्तुको वासस्थान",
    titleEn: "Living vs Non-Living Things, Parts of a Plant & Animal Habitats",
    prefix: "Primary Science 1: Plants & Animals",
    lessonNe: [
      p(
        "सजीव प्राणी (**Living things**: बिरुवा, चरा, माछा, मानिस) ले **सास फेर्छन्, खाना खान्छन्, बढ्छन्, चाल गर्छन् र सन्तान जन्माउँछन्**; जबकि निर्जीव वस्तु (**Non-living**: ढुङ्गा, कलम, पानी, पहाड) बढ्दैनन् र सास फेर्दैनन्।",
      ),
      table(
        ["बिरुवाको भाग", "मुख्य काम", "दैनिक खाने भाग उदाहरण"],
        [
          ["**जरा (Root)**", "माटोबाट पानी/खनिज सोस्ने र बिरुवालाई थाम्ने", "मुला, गाजर, सखरखण्ड"],
          ["**काण्ड (Stem)**", "पानी र खाना पात–फूलमा पुर्‍याउने, बिरुवा ठड्याउने", "उखु, आलु (भूमिगत काण्ड), अदुवा"],
          ["**पात (Leaf)**", "घामको प्रकाशमा **खाना बनाउने (बिरुवाको भान्छा)**", "साग, पालुङ्गो, बन्दाकोबी"],
          ["**फूल र फल/बीउ**", "बीउ निर्माण गरी नयाँ बिरुवा जन्माउने", "काउली (फूल), आँप (फल), केराउ (बीउ)"],
        ],
        "फूल फुल्ने बिरुवाका भाग र तिनका कार्य",
      ),
    ],
    lessonEn: [
      p(
        "Classify animals cleanly by **food & habitat**:\n- **Food Habits:** **Herbivores** (plant-eaters: cow, elephant, goat), **Carnivores** (meat-eaters: tiger, eagle), **Omnivores** (both plants & meat: human, bear, crow).\n- **Habitats:** **Terrestrial** (land: deer, yak in Himalayas), **Aquatic** (water: fish breathe via **gills**), **Amphibians** (both land & water: frog, toad).",
      ),
    ],
    noteNe: [
      p(
        "**रोचक विज्ञान तथ्य:** बिरुवाको **पातमा हुने हरियो रङ (Chlorophyll)** र सूर्यको प्रकाशले नै बिरुवाको खाना बन्ने भएकाले पातलाई **बिरुवाको भान्छाघर (Kitchen of the plant)** भनिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Note why **Cars move** yet remain **Non-living**: Cars cannot breathe, grow bigger on their own, reproduce baby cars, or move without fuel and a driver!",
      ),
    ],
    exampleNe: [
      p("हामीले खाने यी तरकारीहरू बिरुवाको कुन भाग हुन्: **गाजर**, **आलु**, **पालुङ्गो** ?"),
      step(1, "**गाजर** = जरा; **आलु** = काण्ड (Stem tuber); **पालुङ्गो** = पात।"),
    ],
    exampleEn: [
      p("Sort Cow, Tiger, and Bear into Herbivore, Carnivore, and Omnivore."),
      step(
        1,
        "**Cow** = Herbivore; **Tiger** = Carnivore; **Bear** = Omnivore (eats berries, roots, honey, and fish).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "सूर्यको प्रकाशमा हरितकणको सहायताले बिरुवाका लागि खाना तयार पार्ने हुनाले बिरुवाको कुन भागलाई **'बिरुवाको भान्छाघर'** भनिन्छ ?",
        ),
      ],
      en: [
        p("Which part of a green plant acts as its **food factory (kitchen)** by making food in sunlight?"),
      ],
      options: [
        opt("a", "जरा (Root)", "Root"),
        opt("b", "पात (Leaf)", "Leaf"),
        opt("c", "फूल (Flower)", "Flower"),
        opt("d", "बीउ (Seed)", "Seed"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "जराले माटोबाट पानी र लवण मात्र सोस्छ।", en: "Roots absorb water and minerals." },
          c: { ne: "फूल प्रजनन गरी फल र बीउ बनाउन मद्दत गर्छ।", en: "Flowers handle reproduction." },
          d: { ne: "बीउबाट नयाँ बिरुवा उम्रिन्छ।", en: "Seeds sprout into new seedlings." },
        }),
        explanation: {
          ne: [p("**हरियो पात** ले सूर्यको प्रकाश, पानी र कार्बन डाइअक्साइडबाट प्रकाशसंश्लेषणद्वारा खाना बनाउँछ।")],
          en: [p("**Green leaves** contain chlorophyll to synthesize food via photosynthesis.")],
        },
      },
    },
  },
  {
    parentCode: "pri-science-core",
    code: "pri-sci-t2-human-body-senses-healthy-food",
    titleNe: "मानव शरीरका ५ ज्ञानेन्द्रिय, सन्तुलित आहार र स्वस्थ बानी",
    titleEn: "Five Sense Organs, Balanced Diet (Food Groups) & Healthy Hygiene",
    prefix: "Primary Science 2: Senses & Nutrition",
    lessonNe: [
      p(
        "हाम्रो शरीरले बाहिरी संसार चिन्न **५ ओटा ज्ञानेन्द्रिय (Five Sense Organs)** प्रयोग गर्छ: **आँखा (देख्ने), कान (सुन्ने), नाक (सुँघ्ने), जिब्रो (स्वाद लिने) र छाला (छोएर तातो/चिसो/कठोर थाहा पाउने)**।",
      ),
      table(
        ["खाद्य तत्त्व (Nutrient)", "शरीरमा मुख्य काम", "नेपाली घरका सहज स्रोत"],
        [
          ["**कार्बोहाइड्रेट (Carbohydrates)**", "तुरुन्तै **ऊर्जा र शक्ति** दिने", "भात, रोटी, मकै, आलु, कोदो"],
          ["**प्रोटिन (Proteins)**", "**शरीर बढाउने** र घाउ/कोष मर्मत गर्ने", "दाल, भटमास, अण्डा, दूध, माछा–मासु"],
          [
            "**भिटामिन र खनिज**",
            "**रोगबाट बचाउने** र आँखा/हड्डी बलियो राख्ने",
            "हरियो सागसब्जी, सुन्तला, गाजर, अम्बा",
          ],
          ["**चिल्लो (Fats) र पानी**", "न्यानो राख्ने र खाना पचाउने/रगत चलाउने", "घिउ, तेल, बदाम, प्रशस्त सफा पानी"],
        ],
        "स्वस्थ र सन्तुलित आहारका चार मुख्य स्तम्भ",
      ),
    ],
    lessonEn: [
      p(
        "A **Balanced Diet (सन्तुलित आहार)** contains all essential nutrients—Carbohydrates, Proteins, Fats, Vitamins, Minerals, Roughage (Fibre), and Water—in right proportions rather than eating only junk noodles or sweets!\n\n- **Tooth Care:** Brush twice daily (morning and **before bedtime**) to prevent cavity acids.\n- **Vitamin Highlights:** **Vitamin A** (carrots/greens → sharp eyesight); **Vitamin C** (amla/lemon → healthy gums); **Vitamin D** (morning sunlight → strong bones!).",
      ),
    ],
    noteNe: [
      p(
        "**स्वास्थ्य सावधानी:** सधैँ उही थरी खाना वा जङ्क फुड (चाउचाउ, चिप्स) मात्र खाए शरीर कमजोर हुन्छ — **दाल, भात, तरकारी, सागपात र फलफूल** मिसाएर खाँदा पूर्ण पोषण मिल्छ!",
      ),
    ],
    noteEn: [
      p(
        "Remember: **Milk** is packed with **Calcium** & **Protein** for growing bones; **Sunlight** helps human skin make **Vitamin D** naturally!",
      ),
    ],
    exampleNe: [
      p("यदि कसैको दाँत र गिजाबाट रगत आउँछ वा रोग प्रतिरोध कमजोर छ भने कुन भिटामिनयुक्त फलफूल खानुपर्छ ?"),
      step(1, "**भिटामिन C** (अमला, कागती, सुन्तला, गोलभेँडा) ले गिजा बलियो बनाउँछ र स्कर्भी रोगबाट बचाउँछ।"),
    ],
    exampleEn: [
      p("Which sense organ covers the largest area of the human body and detects hot vs cold?"),
      step(
        1,
        "Our **Skin (छाला)** — covering the whole exterior body with touch, pain, pressure, heat, and cold sensors.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "बढ्दै गरेका बालबालिकाको **शरीर र मांसपेशी निर्माण (Body-building)** का लागि कुन पोषक तत्त्व सबैभन्दा आवश्यक पर्दछ ?",
        ),
      ],
      en: [
        p(
          "Which nutrient group is primarily known as **body-building food** for growing muscles and repairing tissues?",
        ),
      ],
      options: [
        opt("a", "प्रोटिन — दाल, भटमास, अण्डा, दूध", "Proteins (lentils, soy, eggs, milk)"),
        opt("b", "केवल नुन र चिनी", "Only salt and sugar"),
        opt("c", "केवल पानी", "Plain water alone"),
        opt("d", "कार्बोहाइड्रेट मात्र", "Pure starch only"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: { ne: "बढी चिनी र नुन हानिकारक हुन्छन्।", en: "Excess sugar/salt harms health." },
          c: {
            ne: "पानी जीवनका लागि जरूरी छ तर प्रोटिन जस्तै तन्तु निर्माण गर्दैन।",
            en: "Water doesn't build muscle tissue.",
          },
          d: {
            ne: "कार्बोहाइड्रेट मुख्यतः ऊर्जा दिन्छ, प्रोटिनले निर्माण गर्छ।",
            en: "Carbs primarily give fuel energy, whereas proteins build body tissues.",
          },
        }),
        explanation: {
          ne: [p("दाल, गेडागुडी, भटमास, दूध र अण्डामा पाइने **प्रोटिन** ले शरीरको वृद्धि विकास र कोष मर्मत गर्दछ।")],
          en: [p("**Proteins** supply amino acids needed to grow muscles, bones, and repair cells.")],
        },
      },
    },
  },
  {
    parentCode: "pri-science-core",
    code: "pri-sci-t3-water-air-weather-seasons-nepal",
    titleNe: "पानी चक्र (Water Cycle), हावाका गुण र नेपालका ऋतुहरू",
    titleEn: "Water Cycle, Properties of Air, Weather & Seasons in Nepal",
    prefix: "Primary Science 3: Water Cycle & Air",
    lessonNe: [
      p(
        "सूर्यको तापले नदी–तालको पानी **वाष्प (Evaporation)** बनेर आकाशमा जान्छ, चिसिएर **बादल (Condensation)** बन्छ र पुनः **वर्षा/हिउँ (Precipitation)** का रूपमा जमिनमा झर्छ — यस निरन्तर चक्रलाई **पानी चक्र (Water Cycle)** भनिन्छ।",
      ),
      list([
        "**हावा (Air) का गुणहरू:** हावा देखिँदैन तर अनुभव हुन्छ; **हावाले ठाउँ ओगट्छ (Occupies space), तौल हुन्छ (Has weight) र चाप दिन्छ**; हावामा **नाइट्रोजन (~७८%) र अक्सिजन (~२१%)** मुख्य ग्यास हुन् (सास फेर्न र आगो बल्न **अक्सिजन** अनिवार्य छ!)।",
        "**नेपालका मुख्य ऋतु/मौसम:** गर्मी/वसन्त, **मनसुन वर्षा (असार–भदौ)** — धान रोपाइँको समय, शरद (दशैँ–तिहारको सफा हिमाल देखिने मौसम) र **हिउँद (जाडो)**।",
      ]),
    ],
    lessonEn: [
      p(
        "Three natural states of Water swap effortlessly by heating or cooling:\n- **Solid (Ice)** + Heat → **Liquid (Water)** (Melting)\n- **Liquid (Water)** + Heat → **Gas (Water Vapour)** (Evaporation)\n- **Water Vapour** − Cool → **Liquid Droplets / Clouds** (Condensation — just like drops on the outside of a cold bottle!).\n\nAnd keep water safe by **Boiling (उमाल्ने)**, **Filtering (छान्ने)**, and never throwing plastics into local rivers!",
      ),
    ],
    noteNe: [
      p(
        "**सजिलो प्रयोग:** खाली गिलासलाई पानीमा सिधा घोप्ट्याउँदा भित्र पानी पस्दैन — किनकि गिलासभित्र पहिले नै **हावा** ले ठाउँ ओगटेको हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Prove air has weight: Hang two equally inflated balloons on a ruler balance, pop one with a pin — the side with the **full balloon dips down**!",
      ),
    ],
    exampleNe: [
      p("फ्रिजबाट निकालेको चिसो पानीको गिलासको **बाहिरपट्टि** साना पानीका थोपा किन देखिन्छन् ?"),
      step(
        1,
        "हावामा रहेको अदृश्य जलवाष्प चिसो गिलासको सतहमा ठोकिएर चिसिँदा **संघनन (Condensation)** भई पानीका थोपा बन्छन् (गिलास भित्रबाट चुहिएको होइन!)।",
      ),
    ],
    exampleEn: [
      p("Why does a burning candle go out immediately when covered tightly by an inverted glass jar?"),
      step(
        1,
        "Because burning requires **Oxygen gas** from air; once the trapped oxygen inside the jar finishes, flame stops.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("चिसो आकाशमा जलवाष्प चिसिएर स–साना पानीका थोपा जम्दै **बादल बन्ने** प्रक्रियालाई के भनिन्छ ?")],
      en: [p("Which stage of the Water Cycle cools water vapour high in the sky to form clouds?")],
      options: [
        opt("a", "वाष्पीकरण (Evaporation)", "Evaporation"),
        opt("b", "संघनन (Condensation)", "Condensation"),
        opt("c", "पग्लने प्रक्रिया (Melting)", "Melting"),
        opt("d", "जम्ने प्रक्रिया (Freezing)", "Freezing"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "वाष्पीकरणमा तरल पानी तातेर बाफ बन्छ।", en: "Evaporation turns liquid water into vapour." },
          c: { ne: "पग्लनुमा बरफ तरल पानी बन्छ।", en: "Melting turns solid ice into water." },
          d: { ne: "जम्नुमा पानी कडा बरफ बन्छ।", en: "Freezing turns water into solid ice." },
        }),
        explanation: {
          ne: [p("बाफ (ग्यास) चिसिएर तरल थोपा भई बादल बन्ने प्रक्रिया **संघनन (Condensation)** हो।")],
          en: [p("**Condensation** transforms rising cool water vapour back into liquid cloud droplets.")],
        },
      },
    },
  },
  {
    parentCode: "pri-science-core",
    code: "pri-sci-t4-solar-system-earth-energy-magnets",
    titleNe: "सूर्य, पृथ्वी र चन्द्रमा (दिन–रात/ऋतु), ऊर्जा र चुम्बकका गुण",
    titleEn: "Sun, Earth, Moon (Day/Night & Seasons), Energy Forms & Simple Magnets",
    prefix: "Primary Science 4: Earth, Energy & Magnets",
    lessonNe: [
      p(
        "हाम्रो **पृथ्वी** सौर्यमण्डलको तेस्रो र जीवन सम्भव भएको एक मात्र ग्रह हो। पृथ्वी **आफ्नै अक्षमा घुम्दा (Rotation — २४ घण्टा)** **दिन र रात** हुन्छन् भने सूर्यको वरिपरि घुम्दा (**Revolution — ३६५ दिन**) **ऋतु परिवर्तन (जाडो, गर्मी)** हुन्छ।",
      ),
      table(
        ["अवधारणा", "वैज्ञानिक तथ्य", "दैनिक प्रयोग / अवलोकन"],
        [
          [
            "**पृथ्वी परिक्रमा**",
            "पश्चिमबाट पूर्व घुम्ने हुँदा सूर्य **पूर्वमा उदाउँछ**",
            "आधा भाग घामतिर = दिन; अँध्यारो भाग = रात",
          ],
          [
            "**सौर्यमण्डलका ८ ग्रह**",
            "बुध, शुक्र, पृथ्वी, मङ्गल, बृहस्पति (**सबैभन्दा ठूलो**), शनि, अरुण, वरुण",
            "पृथ्वीको उपग्रह = **चन्द्रमा** (आफ्नै उज्यालो हुँदैन, सूर्यको प्रकाश परावर्तन गर्छ!)",
          ],
          [
            "**ऊर्जा (Energy)**",
            "प्रकाश, ताप, ध्वनि, विद्युत् र सौर्य ऊर्जा",
            "बिरुवा सुकाउन/सोलार प्यानल चलाउन सूर्य मुख्य स्रोत",
          ],
          [
            "**चुम्बक (Magnet)**",
            "उत्तर (N) र दक्षिण (S) गरी **२ ध्रुव**; फलाम/कोबाल्ट/निकेल तान्छ",
            "**समान ध्रुव (N–N) विकर्षित** र **असमान ध्रुव (N–S) आकर्षित** हुन्छन्!",
          ],
        ],
        "पृथ्वी, सौर्यमण्डल, ऊर्जा र चुम्बक मुख्य तथ्य",
      ),
    ],
    lessonEn: [
      p(
        "Primary Space & Physical Science essentials:\n- **Moon Phases:** Half the Moon is always sunlit, but as it orbits Earth (~29.5 days) we see changing shapes (**New Moon / औँसी** → **Full Moon / पूर्णिमा**).\n- **Transparent, Translucent & Opaque:** Glass lets all light through (**Transparent**); oiled paper lets some blur (**Translucent**); wood/stone blocks light creating a **Shadow** (**Opaque**).\n- **Magnet Polarity:** Suspended freely, a bar magnet always aligns **North–South** (basis of a **Magnetic Compass**!).",
      ),
    ],
    noteNe: [
      p(
        "**छोटो तथ्य:** सूर्य तारा हो (ग्रह होइन!), चन्द्रमा पृथ्वीको प्राकृतिक **उपग्रह (Satellite)** हो, र **बृहस्पति (Jupiter)** सौर्यमण्डलको सबैभन्दा **ठूलो ग्रह** हो!",
      ),
    ],
    noteEn: [
      p(
        "Quick memory rule: **Rotation (Spin = 24 hrs)** → **Day & Night**; **Revolution (Orbit = 1 year) + Tilt** → **Seasons**.",
      ),
    ],
    exampleNe: [
      p("दुईओटा छड चुम्बकका **North र North** ध्रुवलाई नजिक ल्याउँदा के हुन्छ ?"),
      step(
        1,
        "समान ध्रुवहरू एकअर्काबाट पर धकेलिन्छन् (**Repel / विकर्षण** हुन्छ); N र S ल्याउँदा मात्र टाँसिन्छन् (**Attract**)।",
      ),
    ],
    exampleEn: [
      p("Why can a magnet separate iron nails dropped inside a bowl of dry rice easily?"),
      step(
        1,
        "Because **Iron is magnetic** while **rice grains are non-magnetic**, so only the iron nails snap cleanly onto the magnet!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("पृथ्वीमा **दिन र रात** हुनुको मुख्य कारण कुन हो ?")],
      en: [p("What directly causes regular **Day and Night** on Earth?")],
      options: [
        opt("a", "पृथ्वीले सूर्यको वरिपरि घुम्नु (Revolution)", "Earth revolving around the Sun"),
        opt(
          "b",
          "पृथ्वी आफ्नै अक्षमा २४ घण्टामा एक फन्को घुम्नु (Rotation)",
          "Earth spinning on its own axis every 24 hours (Rotation)",
        ),
        opt("c", "चन्द्रमाले पृथ्वी घुम्नु", "Moon orbiting Earth"),
        opt("d", "सूर्य पृथ्वीको वरिपरि घुम्नु", "Sun orbiting Earth"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "सूर्य घुम्नाले वर्ष र ऋतु परिवर्तन हुन्छ, दैनिक दिन–रात होइन।",
            en: "Revolution around the Sun drives seasons and the year.",
          },
          c: {
            ne: "चन्द्रमाको गतिले पूर्णिमा–औँसी र ज्वारभाटा ल्याउँछ।",
            en: "Moon's orbit causes lunar phases and tides.",
          },
          d: { ne: "सूर्य पृथ्वी वरिपरि घुम्दैन, पृथ्वी सूर्य वरिपरि घुम्छ।", en: "The Earth orbits the Sun." },
        }),
        explanation: {
          ne: [
            p("पृथ्वी आफ्नै धुरीमा २४ घण्टामा फन्को मार्ने **परिभ्रमण (Rotation)** ले सूर्यपट्टि दिन र पछाडि रात बनाउँछ।"),
          ],
          en: [
            p(
              "Earth's 24-hour **axial rotation** continually turns one hemisphere toward sunlight (Day) and away into darkness (Night).",
            ),
          ],
        },
      },
    },
  },
  // ── Primary English (4 topics) ──────────────────────────────────────────────
  {
    parentCode: "pri-english-core",
    code: "pri-eng-t1-alphabet-vowels-phonics-sight-words",
    titleNe: "अंग्रेजी वर्णमाला, Vowels/Consonants, ध्वनि (Phonics) र आधारभूत शब्दहरू",
    titleEn: "English Alphabet, Vowels & Consonants, Phonics Sounds & Sight Words",
    prefix: "Primary English 1: Phonics & Reading",
    lessonNe: [
      p(
        "अंग्रेजीमा जम्मा **२६ ओटा अक्षर (Letters)** हुन्छन्। तीमध्ये **५ ओटा स्वर वर्ण (`a, e, i, o, u` — Vowels)** र बाँकी **२१ ओटा व्यञ्जन वर्ण (Consonants)** हुन्। अक्षरको नाम होइन **ध्वनि (Sound / Phonics)** चिनेर पढ्दा कुनै पनि नयाँ अंग्रेजी शब्द सजिलै उच्चारण गर्न सकिन्छ!",
      ),
      table(
        ["अंग्रेजी ध्वनि वर्ग", "मुख्य नियम", "सरल अभ्यास उदाहरण"],
        [
          [
            "**Short Vowel Sounds**",
            "व्यञ्जन–स्वर–व्यञ्जन (`CVC`) छोटो उच्चारण",
            "`c-a-t` (क्यात), `p-e-n` (पेन), `s-i-t` (सिट), `h-o-t` (हट), `c-u-p` (कप)",
          ],
          [
            "**Magic 'e' (Long Vowel)**",
            "अन्त्यमा मौन `e` थपिँदा पहिलो Vowel लामो बन्छ",
            "`tap → **tape**`, `kit → **kite**`, `hop → **hope**`, `cub → **cube**`",
          ],
          [
            "**Consonant Digraphs**",
            "२ अक्षर मिलेर बन्ने १ नयाँ ध्वनि",
            "**`sh`** (ship), **`ch`** (chair), **`th`** (this / three), **`ph`** (`फ` — phone)",
          ],
          [
            "**आधारभूत Sight Words**",
            "ध्वनि नियम नमानी तुरुन्तै चिनिने बारम्बार आउने शब्द",
            "`the, you, she, said, they, was, come, look`",
          ],
        ],
        "प्राथमिक अंग्रेजी पठन सीप: Phonics र Magic-E नियम",
      ),
    ],
    lessonEn: [
      p(
        "Help young learners decode real words instead of memorizing every word slowly:\n1. **Blend letter sounds smoothly:** `/b/ - /a/ - /g/` → **bag**; `/f/ - /r/ - /o/ - /g/` → **frog**.\n2. **The Magic Silent 'e' Rule:** Adding silent `e` at the end turns a short vowel sound into the letter's own name: `mat → m**a**t**e**`, `pin → p**i**n**e**`, `not → n**o**t**e**`.\n3. **Rhyming Families (`-at, -an, -ing, -ook`):** Group *cat, hat, mat, sat* together to unlock dozens of words rapidly!",
      ),
    ],
    noteNe: [
      p(
        "**अक्षर गन्ती स्पष्ट:** अंग्रेजीमा **२६ अक्षर** र **५ Vowels (`A, E, I, O, U`)** हुन्छन् — अनि `C` अक्षर पछि `e, i, y` आए सामान्यतः `'स'` (`city, ice`) र अन्यमा `'क'` (`cat, cup`) उच्चारण हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Daily reading habit: Read aloud for 10 minutes sliding a finger smoothly under CVC words and Magic-E pairs.",
      ),
    ],
    exampleNe: [
      p("यी शब्दको अन्त्यमा Magic **`e`** थप्दा कस्ता नयाँ शब्द बन्छन्: **`cap`**, **`bit`**, **`tub`** ?"),
      step(1, "`cap + e` = **cape**, `bit + e` = **bite**, `tub + e` = **tube**!"),
    ],
    exampleEn: [
      p("Spot the `ph` sound in everyday science & school words."),
      step(1, "**`ph`** always sounds like `/f/`: **phone, photo, elephant, alphabet**!"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("अंग्रेजी वर्णमालाका २६ अक्षरमध्ये **५ ओटा Vowels** कुन समूहमा पर्दछन् ?")],
      en: [p("Which group lists the **5 standard English Vowel letters** correctly?")],
      options: [
        opt("a", "b, c, d, f, g", "b, c, d, f, g"),
        opt("b", "a, e, i, o, u", "a, e, i, o, u"),
        opt("c", "a, e, s, t, y", "a, e, s, t, y"),
        opt("d", "x, y, z, w, r", "x, y, z, w, r"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "यिनीहरू व्यञ्जन (Consonants) हुन्।", en: "These are all consonants." },
          c: { ne: "'s' र 't' व्यञ्जन हुन्।", en: "'s' and 't' are consonants." },
          d: { ne: "यसमा प्रमुख Vowels छैनन्।", en: "These are consonants." },
        }),
        explanation: {
          ne: [p("**`a, e, i, o, u`** अंग्रेजीका ५ मूल स्वर वर्ण (Vowels) हुन्।")],
          en: [p("**`a, e, i, o, u`** are the five English vowel letters.")],
        },
      },
    },
  },
  {
    parentCode: "pri-english-core",
    code: "pri-eng-t2-nouns-pronouns-verbs-adjectives",
    titleNe: "नाम (Noun), सर्वनाम (Pronoun), क्रिया (Verb), विशेषण र एकवचन/बहुवचन",
    titleEn: "Naming Words (Nouns), Pronouns, Action Verbs, Adjectives & Plurals",
    prefix: "Primary English 2: Basic Parts of Speech",
    lessonNe: [
      p(
        "सरल अंग्रेजी वाक्य बनाउन चार आधारभूत शब्द–समूह चिन्नुपर्छ: **Naming Words (`Nouns`)**, **Replacing Words (`Pronouns`)**, **Action Words (`Verbs`)**, र **Describing Words (`Adjectives`)**।",
      ),
      table(
        ["व्याकरण शब्द (Part of Speech)", "सरल अर्थ", "उदाहरण"],
        [
          ["**Noun (नाम)**", "मानिस, ठाउँ, जनावर वा वस्तुको नाम", "Sita, Kathmandu, dog, mango, book"],
          ["**Pronoun (सर्वनाम)**", "नाम दोहोरिन नदिन सट्टामा आउने शब्द", "`I, we, you, he, she, it, they`"],
          ["**Verb (क्रिया)**", "काम वा गतिविधि जनाउने शब्द", "`run, eat, write, jump, sleep, sing`"],
          ["**Adjective (विशेषण)**", "नाम कस्तो छ भनी गुण/रङ/संख्या बताउने", "`red, tall, sweet, three, happy`"],
        ],
        "बालबालिकाका लागि ४ आधारभूत अंग्रेजी शब्द वर्ग",
      ),
    ],
    lessonEn: [
      p(
        "Master **Singular to Plural** spelling rules clearly for Grades 1–5:\n1. **Normal rule:** Add `-s` (`book → books`, `apple → apples`).\n2. **Words ending in `-s, -sh, -ch, -x, -o`:** Add **`-es`** (`bus → buses`, `box → boxes`, `mango → mangoes`).\n3. **Consonant + `y`:** Drop `y` and add **`-ies`** (`baby → babies`, `story → stories`), whereas Vowel + `y` simply adds `-s` (`boy → boys`)!\n4. **Irregular Plurals:** `child → **children**`, `foot → **feet**`, `tooth → **teeth**`, `man → **men**`, `mouse → **mice**`.",
      ),
    ],
    noteNe: [
      p(
        "**विशेष टिप्स:** `childs` वा `tooths` कहिल्यै नलेख्नुहोस्! सही बहुवचन **`children`** र **`teeth`** हो अनि निर्जीव वस्तु र जनावर एकवचनको सट्टामा **`it`** प्रयोग गरिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Notice Proper vs Common Nouns: Always start **Proper Nouns** (specific names like *Nepal, Pokhara, Sunday, Rita*) with a **CAPITAL letter**!",
      ),
    ],
    exampleNe: [
      p("तलको वाक्यबाट Noun, Verb र Adjective छुट्याउनुहोस्: *The cute puppy drinks warm milk.*"),
      step(1, "**Nouns:** `puppy, milk`; **Adjectives:** `cute, warm`; **Verb:** `drinks`।"),
    ],
    exampleEn: [
      p("Turn `glass`, `cherry`, `toy`, and `child` into Plurals."),
      step(
        1,
        "`glasses` (`-ss` + `es`), `cherries` (`Consonant + y → ies`), `toys` (`Vowel + y → s`), `children` (irregular).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("अंग्रेजीमा **`child`** र **`story`** शब्दका सही **बहुवचन (Plural)** रूप कुन जोडी हो ?")],
      en: [p("Pick the correct **Plural** forms of **`child`** and **`story`**:")],
      options: [
        opt("a", "childs / storys", "childs / storys"),
        opt("b", "children / stories", "children / stories"),
        opt("c", "childrens / storyes", "childrens / storyes"),
        opt("d", "child / stories", "child / stories"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'child' र consonant+'y' मा '-s' मात्र जोडिँदैन।",
            en: "Wrong regular '-s' on irregular & '-y' nouns.",
          },
          c: { ne: "'childrens' र 'storyes' अशुद्ध हिज्जे हुन्।", en: "Misspelled plural forms." },
          d: { ne: "'child' एकवचन नै रह्यो।", en: "'child' is still singular." },
        }),
        explanation: {
          ne: [
            p("`child` को अनियमित बहुवचन **`children`** र व्यञ्जन + `y` (`story`) को बहुवचन **`stories`** हुन्छ।"),
          ],
          en: [
            p(
              "`child` becomes irregular **`children`**, and consonant+`y` noun `story` switches to **`stories`**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "pri-english-core",
    code: "pri-eng-t3-simple-sentences-is-am-are-tenses",
    titleNe: "सरल वाक्य रचना: `is / am / are`, `has / have` र वर्तमान–भूत काल",
    titleEn: "Building Clean Simple Sentences: is/am/are, has/have & Everyday Tenses",
    prefix: "Primary English 3: Simple Sentences",
    lessonNe: [
      p(
        "सही सरल वाक्य बनाउन कुन कर्तासँग **`is, am, are`** अनि **`has, have`** लाग्छ भन्ने पक्का जान्नुपर्छ। अंग्रेजीको हरेक वाक्य **Capital letter** बाट सुरु भई पूर्णविराम (`.`) वा प्रश्नचिह्न (`?`) मा टुङ्गिन्छ।",
      ),
      table(
        ["कर्ता (Subject)", "अवस्था (`be`: अहिले)", "स्वामित्व (`कुनै चिज छ`)", "दैनिक क्रिया (`Simple Present`)"],
        [
          ["**`I`** (म)", "**`am`**", "**`have`**", "`I play / read.` (`V1`)"],
          [
            "**`He / She / It / एक नाम`**",
            "**`is`**",
            "**`has`**",
            "`She **plays** / reads.` (`V1 + s/es`!)",
          ],
          ["**`You / We / They / बहुवचन`**", "**`are`**", "**`have`**", "`They **play** / read.` (`V1`)"],
        ],
        "`is/am/are`, `has/have` र Simple Present को सुनौलो तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Also master **Past `be` & action verbs** smoothly:\n- `I / He / She / It` → **`was`** (*Yesterday I **was** at home*); `You / We / They` → **`were`** (*They **were** happy*).\n- **Question Rule:** Move `is/am/are` to the front (`**Are** you ready?`), or use `Do / Does` (`**Does** your sister like mangoes?` — drop the `-s` on *like* after `Does`!).",
      ),
    ],
    noteNe: [
      p(
        "**प्रायः हुने गल्ती:** `He, She, It` वा एक नाम (**`Ram`**) सँग अहिलेको समयमा **`have` होइन `has`** राख्नुहोस् (*Ram **has** a blue bag*) र क्रियामा `-s` जोड्नुहोस् (*The sun **rises** in the east*)!",
      ),
    ],
    noteEn: [
      p(
        "Remember: `You` ALWAYS takes **`are`** and **`were`** even when talking to just one person (`You are my best friend`)!",
      ),
    ],
    exampleNe: [
      p(
        "खाली ठाउँ भर्नुहोस्: *My friends ______ (is/are) playing football, and Gita ______ (has/have) a red whistle.*",
      ),
      step(1, "`My friends` (बहुवचन) → **are**; `Gita` (एक व्यक्ति) → **has**।"),
    ],
    exampleEn: [
      p("Turn *'He goes to school by bus.'* into a Yes/No question."),
      step(1, "**Does he go to school by bus?** (Note: `goes` switches back to base `go` after `Does`)."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "सही जोडीले वाक्य पूरा गर्नुहोस्: *The birds ______ flying in the sky, and one little sparrow ______ a shiny feather.*",
        ),
      ],
      en: [
        p(
          "Pick the grammatically correct verb pair: *The children ______ studying quietly, and Hari ______ two sharp pencils.*",
        ),
      ],
      options: [
        opt("a", "is / have", "is / have"),
        opt("b", "are / has", "are / has"),
        opt("c", "are / have", "are / have"),
        opt("d", "am / has", "am / has"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'children' बहुवचन भएकाले 'is' हुँदैन र 'Hari' एकवचन भएकाले 'has' चाहिन्छ।",
            en: "Wrong singular/plural pair.",
          },
          c: { ne: "'Hari' एक नाम हुँदा 'have' मिल्दैन।", en: "'Hari' takes singular 'has', not 'have'." },
          d: { ne: "'am' केवल 'I' सँग मात्र लाग्छ।", en: "'am' pairs exclusively with 'I'." },
        }),
        explanation: {
          ne: [p("बहुवचन `children` सँग **`are`** र एकवचन `Hari` सँग **`has`** प्रयोग हुन्छ।")],
          en: [
            p(
              "Plural `The children` pairs with **`are`**, while singular third-person `Hari` takes **`has`**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "pri-english-core",
    code: "pri-eng-t4-everyday-conversation-polite-stories",
    titleNe: "दैनिक अंग्रेजी संवाद, शिष्टाचार वाक्य र छोटो नैतिक कथा पठन",
    titleEn: "Everyday Spoken Conversation, Polite Expressions & Short Story Comprehension",
    prefix: "Primary English 4: Conversation & Stories",
    lessonNe: [
      p(
        "दैनिक जीवनमा आत्मविश्वासका साथ अंग्रेजी बोल्न **शिष्टाचारका जादुई शब्दहरू (Polite Magic Words)** — `Please, Thank you, Excuse me, Sorry, May I...?` — र स–साना स्थितिअनुसार संवाद जान्नु अत्यन्त उपयोगी हुन्छ।",
      ),
      table(
        ["परिस्थिति (Situation)", "शिष्टाचार अंग्रेजी अभिव्यक्ति", "नेपाली अर्थ"],
        [
          [
            "बिहान / दिउँसो भेट्दा",
            "Good morning! How are you? — *I'm great, thank you!*",
            "शुभप्रभात! सन्चै हुनुहुन्छ?",
          ],
          [
            "केही माग्दा वा अनुरोध गर्दा",
            "**Could / May I borrow** your eraser, **please**?",
            "कृपया म एकछिन रबर लिन सक्छु?",
          ],
          [
            "गल्ती हुँदा / बाटो माग्दा",
            "**I'm sorry** for the bump! / **Excuse me**, may I go out?",
            "माफ गर्नुहोस् / एकछिन बाटो पाऊँ?",
          ],
          ["सहायता वा उपहार पाउँदा", "**Thank you so much!** — *You're welcome!*", "धेरै धन्यवाद! — स्वागत छ!"],
        ],
        "दैनिक विद्यालय र घरमा बोलिने आधारभूत शिष्ट संवाद",
      ),
    ],
    lessonEn: [
      p(
        "**Reading Short Moral Stories Effectively (4 Wh-Questions):**\nWhen reading a short story (*The Thirsty Crow*, *The Hare and the Tortoise*, or *The Honest Woodcutter*), train kids to answer:\n1. **Who** are the main characters?\n2. **Where & When** does the story happen?\n3. **What problem** did the character face & how did they solve it?\n4. **What moral / lesson** did we learn (*Slow and steady wins; Honesty is the best policy*)?",
      ),
    ],
    noteNe: [
      p(
        "**नियमित बोल्ने अभ्यास:** कक्षाभित्र पस्दा *'May I come in, Sir/Ma'am?'* र गल्तीले कसैलाई छोइँदा *'Excuse me'* वा *'I am sorry'* भन्ने बानी बसाल्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Politeness rule: Always soften a request (`Open the door`) by adding **`Please`** or turning it into **`Could you open the door, please?`**.",
      ),
    ],
    exampleNe: [
      p("यदि तिमीले भूलवश साथीको पानीको बोतल खसायौ भने के भन्नुपर्छ, र साथीले क्षमा दिएपछि के उत्तर दिनुपर्छ ?"),
      step(
        1,
        "**I'm really sorry**, I knocked your bottle over by mistake. Let me pick it up! → साथीको *'It's okay'* पछि **Thank you!**।",
      ),
    ],
    exampleEn: [
      p(
        "Read mini-story: *A crow found a pitcher with very little water at the bottom. It dropped small pebbles one by one until water rose to the top.* What moral does this teach?",
      ),
      step(1, "**Where there is a will, there is a way** — patient clever thinking solves tough problems!"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("कक्षाकोठामा शिक्षक पढाउँदै हुनुहुन्छ र भित्र पस्न अनुमति माग्नुपर्दा कुन शिष्ट वाक्य सबैभन्दा उपयुक्त हुन्छ ?")],
      en: [
        p("Which polite question is best when asking your teacher for permission to enter the classroom?"),
      ],
      options: [
        opt("a", "I am coming inside now!", "I am coming inside now!"),
        opt("b", "May I come in, Ma'am/Sir?", "May I come in, Ma'am/Sir?"),
        opt("c", "Excuse me, goodbye!", "Excuse me, goodbye!"),
        opt("d", "Thank you very much!", "Thank you very much!"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "यो अनुमति नमागी आदेश वा घोषणा जस्तो सुनियो।",
            en: "Sounds demanding rather than asking permission.",
          },
          c: { ne: "'Goodbye' बिदा हुँदा बोलिन्छ।", en: "'Goodbye' is said when leaving." },
          d: { ne: "धन्यवाद पछि वा मद्दत पाउँदा बोलिन्छ।", en: "Said after receiving help." },
        }),
        explanation: {
          ne: [p("अनुमति माग्न विनम्रतापूर्वक **`May I come in...?`** प्रयोग गरिन्छ।")],
          en: [p("**`May I come in...?`** politely requests permission to enter.")],
        },
      },
    },
  },
  // ── Primary Nepali & Social Surroundings (4 topics) ─────────────────────────
  {
    parentCode: "pri-nepali-social-core",
    code: "pri-nep-t1-barnamala-matra-shuddha-lekhan",
    titleNe: "नेपाली वर्णमाला (स्वर र व्यञ्जन), मात्रा र सरल शुद्ध शब्द लेखन",
    titleEn: "Nepali Varnamala (Swar & Byanjan), Matra Signs & Clear Word Reading",
    prefix: "Primary Nepali 1: Varnamala & Matra",
    lessonNe: [
      p(
        "नेपाली भाषाको आधार **देवनागरी लिपि** को वर्णमाला हो। यसमा **१३ स्वर वर्ण** (`अ आ इ ई उ ऊ ऋ ए ऐ ओ औ अं अः`) र **३६ व्यञ्जन वर्ण** (`क` देखि `ज्ञ` सम्म — `क्ष, त्र, ज्ञ` संयुक्त वर्णसहित) हुन्छन्। स्वरको छोटो चिह्नलाई **मात्रा (Matra)** भनिन्छ जसले बाह्रखरी बनाउँछ।",
      ),
      table(
        ["स्वर वर्ण", "मात्रा चिह्न", "`क` सँग बाह्रखरी रूप", "सरल शब्द उदाहरण"],
        [
          ["अ / आ", "(शून्य) / `ा`", "क / का", "कमल / **काका**"],
          ["इ (ह्रस्व) / ई (दीर्घ)", "`ि` (बायाँ) / `ी` (दायाँ)", "कि / की", "**किताब** / **कीरा**"],
          ["उ (ह्रस्व) / ऊ (दीर्घ)", "`ु` (मुनि बायाँ) / `ू` (दायाँ)", "कु / कू", "**कुकुर** / **कूप**"],
          ["ए / ऐ / ओ / औ", "`े` / `ै` / `ो` / `ौ`", "के / कै / को / कौ", "**केरा**, कैँची, **कोदो**, कौवा"],
        ],
        "स्वर वर्ण र मात्राबाट शब्द निर्माण अभ्यास",
      ),
    ],
    lessonEn: [
      p(
        "Building strong Nepali reading & writing fluency in Grades 1–5:\n- **मात्रा Direction Check:** `ि` (*ह्रस्व इकार*) always hooks **before** the letter from the **left** (`कि, दि`), while `ी` (*दीर्घ ईकार*) hooks **after** the letter on the **right** (`की, दी`).\n- **संयुक्त अक्षर (Half Letters / Conjuncts):** Notice half letters joined cleanly: **`स्कुल`** (`स् + कु + ल`), **`भक्तपुर`**, **`प्यारो`** (`प् + या + रो`).\n- **चन्द्रबिन्दु (`ँ`) vs शिरबिन्दु (`ं`):** `चाँद, गाँउ, आउँछ` uses nasal *Chandrabindu*, while `मङ्गल / अङ्क` uses *Shirbindu/Nasal*.",
      ),
    ],
    noteNe: [
      p(
        "**अक्षर चिन्ने सजिलो उपाय:** **`र`** अक्षरमा `उ / ऊ` को मात्रा तल होइन **पेट (बीचमा दायाँपट्टि)** लाग्छ — **`रु`** (`रुपैयाँ`) ह्रस्व र **`रू`** (`रूमाल / रूख`) दीर्घ हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Special Nepali letter rule: **`रु` vs `रू`** attaches to the *middle-right* of `र`, NEVER underneath the bottom stroke!",
      ),
    ],
    exampleNe: [
      p("यी वर्ण र मात्रा जोडेर शुद्ध शब्द बनाउनुहोस्: (१) `म् + इ + ठ् + ओ`, (२) `प् + आ + ठ् + श् + आ + ल् + आ`।"),
      step(1, "(१) `मि` + `ठो` = **मिठो**; (२) `पा` + `ठ` + `शा` + `ला` = **पाठशाला**।"),
    ],
    exampleEn: [
      p("Identify the three joint letters (संयुक्त व्यञ्जन) at the end of the traditional Nepali Byanjan chart."),
      step(1, "**क्ष** (`क्+ष`), **त्र** (`त्+र`), and **ज्ञ** (`ज्+ञ`)."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("स्वर वर्ण **'ऐ'** र **'ओ'** को शुद्ध मात्रा प्रयोग भएका शब्द जोडी कुन हो ?")],
      en: [
        p("Choose the Nepali word pair correctly demonstrating **'ऐ' (`ै`)** and **'ओ' (`ो`)** matra signs:"),
      ],
      options: [
        opt("a", "केरा र कागज", "केरा र कागज"),
        opt("b", "भैँसी र ढोका", "भैँसी र ढोका"),
        opt("c", "कुकुर र बिरालो", "कुकुर र बिरालो"),
        opt("d", "किताब र कलम", "किताब र कलम"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "'केरा' मा ए-कार ('े') र 'कागज' मा आ-कार ('ा') छ।", en: "'केरा' uses ए-matra (`े`)." },
          c: { ne: "'कुकुर' मा उ-कार मात्रा छ।", en: "'कुकुर' uses उ-matra." },
          d: { ne: "'किताब' मा इ-कार मात्रा छ।", en: "'किताब' uses इ-matra." },
        }),
        explanation: {
          ne: [p("**भैँसी** मा `ऐ`-कार (`ै`) र **ढोका** मा `ओ`-कार (`ो`) मात्रा प्रयोग भएको छ।")],
          en: [p("**भैँसी** uses the double-stroke `ऐ` (`ै`) matra and **ढोका** uses the `ओ` (`ो`) matra.")],
        },
      },
    },
  },
  {
    parentCode: "pri-nepali-social-core",
    code: "pri-nep-t2-hamro-pariwar-samudaya-nepal",
    titleNe: "मेरो परिवार, छिमेक–समुदाय र हाम्रो देश नेपालको भौगोलिक परिचय",
    titleEn: "My Family, Neighbourhood Community Helpers & Introduction to Nepal",
    prefix: "Primary Social 2: Family, Community & Nepal",
    lessonNe: [
      p(
        "हाम्रो पहिलो पाठशाला **परिवार** हो। आमाबाबु र छोराछोरी मात्र बस्ने **एकल परिवार** अनि हजुरबुबा–हजुरआमा, काका–काकी सँगै बस्ने **संयुक्त परिवार** हुन्छ। घरबाहिर **शिक्षक, चिकित्सक, किसान, सिपाही, सफाइकर्मी र डकर्मी** जस्ता समुदायका सहयोगीहरूले समाज सहज बनाउँछन्।",
      ),
      table(
        ["नेपालको परिचय पक्ष", "महत्त्वपूर्ण जानकारी", "मुख्य विशेषता"],
        [
          [
            "**भौगोलिक ३ क्षेत्र**",
            "हिमाली, पहाडी र तराई क्षेत्र",
            "उत्तरमा हिउँले ढाकिएको हिमाल, बीचमा पहाड, दक्षिणमा समथर अन्नभण्डार तराई",
          ],
          [
            "**प्रशासनिक संरचना**",
            "**७ प्रदेश र ७७ जिल्ला** (राजधानी: **काठमाडौँ**)",
            "विविध जातजाति, भाषा र संस्कृतिको साझा फूलबारी",
          ],
          [
            "**विश्व कीर्तिमान / गौरव**",
            "**सगरमाथा** ($8,848.86\\text{ m}$) र **लुम्बिनी** (गौतम बुद्धको जन्मस्थल)",
            "शान्ति र प्राकृतिक सौन्दर्यको भूमि",
          ],
          [
            "**सार्वजनिक सम्पत्ति**",
            "विद्यालय, बाटो, धारा, चौतारा, मन्दिर–गुम्बा",
            "सबैको साझा भएकाले संरक्षण र सरसफाइ गर्ने कर्तव्य",
          ],
        ],
        "हाम्रो सेरोफेरो र देश नेपालको आधारभूत परिचय",
      ),
    ],
    lessonEn: [
      p(
        "Every student learns civic care starting right at home and school:\n- **Respect Every Profession:** Farmers grow food, teachers nurture minds, health workers treat illness, sanitation staff keep streets clean — **no honest work is small**!\n- **Nepal's 3 Natural Belts:** **Himalaya** (North — high snow peaks, yaks, trekking trails), **Hill / Pahad** (Middle — valleys, terraced farming, rivers), **Terai** (South — fertile flat plains growing rice, wheat, and sugarcane).",
      ),
    ],
    noteNe: [
      p(
        "**नबिर्सने तथ्य:** हाम्रो देश नेपालमा **७ प्रदेश**, **७७ जिल्ला** र **७५३ स्थानीय तह** छन् — अनि **उत्तरमा चीन** र **पूर्व–दक्षिण–पश्चिममा भारत** छिमेकी देश हुन्!",
      ),
    ],
    noteEn: [
      p(
        "Geography check: Nepal is landlocked between **China** (to the North) and **India** (to the East, South, and West), with **Kathmandu** as its capital city.",
      ),
    ],
    exampleNe: [
      p("यदि गाउँको सार्वजनिक पानीको धारा फुटेको वा फोहोर भएको देखियो भने असल विद्यार्थीले के गर्नुपर्छ ?"),
      step(
        1,
        "सार्वजनिक सम्पत्ति सबैको साझा भएकाले धारा जथाभावी नचलाउने, फोहोर नफाल्ने र अभिभावक वा टोल समितिलाई मर्मतका लागि खबर गर्ने।",
      ),
    ],
    exampleEn: [
      p("Name Nepal's southernmost fertile flatland belt known as Nepal's 'Food Basket'."),
      step(
        1,
        "The **Terai Region** (flat alluvial plains producing abundant rice, wheat, maize, and vegetables).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("संघीय लोकतान्त्रिक गणतन्त्र नेपालमा जम्मा कति ओटा **प्रदेश (Provinces)** छन् ?")],
      en: [p("How many **Provinces** make up federal Nepal?")],
      answer: {
        type: "numeric",
        value: 7,
        tolerance: 0,
        explanation: {
          ne: [p("नेपालमा **७ ओटा प्रदेश** र **७७ ओटा जिल्ला** छन्।")],
          en: [p("Nepal comprises **7 Provinces** and 77 Districts.")],
        },
      },
    },
  },
  {
    parentCode: "pri-nepali-social-core",
    code: "pri-nep-t3-rastriya-chihna-chadparba-shishtachar",
    titleNe: "नेपालका राष्ट्रिय चिह्नहरू (झण्डा, लालीगुराँस, डाँफे, गाई) र हाम्रा चाडपर्व",
    titleEn: "National Symbols of Nepal (Flag, Rhododendron, Danphe, Cow) & Festivals",
    prefix: "Primary Social 3: National Symbols & Festivals",
    lessonNe: [
      p(
        "हाम्रो देश नेपालको पहिचान झल्काउने विशेष प्रतीकहरूलाई **राष्ट्रिय चिह्न (National Symbols)** भनिन्छ। नेपालको झण्डा विश्वमै अनौठो — आयताकार नभई **दुई त्रिकोणात्मक** छ, जसमा माथि **चन्द्रमा** र तल **सूर्य** अङ्कित छन्!",
      ),
      table(
        ["राष्ट्रिय चिह्न", "नेपालको आधिकारिक प्रतीक", "सांस्कृतिक / प्राकृतिक अर्थ"],
        [
          [
            "**राष्ट्रिय झण्डा**",
            "सिम्रिक (गाढा रातो) र निलो किनारासहित सूर्य–चन्द्र त्रिकोण",
            "शान्ति (चन्द्र), वीरता/रौद्र तेज (सूर्य), विजय र चिरस्थायी अस्तित्व",
          ],
          [
            "**राष्ट्रिय फूल र रङ**",
            "**लालीगुराँस (Rhododendron)** र **सिम्रिक रङ**",
            "पहाडमा वसन्तमा फुल्ने सुन्दर रातो फूल",
          ],
          [
            "**राष्ट्रिय चरा र जनावर**",
            "**डाँफे (Danphe)** र **गाई (Cow)**",
            "नौ रङको हिमाली चरा डाँफे र लक्ष्मी तथा कृषि प्रतीक गाई",
          ],
          [
            "**राष्ट्रिय गान र खेल**",
            "*'सयौँ थुँगा फूलका हामी...'* (व्याकुल माइला) र **भलिबल**",
            "नेपाली विविधतामा एकताको सूत्र",
          ],
        ],
        "नेपालका प्रमुख राष्ट्रिय चिह्नहरू",
      ),
    ],
    lessonEn: [
      p(
        "Celebrate Nepal's **diverse harmony of festivals** across communities:\n- **Dashain & Tihar:** Family blessings (`Tika-Jamara`), swings (`Ping`), and worship of animals (`Crow, Dog, Cow, Ox`) & sibling bond (`Bhai Tika`).\n- **Chhath, Lhosar, Maghe Sankranti, Teej, Eid, Buddha Jayanti, Christmas, Udhauli-Ubhauli:** All share values of gratitude, harvest sharing, clean homes, and peaceful brotherhood!",
      ),
    ],
    noteNe: [
      p(
        "**जरुरी जानकारी:** नेपालको **राष्ट्रिय गान** *'सयौँ थुँगा फूलका हामी'* का रचनाकार **प्रदीपकुमार राई (व्याकुल माइला)** र सङ्गीतकार **अम्बर गुरुङ** हुन् — अनि झण्डाको निलो किनारा **शान्ति**, र सिम्रिक रातो रङ **नेपाली गौरव/वीरता** को प्रतीक हो!",
      ),
    ],
    noteEn: [
      p(
        "Remember: Nepal's national animal is the **Cow**, national bird is the **Danphe (Himalayan Monal)**, national flower is the **Lali Gurans (Rhododendron)**, and national sport is **Volleyball**!",
      ),
    ],
    exampleNe: [
      p("विश्वका अरू देशका झण्डाभन्दा नेपालको झण्डा आकारमा कसरी फरक र विशेष छ ?"),
      step(
        1,
        "संसारका अरू देशका झण्डा चारकुने (आयताकार) हुन्छन् तर नेपालको झण्डा मात्र **दोहोरो त्रिकोणात्मक (Non-quadrilateral)** आकारको छ।",
      ),
    ],
    exampleEn: [
      p(
        "Which animals are honoured on Day 1, Day 2, and Day 3 morning during Nepal's five-day Tihar festival?",
      ),
      step(
        1,
        "Day 1: **Crow (Kag Tihar)**, Day 2: **Dog (Kukur Tihar)**, Day 3 morning: **Cow (Gai Tihar)**!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नेपालको **राष्ट्रिय चरा** र **राष्ट्रिय फूल** को सही जोडी कुन हो ?")],
      en: [p("Pick the correct pair representing Nepal's **National Bird** and **National Flower**:")],
      options: [
        opt("a", "मयूर र कमल", "Peacock and Lotus"),
        opt("b", "डाँफे र लालीगुराँस", "Danphe and Rhododendron (Lali Gurans)"),
        opt("c", "परेवा र सयपत्री", "Pigeon and Marigold"),
        opt("d", "सुगा र गुलाफ", "Parrot and Rose"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "मयूर र कमल भारतका राष्ट्रिय प्रतीक हुन्।",
            en: "Peacock and Lotus are India's national symbols.",
          },
          c: { ne: "परेवा शान्ति प्रतीक हो, राष्ट्रिय चरा होइन।", en: "Pigeon is not Nepal's national bird." },
          d: { ne: "गलत जोडी।", en: "Incorrect symbols." },
        }),
        explanation: {
          ne: [p("नेपालको राष्ट्रिय चरा नौरङ्गी **डाँफे** र राष्ट्रिय फूल पहाडी पाखामा फुल्ने **लालीगुराँस** हो।")],
          en: [
            p(
              "**Danphe (Himalayan Monal)** is Nepal's National Bird and **Lali Gurans (Rhododendron)** is the National Flower.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "pri-nepali-social-core",
    code: "pri-nep-t4-sarsafai-suraksha-naitik-bani",
    titleNe: "व्यक्तिगत सरसफाइ, ट्राफिक र घर सुरक्षा नियम र असल नैतिक बानीहरू",
    titleEn: "Personal Hygiene, Road/Home Safety Rules & Good Moral Habits",
    prefix: "Primary Life 4: Hygiene, Safety & Values",
    lessonNe: [
      p(
        "स्वस्थ र सुरक्षित जीवन जिउन सानै उमेरदेखि **व्यक्तिगत सरसफाइ**, **सडक तथा घर सुरक्षा नियम** र **सत्य बोल्ने, अरूलाई मद्दत गर्ने असल नैतिक बानी** अपनाउनुपर्दछ।",
      ),
      table(
        ["सुरक्षा / बानी क्षेत्र", "पालना गर्नुपर्ने मुख्य नियम", "किन आवश्यक छ ?"],
        [
          [
            "**व्यक्तिगत सरसफाइ**",
            "खानाअघि र शौचपछि **साबुनपानीले २० सेकेन्ड हात धुने**, नङ काट्ने, दिनमा २ पटक दाँत माझ्ने",
            "झाडापखाला, जुका र संक्रमण रोग रोक्न",
          ],
          [
            "**सडक ट्राफिक नियम**",
            "**जेब्रा क्रसिङ** र फुटपाथ (दायाँ/पेटी) बाट मात्र हिँड्ने; **रातो = रोकिनु, हरियो = जानु**",
            "सवारी दुर्घटनाबाट सुरक्षित रहन",
          ],
          [
            "**घर र विद्युत् सुरक्षा**",
            "**चिसो हातले बिजुलीको स्विच नछुने**, आगो, सलाई, धारिलो चक्कुसँग नखेल्ने",
            "करेन्ट र जलन चोटबाट बच्न",
          ],
          [
            "**असल नैतिक बानी**",
            "सत्य बोल्ने, गुरु–अभिभावक मान्ने, **कुहिने र नकुहिने फोहोर छुट्टै भाँडोमा हाल्ने**",
            "सभ्य र स्वच्छ समाज निर्माण गर्न",
          ],
        ],
        "दैनिक सरसफाइ, ट्राफिक र असल नागरिक आचरण",
      ),
    ],
    lessonEn: [
      p(
        "Essential daily safety & character checklist for Grades 1–5:\n1. **Look Right–Left–Right** before crossing at a **Zebra Crossing**, and obey the **3 Traffic Lights**: **Red = Stop**, **Yellow = Get Ready / Slow Down**, **Green = Go**.\n2. **Keep Our Environment Clean:** Separate biodegradable wet peelings (compost) from non-biodegradable plastics (`3 Rs: Reduce, Reuse, Recycle`).\n3. **Digital & Stranger Caution:** Never eat candy/food from strangers, memorize your parents' phone number, and never share home address online.",
      ),
    ],
    noteNe: [
      p(
        "**प्रमुख नियम याद राख्नुहोस्:** बाटो काट्दा जहिले पनि **जेब्रा क्रसिङ (सेतो धर्का)** वा आकाशे पुल प्रयोग गर्नुहोस् र **सधैँ पहिले दायाँ, अनि बायाँ, फेरि दायाँ हेरेर** गाडी रोकिएपछि मात्र काट्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Electricity rule: Water conducts electricity! Always dry both hands completely before plugging a charger or flipping a wall switch.",
      ),
    ],
    exampleNe: [
      p("बाटो काट्ने बेला ट्राफिक बत्तीमा **रातो बत्ती** बलेको देखियो भने पैदल यात्री वा गाडीले के गर्नुपर्छ ?"),
      step(
        1,
        "गाडीहरूका लागि **रातो बत्ती** को अर्थ **रोक (STOP)** हो — सवारी पूर्ण रूपमा रोकिएपछि पैदल हरियो संकेतमा जेब्रा क्रसिङबाट मात्र बाटो काट्नुपर्छ।",
      ),
    ],
    exampleEn: [
      p("Why should fruit peels and plastic wrappers be placed in two separate dustbins?"),
      step(
        1,
        "Because **wet fruit peels decay naturally into compost** for plants, whereas **plastics don't rot** and should be recycled cleanly!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("पैदल यात्रीले व्यस्त सडक पार गर्दा सुरक्षाका लागि कुन स्थानबाट बाटो काट्नुपर्दछ ?")],
      en: [p("Where should pedestrians safely cross a busy road?")],
      options: [
        opt("a", "सडकको बीचतिर जहाँसुकै दौडेर", "Running anywhere across the middle"),
        opt("b", "जेब्रा क्रसिङ (Zebra Crossing) वा आकाशे पुलबाट", "Zebra Crossing or Overhead Pedestrian Bridge"),
        opt("c", "मोड (Blind curve) बाट", "On a blind sharp turn"),
        opt("d", "गुडिरहेको बसको पछाडिबाट", "Right behind a moving bus"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "जथाभावी दौडेर बाटो काट्दा दुर्घटनाको ठूलो जोखिम हुन्छ।", en: "Jaywalking risks collision." },
          c: { ne: "मोडमा चालकले पैदल यात्री देख्न सक्दैनन्।", en: "Drivers lack visibility on curves." },
          d: {
            ne: "गुडिरहेको बसको छेउ/पछाडि अन्धा स्थान (Blind spot) हुन्छ।",
            en: "Moving vehicles create blind spots.",
          },
        }),
        explanation: {
          ne: [p("सधैँ **जेब्रा क्रसिङ** वा **आकाशे पुल** बाट दायाँ–बायाँ हेरेर मात्र सडक पार गर्नुपर्छ।")],
          en: [
            p(
              "Always cross using marked **Zebra Crossings** or **overhead bridges** after checking both ways.",
            ),
          ],
        },
      },
    },
  },
];

/** Ensures the 9th program (`primary-basic-school`) and seeds all 16 Primary Grades 1–5 topics. */
export async function seedPrimaryBasicTrack(
  academics: AcademicsService,
  content: ContentService,
  people: StaffPool,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<SeeSyllabusResult> {
  const track = await ensureProgramTree(
    academics,
    people.admin,
    "primary-basic-school",
    "आधारभूत तह (कक्षा १–५)",
    "Primary & Basic School (Grades 1–5)",
    "CDC Basic 1–5 (2081)",
    PRIMARY_BASIC_NODES,
    stats,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    track.curriculumId,
    track.nodes,
    PRIMARY_BASIC_TOPICS,
    stats,
    existingTitles,
  );
  return track;
}

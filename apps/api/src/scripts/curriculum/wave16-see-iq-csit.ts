import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  type DigitalTopicSpec,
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

/**
 * Wave 16 (Part A) — 6 SEE Grade 10 Social Studies, Computer Science & Optional Economics topics.
 */
export const SEE_WAVE16_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "soc-06-our-earth",
    code: "soc-t10-nepal-map-work-climate-world-continents-see",
    titleNe: "SEE सामाजिक: नेपालको नक्सा अभ्यास (Map Work), विश्व जलवायु र महादेश परिचय",
    titleEn: "SEE Social Studies: Nepal Map Work Essentials, World Climate Regions & Continents",
    prefix: "SEE Social 10: Nepal Map & Climate",
    lessonNe: [
      p(
        "SEE सामाजिक अध्ययन परीक्षामा **नेपालको नक्सा भित्र ७ अङ्क** पक्का गर्न प्रमुख हिमाल, नदी, ताल, राजमार्ग, राष्ट्रिय निकुञ्ज र धार्मिक स्थलको ठ्याक्कै दिशा जान्नुपर्छ — त्यस्तै विश्वको **भूमध्यरेखीय (Equatorial)** देखि **ध्रुवीय (Polar/Tundra)** हावापानी बीचको सम्बन्ध बुझ्नुपर्छ!",
      ),
      table(
        ["नक्सा / भौगोलिक स्थान", "जिल्ला / प्रदेश अवस्थिति", "SEE नक्सा चिह्न र मुख्य तथ्य"],
        [
          [
            "**रारा ताल र शे–फोक्सुण्डो**",
            "मुगु र डोल्पा (**कर्णाली प्रदेश**, उत्तर–पश्चिम)",
            "नेपालको सबैभन्दा **ठूलो** ताल = रारा; सबैभन्दा **गहिरो** = फोक्सुण्डो",
          ],
          [
            "**तिलिचो र फेवा ताल**",
            "मनाङ र कास्की (**गण्डकी प्रदेश**, मध्य)",
            "तिलिचो विश्वकै उच्च उचाइमा पर्ने तालमध्ये; पाटन/पोखरा नजिक फेवा",
          ],
          [
            "**सगरमाथा / कञ्चनजङ्घा / मनास्लु**",
            "सोलुखुम्बु (कोशी), ताप्लेजुङ (सुदूर पूर्व), गोरखा",
            "कञ्चनजङ्घा पूर्वी सीमाना नजिक; अपि र सैपाल सुदूरपश्चिम कुनामा!",
          ],
          [
            "**चितवन, शुक्लाफाँटा र बर्दिया निकुञ्ज**",
            "चितवन (बागमती दक्षिण), बर्दिया (लुम्बिनी), कञ्चनपुर",
            "तराईमा गैंडा, बाघ र बाह्रसिंगा संरक्षणका मुख्य क्षेत्र",
          ],
        ],
        "SEE परीक्षामा सर्वाधिक दोहोरिने नेपाल नक्सा स्थानहरू",
      ),
    ],
    lessonEn: [
      p(
        "**5-Step Rule for Full 7/7 Marks on SEE Nepal Map Question:**\n1. Use crisp **standard cartographic symbols** (triangle $\\triangle$ for mountains, wavy lines for rivers, small square/circle for towns, shaded outline for national parks) and always draw a clear **Index/Legend** inside the box!\n2. Draw an **Arrow pointing North (`N`)** on the upper right.\n3. Verify **Latitude/Altitude rule for Climate**: temperature drops roughly **$1^\\circ\\text{C}$ for every $165\\text{ m}$ rise** in elevation (**Normal Lapse Rate**) — explaining why Tarai ($100\\text{ m}$) stays tropical while Mustang/Mustang-Jomsom ($2,700\\text{ m}$) stays cool temperate at the same latitude!",
      ),
      callout(
        "tip",
        "**World Climate Comparison Trap:** **Mediterranean climate** ($30^\\circ$–$45^\\circ$ latitudes) gets **winter rain & warm dry summers** (olives, grapes), whereas **Monsoon climate** (Nepal & South Asia) gets over $80\\%$ of rain during **hot summer Ashad–Shrawan**!",
      ),
    ],
    noteNe: [
      p(
        "**दूरी–दिशा स्मरण सूत्र:** **मेची नदी** सबैभन्दा पूर्वी सिमाना (कोशी प्रदेश) र **महाकाली नदी** सबैभन्दा पश्चिमी सिमाना (सुदूरपश्चिम प्रदेश) हुन्; मध्यभागमा **नारायणी / सप्तगण्डकी** दक्षिणतिर बग्छ!",
      ),
    ],
    noteEn: [
      p(
        "Remember the two continents separated cleanly from Europe/Africa for map questions: **Andes Mountains** run along South America's west coast; **Nile River** flows north into the Mediterranean in Africa!",
      ),
    ],
    exampleNe: [
      p("नेपालको सुदूर पूर्वी तराईमा रहेको सबैभन्दा होचो स्थान र मध्य–पहाडको मुख्य नदी कुन–कुन नक्सामा कहाँ देखाइन्छन् ?"),
      step(
        1,
        "सुदूर पूर्व झापा जिल्लामा **केचनाकवल ($60\\text{ मि.}$)** (नेपालको पूर्व–दक्षिण कुना) र मध्य तराईमा **नारायणी/सप्तगण्डकी** देखाइन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "Why does Kathmandu Valley ($1,400\\text{ m}$) remain noticeably cooler than Birgunj ($80\\text{ m}$) even in Jestha?",
      ),
      step(
        1,
        "Due to higher **altitude** (temperature falls ~$6.5^\\circ\\text{C}$ per $1,000\\text{ m}$ climb).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("नेपालको सबैभन्दा **ठूलो (Largest)** प्राकृतिक ताल कुन हो र SEE नक्सामा कता देखाइन्छ ?")],
      en: [
        p(
          "Which lake is Nepal's **largest** natural lake, and in which province should it be marked on an SEE map?",
        ),
      ],
      options: [
        opt("a", "फेवा ताल — बागमती प्रदेश", "Phewa Lake — Bagmati Province"),
        opt(
          "b",
          "रारा ताल — कर्णाली प्रदेश (मुगु जिल्ला, उत्तर–पश्चिम)",
          "Rara Lake — Karnali Province (Mugu District, north-west)",
        ),
        opt("c", "बेगनास ताल — मधेश प्रदेश", "Begnas Lake — Madhesh Province"),
        opt("d", "तिलिचो ताल — कोशी प्रदेश", "Tilicho Lake — Koshi Province"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "फेवा ताल गण्डकी प्रदेश (कास्की) मा पर्छ र क्षेत्रफलमा रारा भन्दा सानो छ।",
            en: "Phewa is in Gandaki Province and smaller than Rara.",
          },
          c: {
            ne: "बेगनास ताल पनि कास्की (गण्डकी) मा पर्छ, मधेशमा होइन।",
            en: "Begnas is in Kaski (Gandaki), not Madhesh.",
          },
          d: {
            ne: "तिलिचो ताल मनाङ (गण्डकी) मा पर्ने उच्च हिमाली ताल हो, कोशीमा होइन।",
            en: "Tilicho is in Manang (Gandaki), not Koshi.",
          },
        }),
      },
    },
  },
  {
    parentCode: "soc-07-our-past",
    code: "soc-t11-modern-nepal-history-2007-2046-2062-timeline",
    titleNe: "SEE इतिहास: आधुनिक नेपालको समयरेखा (२००७ प्रजातन्त्र, २०४६ र २०६२/६३ जनआन्दोलन)",
    titleEn:
      "SEE History: Timeline of Modern Nepal (2007 B.S. Revolution to 2062/63 Republic & Constitution)",
    prefix: "SEE Social 11: Modern Nepal History",
    lessonNe: [
      p(
        "वि.सं. १९०३ को **कोतपर्व** बाट सुरु भएको १०४ वर्षे जहानियाँ राणा शासनको अन्त्य भई नेपाल **प्रजातन्त्र हुँदै सङ्घीय लोकतान्त्रिक गणतन्त्र** सम्म आइपुगेको ऐतिहासिक समयरेखा SEE र लोकसेवा दुवैको मेरुदण्ड हो।",
      ),
      table(
        ["ऐतिहासिक मिति (वि.सं.)", "प्रमुख घटना", "ऐतिहासिक परिणाम"],
        [
          ["**१९०३ आश्विन २**", "**कोतपर्व**", "जंगबहादुर राणाको उदय र १०४ वर्षे राणा शासन आरम्भ"],
          [
            "**२००७ फागुन ७**",
            "**राणा शासन अन्त्य र प्रजातन्त्र स्थापना**",
            "दिल्ली सम्झौता पछि राजा त्रिभुवन र जनक्रान्तिबाट राणा युग समाप्त (मातृका, बी.पी. कोइराला २०१६ प्रथम निर्वाचित प्र.म.)",
          ],
          ["**२०१७ पौष १**", "संसद् विघटन र **पञ्चायती व्यवस्था** सुरु", "राजा महेन्द्रद्वारा बहुदलीय दलमाथि प्रतिबन्ध"],
          [
            "**२०३६ जेठ १० / २०३७ वैशाख २०**",
            "**जनमत सङ्ग्रह (Referendum)** घोषणा र मतदान",
            "सुधारिएको पञ्चायत vs बहुदल (नेपालको पहिलो जनमत सङ्ग्रह)",
          ],
          [
            "**२०४६ चैत्र २६**",
            "**प्रथम जनआन्दोलन (Jana Andolan I)** सफल",
            "बहुदलीय प्रजातन्त्र पुनर्स्थापना (२०४७ संविधान)",
          ],
          [
            "**२०६३ वैशाख ११ & २०६५ जेठ १५**",
            "**जनआन्दोलन II सफल** & **गणतन्त्र घोषणा**",
            "संविधानसभा निर्वाचन (२०६४), राजतन्त्र अन्त्य र **२०७२ आश्विन ३** मा नयाँ संविधान जारी",
          ],
        ],
        "आधुनिक नेपाल (१९०३–२०७२ वि.सं.) अनिवार्य कालक्रम",
      ),
    ],
    lessonEn: [
      p(
        "**Key Milestones Exam Clarity:**\n- **4 Martyrs (शहीद दिवस — Magh 16):** **Shukraraj Shastri, Dharma Bhakta Mathema, Dasharath Chand, and Ganga Lal Shrestha** sacrificed their lives in **1997 B.S.** (Magh 10–15) opposing Rana autocracy.\n- **2062/63 People's Movement II (19 days, Chaitra 24 – Baisakh 11):** Restored parliament, led to the **Comprehensive Peace Accord (२०६३ मंसिर ५)**, **Federal Democratic Republic declaration on Jestha 15, 2065 B.S.**, and Nepal's current Constitution promulgated on **Ashoj 3, 2072 B.S.**!",
      ),
    ],
    noteNe: [
      p(
        "**प्रथम र दोस्रो जनआन्दोलन मिति नझुक्किनुहोला:** **२०४६ चैत्र २६** मा बहुदलीय प्रजातन्त्र पुनर्बहाली भएको दिन हो; **२०६३ वैशाख ११** मा लोकतन्त्र (दोस्रो जनआन्दोलन) पुनर्स्थापना भएको दिन (*लोकतन्त्र दिवस*) हो; **२०६५ जेठ १५** *गणतन्त्र दिवस* हो!",
      ),
    ],
    noteEn: [
      p(
        "**First Elected Prime Minister of Nepal:** **Bishweshwar Prasad Koirala (B.P. Koirala)** took office in **2016 B.S. (1959 A.D.)** after Nepal's first general election in **2015 B.S.**!",
      ),
    ],
    exampleNe: [
      p(
        "वि.सं. २०४६ को जनआन्दोलन र २०६२/६३ को दोस्रो जनआन्दोलन बीचको मुख्य राजनीतिक उपलब्धिको फरक १ वाक्यमा लेख्नुहोस्।",
      ),
      step(
        1,
        "**२०४६ को जनआन्दोलन** ले ३० वर्षे पञ्चायती व्यवस्था अन्त्य गरी संवैधानिक राजतन्त्रसहित **बहुदलीय प्रजातन्त्र** ल्यायो भने **२०६२/६३ को जनआन्दोलन** ले संविधानसभामार्फत **सङ्घीय लोकतान्त्रिक गणतन्त्र** स्थापना गर्यो।",
      ),
    ],
    exampleEn: [
      p(
        "When was Nepal officially declared a **Federal Democratic Republic** ending the 240-year-old monarchy?",
      ),
      step(
        1,
        "On **Jestha 15, 2065 B.S. (May 28, 2008 A.D.)** during the first meeting of the Constituent Assembly.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "नेपालमा वि.सं. **१९९७** मा राणा शासन विरुद्ध लड्दा सहादत प्राप्त गरेका चार महान् सहिदहरूको स्मृतिमा प्रत्येक वर्ष कहिले **सहिद दिवस** मनाइन्छ ?",
        ),
      ],
      en: [
        p(
          "Which day is observed annually as **Martyrs Day (Shahid Diwas)** in Nepal to honor the four martyrs of 1997 B.S.?",
        ),
      ],
      options: [
        opt("a", "फागुन ७ गते", "Falgun 7"),
        opt("b", "माघ १६ गते", "Magh 16"),
        opt("c", "जेठ १५ गते", "Jestha 15"),
        opt("d", "आश्विन ३ गते", "Ashoj 3"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "फागुन ७ (२००७) **प्रजातन्त्र दिवस** हो।",
            en: "Falgun 7 is Democracy Day (Prajatantra Diwas).",
          },
          c: { ne: "जेठ १५ (२०६५) **गणतन्त्र दिवस** हो।", en: "Jestha 15 is Republic Day." },
          d: { ne: "आश्विन ३ (२०७२) **संविधान दिवस** हो।", en: "Ashoj 3 is Constitution Day." },
        }),
      },
    },
  },
  {
    parentCode: "comp-3-1-qbasic",
    code: "comp-t11-qbasic-string-numeric-loops-board-programs",
    titleNe: "SEE QBASIC बोर्ड प्रोग्रामिङ: Palindrome, Armstrong, Factors र Pattern Loops (`SUB/FUNCTION`)",
    titleEn: "SEE Computer Science: Mastering QBASIC Loops, String Palindromes, Armstrong & Number Patterns",
    prefix: "SEE Computer 11: QBASIC Board Programs",
    lessonNe: [
      p(
        "SEE Computer Science को परीक्षामा **QBASIC `SUB ... END SUB` र `FUNCTION ... END FUNCTION`** प्रयोग गरी अङ्क उल्टाउने (**Reverse / Palindrome**), अंकहरूको योग (**Sum of digits**), वा शब्दमा स्वर वर्ण गन्ने (**Vowel count**) कोड प्रत्येक वर्ष अनिवार्य सोधिन्छ!",
      ),
      table(
        ["QBASIC प्रोग्राम समस्या", "मुख्य लजिक / सूत्र", "SEE परीक्षामा ध्यान दिनुपर्ने कुञ्जी"],
        [
          [
            "**अङ्क उल्टाउने (Reverse / Palindrome)**",
            "`r = n MOD 10` $\\rightarrow$ `rev = rev * 10 + r` $\\rightarrow$ `n = n \\ 10`",
            "मूल `n` बचाउन पहिला `orig = n` मा राख्ने; पूर्णांक भाग **`\\` (Backslash)** प्रयोग!",
          ],
          [
            "**Armstrong ($153 = 1^3+5^3+3^3$)**",
            "`sum = sum + r ^ 3`",
            "`n \\ 10` ले अन्तिम अङ्क काट्छ, `/` (साधारण भाग) ले दशमलव दिन्छ!",
          ],
          [
            "**Word Palindrome (`MADAM`)**",
            "`FOR i = LEN(W$) TO 1 STEP -1`: `R$ = R$ + MID$(W$, i, 1)`",
            "`UCASE$(W$)` गरे Case फरक भए पनि ठीक जाँचिन्छ",
          ],
          [
            "**Vowel Counter (`A, E, I, O, U`)**",
            "`C$ = UCASE$(MID$(W$, i, 1))` र `SELECT CASE C$`",
            "`LEN(W$)` सम्म लूप चलाउने",
          ],
        ],
        "SEE बोर्ड परीक्षाका ४ ग्यारेन्टी QBASIC प्रोग्रामहरू",
      ),
    ],
    lessonEn: [
      p(
        "**Why Backslash (`\\`) Beats Slash (`/`) in SEE QBASIC Loops:**\nIf `n = 153`, writing `n = n / 10` yields `15.3` (decimal!), breaking subsequent `MOD 10` checks! Always use **`INT(n / 10)`** or QBASIC integer-division **`n \\ 10`**, which cleanly returns `15` -> `1` -> `0`!",
      ),
      callout(
        "commonMistake",
        "**`SUB` vs `FUNCTION` Return Trap:** Never assign a return value to a `SUB` procedure name (`PRINT Result` directly inside `SUB`); inside **`FUNCTION SumDigit(N)`**, you MUST assign the final answer to the function name (`SumDigit = S`) right before `END FUNCTION`!",
      ),
    ],
    noteNe: [
      p(
        "**`MOD` र `\\` अभ्यास:** `247 MOD 10 = 7` (अन्तिम अङ्क अलग हुन्छ) र `247 \\ 10 = 24` (अन्तिम अङ्क हट्छ) — यही २ लाइनले अंक सम्बन्धी सबै QBASIC प्रोग्राम बन्छन्!",
      ),
    ],
    noteEn: [
      p(
        '**Tracing String Slice `MID$(S$, pos, len)`:** For `S$ = "NEPAL"`, `MID$(S$, 2, 3)` extracts **3 characters starting at position 2** = **`"EPA"`** (`1`-based indexing!).',
      ),
    ],
    exampleNe: [
      p('यदि `S$ = "KATHMANDU"` छ भने QBASIC आदेश `PRINT LEN(S$); MID$(S$, 5, 3)` को नतिजा (Output) के आउँछ ?'),
      step(
        1,
        "`KATHMANDU` मा ९ अक्षर भएकाले `LEN` = **`9`**, र ५औँ स्थान ('M') बाट ३ अक्षर **`\"MAN\"`** प्रिन्ट हुन्छ!",
      ),
    ],
    exampleEn: [
      p("Trace `r = 128 MOD 10` followed by `q = 128 \\ 10` in QBASIC."),
      step(1, "`128 MOD 10 = 8` (remainder) and `128 \\ 10 = 12` (integer quotient)."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "QBASIC मा अङ्कहरूको योग वा उल्टो निकाल्ने `WHILE n > 0` लूप भित्र **अन्तिम अङ्क हटाएर पूर्णांक भागफल** प्राप्त गर्न कुन अपरेटर ठीक हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Inside a QBASIC `WHILE n > 0` digit loop, which expression drops the last digit cleanly using **integer division**?",
        ),
      ],
      options: [
        opt("a", "n = n MOD 10", "n = n MOD 10"),
        opt("b", "n = n \\ 10 (वा INT(n / 10))", "n = n \\ 10 (or INT(n / 10))"),
        opt("c", "n = n ^ 10", "n = n ^ 10"),
        opt("d", "n = LEFT$(n, 1)", "n = LEFT$(n, 1)"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "`n MOD 10` ले अन्तिम एक अङ्क (शेष) मात्र निकाल्छ, बाँकी भागफल दिँदैन।",
            en: "`MOD 10` extracts the last digit rather than dropping it.",
          },
          c: { ne: "`^ 10` ले संख्यालाई १०औँ घातमा लैजान्छ।", en: "`^ 10` raises `n` to the 10th power." },
          d: {
            ne: "`LEFT$` स्ट्रिङ ($) फङ्सन हो, संख्यात्मक पूर्णांकमा सीधै लाग्दैन।",
            en: "`LEFT$` only works on string variables ($), not numbers.",
          },
        }),
      },
    },
  },
  {
    parentCode: "comp-3-3-file-handling",
    code: "comp-t12-c-programming-basics-see-board-bridge",
    titleNe: "SEE C Programming: `stdio.h`, Format Specifiers (`%d/%f`), Loops र QBASIC बाट C रूपान्तरण",
    titleEn: "SEE Computer Science: Introduction to C Programming (`printf`, `scanf`, Specifiers & Loops)",
    prefix: "SEE Computer 12: C Language in SEE",
    lessonNe: [
      p(
        "SEE कक्षा १० Computer Science को अन्तिम खण्डमा QBASIC सँगसँगै **Structured Programming in C Language** बाट ४–५ अङ्कको प्रश्न (अथवा Output Tracing / प्रोग्राम लेखन) अनिवार्य आउँछ!",
      ),
      table(
        ["QBASIC आदेश", "C भाषामा ठ्याक्कै रूपान्तरण", "SEE परीक्षामा ध्यान दिनुपर्ने कुञ्जी"],
        [
          ['`PRINT "Hi"`', '`printf("Hi\\n");`', "अन्त्यमा **`;` (Semicolon)** कहिल्यै नछुटाउनुहोस्!"],
          ['`INPUT "N="; n`', '`scanf("%d", &n);`', "अङ्क पढ्दा **`&` (Address-of operator)** अनिवार्य चाहिन्छ!"],
          [
            "`IF ... THEN ... ELSE`",
            "`if (cond) { ... } else { ... }`",
            "तुलना गर्दा **`==`** (`=` ले मान राख्छ, तुलना गर्दैन!)",
          ],
          [
            "`FOR i=1 TO 10`",
            "`for(i = 1; i <= 10; i++)`",
            "`int` = `%d`, `float` = `%f`, `char` = `%c` / `%s`",
          ],
        ],
        "SEE QBASIC बाट C Programming रूपान्तरण कुञ्जी",
      ),
    ],
    lessonEn: [
      p(
        '**5 Common C Mistakes SEE Examiners Penalize:**\n1. Forgetting **`#include <stdio.h>`** at line 1 or **`return 0;`** in `int main()`.\n2. Missing **`&`** inside `scanf("%d", &num);`.\n3. Writing `if (a = b)` instead of **`if (a == b)`**.\n4. Case sensitivity: `Printf` or `INT` causes a compile error — C keywords and functions are strictly **lowercase**.\n5. Forgetting semicolons `;` after statements.',
      ),
    ],
    noteNe: [
      p(
        "**Data Type & Specifier जोडी:** पूर्णांक `int` को लागि **`%d`**, दशमलव `float` को लागि **`%f`** (`%.2f` ले २ दशमलव स्थान देखाउँछ), र एक अक्षर `char` को लागि **`%c`** प्रयोग हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Reminder from **Arithmetic in C:** In integer division, **`7 / 2` equals `3`** (NOT `3.5`!), unless at least one operand is a decimal (`7.0 / 2` = `3.5`)!",
      ),
    ],
    exampleNe: [
      p(
        "प्रयोगकर्ताबाट एक अङ्क `n` लिएर त्यो **Even (जोर)** हो कि **Odd (बिजोर)** भनी देखाउने सानो C कोडको मूल भाग लेख्नुहोस्।",
      ),
      step(1, '`if (n % 2 == 0) printf("Even"); else printf("Odd");` (जहाँ `%` मोदुलो अपरेटर हो)।'),
    ],
    exampleEn: [
      p('What does `printf("%.1f", 5.0 / 2);` display on screen?'),
      step(1, "Floating division yields `2.5`, formatted to 1 decimal place = **`2.5`**."),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("C भाषामा प्रयोगकर्ताबाट `int marks;` भ्यालु किबोर्डबाट इनपुट लिन कुन **`scanf`** कथन पूर्णतः शुद्ध छ ?")],
      en: [p("Which **`scanf`** statement correctly reads an integer value into `int marks;` in C?")],
      options: [
        opt("a", 'scanf("%f", marks);', 'scanf("%f", marks);'),
        opt("b", 'scanf("%d", &marks);', 'scanf("%d", &marks);'),
        opt("c", 'scanf("%s", marks);', 'scanf("%s", marks);'),
        opt("d", 'input("%d", &marks);', 'input("%d", &marks);'),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "`%f` float का लागि हो र यहाँ address अपरेटर `&` पनि छुटेको छ।",
            en: "`%f` is for floats and `&marks` is missing.",
          },
          c: {
            ne: "`%s` character string array का लागि हो, `int` का लागि होइन।",
            en: "`%s` is for strings, not integers.",
          },
          d: { ne: "C मा `input` भन्ने फङ्सन हुँदैन, मानक इनपुट `scanf` हो।", en: "C uses `scanf`, not `input`." },
        }),
      },
    },
  },
  {
    parentCode: "econ-03-macroeconomics",
    code: "econ-t9-money-banking-central-commercial-inflation-see",
    titleNe: "SEE अर्थशास्त्र: मुद्रा (Money), वाणिज्य vs केन्द्रीय बैंक र मुद्रास्फीति (Inflation)",
    titleEn: "SEE Optional Economics: Functions of Money, Central vs Commercial Banks & Inflation",
    prefix: "SEE Economics 9: Money, Banking & Inflation",
    lessonNe: [
      p(
        "वस्तु विनिमय प्रणाली (**Barter System** — जस्तै चामल दिएर लुगा साट्ने, जहाँ *Double Coincidence of Wants* चाहिन्थ्यो!) को कठिनाइ हटाउन **मुद्रा (Money)** को विकास भयो। आज अर्थतन्त्रको रक्तसञ्चार **नेपाल राष्ट्र बैंक (केन्द्रीय बैंक)** र **वाणिज्य बैंकहरू** ले चलाउँछन्!",
      ),
      table(
        ["अवधारणा / संस्था", "मुख्य कार्य", "SEE परीक्षा भिन्नता"],
        [
          [
            "**मुद्राका प्रमुख कार्य**",
            "विनिमयको माध्यम, मूल्यको मापक, भविष्य भुक्तानी र मूल्य सञ्चय",
            "कुनै वस्तु खरिद–बिक्री गर्दा तुरुन्तै स्वीकारिने साझा साधन",
          ],
          [
            "**केन्द्रीय बैंक (NRB)**",
            "नोट निष्कासन एकाधिकार, **सरकारको बैंक**, **बैंकहरूको बैंक (Lender of Last Resort)**",
            "नाफा कमाउन **सर्वसाधारणको बचत खाता खोल्दैन**!",
          ],
          [
            "**वाणिज्य बैंक (Commercial Bank)**",
            "सर्वसाधारणबाट निक्षेप स्वीकार, ऋण प्रवाह, **साख सिर्जना (Credit Creation)**",
            "मुख्य उद्देश्य सेवा सहित नाफा कमाउनु (जस्तै RBB, NBL, Nabil)",
          ],
          [
            "**मुद्रास्फीति (Inflation)**",
            "सामान्य मूल्यस्तर लगातार बढ्नु र **मुद्राको क्रयशक्ति घट्नु**",
            "**Demand-Pull** (माग बढी) vs **Cost-Push** (उत्पादन खर्च बढी)",
          ],
        ],
        "मुद्रा, बैंकिङ र मुद्रास्फीति सार (SEE Optional Economics)",
      ),
    ],
    lessonEn: [
      p(
        "**Why Money Solved 4 Barter Problems at Once:**\n1. Eliminated needing **Double Coincidence of Wants**.\n2. Created a single **Common Measure of Value** (every good priced in NPR).\n3. Enabled durable **Store of Value** (saving cash rather than perishable tomatoes!).\n4. Permitted clear **Standard of Deferred Payments** (salaries, loans, EMIs).",
      ),
      callout(
        "note",
        "**NRB Establishment History:** Nepal's Central Bank (**Nepal Rastra Bank**) was established on **2013 Baisakh 14 B.S. (1956 A.D.)** with **Himalaya Shamsher J.B. Rana** as its first Governor!",
      ),
    ],
    noteNe: [
      p(
        "**महँगी (Inflation) मा कसलाई घाटा / कसलाई नाफा ?** मुद्रास्फीति हुँदा निश्चित तलब खाने कर्मचारी र बचतकर्ता (**Fixed-income savers**) लाई मूल्य घट्नाले घाटा हुन्छ, तर उत्पादक र पहिले सस्तो ब्याजमा ऋण लिएका (**Debtors**) लाई सजिलो पर्न सक्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Credit Creation Key:** Notice a **Commercial Bank** creates derivative deposits by lending out excess reserves (`Credit Multiplier = 1 / CRR`), whereas the **Central Bank (NRB)** prints physical bank notes and regulates CRR!",
      ),
    ],
    exampleNe: [
      p(
        "यदि पहिले रु. $100$ मा $2\\text{ kg}$ चिनी आउँथ्यो र मूल्यवृद्धि (Inflation) पछि रु. $100$ मा केवल $1\\text{ kg}$ चिनी मात्र आउँछ भने मुद्राको क्रयशक्ति (**Purchasing Power**) के भयो ?",
      ),
      step(1, "मूल्य दोब्बर बढ्दा रु. १०० को वास्तविक वस्तु किन्ने क्षमता (**क्रयशक्ति**) **आधा (घट्यो)** भयो।"),
    ],
    exampleEn: [
      p(
        "If Commercial Banks keep a Cash Reserve Ratio (CRR) of $10\\%$, what is the theoretical maximum deposit multiplier from a new Rs. $1,000$ cash deposit?",
      ),
      step(1, "Deposit Multiplier $= \\frac{1}{0.10} = \\mathbf{10\\text{ times}}$ ($\\text{Rs. } 10,000$)."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p("नेपालमा कागजी **नोट निष्कासन गर्ने एकाधिकार** र **बैंकहरूको बैंक** का रूपमा काम गर्ने सर्वोच्च संस्था कुन हो ?"),
      ],
      en: [
        p(
          "Which institution holds the **monopoly to issue banknotes** and acts as the **Bankers' Bank** in Nepal?",
        ),
      ],
      options: [
        opt("a", "राष्ट्रिय वाणिज्य बैंक", "Rastriya Banijya Bank"),
        opt("b", "नेपाल राष्ट्र बैंक (केन्द्रीय बैंक)", "Nepal Rastra Bank (Central Bank)"),
        opt("c", "नेपाल बैंक लिमिटेड", "Nepal Bank Limited"),
        opt("d", "नेपाल धितोपत्र बोर्ड", "Securities Board of Nepal"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "राष्ट्रिय वाणिज्य बैंक सरकारी स्वामित्वको वाणिज्य बैंक हो, केन्द्रीय बैंक होइन।",
            en: "Rastriya Banijya Bank is a commercial bank, not the central bank.",
          },
          c: {
            ne: "नेपाल बैंक लिमिटेड नेपालको प्रथम वाणिज्य बैंक (१९९४ वि.सं.) हो, नोट निष्कासन गर्ने केन्द्रीय बैंक होइन।",
            en: "Nepal Bank Limited was Nepal's first commercial bank, not the central monetary authority.",
          },
          d: {
            ne: "SEBON ले सेयर बजार नियमन गर्छ, मुद्रा र नोट निष्कासन गर्दैन।",
            en: "SEBON regulates capital markets rather than issuing currency.",
          },
        }),
      },
    },
  },
  {
    parentCode: "econ-06-quantitative",
    code: "econ-t10-see-economics-graphs-index-linear-equations",
    titleNe: "SEE अर्थशास्त्र गणितीय अभ्यास: रैखिक माग/आपूर्ति समीकरण, सन्तुलन मूल्य र सूचकाङ्क",
    titleEn: "SEE Optional Economics Quantitative: Solving Equilibrium Price & Laspeyres/Simple Index",
    prefix: "SEE Economics 10: Index Numbers & Graphs",
    lessonNe: [
      p(
        "SEE अर्थशास्त्रमा समीकरण $Q_d = a - bP$ र $Q_s = -c + dP$ दिएर **बजार सन्तुलन मूल्य ($P^*$) र परिमाण ($Q^*$)** निकाल्ने तथा आधार वर्ष $100$ मानी **मूल्य सूचकाङ्क (Price Index)** गणना गर्ने पूर्ण अङ्कका हिसाब आउँछन्!",
      ),
      m(
        "Q_d = Q_s \\implies \\text{Equilibrium } (P^*, Q^*), \\qquad P_{01} = \\frac{\\sum P_1}{\\sum P_0} \\times 100",
      ),
      table(
        ["प्रकार", "सूत्र / पहिचान", "व्याख्या"],
        [
          [
            "**माग र आपूर्ति सन्तुलन**",
            "$Q_d = Q_s$ राखी $P$ हल गर्ने",
            "यदि $P > P^* \\implies$ **अतिरिक्त आपूर्ति ($Q_s > Q_d$)**",
          ],
          [
            "**Simple Aggregative Index**",
            "$P_{01} = \\frac{\\sum P_1}{\\sum P_0} \\times 100$",
            "आधार वर्षमा सूचकाङ्क सधैँ **$100$** हुन्छ!",
          ],
          [
            "**Laspeyres Price Index**",
            "$P_{01}^L = \\frac{\\sum P_1 Q_0}{\\sum P_0 Q_0} \\times 100$",
            "आधार वर्षको परिमाण ($Q_0$) लाई भार (Weight) मान्ने विधि",
          ],
        ],
        "SEE Quantitative Economics मुख्य सूत्रहरू",
      ),
    ],
    lessonEn: [
      p(
        "**Spot the Slope Sign in 2 Seconds:**\n- In **$Q_d = 100 - 4P$**, the coefficient before $P$ is **negative ($-4$)** $\\rightarrow$ **Demand function** (higher price lowers quantity demanded).\n- In **$Q_s = -20 + 6P$**, the coefficient before $P$ is **positive ($+6$)** $\\rightarrow$ **Supply function**.\n- Setting **$100 - 4P = -20 + 6P$** yields $120 = 10P \\implies P^* = \\mathbf{12}$ and $Q^* = 100 - 48 = \\mathbf{52}$!",
      ),
    ],
    noteNe: [
      p(
        "**सूचकाङ्क वृद्धि व्याख्या:** यदि आधार वर्ष २०८० ($100$) को तुलनामा २०८२ को मूल्य सूचकाङ्क **$125$** निस्कियो भने वस्तुको औसत मूल्यमा **$125 - 100 = 25\\%$ वृद्धि** भएको बुझिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Base Year Reference Rule:** Base year index value is always normalized to **`100`** (`P01 = 100`). Any value below `100` signals average price deflation relative to base year.",
      ),
    ],
    exampleNe: [
      p(
        "यदि माग फलन $Q_d = 80 - 2P$ र आपूर्ति फलन $Q_s = 20 + 3P$ छ भने सन्तुलन मूल्य ($P^*$) र परिमाण ($Q^*$) निकाल्नुहोस्।",
      ),
      step(
        1,
        "सन्तुलनमा $Q_d = Q_s \\implies 80 - 2P = 20 + 3P \\implies 60 = 5P \\implies \\mathbf{P^* = 12}$, र $Q^* = 80 - 2(12) = \\mathbf{56}$।",
      ),
    ],
    exampleEn: [
      p(
        "Sum of base-year basket prices $\\sum P_0 = \\text{Rs. } 400$ and current-year basket prices $\\sum P_1 = \\text{Rs. } 500$. Find Simple Aggregative Price Index.",
      ),
      step(1, "$P_{01} = \\frac{500}{400} \\times 100 = \\mathbf{125}$ ($25\\%$ overall price rise)."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "यदि कुनै बजारको माग समीकरण **$Q_d = 120 - 3P$** र आपूर्ति समीकरण **$Q_s = 20 + 2P$** छ भने **सन्तुलन मूल्य ($P^*$, रु. मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Given market demand **$Q_d = 120 - 3P$** and supply **$Q_s = 20 + 2P$**, solve for the **equilibrium price $P^*$ (in Rs.)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 20,
        tolerance: 0,
        explanation: {
          ne: [p("$120 - 3P = 20 + 2P \\implies 100 = 5P \\implies P^* = \\text{रु. } 20$ (र $Q^* = 60$)।")],
          en: [p("$120 - 3P = 20 + 2P \\implies 5P = 100 \\implies P^* = \\text{Rs. } 20$.")],
        },
      },
    },
  },
];

/**
 * Wave 16 (Part B) — 2 Open Loksewa / CMAT Non-Verbal IQ & Quantitative Aptitude topics.
 */
export const OPEN_IQ_WAVE16_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "ent-iq-core",
    code: "ent-iq-t9-non-verbal-mirror-water-folding-figures",
    titleNe: "लोकसेवा Non-Verbal IQ: Mirror/Water Image, Paper Folding र Figure Counting ट्रिक",
    titleEn: "Loksewa Non-Verbal IQ: Mirror vs Water Image, Paper Folding & Triangle Counting Tricks",
    prefix: "Loksewa IQ 9: Non-Verbal Spatial & Figures",
    lessonNe: [
      p(
        "लोकसेवा खरिदार, नासु र अधिकृतको IQ खण्डमा करिब **४०% प्रश्न चित्र–आधारित (Non-Verbal)** आउँछन् — जसमा **Mirror Image**, **Water Image**, **Embedded Figure** र **Triangle / Square Counting** सबैभन्दा छिटो अङ्क दिलाउने क्षेत्र हुन्!",
      ),
      m(
        "\\text{Triangles in } n\\text{-part apex grid} = \\frac{n(n+1)}{2}, \\qquad \\text{Squares in } n\\times n\\text{ grid} = \\sum_{k=1}^{n} k^2",
      ),
      table(
        ["चित्र IQ प्रकार", "सुनौलो नियम (३–सेकेन्ड जाँच)", "उदाहरण / सावधानी"],
        [
          [
            "**Mirror Image (ठाडो ऐना)**",
            "**बायाँ ↔ दायाँ** पल्टिन्छ; माथि–तल उही रहन्छ!",
            "अक्षर **A, H, I, M, O, T, U, V, W, X, Y** ऐनामा बदलिँदैनन् ($11$ अक्षर!)",
          ],
          [
            "**Water Image (तेर्सो पानी)**",
            "**माथि ↔ तल** पल्टिन्छ; बायाँ–दायाँ उही रहन्छ!",
            "**B, C, D, E, H, I, K, O, X** जल–प्रतिबिम्बमा बदलिँदैनन् ($9$ अक्षर!)",
          ],
          [
            "**Paper Folding & Punch**",
            "अन्तिम तह उल्टो क्रममा खोल्दा प्वाल दोब्बर सममित बन्छ",
            "सधैँ नजिकको मोड्ने रेखा (Fold line) मा ऐना लगाउनुहोस्",
          ],
          [
            "**त्रिभुज गन्ती ($n$ भागमा)**",
            "आधारमा $n$ भाग र $h$ तेर्सो तह भए: **$h \\times \\frac{n(n+1)}{2}$**",
            "$4$ भाग भएको त्रिभुजमा $1+2+3+4 = \\mathbf{10}$ त्रिभुज!",
          ],
        ],
        "Non-Verbal IQ ३–सेकेन्ड जाँच नियम — Loksewa & CMAT",
      ),
    ],
    lessonEn: [
      p(
        "**Master Two Figure-Counting Traps Instantly:**\n1. **Intersecting diagonals inside a Square/Rectangle (`X` + `+` = `8` small segments):** Multiply number of smallest wedges by **$2$**! An `X` alone has $4$ segments $\\times 2 = \\mathbf{8}$ triangles; `X` + `+` has $8$ segments $\\times 2 = \\mathbf{16}$ triangles!\n2. **Counting Squares inside $m \\times n$ rectangle ($3 \\times 4$ grid):** Multiply largest dimensions down until reaching $1$: $(3\\times 4) + (2\\times 3) + (1\\times 2) = 12 + 6 + 2 = \\mathbf{20}$ squares!",
      ),
    ],
    noteNe: [
      p(
        "**Mirror Clock (ऐना घडी) सर्टकट:** वास्तविक समय वा ऐनामा देखिने घडी निकाल्न सधैँ **$11:60$** (अथवा $11:59:60$) बाट घटाउनुहोस् — र **Water Clock** को लागि **$18:30$** (वा $17:90$) बाट घटाउनुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "**Wait-free Clock Shortcut:** If a wall clock reads **$4:40$**, its vertical mirror image reads $11:60 - 4:40 = \\mathbf{7:20}$!",
      ),
    ],
    exampleNe: [
      p("यदि एउटा $3 \\times 3$ वर्ग ग्रिड भित्र साना–ठूला जम्मा कति वटा **वर्ग (Squares)** हुन्छन् ?"),
      step(1, "$1^2 + 2^2 + 3^2 = 1 + 4 + 9 = \\mathbf{14}$ वर्ग हुन्छन्।"),
    ],
    exampleEn: [
      p(
        "A big triangle has $5$ vertical/slant subdivisions dropped from the top apex to its base (`1, 2, 3, 4, 5`). Count total triangles.",
      ),
      step(1, "$\\frac{5(5+1)}{2} = 1 + 2 + 3 + 4 + 5 = \\mathbf{15}$ triangles."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एउटा **$4 \\times 4$** समान वर्गाकार ग्रिड (चतुरस्र बोर्डमा $4$ पङ्क्ति र $4$ स्तम्भ) भित्र साना, मझौला र ठूलो गरी जम्मा कति वटा **वर्ग (Squares)** बन्छन् ?",
        ),
      ],
      en: [
        p(
          "How many total **squares** (of all sizes $1\\times 1$ through $4\\times 4$) exist in a standard **$4 \\times 4$ grid**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 30,
        tolerance: 0,
        explanation: {
          ne: [p("$1^2 + 2^2 + 3^2 + 4^2 = 1 + 4 + 9 + 16 = 30$ वर्ग।")],
          en: [p("$1^2 + 2^2 + 3^2 + 4^2 = 1 + 4 + 9 + 16 = 30$.")],
        },
      },
    },
  },
  {
    parentCode: "ent-iq-core",
    code: "ent-iq-t10-mixtures-alligation-interest-partnership-aptitude",
    titleNe: "लोकसेवा Quantitative IQ: मिश्रण (Alligation), साझेदारी, औसत उमेर र नाफा ट्रिक",
    titleEn: "Loksewa & CMAT Quantitative Aptitude: Alligation Cross, Partnerships & Ratio Shortcuts",
    prefix: "Loksewa IQ 10: Alligation & Aptitude Tricks",
    lessonNe: [
      p(
        "लामा समीकरण नबनाई लोकसेवा अधिकृत/बैंकिङ र CMAT मा **मिश्रण (Alligation)**, **साझेदारी (Partnership)** र **उमेर/औसत** प्रश्न २० सेकेन्डभित्रै हल गर्न सर्टकट अनुपात विधि अपनाइन्छ!",
      ),
      m(
        "\\frac{\\text{Qty (Cheap)}}{\\text{Qty (Dear)}} = \\frac{P_{\\text{dear}} - P_{\\text{mean}}}{P_{\\text{mean}} - P_{\\text{cheap}}}, \\qquad \\text{Profit Ratio} = (I_1 \\times T_1) : (I_2 \\times T_2)",
      ),
      table(
        ["समस्या प्रकार", "सर्टकट नियम", "व्यावहारिक उदाहरण"],
        [
          [
            "**मिश्रण (Alligation Cross)**",
            "बायाँ–दायाँ सस्तो/महँगो राखी बीचमा औसत; तिरछो घटाएर अनुपात निकाल्ने",
            "रु. ४० र रु. ६० चामल मिसाएर रु. ४५ पार्न $(60-45):(45-40) = \\mathbf{3:1}$!",
          ],
          [
            "**साझेदारी (Partnership)**",
            "नाफा = **लगानी $\\times$ समय (महिना)** अनुपातमा बाँडिन्छ",
            "पुँजी र महिना बराबर नभए दुवै गुणन गर्न नबिर्सनुहोस्",
          ],
          [
            "**क्रमिक छूट (Successive Discount)**",
            "एउटै समतुल्य छूट $= x + y - \\frac{xy}{100}$",
            "$20\\%$ र $10\\%$ क्रमशः दिँदा $= 20 + 10 - 2 = \\mathbf{28\\%}$ (३०% होइन!)",
          ],
        ],
        "Loksewa / Banking / CMAT उच्च गति गणितीय ट्रिक",
      ),
    ],
    lessonEn: [
      p(
        "**Three Instant Aptitude Traps:**\n1. **Successive % Change Trap (`+20%` then `-20%`):** Equal up-and-down percentages ALWAYS result in a **net loss of $(x/10)^2\\%$**! Raising price by $20\\%$ then discounting $20\\%$ yields **$(20/10)^2 = 4\\%$ net drop** (never $0\\%$!).\n2. **Milk & Water Cost Ratio:** If pure milk costs Rs. $60/\\text{L}$ and water costs Rs. $0$, to sell mixture at cost Rs. $60$ earning $25\\%$ profit $\\rightarrow$ Cost price of mixture must be $\\frac{60}{1.25} = 48$, so Water : Milk $= (60-48):(48-0) = \\mathbf{1 : 4}$!\n3. **Replacing Group Member Average:** If $1$ person replaced in a $10$-person group increases average age by $2\\text{ years}$, the newcomer is **$10 \\times 2 = 20\\text{ years older}$** than the outgoing person!",
      ),
    ],
    noteNe: [
      p(
        "**बराबर नाफा–नोक्सान जाल:** एउटै मूल्यमा बेचेका दुई घडीमध्ये एउटामा **$10\\%$ नाफा** र अर्कोमा **$10\\%$ नोक्सान** भएमा समग्र कारोबारमा सधैँ **$(10/10)^2 = \\mathbf{1\\%\\text{ नोक्सान}}$** नै हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Partnership speed check: If A invests Rs. $20,000$ for $12$ months and B joins after $6$ months with Rs. $40,000$ ($6$ months), profit shares are $(20\\times 12):(40\\times 6) = 240:240 = \\mathbf{1:1}$ (equal)!",
      ),
    ],
    exampleNe: [
      p(
        "यदि कुनै पसलमा **$20\\%$ र $25\\%$** को लगातार दुई क्रमिक छूट (Successive Discounts) दिइयो भने कुल एकल समतुल्य छूट कति प्रतिशत हुन्छ ?",
      ),
      step(1, "$20 + 25 - \\frac{20 \\times 25}{100} = 45 - 5 = \\mathbf{40\\%}$ (४५% होइन!)।"),
    ],
    exampleEn: [
      p(
        "Two varieties of tea costing Rs. $300/\\text{kg}$ and Rs. $500/\\text{kg}$ are blended to get a mixture worth Rs. $380/\\text{kg}$. Find the mixing ratio.",
      ),
      step(1, "$\\text{Cheap} : \\text{Dear} = (500 - 380) : (380 - 300) = 120 : 80 = \\mathbf{3 : 2}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि कुनै सामानको अंकित मूल्यमा क्रमशः **$20\\%$** र त्यसपछि बाँकी रकममा फेरि **$10\\%$** लगातार छूट (Successive Discounts) दिइयो भने एउटै **समतुल्य एकल छूट (% मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "What single discount (in %) is equivalent to two successive discounts of **$20\\%$** and **$10\\%$**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 28,
        tolerance: 0,
        explanation: {
          ne: [p("$20 + 10 - \\frac{20 \\times 10}{100} = 30 - 2 = 28\\%$।")],
          en: [p("$20 + 10 - \\frac{200}{100} = 28\\%$.")],
        },
      },
    },
  },
];

/**
 * Wave 16 (Part C) — 2 BLE Class 8 Board Model Topics (English Writing/Grammar & Computer Basics).
 */
export const FOUNDATIONS_BLE_WAVE16_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "fnd-ble-core",
    code: "fnd-ble-t10-ble-english-letter-essay-tenses-model",
    titleNe: "BLE कक्षा ८ अङ्ग्रेजी मोडल: Formal/Personal Letter, Paragraph, Question Tags र Tenses",
    titleEn: "BLE Class 8 English Board Kit: Personal vs Application Letters, Tenses & Question Tags",
    prefix: "BLE Class 8 English: Writing & Tenses Model",
    lessonNe: [
      p(
        "स्थानीय तहको **BLE (Basic Level Examination — कक्षा ८)** अङ्ग्रेजी परीक्षामा व्याकरण (*Question Tags, Articles `a/an/the`, Tenses, Prepositions*) र लेखन (*Leave Application / Letter to Friend / Guided Story*) बाट उच्च अङ्क सजिलै तान्न सकिन्छ!",
      ),
      table(
        ["अङ्ग्रेजी विषय", "सरल नियम", "BLE परीक्षा उदाहरण"],
        [
          [
            "**Question Tags**",
            "सकारात्मक वाक्य $\\rightarrow$ **नकारात्मक ट्याग**; नकारात्मक (`never, hardly, seldom`) $\\rightarrow$ **सकारात्मक ट्याग**!",
            "*She writes well, **doesn't she?** / He never lies, **does he?** / I am late, **aren't I?**!*",
          ],
          [
            "**`a` / `an` (ध्वनि आधार)**",
            "अक्षर होइन, **उच्चारण (Sound)** हेर्नुहोस्: स्वर ध्वनि = `an`, व्यञ्जन = `a`",
            "***an** hour*, ***an** honest boy*, तर ***a** university* ('य' ध्वनि!), ***a** European*",
          ],
          [
            "**Leave Application (To Principal)**",
            "`To, The Principal` $\\rightarrow$ `Subject: Application for 2 Days Sick Leave` $\\rightarrow$ कारण $\\rightarrow$ `Yours obediently`",
            "छोटो, नम्र र मिति सहित सफा लेख्नुहोस्",
          ],
        ],
        "BLE कक्षा ८ अङ्ग्रेजी व्याकरण र लेखन सार",
      ),
    ],
    lessonEn: [
      p(
        "**3 Tricky BLE Class 8 Grammar Traps:**\n1. **`I am` Tag Exception:** NEVER write *amn't I?* — the standard tag for **`I am...`** is **`aren't I?`**, whereas **`I am not...`** uses **`am I?`**!\n2. **`Everyone / Everybody` Tag & Verb:** Takes a **singular verb** (*Everyone **is** ready*) in the statement, yet uses plural pronoun **`they`** inside the question tag (*Everyone is ready, **aren't they?***)!\n3. **`Let's...` Tag:** Always takes **`shall we?`** (*Let's clean the classroom, **shall we?**)*.",
      ),
    ],
    noteNe: [
      p(
        "**`Let's` र `Imperative` ट्याग:** वाक्य *'Let's play football'* भए ट्याग हमेशा **`shall we?`** हुन्छ, र आदेश (*'Open the door'*) भए **`will you?`** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**`Used to` vs `Past Perfect` BLE check:** Compare *The bell **had rung** before we **reached** school* (earlier action = `had + V3`, later action = `V2`!).",
      ),
    ],
    exampleNe: [
      p("सही Article (`a / an / the`) र Question Tag भर्नुहोस्: *'Ramesh is ______ honest student, ______?'*"),
      step(
        1,
        "`honest` को 'अ' स्वर ध्वनि भएकाले **`an`**, र सकारात्मक `is` को नकारात्मक ट्याग **`isn't he?`** हुन्छ!",
      ),
    ],
    exampleEn: [
      p("Add the right question tag: *'Nobody called me yesterday, ______?'*"),
      step(
        1,
        "`Nobody` is negative and plural for tags, and `called` is Past Simple (`did`), so **`did they?`** is correct!",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("खाली ठाउँमा सही **Question Tag** छान्नुहोस्: *'I am a student of Class 8, ______?'*")],
      en: [p("Choose the grammatically correct **question tag**: *'I am a student of Class 8, ______?'*")],
      options: [
        opt("a", "am I?", "am I?"),
        opt("b", "aren't I?", "aren't I?"),
        opt("c", "isn't I?", "isn't I?"),
        opt("d", "amn't I?", "amn't I?"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "सकारात्मक वाक्यको ट्याग नकारात्मक हुन्छ ('am I?' नकारात्मक कथनमा मात्र आउँछ)।",
            en: "A positive statement requires a negative tag.",
          },
          c: { ne: "'I' सँग 'isn't' व्याकरणिक रूपमा मिल्दैन।", en: "`isn't` does not agree with `I`." },
          d: {
            ne: "आधुनिक मानक अङ्ग्रेजीमा 'amn't I?' को सट्टा 'aren't I?' प्रयोग हुन्छ।",
            en: "Standard English uses `aren't I?`, not `amn't I?`.",
          },
        }),
      },
    },
  },
  {
    parentCode: "fnd-ble-core",
    code: "fnd-ble-t11-ble-computer-internet-ms-office-basics",
    titleNe: "BLE कक्षा ८ कम्प्युटर विज्ञान: Hardware/Software, Binary, Internet र MS Word/Excel",
    titleEn: "BLE Class 8 Computer Basics: Hardware, Primary Memory, Binary Conversion & Office Tools",
    prefix: "BLE Class 8 Computer: Hardware, Binary & Office",
    lessonNe: [
      p(
        "कक्षा ६–८ (BLE) को **Computer Science** मा कम्प्युटरको बनावट (**IPO Cycle: Input–Process–Output**), **RAM vs ROM**, **Binary ($0$ र $1$) रूपान्तरण**, र **Internet / Cyber Ethics** बाट सीधा अङ्क आउँछन्!",
      ),
      table(
        ["अवधारणा", "मुख्य परिभाषा / अन्तर", "BLE परीक्षा उदाहरण"],
        [
          [
            "**RAM vs ROM**",
            "**RAM** अस्थायी (Volatile — बिजुली गए मेटिने Read/Write); **ROM** स्थायी (Non-volatile — Boot निर्देश)",
            "$8\\text{ bits} = \\mathbf{1\\text{ Byte}}$, $1024\\text{ Bytes} = 1\\text{ KB}$",
          ],
          [
            "**System vs Application Software**",
            "System (OS — Windows/Linux) ले हार्डवेयर चलाउँछ; Application (MS Word, Chrome) प्रयोगकर्ताको काम गर्छ",
            "Antivirus = **Utility Software**",
          ],
          [
            "**Decimal → Binary**",
            "लगातार **$2$ ले भाग** गर्दै **शेष तलबाट माथि** लेख्ने",
            "$13_{10} = \\mathbf{1101_2}$ ($8+4+0+1$)",
          ],
          [
            "**MS Word & Excel**",
            "Word मा `.docx` दस्तावेज; Excel मा `.xlsx` तालिका र सूत्र (`=` बाट सुरु!)",
            "Shortcut: **Ctrl+C** Copy, **Ctrl+V** Paste, **Ctrl+S** Save",
          ],
        ],
        "BLE कक्षा ८ कम्प्युटर विज्ञान सम्पूर्ण सार",
      ),
    ],
    lessonEn: [
      p(
        "**Binary Conversion in 10 Seconds (Base 2 Power Table):**\nWrite powers of $2$ from right to left: **`16  8  4  2  1`**. To convert **$19$** into binary, turn ON switches adding to $19$ ($16 + 2 + 1$): `1 0 0 1 1` = **`10011`₂**! To convert binary **`10101`₂** back to decimal, simply add the active slots: $16 + 4 + 1 = \\mathbf{21}$!",
      ),
      callout(
        "note",
        "**CPU Three Core Units:** **CU (Control Unit)** directs data traffic; **ALU (Arithmetic Logic Unit)** performs calculations & comparisons (`+`, `-`, `>`, `=`); and **Registers / Cache** serve as ultra-fast temporary memory inside the processor!",
      ),
    ],
    noteNe: [
      p(
        "**Input vs Output उपकरण:** Keyboard, Mouse, Scanner, Microphone **Input** हुन्; Monitor, Printer, Speaker, Projector **Output** हुन् (तर **Touchscreen** दुवै I/O उपकरण हो!)।",
      ),
    ],
    noteEn: [
      p(
        "**Website Safety for Students:** Check for **`https://`** (padlock icon) before entering passwords, never download unknown `.exe`/`.apk` cracks, and sign out after using a shared school computer!",
      ),
    ],
    exampleNe: [
      p("दशमलव सङ्ख्या **$25_{10}$** लाई बाइनरी (**Binary, Base 2**) मा रूपान्तरण गर्नुहोस्।"),
      step(1, "$16 + 8 + 0 + 0 + 1 = 25$ (वा २ ले भाग गर्दा शेष १, ०, ०, १, १ तलबाट माथि) = **$11001_2$**।"),
    ],
    exampleEn: [
      p("How many bits make `2 Bytes`?"),
      step(
        1,
        "Since $1\\text{ Byte} = 8\\text{ bits}$, $2\\text{ Bytes} = 2 \\times 8 = \\mathbf{16\\text{ bits}}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("बाइनरी सङ्ख्या **$10110_2$** को **दशमलव (Decimal)** मान कति हुन्छ ?")],
      en: [p("Convert the binary number **$10110_2$** into its **decimal (base-10)** value.")],
      answer: {
        type: "numeric",
        value: 22,
        tolerance: 0,
        explanation: {
          ne: [p("$1\\times 16 + 0\\times 8 + 1\\times 4 + 1\\times 2 + 0\\times 1 = 16 + 4 + 2 = 22$।")],
          en: [p("$16 + 0 + 4 + 2 + 0 = 22$.")],
        },
      },
    },
  },
];

/**
 * Wave 16 (Part D) — 2 Bachelor CSIT / BCA / IT Engineering topics (AI/ML & Cryptography).
 */
export const BACHELOR_CS_WAVE16_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "bac-cs-core",
    code: "bac-cs-t9-ai-machine-learning-regression-neural-nets",
    titleNe: "स्नातक CSIT/IT: Artificial Intelligence, Machine Learning (Regression, Loss र Neural Nets)",
    titleEn:
      "Bachelor CSIT / IT: AI & Machine Learning — Supervised/Unsupervised, Overfitting & Gradient Descent",
    prefix: "Bachelor CSIT 9: AI & Machine Learning",
    lessonNe: [
      p(
        "डाटा साइन्स र आधुनिक **AI/Machine Learning** मा सिस्टमलाई स्पष्ट नियम लेखेर होइन, **तथ्याङ्कबाट प्याटर्न सिक्न (Training from Data)** सिकाइन्छ — यसका तीन प्रमुख प्रकार र मोडल मूल्याङ्कन (Overfitting vs Generalization) बुझ्नु अनिवार्य छ!",
      ),
      m(
        "\\text{MSE Loss} = \\frac{1}{n}\\sum_{i=1}^n (y_i - \\hat{y}_i)^2, \\qquad \\theta \\leftarrow \\theta - \\eta \\nabla_\\theta L(\\theta)",
      ),
      table(
        ["ML सिकाइ प्रकार", "के प्रयोग हुन्छ ?", "नेपालमा वास्तविक उदाहरण"],
        [
          [
            "**Supervised Learning**",
            "**Labeled Data** ($X \\rightarrow Y$ उत्तर थाहा भएको)",
            "घरको क्षेत्रफलबाट मूल्य अनुमान (**Regression**); Spam vs Clean Email वर्गीकरण (**Classification**)",
          ],
          [
            "**Unsupervised Learning**",
            "**Unlabeled Data** भित्र लुकेको समूह खोज्ने",
            "ग्राहक खरिद बानी अनुसार सेग्मेन्ट छुट्याउने (**K-Means Clustering**)",
          ],
          [
            "**Reinforcement Learning**",
            "**Reward & Penalty** बाट कार्य नीति सिक्ने",
            "खेल AI, ट्राफिक सिग्नल अप्टिमाइजेसन वा रोबोट नेभिगेसन",
          ],
        ],
        "Machine Learning का ३ मुख्य श्रेणी — CSIT / BCA Core",
      ),
    ],
    lessonEn: [
      p(
        "**Bias–Variance Tradeoff, Train/Validation/Test Split & Evaluation:**\n- **Overfitting (High Variance):** Model memorizes training noise ($99\\%$ train accuracy, $62\\%$ unseen test accuracy!) — fix with **more data, simpler features, L1/L2 regularization, Dropout, or early stopping**.\n- **Underfitting (High Bias):** Model is too simple to learn real trends ($60\\%$ on both train & test).\n- **Why Accuracy Fails on Imbalanced Data:** If $99\\%$ of bank transactions are valid and $1\\%$ are fraud, a broken model predicting *Always Valid* scores $99\\%$ accuracy yet catches **zero** fraud — track **Precision, Recall, and F1-Score** instead!",
      ),
    ],
    noteNe: [
      p(
        "**Data Leakage चेतावनी:** **Test Set** कहिल्यै तालिम वा फिचर स्केलिङ (*Normalization fit*) मा छुनु हुँदैन — अन्यथा मोडलले परीक्षा अगावै उत्तर देखेर नक्कली उच्च स्कोर देखाउँछ!",
      ),
    ],
    noteEn: [
      p(
        "**Sigmoid & ReLU in Neural Networks:** Without **non-linear activation functions** (`ReLU`, `GELU`, `Sigmoid`), stacking 100 neural layers collapses mathematically into a single linear regression!",
      ),
    ],
    exampleNe: [
      p(
        "यदि एउटा मेडिकल स्क्रिनिङ मोडलले **Training Data मा ९८% अङ्क** ल्यायो तर **नयाँ बिरामी (Test Set) मा ५८% मात्र** ल्यायो भने यो कुन समस्या हो र २ समाधान के हुन् ?",
      ),
      step(
        1,
        "यो स्पष्ट **Overfitting (High Variance)** हो; समाधानका लागि थप विविध तालिम डेटा, क्रस–भ्यालिडेसन (**k-Fold CV**), र **Regularization / Dropout** प्रयोग गरिन्छ।",
      ),
    ],
    exampleEn: [
      p("Why use **Learning Rate $\\eta$** carefully in **Gradient Descent**?"),
      step(
        1,
        "Too small $\\eta$ crawls slowly; too large $\\eta$ overshoots the loss minimum and diverges ($\\to \\infty$)!",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "यदि Machine Learning मोडलले **Training Data मा ९९% सटीकता (Accuracy)** देखाउँछ तर **नयाँ Test Data मा ६०% मात्र** काम गर्छ भने त्यस अवस्थालाई के भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "When a Machine Learning model achieves **99% accuracy on training data** but drops to **60% on unseen test data**, what issue has occurred?",
        ),
      ],
      options: [
        opt("a", "Underfitting (High Bias)", "Underfitting (High Bias)"),
        opt("b", "Overfitting (High Variance)", "Overfitting (High Variance)"),
        opt("c", "Zero Gradient", "Zero Gradient"),
        opt("d", "Perfect Generalization", "Perfect Generalization"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Underfitting मा मोडलले Training Data मा नै कम अङ्क ल्याउँछ।",
            en: "Underfitting performs poorly on both training and test sets.",
          },
          c: {
            ne: "Zero Gradient ले सिकाइ रोकिने बुझाउँछ, Training–Test भिन्नता होइन।",
            en: "Vanishing gradients halt training rather than causing a training-test gap.",
          },
          d: {
            ne: "Perfect Generalization मा नयाँ Test Data मा पनि उच्च नतिजा आउँछ।",
            en: "Generalization means high accuracy on unseen test data as well.",
          },
        }),
      },
    },
  },
  {
    parentCode: "bac-cs-core",
    code: "bac-cs-t10-cybersecurity-cryptography-aes-rsa-hashing",
    titleNe: "स्नातक CSIT/IT: Cybersecurity, Cryptography (AES Symmetric vs RSA Asymmetric) र Hashing",
    titleEn: "Bachelor CSIT / IT: Applied Cryptography — AES, RSA Public-Key, SHA Hashing & TLS",
    prefix: "Bachelor CSIT 10: Cryptography & Security",
    lessonNe: [
      p(
        "इन्टरनेटमा बैंकिङ (ConnectIPS), HTTPS वेबसाइट र पासवर्ड सुरक्षाका पछाडि **Cryptography** का तीन खम्बा — **Symmetric Encryption (`AES`)**, **Asymmetric Encryption (`RSA / ECC`)**, र **Cryptographic Hashing (`SHA-256 / Argon2`)** काम गरिरहेका हुन्छन्!",
      ),
      table(
        ["प्रविधि", "कुञ्जी (Key) संरचना", "प्रयोग र प्रमुख विशेषता"],
        [
          [
            "**Symmetric (`AES-256`)**",
            "Encryption र Decryption दुवैमा **एउटै गोप्य साँचो (Shared Secret Key)**",
            "अत्यन्त **छिटो**, ठूलो डेटा/फाइल र TLS सत्र डेटा इन्क्रिप्ट गर्न प्रयोग",
          ],
          [
            "**Asymmetric (`RSA / ECDSA`)**",
            "**Public Key** (बाँड्ने) र **Private Key** (गोप्य राख्ने)",
            "साँचो आदानप्रदान (Key Exchange) र **Digital Signature** प्रमाणीकरणमा प्रयोग",
          ],
          [
            "**Hashing (`SHA-256 / Argon2`)**",
            "साँचो रहित, **एकतर्फी (One-Way)** निश्चित–लम्बाइ Digest",
            "पासवर्ड भण्डारण (**Salted Argon2/bcrypt**) र फाइल Integrity जाँच — **Decrypt हुँदैन!**",
          ],
        ],
        "Cybersecurity र Cryptography तुलना तालिका — CSIT Core",
      ),
    ],
    lessonEn: [
      p(
        "**How HTTPS (TLS) Combines BOTH RSA/ECDHE and AES Together:**\n1. **Handshake Phase (Asymmetric):** Server proves its identity using an X.509 certificate signed by a trusted CA, and browser + server agree safely on a fresh temporary session key (via **ECDHE** for Perfect Forward Secrecy!).\n2. **Data Transfer Phase (Symmetric):** Both sides switch immediately to **AES-GCM** (or ChaCha20) for gigabit-speed encrypted traffic!\n- **CIA Triad of Security:** **C**onfidentiality (encryption), **I**ntegrity (HMAC/SHA hashing catches tampering), and **A**vailability (preventing DDoS).",
      ),
    ],
    noteNe: [
      p(
        "**पासवर्ड सुरक्षा नियम:** पासवर्ड कहिल्यै Encrypt (AES) गरेर होइन, सधैँ **Per-User Random Salt + Argon2/bcrypt** बाट **Hash** गरेर मात्र डाटाबेसमा राखिन्छ (ताकि Admin ले समेत पासवर्ड पढ्न नसकोस्!)।",
      ),
    ],
    noteEn: [
      p(
        "**Digital Signature reversal check:** To **encrypt** for Bob privately, Alice uses **Bob's Public Key**; to **digitally sign** a document proving it came from Alice, Alice signs its hash with **Alice's Private Key**!",
      ),
    ],
    exampleNe: [
      p("फाइल डाउनलोड गर्दा सर्भरले साथमा **`SHA-256 Checksum`** किन दिन्छ ?"),
      step(
        1,
        "तपाईँले डाउनलोड गरेको फाइलको `SHA-256` ह्याश सर्भरको मानसँग मिल्यो भने बाटोमा डेटा **नबिग्रिएको वा मालवेयर नथपिएको (Integrity)** शतप्रतिशत प्रमाणित हुन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "If Alice sends Bob a confidential document over the public internet using RSA, which key encrypts the message and which key decrypts it?",
      ),
      step(
        1,
        "Alice encrypts with **Bob's Public Key**, and only Bob can decrypt with **Bob's Private Key**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "डाटाबेसमा प्रयोगकर्ताको **पासवर्ड सुरक्षित भण्डारण** गर्न किन `AES Encryption` को सट्टा **Salted Cryptographic Hash (`Argon2` / `bcrypt`)** प्रयोग गरिन्छ ?",
        ),
      ],
      en: [
        p(
          "Why are user **passwords stored using a slow salted hash (`Argon2`/`bcrypt`)** instead of reversible `AES` encryption?",
        ),
      ],
      options: [
        opt(
          "a",
          "Hashing एकतर्फी (One-way) हुने हुँदा डाटाबेस लिक भए पनि मूल पासवर्ड उल्ट्याएर पढ्न सकिँदैन",
          "Hashing is one-way, so even a leaked database does not expose recoverable plaintext passwords",
        ),
        opt("b", "AES इन्क्रिप्सनले अङ्ग्रेजी अक्षर मात्र काम गर्छ", "AES only supports English letters"),
        opt(
          "c",
          "Hashing ले सबै प्रयोगकर्ताको पासवर्ड एउटै बनाई दिन्छ",
          "Hashing forces all users to share one password",
        ),
        opt("d", "Hashing ले HTTPS लाई बन्द गर्छ", "Hashing disables HTTPS"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "AES कुनै पनि बाइट/डेटामा काम गर्छ, तर साँचो लिक भए सबै पासवर्ड खुल्ने जोखिम रहन्छ।",
            en: "AES handles arbitrary binary data, but a stolen decryption key exposes every password.",
          },
          c: {
            ne: "Per-user random salt ले उही पासवर्ड राखेका दुई प्रयोगकर्ताको समेत फरक ह्याश बनाउँछ।",
            en: "Per-user salts ensure identical passwords still produce unique hashes.",
          },
          d: {
            ne: "HTTPS र Password Hashing पूरक सुरक्षा तह हुन्।",
            en: "Password hashing works alongside HTTPS transport security.",
          },
        }),
      },
    },
  },
];

export async function seedSeeWave16Topics(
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
    SEE_WAVE16_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedOpenIqWave16Topics(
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
    OPEN_IQ_WAVE16_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedFoundationsWave16Topics(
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
    FOUNDATIONS_BLE_WAVE16_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedBachelorWave16Topics(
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
    BACHELOR_CS_WAVE16_TOPICS,
    stats,
    existingTitles,
  );
}

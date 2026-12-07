import { type DigitalTopicSpec, m, opt, p, step, table, whyWrong } from "./helpers.js";

/**
 * Wave 7 Expansion (Part A) — 4 comprehensive BLE Class 8 Board topics
 * under `foundations-school` (`fnd-ble-core`).
 */
export const WAVE7_BLE_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "fnd-ble-core",
    code: "fnd-ble-t3-ble-algebra-sets-geometry-model",
    titleNe: "BLE कक्षा ८ गणित: समूह (Sets), खण्डीकरण (a²−b²), समानान्तर रेखा र पाइथागोरस",
    titleEn: "BLE Class 8 Maths: Sets Venn Diagrams, Algebra Identities, Parallel Lines & Pythagoras",
    prefix: "BLE Class 8 Maths: Complete Board Kit",
    lessonNe: [
      p(
        "आधारभूत तह परीक्षा (**BLE — कक्षा ८**) मा गणितको ६०%+ अंक **समूह (Venn Diagram)**, **बीजीय खण्डीकरण (`a²−b²`, `a²±2ab+b²`, मध्यपद विभाजन)**, **सरल/युगपत समीकरण**, तथा **समानान्तर रेखाका कोण र पाइथागोरस साध्य** बाट आउँछ।",
      ),
      table(
        ["BLE मुख्य अध्याय", "अनिवार्य सूत्र / नियम", "प्रायः सोधिने प्रकार"],
        [
          [
            "**समूह (Sets)**",
            "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
            "दुई समूह भेन चित्र (चिया/कफी जस्ता सर्वेक्षण)",
          ],
          [
            "**बीजीय खण्डीकरण**",
            "$a^2 - b^2 = (a+b)(a-b)$, $(a\\pm b)^2 = a^2 \\pm 2ab + b^2$",
            "म.स. (HCF) र ल.स. (LCM) पत्ता लगाउने",
          ],
          [
            "**समानान्तर रेखा र कोण**",
            "सङ्गत कोण बराबर (`F`), एकान्तर भित्री कोण बराबर (`Z`), सह-भित्री योगफल **$180^\\circ$** (`C`)",
            "तिर्यक छेदक रेखाबाट अज्ञात कोण $x$ निकाल्ने",
          ],
          ["**पाइथागोरस साध्य**", "$h^2 = p^2 + b^2$ (समकोण त्रिभुजमा)", "३–४–५, ५–१२–१३ र भर्याङको लम्बाइ प्रश्न"],
        ],
        "BLE कक्षा ८ गणितका मुख्य परीक्षा सूत्रहरू",
      ),
    ],
    lessonEn: [
      p(
        "Avoid the top three BLE Class 8 Maths errors:\n1. **Algebraic H.C.F. vs L.C.M.:** Always **factorize completely first**! Take **common factors only** for **H.C.F.**, and multiply **common factors × remaining factors** for **L.C.M.**.\n2. **Percentage Discount & Profit:** Discount is ALWAYS calculated on **Marked Price (MP)**, whereas Profit/Loss% is ALWAYS calculated on **Cost Price (CP)**!\n3. **Graph Coordinate Signs:** In Quadrant I `(+, +)`, II `(-, +)`, III `(-, -)`, IV `(+, -)` — plot **X first, Y second** (`x, y`).",
      ),
    ],
    noteNe: [
      p(
        "**BLE ज्यामिति कारण लेख्ने टिप्स:** जहिले पनि कोण बराबर वा १८०° लेख्दा कोष्ठकमा ठोस कारण — `(एकान्तर कोण बराबर हुने हुँदा)` वा `(सरल रेखामा बनेका आसन्न कोणको योगफल १८०°)` — अनिवार्य लेख्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Factorization checklist: Step 1 = Check common factor (`2x`); Step 2 = Check `a² − b²` difference of squares; Step 3 = Split middle term in `x² + bx + c`.",
      ),
    ],
    exampleNe: [
      p("खण्डीकरण गरी म.स. (HCF) निकाल्नुहोस्: $x^2 - 9$ र $x^2 + 6x + 9$।"),
      step(1, "पहिलो अभिव्यञ्जक: $x^2 - 3^2 = (x + 3)(x - 3)$।"),
      step(2, "दोस्रो अभिव्यञ्जक: $x^2 + 2\\cdot x \\cdot 3 + 3^2 = (x + 3)(x + 3)$।"),
      step(3, "दुवैमा साझा गुणनखण्ड: **HCF = $(x + 3)$** (र LCM $= (x+3)^2(x-3)$)।"),
    ],
    exampleEn: [
      p(
        "Two co-interior angles between parallel lines measure $(2x + 10)^\\circ$ and $(3x + 20)^\\circ$. Find $x$.",
      ),
      step(
        1,
        "Co-interior angles sum to $180^\\circ$: $5x + 30 = 180 \\implies 5x = 150 \\implies x = 30^\\circ$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "समकोण त्रिभुजको आधार $b = 12\\text{ cm}$ र लम्ब $p = 5\\text{ cm}$ छ भने पाइथागोरस साध्यबाट कर्ण **$h$ (cm मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "In a right-angled triangle with base $b = 12\\text{ cm}$ and perpendicular $p = 5\\text{ cm}$, find hypotenuse **$h$ (in cm)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 13,
        tolerance: 0,
        explanation: {
          ne: [p("$h = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = \\sqrt{169} = 13\\text{ cm}$।")],
          en: [p("$h = \\sqrt{12^2 + 5^2} = \\sqrt{169} = 13\\text{ cm}$.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-ble-core",
    code: "fnd-ble-t4-ble-science-matter-electricity-solar",
    titleNe: "BLE कक्षा ८ विज्ञान: संयोजकता (Valency), सरल यन्त्र, विद्युत् र सौर्यमण्डल",
    titleEn: "BLE Class 8 Science: Atomic Structure, Valency, Simple Machines, Circuits & Astronomy",
    prefix: "BLE Class 8 Science: Complete Board Kit",
    lessonNe: [
      p(
        "BLE कक्षा ८ विज्ञानमा **तत्त्वको पारमाणविक संरचना (१–२० सम्म)** र **संयोजकता (Valency)** बाट अणुसूत्र बनाउने तरिका (`Criss-cross method`), **सरल यन्त्र (MA, VR, Efficiency)**, **ओहमको नियम ($V = IR$)** र **सौर्यमण्डल** मुख्य परीक्षा खण्ड हुन्।",
      ),
      table(
        ["विज्ञान एकाइ", "मुख्य सूत्र / अवधारणा", "BLE परीक्षा प्रश्न नमुना"],
        [
          [
            "**पारमाणविक संरचना**",
            "प्रोटोन (+), न्यूट्रोन (तटस्थ), इलेक्ट्रोन (-); शेल क्षमता **$2n^2$ (`2, 8, 8, ...`)**",
            "सोडियम (`Z=11`: `2,8,1`) को Valency = **1**; अक्सिजन (`Z=8`: `2,6`) को = **2**",
          ],
          [
            "**सरल यन्त्र**",
            "$MA = \\frac{L}{E}$, $VR = \\frac{\\text{Effort Distance}}{\\text{Load Distance}}$, $\\eta = \\frac{MA}{VR} \\times 100\\%$",
            "घर्षणले गर्दा वास्तविक यन्त्रको $\\eta$ सधैँ **१००% भन्दा कम** हुन्छ!",
          ],
          [
            "**विद्युत् र चुम्बक**",
            "$V = I \\times R$ (ओहमको नियम); श्रेणी (Series) vs समानान्तर (Parallel)",
            "घरेलु वायरिङ **समानान्तर (Parallel)** मा जोडिन्छ ताकी एउटा स्विचले सबै ननिभोस्!",
          ],
          [
            "**खगोलशास्त्र**",
            "१ प्रकाश वर्ष (Light Year) = **दूरीको एकाइ** (समय होइन!)",
            "क्षुद्रग्रह (Asteroids) **मङ्गल र बृहस्पति** बीच घुम्छन्",
          ],
        ],
        "BLE कक्षा ८ विज्ञानका सर्वाधिक महत्त्वपूर्ण सूत्र र अवधारणा",
      ),
    ],
    lessonEn: [
      p(
        "Three core Class 8 Science problem skills:\n1. **Molecular Formula via Valency Criss-Cross:** Swap valencies cleanly! Calcium ($\\text{Ca}^{2+}$) + Chlorine ($\\text{Cl}^{1-}$) → $\\text{CaCl}_2$; Aluminium ($3$) + Oxygen ($2$) → $\\text{Al}_2\\text{O}_3$.\n2. **First, Second & Third Class Levers (`F-L-E = 1-2-3`):** Middle component names the class! **Fulcrum in middle** = Class 1 (scissors, seesaw); **Load in middle** = Class 2 (nutcracker, wheelbarrow); **Effort in middle** = Class 3 (human forearm, forceps, shovel).\n3. **Pressure (`P = F / A`):** Smaller area means **higher pressure** (sharp knife edge cuts cleanly; wide tractor tyres prevent sinking in mud).",
      ),
    ],
    noteNe: [
      p(
        "**उत्तोलक (Lever) को १–२–३ सूत्र:** बीचमा **आलम्ब (Fulcrum)** भए प्रथम वर्ग (कैँची); बीचमा **लोड (Load)** भए द्वितीय वर्ग (सरोता/ह्विल ब्यारो); बीचमा **प्रयास (Effort)** भए तृतीय वर्ग (चिम्टा/बेल्चा)!",
      ),
    ],
    noteEn: [
      p(
        "Mnemonic **`FLE = 123`**: Whichever letter sits in the **MIDDLE** between the other two tells you the Lever Class (`F` middle = 1st, `L` middle = 2nd, `E` middle = 3rd)!",
      ),
    ],
    exampleNe: [
      p(
        "यदि कुनै घिर्नी (Pulley) प्रणालीमा $\\text{Load} = 400\\text{ N}$ उचाल्न $\\text{Effort} = 100\\text{ N}$ चाहिन्छ र $VR = 5$ छ भने **दक्षता (Efficiency)** कति हुन्छ ?",
      ),
      step(1, "$MA = \\frac{L}{E} = \\frac{400}{100} = 4$।"),
      step(2, "$\\eta = \\frac{MA}{VR} \\times 100\\% = \\frac{4}{5} \\times 100\\% = \\mathbf{80\\%}$।"),
    ],
    exampleEn: [
      p("Write the electronic configuration and valency of Magnesium (Atomic No. `Z = 12`)."),
      step(
        1,
        "Shells fill `(2, 8, 2)`. Since `2` valence electrons are easily donated, **Valency = 2** (divalent metal).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एक उत्तोलक (Lever) ले $600\\text{ N}$ तौल उचाल्न $150\\text{ N}$ बल लगाउँछ भने सो यन्त्रको **यान्त्रिक फाइदा (Mechanical Advantage)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If a simple machine lifts a $600\\text{ N}$ load using an effort of $150\\text{ N}$, calculate its **Mechanical Advantage (MA)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 4,
        tolerance: 0,
        explanation: {
          ne: [p("$MA = \\frac{\\text{Load}}{\\text{Effort}} = \\frac{600}{150} = 4$।")],
          en: [p("$MA = 600 / 150 = 4$.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-ble-core",
    code: "fnd-ble-t5-ble-english-nepali-grammar-essentials",
    titleNe: "BLE कक्षा ८ अंग्रेजी र नेपाली व्याकरण सार: Articles, Tenses, शब्दवर्ग र उक्ति",
    titleEn: "BLE Class 8 Bilingual Grammar Capsule: English Tenses/Articles & Nepali Vyakaran",
    prefix: "BLE Class 8 Grammar: English & Nepali",
    lessonNe: [
      p(
        "BLE परीक्षामा अंग्रेजी र नेपाली दुवै भाषामा उच्च अंक सुरक्षित गर्न व्याकरणका **८ अनिवार्य नियमहरू** एउटै पानामा अभ्यास गरौँ:",
      ),
      table(
        ["भाषा / व्याकरण खण्ड", "नियम सार", "परीक्षा उदाहरण"],
        [
          [
            "English: **Articles (`a/an/the`)**",
            "`an` = स्वर ध्वनि (`an honest boy, an umbrella`); `the` = अद्वितीय/नदी/महासागर",
            "**a** European guest; **the** Narayani river; **∅** Mount Everest",
          ],
          [
            "English: **Tense Markers**",
            "`always/daily` → `V1/V5`; `now/look!` → `is/are + V-ing`; `yesterday/ago` → `V2`",
            "Look! It **is raining** outside. / She **won** yesterday.",
          ],
          [
            "English: **Question Tags**",
            "सकारात्मक वाक्य → नकारात्मक Tag (`didn't he?`); `Let's` → `shall we?`",
            "Nobody called, **did they?** / I am right, **aren't I?**",
          ],
          [
            "नेपाली: **शब्दनिर्माण (उपसर्ग/प्रत्यय)**",
            "अगाडि **उपसर्ग** (`अ+ज्ञान`), पछाडि **प्रत्यय** (`पढ्+आइ`)",
            "`समाज + इक = **सामाजिक**` (आदि वृद्धि नियम!)",
          ],
          [
            "नेपाली: **काल र करण–अकरण**",
            "`गर्दै छ` = अपूर्ण वर्तमान; `गर्छ → गर्दैन`; `छ → छैन`",
            "सबै आए → **कोही पनि आएनन्**।",
          ],
        ],
        "BLE कक्षा ८ अंग्रेजी र नेपाली व्याकरण द्रुत समीक्षा तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Pair both Class 8 board writing sections efficiently:\n- **English Guided Writing:** Leave clear margin headings on **Formal Letters** (to Principal/Ward Office), **Paragraphs** (Topic sentence + 3 supporting lines + wrap-up), and **Story Outlines** (Write in **Simple Past**, give a clear Title & Moral at bottom!).\n- **Nepali संक्षेपीकरण & अनुच्छेद लेखन:** Keep précises strictly at **1/3rd length** in one paragraph and double-check **पदयोग (`घरभित्र`) vs पदवियोग (`म पनि`)**!",
      ),
    ],
    noteNe: [
      p(
        "**सधैँ याद राख्ने नियम:** अंग्रेजी कथा लेख्दा (**Story Writing from Outlines**) जहिले पनि **Past Tense (`V2 / was / were`)** मा लेखी शीर्षक र सन्देश (`Moral`) नबिर्सनुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Bilingual cross-check: English **`Either A or B`** agrees with the **nearest** noun; Nepali **`छ` / `छैन`** vs **`हो` / `होइन`** keeps existence distinct from definition!",
      ),
    ],
    exampleNe: [
      p("BLE नमुना सुधार्नुहोस्: (१) *He saw **an** one-eyed dog.* (२) *मेरो दिदी घर भित्र बसिन्।*"),
      step(1, "(१) `one` को उच्चारण `'व'` व्यञ्जन ध्वनि भएकाले **`a one-eyed dog`**।"),
      step(2, "(२) स्त्रीलिङ्ग सङ्गति र नामयोगी जोडी: **`मेरी दिदी घरभित्र बसिन्।`**"),
    ],
    exampleEn: [
      p("Add Tag: *Children rarely watch news on TV, ______?*"),
      step(1, "`rarely` is negative in meaning → positive plural tag: **do they?**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "BLE अंग्रेजी व्याकरणअनुसार सही वाक्य छान्नुहोस्: *Wait! The school bus ______ at the gate right now, and Maya ______ to school by cycle yesterday.*",
        ),
      ],
      en: [
        p(
          "Choose the exact tense pair: *Look! The bus ______ at the gate right now, while Maya ______ here an hour ago.*",
        ),
      ],
      options: [
        opt("a", "waits / comes", "waits / comes"),
        opt("b", "is waiting / came", "is waiting / came"),
        opt("c", "was waiting / has come", "was waiting / has come"),
        opt("d", "waited / is coming", "waited / is coming"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'Look!' र 'right now' ले वर्तमान अपूर्ण र 'an hour ago' ले भूतकाल माग्छ।",
            en: "'Look! ... right now' takes Present Continuous and 'ago' takes Simple Past.",
          },
          c: { ne: "'right now' सँग 'was' भूतकाल मिल्दैन।", en: "'was' clashes with 'right now'." },
          d: { ne: "दुवै काल उल्टो छन्।", en: "Tenses are reversed." },
        }),
        explanation: {
          ne: [
            p(
              "`Look! / right now` सँग Present Continuous (**`is waiting`**) र `an hour ago` सँग Simple Past (**`came`**) आउँछ।",
            ),
          ],
          en: [
            p(
              "`Look! ... right now` requires **`is waiting`**; finished time `an hour ago` requires **`came`**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "fnd-ble-core",
    code: "fnd-ble-t6-ble-social-nepal-constitution-history",
    titleNe: "BLE कक्षा ८ सामाजिक: नेपालका ७ प्रदेश, भौगोलिक विविधता र संविधानका मौलिक हक",
    titleEn: "BLE Class 8 Social Studies: Nepal's 7 Provinces, Geography & Fundamental Rights",
    prefix: "BLE Class 8 Social: Provinces & Civics",
    lessonNe: [
      p(
        "BLE कक्षा ८ सामाजिक अध्ययनमा **नेपालको संघीय संरचना (७ प्रदेश र ७७ जिल्ला)**, **२०७२ को संविधानका मुख्य मौलिक हक (धारा १६–४६)**, **नेपालको नक्सा ज्ञान**, र **ऐतिहासिक प्रवर्तन (पृथ्वीनारायण शाहको एकीकरण, २००७ को प्रजातन्त्र, २०७२ को संविधान)** मुख्य विषय हुन्।",
      ),
      table(
        ["प्रदेश नं. र नाम", "प्रदेश राजधानी", "विशेष भौगोलिक/सांस्कृतिक पहिचान"],
        [
          ["१. कोशी प्रदेश", "विराटनगर", "**सगरमाथा**, कञ्चनजङ्घा, चिया र कोशी टप्पु"],
          ["२. मधेस प्रदेश", "जनकपुरधाम", "जानकी मन्दिर र समथर अन्नभण्डार तराई (८ जिल्लामात्र!)"],
          ["३. बागमती प्रदेश", "हेटौँडा", "काठमाडौँ उपत्यका, लाङटाङ र गौरिशङ्कर"],
          ["४. गण्डकी प्रदेश", "पोखरा", "अन्नपूर्ण, मुक्तिनाथ, फेवाताल र मनकामना"],
          ["५. लुम्बिनी प्रदेश", "राप्ती उपत्यका (देउखुरी)", "**लुम्बिनी (बुद्ध जन्मस्थल)** र रामापिथेकस (तिनाउ)"],
          ["६. कर्णाली प्रदेश", "वीरेन्द्रनगर (सुर्खेत)", "**क्षेत्रफलमा सबैभन्दा ठूलो**, रारा ताल र शे-फोक्सुन्डो"],
          ["७. सुदूरपश्चिम प्रदेश", "गोदावरी (कैलाली)", "खप्तड, अपि हिमाल र शुक्लाफाँटा"],
        ],
        "नेपालका ७ प्रदेश, राजधानी र प्रमुख आकर्षण",
      ),
    ],
    lessonEn: [
      p(
        "Memorize key BLE Constitution & History anchors:\n- **Constitution of Nepal 2072 (BS):** Promulgated on **Ashwin 3, 2072**; guarantees **31 Fundamental Rights** (Part 3, Articles 16–46) including Right to Dignity (Art. 16), Freedom (Art. 17), Free Basic Education (Art. 31), Clean Environment (Art. 30), and Child/Women Rights.\n- **Geographic Extremes:** Largest Province = **Karnali**; Smallest Province = **Madhesh** (only Terai province, 8 districts); Lowest elevation in Nepal = **Mukhiyapatti Musaharniya (Dhanusha, 59 m)**; Highest peak = **Mt. Everest (8,848.86 m)**.",
      ),
    ],
    noteNe: [
      p(
        "**BLE नक्सा र मिति ट्रिक:** क्षेत्रफलमा सबैभन्दा ठूलो प्रदेश **कर्णाली** र सबैभन्दा सानो प्रदेश **मधेस (तर जनसंख्या र घनत्व उच्च!)** — अनि नेपालको **संविधान दिवस असोज ३ गते** मनाइन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Map orientation tip: Walking West to East across Nepal's provinces crosses **Sudurpashchim → Karnali → Lumbini → Gandaki → Bagmati → Madhesh → Koshi**!",
      ),
    ],
    exampleNe: [
      p("नेपालका ७ प्रदेशमध्ये कुन प्रदेश **तल्लो हिमाल वा पहाड बिना केवल तराईका ८ जिल्ला** मात्र समेटेर बनेको छ ?"),
      step(1, "**मधेस प्रदेश** (राजधानी: जनकपुरधाम) — पर्सादेखि सप्तरीसम्म ८ तराई जिल्लामात्र भएको प्रदेश हो।"),
    ],
    exampleEn: [
      p(
        "Which Article range in Nepal's 2072 Constitution guarantees Fundamental Rights including Right to Education?",
      ),
      step(
        1,
        "**Part 3, Articles 16 to 46** (31 Fundamental Rights; Article 31 guarantees compulsory free basic education up to Grade 8 and free secondary education).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नेपालका ७ प्रदेशमध्ये **क्षेत्रफलका आधारमा सबैभन्दा ठूलो प्रदेश** र त्यसको **राजधानी** कुन हो ?")],
      en: [p("Which is Nepal's **largest province by land area**, and what is its provincial capital?")],
      options: [
        opt("a", "बागमती प्रदेश — हेटौँडा", "Bagmati — Hetauda"),
        opt("b", "कर्णाली प्रदेश — वीरेन्द्रनगर (सुर्खेत)", "Karnali — Birendranagar (Surkhet)"),
        opt("c", "कोशी प्रदेश — विराटनगर", "Koshi — Biratnagar"),
        opt("d", "लुम्बिनी प्रदेश — देउखुरी", "Lumbini — Deukhuri"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "बागमती जनसंख्यामा ठूलो हो, क्षेत्रफलमा कर्णाली हो।",
            en: "Bagmati leads in population, not land area.",
          },
          c: { ne: "कोशी क्षेत्रफलमा दोस्रो/तेस्रोमा पर्छ।", en: "Koshi is smaller in area than Karnali." },
          d: { ne: "लुम्बिनी क्षेत्रफलमा चौथो वरपर पर्छ।", en: "Lumbini is smaller in land area." },
        }),
        explanation: {
          ne: [
            p(
              "रारा र फोक्सुन्डो समेटेको **कर्णाली प्रदेश** क्षेत्रफलमा सबैभन्दा ठूलो प्रदेश हो, जसको राजधानी **वीरेन्द्रनगर** हो।",
            ),
          ],
          en: [
            p("**Karnali Province** spans the largest area in Nepal with **Birendranagar** as its capital."),
          ],
        },
      },
    },
  },
];

/**
 * Wave 7 Expansion (Part B) — 4 Workplace Digital, Cyber Safety & AI Literacy topics
 * under `programming-digital-skills` (`prog-office-core`).
 */
export const WAVE7_OFFICE_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "prog-office-core",
    code: "prog-off-t3-ms-word-powerpoint-formatting",
    titleNe: "MS Word व्यावसायिक डकुमेन्ट, नेपाली युनिकोड टाइप र PowerPoint स्लाइड डिजाइन",
    titleEn: "MS Word Professional Layout, Nepali Unicode Typing & PowerPoint Design",
    prefix: "Digital Skills 3: Word, Unicode & Slides",
    lessonNe: [
      p(
        "सरकारी निवेदन, प्रतिवेदन र विद्यालय परियोजना सफा बनाउन **MS Word** मा `Styles` (Heading 1/2 → स्वचालित Table of Contents), `Page Break` (`Ctrl+Enter`), **नेपाली युनिकोड (Traditional/Romanized)** र **PowerPoint** प्रस्तुतीकरणका नियम सिक्नु अत्यावश्यक छ।",
      ),
      table(
        ["उपकरण / सीप", "गलत बानी (छोड्नुहोस्)", "व्यावसायिक सही तरिका"],
        [
          ["**नयाँ पृष्ठ सुरु गर्ने**", "बारम्बार `Enter` थिचेर तल सार्ने", "**`Ctrl + Enter` (Page Break)** प्रयोग गर्ने"],
          [
            "**नेपाली डिजिटल टाइप**",
            "केवल Preeti फन्ट मात्र (फोन/वेबमा टुट्छ!)",
            "**नेपाली Unicode (युनिकोड)** — सबै ब्राउजर र मोबाइलमा स्पष्ट देखिने!",
          ],
          [
            "**Table of Contents**",
            "पेज नं. हातले टाइप गर्ने (पछि मिल्दैन)",
            "**Heading 1 / 2 Styles → References → Table of Contents**",
          ],
          [
            "**PowerPoint स्लाइड**",
            "एउटै स्लाइडमा पूरा अनुच्छेद थुपार्ने",
            "**६×६ नियम**: अधिकतम ६ बुँदा × ६ शब्द, उच्च कन्ट्रास्ट फन्ट (२४+ pt)",
          ],
        ],
        "MS Word र PowerPoint मा व्यावसायिक दक्षता तुलना",
      ),
    ],
    lessonEn: [
      p(
        "Make any school report, CV, or office proposal look publication-grade:\n1. **Use Styles + Auto Table of Contents** rather than manual bolding/font-size hacks — editing pages updates TOC numbers in one click.\n2. **Prefer Nepali Unicode over legacy Preeti** whenever files go to websites, PDF search, email, or mobile apps (Preeti turns into scrambled gibberish without the local font file installed!).\n3. **PowerPoint 6×6 & Visual Rule:** Present crisp bullet anchors & clean charts on screen, never read dense paragraphs off the projector!",
      ),
    ],
    noteNe: [
      p(
        "**उच्च सर्टकट र युनिकोड टिप्स:** `Ctrl + Shift + V` ले बाहिरी वेबसाइटको नराम्रो फर्म्याट नतानी **सादा टेक्स्ट (Paste Without Formatting)** पेस्ट गर्छ; र सरकारी/वेब पोर्टलका लागि सधैँ **Nepali Unicode** प्रयोग गर्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Shortcut booster: **`Ctrl + S`** (Save), **`Ctrl + F`** (Find), **`Ctrl + H`** (Find & Replace), **`Ctrl + Enter`** (Page Break), and **`F5`** (Start Slide Show).",
      ),
    ],
    exampleNe: [
      p(
        "यदि तपाईंले ५०-पृष्ठको थेसिसमा अध्याय १ पछि २ पृष्ठ थप्नुभयो र पृष्ठ नं. आफैँ अपडेट होस् भन्ने चाहनुहुन्छ भने कुन सुविधा प्रयोग गर्नुपर्छ ?",
      ),
      step(
        1,
        "शीर्षकमा **Heading Styles** लगाई `References → Automatic Table of Contents` राखेमा `Update Field` क्लिक गर्ने बित्तिकै सबै पेज नं. आफैँ मिल्छन्!",
      ),
    ],
    exampleEn: [
      p(
        "Why does a Preeti-typed Nepali document often turn into unreadable English characters (`sf7df8f}+`) on someone else's phone?",
      ),
      step(
        1,
        "Preeti is an **ASCII legacy font** requiring the `.ttf` file installed locally, whereas **Nepali Unicode** uses universal UTF-8 code points readable everywhere!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "नेपाली भाषामा तयार पारिएको दस्तावेज मोबाइल, वेबसाइट र गुगल सर्च सबैतिर एउटै शुद्ध अक्षरमा नटुटिकन देखियोस् भन्न कुन टाइपिङ प्रणाली प्रयोग गर्नुपर्छ ?",
        ),
      ],
      en: [
        p(
          "Which Nepali text encoding standard ensures letters display accurately across smartphones, browsers, and search engines without missing font files?",
        ),
      ],
      options: [
        opt("a", "Preeti ASCII फन्ट मात्र", "Legacy Preeti ASCII font only"),
        opt("b", "Kantipur फन्ट मात्र", "Kantipur legacy font"),
        opt("c", "नेपाली युनिकोड (Nepali Unicode UTF-8)", "Nepali Unicode (UTF-8)"),
        opt("d", "केवल छवि/स्क्रिनसट", "Raw unsearchable screenshots only"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "Preeti फन्ट नभएका उपकरणमा अक्षर टुट्छन्।",
            en: "Legacy Preeti renders gibberish unless installed locally.",
          },
          b: {
            ne: "Kantipur पनि यन्त्र-निर्भर लेगेसी फन्ट हो।",
            en: "Kantipur is also a non-standard legacy encoding.",
          },
          d: { ne: "स्क्रिनसटमा शब्द खोज्न वा कपि गर्न मिल्दैन।", en: "Images are not searchable text." },
        }),
        explanation: {
          ne: [p("**नेपाली युनिकोड (UTF-8)** विश्वव्यापी मानक भएकाले सबै फोन, ब्राउजर र सफ्टवेयरमा एकरूप देखिन्छ।")],
          en: [
            p(
              "**Nepali Unicode (UTF-8)** maps Devanagari characters universally across all OSes, mobile phones, and search engines.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "prog-office-core",
    code: "prog-off-t4-google-workspace-docs-sheets-drive",
    titleNe: "Google Docs, Sheets र Drive: क्लाउड सहकार्य, सेयरिङ अनुमति र स्वचालित ब्याकअप",
    titleEn: "Google Workspace (Docs, Sheets & Drive): Real-Time Collaboration & Permissions",
    prefix: "Digital Skills 4: Cloud & Google Workspace",
    lessonNe: [
      p(
        "पेनड्राइभ हराउने वा बत्ती जाँदा फाइल उड्ने समस्याबाट सदाका लागि मुक्त हुन **Google Drive, Docs र Sheets** ले **वास्तविक समयमा स्वतः सेभ (Auto-Save)** र एकै फाइलमा धेरै साथी/शिक्षकसँग सँगै काम गर्ने (**Real-Time Collaboration**) सुविधा दिन्छ।",
      ),
      table(
        ["Drive Sharing स्तर", "प्राप्तकर्ताले के गर्न सक्छ ?", "कति बेला छान्ने ?"],
        [
          [
            "**Viewer** (हेर्ने मात्र)",
            "पढ्न/हेर्न सक्छ, सम्पादन वा मेटाउन सक्दैन",
            "सार्वजनिक नोट्स, परीक्षा तालिका वा अन्तिम प्रतिवेदन पठाउँदा",
          ],
          [
            "**Commenter** (सुझाव मात्र)",
            "टिप्पणी लेख्न र Suggest गर्न सक्छ, मूल पाठ बिग्रँदैन",
            "शिक्षक वा सिनियरबाट प्रुफ-रिड/सुझाव लिँदा",
          ],
          [
            "**Editor** (सम्पादन गर्ने)",
            "सीधा पाठ/डाटा थप्ने, सच्याउने वा हटाउने",
            "समूह प्रोजेक्टमा विश्वस्त सहकर्मीसँग मात्र!",
          ],
        ],
        "Google Drive सेयरिङ अनुमतिको सुरक्षित छनोट",
      ),
    ],
    lessonEn: [
      p(
        "Power habits for Cloud Study & Office Teamwork:\n1. **Version History (`File → Version history`):** Never create `Final_v1`, `Final_v2_REAL`, `Final_v3_NEW.docx`! Keep **one living Google Doc** and inspect/restore any past snapshot anytime.\n2. **Suggesting Mode vs Editing:** Switch to **Suggesting Mode** when reviewing someone's essay so edits show cleanly as reversible suggestions.\n3. **`3-2-1` Backup Discipline:** Keep critical thesis/certificates in **3 copies** across **2 media** (Laptop + Cloud Drive), protecting against device theft or hardware failure.",
      ),
    ],
    noteNe: [
      p(
        "**गोपनीयता सावधानी:** अनलाइन फाराम वा सेयर गर्दा **`Anyone with the link → Editor`** कहिल्यै नखोल्नुहोस् — जो कोहीले फाइल मेटाउन सक्छ! सार्वजनिक लिंक सधैँ **`Viewer`** मात्र राख्नुहोस्।",
      ),
    ],
    noteEn: [
      p(
        "Google Sheets edge: Functions like `=IMPORTRANGE(...)` and live Google Form links auto-populate survey spreadsheets in real time without manual copy-paste!",
      ),
    ],
    exampleNe: [
      p(
        "कुनै विद्यार्थीले आफ्नो प्रोजेक्ट ड्राफ्ट शिक्षकलाई जाँच्न पठाउँदा शिक्षकले मूल पाठ सिधै नमेटी सच्याउने सुझावमात्र लेख्न सकून् भन्न कुन अनुमति दिनुपर्छ ?",
      ),
      step(
        1,
        "**Commenter** अनुमति — यसले शिक्षकलाई `Comment` र `Suggest edits` गर्ने अधिकार दिन्छ तर विद्यार्थीको स्वीकृति बिना मूल फाइल बदलिँदैन।",
      ),
    ],
    exampleEn: [
      p(
        "Suppose an accidental paragraph deletion happened 20 minutes ago in Google Docs and Ctrl+Z isn't enough. How do you recover it?",
      ),
      step(
        1,
        "Open **`File → Version history → See version history`** (`Ctrl+Alt+Shift+H`), select the timestamp before deletion, and click **Restore this version**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "सार्वजनिक वेबसाइट वा विद्यार्थी समूहमा नोट्स लिंक सेयर गर्दा कसैले पनि मूल डकुमेन्ट बिगार्न वा मेटाउन नसकोस् भन्न Google Drive मा कुन **Link Permission** राख्नुपर्छ ?",
        ),
      ],
      en: [
        p(
          "When sharing read-only study material broadly via a public link, which Google Drive role prevents accidental edits or deletion?",
        ),
      ],
      options: [
        opt("a", "Editor", "Editor"),
        opt("b", "Owner", "Owner"),
        opt("c", "Viewer", "Viewer"),
        opt("d", "Co-Administrator", "Co-Administrator"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "Editor ले सामग्री मेटाउन वा बदल्न सक्छ।", en: "Editors can alter or erase document content." },
          b: { ne: "Owner ले स्वामित्व नै हस्तान्तरण गर्छ।", en: "Owner holds total administrative control." },
          d: { ne: "लिंक सेयरिङमा यो भूमिका हुँदैन।", en: "Not a valid Drive link role." },
        }),
        explanation: {
          ne: [p("**Viewer** अनुमतिले पढ्न र हेर्न मात्र दिन्छ, कुनै सम्पादन वा मेटाउने अधिकार दिँदैन।")],
          en: [p("**Viewer** grants read-only access safely to public audiences.")],
        },
      },
    },
  },
  {
    parentCode: "prog-office-core",
    code: "prog-off-t5-cyber-safety-scams-2fa-nepal",
    titleNe: "साइबर सुरक्षा (नेपाल सन्दर्भ): OTP/QR ठगी, Phishing, बलियो पासवर्ड र 2FA",
    titleEn: "Cyber Safety in Nepal: OTP / QR Fraud, Phishing Detection, Password Hygiene & 2FA",
    prefix: "Digital Skills 5: Cyber Safety & Anti-Scam",
    lessonNe: [
      p(
        "नेपालमा डिजिटल वालेट (eSewa, Khalti), मोबाइल बैङ्किङ र सामाजिक सञ्जालको प्रयोग बढेसँगै **OTP ठगी, नक्कली लटरी/पार्सल म्यासेज, Phishing लिंक र QR स्क्यान ठगी** तीव्र बनेका छन्। प्राविधिक सुरक्षाका आधारभूत नियम जाने १००% ठगीबाट बच्न सकिन्छ!",
      ),
      table(
        ["ठगी / जोखिम तरिका", "ठगहरूले के भन्छन् / गर्छन् ?", "सुरक्षित बच्ने ठोस नियम"],
        [
          [
            "**OTP र PIN ठगी**",
            "'तपाईंलाई पुरस्कार पर्‍यो / खाता नवीकरण गर्न ६-अंकीय OTP भन्नुहोस्!'",
            "**कुनै बैंक, eSewa वा प्रहरीले कहिल्यै OTP वा MPIN माग्दैन!**",
          ],
          [
            "**QR Code स्क्यान जाल**",
            "'तपाईंको खातामा पैसा पठाउन यो QR स्क्यान गरी PIN हान्नुहोस्!'",
            "**पैसा पाउन QR स्क्यान वा PIN कहिल्यै चाहिँदैन** — QR ले सधैँ खाताबाट पैसा **पठाउँछ** मात्र!",
          ],
          [
            "**Phishing नक्कली लिंक**",
            "नक्कली URL (`faceb00k-login.xyz`) मा पासवर्ड माग्ने",
            "सधैँ ठेगाना बार (`https://` र **ठ्याक्कै डोमेन हिज्जे**) जाँच्नुहोस्",
          ],
          [
            "**2FA र Password**",
            "सबै खातामा एउटै कमजोर पासवर्ड (`123456` / जन्ममिति)",
            "हरेक मुख्य खातामा **Passphrase + Two-Factor Authentication (2FA App)**",
          ],
        ],
        "नेपालमा अनलाइन वित्तीय ठगी र एकाउन्ट ह्याकिङबाट बच्ने सुरक्षा कवच",
      ),
    ],
    lessonEn: [
      p(
        "Remember these non-negotiable digital safety laws:\n1. **QR Code Rule:** Scanning a merchant/person's QR and entering your PIN **ONLY SENDS money OUT** — receiving money into your wallet or bank NEVER requires scanning someone's QR or entering your MPIN/OTP!\n2. **Three Pillars of Account Security:** Unique **12+ character Passphrases** (not recycled across Facebook, Gmail, and Banking) + **Authenticator App 2FA** + cautious clicking on shortened/unknown links.\n3. **If Hacked or Scammed in Nepal:** Freeze wallet/bank immediately via helpline, change Gmail password first, capture screenshots, and report to **Nepal Police Cyber Bureau**.",
      ),
    ],
    noteNe: [
      p(
        "**सुनौलो नियम:** तपाईंको फोनमा आएको **OTP (One-Time Password)** घरको ताल्चाको साँचो जस्तै हो — पैसा लिन होइन, खाताभित्र पस्ने अनुमति हो! कसैलाई — साथी वा 'बैंक कर्मचारी' लाई — **कहिल्यै OTP नदिनुहोस्!**",
      ),
    ],
    noteEn: [
      p(
        "Verification reflex: Before typing credentials, inspect the domain from **right to left** (`login.ebanking.com.evil.net` belongs to `evil.net`, NOT the real bank!).",
      ),
    ],
    exampleNe: [
      p(
        "अनलाइन पसलमा सामान बेच्दा खरिदकर्ताले 'म पैसा पठाइदिन्छु, तपाईंले यो QR कोड स्क्यान गरी आफ्नो eSewa/Bank PIN हाल्नुस्' भन्यो भने तपाईंले के बुझ्नुपर्छ ?",
      ),
      step(
        1,
        "यो **१००% ठगी (QR Fraud)** हो! पैसा **पाउन** केवल तपाईंको फोन नम्बर वा **तपाईंको** QR कोड पठाए पुग्छ — अर्काको QR मा PIN हाले पैसा तपाईंको खाताबाट **काटिन्छ**!",
      ),
    ],
    exampleEn: [
      p(
        "Compare `12345678` vs `Momo!Gorkha@2082` as passwords, and why SMS OTP is weaker than Authenticator 2FA.",
      ),
      step(
        1,
        "Long mixed passphrases defeat brute-force cracking easily; Authenticator App 2FA (`TOTP`) stays offline on your phone even if SIM-swapping occurs.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "अपरिचित व्यक्तिले तपाईंलाई 'लटरीको रु. ५०,००० तपाईंको बैंक/वालेटमा पठाउन तलको QR स्क्यान गरी MPIN हान्नुहोस्' भन्यो भने वास्तविकता के हो ?",
        ),
      ],
      en: [
        p(
          "If a stranger tells you to scan THEIR QR code and enter your wallet MPIN in order to *receive* NPR 50,000, what happens if you obey?",
        ),
      ],
      options: [
        opt("a", "तपाईंको खातामा तुरुन्तै रु. ५०,००० जम्मा हुन्छ", "You instantly receive NPR 50,000"),
        opt(
          "b",
          "यो ठगी हो — QR स्क्यान र PIN ले तपाईंको आफ्नै खाताबाट पैसा काटेर ठगलाई पठाउँछ",
          "It is a scam — scanning their QR and entering MPIN sends YOUR money out to them",
        ),
        opt("c", "खाता भेरिफाई भएर ब्याज बढ्छ", "It verifies KYC and raises interest"),
        opt("d", "केवल सन्देशमात्र आउँछ, पैसामा असर पर्दैन", "Only sends a harmless receipt"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "पैसा प्राप्त गर्न कहिल्यै पिन/QR स्क्यान गर्नुपर्दैन।",
            en: "Receiving money never requires entering your MPIN on someone else's QR.",
          },
          c: { ne: "कुनै बैंक वा वालेटले यसरी KYC गर्दैन।", en: "No legitimate KYC works via QR payments." },
          d: { ne: "तुरुन्तै रकम भुक्तानी ट्रान्जेक्सन पूरा हुन्छ।", en: "MPIN authorizes real financial transfer." },
        }),
        explanation: {
          ne: [
            p(
              "**पैसा पाउन कहिल्यै PIN वा अर्काको QR स्क्यान चाहिँदैन** — त्यसो गर्दा तपाईंको खाताबाट रकम ठगको खातामा स्थानान्तरण हुन्छ।",
            ),
          ],
          en: [
            p(
              "Entering MPIN after scanning a QR **authorizes an outgoing payment**, draining your balance to the fraudster.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "prog-office-core",
    code: "prog-off-t6-ai-literacy-smart-prompting-learning",
    titleNe: "AI साक्षरता (AI Literacy): स्मार्ट Prompt लेखन, तथ्य जाँच र नैतिक अध्ययन",
    titleEn: "AI Literacy for Students: Effective Prompting, Fact-Checking Hallucinations & Ethics",
    prefix: "Digital Skills 6: AI Literacy & Prompting",
    lessonNe: [
      p(
        "आधुनिक युगमा ChatGPT, Gemini वा Claude जस्ता **Generative AI** उपकरणहरू सही ढङ्गले प्रयोग गरे उत्कृष्ट निजी शिक्षक बन्न सक्छन्; तर अन्धाधुन्ध कपि गरे सिकाइ र परीक्षा दुवै बिग्रन्छ। AI बाट उच्च गुणस्तरको सहयोग लिन **CLEAR / CRISP Prompt** र **तथ्य सत्यापन (Verification)** जान्नुपर्छ।",
      ),
      table(
        ["AI प्रयोग पक्ष", "कमजोर / हानिकारक तरिका", "स्मार्ट विद्यार्थी रणनीति"],
        [
          [
            "**Prompt लेखन**",
            "'Photosynthesis बताऊ' (अस्पष्ट)",
            "**भूमिका + स्तर + सन्दर्भ + ढाँचा**: 'नेपाल कक्षा १० स्तरमा *Photosynthesis* तालिकासहित सरल नेपाली र अंग्रेजीमा बुझाऊ र १ अभ्यास प्रश्न सोध।'",
          ],
          [
            "**तथ्य जाँच (Hallucination)**",
            "AI ले दिएको हरेक मिति, ऐन वा सूत्र आँखा चिम्लेर पत्याउनु",
            "ऐन, संविधान धारा, गणितीय गणना र नेपालका तथ्य **पाठ्यपुस्तक/आधिकारिक स्रोतबाट पुन: जाँच्ने**!",
          ],
          [
            "**नैतिकता र सिकाइ**",
            "गृहकार्य वा निबन्ध जस्ताको तस्तै Copy-Paste गर्ने (**AI Slop**)",
            "AI बाट बुँदा र आलोचनात्मक प्रतिक्रिया (**Feedback**) लिई **आफ्नै शब्द र सोचमा** लेख्ने!",
          ],
        ],
        "विद्यार्थी र पेसाकर्मीका लागि जिम्मेवार AI उपयोग नीति",
      ),
    ],
    lessonEn: [
      p(
        "Understand how Large Language Models actually work: they predict plausible next words from patterns—not a guaranteed database of truth! Therefore:\n1. **Why 'Hallucinations' Happen:** AI may confidently invent a fake Nepal Act section number, wrong historical date, or broken algebraic step if unverified.\n2. **High-Leverage Prompt Formula (`Role + Task + Level + Format + Constraint`):** Tell AI *not to just give the final answer*, ask it to **guide you step-by-step or quiz your weak spots**.\n3. **Privacy Rule:** NEVER paste your **Citizenship number, Bank details, Exam passwords, or private health records** into public AI chats!",
      ),
    ],
    noteNe: [
      p(
        "**मौलिक सिकाइ नियम:** परीक्षा हलमा AI हुँदैन — त्यसैले **'मलाई उत्तर होइन, सूत्र र पहिलो चरणको हिन्ट मात्र देऊ, मेरो प्रयास पछि जाँचिदेऊ'** भनी माग्दा वास्तविक परीक्षा क्षमता १० गुणा बढ्छ!",
      ),
    ],
    noteEn: [
      p(
        "Verification habit: Never trust an AI legal citation, medical dosage, or calculated final number without running an **independent verification check**!",
      ),
    ],
    exampleNe: [
      p(
        "कुनै विद्यार्थीले आफ्नो अंग्रेजी निबन्ध AI बाट जस्ताको तस्तै लेख्न लगाउनुको सट्टा **असली भाषा कौशल बढाउने स्मार्ट Prompt** कसरी लेख्नुपर्छ ?",
      ),
      step(
        1,
        "*'यहाँ मैले आफैँ लेखेको १५० शब्दको निबन्ध छ। मेरो मूल शैली नबदली केवल व्याकरण र वाक्य संरचनाका ३ मुख्य गल्ती औँल्याऊ र किन गल्ती भयो बुझाइदेऊ।'*",
      ),
    ],
    exampleEn: [
      p(
        "Why should you never submit personal Citizenship, Passport, or Banking PDFs into unapproved public AI chatbots?",
      ),
      step(
        1,
        "Uploaded chats may be logged, retained on external servers, or used for model telemetry—creating severe identity-theft and privacy risks.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "अध्ययनमा Generative AI प्रयोग गर्दा **AI Hallucination (गलत तर विश्वस्त देखिने उत्तर)** बाट जोगिने र वास्तविक सिकाइ बढाउने सर्वोत्तम तरिका कुन हो ?",
        ),
      ],
      en: [
        p(
          "What is the smartest way for students to avoid **AI hallucinations** while actually improving exam performance?",
        ),
      ],
      options: [
        opt(
          "a",
          "AI ले दिएका सबै मिति र निबन्ध बिना जाँच हुबहु सार्ने",
          "Copy-paste all dates and essays blindly without checking",
        ),
        opt(
          "b",
          "आधिकारिक स्रोत/पाठ्यपुस्तकबाट तथ्य प्रमाणित गर्ने र AI लाई चरणबद्ध व्याख्या/प्रश्नोत्तरका लागि प्रयोग गर्ने",
          "Cross-verify facts against textbooks/official sources and use AI for step-by-step tutoring and quizzes",
        ),
        opt(
          "c",
          "आफ्नो नागरिकता र बैंक पासवर्ड समेत AI मा अपलोड गर्ने",
          "Upload citizenship ID and bank passwords for context",
        ),
        opt("d", "गणितका गणना कहिल्यै जाँच नगरी पत्याउने", "Trust all arithmetic blindly"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "यस्तो नक्कलले गल्ती फैलाउँछ र आफ्नै सोच क्षमता घट्छ।",
            en: "Blind copy-paste propagates errors and undermines learning.",
          },
          c: {
            ne: "संवेदनशील व्यक्तिगत/वित्तीय विवरण पब्लिक AI मा हाल्नु खतरनाक हुन्छ।",
            en: "Uploading IDs or passwords violates privacy critically.",
          },
          d: {
            ne: "LLMs ले कहिलेकाहीँ गुणन/समीकरणमा गल्ती गर्न सक्छन्।",
            en: "Text models still make calculation slips.",
          },
        }),
        explanation: {
          ne: [
            p(
              "तथ्य **आधिकारिक स्रोतबाट जाँच्ने** र AI लाई **मार्गदर्शक/अभ्यास शिक्षक** का रूपमा उपयोग गर्नु नै स्मार्ट AI साक्षरता हो।",
            ),
          ],
          en: [
            p(
              "**Independent fact verification** combined with active step-by-step tutoring makes AI genuinely effective.",
            ),
          ],
        },
      },
    },
  },
];

/**
 * Wave 7 Expansion (Part C) — 8 High-Search IOE/CEE/CMAT & Nepal Practical Life Skills topics
 * under `nepal-entrance-loksewa` (`ent-ioe-cee-core` x4 & `ent-life-core` x4).
 */
export const WAVE7_ENTRANCE_LIFE_TOPICS: readonly DigitalTopicSpec[] = [
  // ── IOE / CEE / CMAT Entrances (4 topics under ent-ioe-cee-core) ───────────
  {
    parentCode: "ent-ioe-cee-core",
    code: "ent-ioe-t4-ioe-physics-chemistry-high-yield",
    titleNe: "IOE इन्जिनियरिङ प्रवेश: Physics (यान्त्रिकी/प्रकाश/विद्युत्) र Chemistry सर्टकट सूत्रहरू",
    titleEn: "IOE Engineering Entrance High-Yield: Physics & Chemistry Numerical Shortcuts",
    prefix: "IOE Entrance: Physics & Chemistry Tricks",
    lessonNe: [
      p(
        "त्रिभुवन विश्वविद्यालय **IOE (Pulchowk/Thapathali/WRC/ERC)** तथा KU प्रवेश परीक्षामा प्रति प्रश्न करिब **१ मिनेट** मात्र पाइन्छ। तसर्थ आधारभूत अवधारणासँगै द्रुत अनुपात (**Ratio Shortcuts**) अनिवार्य आउनुपर्छ:",
      ),
      table(
        ["अति-दोहोरिने IOE विषय", "द्रुत परीक्षा सूत्र", "तात्कालिक प्रयोग उदाहरण"],
        [
          [
            "**तार तन्काइ र प्रतिरोध** ($R$)",
            "$R' = n^2 R$ (जब लम्बाइ $n$ गुणा तन्काइन्छ)",
            "लम्बाइ **दोब्बर** तन्काउँदा $R' = 2^2 R = \\mathbf{4R}$!",
          ],
          [
            "**प्रक्षेप्य गति (Projectile)**",
            "$R = \\frac{4H}{\\tan\\theta}$; जब $\\theta = 45^\\circ$, **$R_{\\max} = 4H_{\\max}$**",
            "अधिकतम क्षितिज दूरी $100\\text{ m}$ भए उचाइ $H = 25\\text{ m}$!",
          ],
          [
            "**पलायन वेग र कक्षीय वेग**",
            "$v_e = \\sqrt{2}\\,v_o \\approx 11.2\\text{ km/s}$",
            "कक्षीय वेग $\\sqrt{2}$ ले बढाए उपग्रह **पलायन** हुन्छ",
          ],
          [
            "**काटिएका लेन्स र दर्पण**",
            "$\\frac{1}{f_{eq}} = \\frac{1}{f_1} + \\frac{1}{f_2}$; समतल–उत्तल बीचबाट काटे **$f' = 2f$**",
            "सम्पर्कमा रहेका लेन्सको कुल Power: **$P = P_1 + P_2$**",
          ],
          [
            "**रसायनशास्त्र (pH र अर्डर)**",
            "प्रबल अम्ल $10^{-8}\\text{ M HCl}$ को $pH \\approx 6.98$ ($< 7$, **$8$ होइन!**)",
            "पहिलो क्रम अर्धायु $t_{1/2} = \\frac{0.693}{k}$ (प्रारम्भिक सान्द्रताबाट स्वतन्त्र!)",
          ],
        ],
        "IOE प्रवेश परीक्षामा ३० सेकेन्डमा प्रश्न हल गर्ने प्रमुख सूत्रहरू",
      ),
    ],
    lessonEn: [
      p(
        "Speed rules that save critical seconds in Computer-Based IOE Entrance Tests:\n- **Percentage Error Propagation:** For $Z = A^p B^q / C^r$, for small errors ($\\le 5\\%$), $\\%\\Delta Z = p(\\%\\Delta A) + q(\\%\\Delta B) + r(\\%\\Delta C)$ (always ADD absolute fractional contributions!). If $K.E. = \\frac{p^2}{2m}$, raising momentum $p$ by $10\\%$ raises $K.E.$ by $(1.1)^2 - 1 = \\mathbf{21\\%}$ (exact, not $20\\%$!).\n- **Capacitor Energy Loss on Sharing:** Connecting charged $C_1(V_1)$ to uncharged $C_2$ drops total electrostatic energy by $\\Delta U = \\frac{C_1 C_2 (V_1 - V_2)^2}{2(C_1 + C_2)}$.",
      ),
    ],
    noteNe: [
      p(
        "**IOE गल्ती सावधानी:** प्रतिरोध वाला तार **तानेर (Stretched)** लम्बाइ $n$ गुणा पारे $R' = n^2 R$ हुन्छ, तर त्यही उही तार जोडेर लम्बाइ बढाए केवल $R' = nR$ मात्र हुन्छ — प्रश्नमा `'stretched'` शब्द अवश्य हेर्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Watch the exact wording: **`10^-8 M HCl`** is STILL an acid, so its pH MUST sit just under `7` (~`6.96–6.98`) after including water's $10^{-7}\\text{ M } H^+$ auto-ionization!",
      ),
    ],
    exampleNe: [
      p(
        "यदि एउटा कणको संवेग (**Momentum $p$**) **$100\\%$** ले दोब्बर बनाइयो भने **गतिज ऊर्जा ($KE$)** कति प्रतिशतले बढ्छ ?",
      ),
      step(1, "$KE \\propto p^2$ भएकाले $p' = 2p \\implies KE' = 4\\,KE$।"),
      step(2, "प्रतिशत वृद्धि $= \\frac{4 - 1}{1} \\times 100\\% = \\mathbf{300\\%}$ (४००% होइन, वृद्धि ३००%!)।"),
    ],
    exampleEn: [
      p(
        "Find equivalent focal length when a glass equiconvex lens ($f = +20\\text{ cm}$) is cut vertically into two plano-convex halves.",
      ),
      step(
        1,
        "Halving curvature power doubles focal length of each plano-convex piece to **$f' = +40\\text{ cm}$**!",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि $10\\,\\Omega$ प्रतिरोध भएको तामाको तारलाई पगालेर होइन **तानेर (Stretched)** लम्बाइ **३ गुणा** लामो बनाइयो भने नया प्रतिरोध कति **$\\Omega$** हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A $10\\,\\Omega$ metallic wire is **stretched** uniformly to **3 times** its original length (keeping volume constant). Find the new resistance in **$\\Omega$**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 90,
        tolerance: 0,
        explanation: {
          ne: [p("आयतन स्थिर हुँदा $R' = n^2 R = 3^2 \\times 10 = 9 \\times 10 = 90\\,\\Omega$।")],
          en: [p("At constant volume, $R' = n^2 R = 3^2 \\times 10 = 90\\,\\Omega$.")],
        },
      },
    },
  },
  {
    parentCode: "ent-ioe-cee-core",
    code: "ent-ioe-t5-ioe-maths-calculus-vectors-shortcuts",
    titleNe: "IOE गणित गति सूत्र: L'Hôpital, Integration (Walli र King नियम), Conics र Vectors",
    titleEn: "IOE Maths Speed Techniques: Calculus Limits, King's Integration Property & Conics",
    prefix: "IOE Entrance: Maths Speed Tricks",
    lessonNe: [
      p(
        "IOE प्रवेश परीक्षामा गणित (५० अंक!) मा **MCQ विकल्प र मान प्रतिस्थापन**, **L'Hôpital नियम**, **King's Property ($\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$)** तथा **Conic Section ट्यान्जेन्ट/सामान्य समीकरण** बाट समय बचाइन्छ।",
      ),
      m(
        "\\int_0^{\\pi/2} \\frac{\\sin^n x}{\\sin^n x + \\cos^n x}\\,dx = \\frac{\\pi}{4}, \\qquad \\int_a^b \\frac{f(x)}{f(x) + f(a+b-x)}\\,dx = \\frac{b - a}{2}",
      ),
      table(
        ["IOE गणित प्रकार", "तत्काल सर्टकट", "उदाहरण परिणाम"],
        [
          [
            "**Definite Integral Symmetry**",
            "$\\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx$",
            "सिधै **$b - a$ को आधा $= \\mathbf{\\frac{\\pi}{4}}$**!",
          ],
          [
            "**$1^\\infty$ Limit रूप**",
            "$\\lim_{x\\to a} f(x)^{g(x)} = e^{\\lim g(x)(f(x) - 1)}$",
            "$\\lim_{n\\to\\infty} \\left(1 + \\frac{k}{n}\\right)^n = \\mathbf{e^k}$",
          ],
          [
            "**Circle & Parabola**",
            "वृत्त स्पर्शरेखा: $T = 0$; दुई वृत्त Orthogonal भए **$2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$**",
            "परवलय $y^2 = 4ax$ को नाभिलम्ब (Latus rectum) $= \\mathbf{4a}$",
          ],
          [
            "**Vector Area / Coplanar**",
            "त्रिभुज क्षेत्रफल $= \\frac{1}{2}|\\vec{a}\\times\\vec{b}|$; Coplanar भए **$[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0$**",
            "समतलमा ३ भेक्टरको Determinant शून्य राख्ने",
          ],
        ],
        "IOE गणितका शीर्ष सर्टकट सूत्रहरू",
      ),
    ],
    lessonEn: [
      p(
        "Three huge IOE Maths shortcuts:\n1. **Even vs Odd Function Definite Integrals on $[-a, a]$:** If $f(-x) = -f(x)$ (**Odd**, e.g. $x^3 \\cos x$, $\\sin^5 x$, $\\ln\\frac{1-x}{1+x}$), $\\int_{-a}^a f(x)\\,dx = \\mathbf{0}$ in 2 seconds flat!\n2. **Derivative of $y = \\sqrt{f(x) + \\sqrt{f(x) + \\dots}}$:** Differentiating $y^2 = f(x) + y$ gives $\\frac{dy}{dx} = \\frac{f'(x)}{2y - 1}$ directly!\n3. **Standard Roots Shortcut:** Number of real roots of $|x|^2 - 5|x| + 6 = 0$ → $|x| = 2, 3 \\implies x = \\pm 2, \\pm 3$ (**4 real roots**!).",
      ),
    ],
    noteNe: [
      p(
        "**चेतावनी:** $\\int_{-a}^a x^3 e^{x^2}\\,dx$ देख्नेबित्तिकै समाकलन नखोल्नुहोस् — $f(-x) = -f(x)$ (बिजोर/Odd फलन) भएकाले उत्तर शून्य (**$0$**) हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "L'Hôpital checkpoint: Only apply derivative-of-top over derivative-of-bottom when limit is strictly indeterminate (**$0/0$ or $\\infty/\\infty$**), NEVER on $1/0$ or $2/3$!",
      ),
    ],
    exampleNe: [
      p("मान निकाल्नुहोस्: $\\lim_{x \\to \\infty} \\left(1 + \\frac{5}{x}\\right)^{2x}$।"),
      step(1, "$1^\\infty$ रूप भएकाले सूत्र $e^{\\lim 2x \\cdot \\frac{5}{x}} = e^{10}$!"),
    ],
    exampleEn: [
      p("Evaluate $\\int_{-2}^{2} (x^5 \\cos^2 x + \\sin^3 x)\\,dx$."),
      step(
        1,
        "Both $x^5 \\cos^2 x$ and $\\sin^3 x$ satisfy $f(-x) = -f(x)$ (Odd functions on symmetric $[-2, 2]$) → **0**!",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("मान निकाल्नुहोस्: $\\int_{-3}^{3} (x^5 + 4x^3\\cos x + 7)\\,dx$।")],
      en: [p("Evaluate the definite integral: $\\int_{-3}^{3} (x^5 + 4x^3 \\cos x + 7)\\,dx$.")],
      answer: {
        type: "numeric",
        value: 42,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$x^5$ र $4x^3\\cos x$ बिजोर (Odd) भएकाले $[-3, 3]$ मा योगफल शून्य हुन्छ; बाँकी $\\int_{-3}^3 7\\,dx = 7 \\times (3 - (-3)) = 42$।",
            ),
          ],
          en: [
            p(
              "Odd terms vanish symmetrically over $[-3, 3]$, leaving $\\int_{-3}^3 7\\,dx = 7 \\times 6 = 42$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-ioe-cee-core",
    code: "ent-cee-t6-cee-biology-ncert-neb-high-yield",
    titleNe: "CEE चिकित्सा प्रवेश: उच्च-सम्भावित वनस्पति, मानव शरीर क्रिया र आनुवंशिकी",
    titleEn: "CEE Medical Entrance (MBBS/BDS/BSc Nursing): High-Yield Biology Summary",
    prefix: "CEE Medical: High-Yield Biology",
    lessonNe: [
      p(
        "नेपाल **MEC-CEE (MBBS/BDS/Pharmacy/Nursing)** परीक्षामा कुल २०० मध्ये **८० अंक Biology** (४० Botany + ४० Zoology) बाट आउँछ। NEB र NCERT स्तरका सर्वाधिक दोहोरिने तथ्य बुँदाहरू यिनै हुन्:",
      ),
      table(
        ["CEE उच्च-भार क्षेत्र", "अचुक परीक्षा तथ्य (Must-Know)", "कठिन फँसाउने बिन्दु (Trap Check)"],
        [
          [
            "**Cytology & Cell Cycle**",
            "**S-phase** मा DNA प्रतिलिपि (2C → 4C), Chromosome संख्या समान (`2n` नै!)",
            "**Pachytene** मा Crossing Over; **Diplotene** मा Chiasmata",
          ],
          [
            "**Plant Growth & Physiology**",
            "**Auxin** (Apical dominance), **Cytokinin** (Delay senescence), **Ethylene** (फल पकाउने ग्यास)",
            "२५–३० C₃ मा Phototropism vs C₄ Kranz (PEPcase बिना RuBisCO क्षति)",
          ],
          [
            "**Human Heart & ECG**",
            "**SA Node** (Pacemaker); $P$ = Atrial depolarization; $QRS$ = Ventricular depolarization; $T$ = Repolarization",
            "पहिलो हृदय ध्वनि **'Lub'** (AV valves बन्द); दोस्रो **'Dub'** (Semilunar बन्द)",
          ],
          [
            "**Nephron & Urine**",
            "Proximal Convoluted Tubule (**PCT**) ले **७०–८०% र १००% ग्लुकोज/एमिनो एसिड** पुनः शोषण गर्छ",
            "**Henle's Loop** Counter-current ले पिसाब गाढा बनाउँछ (+ ADH DCT/CD मा!)",
          ],
        ],
        "CEE चिकित्सा प्रवेश परीक्षाका ८०-अंकीय प्रमुख तथ्य सारांश",
      ),
    ],
    lessonEn: [
      p(
        "Remember five rapid-fire CEE differentiators:\n1. **Bacteria vs Archaea vs Fungi Cell Walls:** Bacteria = **Peptidoglycan**; Fungi = **Chitin**; Plants = **Cellulose**; Mycoplasma (PPLO) = **NO cell wall**!\n2. **Mitochondria & Chloroplast:** Both are **semi-autonomous (70S ribosomes + circular DNA)** inside eukaryotic cells (**80S** in cytosol!).\n3. **Haemoglobin Oxygen Dissociation Curve:** Shifts **RIGHT** (**Bohr Effect**) during exercise — High $p\\text{CO}_2$, High $H^+$ (Low pH), High Temp, High 2,3-BPG promote oxygen unloading to tissues!\n4. **ABO Blood Grouping:** **O negative** = Universal Donor (no A/B/Rh antigens); **AB positive** = Universal Recipient (no anti-A/anti-B plasma antibodies).",
      ),
    ],
    noteNe: [
      p(
        "**CEE सूत्र (अवस्था क्रम):** Meiosis I को Prophase I का ५ उप-अवस्था क्रम: **L**azy **Z**ebra **P**ushes **D**ark **D**oor → **Leptotene → Zygotene (Synapsis) → Pachytene (Crossing Over) → Diplotene (Chiasmata) → Diakinesis (Terminalisation)**!",
      ),
    ],
    noteEn: [
      p(
        "S-phase rule: If a diploid cell has $2n = 16$ chromosomes and $2C$ DNA in $G_1$, after **S-phase** it STILL has **$16$ chromosomes** (`16` bivalents/dyads) with **$4C$ DNA**!",
      ),
    ],
    exampleNe: [
      p(
        "यदि कुनै व्यक्तिमा Erythropoietin र Intrinsic Factor दुवै सामान्य छन्, तर **आमाशयका Parietal (Oxyntic) कोषहरू** नष्ट भए भने कुन भिटामिनको अवशोषण रोकिई Pernicious Anaemia हुन्छ ?",
      ),
      step(
        1,
        "**Intrinsic Factor** Parietal कोषबाट नै बन्ने हुँदा **Vitamin $B_{12}$ (Cobalamin)** को अवशोषण रोकिन्छ!",
      ),
    ],
    exampleEn: [
      p(
        "During vigorous muscle exercise, which way does the $O_2$-Haemoglobin dissociation curve shift, and why is it helpful?",
      ),
      step(
        1,
        "Higher $p\\text{CO}_2$, acidity (lower pH), and temperature shift the curve **to the right** (**Bohr effect**), releasing more oxygen directly to working muscles.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "मानव मिर्गौला (Nephron) को कुन भागमा **ग्लुकोज, एमिनो एसिड र ७०–८०% इलेक्ट्रोलाइट्स** को प्रमुख **पुनः शोषण (Obligatory Reabsorption)** हुन्छ ?",
        ),
      ],
      en: [
        p(
          "In the human nephron, where does nearly **100% reabsorption of glucose/amino acids** and 70–80% of electrolytes occur?",
        ),
      ],
      options: [
        opt("a", "Glomerulus (ग्लोमेरुलस)", "Glomerulus"),
        opt("b", "Proximal Convoluted Tubule (PCT)", "Proximal Convoluted Tubule (PCT)"),
        opt("c", "Distal Convoluted Tubule (DCT)", "Distal Convoluted Tubule (DCT)"),
        opt("d", "Urethra (मूत्रनली)", "Urethra"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "ग्लोमेरुलसमा छानिने (Ultrafiltration) काम मात्र हुन्छ।",
            en: "Glomerulus filters blood plasma initially.",
          },
          c: {
            ne: "DCT मा मुख्यतः ADH र Aldosterone द्वारा सन्तुलन नियमन हुन्छ।",
            en: "DCT handles hormonal conditional reabsorption.",
          },
          d: { ne: "Urethra ले मूत्र बाहिर निकाल्ने मात्र हो।", en: "Urethra only conducts urine out." },
        }),
        explanation: {
          ne: [
            p(
              "Brush-border (Microvilli) युक्त **PCT** ले सक्रिय परिवहनद्वारा आवश्यक ग्लुकोज, एमिनो एसिड र पानी/आयन पुनः रगतमा फर्काउँछ।",
            ),
          ],
          en: [
            p(
              "Simple cuboidal brush-border epithelium inside **PCT** maximizes surface area for nearly complete glucose & amino-acid reabsorption.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-ioe-cee-core",
    code: "ent-cmat-t7-cmat-kuumat-quantitative-verbal",
    titleNe: "CMAT / KUUMAT (BBA / BIM / BHM) प्रवेश: Quantitative, Verbal र Logical Tricks",
    titleEn: "CMAT / KUUMAT BBA-BIM Entrance: Quantitative Ratio Shortcuts, Verbal & Data Sufficiency",
    prefix: "CMAT / KUUMAT: Management Entrance",
    lessonNe: [
      p(
        "TU (**CMAT**) र KU (**KUUMAT**) मा व्यवस्थापन संकाय (BBA, BIM, BHM, BBM) प्रवेशका लागि ४ खण्ड — **Verbal Ability, Quantitative Ability, Logical Reasoning र General/Business Awareness** बाट २५–२५ अंक गरी १०० अंकको परीक्षा हुन्छ।",
      ),
      table(
        ["CMAT Quantitative प्रकार", "अति छिटो सूत्र", "१०-सेकेन्ड नमुना"],
        [
          [
            "**क्रमिक प्रतिशत परिवर्तन**",
            "$a + b + \\frac{ab}{100}\\%$",
            "मूल्य २०% बढाई २०% घटाउँदा: $20 - 20 - \\frac{400}{100} = \\mathbf{-4\\%}$ (४% नोक्सान!)",
          ],
          [
            "**मिश्रण / नाफा–नोक्सान**",
            "एउटै मूल्यमा बेची $x\\%$ नाफा र $x\\%$ नोक्सान = सधैँ **$\\left(\\frac{x}{10}\\right)^2\\%$ नोक्सान**",
            "दुई घडी रु. ५०००–५००० मा बेच्दा १०% नाफा र १०% नोक्सान = **१% नोक्सान**",
          ],
          [
            "**कार्य र समय ($M_1 D_1 H_1$)**",
            "$\\frac{M_1 D_1 H_1}{W_1} = \\frac{M_2 D_2 H_2}{W_2}$",
            "५ मेसिन ५ मिनेटमा ५ वस्तु → १०० मेसिन १०० वस्तु = **५ मिनेट नै!**",
          ],
          [
            "**औसत गति (बराबर दूरी)**",
            "$V_{\\text{avg}} = \\frac{2xy}{x+y}$",
            "४० र ६० km/h बराबर दूरी गए औसत $= \\frac{2\\times 40\\times 60}{100} = \\mathbf{48\\text{ km/h}}$!",
          ],
        ],
        "CMAT र KUUMAT प्रवेशका सुपर-फास्ट गणित सूत्रहरू",
      ),
    ],
    lessonEn: [
      p(
        "Boost CMAT Verbal & General Business Awareness marks cleanly:\n- **Verbal Sentence Correction & Prepositions:** Watch `prefer X to Y`, `comprise` (NO *of* in active voice!), `discusses` (NO *about*!), `despite` (NO *of*!), and `neither...nor` nearest-verb agreement.\n- **Business & Nepal Economy Awareness:** Know Nepal's **Central Bank (NRB)** monetary tools, **SEBON / NEPSE** basics, major international bodies (**WTO, SAARC Secretariat in Kathmandu, IMF, World Bank, BIMSTEC**), and current fiscal-year VAT (`13%`) & FY start (**Shrawan 1**).",
      ),
    ],
    noteNe: [
      p(
        "**CMAT मनपर्ने प्रश्न:** `'5 machines take 5 minutes to make 5 widgets. How long for 100 machines to make 100 widgets?'` — धेरैले १०० मिनेट लेखेर फस्छन्, जबकि १ मेसिनलाई १ वस्तु बनाउन **५ मिनेट** नै लाग्ने हुँदा १०० मेसिनले सँगै काम गर्दा उत्तर **५ मिनेट** मात्र हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Time-Speed trap: NEVER take the simple arithmetic mean `(40 + 60) / 2 = 50` for equal-distance round trips — use the **Harmonic Mean** $\\frac{2xy}{x+y} = 48$!",
      ),
    ],
    exampleNe: [
      p("यदि चियाको मूल्य **२५% ले बढ्यो** भने खर्च नबढाउन परिवारले उपभोग कति **प्रतिशतले घटाउनुपर्छ** ?"),
      step(
        1,
        "सर्टकट सूत्र: $\\frac{r}{100 + r} \\times 100\\% = \\frac{25}{125} \\times 100\\% = \\mathbf{20\\%}$ घटाउने!",
      ),
    ],
    exampleEn: [
      p(
        "Spot and fix the verbal error: *The committee comprises of five directors and discussed about the budget.*",
      ),
      step(
        1,
        "Drop redundant `of` and `about`: **The committee comprises five directors and discussed the budget.**",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एउटा गाडी काठमाडौँबाट चितवन **$30\\text{ km/h}$** गतिमा गयो र उही बाटो **$60\\text{ km/h}$** गतिमा फर्कियो भने सम्पूर्ण यात्राको **औसत गति (km/h मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A bus travels from Kathmandu to Chitwan at **$30\\text{ km/h}$** and returns along the identical route at **$60\\text{ km/h}$**. Calculate the **average speed (in km/h)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 40,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "बराबर दूरीमा $V_{\\text{avg}} = \\frac{2 \\times 30 \\times 60}{30 + 60} = \\frac{3600}{90} = 40\\text{ km/h}$।",
            ),
          ],
          en: [
            p(
              "Harmonic mean for equal distance: $\\frac{2 \\times 30 \\times 60}{30 + 60} = 40\\text{ km/h}$.",
            ),
          ],
        },
      },
    },
  },
  // ── Nepal Practical Life Skills & Finance (4 topics under ent-life-core) ─────
  {
    parentCode: "ent-life-core",
    code: "ent-life-t4-nepal-driving-license-likhit-traffic",
    titleNe: "नेपाल सवारी चालक अनुमतिपत्र (Driving Likhit): ट्राफिक संकेत, नियम र दायाँ–बायाँ प्राथमिकता",
    titleEn: "Nepal Driving License (Likhit Exam Prep): Traffic Signs, Lane Discipline & Safety Laws",
    prefix: "Life Skills 4: Driving Likhit Prep Nepal",
    lessonNe: [
      p(
        "नेपालमा सवारी चालक अनुमतिपत्र (**Category A/K बाईक–स्कुटर, B कार–भ्यान**) को लिखित परीक्षा (DOTM) उत्तीर्ण गर्न र सुरक्षित ड्राइभिङ गर्न **३ प्रकारका ट्राफिक चिह्नहरू** र सवारी तथा यातायात व्यवस्था ऐन २०४९ का नियम स्पष्ट जान्नुपर्छ:",
      ),
      table(
        ["ट्राफिक चिह्नको आकार र रङ", "वर्ग र कानुनी अर्थ", "नेपालमा प्रमुख उदाहरण"],
        [
          [
            "**गोलो (रातो घेरा वा निलो वृत्त)**",
            "**आदेशात्मक / निषेधात्मक (Mandatory)** — मान्नै पर्ने कानुनी आदेश",
            "No Entry, No Parking, Speed Limit (40), हर्न निषेध, केवल बायाँ जानुहोस्",
          ],
          [
            "**त्रिभुज (रातो किनारा माथि चुच्चो)**",
            "**सचेतना / चेतावनी (Warning / Cautionary)** — अगाडिको खतरा",
            "तीखो मोड (Sharp bend), उकालो/ओरालो, विद्यालय क्षेत्र, पहिरो खतरा",
          ],
          [
            "**आयताकार / वर्गाकार (निलो/हरियो)**",
            "**सूचनामूलक (Informatory)** — सुविधा र दिशा जानकारी",
            "अस्पताल (+), पेट्रोल पम्प, पार्किङ (P), जेब्रा क्रसिङ, राजमार्ग दिशा",
          ],
        ],
        "नेपाल ट्राफिक चिह्नका ३ ज्यामितीय वर्ग (आकारबाटै अर्थ चिन्नुहोस्!)",
      ),
    ],
    lessonEn: [
      p(
        "Must-know rules for Nepal's **DOTM Likhit Written Test** & safe hill/city driving:\n1. **Keep Left:** Nepal follows **Left-Hand Driving (Right-Hand-Drive vehicles)** — always stay in the left lane and overtake strictly from the **right** after checking mirrors and blind spots.\n2. **Right-of-Way / Priority:** Emergency vehicles (**Ambulance, Fire Brigade, Police siren**), vehicles climbing **steep uphill slopes** (give way while descending!), and vehicles **already inside a roundabout (चोक/घुम्ती)** coming from your **right** have top priority!\n3. **Documents Carried:** Valid Driving License, Vehicle Registration **Bluebook** (renewed annually with Third-Party Insurance), and Tax/Pollution sticker.",
      ),
    ],
    noteNe: [
      p(
        "**लिखित र ट्रायलको सुनौलो बुँदा:** (१) पहाडी साँघुरो बाटोमा **उकालो चढ्दै गरेको गाडीलाई ओरालो झर्ने गाडीले साइड दिनुपर्छ**; (२) रातमा विपरीत दिशाबाट गाडी आउँदा जहिले पनि **Low Beam (Dimmer)** बाल्नुपर्छ; (३) नेपालमा इमर्जेन्सी ट्राफिक सहायता नम्बर **१०३** र प्रहरी **१००** हो!",
      ),
    ],
    noteEn: [
      p(
        "Shape Decoder: **Circle** = Mandatory Command/Ban; **Triangle** = Hazard Warning ahead; **Rectangle** = Helpful Road Info (Hospital/Parking).",
      ),
    ],
    exampleNe: [
      p(
        "यदि गोलो पहेँलो/निलो पट्टी नभएको **अष्टभुज (Octagon) रातो STOP चिह्न** वा **उल्टो त्रिभुज (Give Way)** चोकमा देखिए के गर्नुपर्छ ?",
      ),
      step(
        1,
        "**STOP (रोक)** मा गाडी पूरै शून्य गतिमा रोकी बायाँ–दायाँ हेरेर सुरक्षित भएपछि मात्र अघि बढ्नुपर्छ; **Give Way** मा मुख्य सडकका गाडीलाई पहिले बाटो छोड्नुपर्छ।",
      ),
    ],
    exampleEn: [
      p(
        "On a narrow hill road in Nepal, an overloaded truck climbs uphill while your car heads downhill. Who yields right-of-way?",
      ),
      step(
        1,
        "Your **downhill car must pull over safely and yield** to the vehicle climbing **uphill**, because restarting uphill under load is far harder and riskier!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "साँघुरो पहाडी सडकमा उकालो चढ्दै गरेको र ओरालो झर्दै गरेको सवारी जम्काभेट हुँदा **पहिलो बाटो पाउने प्राथमिकता (Right-of-way)** कसको हुन्छ ?",
        ),
      ],
      en: [
        p(
          "When an uphill vehicle and a downhill vehicle meet on a narrow mountain road in Nepal, which vehicle gets priority?",
        ),
      ],
      options: [
        opt("a", "ओरालो झर्दै गरेको सवारीको", "Downhill vehicle"),
        opt("b", "उकालो चढ्दै गरेको सवारीको", "Uphill-climbing vehicle"),
        opt("c", "ठूलो हर्न बजाउने सवारीको", "Whichever honks loudest"),
        opt("d", "रातो रङको सवारीको", "Red vehicles first"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "ओरालोमा रोकेर पुनः अगाडि बढाउन सजिलो हुन्छ, उकालोमा रोके पछाडि गुड्ने खतरा हुन्छ।",
            en: "Downhill drivers can stop and restart safely far more easily.",
          },
          c: { ne: "हर्न ट्राफिक नियम होइन।", en: "Honking never grants priority." },
          d: { ne: "रङसँग प्राथमिकताको सम्बन्ध छैन।", en: "Vehicle color has zero bearing." },
        }),
        explanation: {
          ne: [
            p(
              "पहाडी सडक सुरक्षा नियमानुसार **उकालो चढ्दै गरेको गाडीलाई प्राथमिकता** दिइन्छ; ओरालो झर्ने गाडीले साइड छोडिदिनुपर्छ।",
            ),
          ],
          en: [
            p(
              "**Uphill vehicles always have priority** on narrow gradients to prevent dangerous rollback during hill starts.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-life-core",
    code: "ent-life-t5-nepal-share-market-nepse-ipo-meroshare",
    titleNe: "नेपाल शेयर बजार शिक्षा: Demat, MeroShare, IPO, NEPSE र जोखिम व्यवस्थापन",
    titleEn: "Nepal Share Market Education: Demat, C-ASBA / MeroShare IPO, NEPSE & Risk Basics",
    prefix: "Life Skills 5: NEPSE, IPO & Demat",
    lessonNe: [
      p(
        "नेपालमा पुँजी बजार (**SEBON** द्वारा नियमन र **NEPSE** मा कारोबार) मा सुरक्षित सहभागी हुन युवा र विद्यार्थीले **Primary Market (IPO — न्यूनतम रु. १,००० बाट १० कित्ता)** र **Secondary Market (दोस्रो बजार — TMS मार्फत)** बीचको भिन्नता र ठगी/अफवाहबाट जोगिने आधारभूत वित्तीय साक्षरता जान्नुपर्दछ।",
      ),
      table(
        ["अंग / प्रणाली", "कार्य र दायित्व", "नेपालमा सुरुआत कसरी गर्ने ?"],
        [
          [
            "**Demat Account (हितग्राही खाता)**",
            "सेयर प्रमाणपत्र डिजिटल (Electronic) भण्डारण गर्ने खाता",
            "बैंक वा मर्चेन्ट बैंकर/ब्रोकरमार्फत **DP** मा खोल्ने (वार्षिक रु. १०० नवीकरण)",
          ],
          [
            "**CRN & C-ASBA / MeroShare**",
            "बैंक खाताबाट रकम रोक्का गरी **IPO (१ कित्ता = रु. १००)** भर्ने पोर्टल",
            "आफ्नो बैंकमा `CRN` नम्बर लिई **MeroShare** मा आवेदन र `EDIS`",
          ],
          [
            "**Primary vs Secondary Market**",
            "IPO मा सिधै कम्पनीबाट; NEPSE मा लगानीकर्ता–लगानीकर्ता बीच कारोबार",
            "दोस्रो बजारमा प्रवेश गर्न ब्रोकरमार्फत **TMS Account** चाहिन्छ",
          ],
          [
            "**आधारभूत मूल्याङ्कन (Fundamental)**",
            "**EPS** (प्रति सेयर आम्दानी), **P/E Ratio**, चुक्ता पुँजी, लाभांश इतिहास",
            "केवल फेसबुक हल्ला ('क्लब/टिप') मा किनेर कहिल्यै लगानी नगर्ने!",
          ],
        ],
        "नेपालको पुँजी बजारका आधारभूत स्तम्भहरू",
      ),
    ],
    lessonEn: [
      p(
        "Smart beginner principles for **NEPSE & Mutual Funds / IPOs**:\n1. **Face Value (`Par = NPR 100`):** Most Nepalese IPOs issue shares at NPR 100 per share (`10 kitta = NPR 1,000`), unless issued via **Book Building** or **Premium**.\n2. **Understand Risk vs Hype:** High returns always carry price volatility! Never borrow short-term high-interest loans to chase speculative stocks, and keep **Emergency Cash** separate before entering equities.\n3. **Diversification & SIP:** Systematic Investment Plans (**SIPs**) in regulated **Open-Ended Mutual Funds** average out market highs and lows over years without daily chart stress.",
      ),
    ],
    noteNe: [
      p(
        "**चेतावनी (No Financial Advice / Scam Shield):** नेपाल धितोपत्र बोर्ड (**SEBON**) को अनुमति बिना 'ग्यारेन्टी डबल रिटर्न' दिने अनलाइन समूह, क्रिप्टो र टेलिग्राम पम्प–एन्ड–डम्पबाट सधैँ टाढा रहनुहोस् र दोस्रो बजारमा सेयर बेचेपछि समयमै **MeroShare EDIS** (स्थानान्तरण) गर्न नबिर्सनुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Key NEPSE settlement reminder: After selling shares on TMS, sellers must complete **EDIS (Electronic Delivery Instruction Slip)** inside **MeroShare** within `T+1` working day to avoid a hefty `20%` close-out penalty!",
      ),
    ],
    exampleNe: [
      p(
        "यदि कुनै वाणिज्य बैङ्कको कुल खुद नाफा रु. २ अर्ब र कुल सेयर संख्या १० करोड कित्ता छ भने **EPS (प्रति सेयर आम्दानी)** कति हुन्छ ?",
      ),
      step(
        1,
        "$\\text{EPS} = \\frac{\\text{Net Profit}}{\\text{Total Shares}} = \\frac{200\\text{ करोड}}{10\\text{ करोड}} = \\text{रु. } 20\\text{ प्रति कित्ता}$।",
      ),
    ],
    exampleEn: [
      p("Compute the **P/E Ratio** if a hydropower stock trades at NPR 450 and earns an EPS of NPR 15."),
      step(
        1,
        "$\\text{P/E Ratio} = \\frac{\\text{Market Price}}{\\text{EPS}} = \\frac{450}{15} = \\mathbf{30\\text{ times}}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "नेपालमा प्रति कित्ता रु. १०० अंकित मूल्यमा खुलेको साधारण **IPO** मा न्यूनतम **१० कित्ता** आवेदन भर्न बैंक खातामा कति रुपैयाँ रोक्का हुनुपर्छ ?",
        ),
      ],
      en: [
        p(
          "At standard face value of NPR 100 per share, how many **NPR** are blocked in your bank account to apply for the minimum **10 units (kitta)** in a Nepalese IPO?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 1000,
        tolerance: 0,
        explanation: {
          ne: [p("$10\\text{ कित्ता} \\times \\text{रु. } 100 = \\text{रु. } 1,000$।")],
          en: [p("$10\\text{ units} \\times \\text{NPR } 100 = \\text{NPR } 1,000$.")],
        },
      },
    },
  },
  {
    parentCode: "ent-life-core",
    code: "ent-life-t6-personal-budgeting-tax-pan-banking",
    titleNe: "व्यक्तिगत वित्तीय व्यवस्थापन: ५०/३०/२० बजेट, आपत्कालीन कोष, चक्रवृद्धि बचत र PAN",
    titleEn: "Personal Finance Mastery in Nepal: 50/30/20 Budget, Emergency Fund, Compounding & PAN",
    prefix: "Life Skills 6: Personal Finance Nepal",
    lessonNe: [
      p(
        "कमाइ सानो होस् वा ठूलो, वित्तीय स्वतन्त्रताको रहस्य **खर्च नियन्त्रण र अनुशासित बचत** मा हुन्छ। विश्वव्यापी **५०/३०/२० नियम** ले हरेक मासिक आम्दानीलाई ३ स्पष्ट बाकसमा बाँड्न सिकाउँछ:",
      ),
      table(
        ["बजेट हिस्सा", "मासिक शुद्ध आयको अंश", "उदाहरण (नेपाली घरपरिवार/युवा)"],
        [
          [
            "**१. अत्यावश्यक आवश्यकता (Needs)**",
            "**५०%**",
            "कोठा भाडा, दाल–भात–तरकारी, स्वास्थ्य, यातायात, शिक्षा शुल्क",
          ],
          ["**२. इच्छा र जीवनशैली (Wants)**", "**३०%**", "रेस्टुरेन्ट, नयाँ ग्याजेट अपग्रेड, चलचित्र, घुमघाम"],
          [
            "**३. बचत र लगानी (Savings/Debt)**",
            "**२०% (पहिले अलग्याउने!)**",
            "३–६ महिनाको **आपत्कालीन कोष**, फिक्स्ड डिपोजिट / SIP / ऋण चुक्ता",
          ],
        ],
        "व्यक्तिगत आयको ५०/३०/२० बजेटिङ नियम",
      ),
      m(
        "A = P\\left(1 + \\frac{r}{100}\\right)^t \\qquad \\text{Rule of 72: Years to Double} \\approx \\frac{72}{r}",
      ),
    ],
    lessonEn: [
      p(
        "Core financial habits for students & young professionals in Nepal:\n1. **Pay Yourself First:** Auto-move **20%** into savings *the moment salary/allowance arrives*, rather than trying to save whatever leftovers remain at month-end!\n2. **Emergency Fund First:** Park **3–6 months of bare living needs** inside an accessible high-interest savings / liquid FD before taking investment risks.\n3. **Credit Card & Debt Trap:** High-interest consumer loans (`16–36%`!) compound *against* you relentlessly — clear highest-APR debt first!\n4. **PAN Awareness:** Obtaining a free **Personal PAN** via IRD reduces tax deducted at source (**TDS**) on dividends/freelance income properly and records clean tax history.",
      ),
    ],
    noteNe: [
      p(
        "**७२ को जादुई नियम (Rule of 72):** तपाईंको बचत कति वर्षमा **दोब्बर** हुन्छ भनी तुरुन्तै जान्न `72` लाई वार्षिक ब्याजदर (%) ले भाग गर्नुहोस् — जस्तै **९% ब्याजदरमा $72 \\div 9 = 8$ वर्षमा रकम दोब्बर** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Quick compounding check: Starting **NPR 3,000/month** at `10%` annual return at age **20** yields vastly more at age 50 than saving double that starting at age 35!",
      ),
    ],
    exampleNe: [
      p(
        "सुमनले मासिक करपछिको रु. ४०,००० कमाउँछ। **५०/३०/२० नियम** अनुसार उसले कति रुपैयाँ अनिवार्य **बचत** र कति **अत्यावश्यक आवश्यकता** मा छुट्याउनुपर्छ ?",
      ),
      step(1, "**बचत (२०%):** $40,000 \\times 0.20 = \\text{रु. } 8,000$/महिना।"),
      step(2, "**आवश्यकता (५०%):** $40,000 \\times 0.50 = \\text{रु. } 20,000$/महिना (र १२,००० इच्छामा)।"),
    ],
    exampleEn: [
      p(
        "Using the Rule of 72, roughly how many years does NPR 100,000 take to double at 12% compound annual return?",
      ),
      step(
        1,
        "$72 \\div 12 = \\mathbf{6\\text{ years}}$. Note how `12%` halves the doubling time compared to `6%` (`12` years)!",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "**७२ को नियम (Rule of 72)** अनुसार यदि कुनै बचत कोषले वार्षिक **८%** चक्रवृद्धि प्रतिफल दिन्छ भने मूल रकम लगभग कति **वर्षमा दोब्बर** हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Using the **Rule of 72**, approximately how many **years** does it take an investment earning **8% compound interest** annually to double?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 9,
        tolerance: 0,
        explanation: {
          ne: [p("दोब्बर हुने वर्ष $\\approx \\frac{72}{8} = 9$ वर्ष।")],
          en: [p("$\\text{Years to double} \\approx 72 / 8 = 9\\text{ years}$.")],
        },
      },
    },
  },
  {
    parentCode: "ent-life-core",
    code: "ent-life-t7-critical-thinking-memory-exam-stress",
    titleNe: "प्रभावकारी अध्ययन विज्ञान: Active Recall, Spaced Repetition, पोमोडोरो र परीक्षा तनाव नियन्त्रण",
    titleEn: "Science of Learning: Active Recall, Spaced Repetition, Pomodoro & Exam Stress Mastery",
    prefix: "Life Skills 7: Study Science & Memory",
    lessonNe: [
      p(
        "धेरै घण्टा किताबमा हाइलाइटर कोरेर वा एकोहोरो रटेर मात्र राम्रो नतिजा आउँदैन! संज्ञानात्मक मनोविज्ञान (Cognitive Science) का अनुसार मानव मस्तिष्कले **निष्क्रिय पठन (Passive Rereading)** भन्दा **सक्रिय स्मरण (Active Recall)** र **अन्तराल पुनरावृत्ति (Spaced Repetition)** बाट ३ गुणा छिटो र स्थायी रूपले सिक्छ।",
      ),
      table(
        ["अध्ययन विधि", "प्रभावकारिता स्तर", "व्यावहारिक कार्यान्वयन तरिका"],
        [
          [
            "**Active Recall (सक्रिय स्मरण)**",
            "**अति उच्च**",
            "पाठ पढेपछि **किताब बन्द गरी** खाली पानामा मुख्य सूत्र वा अवधारणा आफैँले लेखेर/बोलेर निकाल्नु (र नमुना प्रश्न गर्नु)!",
          ],
          [
            "**Spaced Repetition (अन्तराल दोहोर्याइ)**",
            "**अति उच्च**",
            "एबिंगहाउस बिर्सने वक्र रोक्न **१औँ दिन → ३औँ दिन → ७औँ दिन → २१औँ दिन** मा छोटो पुनरावलोकन",
          ],
          [
            "**Feynman Technique**",
            "**उच्च**",
            "कठिन पाठलाई ८ वर्षे भाइबहिनीले बुझ्ने सरल भाषामा पढाएर आफ्नो अस्पष्टता पत्ता लगाउनु",
          ],
          [
            "**Pomodoro (२५–५ चक्र)**",
            "**उच्च एकाग्रता**",
            "फोन अर्को कोठामा राखी **२५ मिनेट गहन ध्यान + ५ मिनेट हिँडडुल/पानी विश्राम**",
          ],
        ],
        "वैज्ञानिक अध्ययन प्रविधिहरू तुलना",
      ),
    ],
    lessonEn: [
      p(
        "Outperform 10-hour passive cramming using 3 evidence-backed study habits:\n1. **Why Highlighting Alone Fails:** Highlighting creates the *illusion of competence* because the page feels familiar — **closing the book and testing yourself** exposes real gaps immediately!\n2. **Interleaving Practice:** Mix Physics, Maths, and Chemistry/English problems across a study block rather than grinding 40 identical questions in a row — mirroring real mixed exam papers.\n3. **Pre-Exam Sleep & Calm Breath:** Memory consolidates inside **Deep & REM Sleep**; sacrificing sleep all night before an exam destroys recall speed (`4–7–8 breathing`: inhale 4s, hold 7s, exhale slowly 8s calms exam panic in 60 seconds!).",
      ),
    ],
    noteNe: [
      p(
        "**प्रयोगसिद्ध तथ्य:** मस्तिष्कले परीक्षाको अघिल्लो रातको अनिँदो रटाइ (**All-nighter**) होइन, **७–८ घण्टाको गहिरो निद्रा** मा सिकेका सूत्रलाई स्थायी दीर्घकालीन स्मृति (**Long-term memory**) मा सार्छ!",
      ),
    ],
    noteEn: [
      p(
        "2-minute anti-procrastination rule: Too overwhelmed to study a massive chapter? Promise yourself **just 5 minutes** of opening the first problem — starting inertia disappears once momentum kicks in!",
      ),
    ],
    exampleNe: [
      p(
        "परीक्षाको ३ हप्ता अघि ५ अध्याय तयारी गर्दा एउटै अध्याय एकै दिन ४ घण्टा रट्नु र दिन १, ३, ७ र १४ मा २०–२० मिनेट Active Recall अभ्यास गर्नुमा कुन प्रभावकारी हुन्छ ?",
      ),
      step(
        1,
        "**Spaced Active Recall (दिन १, ३, ७, १४)** — यसले हर पुनरावृत्तिमा बिर्सने गति धीमा पार्दै स्थायी परीक्षा आत्मविश्वास निर्माण गर्छ!",
      ),
    ],
    exampleEn: [
      p("How do you apply the **Feynman Technique** to a complex concept like Electromagnetic Induction?"),
      step(
        1,
        "Write an explanation on blank paper without jargon as if teaching a 10-year-old; wherever you hesitate or copy textbook buzzwords, reopen notes to fix that exact gap.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "दीर्घकालीन स्मरण र परीक्षा प्रदर्शन सुधार्न संज्ञानात्मक विज्ञान (Cognitive Science) अनुसार **सबैभन्दा प्रभावकारी** अध्ययन विधि कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which evidence-backed study method consistently outperforms passive rereading and yellow highlighting for long-term exam retention?",
        ),
      ],
      options: [
        opt(
          "a",
          "एउटै पाठ लगातार १० पटक चुपचाप दोहोर्याएर पढ्नु",
          "Rereading the highlighted page ten times passively",
        ),
        opt(
          "b",
          "किताब बन्द गरी आफैँले स्मरण गर्नु (Active Recall) र अन्तरालमा पुनरावृत्ति गर्नु (Spaced Repetition)",
          "Closed-book Active Recall combined with Spaced Repetition over days",
        ),
        opt("c", "परीक्षाको अघिल्लो रात सुत्दै नसुती रट्नु", "Pulling a sleepless all-nighter before the exam"),
        opt(
          "d",
          "साथीका नोट्स सजाएर मात्र सार्नु",
          "Neatly copying a friend's notes verbatim without self-testing",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "दोहोर्‍याएर पढ्दा चिनजानको भ्रम (Illusion of mastery) मात्र हुन्छ।",
            en: "Passive rereading creates familiarity illusions without retrieval practice.",
          },
          c: {
            ne: "निद्रा अभावले मस्तिष्कको स्मृति संकलन र एकाग्रता नष्ट गर्छ।",
            en: "Sleep deprivation severely impairs retrieval and focus.",
          },
          d: {
            ne: "सारिहाल्नु मेकानिकल हातको काम मात्र हो, सक्रिय मस्तिष्क चुनौती होइन।",
            en: "Verbatim copying bypasses deep retrieval.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**Active Recall** ले मस्तिष्कलाई जानकारी खोज्न लगाउँछ र **Spaced Repetition** ले बिर्सने वक्र रोकी ज्ञान स्थायी बनाउँछ।",
            ),
          ],
          en: [
            p(
              "Retrieving knowledge without peeking (**Active Recall**) spaced across days (**Spaced Repetition**) strengthens neural memory traces longest.",
            ),
          ],
        },
      },
    },
  },
];

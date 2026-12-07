import { type DigitalTopicSpec, list, m, opt, p, step, table, whyWrong } from "./helpers.js";

/**
 * Wave 9 Expansion (Part A) — 8 deep Grades 6–9 Maths & Science Foundation topics
 * under `foundations-school` (`fnd-math-algebra`, `fnd-math-geometry`, `fnd-sci-*`).
 */
export const WAVE9_FOUNDATIONS_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "fnd-math-algebra",
    code: "fnd-math-t8-linear-equations-inequalities-word-problems",
    titleNe: "रैखिक समीकरण, असमानता (Inequalities) र शब्द समस्या हल गर्ने तरिका",
    titleEn: "Linear Equations in One & Two Variables, Inequalities & Word Problems",
    prefix: "Foundations Math 8: Equations & Inequalities",
    lessonNe: [
      p(
        "दैनिक उमेर, रकम वा दूरीका समस्या हल गर्न शब्दलाई बीजीय समीकरण (**$ax + b = c$**) मा बदल्ने र दुई चर भएका युगपत समीकरण (**Substitution / Elimination विधि**) तथा असमानता (**$<, >, \\le, \\ge$**) को सही चिह्न प्रयोग गर्ने सीप कक्षा ६–९ को रीड हो।",
      ),
      table(
        ["अभ्यास प्रकार", "मुख्य नियम", "उदाहरण"],
        [
          [
            "**रैखिक समीकरण**",
            "बराबरको अर्को पट्टि सार्दा **चिह्न उल्टो** (`+ ↔ −`, `× ↔ ÷`)",
            "$3x - 7 = 14 \\implies 3x = 21 \\implies x = 7$",
          ],
          [
            "**युगपत समीकरण (२ चर)**",
            "गुणक बराबर पारी जोड्ने/घटाउने (**Elimination**)",
            "$x + y = 12, \\; x - y = 4 \\implies 2x = 16 \\implies x = 8, y = 4$",
          ],
          [
            "**असमानता (Inequalities)**",
            "**ऋणात्मक संख्याले गुणन वा भाग गर्दा असमानता चिह्न उल्टिन्छ!**",
            "$-2x < 10 \\implies x > -5$ (सावधान: `$<$` उल्टिएर `$>$` भयो!)",
          ],
        ],
        "समीकरण र असमानताका आधारभूत नियमहरू",
      ),
    ],
    lessonEn: [
      p(
        "Translate any Nepalese or English word problem cleanly in 3 steps: (1) Let the unknown be $x$; (2) Turn phrases directly (*'5 more than twice a number'* → $2x + 5$; *'exceeds by 12'* → $+ 12$); (3) Solve and plug your value back into the original wording to verify!",
      ),
      list([
        "**Critical Inequality Law:** Adding or subtracting never flips `$<$` or `$>$`, ONLY multiplying or dividing both sides by a **negative** flips the direction!",
      ]),
    ],
    noteNe: [
      p(
        "**सावधानी:** उमेरसम्बन्धी शब्द समस्यामा '५ वर्षपछि' भन्दा **दुवैको उमेरमा `+5` जोडिन्छ** (केवल एक जनाको होइन!) र `-x < 4` बाट दुवै तिर `-1` ले भाग गर्दा चिह्न उल्टिएर **`x > -4`** बन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Graphing reminder: Open circle (`○`) denotes strict `$<$` or `$>$`; solid filled circle (`●`) denotes `$\\le$` or `$\\ge$` on a number line.",
      ),
    ],
    exampleNe: [
      p("रमेश र सञ्जयको उमेरको योग ३६ वर्ष छ। यदि रमेश सञ्जयभन्दा ६ वर्ष जेठा छन् भने रमेशको उमेर कति वर्ष होला ?"),
      step(1, "सञ्जय = $x$, रमेश = $x + 6$ मानौँ।"),
      step(
        2,
        "$x + (x + 6) = 36 \\implies 2x = 30 \\implies x = 15$ (सञ्जय)। रमेश $= 15 + 6 = \\mathbf{21\\text{ वर्ष}}$।",
      ),
    ],
    exampleEn: [
      p("Solve inequality: $5 - 3x \\le 17$ carefully."),
      step(1, "Subtract $5$: $-3x \\le 12$. Divide by **$-3$ (flip sign!)** → **$x \\ge -4$**."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एउटा आयतको लम्बाइ चौडाइभन्दा ४ मिटर बढी छ र परिमाप $48\\text{ m}$ छ भने सो आयतको **चौडाइ (मिटरमा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A rectangle's length is $4\\text{ m}$ more than its width, and its perimeter is $48\\text{ m}$. Find its **width (in m)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 10,
        tolerance: 0,
        explanation: {
          ne: [p("$2(w + 4 + w) = 48 \\implies 2w + 4 = 24 \\implies 2w = 20 \\implies w = 10\\text{ m}$।")],
          en: [p("$2((w+4) + w) = 48 \\implies 2w + 4 = 24 \\implies w = 10\\text{ m}$.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-math-algebra",
    code: "fnd-math-t9-polynomials-indices-scientific-notation",
    titleNe: "घाताङ्कका नियम (Laws of Indices), बहुपद र वैज्ञानिक सङ्केतन (Scientific Notation)",
    titleEn: "Laws of Indices (Exponents), Polynomial Operations & Scientific Notation",
    prefix: "Foundations Math 9: Indices & Scientific Notation",
    lessonNe: [
      p(
        "अति ठूला संख्या (पृथ्वी–सूर्य दूरी $1.5 \\times 10^{11}\\text{ m}$) वा अति सूक्ष्म (परमाणु व्यास $10^{-10}\\text{ m}$) संक्षेपमा लेख्न **घाताङ्क (Indices)** र **वैज्ञानिक सङ्केतन ($a \\times 10^n$, जहाँ $1 \\le a < 10$)** प्रयोग गरिन्छ।",
      ),
      m(
        "a^m \\cdot a^n = a^{m+n}, \\qquad \\frac{a^m}{a^n} = a^{m-n}, \\qquad (a^m)^n = a^{mn}, \\qquad a^0 = 1 \\;(a\\neq 0), \\qquad a^{-n} = \\frac{1}{a^n}",
      ),
    ],
    lessonEn: [
      p(
        "Spot the most frequent Class 6–9 Index errors immediately:\n- **Addition trap:** $2^3 + 2^3$ is **NOT** $2^6$ or $4^3$! It equals $8 + 8 = 16 = 2^4$ (Indices laws apply ONLY to **multiplication & division**, never addition!).\n- **Bracket contrast:** $(-3)^2 = (-3)(-3) = +9$, whereas $-3^2 = -(3^2) = -9$!\n- **Scientific Notation Rule:** Always keep ONE non-zero digit before the decimal point (`4,500,000` = **$4.5 \\times 10^6$**, NOT $45 \\times 10^5$!).",
      ),
    ],
    noteNe: [
      p(
        "**शून्य घाताङ्क नियम:** $5^0 = 1$, $1000^0 = 1$, र $(x + 3y)^0 = 1$ — तर **`3 + 2^0`** को मान `1` नभई **`3 + 1 = 4`** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Polynomial Degree Rule: The **degree** of $4x^3y^2 - 7x^4 + 9$ equals the highest sum of variable powers in any term: term 1 has $3+2 = \\mathbf{5}$, term 2 has $4$, so overall degree = **$5$**!",
      ),
    ],
    exampleNe: [
      p("सरल गर्नुहोस् र मान निकाल्नुहोस्: $\\frac{2^5 \\times 2^3}{(2^2)^3} + 7^0$।"),
      step(1, "अंश $= 2^{5+3} = 2^8$; हर $= 2^{2\\times 3} = 2^6$।"),
      step(2, "$2^{8-6} + 1 = 2^2 + 1 = 4 + 1 = \\mathbf{5}$।"),
    ],
    exampleEn: [
      p("Express $0.00072$ cleanly in standard Scientific Notation."),
      step(1, "Move decimal 4 places right to sit after `7` → **$7.2 \\times 10^{-4}$**."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("मान निकाल्नुहोस्: $\\frac{3^6 \\times 3^{-2}}{3^3} + 5^0$।")],
      en: [p("Evaluate the exact numerical value of $\\frac{3^6 \\times 3^{-2}}{3^3} + 5^0$.")],
      answer: {
        type: "numeric",
        value: 4,
        tolerance: 0,
        explanation: {
          ne: [p("$\\frac{3^{6-2}}{3^3} + 1 = 3^{4-3} + 1 = 3 + 1 = 4$।")],
          en: [p("$3^{6-2-3} + 1 = 3^1 + 1 = 4$.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-math-geometry",
    code: "fnd-math-t10-circles-area-volume-mensuration-basics",
    titleNe: "क्षेत्रमिति (Mensuration): त्रिभुज, वृत्त, घन, घनाभ र बेलनाको क्षेत्रफल र आयतन",
    titleEn: "Mensuration Foundations: Triangles, Circles, Cube, Cuboid & Cylinder Volume",
    prefix: "Foundations Math 10: Area & Volume",
    lessonNe: [
      p(
        "पानी ट्याङ्की कति लिटर अट्छ, कोठा रंगाउन कति वर्गमिटर रङ लाग्छ वा वृत्ताकार चौरमा तारबार कति चाहिन्छ भनी हिसाब गर्न **क्षेत्रफल (Area — वर्ग एकाइ)** र **आयतन (Volume — घन एकाइ)** का सूत्र आवश्यक पर्छन्।",
      ),
      table(
        ["आकार (Shape)", "परिमाप / वक्र सतह", "क्षेत्रफल / कुल सतह / आयतन"],
        [
          [
            "**वृत्त (Circle, $r$)**",
            "परिधि $C = 2\\pi r = \\pi d$",
            "क्षेत्रफल $A = \\pi r^2$ ($\\pi \\approx \\frac{22}{7}$ वा $3.14$)",
          ],
          [
            "**त्रिभुज (Triangle)**",
            "तिनै भुजा योग",
            "क्षेत्रफल $= \\frac{1}{2} \\times \\text{base} \\times \\text{height}$",
          ],
          [
            "**घनाभ / कोठा ($l, b, h$)**",
            "चार भित्ता $= 2h(l + b)$",
            "TSA $= 2(lb + bh + lh)$; आयतन **$V = l \\times b \\times h$**",
          ],
          [
            "**बेलना / पानी ड्रम ($r, h$)**",
            "CSA $= 2\\pi r h$",
            "TSA $= 2\\pi r(r + h)$; आयतन **$V = \\pi r^2 h$**",
          ],
        ],
        "कक्षा ६–९ क्षेत्रमिति सूत्र तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Essential unit conversions in Nepal mensuration problems:\n- **$1\\text{ m}^3 = 1,000\\text{ Litres}$** (`1,000 cm³ = 1 Litre`) — convert length dimensions to metres first, compute $V$, then multiply by `1,000` for water tank capacity in Litres!\n- Always watch **Radius vs Diameter (`r = d / 2`)** before substituting into $\\pi r^2$ or $\\pi r^2 h$!",
      ),
    ],
    noteNe: [
      p(
        "**पाइथागोरस र क्षेत्रमिति लिटर नियम:** **$1\\text{ m}^3 = 1,000\\text{ लिटर}$** — अनि वृत्तमा सधैँ **व्यास ($d$) दिए आधा ($r = d/2$) निकालेर** मात्र सूत्र लगाउनुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Quick capacity check: A tank measuring $2\\text{ m} \\times 1\\text{ m} \\times 1.5\\text{ m}$ holds $3\\text{ m}^3 = \\mathbf{3,000\\text{ Litres}}$ of water!",
      ),
    ],
    exampleNe: [
      p(
        "यदि एउटा बेलनाकार ड्रमको अर्धव्यास $r = 7\\text{ cm}$ र उचाइ $h = 10\\text{ cm}$ भए यसको आयतन कति हुन्छ ($\\pi = \\frac{22}{7}$)?",
      ),
      step(
        1,
        "$V = \\pi r^2 h = \\frac{22}{7} \\times 7 \\times 7 \\times 10 = 22 \\times 70 = \\mathbf{1,540\\text{ cm}^3}$।",
      ),
    ],
    exampleEn: [
      p("Find the circumference of a bicycle wheel with diameter $28\\text{ cm}$ ($\\pi = 22/7$)."),
      step(
        1,
        "$C = \\pi d = \\frac{22}{7} \\times 28 = \\mathbf{88\\text{ cm}}$. Each rotation moves $88\\text{ cm}$!",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एउटा वृत्तको **व्यास (Diameter) $14\\text{ cm}$** छ भने सो वृत्तको **क्षेत्रफल ($\\text{cm}^2$ मा)** कति हुन्छ ($\\pi = \\frac{22}{7}$)?",
        ),
      ],
      en: [
        p(
          "Find the **Area (in $\\text{cm}^2$)** of a circle whose **diameter** is $14\\text{ cm}$ (use $\\pi = \\frac{22}{7}$).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 154,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "अर्धव्यास $r = \\frac{14}{2} = 7\\text{ cm} \\implies A = \\frac{22}{7} \\times 7^2 = 154\\text{ cm}^2$।",
            ),
          ],
          en: [
            p("$r = 14/2 = 7\\text{ cm}$, so $A = \\frac{22}{7} \\times 7 \\times 7 = 154\\text{ cm}^2$."),
          ],
        },
      },
    },
  },
  {
    parentCode: "fnd-math-geometry",
    code: "fnd-math-t11-coordinate-plane-slope-statistics-basics",
    titleNe: "निर्देशाङ्क समतल (Coordinate Distance/Midpoint) र माध्य, मध्यिका, बहुलक",
    titleEn: "Coordinate Geometry (Distance & Midpoint) & Statistics (Mean, Median, Mode)",
    prefix: "Foundations Math 11: Coordinates & Statistics",
    lessonNe: [
      p(
        "ग्राफमा दुई बिन्दु $(x_1, y_1)$ र $(x_2, y_2)$ बीचको सीधी दूरी र मध्यबिन्दु निकाल्ने विधि तथा तथ्याङ्कको तीन केन्द्रीय प्रवृत्ति — **माध्य (Mean), मध्यिका (Median) र बहुलक (Mode)** — कक्षा ८–९ र SEE आधारशिला हुन्।",
      ),
      m(
        "d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}, \\qquad M = \\left(\\frac{x_1+x_2}{2},\\; \\frac{y_1+y_2}{2}\\right), \\qquad \\bar{x} = \\frac{\\sum x}{N}",
      ),
    ],
    lessonEn: [
      p(
        "Three core Statistics rules to keep error-free:\n1. **Mean ($\\bar{x}$):** Sum all values and divide by total count $N$.\n2. **Median:** ALWAYS **sort the numbers ascending (or descending) FIRST**! Pick the middle item for odd $N$, or the **average of the middle two** for even $N$!\n3. **Mode:** The value appearing **most frequently**!",
      ),
    ],
    noteNe: [
      p(
        "**मध्यिका (Median) को सधैँ हुने गल्ती:** क्रम नमिसाई बीचको संख्या कहिल्यै नटिपनुहोस् — पहिले **सानोदेखि ठूलो क्रममा** मिलाएर मात्र बीचको संख्या छान्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Coordinate shortcut: Point $(0, 5)$ lies on the **Y-axis** (since $x = 0$); Point $(-4, 0)$ lies on the **X-axis** (since $y = 0$).",
      ),
    ],
    exampleNe: [
      p("बिन्दु $A(1, 2)$ र $B(7, 10)$ बीचको दूरी र मध्यबिन्दु पत्ता लगाउनुहोस्।"),
      step(1, "दूरी $d = \\sqrt{(7-1)^2 + (10-2)^2} = \\sqrt{6^2 + 8^2} = \\sqrt{100} = \\mathbf{10}$ एकाइ।"),
      step(2, "मध्यबिन्दु $= \\left(\\frac{1+7}{2},\\; \\frac{2+10}{2}\\right) = \\mathbf{(4, 6)}$।"),
    ],
    exampleEn: [
      p("Find Median & Mode of `[9, 4, 7, 4, 12, 8, 4]`."),
      step(
        1,
        "Sort ascending: `[4, 4, 4, 7, 8, 9, 12]` → Middle 4th value **Median = `7`**; most repeated **Mode = `4`**!",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("तथ्याङ्क `[18, 6, 12, 24, 10]` लाई बढ्दो क्रममा मिलाउँदा **मध्यिका (Median)** कति निस्कन्छ ?")],
      en: [p("Find the **Median** (after sorting) of `[18, 6, 12, 24, 10]`.")],
      answer: {
        type: "numeric",
        value: 12,
        tolerance: 0,
        explanation: {
          ne: [p("बढ्दो क्रम `[6, 10, 12, 18, 24]` मा ठीक बीचको संख्या **12** हो।")],
          en: [p("Sorted list is `[6, 10, 12, 18, 24]`; middle item **Median = 12**.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-sci-physics",
    code: "fnd-sci-t10-light-reflection-refraction-mirrors-lenses",
    titleNe: "प्रकाश: परावर्तन, आवर्तन (Refraction), अवतल/उत्तल दर्पण र इन्द्रेणी",
    titleEn: "Light Foundations: Reflection Laws, Refraction, Mirrors vs Lenses & Rainbow",
    prefix: "Foundations Physics 10: Mirrors & Refraction",
    lessonNe: [
      p(
        "हामी कुनै पनि वस्तु त्योबाट परावर्तित **प्रकाश** आँखामा पसेर देख्छौँ। प्रकाश समतल/गोलो सतहबाट फर्कने नियम **परावर्तन (Reflection)** हो भने विरल (हावा) बाट सघन (पानी/शिशा) माध्यममा छिर्दा बाङ्गिने घटना **आवर्तन (Refraction)** हो।",
      ),
      table(
        ["प्रकाशीय उपकरण", "प्रकृति र किरण असर", "दैनिक मुख्य प्रयोग"],
        [
          [
            "**अवतल दर्पण (Concave Mirror)**",
            "किरण केन्द्रित गर्छ (Converging); नजिकमा **ठूलो र सीधा** आकृति",
            "दाँत/नाक हेर्ने दन्तचिकित्सक दर्पण, टर्चलाइट, कार हेडलाइट, सोलार कुकर",
          ],
          [
            "**उत्तल दर्पण (Convex Mirror)**",
            "सधैँ **सीधा र सानो** आकृति — फराकिलो दृश्यक्षेत्र!",
            "मोटरसाइकल / कारको **Side Rear-View Mirror** (पछि धेरै क्षेत्र देख्न!)",
          ],
          [
            "**उत्तल लेन्स (Convex Lens)**",
            "किरण जम्मा गर्छ (अभिसारी)",
            "म्याग्निफाइङ ग्लास, क्यामेरा र **दूरदृष्टि (Hypermetropia)** चस्मा",
          ],
          ["**अवतल लेन्स (Concave Lens)**", "किरण फैलाउँछ (अपसारी)", "**निकटदृष्टि (Myopia — टाढा नदेख्ने)** चस्मा"],
        ],
        "दर्पण र लेन्सका दैनिक जीवन उपयोगहरू",
      ),
    ],
    lessonEn: [
      p(
        "Three everyday physics phenomena explained cleanly:\n- **Laws of Reflection:** (1) Angle of incidence $\\angle i$ **ALWAYS equals** angle of reflection $\\angle r$ (`measured from the Normal!`, NOT the mirror surface!). (2) Incident ray, reflected ray, and Normal lie in the same plane.\n- **Why a Pencil Looks Bent in Water:** Light slows down entering dense water, bending **towards the Normal**; leaving water into air it speeds up, bending **away from the Normal**, making coin/pond bottoms appear shallower!\n- **Dispersion (`VIBGYOR`):** White sunlight splits through a glass prism / raindrops because **Violet bends most** (shortest wavelength) and **Red bends least**!",
      ),
    ],
    noteNe: [
      p(
        "**सबैभन्दा धेरै सोधिने प्रश्न:** गाडीको साइड ऐना (Side-view Mirror) मा सधैँ **उत्तल दर्पण (Convex Mirror)** राखिन्छ किनभने यसले सधैँ **सीधा र सानो** आकृति बनाई पछाडिको ठूलो सडक क्षेत्र देखाउँछ!",
      ),
    ],
    noteEn: [
      p(
        "Mirror angle trap: If a ray strikes a flat mirror at $30^\\circ$ *from the mirror surface*, the incidence angle from the **Normal** is $90^\\circ - 30^\\circ = \\mathbf{60^\\circ}$, so $\\angle r = \\mathbf{60^\\circ}$!",
      ),
    ],
    exampleNe: [
      p(
        "सूर्यको सेतो प्रकाश शिशाको प्रिज्मबाट पार हुँदा ७ रङ (इन्द्रेणी) मा छुट्टिन्छ — कुन रङ सबैभन्दा कम र कुन सबैभन्दा बढी मोडिन्छ ?",
      ),
      step(
        1,
        "**रातो (Red)** रङ सबैभन्दा **कम** मोडिन्छ (माथि रहन्छ) र **बैजनी (Violet)** रङ सबैभन्दा **बढी** मोडिन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "Why do clear mountain rivers like Seti or Trishuli look shallower from the riverbank than they actually are?",
      ),
      step(
        1,
        "Light rays reflected from river stones bend **away from the normal** when exiting water into air (**Refraction**), creating a raised virtual image.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "सवारी साधन (बाइक/कार) मा पछाडिबाट आउँदै गरेको ट्राफिक हेर्न **Side Rear-View Mirror** मा कुन दर्पण प्रयोग गरिन्छ ?",
        ),
      ],
      en: [
        p(
          "Which type of mirror is installed as a **side rear-view mirror** on cars and motorbikes to give drivers a wide upright view?",
        ),
      ],
      options: [
        opt("a", "अवतल दर्पण (Concave Mirror)", "Concave Mirror"),
        opt("b", "उत्तल दर्पण (Convex Mirror)", "Convex Mirror"),
        opt("c", "समतल कालो पाता", "Opaque Dark Plate"),
        opt("d", "बेलनाकार लेन्स", "Cylindrical Lens"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "अवतल दर्पणले टाढाका वस्तु उल्टो र सानो क्षेत्रमात्र देखाउँछ।",
            en: "Concave mirrors invert distant views and narrow the field.",
          },
          c: { ne: "अपारदर्शी पाताले आकृति बनाउँदैन।", en: "Opaque plates do not form clear images." },
          d: { ne: "लेन्स परावर्तन ऐना होइन।", en: "Lenses refract rather than serve as side mirrors." },
        }),
        explanation: {
          ne: [p("**उत्तल दर्पण (Convex Mirror)** ले सधैँ सीधा, सानो र फराकिलो क्षेत्रको स्पष्ट आकृति दिन्छ।")],
          en: [
            p("**Convex mirrors** always produce erect, diminished images spanning a wide field of view."),
          ],
        },
      },
    },
  },
  {
    parentCode: "fnd-sci-physics",
    code: "fnd-sci-t11-sound-waves-heat-transfer-conduction",
    titleNe: "ध्वनि तरङ्ग (Echo, Pitch/Loudness) र ताप प्रसारण (चालन, संवहन र विकिरण)",
    titleEn: "Sound Waves (Pitch, Loudness & Echo) & Three Modes of Heat Transfer",
    prefix: "Foundations Physics 11: Sound & Heat",
    lessonNe: [
      p(
        "**ध्वनि (Sound)** कम्पन (Vibration) बाट उत्पन्न हुने यान्त्रिक तरङ्ग हो र यो **निर्वात (Vacuum / अन्तरिक्ष) मा कहिल्यै यात्रा गर्न सक्दैन!** (ठोसमा सबैभन्दा छिटो, हावामा $\\sim 340\\text{ m/s}$)। ताप उच्च तापक्रमबाट निम्नतिर ३ विधिबाट सर्छ:",
      ),
      table(
        ["ताप प्रसारण विधि", "माध्यम (Medium)", "दैनिक र वैज्ञानिक उदाहरण"],
        [
          [
            "**चालन (Conduction)**",
            "मुख्यतः **ठोस** (धातु)",
            "तातो चियामा राखेको स्टिल चम्चाको टुप्पो तात्नु; कुकरको काठ/प्लास्टिक बिँड नतात्नु",
          ],
          [
            "**संवहन (Convection)**",
            "**तरल र ग्यास**",
            "केतलीको पानी मुनिबाट माथिसम्म उम्लिनु; **समुद्री र स्थलीय हावा (Sea/Land Breeze)**",
          ],
          [
            "**विकिरण (Radiation)**",
            "**माध्यम बिना नै (Vacuum मा पनि)**",
            "**सूर्यको ताप पृथ्वीमा आइपुग्नु**, आगो ताप्दा न्यानो लाग्नु",
          ],
        ],
        "ताप प्रसारणका तीन विधि: चालन, संवहन र विकिरण",
      ),
    ],
    lessonEn: [
      p(
        "Contrast two key **Sound** characteristics:\n1. **Pitch (तीखोपन / तरङ्ग आवृत्ति):** Governed strictly by **Frequency (`Hz`)** — mosquito buzz & female vocal cords have high frequency (shrill high pitch); lion roar has low frequency (bass pitch). Human hearing spans **$20\\text{ Hz} – 20,000\\text{ Hz}$** (`> 20 kHz` = Ultrasound used by bats & medical sonography!).\n2. **Loudness (`dB`):** Governed by **Amplitude** (how forcefully you pluck a madal or guitar string).\n3. **Clear Echo Distance:** Since human persistence of hearing lasts $0.1\\text{ s}$, a clear echo in air ($v = 340\\text{ m/s}$) needs round-trip $34\\text{ m}$, i.e., **at least $17\\text{ m}$ ($17.2\\text{ m}$) to the reflecting cliff**!",
      ),
    ],
    noteNe: [
      p(
        "**प्रमुख नियम:** (१) चन्द्रमामा हावा नहुने हुँदा **चन्द्रमामा आवाज सुन्न सकिँदैन**; (२) थर्मस फ्लास्कले दोहोरो भ्याकुम (चालन/संवहन रोक्न) र चाँदी पालिस (विकिरण रोक्न) बाट चिया लामो समय तातो राख्छ!",
      ),
    ],
    noteEn: [
      p(
        "Remember colour & Radiation: **Dark/Black matte surfaces** absorb and radiate heat fastest; **White/Silver shiny surfaces** reflect heat cleanly (ideal for summer roofs & thermos flasks!).",
      ),
    ],
    exampleNe: [
      p(
        "एउटा पहाडसामु चिच्याउँदा यदि हावामा ध्वनिको वेग $340\\text{ m/s}$ छ र प्रतिध्वनि (Echo) ठ्याक्कै **$2\\text{ सेकेन्ड}$** पछि सुनियो भने पहाड कति टाढा छ ?",
      ),
      step(1, "आउन–जान कुल दूरी $= 340 \\times 2 = 680\\text{ m}$।"),
      step(2, "एकतर्फ दूरी $= \\frac{680}{2} = \\mathbf{340\\text{ m}}$।"),
    ],
    exampleEn: [
      p("Which modes of heat transfer occur when heating water in an aluminium kettle over a stove?"),
      step(
        1,
        "**Conduction** through the metal kettle bottom, then **Convection** currents circulating hot/cold water throughout the kettle!",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "मानव कानमा ध्वनि प्रभाव $0.1\\text{ s}$ सम्म रहन्छ र हावामा ध्वनि गति $340\\text{ m/s}$ भए स्पष्ट **प्रतिध्वनि (Echo)** सुन्न परावर्तक भित्ता कम्तीमा कति **मिटर** टाढा हुनुपर्छ ?",
        ),
      ],
      en: [
        p(
          "If sound travels at $340\\text{ m/s}$ in air and hearing persists for $0.1\\text{ s}$, what is the minimum distance (in **metres**) to hear a distinct **echo**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 17,
        tolerance: 0.5,
        explanation: {
          ne: [
            p("आउन–जान दूरी $= 340 \\times 0.1 = 34\\text{ m} \\implies d = \\frac{34}{2} = 17\\text{ m}$।"),
          ],
          en: [p("$d = \\frac{v \\cdot t}{2} = \\frac{340 \\times 0.1}{2} = 17\\text{ m}$.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-sci-matter",
    code: "fnd-sci-t12-acids-bases-salts-ph-indicators",
    titleNe: "अम्ल (Acid), क्षार (Base), लवण र pH स्केल रङ सूचकहरू",
    titleEn: "Acids, Bases, Salts, Neutralization & pH Indicators in Daily Life",
    prefix: "Foundations Chemistry 12: Acids, Bases & pH",
    lessonNe: [
      p(
        "कागतीको अमिलो स्वाद **अम्ल (Acid)** र साबुनको चिप्लो/तीतो गुण **क्षार (Base)** का कारण हुन्छ। अम्ल र क्षार मिलाउँदा एकअर्काको असर नष्ट भई **लवण र पानी** बन्छ — जसलाई **तटस्थीकरण (Neutralization)** भनिन्छ।",
      ),
      table(
        ["वर्ग", "स्वाद / गुण र pH मान", "सूचक रङ (लिटमस / फिनोल्फ्थेलिन / हल्दी)"],
        [
          [
            "**अम्ल (Acid)**",
            "अमिलो स्वाद; $H^+$ आयन दिन्छ (**pH $< 7$**: $0–6.9$)",
            "**निलो लिटमसलाई रातो (`B → R`)**; फिनोल्फ्थेलिन रङ्गहीन; मिथाइल ओरेन्ज **रातो**",
          ],
          [
            "**क्षार (Base/Alkali)**",
            "तीतो र साबुनझैँ चिप्लो; $OH^-$ दिन्छ (**pH $> 7$**: $7.1–14$)",
            "**रातो लिटमसलाई निलो (`R → B`)**; फिनोल्फ्थेलिन **गुलाबी (Pink)**; हल्दी रातो–खैरो",
          ],
          [
            "**तटस्थ (Neutral)**",
            "शुद्ध पानी, खाने नुन ($\\text{NaCl}$), चिनी (**pH $= 7$**)",
            "लिटमसको रङ बदल्दैन",
          ],
        ],
        "अम्ल, क्षार र सूचक रङ पहिचान तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Three everyday uses of **Acid-Base Neutralization**:\n1. **Acidity / Indigestion:** Excess stomach HCl is neutralized gently by mild **Antacid** (`Milk of Magnesia` $\\text{Mg(OH)}_2$ or baking soda).\n2. **Bee / Ant Sting:** Bee venom injects acidic **Methanoic (Formic) acid** — rubbing mild basic **Baking Soda** calms the sting! Conversely, **Wasp stings are alkaline**, so mild **Vinegar** relieves them!\n3. **Acidic Soil Farming:** Farmers treat overly acidic soil using basic **Quicklime ($\\text{CaO}$) / Slaked Lime**!",
      ),
    ],
    noteNe: [
      p(
        "**सूचक रट्ने ट्रिक (`ABR`):** **A**cid turns **B**lue litmus **R**ed! अनि फिनोल्फ्थेलिनले क्षार (Base) मा मात्र **गुलाबी (Pink)** रङ दिन्छ र अम्लमा रङ्गहीन नै रहन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Natural acids to memorize: Lemon/Orange = **Citric acid**, Curd/Milk sour = **Lactic acid**, Vinegar = **Acetic acid**, Tamarind = **Tartaric acid**, Ant sting = **Formic/Methanoic acid**.",
      ),
    ],
    exampleNe: [
      p("चार घोलहरू A, B, C, D को pH क्रमशः `2, 7, 9, 13` छ। यीमध्ये **प्रबल अम्ल** र **प्रबल क्षार** कुन–कुन हुन् ?"),
      step(
        1,
        "pH जति कम त्यति प्रबल अम्ल → **A (`pH 2`) प्रबल अम्ल**; pH जति बढी त्यति प्रबल क्षार → **D (`pH 13`) प्रबल क्षार** (`B = तटस्थ`)।",
      ),
    ],
    exampleEn: [
      p("Why does a yellow turmeric curry stain on a white shirt turn reddish-brown when washed with soap?"),
      step(
        1,
        "Turmeric acts as a **natural pH indicator** that stays yellow in acid/neutral but turns **reddish-brown** in alkaline soap solution!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "यदि कुनै अज्ञात घोलले **रातो लिटमस पेपरलाई निलो** र **फिनोल्फ्थेलिनलाई गुलाबी (Pink)** बनाउँछ भने उक्त घोलको प्रकृति र सम्भावित pH के हो ?",
        ),
      ],
      en: [
        p(
          "An unknown aqueous solution turns **red litmus blue** and **phenolphthalein pink**. Identify its nature and likely pH.",
        ),
      ],
      options: [
        opt("a", "प्रबल अम्ल, pH = 2", "Strong Acid, pH = 2"),
        opt("b", "तटस्थ घोल, pH = 7", "Neutral, pH = 7"),
        opt("c", "क्षार (Base/Alkali), pH > 7", "Base (Alkali), pH > 7"),
        opt("d", "अम्लीय लवण, pH = 5", "Acidic salt, pH = 5"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "अम्लले निलो लिटमसलाई रातो बनाउँछ र फिनोल्फ्थेलिन रङ्गहीन रहन्छ।",
            en: "Acids turn blue litmus red and keep phenolphthalein colorless.",
          },
          b: { ne: "तटस्थ घोलले सूचक रङ बदल्दैन।", en: "Neutral solutions trigger no color change." },
          d: { ne: "pH < 7 अम्लीय हुन्छ।", en: "pH 5 is acidic." },
        }),
        explanation: {
          ne: [p("रातो लिटमस निलो पार्ने र फिनोल्फ्थेलिन गुलाबी बनाउने गुण केवल **क्षार (Base, pH $> 7$)** को हो।")],
          en: [
            p(
              "Both turning red litmus blue and phenolphthalein bright pink confirm an **alkaline/basic** solution ($\\text{pH} > 7$).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "fnd-sci-biology",
    code: "fnd-sci-t13-human-digestive-respiratory-circulatory",
    titleNe: "मानव पाचन, श्वसन र रक्तसञ्चार प्रणाली (मुटुका ४ कोठा र धमनी–शिरा)",
    titleEn: "Human Body Systems: Digestion, Breathing Alveoli & 4-Chambered Heart Circulation",
    prefix: "Foundations Biology 13: Body Systems",
    lessonNe: [
      p(
        "हाम्रो शरीर जीवित राख्न तीन प्रमुख प्रणाली सहकार्य गर्छन्: **पाचन प्रणाली** (ठूला खाद्य अणुलाई रगतले सोस्न मिल्ने बनाउने), **श्वसन प्रणाली** ($O_2$ लिई $CO_2$ फाल्ने) र **रक्तसञ्चार प्रणाली** (४-कोठे मुटुमार्फत सारा कोषमा खाना र अक्सिजन पुर्‍याउने)।",
      ),
      table(
        ["प्रणाली र प्रमुख अङ्ग", "महत्त्वपूर्ण कार्य", "परीक्षा स्मरणीय तथ्य"],
        [
          [
            "**पाचन: मुख → आमाशय → सानो आन्द्रा**",
            "स्टार्च पाचन **मुखबाटै (Amylase)**; प्रोटीन **आमाशय (Pepsin+HCl)**; पूर्ण पाचन/अवशोषण **सानो आन्द्रा (Villi)**",
            "**कलेजो (Liver)** बाट निस्कने **पित्त (Bile)** ले चिल्लो (Fat) टुक्र्याउँछ; पानी अवशोषण ठूलो आन्द्रामा",
          ],
          [
            "**श्वसन: नाक → श्वासनली → फोक्सो (Alveoli)**",
            "वायुकोष (**Alveoli**) मा रगत र हावाबीच $O_2 / CO_2$ ग्यास विनिमय",
            "**डायफ्राम (Diaphragm)** तल सर्दा छाती फुलेर सास भित्र जान्छ",
          ],
          [
            "**रक्तसञ्चार: मुटुका ४ कोठा**",
            "दायाँ अलिन्द/निलय (**अशुद्ध $CO_2$ रगत**); बायाँ अलिन्द/निलय (**शुद्ध $O_2$ रगत**)",
            "**धमनी (Artery)**: मुटुबाट बाहिर (शुद्ध, तर Pulmonary अपवाद!); **शिरा (Vein)**: मुटुतिर",
          ],
        ],
        "मानव पाचन, श्वसन र रक्तसञ्चार प्रणालीका मुख्य बुँदा",
      ),
    ],
    lessonEn: [
      p(
        "Trace the complete double-circulation loop cleanly:\n1. Body Deoxygenated blood → Vena Cava → **Right Atrium** → **Right Ventricle** → **Pulmonary Artery** → **Lungs (Alveoli)** oxygenates blood!\n2. Oxygen-rich blood → **Pulmonary Vein** → **Left Atrium** → **Left Ventricle** (thickest muscular wall!) → **Aorta** → whole body!\n\nWatch the famous artery/vein exception: **Pulmonary Artery** carries *deoxygenated* blood to lungs, and **Pulmonary Vein** carries *oxygenated* blood back to the heart!",
      ),
    ],
    noteNe: [
      p(
        "**धमनी र शिरा अपवाद नियम:** सामान्यतया धमनीले शुद्ध रगत बोक्छ तर **फुफ्फुसीय धमनी (Pulmonary Artery)** ले मात्र **अशुद्ध रगत** फोक्सोमा लैजान्छ — अनि **फुफ्फुसीय शिरा** ले शुद्ध रगत मुटुमा ल्याउँछ!",
      ),
    ],
    noteEn: [
      p(
        "Blood cells trio: **RBC** (Haemoglobin carries $O_2$), **WBC** (Soldiers fighting germs/infection), **Platelets** (Clot blood to stop bleeding on cuts!).",
      ),
    ],
    exampleNe: [
      p("खानाको पूर्ण पाचन र रगतमा पौष्टिक तत्त्वको मुख्य अवशोषण मानव पाचन नलीको कुन भागमा र कस्तो संरचनाले गर्दछ ?"),
      step(
        1,
        "**सानो आन्द्रा (Small Intestine)** मा, जहाँ लाखौँ औँलाजस्ता **Villi** ले अवशोषण सतह क्षेत्रफल धेरै गुणा बढाउँछन्।",
      ),
    ],
    exampleEn: [
      p("Why is the left ventricle's muscular wall far thicker than the right ventricle's?"),
      step(
        1,
        "Because the right ventricle pumps blood only to nearby lungs, whereas the **left ventricle pumps oxygenated blood at high pressure to the entire body**!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "रगतमा चोट लाग्दा बग्ने रगत जमाएर रोक्ने (**Clotting**) र कीटाणुसँग लडी रोगबाट बचाउने (**Immunity**) रक्तकणिका जोडी क्रमशः कुन हुन् ?",
        ),
      ],
      en: [
        p(
          "Which blood components handle **blood clotting** at wounds and **fighting infections** respectively?",
        ),
      ],
      options: [
        opt("a", "RBC र Platelets", "RBCs and Platelets"),
        opt("b", "Platelets र WBC", "Platelets and WBCs"),
        opt("c", "Plasma र RBC", "Plasma and RBCs"),
        opt("d", "WBC र RBC", "WBCs and RBCs"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "RBC ले अक्सिजन ओसारपसार गर्छ, रोगसँग लड्ने WBC हो।",
            en: "RBCs transport oxygen, not fight infections.",
          },
          c: { ne: "Plasma रगतको तरल भाग हो।", en: "Plasma is liquid matrix." },
          d: { ne: "क्रम उल्टो र गलत कार्य छ।", en: "Incorrect functions." },
        }),
        explanation: {
          ne: [
            p(
              "**Platelets** ले चोटमा रगत जमाउँछ (Clotting) र **WBC (सेता रक्तकोष)** ले जीवाणुसँग लडी प्रतिरक्षा प्रदान गर्छन्।",
            ),
          ],
          en: [
            p(
              "**Platelets** trigger clotting to seal wounds, while **White Blood Cells (WBCs)** defend against pathogens.",
            ),
          ],
        },
      },
    },
  },
];

/**
 * Wave 9 Expansion (Part B) — 2 CTEVT Entrance + 2 First-Aid/Earthquake & Digital Citizen topics
 * under `nepal-entrance-loksewa` (`ent-ioe-cee-core` x2 & `ent-life-core` x2).
 */
export const WAVE9_CTEVT_CITIZEN_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "ent-ioe-cee-core",
    code: "ent-ctevt-t8-ctevt-pcl-diploma-maths-science-prep",
    titleNe: "CTEVT प्रवेश तयारी (PCL Nursing, HA, Engineering Diploma): गणित र विज्ञान सार",
    titleEn: "CTEVT Diploma / PCL Entrance Prep (Staff Nurse, HA, Overseer): Maths & Science Core",
    prefix: "CTEVT Entrance: Maths & Science",
    lessonNe: [
      p(
        "SEE पश्चात् **CTEVT** अन्तर्गत **PCL Nursing (स्टाफ नर्स), Health Assistant (HA), Pharmacy, Lab, र Diploma in Civil/Computer/Electrical Engineering** को प्रवेश परीक्षा (प्रायः **Maths, Science र English** बराबर अंकभार!) मा कक्षा १० SEE कै अवधारणा द्रुत **MCQ** ढाँचामा सोधिन्छन्।",
      ),
      table(
        ["CTEVT विषय खण्ड", "शीर्ष दोहोरिने प्रश्न क्षेत्र", "द्रुत परीक्षा तथ्य / सूत्र"],
        [
          [
            "**Maths (अंकगणित + ज्यामिति)**",
            "चक्रवृद्धि ब्याज, छुट/VAT, अनुपात, क्षेत्रमिति, $a^x = b$, त्रिभुज कोण",
            "यदि $2^{x+1} = 16 \\implies x = 3$; गोलो/वृत्त र बेलना आयतन",
          ],
          [
            "**Physics (बल, प्रकाश, विद्युत्)**",
            "$P = \\frac{F}{A}$, आर्किमिडिज सिद्धान्त, $Q = mc\\Delta t$, लेन्स/पावर $P = \\frac{1}{f(\\text{m})}$, $V=IR$",
            "$2\\,\\text{D}$ उत्तल लेन्सको फोकल लम्बाइ $= +0.5\\text{ m} = +50\\text{ cm}$",
          ],
          [
            "**Chemistry (तत्त्व, ग्यास, अम्ल)**",
            "आधुनिक आवधिक तालिका (Groups 1–18), $NH_3 / CO_2$ बनाउने विधि, अल्केन $C_n H_{2n+2}$",
            "सोडा-वाटरमा $CO_2$; इथेनोल $= C_2H_5OH$; Bleaching powder $\\text{CaOCl}_2$",
          ],
          [
            "**Biology (PCL Health विशेष)**",
            "कोषिकाङ्ग (माइटोकोन्ड्रिया = Powerhouse), रक्तसमूह, माइटोसिस vs मियोसिस, भिटामिन कमी",
            "भिटामिन D कमी = Rickets; रगत नजम्ने = **भिटामिन K** / Hemophilia",
          ],
        ],
        "CTEVT प्रवेश परीक्षा (Health र Engineering दुवै समूह) मुख्य पाठ्यक्रम सार",
      ),
    ],
    lessonEn: [
      p(
        "Quick high-score strategy for CTEVT Entrance MCQs:\n1. **Check SI Units Before Dividing:** Convert focal length `cm → m` (`f = 25 cm = 0.25 m → Power = 1 / 0.25 = +4 D`); convert `kWh` electrical energy bills (`1 Unit = 1 kWh = 3.6 × 10⁶ J`).\n2. **CTEVT Health Biology Must-Knows:** **Vitamin A** (Night blindness), **Vitamin B₁** (Beriberi), **Vitamin C** (Scurvy), **Vitamin D** (Rickets), **Vitamin K** (Clotting), **Iodine** (Goitre), **Iron** (Anaemia)!\n3. **Geometry Circle & Mensuration Shortcuts:** Inscribed angle is HALF the central angle standing on the same arc; opposite angles of a cyclic quadrilateral sum to $180^\\circ$!",
      ),
    ],
    noteNe: [
      p(
        "**CTEVT भौतिकशास्त्र ट्रिक:** लेन्सको पावर ($P$) र फोकल लम्बाइ ($f$) सम्बन्धमा $f$ सधैँ **मिटर (m)** मा राख्नुपर्छ — जस्तै $f = +20\\text{ cm} = 0.2\\text{ m} \\implies P = \\frac{1}{0.2} = +5\\text{ D}$!",
      ),
    ],
    noteEn: [
      p(
        "Chemistry gas test check: **$CO_2$** turns limewater milky (`CaCO₃`), **$H_2$** burns with a `'pop'` sound, and **$NH_3$** turns damp red litmus blue!",
      ),
    ],
    exampleNe: [
      p("यदि एउटा उत्तल लेन्सको फोकल लम्बाइ $+25\\text{ cm}$ छ भने त्यसको **पावर (Power in Dioptre)** कति हुन्छ ?"),
      step(1, "$f = +25\\text{ cm} = +0.25\\text{ m}$।"),
      step(2, "$P = \\frac{1}{f} = \\frac{1}{0.25} = \\mathbf{+4\\text{ D}}$।"),
    ],
    exampleEn: [
      p("Match the organism type causing Tuberculosis (TB), Typhoid, Malaria, and Ringworm cleanly."),
      step(1, "TB & Typhoid = **Bacteria**; Malaria (*Plasmodium*) = **Protozoa**; Ringworm = **Fungus**!"),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एउटा उत्तल लेन्सको केन्द्रीकरण दूरी (Focal length) **$+50\\text{ cm}$** छ भने सो लेन्सको **क्षमता / पावर (Dioptre मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A convex lens has focal length **$+50\\text{ cm}$**. Calculate its **Optical Power (in Dioptres)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 2,
        tolerance: 0,
        explanation: {
          ne: [p("$f = +50\\text{ cm} = +0.5\\text{ m} \\implies P = \\frac{1}{0.5} = +2\\text{ D}$।")],
          en: [p("$f = 0.5\\text{ m}$, so $P = 1 / 0.5 = +2\\text{ D}$.")],
        },
      },
    },
  },
  {
    parentCode: "ent-ioe-cee-core",
    code: "ent-ctevt-t9-ctevt-english-gk-scholarship-guide",
    titleNe: "CTEVT छात्रवृत्ति र अंग्रेजी प्रवेश खण्ड: Grammar Traps, Idioms र परीक्षा रणनीति",
    titleEn: "CTEVT Classified Scholarship Guide & Entrance English Grammar Essentials",
    prefix: "CTEVT Entrance: English & Scholarship",
    lessonNe: [
      p(
        "CTEVT को **वर्गीकृत छात्रवृत्ति (Classified Scholarship)** तथा शुल्क तिरेर पढ्ने सिट दुवैमा छनोट हुन केवल SEE अंक मात्र होइन, **CTEVT प्रवेश परीक्षाको कुल प्राप्ताङ्क + सरकारी विद्यालय / समावेशी कोटा कागजात** निर्णायक हुन्छन्। अंग्रेजी खण्डमा Prepositions, Concord, Voice र Conditionals बाट १–१ अंकका सीधा MCQ आउँछन्।",
      ),
      table(
        ["अंग्रेजी MCQ नियम", "फँसाउने गलत विकल्प", "शुद्ध उत्तर सूत्र"],
        [
          [
            "**`One of the + Noun`**",
            "`One of my friend *are* coming.`",
            "`One of the + Plural Noun + Singular Verb` (*One of my **friends is**...*)",
          ],
          [
            "**Fixed Prepositions**",
            "`good *in* maths`, `married *with*`, `senior *than*`",
            "**`good at`**, **`married to`**, **`senior / junior / prefer to`**!",
          ],
          [
            "**Conditional Type 2/3**",
            "`If I *was* rich...` / `If she studied, she *would have* passed.`",
            "`If + V2/were → **would + V1**`; `If + had V3 → **would have + V3**`",
          ],
          [
            "**Question Tag**",
            "`Let's go, *will we*?` / `I am late, *amn't I*?`",
            "`Let's → **shall we?**`; `I am → **aren't I?**`; `Nobody → **did they?**`",
          ],
        ],
        "CTEVT / SEE पछि प्रवेश परीक्षामा सर्वाधिक दोहोरिने अंग्रेजी नियम",
      ),
    ],
    lessonEn: [
      p(
        "Maximize your CTEVT Exam Score & Scholarship chances cleanly:\n1. **No Negative Marking Advantage:** Unlike IOE/CEE negative marking (`-10%`/`-25%` penalties), standard CTEVT entrance MCQs carry **no negative marks for guessing** — never leave an OMR bubble blank!\n2. **Classified vs Full-Fee Forms:** Read CTEVT official notices carefully for quota documents (Community School SLC/SEE verification, Dalit/Janajati/Madhesi/Backward District certifications) BEFORE deadline submission.\n3. **Word-Power Boost:** Watch homophones & commonly confused pairs: *accept vs except*, *affect (verb) vs effect (noun)*, *principal (head) vs principle (rule)*, *stationary (still) vs stationery (paper/pens)*!",
      ),
    ],
    noteNe: [
      p(
        "**स्पेसल अंग्रेजी जोडी:** **`Stationery`** (`e` for envelopes/pens = कापी–कलम पसल) र **`Stationary`** (`a` for at rest = स्थिर); अनि **`Principal`** (प्रधानाध्यापक/मूलधन) र **`Principle`** (सिद्धान्त) कहिल्यै नबिर्सनुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Preposition certainty check: Use **`senior to`**, **`junior to`**, **`inferior to`**, **`superior to`**, and **`prefer coffee to tea`** — NEVER *than* with Latin `-ior` comparatives!",
      ),
    ],
    exampleNe: [
      p(
        "शुद्ध विकल्प भर्नुहोस्: *Each of the two applicants ______ submitted their SEE certificate, and Gita prefers Nursing ______ Pharmacy.*",
      ),
      step(1, "`Each of...` एकवचन भएकाले **`has`**, र `prefer` सँग **`to`** → `has / to`।"),
    ],
    exampleEn: [
      p("Distinguish *affect* vs *effect* inside health science."),
      step(
        1,
        "Poor sanitation **affects** (verb) public health; clean water has a positive **effect** (noun) on immunity!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("प्रवेश परीक्षा अंग्रेजी व्याकरणअनुसार पूर्णतः शुद्ध वाक्य छान्नुहोस्:")],
      en: [p("Pick the grammatically error-free sentence for CTEVT / Diploma Entrance English:")],
      options: [
        opt("a", "One of my classmate are senior than me.", "One of my classmate are senior than me."),
        opt(
          "b",
          "One of my classmates is senior to me, and she prefers Anatomy to Chemistry.",
          "One of my classmates is senior to me, and she prefers Anatomy to Chemistry.",
        ),
        opt("c", "Each of the nurses were good in first aid.", "Each of the nurses were good in first aid."),
        opt(
          "d",
          "We bought stationary items from the principal's principle.",
          "We bought stationary items from the principal's principle.",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'classmate' बहुवचन र 'is', अनि 'senior to' हुनुपर्छ।",
            en: "Needs plural noun, singular 'is', and 'senior to'.",
          },
          c: {
            ne: "'Each of' सँग 'was' र 'good at' आउँछ।",
            en: "'Each' takes 'was', and skill takes 'good at'.",
          },
          d: {
            ne: "'stationery' (कापीकलम) हिज्जे अशुद्ध छ।",
            en: "'stationary' means unmoving rather than writing supplies.",
          },
        }),
        explanation: {
          ne: [
            p(
              "`One of my classmates is` (बहुवचन नाम + एकवचन क्रिया), `senior to` र `prefers ... to` तीनै नियम सही छन्।",
            ),
          ],
          en: [
            p(
              "**One of + plural noun + singular verb**, **senior to**, and **prefers X to Y** are all exact.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-life-core",
    code: "ent-life-t8-first-aid-cpr-earthquake-preparedness-nepal",
    titleNe: "प्राथमिक उपचार (First Aid) र नेपाल भूकम्प सुरक्षा: जलन, रक्तस्राव, CPR र झट्का",
    titleEn: "Nepal Disaster Preparedness & First Aid: Earthquake Drop-Cover-Hold, Burns, Bleeding & CPR",
    prefix: "Life Skills 8: First Aid & Quake Safety",
    lessonNe: [
      p(
        "नेपाल भूकम्पीय जोखिमयुक्त हिमाली क्षेत्र भएकाले प्रत्येक नागरिक र विद्यार्थीलाई **भूकम्प आउँदाको गोल्डेन रूल (झुक्नुहोस्–छोप्नुहोस्–समात्नुहोस्)**, **आगो/पानी जलन (Burn)**, **तीव्र रक्तस्राव नियन्त्रण**, र **CPR (Cardiopulmonary Resuscitation)** को सही जीवनरक्षक सीप आउनुपर्छ।",
      ),
      table(
        ["आपत्कालीन अवस्था", "गलत / खतरनाक लोक-धारणा (नगर्नुहोस्!)", "वैज्ञानिक सही प्राथमिक उपचार"],
        [
          [
            "**भूकम्प आउँदा (भवनभित्र)**",
            "दौडेर सिँढी वा लिफ्टतिर भाग्नु / झ्यालबाट हाम फाल्नु",
            "**Drop, Cover, and Hold On**: बलियो टेबुलमुनि वा भित्री भित्ता कुनामा टाउको जोगाई अँठ्याउनुहोस्!",
          ],
          [
            "**आगो वा तातो पानीले पोल्दा**",
            "टुथपेस्ट, गोबर, घिउ, मसी वा बरफ दल्नु (संक्रमण बढाउँछ!)",
            "**तुरुन्तै २० मिनेटसम्म सफा चिसो बगिरहेको धाराको पानीले पखाल्ने** र सफा कपडाले हल्का छोप्ने!",
          ],
          [
            "**गहिरो काटिई रक्तस्राव हुँदा**",
            "चूर्ण/सुर्ती/माटो हाल्नु वा कसेर रगत रोक्ने डोरी बाँध्नु",
            "सफा कपडा/गजले घाउमा **सिधा बलियो चाप (Direct Pressure)** दिई अङ्ग माथि उठाउने",
          ],
          [
            "**अचेत भई सास/धड्कन रोकिँदा**",
            "मुखमा पानी खन्याउनु (फोक्सोमा पसी झन् घातक!)",
            "१०२/१०० मा फोन गरी छातीको बीचमा **प्रति मिनेट १००–१२० को गतिमा सिधा थिच्ने (Hands-Only CPR)**!",
          ],
        ],
        "नेपालका घर, विद्यालय र सडकमा जान्नै पर्ने ४ जीवनरक्षक प्राथमिक उपचार नियम",
      ),
    ],
    lessonEn: [
      p(
        "Debunk dangerous myths and act calmly in those critical first 5 minutes before an ambulance (`102`) arrives:\n1. **Choking Rescue (Conscious Adult):** Deliver **5 firm back blows** between shoulder blades + **5 upward abdominal thrusts (Heimlich maneuver)** right above the navel.\n2. **Snakebite in Terai / Hills (CRITICAL NEPAL RULE):** Do **NOT** cut the wound, do **NOT** try sucking venom out, and do **NOT** tie tight narrow ropes! Keep the victim **calm and completely still** (movement pumps venom faster), immobilize the bitten limb gently below heart level, and rush immediately to the nearest Anti-Snake Venom hospital!\n3. **Family Quake Go-Bag (`झटपट झोला`):** Flashlight, extra battery/powerbank, whistle, bottled water, dry biscuits, essential meds, ORS packets, and copies of citizenship/certificates.",
      ),
    ],
    noteNe: [
      p(
        "**नेपाल आपत्कालीन नम्बर र सर्प दंश नियम:** प्रहरी **१००**, दमकल **१०१**, एम्बुलेन्स **१०२**, बाल हेल्पलाइन **१०९८**! अनि **सर्पले टोक्दा घाउ कहिल्यै नचिर्नुहोस् र चुसेर विष निकाल्ने कोसिस नगर्नुहोस्** — बिरामीलाई शान्त स्थिर राखी तुरुन्त अस्पताल लैजानुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Never give liquids to an unconscious person (`risk of fatal choking!`), and never apply butter or toothpaste onto a fresh kitchen burn (`cool running tap water for 20 minutes only`!).",
      ),
    ],
    exampleNe: [
      p("भान्छामा तातो तेल वा उम्लिएको पानीले हातमा पोल्दा तुरुन्तै र सही पहिलो उपचार के गर्नुपर्दछ ?"),
      step(
        1,
        "कुनै टुथपेस्ट वा तेल नलगाई **१५–२० मिनेटसम्म चिसो (बरफ होइन!) बगिरहेको धाराको सफा पानी** खन्याएर पोलेको भाग चिस्याउनुहोस् र सफा नटाँसिने कपडाले छोपी चिकित्सककहाँ जानुहोस्।",
      ),
    ],
    exampleEn: [
      p(
        "Why are stairs and elevators among the most dangerous places to run during active earthquake shaking?",
      ),
      step(
        1,
        "Stairwells often shear away first under lateral shaking, elevators jam when power cuts, and running risks falling glass/masonry — **Drop, Cover, and Hold On** protects vital head/neck until shaking stops!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("भान्छामा तातो पानी वा तेलले छाला पोलेमा (Burn हुँदा) तुरुन्तै गरिने **सबैभन्दा सुरक्षित प्राथमिक उपचार** कुन हो ?"),
      ],
      en: [
        p(
          "What is the medically recommended **immediate First Aid** for a minor or moderate kitchen scald/thermal burn?",
        ),
      ],
      options: [
        opt("a", "तुरुन्तै टुथपेस्ट वा घिउ बाक्लो गरी दल्नु", "Apply thick toothpaste or butter immediately"),
        opt(
          "b",
          "पोलेको भागमा १५–२० मिनेटसम्म सफा चिसो बगिरहेको धाराको पानी खन्याउनु",
          "Cool the burn under clean running cool tap water for 15–20 minutes",
        ),
        opt("c", "फफोका (Blisters) सुईले तुरुन्तै फुटाइदिनु", "Pop any blisters immediately with a pin"),
        opt("d", "सीधै बरफको ढिक्का रगड्नु", "Rub direct ice cubes hard onto the skin"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "टुथपेस्ट र घिउले ताप भित्रै थुनेर घाउ गहिरो र संक्रमित बनाउँछन्।",
            en: "Pastes and oils trap heat inside tissue and invite infection.",
          },
          c: {
            ne: "फफोका फोड्दा खुला घाउमा संक्रमण प्रवेश गर्छ।",
            en: "Popping blisters breaks sterile skin protection.",
          },
          d: {
            ne: "सीधै बरफले छालाको तन्तु झन् क्षति (Frost damage) गर्छ।",
            en: "Direct ice worsens tissue necrosis.",
          },
        }),
        explanation: {
          ne: [p("**१५–२० मिनेट बगिरहेको सफा चिसो पानी** ले छाला भित्रको ताप सुरक्षित रूपमा घटाउँछ र क्षति कम गर्छ।")],
          en: [
            p(
              "**Cool (not icy) running water for 15–20 minutes** safely dissipates trapped thermal heat without contaminating tissue.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-life-core",
    code: "ent-life-t9-nepali-typing-online-gov-services-nagarik-app",
    titleNe: "नेपाल डिजिटल नागरिक मार्गदर्शिका: नागरिक एप (Nagarik App), PAN, राहदानी र अनलाइन सेवा",
    titleEn: "Digital Citizen Nepal Guide: Nagarik App, Online PAN, National ID, Driving & Passport",
    prefix: "Life Skills 9: Digital Citizen Nepal",
    lessonNe: [
      p(
        "सरकारी कार्यालयमा दलाल वा लामो लाइन बिना नै घरबाटै धेरै सार्वजनिक सेवा लिन नेपाल सरकारले **नागरिक एप (Nagarik App)** र आधिकारिक अनलाइन पोर्टलहरू सञ्चालन गरेको छ। डिजिटल साक्षरताको आधारभूत नियम जान्दा समय र पैसा दुवै जोगिन्छ!",
      ),
      table(
        ["नागरिक सेवा", "आधिकारिक अनलाइन माध्यम", "के र कसरी सहजै हुन्छ ?"],
        [
          [
            "**नागरिक एप (Nagarik App)**",
            "आफ्नै नाममा दर्ता **SIM कार्ड** बाट प्रमाणीकरण",
            "नागरिकता विवरण, शैक्षिक प्रमाणपत्र (SEE/+2), मतदाता परिचयपत्र, **तत्काल PAN नम्बर दर्ता!**",
          ],
          [
            "**स्थायी लेखा नम्बर (PAN)**",
            "Nagarik App वा `ird.gov.np`",
            "बैङ्क खाता, शेयर/लाभांश कर मिलान, छात्रवृत्ति र जागिरको तलबको लागि **निःशुल्क ९-अंकीय PAN**",
          ],
          [
            "**विद्युतीय राहदानी (e-Passport)**",
            "`nepalpassport.gov.np` (राष्ट्रिय परिचयपत्र NID नं. सहित)",
            "Pre-enrollment अनलाइन मिति छनोट + बायोमेट्रिक र डिजिटल भुक्तानी (विचौलिया नचाहिने!)",
          ],
          [
            "**सवारी चालक अनुमतिपत्र / कर**",
            "DOTM पोर्टल र ConnectIPS / वालेट Bluebook कर",
            "नयाँ/नवीकरण अनलाइन आवेदन, लिङ्क रसिद र डिजिटल ट्र्याकिङ",
          ],
        ],
        "नेपालमा अनलाइन सार्वजनिक सेवा र ई-गभर्नेन्स प्रयोग पुस्तिका",
      ),
    ],
    lessonEn: [
      p(
        "Avoid common hurdles across Nepal's digital public portals cleanly:\n1. **SIM Ownership Requirement (Crucial!):** **Nagarik App** verifies your identity by matching your **Citizenship Number** directly against your **own registered NTC / Ncell SIM KYC** — if your phone SIM is registered under a parent's/friend's name, visit your telecom center first to transfer ownership to your Citizenship!\n2. **Verify Official `.gov.np` Domains ONLY:** Legitimate Nepalese government portals end strictly in **`.gov.np`** (`ird.gov.np`, `nepalpassport.gov.np`, `psc.gov.np`, `neb.gov.np`). Never pay middlemen fees on lookalike `.com` ad links!\n3. **Keep Digital Document Vault Safely:** Scan high-resolution Citizenship, SEE/NEB Marks Sheet, Transcript, and Passport neatly into one 2FA-protected Cloud Drive folder for instant uploads.",
      ),
    ],
    noteNe: [
      p(
        "**नागरिक एप चलाउने पहिलो शर्त:** तपाईंको मोबाइलको **SIM कार्ड तपाईंको आफ्नै नागरिकताको नाममा दर्ता** भएको हुनुपर्छ, अनि मात्र नागरिक एपले स्वतः विवरण लिंक गरी **१ क्लिकमा PAN निकाल्ने** र प्रमाणपत्र देखाउने सुविधा दिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Authentic portal rule: Every genuine federal/local government portal in Nepal uses the official **`.gov.np`** top-level domain — never enter citizenship scans or fees on unofficial `.com` clones!",
      ),
    ],
    exampleNe: [
      p(
        "यदि कोई विद्यार्थीले आफ्नो मोबाइलमा नागरिक एप दर्ता गर्न खोज्दा 'SIM तपाईंको नाममा छैन' देखायो र उता नयाँ व्यक्तिगत PAN पनि चाहिएको छ भने उसले पहिले के गर्नुपर्छ ?",
      ),
      step(
        1,
        "पहिलो चरण: नजिकको **Nepal Telecom वा Ncell केन्द्र** मा सक्कल नागरिकता लिई SIM आफ्नो नाममा नामसारी/KYC अद्यावधिक गर्ने।",
      ),
      step(
        2,
        "दोस्रो चरण: त्यसपछि **Nagarik App** लगइन गरी भित्रैबाट **निःशुल्क व्यक्तिगत PAN** वा `ird.gov.np` बाट अनलाइन आवेदन गर्ने!",
      ),
    ],
    exampleEn: [
      p(
        "What single domain ending distinguishes every genuine Government of Nepal e-service portal from unofficial middleman sites?",
      ),
      step(
        1,
        "The official reserved **`*.gov.np`** domain suffix (e.g., `ird.gov.np`, `psc.gov.np`, `nepalpassport.gov.np`).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "नेपाल सरकारको आधिकारिक अनलाइन पोर्टल (जस्तै राहदानी, आन्तरिक राजस्व PAN वा लोकसेवा) चिन्न र नक्कली विचौलिया वेबसाइटबाट बच्न कुन आधिकारिक **Domain Ending** जाँच्नुपर्छ ?",
        ),
      ],
      en: [
        p(
          "Which official domain ending verifies genuine Government of Nepal digital service portals (Passport, IRD PAN, Loksewa) over unofficial `.com` clones?",
        ),
      ],
      options: [
        opt("a", ".com.np वा .biz", ".com.np or .biz"),
        opt("b", ".gov.np", ".gov.np"),
        opt("c", ".net.org", ".net.org"),
        opt("d", ".free-nepal.xyz", ".free-nepal.xyz"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "'.com.np' व्यापारिक र निजी संस्थाका लागि हो।", en: "'.com.np' is commercial/private." },
          c: { ne: "सरकारी डोमेन होइन।", en: "Not an official Nepal govt suffix." },
          d: { ne: "यस्ता असुरक्षित डोमेन प्रायः ठगी वा नक्कली हुन्छन्।", en: "Random domains pose scam risks." },
        }),
        explanation: {
          ne: [
            p(
              "नेपाल सरकारका सबै आधिकारिक निकायको वेबसाइट अनिवार्य **`.gov.np`** मा अन्त्य हुन्छ (`ird.gov.np`, `nepalpassport.gov.np`)।",
            ),
          ],
          en: [
            p(
              "Official Nepal public institutions exclusively operate under the restricted **`.gov.np`** domain space.",
            ),
          ],
        },
      },
    },
  },
];

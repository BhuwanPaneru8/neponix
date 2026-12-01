import { callout, type DigitalTopicSpec, list, m, opt, p, step, table, whyWrong } from "./helpers.js";

/**
 * School Foundations (Grades 6–9 & BLE Grade 8) — 18 topic-by-topic bilingual modules.
 * Designed for crystal-clear self-study across Nepal school foundations.
 */
export const OPEN_FOUNDATIONS_TOPICS: DigitalTopicSpec[] = [
  // ── Unit 1: Number Systems, Fractions & Percentages ────────────────────────
  {
    parentCode: "fnd-math-numbers",
    code: "fnd-math-t1-hcf-lcm-factors",
    titleNe: "म.स. (HCF), ल.स. (LCM) र अभाज्य गुणनखण्ड",
    titleEn: "Prime Factorisation, HCF & LCM Foundations",
    prefix: "Foundations Math 1: Prime Factors, HCF & LCM",
    lessonNe: [
      p(
        "कुनै संख्यालाई अभाज्य संख्या ($2, 3, 5, 7, 11\\dots$) को गुणनफलका रूपमा लेख्नु नै **अभाज्य गुणनखण्ड (Prime Factorisation)** हो।",
      ),
      list([
        "**म.स. (HCF — Highest Common Factor):** दिइएका संख्याहरूलाई पूरै भाग लाग्ने सबैभन्दा ठुलो साझा गुणनखण्ड (न्यूनतम घात भएका साझा अभाज्यहरूको गुणनफल)।",
        "**ल.स. (LCM — Lowest Common Multiple):** दिइएका प्रत्येक संख्याले भाग जाने सबैभन्दा सानो गुणज (सबै अभाज्यहरूको उच्चतम घातको गुणनफल)।",
      ]),
      m("\\text{पहिलो संख्या} \\times \\text{दोस्रो संख्या} = \\text{HCF} \\times \\text{LCM}"),
    ],
    lessonEn: [
      p(
        "**Prime factorisation** breaks any whole number down into a unique product of prime numbers ($2, 3, 5, 7, 11, \\dots$). From prime powers:",
      ),
      list([
        "**HCF (Greatest Common Divisor):** Multiply the **smallest powers** of primes common to *all* given numbers.",
        "**LCM (Lowest Common Multiple):** Multiply the **highest powers** of *every* prime appearing in any given number.",
      ]),
      m("a \\times b = \\text{HCF}(a, b) \\times \\text{LCM}(a, b)"),
    ],
    noteNe: [
      callout(
        "tip",
        "$1$ न त अभाज्य (Prime) हो न त संयुक्त (Composite) संख्या हो; **$2$** एकमात्र जोर अभाज्य संख्या हो।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**1 is neither prime nor composite**, and **2 is the only even prime number**. For dividing into equal packets/tiles use **HCF**; for bells ringing together or cyclic events use **LCM**.",
      ),
    ],
    exampleNe: [
      p("$24$ र $36$ को म.स. (HCF) र ल.स. (LCM) पत्ता लगाउनुहोस्।"),
      step(1, "$24 = 2^3 \\times 3^1$, र $36 = 2^2 \\times 3^2$।"),
      step(2, "साझा न्यूनतम घात: $\\text{HCF} = 2^2 \\times 3^1 = 12$।"),
      step(3, "उच्चतम घात: $\\text{LCM} = 2^3 \\times 3^2 = 8 \\times 9 = 72$।"),
    ],
    exampleEn: [
      p(
        "Two school bells ring every $12$ minutes and $18$ minutes. If they ring together at 10:00 AM, when will they ring together next?",
      ),
      step(1, "We need a common multiple after 10:00 AM $\\implies$ find $\\text{LCM}(12, 18)$."),
      step(
        2,
        "$12 = 2^2 \\times 3$, $18 = 2 \\times 3^2 \\implies \\text{LCM} = 2^2 \\times 3^2 = 36\\text{ min}$ (10:36 AM).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("$18$ र $24$ को ल.स. (LCM) कति हुन्छ ?")],
      en: [p("Find the LCM of $18$ and $24$.")],
      answer: {
        type: "numeric",
        value: 72,
        tolerance: 0,
        explanation: {
          ne: [
            p("$18 = 2 \\times 3^2$ र $24 = 2^3 \\times 3 \\implies \\text{LCM} = 2^3 \\times 3^2 = 72$।"),
          ],
          en: [p("$18 = 2 \\times 3^2$ and $24 = 2^3 \\times 3 \\implies \\text{LCM} = 8 \\times 9 = 72$.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-math-numbers",
    code: "fnd-math-t2-integers-bodmas-fractions",
    titleNe: "पूर्ण संख्या, BODMAS र भिन्नको जोड–घटाउ",
    titleEn: "Integers, BODMAS Order & Fraction Operations",
    prefix: "Foundations Math 2: Integers, BODMAS & Fractions",
    lessonNe: [
      p(
        "एकभन्दा बढी गणितीय चिह्न भएको हिसाब सधैँ **BODMAS** क्रमअनुसार हल गरिन्छ: **Brackets (कोष्ठक) → Of/Orders (का/घात) → Division (भाग) → Multiplication (गुणन) → Addition (जोड) → Subtraction (घटाउ)**।",
      ),
      table(
        ["नियम", "पूर्णांक गुणन/भाग", "उदाहरण"],
        [
          ["समान चिह्न", "$(+) \\times (+) = +,\\quad (-) \\times (-) = +$", "$(-3) \\times (-4) = +12$"],
          ["विपरीत चिह्न", "$(+) \\times (-) = -,\\quad (-) \\times (+) = -$", "$(-15) \\div (+3) = -5$"],
          [
            "भिन्न जोड",
            "$\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}$",
            "$\\frac{1}{3} + \\frac{1}{4} = \\frac{7}{12}$",
          ],
        ],
        "चिह्न र भिन्नका आधारभूत नियम",
      ),
    ],
    lessonEn: [
      p(
        "Always evaluate multi-step arithmetic from left to right following **BODMAS** (**B**rackets, **O**rders/Exponents, **D**ivision & **M**ultiplication, **A**ddition & **S**ubtraction):",
      ),
      table(
        ["Rule", "Pattern", "Example"],
        [
          ["Same signs", "$(-a) \\times (-b) = +ab$", "$(-4) \\times (-5) = +20$"],
          ["Opposite signs", "$(-a) \\times (+b) = -ab$", "$(-18) \\div 6 = -3$"],
          [
            "Fraction addition",
            "Equalise denominators via LCM",
            "$\\frac{2}{3} + \\frac{1}{6} = \\frac{4+1}{6} = \\frac{5}{6}$",
          ],
        ],
        "Integers & Fraction Basics",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "भिन्न जोड्दा कहिल्यै अंश र हर सिधै नजोड्नुहोस् ($\\frac{1}{2} + \\frac{1}{3} \\neq \\frac{2}{5}$) — पहिले हरको ल.स. लिनुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Never add denominators directly when adding fractions ($\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}$, NOT $\\frac{2}{5}$). Note also that Division and Multiplication share equal left-to-right priority.",
      ),
    ],
    exampleNe: [
      p("सरल गर्नुहोस्: $12 - 2 \\times (3 + 4) \\div 7$"),
      step(1, "कोष्ठक भित्र: $3 + 4 = 7 \\implies 12 - 2 \\times 7 \\div 7$।"),
      step(2, "गुणन र भाग बायाँबाट दायाँ: $2 \\times 7 = 14$, र $14 \\div 7 = 2$।"),
      step(3, "घटाउ: $12 - 2 = 10$।"),
    ],
    exampleEn: [
      p("Evaluate: $20 - 3 \\times [4 + (-2)] + 6 \\div 2$."),
      step(1, "Brackets first: $4 + (-2) = 2$."),
      step(2, "Multiply & divide: $3 \\times 2 = 6$ and $6 \\div 2 = 3 \\implies 20 - 6 + 3$."),
      step(3, "Add/subtract left to right: $14 + 3 = 17$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("BODMAS नियम प्रयोग गरी मान निकाल्नुहोस्: $18 - 12 \\div 3 \\times 2$")],
      en: [p("Evaluate using BODMAS: $18 - 12 \\div 3 \\times 2$")],
      answer: {
        type: "numeric",
        value: 10,
        tolerance: 0,
        explanation: {
          ne: [p("पहिले भाग ($12 \\div 3 = 4$), अनि गुणन ($4 \\times 2 = 8$), अन्त्यमा $18 - 8 = 10$।")],
          en: [
            p(
              "Division first left-to-right ($12 \\div 3 = 4$), then $4 \\times 2 = 8$, leaving $18 - 8 = 10$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "fnd-math-numbers",
    code: "fnd-math-t3-ratio-proportion-percent",
    titleNe: "अनुपात, समानुपात, ऐकिक नियम र प्रतिशत",
    titleEn: "Ratio, Proportion, Unitary Method & Percentages",
    prefix: "Foundations Math 3: Ratio, Unitary & Percentage",
    lessonNe: [
      p(
        "समान एकाइका दुई राशिको तुलना **अनुपात ($a:b = \\frac{a}{b}$)** हो। प्रतिशत अर्थात् प्रति सय ($x\\% = \\frac{x}{100}$) ले भिन्न र दशमलवलाई एउटै मानकमा जोड्छ:",
      ),
      m(
        "\\text{प्रतिशत} = \\frac{\\text{भाग}}{\\text{जम्मा}} \\times 100\\%, \\qquad \\frac{a}{b} = \\frac{c}{d} \\implies a \\cdot d = b \\cdot c",
      ),
    ],
    lessonEn: [
      p(
        "A **ratio** $a:b$ compares two quantities in the **same units**, while a **percentage** expresses any fraction out of $100$ ($x\\% = \\frac{x}{100}$). In the **Unitary Method**, always find the value for **1 unit** first:",
      ),
      m(
        "x\\text{ items cost } C \\implies 1\\text{ item} = \\frac{C}{x}, \\qquad \\text{Percent} = \\frac{\\text{Part}}{\\text{Whole}} \\times 100\\%",
      ),
    ],
    noteNe: [
      p("रू. $2$ र $50$ पैसाको अनुपात निकाल्दा दुवैलाई पैसामा ($200:50 = 4:1$) बदलिसकेपछि मात्र सरल बनाउनुहोस्।"),
    ],
    noteEn: [
      p(
        "Useful conversions: $\\frac{1}{2} = 50\\%$, $\\frac{1}{4} = 25\\%$, $\\frac{3}{4} = 75\\%$, $\\frac{1}{5} = 20\\%$, $\\frac{1}{8} = 12.5\\%$. Direct variation means more workers $\\to$ more output; **inverse variation** means more workers $\\to$ fewer days!",
      ),
    ],
    exampleNe: [
      p("यदि ६ ओटा कापीको मूल्य रु. ४२० पर्छ भने १० ओटा कापीको मूल्य कति पर्छ ?"),
      step(1, "१ कापीको मूल्य $= \\frac{420}{6} = \\text{रु. } 70$।"),
      step(2, "१० कापीको मूल्य $= 70 \\times 10 = \\text{रु. } 700$।"),
    ],
    exampleEn: [
      p("A student scores $45$ marks out of $60$. Express this score as a percentage."),
      step(1, "$\\frac{45}{60} \\times 100\\% = \\frac{3}{4} \\times 100\\% = 75\\%$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("यदि ८ ओटा कलमको मूल्य रु. २४० पर्छ भने १२ ओटा कलमको मूल्य (रु. मा) कति पर्छ ?")],
      en: [p("If 8 pens cost Rs. 240, how much do 12 pens cost (in Rs.)?")],
      answer: {
        type: "numeric",
        value: 360,
        tolerance: 0.1,
        unit: "Rs.",
        explanation: {
          ne: [p("१ कलमको मूल्य $= 240 / 8 = 30$, १२ कलमको $= 30 \\times 12 = \\text{रु. } 360$।")],
          en: [p("1 pen = Rs. 30, so 12 pens = $30 \\times 12 = \\text{Rs. } 360$.")],
        },
      },
    },
  },

  // ── Unit 2: Basic Algebra & Linear Equations ───────────────────────────────
  {
    parentCode: "fnd-math-algebra",
    code: "fnd-math-t4-algebraic-expressions-identities",
    titleNe: "बीजीय व्यञ्जक र आधारभूत वर्ग सूत्रहरू",
    titleEn: "Algebraic Expressions, Like Terms & Core Identities",
    prefix: "Foundations Math 4: Algebraic Expressions & Identities",
    lessonNe: [
      p(
        "समान चल (Variable) र घात भएका पदहरू मात्र **सजातीय पद (Like terms)** भएकाले तिनलाई मात्र जोड्न वा घटाउन मिल्छ ($3x + 5x = 8x$, तर $3x + 5y$ जोडिँदैन)। तीन मुख्य आधारभूत सर्वसमिकाहरू:",
      ),
      m("(a+b)^2 = a^2 + 2ab + b^2, \\quad (a-b)^2 = a^2 - 2ab + b^2, \\quad a^2 - b^2 = (a+b)(a-b)"),
    ],
    lessonEn: [
      p(
        "Combine only **like terms** (identical variables raised to identical powers). Expanding binomial products gives the three foundational algebraic identities:",
      ),
      m("(a+b)^2 = a^2 + 2ab + b^2, \\qquad (a-b)^2 = a^2 - 2ab + b^2, \\qquad a^2 - b^2 = (a+b)(a-b)"),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "$(a + b)^2 = a^2 + 2ab + b^2$ हुन्छ — बीचको पद **$2ab$** कहिल्यै नछुटाउनुहोस् (अर्थात् $(x+3)^2 \\neq x^2 + 9$)।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "$(a+b)^2$ is NEVER just $a^2 + b^2$! Always keep the middle cross-term $+2ab$.",
      ),
    ],
    exampleNe: [
      p("$a^2 - b^2$ सूत्र प्रयोग गरी $52^2 - 48^2$ को मान छिटो निकाल्नुहोस्।"),
      step(1, "$(52 + 48)(52 - 48) = 100 \\times 4$।"),
      step(2, "$= 400$।"),
    ],
    exampleEn: [
      p("Expand $(2x - 5)^2$ cleanly."),
      step(1, "Apply $(a-b)^2$ with $a = 2x$ and $b = 5$."),
      step(2, "$(2x)^2 - 2(2x)(5) + 5^2 = 4x^2 - 20x + 25$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("यदि $x = 3$ र $y = 2$ भएमा $(x + y)^2 - (x - y)^2$ को मान कति हुन्छ ?")],
      en: [p("If $x = 3$ and $y = 2$, what is the value of $(x + y)^2 - (x - y)^2$?")],
      answer: {
        type: "numeric",
        value: 24,
        tolerance: 0,
        explanation: {
          ne: [p("$(3+2)^2 - (3-2)^2 = 25 - 1 = 24$ (वा $4xy = 4 \\times 3 \\times 2 = 24$)।")],
          en: [p("$5^2 - 1^2 = 25 - 1 = 24$ (identity $4xy = 4 \\times 3 \\times 2 = 24$).")],
        },
      },
    },
  },
  {
    parentCode: "fnd-math-algebra",
    code: "fnd-math-t5-linear-equations-inequalities",
    titleNe: "एकचल रैखिक समीकरण र असमिका हल गर्ने विधि",
    titleEn: "Solving Linear Equations & Word Problems",
    prefix: "Foundations Math 5: Linear Equations",
    lessonNe: [
      p(
        "$ax + b = c$ रूपको एकचल रैखिक समीकरण हल गर्दा अज्ञात चल ($x$) लाई एकापट्टि र अचर संख्यालाई अर्कोपट्टि (**पक्षान्तर / Transposition**) लगिन्छ: $+$ उता जाँदा $-$, $\\times$ उता जाँदा $\\div$।",
      ),
    ],
    lessonEn: [
      p(
        "Solve any linear equation $ax + b = cx + d$ by balancing both sides: move variable terms to one side and constants to the other, flipping sign across `=`, then divide by the coefficient of $x$.",
      ),
    ],
    noteNe: [
      p(
        "**असमिका (Inequality):** दुवै पक्षलाई **ऋणात्मक संख्या** ले गुणन वा भाग गर्दा असमिका चिह्न उल्टिन्छ ($-2x < 6 \\implies x > -3$)।",
      ),
    ],
    noteEn: [
      p("Checking rule: substitute your answer back into LHS and RHS to guarantee zero sign mistakes."),
    ],
    exampleNe: [
      p("हल गर्नुहोस्: $5x - 7 = 2x + 11$"),
      step(1, "$5x - 2x = 11 + 7 \\implies 3x = 18$।"),
      step(2, "$x = \\frac{18}{3} = 6$।"),
    ],
    exampleEn: [
      p("Three times a number added to $5$ gives $29$. Find the number."),
      step(1, "Let the number be $x$: $3x + 5 = 29$."),
      step(2, "$3x = 24 \\implies x = 8$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("समीकरण $4x - 5 = x + 16$ मा $x$ को मान कति हुन्छ ?")],
      en: [p("Solve $4x - 5 = x + 16$ for $x$.")],
      answer: {
        type: "numeric",
        value: 7,
        tolerance: 0,
        explanation: {
          ne: [p("$4x - x = 16 + 5 \\implies 3x = 21 \\implies x = 7$।")],
          en: [p("$3x = 21 \\implies x = 7$.")],
        },
      },
    },
  },

  // ── Unit 3: Practical Geometry & Mensuration ───────────────────────────────
  {
    parentCode: "fnd-math-geometry",
    code: "fnd-math-t6-lines-angles-triangles",
    titleNe: "सरलरेखा, समानान्तर रेखा र त्रिभुजका कोण गुणहरू",
    titleEn: "Parallel Lines, Transversal Angles & Triangle Sum",
    prefix: "Foundations Math 6: Angles & Triangles",
    lessonNe: [
      p("समानान्तर रेखाहरूलाई छेदक (Transversal) ले काट्दा र त्रिभुजमा लागू हुने प्रमुख कोण सम्बन्ध:"),
      list([
        "**शीर्षाभिमुख कोण (Vertically Opposite):** सधैँ बराबर। **सरलरेखीय आसन्न कोण (Linear pair):** योग $180^\\circ$।",
        "**एकान्तर (Alternate, Z-आकृति)** र **सङ्गत कोण (Corresponding, F-आकृति):** बराबर। **सह–अन्तस्थ कोण (Co-interior, C-आकृति):** योग $180^\\circ$।",
        "**त्रिभुज:** तीनै भित्री कोणको योग **$180^\\circ$**, र बाहिरी कोण टाढाका दुई भित्री कोणको योग बराबर हुन्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "When a transversal intersects two parallel lines, three visual patterns unlock almost every geometry problem:",
      ),
      list([
        "**Alternate interior angles (Z-shape):** Equal. **Corresponding angles (F-shape):** Equal.",
        "**Co-interior angles (C-shape):** Sum to $180^\\circ$ (Supplementary). **Linear pair:** Sum to $180^\\circ$.",
        "**Triangle sum:** Interior angles sum to $180^\\circ$; base angles opposite equal sides of an **isosceles triangle** are equal.",
      ]),
    ],
    noteNe: [
      p(
        "समबाहु त्रिभुज (Equilateral) का प्रत्येक कोण $60^\\circ$ हुन्छन्। समकोण त्रिभुजमा कर्ण $h^2 = p^2 + b^2$ (पाइथागोरस साध्य) लागू हुन्छ।",
      ),
    ],
    noteEn: [p("Remember **3–4–5** and **5–12–13** Pythagorean triples for fast right-triangle checks!")],
    exampleNe: [
      p("एउटा समद्विबाहु त्रिभुजको शीर्ष कोण $40^\\circ$ भए आधार कोण कति डिग्री हुन्छ ?"),
      step(1, "आधार कोणहरू बराबर $x$ मानौँ: $40^\\circ + x + x = 180^\\circ$।"),
      step(2, "$2x = 140^\\circ \\implies x = 70^\\circ$।"),
    ],
    exampleEn: [
      p(
        "Two co-interior angles between parallel lines measure $(2x + 10)^\\circ$ and $(3x - 30)^\\circ$. Find $x$.",
      ),
      step(1, "Co-interior angles are supplementary: $(2x + 10) + (3x - 30) = 180$."),
      step(2, "$5x - 20 = 180 \\implies 5x = 200 \\implies x = 40$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("एउटा त्रिभुजका कोणहरू $x^\\circ, (x+10)^\\circ,$ र $(x+20)^\\circ$ भए $x$ को मान कति हुन्छ ?")],
      en: [
        p("The interior angles of a triangle are $x^\\circ, (x+10)^\\circ,$ and $(x+20)^\\circ$. Find $x$."),
      ],
      answer: {
        type: "numeric",
        value: 50,
        tolerance: 0,
        unit: "deg",
        explanation: {
          ne: [p("$3x + 30 = 180 \\implies 3x = 150 \\implies x = 50$।")],
          en: [p("$x + (x+10) + (x+20) = 180 \\implies 3x = 150 \\implies x = 50$.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-math-geometry",
    code: "fnd-math-t7-perimeter-area-2d-3d",
    titleNe: "२D आकृति (आयत, त्रिभुज, वृत्त) को परिमिति र क्षेत्रफल",
    titleEn: "Perimeter & Area of Rectangle, Triangle, Circle & Paths",
    prefix: "Foundations Math 7: Area & Perimeter",
    lessonNe: [
      table(
        ["आकृति", "परिमिति / परिधि", "क्षेत्रफल (Area)"],
        [
          ["आयत (Rectangle $l, b$)", "$2(l + b)$", "$l \\times b$"],
          ["वर्ग (Square, भुजा $a$)", "$4a$", "$a^2$"],
          ["त्रिभुज (आधार $b$, उचाइ $h$)", "तीन भुजाको योग", "$\\frac{1}{2} b h$"],
          ["वृत्त (अर्धव्यास $r$)", "$2\\pi r = \\pi d$", "$\\pi r^2$"],
        ],
        "प्रमुख समतलीय आकृतिका सूत्र",
      ),
    ],
    lessonEn: [
      table(
        ["Shape", "Perimeter / Circumference", "Area"],
        [
          ["Rectangle ($l, b$)", "$2(l + b)$", "$l \\times b$"],
          ["Square (side $a$)", "$4a$", "$a^2$"],
          ["Triangle ($b, h$)", "Sum of 3 sides", "$\\frac{1}{2} b \\times h$"],
          ["Circle (radius $r$)", "$2\\pi r$", "$\\pi r^2$ ($\\pi \\approx \\frac{22}{7}$)"],
        ],
        "Essential 2D Perimeter & Area Formulas",
      ),
    ],
    noteNe: [
      p(
        "परिमितिको एकाइ **$\\text{cm}$ / $\\text{m}$** र क्षेत्रफलको एकाइ सधैँ वर्ग एकाइ **$\\text{cm}^2$ / $\\text{m}^2$** हुन्छ।",
      ),
    ],
    noteEn: [
      p(
        "For a rectangle path of width $w$ outside a room ($l \\times b$), outer dimensions are $(l+2w) \\times (b+2w)$; if the path is inside, subtract $2w$ from both sides.",
      ),
    ],
    exampleNe: [
      p("अर्धव्यास $14\\text{ cm}$ भएको वृत्तको परिधि र क्षेत्रफल निकाल्नुहोस् ($\\pi = \\frac{22}{7}$)।"),
      step(1, "परिधि $C = 2 \\times \\frac{22}{7} \\times 14 = 88\\text{ cm}$।"),
      step(2, "क्षेत्रफल $A = \\frac{22}{7} \\times 14 \\times 14 = 616\\text{ cm}^2$।"),
    ],
    exampleEn: [
      p(
        "A rectangular courtyard ($20\\text{ m} \\times 10\\text{ m}$) has a uniform $2\\text{ m}$ wide flowerbed around its outside. Find the flowerbed area.",
      ),
      step(
        1,
        "Outer dimensions $= 24\\text{ m} \\times 14\\text{ m} \\implies$ Outer area $= 336\\text{ m}^2$.",
      ),
      step(2, "Flowerbed area $= 336 - (20 \\times 10) = 136\\text{ m}^2$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "अर्धव्यास $7\\text{ cm}$ भएको वृत्तको परिधि (Circumference, $\\text{cm}$ मा) कति हुन्छ ? ($\\pi = \\frac{22}{7}$)",
        ),
      ],
      en: [p("Find the circumference (in cm) of a circle whose radius is $7\\text{ cm}$ ($\\pi = 22/7$).")],
      answer: {
        type: "numeric",
        value: 44,
        tolerance: 0.1,
        unit: "cm",
        explanation: {
          ne: [p("$C = 2\\pi r = 2 \\times \\frac{22}{7} \\times 7 = 44\\text{ cm}$।")],
          en: [p("$C = 2 \\times \\frac{22}{7} \\times 7 = 44\\text{ cm}$.")],
        },
      },
    },
  },

  // ── Core Science Foundations (Units 1–3) ───────────────────────────────────
  {
    parentCode: "fnd-sci-matter",
    code: "fnd-sci-t1-states-of-matter-mixtures",
    titleNe: "पदार्थका अवस्था, तत्व–यौगिक र मिश्रण छुट्याउने विधि",
    titleEn: "States of Matter, Elements, Compounds & Mixture Separation",
    prefix: "Foundations Science 1: Matter & Mixtures",
    lessonNe: [
      p(
        "पदार्थ मुख्यतः **ठोस** (निश्चित आकार र आयतन), **तरल** (अनिश्चित आकार, निश्चित आयतन) र **ग्यास** (अनिश्चित आकार र आयतन) अवस्थामा पाइन्छ।",
      ),
      list([
        "**तत्व (Element):** एकै किसिमका परमाणुबाट बनेको शुद्ध पदार्थ ($O, Fe, Au$)। **यौगिक (Compound):** निश्चित अनुपातमा रासायनिक रूपमा मिलेको ($H_2O, NaCl$)। **मिश्रण:** भौतिक रूपमा मात्र मिसाइएको (सजिलै छान्न सकिने)।",
        "**छुट्याउने विधि:** छान्ने (Filtration), वाष्पीकरण (Evaporation — नुनपानी), **ऊर्ध्वपातन (Sublimation — कपुर/आयोडिन र नुन)**, आंशिक आसवन (Fractional distillation — मट्टितेल र पानी/पेट्रोलियम)।",
      ]),
    ],
    lessonEn: [
      p(
        "**Elements** consist of one atom type ($Fe, O_2$); **Compounds** combine elements in fixed chemical ratios ($H_2O$); **Mixtures** retain individual physical properties and separate cleanly:",
      ),
      table(
        ["Separation Technique", "Property Exploited", "Classic Example"],
        [
          ["Filtration", "Insoluble solid particle size", "Sand from muddy water"],
          ["Evaporation / Crystallisation", "Soluble solid stays when liquid boils", "Salt from brine"],
          [
            "Sublimation",
            "Solid turns straight to vapour on heating",
            "Camphor or Ammonium chloride from salt",
          ],
          ["Distillation", "Boiling point difference", "Pure water from sea water"],
        ],
        "Mixture Separation Methods",
      ),
    ],
    noteNe: [
      p(
        "कपुर (Camphor), नफ्थालिन बल र आयोडिन तताउँदा तरल नबनी सिधै बाफ बन्ने (**ऊर्ध्वपातन / Sublimation**) पदार्थ हुन्।",
      ),
    ],
    noteEn: [
      p(
        "**Sublimation** converts solid straight into gas (camphor, dry ice, naphthalene, iodine, $\\text{NH}_4\\text{Cl}$).",
      ),
    ],
    exampleNe: [
      p("कपुर र बालुवाको मिश्रणलाई कसरी अलग गर्नुहुन्छ ?"),
      step(1, "चीनीको थालमा मिश्रण राखी माथि उल्टो सोली (Funnel) ले छोपेर बिस्तारै तताउने।"),
      step(2, "कपुर ऊर्ध्वपातन भई सोलीको चिसो भित्तामा जम्मा हुन्छ र बालुवा थालमै बाँकी रहन्छ।"),
    ],
    exampleEn: [
      p("Why is pure water ($H_2O$) a compound while sea water is a mixture?"),
      step(
        1,
        "Pure water always has Hydrogen and Oxygen chemically bonded in a fixed $1:8$ mass ratio with properties completely different from $H_2$ or $O_2$ gases.",
      ),
      step(2, "Sea water has variable dissolved salts and separates physically by simple distillation."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("खाने नुन र कपुर (Camphor) को मिश्रणलाई अलग गर्न सबैभन्दा उपयुक्त विधि कुन हो ?")],
      en: [p("Which separation method cleanly isolates Camphor from a mixture with common salt?")],
      options: [
        opt("a", "छान्ने विधि (Filtration)", "Filtration"),
        opt("b", "ऊर्ध्वपातन (Sublimation)", "Sublimation"),
        opt("c", "अवसादन (Sedimentation)", "Sedimentation"),
        opt("d", "केन्द्रापसारण (Centrifugation)", "Centrifugation"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "दुवै ठोस धुलो भएकाले फिल्टर पेपरबाट छान्न मिल्दैन।",
            en: "Both solids pass or stay together without liquid filtration.",
          },
          c: {
            ne: "पानीमा दुवै घुलन/नघुलन समस्या रहन्छ।",
            en: "Sedimentation needs differing settling rates in liquid.",
          },
          d: {
            ne: "केन्द्रापसारण कोलोइड/रगत जस्ता कण छुट्याउन हो।",
            en: "Centrifugation separates fine suspensions like cream from milk.",
          },
        }),
        explanation: {
          ne: [p("कपुर तताउँदा तरल नबनी सिधै वाष्प बन्ने (Sublimate) र नुन स्थिर रहने हुँदा ऊर्ध्वपातन उत्तम हुन्छ।")],
          en: [p("Camphor sublimates on gentle heating while common salt stays behind unaffected.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-sci-matter",
    code: "fnd-sci-t2-atom-structure-valency",
    titleNe: "परमाणुको संरचना (प्रोटोन, न्युट्रोन, इलेक्ट्रोन) र संयोजकता",
    titleEn: "Atomic Structure, Electronic Configuration & Valency",
    prefix: "Foundations Science 2: Atomic Structure & Valency",
    lessonNe: [
      p(
        "परमाणुको केन्द्र (**न्युक्लियस**) मा धनात्मक **प्रोटोन ($p^+$)** र अनावेशित **न्युट्रोन ($n^0$)** रहन्छन् भने बाहिरी कक्ष ($K, L, M, N$ — अधिकतम **$2n^2$**) मा ऋणात्मक **इलेक्ट्रोन ($e^-$)** घुम्छन्।",
      ),
      list([
        "**परमाणु संख्या ($Z$):** प्रोटोन संख्या (= उदासीन परमाणुमा इलेक्ट्रोन संख्या)।",
        "**परमाणु भार संख्या ($A$):** प्रोटोन + न्युट्रोन संख्या ($N = A - Z$)।",
        "**संयोजकता (Valency):** स्थिर अष्टक (Octet) बनाउन दिइने, लिइने वा साझेदारी गरिने इलेक्ट्रोन संख्या (बाहिरी कक्ष $1–4 \\implies \\text{Valency} = v$; $5–8 \\implies 8 - v$)।",
      ]),
    ],
    lessonEn: [
      p(
        "Every neutral atom balances positive nuclear **protons ($p^+$)** with orbiting negative **electrons ($e^-$)** inside shells **K(2), L(8), M(18), N(32)** ($2n^2$ rule):",
      ),
      table(
        ["Sub-atomic Particle", "Charge & Location", "Atomic Number ($Z$) vs Mass Number ($A$)"],
        [
          ["Proton ($p^+$)", "$+1$, Nucleus", "Defines element: $Z = p^+ = e^-$ (neutral atom)"],
          ["Neutron ($n^0$)", "$0$, Nucleus", "Mass number $A = p^+ + n^0$"],
          [
            "Electron ($e^-$)",
            "$-1$, Shells ($2, 8, 8\\dots$)",
            "Outer valence $e^-$ sets **Valency** ($v$ if $1–4$; $8-v$ if $5–8$)",
          ],
        ],
        "Atomic Particles & Rules",
      ),
    ],
    noteNe: [
      p("परमाणु संख्या २० सम्म ($H$ देखि $Ca$) कक्षीय नियम $2, 8, 8, 2$ अनुसार इलेक्ट्रोन वितरण गर्न सजिलो हुन्छ।"),
    ],
    noteEn: [
      p(
        "Using the cross-over valency method (Criss-Cross): Aluminium ($Al^{3+}$) + Oxygen ($O^{2-}$) crosses to **$Al_2O_3$**.",
      ),
    ],
    exampleNe: [
      p("सोडियम ($^{23}_{11}\\text{Na}$) को प्रोटोन, न्युट्रोन, इलेक्ट्रोन विन्यास र संयोजकता निकाल्नुहोस्।"),
      step(1, "प्रोटोन $Z = 11$, इलेक्ट्रोन $= 11$, न्युट्रोन $= 23 - 11 = 12$।"),
      step(2, "विन्यास: **$2, 8, 1$** $\\implies$ बाहिरी १ इलेक्ट्रोन गुमाउने हुँदा **संयोजकता $= 1$**।"),
    ],
    exampleEn: [
      p("Determine the valency of Oxygen ($Z = 8$) and write the formula for Magnesium Oxide."),
      step(
        1,
        "Oxygen ($Z=8$) configuration is $2, 6$. It gains $8 - 6 = 2$ electrons $\\implies$ **Valency = 2**.",
      ),
      step(
        2,
        "Magnesium ($Z=12$, config $2, 8, 2$) also has Valency $2$. Dividing $Mg_2O_2$ by 2 gives **$MgO$**.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("अक्सिजन ($Z = 8$, इलेक्ट्रोन विन्यास $2, 6$) को संयोजकता (Valency) कति हुन्छ ?")],
      en: [p("Oxygen has atomic number $8$ (configuration $2, 6$). What is its valency?")],
      answer: {
        type: "numeric",
        value: 2,
        tolerance: 0,
        explanation: {
          ne: [p("बाहिरी कक्षमा ६ इलेक्ट्रोन छन्; अष्टक पुर्‍याउन $8 - 6 = 2$ इलेक्ट्रोन चाहिने हुँदा संयोजकता २ हुन्छ।")],
          en: [
            p("With 6 valence electrons, Oxygen shares/gains $8 - 6 = 2$ electrons to complete its octet."),
          ],
        },
      },
    },
  },
  {
    parentCode: "fnd-sci-matter",
    code: "fnd-sci-t3-acids-bases-salts-ph",
    titleNe: "अम्ल, क्षार र लवण तथा pH स्केल र सूचकहरू",
    titleEn: "Acids, Bases, Salts, Indicators & the pH Scale",
    prefix: "Foundations Science 3: Acids, Bases & Salts",
    lessonNe: [
      table(
        ["विशेषता", "अम्ल (Acid)", "क्षार (Base / Alkali)"],
        [
          ["स्वाद र आयन", "अमिलो; पानीमा **$H^+$** आयन दिन्छ", "टर्रो/चिप्लो; पानीमा **$OH^-$** आयन दिन्छ"],
          [
            "लिट्मस / फिनोल्फ्थालिन",
            "निलो लिट्मस $\\to$ **रातो** (फिनोल: रङ्गहीन)",
            "रातो लिट्मस $\\to$ **निलो** (फिनोल: गुलाबी)",
          ],
          ["pH मान (०–१४)", "**$< 7$** (कागती, सिरका, $HCl$)", "**$> 7$** (साबुन, चुनपानी, $NaOH$)"],
        ],
        "अम्ल र क्षारको तुलना",
      ),
      p(
        "**उदासीनीकरण (Neutralisation):** $\\text{अम्ल} + \\text{क्षार} \\to \\text{लवण} + \\text{पानी}$ (पेटको ग्यास्ट्रिकमा एन्टासिड $\\text{Mg(OH)}_2$ खाएर अम्ल सन्तुलन गरिन्छ)।",
      ),
    ],
    lessonEn: [
      table(
        ["Property", "Acids ($H^+$ donors)", "Bases / Alkalis ($OH^-$ donors)"],
        [
          ["Litmus / Methyl Orange", "Blue $\\to$ **Red**; Pinkish red", "Red $\\to$ **Blue**; Yellow"],
          ["Phenolphthalein", "Colourless", "**Bright Pink**"],
          [
            "pH Scale ($0–14$)",
            "**$pH < 7$** (stronger closer to $0$)",
            "**$pH > 7$** ($pH = 7$ is pure neutral water)",
          ],
        ],
        "Acids vs Bases & Indicators",
      ),
      p(
        "**Neutralisation in daily life:** Milk of magnesia ($\\text{Mg(OH)}_2$) relieves stomach hyperacidity ($\\text{HCl}$); slaked lime ($\\text{Ca(OH)}_2$) treats overly acidic farmland soil.",
      ),
    ],
    noteNe: [p("**याद राख्ने सुत्र (B→R = Acid):** Blue to Red = Acid; Red to Blue = Base!")],
    noteEn: [p("Easy memory hook: **A**cid turns litmus **R**ed; **B**ase turns litmus **B**lue.")],
    exampleNe: [
      p("अरिङ्गाल (Wasp) र कमिला/मौरी (Bee) ले टोकेको उपचार किन फरक हुन्छ ?"),
      step(
        1,
        "मौरी र कमिलाको खिलमा **फर्मिक अम्ल** हुने हुँदा खाने सोडा ($\\text{NaHCO}_3$, हल्का क्षार) लगाउँदा आराम मिल्छ।",
      ),
      step(2, "अरिङ्गालको विष **क्षारीय** हुने हुँदा फितलो **सिरका (Acetic acid)** ले उदासीन पार्नुपर्छ।"),
    ],
    exampleEn: [
      p("Solutions A, B, and C have pH values $2, 7,$ and $13$. Classify each."),
      step(1, "A ($pH = 2$): **Strong Acid**; B ($pH = 7$): **Neutral**; C ($pH = 13$): **Strong Alkali**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("रातो लिट्मस कागजलाई **निलो** र रङ्गहीन फिनोल्फ्थालिनलाई **गुलाबी (Pink)** बनाउने घोल कुन हो ?")],
      en: [p("Which type of aqueous solution turns red litmus blue and phenolphthalein indicator pink?")],
      options: [
        opt("a", "अम्लीय घोल (Acid)", "Acidic solution"),
        opt("b", "क्षारीय घोल (Base/Alkali)", "Basic (alkaline) solution"),
        opt("c", "शुद्ध पानी (Neutral)", "Pure distilled water"),
        opt("d", "साधारण नुन पानी (NaCl)", "Neutral salt solution"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "अम्लले निलो लिट्मसलाई रातो र फिनोल्फ्थालिनलाई रङ्गहीन राख्छ।",
            en: "Acids turn blue litmus red and keep phenolphthalein colourless.",
          },
          c: { ne: "उदासीन पानीले कुनै रङ फेर्दैन।", en: "Neutral water causes zero indicator colour change." },
          d: { ne: "$\\text{NaCl}$ उदासीन लवण ($pH=7$) हो।", en: "$\\text{NaCl}$ is neutral ($pH = 7$)." },
        }),
        explanation: {
          ne: [p("क्षार (Base) ले रातो लिट्मसलाई निलो र फिनोल्फ्थालिन सूचकलाई गुलाबी बनाउँछ।")],
          en: [p("Alkaline solutions turn red litmus blue and turn phenolphthalein magenta/pink.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-sci-physics",
    code: "fnd-sci-t4-speed-velocity-acceleration-newton",
    titleNe: "गति, वेग, प्रवेग र न्युटनका गतिका ३ नियम",
    titleEn: "Speed, Velocity, Acceleration & Newton's Three Laws",
    prefix: "Foundations Science 4: Motion & Newton's Laws",
    lessonNe: [
      list([
        "**गति (Speed, अदिश):** $v = \\frac{\\text{दूरी}}{\\text{समय}}$। **वेग (Velocity, सदिश):** निश्चित दिशामा हुने विस्थापन दर। **प्रवेग (Acceleration):** $a = \\frac{v - u}{t}$ ($\\text{m/s}^2$)।",
        "**न्युटनको १ औँ नियम (जडता):** बाहिरी बल नलागेसम्म स्थिर वस्तु स्थिर र गतिशील वस्तु एकनासको गतिमा रहन्छ (जडता पिण्डमा निर्भर)।",
        "**२ औँ नियम ($F = ma$)** र **३ औँ नियम (क्रिया = बराबर र विपरीत प्रतिक्रिया):** रकेट उड्नु, डुङ्गा खियाउनु।",
      ]),
    ],
    lessonEn: [
      list([
        "**Speed** ($\\frac{\\text{distance}}{\\text{time}}$, scalar) vs **Velocity** ($\\frac{\\text{displacement}}{\\text{time}}$, vector). **Acceleration** $a = \\frac{v - u}{t}$ ($\\text{m/s}^2$).",
        "**Newton's 1st Law (Inertia):** Mass measures inertia—passengers lunge forward when a bus brakes suddenly.",
        "**Newton's 2nd Law ($F = m a$)** and **3rd Law (Action–Reaction):** Rocket propulsion pushes exhaust backward to thrust forward.",
      ]),
    ],
    noteNe: [
      p(
        "विश्राम (Rest) बाट सुरु भएको भन्नाले प्रारम्भिक वेग **$u = 0$**, र रोकियो भन्नाले अन्तिम वेग **$v = 0$** बुझिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Action and reaction forces in Newton's 3rd Law act on **two different bodies**, so they never cancel out on a single object.",
      ),
    ],
    exampleNe: [
      p("विश्राम अवस्थाबाट सुरु भएको कार $5\\text{ s}$ मा $20\\text{ m/s}$ वेगमा पुग्छ भने प्रवेग कति हुन्छ ?"),
      step(1, "$u = 0,\\; v = 20\\text{ m/s},\\; t = 5\\text{ s}$।"),
      step(2, "$a = \\frac{20 - 0}{5} = 4\\text{ m/s}^2$।"),
    ],
    exampleEn: [
      p("A $1200\\text{ kg}$ car accelerates at $2.5\\text{ m/s}^2$. What net driving force acts on it?"),
      step(1, "$F = m a = 1200 \\times 2.5 = 3000\\text{ N}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "$4\\text{ kg}$ पिण्ड भएको वस्तुमा $20\\text{ N}$ बल लगाउँदा कति प्रवेग ($\\text{m/s}^2$ मा) उत्पन्न हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A net force of $20\\text{ N}$ acts on a $4\\text{ kg}$ object. Find its acceleration (in $\\text{m/s}^2$).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 5,
        tolerance: 0.01,
        unit: "m/s^2",
        explanation: {
          ne: [p("$a = \\frac{F}{m} = \\frac{20}{4} = 5\\text{ m/s}^2$।")],
          en: [p("$a = F/m = 20/4 = 5\\text{ m/s}^2$.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-sci-physics",
    code: "fnd-sci-t5-work-energy-simple-machines",
    titleNe: "कार्य, ऊर्जा, सामर्थ्य र सरल यन्त्र (MA, VR, η)",
    titleEn: "Work, Kinetic/Potential Energy & Simple Machines",
    prefix: "Foundations Science 5: Work, Energy & Machines",
    lessonNe: [
      m("W = F \\times d, \\qquad KE = \\frac{1}{2}mv^2, \\qquad PE = mgh, \\qquad P = \\frac{W}{t}"),
      p("**सरल यन्त्र (उत्तोलक, घिर्नी, छड्के सतह):** काम सजिलो र छिटो बनाउने साधन।"),
      m(
        "MA = \\frac{\\text{Load }(L)}{\\text{Effort }(E)}, \\qquad VR = \\frac{\\text{Effort Distance}}{\\text{Load Distance}}, \\qquad \\eta = \\frac{MA}{VR} \\times 100\\%",
      ),
    ],
    lessonEn: [
      p(
        "**Work** $W = F \\times d$ (Joules), **Power** $P = W/t$ (Watts), **Kinetic Energy** $KE = \\frac{1}{2}mv^2$, and **Gravitational PE** $= mgh$.",
      ),
      m(
        "MA = \\frac{L}{E}, \\qquad VR = \\frac{d_E}{d_L}, \\qquad \\text{Efficiency } (\\eta) = \\frac{MA}{VR} \\times 100\\%",
      ),
      p(
        "**Three Lever Classes:** Class 1 (**F**ulcrum middle: scissors/crowbar), Class 2 (**L**oad middle: wheelbarrow/nutcracker, $MA > 1$), Class 3 (**E**ffort middle: human forearm/tongs, multiplies speed/distance).",
      ),
    ],
    noteNe: [p("घर्षणका कारण व्यावहारिक यन्त्रको दक्षता ($\\eta$) सधैँ **$100\\%$ भन्दा कम** हुन्छ।")],
    noteEn: [
      p(
        "Quick mnemonic for lever middle element: **F-L-E (1-2-3)**! Real machines always have $\\eta < 100\\%$ because friction wastes part of input work as heat.",
      ),
    ],
    exampleNe: [
      p(
        "एउटा सरल यन्त्रले $300\\text{ N}$ भारलाई $100\\text{ N}$ बल लगाएर उचाल्छ। यदि $VR = 4$ भए दक्षता ($\\eta$) निकाल्नुहोस्।",
      ),
      step(1, "$MA = \\frac{L}{E} = \\frac{300}{100} = 3$।"),
      step(2, "$\\eta = \\frac{MA}{VR} \\times 100\\% = \\frac{3}{4} \\times 100\\% = 75\\%$।"),
    ],
    exampleEn: [
      p(
        "A $60\\text{ kg}$ student runs up $5\\text{ m}$ stairs in $10\\text{ s}$ ($g = 10\\text{ m/s}^2$). Find work done and power.",
      ),
      step(1, "$W = mgh = 60 \\times 10 \\times 5 = 3000\\text{ J}$."),
      step(2, "$P = \\frac{3000}{10} = 300\\text{ W}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एउटा घिर्नी प्रणालीमा यान्त्रिक फाइदा $MA = 4$ र वेग अनुपात $VR = 5$ छ भने यन्त्रको दक्षता (Efficiency %) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A pulley system has Mechanical Advantage $MA = 4$ and Velocity Ratio $VR = 5$. What is its efficiency (in %)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 80,
        tolerance: 0.1,
        unit: "%",
        explanation: {
          ne: [p("$\\eta = \\frac{4}{5} \\times 100\\% = 80\\%$।")],
          en: [p("$\\eta = (4/5) \\times 100\\% = 80\\%$.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-sci-physics",
    code: "fnd-sci-t6-ohms-law-series-parallel-sound",
    titleNe: "ओमको नियम, श्रेणी र समानान्तर परिपथ तथा ध्वनि",
    titleEn: "Ohm's Law, Series vs Parallel Circuits & Sound Basics",
    prefix: "Foundations Science 6: Circuits, Ohm's Law & Sound",
    lessonNe: [
      m("V = I \\times R \\qquad (R_s = R_1 + R_2, \\quad \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2})"),
      list([
        "**श्रेणीक्रम (Series):** एउटै पथ, समान करेन्ट ($I$); एउटा बल्ब फ्युज भए सबै निभ्छ।",
        "**समानान्तर क्रम (Parallel — घरको वायरिङ):** हरेक उपकरणलाई पूर्ण भोल्टेज ($220\\text{ V}$) र स्वतन्त्र स्विच।",
        "**ध्वनि ($v = f\\lambda$):** यान्त्रिक अनुदैर्ध्य तरङ्ग; निर्वातमा चल्दैन; श्रव्य दायरा **$20\\text{ Hz} – 20,000\\text{ Hz}$**।",
      ]),
    ],
    lessonEn: [
      p(
        "**Ohm's Law ($V = IR$):** At constant temperature, current through a conductor is directly proportional to potential difference ($V$).",
      ),
      table(
        ["Circuit Connection", "Equivalent Resistance", "Current / Voltage Behaviour"],
        [
          ["Series", "$R_s = R_1 + R_2$", "Same current $I$; voltage splits ($V = V_1 + V_2$)"],
          [
            "Parallel (House wiring)",
            "$\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}$",
            "Same voltage $V$; each lamp switches independently",
          ],
        ],
        "Series vs Parallel Circuits",
      ),
    ],
    noteNe: [
      p(
        "एमीटर (Ammeter) सधैँ **श्रेणीक्रम (Series)** मा र भोल्टमिटर (Voltmeter) **समानान्तर (Parallel)** क्रममा जोडिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Sound cannot travel in vacuum; it travels fastest in **solids**, slower in **liquids**, and slowest in **gases** ($\\approx 340\\text{ m/s}$ in air).",
      ),
    ],
    exampleNe: [
      p("$6\\,\\Omega$ र $3\\,\\Omega$ का दुई अवरोधक समानान्तर (Parallel) जोड्दा कुल अवरोध कति हुन्छ ?"),
      step(
        1,
        "$\\frac{1}{R_p} = \\frac{1}{6} + \\frac{1}{3} = \\frac{1 + 2}{6} = \\frac{3}{6} = \\frac{1}{2}$।",
      ),
      step(2, "$R_p = 2\\,\\Omega$।"),
    ],
    exampleEn: [
      p("A $12\\text{ V}$ battery is connected across a $4\\,\\Omega$ resistor. Find current $I$."),
      step(1, "$I = \\frac{V}{R} = \\frac{12}{4} = 3\\text{ A}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p("$24\\text{ V}$ को ब्याट्रीमा $6\\,\\Omega$ को अवरोधक जोड्दा परिपथमा कति एम्पियर (A) विद्युत धारा बग्छ ?"),
      ],
      en: [
        p(
          "If a $24\\text{ V}$ source drives current through a $6\\,\\Omega$ resistor, find the current (in Amperes).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 4,
        tolerance: 0.01,
        unit: "A",
        explanation: {
          ne: [p("ओमको नियम: $I = V/R = 24/6 = 4\\text{ A}$।")],
          en: [p("$I = V / R = 24 / 6 = 4\\text{ A}$.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-sci-biology",
    code: "fnd-sci-t7-plant-animal-cell-organelles",
    titleNe: "वनस्पति कोष र जन्तु कोष: कोषाङ्गहरूको कार्य",
    titleEn: "Plant vs Animal Cell & Key Cell Organelles",
    prefix: "Foundations Science 7: Cell Organelles",
    lessonNe: [
      p("रबर्ट हुकले पत्ता लगाएको **कोष (Cell)** जीवनको आधारभूत एकाइ हो। प्रमुख कोषाङ्गहरू:"),
      table(
        ["कोषाङ्ग", "मुख्य कार्य / उपनाम", "वनस्पति vs जन्तु"],
        [
          ["कोष भित्ता (Cell wall) र प्लास्टिड", "सेलुलोज सुरक्षा र क्लोरोफिल द्वारा प्रकाशसंश्लेषण", "**वनस्पतिमा मात्र**"],
          ["माइटोकोन्ड्रिया (Mitochondria)", "ATP ऊर्जा उत्पादन (**कोषको पावर हाउस**)", "दुवैमा"],
          ["न्युक्लियस (Nucleus)", "वंशाणुगत गुण (DNA) र सम्पूर्ण क्रिया नियन्त्रण (**मस्तिष्क**)", "दुवै युक्यारियोटिकमा"],
          ["राइबोसोम र सेन्ट्रोसोम", "राइबोसोम: प्रोटिन निर्माण; सेन्ट्रोसोम: कोष विभाजन", "सेन्ट्रोसोम **जन्तुमा मात्र**"],
        ],
        "प्रमुख कोषाङ्गहरूको सारांश",
      ),
    ],
    lessonEn: [
      p(
        "Every living organism is built from cells. Master the organelle functions and three key differences between Plant and Animal cells:",
      ),
      table(
        ["Organelle", "Primary Function", "Presence"],
        [
          ["Cell Wall & Chloroplast", "Rigid cellulose support + photosynthesis", "**Plant cells only**"],
          ["Vacuole", "Water & sap storage", "One huge central vacuole (Plant) vs tiny/absent (Animal)"],
          ["Centrosome / Centrioles", "Organises spindle fibres during division", "**Animal cells mainly**"],
          ["Mitochondria & Ribosomes", "Cellular respiration (ATP powerhouse) & protein synthesis", "Both"],
        ],
        "Plant vs Animal Cell Quick Reference",
      ),
    ],
    noteNe: [
      p("**रसधानी (Vacuole):** वनस्पति कोषमा ठुलो र बिचमा हुन्छ (जसले न्युक्लियस छेउमा धकेल्छ); जन्तु कोषमा सानो वा हुँदैन।"),
    ],
    noteEn: [
      p(
        "**Mitochondria** = Powerhouse (ATP); **Chloroplast** = Kitchen (photosynthesis); **Ribosome** = Protein factory; **Lysosome** = Suicidal bag.",
      ),
    ],
    exampleNe: [
      p("वनस्पति र जन्तु कोष छुट्याउने ३ प्रत्यक्ष सूक्ष्मदर्शी लक्षण बताउनुहोस्।"),
      step(1, "सेलुलोजको **कोष भित्ता**, हरितकण (**Chloroplast**), र ठुलो केन्द्रीय **रसधानी** वनस्पतिमा मात्र हुन्छ।"),
      step(2, "जन्तु कोषमा सेन्ट्रोसोम हुने तर कोष भित्ता र प्लास्टिड नहुने हुन्छ।"),
    ],
    exampleEn: [
      p("Why are Mitochondria called the powerhouse of the cell?"),
      step(
        1,
        "They carry out aerobic cellular respiration, oxidising glucose with oxygen to generate usable **ATP** energy molecules.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("ग्लुकोज अक्सिकरण गरी ATP ऊर्जा उत्पादन गर्ने हुनाले कुन कोषाङ्गलाई 'कोषको पावर हाउस' (Powerhouse) भनिन्छ ?"),
      ],
      en: [
        p(
          "Which cell organelle produces ATP energy via cellular respiration and is called the 'powerhouse of the cell'?",
        ),
      ],
      options: [
        opt("a", "राइबोसोम (Ribosome)", "Ribosome"),
        opt("b", "माइटोकोन्ड्रिया (Mitochondria)", "Mitochondria"),
        opt("c", "गल्गी बडी (Golgi body)", "Golgi apparatus"),
        opt("d", "लाइसोसोम (Lysosome)", "Lysosome"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "राइबोसोमले प्रोटिन संश्लेषण गर्छ।", en: "Ribosomes synthesise proteins." },
          c: { ne: "गल्गी बडी प्याकेजिङ र स्रावका लागि हो।", en: "Golgi body packages and secretes molecules." },
          d: { ne: "लाइसोसोमले फोहोर/मृत भाग पचाउँछ (Suicidal bag)।", en: "Lysosomes digest cellular waste." },
        }),
        explanation: {
          ne: [p("माइटोकोन्ड्रियाले श्वासप्रश्वास प्रक्रियामा ATP ऊर्जा बनाउँछ।")],
          en: [p("Mitochondria convert chemical food energy into cellular ATP.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-sci-biology",
    code: "fnd-sci-t8-photosynthesis-digestion-respiration",
    titleNe: "प्रकाशसंश्लेषण, मानव पाचन र श्वासप्रश्वास प्रणाली",
    titleEn: "Photosynthesis, Human Digestive System & Respiration",
    prefix: "Foundations Science 8: Photosynthesis & Digestion",
    lessonNe: [
      p(
        "**प्रकाशसंश्लेषण (Photosynthesis):** हरिया वनस्पतिले क्लोरोफिल र सूर्यको प्रकाशमा $CO_2$ र पानीबाट ग्लुकोज बनाउँछन्:",
      ),
      p(
        "$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{प्रकाश / क्लोरोफिल}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2\\uparrow$",
      ),
      list([
        "**मुख (Mouth):** टायलिन (Amylase) एन्जाइमले कार्बोहाइड्रेट/स्टार्च पचाउन सुरु गर्छ।",
        "**आमाशय (Stomach):** HCl ले कीटाणु मार्छ र पेप्सिन (Pepsin) ले **प्रोटिन** पचाउँछ।",
        "**सानो आन्द्रा (Small Intestine):** पित्त रस (Bile) र अग्न्याशय रसको मद्दतले पूर्ण पाचन भई **भिल्ली (Villi)** बाट रगतमा सोसिन्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "**Photosynthesis:** Plants capture sunlight inside chloroplasts to turn carbon dioxide + water into glucose + oxygen:",
      ),
      p(
        "$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{Sunlight, Chlorophyll}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$",
      ),
      list([
        "**Mouth:** Salivary amylase starts digesting starch $\\to$ maltose.",
        "**Stomach:** Hydrochloric acid kills germs; **Pepsin** breaks proteins into peptides.",
        "**Small Intestine:** Receives **bile** (liver, emulsifies fats) and pancreatic enzymes; finger-like **villi** absorb digested nutrients into blood.",
      ]),
    ],
    noteNe: [
      p(
        "**पित्त रस (Bile)** कलेजो (Liver) मा बन्छ र पित्ताशयमा जम्मा हुन्छ — यसमा एन्जाइम हुँदैन तर ठुलो चिल्लो कणलाई सानो तुल्याउँछ (Emulsification)।",
      ),
    ],
    noteEn: [
      p(
        "**Aerobic respiration** uses oxygen inside mitochondria ($36–38$ ATP per glucose); **anaerobic respiration** in overworked muscles makes lactic acid causing cramps.",
      ),
    ],
    exampleNe: [
      p("सानो आन्द्राको भित्री भित्तामा हजारौँ औँला जस्ता **भिल्ली (Villi)** किन हुन्छन् ?"),
      step(1, "भिल्लीले पचेको खाना सोस्ने भित्री सतह क्षेत्रफल धेरै गुणा बढाउँछ र सघन रक्तकेशिका मार्फत पोषण रगतमा पुर्‍याउँछ।"),
    ],
    exampleEn: [
      p("Which part of the alimentary canal digests most food AND absorbs water before faeces leave?"),
      step(1, "**Small intestine:** completes chemical digestion and absorbs nutrients via villi."),
      step(2, "**Large intestine:** absorbs remaining water and mineral salts from undigested residue."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "मानव पाचन प्रणालीको कुन अङ्गमा प्रोटिन, बोसो र कार्बोहाइड्रेटको **पूर्ण पाचन** र मुख्य अवशोषण (Villi द्वारा) हुन्छ ?",
        ),
      ],
      en: [
        p(
          "In which organ of the human digestive tract do complete digestion and main nutrient absorption via villi take place?",
        ),
      ],
      options: [
        opt("a", "आमाशय (Stomach)", "Stomach"),
        opt("b", "सानो आन्द्रा (Small Intestine)", "Small intestine"),
        opt("c", "ठुलो आन्द्रा (Large Intestine)", "Large intestine"),
        opt("d", "ग्रासनली (Oesophagus)", "Oesophagus"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "आमाशयमा मुख्यतः प्रोटिन मात्र आंशिक पच्छ।", en: "Stomach only begins protein digestion." },
          c: { ne: "ठुलो आन्द्रामा पानी र खनिज मात्र सोसिन्छ।", en: "Large intestine mainly absorbs water." },
          d: {
            ne: "ग्रासनली खाना आमाशयमा पुर्‍याउने नली मात्र हो।",
            en: "Oesophagus only moves food by peristalsis.",
          },
        }),
        explanation: {
          ne: [p("सानो आन्द्रामा आमाशय, कलेजो र प्यानक्रियासको सहयोगमा सबै पोषक तत्व पचेर भिल्लीबाट रगतमा जान्छन्।")],
          en: [
            p(
              "The small intestine completes enzymatic digestion of all three nutrients and absorbs them through villi.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "fnd-sci-biology",
    code: "fnd-sci-t9-food-chain-ecosystem-diseases",
    titleNe: "पारिस्थितिक प्रणाली, खाद्य शृङ्खला र सरुवा रोग रोकथाम",
    titleEn: "Ecosystem Food Chains, Microbes & Disease Prevention",
    prefix: "Foundations Science 9: Ecosystems & Health",
    lessonNe: [
      p(
        "पारिस्थितिक प्रणाली (Ecosystem) मा जैविक घटक **उत्पादक** (हरिया बिरुवा) → **उपभोक्ता** (शाकाहारी/मांसाहारी) → **विच्छेदक** (ब्याक्टेरिया/ढुसी) को चक्र चल्छ। सूर्यबाट आउने ऊर्जाको करिब **१०% मात्र** अर्को पोषण तहमा सर्छ।",
      ),
      list([
        "**ब्याक्टेरियाजन्य रोग:** हैजा (दूषित पानी), टाइफाइड, क्षयरोग (TB — हावा/थुक)।",
        "**भाइरसजन्य रोग:** डेंगु (एडिस लामखुट्टे), रेबिज (कुकुरको टोकाइ), दादुरा, कोभिड–१९।",
        "**रोकथाम:** उमालेको/फिल्टर पानी, खोप (Vaccination), लामखुट्टेको वासस्थान सरसफाइ, हात धुने बानी।",
      ]),
    ],
    lessonEn: [
      p(
        "An **ecosystem** links **Producers** (green plants) $\\to$ **Primary/Secondary Consumers** $\\to$ **Decomposers** (fungi/bacteria recycling minerals to soil). Only ~**$10\\%$ energy** passes up each trophic level.",
      ),
      table(
        ["Pathogen", "Disease Example", "Transmission & Prevention"],
        [
          ["Bacteria", "Typhoid, Cholera, TB", "Boiled water, sanitation, BCG vaccine"],
          [
            "Virus",
            "Dengue, Rabies, Polio, Measles",
            "Destroy stagnant mosquito water, pet vaccination, OPV/MMR vaccines",
          ],
          ["Protozoa", "Malaria (*Plasmodium*)", "Female *Anopheles* mosquito $\\to$ bed nets"],
        ],
        "Common Communicable Diseases & Prevention",
      ),
    ],
    noteNe: [
      p(
        "एन्टिबायोटिक (Antibiotics) केवल **ब्याक्टेरिया** विरुद्ध काम गर्छन् — सामान्य रुघाखोकी जस्ता **भाइरल** रोगमा काम गर्दैनन्।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Antibiotics kill **bacteria**, NOT viruses (common cold, flu, dengue)—never self-medicate antibiotics for viral fever.",
      ),
    ],
    exampleNe: [
      p("खाद्य शृङ्खला 'घाँस $\\to$ फट्याङ्ग्रा $\\to$ भ्यागुता $\\to$ सर्प' मा अचानक सबै भ्यागुता हटेमा के असर पर्छ ?"),
      step(1, "फट्याङ्ग्रा खाने जीव घट्दा फट्याङ्ग्राको संख्या अनियन्त्रित बढेर घाँस/बाली सखाप हुन्छ।"),
      step(2, "भ्यागुता नपाउँदा सर्पको संख्या घट्छ — अर्थात् खाद्य शृङ्खलाको सन्तुलन बिग्रन्छ।"),
    ],
    exampleEn: [
      p(
        "Grass captures $10,000\\text{ J}$ of solar chemical energy. Estimate energy reaching the snake in Grass $\\to$ Grasshopper $\\to$ Frog $\\to$ Snake.",
      ),
      step(
        1,
        "Grasshopper gets $10\\% = 1000\\text{ J}$; Frog gets $10\\% = 100\\text{ J}$; Snake gets $10\\% = 10\\text{ J}$.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("मरेका जीवजन्तु र बोटबिरुवालाई कुहाएर खनिज माटोमा फर्काउने जैविक घटक कुन हो ?")],
      en: [p("Which ecological group breaks down dead organisms and returns mineral nutrients to the soil?")],
      options: [
        opt("a", "उत्पादक (Producers)", "Producers"),
        opt("b", "प्राथमिक उपभोक्ता (Herbivores)", "Primary consumers"),
        opt("c", "विच्छेदक (Decomposers — ब्याक्टेरिया र ढुसी)", "Decomposers (bacteria & fungi)"),
        opt("d", "अजैविक कारक (Abiotic factors)", "Abiotic factors"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "उत्पादकले सूर्यको प्रकाशबाट खाना बनाउँछन्।",
            en: "Producers synthesise food via photosynthesis.",
          },
          b: { ne: "प्राथमिक उपभोक्ताले बिरुवा खान्छन्।", en: "Primary consumers eat living plants." },
          d: {
            ne: "प्रकाश, पानी, हावा अजैविक घटक हुन्।",
            en: "Abiotic factors are non-living environment components.",
          },
        }),
        explanation: {
          ne: [p("विच्छेदक (ब्याक्टेरिया र ढुसी) ले मृत जैविक पदार्थ कुहाएर पारिस्थितिक चक्र पूरा गर्छन्।")],
          en: [p("Decomposers (saprophytic bacteria and fungi) mineralise dead organic matter.")],
        },
      },
    },
  },

  // ── BLE Grade 8 Exam Essentials ────────────────────────────────────────────
  {
    parentCode: "fnd-ble-core",
    code: "fnd-ble-t1-simple-interest-profit-discount-vat",
    titleNe: "साधारण ब्याज, नाफा–नोक्सान, छुट र भ्याट (BLE गणित)",
    titleEn: "Simple Interest, Profit/Loss, Discount & 13% VAT",
    prefix: "BLE Grade 8 Math 1: Interest, Profit & VAT",
    lessonNe: [
      p("कक्षा ८ BLE र आधारभूत जीवनोपयोगी गणितका ४ अनिवार्य सूत्रहरू:"),
      m("SI = \\frac{P \\times T \\times R}{100}, \\qquad A = P + SI"),
      list([
        "**नाफा% / नोक्सान%:** सधैँ **क्रयमूल्य (CP)** मा गनिन्छ: $\\text{Profit } \\% = \\frac{SP - CP}{CP} \\times 100\\%$।",
        "**छुट (Discount):** सधैँ **अङ्कित मूल्य (MP)** मा घटाइन्छ: $SP = MP - \\text{Discount}$।",
        "**भ्याट (नेपालमा $13\\%$ VAT):** छुटपछिको वास्तविक $SP$ मा मात्र जोडिन्छ: $\\text{बिल} = SP + 13\\%\\text{ of } SP$।",
      ]),
    ],
    lessonEn: [
      p("Core commercial arithmetic formulas for Nepal BLE Grade 8 and practical daily pricing:"),
      m(
        "SI = \\frac{P T R}{100}, \\qquad P\\% = \\frac{SP - CP}{CP} \\times 100\\%, \\qquad SP_{\\text{after discount}} = MP \\left(1 - \\frac{d}{100}\\right)",
      ),
      p(
        "Nepal charges **$13\\%$ Value Added Tax (VAT)** on the selling price *after* deducting any shop discount.",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "छुट कहिल्यै भ्याटमा घटाउने होइन — क्रम सधैँ **MP $\\to$ छुट घटाउने ($SP$) $\\to$ १३% VAT जोड्ने** हुन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Always follow the strict sequence: **Marked Price $\\to$ subtract Discount ($SP$) $\\to$ add $13\\%$ VAT**.",
      ),
    ],
    exampleNe: [
      p("रु. १०,००० मा १०% छुट र १३% भ्याट सहित एउटा ज्याकेटको अन्तिम मूल्य कति पर्छ ?"),
      step(1, "छुटपछिको मूल्य $SP = 10,000 - 1,000 = \\text{रु. } 9,000$।"),
      step(2, "१३% VAT $= 9,000 \\times 0.13 = \\text{रु. } 1,170$।"),
      step(3, "कुल तिर्ने रकम $= 9,000 + 1,170 = \\text{रु. } 10,170$।"),
    ],
    exampleEn: [
      p("Find the Simple Interest and total Amount on Rs. $8,000$ at $5\\%$ per annum for $3$ years."),
      step(1, "$SI = \\frac{8000 \\times 3 \\times 5}{100} = \\text{Rs. } 1,200$."),
      step(2, "$A = 8000 + 1200 = \\text{Rs. } 9,200$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("साधारण ब्याजदरमा रु. $5,000$ को $2$ वर्षमा $8\\%$ का दरले कति ब्याज (रु. मा) हुन्छ ?")],
      en: [p("Calculate the Simple Interest (in Rs.) on Rs. $5,000$ for $2$ years at $8\\%$ p.a.")],
      answer: {
        type: "numeric",
        value: 800,
        tolerance: 0.1,
        unit: "Rs.",
        explanation: {
          ne: [p("$SI = \\frac{5000 \\times 2 \\times 8}{100} = \\text{रु. } 800$।")],
          en: [p("$SI = \\frac{5000 \\times 2 \\times 8}{100} = \\text{Rs. } 800$.")],
        },
      },
    },
  },
  {
    parentCode: "fnd-ble-core",
    code: "fnd-ble-t2-linear-graphs-statistics-probability",
    titleNe: "निर्देशाङ्क ग्राफ, औसत–मध्यक र सरल सम्भाव्यता (BLE)",
    titleEn: "Coordinate Plotting, Mean/Median & Intro Probability",
    prefix: "BLE Grade 8 Math 2: Coordinates, Stats & Probability",
    lessonNe: [
      p(
        "कार्टेसियन समतलमा चार चतुर्थांश (Quadrants: **I $(+,+)$**, **II $(-,+)$**, **III $(-,-)$**, **IV $(+,-)$**) र तथ्याङ्कका ३ मुख्य मान:",
      ),
      list([
        "**मध्यमान (Mean):** $\\bar{X} = \\frac{\\sum x}{N}$ (सबै संख्याको योग $\\div$ संख्या संख्या)।",
        "**मध्यिका (Median):** सानोबाट ठुलो क्रममा मिलाउँदा **बिचमा पर्ने मान** (यदि $N$ जोर छ भने बिचका दुईको औसत)।",
        "**सम्भाव्यता:** $P(E) = \\frac{\\text{अनुकूल परिणाम } n(E)}{\\text{कुल परिणाम } n(S)}$, जहिले पनि **$0 \\le P(E) \\le 1$**।",
      ]),
    ],
    lessonEn: [
      p(
        "Cartesian coordinates $(x, y)$ map horizontal $x$ first and vertical $y$ second (Quadrants: I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$). Core summary measures:",
      ),
      m(
        "\\text{Mean } (\\bar{X}) = \\frac{\\sum x}{N}, \\qquad P(E) = \\frac{n(E)}{n(S)} \\quad (0 \\le P(E) \\le 1)",
      ),
      p(
        "Always sort numbers in **ascending order** before picking the **Median** (or averaging the two middle values when $N$ is even).",
      ),
    ],
    noteNe: [
      p("कुनै घटना असम्भव भएमा $P = 0$ र निश्चित भएमा $P = 1$ हुन्छ; सम्भाव्यता कहिल्यै ऋणात्मक वा $1$ भन्दा बढी हुँदैन।"),
    ],
    noteEn: [
      p(
        "For a fair 6-faced die, $n(S) = 6$; prime faces are $\\{2, 3, 5\\}$, giving $P(\\text{prime}) = \\frac{3}{6} = \\frac{1}{2}$.",
      ),
    ],
    exampleNe: [
      p("तथ्याङ्क $12, 5, 8, 15, 10$ को मध्यमान (Mean) र मध्यिका (Median) निकाल्नुहोस्।"),
      step(1, "बढ्दो क्रम: $5, 8, 10, 12, 15$ $\\implies$ बिचको पद **मध्यिका $= 10$**।"),
      step(2, "मध्यमान $= \\frac{5+8+10+12+15}{5} = \\frac{50}{5} = 10$।"),
    ],
    exampleEn: [
      p(
        "Which quadrant contains point $A(-4, 7)$, and what is the distance along the X-axis from the origin?",
      ),
      step(1, "$x < 0$ and $y > 0 \\implies$ **Quadrant II**."),
      step(2, "Horizontal offset from origin $(0,0)$ is $4$ units to the left."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("अंकहरू $4, 9, 6, 11, 10$ को मध्यिका (Median) कति हुन्छ ?")],
      en: [p("Find the median of the data set: $4, 9, 6, 11, 10$.")],
      answer: {
        type: "numeric",
        value: 9,
        tolerance: 0,
        explanation: {
          ne: [p("बढ्दो क्रममा मिलाउँदा: $4, 6, 9, 10, 11$ — तेस्रो (बिचको) मान $9$ हो।")],
          en: [p("Sorted ascending: $4, 6, 9, 10, 11$. The middle (3rd) value is $9$.")],
        },
      },
    },
  },
];

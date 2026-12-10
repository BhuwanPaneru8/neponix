import type { DigitalTopicSpec } from "./helpers.js";
import { callout, diagram, formulaCard, list, m, opt, p, quickCheck, step, whyWrong } from "./helpers.js";

export const SEE_MATHS_TOPICS_PART2: DigitalTopicSpec[] = [
  // ── Ch 9: Indices ──────────────────────────────────────────────────────────
  {
    parentCode: "math-09-indices",
    code: "math-09-t1-laws-of-indices",
    titleNe: "घाताङ्कका नियम र भिन्न/ऋणात्मक घात",
    titleEn: "Laws of Indices & Fractional/Negative Exponents",
    prefix: "SEE Math Ch9: Laws of Indices",
    lessonNe: [
      p("{{घाताङ्क|Indices}} का मूल नियमहरूले ठूला घात भएका बीजीय व्यञ्जकलाई सरल बनाउँछन्:"),
      formulaCard(
        "घाताङ्कका मुख्य नियमहरू (Laws of Indices)",
        "a^m \\cdot a^n = a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n}, \\quad (a^m)^n = a^{mn}, \\quad a^0 = 1\\;(a\\neq 0)",
        [
          { symbol: "a⁻ᵐ = 1/aᵐ", meaning: "ऋणात्मक घातको व्युत्क्रम नियम" },
          { symbol: "a^(1/n) = ⁿ√a", meaning: "भिन्नात्मक मूल रूप" },
        ],
        "पहिले संयुक्त आधारहरू (जस्तै 4 = 2², 27 = 3³) लाई अभाज्य आधारमा बदल्नुहोस्।",
      ),
      quickCheck(
        "यदि $a \\neq 0$ छ भने $5a^0 + (5a)^0$ को मान कति हुन्छ ?",
        [
          { id: "a", text: "$2$" },
          { id: "b", text: "$6$" },
          { id: "c", text: "$0$" },
          { id: "d", text: "$1$" },
        ],
        "b",
        "$5a^0 = 5 \\times 1 = 5$ र $(5a)^0 = 1$, अतः योगफल $5 + 1 = 6$।",
      ),
    ],
    lessonEn: [
      p("Core exponent identities simplify algebraic powers and $n$-th roots ($a^{1/n} = \\sqrt[n]{a}$):"),
      formulaCard(
        "Fundamental Laws of Indices",
        "a^m \\cdot a^n = a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n}, \\quad (a^m)^n = a^{mn}, \\quad a^0 = 1\\;(a\\neq 0)",
        [
          { symbol: "a⁻ᵐ = 1/aᵐ", meaning: "Negative index reciprocal law" },
          { symbol: "a^(1/n) = ⁿ√a", meaning: "Fractional radical root" },
        ],
        "Convert bases to prime powers (e.g., 8 = 2³, 27 = 3³) before adding exponents.",
      ),
      quickCheck(
        "For $a \\neq 0$, evaluate $5a^0 + (5a)^0$.",
        [
          { id: "a", text: "$2$" },
          { id: "b", text: "$6$" },
          { id: "c", text: "$0$" },
          { id: "d", text: "$1$" },
        ],
        "b",
        "$5(1) + 1 = 6$ (the exponent $0$ applies only to $a$ in the first term).",
      ),
    ],
    noteNe: [
      p(
        "यदि $x^{p} = x^{q}$ र $x \\neq 0, 1, -1$ भएमा $p = q$ हुन्छ; र यदि $x^0 = 1$ आएमा सीधा मान $1$ लेख्नुहोस्।",
      ),
    ],
    noteEn: [p("Factor bases into prime powers ($4 = 2^2$, $27 = 3^3$) before applying exponent rules.")],
    exampleNe: [
      p("सरल गर्नुहोस्: $\\frac{2^{n+2} - 2^n}{2^n}$।"),
      step(1, "$2^{n+2} = 2^n \\cdot 2^2 = 4 \\cdot 2^n$ लेख्नुहोस्।"),
      step(2, "$\\frac{2^n(4 - 1)}{2^n} = 3$।"),
    ],
    exampleEn: [
      p("Simplify $\\frac{2^{n+2} - 2^n}{2^n}$."),
      step(1, "Factor $2^n$ from the numerator: $\\frac{2^n(2^2 - 1)}{2^n}$."),
      step(2, "Cancel $2^n$: $4 - 1 = 3$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("$27^{2/3} \\times 2^0$ को मान कति हुन्छ ?")],
      en: [p("Evaluate $27^{2/3} \\times 2^0$.")],
      answer: {
        type: "numeric",
        value: 9,
        tolerance: 0.01,
        explanation: {
          ne: [p("$(3^3)^{2/3} \\times 1 = 3^2 = 9$।")],
          en: [p("$27^{2/3} = (3^3)^{2/3} = 3^2 = 9$, and $2^0 = 1$.")],
        },
      },
    },
  },
  {
    parentCode: "math-09-indices",
    code: "math-09-t2-exponential-equations",
    titleNe: "प्रतिस्थापन विधिबाट घाताङ्कीय समीकरण हल",
    titleEn: "Solving Exponential Equations by Substitution",
    prefix: "SEE Math Ch9: Exponential Equations",
    lessonNe: [
      p(
        "समीकरणमा $2^x$ र $4^x$ (वा $3^x$ र $3^{-x}$) सँगै आएमा $a = 2^x$ प्रतिस्थापन गरी वर्ग समीकरण बनाउनुहोस्। अन्तिम चरणमा $a > 0$ मात्र स्वीकार गरी $x$ को मान निकालिन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "When $4^x$ and $2^x$ or $a^x$ and $a^{-x}$ appear together, substitute $u = a^x$ (with $u > 0$) to form a quadratic equation in $u$, solve for $u$, then match powers back to $x$.",
      ),
    ],
    noteNe: [
      p("$3^{-x} = \\frac{1}{3^x}$ भएकाले $3^x = a$ राख्दा $a + \\frac{1}{a} = k$ बाट तुरुन्त वर्ग समीकरण बन्छ।"),
    ],
    noteEn: [
      p("Because $a^x > 0$ for all real $x$, reject any negative root of $u$ before taking powers back."),
    ],
    exampleNe: [
      p("हल गर्नुहोस्: $2^x + 2^{x+1} = 12$।"),
      step(1, "$2^x(1 + 2) = 12 \\implies 3 \\cdot 2^x = 12$।"),
      step(2, "$2^x = 4 = 2^2 \\implies x = 2$।"),
    ],
    exampleEn: [
      p("Solve $2^x + 2^{x+1} = 12$."),
      step(1, "$2^x(1 + 2^1) = 12 \\implies 3 \\cdot 2^x = 12$."),
      step(2, "$2^x = 4 = 2^2 \\implies x = 2$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("यदि $3^x + 3^{-x} = \\frac{10}{3}$ छ र $x > 0$ छ भने $x$ को मान कति हुन्छ ?")],
      en: [p("If $3^x + 3^{-x} = \\frac{10}{3}$ and $x > 0$, find $x$.")],
      answer: {
        type: "numeric",
        value: 1,
        tolerance: 0.01,
        explanation: {
          ne: [
            p(
              "$3^x = u$ राख्दा $u + \\frac{1}{u} = \\frac{10}{3} \\implies u = 3$ (किनकि $x>0$) $\\implies x = 1$।",
            ),
          ],
          en: [
            p(
              "Let $u = 3^x$: $3u^2 - 10u + 3 = 0 \\implies u = 3$ or $1/3$. For $x>0$, $3^x = 3 \\implies x = 1$.",
            ),
          ],
        },
      },
    },
  },

  // ── Ch 10: Triangles & Quadrilaterals ──────────────────────────────────────
  {
    parentCode: "math-10-triangles-quads",
    code: "math-10-t1-same-base-parallels",
    titleNe: "एउटै आधार र समानान्तर रेखाबिचका समानान्तर चतुर्भुज र त्रिभुज",
    titleEn: "Parallelograms & Triangles on Same Base Between Parallels",
    prefix: "SEE Math Ch10: Same Base Between Parallels",
    lessonNe: [
      list([
        "**साध्य १:** एउटै आधार र उही समानान्तर रेखाहरूबिच बनेका समानान्तर चतुर्भुजहरूको क्षेत्रफल बराबर हुन्छ।",
        "**साध्य २:** एउटै आधार र उही समानान्तर रेखाहरूबिच बनेको त्रिभुजको क्षेत्रफल समानान्तर चतुर्भुजको क्षेत्रफलको **आधा** हुन्छ ($\\triangle = \\frac{1}{2}\\square$)।",
        "**साध्य ३:** एउटै आधार र उही समानान्तर रेखाबिचका त्रिभुजहरूको क्षेत्रफल बराबर हुन्छ।",
      ]),
    ],
    lessonEn: [
      list([
        "**Theorem 1:** Parallelograms standing on the same base and between the same parallel lines are equal in area.",
        "**Theorem 2:** The area of a triangle is **half** the area of a parallelogram on the same base and between the same parallel lines.",
        "**Theorem 3:** Triangles on the same (or equal) base and between the same parallels have equal areas.",
      ]),
    ],
    noteNe: [
      p(
        "परीक्षामा साध्य प्रमाणित गर्दा (१) दिइएको, (२) प्रमाणित गर्नुपर्ने, (३) रचना (आवश्यक परेमा), र (४) तथ्य-कारण तालिका अनिवार्य लेख्नुहोस्।",
      ),
    ],
    noteEn: [
      p(
        "Always structure Group D theorem proofs clearly: **Given → To Prove → Construction → Proof table (Statements | Reasons)**.",
      ),
    ],
    exampleNe: [
      p(
        "समानान्तर चतुर्भुज $ABCD$ को क्षेत्रफल $48\\text{ cm}^2$ छ। एउटै आधार $CD$ र समानान्तर रेखा $AB \\parallel CD$ बिच बनेको $\\triangle ECD$ को क्षेत्रफल कति हुन्छ ?",
      ),
      step(1, "$\\triangle ECD$ र $\\square ABCD$ एउटै आधार $CD$ र उही समानान्तर रेखाबिच छन्।"),
      step(2, "$\\text{Area}(\\triangle ECD) = \\frac{1}{2} \\times 48 = 24\\text{ cm}^2$।"),
    ],
    exampleEn: [
      p(
        "Parallelogram $ABCD$ has area $48\\text{ cm}^2$. Find the area of $\\triangle ECD$ standing on base $CD$ between $AB \\parallel CD$.",
      ),
      step(1, "$\\triangle ECD$ and $\\square ABCD$ share base $CD$ between $AB \\parallel CD$."),
      step(2, "$\\text{Area}(\\triangle ECD) = \\frac{1}{2}(48) = 24\\text{ cm}^2$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि त्रिभुज $PQR$ को क्षेत्रफल $18\\text{ cm}^2$ छ भने सोही आधार र समानान्तर रेखाबिच बनेको समानान्तर चतुर्भुजको क्षेत्रफल ($\\text{cm}^2$ मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If $\\triangle PQR$ has area $18\\text{ cm}^2$, what is the area (in $\\text{cm}^2$) of a parallelogram on the same base and between the same parallels?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 36,
        tolerance: 0.01,
        unit: "cm^2",
        explanation: {
          ne: [p("समानान्तर चतुर्भुजको क्षेत्रफल त्रिभुजको दोब्बर हुन्छ: $2 \\times 18 = 36\\text{ cm}^2$।")],
          en: [p("Area of parallelogram $= 2 \\times 18 = 36\\text{ cm}^2$.")],
        },
      },
    },
  },
  {
    parentCode: "math-10-triangles-quads",
    code: "math-10-t2-area-theorems-riders",
    titleNe: "मध्यरेखा र अनदेखा ज्यामितीय राइडर प्रमाण",
    titleEn: "Median Area Bisector & Geometry Riders",
    prefix: "SEE Math Ch10: Medians & Area Riders",
    lessonNe: [
      p(
        "कुनै पनि त्रिभुजको **मध्यरेखा (Median)** ले त्रिभुजलाई बराबर क्षेत्रफल भएका दुई त्रिभुजमा विभाजन गर्छ, किनकि दुवैका आधार र शीर्षबिन्दुबाट आउने उचाइ बराबर हुन्छन्। समलम्ब (Trapezium) मा विकर्ण र समानान्तर भुजाबिच बनेका पखेटा त्रिभुजहरू बराबर हुन्छन्।",
      ),
    ],
    lessonEn: [
      p(
        "A **median** of a triangle divides it into two triangles of equal area (equal bases on the same line sharing the opposite vertex, hence identical altitude). Use this plus $\\triangle = \\frac{1}{2}\\square$ to solve Group D riders.",
      ),
    ],
    noteNe: [p("दुवै पक्षमा एउटै साझा त्रिभुज जोड्दा वा घटाउँदा अधिकांश अनदेखा राइडर प्रमाणित हुन्छन्।")],
    noteEn: [
      p(
        "Adding or subtracting a shared triangle from equal-area regions proves most unseen Group D riders cleanly.",
      ),
    ],
    exampleNe: [
      p(
        "$\\triangle ABC$ मा $AD$ मध्यरेखा हो र $E$ चाहिँ $AD$ को मध्यबिन्दु हो। $\\text{Area}(\\triangle BED) = \\frac{1}{4}\\text{Area}(\\triangle ABC)$ प्रमाणित गर्नुहोस्।",
      ),
      step(1, "$AD$ मध्यरेखा भएकाले $\\triangle ABD = \\frac{1}{2}\\triangle ABC$।"),
      step(
        2,
        "$BE$, $\\triangle ABD$ को मध्यरेखा भएकाले $\\triangle BED = \\frac{1}{2}\\triangle ABD = \\frac{1}{4}\\triangle ABC$।",
      ),
    ],
    exampleEn: [
      p(
        "In $\\triangle ABC$, $AD$ is a median and $E$ is the midpoint of $AD$. Show $\\triangle BED = \\frac{1}{4}\\triangle ABC$.",
      ),
      step(1, "Median $AD$ gives $\\triangle ABD = \\frac{1}{2}\\triangle ABC$."),
      step(
        2,
        "Median $BE$ of $\\triangle ABD$ gives $\\triangle BED = \\frac{1}{2}\\triangle ABD = \\frac{1}{4}\\triangle ABC$.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("$\\triangle ABC$ को मध्यरेखा $AD$ ले $\\triangle ABC$ लाई कुन गुण भएका दुई त्रिभुजमा बाँड्छ ?")],
      en: [
        p("A median $AD$ of $\\triangle ABC$ always splits $\\triangle ABC$ into two triangles that are:"),
      ],
      options: [
        opt("a", "सधैँ समबाहु", "Always equilateral"),
        opt("b", "क्षेत्रफलमा बराबर", "Equal in area"),
        opt("c", "सधैँ समरूप (Congruent)", "Always congruent"),
        opt("d", "समकोणी", "Right-angled"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "आधार र भुजा बराबर हुँदैनन्।", en: "Sides need not be equal." },
          c: {
            ne: "द्विभुजा बराबर हुँदा मात्र Congruent हुन्छन्।",
            en: "Congruence holds only for isosceles triangles.",
          },
          d: { ne: "$AD \\perp BC$ नहुन सक्छ।", en: "Median need not be perpendicular." },
        }),
        explanation: {
          ne: [p("आधार बराबर ($BD = DC$) र उचाइ समान भएकाले क्षेत्रफल सधैँ बराबर हुन्छ।")],
          en: [p("Equal bases ($BD=DC$) with identical altitude yield equal areas.")],
        },
      },
    },
  },

  // ── Ch 11: Construction ────────────────────────────────────────────────────
  {
    parentCode: "math-11-construction",
    code: "math-11-t1-equal-area-triangle-quad",
    titleNe: "चतुर्भुजको क्षेत्रफलसँग बराबर क्षेत्रफलको त्रिभुज रचना",
    titleEn: "Constructing a Triangle Equal in Area to a Quadrilateral",
    prefix: "SEE Math Ch11: Triangle Equal to Quadrilateral",
    lessonNe: [
      p(
        "दिइएको चतुर्भुज $ABCD$ को क्षेत्रफलसँग बराबर त्रिभुज रच्न एक विकर्ण $AC$ जोडी $D$ बाट $DE \\parallel AC$ खिचिन्छ जसले विस्तारित $BC$ लाई $E$ मा काट्छ; तब $\\triangle ABE$ को क्षेत्रफल $\\square ABCD$ सँग बराबर हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "To construct a triangle equal in area to quadrilateral $ABCD$: draw diagonal $AC$, construct $DE \\parallel AC$ through $D$ meeting extended $BC$ at $E$, and join $AE$. Because $\\triangle ACE = \\triangle ACD$, adding $\\triangle ABC$ makes $\\text{Area}(\\triangle ABE) = \\text{Area}(ABCD)$.",
      ),
    ],
    noteNe: [p("चाप र कम्पासले सफा चिह्न देखिने गरी समानान्तर रेखा खिच्नुहोस् र आवश्यक प्रमाण वाक्य अनिवार्य लेख्नुहोस्।")],
    noteEn: [
      p(
        "Keep compass construction arcs visible and always add the 2-line area justification below the diagram.",
      ),
    ],
    exampleNe: [
      p(
        "चतुर्भुज $PQRS$ बाट विकर्ण $PR$ र समानान्तर $ST \\parallel PR$ खिची $QT$ जोडेमा कुन त्रिभुज $\\square PQRS$ बराबर हुन्छ ?",
      ),
      step(1, "एउटै आधार $PR$ र $PR \\parallel ST$ बिच $\\triangle PRS = \\triangle PRT$ हुन्छ।"),
      step(2, "दुवैमा $\\triangle PQR$ जोड्दा $\\triangle PQT = \\square PQRS$ प्रमाणित हुन्छ।"),
    ],
    exampleEn: [
      p(
        "In quadrilateral $PQRS$, diagonal $PR$ is joined and $ST \\parallel PR$ meets extended $QR$ at $T$. Which triangle equals $PQRS$?",
      ),
      step(
        1,
        "$\\triangle PRS$ and $\\triangle PRT$ stand on base $PR$ between $PR \\parallel ST$, so their areas are equal.",
      ),
      step(2, "Adding $\\triangle PQR$ to both gives $\\text{Area}(\\triangle PQT) = \\text{Area}(PQRS)$."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("चतुर्भुज $ABCD$ बराबरको त्रिभुज $ABE$ रच्दा कुन आधार र समानान्तर रेखाबिच का त्रिभुज बराबर हुन्छन् ?")],
      en: [
        p(
          "When constructing $\\triangle ABE = \\text{quad } ABCD$ using $DE \\parallel AC$, which two triangles share base $AC$ between the parallels?",
        ),
      ],
      options: [
        opt("a", "$\\triangle ACD$ र $\\triangle ACE$", "$\\triangle ACD$ and $\\triangle ACE$"),
        opt("b", "$\\triangle ABC$ र $\\triangle CDE$", "$\\triangle ABC$ and $\\triangle CDE$"),
        opt("c", "$\\triangle ABD$ र $\\triangle BCE$", "$\\triangle ABD$ and $\\triangle BCE$"),
        opt("d", "$\\triangle BCD$ र $\\triangle ADE$", "$\\triangle BCD$ and $\\triangle ADE$"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: { ne: "तिनीहरूको आधार र समानान्तर रेखा मिल्दैन।", en: "Those do not lie on base $AC$." },
          c: { ne: "विकर्ण $AC$ हो, $BD$ होइन।", en: "Construction uses diagonal $AC$." },
          d: { ne: "समान आधार $AC$ छैन।", en: "Wrong base." },
        }),
        explanation: {
          ne: [p("$AC \\parallel DE$ मा आधारित $\\triangle ACD$ र $\\triangle ACE$ बराबर हुन्छन्।")],
          en: [p("$\\triangle ACD$ and $\\triangle ACE$ lie on base $AC$ between $AC \\parallel DE$.")],
        },
      },
    },
  },
  {
    parentCode: "math-11-construction",
    code: "math-11-t2-equal-area-parallelogram",
    titleNe: "त्रिभुजको क्षेत्रफल बराबर समानान्तर चतुर्भुज रचना",
    titleEn: "Constructing Parallelogram Equal to a Triangle",
    prefix: "SEE Math Ch11: Parallelogram Equal to Triangle",
    lessonNe: [
      p(
        "दिइएको $\\triangle ABC$ को क्षेत्रफल बराबर दिइएको कोण $\\theta$ भएको समानान्तर चतुर्भुज रच्न: $BC$ को मध्यबिन्दु $M$ पत्ता लगाउनुहोस्, $A$ बाट $BC$ सँग समानान्तर रेखा खिच्नुहोस्, र $M$ बाट कोण $\\theta$ बनाई $\\square MDEN$ पूरा गर्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "To construct a parallelogram with given angle $\\theta$ equal in area to $\\triangle ABC$: bisect base $BC$ at $M$, draw $AP \\parallel BC$, construct angle $\\theta$ at $M$ cutting $AP$ at $E$, and complete parallelogram $MCDE$ on half-base $MC = \\frac{1}{2}BC$.",
      ),
    ],
    noteNe: [
      p(
        "समानान्तर चतुर्भुजको आधार त्रिभुजको आधारको **आधा** ($MC = \\frac{1}{2}BC$) र उचाइ बराबर हुने भएकाले दुवैको क्षेत्रफल समान हुन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Same height with half the base gives $\\text{Area}(\\square) = \\left(\\frac{1}{2}b\\right) h = \\text{Area}(\\triangle)$.",
      ),
    ],
    exampleNe: [
      p(
        "$6\\text{ cm}$ आधार र $5\\text{ cm}$ उचाइ भएको $\\triangle ABC$ सँग बराबर क्षेत्रफलको समानान्तर चतुर्भुज रच्दा आधार र उचाइ कति हुनुपर्छ ?",
      ),
      step(1, "आधार $BC = 6\\text{ cm}$ लाई समद्विभाजन गर्दा $MC = 3\\text{ cm}$ हुन्छ।"),
      step(
        2,
        "उचाइ $5\\text{ cm}$ यथावत् रहँदा $\\square = 3 \\times 5 = 15\\text{ cm}^2 = \\frac{1}{2}(6)(5)$।",
      ),
    ],
    exampleEn: [
      p(
        "A triangle has base $6\\text{ cm}$ and height $5\\text{ cm}$. What base and height give an equal-area parallelogram between the same parallels?",
      ),
      step(1, "Bisecting base $6\\text{ cm}$ gives parallelogram base $MC = 3\\text{ cm}$."),
      step(
        2,
        "Between the same parallels, height stays $5\\text{ cm}$, yielding area $3 \\times 5 = 15\\text{ cm}^2$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि त्रिभुजको आधार $10\\text{ cm}$ छ र समान उचाइमा त्यस बराबरको समानान्तर चतुर्भुज रच्नुपर्दा आधार ($\\text{cm}$ मा) कति हुनुपर्छ ?",
        ),
      ],
      en: [
        p(
          "If a triangle has base $10\\text{ cm}$, what base length (in cm) is needed for an equal-area parallelogram of the same height?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 5,
        tolerance: 0.01,
        unit: "cm",
        explanation: {
          ne: [p("आधार त्रिभुजको आधा $10/2 = 5\\text{ cm}$ हुन्छ।")],
          en: [p("Half of the triangle's base: $10/2 = 5\\text{ cm}$.")],
        },
      },
    },
  },

  // ── Ch 12: Circles ─────────────────────────────────────────────────────────
  {
    parentCode: "math-12-circles",
    code: "math-12-t1-central-inscribed-angle",
    titleNe: "केन्द्रीय कोण, परिधि कोण र अर्धवृत्त कोण साध्य",
    titleEn: "Central Angle, Inscribed Angle & Semicircle Theorems",
    prefix: "SEE Math Ch12: Central & Inscribed Angles",
    lessonNe: [
      list([
        "**केन्द्रीय कोण = २ × परिधि कोण:** एउटै चापमा बनेको केन्द्रीय कोण परिधि कोणको दोब्बर हुन्छ ($\\angle AOB = 2\\angle ACB$)।",
        "**समान चापका परिधि कोण:** एउटै चापमा बनेका परिधि कोणहरू बराबर हुन्छन्।",
        "**अर्धवृत्तमा बनेको कोण:** व्यासले परिधिमा सधैँ **$90^\\circ$** कोण बनाउँछ।",
      ]),
      diagram(
        {
          kind: "geometry",
          shape: "circle",
          aLabel: "r",
          bLabel: "जीवा (Chord)",
        },
        "वृत्तका मुख्य भागहरू: केन्द्र O, अर्धव्यास (r) र जीवा",
      ),
      formulaCard(
        "वृत्तका मुख्य कोण सम्बन्ध",
        "\\angle AOB = 2\\angle ACB, \\qquad \\text{अर्धवृत्त कोण} = 90^\\circ",
        [
          { symbol: "\\angle AOB", meaning: "केन्द्रीय कोण (Central angle)" },
          { symbol: "\\angle ACB", meaning: "परिधि कोण (Inscribed angle)" },
        ],
        "चाप AB एउटै छ भनी यकिन गरेर मात्र दोब्बर/आधा नियम लगाउनुहोस्।",
      ),
      quickCheck(
        "अर्धवृत्त (Semicircle) भित्र व्यासले परिधिमा बनाउने कोण कति डिग्री हुन्छ ?",
        [
          { id: "a", text: "$90^\\circ$" },
          { id: "b", text: "$180^\\circ$" },
          { id: "c", text: "$45^\\circ$" },
        ],
        "a",
        "व्यासले केन्द्रमा $180^\\circ$ बनाउने हुनाले परिधि कोण त्यसको आधा अर्थात् $90^\\circ$ हुन्छ।",
      ),
    ],
    lessonEn: [
      list([
        "**Central Angle Theorem:** The angle subtended by an arc at the centre is double the inscribed angle at the remaining circumference ($\\angle AOB = 2\\angle ACB$).",
        "**Same Arc Property:** Inscribed angles subtended by the same arc (in the same segment) are equal.",
        "**Angle in a Semicircle:** Any angle subtended by a diameter on the circumference is **$90^\\circ$**.",
      ]),
      diagram(
        {
          kind: "geometry",
          shape: "circle",
          aLabel: "Radius (r)",
          bLabel: "Chord",
        },
        "Circle Anatomy: Centre O, Radius r, and Chord",
      ),
      formulaCard(
        "Central & Inscribed Angle Rules",
        "\\angle AOB = 2\\angle ACB, \\qquad \\text{Angle in Semicircle} = 90^\\circ",
        [
          { symbol: "\\angle AOB", meaning: "Central angle subtended by arc AB" },
          { symbol: "\\angle ACB", meaning: "Inscribed angle on the same arc AB" },
        ],
        "Confirm both angles stand on the exact same arc before doubling or halving.",
      ),
      quickCheck(
        "What is the measure of any angle inscribed inside a semicircle (subtended by a diameter)?",
        [
          { id: "a", text: "$90^\\circ$" },
          { id: "b", text: "$180^\\circ$" },
          { id: "c", text: "$45^\\circ$" },
        ],
        "a",
        "A diameter forms a straight 180° angle at the centre, so the inscribed angle is half: 90°.",
      ),
    ],
    noteNe: [p("केन्द्रीय कोण र परिधि कोण एउटै चापमा उभिएको यकिन गर्न चापका दुई छेउबिन्दु $A$ र $B$ हेर्नुहोस्।")],
    noteEn: [p("Match endpoints of the arc carefully so you never mix up major vs minor arc angles.")],
    exampleNe: [
      p("वृत्तको केन्द्र $O$ मा चाप $AB$ ले $\\angle AOB = 110^\\circ$ बनाएमा परिधि कोण $\\angle ACB$ कति हुन्छ ?"),
      step(1, "एउटै चाप $AB$ भएकाले $\\angle ACB = \\frac{1}{2}\\angle AOB$।"),
      step(2, "$\\angle ACB = \\frac{110^\\circ}{2} = 55^\\circ$।"),
    ],
    exampleEn: [
      p(
        "In a circle with centre $O$, central $\\angle AOB = 110^\\circ$. Find inscribed $\\angle ACB$ on the same arc $AB$.",
      ),
      step(
        1,
        "$\\angle ACB = \\frac{1}{2}\\angle AOB$ (inscribed angle is half the central angle on the same arc).",
      ),
      step(2, "$\\angle ACB = 55^\\circ$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("यदि एउटै चापमा परिधि कोण $38^\\circ$ छ भने केन्द्रीय कोण (डिग्रीमा) कति हुन्छ ?")],
      en: [
        p(
          "If an inscribed angle on arc $AB$ is $38^\\circ$, find the central angle on the same arc (in degrees).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 76,
        tolerance: 0.01,
        unit: "deg",
        explanation: {
          ne: [p("केन्द्रीय कोण $= 2 \\times 38^\\circ = 76^\\circ$।")],
          en: [p("$2 \\times 38^\\circ = 76^\\circ$.")],
        },
      },
    },
  },
  {
    parentCode: "math-12-circles",
    code: "math-12-t2-cyclic-quad-tangents",
    titleNe: "चक्रीय चतुर्भुज र स्पर्शरेखा साध्यहरू",
    titleEn: "Cyclic Quadrilateral & Tangent Theorems",
    prefix: "SEE Math Ch12: Cyclic Quadrilateral & Tangents",
    lessonNe: [
      list([
        "**चक्रीय चतुर्भुज (Cyclic Quadrilateral):** सम्मुख कोणहरूको योग **$180^\\circ$** हुन्छ ($\\angle A + \\angle C = 180^\\circ$), र बाहिरी कोण सम्मुख भित्री कोणसँग बराबर हुन्छ।",
        "**स्पर्शरेखा (Tangent):** स्पर्शबिन्दुमा अर्धव्यास स्पर्शरेखासँग **लम्ब ($90^\\circ$)** हुन्छ; बाहिरी बिन्दुबाट खिचिएका दुई स्पर्शरेखा लम्बाइमा बराबर हुन्छन्।",
      ]),
    ],
    lessonEn: [
      list([
        "**Cyclic Quadrilateral:** Opposite angles are supplementary ($\\angle A + \\angle C = 180^\\circ$); exterior angle equals opposite interior angle.",
        "**Circle Tangents:** Radius to point of contact is perpendicular ($90^\\circ$) to the tangent; two tangents from an external point are equal in length.",
      ]),
    ],
    noteNe: [
      p(
        "स्पर्शरेखा–जीवा कोण साध्य (Alternate Segment Theorem) अनुसार जीवा र स्पर्शरेखाबिचको कोण एकान्तर वृत्तखण्डको परिधि कोणसँग बराबर हुन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Never assume a quadrilateral inside a circle is cyclic unless all four vertices touch the circumference (not the centre!).",
      ),
    ],
    exampleNe: [
      p("चक्रीय चतुर्भुज $PQRS$ मा $\\angle P = 75^\\circ$ भए $\\angle R$ कति हुन्छ ?"),
      step(1, "सम्मुख कोण पूरक हुन्छन्: $\\angle P + \\angle R = 180^\\circ$।"),
      step(2, "$\\angle R = 180^\\circ - 75^\\circ = 105^\\circ$।"),
    ],
    exampleEn: [
      p("In cyclic quadrilateral $PQRS$, $\\angle P = 75^\\circ$. Find $\\angle R$."),
      step(1, "Opposite angles sum to $180^\\circ$."),
      step(2, "$\\angle R = 180^\\circ - 75^\\circ = 105^\\circ$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("चक्रीय चतुर्भुज $ABCD$ मा $\\angle B = 112^\\circ$ भए सम्मुख कोण $\\angle D$ (डिग्रीमा) कति हुन्छ ?")],
      en: [
        p(
          "In cyclic quadrilateral $ABCD$, $\\angle B = 112^\\circ$. Find the opposite angle $\\angle D$ (in degrees).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 68,
        tolerance: 0.01,
        unit: "deg",
        explanation: {
          ne: [p("$180^\\circ - 112^\\circ = 68^\\circ$।")],
          en: [p("$\\angle D = 180^\\circ - 112^\\circ = 68^\\circ$.")],
        },
      },
    },
  },

  // ── Ch 13: Trigonometry (Height & Distance) ────────────────────────────────
  {
    parentCode: "math-13-trigonometry",
    code: "math-13-t1-elevation-depression",
    titleNe: "उन्नतांश कोण र अवनति कोण",
    titleEn: "Angle of Elevation vs Angle of Depression",
    prefix: "SEE Math Ch13: Elevation & Depression",
    lessonNe: [
      p(
        "क्षितिज दृष्टिरेखाभन्दा **माथि** हेर्दा बन्ने कोण {{उन्नतांश कोण|Angle of Elevation}} र **तल** हेर्दा बन्ने कोण {{अवनति कोण|Angle of Depression}} हो। एकान्तर कोण बराबर हुने हुँदा अवनति कोण तलको त्रिभुजको उन्नतांश कोणसँग बराबर हुन्छ।",
      ),
      m(
        "\\tan\\theta = \\frac{p}{b}, \\qquad \\sin\\theta = \\frac{p}{h}, \\qquad \\cos\\theta = \\frac{b}{h}",
      ),
      diagram(
        {
          kind: "geometry",
          shape: "rightTriangle",
          aLabel: "उचाइ (p)",
          bLabel: "आधार (b)",
          cLabel: "कर्ण (h)",
          angleLabel: "θ",
        },
        "उचाइ र दूरीको समकोणी त्रिभुज नमुना",
      ),
      quickCheck(
        "यदि टावरको उचाइ $p$ र छाया $b$ बराबर ($p = b$) भए सूर्यको उन्नतांश कोण $\\theta$ कति हुन्छ ?",
        [
          { id: "a", text: "$30^\\circ$" },
          { id: "b", text: "$45^\\circ$" },
          { id: "c", text: "$60^\\circ$" },
        ],
        "b",
        "$\\tan\\theta = p/b = 1 \\implies \\theta = 45^\\circ$।",
      ),
    ],
    lessonEn: [
      p(
        "An **Angle of Elevation** tilts *upward* from the observer's horizontal eye line; an **Angle of Depression** tilts *downward*. By alternate interior angles, depression from height equals elevation from ground.",
      ),
      diagram(
        {
          kind: "geometry",
          shape: "rightTriangle",
          aLabel: "Height (p)",
          bLabel: "Base (b)",
          cLabel: "Hypotenuse (h)",
          angleLabel: "θ",
        },
        "Right-Triangle Model for Height & Distance",
      ),
      formulaCard(
        "SEE Standard Tangent Ratios",
        "\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}, \\qquad \\tan 45^\\circ = 1, \\qquad \\tan 60^\\circ = \\sqrt{3}",
        [
          { symbol: "p", meaning: "Vertical height opposite angle θ" },
          { symbol: "b", meaning: "Horizontal ground distance adjacent to θ" },
        ],
        "Use tan θ = p / b whenever a problem relates tower height and ground shadow/distance.",
      ),
      quickCheck(
        "When a pole's height equals the length of its shadow ($p = b$), what is the sun's angle of elevation?",
        [
          { id: "a", text: "$30^\\circ$" },
          { id: "b", text: "$45^\\circ$" },
          { id: "c", text: "$60^\\circ$" },
        ],
        "b",
        "$\\tan\\theta = p/b = 1 \\implies \\theta = 45^\\circ$.",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "मानिस वा दर्शकको उचाइ दिइएको भए समकोणी त्रिभुजको लम्ब ($p$) र स्तम्भ/रूखको कुल उचाइ जोडेर अन्तिम उत्तर लेख्न नभुल्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "When observer height (e.g. $1.5\\text{ m}$) is given, remember to add it to the right-triangle vertical height at the end.",
      ),
    ],
    exampleNe: [
      p("$30\\text{ m}$ अग्लो धरहराको फेदबाट $30\\sqrt{3}\\text{ m}$ टाढाबाट टुप्पो हेर्दा उन्नतांश कोण कति हुन्छ ?"),
      step(1, "$\\tan\\theta = \\frac{p}{b} = \\frac{30}{30\\sqrt{3}} = \\frac{1}{\\sqrt{3}}$।"),
      step(2, "$\\theta = 30^\\circ$।"),
    ],
    exampleEn: [
      p(
        "From a point $30\\sqrt{3}\\text{ m}$ away from a $30\\text{ m}$ tower base, find the angle of elevation to its top.",
      ),
      step(1, "$\\tan\\theta = \\frac{30}{30\\sqrt{3}} = \\frac{1}{\\sqrt{3}}$."),
      step(2, "$\\theta = 30^\\circ$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("जमिनमा $45^\\circ$ उन्नतांश कोणमा $20\\text{ m}$ टाढाबाट देखिने खम्बाको उचाइ (मिटरमा) कति हुन्छ ?")],
      en: [
        p(
          "A pole casts a shadow $20\\text{ m}$ long when the sun's angle of elevation is $45^\\circ$. Find the height of the pole (in m).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 20,
        tolerance: 0.01,
        unit: "m",
        explanation: {
          ne: [p("$h = 20 \\cdot \\tan 45^\\circ = 20 \\times 1 = 20\\text{ m}$।")],
          en: [p("$h = 20 \\tan 45^\\circ = 20\\text{ m}$.")],
        },
      },
    },
  },
  {
    parentCode: "math-13-trigonometry",
    code: "math-13-t2-double-triangle-heights",
    titleNe: "दोहोरो समकोणी त्रिभुजको उचाइ र दूरी समस्या",
    titleEn: "Double Right-Triangle Height & Distance Problems",
    prefix: "SEE Math Ch13: Double Right-Triangle Heights",
    lessonNe: [
      p(
        "दुईवटा स्थानबाट एउटै धरहरा हेर्दा वा एउटा भवनमाथि अर्को झन्डा/स्तम्भ राख्दा बन्ने **दुई समकोणी त्रिभुज** मा साझा भुजा बराबर गरी अज्ञात उचाइ वा दूरी निकालिन्छ। नजिक जाँदा उन्नतांश कोण बढ्छ ($60^\\circ$ नजिक, $30^\\circ$ टाढा)।",
      ),
    ],
    lessonEn: [
      p(
        "When two angles (such as $30^\\circ$ and $60^\\circ$) appear in one figure, label the common vertical height $h$ or horizontal distance $x$ and eliminate one variable between the two $\\tan$ equations.",
      ),
    ],
    noteNe: [p("भवनमाथि अर्को खम्बा/झन्डा भएको प्रश्नमा पहिले सानो त्रिभुजबाट आधार $x$ निकालेर ठुलो त्रिभुजमा राख्नुहोस्।")],
    noteEn: [
      p(
        "Remember $\\tan 60^\\circ = \\sqrt{3}$ applies to the steeper closer line, and $\\tan 30^\\circ = 1/\\sqrt{3}$ to the farther line.",
      ),
    ],
    exampleNe: [
      p(
        "$10\\sqrt{3}\\text{ m}$ अग्लो धरहराको टुप्पोलाई एउटै सरल रेखामा रहेका दुई स्थानबाट $60^\\circ$ र $30^\\circ$ कोणमा हेरिन्छ। ती स्थानबिचको दूरी निकाल्नुहोस्।",
      ),
      step(1, "नजिकको दूरी $x_1$: $\\tan 60^\\circ = \\frac{10\\sqrt{3}}{x_1} \\implies x_1 = 10\\text{ m}$।"),
      step(2, "टाढाको दूरी $x_2$: $\\tan 30^\\circ = \\frac{10\\sqrt{3}}{x_2} \\implies x_2 = 30\\text{ m}$।"),
      step(3, "दुई स्थानबिचको दूरी $= 30 - 10 = 20\\text{ m}$।"),
    ],
    exampleEn: [
      p(
        "The top of a $10\\sqrt{3}\\text{ m}$ tower has elevations $60^\\circ$ and $30^\\circ$ from two collinear points on the same side. Find the distance between the points.",
      ),
      step(1, "Near point: $\\tan 60^\\circ = \\frac{10\\sqrt{3}}{x_1} \\implies x_1 = 10\\text{ m}$."),
      step(2, "Far point: $\\tan 30^\\circ = \\frac{10\\sqrt{3}}{x_2} \\implies x_2 = 30\\text{ m}$."),
      step(3, "Distance $= 30 - 10 = 20\\text{ m}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p("माथिल्लो उदाहरणमा दुवै स्थान धरहराको **विपरीत** तर्फ भएको भए ती बिन्दुबिचको कुल दूरी (मिटरमा) कति हुन्थ्यो ?"),
      ],
      en: [
        p(
          "In the worked example ($x_1 = 10\\text{ m}$ and $x_2 = 30\\text{ m}$), if the two points were on **opposite** sides of the tower, what would their distance be (in m)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 40,
        tolerance: 0.1,
        unit: "m",
        explanation: {
          ne: [p("विपरीत दिशामा दूरी जोडिन्छ: $10 + 30 = 40\\text{ m}$।")],
          en: [p("On opposite sides, distances add: $10 + 30 = 40\\text{ m}$.")],
        },
      },
    },
  },

  // ── Ch 14: Statistics ──────────────────────────────────────────────────────
  {
    parentCode: "math-14-statistics",
    code: "math-14-t1-grouped-mean-median",
    titleNe: "वर्गीकृत तथ्याङ्कको मध्यक र मध्यका",
    titleEn: "Grouped Mean, Median & Modal Class",
    prefix: "SEE Math Ch14: Grouped Mean & Median",
    lessonNe: [
      formulaCard(
        "वर्गीकृत मध्यक (Mean) र मध्यका (Median) सूत्र",
        "\\bar{X} = \\frac{\\sum f m}{N}, \\qquad M_d = L + \\frac{\\frac{N}{2} - c.f.}{f} \\times h",
        [
          { symbol: "L, f, h", meaning: "मध्यका वर्गको तल्लो सीमा, बारम्बारता र वर्ग अन्तराल" },
          { symbol: "c.f.", meaning: "मध्यका वर्गभन्दा **ठीक अघिल्लो वर्गको** संचयी बारम्बारता" },
        ],
        "N/2 बराबर वा लगत्तै ठूलो c.f. बाट मध्यका वर्ग छान्नुहोस्।",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "freq",
          bars: [
            { label: "0–10", value: 4, tone: "neutral" },
            { label: "10–20", value: 7, tone: "primary" },
            { label: "20–30 (Modal)", value: 12, tone: "success" },
            { label: "30–40", value: 5, tone: "primary" },
            { label: "40–50", value: 2, tone: "neutral" },
          ],
        },
        "वर्गीकृत बारम्बारता स्तम्भचित्र (Class Frequencies)",
        "सबैभन्दा अग्लो स्तम्भ (20–30) ले बहुलक वर्ग (Modal class) र केन्द्रबिन्दु देखाउँछ।",
      ),
      p(
        "मध्यका (Median) निकाल्न पहिले संचयी बारम्बारता ($c.f.$) तालिका बनाउनुहोस्, $\\frac{N}{2}$ बाट मध्यका वर्ग छान्नुहोस् र सोभन्दा ठीक माथिको $c.f.$ राख्नुहोस्।",
      ),
      quickCheck(
        "वर्गीकृत तथ्याङ्कमा मध्यका सूत्र $L + \\frac{N/2 - c.f.}{f}\\times h$ भित्रको `$c.f.$` कुन वर्गको राखिन्छ ?",
        [
          { id: "a", text: "मध्यका वर्गकै $c.f.$" },
          { id: "b", text: "मध्यका वर्गभन्दा ठीक अघिल्लो (Preceding) वर्गको $c.f.$" },
          { id: "c", text: "अन्तिम वर्गको कुल योगफल $N$" },
          { id: "d", text: "पहिलो वर्गको बारम्बारता" },
        ],
        "b",
        "सूत्रमा मध्यका वर्गभन्दा **ठीक माथिको (अघिल्लो) वर्गको संचयी बारम्बारता** प्रयोग गरिन्छ।",
      ),
    ],
    lessonEn: [
      formulaCard(
        "Grouped Mean & Median Formulas",
        "\\bar{X} = \\frac{\\sum f m}{N}, \\qquad M_d = L + \\frac{\\frac{N}{2} - c.f.}{f} \\times i",
        [
          { symbol: "L, f, i", meaning: "Lower boundary, frequency, and width of median class" },
          { symbol: "c.f.", meaning: "Cumulative frequency of the class ABOVE median class" },
        ],
        "Never plug the median class's own cumulative frequency into cf!",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "freq",
          bars: [
            { label: "0–10", value: 4, tone: "neutral" },
            { label: "10–20", value: 7, tone: "primary" },
            { label: "20–30 (Modal)", value: 12, tone: "success" },
            { label: "30–40", value: 5, tone: "primary" },
            { label: "40–50", value: 2, tone: "neutral" },
          ],
        },
        "Sample Grouped Frequency Histogram",
        "Total frequency N = 30; the modal class (20–30) holds the tallest bar (f = 12).",
      ),
      p(
        "For grouped Median, build cumulative frequency ($cf$), locate the first class with $cf \\ge N/2$, use $cf$ of the *preceding* class, frequency $f$ and lower boundary $L$ of the median class.",
      ),
      quickCheck(
        "In the grouped median formula, which cumulative frequency `$cf$` do you substitute?",
        [
          { id: "a", text: "The median class's own cf" },
          { id: "b", text: "The cf of the class immediately BEFORE the median class" },
          { id: "c", text: "Total frequency N" },
          { id: "d", text: "Highest class frequency" },
        ],
        "b",
        "Always take the cumulative frequency **preceding** the median class.",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "सूत्रमा $c.f.$ राख्दा मध्यका वर्गकै $c.f.$ होइन, **ठीक अघिल्लो वर्गको $c.f.$** राख्नुपर्छ।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Use the cumulative frequency $cf$ of the class **above** the median class, never of the median class itself.",
      ),
    ],
    exampleNe: [
      p(
        "तीन वर्ग $0\\text{–}10$ ($f=2$), $10\\text{–}20$ ($f=6$), $20\\text{–}30$ ($f=2$) को मध्यक निकाल्नुहोस्।",
      ),
      step(1, "मध्यमान $m = 5, 15, 25$; $fm = 10, 90, 50 \\implies \\sum fm = 150, N = 10$।"),
      step(2, "$\\bar{X} = \\frac{150}{10} = 15$।"),
    ],
    exampleEn: [
      p(
        "Compute the mean of classes $0\\text{–}10$ ($f=2$), $10\\text{–}20$ ($f=6$), $20\\text{–}30$ ($f=2$).",
      ),
      step(1, "Mid-values $m = 5, 15, 25$; $\\sum fm = 10 + 90 + 50 = 150$, $N = 10$."),
      step(2, "$\\bar{X} = 150/10 = 15$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("यदि वर्गीकृत तथ्याङ्कमा $\\sum f m = 720$ र कुल बारम्बारता $N = 30$ भए मध्यक ($\\bar{X}$) कति हुन्छ ?")],
      en: [
        p(
          "In a grouped frequency distribution, $\\sum f m = 720$ and total frequency $N = 30$. Calculate the Mean.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 24,
        tolerance: 0.01,
        explanation: {
          ne: [p("$\\bar{X} = \\frac{720}{30} = 24$।")],
          en: [p("$\\bar{X} = 720 / 30 = 24$.")],
        },
      },
    },
  },
  {
    parentCode: "math-14-statistics",
    code: "math-14-t2-quartiles-ogive",
    titleNe: "प्रथम र तृतीय चतुर्थांश र ओजाइभ वक्र",
    titleEn: "First & Third Quartiles (Q1, Q3) & Ogive Curves",
    prefix: "SEE Math Ch14: Quartiles & Ogive",
    lessonNe: [
      m(
        "Q_1 = L + \\frac{\\frac{N}{4} - c.f.}{f} \\times i, \\qquad Q_3 = L + \\frac{\\frac{3N}{4} - c.f.}{f} \\times i",
      ),
      p(
        "Less-than Ogive र More-than Ogive वक्रहरू एक-अर्कामा काटिने बिन्दुको $x$-निर्देशाङ्क नै **मध्यका ($M_d$)** हो।",
      ),
    ],
    lessonEn: [
      m(
        "Q_1 = L + \\frac{\\frac{N}{4} - c.f.}{f} \\times i, \\qquad Q_3 = L + \\frac{\\frac{3N}{4} - c.f.}{f} \\times i",
      ),
      p(
        "Plotting upper limits vs less-than $cf$ yields the **Less-than Ogive**; the $x$-coordinate where Less-than and More-than Ogives intersect is the exact **Median**.",
      ),
    ],
    noteNe: [
      p(
        "यदि श्रेणी समावेशी (Inclusive: `10-19, 20-29`) छ भने वास्तविक सीमा (`9.5-19.5`) बनाएर मात्र सूत्र लागू गर्नुहोस्।",
      ),
    ],
    noteEn: [
      p(
        "Convert inclusive intervals (`10–19, 20–29`) to continuous boundaries (`9.5–19.5`) before finding $L$ and $i$.",
      ),
    ],
    exampleNe: [
      p("$N = 40$ भएको श्रेणीमा $Q_1$ र $Q_3$ वर्ग पत्ता लगाउन कुन संचयी मान हेर्नुपर्छ ?"),
      step(1, "$Q_1$ को स्थान $= \\frac{N}{4} = \\frac{40}{4} = 10$ औँ पद।"),
      step(2, "$Q_3$ को स्थान $= \\frac{3N}{4} = \\frac{120}{4} = 30$ औँ पद।"),
    ],
    exampleEn: [
      p("For $N = 40$, which cumulative frequencies locate the $Q_1$ and $Q_3$ classes?"),
      step(1, "$Q_1$ uses $N/4 = 10$."),
      step(2, "$Q_3$ uses $3N/4 = 30$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("यदि $N = 80$ छ भने तृतीय चतुर्थांश $Q_3$ को वर्ग पत्ता लगाउन $\\frac{3N}{4}$ को मान कति हुन्छ ?")],
      en: [p("For total frequency $N = 80$, compute $\\frac{3N}{4}$ used to locate the $Q_3$ class.")],
      answer: {
        type: "numeric",
        value: 60,
        tolerance: 0.01,
        explanation: {
          ne: [p("$\\frac{3 \\times 80}{4} = 60$।")],
          en: [p("$3(80)/4 = 60$.")],
        },
      },
    },
  },

  // ── Ch 15: Probability ─────────────────────────────────────────────────────
  {
    parentCode: "math-15-probability",
    code: "math-15-t1-addition-multiplication",
    titleNe: "परस्पर अपवर्जी र स्वतन्त्र घटनाका नियम",
    titleEn: "Addition & Multiplication Laws of Probability",
    prefix: "SEE Math Ch15: Addition & Multiplication Laws",
    lessonNe: [
      formulaCard(
        "सम्भाव्यताका योग र गुणन नियमहरू",
        "P(A \\cup B) = P(A) + P(B) \\;(\\text{अपवर्जी}), \\qquad P(A \\cap B) = P(A)\\cdot P(B) \\;(\\text{स्वतन्त्र})",
        [
          { symbol: "OR / वा", meaning: "परस्पर अपवर्जी हुँदा जोड्नुहोस्" },
          { symbol: "AND / र", meaning: "स्वतन्त्र घटना सँगै हुँदा गुणन गर्नुहोस्" },
          { symbol: "P(कम्तीमा १)", meaning: "1 - P(कुनै पनि होइन)" },
        ],
        "'कम्तीमा एउटा' सोध्दा सधैँ पूरक सूत्र 1 - P(कुनै पनि होइन) छिटो हुन्छ।",
      ),
      list([
        "**परस्पर अपवर्जी (Mutually Exclusive) घटना:** $P(A \\text{ or } B) = P(A) + P(B)$ (किनकि $P(A\\cap B) = 0$)।",
        "**स्वतन्त्र (Independent) घटना:** $P(A \\text{ and } B) = P(A) \\times P(B)$।",
        "**पूरक घटना:** $P(\\text{कम्तीमा १}) = 1 - P(\\text{कुनै पनि होइन})$।",
      ]),
      quickCheck(
        "निष्पक्ष पासा उफार्दा $5$ **वा** $6$ आउने सम्भाव्यता कति हुन्छ ?",
        [
          { id: "a", text: "$\\frac{1}{36}$" },
          { id: "b", text: "$\\frac{1}{3}$" },
          { id: "c", text: "$\\frac{1}{6}$" },
          { id: "d", text: "$\\frac{2}{3}$" },
        ],
        "b",
        "पासामा $5$ र $6$ परस्पर अपवर्जी छन्, अतः $P(5 \\text{ or } 6) = \\frac{1}{6} + \\frac{1}{6} = \\frac{2}{6} = \\frac{1}{3}$।",
      ),
    ],
    lessonEn: [
      formulaCard(
        "Addition & Multiplication Laws of Probability",
        "P(A \\cup B) = P(A) + P(B) \\;(\\text{mutually exclusive}), \\qquad P(A \\cap B) = P(A)\\cdot P(B) \\;(\\text{independent})",
        [
          { symbol: "OR (Union)", meaning: "Add probabilities when events cannot overlap" },
          { symbol: "AND (Intersection)", meaning: "Multiply independent event probabilities" },
          { symbol: "At least one", meaning: "1 - P(none)" },
        ],
        "Use complement shortcut 1 - P(none) whenever a question asks for 'at least one'.",
      ),
      list([
        "**Addition Law (Mutually Exclusive):** $P(A \\text{ or } B) = P(A) + P(B)$ (when $A\\cap B = \\emptyset$).",
        "**Multiplication Law (Independent):** $P(A \\text{ and } B) = P(A) \\times P(B)$.",
        "**Complement Shortcut:** $P(\\text{at least one}) = 1 - P(\\text{none})$.",
      ]),
      quickCheck(
        "Rolling one fair six-sided die, what is the probability of rolling a **5 OR a 6**?",
        [
          { id: "a", text: "$\\frac{1}{36}$" },
          { id: "b", text: "$\\frac{1}{3}$" },
          { id: "c", text: "$\\frac{1}{6}$" },
          { id: "d", text: "$\\frac{2}{3}$" },
        ],
        "b",
        "Events are mutually exclusive: $\\frac{1}{6} + \\frac{1}{6} = \\frac{2}{6} = \\frac{1}{3}$.",
      ),
    ],
    noteNe: [p("तासको ५२ पत्तीमा ४ सुट (प्रति सुट १३ पत्ती, ४ एक्का र १२ चित्रयुक्त पत्ती J/Q/K) हुन्छन्।")],
    noteEn: [
      p(
        "Standard 52-card deck: 26 red / 26 black, 4 suits of 13 cards, 4 Aces, and 12 Face cards (J, Q, K).",
      ),
    ],
    exampleNe: [
      p("राम्रोसँग फेटिएको ५२ तासबाट एक पत्ती तान्दा **राजा वा एक्का** पर्ने सम्भाव्यता कति हुन्छ ?"),
      step(1, "$P(\\text{राजा}) = \\frac{4}{52}$, $P(\\text{एक्का}) = \\frac{4}{52}$ (परस्पर अपवर्जी)।"),
      step(2, "$P(\\text{राजा वा एक्का}) = \\frac{4}{52} + \\frac{4}{52} = \\frac{8}{52} = \\frac{2}{13}$।"),
    ],
    exampleEn: [
      p("One card is drawn from a 52-card deck. Find the probability of getting a **King or an Ace**."),
      step(1, "Events are mutually exclusive: $P(K) = 4/52$ and $P(A) = 4/52$."),
      step(2, "$P(K \\text{ or } A) = \\frac{8}{52} = \\frac{2}{13}$."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("एउटा सिक्का र एउटा पासा एकैसाथ उचाल्दा सिक्कामा टाउको (Head) र पासामा ६ अङ्क पर्ने सम्भाव्यता कति हुन्छ ?"),
      ],
      en: [
        p(
          "A fair coin and a fair die are tossed together. What is the probability of getting Head on the coin AND 6 on the die?",
        ),
      ],
      options: [
        opt(
          "a",
          "$\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}$",
          "$\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}$",
        ),
        opt(
          "b",
          "$\\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}$",
          "$\\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}$",
        ),
        opt("c", "$\\frac{1}{8}$", "$\\frac{1}{8}$"),
        opt("d", "$\\frac{1}{6}$", "$\\frac{1}{6}$"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "दुवै घटना 'र' (AND) ले जोडिएकाले गुणन हुन्छ।",
            en: "Independent 'AND' probabilities multiply, never add.",
          },
          c: { ne: "हरहरू जोडिएको गल्ती।", en: "Denominators multiply ($2\\times 6=12$), not add." },
          d: { ne: "सिक्काको $\\frac{1}{2}$ छुट्यो।", en: "Forgot the coin factor $1/2$." },
        }),
        explanation: {
          ne: [p("स्वतन्त्र घटना भएकाले $P(H \\cap 6) = \\frac{1}{2}\\times\\frac{1}{6} = \\frac{1}{12}$।")],
          en: [p("Independent events multiply: $\\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}$.")],
        },
      },
    },
  },
  {
    parentCode: "math-15-probability",
    code: "math-15-t2-tree-diagrams",
    titleNe: "सम्भाव्यता वृक्ष-चित्र (पुनः राखेर र नराखी)",
    titleEn: "Probability Tree Diagrams (With & Without Replacement)",
    prefix: "SEE Math Ch15: Probability Tree Diagrams",
    lessonNe: [
      p(
        "एकपछि अर्को गरी दुई वस्तु झिक्दा **पुनः राखेर (With Replacement)** मा दोस्रो चरणको हर समान रहन्छ, तर **पुनः नराखी (Without Replacement)** मा कुल सङ्ख्या १ ले घट्छ। हरेक नोडबाट निस्केका शाखाहरूको योग सधैँ **$1$** हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "When drawing sequentially, **With Replacement** keeps total sample count constant; **Without Replacement** decreases both the total remaining items (by 1) and the drawn colour's count. Branches leaving any node must sum to **1**.",
      ),
    ],
    noteNe: [p("अन्तिम वृक्ष-चित्र पूरा गरेपछि सबै सम्भावित मार्गहरूको सम्भाव्यता योग $= 1$ आएको जाँच्नुहोस्।")],
    noteEn: [p("Verify your tree diagram in the exam by checking that all leaf probabilities sum to $1$.")],
    exampleNe: [
      p("थैलीमा ३ रातो र २ निलो बल छन्। पुनः **नराखी** एकपछि अर्को २ बल झिक्दा दुवै रातो पर्ने सम्भाव्यता निकाल्नुहोस्।"),
      step(1, "पहिलो रातो: $P(R_1) = \\frac{3}{5}$। बाकी बल: २ रातो, २ निलो (कुल ४)।"),
      step(2, "दोस्रो रातो: $P(R_2\\mid R_1) = \\frac{2}{4}$।"),
      step(3, "$P(R_1 R_2) = \\frac{3}{5} \\times \\frac{2}{4} = \\frac{6}{20} = \\frac{3}{10}$।"),
    ],
    exampleEn: [
      p(
        "A bag contains 3 red and 2 blue balls. Two balls are drawn sequentially **without replacement**. Find $P(\\text{both red})$.",
      ),
      step(1, "First red: $P(R_1) = \\frac{3}{5}$. Remaining: 2 red, 2 blue (total 4)."),
      step(2, "Second red: $P(R_2\\mid R_1) = \\frac{2}{4}$."),
      step(3, "$P(R_1 R_2) = \\frac{3}{5} \\times \\frac{2}{4} = \\frac{3}{10}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("थैलीमा ३ रातो र २ निलो बल छन्। पुनः **नराखी** २ बल झिक्दा दुवै निलो पर्ने सम्भाव्यता दशमलवमा कति हुन्छ ?")],
      en: [
        p(
          "A bag has 3 red and 2 blue balls. Two balls are drawn without replacement. Find $P(\\text{both blue})$ as a decimal.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 0.1,
        tolerance: 0.01,
        explanation: {
          ne: [p("$P(B_1 B_2) = \\frac{2}{5} \\times \\frac{1}{4} = \\frac{2}{20} = 0.1$।")],
          en: [p("$P(B_1 B_2) = \\frac{2}{5} \\times \\frac{1}{4} = \\frac{1}{10} = 0.1$.")],
        },
      },
    },
  },
];

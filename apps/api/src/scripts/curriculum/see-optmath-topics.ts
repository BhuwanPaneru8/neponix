import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  type DigitalTopicSpec,
  diagram,
  explorer,
  formulaCard,
  list,
  m,
  opt,
  p,
  publishDigitalTopics,
  quickCheck,
  type SeedStats,
  type StaffPool,
  step,
  table,
  whyWrong,
} from "./helpers.js";

/**
 * SEE Grade 10 Optional Mathematics — 16 bilingual topic modules (2 per official CDC unit).
 */
export const SEE_OPTMATH_TOPICS: DigitalTopicSpec[] = [
  // ── Unit 1: Algebra ────────────────────────────────────────────────────────
  {
    parentCode: "optm-01-algebra",
    code: "optm-01-t1-composite-inverse-functions",
    titleNe: "संयुक्त र प्रतिलोम फलन (Composite & Inverse Functions)",
    titleEn: "Composite Functions (fog/gof) & Inverse Functions",
    prefix: "SEE Opt Math 1: Composite & Inverse Functions",
    lessonNe: [
      p(
        "यदि $f: A \\to B$ र $g: B \\to C$ दुई फलन छन् भने $g \\circ f(x) = g(f(x))$ लाई **संयुक्त फलन (Composite function)** भनिन्छ (सामान्यतः $g \\circ f \\neq f \\circ g$)।",
      ),
      p(
        "यदि $y = f(x)$ एकैकी (One-to-one) र आच्छादक (Onto) छ भने $x$ र $y$ साटासाट गरी हल गर्दा **प्रतिलोम फलन $f^{-1}(x)$** प्राप्त हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "**Composite functions** apply inner function first: $(f \\circ g)(x) = f(g(x))$. An **inverse function $f^{-1}(x)$** exists only for bijective (one-to-one & onto) functions and swaps domain with range ($f(f^{-1}(x)) = x$).",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "$(g \\circ f)^{-1}(x) = (f^{-1} \\circ g^{-1})(x)$ क्रम उल्टिन्छ — $g^{-1} \\circ f^{-1}$ नलेख्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Read composition right-to-left: $f(g(x))$ plugs $g(x)$ into $f$. Inversion reverses order: $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$.",
      ),
    ],
    exampleNe: [
      p("यदि $f(x) = 2x + 3$ र $g(x) = x^2 - 1$ छ भने $(f \\circ g)(2)$ र $f^{-1}(x)$ निकाल्नुहोस्।"),
      step(1, "$g(2) = 2^2 - 1 = 3 \\implies (f \\circ g)(2) = f(3) = 2(3) + 3 = 9$।"),
      step(2, "प्रतिलोमका लागि: $y = 2x + 3 \\implies x = 2y + 3 \\implies f^{-1}(x) = \\frac{x - 3}{2}$।"),
    ],
    exampleEn: [
      p("Given $f(x) = 3x - 5$, find $f^{-1}(10)$."),
      step(1, "Swap: $x = 3y - 5 \\implies y = \\frac{x+5}{3} = f^{-1}(x)$."),
      step(2, "$f^{-1}(10) = \\frac{10 + 5}{3} = 5$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("यदि $f(x) = 2x + 1$ र $g(x) = x + 4$ भएमा $(f \\circ g)(3)$ को मान कति हुन्छ ?")],
      en: [p("If $f(x) = 2x + 1$ and $g(x) = x + 4$, find $(f \\circ g)(3)$.")],
      answer: {
        type: "numeric",
        value: 15,
        tolerance: 0,
        explanation: {
          ne: [p("$g(3) = 3 + 4 = 7 \\implies f(7) = 2(7) + 1 = 15$।")],
          en: [p("$g(3) = 7 \\implies f(7) = 2(7) + 1 = 15$.")],
        },
      },
    },
  },
  {
    parentCode: "optm-01-algebra",
    code: "optm-01-t2-remainder-factor-lp",
    titleNe: "शेष र गुणनखण्ड साध्य तथा रैखिक प्रोग्रामिङ (LP)",
    titleEn: "Remainder/Factor Theorems & Linear Programming",
    prefix: "SEE Opt Math 1: Remainder Theorem & LP",
    lessonNe: [
      list([
        "**शेष साध्य (Remainder Theorem):** बहुपद $f(x)$ लाई $(x - a)$ ले भाग गर्दा शेष **$R = f(a)$** हुन्छ; $(ax - b)$ ले भाग गर्दा $R = f(b/a)$। यदि $f(a) = 0$ भए $(x - a)$ गुणनखण्ड हो।",
        "**रैखिक प्रोग्रामिङ (LP):** असमिकाहरू ग्राफमा कोरेर प्राप्त उभयनिष्ठ क्षेत्र (**Feasible region**) का कुना बिन्दुहरू (**Vertices**) उद्देश्य फलन $P = ax + by$ मा राखी अधिकतम/न्यूनतम मान निकालिन्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "**Polynomial Remainder Theorem:** Dividing $P(x)$ by $(x - a)$ leaves remainder $P(a)$; when $P(a) = 0$, $(x - a)$ is an exact factor (**Factor Theorem** — ideal for factorising cubics). In **Linear Programming**, extreme values of objective $Z = px + qy$ always occur at a corner vertex of the shaded feasible polygon.",
      ),
    ],
    noteNe: [p("यदि $(x + 2)$ ले भाग गर्दा सोधेको छ भने $(x - (-2))$ मानी $x = -2$ राख्नुहोस्, $+2$ होइन।")],
    noteEn: [
      p(
        "Verify LP corner shading cleanly by testing $(0,0)$ in each constraint inequality like $2x + y \\le 8$ ($0 \\le 8$ true $\\implies$ shade origin side).",
      ),
    ],
    exampleNe: [
      p("$f(x) = x^3 - 4x + 5$ लाई $(x - 2)$ ले भाग गर्दा कति शेष बाँकी रहन्छ ?"),
      step(1, "$x - 2 = 0 \\implies x = 2$ राख्दा $R = f(2) = 2^3 - 4(2) + 5 = 8 - 8 + 5 = 5$।"),
    ],
    exampleEn: [
      p("Find $k$ if $(x - 1)$ is a factor of $P(x) = 2x^2 + kx - 7$."),
      step(1, "Factor Theorem $\\implies P(1) = 0 \\implies 2(1) + k(1) - 7 = 0 \\implies k = 5$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("बहुपद $x^3 + 2x^2 - 5x + 4$ लाई $(x - 1)$ ले भाग गर्दा आउने शेष (Remainder) कति हुन्छ ?")],
      en: [p("Find the remainder when $x^3 + 2x^2 - 5x + 4$ is divided by $(x - 1)$.")],
      answer: {
        type: "numeric",
        value: 2,
        tolerance: 0,
        explanation: {
          ne: [p("$f(1) = 1 + 2 - 5 + 4 = 2$।")],
          en: [p("$f(1) = 1 + 2 - 5 + 4 = 2$.")],
        },
      },
    },
  },

  // ── Unit 2: Continuity ─────────────────────────────────────────────────────
  {
    parentCode: "optm-02-continuity",
    code: "optm-02-t1-left-right-limits",
    titleNe: "वाम पक्ष र दक्षिण पक्ष सीमा (LHL र RHL)",
    titleEn: "Left-Hand Limit, Right-Hand Limit & Existence",
    prefix: "SEE Opt Math 2: Left & Right Limits",
    lessonNe: [
      p(
        "फलन $f(x)$ मा $x = a$ बिन्दुमा सीमा (Limit) अस्तित्वमा रहन वाम सीमा ($x \\to a^-$) र दक्षिण सीमा ($x \\to a^+$) दुवै सीमित र बराबर हुनुपर्छ:",
      ),
      m("\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = L"),
    ],
    lessonEn: [
      p(
        "A two-sided limit $\\lim_{x \\to a} f(x)$ exists iff **Left-Hand Limit ($x \\to a^-$)** equals **Right-Hand Limit ($x \\to a^+$)** as finite numbers—even if $f(a)$ itself has a removable hole.",
      ),
    ],
    noteNe: [p("$\\frac{0}{0}$ रूप आएमा डाइरेक्ट मान नराखी पहिले गुणनखण्ड वा परिमेयीकरण गरी साझा खण्ड रद्द गर्नुहोस्।")],
    noteEn: [
      p(
        "If substitution yields $\\frac{0}{0}$, factorise numerator/denominator and cancel $(x - a)$ before re-substituting.",
      ),
    ],
    exampleNe: [
      p("मान निकाल्नुहोस्: $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$"),
      step(1, "$\\frac{0}{0}$ रूप भएकाले गुणनखण्ड गरौँ: $\\frac{(x-3)(x+3)}{x-3} = x + 3$ ($x \\neq 3$)।"),
      step(2, "अब $x = 3$ राख्दा सीमा $= 3 + 3 = 6$।"),
    ],
    exampleEn: [
      p(
        "Test limit existence at $x = 2$ for piecewise $f(x) = x + 1$ ($x < 2$) and $f(x) = 2x - 1$ ($x \\ge 2$).",
      ),
      step(1, "LHL $= 2 + 1 = 3$; RHL $= 2(2) - 1 = 3$. Since LHL = RHL, limit = **3**."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("मान पत्ता लगाउनुहोस्: $\\lim_{x \\to 4} \\frac{x^2 - 16}{x - 4}$")],
      en: [p("Evaluate $\\lim_{x \\to 4} \\frac{x^2 - 16}{x - 4}$")],
      answer: {
        type: "numeric",
        value: 8,
        tolerance: 0.01,
        explanation: {
          ne: [p("$\\frac{(x-4)(x+4)}{x-4} = x + 4 \\to 4 + 4 = 8$।")],
          en: [p("Factorises to $x + 4 \\to 4 + 4 = 8$.")],
        },
      },
    },
  },
  {
    parentCode: "optm-02-continuity",
    code: "optm-02-t2-continuity-conditions",
    titleNe: "फलनको निरन्तरता र असततता (Continuity at a Point)",
    titleEn: "Three Conditions for Continuity of a Function",
    prefix: "SEE Opt Math 2: Continuity Conditions",
    lessonNe: [
      p("फलन $f(x)$ बिन्दु $x = a$ मा **निरन्तर (Continuous)** हुन तलका तीनओटै सर्त अनिवार्य पूरा हुनुपर्छ:"),
      list([
        "(१) $f(a)$ परिभाषित (Finite) हुनुपर्छ,",
        "(२) $\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x)$ बराबर हुनुपर्छ,",
        "(३) $\\lim_{x \\to a} f(x) = f(a)$ हुनुपर्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "Graphically, continuous means drawing without lifting your pen. Formally at $x = a$: (1) $f(a)$ is defined, (2) $\\text{LHL} = \\text{RHL}$, and (3) **$\\lim_{x \\to a} f(x) = f(a)$**.",
      ),
    ],
    noteNe: [p("कुनै पनि बहुपद फलन (जस्तै $x^2 + 3x - 5$) सबै वास्तविक संख्यामा सधैँ निरन्तर हुन्छ।")],
    noteEn: [p("Rational functions $P(x)/Q(x)$ are discontinuous wherever the denominator $Q(x) = 0$.")],
    exampleNe: [
      p(
        "यदि $f(x) = 3x + k$ ($x < 2$) र $f(x) = 10$ ($x \\ge 2$) बिन्दु $x = 2$ मा निरन्तर छ भने $k$ निकाल्नुहोस्।",
      ),
      step(1, "$\\text{LHL} = 3(2) + k = 6 + k$ र $\\text{RHL} = f(2) = 10$।"),
      step(2, "निरन्तरताका लागि $6 + k = 10 \\implies k = 4$।"),
    ],
    exampleEn: [
      p("At what value of $x$ is $f(x) = \\frac{x+1}{x - 5}$ discontinuous?"),
      step(
        1,
        "Denominator $x - 5 = 0$ at $x = 5$, so $f(5)$ is undefined $\\implies$ discontinuous at **$x = 5$**.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p("यदि $f(x) = 2x + k$ ($x \\neq 3$) र $f(3) = 11$ बिन्दु $x = 3$ मा निरन्तर छ भने $k$ को मान कति हुन्छ ?"),
      ],
      en: [p("If $f(x) = 2x + k$ ($x \\neq 3$) and $f(3) = 11$ is continuous at $x = 3$, find $k$.")],
      answer: {
        type: "numeric",
        value: 5,
        tolerance: 0,
        explanation: {
          ne: [p("$\\lim_{x\\to 3}(2x+k) = 6+k = f(3) = 11 \\implies k = 5$।")],
          en: [p("$2(3) + k = 11 \\implies k = 5$.")],
        },
      },
    },
  },

  // ── Unit 3: Matrices ───────────────────────────────────────────────────────
  {
    parentCode: "optm-03-matrix",
    code: "optm-03-t1-determinant-inverse-matrix",
    titleNe: "म्याट्रिक्सको डिटरमिनेन्ट, एड्जोइन्ट र इन्भर्स",
    titleEn: "2x2 Matrix Determinant, Adjoint & Inverse",
    prefix: "SEE Opt Math 3: Determinant & Inverse",
    lessonNe: [
      p(
        "$2 \\times 2$ म्याट्रिक्स $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ को डिटरमिनेन्ट **$|A| = ad - bc$** र यदि $|A| \\neq 0$ भए इन्भर्स:",
      ),
      m("A^{-1} = \\frac{1}{|A|} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}"),
    ],
    lessonEn: [
      p(
        "For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, determinant $|A| = ad - bc$. If $|A| = 0$, $A$ is **singular** (has NO inverse); otherwise swap main diagonal and negate off-diagonal entries to get Adjoint and divide by $|A|$.",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "Adjoint बनाउँदा मुख्य विकर्ण ($a, d$) को स्थान साट्न र अर्को विकर्ण ($b, c$) को चिह्न मात्र उल्टाउन नबिर्सनुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Check singularity quickly: if two rows/columns are proportional, $|A| = 0$ and $A^{-1}$ does not exist.",
      ),
    ],
    exampleNe: [
      p(
        "यदि $A = \\begin{pmatrix} 4 & 2 \\\\ 3 & x \\end{pmatrix}$ एक सिङ्गुलर (Singular) म्याट्रिक्स हो भने $x$ निकाल्नुहोस्।",
      ),
      step(1, "सिङ्गुलर $\\implies |A| = 0 \\implies 4x - 6 = 0 \\implies x = 1.5$।"),
    ],
    exampleEn: [
      p("Compute $|A|$ for $A = \\begin{pmatrix} 5 & 3 \\\\ 2 & 4 \\end{pmatrix}$."),
      step(1, "$|A| = (5)(4) - (3)(2) = 20 - 6 = 14$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि म्याट्रिक्स $\\begin{pmatrix} 6 & 4 \\\\ 3 & k \\end{pmatrix}$ को डिटरमिनेन्ट शून्य (Singular) भए $k$ को मान कति हुन्छ ?",
        ),
      ],
      en: [
        p("If $\\begin{pmatrix} 6 & 4 \\\\ 3 & k \\end{pmatrix}$ is a singular matrix ($|A|=0$), find $k$."),
      ],
      answer: {
        type: "numeric",
        value: 2,
        tolerance: 0,
        explanation: {
          ne: [p("$6k - 12 = 0 \\implies k = 2$।")],
          en: [p("$6k - (4)(3) = 0 \\implies 6k = 12 \\implies k = 2$.")],
        },
      },
    },
  },
  {
    parentCode: "optm-03-matrix",
    code: "optm-03-t2-cramers-rule-simultaneous",
    titleNe: "म्याट्रिक्स र क्रेमर नियम (Cramer's Rule) बाट समीकरण हल",
    titleEn: "Solving Linear Systems by Cramer's Rule & Matrix Inversion",
    prefix: "SEE Opt Math 3: Cramer's Rule",
    lessonNe: [
      p("समीकरण $a_1 x + b_1 y = c_1$ र $a_2 x + b_2 y = c_2$ का लागि क्रेमरको नियम (Cramer's Rule):"),
      m(
        "D = \\begin{vmatrix} a_1 & b_1 \\\\ a_2 & b_2 \\end{vmatrix}, \\quad D_x = \\begin{vmatrix} c_1 & b_1 \\\\ c_2 & b_2 \\end{vmatrix}, \\quad D_y = \\begin{vmatrix} a_1 & c_1 \\\\ a_2 & c_2 \\end{vmatrix} \\implies x = \\frac{D_x}{D},\\; y = \\frac{D_y}{D}",
      ),
    ],
    lessonEn: [
      p(
        "**Cramer's Rule** replaces column 1 with constants $(c_1, c_2)^T$ to form $D_x$ and column 2 to form $D_y$: then $x = \\frac{D_x}{D}$ and $y = \\frac{D_y}{D}$ whenever $D \\neq 0$.",
      ),
    ],
    noteNe: [
      p(
        "म्याट्रिक्स विधि $AX = B \\implies X = A^{-1}B$ प्रयोग गर्दा हमेशा $A^{-1}$ बायाँपट्टि राखी गुणन गर्नुहोस् (म्याट्रिक्स गुणन क्रमविनिमेय हुँदैन)।",
      ),
    ],
    noteEn: [p("If $D = 0$, Cramer's rule fails—either infinitely many solutions or no solution exists.")],
    exampleNe: [
      p("क्रेमर नियमबाट $2x + y = 7$ र $x - y = 2$ हल गर्नुहोस्।"),
      step(1, "$D = 2(-1) - 1(1) = -3$, $D_x = 7(-1) - 1(2) = -9$, $D_y = 2(2) - 7(1) = -3$।"),
      step(2, "$x = \\frac{-9}{-3} = 3$, $y = \\frac{-3}{-3} = 1$।"),
    ],
    exampleEn: [
      p("Find $D_x$ for $3x + 2y = 12$ and $x + 4y = 14$."),
      step(1, "$D_x = \\begin{vmatrix} 12 & 2 \\\\ 14 & 4 \\end{vmatrix} = 48 - 28 = 20$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("समीकरण $3x + 2y = 11$ र $x + 2y = 7$ मा क्रेमर नियम अनुसार प्रमुख डिटरमिनेन्ट $D$ को मान कति हुन्छ ?")],
      en: [p("Find the coefficient determinant $D$ for the system $3x + 2y = 11$ and $x + 2y = 7$.")],
      answer: {
        type: "numeric",
        value: 4,
        tolerance: 0,
        explanation: {
          ne: [p("$D = (3)(2) - (2)(1) = 6 - 2 = 4$।")],
          en: [p("$D = (3)(2) - (2)(1) = 4$.")],
        },
      },
    },
  },

  // ── Unit 4: Coordinate Geometry ────────────────────────────────────────────
  {
    parentCode: "optm-04-coordinate-geometry",
    code: "optm-04-t1-angle-between-lines-pair",
    titleNe: "दुई रेखा बिचको कोण र जोडा सरलरेखाको समीकरण",
    titleEn: "Angle Between Two Lines & Homogeneous Pair of Lines",
    prefix: "SEE Opt Math 4: Lines & Pair of Lines",
    lessonNe: [
      p("झुकाव $m_1$ र $m_2$ भएका दुई रेखा बिचको कोण $\\theta$ र समघाती जोडा रेखा $ax^2 + 2hxy + by^2 = 0$:"),
      formulaCard(
        "दुई रेखा बिचको कोण र लम्ब सर्त",
        "\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|, \\qquad m_1 m_2 = -1 \\text{ (लम्ब)}",
        [
          { symbol: "m₁, m₂", meaning: "दुई सरलरेखाको झुकाव (Slopes)" },
          { symbol: "a + b = 0", meaning: "समघाती जोडा रेखा लम्ब हुने सर्त" },
          { symbol: "h² = ab", meaning: "जोडा रेखा संयोगी वा समानान्तर हुने सर्त" },
        ],
        "कुनै दुई रेखा परस्पर लम्ब छन् वा तिनीहरूबीचको न्यून कोण निकाल्न प्रयोग गर्नुहोस्।",
      ),
      p("जोडा रेखा समानान्तर वा संयोगी भए **$h^2 = ab$**, र दुवै लम्ब भए **$a + b = 0$** हुन्छ।"),
      explorer(
        "linearGraph",
        "अन्तरक्रियात्मक रेखा र झुकाव अन्वेषक",
        "झुकाव $m$ र अवरोध $c$ परिवर्तन गरी रेखाको कोण र दिशानिर्देश अवलोकन गर्नुहोस्।",
      ),
      quickCheck(
        "यदि दुई सरलरेखाको झुकाव $m_1 = \\frac{2}{3}$ र $m_2 = -\\frac{3}{2}$ छ भने तिनीहरूबीचको कोण कति हुन्छ ?",
        [
          { id: "a", text: "$0^\\circ$ (समानान्तर)" },
          { id: "b", text: "$45^\\circ$" },
          { id: "c", text: "$90^\\circ$ (परस्पर लम्ब)" },
          { id: "d", text: "$60^\\circ$" },
        ],
        "c",
        "$m_1 \\cdot m_2 = \\frac{2}{3} \\times (-\\frac{3}{2}) = -1$ हुने भएकाले रेखाहरू परस्पर लम्ब ($90^\\circ$) हुन्छन्।",
        "$m_1 \\cdot m_2$ गुणन गरेर हेर्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "Acute angle between lines with slopes $m_1, m_2$ satisfies $\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$. For origin-passing pair $ax^2 + 2hxy + by^2 = 0$: **Perpendicular iff $a + b = 0$**; **Coincident iff $h^2 = ab$**.",
      ),
      formulaCard(
        "Angle & Pair of Straight Lines",
        "\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|, \\qquad a + b = 0 \\;(\\theta = 90^\\circ)",
        [
          { symbol: "m₁, m₂", meaning: "Slopes of the two straight lines" },
          { symbol: "m₁·m₂ = -1", meaning: "Condition for perpendicular lines" },
          { symbol: "h² = ab", meaning: "Coincident / parallel lines in homogeneous pair" },
        ],
        "Use when finding acute angles or verifying perpendicularity/parallelism.",
      ),
      explorer(
        "linearGraph",
        "Interactive Slope & Intercept Explorer",
        "Adjust slope m and y-intercept c to visualize steepness and line orientation.",
      ),
      quickCheck(
        "If slopes of two lines are $m_1 = 2/3$ and $m_2 = -3/2$, what is the angle between them?",
        [
          { id: "a", text: "$0^\\circ$ (Parallel)" },
          { id: "b", text: "$45^\\circ$" },
          { id: "c", text: "$90^\\circ$ (Perpendicular)" },
          { id: "d", text: "$60^\\circ$" },
        ],
        "c",
        "Since $m_1 \\cdot m_2 = (2/3)(-3/2) = -1$, the lines intersect at $90^\\circ$.",
        "Check the product m1 * m2.",
      ),
    ],
    noteNe: [p("$y = mx + c$ रूपमा लैजाँदा $Ax + By + C = 0$ को झुकाव $m = -\\frac{A}{B}$ हुन्छ।")],
    noteEn: [p("Two slopes: Parallel iff $m_1 = m_2$; Perpendicular iff $m_1 m_2 = -1$.")],
    exampleNe: [
      p("यदि $kx^2 - 5xy - 3y^2 = 0$ ले जनाउने दुई रेखा परस्पर लम्ब छन् भने $k$ निकाल्नुहोस्।"),
      step(1, "लम्ब सर्त $a + b = 0 \\implies k + (-3) = 0 \\implies k = 3$।"),
    ],
    exampleEn: [
      p("Find the acute angle between $y = 2x + 1$ ($m_1 = 2$) and $y = \\frac{1}{3}x - 4$ ($m_2 = 1/3$)."),
      step(
        1,
        "$\\tan\\theta = \\left|\\frac{2 - 1/3}{1 + 2/3}\\right| = \\frac{5/3}{5/3} = 1 \\implies \\theta = 45^\\circ$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "समीकरण $kx^2 + 7xy - 5y^2 = 0$ द्वारा जनाइएका दुई रेखा परस्पर लम्ब ($90^\\circ$) भए $k$ को मान कति हुन्छ ?",
        ),
      ],
      en: [p("If the pair of lines $kx^2 + 7xy - 5y^2 = 0$ are mutually perpendicular, find $k$.")],
      answer: {
        type: "numeric",
        value: 5,
        tolerance: 0,
        explanation: {
          ne: [p("लम्ब सर्त $a + b = 0 \\implies k - 5 = 0 \\implies k = 5$।")],
          en: [p("Perpendicularity condition $a + b = 0 \\implies k + (-5) = 0 \\implies k = 5$.")],
        },
      },
    },
  },
  {
    parentCode: "optm-04-coordinate-geometry",
    code: "optm-04-t2-circle-equations-centre-radius",
    titleNe: "वृत्तका समीकरण (मानक, सामान्य र व्यास रूप)",
    titleEn: "Equations of a Circle: Standard, General & Diameter Forms",
    prefix: "SEE Opt Math 4: Equation of a Circle",
    lessonNe: [
      list([
        "**केन्द्र $(h, k)$ र अर्धव्यास $r$:** $(x - h)^2 + (y - k)^2 = r^2$।",
        "**सामान्य रूप:** $x^2 + y^2 + 2gx + 2fy + c = 0 \\implies$ केन्द्र **$(-g, -f)$**, अर्धव्यास **$r = \\sqrt{g^2 + f^2 - c}$**।",
        "**व्यासका छेउ बिन्दु $(x_1, y_1)$ र $(x_2, y_2)$:** $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$।",
      ]),
      diagram(
        {
          kind: "geometry",
          shape: "circle",
          aLabel: "केन्द्र (-g, -f)",
          bLabel: "अर्धव्यास r",
          cLabel: "परिधि (x, y)",
        },
        "वृत्तको केन्द्र र अर्धव्यास ज्यामिति",
        "केन्द्र $(h,k)$ बाट परिधिको हरेक बिन्दु समान दूरी $r$ मा रहन्छ।",
      ),
      formulaCard(
        "वृत्तको सामान्य समीकरण सूत्र",
        "x^2 + y^2 + 2gx + 2fy + c = 0 \\implies C(-g, -f), \\; r = \\sqrt{g^2 + f^2 - c}",
        [
          { symbol: "(-g, -f)", meaning: "वृत्तको केन्द्रको निर्देशाङ्क" },
          { symbol: "r", meaning: "अर्धव्यास (वास्तविक हुन g² + f² ≥ c)" },
        ],
        "$x^2$ र $y^2$ का गुणांक १ बनाएपछि मात्र $g, f, c$ तुलना गर्नुहोस्।",
      ),
      quickCheck(
        "वृत्त $x^2 + y^2 - 4x + 10y + 13 = 0$ को केन्द्र र अर्धव्यास कति हुन्छ ?",
        [
          { id: "a", text: "केन्द्र $(2, -5)$, अर्धव्यास $4$" },
          { id: "b", text: "केन्द्र $(-2, 5)$, अर्धव्यास $4$" },
          { id: "c", text: "केन्द्र $(4, -10)$, अर्धव्यास $\\sqrt{13}$" },
          { id: "d", text: "केन्द्र $(2, -5)$, अर्धव्यास $16$" },
        ],
        "a",
        "$g=-2, f=5, c=13 \\implies$ केन्द्र $(2, -5)$ र $r = \\sqrt{4 + 25 - 13} = \\sqrt{16} = 4$।",
      ),
    ],
    lessonEn: [
      p(
        "From the general circle equation $x^2 + y^2 + 2gx + 2fy + c = 0$, read the **centre $(-g, -f)$** (half and negate linear coefficients!) and **radius $r = \\sqrt{g^2 + f^2 - c}$**.",
      ),
      diagram(
        {
          kind: "geometry",
          shape: "circle",
          aLabel: "Centre (-g, -f)",
          bLabel: "Radius r",
          cLabel: "Point (x, y)",
        },
        "Circle Centre & Radius Geometry",
        "Every point (x, y) on the circle stays at fixed distance r from Centre (-g, -f).",
      ),
      formulaCard(
        "Standard & General Circle Equations",
        "(x - h)^2 + (y - k)^2 = r^2, \\qquad r = \\sqrt{g^2 + f^2 - c}",
        [
          { symbol: "(h, k) = (-g, -f)", meaning: "Coordinates of the centre" },
          { symbol: "r", meaning: "Radius of the circle" },
        ],
        "Divide by the common coefficient of x² and y² before reading g, f, c.",
      ),
      quickCheck(
        "Find the centre and radius of $x^2 + y^2 - 4x + 10y + 13 = 0$.",
        [
          { id: "a", text: "Centre $(2, -5)$, radius $4$" },
          { id: "b", text: "Centre $(-2, 5)$, radius $4$" },
          { id: "c", text: "Centre $(4, -10)$, radius $\\sqrt{13}$" },
          { id: "d", text: "Centre $(2, -5)$, radius $16$" },
        ],
        "a",
        "$g=-2, f=5, c=13 \\implies$ centre $(2, -5)$ and $r = \\sqrt{4 + 25 - 13} = 4$.",
      ),
    ],
    noteNe: [
      p(
        "$x^2$ र $y^2$ का गुणांक १ भन्दा फरक (जस्तै $2x^2 + 2y^2\\dots$) भए पहिले पूरै समीकरणलाई २ ले भाग गरेपछि मात्र $g, f, c$ निकाल्नुहोस्।",
      ),
    ],
    noteEn: [
      p(
        "If a circle touches the X-axis at $(h, 0)$, its radius equals $|k|$; if it touches the Y-axis, radius equals $|h|$.",
      ),
    ],
    exampleNe: [
      p("वृत्त $x^2 + y^2 - 6x + 4y - 12 = 0$ को केन्द्र र अर्धव्यास निकाल्नुहोस्।"),
      step(1, "$2g = -6 \\implies g = -3$; $2f = 4 \\implies f = 2$; $c = -12$।"),
      step(2, "केन्द्र $=(-g, -f) = (3, -2)$ र $r = \\sqrt{9 + 4 - (-12)} = \\sqrt{25} = 5$।"),
    ],
    exampleEn: [
      p("Write the circle with centre $(2, -3)$ and radius $4$."),
      step(1, "$(x - 2)^2 + (y + 3)^2 = 16 \\implies x^2 + y^2 - 4x + 6y - 3 = 0$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("वृत्त $x^2 + y^2 - 8x + 6y - 11 = 0$ को अर्धव्यास (Radius) कति एकाइ हुन्छ ?")],
      en: [p("Find the radius of the circle $x^2 + y^2 - 8x + 6y - 11 = 0$.")],
      answer: {
        type: "numeric",
        value: 6,
        tolerance: 0.01,
        explanation: {
          ne: [
            p(
              "$(-g, -f) = (4, -3)$, $r = \\sqrt{4^2 + (-3)^2 - (-11)} = \\sqrt{16 + 9 + 11} = \\sqrt{36} = 6$।",
            ),
          ],
          en: [p("$g=-4, f=3, c=-11 \\implies r = \\sqrt{16 + 9 + 11} = 6$.")],
        },
      },
    },
  },

  // ── Unit 5: Trigonometry ───────────────────────────────────────────────────
  {
    parentCode: "optm-05-trigonometry",
    code: "optm-05-t1-compound-multiple-submultiple",
    titleNe: "संयुक्त, अपवर्त्य र उपअपवर्त्य कोण (Multiple Angles)",
    titleEn: "Compound, Multiple (2A, 3A) & Sub-multiple Formulas",
    prefix: "SEE Opt Math 5: Multiple & Compound Angles",
    lessonNe: [
      m("\\sin 2A = 2\\sin A\\cos A = \\frac{2\\tan A}{1+\\tan^2 A}"),
      m(
        "\\cos 2A = \\cos^2 A - \\sin^2 A = 1 - 2\\sin^2 A = 2\\cos^2 A - 1 = \\frac{1-\\tan^2 A}{1+\\tan^2 A}",
      ),
      p(
        "र $\\sin(A\\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$, $\\cos(A\\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$।",
      ),
    ],
    lessonEn: [
      p(
        "From compound angles, setting $B = A$ gives double-angle identities, and halving $2A \\to A$ gives sub-multiple identities like $1 - \\cos A = 2\\sin^2(A/2)$ and $1 + \\cos A = 2\\cos^2(A/2)$.",
      ),
    ],
    noteNe: [
      p(
        "परीक्षामा **$1 - \\cos 2A = 2\\sin^2 A$** र **$1 + \\cos 2A = 2\\cos^2 A$** रूपान्तरणहरू प्रमाण र समीकरण दुवैमा सबैभन्दा धेरै प्रयोग हुन्छन्।",
      ),
    ],
    noteEn: [p("Watch the flipped sign inside $\\cos(A + B) = \\cos A\\cos B - \\sin A\\sin B$!")],
    exampleNe: [
      p("यदि $\\sin A = \\frac{3}{5}$ ($A$ न्यून कोण) भए $\\sin 2A$ र $\\cos 2A$ निकाल्नुहोस्।"),
      step(1, "$\\cos A = \\sqrt{1 - (3/5)^2} = \\frac{4}{5}$।"),
      step(2, "$\\sin 2A = 2(3/5)(4/5) = \\frac{24}{25}$, र $\\cos 2A = 1 - 2(9/25) = \\frac{7}{25}$।"),
    ],
    exampleEn: [
      p("Evaluate $\\cos 75^\\circ$ using $\\cos(45^\\circ + 30^\\circ)$."),
      step(
        1,
        "$\\cos 45^\\circ\\cos 30^\\circ - \\sin 45^\\circ\\sin 30^\\circ = \\frac{\\sqrt{3} - 1}{2\\sqrt{2}}$.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("त्रिकोणमितीय अभिव्यक्ति $\\frac{1 - \\cos 2\\theta}{\\sin 2\\theta}$ को सरल मान कुन हो ?")],
      en: [p("Which trigonometric function equals $\\frac{1 - \\cos 2\\theta}{\\sin 2\\theta}$?")],
      options: [
        opt("a", "$\\cot\\theta$", "cot θ"),
        opt("b", "$\\tan\\theta$", "tan θ"),
        opt("c", "$\\sin\\theta$", "sin θ"),
        opt("d", "$\\cos\\theta$", "cos θ"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "$\\frac{1+\\cos 2\\theta}{\\sin 2\\theta}$ मात्र $\\cot\\theta$ हुन्छ।",
            en: "$(1+\\cos 2\\theta)/\\sin 2\\theta = \\cot\\theta$.",
          },
          c: {
            ne: "अंशमा $2\\sin^2\\theta$ र हरमा $2\\sin\\theta\\cos\\theta$ आउँछ।",
            en: "Leaves $\\sin\\theta / \\cos\\theta$, not $\\sin\\theta$.",
          },
          d: { ne: "$\\cos\\theta$ आउँदैन।", en: "Does not simplify to $\\cos\\theta$." },
        }),
        explanation: {
          ne: [
            p(
              "$\\frac{2\\sin^2\\theta}{2\\sin\\theta\\cos\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$।",
            ),
          ],
          en: [p("$\\frac{2\\sin^2\\theta}{2\\sin\\theta\\cos\\theta} = \\tan\\theta$.")],
        },
      },
    },
  },
  {
    parentCode: "optm-05-trigonometry",
    code: "optm-05-t2-trigonometric-equations-cast",
    titleNe: "त्रिकोणमितीय समीकरण र CAST नियम (0°–360°)",
    titleEn: "Solving Trigonometric Equations & CAST Rule (0° to 360°)",
    prefix: "SEE Opt Math 5: Trig Equations & CAST",
    lessonNe: [
      p("$0^\\circ$ देखि $360^\\circ$ बिच समीकरण हल गर्दा **CAST** चतुर्थांश नियम प्रयोग हुन्छ:"),
      table(
        ["चतुर्थांश", "धनात्मक अनुपात", "कोण सूत्र (न्यून कोण $\\alpha$ बाट)"],
        [
          ["I ($0^\\circ–90^\\circ$)", "**All** (सबै $+$)", "$\\theta = \\alpha$"],
          ["II ($90^\\circ–180^\\circ$)", "**Sin / Cosec** ($+$)", "$\\theta = 180^\\circ - \\alpha$"],
          ["III ($180^\\circ–270^\\circ$)", "**Tan / Cot** ($+$)", "$\\theta = 180^\\circ + \\alpha$"],
          ["IV ($270^\\circ–360^\\circ$)", "**Cos / Sec** ($+$)", "$\\theta = 360^\\circ - \\alpha$"],
        ],
        "CAST नियम तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Find all solutions in $[0^\\circ, 360^\\circ]$ by finding the acute reference angle $\\alpha$ first, then picking every quadrant matching the **CAST** sign (+/+ for Quadrant I, **S**ine II, **T**an III, **C**os IV).",
      ),
    ],
    noteNe: [
      p(
        "दुवै पक्षलाई $\\sin\\theta$ वा $\\cos\\theta$ ले भाग नगरी साझा तान्नुहोस् — भाग गर्दा $\\sin\\theta = 0$ जस्ता मूल हराउँछन्!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Factor instead of dividing by $\\sin x$ or $\\cos x$, otherwise you lose valid roots where the cancelled factor equals $0$.",
      ),
    ],
    exampleNe: [
      p("$2\\cos\\theta - 1 = 0$ ($0^\\circ \\le \\theta \\le 360^\\circ$) हल गर्नुहोस्।"),
      step(
        1,
        "$\\cos\\theta = +\\frac{1}{2}$ (धनात्मक $\\implies$ I र IV चतुर्थांश), न्यून कोण $\\alpha = 60^\\circ$।",
      ),
      step(2, "चतुर्थांश I: $60^\\circ$, चतुर्थांश IV: $360^\\circ - 60^\\circ = 300^\\circ$।"),
    ],
    exampleEn: [
      p("Solve $\\tan\\theta = -1$ for $0^\\circ \\le \\theta \\le 360^\\circ$."),
      step(1, "Reference angle $\\alpha = 45^\\circ$; negative $\\tan$ lies in Quadrants II & IV."),
      step(2, "$\\theta = 180^\\circ - 45^\\circ = 135^\\circ$ and $360^\\circ - 45^\\circ = 315^\\circ$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि $0^\\circ \\le \\theta \\le 180^\\circ$ भित्र $2\\sin\\theta = \\sqrt{3}$ छ भने $90^\\circ$ भन्दा ठुलो मान (डिग्रीमा) कति हुन्छ ?",
        ),
      ],
      en: [p("Solve $2\\sin\\theta = \\sqrt{3}$ for $90^\\circ < \\theta \\le 180^\\circ$ (in degrees).")],
      answer: {
        type: "numeric",
        value: 120,
        tolerance: 0.01,
        unit: "deg",
        explanation: {
          ne: [
            p(
              "$\\sin\\theta = \\frac{\\sqrt{3}}{2}$ मा न्यून कोण $60^\\circ$, II चतुर्थांश $= 180^\\circ - 60^\\circ = 120^\\circ$।",
            ),
          ],
          en: [p("Reference $60^\\circ$ in Quadrant II gives $180^\\circ - 60^\\circ = 120^\\circ$.")],
        },
      },
    },
  },

  // ── Unit 6: Vectors ────────────────────────────────────────────────────────
  {
    parentCode: "optm-06-vectors",
    code: "optm-06-t1-scalar-dot-product-angle",
    titleNe: "भेक्टरको डट गुणनफल (Scalar Product) र दुई भेक्टर बिचको कोण",
    titleEn: "Scalar (Dot) Product & Angle Between Two Vectors",
    prefix: "SEE Opt Math 6: Dot Product & Vector Angle",
    lessonNe: [
      p("दुई भेक्टर $\\vec{a} = (x_1, y_1)$ र $\\vec{b} = (x_2, y_2)$ को स्केलर गुणनफल (Dot product):"),
      m("\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = x_1 x_2 + y_1 y_2"),
      p("यदि **$\\vec{a} \\cdot \\vec{b} = 0$** भए दुवै शून्येतर भेक्टर परस्पर **लम्ब ($90^\\circ$)** हुन्छन्।"),
    ],
    lessonEn: [
      p(
        "The **Scalar (Dot) Product** returns a plain number: $\\vec{a}\\cdot\\vec{b} = x_1 x_2 + y_1 y_2 = |\\vec{a}||\\vec{b}|\\cos\\theta$. Perpendicularity holds iff **$\\vec{a}\\cdot\\vec{b} = 0$**.",
      ),
    ],
    noteNe: [p("$\\vec{i}\\cdot\\vec{i} = \\vec{j}\\cdot\\vec{j} = 1$, र $\\vec{i}\\cdot\\vec{j} = 0$ हुन्छ।")],
    noteEn: [
      p(
        "Unit vectors satisfy $\\hat{i}\\cdot\\hat{i} = \\hat{j}\\cdot\\hat{j} = 1$ and $\\hat{i}\\cdot\\hat{j} = 0$.",
      ),
    ],
    exampleNe: [
      p(
        "यदि $\\vec{a} = 3\\vec{i} + k\\vec{j}$ र $\\vec{b} = 4\\vec{i} - 6\\vec{j}$ परस्पर लम्ब छन् भने $k$ निकाल्नुहोस्।",
      ),
      step(1, "$\\vec{a}\\cdot\\vec{b} = 3(4) + k(-6) = 0 \\implies 12 = 6k \\implies k = 2$।"),
    ],
    exampleEn: [
      p("Find the angle between $\\vec{u} = (3, 4)$ and $\\vec{v} = (4, -3)$."),
      step(1, "$\\vec{u}\\cdot\\vec{v} = 12 - 12 = 0 \\implies \\theta = 90^\\circ$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "भेक्टर $\\vec{a} = 2\\vec{i} + 5\\vec{j}$ र $\\vec{b} = 4\\vec{i} - 2\\vec{j}$ को स्केलर गुणनफल $\\vec{a}\\cdot\\vec{b}$ कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Compute the dot product $\\vec{a}\\cdot\\vec{b}$ of $\\vec{a} = 2\\vec{i} + 5\\vec{j}$ and $\\vec{b} = 4\\vec{i} - 2\\vec{j}$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: -2,
        tolerance: 0,
        explanation: {
          ne: [p("$2(4) + 5(-2) = 8 - 10 = -2$।")],
          en: [p("$2(4) + 5(-2) = 8 - 10 = -2$.")],
        },
      },
    },
  },
  {
    parentCode: "optm-06-vectors",
    code: "optm-06-t2-section-midpoint-vector-geometry",
    titleNe: "भेक्टर खण्ड सूत्र, मध्यबिन्दु र त्रिभुज/चतुर्भुज प्रमाण",
    titleEn: "Section Formula, Midpoint & Vector Proofs in Geometry",
    prefix: "SEE Opt Math 6: Section Formula & Vector Geometry",
    lessonNe: [
      p("स्थिति भेक्टर $\\vec{a}$ र $\\vec{b}$ लाई $m:n$ अनुपातमा आन्तरिक र बाह्य विभाजन गर्ने बिन्दु $\\vec{p}$:"),
      m(
        "\\vec{p} = \\frac{m\\vec{b} + n\\vec{a}}{m + n} \\;(\\text{आन्तरिक}), \\qquad \\vec{m} = \\frac{\\vec{a} + \\vec{b}}{2} \\;(\\text{मध्यबिन्दु}), \\qquad \\vec{g} = \\frac{\\vec{a}+\\vec{b}+\\vec{c}}{3}",
      ),
    ],
    lessonEn: [
      p(
        "**Section formula** divides segment $AB$ internally in ratio $m:n$ as $\\vec{p} = \\frac{m\\vec{b} + n\\vec{a}}{m+n}$ (notice $m$ multiplies $\\vec{b}$ across!), giving midpoint $\\frac{\\vec{a}+\\vec{b}}{2}$ and centroid $\\frac{\\vec{a}+\\vec{b}+\\vec{c}}{3}$.",
      ),
    ],
    noteNe: [
      p(
        "बाह्य विभाजन (External) मा $+$ को स्थानमा $-$ चिह्न मात्र राख्नुहोस्: $\\frac{m\\vec{b} - n\\vec{a}}{m - n}$।",
      ),
    ],
    noteEn: [
      p(
        "To prove diagonals of a parallelogram bisect each other by vectors, show midpoint vector of diagonal $AC$ equals midpoint vector of $BD$.",
      ),
    ],
    exampleNe: [
      p(
        "स्थिति भेक्टर $2\\vec{i} + 4\\vec{j}$ र $6\\vec{i} + 8\\vec{j}$ जोड्ने रेखाखण्डको मध्यबिन्दुको स्थिति भेक्टर निकाल्नुहोस्।",
      ),
      step(1, "$\\vec{m} = \\frac{(2+6)\\vec{i} + (4+8)\\vec{j}}{2} = 4\\vec{i} + 6\\vec{j}$।"),
    ],
    exampleEn: [
      p("Divide segment between $A(1, 2)$ and $B(7, 8)$ in ratio $1:2$ internally."),
      step(1, "$P = \\frac{1(7,8) + 2(1,2)}{1+2} = \\frac{(9, 12)}{3} = (3, 4)$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("बिन्दु $A(2, 3)$ र $B(8, 7)$ को मध्यबिन्दुको x-निर्देशाङ्क कति हुन्छ ?")],
      en: [p("What is the x-coordinate of the midpoint of segment $AB$ joining $A(2, 3)$ and $B(8, 7)$?")],
      answer: {
        type: "numeric",
        value: 5,
        tolerance: 0,
        explanation: {
          ne: [p("$x = \\frac{2 + 8}{2} = 5$।")],
          en: [p("$(2 + 8)/2 = 5$.")],
        },
      },
    },
  },

  // ── Unit 7: Transformation ─────────────────────────────────────────────────
  {
    parentCode: "optm-07-transformation",
    code: "optm-07-t1-reflection-rotation-enlargement",
    titleNe: "परावर्तन, परिक्रमण, विस्थापन र विस्तारण सूत्रहरू",
    titleEn: "Reflection, Rotation, Translation & Enlargement Matrices",
    prefix: "SEE Opt Math 7: Geometric Transformations",
    lessonNe: [
      table(
        ["रूपान्तरण", "बिन्दु $P(x, y)$ को प्रतिबिम्ब $P'$", "म्याट्रिक्स रूप"],
        [
          ["X-अक्षमा परावर्तन", "$(x, -y)$", "$\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$"],
          ["$y = x$ रेखामा परावर्तन", "$(y, x)$", "$\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$"],
          [
            "उद्गमबाट $+90^\\circ$ परिक्रमण",
            "$(-y, x)$",
            "$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$",
          ],
          ["उद्गमबाट $k$ गुणा विस्तारण", "$(kx, ky)$", "$\\begin{pmatrix} k & 0 \\\\ 0 & k \\end{pmatrix}$"],
        ],
        "प्रमुख ज्यामितीय रूपान्तरण सूत्र",
      ),
    ],
    lessonEn: [
      p(
        "For centre $(0, 0)$: Reflection in X-axis $\\to (x, -y)$, Y-axis $\\to (-x, y)$, line $y=x \\to (y, x)$; Rotation $+90^\\circ$ CCW $\\to (-y, x)$, $-90^\\circ$ CW $\\to (y, -x)$, $180^\\circ \\to (-x, -y)$; Enlargement by $k$ about $(a, b) \\to (k(x-a)+a, k(y-b)+b)$.",
      ),
    ],
    noteNe: [
      p(
        "$90^\\circ$ घडीको विपरीत दिशा (Anticlockwise) लाई $+90^\\circ$ र घडी दिशा (Clockwise) लाई $-90^\\circ$ (+270°) भनिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "When enlarging about a non-origin centre $(a, b)$ by scale $k$, always compute $P' = (k(x-a)+a,\\; k(y-b)+b)$.",
      ),
    ],
    exampleNe: [
      p("बिन्दु $A(3, -5)$ लाई उद्गमबाट $+90^\\circ$ परिक्रमण गर्दा $A'$ कहाँ बन्छ ?"),
      step(1, "$+90^\\circ$: $(x, y) \\to (-y, x) = (-(-5), 3) = (5, 3)$।"),
    ],
    exampleEn: [
      p("Enlarge $P(3, 4)$ about origin $(0,0)$ by scale factor $k = 2.5$."),
      step(1, "$P' = (2.5\\times 3,\\; 2.5\\times 4) = (7.5, 10)$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("बिन्दु $P(4, 7)$ लाई $y = x$ रेखामा परावर्तन गर्दा बन्ने प्रतिबिम्ब $P'$ को **x-निर्देशाङ्क** कति हुन्छ ?")],
      en: [
        p(
          "Point $P(4, 7)$ is reflected across the line $y = x$. What is the **x-coordinate** of image $P'$?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 7,
        tolerance: 0,
        explanation: {
          ne: [p("$y = x$ मा परावर्तन गर्दा $(x, y) \\to (y, x) = (7, 4)$, जहाँ x-निर्देशाङ्क $7$ हुन्छ।")],
          en: [p("Reflection in $y = x$ maps $(4, 7) \\to (7, 4)$, so x-coordinate is $7$.")],
        },
      },
    },
  },
  {
    parentCode: "optm-07-transformation",
    code: "optm-07-t2-combined-matrix-transformations",
    titleNe: "संयुक्त रूपान्तरण र म्याट्रिक्स गुणन क्रम",
    titleEn: "Combined Transformations & Transformation Matrices",
    prefix: "SEE Opt Math 7: Combined Transformations",
    lessonNe: [
      p(
        "एकपछि अर्को दुई रूपान्तरण $T_1$ अनि $T_2$ लागू गर्दा संयुक्त रूपान्तरण **$T_2 \\circ T_1$** हुन्छ: म्याट्रिक्स विधिमा पहिले **$M_2 \\cdot M_1$** गुणन गरी मात्र वस्तु बिन्दु म्याट्रिक्स $\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ लाई गुणन गरिन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "To apply transformation $M_1$ followed by $M_2$ to point matrix $P$, compute **$P'' = (M_2 M_1) P$** (remember $M_1$ sits closest to $P$ on the right!).",
      ),
    ],
    noteNe: [p("सधैँ पहिले लागु हुने म्याट्रिक्स दायाँपट्टि र पछि लागु हुने म्याट्रिक्स बायाँपट्टि राख्नुहोस्।")],
    noteEn: [
      p(
        "Reflecting in two intersecting lines at angle $\\alpha$ is equivalent to a single rotation of $2\\alpha$ around their intersection.",
      ),
    ],
    exampleNe: [
      p("बिन्दु $A(2, 3)$ लाई पहिले X-अक्षमा परावर्तन र त्यसपछि उद्गमबाट $2$ गुणा विस्तारण गर्दा $A''$ कहाँ पुग्छ ?"),
      step(1, "X-अक्षमा परावर्तन: $A(2, 3) \\to A'(2, -3)$।"),
      step(2, "$2$ गुणा विस्तारण: $A'' = (2\\times 2, 2\\times (-3)) = (4, -6)$।"),
    ],
    exampleEn: [
      p("Reflect $P(2, 5)$ across X-axis and then Y-axis. What single transformation equals this?"),
      step(1, "$(2, 5) \\to (2, -5) \\to (-2, -5)$ — identical to **$180^\\circ$ rotation about origin**!"),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एक बिन्दुलाई पहिले $2$ गुणा विस्तारण र त्यसपछि $3$ गुणा विस्तारण गरियो भने संयुक्त विस्तारण स्केल गुणक $k$ कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If a figure undergoes an enlargement of scale factor $2$ followed by an enlargement of scale factor $3$ (same centre), what is the combined scale factor?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 6,
        tolerance: 0,
        explanation: {
          ne: [p("$k = 2 \\times 3 = 6$।")],
          en: [p("Scale factors multiply: $2 \\times 3 = 6$.")],
        },
      },
    },
  },

  // ── Unit 8: Statistics ─────────────────────────────────────────────────────
  {
    parentCode: "optm-08-statistics",
    code: "optm-08-t1-quartile-mean-deviation",
    titleNe: "चतुर्थांश विचलन र मध्यमान विचलन (QD & MD)",
    titleEn: "Quartile Deviation & Mean Deviation (with Coefficients)",
    prefix: "SEE Opt Math 8: Quartile & Mean Deviation",
    lessonNe: [
      m("QD = \\frac{Q_3 - Q_1}{2}, \\quad \\text{Coeff. of } QD = \\frac{Q_3 - Q_1}{Q_3 + Q_1}"),
      m(
        "MD(\\bar{X}) = \\frac{\\sum f|X - \\bar{X}|}{N}, \\quad \\text{Coeff. of } MD = \\frac{MD}{\\bar{X}}",
      ),
    ],
    lessonEn: [
      p(
        "Dispersion measures spread around central values. **Quartile Deviation** uses $Q_1, Q_3$ ($QD = \\frac{Q_3 - Q_1}{2}$, Coefficient $= \\frac{Q_3 - Q_1}{Q_3 + Q_1}$); **Mean Deviation** averages absolute distances $|x - \\bar{x}|$ or $|x - M_d|$ ignoring signs.",
      ),
    ],
    noteNe: [
      p(
        "सबै गुणांकहरू (**Coeff. of QD, MD, CV**) एकाइ–रहित हुन्छन्, त्यसैले फरक एकाइ भएका दुई तथ्याङ्क समूह तुलना गर्न यही गुणांक प्रयोग गरिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Remember absolute bars $|X - \\bar{X}|$ turn negative deviations positive so they don't cancel out to zero!",
      ),
    ],
    exampleNe: [
      p("यदि $Q_1 = 20$ र $Q_3 = 50$ छ भने $QD$ र यसको गुणांक निकाल्नुहोस्।"),
      step(1, "$QD = \\frac{50 - 20}{2} = 15$।"),
      step(2, "$\\text{Coeff. of } QD = \\frac{50 - 20}{50 + 20} = \\frac{30}{70} \\approx 0.43$।"),
    ],
    exampleEn: [
      p("Calculate Mean Deviation from Mean for numbers $4, 6, 8, 10$. ($\\bar{X} = 7$)"),
      step(1, "$|4-7| + |6-7| + |8-7| + |10-7| = 3 + 1 + 1 + 3 = 8$."),
      step(2, "$MD = 8 / 4 = 2$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("कुनै तथ्याङ्क श्रेणीमा $Q_1 = 24$ र $Q_3 = 64$ भए चतुर्थांश विचलन (Quartile Deviation) कति हुन्छ ?")],
      en: [p("If $Q_1 = 24$ and $Q_3 = 64$, calculate the Quartile Deviation ($QD$).")],
      answer: {
        type: "numeric",
        value: 20,
        tolerance: 0.01,
        explanation: {
          ne: [p("$QD = \\frac{64 - 24}{2} = 20$।")],
          en: [p("$QD = (64 - 24)/2 = 20$.")],
        },
      },
    },
  },
  {
    parentCode: "optm-08-statistics",
    code: "optm-08-t2-standard-deviation-cv",
    titleNe: "मानक विचलन (Standard Deviation) र भिन्नता गुणांक (CV)",
    titleEn: "Standard Deviation, Variance & Coefficient of Variation",
    prefix: "SEE Opt Math 8: Standard Deviation & CV",
    lessonNe: [
      p("सबैभन्दा भरपर्दो विचलन मापक **मानक विचलन ($\\sigma$)** र स्थिरता तुलना गर्ने **भिन्नता गुणांक (CV)** हुन्:"),
      m(
        "\\sigma = \\sqrt{\\frac{\\sum f d^2}{N} - \\left(\\frac{\\sum f d}{N}\\right)^2}, \\qquad CV = \\frac{\\sigma}{\\bar{X}} \\times 100\\%",
      ),
    ],
    lessonEn: [
      p(
        "**Variance ($\\sigma^2$)** averages squared deviations; **Standard Deviation ($\\sigma$)** restores original units. To compare **consistency** between two series (e.g., two batsmen or factories), compute **$CV = \\frac{\\sigma}{\\bar{X}} \\times 100\\%$**—**smaller $CV$ = more consistent!**",
      ),
    ],
    noteNe: [
      p("जसको **CV (Coefficient of Variation) कम** हुन्छ, त्यो समूह बढी **एकनास र भरपर्दो (Consistent)** मानिन्छ।"),
    ],
    noteEn: [
      p("If every number in a dataset is shifted by $+k$, Standard Deviation $\\sigma$ stays **unchanged**!"),
    ],
    exampleNe: [
      p("यदि $\\bar{X} = 50$ र $\\sigma = 10$ छ भने भिन्नता गुणांक (CV) निकाल्नुहोस्।"),
      step(1, "$CV = \\frac{10}{50} \\times 100\\% = 20\\%$।"),
    ],
    exampleEn: [
      p("Find Standard Deviation for $2, 4, 6$ ($\\bar{X} = 4$)."),
      step(1, "Squared deviations: $(-2)^2 + 0^2 + 2^2 = 8 \\implies \\sigma = \\sqrt{8/3} \\approx 1.63$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "कुनै तथ्याङ्कको मध्यमान $\\bar{X} = 40$ र मानक विचलन $\\sigma = 8$ छ भने भिन्नता गुणांक ($CV\\%$) कति हुन्छ ?",
        ),
      ],
      en: [p("If Mean $= 40$ and Standard Deviation $= 8$, find the Coefficient of Variation ($CV$ in %).")],
      answer: {
        type: "numeric",
        value: 20,
        tolerance: 0.1,
        unit: "%",
        explanation: {
          ne: [p("$CV = \\frac{8}{40} \\times 100\\% = 20\\%$।")],
          en: [p("$CV = (8/40)\\times 100\\% = 20\\%$.")],
        },
      },
    },
  },
];

/** Populates all 16 SEE Optional Mathematics topic modules. */
export async function seedSeeOptMathTopics(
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
    SEE_OPTMATH_TOPICS,
    stats,
    existingTitles,
  );
}

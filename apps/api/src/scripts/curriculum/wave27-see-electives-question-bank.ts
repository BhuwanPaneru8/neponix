import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

/**
 * Wave 27 — SEE Grade 10 Electives & Humanities Difficulty-Graded Question Bank (48 MCQs).
 * Covers Optional Mathematics (16), Computer Science (12), Accountancy (10),
 * and English / Social Studies / Economics (10).
 * Balanced across 16 Easy (1-2), 16 Medium (3), 16 Hard (4-5) and options a/b/c/d (12 each).
 */
export const WAVE27_SEE_ELECTIVES_QUESTIONS: BankQuestionSpec[] = [
  // ── Optional Mathematics (16 MCQs) ─────────────────────────────────────────
  {
    nodeCode: "optm-01-algebra",
    title: "SEE Bank OptMath 01: Composite Function Evaluation",
    difficulty: 1,
    marks: 1,
    tags: ["see", "optmath", "algebra"],
    ne: "यदि $f(x) = 2x + 3$ र $g(x) = x^2$ भए $(f \\circ g)(2)$ को मान कति हुन्छ ?",
    en: "If $f(x) = 2x + 3$ and $g(x) = x^2$, what is $(f \\circ g)(2)$?",
    options: [
      { id: "a", ne: "$11$", en: "$11$" },
      { id: "b", ne: "$49$", en: "$49$" },
      { id: "c", ne: "$7$", en: "$7$" },
      { id: "d", ne: "$13$", en: "$13$" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "$49$ त $(g \\circ f)(2) = g(7)$ को मान हो।", en: "49 is (g o f)(2), not (f o g)(2)." },
      c: { ne: "$7$ केवल $f(2)$ को मान मात्र हो।", en: "7 is merely f(2)." },
    },
    explanation: {
      ne: "पहिले $g(2) = 2^2 = 4$, अनि $f(4) = 2(4) + 3 = 11$।",
      en: "First compute $g(2) = 4$, then $f(4) = 2(4) + 3 = 11$.",
    },
  },
  {
    nodeCode: "optm-01-algebra",
    title: "SEE Bank OptMath 02: Factor Theorem Coefficient",
    difficulty: 4,
    marks: 1,
    tags: ["see", "optmath", "algebra"],
    ne: "यदि बहुपद $P(x) = x^3 - kx^2 + 4x - 8$ को एक गुणनखण्ड $(x - 2)$ भए $k$ को मान कति हुन्छ ?",
    en: "If $(x - 2)$ is a factor of $P(x) = x^3 - kx^2 + 4x - 8$, find $k$.",
    options: [
      { id: "a", ne: "$0$", en: "$0$" },
      { id: "b", ne: "$2$", en: "$2$" },
      { id: "c", ne: "$4$", en: "$4$" },
      { id: "d", ne: "$-2$", en: "$-2$" },
    ],
    correct: "b",
    whyWrong: {
      c: { ne: "$x=2$ राख्दा $4k=8$ आउँछ, $4$ होइन।", en: "Substituting x = 2 yields 4k = 8, so k = 2." },
      d: {
        ne: "चिन्हको गल्तीले $-2$ आउँछ; $8 - 4k = 0$ बाट $k = 2$ हुन्छ।",
        en: "Sign error: 8 - 4k = 0 gives +2.",
      },
    },
    explanation: {
      ne: "गुणनखण्ड प्रमेयअनुसार $P(2) = 0 \\implies 2^3 - k(2^2) + 4(2) - 8 = 0 \\implies 8 - 4k = 0 \\implies k = 2$।",
      en: "By Factor Theorem, $P(2) = 8 - 4k + 8 - 8 = 0 \\implies k = 2$.",
    },
  },
  {
    nodeCode: "optm-02-continuity",
    title: "SEE Bank OptMath 03: Evaluating Standard Rational Limit",
    difficulty: 2,
    marks: 1,
    tags: ["see", "optmath", "limits"],
    ne: "$\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$ को मान कति हुन्छ ?",
    en: "Evaluate $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.",
    options: [
      { id: "a", ne: "$0$", en: "$0$" },
      { id: "b", ne: "$3$", en: "$3$" },
      { id: "c", ne: "$6$", en: "$6$" },
      { id: "d", ne: "अपरिभाषित (Undefined)", en: "Undefined" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "$0/0$ अनिर्णित रूप हो, शून्य होइन।", en: "0/0 is indeterminate, not 0." },
      d: {
        ne: "$(x-3)$ काटिएपछि सीमा अवस्थित हुन्छ।",
        en: "Cancelling (x - 3) removes the removable discontinuity.",
      },
    },
    explanation: {
      ne: "$\\frac{(x-3)(x+3)}{x-3} = x + 3 \\xrightarrow{x\\to 3} 3 + 3 = 6$।",
      en: "Factorizing gives $\\lim_{x\\to 3}(x + 3) = 6$.",
    },
  },
  {
    nodeCode: "optm-02-continuity",
    title: "SEE Bank OptMath 04: Condition for Continuity at a Point",
    difficulty: 3,
    marks: 1,
    tags: ["see", "optmath", "continuity"],
    ne: "फलन $f(x)$ बिन्दु $x = a$ मा सन्तत (Continuous) हुन निम्नमध्ये कुन शर्त अनिवार्य छ ?",
    en: "Which condition guarantees a function $f(x)$ is **continuous** at $x = a$?",
    options: [
      { id: "a", ne: "LHL $\\neq$ RHL", en: "LHL $\\neq$ RHL" },
      { id: "b", ne: "$f(a)$ अपरिभाषित हुनु", en: "$f(a)$ is undefined" },
      { id: "c", ne: "LHL = RHL मात्र पर्याप्त छ", en: "LHL = RHL regardless of $f(a)$" },
      {
        id: "d",
        ne: "$\\text{LHL} = \\text{RHL} = f(a)$ र सबै परिमित हुनु",
        en: "$\\text{LHL} = \\text{RHL} = f(a)$ (all finite)",
      },
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "LHL र RHL बराबर नभए सीमा नै अवस्थित हुँदैन।", en: "If LHL ≠ RHL, the limit does not exist." },
      c: {
        ne: "होल (Hole) भएमा $f(a)$ सीमा बराबर नहुन सक्छ।",
        en: "For a removable hole, the limit exists yet ≠ f(a).",
      },
    },
    explanation: {
      ne: "सन्तत हुन बायाँ सीमा, दायाँ सीमा र फलनको मान $f(a)$ तीनवटै बराबर र परिमित हुनैपर्छ।",
      en: "Continuity at $x=a$ requires left-hand limit = right-hand limit = $f(a)$.",
    },
  },
  {
    nodeCode: "optm-03-matrix",
    title: "SEE Bank OptMath 05: Singular Matrix Condition",
    difficulty: 2,
    marks: 1,
    tags: ["see", "optmath", "matrix"],
    ne: "यदि म्याट्रिक्स $A = \\begin{pmatrix} x & 6 \\\\ 2 & 3 \\end{pmatrix}$ **अव्युत्क्रमणीय (Singular)** भए $x$ को मान कति हुन्छ ?",
    en: "If matrix $A = \\begin{pmatrix} x & 6 \\\\ 2 & 3 \\end{pmatrix}$ is **singular**, find $x$.",
    options: [
      { id: "a", ne: "$4$", en: "$4$" },
      { id: "b", ne: "$12$", en: "$12$" },
      { id: "c", ne: "$1$", en: "$1$" },
      { id: "d", ne: "$-4$", en: "$-4$" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "$3x - 12 = 0$ हल गर्दा $x=4$ आउँछ, $12$ होइन।", en: "Solve 3x - 12 = 0 for x, giving 4." },
      d: { ne: "डिटरमिन्यान्ट $ad - bc$ मा चिन्ह नबदल्नुहोस्।", en: "Check sign in ad - bc = 0." },
    },
    explanation: {
      ne: "Singular म्याट्रिक्समा $|A| = 0 \\implies 3x - 12 = 0 \\implies x = 4$।",
      en: "A singular matrix satisfies $|A| = 3x - 6(2) = 0 \\implies x = 4$.",
    },
  },
  {
    nodeCode: "optm-03-matrix",
    title: "SEE Bank OptMath 06: Cramer's Rule Solution Condition",
    difficulty: 5,
    marks: 1,
    tags: ["see", "optmath", "matrix"],
    ne: "क्रेमरको नियम (Cramer's Rule) अनुसार $D = 0$ तर $D_x \\neq 0$ भए समीकरण प्रणालीको हल कस्तो हुन्छ ?",
    en: "In Cramer's rule for two linear equations, if $D = 0$ and $D_x \\neq 0$, the system has:",
    options: [
      { id: "a", ne: "अद्वितीय हल (Unique solution)", en: "A unique solution" },
      { id: "b", ne: "कुनै हल नहुने — असंगत (No solution)", en: "No solution (inconsistent parallel lines)" },
      { id: "c", ne: "अनन्त हल (Infinite solutions)", en: "Infinitely many solutions" },
      { id: "d", ne: "शून्य हल मात्र ($x=0, y=0$)", en: "Only the trivial zero solution" },
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "अद्वितीय हलका लागि $D \\neq 0$ हुनैपर्छ।", en: "Unique solution requires D ≠ 0." },
      c: {
        ne: "अनन्त हल तब हुन्छ जब $D = D_x = D_y = 0$ हुन्छ।",
        en: "Infinite solutions occur only when D = Dx = Dy = 0.",
      },
    },
    explanation: {
      ne: "$x = D_x / D$ मा भाजक $D=0$ र अंश $D_x \\neq 0$ हुँदा समानान्तर रेखा बन्छन् र हल हुँदैन।",
      en: "With $D=0$ and $D_x \\neq 0$, the lines are parallel and inconsistent (no solution).",
    },
  },
  {
    nodeCode: "optm-04-coordinate-geometry",
    title: "SEE Bank OptMath 07: Perpendicular Slope Between Lines",
    difficulty: 3,
    marks: 1,
    tags: ["see", "optmath", "coordinate"],
    ne: "रेखा $3x - 4y + 7 = 0$ सँग **लम्ब (Perpendicular)** हुने अर्को रेखाको झुकाव (Slope) कति हुन्छ ?",
    en: "What is the slope of a straight line **perpendicular** to $3x - 4y + 7 = 0$?",
    options: [
      { id: "a", ne: "$\\frac{3}{4}$", en: "$\\frac{3}{4}$" },
      { id: "b", ne: "$-\\frac{3}{4}$", en: "$-\\frac{3}{4}$" },
      { id: "c", ne: "$-\\frac{4}{3}$", en: "$-\\frac{4}{3}$" },
      { id: "d", ne: "$\\frac{4}{3}$", en: "$\\frac{4}{3}$" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "$3/4$ दिइएको रेखाकै झुकाव $m_1$ हो (समानान्तर रेखा)।", en: "3/4 is the parallel slope m1." },
      d: {
        ne: "लम्ब रेखाका लागि व्युत्क्रम मात्र होइन, ऋणात्मक चिन्ह पनि चाहिन्छ।",
        en: "Remember negative reciprocal: m1·m2 = -1.",
      },
    },
    explanation: {
      ne: "दिइएको रेखाको झुकाव $m_1 = \\frac{3}{4}$ भएकाले लम्ब रेखाको $m_2 = -\\frac{1}{m_1} = -\\frac{4}{3}$ हुन्छ।",
      en: "Slope of given line is $m_1 = 3/4$; perpendicular slope is $m_2 = -1/m_1 = -4/3$.",
    },
  },
  {
    nodeCode: "optm-04-coordinate-geometry",
    title: "SEE Bank OptMath 08: Circle Centre and Radius from General Equation",
    difficulty: 4,
    marks: 1,
    tags: ["see", "optmath", "circle"],
    ne: "वृत्त $x^2 + y^2 - 6x + 8y - 11 = 0$ को केन्द्र र अर्धव्यास (Radius) कति हुन्छन् ?",
    en: "Find the centre and radius of the circle $x^2 + y^2 - 6x + 8y - 11 = 0$.",
    options: [
      { id: "a", ne: "केन्द्र $(-3, 4)$, अर्धव्यास $6$", en: "Centre $(-3, 4)$, radius $6$" },
      { id: "b", ne: "केन्द्र $(3, -4)$, अर्धव्यास $\\sqrt{14}$", en: "Centre $(3, -4)$, radius $\\sqrt{14}$" },
      { id: "c", ne: "केन्द्र $(6, -8)$, अर्धव्यास $6$", en: "Centre $(6, -8)$, radius $6$" },
      { id: "d", ne: "केन्द्र $(3, -4)$, अर्धव्यास $6$", en: "Centre $(3, -4)$, radius $6$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "केन्द्र $(-g, -f)$ हुन्छ — चिन्ह उल्ट्याउनुपर्छ।",
        en: "Centre is (-g, -f), so reverse the half-coefficient signs.",
      },
      b: {
        ne: "अर्धव्यास $\\sqrt{g^2+f^2-c} = \\sqrt{9+16-(-11)} = \\sqrt{36} = 6$ हुन्छ।",
        en: "Use r = sqrt(g^2 + f^2 - c) with c = -11 -> -c = +11.",
      },
    },
    explanation: {
      ne: "$2g = -6 \\implies g=-3$, $2f = 8 \\implies f=4$, $c=-11$। अतः केन्द्र $(3,-4)$ र $r = \\sqrt{9+16+11} = 6$।",
      en: "With $g=-3, f=4, c=-11$, centre is $(-g,-f)=(3,-4)$ and $r = \\sqrt{9+16+11}=6$.",
    },
  },
  {
    nodeCode: "optm-05-trigonometry",
    title: "SEE Bank OptMath 09: Double-Angle Cosine Identity",
    difficulty: 1,
    marks: 1,
    tags: ["see", "optmath", "trigonometry"],
    ne: "निम्नमध्ये कुन सूत्र $\\cos 2A$ सँग बराबर **छ** ?",
    en: "Which expression is identically equal to $\\cos 2A$?",
    options: [
      { id: "a", ne: "$1 - 2\\sin^2 A$", en: "$1 - 2\\sin^2 A$" },
      { id: "b", ne: "$2\\sin A \\cos A$", en: "$2\\sin A \\cos A$" },
      { id: "c", ne: "$1 + 2\\sin^2 A$", en: "$1 + 2\\sin^2 A$" },
      { id: "d", ne: "$\\sin^2 A - \\cos^2 A$", en: "$\\sin^2 A - \\cos^2 A$" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "$2\\sin A\\cos A$ त $\\sin 2A$ को सूत्र हो।", en: "2 sin A cos A equals sin 2A." },
      d: {
        ne: "सही क्रम $\\cos^2 A - \\sin^2 A$ हो, उल्टो होइन।",
        en: "Sign is reversed; cos 2A = cos²A - sin²A.",
      },
    },
    explanation: {
      ne: "$\\cos 2A = \\cos^2 A - \\sin^2 A = 1 - 2\\sin^2 A = 2\\cos^2 A - 1$।",
      en: "Using $\\cos^2 A = 1 - \\sin^2 A$, $\\cos 2A = 1 - 2\\sin^2 A$.",
    },
  },
  {
    nodeCode: "optm-05-trigonometry",
    title: "SEE Bank OptMath 10: Conditional Trigonometric Identity in a Triangle",
    difficulty: 4,
    marks: 1,
    tags: ["see", "optmath", "trigonometry"],
    ne: "यदि $A + B + C = 180^\\circ$ भए $\\tan\\left(\\frac{A+B}{2}\\right)$ को मान कति हुन्छ ?",
    en: "If $A + B + C = 180^\\circ$, what does $\\tan\\left(\\frac{A+B}{2}\\right)$ equal?",
    options: [
      { id: "a", ne: "$\\tan \\frac{C}{2}$", en: "$\\tan \\frac{C}{2}$" },
      { id: "b", ne: "$\\cot \\frac{C}{2}$", en: "$\\cot \\frac{C}{2}$" },
      { id: "c", ne: "$-\\tan \\frac{C}{2}$", en: "$-\\tan \\frac{C}{2}$" },
      { id: "d", ne: "$-\\cot \\frac{C}{2}$", en: "$-\\cot \\frac{C}{2}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$90^\\circ - C/2$ मा $\\tan$ बाट $\\cot$ मा बदलिन्छ।",
        en: "tan(90° - θ) co-functions to cot θ.",
      },
      d: {
        ne: "प्रथम चतुर्थांश $(90^\\circ - C/2)$ मा $\\tan$ धनात्मक हुन्छ।",
        en: "90° - C/2 lies in the first quadrant, so sign is positive.",
      },
    },
    explanation: {
      ne: "$\\frac{A+B}{2} = 90^\\circ - \\frac{C}{2}$ भएकाले $\\tan(90^\\circ - C/2) = \\cot \\frac{C}{2}$।",
      en: "Since $(A+B)/2 = 90^\\circ - C/2$, $\\tan(90^\\circ - C/2) = \\cot(C/2)$.",
    },
  },
  {
    nodeCode: "optm-06-vectors",
    title: "SEE Bank OptMath 11: Orthogonal Vectors Dot Product",
    difficulty: 3,
    marks: 1,
    tags: ["see", "optmath", "vectors"],
    ne: "यदि $\\vec{a} = 2\\hat{i} + k\\hat{j}$ र $\\vec{b} = 3\\hat{i} - 2\\hat{j}$ एकआपसमा **लम्ब (Orthogonal)** भए $k$ को मान कति हुन्छ ?",
    en: "If vectors $\\vec{a} = 2\\hat{i} + k\\hat{j}$ and $\\vec{b} = 3\\hat{i} - 2\\hat{j}$ are **orthogonal**, find $k$.",
    options: [
      { id: "a", ne: "$-3$", en: "$-3$" },
      { id: "b", ne: "$2$", en: "$2$" },
      { id: "c", ne: "$3$", en: "$3$" },
      { id: "d", ne: "$0$", en: "$0$" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "$6 - 2k = 0 \\implies 2k = 6 \\implies k = +3$।", en: "6 - 2k = 0 yields k = +3, not -3." },
      d: {
        ne: "$k=0$ राख्दा $\\vec{a}\\cdot\\vec{b} = 6 \\neq 0$ हुन्छ।",
        en: "At k = 0, dot product is 6, not 0.",
      },
    },
    explanation: {
      ne: "लम्ब भेक्टरमा $\\vec{a}\\cdot\\vec{b} = 0 \\implies (2)(3) + k(-2) = 0 \\implies 6 - 2k = 0 \\implies k = 3$।",
      en: "For orthogonal vectors, $\\vec{a}\\cdot\\vec{b} = 2(3) + k(-2) = 0 \\implies k = 3$.",
    },
  },
  {
    nodeCode: "optm-06-vectors",
    title: "SEE Bank OptMath 12: Section Formula in Position Vectors",
    difficulty: 5,
    marks: 1,
    tags: ["see", "optmath", "vectors"],
    ne: "बिन्दु $P(\\vec{a})$ र $Q(\\vec{b})$ लाई जोडने रेखाखण्डलाई $R$ ले आन्तरिक रूपमा $2:3$ अनुपातमा विभाजन गरेमा $\\vec{OR}$ कति हुन्छ ?",
    en: "Point $R$ divides segment $PQ$ internally in ratio $2:3$ where $\\vec{OP}=\\vec{a}, \\vec{OQ}=\\vec{b}$. What is $\\vec{OR}$?",
    options: [
      { id: "a", ne: "$\\frac{2\\vec{a} + 3\\vec{b}}{5}$", en: "$\\frac{2\\vec{a} + 3\\vec{b}}{5}$" },
      { id: "b", ne: "$\\frac{3\\vec{b} - 2\\vec{a}}{1}$", en: "$3\\vec{b} - 2\\vec{a}$" },
      { id: "c", ne: "$\\frac{\\vec{a} + \\vec{b}}{5}$", en: "$\\frac{\\vec{a} + \\vec{b}}{5}$" },
      { id: "d", ne: "$\\frac{2\\vec{b} + 3\\vec{a}}{5}$", en: "$\\frac{2\\vec{b} + 3\\vec{a}}{5}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "आन्तरिक विभाजन सूत्र $\\frac{m\\vec{b} + n\\vec{a}}{m+n}$ मा $m$ सँग $\\vec{b}$ गुणा हुन्छ।",
        en: "Cross-multiply weights: m multiplies OQ = b, not a.",
      },
      b: {
        ne: "त्यो त बाह्य विभाजन जस्तो सूत्र हो, आन्तरिक होइन।",
        en: "Subtraction applies only to external division.",
      },
    },
    explanation: {
      ne: "आन्तरिक विभाजन सूत्र: $\\vec{OR} = \\frac{m\\vec{b} + n\\vec{a}}{m + n} = \\frac{2\\vec{b} + 3\\vec{a}}{2 + 3} = \\frac{2\\vec{b} + 3\\vec{a}}{5}$।",
      en: "Internal section formula $\\frac{m\\vec{b}+n\\vec{a}}{m+n}$ gives $\\frac{2\\vec{b}+3\\vec{a}}{5}$.",
    },
  },
  {
    nodeCode: "optm-07-transformation",
    title: "SEE Bank OptMath 13: Reflection Matrix Across Line y = x",
    difficulty: 2,
    marks: 1,
    tags: ["see", "optmath", "transformation"],
    ne: "बिन्दु $P(4, -7)$ लाई रेखा $y = x$ मा परावर्तन (Reflection) गर्दा प्रतिबिम्ब $P'$ को निर्देशाङ्क कति हुन्छ ?",
    en: "What is the image of $P(4, -7)$ under reflection across the line $y = x$?",
    options: [
      { id: "a", ne: "$(-7, 4)$", en: "$(-7, 4)$" },
      { id: "b", ne: "$(7, -4)$", en: "$(7, -4)$" },
      { id: "c", ne: "$(-4, 7)$", en: "$(-4, 7)$" },
      { id: "d", ne: "$(-4, -7)$", en: "$(-4, -7)$" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "$(7, -4)$ त $y = -x$ मा परावर्तन गर्दा आउँछ।", en: "(7, -4) is reflection in y = -x." },
      c: {
        ne: "$(-4, 7)$ त मूलबिन्दुमा $180^\\circ$ घुमाउँदा आउँछ।",
        en: "(-4, 7) is a 180° rotation about the origin.",
      },
    },
    explanation: {
      ne: "रेखा $y = x$ मा परावर्तन नियम $P(x, y) \\mapsto P'(y, x)$ हुने भएकाले $(4, -7) \\mapsto (-7, 4)$।",
      en: "Reflection in $y=x$ swaps coordinates: $(x, y) \\mapsto (y, x) = (-7, 4)$.",
    },
  },
  {
    nodeCode: "optm-07-transformation",
    title: "SEE Bank OptMath 14: Combined Rotation Matrix Determinate Effect",
    difficulty: 3,
    marks: 1,
    tags: ["see", "optmath", "transformation"],
    ne: "बिन्दु $(x, y)$ लाई मूलबिन्दुको वरिपरि वामावर्त (Anticlockwise) $+90^\\circ$ घुमाई पुनः $x$-अक्षमा परावर्तन गर्दा संयुक्त रूपान्तरण म्याट्रिक्स कुन हो ?",
    en: "A point $(x,y)$ undergoes $+90^\\circ$ anticlockwise rotation about the origin followed by reflection in the $x$-axis. Which matrix represents this combined transformation?",
    options: [
      {
        id: "a",
        ne: "$\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$",
        en: "$\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$",
      },
      {
        id: "b",
        ne: "$\\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$",
        en: "$\\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$",
      },
      {
        id: "c",
        ne: "$\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$",
        en: "$\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$",
      },
      {
        id: "d",
        ne: "$\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$",
        en: "$\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$",
      },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$(x,y) \\to (-y, x) \\to (-y, -x)$ हुन्छ, $(y, x)$ होइन।",
        en: "Track (x,y) -> (-y, x) -> (-y, -x), corresponding to negative off-diagonals.",
      },
      d: {
        ne: "$\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}$ केवल $-90^\\circ$ घुमाइ मात्र हो।",
        en: "That single matrix represents -90° rotation alone.",
      },
    },
    explanation: {
      ne: "पहिले $(x, y) \\xrightarrow{+90^\\circ} (-y, x)$, अनि $x$-अक्षमा परावर्तन $\\to (-y, -x)$, जुन $y=-x$ परावर्तन म्याट्रिक्स $\\begin{pmatrix}0 & -1 \\\\ -1 & 0\\end{pmatrix}$ हो।",
      en: "Matrix product $M_x R_{90} = \\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix} = \\begin{pmatrix}0&-1\\\\-1&0\\end{pmatrix}$.",
    },
  },
  {
    nodeCode: "optm-08-statistics",
    title: "SEE Bank OptMath 15: Standard Deviation Invariance",
    difficulty: 3,
    marks: 1,
    tags: ["see", "optmath", "statistics"],
    ne: "यदि एक तथ्याङ्क समूहको स्तरिक भिन्नता (Standard Deviation) $\\sigma = 5$ छ र प्रत्येक मानमा $+10$ जोडिएमा नयाँ $\\sigma$ कति हुन्छ ?",
    en: "If the standard deviation of a dataset is $\\sigma = 5$ and $10$ is added to every observation, what is the new standard deviation?",
    options: [
      { id: "a", ne: "$15$", en: "$15$" },
      { id: "b", ne: "$50$", en: "$50$" },
      { id: "c", ne: "$5$", en: "$5$" },
      { id: "d", ne: "$\\sqrt{15}$", en: "$\\sqrt{15}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "मध्यक (Mean) मात्र $+10$ ले बढ्छ; विचलन (Dispersion) उही रहन्छ।",
        en: "Adding a constant shifts the mean by 10, leaving spread unchanged.",
      },
      b: {
        ne: "प्रत्येक पदलाई $10$ ले गुणन गरेमात्र $\\sigma$ दश गुणा हुन्छ।",
        en: "Multiplication scales SD; addition does not.",
      },
    },
    explanation: {
      ne: "प्रत्येक मानमा स्थिराङ्क जोड्दा मध्यक पनि सोही बराबर बढ्ने हुनाले $(x_i - \\bar{x})$ अपरिवर्तित रहन्छ, अतः $\\sigma = 5$ नै रहन्छ।",
      en: "Standard deviation is independent of change of origin, so adding $10$ keeps $\\sigma = 5$.",
    },
  },
  {
    nodeCode: "optm-08-statistics",
    title: "SEE Bank OptMath 16: Coefficient of Variation Comparison",
    difficulty: 4,
    marks: 1,
    tags: ["see", "optmath", "statistics"],
    ne: "यदि $\\bar{X} = 40$ र $\\sigma = 6$ भए विचरण गुणक (Coefficient of Variation, C.V.) कति प्रतिशत हुन्छ ?",
    en: "Given mean $\\bar{X} = 40$ and standard deviation $\\sigma = 6$, compute the **Coefficient of Variation (C.V.)**.",
    options: [
      { id: "a", ne: "$6.67\\%$", en: "$6.67\\%$" },
      { id: "b", ne: "$24\\%$", en: "$24\\%$" },
      { id: "c", ne: "$66.7\\%$", en: "$66.7\\%$" },
      { id: "d", ne: "$15\\%$", en: "$15\\%$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "सूत्र $\\frac{\\bar{X}}{\\sigma}$ होइन, $\\frac{\\sigma}{\\bar{X}} \\times 100\\%$ हो।",
        en: "Check numerator/denominator: C.V. = (σ / mean) × 100%.",
      },
      b: { ne: "$6 \\times 4$ होइन, भाग गर्नुपर्छ।", en: "Divide σ by the mean, then multiply by 100%." },
    },
    explanation: {
      ne: "$\\text{C.V.} = \\frac{\\sigma}{\\bar{X}} \\times 100\\% = \\frac{6}{40} \\times 100\\% = 15\\%$।",
      en: "$\\text{C.V.} = \\frac{6}{40} \\times 100\\% = 15\\%$.",
    },
  },

  // ── Computer Science (12 MCQs) ─────────────────────────────────────────────
  {
    nodeCode: "comp-1-1-networking",
    title: "SEE Bank Comp 01: Full-Duplex Transmission Mode",
    difficulty: 1,
    marks: 1,
    tags: ["see", "computer", "networking"],
    ne: "दुवै पक्षबाट **एकैसाथ (Simultaneously)** डेटा पठाउन र प्राप्त गर्न मिल्ने सञ्चार माध्यम कुन हो ?",
    en: "Which communication mode allows data to travel in **both directions simultaneously**?",
    options: [
      { id: "a", ne: "फुल-डुप्लेक्स (Full-Duplex)", en: "Full-Duplex" },
      { id: "b", ne: "सिम्प्लेक्स (Simplex)", en: "Simplex" },
      { id: "c", ne: "हाफ-डुप्लेक्स (Half-Duplex)", en: "Half-Duplex" },
      { id: "d", ne: "ब्रोडकास्ट (Broadcast)", en: "Broadcast" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "सिम्प्लेक्समा एकतर्फी मात्र (जस्तै: रेडियो) सञ्चार हुन्छ।",
        en: "Simplex is strictly one-way (e.g., radio broadcast).",
      },
      c: {
        ne: "हाफ-डुप्लेक्समा एकपटकमा एक पक्षले मात्र बोल्न मिल्छ (वाकी-टकी)।",
        en: "Half-duplex permits only one sender at a time.",
      },
    },
    explanation: {
      ne: "टेलिफोन वार्ता जस्तो दुवै तर्फ एकैपटक आदानप्रदान हुने मोडलाई Full-Duplex भनिन्छ।",
      en: "Full-duplex transmits in both directions at the same time (e.g., telephone calls).",
    },
  },
  {
    nodeCode: "comp-1-1-networking",
    title: "SEE Bank Comp 02: Network Layer Protocol IP vs Device Router",
    difficulty: 3,
    marks: 1,
    tags: ["see", "computer", "networking"],
    ne: "भिन्न नेटवर्कहरूबीच डेटा प्याकेटलाई सही ठेगानासम्म पुर्‍याउन (IP Routing) प्रयोग हुने नेटवर्क उपकरण कुन हो ?",
    en: "Which networking device forwards packets across **different networks** using IP addresses?",
    options: [
      { id: "a", ne: "रिपिटर (Repeater)", en: "Repeater" },
      { id: "b", ne: "राउटर (Router)", en: "Router" },
      { id: "c", ne: "हब (Hub)", en: "Hub" },
      { id: "d", ne: "मोडेम (MODEM)", en: "MODEM" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "रिपिटरले सिग्नल बलियो मात्र बनाउँछ, IP मार्ग छान्दैन।",
        en: "A repeater only regenerates weak physical signals.",
      },
      c: {
        ne: "हबले सबै पोर्टमा अन्धाधुन्ध ब्रोडकास्ट गर्छ।",
        en: "A hub broadcasts to all ports inside one LAN segment.",
      },
    },
    explanation: {
      ne: "Router ले नेटवर्क लेयर (OSI Layer 3) मा IP ठेगाना हेरेर उत्तम मार्ग तय गर्छ।",
      en: "A router operates at Layer 3 to route packets between distinct networks using IP addresses.",
    },
  },
  {
    nodeCode: "comp-1-3-security",
    title: "SEE Bank Comp 03: Encryption Purpose in Cyber Security",
    difficulty: 2,
    marks: 1,
    tags: ["see", "computer", "security"],
    ne: "सादा पाठ (Plaintext) लाई अनधिकृत व्यक्तिले पढ्न नसक्ने गोप्य रूप (Ciphertext) मा बदल्ने प्रक्रियालाई के भनिन्छ ?",
    en: "The process of converting readable **plaintext** into unreadable **ciphertext** to protect data is called:",
    options: [
      { id: "a", ne: "डिक्रिप्सन (Decryption)", en: "Decryption" },
      { id: "b", ne: "फिसिङ (Phishing)", en: "Phishing" },
      { id: "c", ne: "इन्क्रिप्सन (Encryption)", en: "Encryption" },
      { id: "d", ne: "डिफ्र्याग्मेन्टेसन (Defragmentation)", en: "Defragmentation" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "डिक्रिप्सन उल्टो प्रक्रिया हो — ciphertext बाट plaintext बनाउने।",
        en: "Decryption reverses ciphertext back to plaintext.",
      },
      b: {
        ne: "फिसिङ झुक्याएर पासवर्ड चोर्ने साइबर आक्रमण हो।",
        en: "Phishing is social engineering to steal credentials.",
      },
    },
    explanation: {
      ne: "सुरक्षित सञ्चारका लागि कुञ्जी (Key) प्रयोग गरी डेटा गोप्य बनाउने विधिलाई Encryption भनिन्छ।",
      en: "Encryption encodes plaintext with a key so unauthorized parties cannot read it.",
    },
  },
  {
    nodeCode: "comp-1-3-security",
    title: "SEE Bank Comp 04: Nepal Electronic Transactions Act Scope",
    difficulty: 4,
    marks: 1,
    tags: ["see", "computer", "cyberlaw"],
    ne: "नेपालमा डिजिटल हस्ताक्षर (Digital Signature) र साइबर अपराधसम्बन्धी कानुनी व्यवस्था कुन ऐनले गरेको छ ?",
    en: "Which Nepali legislation governs **digital signatures** and cybercrime enforcement?",
    options: [
      { id: "a", ne: "मुलुकी देवानी संहिता २०७४", en: "Muluki Civil Code 2074" },
      { id: "b", ne: "प्रतिलिपि अधिकार ऐन २०५९", en: "Copyright Act 2059" },
      { id: "c", ne: "कम्पनी ऐन २०६३", en: "Companies Act 2063" },
      {
        id: "d",
        ne: "विद्युतीय कारोबार ऐन २०६३ (ETA 2063)",
        en: "Electronic Transactions Act 2063 (ETA 2063)",
      },
    ],
    correct: "d",
    whyWrong: {
      b: {
        ne: "प्रतिलिपि अधिकार ऐनले सृजनात्मक स्वामित्व मात्र हेर्छ।",
        en: "Copyright Act covers intellectual copyright, not digital signatures/cybercrime.",
      },
      c: { ne: "कम्पनी ऐन कर्पोरेट दर्तासम्बन्धी ऐन हो।", en: "Companies Act regulates business incorporation." },
    },
    explanation: {
      ne: "विद्युतीय कारोबार ऐन २०६३ (ETA 2063 / 2006 AD) ले डिजिटल हस्ताक्षर र साइबर अपराध दण्डको मुख्य प्रावधान राख्छ।",
      en: "The Electronic Transactions Act 2063 (2006 AD) provides legal recognition for digital signatures and cybercrime penalties.",
    },
  },
  {
    nodeCode: "comp-1-6-number-system",
    title: "SEE Bank Comp 05: Decimal to Binary Conversion",
    difficulty: 2,
    marks: 1,
    tags: ["see", "computer", "number-system"],
    ne: "दशमलव सङ्ख्या $(45)_{10}$ को बाइनरी (Binary) रूप कति हुन्छ ?",
    en: "What is the **binary** equivalent of decimal $(45)_{10}$?",
    options: [
      { id: "a", ne: "$(101101)_2$", en: "$(101101)_2$" },
      { id: "b", ne: "$(110101)_2$", en: "$(110101)_2$" },
      { id: "c", ne: "$(101011)_2$", en: "$(101011)_2$" },
      { id: "d", ne: "$(101110)_2$", en: "$(101110)_2$" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "$110101_2 = 32+16+4+1 = 53$ हुन्छ।", en: "110101₂ equals 53, not 45." },
      c: { ne: "$101011_2 = 32+8+2+1 = 43$ हुन्छ।", en: "101011₂ equals 43." },
    },
    explanation: {
      ne: "$45 = 32 + 8 + 4 + 1 = 1\\cdot2^5 + 0\\cdot2^4 + 1\\cdot2^3 + 1\\cdot2^2 + 0\\cdot2^1 + 1\\cdot2^0 = (101101)_2$।",
      en: "$45 = 32 + 8 + 4 + 1 \\implies (101101)_2$.",
    },
  },
  {
    nodeCode: "comp-1-6-number-system",
    title: "SEE Bank Comp 06: Binary Subtraction Using 10110 - 01101",
    difficulty: 5,
    marks: 1,
    tags: ["see", "computer", "number-system"],
    ne: "बाइनरी घटाउ $(10110)_2 - (01101)_2$ को नतिजा कति हुन्छ ?",
    en: "Compute the binary subtraction $(10110)_2 - (01101)_2$.",
    options: [
      { id: "a", ne: "$(01011)_2$", en: "$(01011)_2$" },
      { id: "b", ne: "$(01001)_2$", en: "$(01001)_2$" },
      { id: "c", ne: "$(00111)_2$", en: "$(00111)_2$" },
      { id: "d", ne: "$(10001)_2$", en: "$(10001)_2$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "दशमलवमा जाँच्दा $22 - 13 = 9$, तर $01011_2 = 11$ हुन्छ।",
        en: "In decimal, 22 - 13 = 9; 01011₂ is 11.",
      },
      c: { ne: "$00111_2 = 7$ मात्र हुन्छ।", en: "00111₂ equals 7." },
    },
    explanation: {
      ne: "$(10110)_2 = 22$ र $(01101)_2 = 13$; $22 - 13 = 9 = (01001)_2$।",
      en: "Converting to check: $22 - 13 = 9 = (01001)_2$.",
    },
  },
  {
    nodeCode: "comp-2-1-dbms",
    title: "SEE Bank Comp 07: Primary Key Constraint in DBMS",
    difficulty: 1,
    marks: 1,
    tags: ["see", "computer", "dbms"],
    ne: "डेटाबेस तालिकामा प्रत्येक अभिलेख (Record) लाई **अद्वितीय (Unique)** रूपमा चिनाउने र `NULL` मान नलिने कुञ्जी (Key) कुन हो ?",
    en: "Which database key uniquely identifies every record in a table and cannot contain **NULL** values?",
    options: [
      { id: "a", ne: "फरेन की (Foreign Key)", en: "Foreign Key" },
      { id: "b", ne: "कम्पोजिट की मात्र", en: "Sort Key" },
      { id: "c", ne: "प्राइमरी की (Primary Key)", en: "Primary Key" },
      { id: "d", ne: "डिफल्ट की (Default Value)", en: "Default Field" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "फरेन की अर्को तालिकाको प्राइमरी कीलाई जोड्न प्रयोग हुन्छ र दोहोरिन सक्छ।",
        en: "A foreign key links tables and may repeat.",
      },
      b: {
        ne: "Sort Key अनुक्रमणिका वा क्रमका लागि हो, अद्वितीयता अनिवार्य गर्दैन।",
        en: "Sorting does not enforce uniqueness.",
      },
    },
    explanation: {
      ne: "Primary Key ले न त दोहोरिने मान (Duplicate) लिन्छ न त खाली (NULL) छोड्न दिन्छ।",
      en: "A Primary Key enforces entity integrity: every row must be unique and non-null.",
    },
  },
  {
    nodeCode: "comp-2-1-dbms",
    title: "SEE Bank Comp 08: MS-Access Referential Integrity & Query Design",
    difficulty: 4,
    marks: 1,
    tags: ["see", "computer", "dbms"],
    ne: "DBMS मा डेटाबेसको **अनावश्यक दोहोरोपन (Data Redundancy)** हटाई तालिकाहरू सन्तुलित बनाउने प्रक्रियालाई के भनिन्छ ?",
    en: "The systematic process of organizing relational tables to eliminate **data redundancy** and update anomalies is:",
    options: [
      { id: "a", ne: "इन्डक्सिङ (Indexing)", en: "Indexing" },
      { id: "b", ne: "रिपोर्ट जेनेरेसन (Report Generation)", en: "Report Generation" },
      { id: "c", ne: "फिल्टरिङ (Filtering)", en: "Filtering" },
      { id: "d", ne: "नर्मलाइजेसन (Normalization)", en: "Normalization" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "इन्डक्सिङले खोज्ने गति छिटो बनाउँछ, दोहोरोपन घटाउँदैन।",
        en: "Indexing speeds up lookups rather than removing redundancy.",
      },
      c: {
        ne: "फिल्टरिङले अस्थायी रूपमा पङ्क्ति मात्र छान्छ।",
        en: "Filtering hides non-matching rows temporarily.",
      },
    },
    explanation: {
      ne: "Normalization (1NF, 2NF, 3NF) ले ठूला तालिकालाई स-साना सम्बन्धित तालिकामा विभाजन गरी दोहोरोपन रोक्छ।",
      en: "Normalization decomposes tables into normal forms to remove redundancy and anomalies.",
    },
  },
  {
    nodeCode: "comp-3-1-qbasic",
    title: "SEE Bank Comp 09: QBASIC MOD and Integer Division Output",
    difficulty: 3,
    marks: 1,
    tags: ["see", "computer", "qbasic"],
    ne: "QBASIC मा `PRINT 23 \\ 5; 23 MOD 5` चलाउँदा पर्दामा के नतिजा आउँछ ?",
    en: "What does the QBASIC statement `PRINT 23 \\ 5; 23 MOD 5` output?",
    options: [
      { id: "a", ne: "`4  3`", en: "`4  3`" },
      { id: "b", ne: "`4.6  3`", en: "`4.6  3`" },
      { id: "c", ne: "`3  4`", en: "`3  4`" },
      { id: "d", ne: "`4.6  5`", en: "`4.6  5`" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`\\` ब्याकस्ल्याशले पूर्णांक भागफल (Integer quotient = 4) मात्र दिन्छ, दशमलव होइन।",
        en: "Backslash \\ is integer division returning 4, not 4.6.",
      },
      c: {
        ne: "पहिले भागफल (`\\`) र पछि शेष (`MOD`) छापिन्छ।",
        en: "First value is quotient (4), second is remainder (3).",
      },
    },
    explanation: {
      ne: "`23 \\ 5` ले पूर्णांक भागफल `4` र `23 MOD 5` ले शेषफल `3` दिन्छ।",
      en: "Integer division `23 \\ 5` yields `4` and modulo `23 MOD 5` yields remainder `3`.",
    },
  },
  {
    nodeCode: "comp-3-1-qbasic",
    title: "SEE Bank Comp 10: QBASIC File Handling OPEN Mode",
    difficulty: 4,
    marks: 1,
    tags: ["see", "computer", "qbasic"],
    ne: "पहिले नै बनिसकेको QBASIC डेटा फाइलमा पुराना डेटा नमेटाई **अन्त्यमा नयाँ रेकर्ड थप्न** कुन मोड प्रयोग गरिन्छ ?",
    en: "In QBASIC file handling, which `OPEN` mode adds new records to the **end** of an existing file without erasing old data?",
    options: [
      { id: "a", ne: "`FOR OUTPUT`", en: "`FOR OUTPUT`" },
      { id: "b", ne: "`FOR APPEND`", en: "`FOR APPEND`" },
      { id: "c", ne: "`FOR INPUT`", en: "`FOR INPUT`" },
      { id: "d", ne: "`FOR BINARY`", en: "`FOR BINARY`" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`FOR OUTPUT` ले पुरानो फाइल मेटाएर नयाँ खाली बनाइदिन्छ।",
        en: "FOR OUTPUT overwrites existing file content.",
      },
      c: {
        ne: "`FOR INPUT` केवल फाइल पढ्न (Read) मात्र हो।",
        en: "FOR INPUT opens a file strictly for reading.",
      },
    },
    explanation: {
      ne: '`OPEN "data.txt" FOR APPEND AS #1` ले विद्यमान डेटा सुरक्षित राख्दै अन्त्यमा नयाँ डेटा थप्छ।',
      en: "`FOR APPEND` preserves existing contents and appends records to the end.",
    },
  },
  {
    nodeCode: "comp-3-2-modular",
    title: "SEE Bank Comp 11: SUB vs FUNCTION Procedure in QBASIC",
    difficulty: 3,
    marks: 1,
    tags: ["see", "computer", "qbasic"],
    ne: "QBASIC को मोदुलर प्रोग्रामिङमा आफ्नो नाममार्फत **एउटा मान फर्काउने (Returns a value)** र `CALL` बिना चल्ने प्रोसिजर कुन हो ?",
    en: "In QBASIC modular programming, which procedure **returns a single value** through its own name?",
    options: [
      { id: "a", ne: "`SUB ... END SUB`", en: "`SUB ... END SUB`" },
      { id: "b", ne: "`SHARED`", en: "`SHARED`" },
      { id: "c", ne: "`FUNCTION ... END FUNCTION`", en: "`FUNCTION ... END FUNCTION`" },
      { id: "d", ne: "`GOSUB`", en: "`GOSUB`" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`SUB` प्रोसिजरले मान फर्काउँदैन, `CALL` बाट बोलाइन्छ।",
        en: "A SUB procedure does not directly return a value by name.",
      },
      d: {
        ne: "`GOSUB` पुरानो सबरुटिन जम्प हो, मोदुलर फंक्सन होइन।",
        en: "GOSUB jumps to a line label inside the same module.",
      },
    },
    explanation: {
      ne: "`FUNCTION` प्रोसिजरले नाममा मान असाइन गरी मुख्य मोड्युलमा एक मान फर्काउँछ।",
      en: "`FUNCTION ... END FUNCTION` returns a value directly to the caller expression.",
    },
  },
  {
    nodeCode: "comp-3-2-modular",
    title: "SEE Bank Comp 12: ByVal vs ByRef Parameter Passing",
    difficulty: 5,
    marks: 1,
    tags: ["see", "computer", "qbasic"],
    ne: "QBASIC को `CALL Test((X), Y)` मा कोष्ठक `(X)` ले कुन तरिकाबाट आर्गुमेन्ट पठाउँछ ?",
    en: "In QBASIC `CALL Test((X), Y)`, enclosing `X` in extra parentheses passes it:",
    options: [
      {
        id: "a",
        ne: "सन्दर्भद्वारा (By Reference) — `X` बदलिन्छ",
        en: "By Reference — changes inside SUB affect `X`",
      },
      { id: "b", ne: "ग्लोबल साझा चलका रूपमा", en: "As a global `SHARED` array" },
      { id: "c", ne: "सिन्ट्याक्स त्रुटि दिन्छ", en: "Produces a syntax error" },
      {
        id: "d",
        ne: "मानद्वारा (By Value) — मुख्य मोड्युलको `X` सुरक्षित रहन्छ",
        en: "By Value — original `X` in main module stays unchanged",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "सामान्य `Y` By Reference जान्छ, तर `(X)` कोष्ठक भएमा By Value जान्छ।",
        en: "Unparenthesized Y is passed by reference; (X) passes by value.",
      },
      c: {
        ne: "यो मान्य QBASIC सिन्ट्याक्स हो।",
        en: "Extra parentheses around an argument are valid QBASIC syntax.",
      },
    },
    explanation: {
      ne: "QBASIC मा डिफल्ट By Reference हुन्छ, तर आर्गुमेन्टलाई कोष्ठक `(X)` भित्र राखेमा **Pass by Value** हुन्छ र मूल मान बदलिँदैन।",
      en: "QBASIC defaults to ByRef, whereas enclosing `(X)` evaluates the expression and passes ByVal.",
    },
  },

  // ── Accountancy (10 MCQs) ──────────────────────────────────────────────────
  {
    nodeCode: "acc-05-business-accounting",
    title: "SEE Bank Acc 01: Golden Rule for Nominal Accounts",
    difficulty: 1,
    marks: 1,
    tags: ["see", "accountancy", "rules"],
    ne: "दोहोरो लेखा प्रणालीमा **नाममात्र खाता (Nominal Account)** को सुनौलो नियम कुन हो ?",
    en: "What is the golden rule of debit and credit for a **Nominal Account**?",
    options: [
      {
        id: "a",
        ne: "खर्च र नोक्सानी Debit, आम्दानी र नाफा Credit",
        en: "Debit all expenses & losses; Credit all incomes & gains",
      },
      { id: "b", ne: "पाउने Debit, दिने Credit", en: "Debit the receiver; Credit the giver" },
      { id: "c", ne: "आउने वस्तु Debit, जाने वस्तु Credit", en: "Debit what comes in; Credit what goes out" },
      { id: "d", ne: "सम्पत्ति Credit, दायित्व Debit", en: "Credit assets; Debit liabilities" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "त्यो व्यक्तिगत खाता (Personal Account) को नियम हो।",
        en: "Debit the receiver, credit the giver is for Personal Accounts.",
      },
      c: {
        ne: "त्यो वास्तविक खाता (Real Account) को नियम हो।",
        en: "What comes in/goes out applies to Real Accounts.",
      },
    },
    explanation: {
      ne: "तलब, भाडा, कमिसन जस्ता खर्च/आम्दानी खाता Nominal हुन्: खर्च Debit र आम्दानी Credit हुन्छ।",
      en: "Nominal accounts record expenses, losses, incomes, and gains: Dr expenses, Cr incomes.",
    },
  },
  {
    nodeCode: "acc-05-business-accounting",
    title: "SEE Bank Acc 02: Trial Balance Agreement & Suspense",
    difficulty: 3,
    marks: 1,
    tags: ["see", "accountancy", "trial-balance"],
    ne: "परीक्षण सन्तुलन (Trial Balance) को Debit र Credit योग नमिलेमा अस्थायी रूपमा कुन खाता खोली मिलाइन्छ ?",
    en: "When Trial Balance debit and credit totals disagree, the difference is temporarily placed in:",
    options: [
      { id: "a", ne: "पूँजी खाता (Capital A/c)", en: "Capital Account" },
      { id: "b", ne: "उचन्त खाता (Suspense A/c)", en: "Suspense Account" },
      { id: "c", ne: "रोकड खाता (Cash A/c)", en: "Cash Account" },
      { id: "d", ne: "नाफा-नोक्सान खाता", en: "Profit & Loss Account" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "त्रुटि नखोजी पूँजी घटाउन वा बढाउन मिल्दैन।",
        en: "Do not adjust owner capital for clerical posting errors.",
      },
      c: {
        ne: "रोकड खातामा वास्तविक नगद कारोबार मात्र चढ्छ।",
        en: "Cash account must match actual physical/bank cash.",
      },
    },
    explanation: {
      ne: "एकतर्फी त्रुटि पत्ता नलागुन्जेल परीक्षण सन्तुलन बराबर राख्न **Suspense Account** खोलिन्छ।",
      en: "A Suspense Account temporarily balances one-sided errors until located and rectified.",
    },
  },
  {
    nodeCode: "acc-06-bank-reconciliation",
    title: "SEE Bank Acc 03: Unpresented Cheques in BRS",
    difficulty: 3,
    marks: 1,
    tags: ["see", "accountancy", "brs"],
    ne: "बैंक हिसाब मिलान विवरण (BRS) तयार गर्दा **जारी गरिएका तर भुक्तानीका लागि बैंकमा नपुगेका चेक (Cheque issued but not presented)** ले Pass Book को मौज्दातमा के असर पार्छ ?",
    en: "Compared to the Cash Book balance, **cheques issued but not yet presented for payment** make the Bank Pass Book balance:",
    options: [
      { id: "a", ne: "Pass Book को मौज्दात घट्छ", en: "Lower than the Cash Book balance" },
      { id: "b", ne: "कुनै फरक पर्दैन", en: "Identical to Cash Book balance" },
      { id: "c", ne: "Pass Book को मौज्दात बढी देखिन्छ", en: "Higher than the Cash Book balance" },
      { id: "d", ne: "अधिविकर्ष (Overdraft) सिर्जना गर्छ", en: "Automatically zero" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "Cash Book बाट घटाइसकिएको तर बैंकबाट पैसा नझिकिएकाले Pass Book मा बढी पैसा रहन्छ।",
        en: "Cash Book deducted the cheque, but the bank hasn't paid it yet.",
      },
      b: {
        ne: "समयको फरक (Timing difference) ले मौज्दात फरक पारेको हुन्छ।",
        en: "A timing difference definitely exists until presentation.",
      },
    },
    explanation: {
      ne: "चेक काट्नासाथ Cash Book घटे पनि बैंकमा साटिन नआउन्जेल Pass Book को रकम घटेको हुँदैन, त्यसैले Pass Book बढी रहन्छ।",
      en: "Because the bank has not debited those cheques yet, the Pass Book shows a higher balance.",
    },
  },
  {
    nodeCode: "acc-06-bank-reconciliation",
    title: "SEE Bank Acc 04: Pass Book Credit of Bank Interest",
    difficulty: 4,
    marks: 1,
    tags: ["see", "accountancy", "brs"],
    ne: "यदि Cash Book को धनात्मक मौज्दातबाट BRS सुरु गरिएको छ र बैंकले सिधै ग्राहकको खातामा रू. १,५०० ब्याज (Interest credited) जम्मा गरिदियो भने के गरिन्छ ?",
    en: "Starting from a favourable Cash Book balance, how is **bank interest of Rs. 1,500 credited directly in the Pass Book** treated in BRS?",
    options: [
      { id: "a", ne: "घटाइन्छ (Deducted)", en: "Deducted from Cash Book balance" },
      { id: "b", ne: "दुई गुणा गरिन्छ", en: "Doubled and deducted" },
      { id: "c", ne: "वास्ता गरिँदैन", en: "Ignored in BRS" },
      { id: "d", ne: "जोडिन्छ (Added)", en: "Added to Cash Book balance" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "बैंकले ब्याज जम्मा गर्दा Pass Book बढिसकेको छ, त्यसैले Cash Book मा जोडेर बराबर बनाइन्छ।",
        en: "Interest increased the Pass Book, so Cash Book must also add it to match.",
      },
      c: {
        ne: "Cash Book मा अभिलेख नभएको कारोबार BRS मा समायोजन हुनैपर्छ।",
        en: "Unrecorded bank credits must be reconciled.",
      },
    },
    explanation: {
      ne: "Pass Book मा ब्याज रू. १,५०० बढी भएकाले Cash Book मौज्दातमा पनि रू. १,५०० **जोड्नुपर्छ**।",
      en: "Pass Book is higher by Rs. 1,500; starting from Cash Book balance, add Rs. 1,500.",
    },
  },
  {
    nodeCode: "acc-08-final-accounts",
    title: "SEE Bank Acc 05: Gross Profit Formula in Trading Account",
    difficulty: 2,
    marks: 1,
    tags: ["see", "accountancy", "final-accounts"],
    ne: "व्यापारिक खाता (Trading Account) मा **कुल नाफा (Gross Profit)** कसरी गणना गरिन्छ ?",
    en: "How is **Gross Profit** calculated in a Trading Account?",
    options: [
      {
        id: "a",
        ne: "खुद बिक्री (Net Sales) − बिक्री गरिएको मालको लागत (COGS)",
        en: "Net Sales − Cost of Goods Sold (COGS)",
      },
      { id: "b", ne: "कुल आम्दानी − अप्रत्यक्ष खर्च", en: "Gross Profit − Indirect Expenses" },
      { id: "c", ne: "अन्तिम मौज्दात − सुरु मौज्दात", en: "Closing Stock − Opening Stock" },
      { id: "d", ne: "सम्पत्ति − दायित्व", en: "Total Assets − Total Liabilities" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "अप्रत्यक्ष खर्च घटाएपछि खुद नाफा (Net Profit) आउँछ।",
        en: "Subtracting indirect expenses yields Net Profit in P&L A/c.",
      },
      d: { ne: "सम्पत्ति − दायित्व बासलातको पूँजी हुन्छ।", en: "Assets minus liabilities gives Owner's Equity." },
    },
    explanation: {
      ne: "Trading Account ले प्रत्यक्ष खर्च समेटी `Gross Profit = Net Sales - COGS` निकाल्छ।",
      en: "Trading Account computes Gross Profit = Net Sales − Cost of Goods Sold.",
    },
  },
  {
    nodeCode: "acc-08-final-accounts",
    title: "SEE Bank Acc 06: Adjustment of Outstanding Expenses",
    difficulty: 5,
    marks: 1,
    tags: ["see", "accountancy", "final-accounts"],
    ne: "अन्तिम खाताको समायोजनमा दिइएको **तिर्न बाँकी तलब (Outstanding Salary)** लाई कहाँ-कहाँ चढाइन्छ ?",
    en: "In Final Accounts, how is **Outstanding Salary** given in Adjustments treated?",
    options: [
      {
        id: "a",
        ne: "P&L Account मा घटाउने र Assets पक्षमा राख्ने",
        en: "Deducted in P&L A/c & shown under Assets",
      },
      {
        id: "b",
        ne: "P&L Account को तलबमा जोड्ने र Balance Sheet को Liabilities पक्षमा राख्ने",
        en: "Added to Salary in P&L A/c & shown under Current Liabilities",
      },
      { id: "c", ne: "Trading Account मा मात्र राख्ने", en: "Shown in Trading A/c only" },
      { id: "d", ne: "पूँजीबाट सिधै घटाउने", en: "Deducted directly from Drawings" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "तिर्न बाँकी खर्च व्यवसायको दायित्व (Liability) हो, सम्पत्ति होइन (तिरेको अग्रिम खर्च मात्र Assets हुन्छ)।",
        en: "Unpaid salary is an obligation (liability), whereas prepaid salary is an asset.",
      },
      c: {
        ne: "कार्यालय तलब अप्रत्यक्ष खर्च भएकाले P&L मा जान्छ र समायोजनका २ स्थानमा असर पर्छ।",
        en: "Adjustments require dual entry; office salary belongs in P&L and Balance Sheet.",
      },
    },
    explanation: {
      ne: "Accrual अवधारणा अनुसार चालू वर्षको तिर्न बाँकी खर्च P&L मा जोडिन्छ र बासलातको चालु दायित्वमा देखाइन्छ।",
      en: "By accrual concept, add unpaid expense in P&L A/c and record it as a Current Liability.",
    },
  },
  {
    nodeCode: "acc-09-govt-accounting",
    title: "SEE Bank Acc 07: Nepal Government Fiscal Year Dates",
    difficulty: 1,
    marks: 1,
    tags: ["see", "accountancy", "govt-accounting"],
    ne: "नेपाल सरकारको **आर्थिक वर्ष (Fiscal Year)** कुन मितिदेखि कुन मितिसम्म चल्दछ ?",
    en: "When does the **Fiscal Year** of the Government of Nepal begin and end?",
    options: [
      { id: "a", ne: "वैशाख १ देखि चैत्र मसान्त", en: "Baisakh 1 to Chaitra End" },
      { id: "b", ne: "जनवरी १ देखि डिसेम्बर ३१", en: "January 1 to December 31" },
      { id: "c", ne: "श्रावण १ देखि आषाढ मसान्त", en: "Shrawan 1 to Ashadh End" },
      { id: "d", ne: "कार्तिक १ देखि आश्विन मसान्त", en: "Kartik 1 to Ashwin End" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "वैशाख १ नयाँ वर्ष हो, तर बजेट/लेखा वर्ष श्रावण १ बाट सुरु हुन्छ।",
        en: "Baisakh 1 is New Year, not the fiscal calendar start.",
      },
      b: {
        ne: "अन्तर्राष्ट्रिय पात्रो नेपालको सरकारी आर्थिक वर्ष होइन।",
        en: "Nepal uses the Bikram Sambat Shrawan–Ashadh cycle.",
      },
    },
    explanation: {
      ne: "नेपालमा प्रत्येक वर्ष **श्रावण १** गतेदेखि अर्को वर्षको **आषाढ मसान्त**सम्म सरकारी आर्थिक वर्ष रहन्छ।",
      en: "Nepal's official fiscal year runs from Shrawan 1 to Ashadh End (mid-July to mid-July).",
    },
  },
  {
    nodeCode: "acc-09-govt-accounting",
    title: "SEE Bank Acc 08: Budget Release and Bank Cash Book Purpose",
    difficulty: 4,
    marks: 1,
    tags: ["see", "accountancy", "govt-accounting"],
    ne: "नेपालको सरकारी लेखा प्रणाली (New Accounting System) मा **म.ले.प. फाराम नं. ५ (Bank Cash Book)** ले कुन-कुन खाताको संयुक्त विवरण राख्छ ?",
    en: "In Nepal's New Government Accounting System, **Bank Cash Book (AGF No. 5)** integrates which accounts?",
    options: [
      { id: "a", ne: "जिन्सी र स्थिर सम्पत्ति मात्र", en: "Store and Fixed Assets only" },
      { id: "b", ne: "राजस्व र लेखापरीक्षण मात्र", en: "Revenue and Audit Fees only" },
      { id: "c", ne: "नगद र उधारो बिक्री मात्र", en: "Cash and Credit Sales only" },
      {
        id: "d",
        ne: "नगद, बैंक, बजेट खर्च, पेश्की र विविध खाता",
        en: "Cash, Bank, Budget Expenditure, Advance, and Miscellaneous accounts",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "जिन्सी विवरण Store Ledger (म.ले.प. ४७) मा राखिन्छ।",
        en: "Store items go in the Inventory/Store Ledger.",
      },
      c: {
        ne: "सरकारी लेखा व्यापारिक बिक्रीमा होइन, बजेट निकासा र खर्चमा आधारित हुन्छ।",
        en: "Government accounting tracks budget releases and advances, not commercial sales.",
      },
    },
    explanation: {
      ne: "Bank Cash Book (AGF No. 5 / २०९) मा नगद, बैंक, बजेट खर्च, पेश्की र विविध गरी पाँच मुख्य महल हुन्छन्।",
      en: "AGF No. 5 combines Cash, Bank, Budget Expenditure, Advances, and Miscellaneous columns in one book.",
    },
  },
  {
    nodeCode: "acc-14-audit",
    title: "SEE Bank Acc 09: Constitutional Body for Nepal Government Audit",
    difficulty: 2,
    marks: 1,
    tags: ["see", "accountancy", "audit"],
    ne: "नेपाल सरकारका सम्पूर्ण कार्यालयहरूको **अन्तिम लेखापरीक्षण (Final Audit)** गर्ने संवैधानिक निकाय कुन हो ?",
    en: "Which constitutional office conducts the **final external audit** of Nepal Government offices?",
    options: [
      {
        id: "a",
        ne: "महालेखापरीक्षकको कार्यालय (Office of the Auditor General)",
        en: "Office of the Auditor General (OAG)",
      },
      { id: "b", ne: "महालेखा नियन्त्रक कार्यालय (FCGO)", en: "Financial Comptroller General Office (FCGO)" },
      { id: "c", ne: "नेपाल राष्ट्र बैंक", en: "Nepal Rastra Bank" },
      { id: "d", ne: "अर्थ मन्त्रालय", en: "Ministry of Finance" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "म.ले.नि.का. (FCGO) र को.ले.नि.का. (DTCO) ले **आन्तरिक** लेखापरीक्षण मात्र गर्दछन्।",
        en: "FCGO handles internal audit and treasury disbursement, not the constitutional final audit.",
      },
      c: {
        ne: "नेपाल राष्ट्र बैंक मौद्रिक नीति र केन्द्रीय बैंकिङ निकाय हो।",
        en: "NRB is the central bank, not the supreme audit institution.",
      },
    },
    explanation: {
      ne: "नेपालको संविधानबमोजिम **महालेखापरीक्षक (Auditor General)** ले सरकारी निकायहरूको स्वतन्त्र अन्तिम लेखापरीक्षण गर्दछन्।",
      en: "The Office of the Auditor General (OAG) performs the independent final audit of all public bodies in Nepal.",
    },
  },
  {
    nodeCode: "acc-14-audit",
    title: "SEE Bank Acc 10: Internal Audit vs Final Audit Timing",
    difficulty: 3,
    marks: 1,
    tags: ["see", "accountancy", "audit"],
    ne: "सरकारी कार्यालयमा **आन्तरिक लेखापरीक्षण (Internal Audit)** मुख्यतः कुन उद्देश्यका लागि गरिन्छ ?",
    en: "What is the primary purpose of **Internal Audit** (by DTCO) in government accounting?",
    options: [
      {
        id: "a",
        ne: "संसदमा वार्षिक प्रतिवेदन पेस गर्न",
        en: "Submitting final annual report directly to Parliament",
      },
      {
        id: "b",
        ne: "आर्थिक वर्षभरि भएका गल्ती र अनियमितता समयमै पत्ता लगाई सुधार गर्न",
        en: "Detecting and rectifying accounting errors & irregularities during the fiscal year",
      },
      { id: "c", ne: "नयाँ करको दर तोक्न", en: "Setting new national tax rates" },
      { id: "d", ne: "कम्पनीको सेयर निष्कासन गर्न", en: "Issuing corporate shares" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "संसदमा प्रतिवेदन पेस गर्ने काम महालेखापरीक्षक (Final Audit) को हो।",
        en: "Reporting to Parliament is the OAG's final audit mandate.",
      },
      c: {
        ne: "कर दर बजेट ऐनमार्फत अर्थ मन्त्रालयले तोक्छ।",
        en: "Tax rates are set in the Finance Act, not by auditors.",
      },
    },
    explanation: {
      ne: "DTCO बाट हुने आन्तरिक लेखापरीक्षणले अन्तिम लेखापरीक्षणअघि नै त्रुटि सच्याई बेरुजु घटाउन मद्दत गर्छ।",
      en: "Internal audit reviews transactions periodically to fix errors early and prevent audit arrears (Beruju).",
    },
  },

  // ── English, Social Studies & Economics (10 MCQs) ──────────────────────────
  {
    nodeCode: "eng-07-cyber-security",
    title: "SEE Bank Eng 01: Conditional Sentence Type 2",
    difficulty: 1,
    marks: 1,
    tags: ["see", "english", "grammar"],
    ne: "सही विकल्प छान्नुहोस्: `If I ______ a stronger password, hackers wouldn't breach my account.`",
    en: "Choose the correct verb form: `If I ______ a stronger password, hackers wouldn't breach my account.`",
    options: [
      { id: "a", ne: "`use`", en: "`use`" },
      { id: "b", ne: "`will use`", en: "`will use`" },
      { id: "c", ne: "`used`", en: "`used`" },
      { id: "d", ne: "`had been using`", en: "`had been using`" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "मुख्य वाक्यमा `wouldn't + V1` छ, त्यसैले Type 2 शर्तमा `V2 (used)` चाहिन्छ।",
        en: "Main clause has `wouldn't breach`, so Type 2 conditional requires past simple `used`.",
      },
      b: {
        ne: "`If` खण्डमा सामान्यतया `will` प्रयोग गरिँदैन।",
        en: "Do not use `will` inside standard conditional if-clauses.",
      },
    },
    explanation: {
      ne: "Second Conditional संरचना `If + Subject + V2 ..., Subject + would/could + V1` हुन्छ, अतः `used` सही हो।",
      en: "Second conditional pairs past simple (`used`) in the if-clause with `would + verb` in the result clause.",
    },
  },
  {
    nodeCode: "eng-07-cyber-security",
    title: "SEE Bank Eng 02: Reported Speech Question Conversion",
    difficulty: 3,
    marks: 1,
    tags: ["see", "english", "grammar"],
    ne: '`She asked me, "Did you verify the email link?"` को सही अप्रत्यक्ष कथन (Indirect Speech) कुन हो ?',
    en: 'Change into indirect speech: `She asked me, "Did you verify the email link?"`',
    options: [
      {
        id: "a",
        ne: "`She asked me if I verified the email link.`",
        en: "`She asked me if I verified the email link.`",
      },
      {
        id: "b",
        ne: "`She asked me did I verify the email link.`",
        en: "`She asked me did I verify the email link.`",
      },
      {
        id: "c",
        ne: "`She asked me whether I verify the email link.`",
        en: "`She asked me whether I verify the email link.`",
      },
      {
        id: "d",
        ne: "`She asked me if I had verified the email link.`",
        en: "`She asked me if I had verified the email link.`",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "Past Simple (`Did ...`) बाट अप्रत्यक्ष कथनमा Past Perfect (`had verified`) मा बदलिन्छ।",
        en: "Past simple in direct speech backshifts to past perfect (`had verified`).",
      },
      b: {
        ne: "अप्रत्यक्ष प्रश्नमा `if/whether + Subject + Verb` क्रम हुन्छ, `did` दोहोरिँदैन।",
        en: "Indirect questions use statement word order without `did`.",
      },
    },
    explanation: {
      ne: "Yes/No प्रश्नमा `if/whether` राखी `Simple Past` लाई `Past Perfect (had verified)` मा परिवर्तन गरिन्छ।",
      en: "Yes/no questions introduce `if/whether`, statement word order, and backshift simple past to past perfect.",
    },
  },
  {
    nodeCode: "eng-11-ethics-morality",
    title: "SEE Bank Eng 03: Passive Voice with Modal Auxiliaries",
    difficulty: 3,
    marks: 1,
    tags: ["see", "english", "grammar"],
    ne: "`Every citizen must obey traffic rules.` को सही कर्मवाच्य (Passive Voice) कुन हो ?",
    en: "Identify the correct **passive voice** of: `Every citizen must obey traffic rules.`",
    options: [
      {
        id: "a",
        ne: "`Traffic rules must be obeyed by every citizen.`",
        en: "`Traffic rules must be obeyed by every citizen.`",
      },
      {
        id: "b",
        ne: "`Traffic rules must obeyed by every citizen.`",
        en: "`Traffic rules must obeyed by every citizen.`",
      },
      {
        id: "c",
        ne: "`Traffic rules are must obeyed by every citizen.`",
        en: "`Traffic rules are must obeyed by every citizen.`",
      },
      {
        id: "d",
        ne: "`Traffic rules must being obeyed by every citizen.`",
        en: "`Traffic rules must being obeyed by every citizen.`",
      },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "`must` पछि passive मा `be` छुटेको छ।", en: "Missing passive auxiliary `be` after `must`." },
      d: {
        ne: "`must` पछि `being` होइन, `be + V3` लाग्छ।",
        en: "Modals take bare infinitive `be + V3`, never `being`.",
      },
    },
    explanation: {
      ne: "Modal वाक्यको Passive रूप `Object + modal + be + V3 + by + Subject` हुन्छ।",
      en: "Passive with modals follows `Object + modal + be + past participle`.",
    },
  },
  {
    nodeCode: "soc-02-development",
    title: "SEE Bank Soc 01: Three Pillars of Sustainable Development",
    difficulty: 2,
    marks: 1,
    tags: ["see", "social", "development"],
    ne: "**दिगो विकास (Sustainable Development)** का तीन प्रमुख आधारस्तम्भ कुन-कुन हुन् ?",
    en: "Which triad represents the three core pillars of **Sustainable Development**?",
    options: [
      { id: "a", ne: "सैन्य शक्ति, कर र व्यापार", en: "Military power, taxation, and exports" },
      {
        id: "b",
        ne: "आर्थिक, सामाजिक र वातावरणीय सन्तुलन",
        en: "Economic, Social, and Environmental dimensions",
      },
      { id: "c", ne: "शहरीकरण, उत्खनन र वन फँडानी", en: "Urbanization, mining, and deforestation" },
      { id: "d", ne: "निजीकरण, एकाधिकार र उपभोग", en: "Privatization, monopoly, and consumption" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "ती राज्य सञ्चालनका उपकरण हुन्, दिगो विकासका तीन स्तम्भ होइनन्।",
        en: "These are fiscal/state tools, not sustainability pillars.",
      },
      c: { ne: "वन फँडानीले दिगोपनलाई हानि गर्छ।", en: "Deforestation undermines sustainability." },
    },
    explanation: {
      ne: "आर्थिक वृद्धि, सामाजिक न्याय र वातावरण संरक्षणको सन्तुलन नै दिगो विकास हो, जसले भावी पुस्ताको आवश्यकता सुरक्षित गर्छ।",
      en: "Sustainable development balances economic prosperity, social equity, and environmental protection.",
    },
  },
  {
    nodeCode: "soc-02-development",
    title: "SEE Bank Soc 02: HDI Dimensions by UNDP",
    difficulty: 4,
    marks: 1,
    tags: ["see", "social", "hdi"],
    ne: "संयुक्त राष्ट्रसङ्घीय विकास कार्यक्रम (UNDP) ले गणना गर्ने **मानव विकास सूचकाङ्क (HDI)** का तीन मुख्य आयाम कुन-कुन हुन् ?",
    en: "What are the three indicators measured by the UNDP **Human Development Index (HDI)**?",
    options: [
      {
        id: "a",
        ne: "कुल गार्हस्थ्य उत्पादन, सैन्य खर्च र जनसङ्ख्या",
        en: "Total GDP, military spending, and population size",
      },
      { id: "b", ne: "मुद्रास्फीति, वैदेशिक ऋण र रेमिट्यान्स", en: "Inflation, foreign debt, and remittances" },
      {
        id: "c",
        ne: "दीर्घ जीवन (स्वास्थ्य), शिक्षा (ज्ञान) र मर्यादित जीवनस्तर (प्रतिव्यक्ति आय)",
        en: "Long & healthy life (life expectancy), education, and decent standard of living (GNI per capita)",
      },
      {
        id: "d",
        ne: "औद्योगिक उत्पादन, सडक लम्बाइ र इन्टरनेट गति",
        en: "Industrial output, road length, and bandwidth",
      },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "कुल आय मात्र होइन, स्वास्थ्य र शिक्षा HDI मा अनिवार्य मापन हुन्छन्।",
        en: "HDI goes beyond aggregate GDP to measure health and schooling.",
      },
      b: {
        ne: "ती समष्टिगत आर्थिक सूचक हुन्, HDI का आयाम होइनन्।",
        en: "Those are macroeconomic stability metrics, not HDI components.",
      },
    },
    explanation: {
      ne: "HDI मा औसत आयु (Life Expectancy), साक्षरता/विद्यालय शिक्षा र प्रतिव्यक्ति राष्ट्रिय आय (PPP) को ज्यामितीय मध्यक लिइन्छ।",
      en: "HDI combines life expectancy, mean/expected years of schooling, and GNI per capita (PPP).",
    },
  },
  {
    nodeCode: "soc-06-our-earth",
    title: "SEE Bank Soc 03: Geographical Division of Nepal's Climate",
    difficulty: 3,
    marks: 1,
    tags: ["see", "social", "geography"],
    ne: "नेपालमा करिब ३,३०० मिटरदेखि ५,००० मिटर उचाइसम्म पाइने चिसो र लेकाली वनस्पति क्षेत्र कुन हावापानी अन्तर्गत पर्दछ ?",
    en: "Which climatic zone in Nepal spans roughly $3,300\\text{ m}$ to $5,000\\text{ m}$ altitude with alpine meadows and rhododendron scrub?",
    options: [
      { id: "a", ne: "उष्ण मनसुनी (Tropical Monsoon)", en: "Tropical Monsoon" },
      { id: "b", ne: "समशीतोष्ण (Warm Temperate)", en: "Warm Temperate" },
      { id: "c", ne: "शितोष्ण (Cool Temperate)", en: "Cool Temperate" },
      { id: "d", ne: "अल्पाइन / लेकाली (Alpine)", en: "Alpine" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "उष्ण मनसुनी १,२०० मिटरमुनिको तराई र भित्री मधेसमा पाइन्छ।",
        en: "Sub-tropical/tropical zone lies below 1,200 m in the Terai.",
      },
      c: {
        ne: "शीतोष्ण हावापानी करिब २,१००–३,३०० मिटर उचाइमा पर्दछ।",
        en: "Cool temperate spans roughly 2,100–3,300 m.",
      },
    },
    explanation: {
      ne: "३,३००–५,००० मिटर उचाइमा चिसो र हिउँदे बुट्यानयुक्त **लेकाली (Alpine)** र ५,००० मि. माथि **टुन्ड्रा (Tundra)** हावापानी पाइन्छ।",
      en: "Alpine climate lies between 3,300 m and 5,000 m, above which lies perpetual snow/Tundra.",
    },
  },
  {
    nodeCode: "econ-02-microeconomics",
    title: "SEE Bank Econ 01: Law of Demand Slope",
    difficulty: 2,
    marks: 1,
    tags: ["see", "economics", "microeconomics"],
    ne: "अन्य कुरा यथावत् रहेमा वस्तुको मूल्य र माग परिमाणबीचको सम्बन्ध कस्तो हुन्छ ?",
    en: "Ceteris paribus, what is the relationship between **price** and **quantity demanded** under the Law of Demand?",
    options: [
      {
        id: "a",
        ne: "विपरीत सम्बन्ध (Inverse) — मूल्य बढ्दा माग घट्छ",
        en: "Inverse — higher price leads to lower quantity demanded",
      },
      {
        id: "b",
        ne: "प्रत्यक्ष सम्बन्ध (Direct) — मूल्य बढ्दा माग बढ्छ",
        en: "Direct — higher price increases quantity demanded",
      },
      { id: "c", ne: "कुनै सम्बन्ध हुँदैन", en: "No relationship exists" },
      { id: "d", ne: "माग वक्ररेखा ठाडो (Vertical) हुन्छ", en: "Demand curve slopes upward" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "प्रत्यक्ष सम्बन्ध पूर्ति नियम (Law of Supply) मा हुन्छ।",
        en: "Direct relationship between price and quantity is the Law of Supply.",
      },
      d: {
        ne: "सामान्य वस्तुको माग वक्ररेखा बायाँबाट दायाँतिर ओरालो (Downward sloping) हुन्छ।",
        en: "Normal demand curves slope downward from left to right.",
      },
    },
    explanation: {
      ne: "उपभोक्ताको सीमित आय र प्रतिस्थापन प्रभावका कारण मूल्य बढ्दा माग परिमाण घट्छ र मूल्य घट्दा बढ्छ।",
      en: "Law of Demand states that quantity demanded moves inversely with price, other things equal.",
    },
  },
  {
    nodeCode: "econ-02-microeconomics",
    title: "SEE Bank Econ 02: Price Elasticity of Demand Formula",
    difficulty: 4,
    marks: 1,
    tags: ["see", "economics", "microeconomics"],
    ne: "कुनै वस्तुको मूल्य $10\\%$ ले घट्दा माग परिमाण $25\\%$ ले बढ्यो भने **मागको मूल्य लोच ($E_p$)** कति हुन्छ ?",
    en: "If a $10\\%$ drop in price raises quantity demanded by $25\\%$, what is the **price elasticity of demand** ($|E_p|$)?",
    options: [
      { id: "a", ne: "$0.4$ (अलोचदार / Inelastic)", en: "$0.4$ (Inelastic)" },
      { id: "b", ne: "$2.5$ (सापेक्षिक लोचदार / Elastic)", en: "$2.5$ (Relatively Elastic)" },
      { id: "c", ne: "$1.0$ (एकाइ लोचदार / Unitary)", en: "$1.0$ (Unitary Elastic)" },
      { id: "d", ne: "$15$ (पूर्ण लोचदार / Infinite)", en: "$15$ (Perfectly Elastic)" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "तपाईँले $10 / 25$ उल्टो भाग गर्नुभयो; अंशमा मागको प्रतिशत परिवर्तन राख्नुपर्छ।",
        en: "Inverted ratio: put % change in quantity over % change in price.",
      },
      c: {
        ne: "एकाइ लोच तब मात्र हुन्छ जब मूल्य र माग समान प्रतिशतमा बदलिन्छन्।",
        en: "Unitary elasticity requires equal percentage changes.",
      },
    },
    explanation: {
      ne: "$|E_p| = \\frac{\\%\\Delta Q}{\\%\\Delta P} = \\frac{25\\%}{10\\%} = 2.5 > 1$, अतः माग सापेक्षिक लोचदार छ।",
      en: "$|E_p| = \\frac{25\\%}{10\\%} = 2.5 > 1$, meaning demand is relatively elastic.",
    },
  },
  {
    nodeCode: "econ-03-macroeconomics",
    title: "SEE Bank Econ 03: GDP vs GNP Net Factor Income Difference",
    difficulty: 3,
    marks: 1,
    tags: ["see", "economics", "macroeconomics"],
    ne: "अर्थशास्त्रमा **कुल राष्ट्रिय उत्पादन (GNP)** र **कुल गार्हस्थ्य उत्पादन (GDP)** बीचको मुख्य अन्तर के हो ?",
    en: "What distinguishes **Gross National Product (GNP)** from **Gross Domestic Product (GDP)**?",
    options: [
      { id: "a", ne: "मूल्यह्रास (Depreciation)", en: "Depreciation allowance" },
      { id: "b", ne: "अप्रत्यक्ष कर मात्र", en: "Indirect business taxes only" },
      {
        id: "c",
        ne: "विदेशबाट प्राप्त खुद साधन आय (Net Factor Income from Abroad, NFIA)",
        en: "Net Factor Income from Abroad (NFIA)",
      },
      { id: "d", ne: "सरकारी अनुदान मात्र", en: "Government transfer subsidies" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "मूल्यह्रासले Gross (कुल) र Net (खुद) बीच फरक पार्छ, GDP र GNP बीच होइन।",
        en: "Depreciation separates Gross from Net (e.g., GDP vs NDP).",
      },
      b: {
        ne: "अप्रत्यक्ष कर − अनुदानले Market Price र Factor Cost छुट्याउँछ।",
        en: "Net indirect taxes separate market price from factor cost.",
      },
    },
    explanation: {
      ne: "$\\text{GNP} = \\text{GDP} + \\text{NFIA}$ जहाँ NFIA ले स्वदेशी नागरिकले विदेशमा कमाएको आय र विदेशीले स्वदेशमा कमाएको आयको अन्तर जनाउँछ।",
      en: "$\\text{GNP} = \\text{GDP} + \\text{Net Factor Income from Abroad (NFIA)}$.",
    },
  },
  {
    nodeCode: "econ-03-macroeconomics",
    title: "SEE Bank Econ 04: Demand-Pull vs Cost-Push Inflation",
    difficulty: 3,
    marks: 1,
    tags: ["see", "economics", "macroeconomics"],
    ne: "मुद्रा आपूर्ति र समग्र खर्च तीव्र रूपमा बढ्दा वस्तुको आपूर्तिभन्दा माग धेरै भई उत्पन्न हुने महँगीलाई के भनिन्छ ?",
    en: "Inflation triggered when aggregate demand in the economy outpaces aggregate supply at full capacity is termed:",
    options: [
      { id: "a", ne: "अपस्फीति (Deflation)", en: "Deflation" },
      { id: "b", ne: "लागत-जन्य मुद्रास्फीति (Cost-Push Inflation)", en: "Cost-Push Inflation" },
      { id: "c", ne: "अवस्फीति (Disinflation)", en: "Disinflation" },
      { id: "d", ne: "माग-जन्य मुद्रास्फीति (Demand-Pull Inflation)", en: "Demand-Pull Inflation" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "अपस्फीति भनेको सामान्य मूल्यस्तर लगातार घट्नु हो।",
        en: "Deflation is a sustained fall in the general price level.",
      },
      b: {
        ne: "ज्याला वा कच्चा पदार्थको मूल्य बढेर आपूर्ति घट्दा Cost-Push हुन्छ।",
        en: "Cost-push stems from rising input/wage costs shifting supply inward.",
      },
    },
    explanation: {
      ne: "'धेरै पैसाले थोरै सामान खेद्दा' अर्थात् अत्यधिक समग्र मागका कारण हुने मूल्यवृद्धि **Demand-Pull Inflation** हो।",
      en: "Too much spending chasing too few goods causes **Demand-Pull Inflation**.",
    },
  },
];

/** Publishes all 48 SEE Grade 10 Electives & Humanities bank questions idempotently. */
export async function seedWave27SeeElectivesQuestionBank(
  content: ContentService,
  people: StaffPool,
  seeNodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedQuestionBank(content, people, seeNodes, WAVE27_SEE_ELECTIVES_QUESTIONS, stats, existingTitles);
}

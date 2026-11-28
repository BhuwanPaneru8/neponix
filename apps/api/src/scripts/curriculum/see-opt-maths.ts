import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  list,
  m,
  opt,
  p,
  publishItemIfMissing,
  type SeedStats,
  type StaffPool,
  schemeStep,
  step,
  table,
  whyWrong,
} from "./helpers.js";
import type { MathsSeedOutput } from "./see-maths-part1.js";

export async function seedSeeOptMaths(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<MathsSeedOutput> {
  const n = (code: string) => {
    const id = nodes.get(code);
    if (!id) throw new Error(`Missing optional maths node: ${code}`);
    return id;
  };
  const pub = (
    nodeCode: string,
    role: "lesson" | "note" | "example" | "practice",
    item: Parameters<typeof publishItemIfMissing>[4],
  ) => publishItemIfMissing(content, people, n(nodeCode), role, item, stats, existingTitles);

  const mcq: string[] = [];
  const saq: string[] = [];
  const laq: string[] = [];

  // ── Unit 1: Algebra (Functions, Polynomials, Linear Programming) ───────────
  await pub("optm-01-algebra", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE OptMath 01 Lesson: Composite/Inverse Functions & Linear Programming" },
    body: {
      ne: [
        list([
          "**संयुक्त फलन (Composite Function):** $(g\\circ f)(x) = g(f(x))$ जसमा पहिले $f$ र त्यसपछि $g$ लागू हुन्छ।",
          "**व्युत्क्रम फलन ($f^{-1}$):** एकैकी र आच्छादक (One-to-one & onto) फलनका लागि $y = f(x)$ मा $x$ र $y$ साटी $y$ को मान निकाल्दा $f^{-1}(x)$ प्राप्त हुन्छ।",
          "**शेष र खण्ड साध्य (Remainder & Factor Theorem):** बहुपद $f(x)$ लाई $(x - a)$ ले भाग गर्दा शेष $R = f(a)$ हुन्छ; यदि $f(a) = 0$ भए $(x - a)$ एक गुणनखण्ड हो।",
          "**रेखीय योजना (Linear Programming):** अवरोध असमिकाहरूको छायाङ्कित सम्भाव्य क्षेत्र (Feasible Region) का कुनाका बिन्दुहरू (Vertices) मा लक्ष्य फलन $Z = ax + by$ को अधिकतम वा न्यूनतम मान पत्ता लगाइन्छ।",
        ]),
      ],
      en: [
        list([
          "**Composite Functions:** $(g\\circ f)(x) = g(f(x))$ applies $f$ first and feeds the result into $g$. Generally $(g\\circ f)(x) \\neq (f\\circ g)(x)$.",
          "**Inverse Functions ($f^{-1}$):** Exists for bijective functions; swap $x$ and $y$ in $y = f(x)$ and solve for $y$.",
          "**Remainder & Factor Theorems:** Dividing polynomial $f(x)$ by $(x - a)$ leaves remainder $R = f(a)$; $(x - a)$ is a factor iff $f(a) = 0$.",
          "**Linear Programming:** Plot inequality half-planes, locate corner vertices of the bounded feasible region, and evaluate $Z = ax + by$ at every vertex to find the maximum/minimum value.",
        ]),
      ],
    },
  });

  await pub("optm-01-algebra", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "SEE OptMath 01 Numeric: Inverse Function Value", marks: 2, difficulty: 2 },
    body: {
      ne: [p("यदि $f(x) = 2x + 3$ भए $f^{-1}(7)$ को मान कति हुन्छ ?")],
      en: [p("If $f(x) = 2x + 3$, calculate the value of $f^{-1}(7)$.")],
    },
    answer: {
      type: "numeric",
      value: 2,
      tolerance: 0.01,
      explanation: {
        ne: [
          p(
            "$y = 2x + 3 \\implies f^{-1}(x) = \\frac{x - 3}{2} \\implies f^{-1}(7) = \\frac{7 - 3}{2} = 2$।",
          ),
        ],
        en: [p("$f^{-1}(x) = \\frac{x - 3}{2}$, so $f^{-1}(7) = \\frac{7 - 3}{2} = 2$.")],
      },
    },
  });

  // ── Unit 2: Limits & Continuity ────────────────────────────────────────────
  await pub("optm-02-continuity", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE OptMath 02 Lesson: Left/Right Limits & Conditions for Continuity" },
    body: {
      ne: [
        p("कुनै फलन $f(x)$ बिन्दु $x = a$ मा **निरन्तर (Continuous)** हुन तीनैवटा सर्त पूरा हुनुपर्छ:"),
        m("\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a)"),
        callout(
          "commonMistake",
          "बायाँ सीमा (LHL) र दायाँ सीमा (RHL) बराबर हुँदैमा फलन निरन्तर हुँदैन — त्यो मान फलनको वास्तविक मान $f(a)$ सँग पनि बराबर र परिभाषित हुनुपर्छ।",
        ),
      ],
      en: [
        p(
          "A function $f(x)$ is **continuous** at $x = a$ if and only if all three conditions hold simultaneously:",
        ),
        m(
          "\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a) \\quad (\\text{and } f(a) \\text{ is finite})",
        ),
        callout(
          "commonMistake",
          "Equal left-hand and right-hand limits alone guarantee that the limit exists, NOT continuity—$f(a)$ must also exist and equal that limit.",
        ),
      ],
    },
  });

  mcq.push(
    await pub("optm-02-continuity", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE OptMath 02 MCQ: Condition for Continuity at Point a", marks: 1, difficulty: 1 },
      body: {
        ne: [
          p(
            "यदि $f(x) = \\frac{x^2 - 9}{x - 3}$ ($x \\neq 3$) लाई $x = 3$ मा निरन्तर बनाउनुपर्दा $f(3)$ को मान कति हुनुपर्छ ?",
          ),
        ],
        en: [
          p(
            "What value of $f(3)$ makes $f(x) = \\frac{x^2 - 9}{x - 3}$ ($x \\neq 3$) continuous at $x = 3$?",
          ),
        ],
        options: [
          opt("a", "$0$", "$0$"),
          opt("b", "$3$", "$3$"),
          opt("c", "$6$", "$6$"),
          opt("d", "अपरिभाषित", "Undefined"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "$0/0$ अनिर्धारित रूप हो, सीमा $0$ होइन।",
            en: "$0/0$ is indeterminate; factoring removes $(x-3)$.",
          },
          b: { ne: "$x + 3$ मा $x = 3$ राख्दा $6$ आउँछ।", en: "Substitute $x = 3$ into $x + 3$ to get $6$." },
          d: {
            ne: "सीमा अवस्थित रहेकाले $f(3) = 6$ तोक्दा फलन निरन्तर बन्छ।",
            en: "Defining $f(3) = 6$ removes the removable discontinuity.",
          },
        }),
        explanation: {
          ne: [p("$\\lim_{x\\to 3} \\frac{(x-3)(x+3)}{x-3} = 3 + 3 = 6$।")],
          en: [p("$\\lim_{x\\to 3} \\frac{(x-3)(x+3)}{x-3} = \\lim_{x\\to 3}(x + 3) = 6$.")],
        },
      },
    }),
  );

  // ── Unit 3: Matrix & Cramer's Rule ─────────────────────────────────────────
  await pub("optm-03-matrix", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE OptMath 03 Lesson: Determinant, Inverse Matrix & Cramer's Rule" },
    body: {
      ne: [
        p("$2\\times 2$ वर्ग म्याट्रिक्स $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ का लागि:"),
        table(
          ["अवधारणा", "सूत्र", "सर्त / टिप्पणी"],
          [
            ["डिटरमिनेन्ट $|A|$", "$|A| = ad - bc$", "$|A| = 0$ भए सिङ्गुलर (अव्युत्क्रमणीय)"],
            [
              "व्युत्क्रम $A^{-1}$",
              "$A^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$",
              "$|A| \\neq 0$ (Non-singular) अनिवार्य",
            ],
            ["म्याट्रिक्स विधि", "$X = A^{-1}B$", "समीकरण $AX = B$ को हल"],
            [
              "क्र्यामरको नियम",
              "$x = \\frac{D_x}{D},\\quad y = \\frac{D_y}{D}$",
              "$ax + by = c$ मानक रूपमा लेख्नुपर्ने",
            ],
          ],
          "म्याट्रिक्स र क्र्यामर नियम तालिका",
        ),
        callout(
          "commonMistake",
          "म्याट्रिक्स गुणन सामान्यतया क्रम-विनिमेय हुँदैन ($AB \\neq BA$), तर गुणनको व्युत्क्रम उल्टो क्रममा खुल्छ: $(AB)^{-1} = B^{-1}A^{-1}$।",
        ),
      ],
      en: [
        p(
          "For a $2\\times 2$ matrix $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, solving systems and geometry transformations relies on four exact rules:",
        ),
        table(
          ["Concept", "Formula", "Condition / Note"],
          [
            ["Determinant $|A|$", "$|A| = ad - bc$", "Singular if $|A| = 0$; non-singular if $|A| \\neq 0$"],
            [
              "Inverse $A^{-1}$",
              "$A^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$",
              "Swap leading diagonal, negate secondary diagonal",
            ],
            ["Matrix Method", "$X = A^{-1}B$", "For $AX = B$ when $|A| \\neq 0$"],
            [
              "Cramer's Rule",
              "$x = \\frac{D_x}{D},\\quad y = \\frac{D_y}{D}$",
              "Rewrite equations in $ax + by = c$ form first",
            ],
          ],
          "Matrices & Simultaneous Equations Summary",
        ),
        callout(
          "commonMistake",
          "Matrix multiplication is generally non-commutative ($AB \\neq BA$), and inverses reverse order: $(AB)^{-1} = B^{-1}A^{-1}$.",
        ),
      ],
    },
  });

  await pub("optm-03-matrix", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE OptMath 03 Example: Solving Simultaneous Equations by Cramer's Rule" },
    body: {
      ne: [
        p("क्र्यामरको नियम प्रयोग गरी हल गर्नुहोस्: $2x - y = 3$ र $3x + y = 7$"),
        step(
          1,
          "गुणक डिटरमिनेन्ट $D = \\begin{vmatrix} 2 & -1 \\\\ 3 & 1 \\end{vmatrix} = 2(1) - 3(-1) = 5 \\neq 0$।",
        ),
        step(
          2,
          "$D_x = \\begin{vmatrix} 3 & -1 \\\\ 7 & 1 \\end{vmatrix} = 3 - (-7) = 10$ र $D_y = \\begin{vmatrix} 2 & 3 \\\\ 3 & 7 \\end{vmatrix} = 14 - 9 = 5$।",
        ),
        step(3, "$x = \\frac{D_x}{D} = \\frac{10}{5} = 2$ र $y = \\frac{D_y}{D} = \\frac{5}{5} = 1$।"),
      ],
      en: [
        p("Solve using Cramer's Rule: $2x - y = 3$ and $3x + y = 7$."),
        step(
          1,
          "Coefficient determinant $D = \\begin{vmatrix} 2 & -1 \\\\ 3 & 1 \\end{vmatrix} = 2(1) - 3(-1) = 5 \\neq 0$.",
        ),
        step(
          2,
          "$D_x = \\begin{vmatrix} 3 & -1 \\\\ 7 & 1 \\end{vmatrix} = 3 + 7 = 10$ and $D_y = \\begin{vmatrix} 2 & 3 \\\\ 3 & 7 \\end{vmatrix} = 14 - 9 = 5$.",
        ),
        step(3, "Solution: $x = \\frac{10}{5} = 2$, $y = \\frac{5}{5} = 1$."),
      ],
    },
  });

  saq.push(
    await pub("optm-03-matrix", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "SEE OptMath 03 SAQ: Matrix Method Solution", marks: 4, difficulty: 2 },
      body: {
        ne: [p("म्याट्रिक्स विधिको प्रयोग गरी समीकरणहरू $3x + 2y = 8$ र $x + 4y = 6$ हल गर्नुहोस्।")],
        en: [p("Solve the linear system $3x + 2y = 8$ and $x + 4y = 6$ using the matrix method.")],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "$|A| = 12 - 2 = 10$, $A^{-1} = \\frac{1}{10}\\begin{pmatrix} 4 & -2 \\\\ -1 & 3 \\end{pmatrix}$, $X = A^{-1}B = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} \\implies x=2, y=1$।",
            ),
          ],
          en: [
            p(
              "$|A| = 10$, $A^{-1} = \\frac{1}{10}\\begin{pmatrix} 4 & -2 \\\\ -1 & 3 \\end{pmatrix}$, and $X = A^{-1}\\begin{pmatrix} 8 \\\\ 6 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$, so $x = 2, y = 1$.",
            ),
          ],
        },
        scheme: [
          schemeStep(1, "$AX = B$ रूप र डिटरमिनेन्ट $|A| = 10$ गणना", "Form $AX = B$ and find $|A| = 10$"),
          schemeStep(
            1,
            "सही व्युत्क्रम $A^{-1} = \\frac{1}{10}\\begin{pmatrix} 4 & -2 \\\\ -1 & 3 \\end{pmatrix}$",
            "Compute inverse matrix $A^{-1}$ correctly",
          ),
          schemeStep(
            2,
            "म्याट्रिक्स गुणन $X = A^{-1}B$ बाट $x=2, y=1$",
            "Multiply $A^{-1}B$ cleanly to get $x = 2, y = 1$",
          ),
        ],
      },
    }),
  );

  // ── Unit 4: Coordinate Geometry ────────────────────────────────────────────
  await pub("optm-04-coordinate-geometry", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE OptMath 04 Lesson: Angle Between Lines, Pair of Lines & Circles" },
    body: {
      ne: [
        list([
          "**दुई रेखाबिचको कोण:** $\\tan\\theta = \\pm \\frac{m_1 - m_2}{1 + m_1 m_2}$ (समानान्तर: $m_1 = m_2$, लम्ब: $m_1 m_2 = -1$)।",
          "**समघातीय जोडी रेखा ($ax^2 + 2hxy + by^2 = 0$):** बिचको कोण $\\tan\\theta = \\pm \\frac{2\\sqrt{h^2 - ab}}{a + b}$। लम्ब हुने सर्त: **$a + b = 0$**; संपाती (Coincident): **$h^2 = ab$**।",
          "**वृत्तको समीकरण:** केन्द्र $(h, k)$ र अर्धव्यास $r$ भए $(x-h)^2 + (y-k)^2 = r^2$; सामान्य रूप $x^2 + y^2 + 2gx + 2fy + c = 0$ मा केन्द्र $(-g, -f)$ र $r = \\sqrt{g^2 + f^2 - c}$।",
        ]),
      ],
      en: [
        list([
          "**Angle between lines:** $\\tan\\theta = \\pm \\frac{m_1 - m_2}{1 + m_1 m_2}$ ($m_1 = m_2$ parallel; $m_1 m_2 = -1$ perpendicular).",
          "**Pair of lines through origin ($ax^2 + 2hxy + by^2 = 0$):** $\\tan\\theta = \\pm \\frac{2\\sqrt{h^2 - ab}}{a + b}$. Lines are perpendicular iff **$a + b = 0$** and coincident iff **$h^2 = ab$**.",
          "**Equation of a Circle:** $(x-h)^2 + (y-k)^2 = r^2$; general form $x^2 + y^2 + 2gx + 2fy + c = 0$ has centre $(-g, -f)$ and radius $\\sqrt{g^2 + f^2 - c}$.",
        ]),
      ],
    },
  });

  mcq.push(
    await pub("optm-04-coordinate-geometry", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE OptMath 04 MCQ: Perpendicular Pair of Straight Lines", marks: 1, difficulty: 1 },
      body: {
        ne: [
          p("समीकरण $ax^2 + 2hxy + by^2 = 0$ ले जनाउने दुई सरल रेखाहरू परस्पर लम्ब (Perpendicular) हुने सर्त के हो ?"),
        ],
        en: [
          p(
            "What is the condition for the pair of lines $ax^2 + 2hxy + by^2 = 0$ to be perpendicular to each other?",
          ),
        ],
        options: [
          opt("a", "$a - b = 0$", "$a - b = 0$"),
          opt("b", "$a + b = 0$", "$a + b = 0$"),
          opt("c", "$h^2 - ab = 0$", "$h^2 - ab = 0$"),
          opt("d", "$a + h + b = 0$", "$a + h + b = 0$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "$a - b = 0$ ले लम्बता दिँदैन।", en: "$a - b = 0$ does not make $\\tan\\theta$ undefined." },
          c: {
            ne: "$h^2 = ab$ संपाती (Coincident) वा समानान्तर रेखाको सर्त हो।",
            en: "$h^2 = ab$ means coincident lines ($\\theta = 0^\\circ$).",
          },
          d: { ne: "कुनै मानक ज्यामितीय सर्त होइन।", en: "Not a valid geometric condition." },
        }),
        explanation: {
          ne: [
            p("$\\tan 90^\\circ$ अपरिभाषित हुन हर $a + b = 0$ हुनुपर्छ (अर्थात् $m_1 m_2 = \\frac{a}{b} = -1$)।"),
          ],
          en: [p("Since $m_1 m_2 = \\frac{a}{b}$, perpendicularity $m_1 m_2 = -1$ gives $a + b = 0$.")],
        },
      },
    }),
  );

  // ── Unit 5: Trigonometry ───────────────────────────────────────────────────
  await pub("optm-05-trigonometry", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE OptMath 05 Lesson: Multiple, Sub-Multiple & Transformation Formulas" },
    body: {
      ne: [
        table(
          ["सूत्र वर्ग", "प्रमुख सर्वसमिकाहरू"],
          [
            [
              "द्विगुणित कोण ($2A$)",
              "$\\sin 2A = 2\\sin A\\cos A = \\frac{2\\tan A}{1+\\tan^2 A}$, $\\cos 2A = 1 - 2\\sin^2 A = 2\\cos^2 A - 1$",
            ],
            ["त्रिगुणित कोण ($3A$)", "$\\sin 3A = 3\\sin A - 4\\sin^3 A$, $\\cos 3A = 4\\cos^3 A - 3\\cos A$"],
            [
              "योग $\\leftrightarrow$ गुणन",
              "$\\sin C + \\sin D = 2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}$, $\\cos C + \\cos D = 2\\cos\\frac{C+D}{2}\\cos\\frac{C-D}{2}$",
            ],
          ],
        ),
        callout(
          "tip",
          "$\\cos 2A$ बाट निस्कने गोल्डन सूत्र: $1 - \\cos 2A = 2\\sin^2 A$ र $1 + \\cos 2A = 2\\cos^2 A$ (अर्ध-कोणका लागि $A$ लाई $A/2$ राख्नुहोस्)।",
        ),
      ],
      en: [
        table(
          ["Family", "Core Identities"],
          [
            [
              "Double Angles ($2A$)",
              "$\\sin 2A = 2\\sin A\\cos A$, $\\cos 2A = 1 - 2\\sin^2 A = 2\\cos^2 A - 1 = \\frac{1-\\tan^2 A}{1+\\tan^2 A}$",
            ],
            [
              "Triple Angles ($3A$)",
              "$\\sin 3A = 3\\sin A - 4\\sin^3 A$, $\\cos 3A = 4\\cos^3 A - 3\\cos A$",
            ],
            [
              "Sum to Product",
              "$\\sin C + \\sin D = 2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}$, $\\cos C - \\cos D = 2\\sin\\frac{C+D}{2}\\sin\\frac{D-C}{2}$",
            ],
          ],
        ),
        callout(
          "tip",
          "Power-reduction identities $1 - \\cos\\theta = 2\\sin^2(\\theta/2)$ and $1 + \\cos\\theta = 2\\cos^2(\\theta/2)$ simplify most SEE identity proofs quickly.",
        ),
      ],
    },
  });

  mcq.push(
    await pub("optm-05-trigonometry", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE OptMath 05 MCQ: Half-Angle Exact Value sin 15", marks: 1, difficulty: 2 },
      body: {
        ne: [
          p(
            "सूत्र $1 - \\cos 2A = 2\\sin^2 A$ वा $\\sin(45^\\circ - 30^\\circ)$ बाट $\\sin 15^\\circ$ को यथार्थ मान कति हुन्छ ?",
          ),
        ],
        en: [p("What is the exact value of $\\sin 15^\\circ$?")],
        options: [
          opt("a", "$\\frac{\\sqrt{3} - 1}{2\\sqrt{2}}$", "$\\frac{\\sqrt{3} - 1}{2\\sqrt{2}}$"),
          opt("b", "$\\frac{\\sqrt{3} + 1}{2\\sqrt{2}}$", "$\\frac{\\sqrt{3} + 1}{2\\sqrt{2}}$"),
          opt("c", "$\\frac{1}{2}$", "$\\frac{1}{2}$"),
          opt("d", "$\\frac{\\sqrt{3} - 1}{2}$", "$\\frac{\\sqrt{3} - 1}{2}$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "$\\frac{\\sqrt{3}+1}{2\\sqrt{2}}$ भनेको $\\cos 15^\\circ$ वा $\\sin 75^\\circ$ हो।",
            en: "That equals $\\cos 15^\\circ$ (or $\\sin 75^\\circ$).",
          },
          c: { ne: "$\\frac{1}{2} = \\sin 30^\\circ$ हो।", en: "$\\frac{1}{2} = \\sin 30^\\circ$." },
          d: { ne: "हरमा $\\sqrt{2}$ छुटेको छ।", en: "Missing $\\sqrt{2}$ factor in the denominator." },
        }),
        explanation: {
          ne: [
            p(
              "$\\sin(45^\\circ - 30^\\circ) = \\frac{1}{\\sqrt{2}}\\cdot\\frac{\\sqrt{3}}{2} - \\frac{1}{\\sqrt{2}}\\cdot\\frac{1}{2} = \\frac{\\sqrt{3}-1}{2\\sqrt{2}}$।",
            ),
          ],
          en: [
            p(
              "$\\sin(45^\\circ - 30^\\circ) = \\sin 45^\\circ\\cos 30^\\circ - \\cos 45^\\circ\\sin 30^\\circ = \\frac{\\sqrt{3}-1}{2\\sqrt{2}}$.",
            ),
          ],
        },
      },
    }),
  );

  // ── Unit 6: Vectors ────────────────────────────────────────────────────────
  await pub("optm-06-vectors", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE OptMath 06 Lesson: Scalar Dot Product & Vector Geometry Proofs" },
    body: {
      ne: [
        p(
          "दुई भेक्टर $\\vec{a} = x_1\\vec{i} + y_1\\vec{j}$ र $\\vec{b} = x_2\\vec{i} + y_2\\vec{j}$ को अदिश गुणनफल (Dot Product):",
        ),
        m("\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = x_1 x_2 + y_1 y_2"),
        list([
          "**लम्ब भेक्टर:** शून्यतर भेक्टरहरू $\\vec{a} \\perp \\vec{b} \\iff \\vec{a}\\cdot\\vec{b} = 0$।",
          "**सेक्सन सूत्र:** $m:n$ आन्तरिक विभाजनमा $\\vec{p} = \\frac{m\\vec{b} + n\\vec{a}}{m + n}$; मध्यबिन्दु $\\vec{m} = \\frac{\\vec{a} + \\vec{b}}{2}$।",
        ]),
      ],
      en: [
        p(
          "The scalar (dot) product of vectors $\\vec{a} = x_1\\vec{i} + y_1\\vec{j}$ and $\\vec{b} = x_2\\vec{i} + y_2\\vec{j}$ is:",
        ),
        m("\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = x_1 x_2 + y_1 y_2"),
        list([
          "**Perpendicularity:** Two non-zero vectors are orthogonal iff $\\vec{a}\\cdot\\vec{b} = 0$.",
          "**Section & Midpoint Vectors:** Internal ratio $m:n$ has position vector $\\frac{m\\vec{b} + n\\vec{a}}{m + n}$; midpoint vector is $\\frac{\\vec{a} + \\vec{b}}{2}$.",
        ]),
      ],
    },
  });

  await pub("optm-06-vectors", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "SEE OptMath 06 Numeric: Orthogonal Vectors Constant k", marks: 2, difficulty: 2 },
    body: {
      ne: [
        p(
          "यदि भेक्टर $\\vec{a} = 3\\vec{i} + 4\\vec{j}$ र $\\vec{b} = k\\vec{i} - 6\\vec{j}$ परस्पर लम्ब छन् भने $k$ को मान कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If vectors $\\vec{a} = 3\\vec{i} + 4\\vec{j}$ and $\\vec{b} = k\\vec{i} - 6\\vec{j}$ are perpendicular, find $k$.",
        ),
      ],
    },
    answer: {
      type: "numeric",
      value: 8,
      tolerance: 0.01,
      explanation: {
        ne: [p("$\\vec{a}\\cdot\\vec{b} = 3k + 4(-6) = 0 \\implies 3k = 24 \\implies k = 8$।")],
        en: [p("Perpendicular means $\\vec{a}\\cdot\\vec{b} = 3k - 24 = 0 \\implies k = 8$.")],
      },
    },
  });

  // ── Unit 7: Transformation ─────────────────────────────────────────────────
  await pub("optm-07-transformation", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE OptMath 07 Lesson: Matrix Transformations & Composite Mappings" },
    body: {
      ne: [
        table(
          ["रूपान्तरण", "बिन्दु नियम $(x, y) \\to$", "$2\\times 2$ म्याट्रिक्स"],
          [
            ["$x$-अक्षमा परावर्तन", "$(x, -y)$", "$\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$"],
            ["$y$-अक्षमा परावर्तन", "$(-x, y)$", "$\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$"],
            [
              "$y = x$ र $y = -x$ परावर्तन",
              "$(y, x)$ र $(-y, -x)$",
              "$\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix},\\; \\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$",
            ],
            [
              "$+90^\\circ$ (वामावर्त) परिक्रमण",
              "$(-y, x)$",
              "$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$",
            ],
            [
              "$180^\\circ$ परिक्रमण (उद्गम)",
              "$(-x, -y)$",
              "$\\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$",
            ],
          ],
          "मानक रूपान्तरण म्याट्रिक्सहरू",
        ),
        callout(
          "commonMistake",
          "संयुक्त रूपान्तरण $T_2 \\circ T_1$ मा पहिले $T_1$ र त्यसपछि $T_2$ लागू हुन्छ — म्याट्रिक्स गुणन गर्दा दायाँबाट बायाँ ($M_2 \\cdot M_1$) क्रममा राख्नुहोस्।",
        ),
      ],
      en: [
        table(
          ["Transformation (About Origin)", "Coordinate Rule", "$2\\times 2$ Matrix"],
          [
            ["Reflection in $x$-axis", "$(x, -y)$", "$\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$"],
            ["Reflection in $y$-axis", "$(-x, y)$", "$\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$"],
            [
              "Reflection in $y = x$ / $y = -x$",
              "$(y, x)$ / $(-y, -x)$",
              "$\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ / $\\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$",
            ],
            [
              "Rotation $+90^\\circ$ anticlockwise",
              "$(-y, x)$",
              "$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$",
            ],
            ["Rotation $180^\\circ$", "$(-x, -y)$", "$\\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$"],
          ],
          "2x2 Transformation Matrices",
        ),
        callout(
          "commonMistake",
          "For transformation $T_1$ followed by $T_2$, the combined matrix is $M = M_2 \\cdot M_1$ (left-multiply column coordinates $\\begin{pmatrix} x \\\\ y \\end{pmatrix}$).",
        ),
      ],
    },
  });

  laq.push(
    await pub("optm-07-transformation", "practice", {
      kind: "question",
      questionType: "written_laq",
      meta: { title: "SEE OptMath 07 LAQ: Combined Transformation Matrix", marks: 4, difficulty: 3 },
      body: {
        ne: [
          p(
            "शीर्षबिन्दुहरू $A(2,1), B(4,1), C(3,4)$ भएको त्रिभुजलाई पहिले $y$-अक्षमा परावर्तन गरी त्यसपछि उद्गम बिन्दुको परितः $+90^\\circ$ ले परिक्रमण गर्दा आउने संयुक्त रूपान्तरण म्याट्रिक्स र नयाँ शीर्षबिन्दुहरू पत्ता लगाउनुहोस्।",
          ),
        ],
        en: [
          p(
            "Triangle $ABC$ with $A(2,1), B(4,1), C(3,4)$ undergoes reflection in the $y$-axis followed by $+90^\\circ$ anticlockwise rotation about the origin. Find the single combined transformation matrix and the final coordinates $A', B', C'$.",
          ),
        ],
      },
      answer: {
        type: "written_laq",
        modelAnswer: {
          ne: [
            p(
              "$M = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$। नयाँ शीर्षबिन्दु: $A'(-1,-2), B'(-1,-4), C'(-4,-3)$।",
            ),
          ],
          en: [
            p(
              "Combined matrix $M = R_{90} \\cdot R_y = \\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$ (reflection in $y=-x$). Image vertices: $A'(-1,-2)$, $B'(-1,-4)$, $C'(-4,-3)$.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "दुवै अलग म्याट्रिक्स $R_y$ र $R_{90}$ सही लेख्नु",
            "Write matrices for $y$-axis reflection and $+90^\\circ$ rotation",
          ),
          schemeStep(
            1,
            "म्याट्रिक्स गुणन $M = R_{90}\\cdot R_y = \\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$",
            "Multiply in right-to-left order to get $\\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$",
          ),
          schemeStep(
            2,
            "सबै तीन नयाँ शीर्षबिन्दु $A'(-1,-2), B'(-1,-4), C'(-4,-3)$",
            "Compute all three image vertices accurately",
          ),
        ],
      },
    }),
  );

  // ── Unit 8: Statistics (Dispersion) ────────────────────────────────────────
  await pub("optm-08-statistics", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE OptMath 08 Lesson: Quartile Deviation, Standard Deviation & CV" },
    body: {
      ne: [
        table(
          ["प्रकीर्णन मापन", "सूत्र", "गुणक (Coefficient)"],
          [
            ["चतुर्थांश विचलन ($QD$)", "$\\frac{Q_3 - Q_1}{2}$", "$\\frac{Q_3 - Q_1}{Q_3 + Q_1}$"],
            ["मध्यक विचलन ($MD$)", "$\\frac{\\sum f|X - \\bar{X}|}{N}$", "$\\frac{MD}{\\bar{X}}$"],
            [
              "मानक विचलन ($\\sigma$)",
              "$\\sqrt{\\frac{\\sum f(X - \\bar{X})^2}{N}}$",
              "$CV = \\frac{\\sigma}{\\bar{X}} \\times 100\\%$",
            ],
          ],
          "प्रकीर्णनका मुख्य मापनहरू",
        ),
        callout(
          "tip",
          "दुई डेटा समूह तुलना गर्दा जसको विचलन गुणक ($CV$) कम हुन्छ, त्यो समूह बढी एकरूप र स्थिर (More consistent) मानिन्छ।",
        ),
      ],
      en: [
        table(
          ["Dispersion Measure", "Formula", "Relative Coefficient"],
          [
            ["Quartile Deviation ($QD$)", "$\\frac{Q_3 - Q_1}{2}$", "$\\frac{Q_3 - Q_1}{Q_3 + Q_1}$"],
            ["Mean Deviation ($MD$)", "$\\frac{\\sum f|X - \\bar{X}|}{N}$", "$\\frac{MD}{\\bar{X}}$"],
            [
              "Standard Deviation ($\\sigma$)",
              "$\\sqrt{\\frac{\\sum f(X - \\bar{X})^2}{N}}$",
              "$CV = \\frac{\\sigma}{\\bar{X}} \\times 100\\%$",
            ],
          ],
          "SEE Statistics Measures of Dispersion",
        ),
        callout(
          "tip",
          "Lower Coefficient of Variation ($CV$) indicates higher consistency/uniformity across observations.",
        ),
      ],
    },
  });

  mcq.push(
    await pub("optm-08-statistics", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE OptMath 08 MCQ: Interpreting Coefficient of Variation", marks: 1, difficulty: 1 },
      body: {
        ne: [
          p(
            "क्रिकेटर $A$ को रनहरूको $CV = 18\\%$ र क्रिकेटर $B$ को $CV = 31\\%$ छ भने कुन खेलाडीको प्रदर्शन बढी स्थिर (Consistent) छ ?",
          ),
        ],
        en: [
          p(
            "Batsman $A$ has a Coefficient of Variation ($CV$) of $18\\%$ while Batsman $B$ has $CV = 31\\%$. Who is more consistent?",
          ),
        ],
        options: [
          opt(
            "a",
            "खेलाडी $A$ (कम $CV$ ले कम प्रकीर्णन जनाउँछ)",
            "Batsman $A$ (lower $CV$ means greater consistency)",
          ),
          opt("b", "खेलाडी $B$ (बढी $CV$ राम्रो हुन्छ)", "Batsman $B$ (higher $CV$ means better consistency)"),
          opt("c", "दुवै समान स्थिर छन्", "Both have identical consistency"),
          opt("d", "निर्णय गर्न असम्भव छ", "Cannot be determined from $CV$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "बढी $CV$ ले स्कोरमा धेरै उतारचढाव (अस्थिरता) देखाउँछ।",
            en: "Higher $CV$ means wider relative variability.",
          },
          c: { ne: "तिनीहरूको $CV$ फरक छन्।", en: "Their $CV$ percentages differ significantly." },
          d: { ne: "स्थिरता मापनको मानक सूत्र नै $CV$ हो।", en: "$CV$ directly measures relative consistency." },
        }),
        explanation: {
          ne: [p("जति कम $CV$ हुन्छ, औसत वरिपरि डेटा त्यति नै स्थिर रहन्छ।")],
          en: [
            p("A smaller Coefficient of Variation indicates less relative spread and higher consistency."),
          ],
        },
      },
    }),
  );

  return { mockItemIds: { mcq, saq, laq } };
}

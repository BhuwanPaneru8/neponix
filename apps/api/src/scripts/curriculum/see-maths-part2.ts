import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  h,
  list,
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

export async function seedSeeMathsPart2(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<MathsSeedOutput> {
  const n = (code: string) => {
    const id = nodes.get(code);
    if (!id) throw new Error(`Missing maths node: ${code}`);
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

  // ── Ch 8: Algebraic Fractions ──────────────────────────────────────────────
  await pub("math-08-algebraic-fractions", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 08 Lesson: Simplifying Rational & Cyclic Expressions" },
    body: {
      ne: [
        p(
          "बीजीय भिन्न सरल गर्दा पहिले हर (Denominator) खण्डीकरण गरी ल.स. (LCM) पत्ता लगाउनुपर्छ। चक्रीय क्रम (Cyclic order: $a-b, b-c, c-a$) भएका भिन्नमा चिह्न परिवर्तनको नियम उपयोगी हुन्छ।",
        ),
        callout(
          "keyPoint",
          "$b - a = -(a - b)$, $c - b = -(b - c)$, $a - c = -(c - a)$ प्रयोग गरी हर एकै रूपको बनाइन्छ।",
        ),
        h("प्रमुख बीजीय सूत्रहरू"),
        list([
          "$a^2 - b^2 = (a - b)(a + b)$",
          "$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ र $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
          "$a^4 + a^2 b^2 + b^4 = (a^2 + ab + b^2)(a^2 - ab + b^2)$",
        ]),
      ],
      en: [
        p(
          "To simplify algebraic fractions, factorise denominators completely before taking the LCM. For cyclic fractions involving $a-b, b-c, c-a$, sign flipping aligns denominators cleanly.",
        ),
        callout(
          "keyPoint",
          "Use $b - a = -(a - b)$ carefully so every denominator shares the same cyclic factor order: $(a-b)(b-c)(c-a)$.",
        ),
        h("Essential Factorisation Identities"),
        list([
          "$a^2 - b^2 = (a - b)(a + b)$",
          "$a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$",
          "$a^4 + a^2 b^2 + b^4 = (a^2 + ab + b^2)(a^2 - ab + b^2)$",
        ]),
      ],
    },
  });

  saq.push(
    await pub("math-08-algebraic-fractions", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "SEE Math 08 SAQ: Rational Difference Simplification", marks: 2, difficulty: 2 },
      body: {
        ne: [p("सरल गर्नुहोस्: $\\frac{x+y}{x-y} - \\frac{x-y}{x+y}$")],
        en: [p("Simplify: $\\frac{x+y}{x-y} - \\frac{x-y}{x+y}$")],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [p("$\\frac{(x+y)^2 - (x-y)^2}{(x-y)(x+y)} = \\frac{4xy}{x^2 - y^2}$")],
          en: [p("$\\frac{(x+y)^2 - (x-y)^2}{x^2 - y^2} = \\frac{4xy}{x^2 - y^2}$")],
        },
        scheme: [
          schemeStep(
            1,
            "सही ल.स. $(x-y)(x+y)$ लिएर अंश विस्तार",
            "Take LCM $(x-y)(x+y)$ and expand $(x+y)^2 - (x-y)^2$",
          ),
          schemeStep(
            1,
            "अन्तिम उत्तर $\\frac{4xy}{x^2 - y^2}$",
            "Simplify numerator to obtain $\\frac{4xy}{x^2 - y^2}$",
          ),
        ],
      },
    }),
  );

  // ── Ch 9: Indices & Exponential Equations ──────────────────────────────────
  await pub("math-09-indices", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 09 Lesson: Laws of Indices & Exponential Equations" },
    body: {
      ne: [
        p(
          "घाताङ्क समीकरण हल गर्दा $a^x = a^y \\implies x = y$ ($a > 0, a \\neq 1$) र $4^x + \\frac{1}{4^x}$ प्रकारका समीकरणमा $a^x = y$ मानी वर्ग समीकरण बनाइन्छ।",
        ),
        table(
          ["नियम", "सूत्र"],
          [
            ["गुणन र भाग नियम", "$a^m \\times a^n = a^{m+n},\\quad \\frac{a^m}{a^n} = a^{m-n}$"],
            ["शून्य र ऋणात्मक घाताङ्क", "$a^0 = 1\\;(a\\neq 0),\\quad a^{-n} = \\frac{1}{a^n}$"],
            ["मिश्रित र करणी रूप", "$(a^m)^n = a^{mn},\\quad \\sqrt[n]{a^m} = a^{m/n}$"],
          ],
        ),
      ],
      en: [
        p(
          "To solve exponential equations, equate exponents once bases match ($a^x = a^y \\implies x = y$ for $a > 0, a \\neq 1$), or substitute $y = a^x$ to form a quadratic equation.",
        ),
        table(
          ["Law", "Identity"],
          [
            ["Product & Quotient", "$a^m \\cdot a^n = a^{m+n},\\quad \\frac{a^m}{a^n} = a^{m-n}$"],
            ["Zero & Negative", "$a^0 = 1\\;(a\\neq 0),\\quad a^{-n} = \\frac{1}{a^n}$"],
            ["Power & Root", "$(a^m)^n = a^{mn},\\quad \\sqrt[n]{a^m} = a^{m/n}$"],
          ],
        ),
      ],
    },
  });

  await pub("math-09-indices", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 09 Example: Solving Reciprocal Exponential Equation" },
    body: {
      ne: [
        p("हल गर्नुहोस्: $4^x + \\frac{1}{4^x} = 16\\frac{1}{16}$"),
        step(1, "मानौँ $4^x = a$, तब $a + \\frac{1}{a} = \\frac{257}{16} \\implies 16a^2 - 257a + 16 = 0$।"),
        step(2, "खण्डीकरण गर्दा $(16a - 1)(a - 16) = 0 \\implies a = 16$ वा $a = \\frac{1}{16}$।"),
        step(3, "$4^x = 4^2 \\implies x = 2$, तथा $4^x = 4^{-2} \\implies x = -2$। तसर्थ $x = \\pm 2$।"),
      ],
      en: [
        p("Solve: $4^x + \\frac{1}{4^x} = 16\\frac{1}{16}$"),
        step(1, "Let $a = 4^x$: $a + \\frac{1}{a} = \\frac{257}{16} \\implies 16a^2 - 257a + 16 = 0$."),
        step(2, "Factor: $(16a - 1)(a - 16) = 0 \\implies a = 16$ or $a = \\frac{1}{16}$."),
        step(
          3,
          "Convert back: $4^x = 4^2 \\implies x = 2$, or $4^x = 4^{-2} \\implies x = -2$. Thus $x = \\pm 2$.",
        ),
      ],
    },
  });

  saq.push(
    await pub("math-09-indices", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "SEE Math 09 SAQ: Exponential Equation Solution", marks: 3, difficulty: 3 },
      body: {
        ne: [p("हल गर्नुहोस्: $4^x + \\frac{1}{4^x} = 16\\frac{1}{16}$")],
        en: [p("Solve for $x$: $4^x + \\frac{1}{4^x} = 16\\frac{1}{16}$")],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [p("$4^x = a$ राख्दा $(16a - 1)(a - 16) = 0$ हुन्छ, जसबाट $x = 2, -2$ आउँछ।")],
          en: [p("Setting $a = 4^x$ yields $(16a - 1)(a - 16) = 0$, giving $x = 2$ and $x = -2$.")],
        },
        scheme: [
          schemeStep(
            1,
            "$a = 4^x$ मानी $16a^2 - 257a + 16 = 0$ बनाउनु",
            "Substitute $a = 4^x$ to form $16a^2 - 257a + 16 = 0$",
          ),
          schemeStep(1, "$a = 16$ र $a = \\frac{1}{16}$ निकाल्नु", "Find $a = 16$ and $a = \\frac{1}{16}$"),
          schemeStep(1, "$x = 2$ र $x = -2$ दुवै मान दिनु", "Conclude both solutions $x = 2, -2$"),
        ],
      },
    }),
  );

  // ── Ch 10: Triangles & Quadrilaterals (Area Theorems) ──────────────────────
  await pub("math-10-triangles-quads", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 10 Lesson: Area Theorems on Same Base & Parallels" },
    body: {
      ne: [
        p(
          "एसईई ज्यामिति (प्रश्न नं. ११) मा एउटै आधार र उही समानान्तर रेखाहरूबिच बनेका समानान्तर चतुर्भुज र त्रिभुजका क्षेत्रफलसम्बन्धी साध्य र प्रयोग सोधिन्छन्:",
        ),
        list([
          "साध्य १: एउटै आधार र उही समानान्तर रेखाहरूबिच बनेका समानान्तर चतुर्भुजहरूको क्षेत्रफल बराबर हुन्छ।",
          "साध्य २: एउटै आधार र उही समानान्तर रेखाहरूबिच बनेको त्रिभुजको क्षेत्रफल समानान्तर चतुर्भुजको क्षेत्रफलको आधा हुन्छ।",
          "साध्य ३: एउटै आधार र उही समानान्तर रेखाहरूबिच बनेका त्रिभुजहरूको क्षेत्रफल बराबर हुन्छ।",
        ]),
        callout(
          "tip",
          "चतुर्भुज $ABCD$ मा $AC \\parallel DE$ दिइएमा $\\triangle ADC = \\triangle AEC$ देखाई दुवैतर्फ $\\triangle ABC$ जोड्दा $\\text{क्षे.}\\square ABCD = \\text{क्षे.}\\triangle ABE$ प्रमाणित हुन्छ।",
        ),
      ],
      en: [
        p(
          "SEE Question 11 focuses on theoretical proofs relating areas of parallelograms and triangles standing on the same base and between the same parallel lines:",
        ),
        list([
          "Theorem 1: Parallelograms on the same base and between the same parallels are equal in area.",
          "Theorem 2: A triangle on the same base and between the same parallels has half the area of the parallelogram.",
          "Theorem 3: Triangles standing on the same base and between the same parallels are equal in area.",
        ]),
        callout(
          "tip",
          "In quadrilateral $ABCD$ with $AC \\parallel DE$, prove $\\text{Area}(\\triangle ADC) = \\text{Area}(\\triangle AEC)$ and add $\\triangle ABC$ to both sides to show $\\text{Area}(\\square ABCD) = \\text{Area}(\\triangle ABE)$.",
        ),
      ],
    },
  });

  mcq.push(
    await pub("math-10-triangles-quads", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Math 10 MCQ: Triangle vs Parallelogram Area", marks: 1, difficulty: 1 },
      body: {
        ne: [
          p(
            "एउटै आधार र उही समानान्तर रेखाहरूबिच बनेको त्रिभुजको क्षेत्रफल सोही आधारमा बनेको समानान्तर चतुर्भुजको क्षेत्रफलसँग कस्तो सम्बन्ध राख्छ ?",
          ),
        ],
        en: [
          p(
            "What is the area of a triangle compared to a parallelogram standing on the same base and between the same parallel lines?",
          ),
        ],
        options: [
          opt("a", "बराबर", "Equal"),
          opt("b", "आधा", "Half"),
          opt("c", "दोब्बर", "Double"),
          opt("d", "एक चौथाइ", "One-fourth"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "दोस्रो समानान्तर चतुर्भुज वा त्रिभुजसँग मात्र क्षेत्रफल बराबर हुन्छ।",
            en: "Areas are equal only when comparing two parallelograms or two triangles.",
          },
          c: {
            ne: "समानान्तर चतुर्भुज त्रिभुजको दोब्बर हुन्छ, उल्टो होइन।",
            en: "The parallelogram is double the triangle, not vice versa.",
          },
          d: { ne: "आधा ($\\frac{1}{2}$) हुन्छ।", en: "The ratio is $1:2$, not $1:4$." },
        }),
        explanation: {
          ne: [p("$\\text{Area}(\\triangle) = \\frac{1}{2} \\text{Area}(\\parallel\\text{gm})$।")],
          en: [p("$\\text{Area}(\\triangle) = \\frac{1}{2} \\times \\text{Area}(\\text{parallelogram})$.")],
        },
      },
    }),
  );

  // ── Ch 11: Construction ────────────────────────────────────────────────────
  await pub("math-11-construction", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 11 Lesson: Constructing Equal-Area Triangles & Quadrilaterals" },
    body: {
      ne: [
        p(
          "एसईई प्रश्न नं. १३ मा कम्पास र स्केलको प्रयोग गरी दिइएको चतुर्भुज बराबर क्षेत्रफल भएको त्रिभुज (वा समानान्तर चतुर्भुज बराबर त्रिभुज) रचना गर्ने ४ अङ्कको प्रश्न सोधिन्छ।",
        ),
        h("चतुर्भुज $ABCD$ बराबर त्रिभुज रचना गर्ने चरणहरू"),
        list(
          [
            "दिएको नापअनुसार चतुर्भुज $ABCD$ बनाउनुहोस्।",
            "विकर्ण $BD$ (वा $AC$) जोड्नुहोस् र आधार भुजा लम्ब्याउनुहोस्।",
            "बिन्दु $C$ (वा $D$) बाट विकर्णसँग समानान्तर रेखा खिच्नुहोस् जसले बढाइएको आधारलाई $M$ मा काट्छ।",
            "बिन्दु $D$ र $M$ जोड्दा बनेको $\\triangle ADM$ को क्षेत्रफल $\\square ABCD$ सँग बराबर हुन्छ किनकि $\\triangle BDC = \\triangle BDM$ (एउटै आधार $BD$ र $BD \\parallel CM$)।",
          ],
          true,
        ),
      ],
      en: [
        p(
          "SEE Question 13 (4 marks) tests compass-and-straightedge constructions of triangles equal in area to a given quadrilateral or parallelogram.",
        ),
        h("Steps to Construct $\\triangle ADM$ Equal in Area to Quadrilateral $ABCD$"),
        list(
          [
            "Construct quadrilateral $ABCD$ accurately with the given sides and angles.",
            "Join diagonal $BD$ and produce base $AB$ (or $AD$) outward.",
            "Draw a line through vertex $C$ parallel to diagonal $BD$ intersecting the extended base at $M$.",
            "Join $D$ to $M$. Because $BD \\parallel CM$, $\\triangle BDC$ and $\\triangle BDM$ share the same base $BD$ between parallels, so $\\text{Area}(\\triangle ADM) = \\text{Area}(\\square ABCD)$.",
          ],
          true,
        ),
      ],
    },
  });

  saq.push(
    await pub("math-11-construction", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "SEE Math 11 SAQ: Justification in Construction", marks: 2, difficulty: 2 },
      body: {
        ne: [
          p(
            "चतुर्भुज $ABCD$ बराबर क्षेत्रफल भएको $\\triangle ADM$ रचना गर्दा $BD \\parallel MC$ किन बनाइन्छ ? ज्यामितीय कारण दिनुहोस्।",
          ),
        ],
        en: [
          p(
            "When constructing $\\triangle ADM$ equal in area to quadrilateral $ABCD$, why is line $MC$ drawn parallel to diagonal $BD$? Give the geometric reason.",
          ),
        ],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "$BD \\parallel MC$ हुँदा एउटै आधार $BD$ मा बनेका $\\triangle BDC$ र $\\triangle BDM$ को क्षेत्रफल बराबर हुन्छ, जसले दुवैमा $\\triangle ABD$ जोड्दा $\\square ABCD = \\triangle ADM$ सिद्ध हुन्छ।",
            ),
          ],
          en: [
            p(
              "Drawing $BD \\parallel MC$ puts $\\triangle BDC$ and $\\triangle BDM$ on the same base $BD$ between parallel lines, giving equal areas so $\\square ABCD = \\triangle ADM$.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "$BD \\parallel MC$ बाट $\\triangle BDC = \\triangle BDM$ उल्लेख",
            "State $\\text{Area}(\\triangle BDC) = \\text{Area}(\\triangle BDM)$ using $BD \\parallel MC$",
          ),
          schemeStep(
            1,
            "$\\triangle ABD$ जोड्दा $\\square ABCD = \\triangle ADM$ प्रमाण",
            "Add $\\triangle ABD$ to conclude $\\square ABCD = \\triangle ADM$",
          ),
        ],
      },
    }),
  );

  // ── Ch 12: Circles ─────────────────────────────────────────────────────────
  await pub("math-12-circles", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 12 Lesson: Circle Angle Theorems & Cyclic Quadrilaterals" },
    body: {
      ne: [
        p("वृत्त (एसईई प्रश्न नं. १२) बाट केन्द्री कोण, परिधि कोण, चक्रीय चतुर्भुज र प्रयोगात्मक प्रमाण सोधिन्छन्।"),
        list([
          "**केन्द्री र परिधि कोण:** एउटै चापमा आधारित केन्द्री कोण परिधि कोणको दोब्बर हुन्छ: $\\angle AOB = 2\\angle ACB$।",
          "**अर्धवृत्तमा बनेको कोण:** अर्धवृत्तमा बनेको परिधि कोण समकोण ($90^\\circ$) हुन्छ।",
          "**चक्रीय चतुर्भुज (Cyclic Quadrilateral):** सम्मुख कोणहरूको योगफल $180^\\circ$ हुन्छ ($\\angle P + \\angle R = 180^\\circ$) र बाहिरी कोण सम्मुख भित्री कोणसँग बराबर हुन्छ।",
        ]),
        callout(
          "tip",
          "प्रयोगात्मक प्रमाणका लागि कम्तीमा $3\\text{ cm}$ अर्धव्यास भएका २ वटा अलग-अलग नापका वृत्तहरू सफा बनाउनु अनिवार्य हुन्छ।",
        ),
      ],
      en: [
        p(
          "Circles (SEE Question 12) cover central vs inscribed angle relations, cyclic quadrilaterals, and two-circle experimental verification.",
        ),
        list([
          "**Central vs Inscribed Angle:** A central angle is twice the inscribed angle standing on the same arc: $\\angle AOB = 2\\angle ACB$.",
          "**Angle in a Semicircle:** Any inscribed angle standing on a diameter is $90^\\circ$.",
          "**Cyclic Quadrilateral:** Opposite angles are supplementary ($\\angle P + \\angle R = 180^\\circ$), and an exterior angle equals the opposite interior angle.",
        ]),
        callout(
          "tip",
          "For SEE experimental proofs, draw two distinct circles of radius at least $3\\text{ cm}$ cleanly, measure angles accurately, and present results in a neat table.",
        ),
      ],
    },
  });

  mcq.push(
    await pub("math-12-circles", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Math 12 MCQ: Opposite Angles of Cyclic Quadrilateral", marks: 1, difficulty: 1 },
      body: {
        ne: [
          p(
            "चक्रीय चतुर्भुज $PQRS$ का सम्मुख कोण $\\angle P = 2x^\\circ$ र $\\angle R = 4x^\\circ$ भए $x$ को मान कति हुन्छ ?",
          ),
        ],
        en: [
          p(
            "In a cyclic quadrilateral $PQRS$, opposite angles are $\\angle P = 2x^\\circ$ and $\\angle R = 4x^\\circ$. Find $x$.",
          ),
        ],
        options: [
          opt("a", "$15^\\circ$", "$15^\\circ$"),
          opt("b", "$30^\\circ$", "$30^\\circ$"),
          opt("c", "$45^\\circ$", "$45^\\circ$"),
          opt("d", "$60^\\circ$", "$60^\\circ$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "$6x = 90$ होइन, सम्मुख कोणको योग $180^\\circ$ हुन्छ।",
            en: "Opposite angles sum to $180^\\circ$, not $90^\\circ$.",
          },
          c: { ne: "$6 \\times 45 = 270^\\circ$ हुन्छ।", en: "$6 \\times 45 = 270^\\circ \\neq 180^\\circ$." },
          d: {
            ne: "$60^\\circ$ ले $\\angle P = 120^\\circ$ र $\\angle R = 240^\\circ$ ($360^\\circ$) दिन्छ।",
            en: "Gives sum $360^\\circ$ instead of $180^\\circ$.",
          },
        }),
        explanation: {
          ne: [p("$2x + 4x = 180 \\implies 6x = 180 \\implies x = 30^\\circ$।")],
          en: [p("$2x + 4x = 180^\\circ \\implies 6x = 180^\\circ \\implies x = 30^\\circ$")],
        },
      },
    }),
  );

  // ── Ch 13: Trigonometry (Height & Distance) ────────────────────────────────
  await pub("math-13-trigonometry", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 13 Lesson: Angles of Elevation, Depression & Height Problems" },
    body: {
      ne: [
        p(
          "उचाइ र दूरी (एसईई प्रश्न नं. १४) का समस्यामा उन्नयन कोण (Angle of Elevation) र अवनमन कोण (Angle of Depression) एकान्तर कोणका रूपमा बराबर हुन्छन्।",
        ),
        table(
          ["कोण ($\\theta$)", "$0^\\circ$", "$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$90^\\circ$"],
          [
            [
              "$\\sin\\theta$",
              "$0$",
              "$\\frac{1}{2}$",
              "$\\frac{1}{\\sqrt{2}}$",
              "$\\frac{\\sqrt{3}}{2}$",
              "$1$",
            ],
            [
              "$\\cos\\theta$",
              "$1$",
              "$\\frac{\\sqrt{3}}{2}$",
              "$\\frac{1}{\\sqrt{2}}$",
              "$\\frac{1}{2}$",
              "$0$",
            ],
            ["$\\tan\\theta$", "$0$", "$\\frac{1}{\\sqrt{3}}$", "$1$", "$\\sqrt{3}$", "अपरिभाषित"],
          ],
          "मानक त्रिकोणमितीय मान तालिका",
        ),
        callout(
          "commonMistake",
          "यदि अवलोकनकर्ताको उचाइ (जस्तै $1.5\\text{ m}$) दिइएको छ भने खम्बा वा भवनको कुल उचाइबाट अवलोकनकर्ताको उचाइ घटाएपछि मात्र $\\tan\\theta = \\frac{p}{b}$ लगाउनुहोस्।",
        ),
      ],
      en: [
        p(
          "In SEE Question 14 (Height and Distance), angles of elevation and depression match as alternate angles between horizontal lines of sight.",
        ),
        table(
          ["$\\theta$", "$0^\\circ$", "$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$90^\\circ$"],
          [
            [
              "$\\sin\\theta$",
              "$0$",
              "$\\frac{1}{2}$",
              "$\\frac{1}{\\sqrt{2}}$",
              "$\\frac{\\sqrt{3}}{2}$",
              "$1$",
            ],
            [
              "$\\cos\\theta$",
              "$1$",
              "$\\frac{\\sqrt{3}}{2}$",
              "$\\frac{1}{\\sqrt{2}}$",
              "$\\frac{1}{2}$",
              "$0$",
            ],
            ["$\\tan\\theta$", "$0$", "$\\frac{1}{\\sqrt{3}}$", "$1$", "$\\sqrt{3}$", "Undefined"],
          ],
          "Standard Trigonometric Ratios",
        ),
        callout(
          "commonMistake",
          "When an observer has eye-level height (e.g. $1.5\\text{ m}$), subtract their height from the pole/tower before applying $\\tan\\theta = \\frac{p}{b}$.",
        ),
      ],
    },
  });

  await pub("math-13-trigonometry", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "SEE Math 13 Numeric: Distance Using Angle of Elevation", marks: 2, difficulty: 2 },
    body: {
      ne: [
        p(
          "२०.५ मि. अग्लो बत्तीको खम्बाको टुप्पोलाई १.५ मि. अग्लो मानिसले $45^\\circ$ को उन्नयन कोणमा हेर्दा मानिस खम्बाबाट कति मिटर टाढा उभिएको छ ?",
        ),
      ],
      en: [
        p(
          "A $1.5\\text{ m}$ tall observer views the top of a $20.5\\text{ m}$ lamp post at an angle of elevation of $45^\\circ$. How far in metres is the observer from the pole?",
        ),
      ],
    },
    answer: {
      type: "numeric",
      value: 19,
      tolerance: 0.1,
      unit: "m",
      explanation: {
        ne: [
          p(
            "प्रभावी उचाइ $= 20.5 - 1.5 = 19\\text{ m}$, $\\tan 45^\\circ = 1 \\implies b = \\frac{19}{1} = 19\\text{ m}$।",
          ),
        ],
        en: [
          p(
            "Net vertical height $= 20.5 - 1.5 = 19\\text{ m}$, so distance $= \\frac{19}{\\tan 45^\\circ} = 19\\text{ m}$.",
          ),
        ],
      },
    },
  });

  // ── Ch 14: Statistics ──────────────────────────────────────────────────────
  await pub("math-14-statistics", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 14 Lesson: Grouped Mean, Median, Quartiles & Mode" },
    body: {
      ne: [
        p(
          "अविच्छिन्न श्रेणी (Continuous Series) बाट ६ अङ्कको प्रश्न (प्रश्न नं. १५) सोधिन्छ। मध्यका र चतुर्थांश निकाल्दा संचित बारम्बारता ($c.f.$) तालिका अनिवार्य बनाइन्छ।",
        ),
        table(
          ["मापन", "सूत्र", "टिप्पणी"],
          [
            ["मध्यक (Mean $\\bar{X}$)", "$\\frac{\\sum fm}{N}$", "$m$ = वर्ग मध्यमान, $N = \\sum f$"],
            [
              "मध्यका (Median $M_d$)",
              "$L + \\frac{\\frac{N}{2} - c.f.}{f} \\times i$",
              "वर्ग स्थान: $\\frac{N}{2}$",
            ],
            [
              "पहिलो/तेस्रो चतुर्थांश ($Q_1, Q_3$)",
              "$L + \\frac{\\frac{kN}{4} - c.f.}{f} \\times i$",
              "$k=1$ ($Q_1$) वा $k=3$ ($Q_3$)",
            ],
            [
              "रीत (Mode $M_o$)",
              "$L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\times i$",
              "उच्चतम $f_1$ भएको वर्ग",
            ],
          ],
        ),
        callout(
          "commonMistake",
          "सूत्रमा $c.f.$ सधैँ मध्यका/चतुर्थांश वर्गभन्दा ठीक अघिल्लो वर्गको संचित बारम्बारता लिनुपर्छ। समावेशी वर्ग भए पहिले वास्तविक वर्गान्तर ($0.5$ घटाई/थपी) बनाउनुहोस्।",
        ),
      ],
      en: [
        p(
          "Grouped continuous data carries 6 marks (SEE Question 15). Always build a cumulative frequency ($cf$) table for Median and Quartiles.",
        ),
        table(
          ["Measure", "Formula", "Note"],
          [
            ["Mean ($\\bar{X}$)", "$\\frac{\\sum fm}{N}$", "$m$ = class midpoint, $N = \\sum f$"],
            [
              "Median ($M_d$)",
              "$L + \\frac{\\frac{N}{2} - cf}{f} \\times i$",
              "Locate class containing $\\frac{N}{2}$",
            ],
            [
              "Quartiles ($Q_1, Q_3$)",
              "$L + \\frac{\\frac{kN}{4} - cf}{f} \\times i$",
              "$k=1$ for $Q_1$, $k=3$ for $Q_3$",
            ],
            [
              "Mode ($M_o$)",
              "$L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\times i$",
              "Modal class has highest $f_1$",
            ],
          ],
        ),
        callout(
          "commonMistake",
          "In Median and Quartile formulas, $cf$ is ALWAYS the cumulative frequency of the class *just preceding* the target class—not the target class itself.",
        ),
      ],
    },
  });

  await pub("math-14-statistics", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 14 Example: Quartile & Mode of 20 Students" },
    body: {
      ne: [
        p(
          "प्राप्ताङ्क: ०–१० (२), १०–२० (३), २०–३० (६), ३०–४० (५), ४०–५० (४) बाट पहिलो चतुर्थांश $Q_1$ र रीत $M_o$ निकाल्नुहोस्।",
        ),
        step(1, "संचित बारम्बारता ($cf$): २, ५, ११, १६, २०। यहाँ $N = 20$ र $N/4 = 5$।"),
        step(
          2,
          "$Q_1$ वर्ग १०–२० हो ($L=10, f=3, cf=2, i=10$): $Q_1 = 10 + \\frac{5 - 2}{3} \\times 10 = 20$।",
        ),
        step(3, "अधिकतम बारम्बारता $f_1 = 6$ (२०–३०) मा रहेकाले रीत वर्ग २०–३० हो ($f_0=3, f_2=5$)।"),
        step(4, "$M_o = 20 + \\frac{6 - 3}{2(6) - 3 - 5} \\times 10 = 20 + \\frac{3}{4} \\times 10 = 27.5$।"),
      ],
      en: [
        p(
          "For marks 0–10 (2), 10–20 (3), 20–30 (6), 30–40 (5), 40–50 (4), find the first quartile $Q_1$ and Mode $M_o$.",
        ),
        step(1, "Cumulative frequencies ($cf$): $2, 5, 11, 16, 20$, so $N = 20$ and $\\frac{N}{4} = 5$."),
        step(
          2,
          "$Q_1$ class is $10\\text{–}20$ ($L=10, f=3, cf=2, i=10$): $Q_1 = 10 + \\frac{5-2}{3}\\times 10 = 20$.",
        ),
        step(3, "Highest frequency $f_1 = 6$ lies in $20\\text{–}30$ ($L=20, f_0=3, f_2=5, i=10$)."),
        step(4, "$M_o = 20 + \\frac{6-3}{12-3-5}\\times 10 = 20 + 7.5 = 27.5$."),
      ],
    },
  });

  mcq.push(
    await pub("math-14-statistics", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Math 14 MCQ: Meaning of i in Quartile Formula", marks: 1, difficulty: 1 },
      body: {
        ne: [p("अविच्छिन्न श्रेणीको सूत्र $Q_1 = L + \\frac{N/4 - cf}{f} \\times i$ मा $i$ ले के जनाउँछ ?")],
        en: [
          p(
            "In the continuous quartile formula $Q_1 = L + \\frac{N/4 - cf}{f} \\times i$, what does $i$ stand for?",
          ),
        ],
        options: [
          opt("a", "कुल बारम्बारता", "Total frequency"),
          opt("b", "वर्गान्तरको लम्बाइ (Class size)", "Width / size of class interval"),
          opt("c", "तल्लो सीमा", "Lower limit"),
          opt("d", "अघिल्लो संचित बारम्बारता", "Preceding cumulative frequency"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "कुल बारम्बारता $N$ ले जनाउँछ।", en: "$N$ stands for total frequency." },
          c: { ne: "तल्लो सीमा $L$ हो।", en: "$L$ represents the lower class boundary." },
          d: { ne: "अघिल्लो संचित बारम्बारता $cf$ हो।", en: "$cf$ represents preceding cumulative frequency." },
        }),
        explanation: {
          ne: [p("$i$ (वा $h$) ले चतुर्थांश वर्गको चौडाइ/लम्बाइ जनाउँछ।")],
          en: [p("$i$ denotes the width (class size) of the quartile class interval.")],
        },
      },
    }),
  );

  // ── Ch 15: Probability ─────────────────────────────────────────────────────
  await pub("math-15-probability", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 15 Lesson: Mutually Exclusive, Independent Events & Tree Diagrams" },
    body: {
      ne: [
        p(
          "कुनै घटना $E$ को सम्भाव्यता स्केल $0 \\le P(E) \\le 1$ हुन्छ। एसईई प्रश्न नं. १६ मा मुख्यतया नियम र वृक्ष-चित्र (Tree Diagram) आधारित प्रश्न सोधिन्छन्।",
        ),
        list([
          "**योग नियम (वा / कम्तीमा एक):** परस्पर निषेधित (Mutually exclusive) घटनामा $P(A \\cup B) = P(A) + P(B)$; सामान्यमा $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$।",
          "**गुणन नियम (दुवै / र):** स्वतन्त्र घटनामा $P(A \\cap B) = P(A) \\times P(B)$।",
          "**विस्थापन सहित vs बिना विस्थापन:** थैलीबाट बल वा तास निकाल्दा बिना विस्थापन (Without replacement) दोस्रो घटनाको कुल नमुना क्षेत्र १ ले घट्छ।",
        ]),
      ],
      en: [
        p(
          "The probability of any event $E$ satisfies $0 \\le P(E) \\le 1$. SEE Question 16 tests compound events with and without replacement alongside tree diagrams.",
        ),
        list([
          "**Addition Rule (OR):** Mutually exclusive events: $P(A \\cup B) = P(A) + P(B)$; non-mutually exclusive: $P(A) + P(B) - P(A \\cap B)$.",
          "**Multiplication Rule (AND):** Independent events: $P(A \\cap B) = P(A) \\times P(B)$.",
          "**With vs Without Replacement:** Drawing without replacement reduces both total outcomes and drawn item count on the second branch of the tree diagram.",
        ]),
      ],
    },
  });

  saq.push(
    await pub("math-15-probability", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "SEE Math 15 SAQ: Two-Child Probability Outcomes", marks: 3, difficulty: 2 },
      body: {
        ne: [
          p(
            "दुई सन्तान (छोरा वा छोरी समान सम्भावना) हुँदा (क) सम्भावित सबै परिणामको नमुना क्षेत्र लेख्नुहोस्, (ख) दुवै छोरी हुने सम्भाव्यता, र (ग) कम्तीमा एक छोरी हुने सम्भाव्यता पत्ता लगाउनुहोस्।",
          ),
        ],
        en: [
          p(
            "A couple plans two children (equally likely Boy $B$ or Girl $G$). (a) List the sample space, (b) find $P(\\text{both girls})$, and (c) find $P(\\text{at least one girl})$.",
          ),
        ],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "नमुना क्षेत्र $S = \\{BB, BG, GB, GG\\}$। दुवै छोरी $= \\frac{1}{4}$, कम्तीमा एक छोरी $= \\frac{3}{4}$।",
            ),
          ],
          en: [
            p(
              "Sample space $S = \\{BB, BG, GB, GG\\}$. $P(\\text{GG}) = \\frac{1}{4}$; $P(\\text{at least one G}) = \\frac{3}{4}$.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "नमुना क्षेत्र $S = \\{BB, BG, GB, GG\\}$ ($n(S)=4$)",
            "List sample space $S = \\{BB, BG, GB, GG\\}$ ($n(S)=4$)",
          ),
          schemeStep(1, "दुवै छोरीको सम्भाव्यता $= \\frac{1}{4}$", "$P(\\text{both girls}) = \\frac{1}{4}$"),
          schemeStep(1, "कम्तीमा एक छोरी $= \\frac{3}{4}$", "$P(\\text{at least one girl}) = \\frac{3}{4}$"),
        ],
      },
    }),
  );

  return { mockItemIds: { mcq, saq, laq } };
}

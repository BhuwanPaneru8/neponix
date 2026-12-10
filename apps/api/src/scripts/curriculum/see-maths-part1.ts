import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  diagram,
  formulaCard,
  h,
  list,
  m,
  opt,
  p,
  publishItemIfMissing,
  quickCheck,
  type SeedStats,
  type StaffPool,
  schemeStep,
  step,
  table,
  whyWrong,
} from "./helpers.js";

export interface MathsSeedOutput {
  mockItemIds: {
    mcq: string[];
    saq: string[];
    laq: string[];
  };
}

export async function seedSeeMathsPart1(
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

  // ── Ch 1: Sets (Topic 1: Venn diagrams, Topic 2: Problems with two sets) ──
  await pub("compulsory-mathematics-sets-venn-diagrams", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 01 Lesson: Venn Diagrams, Regions & Set Operations" },
    body: {
      ne: [
        p(
          "{{भेन-चित्र|Venn Diagram}} मा सर्वव्यापक समूह $U$ लाई आयतले र उपसमूहहरू $A$ तथा $B$ लाई वृत्तले देखाइन्छ। दुई खप्टिएका समूहले भेन-चित्रलाई ४ वटा असङ्गत (disjoint) क्षेत्रमा विभाजन गर्छन्: $n_o(A)$, $n(A\\cap B)$, $n_o(B)$ र $n(\\overline{A\\cup B})$।",
        ),
        formulaCard(
          "भेन-चित्र र डि मोर्गनको नियम (Venn Regions & De Morgan's Laws)",
          "n(U) = n_o(A) + n(A\\cap B) + n_o(B) + n(\\overline{A\\cup B})",
          [
            { symbol: "n_o(A) = n(A - B)", meaning: "समूह A मा मात्र पर्ने सदस्य सङ्ख्या" },
            { symbol: "n(A \\cap B)", meaning: "दुवै समूह A र B मा साझा पर्ने सदस्य सङ्ख्या" },
            { symbol: "n(\\overline{A\\cup B})", meaning: "दुवै वृत्त बाहिर (कुनैमा नपर्ने) सङ्ख्या" },
          ],
          "भेन-चित्रका ४ मध्ये ३ भाग दिइएको बेला छुटेको भाग निकाल्न प्रयोग गर्नुहोस्।",
        ),
        table(
          ["सङ्केत", "अर्थ र पठन", "भेन-चित्र क्षेत्र"],
          [
            ["$A \\cup B$", "सङ्घ (Union): $A$ वा $B$ कम्तीमा एकमा", "दुवै वृत्तको पूरै भित्री भाग"],
            ["$A \\cap B$", "सन्धि (Intersection): $A$ र $B$ दुवैमा", "दुई वृत्त खप्टिएको बीचको भाग"],
            ["$A - B$ वा $A_o$", "फरक (Difference): $A$ मा मात्र", "$A$ वृत्तबाट $A\\cap B$ घटाएको भाग"],
            ["$\\overline{A\\cup B}$", "पूरक (Complement): $A$ र $B$ बाहेक", "आयत भित्र तर वृत्त बाहिरको भाग"],
          ],
          "भेन-चित्रका आधारभूत समूह क्रियाहरू",
        ),
        diagram(
          {
            kind: "venn2",
            universalLabel: "U = 40",
            aLabel: "A (जोड / Even)",
            bLabel: "B (३ को गुणन / ×3)",
            onlyA: "14",
            both: "6",
            onlyB: "7",
            outside: "13",
          },
          "अन्तर्क्रियात्मक भेन-चित्र: क्षेत्र थिचेर जाँच्नुहोस्",
          "$U = \\{1\\dots 40\\}$ मा $n_o(A)=14$, $n(A\\cap B)=6$, $n_o(B)=7$ र बाहिर $13$ सङ्ख्याहरू छन्।",
        ),
        callout(
          "commonMistake",
          "विद्यार्थीहरूले प्रायः $n(A)$ र $n_o(A)$ लाई एउटै ठान्छन्। सम्झनुहोस्: $n(A)$ भित्र साझा भाग $n(A\\cap B)$ पनि जोडिएको हुन्छ, अर्थात् $n(A) = n_o(A) + n(A\\cap B)$।",
        ),
        quickCheck(
          "माथिको भेन-चित्रअनुसार समूह $B$ को जम्मा सङ्ख्या $n(B)$ र फरक $n(B - A)$ क्रमशः कति हुन् ?",
          [
            { id: "a", text: "$n(B) = 7,\\ n(B - A) = 13$" },
            { id: "b", text: "$n(B) = 13,\\ n(B - A) = 7$" },
            { id: "c", text: "$n(B) = 13,\\ n(B - A) = 6$" },
          ],
          "b",
          "समूह $B$ मा मात्र पर्ने $n(B - A) = n_o(B) = 7$ हो र पूरै $n(B) = 7 + 6 = 13$ हो।",
          "$B$ वृत्तको भित्र रहेका दुवै अङ्क ($7$ र $6$) जोड्दा $n(B)$ आउँछ।",
        ),
      ],
      en: [
        p(
          "In a {{Venn Diagram|भेन-चित्र}}, a rectangle represents the universal set $U$ and circles represent subsets $A$ and $B$. Two overlapping sets partition the universe into 4 disjoint regions: $n_o(A)$, $n(A\\cap B)$, $n_o(B)$, and $n(\\overline{A\\cup B})$.",
        ),
        formulaCard(
          "Disjoint Venn Regions & Set Identities",
          "n(U) = n_o(A) + n(A\\cap B) + n_o(B) + n(\\overline{A\\cup B})",
          [
            { symbol: "n_o(A) = n(A - B)", meaning: "Elements belonging strictly to A only" },
            { symbol: "n(A \\cap B)", meaning: "Elements common to both A and B" },
            { symbol: "n(\\overline{A\\cup B})", meaning: "Elements in U outside both A and B" },
          ],
          "Always sum disjoint regions from inside out so overlaps are never counted twice.",
        ),
        table(
          ["Notation", "Meaning", "Venn Region"],
          [
            ["$A \\cup B$", "Union: in $A$ or $B$ (at least one)", "Entire area of both circles"],
            ["$A \\cap B$", "Intersection: in both $A$ and $B$", "Central lens where circles overlap"],
            ["$A - B$ ($A_o$)", "Difference: in $A$ only", "Left crescent excluding $A\\cap B$"],
            [
              "$\\overline{A\\cup B}$",
              "Complement of union: neither $A$ nor $B$",
              "Rectangle outside both circles",
            ],
          ],
          "Standard Two-Set Venn Regions",
        ),
        diagram(
          {
            kind: "venn2",
            universalLabel: "U = 40",
            aLabel: "Set A",
            bLabel: "Set B",
            onlyA: "14",
            both: "6",
            onlyB: "7",
            outside: "13",
          },
          "Interactive Venn Diagram: Tap Any Disjoint Region",
          "Here $n_o(A) = 14$, $n(A\\cap B) = 6$, $n_o(B) = 7$, and $n(\\overline{A\\cup B}) = 13$ add up to $n(U) = 40$.",
        ),
        callout(
          "commonMistake",
          "Do not confuse $n(A)$ with $n_o(A)$: the full circle $n(A)$ already includes the overlap $n(A\\cap B)$, so $n(A) = n_o(A) + n(A\\cap B)$.",
        ),
        quickCheck(
          "From the Venn diagram above, what are $n(B)$ and $n(B - A)$ respectively?",
          [
            { id: "a", text: "$n(B) = 7,\\ n(B - A) = 13$" },
            { id: "b", text: "$n(B) = 13,\\ n(B - A) = 7$" },
            { id: "c", text: "$n(B) = 13,\\ n(B - A) = 6$" },
          ],
          "b",
          "$n(B - A) = n_o(B) = 7$ is the crescent of $B$ alone, while the complete circle is $n(B) = 7 + 6 = 13$.",
          "Add both numbers inside circle $B$ to get $n(B)$.",
        ),
      ],
    },
  });

  await pub("compulsory-mathematics-sets-venn-diagrams", "note", {
    kind: "note",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 01 Formula Sheet: Venn Diagrams & Disjoint Regions" },
    body: {
      ne: [
        table(
          ["सम्बन्ध", "सूत्र", "प्रयोग"],
          [
            [
              "असङ्गत क्षेत्र जोड",
              "$n(U) = n_o(A) + n(A\\cap B) + n_o(B) + n(\\overline{A\\cup B})$",
              "सबै ४ क्षेत्रको योगफल",
            ],
            ["समूह $A$ मात्र", "$n_o(A) = n(A) - n(A\\cap B)$", "साझा भाग हटाउँदा"],
            [
              "डि मोर्गन नियम १",
              "$\\overline{A\\cup B} = \\overline{A} \\cap \\overline{B}$",
              "कुनैमा पनि नपर्ने भाग",
            ],
            [
              "डि मोर्गन नियम २",
              "$\\overline{A\\cap B} = \\overline{A} \\cup \\overline{B}$",
              "दुवैमा सँगै नपर्ने भाग",
            ],
          ],
          "भेन-चित्र र डि मोर्गनका सूत्रहरू",
        ),
      ],
      en: [
        table(
          ["Relation", "Formula", "Use Case"],
          [
            [
              "Total Universe",
              "$n(U) = n_o(A) + n(A\\cap B) + n_o(B) + n(\\overline{A\\cup B})$",
              "Checks all 4 disjoint counts",
            ],
            ["Only A", "$n_o(A) = n(A) - n(A\\cap B)$", "Subtracts overlap from full set"],
            [
              "De Morgan I",
              "$\\overline{A\\cup B} = \\overline{A} \\cap \\overline{B}$",
              "Complement of union",
            ],
            [
              "De Morgan II",
              "$\\overline{A\\cap B} = \\overline{A} \\cup \\overline{B}$",
              "Complement of intersection",
            ],
          ],
          "Venn Diagram & De Morgan Reference",
        ),
      ],
    },
  });

  await pub("compulsory-mathematics-sets-venn-diagrams", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 01 Example: Shading & Counting Disjoint Venn Regions" },
    body: {
      ne: [
        p(
          "यदि $U = \\{1, 2, 3, \\dots, 12\\}$, $A = \\{2, 4, 6, 8, 10\\}$ र $B = \\{3, 6, 9, 12\\}$ भए $n_o(A)$, $n(A\\cap B)$, $n_o(B)$ र $n(\\overline{A\\cup B})$ पत्ता लगाउनुहोस्।",
        ),
        step(1, "साझा समूह $A\\cap B = \\{6\\}$ भएकाले $n(A\\cap B) = 1$ हुन्छ।"),
        step(
          2,
          "$A - B = \\{2, 4, 8, 10\\}$ र $B - A = \\{3, 9, 12\\}$ भएकाले $n_o(A) = 4$ तथा $n_o(B) = 3$।",
        ),
        step(3, "युनियनको सङ्ख्या $n(A\\cup B) = 4 + 1 + 3 = 8$ हुन्छ।"),
        step(
          4,
          "बाहिरी पूरक $\\overline{A\\cup B} = \\{1, 5, 7, 11\\}$ भएकाले $n(\\overline{A\\cup B}) = 12 - 8 = 4$।",
        ),
      ],
      en: [
        p(
          "Given $U = \\{1, 2, 3, \\dots, 12\\}$, $A = \\{2, 4, 6, 8, 10\\}$, and $B = \\{3, 6, 9, 12\\}$, find $n_o(A)$, $n(A\\cap B)$, $n_o(B)$, and $n(\\overline{A\\cup B})$.",
        ),
        step(1, "Find the intersection first: $A\\cap B = \\{6\\}$, so $n(A\\cap B) = 1$."),
        step(
          2,
          "Subtract the intersection: $A - B = \\{2, 4, 8, 10\\} \\implies n_o(A) = 4$, and $B - A = \\{3, 9, 12\\} \\implies n_o(B) = 3$.",
        ),
        step(3, "Compute the union: $n(A\\cup B) = 4 + 1 + 3 = 8$."),
        step(
          4,
          "Find the outside region: $\\overline{A\\cup B} = \\{1, 5, 7, 11\\}$, so $n(\\overline{A\\cup B}) = 12 - 8 = 4$.",
        ),
      ],
    },
  });

  await pub("compulsory-mathematics-sets-venn-diagrams", "practice", {
    kind: "question",
    questionType: "mcq",
    meta: {
      title: "SEE Math 01 Practice: Venn Diagram Disjoint Regions MCQ",
      marks: 1,
      difficulty: 2,
      tags: ["see-maths", "sets", "venn-diagram"],
    },
    body: {
      ne: [
        p(
          "एक भेन-चित्रमा $n(U) = 40$, $n_o(A) = 12$, $n(A\\cap B) = 6$ र $n(\\overline{A\\cup B}) = 7$ भए $n(B)$ को मान कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "In a Venn diagram with $n(U) = 40$, $n_o(A) = 12$, $n(A\\cap B) = 6$, and $n(\\overline{A\\cup B}) = 7$, what is $n(B)$?",
        ),
      ],
      options: [
        opt("a", "$15$", "$15$"),
        opt("b", "$21$", "$21$"),
        opt("c", "$18$", "$18$"),
        opt("d", "$27$", "$27$"),
      ],
    },
    answer: {
      type: "mcq",
      correct: "b",
      whyWrong: whyWrong({
        a: {
          ne: "$15$ त केवल $B$ मात्र ($n_o(B)$) हो; पूरै $n(B)$ का लागि साझा $6$ जोड्नुपर्छ।",
          en: "$15$ is only $n_o(B)$; add the intersection $6$ to get the full set $n(B)$.",
        },
        c: {
          ne: "$18$ त समूह $A$ को कुल सङ्ख्या ($12 + 6$) हो।",
          en: "$18$ is $n(A) = 12 + 6$, not $n(B)$.",
        },
        d: {
          ne: "$40 - 13$ ले बाहिरी $7$ र साझा $6$ लाई सही हिसाब गर्दैन।",
          en: "$27$ incorrectly subtracts only $n_o(A)$ or leaves out the outside elements.",
        },
      }),
      explanation: {
        ne: [
          p(
            "$n(A\\cup B) = 40 - 7 = 33$ र $n_o(B) = 33 - (12 + 6) = 15$। त्यसैले $n(B) = n_o(B) + n(A\\cap B) = 15 + 6 = 21$।",
          ),
        ],
        en: [p("$n(A\\cup B) = 40 - 7 = 33$, so $n_o(B) = 33 - (12 + 6) = 15$. Thus $n(B) = 15 + 6 = 21$.")],
      },
    },
  });

  await pub("compulsory-mathematics-sets-two-sets", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 01 Lesson: Cardinality & Word Problems with Two Sets" },
    body: {
      ne: [
        p(
          "दैनिक सर्वेक्षणमा आधारित दुई समूहका शब्द समस्याहरू (जस्तै चिया/कफी वा फुटबल/भलिबल मन पराउने विद्यार्थी) हल गर्न {{गणना सूत्र|Cardinality Formula}} र प्रतिशत मोडल प्रयोग गरिन्छ।",
        ),
        formulaCard(
          "दुई समूहको गणना र प्रतिशत सूत्र",
          "n(A\\cup B) = n(A) + n(B) - n(A\\cap B)",
          [
            { symbol: "n(U) = 100\\%", meaning: "प्रतिशत प्रश्नमा कुल सर्वव्यापक समूह" },
            { symbol: "n(A\\cap B)", meaning: "दुवै मन पराउने साझा सङ्ख्या (बीचको भाग)" },
            { symbol: "n_o(A) + n_o(B)", meaning: "ठ्याक्कै एउटा मात्र मन पराउने सङ्ख्या" },
          ],
          "साझा सङ्ख्या वा प्रतिशत दिएको खण्डमा दुई समूहको सर्भे प्रश्न हल गर्न प्रयोग गर्नुहोस्।",
        ),
        diagram(
          {
            kind: "venn2",
            universalLabel: "U = 100%",
            aLabel: "फुटबल (65%)",
            bLabel: "क्रिकेट (50%)",
            onlyA: "40%",
            both: "25%",
            onlyB: "25%",
            outside: "10%",
          },
          "दुई समूह प्रतिशत मोडल: $65\\% + 50\\% - 90\\% = 25\\%$ दुवै",
          "१०% बाहिर हुँदा $n(F\\cup C) = 90\\%$, त्यसैले दुवै खेल्ने $25\\%$ हुन्छन्।",
        ),
        callout(
          "commonMistake",
          "'केवल फुटबल खेल्ने' ($n_o(F)$) र 'फुटबल खेल्ने' ($n(F)$) फरक कुरा हुन्। शब्द समस्यामा 'मात्र (only)' शब्द ध्यान दिएर पढ्नुहोस्।",
        ),
        quickCheck(
          "कुनै सर्वेक्षणमा ६५% ले फुटबल, ५०% ले क्रिकेट र १०% ले कुनै पनि खेल मन पराएनन् भने कति प्रतिशतले दुवै खेल मन पराए ?",
          [
            { id: "a", text: "$15\\%$" },
            { id: "b", text: "$25\\%$" },
            { id: "c", text: "$90\\%$" },
          ],
          "b",
          "$n(F\\cup C) = 100\\% - 10\\% = 90\\%$ भएकाले $n(F\\cap C) = 65\\% + 50\\% - 90\\% = 25\\%$ हुन्छ।",
          "पहिला $100\\%$ बाट बाहिरी $10\\%$ घटाई $n(F\\cup C)$ निकाल्नुहोस्।",
        ),
      ],
      en: [
        p(
          "Word problems involving two overlapping categories (such as Tea vs. Coffee or Football vs. Cricket surveys) are solved systematically using the {{Two-Set Cardinality Formula|दुई समूहको गणना सूत्र}} and percentage conversion.",
        ),
        formulaCard(
          "Two-Set Cardinality & Percentage Model",
          "n(A\\cup B) = n(A) + n(B) - n(A\\cap B)",
          [
            { symbol: "n(U) = 100\\%", meaning: "Total universal set in percentage problems" },
            { symbol: "n(A\\cap B)", meaning: "Elements belonging to both categories" },
            { symbol: "n_o(A) + n_o(B)", meaning: "Elements in exactly one category" },
          ],
          "Equate the 'neither' percentage to the given count when total U is unknown.",
        ),
        diagram(
          {
            kind: "venn2",
            universalLabel: "U = 100%",
            aLabel: "Football (65%)",
            bLabel: "Cricket (50%)",
            onlyA: "40%",
            both: "25%",
            onlyB: "25%",
            outside: "10%",
          },
          "Two-Set Percentage Venn Model (10% Outside -> 25% Overlap)",
          "With 10% liking neither, $n(F\\cup C) = 90\\%$, leaving $65\\% + 50\\% - 90\\% = 25\\%$ in both.",
        ),
        callout(
          "commonMistake",
          "Pay close attention to the word 'only': '65% play football' gives $n(F)$, whereas '40% play football only' gives $n_o(F) = n(F) - n(F\\cap C)$.",
        ),
        quickCheck(
          "In a survey, 65% like Football, 50% like Cricket, and 10% like neither. What percentage like both sports?",
          [
            { id: "a", text: "$15\\%$" },
            { id: "b", text: "$25\\%$" },
            { id: "c", text: "$90\\%$" },
          ],
          "b",
          "$n(F\\cup C) = 100\\% - 10\\% = 90\\%$, so $n(F\\cap C) = 65\\% + 50\\% - 90\\% = 25\\%$.",
          "Subtract the 10% 'neither' from 100% first to find the union.",
        ),
      ],
    },
  });

  await pub("compulsory-mathematics-sets-two-sets", "note", {
    kind: "note",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 01 Formula Sheet: Two-Set Cardinality & Percentage Rules" },
    body: {
      ne: [
        table(
          ["प्रकार", "मुख्य समीकरण", "विशेष ध्यान"],
          [
            ["सामान्य गणना", "$n(A\\cup B) = n(A) + n(B) - n(A\\cap B)$", "साझा भाग एक पटक घटाइन्छ"],
            ["केवल $A$ को आधारमा", "$n(A\\cup B) = n_o(A) + n(B)$", "बायाँ अर्धचन्द्र + पूरै $B$"],
            [
              "अधिकतम र न्यूनतम मान",
              "अधिकतम $n(A\\cap B) = \\min(n(A), n(B))$",
              "न्यूनतम साझा $\\max(0, n(A)+n(B)-n(U))$",
            ],
            [
              "कुल विद्यार्थी निकाल्न",
              "$\\%\\text{ बाहिर} \\times n(U) = n(\\overline{A\\cup B})$",
              "$10\\%$ बाहिर = $20$ भए $n(U)=200$",
            ],
          ],
          "दुई समूहका प्रश्न हल गर्ने मुख्य सूत्रहरू",
        ),
      ],
      en: [
        table(
          ["Case", "Key Identity", "Exam Tip"],
          [
            ["Standard Union", "$n(A\\cup B) = n(A) + n(B) - n(A\\cap B)$", "Overlap is subtracted once"],
            ["Asymmetric Form", "$n(A\\cup B) = n_o(A) + n(B)$", "Left crescent + full set B"],
            [
              "Bounds on Overlap",
              "$\\max(0, n(A)+n(B)-n(U)) \\le n(A\\cap B) \\le \\min(n(A), n(B))$",
              "Used in extreme-value MCQs",
            ],
            [
              "Finding Unknown $n(U)$",
              "$n(U) = \\frac{n(\\overline{A\\cup B})}{100\\% - \\%\\text{ in }(A\\cup B)}$",
              "Convert 'neither' % to count",
            ],
          ],
          "Two-Set Problem-Solving Formulas",
        ),
      ],
    },
  });

  await pub("compulsory-mathematics-sets-two-sets", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 01 Example: Two-Set Percentage Survey (Tea & Coffee)" },
    body: {
      ne: [
        p(
          "एक विद्यालयका विद्यार्थीहरूको सर्वेक्षणमा ६०% ले चिया ($T$), ५५% ले कफी ($C$), २५% ले दुवै मन पराउँछन् र २० जनाले दुवैमध्ये कुनै पनि मन पराउँदैनन्। जम्मा विद्यार्थी सङ्ख्या $n(U)$ र चिया मात्र मन पराउने सङ्ख्या पत्ता लगाउनुहोस्।",
        ),
        step(1, "$n(T\\cup C) = 60\\% + 55\\% - 25\\% = 90\\%$।"),
        step(2, "कुनै पनि मन नपराउने = $100\\% - 90\\% = 10\\%$।"),
        step(3, "प्रश्नानुसार $n(U)$ को $10\\% = 20 \\implies n(U) = \\frac{20 \\times 100}{10} = 200$ जना।"),
        step(4, "चिया मात्र मन पराउने = $60\\% - 25\\% = 35\\%$, अर्थात् $200$ को $35\\% = 70$ जना।"),
      ],
      en: [
        p(
          "In a school survey, 60% of students like Tea ($T$), 55% like Coffee ($C$), 25% like both, and 20 students like neither. Find the total number of students $n(U)$ and the number who like Tea only.",
        ),
        step(1, "Find union percentage: $n(T\\cup C) = 60\\% + 55\\% - 25\\% = 90\\%$."),
        step(2, "Find 'neither' percentage: $n(\\overline{T\\cup C}) = 100\\% - 90\\% = 10\\%$."),
        step(
          3,
          "Equate to the given count: $10\\%$ of $n(U) = 20 \\implies n(U) = \\frac{20 \\times 100}{10} = 200$ students.",
        ),
        step(4, "Tea only = $60\\% - 25\\% = 35\\%$ of $200 = 0.35 \\times 200 = 70$ students."),
      ],
    },
  });

  await pub("compulsory-mathematics-sets-two-sets", "practice", {
    kind: "question",
    questionType: "mcq",
    meta: {
      title: "SEE Math 01 Practice: Two-Set Percentage Survey MCQ",
      marks: 1,
      difficulty: 3,
      tags: ["see-maths", "sets", "two-sets"],
    },
    body: {
      ne: [
        p(
          "८० जना विद्यार्थीमध्ये ५० जनाले बास्केटबल, ४० जनाले भलिबल खेल्छन् र १० जनाले दुवैमध्ये कुनै खेल खेल्दैनन् भने कति जनाले बास्केटबल मात्र ($n_o(B)$) खेल्छन् ?",
        ),
      ],
      en: [
        p(
          "Out of 80 students, 50 play basketball, 40 play volleyball, and 10 play neither. How many students play basketball only ($n_o(B)$)?",
        ),
      ],
      options: [
        opt("a", "$20$ जना", "$20$ students"),
        opt("b", "$10$ जना", "$10$ students"),
        opt("c", "$30$ जना", "$30$ students"),
        opt("d", "$50$ जना", "$50$ students"),
      ],
    },
    answer: {
      type: "mcq",
      correct: "c",
      whyWrong: whyWrong({
        a: {
          ne: "$20$ त दुवै खेल खेल्ने विद्यार्थीको सङ्ख्या $n(B\\cap V)$ हो।",
          en: "$20$ is the overlap $n(B\\cap V)$ who play both sports.",
        },
        b: {
          ne: "$10$ कुनै पनि खेल नखेल्ने विद्यार्थी हुन्।",
          en: "$10$ is the count of students playing neither sport.",
        },
        d: {
          ne: "$50$ जम्मा बास्केटबल खेल्ने हुन्; यहाँ 'बास्केटबल मात्र' सोधिएको छ।",
          en: "$50$ is total basketball players $n(B)$; the question asks for basketball only.",
        },
      }),
      explanation: {
        ne: [
          p(
            "$n(B\\cup V) = 80 - 10 = 70$ र दुवै खेल्ने $n(B\\cap V) = 50 + 40 - 70 = 20$। त्यसैले बास्केटबल मात्र $n_o(B) = 50 - 20 = 30$ जना।",
          ),
        ],
        en: [
          p(
            "$n(B\\cup V) = 80 - 10 = 70$, so $n(B\\cap V) = 50 + 40 - 70 = 20$. Hence $n_o(B) = 50 - 20 = 30$.",
          ),
        ],
      },
    },
  });

  // ── Ch 1: Sets (3-set inclusion-exclusion upgrading existing demo chapter) ──
  await pub("compulsory-mathematics-sets-three-sets", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 01 Lesson: Three Overlapping Sets & Inclusion-Exclusion" },
    body: {
      ne: [
        p(
          "तीनवटा खप्टिएका समूहहरू $A$, $B$ र $C$ र सर्वव्यापक समूह $U$ हुँदा भेन-चित्र ८ वटा भिन्न क्षेत्रहरूमा विभाजन हुन्छ। एसईई प्रश्न नं. १ मा सामान्यतया ६ अङ्कका समस्या यही अवधारणाबाट सोधिन्छन्।",
        ),
        callout(
          "keyPoint",
          "तीनै समूहमा कम्तीमा एकमा पर्ने संख्या (समावेश-अपवर्जन सिद्धान्त): $n(A\\cup B\\cup C) = n(A) + n(B) + n(C) - n(A\\cap B) - n(B\\cap C) - n(C\\cap A) + n(A\\cap B\\cap C)$",
        ),
        h("प्रमाण (Inclusion-Exclusion Proof)"),
        m("n(A\\cup B\\cup C) = n((A\\cup B)\\cup C) = n(A\\cup B) + n(C) - n((A\\cup B)\\cap C)"),
        p("वितरण नियमअनुसार $(A\\cup B)\\cap C = (A\\cap C)\\cup (B\\cap C)$ हुने भएकाले,"),
        m("= [n(A)+n(B)-n(A\\cap B)] + n(C) - [n(A\\cap C)+n(B\\cap C)-n(A\\cap B\\cap C)]"),
        m("= n(A)+n(B)+n(C)-n(A\\cap B)-n(B\\cap C)-n(C\\cap A)+n(A\\cap B\\cap C)"),
        callout(
          "commonMistake",
          "भेन-चित्र भर्दा सधैँ बीचको साझा भाग $n(A\\cap B\\cap C)$ बाट सुरु गरी बाहिरतिर घटाउँदै जानुपर्छ। $n(A\\cap B)$ भित्र तीनवटैको साझा भाग पनि पर्दछ भन्ने नबिर्सनुहोस्।",
        ),
        diagram(
          {
            kind: "venn2",
            universalLabel: "U = 60",
            aLabel: "गणित (M)",
            bLabel: "विज्ञान (S)",
            onlyA: "18",
            both: "12",
            onlyB: "20",
            outside: "10",
          },
          "अन्तर्क्रियात्मक भेन-चित्र: भागमा थिचेर मान हेर्नुहोस्",
          "कुल $60$ विद्यार्थीमध्ये $n_o(M) = 18$, $n(M\\cap S) = 12$, $n_o(S) = 20$ र बाहिर $10$ जना छन्।",
        ),
        quickCheck(
          "माथिको भेन-चित्रअनुसार जम्मा कति जना विद्यार्थीले कम्तीमा एक विषय (गणित वा विज्ञान) रोजेका छन् ?",
          [
            { id: "a", text: "$50$ जना" },
            { id: "b", text: "$38$ जना" },
            { id: "c", text: "$60$ जना" },
          ],
          "a",
          "$n(M\\cup S) = n_o(M) + n(M\\cap S) + n_o(S) = 18 + 12 + 20 = 50$ जना।",
          "बाहिर रहेका $10$ जना बाहेक भित्रका तीनै भाग जोड्नुहोस्।",
        ),
      ],
      en: [
        p(
          "When three sets $A$, $B$, and $C$ overlap inside a universal set $U$, the Venn diagram divides into 8 disjoint regions. SEE Question 1 (6 marks) is regularly based on modelling these regions.",
        ),
        formulaCard(
          "Three-Set Inclusion-Exclusion",
          "n(A\\cup B\\cup C) = n(A) + n(B) + n(C) - n(A\\cap B) - n(B\\cap C) - n(C\\cap A) + n(A\\cap B\\cap C)",
          [
            { symbol: "n(A\\cap B\\cap C)", meaning: "Elements in all three sets (center region)" },
            { symbol: "n_o(A)", meaning: "Elements in set A only" },
          ],
          "Use when finding union or missing overlap counts from survey totals.",
        ),
        h("Proof Using Two-Set Union & Distributive Law"),
        m("n(A\\cup B\\cup C) = n((A\\cup B)\\cup C) = n(A\\cup B) + n(C) - n((A\\cup B)\\cap C)"),
        p(
          "By the distributive law $(A\\cup B)\\cap C = (A\\cap C)\\cup (B\\cap C)$, expanding both parts gives:",
        ),
        m("= [n(A)+n(B)-n(A\\cap B)] + n(C) - [n(A\\cap C)+n(B\\cap C)-n(A\\cap B\\cap C)]"),
        m("= n(A)+n(B)+n(C)-n(A\\cap B)-n(B\\cap C)-n(C\\cap A)+n(A\\cap B\\cap C)"),
        callout(
          "commonMistake",
          "Always fill a three-set Venn diagram from the centre $n(A\\cap B\\cap C)$ outward: subtract the triple intersection from each pair before finding 'only one' regions.",
        ),
        diagram(
          {
            kind: "venn2",
            universalLabel: "U = 60",
            aLabel: "Maths (M)",
            bLabel: "Science (S)",
            onlyA: "18",
            both: "12",
            onlyB: "20",
            outside: "10",
          },
          "Interactive Venn Explorer: Tap Any Region",
          "Out of $60$ students: $n_o(M) = 18$, $n(M\\cap S) = 12$, $n_o(S) = 20$, and $10$ outside.",
        ),
        quickCheck(
          "From the Venn diagram above, how many students chose at least one of Maths or Science?",
          [
            { id: "a", text: "$50$ students" },
            { id: "b", text: "$38$ students" },
            { id: "c", text: "$60$ students" },
          ],
          "a",
          "$n(M\\cup S) = n_o(M) + n(M\\cap S) + n_o(S) = 18 + 12 + 20 = 50$ students.",
          "Add the three inner regions (or subtract $10$ outside from $60$).",
        ),
      ],
    },
  });

  await pub("compulsory-mathematics-sets-three-sets", "note", {
    kind: "note",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 01 Formula Sheet: Three Sets" },
    body: {
      ne: [
        table(
          ["अवधारणा", "सूत्र", "टिप्पणी"],
          [
            [
              "तीन समूहको युनियन",
              "$n(A)+n(B)+n(C)-n(A\\cap B)-n(B\\cap C)-n(C\\cap A)+n(A\\cap B\\cap C)$",
              "कम्तीमा एउटा",
            ],
            [
              "सर्वव्यापक समूह",
              "$n(U) = n(A\\cup B\\cup C) + n(\\overline{A\\cup B\\cup C})$",
              "कुनैमा पनि नपर्ने समेत",
            ],
            [
              "समूह $A$ मात्र",
              "$n_o(A) = n(A) - n_o(A\\cap B) - n_o(A\\cap C) - n(A\\cap B\\cap C)$",
              "केवल $A$ मात्र",
            ],
            ["ठ्याक्कै दुई समूह", "$n(A\\cap B)+n(B\\cap C)+n(C\\cap A) - 3n(A\\cap B\\cap C)$", "केवल दुई समूह"],
            ["ठ्याक्कै एक समूह", "$n_o(A) + n_o(B) + n_o(C)$", "एक-एक समूह मात्र"],
          ],
          "तीन समूहका प्रमुख सूत्रहरू",
        ),
      ],
      en: [
        table(
          ["Concept", "Formula", "When Used"],
          [
            [
              "Union of 3 sets",
              "$n(A)+n(B)+n(C)-n(A\\cap B)-n(B\\cap C)-n(C\\cap A)+n(A\\cap B\\cap C)$",
              "At least one group",
            ],
            [
              "Universal set",
              "$n(U) = n(A\\cup B\\cup C) + n(\\overline{A\\cup B\\cup C})$",
              "Relates union to 'none'",
            ],
            [
              "Only Set $A$",
              "$n_o(A) = n(A) - n_o(A\\cap B) - n_o(A\\cap C) - n(A\\cap B\\cap C)$",
              "Elements in $A$ alone",
            ],
            [
              "Exactly two sets",
              "$n(A\\cap B)+n(B\\cap C)+n(C\\cap A) - 3n(A\\cap B\\cap C)$",
              "Strict two-set overlaps",
            ],
            ["Exactly one set", "$n_o(A) + n_o(B) + n_o(C)$", "Elements in 1 set only"],
          ],
          "Three-Set Cardinality Summary",
        ),
      ],
    },
  });

  await pub("compulsory-mathematics-sets-three-sets", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 01 Example: 180-Student Subject Survey" },
    body: {
      ne: [
        p(
          "१८० विद्यार्थीको सर्वेक्षणमा ८६ विज्ञान, ८० गणित र ७६ नेपालीमा उत्तीर्ण भए। २६ विज्ञान र गणित, ३६ गणित र नेपाली, ३२ विज्ञान र नेपालीमा उत्तीर्ण भए र २० सबैमा अनुत्तीर्ण भए। तीनै विषयमा उत्तीर्ण हुने संख्या पत्ता लगाउनुहोस्।",
        ),
        step(
          1,
          "मानौँ तीनै विषयमा उत्तीर्ण $n(S\\cap M\\cap N) = x$ छ। यहाँ $n(U) = 180$ र $n(\\overline{S\\cup M\\cup N}) = 20$ छ।",
        ),
        step(2, "कम्तीमा एक विषयमा उत्तीर्ण: $n(S\\cup M\\cup N) = 180 - 20 = 160$।"),
        step(3, "सूत्र प्रयोग गर्दा: $160 = 86 + 80 + 76 - 26 - 36 - 32 + x \\implies 160 = 148 + x$।"),
        step(4, "तसर्थ, $x = 160 - 148 = 12$ जना तीनै विषयमा उत्तीर्ण भए।"),
      ],
      en: [
        p(
          "In a survey of 180 students, 86 passed Science, 80 Maths, and 76 Nepali. 26 passed Science & Maths, 36 Maths & Nepali, 32 Science & Nepali, and 20 failed all three. Find how many passed all three.",
        ),
        step(
          1,
          "Let $n(S\\cap M\\cap N) = x$. Given $n(U) = 180$ and $n(\\overline{S\\cup M\\cup N}) = 20$.",
        ),
        step(2, "Students passing at least one subject: $n(S\\cup M\\cup N) = 180 - 20 = 160$."),
        step(
          3,
          "Apply Inclusion-Exclusion: $160 = 86 + 80 + 76 - 26 - 36 - 32 + x \\implies 160 = 148 + x$.",
        ),
        step(4, "Hence $x = 160 - 148 = 12$ students passed all three subjects."),
      ],
    },
  });

  mcq.push(
    await pub("compulsory-mathematics-sets-three-sets", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Math 01 MCQ: Exactly Two Sets Formula", marks: 1, difficulty: 2 },
      body: {
        ne: [p("तीन खप्टिएका समूह $A, B, C$ का लागि 'ठ्याक्कै दुईवटा समूह' मा पर्ने अवयव संख्याको सूत्र कुन हो ?")],
        en: [
          p(
            "For three overlapping sets $A, B, C$, which formula gives the number of elements in exactly two sets?",
          ),
        ],
        options: [
          opt(
            "a",
            "$n(A\\cap B)+n(B\\cap C)+n(C\\cap A) - n(A\\cap B\\cap C)$",
            "$n(A\\cap B)+n(B\\cap C)+n(C\\cap A) - n(A\\cap B\\cap C)$",
          ),
          opt(
            "b",
            "$n(A\\cap B)+n(B\\cap C)+n(C\\cap A) - 2n(A\\cap B\\cap C)$",
            "$n(A\\cap B)+n(B\\cap C)+n(C\\cap A) - 2n(A\\cap B\\cap C)$",
          ),
          opt(
            "c",
            "$n(A\\cap B)+n(B\\cap C)+n(C\\cap A) - 3n(A\\cap B\\cap C)$",
            "$n(A\\cap B)+n(B\\cap C)+n(C\\cap A) - 3n(A\\cap B\\cap C)$",
          ),
          opt("d", "$n(A\\cap B)+n(B\\cap C)+n(C\\cap A)$", "$n(A\\cap B)+n(B\\cap C)+n(C\\cap A)$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "प्रत्येक दुई-समूह प्रतिच्छेदनभित्र $n(A\\cap B\\cap C)$ एक-एक पटक पर्ने भएकाले कुल ३ पटक घटाइनुपर्छ।",
            en: "The triple intersection appears once inside each of the 3 pair intersections, so $3n(A\\cap B\\cap C)$ must be subtracted.",
          },
          b: {
            ne: "२ पटक मात्र घटाउँदा तीनवटैको साझा भाग १ पटक बाँकी रहन्छ।",
            en: "Subtracting $2n(A\\cap B\\cap C)$ still leaves the triple intersection counted once.",
          },
          d: {
            ne: "यसले तीनवटैको साझा भागलाई ३ पटक दोहोर्याएर गन्छ।",
            en: "This counts the triple intersection 3 times instead of removing it.",
          },
        }),
        explanation: {
          ne: [
            p(
              "प्रत्येक $n_o(A\\cap B) = n(A\\cap B) - n(A\\cap B\\cap C)$ हुने भएकाले तीनै जोड्दा $3n(A\\cap B\\cap C)$ घट्छ।",
            ),
          ],
          en: [
            p(
              "Each strict pair is $n(A\\cap B) - n(A\\cap B\\cap C)$, so summing the three subtracts $3n(A\\cap B\\cap C)$.",
            ),
          ],
        },
      },
    }),
  );

  // ── Ch 2: Compound Interest ────────────────────────────────────────────────
  await pub("compulsory-mathematics-compound-interest", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 02 Lesson: Annual, Semi-Annual & Quarterly Compound Interest" },
    body: {
      ne: [
        p(
          "चक्रवृद्धि ब्याज (Compound Interest) मा प्रत्येक अवधिको अन्त्यमा प्राप्त ब्याजलाई साँवा $P$ मा जोडेर अर्को अवधिका लागि नयाँ साँवा बनाइन्छ। एसईई प्रश्न नं. २ मा ५ अङ्कका समस्या यही पाठबाट सोधिन्छन्।",
        ),
        callout(
          "keyPoint",
          "ब्याज वर्षमा $k$ पटक गणना गर्दा दर $R/k$ र समय $kT$ हुन्छ: वार्षिक ($k=1$), अर्धवार्षिक ($k=2$), त्रैमासिक ($k=4$)।",
        ),
        h("प्रमुख अवस्थाहरू"),
        list([
          "वार्षिक चक्रवृद्धि मिश्रधन: $CA = P\\left(1 + \\frac{R}{100}\\right)^T$",
          "अर्धवार्षिक चक्रवृद्धि मिश्रधन: $CA = P\\left(1 + \\frac{R}{200}\\right)^{2T}$",
          "त्रैमासिक चक्रवृद्धि मिश्रधन: $CA = P\\left(1 + \\frac{R}{400}\\right)^{4T}$",
          "$T$ वर्ष र $M$ महिना हुँदा: $CA = P\\left(1 + \\frac{R}{100}\\right)^T \\left(1 + \\frac{MR}{1200}\\right)$",
        ]),
        callout(
          "commonMistake",
          "अर्धवार्षिक ब्याज गणना गर्दा समय $2T$ मात्र होइन दरलाई पनि $200$ ले भाग गर्न नबिर्सनुहोस्। कर (जस्तै ५%) कट्टा ब्याजमा मात्र गरिन्छ, कुल मिश्रधनमा होइन।",
        ),
      ],
      en: [
        p(
          "In Compound Interest ($CI$), interest earned at the end of each period is added to the principal $P$ to form the new principal for the next period. In SEE, Question 2 carries 5 marks from this chapter.",
        ),
        callout(
          "keyPoint",
          "Compounding $k$ times per year divides the rate by $k$ and multiplies time by $k$: Annual ($k=1$), Semi-annual ($k=2$), Quarterly ($k=4$).",
        ),
        h("Standard Compounding Cases"),
        list([
          "Annual compounding: $CA = P\\left(1 + \\frac{R}{100}\\right)^T$",
          "Semi-annual compounding: $CA = P\\left(1 + \\frac{R}{200}\\right)^{2T}$",
          "Quarterly compounding: $CA = P\\left(1 + \\frac{R}{400}\\right)^{4T}$",
          "$T$ years and $M$ months: $CA = P\\left(1 + \\frac{R}{100}\\right)^T \\left(1 + \\frac{MR}{1200}\\right)$",
        ]),
        callout(
          "commonMistake",
          "When compounding semi-annually or quarterly, adjust both the denominator ($200$ or $400$) and the exponent ($2T$ or $4T$). Any interest tax applies only to $CI$, never to $CA$.",
        ),
      ],
    },
  });

  await pub("compulsory-mathematics-compound-interest", "note", {
    kind: "note",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 02 Formula Sheet: Compound Interest" },
    body: {
      ne: [
        table(
          ["प्रकार", "चक्रवृद्धि मिश्रधन ($CA$)", "चक्रवृद्धि ब्याज ($CI$)"],
          [
            ["वार्षिक", "$P(1+R/100)^T$", "$P[(1+R/100)^T - 1]$"],
            ["अर्धवार्षिक", "$P(1+R/200)^{2T}$", "$P[(1+R/200)^{2T} - 1]$"],
            ["त्रैमासिक", "$P(1+R/400)^{4T}$", "$P[(1+R/400)^{4T} - 1]$"],
            ["फरक वार्षिक दर", "$P(1+R_1/100)(1+R_2/100)$", "$CA - P$"],
            [
              "$2$ वर्षको $CI - SI$",
              "$\\text{साधारण र चक्रवृद्धिको अन्तर}$",
              "$P\\left(\\frac{R}{100}\\right)^2$",
            ],
          ],
          "चक्रवृद्धि ब्याज सूत्र तालिका",
        ),
      ],
      en: [
        table(
          ["Compounding", "Compound Amount ($CA$)", "Compound Interest ($CI$)"],
          [
            ["Annual", "$P(1+R/100)^T$", "$P[(1+R/100)^T - 1]$"],
            ["Semi-Annual", "$P(1+R/200)^{2T}$", "$P[(1+R/200)^{2T} - 1]$"],
            ["Quarterly", "$P(1+R/400)^{4T}$", "$P[(1+R/400)^{4T} - 1]$"],
            ["Varying rates", "$P(1+R_1/100)(1+R_2/100)$", "$CA - P$"],
            ["2-yr difference ($CI - SI$)", "Same $P, R$, $T=2$", "$P\\left(\\frac{R}{100}\\right)^2$"],
          ],
          "Compound Interest Quick Reference",
        ),
      ],
    },
  });

  await pub("compulsory-mathematics-compound-interest", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 02 Example: Semi-Annual CI & Finding Time" },
    body: {
      ne: [
        p(
          "रु. ८०,००० को प्रतिवर्ष १०% दरमा २ वर्षको अर्धवार्षिक चक्रवृद्धि ब्याज कति हुन्छ ? साथै वार्षिक दरमा सोही साँवाको मिश्रधन कति वर्षमा रु. १,०६,४८० होला ?",
        ),
        step(1, "अर्धवार्षिकमा $P = 80000$, $R = 10\\%$, $T = 2$ वर्ष $\\implies 2T = 4$ पटक ब्याज गणना हुन्छ।"),
        step(
          2,
          "$CI = 80000\\left[(1 + \\frac{10}{200})^4 - 1\\right] = 80000[(1.05)^4 - 1] = 80000 \\times 0.21550625 = \\text{रु. } 17,240.50$।",
        ),
        step(
          3,
          "वार्षिक दरमा समय $T$ निकाल्न: $106480 = 80000(1.1)^T \\implies \\frac{106480}{80000} = 1.331 = (1.1)^3$।",
        ),
        step(4, "आधार समान भएकाले समय $T = 3$ वर्ष हुन्छ।"),
      ],
      en: [
        p(
          "Find the semi-annual CI on Rs. 80,000 for 2 years at 10% p.a. Also find in how many years Rs. 80,000 amounts to Rs. 1,06,480 at 10% p.a. compounded annually.",
        ),
        step(
          1,
          "For semi-annual compounding: $P = 80000$, $R = 10\\%$, $T = 2\\text{ yrs} \\implies$ interest is calculated $2T = 4$ times.",
        ),
        step(
          2,
          "$CI = 80000\\left[(1 + \\frac{10}{200})^4 - 1\\right] = 80000[(1.05)^4 - 1] = \\text{Rs. } 17,240.50$.",
        ),
        step(3, "For annual time $T$: $106480 = 80000(1.1)^T \\implies 1.331 = (1.1)^T$."),
        step(4, "Since $(1.1)^3 = 1.331$, we get $T = 3$ years."),
      ],
    },
  });

  mcq.push(
    await pub("compulsory-mathematics-compound-interest", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Math 02 MCQ: Semi-Annual Calculation Periods", marks: 1, difficulty: 1 },
      body: {
        ne: [p("अर्धवार्षिक चक्रवृद्धि ब्याजअनुसार २ वर्ष ६ महिनामा कति पटक ब्याजको गणना गरिन्छ ?")],
        en: [
          p("Under semi-annual compounding, how many times is interest calculated in 2 years and 6 months?"),
        ],
        options: [
          opt("a", "$2$ पटक", "$2$ times"),
          opt("b", "$4$ पटक", "$4$ times"),
          opt("c", "$5$ पटक", "$5$ times"),
          opt("d", "$10$ पटक", "$10$ times"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "यो वार्षिक गणना जस्तो मात्र भयो।", en: "That counts full years only." },
          b: {
            ne: "२ वर्षमा ४ पटक हुन्छ, थप ६ महिना बाँकी छ।",
            en: "2 years gives 4 half-years; 6 months adds 1 more period.",
          },
          d: { ne: "१० त्रैमासिक (३-३ महिनामा) गणना हुन्छ।", en: "10 would be quarterly periods." },
        }),
        explanation: {
          ne: [p("२ वर्ष ६ महिना $= 2.5$ वर्ष, प्रत्येक ६ महिनामा गणना हुँदा $2 \\times 2.5 = 5$ पटक हुन्छ।")],
          en: [
            p("2 years 6 months $= 2.5$ years; semi-annual compounding occurs $2 \\times 2.5 = 5$ times."),
          ],
        },
      },
    }),
  );

  await pub("compulsory-mathematics-compound-interest", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "SEE Math 02 Numeric: 2-Year Annual CI", marks: 2, difficulty: 2 },
    body: {
      ne: [p("रु. १०,००० को प्रतिवर्ष १०% दरले २ वर्षमा हुने वार्षिक चक्रवृद्धि ब्याज कति रुपैयाँ हुन्छ ?")],
      en: [p("Calculate the annual compound interest on Rs. 10,000 for 2 years at 10% p.a.")],
    },
    answer: {
      type: "numeric",
      value: 2100,
      tolerance: 0.5,
      unit: "Rs.",
      explanation: {
        ne: [p("$CI = 10000[(1.1)^2 - 1] = 10000(1.21 - 1) = \\text{रु. } 2100$।")],
        en: [p("$CI = 10000[(1.1)^2 - 1] = 10000(0.21) = \\text{Rs. } 2100$")],
      },
    },
  });

  // ── Ch 3: Population Growth & Compound Depreciation ────────────────────────
  await pub("math-03-growth-depreciation", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 03 Lesson: Population Growth & Compound Depreciation" },
    body: {
      ne: [
        p(
          "जनसङ्ख्या चक्रवृद्धि दरले बढ्दछ भने सवारीसाधन वा मेसिनको मूल्य प्रत्येक वर्ष घट्दै जान्छ जसलाई चक्रवृद्धि ह्रास (Compound Depreciation) भनिन्छ।",
        ),
        h("जनसङ्ख्या वृद्धि (Population Growth)"),
        m("P_T = P_0\\left(1 + \\frac{R}{100}\\right)^T"),
        p(
          "बसाइँसराइ समेत हुँदा $T$ वर्षपछिको जनसङ्ख्यामा आप्रवासी ($I$) जोडिन्छ र बाहिरिएका ($E$) घटाइन्छ: $P_{\\text{net}} = P_0\\left(1 + \\frac{R}{100}\\right)^T + I - E$।",
        ),
        h("चक्रवृद्धि मूल्यह्रास (Compound Depreciation)"),
        m("V_T = V_0\\left(1 - \\frac{R}{100}\\right)^T, \\qquad \\text{कुल ह्रास} = V_0 - V_T"),
        callout(
          "commonMistake",
          "यदि $T$ वर्षअघिको जनसङ्ख्या $P_0$ सोधिएको छ र हालको $P_T$ दिइएको छ भने $P_T$ लाई भाग गर्नुपर्छ, घटाउने होइन।",
        ),
      ],
      en: [
        p(
          "While population increases at a compound rate, assets such as buses, machines, and computers lose value over time via Compound Depreciation.",
        ),
        h("Compound Population Growth"),
        m("P_T = P_0\\left(1 + \\frac{R}{100}\\right)^T"),
        p(
          "When migration occurs at the end of the period, add in-migrants ($I$) and subtract out-migrants ($E$): $P_{\\text{final}} = P_T + I - E$.",
        ),
        h("Compound Depreciation"),
        m("V_T = V_0\\left(1 - \\frac{R}{100}\\right)^T, \\qquad \\text{Depreciated Amount} = V_0 - V_T"),
        callout(
          "commonMistake",
          "Do not confuse $V_T = V_0(1 - R/100)^T$ with growth's $+$ sign, and remember that total profit/loss on a vehicle includes any income earned during operation.",
        ),
      ],
    },
  });

  await pub("math-03-growth-depreciation", "note", {
    kind: "note",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 03 Formula Sheet: Growth & Depreciation" },
    body: {
      ne: [
        table(
          ["विषय", "सूत्र", "सङ्केत"],
          [
            ["चक्रवृद्धि वृद्धि", "$P_T = P_0(1 + R/100)^T$", "$P_0$ सुरुको, $P_T$ $T$ वर्षपछिको"],
            ["फरक वार्षिक दर", "$P_T = P_0(1+R_1/100)(1+R_2/100)$", "वार्षिक दर फरक हुँदा"],
            ["चक्रवृद्धि ह्रास", "$V_T = V_0(1 - R/100)^T$", "$V_0$ खरिद मूल्य, $V_T$ बिक्री मूल्य"],
            ["ह्रास रकम", "$D = V_0 - V_T$", "मूल्यमा आएको कुल कमी"],
          ],
        ),
      ],
      en: [
        table(
          ["Concept", "Formula", "Variables"],
          [
            ["Population Growth", "$P_T = P_0(1 + R/100)^T$", "$P_0$: initial, $R\\%$: annual growth"],
            ["Different Annual Rates", "$P_T = P_0(1+R_1/100)(1+R_2/100)$", "$R_1, R_2$: annual rates"],
            [
              "Compound Depreciation",
              "$V_T = V_0(1 - R/100)^T$",
              "$V_0$: purchase price, $V_T$: value after $T$ yrs",
            ],
            ["Total Depreciation", "$D = V_0 - V_T$", "Net value lost"],
          ],
        ),
      ],
    },
  });

  await pub("math-03-growth-depreciation", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 03 Example: Depreciated Minibus Sale" },
    body: {
      ne: [
        p(
          "रु. ४०,००,००० मा किनेको मिनीबस ३ वर्ष चलाउँदा रु. १५,००,००० आम्दानी भयो। प्रतिवर्ष १५% ह्रास भए ३ वर्षपछि बस बेच्दा कुल कति प्रतिशत नाफा वा नोक्सान हुन्छ ?",
        ),
        step(1, "दिएको: $V_0 = 40,00,000$, $R = 15\\%$, $T = 3$ वर्ष, आम्दानी $= 15,00,000$।"),
        step(
          2,
          "३ वर्षपछिको मूल्य: $V_3 = 4000000(1 - 0.15)^3 = 4000000 \\times 0.614125 = \\text{रु. } 24,56,500$।",
        ),
        step(3, "कुल प्राप्ति $= 24,56,500 + 15,00,000 = \\text{रु. } 39,56,500$।"),
        step(
          4,
          "कुल नोक्सान $= 40,00,000 - 39,56,500 = \\text{रु. } 43,500 \\implies \\frac{43500}{4000000}\\times 100\\% = 1.0875\\%$ नोक्सान।",
        ),
      ],
      en: [
        p(
          "A minibus is bought for Rs. 40,00,000 and earns Rs. 15,00,000 over 3 years. If it depreciates at 15% p.a. and is sold after 3 years, find the overall profit or loss percentage.",
        ),
        step(1, "Given $V_0 = 40,00,000$, $R = 15\\%$, $T = 3$ yrs, operating income $= 15,00,000$."),
        step(
          2,
          "Value after 3 years: $V_3 = 4000000(0.85)^3 = 4000000 \\times 0.614125 = \\text{Rs. } 24,56,500$.",
        ),
        step(3, "Total return $= 24,56,500 + 15,00,000 = \\text{Rs. } 39,56,500$."),
        step(4, "Overall loss $= 43,500 \\implies \\frac{43500}{4000000}\\times 100\\% = 1.0875\\%$ loss."),
      ],
    },
  });

  saq.push(
    await pub("math-03-growth-depreciation", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "SEE Math 03 SAQ: Motorcycle Depreciation", marks: 3, difficulty: 2 },
      body: {
        ne: [
          p(
            "रु. २,५०,००० मा किनेको मोटरसाइकलको मूल्य वार्षिक १०% दरले घट्छ भने २ वर्षपछिको मूल्य र कुल ह्रास रकम पत्ता लगाउनुहोस्।",
          ),
        ],
        en: [
          p(
            "A motorcycle costs Rs. 2,50,000 and depreciates at 10% p.a. Find its value after 2 years and total depreciation.",
          ),
        ],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "$V_2 = 250000(1 - 0.1)^2 = \\text{रु. } 2,02,500$ र कुल ह्रास $= 250000 - 202500 = \\text{रु. } 47,500$।",
            ),
          ],
          en: [
            p(
              "$V_2 = 250000(0.9)^2 = \\text{Rs. } 2,02,500$, and total depreciation $= \\text{Rs. } 47,500$.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "सही सूत्र $V_T = V_0(1 - R/100)^T$ र मान स्थापना",
            "Correct formula $V_T = V_0(1 - R/100)^T$ and substitution",
          ),
          schemeStep(
            1,
            "$V_2 = \\text{रु. } 2,02,500$ सही गणना",
            "Accurate computation $V_2 = \\text{Rs. } 2,02,500$",
          ),
          schemeStep(1, "कुल ह्रास $= \\text{रु. } 47,500$", "Total depreciation $= \\text{Rs. } 47,500$"),
        ],
      },
    }),
  );

  // ── Ch 4: Currency & Exchange Rate ─────────────────────────────────────────
  await pub("math-04-currency-exchange", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 04 Lesson: Buying Rate, Selling Rate & Devaluation" },
    body: {
      ne: [
        p("बैंकले विदेशी मुद्रा किन्दा र बेच्दा फरक दर लागू गर्छ। बैंकको दृष्टिकोणबाट नियम सधैँ सम्झनुहोस्:"),
        list([
          "**खरिद दर (Buying Rate):** जब ग्राहकले विदेशी मुद्रा (जस्तै USD) दिएर नेपाली रुपैयाँ लिन्छ, बैंकले विदेशी मुद्रा किनेको हुन्छ — त्यसैले **खरिद दर** प्रयोग हुन्छ।",
          "**बिक्री दर (Selling Rate):** जब ग्राहकले नेपाली रुपैयाँ दिएर विदेशी मुद्रा लिन्छ, बैंकले विदेशी मुद्रा बेचेको हुन्छ — त्यसैले **बिक्री दर** प्रयोग हुन्छ।",
          "**नेपाली मुद्राको अवमूल्यन / अधिमूल्यन (Devaluation / Revaluation):** पहिले $1$ विदेशी एकाइ = रु. $R_{\\text{old}}$ बाट रु. $R_{\\text{new}}$ भएमा दर बढ्नु नेपाली रुपैयाँको अवमूल्यन हो: $\\% = \\frac{|R_{\\text{new}} - R_{\\text{old}}|}{R_{\\text{old}}} \\times 100\\%$।",
        ]),
        callout(
          "tip",
          "यदि बैंकले विनिमयमा $c\\%$ कमिसन लिन्छ भने ग्राहकले विदेशी मुद्रा किन्दा कमिसन थप्नुपर्छ र बेच्दा प्राप्त रकमबाट कमिसन घटाउनुपर्छ।",
        ),
      ],
      en: [
        p("Banks publish two exchange rates from the bank's perspective—Buying Rate and Selling Rate."),
        list([
          "**Buying Rate:** Used when converting foreign currency *into* Nepali Rupees (the bank buys foreign currency from the traveller).",
          "**Selling Rate:** Used when buying foreign currency *using* Nepali Rupees (the bank sells foreign currency to the traveller).",
          "**Devaluation / Revaluation:** When $1$ USD rises from Rs. $R_{\\text{old}}$ to Rs. $R_{\\text{new}}$, more NPR is needed per dollar, so the Nepali Rupee is devalued by $\\frac{R_{\\text{new}} - R_{\\text{old}}}{R_{\\text{old}}} \\times 100\\%$.",
        ]),
        callout(
          "tip",
          "If a bank charges $c\\%$ commission: add $c\\%$ when paying NPR to buy foreign currency, or deduct $c\\%$ when receiving NPR after selling foreign currency.",
        ),
      ],
    },
  });

  await pub("math-04-currency-exchange", "note", {
    kind: "note",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 04 Formula Sheet: Money Exchange" },
    body: {
      ne: [
        table(
          ["लेनदेन", "लागू हुने दर", "गणना"],
          [
            [
              "विदेशी मुद्रा $\\to$ ने.रु.",
              "खरिद दर (Buying)",
              "$\\text{ने.रु.} = \\text{विदेशी रकम} \\times \\text{खरिद दर}$",
            ],
            [
              "ने.रु. $\\to$ विदेशी मुद्रा",
              "बिक्री दर (Selling)",
              "$\\text{विदेशी रकम} = \\frac{\\text{ने.रु.}}{\\text{बिक्री दर}}$",
            ],
            [
              "अवमूल्यन / अधिमूल्यन $\\%$",
              "परिवर्तित बिक्री/मध्य दर",
              "$\\frac{|R_{\\text{new}} - R_{\\text{old}}|}{R_{\\text{old}}} \\times 100\\%$",
            ],
          ],
        ),
      ],
      en: [
        table(
          ["Transaction", "Rate Used", "Formula"],
          [
            [
              "Foreign currency $\\to$ NPR",
              "Buying rate",
              "$\\text{NPR} = \\text{Foreign amount} \\times \\text{Buying rate}$",
            ],
            [
              "NPR $\\to$ Foreign currency",
              "Selling rate",
              "$\\text{Foreign amount} = \\frac{\\text{NPR}}{\\text{Selling rate}}$",
            ],
            [
              "Devaluation / Revaluation %",
              "Old vs New rate",
              "$\\frac{|R_{\\text{new}} - R_{\\text{old}}|}{R_{\\text{old}}} \\times 100\\%$",
            ],
          ],
        ),
      ],
    },
  });

  await pub("math-04-currency-exchange", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 04 Example: Dollar Exchange & 4% Devaluation" },
    body: {
      ne: [
        p(
          "बैंकमा अमेरिकी डलर १ को खरिद दर रु. १३२ र बिक्री दर रु. १३३ छ। (क) रु. ३,३२,५०० बाट कति डलर पाइन्छ ? (ख) १० दिनपछि बिक्री दर रु. १३८.३२ भए ने.रु. कति प्रतिशतले अवमूल्यन भयो ?",
        ),
        step(1, "ने.रु. बाट डलर किन्दा बैंकको बिक्री दर रु. १३३ प्रयोग हुन्छ: $\\frac{332500}{133} = \\$2,500$।"),
        step(2, "दर रु. १३३ बाट रु. १३८.३२ हुँदा वृद्धि $= 138.32 - 133 = \\text{रु. } 5.32$।"),
        step(3, "अवमूल्यन प्रतिशत $= \\frac{5.32}{133} \\times 100\\% = 4\\%$।"),
      ],
      en: [
        p(
          "If USD 1 buying rate is Rs. 132 and selling rate is Rs. 133: (a) How many dollars are obtained for Rs. 3,32,500? (b) If the selling rate becomes Rs. 138.32 after 10 days, find the NPR devaluation %.",
        ),
        step(1, "Converting NPR to USD uses the bank selling rate (133): $\\frac{332500}{133} = \\$2,500$."),
        step(2, "Increase in selling rate $= 138.32 - 133 = \\text{Rs. } 5.32$."),
        step(3, "Devaluation percentage $= \\frac{5.32}{133} \\times 100\\% = 4\\%$."),
      ],
    },
  });

  mcq.push(
    await pub("math-04-currency-exchange", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Math 04 MCQ: Buying Rate Conversion", marks: 1, difficulty: 1 },
      body: {
        ne: [
          p(
            "अमेरिकी डलर १ को खरिद दर रु. १३२ र बिक्री दर रु. १३३ हुँदा २,८०० अमेरिकी डलर बैंकमा साट्दा कति नेपाली रुपैयाँ पाइन्छ ?",
          ),
        ],
        en: [
          p(
            "When USD 1 buying rate is Rs. 132 and selling rate is Rs. 133, how many NPR does a traveller get for USD 2,800?",
          ),
        ],
        options: [
          opt("a", "रु. ३,६९,६००", "Rs. 3,69,600"),
          opt("b", "रु. ३,७२,४००", "Rs. 3,72,400"),
          opt("c", "रु. ३,६४,०००", "Rs. 3,64,000"),
          opt("d", "रु. २,८०,०००", "Rs. 2,80,000"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "यो बिक्री दर १३३ प्रयोग गर्दा आउँछ; बैंकले ग्राहकसँग डलर किन्दा खरिद दर लागू हुन्छ।",
            en: "Uses the selling rate 133; the bank buys USD from the traveller at the buying rate.",
          },
          c: { ne: "$2800 \\times 130$ गलत दर हो।", en: "Uses an incorrect rate of 130." },
          d: { ne: "गलत गुणन।", en: "Incorrect calculation." },
        }),
        explanation: {
          ne: [p("खरिद दरअनुसार $= 2800 \\times 132 = \\text{रु. } 3,69,600$।")],
          en: [p("At buying rate: $2800 \\times 132 = \\text{Rs. } 3,69,600$.")],
        },
      },
    }),
  );

  // ── Ch 5: Area & Volume (Mensuration) ─────────────────────────────────────
  await pub("math-05-mensuration", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 05 Lesson: Pyramids, Cones & Combined Solids" },
    body: {
      ne: [
        p(
          "एसईई गणितमा क्षेत्रमिति (Mensuration) ले कुल १३ अङ्क (प्रश्न नं. ५, ६ र ७) ओगट्छ। यसमा वर्गाकार आधार भएको पिरामिड, सोली, संयुक्त ठोस वस्तु र कोठाको रङ्गरोगन खर्च समावेश हुन्छन्।",
        ),
        h("१. वर्गाकार पिरामिड र सोली"),
        list([
          "पिरामिडको छड्के उचाइ $l = \\sqrt{h^2 + (a/2)^2}$, पार्श्व क्षेत्रफल $LSA = 2al$, कुल सतह $TSA = a^2 + 2al$, आयतन $V = \\frac{1}{3}a^2h$।",
          "सोली (Cone) को छड्के उचाइ $l = \\sqrt{h^2 + r^2}$, वक्रसतह $CSA = \\pi rl$, कुल सतह $TSA = \\pi r(r+l)$, आयतन $V = \\frac{1}{3}\\pi r^2 h$।",
        ]),
        h("२. संयुक्त ठोसको सतह र आयतन नियम"),
        callout(
          "commonMistake",
          "दुई ठोस जोड्दा कुल आयतन जोडिन्छ, तर कुल सतहको क्षेत्रफल निकाल्दा भित्र छोपिएको साझा आधार कहिल्यै नजोड्नुहोस् — बाहिर देखिने सतह मात्र जोड्नुहोस्।",
        ),
      ],
      en: [
        p(
          "Mensuration carries 13 marks in SEE Compulsory Mathematics (Questions 5, 6, and 7): Square-Based Pyramids, Combined Solids, and Cost Estimation of rooms.",
        ),
        h("1. Square-Based Pyramid & Right Circular Cone"),
        list([
          "Pyramid: slant height $l = \\sqrt{h^2 + (a/2)^2}$, $LSA = 2al$, $TSA = a^2 + 2al$, $V = \\frac{1}{3}a^2 h$.",
          "Cone: slant height $l = \\sqrt{h^2 + r^2}$, $CSA = \\pi rl$, $TSA = \\pi r(r + l)$, $V = \\frac{1}{3}\\pi r^2 h$.",
        ]),
        h("2. Golden Rules for Combined Solids"),
        callout(
          "commonMistake",
          "For a composite solid, total Volume is always the sum of part volumes, whereas Total Exposed Surface Area sums ONLY the outer visible faces—never include internal touching bases.",
        ),
      ],
    },
  });

  await pub("math-05-mensuration", "note", {
    kind: "note",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 05 Formula Sheet: Mensuration" },
    body: {
      ne: [
        table(
          ["आकार / संयोजन", "बाहिरी कुल सतह (TSA)", "आयतन ($V$)"],
          [
            ["वर्गाकार पिरामिड", "$a^2 + 2al$", "$\\frac{1}{3}a^2 h$"],
            ["सोली (Cone)", "$\\pi r(r + l)$", "$\\frac{1}{3}\\pi r^2 h$"],
            [
              "बेलना + सोली (तल्लो आधार सहित)",
              "$\\pi r^2 + 2\\pi r h_1 + \\pi rl$",
              "$\\pi r^2\\left(h_1 + \\frac{1}{3}h_2\\right)$",
            ],
            ["अर्धगोला + सोली", "$\\pi r(l + 2r)$", "$\\frac{1}{3}\\pi r^2(h + 2r)$"],
            [
              "प्रिज्म + पिरामिड (खम्बा)",
              "$4ah_1 + 2al$ (तल्लो बाहेक)",
              "$a^2\\left(h_1 + \\frac{1}{3}h_2\\right)$",
            ],
            [
              "कोठाको ४ भित्ता + सिलिङ",
              "$2h(l+b) + lb - \\text{झ्याल/ढोका}$",
              "$\\text{खर्च} = \\text{क्षेत्रफल} \\times \\text{दर}$",
            ],
          ],
        ),
      ],
      en: [
        table(
          ["Shape / Solid", "Exposed Surface Area (TSA)", "Volume ($V$)"],
          [
            ["Square Pyramid", "$a^2 + 2al$", "$\\frac{1}{3}a^2 h$"],
            ["Right Cone", "$\\pi r(r + l)$", "$\\frac{1}{3}\\pi r^2 h$"],
            [
              "Cylinder + Cone (closed base)",
              "$\\pi r^2 + 2\\pi r h_1 + \\pi rl$",
              "$\\pi r^2\\left(h_1 + \\frac{1}{3}h_2\\right)$",
            ],
            ["Cone + Hemisphere", "$\\pi r(l + 2r)$", "$\\frac{1}{3}\\pi r^2(h + 2r)$"],
            [
              "Prism + Pyramid pillar",
              "$4ah_1 + 2al$ (excluding base)",
              "$a^2\\left(h_1 + \\frac{1}{3}h_2\\right)$",
            ],
            [
              "Room (4 walls + ceiling)",
              "$2h(l+b) + lb - \\text{openings}$",
              "$\\text{Cost} = \\text{Area} \\times \\text{Rate}$",
            ],
          ],
        ),
      ],
    },
  });

  await pub("math-05-mensuration", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 05 Example: Square Pyramid TSA & Cylinder-Cone Solid" },
    body: {
      ne: [
        p(
          "उचाइ ८ से.मि. र आधार भुजा १२ से.मि. भएको वर्गाकार पिरामिडको छड्के उचाइ, कुल सतहको क्षेत्रफल र आयतन निकाल्नुहोस्।",
        ),
        step(1, "दिएको: $a = 12\\text{ cm}$, $h = 8\\text{ cm}$। तसर्थ $\\frac{a}{2} = 6\\text{ cm}$।"),
        step(2, "छड्के उचाइ $l = \\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = 10\\text{ cm}$।"),
        step(3, "कुल सतह $TSA = a^2 + 2al = 12^2 + 2(12)(10) = 144 + 240 = 384\\text{ cm}^2$।"),
        step(4, "आयतन $V = \\frac{1}{3}a^2 h = \\frac{1}{3} \\times 144 \\times 8 = 384\\text{ cm}^3$।"),
      ],
      en: [
        p(
          "Find the slant height, total surface area, and volume of a square-based pyramid with base edge $12\\text{ cm}$ and vertical height $8\\text{ cm}$.",
        ),
        step(1, "Given $a = 12\\text{ cm}$, $h = 8\\text{ cm}$, so $\\frac{a}{2} = 6\\text{ cm}$."),
        step(2, "Slant height $l = \\sqrt{h^2 + (a/2)^2} = \\sqrt{8^2 + 6^2} = 10\\text{ cm}$."),
        step(3, "Total surface area $TSA = a^2 + 2al = 144 + 2(12)(10) = 384\\text{ cm}^2$."),
        step(4, "Volume $V = \\frac{1}{3}a^2 h = \\frac{1}{3}(144)(8) = 384\\text{ cm}^3$."),
      ],
    },
  });

  laq.push(
    await pub("math-05-mensuration", "practice", {
      kind: "question",
      questionType: "written_laq",
      meta: { title: "SEE Math 05 LAQ: Cylinder + Cone Metallic Solid", marks: 4, difficulty: 3 },
      body: {
        ne: [
          p(
            "समान आधार अर्धव्यास $7\\text{ cm}$ भएका बेलना (उचाइ $40\\text{ cm}$) र सोली (उचाइ $24\\text{ cm}$) जोडी बनाइएको धातुको ठोस वस्तुको कुल आयतन र बेलना तथा सोलीको आयतनको अनुपात निकाल्नुहोस्। ($\\pi = \\frac{22}{7}$)",
          ),
        ],
        en: [
          p(
            "A metallic solid combines a cylinder of height $40\\text{ cm}$ and a cone of height $24\\text{ cm}$ on an equal base radius $r = 7\\text{ cm}$. Find its total volume and compare the cylindrical and conical volumes. ($\\pi = \\frac{22}{7}$)",
          ),
        ],
      },
      answer: {
        type: "written_laq",
        modelAnswer: {
          ne: [
            p(
              "बेलनाको आयतन $= 6160\\text{ cm}^3$, सोली $= 1232\\text{ cm}^3$, कुल आयतन $= 7392\\text{ cm}^3$, र अनुपात $= 5:1$।",
            ),
          ],
          en: [
            p(
              "Cylinder volume $= 6160\\text{ cm}^3$, Cone volume $= 1232\\text{ cm}^3$, Total $= 7392\\text{ cm}^3$, Ratio $= 5:1$.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "बेलनाको आयतन $\\pi r^2 h_1 = 6160\\text{ cm}^3$",
            "Cylinder volume $\\pi r^2 h_1 = 6160\\text{ cm}^3$",
          ),
          schemeStep(
            1,
            "सोलीको आयतन $\\frac{1}{3}\\pi r^2 h_2 = 1232\\text{ cm}^3$",
            "Cone volume $\\frac{1}{3}\\pi r^2 h_2 = 1232\\text{ cm}^3$",
          ),
          schemeStep(1, "कुल आयतन $= 6160 + 1232 = 7392\\text{ cm}^3$", "Total volume $= 7392\\text{ cm}^3$"),
          schemeStep(1, "अनुपात $6160:1232 = 5:1$", "Volume comparison ratio $= 5:1$"),
        ],
      },
    }),
  );

  // ── Ch 6: Sequence & Series ────────────────────────────────────────────────
  await pub("math-06-sequence-series", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 06 Lesson: Arithmetic & Geometric Progressions" },
    body: {
      ne: [
        p("क्रमागत पदहरूबिच समान अन्तर ($d$) भए समान्तर श्रेणी (AP) र समान अनुपात ($r$) भए गुणोत्तर श्रेणी (GP) बन्छ।"),
        table(
          ["प्रकार", "सामान्य पद ($t_n$)", "योगफल ($S_n$)", "$n$ औँ मध्यमा (Means)"],
          [
            [
              "समान्तर (AP)",
              "$a + (n-1)d$",
              "$\\frac{n}{2}[2a + (n-1)d]$",
              "$d = \\frac{b-a}{n+1},\\; m_k = a + kd$",
            ],
            [
              "गुणोत्तर (GP)",
              "$a r^{n-1}$",
              "$\\frac{a(r^n - 1)}{r - 1}\\;(r\\neq 1)$",
              "$r = \\left(\\frac{b}{a}\\right)^{\\frac{1}{n+1}},\\; m_k = ar^k$",
            ],
          ],
        ),
        callout(
          "keyPoint",
          "कुनै दुई धनात्मक सङ्ख्या $a$ र $b$ का लागि समान्तर मध्यमा $AM = \\frac{a+b}{2}$ र गुणोत्तर मध्यमा $GM = \\sqrt{ab}$ सधैँ $AM \\ge GM$ हुन्छ।",
        ),
      ],
      en: [
        p(
          "An Arithmetic Progression (AP) changes by a constant common difference $d$, whereas a Geometric Progression (GP) changes by a constant common ratio $r$.",
        ),
        table(
          ["Progression", "General Term ($t_n$)", "Sum ($S_n$)", "$n$ Means between $a$ and $b$"],
          [
            [
              "Arithmetic (AP)",
              "$a + (n-1)d$",
              "$\\frac{n}{2}[2a + (n-1)d]$",
              "$d = \\frac{b-a}{n+1},\\; m_k = a + kd$",
            ],
            [
              "Geometric (GP)",
              "$a r^{n-1}$",
              "$\\frac{a(r^n - 1)}{r - 1}\\;(r\\neq 1)$",
              "$r = \\left(\\frac{b}{a}\\right)^{\\frac{1}{n+1}},\\; m_k = ar^k$",
            ],
          ],
        ),
        callout(
          "keyPoint",
          "For positive numbers $a$ and $b$, the Arithmetic Mean $AM = \\frac{a+b}{2}$ is always greater than or equal to the Geometric Mean $GM = \\sqrt{ab}$.",
        ),
      ],
    },
  });

  await pub("math-06-sequence-series", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 06 Example: Geometric Means & AM vs GM" },
    body: {
      ne: [
        p("३ र २४३ को बिचमा ३ वटा गुणोत्तर मध्यमाहरू राख्दा तेस्रो मध्यमा र दुवैको $AM$ तथा $GM$ को अन्तर कति हुन्छ ?"),
        step(1, "दिएको: $a = 3$, $b = 243$, $n = 3 \\implies r = (243/3)^{1/(3+1)} = 81^{1/4} = 3$।"),
        step(2, "तेस्रो गुणोत्तर मध्यमा $m_3 = a r^3 = 3 \\times 3^3 = 81$।"),
        step(3, "$AM = \\frac{3 + 243}{2} = 123$ र एकल $GM = \\sqrt{3 \\times 243} = \\sqrt{729} = 27$।"),
        step(4, "अन्तर $AM - GM = 123 - 27 = 96$ (अर्थात् $AM$ ठूलो छ)।"),
      ],
      en: [
        p(
          "Three geometric means are inserted between 3 and 243. Find the 3rd mean and compare the single AM and GM between 3 and 243.",
        ),
        step(1, "Given $a = 3$, $b = 243$, $n = 3 \\implies r = (243/3)^{1/4} = 81^{1/4} = 3$."),
        step(2, "3rd geometric mean $m_3 = ar^3 = 3 \\times 27 = 81$."),
        step(3, "Single $AM = \\frac{3 + 243}{2} = 123$, and $GM = \\sqrt{3 \\times 243} = 27$."),
        step(4, "Difference: $AM - GM = 123 - 27 = 96$ (AM is greater by 96)."),
      ],
    },
  });

  mcq.push(
    await pub("math-06-sequence-series", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE Math 06 MCQ: Common Ratio of Geometric Means", marks: 1, difficulty: 2 },
      body: {
        ne: [
          p(
            "पहिलो पद $a$, अन्तिम पद $b$ र तिनको बिचमा $n$ वटा गुणोत्तर मध्यमाहरू हुँदा समान अनुपात $r$ निकाल्ने सूत्र कुन हो ?",
          ),
        ],
        en: [
          p(
            "When $n$ geometric means are inserted between $a$ and $b$, what is the formula for the common ratio $r$?",
          ),
        ],
        options: [
          opt(
            "a",
            "$\\left(\\frac{b}{a}\\right)^{\\frac{1}{n}}$",
            "$\\left(\\frac{b}{a}\\right)^{\\frac{1}{n}}$",
          ),
          opt(
            "b",
            "$\\left(\\frac{b}{a}\\right)^{\\frac{1}{n+1}}$",
            "$\\left(\\frac{b}{a}\\right)^{\\frac{1}{n+1}}$",
          ),
          opt("c", "$\\frac{b-a}{n+1}$", "$\\frac{b-a}{n+1}$"),
          opt("d", "$\\left(\\frac{b}{a}\\right)^{n+1}$", "$\\left(\\frac{b}{a}\\right)^{n+1}$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "$a$ र $b$ सहित जम्मा $n+2$ पद हुन्छन्, $n+1$ होइन।",
            en: "With $a$ and $b$, total terms are $n+2$, giving exponent $\\frac{1}{n+1}$.",
          },
          c: {
            ne: "यो समान्तर श्रेणीको समान अन्तर $d$ को सूत्र हो।",
            en: "That is the common difference $d$ for an AP.",
          },
          d: { ne: "घाताङ्क उल्टो भएको छ।", en: "The exponent is inverted." },
        }),
        explanation: {
          ne: [p("जम्मा पद $n+2$ हुँदा $b = a r^{n+1} \\implies r = (b/a)^{\\frac{1}{n+1}}$।")],
          en: [p("Since $b$ is the $(n+2)$-th term, $b = ar^{n+1} \\implies r = (b/a)^{\\frac{1}{n+1}}$.")],
        },
      },
    }),
  );

  // ── Ch 7: Quadratic Equations ──────────────────────────────────────────────
  await pub("math-07-quadratic-equations", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 07 Lesson: Quadratic Formula & Word Problems" },
    body: {
      ne: [
        p("मानक वर्ग समीकरण $ax^2 + bx + c = 0$ ($a \\neq 0$) का दुई मूलहरू श्रीधराचार्य सूत्रबाट निस्कन्छन्:"),
        m("x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"),
        list([
          "विभेदक $D = b^2 - 4ac > 0$: दुई भिन्न वास्तविक मूल",
          "$D = 0$: दुई बराबर वास्तविक मूल",
          "$D < 0$: वास्तविक मूल हुँदैनन्",
        ]),
        callout(
          "tip",
          "आयताकार जग्गा वा उमेर सम्बन्धी शाब्दिक समस्यामा परिमिति र क्षेत्रफलको सम्बन्धबाट वर्ग समीकरण बनाई ऋणात्मक लम्बाइ अस्वीकार गर्नुपर्छ।",
        ),
      ],
      en: [
        p("Any quadratic equation $ax^2 + bx + c = 0$ ($a \\neq 0$) is solved using the quadratic formula:"),
        m("x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"),
        list([
          "$D = b^2 - 4ac > 0$: Two distinct real roots",
          "$D = 0$: Two equal real roots",
          "$D < 0$: No real roots",
        ]),
        callout(
          "tip",
          "In SEE rectangle/age word problems, form the quadratic from perimeter/area equations, factorise cleanly, and reject impossible negative roots.",
        ),
      ],
    },
  });

  await pub("math-07-quadratic-equations", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Math 07 Example: Rectangular Ground Dimensions" },
    body: {
      ne: [
        p("एउटा आयताकार मैदानको परिमिति ६६ मि. र क्षेत्रफल २६० व.मि. छ। लम्बाइ र चौडाइ कति होलान् ?"),
        step(1, "परिमिति $2(l+b)=66 \\implies l+b=33 \\implies b=33-l$।"),
        step(2, "क्षेत्रफल $l(33-l) = 260 \\implies l^2 - 33l + 260 = 0$।"),
        step(3, "$(l - 20)(l - 13) = 0 \\implies l = 20$ वा $13$।"),
        step(4, "लम्बाइ $l = 20\\text{ m}$ र चौडाइ $b = 13\\text{ m}$।"),
      ],
      en: [
        p(
          "The perimeter and area of a rectangular ground are 66 m and 260 sq.m. Find its length and breadth.",
        ),
        step(1, "Perimeter $2(l+b) = 66 \\implies b = 33 - l$."),
        step(2, "Area $l(33 - l) = 260 \\implies l^2 - 33l + 260 = 0$."),
        step(3, "Factoring: $(l - 20)(l - 13) = 0 \\implies l = 20$ or $13$."),
        step(4, "Taking $l > b$: Length $= 20\\text{ m}$, Breadth $= 13\\text{ m}$."),
      ],
    },
  });

  laq.push(
    await pub("math-07-quadratic-equations", "practice", {
      kind: "question",
      questionType: "written_laq",
      meta: { title: "SEE Math 07 LAQ: Rectangular Field Plot Division", marks: 4, difficulty: 3 },
      body: {
        ne: [
          p(
            "एउटा आयताकार जग्गाको परिमिति ६६ मि. र क्षेत्रफल २६० वर्ग मि. छ। उक्त जग्गाको लम्बाइ-चौडाइ पत्ता लगाई (१३ मि. × ४ मि.) का कतिवटा बराबर टुक्रा पार्न सकिएला, निकाल्नुहोस्।",
          ),
        ],
        en: [
          p(
            "A rectangular field has perimeter 66 m and area 260 sq.m. Find its dimensions and calculate how many $(13\\text{ m} \\times 4\\text{ m})$ plots can be divided from it.",
          ),
        ],
      },
      answer: {
        type: "written_laq",
        modelAnswer: {
          ne: [
            p(
              "समीकरण $l^2 - 33l + 260 = 0$ बाट लम्बाइ $= 20\\text{ m}$ र चौडाइ $= 13\\text{ m}$ निस्कन्छ। जम्मा टुक्रा $= \\frac{260}{52} = 5$ वटा।",
            ),
          ],
          en: [
            p(
              "Solving $l^2 - 33l + 260 = 0$ yields $l = 20\\text{ m}$ and $b = 13\\text{ m}$. Number of plots $= \\frac{260}{13 \\times 4} = 5$.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "$l+b=33$ र $lb=260$ बाट वर्ग समीकरण $l^2-33l+260=0$ निर्माण",
            "Form $l+b=33$ and $l^2 - 33l + 260 = 0$",
          ),
          schemeStep(
            2,
            "लम्बाइ $20\\text{ m}$ र चौडाइ $13\\text{ m}$ समाधान",
            "Solve to get $l = 20\\text{ m}$ and $b = 13\\text{ m}$",
          ),
          schemeStep(
            1,
            "जग्गाका टुक्रा $= \\frac{260}{52} = 5$ वटा",
            "Divide total area by $52\\text{ m}^2$ to get $5$ plots",
          ),
        ],
      },
    }),
  );

  return { mockItemIds: { mcq, saq, laq } };
}

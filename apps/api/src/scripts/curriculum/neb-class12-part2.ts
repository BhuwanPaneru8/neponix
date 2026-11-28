import type { ContentService } from "../../modules/content/service.js";
import {
  list,
  m,
  opt,
  p,
  publishItemIfMissing,
  type SeedStats,
  type StaffPool,
  schemeStep,
  table,
  whyWrong,
} from "./helpers.js";
import type { MathsSeedOutput } from "./see-maths-part1.js";

export interface Neb12Part2Pools {
  mathsMock: MathsSeedOutput["mockItemIds"];
  computerMock: MathsSeedOutput["mockItemIds"];
}

export async function seedNebClass12Part2(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<Neb12Part2Pools> {
  const n = (code: string) => {
    const id = nodes.get(code);
    if (!id) throw new Error(`Missing Class 12 node: ${code}`);
    return id;
  };
  const pub = (
    nodeCode: string,
    role: "lesson" | "note" | "example" | "practice",
    item: Parameters<typeof publishItemIfMissing>[4],
  ) => publishItemIfMissing(content, people, n(nodeCode), role, item, stats, existingTitles);

  const matMcq: string[] = [];
  const matSaq: string[] = [];
  const matLaq: string[] = [];
  const csMcq: string[] = [];
  const csSaq: string[] = [];
  const csLaq: string[] = [];

  // ── Mathematics 12 Unit 2 & Unit 3 ─────────────────────────────────────────
  await pub("c12-mat-geo-vectors", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Math 02 Lesson: Conic Sections, 3D Geometry & Row-Equivalent Matrices" },
    body: {
      ne: [
        table(
          ["शङ्कु परिच्छेद (Conic)", "मानक समीकरण", "उत्केन्द्रता ($e$) र नाभिलम्ब"],
          [
            ["पारबोला (Parabola)", "$y^2 = 4ax$", "$e = 1,\\; \\text{Latus Rectum} = 4a$"],
            [
              "अण्डाकार (Ellipse)",
              "$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1\\;(a>b)$",
              "$e = \\sqrt{1 - \\frac{b^2}{a^2}} < 1,\\; LR = \\frac{2b^2}{a}$",
            ],
            [
              "अतिपारबोला (Hyperbola)",
              "$\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$",
              "$e = \\sqrt{1 + \\frac{b^2}{a^2}} > 1,\\; LR = \\frac{2b^2}{a}$",
            ],
          ],
          "कक्षा १२ शङ्कु परिच्छेद सारांश",
        ),
        p(
          "**३डी ज्यामिति र समतल:** दिक्कोज्या $(l,m,n)$ ले $l^2+m^2+n^2 = 1$ सन्तुष्ट गर्छ; समतल $ax+by+cz+d=0$ को अभिलम्ब $\\vec{n} = (a,b,c)$ हुन्छ।",
        ),
      ],
      en: [
        table(
          ["Conic Section", "Standard Equation", "Eccentricity ($e$) & Latus Rectum"],
          [
            ["Parabola", "$y^2 = 4ax$", "$e = 1,\\; LR = 4a$"],
            [
              "Ellipse",
              "$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1\\;(a>b)$",
              "$e = \\sqrt{1 - b^2/a^2} < 1,\\; LR = \\frac{2b^2}{a}$",
            ],
            [
              "Hyperbola",
              "$\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$",
              "$e = \\sqrt{1 + b^2/a^2} > 1,\\; LR = \\frac{2b^2}{a}$",
            ],
          ],
          "NEB Class 12 Conic Sections Quick Reference",
        ),
        p(
          "**3D Direction Cosines & Planes:** $l^2 + m^2 + n^2 = 1$; normal to $ax + by + cz + d = 0$ is $\\langle a, b, c\\rangle$; Gauss-Jordan row operations solve systems $AX = B$.",
        ),
      ],
    },
  });

  matMcq.push(
    await pub("c12-mat-geo-vectors", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "NEB 12 Math 02 MCQ: Eccentricity of Standard Ellipse", marks: 1, difficulty: 1 },
      body: {
        ne: [
          p(
            "दीर्घवृत्त (Ellipse) $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ को उत्केन्द्रता (Eccentricity) $e$ कति हुन्छ ?",
          ),
        ],
        en: [p("What is the eccentricity $e$ of the ellipse $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$?")],
        options: [
          opt("a", "$\\frac{4}{5}$", "$\\frac{4}{5}$"),
          opt("b", "$\\frac{3}{5}$", "$\\frac{3}{5}$"),
          opt("c", "$\\frac{5}{4}$", "$\\frac{5}{4}$"),
          opt("d", "$\\frac{9}{25}$", "$\\frac{9}{25}$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "$b/a = 4/5$ हो, $e$ होइन।", en: "$4/5$ equals $b/a$, not $e$." },
          c: { ne: "दीर्घवृत्तको उत्केन्द्रता सधैँ $1$ भन्दा कम हुन्छ।", en: "An ellipse always has $e < 1$." },
          d: { ne: "वर्गमूल निकाल्न छुटेको छ।", en: "$9/25$ equals $e^2$, forgot square root." },
        }),
        explanation: {
          ne: [p("$a^2 = 25, b^2 = 16 \\implies e = \\sqrt{1 - \\frac{16}{25}} = \\frac{3}{5}$।")],
          en: [p("$e = \\sqrt{1 - b^2/a^2} = \\sqrt{1 - 16/25} = \\frac{3}{5}$.")],
        },
      },
    }),
  );

  await pub("c12-mat-geo-vectors", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "NEB 12 Math Numeric: Parabola Latus Rectum Length", marks: 2, difficulty: 1 },
    body: {
      ne: [p("पारबोला $y^2 = 12x$ को नाभिलम्ब (Latus Rectum) को लम्बाइ कति हुन्छ ?")],
      en: [p("Find the length of the latus rectum of the parabola $y^2 = 12x$.")],
    },
    answer: {
      type: "numeric",
      value: 12,
      tolerance: 0.01,
      explanation: {
        ne: [p("$y^2 = 4ax$ सँग तुलना गर्दा नाभिलम्ब $= 4a = 12$।")],
        en: [p("Comparing with $y^2 = 4ax$, latus rectum length equals $4a = 12$.")],
      },
    },
  });

  matSaq.push(
    await pub("c12-mat-geo-vectors", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "NEB 12 Math 02 SAQ: 3D Vector Direction Cosines", marks: 3, difficulty: 2 },
      body: {
        ne: [
          p(
            "भेक्टर $\\vec{v} = 2\\hat{i} - 3\\hat{j} + 6\\hat{k}$ को दिक्कोज्याहरू (Direction Cosines) निकाल्नुहोस् र $l^2+m^2+n^2=1$ जाँच्नुहोस्।",
          ),
        ],
        en: [
          p(
            "Find the direction cosines $(l, m, n)$ of $\\vec{v} = 2\\hat{i} - 3\\hat{j} + 6\\hat{k}$ and verify $l^2 + m^2 + n^2 = 1$.",
          ),
        ],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "$|\\vec{v}| = \\sqrt{4+9+36} = 7$। तसर्थ $(l,m,n) = \\left(\\frac{2}{7}, -\\frac{3}{7}, \\frac{6}{7}\\right)$, र $\\frac{4+9+36}{49} = 1$।",
            ),
          ],
          en: [
            p(
              "$|\\vec{v}| = \\sqrt{2^2+(-3)^2+6^2} = 7$. Direction cosines: $(l,m,n) = (2/7, -3/7, 6/7)$, and $\\frac{4+9+36}{49} = 1$.",
            ),
          ],
        },
        scheme: [
          schemeStep(1, "परिमाण $|\\vec{v}| = 7$ गणना", "Compute magnitude $|\\vec{v}| = 7$"),
          schemeStep(1, "सही दिक्कोज्या $(2/7, -3/7, 6/7)$", "State direction cosines $(2/7, -3/7, 6/7)$"),
          schemeStep(1, "एकाइ वर्ग योग $l^2+m^2+n^2 = 1$ प्रमाण", "Verify $l^2+m^2+n^2 = 49/49 = 1$"),
        ],
      },
    }),
  );

  await pub("c12-mat-calculus", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Math 03 Lesson: L'Hopital Rule, Integration by Parts & First-Order ODEs" },
    body: {
      ne: [
        m(
          "\\int u\\,v\\,dx = u\\int v\\,dx - \\int\\left(\\frac{du}{dx}\\int v\\,dx\\right)dx, \\qquad \\frac{dy}{dx} + P(x)y = Q(x) \\implies y\\cdot I.F. = \\int Q(x)\\cdot I.F.\\,dx + C",
        ),
        p(
          "$\\text{ILATE}$ नियमअनुसार (Inverse, Log, Algebraic, Trig, Exp) $u$ छानिन्छ। समाकलन गुणक $I.F. = e^{\\int P\\,dx}$।",
        ),
      ],
      en: [
        m(
          "\\int u\\,v\\,dx = u\\int v\\,dx - \\int\\left(\\frac{du}{dx}\\int v\\,dx\\right)dx, \\qquad \\frac{dy}{dx} + P(x)y = Q(x) \\implies y\\cdot e^{\\int P\\,dx} = \\int Q\\,e^{\\int P\\,dx}\\,dx + C",
        ),
        p(
          "Covers L'Hopital's Rule for $0/0$ and $\\infty/\\infty$ forms, Partial Fractions integration, Second Derivative concavity/inflection tests, and Variable Separable, Homogeneous & Linear ODEs.",
        ),
      ],
    },
  });

  matMcq.push(
    await pub("c12-mat-calculus", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "NEB 12 Math 03 MCQ: Standard Integral of Inverse Tan Form", marks: 1, difficulty: 1 },
      body: {
        ne: [p("$\\int \\frac{dx}{x^2 + 9}$ को मान कति हुन्छ ?")],
        en: [p("Evaluate $\\int \\frac{dx}{x^2 + 9}$:")],
        options: [
          opt(
            "a",
            "$\\tan^{-1}\\left(\\frac{x}{3}\\right) + C$",
            "$\\tan^{-1}\\left(\\frac{x}{3}\\right) + C$",
          ),
          opt(
            "b",
            "$\\frac{1}{3}\\tan^{-1}\\left(\\frac{x}{3}\\right) + C$",
            "$\\frac{1}{3}\\tan^{-1}\\left(\\frac{x}{3}\\right) + C$",
          ),
          opt(
            "c",
            "$\\frac{1}{9}\\tan^{-1}\\left(\\frac{x}{9}\\right) + C$",
            "$\\frac{1}{9}\\tan^{-1}\\left(\\frac{x}{9}\\right) + C$",
          ),
          opt("d", "$\\ln(x^2 + 9) + C$", "$\\ln(x^2 + 9) + C$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "$\\frac{1}{a}$ गुणक छुटेको छ।", en: "Missing $\\frac{1}{a} = \\frac{1}{3}$ factor." },
          c: { ne: "$a = \\sqrt{9} = 3$, $9$ होइन।", en: "Formula uses $a = 3$, not $a^2 = 9$." },
          d: { ne: "अंशमा $2x$ भए मात्र लघुगणक बन्छ।", en: "Log form needs $2x$ in numerator." },
        }),
        explanation: {
          ne: [
            p(
              "$\\int \\frac{dx}{x^2+a^2} = \\frac{1}{a}\\tan^{-1}\\frac{x}{a} + C$ मा $a=3$ राख्दा $\\frac{1}{3}\\tan^{-1}\\frac{x}{3} + C$।",
            ),
          ],
          en: [p("Using $\\int \\frac{dx}{x^2+a^2} = \\frac{1}{a}\\tan^{-1}\\frac{x}{a} + C$ with $a=3$.")],
        },
      },
    }),
  );

  matMcq.push(
    await pub("c12-mat-calculus", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "NEB 12 Math 03 MCQ: Integrating Factor of Linear ODE", marks: 1, difficulty: 2 },
      body: {
        ne: [
          p(
            "अवकल समीकरण $\\frac{dy}{dx} + \\frac{2}{x}y = x$ को समाकलन गुणक (Integrating Factor) कति हुन्छ ? ($x > 0$)",
          ),
        ],
        en: [p("What is the integrating factor of $\\frac{dy}{dx} + \\frac{2}{x}y = x$ for $x > 0$?")],
        options: [
          opt("a", "$2\\ln x$", "$2\\ln x$"),
          opt("b", "$x^2$", "$x^2$"),
          opt("c", "$e^{2x}$", "$e^{2x}$"),
          opt("d", "$\\frac{1}{x^2}$", "$\\frac{1}{x^2}$"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "चरघाताङ्क $e^{\\int P\\,dx}$ लिन बाकी छ।", en: "Forgot exponentiation $e^{2\\ln x}$." },
          c: {
            ne: "$\\int (2/x)\\,dx = 2\\ln x$, $2x$ होइन।",
            en: "Integral of $2/x$ is $2\\ln x$, not $2x$.",
          },
          d: { ne: "चिह्न धनात्मक छ, त्यसैले $x^{+2}$ हुन्छ।", en: "Coefficient $+2/x$ gives $x^2$, not $x^{-2}$." },
        }),
        explanation: {
          ne: [p("$I.F. = e^{\\int \\frac{2}{x}\\,dx} = e^{\\ln(x^2)} = x^2$।")],
          en: [p("$I.F. = e^{\\int (2/x)\\,dx} = e^{2\\ln x} = x^2$.")],
        },
      },
    }),
  );

  matSaq.push(
    await pub("c12-mat-calculus", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "NEB 12 Math 03 SAQ: Indeterminate Limit via L'Hopital Rule", marks: 3, difficulty: 2 },
      body: {
        ne: [
          p(
            "एल-हस्पितल (L'Hopital's) नियम प्रयोग गरी मान निकाल्नुहोस्: $\\lim_{x\\to 0}\\frac{e^x - 1 - x}{x^2}$",
          ),
        ],
        en: [p("Evaluate using L'Hopital's Rule: $\\lim_{x\\to 0}\\frac{e^x - 1 - x}{x^2}$")],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "रूप $\\frac{0}{0}$: प्रथम अवकलन $\\lim_{x\\to 0}\\frac{e^x - 1}{2x}$ (पुनः $\\frac{0}{0}$); दोस्रो अवकलन $\\lim_{x\\to 0}\\frac{e^x}{2} = \\frac{1}{2}$।",
            ),
          ],
          en: [
            p(
              "$0/0$ form $\\implies \\lim_{x\\to 0}\\frac{e^x - 1}{2x}$ ($0/0$ again) $\\implies \\lim_{x\\to 0}\\frac{e^x}{2} = \\frac{1}{2}$.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "प्रारम्भिक $0/0$ रूप पहिचान र प्रथम अवकलन $\\frac{e^x - 1}{2x}$",
            "Identify $0/0$ and differentiate once",
          ),
          schemeStep(1, "दोस्रो अवकलन $\\frac{e^x}{2}$", "Differentiate second time cleanly"),
          schemeStep(1, "सीमा मान $\\frac{1}{2}$", "Evaluate limit at $x=0$ as $1/2$"),
        ],
      },
    }),
  );

  matLaq.push(
    await pub("c12-mat-calculus", "practice", {
      kind: "question",
      questionType: "written_laq",
      meta: {
        title: "NEB 12 Math 03 LAQ: Solving First-Order Linear Differential Equation",
        marks: 4,
        difficulty: 3,
      },
      body: {
        ne: [p("हल गर्नुहोस्: $x\\frac{dy}{dx} + y = x^3 \\;(x > 0)$")],
        en: [p("Solve the differential equation: $x\\frac{dy}{dx} + y = x^3 \\;(x > 0)$")],
      },
      answer: {
        type: "written_laq",
        modelAnswer: {
          ne: [
            p(
              "मानक रूप $\\frac{dy}{dx} + \\frac{1}{x}y = x^2$। $I.F. = x$। दुवैतिर गुणा गर्दा $\\frac{d}{dx}(xy) = x^3 \\implies xy = \\frac{x^4}{4} + C \\implies y = \\frac{x^3}{4} + \\frac{C}{x}$।",
            ),
          ],
          en: [
            p(
              "Standard form $\\frac{dy}{dx} + \\frac{1}{x}y = x^2$. $I.F. = e^{\\int (1/x)\\,dx} = x$. Multiplying gives $xy = \\int x^3\\,dx = \\frac{x^4}{4} + C$, hence $y = \\frac{x^3}{4} + \\frac{C}{x}$.",
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            "मानक रैखिक रूप $\\frac{dy}{dx} + \\frac{1}{x}y = x^2$",
            "Rewrite in standard form $\\frac{dy}{dx} + Py = Q$",
          ),
          schemeStep(1, "समाकलन गुणक $I.F. = x$", "Compute $I.F. = x$"),
          schemeStep(1, "$xy = \\int x^3\\,dx = \\frac{x^4}{4} + C$", "Integrate product equation cleanly"),
          schemeStep(1, "व्यापक हल $y = \\frac{x^3}{4} + \\frac{C}{x}$", "State general solution explicitly"),
        ],
      },
    }),
  );

  // ── Biology 12 Zoology & Computer Science 12 DBMS/Networking ───────────────
  await pub("c12-bio-zoology", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Bio 02 Lesson: Human Organ Systems, Immunology & Biotechnology" },
    body: {
      ne: [
        list([
          "**पाचन र श्वसन:** मुख (Ptyalin), आमाशय (HCl/Pepsin), सानो आन्द्रा (विलाई अवशोषण); हेमोग्लोबिन अक्सिजन ढुवानी र बोहर प्रभाव।",
          "**हृदय र उत्सर्जन:** SA Node (प्राकृतिक पेसमेकर), $120/80\\text{ mmHg}$ रक्तचाप; नेफ्रोन (Bowman's capsule Ultrafiltration र ADH नियमन)।",
          "**जैवप्रविधि:** Restriction Enzymes (DNA काँटछाँट), Plasmid Vector र PCR प्रवर्धन; खोप र मोनोक्लोनल एन्टिबडी।",
        ]),
      ],
      en: [
        list([
          "**Human Physiology:** Enzymatic digestion, Bohr effect in $\\text{O}_2$ transport, cardiac cycle (SA node pacemaker), nephron counter-current concentration, nerve impulse ($+30\\text{ mV}$ depolarisation), and endocrine feedback.",
          "**Immunity & Biotech:** B-cell humoral vs T-cell cell-mediated immunity, active vs passive immunisation, PCR, and recombinant insulin production.",
        ]),
      ],
    },
  });

  await pub("c12-bio-zoology", "practice", {
    kind: "question",
    questionType: "mcq",
    meta: { title: "NEB 12 Bio 02 MCQ: Functional Structural Unit of Kidney", marks: 1, difficulty: 1 },
    body: {
      ne: [p("मानव मृगौला (Kidney) को संरचनात्मक र कार्यात्मक एकाइ कुन हो ?")],
      en: [p("Which is the structural and functional filtration unit of the human kidney?")],
      options: [
        opt("a", "न्युरोन (Neuron)", "Neuron"),
        opt("b", "नेफ्रोन (Nephron)", "Nephron"),
        opt("c", "अल्भियोलस (Alveolus)", "Alveolus"),
        opt("d", "हेपाटोसाइट (Hepatocyte)", "Hepatocyte"),
      ],
    },
    answer: {
      type: "mcq",
      correct: "b",
      whyWrong: whyWrong({
        a: { ne: "न्युरोन स्नायु प्रणालीको एकाइ हो।", en: "Neuron belongs to the nervous system." },
        c: { ne: "अल्भियोलस फोक्सोको एकाइ हो।", en: "Alveolus is the lung gas-exchange sac." },
        d: { ne: "हेपाटोसाइट कलेजोको कोष हो।", en: "Hepatocyte is a liver cell." },
      }),
      explanation: {
        ne: [p("प्रत्येक मृगौलामा करिब १० लाख नेफ्रोन हुन्छन् जसले रगत छान्दछन्।")],
        en: [p("Nephrons perform glomerular filtration, selective reabsorption, and tubular secretion.")],
      },
    },
  });

  await pub("c12-comp-dbms-net", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 CS 01 Lesson: SQL DDL/DML, 3NF Normalization & OSI 7-Layer Model" },
    body: {
      ne: [
        table(
          ["सामान्यीकरण स्तर", "हटाइने समस्या", "नियम"],
          [
            ["1NF", "दोहोरिएका समूह / मिश्रित मान", "प्रत्येक कोष्ठ परमाणु (Atomic) हुनुपर्छ"],
            ["2NF", "आंशिक निर्भरता (Partial Dependency)", "1NF + सबै गैर-मुख्य स्तम्भ पूर्ण प्राथमिक कुञ्जीमा निर्भर"],
            ["3NF", "संक्रामक निर्भरता (Transitive Dependency)", "2NF + गैर-मुख्य स्तम्भबिच आपसी निर्भरता नहुने"],
          ],
          "RDBMS सामान्यीकरण (Normalization)",
        ),
        p(
          "**नेटवर्किङ र Web Tech II:** OSI ७ तह (Physical, Data Link, Network/Router, Transport/TCP-UDP, Session, Presentation, Application); क्लाइन्ट-साइड JavaScript DOM र सर्भर-साइड PHP (`$_POST`, MySQLi) प्रयोग गरिन्छ।",
        ),
      ],
      en: [
        table(
          ["Normal Form", "Anomaly Eliminated", "Formal Criterion"],
          [
            ["1NF", "Repeating groups / multi-valued cells", "Every column holds atomic values"],
            [
              "2NF",
              "Partial functional dependency",
              "1NF + non-key attributes depend on entire composite key",
            ],
            [
              "3NF",
              "Transitive dependency ($A\\to B\\to C$)",
              "2NF + non-key attributes depend ONLY on primary key",
            ],
          ],
          "NEB Class 12 RDBMS Normalization Rules",
        ),
        p(
          "**Data Communication & Web Tech II:** Guided (twisted pair, fiber) vs unguided media; IPv4 subnetting; TCP reliable transport vs UDP low latency; JS DOM validation and PHP + MySQL CRUD.",
        ),
      ],
    },
  });

  csMcq.push(
    await pub("c12-comp-dbms-net", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "NEB 12 CS 01 MCQ: OSI Layer Responsible for Logical Routing", marks: 1, difficulty: 1 },
      body: {
        ne: [p("OSI मोडेलको कुन तहले IP ठेगाना (Logical Addressing) र राउटिङ (Routing) गर्छ ?")],
        en: [p("Which OSI model layer handles logical addressing (IP) and packet routing?")],
        options: [
          opt("a", "डेटा लिङ्क तह (Layer 2)", "Data Link Layer (Layer 2)"),
          opt("b", "नेटवर्क तह (Layer 3)", "Network Layer (Layer 3)"),
          opt("c", "ट्रान्सपोर्ट तह (Layer 4)", "Transport Layer (Layer 4)"),
          opt("d", "फिजिकल तह (Layer 1)", "Physical Layer (Layer 1)"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Layer 2 ले MAC ठेगाना र स्विच प्रयोग गर्छ।",
            en: "Data Link handles MAC frames and switches.",
          },
          c: {
            ne: "Layer 4 ले TCP/UDP पोर्ट र विश्वसनीयता हेर्छ।",
            en: "Transport manages end-to-end segments (TCP/UDP).",
          },
          d: { ne: "Layer 1 ले बिट र केबल सिग्नल पठाउँछ।", en: "Physical transmits raw bitstreams." },
        }),
        explanation: {
          ne: [p("Network Layer (Layer 3) मा IP र राउटरले उत्कृष्ट मार्ग छान्छन्।")],
          en: [p("Layer 3 (Network Layer) assigns logical IP addresses and routes packets across networks.")],
        },
      },
    }),
  );

  csMcq.push(
    await pub("c12-comp-dbms-net", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "NEB 12 CS 01 MCQ: Removing Transitive Dependency in 3NF", marks: 1, difficulty: 2 },
      body: {
        ne: [p("डेटाबेसलाई तेस्रो सामान्य रूप (3NF) मा लैजाँदा कुन निर्भरता हटाइन्छ ?")],
        en: [p("Converting a 2NF relational table into 3NF specifically eliminates which dependency?")],
        options: [
          opt("a", "आंशिक निर्भरता (Partial Dependency)", "Partial dependency on composite key"),
          opt(
            "b",
            "संक्रामक निर्भरता (Transitive Dependency)",
            "Transitive dependency among non-key attributes",
          ),
          opt("c", "प्राथमिक कुञ्जी (Primary Key)", "Primary key constraint"),
          opt("d", "विदेशी कुञ्जी (Foreign Key)", "Foreign key constraint"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "आंशिक निर्भरता 2NF मा हटाइन्छ।", en: "Partial dependency is removed in 2NF." },
          c: { ne: "प्राथमिक कुञ्जी अनिवार्य नै रहन्छ।", en: "Primary keys remain required." },
          d: {
            ne: "विदेशी कुञ्जी सम्बन्ध जोड्न प्रयोग हुन्छ।",
            en: "Foreign keys preserve relationships across tables.",
          },
        }),
        explanation: {
          ne: [p("3NF ले गैर-मुख्य स्तम्भबिचको संक्रामक ($PK \\to B \\to C$) निर्भरता हटाउँछ।")],
          en: [
            p(
              "3NF removes indirect transitive dependencies ($PK \\to B \\to C$) by splitting $B\\to C$ into its own table.",
            ),
          ],
        },
      },
    }),
  );

  csSaq.push(
    await pub("c12-comp-dbms-net", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "NEB 12 CS 01 SAQ: Comparing 1NF, 2NF and 3NF", marks: 3, difficulty: 2 },
      body: {
        ne: [
          p("डेटाबेस सामान्यीकरण (Normalization) मा 1NF, 2NF र 3NF को एक-एक प्रमुख नियम उदाहरणसहित स्पष्ट पार्नुहोस्।"),
        ],
        en: [p("Explain the core rule for 1NF, 2NF, and 3NF in relational database normalization.")],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "1NF: प्रत्येक स्तम्भमा एकल परमाणु मान हुनुपर्छ (दोहोरिएको समूह नहुने)। 2NF: 1NF मा रही गैर-मुख्य गुणहरू पूर्ण संयुक्त कुञ्जीमा निर्भर हुनुपर्छ। 3NF: 2NF मा रही कुनै पनि संक्रामक निर्भरता नहुने।",
            ),
          ],
          en: [
            p(
              "1NF requires atomic column values with no repeating groups. 2NF requires 1NF plus full functional dependency on the whole composite key. 3NF requires 2NF with no transitive dependencies between non-key fields.",
            ),
          ],
        },
        scheme: [
          schemeStep(1, "1NF परमाणु मान नियम", "State 1NF atomic value requirement"),
          schemeStep(1, "2NF आंशिक निर्भरता रहित नियम", "State 2NF removal of partial dependency"),
          schemeStep(1, "3NF संक्रामक निर्भरता रहित नियम", "State 3NF removal of transitive dependency"),
        ],
      },
    }),
  );

  csSaq.push(
    await pub("c12-comp-dbms-net", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "NEB 12 CS 01 SAQ: SQL CREATE TABLE and SELECT Statements", marks: 3, difficulty: 2 },
      body: {
        ne: [
          p(
            "`Student(Roll, Name, Marks)` तालिका सिर्जना गर्ने र ८० भन्दा बढी अङ्क ल्याउने विद्यार्थी छान्ने SQL आदेश लेख्नुहोस्।",
          ),
        ],
        en: [
          p(
            "Write SQL statements to create table `Student(Roll, Name, Marks)` with `Roll` as primary key and select rows where `Marks >= 80`.",
          ),
        ],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "`CREATE TABLE Student (Roll INT PRIMARY KEY, Name VARCHAR(60), Marks INT);` र `SELECT * FROM Student WHERE Marks >= 80;`",
            ),
          ],
          en: [
            p(
              "`CREATE TABLE Student (Roll INT PRIMARY KEY, Name VARCHAR(60), Marks INT);` and `SELECT Roll, Name, Marks FROM Student WHERE Marks >= 80;`",
            ),
          ],
        },
        scheme: [
          schemeStep(
            2,
            "सही `CREATE TABLE` वाक्य र `PRIMARY KEY` परिभाषा",
            "Valid `CREATE TABLE` syntax with `PRIMARY KEY`",
          ),
          schemeStep(1, "सही `SELECT ... WHERE Marks >= 80` क्वेरी", "Accurate `SELECT` filter query"),
        ],
      },
    }),
  );

  csLaq.push(
    await pub("c12-comp-dbms-net", "practice", {
      kind: "question",
      questionType: "written_laq",
      meta: { title: "NEB 12 CS 01 LAQ: DBMS Advantages & Keys Comparison", marks: 4, difficulty: 2 },
      body: {
        ne: [
          p(
            "RDBMS का चार प्रमुख फाइदाहरू लेख्नुहोस् र Primary Key तथा Foreign Key बिच उदाहरणसहित अन्तर स्पष्ट पार्नुहोस्।",
          ),
        ],
        en: [
          p(
            "State four advantages of an RDBMS and distinguish between Primary Key and Foreign Key with an example.",
          ),
        ],
      },
      answer: {
        type: "written_laq",
        modelAnswer: {
          ne: [
            p(
              "फाइदाहरू: डेटा दोहोरिने कमी, डेटा अखण्डता, बहु-प्रयोगकर्ता पहुँच र सुरक्षा। Primary Key ले एउटै तालिकामा हरफ पहिचान गर्छ (NULL हुँदैन); Foreign Key ले अर्को तालिकाको Primary Key सँग सन्दर्भात्मक सम्बन्ध जोड्छ।",
            ),
          ],
          en: [
            p(
              "Advantages: reduced redundancy, data integrity constraints, concurrent multi-user transactions, and role-based security. Primary Key uniquely identifies each record (`NOT NULL` + `UNIQUE`); Foreign Key references another table's Primary Key to enforce referential integrity.",
            ),
          ],
        },
        scheme: [
          schemeStep(2, "RDBMS का ४ स्पष्ट फाइदाहरू", "List four valid advantages of RDBMS"),
          schemeStep(
            2,
            "Primary Key र Foreign Key परिभाषा तथा उदाहरणसहित तुलना",
            "Contrast Primary Key vs Foreign Key with example",
          ),
        ],
      },
    }),
  );

  // ── Accounting 12 Costing, Economics 12 Market & Nepali 12 Board ───────────
  await pub("c12-acc-cost", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Acc 02 Lesson: Cost Sheet, FIFO/Weighted Inventory & EOQ" },
    body: {
      ne: [
        list([
          "**लागत पाना (Cost Sheet):** Prime Cost (प्रत्यक्ष सामग्री+ज्याला) $\\to$ Factory Cost ($+$ कारखाना उपरिव्यय) $\\to$ Cost of Production ($+$ कार्यालय उपरिव्यय) $\\to$ Total Cost ($+$ बिक्री/वितरण उपरिव्यय)।",
          "**स्टोर लेखा:** मूल्य बढ्दो समयमा **FIFO** ले पुरानो मूल्यमा सामग्री खर्च गर्छ भने Weighted Average ले औसत दर लागू गर्छ।",
          "**आर्थिक आदेश परिमाण:** $\\text{EOQ} = \\sqrt{\\frac{2AO}{C}}$ जहाँ $A$ वार्षिक आवश्यकता, $O$ प्रति आदेश खर्च र $C$ प्रति एकाइ भण्डारण खर्च हो।",
        ]),
      ],
      en: [
        list([
          "**Unit Cost Sheet Flow:** Prime Cost $\\to$ Factory / Works Cost $\\to$ Cost of Production $\\to$ Cost of Goods Sold $\\to$ Total Cost ($+$ Profit $=$ Sales).",
          "**Stores Ledger:** Under **FIFO**, earliest receipts are issued first so closing inventory reflects latest prices; Weighted Average recalculates unit cost after each purchase.",
          "**EOQ & Cost Reconciliation:** $\\text{EOQ} = \\sqrt{\\frac{2AO}{C}}$ minimises total ordering plus carrying costs; reconciliation adjusts over/under-absorbed overheads between Cost Profit and Financial Profit.",
        ]),
      ],
    },
  });

  await pub("c12-acc-cost", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "NEB 12 Acc 02 Numeric: Economic Order Quantity Calculation", marks: 2, difficulty: 2 },
    body: {
      ne: [
        p(
          "वार्षिक माग $A = 2,000$ एकाइ, प्रति आदेश खर्च $O = \\text{रु. } 100$ र प्रति एकाइ वार्षिक भण्डारण खर्च $C = \\text{रु. } 10$ छ भने EOQ (एकाइमा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Annual demand $A = 2,000$ units, ordering cost $O = \\text{Rs. } 100$ per order, carrying cost $C = \\text{Rs. } 10$ per unit/year. Calculate EOQ (in units).",
        ),
      ],
    },
    answer: {
      type: "numeric",
      value: 200,
      tolerance: 0.5,
      unit: "units",
      explanation: {
        ne: [
          p(
            "$\\text{EOQ} = \\sqrt{\\frac{2\\times 2000\\times 100}{10}} = \\sqrt{40000} = 200\\text{ units}$।",
          ),
        ],
        en: [p("$\\text{EOQ} = \\sqrt{\\frac{2(2000)(100)}{10}} = \\sqrt{40000} = 200\\text{ units}$.")],
      },
    },
  });

  await pub("c12-eco-market", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Econ 01 Lesson: Cost/Revenue Curves, Monopoly & Marginal Productivity" },
    body: {
      ne: [
        list([
          "**लागत र आम्दानी वक्र:** $MC$ वक्रले $AC$ र $AVC$ लाई तिनीहरूको न्यूनतम बिन्दुमा तलबाट काट्छ।",
          "**बजार सन्तुलन:** फर्मको अधिकतम नाफा सर्त: $MC = MR$ र $MC$ वक्र माथि उठ्दै गरेको हुनुपर्छ।",
          "**उपादान मूल्य निर्धारण:** साधनको सीमान्त आय उत्पादन $MRP = VMP$ सन्तुलन र रिकार्डोको भाडा सिद्धान्त।",
        ]),
      ],
      en: [
        list([
          "**Cost & Revenue Curves:** Marginal Cost ($MC$) intersects both $AC$ and $AVC$ from below at their minimum points; long-run envelope $LAC$ is U-shaped due to economies and diseconomies of scale.",
          "**Price & Output Equilibrium:** Equilibrium occurs where $MC = MR$ and $MC$ cuts $MR$ from below. Under Monopoly, $P > MR = MC$; under Perfect Competition, $P = AR = MR = MC$ in the long run.",
        ]),
      ],
    },
  });

  await pub("c12-eco-market", "practice", {
    kind: "question",
    questionType: "mcq",
    meta: { title: "NEB 12 Econ 01 MCQ: Profit Maximisation First-Order Condition", marks: 1, difficulty: 1 },
    body: {
      ne: [p("कुनै पनि बजार संरचनामा फर्मको नाफा अधिकतम (Profit Maximisation) हुन पहिलो आवश्यक सर्त कुन हो ?")],
      en: [
        p("Under any market structure, what is the first-order condition for a firm's profit maximisation?"),
      ],
      options: [
        opt("a", "$TR = TC$", "$TR = TC$"),
        opt("b", "$MR = MC$", "$MR = MC$"),
        opt("c", "$AR = AVC$", "$AR = AVC$"),
        opt("d", "$TFC = TVC$", "$TFC = TVC$"),
      ],
    },
    answer: {
      type: "mcq",
      correct: "b",
      whyWrong: whyWrong({
        a: {
          ne: "$TR = TC$ नाफा-नोक्सान बराबर हुने (Break-even) बिन्दु हो।",
          en: "$TR = TC$ is break-even (zero profit).",
        },
        c: { ne: "$P = AVC$ बन्द हुने (Shutdown) बिन्दु हो।", en: "$AR = AVC$ is the shutdown threshold." },
        d: {
          ne: "स्थिर र परिवर्तनीय लागत समान हुँदैमा नाफा अधिकतम हुँदैन।",
          en: "$TFC = TVC$ has no profit optimum rule.",
        },
      }),
      explanation: {
        ne: [p("नाफा $\\pi = TR - TC$ अधिकतम हुन $\\frac{d\\pi}{dQ} = MR - MC = 0 \\implies MR = MC$ हुनुपर्छ।")],
        en: [
          p(
            "Maximising $\\pi = TR - TC$ requires $\\frac{d\\pi}{dQ} = 0 \\implies MR = MC$ with rising $MC$.",
          ),
        ],
      },
    },
  });

  await pub("c12-nep-board", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "NEB 12 Nep Guide: बोध-अभिव्यक्ति, प्रतिवेदन, समालोचना र व्याकरण" },
    body: {
      ne: [
        list([
          "**साहित्यिक समीक्षा र व्याख्या:** 'आमाको सपना', 'एक चिहान', 'सहिदहरूको सम्झनामा' जस्ता पाठमा लेखकको जीवनदृष्टि, बिम्ब-प्रतीक र सामाजिक चेतना जोड्नुपर्छ।",
          "**प्रतिवेदन र व्यावहारिक लेखन:** मिति, शीर्षक, परिचय, उद्देश्य, कार्यविधि/तथ्य विश्लेषण, निष्कर्ष र सुझाव सहित क्रमबद्ध अनुच्छेद लेख्नुपर्छ।",
          "**व्याकरण र शुद्धलेखन:** ह्रस्व-दीर्घ, ण/न, श/ष/स भेद, वाक्य संश्लेषण-विश्लेषण, कारक-विभक्ति र समास/सन्धि नियमित अभ्यास गर्नुपर्छ।",
        ]),
      ],
      en: [
        list([
          "**NEB Class 12 Nepali Exam Focus:** Combine unseen comprehension, contextual commentary (*सप्रसङ्ग व्याख्या*), formal reports/resumes/reviews, and precise Nepali orthography (*शुद्धलेखन* & syntax).",
          "**Sentence & Word Grammar:** Master case endings (*कारक-विभक्ति*), compound words (*समास*), sandhi, voice, and clause synthesis.",
        ]),
      ],
    },
  });

  await pub("c12-nep-board", "practice", {
    kind: "question",
    questionType: "mcq",
    meta: { title: "NEB 12 Nep MCQ: वाक्य संश्लेषण र शुद्धलेखन पहिचान", marks: 1, difficulty: 1 },
    body: {
      ne: [p("तलकामध्ये हिज्जे (शुद्धलेखन) का दृष्टिले पूर्ण शुद्ध शब्दसमूह कुन हो ?")],
      en: [p("Identify the completely correct Nepali orthography option (शुद्धलेखन):")],
      options: [
        opt("a", "आशिर्वाद, बुद्दिमान", "आशिर्वाद, बुद्दिमान"),
        opt("b", "आशीर्वाद, बुद्धिमान्", "आशीर्वाद, बुद्धिमान्"),
        opt("c", "अशिर्वाद, बुध्दिमान", "अशिर्वाद, बुध्दिमान"),
        opt("d", "आशीर्बाद, बुद्धिमान", "आशीर्बाद, बुद्धिमान"),
      ],
    },
    answer: {
      type: "mcq",
      correct: "b",
      whyWrong: whyWrong({
        a: {
          ne: "'आशीर्वाद' मा दीर्घ ई र 'बुद्धिमान्' मा ध को स्थान अशुद्ध छ।",
          en: "Vowel length and conjunct spelling are wrong.",
        },
        c: { ne: "आकार र दीर्घ मात्रा छुटेका छन्।", en: "Missing long vowel markings." },
        d: { ne: "'वाद' मा 'ब' नभई 'व' हुन्छ।", en: "Suffix uses 'व', not 'ब'." },
      }),
      explanation: {
        ne: [p("'आशीर्वाद' (दीर्घ ई र रेफ व माथि) तथा 'बुद्धिमान्' मानक नेपाली शुद्ध रूप हुन्।")],
        en: [p("Standard Nepali spelling is 'आशीर्वाद' and 'बुद्धिमान्'.")],
      },
    },
  });

  return {
    mathsMock: { mcq: matMcq, saq: matSaq, laq: matLaq },
    computerMock: { mcq: csMcq, saq: csSaq, laq: csLaq },
  };
}

import {
  callout,
  type DigitalTopicSpec,
  diagram,
  explorer,
  formulaCard,
  opt,
  p,
  quickCheck,
  step,
  table,
  whyWrong,
} from "./helpers.js";

/**
 * 12 high-yield interactive study lessons inside every chapter of the dedicated
 * IOE (BE), CEE (MBBS), and CMAT/BSc CSIT entrance bank subjects (D-143).
 */
export const OPEN_ENTRANCE_BANK_TOPICS: DigitalTopicSpec[] = [
  // ── IOE (BE Engineering) ────────────────────────────────────────────────────
  {
    parentCode: "ent-ioe-physics",
    code: "ent-ioe-phy-t1-shortcuts",
    titleNe: "IOE भौतिकशास्त्र: विमा, प्रकाशिकी र म्याग्निफिकेसन ट्रिक्स",
    titleEn: "IOE Physics: Dimensional Checks, Optics & Magnification Shortcuts",
    prefix: "IOE Physics High-Yield",
    lessonNe: [
      p(
        "IOE प्रवेश परीक्षामा भौतिकशास्त्रका ४५ अङ्क (२ अङ्कका बहुवैकल्पिक सहित) मध्ये समय बचाउने सबैभन्दा छिटो विधि {{विमीय विश्लेषण|Dimensional Analysis}} र पतलो लेन्सको प्रत्यक्ष म्याग्निफिकेसन सूत्र हुन्।",
      ),
      formulaCard(
        "लेन्स र म्याग्निफिकेसन IOE सर्टकट",
        "\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}, \\quad m = \\frac{f}{f + u} = \\frac{f - v}{f}",
        [
          { symbol: "f", meaning: "फोकल लम्बाइ (उत्तल +, अवतल -)" },
          { symbol: "u", meaning: "वस्तुको दुरी (वास्तविक वस्तु सधैँ -)" },
          { symbol: "m", meaning: "रेखीय आवर्धन (वास्तविक उल्टो -, आभासी सुल्टो +)" },
        ],
        "v ननिकाली सिधै u र f बाट आवर्धन निकाल्न m = f/(f + u) प्रयोग गर्नुहोस्।",
      ),
      explorer(
        "lensFormula",
        "अन्तर्क्रियात्मक लेन्स सिम्युलेटर (IOE Optics Explorer)",
        "फोकल लम्बाइ f र वस्तु दुरी u परिवर्तन गरेर प्रतिबिम्ब दुरी v तथा आवर्धन m प्रत्यक्ष हेर्नुहोस्।",
      ),
      quickCheck(
        "फोकल लम्बाइ $+20\\text{ cm}$ भएको उत्तल लेन्सअगाडि $-30\\text{ cm}$ मा वस्तु राख्दा प्रतिबिम्बको दुरी $v$ र आवर्धन $m$ कति हुन्छ ?",
        [
          { id: "a", text: "$v = +60\\text{ cm},\\ m = -2$" },
          { id: "b", text: "$v = +12\\text{ cm},\\ m = -0.4$" },
          { id: "c", text: "$v = -60\\text{ cm},\\ m = +2$" },
        ],
        "a",
        "$\\frac{1}{v} = \\frac{1}{20} + \\frac{1}{-30} = \\frac{1}{60} \\implies v = +60\\text{ cm}$ र $m = \\frac{v}{u} = \\frac{60}{-30} = -2$।",
        "$u = -30\\text{ cm}$ चिन्हसहित $\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u}$ मा राख्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "In IOE BE Physics (especially 2-mark numericals), {{Dimensional Consistency|विमीय विश्लेषण}} and the direct thin-lens magnification shortcuts save crucial seconds over two-step solving.",
      ),
      formulaCard(
        "Thin Lens & Direct Magnification Formula",
        "\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}, \\quad m = \\frac{f}{f + u} = \\frac{f - v}{f}",
        [
          { symbol: "f", meaning: "Focal length (+ convex, - concave)" },
          { symbol: "u", meaning: "Object distance (negative by Cartesian convention)" },
          { symbol: "m", meaning: "Linear magnification (- real & inverted, + virtual)" },
        ],
        "Use m = f/(f + u) directly when v is not asked.",
      ),
      explorer(
        "lensFormula",
        "Interactive Thin Lens Optics Explorer",
        "Adjust focal length f and object position u to see real/virtual image formation and magnification immediately.",
      ),
      quickCheck(
        "An object sits at $u = -30\\text{ cm}$ from a convex lens of focal length $f = +20\\text{ cm}$. Find $v$ and $m$.",
        [
          { id: "a", text: "$v = +60\\text{ cm},\\ m = -2$" },
          { id: "b", text: "$v = +12\\text{ cm},\\ m = -0.4$" },
          { id: "c", text: "$v = -60\\text{ cm},\\ m = +2$" },
        ],
        "a",
        "$\\frac{1}{v} = \\frac{1}{20} + \\frac{1}{-30} = \\frac{1}{60} \\implies v = +60\\text{ cm}$, and $m = \\frac{v}{u} = -2$.",
        "Plug signed $u = -30$ into $\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u}$.",
      ),
    ],
    noteNe: [
      table(
        ["अवधारणा", "सर्टकट सूत्र", "परीक्षा टिप"],
        [
          ["सम्पर्कमा दुई लेन्स", "$\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2}$", "$P = P_1 + P_2$ डाइओप्टरमा"],
          [
            "दुरी $d$ मा दुई लेन्स",
            "$\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}$",
            "क्रोम्याटिक एबेरेसन शून्य: $d = \\frac{f_1+f_2}{2}$",
          ],
          ["RC र LR समय स्थिराङ्क", "$[RC] = [L/R] = [\\sqrt{LC}] = [T]$", "विमा जाँचमा प्रायः सोधिने"],
        ],
        "IOE Physics द्रुत सूत्र तालिका",
      ),
    ],
    noteEn: [
      table(
        ["Concept", "Shortcut Formula", "IOE Exam Tip"],
        [
          [
            "Lenses in contact",
            "$\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2}$",
            "Powers add algebraically: $P = P_1 + P_2$",
          ],
          [
            "Separated lenses ($d$)",
            "$\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}$",
            "Min spherical aberration: $d = |f_1 - f_2|$",
          ],
          [
            "Circuit time constants",
            "$[RC] = [L/R] = [\\sqrt{LC}] = [T]$",
            "Frequent dimensional-analysis MCQ trap",
          ],
        ],
        "IOE Physics High-Yield Cheat Sheet",
      ),
    ],
    exampleNe: [
      p(
        "$+25\\text{ cm}$ र $-20\\text{ cm}$ फोकल लम्बाइका दुई पतला लेन्सहरू सँगै जोडेर राख्दा संयुक्त क्षमता $P$ कति डायोप्टर हुन्छ ?",
      ),
      step(1, "$P_1 = \\frac{100}{+25} = +4\\text{ D}$ र $P_2 = \\frac{100}{-20} = -5\\text{ D}$।"),
      step(2, "संयुक्त क्षमता $P = P_1 + P_2 = 4 - 5 = -1\\text{ D}$ (अवतल व्यवहार, $F = -100\\text{ cm}$)।"),
    ],
    exampleEn: [
      p(
        "Two thin lenses of focal lengths $+25\\text{ cm}$ and $-20\\text{ cm}$ are kept in contact. Find the combined power $P$ in dioptres.",
      ),
      step(
        1,
        "Convert each to dioptres: $P_1 = \\frac{100}{25} = +4\\text{ D}$, $P_2 = \\frac{100}{-20} = -5\\text{ D}$.",
      ),
      step(
        2,
        "Add algebraically: $P = P_1 + P_2 = -1\\text{ D}$ (behaves as a diverging lens with $F = -100\\text{ cm}$).",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "उत्तल लेन्सको फोकल लम्बाइ $f = 15\\text{ cm}$ र वस्तु $-30\\text{ cm}$ ($2F$) मा छ भने आवर्धन $m$ कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A convex lens has $f = 15\\text{ cm}$ and an object is placed at $u = -30\\text{ cm}$. What is the magnification $m$?",
        ),
      ],
      options: [
        opt("a", "$+1$", "$+1$"),
        opt("b", "$-1$", "$-1$"),
        opt("c", "$-2$", "$-2$"),
        opt("d", "$-0.5$", "$-0.5$"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "वास्तविक प्रतिबिम्ब उल्टो हुने भएकाले $m$ ऋणात्मक हुन्छ।",
            en: "A real image formed at $2F$ is inverted, so $m$ must be negative.",
          },
          c: {
            ne: "$u = -2f$ मा आवर्धन को परिमाण $2$ होइन, $1$ हुन्छ।",
            en: "At $u = -2f$, image distance equals $2f$, giving unit magnitude.",
          },
          d: {
            ne: "$-0.5$ त वस्तु $2F$ भन्दा बाहिर ($u=-45\\text{ cm}$) हुँदा मात्र आउँछ।",
            en: "$-0.5$ occurs when the object is beyond $2F$ ($u = -45\\text{ cm}$).",
          },
        }),
        explanation: {
          ne: [p("$m = \\frac{f}{f+u} = \\frac{15}{15 - 30} = \\frac{15}{-15} = -1$।")],
          en: [p("Using $m = \\frac{f}{f+u} = \\frac{15}{15 - 30} = -1$.")],
        },
      },
    },
  },
  {
    parentCode: "ent-ioe-chemistry",
    code: "ent-ioe-che-t1-shortcuts",
    titleNe: "IOE रसायनशास्त्र: नर्मालिटी, हाइब्रिडाइजेसन र अर्ग्यानिक परीक्षण",
    titleEn: "IOE Chemistry: Normality, Steric Hybridization & Reaction Tests",
    prefix: "IOE Chemistry High-Yield",
    lessonNe: [
      p(
        "IOE रसायनशास्त्रमा अम्ल-क्षार आयतनमितिमा सधैँ {{नर्मालिटी समतुल्यता|Normality Equivalence}} ($N_1 V_1 = N_2 V_2$) र अणुको आकारका लागि स्टेरिक सङ्ख्या $H$ सूत्र प्रयोग गर्दा त्रुटि शून्य हुन्छ।",
      ),
      formulaCard(
        "स्टेरिक सङ्ख्या (हाइब्रिडाइजेसन) र टिट्रेसन सूत्र",
        "H = \\frac{1}{2}(V + M - C + A), \\qquad N_1 V_1 = N_2 V_2",
        [
          { symbol: "V", meaning: "केन्द्रीय परमाणुको भ्यालेन्स इलेक्ट्रोन सङ्ख्या" },
          { symbol: "M", meaning: "एकल बन्ध बनाउने परमाणु (H, F, Cl, Br, I) सङ्ख्या" },
          { symbol: "C,\\ A", meaning: "क्रमशः धनात्मक (+) र ऋणात्मक (-) चार्ज" },
        ],
        "H = 2 (sp), 3 (sp²), 4 (sp³), 5 (sp³d), 6 (sp³d²) तुरुन्त पत्ता लगाउन।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "H = ½(V+M-C+A)", detail: "स्टेरिक सङ्ख्या गणना", tone: "primary" },
            { label: "H = 4 -> sp³", detail: "NH₄⁺, CH₄, SO₄²⁻", tone: "neutral" },
            { label: "लोन पेयर = H - सिग्मा", detail: "CH₄ (0 LP), NH₃ (1 LP)", tone: "warning" },
            { label: "आणविक आकार", detail: "Tetrahedral / Pyramidal", tone: "success" },
          ],
        },
        "हाइब्रिडाइजेसन र ज्यामिति निर्धारण प्रक्रिया",
        "लोन पेयर बढ्दा बन्ध कोण घट्छ: $\\text{CH}_4 (109.5^\\circ) > \\text{NH}_3 (107^\\circ) > \\text{H}_2\\text{O} (104.5^\\circ)$।",
      ),
      quickCheck(
        "$0.5\\text{ M}$ $\\text{H}_2\\text{SO}_4$ को $20\\text{ mL}$ लाई पूर्ण रूपमा उदासीन (neutralize) गर्न $0.5\\text{ M}$ $\\text{NaOH}$ कति $\\text{mL}$ चाहिन्छ ?",
        [
          { id: "a", text: "$20\\text{ mL}$" },
          { id: "b", text: "$40\\text{ mL}$" },
          { id: "c", text: "$10\\text{ mL}$" },
        ],
        "b",
        "$\\text{H}_2\\text{SO}_4$ को क्षारीयता $n=2$ भएकाले $N_1 = 2\\times 0.5 = 1.0\\text{ N}$ र $\\text{NaOH}$ को $N_2 = 0.5\\text{ N}$। अतः $1.0\\times 20 = 0.5\\times V_2 \\implies V_2 = 40\\text{ mL}$।",
        "पहिले $N = n \\times M$ मा रूपान्तरण गरेर $N_1 V_1 = N_2 V_2$ लगाउनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "In IOE Chemistry, converting molarity to {{Normality Equivalence|नर्मालिटी समतुल्यता}} ($N_1 V_1 = N_2 V_2$) eliminates stoichiometry mistakes in titrations, while the steric number formula identifies hybridization in seconds.",
      ),
      formulaCard(
        "Steric Hybridization & Dilution Law",
        "H = \\frac{1}{2}(V + M - C + A), \\qquad N_1 V_1 = N_2 V_2",
        [
          { symbol: "V", meaning: "Valence electrons on central atom" },
          { symbol: "M", meaning: "Number of monovalent atoms (H, F, Cl, Br, I)" },
          { symbol: "C,\\ A", meaning: "Positive cation charge and negative anion charge" },
        ],
        "Map H = 2, 3, 4, 5, 6 directly to sp, sp², sp³, sp³d, sp³d².",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "H = ½(V+M-C+A)", detail: "Compute steric number", tone: "primary" },
            { label: "H = 4 -> sp³", detail: "e.g., CH₄, NH₃, H₂O", tone: "neutral" },
            { label: "LP = H - σ bonds", detail: "Count lone pairs", tone: "warning" },
            { label: "True Geometry", detail: "Bond angle drops ~2.5°/LP", tone: "success" },
          ],
        },
        "Rapid Hybridization & VSEPR Workflow",
        "Bond angle decreases with lone pairs: $\\text{CH}_4 (109.5^\\circ) > \\text{NH}_3 (107^\\circ) > \\text{H}_2\\text{O} (104.5^\\circ)$.",
      ),
      quickCheck(
        "What volume of $0.5\\text{ M}$ $\\text{NaOH}$ neutralizes $20\\text{ mL}$ of $0.5\\text{ M}$ $\\text{H}_2\\text{SO}_4$ completely?",
        [
          { id: "a", text: "$20\\text{ mL}$" },
          { id: "b", text: "$40\\text{ mL}$" },
          { id: "c", text: "$10\\text{ mL}$" },
        ],
        "b",
        "$\\text{H}_2\\text{SO}_4$ is dibasic ($N_1 = 2 \\times 0.5 = 1.0\\text{ N}$), whereas $\\text{NaOH}$ has $N_2 = 0.5\\text{ N}$. So $1.0 \\times 20 = 0.5 \\times V_2 \\implies V_2 = 40\\text{ mL}$.",
        "Remember the basicity factor of $2$ for $\\text{H}_2\\text{SO}_4$.",
      ),
    ],
    noteNe: [
      table(
        ["प्रजाति", "V + M - C + A", "H", "हाइब्रिडाइजेसन र आकार"],
        [
          ["$\\text{XeF}_4$", "$8 + 4 - 0 + 0 = 12$", "$6$", "$sp^3d^2$, Square Planar (२ LP)"],
          ["$\\text{SF}_4$", "$6 + 4 - 0 + 0 = 10$", "$5$", "$sp^3d$, See-saw (१ LP)"],
          ["$\\text{NH}_4^+$", "$5 + 4 - 1 + 0 = 8$", "$4$", "$sp^3$, Tetrahedral (० LP)"],
          ["$\\text{CO}_3^{2-}$", "$4 + 0 - 0 + 2 = 6$", "$3$", "$sp^2$, Trigonal Planar"],
        ],
        "IOE प्रमुख अणुहरूको हाइब्रिडाइजेसन",
      ),
    ],
    noteEn: [
      table(
        ["Species", "V + M - C + A", "H", "Hybridization & Shape"],
        [
          ["$\\text{XeF}_4$", "$8 + 4 - 0 + 0 = 12$", "$6$", "$sp^3d^2$, Square Planar (2 LP)"],
          ["$\\text{SF}_4$", "$6 + 4 - 0 + 0 = 10$", "$5$", "$sp^3d$, See-saw (1 LP)"],
          ["$\\text{NH}_4^+$", "$5 + 4 - 1 + 0 = 8$", "$4$", "$sp^3$, Tetrahedral (0 LP)"],
          ["$\\text{CO}_3^{2-}$", "$4 + 0 - 0 + 2 = 6$", "$3$", "$sp^2$, Trigonal Planar"],
        ],
        "Common IOE Hybridization & VSEPR Reference",
      ),
    ],
    exampleNe: [
      p("$\\text{XeF}_2$ को केन्द्रीय परमाणु $\\text{Xe}$ मा हाइब्रिडाइजेसन र लोन पेयर सङ्ख्या पत्ता लगाउनुहोस्।"),
      step(1, "जेनोन $\\text{Xe}$ का लागि $V = 8$, फ्लोरिन $M = 2$, चार्ज $C=0, A=0$।"),
      step(
        2,
        "$H = \\frac{1}{2}(8 + 2) = 5 \\implies sp^3d$ हाइब्रिडाइजेसन; लोन पेयर = $5 - 2 = 3$, अतः आकार रैखिक (Linear) हुन्छ।",
      ),
    ],
    exampleEn: [
      p("Determine the hybridization and lone pairs on Xenon in $\\text{XeF}_2$."),
      step(1, "For central Xenon, $V = 8$, monovalent fluorine $M = 2$, zero charge."),
      step(
        2,
        "$H = \\frac{1}{2}(8 + 2) = 5 \\implies sp^3d$ hybridization; lone pairs $= 5 - 2 = 3$, giving a linear molecular shape.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("$\\text{IF}_5$ अणुको हाइब्रिडाइजेसन र ज्यामितीय आकार क्रमशः के हो ?")],
      en: [p("What are the hybridization and molecular shape of $\\text{IF}_5$?")],
      options: [
        opt("a", "$sp^3d$, त्रिकोणीय बाइपिरामिडल", "$sp^3d$, Trigonal bipyramidal"),
        opt("b", "$sp^3d^2$, वर्गाकार पिरामिडल (Square pyramidal)", "$sp^3d^2$, Square pyramidal"),
        opt("c", "$sp^3d^2$, वर्गाकार समतलीय", "$sp^3d^2$, Square planar"),
        opt("d", "$sp^3d$, पञ्चभुज समतलीय", "$sp^3d$, Pentagonal planar"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "$H=5$ मा ५ बन्ध हुँदैनन्, यहाँ $H=6$ हुन्छ।",
            en: "Iodine contributes 7 valence electrons plus 5 F atoms, giving $H = 6$, not $5$.",
          },
          c: {
            ne: "वर्गाकार समतलीय $\\text{XeF}_4$ (२ LP) मा हुन्छ, ५ सिग्मा बन्धमा होइन।",
            en: "Square planar has 4 bond pairs and 2 lone pairs; $\\text{IF}_5$ has 5 bond pairs and 1 lone pair.",
          },
        }),
        explanation: {
          ne: [
            p(
              "$H = \\frac{1}{2}(7 + 5) = 6 \\implies sp^3d^2$। ५ सिग्मा बन्ध र $6 - 5 = 1$ लोन पेयर भएकाले वर्गाकार पिरामिडल हुन्छ।",
            ),
          ],
          en: [
            p(
              "$H = \\frac{1}{2}(7 + 5) = 6 \\implies sp^3d^2$ with 5 bond pairs and 1 lone pair, yielding Square pyramidal.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-ioe-maths",
    code: "ent-ioe-mat-t1-shortcuts",
    titleNe: "IOE गणित: सीमा (Limits), द्विघात समीकरण र कोनिक सर्टकट",
    titleEn: "IOE Maths: Limits, Quadratic Roots & Conics Shortcuts",
    prefix: "IOE Maths High-Yield",
    lessonNe: [
      p(
        "IOE गणितमा $0/0$ वा $\\infty/\\infty$ रूपका सीमाहरूमा {{एल-हस्पिटल नियम|L'Hôpital Rule}} र मूलहरूको सममित फलन ($alpha+\beta$, $alpha\beta$) बाट द्विघात समीकरणका कठिन प्रश्न ३० सेकेन्डमै हल हुन्छन्।",
      ),
      formulaCard(
        "IOE सीमा र द्विघात समीकरण मुख्य सूत्र",
        "\\lim_{x\\to 0}\\frac{1-\\cos(ax)}{x^2} = \\frac{a^2}{2}, \\qquad \\alpha + \\beta = -\\frac{b}{a},\\ \\alpha\\beta = \\frac{c}{a}",
        [
          { symbol: "\\Delta = b^2 - 4ac", meaning: "विवेचक: D > 0 भिन्न वास्तविक, D = 0 समान, D < 0 काल्पनिक" },
          { symbol: "e = \\sqrt{1 - b^2/a^2}", meaning: "दीर्घवृत्त (a > b) को उत्केन्द्रता" },
        ],
        "0/0 सीमा आउनासाथ अंश र हरको अलग-अलग अवकलन गर्नुहोस्।",
      ),
      explorer(
        "quadratic",
        "द्विघात वक्र र मूल एक्सप्लोरर (Quadratic & Discriminant Explorer)",
        "गुणांक $a, b, c$ बदलेर परवलय (Parabola) को शीर्ष र वास्तविक/काल्पनिक मूल हेर्नुहोस्।",
      ),
      quickCheck(
        "$\\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2}$ को मान कति हुन्छ ?",
        [
          { id: "a", text: "$0$" },
          { id: "b", text: "$\\frac{1}{2}$" },
          { id: "c", text: "$1$" },
        ],
        "b",
        "अर्ध-कोण सूत्र $1 - \\cos x = 2\\sin^2(x/2)$ वा एल-हस्पिटल नियम दुई पटक लगाउँदा $\\frac{\\cos x}{2}\\big|_{x=0} = \\frac{1}{2}$ आउँछ।",
        "$\\frac{d}{dx}(1 - \\cos x) = \\sin x$ र $\\frac{d}{dx}(x^2) = 2x$ प्रयोग गर्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "In IOE Mathematics, {{L'Hôpital's Rule|एल-हस्पिटल नियम}} for $0/0$ indeterminate limits and Vieta root relations $(\\alpha+\\beta, \\alpha\\beta)$ let you solve 2-mark MCQs in under 30 seconds.",
      ),
      formulaCard(
        "IOE Limit & Quadratic Essentials",
        "\\lim_{x\\to 0}\\frac{1-\\cos(ax)}{x^2} = \\frac{a^2}{2}, \\qquad \\alpha + \\beta = -\\frac{b}{a},\\ \\alpha\\beta = \\frac{c}{a}",
        [
          { symbol: "\\Delta = b^2 - 4ac", meaning: "Discriminant deciding real, equal, or complex roots" },
          { symbol: "e = \\sqrt{1 - b^2/a^2}", meaning: "Eccentricity of ellipse (a > b)" },
        ],
        "Differentiate numerator and denominator separately for 0/0 or ∞/∞ limits.",
      ),
      explorer(
        "quadratic",
        "Interactive Quadratic Roots & Parabola Explorer",
        "Vary coefficients $a, b, c$ to observe how the vertex and $\\Delta = b^2 - 4ac$ control x-intercepts.",
      ),
      quickCheck(
        "Evaluate $\\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2}$.",
        [
          { id: "a", text: "$0$" },
          { id: "b", text: "$\\frac{1}{2}$" },
          { id: "c", text: "$1$" },
        ],
        "b",
        "Using $1 - \\cos x = 2\\sin^2(x/2)$ or L'Hôpital twice gives $\\lim_{x\\to 0}\\frac{\\sin x}{2x} = \\frac{1}{2}$.",
        "Notice $a = 1$ in $\\frac{1 - \\cos(ax)}{x^2} \\to \\frac{a^2}{2}$.",
      ),
    ],
    noteNe: [
      table(
        ["अभिव्यक्ति", "मानक सीमा ($x \\to 0$)", "छिटो स्मरण"],
        [
          ["$\\frac{\\sin(ax)}{bx}$", "$\\frac{a}{b}$", "कोण गुणांक अनुपात"],
          ["$\\frac{e^{ax} - 1}{x}$", "$a$", "रेखीय अवकलन दर"],
          ["$(1 + ax)^{1/x}$", "$e^a$", "$1^\\infty$ रूप: $\\exp(\\lim (f-1)g)$"],
        ],
        "IOE मानक सीमा सूत्रहरू",
      ),
    ],
    noteEn: [
      table(
        ["Expression", "Limit as $x \\to 0$", "IOE Shortcut"],
        [
          ["$\\frac{\\sin(ax)}{bx}$", "$\\frac{a}{b}$", "Ratio of coefficients"],
          ["$\\frac{e^{ax} - 1}{x}$", "$a$", "Standard exponential derivative at $0$"],
          ["$(1 + ax)^{1/x}$", "$e^a$", "$1^\\infty$ form: $\\exp(\\lim (f-1)g)$"],
        ],
        "IOE Standard Limits Cheat Sheet",
      ),
    ],
    exampleNe: [
      p("समीकरण $2x^2 - 5x + k = 0$ को एक मूल अर्कोको व्युत्क्रम (reciprocal) भए $k$ को मान कति हुन्छ ?"),
      step(1, "मूलहरू $\\alpha$ र $\\frac{1}{\\alpha}$ मानौँ।"),
      step(
        2,
        "मूलहरूको गुणनफल $\\alpha \\cdot \\frac{1}{\\alpha} = \\frac{k}{2} \\implies 1 = \\frac{k}{2} \\implies k = 2$।",
      ),
    ],
    exampleEn: [
      p("If one root of $2x^2 - 5x + k = 0$ is the reciprocal of the other, find $k$."),
      step(1, "Let the roots be $\\alpha$ and $1/\\alpha$."),
      step(
        2,
        "Product of roots $\\alpha \\cdot \\frac{1}{\\alpha} = \\frac{k}{2} \\implies 1 = \\frac{k}{2} \\implies k = 2$.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("$\\lim_{x\\to 0} (1 + 3x)^{2/x}$ को मान कति हुन्छ ?")],
      en: [p("What is $\\lim_{x\\to 0} (1 + 3x)^{2/x}$?")],
      options: [
        opt("a", "$e^3$", "$e^3$"),
        opt("b", "$e^6$", "$e^6$"),
        opt("c", "$e^{3/2}$", "$e^{3/2}$"),
        opt("d", "$1$", "$1$"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "घाताङ्क $2/x$ को गुणांक $2$ सँग गुणन गर्न छुटेको छ।",
            en: "You forgot to multiply $3$ by the exponent factor $2$.",
          },
          d: {
            ne: "$1^\\infty$ अनिर्णय रूप हो, यसको मान सधैँ $1$ हुँदैन।",
            en: "$1^\\infty$ is an indeterminate form, not equal to $1$.",
          },
        }),
        explanation: {
          ne: [p("$1^\\infty$ रूपमा $\\exp\\left(\\lim_{x\\to 0} 3x \\cdot \\frac{2}{x}\\right) = e^6$ हुन्छ।")],
          en: [
            p(
              "For $1^\\infty$, $\\exp\\left(\\lim_{x\\to 0} (3x)\\left(\\frac{2}{x}\\right)\\right) = e^6$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-ioe-english",
    code: "ent-ioe-eng-t1-shortcuts",
    titleNe: "IOE अङ्ग्रेजी: ध्वनिविज्ञान (Phonetics), शब्द बलाघात र व्याकरण",
    titleEn: "IOE English: Phonetics, Word Stress & Concord Traps",
    prefix: "IOE English High-Yield",
    lessonNe: [
      p(
        "IOE अङ्ग्रेजी खण्डमा अङ्ग्रेजी ध्वनि सङ्ख्या (४४ ध्वनि), शब्दमा बलाघात (Stress) को स्थान, र `neither...nor` / `subjunctive` जस्ता वाक्य मिलावटबाट नियमित प्रश्न सोधिन्छन्।",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "ध्वनि",
          bars: [
            { label: "Monophthongs (शुद्ध स्वर)", value: 12, tone: "primary" },
            { label: "Diphthongs (संयुक्त स्वर)", value: 8, tone: "success" },
            { label: "Voiced/Voiceless Consonants", value: 24, tone: "neutral" },
          ],
        },
        "अङ्ग्रेजी RP उच्चारणका कुल ४४ ध्वनिहरू (20 Vowels + 24 Consonants)",
        "IOE Phonetics मा १२ शुद्ध स्वर, ८ संयुक्त स्वर र २४ व्यञ्जन ध्वनि मानिन्छन्।",
      ),
      table(
        ["अन्त्य हुने प्रत्यय (Suffix)", "बलाघात नियम", "उदाहरण (Stress चिन्ह ')"],
        [
          [
            "`-tion`, `-sion`, `-ic`, `-ity`",
            "अन्त्यबाट दोस्रो (Penultimate) अक्षरमा",
            "in-for-'MA-tion, pho-'TO-graphy",
          ],
          ["दुई अक्षरीय नाम (Noun)", "पहिलो अक्षरमा", "'RE-cord, 'PRE-sent, 'CON-duct"],
          ["दुई अक्षरीय क्रिया (Verb)", "दोस्रो अक्षरमा", "re-'CORD, pre-'SENT, con-'DUCT"],
        ],
        "IOE बलाघात (Word Stress) नियम",
      ),
      quickCheck(
        "`photography` शब्दमा प्राथमिक बलाघात (Primary Stress) कुन अक्षरमा पर्छ ?",
        [
          { id: "a", text: "पहिलो अक्षर (`'pho`)" },
          { id: "b", text: "दोस्रो अक्षर (`-TO-`)" },
          { id: "c", text: "तेस्रो अक्षर (`-gra-`)" },
        ],
        "b",
        "`-y` / `-phy` प्रत्ययमा अन्त्यबाट तेस्रो (antepenultimate) अक्षरमा बलाघात पर्छ: pho-'TO-gra-phy (दोस्रो अक्षर)।",
        "शब्दको अन्त्यबाट तेस्रो अक्षर गन्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "The IOE English section repeatedly tests English RP phonetics (44 sounds total), primary word stress placement, and classic concord/conditional traps.",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "sounds",
          bars: [
            { label: "Pure Vowels (Monophthongs)", value: 12, tone: "primary" },
            { label: "Glides (Diphthongs)", value: 8, tone: "success" },
            { label: "Consonant Phonemes", value: 24, tone: "neutral" },
          ],
        },
        "Breakdown of the 44 Standard English Phonemes (20 Vowels + 24 Consonants)",
        "Remember: English has 5 vowel letters in spelling but 20 distinct vowel sounds in speech.",
      ),
      table(
        ["Word / Suffix Rule", "Primary Stress Position", "Examples"],
        [
          [
            "`-tion`, `-sion`, `-ic`, `-ical`",
            "Penultimate (2nd from end)",
            "in-for-'MA-tion, sci-en-'TI-fic",
          ],
          [
            "`-cy`, `-ty`, `-phy`, `-gy`, `-al`",
            "Antepenultimate (3rd from end)",
            "de-'MO-cra-cy, pho-'TO-gra-phy",
          ],
          ["2-syllable Noun vs. Verb", "1st for Noun, 2nd for Verb", "'PRO-ject (n) vs. pro-'JECT (v)"],
        ],
        "IOE Word Stress Quick Rules",
      ),
      quickCheck(
        "Which syllable carries primary stress in `photography`?",
        [
          { id: "a", text: "First syllable (`'pho`)" },
          { id: "b", text: "Second syllable (`'to`)" },
          { id: "c", text: "Third syllable (`'gra`)" },
        ],
        "b",
        "Words ending in `-phy` carry primary stress three syllables from the end: pho-'TO-gra-phy (2nd syllable).",
        "Count backward 3 syllables from `-phy`.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "`Each of`, `Neither of`, `Either of`, र `One of + plural noun` पछि सधैँ एकवचन क्रिया (`is / was / has`) प्रयोग हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "`Each of`, `Neither of`, `Either of`, and `One of + plural noun` always take a singular verb (`is / was / has`).",
      ),
    ],
    exampleNe: [
      p("`photograph`, `photographic` र `photography` मा बलाघात परिवर्तन देखाउनुहोस्।"),
      step(1, "`'PHO-to-graph`: पहिला अक्षरमा (नाम)।"),
      step(2, "`pho-'TO-gra-phy` (`-phy` नियमले दोस्रोमा) र `pho-to-'GRA-phic` (`-ic` नियमले अन्त्यबाट दोस्रोमा)।"),
    ],
    exampleEn: [
      p("Trace how primary stress shifts across `photograph`, `photography`, and `photographic`."),
      step(1, "`'PHO-to-graph` (1st syllable stress on the base noun)."),
      step(
        2,
        "`pho-'TO-gra-phy` (2nd syllable, `-phy` antepenultimate rule) vs. `pho-to-'GRA-phic` (3rd syllable, `-ic` penultimate rule).",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "`Neither the manager nor the assistants ____ present at the briefing.` खाली ठाउँमा सही क्रिया छान्नुहोस्:",
        ),
      ],
      en: [
        p("Choose the correct verb: `Neither the manager nor the assistants ____ present at the briefing.`"),
      ],
      options: [
        opt("a", "`was`", "`was`"),
        opt("b", "`were`", "`were`"),
        opt("c", "`is`", "`is`"),
        opt("d", "`has been`", "`has been`"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "`neither...nor` मा क्रिया नजिकको कर्ता (`assistants`, बहुवचन) अनुसार मिल्नुपर्छ।",
            en: "Under proximity concord with `neither...nor`, the verb agrees with the closer plural subject `assistants`.",
          },
          c: {
            ne: "`is` एकवचन हो, बहुवचन `assistants` सँग मिल्दैन।",
            en: "`is` is singular and disagrees with plural `assistants`.",
          },
        }),
        explanation: {
          ne: [p("`Neither A nor B` मा नजिकको कर्ता `the assistants` बहुवचन भएकाले `were` सही हुन्छ।")],
          en: [
            p(
              "With `Neither A nor B`, the verb agrees with the nearer subject (`the assistants`), so plural `were` is required.",
            ),
          ],
        },
      },
    },
  },

  // ── CEE (Medical / MBBS) ────────────────────────────────────────────────────
  {
    parentCode: "ent-cee-zoology",
    code: "ent-cee-zoo-t1-shortcuts",
    titleNe: "CEE प्राणीशास्त्र: प्लाज्मोडियम जीवनचक्र र हृदय उत्पादन",
    titleEn: "CEE Zoology: Plasmodium Life Cycle, Cardiac Output & Phyla",
    prefix: "CEE Zoology High-Yield",
    lessonNe: [
      p(
        "CEE प्राणीशास्त्रमा मलेरिया परजीवी {{Plasmodium vivax|प्लाज्मोडियम भाइभ्याक्स}} को जीवनचक्र, मानव हृदय निकास (Cardiac Output), र विभिन्न फाइलमका विशिष्ट कोषहरूबाट हरेक वर्ष प्रश्न सोधिन्छ।",
      ),
      formulaCard(
        "हृदय निकास (Cardiac Output) र श्वास आयतन सूत्र",
        "CO = HR \\times SV \\approx 72\\times 70\\text{ mL} = 5040\\text{ mL/min}, \\qquad VC = TV + IRV + ERV",
        [
          { symbol: "HR,\\ SV", meaning: "हृदय दर (72/min) र स्ट्रोक भोल्युम (70 mL)" },
          { symbol: "VC", meaning: "भाइटल क्यापासिटी (लगभग 4600 mL, RV पर्दैन)" },
        ],
        "CEE मानव शरीरक्रिया विज्ञानका संख्यात्मक प्रश्नमा प्रत्यक्ष गुणनका लागि।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Sporozoite", detail: "लामखुट्टेबाट मानवमा सङ्क्रामक चरण", tone: "primary" },
            { label: "Liver Schizogony", detail: "कलेजोमा अलैङ्गिक विभाजन", tone: "neutral" },
            { label: "RBC Ring Stage", detail: "हिमोजोइन विषाक्त र ज्वरो", tone: "warning" },
            { label: "Gametocytes", detail: "पोथी एनोफिलिसमा लैङ्गिक चरण", tone: "success" },
          ],
        },
        "Plasmodium को द्वि-पोषक (Digenetic) जीवनचक्र",
        "मानव: द्वितीयक/मध्यवर्ती पोषक (अलैङ्गिक); पोथी एनोफिलिस: प्राथमिक/निश्चित पोषक (लैङ्गिक)।",
      ),
      quickCheck(
        "पोथी *Anopheles* लामखुट्टेको टोकाइबाट मानव रगतमा प्रवेश गर्ने *Plasmodium* को सङ्क्रामक अवस्था कुन हो ?",
        [
          { id: "a", text: "मेरोजोइट (Merozoite)" },
          { id: "b", text: "स्पोरोजोइट (Sporozoite)" },
          { id: "c", text: "क्रिप्टोजोइट (Cryptozoite)" },
        ],
        "b",
        "पोथी *Anopheles* को थुक ग्रन्थिबाट हँसिया आकारको **Sporozoite** मानव रगतमा प्रवेश गरी कलेजोमा पुग्छ।",
        "थुक ग्रन्थि (Salivary gland) मा सञ्चित हुने चरण सम्झनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "CEE Zoology tests two-host parasite cycles like {{Plasmodium vivax|प्लाज्मोडियम}} alongside human cardiac/respiratory physiology and phylum-defining cells every year.",
      ),
      formulaCard(
        "Cardiac Output & Vital Capacity Equations",
        "CO = HR \\times SV \\approx 72\\times 70\\text{ mL} = 5040\\text{ mL/min}, \\qquad VC = TV + IRV + ERV",
        [
          { symbol: "HR,\\ SV", meaning: "Heart rate (~72 beats/min) and stroke volume (~70 mL)" },
          { symbol: "VC", meaning: "Vital capacity (~4600 mL; excludes residual volume RV)" },
        ],
        "Total Lung Capacity = VC + RV; Dead space air ≈ 150 mL.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Sporozoite", detail: "Infective stage injected into human", tone: "primary" },
            { label: "Liver Schizogony", detail: "Pre-erythrocytic multiplication", tone: "neutral" },
            { label: "RBC Trophozoite", detail: "Haemozoin toxin -> chills/fever", tone: "warning" },
            { label: "Gametocytes", detail: "Sexual fusion in Anopheles gut", tone: "success" },
          ],
        },
        "Digenetic Life Cycle of Plasmodium vivax",
        "Primary (definitive) host = Female Anopheles (sexual phase); Secondary host = Human (asexual phase).",
      ),
      quickCheck(
        "Which stage of *Plasmodium* is infective to humans when a female *Anopheles* mosquito bites?",
        [
          { id: "a", text: "Merozoite" },
          { id: "b", text: "Sporozoite" },
          { id: "c", text: "Ookinete" },
        ],
        "b",
        "Sickle-shaped **sporozoites** stored in the mosquito's salivary glands enter human blood and migrate to hepatocytes.",
        "It comes directly from the mosquito's salivary glands.",
      ),
    ],
    noteNe: [
      table(
        ["फाइलम (Phylum)", "विशिष्ट कोष / अङ्ग", "उदाहरण"],
        [
          ["पोरिफेरा (Porifera)", "कोयानोसाइट्स (Choanocytes / Collar cells)", "*Sycon*, *Spongilla*"],
          ["निडारिया (Cnidaria)", "निडोब्लास्ट / नेमाटोसिस्ट", "*Hydra*, *Obelia*"],
          ["प्ल्याटिहेल्मिन्थेस", "फ्लेम कोष (Flame cells / Solenocytes)", "*Taenia*, *Fasciola*"],
          ["इकाइनोडर्माटा", "जल-सञ्चार प्रणाली (Water vascular system)", "*Asterias* (स्टारफिस)"],
        ],
        "CEE फाइलम विशिष्ट अङ्ग तालिका",
      ),
    ],
    noteEn: [
      table(
        ["Phylum", "Signature Structure / Cell", "Classic Example"],
        [
          ["Porifera", "Choanocytes (flagellated collar cells)", "*Sycon*, *Spongilla*"],
          ["Cnidaria", "Cnidoblasts with nematocysts", "*Hydra*, *Obelia*"],
          ["Platyhelminthes", "Flame cells (excretion/osmoregulation)", "*Taenia*, *Fasciola*"],
          ["Echinodermata", "Water vascular system (tube feet)", "*Asterias* (Starfish)"],
        ],
        "CEE Phylum Signature Features",
      ),
    ],
    exampleNe: [
      p(
        "यदि एउटी धाविकाको स्ट्रोक भोल्युम $80\\text{ mL}$ र हृदय दर $90\\text{ beats/min}$ भए हृदय निकास कति लिटर प्रति मिनेट हुन्छ ?",
      ),
      step(1, "$CO = 80 \\times 90 = 7200\\text{ mL/min}$।"),
      step(2, "लिटरमा रूपान्तरण गर्दा $\\frac{7200}{1000} = 7.2\\text{ L/min}$।"),
    ],
    exampleEn: [
      p(
        "If an athlete has a stroke volume of $80\\text{ mL}$ and heart rate of $90\\text{ beats/min}$, compute her cardiac output in L/min.",
      ),
      step(1, "$CO = 90 \\times 80 = 7200\\text{ mL/min}$."),
      step(2, "Divide by $1000$: $7.2\\text{ L/min}$."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("मानव श्वासप्रश्वासमा **Vital Capacity (VC)** बराबर के हुन्छ ?")],
      en: [p("Which equation correctly defines human respiratory **Vital Capacity (VC)**?")],
      options: [
        opt("a", "$TV + IRV + ERV + RV$", "$TV + IRV + ERV + RV$"),
        opt("b", "$TV + IRV + ERV$", "$TV + IRV + ERV$"),
        opt("c", "$ERV + RV$", "$ERV + RV$"),
        opt("d", "$TV + IRV$", "$TV + IRV$"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "$RV$ जोड्दा Total Lung Capacity (TLC) बन्छ, VC होइन।",
            en: "Adding $RV$ gives Total Lung Capacity (TLC), whereas Residual Volume cannot be exhaled.",
          },
          c: {
            ne: "$ERV + RV$ त Functional Residual Capacity (FRC) हो।",
            en: "$ERV + RV$ defines Functional Residual Capacity (FRC).",
          },
        }),
        explanation: {
          ne: [
            p(
              "बलपूर्वक सास फ्याँक्न र तान्न सकिने अधिकतम हावा $VC = TV + IRV + ERV$ हो; अवशिष्ट आयतन $RV$ बाहिर आउँदैन।",
            ),
          ],
          en: [
            p(
              "Vital capacity is the maximum air exchanged ($TV + IRV + ERV$); residual volume ($RV$) stays in the lungs.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-cee-botany",
    code: "ent-cee-bot-t1-shortcuts",
    titleNe: "CEE वनस्पतिशास्त्र: C3 बनाम C4 प्रकाश संश्लेषण र आनुवंशिकी",
    titleEn: "CEE Botany: C3 vs C4 Photosynthesis, Kranz Anatomy & Genetics",
    prefix: "CEE Botany High-Yield",
    lessonNe: [
      p(
        "CEE वनस्पतिशास्त्रमा मकै र उखुजस्ता {{C4 बिरुवाहरू|C4 Plants}} को क्रान्ज (Kranz) शारीरिक संरचना, $\\text{ATP}$ लागत तुलना र प्रकाश-श्वसन (Photorespiration) अनुपस्थिति मुख्य प्रश्न क्षेत्र हुन्।",
      ),
      formulaCard(
        "एक ग्लुकोज अणु संश्लेषणको ऊर्जा लागत (C3 vs C4)",
        "\\text{C}_3: 18\\text{ ATP} + 12\\text{ NADPH}_2, \\qquad \\text{C}_4: 30\\text{ ATP} + 12\\text{ NADPH}_2",
        [
          { symbol: "\\text{PEPcase}", meaning: "C4 मेसोफिलमा CO₂ ग्राही इन्जाइम (कुनै अक्सिजिनेज गतिविधि छैन)" },
          { symbol: "\\text{RuBisCO}", meaning: "C3 मेसोफिल र C4 बन्डल-शिथमा पाइने इन्जाइम" },
        ],
        "C4 पथमा प्रति CO₂ स्थिरीकरणमा २ अतिरिक्त ATP खर्च हुने भएकाले ६ CO₂ का लागि 18 + 12 = 30 ATP चाहिन्छ।",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "ATP",
          bars: [
            { label: "C3 पथ (गहुँ/धान)", value: 18, tone: "primary" },
            { label: "C4 पथ (मकै/उखु)", value: 30, tone: "warning" },
            { label: "NADPH₂ (दुवैमा समान)", value: 12, tone: "success" },
          ],
        },
        "१ अणु ग्लुकोज (6 CO₂) निर्माणमा C3 र C4 पथको ATP/NADPH₂ तुलना",
        "उच्च तापक्रम र तेज प्रकाशमा C4 बिरुवामा Photorespiration नहुनाले अधिक उत्पादन हुन्छ।",
      ),
      quickCheck(
        "मकै (C4 बिरुवा) को मेसोफिल कोषमा प्राथमिक $\\text{CO}_2$ ग्राही (acceptor) कुन अणु हो ?",
        [
          { id: "a", text: "RuBP (5-कार्बन)" },
          { id: "b", text: "PEP / फस्फोइनोलपाइरुभेट (3-कार्बन)" },
          { id: "c", text: "OAA / अक्सालोएसेटेट (4-कार्बन)" },
        ],
        "b",
        "C4 बिरुवाको मेसोफिल कोषमा ३-कार्बनयुक्त **PEP** ले PEPcase इन्जाइमको मद्दतले $\\text{CO}_2$ ग्रहण गरी प्रथम स्थिर ४-कार्बन यौगिक **OAA** बनाउँछ।",
        "ग्राही (3C) र प्रथम स्थिर उत्पादन (4C) बीच नझुक्किनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "CEE Botany heavily tests {{C4 Photosynthesis|C4 प्रकाश संश्लेषण}} (Kranz anatomy in maize/sugarcane), why photorespiration is suppressed, and exact ATP/NADPH₂ accounting per hexose formed.",
      ),
      formulaCard(
        "ATP & NADPH₂ Budget per Glucose Molecule",
        "\\text{C}_3: 18\\text{ ATP} + 12\\text{ NADPH}_2, \\qquad \\text{C}_4: 30\\text{ ATP} + 12\\text{ NADPH}_2",
        [
          {
            symbol: "\\text{PEPcase}",
            meaning: "Primary carboxylating enzyme in C4 mesophyll (no O₂ affinity)",
          },
          {
            symbol: "\\text{RuBisCO}",
            meaning: "Protected inside C4 bundle-sheath cells to block photorespiration",
          },
        ],
        "C4 consumes 2 extra ATP per CO₂ fixed (5 ATP total per CO₂ -> 30 ATP per glucose).",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "molecules",
          bars: [
            { label: "C3 Cycle ATP per Glucose", value: 18, tone: "primary" },
            { label: "C4 Cycle ATP per Glucose", value: 30, tone: "warning" },
            { label: "NADPH₂ (Both C3 & C4)", value: 12, tone: "success" },
          ],
        },
        "Energy Co-factors Required per Glucose (6 CO₂ Fixed)",
        "C4 plants pay +12 ATP to pump CO₂ into bundle-sheath chloroplasts and avoid photorespiration losses.",
      ),
      quickCheck(
        "In a C4 plant like maize, what is the primary $\\text{CO}_2$ acceptor inside mesophyll cells?",
        [
          { id: "a", text: "RuBP (5-carbon)" },
          { id: "b", text: "PEP — Phosphoenolpyruvate (3-carbon)" },
          { id: "c", text: "OAA — Oxaloacetate (4-carbon)" },
        ],
        "b",
        "**PEP (3C)** fixes $\\text{CO}_2$ via PEPcase in mesophyll cells; **OAA (4C)** is the *first stable product*, not the acceptor.",
        "Distinguish carefully between the 3C *acceptor* and the 4C *product*.",
      ),
    ],
    noteNe: [
      table(
        ["लक्षण", "C3 बिरुवा", "C4 बिरुवा"],
        [
          ["प्रथम स्थिर यौगिक", "3-PGA (३-कार्बन)", "OAA (४-कार्बन)"],
          ["Kranz शारीरिक संरचना", "अनुपस्थित", "उपस्थित (Dimorphic chloroplasts)"],
          ["प्रकाश-श्वसन (Photorespiration)", "उच्च", "नगण्य / अनुपस्थित"],
          [
            "उत्कृष्ट तापक्रम",
            "$15^\\circ\\text{C} - 25^\\circ\\text{C}$",
            "$30^\\circ\\text{C} - 45^\\circ\\text{C}$",
          ],
        ],
        "CEE C3 र C4 तुलनात्मक चार्ट",
      ),
    ],
    noteEn: [
      table(
        ["Feature", "C3 Plants", "C4 Plants"],
        [
          ["First stable product", "3-PGA (3-carbon)", "OAA (4-carbon)"],
          ["Kranz anatomy", "Absent", "Present (agranal bundle-sheath chloroplasts)"],
          ["Photorespiration", "High at high temp/O₂", "Virtually absent"],
          [
            "Optimum temperature",
            "$15^\\circ\\text{C} - 25^\\circ\\text{C}$",
            "$30^\\circ\\text{C} - 45^\\circ\\text{C}$",
          ],
        ],
        "CEE Botany C3 vs C4 High-Yield Table",
      ),
    ],
    exampleNe: [
      p(
        "यदि C4 बिरुवाले १२ मोल $\\text{CO}_2$ स्थिरीकरण गरी २ ग्लुकोज अणु बनायो भने जम्मा कति $\\text{ATP}$ खर्च हुन्छ ?",
      ),
      step(1, "C4 पथमा १ $\\text{CO}_2$ का लागि $3 + 2 = 5\\text{ ATP}$ आवश्यक पर्छ।"),
      step(2, "१२ $\\text{CO}_2$ का लागि $12 \\times 5 = 60\\text{ ATP}$ खर्च हुन्छ।"),
    ],
    exampleEn: [
      p(
        "How many total $\\text{ATP}$ molecules does a C4 plant spend to fix $12$ $\\text{CO}_2$ into $2$ molecules of glucose?",
      ),
      step(
        1,
        "Each $\\text{CO}_2$ fixed in C4 uses $3$ (Calvin) $+ 2$ (PEP regeneration) $= 5\\text{ ATP}$.",
      ),
      step(2, "For $12\\text{ CO}_2$: $12 \\times 5 = 60\\text{ ATP}$."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 3,
      ne: [p("क्रान्ज शारीरिक रचना (Kranz anatomy) भएका बिरुवामा बन्डल-शिथ हरितकण (Chloroplast) कस्ता हुन्छन् ?")],
      en: [
        p(
          "In plants with Kranz anatomy, how do bundle-sheath chloroplasts structurally differ from mesophyll chloroplasts?",
        ),
      ],
      options: [
        opt("a", "साना तर धेरै ग्राना (Grana) भएका", "Smaller with abundant grana"),
        opt("b", "ठूला तर ग्रानाविहीन (Agranal, PS II र ओ₂ ननिकाल्ने)", "Larger and agranal (lack PS II grana)"),
        opt("c", "क्यारोटिनोइड मात्र भएका", "Containing only carotenoids"),
        opt("d", "क्रिस्टीले भरिएका", "Filled with mitochondrial cristae"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "ग्रानायुक्त साना हरितकण मेसोफिल कोषमा हुन्छन्, बन्डल-शिथमा होइन।",
            en: "Small granal chloroplasts are found in mesophyll cells, not bundle-sheath cells.",
          },
          c: {
            ne: "बन्डल-शिथ हरितकणमा स्ट्रोमा र केल्भिन चक्रका इन्जाइम (RuBisCO) प्रचुर हुन्छन्।",
            en: "Bundle-sheath chloroplasts contain stroma rich in Calvin-cycle enzymes (RuBisCO).",
          },
        }),
        explanation: {
          ne: [
            p(
              "C4 बन्डल-शिथ कोषका हरितकण ठूला र ग्रानाविहीन (agranal) हुन्छन्, जसले गर्दा $\\text{O}_2$ ननिस्कने र RuBisCO प्रकाश-श्वसनबाट सुरक्षित रहने गर्छ।",
            ),
          ],
          en: [
            p(
              "Bundle-sheath chloroplasts in Kranz anatomy are large and agranal (lacking PS II water splitting), preventing local $\\text{O}_2$ accumulation around RuBisCO.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-cee-physics",
    code: "ent-cee-phy-t1-shortcuts",
    titleNe: "CEE भौतिकशास्त्र: तार तन्काउँदा प्रतिरोध ($n^2 R$) र रेडियोधर्मी क्षय",
    titleEn: "CEE Physics: Wire Stretching Resistance ($n^2R$), Ohm's Law & Half-Life",
    prefix: "CEE Physics High-Yield",
    lessonNe: [
      p(
        "CEE भौतिकशास्त्रका ५० मध्ये अधिकांश अंकगणित प्रश्नहरू स्थिर आयतनमा {{तार तन्काउँदा प्रतिरोध परिवर्तन|Wire-Stretching Resistance}} ($R' = n^2 R$), समानान्तर/श्रेणी परिपथ, र रेडियोधर्मी अर्ध-आयु ($N = N_0(1/2)^{t/T}$) बाट आउँछन्।",
      ),
      formulaCard(
        "प्रतिरोध रूपान्तरण र अर्ध-आयु सूत्र",
        "R' = n^2 R\\ (\\text{लम्बाइ } n \\text{ गुणा}), \\qquad N = N_0\\left(\\frac{1}{2}\\right)^{t/T_{1/2}}",
        [
          { symbol: "n = L'/L", meaning: "आयतन स्थिर रहँदा क्षेत्रफल 1/n हुने भएकाले R' = n²R" },
          { symbol: "T_{1/2}", meaning: "अर्ध-आयु: ln(2)/λ ≈ 0.693/λ" },
        ],
        "त्रिज्या r लाई 1/k गुणा घटाउँदा R' = k⁴R हुन्छ भन्ने नबिर्सनुहोस्।",
      ),
      explorer(
        "ohmsLaw",
        "ओहमको नियम र परिपथ एक्सप्लोरर (Ohm's Law Simulator)",
        "भोल्टेज $V$ र प्रतिरोध $R$ बदलेर धारा $I$ र शक्ति $P = V^2/R = I^2R$ तुरुन्त अवलोकन गर्नुहोस्।",
      ),
      quickCheck(
        "$4\\,\\Omega$ प्रतिरोध भएको समान तारलाई पगालेर/तानेर लम्बाइ दोब्बर ($n=2$) बनाइयो (आयतन स्थिर)। नयाँ प्रतिरोध कति हुन्छ ?",
        [
          { id: "a", text: "$8\\,\\Omega$" },
          { id: "b", text: "$16\\,\\Omega$" },
          { id: "c", text: "$2\\,\\Omega$" },
        ],
        "b",
        "आयतन $AL$ स्थिर रहँदा लम्बाइ दोब्बर भए क्षेत्रफल आधा हुन्छ। त्यसैले $R' = n^2 R = 2^2 \\times 4 = 16\\,\\Omega$।",
        "क्षेत्रफल पनि आधा हुने भएकाले $n$ होइन $n^2$ ले गुणन गर्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "High-frequency CEE Physics numericals test constant-volume {{Wire-Stretching Scaling|तार तन्काउने नियम}} ($R' = n^2 R$), series-parallel circuit power, and radioactive half-life ($N = N_0(1/2)^{t/T}$).",
      ),
      formulaCard(
        "Resistance Scaling & Radioactive Decay",
        "R' = n^2 R\\ (\\text{length } \\to nL), \\qquad R' = \\frac{R}{n^4}\\ (\\text{radius } \\to nr)",
        [
          { symbol: "n = L'/L", meaning: "Constant volume V = AL implies area becomes A/n" },
          { symbol: "N/N_0 = (1/2)^k", meaning: "Fraction undecayed after k = t/T₁/₂ half-lives" },
        ],
        "For small % stretching ΔL/L < 5%, percentage change in R ≈ 2(ΔL/L).",
      ),
      explorer(
        "ohmsLaw",
        "Interactive Ohm's Law & Circuit Power Explorer",
        "Adjust voltage and resistance to verify $I = V/R$ and $P = VI$ behavior dynamically.",
      ),
      quickCheck(
        "A $4\\,\\Omega$ uniform wire is stretched at constant volume to double its original length ($n=2$). Find its new resistance.",
        [
          { id: "a", text: "$8\\,\\Omega$" },
          { id: "b", text: "$16\\,\\Omega$" },
          { id: "c", text: "$2\\,\\Omega$" },
        ],
        "b",
        "By constant volume, doubling length halves cross-sectional area: $R' = n^2 R = 2^2 \\times 4 = 16\\,\\Omega$.",
        "Apply $R' = n^2 R$, not linear scaling.",
      ),
    ],
    noteNe: [
      table(
        ["बल्ब / हीटर परिपथ", "सूत्र", "तुलना"],
        [
          ["समान भोल्टेज (समानान्तर)", "$P = V^2 / R$", "कम प्रतिरोधको बल्ब चम्किलो बल्यो"],
          ["समान धारा (श्रेणीक्रम)", "$P = I^2 R$", "बढी प्रतिरोधको बल्ब चम्किलो बल्यो"],
          [
            "दुई हीटर श्रेणीक्रममा उमाल्ने समय",
            "$t_{\\text{series}} = t_1 + t_2$",
            "समानान्तर: $\\frac{1}{t_p} = \\frac{1}{t_1} + \\frac{1}{t_2}$",
          ],
        ],
        "CEE विद्युतीय शक्ति र हीटर सर्टकट",
      ),
    ],
    noteEn: [
      table(
        ["Circuit Setup", "Governing Law", "Which Bulb Glows Brighter?"],
        [
          ["Parallel (constant $V$)", "$P = V^2 / R$", "Lower $R$ (higher wattage rating)"],
          ["Series (constant $I$)", "$P = I^2 R$", "Higher $R$ (lower wattage rating)"],
          [
            "Boilers ($t_1, t_2$)",
            "$t_{\\text{series}} = t_1 + t_2$",
            "$t_{\\text{parallel}} = \\frac{t_1 t_2}{t_1 + t_2}$",
          ],
        ],
        "CEE Heating & Bulb Power Shortcuts",
      ),
    ],
    exampleNe: [
      p("अर्ध-आयु $10\\text{ दिन}$ भएको रेडियोधर्मी तत्त्व $30\\text{ दिन}$ पछि कति प्रतिशत बाँकी रहन्छ ?"),
      step(1, "अर्ध-आयु सङ्ख्या $k = \\frac{30}{10} = 3$।"),
      step(2, "बाँकी अंश $\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8} = 12.5\\%$ ($87.5\\%$ क्षय भयो)।"),
    ],
    exampleEn: [
      p(
        "A radioactive isotope has $T_{1/2} = 10\\text{ days}$. What percentage remains undecayed after $30\\text{ days}$?",
      ),
      step(1, "Number of half-lives $k = 30 / 10 = 3$."),
      step(2, "Remaining fraction $= (1/2)^3 = 1/8 = 12.5\\%$ (and $87.5\\%$ has decayed)."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 3,
      ne: [
        p(
          "$220\\text{ V}$ मा रेट गरिएका $100\\text{ W}$ र $25\\text{ W}$ का दुई बल्बहरू श्रेणीक्रम (Series) मा जोडी $220\\text{ V}$ मा बाल्दा कुन बढी चम्किलो बल्छ ?",
        ),
      ],
      en: [
        p(
          "A $100\\text{ W}, 220\\text{ V}$ bulb and a $25\\text{ W}, 220\\text{ V}$ bulb are connected in **series** across $220\\text{ V}$. Which glows brighter?",
        ),
      ],
      options: [
        opt("a", "$100\\text{ W}$ बल्ब", "$100\\text{ W}$ bulb"),
        opt(
          "b",
          "$25\\text{ W}$ बल्ब (किनकि यसको प्रतिरोध ४ गुणा बढी छ)",
          "$25\\text{ W}$ bulb (because its resistance is $4\\times$ higher)",
        ),
        opt("c", "दुवै बराबर बल्छन्", "Both glow equally"),
        opt("d", "$100\\text{ W}$ बल्ब फ्युज हुन्छ", "The $100\\text{ W}$ bulb fuses first"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "$100\\text{ W}$ बल्ब समानान्तरमा मात्र चम्किलो हुन्छ; श्रेणीक्रममा $I$ समान हुँदा बढी $R$ जित्छ।",
            en: "$100\\text{ W}$ glows brighter in parallel; in series, equal current favors the higher-resistance bulb.",
          },
          c: {
            ne: "तिनीहरूको प्रतिरोध फरक ($R_{25} = 4 R_{100}$) भएकाले बराबर शक्ति खपत हुँदैन।",
            en: "Their resistances differ by a factor of $4$, so power dissipation is unequal.",
          },
        }),
        explanation: {
          ne: [
            p(
              "$R = V^2/P$ बाट $25\\text{ W}$ को प्रतिरोध $100\\text{ W}$ भन्दा ४ गुणा बढी हुन्छ। श्रेणीक्रममा $P_{\\text{actual}} = I^2 R$ हुने भएकाले $25\\text{ W}$ बल्ब चम्किलो बल्छ।",
            ),
          ],
          en: [
            p(
              "Since $R = V^2/P$, the $25\\text{ W}$ bulb has $4\\times$ the resistance of the $100\\text{ W}$ bulb. In series ($P_{\\text{actual}} = I^2 R$), it dissipates $4\\times$ more heat and glows brighter.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-cee-chemistry",
    code: "ent-cee-che-t1-shortcuts",
    titleNe: "CEE रसायनशास्त्र: स्पिन चुम्बकीय आघूर्ण ($\\mu$), बफर pH र जैविक अणु",
    titleEn: "CEE Chemistry: Spin Magnetic Moment, Buffer pH & Coordination Rules",
    prefix: "CEE Chemistry High-Yield",
    lessonNe: [
      p(
        "CEE रसायनशास्त्रमा संक्रमण धातु आयनको {{स्पिन चुम्बकीय आघूर्ण|Spin-Only Magnetic Moment}} $\\mu = \\sqrt{n(n+2)}\\text{ BM}$ र अम्लीय/क्षारीय बफरको हेन्डरसन–ह्यासलबाक समीकरण अति नियमित प्रश्न हुन्।",
      ),
      formulaCard(
        "चुम्बकीय आघूर्ण र बफर pH समीकरण",
        "\\mu = \\sqrt{n(n+2)}\\text{ BM}, \\qquad \\text{pH} = \\text{p}K_a + \\log_{10}\\frac{[\\text{Salt}]}{[\\text{Acid}]}",
        [
          { symbol: "n", meaning: "अयुग्मित (unpaired) d/f इलेक्ट्रोन सङ्ख्या (0..5 मा μ ≈ n + 0.9)" },
          { symbol: "[\\text{Salt}]=[\\text{Acid}]", meaning: "अधिकतम बफर क्षमता: pH = pKₐ" },
        ],
        "n = 1 -> 1.73 BM, n = 2 -> 2.83 BM, n = 3 -> 3.87 BM, n = 4 -> 4.90 BM, n = 5 -> 5.92 BM।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "इलेक्ट्रोन विन्यास", detail: "पहिले 4s हटाउनुहोस्", tone: "primary" },
            { label: "अयुग्मित n गन्नुहोस्", detail: "दुर्बल vs प्रबल लिगान्ड", tone: "neutral" },
            { label: "μ = √(n(n+2))", detail: "इकाइ Bohr Magneton", tone: "warning" },
            { label: "रङ र स्वभाव", detail: "n > 0 अनुचुम्बकीय + रङ्गीन", tone: "success" },
          ],
        },
        "d-ब्लक आयनको चुम्बकीय र रङ परीक्षण चरण",
        "लिगान्ड प्रबल भए ($\\text{CN}^-, \\text{CO}$) जोडी बनाउँछ र $n$ घट्छ।",
      ),
      quickCheck(
        "$\\text{Fe}^{3+}$ ($Z = 26$) आयनमा अयुग्मित इलेक्ट्रोन $n$ र स्पिन-मात्र चुम्बकीय आघूर्ण $\\mu$ कति हुन्छ ?",
        [
          { id: "a", text: "$n = 4,\\ \\mu \\approx 4.90\\text{ BM}$" },
          { id: "b", text: "$n = 5,\\ \\mu \\approx 5.92\\text{ BM}$" },
          { id: "c", text: "$n = 3,\\ \\mu \\approx 3.87\\text{ BM}$" },
        ],
        "b",
        "$\\text{Fe}$ ($3d^6 4s^2$) बाट ३ इलेक्ट्रोन हट्दा $\\text{Fe}^{3+} = 3d^5$ हुन्छ, अतः $n=5$ र $\\mu = \\sqrt{5(7)} = \\sqrt{35} \\approx 5.92\\text{ BM}$।",
        "$4s$ बाट २ र $3d$ बाट १ इलेक्ट्रोन हटाउनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "CEE Chemistry consistently tests transition-metal {{Spin-Only Magnetic Moment|स्पिन चुम्बकीय आघूर्ण}} $\\mu = \\sqrt{n(n+2)}\\text{ BM}$ alongside the Henderson-Hasselbalch buffer equation and crystal-field splitting.",
      ),
      formulaCard(
        "Magnetic Moment & Buffer Equations",
        "\\mu = \\sqrt{n(n+2)}\\text{ BM}, \\qquad \\text{pH} = \\text{p}K_a + \\log_{10}\\frac{[\\text{Salt}]}{[\\text{Acid}]}",
        [
          { symbol: "n", meaning: "Number of unpaired electrons (shortcut: μ ≈ n + 0.9)" },
          { symbol: "[\\text{Salt}]=[\\text{Acid}]", meaning: "Maximum buffer capacity when pH = pKₐ" },
        ],
        "Quick map: n=1 (1.73), n=2 (2.83), n=3 (3.87), n=4 (4.90), n=5 (5.92) BM.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "d-count after charge", detail: "Remove 4s electrons first", tone: "primary" },
            { label: "Check ligand strength", detail: "CN⁻/CO pair vs F⁻/H₂O high-spin", tone: "neutral" },
            { label: "Count unpaired n", detail: "Apply Hund's rule", tone: "warning" },
            { label: "μ = √(n(n+2))", detail: "Predict color & paramagnetism", tone: "success" },
          ],
        },
        "CEE Transition Metal Magnetic Check",
        "$d^0$ and $d^{10}$ ions ($\\text{Sc}^{3+}, \\text{Ti}^{4+}, \\text{Cu}^+, \\text{Zn}^{2+}$) have $n=0$ and are diamagnetic & colorless.",
      ),
      quickCheck(
        "What are the unpaired electron count $n$ and spin-only magnetic moment of free $\\text{Fe}^{3+}$ ($Z = 26$)?",
        [
          { id: "a", text: "$n = 4,\\ \\mu \\approx 4.90\\text{ BM}$" },
          { id: "b", text: "$n = 5,\\ \\mu \\approx 5.92\\text{ BM}$" },
          { id: "c", text: "$n = 3,\\ \\mu \\approx 3.87\\text{ BM}$" },
        ],
        "b",
        "Neutral Fe is $[\\text{Ar}]3d^6 4s^2$. Removing two $4s$ and one $3d$ electron yields $3d^5$ ($n=5$), giving $\\sqrt{5\\times 7} = \\sqrt{35} \\approx 5.92\\text{ BM}$.",
        "Remember $4s$ electrons are always removed before $3d$.",
      ),
    ],
    noteNe: [
      table(
        ["अयुग्मित $n$", "सूत्र $\\sqrt{n(n+2)}$", "मान (BM)", "आयन उदाहरण"],
        [
          ["$0$", "$\\sqrt{0}$", "$0.00$", "$\\text{Zn}^{2+}, \\text{Cu}^+, \\text{Sc}^{3+}$"],
          ["$1$", "$\\sqrt{3}$", "$1.73$", "$\\text{Cu}^{2+}, \\text{Ti}^{3+}$"],
          ["$3$", "$\\sqrt{15}$", "$3.87$", "$\\text{Cr}^{3+}, \\text{Co}^{2+}$"],
          ["$5$", "$\\sqrt{35}$", "$5.92$", "$\\text{Mn}^{2+}, \\text{Fe}^{3+}$"],
        ],
        "स्पिन-मात्र चुम्बकीय आघूर्ण तालिका",
      ),
    ],
    noteEn: [
      table(
        ["Unpaired $n$", "Formula $\\sqrt{n(n+2)}$", "Value (BM)", "Common CEE Ions"],
        [
          ["$0$", "$\\sqrt{0}$", "$0.00$", "$\\text{Zn}^{2+}, \\text{Cu}^+, \\text{Sc}^{3+}$"],
          ["$1$", "$\\sqrt{3}$", "$1.73$", "$\\text{Cu}^{2+}, \\text{Ti}^{3+}$"],
          ["$3$", "$\\sqrt{15}$", "$3.87$", "$\\text{Cr}^{3+}, \\text{Co}^{2+}$"],
          ["$5$", "$\\sqrt{35}$", "$5.92$", "$\\text{Mn}^{2+}, \\text{Fe}^{3+}$"],
        ],
        "Spin-Only Magnetic Moment Table",
      ),
    ],
    exampleNe: [
      p(
        "$0.2\\text{ M}$ $\\text{CH}_3\\text{COOH}$ ($\\text{p}K_a = 4.76$) र $0.2\\text{ M}$ $\\text{CH}_3\\text{COONa}$ को बराबर आयतन मिसाउँदा बफरको $\\text{pH}$ कति हुन्छ ?",
      ),
      step(1, "बराबर आयतन मिसाउँदा $[\\text{Salt}] = [\\text{Acid}] = 0.1\\text{ M}$ हुन्छ।"),
      step(2, "$\\text{pH} = 4.76 + \\log_{10}(1) = 4.76 + 0 = 4.76$।"),
    ],
    exampleEn: [
      p(
        "Equal volumes of $0.2\\text{ M}$ $\\text{CH}_3\\text{COOH}$ ($\\text{p}K_a = 4.76$) and $0.2\\text{ M}$ $\\text{CH}_3\\text{COONa}$ are mixed. Find the resulting buffer $\\text{pH}$.",
      ),
      step(1, "Equal dilution leaves $[\\text{Salt}] = [\\text{Acid}] = 0.1\\text{ M}$."),
      step(2, "$\\text{pH} = 4.76 + \\log_{10}(1) = 4.76$."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("निम्नलिखितमध्ये कुन आयन **रङविहीन (colorless) र प्रतिचुम्बकीय (diamagnetic)** दुवै हुन्छ ?")],
      en: [p("Which of the following ions is both **colorless** and **diamagnetic** in aqueous solution?")],
      options: [
        opt("a", "$\\text{Cu}^{2+}$ ($Z=29$)", "$\\text{Cu}^{2+}$ ($Z=29$)"),
        opt("b", "$\\text{Ti}^{3+}$ ($Z=22$)", "$\\text{Ti}^{3+}$ ($Z=22$)"),
        opt("c", "$\\text{Cu}^{+}$ ($Z=29$)", "$\\text{Cu}^{+}$ ($Z=29$)"),
        opt("d", "$\\text{V}^{3+}$ ($Z=23$)", "$\\text{V}^{3+}$ ($Z=23$)"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "$\\text{Cu}^{2+}$ ($3d^9$) मा १ अयुग्मित इलेक्ट्रोन हुने भएकाले नीलो र अनुचुम्बकीय हुन्छ।",
            en: "$\\text{Cu}^{2+}$ ($3d^9$) has 1 unpaired electron, making it blue and paramagnetic.",
          },
          b: {
            ne: "$\\text{Ti}^{3+}$ ($3d^1$) बैजनी र अनुचुम्बकीय हुन्छ।",
            en: "$\\text{Ti}^{3+}$ ($3d^1$) has 1 unpaired electron and is purple.",
          },
        }),
        explanation: {
          ne: [
            p(
              "$\\text{Cu}^+$ को विन्यास $3d^{10}$ (सबै कक्ष पूर्ण भरिएका, $n=0$) भएकाले d–d संक्रमण हुँदैन र प्रतिचुम्बकीय तथा रङविहीन हुन्छ।",
            ),
          ],
          en: [
            p(
              "$\\text{Cu}^+$ has a completely filled $3d^{10}$ configuration ($n = 0$), allowing no d–d transitions and zero magnetic moment.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-cee-mat",
    code: "ent-cee-mat-t1-shortcuts",
    titleNe: "CEE MAT: घडी कोण, श्रेणी क्रम, रगत नाता र सिलोजिज्म",
    titleEn: "CEE MAT: Clock Angles, Number Series, Coding & Syllogisms",
    prefix: "CEE MAT High-Yield",
    lessonNe: [
      p(
        "CEE मा मानसिक क्षमता परीक्षण (MAT) का २० अङ्क सजिलै पक्का गर्न {{घडीको सुई बीचको कोण|Clock Hands Angle}}, श्रेणीको दोस्रो अन्तर (Second-difference), र कोडिङ–डिकोडिङका सूत्र सबैभन्दा उपयोगी हुन्छन्।",
      ),
      formulaCard(
        "घडी कोण र समवर्ती (Overlap) सूत्र",
        "\\theta = \\left| 30H - \\frac{11}{2}M \\right|",
        [
          { symbol: "H,\\ M", meaning: "घण्टा (1–12) र मिनेट (0–59)" },
          { symbol: "360^\\circ - \\theta", meaning: "यदि θ > 180° भए सानो कोण निकाल्न" },
        ],
        "मिनेट र घण्टा सुई बीचको कोण सोधिनासाथ सिधै |30H - 5.5M| प्रयोग गर्नुहोस्।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "श्रेणी (Series)", detail: "अन्तर -> दोस्रो अन्तर -> वर्ग/घन ± k", tone: "primary" },
            { label: "अक्षर कोड", detail: "EJOTY (5, 10, 15, 20, 25)", tone: "neutral" },
            { label: "विपरीत जोडी", detail: "योगफल = 27 (A↔Z, B↔Y)", tone: "warning" },
            { label: "दिशा / पाइथागोरस", detail: "(3,4,5) वा (5,12,13) त्रिक", tone: "success" },
          ],
        },
        "CEE MAT २० अङ्क समाधान गर्ने ४ स्तम्भ",
        "रगत नाता (Blood Relations) मा पुस्ताअनुसार $+$, $-$ चिन्ह र ठाडो वृक्ष बनाउनुहोस्।",
      ),
      quickCheck(
        "घडीमा ठीक $3:30$ बज्दा घण्टा र मिनेटको सुई बीचको सानो कोण कति डिग्री हुन्छ ?",
        [
          { id: "a", text: "$90^\\circ$" },
          { id: "b", text: "$75^\\circ$" },
          { id: "c", text: "$60^\\circ$" },
        ],
        "b",
        "$\\theta = |30(3) - 5.5(30)| = |90 - 165| = 75^\\circ$।",
        "$3:30$ मा घण्टाको सुई $3$ र $4$ को ठीक बीचमा ($105^\\circ$) हुन्छ, मिनेटको सुई $6$ ($180^\\circ$) मा हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Securing top marks in the 20-mark CEE Mental Agility Test (MAT) depends on rapid formulas for {{Clock Angles|घडीको कोण}}, difference-of-differences series, EJOTY letter indexing, and Venn syllogisms.",
      ),
      formulaCard(
        "Exact Angle Between Clock Hands",
        "\\theta = \\left| 30H - \\frac{11}{2}M \\right|",
        [
          { symbol: "H,\\ M", meaning: "Hour reading (1–12) and Minute reading (0–59)" },
          { symbol: "\\min(\\theta, 360^\\circ - \\theta)", meaning: "Acute/reflex adjustment if θ > 180°" },
        ],
        "Instant check: every minute the minute hand gains 5.5° over the hour hand.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Number Series", detail: "Check 1st diff -> 2nd diff -> n²/n³ ± k", tone: "primary" },
            { label: "EJOTY Indexing", detail: "E=5, J=10, O=15, T=20, Y=25", tone: "neutral" },
            { label: "Opposite Pairs", detail: "A+Z = 27, C+X = 27", tone: "warning" },
            { label: "Pythagorean Triples", detail: "(3,4,5), (5,12,13), (8,15,17)", tone: "success" },
          ],
        },
        "CEE MAT Speed Toolkit",
        "Sketch minimal Venn circles for 'All / Some / No' syllogism statements to avoid hidden assumptions.",
      ),
      quickCheck(
        "What is the smaller angle between the hour and minute hands of a clock at $3:30$?",
        [
          { id: "a", text: "$90^\\circ$" },
          { id: "b", text: "$75^\\circ$" },
          { id: "c", text: "$60^\\circ$" },
        ],
        "b",
        "$\\theta = |30(3) - 5.5(30)| = |90 - 165| = 75^\\circ$.",
        "Remember the hour hand has moved halfway between 3 and 4.",
      ),
    ],
    noteNe: [
      table(
        ["विषय", "सर्टकट नियम", "सावधानी"],
        [
          ["अर्को अङ्क श्रेणी", "अन्तर वा गुणा जाँच्नुहोस्", "एकाएक बढेमा $\\times n \\pm k$ हेर्नुहोस्"],
          ["अधिअङ्क (24h/12h)", "१२ घण्टामा सुई ११ पटक मिल्छन्", "२४ घण्टामा २२ पटक (१२ मा दोहोरिन्छ)"],
          ["लीप वर्ष (Leap Year)", "सामान्य शताब्दी 400 ले भाग जानुपर्छ", "1900 लीप वर्ष होइन, 2000 हो"],
        ],
        "CEE MAT द्रुत नियमहरू",
      ),
    ],
    noteEn: [
      table(
        ["Topic", "Shortcut Rule", "Common Trap"],
        [
          ["Clock coincidences", "11 times in 12 h, 22 times in 24 h", "12:00 counts once per 12 h cycle"],
          ["Century leap years", "Divisible by 400 (e.g., 2000 yes)", "1900 is NOT a leap year"],
          ["Coding opposites", "Sum of positions = 27", "Reverse word order check"],
        ],
        "CEE MAT Quick Reference",
      ),
    ],
    exampleNe: [
      p("श्रेणी $2, 6, 12, 20, 30, ?$ मा प्रश्नचिन्ह भएको ठाउँमा कुन सङ्ख्या आउँछ ?"),
      step(1, "क्रमशः अन्तरहरू निकालौँ: $6-2=4$, $12-6=6$, $20-12=8$, $30-20=10$।"),
      step(2, "अन्तर $+2$ ले बढिरहेको हुनाले अर्को अन्तर $12$ हुन्छ: $30 + 12 = 42$ ($6\\times 7$)।"),
    ],
    exampleEn: [
      p("Find the next number in the series: $2, 6, 12, 20, 30, ?$"),
      step(1, "First differences: $4, 6, 8, 10$ (increasing by $+2$ each step)."),
      step(2, "Next difference is $12$, giving $30 + 12 = 42$ (also $n(n+1)$ at $n=6$)."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("अक्षर कोडिङमा यदि `NEPAL` लाई `OGSFP` लेखिन्छ भने `KATH` लाई के लेखिन्छ ? (+1, +2, +3, +4 क्रम)")],
      en: [
        p(
          "In a certain code, `NEPAL` is written as `OGSFP` (+1, +2, +3, +4, +5 shift). How is `KATH` written?",
        ),
      ],
      options: [
        opt("a", "`LCVL`", "`LCVL`"),
        opt("b", "`LCWL`", "`LCWL`"),
        opt("c", "`LBVL`", "`LBVL`"),
        opt("d", "`MCWL`", "`MCWL`"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "`T` (+20) बाट +3 गर्दा `W` (23) हुन्छ, `V` (22) होइन।",
            en: "Shifting `T` by $+3$ gives `W` (23), not `V` (22).",
          },
          c: {
            ne: "`A` (1) मा $+2$ गर्दा `C` (3) हुन्छ, `B` (2) होइन।",
            en: "Shifting `A` by $+2$ gives `C`, not `B`.",
          },
        }),
        explanation: {
          ne: [p("`K(+1)->L`, `A(+2)->C`, `T(+3)->W`, `H(+4)->L` अर्थात् `LCWL`।")],
          en: [
            p("Applying progressive shifts: `K(+1)->L`, `A(+2)->C`, `T(+3)->W`, `H(+4)->L` yields `LCWL`."),
          ],
        },
      },
    },
  },

  // ── CMAT & BSc CSIT ─────────────────────────────────────────────────────────
  {
    parentCode: "ent-cmat-quant",
    code: "ent-cmat-qnt-t1-shortcuts",
    titleNe: "CMAT परिमाणात्मक क्षमता: क्रमिक प्रतिशत, नाफा-नोक्सान र ब्याज",
    titleEn: "CMAT Quantitative: Successive % Change, Profit/Loss & CI Shortcuts",
    prefix: "CMAT Quant High-Yield",
    lessonNe: [
      p(
        "TU CMAT को परिमाणात्मक खण्डमा २५ प्रश्नहरू कम समयमा मिलाउन {{क्रमिक प्रतिशत परिवर्तन|Successive Percentage Rule}} ($a + b + \\frac{ab}{100}$) र २ वर्षे चक्रवृद्धि–साधारण ब्याज अन्तर सूत्र अत्यन्त प्रभावकारी हुन्छन्।",
      ),
      formulaCard(
        "CMAT क्रमिक प्रतिशत र चक्रवृद्धि ब्याज सर्टकट",
        "\\text{Net } \\% = a + b + \\frac{ab}{100}, \\qquad \\text{CI}_2 - \\text{SI}_2 = P\\left(\\frac{R}{100}\\right)^2",
        [
          { symbol: "a,\\ b", meaning: "क्रमशः प्रतिशत वृद्धि (+) वा छूट (-)" },
          { symbol: "P,\\ R", meaning: "सावाँ र वार्षिक ब्याज दर" },
        ],
        "क्रमिक छूटमा दुवै अङ्क ऋणात्मक राख्नुहोस्; २ वर्षे CI-SI अन्तरमा सिधै PR²/10000 लगाउनुहोस्।",
      ),
      explorer(
        "compoundInterest",
        "CMAT ब्याज तथा वृद्धि सिम्युलेटर (Compound Interest Explorer)",
        "सावाँ, दर र समय परिवर्तन गरी साधारण र चक्रवृद्धि ब्याजको अन्तर प्रत्यक्ष हेर्नुहोस्।",
      ),
      quickCheck(
        "कुनै वस्तुमा क्रमिक रूपमा २०% र १०% छूट दिइयो भने एकल समतुल्य छूट (Single Equivalent Discount) कति प्रतिशत हुन्छ ?",
        [
          { id: "a", text: "$30\\%$" },
          { id: "b", text: "$28\\%$" },
          { id: "c", text: "$25\\%$" },
        ],
        "b",
        "$-20 - 10 + \\frac{(-20)(-10)}{100} = -30 + 2 = -28\\%$ अर्थात् २८% एकल छूट।",
        "क्रमिक छूट जहिले पनि योगफल ($20+10=30\\%$) भन्दा कम हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "To beat the clock in TU CMAT Quantitative Ability (25 questions), master the {{Successive Percentage Formula|क्रमिक प्रतिशत सूत्र}} ($a + b + \\frac{ab}{100}$) and the 2-year Compound-vs-Simple Interest shortcut.",
      ),
      formulaCard(
        "CMAT Successive % & 2-Year CI–SI Difference",
        "\\text{Net } \\% = a + b + \\frac{ab}{100}, \\qquad \\text{CI}_2 - \\text{SI}_2 = P\\left(\\frac{R}{100}\\right)^2",
        [
          { symbol: "a,\\ b", meaning: "Sequential percentage changes (+ increase, - discount)" },
          { symbol: "P,\\ R", meaning: "Principal amount and annual rate %" },
        ],
        "For equal gain% and loss% of x%, there is ALWAYS a net loss of (x/10)²%.",
      ),
      explorer(
        "compoundInterest",
        "CMAT Interest & Growth Rate Simulator",
        "Slide principal, rate, and years to visualize compound divergence over simple interest.",
      ),
      quickCheck(
        "Two successive discounts of $20\\%$ and $10\\%$ are offered on a marked price. What is the single equivalent discount?",
        [
          { id: "a", text: "$30\\%$" },
          { id: "b", text: "$28\\%$" },
          { id: "c", text: "$25\\%$" },
        ],
        "b",
        "Using $-20 - 10 + \\frac{(-20)(-10)}{100} = -30 + 2 = -28\\%$, the single equivalent discount is $28\\%$.",
        "Successive discounts are always slightly smaller than their plain sum.",
      ),
    ],
    noteNe: [
      table(
        ["अवस्था", "CMAT सर्टकट", "उदाहरण"],
        [
          [
            "समान मूल्यमा $x\\%$ नाफा र $x\\%$ नोक्सान",
            "सधैँ नोक्सान $= \\frac{x^2}{100}\\%$",
            "२०% नाफा र २०% नोक्सान -> ४% नोक्सान",
          ],
          ["मूल्य $x\\%$ बढ्दा खपत कटौती", "$\\frac{x}{100+x}\\times 100\\%$", "२५% बढ्दा खर्च बराबर राख्न २०% कम"],
          ["२ वर्षे CI - SI अन्तर", "$P(R/100)^2$", "रु १०,००० मा १०% ले अन्तर = रु १००"],
        ],
        "CMAT परिमाणात्मक सर्टकट सारांश",
      ),
    ],
    noteEn: [
      table(
        ["Pattern", "CMAT Shortcut", "Mental Example"],
        [
          [
            "Same SP: $+x\\%$ gain & $-x\\%$ loss",
            "Always net loss $= \\frac{x^2}{100}\\%$",
            "$\\pm 20\\% \\implies 4\\%$ net loss",
          ],
          [
            "Price $+x\\%$ -> cut usage %",
            "$\\frac{x}{100 + x} \\times 100\\%$",
            "$+25\\% \\implies -20\\%$ usage",
          ],
          ["2-yr CI minus SI", "$P(R/100)^2$", "Rs. $10{,}000$ at $10\\%$ $\\implies$ Rs. $100$"],
        ],
        "CMAT Quantitative Cheat Sheet",
      ),
    ],
    exampleNe: [
      p("यदि $\\text{रु } 8000$ को १०% वार्षिक दरले २ वर्षको चक्रवृद्धि र साधारण ब्याजको अन्तर कति हुन्छ ?"),
      step(1, "सूत्र $\\text{CI}_2 - \\text{SI}_2 = P\\left(\\frac{R}{100}\\right)^2$ लगाऔँ।"),
      step(2, "$8000 \\times (0.1)^2 = 8000 \\times 0.01 = \\text{रु } 80$।"),
    ],
    exampleEn: [
      p(
        "Find the difference between compound and simple interest on Rs. $8000$ at $10\\%$ p.a. for $2$ years.",
      ),
      step(1, "Apply $\\text{CI}_2 - \\text{SI}_2 = P(R/100)^2$."),
      step(2, "$8000 \\times (10/100)^2 = 8000 \\times 0.01 = \\text{Rs. } 80$."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("पेट्रोलको मूल्य २५% ले बढ्दा मासिक खर्च नबढाउन उपभोग कति प्रतिशतले घटाउनुपर्छ ?")],
      en: [
        p(
          "If fuel price increases by $25\\%$, by what percentage must consumption be reduced to keep expenditure unchanged?",
        ),
      ],
      options: [
        opt("a", "$25\\%$", "$25\\%$"),
        opt("b", "$20\\%$", "$20\\%$"),
        opt("c", "$16.67\\%$", "$16.67\\%$"),
        opt("d", "$33.33\\%$", "$33.33\\%$"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "$25\\%$ घटाउँदा कुल खर्च $1.25 \\times 0.75 = 0.9375$ भई ६.२५% कम हुन्छ।",
            en: "Cutting consumption by $25\\%$ reduces spend by $6.25\\%$ ($1.25 \\times 0.75 = 0.9375$).",
          },
          c: {
            ne: "$16.67\\%$ त मूल्य २०% बढ्दा लागू हुन्छ।",
            en: "$16.67\\%$ applies when price rises by $20\\%$, not $25\\%$.",
          },
        }),
        explanation: {
          ne: [p("$\\frac{25}{100 + 25} \\times 100\\% = \\frac{25}{125} \\times 100\\% = 20\\%$।")],
          en: [p("Consumption cut $= \\frac{25}{100 + 25} \\times 100\\% = 20\\%$.")],
        },
      },
    },
  },
  {
    parentCode: "ent-cmat-verbal",
    code: "ent-cmat-vrb-t1-shortcuts",
    titleNe: "CMAT भाषिक क्षमता: समरूपता (Analogies), मुहावरा र वाक्य सुधार",
    titleEn: "CMAT Verbal Ability: Analogy Bridges, Parallelism & Modifiers",
    prefix: "CMAT Verbal High-Yield",
    lessonNe: [
      p(
        "CMAT भाषिक क्षमता खण्डमा शब्दावली समरूपता ({{Analogy Bridges|समरूपता सेतु}}), समानान्तर संरचना (Parallelism), र Dangling Modifiers जस्ता त्रुटि पत्ता लगाउने कौशल जाँचिन्छ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "१. जोडी वाक्य बनाउनुहोस्", detail: "A भनेको B हो/गर्छ", tone: "primary" },
            { label: "२. शब्द वर्ग मिलाउनुहोस्", detail: "Noun:Noun वा Adj:Adj", tone: "neutral" },
            { label: "३. क्रम जाँच्नुहोस्", detail: "कारण->असर वा असर->कारण", tone: "warning" },
            { label: "४. उत्तम विकल्प छान्नुहोस्", detail: "सटीक सम्बन्ध मेल", tone: "success" },
          ],
        },
        "CMAT Analogy (A : B :: C : ?) हल गर्ने ४-चरणीय सेतु विधि",
        "सधैँ पहिले शब्दहरूबीच स्पष्ट वाक्य सम्बन्ध बनाएर मात्र विकल्प जाँच्नुहोस्।",
      ),
      table(
        ["व्याकरण त्रुटि प्रकार", "गलत वाक्य", "शुद्ध वाक्य"],
        [
          [
            "समानान्तरता (Parallelism)",
            "`She likes hiking, swimming, and to run.`",
            "`She likes hiking, swimming, and running.`",
          ],
          [
            "झुण्डिएको विशेषण (Dangling)",
            "`Walking down the road, the mountain appeared.`",
            "`Walking down the road, I saw the mountain.`",
          ],
          [
            "`Not only ... but also`",
            "`He is not only smart but works hard.`",
            "`He is not only smart but also hardworking.`",
          ],
        ],
        "CMAT वाक्य सुधारका शीर्ष नियमहरू",
      ),
      quickCheck(
        "तलका मध्ये व्याकरणीय रूपमा समानान्तर (Parallel) र शुद्ध वाक्य कुन हो ?",
        [
          { id: "a", text: "`The course teaches reading carefully, analytical writing, and how to speak.`" },
          {
            id: "b",
            text: "`The course teaches careful reading, analytical writing, and persuasive speaking.`",
          },
          { id: "c", text: "`The course teaches to read carefully, writing analytically, and speaking.`" },
        ],
        "b",
        "तीनवटै पद एउटै विशेषण + नाम/gerund ढाँचा (`careful reading, analytical writing, persuasive speaking`) मा भएकाले विकल्प (b) शुद्ध छ।",
        "तीनैवटा कार्य एउटै व्याकरणिक ढाँचामा छ कि छैन हेर्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "CMAT Verbal Ability (25 questions) focuses heavily on precision {{Analogy Bridges|समरूपता सेतु}}, parallel grammatical structure, dangling modifiers, and idiomatic prepositions.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "1. Build a Bridge Sentence", detail: "Define exact relation A -> B", tone: "primary" },
            { label: "2. Match Part of Speech", detail: "Noun:Verb matches Noun:Verb", tone: "neutral" },
            { label: "3. Preserve Direction", detail: "Tool:User vs User:Tool", tone: "warning" },
            { label: "4. Eliminate Mismatches", detail: "Select tightest logical fit", tone: "success" },
          ],
        },
        "4-Step Analogy Bridge Method",
        "Never guess by loose word association alone — test a precise bridge sentence on every pair.",
      ),
      table(
        ["Grammar Trap", "Incorrect", "CMAT Correction"],
        [
          ["Parallelism", "`likes hiking, swimming, and to run`", "`likes hiking, swimming, and running`"],
          [
            "Dangling modifier",
            "`Walking to class, the rain started.`",
            "`Walking to class, we got caught in rain.`",
          ],
          ["Quantifier usage", "`Less students attended`", "`Fewer students attended` (countable)"],
        ],
        "Top CMAT Sentence Correction Patterns",
      ),
      quickCheck(
        "Which sentence maintains strict grammatical parallelism?",
        [
          { id: "a", text: "`The workshop covers clear reading, analytical writing, and how to speak.`" },
          {
            id: "b",
            text: "`The workshop covers careful reading, analytical writing, and persuasive speaking.`",
          },
          { id: "c", text: "`The workshop covers to read, analytical writing, and speaking persuasively.`" },
        ],
        "b",
        "All three items share the uniform `[adjective + gerund/noun]` pattern: `careful reading`, `analytical writing`, `persuasive speaking`.",
        "Look for matching grammatical forms across all list items.",
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "गन्न मिल्ने नामसँग `fewer / number of / many` र गन्न नमिल्ने मात्रासँग `less / amount of / much` प्रयोग गरिन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "Use `fewer / many / number of` for countable nouns (`fewer errors`) and `less / much / amount of` for uncountable quantities (`less water`).",
      ),
    ],
    exampleNe: [
      p("समरूपता हल गर्नुहोस्: `THERMOMETER : TEMPERATURE :: BAROMETER : ?`"),
      step(1, "सेतु वाक्य: थर्मोमिटरले तापक्रम (`TEMPERATURE`) नाप्ने यन्त्रको काम गर्छ।"),
      step(2, "ब्यारोमिटरले वायुमण्डलीय चाप (`ATMOSPHERIC PRESSURE`) नाप्छ।"),
    ],
    exampleEn: [
      p("Solve the analogy: `THERMOMETER : TEMPERATURE :: BAROMETER : ?`"),
      step(1, "Bridge sentence: 'A THERMOMETER is an instrument that measures TEMPERATURE.'"),
      step(2, "Apply the same bridge: 'A BAROMETER is an instrument that measures PRESSURE.'"),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("उचित समरूपता छान्नुहोस्: `CONCISE : VERBOSE :: ARID : ?`")],
      en: [p("Complete the analogy: `CONCISE : VERBOSE :: ARID : ?`")],
      options: [
        opt("a", "`DRY`", "`DRY`"),
        opt("b", "`FERTILE` / `LUSH`", "`LUSH`"),
        opt("c", "`BRIEF`", "`BRIEF`"),
        opt("d", "`TERSE`", "`TERSE`"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "`DRY` त `ARID` को पर्यायवाची हो, विपरितार्थी होइन।",
            en: "`DRY` is a synonym of `ARID`, whereas `CONCISE` and `VERBOSE` are antonyms.",
          },
          c: {
            ne: "`BRIEF` र `CONCISE` समानार्थी हुन्, तर सेतु विपरितार्थी सम्बन्ध हो।",
            en: "`BRIEF` means `CONCISE`, breaking the antonym bridge.",
          },
        }),
        explanation: {
          ne: [
            p(
              "`CONCISE` (संक्षिप्त) र `VERBOSE` (शब्दाडम्बरपूर्ण) विपरितार्थी भएकाले `ARID` (सुख्खा/बन्जर) को विपरित `LUSH` (हरियालीपूर्ण/उर्वर) हुन्छ।",
            ),
          ],
          en: [p("`CONCISE` is the opposite of `VERBOSE`; likewise, `ARID` is the opposite of `LUSH`.")],
        },
      },
    },
  },
  {
    parentCode: "ent-cmat-logic",
    code: "ent-cmat-log-t1-shortcuts",
    titleNe: "CMAT / BSc CSIT तर्कशास्त्र: लजिक गेट, भेन-चित्र र सिलोजिज्म",
    titleEn: "CMAT & CSIT Logic: Digital Gates, De Morgan & Syllogisms",
    prefix: "CMAT & CSIT Logic High-Yield",
    lessonNe: [
      p(
        "TU BSc CSIT र CMAT मा तार्किक सक्षमताका साथै {{बुलियन लजिक गेट|Boolean Logic Gates}} (`NAND`, `NOR`, `XOR`), डि मोर्गन नियम र दुई-समूह भेन-चित्रका प्रश्न अनिवार्य आउँछन्।",
      ),
      formulaCard(
        "बुलियन बीजगणित र युनिभर्सल गेट",
        "\\overline{A + B} = \\overline{A} \\cdot \\overline{B}, \\qquad \\overline{A \\cdot B} = \\overline{A} + \\overline{B}",
        [
          { symbol: "\\text{NAND},\\ \\text{NOR}", meaning: "युनिभर्सल गेट — यिनबाट सबै गेट बनाउन सकिन्छ" },
          { symbol: "A \\oplus B", meaning: "XOR: असमान इनपुटमा मात्र आउटपुट 1 (A≠B)" },
        ],
        "CSIT प्रवेश परीक्षामा ट्रुथ टेबल र न्यूनतम NAND गेट सङ्ख्या सोधिन्छ।",
      ),
      diagram(
        {
          kind: "venn2",
          universalLabel: "U = 50 CSIT",
          aLabel: "Python (30)",
          bLabel: "JS (25)",
          onlyA: "20",
          both: "10",
          onlyB: "15",
          outside: "5",
        },
        "दुई-समूह सर्वेक्षण भेन मोडल ($30 + 25 - 45 = 10$ दुवै)",
        "५ जनाले कुनै नसिकेको हुँदा कम्तीमा एक भाषा सिक्ने ४५ छन्, अतः १० जनाले दुवै सिक्छन्।",
      ),
      quickCheck(
        "५० जना विद्यार्थीमध्ये ३० जनाले Python, २५ जनाले JavaScript सिक्छन् र ५ जनाले कुनै सिक्दैनन् भने कतिले दुवै भाषा सिक्छन् ?",
        [
          { id: "a", text: "$5$" },
          { id: "b", text: "$10$" },
          { id: "c", text: "$15$" },
        ],
        "b",
        "$n(P\\cup J) = 50 - 5 = 45$ भएकाले दुवै भाषा सिक्ने $30 + 25 - 45 = 10$ जना हुन्छन्।",
        "$50 - 5$ बाट कुल युनियन निकाल्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "TU CMAT and BSc CSIT entrance papers combine analytical syllogisms and Venn counting with fundamental {{Boolean Logic Gates|बुलियन लजिक गेट}} (`NAND`, `NOR`, `XOR`) and De Morgan's duals.",
      ),
      formulaCard(
        "Boolean Algebra & Universal Logic Gates",
        "\\overline{A + B} = \\overline{A} \\cdot \\overline{B}, \\qquad \\overline{A \\cdot B} = \\overline{A} + \\overline{B}",
        [
          {
            symbol: "\\text{NAND},\\ \\text{NOR}",
            meaning: "Universal gates capable of building NOT, AND, OR, XOR",
          },
          {
            symbol: "A \\oplus B = \\bar{A}B + A\\bar{B}",
            meaning: "XOR yields 1 strictly when inputs differ",
          },
        ],
        "XOR outputs 1 when there is an odd number of 1s in its inputs.",
      ),
      diagram(
        {
          kind: "venn2",
          universalLabel: "U = 50",
          aLabel: "Python (30)",
          bLabel: "JavaScript (25)",
          onlyA: "20",
          both: "10",
          onlyB: "15",
          outside: "5",
        },
        "Two-Set Logic Venn Model (50 Applicants -> 10 Both)",
        "Subtract the 5 learning neither to find 45 inside $P\\cup J$, giving $30 + 25 - 45 = 10$ in both.",
      ),
      quickCheck(
        "Out of 50 CSIT applicants, 30 know Python, 25 know JavaScript, and 5 know neither. How many know both?",
        [
          { id: "a", text: "$5$" },
          { id: "b", text: "$10$" },
          { id: "c", text: "$15$" },
        ],
        "b",
        "$n(P\\cup J) = 50 - 5 = 45$, so overlap $= 30 + 25 - 45 = 10$.",
        "Subtract the 5 outsiders from 50 first.",
      ),
    ],
    noteNe: [
      table(
        ["गेट (Gate)", "बुलियन समीकरण", "आउटपुट १ हुने अवस्था"],
        [
          ["AND", "$A \\cdot B$", "सबै इनपुट १ हुँदा मात्र"],
          ["NAND", "$\\overline{A \\cdot B}$", "कुनै एक इनपुट ० भएमा (सबै १ मा ०)"],
          ["NOR", "$\\overline{A + B}$", "सबै इनपुट ० हुँदा मात्र"],
          ["XOR", "$A \\oplus B$", "दुई इनपुट असमान हुँदा मात्र"],
        ],
        "BSc CSIT लजिक गेट सारांश",
      ),
    ],
    noteEn: [
      table(
        ["Logic Gate", "Boolean Output", "When Output = 1"],
        [
          ["AND", "$A \\cdot B$", "Strictly when every input is 1"],
          ["NAND", "$\\overline{A \\cdot B}$", "Whenever at least one input is 0"],
          ["NOR", "$\\overline{A + B}$", "Strictly when all inputs are 0"],
          ["XOR", "$A \\oplus B$", "Strictly when the two inputs differ"],
        ],
        "CSIT & CMAT Digital Logic Reference",
      ),
    ],
    exampleNe: [
      p("यदि `AND` गेट बनाउन न्यूनतम कतिवटा `NAND` गेट चाहिन्छन् ?"),
      step(1, "पहिलो `NAND` ले $\\overline{A\\cdot B}$ दिन्छ।"),
      step(
        2,
        "त्यसको आउटपुटलाई दुवै इनपुट जोडिएको दोस्रो `NAND` (NOT को रूपमा) मा पठाउँदा $\\overline{\\overline{A\\cdot B}} = A\\cdot B$ आउँछ। अतः **२ वटा `NAND` गेट** चाहिन्छन्।",
      ),
    ],
    exampleEn: [
      p("What is the minimum number of 2-input `NAND` gates needed to implement an `AND` gate?"),
      step(1, "Gate 1 produces $\\overline{A\\cdot B}$."),
      step(
        2,
        "Gate 2 has both inputs tied to Gate 1's output (acting as `NOT`), returning $\\overline{\\overline{A\\cdot B}} = A\\cdot B$. Hence **2 `NAND` gates** are required.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 3,
      ne: [
        p(
          "निम्नलिखितमध्ये कुन लजिक गेटलाई **विश्वव्यापी गेट (Universal Gate)** मानिन्छ जसबाट कुनै पनि बुलियन फलन निर्माण गर्न सकिन्छ ?",
        ),
      ],
      en: [
        p(
          "Which pair of logic gates are known as **Universal Gates** because every Boolean function can be built using only one of them?",
        ),
      ],
      options: [
        opt("a", "`AND` र `OR`", "`AND` and `OR`"),
        opt("b", "`XOR` र `XNOR`", "`XOR` and `XNOR`"),
        opt("c", "`NAND` र `NOR`", "`NAND` and `NOR`"),
        opt("d", "`AND` र `NOT`", "`AND` and `NOT`"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "`AND` र `OR` मात्रबाट उल्टाउने (`NOT`) कार्य गर्न सकिँदैन।",
            en: "`AND` and `OR` alone cannot perform inversion (`NOT`).",
          },
          d: {
            ne: "`AND` र `NOT` सँगै कार्यात्मक पूर्ण भए पनि कुनै एउटै गेट एक्लै विश्वव्यापी होइन।",
            en: "`{AND, NOT}` is functionally complete as a pair, whereas neither single gate alone is universal.",
          },
        }),
        explanation: {
          ne: [
            p(
              "`NAND` एक्लै वा `NOR` एक्लैबाट `NOT`, `AND` र `OR` तीनै आधारभूत गेट बनाउन सकिने भएकाले यिनलाई विश्वव्यापी गेट भनिन्छ।",
            ),
          ],
          en: [
            p(
              "Either `NAND` alone or `NOR` alone can implement `NOT`, `AND`, and `OR`, making both universal gates.",
            ),
          ],
        },
      },
    },
  },
];

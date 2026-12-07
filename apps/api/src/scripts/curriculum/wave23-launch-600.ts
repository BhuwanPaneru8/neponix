import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  type DigitalTopicSpec,
  m,
  opt,
  p,
  publishDigitalTopics,
  type SeedStats,
  type StaffPool,
  step,
  table,
  whyWrong,
} from "./helpers.js";

/**
 * Wave 23 (Part A) — 4 SEE Grade 10 launch-depth topics (Eye Defects & Lens Power, Transformer & Electricity Bill, Linear Programming & Trig Identities).
 */
export const SEE_WAVE23_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "sci-10-wave-light",
    code: "sci-10-t3-see-human-eye-defects-lens-power-numericals",
    titleNe: "SEE विज्ञान पाठ १०: मानव आँखाका दोष (Myopia र Hypermetropia), चश्मा र Lens Power गणित",
    titleEn: "SEE Science Unit 10: Human Eye Defects (Myopia & Hypermetropia), Correction & Lens Power",
    prefix: "SEE Science Unit 10 — Human Eye Defects & Lens Power",
    lessonNe: [
      p(
        "सामान्य मानव आँखाले **२५ से.मी. (Near Point)** देखि **अनन्त (Far Point, $\\infty$)** सम्मका वस्तु स्पष्ट देख्छ। आँखाको लेन्सको फोकस दूरी समायोजन गर्ने क्षमता (**Power of Accommodation**) वा आँखाको डल्लोको आकारमा परिवर्तन आउँदा मुख्यतः **Myopia (निकटदृष्टि दोष)** र **Hypermetropia (दूरदृष्टि दोष)** देखिन्छन्।",
      ),
      m(
        "P = \\frac{1}{f\\text{ (in metres)}} = \\frac{100}{f\\text{ (in cm)}} \\text{ D}, \\qquad \\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}",
      ),
      table(
        ["दृष्टि दोष (Defect)", "समस्या र कारण (Cause)", "सुधार लेन्स र Power चिह्न"],
        [
          [
            "**Myopia (Short-sightedness)**",
            "नजिक प्रस्ट देख्छ, **टाढा धमिलो**; प्रतिबिम्ब Retina **अगाडि** बन्छ (अधिक कर्भेचर / लामो Eyeball)",
            "**Concave (Diverging) Lens**; Power **$P < 0$ (ऋणात्मक, $-$)**: $f = -(\\text{Far Point})$",
          ],
          [
            "**Hypermetropia (Long-sightedness)**",
            "टाढा प्रस्ट देख्छ, **नजिक धमिलो**; प्रतिबिम्ब Retina **पछाडि** बन्छ (कम कर्भेचर / छोटो Eyeball)",
            "**Convex (Converging) Lens**; Power **$P > 0$ (धनात्मक, $+$)**: सामान्यत: $u = 25\\text{ cm}$, $v = -(\\text{Near Point})$",
          ],
          [
            "**Presbyopia र Astigmatism**",
            "बुढ्यौलीले Ciliary मसल्स कमजोर वा Cornea असमान हुनु",
            "Bifocal Lens (Presbyopia); **Cylindrical Lens** (Astigmatism)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "A normal human eye focuses clearly from the **near point ($25\\text{ cm}$)** to the **far point ($\\infty$)** via ciliary muscle **accommodation**. When the eyeball elongates/shortens or lens curvature alters, rays focus either before or behind the **retina**.",
      ),
      m(
        "P\\text{ (Dioptres)} = \\frac{1}{f\\text{ (m)}}, \\qquad \\text{Myopia: } f = -\\text{Far Point}, \\qquad \\text{Hypermetropia: } \\frac{1}{f} = \\frac{1}{25} - \\frac{1}{\\text{Near Point (cm)}}",
      ),
      table(
        ["Defect", "Image Location", "Corrective Lens & Sign"],
        [
          [
            "**Myopia (Short-sightedness)**",
            "In front of the retina",
            "**Concave lens** (negative power, $-D$)",
          ],
          [
            "**Hypermetropia (Long-sightedness)**",
            "Behind the retina",
            "**Convex lens** (positive power, $+D$)",
          ],
          ["**Cataract**", "Cloudy eye lens blocks light", "Surgical lens replacement (IOL)"],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Power निकाल्दा Focal Length लाई मीटर (m) मा बदल्न नबिर्सनुहोस्!**\nयदि फोकस दूरी **से.मी. (cm)** मा छ भने सीधा $\\frac{1}{f}$ नगर्नुहोस्; पहिले मीटरमा लानुहोस् वा $\\mathbf{P = \\frac{100}{f(\\text{cm})}}$ प्रयोग गर्नुहोस्! Concave को Power जहिले पनि **ऋणात्मक ($-$)** हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**New Cartesian Sign Memory for SEE:**\n**Myopia** starts with **M** (minus power, concave lens). If a myopic student's far point is $2\\text{ m}$, they need a concave lens of $f = -2\\text{ m}$, so $P = -0.5\\text{ D}$.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (SEE ४ अङ्क):** एक विद्यार्थीले **$125\\text{ cm}$** भन्दा टाढाको अक्षर प्रस्ट देख्न सक्दैन। उसलाई कुन दृष्टि दोष भएको छ? ठीक पार्न कति **Power** को चश्मा चाहिन्छ?",
      ),
      step(1, "टाढाको वस्तु नदेख्ने भएकाले यो **Myopia (निकटदृष्टि दोष)** हो; **Concave Lens** चाहिन्छ।"),
      step(
        2,
        "सुधार लेन्सले अनन्त ($u = \\infty$) मा रहेको वस्तुको आभासी प्रतिबिम्ब Far Point ($v = -125\\text{ cm} = -1.25\\text{ m}$) मा बनाउनुपर्छ $\\implies f = -1.25\\text{ m}$।",
      ),
      step(3, "लेन्सको क्षमता: $P = \\frac{1}{f} = \\frac{1}{-1.25} = \\mathbf{-0.8\\text{ Dioptre (D)}}$।"),
    ],
    exampleEn: [
      p(
        "**Problem:** A student's near point has shifted to $50\\text{ cm}$ instead of $25\\text{ cm}$. Calculate the focal length and power of the corrective lens.",
      ),
      step(
        1,
        "Using Real-is-Positive convention for convex eye correction: $u = 25\\text{ cm}$, virtual image at $v = -50\\text{ cm}$.",
      ),
      step(
        2,
        "$\\frac{1}{f} = \\frac{1}{25} - \\frac{1}{50} = \\frac{2 - 1}{50} = \\frac{1}{50} \\implies f = +50\\text{ cm} = +0.5\\text{ m}$, so $P = \\frac{1}{0.5} = \\mathbf{+2\\text{ D}}$ (Convex lens).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "यदि एक निकटदृष्टि दोष (**Myopia**) भएको व्यक्तिको दूर बिन्दु (Far Point) **$50\\text{ cm}$** मात्र छ भने, उसलाई चाहिने Concave लेन्सको **Power (Dioptre मा)** कति हुन्छ? (चिह्नसहित र सटीक अङ्क लेख्नुहोस्)",
        ),
      ],
      en: [
        p(
          "A person with myopia has a far point of **$50\\text{ cm}$** ($0.5\\text{ m}$). What is the **power** (in Dioptres, including sign) of the corrective concave lens required?",
        ),
      ],
      answer: {
        type: "numeric",
        value: -2,
        tolerance: 0.01,
        unit: "D",
        explanation: {
          ne: [
            p(
              "Myopia मा $f = -\\text{Far Point} = -50\\text{ cm} = -0.5\\text{ m}$। तसर्थ $P = \\frac{1}{-0.5} = \\mathbf{-2\\text{ D}}$।",
            ),
          ],
          en: [
            p(
              "For myopia, $f = -0.5\\text{ m}$, so $P = \\frac{1}{f} = \\frac{1}{-0.5} = \\mathbf{-2\\text{ D}}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "sci-11-electricity-magnetism",
    code: "sci-11-t4-see-transformer-domestic-wiring-electricity-bill",
    titleNe: "SEE विज्ञान पाठ ११: Transformer (Step-up/Step-down), घरेलु Wiring र बिजुली बिल गणना",
    titleEn: "SEE Science Unit 11: Transformers, Domestic Wiring Colour Codes & Nepal Electricity Bill Math",
    prefix: "SEE Science Unit 11 — Transformer & Monthly Electricity Bill",
    lessonNe: [
      p(
        "**Transformer** ले **Mutual Induction** सिद्धान्तमा काम गरी **AC Voltage** मात्र बढाउने (**Step-up**) वा घटाउने (**Step-down**) गर्छ (DC मा काम गर्दैन!)। नेपालमा घरायसी सप्लाई **220 V, 50 Hz AC** हो र बिजुली बिल **1 Unit = 1 kWh** का आधारमा गणना हुन्छ।",
      ),
      m(
        "\\frac{V_2}{V_1} = \\frac{N_2}{N_1}, \\qquad \\text{Energy (Units / kWh)} = \\frac{P\\text{ (Watt)} \\times t\\text{ (hours)}}{1000}",
      ),
      table(
        ["विषय / उपकरण", "मुख्य नियम वा अनुपात", "व्यावहारिक / परीक्षा महत्त्व"],
        [
          [
            "**Step-Up Transformer**",
            "$N_2 > N_1 \\implies V_2 > V_1$ (तर $I_2 < I_1$)",
            "पावर स्टेसनमा उच्च भोल्टेज पठाएर तारमा हुने ताप क्षति ($I^2 R$) घटाउन",
          ],
          [
            "**Step-Down Transformer**",
            "$N_2 < N_1 \\implies V_2 < V_1$",
            "सडकको पोल र मोबाइल चार्जर (220 V बाट 5 V/12 V) मा",
          ],
          [
            "**घरेलु तारका रङ र सुरक्षा**",
            "Live = **Red/Brown**, Neutral = **Black/Blue**, Earth = **Green/Yellow**",
            "**Fuse र Switch** सधैँ **Live (Phase) तार** मा **Series** मा जोडिन्छ!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "A **transformer** alters **AC voltage** using **mutual electromagnetic induction** across a laminated soft-iron core (to minimize eddy current losses). In domestic circuits ($220\\text{ V}, 50\\text{ Hz}$), all appliances are wired in **parallel**, and monthly **electricity units** equal total **kilowatt-hours (kWh)**.",
      ),
      m(
        "\\frac{V_s}{V_p} = \\frac{N_s}{N_p}, \\qquad 1\\text{ Unit (kWh)} = 1000\\text{ W} \\times 1\\text{ hr} = 3.6 \\times 10^6\\text{ J}",
      ),
      table(
        ["Component / Wire", "Standard Color / Connection", "Safety Function"],
        [
          [
            "**Live (Phase) wire**",
            "Red or Brown ($220\\text{ V}$ potential)",
            "Always carries **fuse, MCB & switch** in series",
          ],
          [
            "**Neutral wire**",
            "Black or Blue ($0\\text{ V}$ return path)",
            "Completes the closed circuit back to substation",
          ],
          ["**Earth wire**", "Green or Green-Yellow", "Grounds metallic casing to prevent electric shock"],
        ],
      ),
    ],
    noteNe: [
      callout(
        "warning",
        "**Transformer ले DC भोल्टेज बदल्दैन!**\nDirect Current (DC) मा चुम्बकीय फ्लक्स समयअनुसार परिवर्तन नहुने भएकाले **Induced EMF शून्य** हुन्छ; अझ कम प्रतिरोध भएको Primary Coil तातेर **जल्न सक्छ**!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Quick Unit Calculation Formula:**\nMultiply **(Count $\\times$ Watts $\\times$ Hours/day $\\times$ Days) $\\div 1000$** for each appliance category, sum them up, and multiply total kWh units by the NEA tariff rate!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (SEE ४ अङ्क):** एक घरमा **$100\\text{ W}$ का ५ ओटा बल्ब** दैनिक **$4$ घण्टा** र **$1500\\text{ W}$ को १ हिटर** दैनिक **$2$ घण्टा** चलाइन्छ। **$30$ दिनमा** जम्मा कति **Unit** बिजुली खपत हुन्छ र प्रति युनिट रु. $10$ का दरले बिल कति आउँछ?",
      ),
      step(
        1,
        "बल्बको ऊर्जा $= \\frac{5 \\times 100 \\times 4 \\times 30}{1000} = \\frac{60000}{1000} = 60\\text{ Units}$।",
      ),
      step(
        2,
        "हिटरको ऊर्जा $= \\frac{1 \\times 1500 \\times 2 \\times 30}{1000} = \\frac{90000}{1000} = 90\\text{ Units}$।",
      ),
      step(
        3,
        "जम्मा युनिट $= 60 + 90 = \\mathbf{150\\text{ kWh}}$ $\\implies$ जम्मा बिल $= 150 \\times 10 = \\mathbf{\\text{रु. } 1500}$।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** A transformer steps down $2200\\text{ V}$ AC to $220\\text{ V}$. If the primary coil has $1000$ turns, how many turns does the secondary coil have?",
      ),
      step(1, "Apply turns ratio: $\\frac{N_2}{N_1} = \\frac{V_2}{V_1}$."),
      step(
        2,
        "$\\frac{N_2}{1000} = \\frac{220}{2200} = \\frac{1}{10} \\implies N_2 = \\mathbf{100\\text{ turns}}$. Since $N_2 < N_1$, it is a **step-down transformer**.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "एउटा **Step-down Transformer** मा Primary भोल्टेज **$220\\text{ V}$** र Primary तारको फन्का **$1100$ turns** छन्। यदि Secondary मा **$11\\text{ V}$** आउटपुट चाहिन्छ भने **Secondary coil मा कति फन्का ($N_2$)** हुनुपर्छ?",
        ),
      ],
      en: [
        p(
          "A step-down transformer reduces **$220\\text{ V}$** AC to **$11\\text{ V}$**. If the primary coil has **$1100$ turns**, how many turns are required on the **secondary coil**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 55,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$\\frac{N_2}{N_1} = \\frac{V_2}{V_1} \\implies N_2 = 1100 \\times \\frac{11}{220} = 1100 \\times \\frac{1}{20} = \\mathbf{55}$ फन्का।",
            ),
          ],
          en: [
            p("$N_2 = N_1 \\times \\frac{V_2}{V_1} = 1100 \\times \\frac{11}{220} = \\mathbf{55}$ turns."),
          ],
        },
      },
    },
  },
  {
    parentCode: "optm-01-algebra",
    code: "optm-01-t3-see-linear-programming-feasible-region-max-min",
    titleNe: "SEE ऐच्छिक गणित: Linear Programming (अधिकतम र न्यूनतम मान, Feasible Region ४-अङ्क)",
    titleEn: "SEE Optional Maths Unit 1: Linear Programming — Feasible Region & Objective Optimization",
    prefix: "SEE Opt Maths Unit 1 — Linear Programming Optimization",
    lessonNe: [
      p(
        "SEE ऐच्छिक गणितको **Algebra (खण्ड क)** मा ग्राफ पेपरमा **रैखिक असमानताहरू (Linear Inequalities)** को साझा क्षेत्र (**Feasible Region**) पत्ता लगाई **Objective Function $P = ax + by$** को अधिकतम (Maximum) वा न्यूनतम (Minimum) मान निकाल्ने प्रश्न **४ वा ५ अङ्कमा** सधैँ आउँछ!",
      ),
      m("Z = ax + by \\quad \\text{subject to } c_1 x + d_1 y \\le e_1,\\ x \\ge 0,\\ y \\ge 0"),
      table(
        ["चरण (Step)", "गर्नुपर्ने कार्य", "ध्यान दिनुपर्ने कुरा"],
        [
          [
            "१. **Boundary Lines**",
            "$\\le$ वा $\\ge$ लाई $=$ मानी २ बिन्दु ($x=0, y=0$) निकाल्नुहोस्",
            "साधा बराबर रेखा (Solid Line) तान्नुहोस्",
          ],
          [
            "२. **Test Point $(0, 0)$**",
            "असमानतामा $(0, 0)$ राखी True/False जाँच्नुहोस्",
            "True भए मूलबिन्दु $(0,0)$ **तिर**, False भए **बाहिर** छाया (Shade) पार्नुहोस्",
          ],
          [
            "३. **Corner Points**",
            "साझा Feasible Region का सबै कुनाबिन्दु (Vertices) निकाल्नुहोस्",
            "काटिएको बिन्दु दुवै समीकरण हल गरेर यकिन गर्नुहोस्",
          ],
          [
            "४. **Optimize $Z$**",
            "सबै Corner Points हरू $Z = ax + by$ मा राख्नुहोस्",
            "सबैभन्दा ठूलो = Maximum; सबैभन्दा सानो = Minimum",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Linear Programming** finds the optimal (maximum or minimum) value of a linear objective function $Z = ax + by$ inside a convex polygon (**feasible region**) formed by linear inequality constraints.",
      ),
      m(
        "\\text{Fundamental Theorem: } \\text{Extremum of } Z = ax + by \\text{ always occurs at a Corner Point (Vertex).}",
      ),
      table(
        ["Constraint Type", "Origin Test Result", "Shading Direction"],
        [
          ["$2x + y \\le 8$", "At $(0,0)$: $0 \\le 8$ (**True**)", "Shade **towards** the origin $(0,0)$"],
          ["$x + 2y \\ge 6$", "At $(0,0)$: $0 \\ge 6$ (**False**)", "Shade **away** from the origin $(0,0)$"],
          [
            "$x \\ge 0, y \\ge 0$",
            "Non-negativity constraints",
            "Restricts feasible region to **First Quadrant**",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**लाइन $(0,0)$ बाटै गयो भने $(0,0)$ टेस्ट नगर्नुहोस्!**\nयदि असमानता $y \\le 2x$ वा $x - y \\ge 0$ जस्तो छ भने सीमा रेखा $(0,0)$ बाटै जान्छ — त्यस्तो बेला **$(1, 0)$ वा $(0, 1)$** राखेर True/False जाँच्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Always Cross-Check Intersection Vertices Algebraically:**\nGraph lines can look 0.2 units off on coarse grids. Solve the two boundary equations simultaneously to confirm exact coordinates before evaluating $Z$.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** $x + y \\le 6$, $2x + y \\le 8$, $x \\ge 0$, $y \\ge 0$ अन्तर्गत **$Z = 5x + 3y$** को अधिकतम मान निकाल्नुहोस्।",
      ),
      step(
        1,
        "सीमा रेखा काटिने बिन्दु: $(2x + y) - (x + y) = 8 - 6 \\implies x = 2,\\ y = 4$ अर्थात **$(2, 4)$**।",
      ),
      step(2, "चार कुनाबिन्दुहरू (Vertices): $(0, 0), (4, 0), (2, 4), (0, 6)$।"),
      step(
        3,
        "मानहरू: $Z(0,0)=0$, $Z(4,0)=20$, $Z(2,4)=5(2)+3(4)=\\mathbf{22}$, $Z(0,6)=18$ $\\implies$ **Maximum $Z = 22$ at $(2, 4)$**।",
      ),
    ],
    exampleEn: [
      p("**Problem:** Minimize $C = 3x + 4y$ subject to $x + y \\ge 4$, $x \\ge 1$, $y \\ge 1$."),
      step(
        1,
        "Vertices of the feasible wedge: intersection of $x=1$ & $x+y=4$ gives $(1,3)$; $y=1$ & $x+y=4$ gives $(3,1)$; $x=1, y=1$ fails $x+y \\ge 4$.",
      ),
      step(2, "$C(1,3) = 3 + 12 = 15$; $C(3,1) = 9 + 4 = \\mathbf{13}$. Minimum value is **13** at $(3,1)$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "असमानताहरू **$x + y \\le 5$**, **$x \\le 3$**, **$x \\ge 0$**, **$y \\ge 0$** ले बनेको Feasible Region का कुनाबिन्दुहरूमा **$Z = 4x + 3y$** को **अधिकतम (Maximum) मान** कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "Find the **maximum value** of **$Z = 4x + 3y$** subject to the constraints **$x + y \\le 5$**, **$x \\le 3$**, **$x \\ge 0$**, and **$y \\ge 0$**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 18,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "कुनाबिन्दुहरू $(0,0), (3,0), (3,2), (0,5)$ हुन्। मानहरू क्रमशः $0, 12, 4(3)+3(2)=\\mathbf{18}, 15$ आउँछन्। तसर्थ अधिकतम मान **$18$** हो।",
            ),
          ],
          en: [
            p(
              "Corner points are $(0,0), (3,0), (3,2), (0,5)$, giving $Z = 0, 12, \\mathbf{18}, 15$. Hence Maximum $Z = \\mathbf{18}$ at $(3,2)$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "optm-05-trigonometry",
    code: "optm-05-t4-see-heights-distances-trigonometric-identities",
    titleNe: "SEE ऐच्छिक गणित: Multiple र Sub-multiple Angle सिद्ध गर्ने र उचाइ-दूरी (Heights & Distances)",
    titleEn: "SEE Optional Maths Unit 5: Multiple-Angle Proofs & Two-Observation Heights & Distances",
    prefix: "SEE Opt Maths Unit 5 — Multiple Angle Identities & Heights",
    lessonNe: [
      p(
        "SEE ऐच्छिक गणितको त्रिकोणमिति (**Unit 5**) मा **Multiple Angles ($2A, 3A$)** तथा **$A+B+C = 180^\\circ$** का प्रमेय सिद्ध गर्ने र **दुई स्थानबाट देखिने Elevation/Depression** कोणका प्रश्न अनिवार्य रूपमा आउँछन्!",
      ),
      m(
        "\\sin 2A = 2\\sin A\\cos A = \\frac{2\\tan A}{1+\\tan^2 A}, \\qquad \\cos 2A = \\cos^2 A - \\sin^2 A = 1 - 2\\sin^2 A = 2\\cos^2 A - 1 = \\frac{1-\\tan^2 A}{1+\\tan^2 A}",
      ),
      table(
        ["महत्त्वपूर्ण सूत्र (Power Reduction)", "रूपान्तरण", "प्रयोग"],
        [
          ["$1 - \\cos 2A$", "**$2\\sin^2 A$**", "$\\frac{1-\\cos 2A}{\\sin 2A} = \\tan A$ सिद्ध गर्न"],
          ["$1 + \\cos 2A$", "**$2\\cos^2 A$**", "वर्गमूल र $\\cot A$ प्रमाणमा"],
          [
            "$\\sin 3A$ र $\\cos 3A$",
            "$3\\sin A - 4\\sin^3 A$; $4\\cos^3 A - 3\\cos A$",
            "३–४ अङ्कका Identity र १८° निकाल्न",
          ],
          [
            "दुई स्थानको उचाइ ($h$)",
            "$d = h(\\cot\\alpha - \\cot\\beta)$",
            "$45^\\circ$ र $30^\\circ$ वा $60^\\circ$ भएका स्तम्भका प्रश्नमा",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "In SEE Optional Mathematics, **power-reduction identities** ($1 \\pm \\cos 2A$) unlock almost every trigonometric proof, while **two-station angle of elevation** setups resolve multi-step heights and distances swiftly.",
      ),
      m(
        "\\tan(A \\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}, \\qquad 1 + \\cos 2A = 2\\cos^2 A, \\qquad 1 - \\cos 2A = 2\\sin^2 A",
      ),
      table(
        ["Pattern in Proof", "Best Substitution", "Result"],
        [
          ["$\\frac{\\sin 2A}{1 + \\cos 2A}$", "$\\frac{2\\sin A\\cos A}{2\\cos^2 A}$", "**$\\tan A$**"],
          [
            "$\\frac{1 - \\cos 2A + \\sin 2A}{1 + \\cos 2A + \\sin 2A}$",
            "Factor $2\\sin A$ top & $2\\cos A$ bottom",
            "**$\\tan A$**",
          ],
          [
            "Tower observed at $30^\\circ$ & $60^\\circ$",
            "Walked distance $d = h(\\sqrt{3} - \\frac{1}{\\sqrt{3}}) = \\frac{2h}{\\sqrt{3}}$",
            "$h = \\frac{\\sqrt{3}}{2}d$",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**$1 - \\cos 2\\theta = 2\\sin^2\\theta$ र $1 + \\cos 2\\theta = 2\\cos^2\\theta$ — सुनौला साँचोहरू:**\nकुनै पनि जटिल भिन्नात्मक सिद्ध गर्ने प्रश्नमा $1 \\pm \\cos 2\\theta$ देख्नासाथ $\\sin^2$ र $\\cos^2$ मा बदल्दा $2$ र आधा भाग तुरुन्तै काटिन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "**Never Mix Up $\\cot$ Difference Order in Elevations:**\nThe angle **closer** to the tower base ($\\beta$) is **larger** ($60^\\circ > 30^\\circ$), so $\\cot\\beta < \\cot\\alpha$. Distance moved towards the base is always $d = h(\\cot\\alpha - \\cot\\beta) > 0$.",
      ),
    ],
    exampleNe: [
      p("**उदाहरण:** प्रमाणित गर्नुहोस्: $\\frac{1 - \\cos 2A + \\sin 2A}{1 + \\cos 2A + \\sin 2A} = \\tan A$।"),
      step(
        1,
        "LHS मा $1 - \\cos 2A = 2\\sin^2 A$, $1 + \\cos 2A = 2\\cos^2 A$ र $\\sin 2A = 2\\sin A\\cos A$ राख्नुहोस्।",
      ),
      step(
        2,
        "$\\text{LHS} = \\frac{2\\sin^2 A + 2\\sin A\\cos A}{2\\cos^2 A + 2\\sin A\\cos A} = \\frac{2\\sin A(\\sin A + \\cos A)}{2\\cos A(\\cos A + \\sin A)} = \\frac{\\sin A}{\\cos A} = \\mathbf{\\tan A}$ (Proved)।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** From a point on level ground, the angle of elevation of a tower top is $30^\\circ$. Walking $40\\text{ m}$ towards it increases the angle to $60^\\circ$. Find the height $h$.",
      ),
      step(
        1,
        "Using $d = h(\\cot 30^\\circ - \\cot 60^\\circ)$: $40 = h\\left(\\sqrt{3} - \\frac{1}{\\sqrt{3}}\\right) = h\\left(\\frac{2}{\\sqrt{3}}\\right)$.",
      ),
      step(2, "$h = \\frac{40\\sqrt{3}}{2} = \\mathbf{20\\sqrt{3}\\text{ m}} \\approx 34.64\\text{ m}$."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("यदि $\\tan A = \\frac{3}{4}$ छ भने **$\\cos 2A$** को मान कति हुन्छ?")],
      en: [p("If $\\tan A = \\frac{3}{4}$, what is the value of **$\\cos 2A$**?")],
      options: [
        opt("A", "$\\frac{7}{25}$", "$\\frac{7}{25}$"),
        opt("B", "$\\frac{24}{25}$", "$\\frac{24}{25}$"),
        opt("C", "$\\frac{16}{25}$", "$\\frac{16}{25}$"),
        opt("D", "$\\frac{25}{7}$", "$\\frac{25}{7}$"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "$\\frac{24}{25}$ त $\\sin 2A = \\frac{2\\tan A}{1+\\tan^2 A}$ को मान हो, $\\cos 2A$ होइन।",
            en: "$\\frac{24}{25}$ is $\\sin 2A = \\frac{2\\tan A}{1+\\tan^2 A}$, not $\\cos 2A$.",
          },
          C: {
            ne: "$\\frac{16}{25}$ ले केवल $\\cos^2 A$ मात्र दिन्छ; $\\cos 2A = \\frac{1 - \\tan^2 A}{1 + \\tan^2 A}$ लगाउनुपर्छ।",
            en: "$\\frac{16}{25}$ is just $\\cos^2 A$; $\\cos 2A$ equals $\\frac{1 - \\tan^2 A}{1 + \\tan^2 A}$.",
          },
          D: {
            ne: "$\\cos 2A$ को मान कहिल्यै $1$ भन्दा ठूलो हुँदैन।",
            en: "The cosine of any real angle can never exceed $1$.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 23 (Part B) — 4 NEB Class 12 Board Depth topics (DNA Replication/Transcription, SQL Joins & 3NF, Cash Flow Statement, NEB English Writing Checklist).
 */
export const NEB12_WAVE23_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c12-bio-botany",
    code: "c12-bio-t11-molecular-biology-dna-replication-transcription",
    titleNe: "NEB कक्षा १२ जीवविज्ञान: DNA Replication (Okazaki Fragments), Transcription र Genetic Code",
    titleEn: "NEB Class 12 Biology 11: Semi-Conservative DNA Replication, Transcription & Genetic Code",
    prefix: "NEB 12 Biology 11 — DNA Replication & Transcription",
    lessonNe: [
      p(
        "आणविक जीवविज्ञान (**Molecular Genetics**) अन्तर्गत Meselson र Stahl ले **DNA Replication अर्ध-संरक्षित (Semi-conservative)** हुने प्रमाणित गरे। **DNA Polymerase III** ले जहिले पनि **$5' \\to 3'$** दिशामा मात्र नयाँ Strand बनाउँछ, जसकारण एउटै Replication Fork मा **Leading Strand (निरन्तर)** र **Lagging Strand (Okazaki Fragments)** बन्छन्!",
      ),
      table(
        ["इन्जाइम / संरचना (Enzyme / Feature)", "जैविक कार्य (Biological Role)", "NEB र CEE परीक्षा ट्र्याप"],
        [
          ["**DNA Helicase**", "हाइड्रोजन बन्धन खोली Replication Fork बनाउँछ", "ATP खर्च हुन्छ; Unzipping गर्छ"],
          [
            "**DNA Polymerase III**",
            "$5' \\to 3'$ दिशामा नयाँ DNA थप्छ र Proofreading गर्छ",
            "सुरु गर्न **RNA Primer** (Primase बाट) अनिवार्य चाहिन्छ!",
          ],
          [
            "**DNA Ligase**",
            "**Okazaki fragments** लाई जोडी सिङ्गो Strand बनाउँछ",
            "Phosphodiester bond जोड्छ ('Molecular Glue')",
          ],
          [
            "**RNA Polymerase (Transcription)**",
            "DNA को $3' \\to 5'$ Template बाट $5' \\to 3'$ **mRNA** बनाउँछ",
            "Primer चाहिँदैन; **T को सट्टा U (Uracil)** जोड्छ!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "In **central dogma** ($\\text{DNA} \\xrightarrow{\\text{Replication}} \\text{DNA} \\xrightarrow{\\text{Transcription}} \\text{RNA} \\xrightarrow{\\text{Translation}} \\text{Protein}$), DNA replicates **semi-conservatively**. Because **DNA polymerase** synthesizes strictly in the **$5' \\to 3'$ direction**, synthesis is continuous on the **leading strand** and discontinuous (**Okazaki fragments**) on the **lagging strand**.",
      ),
      table(
        ["Process & Codon", "Key Rule", "CEE / NEB Board Fact"],
        [
          [
            "**Central Dogma**",
            "DNA $\\to$ RNA $\\to$ Protein (Crick)",
            "Reverse transcriptase in retroviruses does RNA $\\to$ cDNA",
          ],
          ["**Start Codon**", "**AUG** (Methionine / fMet)", "Always initiates translation on the ribosome"],
          [
            "**Stop (Nonsense) Codons**",
            "**UAA, UAG, UGA**",
            "Do NOT code for amino acids; release factor binds",
          ],
          [
            "**Genetic Code Degeneracy**",
            "61 sense codons code for 20 amino acids",
            "**Unambiguous** yet **degenerate** & nearly **universal**",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Transcription मा Uracil (U) र Coding vs Template Strand नझुक्किनुहोस्!**\nDNA Template ($3' \\to 5'$) को पूरक **mRNA ($5' \\to 3'$)** बन्दा **A को जोडी U**, T को जोडी A, G को C र C को G आउँछ। अर्थात् mRNA को क्रम **Coding Strand** सँग मिल्छ (केवल T को ठाउँमा U हुन्छ)!",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Okazaki Fragments Always Need Ligase:**\nLeading strand needs **1 RNA primer**, whereas the lagging strand requires a **fresh RNA primer for every Okazaki fragment**; DNA polymerase I removes primers and **DNA ligase** seals the nicks.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (CEE/NEB):** यदि DNA को **Template Strand** **$3' - \\text{TAC GGA CTT ACT} - 5'$** छ भने त्यसबाट बन्ने **mRNA** र त्यसमा कति **Amino Acids** बन्लान्?",
      ),
      step(
        1,
        "पूरक नियम ($A\\to U, T\\to A, G\\to C, C\\to G$) लगाउँदा mRNA ($5' \\to 3'$): **$5' - \\text{AUG CCU GAA UGA} - 3'$** बन्छ।",
      ),
      step(
        2,
        "Codons: `AUG` (Start, Met) – `CCU` (Pro) – `GAA` (Glu) – **`UGA` (Stop Codon)** $\\implies$ Stop कोडोनले अमिनो अम्ल नजोड्ने हुँदा केवल **$3$ amino acids** को Peptide बन्छ!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** A DNA coding (sense) strand sequence is $5' - \\text{ATG CGT TAA} - 3'$. Predict the transcribed mRNA sequence.",
      ),
      step(
        1,
        "Since RNA matches the coding strand with **Uracil (`U`)** replacing Thymine (`T`), substitute $T \\to U$.",
      ),
      step(
        2,
        "Transcribed mRNA: **$5' - \\text{AUG CGU UAA} - 3'$** (`UAA` terminates translation after 2 amino acids).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "DNA Replication को क्रममा Lagging Strand मा बनेका छोटा **Okazaki fragments** हरूलाई आपसमा जोडेर निरन्तर बनाउने इन्जाइम कुन हो?",
        ),
      ],
      en: [
        p(
          "Which enzyme joins **Okazaki fragments** on the lagging strand during DNA replication to form a continuous DNA strand?",
        ),
      ],
      options: [
        opt("A", "DNA Ligase", "DNA Ligase"),
        opt("B", "DNA Helicase", "DNA Helicase"),
        opt("C", "RNA Primase", "RNA Primase"),
        opt("D", "Topoisomerase (DNA Gyrase)", "Topoisomerase (DNA Gyrase)"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "DNA Helicase ले दुई DNA Strand का बीचको Hydrogen bond मात्र खोल्छ।",
            en: "DNA Helicase unwinds the double helix by breaking hydrogen bonds.",
          },
          C: {
            ne: "RNA Primase ले सुरुवाती छोटो RNA Primer मात्र बनाउँछ, Okazaki जोड्न सक्दैन।",
            en: "RNA Primase synthesizes short RNA primers to initiate synthesis, not join fragments.",
          },
          D: {
            ne: "Topoisomerase ले Replication fork अगाडि हुने Supercoiling तनाव घटाउँछ।",
            en: "Topoisomerase relieves torsional supercoiling ahead of the replication fork.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-comp-dbms-net",
    code: "c12-comp-t10-sql-joins-normalization-1nf-2nf-3nf-neb",
    titleNe: "NEB कक्षा १२ कम्प्युटर: Database Normalization (1NF, 2NF, 3NF) र SQL JOIN प्रश्नहरू",
    titleEn: "NEB Class 12 Computer Science 10: Database Normalization (1NF–3NF) & SQL JOIN Queries",
    prefix: "NEB 12 Computer 10 — SQL Joins & 1NF/2NF/3NF Normalization",
    lessonNe: [
      p(
        "NEB कक्षा १२ को **Database Management System (DBMS)** एकाइबाट डेटा दोहोरिने समस्या (**Redundancy र Anomalies**) हटाउन प्रयोग गरिने **Normalization (1NF, 2NF, 3NF)** तथा दुई वा बढी तालिका जोड्ने **SQL JOIN** प्रश्न परीक्षामा ८ अङ्कसम्म सोधिन्छ!",
      ),
      table(
        ["Normal Form", "हटाउनुपर्ने निर्भरता (Rule)", "उदाहरण / रूपान्तरण"],
        [
          [
            "**1NF (First Normal Form)**",
            "**Atomic (Single) Values** मात्र; दोहोरिएका स्तम्भ/सूची नहुने",
            "`Phone = '9841..., 9803...'` लाई छुट्टाछुट्टै पङ्क्ति (rows) मा राख्नु",
          ],
          [
            "**2NF (Second Normal Form)**",
            "1NF + **Partial Functional Dependency** नहुने (Composite Key मा)",
            "`(StudentID, CourseID)` बाट `CourseName` मात्र `CourseID` मा निर्भर छ भने छुट्टै तालिका बनाउनु",
          ],
          [
            "**3NF (Third Normal Form)**",
            "2NF + **Transitive Dependency** नहुने (Non-key $\\to$ Non-key)",
            "`EmpID -> DeptID -> DeptName` भए `DeptName` लाई Department तालिकामा सार्नु",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Database Normalization** eliminates insertion, update, and deletion anomalies by splitting tables cleanly, while **SQL `JOIN`s** recombine normalized tables via **Primary Key – Foreign Key** links.",
      ),
      table(
        ["SQL JOIN Type", "Returned Rows", "Typical Use Case"],
        [
          [
            "**`INNER JOIN`**",
            "Only rows with matching key values in **both** tables",
            "Students enrolled in valid existing departments",
          ],
          [
            "**`LEFT JOIN`**",
            "**All** rows from left table + matching right rows (`NULL` if none)",
            "All students including those without assigned hostel rooms",
          ],
          [
            "**`RIGHT JOIN`**",
            "All rows from right table + matching left rows",
            "All courses including those with zero enrollees",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**SQL लेख्दा `WHERE` vs `HAVING` नझुक्किनुहोस्:**\n**`WHERE`** ले Group गर्नु **अगाडि** प्रत्येक पङ्क्ति (Row) छान्छ (`Aggregate` जस्तै `COUNT`, `AVG` सँग चल्दैन); **`HAVING`** ले **`GROUP BY`** पछि बनेको समूह (Group) माथि सर्त लगाउँछ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Remember 1-2-3 Normalization Mantra:**\nKey, the whole key, and nothing but the key! (`1NF` = atomic fields; `2NF` = no partial dependency on part of a composite PK; `3NF` = no non-key determining another non-key).",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (NEB SQL):** `Students(sid, sname, dept_id)` र `Departments(dept_id, dname)` तालिकाबाट प्रत्येक विद्यार्थीको नाम र विभागको नाम देखाउने SQL लेख्नुहोस् (विभाग नभए पनि विद्यार्थी देखियोस्)।",
      ),
      step(1, "सबै विद्यार्थी राख्न **`LEFT JOIN`** र उस्तै स्तम्भ `dept_id` मा **`ON`** सर्त प्रयोग हुन्छ।"),
      step(
        2,
        "`SELECT s.sname, d.dname FROM Students s LEFT JOIN Departments d ON s.dept_id = d.dept_id ORDER BY s.sname;`",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Given table `OrderLine(OrderID, ItemID, ItemName, Qty)` with composite Primary Key `(OrderID, ItemID)`, identify its normalization violation and fix it.",
      ),
      step(
        1,
        "`ItemName` depends only on `ItemID` (part of the composite primary key) — a **partial dependency**, violating **2NF**.",
      ),
      step(
        2,
        "Decompose into `Items(ItemID PK, ItemName)` and `OrderLine(OrderID, ItemID, Qty)` — now both tables satisfy **3NF**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "कुनै तालिकामा **`A -> B`** (जहाँ `A` Primary Key हो) र **`B -> C`** (जहाँ `B` र `C` दुवै Non-key स्तम्भ हुन्) सम्बन्ध छ भने, यो **Transitive Dependency** कुन Normal Form मा हटाउनुपर्छ?",
        ),
      ],
      en: [
        p(
          "A table is in 2NF, where non-key attribute `B` functionally determines another non-key attribute `C` (`PK -> B -> C`). Reaching which Normal Form eliminates this **transitive dependency**?",
        ),
      ],
      options: [
        opt("A", "1NF (First Normal Form)", "1NF (First Normal Form)"),
        opt("B", "2NF (Second Normal Form)", "2NF (Second Normal Form)"),
        opt("C", "3NF (Third Normal Form)", "3NF (Third Normal Form)"),
        opt("D", "UNF (Unnormalized Form)", "UNF (Unnormalized Form)"),
      ],
      answer: {
        type: "mcq",
        correct: "C",
        whyWrong: whyWrong({
          A: {
            ne: "1NF ले केवल Atomic मान र Repeating group मात्र हटाउँछ।",
            en: "1NF only ensures atomic column values and removes repeating groups.",
          },
          B: {
            ne: "2NF ले Composite key माथिको Partial dependency मात्र हटाउँछ, Transitive होइन।",
            en: "2NF removes partial functional dependencies, not transitive non-key dependencies.",
          },
          D: {
            ne: "UNF भन्नाले असंरचित तालिका बुझिन्छ।",
            en: "UNF means an unnormalized table before any decomposition.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-acc-company",
    code: "c12-acc-t9-cash-flow-statement-operating-investing-financing",
    titleNe: "NEB कक्षा १२ लेखाशास्त्र: Cash Flow Statement (Operating, Investing र Financing Activities)",
    titleEn:
      "NEB Class 12 Accounting 9: Cash Flow Statement (Direct Method — Operating, Investing & Financing)",
    prefix: "NEB 12 Accounting 9 — Cash Flow Operating Investing Financing",
    lessonNe: [
      p(
        "NEB कक्षा १२ को **लेखाशास्त्र (Accountancy)** बोर्ड परीक्षामा **Cash Flow Statement (प्रत्यक्ष विधि / Direct Method, NAS 7 / IAS 7 अनुसार)** ८ अङ्कको अनिवार्य खण्ड हो। यसले वर्षभरि नगद भित्रिने (**Inflow `+`**) र बाहिरिने (**Outflow `-`**) रकमलाई तीन मुख्य क्रियाकलापमा बाँड्छ!",
      ),
      m(
        "\\text{Net Cash Change} = \\text{CF}_{\\text{Operating}} + \\text{CF}_{\\text{Investing}} + \\text{CF}_{\\text{Financing}}",
      ),
      table(
        ["क्रियाकलाप (Activity)", "नगद आउने (+ Inflow)", "नगद जाने (- Outflow)"],
        [
          [
            "**A. Operating Activities** (दैनिक व्यापार)",
            "Cash Sales + Debtors बाट प्राप्त नगद ($+\\Delta\\text{Debtors}$ घटाउने!)",
            "Cash Purchases + Creditors भुक्तानी + Wages/Office Exp + Tax Paid",
          ],
          [
            "**B. Investing Activities** (स्थिर सम्पत्ति / लगानी)",
            "Sale of Machinery / Land / Long-term Investments",
            "Purchase of Fixed Assets (Plant, Building, Investments)",
          ],
          [
            "**C. Financing Activities** (पूँजी र ऋण)",
            "Issue of Shares / Debentures + Long-term Bank Loan taken",
            "Redemption of Debentures / Loan repayment + **Dividend Paid**",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Under **NAS 7 / IAS 7 Direct Method**, the **Cash Flow Statement** reconciles Opening Cash/Bank to Closing Cash/Bank by classifying actual cash movements into **Operating**, **Investing**, and **Financing** activities—strictly ignoring **non-cash items** like depreciation and goodwill amortization.",
      ),
      table(
        ["Direct Operating Line Item", "Balance Sheet Adjustment Formula", "Sign Rule"],
        [
          [
            "**Cash Collected from Customers**",
            "$\\text{Sales} + \\text{Decrease in Debtors (or } - \\text{Increase)}$",
            "Increase in Current Asset = **Cash Outflow (`-`)**",
          ],
          [
            "**Cash Paid to Suppliers**",
            "$\\text{COGS} + \\text{Increase in Inventory} - \\text{Increase in Creditors}$",
            "Increase in Current Liability = **Cash Inflow (`+`)**",
          ],
          [
            "**Non-Cash Items (Depreciation)**",
            "Ignored in Direct Method Operating table!",
            "Used ONLY to compute Asset Purchase/Sale in Ledger!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Depreciation र Loss on Sale लाई Direct Method Operating मा नराख्नुहोस्!**\nDirect Method मा नगदमात्र हिसाब हुन्छ। **Depreciation** ले Machinery खाता बनाएर कति को **नयाँ मेसिन किनियो (Investing Outflow)** वा बेचियो पत्ता लगाउन मात्र मद्दत गर्छ!",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Golden Balance Sheet Check (100% Exam Self-Verification):**\nIf your calculated `Net Change in Cash + Opening Cash` equals the exact **Closing Cash & Bank** shown in the question's Balance Sheet, your 8-mark Cash Flow Statement is verified!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (NEB):** वर्षभरिको **Credit Sales रु. $4,00,000$** छ। वर्षको सुरुमा Debtors रु. $50,000$ र अन्त्यमा Debtors रु. $75,000$ भए ग्राहकबाट प्राप्त **जम्मा नगद (Cash from Debtors)** कति?",
      ),
      step(1, "Debtors रु. $50,000 \\to 75,000$ ले **रु. $25,000$ बढ्यो** (उधारो बाँकी रह्यो, नगद कम उठ्यो)।"),
      step(
        2,
        "$\\text{Cash from Customers} = \\text{Sales} - \\text{Increase in Debtors} = 4,00,000 - 25,000 = \\mathbf{\\text{रु. } 3,75,000}$।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Opening Machinery = Rs. $2,00,000$; Closing Machinery = Rs. $2,80,000$; Depreciation charged during year = Rs. $30,000$ (no sales). Find Investing Cash Outflow.",
      ),
      step(1, "Closing Book Value should be $2,00,000 - 30,000 = 1,70,000$ without purchases."),
      step(
        2,
        "Purchase of Machinery $= 2,80,000 - 1,70,000 = \\mathbf{\\text{Rs. } 1,10,000}$ (Investing Outflow `-1,10,000`).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "एउटा कम्पनीले रु. **$5,00,000$** को नयाँ Share Issue गर्यो, रु. **$1,20,000$** ऋण तिर्यो र रु. **$80,000$** नगद लाभांश (**Dividend Paid**) वितरण गर्यो। **Financing Activities** बाट **Net Cash Flow (रु. मा)** कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "A company issued shares for Rs. **$500,000$**, repaid a bank loan of Rs. **$120,000$**, and paid cash dividends of Rs. **$80,000$**. Calculate **Net Cash Flow from Financing Activities** (in Rs.).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 300000,
        tolerance: 0,
        unit: "Rs.",
        explanation: {
          ne: [
            p(
              "$\\text{CF}_{\\text{Financing}} = +5,00,000 - 1,20,000 - 80,000 = \\mathbf{\\text{रु. } 3,00,000}$।",
            ),
          ],
          en: [
            p(
              "$\\text{CF}_{\\text{Financing}} = +500,000 - 120,000 - 80,000 = \\mathbf{\\text{Rs. } 300,000}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-eng-board",
    code: "c12-eng-t9-neb-class12-essay-report-email-grammar-checklist",
    titleNe: "NEB कक्षा १२ अंग्रेजी: Report/Essay लेखन संरचना, Official Email र Critical Grammar चेकलिस्ट",
    titleEn: "NEB Class 12 English 9: High-Scoring Report, Essay, Formal Email & Grammar Mastery",
    prefix: "NEB 12 English 9 — Essay Report Writing & Board Grammar",
    lessonNe: [
      p(
        "NEB कक्षा १२ को अनिवार्य अंग्रेजी (**Compulsory English**) परीक्षामा **Free Writing (Report, Formal Email, Book/Film Review, Essay)** र **Grammar (Inversion, Causative, Modals of Deduction, Relative Clauses)** ले २५+ अङ्क ओगट्छन्। सही ढाँचा (Format) र सटीक व्याकरणले सजिलै **A+** ल्याउँछ!",
      ),
      table(
        ["लेखन विधा (Writing Task)", "अनिवार्य संरचना (NEB Format)", "महत्त्वपूर्ण टिप्स"],
        [
          [
            "**Formal Report**",
            "`To / From / Date / Subject` + `Introduction` + `Findings` + `Conclusion & Recommendations`",
            "सधैँ **Passive Voice र Past Tense** (`was observed`, `were surveyed`) प्रयोग गर्नुहोस्",
          ],
          [
            "**Argumentative Essay**",
            "Hook + **Clear Thesis** + २ Body Paragraphs (`However`, `Furthermore`) + Counter-argument + Conclusion",
            "आफ्नो पक्ष स्पष्ट राखी १ वा २ ठोस उदाहरण दिनुहोस्",
          ],
          [
            "**Formal Job Email / Letter**",
            "`Subject Line` + `Dear Hiring Manager,` + Purpose + Qualifications + CV enclosure + `Yours sincerely,`",
            "संक्षिप्त र विनम्र औपचारिक भाषा (`with reference to...`)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "NEB Grade 12 **Compulsory English** rewards structural clarity in **Report Writing, Reviews, Formal Letters, and Essays** alongside high-frequency **advanced grammar rules** (negative inversion, subjunctive/unreal past, and modal deduction).",
      ),
      table(
        ["High-Yield Grammar Rule", "Exact Structure", "Board Exam Example"],
        [
          [
            "**Negative Inversion**",
            "`Seldom / Hardly / No sooner` + **Auxiliary + Subject**",
            "**Hardly had** he arrived **when** it rained. (**Not** *Hardly he had*!)",
          ],
          [
            "**Modal Deduction (Past)**",
            "`must have + V3` (certain); `can't have + V3` (impossible)",
            "The road is wet; it **must have rained** last night.",
          ],
          [
            "**Wish / If only (Past Regret)**",
            "`Subject + wish + Subject + had + V3`",
            "I wish I **had studied** earlier for the exam.",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**`No sooner... than` र `Hardly / Scarcely... when` नझुक्किनुहोस्!**\nNEB Grammar र Loksewa/CMAT मा सधैँ सोधिन्छ: **`No sooner did/had... than`** (`then` होइन!), र **`Hardly/Scarcely had... when`** (अगाडि Auxiliary क्रिया `had/did` अनिवार्य आउँछ)!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Book / Film Review Scoring Secret:**\nInclude Title, Author/Director, Genre, brief Plot Summary (WITHOUT spoiling the ending!), Characters/Acting analysis, Themes, and a clear Recommendation + Rating.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (NEB Grammar):** वाक्य सच्याउनुहोस् वा पूरा गर्नुहोस्: `Scarcely had the bell rung ___ the students rushed out.`",
      ),
      step(1, "`Scarcely` र `Hardly` सँग जहिले पनि संयोजक **`when`** (वा `before`) प्रयोग हुन्छ, `than` होइन।"),
      step(2, "सही उत्तर: `Scarcely had the bell rung **`when`** the students rushed out.`"),
    ],
    exampleEn: [
      p(
        "**Problem (Inversion):** Rewrite starting with **`Never`**: *I have never seen such discipline in a rural school.*",
      ),
      step(1, "Place the auxiliary `have` before the subject `I` after initial negative adverb `Never`."),
      step(2, "**`Never have I seen`** *such discipline in a rural school.*"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "खाली ठाउँमा व्याकरणअनुसार सही विकल्प छान्नुहोस्: `No sooner had the teacher entered the classroom ___ the students stood up.`",
        ),
      ],
      en: [
        p(
          "Choose the grammatically correct word: `No sooner had the teacher entered the classroom ___ the students stood up.`",
        ),
      ],
      options: [
        opt("A", "when", "when"),
        opt("B", "than", "than"),
        opt("C", "then", "then"),
        opt("D", "while", "while"),
      ],
      answer: {
        type: "mcq",
        correct: "B",
        whyWrong: whyWrong({
          A: {
            ne: "`when` त `Hardly / Scarcely` सँग मात्र प्रयोग हुन्छ।",
            en: "`when` pairs with `Hardly` or `Scarcely`, not `No sooner`.",
          },
          C: {
            ne: "`then` तुलनात्मक डिग्री होइन; `No sooner` मा Comparative `than` चाहिन्छ।",
            en: "`then` denotes time sequence, whereas comparative `sooner` requires `than`.",
          },
          D: {
            ne: "`while` ले समानान्तर क्रिया बुझाउँछ, तत्कालको घटना होइन।",
            en: "`while` indicates simultaneous ongoing action, not immediate succession.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 23 (Part C) — 6 High-Search Entrance, Loksewa, Banking, IOE/CEE & Nepal Driving Likhit topics.
 */
export const ENTRANCE_WAVE23_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "ent-life-core",
    code: "ent-life-t13-nepal-driving-license-likhit-500-questions-rules",
    titleNe: "नेपाल ड्राइभिङ लाइसेन्स लिखित परीक्षा (Likhit ५०० प्रश्न ढाँचा): सवारी वर्ग, नियम र अङ्क प्रणाली",
    titleEn:
      "Nepal Driving License Likhit Exam Prep: License Categories, Compulsory Traffic Rules & 25-MCQ Format",
    prefix: "Nepal Driving Likhit 13 — Compulsory Rules & License Categories",
    lessonNe: [
      p(
        "यातायात व्यवस्था विभाग (**DoTM Nepal**) ले **लिखित परीक्षा (Likhit)** का लागि सार्वजनिक गरेको **५०० प्रश्नको बैंक** मध्येबाट परीक्षामा **२५ ओटा बहुवैकल्पिक (MCQ) प्रश्न** सोधिन्छ। **कम्तीमा १५ वा सोभन्दा बढी (हाल ६०% = १५/२५, वा श्रेणीअनुसार ७०% नियम जाँच्नुहोस्)** मिलाएपछि मात्र **Trial** दिन पाइन्छ!",
      ),
      table(
        ["लाइसेन्स वर्ग (Category)", "कुन सवारी साधन चलाउन पाइन्छ?", "न्यूनतम उमेर र प्रमुख शर्त"],
        [
          [
            "**Category `A` र `K`**",
            "`A` = मोटरसाइकल / स्कुटर / मोपेड; `K` = स्कुटर वा मोपेड मात्र",
            "न्यूनतम उमेर **१६ वर्ष** (वा सवारी ऐनअनुसार १–२ पाङ्ग्रे मापदण्ड)",
          ],
          [
            "**Category `B`**",
            "कार, जिप र डेलिभरी भ्यान (हल्का चारपाङ्ग्रे सवारी)",
            "न्यूनतम उमेर **१८ वर्ष**; मापसे **Zero Tolerance (० mg)**",
          ],
          [
            "**Category `C`, `F`, `G`**",
            "`C` = टेम्पो/अटोरिक्सा; `F` = मिनी बस/ट्रक; `G` = ठूला बस/ट्रक",
            "हेभी सवारी (`G/F`) का लागि `B` लिएको निश्चित वर्ष अनुभव अनिवार्य",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Nepal's Department of Transport Management (**DoTM**) **Likhit written test** draws **25 multiple-choice questions** ($4$ marks each = $100$) covering **Traffic Signs**, **Right-of-Way & Lane Rules**, **Vehicle Act 2049 & Penalties**, and **Mechanical/Safety Basics**.",
      ),
      table(
        ["Mandatory DoTM Nepal Rule", "Exact Regulation", "Common Likhit Question Trap"],
        [
          [
            "**Right-of-Way Priority**",
            "Emergency vehicles (Ambulance, Fire Brigade) & **uphill vehicles (`उकालो`)** get priority",
            "In hills, downhill traffic MUST yield to uphill vehicles!",
          ],
          [
            "**Driving Side & Overtaking**",
            "Keep strictly **LEFT**; overtake ONLY from the **RIGHT side**",
            "NEVER overtake on blind curves, bridges, or zebra crossings!",
          ],
          [
            "**Color Signals & Documents**",
            "Flashing **Yellow/Amber** = Slow down & proceed with caution; Red = Stop behind stop line",
            "Mandatory docs: **Valid License + Bluebook (Billbook) + Pollution/Tax + Insurance**",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**Likhit मा ट्राफिक सङ्केत चिह्नका ३ रङ/आकार सूत्र:**\n१. **गोलो रातो घेरा (Circular Red Border)** = **निषेध वा अनिवार्य सीमा** (Mandatory/Prohibitory: जस्तै `No Entry`, `Speed Limit 40`)।\n२. **त्रिकोण रातो घेरा (Triangle Red Border)** = **सावधान / चेतावनी (Warning Sign)**: जस्तै अगाडि घुम्ती, स्कूल वा जेब्रा क्रसिङ।\n३. **आयताकार नीलो / हरियो (Rectangle Blue/Green)** = **सूचनामूलक (Informatory)**: पार्किङ, अस्पताल, पेट्रोल पम्प!",
      ),
    ],
    noteEn: [
      callout(
        "warning",
        "**Biometric Retest & Validity Alert (DoTM Rules):**\nOnce you pass the **Likhit exam**, your written pass slip gives you up to **3 Trial attempts** (initial + 2 retrials within the DoTM window, paying nominal retrial fees) without retaking Likhit!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (Likhit नमुना प्रश्न):** पहाडी उकालो र ओरालो बाटोमा सवारी साँघुरो ठाउँमा भेटिएमा पहिले जाने प्राथमिकता (**Right of Way**) कसलाई हुन्छ?",
      ),
      step(1, "सवारी तथा यातायात व्यवस्था ऐनअनुसार **ओरालो झर्ने गाडीले रोकिएर उकालो चढ्ने गाडीलाई साइड दिनुपर्छ**।"),
      step(
        2,
        "उकालो चढ्दै गरेको गाडी रोकेर फेरि Pick-up लिँदा पछाडि गुड्ने जोखिम बढी हुने भएकाले **उकालो जाने सवारी (Uphill vehicle)** लाई प्राथमिकता हुन्छ!",
      ),
    ],
    exampleEn: [
      p(
        "**Sample Question:** In Nepal, when two vehicles meet at an unmarked four-way junction (`चौबाटो`), which one gets priority?",
      ),
      step(
        1,
        "Recall Left-Hand Traffic priority: give way to traffic already inside the roundabout or approaching from your **right-hand side**.",
      ),
      step(
        2,
        "Therefore, vehicles coming from your **right** (alongside emergency Ambulance/Fire trucks) receive immediate priority.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "नेपालको **DoTM** ड्राइभिङ लाइसेन्स वर्गीकरणअनुसार **कार, जिप र डेलिभरी भ्यान** कुन वर्ग (Category) भित्र पर्छन्?",
        ),
      ],
      en: [
        p(
          "Under Nepal DoTM's driving license categories, which category covers **cars, jeeps, and light delivery vans**?",
        ),
      ],
      options: [
        opt("A", "Category A", "Category A"),
        opt("B", "Category B", "Category B"),
        opt("C", "Category K", "Category K"),
        opt("D", "Category G", "Category G"),
      ],
      answer: {
        type: "mcq",
        correct: "B",
        whyWrong: whyWrong({
          A: {
            ne: "Category A मोटरसाइकल र दुईपाङ्ग्रे सवारीका लागि हो।",
            en: "Category A is for motorcycles and two-wheelers.",
          },
          C: {
            ne: "Category K केवल स्कुटर वा मोपेड (Scooter only) का लागि हो।",
            en: "Category K is restricted exclusively to scooters and mopeds.",
          },
          D: {
            ne: "Category G ठूला बस र ट्रकजस्ता हेभी सवारीका लागि हो।",
            en: "Category G applies to heavy buses and trucks.",
          },
        }),
      },
    },
  },
  {
    parentCode: "ent-life-core",
    code: "ent-life-t14-nepal-driving-trial-8-figure-ramp-traffic-signs",
    titleNe: "नेपाल ड्राइभिङ ट्रायल (70% प्रणाली): ८-आकार (Figure 8), उकालो/ओरालो, फल्याङ्क र ट्राफिक सङ्केत",
    titleEn: "Nepal Driving Trial 70% Point System: Figure-8, Narrow Plank, Ukalo-Oralo & Compulsory Checks",
    prefix: "Nepal Driving Trial 14 — 8-Figure Ukalo & Traffic Sign Mastery",
    lessonNe: [
      p(
        "नेपालमा लागू **७०% अङ्क प्रणाली (70-Mark Trial System)** अनुसार ट्रायलमा सानो गल्ती हुँदैमा सीधै फेल हुँदैन — प्रत्येक चरणमा निश्चित अङ्क कटिन्छ र जम्मा **$70/100$ अङ्क** ल्याएमा पास मानिन्छ! तर **रातो बत्ती क्रस, खुट्टा नटेक्ने नियम वा हेलमेट/सीटबेल्ट नलगाउने** जस्ता अनिवार्य गल्तीमा सीधा असफल (**Disqualified**) हुन्छ।",
      ),
      table(
        ["ट्रायल चरण (Bike / Scooter — A/K)", "पूर्ण अङ्क", "अङ्क कटिने वा फेल हुने मुख्य नियम"],
        [
          [
            "**१. घुमाउरो आठ (Figure-8)**",
            "**२० अङ्क**",
            "१ पटक धर्का छोए `-5`, खुट्टा टेके `-5`; **२ पटकभन्दा बढी धर्का छोए/टेके सीधा FAIL**!",
          ],
          [
            "**२. साँघुरो फल्याङ्क (Narrow Plank)**",
            "**१० अङ्क**",
            "फल्याङ्कबाट खसेमा वा खुट्टा टेकेमा सीधा FAIL; सन्तुलन राखी सीधा पार गर्ने",
          ],
          [
            "**३. यू-टर्न र बम्प्स (U-Turn & Bumps)**",
            "**१० + १५ = २५ अङ्क**",
            "यू-टर्नमा **Side Light (Indicator)** नबाले `-10`! बम्प्समा इन्जिन बन्द भए `-5`",
          ],
          [
            "**४. उकालो र ओरालो (Ukalo / Ramp) + व्यवहार**",
            "**२० + १५ + १० = ४५**",
            "उकालोमा रोकिएर स्टार्ट गर्दा **६ इन्च (6 inches) भन्दा बढी पछाडि गुडे सीधा FAIL**!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "In Nepal's **70% Trial Passing System**, candidates start with $100$ marks and pass if they retain $\\ge 70$ marks. For **Category `B` (Car/Jeep)**, major scoring stations are **Figure-8 ($20$), Garage Parallel/L-Back Parking ($20$), Traffic Light ($15$), Ukalo/Oralo ($15$), and Behavioural ($10$)**.",
      ),
      table(
        ["Automatic Instant-FAIL Triggers", "Bike/Scooter (`A/K`)", "Car/Jeep (`B`)"],
        [
          [
            "**Safety Gear / Traffic Signal**",
            "No helmet strap or crossing **Red Light**",
            "No seatbelt or crossing **Red Light**",
          ],
          [
            "**Ramp Rollback (`उकालो`)**",
            "Rolling backwards or stalling multiple times",
            "Rolling back **$> 6$ inches** on handbrake/clutch release",
          ],
          [
            "**Boundaries**",
            "Stepping foot down **$> 2$ times** or exiting Figure-8 twice",
            "Hitting side cones/pillars or reversing direction on track",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**उकालो (Ukalo Ramp) पास गर्ने अचूक तरिका:**\n**बाइकमा:** Rear Brake वा Handbrake समातेर हल्का Accelerator दिँदै Clutch **Biting Point** सम्म छोड्नुहोस् र इन्जिन हल्का तानिएपछि मात्र ब्रेक छोड्नुहोस् — १ इन्च पनि पछाडि जाँदैन!\n**कारमा:** **Handbrake** तानेर, Clutch आधा छोडी गाडी हल्का उठ्ने (**Biting Point**) अनुभव भएपछि Handbrake बिस्तारै तल झार्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "**Never Forget Indicators & Helmet Visor:**\nForgetting to switch **ON** your turn indicator before entering **U-Turn** costs a huge penalty, and forgetting to **turn it OFF** or buckle your helmet costs behavioral points under traffic officer inspection!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (70% प्रणाली गणना):** एक परीक्षार्थीले बाइक ट्रायलमा Figure-8 मा १ पटक खुट्टा टेक्यो (`-5`), U-Turn मा Indicator बालेन (`-10`) र बम्प्समा १ पटक इन्जिन बन्द गर्यो (`-5`), बाँकी सबै ठीक गर्यो। के ऊ पास हुन्छ?",
      ),
      step(1, "कुल कटिएको अङ्क $= 5 + 10 + 5 = 20$ अङ्क (कुनै Instant-FAIL गल्ती भएको छैन)।"),
      step(2, "प्राप्ताङ्क $= 100 - 20 = \\mathbf{80}$ अङ्क $\\ge 70$ भएकाले परीक्षार्थी **PASS** हुन्छ!"),
    ],
    exampleEn: [
      p(
        "**Problem:** A Category `B` car candidate scores $95$ until the `Ukalo` ramp, where the car rolls backward by **$25\\text{ cm}$** ($\\approx 10\\text{ inches}$). What is the outcome?",
      ),
      step(
        1,
        "Rolling backward more than **$15\\text{ cm}$ ($6\\text{ inches}$)** on the `Ukalo` ramp is a critical safety violation.",
      ),
      step(2, "Even with a $95$ score earlier, this triggers **immediate disqualification (FAIL)**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "नेपालको **७०% ड्राइभिङ ट्रायल प्रणाली** अनुसार कम्तीमा कति अङ्क ल्याएमा प्रयोगात्मक परीक्षा उत्तीर्ण (Pass) मानिन्छ, र कुन गल्तीमा सीधा असफल (Fail) भइन्छ?",
        ),
      ],
      en: [
        p(
          "Under Nepal's 70% driving trial evaluation system, what minimum score is required to pass, and which error triggers an automatic fail?",
        ),
      ],
      options: [
        opt("A", "न्यूनतम ६० अङ्क; पहेँलो बत्तीमा रोक्नु", "Minimum 60 marks; stopping on yellow light"),
        opt(
          "B",
          "न्यूनतम ७० अङ्क; उकालोमा ६ इन्चभन्दा बढी पछाडि गुड्नु वा रातो बत्ती पार गर्नु",
          "Minimum 70 marks; rolling back >6 inches on ramp or crossing red light",
        ),
        opt(
          "C",
          "न्यूनतम ८० अङ्क; एक पटक मात्र यू-टर्न इन्डिकेटर नबाल्नु",
          "Minimum 80 marks; forgetting indicator once at U-turn",
        ),
        opt(
          "D",
          "न्यूनतम १०० अङ्क; सानो गल्ती पनि अमान्य हुनु",
          "Minimum 100 marks; zero-tolerance on every single mark",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "B",
        whyWrong: whyWrong({
          A: {
            ne: "७०% प्रणालीमा न्यूनतम **७० अङ्क** चाहिन्छ र रातो बत्ती नटेर्नु फेल कारण हो।",
            en: "The threshold is **70 marks**, not 60, and stopping safely for signals is correct.",
          },
          C: {
            ne: "एक पटक इन्डिकेटर छुट्दा निश्चित अङ्क मात्र घट्छ, न्यूनतम अङ्क पनि ७० हो ८० होइन।",
            en: "Minimum passing score is 70, and missing one turn indicator only deducts points.",
          },
          D: {
            ne: "पहिले १००% प्रणाली थियो; हाल लागू ७०% प्रणालीमा साना गल्तीमा अङ्क मात्र काटिन्छ।",
            en: "The old 100% pass rule was replaced by the 70-mark weighted evaluation system.",
          },
        }),
      },
    },
  },
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t14-nepal-banking-monetary-policy-crr-slr-inflation",
    titleNe: "लोकसेवा बैंकिङ (NRB / RBB / NBL): मौद्रिक नीति, CRR, SLR, Bank Rate र मुद्रास्फीति नियन्त्रण",
    titleEn: "Nepal Banking Prep (NRB/RBB/NBL): Monetary Policy Tools — CRR, SLR, Bank Rate & Inflation",
    prefix: "Loksewa Banking 14 — NRB CRR SLR Repo Rate & Monetary Policy",
    lessonNe: [
      p(
        "**नेपाल राष्ट्र बैंक (NRB)** ले अर्थतन्त्रमा मूल्य स्थिरता (Price Stability), विदेशी विनिमय सञ्चिति र आर्थिक वृद्धि सन्तुलन राख्न हरेक वर्ष **मौद्रिक नीति (Monetary Policy)** जारी गर्छ। बैंकिङ परीक्षा (NRB, RBB, NBL, ADBL) मा **CRR, SLR र Policy/Repo Rate** का परिभाषा र प्रभाव सधैँ सोधिन्छन्!",
      ),
      table(
        ["मौद्रिक उपकरण (Tool)", "के हो?", "मुद्रास्फीति (Inflation) बढ्दा NRB ले के गर्छ?"],
        [
          [
            "**CRR (Cash Reserve Ratio)**",
            "बैंकले कुल निक्षेपको निश्चित प्रतिशत **NRB मा नब्याजी नगद** राख्नुपर्ने अनुपात",
            "**बढाउँछ** $\\implies$ बैंकसँग ऋण दिने रकम घट्छ, बजारको पैसा सोसिन्छ",
          ],
          [
            "**SLR (Statutory Liquidity Ratio)**",
            "नगद, सुन वा **नेपाल सरकारको ऋणपत्र** मा तरल रूपमै राख्नुपर्ने अनुपात",
            "**बढाउँछ** $\\implies$ व्यावसायिक बैंकको ऋण प्रवाह संकुचित हुन्छ",
          ],
          [
            "**Bank Rate & Policy Rate**",
            "NRB ले बैंकलाई ऋण दिँदा लिने ब्याजदर (Interest Rate Corridor)",
            "**बढाउँछ** $\\implies$ कर्जा महँगो भई अनावश्यक माग र महँगी घट्छ",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Nepal Rastra Bank (NRB)** regulates liquidity and **CPI inflation** using **quantitative monetary policy instruments**: **Cash Reserve Ratio (CRR)**, **Statutory Liquidity Ratio (SLR)**, **Policy Rate / Repo**, and **Open Market Operations (OMO)**.",
      ),
      m(
        "\\text{Credit Multiplier } = \\frac{1}{\\text{CRR}}, \\qquad \\text{Maximum Credit Created } = \\frac{\\text{Initial Deposit}}{\\text{CRR}}",
      ),
      table(
        ["NRB Action", "Monetary Stance", "Impact on Economy"],
        [
          [
            "**Raise CRR / SLR / Policy Rate**",
            "**Contractionary (Tight)**",
            "Reduces money supply, raises loan interest rates, cools **inflation**",
          ],
          [
            "**Cut CRR / SLR / Reverse Repo**",
            "**Expansionary (Loose)**",
            "Injects bank liquidity, lowers borrowing costs, boosts growth/employment",
          ],
          [
            "**NRB Act 2058 Section 44**",
            "Banker, Advisor & Financial Agent of Gov. of Nepal",
            "NRB holds monopoly over **Nepali bank-note issuance**",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**CRR र SLR बीचको मुख्य फरक:**\n**CRR** वाणिज्य बैंकहरूले **केवल नगदका रूपमा NRB भल्ट/खातामा** राख्नुपर्छ (ब्याज पाइँदैन); तर **SLR** बैंकहरूले आफ्नै भल्टमा **नगद, सुन वा सरकारी ट्रेजरी बिल्स/बन्ड** का रूपमा राख्छन् र सरकारी बन्डबाट ब्याज पनि पाउँछन्!",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Currency Peg Exam Fact:**\nSince Falgun 2049 BS (Feb 1993), the **Nepali Rupee (NPR)** has remained pegged to the **Indian Rupee (INR)** at **1 INR = 1.60 NPR** (`100 IC = 160 NC`).",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (NRB/RBB):** यदि NRB ले **CRR $4\\%$ बाट घटाएर $2.5\\%$** गर्यो र एउटा बैंकमा **रु. $1,00,000$** नयाँ निक्षेप आयो भने, सैद्धान्तिक **Credit Multiplier** अनुसार कुल कति ऋण/निक्षेप सिर्जना हुन सक्छ ($2.5\\%$ मा)?",
      ),
      step(1, "$\\text{Multiplier} = \\frac{1}{\\text{CRR}} = \\frac{1}{0.025} = \\mathbf{40}$ गुणा।"),
      step(
        2,
        "$\\text{Total Credit} = 1,00,000 \\times 40 = \\mathbf{\\text{रु. } 40,00,000}$ (अतः CRR घटाउँदा बजारमा तरलता र ऋण विस्तार बढ्छ)।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Inflation surges sharply above NRB's annual target due to excess credit growth. Which CRR & Repo policy combination should NRB apply?",
      ),
      step(1, "To absorb excess liquidity, NRB adopts a **contractionary monetary stance**."),
      step(
        2,
        "NRB **increases CRR** and **raises the Policy/Repo rate**, making interbank borrowing costlier and slowing credit inflation.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "अर्थतन्त्रमा अत्यधिक **मुद्रास्फीति (Inflation / महँगी)** नियन्त्रण गरी बजारबाट अतिरिक्त तरलता सोस्न **नेपाल राष्ट्र बैंक (NRB)** ले सामान्यतया के कदम चाल्छ?",
        ),
      ],
      en: [
        p(
          "To curb high **inflation** and absorb excess liquidity from the economy, which monetary policy action does **Nepal Rastra Bank (NRB)** typically take?",
        ),
      ],
      options: [
        opt("A", "CRR र Policy Rate (ब्याजदर) दुवै घटाउँछ", "Decreases both CRR and Policy Rate"),
        opt("B", "CRR र Policy Rate (ब्याजदर) दुवै बढाउँछ", "Increases both CRR and Policy Rate"),
        opt("C", "SLR शून्य प्रतिशतमा झार्छ", "Reduces SLR to zero percent"),
        opt("D", "बजारमा थप सरकारी ऋणपत्र खरिद गरी पैसा पठाउँछ", "Buys government bonds in OMO to inject cash"),
      ],
      answer: {
        type: "mcq",
        correct: "B",
        whyWrong: whyWrong({
          A: {
            ne: "CRR र ब्याजदर घटाउँदा बजारमा पैसा अझै बढेर महँगी झन् चुलिन्छ।",
            en: "Cutting CRR and interest rates expands credit and fuels even higher inflation.",
          },
          C: {
            ne: "SLR घटाउँदा वा शून्य पार्दा बैंकसँग ऋण दिने क्षमता अत्याधिक बढ्छ।",
            en: "Lowering SLR releases liquidity rather than tightening it.",
          },
          D: {
            ne: "OMO मार्फत ऋणपत्र किन्दा बजारमा नगद थपिन्छ; महँगी रोक्न त ऋणपत्र **बेच्नुपर्छ**।",
            en: "Buying bonds injects cash; to absorb liquidity, central banks **sell** securities.",
          },
        }),
      },
    },
  },
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t15-nepal-federal-provincial-local-levels-753",
    titleNe: "लोकसेवा संघीयता र स्थानीय शासन: ७ प्रदेश, ७७ जिल्ला, ७५३ स्थानीय तह र संविधानका अनुसूचीहरू",
    titleEn:
      "Loksewa Federalism GK: Nepal's 7 Provinces, 77 Districts, 753 Local Levels & Constitutional Schedules",
    prefix: "Loksewa Governance 15 — 753 Local Levels 77 Districts & Federalism",
    lessonNe: [
      p(
        "नेपालको संविधान २०७२ को भाग ५ र स्थानीय सरकार सञ्चालन ऐन २०७४ अनुसार नेपालमा **३ तहको संघीय शासन प्रणाली (संघ, ७ प्रदेश र ७५३ स्थानीय तह)** छ। लोकसेवा खरिदार, नासु र अधिकृत परीक्षामा **७५३ स्थानीय तहको वर्गीकरण** र **संविधानका अनुसूची (Schedules 5–9)** बाट प्रश्न कहिल्यै टुट्दैन!",
      ),
      table(
        ["स्थानीय तहको प्रकार", "कुल संख्या", "नेपालमा विशेष लोकसेवा तथ्य"],
        [
          ["**महानगरपालिका (Metropolitan)**", "**६**", "काठमाडौँ, ललितपुर, पोखरा, भरतपुर, वीरगञ्ज, विराटनगर"],
          [
            "**उपमहानगरपालिका (Sub-Metropolitan)**",
            "**११**",
            "इटहरी, धरान, जनकपुर, कलैया, जितपुरसिमरा, हेटौँडा, बुटवल, तुलसीपुर, घोराही, नेपालगञ्ज, धनगढी",
          ],
          ["**नगरपालिका (Municipalities)**", "**२७६**", "सबैभन्दा धेरै नगरपालिका मधेस र पहाडी प्रमुख जिल्लाहरूमा छन्"],
          [
            "**गाउँपालिका (Rural Municipalities)**",
            "**४६०**",
            "**$6 + 11 + 276 + 460 = \\mathbf{753}$ स्थानीय तह** (जम्मा **६,७४३ वडा**)!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Under the **Constitution of Nepal 2072**, Nepal operates a cooperative three-tier federal republic: **1 Federation**, **7 Provinces**, and **753 Local Levels** across **77 Districts** ($6,743$ wards total). Schedules **5 through 9** distribute legislative and fiscal powers clearly.",
      ),
      table(
        ["Constitutional Schedule", "Power Allocation", "Loksewa Mnemonic"],
        [
          [
            "**Schedule 5**",
            "**Federal** Exclusive Powers ($35$ items): Defence, Foreign Affairs, Central Bank, Civil Aviation",
            "Union / Sovereignty (`संघ`)",
          ],
          [
            "**Schedule 6**",
            "**Provincial** Exclusive Powers ($21$ items): Provincial Police, Land/Guthi management, Higher Ed",
            "Provinces (`प्रदेश`)",
          ],
          [
            "**Schedule 7 & 9**",
            "Concurrent Powers: `7` = Fed+Prov ($25$ items); **`9` = Shared by All 3 Tiers ($15$ items)**",
            "Schedule 9 = Triple Concurrent!",
          ],
          [
            "**Schedule 8**",
            "**Local Level** Exclusive Powers ($22$ items): Basic/Secondary School, Local Tax, Ward Civil Reg.",
            "Basic education & local services (`स्थानीय`)",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**अनुसूची ५, ६, ७, ८, ९ याद गर्ने १-लाइन सूत्र:**\n- **अनुसूची ५ (३५ अधिकार):** संघ\n- **अनुसूची ६ (२१ अधिकार):** प्रदेश\n- **अनुसूची ७ (२५ अधिकार):** संघ + प्रदेश साझा\n- **अनुसूची ८ (२२ अधिकार):** स्थानीय तह\n- **अनुसूची ९ (१५ अधिकार):** संघ + प्रदेश + स्थानीय तीनै तहको साझा!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Quick Provincial Superlatives for Loksewa:**\n**Largest area:** Karnali Province (`कर्णाली`); **Smallest area:** Madhesh Province (`मधेश`); **Most districts:** Koshi Province (**14** districts); **Fewest districts:** Madhesh Province (**8** districts).",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (लोकसेवा नासु):** नेपालको संविधान २०७२ को **अनुसूची ८** अनुसार आधारभूत र माध्यमिक शिक्षा तथा आधारभूत स्वास्थ्य र सरसफाइ कुन तहको एकल अधिकार क्षेत्रभित्र पर्छ?",
      ),
      step(1, "अनुसूची ८ मा **२२ ओटा एकल अधिकार** छन् जुन **स्थानीय तह (Local Level)** लाई दिइएको छ।"),
      step(2, "तसर्थ आधारभूत र माध्यमिक शिक्षा, स्थानीय कर र पञ्जीकरण **स्थानीय तह** को एकल अधिकार हो!"),
    ],
    exampleEn: [
      p(
        "**Problem:** Verify the total number of urban and rural local bodies in Nepal: $6$ Metros + $11$ Sub-metros + $276$ Municipalities + $460$ Rural Municipalities.",
      ),
      step(1, "Total Urban bodies $= 6 + 11 + 276 = 293$ Municipalities."),
      step(
        2,
        "Adding $460$ Rural Municipalities (`गाउँपालिका`) gives $293 + 460 = \\mathbf{753}$ total Local Levels.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "नेपालमा हाल जम्मा **६ महानगरपालिका, ११ उपमहानगरपालिका, २७६ नगरपालिका र ४६० गाउँपालिका** गरी कुल कति ओटा **स्थानीय तह (Local Levels)** रहेका छन्?",
        ),
      ],
      en: [
        p(
          "Summing Nepal's **6 Metropolitan Cities, 11 Sub-Metropolitan Cities, 276 Municipalities, and 460 Rural Municipalities**, what is the exact total number of **local levels**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 753,
        tolerance: 0,
        explanation: {
          ne: [p("$6 + 11 + 276 + 460 = \\mathbf{753}$ स्थानीय तह (७७ जिल्ला र ७ प्रदेश अन्तर्गत)।")],
          en: [p("$6 + 11 + 276 + 460 = \\mathbf{753}$ local levels across Nepal's 77 districts.")],
        },
      },
    },
  },
  {
    parentCode: "ent-ioe-cee-core",
    code: "ent-ioe-t12-cee-organic-chemistry-named-reactions-tests",
    titleNe: "IOE र CEE Organic Chemistry: प्रमुख Named Reactions र Functional Group पहचान परीक्षण",
    titleEn: "IOE & CEE Organic High-Yield: Top Named Reactions & Distinction Tests Cheat Sheet",
    prefix: "IOE CEE Organic 12 — Named Reactions & Functional Group Tests",
    lessonNe: [
      p(
        "IOE इन्जिनियरिङ र CEE मेडिकल (MBBS/BDS/Nursing) प्रवेश परीक्षामा Organic Chemistry का ५०% प्रश्न **Named Reactions (उत्प्रेरक र प्रमुख उत्पाद)** तथा **Lucas, Tollens, Fehling र Iodoform** जस्ता भिन्नता परीक्षण (**Distinction Tests**) बाट सिधै आउँछन्!",
      ),
      table(
        ["प्रसिद्ध अभिक्रिया (Named Reaction)", "अभिकारक र अवस्था (Reagent)", "मुख्य उत्पाद (Product)"],
        [
          [
            "**Wurtz Reaction**",
            "$2R\\text{-}X + 2\\text{Na}$ (Dry Ether)",
            "**Symmetrical Alkane ($R\\text{-}R$)** — दोब्बर कार्बन!",
          ],
          [
            "**Reimer-Tiemann Reaction**",
            "Phenol + $\\text{CHCl}_3 + \\text{aq. NaOH}$",
            "**Salicylaldehyde** (Ortho-hydroxy benzaldehyde)",
          ],
          [
            "**Rosenmund Reduction**",
            "$R\\text{COCl} + \\text{H}_2$ ($\\text{Pd/BaSO}_4$ + Quinoline)",
            "**Aldehyde ($R\\text{CHO}$)** — अल्कोहल बन्न रोकिन्छ!",
          ],
          [
            "**Hofmann Bromamide Degradation**",
            "$R\\text{CONH}_2 + \\text{Br}_2 + 4\\text{KOH}$",
            "**Primary Amine ($R\\text{NH}_2$)** — **१ कार्बन कम** हुन्छ!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "High-scoring **IOE & CEE** aspirants master functional-group **distinction tests** immediately—recognizing yellow precipitates, silver mirrors, and instant turbidity speeds up multi-choice elimination under 20 seconds.",
      ),
      table(
        ["Laboratory Test", "Positive Species", "Diagnostic Observation"],
        [
          [
            "**Lucas Test ($\\text{anhy. ZnCl}_2 / \\text{conc. HCl}$)**",
            "$3^\\circ > 2^\\circ > 1^\\circ$ Alcohols",
            "**$3^\\circ$** = immediate cloudiness; $2^\\circ$ = 5 min; $1^\\circ$ = no turbidity at room temp",
          ],
          [
            "**Tollens' Reagent ($[\\text{Ag(NH}_3)_2]^+$)**",
            "All **Aldehydes** + Methanoic acid",
            "**Silver mirror** on inner tube wall (Ketones do NOT react!)",
          ],
          [
            "**Iodoform Test ($\\text{I}_2 + \\text{NaOH}$)**",
            "$\\text{CH}_3\\text{CO-}$ or $\\text{CH}_3\\text{CH(OH)-}$ groups",
            "**Yellow precipitate of $\\text{CHI}_3$** (`Ethanol` +ve, `Methanol` -ve!)",
          ],
          [
            "**Carbylamine Test ($\\text{CHCl}_3 + \\text{KOH}$)**",
            "**ONLY Primary Amines ($1^\\circ$)**",
            "Foul-smelling **Isocyanide ($R\\text{-NC}$)**",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Aldehyde vs Ketone मा Iodoform र Fehling दुवैमा सतर्क रहनुहोस्:**\n**Benzaldehyde** (`Ph-CHO`) ले **Tollens' test त दिन्छ तर Fehling's test दिँदैन**! अनि अल्कोहलहरूमध्ये **Ethanol (`CH3CH2OH`) ले मात्र Iodoform दिन्छ, Methanol (`CH3OH`) ले दिँदैन**!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Step-Up vs Step-Down Reaction Map:**\n- **Add 1 Carbon (Step-Up):** Haloalkane $+ \\text{KCN} \\to R\\text{-CN}$ (Grignard $+ \\text{CO}_2 \\to R\\text{COOH}$).\n- **Lose 1 Carbon (Step-Down):** **Hofmann Bromamide** ($R\\text{CONH}_2 \\to R\\text{NH}_2$) and **Soda-lime Decarboxylation** ($R\\text{COONa} + \\text{NaOH/CaO} \\to R\\text{-H}$).",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (CEE Medical):** एउटा मिश्रणमा **Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)** र **Propanone ($\\text{CH}_3\\text{COCH}_3$)** अलग पहिचान गर्न कुन दुई परीक्षण उपयुक्त छन्?",
      ),
      step(
        1,
        "**Tollens' वा Fehling's Test:** Propanal (Aldehyde) ले Positive (Silver mirror / Red ppt) दिन्छ; Propanone (Ketone) ले दिँदैन।",
      ),
      step(
        2,
        "**Iodoform Test:** Propanone मा $\\text{CH}_3\\text{CO-}$ समूह भएकाले **पहेंलो $\\text{CHI}_3$** दिन्छ; Propanal ले दिँदैन!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Identify product `B`: $\\text{CH}_3\\text{CONH}_2 \\xrightarrow{\\text{Br}_2 / \\text{KOH}} \\mathbf{A} \\xrightarrow{\\text{CHCl}_3 / \\text{alc. KOH}} \\mathbf{B}$.",
      ),
      step(
        1,
        "Step 1 is **Hofmann Bromamide Degradation** (drops `C=O`), yielding primary amine **`A` = $\\text{CH}_3\\text{NH}_2$ (Methanamine)**.",
      ),
      step(
        2,
        "Step 2 is **Carbylamine Reaction**, forming foul-smelling **`B` = $\\text{CH}_3\\text{NC}$ (Methyl isocyanide)**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "तलका मध्ये कुन यौगिकले $\\text{I}_2$ र $\\text{NaOH}$ सँग तातो पार्दा **पहेँलो $\\text{CHI}_3$ (Iodoform) थिग्रो** बनाउँछ, तर **Fehling's solution** सँग रातो थिग्रो बनाउँदैन?",
        ),
      ],
      en: [
        p(
          "Which compound gives a positive **yellow precipitate in the Iodoform test ($\\text{I}_2 / \\text{NaOH}$)** but gives **NO reaction with Fehling's solution**?",
        ),
      ],
      options: [
        opt("A", "Methanal ($\\text{HCHO}$)", "Methanal ($\\text{HCHO}$)"),
        opt("B", "Ethanal ($\\text{CH}_3\\text{CHO}$)", "Ethanal ($\\text{CH}_3\\text{CHO}$)"),
        opt(
          "C",
          "Propanone / Acetone ($\\text{CH}_3\\text{COCH}_3$)",
          "Propanone / Acetone ($\\text{CH}_3\\text{COCH}_3$)",
        ),
        opt("D", "Methanol ($\\text{CH}_3\\text{OH}$)", "Methanol ($\\text{CH}_3\\text{OH}$)"),
      ],
      answer: {
        type: "mcq",
        correct: "C",
        whyWrong: whyWrong({
          A: {
            ne: "$\\text{HCHO}$ ले Fehling's दिन्छ तर Iodoform दिँदैन।",
            en: "Methanal reduces Fehling's solution and lacks the $\\text{CH}_3\\text{CO-}$ unit for Iodoform.",
          },
          B: {
            ne: "Ethanal ($\\text{CH}_3\\text{CHO}$) ले Iodoform र Fehling's **दुवै** Positive दिन्छ।",
            en: "Ethanal gives BOTH Iodoform and Fehling's tests positive.",
          },
          D: {
            ne: "Methanol ले Iodoform र Fehling's कुनै पनि दिँदैन।",
            en: "Methanol fails both Iodoform and Fehling's tests.",
          },
        }),
      },
    },
  },
  {
    parentCode: "ent-iq-core",
    code: "ent-iq-t11-cmat-loksewa-probability-permutation-data-sufficiency",
    titleNe: "लोकसेवा र CMAT IQ ११: Permutation, Combination, Probability र Data Sufficiency सूत्र",
    titleEn: "Loksewa & CMAT IQ 11: Counting, Permutation/Combination, Dice Probability & Data Sufficiency",
    prefix: "Loksewa & CMAT IQ 11 — Permutation Probability & Data Sufficiency",
    lessonNe: [
      p(
        "**CMAT / KUUMAT र लोकसेवा अधिकृत IQ** मा **क्रमचय/संचय (Permutation & Combination)**, **दुई पासा/तासको सम्भाव्यता (Probability)** र **Data Sufficiency (कथन I र II पर्याप्त छन् कि छैनन्?)** बाट उच्च-अङ्कका प्रश्न सोधिन्छन्!",
      ),
      m(
        "P(n, r) = \\frac{n!}{(n - r)!}, \\qquad C(n, r) = \\binom{n}{r} = \\frac{n!}{r!(n - r)!}, \\qquad P(\\text{At least one}) = 1 - P(\\text{None})",
      ),
      table(
        ["विषय / ढाँचा", "छिटो सूत्र (Speed Shortcut)", "परीक्षा उदाहरण"],
        [
          [
            "**Permutation (क्रम महत्त्वपूर्ण)**",
            "दोहोरिने अक्षर भए $\\frac{n!}{p!q!}$; वृत्ताकार मेजमा **$(n-1)!$**",
            "`APPLE` शब्दका जम्मा क्रम $= \\frac{5!}{2!} = 60$",
          ],
          [
            "**Combination (छनोट मात्र)**",
            "ह्यान्डशेक वा रेखा $= \\binom{n}{2} = \\frac{n(n-1)}{2}$",
            "१० जनाले एकअर्कासँग हात मिलाउँदा $\\frac{10\\times 9}{2} = 45$",
          ],
          [
            "**Data Sufficiency नियम**",
            "कथन **I एक्लै** पर्याप्त भए `A`; **II एक्लै** पर्याप्त भए `B`; **दुवै मिसाएर** मात्र भए `C`; दुवै असफल भए `E`",
            "कहिल्यै कथन I को जानकारी कथन II जाँच्दा मनमा नराख्नुहोस्!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "In **CMAT & Loksewa Section-Officer IQ**, use **Arrangement (`P(n,r)`)** when order matters (passwords, seating, ranks) and **Selection (`C(n,r)`)** when order doesn't (committees, handshakes). For **Dice/Coins**, complementary counting ($1 - P(\\text{None})$) beats listing all $36$ outcomes.",
      ),
      table(
        ["Two Fair Dice ($36$ outcomes)", "Favorable Count for Sum $S$", "Trick Pattern"],
        [
          [
            "Sum $= 7$ (Highest probability)",
            "**6** outcomes: $(1,6)\\dots(6,1)$",
            "Symmetry peaks at $7$ ($\\frac{6}{36} = \\frac{1}{6}$)!",
          ],
          [
            "Sum $= 9$ or Sum $= 5$",
            "**4** outcomes each",
            "For $S \\le 7$: count $= S - 1$; for $S > 7$: count $= 13 - S$!",
          ],
          [
            "Two dice: sum $> 9$ ($10, 11, 12$)",
            "$3 + 2 + 1 = \\mathbf{6}$ outcomes",
            "Probability $= \\frac{6}{36} = \\frac{1}{6}$ cleanly!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Data Sufficiency मा सधैँ दुवै विकल्प अलग-अलग जाँच्नुहोस्!**\nधेरै विद्यार्थीले कथन (I) पढेपछि त्यो मान दिमागमा राखेर कथन (II) जाँच्छन् — त्यो गलत हो! **(II) जाँच्दा (I) लाई पूर्ण रूपमा बिर्सनुहोस्**, अनि यदि `x^2 = 16` आएमा $x = +4$ वा $-4$ हुने भएकाले त्यो **अपर्याप्त (Insufficient)** हुन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Committee with Vowels Together Trick:**\nTreat all vowels as **1 super-letter block**! Count arrangements of `(consonants + 1 block)!`, then multiply by `(vowels inside block)!` (dividing out any identical repeated letters).",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (CMAT):** **`NEPAL`** शब्दका सबै ५ अक्षर प्रयोग गरी (अर्थ लागोस् वा नलागोस्) कति ओटा अलग शब्द बनाउन सकिन्छ जहाँ **स्वर वर्ण (`E`, `A`) सधैँ सँगै** आउन्?",
      ),
      step(1, "`EA` लाई एउटै बन्डल **`[EA]`** मान्दा ४ वस्तु भए: `N, P, L, [EA]` $\\implies 4! = 24$ तरिका।"),
      step(
        2,
        "बन्डल भित्र `EA` र `AE` गरी $2! = 2$ तरिका $\\implies$ कुल शब्द $= 24 \\times 2 = \\mathbf{48}$ ओटा।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Two fair dice are thrown simultaneously. What is the probability of getting a sum equal to **$8$**?",
      ),
      step(
        1,
        "Apply the shortcut for $S > 7$: favorable count $= 13 - S = 13 - 8 = 5$ outcomes (`(2,6),(3,5),(4,4),(5,3),(6,2)`).",
      ),
      step(2, "Probability $= \\mathbf{\\frac{5}{36}}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एउटा बैठकमा रहेका **$12$ जना** प्रत्येक व्यक्तिले बाँकी सबैसँग एक–एक पटक **हात मिलाए (Handshake)** भने जम्मा कति पटक हात मिलाइन्छ?",
        ),
      ],
      en: [
        p(
          "At a meeting of **$12$ people**, if every person shakes hands with every other person **exactly once**, what is the total number of handshakes?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 66,
        tolerance: 0,
        explanation: {
          ne: [p("$\\binom{12}{2} = \\frac{12 \\times 11}{2} = \\mathbf{66}$ पटक हात मिलाइन्छ।")],
          en: [p("$\\binom{12}{2} = \\frac{12 \\times 11}{2} = \\mathbf{66}$ handshakes.")],
        },
      },
    },
  },
];

/**
 * Wave 23 (Part D) — 1 High-Traffic SEE/NEB CDC Letter Grading & GPA Calculation guide in Foundations/BLE.
 */
export const FOUNDATIONS_WAVE23_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "fnd-ble-core",
    code: "fnd-ble-t12-see-neb-letter-grading-gpa-calculation-guide",
    titleNe: "नेपाल लेटर ग्रेडिङ निर्देशिका २०७८: SEE र NEB कक्षा ११/१२ GPA गणना र ३५% न्यूनतम नियम",
    titleEn: "Nepal CDC Letter Grading 2078: SEE & NEB GPA Formula, 35% Theory Minimum & NG Rule",
    prefix: "Nepal CDC Grading 12 — SEE NEB 35% Theory Minimum & GPA Formula",
    lessonNe: [
      p(
        "नेपाल सरकारको **लेटर ग्रेडिङ निर्देशिका २०७८ (संशोधित २०८०)** अनुसार कक्षा १–१२, **BLE कक्षा ८**, **SEE कक्षा १०** र **NEB कक्षा ११/१२** मा प्रत्येक विषयको **सैद्धान्तिक (Theory) मा कम्तीमा ३५%** र **आन्तरिक/प्रयोगात्मक (Internal/Practical) मा कम्तीमा ४०%** नल्याएमा त्यस विषयमा **NG (Not Graded)** आउँछ र प्रमाणपत्र रोकिन्छ!",
      ),
      m(
        "\\text{GPA} = \\frac{\\sum (\\text{Credit Hour}_i \\times \\text{Grade Point}_i)}{\\sum \\text{Credit Hour}_i}",
      ),
      table(
        ["प्रतिशत दायरा (Percent)", "ग्रेड (Grade)", "ग्रेड प्वाइन्ट (GP)", "व्याख्या (Achievement)"],
        [
          ["$90\\%$ र माथि", "**`A+`**", "**`4.0`**", "Outstanding (सर्वोत्कृष्ट)"],
          ["$80\\%$ देखि $90\\%$ मुनि", "**`A`**", "**`3.6`**", "Excellent (अति उत्तम)"],
          ["$70\\%$ देखि $80\\%$ मुनि", "**`B+`**", "**`3.2`**", "Very Good (उत्कृष्ट)"],
          ["$60\\%$ देखि $70\\%$ मुनि", "**`B`**", "**`2.8`**", "Good (उत्तम)"],
          [
            "$50\\%$ देखि $60\\%$ मुनि / $40\\%$–$50\\%$",
            "**`C+`** / **`C`**",
            "**`2.4`** / **`2.0`**",
            "Satisfactory / Acceptable",
          ],
          [
            "$35\\%$ देखि $40\\%$ मुनि / $35\\%$ मुनि",
            "**`D`** / **`NG`**",
            "**`1.6`** / **`—`**",
            "Basic (न्यूनतम उत्तीर्ण) / Not Graded (`NG`)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Under **Nepal's CDC Letter Grading Directive 2078**, **Final Subject Grade** combines Theory and Internal/Practical marks ONLY IF the student clears the strict separate thresholds: **$\\ge 35\\%$ in Theory** (e.g., **$26.25/75$**, rounded practically to **$27/75$**!) AND **$\\ge 40\\%$ in Practical/Internal** (`10/25`).",
      ),
      table(
        ["Theory Weight (`75` Marks)", "Theory Weight (`50` Marks)", "Mandatory Minimum Pass (`35%`)"],
        [
          [
            "SEE Maths / English / Social (`75 Th + 25 In`)",
            "Practical-heavy subjects (`50 Th + 50 Pr`)",
            "`35%` of `75` = **`26.25`** (~27 marks); `35%` of `50` = **`17.5`** (~18 marks)",
          ],
          [
            "**NG (Not Graded) Remedy**",
            "Up to **2** `NG` subjects in SEE/NEB",
            "Eligible immediately for **Supplementary (Grade Increment) Exam**!",
          ],
          [
            "**Combined GPA Rule**",
            "Wait: Theory `GP` & Practical `GP` weighted",
            "Always weight by each subject's official **Credit Hours (CH)**!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "warning",
        "**आन्तरिकमा २५/२५ आए पनि सैद्धान्तिकमा ३५% नपुगे NG आउँछ!**\nपुरानो प्रणालीमा जस्तो थ्योरी र प्राक्टिकल जोडेर ३५ पुर्याउन मिल्दैन! ७५ पूर्णाङ्कको थ्योरीमा **न्यूनतम २७ अङ्क** (`35%` = 26.25) र ५० पूर्णाङ्कको थ्योरीमा **न्यूनतम १८ अङ्क** ल्याउनैपर्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**How Credit Hours Weight Your GPA:**\nIn SEE, Core Maths/Science/English carry **5 Credit Hours (CH)** while some 4-period subjects carry **4 CH**. Multiply every subject's Grade Point by its Credit Hour before dividing by total Credit Hours!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** यदि एक विद्यार्थीले बराबर Credit Hour (`5` CH प्रत्येक) भएका ४ विषयमा क्रमशः `4.0 (A+)`, `3.6 (A)`, `3.6 (A)` र `3.2 (B+)` Grade Point ल्यायो भने **जम्मा GPA** कति हुन्छ?",
      ),
      step(1, "कुल गुणनफल $= 5(4.0 + 3.6 + 3.6 + 3.2) = 5 \\times 14.4 = 72.0$।"),
      step(2, "कुल Credit Hour $= 20 \\implies \\text{GPA} = \\frac{72.0}{20} = \\mathbf{3.60}$ (`A`)।"),
    ],
    exampleEn: [
      p(
        "**Problem:** A Grade 12 Physics student scores $24/75$ in NEB Theory and $24/25$ in Practical (total $48/100$). What is their official grade?",
      ),
      step(1, "Check the mandatory Theory hurdle: $35\\%$ of $75 = 26.25$ marks."),
      step(
        2,
        "Since $24 < 26.25$, despite $48\\%$ combined total, the official NEB grade is **`NG` (Not Graded)** until cleared in the grade-increment exam.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "नेपालको **लेटर ग्रेडिङ निर्देशिका २०७८** अनुसार एउटा विषयमा **सैद्धान्तिक (Theory)** तर्फ उत्तीर्ण हुन न्यूनतम **कति प्रतिशत (`%`)** अङ्क ल्याउनैपर्छ? (केवल संख्या लेख्नुहोस्)",
        ),
      ],
      en: [
        p(
          "Under Nepal's **CDC Letter Grading Directive 2078**, what is the minimum **percentage (`%`)** required separately in the **Theory (external)** paper to avoid `NG`?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 35,
        tolerance: 0,
        unit: "%",
        explanation: {
          ne: [
            p(
              "लेटर ग्रेडिङ निर्देशिका २०७८ अनुसार सैद्धान्तिक (Theory) मा न्यूनतम **$35\\%$** र प्रयोगात्मकमा न्यूनतम **$40\\%$** अनिवार्य छ।",
            ),
          ],
          en: [
            p("The directive mandates at least **$35\\%$** in Theory and **$40\\%$** in Practical/Internal."),
          ],
        },
      },
    },
  },
];

/**
 * Wave 23 (Part E) — 1 High-Search Bachelor/Career 90-Day Loksewa/NRB/SEE-NEB Revision & Mock Strategy guide.
 */
export const BACHELOR_WAVE23_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "bac-career-core",
    code: "bac-car-t11-nepal-loksewa-banking-study-timetable-syllabus-guide",
    titleNe: "नेपाल परीक्षा रणनीति (९०-दिन मास्टर प्लान): लोकसेवा, NRB बैंकिङ र SEE/NEB/IOE टपर टाइमटेबल",
    titleEn: "Nepal Exam Mastery Plan: 90-Day Study Timetable for Loksewa, NRB Banking & Board Toppers",
    prefix: "Nepal Career Strategy 11 — Loksewa NRB & Entrance Study Timetable",
    lessonNe: [
      p(
        "नेपालका लोकसेवा (खरिदार/नासु/अधिकृत), नेपाल राष्ट्र बैंक (NRB), SEE/NEB वा IOE/CEE परीक्षामा सफल हुनेहरूको साझा रहस्य **धेरै किताब थुपार्नु होइन**, बरु **सिलेबस-केन्द्रित ९०-दिनको चक्र (40-40-20 Rule + Active Recall)** र हरेक हप्ता **टाइम्ड मोडल परीक्षा** दिनु हो!",
      ),
      table(
        ["चरण (Phase)", "समय र लक्ष्य", "दैनिक ३-ब्लक कार्यतालिका"],
        [
          [
            "**दिन १–४५ (Foundation)**",
            "पूर्ण पाठ्यक्रम र आधारभूत अवधारणा",
            "बिहान (२ घण्टा): कठिन/नयाँ विषय; दिउँसो: नोट्स निर्माण; बेलुका: **३० MCQ अभ्यास**",
          ],
          [
            "**दिन ४६–७५ (Practice & Old Questions)**",
            "विगत १० वर्षका प्रश्न र समय व्यवस्थापन",
            "हरेक २ दिनमा एउटा **पूर्ण मोडल परीक्षा (Mock)** + गल्ती डायरी (**Error Log**)",
          ],
          [
            "**दिन ७६–९० (Rapid Revision)**",
            "केवल मुख्य सूत्र, मिति, संविधान धारा र Error Log",
            "नयाँ किताब नछुने; **Spaced Repetition** र निद्रा/स्वास्थ्य सन्तुलन",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Most candidates in Nepal fail competitive or board exams not from lack of effort, but from **passive re-reading** without testing. Replacing passive highlighting with **timed practice, an Error Notebook, and the 3-Phase 90-Day Split** multiplies retention by over $2\\times$.",
      ),
      table(
        ["Time-Boxing Block", "Target Activity", "Why Toppers Swear By It"],
        [
          [
            "**Morning Peak (High Focus)**",
            "New Numerical / Constitutional / IQ concepts",
            "Fresh prefrontal cortex handles analytical problem-solving best",
          ],
          [
            "**Midday Consolidation**",
            "Bilingual flashcards & previous-year question drills",
            "Converts passive concepts into fast retrieval pathways",
          ],
          [
            "**Weekly Mock Simulation**",
            "Strict timer (`-20%` negative-marking check in PSC/IOE/CEE!)",
            "Exposes careless reading traps BEFORE real exam day",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**लोकसेवा र IOE/CEE को नेगेटिभ मार्किङ (`-20%` / `-10%`) नियम:**\nयदि प्रश्नमा ४ विकल्प छन् र २०% नेगेटिभ मार्किङ छ भने, **५०-५०% दोधार** भएको बेला मात्र उत्तर छान्नु गणितीय रूपमा लाभदायक हुन्छ; १ ओटा पनि विकल्प हटाउन नसकेको बेला **खाली छोड्नु नै बुद्धिमानी** हो!",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**The Single Most Important Revision Habit — Your Error Log (`गल्ती पुस्तिका`):**\nWhenever you miss a mock question on Neponix, write only the **1-sentence concept gap** (not the whole chapter). Reviewing just those weak 20% entries recovers 80% of lost marks!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (Negative Marking गणित):** लोकसेवा प्रथम पत्रमा ५० प्रश्न (प्रति प्रश्न २ अङ्क, गलत भए **२०% अर्थात् `0.4` अङ्क घट्ने**) छन्। यदि एक उम्मेदवारले ३५ ओटा ठीक र ५ ओटा गलत गर्यो र १० ओटा छोड्यो भने कुल प्राप्ताङ्क कति?",
      ),
      step(1, "ठीक उत्तरको अङ्क $= 35 \\times 2 = 70$ अङ्क; छोडेका १० प्रश्नको $= 0$।"),
      step(
        2,
        "गलत उत्तरको कटौती $= 5 \\times 0.4 = 2.0$ अङ्क $\\implies$ शुद्ध प्राप्ताङ्क $= 70 - 2 = \\mathbf{68/100}$!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** You are taking a 100-question exam ($+1$ mark right, $-0.20$ mark wrong). You eliminate 2 wrong options, leaving a 50/50 guess. Should you attempt it?",
      ),
      step(1, "Expected value $= 0.5(+1) + 0.5(-0.20) = +0.50 - 0.10 = \\mathbf{+0.40}$ marks."),
      step(
        2,
        "Positive expected value ($+0.40 > 0$) means **eliminating 2 options makes guessing mathematically smart**; purely random 1-in-4 guessing breaks even ($+0.25 - 0.15$) or loses under $25\\%$ penalties.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "लोकसेवा प्रथम पत्रमा **प्रति प्रश्न २ अङ्क** छ र गलत उत्तर दिएमा **२०% (अर्थात् `0.4` अङ्क) नेगेटिभ मार्किङ** काटिन्छ। यदि तपाईंले **४० ओटा प्रश्न ठीक** र **१० ओटा गलत** गर्नुभयो भने शुद्ध प्राप्ताङ्क कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "In a Loksewa First Paper carrying **2 marks per question** with a **20% negative penalty (`0.4` marks deducted per wrong answer)**, if you score **40 correct** and **10 wrong**, what is your net score?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 76,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "ठीक अङ्क $= 40 \\times 2 = 80$; गलत कटौती $= 10 \\times 0.4 = 4$ $\\implies$ शुद्ध प्राप्ताङ्क $= 80 - 4 = \\mathbf{76}$।",
            ),
          ],
          en: [
            p(
              "Gross score $= 40 \\times 2 = 80$; Penalty $= 10 \\times 0.4 = 4$ $\\implies$ Net score $= 80 - 4 = \\mathbf{76}$.",
            ),
          ],
        },
      },
    },
  },
];

export async function seedSeeWave23Topics(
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
    SEE_WAVE23_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedNeb12Wave23Topics(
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
    NEB12_WAVE23_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedEntranceWave23Topics(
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
    ENTRANCE_WAVE23_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedFoundationsWave23Topics(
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
    FOUNDATIONS_WAVE23_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedBachelorWave23Topics(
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
    BACHELOR_WAVE23_TOPICS,
    stats,
    existingTitles,
  );
}

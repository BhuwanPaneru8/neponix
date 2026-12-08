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
 * NEB Class 11 Core Subjects — 12 high-yield bilingual board & entrance topics
 * (Physics, Chemistry, Mathematics, Biology, Computer Science).
 */
export const NEB11_CORE_TOPICS: DigitalTopicSpec[] = [
  // ── Physics (4 units) ──────────────────────────────────────────────────────
  {
    parentCode: "c11-phy-units-vectors",
    code: "c11-phy-t1-dimensional-analysis-vectors",
    titleNe: "आयामी विश्लेषण (Dimensional Analysis) र भेक्टर योग",
    titleEn: "Dimensional Analysis & Triangle/Parallelogram Law of Vectors",
    prefix: "NEB 11 Physics 1: Dimensions & Vectors",
    lessonNe: [
      p(
        "**आयामी सूत्र (Dimensional Formula)** ले $[M^a L^b T^c]$ रूपमा भौतिक राशिको मूल एकाइ देखाउँछ — ऊर्जा र बलाघूर्ण (Torque) दुवैको आयाम $[M L^2 T^{-2}]$ हुन्छ।",
      ),
      diagram(
        {
          kind: "geometry",
          shape: "rightTriangle",
          aLabel: "लम्ब घटक Q sinθ",
          bLabel: "आधार P + Q cosθ",
          cLabel: "परिणामी R",
          angleLabel: "α",
        },
        "सदिश योग र समकोण घटक ज्यामिति",
        "जब θ = 90° हुन्छ तब R = √(P² + Q²) र tan α = Q / P हुन्छ।",
      ),
      m(
        "R = \\sqrt{P^2 + Q^2 + 2PQ\\cos\\theta}, \\qquad \\tan\\alpha = \\frac{Q\\sin\\theta}{P + Q\\cos\\theta}",
      ),
    ],
    lessonEn: [
      p(
        "**Dimensional Homogeneity** verifies physics equations by checking that every additive term shares exact powers $[M^a L^b T^c]$. Vector addition of magnitude $P$ and $Q$ separated by angle $\\theta$ gives resultant $R = \\sqrt{P^2 + Q^2 + 2PQ\\cos\\theta}$.",
      ),
      diagram(
        {
          kind: "geometry",
          shape: "rightTriangle",
          aLabel: "Vertical: Q sinθ",
          bLabel: "Horizontal: P + Q cosθ",
          cLabel: "Resultant R",
          angleLabel: "α",
        },
        "Orthogonal Vector Components & Resultant",
        "When P ⊥ Q (θ = 90°), resultant magnitude simplifies to R = √(P² + Q²).",
      ),
    ],
    noteNe: [
      p(
        "यदि $\\theta = 90^\\circ$ भए $R = \\sqrt{P^2 + Q^2}$, र बराबर सदिश ($P=Q$) बिच $120^\\circ$ कोण भए **$R = P$** नै हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Unit-less quantities ($\\%$, angle in radians, refractive index $\\mu$) carry dimension $[M^0 L^0 T^0]$. Cross product $\\vec{A}\\times\\vec{B} = AB\\sin\\theta\\,\\hat{n}$ gives parallelogram area.",
      ),
    ],
    exampleNe: [
      p("प्रत्येक $5\\text{ N}$ परिमाणका दुई बल बिच $120^\\circ$ कोण भए परिणामी बल $R$ कति हुन्छ ?"),
      step(1, "$R = \\sqrt{5^2 + 5^2 + 2(5)(5)\\cos 120^\\circ} = \\sqrt{25 + 25 - 25} = 5\\text{ N}$।"),
    ],
    exampleEn: [
      p("Find the resultant of two perpendicular vectors $6\\text{ N}$ and $8\\text{ N}$."),
      step(1, "$R = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = 10\\text{ N}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि दुई समकोण ($90^\\circ$) बल $3\\text{ N}$ र $4\\text{ N}$ सँगै कार्यरत छन् भने तिनको परिणामी बल (N मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Two perpendicular forces of $3\\text{ N}$ and $4\\text{ N}$ act at a point. Find their resultant force (in N).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 5,
        tolerance: 0.01,
        unit: "N",
        explanation: {
          ne: [p("$R = \\sqrt{3^2 + 4^2} = 5\\text{ N}$।")],
          en: [p("$R = \\sqrt{3^2 + 4^2} = 5\\text{ N}$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-phy-kinematics",
    code: "c11-phy-t2-projectile-motion-trajectory",
    titleNe: "प्रक्षेपण गति (Projectile Motion), उडान समय र प्रक्षेपण पथ",
    titleEn: "Projectile Motion: Horizontal & Oblique Trajectory Analysis",
    prefix: "NEB 11 Physics 2: Projectile Motion",
    lessonNe: [
      p(
        "गुरुत्वाकर्षण अन्तर्गत क्षितिजसँग $\\theta$ कोणमा $u$ वेगले प्रक्षेपित पिण्डको **तेर्सो वेग $u\\cos\\theta$ स्थिर** र **ठाडो वेग $u\\sin\\theta$** प्रति सेकेन्ड $g$ ले घट्छ — जसले परवलयाकार (Parabolic) पथ दिन्छ:",
      ),
      formulaCard(
        "प्रक्षेपण गतिका मुख्य सूत्रहरू (Projectile Motion)",
        "T = \\frac{2u\\sin\\theta}{g}, \\quad H_{\\max} = \\frac{u^2\\sin^2\\theta}{2g}, \\quad R = \\frac{u^2\\sin 2\\theta}{g}",
        [
          { symbol: "T", meaning: "कुल उडान समय (Time of flight)" },
          { symbol: "H_max", meaning: "अधिकतम उचाइ (vx = u cosθ, vy = 0)" },
          { symbol: "R", meaning: "तेर्सो परास (θ = 45° मा अधिकतम R = u²/g)" },
        ],
        "तेर्सो वेग अचर (u cosθ) र ठाडो गति समान गुरुत्व प्रवेग (-g) अन्तर्गत हल गर्न प्रयोग गर्नुहोस्।",
      ),
      diagram(
        {
          kind: "coordinate",
          xRange: [0, 42],
          yRange: [0, 12],
          curves: [
            {
              label: "Parabolic Path y(x)",
              tone: "primary",
              points: [
                [0, 0],
                [5, 4.38],
                [10, 7.5],
                [15, 9.38],
                [20, 10],
                [25, 9.38],
                [30, 7.5],
                [35, 4.38],
                [40, 0],
              ],
            },
          ],
          points: [
            { x: 0, y: 0, label: "Launch u" },
            { x: 20, y: 10, label: "H_max (vy=0)" },
            { x: 40, y: 0, label: "Range R" },
          ],
        },
        "परवलयाकार प्रक्षेपण पथ (Parabolic Trajectory)",
        "समान वेगमा $\\theta$ र $90^\\circ - \\theta$ कोणले उही तेर्सो परास $R$ दिन्छन्।",
      ),
      quickCheck(
        "अधिकतम तेर्सो परास ($R_{\\max}$) प्राप्त गर्न प्रक्षेपण कोण $\\theta$ कति हुनुपर्छ ?",
        [
          { id: "a", text: "$30^\\circ$" },
          { id: "b", text: "$45^\\circ$" },
          { id: "c", text: "$60^\\circ$" },
          { id: "d", text: "$90^\\circ$" },
        ],
        "b",
        "$R = \\frac{u^2\\sin 2\\theta}{g}$ मा $\\sin 2\\theta = 1 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$ मा $R$ अधिकतम हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Resolve initial speed $u$ into independent **horizontal ($u_x = u\\cos\\theta$, $a_x = 0$)** and **vertical ($u_y = u\\sin\\theta$, $a_y = -g$)** motions to derive the parabolic trajectory, time of flight $T$, max height $H = \\frac{u^2\\sin^2\\theta}{2g}$, and range $R$.",
      ),
      formulaCard(
        "Oblique Projectile Motion Equations",
        "T = \\frac{2u\\sin\\theta}{g}, \\quad H_{\\max} = \\frac{u^2\\sin^2\\theta}{2g}, \\quad R = \\frac{u^2\\sin 2\\theta}{g}",
        [
          { symbol: "u cosθ", meaning: "Constant horizontal velocity component" },
          { symbol: "H_max", meaning: "Peak height where vertical speed vy = 0" },
          { symbol: "R", meaning: "Horizontal range (maximized at θ = 45°)" },
        ],
        "Always treat horizontal motion (ax = 0) and vertical motion (ay = -g) separately.",
      ),
      diagram(
        {
          kind: "coordinate",
          xRange: [0, 42],
          yRange: [0, 12],
          curves: [
            {
              label: "Parabolic Path y(x)",
              tone: "primary",
              points: [
                [0, 0],
                [5, 4.38],
                [10, 7.5],
                [15, 9.38],
                [20, 10],
                [25, 9.38],
                [30, 7.5],
                [35, 4.38],
                [40, 0],
              ],
            },
          ],
          points: [
            { x: 0, y: 0, label: "Launch u" },
            { x: 20, y: 10, label: "Peak H_max" },
            { x: 40, y: 0, label: "Range R" },
          ],
        },
        "Parabolic Projectile Trajectory",
        "Complementary angles θ and 90° - θ yield equal horizontal range R for the same launch speed.",
      ),
      quickCheck(
        "At what projection angle $\\theta$ does a projectile achieve maximum horizontal range $R$ on level ground?",
        [
          { id: "a", text: "$30^\\circ$" },
          { id: "b", text: "$45^\\circ$" },
          { id: "c", text: "$60^\\circ$" },
          { id: "d", text: "$90^\\circ$" },
        ],
        "b",
        "$R = \\frac{u^2\\sin 2\\theta}{g}$ peaks when $\\sin 2\\theta = 1$, i.e. $\\theta = 45^\\circ$.",
      ),
    ],
    noteNe: [
      p(
        "प्रक्षेपण पथको सर्वोच्च बिन्दुमा ठाडो वेग $v_y = 0$ भए पनि कुल वेग **$u\\cos\\theta \\neq 0$** रहन्छ, र प्रवेग सधैँ तलतिर $g$ नै हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "At the highest point of a projectile's arc, velocity is NOT zero ($v = u\\cos\\theta$ horizontally) and acceleration stays $g$ downward!",
      ),
    ],
    exampleNe: [
      p(
        "कुनै ढुङ्गा $20\\text{ m/s}$ वेगमा $30^\\circ$ कोणबाट फ्याँकिएमा अधिकतम उचाइ $H$ निकाल्नुहोस् ($g = 10\\text{ m/s}^2$)।",
      ),
      step(
        1,
        "$H = \\frac{20^2 \\sin^2 30^\\circ}{2 \\times 10} = \\frac{400 \\times 0.25}{20} = 5\\text{ m}$।",
      ),
    ],
    exampleEn: [
      p(
        "A ball is thrown horizontally from a $45\\text{ m}$ tall cliff ($g = 10\\text{ m/s}^2$). How long does it take to hit the ground?",
      ),
      step(
        1,
        "$h = \\frac{1}{2}gt^2 \\implies 45 = 5t^2 \\implies t = 3\\text{ s}$ (independent of horizontal speed!).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "जमिनबाट $30^\\circ$ कोणमा $40\\text{ m/s}$ वेगले प्रक्षेपित बल हावामा रहने कुल उडान समय ($T$, सेकेन्डमा) कति हुन्छ ? ($g = 10\\text{ m/s}^2$)",
        ),
      ],
      en: [
        p(
          "Find the total time of flight $T$ (in seconds) of a projectile fired at $40\\text{ m/s}$ at $30^\\circ$ above ground ($g = 10\\text{ m/s}^2$).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 4,
        tolerance: 0.01,
        unit: "s",
        explanation: {
          ne: [p("$T = \\frac{2u\\sin\\theta}{g} = \\frac{2 \\times 40 \\times 0.5}{10} = 4\\text{ s}$।")],
          en: [p("$T = \\frac{2 \\times 40 \\times \\sin 30^\\circ}{10} = 4\\text{ s}$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-phy-dynamics",
    code: "c11-phy-t3-momentum-conservation-friction",
    titleNe: "संवेग संरक्षण नियम, आवेग र घर्षण कोण (Friction)",
    titleEn: "Conservation of Linear Momentum, Impulse & Limiting Friction",
    prefix: "NEB 11 Physics 3: Momentum & Friction",
    lessonNe: [
      p(
        "बाहिरी बल शून्य हुँदा कुल **रैखिक संवेग $p = mv$** संरक्षित रहन्छ (**$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$**), जस्तै बन्दुकको प्रतिघात (Recoil)। घर्षण बल **अधिकतम स्थिर घर्षण $f_s = \\mu_s R$** हुन्छ जहाँ ढल्किएको समतलमा चिप्लने क्रान्तिक कोण $\\tan\\theta = \\mu_s$।",
      ),
    ],
    lessonEn: [
      p(
        "**Impulse ($J = F\\Delta t = \\Delta p$):** Padded helmets/airbags stretch collision duration $\\Delta t$ to lower impact force $F$. On an inclined plane, static friction balances $mg\\sin\\theta$ up to limiting friction $f_{\\max} = \\mu_s R$ where $\\mu_s = \\tan\\theta_{\\text{repose}}$.",
      ),
    ],
    noteNe: [
      p(
        "प्रत्यास्थ (Elastic) टक्करमा संवेग र गतिज ऊर्जा दुवै संरक्षित हुन्छन्; अप्रत्यास्थ (Inelastic) मा संवेग मात्र संरक्षित हुन्छ (गतिज ऊर्जा ताप/ध्वनिमा खर्च हुन्छ)।",
      ),
    ],
    noteEn: [
      p("Recall Gun Recoil: $m_g v_g + m_b v_b = 0 \\implies v_{\\text{gun}} = -\\frac{m_b v_b}{m_g}$."),
    ],
    exampleNe: [
      p(
        "$4\\text{ kg}$ को राइफलबाट $20\\text{ g}$ ($0.02\\text{ kg}$) गोली $400\\text{ m/s}$ वेगमा निस्कँदा राइफलको पछाडि हट्ने वेग कति हुन्छ ?",
      ),
      step(1, "$V = \\frac{m v}{M} = \\frac{0.02 \\times 400}{4} = 2\\text{ m/s}$ विपरीत दिशामा।"),
    ],
    exampleEn: [
      p(
        "A $5\\text{ kg}$ block rests on a flat rough floor ($\\mu_s = 0.4, g = 10\\text{ m/s}^2$). Find limiting friction.",
      ),
      step(1, "$R = mg = 50\\text{ N} \\implies f_{\\max} = 0.4 \\times 50 = 20\\text{ N}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "$5\\text{ kg}$ पिण्ड भएको बन्दुकबाट $25\\text{ g}$ ($0.025\\text{ kg}$) को गोली $200\\text{ m/s}$ वेगले निस्कँदा बन्दुकको पछाडि धकेलिने वेग ($\\text{m/s}$ मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A $25\\text{ g}$ ($0.025\\text{ kg}$) bullet fires at $200\\text{ m/s}$ from a $5\\text{ kg}$ rifle. Find the rifle's recoil speed (in $\\text{m/s}$).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 1,
        tolerance: 0.01,
        unit: "m/s",
        explanation: {
          ne: [p("$V = \\frac{0.025 \\times 200}{5} = \\frac{5}{5} = 1\\text{ m/s}$।")],
          en: [p("By momentum conservation, $V = \\frac{0.025 \\times 200}{5} = 1\\text{ m/s}$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-phy-heat-optics",
    code: "c11-phy-t4-centripetal-thermal-gauss",
    titleNe: "बैंकिङ कोण, तापीय प्रसारण (α, β, γ) र गाउसको नियम",
    titleEn: "Banked Roads, Thermal Expansion (γ = 3α) & Gauss's Law",
    prefix: "NEB 11 Physics 4: Circular, Thermal & Electrostatics",
    lessonNe: [
      list([
        "**वृत्ताकार गति र बैंकिङ:** अभिकेन्द्री बल $F_c = \\frac{mv^2}{r}$; घर्षण बिना सुरक्षित मोड गति $v = \\sqrt{rg\\tan\\theta}$।",
        "**ठोसको तापीय प्रसारण:** रैखिक ($\\alpha$), क्षेत्रीय ($\\beta = 2\\alpha$), आयतन ($\\gamma = 3\\alpha$) — अनुपात **$\\alpha : \\beta : \\gamma = 1 : 2 : 3$**।",
        "**विद्युत क्षेत्र र गाउस साध्य:** कुल फ्लक्स $\\Phi_E = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$ (बन्द सतहको आकारमा निर्भर हुँदैन)।",
      ]),
    ],
    lessonEn: [
      p(
        "Master three board anchors from NEB Grade 11 Units 4–5: Safe banked speed $\\tan\\theta = \\frac{v^2}{rg}$, expansion coefficients ratio **$\\alpha : \\beta : \\gamma = 1 : 2 : 3$**, and Gauss's Law $\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{inside}}}{\\varepsilon_0}$.",
      ),
    ],
    noteNe: [
      p(
        "घडीको पेन्डुलम तामाको डन्डी गर्मीमा लम्बाइ बढ्दा आवर्तकाल $T = 2\\pi\\sqrt{l/g}$ बढ्ने हुँदा घडी **ढिलो (Loses time)** चल्छ!",
      ),
    ],
    noteEn: [
      p(
        "Because **apparent expansion** of liquid inside glass satisfies $\\gamma_{\\text{real}} = \\gamma_{\\text{apparent}} + \\gamma_{\\text{vessel}}$, use $\\gamma_{\\text{vessel}} = 3\\alpha_{\\text{glass}}$.",
      ),
    ],
    exampleNe: [
      p(
        "यदि कुनै धातुको रैखिक प्रसारण गुणांक $\\alpha = 1.2 \\times 10^{-5}\\text{ /}^\\circ\\text{C}$ भए आयतन गुणांक $\\gamma$ कति हुन्छ ?",
      ),
      step(
        1,
        "$\\gamma = 3\\alpha = 3 \\times 1.2 \\times 10^{-5} = 3.6 \\times 10^{-5}\\text{ /}^\\circ\\text{C}$।",
      ),
    ],
    exampleEn: [
      p(
        "Find the ideal banking angle $\\theta$ for a curve of radius $r = 40\\text{ m}$ at $v = 20\\text{ m/s}$ ($g = 10\\text{ m/s}^2$).",
      ),
      step(
        1,
        "$\\tan\\theta = \\frac{v^2}{rg} = \\frac{400}{40 \\times 10} = 1 \\implies \\theta = 45^\\circ$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एक धातुको रैखिक प्रसारण गुणांक $\\alpha = 12 \\times 10^{-6}\\text{ K}^{-1}$ भए आयतन प्रसारण गुणांक $\\gamma$ को मान ($\\times 10^{-6}\\text{ K}^{-1}$ मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If a metal's linear expansivity $\\alpha = 12 \\times 10^{-6}\\text{ K}^{-1}$, find its cubical expansivity $\\gamma$ (in $10^{-6}\\text{ K}^{-1}$).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 36,
        tolerance: 0.1,
        unit: "x10^-6 K^-1",
        explanation: {
          ne: [p("$\\gamma = 3\\alpha = 3 \\times 12 = 36 \\times 10^{-6}\\text{ K}^{-1}$।")],
          en: [p("$\\gamma = 3\\alpha = 3 \\times 12 = 36$ ($\\times 10^{-6}\\text{ K}^{-1}$).")],
        },
      },
    },
  },

  // ── Chemistry (Units 1–5) ──────────────────────────────────────────────────
  {
    parentCode: "c11-che-stoichiometry",
    code: "c11-che-t1-limiting-reagent-ideal-gas",
    titleNe: "मोल अवधारणा, सिमित प्रतिकारक (Limiting Reagent) र आदर्श ग्यास",
    titleEn: "Limiting Reagent Stoichiometry & Ideal Gas Equation (PV = nRT)",
    prefix: "NEB 11 Chemistry 1: Limiting Reagent & Gases",
    lessonNe: [
      p(
        "कुनै प्रतिक्रियामा पहिले सकिएर उत्पादको मात्रा नियन्त्रण गर्ने प्रतिकारक नै **Limiting Reagent** हो ($\\text{मोल} \\div \\text{गुणांक}$ सबैभन्दा सानो भएको)।",
      ),
      formulaCard(
        "आदर्श ग्यास समीकरण र ग्राहमको विसरण नियम",
        "PV = nRT = \\frac{w}{M}RT, \\qquad \\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}}",
        [
          { symbol: "R (Gas const)", meaning: "0.0821 L·atm/(mol·K) वा 8.314 J/(mol·K)" },
          { symbol: "Limiting Reagent", meaning: "न्यूनतम (उपलब्ध मोल / गुणांक) अनुपात भएको प्रतिकारक" },
        ],
        "तापक्रम T सधैँ केल्भिन (K = °C + 273) मा राखेर मात्र हिसाब गर्नुहोस्।",
      ),
      quickCheck(
        "समान तापक्रम र चापमा हाइड्रोजन ($M=2$) र अक्सिजन ($M=32$) को विसरण दर (Diffusion rate) अनुपात $r_{\\text{H}_2} : r_{\\text{O}_2}$ कति हुन्छ ?",
        [
          { id: "a", text: "$1 : 4$" },
          { id: "b", text: "$4 : 1$" },
          { id: "c", text: "$16 : 1$" },
          { id: "d", text: "$1 : 16$" },
        ],
        "b",
        "ग्राहमको नियमअनुसार $\\frac{r_{\\text{H}_2}}{r_{\\text{O}_2}} = \\sqrt{\\frac{32}{2}} = \\sqrt{16} = 4 : 1$ (हल्का ग्यास ४ गुणा छिटो फैलिन्छ)।",
      ),
    ],
    lessonEn: [
      p(
        "Identify the **Limiting Reagent** by dividing each reactant's available moles by its balanced equation coefficient—whichever ratio is **smallest** finishes first and dictates product yield. For gases, **$PV = nRT$** ($R = 0.0821\\text{ L}\\cdot\\text{atm/mol}\\cdot\\text{K} = 8.314\\text{ J/mol}\\cdot\\text{K}$).",
      ),
      formulaCard(
        "Ideal Gas Law & Graham's Law of Diffusion",
        "PV = nRT = \\frac{w}{M}RT, \\qquad \\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}}",
        [
          { symbol: "T (Kelvin)", meaning: "°C + 273.15 (never use Celsius directly!)" },
          { symbol: "Limiting Reagent", meaning: "Reactant with smallest (moles / stoichiometric coeff)" },
        ],
        "Match R unit to your pressure/volume units (0.0821 for L·atm; 8.314 for m³·Pa).",
      ),
      quickCheck(
        "At identical $T$ and $P$, how many times faster does $\\text{H}_2$ ($M=2$) effuse compared to $\\text{O}_2$ ($M=32$)?",
        [
          { id: "a", text: "$16\\times$ slower" },
          { id: "b", text: "$4\\times$ faster" },
          { id: "c", text: "$16\\times$ faster" },
          { id: "d", text: "Same rate" },
        ],
        "b",
        "$\\sqrt{32 / 2} = \\sqrt{16} = 4\\times$ faster.",
      ),
    ],
    noteNe: [
      p(
        "तापक्रम $T$ सधैँ **केल्भिन ($\\text{K} = ^\\circ\\text{C} + 273$)** मा र $R$ को एकाइ दाब–आयतनको एकाइसँग मिलाएर प्रयोग गर्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Graham's Law of Diffusion: lighter molecules ($H_2, He, CH_4$) diffuse faster inversely as $\\sqrt{M}$.",
      ),
    ],
    exampleNe: [
      p(
        "$2\\text{ H}_2 + \\text{O}_2 \\to 2\\text{ H}_2\\text{O}$ मा ३ मोल $\\text{H}_2$ र २ मोल $\\text{O}_2$ मिसाउँदा Limiting reagent र बन्ने पानी निकाल्नुहोस्।",
      ),
      step(
        1,
        "अनुपात: $\\text{H}_2 = 3/2 = 1.5$ (सानो!), $\\text{O}_2 = 2/1 = 2$ $\\implies$ **$\\text{H}_2$ Limiting reagent** हो।",
      ),
      step(
        2,
        "३ मोल $\\text{H}_2$ ले ३ मोल ($54\\text{ g}$) पानी दिन्छ (र $0.5$ मोल $\\text{O}_2$ बाँकी रहन्छ)।",
      ),
    ],
    exampleEn: [
      p("Compare diffusion rates of $\\text{H}_2$ ($M=2$) vs $\\text{O}_2$ ($M=32$) at equal $T, P$."),
      step(
        1,
        "$\\frac{r_{\\text{H}_2}}{r_{\\text{O}_2}} = \\sqrt{\\frac{32}{2}} = \\sqrt{16} = 4\\times$ faster.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "$\\text{N}_2 + 3\\text{H}_2 \\to 2\\text{NH}_3$ मा $2$ मोल $\\text{N}_2$ र $3$ मोल $\\text{H}_2$ बाट अधिकतम कति मोल $\\text{NH}_3$ ग्यास बन्छ ?",
        ),
      ],
      en: [
        p(
          "For $\\text{N}_2 + 3\\text{H}_2 \\to 2\\text{NH}_3$, reacting $2\\text{ mol}$ $\\text{N}_2$ with $3\\text{ mol}$ $\\text{H}_2$ yields how many moles of $\\text{NH}_3$?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 2,
        tolerance: 0.01,
        unit: "mol",
        explanation: {
          ne: [
            p(
              "$\\text{H}_2$ को अनुपात $3/3 = 1 < 2/1$ भएकाले $\\text{H}_2$ Limiting छ र $2$ मोल $\\text{NH}_3$ बन्छ।",
            ),
          ],
          en: [
            p("$\\text{H}_2$ is limiting ($3/3=1 < 2/1$); 3 mol $\\text{H}_2$ gives 2 mol $\\text{NH}_3$."),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-che-atomic-bonding",
    code: "c11-che-t2-quantum-numbers-pauli-hund-vsepr",
    titleNe: "क्वान्टम संख्या (n, l, m, s), पाउली/हुन्ड नियम र VSEPR आकृति",
    titleEn: "Quantum Numbers, Aufbau/Pauli/Hund Rules & VSEPR Geometry",
    prefix: "NEB 11 Chemistry 2: Quantum & VSEPR",
    lessonNe: [
      p(
        "परमाणुमा इलेक्ट्रोनको ठ्याक्कै ठेगाना ४ क्वान्टम संख्याले दिन्छ: **मुख्य ($n$: कक्ष)**, **एजिमुथल ($l = 0..n-1$: $s,p,d,f$ उपकक्ष)**, **चुम्बकीय ($m = -l..+l$: कक्षक)**, र **स्पिन ($s = \\pm\\frac{1}{2}$)**।",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "e-",
          bars: [
            { label: "s (l=0, 1 orb)", value: 2, tone: "neutral" },
            { label: "p (l=1, 3 orb)", value: 6, tone: "primary" },
            { label: "d (l=2, 5 orb)", value: 10, tone: "warning" },
            { label: "f (l=3, 7 orb)", value: 14, tone: "success" },
          ],
        },
        "उपकक्ष इलेक्ट्रोन क्षमता: 2(2l + 1)",
        "प्रत्येक कक्षकमा विपरीत स्पिनका अधिकतम २ इलेक्ट्रोन अटाउँछन् (Pauli Exclusion)।",
      ),
      list([
        "**पाउली अपवर्जन (Pauli Exclusion):** एकै परमाणुमा दुई इलेक्ट्रोनको चारै क्वान्टम संख्या बराबर हुँदैन (कक्षकमा विपरीत स्पिनका अधिकतम २ इलेक्ट्रोन)।",
        "**हुन्ड नियम:** समान ऊर्जा ($p, d, f$) कक्षकमा जोडी बन्नुअघि पहिले एक–एक समान स्पिनमा भरिन्छ।",
        "**अपवाद विन्यास:** $Cr\\,(Z=24): [Ar]\\,3d^5 4s^1$ र $Cu\\,(Z=29): [Ar]\\,3d^{10} 4s^1$ (अर्ध–भरिएको र पूर्ण–भरिएको कक्षक अतिरिक्त स्थिरता)।",
      ]),
    ],
    lessonEn: [
      p(
        "**$(n+l)$ Aufbau rule** fills lower energy orbitals first ($4s$: $4+0=4 < 3d$: $3+2=5$). Memorise half/full-filled exceptions **$Cr\\,(3d^5 4s^1)$** and **$Cu\\,(3d^{10} 4s^1)$**, plus VSEPR shapes: $BF_3$ (Trigonal planar $120^\\circ$), $CH_4$ (Tetrahedral $109.5^\\circ$), $NH_3$ (Pyramidal $107^\\circ$), $H_2O$ (Bent $104.5^\\circ$).",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "e-",
          bars: [
            { label: "s (l=0, 1 orb)", value: 2, tone: "neutral" },
            { label: "p (l=1, 3 orb)", value: 6, tone: "primary" },
            { label: "d (l=2, 5 orb)", value: 10, tone: "warning" },
            { label: "f (l=3, 7 orb)", value: 14, tone: "success" },
          ],
        },
        "Subshell Electron Capacity Chart: 2(2l + 1)",
        "Shell n holds at most n² orbitals and 2n² total electrons.",
      ),
    ],
    noteNe: [
      p("$n=2, l=1$ ($2p$ उपकक्ष) मा कति कक्षक हुन्छन्? $m = -1, 0, +1$ गरी **$3$ कक्षक (अधिकतम ६ इलेक्ट्रोन)**!"),
    ],
    noteEn: [p("Maximum electrons in shell $n$ is $2n^2$; maximum orbitals in shell $n$ is $n^2$.")],
    exampleNe: [
      p("$3d$ कक्षकको अन्तिम इलेक्ट्रोनका लागि $n$ र $l$ का मान के हुन् ?"),
      step(1, "अगाडिको अंक $3 \\implies n = 3$; उपकक्ष $d \\implies l = 2$ ($s=0, p=1, d=2, f=3$)।"),
    ],
    exampleEn: [
      p(
        "Explain why $H_2O$ ($104.5^\\circ$) has a smaller bond angle than $NH_3$ ($107^\\circ$) despite both having $sp^3$ central atoms.",
      ),
      step(
        1,
        "$H_2O$ has **2 lone pairs** on Oxygen ($lp-lp > lp-bp > bp-bp$ repulsion), compressing the O–H bonds more tightly than Nitrogen's single lone pair in $NH_3$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "नाइट्रोजन परमाणु ($Z = 7$: $1s^2 2s^2 2p^3$) को बाहिरी $2p$ उपकक्षमा हुन्ड नियमअनुसार कति ओटा अयुग्मित (Unpaired) इलेक्ट्रोन रहन्छन् ?",
        ),
      ],
      en: [
        p(
          "By Hund's rule, how many unpaired electrons exist in the $2p^3$ subshell of a ground-state Nitrogen atom ($Z = 7$)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 3,
        tolerance: 0,
        explanation: {
          ne: [p("तीनओटा $2p$ कक्षक ($p_x, p_y, p_z$) मा एक–एक गरी जम्मा ३ अयुग्मित इलेक्ट्रोन रहन्छन्।")],
          en: [
            p(
              "Each of the three degenerate $2p$ orbitals gets one parallel electron $\\implies 3$ unpaired electrons.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-che-periodic-redox",
    code: "c11-che-t3-redox-oxidation-number-lechatelier",
    titleNe: "अक्सिडेशन संख्या, रेडक्स सन्तुलन र ले–शातेलियर सिद्धान्त",
    titleEn: "Oxidation Numbers, Redox Balancing & Le Chatelier's Principle",
    prefix: "NEB 11 Chemistry 3: Redox & Equilibrium",
    lessonNe: [
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "चाप (Pressure ↑)", detail: "कम ग्यास मोल भएको तर्फ सर्छ", tone: "primary" },
            { label: "तापक्रम (Temp ↑)", detail: "तापशोषी (Endothermic, ΔH>0) तर्फ", tone: "warning" },
            { label: "प्रतिकारक ↑", detail: "उत्पाद (अगाडि / Forward) तर्फ", tone: "success" },
            { label: "उत्प्रेरक (Catalyst)", detail: "साम्यावस्था छिटो ल्याउँछ, दिशा बदल्दैन", tone: "neutral" },
          ],
        },
        "ले–शातेलियर सिद्धान्त: साम्यावस्था विचलन प्रतिक्रिया",
        "प्रणालीले सधैँ बाह्य परिवर्तनको असर घटाउने विपरीत दिशामा सन्तुलन सार्दछ।",
      ),
      list([
        "**रेडक्स (Redox):** इलेक्ट्रोन गुमाउनु / अक्सिडेशन संख्या बढ्नु = **Oxidation (Reducing agent)**; इलेक्ट्रोन लिनु / अक्सिडेशन संख्या घट्नु = **Reduction (Oxidising agent)**।",
        "**ले–शातेलियर सिद्धान्त:** साम्यावस्थामा ताप, चाप वा साद्रता बदल्दा प्रणाली त्यो परिवर्तन **विपरीत** दिशामा सरेर सन्तुलन कायम गर्छ ($N_2 + 3H_2 \\rightleftharpoons 2NH_3,\\; \\Delta H < 0$ मा उच्च चाप र मध्यम न्यून ताप अनुकूल!)।",
      ]),
      quickCheck(
        "प्रतिक्रिया $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ (बायाँ ४ मोल $\\to$ दायाँ २ मोल) मा **चाप बढाउँदा** साम्यावस्था कतातिर सर्छ ?",
        [
          { id: "a", text: "पछाडि (बायाँ — अमोनिया घट्छ)" },
          { id: "b", text: "अगाडि (दायाँ — बढी अमोनिया बन्छ)" },
          { id: "c", text: "कुनै असर पर्दैन" },
          { id: "d", text: "प्रतिक्रिया रोकिन्छ" },
        ],
        "b",
        "चाप बढाउँदा ग्यास मोल सङ्ख्या कम ($4 \\to 2$ मोल) हुने **अगाडि (Forward)** दिशातर्फ साम्यावस्था सर्दछ।",
      ),
    ],
    lessonEn: [
      p(
        "**OIL RIG:** Oxidation Is Loss of $e^-$ (Ox. No. increases); Reduction Is Gain of $e^-$ (Ox. No. drops). In reversible equilibrium, **Le Chatelier's Principle** shifts reaction to counter imposed stress (higher pressure favours **fewer gas moles**).",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Pressure ↑", detail: "Shifts toward FEWER gas moles", tone: "primary" },
            { label: "Temperature ↑", detail: "Favours ENDOTHERMIC direction (ΔH > 0)", tone: "warning" },
            { label: "Add Reactant", detail: "Drives FORWARD toward products", tone: "success" },
            { label: "Catalyst Added", detail: "Equilibrium reached faster; zero shift", tone: "neutral" },
          ],
        },
        "Le Chatelier's Principle Stress-Response Guide",
        "An equilibrium system shifts selectively to counteract any imposed change.",
      ),
      quickCheck(
        "For $\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$ (1 mol gas → 2 mol gas), how does **increasing pressure** shift equilibrium?",
        [
          { id: "a", text: "Forward (right)" },
          { id: "b", text: "Backward (left, toward fewer gas moles)" },
          { id: "c", text: "No shift" },
          { id: "d", text: "Doubles Keq" },
        ],
        "b",
        "Higher pressure favours the side with **fewer gas moles** (left side: 1 mol < 2 mol).",
      ),
    ],
    noteNe: [
      p(
        "अक्सिजनको सामान्य अक्सिडेशन संख्या **$-2$**, तर पेरोक्साइड ($H_2O_2$) मा **$-1$** र $OF_2$ मा **$+2$** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Remember special Oxidation states: $\\text{KMnO}_4$ ($Mn = +7$), $\\text{K}_2\\text{Cr}_2\\text{O}_7$ ($Cr = +6$).",
      ),
    ],
    exampleNe: [
      p("$\\text{KMnO}_4$ मा म्याङ्गानिज ($\\text{Mn}$) को अक्सिडेशन संख्या निकाल्नुहोस्।"),
      step(1, "$(+1) + x + 4(-2) = 0 \\implies x - 7 = 0 \\implies x = +7$।"),
    ],
    exampleEn: [
      p(
        "How does raising pressure affect $\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$?",
      ),
      step(
        1,
        "Left has 1 gas mole, Right has 2 gas moles $\\implies$ raising pressure shifts equilibrium **backward (left)**.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "पोटासियम डाइक्रोमेट ($\\text{K}_2\\text{Cr}_2\\text{O}_7$) मा क्रोमियम ($\\text{Cr}$) को अक्सिडेशन संख्या कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Calculate the oxidation number of Chromium ($\\text{Cr}$) in potassium dichromate ($\\text{K}_2\\text{Cr}_2\\text{O}_7$).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 6,
        tolerance: 0,
        explanation: {
          ne: [p("$2(+1) + 2x + 7(-2) = 0 \\implies 2x = 12 \\implies x = +6$।")],
          en: [p("$2(+1) + 2x + 7(-2) = 0 \\implies 2x = 12 \\implies +6$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-che-organic",
    code: "c11-che-t4-iupac-isomerism-markovnikov",
    titleNe: "अर्ग्यानिक IUPAC नामकरण, आइसोमेरिज्म र मार्कोभनिकोभ नियम",
    titleEn: "IUPAC Nomenclature, Structural Isomerism & Markovnikov's Rule",
    prefix: "NEB 11 Chemistry 4: Organic IUPAC & Isomerism",
    lessonNe: [
      list([
        "**IUPAC प्राथमिकता क्रम:** मुख्य श्रृंखलामा प्रमुख क्रियात्मक समूह (*$-COOH > -CHO > >C=O > -OH$*) पट्टिबाट न्यूनतम अंक दिई नामकरण गर्ने।",
        "**आइसोमेरिज्म:** एउटै अणुसूत्र तर फरक संरचना (**Chain, Position, Functional**: जस्तै $\\text{C}_2\\text{H}_6\\text{O}$ ले Ethanol र Methoxymethane दिन्छ)।",
        "**मार्कोभनिकोभ नियम:** असमान अल्किनमा $HX$ जोड्दा धनात्मक $H^+$ **बढी हाइड्रोजन भएको** दोहोरो बन्धन कार्बनमा जोडिन्छ (**Anti-Markovnikov** पेरोक्साइडको उपस्थितिमा $HBr$ सँग मात्र!)।",
      ]),
    ],
    lessonEn: [
      p(
        "**Markovnikov Addition:** When $\\text{HBr}$ adds across unsymmetrical propene ($\\text{CH}_3\\text{CH}=\\text{CH}_2$), $\\text{Br}^-$ bonds to the more substituted carbon giving **2-bromopropane** as major product; adding organic **peroxide** with $\\text{HBr}$ flips to **1-bromopropane** (Kharasch peroxide effect).",
      ),
    ],
    noteNe: [
      p(
        "**ओजोनोलाइसिस (Ozonolysis):** अल्किनको दोहोरो बन्धन $C=C$ काटेर दुईओटा $=O$ जोडिँदा एल्डिहाइड वा किटोन पत्ता लगाउने अचुक परीक्षण हो!",
      ),
    ],
    noteEn: [
      p(
        "Functional isomers: Alcohols ($\\text{R-OH}$) isomerise with Ethers ($\\text{R-O-R}'$); Aldehydes isomerise with Ketones ($C_nH_{2n}O$, $n\\ge 3$).",
      ),
    ],
    exampleNe: [
      p(
        "प्रोपिन ($\\text{CH}_3-\\text{CH}=\\text{CH}_2$) मा पेरोक्साइड बिना $\\text{HBr}$ जोड्दा मुख्य उत्पाद के बन्छ ?",
      ),
      step(
        1,
        "मार्कोभनिकोभ नियमअनुसार $\\text{Br}^-$ कम हाइड्रोजन भएको बिचको कार्बनमा जोडिई **2-Bromopropane** बन्छ।",
      ),
    ],
    exampleEn: [
      p("Identify the IUPAC name of $\\text{CH}_3-\\text{CH}(\\text{OH})-\\text{CH}_2-\\text{CH}_3$."),
      step(1, "4-carbon chain numbered from closer end to $-\\text{OH}$ gives **Butan-2-ol**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "प्रोपिन ($\\text{CH}_3-\\text{CH}=\\text{CH}_2$) सँग साधारण अवस्थामा (पेरोक्साइड बिना) $\\text{HBr}$ को प्रतिक्रिया हुँदा मुख्य उत्पाद के बन्छ ?",
        ),
      ],
      en: [p("Addition of HBr to propene in the absence of peroxides yields which major product?")],
      options: [
        opt("a", "1-Bromopropane", "1-Bromopropane"),
        opt("b", "2-Bromopropane", "2-Bromopropane"),
        opt("c", "1,2-Dibromopropane", "1,2-Dibromopropane"),
        opt("d", "Propane", "Propane"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "1-Bromopropane पेरोक्साइड (Anti-Markovnikov) उपस्थितिमा मात्र मुख्य बन्छ।",
            en: "1-Bromopropane is major only with peroxides.",
          },
          c: {
            ne: "यहाँ ब्रोमिन ($\\text{Br}_2$) होइन $\\text{HBr}$ जोडिएको हो।",
            en: "That requires $\\text{Br}_2$, not $\\text{HBr}$.",
          },
          d: { ne: "यसमा हाइड्रोजन मात्र थपिएको छैन।", en: "Bromine also adds to the chain." },
        }),
        explanation: {
          ne: [
            p(
              "मार्कोभनिकोभ नियमअनुसार $H^+$ अन्तिम $\\text{CH}_2$ मा र $\\text{Br}^-$ बिचको कार्बनमा जोडिई **2-Bromopropane** बनाउँछ।",
            ),
          ],
          en: [
            p(
              "By Markovnikov's rule (via more stable $2^\\circ$ carbocation), **2-Bromopropane** predominates.",
            ),
          ],
        },
      },
    },
  },

  // ── Mathematics (Algebra & Calculus) ───────────────────────────────────────
  {
    parentCode: "c11-mat-algebra",
    code: "c11-mat-t1-complex-numbers-quadratic-roots",
    titleNe: "सम्पूर्ण संख्या (Complex Numbers) र वर्ग समीकरणका मूल सम्बन्ध",
    titleEn: "Complex Numbers (i, Modulus/Argument) & Sum/Product of Roots",
    prefix: "NEB 11 Maths 1: Complex Numbers & Roots",
    lessonNe: [
      p(
        "काल्पनिक एकाइ **$i = \\sqrt{-1}$ ($i^2 = -1, i^4 = 1$)** भएको संख्या $z = a + ib$ को मापाङ्क $|z| = \\sqrt{a^2 + b^2}$ र संयुग्मी $\\bar{z} = a - ib$ हुन्छ।",
      ),
      formulaCard(
        "विवेचक र वर्ग समीकरणका मूल सम्बन्ध",
        "\\Delta = b^2 - 4ac, \\qquad \\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}",
        [
          { symbol: "Δ > 0", meaning: "दुई असमान वास्तविक मूल" },
          { symbol: "Δ = 0", meaning: "दुई बराबर वास्तविक मूल" },
          { symbol: "Δ < 0", meaning: "संयुग्मी काल्पनिक मूल p ± iq" },
        ],
        "मूलको योगफल/गुणनफल वा संयुग्मी काल्पनिक मूल पत्ता लगाउन प्रयोग गर्नुहोस्।",
      ),
      explorer(
        "quadratic",
        "अन्तरक्रियात्मक परवलय र मूल अन्वेषक (ax² + bx + c)",
        "$a, b, c$ परिवर्तन गरी परवलयले $x$-अक्ष कहिले काट्छ (वास्तविक बनाम काल्पनिक मूल) हेर्नुहोस्।",
      ),
      quickCheck(
        "यदि वर्ग समीकरण $x^2 - 6x + 13 = 0$ को एउटा मूल $3 + 2i$ भए अर्को मूल कुन हो ?",
        [
          { id: "a", text: "$3 - 2i$" },
          { id: "b", text: "$-3 + 2i$" },
          { id: "c", text: "$-3 - 2i$" },
          { id: "d", text: "$2 + 3i$" },
        ],
        "a",
        "वास्तविक गुणांक भएका समीकरणका काल्पनिक मूलहरू सधैँ संयुग्मी जोडी ($p \\pm iq$) मा आउँछन्, अतः अर्को मूल $3 - 2i$ हो।",
      ),
    ],
    lessonEn: [
      p(
        "Simplify powers of $i$ by reducing exponent mod $4$ ($i^{4k} = 1$). Every complex fraction $\\frac{z_1}{z_2}$ rationalises cleanly by multiplying top & bottom by conjugate $\\bar{z}_2$. For quadratic $ax^2 + bx + c = 0$: $\\alpha + \\beta = -\\frac{b}{a},\\; \\alpha\\beta = \\frac{c}{a}$, and new equation $= x^2 - (S)x + P = 0$.",
      ),
      formulaCard(
        "Discriminant, Complex Roots & Vieta Relations",
        "\\Delta = b^2 - 4ac, \\qquad \\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}",
        [
          { symbol: "Δ < 0", meaning: "Complex conjugate pair p ± iq (when a, b, c ∈ ℝ)" },
          { symbol: "|z|", meaning: "Modulus √(a² + b²) of z = a + ib" },
        ],
        "Construct new quadratic equations via x² - (sum)x + (product) = 0.",
      ),
      explorer(
        "quadratic",
        "Interactive Quadratic Parabola & Roots Explorer",
        "Vary a, b, c to observe how the vertex and discriminant Δ shift real vs complex roots.",
      ),
      quickCheck(
        "If one root of the real-coefficient quadratic $x^2 - 6x + 13 = 0$ is $3 + 2i$, what is the other root?",
        [
          { id: "a", text: "$3 - 2i$" },
          { id: "b", text: "$-3 + 2i$" },
          { id: "c", text: "$-3 - 2i$" },
          { id: "d", text: "$2 + 3i$" },
        ],
        "a",
        "Complex roots of polynomials with real coefficients always occur in conjugate pairs: $3 \\pm 2i$.",
      ),
    ],
    noteNe: [
      p(
        "$\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$ रूपान्तरण बोर्ड परीक्षामा अत्यन्त उपयोगी हुन्छ।",
      ),
    ],
    noteEn: [p("Cube roots of unity satisfy $1 + \\omega + \\omega^2 = 0$ and $\\omega^3 = 1$.")],
    exampleNe: [
      p("यदि $z = 3 + 4i$ भए मापाङ्क $|z|$ र $i^{25}$ को मान निकाल्नुहोस्।"),
      step(1, "$|z| = \\sqrt{3^2 + 4^2} = 5$।"),
      step(2, "$25 = 4(6) + 1 \\implies i^{25} = (i^4)^6 \\cdot i^1 = i$।"),
    ],
    exampleEn: [
      p("If $\\alpha, \\beta$ are roots of $2x^2 - 8x + 6 = 0$, compute $\\alpha^2 + \\beta^2$."),
      step(
        1,
        "$\\alpha + \\beta = 4$, $\\alpha\\beta = 3 \\implies \\alpha^2 + \\beta^2 = 4^2 - 2(3) = 10$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("सम्पूर्ण संख्या $z = 5 - 12i$ को मापाङ्क (Modulus $|z|$) कति हुन्छ ?")],
      en: [p("Calculate the modulus $|z|$ of complex number $z = 5 - 12i$.")],
      answer: {
        type: "numeric",
        value: 13,
        tolerance: 0.01,
        explanation: {
          ne: [p("$|z| = \\sqrt{5^2 + (-12)^2} = \\sqrt{25 + 144} = 13$।")],
          en: [p("$\\sqrt{5^2 + (-12)^2} = 13$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-mat-calculus",
    code: "c11-mat-t2-derivatives-power-chain-rule",
    titleNe: "डेरिभेटिभ (Derivatives): प्रथम सिद्धान्त, गुणन र Chain Rule",
    titleEn: "Derivatives: Power Rule, Product/Quotient & Chain Rule",
    prefix: "NEB 11 Maths 2: Differential Calculus",
    lessonNe: [
      p("वक्र रेखाको कुनै बिन्दुमा स्पर्शरेखाको झुकाव (**Slope of tangent**) नै डेरिभेटिभ $\\frac{dy}{dx}$ हो:"),
      formulaCard(
        "डेरिभेटिभका आधारभूत नियमहरू (Power, Product, Quotient, Chain)",
        "\\frac{d}{dx}(x^n) = nx^{n-1}, \\quad (uv)' = u'v + uv', \\quad \\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}",
        [
          { symbol: "Chain Rule", meaning: "[f(g(x))]' = f'(g(x)) · g'(x)" },
          { symbol: "dy/dx = 0", meaning: "स्थिर बिन्दु (Local Max / Min वा Inflection)" },
        ],
        "संयुक्त फलनको डेरिभेटिभ निकाल्दा बाहिरबाट भित्रतिर (Outside → Inside) क्रमशः अवकलन गर्नुहोस्।",
      ),
      p("र संयुक्त फलन $f(g(x))$ का लागि **Chain Rule:** $\\frac{d}{dx}[f(g(x))] = f'(g(x)) \\cdot g'(x)$।"),
      quickCheck(
        "यदि $y = \\sin(3x)$ छ भने $\\frac{dy}{dx}$ कति हुन्छ ?",
        [
          { id: "a", text: "$\\cos(3x)$" },
          { id: "b", text: "$3\\cos(3x)$" },
          { id: "c", text: "$-3\\cos(3x)$" },
          { id: "d", text: "$3\\sin(3x)$" },
        ],
        "b",
        "Chain rule अनुसार $\\frac{d}{dx}[\\sin(3x)] = \\cos(3x) \\cdot \\frac{d}{dx}(3x) = 3\\cos(3x)$।",
      ),
    ],
    lessonEn: [
      formulaCard(
        "Differential Calculus Rules",
        "\\frac{d}{dx}(x^n) = nx^{n-1}, \\quad (uv)' = u'v + uv', \\quad \\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}",
        [
          { symbol: "Chain Rule", meaning: "d/dx [f(g(x))] = f'(g(x)) · g'(x)" },
          { symbol: "Stationary Point", meaning: "Points where f'(x) = 0" },
        ],
        "Always multiply by the derivative of the inner function when applying Chain Rule.",
      ),
      table(
        ["Function $f(x)$", "Derivative $f'(x)$"],
        [
          ["$x^n$ / constant $c$", "$n x^{n-1}$ / $0$"],
          ["$\\sin x$ / $\\cos x$ / $\\tan x$", "$\\cos x$ / $-\\sin x$ / $\\sec^2 x$"],
          ["$e^{ax}$ / $\\ln x$", "$a e^{ax}$ / $\\frac{1}{x}$"],
        ],
        "Core Class 11 Derivatives",
      ),
      quickCheck(
        "Compute $\\frac{d}{dx}[\\sin(3x)]$.",
        [
          { id: "a", text: "$\\cos(3x)$" },
          { id: "b", text: "$3\\cos(3x)$" },
          { id: "c", text: "$-3\\cos(3x)$" },
          { id: "d", text: "$3\\sin(3x)$" },
        ],
        "b",
        "Chain rule gives $\\cos(3x) \\cdot 3 = 3\\cos(3x)$.",
      ),
    ],
    noteNe: [
      p(
        "चरम मान (**Local Maximum / Minimum**) र स्थिर बिन्दु (Stationary point) मा सधैँ **$\\frac{dy}{dx} = 0$** हुन्छ।",
      ),
    ],
    noteEn: [p("Don't forget the negative sign inside Quotient Rule numerator: $\\frac{v u' - u v'}{v^2}$!")],
    exampleNe: [
      p("यदि $y = (3x + 2)^4$ छ भने $x = 0$ मा $\\frac{dy}{dx}$ निकाल्नुहोस्।"),
      step(1, "Chain rule: $\\frac{dy}{dx} = 4(3x + 2)^3 \\cdot 3 = 12(3x + 2)^3$।"),
      step(2, "$x = 0$ राख्दा $= 12(2)^3 = 96$।"),
    ],
    exampleEn: [
      p("Differentiate $y = x^3 + 5x^2 - 7x + 9$ and evaluate $y'(1)$."),
      step(1, "$y'(x) = 3x^2 + 10x - 7 \\implies y'(1) = 3 + 10 - 7 = 6$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("यदि $f(x) = x^3 + 2x^2 - 5x + 1$ छ भने $x = 2$ मा डेरिभेटिभ $f'(2)$ को मान कति हुन्छ ?")],
      en: [p("If $f(x) = x^3 + 2x^2 - 5x + 1$, evaluate $f'(2)$.")],
      answer: {
        type: "numeric",
        value: 15,
        tolerance: 0,
        explanation: {
          ne: [p("$f'(x) = 3x^2 + 4x - 5 \\implies f'(2) = 12 + 8 - 5 = 15$।")],
          en: [p("$f'(x) = 3x^2 + 4x - 5 \\implies f'(2) = 3(4) + 4(2) - 5 = 15$.")],
        },
      },
    },
  },

  // ── Biology (Botany) & Computer Science (Logic) ────────────────────────────
  {
    parentCode: "c11-bio-botany",
    code: "c11-bio-t1-prokaryotic-eukaryotic-biomolecules",
    titleNe: "प्रोक्यारियोटिक र युक्यारियोटिक कोष तथा जैविक अणु (Biomolecules)",
    titleEn: "Prokaryotes vs Eukaryotes & Structure of Biomolecules",
    prefix: "NEB 11 Biology: Cells & Biomolecules",
    lessonNe: [
      p(
        "**प्रोक्यारियोटिक (ब्याक्टेरिया):** न्युक्लियर झिल्ली र झिल्लीयुक्त कोषाङ्ग नहुने (**70S** राइबोसोम); **युक्यारियोटिक:** स्पष्ट न्युक्लियस, माइटोकोन्ड्रिया/क्लोरोप्लास्ट र **80S** राइबोसोम। प्रमुख जैविक अणुहरू: कार्बोहाइड्रेट (ऊर्जा), प्रोटिन (**Peptide bond** — अमीनो एसिड शृङ्खला), लिपिड (Ester bond), न्युक्लिक अम्ल (**Phosphodiester bond**)।",
      ),
      diagram(
        {
          kind: "venn2",
          universalLabel: "जीव कोष (All Cells)",
          aLabel: "Prokaryote",
          bLabel: "Eukaryote",
          onlyA: "Nucleoid, 70S",
          both: "DNA, Membrane",
          onlyB: "Nucleus, Mito, 80S",
        },
        "प्रोक्यारियोट र युक्यारियोट कोषीय भेन चित्र",
        "दुवैमा आनुवंशिक पदार्थ DNA, कोषझिल्ली र राइबोसोम हुन्छन्।",
      ),
    ],
    lessonEn: [
      p(
        "Compare **Prokaryotic cells** (circular naked DNA nucleoid, 70S ribosomes, peptidoglycan wall) with **Eukaryotic cells** (membrane-bound nucleus, 80S ribosomes, mitochondria/ER). Biomolecule linkages: Glycosidic (carbohydrates), Peptide (proteins), Ester (lipids), Phosphodiester (DNA/RNA).",
      ),
      diagram(
        {
          kind: "venn2",
          universalLabel: "All Living Cells",
          aLabel: "Prokaryote",
          bLabel: "Eukaryote",
          onlyA: "Nucleoid, 70S",
          both: "DNA, Ribosomes",
          onlyB: "Nucleus, 80S, ER",
        },
        "Prokaryotic vs Eukaryotic Cell Comparison",
        "Tap regions to highlight unique vs shared structural cell traits.",
      ),
    ],
    noteNe: [
      p(
        "वनस्पतिको कोष भित्ता **सेलुलोज**, ढुसी (Fungi) को **काइटिन (Chitin)**, र ब्याक्टेरियाको **पेप्टिडोग्लाइकन** बाट बनेको हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Watson–Crick B-DNA has pitch $3.4\\text{ nm}$ ($34\\text{ \\AA}$) per $10$ base pairs, and obeys **Chargaff's rule**: $A = T$ (2 H-bonds), $G \\equiv C$ (3 H-bonds).",
      ),
    ],
    exampleNe: [
      p("कुनै DNA खण्डमा $30\\%$ एडिनिन ($A$) छ भने ग्वानिन ($G$) र साइटोसिन ($C$) को प्रतिशत कति हुन्छ ?"),
      step(1, "चारगाफ नियमअनुसार $T = A = 30\\% \\implies A + T = 60\\%$।"),
      step(2, "बाँकी $G + C = 40\\%$, बराबर हुने हुँदा **$G = 20\\%,\\; C = 20\\%$**।"),
    ],
    exampleEn: [
      p("List the monomer unit and bond connecting monomers in Cellulose and Starch."),
      step(
        1,
        "Monomer = $\\alpha$-glucose (Starch) / $\\beta$-glucose (Cellulose); connected by **Glycosidic bonds**.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "चारगाफको नियमअनुसार यदि एक दोहोरो–तन्तु DNA अणुमा **एडिनिन ($A$) $22\\%$** छ भने **साइटोसिन ($C$)** को प्रतिशत कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "By Chargaff's rule, if a double-stranded DNA sample contains $22\\%$ Adenine ($A$), what is the percentage of Cytosine ($C$)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 28,
        tolerance: 0.1,
        unit: "%",
        explanation: {
          ne: [p("$A = T = 22\\% \\implies A+T = 44\\% \\implies G+C = 56\\% \\implies C = 28\\%$।")],
          en: [p("$A+T = 44\\%$, so $G+C = 56\\%$ and $C = 28\\%$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-comp-system-logic",
    code: "c11-comp-t1-boolean-logic-gates-demorgan",
    titleNe: "बूलियन बीजगणित, लजिक गेट्स र डि–मोर्गनको साध्य",
    titleEn: "Boolean Algebra, Logic Gates (NAND/NOR Universal) & De Morgan's Laws",
    prefix: "NEB 11 Computer: Logic Gates & Boolean",
    lessonNe: [
      p(
        "डिजिटल सर्किटको आधार **AND ($A\\cdot B$)**, **OR ($A+B$)**, **NOT ($\\overline{A}$)**, **XOR ($A\\oplus B$: असमान इनपुटमा मात्र `1`)**, र **सार्वत्रिक गेट (Universal Gates): NAND र NOR** हुन्।",
      ),
      formulaCard(
        "डि–मोर्गनको साध्य र बूलियन नियम (De Morgan's Laws)",
        "\\overline{A + B} = \\overline{A} \\cdot \\overline{B}, \\qquad \\overline{A \\cdot B} = \\overline{A} + \\overline{B}",
        [
          { symbol: "A + Ā = 1, A · Ā = 0", meaning: "पूरक नियम (Complement Law)" },
          { symbol: "A + A·B = A", meaning: "अवशोषण नियम (Absorption Law)" },
        ],
        "'Break the bar, change the sign' नियमले जटिल गेट सर्किटलाई सरल बनाउँछ।",
      ),
      quickCheck(
        "डि–मोर्गनको नियमअनुसार $\\overline{A \\cdot B}$ कुन बूलियन व्यञ्जक बराबर हुन्छ ?",
        [
          { id: "a", text: "$\\overline{A} \\cdot \\overline{B}$" },
          { id: "b", text: "$\\overline{A} + \\overline{B}$" },
          { id: "c", text: "$A + B$" },
          { id: "d", text: "$\\overline{A + B}$" },
        ],
        "b",
        "माथिल्लो बार टुक्र्याउँदा AND (`.`) चिन्ह OR (`+`) मा बदलिन्छ: $\\overline{A\\cdot B} = \\overline{A} + \\overline{B}$।",
      ),
    ],
    lessonEn: [
      p(
        "Every digital processor builds upon logic gates. **NAND** and **NOR** are **Universal Gates** because any Boolean expression can be built using only NAND or only NOR. Simplify circuits via **De Morgan's Laws** (break the bar, flip `.` $\\leftrightarrow$ `+`).",
      ),
      formulaCard(
        "De Morgan's Theorems & Boolean Simplification",
        "\\overline{A + B} = \\overline{A} \\cdot \\overline{B}, \\qquad \\overline{A \\cdot B} = \\overline{A} + \\overline{B}",
        [
          { symbol: "A + A·B = A", meaning: "Absorption identity" },
          { symbol: "NAND / NOR", meaning: "Universal gates forming any logic gate" },
        ],
        "Truth tables require 2ⁿ rows for n input variables (3 inputs = 8 rows).",
      ),
      quickCheck(
        "By De Morgan's Law, $\\overline{A \\cdot B}$ simplifies to:",
        [
          { id: "a", text: "$\\overline{A} \\cdot \\overline{B}$" },
          { id: "b", text: "$\\overline{A} + \\overline{B}$" },
          { id: "c", text: "$A + B$" },
          { id: "d", text: "$\\overline{A + B}$" },
        ],
        "b",
        "Break the bar and flip `.` to `+` to obtain $\\overline{A} + \\overline{B}$.",
      ),
    ],
    noteNe: [
      p(
        "**NOR** गेटको आउटपुट केवल दुवै इनपुट `0` हुँदा मात्र `1` हुन्छ; **XOR** को आउटपुट दुवै इनपुट फरक (`0,1` वा `1,0`) हुँदा `1` हुन्छ!",
      ),
    ],
    noteEn: [p("Truth table sizes grow as $2^n$ rows for $n$ input variables ($3$ inputs = $8$ rows).")],
    exampleNe: [
      p("सरल गर्नुहोस्: $Y = A + A\\cdot B$ (Absorption law)।"),
      step(1, "$Y = A(1 + B) = A \\cdot 1 = A$।"),
    ],
    exampleEn: [
      p("Apply De Morgan's theorem to $\\overline{\\overline{A} + B}$."),
      step(
        1,
        "Break bar, swap `+` to `.`: $\\overline{\\overline{A}} \\cdot \\overline{B} = A \\cdot \\overline{B}$.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "अन्य सबै लजिक गेटहरू (AND, OR, NOT) निर्माण गर्न सकिने हुनाले कस्ता गेटलाई 'सार्वत्रिक गेट' (Universal Gates) भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "Which pair of logic gates are known as **Universal Gates** because every other gate can be constructed from them alone?",
        ),
      ],
      options: [
        opt("a", "AND र OR", "AND and OR"),
        opt("b", "XOR र XNOR", "XOR and XNOR"),
        opt("c", "NAND र NOR", "NAND and NOR"),
        opt("d", "NOT र Buffer", "NOT and Buffer"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "AND/OR बाट NOT बनाउन सकिँदैन।", en: "AND and OR cannot invert signals without NOT." },
          b: { ne: "XOR/XNOR सार्वत्रिक होइनन्।", en: "XOR/XNOR are not universal." },
          d: {
            ne: "एकल-इनपुट गेटबाट बहु-इनपुट गेट बन्दैन।",
            en: "Single-input gates cannot combine multiple inputs.",
          },
        }),
        explanation: {
          ne: [p("**NAND** र **NOR** मात्र यस्ता गेट हुन् जसबाट AND, OR, NOT, XOR सबै बनाउन सकिन्छ।")],
          en: [p("**NAND** and **NOR** are each functionally complete Universal Gates.")],
        },
      },
    },
  },
];

/** Populates 12 high-yield bilingual NEB Class 11 topics. */
export async function seedNeb11CoreTopics(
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
    NEB11_CORE_TOPICS,
    stats,
    existingTitles,
  );
}

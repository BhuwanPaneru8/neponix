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
 * Wave 22 (Part A) — 8 NEB Class 12 Board STEM topics (Rotational Inertia, Kirchhoff/Potentiometer, Semiconductors, Hess/Gibbs, Aldol/Cannizzaro, Heart/ECG, De Moivre & Conics).
 */
export const NEB12_WAVE22_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c12-phy-mechanics",
    code: "c12-phy-t14-moment-of-inertia-parallel-perpendicular-axis",
    titleNe: "NEB कक्षा १२ भौतिकशास्त्र: Moment of Inertia, Parallel र Perpendicular Axis प्रमेय र Torque",
    titleEn: "NEB Class 12 Physics 14: Moment of Inertia, Parallel/Perpendicular Axis Theorems & Rolling",
    prefix: "NEB 12 Physics 14: Moment of Inertia & Torque",
    lessonNe: [
      p(
        "सरल रेखीय गतिमा द्रव्यमान ($m$) ले जति जडता दिन्छ, घूर्णन गति (Rotational Motion) मा त्यही भूमिका **Moment of Inertia ($I = \\sum m r^2$)** ले खेल्छ! NEB कक्षा १२ र IOE परीक्षामा **Parallel Axis ($I = I_{\\text{cm}} + Md^2$)** र **Perpendicular Axis ($I_z = I_x + I_y$)** प्रमेय, अनि नलड्की गुड्ने (**Rolling**) गतिज ऊर्जा सधैँ सोधिन्छ!",
      ),
      m(
        "I = I_{\\text{cm}} + Md^2\\ (\\text{Parallel}), \\qquad I_z = I_x + I_y\\ (\\text{Planar Lamina}), \\qquad \\tau = I\\alpha = \\frac{dL}{dt}",
      ),
      table(
        [
          "नियमित आकार (Mass $M$, Radius/Length $R, L$)",
          "केन्द्रीय अक्ष वरिपरि $I_{\\text{cm}}$",
          "व्यास / किनारा अक्ष वरिपरि $I$",
        ],
        [
          [
            "**Thin Circular Ring / Hoop**",
            "$MR^2$",
            "Diameter वरिपरि: **$\\frac{1}{2}MR^2$** (Perpendicular Axis बाट!)",
          ],
          [
            "**Uniform Circular Disc / Cylinder**",
            "$\\frac{1}{2}MR^2$",
            "Diameter वरिपरि: **$\\frac{1}{4}MR^2$**; Tangent in plane: $\\frac{5}{4}MR^2$",
          ],
          [
            "**Solid Sphere vs Hollow Sphere**",
            "Solid: **$\\frac{2}{5}MR^2$**; Hollow: **$\\frac{2}{3}MR^2$**",
            "Tangent (Parallel Axis): $\\frac{7}{5}MR^2$ (Solid)",
          ],
          [
            "**Uniform Thin Rod (Length $L$)**",
            "केन्द्रमा लम्बवत: **$\\frac{1}{12}ML^2$**",
            "एउटा छेउ (End) वरिपरि: **$\\frac{1}{3}ML^2$**",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "In rigid-body rotation, **Moment of Inertia ($I = \\sum m_i r_i^2$)** resists angular acceleration ($\\tau = I\\alpha$) just as mass resists linear acceleration. Together with **Parallel & Perpendicular Axis Theorems**, it determines rolling speeds on inclined planes.",
      ),
      m(
        "K_{\\text{rolling}} = \\frac{1}{2}mv^2\\left(1 + \\frac{K^2}{R^2}\\right), \\qquad a_{\\text{rolling}} = \\frac{g\\sin\\theta}{1 + \\frac{K^2}{R^2}}",
      ),
      table(
        ["Theorem / Formula", "Validity Condition", "Exam Application"],
        [
          [
            "**Parallel Axis:** $I = I_{\\text{cm}} + Md^2$",
            "Works for ANY 2D or 3D rigid body ($d$ = distance from **CM axis**!)",
            "Rod end: $\\frac{1}{12}ML^2 + M(L/2)^2 = \\frac{1}{3}ML^2$",
          ],
          [
            "**Perpendicular Axis:** $I_z = I_x + I_y$",
            "Strictly ONLY for **flat planar laminas** (`ring, disc, square sheet`)!",
            "Disc diameter: $\\frac{1}{2}MR^2 = I_d + I_d \\implies I_d = \\frac{1}{4}MR^2$",
          ],
          [
            "**Rolling Race on Incline**",
            "Smaller $K^2/R^2$ wins! ($0.4$ Solid Sphere beats $0.5$ Disc beats $1.0$ Ring)",
            "Mass $M$ & Radius $R$ cancel out in acceleration!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Perpendicular Axis Theorem कहिले पनि Sphere वा Cylinder मा नलगाउनुहोस्!**\n$I_z = I_x + I_y$ प्रमेय **केवल पातलो समतल (2D Planar Lamina)** जस्तै Disc, Ring, वा पातलो प्लेटमा मात्र मान्य हुन्छ! साथै Parallel Axis Theorem मा $I_{\\text{cm}}$ केन्द्र (Center of Mass) बाटै जाने अक्षको हुनैपर्छ।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Conservation of Angular Momentum ($I_1 \\omega_1 = I_2 \\omega_2$):**\nWhen an ice skater or spinning diver pulls their arms inward, Radius of Gyration $K$ and Moment of Inertia $I$ drop—so angular speed **$\\omega$ increases** immediately, and Kinetic Energy increases (`work done by muscles`)!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (NEB / IOE):** $M$ द्रव्यमान र $R$ अर्धव्यास भएको ठोस वृत्ताकार चक्का (**Uniform Disc**) को किनारालाई छुने र सतहसँग **लम्बवत (Perpendicular to plane)** अक्षको वरिपरि Moment of Inertia निकाल्नुहोस्।",
      ),
      step(1, "चक्काको केन्द्र र सतहसँग लम्बवत अक्षको $I_{\\text{cm}} = \\frac{1}{2}MR^2$।"),
      step(
        2,
        "किनाराबाट जाने समानान्तर अक्षको दूरी $d = R$। Parallel Axis Theorem अनुसार: $I = I_{\\text{cm}} + Md^2 = \\frac{1}{2}MR^2 + MR^2 = \\mathbf{\\frac{3}{2}MR^2}$।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** A solid sphere ($I_{\\text{cm}} = \\frac{2}{5}MR^2$) rolls down a smooth-grip ramp without slipping. What fraction of its total kinetic energy is **rotational**?",
      ),
      step(
        1,
        "Here $\\frac{K^2}{R^2} = \\frac{2}{5}$. Rotational fraction $= \\frac{K^2/R^2}{1 + K^2/R^2} = \\frac{2/5}{7/5} = \\mathbf{\\frac{2}{7}}$ (roughly $28.6\\%$).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "लम्बाइ $L$ र द्रव्यमान $M$ भएको एउटै एकरूप पातलो छड (**Uniform Thin Rod**) को **केन्द्रबाट** लम्बवत जाने अक्षमा $I_{\\text{cm}} = \\frac{1}{12}ML^2$ छ भने यसको **एउटा छेउ (End)** बाट जाने समानान्तर अक्षमा Moment of Inertia कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "A uniform thin rod of mass $M$ and length $L$ has $I_{\\text{cm}} = \\frac{1}{12}ML^2$ about its center. Using the Parallel Axis Theorem, what is its Moment of Inertia about an axis perpendicular through **one end**?",
        ),
      ],
      options: [
        opt("A", "$\\frac{1}{3}ML^2$", "$\\frac{1}{3}ML^2$"),
        opt("B", "$\\frac{1}{6}ML^2$", "$\\frac{1}{6}ML^2$"),
        opt("C", "$\\frac{7}{12}ML^2$", "$\\frac{7}{12}ML^2$"),
        opt("D", "$ML^2$", "$ML^2$"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "$d = L/2$ हुँदा $Md^2 = M(L/2)^2 = \\frac{1}{4}ML^2$ जोडिन्छ; $\\frac{1}{12} + \\frac{1}{4} = \\frac{4}{12} = \\frac{1}{3}ML^2$।",
            en: "Adding $M(L/2)^2 = \\frac{1}{4}ML^2$ gives $\\frac{1}{12} + \\frac{3}{12} = \\frac{4}{12} = \\frac{1}{3}ML^2$.",
          },
          C: {
            ne: "यहाँ $d = L$ होइन $d = L/2$ राख्नुपर्छ किनभने केन्द्रबाट छेउको दूरी आधा हुन्छ।",
            en: "The distance from CM to one end is $L/2$, not $L$.",
          },
          D: {
            ne: "$ML^2$ सम्पूर्ण पिण्ड किनारामा बिन्दु रूपमा केन्द्रित हुँदा मात्र हुन्थ्यो।",
            en: "Only a point mass at distance $L$ would have $I = ML^2$.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-phy-em-ac",
    code: "c12-phy-t15-kirchhoff-wheatstone-potentiometer-bridge",
    titleNe: "NEB कक्षा १२ भौतिकशास्त्र: Kirchhoff नियम, Wheatstone Bridge र Potentiometer प्रयोग",
    titleEn: "NEB Class 12 Physics 15: Kirchhoff's Laws, Wheatstone Bridge, Meter Bridge & Potentiometer",
    prefix: "NEB 12 Physics 15: Kirchhoff, Wheatstone & Potentiometer",
    lessonNe: [
      p(
        "जटिल परिपथ हल गर्न **Kirchhoff's Laws (KCL र KVL)**, अज्ञात प्रतिरोध नाप्न **Wheatstone / Meter Bridge** र ब्याट्रीको **साँचो EMF ($E$) तथा आन्तरिक प्रतिरोध ($r$)** नाप्न **Potentiometer (विभवमापी)** NEB कक्षा १२ को प्रायोगिक तथा सैद्धान्तिक दुवै परीक्षामा अनिवार्य आउँछन्!",
      ),
      m(
        "\\sum I_{\\text{in}} = \\sum I_{\\text{out}}\\ (\\text{Charge}), \\qquad \\sum V = 0\\ (\\text{Energy}), \\qquad r = R\\left(\\frac{l_1}{l_2} - 1\\right)",
      ),
      table(
        ["उपकरण / नियम", "मूल भौतिक संरक्षण / शर्त", "प्रमुख सूत्र र प्रयोग"],
        [
          [
            "**1. KCL (Junction Rule)**",
            "**आवेश संरक्षण** (Conservation of Charge)",
            "जंक्सनमा भित्र पस्ने करेन्टको जोड = बाहिर निस्कने करेन्टको जोड",
          ],
          [
            "**2. KVL (Loop Rule)**",
            "**ऊर्जा संरक्षण** (Conservation of Energy)",
            "कुनै बन्द लुपमा सबै EMF र $IR$ पतनको बीजगणितीय योग $= 0$",
          ],
          [
            "**3. Balanced Wheatstone Bridge**",
            "ग्याल्भानोमिटरमा करेन्ट **$I_g = 0$** (Null Deflection) हुँदा",
            "**$\\frac{P}{Q} = \\frac{R}{S}$** (Meter Bridge: $\\frac{R}{S} = \\frac{l}{100 - l}$)!",
          ],
          [
            "**4. Potentiometer vs Voltmeter**",
            "Potentiometer ले **Null Point मा शून्य करेन्ट** तान्छ -> त्यसैले यो **आदर्श Voltmeter** हो!",
            "दुई सेलको EMF तुलना: **$\\frac{E_1}{E_2} = \\frac{l_1}{l_2}$**; Sensitivity बढाउन तारको लम्बाइ $L$ बढाउनुहोस्!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Kirchhoff's Rules** generalize Ohm's Law to multi-loop networks, **Wheatstone/Meter Bridges** determine unknown resistance accurately at zero galvanometer current ($I_g=0$), and a **Potentiometer** measures exact open-circuit **EMF** and **internal resistance ($r$)** without drawing any current at null deflection!",
      ),
      m(
        "\\text{Balanced Bridge: } \\frac{P}{Q} = \\frac{R}{S}, \\qquad \\text{Potentiometer Sensitivity } \\propto \\frac{1}{k} = \\frac{L}{V}",
      ),
      table(
        ["Experiment", "Formula", "Critical Lab / Viva Point"],
        [
          [
            "**Meter Bridge Balance**",
            "$X = R\\left(\\frac{100 - l}{l}\\right)$ or $\\frac{l}{100-l}$ depending on gap position",
            "Keep null point near **$50\\text{ cm}$** (middle third) to minimize percentage end-error!",
          ],
          [
            "**Compare Two Cells**",
            "$\\frac{E_1}{E_2} = \\frac{l_1}{l_2}$",
            "Driver cell $E_0$ on top wire MUST exceed BOTH $E_1$ and $E_2$!",
          ],
          [
            "**Sum/Difference Cell Check**",
            "$\\frac{E_1 + E_2}{E_1 - E_2} = \\frac{l_1}{l_2} \\implies \\frac{E_1}{E_2} = \\frac{l_1 + l_2}{l_1 - l_2}$",
            "Classic 3-mark NEB short numerical",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**Voltmeter भन्दा Potentiometer किन श्रेष्ठ (Superior) छ?**\nसाधारण Voltmeter ले मापन गर्दा सेलबाट थोरै करेन्ट तान्ने भएकाले $V = E - Ir$ का कारण **साँचो EMF भन्दा कम** पढाइदिन्छ; तर **Potentiometer** ले सन्तुलन बिन्दु (Null Point) मा **करेन्ट $I = 0$** बनाउने हुँदा ठ्याक्कै शुद्ध **$E$** नाप्छ (अनन्त प्रतिरोध जस्तै)!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "**Potentiometer Null Point Never Found?**\nCheck two quick causes in exam viva questions: either (1) all cell **`+` terminals** aren't connected to the SAME zero end `A`, or (2) the **Driver battery EMF $E_{\\text{driver}}$** is smaller than the test cell $E_x$!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** एउटा Potentiometer प्रयोगमा खुला परिपथ (Open Circuit) मा सेलको सन्तुलन लम्बाइ **$l_1 = 60\\text{ cm}$** आयो र सेलसँग समानान्तरमा **$R = 4\\,\\Omega$** प्रतिरोध जोड्दा सन्तुलन लम्बाइ घटेर **$l_2 = 40\\text{ cm}$** भयो। सेलको आन्तरिक प्रतिरोध ($r$) निकाल्नुहोस्।",
      ),
      step(1, "सूत्र: $r = R\\left(\\frac{l_1}{l_2} - 1\\right) = 4\\left(\\frac{60}{40} - 1\\right)$।"),
      step(2, "$r = 4(1.5 - 1) = 4 \\times 0.5 = \\mathbf{2\\,\\Omega}$।"),
    ],
    exampleEn: [
      p(
        "**Problem:** A Wheatstone bridge has resistances $P = 10\\,\\Omega$, $Q = 20\\,\\Omega$, and $R = 15\\,\\Omega$. What $S$ produces null galvanometer deflection?",
      ),
      step(
        1,
        "At balance ($I_g = 0$): $\\frac{P}{Q} = \\frac{R}{S} \\implies \\frac{10}{20} = \\frac{15}{S}$.",
      ),
      step(
        2,
        "$S = 15 \\times 2 = \\mathbf{30\\,\\Omega}$ (and note: swapping battery and galvanometer STILL keeps the bridge balanced!).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एक Potentiometer मा खुला परिपथमा सेलको सन्तुलन लम्बाइ **$l_1 = 75\\text{ cm}$** र $R = 6\\,\\Omega$ सन्ट प्रतिरोध जोड्दा सन्तुलन लम्बाइ **$l_2 = 50\\text{ cm}$** प्राप्त भयो। उक्त सेलको आन्तरिक प्रतिरोध **$r$ ($\\Omega$ मा)** कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "In a Potentiometer experiment, a cell balances at **$l_1 = 75\\text{ cm}$** on open circuit, and at **$l_2 = 50\\text{ cm}$** when shunted with **$R = 6\\,\\Omega$**. Find the cell's internal resistance **$r$** (in $\\Omega$).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 3,
        tolerance: 0,
        unit: "ohm",
        explanation: {
          ne: [
            p(
              "$r = R\\left(\\frac{l_1}{l_2} - 1\\right) = 6\\left(\\frac{75}{50} - 1\\right) = 6(1.5 - 1) = \\mathbf{3\\,\\Omega}$।",
            ),
          ],
          en: [p("$r = R\\left(\\frac{l_1}{l_2} - 1\\right) = 6(1.5 - 1) = \\mathbf{3\\,\\Omega}$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-phy-modern",
    code: "c12-phy-t16-semiconductors-pn-diode-rectifier-logic-gates",
    titleNe:
      "NEB कक्षा १२ भौतिकशास्त्र: Semiconductors (p-n Junction, Full-Wave Rectifier, Zener र Logic Gates)",
    titleEn: "NEB Class 12 Physics 16: Diodes, Half/Full-Wave Rectifiers, Zener & Digital Logic Gates",
    prefix: "NEB 12 Physics 16: Diodes, Rectifiers & Logic",
    lessonNe: [
      p(
        "आधुनिक इलेक्ट्रोनिक्सको मुटु **Semiconductors** हो! शुद्ध सिलिकन (**Intrinsic**, $n_e = n_h$) मा Pentavalent (P, As) मिसाउँदा **n-type** र Trivalent (B, In) मिसाउँदा **p-type** बन्छ — जसबाट **p–n Junction Diode (AC -> DC Rectifier)**, **Zener Voltage Regulator** र **NAND/NOR Universal Gates** बन्छन्!",
      ),
      m(
        "n_e \\cdot n_h = n_i^2\\ (\\text{Mass Action Law}), \\qquad f_{\\text{ripple (Half-Wave)}} = f_{\\text{AC}}, \\qquad f_{\\text{ripple (Full-Wave)}} = 2 f_{\\text{AC}}",
      ),
      table(
        ["इलेक्ट्रोनिक उपकरण / गेट", "मुख्य कार्य / बायस अवस्था", "NEB परीक्षा मुख्य तथ्य"],
        [
          [
            "**1. Forward vs Reverse Bias Diode**",
            "Forward (`P->+, N->-`): Depletion Layer पातलो र करेन्ट बग्छ; Reverse: Depletion मोटो र करेन्ट $\\approx 0$",
            "Silicon Barrier Potential $\\approx \\mathbf{0.7\\text{ V}}$; Germanium $\\approx \\mathbf{0.3\\text{ V}}$",
          ],
          [
            "**2. Half-Wave vs Full-Wave Rectifier**",
            "AC लाई स्पन्दित DC मा बदल्ने (Ripple हटाउन Capacitor फिल्टर)",
            "दक्षता: Half-Wave max **$40.6\\%$**, Full-Wave / Bridge max **$81.2\\%$** (`दोब्बर!`)",
          ],
          [
            "**3. Zener Diode**",
            "सधैँ **Reverse Bias (Breakdown क्षेत्र)** मा जडान गरिन्छ",
            "भार प्रतिरोध वा इनपुट बदलिए पनि आउटपुट **स्थिर Voltage Regulator** दिन्छ",
          ],
          [
            "**4. Logic Gates (`NAND` & `NOR`)**",
            "`NAND` = `NOT(A · B)`; `NOR` = `NOT(A + B)`",
            "यिनलाई **Universal Gates** भनिन्छ किनभने यिनबाट AND, OR, NOT सबै बनाउन सकिन्छ!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Doped Semiconductors** bridge quantum band theory and everyday microchips: **p–n Junctions** conduct in Forward Bias to rectify AC into DC, **Zener Diodes** regulate constant voltage in Reverse Breakdown, and **NAND/NOR Universal Gates** build every digital circuit.",
      ),
      m(
        "\\text{Zener Law: } I_{\\text{total}} = I_Z + I_L, \\qquad \\text{De Morgan: } \\overline{A + B} = \\overline{A}\\cdot\\overline{B},\\quad \\overline{A\\cdot B} = \\overline{A}+\\overline{B}",
      ),
      table(
        ["Topic", "Key Number / Rule", "Common Exam Trap"],
        [
          [
            "**Rectifier Output Frequency**",
            "For $50\\text{ Hz}$ Nepal AC mains: Half-Wave ripple = **$50\\text{ Hz}$**, Full-Wave/Bridge = **$100\\text{ Hz}$**",
            "Bridge rectifier uses **4 diodes** (no heavy center-tap transformer needed!)",
          ],
          [
            "**Extrinsic Charge Neutrality**",
            "**n-type & p-type crystals are BOTH electrically neutral overall!**",
            "`n-type` means extra *free* electrons, NOT overall negative charge (protons match!)",
          ],
          [
            "**NAND vs XOR Truth Check**",
            "`NAND` outputs `0` ONLY when both inputs = `1`; `XOR` outputs `1` when inputs DIFFER (`A != B`)",
            "Don't confuse `XNOR` (equality detector) with `XOR` (difference detector)",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**के n-type Semiconductor मा समग्र नेगेटिभ (ऋणात्मक) चार्ज हुन्छ? — होइन!**\nप्रयोगशाला वा बोर्ड मौखिक (Viva) मा सोधिने प्रसिद्ध पासो: Pentavalent दाता परमाणु स्वयं विद्युतीय रूपले **तटस्थ (Neutral)** हुने हुँदा n-type र p-type दुवै क्रिस्टल समग्रमा **विद्युतीय तटस्थ ($Q = 0$)** नै हुन्छन्!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Full-Wave Rectifier Ripple Frequency:**\nIn Nepal's $50\\text{ Hz}$ mains supply, a Full-Wave or Bridge Rectifier flips every negative half-cycle upward, **doubling** the fundamental ripple frequency to **$100\\text{ Hz}$** (making smoothing with a shunt capacitor much easier!).",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** नेपालको **$50\\text{ Hz}$** AC लाइनलाई Bridge Full-Wave Rectifier मा पठाउँदा आउटपुटमा कति $\\text{Hz}$ को Ripple Frequency निस्कन्छ, अनि NAND गेटको दुवै इनपुट `1, 1` हुँदा आउटपुट के हुन्छ?",
      ),
      step(
        1,
        "Full-Wave Rectifier को Ripple Frequency $= 2 f_{\\text{AC}} = 2 \\times 50 = \\mathbf{100\\text{ Hz}}$।",
      ),
      step(
        2,
        "NAND गेटमा $Y = \\overline{A \\cdot B} = \\overline{1 \\cdot 1} = \\overline{1} = \\mathbf{0}$।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** An intrinsic silicon crystal ($n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$) is doped with Phosphorus giving $n_e = 4.5 \\times 10^{22}\\text{ m}^{-3}$. Find minority hole concentration $n_h$.",
      ),
      step(
        1,
        "Apply Mass Action Law: $n_h = \\frac{n_i^2}{n_e} = \\frac{(1.5 \\times 10^{16})^2}{4.5 \\times 10^{22}} = \\frac{2.25 \\times 10^{32}}{4.5 \\times 10^{22}} = \\mathbf{5.0 \\times 10^9\\text{ m}^{-3}}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि **$50\\text{ Hz}$** आवृत्ति भएको AC भोल्टेजलाई **Bridge Full-Wave Rectifier** मा पठाइयो भने आउटपुट तरङ्गको आधारभूत **Ripple Frequency ($\\text{Hz}$ मा)** कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "When a **$50\\text{ Hz}$** AC mains supply is fed into a **Full-Wave Bridge Rectifier**, what is the fundamental **ripple frequency (in Hz)** of the pulsating DC output?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 100,
        tolerance: 0,
        unit: "Hz",
        explanation: {
          ne: [
            p(
              "Full-Wave र Bridge Rectifier ले दुवै आधा-चक्रलाई माथि फर्काउने हुँदा $f_{\\text{ripple}} = 2 f_{\\text{in}} = 2 \\times 50 = \\mathbf{100\\text{ Hz}}$।",
            ),
          ],
          en: [
            p(
              "A full-wave rectifier inverts both half-cycles, doubling ripple frequency: $2 \\times 50\\text{ Hz} = \\mathbf{100\\text{ Hz}}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-che-electro-thermo",
    code: "c12-che-t15-hess-law-gibbs-free-energy-spontaneity",
    titleNe: "NEB कक्षा १२ रसायन: ऊष्मागतिकी (Hess's Law, Entropy ΔS र Gibbs Free Energy ΔG)",
    titleEn: "NEB Class 12 Chemistry 15: Chemical Thermodynamics — Hess's Law, Entropy & Gibbs Spontaneity",
    prefix: "NEB 12 Chemistry 15: Hess Law & Gibbs Free Energy",
    lessonNe: [
      p(
        "कुनै रासायनिक प्रतिक्रिया आफैँ (**Spontaneous**) अगाडि बढ्छ कि बढ्दैन भन्ने निर्णय केवल ऊष्मा ($\\Delta H$) ले मात्र होइन, **अव्यवस्थाको मापन Entropy ($\\Delta S$)** र **Gibbs Free Energy ($\\Delta G = \\Delta H - T\\Delta S$)** ले गर्छ! साथै **Hess's Law** बाट अप्रत्यक्ष प्रतिक्रियाको $\\Delta H$ निकालिन्छ।",
      ),
      m(
        "\\Delta G = \\Delta H - T\\Delta S \\quad (\\text{Spontaneous if } \\mathbf{\\Delta G < 0}), \\qquad \\Delta H_{\\text{rxn}} = \\sum \\Delta H_f^\\circ(\\text{products}) - \\sum \\Delta H_f^\\circ(\\text{reactants})",
      ),
      table(
        [
          "$\\Delta H$ चिह्न",
          "$\\Delta S$ चिह्न",
          "$\\Delta G = \\Delta H - T\\Delta S$ र स्वतःप्रवृत्ति (Spontaneity)",
        ],
        [
          [
            "**$-ve$ (Exothermic)**",
            "**$+ve$ (अव्यवस्था बढ्यो)**",
            "**सधैँ $\\Delta G < 0$** — हरेक तापक्रममा **Spontaneous**!",
          ],
          [
            "**$+ve$ (Endothermic)**",
            "**$-ve$ (अव्यवस्था घट्यो)**",
            "**सधैँ $\\Delta G > 0$** — कहिल्यै Spontaneous **हुँदैन** (Reverse चाहिँ हुन्छ)!",
          ],
          ["**$-ve$**", "**$-ve$**", "**केवल कम तापक्रम (Low $T$)** मा मात्र Spontaneous (उदाहरण: पानी जम्नु)"],
          [
            "**$+ve$**",
            "**$+ve$**",
            "**केवल उच्च तापक्रम (High $T$)** मा मात्र Spontaneous (उदाहरण: बरफ पग्लिनु / $\\text{CaCO}_3$ विघटन)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Chemical Thermodynamics** uses **Hess's Law** (enthalpy is a State Function independent of pathway) and the **Gibbs–Helmholtz Equation ($\\Delta G = \\Delta H - T\\Delta S$)** to predict reaction feasibility across all temperatures.",
      ),
      m(
        "\\Delta G^\\circ = -2.303\\,R T \\log_{10} K_{\\text{eq}}, \\qquad T_{\\text{crossover}} = \\frac{\\Delta H}{\\Delta S}",
      ),
      table(
        ["Key Concept", "Essential Sign / Unit Trap", "Exam Tip"],
        [
          [
            "**Standard Elements $\\Delta H_f^\\circ$**",
            "$\\Delta H_f^\\circ(\\text{O}_{2(g)},\\ \\text{C}_{\\text{graphite}},\\ \\text{H}_{2(g)}) = \\mathbf{0}$!",
            "Watch **allotropes**: C(graphite) = $0$, C(diamond) $\\neq 0$!",
          ],
          [
            "**Unit Conversion in $\\Delta G$**",
            "$\\Delta H$ is usually in **$\\text{kJ}$** while $\\Delta S$ is given in **$\\text{J K}^{-1}$**!",
            "Divide $\\Delta S$ by **$1000$** before subtracting $T\\Delta S$ from $\\Delta H$!",
          ],
          [
            "**Equilibrium Condition**",
            "$\\Delta G = 0$ at phase transitions (`mp / bp`) and equilibrium",
            "At boiling point, $T_b = \\Delta H_{\\text{vap}} / \\Delta S_{\\text{vap}}$ cleanly!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**$\\Delta H$ र $\\Delta S$ को इकाइ (kJ vs J) नमिसाईकन कहिल्यै नघटाउनुहोस्!**\nप्रश्नमा प्रायः $\\Delta H = -40\\text{ kJ}$ र $\\Delta S = -100\\text{ J/K}$ दिइन्छ — $\\Delta S$ लाई **$\\div 1000 = -0.1\\text{ kJ/K}$** मा बदलेर मात्र $T\\Delta S$ गणना गर्नुहोस्, नत्र उत्तर १००० गुणा गलत आउँछ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Bond Energy vs Enthalpy of Formation ($\\Delta H_f$):**\nWith standard enthalpies of formation, do **Products minus Reactants**. With **Bond Dissociation Energies**, flip it: **$\\Delta H = \\sum BE(\\text{reactants broken}) - \\sum BE(\\text{products formed})$**!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** एउटा प्रतिक्रियामा $\\Delta H = +60\\text{ kJ/mol}$ र $\\Delta S = +200\\text{ J K}^{-1}\\text{mol}^{-1}$ छ। कति केल्भिन ($\\text{K}$) तापक्रमभन्दा माथि यो प्रतिक्रिया **Spontaneous** हुन्छ?",
      ),
      step(1, "$\\Delta S$ लाई $\\text{kJ}$ मा बदल्नुहोस्: $+200\\text{ J/K} = \\mathbf{+0.2\\text{ kJ/K}}$।"),
      step(
        2,
        "सन्तुलन सीमा ($\\Delta G = 0$): $T_{\\text{eq}} = \\frac{\\Delta H}{\\Delta S} = \\frac{60}{0.2} = \\mathbf{300\\text{ K}}$।",
      ),
      step(
        3,
        "दुवै धनात्मक ($+\\Delta H, +\\Delta S$) भएकाले **$T > 300\\text{ K}$** मा $\\Delta G < 0$ भई स्वतः प्रक्रिया चल्छ!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Compute $\\Delta G$ at $300\\text{ K}$ when $\\Delta H = -50\\text{ kJ}$ and $\\Delta S = -100\\text{ J/K}$. Is it spontaneous?",
      ),
      step(1, "Convert $\\Delta S = -100 / 1000 = -0.1\\text{ kJ/K}$."),
      step(
        2,
        "$\\Delta G = -50 - (300)(-0.1) = -50 + 30 = \\mathbf{-20\\text{ kJ} < 0}$ -> **Spontaneous** at $300\\text{ K}$!",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "कुनै प्रतिक्रियाको $\\Delta H = +80\\text{ kJ/mol}$ र $\\Delta S = +200\\text{ J K}^{-1}\\text{mol}^{-1}$ छ। कुन न्यूनतम सन्तुलन तापक्रम (**केल्भिन $\\text{K}$ मा**, जहाँ $\\Delta G = 0$) भन्दा माथि प्रतिक्रिया स्वतः (Spontaneous) हुन्छ?",
        ),
      ],
      en: [
        p(
          "For a reaction with $\\Delta H = +80\\text{ kJ/mol}$ and $\\Delta S = +200\\text{ J K}^{-1}\\text{mol}^{-1}$, above what crossover temperature (in **Kelvin**) does the reaction become spontaneous ($\\Delta G < 0$)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 400,
        tolerance: 0,
        unit: "K",
        explanation: {
          ne: [
            p(
              "$\\Delta S = 200/1000 = 0.2\\text{ kJ/K} \\implies T = \\frac{\\Delta H}{\\Delta S} = \\frac{80}{0.2} = \\mathbf{400\\text{ K}}$।",
            ),
          ],
          en: [
            p(
              "Convert $\\Delta S = 0.2\\text{ kJ/K}$; setting $\\Delta G = 0$ gives $T = \\frac{80}{0.2} = \\mathbf{400\\text{ K}}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-che-organic",
    code: "c12-che-t16-aldehydes-ketones-aldol-cannizzaro-tests",
    titleNe: "NEB कक्षा १२ रसायन: Aldehydes vs Ketones (Aldol Condensation, Cannizzaro र Tollens टेस्ट)",
    titleEn: "NEB Class 12 Chemistry 16: Carbonyl Chemistry — Aldol, Cannizzaro, Iodoform & Tollens Tests",
    prefix: "NEB 12 Chemistry 16: Aldol, Cannizzaro & Tollens",
    lessonNe: [
      p(
        "NEB कक्षा १२ रसायन विज्ञानको Organic Conversions खण्डमा **$\\alpha$-Hydrogen भएका र नभएका Aldehydes/Ketones** को प्रतिक्रिया (**Aldol Condensation** vs **Cannizzaro Reaction**) तथा प्रयोगशाला पहिचान परीक्षण (**Tollens' Silver Mirror, Fehling's, र Haloform/Iodoform Test**) सधैँ सोधिन्छन्!",
      ),
      table(
        ["प्रतिक्रिया / परीक्षण", "अनिबार्य संरचनात्मक शर्त", "उत्पादन र देखिने रङ्ग"],
        [
          [
            "**1. Aldol Condensation** (`dil. NaOH`)",
            "**कम्तीमा १ $\\alpha$-Hydrogen** हुनैपर्छ! (उदाहरण: $\\text{CH}_3\\text{CHO}$, Propanone)",
            "$\\beta$-Hydroxy aldehyde -> तताउँदा $\\alpha,\\beta$-Unsaturated Aldehyde (Crotonaldehyde)",
          ],
          [
            "**2. Cannizzaro Reaction** (`conc. 50% NaOH`)",
            "**$\\alpha$-Hydrogen नभएको (Zero $\\alpha$-H)** Aldehyde मात्र! (उदाहरण: **$\\text{HCHO}$, Benzaldehyde $\\text{C}_6\\text{H}_5\\text{CHO}$**)",
            "Disproportionation: आधा **Alcohol** र आधा **Carboxylic Salt** बन्छ!",
          ],
          [
            "**3. Tollens' & Fehling's Test**",
            "सबै **Aldehydes** (Fehling ले Benzaldehyde सँग नदिने अपवाद छ!)",
            "Tollens = **चाँदीको ऐना (Silver Mirror)**; Fehling = **इँटा–रातो $\\text{Cu}_2\\text{O}$**; Ketones ले दिँदैनन्!",
          ],
          [
            "**4. Iodoform Test ($\\text{I}_2 + \\text{NaOH}$)**",
            "**$\\text{CH}_3\\text{CO}-$** (Methyl Ketone/Ethanal) वा **$\\text{CH}_3\\text{CH(OH)}-$** समूह",
            "**पहेँलो थिग्रो ($\\text{CHI}_3$)** दिन्छ! (`CH3OH` दिँदैन, तर **`CH3CH2OH` र `Propan-2-ol` दिन्छन्!**)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Carbonyl reactions cleanly divide by a single structural test: **presence or absence of $\\alpha$-Hydrogen**! Aldehydes/ketones WITH $\\alpha$-H give **Aldol**, aldehydes WITHOUT $\\alpha$-H undergo **Cannizzaro**, and **Tollens / Fehling / Iodoform** rapidly distinguish isomers.",
      ),
      table(
        ["Compound", "$\\alpha$-H Present?", "Aldol / Cannizzaro / Tollens / Iodoform Behavior"],
        [
          [
            "**Methanal ($\\text{HCHO}$)**",
            "No ($0$)",
            "**Cannizzaro (+)** (`-> CH3OH + HCOONa`), **Tollens (+)**, Fehling (+), Iodoform (–)",
          ],
          [
            "**Ethanal ($\\text{CH}_3\\text{CHO}$)**",
            "Yes ($3$)",
            "**Aldol (+)**, **Tollens (+)**, Fehling (+), **Iodoform (+) ONLY aldehyde!**",
          ],
          [
            "**Propanone ($\\text{CH}_3\\text{COCH}_3$)**",
            "Yes ($6$)",
            "**Aldol (+)**, Tollens (–), Fehling (–), **Iodoform (+)**",
          ],
          [
            "**Benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$)**",
            "No ($0$)",
            "**Cannizzaro (+)**, **Tollens (+)**, **Fehling (–)** (`aromatic fails Fehling!`)",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**CEE र NEB को प्रसिद्ध २ अपवाद (नबिर्सनुहोस्!):**\n१) सम्पूर्ण Aldehydes मध्ये **Ethanal ($\\text{CH}_3\\text{CHO}$) मात्र** एउटा यस्तो Aldehyde हो जसले **Tollens** र **Iodoform** दुवै पोजेटिभ दिन्छ! २) **Benzaldehyde** ले Tollens (चाँदीको ऐना) दिन्छ तर **Fehling's Test दिँदैन**!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "**Why Ethanol Gives Positive Iodoform Test Too:**\nEven though Ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$) isn't a ketone initially, $\\text{I}_2 + \\text{NaOH}$ oxidizes it first into $\\text{CH}_3\\text{CHO}$—yielding bright **yellow $\\text{CHI}_3$ precipitate** (unlike Methanol $\\text{CH}_3\\text{OH}$, which gives NO precipitate)!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** (क) Propanal vs Propanone र (ख) Ethanol vs Methanol कसरी १–१ रासायनिक परीक्षणबाट छुट्ट्याउनुहुन्छ?",
      ),
      step(
        1,
        "**Propanal vs Propanone:** **Tollens' Reagent** सँग तताउँदा Propanal ले **Silver Mirror** दिन्छ, Propanone ले दिँदैन (वा Iodoform मा Propanone ले पहेँलो थिग्रो दिन्छ, Propanal ले दिँदैन!)।",
      ),
      step(
        2,
        "**Ethanol vs Methanol:** $\\text{I}_2 + \\text{NaOH}$ (Iodoform Test) गर्दा **Ethanol** ले पहेँलो $\\text{CHI}_3$ दिन्छ, **Methanol** ले दिँदैन।",
      ),
    ],
    exampleEn: [
      p(
        "**Reaction Output:** Identify both products when **Formaldehyde ($\\text{HCHO}$)** is heated with **$50\\%$ conc. $\\text{NaOH}$** (Cannizzaro Reaction).",
      ),
      step(
        1,
        "Formaldehyde has zero $\\alpha$-H atoms -> undergoes **self oxidation-reduction (disproportionation)**.",
      ),
      step(
        2,
        "$2\\text{HCHO} + \\text{conc. NaOH} \\to \\mathbf{\\text{CH}_3\\text{OH}\\ (\\text{Methanol})} + \\mathbf{\\text{HCOONa}\\ (\\text{Sodium formate})}$.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "गाढा क्षार (**conc. $\\text{NaOH}$**) सँग **Cannizzaro Reaction** देखाउनका लागि Aldehyde मा तलकामध्ये कुन संरचनात्मक विशेषता हुनैपर्छ?",
        ),
      ],
      en: [
        p(
          "Which structural feature MUST an aldehyde possess in order to undergo the **Cannizzaro Reaction** with concentrated $\\text{NaOH}$?",
        ),
      ],
      options: [
        opt(
          "A",
          "**$\\alpha$-Hydrogen नभएको** ($\\text{HCHO},\\ \\text{C}_6\\text{H}_5\\text{CHO},\\ (\\text{CH}_3)_3\\text{CCHO}$ जस्तै)",
          "Absence of any **$\\alpha$-Hydrogen** atom (e.g., Methanal or Benzaldehyde)",
        ),
        opt(
          "B",
          "कम्तीमा तीनवटा $\\alpha$-Hydrogen भएको ($\\text{CH}_3\\text{CHO}$)",
          "At least three $\\alpha$-Hydrogen atoms",
        ),
        opt("C", "कार्बन–कार्बन त्रि–बन्ध ($\\text{C}\\equiv\\text{C}$) भएको", "A carbon–carbon triple bond"),
        opt("D", "नाइट्रोजन अमिन समूह भएको", "An amine functional group"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "$\\alpha$-Hydrogen भएका Aldehydes (`CH3CHO`) ले Cannizzaro होइन, **Aldol Condensation** दिन्छन्!",
            en: "Aldehydes carrying $\\alpha$-Hydrogen atoms undergo **Aldol Condensation** instead.",
          },
          C: {
            ne: "Alkyne त्रि-बन्ध Cannizzaro प्रतिक्रियाको शर्त होइन।",
            en: "Triple bonds are unrelated to Cannizzaro disproportionation.",
          },
          D: {
            ne: "Cannizzaro केवल $\\alpha$-H विहीन Aldehydes को कार्बनिल समूहमा हुन्छ।",
            en: "Cannizzaro occurs strictly on aldehydes lacking $\\alpha$-H.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-bio-zoology",
    code: "c12-bio-t10-human-heart-cardiac-cycle-ecg-blood-groups",
    titleNe: "NEB कक्षा १२ जीवविज्ञान: मानव हृदय, Cardiac Cycle, ECG (P-QRS-T) र ABO/Rh रक्त समूह",
    titleEn: "NEB Class 12 Biology 10: Human Heart Valves, Cardiac Cycle, ECG Waves & ABO/Rh Blood Groups",
    prefix: "NEB 12 Biology 10: Heart, ECG & Blood Groups",
    lessonNe: [
      p(
        "मानव शरीरको **Myogenic** पम्प अर्थात् **४-कोठे हृदय (Right/Left Atrium & Ventricle)** ले दोहोरो रक्तसञ्चार (**Double Circulation**) चलाउँछ! CEE र NEB कक्षा १२ प्राणीशास्त्रमा हृदयका कपाट (**Bicuspid/Tricuspid/Semilunar**), **SA Node (Pacemaker)**, **०.८ सेकेन्डको Cardiac Cycle** र **ECG (P–QRS–T)** तरङ्ग अत्यन्त महत्त्वपूर्ण छन्।",
      ),
      m(
        "\\text{Cardiac Output} = \\text{Stroke Volume } (70\\text{ mL}) \\times \\text{Heart Rate } (72/\\text{min}) \\approx 5\\text{ Liters/min}",
      ),
      table(
        ["हृदय संरचना / ECG तरङ्ग", "मुख्य कार्य / शरीरक्रिया अर्थ", "CEE परीक्षा उच्च-उपयोगी तथ्य"],
        [
          [
            "**1. Tricuspid vs Bicuspid (Mitral)**",
            "Right A–V बीच **Tricuspid** (३ पल्ला); Left A–V बीच **Bicuspid/Mitral** (२ पल्ला)",
            "**LUB ($S_1$)** आवाज = AV valves बन्द हुँदा; **DUB ($S_2$)** = Semilunar valves बन्द हुँदा",
          ],
          [
            "**2. Conducting Path**",
            "**SA Node** (Natural Pacemaker) -> **AV Node** -> Bundle of His -> Purkinje Fibers",
            "**SA Node** Right Atrium को माथिल्लो दायाँ कुनामा हुन्छ",
          ],
          [
            "**3. ECG (`P` – `QRS` – `T`)**",
            "**P-wave** = Atrial Depolarization; **QRS** = Ventricular Depolarization; **T-wave** = Ventricular Repolarization",
            "प्रत्येक सामान्य चक्र = **$0.8\\text{ s}$** (`72 beats/min`)",
          ],
          [
            "**4. ABO & Rh (Erythroblastosis)**",
            "**O(-ve)** = Universal Donor (कुनै Antigen छैन); **AB(+ve)** = Universal Recipient",
            "Rh(-ve) आमा + Rh(+ve) दोस्रो गर्भमा **Anti-D (Rhogam)** सुई अनिवार्य!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "The human **myogenic 4-chambered heart** drives both **pulmonary** (deoxygenated -> lungs) and **systemic** (oxygenated -> body) circulation every **$0.8\\text{ s}$ cardiac cycle**, coordinated by the **SA Node** pacemaker and visualized electrically on an **ECG (`P–QRS–T`)**.",
      ),
      m(
        "\\text{1 Cardiac Cycle} = 0.8\\text{ s} = \\text{Atrial Systole }(0.1\\text{ s}) + \\text{Ventricular Systole }(0.3\\text{ s}) + \\text{Joint Diastole }(0.4\\text{ s})",
      ),
      table(
        ["Blood / Heart Concept", "Mechanism & Exact Fact", "Medical Entrance Distinction"],
        [
          [
            "**Heart Sounds `LUB` vs `DUB`**",
            "`LUB` (first, longer) = closure of **Tricuspid & Bicuspid** valves; `DUB` (second, sharp) = closure of **Semilunar** valves",
            "Sounds are created by valve CLOSURE, never opening!",
          ],
          [
            "**Pulse Pressure**",
            "Systolic ($120$) $-$ Diastolic ($80$) $= \\mathbf{40\\text{ mmHg}}$",
            "Measured cleanly at radial or brachial artery",
          ],
          [
            "**Erythroblastosis Fetalis**",
            "Mother **$\\text{Rh}^-$** + Father **$\\text{Rh}^+$** -> 1st delivery sensitizes maternal anti-Rh antibodies attacking 2nd $\\text{Rh}^+$ fetus",
            "Prevented by injecting **anti-Rh antibodies (Rhogam)** immediately after 1st delivery!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Pulmonary Artery र Pulmonary Vein को अपवाद:**\nसामान्यतया धमनी (Artery) ले शुद्ध रगत बोक्छ तर **Pulmonary Artery** ले मुटुबाट **अशुद्ध (Deoxygenated) रगत फोक्सोमा** लैजान्छ; अनि **Pulmonary Vein** ले फोक्सोबाट **शुद्ध (Oxygenated) रगत बायाँ Atrium मा** ल्याउँछ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Why Left Ventricle Has the Thickest Muscular Wall:**\nThe **Right Ventricle** pumps only next door to the lungs, whereas the **Left Ventricle** generates high pressure to pump blood all the way from head to toe—so its myocardium is **3x thicker**!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** (क) यदि आमाको रगत **O(+)** र बुबाको **AB(+)** छ भने सन्तानमा कुन रक्त समूह सम्भव छन् र कुन सम्भव छैन? (ख) ECG मा `QRS Complex` ले के जनाउँछ?",
      ),
      step(
        1,
        "आमा (`ii`) र बुबा (`I^A I^B`) बाट सन्तानमा केवल `$I^A i$` (**Group A**) वा `$I^B i$` (**Group B**) मात्र बन्न सक्छन् — **O वा AB सम्भव छैनन्**!",
      ),
      step(2, "ECG मा **`QRS Complex`** ले **Ventricular Depolarization (संकुचन सुरुवात)** जनाउँछ।"),
    ],
    exampleEn: [
      p(
        "**Problem:** An athlete has heart rate $60\\text{ beats/min}$ and Stroke Volume $85\\text{ mL}$. Compute **Cardiac Output** in liters/min and duration of one cardiac cycle.",
      ),
      step(
        1,
        "**Cardiac Output** $= 60 \\times 85\\text{ mL} = 5,100\\text{ mL/min} = \\mathbf{5.1\\text{ L/min}}$.",
      ),
      step(2, "**Cycle duration** $= \\frac{60}{60} = \\mathbf{1.0\\text{ second}}$."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "सामान्य इलेक्ट्रोकार्डियोग्राम (**ECG**) ग्राफमा **QRS Complex** ले मुटुको कुन विद्युतीय घटनालाई प्रतिनिधित्व गर्छ?",
        ),
      ],
      en: [
        p(
          "In a standard **Electrocardiogram (ECG)** trace, which electrical event does the **QRS complex** represent?",
        ),
      ],
      options: [
        opt(
          "A",
          "Ventricular Depolarization (भेन्ट्रिकल संकुचनको विद्युतीय तरङ्ग)",
          "Ventricular depolarization (initiating ventricular systole)",
        ),
        opt("B", "Atrial Depolarization मात्र", "Atrial depolarization alone"),
        opt("C", "Ventricular Repolarization (विश्राम अवस्था)", "Ventricular repolarization (T-wave)"),
        opt("D", "फोक्सोमा अक्सिजन ग्यासको विनिमय", "Oxygen diffusion across lung alveoli"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "Atrial Depolarization ले सानो **P-wave** बनाउँछ, QRS होइन।",
            en: "Atrial depolarization is shown by the **P-wave**.",
          },
          C: {
            ne: "Ventricular Repolarization ले अन्तिम **T-wave** बनाउँछ।",
            en: "Ventricular repolarization corresponds to the **T-wave**.",
          },
          D: {
            ne: "ECG ले मुटुको विद्युतीय आवेग नाप्छ, फोक्सोको ग्यास विनिमय होइन।",
            en: "ECG records cardiac electrical potentials, not alveolar gas diffusion.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-mat-algebra",
    code: "c12-mat-t12-de-moivre-theorem-nth-roots-unity",
    titleNe: "NEB कक्षा १२ गणित: De Moivre's Theorem, Cube Roots of Unity (1, ω, ω²) र n-th Roots",
    titleEn: "NEB Class 12 Maths 12: De Moivre's Theorem, Cube Roots of Unity (1, w, w^2) & Polar Powers",
    prefix: "NEB 12 Maths 12: De Moivre & Roots of Unity",
    lessonNe: [
      p(
        "समिश्र संख्या $z = a + ib$ लाई Polar Form $r(\\cos\\theta + i\\sin\\theta)$ मा बदलेर ठूलो घात ($z^{100}$) वा $n$-औँ मूल ($z^{1/n}$) निकाल्ने जादुयी सूत्र **De Moivre's Theorem** हो — साथै **Cube Roots of Unity ($1, \\omega, \\omega^2$)** बाट हरेक वर्ष NEB र IOE मा सरल र लामा प्रश्न आउँछन्!",
      ),
      m(
        "[r(\\cos\\theta + i\\sin\\theta)]^n = r^n(\\cos n\\theta + i\\sin n\\theta), \\qquad 1 + \\omega + \\omega^2 = 0, \\qquad \\omega^3 = 1",
      ),
      table(
        ["अवधारणा", "मुख्य सूत्र", "प्रमुख परीक्षा गुण"],
        [
          [
            "**1. Polar Conversion ($z = x + iy$)**",
            "$r = \\sqrt{x^2 + y^2}$, $\\tan\\alpha = |y/x|$ (अनि **Quadrant** हेरेर $\\theta$ छान्ने!)",
            "$-1 + i\\sqrt{3}$ दोस्रो चतुर्थांशमा छ -> $\\theta = 180^\\circ - 60^\\circ = 120^\\circ$ (`2pi/3`)",
          ],
          [
            "**2. De Moivre Fractional Root**",
            "$z^{1/n} = r^{1/n}\\left[\\cos\\left(\\frac{\\theta + 2k\\pi}{n}\\right) + i\\sin\\left(\\frac{\\theta + 2k\\pi}{n}\\right)\\right]$",
            "$k = 0, 1, 2, \\dots, n-1$ राख्दा ठीक **$n$** वटा अलग मूल आउँछन्",
          ],
          [
            "**3. Cube Roots of Unity ($\\omega, \\omega^2$)**",
            "$\\omega = \\frac{-1 + i\\sqrt{3}}{2},\\ \\omega^2 = \\frac{-1 - i\\sqrt{3}}{2}$",
            "**$\\omega^3 = 1$**, **$1 + \\omega + \\omega^2 = 0$**, र कुनै ३ लगातार घातको योग $= \\mathbf{0}$!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**De Moivre's Theorem** turns high powers and $n$-th roots of complex numbers into effortless angle multiplication/division once written in polar form $z = r(\\cos\\theta + i\\sin\\theta)$. Its flagship application, the **Cube Roots of Unity ($1, \\omega, \\omega^2$)**, collapses long algebraic identities cleanly via **$1+\\omega+\\omega^2=0$** and **$\\omega^3=1$**.",
      ),
      m(
        "\\omega^{3k} = 1, \\qquad \\omega^{3k+1} = \\omega, \\qquad \\omega^{3k+2} = \\omega^2, \\qquad \\omega^n + \\omega^{n+1} + \\omega^{n+2} = 0",
      ),
      table(
        ["Polar / Unity Technique", "Fast Rule", "Example"],
        [
          [
            "**Euler's Shortcut**",
            "$\\cos\\theta + i\\sin\\theta = e^{i\\theta}$; conjugate $e^{-i\\theta}$",
            "$(e^{i\\pi/6})^{12} = e^{i2\\pi} = 1$ instantly!",
          ],
          [
            "**Watch Minus Before Cosine Trap**",
            "Theorem needs **`cos + i sin`** with `$+$` sign!",
            "$(\\cos\\theta - i\\sin\\theta)^n = (\\cos(-\\theta) + i\\sin(-\\theta))^n = \\cos n\\theta - i\\sin n\\theta$",
          ],
          [
            "**$(1 + \\omega - \\omega^2)$ Trick**",
            "Always substitute **$1 + \\omega = -\\omega^2$** or **$1 + \\omega^2 = -\\omega$**!",
            "$(1 + \\omega - \\omega^2)^3 = (-\\omega^2 - \\omega^2)^3 = (-2\\omega^2)^3 = -8\\omega^6 = \\mathbf{-8}$!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**$(\\sin\\theta + i\\cos\\theta)^n$ मा सीधै $n$ भित्र नगुनाउनुहोस्!**\nDe Moivre नियममा वास्तविक भाग **`\\cos`** र काल्पनिक भाग **`\\sin`** हुनैपर्छ! यदि `sin + i cos` आए पहिले **`sin\\theta = cos(90^\\circ - \\theta)`** र **`cos\\theta = sin(90^\\circ - \\theta)`** मा बदलेर मात्र De Moivre लगाउनुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**All $n$-th Roots of Unity Sit Equidistant on the Unit Circle:**\nNotice $1 + \\omega + \\omega^2 = 0$ forms an equilateral triangle centered at $(0, 0)$ with vertices at angles $0^\\circ, 120^\\circ, 240^\\circ$!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (NEB ४ अङ्क):** मान निकाल्नुहोस्: $(1 - \\omega + \\omega^2)^5 + (1 + \\omega - \\omega^2)^5$ जहाँ $\\omega$ एकको घनमूल हो।",
      ),
      step(
        1,
        "$1 + \\omega + \\omega^2 = 0$ बाट **$1 + \\omega^2 = -\\omega$** र **$1 + \\omega = -\\omega^2$** राख्नुहोस्।",
      ),
      step(
        2,
        "व्यञ्जक $= (-\\omega - \\omega)^5 + (-\\omega^2 - \\omega^2)^5 = (-2\\omega)^5 + (-2\\omega^2)^5 = -32(\\omega^5 + \\omega^{10})$।",
      ),
      step(
        3,
        "चूँकि $\\omega^5 = \\omega^2$ र $\\omega^{10} = \\omega$, भित्री जोड $\\omega^2 + \\omega = -1$ -> उत्तर $= -32(-1) = \\mathbf{32}$!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Simplify $\\frac{(\\cos 3\\theta + i\\sin 3\\theta)^4}{(\\cos 2\\theta - i\\sin 2\\theta)^3}$ using De Moivre's Theorem.",
      ),
      step(1, "Numerator $= \\cos 12\\theta + i\\sin 12\\theta = e^{i\\cdot 12\\theta}$."),
      step(
        2,
        "Denominator $= (e^{-i\\cdot 2\\theta})^3 = e^{-i\\cdot 6\\theta}$ -> Dividing subtracts angles: $e^{i(12\\theta - (-6\\theta))} = e^{i\\cdot 18\\theta} = \\mathbf{\\cos 18\\theta + i\\sin 18\\theta}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि $\\omega$ एकको अवास्तविक घनमूल (Cube Root of Unity: $1 + \\omega + \\omega^2 = 0,\\ \\omega^3 = 1$) हो भने **$(1 + \\omega - \\omega^2)^4 \\cdot \\omega^2$** — अझ सरल: **$(1 + \\omega^2 - \\omega)^3$** को मान कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "If $\\omega$ is a non-real cube root of unity ($1 + \\omega + \\omega^2 = 0$, $\\omega^3 = 1$), evaluate the integer value of **$(1 + \\omega^2 - \\omega)^3$**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: -8,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$1 + \\omega^2 = -\\omega$ राख्दा $(-\\omega - \\omega)^3 = (-2\\omega)^3 = -8\\omega^3 = -8(1) = \\mathbf{-8}$।",
            ),
          ],
          en: [
            p(
              "Substitute $1 + \\omega^2 = -\\omega$: $(-\\omega - \\omega)^3 = (-2\\omega)^3 = -8\\omega^3 = \\mathbf{-8}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-mat-geo-vectors",
    code: "c12-mat-t13-ellipse-hyperbola-eccentricity-tangents",
    titleNe: "NEB कक्षा १२ गणित: Conic Sections (Ellipse र Hyperbola — Eccentricity, Foci र Latus Rectum)",
    titleEn: "NEB Class 12 Maths 13: Ellipse & Hyperbola (Standard Equations, Eccentricity, Foci & Tangents)",
    prefix: "NEB 12 Maths 13: Ellipse, Hyperbola & Eccentricity",
    lessonNe: [
      p(
        "शङ्कुका छेद (**Conic Sections**) अन्तर्गत Eccentricity ($e$) ले वक्रको रूप निर्धारण गर्छ: **$e = 0$ (Circle)**, **$e = 1$ (Parabola)**, **$0 < e < 1$ (Ellipse)**, र **$e > 1$ (Hyperbola)**! NEB कक्षा १२ र IOE परीक्षामा Ellipse र Hyperbola का मानक समीकरणबाट Focus, Directrix, Eccentricity र Latus Rectum निकाल्ने प्रश्न पक्का आउँछ।",
      ),
      m(
        "\\text{Ellipse }(a>b): \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1,\\ e = \\sqrt{1 - \\frac{b^2}{a^2}}; \\qquad \\text{Hyperbola: } \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1,\\ e = \\sqrt{1 + \\frac{b^2}{a^2}}",
      ),
      table(
        [
          "मानक विशेषता",
          "Ellipse ($\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1,\\ a>b$)",
          "Hyperbola ($\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$)",
        ],
        [
          [
            "**Eccentricity ($e$)**",
            "$e = \\sqrt{1 - \\frac{b^2}{a^2}} < 1$ (भित्री चिह्न **$-$**)",
            "$e = \\sqrt{1 + \\frac{b^2}{a^2}} > 1$ (भित्री चिह्न **$+$**)",
          ],
          [
            "**Foci & Directrices**",
            "$(\\pm ae, 0)$ र $x = \\pm \\frac{a}{e}$",
            "$(\\pm ae, 0)$ र $x = \\pm \\frac{a}{e}$",
          ],
          ["**Length of Latus Rectum**", "**$\\frac{2b^2}{a}$**", "**$\\frac{2b^2}{a}$** (दुवैमा उही सूत्र!)"],
          [
            "**Rectangular Hyperbola ($a=b$)**",
            "Circle बन्छ जब $a=b$",
            "$x^2 - y^2 = a^2 \\implies$ Asymptotes $90^\\circ$ र **$e = \\sqrt{2}$**!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Comparing **Ellipse ($0 < e < 1$)** and **Hyperbola ($e > 1$)** side-by-side eliminates sign mix-ups: remember the **sign inside the eccentricity radical is always OPPOSITE** to the sign between $x^2/a^2$ and $y^2/b^2$!",
      ),
      m(
        "b^2 = a^2(1 - e^2)\\ [\\text{Ellipse}], \\qquad b^2 = a^2(e^2 - 1)\\ [\\text{Hyperbola}], \\qquad \\text{Tangent Slope } m:\\ y = mx \\pm \\sqrt{a^2m^2 \\pm b^2}",
      ),
      table(
        ["Conic Check", "Horizontal ($x$-axis major/transverse)", "Vertical ($y$-axis major/transverse)"],
        [
          [
            "**How to Tell Orientation**",
            "Ellipse: larger denominator under $x^2$ ($a>b$). Hyperbola: **$+$ sign** on $x^2$!",
            "Ellipse: larger denominator under $y^2$. Hyperbola: **$+$ sign** on $y^2$!",
          ],
          [
            "**Focal Distance Property**",
            "Sum of distances to foci $= 2a$ constant",
            "Absolute difference of distances to foci $= 2a$ constant",
          ],
          [
            "**Condition of Tangency**",
            "$c^2 = a^2 m^2 + b^2$ (Ellipse)",
            "$c^2 = a^2 m^2 - b^2$ (Hyperbola)",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**Vertical Hyperbola मा कसले $a$ बन्छ — ठूलो अङ्कले कि धनात्मक चिह्नले?**\nEllipse मा सधैँ **ठूलो हर** $a^2$ मानिन्छ (जस्तै $\\frac{x^2}{9}+\\frac{y^2}{25}=1$ मा $a=5$ र Major Axis $y$-axis मा); तर **Hyperbola** मा ठूलो अङ्क होइन, **धनात्मक ($+$) चिह्न** भएको पद $a^2$ र Transverse Axis बन्छ (जस्तै $\\frac{y^2}{9}-\\frac{x^2}{16}=1$ मा $a=3$ र $y$-axis मा)! ",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Eccentricity Sign Memory Trick:**\n- Equation has **`+`** (`Ellipse`): eccentricity formula uses **`-`** -> $e = \\sqrt{1 - b^2/a^2} < 1$.\n- Equation has **`-`** (`Hyperbola`): eccentricity formula uses **`+`** -> $e = \\sqrt{1 + b^2/a^2} > 1$.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** Ellipse $9x^2 + 25y^2 = 225$ को Eccentricity ($e$), Foci र Latus Rectum को लम्बाइ निकाल्नुहोस्।",
      ),
      step(
        1,
        "$225$ ले दुवैतिर भाग गर्दा: $\\frac{x^2}{25} + \\frac{y^2}{9} = 1 \\implies a^2 = 25\\ (a=5)$, $b^2 = 9\\ (b=3)$।",
      ),
      step(
        2,
        "**Eccentricity ($e$)** $= \\sqrt{1 - \\frac{9}{25}} = \\sqrt{\\frac{16}{25}} = \\mathbf{\\frac{4}{5} = 0.8}$।",
      ),
      step(
        3,
        "**Foci** $= (\\pm ae, 0) = (\\pm 5 \\times \\frac{4}{5}, 0) = (\\pm 4, 0)$; **Latus Rectum** $= \\frac{2b^2}{a} = \\frac{2(9)}{5} = \\mathbf{3.6}$।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Find the eccentricity and foci of the hyperbola $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$.",
      ),
      step(1, "Identify $a^2 = 16\\ (a=4)$ and $b^2 = 9\\ (b=3)$."),
      step(
        2,
        "$e = \\sqrt{1 + \\frac{9}{16}} = \\sqrt{\\frac{25}{16}} = \\mathbf{\\frac{5}{4} = 1.25}$, and Foci $= (\\pm ae, 0) = (\\pm 4 \\times \\frac{5}{4}, 0) = \\mathbf{(\\pm 5, 0)}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "दीर्घवृत्त (**Ellipse**) $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ को **Latus Rectum को लम्बाइ** कति एकाइ हुन्छ? (दशमलवमा दिनुहोस्, जस्तै `3.6`)",
        ),
      ],
      en: [
        p(
          "Calculate the length of the **Latus Rectum** of the ellipse $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ (answer as a decimal).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 3.6,
        tolerance: 0.05,
        explanation: {
          ne: [
            p(
              "$a = 5,\\ b^2 = 9 \\implies \\text{Latus Rectum} = \\frac{2b^2}{a} = \\frac{2 \\times 9}{5} = \\frac{18}{5} = \\mathbf{3.6}$।",
            ),
          ],
          en: [
            p(
              "$a = 5,\\ b^2 = 9 \\implies \\text{Latus Rectum} = \\frac{2b^2}{a} = \\frac{18}{5} = \\mathbf{3.6}$.",
            ),
          ],
        },
      },
    },
  },
];

/**
 * Wave 22 (Part B) — 8 SEE Grade 10 core problem-solving topics (Compulsory Math 6 + Compulsory Science 2).
 */
export const SEE_WAVE22_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "math-03-growth-depreciation",
    code: "see-math-t3-compound-population-growth-depreciation-word",
    titleNe: "SEE अनिवार्य गणित: जनसंख्या वृद्धि र ह्रासकट्टी (Compound Growth & Depreciation)",
    titleEn: "SEE Compulsory Maths 3: Compound Population Growth & Machine Depreciation Word Problems",
    prefix: "SEE Maths 3: Compound Growth & Depreciation",
    lessonNe: [
      p(
        "SEE कक्षा १० अनिवार्य गणितको **Compound Growth & Depreciation** एकाइबाट हरेक वर्ष **जनसंख्या वृद्धि ($+$ चिह्न)**, बसाइँसराइ (Out/In-migration) र मेसिन/सवारी साधनको **ह्रासकट्टी ($-$ चिह्न)** सम्बन्धी ४ अङ्कको प्रश्न आउँछ!",
      ),
      m("P_T = P_0\\left(1 + \\frac{R}{100}\\right)^T, \\qquad V_T = V_0\\left(1 - \\frac{R}{100}\\right)^T"),
      table(
        ["अवस्था", "लागू हुने सूत्र", "SEE परीक्षामा ध्यान दिनुपर्ने बुँदा"],
        [
          [
            "**1. समान वृद्धि दर $R\\%$ ($T$ वर्ष)**",
            "$P_T = P_0\\left(1 + \\frac{R}{100}\\right)^T$",
            "$T$ वर्ष **अगाडि** सोधे $P_0$ निकाल्नुहोस्, **पछाडि** सोधे $P_T$!",
          ],
          [
            "**2. फरक वार्षिक दर ($R_1, R_2, R_3$)**",
            "$P = P_0\\left(1 + \\frac{R_1}{100}\\right)\\left(1 + \\frac{R_2}{100}\\right)\\left(1 + \\frac{R_3}{100}\\right)$",
            "प्रत्येक वर्ष फरक दर हुँदा कोष्ठक गुणा गर्नुहोस्",
          ],
          [
            "**3. बसाइँसराइ / मृत्यु घट्दा**",
            "सूत्र गणनापछि: $+\\text{In-migrants} - \\text{Out-migrants}$",
            "अन्तिम वर्ष बसाइँ सरेकालाई **चक्रवृद्धि पछि** जोड्ने वा घटाउने!",
          ],
          [
            "**4. ह्रासकट्टी (Depreciation)**",
            "$V_T = V_0\\left(1 - \\frac{R}{100}\\right)^T$; **Depreciation Amount** $= V_0 - V_T$",
            "स्कूटर/ल्यापटप मूल्य घट्दा सधैँ **$-$** चिह्न लगाउनुहोस्",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "SEE Class 10 tests geometric **Population Growth** (`+ R%` per year, optionally including migration) and **Compound Depreciation** (`- R%` per year on machinery, vehicles, or electronics)—identical formulas with opposite signs!",
      ),
      m(
        "\\text{Total Depreciation Amount} = V_0 - V_T = V_0\\left[1 - \\left(1 - \\frac{R}{100}\\right)^T\\right]",
      ),
      table(
        ["Word Clue", "Which Variable Is Unknown?", "Algebraic Operation"],
        [
          [
            "*'Present population is... what was it 2 years ago?'*",
            "**$P_0$** is unknown ($P_T$ is given!)",
            "Divide by $\\left(1 + \\frac{R}{100}\\right)^2$, do NOT subtract directly!",
          ],
          [
            "*'After 2 years at 10%, 500 people left...'*",
            "Apply migration AFTER compounding",
            "$P_{\\text{final}} = P_0(1.10)^2 - 500$",
          ],
          [
            "*'Sold after 3 years at 20% loss/yr'*",
            "Compute $V_3 = V_0(0.8)^3$",
            "Depreciation loss $= V_0 - V_3$",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**'२ वर्ष अघिको जनसंख्या' निकाल्दा कहिल्यै ह्रास ($1 - R\\%$) सूत्र नलगाउनुहोस्!**\nयदि २ वर्ष पहिलेदेखि १०% ले **बढेर** आज $P_T = 12,100$ पुगेको हो भने २ वर्ष अघिको मान $P_0 = \\frac{12,100}{(1 + 0.10)^2} = \\mathbf{10,000}$ हुन्छ — झुक्किएर $12,100(1 - 0.10)^2 = 9,801$ नगर्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Fast Decimal Multiplier Method:**\nTreat $10\\%$ growth as $\\times 1.1$, $10\\%$ depreciation as $\\times 0.9$, and $20\\%$ depreciation as $\\times 0.8$ — avoiding messy fraction arithmetic under exam time pressure!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** एउटा मोटरसाइकल **रु. २,५०,०००** मा किनेर वार्षिक **१०% को दरले चक्रवृद्धि ह्रासकट्टी** हुँदा **२ वर्षपछि** यसको मूल्य कति हुन्छ?",
      ),
      step(1, "$V_0 = \\text{Rs } 2,50,000,\\ R = 10\\%,\\ T = 2$ वर्ष।"),
      step(
        2,
        "$V_2 = 2,50,000\\left(1 - \\frac{10}{100}\\right)^2 = 2,50,000 \\times (0.9)^2 = 2,50,000 \\times 0.81 = \\mathbf{\\text{रु. } 2,02,500}$।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** A town's population grows at $5\\%$ annually for 2 years from $40,000$, and at the end of year 2, $400$ residents move in. Find the final population.",
      ),
      step(1, "Natural growth: $40,000 \\times (1.05)^2 = 40,000 \\times 1.1025 = 44,100$."),
      step(2, "Add incoming migrants at end of year 2: $44,100 + 400 = \\mathbf{44,500}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "कुनै मेसिनको प्रारम्भिक मूल्य **रु. १,००,०००** छ। यदि यसको मूल्य वार्षिक **२०% को दरले चक्रवृद्धि ह्रास (Depreciation)** हुँदै जान्छ भने **२ वर्षपछि** उक्त मेसिनको मूल्य (रु. मा) कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "A printing machine costs **Rs 1,00,000** when new and depreciates at a compound rate of **20% per annum**. What is its depreciated value after **2 years** (in Rs)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 64000,
        tolerance: 0,
        unit: "Rs",
        explanation: {
          ne: [
            p(
              "$V_2 = 1,00,000 \\times \\left(1 - \\frac{20}{100}\\right)^2 = 1,00,000 \\times (0.8)^2 = 1,00,000 \\times 0.64 = \\mathbf{\\text{रु. } 64,000}$।",
            ),
          ],
          en: [p("$V_2 = 1,00,000 \\times (0.8)^2 = \\mathbf{\\text{Rs } 64,000}$.")],
        },
      },
    },
  },
  {
    parentCode: "math-04-currency-exchange",
    code: "see-math-t4-money-exchange-devaluation-commission-nepal",
    titleNe: "SEE अनिवार्य गणित: मुद्रा विनिमय (Buying/Selling Rate), कमिसन र अवमूल्यन (Devaluation)",
    titleEn:
      "SEE Compulsory Maths 4: Money Exchange (Buying vs Selling Rate), Commission & Currency Devaluation",
    prefix: "SEE Maths 4: Money Exchange & Devaluation",
    lessonNe: [
      p(
        "नेपाल राष्ट्र बैंकको विनिमय तालिकामा **Buying Rate (खरिद दर)** र **Selling Rate (बिक्री दर)** सधैँ बैंकको दृष्टिकोणबाट दिइन्छ! विदेश जाँदा विदेशी मुद्रा *किन्न* ग्राहकले **Selling Rate** तिर्नुपर्छ र विदेशबाट कमाएको डलर बैंकलाई *बेच्न* **Buying Rate** पाइन्छ!",
      ),
      table(
        ["लेनदेन / शब्द", "बैंकको दृष्टिकोण", "कुन दर प्रयोग गर्ने?"],
        [
          [
            "**1. ग्राहकले रु. दिएर Dollar किन्ने**",
            "बैंकले डलर **बेच्दैछ (Bank Sells)**",
            "**Selling Rate** (प्रायः अलि महँगो दर)",
          ],
          [
            "**2. ग्राहकले Dollar दिएर रु. साट्ने**",
            "बैंकले डलर **किन्दैछ (Bank Buys)**",
            "**Buying Rate** (प्रायः अलि कम दर)",
          ],
          [
            "**3. मुद्रा अवमूल्यन (Devaluation $d\\%$)**",
            "नेपाली मुद्रा विदेशी मुद्राको तुलनामा कमजोर हुनु (`Rs/USD` दर **बढ्छ**!)",
            "नयाँ दर $= \\text{पुरानो दर} \\times \\left(1 + \\frac{d}{100}\\right)$",
          ],
          [
            "**4. मुद्रा अधिमूल्यन (Revaluation $r\\%$)**",
            "नेपाली मुद्रा बलियो हुनु (`Rs/USD` दर **घट्छ**!)",
            "नयाँ दर $= \\text{पुरानो दर} \\times \\left(1 - \\frac{r}{100}\\right)$",
          ],
        ],
      ),
      m(
        "\\text{New Exchange Rate after } d\\%\\text{ Devaluation} = R_{\\text{old}}\\left(1 + \\frac{d}{100}\\right)",
      ),
    ],
    lessonEn: [
      p(
        "Currency rates quoted by banks always represent the **bank's side**: if you exchange **NPR -> USD**, the bank is **selling USD** (**Selling Rate**); if you cash out **USD -> NPR**, the bank is **buying USD** (**Buying Rate**). **Devaluation** weakens NPR (`more NPR per 1 USD`), while **Revaluation** strengthens it!",
      ),
      table(
        ["Scenario", "Bank Rate / Formula", "Chain Rule Check"],
        [
          [
            "**Convert Rs -> Foreign Currency**",
            "Divide by **Selling Rate** (wait: charge bank **commission %** before or after as stated!)",
            "Always verify: $1\\text{ USD} \\approx \\text{Rs } 135$, so Rs divided by 135 gives fewer USD!",
          ],
          [
            "**Devaluation of NPR by $10\\%$**",
            "Old `Rs 120 = 1 USD` becomes `120 × 1.10 = Rs 132 = 1 USD`",
            "Wait: export receipts in NPR **rise** by $10\\%$!",
          ],
          [
            "**Chain Rule (Trip Routing)**",
            "Align currencies vertically (`a NPR = b USD`, `c USD = d GBP`) and multiply cross-canceling units!",
            "Eliminates multiply-vs-divide errors!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**अवमूल्यन (Devaluation) मा `-` चिह्न नराख्नुहोस्!**\nधेरै विद्यार्थीले 'अवमूल्यन' सुन्नेबित्तिकै दर घटाउँछन् (`120 - 10%`) — तर नेपाली रुपैयाँ कमजोर हुँदा **१ डलर किन्न पहिलेभन्दा धेरै नेपाली रुपैयाँ लाग्छ**, त्यसैले विनिमय दर (`Rs प्रति डलर`) **बढ्छ (`+`)**!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Buying vs Selling Golden Rule:**\nCommercial banks **always buy low and sell high** (`Buying Rate < Selling Rate`)—the small spread covers bank service costs.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (SEE ४ अङ्क):** $1\\text{ USD} = \\text{रु. } 130$ हुँदा एक व्यापारीले $2,000\\text{ USD}$ किन्यो। अर्को दिन नेपाली मुद्रा **१०% ले अवमूल्यन (Devalued)** भयो र उसले सबै डलर नेपाली रुपैयाँमा साट्यो भने कति **नाफा** भयो (कुनै कमिसन नलिई)?",
      ),
      step(1, "सुरु लागत $= 2,000 \\times 130 = \\text{रु. } 2,60,000$।"),
      step(
        2,
        "१०% अवमूल्यनपछिको नयाँ विनिमय दर $= 130 \\times \\left(1 + \\frac{10}{100}\\right) = \\text{रु. } 143/\\text{USD}$।",
      ),
      step(
        3,
        "अन्तिम रकम $= 2,000 \\times 143 = \\text{रु. } 2,86,000 \\implies$ कुल नाफा $= 2,86,000 - 2,60,000 = \\mathbf{\\text{रु. } 26,000}$।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Bank quotes `$1 USD = Buying Rs 132, Selling Rs 134`. How much NPR is required to purchase **$500 USD** including a **2% bank commission**?",
      ),
      step(
        1,
        "Customer buys USD -> use **Selling Rate (Rs 134)**: Base NPR $= 500 \\times 134 = \\text{Rs } 67,000$.",
      ),
      step(
        2,
        "Add $2\\%$ commission ($0.02 \\times 67,000 = \\text{Rs } 1,340$): Total $= 67,000 + 1,340 = \\mathbf{\\text{Rs } 68,340}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि विनिमय दर $1\\text{ USD} = \\text{रु. } 130$ रहेको बेला नेपाली रुपैयाँ **१०% ले अवमूल्यन (Devalued)** भयो भने अब $1\\text{ USD}$ को नयाँ विनिमय दर (रु. मा) कति पुग्छ?",
        ),
      ],
      en: [
        p(
          "If the exchange rate is **$1\\text{ USD} = \\text{Rs } 130$** and the Nepali Rupee is **devalued by 10%** against the US Dollar, what is the new value of **$1\\text{ USD}$ in Rs**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 143,
        tolerance: 0,
        unit: "Rs",
        explanation: {
          ne: [
            p(
              "अवमूल्यनले १ डलर बराबर नेपाली रुपैयाँको मान बढाउँछ: $\\text{नयाँ दर} = 130 \\times \\left(1 + \\frac{10}{100}\\right) = 130 \\times 1.1 = \\mathbf{\\text{रु. } 143}$।",
            ),
          ],
          en: [
            p(
              "Devaluing NPR makes each USD cost more NPR: $\\text{New Rate} = 130(1 + 0.10) = \\mathbf{\\text{Rs } 143}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "math-07-quadratic-equations",
    code: "see-math-t5-quadratic-discriminant-word-problems",
    titleNe: "SEE अनिवार्य गणित: द्विघात समीकरण (Quadratic Formula, Discriminant र उमेर/अङ्क समस्या)",
    titleEn: "SEE Compulsory Maths 5: Quadratic Formula, Nature of Roots & SEE Age/Number Word Problems",
    prefix: "SEE Maths 5: Quadratic Formula & Word Problems",
    lessonNe: [
      p(
        "SEE कक्षा १० अनिवार्य गणितमा **$ax^2 + bx + c = 0$ ($a \\neq 0$)** बाट उमेर, दुई–अङ्कको संख्या, आयताकार जग्गा वा गति–समयका ४ अङ्कका प्रश्न अनिवार्य आउँछन्! मूल पत्ता लगाउन Factorization वा **श्रीधराचार्य / Quadratic Formula** प्रयोग हुन्छ।",
      ),
      m(
        "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}, \\qquad D = b^2 - 4ac, \\qquad \\alpha + \\beta = -\\frac{b}{a},\\quad \\alpha\\beta = \\frac{c}{a}",
      ),
      table(
        ["Discriminant ($D = b^2 - 4ac$)", "मूलहरू (Roots) को प्रकृति", "SEE शब्द–समस्या अनुवाद नियम"],
        [
          [
            "**$D > 0$** (र Perfect Square भए Rational)",
            "दुई अलग वास्तविक मूल (**Real & Unequal**)",
            "**'दुई–अङ्कको संख्या'** $= \\mathbf{10x + y}$ (अङ्क उल्टाउँदा $10y + x$)!",
          ],
          [
            "**$D = 0$**",
            "दुई **बराबर** वास्तविक मूल ($x = -\\frac{b}{2a}$)",
            "**'लगातार प्राकृतिक संख्या'** $= x,\\ x+1$ (`लगातार जोड/बिजोर = x, x+2`)",
          ],
          [
            "**$D < 0$**",
            "कुनै वास्तविक मूल छैन (**Imaginary**)",
            "उमेर, लम्बाइ वा गति कहिल्यै **ऋणात्मक** नहुने भएकाले Negative मान छोड्ने!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Every quadratic word problem in **SEE Class 10 Maths** converts relationships (two-digit numbers, areas, ages, speed differences) into $ax^2 + bx + c = 0$, solved via factoring or the **Quadratic Formula**, while the **Discriminant ($D = b^2 - 4ac$)** characterizes the roots.",
      ),
      table(
        ["Word Phrase", "Exact Algebra Setup", "Sanity Check"],
        [
          [
            "*Two-digit number with product of digits $12$*",
            "Let tens = $x$, units = $y$; number = **$10x + y$**, reversed = **$10y + x$**",
            "Exclude $x < 1$ or $x > 9$ since digits stay between 0–9",
          ],
          [
            "*Rectangle length exceeds width by 4 m; Area = $60\\text{ m}^2$*",
            "Width = $x$, Length = $x + 4 \\implies x(x + 4) = 60$",
            "Discard negative root $x = -10$; keep $x = 6\\text{ m}$",
          ],
          [
            "*Sum and product of roots*",
            "$\\alpha + \\beta = -b/a,\\quad \\alpha\\beta = c/a$",
            "Verify found roots match $-b/a$ cleanly!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**'दुई–अङ्कको संख्या' लाई $xy$ होइन, $10x + y$ लेख्नुहोस्!**\nदहाइ अङ्क $x$ र एकाइ अङ्क $y$ भएमा $xy$ भन्नाले गुणनफल बुझिन्छ; वास्तविक संख्या सधैँ **$10x + y$** र अङ्क उल्टाउँदा बन्ने संख्या **$10y + x$** हुन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Fast Root-Sum Verification:**\nBefore moving on in any quadratic problem, mentally multiply your two roots (`= c/a`) and add them (`= -b/a`)—both checks take 3 seconds and catch sign flips instantly!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (SEE ४ अङ्क):** एउटा आयताकार खेतको लम्बाइ चौडाइभन्दा **$5\\text{ m}$ बढी** छ र क्षेत्रफल **$84\\text{ m}^2$** छ भने खेतको चौडाइ र परिमिति निकाल्नुहोस्।",
      ),
      step(1, "मानौँ चौडाइ $= x\\text{ m} \\implies$ लम्बाइ $= (x + 5)\\text{ m}$।"),
      step(2, "क्षेत्रफल: $x(x + 5) = 84 \\implies x^2 + 5x - 84 = 0 \\implies (x + 12)(x - 7) = 0$।"),
      step(
        3,
        "लम्बाइ ऋणात्मक नहुने भएकाले $x = \\mathbf{7\\text{ m}}$ (चौडाइ), लम्बाइ $= 12\\text{ m}$ -> परिमिति $= 2(12 + 7) = \\mathbf{38\\text{ m}}$!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Two consecutive **positive odd integers** have a product of **$63$**. Set up and solve the quadratic equation.",
      ),
      step(1, "Let integers be $x$ and $x + 2$: $x(x + 2) = 63 \\implies x^2 + 2x - 63 = 0$."),
      step(2, "Factor: $(x + 9)(x - 7) = 0$. Since positive is required, integers are **$7$ and $9$**."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "दोहोरिएका (Equal & Real) मूल हुनका लागि द्विघात समीकरण **$x^2 - 6x + k = 0$** मा **$k$** को मान कति हुनुपर्छ?",
        ),
      ],
      en: [
        p(
          "For the quadratic equation **$x^2 - 6x + k = 0$** to have **equal real roots**, what must be the value of **$k$**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 9,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "बराबर मूलका लागि $D = b^2 - 4ac = 0 \\implies (-6)^2 - 4(1)(k) = 0 \\implies 36 = 4k \\implies k = \\mathbf{9}$।",
            ),
          ],
          en: [
            p(
              "Equal roots require $D = b^2 - 4ac = 0 \\implies (-6)^2 - 4(1)k = 0 \\implies 36 = 4k \\implies k = \\mathbf{9}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "math-12-circles",
    code: "see-math-t6-circle-theorems-cyclic-quadrilateral-tangents",
    titleNe: "SEE अनिवार्य गणित: वृत्त प्रमेय (Central/Inscribed Angles, Cyclic Quadrilateral र Tangent)",
    titleEn: "SEE Compulsory Maths 6: Circle Theorems, Cyclic Quadrilaterals & Tangent Angles",
    prefix: "SEE Maths 6: Cyclic Quads & Circle Theorems",
    lessonNe: [
      p(
        "SEE कक्षा १० अनिवार्य गणितको ज्यामिति खण्डमा **Circle Theorems** बाट प्रयोगात्मक प्रमाण (Out-theorem ४–५ अङ्क) र कोण गणना (२ अङ्क) अनिवार्य आउँछन्! मुख्य ५ साध्यहरू जान्दा ९५% वृत्तका प्रश्न सहजै हल हुन्छन्।",
      ),
      table(
        ["वृत्त साध्य (Circle Theorem)", "गणितीय सम्बन्ध", "कति बेला प्रयोग गर्ने?"],
        [
          [
            "**1. Central vs Inscribed Angle**",
            "एउटै चापमा आधारित केन्द्रिय कोण $= 2 \\times$ परिधि कोण ($\\angle AOB = 2\\angle ACB$)",
            "केन्द्र $O$ बाट बन्ने कोण र परिधिको कोण तुलना गर्दा",
          ],
          [
            "**2. Angle in Semicircle**",
            "व्यासमा (Diameter) बन्ने परिधि कोण सधैँ **$90^\\circ$** हुन्छ!",
            "चित्रमा व्यास देखे तुरुन्त $90^\\circ$ त्रिभुज चिन्नुहोस्",
          ],
          [
            "**3. Same-Segment Inscribed Angles**",
            "एउटै चाप/खण्डमा बन्ने सबै परिधि कोण **बराबर** हुन्छन्",
            "Bow-tie / Butterfly आकारका वृत्त कोण बराबर देखाउँदा",
          ],
          [
            "**4. Cyclic Quadrilateral**",
            "१) सम्मुख कोणको योग **$180^\\circ$** ($\\angle A + \\angle C = 180^\\circ$); २) बाहिरी कोण $=$ भित्री सम्मुख कोण",
            "चारवटै शीर्षबिन्दु वृत्तमाथि छुँदा",
          ],
          [
            "**5. Radius $\\perp$ Tangent & Alternate Segment**",
            "स्पर्शरेखा र अर्धव्यासबीच **$90^\\circ$**; बाहिरी बिन्दुबाट खिचिएका २ स्पर्शरेखा **बराबर**",
            "स्पर्शबिन्दुमा $90^\\circ$ वा **Alternate Segment Theorem**",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Mastering **5 core Circle Theorems** unlocks nearly every SEE Grade 10 Geometry proof and angle-chasing rider: **Central Angle = $2\\times$ Inscribed**, **Semicircle = $90^\\circ$**, **Same-Arc Angles Equal**, **Cyclic Opposite Angles = $180^\\circ$**, and **Radius $\\perp$ Tangent ($90^\\circ$)**.",
      ),
      table(
        ["Theorem", "Instant Equation", "Classic Geometry Trap"],
        [
          [
            "**Center vs Circumference**",
            "$\\text{Central} = 2 \\times \\text{Inscribed}$",
            "Check BOTH angles open onto the **SAME arc**! For reflex center angle $>180^\\circ$, divide reflex angle by $2$!",
          ],
          [
            "**Cyclic Quadrilateral**",
            "$\\angle A + \\angle C = 180^\\circ$; $\\angle_{\\text{ext}} = \\angle_{\\text{opp int}}$",
            "Not every quadrilateral inside a circle is cyclic unless **ALL 4 vertices lie on the circumference**!",
          ],
          [
            "**Two Tangents From External $P$**",
            "$PA = PB$ and $\\angle OAP = \\angle OBP = 90^\\circ$",
            "$\\angle APB + \\angle AOB = 180^\\circ$ (supplementary!)",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**चित्रमा Cyclic Quadrilateral चिन्ने मुख्य शर्त:**\nयदि चतुर्भुजको एउटा शीर्षबिन्दु वृत्तको **केन्द्र ($O$)** मा छ र बाँकी ३ मात्र परिधिमा छन् भने त्यो **Cyclic Quadrilateral होइन** (ती कोणको जोड $180^\\circ$ मान्न पाइँदैन — चारवटै शीर्षबिन्दु परिधिमै हुनुपर्छ)!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**External Point Tangents Angle Shortcut:**\nWhen two tangents meet at angle $\\theta$ outside a circle, the central angle between the two radii equals **$180^\\circ - \\theta$** instantly because $OAPB$ has two $90^\\circ$ angles!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** वृत्तको परिधिमाथि $A, B, C, D$ क्रमशः रहेर Cyclic Quadrilateral $ABCD$ बनेको छ। यदि $\\angle A = (2x + 10)^\\circ$ र सम्मुख $\\angle C = (3x + 20)^\\circ$ छ भने $x$ र $\\angle A$ निकाल्नुहोस्।",
      ),
      step(1, "Cyclic Quadrilateral का सम्मुख कोणको योग $180^\\circ$: $(2x + 10) + (3x + 20) = 180^\\circ$।"),
      step(2, "$5x + 30 = 180 \\implies 5x = 150 \\implies x = \\mathbf{30^\\circ}$।"),
      step(
        3,
        "$\\angle A = 2(30) + 10 = \\mathbf{70^\\circ}$ (र $\\angle C = 110^\\circ$ -> $70 + 110 = 180^\\circ$)!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Diameter $AB$ of a circle with center $O$ forms $\\triangle ABC$ with $C$ on the circumference. If $\\angle BAC = 34^\\circ$, find $\\angle ABC$.",
      ),
      step(1, "Angle in a semicircle $= 90^\\circ \\implies \\angle ACB = 90^\\circ$."),
      step(
        2,
        "In $\\triangle ABC$: $\\angle ABC = 180^\\circ - (90^\\circ + 34^\\circ) = \\mathbf{56^\\circ}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "केन्द्र $O$ भएको वृत्तमा चाप $AB$ ले केन्द्रमा बनाएको कोण **$\\angle AOB = 136^\\circ$** छ भने सोही चाप $AB$ ले परिधिमा बनाउने कोण **$\\angle ACB$ (डिग्रीमा)** कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "In a circle with center $O$, an arc $AB$ subtends central angle **$\\angle AOB = 136^\\circ$**. Find the inscribed angle **$\\angle ACB$** subtended by the same arc on the remaining circumference (in degrees).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 68,
        tolerance: 0,
        unit: "deg",
        explanation: {
          ne: [
            p(
              "परिधि कोण केन्द्रिय कोणको आधा हुन्छ: $\\angle ACB = \\frac{1}{2}\\angle AOB = \\frac{136^\\circ}{2} = \\mathbf{68^\\circ}$।",
            ),
          ],
          en: [
            p(
              "Inscribed angle equals half the central angle on the same arc: $136^\\circ / 2 = \\mathbf{68^\\circ}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "math-13-trigonometry",
    code: "see-math-t7-height-distance-elevation-depression-problems",
    titleNe: "SEE अनिवार्य गणित: उचाइ र दूरी (Angle of Elevation, Depression र दुई-बिन्दु प्रश्न)",
    titleEn: "SEE Compulsory Maths 7: Height & Distance Word Problems (Elevation & Depression Angles)",
    prefix: "SEE Maths 7: Height, Distance & Elevation",
    lessonNe: [
      p(
        "SEE अनिवार्य गणितमा **Height and Distance** बाट धरहरा, रुख भाँचिएको, नदी चौडाइ वा मीनारमाथि देखिएको झन्डा सम्बन्धी ४–५ अङ्कको प्रश्न पक्का आउँछ! सही **चित्र (Diagram)** बनाउनासाथ केवल `$\\tan\\theta = \\frac{p}{b}$` वा `$\\sin\\theta = \\frac{p}{h}$` बाट उत्तर निस्कन्छ!",
      ),
      table(
        ["मानक कोण", "$\\sin\\theta$", "$\\cos\\theta$", "$\\tan\\theta$"],
        [
          ["**$30^\\circ$**", "$1/2$", "$\\sqrt{3}/2$", "**$1/\\sqrt{3}$**"],
          ["**$45^\\circ$**", "$1/\\sqrt{2}$", "$1/\\sqrt{2}$", "**$1$** (क्षैतिज र ठाडो **बराबर!**)"],
          ["**$60^\\circ$**", "$\\sqrt{3}/2$", "$1/2$", "**$\\sqrt{3}$**"],
        ],
      ),
      m(
        "\\text{Alternate Angles: } \\angle\\text{ of Depression} = \\angle\\text{ of Elevation}, \\qquad \\tan 45^\\circ = 1 \\implies \\text{Height} = \\text{Base}",
      ),
    ],
    lessonEn: [
      p(
        "**Angle of Elevation** looks **upward** from the horizontal eye-line; **Angle of Depression** looks **downward** from the upper horizontal—and by alternate interior angles, they are **equal**! Always draw the **man's height** separately when eye height (e.g., $1.5\\text{ m}$) is specified.",
      ),
      table(
        ["Classic SEE Scenario", "Right-Triangle Setup", "Smart Shortcut"],
        [
          [
            "**Broken Tree / Pole**",
            "Standing part $p$ + broken top leaning as hypotenuse $h$ -> **Total height $= p + h$**",
            "Use $\\tan\\theta$ for $p$ and $\\cos\\theta$ for $h$, then ADD $p + h$!",
          ],
          [
            "**Observer Moves Closer ($30^\\circ \\to 60^\\circ$)**",
            "Draw two right triangles sharing height $H$; closer point ALWAYS has the **LARGER angle** ($60^\\circ$)",
            "Distance moved $= H(\\cot 30^\\circ - \\cot 60^\\circ) = \\frac{2H}{\\sqrt{3}}$!",
          ],
          [
            "**Two-Height Observer ($1.5\\text{ m}$ tall)**",
            "Use $(H - 1.5)$ as vertical opposite side, then add $1.5\\text{ m}$ back at end!",
            "Ignoring observer's eye height is the #1 SEE deduction error",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**रुख/खम्बा भाँचिँदा कुल उचाइ निकाल्ने र Observer को उचाइ नबिर्सनुहोस्:**\n१) हावाहुरीले भाँचिएको रुखको भुइँमा टेकेको टुप्पा Hypotenuse ($h$) हो र उभिएको भाग $p$ हो -> मूल रुखको उचाइ **$p + h$** निकाल्नै पर्छ! २) नजिक जाँदा उन्नतांश कोण ($30^\\circ \\to 60^\\circ$) सधैँ **बढ्छ**!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Instant $45^\\circ$ Ground Rule:**\nWhenever any angle is **$45^\\circ$**, immediately mark **vertical height $=$ horizontal shadow/distance**—cutting half the algebra right away!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** जमिनबाट हेर्दा एउटा **$20\\text{ m}$** अग्लो घरको छतको उन्नतांश कोण **$45^\\circ$** छ र यदि दर्शक मीनारबाट टाढा सरेमा कोण घटेर **$30^\\circ$** हुन्छ भने दर्शन बिन्दु कति दूरी टाढा सरेको होला ($\\sqrt{3} \\approx 1.732$)?",
      ),
      step(
        1,
        "$45^\\circ$ मा पहिलो क्षैतिज दूरी $x_1$: $\\tan 45^\\circ = \\frac{20}{x_1} \\implies x_1 = \\mathbf{20\\text{ m}}$।",
      ),
      step(
        2,
        "$30^\\circ$ मा कुल दूरी $x_2$: $\\tan 30^\\circ = \\frac{20}{x_2} \\implies \\frac{1}{\\sqrt{3}} = \\frac{20}{x_2} \\implies x_2 = 20\\sqrt{3} \\approx 34.64\\text{ m}$।",
      ),
      step(3, "सरेको दूरी $= x_2 - x_1 = 34.64 - 20 = \\mathbf{14.64\\text{ m}}$।"),
    ],
    exampleEn: [
      p(
        "**Problem:** From a point **$30\\text{ m}$** away from the base of a vertical flagpole, the angle of elevation of its top is **$60^\\circ$**. Find the height of the flagpole ($\\sqrt{3} = 1.73$).",
      ),
      step(1, "Apply $\\tan 60^\\circ = \\frac{\\text{Height}}{30}$."),
      step(2, "$\\text{Height} = 30 \\times \\sqrt{3} = 30 \\times 1.73 = \\mathbf{51.9\\text{ m}}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "सूर्यको किरणले **$45^\\circ$** को उन्नतांश कोण बनाउँदा एउटा धरहराको जमिनमा बनेको छायाको लम्बाइ **$48\\text{ m}$** छ भने उक्त धरहराको उचाइ (मिटरमा) कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "When the Sun's angle of elevation is **$45^\\circ$**, a tower casts a horizontal shadow of **$48\\text{ m}$** on level ground. What is the height of the tower (in meters)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 48,
        tolerance: 0,
        unit: "m",
        explanation: {
          ne: [
            p(
              "$\\tan 45^\\circ = \\frac{h}{48} \\implies 1 = \\frac{h}{48} \\implies h = \\mathbf{48\\text{ m}}$।",
            ),
          ],
          en: [p("$\\tan 45^\\circ = \\frac{h}{48} = 1 \\implies h = \\mathbf{48\\text{ m}}$.")],
        },
      },
    },
  },
  {
    parentCode: "math-15-probability",
    code: "see-math-t8-probability-tree-diagram-dependent-events",
    titleNe: "SEE अनिवार्य गणित: सम्भाव्यता (Tree Diagram, Independent vs Dependent Events र Cards)",
    titleEn: "SEE Compulsory Maths 8: Probability Tree Diagrams, Independent vs Dependent Events & Cards",
    prefix: "SEE Maths 8: Probability Trees & Dependent Events",
    lessonNe: [
      p(
        "SEE अनिवार्य गणितमा ४ अङ्कको प्रश्न **Tree Diagram (वृक्ष चित्र)** बनाएर बिना प्रतिस्थापन (**Without Replacement — Dependent Events**) र प्रतिस्थापन सहित (**With Replacement — Independent Events**) २–२ बल वा तास झिक्दा हुने सम्भाव्यता निकाल्न सोधिन्छ!",
      ),
      m(
        "P(A \\cap B) = P(A)\\cdot P(B)\\ [\\text{Independent}], \\qquad P(A \\cap B) = P(A)\\cdot P(B\\mid A)\\ [\\text{Dependent}]",
      ),
      table(
        ["अवस्था / तास तथ्य", "मुख्य नियम", "SEE परीक्षा उदाहरण"],
        [
          [
            "**1. With Replacement**",
            "पहिलो बल झिकेर **फिर्ता** हालिने हुनाले दोस्रो झिक्न कुल संख्या **बदलिँदैन**",
            "$5$ रातो र $3$ नीलोबाट क्रमशः २ रातो: $\\frac{5}{8} \\times \\frac{5}{8} = \\frac{25}{64}$",
          ],
          [
            "**2. Without Replacement**",
            "फिर्ता **नहालिने** हुनाले दोस्रो चरणमा **अंश र हर दुवै $1$ घट्छ!**",
            "२ रातो: $\\frac{5}{8} \\times \\frac{4}{7} = \\frac{20}{56} = \\frac{5}{14}$",
          ],
          [
            "**3. कम्तीमा एक (`At least one`)**",
            "सबै केस जोड्नुभन्दा **`1 - P(None)`** प्रयोग गर्नुहोस्!",
            "$P(\\text{कम्तीमा १ रातो}) = 1 - P(\\text{दुवै नीलो})$",
          ],
          [
            "**4. ५२ तास (Playing Cards)**",
            "२६ रातो (Heart/Diamond), २६ कालो (Club/Spade); **१२ Face Cards (J, Q, K)**; **४ Ace**",
            "Ace र Face Card **Mutually Exclusive** हुन् ($4 + 12 = 16$)!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Probability Tree Diagrams** visualize multi-stage experiments clearly: multiply probabilities **along branches (`AND`)**, and add probabilities **across matching end outcomes (`OR`)**. Watch closely whether draws occur **With Replacement** or **Without Replacement**!",
      ),
      table(
        ["Tree Diagram Rule", "Mathematical Meaning", "Double-Check Identity"],
        [
          [
            "**Sum at Every Branch Node**",
            "Sibling branches from any dot ALWAYS sum to **$1$**",
            "$P(R) + P(B) = 1$ at root AND at every 2nd-level node",
          ],
          [
            "**'One Red and One Blue' (Order Unspecified)**",
            "Count BOTH paths: **$(R \\to B) + (B \\to R)$**!",
            "Forgetting reverse order $(B \\to R)$ halves the answer!",
          ],
          [
            "**Mutually Exclusive (`OR`)**",
            "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
            "$P(\\text{King or Heart}) = \\frac{4}{52} + \\frac{13}{52} - \\frac{1}{52} = \\frac{16}{52}$",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**'एउटा रातो र एउटा कालो' vs 'पहिलो रातो र दोस्रो कालो'!**\nयदि क्रम नतोकी **'एउटा रातो र एउटा कालो'** भनियो भने **दुवै क्रम ($P(R, B) + P(B, R)$)** जोड्नुपर्छ; केवल एउटा मात्र गुणा गरेर नछोड्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Remember 'Ace' Is NOT a Face Card in SEE:**\nOnly **Jack, Queen, and King** ($3 \\times 4 = 12$ cards) are **Face Cards**. An **Ace** is NOT a face card—useful when computing $P(\\text{Face or Ace}) = \\frac{12+4}{52} = \\frac{16}{52} = \\frac{4}{13}$!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (SEE ४ अङ्क):** एउटा झोलामा **६ वटा सेतो** र **४ वटा कालो** बल छन्। एकपछि अर्को गरी **बिना प्रतिस्थापन (Without Replacement)** दुई बल झिक्दा **(क) दुवै सेतो** र **(ख) एउटा सेतो र एउटा कालो** आउने सम्भाव्यता निकाल्नुहोस्।",
      ),
      step(1, "कुल बल $= 6 + 4 = 10$। पहिलो तान: $P(W_1) = 6/10$, $P(B_1) = 4/10$।"),
      step(
        2,
        "**(क) दुवै सेतो:** $P(W_1 W_2) = \\frac{6}{10} \\times \\frac{5}{9} = \\frac{30}{90} = \\mathbf{\\frac{1}{3}}$।",
      ),
      step(
        3,
        "**(ख) एउटा सेतो र एउटा कालो:** $P(WB) + P(BW) = \\left(\\frac{6}{10}\\times\\frac{4}{9}\\right) + \\left(\\frac{4}{10}\\times\\frac{6}{9}\\right) = \\frac{24}{90} + \\frac{24}{90} = \\mathbf{\\frac{48}{90} = \\frac{8}{15}}$।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** A fair 6-sided die and a fair coin are tossed together. Compute $P(\\text{Even number AND Head})$.",
      ),
      step(
        1,
        "Events are independent: $P(\\text{Even}) = \\frac{3}{6} = \\frac{1}{2}$ and $P(\\text{Head}) = \\frac{1}{2}$.",
      ),
      step(
        2,
        "$P(\\text{Even} \\cap \\text{Head}) = \\frac{1}{2} \\times \\frac{1}{2} = \\mathbf{\\frac{1}{4}}$ ($0.25$).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "राम्ररी फिटिएको **५२ पत्ती तासको गड्डी** बाट नहेरीकन एउटा तास तान्दा त्यो **रातो रङ्गको राजा (Red King) वा ऐक्का (Ace — कुनै पनि)** हुने सम्भाव्यता कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "One card is drawn at random from a well-shuffled standard **52-card deck**. What is the probability that it is either a **Red King** OR **any Ace**?",
        ),
      ],
      options: [
        opt("A", "$\\frac{6}{52} = \\frac{3}{26}$", "$\\frac{3}{26}$ ($6/52$)"),
        opt("B", "$\\frac{8}{52} = \\frac{2}{13}$", "$\\frac{2}{13}$ ($8/52$)"),
        opt("C", "$\\frac{4}{52} = \\frac{1}{13}$", "$\\frac{1}{13}$ ($4/52$)"),
        opt("D", "$\\frac{16}{52} = \\frac{4}{13}$", "$\\frac{4}{13}$ ($16/52$)"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "सबै ४ वटा होइन, **रातो राजा (Red Kings)** केवल **२ वटा** (पान र इँटा) मात्र हुन्छन्!",
            en: "There are only **2 Red Kings** (Heart + Diamond), not 4!",
          },
          C: {
            ne: "२ रातो राजा + ४ ऐक्का मिलाउँदा कुल $6$ पत्ता हुन्छन्, $4$ होइन।",
            en: "Adds up to $2 + 4 = 6$ cards, not 4.",
          },
          D: {
            ne: "$16/52$ कुल १२ Face Cards + ४ Ace को सम्भाव्यता हो।",
            en: "$16/52$ includes all 12 face cards + 4 aces, not just Red Kings + Aces.",
          },
        }),
      },
    },
  },
  {
    parentCode: "sci-04-heredity",
    code: "see-sci-t3-mendel-monohybrid-dihybrid-sex-determination",
    titleNe: "SEE विज्ञान: आनुवंशिकता (Mendel's Laws, Monohybrid/Dihybrid Ratio र लिङ्ग निर्धारण)",
    titleEn: "SEE Science 3: Heredity — Mendel's 3 Laws, Monohybrid (3:1 / 1:2:1) & Sex Determination",
    prefix: "SEE Science 3: Mendel Laws & Sex Determination",
    lessonNe: [
      p(
        "आमाबुबाबाट सन्तानमा गुणहरू सर्ने प्रक्रिया **आनुवंशिकता (Heredity)** र भिन्न देखिने गुण **विविधता (Variation)** हो! **Gregor Mendel** ले केराउ बोट (*Pisum sativum*) मा प्रयोग गरी दिएका नियम र मानवमा **XY लिङ्ग निर्धारण** SEE विज्ञानका प्रमुख विषय हुन्।",
      ),
      table(
        ["क्रस / मेन्डेल नियम", "F2 पुस्ता अनुपात", "वैज्ञानिक व्याख्या"],
        [
          [
            "**1. Monohybrid Cross (`TT × tt`)**",
            "**Phenotypic = `3 : 1`**, **Genotypic = `1 : 2 : 1`**",
            "F1 मा सबै `Tt` (प्रबल गुण अग्लो) देखिन्छ — **Law of Dominance**",
          ],
          [
            "**2. Law of Segregation (शुद्धताको नियम)**",
            "युग्मक (Gamete) बन्दा जोडी जीन छुट्टिएर एउटै मात्र जान्छ",
            "कुनै पनि युग्मक अशुद्ध हुँदैन (`Pure Gametes`)",
          ],
          [
            "**3. Dihybrid Cross (`RRYY × rryy`)**",
            "**Phenotypic = `9 : 3 : 3 : 1`** (Law of Independent Assortment)",
            "विभिन्न गुणका जीन एकअर्कामा भर नपरी स्वतन्त्र रूपमा सर्छन्",
          ],
          [
            "**4. मानव लिङ्ग निर्धारण**",
            "आमा (`44 + XX`) vs बुबा (`44 + XY`) — **५०% छोरा, ५०% छोरी**",
            "सन्तान छोरा हुने कि छोरी भन्ने **बुबाको शुक्रकीट (`X` वा `Y`)** मा निर्भर हुन्छ!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Gregor Mendel** selected garden peas (*Pisum sativum*) for short life cycles, self/cross-pollination ease, and 7 sharp contrasting traits—establishing the **Laws of Dominance, Segregation, and Independent Assortment** alongside human **XX / XY chromosomal sex determination**.",
      ),
      table(
        ["Cross / Concept", "Exact Ratio / Chromosomes", "Key Exam Concept"],
        [
          [
            "**Monohybrid F2 (`Tt × Tt`)**",
            "Phenotype **$3:1$** (Tall:Dwarf); Genotype **$1:2:1$** (`1 TT : 2 Tt : 1 tt`)",
            "Heterozygote `Tt` is phenotypically tall due to Dominance",
          ],
          [
            "**Dihybrid F2**",
            "**$9:3:3:1$** (16 Punnett squares)",
            "New recombinant combinations appear via **Independent Assortment**",
          ],
          [
            "**Human Chromosomes (46 total)**",
            "44 Autosomes (22 pairs) + **2 Sex Chromosomes** (`XX` female, `XY` male)",
            "Mother ALWAYS passes `X`; Father passes **`X` (daughter) or `Y` (son)**!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**सामाजिक र वैज्ञानिक सन्देश (SEE ३-अङ्क तर्क प्रश्न!):**\nआमाको डिम्बमा सधैँ **X** क्रोमोजोम मात्र हुन्छ, तर बुबाको शुक्रकीटमा आधा **X** र आधा **Y** हुन्छन्। तसर्थ **छोरा वा छोरी जन्मनु पूर्णतः बुबाको क्रोमोजोम (`X` वा `Y`) र संयोगमा निर्भर हुन्छ** — आमालाई दोष दिनु वैज्ञानिक रूपमा पूर्णतः गलत हो!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Phenotype vs Genotype in 5 Seconds:**\n- **Phenotype** = *Physical/Visible* trait (`3 Tall : 1 Dwarf`).\n- **Genotype** = *Genetic/Letter* formula (`1 TT : 2 Tt : 1 tt`).",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** शुद्ध अग्लो (`TT`) र शुद्ध होचो (`tt`) केराउ क्रस गराई निस्केको F1 बोटहरूबीच परागसेचन गराउँदा **F2 पुस्ताको Genotypic र Phenotypic अनुपात** चार्टबाट देखाउनुहोस्।",
      ),
      step(1, "F1 पुस्तामा सबै अशुद्ध अग्लो (`Tt`) बन्छन्।"),
      step(
        2,
        "`Tt × Tt` Punnett Square बनाउँदा १ `TT`, २ `Tt`, १ `tt` बन्छ -> **Genotypic = 1:2:1** र **Phenotypic = 3 Tall : 1 Dwarf (3:1)**!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Out of **160 F2 pea plants** produced from a monohybrid cross of Tall (`TT`) × Dwarf (`tt`), approximately how many plants will be **homozygous tall (`TT`)** and how many **dwarf (`tt`)**?",
      ),
      step(
        1,
        "Use F2 genotypic ratio **$1\\text{ TT} : 2\\text{ Tt} : 1\\text{ tt}$** (fractions $1/4,\\ 2/4,\\ 1/4$).",
      ),
      step(
        2,
        "Homozygous Tall (`TT`) $= \\frac{1}{4} \\times 160 = \\mathbf{40\\text{ plants}}$; Dwarf (`tt`) $= \\frac{1}{4} \\times 160 = \\mathbf{40\\text{ plants}}$ (and 80 hybrid tall `Tt`).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "मेन्डेलको मोनोहाइब्रिड क्रस (`TT × tt`) को **F2 पुस्ता** मा प्राप्त हुने **Genotypic Ratio** र **Phenotypic Ratio** क्रमशः कति हुन्छन्?",
        ),
      ],
      en: [
        p(
          "In Mendel's monohybrid cross (`TT × tt`), what are the **F2 Genotypic Ratio** and **F2 Phenotypic Ratio**, respectively?",
        ),
      ],
      options: [
        opt("A", "`1 : 2 : 1` र `3 : 1`", "`1 : 2 : 1` and `3 : 1`"),
        opt("B", "`3 : 1` र `1 : 2 : 1`", "`3 : 1` and `1 : 2 : 1`"),
        opt("C", "`9 : 3 : 3 : 1` र `1 : 1`", "`9 : 3 : 3 : 1` and `1 : 1`"),
        opt("D", "`2 : 1 : 1` र `4 : 0`", "`2 : 1 : 1` and `4 : 0`"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "यहाँ अनुपात उल्टो लेखिएको छ — Genotypic (`1 TT : 2 Tt : 1 tt`) = `1:2:1` र Phenotypic (देखिने) = `3:1` हो।",
            en: "Swapped order: Genotypic (`TT:Tt:tt`) is `1:2:1` first, Phenotypic is `3:1`.",
          },
          C: {
            ne: "`9:3:3:1` दुई जोडी गुण अध्ययन गर्ने **Dihybrid Cross** को F2 Phenotypic अनुपात हो।",
            en: "`9:3:3:1` is the Dihybrid F2 phenotypic ratio.",
          },
          D: {
            ne: "`4:0` F1 पुस्ताको नतिजा जस्तो हो, F2 पुस्ताको होइन।",
            en: "All offspring appear dominant only in F1, not F2.",
          },
        }),
      },
    },
  },
  {
    parentCode: "sci-11-electricity-magnetism",
    code: "see-sci-t4-transformers-step-up-down-ac-dc-domestic-wiring",
    titleNe: "SEE विज्ञान: Transformer (Step-Up/Down), AC vs DC, Faraday प्रेरण र घरेलु विद्युत् जडान",
    titleEn: "SEE Science 4: Transformers (Turns Formula), Mutual Induction, AC/DC & Domestic Wiring Safety",
    prefix: "SEE Science 4: Transformers & Domestic Wiring",
    lessonNe: [
      p(
        "जलविद्युत् केन्द्रमा **११ kV** उत्पादित बिजुलीलाई टाढा पठाउँदा तारमा ऊष्मा क्षति घटाउन **Step-Up Transformer** ले भोल्टेज बढाउँछ र घरछेउमा **Step-Down Transformer** ले **$220\\text{ V}$** मा झार्छ! यो **Mutual Induction (Faraday's Law)** मा चल्छ र **केवल AC** मा मात्र काम गर्छ!",
      ),
      m("\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s} \\quad (\\text{Ideal: } V_p I_p = V_s I_s)"),
      table(
        ["प्रकार / घरेलु तार रङ", "विशेषता र प्रयोग", "महत्त्वपूर्ण SEE नियम"],
        [
          [
            "**1. Step-Up Transformer**",
            "$N_s > N_p \\implies V_s > V_p$ (र करेन्ट $I_s < I_p$ घट्छ!)",
            "पावर स्टेशनबाट लामो दूरी प्रसारण लाइनमा ऊष्मा ($I^2 R t$) घटाउन",
          ],
          [
            "**2. Step-Down Transformer**",
            "$N_s < N_p \\implies V_s < V_p$",
            "टोलको पोल वा मोबाइल चार्जर भित्र ($220\\text{ V} \\to 5\\text{–}12\\text{ V}$)!",
          ],
          [
            "**3. घरेलू विद्युत् तार (Color Code)**",
            "**Live/Phase (रातो/खैरो)**, **Neutral (कालो/नीलो)**, **Earthing (हरियो/पहेँलो)**",
            "**फ्युज र स्विच सधैँ Live Wire** मा जडान गरिन्छ! (सबै बल्ब **Parallel** मा जोडिनुपर्छ!)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Transformers** use **Electromagnetic Mutual Induction** on a **laminated soft iron core** (to curb Eddy current heat loss) to step **AC voltage** up for efficient grid transmission or down to **$220\\text{ V}$** for homes—never working on steady DC because constant DC yields zero changing magnetic flux!",
      ),
      table(
        ["Transformer / Safety Rule", "Key Principle", "Why It Matters in SEE"],
        [
          [
            "**Turns Ratio Formula**",
            "$\\frac{V_s}{V_p} = \\frac{N_s}{N_p}$",
            "Primary power equals secondary power ideally (Energy Conservation!)",
          ],
          [
            "**Why Soft Iron Laminated Core?**",
            "Thin insulated sheets cut **Eddy Current** heating; soft iron magnetizes/demagnetizes easily",
            "Boosts efficiency cleanly above 95%",
          ],
          [
            "**Home Appliances in Parallel**",
            "Every bulb/socket receives full **$220\\text{ V}$** independently",
            "If one bulb fuses, others stay bright (series would cut all!)",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Transformer ले किन DC (Direct Current) मा काम गर्दैन?**\nFaraday को नियमअनुसार Secondary कुण्डलीमा EMF उत्पन्न हुन चुम्बकीय फ्लक्स **लगातार बदलिनु** पर्छ! स्थिर **DC** ले स्थिर चुम्बकीय क्षेत्र मात्र बनाउँछ — बदलिँदो फ्लक्स नहुँदा आउटपुट **$0\\text{ V}$** आउँछ (बढी करेन्ट बगी कुण्डली तातेर जल्न पनि सक्छ)!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Always Put Fuse & Switch ONLY on the Live Wire:**\nPutting a switch on the Neutral wire leaves the appliance body dangerously **live at $220\\text{ V}$** relative to Earth even when turned OFF!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण (SEE ३ अङ्क):** एउटा Transformer को Primary कुण्डलीमा **$1,000$ फन्का ($N_p$)** र Secondary मा **$100$ फन्का ($N_s$)** छन्। यदि Primary मा **$220\\text{ V AC}$** जोडियो भने Secondary भोल्टेज ($V_s$) कति निस्कन्छ र यो कुन प्रकारको Transformer हो?",
      ),
      step(
        1,
        "$\\frac{V_s}{V_p} = \\frac{N_s}{N_p} \\implies \\frac{V_s}{220} = \\frac{100}{1000} = \\frac{1}{10}$।",
      ),
      step(
        2,
        "$V_s = \\mathbf{22\\text{ V AC}}$। चूँकि $V_s < V_p$ ($N_s < N_p$), यो **Step-Down Transformer** हो!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Compute monthly electricity units (kWh) and bill for two **$100\\text{ W}$** fans running **$5\\text{ hours/day}$** for **30 days** at **Rs 10/unit**.",
      ),
      step(
        1,
        "Total power $P = 2 \\times 100\\text{ W} = 200\\text{ W} = 0.2\\text{ kW}$; Total hours $= 5 \\times 30 = 150\\text{ hrs}$.",
      ),
      step(
        2,
        "Units $= P(\\text{kW}) \\times t(\\text{h}) = 0.2 \\times 150 = \\mathbf{30\\text{ units}}$ -> Cost $= 30 \\times 10 = \\mathbf{\\text{Rs } 300}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एक Step-Down Transformer मा Primary कुण्डलीमा **$800$ फन्का** र Secondary कुण्डलीमा **$40$ फन्का** छन्। यदि Primary मा **$220\\text{ V AC}$** इनपुट दिइयो भने Secondary आउटपुट भोल्टेज (Volt मा) कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "A step-down transformer has **$800$ turns** on its primary coil and **$40$ turns** on its secondary coil. If **$220\\text{ V AC}$** is applied across the primary, what is the secondary output voltage (in Volts)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 11,
        tolerance: 0,
        unit: "V",
        explanation: {
          ne: [
            p(
              "$\\frac{V_s}{220} = \\frac{40}{800} = \\frac{1}{20} \\implies V_s = \\frac{220}{20} = \\mathbf{11\\text{ V}}$।",
            ),
          ],
          en: [
            p("$V_s = V_p \\times \\frac{N_s}{N_p} = 220 \\times \\frac{40}{800} = \\mathbf{11\\text{ V}}$."),
          ],
        },
      },
    },
  },
];

/**
 * Wave 22 (Part C) — 2 Bachelor CS / Career topics (System Design Caching/Scaling + Supervised ML & F1 Metrics).
 */
export const BACHELOR_WAVE22_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "bac-cs-core",
    code: "bac-cs-t11-system-design-caching-load-balancing-scaling",
    titleNe: "BSc CSIT / System Design ११: Caching (Redis/TTL), Load Balancing र Horizontal Scaling",
    titleEn: "Bachelor CS 11: System Design — Caching Strategies, Load Balancers, CDN & Horizontal Scaling",
    prefix: "Bachelor CS 11: Caching, Load Balancing & Scaling",
    lessonNe: [
      p(
        "लाखौँ विद्यार्थी र प्रयोगकर्ताले एकैसाथ परीक्षा वा नतिजा हेर्दा सिङ्गो डेटाबेस थिचिएर ढिलो नहोस् भनी आधुनिक सफ्टवेयर इन्जिनियरिङमा **Horizontal Scaling (धेरै सर्भर थप्ने)**, **Reverse Proxy Load Balancer**, **CDN Edge Cache**, र **In-Memory Caching (Redis)** प्रयोग गरिन्छ!",
      ),
      table(
        ["System Design घटक", "कसरी काम गर्छ?", "व्यावहारिक इन्जिनियरिङ ट्रेड-अफ"],
        [
          [
            "**Vertical vs Horizontal Scaling**",
            "**Vertical** = एउटै मेसिनमा RAM/CPU बढाउने (हार्डवेयर सीमा छ); **Horizontal** = १० वटा सस्ता मेसिन जोड्ने",
            "Stateless API (Session DB/Redis मा राखेपछि) सहजै Horizontal Scale हुन्छ",
          ],
          [
            "**Load Balancer (L4 vs L7)**",
            "प्रयोगकर्ताको Request स्वस्थ सर्भरमा Round-Robin वा Least-Connections बाट बाँड्छ",
            "Health Checks मार्फत डाउन भएको Node मा ट्राफिक जान रोक्छ",
          ],
          [
            "**Cache-Aside Pattern (Redis)**",
            "पहिले Redis जाँच -> **Cache Hit** भए $1\\text{ ms}$ मै उत्तर; **Miss** भए DB बाट ल्याएर **TTL** सहित Redis मा राख्ने",
            "**Stale Data** र **Cache Stampede** बाट बच्न छोटो TTL र Jitter राखिन्छ",
          ],
          [
            "**CDN (Content Delivery Network)**",
            "फोटो, CSS, JS र Static फाइल प्रयोगकर्ता नजिकको **Edge Server** मा राख्ने",
            "Latency १०x घट्छ र मूल Origin Server को भार हल्का हुन्छ",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "High-traffic educational and payment platforms handle bursty traffic without melting PostgreSQL by keeping API servers **stateless**, routing via **Load Balancers**, accelerating static assets at a **CDN**, and serving hot reads from **Redis Cache-Aside** with bounded **TTLs**.",
      ),
      table(
        ["Architecture Pattern", "Operational Flow", "Key Design Consideration"],
        [
          [
            "**Cache-Aside (Lazy Loading)**",
            "Read Redis -> on miss query DB -> populate Redis with `EXPIRE ttl`",
            "Must **invalidate or update cache on writes** so stale edits don't linger",
          ],
          [
            "**Read Replicas & Pooling**",
            "Route heavy `SELECT` traffic to Read Replicas while writes go to Primary",
            "Use connection pooling (`PgBouncer`) to prevent DB connection exhaustion",
          ],
          [
            "**Async Message Queues**",
            "Offload slow PDF generation, email alerts & webhooks cleanly to background workers",
            "Keeps HTTP p95 latency sub-100ms even under heavy batch spikes",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**In-Memory `Map()` भित्र Login Session वा Rate-Limit राख्दा हुने गल्ती:**\nयदि एउटै एप्लिकेसनका ३ वटा सर्भर (Horizontal Scaling) चलेका छन् भने Node A को स्थानीय RAM मा भएको Session Node B लाई थाहा हुँदैन! त्यसैले साझा **Redis वा PostgreSQL** मा सेसन राख्नुपर्छ।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Quick Latency Numbers Every Engineer Should Know:**\nL1/RAM access $\\approx 100\\text{ ns}$, Redis LAN lookup $\\approx 0.5\\text{–}1\\text{ ms}$, indexed PostgreSQL query $\\approx 2\\text{–}10\\text{ ms}$, unindexed full table scan $\\approx 100\\text{–}5,000+\\text{ ms}$!",
      ),
    ],
    exampleNe: [
      p(
        "**आर्किटेक्चर समस्या:** SEE नतिजा प्रकाशनको दिन एउटै तालिकामा प्रतिसेकेन्ड $20,000$ पटक उही सिम्बल नम्बर पढिँदैछ (९९.९% Read, ०.१% Write)। कुन २ उपायले डेटाबेस बचाउँछन्?",
      ),
      step(
        1,
        "**Redis Cache-Aside (६०–३००s TTL):** लोकप्रिय नतिजा वा पाठ्यक्रम ट्री स्मृतिबाटै $<1\\text{ ms}$ मा फर्काउने।",
      ),
      step(
        2,
        "**Read Replicas + CDN Edge Cache:** स्थिर HTML/JSON पेज CDN मा राखी केवल Write/Submit मात्र Primary DB मा पठाउने।",
      ),
    ],
    exampleEn: [
      p(
        "**Design Trade-off:** Compare **Cache-Aside** vs **Write-Through** for an e-learning topic page that updates once a week and reads 50,000 times/day.",
      ),
      step(
        1,
        "**Cache-Aside with explicit cache invalidation on publish** fits best: 99.99% cache hits with zero unnecessary writes for cold pages!",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "वेब सर्भरलाई **Stateless** बनाएर धेरैवटा समान्तर सर्भर (**Horizontal Scaling**) सँगै चलाउँदा **Cache-Aside Pattern** मा **Cache Miss** भएपछि एप्लिकेसनले के गर्छ?",
        ),
      ],
      en: [
        p(
          "In a distributed **Cache-Aside (Lazy Loading)** architecture, what is the exact next step immediately after an application encounters a **Cache Miss**?",
        ),
      ],
      options: [
        opt(
          "A",
          "डेटाबेसबाट डेटा पढेर **TTL (Expiry) सहित Cache मा लेख्छ** र ग्राहकलाई फर्काउँछ",
          "Read the data from the database, store it in the cache with a TTL, and return it to the caller",
        ),
        opt(
          "B",
          "तुरुन्तै HTTP `404 Not Found` फर्काएर अनुरोध रद्द गर्छ",
          "Immediately return `HTTP 404 Not Found` without querying the database",
        ),
        opt(
          "C",
          "प्रयोगकर्ताको ब्राउजरबाट SQLite फाइल डाउनलोड गर्छ",
          "Download an SQLite file from the user's browser",
        ),
        opt("D", "सबै सर्भर रिस्टार्ट गर्छ", "Restart all production servers automatically"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "Cache Miss भनेको डेटा अस्थायी स्मृतिमा नहुनु मात्र हो, डेटाबेसमा त हुन्छ! त्यसैले DB बाट तानेर Cache भरिन्छ।",
            en: "A Cache Miss simply triggers reading the source-of-truth database and warming the cache.",
          },
          C: {
            ne: "सर्भरले प्रयोगकर्ताको ब्राउजरबाट डेटाबेस डाउनलोड गर्दैन।",
            en: "Servers never pull database files from client browsers.",
          },
          D: {
            ne: "Cache Miss सामान्य अपरेशन हो, रिस्टार्ट चाहिँदैन।",
            en: "Cache misses are routine events, never restart triggers.",
          },
        }),
      },
    },
  },
  {
    parentCode: "bac-cs-core",
    code: "bac-cs-t12-ai-ml-fundamentals-supervised-overfitting-metrics",
    titleNe: "BSc CSIT / AI-ML १२: Supervised vs Unsupervised Learning, Overfitting र Precision–Recall–F1",
    titleEn: "Bachelor CS 12: Machine Learning — Bias-Variance, Overfitting & Confusion Matrix Metrics",
    prefix: "Bachelor CS 12: ML Supervised, Overfitting & F1",
    lessonNe: [
      p(
        "आधुनिक **Machine Learning (ML)** मा लेबल भएका उदाहरणबाट सिक्ने **Supervised Learning (Classification / Regression)** र लेबल बिना नै ढाँचा खोज्ने **Unsupervised Learning (Clustering)** मुख्य स्तम्भ हुन्! मोडेल बनाउँदा **Overfitting** बाट जोगिन र असन्तुलित डेटामा सही मूल्याङ्कन गर्न **Precision, Recall र F1-Score** जान्नै पर्छ।",
      ),
      m(
        "\\text{Precision} = \\frac{TP}{TP + FP}, \\qquad \\text{Recall} = \\frac{TP}{TP + FN}, \\qquad F_1 = \\frac{2 \\cdot \\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}",
      ),
      table(
        ["ML अवधारणा", "सटीक व्याख्या", "वास्तविक इन्जिनियरिङ उदाहरण"],
        [
          [
            "**Supervised vs Unsupervised**",
            "Supervised: `(x, y)` लेबल सहित (Spam Filter, House Price); Unsupervised: केवल `(x)` (K-Means ग्राहक समूह)",
            "Credit Card Fraud पहिचान (Supervised Classification)",
          ],
          [
            "**Overfitting vs Underfitting**",
            "**Overfitting (High Variance)**: Training मा ९९% सही तर नयाँ Test डेटामा फेल (रटान!); **Underfitting (High Bias)**: दुवैमा कमजोर",
            "समाधान: **Train/Val/Test Split**, **Cross-Validation**, **Regularization (L1/L2)** र धेरै डेटा!",
          ],
          [
            "**Precision vs Recall**",
            "**Precision** = 'मेरो पॉजिटिव भविष्यवाणीमध्ये कति साँचो?'; **Recall** = 'सबै वास्तविक बिरामीमध्ये कति फेला पारिए?'",
            "क्यान्सर/रोग स्क्रिनिङमा **False Negative** घातक हुने हुँदा **उच्च Recall** प्राथमिक हुन्छ!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        'Evaluating Machine Learning models safely goes far beyond plain Accuracy! If a disease affects only 1% of patients, a dummy model predicting *"Healthy"* every time gets **99% accuracy yet 0% Recall**. **Precision, Recall, and their Harmonic Mean ($F_1$)** alongside **Bias–Variance Regularization** prevent costly real-world failures.',
      ),
      table(
        ["ML Metric / Diagnostic", "Formula / Signal", "Best Used When"],
        [
          [
            "**Accuracy Trap**",
            "$\\frac{TP + TN}{\\text{Total}}$",
            "Safe ONLY on **balanced** datasets—misleading on rare fraud or medical anomalies",
          ],
          [
            "**Precision ($TP/(TP+FP)$)**",
            "Penalizes **False Positives**",
            "Spam filtering / job shortlisting where flagging a good item is costly",
          ],
          [
            "**Recall ($TP/(TP+FN)$)**",
            "Penalizes **False Negatives**",
            "Cancer screening / security intrusion where missing a real case is dangerous",
          ],
          [
            "**Overfitting Sign**",
            "`Train Loss << Validation Loss`",
            "Fix via simpler model, Dropout, Weight Decay (`L2`), or early stopping",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Test Set लाई कहिल्यै Hyperparameter Tuning वा Training मा मिसाउनु हुँदैन (Data Leakage)!**\nमोडेल विकास गर्दा जहिले पनि डेटा ३ भागमा बाँड्नुहोस्: **Training** (सिक्न), **Validation** (Tuning/Early Stopping गर्न), र **Test Set** (अन्तिममा एक पटक मात्र निष्पक्ष परीक्षा लिन)!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Why $F_1$ Uses Harmonic Mean Instead of Simple Average:**\nIf Precision $= 1.0$ and Recall $= 0.01$, Arithmetic Mean hides failure at $0.505$, whereas **Harmonic Mean $F_1 = \\frac{2(1)(0.01)}{1.01} \\approx 0.02$** enforces that **BOTH Precision and Recall** must be strong!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** एउटा Spam Detector ले $100$ इमेलमध्ये $TP = 18$, $FP = 2$, $FN = 6$ र $TN = 74$ वर्गीकरण गर्‍यो। Precision र Recall निकाल्नुहोस्।",
      ),
      step(
        1,
        "**Precision** $= \\frac{TP}{TP + FP} = \\frac{18}{18 + 2} = \\frac{18}{20} = \\mathbf{0.90\\ (90\\%)}$।",
      ),
      step(
        2,
        "**Recall** $= \\frac{TP}{TP + FN} = \\frac{18}{18 + 6} = \\frac{18}{24} = \\mathbf{0.75\\ (75\\%)}$।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Model A achieves **99% Train Accuracy** and **62% Validation Accuracy**. Diagnose the issue and name two fixes.",
      ),
      step(
        1,
        "Diagnosis: Severe **Overfitting (High Variance)** — the model memorized noise in training data.",
      ),
      step(
        2,
        "Fixes: Add **L2 Regularization / Dropout**, gather more diverse training samples, or reduce model complexity.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "कुनै रोग पहिचान मोडेलको नतिजामा **True Positive ($TP$) = 40**, **False Positive ($FP$) = 10**, र **False Negative ($FN$) = 10** छ भने यसको **Precision (% मा)** कति प्रतिशत हुन्छ?",
        ),
      ],
      en: [
        p(
          "In a medical classifier's confusion matrix, **$TP = 40$**, **$FP = 10$**, and **$FN = 10$**. Calculate the **Precision (as a percentage %)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 80,
        tolerance: 0,
        unit: "%",
        explanation: {
          ne: [
            p(
              "$\\text{Precision} = \\frac{TP}{TP + FP} = \\frac{40}{40 + 10} = \\frac{40}{50} = 0.80 = \\mathbf{80\\%}$।",
            ),
          ],
          en: [
            p(
              "$\\text{Precision} = \\frac{TP}{TP + FP} = \\frac{40}{40 + 10} = \\frac{40}{50} = \\mathbf{80\\%}$.",
            ),
          ],
        },
      },
    },
  },
];

export async function seedSeeWave22Topics(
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
    SEE_WAVE22_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedNeb12Wave22Topics(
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
    NEB12_WAVE22_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedBachelorWave22Topics(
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
    BACHELOR_WAVE22_TOPICS,
    stats,
    existingTitles,
  );
}

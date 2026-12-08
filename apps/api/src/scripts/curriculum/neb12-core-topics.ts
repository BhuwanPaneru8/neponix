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
 * NEB Class 12 Board Exam Core Subjects — 12 bilingual high-yield topic modules
 * (Physics, Chemistry, Mathematics, Biology, Computer Science, Accountancy).
 */
export const NEB12_CORE_TOPICS: DigitalTopicSpec[] = [
  // ── Physics (4 units) ──────────────────────────────────────────────────────
  {
    parentCode: "c12-phy-mechanics",
    code: "c12-phy-t1-rotational-shm-fluid",
    titleNe: "घूर्णन गति (Moment of Inertia, Torque) र सरल आवर्त गति (SHM)",
    titleEn: "Rotational Dynamics, Moment of Inertia & Simple Harmonic Motion",
    prefix: "NEB 12 Physics 1: Rotational & SHM",
    lessonNe: [
      p(
        "रैखिक गतिको पिण्ड $m$ र बल $F$ जस्तै घूर्णन गतिमा **जडता आघूर्ण $I = \\sum mr^2$**, **टर्क $\\tau = I\\alpha$**, **कोणीय संवेग $L = I\\omega$** (बाहिरी टर्क शून्य हुँदा संरक्षित!), र गतिज ऊर्जा $\\frac{1}{2}I\\omega^2$ हुन्छ।",
      ),
      formulaCard(
        "घूर्णन गति र सरल आवर्त गति (SHM) सूत्रहरू",
        "\\tau = I\\alpha, \\quad L = I\\omega, \\quad T_{\\text{pendulum}} = 2\\pi\\sqrt{\\frac{l}{g}}, \\quad v_{\\max} = \\omega A",
        [
          { symbol: "I (Solid sphere)", meaning: "2/5 MR² (डिस्क: 1/2 MR², रिङ: MR²)" },
          { symbol: "a = -ω²y", meaning: "SHM मा प्रवेग सदैव सन्तुलन केन्द्रतिर फर्कन्छ" },
        ],
        "असमान त्रिज्या/पिण्डका वस्तु ओरालोमा गुड्दा जसको I/(MR²) कम हुन्छ (ठोस गोला) त्यो छिटो तल पुग्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Rotational analogies map $m \\to I$, $v \\to \\omega$, $F \\to \\tau = I\\alpha$, and momentum $p \\to L = I\\omega$ (conserved when net external torque is zero, e.g., spinning skater pulling arms inward). In **SHM**, acceleration $a = -\\omega^2 y$ points always toward equilibrium; total energy $E = \\frac{1}{2}m\\omega^2 A^2$ stays constant.",
      ),
      formulaCard(
        "Rotational Dynamics & Simple Harmonic Motion",
        "\\tau = I\\alpha, \\quad L = I\\omega, \\quad T = 2\\pi\\sqrt{\\frac{l}{g}}, \\quad E_{\\text{SHM}} = \\frac{1}{2}m\\omega^2 A^2",
        [
          { symbol: "L conservation", meaning: "If external torque = 0, I₁ω₁ = I₂ω₂" },
          { symbol: "Seconds pendulum", meaning: "T = 2 s → length l ≈ 0.994 m" },
        ],
        "Pendulum period depends on length and gravity g, independent of bob mass.",
      ),
    ],
    noteNe: [
      p(
        "ठोस गोला $I = \\frac{2}{5}MR^2$, खोक्रो रिङ $MR^2$, र डिस्क/बेलना $\\frac{1}{2}MR^2$ हुन्छ — झुकेको समतलमा थोरै $I$ भएको ठोस गोला सबैभन्दा छिटो गुड्दछ!",
      ),
    ],
    noteEn: [
      p(
        "Simple pendulum period $T = 2\\pi\\sqrt{l/g}$ does NOT depend on bob mass—and a **Seconds Pendulum** ($T = 2\\text{ s}$) has length $\\approx 0.994\\text{ m}$ on Earth.",
      ),
    ],
    exampleNe: [
      p("सरल लोलक (Pendulum) को लम्बाइ $4$ गुणा बनाइयो भने आवर्तकाल $T$ कति गुणा हुन्छ ?"),
      step(1, "$T \\propto \\sqrt{l} \\implies T' = \\sqrt{4}\\,T = 2T$ (दोब्बर हुन्छ)।"),
    ],
    exampleEn: [
      p(
        "A particle in SHM has amplitude $A = 0.2\\text{ m}$ and $\\omega = 10\\text{ rad/s}$. Find maximum velocity.",
      ),
      step(1, "$v_{\\max} = \\omega A = 10 \\times 0.2 = 2\\text{ m/s}$ (at equilibrium $y = 0$)."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि सरल आवर्त गति (SHM) गरिरहेको कणको आयाम $A = 0.5\\text{ m}$ र कोणीय आवृत्ति $\\omega = 6\\text{ rad/s}$ छ भने अधिकतम वेग ($\\text{m/s}$ मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Find the maximum speed (in $\\text{m/s}$) of a particle executing SHM with amplitude $0.5\\text{ m}$ and angular frequency $\\omega = 6\\text{ rad/s}$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 3,
        tolerance: 0.01,
        unit: "m/s",
        explanation: {
          ne: [p("$v_{\\max} = \\omega A = 6 \\times 0.5 = 3\\text{ m/s}$।")],
          en: [p("$v_{\\max} = \\omega A = 6 \\times 0.5 = 3\\text{ m/s}$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-phy-thermo-waves",
    code: "c12-phy-t2-thermodynamics-interference-doppler",
    titleNe: "थर्मोडायनामिक्स का नियम, कार्नोट दक्षता र यङको दोहोरो स्लिट",
    titleEn: "First/Second Law Thermodynamics, Carnot Engine & Double-Slit Fringe Width",
    prefix: "NEB 12 Physics 2: Thermo & Wave Optics",
    lessonNe: [
      m(
        "dQ = dU + P\\,dV \\;(\\text{प्रथम नियम}), \\qquad C_p - C_v = R, \\qquad \\eta_{\\text{Carnot}} = 1 - \\frac{T_2}{T_1}",
      ),
      p(
        "यङको दोहोरो स्लिट प्रयोग (YDSE) मा प्रत्येक अँध्यारो वा उज्यालो धर्साको समान चौडाइ (Fringe width): **$\\beta = \\frac{\\lambda D}{d}$**।",
      ),
    ],
    lessonEn: [
      p(
        "**Thermodynamics:** $C_p - C_v = R$; adiabatic curves ($PV^\\gamma = \\text{const}$) are steeper than isotherms ($PV = \\text{const}$); Carnot efficiency $\\eta = 1 - \\frac{T_{\\text{sink}}}{T_{\\text{source}}}$ ALWAYS uses **Kelvin temperatures**. **YDSE:** Equal fringe spacing $\\beta = \\frac{\\lambda D}{d}$ proves light interference.",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "कार्नोट दक्षता $\\eta = 1 - T_2/T_1$ मा $T_1$ र $T_2$ सधैँ **केल्भिन ($K = ^\\circ\\text{C} + 273$)** मा राख्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Never plug Celsius directly into $\\eta = 1 - T_2/T_1$: convert both source and sink to **Kelvin** first.",
      ),
    ],
    exampleNe: [
      p("$600\\text{ K}$ स्रोत र $300\\text{ K}$ सिङ्क बिच चल्ने आदर्श कार्नोट इन्जिनको दक्षता कति हुन्छ ?"),
      step(1, "$\\eta = \\left(1 - \\frac{300}{600}\\right) \\times 100\\% = 50\\%$।"),
    ],
    exampleEn: [
      p("During an isothermal ideal-gas expansion, what is the change in internal energy $dU$?"),
      step(
        1,
        "Internal energy $U$ depends purely on $T$; constant $T \\implies dU = 0$, so heat added equals work done ($dQ = dW$).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "$500\\text{ K}$ स्रोत र $300\\text{ K}$ सिङ्क बिच कार्यरत आदर्श कार्नोट इन्जिनको प्रतिशत दक्षता (%) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "An ideal Carnot heat engine operates between a $500\\text{ K}$ reservoir and a $300\\text{ K}$ sink. Find its efficiency (in %).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 40,
        tolerance: 0.1,
        unit: "%",
        explanation: {
          ne: [p("$\\eta = (1 - 300/500) \\times 100\\% = 0.40 \\times 100\\% = 40\\%$।")],
          en: [p("$\\eta = (1 - 300/500)\\times 100\\% = 40\\%$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-phy-em-ac",
    code: "c12-phy-t3-kirchhoff-lcr-ac-resonance",
    titleNe: "किर्चहफका नियम, ह्विटस्टोन ब्रिज र LCR प्रत्यावर्ती अनुनाद",
    titleEn: "Kirchhoff's Laws, Wheatstone Bridge & LCR AC Resonance",
    prefix: "NEB 12 Physics 3: Circuits & AC Resonance",
    lessonNe: [
      p(
        "**KCL ($\\sum I = 0$):** आवेश संरक्षण; **KVL ($\\sum \\mathcal{E} = \\sum IR$):** ऊर्जा संरक्षण। श्रेणी LCR प्रत्यावर्ती परिपथमा जम्मा अवरोध (Impedance):",
      ),
      formulaCard(
        "श्रेणी LCR इम्पिडेन्स र अनुनाद आवृत्ति",
        "Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\qquad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}, \\qquad \\cos\\phi = \\frac{R}{Z}",
        [
          { symbol: "Z", meaning: "जम्मा AC अवरोध / Impedance (Ω)" },
          { symbol: "X_L = ωL, X_C = 1/ωC", meaning: "प्रेरकीय र धारितीय रिएक्ट्यान्स" },
          { symbol: "f₀", meaning: "अनुनाद आवृत्ति जहाँ X_L = X_C र Z_min = R" },
        ],
        "प्रत्यावर्ती परिपथमा धारा, कला कोण φ र शक्ति गुणक (cos φ) निकाल्न प्रयोग गर्नुहोस्।",
      ),
      explorer(
        "ohmsLaw",
        "अन्तरक्रियात्मक भोल्टेज-प्रतिरोध-धारा अन्वेषक (I = V / R)",
        "प्रतिरोध वा इम्पिडेन्स $R$ घट्दा (जस्तै अनुनादमा $Z=R$) धारा $I$ कसरी अधिकतम हुन्छ अवलोकन गर्नुहोस्।",
      ),
      quickCheck(
        "श्रेणी LCR परिपथमा अनुनाद (Resonance) हुँदा परिपथको शक्ति गुणक ($\\cos\\phi$) कति हुन्छ ?",
        [
          { id: "a", text: "$0$" },
          { id: "b", text: "$0.5$" },
          { id: "c", text: "$1$ (Unity)" },
          { id: "d", text: "$-1$" },
        ],
        "c",
        "अनुनादमा $X_L = X_C$ हुने भएकाले $Z = R$, अतः $\\cos\\phi = R/Z = 1$ हुन्छ र परिपथ शुद्ध प्रतिरोधी जस्तै व्यवहार गर्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Balanced **Wheatstone Bridge** condition $\\frac{P}{Q} = \\frac{R}{S}$ zeroes galvanometer current cleanly. In a series **AC LCR circuit**, resonance occurs at $X_L = X_C$ ($\\omega L = \\frac{1}{\\omega C}$), giving minimum impedance $Z = R$, **unity power factor ($\\cos\\phi = 1$)**, and peak current ($I = V/R$).",
      ),
      formulaCard(
        "Series LCR Impedance & Resonance",
        "Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\qquad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}, \\qquad \\cos\\phi = \\frac{R}{Z}",
        [
          { symbol: "Z", meaning: "Total AC impedance (Ω)" },
          { symbol: "f₀", meaning: "Resonant frequency where XL = XC and current peaks" },
          { symbol: "cos φ", meaning: "Power factor (equal to 1 at resonance)" },
        ],
        "Remember: Z = R + j(XL - XC); at resonance reactive terms cancel completely.",
      ),
      explorer(
        "ohmsLaw",
        "Interactive Ohm's Law & Current Peak Explorer",
        "Observe how minimum effective resistance/impedance produces maximum current I = V / R.",
      ),
      quickCheck(
        "At series LCR resonance ($X_L = X_C$), what is the phase angle $\\phi$ between current and source voltage?",
        [
          { id: "a", text: "$90^\\circ$" },
          { id: "b", text: "$45^\\circ$" },
          { id: "c", text: "$0^\\circ$ (Power factor = 1)" },
          { id: "d", text: "$180^\\circ$" },
        ],
        "c",
        "$\\tan\\phi = \\frac{X_L - X_C}{R} = 0 \\implies \\phi = 0^\\circ$ and $\\cos\\phi = 1$.",
      ),
    ],
    noteNe: [
      p(
        "शुद्ध प्रेरक (Pure Inductor) र शुद्ध क्यापासिटर (Capacitor) मा भोल्टेज र धारा बिच **$90^\\circ$** कला अन्तर (Phase difference) हुने हुँदा औसत शक्ति खपत **$P = V I \\cos 90^\\circ = 0$** (**Wattless current**) हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "In AC meters, displayed $220\\text{ V}$ is the **RMS value** ($V_0 = V_{\\text{rms}}\\sqrt{2} \\approx 311\\text{ V}$ peak!).",
      ),
    ],
    exampleNe: [
      p(
        "सन्तुलित ह्विटस्टोन ब्रिजमा $P = 10\\,\\Omega$, $Q = 20\\,\\Omega$, $R = 15\\,\\Omega$ छ भने अज्ञात $X$ कति हुन्छ ?",
      ),
      step(1, "$\\frac{10}{20} = \\frac{15}{X} \\implies X = 30\\,\\Omega$।"),
    ],
    exampleEn: [
      p(
        "A series LCR circuit has $R = 30\\,\\Omega$, $X_L = 80\\,\\Omega$, $X_C = 40\\,\\Omega$. Find total impedance $Z$.",
      ),
      step(1, "$Z = \\sqrt{30^2 + (80 - 40)^2} = \\sqrt{900 + 1600} = 50\\,\\Omega$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "एक श्रेणी AC LCR परिपथमा $R = 6\\,\\Omega$, $X_L = 12\\,\\Omega$ र $X_C = 4\\,\\Omega$ भए जम्मा इम्पिडेन्स $Z$ (ओममा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A series AC LCR circuit has $R = 6\\,\\Omega$, $X_L = 12\\,\\Omega$, and $X_C = 4\\,\\Omega$. Find total impedance $Z$ (in $\\Omega$).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 10,
        tolerance: 0.05,
        unit: "ohm",
        explanation: {
          ne: [p("$Z = \\sqrt{6^2 + (12 - 4)^2} = \\sqrt{36 + 64} = 10\\,\\Omega$।")],
          en: [p("$Z = \\sqrt{6^2 + 8^2} = 10\\,\\Omega$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-phy-modern",
    code: "c12-phy-t4-photoelectric-radioactivity-pn-diode",
    titleNe: "आइन्स्टाइनको फोटोइलेक्ट्रिक समीकरण, अर्धायु (Half-Life) र P-N डायोड",
    titleEn: "Einstein's Photoelectric Equation, Radioactive Half-Life & P-N Junction",
    prefix: "NEB 12 Physics 4: Modern Physics & Diodes",
    lessonNe: [
      formulaCard(
        "फोटोइलेक्ट्रिक समीकरण र रेडियोधर्मी क्षय (Half-Life)",
        "hf = \\phi_0 + \\frac{1}{2}mv_{\\max}^2 = hf_0 + eV_s, \\qquad N = N_0\\left(\\frac{1}{2}\\right)^n, \\quad T_{1/2} = \\frac{0.693}{\\lambda}",
        [
          { symbol: "φ₀ = h f₀", meaning: "धातुको कार्य फलन (Work function)" },
          { symbol: "V_s", meaning: "रोक्ने विभवान्तर (Stopping potential — आवृत्तिमा निर्भर)" },
          { symbol: "n = t / T_{1/2}", meaning: "गुज्रेका अर्धायु सङ्ख्या" },
        ],
        "इलेक्ट्रोन उत्सर्जन हुन आपतित आवृत्ति f ≥ f₀ (वा तरङ्गदैर्घ्य λ ≤ λ₀) हुनैपर्छ।",
      ),
      p(
        "**सेमीकन्डक्टर:** *Forward bias* (P–तह $+$, N–तह $-$) मा **Full-wave bridge rectifier** ले AC लाई DC मा बदल्छ।",
      ),
      quickCheck(
        "यदि एक रेडियोधर्मी तत्वको अर्धायु $T_{1/2} = 4\\text{ दिन}$ छ भने $12\\text{ दिन}$ पछि सुरुको कति प्रतिशत बाँकी रहन्छ ?",
        [
          { id: "a", text: "$50\\%$" },
          { id: "b", text: "$25\\%$" },
          { id: "c", text: "$12.5\\%$" },
          { id: "d", text: "$6.25\\%$" },
        ],
        "c",
        "$n = 12 / 4 = 3$ अर्धायु पछि बाँकी अंश $= (1/2)^3 = 1/8 = 12.5\\%$।",
      ),
    ],
    lessonEn: [
      p(
        "Einstein's **Photoelectric Equation** ($hf = \\phi_0 + eV_s$) explains threshold frequency $f_0$ and instantaneous emission (impossible under classical wave theory). Radioactive decay obeys $N = N_0 e^{-\\lambda t}$ where remaining nuclei halve every $T_{1/2} = \\frac{0.693}{\\lambda}$.",
      ),
      formulaCard(
        "Photoelectric Effect & Radioactive Half-Life",
        "hf = \\phi_0 + eV_s, \\qquad T_{1/2} = \\frac{0.693}{\\lambda}, \\qquad N = N_0\\left(\\frac{1}{2}\\right)^{t/T_{1/2}}",
        [
          { symbol: "V_s", meaning: "Stopping potential (depends on frequency f, not intensity)" },
          { symbol: "T_{1/2}", meaning: "Time for half of radioactive nuclei to decay" },
        ],
        "Increasing light intensity increases photocurrent, not maximum electron KE.",
      ),
      quickCheck(
        "If a radioactive isotope has half-life $4\\text{ days}$, what percentage of a fresh sample remains after $12\\text{ days}$?",
        [
          { id: "a", text: "$50\\%$" },
          { id: "b", text: "$25\\%$" },
          { id: "c", text: "$12.5\\%$" },
          { id: "d", text: "$6.25\\%$" },
        ],
        "c",
        "$12 / 4 = 3$ half-lives leave $(1/2)^3 = 1/8 = 12.5\\%$.",
      ),
    ],
    noteNe: [
      p(
        "फोटोइलेक्ट्रिक करेन्ट प्रकाशको **तीव्रता (Intensity)** सँग बढ्छ, तर अधिकतम गतिज ऊर्जा / रोक्ने भोल्टेज $V_s$ केवल **आवृत्ति ($f$)** मा निर्भर रहन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Silicon forward knee voltage is $\\approx 0.7\\text{ V}$ (Germanium $\\approx 0.3\\text{ V}$). Reverse breakdown makes **Zener diodes** ideal voltage regulators.",
      ),
    ],
    exampleNe: [
      p("कुनै रेडियोधर्मी तत्वको अर्धायु $T_{1/2} = 10$ दिन छ भने $30$ दिनमा सुरुको कति अंश बाँकी रहन्छ ?"),
      step(1, "अर्धायु संख्या $n = \\frac{30}{10} = 3$।"),
      step(2, "$\\frac{N}{N_0} = \\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$ ($12.5\\%$ बाँकी रहन्छ)।"),
    ],
    exampleEn: [
      p(
        "A photon of $5.0\\text{ eV}$ strikes a metal with work function $\\phi_0 = 2.2\\text{ eV}$. Find maximum KE of emitted photoelectrons.",
      ),
      step(
        1,
        "$KE_{\\max} = hf - \\phi_0 = 5.0 - 2.2 = 2.8\\text{ eV}$ (Stopping potential $V_s = 2.8\\text{ V}$).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "यदि एक रेडियोधर्मी नमूनामा $80\\text{ g}$ पदार्थ छ र अर्धायु $5$ वर्ष छ भने **$15$ वर्षपछि** कति ग्राम पदार्थ बाँकी रहन्छ ?",
        ),
      ],
      en: [
        p(
          "A radioactive sample weighs $80\\text{ g}$ with half-life $5\\text{ years}$. How many grams remain undecayed after $15\\text{ years}$?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 10,
        tolerance: 0.05,
        unit: "g",
        explanation: {
          ne: [p("$n = 15/5 = 3$ अर्धायु $\\implies 80 \\times (1/2)^3 = 80 / 8 = 10\\text{ g}$।")],
          en: [p("3 half-lives: $80 \\to 40 \\to 20 \\to 10\\text{ g}$.")],
        },
      },
    },
  },

  // ── Chemistry (Units 1, 2, 4) ──────────────────────────────────────────────
  {
    parentCode: "c12-che-physical",
    code: "c12-che-t1-titration-buffers-rate-order",
    titleNe: "भोल्युमेट्रिक अनुमापन, बफर घोल र रासायनिक गतिकी (1st Order)",
    titleEn: "Volumetric Analysis, Henderson Buffer pH & First-Order Kinetics",
    prefix: "NEB 12 Chemistry 1: Titration, Buffers & Kinetics",
    lessonNe: [
      m(
        "N_1 V_1 = N_2 V_2 \\;(\\text{Equivalent } w = \\frac{M}{n\\text{-factor}}), \\qquad t_{1/2\\,(1\\text{st order})} = \\frac{0.693}{k}",
      ),
      p(
        "**बफर घोल (Buffer):** कमजोर अम्ल र त्यसको बलियो क्षारको लवण (जस्तै $\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{COONa}$) ले थोरै अम्ल वा क्षार थप्दा पनि pH स्थिर राख्छ (**$\\text{pH} = \\text{pK}_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}$**)।",
      ),
    ],
    lessonEn: [
      p(
        "**Volumetric titration** equates gram-equivalents via $N_1 V_1 = N_2 V_2$. **Common-ion effect** suppresses ionisation of weak electrolytes and guides qualitative group precipitation. For **first-order kinetics**, half-life $t_{1/2} = \\frac{0.693}{k}$ is completely independent of initial concentration!",
      ),
    ],
    noteNe: [
      p(
        "बलियो अम्ल + कमजोर क्षार (HCl vs $\\text{Na}_2\\text{CO}_3$) टाइट्रेसनमा **Methyl Orange ($3.1–4.4$)**, र कमजोर अम्ल + बलियो क्षार ($\\text{H}_2\\text{C}_2\\text{O}_4$ vs NaOH) मा **Phenolphthalein ($8.2–10$)** प्रयोग गरिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "At equal $[\\text{Salt}] = [\\text{Acid}]$ in an acidic buffer, $\\log(1) = 0 \\implies \\text{pH} = \\text{p}K_a$.",
      ),
    ],
    exampleNe: [
      p("$20\\text{ mL}$ को $0.5\\text{ N}$ HCl उदासीन पार्न $0.25\\text{ N}$ NaOH कति $\\text{mL}$ चाहिन्छ ?"),
      step(1, "$0.5 \\times 20 = 0.25 \\times V_2 \\implies V_2 = 40\\text{ mL}$।"),
    ],
    exampleEn: [
      p("Why is $\\text{H}_2\\text{SO}_4$ (molar mass 98) equal to Equivalent weight $49$?"),
      step(
        1,
        "Dibasic acid supplies $2$ replaceable $H^+$ ions ($n\\text{-factor} = 2$), so $E = 98 / 2 = 49$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि $25\\text{ mL}$ को $0.2\\text{ N}$ अक्सालिक अम्ललाई पूरै उदासीन पार्न $0.1\\text{ N}$ NaOH घोल कति $\\text{mL}$ आवश्यक पर्छ ?",
        ),
      ],
      en: [
        p(
          "What volume (in $\\text{mL}$) of $0.1\\text{ N}$ NaOH completely neutralises $25\\text{ mL}$ of $0.2\\text{ N}$ oxalic acid?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 50,
        tolerance: 0.1,
        unit: "mL",
        explanation: {
          ne: [
            p(
              "$N_1 V_1 = N_2 V_2 \\implies 0.2 \\times 25 = 0.1 \\times V_2 \\implies V_2 = 50\\text{ mL}$।",
            ),
          ],
          en: [p("$0.2 \\times 25 / 0.1 = 50\\text{ mL}$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-che-electro-thermo",
    code: "c12-che-t2-enthalpy-entropy-nernst-emf",
    titleNe: "हेसको नियम, गिब्स मुक्त ऊर्जा (ΔG) र ग्याल्भानिक सेल EMF",
    titleEn: "Hess's Law, Gibbs Free Energy (ΔG = ΔH − TΔS) & Cell EMF",
    prefix: "NEB 12 Chemistry 2: Thermo & Electrochemistry",
    lessonNe: [
      formulaCard(
        "गिब्स मुक्त ऊर्जा (ΔG) र ग्याल्भानिक सेल EMF सूत्र",
        "\\Delta G = \\Delta H - T\\Delta S, \\qquad E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}, \\qquad \\Delta G^\\circ = -n F E^\\circ_{\\text{cell}}",
        [
          { symbol: "ΔG < 0", meaning: "स्वतःस्फूर्त प्रक्रिया (Spontaneous reaction)" },
          { symbol: "LOAN नियम", meaning: "Left = Oxidation = Anode = Negative (Galvanic cell)" },
        ],
        "ΔH < 0 र ΔS > 0 हुँदा प्रतिक्रिया हर तापक्रम (T > 0) मा स्वतःस्फूर्त हुन्छ।",
      ),
      p(
        "**फ्याराडेको पहिलो नियम:** इलेक्ट्रोडमा जम्मा हुने पिण्ड **$m = Z I t$**, र ग्याल्भानिक सेलमा **LOAN** नियम (Left = Oxidation = Anode = Negative) याद राख्नुहोस्।",
      ),
      quickCheck(
        "जब रासायनिक प्रतिक्रियामा $\\Delta H < 0$ (तापक्षेपी) र $\\Delta S > 0$ (अव्यवस्था वृद्धि) हुन्छ, तब प्रक्रिया कहिले स्वतःस्फूर्त हुन्छ ?",
        [
          { id: "a", text: "उच्च तापक्रममा मात्र" },
          { id: "b", text: "न्यून तापक्रममा मात्र" },
          { id: "c", text: "कहिल्यै हुँदैन" },
          { id: "d", text: "सबै तापक्रममा सधैँ स्वतःस्फूर्त ($\\Delta G < 0$)" },
        ],
        "d",
        "$\\Delta H$ ऋणात्मक र $-T\\Delta S$ पनि ऋणात्मक हुने भएकाले $\\Delta G = \\Delta H - T\\Delta S$ हर तापक्रममा ऋणात्मक रहन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "**Spontaneity criterion:** A process runs spontaneously at temperature $T$ iff **$\\Delta G = \\Delta H - T\\Delta S < 0$** (also $\\Delta G^\\circ = -n F E^\\circ_{\\text{cell}}$). Standard Galvanic cell EMF subtracts standard *reduction* potentials: **$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode (Red.)}} - E^\\circ_{\\text{anode (Ox.)}}$**.",
      ),
      formulaCard(
        "Gibbs Free Energy, Electrochemistry & Cell EMF",
        "\\Delta G = \\Delta H - T\\Delta S, \\qquad E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}, \\qquad m = Z I t",
        [
          { symbol: "ΔG° = -nFE°", meaning: "Positive E°cell corresponds to negative ΔG° (spontaneous)" },
          { symbol: "Salt Bridge", meaning: "Completes circuit & keeps half-cells electrically neutral" },
        ],
        "At equilibrium ΔG = 0 and E_cell = 0.",
      ),
      quickCheck(
        "For a Galvanic cell with $E^\\circ_{\\text{cathode}} = +0.80\\text{ V}$ and $E^\\circ_{\\text{anode}} = -0.44\\text{ V}$, compute standard cell EMF ($E^\\circ_{\\text{cell}}$).",
        [
          { id: "a", text: "$+0.36\\text{ V}$" },
          { id: "b", text: "$-1.24\\text{ V}$" },
          { id: "c", text: "$+1.24\\text{ V}$" },
          { id: "d", text: "$-0.36\\text{ V}$" },
        ],
        "c",
        "$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = +0.80 - (-0.44) = +1.24\\text{ V}$.",
      ),
    ],
    noteNe: [
      p(
        "**हेसको नियम (Hess's Law):** रासायनिक प्रतिक्रिया एक वा अनेक चरणमा भए पनि कुल एन्थाल्पी परिवर्तन ($\\Delta H$) उस्तै रहन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Salt bridge maintains **electrical neutrality** in both half-cells without mixing electrolytes directly.",
      ),
    ],
    exampleNe: [
      p(
        "यदि $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$ र $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0.76\\text{ V}$ छ भने डेनियल सेलको मानक EMF निकाल्नुहोस्।",
      ),
      step(
        1,
        "तामा क्याथोड (उच्च अपचयन विभव) र जस्ता एनोड $\\implies E^\\circ_{\\text{cell}} = 0.34 - (-0.76) = +1.10\\text{ V}$।",
      ),
    ],
    exampleEn: [
      p(
        "When $\\Delta H = -40\\text{ kJ}$ and $\\Delta S = +50\\text{ J/K}$, is the reaction spontaneous at ALL temperatures?",
      ),
      step(
        1,
        "Yes! Since $\\Delta H < 0$ and $\\Delta S > 0$, $\\Delta H - T\\Delta S$ is **always negative** at every $T > 0$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि $E^\\circ_{\\text{Ag}^+/\\text{Ag}} = +0.80\\text{ V}$ र $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$ भएमा बन्ने ग्याल्भानिक सेलको मानक विभव $E^\\circ_{\\text{cell}}$ (भोल्टमा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Given $E^\\circ_{\\text{Ag}^+/\\text{Ag}} = +0.80\\text{ V}$ and $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$, calculate $E^\\circ_{\\text{cell}}$ (in Volts).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 0.46,
        tolerance: 0.01,
        unit: "V",
        explanation: {
          ne: [p("$E^\\circ_{\\text{cell}} = 0.80 - 0.34 = 0.46\\text{ V}$।")],
          en: [p("$E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = 0.80 - 0.34 = 0.46\\text{ V}$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-che-organic",
    code: "c12-che-t3-haloalkanes-alcohols-aldehydes",
    titleNe: "अर्ग्यानिक रूपान्तरण: SN1/SN2, अल्डोल संक्षेपण र क्यानिजारो",
    titleEn: "SN1 vs SN2 Mechanisms, Aldol Condensation & Cannizzaro Reaction",
    prefix: "NEB 12 Chemistry 3: Organic Mechanisms",
    lessonNe: [
      list([
        "**SN1 vs SN2:** **SN2** एक चरण, पछाडि आक्रमण, **Walden inversion**, गति **$1^\\circ > 2^\\circ > 3^\\circ$**; **SN1** दुई चरण (कार्बोक्याटायन मध्यवर्ती), रेसेमिक मिश्रण, गति **$3^\\circ > 2^\\circ > 1^\\circ$**।",
        "**अल्डोल (Aldol):** कम्तीमा एक $\\alpha$-हाइड्रोजन भएका एल्डिहाइड/किटोन (जस्तै $\\text{CH}_3\\text{CHO}$) ले फितलो NaOH सँग $\\beta$-हाइड्रोक्सी एल्डिहाइड दिन्छ।",
        "**क्यानिजारो (Cannizzaro):** $\\alpha$-हाइड्रोजन **नभएका** एल्डिहाइड ($\\text{HCHO}$, $\\text{C}_6\\text{H}_5\\text{CHO}$) ले गाढा NaOH सँग अल्कोहल + कार्बोक्सिलिक अम्लको लवण (Disproportionation) बनाउँछन्।",
      ]),
    ],
    lessonEn: [
      table(
        ["Reaction / Mechanism", "Key Structural Requirement", "Signature Product"],
        [
          [
            "**SN1** (Unimolecular)",
            "$3^\\circ$ alkyl halide + polar protic solvent",
            "Racemic mixture ($3^\\circ > 2^\\circ > 1^\\circ$)",
          ],
          [
            "**SN2** (Bimolecular)",
            "$1^\\circ$ / methyl halide + polar aprotic solvent",
            "$100\\%$ stereochemical inversion ($1^\\circ > 2^\\circ > 3^\\circ$)",
          ],
          [
            "**Aldol** (dil. NaOH)",
            "Presence of $\\alpha$-H (Ethanal, Propanone)",
            "$\\beta$-hydroxy aldehyde $\\to \\alpha,\\beta$-unsaturated carbonyl",
          ],
          [
            "**Cannizzaro** (conc. NaOH)",
            "**Absence** of $\\alpha$-H (Formaldehyde, Benzaldehyde)",
            "1 alcohol + 1 carboxylate salt (Self redox)",
          ],
        ],
        "NEB 12 Organic Reactions Mastery",
      ),
    ],
    noteNe: [
      p(
        "**इथेनोलबाट इथानोइक अम्ल (Ascent/Oxidation)** र **हफम्यान ब्रोमामाइड ($R-CONH_2 + Br_2 + 4KOH \\to R-NH_2$, एक कार्बन घटाउने — Step down!)** बोर्ड परीक्षामा अत्यन्त महत्त्वपूर्ण छन्।",
      ),
    ],
    noteEn: [
      p(
        "**Iodoform test ($\\text{I}_2 + \\text{NaOH}$)** identifies both Ethanol AND Ethanal (and methyl ketones $\\text{CH}_3\\text{CO}-$), forming yellow $\\text{CHI}_3$ precipitate!",
      ),
    ],
    exampleNe: [
      p(
        "फर्माल्डिहाइड ($\\text{HCHO}$) र एसिटाल्डिहाइड ($\\text{CH}_3\\text{CHO}$) बिच फितलो vs गाढा NaOH प्रतिक्रिया भिन्नता बताउनुहोस्।",
      ),
      step(1, "$\\text{CH}_3\\text{CHO}$ मा $\\alpha$-H भएकाले फितलो NaOH सँग **Aldol condensation** दिन्छ।"),
      step(
        2,
        "$\\text{HCHO}$ मा $\\alpha$-H नभएकाले गाढा NaOH सँग **Cannizzaro reaction** दिई मिथेनोल + सोडियम फर्मेट बनाउँछ।",
      ),
    ],
    exampleEn: [
      p(
        "Convert Ethanoic acid ($\\text{CH}_3\\text{COOH}$) into Methanamine ($\\text{CH}_3\\text{NH}_2$) in two clean steps.",
      ),
      step(1, "Treat with $\\text{NH}_3$ & heat $\\to$ Acetamide ($\\text{CH}_3\\text{CONH}_2$)."),
      step(
        2,
        "Apply **Hofmann Bromamide reaction** ($\\text{Br}_2 + 4\\text{KOH}$) $\\to \\text{CH}_3\\text{NH}_2$ (1 fewer carbon).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "अल्फा-हाइड्रोजन ($\\alpha$-H) नभएको कारण गाढा $\\text{NaOH}$ सँग **क्यानिजारो प्रतिक्रिया (Cannizzaro reaction)** दिने यौगिक कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which aldehyde lacks an $\\alpha$-hydrogen and therefore undergoes the **Cannizzaro reaction** in concentrated NaOH?",
        ),
      ],
      options: [
        opt("a", "एसिटाल्डिहाइड ($\\text{CH}_3\\text{CHO}$)", "Acetaldehyde (Ethanal)"),
        opt("b", "प्रोपानाल ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)", "Propanal"),
        opt("c", "फर्माल्डिहाइड ($\\text{HCHO}$)", "Formaldehyde (Methanal)"),
        opt("d", "एसिटोन ($\\text{CH}_3\\text{COCH}_3$)", "Acetone (Propanone)"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "एसिटाल्डिहाइडमा ३ $\\alpha$-H भएकाले Aldol दिन्छ।",
            en: "Ethanal has 3 $\\alpha$-hydrogens (Aldol).",
          },
          b: { ne: "प्रोपानालमा २ $\\alpha$-H छन्।", en: "Propanal has 2 $\\alpha$-hydrogens." },
          d: {
            ne: "एसिटोन किटोन हो र ६ $\\alpha$-H छन्।",
            en: "Acetone is a ketone with 6 $\\alpha$-hydrogens.",
          },
        }),
        explanation: {
          ne: [
            p(
              "$\\text{HCHO}$ मा कार्बोनिल कार्बनसँगै जोडिएको अर्को कार्बन नै नभएकाले $\\alpha$-H शून्य हुन्छ र क्यानिजारो दिन्छ।",
            ),
          ],
          en: [
            p(
              "Formaldehyde ($\\text{HCHO}$) has no $\\alpha$-carbon/hydrogens, undergoing self-oxidation/reduction in Cannizzaro reaction.",
            ),
          ],
        },
      },
    },
  },

  // ── Mathematics, Biology, CS & Accounting (5 High-Yield Board Topics) ──────
  {
    parentCode: "c12-mat-algebra",
    code: "c12-mat-t1-permutations-binomial-theorem",
    titleNe: "क्रमचय/सञ्चय (P(n,r), C(n,r)) र द्विपद प्रमेय (Binomial)",
    titleEn: "Permutations, Combinations & Binomial General Term",
    prefix: "NEB 12 Maths 1: Permutations & Binomial",
    lessonNe: [
      p(
        "क्रम महत्त्वपूर्ण हुँदा **क्रमचय ($^nP_r = \\frac{n!}{(n-r)!}$)** र समूह छान्दा **सञ्चय ($^nC_r = \\frac{n!}{r!(n-r)!}$)** प्रयोग हुन्छ। द्विपद $(x + a)^n$ को $(r+1)$ औँ सामान्य पद:",
      ),
      m("T_{r+1} = \\binom{n}{r} x^{n-r} a^r, \\qquad ^nC_r = \\,^nC_{n-r}"),
    ],
    lessonEn: [
      p(
        "**Permutation ($^nP_r$)** arranges ordered lists ($n!$ for $n$ distinct items; $\\frac{n!}{p!q!}$ with identical repeats); **Combination ($^nC_r$)** selects unordered committees. In $(x + a)^n$, the **$(r+1)$-th general term** is $T_{r+1} = \\binom{n}{r}x^{n-r}a^r$; middle term is $T_{\\frac{n}{2}+1}$ when $n$ is even.",
      ),
    ],
    noteNe: [p("यदि **$^nC_x = \\,^nC_y$** र $x \\neq y$ छ भने तुरुन्त **$x + y = n$** हुन्छ — यो बोर्ड सर्टकट हो!")],
    noteEn: [
      p(
        "Sum of all binomial coefficients $\\binom{n}{0} + \\binom{n}{1} + \\dots + \\binom{n}{n} = 2^n$ (just plug $x=a=1$)!",
      ),
    ],
    exampleNe: [p("यदि $^nC_8 = \\,^nC_6$ छ भने $n$ को मान निकाल्नुहोस्।"), step(1, "$n = 8 + 6 = 14$।")],
    exampleEn: [
      p("In how many distinct ways can all letters of `'NEPAL'` vs `'APPLE'` be arranged?"),
      step(1, "`NEPAL` (5 unique letters): $5! = 120$; `APPLE` (2 P's): $\\frac{5!}{2!} = 60$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("यदि $^nC_5 = \\,^nC_7$ छ भने $n$ को मान कति हुन्छ ?")],
      en: [p("If $\\binom{n}{5} = \\binom{n}{7}$, find $n$.")],
      answer: {
        type: "numeric",
        value: 12,
        tolerance: 0,
        explanation: {
          ne: [p("$^nC_a = \\,^nC_b \\;(a\\neq b) \\implies n = a + b = 5 + 7 = 12$।")],
          en: [p("$n = 5 + 7 = 12$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-mat-calculus",
    code: "c12-mat-t2-integration-lhospital-diff-eq",
    titleNe: "समाकलन (Integration by Parts/Substitution) र अवकल समीकरण",
    titleEn: "Integration Methods, Definite Area & 1st-Order Differential Equations",
    prefix: "NEB 12 Maths 2: Integration & Diff Equations",
    lessonNe: [
      formulaCard(
        "समाकलन र प्रथम-क्रम रैखिक अवकल समीकरण सूत्र",
        "\\int u\\,v\\,dx = u\\int v\\,dx - \\int \\left(\\frac{du}{dx}\\int v\\,dx\\right)dx, \\qquad \\text{IF} = e^{\\int P\\,dx}",
        [
          { symbol: "ILATE", meaning: "Inverse, Log, Algebraic, Trig, Exponential (u छान्ने क्रम)" },
          { symbol: "Odd Function", meaning: "∫₋ₐᵃ f(x)dx = 0 यदि f(-x) = -f(x)" },
        ],
        "L'Hôpital's rule मा 0/0 वा ∞/∞ रूप मात्र हुँदा अंश र हर दुवैको छुट्टाछुट्टै डेरिभेटिभ लिनुहोस्।",
      ),
      p(
        "र प्रथम क्रम अवकल समीकरण $\\frac{dy}{dx} + P(x)y = Q(x)$ का लागि समाकलन गुणक **$\\text{IF} = e^{\\int P\\,dx}$** अनि हल: **$y \\cdot \\text{IF} = \\int Q \\cdot \\text{IF}\\,dx + C$**।",
      ),
      quickCheck(
        "ILATE नियमअनुसार $\\int x \\ln x\\,dx$ मा कुन पदलाई पहिलो फलन $u$ मानिन्छ ?",
        [
          { id: "a", text: "$x$ (Algebraic)" },
          { id: "b", text: "$\\ln x$ (Logarithmic)" },
          { id: "c", text: "जुन राखे पनि एउटै हुन्छ" },
          { id: "d", text: "$dx$" },
        ],
        "b",
        "ILATE क्रममा **L (Logarithmic)** शब्द **A (Algebraic)** भन्दा अगाडि आउने भएकाले $u = \\ln x$ र $v = x$ मानिन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Choose $u$ for **Integration by Parts** via **ILATE** (*Inverse, Log, Algebraic, Trig, Exponential*). For **Linear Differential Equations** $\\frac{dy}{dx} + Py = Q$, compute Integrating Factor **$IF = e^{\\int P\\,dx}$**, giving solution $y\\,(IF) = \\int Q\\,(IF)\\,dx + C$.",
      ),
      formulaCard(
        "Integration by Parts (ILATE) & Integrating Factor",
        "\\int u\\,v\\,dx = u\\int v\\,dx - \\int (u'\\textstyle\\int v\\,dx)dx, \\qquad IF = e^{\\int P\\,dx}",
        [
          { symbol: "ILATE", meaning: "Priority order to pick u (Inverse → Log → Alg → Trig → Exp)" },
          { symbol: "y · IF", meaning: "Solution: y·IF = ∫ Q·IF dx + C" },
        ],
        "Before integrating symmetric limits [-a, a], check whether f(-x) = -f(x) (odd → 0!).",
      ),
      quickCheck(
        "In $\\int x \\ln x\\,dx$, which factor should be chosen as $u$ using the **ILATE** rule?",
        [
          { id: "a", text: "$x$" },
          { id: "b", text: "$\\ln x$" },
          { id: "c", text: "$x \\ln x$" },
          { id: "d", text: "Neither" },
        ],
        "b",
        "**L**ogarithmic (`ln x`) precedes **A**lgebraic (`x`) in I-L-A-T-E.",
      ),
    ],
    noteNe: [
      p(
        "निश्चित समाकलन (Definite integral) $\\int_{-a}^{a} f(x)\\,dx = 0$ तुरुन्तै हुन्छ जब $f(-x) = -f(x)$ (**Odd function**, जस्तै $x^3$ वा $\\sin x$) हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Standard integrals to master: $\\int \\frac{dx}{a^2 + x^2} = \\frac{1}{a}\\tan^{-1}\\frac{x}{a} + C$, and $\\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\frac{x}{a} + C$.",
      ),
    ],
    exampleNe: [
      p("मान निकाल्नुहोस्: $\\int_0^2 (3x^2 + 2x)\\,dx$"),
      step(1, "समाकलन: $[x^3 + x^2]_0^2 = (8 + 4) - 0 = 12$।"),
    ],
    exampleEn: [
      p("Evaluate $\\int_{-3}^{3} x^5\\cos x\\,dx$ without integrating."),
      step(
        1,
        "$f(-x) = (-x)^5 \\cos(-x) = -x^5\\cos x = -f(x)$ (Odd function on symmetric $[-3, 3]$) $\\implies \\mathbf{0}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("निश्चित समाकलन $\\int_0^3 2x\\,dx$ को मान कति हुन्छ ?")],
      en: [p("Evaluate the definite integral $\\int_0^3 2x\\,dx$.")],
      answer: {
        type: "numeric",
        value: 9,
        tolerance: 0.01,
        explanation: {
          ne: [p("$[x^2]_0^3 = 3^2 - 0 = 9$।")],
          en: [p("$[x^2]_0^3 = 9$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-bio-botany",
    code: "c12-bio-t1-genetics-transcription-translation",
    titleNe: "आनुवंशिकी कोड, ट्रान्सक्रिप्सन र प्रोटिन संश्लेषण (Central Dogma)",
    titleEn: "Central Dogma: DNA Replication, Transcription & Translation",
    prefix: "NEB 12 Biology: Genetics & Protein Synthesis",
    lessonNe: [
      p(
        "आणविक जीवविज्ञानको **Central Dogma: DNA $\\xrightarrow{\\text{Transcription}}$ mRNA $\\xrightarrow{\\text{Translation}}$ Protein**:",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "DNA (न्युक्लियस)", detail: "टेम्प्लेट 3'→5' (A, T, G, C)", tone: "primary" },
            { label: "Transcription", detail: "RNA Polymerase द्वारा mRNA निर्माण", tone: "warning" },
            { label: "mRNA (कोडन)", detail: "A→U, T→A, C↔G (5'→3')", tone: "primary" },
            { label: "Translation", detail: "राइबोसोम + tRNA एन्टिकोडन", tone: "success" },
            { label: "Protein", detail: "पेप्टाइड बन्धनयुक्त पोलिपेप्टाइड", tone: "success" },
          ],
        },
        "आणविक जीवविज्ञानको Central Dogma प्रवाहचित्र",
        "युक्यारियोटमा परिपक्व mRNA बन्न Introns काटिन्छन् (Splicing) र Exons जोडिन्छन्।",
      ),
      list([
        "**Transcription (न्युक्लियस भित्र):** RNA Polymerase ले टेम्प्लेट DNA बाट पूरक **mRNA** ($A\\to U, T\\to A, G\\leftrightarrow C$) बनाउँछ।",
        "**Genetic Code:** ३ आधारको ट्रिप्लेट (Triplet codon); **AUG** (Start / Methionine), र ३ **Stop codons (UAA, UAG, UGA)**।",
        "**Translation (राइबोसोममा):** tRNA को एन्टिकोडनले mRNA कोडन पढेर अमीनो एसिड जोडी पोलिपेप्टाइड बनाउँछ।",
      ]),
      quickCheck(
        "युक्यारियोटिक mRNA प्रशोधन (Splicing) मा प्रोटिनका लागि **नचाहिने** र काटिएर हटाइने खण्ड कुन हो ?",
        [
          { id: "a", text: "Exons" },
          { id: "b", text: "Introns" },
          { id: "c", text: "AUG Codon" },
          { id: "d", text: "Poly-A Tail" },
        ],
        "b",
        "**Introns** (Intervening non-coding segments) काटिएर हट्छन् र **Exons** (Expressed coding segments) आपसमा जोडिन्छन्।",
      ),
    ],
    lessonEn: [
      p(
        "Gene expression flows **DNA $\\to$ mRNA $\\to$ Polypeptide**: Eukaryotic pre-mRNA splices out non-coding **introns** and joins **exons** before exiting the nucleus. Know the **64 codons** table anchors: Start **`AUG`** (Methionine) and Stop codons **`UAA, UAG, UGA`**.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "DNA Template", detail: "3'→5' strand (A, T, G, C)", tone: "primary" },
            { label: "Transcription", detail: "RNA Polymerase in nucleus", tone: "warning" },
            { label: "Mature mRNA", detail: "U replaces T; introns spliced", tone: "primary" },
            { label: "Translation", detail: "Ribosome + tRNA anticodons", tone: "success" },
            { label: "Polypeptide", detail: "Folded functional protein", tone: "success" },
          ],
        },
        "Central Dogma of Molecular Biology",
        "Genetic information flows one-way during normal gene expression from DNA via mRNA to protein.",
      ),
      quickCheck(
        "During eukaryotic RNA splicing, which segments are **removed** from pre-mRNA before translation?",
        [
          { id: "a", text: "Exons" },
          { id: "b", text: "Introns" },
          { id: "c", text: "Start codon AUG" },
          { id: "d", text: "5' methyl-G cap" },
        ],
        "b",
        "**Introns** are spliced out; **exons** stay joined in mature mRNA.",
      ),
    ],
    noteNe: [p("RNA मा थाइमिन ($T$) नहुने हुँदा DNA टेम्प्लेटको `A` सँग mRNA मा सधैँ **`U` (Uracil)** जोडिन्छ!")],
    noteEn: [
      p(
        "In Lac Operon regulation, Lactose acts as the **inducer** disabling the repressor so RNA polymerase transcribes $\\beta$-galactosidase genes.",
      ),
    ],
    exampleNe: [
      p("यदि DNA टेम्प्लेट श्रृंखला `3'-TAC GGA ATT-5'` छ भने बन्ने mRNA श्रृंखला लेख्नुहोस्।"),
      step(1, "$T\\to A, A\\to U, C\\to G, G\\to C$: **`5'-AUG CCU UAA-3'`** (Start → Proline → Stop!)।"),
    ],
    exampleEn: [
      p("Contrast **Introns** vs **Exons** in eukaryotic RNA processing."),
      step(
        1,
        "**Exons** are expressed coding segments retained in mature mRNA; **Introns** are intervening non-coding regions removed by splicing.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("प्रोटिन संश्लेषण सुरु गर्ने 'Start Codon' (प्रारम्भ कोडन) कुन हो ?")],
      en: [
        p("Which mRNA triplet acts universally as the initiation (**Start**) codon coding for Methionine?"),
      ],
      options: [
        opt("a", "UAA", "UAA"),
        opt("b", "UGA", "UGA"),
        opt("c", "AUG", "AUG"),
        opt("d", "UAG", "UAG"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "UAA त Stop codon (Ochre) हो।", en: "UAA is a stop codon." },
          b: { ne: "UGA पनि Stop codon (Opal) हो।", en: "UGA is a stop codon." },
          d: { ne: "UAG पनि Stop codon (Amber) हो।", en: "UAG is a stop codon." },
        }),
        explanation: {
          ne: [p("**AUG** Start codon हो जसले ट्रान्सलेसन सुरु गर्छ, जबकि UAA, UAG र UGA तीन Stop codon हुन्।")],
          en: [p("**AUG** initiates translation (Methionine), whereas UAA, UAG, and UGA terminate it.")],
        },
      },
    },
  },
  {
    parentCode: "c12-comp-dbms-net",
    code: "c12-comp-t1-normalization-sql-networking",
    titleNe: "डाटाबेस Normalization (1NF/2NF/3NF), IP Addressing र OSI लेयर",
    titleEn: "Database Normalisation (1NF–3NF), IPv4 Classes & OSI Model",
    prefix: "NEB 12 Computer: Normalisation & OSI/IP",
    lessonNe: [
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "1NF (Atomic Cells)", detail: "दोहोरिने स्तम्भ/बहुमान नराख्ने", tone: "neutral" },
            { label: "2NF (Full Key)", detail: "आंशिक निर्भरता (Partial dependency) हटाउने", tone: "primary" },
            {
              label: "3NF (Clean Schema)",
              detail: "सङ्क्रमणीय निर्भरता (Transitive dependency) हटाउने",
              tone: "success",
            },
          ],
        },
        "रिलेसनल डेटाबेस Normalization क्रम (1NF → 2NF → 3NF)",
        "यसले Update, Insertion र Deletion त्रुटि (Anomalies) पूर्ण रूपमा हटाउँछ।",
      ),
      list([
        "**Normalisation (डेटा दोहोरोपन हटाउने):** **1NF** (Atomic मान — एउटै कोठामा बहुमान नराख्ने), **2NF** (आंशिक निर्भरता हटाउने), **3NF** (सङ्क्रमणीय निर्भरता — Transitive dependency हटाउने)।",
        "**IPv4 वर्ग:** **Class A** (`1–126`, `/8`), **Class B** (`128–191`, `/16`), **Class C** (`192–223`, `/24` — घर/स्कुल LAN जस्तै `192.168.1.x`)।",
        "**७ OSI लेयर (तल $\\to$ माथि):** Physical → Data Link (MAC/Switch) → Network (IP/Router) → Transport (TCP/UDP) → Session → Presentation → Application।",
      ]),
    ],
    lessonEn: [
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "1NF (Atomic Values)", detail: "Eliminate repeating groups/lists", tone: "neutral" },
            { label: "2NF (Full Dependency)", detail: "Remove partial key dependencies", tone: "primary" },
            {
              label: "3NF (Zero Redundancy)",
              detail: "Remove transitive non-key dependencies",
              tone: "success",
            },
          ],
        },
        "Database Normalisation Pipeline (1NF → 2NF → 3NF)",
        "Each normal form eliminates a stricter class of insert/update/delete anomalies.",
      ),
      p(
        "Clean relational design removes insert/update/delete anomalies via **1NF** (atomic cells), **2NF** (no partial key dependencies), and **3NF** (no non-key transitive dependencies). Pair this with **OSI 7 Layers** (Switch operates at Layer 2 Data Link; Router at Layer 3 Network; TCP/UDP reliable vs fast delivery at Layer 4 Transport).",
      ),
    ],
    noteNe: [
      p(
        "याद राख्ने सजिलो सूत्र (तलबाट माथि OSI): **Please Do Not Throw Sausage Pizza Away** (Physical, Data Link, Network, Transport, Session, Presentation, Application)!",
      ),
    ],
    noteEn: [
      p(
        "**IPv4 uses 32 bits** (4 dotted octets $0–255$); **IPv6 uses 128 bits** in hexadecimal to solve IP exhaustion.",
      ),
    ],
    exampleNe: [
      p("`192.168.10.25` कुन IPv4 क्लास र कसको उदाहरण हो ?"),
      step(1, "पहिलो अक्टेट `192` ($192–223$ भित्र) भएकाले **Class C** निजी (Private LAN) IP ठेगाना हो।"),
    ],
    exampleEn: [
      p("Contrast **TCP** vs **UDP** at the OSI Transport Layer."),
      step(
        1,
        "**TCP:** Connection-oriented, guarantees ordered delivery (Web HTTP, Email); **UDP:** Connectionless, low-latency (Live video/gaming/DNS).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("OSI मोडेलको कुन तह (Layer) ले IP ठेगाना र राउटिङ (Routing) व्यवस्थापन गर्छ ?")],
      en: [
        p("Which layer of the OSI model handles logical IP addressing and packet routing across networks?"),
      ],
      options: [
        opt("a", "Physical Layer (Layer 1)", "Layer 1: Physical"),
        opt("b", "Data Link Layer (Layer 2)", "Layer 2: Data Link"),
        opt("c", "Network Layer (Layer 3)", "Layer 3: Network"),
        opt("d", "Session Layer (Layer 5)", "Layer 5: Session"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "Physical layer ले बिट/विद्युत सिग्नल मात्र पठाउँछ।",
            en: "Layer 1 transmits raw bits/signals.",
          },
          b: { ne: "Data Link ले MAC ठेगाना र स्विच हेर्छ।", en: "Layer 2 handles MAC frames." },
          d: { ne: "Session layer ले संवाद सत्र कायम राख्छ।", en: "Layer 5 manages sessions." },
        }),
        explanation: {
          ne: [p("**Network Layer (Layer 3)** ले तार्किक IP ठेगाना र राउटर मार्फत पथ निर्धारण गर्छ।")],
          en: [p("IP addressing and routing belong strictly to **Layer 3 (Network Layer)**.")],
        },
      },
    },
  },
  {
    parentCode: "c12-acc-company",
    code: "c12-acc-t1-share-capital-forfeiture-cashflow",
    titleNe: "कम्पनी लेखा: सेयर निष्कासन, जफत (Forfeiture) र नगद प्रवाह विवरण",
    titleEn: "Issue & Forfeiture of Shares, Pro-rata & Cash Flow Statement",
    prefix: "NEB 12 Accountancy: Share Capital & Cash Flow",
    lessonNe: [
      p("नेपालको NEB कक्षा १२ लेखाको मुख्य हिस्सा **सेयर पुँजी** र **नगद प्रवाह (Operating, Investing, Financing)**:"),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Application", detail: "सेयर आवेदन र बैंक रकम प्राप्ति", tone: "neutral" },
            { label: "Allotment & Calls", detail: "किस्ता माग र Calls-in-Arrears पहिचान", tone: "primary" },
            { label: "Forfeiture (जफत)", detail: "नतिरेका सेयर रद्द → Share Forfeiture Cr.", tone: "warning" },
            {
              label: "Reissue → Cap. Reserve",
              detail: "पुनः जारीपछि बचेको नाफा Capital Reserve मा",
              tone: "success",
            },
          ],
        },
        "सेयर पुँजी जीवनचक्र (Issue → Forfeiture → Reissue)",
        "सेयर जफत गर्दा सधैँ Called-up फेस भ्यालु मात्र Share Capital A/c मा डेबिट गरिन्छ।",
      ),
      list([
        "**सेयर निष्कासन:** सममूल्य (Par = रु. १००), प्रिमियम (Securities Premium Cr.), र बट्टा। **Calls-in-Arrears** नतिरिएमा सेयर जफत (**Share Forfeiture**) गर्दा *Share Capital* खातामा **Called-up रकम** मात्र डेबिट र *प्राप्त भइसकेको* रकम `Share Forfeiture A/c` मा क्रेडिट गरिन्छ!",
        "**नगद प्रवाह (Cash Flow Statement — Direct/Indirect):** ३ गतिविधि — **(१) Operating** (ग्राहक/आपूर्तिकर्ता नगद), **(२) Investing** (स्थिर सम्पत्ति खरिद/बिक्री), **(३) Financing** (सेयर/ऋण निष्कासन र लाभांश भुक्तानी)।",
      ]),
    ],
    lessonEn: [
      p(
        "When a shareholder defaults and directors **forfeit shares**, debit **`Share Capital A/c`** strictly with the **called-up face value**, credit unpaid calls, and credit paid face value to **`Share Forfeiture A/c`**. On **Cash Flow Statements**, check Depreciation (added back in Indirect Operating) and Fixed Asset purchases (Investing outflow).",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Application", detail: "Share subscription money received", tone: "neutral" },
            { label: "Allotment & Calls", detail: "Instalments called; arrear tracking", tone: "primary" },
            { label: "Forfeiture", detail: "Dr. Share Capital (called-up); Cr. Forfeiture", tone: "warning" },
            {
              label: "Reissue → Cap. Reserve",
              detail: "Unused forfeiture balance → Capital Reserve",
              tone: "success",
            },
          ],
        },
        "Share Capital Issue, Forfeiture & Reissue Flow",
        "Discount allowed on reissue is capped strictly at the amount already collected on those shares.",
      ),
    ],
    noteNe: [
      p(
        "जफत गरिएको सेयर पुन: निष्कासन (Reissue) पछि `Share Forfeiture` मा बचेको नाफा रकम **`Capital Reserve A/c`** मा सारिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Securities Premium already collected on forfeited shares is NEVER reversed or credited to Share Forfeiture.",
      ),
    ],
    exampleNe: [
      p(
        "रु. १०० अङ्कित (पूरा Called-up) १०० कित्ता सेयरमा रु. ३० अन्तिम किस्ता नतिरी जफत गरिएमा Share Forfeiture मा कति जम्मा हुन्छ ?",
      ),
      step(
        1,
        "प्राप्त भइसकेको रकम $= 100 - 30 = \\text{रु. } 70$ प्रति कित्ता $\\implies 100 \\times 70 = \\text{रु. } 7,000$।",
      ),
    ],
    exampleEn: [
      p("Classify 'Issue of Equity Shares' and 'Purchase of Machinery' on a Cash Flow Statement."),
      step(
        1,
        "Issue of Equity Shares $\\to$ **Financing Inflow**; Purchase of Machinery $\\to$ **Investing Outflow**.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "रु. १०० पूरा माग (Called-up) गरिएको २०० कित्ता सेयरमा प्रति कित्ता रु. ६० तिरेर बाँकी रु. ४० नतिर्दा सेयर जफत गरियो। `Share Forfeiture A/c` मा कति रुपैयाँ क्रेडिट हुन्छ ?",
        ),
      ],
      en: [
        p(
          "200 shares of Rs. $100$ face value (fully called-up) on which Rs. $60$/share was paid are forfeited for non-payment of Rs. $40$. How much is credited to `Share Forfeiture A/c` (in Rs.)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 12000,
        tolerance: 1,
        unit: "Rs.",
        explanation: {
          ne: [p("प्राप्त रकम जफत $= 200 \\times 60 = \\text{रु. } 12,000$।")],
          en: [p("Paid amount forfeited $= 200 \\times 60 = \\text{Rs. } 12,000$.")],
        },
      },
    },
  },
];

/** Populates 12 high-yield bilingual NEB Class 12 board topics. */
export async function seedNeb12CoreTopics(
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
    NEB12_CORE_TOPICS,
    stats,
    existingTitles,
  );
}

import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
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
 * Wave 10 Milestone (Part A) — 5 deeper NEB Class 11 Physics, Chemistry & Maths topics.
 */
export const NEB11_WAVE10_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c11-phy-kinematics",
    code: "c11-phy-t7-projectile-relative-velocity-circular",
    titleNe: "प्रक्षेप्य गति (Projectile), सापेक्ष वेग (वर्षा–छाता) र समरूप वृत्तीय गति",
    titleEn: "Projectile Motion Trajectories, Relative Velocity (Rain-Umbrella) & Circular Dynamics",
    prefix: "NEB 11 Physics 7: Projectiles & Circular",
    lessonNe: [
      p(
        "गुरुत्वको प्रभावमा निश्चित कोण $\\theta$ बाट फ्याँकिएको पिण्डको पथ परवलयाकार (**Parabolic**) हुन्छ जहाँ **क्षितिज वेग $u\\cos\\theta$ सधैँ स्थिर** रहन्छ र उच्चतम बिन्दुमा **ठाडो वेग $v_y = 0$** तर **त्वरण $g$ तलतिर** कायमै रहन्छ!",
      ),
      m(
        "T = \\frac{2u\\sin\\theta}{g}, \\qquad H = \\frac{u^2\\sin^2\\theta}{2g}, \\qquad R = \\frac{u^2\\sin 2\\theta}{g}, \\qquad a_c = \\frac{v^2}{r} = \\omega^2 r",
      ),
      table(
        ["अवस्था", "भौतिक सूत्र / कोण", "NEB / IOE मुख्य निष्कर्ष"],
        [
          [
            "**समान क्षितिज दूरी ($R$)**",
            "पूरक कोण **$\\theta$ र $(90^\\circ - \\theta)$**",
            "समान गति $u$ बाट फ्याँक्दा $30^\\circ$ र $60^\\circ$ ले ठ्याक्कै उही $R$ दिन्छन्!",
          ],
          [
            "**अधिकतम क्षितिज दूरी**",
            "$\\theta = 45^\\circ \\implies R_{\\max} = \\frac{u^2}{g}$",
            "त्यस बेला $R_{\\max} = 4H_{\\max}$",
          ],
          [
            "**न्यूनतम नदी पार (Shortest Time vs Path)**",
            "न्यूनतम समय $= \\frac{d}{v_b}$ (**नदी लम्बवत $90^\\circ$**); सीधा पार (**Shortest Path**): $\\sin\\theta = \\frac{v_r}{v_b}$",
            "नदी गति $v_r < v_b$ हुँदा मात्र सीधै पारी पुगिन्छ",
          ],
          [
            "**अभिकेन्द्र बल (Centripetal)**",
            "$F_c = \\frac{mv^2}{r}$, कार्य $W = 0$ (स्थानान्तरण लम्बवत!)",
            "मोडमा बैंकिङ कोण: $\\tan\\theta = \\frac{v^2}{rg}$",
          ],
        ],
        "प्रक्षेप्य, सापेक्ष र वृत्तीय गतिको सूत्र सारांश",
      ),
    ],
    lessonEn: [
      p(
        "Remember three NEB Class 11 & IOE Mechanics essentials:\n1. **Highest Point of a Projectile:** Speed is NOT zero (unless launched straight at $90^\\circ$)! Minimum speed occurs at the peak and equals **$u\\cos\\theta$**, so kinetic energy there equals $K_0\\cos^2\\theta$.\n2. **Rain-Umbrella Problem:** Rain velocity relative to a walking person is $\\vec{v}_{r,m} = \\vec{v}_r - \\vec{v}_m$. Hold your umbrella forward at $\\tan\\theta = \\frac{v_{\\text{man}}}{v_{\\text{rain}}}$ from vertical!\n3. **Banked Highway Curve:** Ideal zero-friction banking angle obeys $\\tan\\theta = \\frac{v^2}{rg}$, completely independent of vehicle mass $m$!",
      ),
    ],
    noteNe: [
      p(
        "**शीर्ष बिन्दु जाल:** प्रक्षेप्य पथको उच्चतम शिखरमा **वेग क्षितिज ($u\\cos\\theta$) र गुरुत्व त्वरण ($g$) ठाडो तलतिर** रहने हुँदा दुवै बीचको कोण ठीक **$90^\\circ$** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Complementary angle insight: For $\\theta$ and $(90^\\circ - \\theta)$ at equal speed $u$, horizontal range $R$ stays identical, while the ratio of peak heights is $H_1 / H_2 = \\tan^2\\theta$!",
      ),
    ],
    exampleNe: [
      p("कुनै बल $40\\text{ m/s}$ वेगमा $30^\\circ$ कोणमा फ्याँक्दा अधिकतम उचाइ बिन्दुमा कति गति बाँकी रहन्छ ?"),
      step(
        1,
        "शीर्ष बिन्दुमा ठाडो घटक $0$ र क्षितिज घटक मात्र बाँकी: $v_{\\text{top}} = u\\cos 30^\\circ = 40 \\times \\frac{\\sqrt{3}}{2} = \\mathbf{20\\sqrt{3}\\text{ m/s}}$।",
      ),
    ],
    exampleEn: [
      p("Find maximum horizontal range of a shot thrown at $20\\text{ m/s}$ taking $g = 10\\text{ m/s}^2$."),
      step(
        1,
        "$R_{\\max} = \\frac{u^2}{g} = \\frac{400}{10} = \\mathbf{40\\text{ m}}$ (achieved at $\\theta = 45^\\circ$).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एक प्रक्षेप्यलाई $g = 10\\text{ m/s}^2$ भएको ठाउँमा $45^\\circ$ कोणबाट **$30\\text{ m/s}$** गतिले फ्याँकियो भने प्राप्त हुने **अधिकतम क्षितिज दूरी ($R_{\\max}$, मिटरमा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A projectile is launched at $45^\\circ$ with speed $30\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). Calculate its **maximum horizontal range (in m)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 90,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$R_{\\max} = \\frac{u^2\\sin 90^\\circ}{g} = \\frac{30^2}{10} = \\frac{900}{10} = 90\\text{ m}$।",
            ),
          ],
          en: [p("$R_{\\max} = u^2 / g = 900 / 10 = 90\\text{ m}$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-phy-work-energy",
    code: "c11-phy-t8-gravitation-kepler-escape-satellite",
    titleNe: "गुरुत्वाकर्षण, केप्लरका नियम, पलायन वेग र भू-स्थिर उपग्रह (Geostationary)",
    titleEn: "Gravitation, Altitude/Depth Variation of g, Kepler's Laws & Geostationary Satellites",
    prefix: "NEB 11 Physics 8: Gravitation & Satellites",
    lessonNe: [
      p(
        "पृथ्वी सतहमा गुरुत्व प्रवेग $g = \\frac{GM}{R^2} \\approx 9.8\\text{ m/s}^2$ हुन्छ। उचाइ ($h$) मा जाँदा र खानीको गहिराइ ($d$) मा पस्दा **दुवैतिर $g$ को मान घट्छ** र पृथ्वीको ठीक केन्द्रमा भार शून्य हुन्छ!",
      ),
      m(
        "g_h = g\\left(1 + \\frac{h}{R}\\right)^{-2}, \\qquad g_d = g\\left(1 - \\frac{d}{R}\\right), \\qquad v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2\\text{ km/s}",
      ),
      table(
        ["अवधारणा", "सटीक सूत्र", "NEB परीक्षा मुख्य निष्कर्ष"],
        [
          [
            "**समान घट्ने उचाइ/गहिराइ**",
            "सानो $h$ को लागि $\\frac{2h}{R} = \\frac{d}{R}$",
            "अर्थात् **$d = 2h$** मा $g$ बराबर घट्छ!",
          ],
          [
            "**केप्लरको तेस्रो नियम**",
            "$T^2 \\propto r^3$",
            "कक्षीय अर्धव्यास ४ गुणा पार्दा आवर्तकाल $4^{3/2} = \\mathbf{8}$ गुणा हुन्छ",
          ],
          [
            "**कक्षीय वेग र ऊर्जा**",
            "$v_o = \\sqrt{\\frac{GM}{r}}$, कुल ऊर्जा $E = -\\frac{GMm}{2r}$",
            "पलायन वेग $v_e = \\sqrt{2}\\,v_o$ (अर्थात् $41.4\\%$ वृद्धिमा पलायन!)",
          ],
          [
            "**भू-स्थिर उपग्रह (Geostationary)**",
            "आवर्तकाल **२४ घण्टा**, भूमध्यरेखीय समतल (पश्चिम→पूर्व)",
            "सतहबाट उचाइ **$\\approx 35,800\\text{ km}$** (सञ्चारका लागि)",
          ],
        ],
        "गुरुत्वाकर्षण र उपग्रह यान्त्रिकी सूत्र तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Three vital NEB Class 11 derivation insights:\n1. **Why $g$ is higher at Poles than Equator:** (a) Equatorial radius exceeds Polar radius by ~21 km ($g \\propto 1/R^2$), and (b) Earth's rotation exerts outward centrifugal term $-R\\omega^2\\cos^2\\lambda$ maximum at $\\lambda = 0^\\circ$!\n2. **Weightlessness inside an Orbiting Satellite:** Gravitational force is NOT zero there ($g$ at $400\\text{ km}$ is still ~$8.7\\text{ m/s}^2$!); astronauts float because **both astronaut and spacecraft fall continuously together at acceleration $g$** (zero normal reaction $N = 0$!).\n3. **Gravity vs Escape Velocity:** $v_e = \\sqrt{2gR}$ is **independent of projectile mass and launch angle**!",
      ),
    ],
    noteNe: [
      p(
        "**बोर्ड परीक्षा बुँदा:** (१) पृथ्वी अचानक आफ्नो त्रिज्या आधा ($R/2$) खुम्चिए (पिण्ड उही रहँदा) सतहको गुरुत्व $g$ **४ गुणा** बढ्छ! (२) समान सानो घटबढको लागि **गहिराइ $d = 2h$** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Energy ratio inside circular orbit: $\\text{Kinetic } K = +\\frac{GMm}{2r}$, $\\text{Potential } U = -\\frac{GMm}{r}$, and total bound energy $E = -K = \\frac{U}{2}$!",
      ),
    ],
    exampleNe: [
      p(
        "यदि पृथ्वीको सतहबाट $h = R$ (एक पृथ्वी त्रिज्या बराबर उचाइ) माथि कुनै वस्तु लगियो भने त्यहाँ गुरुत्व प्रवेग $g'$ सतहको कति भाग हुन्छ ?",
      ),
      step(1, "$g' = \\frac{g}{(1 + h/R)^2} = \\frac{g}{(1 + 1)^2} = \\mathbf{\\frac{g}{4}}$ (एक चौथाइ)।"),
    ],
    exampleEn: [
      p("By what factor does orbital period $T$ change if a planet's mean orbital radius doubles?"),
      step(
        1,
        "Kepler's Third Law: $T^2 \\propto r^3 \\implies T' = 2^{3/2} T = \\mathbf{2\\sqrt{2}\\,T} \\approx 2.83\\,T$.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "भू-स्थिर उपग्रह (**Geostationary Satellite**) को कक्षीय आवर्तकाल (Orbital Period) र भ्रमण समतल कस्तो हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Which combination accurately describes a **Geostationary Communications Satellite** orbiting Earth?",
        ),
      ],
      options: [
        opt("a", "१२ घण्टा, ध्रुवीय समतल", "12 hours in a polar orbit"),
        opt("b", "२४ घण्टा, भूमध्यरेखीय समतल (पश्चिमबाट पूर्व)", "24 hours in an equatorial plane (West to East)"),
        opt("c", "३६५ दिन, अण्डाकार कक्षा", "365 days in an elliptical orbit"),
        opt("d", "९० मिनेट, उत्तर–दक्षिण कक्षा", "90 minutes north-to-south"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "ध्रुवीय उपग्रह मौसम/नक्साङ्कनमा प्रयोग हुन्छ, भू-स्थिर हुँदैन।",
            en: "Polar orbits do not hover fixed over one longitude.",
          },
          c: { ne: "३६५ दिन सूर्य परिक्रमा अवधि हो।", en: "365 days is Earth's solar year." },
          d: {
            ne: "९० मिनेट निम्न पृथ्वी कक्षा (LEO / ISS) को समय हो।",
            en: "90 minutes is Low Earth Orbit (LEO).",
          },
        }),
        explanation: {
          ne: [
            p(
              "पृथ्वीको परिभ्रमण गतिसँग मिल्ने गरी **२४ घण्टा** मा पश्चिमबाट पूर्व **भूमध्यरेखीय कक्षा** ($\\approx 35,800\\text{ km}$) मा घुम्ने उपग्रह भू-स्थिर देखिन्छ।",
            ),
          ],
          en: [
            p(
              "A **24-hour equatorial orbit (West to East)** matches Earth's spin, hovering stationary above one longitude.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-che-stoichiometry",
    code: "c11-che-t8-mole-limiting-reagent-volumetric",
    titleNe: "मोल अवधारणा, सीमाकारी अभिकारक (Limiting Reagent) र आयतनिक अनुमापन (Titration)",
    titleEn: "Mole Concept, Limiting Reagent Stoichiometry & Volumetric Titration (N₁V₁ = N₂V₂)",
    prefix: "NEB 11 Chemistry 8: Limiting Reagent & Titration",
    lessonNe: [
      p(
        "कुनै रासायनिक प्रतिक्रियामा दिइएका दुई अभिकारकमध्ये जो पहिले पूर्ण रूपमा खपत भई बन्ने उत्पादको मात्रा रोक्छ, त्यो नै **सीमाकारी अभिकारक (Limiting Reagent)** हो — और अम्ल–क्षार अनुमापनमा सधैँ **Normality** समीकरण $N_1 V_1 = N_2 V_2$ लागु हुन्छ!",
      ),
      m(
        "n = \\frac{m}{M} = \\frac{V_{\\text{NTP}}}{22.4\\text{ L}}, \\qquad N = M \\times \\text{n-factor}, \\qquad N_1 V_1 = N_2 V_2",
      ),
      table(
        ["मापन इकाइ", "सूत्र र मान (NTP मा)", "मुख्य प्रयोग र सावधानी"],
        [
          [
            "**Limiting Reagent पत्ता**",
            "मोल ÷ रासायनिक गुणक (`mol / coeff`) जसको **कम** छ",
            "त्यही नै उत्पादको अधिकतम मात्रा निर्धारण गर्छ!",
          ],
          [
            "**Molarity ($M$) vs Molality ($m$)**",
            "$M = \\frac{\\text{moles}}{V(\\text{L})}$; $m = \\frac{\\text{moles}}{W_{\\text{solvent}}(\\text{kg})}$",
            "**Molality ($m$) तापक्रमबाट स्वतन्त्र** हुन्छ (आयतन नहुनाले!)",
          ],
          [
            "**Normality सम्बन्ध ($N$)**",
            "$\\text{H}_2\\text{SO}_4$ को `n-factor = 2`, $\\text{H}_3\\text{PO}_4 = 3$",
            "$1\\text{ M } \\text{H}_2\\text{SO}_4 = 2\\text{ N } \\text{H}_2\\text{SO}_4$!",
          ],
          [
            "**Equivalent Weight ($E$)**",
            "$E = \\frac{\\text{Molecular Mass}}{\\text{n-factor}}$",
            "$\\text{Na}_2\\text{CO}_3$ को $M = 106$, $n=2 \\implies E = 53$",
          ],
        ],
        "Stoichiometry र Volumetric Analysis सूत्र तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Avoid the two top NEB Class 11 Chemistry numerical mistakes:\n1. **Never pick Limiting Reagent by comparing grams directly!** Always convert grams → moles, then divide by the balanced stoichiometric coefficient (`moles / coeff`) — the **smaller quotient** is the true Limiting Reagent.\n2. **Normality vs Molarity in Acid-Base Titration:** When titrating diprotic **$\\text{H}_2\\text{SO}_4$** (`n = 2`) against **$\\text{NaOH}$** (`n = 1`), convert both to Normality first using **$N = M \\times n$**, then apply **$N_1 V_1 = N_2 V_2$** cleanly!",
      ),
    ],
    noteNe: [
      p(
        "**NTP ग्यास नियम:** आदर्श ग्यासको १ मोलले NTP ($0^\\circ\\text{C}, 1\\text{ atm}$) मा **$22.4\\text{ L}$** आयतन ओगट्छ र $6.022 \\times 10^{23}$ अणुहरू राख्छ — साथै **Molality ($m$) र Mole Fraction तापक्रम परिवर्तन हुँदा पनि बदलिँदैनन्!**",
      ),
    ],
    noteEn: [
      p(
        "Check Oxalic acid + $\\text{KMnO}_4$: In acidic medium, **$\\text{KMnO}_4$** acts as self-indicator dropping oxidation state $\\text{Mn}^{+7} \\to \\text{Mn}^{2+}$ (**n-factor $= 5$**), whereas $\\text{C}_2\\text{O}_4^{2-} \\to 2\\text{CO}_2$ has **n-factor $= 2$**!",
      ),
    ],
    exampleNe: [
      p(
        "$0.2\\text{ M } \\text{H}_2\\text{SO}_4$ को **$25\\text{ mL}$** लाई पूर्ण तटस्थीकरण गर्न $0.1\\text{ M NaOH}$ कति mL चाहिन्छ ?",
      ),
      step(
        1,
        "$\\text{H}_2\\text{SO}_4$ को Normality $N_1 = 0.2 \\times 2 = 0.4\\text{ N}$; $\\text{NaOH}$ को $N_2 = 0.1 \\times 1 = 0.1\\text{ N}$।",
      ),
      step(2, "$0.4 \\times 25 = 0.1 \\times V_2 \\implies V_2 = \\mathbf{100\\text{ mL}}$।"),
    ],
    exampleEn: [
      p(
        "In $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, you mix $4\\text{ g}$ of $\\text{H}_2$ ($2\\text{ mol}$) with $32\\text{ g}$ of $\\text{O}_2$ ($1\\text{ mol}$). Which reagent limits water formation?",
      ),
      step(
        1,
        "$\\frac{2}{2} = 1$ for $\\text{H}_2$ and $\\frac{1}{1} = 1$ for $\\text{O}_2$ — exact stoichiometric ratio, **both consume completely** yielding $2\\text{ mol } (36\\text{ g})$ water!",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "$0.5\\text{ M } \\text{H}_2\\text{SO}_4$ को **$20\\text{ mL}$** घोललाई पूर्ण तटस्थ पार्न $0.5\\text{ M NaOH}$ को कति **mL** आयतन आवश्यक पर्दछ ?",
        ),
      ],
      en: [
        p(
          "What volume (in **mL**) of **$0.5\\text{ M NaOH}$** is required to completely neutralize **$20\\text{ mL}$ of $0.5\\text{ M } \\text{H}_2\\text{SO}_4$**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 40,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$N_1 = 0.5 \\times 2 = 1.0\\text{ N}$, $N_2 = 0.5 \\times 1 = 0.5\\text{ N} \\implies 1.0 \\times 20 = 0.5 \\times V_2 \\implies V_2 = 40\\text{ mL}$।",
            ),
          ],
          en: [
            p(
              "$N_1 V_1 = N_2 V_2 \\implies (0.5 \\times 2)(20) = (0.5 \\times 1)V_2 \\implies V_2 = 40\\text{ mL}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-mat-trig-geo",
    code: "c11-mat-t7-pair-of-straight-lines-circle-conics",
    titleNe: "सरल रेखाको जोडी (ax² + 2hxy + by² = 0) र वृत्त (स्पर्शरेखा र समानान्तर/लम्ब)",
    titleEn: "Pair of Straight Lines & Circle Equations (General Form, Tangent & Perpendicularity)",
    prefix: "NEB 11 Maths 7: Pair of Lines & Circle",
    lessonNe: [
      p(
        "मूल बिन्दु `(0,0)` बाट जाने दुई सरल रेखाको समघातीय समीकरण **$ax^2 + 2hxy + by^2 = 0$** मा रेखाहरूको झुकाव $m_1 + m_2 = -\\frac{2h}{b}$ र $m_1 m_2 = \\frac{a}{b}$ हुन्छ। यदि **$a + b = 0$** भए ती दुई रेखा **परस्पर लम्ब ($90^\\circ$)** हुन्छन्!",
      ),
      m(
        "\\tan\\theta = \\left|\\frac{2\\sqrt{h^2 - ab}}{a + b}\\right|, \\qquad x^2 + y^2 + 2gx + 2fy + c = 0 \\implies C(-g,-f),\\; r = \\sqrt{g^2 + f^2 - c}",
      ),
    ],
    lessonEn: [
      p(
        "Keep both Coordinate Geometry board checklists razor-sharp:\n- **Pair of Lines Discriminant:** Lines are **real & distinct** if $h^2 > ab$, **coincident/parallel** if $h^2 = ab$, and **perpendicular** if **$a + b = 0$**.\n- **Circle General Equation:** From $x^2 + y^2 + 2gx + 2fy + c = 0$ (divide by coefficient if $Ax^2 + Ay^2$ first!), center is **$(-g, -f)$** and radius is **$\\sqrt{g^2 + f^2 - c}$**.\n- **Tangency Condition:** Line $lx + my + n = 0$ touches a circle iff perpendicular distance from center to line equals radius ($d = r$)! And two circles cut **orthogonally** iff $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$.",
      ),
    ],
    noteNe: [
      p(
        "**NEB लम्ब रेखा सर्टकट:** $kx^2 + 6xy - 5y^2 = 0$ का दुई रेखा परस्पर लम्ब भए तुरुन्त **$x^2$ र $y^2$ का गुणकको योग शून्य (`k + (-5) = 0`)** राखी $k = 5$ निकाल्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Wait before reading $(g, f)$: If the circle equation starts with $2x^2 + 2y^2 - 8x + 12y + 4 = 0$, ALWAYS **divide the entire equation by `2` first** before extracting $2g = -4 \\implies C = (2, -3)$!",
      ),
    ],
    exampleNe: [
      p("वृत्त $x^2 + y^2 - 6x + 8y - 11 = 0$ को केन्द्र र अर्धव्यास निकाल्नुहोस्।"),
      step(1, "$2g = -6 \\implies g = -3$, $2f = 8 \\implies f = 4$, $c = -11$।"),
      step(
        2,
        "केन्द्र **$(3, -4)$** र अर्धव्यास $r = \\sqrt{3^2 + (-4)^2 - (-11)} = \\sqrt{9 + 16 + 11} = \\mathbf{6}$ एकाइ।",
      ),
    ],
    exampleEn: [
      p("Find the acute angle between the pair of lines $x^2 - 4xy + y^2 = 0$."),
      step(
        1,
        "$a = 1, b = 1, h = -2 \\implies \\tan\\theta = \\left|\\frac{2\\sqrt{4 - 1}}{1 + 1}\\right| = \\sqrt{3} \\implies \\theta = \\mathbf{60^\\circ}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि सरल रेखाको जोडी $kx^2 - 7xy - 9y^2 = 0$ बाट बन्ने दुई रेखाहरू **परस्पर लम्ब ($90^\\circ$)** छन् भने **$k$** को मान कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If the pair of straight lines $kx^2 - 7xy - 9y^2 = 0$ are **perpendicular** to each other, find **$k$**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 9,
        tolerance: 0,
        explanation: {
          ne: [p("परस्पर लम्ब शर्त $a + b = 0 \\implies k + (-9) = 0 \\implies k = 9$।")],
          en: [p("Perpendicularity requires $a + b = 0 \\implies k - 9 = 0 \\implies k = 9$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-mat-vectors-stats",
    code: "c11-mat-t8-probability-permutations-binomial-dist",
    titleNe: "सञ्चय, क्रमचय, सप्रतिबन्धित प्रायिकता र बेज प्रमेय (Conditional & Bayes)",
    titleEn: "Permutations, Combinations, Conditional Probability & Bayes' Theorem",
    prefix: "NEB 11 Maths 8: Counting & Bayes Probability",
    lessonNe: [
      p(
        "गणना (Counting) मा **क्रम (Order)** महत्त्वपूर्ण भए **Permutation ($P(n, r)$)** र केवल छनोट (Selection) मात्र भए **Combination ($C(n, r)$)** लाग्छ। त्यस्तै घटना $B$ पहिले नै घटिसकेको ज्ञात भएमा $A$ हुने **सप्रतिबन्धित प्रायिकता $P(A|B) = \\frac{P(A\\cap B)}{P(B)}$** हुन्छ।",
      ),
      m(
        "^nP_r = \\frac{n!}{(n-r)!}, \\qquad ^nC_r = \\frac{n!}{r!(n-r)!}, \\qquad P(A|B) = \\frac{P(A \\cap B)}{P(B)}",
      ),
      table(
        ["प्रकार", "कुन बेला लागु हुन्छ ?", "तत्काल सूत्र / उदाहरण"],
        [
          [
            "**अक्षर क्रमचय (Repeats)**",
            "शब्दका अक्षर दोहोरिँदा $\\frac{n!}{p!q!...}$",
            "`NEPAL`: $5! = 120$; `BOOK`: $\\frac{4!}{2!} = 12$",
          ],
          [
            "**वृत्ताकार क्रमचय (Circular)**",
            "गोलो टेबुलमा $n$ मानिस बस्दा",
            "**$(n - 1)!$** (र माला/हारमा $\\frac{(n-1)!}{2}$!)",
          ],
          ["**समिति छनोट (`At least`)**", "कम्तीमा २ महिला राखी समिति बनाउँदा", "$^nC_r$ बाट उपयुक्त केश जोड्ने"],
          [
            "**Independent vs Mutually Exclusive**",
            "स्वतन्त्र: $P(A\\cap B) = P(A)P(B)$; अलग: $P(A\\cap B) = 0$",
            "यदि $P(A), P(B) > 0$, दुवै एकसाथ हुन **सक्दैनन्!**",
          ],
        ],
        "क्रमचय, सञ्चय र प्रायिकताका NEB 11 मुख्य नियम",
      ),
    ],
    lessonEn: [
      p(
        "Check three classic NEB Class 11 & IOE counting tricks:\n1. **Together / Always Together (`Vowels together`):** Tie the constrained block as **1 super-letter**! In `EQUATION` (`5 vowels + 3 consonants`), arranging vowels together gives **$(3 + 1)! \\times 5!$** = $24 \\times 120 = 2,880$ ways.\n2. **Never Together (`Gap Method`):** Arrange unconstrained items first, then slot restricted items into `(k + 1)` gaps using $P(k+1, m)$.\n3. **Conditional Symmetry:** $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$; For independent $A, B$, probability that **at least one succeeds** $= 1 - P(\\bar{A})P(\\bar{B})$!",
      ),
    ],
    noteNe: [
      p(
        "**अति महत्त्वपूर्ण सूत्र:** यदि $^nC_x = ^nC_y$ भए या त **$x = y$** हुन्छ वा **$x + y = n$** हुन्छ — जस्तै $^{12}C_r = ^{12}C_{r+2} \\implies 2r + 2 = 12 \\implies r = 5$!",
      ),
    ],
    noteEn: [
      p(
        "Quick identity: $^nC_0 + ^nC_1 + \\dots + ^nC_n = 2^n$, so number of **non-empty subsets** / committees of size $\\ge 1$ equals **$2^n - 1$**!",
      ),
    ],
    exampleNe: [
      p("यदि $^{10}C_r = ^{10}C_{r+4}$ भए $r$ को मान कति निस्कन्छ ?"),
      step(1, "$x + y = n \\implies r + (r + 4) = 10 \\implies 2r = 6 \\implies \\mathbf{r = 3}$।"),
    ],
    exampleEn: [
      p(
        "A speaks truth 70% ($0.7$) and B speaks truth 80% ($0.8$). Find probability BOTH agree (either both true OR both lie) on an independent fact.",
      ),
      step(1, "$P(\\text{Agree}) = (0.7)(0.8) + (0.3)(0.2) = 0.56 + 0.06 = \\mathbf{0.62}$ (62%)."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("यदि $^nC_4 = ^nC_6$ समीकरण सत्य छ भने **$n$** को मान कति हुन्छ ?")],
      en: [p("If $^nC_4 = ^nC_6$, find the exact positive integer **$n$**.")],
      answer: {
        type: "numeric",
        value: 10,
        tolerance: 0,
        explanation: {
          ne: [p("जब $^nC_x = ^nC_y$ (र $x \\neq y$), तब $n = x + y = 4 + 6 = 10$।")],
          en: [p("By symmetry of binomial coefficients ($^nC_r = ^nC_{n-r}$), $n = 4 + 6 = 10$.")],
        },
      },
    },
  },
];

/**
 * Wave 10 Milestone (Part B) — 5 deeper NEB Class 12 Physics, Chemistry & Maths board topics.
 */
export const NEB12_WAVE10_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c12-phy-mechanics",
    code: "c12-phy-t8-rotational-dynamics-moment-of-inertia",
    titleNe: "घूर्णन गति (Rotational Dynamics): जडत्व आघूर्ण (MOI), कोणीय संवेग र रोलिङ",
    titleEn: "Rotational Dynamics: Moment of Inertia, Torque, Angular Momentum & Rolling",
    prefix: "NEB 12 Physics 8: Rotational Dynamics",
    lessonNe: [
      p(
        "रैखिक गतिमा **पिण्ड ($m$)** ले जस्तो जडत्व भूमिका खेल्छ, घूर्णन गतिमा **जडत्व आघूर्ण ($I = \\sum m_i r_i^2 = MK^2$)** ले ठ्याक्कै उही भूमिका खेल्छ। बाह्य बल आघूर्ण $\\vec{\\tau} = 0$ भए कुल **कोणीय संवेग $L = I\\omega$** सधैँ संरक्षित रहन्छ!",
      ),
      m(
        "\\tau = I\\alpha, \\qquad L = I\\omega, \\qquad K_{\\text{rot}} = \\frac{1}{2}I\\omega^2, \\qquad I_{\\text{parallel}} = I_{CM} + Md^2",
      ),
      table(
        [
          "ज्यामितीय ठोस वस्तु (केन्द्र अक्ष)",
          "जडत्व आघूर्ण ($I$)",
          "रोलिङमा $\\beta = 1 + \\frac{I}{MR^2}$ (सबैभन्दा छिटो तल आउने!)",
        ],
        [
          ["**ठोस गोला (Solid Sphere)**", "$\\frac{2}{5}MR^2$", "**प्रथम (सबैभन्दा छिटो!)** — $K^2/R^2 = 0.4$"],
          [
            "**खोक्रो गोला / पातलो रिंग**",
            "रिंग/हूप $= MR^2$; खोक्रो गोला $= \\frac{2}{3}MR^2$",
            "रिंग सबैभन्दा **ढिलो** तल पुग्छ!",
          ],
          ["**ठोस डिस्क / बेलना**", "$\\frac{1}{2}MR^2$", "मध्यम ($0.5$)"],
          [
            "**पातलो छड (केन्द्र vs छेउ)**",
            "केन्द्र $= \\frac{1}{12}ML^2$; छेउ $= \\frac{1}{3}ML^2$",
            "Parallel axis ($+ M(L/2)^2$) बाट!",
          ],
        ],
        "NEB 12 जडत्व आघूर्ण (MOI) र रोलिङ दौड तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Notice two NEB Class 12 short/long derivations frequently asked:\n1. **Ice-Skater / Diver Conservation ($I_1\\omega_1 = I_2\\omega_2$):** Pulling arms inward lowers Moment of Inertia $I$, forcing angular speed **$\\omega$ to jump upward** while Rotational $K.E. = \\frac{L^2}{2I}$ *increases* (internal work done by muscles!).\n2. **Rolling Down an Inclined Plane ($a = \\frac{g\\sin\\theta}{1 + K^2/R^2}$):** Notice acceleration is **independent of mass $M$ and radius $R$** — a tiny steel solid sphere and a giant wooden solid sphere tie cleanly, beating every disc, hollow sphere, and hoop!",
      ),
    ],
    noteNe: [
      p(
        "**रोलिङ दौड र Earth contraction नियम:** यदि पृथ्वीको त्रिज्या अचानक घटेर आधा ($R/2$) भए ($I = \\frac{2}{5}MR^2 \\to \\frac{I}{4}$) कोणीय गति $\\omega$ **४ गुणा** बढेर **दिन केवल $24 \\div 4 = 6$ घण्टाको** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Perpendicular Axis Theorem ($I_z = I_x + I_y$) works **ONLY for flat planar laminae**, whereas Parallel Axis Theorem ($I = I_{CM} + Md^2$) applies to **ALL 3D rigid bodies**!",
      ),
    ],
    exampleNe: [
      p(
        "एउटै ढल्किएको सतहबाट समान त्रिज्याका **ठोस गोला, ठोस डिस्क र रिंग** सँगै गुडाउँदा कुन पहिले र कुन सबैभन्दा पछि तल पुग्छ ?",
      ),
      step(
        1,
        "$K^2/R^2$: Solid sphere ($0.4$) < Solid disc ($0.5$) < Ring ($1.0$)। तसर्थ **ठोस गोला पहिले**, र **रिंग अन्तिममा** तल पुग्छ!",
      ),
    ],
    exampleEn: [
      p(
        "Calculate Moment of Inertia of a solid disc ($M = 4\\text{ kg}, R = 0.5\\text{ m}$) about its central perpendicular axis.",
      ),
      step(
        1,
        "$I = \\frac{1}{2}MR^2 = 0.5 \\times 4 \\times (0.5)^2 = 2 \\times 0.25 = \\mathbf{0.5\\text{ kg}\\cdot\\text{m}^2}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एक घूमिरहेको नर्तकीले हात फैलाउँदा जडत्व आघूर्ण **$I_1 = 6\\text{ kg}\\cdot\\text{m}^2$** र कोणीय वेग **$\\omega_1 = 4\\text{ rad/s}$** छ, र हात खुम्च्याउँदा **$I_2 = 3\\text{ kg}\\cdot\\text{m}^2$** भए नयाँ कोणीय वेग **$\\omega_2$ (rad/s मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A spinning skater has $I_1 = 6\\text{ kg}\\cdot\\text{m}^2$ at $\\omega_1 = 4\\text{ rad/s}$. Pulling arms in reduces $I_2 = 3\\text{ kg}\\cdot\\text{m}^2$. Find new angular speed **$\\omega_2$ (in rad/s)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 8,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "कोणीय संवेग संरक्षण $I_1\\omega_1 = I_2\\omega_2 \\implies 6 \\times 4 = 3 \\times \\omega_2 \\implies \\omega_2 = 8\\text{ rad/s}$।",
            ),
          ],
          en: [
            p(
              "$I_1\\omega_1 = I_2\\omega_2 \\implies 24 = 3\\omega_2 \\implies \\omega_2 = 8\\text{ rad/s}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-phy-em-ac",
    code: "c12-phy-t9-ac-circuits-lcr-resonance-transformer",
    titleNe: "प्रत्यावर्ती धारा (AC): LCR अनुनाद (Resonance), Power Factor र ट्रान्सफर्मर",
    titleEn: "Alternating Current (AC): LCR Series Resonance, Power Factor & Transformers",
    prefix: "NEB 12 Physics 9: AC LCR & Transformer",
    lessonNe: [
      p(
        "NEB Class 12 विद्युत् चुम्बकत्वमा **AC RMS मान ($I_{\\text{rms}} = I_0/\\sqrt{2}$)**, श्रेणी **$L$-$C$-$R$ परिपथमा प्रतिबाधा ($Z$)**, **अनुनाद आवृत्ति ($f_r$)** जहाँ धारा अधिकतम हुन्छ, र भोल्टेज रूपान्तरण गर्ने **ट्रान्सफर्मर** बोर्ड परीक्षाका मुख्य स्तम्भ हुन्।",
      ),
      m(
        "Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\qquad f_r = \\frac{1}{2\\pi\\sqrt{LC}}, \\qquad P_{\\text{avg}} = V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi, \\qquad \\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}",
      ),
    ],
    lessonEn: [
      p(
        "Three critical NEB Class 12 AC & Transformer concepts:\n1. **Phase Angle (`ELI the ICE man`):** In pure inductor **L**, Voltage **leads** current by $90^\\circ$; in pure capacitor **C**, Current **leads** voltage by $90^\\circ$; average power in pure L or pure C is **ZERO (`Wattless Current`, $\\cos 90^\\circ = 0$)**!\n2. **LCR Series Resonance ($X_L = X_C$):** Impedance hits **minimum ($Z = R$)**, current peaks **maximum ($I = V/R$)**, and Power Factor reaches **unity ($\\cos\\phi = 1$)** — tuning radio/TV channels!\n3. **Why Transformers Never Work on Steady DC:** Constant DC produces zero flux change ($d\\Phi/dt = 0$) in the core, inducing zero secondary EMF (and risking winding burnout due to low DC resistance!). Laminated silicon-steel core cuts **Eddy current & Hysteresis loss**.",
      ),
    ],
    noteNe: [
      p(
        "**नेपाली घरको AC भोल्टेज तथ्य:** हाम्रो घरमा लेखिएको **`220 V, 50 Hz`** मान **RMS भोल्टेज** हो — यसको **अधिकतम भोल्टेज ($V_0 = 220\\sqrt{2} \\approx 311\\text{ V}$)** पुग्छ र प्रति सेकेन्ड धारा दिशा **१०० पटक** पल्टिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Power Factor shortcut: $\\cos\\phi = \\frac{R}{Z}$. In series LCR resonance ($X_L = X_C$), $Z = R \\implies \\cos\\phi = 1$ (purely resistive behavior!).",
      ),
    ],
    exampleNe: [
      p(
        "यदि श्रेणी $LCR$ परिपथमा $R = 30\\,\\Omega$, $X_L = 70\\,\\Omega$ र $X_C = 30\\,\\Omega$ भए प्रतिबाधा ($Z$) र Power Factor ($\\cos\\phi$) निकाल्नुहोस्।",
      ),
      step(
        1,
        "$Z = \\sqrt{30^2 + (70 - 30)^2} = \\sqrt{900 + 1600} = \\sqrt{2500} = \\mathbf{50\\,\\Omega}$।",
      ),
      step(2, "$\\cos\\phi = \\frac{R}{Z} = \\frac{30}{50} = \\mathbf{0.6}$।"),
    ],
    exampleEn: [
      p(
        "An ideal step-up transformer has $N_p = 200$ turns and $N_s = 1000$ turns with $V_p = 120\\text{ V}$ AC. Find $V_s$.",
      ),
      step(
        1,
        "$V_s = V_p \\cdot \\frac{N_s}{N_p} = 120 \\times \\frac{1000}{200} = \\mathbf{600\\text{ V}}$. (Note: Secondary current drops to $1/5$th to conserve $V_p I_p = V_s I_s$!).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "कुनै श्रेणी $LCR$ AC परिपथमा $R = 6\\,\\Omega$, $X_L = 14\\,\\Omega$ र $X_C = 6\\,\\Omega$ छ भने कुल **प्रतिबाधा (Impedance $Z$, $\\Omega$ मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "In a series LCR circuit with $R = 6\\,\\Omega$, $X_L = 14\\,\\Omega$, and $X_C = 6\\,\\Omega$, calculate total **Impedance $Z$ (in $\\Omega$)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 10,
        tolerance: 0,
        explanation: {
          ne: [p("$Z = \\sqrt{6^2 + (14 - 6)^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\,\\Omega$।")],
          en: [p("$Z = \\sqrt{6^2 + (14 - 6)^2} = \\sqrt{100} = 10\\,\\Omega$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-che-electro-thermo",
    code: "c12-che-t7-faraday-electrolysis-nernst-gibbs",
    titleNe: "विद्युत् रसायन: फराडेका नियम (W = ZIt), नर्न्स्ट समीकरण र Gibbs Free Energy",
    titleEn: "Electrochemistry Numericals: Faraday's Laws, Nernst Equation & Gibbs Energy",
    prefix: "NEB 12 Chemistry 7: Faraday & Nernst",
    lessonNe: [
      p(
        "**Faraday को प्रथम नियम** अनुसार इलेक्ट्रोडमा जम्मा हुने पदार्थको मात्रा **$W = Z I t = \\frac{E \\cdot I \\cdot t}{96,500}$** हुन्छ (जहाँ $1\\text{ Faraday} \\approx 96,500\\text{ C/mol } e^-$)। अमानक सान्द्रतामा सेल विभव **$E_{\\text{cell}}$** र स्वतःस्फूर्तता **$\\Delta G^\\circ$** गणना बोर्डमा अनिवार्य आउँछ:",
      ),
      m(
        "W = \\frac{M \\cdot I \\cdot t}{n \\cdot 96,500}, \\qquad E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log Q, \\qquad \\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}",
      ),
    ],
    lessonEn: [
      p(
        "Verify the spontaneity sign pairs cleanly in Electrochemistry & Thermodynamics:\n- **Spontaneous Galvanic Cell:** $E^\\circ_{\\text{cell}} > 0$ and $\\Delta G^\\circ < 0$ (negative Gibbs free energy!).\n- **Faraday Equivalence Shortcut:** Passing $1\\text{ Faraday} \\; (96,500\\text{ C})$ deposits exactly **$1\\text{ Gram-Equivalent}$** weight ($\\text{Atomic Mass} / n$) of ANY element — e.g., $1\\text{ F}$ deposits $108\\text{ g Ag}$ ($n=1$), $31.75\\text{ g Cu}$ ($n=2$), or $9\\text{ g Al}$ ($n=3$)!\n- **Kohlrausch's Law:** Limiting molar conductivity $\\Lambda_m^\\circ = \\nu_+\\lambda_+^\\circ + \\nu_-\\lambda_-^\\circ$ lets us compute $\\Lambda_m^\\circ$ of weak acetic acid from strong electrolytes!",
      ),
    ],
    noteNe: [
      p(
        "**Faraday दोस्रो नियम ट्रिक:** एउटै श्रेणीमा राखिएका तीन सेल ($\\text{AgNO}_3, \\text{CuSO}_4, \\text{AlCl}_3$) मा ३ फराडे (3 F) चार्ज पठाउँदा जम्मा हुने मोल अनुपात क्रमशः **$3\\text{ mol Ag} : 1.5\\text{ mol Cu} : 1\\text{ mol Al}$** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Equilibrium link: At equilibrium inside a cell, $E_{\\text{cell}} = 0$ and $Q = K_c$, giving $E^\\circ_{\\text{cell}} = \\frac{0.0591}{n}\\log K_c$ at $298\\text{ K}$!",
      ),
    ],
    exampleNe: [
      p(
        "$\\text{CuSO}_4$ घोलमा $2\\text{ A}$ धारा **$965\\text{ सेकेन्ड}$** पठाउँदा क्याथोडमा कति ग्राम तामा ($\\text{Cu} = 63.5$, $n=2$) जम्मा हुन्छ ?",
      ),
      step(
        1,
        "$W = \\frac{63.5 \\times 2 \\times 965}{2 \\times 96,500} = \\frac{63.5}{100} = \\mathbf{0.635\\text{ g Cu}}$।",
      ),
    ],
    exampleEn: [
      p(
        "Compute $\\Delta G^\\circ$ in kJ for a Daniell cell with $E^\\circ = 1.10\\text{ V}$ and $n = 2$ electrons ($F = 96,500\\text{ C}$).",
      ),
      step(
        1,
        "$\\Delta G^\\circ = -2 \\times 96,500 \\times 1.10 = -212,300\\text{ J} = \\mathbf{-212.3\\text{ kJ/mol}}$. (Negative = strongly spontaneous!).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "गलित $\\text{Al}_2\\text{O}_3$ बाट पूर्ण **१ मोल एलुमिनियम ($\\text{Al}^{3+} + 3e^- \\to \\text{Al}$)** अलग गर्न न्यूनतम कति **फराडे (Faraday)** विद्युतीय चार्ज आवश्यक पर्दछ ?",
        ),
      ],
      en: [
        p(
          "How many **Faradays (F)** of electric charge are needed to deposit **1 mole of Aluminium** from molten $\\text{Al}^{3+}$ ($\\text{Al}^{3+} + 3e^- \\to \\text{Al}$)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 3,
        tolerance: 0,
        explanation: {
          ne: [p("१ मोल $\\text{Al}^{3+}$ आयनलाई घटाउन ३ मोल इलेक्ट्रोन अर्थात् **३ फराडे (3 F)** चार्ज चाहिन्छ।")],
          en: [
            p(
              "Reducing 1 mole of $\\text{Al}^{3+}$ requires $3\\text{ moles}$ of electrons $= \\mathbf{3\\text{ Faradays}}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-mat-geo-vectors",
    code: "c12-mat-t6-3d-geometry-planes-direction-cosines",
    titleNe: "त्रिविमीय ज्यामिति (3D): दिक्-कोज्या (Direction Cosines) र समतल (Plane Equations)",
    titleEn: "3D Coordinate Geometry: Direction Cosines, Straight Lines & Plane Distance",
    prefix: "NEB 12 Maths 6: 3D Lines & Planes",
    lessonNe: [
      p(
        "अन्तरिक्षमा कुनै रेखाको दिशा बताउने कोण $\\alpha, \\beta, \\gamma$ का कोसाइन मान $(l, m, n) = (\\cos\\alpha, \\cos\\beta, \\cos\\gamma)$ लाई **Direction Cosines (DCs)** भनिन्छ जहाँ सधैँ **$l^2 + m^2 + n^2 = 1$** सत्य हुन्छ।",
      ),
      m(
        "l^2 + m^2 + n^2 = 1, \\qquad \\cos\\theta = \\frac{a_1 a_2 + b_1 b_2 + c_1 c_2}{\\sqrt{a_1^2+b_1^2+c_1^2}\\sqrt{a_2^2+b_2^2+c_2^2}}, \\qquad d = \\frac{|Ax_1 + By_1 + Cz_1 + D|}{\\sqrt{A^2+B^2+C^2}}",
      ),
    ],
    lessonEn: [
      p(
        "Keep every NEB Class 12 3D Plane & Line formula on your fingertips:\n- **Cube Diagonal Angles:** Any main diagonal of a cube makes equal angles with all 3 axes → $l = m = n = \\frac{1}{\\sqrt{3}}$, and the angle between any **two** space diagonals of a cube satisfies $\\cos\\theta = \\frac{1}{3}$!\n- **Equation of a Plane:** Normal vector $\\vec{n} = (A, B, C)$ gives $Ax + By + Cz + D = 0$; Intercept form on axes $(a, b, c)$ is $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$.\n- **Parallel vs Perpendicular Planes:** Parallel iff ratios match ($\\frac{A_1}{A_2} = \\frac{B_1}{B_2} = \\frac{C_1}{C_2}$); Perpendicular iff dot product $A_1 A_2 + B_1 B_2 + C_1 C_2 = 0$!",
      ),
    ],
    noteNe: [
      p(
        "**रेखा–समतल कोण सावधानी:** दुई समतल वा दुई रेखा बीचको कोणमा **$\\cos\\theta$** आउँछ, तर **एउटा रेखा र समतल** बीचको कोणमा **$\\sin\\theta$** (किनकि Normal सँग $90^\\circ - \\theta$ बन्छ!) लाग्छ!",
      ),
    ],
    noteEn: [
      p(
        "Check Direction Ratios vs Cosines: Numbers $(2, -3, 6)$ are Direction Ratios (**DRs**); dividing by magnitude $\\sqrt{4 + 9 + 36} = 7$ normalizes them into true **Direction Cosines** $\\left(\\frac{2}{7}, -\\frac{3}{7}, \\frac{6}{7}\\right)$!",
      ),
    ],
    exampleNe: [
      p("बिन्दु $(1, 2, 3)$ बाट समतल $2x - 2y + z + 7 = 0$ सम्मको लम्ब दूरी निकाल्नुहोस्।"),
      step(
        1,
        "$d = \\frac{|2(1) - 2(2) + 1(3) + 7|}{\\sqrt{2^2 + (-2)^2 + 1^2}} = \\frac{|2 - 4 + 3 + 7|}{\\sqrt{9}} = \\frac{8}{3}$ एकाइ।",
      ),
    ],
    exampleEn: [
      p("Show whether planes $3x - 2y + 4z = 5$ and $2x + 5y + z = 9$ are perpendicular."),
      step(
        1,
        "Dot product of normals $= 3(2) + (-2)(5) + 4(1) = 6 - 10 + 4 = \\mathbf{0}$ → **Yes, perpendicular!**",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "बिन्दु $(2, -1, 2)$ बाट समतल $2x + 3y - 6z + 18 = 0$ मा खिचिएको **लम्ब दूरी (Perpendicular Distance)** कति एकाइ हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Find the **perpendicular distance** from point $(2, -1, 2)$ to the plane $2x + 3y - 6z + 18 = 0$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 1,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$d = \\frac{|2(2) + 3(-1) - 6(2) + 18|}{\\sqrt{2^2 + 3^2 + (-6)^2}} = \\frac{|4 - 3 - 12 + 18|}{\\sqrt{49}} = \\frac{7}{7} = 1$।",
            ),
          ],
          en: [p("$d = \\frac{|4 - 3 - 12 + 18|}{\\sqrt{4 + 9 + 36}} = \\frac{7}{7} = 1$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-mat-calculus",
    code: "c12-mat-t7-differential-equations-linear-homogeneous",
    titleNe: "अवकल समीकरण (Differential Equations): Order/Degree, Homogeneous र Linear ODE",
    titleEn: "First-Order Differential Equations: Order/Degree, Homogeneous & Integrating Factor",
    prefix: "NEB 12 Maths 7: Differential Equations",
    lessonNe: [
      p(
        "कुनै समीकरणमा उच्चतम अवकलज (**Highest Derivative**) को क्रमाङ्क नै **Order** र (मूलक चिह्न तथा भिन्न मुक्त पारेपछिको) त्यस उच्चतम अवकलजको घाताङ्क नै **Degree** हो। र पहिलो क्रम रैखिक समीकरण $\\frac{dy}{dx} + Py = Q$ को हल **Integrating Factor ($IF = e^{\\int P\\,dx}$)** बाट निस्कन्छ:",
      ),
      m("IF = e^{\\int P\\,dx}, \\qquad y\\,(IF) = \\int Q\\,(IF)\\,dx + C"),
      table(
        ["ODE प्रकार", "पहिचान रूप", "हल गर्ने मानक विधि"],
        [
          ["**Variable Separable**", "$f(y)\\,dy = g(x)\\,dx$", "सीधै दुवैतिर समाकलन (Integrate)"],
          [
            "**Homogeneous ODE**",
            "$\\frac{dy}{dx} = f(y/x)$ (सबै पद समान डिग्री!)",
            "$y = vx \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx}$ राखी छुट्याउने",
          ],
          [
            "**Linear First-Order**",
            "$\\frac{dy}{dx} + P(x)y = Q(x)$",
            "$IF = e^{\\int P\\,dx}$ निकाली $y \\cdot IF = \\int Q \\cdot IF\\,dx + C$",
          ],
          [
            "**Exact / Reduction**",
            "$\\frac{dy}{dx} + y\\tan x = \\sec x$",
            "$IF = e^{\\int \\tan x\\,dx} = e^{\\ln\\sec x} = \\sec x$!",
          ],
        ],
        "NEB Class 12 Differential Equations का मुख्य विधिहरू",
      ),
    ],
    lessonEn: [
      p(
        "Watch these board exam details carefully:\n1. **Order vs Degree Trap:** In $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{3/2} = k\\frac{d^2y}{dx^2}$, you MUST **square both sides** to clear the fractional power `3/2`! Highest derivative is $\\frac{d^2y}{dx^2}$ (**Order = 2**), squared on the RHS → **Degree = 2** (NOT `3/2`!).\n2. **Undefined Degree Case:** If a derivative sits inside `sin(y')`, `e^(y')`, or `log(y')`, polynomial degree is **Not Defined**!\n3. **Integrating Factor Cleanup:** Before reading $P(x)$ in $x\\frac{dy}{dx} + 2y = x^2$, **divide by $x$ first** to get $\\frac{dy}{dx} + \\frac{2}{x}y = x \\implies IF = e^{\\int (2/x)\\,dx} = e^{2\\ln x} = \\mathbf{x^2}$!",
      ),
    ],
    noteNe: [
      p(
        "**घाताङ्क र $e^{\\ln}$ सरल नियम:** $IF$ निकाल्दा सधैँ **$e^{k\\ln x} = x^k$** (`e` र `ln` एकअर्कालाई काट्छन्!) सूत्र प्रयोग गर्नुहोस् र $x\\frac{dy}{dx}$ अगाडिको गुणकलाई पहिले भाग गर्न कहिल्यै नबिर्सनुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Integrating factor clean step: Always put the coefficient of $\\frac{dy}{dx}$ equal to **$1$** before reading $P(x)$!",
      ),
    ],
    exampleNe: [
      p("अवकल समीकरण $x\\frac{dy}{dx} + 3y = x^4$ को **Integrating Factor ($IF$)** निकाल्नुहोस्।"),
      step(1, "$x$ ले भाग गर्दा $\\frac{dy}{dx} + \\frac{3}{x}y = x^3 \\implies P(x) = \\frac{3}{x}$।"),
      step(2, "$IF = e^{\\int \\frac{3}{x}\\,dx} = e^{3\\ln x} = e^{\\ln(x^3)} = \\mathbf{x^3}$।"),
    ],
    exampleEn: [
      p("State the Order and Degree of $y'' + 3(y')^4 + \\cos x = 0$."),
      step(
        1,
        "Highest derivative is $y''$ (**Order = 2**), raised to power `1` (derivative is NOT inside $\\cos$) → **Degree = 1**.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "अवकल समीकरण $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{3/2} = 5\\frac{d^2y}{dx^2}$ लाई मूलकमुक्त (Rationalize) गरी यसको **Order** र **Degree** को योगफल (`Order + Degree`) कति निस्कन्छ ?",
        ),
      ],
      en: [
        p(
          "After clearing fractional powers from $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{3/2} = 5\\frac{d^2y}{dx^2}$, find **Order + Degree**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 4,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "दुवैतिर वर्ग गर्दा $\\left[1 + (y')^2\\right]^3 = 25(y'')^2$ बन्छ: **Order = 2**, **Degree = 2** $\\implies 2 + 2 = 4$।",
            ),
          ],
          en: [p("Squaring both sides yields $(y'')^2$: **Order = 2** and **Degree = 2** → $2 + 2 = 4$.")],
        },
      },
    },
  },
];

/**
 * Wave 10 Milestone (Part C) — 8 Modern Career, Startup, Marketing & Cloud Tech topics
 * under `bachelor-career-skills`.
 */
export const BACHELOR_CAREER_WAVE10_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "bac-career-core",
    code: "bac-career-t5-remote-work-freelancing-upwork-nepal",
    titleNe: "नेपालबाट रिमोट काम र फ्रिल्यान्सिङ: पोर्टफोलियो, प्रोपोजल र सुरक्षित भुक्तानी",
    titleEn: "Remote Work & Global Freelancing from Nepal: Proposals, Pricing & Legal Payments",
    prefix: "Career 5: Remote Work & Freelancing Nepal",
    lessonNe: [
      p(
        "विश्वव्यापी प्रविधि र डिजिटल काम (Web Dev, UI/UX, Video Editing, Content, Data Analysis, Virtual Assistance) मार्फत नेपालमै बसेर अन्तर्राष्ट्रिय ग्राहकसँग काम गर्न **विश्वसनीय पोर्टफोलियो, उच्च–रूपान्तरण Proposal लेखन, और नेपाल राष्ट्र बैङ्कका वैधानिक भुक्तानी च्यानल** बुझ्नु अत्यन्त जरूरी छ।",
      ),
      table(
        ["फ्रिल्यान्सिङ पक्ष", "असफल / आम गल्ती", "नेपालबाट व्यावसायिक रणनीति"],
        [
          [
            "**Proposal लेखन**",
            "'Dear Sir, I am expert with 5 years, hire me please' (Copy-paste!)",
            "**पहिलो २ लाइनमै ग्राहकको समस्या हल**: 'I noticed your Shopify checkout breaks on mobile — here's a 2-step fix I built on a similar store...'",
          ],
          [
            "**Portfolio प्रमाण**",
            "केवल CV PDF मात्र पठाउनु",
            "३ ओटा लाइभ लिंक / Before-After केस स्टडी / छोटो २-मिनेट Loom भिडियो डेमो!",
          ],
          [
            "**नेपालमा वैधानिक भुक्तानी**",
            "अवैध क्रिप्टो / हुण्डी च्यानलमा फस्नु",
            "आधिकारिक **SWIFT / Wire Transfer, Wise, Payoneer (नेपाली बैंक खाता लिङ्क)** — विदेशी सेवा निर्यात आयमा वैधानिक कर सहुलियत!",
          ],
          [
            "**ग्राहक सुरक्षा (Scope)**",
            "विना लिखित Milestone पूरै प्रोजेक्ट गर्नु",
            "सधैँ **३०–४०% अग्रिम (Escrow/Milestone)** र स्पष्ट **Scope of Work (SOW)** लिखित राख्ने",
          ],
        ],
        "नेपालबाट ग्लोबल फ्रिल्यान्सिङ र रिमोट करिअरका व्यावसायिक मापदण्ड",
      ),
    ],
    lessonEn: [
      p(
        "Avoid the #1 freelancer trap in Nepal: **competing purely on the lowest USD/hour rate!** Clients buying outcomes prefer reliability, clear communication (`overlap hours + async updates`), and domain proof.\n- **3-Sentence Cold Pitch Formula:** (1) Personal observation on their business/repo → (2) Concrete relevant proof you shipped → (3) Low-friction next step (*'Happy to send a 2-minute prototype wireframe'*).\n- **Time Zone Advantage:** Nepal (`UTC +5:45`) overlaps smoothly with Europe/Middle East afternoons, APAC mornings, and US East Coast early mornings!",
      ),
    ],
    noteNe: [
      p(
        "**नेपाल आयकर नियम टिप्स:** सफ्टवेयर र IT सेवा निर्यातबाट नेपालको बैंक खातामा विदेशी मुद्रा भित्र्याउँदा **Personal PAN + आधिकारिक बैंक भित्रिएको प्रमाण (Swift Certificate)** सुरक्षित राख्दा कर सहुलियत र भिसा/बैंक कर्जामा पूर्ण वैधानिक प्रमाण मिल्छ!",
      ),
    ],
    noteEn: [
      p(
        "Always check **Scope Creep**: Never agree to unlimited 'small tweaks' without milestone boundaries — define **2 included revision rounds** clearly in every contract!",
      ),
    ],
    exampleNe: [
      p(
        "यदि कोई विदेशी ग्राहकले वेबसाइट बनाउने कामको बीचमै २० ओटा अतिरिक्त पेज बिना थप शुल्क बनाइदिन भन्यो भने व्यावसायिक रूपमा कसरी सम्बोधन गर्नुपर्छ ?",
      ),
      step(
        1,
        "विनम्रतापूर्वक लिखित सम्झौता (**Scope of Work**) देखाई: *'Happy to build these additional 20 pages cleanly! Let's add them as Phase 2 Milestone at X cost/timeline so Phase 1 launches on schedule.'*",
      ),
    ],
    exampleEn: [
      p(
        "Why do Loom / short screen-walkthrough demos double freelance response rates over long bio paragraphs?",
      ),
      step(
        1,
        "Clients immediately verify your English fluency, clarity of thinking, and real working proof in 60 seconds without risk!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "अन्तर्राष्ट्रिय ग्राहकलाई फ्रिल्यान्सिङ प्रस्ताव (Proposal) पठाउँदा **सबैभन्दा बढी उत्तर आउने व्यावसायिक तरिका** कुन हो ?",
        ),
      ],
      en: [p("What wins significantly higher client responses when submitting remote freelance proposals?")],
      options: [
        opt(
          "a",
          "सबै ग्राहकलाई एउटै 'Dear Sir/Madam, I can do anything cheaply' कपि-पेस्ट पठाउनु",
          "Send identical generic 'I do everything cheap' templates",
        ),
        opt(
          "b",
          "पहिलो २ लाइनमै ग्राहकको विशिष्ट समस्या बुझेको देखाई प्रासंगिक कामको प्रमाण र स्पष्ट समाधान पेश गर्नु",
          "Address the client's specific problem in line 1–2 with relevant proof and clear next steps",
        ),
        opt("c", "विना सम्झौता र Milestone पूरै प्रोजेक्ट सुरु गर्नु", "Work without written scope or milestones"),
        opt("d", "अवैध अपरिचित माध्यमबाट पैसा मगाउनु", "Use unregulated informal cash channels"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "जेनेरिक कपि-पेस्ट प्रस्ताव ग्राहकले २ सेकेन्डमै अस्वीकार गर्छन्।",
            en: "Generic spam bids get ignored immediately.",
          },
          c: {
            ne: "लिखत बिना काम गर्दा भुक्तानी र Scope विवाद हुन्छ।",
            en: "Unscoped work invites non-payment risk.",
          },
          d: {
            ne: "अवैध भुक्तानी च्यानल गैरकानुनी र जोखिमपूर्ण हुन्छ।",
            en: "Formal banking channels protect legality and income proof.",
          },
        }),
        explanation: {
          ne: [
            p("**विशिष्ट समस्या-केन्द्रित सुरुवात र ठोस कार्यप्रमाण (Portfolio Proof)** ले ग्राहकको विश्वास तुरुन्तै जित्छ।"),
          ],
          en: [
            p(
              "**Problem-first personalization + concrete proof** separates reliable professionals from generic noise.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "bac-career-core",
    code: "bac-career-t6-startup-company-registration-ocr-nepal",
    titleNe: "नेपालमा स्टार्टअप र कम्पनी दर्ता (OCR): Pvt. Ltd. vs एकल फर्म र कर अनुपालन",
    titleEn: "Starting a Company in Nepal: OCR Pvt. Ltd. Registration, PAN/VAT & Startup Compliance",
    prefix: "Startup 6: Nepal Company & OCR Guide",
    lessonNe: [
      p(
        "नेपालमा युवाहरूले सफ्टवेयर कम्पनी, ई-कमर्स वा व्यावसाय सुरु गर्दा **एकल स्वामित्व फर्म (Sole Proprietorship — घरेलु/पालिका/वाणिज्य)** कि **प्राइभेट लिमिटेड (Pvt. Ltd. — कम्पनी रजिस्ट्रार कार्यालय OCR)** खोल्ने भन्ने कानुनी भिन्नता बुझ्नु अत्यावश्यक छ।",
      ),
      table(
        ["व्यवसाय स्वरूप", "दर्ता निकाय", "दायित्व र लगानीकर्ता क्षमता"],
        [
          [
            "**एकल/साझेदारी फर्म**",
            "स्थानीय तह + घरेलु/साना उद्योग कार्यालय (वा वाणिज्य)",
            "खर्च कम, सरल तर **असीमित व्यक्तिगत दायित्व (Unlimited Liability)**; सेयर बाँड्न नमिल्ने",
          ],
          [
            "**Private Limited (Pvt. Ltd.)**",
            "**कम्पनी रजिस्ट्रारको कार्यालय (`ocr.gov.np`)** अनलाइन!",
            "**सीमित दायित्व (Limited Liability)** — सेयरहोल्डर र स्टार्टअप सह-संस्थापकबीच इक्विटी (Equity) बाँडफाँड सहज!",
          ],
          [
            "**अनिवार्य कर दर्ता**",
            "**आन्तरिक राजस्व कार्यालय (IRD)**",
            "कम्पनी नामको **PAN**, र वार्षिक कारोबार सीमा (`Goods > Rs 50 Lakh` / `Services > Rs 20 Lakh` वरपर) नाघ्दा **VAT १३%**!",
          ],
        ],
        "नेपालमा कानुनी व्यवसाय स्वरूप र अनुपालन तुलना",
      ),
    ],
    lessonEn: [
      p(
        "Clean startup founding checklist in Nepal (`ocr.gov.np` + IRD):\n1. **Reserve Unique Name online on `ocr.gov.np`** → Draft **MOA (प्रबन्धपत्र)** and **AOA (नियमावली)** matching objectives cleanly → Pay registration fee based on Authorized Capital.\n2. **Ward Recommendation & Office Lease Agreement** → Obtain **Company PAN (स्थायी लेखा नम्बर)** before invoicing clients or opening corporate bank account!\n3. **Annual Compliance (DON'T SKIP!):** Even with **ZERO revenue**, every Pvt. Ltd. must file annual audit/return (`दफा ५१ / ७८`) at OCR and Annual Income Tax Return (**D-01 / D-03**) at IRD by **Ashwin / Poush end**, otherwise heavy late penalties accumulate!",
      ),
    ],
    noteNe: [
      p(
        "**स्टार्टअप प्यान र जिरो-फाइलिङ चेतावनी:** कम्पनी खोलेर कारोबार **शून्य (Zero)** भए पनि हरेक वर्ष **अडिट र वार्षिक विवरण** समयमै बुझाउनै पर्छ — नत्र OCR र कर कार्यालयको जरिवाना वर्षेनि थपिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Limited liability insight: In a registered **Pvt. Ltd.**, business debts stay confined to company assets rather than seizing founders' personal family homes (unless personal bank guarantees are signed).",
      ),
    ],
    exampleNe: [
      p(
        "तीन जना CSIT स्नातक साथी मिलेर सफ्टवेयर प्रोडक्ट बनाउने, लगानी उठाउने र हिस्सेदारी (Equity 40%-30%-30%) बाँड्ने भए कुन व्यवसाय दर्ता उपयुक्त हुन्छ ?",
      ),
      step(
        1,
        "**Private Limited (Pvt. Ltd.)** कम्पनी (`ocr.gov.np` बाट) — किनकि यसमा सीमित दायित्व, शेयर स्वामित्व प्रतिशत र बाहिरी लगानी प्रवेश सहज हुन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "When paying an office landlord or freelance contractor over threshold in Nepal, what withholding tax obligation applies to a registered Pvt. Ltd.?",
      ),
      step(
        1,
        "**TDS (Tax Deducted at Source)** — deduct statutory TDS (e.g., `10%` on rent, `1.5%`/`15%` on services depending on VAT billing) and deposit under the payee's PAN cleanly via IRD e-TDS!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "नेपालमा सह-संस्थापकहरूबिच **शेयर स्वामित्व (Equity)** बाँड्न र **सीमित दायित्व (Limited Liability)** सुरक्षा पाउन स्टार्टअप कम्पनी कहाँ दर्ता गर्नुपर्छ ?",
        ),
      ],
      en: [
        p(
          "Where is a **Private Limited (Pvt. Ltd.)** company providing limited liability and equity shares legally registered in Nepal?",
        ),
      ],
      options: [
        opt("a", "केवल फेसबुक पेज खोले पुग्छ", "Only creating a social media page"),
        opt(
          "b",
          "कम्पनी रजिस्ट्रारको कार्यालय (Office of Company Registrar — `ocr.gov.np`)",
          "Office of Company Registrar (OCR — `ocr.gov.np`)",
        ),
        opt("c", "यातायात व्यवस्था कार्यालय", "Department of Transport Management"),
        opt("d", "लोक सेवा आयोग", "Public Service Commission"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "सोसल मिडिया पेज कानुनी संस्था होइन।", en: "Social pages hold no legal status." },
          c: { ne: "DOTM ले सवारी र चालक लाइसेन्स मात्र हेर्छ।", en: "DOTM handles transport and licenses." },
          d: { ne: "PSC ले सरकारी कर्मचारी छनोट गर्छ।", en: "PSC handles civil service recruitment." },
        }),
        explanation: {
          ne: [
            p(
              "कम्पनी ऐनअनुसार प्राइभेट लिमिटेड कम्पनी **कम्पनी रजिस्ट्रारको कार्यालय (OCR)** मा दर्ता गरी IRD मा **PAN** लिइन्छ।",
            ),
          ],
          en: [
            p(
              "**OCR (`ocr.gov.np`)** registers Nepal's Private and Public Limited companies under the Companies Act.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "bac-career-core",
    code: "bac-career-t7-scholarship-sop-lor-abroad-study",
    titleNe: "छात्रवृत्ति, SOP (Statement of Purpose) र LOR लेखन: उच्च शिक्षा तयारी रणनीति",
    titleEn: "Graduate Admissions & Scholarships: Winning SOP Structure, LORs & Research Fit",
    prefix: "Career 7: SOP, LOR & Scholarships",
    lessonNe: [
      p(
        "नेपाल वा विदेश (Erasmus, Fulbright, Chevening, DAAD, MEXT, UGC) का प्रतिष्ठित छात्रवृत्ति र स्नातकोत्तर/पीएचडी आवेदनमा अंकपत्र जत्तिकै निर्णायक **Statement of Purpose (SOP)** र **Letter of Recommendation (LOR)** हुन्छन्। धेरैले 'I have been passionate since childhood...' जस्तो सामान्य रटान लेखेर अवसर गुमाउँछन्!",
      ),
      table(
        ["SOP अनुच्छेद खण्ड (~800 शब्द)", "के लेख्ने र कसरी फरक देखिने ?", "बच्नुपर्ने कमजोर लेखन"],
        [
          [
            "१. **Hook & Core Purpose** (~15%)",
            "अध्ययन प्रश्न/समस्याबाट सिधा सुरुवात + विशिष्ट कार्यक्रम नाम",
            "'Since childhood I dreamed of studying in USA...' (त्याग्नुहोस्!)",
          ],
          [
            "२. **Academic & Project Proof** (~35%)",
            "स्नातक प्रोजेक्ट, शोधपत्र, वा वास्तविक प्रभाव देखिने कार्य **परिणाम**",
            "केवल CV को सूची फेरि दोहोर्याउनु",
          ],
          [
            "३. **Why THIS University / Lab** (~25%)",
            "तपाईँको लक्ष्यसँग मिल्ने **२ प्रोफेसर, विषय वा ल्याब** को ठोस नाम!",
            "'World-renowned university with diverse campus' (अस्पष्ट!)",
          ],
          [
            "४. **Future Vision & Impact** (~25%)",
            "स्नातकपछि नेपाल/क्षेत्रीय समस्या समाधानमा स्पष्ट योगदान",
            "गैर-जिम्मेवार अवास्तविक वाचा",
          ],
        ],
        "उच्च-स्वीकृति SOP (Statement of Purpose) को ४-खम्बे संरचना",
      ),
    ],
    lessonEn: [
      p(
        "Maximize **Scholarship & LOR Impact**:\n- **Show, Don't Just Claim:** Never write *'I am hardworking and passionate'* — write *'I instrumented a low-cost landslide moisture sensor tested across 3 wards in Kavre, cutting false alerts by 35%'*.\n- **Strong LOR Protocol:** Approach faculty/supervisors who supervised your actual thesis or internship **at least 4–6 weeks before deadlines**, providing a crisp 1-page **'Brag Sheet'** reminding them of your specific project contributions and deadlines.\n- **Avoid AI-Sounding Generic Prose:** Admissions committees immediately spot generic buzzwords (*'delve into the tapestry of cutting-edge paradigms'*) — write crisp, authentic, verifiable stories in plain academic English!",
      ),
    ],
    noteNe: [
      p(
        "**SOP को सुनौलो नियम:** एकै SOP १० ओटा विश्वविद्यालयमा पठाउँदा **'Why This Department'** अनुच्छेद हरेक विश्वविद्यालयको वास्तविक पाठ्यक्रम र प्रोफेसर रिसर्चअनुसार **१००% कस्टमाइज** हुनैपर्छ!",
      ),
    ],
    noteEn: [
      p(
        "Timeline sanity check: For Fall intake (`August/September`), start IELTS/GRE, professor outreach, and SOP drafts **10–12 months prior (`September–December` deadline window)** to catch full-funding priority rounds!",
      ),
    ],
    exampleNe: [
      p(
        "यी दुई SOP सुरुवातमध्ये कुन अधिक प्रभावकारी छ? (क) *'Computer Science is growing fast so I want a Master's.'* (ख) *'During the 2024 monsoon, watching clinic paper records fail across rural Palpa pushed me to design an offline-first SQLite triage app — motivating my Master's research in resilient health systems.'*",
      ),
      step(1, "**(ख)** — यसमा वास्तविक समस्या, ठोस एक्सन र रिसर्च उद्देश्य स्पष्ट जोडिन्छ!"),
    ],
    exampleEn: [
      p("What helpful 1-page note should you send to a professor when requesting an LOR?"),
      step(
        1,
        "Your **CV**, **Transcript**, **Draft SOP summary**, list of specific **courses/projects done under them** (grade + memorable achievement), and exact **submission deadlines**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "उच्च शिक्षा वा छात्रवृत्तिका लागि प्रभावकारी **Statement of Purpose (SOP)** लेख्दा कुन पक्षले आवेदनलाई सबैभन्दा बलियो बनाउँछ ?",
        ),
      ],
      en: [
        p(
          "What makes a graduate **Statement of Purpose (SOP)** genuinely stand out to scholarship and admissions committees?",
        ),
      ],
      options: [
        opt(
          "a",
          "'बाल्यकालदेखि नै म धेरै मेहेनती थिएँ' भन्ने सामान्य दाबी दोहोर्याउनु",
          "Repeating generic childhood passion claims",
        ),
        opt(
          "b",
          "ठोस प्रोजेक्ट/अनुसन्धान प्रमाण, स्पष्ट करिअर लक्ष्य र लक्षित विश्वविद्यालयका प्रोफेसर/विषयसँगको सटीक मिलान देखाउनु",
          "Connecting concrete past project evidence to clear career goals and specific faculty/program fit",
        ),
        opt(
          "c",
          "अन्य आवेदकको कपि गरिएको शब्दजाल भरी ४,००० शब्द लामो लेख्नु",
          "Copying bloated 4,000-word templates",
        ),
        opt("d", "केवल तलब र भिसा इच्छा मात्र लेख्नु", "Focusing solely on wages or visa status"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "विना प्रमाणका सामान्य वाक्यांश कमजोर मानिन्छन्।", en: "Unbacked clichés lack credibility." },
          c: { ne: "लम्बाइ सीमा नाघ्ने र कपि गरिएका SOP अस्वीकृत हुन्छन्।", en: "Overlong templates hurt chances." },
          d: { ne: "विद्वत् र करिअर लक्ष्य केन्द्रबिन्दु हुनुपर्छ।", en: "Academics and impact fit are essential." },
        }),
        explanation: {
          ne: [
            p(
              "ठोस कामको प्रमाण (**Show, don't tell**) र विश्वविद्यालयको **विशिष्ट कार्यक्रम/अनुसन्धानसँगको मिलान** नै सफल SOP को आधार हो।",
            ),
          ],
          en: [
            p(
              "Concrete **evidence of past initiative** tied cleanly to **program/faculty fit** proves readiness.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "bac-career-core",
    code: "bac-career-t8-linkedin-github-portfolio-networking",
    titleNe: "LinkedIn, GitHub पोर्टफोलियो र नेटवर्किङ: डिजिटल पहिचानबाट अवसर सिर्जना",
    titleEn: "Career Branding: LinkedIn Optimization, GitHub README Portfolios & Ethical Networking",
    prefix: "Career 8: LinkedIn & GitHub Branding",
    lessonNe: [
      p(
        "आधुनिक रोजगार बजारमा ७०%+ राम्रा अवसरहरू सीधा अनलाइन पोर्टल मात्र नभई **LinkedIn, GitHub, र सक्रिय व्यावसायिक नेटवर्किङ** मार्फत खुल्छन्। कमजोर 'I am looking for a job' प्रोफाइलको सट्टा आफ्नो **सीप र कामको प्रमाण** देखाउने तरिका सिकौँ:",
      ),
      table(
        ["प्लेटफर्म / तत्व", "सामान्य गल्ती", "उच्च-प्रभावकारी निर्माण"],
        [
          [
            "**LinkedIn Headline**",
            "'Student at XYZ College | Seeking opportunities'",
            "**भूमिका + सीप + नतिजा**: 'Computer Science Undergrad | Full-Stack TypeScript & React Builder | Focused on Offline-First EdTech'",
          ],
          [
            "**GitHub Profile & Projects**",
            "केवल खाली `test-repo` वा बिना README फाइल",
            "**समस्या + आर्किटेक्चर + स्क्रिनसट/डेमो लिंक + कसरी चलाउने** सहित सफा `README.md`!",
          ],
          [
            "**Cold Networking सन्देश**",
            "'Hi sir job chha?'",
            "'Namaste! I enjoyed your recent post on Nepal's fintech scaling. Quick question on how your team tests...' (जिज्ञासा र सम्मान!)",
          ],
        ],
        "LinkedIn र GitHub व्यावसायिक ब्रान्डिङ गाइड",
      ),
    ],
    lessonEn: [
      p(
        "Turn your GitHub or Behance/Finance portfolio into a 24/7 recruiter magnet:\n1. **Pin Your Top 3–4 Real Projects (Kill Toy Calculators on Top!):** Pin authentic problem-solving repos with crisp `README.md`, live deployed link (or demo GIF), and clear tech stack badges.\n2. **Keep Commit Hygiene Clean:** Commit meaningful logical chunks with descriptive messages rather than uploading a giant zip folder once before graduation (`Initial commit 200 files`).\n3. **Informational Networking:** Build relationships *before* needing a job by sharing what you're learning openly (**Build in Public** summaries)!",
      ),
    ],
    noteNe: [
      p(
        "**भर्तीकर्ता (Recruiter) को ६-सेकेन्ड स्क्यान नियम:** तपाइँको LinkedIn वा GitHub खोलेको ६ सेकेन्डमै **(१) तपाइँ के काम गर्नुहुन्छ, र (२) कुन प्रोजेक्ट प्रत्यक्ष चलाएर हेर्न सकिन्छ** भन्ने देखिनुपर्छ!",
      ),
    ],
    noteEn: [
      p(
        "Networking golden rule: Lead with genuine curiosity and value, NEVER demand referrals from strangers in your first DM without context!",
      ),
    ],
    exampleNe: [
      p(
        "दुईओटा GitHub प्रोजेक्टमध्ये इन्टर्नसिप अन्तर्वार्ताकारले कुन छान्छन्: ५ ओटा बिना README टुटोरियल कपि कि २ ओटा सफा `README`, टेस्ट र लाइभ डेमो भएका वास्तविक एप ?",
      ),
      step(1, "**२ ओटा सफा, डकुमेन्ट गरिएका र प्रत्यक्ष चल्ने वास्तविक एप** — गुणवत्ता सधैँ संख्या भन्दा भारी हुन्छ!"),
    ],
    exampleEn: [
      p(
        "Rewrite weak LinkedIn headline *'BBS Graduate looking for any job'* into an attractive specific headline.",
      ),
      step(
        1,
        "**BBS Finance Graduate | Financial Modeling, Excel Dashboards & Nepal Tax/VAT Accounting | Available for Junior Analyst Roles**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "GitHub वा अनलाइन पोर्टफोलियोमा प्रोजेक्ट देखाउँदा भर्तीकर्ता (Recruiter) को ध्यान तुरुन्तै खिच्ने **सबैभन्दा महत्त्वपूर्ण तत्व** कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which element makes a software or technical portfolio repository immediately stand out to hiring engineers?",
        ),
      ],
      options: [
        opt(
          "a",
          "कुनै विवरण नलेखिएको 'project1' नामको खाली रिपो",
          "An empty repo named 'project1' with no explanation",
        ),
        opt(
          "b",
          "समस्या, समाधान, स्क्रिनसट/लाइभ डेमो र चलाउने निर्देशनसहितको स्पष्ट `README.md`",
          "A clear `README.md` explaining problem solved, architecture, demo screenshots/link, and setup steps",
        ),
        opt(
          "c",
          "अरुको प्रोजेक्ट कपि गरी आफ्नो पासवर्ड .env मा राख्नु",
          "Cloning someone else's code with committed `.env` secrets",
        ),
        opt("d", "केवल १ दिनमै १००० नक्कली फाइल अपलोड गर्नु", "Uploading 1,000 autogenerated dummy files"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "विना README प्रोजेक्टको उद्देश्य र योगदान बुझिँदैन।", en: "Undocumented repos get skipped fast." },
          c: {
            ne: "साहित्यिक चोरी र गोप्य की लिक खतरनाक हुन्छ।",
            en: "Plagiarism and leaked secrets disqualify candidates.",
          },
          d: { ne: "अर्थहीन फाइलले व्यावसायिकता बिगार्छ।", en: "Spam commits harm credibility." },
        }),
        explanation: {
          ne: [
            p(
              "सफा **`README.md`** (प्रोजेक्ट उद्देश्य, प्रविधि, स्क्रिनसट र प्रत्यक्ष डेमो लिंक) ले तपाईंको समस्या समाधान सीप प्रमाणित गर्छ।",
            ),
          ],
          en: [
            p(
              "A strong **`README.md`** with context, screenshots/live link, and run instructions proves communication and engineering clarity.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "bac-mgmt-core",
    code: "bac-mgmt-t5-digital-marketing-seo-analytics-nepal",
    titleNe: "डिजिटल मार्केटिङ र SEO: Google Ranking, Search Intent, CTR र Analytics KPI",
    titleEn: "Digital Marketing & Technical SEO: Search Intent, On-Page Optimization & Conversion Metrics",
    prefix: "Business 5: Digital Marketing & SEO",
    lessonNe: [
      p(
        "आधुनिक व्यवसाय र अनलाइन शैक्षिक प्लेटफर्मका लागि **SEO (Search Engine Optimization)** ले विज्ञापनमा लाखौँ खर्च नगरी Google मा शीर्ष **Organic Rank** ल्याएर स्थायी पाठक र ग्राहक भित्र्याउँछ।",
      ),
      table(
        ["SEO / मार्केटिङ खण्ड", "प्रमुख नियम र कारक", "व्यावहारिक मापन (KPI / सूचक)"],
        [
          [
            "**१. Search Intent र On-Page**",
            "प्रयोगकर्ताले के खोज्दैछ (सूचना/शिक्षा/खरिद) — सोहीअनुसार **H1, `<title>`, Meta Description, सफा URL**",
            "**Organic CTR** (Click-Through Rate)",
          ],
          [
            "**२. Technical SEO**",
            "मोबाइल मैत्री, **छिटो लोड (Core Web Vitals)**, `sitemap.xml`, `robots.txt`, **Schema JSON-LD**",
            "Google Index Coverage र Page Speed (`LCP < 2.5s`)",
          ],
          [
            "**३. E-E-A-T गुणस्तर**",
            "**Experience, Expertise, Authoritativeness, Trustworthiness** — मौलिक उच्च गुणस्तर (कुनै **AI Slop** होइन!)",
            "Dwell time, Bounce rate र प्राकृतिक **Backlinks**",
          ],
          [
            "**४. Funnel र ROI/ROAS**",
            "Awareness (पहुँच) → Consideration (विश्वास) → Conversion (दर्ता/खरिद)",
            "$\\text{CAC}$ (ग्राहक प्राप्ति लागत) vs $\\text{LTV}$ (कुल जीवनकाल मूल्य)",
          ],
        ],
        "डिजिटल मार्केटिङ र SEO का ४ आधारभूत स्तम्भ",
      ),
    ],
    lessonEn: [
      p(
        "Master the two compounding engines of modern Nepal digital growth:\n1. **SEO (Long-term Compounding Organic Traffic):** Match exact bilingual search intent (`both Nepali Devanagari & English queries`), serve fast server-rendered HTML with **BreadcrumbList / Course / LearningResource JSON-LD**, and organize hubs internally so authority flows seamlessly from Home → Class → Subject → Chapter → Topic!\n2. **Conversion Funnel Math:** If a landing page converts `4%` of visitors (`10,000 visits × 4% = 400 signups`), doubling conversion from `2% → 4%` achieves the exact same growth as paying double for ad clicks!",
      ),
    ],
    noteNe: [
      p(
        "**SEO स्वर्ण नियम:** कीवर्ड जबरजस्ती थुपार्ने (**Keyword Stuffing**) र निम्न-स्तरीय AI अनुच्छेदले Google र्याङ्क खसाल्छ — प्रयोगकर्ताको समस्या सबैभन्दा स्पष्ट र गहिराइमा समाधान गर्ने पृष्ठ नै लामो समय शीर्षमा रहन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Key paid-marketing ratio: Healthy businesses keep **Customer Lifetime Value ($\\text{LTV}$) at least $3\\times$ Customer Acquisition Cost ($\\text{CAC}$)**!",
      ),
    ],
    exampleNe: [
      p(
        "यदि एउटा विज्ञापन अभियानमा रु. २०,००० खर्च गरी १०,००० क्लिक आयो र २% ले रु. ५,००० को कोर्स किने भने **कुल बिक्री** र **CAC** कति भयो ?",
      ),
      step(
        1,
        "बिक्री संख्या $= 10,000 \\times 2\\% = 200$ ग्राहक → कुल बिक्री $= 200 \\times 5,000 = \\text{रु. } 10,00,000$।",
      ),
      step(2, "**CAC** (प्रति ग्राहक विज्ञापन खर्च) $= \\frac{20,000}{200} = \\text{रु. } 100$।"),
    ],
    exampleEn: [
      p(
        "Why do clean HTML `sitemap.xml`, fast SSR bodies, and Schema.org `Course` / `LearningResource` JSON-LD dramatically lift Google visibility?",
      ),
      step(
        1,
        "Search crawlers discover all `400+` pages systematically, index rich text immediately without waiting for heavy JS hydration, and display richer search snippets!",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एक अनलाइन शिक्षा अभियानले **रु. १५,०००** खर्च गरेर **५० जना** सशुल्क सदस्य भित्र्यायो भने **प्रति ग्राहक प्राप्ति लागत (CAC, रुपैयाँमा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If a digital marketing campaign spends **NPR 15,000** to acquire **50 paying learners**, calculate the **Customer Acquisition Cost (CAC in NPR)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 300,
        tolerance: 0,
        explanation: {
          ne: [p("$\\text{CAC} = \\frac{15,000}{50} = \\text{रु. } 300$।")],
          en: [p("$\\text{CAC} = 15,000 / 50 = \\text{NPR } 300$.")],
        },
      },
    },
  },
  {
    parentCode: "bac-mgmt-core",
    code: "bac-mgmt-t6-nepal-labour-law-contracts-tax-basics",
    titleNe: "नेपाल श्रम ऐन २०७४, रोजगार करार, SSF (सामाजिक सुरक्षा) र पारिश्रमिक कर (TDS)",
    titleEn: "Nepal Labour Act 2074, Employment Contracts, SSF Contribution & Salary Tax Basics",
    prefix: "Business 6: Nepal Labour Law & SSF",
    lessonNe: [
      p(
        "नेपालमा कुनै संस्थामा कर्मचारी भर्ना गर्दा वा आफैँ जागिर खाँदा **श्रम ऐन २०७४ (Labour Act 2074)** र **योगदानमा आधारित सामाजिक सुरक्षा कोष (SSF)** का आधारभूत हक र दायित्व जान्नुपर्दछ।",
      ),
      table(
        ["नेपाल श्रम ऐन / SSF व्यवस्था", "कानुनी मापदण्ड", "व्यावहारिक अर्थ"],
        [
          [
            "**नियुक्ति र परीक्षणकाल (Probation)**",
            "लिखित **नियुक्ति पत्र (Appointment Letter)** अनिवार्य; अधिकतम परीक्षणकाल **६ महिना**",
            "परीक्षणकालमा कार्यसम्पादन कमजोर भए कारण खोली हटाउन सकिने",
          ],
          [
            "**कामको समय र ओभरटाइम**",
            "सामान्य अधिकतम **हप्ताको ४८ घण्टा (दैनिक ८ घण्टा)**",
            "ओभरटाइम गर्दा सामान्य तलबको **१.५ गुणा (डेढ गुणा)** भुक्तानी र अधिकतम सीमा लागू!",
          ],
          [
            "**सामाजिक सुरक्षा कोष (SSF 31%)**",
            "आधारभूत तलबको **कुल ३१%**: रोजगारदाता **२०%** + श्रमिक **११%**",
            "औषधि उपचार, दुर्घटना, मातृत्व र पेन्सन सुरक्षा प्रदान गर्छ",
          ],
          [
            "**वार्षिक बिदा अधिकार**",
            "घरबिदा (प्रत्येक २० दिन कार्यमा १ दिन = ~१८ दिन); बिरामी बिदा (**१२ दिन/वर्ष पूरा तलबमा**)",
            "असमान कार्य वा बिना तलब शोषणविरुद्ध श्रम कार्यालयमा उजुरी हक",
          ],
        ],
        "नेपाल श्रम ऐन २०७४ र सामाजिक सुरक्षा कोष (SSF) का मुख्य बुँदा",
      ),
    ],
    lessonEn: [
      p(
        "Every fresh graduate and manager in Nepal should verify these 4 Employment Contract essentials BEFORE signing:\n1. **Basic Salary vs Allowances:** SSF (`31%` = `20% employer + 11% employee`) and Provident Fund apply strictly on **Basic Salary** (`आधारभूत तलब`), NOT gross total allowance unless agreed!\n2. **Probation Limit (`6 months` max):** Under Labour Act 2074, an employer cannot keep a full-time employee indefinitely on 'probation' past 6 months.\n3. **Leave Encashment:** Accumulated unused Home Leave (`घरबिदा`) and paid festival allowances (`Dashain expense = 1 month's basic salary`) are statutory entitlements.\n4. **Salary TDS:** Employers deduct progressive income tax (**SST 1%** on first slab + higher marginal slabs for excess taxable income) monthly and deposit under your **PAN**!",
      ),
    ],
    noteNe: [
      p(
        "**सधैँ याद राख्ने २ अंक:** नेपाल श्रम ऐन २०७४ अनुसार हप्ताको सामान्य कार्यघण्टा **४८ घण्टा**, ओभरटाइम दर **१.५ गुणा**, र सामाजिक सुरक्षा कोष (**SSF**) मा कुल योगदान **३१% (रोजगारदाता २०% + श्रमिक ११%)** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Salary tax awareness: Verify monthly via your **PAN portal (`ird.gov.np`)** that TDS deducted from your payslip actually reaches IRD under your PAN!",
      ),
    ],
    exampleNe: [
      p(
        "यदि कुनै कर्मचारीको आधारभूत मासिक तलब **रु. ३०,०००** छ भने **SSF (२०% + ११%)** बापत रोजगारदाता र कर्मचारीबाट जम्मा कति रुपैयाँ कोषमा जम्मा हुन्छ ?",
      ),
      step(
        1,
        "रोजगारदाता २०% $= 6,000$, कर्मचारी ११% $= 3,300$ → कुल ३१% $= \\mathbf{\\text{रु. } 9,300\\text{/महिना}}$।",
      ),
    ],
    exampleEn: [
      p("What is the overtime hourly wage multiplier under Section 31 of Nepal's Labour Act 2074?"),
      step(1, "**1.5 times (`150%`)** of regular basic hourly remuneration!"),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एक कर्मचारीको आधारभूत मासिक तलब **रु. २०,०००** छ र नेपाल **सामाजिक सुरक्षा कोष (SSF)** मा आधारभूत तलबको कुल **३१%** (२०% रोजगारदाता + ११% श्रमिक) योगदान जम्मा गरिन्छ भने जम्मा मासिक SSF रकम कति रुपैयाँ हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If an employee's basic monthly salary in Nepal is **NPR 20,000**, calculate the total monthly **31% SSF contribution** (`20% employer + 11% employee`) in NPR.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 6200,
        tolerance: 0,
        explanation: {
          ne: [p("$20,000 \\times 31\\% = 20,000 \\times 0.31 = \\text{रु. } 6,200$।")],
          en: [p("$20,000 \\times 0.31 = \\text{NPR } 6,200$.")],
        },
      },
    },
  },
  {
    parentCode: "bac-cs-core",
    code: "bac-cs-t7-system-design-apis-caching-scaling",
    titleNe: "System Design आधारभूत: REST API, Caching (Redis), Load Balancer र Database Scaling",
    titleEn: "System Design Essentials: Load Balancers, Redis Caching, DB Indexing & Horizontal Scaling",
    prefix: "CS System Design 7: APIs, Cache & Scale",
    lessonNe: [
      p(
        "लाखौँ विद्यार्थी एकैचोटि परीक्षा नतिजा वा पाठ खोल्दा वेबसाइट क्र्यास नहोस् भन्न **System Design** मा **Load Balancing, In-Memory Caching, Database Indexing र Read Replicas** जस्ता स्केलेबल आर्किटेक्चर प्रयोग गरिन्छ।",
      ),
      table(
        ["System Design कम्पोनेन्ट", "यसले के समस्या हल गर्छ ?", "मुख्य प्रविधि / सूत्र"],
        [
          [
            "**Load Balancer (Reverse Proxy)**",
            "एउटै सर्भरमा ट्राफिक थुप्रिएर क्र्यास हुने समस्या",
            "Nginx / HAProxy / Cloudflare — ट्राफिक धेरै सर्भरमा बाँड्ने",
          ],
          [
            "**Caching (`Redis` / CDN)**",
            "उही डेटा (जस्तै SEE पाठ्यक्रम वा SEO पेज) बारम्बार DB बाट तान्ने ढिलाइ",
            "**Cache-Aside**: पहिले RAM बाट `~1 ms` मा दिई DB भार **९०% घटाउने!**",
          ],
          [
            "**Database Indexing & Replicas**",
            "लाखौँ पङ्क्तिमा `Full Table Scan` ले ढिलो बनाउने",
            "**B-Tree Index** ले `O(log n)` खोज र **Read Replicas** ले पढाइ लोड बाँड्ने",
          ],
          [
            "**Rate Limiting & Queues**",
            "DDoS / अत्यधिक अनुरोध वा इमेल/PDF प्रशोधन अड्किने समस्या",
            "Token Bucket Rate Limit + Async Background Worker (**Queue**)",
          ],
        ],
        "उच्च-ट्राफिक वेब प्रणाली (High-Scale Architecture) का ४ मुख्य आधार",
      ),
    ],
    lessonEn: [
      p(
        "Core Architecture trade-offs tested in Software Engineering interviews:\n1. **Vertical Scaling (`Scale Up`) vs Horizontal Scaling (`Scale Out`):** Upgrading one server's CPU/RAM hits physical limits and single-point-of-failure; **Horizontal scaling** runs many stateless app replicas behind a **Load Balancer** (just keep sessions/state out in shared DB or Redis!).\n2. **SQL vs NoSQL:** Use **PostgreSQL (Relational ACID)** for banking balances, grades, enrollments, and structured curriculum graphs; use key-value/cache stores (**Redis**) for fast ephemeral counters, OTPs, and rate limits.\n3. **CAP Theorem:** Under network partition (**P**), distributed stores trade off strict **Consistency (`C`)** vs high **Availability (`A`)**.",
      ),
    ],
    noteNe: [
      p(
        "**Performance सत्य:** धेरैजसो वेब स्लो हुने कारण नेटवर्क होइन — **Database मा Index नहुनु (N+1 queries)** र दोहोरिने सार्वजनिक पृष्ठमा **HTTP `Cache-Control` / CDN Caching** नराख्नु हो!",
      ),
    ],
    noteEn: [
      p(
        "Latency rule of thumb: **L1/RAM Cache (~100 ns–1 ms)** is roughly **100× faster** than querying an uncached disk/network **Relational DB**!",
      ),
    ],
    exampleNe: [
      p(
        "Neponix जस्तो प्लेटफर्ममा लाखौँ विद्यार्थीले एउटै `sitemap.xml` र `/learn/:id` SEO पृष्ठ खोल्दा DB जोगाउन के राखिन्छ ?",
      ),
      step(
        1,
        "**Reverse Proxy / CDN Cache + HTTP `Cache-Control: public, max-age=3600`** तथा बारम्बार पढिने पाठ्यक्रम आउटलाइनलाई **In-Memory / Redis Cache** मा राखेर DB भार न्यून राखिन्छ!",
      ),
    ],
    exampleEn: [
      p(
        "Contrast **Stateless** vs **Stateful** backend servers when deploying 4 replicas behind a Load Balancer.",
      ),
      step(
        1,
        "**Stateless** servers hold no user session in local RAM (relying on signed tokens or shared Redis/Postgres), allowing any replica to serve any request interchangeably!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "लाखौँ प्रयोगकर्ताले एउटै सार्वजनिक पाठ्यक्रम र नतिजा डेटा बारम्बार पढ्दा मुख्य PostgreSQL डेटाबेसमा अत्यधिक भार पर्न नदिन कुन प्रविधि सबैभन्दा प्रभावकारी हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Which architectural layer is most effective at slashing repetitive read load on a primary SQL database during high traffic spikes?",
        ),
      ],
      options: [
        opt("a", "प्रत्येक क्लिकमा डेटाबेस रिस्टार्ट गर्नु", "Restarting PostgreSQL on every click"),
        opt(
          "b",
          "In-Memory Cache (जस्तै Redis / HTTP CDN Caching) प्रयोग गरी तातो डेटा RAM बाट सिधै दिनु",
          "Using an In-Memory Cache (Redis) and HTTP/CDN edge caching for frequent read-heavy payloads",
        ),
        opt("c", "सबै B-Tree Index हटाउनु", "Dropping all B-Tree table indexes"),
        opt("d", "एकल प्रयोगकर्ता मात्र अनुमति दिनु", "Restricting concurrency to 1 user"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "रिस्टार्टले पूरा सेवा अवरुद्ध बनाउँछ।", en: "Restarting causes complete downtime." },
          c: {
            ne: "Index हटाउँदा Full Table Scan भएर DB झन् क्र्यास हुन्छ।",
            en: "Dropping indexes slows queries catastrophically.",
          },
          d: { ne: "स्केल गर्नुको सट्टा प्रयोग नै रोकिन्छ।", en: "Defeats multi-user availability." },
        }),
        explanation: {
          ne: [
            p(
              "**In-Memory Caching (Redis)** र **HTTP Edge Cache** ले दोहोरिने Read अनुरोधहरू RAM बाटै १ मिलिसेकेन्डमा फर्काई डेटाबेस जोगाउँछन्।",
            ),
          ],
          en: [
            p(
              "**In-memory caching + HTTP CDN headers** serve hot repeated reads in sub-milliseconds while protecting primary SQL storage.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "bac-cs-core",
    code: "bac-cs-t8-cloud-docker-ci-cd-deployment",
    titleNe: "Cloud र DevOps आधारभूत: Linux, Docker Containers, CI/CD र HTTPS डिप्लोयमेन्ट",
    titleEn: "Cloud & DevOps Basics: Linux Processes, Docker Containers, CI/CD Pipelines & HTTPS",
    prefix: "CS DevOps 8: Docker, CI/CD & Cloud",
    lessonNe: [
      p(
        "'मेरो ल्यापटपमा त चल्यो तर सर्भरमा क्र्यास भयो!' भन्ने समस्या सदाका लागि अन्त्य गर्न आधुनिक सफ्टवेयर उद्योगले **Docker Containers** र स्वचालित **CI/CD (GitHub Actions)** प्रयोग गर्छ।",
      ),
      table(
        ["DevOps उपकरण / अवधारणा", "यसले के काम गर्छ ?", "व्यावहारिक उदाहरण"],
        [
          [
            "**Docker Image vs Container**",
            "**Image** = प्याक गरिएको अपरिवर्तनीय ब्लुप्रिन्ट; **Container** = चलिरहेको जीवन्त प्रोसेस!",
            "`Dockerfile` बाट Node/Postgres पर्यावरण एउटै रूप र संस्करणमा चलाउने",
          ],
          [
            "**Docker vs Virtual Machine (VM)**",
            "VM ले पूरा छुट्टै Guest OS चलाउँछ (भारी GBs); **Container ले Host Linux Kernel साझा** गर्छ (छिटो MBs!)",
            "एउटै सर्भरमा दर्जनौँ कन्टेनर सेकेन्डमै सुरु हुने",
          ],
          [
            "**CI / CD Pipeline**",
            "**CI**: हरेक PR मा स्वतः `lint + typecheck + test`; **CD**: मुख्य ब्रान्च पास भएपछि **Zero-downtime Deploy**",
            "गल्ती भएको कोड उत्पादन (Production) मा जानै नदिने",
          ],
          [
            "**Reverse Proxy + TLS (`HTTPS`)**",
            "Nginx / Caddy ले पोर्ट `80/443` सम्हाली Node API मा पठाउँछ र Let's Encrypt प्रमाणपत्र अटो–नवीकरण गर्छ",
            "End-to-end एन्क्रिप्शन र ब्राउजरमा सुरक्षित ताला चिह्न",
          ],
        ],
        "आधुनिक Cloud, Docker र CI/CD डिप्लोयमेन्ट सारांश",
      ),
    ],
    lessonEn: [
      p(
        "Follow these 4 Cloud Production Rules cleanly:\n1. **Never Store Persistent DB Data Inside Ephemeral Containers:** Containers reset when recreated — mount durable **Docker Volumes** or use managed PostgreSQL / object storage (S3/R2) for user uploads & database tables!\n2. **Multi-Stage `Dockerfile` Builds:** Compile TypeScript / React Vite assets in a builder stage, then copy ONLY compiled `dist/` + production dependencies into a slim runtime image (`node:22-alpine`) — shrinking image size by 70%+ and cutting attack surface.\n3. **Twelve-Factor Config:** Inject `DATABASE_URL`, `JWT_SECRET`, and `PORT` via **Environment Variables**, never baked inside the Docker image!\n4. **Graceful Shutdown & Health Checks:** Expose `/healthz` for load balancers and handle `SIGTERM` so in-flight HTTP requests finish before restart.",
      ),
    ],
    noteNe: [
      p(
        "**सधैँ याद राख्ने Docker नियम:** Container मेटाउँदा भित्रको डाटा उड्छ — त्यसैले PostgreSQL वा अपलोड फाइलहरू जहिले पनि **Docker Volume** वा बाह्य म्यानेज्ड भण्डारणमा राख्नुपर्छ; र `.env` गोप्य कीहरू कहिल्यै Image भित्र `COPY` नगर्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Quick DevOps check: **`CI` (Continuous Integration)** automatically catches failing tests/lint on every commit; **`CD` (Continuous Delivery/Deployment)** safely rolls verified artifacts to staging/production!",
      ),
    ],
    exampleNe: [
      p(
        "एउटै `Dockerfile` बनाउँदा पहिले `COPY . .` अनि `RUN npm ci` गर्नुको सट्टा किन पहिले **`COPY package*.json` अनि `RUN npm ci` अनि मात्र `COPY . .`** लेखिन्छ ?",
      ),
      step(
        1,
        "**Docker Layer Caching** को लागि! स्रोत कोड बदलिरहँदा पनि `package.json` नबदलिएसम्म Docker ले `node_modules` को समय लाग्ने लेयर पुनः डाउनलोड नगरी सेकेन्डमै बिल्ड गर्छ!",
      ),
    ],
    exampleEn: [
      p("Compare running 5 isolated apps on Virtual Machines vs Docker Containers on a 16 GB Linux server."),
      step(
        1,
        "VMs boot 5 separate heavy kernels consuming huge RAM; **Docker containers share the single host Linux kernel**, starting in milliseconds with minimal overhead!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("सफ्टवेयर विकासमा **CI (Continuous Integration)** पाइपलाइनको मुख्य उद्देश्य के हो ?")],
      en: [
        p(
          "What is the primary purpose of **CI (Continuous Integration)** in modern team engineering workflows?",
        ),
      ],
      options: [
        opt(
          "a",
          "परीक्षण (Tests) नचलाई सिधै उत्पादन सर्भरमा फाइल FTP गर्नु",
          "FTP untested files straight into production",
        ),
        opt(
          "b",
          "हरेक कोड परिवर्तनमा स्वतः Lint, Typecheck, Build र Tests चलाएर त्रुटि सुरुमै रोक्नु",
          "Automatically run linting, typechecking, builds, and tests on every code change to catch bugs early",
        ),
        opt("c", "कम्प्युटरको हार्डडिस्क मेटाउनु", "Wipe local developer disks automatically"),
        opt("d", "सारा पासवर्ड GitHub README मा राख्नु", "Publish database credentials in README"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "बिना टेस्ट सिधै FTP गर्दा उत्पादन साइट भाँचिन्छ।",
            en: "Manual FTP bypasses automated verification.",
          },
          c: { ne: "CI ले सुरक्षित जाँच मात्र गर्छ।", en: "Untrue." },
          d: { ne: "पासवर्ड कहिल्यै कोडमा राखिँदैन।", en: "Severe security violation." },
        }),
        explanation: {
          ne: [
            p("**CI** ले हरेक Push/PR मा स्वचालित बिल्ड र परीक्षण चलाएर मुख्य शाखा सधैँ सुरक्षित र चल्ने अवस्था राख्दछ।"),
          ],
          en: [
            p(
              "**CI** verifies formatting, types, builds, and test suites automatically on every commit before merging.",
            ),
          ],
        },
      },
    },
  },
];

/** Publishes 5 NEB Class 11 deeper board modules (Wave 10). */
export async function seedNeb11Wave10Topics(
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
    NEB11_WAVE10_TOPICS,
    stats,
    existingTitles,
  );
}

/** Publishes 5 NEB Class 12 deeper board modules (Wave 10). */
export async function seedNeb12Wave10Topics(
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
    NEB12_WAVE10_TOPICS,
    stats,
    existingTitles,
  );
}

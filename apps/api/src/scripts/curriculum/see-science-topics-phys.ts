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
  quickCheck,
  step,
  table,
  whyWrong,
} from "./helpers.js";

/**
 * SEE Grade 10 Science & Technology — Units 7–13 (Physics, Astronomy & ICT).
 * 14 granular, CDC-aligned bilingual topic pages (2 per official unit).
 */
export const SEE_SCIENCE_TOPICS_PHYS: DigitalTopicSpec[] = [
  // ── Unit 7: Force & Motion ─────────────────────────────────────────────────
  {
    parentCode: "science-technology-force",
    code: "sci-07-t1-gravitation-variation-of-g",
    titleNe: "न्युटनको गुरुत्वाकर्षण नियम र 'g' को मानमा परिवर्तन",
    titleEn: "Newton's Law of Gravitation & Variation of g",
    prefix: "SEE Science Unit 7: Gravitation & Variation of g",
    lessonNe: [
      p(
        "कुनै दुई पिण्ड बिचको आकर्षण बल $F$ तिनको पिण्डको गुणनफलसँग समानुपातिक र केन्द्रबिचको दूरीको वर्गसँग व्युत्क्रमानुपातिक हुन्छ:",
      ),
      m("F = \\frac{G m_1 m_2}{d^2}, \\qquad g = \\frac{GM}{R^2}"),
      list([
        "**ध्रुव (Poles) vs भूमध्यरेखा (Equator):** पृथ्वी ध्रुवमा चेप्टो ($R$ सानो) भएकाले **$g$ ध्रुवमा अधिकतम ($9.83\\text{ m/s}^2$)** र **भूमध्यरेखामा न्यूनतम ($9.78\\text{ m/s}^2$)** हुन्छ।",
        "**उचाइ (Altitude):** पृथ्वीको सतहबाट $h$ उचाइमा जाँदा $g' = \\frac{GM}{(R+h)^2}$ अनुसार $g$ घट्छ।",
      ]),
      formulaCard(
        "गुरुत्वप्रवेग र गुरुत्वाकर्षण सूत्र",
        "g = \\frac{GM}{R^2}",
        [
          { symbol: "G", meaning: "सार्वत्रिक गुरुत्वाकर्षण स्थिराङ्क ($6.67 \\times 10^{-11}$)" },
          { symbol: "M, R", meaning: "ग्रहको पिण्ड र अर्धव्यास" },
        ],
        "गुरुत्वप्रवेगको मान स्थान र उचाइअनुसार तुलना गर्न।",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "m/s²",
          bars: [
            { label: "पृथ्वीको ध्रुव (Poles)", value: 9.83, tone: "primary" },
            { label: "भूमध्यरेखा (Equator)", value: 9.78, tone: "primary" },
            { label: "सगरमाथा शिखर (Mt. Everest)", value: 9.77, tone: "warning" },
            { label: "चन्द्रमा सतह (Moon)", value: 1.62, tone: "neutral" },
          ],
        },
        "विभिन्न स्थानमा गुरुत्वप्रवेग (g) को तुलना",
      ),
      quickCheck(
        "यदि एक व्यक्ति सगरमाथाको शिखरमा जान्छ भने उसको कुन परिमाण परिवर्तन हुन्छ ?",
        [
          { id: "a", text: "पिण्ड (Mass)" },
          { id: "b", text: "तौल (Weight)" },
          { id: "c", text: "पिण्ड र तौल दुवै" },
        ],
        "b",
        "उचाइ बढ्दा $g$ घट्ने भएकाले तौल ($W = mg$) घट्छ, तर पिण्ड सधैँ स्थिर रहन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Newton's **Universal Law of Gravitation** relates gravitational force $F$ and surface acceleration $g$ to planetary mass $M$ and radius $R$ (independent of falling object mass $m$):",
      ),
      formulaCard(
        "Universal Gravitation & Surface Gravity",
        "F = \\frac{G m_1 m_2}{d^2}, \\qquad g = \\frac{GM}{R^2}",
        [
          { symbol: "G", meaning: "6.67 × 10⁻¹¹ N·m²/kg²" },
          { symbol: "M, R", meaning: "Mass and radius of the planet" },
        ],
        "Remember: g depends on the planet's M and R, never on the falling object's mass m.",
      ),
      list([
        "**Why $g$ varies on Earth:** Earth's equatorial bulge makes $R_{\\text{pole}} < R_{\\text{eq}}$, so **$g_{\\text{pole}} \\approx 9.83\\text{ m/s}^2 > g_{\\text{eq}} \\approx 9.78\\text{ m/s}^2$**.",
        "**With Altitude $h$:** Moving upward weakens gravity as $g' = \\frac{GM}{(R+h)^2}$; **Weight $W = mg$** changes with location while **Mass $m$** stays constant.",
      ]),
      diagram(
        {
          kind: "barChart",
          unit: "m/s²",
          bars: [
            { label: "Earth Poles", value: 9.83, tone: "primary" },
            { label: "Earth Equator", value: 9.78, tone: "primary" },
            { label: "Mt. Everest Summit", value: 9.77, tone: "warning" },
            { label: "Moon Surface", value: 1.62, tone: "neutral" },
          ],
        },
        "Acceleration Due to Gravity (g) by Location",
      ),
      quickCheck(
        "When an astronaut travels from Earth to the Moon, which quantity stays exactly the same?",
        [
          { id: "a", text: "Weight (W)" },
          { id: "b", text: "Mass (m)" },
          { id: "c", text: "Both W and m" },
        ],
        "b",
        "Mass measures the amount of matter and stays constant everywhere; weight W = mg drops to 1/6 on the Moon.",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "तौल $W = mg$ ध्रुव र चन्द्रमामा बदलिन्छ, तर **पिण्ड $m$** ब्रह्माण्डको जुनसुकै ठाउँमा उस्तै रहन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Gravity $g$ does **not** depend on the falling object's mass $m$: in vacuum, a feather and a coin drop with identical acceleration.",
      ),
    ],
    exampleNe: [
      p("यदि पृथ्वीको पिण्ड उही राखी अर्धव्यास आधा ($R/2$) बनाइएमा सतहमा गुरुत्वप्रवेग कति गुणा हुन्छ ?"),
      step(1, "नयाँ $g' = \\frac{GM}{(R/2)^2} = \\frac{4GM}{R^2}$।"),
      step(2, "अर्थात् **$g' = 4g \\approx 39.2\\text{ m/s}^2$** (४ गुणा बढ्छ)।"),
    ],
    exampleEn: [
      p(
        "Two $10\\text{ kg}$ lead spheres sit $1\\text{ m}$ apart ($G = 6.67 \\times 10^{-11}$). Calculate the gravitational force between them.",
      ),
      step(
        1,
        "$F = \\frac{6.67 \\times 10^{-11} \\times 10 \\times 10}{1^2} = 6.67 \\times 10^{-9}\\text{ N}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "यदि एक ग्रहको पिण्ड पृथ्वी बराबर तर अर्धव्यास पृथ्वीको आधा ($R/2$) भए त्यहाँको गुरुत्वप्रवेग $g'$ पृथ्वीको $g$ को कति गुणा हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If a planet has the same mass as Earth but half Earth's radius ($R/2$), its surface gravity $g'$ is how many times Earth's $g$?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 4,
        tolerance: 0.01,
        unit: "times g",
        explanation: {
          ne: [p("$g' = \\frac{GM}{(R/2)^2} = 4 \\cdot \\frac{GM}{R^2} = 4g$।")],
          en: [p("Since $g \\propto 1/R^2$, halving $R$ multiplies $g$ by $2^2 = 4$.")],
        },
      },
    },
  },
  {
    parentCode: "science-technology-force",
    code: "sci-07-t2-free-fall-weightlessness",
    titleNe: "स्वतन्त्र खसाइ र तौलविहीनता (Free Fall & Weightlessness)",
    titleEn: "Free Fall, Weightlessness & Feather-Coin Experiment",
    prefix: "SEE Science Unit 7: Free Fall & Weightlessness",
    lessonNe: [
      p(
        "कुनै वस्तु गुरुत्वाकर्षण बलको मात्र प्रभावमा (हावाको अवरोध बिना) तल खस्नु नै **स्वतन्त्र खसाइ (Free Fall)** हो। स्वतन्त्र खसाइमा खसिरहेको वस्तु वा कक्षमा घुमिरहेको अन्तरिक्ष यात्रीले प्रतिक्रिया बल ($R = 0$) महसुस नगर्दा **तौलविहीनता (Weightlessness)** हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "**Free fall** occurs when a body moves solely under gravity with zero air drag ($a = g$). Because scale reaction $R = m(g - a)$ vanishes when $a = g$, freely falling bodies and orbiting astronauts experience **weightlessness**.",
      ),
    ],
    noteNe: [
      p(
        "**प्यारासुट:** हावाको प्रतिरोध (Upthrust & air resistance) का कारण विस्तारै तल आउने हुँदा प्यारासुटको झराइ स्वतन्त्र खसाइ *होइन*।",
      ),
    ],
    noteEn: [
      p(
        "**Parachute descent is NOT free fall**—air resistance quickly balances weight so the jumper reaches constant terminal velocity safely.",
      ),
    ],
    exampleNe: [
      p("पृथ्वीमा १ मिटर उचाइबाट हाम फाल्न सुरक्षित हुने तर १० मिटरबाट हाम फाल्दा किन चोट लाग्छ ?"),
      step(
        1,
        "गतिका समीकरण $v^2 = 2gh$ अनुसार भुइँमा पुग्दाको वेग उचाइ बढ्दै जाँदा बढ्छ ($10\\text{ m}$ मा $\\approx 14\\text{ m/s}$)।",
      ),
      step(2, "ठुलो वेग अचानक शून्य हुँदा जमिनले लगाउने आघात बल अत्यधिक भई चोट लाग्छ।"),
    ],
    exampleEn: [
      p("State the two conditions under which weightlessness occurs."),
      step(
        1,
        "During free fall ($a = g$, e.g., a snapped lift cable or an orbiting space station continually falling around Earth).",
      ),
      step(2, "At the centre of Earth or deep outer space where net gravitational pull $g = 0$."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("हावारहित खाली सिसाको नली (Vacuum tube) मा प्वाँख र सिक्का सँगै खसाल्दा कुन पहिले फेदमा पुग्छ ?")],
      en: [
        p(
          "When a feather and a metal coin are dropped together inside an evacuated (vacuum) glass tube, which reaches the bottom first?",
        ),
      ],
      options: [
        opt("a", "सिक्का पहिले पुग्छ", "Coin reaches first"),
        opt("b", "प्वाँख पहिले पुग्छ", "Feather reaches first"),
        opt("c", "दुवै एकैसाथ फेदमा पुग्छन्", "Both reach simultaneously"),
        opt("d", "प्वाँख हावामा तैरिरहन्छ", "Feather stays floating"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "सिक्का पहिले पुग्नु हावाको अवरोधले मात्र हो; निर्वातमा होइन।",
            en: "The coin only leads in air because of drag; in vacuum, $a = g$ for both.",
          },
          b: { ne: "दुवैको प्रवेग बराबर $g$ हुन्छ।", en: "Both share identical acceleration $g$." },
          d: { ne: "निर्वातमा हावाको उध्र्वचाप हुँदैन।", en: "Vacuum has no air to hold the feather." },
        }),
        explanation: {
          ne: [
            p(
              "$g = \\frac{GM}{R^2}$ खस्ने वस्तुको पिण्डमा निर्भर नहुने र निर्वातमा हावाको प्रतिरोध नहुने भएकाले दुवै एकैसाथ खस्छन्।",
            ),
          ],
          en: [
            p("With zero air drag, $g$ is independent of object mass, so coin and feather fall identically."),
          ],
        },
      },
    },
  },

  // ── Unit 8: Pressure ───────────────────────────────────────────────────────
  {
    parentCode: "sci-08-pressure",
    code: "sci-08-t1-pascal-hydraulic-machine",
    titleNe: "पास्कलको नियम र हाइड्रोलिक मेसिन",
    titleEn: "Pascal's Law & Hydraulic Press Calculations",
    prefix: "SEE Science Unit 8: Pascal's Law & Hydraulics",
    lessonNe: [
      p(
        "**पास्कलको नियम:** बन्द भाँडोमा राखिएको तरलमा कुनै एक भागमा दिइएको चाप घटबढ नभई सबै दिशामा लम्ब रूपले बराबर प्रसारण हुन्छ।",
      ),
      formulaCard(
        "पास्कलको नियम र बल प्रवर्धन सूत्र",
        "P_1 = P_2 \\implies \\frac{F_1}{A_1} = \\frac{F_2}{A_2}, \\qquad F_2 = F_1 \\times \\frac{A_2}{A_1}",
        [
          { symbol: "F₁, A₁", meaning: "सानो पिस्टनको बल र क्षेत्रफल" },
          { symbol: "F₂, A₂", meaning: "ठूलो पिस्टनमा प्राप्त भार र क्षेत्रफल" },
        ],
        "अर्धव्यास दिँदा A = πr² भएकाले क्षेत्रफलको अनुपात (r₂/r₁)² प्रयोग गर्न सकिन्छ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "सानो पिस्टन (A₁)", detail: "सानो बल F₁ लगाइन्छ", tone: "primary" },
            { label: "समान तरल चाप P", detail: "P = F₁ / A₁ सबैतिर बराबर फैलन्छ", tone: "warning" },
            { label: "ठूलो पिस्टन (A₂)", detail: "भार F₂ = P × A₂ (बल गुणक A₂/A₁)", tone: "success" },
          ],
        },
        "हाइड्रोलिक बल प्रवर्धन (Force Multiplication) प्रक्रिया",
        "चाप समान रहने हुनाले क्षेत्रफल जति गुणा ठूलो हुन्छ, बल पनि त्यति नै गुणा बढ्छ।",
      ),
      p(
        "सानो पिस्टन ($A_1$) मा सानो बल $F_1$ लगाउँदा ठुलो पिस्टन ($A_2$) ले **$F_2 = F_1 \\times \\frac{A_2}{A_1}$** ठुलो भार उचाल्छ (हाइड्रोलिक लिफ्ट, ब्रेक, ज्याक)।",
      ),
      quickCheck(
        "हाइड्रोलिक प्रेसमा $A_2 = 10\\,A_1$ भए $50\\text{ N}$ बल लगाउँदा कति भार उचाल्न सकिन्छ ?",
        [
          { id: "a", text: "$5\\text{ N}$" },
          { id: "b", text: "$50\\text{ N}$" },
          { id: "c", text: "$500\\text{ N}$" },
          { id: "d", text: "$5,000\\text{ N}$" },
        ],
        "c",
        "$F_2 = F_1 \\times (A_2/A_1) = 50 \\times 10 = 500\\text{ N}$।",
      ),
    ],
    lessonEn: [
      p(
        "**Pascal's Law:** Pressure applied to any enclosed, incompressible fluid is transmitted equally and undiminished in all directions throughout the fluid:",
      ),
      formulaCard(
        "Pascal's Law & Hydraulic Force Multiplier",
        "P_1 = P_2 \\implies \\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\qquad \\left(\\text{Force gain} = \\frac{A_2}{A_1}\\right)",
        [
          { symbol: "F₁ / A₁", meaning: "Input pressure on small piston" },
          { symbol: "F₂ / A₂", meaning: "Equal pressure lifting heavy load on large piston" },
        ],
        "Area A₁ and A₂ just need identical units (both cm² or both m²).",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Small Piston (A₁)", detail: "Apply modest force F₁", tone: "primary" },
            { label: "Enclosed Liquid", detail: "Equal pressure P = F₁/A₁ transmitted", tone: "warning" },
            { label: "Large Piston (A₂)", detail: "Delivers large force F₂ = P × A₂", tone: "success" },
          ],
        },
        "Hydraulic Force Multiplication Flow",
        "Multiplying piston area by k multiplies output lifting force by k.",
      ),
      p(
        "Small area $A_1$ with modest effort $F_1$ lifts heavy load $F_2$ on large piston $A_2$—powering hydraulic car lifts, hydraulic brakes, and presses.",
      ),
      quickCheck(
        "In a hydraulic press with $A_2 = 10\\,A_1$, an input effort of $50\\text{ N}$ lifts what maximum load?",
        [
          { id: "a", text: "$5\\text{ N}$" },
          { id: "b", text: "$50\\text{ N}$" },
          { id: "c", text: "$500\\text{ N}$" },
          { id: "d", text: "$5,000\\text{ N}$" },
        ],
        "c",
        "Force multiplies by area ratio $A_2/A_1 = 10$, giving $50 \\times 10 = 500\\text{ N}$.",
      ),
    ],
    noteNe: [
      p(
        "हिसाब गर्दा दुवै क्षेत्रफल $A_1$ र $A_2$ एउटै एकाइ (दुवै $\\text{cm}^2$ वा दुवै $\\text{m}^2$) मा राख्नुहोस्; अर्धव्यास दिइए $A = \\pi r^2$ भएकाले $\\frac{F_1}{r_1^2} = \\frac{F_2}{r_2^2}$ सिधै मिल्छ।",
      ),
    ],
    noteEn: [
      p(
        "As long as $A_1$ and $A_2$ share identical units (both $\\text{cm}^2$ or both $\\text{m}^2$), the area ratio cancels cleanly without converting to $\\text{m}^2$.",
      ),
    ],
    exampleNe: [
      p(
        "हाइड्रोलिक प्रेसको सानो पिस्टन ($A_1 = 20\\text{ cm}^2$) मा $100\\text{ N}$ बल लगाउँदा ठुलो पिस्टन ($A_2 = 100\\text{ cm}^2$) ले कति भार उचाल्छ ?",
      ),
      step(1, "$\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\implies \\frac{100}{20} = \\frac{F_2}{100}$।"),
      step(2, "$F_2 = 5 \\times 100 = 500\\text{ N}$।"),
    ],
    exampleEn: [
      p(
        "In a hydraulic lift, $A_1 = 15\\text{ cm}^2$ and $A_2 = 300\\text{ cm}^2$. What force $F_1$ lifts a $12,000\\text{ N}$ car?",
      ),
      step(1, "$\\frac{F_1}{15} = \\frac{12000}{300} = 40$."),
      step(2, "$F_1 = 15 \\times 40 = 600\\text{ N}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "हाइड्रोलिक मेसिनमा $A_1 = 10\\text{ cm}^2$ र $A_2 = 250\\text{ cm}^2$ छ। सानो पिस्टनमा $40\\text{ N}$ बल लगाउँदा ठुलो पिस्टनमा कति न्युटन ($\\text{N}$) भार उठ्छ ?",
        ),
      ],
      en: [
        p(
          "A hydraulic press has piston areas $A_1 = 10\\text{ cm}^2$ and $A_2 = 250\\text{ cm}^2$. How much load $F_2$ (in $\\text{N}$) is lifted when $F_1 = 40\\text{ N}$?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 1000,
        tolerance: 1,
        unit: "N",
        explanation: {
          ne: [p("$F_2 = 40 \\times \\frac{250}{10} = 1000\\text{ N}$।")],
          en: [p("$F_2 = 40 \\times (250/10) = 1000\\text{ N}$.")],
        },
      },
    },
  },
  {
    parentCode: "sci-08-pressure",
    code: "sci-08-t2-archimedes-upthrust-floatation",
    titleNe: "आर्किमिडिजको सिद्धान्त र तैरने नियम (Upthrust & Floatation)",
    titleEn: "Archimedes' Principle, Liquid Pressure & Law of Floatation",
    prefix: "SEE Science Unit 8: Archimedes & Floatation",
    lessonNe: [
      p(
        "**तरलको चाप $P = hdg$** गहिराइ ($h$) र तरलको घनत्व ($d$) सँग बढ्छ (यसैले बाँधको फेद बाक्लो बनाइन्छ)। **आर्किमिडिजको सिद्धान्त:** तरलमा डुबाइएको वस्तुमाथि लाग्ने उध्र्वचाप ($U$) वस्तुले विस्थापित गरेको तरलको तौलसँग बराबर हुन्छ:",
      ),
      m("U = V d g = \\text{Weight in air} - \\text{Weight in liquid}"),
      p(
        "**तैरने नियम:** तैरिरहेको वस्तुले आफ्नो कुल तौल बराबरकै तौलको तरल विस्थापित गर्छ ($W_{\\text{object}} = W_{\\text{displaced liquid}}$)।",
      ),
    ],
    lessonEn: [
      p(
        "Hydrostatic pressure obeys $P = hdg$, while **Archimedes' Principle** quantifies the buoyant **upthrust ($U$)** equal to the weight of displaced fluid:",
      ),
      m(
        "U = V_{\\text{submerged}} \\cdot d_{\\text{liquid}} \\cdot g = W_{\\text{air}} - W_{\\text{liquid}}",
      ),
      list([
        "**Sinks:** Object density $> d_{\\text{liquid}}$ (Upthrust $< W$).",
        "**Floats partially:** Object density $< d_{\\text{liquid}}$; submerged fraction $= \\frac{d_{\\text{object}}}{d_{\\text{liquid}}}$ (e.g., iceberg floats with $\\approx 90\\%$ below seawater!).",
      ]),
    ],
    noteNe: [
      p(
        "नुनिलो समुद्रको पानीको घनत्व सफा नदीको पानीभन्दा बढी ($\\approx 1030\\text{ kg/m}^3$) हुने हुँदा समुद्रमा जहाज अलि माथि उठेको (कम डुबेको) हुन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Salty water has higher density than fresh water, so an egg or cargo ship experiences more upthrust for smaller submerged volume in seawater.",
      ),
    ],
    exampleNe: [
      p(
        "हावामा $25\\text{ N}$ र पानीमा $19\\text{ N}$ तौल भएको ढुङ्गामा लागेको उध्र्वचाप र विस्थापित पानीको तौल कति हो ?",
      ),
      step(1, "उध्र्वचाप $U = W_{\\text{air}} - W_{\\text{water}} = 25 - 19 = 6\\text{ N}$।"),
      step(2, "आर्किमिडिजको सिद्धान्तअनुसार विस्थापित पानीको तौल पनि **$6\\text{ N}$** नै हुन्छ।"),
    ],
    exampleEn: [
      p(
        "An iron block weighs $40\\text{ N}$ in air and $35\\text{ N}$ in water. Find the upthrust and block volume ($d_w = 1000\\text{ kg/m}^3, g = 10\\text{ m/s}^2$).",
      ),
      step(1, "$U = 40 - 35 = 5\\text{ N}$."),
      step(2, "$U = V d g \\implies V = \\frac{5}{1000 \\times 10} = 5 \\times 10^{-4}\\text{ m}^3$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "एउटा धातुको डल्लो हावामा $32\\text{ N}$ र पानीमा पूर्ण रूपमा डुबाउँदा $24\\text{ N}$ तौल छ। त्यसमा लागेको उध्र्वचाप (Upthrust, $\\text{N}$ मा) कति हो ?",
        ),
      ],
      en: [
        p(
          "A metal sphere weighs $32\\text{ N}$ in air and $24\\text{ N}$ when completely immersed in water. Calculate the upthrust (in $\\text{N}$).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 8,
        tolerance: 0.05,
        unit: "N",
        explanation: {
          ne: [p("उध्र्वचाप $= 32\\text{ N} - 24\\text{ N} = 8\\text{ N}$।")],
          en: [p("$U = 32 - 24 = 8\\text{ N}$.")],
        },
      },
    },
  },

  // ── Unit 9: Heat ───────────────────────────────────────────────────────────
  {
    parentCode: "sci-09-heat",
    code: "sci-09-t1-anomalous-expansion-water",
    titleNe: "ताप, तापक्रम र पानीको असङ्गत प्रसारण",
    titleEn: "Thermal Energy & Anomalous Expansion of Water",
    prefix: "SEE Science Unit 9: Heat & Anomalous Water",
    lessonNe: [
      p(
        "**ताप (Heat):** पदार्थका अणुहरूको कुल गतिज ऊर्जाको योग (एकाइ: **जुल, J**)। **तापक्रम (Temperature):** औसत गतिज ऊर्जा (एकाइ: **केल्भिन, K**; $\\text{K} = ^\\circ\\text{C} + 273$)।",
      ),
      p(
        "**पानीको असङ्गत प्रसारण (Anomalous Expansion):** प्रायः वस्तु तात्दा फैलिन्छन् र चिसिँदा खुम्चिन्छन्; तर **$0^\\circ\\text{C}$ देखि $4^\\circ\\text{C}$ बिच** पानी तात्दा खुम्चिन्छ र चिसिँदा फैलिन्छ। त्यसैले **$4^\\circ\\text{C}$ मा पानीको घनत्व अधिकतम ($1000\\text{ kg/m}^3$)** र आयतन न्यूनतम हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "**Heat** is total molecular kinetic energy (SI unit: Joule, $\\text{J}$), whereas **Temperature** measures average molecular kinetic energy (SI unit: Kelvin, $\\text{K}$).",
      ),
      p(
        "**Anomalous Expansion of Water ($0^\\circ\\text{C} \\leftrightarrow 4^\\circ\\text{C}$):** When heated from $0^\\circ\\text{C}$ to $4^\\circ\\text{C}$, liquid water **contracts** instead of expanding—giving water **maximum density ($1000\\text{ kg/m}^3$) at $4^\\circ\\text{C}$**. Below $4^\\circ\\text{C}$ it expands again, so ice floats at $0^\\circ\\text{C}$ and seals frozen lakes while $4^\\circ\\text{C}$ liquid remains below for fish.",
      ),
    ],
    noteNe: [
      p(
        "हिमाल/जाडोमा खानेपानीको पाइप फुट्नुको कारण: $4^\\circ\\text{C}$ बाट $0^\\circ\\text{C}$ भई बरफ बन्दा पानीको आयतन करिब ९% बढ्नु हो।",
      ),
    ],
    noteEn: [
      p(
        "Winter water pipes burst because water expands upon cooling from $4^\\circ\\text{C}$ to $0^\\circ\\text{C}$ and freezing into ice.",
      ),
    ],
    exampleNe: [
      p("अत्यन्त चिसो ठाउँमा पोखरीको सतह जमे पनि भित्र माछाहरू कसरी बाँचिरहन्छन् ?"),
      step(
        1,
        "$4^\\circ\\text{C}$ को भारी पानी तल पिँधमा जम्मा हुन्छ र माथिको चिसो पानी ($0^\\circ\\text{C}$) बरफ बन्छ।",
      ),
      step(2, "बरफ तापको कुचालक भएकाले तलको $4^\\circ\\text{C}$ पानी जम्न पाउँदैन र जलचर बाँच्दछन्।"),
    ],
    exampleEn: [
      p(
        "Draw the volume vs temperature behaviour of water from $0^\\circ\\text{C}$ to $10^\\circ\\text{C}$.",
      ),
      step(
        1,
        "$0^\\circ\\text{C} \\to 4^\\circ\\text{C}$: Volume decreases to its minimum at $4^\\circ\\text{C}$ (Density maximum).",
      ),
      step(
        2,
        "$4^\\circ\\text{C} \\to 10^\\circ\\text{C}$: Water behaves normally and expands as temperature rises.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "सफा पानीको घनत्व कति डिग्री सेल्सियस ($^\\circ\\text{C}$) तापक्रममा सबैभन्दा बढी ($1000\\text{ kg/m}^3$) हुन्छ ?",
        ),
      ],
      en: [
        p(
          "At what temperature in $^\\circ\\text{C}$ does pure water attain its maximum density ($1000\\text{ kg/m}^3$)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 4,
        tolerance: 0,
        unit: "°C",
        explanation: {
          ne: [
            p(
              "$0^\\circ\\text{C}$ देखि $4^\\circ\\text{C}$ सम्म खुम्चिने भएकाले $4^\\circ\\text{C}$ मा आयतन न्यूनतम र घनत्व अधिकतम हुन्छ।",
            ),
          ],
          en: [
            p(
              "Water contracts up to $4^\\circ\\text{C}$, reaching minimum volume and maximum density at $4^\\circ\\text{C}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "sci-09-heat",
    code: "sci-09-t2-specific-heat-calorimetry",
    titleNe: "विशिष्ट ताप धारण क्षमता र ताप समीकरण (Q = msΔt)",
    titleEn: "Specific Heat Capacity & Principle of Calorimetry",
    prefix: "SEE Science Unit 9: Specific Heat & Calorimetry",
    lessonNe: [
      p(
        "$1\\text{ kg}$ वस्तुको तापक्रम $1^\\circ\\text{C}$ (वा $1\\text{ K}$) ले बढाउन चाहिने ताप शक्ति नै **विशिष्ट ताप धारण क्षमता ($s$)** हो (एकाइ: $\\text{J/kg}\\cdot^\\circ\\text{C}$)।",
      ),
      formulaCard(
        "ताप समीकरण र क्यालोरिमितिको सिद्धान्त",
        "Q = m s \\Delta t, \\qquad m_1 s_1 \\Delta t_1 = m_2 s_2 \\Delta t_2",
        [
          { symbol: "s (पानी)", meaning: "4200 J/kg·°C (सबैभन्दा उच्चमध्ये एक)" },
          { symbol: "Δt", meaning: "तापक्रम परिवर्तन (|t₂ - t₁|)" },
        ],
        "मिश्रणमा तातो वस्तुले गुमाएको ताप = चिसो वस्तुले पाएको ताप प्रयोग गर्नुहोस्।",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "J/kg·°C",
          bars: [
            { label: "पानी (Water)", value: 4200, tone: "primary" },
            { label: "वनस्पति तेल (Oil)", value: 2100, tone: "success" },
            { label: "फलाम (Iron)", value: 460, tone: "warning" },
            { label: "तामा (Copper)", value: 380, tone: "neutral" },
          ],
        },
        "विशिष्ट ताप धारण क्षमता तुलना (J/kg·°C)",
        "पानीको विशिष्ट ताप उच्च भएकाले यो ढिलो तात्छ र ढिलो सेलाउँछ — रेडिएटरमा उत्तम।",
      ),
      quickCheck(
        "बराबर पिण्ड भएका पानी ($4200$) र तामा ($380$) मा समान घाम लाग्दा कुन छिटो तात्छ ?",
        [
          { id: "a", text: "पानी छिटो तात्छ" },
          { id: "b", text: "तामा छिटो तात्छ" },
          { id: "c", text: "दुवै बराबर गतिमा तात्छन्" },
          { id: "d", text: "ताप नचाहिने भएकाले तामा तात्दैन" },
        ],
        "b",
        "तामाको विशिष्ट ताप क्षमता ($380$) धेरै कम भएकाले थोरै तापमै तापक्रम छिटो बढ्छ।",
      ),
    ],
    lessonEn: [
      p(
        "**Specific Heat Capacity ($s$)** is the heat energy required to raise the temperature of $1\\text{ kg}$ of a substance by $1^\\circ\\text{C}$ ($1\\text{ K}$):",
      ),
      formulaCard(
        "Heat Equation & Principle of Calorimetry",
        "Q = m s \\Delta t, \\qquad \\text{Heat lost} = \\text{Heat gained}",
        [
          { symbol: "s (Water)", meaning: "4200 J/kg·°C (excellent engine coolant)" },
          { symbol: "Δt", meaning: "Positive temperature change" },
        ],
        "Low specific heat capacity means faster heating and cooling per Joule supplied.",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "J/kg·°C",
          bars: [
            { label: "Water", value: 4200, tone: "primary" },
            { label: "Cooking Oil", value: 2100, tone: "success" },
            { label: "Iron", value: 460, tone: "warning" },
            { label: "Copper", value: 380, tone: "neutral" },
          ],
        },
        "Specific Heat Capacity Comparison (J/kg·°C)",
        "Water absorbs nearly 11× more heat per °C than copper, moderating coastal climates.",
      ),
      quickCheck(
        "Equal masses of water ($4200$) and copper ($380$) receive equal heat. Which warms up **faster**?",
        [
          { id: "a", text: "Water" },
          { id: "b", text: "Copper" },
          { id: "c", text: "Both warm at the exact same rate" },
          { id: "d", text: "Neither changes temperature" },
        ],
        "b",
        "Lower specific heat capacity ($380\\text{ J/kg}\\cdot^\\circ\\text{C}$) yields a much larger $\\Delta t = Q/(ms)$.",
      ),
    ],
    noteNe: [
      p("फलाम ($460$) वा तामा ($380$) को विशिष्ट ताप कम हुने भएकाले समान ताप दिँदा धातु पानीभन्दा धेरै छिटो तात्छ।"),
    ],
    noteEn: [
      p(
        "Lower specific heat capacity ($s$) means faster heating and cooling per Joule supplied; higher $s$ (water) means greater thermal inertia.",
      ),
    ],
    exampleNe: [
      p(
        "$2\\text{ kg}$ पानीको तापक्रम $20^\\circ\\text{C}$ बाट $70^\\circ\\text{C}$ पुर्‍याउन कति ताप चाहिन्छ ? ($s = 4200\\text{ J/kg}\\cdot^\\circ\\text{C}$)",
      ),
      step(1, "$\\Delta t = 70 - 20 = 50^\\circ\\text{C}$।"),
      step(2, "$Q = m s \\Delta t = 2 \\times 4200 \\times 50 = 420,000\\text{ J} = 420\\text{ kJ}$।"),
    ],
    exampleEn: [
      p(
        "How much heat is required to warm $500\\text{ g}$ ($0.5\\text{ kg}$) of iron ($s = 460\\text{ J/kg}\\cdot^\\circ\\text{C}$) from $25^\\circ\\text{C}$ to $125^\\circ\\text{C}$?",
      ),
      step(1, "$\\Delta t = 125 - 25 = 100^\\circ\\text{C}$."),
      step(2, "$Q = 0.5 \\times 460 \\times 100 = 23,000\\text{ J}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "$1\\text{ kg}$ पानीको तापक्रम $30^\\circ\\text{C}$ बाट $40^\\circ\\text{C}$ पुर्‍याउन आवश्यक ताप ($Q$, जुलमा) कति हुन्छ ? ($s = 4200\\text{ J/kg}\\cdot^\\circ\\text{C}$)",
        ),
      ],
      en: [
        p(
          "Calculate the heat energy (in Joules) needed to heat $1\\text{ kg}$ of water from $30^\\circ\\text{C}$ to $40^\\circ\\text{C}$ ($s = 4200\\text{ J/kg}\\cdot^\\circ\\text{C}$).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 42000,
        tolerance: 10,
        unit: "J",
        explanation: {
          ne: [p("$Q = 1 \\times 4200 \\times (40 - 30) = 42,000\\text{ J}$।")],
          en: [p("$Q = 1 \\times 4200 \\times 10 = 42,000\\text{ J}$.")],
        },
      },
    },
  },

  // ── Unit 10: Wave & Light ──────────────────────────────────────────────────
  {
    parentCode: "sci-10-wave-light",
    code: "sci-10-t1-refraction-tir-dispersion",
    titleNe: "प्रकाशको आवर्तन, पूर्ण आन्तरिक परावर्तन र वर्ण विक्षेपण",
    titleEn: "Refraction, Total Internal Reflection & Dispersion",
    prefix: "SEE Science Unit 10: Refraction & TIR",
    lessonNe: [
      p(
        "प्रकाश एक पारदर्शक माध्यमबाट अर्कोमा पस्दा गति बदलिई बाङ्गिने प्रक्रिया **आवर्तन (Refraction)** हो: विरल (हावा) $\\to$ सघन (सिसा/पानी) जाँदा अभिलम्ब **नजिक** र सघन $\\to$ विरल जाँदा अभिलम्ब **टाढा** मोडिन्छ।",
      ),
      list([
        "**स्नेलको नियम:** $\\mu = \\frac{\\sin i}{\\sin r} = \\frac{1}{\\sin C}$ (क्रान्तिक कोण $C$: पानीमा $49^\\circ$, सिसामा $42^\\circ$, हीरामा $24^\\circ$)।",
        "**पूर्ण आन्तरिक परावर्तन (TIR):** सघनबाट विरलमा जाँदा आपतन कोण $i > C$ भएमा प्रकाश बाहिर ननिस्की पूर्ण परावर्तन हुन्छ (हीरा टल्कनु, मरीचिका, अप्टिकल फाइबर/इन्डोस्कोपी)।",
        "**वर्ण विक्षेपण:** प्रिज्ममा सेतो प्रकाश ७ रङ (VIBGYOR) मा छुट्छ — बैजनी (Violet) सबैभन्दा बढी मोडिन्छ र रातो (Red) सबैभन्दा कम।",
      ]),
    ],
    lessonEn: [
      p(
        "**Refraction** occurs because light changes speed across optical media: slowing down bends rays **towards** the normal; speeding up bends them **away**.",
      ),
      list([
        "**Snell's Law & Critical Angle ($C$):** $\\mu = \\frac{\\sin i}{\\sin r} = \\frac{1}{\\sin C}$. Critical angles: Glass $\\approx 42^\\circ$, Water $\\approx 49^\\circ$, Diamond $\\approx 24^\\circ$.",
        "**Total Internal Reflection (TIR):** Requires light travelling **denser $\\to$ rarer** with $i > C$. Applications: Optical fibres, medical endoscopy, sparkling diamonds, desert mirage.",
        "**Dispersion:** Prism separates white light into **VIBGYOR** because Violet slows most in glass (greatest deviation) while Red deviates least.",
      ]),
    ],
    noteNe: [
      p("पूर्ण आन्तरिक परावर्तन (TIR) हुनका लागि सधैँ **दुवै सर्त** पूरा हुनुपर्छ: (१) सघनबाट विरल माध्यमतिर, (२) $i > C$।"),
    ],
    noteEn: [
      p(
        "Memorise the two **mandatory conditions for TIR**: (1) ray travels from optically **denser to rarer** medium, and (2) angle of incidence $i$ exceeds critical angle $C$.",
      ),
    ],
    exampleNe: [
      p("अप्टिकल फाइबरमा प्रकाश कसरी नचुहिई हजारौँ किलोमिटर यात्रा गर्छ ?"),
      step(1, "भित्री कोर (Core) को आवर्तनाङ्क बाहिरी क्लेडिङ (Cladding) भन्दा बढी राखिन्छ।"),
      step(2, "भित्र पसेको लेजर प्रकाश बारम्बार **पूर्ण आन्तरिक परावर्तन (TIR)** हुँदै सिग्नल क्षति बिना अगाडि बढ्छ।"),
    ],
    exampleEn: [
      p("Given diamond refractive index $\\mu = 2.42$, verify why diamond has a tiny critical angle."),
      step(1, "$\\sin C = \\frac{1}{2.42} \\approx 0.413 \\implies C \\approx 24.4^\\circ$."),
      step(
        2,
        "Almost any cut facet makes light strike at $i > 24.4^\\circ$, trapping rays in repeated TIR for high brilliance.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("प्रिज्मबाट सेतो प्रकाश पठाउँदा ७ रङमा छुट्ने क्रममा कुन रङको प्रकाश सबैभन्दा बढी मोडिन्छ (Deviate हुन्छ) ?")],
      en: [p("When white light passes through a glass prism, which colour bends (deviates) the most?")],
      options: [
        opt("a", "रातो (Red)", "Red"),
        opt("b", "पहेंलो (Yellow)", "Yellow"),
        opt("c", "हरियो (Green)", "Green"),
        opt("d", "बैजनी (Violet)", "Violet"),
      ],
      answer: {
        type: "mcq",
        correct: "d",
        whyWrong: whyWrong({
          a: {
            ne: "रातो रङको तरङ्ग लम्बाइ सबैभन्दा लामो भएकाले सबैभन्दा कम मोडिन्छ।",
            en: "Red has the longest wavelength in glass and bends the least.",
          },
          b: { ne: "पहेंलो रङ मध्यतिर मोडिन्छ।", en: "Yellow deviates less than violet." },
          c: { ne: "हरियो रङ बैजनीभन्दा कम मोडिन्छ।", en: "Green deviates less than violet." },
        }),
        explanation: {
          ne: [p("बैजनी रङको तरङ्ग लम्बाइ सबैभन्दा छोटो हुने भएकाले सिसामा वेग सबैभन्दा कम भई सबैभन्दा बढी मोडिन्छ।")],
          en: [
            p(
              "Violet has the shortest visible wavelength, travels slowest in glass, and refracts most strongly.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "sci-10-wave-light",
    code: "sci-10-t2-lens-formula-eye-defects",
    titleNe: "लेन्स सूत्र, शक्ति र आँखाका दोष (Myopia & Hypermetropia)",
    titleEn: "Lens Formula, Power & Eye Defects Correction",
    prefix: "SEE Science Unit 10: Lenses & Eye Defects",
    lessonNe: [
      p("कन्भेक्स (उत्तल, अभिसारी, $+f$) र कन्केभ (अवतल, अपसारी, $-f$) लेन्सका मुख्य सूत्र र आँखाका दोष:"),
      m(
        "\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}, \\qquad P\\text{ (Dioptre, D)} = \\frac{1}{f\\text{ (m)}}, \\qquad m = \\frac{v}{u}",
      ),
      table(
        ["आँखाको दोष", "लक्षण र कारण", "उपचार (लेन्स)"],
        [
          [
            "अदूरदृष्टि (Myopia / Short-sighted)",
            "नजिक देखिने तर **टाढा नदेखिने**; नेत्रगोल लामो या फोकल लम्बाइ सानो (अगाडि आकृति बन्ने)",
            "**कन्केभ (Concave, $-D$)** लेन्स",
          ],
          [
            "दूरदृष्टि (Hypermetropia / Long-sighted)",
            "टाढा देखिने तर **नजिक नदेखिने**; नेत्रगोल सानो या फोकल लम्बाइ लामो (रेटिनापछाडि बन्ने)",
            "**कन्भेक्स (Convex, $+D$)** लेन्स",
          ],
        ],
        "आँखाका प्रमुख दृष्टिदोष र सुधार",
      ),
      explorer(
        "lensFormula",
        "कन्भेक्स लेन्स र प्रतिबिम्ब प्रयोगशाला",
        "वस्तु दूरी (u) र फोकस दूरी (f) बदलेर प्रतिबिम्ब कहिले वास्तविक वा आभासी बन्छ हेर्नुहोस्।",
      ),
      quickCheck(
        "फोकल लम्बाइ $25\\text{ cm}$ भएको कन्भेक्स लेन्सको शक्ति (Power) कति डायोप्टर हुन्छ ?",
        [
          { id: "a", text: "$+4\\text{ D}$" },
          { id: "b", text: "$-4\\text{ D}$" },
          { id: "c", text: "$+0.04\\text{ D}$" },
        ],
        "a",
        "$f = 25\\text{ cm} = 0.25\\text{ m}$, त्यसैले $P = \\frac{1}{0.25} = +4\\text{ D}$।",
      ),
    ],
    lessonEn: [
      p(
        "Use the **thin-lens formula** (with real-positive sign convention where convex $f > 0$ and concave $f < 0$) and **lens power $P$ in Dioptres ($\\text{D}$)**:",
      ),
      formulaCard(
        "Thin-Lens Formula & Power",
        "\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}, \\qquad P = \\frac{1}{f\\text{ (in m)}}",
        [
          { symbol: "u, v", meaning: "Object and image distances from optical centre" },
          { symbol: "P", meaning: "Lens power in Dioptres (D)" },
        ],
        "Always convert focal length f into metres before computing Power P.",
      ),
      table(
        ["Eye Defect", "Symptom & Root Cause", "Corrective Spectacle Lens"],
        [
          [
            "Myopia (Near-sightedness)",
            "Distant objects blurred; eyeball too long / lens too strong; image forms **in front of retina**",
            "**Concave lens** ($P < 0$) to diverge rays",
          ],
          [
            "Hypermetropia (Far-sightedness)",
            "Near reading blurred ($<25\\text{ cm}$); eyeball too short / lens weak; image forms **behind retina**",
            "**Convex lens** ($P > 0$) to converge rays",
          ],
        ],
        "SEE Vision Defects Summary",
      ),
      explorer(
        "lensFormula",
        "Convex Lens Ray-Diagram Lab",
        "Move the object inside and outside F to observe real inverted vs. virtual magnified images.",
      ),
      quickCheck(
        "What is the power of a convex lens of focal length $25\\text{ cm}$?",
        [
          { id: "a", text: "$+4\\text{ D}$" },
          { id: "b", text: "$-4\\text{ D}$" },
          { id: "c", text: "$+0.04\\text{ D}$" },
        ],
        "a",
        "$f = 0.25\\text{ m}$ (positive for convex), so $P = 1/0.25 = +4\\text{ D}$.",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "लेन्सको शक्ति **$P = 1/f$** निकाल्दा फोकल लम्बाइ $f$ सधैँ **मिटर (m)** मा बदल्नुहोस् — सेन्टिमिटरमा भए $P = \\frac{100}{f\\text{ (cm)}}$ हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Always convert focal length to **metres** before finding power $P$ (or use $P = 100 / f_{\\text{cm}}$).",
      ),
    ],
    exampleNe: [
      p("एउटा चस्माको शक्ति $+2.5\\text{ D}$ छ। यो कुन लेन्स हो, फोकल लम्बाइ कति छ र कुन आँखाको दोष सुधार्छ ?"),
      step(1, "चिह्न **$+$ (धनात्मक)** भएकाले यो **कन्भेक्स (उत्तल) लेन्स** हो।"),
      step(2, "$f = \\frac{1}{P} = \\frac{1}{2.5} = +0.4\\text{ m} = +40\\text{ cm}$।"),
      step(3, "यसले **दूरदृष्टि (Hypermetropia)** सुधार्छ।"),
    ],
    exampleEn: [
      p("A convex lens has focal length $20\\text{ cm}$. Calculate its power in Dioptres."),
      step(1, "$f = +20\\text{ cm} = +0.20\\text{ m}$."),
      step(2, "$P = \\frac{1}{0.20} = +5\\text{ D}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "यदि एउटा कन्भेक्स (उत्तल) लेन्सको केन्द्रीकरण दूरी (Focal length) $25\\text{ cm}$ छ भने त्यस लेन्सको शक्ति कति डायोप्टर ($\\text{D}$) हुन्छ ?",
        ),
      ],
      en: [
        p("Calculate the power (in Dioptres, $\\text{D}$) of a convex lens of focal length $25\\text{ cm}$."),
      ],
      answer: {
        type: "numeric",
        value: 4,
        tolerance: 0.05,
        unit: "D",
        explanation: {
          ne: [p("$f = 25\\text{ cm} = 0.25\\text{ m} \\implies P = \\frac{1}{0.25} = +4\\text{ D}$।")],
          en: [p("$f = 0.25\\text{ m} \\implies P = 1 / 0.25 = +4\\text{ D}$.")],
        },
      },
    },
  },

  // ── Unit 11: Electricity & Magnetism ───────────────────────────────────────
  {
    parentCode: "sci-11-electricity-magnetism",
    code: "sci-11-t1-ac-dc-motor-generator",
    titleNe: "AC/DC, विद्युत चुम्बकीय प्रेरणा र मोटर / जेनेरेटर",
    titleEn: "AC vs DC, Faraday's Induction & Transformer Law",
    prefix: "SEE Science Unit 11: AC/DC & Transformers",
    lessonNe: [
      p(
        "**DC (Direct Current):** एकै दिशामा बग्ने (ब्याट्री, सौर्य सेल)। **AC (Alternating Current):** निश्चित अन्तरालमा दिशा र परिमाण बदलिरहने (नेपालमा गार्हस्थ्य आपूर्ति: **$220\\text{ V}, 50\\text{ Hz}$** — सेकेन्डमा १०० पटक दिशा बदलिन्छ)।",
      ),
      list([
        "**विद्युत मोटर (Motor):** विद्युत ऊर्जा $\\to$ यान्त्रिक ऊर्जा। **जेनेरेटर/डाइनामो:** यान्त्रिक ऊर्जा $\\to$ विद्युत ऊर्जा (फ्याराडेको विद्युत चुम्बकीय प्रेरणामा आधारित)।",
        "**ट्रान्सफर्मर:** म्युचुअल इन्डक्सनमा आधारित (AC मा मात्र चल्छ)। सूत्र: **$\\frac{V_p}{V_s} = \\frac{N_p}{N_s}$**।",
      ]),
    ],
    lessonEn: [
      p(
        "**DC** flows steadily in one direction (cells/solar panels), while **AC** periodically reverses direction (Nepal domestic mains: **$220\\text{ V}, 50\\text{ Hz}$**).",
      ),
      table(
        ["Device", "Energy / Voltage Conversion", "Operating Principle"],
        [
          ["Electric Motor", "Electrical $\\to$ Mechanical", "Magnetic force on current-carrying coil"],
          ["Generator / Dynamo", "Mechanical $\\to$ Electrical", "Faraday's electromagnetic induction"],
          [
            "Step-Up Transformer ($N_s > N_p$)",
            "Low AC V $\\to$ High AC V",
            "Mutual induction ($V_s / V_p = N_s / N_p$)",
          ],
          [
            "Step-Down Transformer ($N_s < N_p$)",
            "High AC V $\\to$ Low AC V",
            "Mutual induction (Mobile chargers, substations)",
          ],
        ],
        "Electromagnetic Devices Summary",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "ट्रान्सफर्मरले **AC मात्र** बढाउन वा घटाउन सक्छ, DC मा काम गर्दैन — DC मा चुम्बकीय फ्लक्स परिवर्तन हुँदैन।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Transformers work **only on AC** because changing magnetic flux is required for mutual induction across the core.",
      ),
    ],
    exampleNe: [
      p(
        "एक ट्रान्सफर्मरको प्राइमरी क्वाइलमा $400$ फन्का र भोल्टेज $220\\text{ V}$ छ। सेकेन्डरीबाट $11\\text{ V}$ निकाल्न सेकेन्डरी क्वाइलमा कति फन्का राख्नुपर्छ ?",
      ),
      step(1, "$\\frac{V_p}{V_s} = \\frac{N_p}{N_s} \\implies \\frac{220}{11} = \\frac{400}{N_s}$।"),
      step(2, "$20 = \\frac{400}{N_s} \\implies N_s = 20$ फन्का (Step-down transformer)।"),
    ],
    exampleEn: [
      p(
        "A step-up transformer has $N_p = 200$ turns and $N_s = 2000$ turns. If $V_p = 110\\text{ V}$ AC, find $V_s$.",
      ),
      step(1, "$\\frac{V_s}{110} = \\frac{2000}{200} = 10$."),
      step(2, "$V_s = 1100\\text{ V}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "एउटा ट्रान्सफर्मरमा $N_p = 500$ फन्का, $N_s = 100$ फन्का र प्राइमरी भोल्टेज $V_p = 220\\text{ V}$ AC छ भने सेकेन्डरी भोल्टेज ($V_s$, भोल्टमा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A transformer has $N_p = 500$ turns, $N_s = 100$ turns, and input $V_p = 220\\text{ V}$ AC. Find the output voltage $V_s$ (in Volts).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 44,
        tolerance: 0.1,
        unit: "V",
        explanation: {
          ne: [p("$V_s = V_p \\times \\frac{N_s}{N_p} = 220 \\times \\frac{100}{500} = 44\\text{ V}$।")],
          en: [p("$V_s = 220 \\times (100/500) = 44\\text{ V}$.")],
        },
      },
    },
  },
  {
    parentCode: "sci-11-electricity-magnetism",
    code: "sci-11-t2-electric-power-kwh-bill",
    titleNe: "विद्युत सामर्थ्य, ऊर्जा खपत (kWh) र बिजुली बिल गणना",
    titleEn: "Electrical Power Consumption (kWh Units) & Billing",
    prefix: "SEE Science Unit 11: Power & kWh Billing",
    lessonNe: [
      p(
        "कुनै उपकरणले प्रति सेकेन्ड खपत गर्ने विद्युत ऊर्जा नै **सामर्थ्य ($P = V I$)** हो। नेपाल विद्युत प्राधिकरणले बिजुली खपत **युनिट (1 Unit = 1 kWh)** मा नाप्छ:",
      ),
      m("1\\text{ Unit} = 1\\text{ kWh} = 1\\text{ kW} \\times 1\\text{ hr} = 3.6 \\times 10^6\\text{ J}"),
      m(
        "\\text{खपत युनिट} = \\frac{\\text{संख्या} \\times \\text{वाट (W)} \\times \\text{दैनिक घण्टा} \\times \\text{दिन}}{1000}",
      ),
      explorer(
        "ohmsLaw",
        "ओमको नियम र विद्युत परिपथ प्रयोगशाला",
        "भोल्टेज (V) र अवरोध (R) बदलेर करेन्ट (I) र सामर्थ्य (P = VI) कसरी बदलिन्छ हेर्नुहोस्।",
      ),
      quickCheck(
        "यदि $12\\text{ V}$ को ब्याट्रीमा $4\\ \\Omega$ को अवरोध जोडियो भने कति करेन्ट बग्छ ?",
        [
          { id: "a", text: "$3\\text{ A}$" },
          { id: "b", text: "$48\\text{ A}$" },
          { id: "c", text: "$0.33\\text{ A}$" },
        ],
        "a",
        "$I = V/R = 12/4 = 3\\text{ A}$।",
      ),
    ],
    lessonEn: [
      p(
        "**Electrical Power** $P = VI = I^2R = \\frac{V^2}{R}$ is measured in Watts ($\\text{W}$), while domestic electricity meters bill energy in **kilowatt-hours ($\\text{kWh}$ = Units)**:",
      ),
      formulaCard(
        "Electrical Power & Energy Units",
        "P = V I, \\qquad \\text{Units (kWh)} = \\frac{N \\times P_{\\text{(W)}} \\times t_{\\text{(h/day)}} \\times \\text{days}}{1000}",
        [
          { symbol: "1\\text{ Unit}", meaning: "1 kWh = 3.6 × 10⁶ Joules" },
          { symbol: "I = V/R", meaning: "Ohm's law relating voltage, current, and resistance" },
        ],
        "Calculating household electricity bills and safe fuse ratings.",
      ),
      explorer(
        "ohmsLaw",
        "Ohm's Law & Power Lab",
        "Slide Voltage (V) and Resistance (R) to see current and bulb brightness change live.",
      ),
      quickCheck(
        "If a $12\\text{ V}$ battery is connected across a $4\\ \\Omega$ resistor, what current flows?",
        [
          { id: "a", text: "$3\\text{ A}$" },
          { id: "b", text: "$48\\text{ A}$" },
          { id: "c", text: "$0.33\\text{ A}$" },
        ],
        "a",
        "By Ohm's law, $I = V / R = 12 / 4 = 3\\text{ A}$ (and $P = 12 \\times 3 = 36\\text{ W}$).",
      ),
    ],
    noteNe: [
      p(
        "फ्युज वा MCB सधैँ **लाइभ (Phase) तार** सँग **श्रेणीक्रम (Series)** मा जोडिन्छ, र सामान्य बल्बभन्दा उपकरण सुरक्षित राख्न थोरै बढी एम्पियरको फ्युज प्रयोग गरिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Fuses and switches are always connected in **series** on the **live wire** so opening them disconnects dangerous voltage completely.",
      ),
    ],
    exampleNe: [
      p("१०० वाटका ४ ओटा बल्ब दैनिक ५ घण्टाका दरले ३० दिन बाल्दा कति युनिट बिजुली खपत हुन्छ ?"),
      step(
        1,
        "कुल ऊर्जा $= \\frac{4 \\times 100 \\times 5 \\times 30}{1000} = \\frac{60,000}{1000} = 60\\text{ kWh}$ (६० युनिट)।",
      ),
    ],
    exampleEn: [
      p(
        "A $2000\\text{ W}$ electric heater runs $2\\text{ hours/day}$ for $30\\text{ days}$. Calculate units consumed and cost at Rs. $10/\\text{unit}$.",
      ),
      step(1, "$\\text{Units} = \\frac{2000 \\times 2 \\times 30}{1000} = 120\\text{ Units}$."),
      step(2, "$\\text{Cost} = 120 \\times 10 = \\text{Rs. } 1200$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "$1000\\text{ W}$ को पानी तताउने हिटर दैनिक $3$ घण्टाका दरले $30$ दिन चलाउँदा कति युनिट (kWh) बिजुली खपत हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A $1000\\text{ W}$ water heater runs for $3\\text{ hours}$ per day for $30\\text{ days}$. How many Units (kWh) of electricity does it consume?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 90,
        tolerance: 0.1,
        unit: "kWh",
        explanation: {
          ne: [p("$\\text{युनिट} = \\frac{1000 \\times 3 \\times 30}{1000} = 90\\text{ kWh}$।")],
          en: [p("$(1000 \\times 3 \\times 30)/1000 = 90\\text{ kWh}$.")],
        },
      },
    },
  },

  // ── Unit 12: The Universe ──────────────────────────────────────────────────
  {
    parentCode: "sci-12-universe",
    code: "sci-12-t1-big-bang-hubble-law",
    titleNe: "बिग ब्याङ सिद्धान्त, हबलको नियम र विस्तारित ब्रह्माण्ड",
    titleEn: "Big Bang Theory, Red Shift & Hubble's Law",
    prefix: "SEE Science Unit 12: Big Bang & Hubble's Law",
    lessonNe: [
      p(
        "**बिग ब्याङ सिद्धान्त (जर्ज लेमैत्रे / एडविन हबल):** करिब **$13.8$ अर्ब वर्ष पहिले** अत्यन्त सूक्ष्म, असीमित घनत्व र ताप भएको बिन्दुमा भएको महाविस्फोटनबाट ब्रह्माण्डको उत्पत्ति भई आजसम्म निरन्तर फैलिरहेको छ।",
      ),
      m("v = H_0 d \\qquad (\\text{हबलको नियम: टाढाको आकाशगङ्गा अझ छिटो टाढिँदै छ})"),
      p(
        "**प्रमाणहरू:** (१) आकाशगङ्गाको **रातो विस्थापन (Red Shift)**, (२) ब्रह्माण्डीय सूक्ष्मतरङ्ग पृष्ठभूमि विकिरण (**CMB**), (३) हाइड्रोजन र हिलियमको अनुपात।",
      ),
    ],
    lessonEn: [
      p(
        "The **Big Bang Theory** explains that the universe originated $\\approx 13.8\\text{ billion years ago}$ from an infinitely dense singularity and has expanded ever since:",
      ),
      m("v = H_0 d \\qquad (\\text{Hubble's Law})"),
      list([
        "**Red Shift:** Spectral lines from distant galaxies shift toward longer (red) wavelengths, proving galaxies are receding.",
        "**Hubble's Law ($v = H_0 d$):** Recession velocity $v$ is directly proportional to distance $d$ from Earth.",
        "**CMBR:** Faint $2.7\\text{ K}$ Cosmic Microwave Background leftover glow fills all space uniformly.",
      ]),
    ],
    noteNe: [
      p(
        "खगोल विज्ञानको ठुलो दूरी: **१ प्रकाश वर्ष (Light year)** भन्नाले प्रकाशले निर्वातमा १ वर्षमा पार गर्ने दूरी ($9.46 \\times 10^{12}\\text{ km}$) हो — समयको एकाइ *होइन*!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "A **Light Year** measures **distance** ($9.46 \\times 10^{12}\\text{ km}$), NOT time.",
      ),
    ],
    exampleNe: [
      p("ब्रह्माण्डको भविष्य (Open, Flat, Closed universe) मुख्यतया कुन भौतिक राशिमा निर्भर रहन्छ ?"),
      step(
        1,
        "ब्रह्माण्डको औसत घनत्व $\\rho$ र क्रान्तिक घनत्व (Critical density, $\\rho_c$) बिचको तुलनाले भविष्य निर्धारण गर्छ।",
      ),
      step(
        2,
        "$\\rho > \\rho_c \\implies$ गुरुत्वाकर्षणले विस्तार रोकेर पुन: सङ्कुचन (Big Crunch); $\\rho \\le \\rho_c \\implies$ निरन्तर विस्तार।",
      ),
    ],
    exampleEn: [
      p(
        "Two galaxies A and B are at distances $100\\text{ Mpc}$ and $400\\text{ Mpc}$ from Earth. Which recedes faster and by what factor?",
      ),
      step(1, "By Hubble's law $v = H_0 d$, velocity is proportional to distance."),
      step(2, "Galaxy B is $4\\times$ farther, so it recedes **$4\\times$ faster** than Galaxy A."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("टाढाका आकाशगङ्गाहरू पृथ्वीबाट टाढिँदै छन् भनी प्रमाणित गर्ने प्रमुख खगोलीय अवलोकन कुन हो ?")],
      en: [
        p(
          "Which astronomical observation directly demonstrates that distant galaxies are moving away from us?",
        ),
      ],
      options: [
        opt("a", "निलो विस्थापन (Blue shift)", "Blue shift"),
        opt("b", "रातो विस्थापन (Red shift)", "Red shift"),
        opt("c", "सूर्यग्रहण (Solar eclipse)", "Solar eclipse"),
        opt("d", "ज्वारभाटा (Ocean tides)", "Ocean tides"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "नजिक आउँदै गरेका वस्तुमा मात्र Blue shift देखिन्छ।",
            en: "Blue shift indicates an approaching object.",
          },
          c: {
            ne: "ग्रहण चन्द्रमाको छायाले लाग्ने स्थानीय घटना हो।",
            en: "Eclipses are local Sun–Earth–Moon shadows.",
          },
          d: {
            ne: "ज्वारभाटा चन्द्रमा र सूर्यको गुरुत्वाकर्षणले हुन्छ।",
            en: "Tides are gravitational pulls on oceans.",
          },
        }),
        explanation: {
          ne: [
            p(
              "टाढा जाने प्रकाश स्रोतको तरङ्ग लम्बाइ तन्किएर रातो रङतिर सर्नु (Red shift) ब्रह्माण्ड विस्तारको प्रत्यक्ष प्रमाण हो।",
            ),
          ],
          en: [
            p(
              "Light from receding galaxies stretches toward longer red wavelengths (cosmological red shift).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "sci-12-universe",
    code: "sci-12-t2-stellar-evolution-black-hole",
    titleNe: "ताराहरूको जीवनचक्र र ब्ल्याक होल (Stellar Evolution)",
    titleEn: "Life Cycle of Stars: Red Giant, Supernova & Black Hole",
    prefix: "SEE Science Unit 12: Life Cycle of Stars",
    lessonNe: [
      p(
        "नेबुला (हाइड्रोजन/धुलोको बादल) गुरुत्वाकर्षणले खुम्चिएर केन्द्रमा न्युक्लियर फ्युजन ($4\\,^1H \\to \\,^4He + \\text{ऊर्जा}$) सुरु भएपछि तारा जन्मिन्छ। ताराको अन्त्य उसको प्रारम्भिक पिण्डमा निर्भर रहन्छ:",
      ),
      list([
        "**सूर्य जस्ता सानो/मध्यम तारा:** मुख्य अनुक्रम $\\to$ **रातो दानव (Red Giant)** $\\to$ प्लानेटरी नेबुला $\\to$ **सेतो पुड्के (White Dwarf)** $\\to$ कालो पुड्के।",
        "**सूर्यभन्दा धेरै ठुला तारा ($> 8 M_\\odot$):** रातो महादानव (Red Supergiant) $\\to$ **सुपरनोभा विस्फोट (Supernova)** $\\to$ **न्युट्रोन तारा** वा अति भारी पिण्ड भएमा **ब्ल्याक होल (Black Hole)**।",
      ]),
    ],
    lessonEn: [
      p(
        "A star spends most of its life fusing Hydrogen into Helium via **nuclear fusion** inside its core. Its final fate depends strictly on its initial mass:",
      ),
      table(
        ["Initial Star Mass", "Late Giant Phase", "Final Stellar Remnant"],
        [
          [
            "Sun-like star (Average)",
            "Red Giant $\\to$ Planetary Nebula",
            "**White Dwarf** $\\to$ Black Dwarf",
          ],
          [
            "Massive star ($> 8$ Solar masses)",
            "Red Supergiant $\\to$ **Supernova explosion**",
            "**Neutron Star** (or **Black Hole** if core is extremely massive)",
          ],
        ],
        "Fate of Stars by Mass",
      ),
    ],
    noteNe: [
      p(
        "अन्तरिक्ष यात्रीहरू गुरुत्वाकर्षण बल र अपकेन्द्री बलको सन्तुलनमा निरन्तर स्वतन्त्र खसाइमा रहने हुँदा भू–उपग्रहमा तैरिरहन्छन्।",
      ),
    ],
    noteEn: [
      p(
        "Remember: our Sun is an average-mass star and will end as a **White Dwarf**, never as a Supernova or Black Hole.",
      ),
    ],
    exampleNe: [
      p("नेबुलाबाट तारा कसरी बन्दछ र ऊर्जा कहाँबाट आउँछ ?"),
      step(
        1,
        "हाइड्रोजन र हिलियम ग्यासको बादल (Nebula) गुरुत्वाकर्षणले केन्द्रतिर तानिँदा प्रोटोस्टार भई तापक्रम करोडौँ डिग्री पुग्छ।",
      ),
      step(
        2,
        "उच्च ताप र चापमा हाइड्रोजन परमाणुहरू मिलेर हिलियम बन्ने **न्युक्लियर फ्युजन (Nuclear Fusion)** सुरु भएर अपार प्रकाश र ताप निस्कन्छ।",
      ),
    ],
    exampleEn: [
      p("Contrast a Supernova with a Planetary Nebula."),
      step(
        1,
        "Low/medium stars gently shed outer gas layers as a glowing **Planetary Nebula**, leaving a dense White Dwarf core.",
      ),
      step(
        2,
        "Massive stars collapse violently and explode as a **Supernova**, forging heavy elements like gold and iron.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("हाम्रो सूर्य जस्ता मध्यम पिण्ड भएका ताराहरूको जीवनको अन्तिम चम्किलो अवशेष के बन्छ ?")],
      en: [p("What is the final dense stellar remnant formed by an average-mass star like our Sun?")],
      options: [
        opt("a", "सुपरनोभा र ब्ल्याक होल", "Supernova and Black Hole"),
        opt("b", "सेतो पुड्के (White Dwarf)", "White Dwarf"),
        opt("c", "न्युट्रोन तारा (Neutron Star)", "Neutron Star"),
        opt("d", "नेबुला मात्र", "Nebula only"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "ब्ल्याक होल सूर्यभन्दा निकै भारी ताराबाट मात्र बन्छ।",
            en: "Black holes form only from massive stars (> 8 solar masses).",
          },
          c: {
            ne: "न्युट्रोन तारा सुपरनोभापछि भारी ताराबाट बन्छ।",
            en: "Neutron stars also require massive-star supernovae.",
          },
          d: {
            ne: "नेबुला ताराको सुरुवाती वा बाहिरी खोल हो, भित्री अवशेष होइन।",
            en: "Nebula is the gas cloud, not the dense stellar core remnant.",
          },
        }),
        explanation: {
          ne: [p("सूर्य जस्तो तारा रातो दानव र प्लानेटरी नेबुला चरण पार गरी सेतो पुड्के (White Dwarf) मा परिणत हुन्छ।")],
          en: [
            p("Sun-sized stars expand into Red Giants, shed a planetary nebula, and cool as a White Dwarf."),
          ],
        },
      },
    },
  },

  // ── Unit 13: Information & Communication Technology ────────────────────────
  {
    parentCode: "sci-13-ict",
    code: "sci-13-t1-analog-digital-signals",
    titleNe: "एनालग र डिजिटल सिग्नल तथा बाइनरी प्रणाली",
    titleEn: "Analog vs Digital Signals & Modulation",
    prefix: "SEE Science Unit 13: Analog & Digital Signals",
    lessonNe: [
      p("सूचना प्रसारणका लागि दुई प्रकारका सङ्केत (Signals) प्रयोग गरिन्छ:"),
      table(
        ["विशेषता", "एनालग सिग्नल (Analog)", "डिजिटल सिग्नल (Digital)"],
        [
          [
            "तरङ्गको रूप",
            "निरन्तर बदलिरहने साइन तरङ्ग (Continuous)",
            "विच्छिन्न वर्ग तरङ्ग ($0$ र $1$, Discrete bits)",
          ],
          ["हस्तक्षेप (Noise)", "सजिलै बिग्रिने, लामो दूरीमा गुणस्तर घट्ने", "ध्वनि अवरोध प्रतिरोधी, स्पष्ट र सुरक्षित"],
          ["उदाहरण", "पुरानो एनालग रेडियो, टेलिफोन तार, थर्मामिटर", "कम्प्युटर, फाइबर इन्टरनेट, स्मार्ट टिभी, QR कोड"],
        ],
        "एनालग र डिजिटल सिग्नल बिच तुलना",
      ),
    ],
    lessonEn: [
      p(
        "Modern telecommunications rely on converting real-world **analog** measurements into noise-resistant **digital** binary streams ($0$s and $1$s):",
      ),
      table(
        ["Property", "Analog Signal", "Digital Signal"],
        [
          [
            "Waveform",
            "Continuous smooth wave varying with time",
            "Discrete square pulses representing $0$ and $1$ (bits)",
          ],
          [
            "Noise & Storage",
            "Degrades easily with distance/noise",
            "Noise-tolerant, encrypted, lossless copying",
          ],
          [
            "Examples",
            "Human voice, FM radio wave, mercury thermometer",
            "Wi-Fi, optical fibre data, smartphones, digital meters",
          ],
        ],
        "Analog vs Digital Comparison",
      ),
    ],
    noteNe: [
      p(
        "**मोड्युलेसन (Modulation):** कमजोर सूचना तरङ्गलाई टाढा पठाउन उच्च आवृत्तिको वाहक तरङ्ग (Carrier wave) सँग मिलाउने प्रक्रिया हो (**AM** / **FM** / **Modem**)।",
      ),
    ],
    noteEn: [
      p(
        "**ADC & Modem:** A microphone captures analog sound; an **ADC (Analog-to-Digital Converter)** digitises it; a **Modem** modulates/demodulates signals over transmission lines.",
      ),
    ],
    exampleNe: [
      p("इन्टरनेट र मोबाइल नेटवर्कमा एनालगभन्दा डिजिटल सिग्नल किन बढी रुचाइन्छ ?"),
      step(
        1,
        "डिजिटल सिग्नल ($0$ र $1$) मा बाहिरी विद्युतीय हल्ला (Noise) छिरे पनि पुन: सफा रूप (Regenerate) मा फर्काउन सकिन्छ।",
      ),
      step(2, "यसलाई सङ्कुचन (Compress) र गुप्तिकरण (Encrypt) गर्न सजिलो हुने हुँदा सुरक्षित र छिटो प्रसारण हुन्छ।"),
    ],
    exampleEn: [
      p("Define Baseband and Broadband transmission briefly."),
      step(
        1,
        "**Baseband:** Sends a single digital signal at a time over the entire cable bandwidth (e.g., short Ethernet cables).",
      ),
      step(
        2,
        "**Broadband:** Splits bandwidth into multiple frequency channels to carry voice, video, and data simultaneously (e.g., fibre internet).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("केवल दुई असतत मान ($0$ र $1$) को वर्ग तरङ्गमा आधारित सूचना सङ्केत कुन हो ?")],
      en: [
        p(
          "Which type of signal transmits information strictly as discrete square pulses representing $0$ and $1$?",
        ),
      ],
      options: [
        opt("a", "एनालग सिग्नल (Analog signal)", "Analog signal"),
        opt("b", "डिजिटल सिग्नल (Digital signal)", "Digital signal"),
        opt("c", "यान्त्रिक तरङ्ग (Mechanical wave)", "Mechanical wave"),
        opt("d", "अश्रव्य ध्वनि (Infrasonic wave)", "Infrasonic wave"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "एनालग सिग्नल निरन्तर (Continuous) मान लिन्छ।",
            en: "Analog signals vary continuously across infinite values.",
          },
          c: {
            ne: "यान्त्रिक तरङ्ग माध्यममा चल्ने भौतिक तरङ्ग हो।",
            en: "Mechanical waves refer to physical medium vibrations.",
          },
          d: { ne: "यो कम आवृत्तिको ध्वनि हो।", en: "Infrasound is simply low-frequency sound (< 20 Hz)." },
        }),
        explanation: {
          ne: [p("डिजिटल सिग्नलले असतत बाइनरी अंक $0$ (OFF) र $1$ (ON) का रूपमा डेटा बोक्छ।")],
          en: [p("Digital signals encode data using discrete binary states $0$ and $1$.")],
        },
      },
    },
  },
  {
    parentCode: "sci-13-ict",
    code: "sci-13-t2-digital-wellbeing-cyber-ethics",
    titleNe: "सकारात्मक र नकारात्मक डिजिटल प्रभाव तथा साइबर सुरक्षा",
    titleEn: "Digital Media Effects, Cyber Safety & Netiquette",
    prefix: "SEE Science Unit 13: Cyber Safety & ICT",
    lessonNe: [
      p(
        "सूचना प्रविधिको उचित प्रयोगले शिक्षण, अनलाइन बैंकिङ र टेलिमेडिसिन सहज बनाउँछ; तर दुरुपयोगले **साइबर अपराध र डिजिटल लत** निम्त्याउँछ:",
      ),
      list([
        "**डिजिटल सुरक्षा (Cyber Safety):** बलियो पासवर्ड, Two-Factor Authentication (2FA), फिसिङ (Phishing) लिङ्क नखोल्ने, र नेपालको **विद्युतीय कारोबार ऐन, २०६३** पालना।",
        "**डिजिटल कल्याण (Digital Well-being):** अनावश्यक स्क्रिन टाइम घटाउने, सामाजिक सञ्जालमा गलत सूचना (Misinformation) नफैलाउने, र साइबर बुलिङ विरुद्ध सचेत रहने।",
      ]),
    ],
    lessonEn: [
      p("Responsible ICT use balances productivity with **digital well-being** and **cyber security**:"),
      list([
        "**Online Threats:** Phishing links stealing OTP/passwords, malware attachments, identity theft, and cyberbullying.",
        "**Best Practices:** Use strong unique passwords + 2FA, verify news before sharing, limit recreational screen time to protect sleep/eyesight, and respect intellectual property (plagiarism/copyright).",
      ]),
    ],
    noteNe: [
      p(
        "कसैको अनुमति बिना निजी फोटो/भिडियो सार्वजनिक गर्नु, धम्की दिनु वा नक्कली खाता बनाउनु साइबर अपराध भई कानुनी कारबाहीको विषय बन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Good **Netiquette** means respectful communication online, zero harassment, citing digital sources accurately, and protecting personal privacy.",
      ),
    ],
    exampleNe: [
      p("'सन्दिग्ध लिङ्कमा क्लिक गरी रु. ५०,००० पुरस्कार जित्नुहोस्' भन्ने इमेल आएमा के गर्नुहुन्छ ?"),
      step(1, "यो व्यक्तिगत विवरण वा बैंक खाता चोर्ने **फिसिङ (Phishing)** प्रयास हो भनी चिन्ने।"),
      step(2, "लिङ्क नखोली इमेल मेटाउने र कहिल्यै पासवर्ड वा OTP साझा नगर्ने।"),
    ],
    exampleEn: [
      p(
        "Suggest three habits to reduce negative physical and mental effects of excessive screen time in students.",
      ),
      step(
        1,
        "Follow the **20-20-20 rule** (every 20 minutes, look 20 feet away for 20 seconds) to prevent eye strain.",
      ),
      step(
        2,
        "Keep devices off 1 hour before sleep, prioritise outdoor sports, and schedule focused offline study blocks.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नक्कली बैंक वा पुरस्कारको सन्देश पठाई प्रयोगकर्ताको गोप्य पासवर्ड वा OTP चोर्ने साइबर हमला कुन हो ?")],
      en: [
        p(
          "Which cyber attack uses deceptive fake emails or links pretending to be trusted institutions to steal passwords or OTPs?",
        ),
      ],
      options: [
        opt("a", "फिसिङ (Phishing)", "Phishing"),
        opt("b", "मोड्युलेसन (Modulation)", "Modulation"),
        opt("c", "इन्क्रिप्सन (Encryption)", "Encryption"),
        opt("d", "ब्याकअप (Backup)", "Data Backup"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "मोड्युलेसन सिग्नल प्रसारण प्रविधि हो।",
            en: "Modulation is a benign signal transmission method.",
          },
          c: { ne: "इन्क्रिप्सन डेटा सुरक्षित राख्ने विधि हो।", en: "Encryption protects confidential data." },
          d: { ne: "ब्याकअप डेटा जोगाउने सुरक्षा कार्य हो।", en: "Backup preserves data against loss." },
        }),
        explanation: {
          ne: [p("झुटो लोभ वा डर देखाएर नक्कली लिङ्कमार्फत गोप्य जानकारी तान्नु फिसिङ (Phishing) हो।")],
          en: [p("Phishing tricks users with fake links or messages into revealing credentials or OTPs.")],
        },
      },
    },
  },
];

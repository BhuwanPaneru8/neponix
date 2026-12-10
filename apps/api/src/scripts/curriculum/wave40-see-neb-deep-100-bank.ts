import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

const optText = (id: "a" | "b" | "c" | "d", ne: string, en: string) => ({ id, ne, en });

/**
 * Wave 40 SEE Grade 10 STEM & Electives Set 2 Question Bank (40 bilingual MCQs).
 * Distribution: 8 Comp. Maths, 8 Science, 8 Opt. Maths, 8 CS, 4 Account, 4 Economics
 * | 8 Easy, 16 Medium, 16 Hard | exact 10a / 10b / 10c / 10d.
 */
export const WAVE40_SEE_BOARD_SET2_QUESTIONS: BankQuestionSpec[] = [
  // ── Compulsory Mathematics (1–8: a,b,c,d,a,b,c,d) ───────────────────────────────────────
  {
    nodeCode: "compulsory-mathematics-sets",
    title: "Wave 40 SEE Set 2 #1 — Two-set Venn cardinality intersection",
    difficulty: 2,
    marks: 1,
    tags: ["see", "maths", "sets", "venn-diagram"],
    ne: "१२० विद्यार्थीहरूमध्ये ७५ जना फुटबल खेल्छन्, ६० जना भलिबल खेल्छन् र १५ जना दुवै खेल खेल्दैनन् भने दुवै खेल खेल्ने विद्यार्थी कति छन्?",
    en: "Out of 120 students, 75 play Football, 60 play Volleyball, and 15 play neither. How many students play both games?",
    options: [
      optText("a", "३० जना", "30"),
      optText("b", "१५ जना", "15"),
      optText("c", "४५ जना", "45"),
      optText("d", "२० जना", "20"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "१५ त दुवै खेल नखेल्ने बाहिरी समूह $n(\\overline{F \\cup V})$ मात्र हो।",
        en: "15 is the complement $n(\\overline{F \\cup V})$, not the intersection.",
      },
      c: {
        ne: "$75 + 60 - 120 = 15$ वा $60 - 15 = 45$ गलत सूत्र प्रयोग हो।",
        en: "45 mistakenly subtracts only one set or ignores the union size $105$.",
      },
      d: {
        ne: "$n(F \\cup V) = 120 - 15 = 105$ हुँदा $75 + 60 - 105 = 30$ आउँछ, २० होइन।",
        en: "With $n(F \\cup V) = 105$, $75 + 60 - 105 = 30$, not 20.",
      },
    },
    explanation: {
      ne: "$n(F \\cup V) = 120 - 15 = 105$ र $n(F \\cap V) = 75 + 60 - 105 = \\mathbf{30}$ जना हुन्छ।",
      en: "$n(F \\cup V) = 120 - 15 = 105$, so $n(F \\cap V) = 75 + 60 - 105 = \\mathbf{30}$.",
    },
  },
  {
    nodeCode: "compulsory-mathematics-compound-interest",
    title: "Wave 40 SEE Set 2 #2 — Difference between 2-year CI and SI",
    difficulty: 3,
    marks: 1,
    tags: ["see", "maths", "compound-interest"],
    ne: "रु. १०,००० को वार्षिक १०% ब्याजदरमा २ वर्षको चक्रीय ब्याज (CI) र साधारण ब्याज (SI) बीचको फरक कति हुन्छ?",
    en: "Find the difference between annual compound interest (CI) and simple interest (SI) on Rs. 10,000 at 10% p.a. for 2 years.",
    options: [
      optText("a", "रु. १,०००", "Rs. 1,000"),
      optText("b", "रु. १००", "Rs. 100"),
      optText("c", "रु. २,१००", "Rs. 2,100"),
      optText("d", "रु. ५०", "Rs. 50"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "रु. १,००० त पहिलो वर्षको साधारण ब्याज हो, CI र SI बीचको फरक होइन।",
        en: "Rs. 1,000 is the first year's interest itself, not the CI-SI gap.",
      },
      c: {
        ne: "रु. २,१०० कुल २ वर्षको चक्रीय ब्याज हो; फरक निकाल्न SI (रु. २,०००) घटाउनुपर्छ।",
        en: "Rs. 2,100 is the total CI; subtracting SI (Rs. 2,000) gives Rs. 100.",
      },
      d: {
        ne: "$P(R/100)^2 = 10000 \\times 0.01 = 100$ हुन्छ, ५० हुँदैन।",
        en: "$P(R/100)^2 = 10,000 \\times 0.01 = 100$, not 50.",
      },
    },
    explanation: {
      ne: "२ वर्षका लागि $CI - SI = P\\left(\\frac{R}{100}\\right)^2 = 10000 \\times \\frac{100}{10000} = \\mathbf{रु.\\ 100}$।",
      en: "For 2 years, $CI - SI = P(R/100)^2 = 10,000 \\times 0.01 = \\mathbf{Rs.\\ 100}$.",
    },
  },
  {
    nodeCode: "math-03-growth-depreciation",
    title: "Wave 40 SEE Set 2 #3 — Initial value from compound depreciation",
    difficulty: 4,
    marks: 1,
    tags: ["see", "maths", "depreciation"],
    ne: "एउटा मेसिनको मूल्य वार्षिक २०% चक्रीय ह्रासदरले घटेर २ वर्षपछि रु. ६४,००० पुग्यो भने सुरुको खरिद मूल्य कति थियो?",
    en: "A machine's value depreciates at 20% p.a. compound rate to Rs. 64,000 after 2 years. What was its initial purchase price?",
    options: [
      optText("a", "रु. ८०,०००", "Rs. 80,000"),
      optText("b", "रु. ८९,६००", "Rs. 89,600"),
      optText("c", "रु. १,००,०००", "Rs. 1,00,000"),
      optText("d", "रु. ९६,०००", "Rs. 96,000"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "रु. ८०,००० मा २०% ह्रास १ वर्षमा हुँदा ६४,००० हुन्छ, २ वर्षमा होइन।",
        en: "Rs. 80,000 drops to Rs. 64,000 in 1 year, not 2 years.",
      },
      b: {
        ne: "सीधा ४०% जोडेर निकाल्दा चक्रवृद्धि ह्रासको वास्तविक आधार मिल्दैन।",
        en: "Adding flat 40% back onto Rs. 64,000 is invalid for compound depreciation.",
      },
      d: {
        ne: "$P = \\frac{64000}{(1 - 0.2)^2} = \\frac{64000}{0.64} = 1,00,000$ हुन्छ।",
        en: "$P = 64,000 / 0.8^2 = 64,000 / 0.64 = 1,00,000$, not Rs. 96,000.",
      },
    },
    explanation: {
      ne: "$P_T = P(1 - R/100)^T \\implies 64000 = P(0.8)^2 \\implies P = \\frac{64000}{0.64} = \\mathbf{रु.\\ 1,00,000}$।",
      en: "Using $64,000 = P(1 - 0.20)^2 = 0.64P$, initial price $P = \\mathbf{Rs.\\ 1,00,000}$.",
    },
  },
  {
    nodeCode: "math-05-mensuration",
    title: "Wave 40 SEE Set 2 #4 — Total surface area of solid hemisphere",
    difficulty: 3,
    marks: 1,
    tags: ["see", "maths", "mensuration", "hemisphere"],
    ne: "७ से.मि. अर्धव्यास ($r = 7\\text{ cm}$) भएको ठोस अर्धगोला (Solid Hemisphere) को पूरा सतहको क्षेत्रफल (TSA) कति हुन्छ? ($\\pi = 22/7$)",
    en: "Find the total surface area (TSA) of a solid hemisphere of radius $r = 7\\text{ cm}$ ($\\pi = 22/7$).",
    options: [
      optText("a", "$308\\text{ cm}^2$", "$308\\text{ cm}^2$"),
      optText("b", "$154\\text{ cm}^2$", "$154\\text{ cm}^2$"),
      optText("c", "$616\\text{ cm}^2$", "$616\\text{ cm}^2$"),
      optText("d", "$462\\text{ cm}^2$", "$462\\text{ cm}^2$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$308\\text{ cm}^2$ त अर्धगोलाको वक्र सतह ($2\\pi r^2$) मात्र हो, समतल आधार क्षेत्र $\\pi r^2$ छुटेको छ।",
        en: "$2\\pi r^2 = 308\\text{ cm}^2$ is only the curved surface area, missing the circular base.",
      },
      b: {
        ne: "$154\\text{ cm}^2$ केवल वृत्ताकार आधार क्षेत्रफल $\\pi r^2$ मात्र हो।",
        en: "$154\\text{ cm}^2$ is just the flat base area $\\pi r^2$.",
      },
      c: {
        ne: "$616\\text{ cm}^2$ पूरै ठोस गोला ($4\\pi r^2$) को क्षेत्रफल हो।",
        en: "$616\\text{ cm}^2$ is the surface area of a full sphere ($4\\pi r^2$).",
      },
    },
    explanation: {
      ne: "ठोस अर्धगोलाको $TSA = 3\\pi r^2 = 3 \\times \\frac{22}{7} \\times 49 = 3 \\times 154 = \\mathbf{462\\text{ cm}^2}$।",
      en: "Solid hemisphere $\\text{TSA} = 3\\pi r^2 = 3 \\times (22/7) \\times 49 = \\mathbf{462\\text{ cm}^2}$.",
    },
  },
  {
    nodeCode: "math-07-quadratic-equations",
    title: "Wave 40 SEE Set 2 #5 — Equal real roots discriminant condition",
    difficulty: 4,
    marks: 1,
    tags: ["see", "maths", "quadratic", "discriminant"],
    ne: "द्विघात समीकरण $kx^2 - 6x + 3 = 0$ का दुई बराबर वास्तविक मूलहरू (Equal real roots) हुन $k$ को मान कति हुनुपर्छ?",
    en: "For what value of $k$ does the quadratic equation $kx^2 - 6x + 3 = 0$ have two equal real roots?",
    options: [
      optText("a", "$3$", "$3$"),
      optText("b", "$6$", "$6$"),
      optText("c", "$9$", "$9$"),
      optText("d", "$-3$", "$-3$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$k = 6$ मा $\\Delta = 36 - 72 = -36 < 0$ भई वास्तविक मूल नै आउँदैनन्।",
        en: "When $k = 6$, $\\Delta = 36 - 72 < 0$, yielding complex roots.",
      },
      c: {
        ne: "$k = 9$ ले $4kc = 108 > 36$ बनाउँछ।",
        en: "$k = 9$ makes $4kc = 108 > 36$, violating $\\Delta = 0$.",
      },
      d: {
        ne: "$k = -3$ हुँदा $\\Delta = 36 - 4(-3)(3) = 72 > 0$ भई दुई फरक मूल आउँछन्।",
        en: "For $k = -3$, $\\Delta = 72 > 0$, giving two distinct roots.",
      },
    },
    explanation: {
      ne: "बराबर मूलका लागि $\\Delta = b^2 - 4ac = (-6)^2 - 4(k)(3) = 36 - 12k = 0 \\implies k = \\mathbf{3}$।",
      en: "Equal roots require $\\Delta = b^2 - 4ac = 36 - 12k = 0 \\implies k = \\mathbf{3}$.",
    },
  },
  {
    nodeCode: "math-09-indices",
    title: "Wave 40 SEE Set 2 #6 — Exponential sum equation solving",
    difficulty: 3,
    marks: 1,
    tags: ["see", "maths", "indices"],
    ne: "समीकरण $3^{x+1} + 3^{x-1} = 90$ हल गर्दा $x$ को मान कति हुन्छ?",
    en: "Solve the exponential equation $3^{x+1} + 3^{x-1} = 90$ for $x$.",
    options: [
      optText("a", "$2$", "$2$"),
      optText("b", "$3$", "$3$"),
      optText("c", "$4$", "$4$"),
      optText("d", "$1$", "$1$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$x = 2$ राख्दा $3^3 + 3^1 = 27 + 3 = 30 \\neq 90$।",
        en: "Substituting $x = 2$ yields $27 + 3 = 30 \\neq 90$.",
      },
      c: {
        ne: "$x = 4$ राख्दा $3^5 + 3^3 = 243 + 27 = 270 \\neq 90$।",
        en: "Substituting $x = 4$ yields $243 + 27 = 270 \\neq 90$.",
      },
      d: {
        ne: "$x = 1$ राख्दा $9 + 1 = 10 \\neq 90$।",
        en: "Substituting $x = 1$ yields $9 + 1 = 10 \\neq 90$.",
      },
    },
    explanation: {
      ne: "$3^x\\left(3 + \\frac{1}{3}\\right) = 90 \\implies 3^x \\cdot \\frac{10}{3} = 90 \\implies 3^x = 27 = 3^3 \\implies x = \\mathbf{3}$।",
      en: "Factoring $3^x$: $3^x(3 + 1/3) = 90 \\implies 3^x = 27 = 3^3 \\implies x = \\mathbf{3}$.",
    },
  },
  {
    nodeCode: "math-12-circles",
    title: "Wave 40 SEE Set 2 #7 — Opposite angles of cyclic quadrilateral",
    difficulty: 2,
    marks: 1,
    tags: ["see", "maths", "circles", "cyclic-quadrilateral"],
    ne: "एउटा चक्रीय चतुर्भुज (Cyclic Quadrilateral) $ABCD$ मा $\\angle A = 3x + 10^\\circ$ र सम्मुख कोण $\\angle C = 2x + 20^\\circ$ भए $x$ को मान कति हुन्छ?",
    en: "In a cyclic quadrilateral $ABCD$, opposite angles are $\\angle A = 3x + 10^\\circ$ and $\\angle C = 2x + 20^\\circ$. Find $x$.",
    options: [
      optText("a", "$24^\\circ$", "$24^\\circ$"),
      optText("b", "$36^\\circ$", "$36^\\circ$"),
      optText("c", "$30^\\circ$", "$30^\\circ$"),
      optText("d", "$18^\\circ$", "$18^\\circ$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$x = 24^\\circ$ मा योग $150^\\circ$ मात्र हुन्छ, $180^\\circ$ पुग्दैन।",
        en: "$x = 24^\\circ$ sums to $150^\\circ$, not $180^\\circ$.",
      },
      b: {
        ne: "$x = 36^\\circ$ मा योग $210^\\circ > 180^\\circ$ हुन्छ।",
        en: "$x = 36^\\circ$ sums to $210^\\circ > 180^\\circ$.",
      },
      d: {
        ne: "चक्रीय चतुर्भुजका सम्मुख कोण परिपूरक ($180^\\circ$) हुन्छन्, समपूरक ($90^\\circ$) होइनन्।",
        en: "Opposite angles of a cyclic quadrilateral are supplementary ($180^\\circ$), not complementary ($90^\\circ$).",
      },
    },
    explanation: {
      ne: "चक्रीय चतुर्भुजका सम्मुख कोणहरूको योग $180^\\circ$: $(3x+10)+(2x+20)=180 \\implies 5x=150 \\implies x=\\mathbf{30^\\circ}$।",
      en: "Opposite angles sum to $180^\\circ$: $5x + 30^\\circ = 180^\\circ \\implies x = \\mathbf{30^\\circ}$.",
    },
  },
  {
    nodeCode: "math-15-probability",
    title: "Wave 40 SEE Set 2 #8 — Two balls drawn without replacement",
    difficulty: 4,
    marks: 1,
    tags: ["see", "maths", "probability"],
    ne: "एउटा झोलामा ५ राता र ३ नीला बल छन्। नराखीकन (without replacement) क्रमिक रूपमा २ बल झिक्दा दुवै राता पर्ने सम्भाव्यता कति हुन्छ?",
    en: "A bag holds 5 red and 3 blue balls. Two balls are drawn successively without replacement. What is the probability that both are red?",
    options: [
      optText("a", "$\\frac{25}{64}$", "$\\frac{25}{64}$"),
      optText("b", "$\\frac{15}{56}$", "$\\frac{15}{56}$"),
      optText("c", "$\\frac{3}{28}$", "$\\frac{3}{28}$"),
      optText("d", "$\\frac{5}{14}$", "$\\frac{5}{14}$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$\\frac{25}{64}$ बल फिर्ता राखेर (with replacement) झिक्दा मात्र आउने मान हो।",
        en: "$\\frac{25}{64}$ assumes drawing with replacement.",
      },
      b: {
        ne: "$\\frac{15}{56}$ पहिलो रातो र दोस्रो नीलो पर्ने क्रमित सम्भाव्यता हो।",
        en: "$\\frac{15}{56}$ is the probability of Red then Blue.",
      },
      c: {
        ne: "$\\frac{3}{28} = \\frac{3}{8}\\times\\frac{2}{7}$ दुवै बल नीला पर्ने सम्भाव्यता हो।",
        en: "$\\frac{3}{28}$ is the probability that both balls are blue.",
      },
    },
    explanation: {
      ne: "फिर्ता नराख्दा दोस्रो रातो बल ४ र कुल ७ बाँकी रहन्छ: $\\frac{5}{8} \\times \\frac{4}{7} = \\frac{20}{56} = \\mathbf{\\frac{5}{14}}$।",
      en: "Without replacement: $P(R_1 \\cap R_2) = \\frac{5}{8} \\times \\frac{4}{7} = \\frac{20}{56} = \\mathbf{\\frac{5}{14}}$.",
    },
  },

  // ── Science & Technology (9–16: b,c,d,a,c,d,a,b) ───────────────────────────────────────
  {
    nodeCode: "sci-04-heredity",
    title: "Wave 40 SEE Set 2 #9 — Monohybrid test cross phenotypic ratio",
    difficulty: 2,
    marks: 1,
    tags: ["see", "science", "heredity", "mendel"],
    ne: "वर्णसङ्कर अग्लो केराउ ($Tt$) र होचो केराउ ($tt$) बीच प्रजनन (Test Cross) गराउँदा $F_1$ पुस्तामा अग्लो र होचो बोटको फिनोटाइपिक अनुपात कति हुन्छ?",
    en: "In a monohybrid test cross between heterozygous tall ($Tt$) and homozygous dwarf ($tt$) pea plants, what is the $F_1$ phenotypic ratio?",
    options: [
      optText("a", "$3:1$", "$3:1$"),
      optText("b", "$1:1$", "$1:1$"),
      optText("c", "$1:2:1$", "$1:2:1$"),
      optText("d", "$100\\%$ अग्लो", "$100\\%$ Tall"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$3:1$ फिनोटाइपिक अनुपात दुई $Tt \\times Tt$ बीचको $F_2$ पुस्तामा मात्र देखिन्छ।",
        en: "$3:1$ occurs when crossing $Tt \\times Tt$, not $Tt \\times tt$.",
      },
      c: {
        ne: "$1:2:1$ $Tt \\times Tt$ को जीनोटाइपिक अनुपात ($TT:Tt:tt$) हो।",
        en: "$1:2:1$ is the genotypic ratio of $Tt \\times Tt$.",
      },
      d: {
        ne: "$100\\%$ अग्लो त $TT \\times tt$ बाट मात्र बन्छ, $Tt \\times tt$ बाट आधा होचा बन्छन्।",
        en: "$100\\%$ tall occurs only in $TT \\times tt$, whereas $Tt \\times tt$ gives half dwarf.",
      },
    },
    explanation: {
      ne: "$Tt$ ले $T, t$ गामेट र $tt$ ले $t$ गामेट बनाउँदा $50\\%\\ Tt$ (अग्लो) र $50\\%\\ tt$ (होचो) अर्थात् **$\\mathbf{1:1}$** अनुपात बन्छ।",
      en: "Crossing $Tt \\times tt$ yields $50\\%\\ Tt$ (tall) and $50\\%\\ tt$ (dwarf), a **$\\mathbf{1:1}$** test-cross ratio.",
    },
  },
  {
    nodeCode: "sci-05-life-process",
    title: "Wave 40 SEE Set 2 #10 — Human normal blood pressure and sphygmomanometer",
    difficulty: 3,
    marks: 1,
    tags: ["see", "science", "circulatory-system"],
    ne: "स्वस्थ वयस्क मानिसको सामान्य सिस्टोलिक र डायस्टोलिक रक्तचाप कति हुन्छ र यसलाई कुन यन्त्रले नापिन्छ?",
    en: "What is the normal systolic/diastolic blood pressure of a healthy human adult, and which instrument measures it?",
    options: [
      optText("a", "$80/120\\text{ mmHg}$, स्टेथोस्कोप", "$80/120\\text{ mmHg}$, Stethoscope"),
      optText("b", "$140/90\\text{ mmHg}$, थर्मोमिटर", "$140/90\\text{ mmHg}$, Thermometer"),
      optText("c", "$120/80\\text{ mmHg}$, स्फिग्मोम्यानोमिटर", "$120/80\\text{ mmHg}$, Sphygmomanometer"),
      optText("d", "$100/60\\text{ mmHg}$, हाइड्रोमिटर", "$100/60\\text{ mmHg}$, Hydrometer"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "माथिल्लो (सिस्टोलिक) १२० र तल्लो (डायस्टोलिक) ८० हुन्छ; स्टेथोस्कोप त मुटुको आवाज सुन्न मात्र प्रयोग गरिन्छ।",
        en: "Systolic/diastolic is $120/80$, not inverted; a stethoscope only listens to heartbeats.",
      },
      b: {
        ne: "$140/90\\text{ mmHg}$ उच्च रक्तचाप (Hypertension) को स्तर हो।",
        en: "$140/90\\text{ mmHg}$ indicates hypertension, and thermometers measure temperature.",
      },
      d: {
        ne: "हाइड्रोमिटरले तरलको सापेक्ष घनत्व नाप्छ।",
        en: "Hydrometers measure relative density of liquids, not blood pressure.",
      },
    },
    explanation: {
      ne: "सामान्य रक्तचाप **$\\mathbf{120/80\\text{ mmHg}}$** र रक्तचाप नाप्ने यन्त्र **स्फिग्मोम्यानोमिटर (Sphygmomanometer)** हो।",
      en: "Normal arterial blood pressure is **$\\mathbf{120/80\\text{ mmHg}}$**, measured using a **Sphygmomanometer**.",
    },
  },
  {
    nodeCode: "science-technology-force",
    title: "Wave 40 SEE Set 2 #11 — Gravity variation at altitude equal to Earth radius",
    difficulty: 4,
    marks: 1,
    tags: ["see", "science", "gravitation"],
    ne: "यदि पृथ्वीको सतहमा गुरुत्वप्रवेग $g = 9.8\\text{ m/s}^2$ छ भने पृथ्वीको अर्धव्यास बराबर उचाइ ($h = R$) मा गुरुत्वप्रवेग $g'$ कति हुन्छ?",
    en: "If acceleration due to gravity on Earth's surface is $g = 9.8\\text{ m/s}^2$, what is its value at altitude $h = R$ (equal to Earth's radius)?",
    options: [
      optText("a", "$4.9\\text{ m/s}^2$", "$4.9\\text{ m/s}^2$"),
      optText("b", "$9.8\\text{ m/s}^2$", "$9.8\\text{ m/s}^2$"),
      optText("c", "$0\\text{ m/s}^2$", "$0\\text{ m/s}^2$"),
      optText("d", "$2.45\\text{ m/s}^2$", "$2.45\\text{ m/s}^2$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$g'$ दूरीको वर्गको व्युत्क्रमानुपाती हुने हुँदा आधा ($4.9$) होइन, एक–चौथाइ हुन्छ।",
        en: "Since $g' \\propto 1/(R+h)^2$, doubling distance reduces $g$ to one-fourth, not half.",
      },
      b: {
        ne: "उचाइ बढ्दा गुरुत्वप्रवेग घट्छ, स्थिर रहँदैन।",
        en: "Gravity decreases with altitude rather than staying $9.8\\text{ m/s}^2$.",
      },
      c: {
        ne: "गुरुत्वप्रवेग $0$ पृथ्वीको ठीक केन्द्रमा मात्र हुन्छ, $h = R$ उचाइमा होइन।",
        en: "Gravity reaches zero at Earth's center, not at height $h = R$.",
      },
    },
    explanation: {
      ne: "$g' = g\\left(\\frac{R}{R+h}\\right)^2 = 9.8\\left(\\frac{R}{2R}\\right)^2 = \\frac{9.8}{4} = \\mathbf{2.45\\text{ m/s}^2}$।",
      en: "$g' = g\\left(\\frac{R}{R+R}\\right)^2 = \\frac{9.8}{4} = \\mathbf{2.45\\text{ m/s}^2}$.",
    },
  },
  {
    nodeCode: "sci-08-pressure",
    title: "Wave 40 SEE Set 2 #12 — Pascal's Law hydraulic press load calculation",
    difficulty: 3,
    marks: 1,
    tags: ["see", "science", "pressure", "pascal-law"],
    ne: "एउटा हाइड्रोलिक प्रेसमा सानो पिस्टनको क्षेत्रफल $0.02\\text{ m}^2$ र ठूलो पिस्टनको क्षेत्रफल $0.4\\text{ m}^2$ छ। सानो पिस्टनमा $50\\text{ N}$ बल लगाउँदा ठूलो पिस्टनले कति भार उचाल्छ?",
    en: "In a hydraulic press, piston areas are $A_1 = 0.02\\text{ m}^2$ and $A_2 = 0.4\\text{ m}^2$. If $50\\text{ N}$ is applied on $A_1$, what load $F_2$ is lifted on $A_2$?",
    options: [
      optText("a", "$1000\\text{ N}$", "$1000\\text{ N}$"),
      optText("b", "$500\\text{ N}$", "$500\\text{ N}$"),
      optText("c", "$250\\text{ N}$", "$250\\text{ N}$"),
      optText("d", "$2000\\text{ N}$", "$2000\\text{ N}$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "क्षेत्रफल अनुपात $\\frac{0.4}{0.02} = 20$ हो, १० होइन।",
        en: "The area magnification ratio $0.4 / 0.02$ is $20$, not $10$.",
      },
      c: {
        ne: "$50 \\times 5 = 250$ गलत अनुपात गणना हो।",
        en: "250 uses an incorrect area multiplier of 5.",
      },
      d: {
        ne: "$50 \\times 20 = 1000\\text{ N}$ हुन्छ, २००० होइन।",
        en: "$50 \\times 20 = 1000\\text{ N}$, not $2000\\text{ N}$.",
      },
    },
    explanation: {
      ne: "पास्कलको नियम $\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\implies F_2 = 50 \\times \\frac{0.4}{0.02} = 50 \\times 20 = \\mathbf{1000\\text{ N}}$।",
      en: "By Pascal's law, $F_2 = F_1 \\frac{A_2}{A_1} = 50 \\times \\frac{0.4}{0.02} = \\mathbf{1000\\text{ N}}$.",
    },
  },
  {
    nodeCode: "sci-09-heat",
    title: "Wave 40 SEE Set 2 #13 — Specific heat capacity numerical",
    difficulty: 4,
    marks: 1,
    tags: ["see", "science", "heat", "calorimetry"],
    ne: "$100\\text{ g}$ पानीलाई ($c = 4200\\text{ J kg}^{-1}{}^\\circ\\text{C}^{-1}$) $20^\\circ\\text{C}$ बाट $70^\\circ\\text{C}$ सम्म तताउन कति ताप शक्ति चाहिन्छ?",
    en: "How much heat energy is required to warm $100\\text{ g}$ of water ($c = 4200\\text{ J kg}^{-1}{}^\\circ\\text{C}^{-1}$) from $20^\\circ\\text{C}$ to $70^\\circ\\text{C}$?",
    options: [
      optText("a", "$210\\text{ kJ}$", "$210\\text{ kJ}$"),
      optText("b", "$42\\text{ kJ}$", "$42\\text{ kJ}$"),
      optText("c", "$21\\text{ kJ}$", "$21\\text{ kJ}$"),
      optText("d", "$8.4\\text{ kJ}$", "$8.4\\text{ kJ}$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "पिण्ड $100\\text{ g} = 0.1\\text{ kg}$ मा नबदली ग्राममै गुणा गर्दा १० गुणा बढी आउँछ।",
        en: "$210\\text{ kJ}$ results from taking mass as $1\\text{ kg}$ instead of $0.1\\text{ kg}$.",
      },
      b: {
        ne: "तापक्रम अन्तर $\\Delta t = 70 - 20 = 50^\\circ\\text{C}$ हो, $100^\\circ\\text{C}$ होइन।",
        en: "Temperature change $\\Delta t$ is $50^\\circ\\text{C}$, not $100^\\circ\\text{C}$.",
      },
      d: {
        ne: "$8.4\\text{ kJ}$ केवल $\\Delta t = 20^\\circ\\text{C}$ को लागि मात्र हो।",
        en: "$8.4\\text{ kJ}$ corresponds to $\\Delta t = 20^\\circ\\text{C}$ instead of $50^\\circ\\text{C}$.",
      },
    },
    explanation: {
      ne: "$Q = ms\\Delta t = 0.1 \\times 4200 \\times (70 - 20) = 21,000\\text{ J} = \\mathbf{21\\text{ kJ}}$।",
      en: "$Q = ms\\Delta t = 0.1 \\times 4200 \\times 50 = 21,000\\text{ J} = \\mathbf{21\\text{ kJ}}$.",
    },
  },
  {
    nodeCode: "sci-10-wave-light",
    title: "Wave 40 SEE Set 2 #14 — Lens power to focal length and vision defect",
    difficulty: 3,
    marks: 1,
    tags: ["see", "science", "optics", "lens-power"],
    ne: "एउटा चश्माको पावर $+2.5\\text{ D}$ छ भने उक्त लेन्सको प्रकार, फोकस दूरी र यो कुन दृष्टिदोषमा प्रयोग गरिन्छ?",
    en: "A spectacle lens has power $+2.5\\text{ D}$. Identify the lens type, focal length, and the vision defect it corrects.",
    options: [
      optText("a", "कन्केभ लेन्स, $-40\\text{ cm}$, मायोपिया", "Concave lens, $-40\\text{ cm}$, Myopia"),
      optText("b", "कन्भेक्स लेन्स, $+25\\text{ cm}$, मायोपिया", "Convex lens, $+25\\text{ cm}$, Myopia"),
      optText(
        "c",
        "कन्केभ लेन्स, $+40\\text{ cm}$, हाइपरमेट्रोपिया",
        "Concave lens, $+40\\text{ cm}$, Hypermetropia",
      ),
      optText(
        "d",
        "कन्भेक्स लेन्स, $+40\\text{ cm}$, हाइपरमेट्रोपिया",
        "Convex lens, $+40\\text{ cm}$, Hypermetropia",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "कन्केभ लेन्सको पावर ऋणात्मक ($-$) हुन्छ, धनात्मक ($+$) हुँदैन।",
        en: "Concave lenses have negative power and correct myopia.",
      },
      b: {
        ne: "$f = 1/2.5 = 0.4\\text{ m} = 40\\text{ cm}$ हुन्छ र कन्भेक्स लेन्सले दूरदृष्टि (Hypermetropia) सुधार्छ।",
        en: "$1/2.5\\text{ m} = 40\\text{ cm}$, and convex lenses correct hypermetropia, not myopia.",
      },
      c: {
        ne: "कन्केभ लेन्सको फोकस दूरी धनात्मक हुँदैन।",
        en: "Concave lenses never have positive focal length.",
      },
    },
    explanation: {
      ne: "धनात्मक पावर ($+2.5\\text{ D}$) **कन्भेक्स लेन्स** को हो, $f = \\frac{100}{2.5} = \\mathbf{+40\\text{ cm}}$, जसले **हाइपरमेट्रोपिया (दूरदृष्टि दोष)** सच्याउँछ।",
      en: "Positive power indicates a **convex lens** with $f = 1/2.5 = \\mathbf{+40\\text{ cm}}$, correcting **hypermetropia** (long-sightedness).",
    },
  },
  {
    nodeCode: "sci-11-electricity-magnetism",
    title: "Wave 40 SEE Set 2 #15 — Step-down transformer secondary voltage ratio",
    difficulty: 2,
    marks: 1,
    tags: ["see", "science", "electricity", "transformer"],
    ne: "एउटा ट्रान्सफर्मरको प्राथमिक कोइलमा १००० फन्का र द्वितीयक कोइलमा १०० फन्का छन्। यदि $220\\text{ V}$ AC दिइयो भने द्वितीयक भोल्टेज कति प्राप्त हुन्छ?",
    en: "A transformer has $1000$ turns in the primary coil and $100$ turns in the secondary coil. If $220\\text{ V}$ AC is supplied, what is the secondary voltage?",
    options: [
      optText("a", "$22\\text{ V}$ (Step-down)", "$22\\text{ V}$ (Step-down)"),
      optText("b", "$2200\\text{ V}$ (Step-up)", "$2200\\text{ V}$ (Step-up)"),
      optText("c", "$220\\text{ V}$ (Iso-voltage)", "$220\\text{ V}$ (Iso-voltage)"),
      optText("d", "$2.2\\text{ V}$ (Step-down)", "$2.2\\text{ V}$ (Step-down)"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$N_s < N_p$ भएकोले यो स्टेप–डाउन ट्रान्सफर्मर हो, भोल्टेज बढ्दैन बरु घट्छ।",
        en: "Because $N_s < N_p$, this is a step-down transformer, not step-up.",
      },
      c: {
        ne: "दुवै कोइलमा फन्का बराबर हुँदा मात्र भोल्टेज समान रहन्छ।",
        en: "Voltage remains unchanged only when $N_s = N_p$.",
      },
      d: {
        ne: "अनुपात $100/1000 = 1/10$ हुँदा $220/10 = 22\\text{ V}$ आउँछ, $2.2\\text{ V}$ होइन।",
        en: "The ratio is $1/10$, giving $220/10 = 22\\text{ V}$, not $2.2\\text{ V}$.",
      },
    },
    explanation: {
      ne: "$\\frac{V_s}{V_p} = \\frac{N_s}{N_p} \\implies V_s = 220 \\times \\frac{100}{1000} = \\mathbf{22\\text{ V}}$ (Step-down)।",
      en: "From $V_s/V_p = N_s/N_p$, $V_s = 220 \\times (100/1000) = \\mathbf{22\\text{ V}}$ (step-down).",
    },
  },
  {
    nodeCode: "sci-15-chemical-reactions",
    title: "Wave 40 SEE Set 2 #16 — Role of MnO2 catalyst in KClO3 decomposition",
    difficulty: 4,
    marks: 1,
    tags: ["see", "science", "chemistry", "catalyst"],
    ne: "प्रयोगशालामा पोटासियम क्लोरेट ($2\\text{KClO}_3 \\xrightarrow{\\Delta} 2\\text{KCl} + 3\\text{O}_2$) तताउँदा थपिने $\\text{MnO}_2$ को भूमिका के हो?",
    en: "What is the exact role of $\\text{MnO}_2$ added during thermal decomposition of potassium chlorate ($2\\text{KClO}_3 \\to 2\\text{KCl} + 3\\text{O}_2$)?",
    options: [
      optText("a", "ऋणात्मक उत्प्रेरक — प्रतिक्रिया सुस्त बनाउँछ", "Negative catalyst — slows down the reaction"),
      optText(
        "b",
        "धनात्मक उत्प्रेरक — सक्रियण ऊर्जा घटाई छिटो अक्सिजन निकाल्छ",
        "Positive catalyst — lowers activation energy and speeds $\\text{O}_2$ release",
      ),
      optText(
        "c",
        "अभिकारक — $\\text{O}_2$ को मोलार मात्रा दोब्बर बढाउँछ",
        "Reactant — doubles the stoichiometric moles of $\\text{O}_2$",
      ),
      optText(
        "d",
        "अवकारक — पोटासियम क्लोराइडलाई पोटासियम धातुमा बदल्छ",
        "Reducing agent — reduces $\\text{KCl}$ into potassium metal",
      ),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "ऋणात्मक उत्प्रेरक (जस्तै $\\text{H}_2\\text{O}_2$ मा ग्लिसरोल) ले गति घटाउँछ, $\\text{MnO}_2$ ले गति बढाउँछ।",
        en: "Negative catalysts retard reactions, whereas $\\text{MnO}_2$ accelerates decomposition at lower temperature.",
      },
      c: {
        ne: "उत्प्रेरक रासायनिक प्रतिक्रियामा खर्च हुँदैन र स्टोकियोमेट्रिक उत्पाद मात्रा बदल्दैन।",
        en: "A catalyst is regenerated unchanged and does not alter total theoretical $\\text{O}_2$ yield.",
      },
      d: {
        ne: "$\\text{MnO}_2$ ले $\\text{KCl}$ लाई धातुमा अवकरण गर्दैन।",
        en: "$\\text{MnO}_2$ does not reduce $\\text{KCl}$ to elemental potassium.",
      },
    },
    explanation: {
      ne: "म्यान्गनिज डाइअक्साइड ($\\text{MnO}_2$) **धनात्मक उत्प्रेरक (Positive Catalyst)** हो जसले कम तापक्रममै छिटो प्रतिक्रिया गराउँछ।",
      en: "$\\text{MnO}_2$ acts as a **positive catalyst**, lowering the activation barrier so $\\text{KClO}_3$ decomposes rapidly at lower temperature.",
    },
  },

  // ── Optional Mathematics (17–24: c,d,a,b,d,a,b,c) ──────────────────────────────────────
  {
    nodeCode: "optm-01-algebra",
    title: "Wave 40 SEE Set 2 #17 — Factor Theorem polynomial parameter k",
    difficulty: 3,
    marks: 1,
    tags: ["see", "opt-maths", "algebra", "factor-theorem"],
    ne: "यदि $(x - 2)$ बहुपद $P(x) = x^3 - 4x^2 + kx + 6$ को एउटा गुणनखण्ड (Factor) हो भने $k$ को मान कति हुन्छ?",
    en: "If $(x - 2)$ is a factor of the polynomial $P(x) = x^3 - 4x^2 + kx + 6$, find the value of $k$.",
    options: [
      optText("a", "$2$", "$2$"),
      optText("b", "$-1$", "$-1$"),
      optText("c", "$1$", "$1$"),
      optText("d", "$3$", "$3$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$k = 2$ राख्दा $P(2) = 8 - 16 + 4 + 6 = 2 \\neq 0$ हुन्छ।",
        en: "$k = 2$ leaves a remainder of $2 \\neq 0$.",
      },
      b: {
        ne: "$k = -1$ राख्दा $P(2) = 8 - 16 - 2 + 6 = -4 \\neq 0$ हुन्छ।",
        en: "$k = -1$ gives $P(2) = -4 \\neq 0$.",
      },
      d: {
        ne: "$k = 3$ राख्दा $P(2) = 8 - 16 + 6 + 6 = 4 \\neq 0$ हुन्छ।",
        en: "$k = 3$ gives $P(2) = 4 \\neq 0$.",
      },
    },
    explanation: {
      ne: "गुणनखण्ड प्रमेय अनुसार $P(2) = 2^3 - 4(2)^2 + 2k + 6 = 0 \\implies 2k - 2 = 0 \\implies k = \\mathbf{1}$।",
      en: "By the Factor Theorem, $P(2) = 8 - 16 + 2k + 6 = 0 \\implies 2k = 2 \\implies k = \\mathbf{1}$.",
    },
  },
  {
    nodeCode: "optm-02-continuity",
    title: "Wave 40 SEE Set 2 #18 — Removable discontinuity value at x=3",
    difficulty: 4,
    marks: 1,
    tags: ["see", "opt-maths", "continuity", "limits"],
    ne: "यदि $x \\neq 3$ का लागि $f(x) = \\frac{x^2 - 9}{x - 3}$ र $x = 3$ मा $f(x)$ निरन्तर (Continuous) छ भने $f(3)$ को मान कति हुनुपर्छ?",
    en: "Given $f(x) = \\frac{x^2 - 9}{x - 3}$ for $x \\neq 3$, what value of $f(3)$ makes $f$ continuous at $x = 3$?",
    options: [
      optText("a", "$0$", "$0$"),
      optText("b", "$3$", "$3$"),
      optText("c", "$9$", "$9$"),
      optText("d", "$6$", "$6$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$\\frac{0}{0}$ अनिर्धार्य रूप भएकोले गुणनखण्ड नकाटी सीधा ० राख्न मिल्दैन।",
        en: "$0/0$ is indeterminate; direct substitution gives no valid limit of $0$.",
      },
      b: {
        ne: "$x + 3$ मा $x = 3$ राख्दा ३ होइन, ६ आउँछ।",
        en: "Evaluating $(x+3)$ at $x=3$ gives $6$, not $3$.",
      },
      c: {
        ne: "$9 = 3^2$ मात्र हो, सीमा $x + 3 = 6$ हुन्छ।",
        en: "$9$ is only $3^2$, whereas the limit of $(x+3)$ is $6$.",
      },
    },
    explanation: {
      ne: "$f(3) = \\lim_{x \\to 3} \\frac{(x-3)(x+3)}{x-3} = \\lim_{x \\to 3} (x+3) = \\mathbf{6}$।",
      en: "Continuity requires $f(3) = \\lim_{x \\to 3} (x + 3) = \\mathbf{6}$.",
    },
  },
  {
    nodeCode: "optm-03-matrix",
    title: "Wave 40 SEE Set 2 #19 — Singular 2x2 matrix condition",
    difficulty: 2,
    marks: 1,
    tags: ["see", "opt-maths", "matrix", "determinant"],
    ne: "म्याट्रिक्स $A = \\begin{pmatrix} 4 & 3 \\\\ 2 & k \\end{pmatrix}$ सिङ्कुलर (Singular) भए $k$ को मान कति हुन्छ?",
    en: "If matrix $A = \\begin{pmatrix} 4 & 3 \\\\ 2 & k \\end{pmatrix}$ is singular, what is the value of $k$?",
    options: [
      optText("a", "$\\frac{3}{2}$", "$\\frac{3}{2}$"),
      optText("b", "$\\frac{2}{3}$", "$\\frac{2}{3}$"),
      optText("c", "$6$", "$6$"),
      optText("d", "$-\\frac{3}{2}$", "$-\\frac{3}{2}$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$4k - 6 = 0$ हल गर्दा $k = 6/4 = 3/2$ हुन्छ, उल्टो $2/3$ होइन।",
        en: "$4k - 6 = 0$ solves to $3/2$, not its reciprocal $2/3$.",
      },
      c: {
        ne: "$6$ केवल $3 \\times 2$ गुणनफल मात्र हो, ४ ले भाग गर्न छुटेको छ।",
        en: "$6$ forgets to divide by $4$.",
      },
      d: {
        ne: "विकर्ण गुणन घटाउँदा $4k = +6$ आउँछ, ऋणात्मक हुँदैन।",
        en: "Determinant $4k - 6 = 0$ gives positive $+3/2$.",
      },
    },
    explanation: {
      ne: "सिङ्कुलर म्याट्रिक्समा $|A| = 0 \\implies 4k - (3 \\times 2) = 0 \\implies k = \\frac{6}{4} = \\mathbf{\\frac{3}{2}}$।",
      en: "A singular matrix satisfies $|A| = 4k - 6 = 0 \\implies k = \\mathbf{\\frac{3}{2}}$.",
    },
  },
  {
    nodeCode: "optm-04-coordinate-geometry",
    title: "Wave 40 SEE Set 2 #20 — Acute angle between two straight lines",
    difficulty: 3,
    marks: 1,
    tags: ["see", "opt-maths", "coordinate-geometry"],
    ne: "सरल रेखाहरू $x - \\sqrt{3}y + 5 = 0$ र $\\sqrt{3}x - y + 2 = 0$ बीचको न्यून कोण (Acute angle) कति डिग्री हुन्छ?",
    en: "Find the acute angle between the two straight lines $x - \\sqrt{3}y + 5 = 0$ and $\\sqrt{3}x - y + 2 = 0$.",
    options: [
      optText("a", "$60^\\circ$", "$60^\\circ$"),
      optText("b", "$30^\\circ$", "$30^\\circ$"),
      optText("c", "$45^\\circ$", "$45^\\circ$"),
      optText("d", "$90^\\circ$", "$90^\\circ$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "दोस्रो रेखाको X-अक्षसँगको झुकाव $60^\\circ$ हो, दुवै रेखा बीचको कोण होइन।",
        en: "$60^\\circ$ is the inclination of the second line alone, not the angle between them.",
      },
      c: {
        ne: "$\\tan\\theta = 1/\\sqrt{3}$ आउँछ, $1$ ($45^\\circ$) आउँदैन।",
        en: "$\\tan\\theta = 1/\\sqrt{3}$ gives $30^\\circ$, not $45^\\circ$.",
      },
      d: {
        ne: "दुवै रेखाको ढाल गुणनफल $m_1 m_2 = 1 \\neq -1$ भएकोले लम्ब ($90^\\circ$) होइनन्।",
        en: "$m_1 m_2 = (1/\\sqrt{3})(\\sqrt{3}) = 1 \\neq -1$, so they are not perpendicular.",
      },
    },
    explanation: {
      ne: "$m_1 = \\frac{1}{\\sqrt{3}}$ ($30^\\circ$) र $m_2 = \\sqrt{3}$ ($60^\\circ$) हुँदा $\\tan\\theta = \\left|\\frac{\\sqrt{3} - 1/\\sqrt{3}}{1+1}\\right| = \\frac{1}{\\sqrt{3}} \\implies \\theta = \\mathbf{30^\\circ}$।",
      en: "With inclinations $30^\\circ$ and $60^\\circ$ (or via $\\tan\\theta = 1/\\sqrt{3}$), the acute angle is **$\\mathbf{30^\\circ}$**.",
    },
  },
  {
    nodeCode: "optm-05-trigonometry",
    title: "Wave 40 SEE Set 2 #21 — Exact value of sin 75 + sin 15",
    difficulty: 4,
    marks: 1,
    tags: ["see", "opt-maths", "trigonometry", "sum-to-product"],
    ne: "$\\sin 75^\\circ + \\sin 15^\\circ$ को यथार्थ मान (Exact value) कति हुन्छ?",
    en: "What is the exact value of $\\sin 75^\\circ + \\sin 15^\\circ$?",
    options: [
      optText("a", "$\\frac{\\sqrt{2}}{2}$", "$\\frac{\\sqrt{2}}{2}$"),
      optText("b", "$1$", "$1$"),
      optText("c", "$\\frac{\\sqrt{3}}{2}$", "$\\frac{\\sqrt{3}}{2}$"),
      optText("d", "$\\frac{\\sqrt{6}}{2}$", "$\\frac{\\sqrt{6}}{2}$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$\\frac{\\sqrt{2}}{2}$ त $\\sin 75^\\circ - \\sin 15^\\circ$ को मान मात्र हो।",
        en: "$\\sqrt{2}/2$ is $\\sin 75^\\circ - \\sin 15^\\circ$, not their sum.",
      },
      b: {
        ne: "$\\sin 75^\\circ + \\sin 15^\\circ > 0.96 + 0.25 > 1$ हुन्छ।",
        en: "$\\sin 75^\\circ + \\sin 15^\\circ \\approx 1.224 > 1$.",
      },
      c: {
        ne: "$\\cos 30^\\circ$ मात्र $\\frac{\\sqrt{3}}{2}$ हुन्छ, $2\\sin 45^\\circ$ गुणा छुटेको छ।",
        en: "$\\sqrt{3}/2$ omits the $\\sqrt{2}$ factor from $2\\sin 45^\\circ$.",
      },
    },
    explanation: {
      ne: "$\\sin C + \\sin D = 2\\sin\\left(\\frac{C+D}{2}\\right)\\cos\\left(\\frac{C-D}{2}\\right) = 2\\sin 45^\\circ\\cos 30^\\circ = 2 \\cdot \\frac{\\sqrt{2}}{2} \\cdot \\frac{\\sqrt{3}}{2} = \\mathbf{\\frac{\\sqrt{6}}{2}}$।",
      en: "$2\\sin 45^\\circ\\cos 30^\\circ = 2 \\cdot \\frac{\\sqrt{2}}{2} \\cdot \\frac{\\sqrt{3}}{2} = \\mathbf{\\frac{\\sqrt{6}}{2}}$.",
    },
  },
  {
    nodeCode: "optm-06-vectors",
    title: "Wave 40 SEE Set 2 #22 — Orthogonal vectors dot product parameter",
    difficulty: 3,
    marks: 1,
    tags: ["see", "opt-maths", "vectors", "dot-product"],
    ne: "यदि भेक्टरहरू $\\vec{a} = 3\\vec{i} - 4\\vec{j}$ र $\\vec{b} = 4\\vec{i} + m\\vec{j}$ परस्पर लम्ब (Perpendicular) छन् भने $m$ को मान कति हुन्छ?",
    en: "If vectors $\\vec{a} = 3\\vec{i} - 4\\vec{j}$ and $\\vec{b} = 4\\vec{i} + m\\vec{j}$ are perpendicular, find $m$.",
    options: [
      optText("a", "$3$", "$3$"),
      optText("b", "$-3$", "$-3$"),
      optText("c", "$4$", "$4$"),
      optText("d", "$-\\frac{16}{3}$", "$-\\frac{16}{3}$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$m = -3$ राख्दा $\\vec{a}\\cdot\\vec{b} = 12 + 12 = 24 \\neq 0$ हुन्छ।",
        en: "$m = -3$ makes $\\vec{a}\\cdot\\vec{b} = 24 \\neq 0$.",
      },
      c: {
        ne: "$m = 4$ मा डट प्रोडक्ट $12 - 16 = -4 \\neq 0$।",
        en: "$m = 4$ produces $-4 \\neq 0$.",
      },
      d: {
        ne: "यो समानान्तर (Collinear) हुँदाको सर्त $\\frac{3}{4} = \\frac{-4}{m}$ को मान हो, लम्बको होइन।",
        en: "$-16/3$ gives a parallel vector, not an orthogonal one.",
      },
    },
    explanation: {
      ne: "लम्ब भेक्टरका लागि $\\vec{a}\\cdot\\vec{b} = 0 \\implies 3(4) + (-4)(m) = 0 \\implies 4m = 12 \\implies m = \\mathbf{3}$।",
      en: "Perpendicularity requires $\\vec{a}\\cdot\\vec{b} = 12 - 4m = 0 \\implies m = \\mathbf{3}$.",
    },
  },
  {
    nodeCode: "optm-07-transformation",
    title: "Wave 40 SEE Set 2 #23 — Reflection across line y = -x",
    difficulty: 4,
    marks: 1,
    tags: ["see", "opt-maths", "transformation", "reflection"],
    ne: "बिन्दु $P(3, -5)$ लाई रेखा $y = -x$ मा परावर्तन (Reflection) गर्दा प्रतिविम्ब $P'$ को निर्देशाङ्क के हुन्छ?",
    en: "What are the coordinates of image $P'$ when point $P(3, -5)$ is reflected across the line $y = -x$?",
    options: [
      optText("a", "$(-5, 3)$", "$(-5, 3)$"),
      optText("b", "$(5, -3)$", "$(5, -3)$"),
      optText("c", "$(-3, 5)$", "$(-3, 5)$"),
      optText("d", "$(3, 5)$", "$(3, 5)$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$(-5, 3)$ त रेखा $y = +x$ मा परावर्तन गर्दा आउने प्रतिविम्ब $(y, x)$ हो।",
        en: "$(-5, 3)$ is the reflection across $y = +x$, not $y = -x$.",
      },
      c: {
        ne: "$(-3, 5)$ मूल बिन्दु $(0,0)$ मा $180^\\circ$ घुमाउँदा आउने प्रतिविम्ब $(-x, -y)$ हो।",
        en: "$(-3, 5)$ corresponds to $180^\\circ$ rotation about the origin.",
      },
      d: {
        ne: "$(3, 5)$ X-अक्षमा परावर्तन गर्दा आउने प्रतिविम्ब $(x, -y)$ हो।",
        en: "$(3, 5)$ is the reflection across the $x$-axis.",
      },
    },
    explanation: {
      ne: "रेखा $y = -x$ मा परावर्तन नियम $P(x, y) \\to P'(-y, -x)$ अनुसार $(3, -5) \\to \\mathbf{(5, -3)}$ हुन्छ।",
      en: "Reflection in $y = -x$ sends $(x, y) \\to (-y, -x)$, mapping $(3, -5)$ to **$\\mathbf{(5, -3)}$**.",
    },
  },
  {
    nodeCode: "optm-08-statistics",
    title: "Wave 40 SEE Set 2 #24 — Mean deviation from the arithmetic mean",
    difficulty: 5,
    marks: 1,
    tags: ["see", "opt-maths", "statistics", "mean-deviation"],
    ne: "डाटा समूह $\\{4, 6, 8, 10, 12\\}$ को मध्यकबाट औसत विचलन (Mean Deviation from Mean) कति हुन्छ?",
    en: "Find the Mean Deviation from the arithmetic mean for the dataset $\\{4, 6, 8, 10, 12\\}$.",
    options: [
      optText("a", "$2.0$", "$2.0$"),
      optText("b", "$8.0$", "$8.0$"),
      optText("c", "$2.4$", "$2.4$"),
      optText("d", "$12.0$", "$12.0$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "मध्य मान $8$ बाट $|x - 8|$ हरूको योग $12$ लाई $n = 5$ ले भाग गर्दा $2.4$ आउँछ, $2.0$ होइन।",
        en: "$\\sum |x - 8| / 5 = 12/5 = 2.4$, not $2.0$.",
      },
      b: {
        ne: "$8.0$ त डाटाको मध्यक ($\\bar{x}$) मात्र हो, औसत विचलन होइन।",
        en: "$8.0$ is the arithmetic mean itself, not the mean deviation.",
      },
      d: {
        ne: "$12.0$ निरपेक्ष विचलनहरूको कुल योग $\\sum |x - \\bar{x}|$ मात्र हो, $n=5$ ले भाग गर्नुपर्छ।",
        en: "$12.0$ is only the sum of absolute deviations before dividing by $5$.",
      },
    },
    explanation: {
      ne: "मध्यक $\\bar{x} = 8$। विचलनहरू $|4-8|+|6-8|+|8-8|+|10-8|+|12-8| = 4+2+0+2+4 = 12$, त्यसैले $MD = \\frac{12}{5} = \\mathbf{2.4}$।",
      en: "Mean $\\bar{x} = 8$; absolute deviations sum to $4+2+0+2+4 = 12$, so $MD = 12/5 = \\mathbf{2.4}$.",
    },
  },

  // ── Computer Science (25–32: d,a,b,c,b,c,d,a) ───────────────────────────────────────────
  {
    nodeCode: "comp-1-1-networking",
    title: "Wave 40 SEE Set 2 #25 — Star topology central failure point",
    difficulty: 2,
    marks: 1,
    tags: ["see", "computer", "networking", "topology"],
    ne: "कम्प्युटर सञ्जालको कुन टोपोलोजीमा सबै नोडहरू केन्द्रीय हब वा स्विचसँग जोडिन्छन् र हब बिग्रिएमा पूरा सञ्जाल बन्द हुन्छ?",
    en: "In which network topology do all nodes connect to a central Hub/Switch, making that central device a single point of failure?",
    options: [
      optText("a", "बस टोपोलोजी (Bus Topology)", "Bus Topology"),
      optText("b", "रिङ टोपोलोजी (Ring Topology)", "Ring Topology"),
      optText("c", "मेस टोपोलोजी (Mesh Topology)", "Mesh Topology"),
      optText("d", "स्टार टोपोलोजी (Star Topology)", "Star Topology"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "बस टोपोलोजीमा एउटै साझा ब्याकबोन केबल प्रयोग हुन्छ, केन्द्रीय स्विच हुँदैन।",
        en: "Bus topology uses a single shared backbone cable with terminators.",
      },
      b: {
        ne: "रिङ टोपोलोजीमा हरेक कम्प्युटर गोलो घेरामा छिमेकी नोडसँग जोडिन्छ।",
        en: "Ring topology connects each device to two neighbors in a closed loop.",
      },
      c: {
        ne: "मेस टोपोलोजीमा धेरै वैकल्पिक मार्गहरू हुने भएकाले एक उपकरण बिग्रँदा पूरै सञ्जाल रोकिँदैन।",
        en: "Mesh topology has redundant point-to-point links with high fault tolerance.",
      },
    },
    explanation: {
      ne: "**स्टार टोपोलोजी (Star Topology)** मा सबै डिभाइसहरू केन्द्रीय हब/स्विचमार्फत जोडिन्छन्।",
      en: "In **Star Topology**, every workstation connects directly to a central Hub or Switch.",
    },
  },
  {
    nodeCode: "comp-1-2-ict-ethics",
    title: "Wave 40 SEE Set 2 #26 — Digital signature key pair verification",
    difficulty: 3,
    marks: 1,
    tags: ["see", "computer", "ict-ethics", "digital-signature"],
    ne: "डिजिटल हस्ताक्षर (Digital Signature) मा प्रेषकको पहिचान र डेटा परिवर्तन नभएको कुरा प्रमाणित गर्न प्रापकले के प्रयोग गर्छ?",
    en: "In Digital Signature verification under Nepal's Electronic Transactions Act, what does the receiver use to authenticate the sender?",
    options: [
      optText("a", "प्रेषकको पब्लिक की (Sender's Public Key)", "Sender's Public Key"),
      optText("b", "प्रेषकको प्राइभेट की (Sender's Private Key)", "Sender's Private Key"),
      optText("c", "प्रापकको प्राइभेट की (Receiver's Private Key)", "Receiver's Private Key only"),
      optText("d", "केवल सममित (Symmetric) पासवर्ड", "Only a shared symmetric password"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "प्रेषकको प्राइभेट की हस्ताक्षर सिर्जना (Sign) गर्न प्रेषकसँग मात्र गोप्य रहन्छ।",
        en: "The sender's private key stays secret to sign messages, never shared for verification.",
      },
      c: {
        ne: "प्रापकको प्राइभेट की प्रापकले गोप्य सन्देश खोल्न प्रयोग गर्छ, डिजिटल हस्ताक्षर प्रमाणित गर्न होइन।",
        en: "The receiver's private key decrypts confidential payloads rather than verifying signatures.",
      },
      d: {
        ne: "डिजिटल हस्ताक्षर असममित (Asymmetric / Public Key) क्रिप्टोग्राफीमा आधारित हुन्छ।",
        en: "Digital signatures rely on asymmetric key pairs, not symmetric passwords.",
      },
    },
    explanation: {
      ne: "प्रेषकले आफ्नो **Private Key** ले हस्ताक्षर गर्छ र प्रापकले **प्रेषकको Public Key** प्रयोग गरी प्रमाणित (Verify) गर्छ।",
      en: "The sender signs with their Private Key, and anyone verifies integrity using the **Sender's Public Key**.",
    },
  },
  {
    nodeCode: "comp-1-3-security",
    title: "Wave 40 SEE Set 2 #27 — Ransomware vs phishing vs spyware",
    difficulty: 3,
    marks: 1,
    tags: ["see", "computer", "cybersecurity", "malware"],
    ne: "पीडितको कम्प्युटरमा रहेका फाइलहरू इन्क्रिप्ट गरी अनलक गर्न पैसा (फिरौती) माग्ने मालवेयरलाई के भनिन्छ?",
    en: "Which category of malware encrypts a victim's files and demands payment for the decryption key?",
    options: [
      optText("a", "एडवेयर (Adware)", "Adware"),
      optText("b", "र्‍यानसमवेयर (Ransomware)", "Ransomware"),
      optText("c", "फायरवाल (Firewall)", "Firewall"),
      optText("d", "लजिक बम वा कुकी (Cookie)", "HTTP Cookie"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "एडवेयरले अनावश्यक विज्ञापन मात्र देखाउँछ, फाइल इन्क्रिप्ट गरी फिरौती माग्दैन।",
        en: "Adware displays unwanted advertisements rather than locking files for ransom.",
      },
      c: {
        ne: "फायरवाल मालवेयर होइन, सञ्जाल सुरक्षा फिल्टर हो।",
        en: "A firewall is a protective network security boundary, not malware.",
      },
      d: {
        ne: "कुकी ब्राउजरले सेसन जानकारी राख्न प्रयोग गर्ने सानो टेक्स्ट फाइल हो।",
        en: "HTTP cookies store browser session state, not malicious encryption.",
      },
    },
    explanation: {
      ne: "**र्‍यानसमवेयर (Ransomware)** ले प्रयोगकर्ताको डेटा लक/इन्क्रिप्ट गरी डिक्रिप्सन कुञ्जीका लागि फिरौती माग्छ।",
      en: "**Ransomware** locks or encrypts victim files and extorts payment to restore access.",
    },
  },
  {
    nodeCode: "comp-1-6-number-system",
    title: "Wave 40 SEE Set 2 #28 — Hexadecimal 2F conversion to Binary and Decimal",
    difficulty: 4,
    marks: 1,
    tags: ["see", "computer", "number-system", "hexadecimal"],
    ne: "हेक्साडेसिमल सङ्ख्या $(2\\text{F})_{16}$ को समतुल्य बाइनरी र डेसिमल मान कुन हो?",
    en: "What are the binary and decimal equivalents of the hexadecimal number $(2\\text{F})_{16}$?",
    options: [
      optText("a", "$(101110)_2$ र $46_{10}$", "$(101110)_2$ and $46_{10}$"),
      optText("b", "$(110011)_2$ र $51_{10}$", "$(110011)_2$ and $51_{10}$"),
      optText("c", "$(101111)_2$ र $47_{10}$", "$(101111)_2$ and $47_{10}$"),
      optText("d", "$(100111)_2$ र $39_{10}$", "$(100111)_2$ and $39_{10}$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$\\text{F}$ को मान १५ ($1111_2$) हुन्छ, १४ ($1110_2$) होइन।",
        en: "Hex digit `F` represents $15$ ($1111_2$), not $14$.",
      },
      b: {
        ne: "$(110011)_2$ भनेको $(33)_{16}$ हो, $(2\\text{F})_{16}$ होइन।",
        en: "$(110011)_2$ corresponds to $(33)_{16}$.",
      },
      d: {
        ne: "$(100111)_2$ भनेको $(27)_{16}$ मात्र हो।",
        en: "$(100111)_2$ equals $(27)_{16}$, missing the $8$-bit in `F`.",
      },
    },
    explanation: {
      ne: "$2 = 0010_2$ र $\\text{F}(15) = 1111_2$ जोड्दा **$\\mathbf{(101111)_2}$** र डेसिमलमा $2\\times 16 + 15 = \\mathbf{47_{10}}$ हुन्छ।",
      en: "$2_{16} = 0010_2$ and $\\text{F}_{16} = 1111_2$, giving **$\\mathbf{(101111)_2}$** and $2(16)+15 = \\mathbf{47_{10}}$.",
    },
  },
  {
    nodeCode: "comp-2-1-dbms",
    title: "Wave 40 SEE Set 2 #29 — Referential Integrity in relational database",
    difficulty: 3,
    marks: 1,
    tags: ["see", "computer", "dbms", "referential-integrity"],
    ne: "MS Access वा रिलेसनल DBMS मा 'Referential Integrity' को मुख्य उद्देश्य के हो?",
    en: "In MS Access and relational DBMSs, what does enforcing Referential Integrity guarantee?",
    options: [
      optText("a", "सबै टेक्स्ट फिल्ड स्वतः अल्फाबेटिकल क्रममा राख्नु", "Auto-sorting every text field alphabetically"),
      optText(
        "b",
        "चाइल्ड तालिकाको Foreign Key सधैं प्यारेन्ट तालिकाको मान्य Primary Key सँग मिल्ने सुनिश्चित गर्नु",
        "Ensuring every Foreign Key value matches a valid Primary Key in the parent table",
      ),
      optText(
        "c",
        "डेटाबेस पासवर्ड प्रत्येक दिन परिवर्तन गर्नु",
        "Rotating the database password automatically daily",
      ),
      optText("d", "रिपोर्टलाई PDF मा निर्यात गर्नु", "Exporting reports directly into PDF format"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "सर्टिङ (Sorting) ले अभिलेख क्रम मिलाउँछ, तालिकाबीचको सम्बन्ध सुरक्षा होइन।",
        en: "Sorting orders records within queries/views; it does not guard table relationships.",
      },
      c: {
        ne: "पासवर्ड नीति र रिलेसनल इन्टिग्रिटी फरक विषय हुन्।",
        en: "Password rotation is access security, unrelated to key consistency.",
      },
      d: {
        ne: "PDF निर्यात Output/Reporting सुविधा मात्र हो।",
        en: "Exporting PDFs is a reporting task, not a constraint.",
      },
    },
    explanation: {
      ne: "**Referential Integrity** ले अनाथ अभिलेख (Orphan records) र गलत रिफर गरिएका डिलिट/अपडेट रोक्छ।",
      en: "**Referential Integrity** prevents orphan child records and invalid cascading updates/deletions across linked tables.",
    },
  },
  {
    nodeCode: "comp-3-1-qbasic",
    title: "Wave 40 SEE Set 2 #30 — QBASIC FOR...STEP loop dry-run output",
    difficulty: 4,
    marks: 1,
    tags: ["see", "computer", "qbasic", "loops"],
    ne: "निम्न QBASIC कोडको आउटपुट के हुन्छ?\n`S = 0 : FOR I = 2 TO 10 STEP 3 : S = S + I : NEXT I : PRINT S`",
    en: "What is the printed output of the following QBASIC snippet?\n`S = 0 : FOR I = 2 TO 10 STEP 3 : S = S + I : NEXT I : PRINT S`",
    options: [
      optText("a", "`10`", "`10`"),
      optText("b", "`25`", "`25`"),
      optText("c", "`15`", "`15`"),
      optText("d", "`18`", "`18`"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`10` लुपको अन्त्य सीमा मात्र हो, चर `S` को योगफल होइन।",
        en: "`10` is only the loop upper bound; the accumulator `S` sums `2 + 5 + 8`.",
      },
      b: {
        ne: "`I = 11` हुँदा `11 > 10` भई लुप बन्द हुन्छ, त्यसैले ११ जोडिँदैन।",
        en: "`I = 11` exceeds `10` so `11` is never added to `S`.",
      },
      d: {
        ne: "`I` को मान `2, 5, 8` मात्र हुन्छ, त्यसैले `2 + 5 + 8 = 15` आउँछ।",
        en: "Values of `I` are `2, 5, 8`, summing to `15`, not `18`.",
      },
    },
    explanation: {
      ne: "`STEP 3` अनुसार `I` का मान `2`, `5`, र `8` हुन्छन्; योगफल `S = 2 + 5 + 8 =` **`15`** हुन्छ।",
      en: "With `STEP 3`, `I` takes values `2`, `5`, `8` (`11` exits the loop), so `S = 2 + 5 + 8 =` **`15`**.",
    },
  },
  {
    nodeCode: "comp-3-2-modular",
    title: "Wave 40 SEE Set 2 #31 — SUB vs FUNCTION return distinction in QBASIC",
    difficulty: 2,
    marks: 1,
    tags: ["see", "computer", "qbasic", "modular-programming"],
    ne: "QBASIC मोड्युलर प्रोग्रामिङमा `FUNCTION ... END FUNCTION` र `SUB ... END SUB` बीच मुख्य भिन्नता के हो?",
    en: "In QBASIC modular programming, what is the key difference between `FUNCTION ... END FUNCTION` and `SUB ... END SUB`?",
    options: [
      optText(
        "a",
        "`SUB` ले मान फर्काउँछ तर `FUNCTION` ले फर्काउँदैन",
        "`SUB` returns a value by name while `FUNCTION` cannot",
      ),
      optText("b", "`FUNCTION` भित्र लुप लेख्न मिल्दैन", "Loops are forbidden inside `FUNCTION` blocks"),
      optText(
        "c",
        "`FUNCTION` लाई `CALL` स्टेटमेन्टबाट मात्र बोलाउन सकिन्छ",
        "`FUNCTION` can only be invoked using `CALL`",
      ),
      optText(
        "d",
        "`FUNCTION` ले आफ्नो नाममार्फत मान फर्काउँछ भने `SUB` ले `CALL` बाट चल्छ र नाममार्फत मान फर्काउँदैन",
        "`FUNCTION` returns a value via its name, whereas `SUB` is invoked with `CALL` and does not",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "यो भनाइ उल्टो छ: `FUNCTION` ले मान फर्काउँछ, `SUB` ले फर्काउँदैन।",
        en: "This swaps the definitions: `FUNCTION` returns a value via its name, not `SUB`.",
      },
      b: {
        ne: "`FUNCTION` र `SUB` दुवै भित्र लुप र सर्तहरू राख्न सकिन्छ।",
        en: "Both `SUB` and `FUNCTION` support full loops and conditionals.",
      },
      c: {
        ne: "`CALL` स्टेटमेन्ट `SUB` का लागि मात्र हो, `FUNCTION` का लागि होइन।",
        en: "`CALL` invokes a `SUB` procedure, whereas a `FUNCTION` is used inside expressions.",
      },
    },
    explanation: {
      ne: "`FUNCTION` ले प्रोसिजरको नाममा नतिजा राखेर फर्काउँछ, जबकि `SUB` ले `CALL` मार्फत कार्य सम्पन्न गर्छ।",
      en: "A `FUNCTION` returns a value assigned to its own identifier, whereas a `SUB` executes tasks via `CALL` without returning a value.",
    },
  },
  {
    nodeCode: "comp-3-3-file-handling",
    title: "Wave 40 SEE Set 2 #32 — QBASIC APPEND file mode behavior",
    difficulty: 4,
    marks: 1,
    tags: ["see", "computer", "qbasic", "file-handling"],
    ne: 'QBASIC मा `OPEN "marks.txt" FOR APPEND AS #1` आदेश चलाउँदा अवस्थित फाइलमा के प्रभाव पर्छ?',
    en: 'What happens to an existing file when QBASIC executes `OPEN "marks.txt" FOR APPEND AS #1`?',
    options: [
      optText(
        "a",
        "अवस्थित डेटा सुरक्षित रहन्छ र नयाँ रेकर्ड फाइलको अन्त्यमा थपिन्छ",
        "Existing records remain intact and new data is added at the end",
      ),
      optText("b", "पुरानो सबै डेटा मेटिन्छ र नयाँ खाली फाइल बन्छ", "All old records are erased and overwritten"),
      optText(
        "c",
        "फाइल केवल पढ्न (Read-only) को लागि खुल्छ",
        "The file opens in read-only mode so `WRITE` fails",
      ),
      optText("d", "रनटाइममा फाइल पहिले नै रहेको त्रुटि आउँछ", "QBASIC raises a runtime file-already-exists error"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "पुरानो डेटा मेटाएर ओभरराइट गर्ने मोड `OUTPUT` हो, `APPEND` होइन।",
        en: "`OUTPUT` mode truncates/overwrites existing data, whereas `APPEND` preserves it.",
      },
      c: {
        ne: "पढ्नको लागि मात्र `INPUT` मोड प्रयोग हुन्छ।",
        en: "`INPUT` mode is read-only; `APPEND` writes at end-of-file.",
      },
      d: {
        ne: "`APPEND` ले फाइल भए त्यहीँ अन्त्यमा थप्छ र नभए नयाँ फाइल बनाउँछ।",
        en: "`APPEND` opens existing files smoothly and creates one if absent.",
      },
    },
    explanation: {
      ne: "**`APPEND` मोड** ले पुरानो डेटा नहटाई फाइलको अन्त्यमा नयाँ अभिलेख थप्ने सुविधा दिन्छ।",
      en: "**`APPEND` mode** preserves prior records and positions the write pointer at the end of `marks.txt`.",
    },
  },

  // ── Optional Accountancy (33–36: a,b,c,d) ───────────────────────────────────────────────
  {
    nodeCode: "acc-02-filing-indexing",
    title: "Wave 40 SEE Set 2 #33 — Purpose of indexing in numerical filing",
    difficulty: 2,
    marks: 1,
    tags: ["see", "accountancy", "filing", "indexing"],
    ne: "सङ्ख्यात्मक फाइलिङ प्रणाली (Numerical Filing) मा अनुक्रमणिका (Indexing) को मुख्य उपयोगिता के हो?",
    en: "What is the primary purpose of Indexing alongside Numerical Filing in office management?",
    options: [
      optText(
        "a",
        "आवश्यक फाइलको सङ्ख्या र स्थान छिटो पत्ता लगाउन मार्गदर्शक (Key) को काम गर्नु",
        "Acting as a quick locator key to find a file's number and storage position",
      ),
      optText("b", "सम्पत्तिमा ह्रासकट्टी दर गणना गर्नु", "Calculating depreciation charges on office machinery"),
      optText("c", "व्यापारिक नाफा–नोक्सान खाता सन्तुलन गर्नु", "Balancing the Profit and Loss Account"),
      optText("d", "बैंक चल्ती खाताबाट चेक भुक्तानी गर्नु", "Clearing bank checks from current accounts"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "ह्रासकट्टी लेखाङ्कन प्रक्रिया हो, कार्यालय फाइलिङ अनुक्रमणिका होइन।",
        en: "Depreciation is an accounting adjustment, unrelated to filing indexing.",
      },
      c: {
        ne: "अनुक्रमणिकाले कागजात खोज्न सघाउँछ, वित्तीय खाता सन्तुलन गर्दैन।",
        en: "Indexing helps retrieve records quickly rather than balancing final accounts.",
      },
      d: {
        ne: "चेक भुक्तानी बैंकिङ कार्य हो।",
        en: "Check clearing is a banking function.",
      },
    },
    explanation: {
      ne: "**Indexing** ले फाइल नं., नाम वा विषय अनुसार आवश्यक कागजात सेकेन्डमै खोज्न निर्देशिकाको काम गर्छ।",
      en: "**Indexing** serves as a directory/guide to locate any numbered folder quickly in numerical filing.",
    },
  },
  {
    nodeCode: "acc-05-business-accounting",
    title: "Wave 40 SEE Set 2 #34 — Golden rule of Nominal Accounts",
    difficulty: 3,
    marks: 1,
    tags: ["see", "accountancy", "golden-rules", "nominal-account"],
    ne: "दोहोरो लेखा प्रणालीमा नाममात्र खाता (Nominal Account) को सही सुनौलो नियम कुन हो?",
    en: "Which statement states the Golden Rule of Debit and Credit for Nominal Accounts?",
    options: [
      optText("a", "प्राप्त गर्नेलाई डेबिट, दिनेलाई क्रेडिट", "Debit the receiver, Credit the giver"),
      optText(
        "b",
        "सबै खर्च र नोक्सानीलाई डेबिट, सबै आम्दानी र नाफालाई क्रेडिट",
        "Debit all expenses and losses, Credit all incomes and gains",
      ),
      optText("c", "जे भित्र आउँछ डेबिट, जे बाहिर जान्छ क्रेडिट", "Debit what comes in, Credit what goes out"),
      optText("d", "सबै दायित्वलाई डेबिट, सबै सम्पत्तिलाई क्रेडिट", "Debit all liabilities, Credit all assets"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "यो व्यक्तिगत खाता (Personal Account) को नियम हो।",
        en: "That is the rule for Personal Accounts.",
      },
      c: {
        ne: "यो वास्तविक खाता (Real Account) को नियम हो।",
        en: "That is the rule for Real Accounts (assets).",
      },
      d: {
        ne: "सम्पत्ति डेबिट र दायित्व क्रेडिट शेष (Credit balance) राख्ने वस्तुहरू हुन्, उल्टो होइन।",
        en: "Assets normally carry debit balances and liabilities carry credit balances.",
      },
    },
    explanation: {
      ne: "नाममात्र खाता (Nominal Account) का लागि **खर्च/नोक्सानी डेबिट र आम्दानी/नाफा क्रेडिट** नियम लागु हुन्छ।",
      en: "For **Nominal Accounts**, the rule is **Debit all expenses & losses; Credit all incomes & gains**.",
    },
  },
  {
    nodeCode: "acc-07-accounting-errors",
    title: "Wave 40 SEE Set 2 #35 — Complete omission effect on Trial Balance",
    difficulty: 3,
    marks: 1,
    tags: ["see", "accountancy", "trial-balance", "errors"],
    ne: "सीतालाई रु. ५,००० को उधारो बिक्री गरेको कारोबार बिक्री पुस्तिका (Sales Book) मा पूर्ण रूपले लेख्न छुटेमा सन्तुलन परीक्षण (Trial Balance) मा के असर पर्छ?",
    en: "Credit sales of Rs. 5,000 to Sita were completely omitted from the books of original entry. How does this affect Trial Balance totals?",
    options: [
      optText("a", "क्रेडिट पक्ष रु. ५,००० ले कम देखिन्छ", "Credit side falls short by Rs. 5,000"),
      optText("b", "डेबिट पक्ष रु. ५,००० ले बढी देखिन्छ", "Debit side exceeds by Rs. 5,000"),
      optText(
        "c",
        "यो पूर्ण लोप त्रुटि (Error of Complete Omission) भएकाले सन्तुलन परीक्षण बराबर नै देखिन्छ",
        "Trial Balance still agrees because it is an Error of Complete Omission",
      ),
      optText("d", "क्रेडिट पक्ष रु. १०,००० ले फरक पर्छ", "Credit side differs by Rs. 10,000"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "केवल एकातिर (आंशिक लोप) छुटेमा मात्र एक पक्ष फरक पर्छ; दुवै पक्ष छुटेकाले समान रहन्छ।",
        en: "One-sided shortfall happens only in partial omission, not complete omission.",
      },
      b: {
        ne: "डेबिट र क्रेडिट दुवै खातामा प्रविष्टि नभएकोले डेबिट बढी हुँदैन।",
        en: "Neither Sita's account nor Sales received a posting, so debit cannot exceed.",
      },
      d: {
        ne: "दुवै पक्षमा रु. ५,००० छुटेको हुनाले कुल योगफल अझै मिल्छ।",
        en: "Omitting equal debit and credit keeps the two columns equal.",
      },
    },
    explanation: {
      ne: "**पूर्ण लोप त्रुटि (Error of Complete Omission)** ले डेबिट र क्रेडिट दुवै पक्ष नचढाउने हुँदा Trial Balance मिल्छ तर त्रुटि लुक्छ।",
      en: "An **Error of Complete Omission** skips both debit and credit, so Trial Balance totals still agree despite the missing entry.",
    },
  },
  {
    nodeCode: "acc-11-expenditure-accounting",
    title: "Wave 40 SEE Set 2 #36 — Journal entry for clearing government advance (Peshki Pharchyaut)",
    difficulty: 4,
    marks: 1,
    tags: ["see", "accountancy", "government-accounting", "advance-clearance"],
    ne: "नेपालको सरकारी लेखा प्रणालीमा कर्मचारीले लिएको रु. २५,००० पेश्की (Advance) मध्ये रु. २५,००० कै बिल पेश गरी पेश्की फछ्यौट गर्दा सही जर्नल प्रविष्टि के हुन्छ?",
    en: "In Nepal's government accounting, when an employee submits Rs. 25,000 in valid expenditure bills to settle a Rs. 25,000 advance (*Peshki Pharchyaut*), what is the journal entry?",
    options: [
      optText(
        "a",
        "Dr. पेश्की खाता २५,००० / Cr. नगद/बैंक २५,०००",
        "Dr. Advance A/c 25,000 / Cr. Bank A/c 25,000",
      ),
      optText(
        "b",
        "Dr. बैंक खाता २५,००० / Cr. बजेट खर्च २५,०००",
        "Dr. Bank A/c 25,000 / Cr. Budget Expenditure 25,000",
      ),
      optText(
        "c",
        "Dr. बजेट खर्च २५,००० / Cr. बैंक खाता २५,०००",
        "Dr. Budget Expenditure 25,000 / Cr. Bank A/c 25,000",
      ),
      optText(
        "d",
        "Dr. सम्बन्धित बजेट खर्च २५,००० / Cr. पेश्की खाता २५,०००",
        "Dr. Concerned Budget Expenditure A/c 25,000 / Cr. Employee Advance A/c 25,000",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "यो त सुरुमा पेश्की दिँदा गरिने प्रविष्टि हो, फछ्यौट गर्दा होइन।",
        en: "That is the initial entry when advancing cash, not when clearing it with bills.",
      },
      b: {
        ne: "बिल पेश गर्दा बैंकमा नगद जम्मा हुँदैन; खर्च प्रमाणीकरण भएर पेश्की घट्छ।",
        en: "Submitting expense bills clears the advance rather than depositing cash into the bank.",
      },
      c: {
        ne: "पेश्की पहिले नै बैंकबाट गइसकेकोले फछ्यौटमा फेरि बैंक क्रेडिट हुँदैन।",
        en: "Bank was already credited when the advance was issued; clearing it credits the Advance account.",
      },
    },
    explanation: {
      ne: "पेश्की फछ्यौटमा वास्तविक **बजेट खर्च खाता डेबिट** र पहिले डेबिट गरिएको **पेश्की खाता क्रेडिट** गरी शून्य बनाइन्छ।",
      en: "Upon bill clearance, **Budget Expenditure is debited** and the earlier **Employee Advance A/c is credited**.",
    },
  },

  // ── Optional Economics (37–40: c,d,a,b) ────────────────────────────────────────────────
  {
    nodeCode: "econ-01-basic-concepts",
    title: "Wave 40 SEE Set 2 #37 — Robbins' scarcity definition pillars",
    difficulty: 3,
    marks: 1,
    tags: ["see", "economics", "scarcity", "robbins"],
    ne: "लियोनेल रोबिन्स (Lionel Robbins) को दुर्लभतामा आधारित अर्थशास्त्रको परिभाषाले कुन मुख्य तत्वहरूमा जोड दिन्छ?",
    en: "Which core pillars define Lionel Robbins' scarcity-based definition of Economics?",
    options: [
      optText("a", "केवल भौतिक धन र विनिमय मुद्राको सञ्चय", "Only accumulation of material gold and coinage"),
      optText("b", "केवल सरकारको कर र राजश्व नीति", "Exclusively state taxation and customs duties"),
      optText(
        "c",
        "असीमित मानवीय आवश्यकता, सीमित साधन र साधनहरूको वैकल्पिक प्रयोग",
        "Unlimited human wants, scarce resources, and alternative uses of resources",
      ),
      optText("d", "नाफा बिनाको सामाजिक कल्याण मात्र", "Non-economic social charity without scarcity"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "भौतिक धनमा सीमित एडम स्मिथको शास्त्रीय परिभाषा थियो।",
        en: "Focusing purely on wealth was Adam Smith's classical focus.",
      },
      b: {
        ne: "कर नीति सार्वजनिक वित्त (Public Finance) को एक भाग मात्र हो।",
        en: "Tax policy is only a narrow branch of public finance.",
      },
      d: {
        ne: "कल्याणकारी परिभाषा अल्फ्रेड मार्शलले दिएका हुन्, रोबिन्सले चयन र दुर्लभतामा जोड दिए।",
        en: "Material welfare was Alfred Marshall's emphasis, whereas Robbins stressed scarcity and choice.",
      },
    },
    explanation: {
      ne: "रोबिन्स (१९३२) अनुसार **असीमित आवश्यकता**, **दुर्लभ साधन** र **वैकल्पिक प्रयोग** का कारण छनोट (Choice) समस्या उत्पन्न हुन्छ।",
      en: "Robbins defined economics around **unlimited wants**, **scarce means**, and **alternative uses** necessitating choice.",
    },
  },
  {
    nodeCode: "econ-02-microeconomics",
    title: "Wave 40 SEE Set 2 #38 — Price elasticity percentage demand drop",
    difficulty: 4,
    marks: 1,
    tags: ["see", "economics", "microeconomics", "elasticity"],
    ne: "कुनै वस्तुको मागको मूल्य लोच $E_d = -2$ छ र मूल्य १०% ले वृद्धि भएमा मागको परिमाण कति प्रतिशतले परिवर्तन हुन्छ?",
    en: "If price elasticity of demand is $E_d = -2$ and price rises by $10\\%$, by what percentage does quantity demanded change?",
    options: [
      optText("a", "२०% ले वृद्धि हुन्छ", "Increases by $20\\%$"),
      optText("b", "५% ले घट्छ", "Decreases by $5\\%$"),
      optText("c", "१०% ले घट्छ", "Decreases by $10\\%$"),
      optText("d", "२०% ले घट्छ", "Decreases by $20\\%$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "मागको नियम र $-2$ चिह्न अनुसार मूल्य बढ्दा माग घट्छ, बढ्दैन।",
        en: "By the law of demand (and the minus sign), quantity demanded falls when price increases.",
      },
      b: {
        ne: "$10 / 2$ होइन, $\\%\\Delta Q = E_d \\times \\%\\Delta P = (-2)(+10\\%)$ गुणन गर्नुपर्छ।",
        en: "Multiply $-2 \\times 10\\%$ rather than dividing $10$ by $2$.",
      },
      c: {
        ne: "$10\\%$ गिरावट त एकाइ लोच ($E_d = -1$) हुँदा मात्र आउँछ।",
        en: "A $10\\%$ drop occurs only when elasticity is unitary ($E_d = -1$).",
      },
    },
    explanation: {
      ne: "$E_d = \\frac{\\%\\Delta Q}{\\%\\Delta P} \\implies \\%\\Delta Q = (-2) \\times (+10\\%) = \\mathbf{-20\\%}$ (अर्थात् **२०% ले घट्छ**)।",
      en: "$\\Delta Q\\% = E_d \\times \\Delta P\\% = -2 \\times 10\\% = -20\\%$, meaning demand **decreases by $20\\%$**.",
    },
  },
  {
    nodeCode: "econ-03-macroeconomics",
    title: "Wave 40 SEE Set 2 #39 — GDP vs GNP Net Factor Income from Abroad",
    difficulty: 3,
    marks: 1,
    tags: ["see", "economics", "macroeconomics", "national-income"],
    ne: "कुल गार्हस्थ्य उत्पादन (GDP) र कुल राष्ट्रिय उत्पादन (GNP) बीचको सही समीकरण कुन हो?",
    en: "Which formula accurately expresses the relationship between Gross Domestic Product (GDP) and Gross National Product (GNP)?",
    options: [
      optText(
        "a",
        "$\\text{GNP} = \\text{GDP} + \\text{NFIA}$ (विदेशबाट प्राप्त खुद साधन आय)",
        "$\\text{GNP} = \\text{GDP} + \\text{NFIA}$ (Net Factor Income from Abroad)",
      ),
      optText(
        "b",
        "$\\text{GNP} = \\text{GDP} - \\text{Depreciation}$ (ह्रासकट्टी)",
        "$\\text{GNP} = \\text{GDP} - \\text{Depreciation}$",
      ),
      optText(
        "c",
        "$\\text{GNP} = \\text{GDP} + \\text{Indirect Taxes}$ (अप्रत्यक्ष कर)",
        "$\\text{GNP} = \\text{GDP} + \\text{Indirect Taxes}$",
      ),
      optText(
        "d",
        "$\\text{GDP} = \\text{GNP} + \\text{Imports}$ (आयात)",
        "$\\text{GDP} = \\text{GNP} + \\text{Imports}$",
      ),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$\\text{GDP}$ बाट ह्रासकट्टी घटाउँदा $\\text{NDP}$ बन्छ, $\\text{GNP}$ होइन।",
        en: "Subtracting depreciation from GDP gives NDP (Net Domestic Product), not GNP.",
      },
      c: {
        ne: "अप्रत्यक्ष कर र अनुदान समायोजनले Market Price र Factor Cost छुट्याउँछ।",
        en: "Indirect taxes adjust between Factor Cost and Market Price, not Domestic vs National.",
      },
      d: {
        ne: "आयात $\\text{GDP}$ को $C+I+G+(X-M)$ मा पर्छ, तर National बनाउने आधार NFIA हो।",
        en: "Imports enter net exports inside GDP; NFIA bridges Domestic and National output.",
      },
    },
    explanation: {
      ne: "स्वदेशी नागरिकले विदेशबाट कमाएको साधन आय र विदेशीले यहाँबाट लगेको आयको फरक **NFIA** थप्दा $\\text{GNP} = \\text{GDP} + \\text{NFIA}$ बन्छ।",
      en: "Adding **Net Factor Income from Abroad (NFIA)** converts territorial output (GDP) into resident-owned output (**GNP**).",
    },
  },
  {
    nodeCode: "econ-06-quantitative",
    title: "Wave 40 SEE Set 2 #40 — Linear demand-supply market equilibrium",
    difficulty: 4,
    marks: 1,
    tags: ["see", "economics", "quantitative", "equilibrium"],
    ne: "यदि बजार माग फलन $Q_d = 100 - 4P$ र पूर्ति फलन $Q_s = 20 + 4P$ छ भने सन्तुलन मूल्य ($P^*$) र परिमाण ($Q^*$) कति हुन्छ?",
    en: "Given market demand $Q_d = 100 - 4P$ and supply $Q_s = 20 + 4P$, find the equilibrium price ($P^*$) and quantity ($Q^*$).",
    options: [
      optText("a", "$P^* = 8,\\ Q^* = 68$", "$P^* = 8,\\ Q^* = 68$"),
      optText("b", "$P^* = 10,\\ Q^* = 60$", "$P^* = 10,\\ Q^* = 60$"),
      optText("c", "$P^* = 12,\\ Q^* = 52$", "$P^* = 12,\\ Q^* = 52$"),
      optText("d", "$P^* = 15,\\ Q^* = 40$", "$P^* = 15,\\ Q^* = 40$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$P = 8$ मा $Q_d = 68$ तर $Q_s = 52$ हुने भई बजार असन्तुलित हुन्छ।",
        en: "At $P = 8$, $Q_d = 68 > Q_s = 52$ (excess demand).",
      },
      c: {
        ne: "$P = 12$ मा $Q_s = 68 > Q_d = 52$ भई अतिरिक्त पूर्ति हुन्छ।",
        en: "At $P = 12$, $Q_s = 68 > Q_d = 52$ (excess supply).",
      },
      d: {
        ne: "$P = 15$ मा $Q_d = 40$ तर $Q_s = 80$ हुन्छ।",
        en: "At $P = 15$, $Q_s = 80 \\neq Q_d = 40$.",
      },
    },
    explanation: {
      ne: "सन्तुलनमा $Q_d = Q_s \\implies 100 - 4P = 20 + 4P \\implies 8P = 80 \\implies P^* = \\mathbf{10}$ र $Q^* = 100 - 40 = \\mathbf{60}$।",
      en: "Setting $Q_d = Q_s$: $100 - 4P = 20 + 4P \\implies 8P = 80 \\implies P^* = \\mathbf{10}$, $Q^* = \\mathbf{60}$.",
    },
  },
];

/**
 * Wave 40 NEB Class 11 Humanities, Languages, Business & Social Studies Set 2 Bank (32 bilingual MCQs).
 * Distribution: 8 Business Studies, 8 Social Studies, 8 English, 8 Nepali
 * | 6 Easy, 14 Medium, 12 Hard | exact 8a / 8b / 8c / 8d.
 */
export const WAVE40_NEB11_BOARD_SET2_QUESTIONS: BankQuestionSpec[] = [
  // ── Class 11 Business Studies (1–8: a,b,c,d,a,b,c,d) ─────────────────────────────────────
  {
    nodeCode: "c11-bus-02-business-resources",
    title: "Wave 40 NEB 11 Set 2 #1 — Human resources as active coordinating M",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "business", "resources"],
    ne: "व्यावसायिक स्रोतहरूको वर्गीकरण (Men, Money, Machines, Materials) मध्ये कुन एकमात्र 'सक्रिय साधन' (Active Resource) हो जसले अन्य निष्क्रिय साधनहरूलाई परिचालन गर्छ?",
    en: "Among the traditional 4Ms of business resources (Men, Money, Machines, Materials), which one is the sole 'active resource' that mobilizes all others?",
    options: [
      optText("a", "मानव संसाधन (Men / Human Resources)", "Human Resources (Men)"),
      optText("b", "पूँजी/मुद्रा (Money / Financial Capital)", "Financial Capital (Money)"),
      optText("c", "मेसिन र उपकरण (Machines & Plant)", "Machinery & Equipment"),
      optText("d", "कच्चा पदार्थ (Raw Materials)", "Raw Materials"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "मुद्रा निष्क्रिय पूँजी हो; मानव निर्णयबिना आफैँ लगानी वा उत्पादनमा परिचालित हुँदैन।",
        en: "Money is a passive financial resource requiring human decisions to deploy.",
      },
      c: {
        ne: "मेसिनहरू मानव दक्षता र अपरेसनबिना आफैँ सञ्चालन हुन सक्दैनन्।",
        en: "Machines are physical assets that remain idle without human skill and supervision.",
      },
      d: {
        ne: "कच्चा पदार्थ उत्पादनमा रूपान्तरण हुने निष्क्रिय भौतिक इनपुट मात्र हो।",
        en: "Raw materials are passive physical inputs transformed by human labor and technology.",
      },
    },
    explanation: {
      ne: "**मानव संसाधन (Human Resource)** मात्र सचेत, सिर्जनशील र सक्रिय साधन हो जसले पूँजी, मेसिन र कच्चा पदार्थलाई मूल्यमा बदल्छ।",
      en: "**Human Resources** represent the sole active and creative factor capable of organizing capital, machinery, and materials.",
    },
  },
  {
    nodeCode: "c11-bus-03-business-ideas",
    title: "Wave 40 NEB 11 Set 2 #2 — Feasibility study technical vs financial check",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "business", "entrepreneurship", "feasibility"],
    ne: "नयाँ व्यावसायिक विचारलाई उद्योगमा बदल्नुअघि गरिने सम्भाव्यता अध्ययन (Feasibility Study) मा 'ब्रेक–इभन पोइन्ट (Break-Even Point)' र नगद प्रवाह कुन पक्षअन्तर्गत विश्लेषण गरिन्छ?",
    en: "During a pre-startup Feasibility Study, under which component are Break-Even Point (BEP) and projected cash flows evaluated?",
    options: [
      optText("a", "प्राविधिक सम्भाव्यता (Technical Feasibility)", "Technical Feasibility"),
      optText("b", "वित्तीय सम्भाव्यता (Financial Feasibility)", "Financial Feasibility"),
      optText("c", "संगठनात्मक सम्भाव्यता (Organizational Feasibility)", "Organizational Feasibility"),
      optText("d", "पर्यावरणीय सम्भाव्यता (Environmental Feasibility)", "Environmental Feasibility"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "प्राविधिक सम्भाव्यताले प्रविधि, मेसिनरी क्षमता, स्थल र कच्चा पदार्थको उपलब्धता जाँच्छ।",
        en: "Technical feasibility checks technology, equipment, location, and raw material supply.",
      },
      c: {
        ne: "संगठनात्मक सम्भाव्यताले व्यवस्थापन टोली, कानुनी संरचना र जनशक्ति दक्षता हेर्छ।",
        en: "Organizational feasibility evaluates management structure and team readiness.",
      },
      d: {
        ne: "पर्यावरणीय अध्ययनले प्रदूषण, IEE/EIA र दिगोपन प्रभाव मूल्याङ्कन गर्छ।",
        en: "Environmental feasibility examines ecological impact and IEE/EIA compliance.",
      },
    },
    explanation: {
      ne: "पुँजी आवश्यकता, ब्रेक–इभन विश्लेषण (BEP), ROI र नगद प्रवाह **वित्तीय सम्भाव्यता (Financial Feasibility)** का मुख्य सूचक हुन्।",
      en: "**Financial Feasibility** tests capital requirements, Break-Even Point, ROI, and projected cash flows.",
    },
  },
  {
    nodeCode: "c11-bus-05-sole-trading",
    title: "Wave 40 NEB 11 Set 2 #3 — Unlimited liability implication in Sole Proprietorship",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "business", "sole-trading"],
    ne: "नेपालमा एकलौटी व्यवसाय (Sole Trading Concern) को 'असीमित दायित्व (Unlimited Liability)' विशेषताले ऋण असुलीको अवस्थामा के कानुनी परिणाम निम्त्याउँछ?",
    en: "In a Sole Trading Concern, what legal consequence arises from the owner's 'Unlimited Liability' upon business insolvency?",
    options: [
      optText(
        "a",
        "व्यावसायिक सम्पत्ति नपुगेमा सरकारले ऋण मिनाहा गर्छ",
        "Government writes off unpaid debts automatically",
      ),
      optText(
        "b",
        "साहुले केवल पसलमा रहेको मौज्दात सामान मात्र दाबी गर्न पाउँछन्",
        "Creditors can claim only inventory inside the shop",
      ),
      optText(
        "c",
        "व्यवसायको दायित्व पूरा गर्न मालिकको निजी/घरायसी सम्पत्ति (जग्गा, घर) बाट समेत असुल गर्न सकिन्छ",
        "Creditors can recover unpaid business debts from the owner's personal assets",
      ),
      optText(
        "d",
        "कामदारको तलबबाट व्यवसायको घाटा कट्टी गरिन्छ",
        "Employees share the business loss through wage deductions",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "निजी व्यापारिक घाटा राज्यले मिनाहा गर्दैन; मालिक स्वयं उत्तरदायी हुन्छन्।",
        en: "The state does not absorb private commercial debts of a sole trader.",
      },
      b: {
        ne: "त्यस्तो सीमित दायित्व त केवल प्राइभेट वा पब्लिक लिमिटेड कम्पनीका सेयरधनीमा मात्र हुन्छ।",
        en: "Ring-fencing liability to business assets applies only to incorporated limited companies.",
      },
      d: {
        ne: "कर्मचारी श्रम ऐनअनुसार पारिश्रमिक पाउने पक्ष हुन्, व्यवसायको घाटा वहनकर्ता होइनन्।",
        en: "Employees are salaried staff, not owners bearing residual insolvency liability.",
      },
    },
    explanation: {
      ne: "एकलौटी फर्म र मालिकबीच अलग कानुनी अस्तित्व नहुने हुँदा व्यवसायको ऋण तिर्न **मालिकको निजी सम्पत्ति समेत उत्तरदायी** हुन्छ।",
      en: "Because a sole proprietorship has no separate legal personality, **personal assets** are liable if business assets fall short.",
    },
  },
  {
    nodeCode: "c11-bus-07-company",
    title: "Wave 40 NEB 11 Set 2 #4 — Memorandum of Association vs Articles of Association",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "business", "company-law"],
    ne: "कम्पनी दर्ता गर्दा तयार पारिने प्रबन्धपत्र (Memorandum of Association) र नियमावली (Articles of Association) बीच प्रमुख भिन्नता के हो?",
    en: "What distinguishes a company's Memorandum of Association (MoA) from its Articles of Association (AoA)?",
    options: [
      optText(
        "a",
        "नियमावलीले मात्र कम्पनीको नाम र उद्देश्य तोक्छ",
        "Only the AoA fixes the company's name and authorized capital",
      ),
      optText(
        "b",
        "प्रबन्धपत्र केवल सरकारी बैंकमा मात्र लागू हुन्छ",
        "The MoA applies exclusively to state-owned banks",
      ),
      optText(
        "c",
        "दुवै कागजात एउटै हुन् र पब्लिक कम्पनीमा नियमावली चाहिँदैन",
        "Both documents are identical and public companies need no AoA",
      ),
      optText(
        "d",
        "प्रबन्धपत्रले कम्पनीको उद्देश्य र बाह्य सीमा तय गर्छ भने नियमावलीले आन्तरिक व्यवस्थापनका नियमहरू तय गर्छ",
        "MoA defines external scope and core objectives, while AoA governs internal rules and management",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "कम्पनीको नाम, ठेगाना, उद्देश्य र अधिकृत पुँजी प्रबन्धपत्र (MoA) मा उल्लेख हुन्छ।",
        en: "Name, registered office, objectives, and authorized capital belong in the Memorandum (MoA).",
      },
      b: {
        ne: "प्रबन्धपत्र सबै प्रकारका प्राइभेट र पब्लिक कम्पनीहरूको आधारभूत बडापत्र हो।",
        en: "The MoA is the charter document for all private and public companies.",
      },
      c: {
        ne: "प्रबन्धपत्र मूल संविधान हो भने नियमावली त्यसअन्तर्गतको आन्तरिक कार्यविधि हो, दुवै फरक छन्।",
        en: "MoA and AoA serve distinct legal roles; AoA is subordinate to MoA.",
      },
    },
    explanation: {
      ne: "**प्रबन्धपत्र (MoA)** कम्पनीको बाह्य कार्यक्षेत्र/उद्देश्यको मूल चार्टर हो भने **नियमावली (AoA)** आन्तरिक सञ्चालन विधि हो।",
      en: "The **MoA** sets the company's constitutional charter and external boundaries; the **AoA** regulates internal administration.",
    },
  },
  {
    nodeCode: "c11-bus-08-cooperatives",
    title: "Wave 40 NEB 11 Set 2 #5 — Democratic Member Control in Cooperatives",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "business", "cooperatives"],
    ne: "संयुक्त स्टक कम्पनीको तुलनामा सहकारी संस्था (Cooperative Organization) को 'लोकतान्त्रिक सदस्य नियन्त्रण' सिद्धान्तले मतदान अधिकार कसरी निर्धारण गर्छ?",
    en: "Under ICA cooperative principles, how does 'Democratic Member Control' allocate voting power compared to a joint-stock company?",
    options: [
      optText(
        "a",
        "'एक सदस्य, एक मत' (One Member, One Vote) — सेयर पूँजी जति भए पनि समान मताधिकार",
        "'One Member, One Vote' regardless of how many shares a member holds",
      ),
      optText(
        "b",
        "'एक सेयर, एक मत' — बढी सेयर हुनेलाई बढी मत",
        "'One Share, One Vote' proportional to capital contributed",
      ),
      optText(
        "c",
        "केवल अध्यक्ष र कोषाध्यक्षसँग मात्र निर्णायक मत हुन्छ",
        "Only the chairperson and treasurer hold voting ballots",
      ),
      optText("d", "ऋण लिने सदस्यले मतदान गर्न पाउँदैनन्", "Borrowing members lose voting privileges"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "'एक सेयर, एक मत' नाफामुखी संयुक्त स्टक कम्पनीको नियम हो, सहकारीको होइन।",
        en: "'One Share, One Vote' is the corporate rule for joint-stock companies, not cooperatives.",
      },
      c: {
        ne: "सहकारीको साधारण सभामा सबै सदस्यहरूको मताधिकार समान हुन्छ।",
        en: "Every ordinary cooperative member exercises an equal vote at general assemblies.",
      },
      d: {
        ne: "सहकारीमा बचत वा ऋण सेवा लिने सबै वैध सदस्यहरूको मताधिकार सुरक्षित हुन्छ।",
        en: "Using cooperative credit services does not strip a member's voting rights.",
      },
    },
    explanation: {
      ne: "सहकारी पूँजीमाथि होइन **व्यक्तिगत सदस्यतामा** आधारित हुने भएकाले **'एक सदस्य, एक मत'** लागू हुन्छ।",
      en: "Cooperatives place people above capital through the principle of **'One Member, One Vote'**.",
    },
  },
  {
    nodeCode: "c11-bus-09-business-ethics",
    title: "Wave 40 NEB 11 Set 2 #6 — Mandatory CSR under Industrial Enterprises Act Nepal",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "business", "ethics", "csr"],
    ne: "व्यवसायको सामाजिक उत्तरदायित्व (Corporate Social Responsibility — CSR) र व्यावसायिक नैतिकताको मुख्य उद्देश्य के हो?",
    en: "What best characterizes Corporate Social Responsibility (CSR) in modern Nepalese business ethics?",
    options: [
      optText(
        "a",
        "केवल नाफा अधिकतम गर्न कर छलीका उपाय खोज्नु",
        "Maximizing short-term profits through aggressive tax evasion",
      ),
      optText(
        "b",
        "आर्थिक नाफासँगै समाज, उपभोक्ता, कर्मचारी र वातावरणको हितमा स्वेच्छिक र वैधानिक योगदान गर्नु",
        "Integrating economic profit with ethical duties toward community, consumers, labor, and environment",
      ),
      optText(
        "c",
        "प्रतिस्पर्धी कम्पनीको विज्ञापन रोक्न सिन्डिकेट बनाउनु",
        "Forming cartels to suppress rival advertising",
      ),
      optText(
        "d",
        "केवल निर्वाचनको समयमा राजनीतिक दललाई चन्दा दिनु",
        "Contributing only to political campaign funds during elections",
      ),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "कर छली गैरकानुनी र अनैतिक कार्य हो, CSR को ठ्याक्कै विपरीत।",
        en: "Tax evasion is illegal and contradicts ethical corporate governance.",
      },
      c: {
        ne: "सिन्डिकेट उपभोक्ताको हक हनन गर्ने प्रतिस्पर्धा–विरोधी अभ्यास हो।",
        en: "Cartels harm consumers and violate fair-competition laws.",
      },
      d: {
        ne: "राजनीतिक चन्दा सामाजिक कल्याण, शिक्षा, स्वास्थ्य वा वातावरण संरक्षणको CSR होइन।",
        en: "Partisan donations are not community-oriented CSR initiatives.",
      },
    },
    explanation: {
      ne: "**CSR** ले व्यवसायलाई केवल सेयरधनीका लागि नाफा कमाउने मात्र नभई **समाज, श्रमिक र वातावरणप्रति उत्तरदायी** बनाउँछ।",
      en: "**CSR** balances profitability with accountability to **stakeholders, labor welfare, community development, and ecology**.",
    },
  },
  {
    nodeCode: "c11-bus-11-insurance",
    title: "Wave 40 NEB 11 Set 2 #7 — Exception to Principle of Indemnity in Life Insurance",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "business", "insurance"],
    ne: "बिमाको 'क्षतिपूर्ति सिद्धान्त' (Principle of Indemnity) तलका मध्ये कुन प्रकारको बिमामा लागू हुँदैन?",
    en: "To which type of insurance does the strict 'Principle of Indemnity' NOT apply because human life cannot be valued financially?",
    options: [
      optText("a", "अग्नि बिमा (Fire Insurance)", "Fire Insurance"),
      optText("b", "सामुद्रिक बिमा (Marine Insurance)", "Marine Insurance"),
      optText("c", "जीवन बिमा (Life Insurance)", "Life Insurance"),
      optText(
        "d",
        "सवारी दुर्घटना क्षति बिमा (Motor Vehicle Own-Damage Insurance)",
        "Motor Vehicle Own-Damage Insurance",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "अग्नि बिमामा वास्तविक क्षति जति भयो त्यति (वा बिमाङ्क सीमासम्म) मात्र क्षतिपूर्ति दिइन्छ।",
        en: "Fire insurance strictly pays actual loss up to the policy sum insured.",
      },
      b: {
        ne: "सामुद्रिक बिमा मालसामानको वास्तविक क्षतिको भरपाई गर्ने क्षतिपूर्ति करार हो।",
        en: "Marine insurance operates under strict indemnity for cargo/hull damage.",
      },
      d: {
        ne: "सवारी साधनको क्षतिमा मर्मत वा वास्तविक मूल्यअनुसार मात्र भुक्तानी हुन्छ।",
        en: "Motor own-damage policies indemnify actual repair or depreciated loss.",
      },
    },
    explanation: {
      ne: "मानव जीवनको आर्थिक मूल्य तोक्न असम्भव भएकाले **जीवन बिमा (Life Insurance)** मा क्षतिपूर्ति सिद्धान्त लागू हुँदैन; तोकिएको पूर्ण बिमाङ्क भुक्तानी हुन्छ।",
      en: "Human life cannot be measured purely in monetary loss, so **Life Insurance** pays the full contracted sum rather than indemnity.",
    },
  },
  {
    nodeCode: "c11-bus-12-office-management",
    title: "Wave 40 NEB 11 Set 2 #8 — Advantage of vertical over flat horizontal filing",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "business", "office-management"],
    ne: "ठूला आधुनिक कार्यालयहरूमा समतल (Horizontal) फाइलिङभन्दा ठाडो (Vertical) फाइलिङ किन बढी प्रभावकारी मानिन्छ?",
    en: "Why is Vertical Filing generally preferred over Horizontal (flat) filing in large modern offices?",
    options: [
      optText("a", "यसमा कुनै पनि फोल्डर वा दराज चाहिँदैन", "It requires zero folders or drawers"),
      optText(
        "b",
        "ठाडो फाइलमा कागजात कहिल्यै च्यातिँदैनन् र सधैं नदेखिने हुन्छन्",
        "Papers never age and remain invisible inside drawers",
      ),
      optText(
        "c",
        "यसले कार्यालयमा कम्तीमा तीन गुणा बढी भुइँ ओगट्छ",
        "It occupies three times as much office floor space",
      ),
      optText(
        "d",
        "कागजात पञ्च (Punch) नगरीकन गाइड–कार्डसहित सिधै दराजमा राखिने र एउटा फाइल निकाल्दा अरू नबिग्रने भएकाले",
        "Documents sit upright behind guide cards without punching, allowing fast extraction without disturbing other files",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "ठाडो फाइलिङमा म्यानिला फोल्डर र स्टिल दराज (Cabinet) आवश्यक पर्छ।",
        en: "Vertical filing specifically uses manila folders and cabinet drawers.",
      },
      b: {
        ne: "अनुक्रमणिका ट्याब बाहिरै प्रस्ट देखिने हुँदा खोज्न सजिलो हुन्छ।",
        en: "Visible index tabs make vertical files faster to locate, not invisible.",
      },
      c: {
        ne: "ठाडो फाइलिङले कम भुइँ क्षेत्रफलमा धेरै कागजात अटाउँछ।",
        en: "Vertical cabinets actually save floor space compared to flat storage stacks.",
      },
    },
    explanation: {
      ne: "**Vertical Filing** मा कागजात नच्याती/नप्वाली फोल्डरमा ठाडो राखिने हुँदा **पहुँच छिटो, सुरक्षित र मितव्ययी** हुन्छ।",
      en: "**Vertical Filing** keeps unpunched papers upright behind indexed guide cards, enabling quick, non-disruptive retrieval.",
    },
  },

  // ── Class 11 Social Studies (9–16: b,c,d,a,c,d,a,b) ──────────────────────────────────────
  {
    nodeCode: "c11-soc-01-parichay",
    title: "Wave 40 NEB 11 Set 2 #9 — Interdisciplinary nature of Social Studies",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "social-studies", "methodology"],
    ne: "सामाजिक अध्ययन (Social Studies) र सामाजिक विज्ञान (Social Science) बीचको मुख्य तात्त्विक भिन्नता के हो?",
    en: "What is the key conceptual difference between Social Studies and Social Sciences?",
    options: [
      optText(
        "a",
        "सामाजिक अध्ययन केवल इतिहास र भूगोल मात्र हो",
        "Social Studies only covers ancient history dates",
      ),
      optText(
        "b",
        "सामाजिक विज्ञान अनुसन्धानमुखी विषयगत ज्ञान हो भने सामाजिक अध्ययन बहुविषयक एकीकृत ज्ञान र सचेत नागरिक निर्माणको व्यवहारिक माध्यम हो",
        "Social Sciences pursue specialized research per discipline, while Social Studies integrates them to nurture informed, ethical citizens",
      ),
      optText(
        "c",
        "सामाजिक अध्ययनमा जीवनोपयोगी सीप समावेश हुँदैन",
        "Social Studies excludes life skills and civic values",
      ),
      optText(
        "d",
        "सामाजिक विज्ञान विद्यालय तहमा मात्र पढाइन्छ",
        "Social Sciences are restricted exclusively to primary schools",
      ),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "सामाजिक अध्ययनले इतिहास, भूगोल, अर्थशास्त्र, नागरिकशास्त्र र जीवनोपयोगी सीप सबै समेट्छ।",
        en: "Social Studies integrates history, geography, economics, civics, and life skills.",
      },
      c: {
        ne: "नेपालको पाठ्यक्रममा 'सामाजिक अध्ययन तथा जीवनोपयोगी शिक्षा' को मुख्य जोड नै जीवनोपयोगी सीप हो।",
        en: "Nepal's curriculum explicitly pairs Social Studies with Life Skills Education.",
      },
      d: {
        ne: "विशेषीकृत सामाजिक विज्ञान विश्वविद्यालय अनुसन्धान र उच्च अध्ययनमा केन्द्रित हुन्छ।",
        en: "Specialized social sciences belong primarily to higher research disciplines.",
      },
    },
    explanation: {
      ne: "**सामाजिक अध्ययन** ले विभिन्न सामाजिक विज्ञानहरूको सार जोडेर **जिम्मेवार, सचेत र सिर्जनशील नागरिक** तयार पार्ने उद्देश्य राख्छ।",
      en: "**Social Studies** synthesizes multiple disciplines into practical civic competence and ethical citizenship.",
    },
  },
  {
    nodeCode: "c11-soc-03-tanav-dvandva",
    title: "Wave 40 NEB 11 Set 2 #10 — Win-Win Collaborative conflict resolution",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "social-studies", "conflict-management"],
    ne: "कुन द्वन्द्व व्यवस्थापन रणनीतिमा दुवै पक्षका मूल चासो र आवश्यकतालाई सम्मान गर्दै 'जित–जित (Win-Win)' समाधान निकालिन्छ?",
    en: "Which conflict-resolution strategy seeks a mutually beneficial 'Win-Win' outcome addressing both parties' core concerns?",
    options: [
      optText("a", "पन्छिने शैली (Avoiding)", "Avoiding / Withdrawal"),
      optText("b", "दमन वा प्रतिस्पर्धा शैली (Competing / Forcing)", "Competing / Forcing (Win-Lose)"),
      optText("c", "सहकार्य शैली (Collaborating)", "Collaborating (Win-Win)"),
      optText("d", "आत्मसमर्पण शैली (Accommodating)", "Accommodating (Lose-Win)"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "पन्छिने शैली (Lose-Lose) मा समस्या समाधान नगरी टारिन्छ।",
        en: "Avoiding leaves underlying issues unresolved (Lose-Lose).",
      },
      b: {
        ne: "दमन शैली (Win-Lose) मा एक पक्षले शक्ति प्रयोग गरी अर्कोलाई हराउँछ।",
        en: "Competing forces one side's victory at the expense of the other (Win-Lose).",
      },
      d: {
        ne: "आत्मसमर्पण (Lose-Win) मा आफ्नो चासो पूरै त्यागेर अर्कोलाई मानिन्छ।",
        en: "Accommodating sacrifices one's own needs entirely (Lose-Win).",
      },
    },
    explanation: {
      ne: "**सहकार्य (Collaborating)** ले खुला संवादमार्फत दुवै पक्षको दीर्घकालीन हित सुनिश्चित गर्ने **Win-Win** समाधान दिन्छ।",
      en: "**Collaboration** resolves root differences openly to achieve a durable **Win-Win** consensus.",
    },
  },
  {
    nodeCode: "c11-soc-04-pariyojana-karya",
    title: "Wave 40 NEB 11 Set 2 #11 — Primary data collection tool selection",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "social-studies", "project-work", "research"],
    ne: "समुदायमा निरक्षर ज्येष्ठ नागरिकहरूको जीवनयापन अवस्थाबारे 'प्राथमिक तथ्याङ्क' (Primary Data) सङ्कलन गर्न सबैभन्दा उपयुक्त विधि कुन हो?",
    en: "Which primary data collection method is most effective when surveying the living conditions of non-literate senior citizens in a rural municipality?",
    options: [
      optText(
        "a",
        "इमेलमार्फत अङ्ग्रेजी गुगल फर्म (Google Form) पठाउने",
        "Sending an English-only Google Form via email",
      ),
      optText("b", "केवल १० वर्ष पुरानो जनगणना प्रतिवेदन पढ्ने", "Reading only a decade-old national census report"),
      optText("c", "पुस्तकालयका शब्दकोशबाट परिभाषा सार्ने", "Copying definitions from library encyclopedias"),
      optText(
        "d",
        "अनुसन्धानकर्ता आफैँले स्थानीय भाषामा सोधेर भर्ने अन्तर्वार्ता अनुसूची (Interview Schedule) र अवलोकन",
        "Structured Interview Schedule filled by the researcher in local language plus direct observation",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "निरक्षर वा डिजिटल पहुँच नभएका ज्येष्ठ नागरिकहरूले अनलाइन गुगल फर्म आफैँ भर्न सक्दैनन्।",
        en: "Self-administered online forms fail when respondents are non-literate or lack digital access.",
      },
      b: {
        ne: "पुरानो जनगणना प्रतिवेदन द्वितीयक (Secondary) तथ्याङ्क हो, प्राथमिक होइन।",
        en: "Published census tables are secondary historical data, not primary field data.",
      },
      c: {
        ne: "शब्दकोश वा पुस्तक द्वितीयक सन्दर्भ सामग्री मात्र हुन्।",
        en: "Encyclopedias are secondary references rather than original empirical evidence.",
      },
    },
    explanation: {
      ne: "**अन्तर्वार्ता अनुसूची (Interview Schedule)** मा शोधकर्ता स्वयंले प्रत्यक्ष संवाद गरी फाराम भर्ने भएकाले निरक्षर उत्तरदाताका लागि उत्तम हुन्छ।",
      en: "An **Interview Schedule** paired with observation lets the fieldworker gather accurate primary data directly in the respondent's language.",
    },
  },
  {
    nodeCode: "c11-soc-06-manav-vikas-sabhyata",
    title: "Wave 40 NEB 11 Set 2 #12 — Neolithic Revolution agriculture transition",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "social-studies", "civilization", "neolithic"],
    ne: "मानव विकासको कुन युगमा मानिस घुमन्ते सिकारी जीवनबाट स्थायी बसोबास, कृषि र पशुपालनतर्फ रूपान्तरण भयो?",
    en: "During which prehistoric era did humans transition from nomadic hunting-gathering to settled agriculture and animal domestication?",
    options: [
      optText("a", "नवपाषाण युग (Neolithic Age)", "Neolithic Age (New Stone Age)"),
      optText("b", "पुरापाषाण युग (Paleolithic Age)", "Paleolithic Age (Old Stone Age)"),
      optText("c", "फलाम युग (Iron Age)", "Iron Age"),
      optText("d", "औद्योगिक युग (Industrial Age)", "Industrial Age"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "पुरापाषाण युगमा मानिस खस्रा ढुङ्गे हतियारसहित घुमन्ते सिकार र कन्दमूल सङ्कलनमा निर्भर थियो।",
        en: "Paleolithic humans remained nomadic hunter-gatherers using unpolished stone tools.",
      },
      c: {
        ne: "कृषि र स्थायी गाउँहरूको सुरुवात फलाम युगभन्दा धेरै अघि नै भइसकेको थियो।",
        en: "Settled farming began thousands of years before metallurgy reached the Iron Age.",
      },
      d: {
        ne: "औद्योगिक क्रान्ति १८औँ शताब्दीमा वाष्प इन्जिन र कारखानासँगै सुरु भएको हो।",
        en: "The Industrial Age began in the 18th century CE, long after early agrarian settlements.",
      },
    },
    explanation: {
      ne: "**नवपाषाण युग (Neolithic Age)** लाई कृषि क्रान्ति, चिल्लो हतियार, माटाका भाँडा र स्थायी गाउँ स्थापनाको युग मानिन्छ।",
      en: "The **Neolithic Revolution** introduced crop cultivation, livestock herding, pottery, and permanent village life.",
    },
  },
  {
    nodeCode: "c11-soc-07-madhyakalin-bishwa",
    title: "Wave 40 NEB 11 Set 2 #13 — Renaissance Humanism core shift",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "social-studies", "history", "renaissance"],
    ne: "मध्यकालीन युरोपमा अन्धयुग (Dark Ages) पछि इटालीबाट सुरु भएको 'पुनर्जागरण (Renaissance)' ले चिन्तनमा कस्तो परिवर्तन ल्यायो?",
    en: "What intellectual shift defined the European Renaissance emerging from Italy at the close of the Middle Ages?",
    options: [
      optText(
        "a",
        "सामन्तवाद र अन्धविश्वासलाई अझ कडा बनाइयो",
        "Reinforced feudal serfdom and suppressed secular art",
      ),
      optText(
        "b",
        "मुद्रण यन्त्र र विज्ञानको अध्ययनमा पूर्ण प्रतिबन्ध लगाइयो",
        "Banned printing presses and astronomical observation",
      ),
      optText(
        "c",
        "मानवतावाद (Humanism), तर्कशीलता, शास्त्रीय कला र वैज्ञानिक खोजमा पुनरुत्थान भयो",
        "Revived Humanism, critical inquiry, classical arts, and empirical science",
      ),
      optText(
        "d",
        "एशियासँगको सबै व्यापारिक समुद्री मार्ग बन्द गरियो",
        "Closed all maritime trade and geographical exploration",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "पुनर्जागरणले कठोर अन्धविश्वास र सामन्ती जडतालाई चुनौती दियो।",
        en: "The Renaissance challenged dogmatic stagnation rather than reinforcing it.",
      },
      b: {
        ne: "गुटेनबर्गको मुद्रण यन्त्र र ग्यालिलियो/कोपर्निकसको खगोलशास्त्र यही युगका देन हुन्।",
        en: "Gutenberg's printing press and scientific inquiry thrived during the Renaissance.",
      },
      d: {
        ne: "यही युगमा भौगोलिक खोज र अन्तरमहादेशीय समुद्री मार्गको विस्तार भएको हो।",
        en: "Age of Discovery maritime routes expanded rapidly during the Renaissance.",
      },
    },
    explanation: {
      ne: "**मानवतावाद (Humanism)**, वैज्ञानिक तर्क र कला–साहित्यको पुनरुत्थान नै युरोपेली पुनर्जागरणको मुख्य आत्मा थियो।",
      en: "Renaissance **Humanism** placed human reason, classical learning, and empirical observation at the center of culture.",
    },
  },
  {
    nodeCode: "c11-soc-09-samajik-samasya",
    title: "Wave 40 NEB 11 Set 2 #14 — Nepal Constitution Art. 24 Right Against Untouchability",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "social-studies", "constitution", "social-problems"],
    ne: "नेपालको संविधान (२०७२) को कुन मौलिक हकले जातीय छुवाछूत तथा भेदभावलाई गम्भीर सामाजिक अपराध मानी पूर्ण निषेध गरेको छ?",
    en: "Which Fundamental Right in Nepal's Constitution (2072 BS) strictly prohibits caste-based untouchability and discrimination as punishable offenses?",
    options: [
      optText("a", "धारा ३२ — भाषा तथा संस्कृतिको हक", "Article 32 — Right to Language and Culture"),
      optText("b", "धारा २९ — शोषण विरुद्धको हक मात्र", "Article 29 — Right Against Exploitation only"),
      optText("c", "धारा ३५ — स्वास्थ्य सम्बन्धी हक", "Article 35 — Right Relating to Health"),
      optText(
        "d",
        "धारा २४ — छुवाछूत तथा भेदभाव विरुद्धको हक",
        "Article 24 — Right Against Untouchability and Discrimination",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "धारा ३२ ले प्रत्येक नागरिक र समुदायको मातृभाषा र संस्कृति संरक्षणको हक सुनिश्चित गर्छ।",
        en: "Article 32 guarantees linguistic and cultural preservation.",
      },
      b: {
        ne: "धारा २९ ले मानव बेचबिखन र बँधुवा श्रम जस्ता शोषण रोक्छ।",
        en: "Article 29 prohibits human trafficking and forced labor.",
      },
      c: {
        ne: "धारा ३५ ले नि:शुल्क आधारभूत स्वास्थ्य सेवाको हकको व्यवस्था गर्छ।",
        en: "Article 35 covers free basic healthcare and clean drinking water.",
      },
    },
    explanation: {
      ne: "संविधानको **धारा २४ (छुवाछूत तथा भेदभाव विरुद्धको हक)** अनुसार निजी वा सार्वजनिक कुनै पनि स्थानमा छुवाछूत दण्डनीय अपराध र पीडितलाई क्षतिपूर्तिको हक छ।",
      en: "**Article 24** criminalizes untouchability and caste/origin discrimination in both public and private spheres, ensuring victim compensation.",
    },
  },
  {
    nodeCode: "c11-soc-10-loktantra-nirvachan",
    title: "Wave 40 NEB 11 Set 2 #15 — Nepal Mixed Electoral System 165 FPTP + 110 PR",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "social-studies", "democracy", "election"],
    ne: "नेपालको सङ्घीय संसद्को प्रतिनिधिसभा (कुल २७५ सिट) को मिश्रित निर्वाचन प्रणालीमा प्रत्यक्ष (FPTP) र समानुपातिक (PR) सिट विभाजन कस्तो छ?",
    en: "In Nepal's 275-member House of Representatives under the mixed electoral system, how are seats divided between FPTP and Proportional Representation (PR)?",
    options: [
      optText(
        "a",
        "१६५ प्रत्यक्ष (FPTP) र ११० समानुपातिक (PR)",
        "165 FPTP and 110 Proportional Representation (PR)",
      ),
      optText("b", "११० प्रत्यक्ष (FPTP) र १६५ समानुपातिक (PR)", "110 FPTP and 165 Proportional Representation"),
      optText("c", "२४० प्रत्यक्ष (FPTP) र ३५ राष्ट्रपति मनोनीत", "240 FPTP and 35 Presidentially Nominated"),
      optText("d", "२७५ नै पूर्ण समानुपातिक प्रणाली", "All 275 via pure Proportional Representation"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "यो अङ्क उल्टो छ; ६०% अर्थात् १६५ सिट प्रत्यक्ष निर्वाचित हुन्छन्।",
        en: "These numbers are reversed; 165 (60%) are directly elected via FPTP.",
      },
      c: {
        ne: "राष्ट्रपतिबाट मनोनीत ३ सिट ५९ सदस्यीय राष्ट्रियसभामा हुन्छ, प्रतिनिधिसभामा होइन।",
        en: "Presidential nominations apply to 3 seats in the National Assembly (59 seats), not the House.",
      },
      d: {
        ne: "प्रतिनिधिसभा मिश्रित (FPTP + PR) प्रणालीबाट चुनिन्छ।",
        en: "Nepal employs a parallel mixed system combining FPTP and PR.",
      },
    },
    explanation: {
      ne: "संविधानको धारा ८४ अनुसार प्रतिनिधिसभाका २७५ मध्ये **१६५ प्रत्यक्ष (FPTP)** र **११० समानुपातिक (PR)** सिट रहन्छन्।",
      en: "Article 84 divides the 275 seats into **165 first-past-the-post (FPTP)** and **110 proportional representation (PR)** seats.",
    },
  },
  {
    nodeCode: "c11-soc-13-swasthya-mitavyayi",
    title: "Wave 40 NEB 11 Set 2 #16 — Preventive mental health and financial prudence",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "social-studies", "health", "financial-literacy"],
    ne: "किशोरावस्था र युवावस्थामा 'मितव्ययी जीवनशैली र वित्तीय अनुशासन' को सबैभन्दा दिगो अभ्यास कुन हो?",
    en: "Which practice best reflects sustainable 'prudent lifestyle and personal financial discipline' in youth?",
    options: [
      optText(
        "a",
        "देखासिकीमा ऋण लिएर विलासी वस्तु खरिद गर्नु",
        "Taking consumer loans to buy luxury status symbols",
      ),
      optText(
        "b",
        "आवश्यकता (Needs) र चाहना (Wants) छुट्याई बजेट बनाउनु, नियमित बचत गर्नु र सन्तुलित जीवन जिउनु",
        "Separating Needs from Wants, budgeting, saving regularly, and living sustainably",
      ),
      optText(
        "c",
        "स्वास्थ्य जाँच र पोषण पूरै बेवास्ता गरी पैसा थुपार्नु",
        "Neglecting basic nutrition and health to hoard idle cash",
      ),
      optText(
        "d",
        "सबै आय उच्च जोखिमको जुवा वा अनौपचारिक सट्टेबाजीमा लगाउनु",
        "Risking all income on unregulated gambling or speculation",
      ),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "देखावटी उपभोग (Conspicuous Consumption) ले ऋण सङ्कट र मानसिक तनाव निम्त्याउँछ।",
        en: "Debt-driven conspicuous consumption undermines both financial security and well-being.",
      },
      c: {
        ne: "मितव्ययिता भनेको कन्जुस्याइँ गरी स्वास्थ्य बिगार्नु होइन, सन्तुलित उपयोग गर्नु हो।",
        en: "Prudence does not mean depriving essential nutrition or preventive healthcare.",
      },
      d: {
        ne: "जुवा र सट्टेबाजी आर्थिक अनुशासन र सामाजिक कल्याणविपरीत छन्।",
        en: "Speculative gambling destroys household savings and stability.",
      },
    },
    explanation: {
      ne: "**आवश्यकता (Needs) र चाहना (Wants)** को विवेकपूर्ण वर्गीकरण, बचत र स्वस्थ जीवनशैली नै दिगो मितव्ययिता हो।",
      en: "Distinguishing **Needs vs. Wants**, budgeting, saving, and balanced health habits form sustainable prudence.",
    },
  },

  // ── Class 11 Compulsory English (17–24: c,d,a,b,d,a,b,c) ─────────────────────────────────
  {
    nodeCode: "c11-eng-lang-lit",
    title: "Wave 40 NEB 11 Set 2 #17 — Modal of past logical impossibility (can't have)",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "english", "grammar", "modals"],
    ne: 'तर्कसङ्गत असम्भवता दर्शाउने सही विकल्प छान्नुहोस्: "Ramesh was in Janakpur all morning; he ________ attended the Biratnagar meeting at 10 AM."',
    en: 'Choose the right modal of past deduction: "Ramesh was in Janakpur all morning; he ________ attended the Biratnagar meeting at 10 AM."',
    options: [
      optText("a", "must have", "must have"),
      optText("b", "should have", "should have"),
      optText("c", "can't have", "can't have"),
      optText("d", "needn't have", "needn't have"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`must have` त घटना पक्कै भएको थियो भन्ने बलियो सकारात्मक अनुमानमा प्रयोग हुन्छ।",
        en: "`must have` expresses strong certainty that something DID happen.",
      },
      b: {
        ne: "`should have` ले अधुरो कर्तव्य वा पश्चात्ताप जनाउँछ, तार्किक असम्भवता होइन।",
        en: "`should have` indicates unfulfilled obligation or regret, not logical impossibility.",
      },
      d: {
        ne: "`needn't have` को अर्थ 'गर्नु आवश्यक थिएन तर गरियो' भन्ने हुन्छ।",
        en: "`needn't have` means an action occurred unnecessarily.",
      },
    },
    explanation: {
      ne: "भूतकालको घटना तार्किक रूपमा असम्भव भएको बुझाउन **`can't have` + V3** (वा `couldn't have`) प्रयोग गरिन्छ।",
      en: "**`can't have` + past participle** expresses logical certainty that a past action did not occur.",
    },
  },
  {
    nodeCode: "c11-eng-lang-lit",
    title: "Wave 40 NEB 11 Set 2 #18 — Mandative Subjunctive after 'imperative that'",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "english", "grammar", "subjunctive"],
    ne: 'सही Mandative Subjunctive रूप छान्नुहोस्: "The principal insisted that every applicant ________ the medical certificate by Friday."',
    en: 'Select the formal subjunctive verb form: "The principal insisted that every applicant ________ the medical certificate by Friday."',
    options: [
      optText("a", "submits", "submits"),
      optText("b", "submitted", "submitted"),
      optText("c", "will submit", "will submit"),
      optText("d", "submit", "submit"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`insisted that / imperative that` पछि एकवचन कर्ता भए पनि `-s/-es` थपिँदैन।",
        en: "Mandative subjunctive drops the 3rd-person singular `-s` ending.",
      },
      b: {
        ne: "यहाँ वास्तविक भूतकाल होइन, आदेशात्मक आवश्यकता (Subjunctive) जनाइएकाले आधार रूप `submit` हुन्छ।",
        en: "The mandative clause takes the bare infinitive `submit`, not past tense `submitted`.",
      },
      c: {
        ne: "`insisted` भूतकालसँगै भविष्य बुझाउन मानक औपचारिक अंग्रेजीमा `will` को सट्टा bare infinitive राखिन्छ।",
        en: "Formal mandative clauses after `insist that` use the bare base verb without `will`.",
      },
    },
    explanation: {
      ne: "`insist / demand / suggest / imperative + that` पछि कर्ता जेसुकै भए पनि **Base Infinitive (`submit`)** प्रयोग गरिन्छ।",
      en: "Mandative subjunctive uses the bare verb (**`submit`**) regardless of subject number or main-clause tense.",
    },
  },
  {
    nodeCode: "c11-eng-lang-lit",
    title: "Wave 40 NEB 11 Set 2 #19 — Negative adverbial inversion ('Seldom')",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "english", "grammar", "inversion"],
    ne: 'वाक्यको सुरुमा `Seldom` आउँदा सही पदक्रम (Subject-Auxiliary Inversion) कुन हुन्छ? "Seldom ________ such clear winter views of Mt. Machhapuchhre."',
    en: 'Choose the correct inverted clause after `Seldom`: "Seldom ________ such clear winter views of Mt. Machhapuchhre."',
    options: [
      optText("a", "have tourists witnessed", "have tourists witnessed"),
      optText("b", "tourists have witnessed", "tourists have witnessed"),
      optText("c", "did tourists witnessed", "did tourists witnessed"),
      optText("d", "tourists witness did", "tourists witness did"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "वाक्यको सुरुमा `Seldom/Never/Hardly` आउँदा सहायक क्रिया कर्ताभन्दा अगाडि आउनुपर्छ।",
        en: "Negative front-adverbials require subject-auxiliary inversion.",
      },
      c: {
        ne: "`did` सँग V1 (`witness`) प्रयोग हुन्छ, V2/V3 (`witnessed`) होइन।",
        en: "`did` cannot pair with past/past-participle `witnessed`.",
      },
      d: {
        ne: "यो व्याकरणिक पदक्रम अशुद्ध छ।",
        en: "Word order `tourists witness did` is ungrammatical.",
      },
    },
    explanation: {
      ne: "`Seldom`, `Rarely`, `Never` जस्ता नकारात्मक क्रियाविशेषण अगाडि आउँदा **सहायक क्रिया + कर्ता (`have tourists witnessed`)** पदक्रम हुन्छ।",
      en: "Negative adverbials like `Seldom` at clause start trigger inversion: **Auxiliary + Subject (`have tourists witnessed`)**.",
    },
  },
  {
    nodeCode: "c11-eng-lang-lit",
    title: "Wave 40 NEB 11 Set 2 #20 — Passive Causative ('have + object + V3')",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "english", "grammar", "causative"],
    ne: 'सही Causative वाक्य पूरा गर्नुहोस्: "Before the monsoon arrived, our grandfather had the leaking tin roof ________ by skilled carpenters."',
    en: 'Complete the causative structure: "Before the monsoon arrived, our grandfather had the leaking tin roof ________ by skilled carpenters."',
    options: [
      optText("a", "repair", "repair"),
      optText("b", "repaired", "repaired"),
      optText("c", "to repair", "to repair"),
      optText("d", "repairing", "repairing"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`have + [निर्जीव वस्तु] + V1` मिल्दैन; छानो अरूबाट मर्मत गरिएकोले V3 आउँछ।",
        en: "Because `the leaking tin roof` receives the action, bare `repair` is incorrect.",
      },
      c: {
        ne: "`get + person + to V1` हुन्छ, `have + object` सँग `to repair` हुँदैन।",
        en: "`have` does not take a `to`-infinitive in passive causative structures.",
      },
      d: {
        ne: "`repaired` (V3) ले कार्य सम्पन्न गराइएको बुझाउँछ; `repairing` अपूर्ण सक्रिय अर्थ दिन्छ।",
        en: "`repairing` makes the inanimate roof perform the repair rather than receive it.",
      },
    },
    explanation: {
      ne: "कसैबाट काम गराउँदा **`have/get + Object + Past Participle (V3)`** अर्थात् **`repaired`** प्रयोग हुन्छ।",
      en: "Passive causatives follow **`have/get + object + past participle (V3)`** (`had the roof repaired`).",
    },
  },
  {
    nodeCode: "c11-eng-lang-lit",
    title: "Wave 40 NEB 11 Set 2 #21 — Discourse markers of concession vs result",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "english", "cohesion", "discourse-markers"],
    ne: 'अर्थ अनुसार सही संयोजक छान्नुहोस्: "The mountain pass was blocked by heavy snow; ________, the medical relief team reached the village on foot."',
    en: 'Choose the accurate discourse marker: "The mountain pass was blocked by heavy snow; ________, the medical relief team reached the village on foot."',
    options: [
      optText("a", "consequently", "consequently"),
      optText("b", "moreover", "moreover"),
      optText("c", "therefore", "therefore"),
      optText("d", "nevertheless", "nevertheless"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`consequently` ले परिणाम जनाउँछ, तर यहाँ हिउँले बाटो छेके तापनि टोली पुग्यो भन्ने विरोधाभास छ।",
        en: "`consequently` indicates cause-and-effect result rather than overcoming an obstacle.",
      },
      b: {
        ne: "`moreover` ले थप समर्थनकारी जानकारी जोड्छ, विपरीत परिणाम होइन।",
        en: "`moreover` adds supporting points, not contrast.",
      },
      c: {
        ne: "हिमपात हुनु टोली गाउँ पुग्नुको कारण (`therefore`) होइन।",
        en: "Road blockage did not cause them to arrive; they succeeded despite it.",
      },
    },
    explanation: {
      ne: "बाधा हुँदाहुँदै पनि काम सफल भएको विरोधाभासपूर्ण सन्दर्भमा **`nevertheless`** (तथापि) प्रयोग गरिन्छ।",
      en: "**`nevertheless`** signals contrast/concession when an outcome occurs despite an obstacle.",
    },
  },
  {
    nodeCode: "c11-eng-lang-lit",
    title: "Wave 40 NEB 11 Set 2 #22 — Tense preservation in reported scientific truth",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "english", "grammar", "reported-speech"],
    ne: 'Indirect Speech मा रूपान्तरण गर्नुहोस्: The geography teacher said, "Water boils at a lower temperature on Mt. Everest."',
    en: 'Convert into standard Indirect Speech: The geography teacher said, "Water boils at a lower temperature on Mt. Everest."',
    options: [
      optText(
        "a",
        "The geography teacher said that water boils at a lower temperature on Mt. Everest.",
        "The geography teacher said that water boils at a lower temperature on Mt. Everest.",
      ),
      optText(
        "b",
        "The geography teacher told water will boil at a lower temperature on Mt. Everest.",
        "The geography teacher told water will boil at a lower temperature on Mt. Everest.",
      ),
      optText(
        "c",
        "The geography teacher asked whether water had boiled on Mt. Everest.",
        "The geography teacher asked whether water had boiled on Mt. Everest.",
      ),
      optText(
        "d",
        "The geography teacher said if water was boiling on Mt. Everest.",
        "The geography teacher said if water was boiling on Mt. Everest.",
      ),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`told` पछि कर्म (object: e.g. us) चाहिन्छ र वैज्ञानिक तथ्यमा `will` बदलिँदैन।",
        en: "`told` requires a personal object, and scientific facts do not shift into future `will`.",
      },
      c: {
        ne: "मूल वाक्य प्रश्न होइन, त्यसैले `asked whether` प्रयोग गर्न मिल्दैन।",
        en: "The original sentence is declarative, not a yes/no question.",
      },
      d: {
        ne: "अर्को वाक्यले निरन्तरता वा शर्तको गलत अर्थ दिन्छ।",
        en: "`said if water was boiling` distorts a declarative scientific fact into an indirect question.",
      },
    },
    explanation: {
      ne: "वैज्ञानिक नियम र सार्वभौम सत्य (Universal Truth) अप्रत्यक्ष कथनमा पनि **Simple Present (`boils`)** नै रहन्छ।",
      en: "Universal scientific truths retain the **Simple Present (`boils`)** in indirect speech even after a past reporting verb.",
    },
  },
  {
    nodeCode: "c11-eng-lang-lit",
    title: "Wave 40 NEB 11 Set 2 #23 — Literary Device: Dramatic Irony",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "english", "literature", "literary-devices"],
    ne: "कथा वा नाटकमा जब दर्शक/पाठकलाई कुनै गम्भीर सत्य पहिले नै थाहा हुन्छ तर मञ्चको पात्र त्यसबाट अनभिज्ञ रहन्छ, त्यस साहित्यिक शैलीलाई के भनिन्छ?",
    en: "In drama or fiction, what literary device occurs when the audience knows a crucial truth that the character on stage does not?",
    options: [
      optText("a", "ओनोम्याटोपिया (Onomatopoeia)", "Onomatopoeia"),
      optText("b", "ड्राम्याटिक आइरनी (Dramatic Irony)", "Dramatic Irony"),
      optText("c", "एलिटरेशन (Alliteration)", "Alliteration"),
      optText("d", "सिमिली (Simile)", "Simile"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "ओनोम्याटोपिया भनेको ध्वनि अनुकरणात्मक शब्द (जस्तै *buzz, hiss*) हो।",
        en: "Onomatopoeia refers to sound-imitating words such as *buzz* or *bang*.",
      },
      c: {
        ne: "एलिटरेशन भनेको नजिकका शब्दमा व्यञ्जन ध्वनि दोहोरिनु (अनुप्रास) हो।",
        en: "Alliteration is repetition of initial consonant sounds across neighboring words.",
      },
      d: {
        ne: "सिमिली (उपमा) भनेको `like/as` प्रयोग गरी गरिने तुलना हो।",
        en: "A simile compares two unlike things explicitly using `like` or `as`.",
      },
    },
    explanation: {
      ne: "**Dramatic Irony** मा पाठक/दर्शकको ज्ञान र पात्रको अनभिज्ञताबीचको खाडलले तनाव वा करुणा पैदा गर्छ।",
      en: "**Dramatic Irony** creates tension or pathos through the gap between audience knowledge and a character's ignorance.",
    },
  },
  {
    nodeCode: "c11-eng-lang-lit",
    title: "Wave 40 NEB 11 Set 2 #24 — Non-defining relative clause comma and 'which'",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "english", "grammar", "relative-clauses"],
    ne: "व्याकरण र विरामचिह्न (Punctuation) को दृष्टिले कुन Non-defining Relative Clause वाक्य पूर्ण शुद्ध छ?",
    en: "Which sentence uses a Non-defining Relative Clause with completely accurate grammar and punctuation?",
    options: [
      optText(
        "a",
        "Lumbini that is the birthplace of Lord Buddha attracts pilgrims worldwide.",
        "Lumbini that is the birthplace of Lord Buddha attracts pilgrims worldwide.",
      ),
      optText(
        "b",
        "Lumbini, that is the birthplace of Lord Buddha, attracts pilgrims worldwide.",
        "Lumbini, that is the birthplace of Lord Buddha, attracts pilgrims worldwide.",
      ),
      optText(
        "c",
        "Lumbini, which is the birthplace of Lord Buddha, attracts pilgrims worldwide.",
        "Lumbini, which is the birthplace of Lord Buddha, attracts pilgrims worldwide.",
      ),
      optText(
        "d",
        "Lumbini which is the birthplace of Lord Buddha, attracts pilgrims worldwide.",
        "Lumbini which is the birthplace of Lord Buddha, attracts pilgrims worldwide.",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "अद्वितीय नाम ('Lumbini') मा अतिरिक्त जानकारी दिन अल्पविरामसहित Non-defining उपवाक्य आउँछ।",
        en: "Proper nouns take non-defining clauses set off by commas.",
      },
      b: {
        ne: "Non-defining (अल्पविरामसहितको) सापेक्ष उपवाक्यमा `that` कहिल्यै प्रयोग हुँदैन, `which/who` राखिन्छ।",
        en: "`that` cannot be used inside a comma-enclosed non-defining clause.",
      },
      d: {
        ne: "अल्पविराम केवल एकातिर मात्र राखेर Non-defining उपवाक्य छुट्याउन मिल्दैन।",
        en: "A mid-sentence non-defining clause requires paired commas before and after it.",
      },
    },
    explanation: {
      ne: "विशिष्ट नाम (`Lumbini`) पछि दुवैतिर अल्पविराम (Commas) र **`which`** (न कि `that`) प्रयोग गरिनु शुद्ध नियम हो।",
      en: "Non-defining clauses modifying proper nouns require **paired commas** and **`which`/`who`** (never `that`).",
    },
  },

  // ── Class 11 Compulsory Nepali (25–32: d,a,b,c,b,c,d,a) ──────────────────────────────────
  {
    nodeCode: "c11-nep-sahitya",
    title: "Wave 40 NEB 11 Set 2 #25 — कारक र विभक्ति (करण कारक पहिचान)",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "nepali", "vyakaran", "karak"],
    ne: "\"किसानले हँसियाले धान काट्यो।\" यस वाक्यमा रेखांकित शब्द 'हँसियाले' कुन कारक अन्तर्गत पर्छ?",
    en: 'In the Nepali sentence "किसानले हँसियाले धान काट्यो", which grammatical case (*Karak*) does "हँसियाले" denote?',
    options: [
      optText("a", "कर्ता कारक", "Karta Karak (Nominative)"),
      optText("b", "कर्म कारक", "Karma Karak (Accusative)"),
      optText("c", "अपादान कारक", "Apadan Karak (Ablative)"),
      optText("d", "करण कारक (साधन)", "Karan Karak (Instrumental)"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "क्रिया सम्पन्न गर्ने व्यक्ति 'किसानले' कर्ता कारक हो, औजार होइन।",
        en: "'किसानले' is the agent (Karta), whereas 'हँसियाले' is the tool.",
      },
      b: {
        ne: "क्रियाको फल पर्ने वस्तु 'धान' कर्म कारक हो।",
        en: "'धान' is the direct object (Karma).",
      },
      c: {
        ne: "अपादान कारकले 'बाट/देखि' अलग हुने वा छुट्टिने भाव जनाउँछ।",
        en: "Apadan Karak expresses separation ('from').",
      },
    },
    explanation: {
      ne: "क्रिया सम्पन्न गर्न प्रयोग गरिने साधन वा माध्यम (**'हँसियाले'**) सधैं **करण कारक (Instrumental Case)** हुन्छ।",
      en: "The tool or instrument ('हँसियाले') used to perform the action is always **Karan Karak**.",
    },
  },
  {
    nodeCode: "c11-nep-sahitya",
    title: "Wave 40 NEB 11 Set 2 #26 — समास पहिचान (बहुव्रीहि समास)",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "nepali", "vyakaran", "samas"],
    ne: "'चन्द्रशेखर' (चन्द्रमा छ शेखर अर्थात् शिरमा जसको — शिवजी) र 'लम्बोदर' कुन समासका उदाहरण हुन्?",
    en: "In Nepali grammar, to which compound (*Samas*) class do 'चन्द्रशेखर' (Moon-crested Shiva) and 'लम्बोदर' (Ganesh) belong?",
    options: [
      optText("a", "बहुव्रीहि समास", "Bahubrihi Samas"),
      optText("b", "द्वन्द्व समास", "Dvandva Samas"),
      optText("c", "अव्ययीभाव समास", "Avyayibhav Samas"),
      optText("d", "तत्पुरुष समास", "Tatpurush Samas"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "द्वन्द्व समासमा 'आमाबुबा' जस्तै दुवै पद बराबर प्रधान हुन्छन्।",
        en: "Dvandva compounds coordinate both constituent words equally (e.g., आमाबुबा).",
      },
      c: {
        ne: "अव्ययीभाव समासमा अगाडि उपसर्ग वा अव्यय (जस्तै 'यथाशक्ति', 'प्रतिदिन') प्रधान हुन्छ।",
        en: "Avyayibhav starts with an indeclinable prefix/adverbial (e.g., प्रतिदिन).",
      },
      d: {
        ne: "तत्पुरुष समासमा दोस्रो पद प्रधान भई विभक्ति लोप हुन्छ, तर विशेष तेस्रो अर्थ दिँदैन।",
        en: "Tatpurush highlights the second noun rather than pointing to a distinct third entity.",
      },
    },
    explanation: {
      ne: "दुवै पदभन्दा बाहिरको विशेष अर्थ (अन्य पद प्रधान: शिव, गणेश) बुझाउने समासलाई **बहुव्रीहि समास** भनिन्छ।",
      en: "A compound whose meaning refers to an external third entity (Shiva, Ganesh) is **Bahubrihi Samas**.",
    },
  },
  {
    nodeCode: "c11-nep-sahitya",
    title: "Wave 40 NEB 11 Set 2 #27 — कृदन्त र तद्धित शब्द निर्माण भेद",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "nepali", "vyakaran", "pratyaya"],
    ne: "धातु (क्रियामूल) मा प्रत्यय लागेर बनेको 'पढाइ' र नाम शब्दमा प्रत्यय लागेर बनेको 'नेपाली' क्रमशः के–के हुन्?",
    en: "In Nepali morphology, 'पढाइ' (from verb root पढ्) and 'नेपाली' (from noun नेपाल) are examples of which pair of suffixed derivatives?",
    options: [
      optText("a", "तद्धित र कृदन्त", "Taddhit and Kridanta"),
      optText("b", "कृदन्त र तद्धित", "Kridanta and Taddhit"),
      optText("c", "दुवै उपसर्गयुक्त शब्द", "Both prefix-derived Upsarga words"),
      optText("d", "दुवै अनुकरणात्मक शब्द", "Both onomatopoeic words"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "क्रम उल्टो छ; धातुबाट बन्ने कृदन्त ('पढाइ') र नाम/विशेषणबाट बन्ने तद्धित ('नेपाली') हो।",
        en: "The order is reversed: Kridanta attaches to verb roots, Taddhit to nouns/adjectives.",
      },
      c: {
        ne: "यी पछाडि जोडिने प्रत्यय (Suffix) बाट बनेका हुन्, अगाडि लाग्ने उपसर्ग होइनन्।",
        en: "Both words are formed via suffixes (*Pratyaya*), not prefixes.",
      },
      d: {
        ne: "'चिरबिर', 'टपक्क' जस्ता शब्द अनुकरणात्मक हुन्।",
        en: "Onomatopoeic words imitate sounds or states directly.",
      },
    },
    explanation: {
      ne: "क्रिया धातु + प्रत्यय = **कृदन्त** (`पढ् + आइ = पढाइ`); नाम/सर्वनाम/विशेषण + प्रत्यय = **तद्धित** (`नेपाल + ई = नेपाली`)।",
      en: "Verb root + suffix = **Kridanta** (`पढाइ`); Nominal stem + suffix = **Taddhit** (`नेपाली`).",
    },
  },
  {
    nodeCode: "c11-nep-sahitya",
    title: "Wave 40 NEB 11 Set 2 #28 — मोतीराम भट्ट र नेपाली गजल-जीवनी परम्परा",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "nepali", "sahitya", "motiram-bhatta"],
    ne: "माध्यमिक कालीन नेपाली साहित्यमा शृङ्गारिक गजल धारा भित्र्याउने र आदिकवि भानुभक्तको प्रथम जीवनी लेख्ने साहित्यकार को हुन्?",
    en: "Who pioneered Nepali Ghazal poetry in the *Shringarik* era and authored the first biography of Adikavi Bhanubhakta Acharya?",
    options: [
      optText("a", "लक्ष्मीप्रसाद देवकोटा", "Laxmi Prasad Devkota"),
      optText("b", "लेखनाथ पौड्याल", "Lekhnath Paudyal"),
      optText("c", "युवाकवि मोतीराम भट्ट", "Yuvakavi Motiram Bhatta"),
      optText("d", "माधवप्रसाद घिमिरे", "Madhav Prasad Ghimire"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "देवकोटा आधुनिक नेपाली स्वच्छन्दतावादी धाराका महाकवि हुन्।",
        en: "Devkota led the modern Romantic (*Swachhandatavadi*) wave later.",
      },
      b: {
        ne: "कविशिरोमणि लेखनाथ पौड्याल परिष्कारवादी/नैतिक कविताका प्रवर्तक हुन्।",
        en: "Lekhnath Paudyal led the classical/moralistic *Parishkarvadi* trend.",
      },
      d: {
        ne: "राष्ट्रकवि माधवप्रसाद घिमिरे 'गौरी' शोककाव्यका रचयिता हुन्।",
        en: "Madhav Prasad Ghimire is celebrated for *Gauri* and modern lyrical poetry.",
      },
    },
    explanation: {
      ne: "**मोतीराम भट्ट** (वि.सं. १९२३–१९५३) ले नेपालीमा **गजल**, समालोचना र *भानुभक्तको जीवनचरित्र* सुरु गरी माध्यमिक कालको नेतृत्व गरे।",
      en: "**Motiram Bhatta** pioneered Nepali **Ghazals**, literary criticism, and *Bhanubhaktako Jivancharitra*, anchoring the Medieval Era.",
    },
  },
  {
    nodeCode: "c11-nep-sahitya",
    title: "Wave 40 NEB 11 Set 2 #29 — मुनामदन खण्डकाव्य र झ्याउरे लोकछन्द",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "nepali", "sahitya", "devkota"],
    ne: "महाकवि लक्ष्मीप्रसाद देवकोटाको कालजयी कृति 'मुनामदन' कुन लोकप्रिय नेपाली लोकछन्दमा रचिएको खण्डकाव्य हो?",
    en: "In which traditional Nepali folk meter (*Lokchhanda*) did Mahakavi Laxmi Prasad Devkota compose his masterpiece *Muna Madan*?",
    options: [
      optText("a", "शार्दूलविक्रीडित छन्द", "Shardulvikridit meter"),
      optText("b", "झ्याउरे छन्द (१६ अक्षरे लोकलय)", "Jhyaure meter (16-syllable folk meter)"),
      optText("c", "स्रग्धरा छन्द", "Sragdhara meter"),
      optText("d", "मुक्तक गद्य लय", "Free prose verse"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "शार्दूलविक्रीडित भानुभक्तीय रामायण र लेखनाथका कतिपय कृतिमा प्रयोग भएको शास्त्रीय वार्णिक छन्द हो।",
        en: "Shardulvikridit is a 19-syllable classical Sanskrit meter used by Bhanubhakta.",
      },
      c: {
        ne: "स्रग्धरा २१ अक्षरे शास्त्रीय संस्कृत छन्द हो।",
        en: "Sragdhara is a 21-syllable classical meter.",
      },
      d: {
        ne: "'मुनामदन' गद्य कविता नभई लयात्मक १६ अक्षरे लोकछन्दमा छ।",
        en: "*Muna Madan* is strictly metrical folk verse, not free prose.",
      },
    },
    explanation: {
      ne: "देवकोटाले संस्कृत शास्त्रीय छन्द छोडेर जनजिब्रोको १६ अक्षरे **झ्याउरे छन्द** मा *मुनामदन* (वि.सं. १९९२) रची मानवतावाद स्थापित गरे।",
      en: "Devkota elevated the 16-syllable Nepali **Jhyaure folk meter** in *Muna Madan* (1935) to classical literary status.",
    },
  },
  {
    nodeCode: "c11-nep-sahitya",
    title: "Wave 40 NEB 11 Set 2 #30 — वाच्य पहिचान र परिवर्तन (कर्मवाच्य)",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "nepali", "vyakaran", "vachya"],
    ne: '"कविता प्रतियोगितामा छात्राले सुन्दर कविता सुनाइन्।" यस कर्तृवाच्य वाक्यलाई शुद्ध कर्मवाच्य (Passive Voice) मा बदल्दा कुन हुन्छ?',
    en: 'Transform into grammatically accurate Nepali *Karmavachya* (Passive Voice): "छात्राले सुन्दर कविता सुनाइन्।"',
    options: [
      optText("a", "छात्रा कविता सुनाउँछिन्।", "छात्रा कविता सुनाउँछिन्।"),
      optText("b", "छात्राद्वारा कविता सुनाए।", "छात्राद्वारा कविता सुनाए।"),
      optText("c", "छात्राद्वारा सुन्दर कविता सुनाइयो।", "छात्राद्वारा सुन्दर कविता सुनाइयो।"),
      optText("d", "कविताले छात्रालाई सुन्यो।", "कविताले छात्रालाई सुन्यो।"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "यहाँ अझै कर्ता प्रधान कर्तृवाच्य नै छ र काल पनि बदलियो।",
        en: "This remains active voice (*Kartrivachya*) and alters tense.",
      },
      b: {
        ne: "कर्मवाच्यमा क्रिया धातुमा `-इ` जोडिएर कर्म (कविता — एकवचन अमानवीय) अनुसार `सुनाइयो` हुनुपर्छ।",
        en: "The verb must adopt passive `-इ` stem and agree with singular 'कविता' (`सुनाइयो`).",
      },
      d: {
        ne: "यसले वाक्यको कर्ता र कर्म नै उल्ट्याएर अर्थ अनर्थ पारेको छ।",
        en: "This swaps subject and object, reversing meaning nonsensically.",
      },
    },
    explanation: {
      ne: "कर्मवाच्य बनाउँदा कर्तामा `द्वारा/बाट`, धातुमा `-इ` प्रत्यय (`सुना + इ + यो = सुनाइयो`) र काल यथावत् राखिन्छ।",
      en: "Passive conversion attaches `द्वारा/बाट` to the agent, adds `-इ` to the verb root (`सुनाइयो`), and preserves tense.",
    },
  },
  {
    nodeCode: "c11-nep-sahitya",
    title: "Wave 40 NEB 11 Set 2 #31 — बालकृष्ण सम र आधुनिक नेपाली नाट्य परम्परा",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "nepali", "sahitya", "balkrishna-sama"],
    ne: "'मुकुन्द–इन्दिरा', 'प्रह्लाद' र 'प्रेमपिण्ड' जस्ता प्रसिद्ध नाटक लेखी नेपाली नाट्य सम्राटको उपाधि पाएका साहित्यकार को हुन्?",
    en: "Which playwright authored *Mukunda-Indira*, *Prahlad*, and *Prempinda*, earning the title 'Natya Samrat' (Emperor of Nepali Drama)?",
    options: [
      optText("a", "विजय मल्ल", "Vijay Malla"),
      optText("b", "गोपालप्रसाद रिमाल", "Gopal Prasad Rimal"),
      optText("c", "भीमनिधि तिवारी", "Bhimnidhi Tiwari"),
      optText("d", "बालकृष्ण सम", "Balkrishna Sama"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "विजय मल्ल मनोवैज्ञानिक नाटक (*कोही किन बर्बाद होस्*) का लागि प्रसिद्ध छन्।",
        en: "Vijay Malla is known for psychological plays like *Kohi Kina Barbad Hos*.",
      },
      b: {
        ne: "गोपालप्रसाद रिमाल आधुनिक गद्य कविता र 'मसान' नाटकका लेखक हुन्।",
        en: "Gopal Prasad Rimal pioneered prose poetry and wrote *Masan*.",
      },
      c: {
        ne: "भीमनिधि तिवारी सामाजिक र एकाङ्की नाटककार हुन्, तर 'मुकुन्द–इन्दिरा' का लेखक होइनन्।",
        en: "Bhimnidhi Tiwari was an acclaimed dramatist, though not the author of *Mukunda-Indira*.",
      },
    },
    explanation: {
      ne: "**नाट्य सम्राट बालकृष्ण सम** ले वि.सं. १९९४ मा मौलिक सामाजिक नाटक *मुकुन्द–इन्दिरा* बाट आधुनिक नेपाली नाट्यकला उत्कर्षमा पुर्‍याए।",
      en: "**Balkrishna Sama** inaugurated modern Nepalese drama with *Mukunda-Indira* (1937), earning the honorific *Natya Samrat*.",
    },
  },
  {
    nodeCode: "c11-nep-sahitya",
    title: "Wave 40 NEB 11 Set 2 #32 — अलङ्कार पहिचान (उपमा अलङ्कार)",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "nepali", "sahitya", "alankar"],
    ne: "\"सगरमाथाको शिखर चाँदीको मुकुट झैँ टल्कियो।\" यस पङ्क्तिमा 'चाँदीको मुकुट झैँ' अभिव्यक्तिले कुन अर्थालङ्कार जनाउँछ?",
    en: 'In the poetic line "सगरमाथाको शिखर चाँदीको मुकुट झैँ टल्कियो", which figure of speech (*Alankar*) is signaled by "झैँ"?',
    options: [
      optText("a", "उपमा अलङ्कार", "Upama Alankar (Simile)"),
      optText("b", "रूपक अलङ्कार", "Rupak Alankar (Metaphor)"),
      optText("c", "श्लेष अलङ्कार", "Shlesh Alankar (Pun)"),
      optText("d", "अनुप्रास अलङ्कार", "Anupras Alankar (Alliteration)"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "रूपक अलङ्कारमा 'झैँ/जस्तै/सरी' वाचक शब्द नराखी सीधा अभेद आरोप ('सगरमाथा चाँदीको मुकुट हो') गरिन्छ।",
        en: "Rupak omits comparative markers (`झैँ/जस्तै`) to equate two objects directly.",
      },
      c: {
        ne: "श्लेष अलङ्कारमा एउटै शब्दबाट दुई वा बढी अर्थ निस्कन्छ।",
        en: "Shlesh relies on double meanings (pun) in a single word.",
      },
      d: {
        ne: "अनुप्रास शब्दालङ्कार हो जसमा एउटै वर्ण बारम्बार दोहोरिन्छ।",
        en: "Anupras is a sound-based repetition of consonants/vowels.",
      },
    },
    explanation: {
      ne: "उपमेय (शिखर), उपमान (चाँदीको मुकुट), वाचक शब्द (`झैँ/जस्तै/सरी`) र समान धर्म (`टल्कियो`) हुने हुँदा यो **उपमा अलङ्कार** हो।",
      en: "Presence of subject, standard of comparison, explicit marker (`झैँ`), and shared quality defines **Upama Alankar**.",
    },
  },
];

/**
 * Wave 40 NEB Class 12 Humanities, Languages, Business & Social Studies Set 2 Bank (28 bilingual MCQs).
 * Distribution: 7 Business Studies, 7 Social Studies, 7 English, 7 Nepali
 * | 6 Easy, 12 Medium, 10 Hard | exact 7a / 7b / 7c / 7d.
 */
export const WAVE40_NEB12_BOARD_SET2_QUESTIONS: BankQuestionSpec[] = [
  // ── Class 12 Business Studies (1–7: a,b,c,d,a,b,c) ──────────────────────────────────────
  {
    nodeCode: "c12-bus-01-nature-of-management",
    title: "Wave 40 NEB 12 Set 2 #1 — Henri Fayol Unity of Command vs Unity of Direction",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "business", "management-principles", "fayol"],
    ne: "हेनरी फेयोलको व्यवस्थापन सिद्धान्त 'आदेशको एकता (Unity of Command)' ले संगठनमा के कुरा सुनिश्चित गर्छ?",
    en: "In Henri Fayol's 14 principles of management, what does 'Unity of Command' mandate?",
    options: [
      optText(
        "a",
        "प्रत्येक कर्मचारीले एक समयमा एकमात्र माथिल्लो अधिकारीबाट आदेश प्राप्त गरी उसैप्रति उत्तरदायी हुनुपर्छ",
        "Every subordinate should receive orders from and report to only one immediate superior",
      ),
      optText(
        "b",
        "एउटै उद्देश्य भएका सबै विभागको एउटै प्रमुख र एउटै योजना हुनुपर्छ",
        "A group of activities sharing the same objective must share one plan and head",
      ),
      optText(
        "c",
        "सबै निर्णय शीर्ष व्यवस्थापनमै केन्द्रीकृत गरिनुपर्छ",
        "All authority must remain centralized strictly at the top board",
      ),
      optText("d", "कर्मचारीको तलब सबै विभागमा बराबर हुनुपर्छ", "All departments must receive identical salaries"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "समान उद्देश्यका कार्यलाई एउटै योजनामा राख्नु 'निर्देशनको एकता (Unity of Direction)' हो, आदेशको एकता होइन।",
        en: "One head and one plan per objective is 'Unity of Direction', whereas one boss per subordinate is 'Unity of Command'.",
      },
      c: {
        ne: "त्यो केन्द्रीकरण (Centralization) सम्बन्धी सिद्धान्त हो।",
        en: "Concentrating authority at top tier is Centralization.",
      },
      d: {
        ne: "पारिश्रमिक निष्पक्ष र कामअनुसार (Fair Remuneration) हुनुपर्छ।",
        en: "Fayol prescribed fair remuneration, not uniform flat pay.",
      },
    },
    explanation: {
      ne: "**Unity of Command** ले दोहोरो कमान्ड (Dual Subordination) बाट आउने अन्योल र अनुशासनहीनता रोक्छ।",
      en: "**Unity of Command** prevents confusion and conflicting loyalties caused by dual reporting lines.",
    },
  },
  {
    nodeCode: "c12-bus-03-planning",
    title: "Wave 40 NEB 12 Set 2 #2 — Standing Plans vs Single-Use Plans",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "business", "planning"],
    ne: "सङ्गठनमा बारम्बार दोहोरिने नियमित परिस्थितिहरूको मार्गदर्शनका लागि बनाइने 'स्थायी योजना (Standing Plans)' भित्र कुन–कुन पर्दछन्?",
    en: "Which set consists exclusively of 'Standing Plans' built to guide recurring organizational decisions?",
    options: [
      optText(
        "a",
        "बजेट, वार्षिक परियोजना र विशेष मेला कार्यक्रम",
        "Budgets, annual projects, and one-off trade fair programs",
      ),
      optText(
        "b",
        "नीति (Policies), कार्यविधि (Procedures) र नियम (Rules)",
        "Policies, Procedures, and Rules",
      ),
      optText("c", "नगद प्रवाह बजेट र पूँजीगत परियोजना", "Cash budgets and capital construction programs"),
      optText("d", "केवल आकस्मिक सङ्कटकालीन बजेट", "Ad-hoc emergency relief budgets alone"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "बजेट, परियोजना र कार्यक्रम निश्चित लक्ष्य पूरा भएपछि समाप्त हुने एकल–उपयोग (Single-use) योजना हुन्।",
        en: "Budgets, projects, and programs are Single-use plans retired once completed.",
      },
      c: {
        ne: "नगद बजेट र पूँजी परियोजना निश्चित अवधि वा कामका लागि मात्र बनाइने Single-use योजना हुन्।",
        en: "Cash budgets and capital projects are finite single-use plans.",
      },
      d: {
        ne: "आकस्मिक बजेट एकल–उपयोग वा आकस्मिक प्रकृतिको हुन्छ।",
        en: "One-time relief budgets are not ongoing standing frameworks.",
      },
    },
    explanation: {
      ne: "**नीति (Policy)**, **कार्यविधि (Procedure)**, **विधि (Method)** र **नियम (Rule)** दोहोरिरहने निर्णयका **Standing Plans** हुन्।",
      en: "**Policies, Procedures, Methods, and Rules** serve repeatedly for ongoing organizational situations as **Standing Plans**.",
    },
  },
  {
    nodeCode: "c12-bus-05-organizing",
    title: "Wave 40 NEB 12 Set 2 #3 — Span of Control and Flat vs Tall Hierarchy",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "business", "organizing", "span-of-control"],
    ne: "कुनै सङ्गठनमा व्यवस्थापकको 'नियन्त्रणको क्षेत्र (Span of Control)' फराकिलो (Wide) बनाउँदा सङ्गठनात्मक संरचनामा कस्तो प्रभाव पर्छ?",
    en: "When an organization widens its managers' 'Span of Control', how does the structural hierarchy change?",
    options: [
      optText(
        "a",
        "तहहरूको सङ्ख्या बढेर अत्यन्त लामो (Tall) संरचना बन्छ",
        "Hierarchical levels multiply into a tall pyramid",
      ),
      optText(
        "b",
        "प्रत्येक व्यवस्थापकमुनि अधीनस्थ कर्मचारीको सङ्ख्या घट्छ",
        "Subordinates per manager decrease sharply",
      ),
      optText(
        "c",
        "व्यवस्थापकीय तह घटेर चेप्टो (Flat) संरचना बन्छ र माथिदेखि तलसम्मको सञ्चार छिटो हुन्छ",
        "Levels of management decrease, creating a flatter structure with faster vertical communication",
      ),
      optText(
        "d",
        "अधिकार प्रत्यायोजन (Delegation) पूर्ण रूपमा असम्भव हुन्छ",
        "Delegation of authority becomes impossible",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "धेरै तह भएको अग्लो संरचना साँघुरो (Narrow) नियन्त्रण क्षेत्रबाट बन्छ।",
        en: "A narrow span of control generates tall multi-layered hierarchies.",
      },
      b: {
        ne: "फराकिलो Span भन्नाले नै एक व्यवस्थापकले प्रत्यक्ष हेर्ने कर्मचारी सङ्ख्या बढी हुनु हो।",
        en: "A wide span directly means each manager supervises more subordinates.",
      },
      d: {
        ne: "फराकिलो Span मा प्रभावकारी कामका लागि झन् बढी अधिकार प्रत्यायोजन आवश्यक हुन्छ।",
        en: "Wide spans thrive on greater delegation and subordinate autonomy.",
      },
    },
    explanation: {
      ne: "फराकिलो **Span of Control** ले अनावश्यक मध्यस्त तह हटाई **Flat Structure**, छिटो निर्णय र कम प्रशासकीय खर्च दिन्छ।",
      en: "A wider **Span of Control** reduces vertical layers, yielding a **flatter hierarchy**, lower overhead, and quicker communication.",
    },
  },
  {
    nodeCode: "c12-bus-07-staffing",
    title: "Wave 40 NEB 12 Set 2 #4 — Vestibule Training off-the-job rationale",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "business", "staffing", "training"],
    ne: "महँगो वा जोखिमयुक्त कारखाना मेसिन चलाउने कामदारलाई वास्तविक उत्पादन लाइन नरोकी नमुना मेसिनमा सिकाउने विधि कुन हो?",
    en: "Which training method instructs operators on simulated duplicate equipment away from the live factory floor to protect output and safety?",
    options: [
      optText("a", "अनौपचारिक कामको सट्टापट्टा (Job Rotation only)", "Informal Job Rotation"),
      optText("b", "केवल कक्षाकोठा व्याख्यान (Classroom Lecture)", "Pure Classroom Lecture"),
      optText("c", "अभिमुखीकरण (Induction Briefing)", "Orientation Briefing"),
      optText("d", "भेस्टिब्युल तालिम (Vestibule Training)", "Vestibule Training"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "Job Rotation मा कार्यस्थलमै फरक विभागमा पठाएर सिधै काममा खटाइन्छ।",
        en: "Job rotation places staff directly on live operational desks.",
      },
      b: {
        ne: "व्याख्यान विधिले सैद्धान्तिक ज्ञान मात्र दिन्छ, मेसिन अपरेसनको व्यावहारिक अभ्यास दिँदैन।",
        en: "Lectures convey theory without hands-on equipment simulation.",
      },
      c: {
        ne: "अभिमुखीकरण नयाँ कर्मचारीलाई संस्था र सहकर्मी चिनाउने प्रारम्भिक परिचय मात्र हो।",
        en: "Induction merely introduces company policies and coworkers on day one.",
      },
    },
    explanation: {
      ne: "**भेस्टिब्युल तालिम (Vestibule Training)** कार्यस्थलबाहिर वास्तविक मेसिनकै नमुना कक्ष बनाएर सुरक्षित प्रयोगात्मक सीप सिकाउने **Off-the-job** विधि हो।",
      en: "**Vestibule Training** creates a simulated workstation off the main floor so trainees master expensive tools safely without disrupting production.",
    },
  },
  {
    nodeCode: "c12-bus-09-communication-supervision",
    title: "Wave 40 NEB 12 Set 2 #5 — Semantic Barriers in organizational communication",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "business", "communication", "barriers"],
    ne: "व्यवस्थापकीय सञ्चारमा 'शब्दार्थ अवरोध (Semantic Barriers)' भन्नाले के बुझिन्छ?",
    en: "In management communication, what causes 'Semantic Barriers'?",
    options: [
      optText(
        "a",
        "कठिन प्राविधिक शब्दावली (Jargon), अस्पष्ट वाक्य, गलत अनुवाद र एउटै शब्दको फरक अर्थ लगाउनु",
        "Ambiguous wording, specialist jargon, faulty translations, and multiple word interpretations",
      ),
      optText(
        "b",
        "कार्यालयमा इन्टरनेट र टेलिफोन लाइन बिग्रनु",
        "Damaged internet routers and noisy telephone cables",
      ),
      optText(
        "c",
        "पदीय मर्यादाको डरले अधीनस्थ कर्मचारी नबोल्नु",
        "Status differentials inhibiting subordinates from speaking up",
      ),
      optText("d", "कार्यालयको कोठा टाढा वा ढोका बन्द हुनु", "Closed office doors and physical partition walls"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "इन्टरनेट वा लाइनको खराबी भौतिक/प्राविधिक अवरोध (Physical/Mechanical Barrier) हो।",
        en: "Faulty hardware or noise falls under Physical Barriers.",
      },
      c: {
        ne: "पदीय मर्यादा र तहगत डर सङ्गठनात्मक अवरोध (Organizational Barrier) मा पर्छ।",
        en: "Hierarchy and status differences constitute Organizational Barriers.",
      },
      d: {
        ne: "कोठा वा दूरी भौतिक अवरोध (Physical Barrier) का उदाहरण हुन्।",
        en: "Physical distance and partitions are Physical Barriers.",
      },
    },
    explanation: {
      ne: "भाषा, सङ्केत र शब्दको अर्थ बुझाइमा हुने गल्ती—जस्तै **प्राविधिक शब्दावली, अस्पष्ट अनुवाद र दोहोरो अर्थ**—नै **Semantic Barriers** हुन्।",
      en: "**Semantic Barriers** arise from encoding/decoding mismatches in language—jargon, ambiguous phrasing, and mistranslation.",
    },
  },
  {
    nodeCode: "c12-bus-11-contemporary-issues",
    title: "Wave 40 NEB 12 Set 2 #6 — B2B vs B2C vs C2C e-commerce models",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "business", "e-commerce", "contemporary"],
    ne: "कुन ई–कमर्स मोडेलमा एउटा व्यक्तिले आफ्नो प्रयोग भइसकेको मोटरसाइकल अनलाइन वर्गीकृत प्लेटफर्ममार्फत सिधै अर्को व्यक्तिलाई बिक्री गर्छ?",
    en: "Which e-commerce model applies when an individual sells a used motorcycle directly to another individual via an online classified marketplace?",
    options: [
      optText("a", "B2B (Business-to-Business)", "B2B (Business-to-Business)"),
      optText("b", "C2C (Consumer-to-Consumer)", "C2C (Consumer-to-Consumer)"),
      optText("c", "B2G (Business-to-Government)", "B2G (Business-to-Government)"),
      optText("d", "G2E (Government-to-Employee)", "G2E (Government-to-Employee)"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "B2B मा उत्पादक र थोक बिक्रेता वा दुई व्यवसायिक कम्पनीबीच कारोबार हुन्छ।",
        en: "B2B involves transactions exclusively between commercial enterprises.",
      },
      c: {
        ne: "B2G मा निजी कम्पनीहरूले सरकारी निकायलाई ई–प्रोक्योरमेन्टमार्फत सेवा/सामान बेच्छन्।",
        en: "B2G covers commercial vendors supplying government procurement portals.",
      },
      d: {
        ne: "G2E सरकारी निकाय र आफ्नै कर्मचारीबीचको आन्तरिक डिजिटल सेवा हो।",
        en: "G2E handles internal payroll/HR services between state agencies and public employees.",
      },
    },
    explanation: {
      ne: "दुवै खरिदकर्ता र विक्रेता व्यक्तिगत उपभोक्ता हुने कारोबार **C2C (Consumer-to-Consumer)** ई–कमर्स हो।",
      en: "**C2C (Consumer-to-Consumer)** platforms connect private buyers and sellers directly without a retail storefront.",
    },
  },
  {
    nodeCode: "c12-bus-12-business-letters",
    title: "Wave 40 NEB 12 Set 2 #7 — Letter of Adjustment replying to customer complaint",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "business", "business-letters"],
    ne: "ग्राहकले सामान टुटफुट भएको वा कम आएको भनी पठाएको गुनासो पत्र (Complaint Letter) को उत्तरमा विक्रेता कम्पनीले सद्भाव कायम राख्दै क्षतिपूर्ति वा सट्टा सामान पठाउने पत्रलाई के भनिन्छ?",
    en: "What type of formal business letter does a supplier send in response to a customer's Complaint Letter to offer a replacement, refund, or courteous explanation?",
    options: [
      optText("a", "सोधपुछ पत्र (Inquiry Letter)", "Letter of Inquiry"),
      optText("b", "प्रवर्द्धन गस्ती पत्र (Circular Letter)", "Sales Circular Letter"),
      optText("c", "समायोजन पत्र (Adjustment Letter)", "Letter of Adjustment"),
      optText("d", "कोटेसन पत्र (Quotation Letter)", "Price Quotation Letter"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सोधपुछ पत्र खरिदकर्ताले वस्तुको मूल्य र सर्त बुझ्न सुरुमा पठाउँछ।",
        en: "An inquiry letter requests product specs, pricing, and terms before ordering.",
      },
      b: {
        ne: "Circular Letter धेरै ग्राहकलाई एउटै सूचना (जस्तै शाखा विस्तार) बाँड्न पठाइन्छ।",
        en: "A circular letter broadcasts general announcements (new branch, price update) to many recipients.",
      },
      d: {
        ne: "Quotation पत्र ग्राहकको सोधपुछको जवाफमा मूल्य र डेलिभरी सर्त दिन पठाइन्छ।",
        en: "A quotation answers a pre-sale price inquiry, not a post-delivery complaint.",
      },
    },
    explanation: {
      ne: "**समायोजन पत्र (Adjustment Letter)** ले ग्राहकको जायज गुनासो समाधान गरी व्यवसायको विश्वसनीयता र ग्राहक सम्बन्ध जोगाउँछ।",
      en: "An **Adjustment Letter** resolves claims professionally via replacements, credits, or tactful explanations to preserve goodwill.",
    },
  },

  // ── Class 12 Social Studies (8–14: d,a,b,c,d,a,b) ───────────────────────────────────────
  {
    nodeCode: "c12-soc-01-chintan",
    title: "Wave 40 NEB 12 Set 2 #8 — Critical Thinking vs Confirmation Bias",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "social-studies", "critical-thinking"],
    ne: "सामाजिक अध्ययनमा 'समालोचनात्मक चिन्तन (Critical Thinking)' र 'पुष्टिकरण पूर्वाग्रह (Confirmation Bias)' बीचको मुख्य भेद के हो?",
    en: "What distinguishes genuine Critical Thinking from Confirmation Bias when evaluating social claims?",
    options: [
      optText(
        "a",
        "केवल पहिलेका आफ्ना विश्वासलाई समर्थन गर्ने समाचार मात्र सेयर गर्नु",
        "Sharing only articles that validate preexisting personal beliefs",
      ),
      optText(
        "b",
        "भिडको भावनात्मक नारा बिनाप्रश्न स्वीकार गर्नु",
        "Accepting popular slogans without checking data",
      ),
      optText(
        "c",
        "तथ्यभन्दा व्यक्तिको पद वा हैसियत हेरेर निष्कर्ष निकाल्नु",
        "Judging truth solely by speaker status rather than evidence",
      ),
      optText(
        "d",
        "तथ्य, प्रमाण, विपरीत दृष्टिकोण र स्रोतको विश्वसनीयता निष्पक्ष जाँच गरी निष्कर्ष निकाल्नु",
        "Objectively cross-checking evidence, counterarguments, and source reliability before concluding",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "आफ्नो पूर्वधारणा पुष्ट्याउने सामग्री मात्र खोज्नु नै Confirmation Bias हो।",
        en: "Cherry-picking supportive claims is the definition of Confirmation Bias.",
      },
      b: {
        ne: "बिनाप्रमाण भिडको पछि लाग्नु Bandwagon Fallacy हो।",
        en: "Uncritical conformity to crowd slogans reflects the bandwagon fallacy.",
      },
      c: {
        ne: "तर्क छाडेर केवल पद वा सत्तामा भर पर्नु तार्किक दोष (Appeal to Authority) हो।",
        en: "Deferring purely to status without verifiable data is an appeal to authority fallacy.",
      },
    },
    explanation: {
      ne: "**Critical Thinking** ले प्रमाणको तटस्थ परीक्षण, वैकल्पिक व्याख्याको तुलना र पूर्वाग्रहको पहिचान गर्छ।",
      en: "**Critical Thinking** demands transparent evidence evaluation, openness to refutation, and bias self-awareness.",
    },
  },
  {
    nodeCode: "c12-soc-04-samaveshikaran",
    title: "Wave 40 NEB 12 Set 2 #9 — Affirmative Action & Proportional Inclusion goal",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "social-studies", "inclusion", "nepal-constitution"],
    ne: "नेपालको संविधान र निजामती सेवामा 'समानुपातिक समावेशीकरण तथा सकारात्मक विभेद (Affirmative Action)' लागू गर्नुको मूल उद्देश्य के हो?",
    en: "What is the primary constitutional goal of 'Proportional Inclusion and Affirmative Action' in Nepal's governance and civil service?",
    options: [
      optText(
        "a",
        "ऐतिहासिक रूपमा पछाडि पारिएका महिला, दलित, आदिवासी जनजाति, मधेसी, थारू, मुस्लिम र अपाङ्गता भएका वर्गको अर्थपूर्ण प्रतिनिधित्व र समता सुनिश्चित गर्नु",
        "Ensuring equitable access and state representation for historically marginalized women, Dalits, Janajatis, Madhesis, Tharus, Muslims, and PwDs",
      ),
      optText(
        "b",
        "समाजमा नयाँ प्रकारको अस्थायी बहिष्करण सिर्जना गर्नु",
        "Establishing permanent caste division in public service",
      ),
      optText(
        "c",
        "खुला प्रतिस्पर्धा र योग्यता प्रणाली पूर्ण रूपमा खारेज गर्नु",
        "Abolishing open merit examinations entirely",
      ),
      optText(
        "d",
        "केवल सहरका अभिजात वर्गका लागि मात्र रोजगारी सुरक्षित गर्नु",
        "Reserving state jobs solely for urban elites",
      ),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "सकारात्मक विभेदको उद्देश्य बहिष्करण अन्त्य गरी समान अवसर सिर्जना गर्नु हो।",
        en: "Affirmative action remedies exclusion rather than creating new barriers.",
      },
      c: {
        ne: "नेपालमा खुला र समावेशी दुवै कोटामध्ये सबै उम्मेदवारले न्यूनतम योग्यता परीक्षा उत्तीर्ण गर्नैपर्छ।",
        en: "Candidates under inclusive quotas still clear standardized qualifying exams alongside open competition.",
      },
      d: {
        ne: "समावेशीकरणले दुर्गम तथा पछाडि परेका क्षेत्र र समुदायलाई अवसरमा ल्याउँछ।",
        en: "Inclusion expands state access to rural and marginalized communities.",
      },
    },
    explanation: {
      ne: "**समावेशीकरण** ले औपचारिक समानता मात्र होइन **समता (Equity)** मार्फत राज्यका अङ्गमा विविध नेपाली समाजको स्वामित्व स्थापित गर्छ।",
      en: "**Proportional Inclusion** transforms formal equality into substantive **equity**, broadening ownership across Nepal's diverse groups.",
    },
  },
  {
    nodeCode: "c12-soc-05-samajik-rupantaran",
    title: "Wave 40 NEB 12 Set 2 #10 — William Ogburn Cultural Lag concept",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "social-studies", "social-change", "cultural-lag"],
    ne: "समाजशास्त्री विलियम अगबर्नको 'सांस्कृतिक विलम्बना (Cultural Lag)' सिद्धान्तले समाजमा हुने कुन असन्तुलनलाई व्याख्या गर्छ?",
    en: "What imbalance in social transformation does sociologist William F. Ogburn's concept of 'Cultural Lag' explain?",
    options: [
      optText(
        "a",
        "प्रविधिभन्दा पहिले कानुन र परम्परा अत्यन्त छिटो बदलिने अवस्था",
        "Traditional laws changing far faster than industrial technology",
      ),
      optText(
        "b",
        "भौतिक प्रविधि छिटो विकास हुने तर अभौतिक संस्कृति (कानुन, मूल्य, सोच र नियम) त्यो गतिमा नबदलिँदा उत्पन्न हुने अन्तर",
        "Material technology advancing rapidly while non-material culture (laws, norms, and habits) lags behind",
      ),
      optText(
        "c",
        "दुई देशबीचको भौगोलिक समय क्षेत्रको फरक",
        "Time-zone differences between industrial and agrarian countries",
      ),
      optText("d", "बसाइँसराइको कारण ग्रामीण जनसङ्ख्या घट्नु", "Rural depopulation caused solely by emigration"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "अगबर्नका अनुसार भौतिक प्रविधि अगाडि दौडिन्छ र अभौतिक संस्कृति पछि पर्छ, उल्टो होइन।",
        en: "Ogburn showed material technology leads while non-material values lag behind.",
      },
      c: {
        ne: "यो समाजशास्त्रीय अवधारणा हो, भौगोलिक समय क्षेत्र होइन।",
        en: "Cultural lag is sociological, unrelated to UTC time zones.",
      },
      d: {
        ne: "बसाइँसराइ जनसाङ्ख्यिक प्रक्रिया हो, सांस्कृतिक विलम्बना प्रविधि–मूल्य बीचको खाडल हो।",
        en: "Rural migration is a demographic trend, not cultural lag.",
      },
    },
    explanation: {
      ne: "AI, इन्टरनेट वा यातायात जस्ता **भौतिक प्रविधि** तीव्र बदलिए पनि **साइबर कानुन र सामाजिक आचरण** ढिलो परिमार्जन हुनु **Cultural Lag** हो।",
      en: "**Cultural Lag** occurs when rapid **material innovation** (e.g., AI, smartphones) outpaces **non-material adaptation** (ethics, cyber laws, norms).",
    },
  },
  {
    nodeCode: "c12-soc-07-janasankhya-sahari",
    title: "Wave 40 NEB 12 Set 2 #11 — Demographic Dividend utilization strategy",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "social-studies", "demography"],
    ne: "नेपालले वर्तमान 'जनसाङ्ख्यिक लाभांश (Demographic Dividend)' को सुनौलो अवसरलाई आर्थिक समृद्धिमा रूपान्तरण गर्न के कदम सर्वाधिक निर्णायक हुन्छ?",
    en: "What policy measure is most decisive for Nepal to convert its temporary 'Demographic Dividend' into sustained economic prosperity?",
    options: [
      optText("a", "निर्वाचनको न्यूनतम उमेर बढाएर २५ वर्ष पुर्‍याउने", "Raising the minimum voting age to 25"),
      optText(
        "b",
        "सहरका सबै कृषि योग्य जमिनमा उद्योग बिनाआवासीय प्लटिङ गर्ने",
        "Converting all fertile urban farmland into housing plots",
      ),
      optText(
        "c",
        "कुल जनसङ्ख्यामा अधिक रहेको १५–५९ वर्षको श्रमशक्तिलाई सीप, गुणस्तरीय शिक्षा र स्वदेशी रोजगारीमा जोड्ने",
        "Investing in skills, quality education, and domestic jobs for the large 15–59 working-age cohort",
      ),
      optText(
        "d",
        "सबै युवालाई पूर्ण रूपमा सामाजिक सुरक्षा भत्ता बाँड्ने",
        "Paying universal non-contributory pensions to all young adults",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "मताधिकार उमेर बढाउँदा आर्थिक उत्पादकत्व वा रोजगारी सिर्जना हुँदैन।",
        en: "Changing voting age does not generate youth employment or productivity.",
      },
      b: {
        ne: "अनियन्त्रित प्लटिङले खाद्य सुरक्षा र दिगो सहरीकरणलाई झन् सङ्कटमा पार्छ।",
        en: "Unplanned real-estate conversion threatens food security and urban infrastructure.",
      },
      d: {
        ne: "युवालाई अनुत्पादक भत्ता बाँड्नुले श्रमशक्ति उपयोग होइन राजकोषीय बोझ बढाउँछ।",
        en: "Passive cash transfers without skill/job creation waste the working-age dividend.",
      },
    },
    explanation: {
      ne: "**Demographic Dividend** तब मात्र लाभदायक हुन्छ जब आश्रित अनुपात कम भएको बेला **सक्रिय युवा जनशक्तिलाई दक्ष र उत्पादक रोजगारी** दिइन्छ।",
      en: "A **Demographic Dividend** pays off only when the **working-age bulge** gets vocational skills, health, and productive domestic employment.",
    },
  },
  {
    nodeCode: "c12-soc-10-vipad-janasahabhagita",
    title: "Wave 40 NEB 12 Set 2 #12 — Proactive Disaster Risk Reduction (DRR) focus",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "social-studies", "disaster-management"],
    ne: "आधुनिक 'विपद् जोखिम न्यूनीकरण (DRR / Sendai Framework)' चक्रले परम्परागत विपद् व्यवस्थापनको तुलनामा कुन चरणमा सबैभन्दा बढी प्राथमिकता दिन्छ?",
    en: "Compared to traditional relief-centric responses, where does the modern Disaster Risk Reduction (DRR / Sendai) cycle place top priority?",
    options: [
      optText(
        "a",
        "विपद् घटिसकेपछि मात्र त्रिपाल र चामल बाँड्ने कार्यमा",
        "Post-disaster relief distribution after collapse",
      ),
      optText(
        "b",
        "भूकम्प र बाढीलाई भाग्यको खेल मानी निष्क्रिय बस्नेमा",
        "Fatalistic acceptance of seismic and flood hazards",
      ),
      optText(
        "c",
        "केवल विदेशी सहायता आउन्जेल पर्खने नीतिमा",
        "Waiting solely for international emergency appeals",
      ),
      optText(
        "d",
        "विपद् पूर्वको जोखिम नक्साङ्कन, पूर्वचेतावनी प्रणाली, भवन आचारसंहिता र समुदायमा आधारित पूर्वतयारी (Preparedness & Mitigation)",
        "Pre-disaster hazard mapping, early warning, building-code enforcement, and community preparedness",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "प्रतिक्रिया (Response) आवश्यक भए पनि पूर्वतयारीबिना जनधनको क्षति रोक्न सकिँदैन।",
        en: "Post-event relief saves survivors but fails to prevent structural casualties.",
      },
      b: {
        ne: "प्राकृतिक प्रकोपलाई मानवीय असावधानी र कमजोर संरचनाले 'विपद्' बनाउने हुँदा न्यूनीकरण सम्भव छ।",
        en: "Hazards become disasters through vulnerability; risk reduction is scientifically achievable.",
      },
      c: {
        ne: "विदेशी सहायताभन्दा स्थानीय तह र समुदायको प्रथम प्रतिकार्य र पूर्वतयारी निर्णायक हुन्छ।",
        en: "Local governance and community resilience are the first and decisive line of defense.",
      },
    },
    explanation: {
      ne: "**पूर्वचेतावनी प्रणाली, सुरक्षित भौतिक निर्माण (भवन संहिता) र सामुदायिक पूर्वतयारी** ले विपद्‌पूर्व नै जोखिम र मानवीय क्षति न्यूनतम बनाउँछ।",
      en: "Proactive **mitigation and preparedness**—hazard zoning, building codes, and early warnings—cut losses before disasters strike.",
    },
  },
  {
    nodeCode: "c12-soc-11-kishorawastha-pariwar",
    title: "Wave 40 NEB 12 Set 2 #13 — Adolescent resilience against negative peer pressure",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "social-studies", "adolescence", "life-skills"],
    ne: "किशोरावस्थामा साथीसङ्गतको नकारात्मक दबाब (Negative Peer Pressure: लागूऔषध, धूम्रपान वा साइबर बुलिङ) बाट जोगिन कुन जीवनोपयोगी सीप सर्वाधिक प्रभावकारी हुन्छ?",
    en: "Which life skill is most effective for adolescents resisting harmful peer pressure (substance abuse, bullying, or risky behavior)?",
    options: [
      optText(
        "a",
        "आत्मविश्वासका साथ स्पष्ट 'नाइँ (Assertive Refusal)' भन्न सक्ने सीप र परिवारसँग खुला संवाद",
        "Assertive refusal skills ('saying no respectfully yet firmly') combined with open family communication",
      ),
      optText(
        "b",
        "साथी नरिसाऊन् भनेर जे भन्यो त्यही मान्ने व्यवहार",
        "Passive compliance to avoid hurting peers' feelings",
      ),
      optText(
        "c",
        "सबै समस्या एक्लै लुकाएर सामाजिक सञ्जालमा झूटो परिचय बनाउने बानी",
        "Concealing stress completely behind fake online personas",
      ),
      optText(
        "d",
        "अभिभावक र शिक्षकसँग पूरै संवाद बन्द गर्ने शैली",
        "Cutting off dialogue with parents and school counselors",
      ),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "साथी खुसी पार्न गलत प्रस्ताव मान्नु (Passive compliance) कुलतमा फस्ने मुख्य कारण हो।",
        en: "Passive compliance prioritizes temporary approval over personal safety.",
      },
      c: {
        ne: "समस्या लुकाउनाले डिप्रेसन र साइबर जोखिम झन् गम्भीर बन्छ।",
        en: "Secrecy compounds anxiety and digital vulnerability.",
      },
      d: {
        ne: "अभिभावक र परामर्शदातासँगको विश्वासिलो संवाद किशोरावस्थाको सुरक्षा कवच हो।",
        en: "Supportive mentors and parents are vital safeguards during adolescence.",
      },
    },
    explanation: {
      ne: "**Assertiveness (दृढ तर शिष्ट अस्वीकार)** र विश्वासिलो पारिवारिक–शैक्षिक संवादले किशोरकिशोरीलाई नकारात्मक दबाबबाट जोगाउँछ।",
      en: "**Assertive communication** lets adolescents reject harmful pressure without aggression while seeking trusted adult support.",
    },
  },
  {
    nodeCode: "c12-soc-12-suchana-prabidhi-samaj",
    title: "Wave 40 NEB 12 Set 2 #14 — Digital Divide and Media Information Literacy",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "social-studies", "ict-society", "digital-divide"],
    ne: "'डिजिटल खाडल (Digital Divide)' र सामाजिक सञ्जालमा फैलिने मिथ्या सूचना (Misinformation) दुवै समाधान गर्न राज्य र नागरिकले केमा ध्यान दिनुपर्छ?",
    en: "What twin approach addresses both the 'Digital Divide' and online Misinformation in Nepalese society?",
    options: [
      optText(
        "a",
        "दुर्गम जिल्लामा इन्टरनेट र कम्प्युटर पूर्ण बन्द गर्ने",
        "Shutting down broadband access across rural municipalities",
      ),
      optText(
        "b",
        "दुर्गम–विपन्न वर्गसम्म सस्तो इन्टरनेट/उपकरण पहुँच विस्तार र तथ्य–जाँच गर्ने 'डिजिटल तथा मिडिया साक्षरता' प्रवर्द्धन",
        "Expanding affordable rural connectivity alongside critical Media & Information Literacy (fact-checking)",
      ),
      optText(
        "c",
        "सामाजिक सञ्जालमा आएका हरेक अनाम पोस्टलाई सत्य मान्ने",
        "Treating every viral anonymous post as verified journalism",
      ),
      optText(
        "d",
        "स्थानीय नेपाली भाषामा ई–शासन सेवा नबनाउने",
        "Restricting e-governance portals solely to foreign languages",
      ),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "इन्टरनेट बन्द गर्नाले शिक्षा, स्वास्थ्य र ई–सेवामा असमानता झन् बढ्छ।",
        en: "Restricting connectivity widens educational and economic inequality.",
      },
      c: {
        ne: "स्रोत परीक्षण नगरी सेयर गर्नु भ्रम र घृणा फैलाउने मुख्य कारण हो।",
        en: "Blind sharing amplifies disinformation and social polarization.",
      },
      d: {
        ne: "नेपाली र मातृभाषामा डिजिटल सामग्रीले ग्रामीण समावेशी पहुँच बढाउँछ।",
        en: "Local-language digital public services reduce barriers for rural citizens.",
      },
    },
    explanation: {
      ne: "भौतिक पहुँच (**Connectivity Equity**) सँगै स्रोत प्रमाणित गर्ने **Media & Digital Literacy** जोड्दा मात्र डिजिटल समाज न्यायपूर्ण बन्छ।",
      en: "Equitable **broadband infrastructure** plus critical **fact-checking literacy** jointly close the Digital Divide and counter misinformation.",
    },
  },

  // ── Class 12 Compulsory English (15–21: c,d,a,b,c,d,a) ──────────────────────────────────
  {
    nodeCode: "c12-eng-board",
    title: "Wave 40 NEB 12 Set 2 #15 — Passive Voice of modal perfect ('ought to have')",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "english", "grammar", "passive-voice"],
    ne: 'सही Passive रूपान्तरण छान्नुहोस्: "The audit committee ought to have submitted the annual financial report yesterday."',
    en: 'Choose the accurate Passive transformation: "The audit committee ought to have submitted the annual financial report yesterday."',
    options: [
      optText(
        "a",
        "The annual financial report ought to be submitted yesterday by the audit committee.",
        "The annual financial report ought to be submitted yesterday by the audit committee.",
      ),
      optText(
        "b",
        "The annual financial report ought have been submitted yesterday by the audit committee.",
        "The annual financial report ought have been submitted yesterday by the audit committee.",
      ),
      optText(
        "c",
        "The annual financial report ought to have been submitted yesterday by the audit committee.",
        "The annual financial report ought to have been submitted yesterday by the audit committee.",
      ),
      optText(
        "d",
        "The annual financial report ought to had been submitted yesterday by the audit committee.",
        "The annual financial report ought to had been submitted yesterday by the audit committee.",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`ought to be submitted` ले वर्तमान/भविष्य जनाउँछ, `have submitted` (भूतकालीन अनिवार्यता) को काल परिवर्तन हुन्छ।",
        en: "`ought to be submitted` changes past obligation into present/future.",
      },
      b: {
        ne: "`ought` पछि सधैं `to` इन्फिनिटिभ आवश्यक पर्छ (`ought to have been`)।",
        en: "`ought` must retain the particle `to` in standard affirmative forms.",
      },
      d: {
        ne: "`to` पछि कहिल्यै `had` आउँदैन, `have` मात्र आउँछ।",
        en: "Never pair `to` with finite `had`; use bare `have`.",
      },
    },
    explanation: {
      ne: "Modal Perfect (`ought to have + V3`) को Passive रूप **`ought to have been + V3`** (`submitted`) हुन्छ।",
      en: "Modal perfect passive preserves `to have` and inserts `been`: **`ought to have been submitted`**.",
    },
  },
  {
    nodeCode: "c12-eng-board",
    title: "Wave 40 NEB 12 Set 2 #16 — Mixed Conditional (past cause, present result)",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "english", "grammar", "conditionals"],
    ne: 'वाक्य पूरा गर्नुहोस् (Mixed Conditional): "If Kiran had saved a portion of his income during his twenties, he ________ financially anxious right now."',
    en: 'Complete the Mixed Conditional sentence: "If Kiran had saved a portion of his income during his twenties, he ________ financially anxious right now."',
    options: [
      optText("a", "wouldn't have been", "wouldn't have been"),
      optText("b", "won't be", "won't be"),
      optText("c", "isn't", "isn't"),
      optText("d", "wouldn't be", "wouldn't be"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`right now` ले वर्तमान नतिजा मागेकोले `wouldn't have been` (विगत नतिजा) मिल्दैन।",
        en: "Time marker `right now` demands present hypothetical `wouldn't be`, not past `wouldn't have been`.",
      },
      b: {
        ne: "`If + had V3` काल्पनिक विगत शर्तसँग `won't` वास्तविक भविष्य क्रिया मिल्दैन।",
        en: "Real future `won't be` clashes with counterfactual `had saved`.",
      },
      c: {
        ne: "अवास्तविक वर्तमान परिणाम देखाउन मोडल क्रिया `wouldn't be` अनिवार्य हुन्छ।",
        en: "Counterfactual consequences require modal `wouldn't be`.",
      },
    },
    explanation: {
      ne: "विगतको शर्त (`If + had V3`) ले वर्तमान (`right now`) मा असर पार्दा Mixed Conditional संरचना **`wouldn't be`** प्रयोग हुन्छ।",
      en: "A past unreal condition affecting the present (`right now`) uses **`would / wouldn't + base verb`** (`wouldn't be`).",
    },
  },
  {
    nodeCode: "c12-eng-board",
    title: "Wave 40 NEB 12 Set 2 #17 — Stress placement before -tion and -ity suffixes",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "english", "phonology", "word-stress"],
    ne: "अङ्ग्रेजी उच्चारण नियम अनुसार `-tion` वा `-ity` प्रत्ययमा अन्त्य हुने शब्दहरू (जस्तै `elecTRIcity`, `eduCAtion`) मा मुख्य बलाघात (Primary Word Stress) कुन अक्षरांश (Syllable) मा पर्छ?",
    en: "In English phonology, which syllable carries Primary Stress in polysyllabic words ending in `-tion` or `-ity` (e.g., *electricity*, *education*)?",
    options: [
      optText(
        "a",
        "प्रत्ययभन्दा ठीक अघिल्लो अक्षरांश (Penultimate syllable) मा",
        "The syllable immediately preceding `-tion` or `-ity` (penultimate for `-tion`, antepenultimate/pre-suffix for `-ity`)",
      ),
      optText("b", "सधैं शब्दको सबैभन्दा पहिलो अक्षरांशमा", "Always the very first syllable"),
      optText("c", "केवल `-tion` वा `-ity` प्रत्ययमै", "On the `-tion` or `-ity` suffix itself"),
      optText("d", "यी शब्दमा कुनै पनि अक्षरांशमा बलाघात हुँदैन", "These words carry zero syllable stress"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "पहिलो अक्षरमा होइन—`e-lec-TRI-ci-ty` (तेस्रो) र `e-du-CA-tion` (तेस्रो) मा प्रत्ययअगाडि स्ट्रेस सर्छ।",
        en: "Primary stress shifts forward to the syllable directly before the suffix (`e-du-'CA-tion`).",
      },
      c: {
        ne: "`-tion` र `-ity` स्वयं स्ट्रेस–रहित प्रत्यय हुन्; यिनले ठीक अगाडिको सिलेबलमा स्ट्रेस तान्छन्।",
        en: "`-tion` and `-ity` are stress-attracting suffixes that stress the preceding syllable, not themselves.",
      },
      d: {
        ne: "हरेक बहुअक्षरीय अङ्ग्रेजी शब्दमा कम्तीमा एक मुख्य बलाघात हुन्छ।",
        en: "Every lexical polysyllabic English word has one primary stress.",
      },
    },
    explanation: {
      ne: "`-tion`, `-sion`, `-ic`, `-ity` प्रत्ययले बलाघात सधैं **प्रत्ययभन्दा ठीक अघिल्लो सिलेबल** मा तान्छन् (`e-lec-'TRI-ci-ty`, `pre-sen-'TA-tion`)।",
      en: "Suffixes `-tion` and `-ity` place primary stress directly on the **preceding syllable** (`e-lec-'TRI-ci-ty`, `in-for-'MA-tion`).",
    },
  },
  {
    nodeCode: "c12-eng-board",
    title: "Wave 40 NEB 12 Set 2 #18 — 'Despite' + noun phrase vs 'Although' + clause",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "english", "grammar", "prepositions"],
    ne: 'सही व्याकरणिक संरचना छान्नुहोस्: "________ his acute altitude sickness, Pasang helped carry supplies to Camp IV."',
    en: 'Choose the grammatically sound concessive connector: "________ his acute altitude sickness, Pasang helped carry supplies to Camp IV."',
    options: [
      optText("a", "Although", "Although"),
      optText("b", "Despite", "Despite"),
      optText("c", "Even though", "Even though"),
      optText("d", "Despite of", "Despite of"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`Although` पछि कर्ता + क्रियासहितको पूरा उपवाक्य (Subject + Verb clause) चाहिन्छ, संज्ञा पदावली मात्र होइन।",
        en: "`Although` requires a full finite clause (`Although he suffered...`), not a noun phrase.",
      },
      c: {
        ne: "`Even though` ले पनि पूरा कर्ता–क्रिया उपवाक्य माग्छ।",
        en: "`Even though` takes a subject + verb clause, not `his acute altitude sickness`.",
      },
      d: {
        ne: "`Despite of` पूर्णतः अशुद्ध हो; कि `Despite` वा `In spite of` लेख्नुपर्छ।",
        en: "`Despite of` is non-standard; use either `Despite` (no `of`) or `In spite of`.",
      },
    },
    explanation: {
      ne: "`his acute altitude sickness` एउटा **Noun Phrase** भएकोले प्रीपोजिसन **`Despite`** (वा `In spite of`) प्रयोग गरिन्छ।",
      en: "Because `his acute altitude sickness` is a **noun phrase**, the correct preposition is **`Despite`** (never `Despite of`).",
    },
  },
  {
    nodeCode: "c12-eng-board",
    title: "Wave 40 NEB 12 Set 2 #19 — Phrasal verb 'abide by' legal/constitutional rules",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "english", "vocabulary", "phrasal-verbs"],
    ne: 'उचित Phrasal Verb छान्नुहोस्: "Every licensed cooperative in Nepal must ________ the audit directives issued by the regulator."',
    en: 'Select the accurate prepositional verb: "Every licensed cooperative in Nepal must ________ the audit directives issued by the regulator."',
    options: [
      optText("a", "abide with", "abide with"),
      optText("b", "comply to", "comply to"),
      optText("c", "abide by", "abide by"),
      optText("d", "adhere by", "adhere by"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`abide with` को अर्थ 'सँग रहनु/बस्नु' हुन्छ, नियम पालना गर्नु होइन।",
        en: "`abide with` means stay/endure with someone, whereas rules take `abide by`.",
      },
      b: {
        ne: "`comply` सँग `with` आउँछ (`comply with`), `to` आउँदैन।",
        en: "`comply` collocates with `with` (`comply with`), not `to`.",
      },
      d: {
        ne: "`adhere` सँग `to` आउँछ (`adhere to`), `by` होइन।",
        en: "`adhere` pairs with `to` (`adhere to`), not `by`.",
      },
    },
    explanation: {
      ne: "नियम वा कानुन मान्नु/पालना गर्नु अर्थमा **`abide by`** (`= comply with = adhere to`) मानक अङ्ग्रेजी कोलोकेसन हो।",
      en: "To obey or conform to rules requires **`abide by`** (equivalent to `comply with` or `adhere to`).",
    },
  },
  {
    nodeCode: "c12-eng-board",
    title: "Wave 40 NEB 12 Set 2 #20 — Parallel grammatical structure in formal essays",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "english", "writing", "parallelism"],
    ne: "औपचारिक निबन्ध लेखनमा कुन वाक्यले शुद्ध **Parallelism (समानान्तर व्याकरणिक संरचना)** पालना गरेको छ?",
    en: "Which academic sentence demonstrates flawless **grammatical parallelism**?",
    options: [
      optText(
        "a",
        "Sustainable tourism requires protecting forests, supporting local guides, and to educate visitors.",
        "Sustainable tourism requires protecting forests, supporting local guides, and to educate visitors.",
      ),
      optText(
        "b",
        "Sustainable tourism requires protecting forests, support local guides, and educating visitors.",
        "Sustainable tourism requires protecting forests, support local guides, and educating visitors.",
      ),
      optText(
        "c",
        "Sustainable tourism requires to protect forests, supporting local guides, and education of visitors.",
        "Sustainable tourism requires to protect forests, supporting local guides, and education of visitors.",
      ),
      optText(
        "d",
        "Sustainable tourism requires protecting forests, supporting local guides, and educating visitors.",
        "Sustainable tourism requires protecting forests, supporting local guides, and educating visitors.",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "पहिला दुई जेरन्ड (`protecting, supporting`) सँग तेस्रो `to educate` मिलेन।",
        en: "Mixing gerunds (`protecting, supporting`) with `to educate` breaks parallel symmetry.",
      },
      b: {
        ne: "दोस्रो पद `support` बिना `-ing` आएकाले असन्तुलन छ।",
        en: "Bare verb `support` breaks the `-ing` gerund series.",
      },
      c: {
        ne: "यहाँ `to-infinitive`, `gerund` र `noun` तीन फरक रूप मिसिएका छन्।",
        en: "Mixing infinitive, gerund, and abstract noun (`education`) violates parallelism.",
      },
    },
    explanation: {
      ne: "एउटै सूचीका तीनैवटा पद जेरन्ड (`protecting ...`, `supporting ...`, `educating ...`) हुँदा वाक्य सन्तुलित र प्रभावशाली बन्छ।",
      en: "Matching all three coordinated items as gerund phrases (**`protecting ..., supporting ..., and educating ...`**) preserves strict parallelism.",
    },
  },
  {
    nodeCode: "c12-eng-board",
    title: "Wave 40 NEB 12 Set 2 #21 — Cleft sentence for rhetorical focus",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "english", "grammar", "cleft-sentences"],
    ne: 'तलका मध्ये कुन वाक्य शुद्ध `What`-Cleft संरचना हो जसले "विश्वसनीय प्रसारण लाइन" मा जोड दिन्छ?',
    en: 'Which option correctly uses a `What`-cleft sentence to emphasize "reliable transmission lines"?',
    options: [
      optText(
        "a",
        "What Nepal's hydropower sector urgently needs is reliable transmission lines.",
        "What Nepal's hydropower sector urgently needs is reliable transmission lines.",
      ),
      optText(
        "b",
        "That Nepal's hydropower sector urgently needs are reliable transmission lines.",
        "That Nepal's hydropower sector urgently needs are reliable transmission lines.",
      ),
      optText(
        "c",
        "Which Nepal's hydropower sector urgently needs is reliable transmission lines.",
        "Which Nepal's hydropower sector urgently needs is reliable transmission lines.",
      ),
      optText(
        "d",
        "What does Nepal's hydropower sector urgently needs is reliable transmission lines.",
        "What does Nepal's hydropower sector urgently needs is reliable transmission lines.",
      ),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "Cleft वाक्य `That` बाट सुरु हुँदैन, `What ... is ...` बाट सुरु हुन्छ।",
        en: "Nominal cleft clauses start with `What` (`the thing that`), not `That`.",
      },
      c: {
        ne: "`Which` सँग पूर्ववर्ती संज्ञा चाहिन्छ, स्वतन्त्र Cleft कर्ता बन्दैन।",
        en: "`Which` cannot serve as a free fused relative pronoun here.",
      },
      d: {
        ne: "यो प्रश्न नभई सामान्य कथन भएकोले कर्ताअगाडि सहायक `does` राख्नु अशुद्ध हुन्छ।",
        en: "Declarative `What`-clauses do not use question-style `does` inversion.",
      },
    },
    explanation: {
      ne: "**`What [Subject + Verb] + is/are + [Focus]`** संरचनाले पाठकको ध्यान मुख्य बुँदामा केन्द्रित गर्छ।",
      en: "**`What`-clefts** (`What ... urgently needs is ...`) highlight a focused complement cleanly without interrogative inversion.",
    },
  },

  // ── Class 12 Compulsory Nepali (22–28: b,c,d,a,b,c,d) ───────────────────────────────────
  {
    nodeCode: "c12-nep-board",
    title: "Wave 40 NEB 12 Set 2 #22 — उच्च आदरार्थी पदसङ्गति",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "nepali", "vyakaran", "padasangati"],
    ne: "पदसङ्गति (कर्ता–क्रिया अन्विति) का दृष्टिले उच्च आदरार्थी कर्ता भएको पूर्ण शुद्ध वाक्य कुन हो?",
    en: "Which Nepali sentence follows accurate Subject–Verb agreement (*Padasangati*) for high honorific respect?",
    options: [
      optText("a", "प्रधानाध्यापकज्यू मञ्चमा आएर भाषण दिनुभयो।", "प्रधानाध्यापकज्यू मञ्चमा आएर भाषण दिनुभयो।"),
      optText(
        "b",
        "प्रधानाध्यापकज्यू मञ्चमा आउनुभएर अभिभावकलाई सम्बोधन गर्नुभयो।",
        "प्रधानाध्यापकज्यू मञ्चमा आउनुभएर अभिभावकलाई सम्बोधन गर्नुभयो।",
      ),
      optText("c", "आमा घर आए तर बुबा बाहिर गए।", "आमा घर आए तर बुबा बाहिर गए।"),
      optText("d", "शिक्षकहरू कक्षामा पस्नुभयो।", "शिक्षकहरू कक्षामा पस्नुभयो।"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "समापिका क्रिया 'दिनुभयो' उच्च आदरमा छ तर असमापिका क्रिया 'आएर' सामान्य आदरमा झरेको छ; 'आउनुभएर' हुनुपर्थ्यो।",
        en: "The non-finite participle 'आएर' drops respect level inconsistently compared to 'दिनुभयो'; it should stay 'आउनुभएर'.",
      },
      c: {
        ne: "आदरार्थी अभिभावक 'आमा' एकवचन स्त्रीलिङ्गका लागि बहुवचन वा 'आए' आदरभङ्ग अशुद्ध छ।",
        en: "'आमा ... आए' violates gender and honorific agreement.",
      },
      d: {
        ne: "यहाँ बहुवचन र आदरार्थी मिश्रणमा 'शिक्षकहरू ... पस्नुभयो' अस्पष्ट वा सामान्य बहुवचनमा 'पसे' / उच्च बहुवचन आदरमा समानान्तर प्रयोग चाहिन्छ।",
        en: "High honorific consistency requires unified honorific participles and finite forms.",
      },
    },
    explanation: {
      ne: "उच्च आदरमा असमापिका र समापिका दुवै क्रिया (**'आउनुभएर ... सम्बोधन गर्नुभयो'**) एउटै आदरस्तरमा रहनुपर्छ।",
      en: "Consistent high honorific *Padasangati* matches both the non-finite ('आउनुभएर') and finite ('गर्नुभयो') verbs.",
    },
  },
  {
    nodeCode: "c12-nep-board",
    title: "Wave 40 NEB 12 Set 2 #23 — सरल, संयुक्त र मिश्र वाक्य पहिचान",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "nepali", "vyakaran", "vakya-samrachana"],
    ne: '"जब असारको झरी पर्न थाल्यो तब किसानहरू खेत रोपाइँमा जुटे।" रचनाका आधारमा यो कस्तो वाक्य हो?',
    en: 'Identify the sentence structure of "जब असारको झरी पर्न थाल्यो तब किसानहरू खेत रोपाइँमा जुटे":',
    options: [
      optText("a", "सरल वाक्य (Simple Sentence)", "Simple Sentence (Saral Vakya)"),
      optText("b", "संयुक्त वाक्य (Compound Sentence)", "Compound Sentence (Samyukta Vakya)"),
      optText("c", "मिश्र वाक्य (Complex Sentence)", "Complex Sentence (Mishra Vakya)"),
      optText("d", "आज्ञार्थक वाक्य (Imperative Sentence)", "Imperative Sentence (Agyarthak Vakya)"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सरल वाक्यमा एउटै मात्र समापिका क्रिया र एकल उद्देश्य–विधेय हुन्छ।",
        en: "A simple sentence contains only a single finite predicate.",
      },
      b: {
        ne: "संयुक्त वाक्यमा 'र, तर, वा, अनि' जस्ता समानाधिकरण संयोजकले दुई स्वतन्त्र उपवाक्य जोडिन्छन्।",
        en: "Compound sentences link two independent clauses via coordinators like 'र' or 'तर'.",
      },
      d: {
        ne: "आज्ञार्थक वाक्य अर्थ/भावको वर्गीकरण हो र यसले आदेश/अनुरोध जनाउँछ।",
        en: "Imperative classifies speech function (commands), not syntactic clause structure.",
      },
    },
    explanation: {
      ne: "`जब ... तब` जस्ता सापेक्ष/अधीनस्थ संयोजकले एक मुख्य र एक आश्रित उपवाक्य जोड्ने हुँदा यो **मिश्र वाक्य** हो।",
      en: "Because `जब ... तब` subordinates one clause to a main clause, it forms a **Mishra Vakya (Complex Sentence)**.",
    },
  },
  {
    nodeCode: "c12-nep-board",
    title: "Wave 40 NEB 12 Set 2 #24 — बि.पी. कोइराला र मनोवैज्ञानिक यथार्थवाद",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "nepali", "sahitya", "bp-koirala"],
    ne: "'दोषी चश्मा', 'तीन घुम्ती' र 'सुम्निमा' जस्ता कृतिमार्फत नेपाली आख्यानमा फ्रायडेली मनोविश्लेषण भित्र्याउने आधुनिक स्रष्टा को हुन्?",
    en: "Who introduced Freudian psychological realism into modern Nepali fiction with works like *Doshi Chashma*, *Teen Ghumti*, and *Sumnima*?",
    options: [
      optText("a", "गुरुप्रसाद मैनाली", "Guru Prasad Mainali"),
      optText("b", "लैनसिंह बाङ्देल", "Lain Singh Bangdel"),
      optText("c", "शङ्कर लामिछाने", "Shankar Lamichhane"),
      optText("d", "विश्वेश्वरप्रसाद कोइराला (बि.पी. कोइराला)", "Bishweshwar Prasad Koirala (B.P. Koirala)"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "मैनाली आदर्शोन्मुख सामाजिक यथार्थवादी कथाका जनक हुन् (*नासो*)।",
        en: "Guru Prasad Mainali pioneered social realism (*Naso*), not psychological psychoanalysis.",
      },
      b: {
        ne: "लैनसिंह बाङ्देल प्रवासी जीवनमा आधारित यथार्थवादी उपन्यास *मुलुक बाहिर* का स्रष्टा हुन्।",
        en: "Lain Singh Bangdel is noted for social realism on diaspora life (*Muluk Bahira*).",
      },
      c: {
        ne: "शङ्कर लामिछाने नेपाली निबन्धमा चेतनप्रवाह (Stream of Consciousness) धाराका शिखर पुरुष हुन्।",
        en: "Shankar Lamichhane pioneered modern Nepali essays (*Abstract Chintan: Pyaj*).",
      },
    },
    explanation: {
      ne: "**विश्वेश्वरप्रसाद कोइराला** ले वि.सं. १९९२ मा 'चन्द्रवदन' र *दोषी चश्मा* बाट आधुनिक नेपाली कथामा **मनोवैज्ञानिक यथार्थवाद** प्रारम्भ गरे।",
      en: "**B.P. Koirala** inaugurated psychological and existential realism in modern Nepali short stories and novels.",
    },
  },
  {
    nodeCode: "c12-nep-board",
    title: "Wave 40 NEB 12 Set 2 #25 — भूपि शेरचनको 'घुम्ने मेचमाथि अन्धो मान्छे'",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "nepali", "sahitya", "bhupi-sherchan"],
    ne: "नेपाली आधुनिक कवितामा तीक्ष्ण व्यङ्ग्य र प्रगतिशील मानवतावाद बोकेको साझा पुरस्कार विजेता सङ्ग्रह 'घुम्ने मेचमाथि अन्धो मान्छे' का कवि को हुन्?",
    en: "Which poet authored the Sajha Puraskar-winning satirical free-verse collection *Ghumne Mechmathi Andho Manchhe*?",
    options: [
      optText("a", "भूपि शेरचन", "Bhupi Sherchan"),
      optText("b", "सिद्धिचरण श्रेष्ठ", "Siddhicharan Shrestha"),
      optText("c", "मोहन कोइराला", "Mohan Koirala"),
      optText("d", "केदारमान व्यथित", "Kedarman Vyathit"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "युगकवि सिद्धिचरण श्रेष्ठ 'मेरो प्यारो ओखलढुङ्गा' र 'उर्वशी' का रचनाकार हुन्।",
        en: "Siddhicharan Shrestha is celebrated for *Mero Pyaro Okhaldhunga*.",
      },
      c: {
        ne: "मोहन कोइराला दुरूह प्रयोगवादी कविताका अगुवा हुन् (*फर्सीको जरा*)।",
        en: "Mohan Koirala led experimentalist (*Prayogavadi*) poetry.",
      },
      d: {
        ne: "केदारमान व्यथित छायावादी/प्रतीकात्मक कविताका कवि हुन्, तर 'घुम्ने मेचमाथि अन्धो मान्छे' भूपिको कृति हो।",
        en: "Kedarman Vyathit wrote symbolic verse, not *Ghumne Mechmathi Andho Manchhe*.",
      },
    },
    explanation: {
      ne: "**भूपि शेरचन** को २०२५ सालमा प्रकाशित *घुम्ने मेचमाथि अन्धो मान्छे* ले वि.सं. २०२६ को साझा पुरस्कार जितेको थियो।",
      en: "**Bhupi Sherchan** captured post-1960 social satire and existential pathos in *Ghumne Mechmathi Andho Manchhe* (Sajha Award 2026 BS).",
    },
  },
  {
    nodeCode: "c12-nep-board",
    title: "Wave 40 NEB 12 Set 2 #26 — मानक नेपाली शब्दकोश वर्णविन्यास अनुक्रम",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "nepali", "vyakaran", "shabdakosh"],
    ne: "नेपाली बृहत् शब्दकोशको मानक वर्णानुक्रम अनुसार निम्न चार शब्दहरूको सही क्रम कुन हो?",
    en: "Which option arranges the following four words in the exact standard alphabetical order of the *Nepali Brihat Shabdakosh*?",
    options: [
      optText("a", "कलम, कमल, कर, कानुन", "कलम, कमल, कर, कानुन"),
      optText("b", "कमल, कर, कलम, कानुन", "कमल, कर, कलम, कानुन"),
      optText("c", "कानुन, कमल, कर, कलम", "कानुन, कमल, कर, कलम"),
      optText("d", "कर, कमल, कलम, कानुन", "कर, कमल, कलम, कानुन"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "देवनागरी वर्णमालामा 'म' पछि मात्र 'य, र, ल, व' आउँछ, त्यसैले 'कमल' पहिले आउनुपर्छ।",
        en: "In Devanagari order (`प फ ब भ म | य र ल व`), 'म' precedes 'ल' and 'र'.",
      },
      c: {
        ne: "'क+आ' ('कानुन') सधैं 'क+अ' वर्गका सबै शब्दपछि मात्र आउँछ।",
        en: "'का' (क + आ) follows all 'क' (क + अ) entries.",
      },
      d: {
        ne: "पञ्चम वर्ण 'म' पछि मात्र अन्तस्थ 'र' र 'ल' आउँछन्; 'र' बाट सुरु हुने 'कर' अगाडि होइन।",
        en: "'म' comes before 'र', which in turn precedes 'ल'.",
      },
    },
    explanation: {
      ne: "स्वर अनुक्रम: `क` (अ) पछि `का` (आ)। दोस्रो अक्षर अनुक्रम (`प वर्ग` अन्त्यको **म** $\\to$ **र** $\\to$ **ल**) अनुसार **कमल $\\to$ कर $\\to$ कलम $\\to$ कानुन** शुद्ध क्रम हो।",
      en: "Second-letter Devanagari sequence **म $\\to$ र $\\to$ ल**, followed by **आ** vowel (`का`), yields **कमल, कर, कलम, कानुन**.",
    },
  },
  {
    nodeCode: "c12-nep-board",
    title: "Wave 40 NEB 12 Set 2 #27 — पारिजातको 'शिरीषको फूल' र मदन पुरस्कार",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "nepali", "sahitya", "parijat"],
    ne: "वि.सं. २०२२ को मदन पुरस्कार प्राप्त गर्ने विसङ्गतिवादी तथा अस्तित्ववादी प्रसिद्ध नेपाली उपन्यास 'शिरीषको फूल' की उपन्यासकार को हुन्?",
    en: "Who wrote the landmark existentialist Nepali novel *Shirishko Phool*, winning the Madan Puraskar in 2022 BS?",
    options: [
      optText("a", "देवकुमारी थापा", "Devkumari Thapa"),
      optText("b", "बानिरा गिरी", "Banira Giri"),
      optText("c", "पारिजात (विष्णुकुमारी वाइबा)", "Parijat (Bishnu Kumari Waiba)"),
      optText("d", "माया ठकुरी", "Maya Thakuri"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "देवकुमारी थापा नेपाली कथा र बालसाहित्यकी अग्रणी लेखिका हुन्।",
        en: "Devkumari Thapa is a pioneer short-story and children's writer.",
      },
      b: {
        ne: "डा. बानिरा गिरी 'कारागार' र 'मेरो आविष्कार' की लेखिका तथा नेपाली साहित्यमा विद्यावारिधि गर्ने प्रथम महिला हुन्।",
        en: "Banira Giri authored *Karagar*, not *Shirishko Phool*.",
      },
      d: {
        ne: "माया ठकुरी नारी संवेदनाका आधुनिक कथाहरूका लागि प्रख्यात छिन्।",
        en: "Maya Thakuri is celebrated for feminist short fiction.",
      },
    },
    explanation: {
      ne: "**पारिजात** (विष्णुकुमारी वाइबा) ले सुयोगवीर र सकम्बरी पात्रमार्फत विसङ्गति र युद्धको निरर्थकता देखाउँदै वि.सं. २०२२ मा मदन पुरस्कार जितिन्।",
      en: "**Parijat** won the 2022 BS Madan Puraskar for *Shirishko Phool* (*Blue Mimosa*), exploring post-war existential emptiness.",
    },
  },
  {
    nodeCode: "c12-nep-board",
    title: "Wave 40 NEB 12 Set 2 #28 — औपचारिक प्रतिवेदन लेखनको मानक संरचना",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "nepali", "vyakaran", "prativedan"],
    ne: "अध्ययन, भ्रमण वा छानबिनपछि तयार पारिने औपचारिक नेपाली प्रतिवेदन (Report) को तार्किक खण्ड–क्रम कुन हो?",
    en: "What is the standard logical structural sequence of a formal Nepalese investigation or field Report (*Prativedan*)?",
    options: [
      optText(
        "a",
        "अन्तिम सुझाव, हस्ताक्षर, अनि विषय–परिचय",
        "Recommendations first, then signatures, followed by introduction",
      ),
      optText("b", "शीर्षक, कवितांश, अनि मात्र मिति", "Title, poem excerpt, and date only"),
      optText("c", "केवल आय–व्यय तालिका र व्यक्तिगत कथा", "Only a ledger balance and personal anecdote"),
      optText(
        "d",
        "शीर्षक र पृष्ठभूमि/परिचय $\\to$ उद्देश्य $\\to$ अध्ययन विधि $\\to$ तथ्य प्रस्तुति र विश्लेषण $\\to$ निष्कर्ष तथा सुझाव $\\to$ समापन/हस्ताक्षर",
        "Title & Background $\\to$ Objectives $\\to$ Methodology $\\to$ Findings & Analysis $\\to$ Conclusions & Recommendations $\\to$ Sign-off",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "सुझाव र निष्कर्ष तथ्य विश्लेषणपछि अन्त्यमा आउनुपर्छ, सुरुमा होइन।",
        en: "Recommendations must follow data analysis rather than opening the report.",
      },
      b: {
        ne: "प्रतिवेदन वस्तुगत र तथ्यमा आधारित लेखन हो, काव्यात्मक भावनामा आधारित हुँदैन।",
        en: "Formal reports rely on objective findings, not lyrical stanzas.",
      },
      c: {
        ne: "व्यक्तिगत कथा वा अधुरो तालिकाले उद्देश्य, विधि र निष्कर्षको आवश्यकता पूरा गर्दैन।",
        en: "An isolated table lacks stated objectives, methodology, and actionable recommendations.",
      },
    },
    explanation: {
      ne: "मानक **प्रतिवेदन लेखन** मा क्रमिक रूपले परिचय, उद्देश्य, कार्यविधि, प्राप्त तथ्यको विश्लेषण, निष्कर्ष र व्यवहारिक सुझाव राखिन्छ।",
      en: "Standard **Prativedan** format progresses cleanly from Background & Objectives through Methodology and Findings to Conclusions & Recommendations.",
    },
  },
];

/** Publishes all 100 Wave 40 SEE & NEB Board Set 2 bilingual MCQs (40 SEE + 32 NEB 11 + 28 NEB 12). */
export async function seedWave40SeeNebDeep100Bank(
  content: ContentService,
  people: StaffPool,
  seeNodes: Map<string, string>,
  class11Nodes: Map<string, string>,
  class12Nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedQuestionBank(content, people, seeNodes, WAVE40_SEE_BOARD_SET2_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(
    content,
    people,
    class11Nodes,
    WAVE40_NEB11_BOARD_SET2_QUESTIONS,
    stats,
    existingTitles,
  );
  await seedQuestionBank(
    content,
    people,
    class12Nodes,
    WAVE40_NEB12_BOARD_SET2_QUESTIONS,
    stats,
    existingTitles,
  );
}

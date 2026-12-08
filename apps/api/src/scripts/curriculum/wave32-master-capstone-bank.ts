import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

/**
 * Wave 32 Part A — SEE Grade 10 Capstone Question Bank (16 MCQs).
 * 5 Easy (1-2), 6 Medium (3), 5 Hard (4-5); 4 each across a/b/c/d.
 */
export const WAVE32_SEE_CAPSTONE_QUESTIONS: BankQuestionSpec[] = [
  {
    nodeCode: "compulsory-mathematics-sets",
    title: "SEE Capstone 01: Three-Set Venn Diagram Only One Count",
    difficulty: 1,
    marks: 1,
    tags: ["see", "maths", "sets"],
    ne: "यदि $n(A) = 25$, $n(B) = 20$ र $n(A\\cap B) = 7$ भए **केवल $A$ ($n_0(A)$)** कति हुन्छ ?",
    en: "If $n(A) = 25$, $n(B) = 20$, and $n(A\\cap B) = 7$, find **$n_0(A)$** (elements only in $A$).",
    options: [
      { id: "a", ne: "$18$", en: "$18$" },
      { id: "b", ne: "$13$", en: "$13$" },
      { id: "c", ne: "$38$", en: "$38$" },
      { id: "d", ne: "$32$", en: "$32$" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "$13$ त केवल $B$ ($n_0(B) = 20 - 7$) हो।", en: "13 is n₀(B) = 20 - 7." },
      c: { ne: "$38$ त $n(A\\cup B)$ को कुल योगफल हो।", en: "38 is n(A ∪ B)." },
    },
    explanation: {
      ne: "$n_0(A) = n(A) - n(A\\cap B) = 25 - 7 = 18$।",
      en: "$n_0(A) = n(A) - n(A\\cap B) = 25 - 7 = 18$.",
    },
  },
  {
    nodeCode: "compulsory-mathematics-compound-interest",
    title: "SEE Capstone 02: Semiannual Compound Interest Halved Rate",
    difficulty: 3,
    marks: 1,
    tags: ["see", "maths", "interest"],
    ne: "वार्षिक ब्याजदर $12\\%$ हुँदा **अर्धवार्षिक चक्रवृद्धि ब्याज (Half-yearly compounding)** गणना गर्न प्रति ६ महिना ब्याजदर र अवधि सङ्ख्या कति राखिन्छ ?",
    en: "When compounding **half-yearly** for $2$ years at $12\\%$ p.a., what rate and periods are used in $P(1 + r/100)^n$?",
    options: [
      { id: "a", ne: "$r = 12\\%,\\; n = 2$", en: "$r = 12\\%,\\; n = 2$" },
      { id: "b", ne: "$r = 6\\%,\\; n = 4$", en: "$r = 6\\%,\\; n = 4$" },
      { id: "c", ne: "$r = 3\\%,\\; n = 8$", en: "$r = 3\\%,\\; n = 8$" },
      { id: "d", ne: "$r = 6\\%,\\; n = 2$", en: "$r = 6\\%,\\; n = 2$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "अर्धवार्षिकमा दर आधा ($R/2$) र वर्ष दोब्बर ($2T$) हुन्छ।",
        en: "Half-yearly halves the rate and doubles the periods.",
      },
      c: {
        ne: "$3\\%$ र $8$ अवधि त्रैमासिक (Quarterly) मा हुन्छ।",
        en: "3% and 8 periods correspond to quarterly compounding.",
      },
    },
    explanation: {
      ne: "अर्धवार्षिक चक्रवृद्धिमा दर $= 12/2 = 6\\%$ र अवधि $= 2 \\times 2 = 4$ हुन्छ।",
      en: "Half-yearly compounding uses $R/2 = 6\\%$ per half-year across $2T = 4$ intervals.",
    },
  },
  {
    nodeCode: "math-05-mensuration",
    title: "SEE Capstone 03: Combined Cylinder Plus Hemisphere Total Surface Area",
    difficulty: 4,
    marks: 1,
    tags: ["see", "maths", "mensuration"],
    ne: "समान अर्धव्यास $r$ भएको बेलनामाथि उही अर्धव्यासको अर्धगोलाकार गुम्बज राख्दा बन्ने **संयुक्त ठोसको जम्मा सतह क्षेत्रफल** (आधार वृत्तसहित) कति हुन्छ ?",
    en: "A solid toy combines a cylinder of height $h$ and radius $r$ topped by a hemisphere of radius $r$. Its **Total Surface Area** (including flat bottom base) is:",
    options: [
      { id: "a", ne: "$2\\pi rh + 2\\pi r^2$", en: "$2\\pi rh + 2\\pi r^2$" },
      { id: "b", ne: "$2\\pi rh + 4\\pi r^2$", en: "$2\\pi rh + 4\\pi r^2$" },
      {
        id: "c",
        ne: "$\\pi r^2 + 2\\pi rh + 2\\pi r^2 = 2\\pi rh + 3\\pi r^2$",
        en: "$\\pi r^2 + 2\\pi rh + 2\\pi r^2 = 2\\pi rh + 3\\pi r^2$",
      },
      { id: "d", ne: "$\\pi rl + 3\\pi r^2$", en: "$\\pi rl + 3\\pi r^2$" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "तल्लो गोलाकार आधार $\\pi r^2$ छुटेको छ।", en: "Don't omit the flat circular bottom base πr²." },
      b: {
        ne: "जोडिएको भित्री वृत्त र गुम्बजको अर्धगोला वक्र भाग $2\\pi r^2$ मात्र हुन्छ।",
        en: "Hemisphere outer dome is 2πr², plus bottom base πr² = 3πr².",
      },
    },
    explanation: {
      ne: "तल्लो आधार $\\pi r^2$ + बेलनाको वक्र सतह $2\\pi rh$ + अर्धगोलाको वक्र सतह $2\\pi r^2 = 2\\pi rh + 3\\pi r^2$।",
      en: "Sum exposed surfaces: base ($\\pi r^2$) + cylinder CSA ($2\\pi rh$) + hemisphere CSA ($2\\pi r^2$) $= 2\\pi rh + 3\\pi r^2$.",
    },
  },
  {
    nodeCode: "math-07-quadratic-equations",
    title: "SEE Capstone 04: Quadratic Roots Difference Word Problem",
    difficulty: 2,
    marks: 1,
    tags: ["see", "maths", "quadratic"],
    ne: "समीकरण $x^2 - 7x + 12 = 0$ का दुई मूल (Roots) कुन-कुन हुन् ?",
    en: "What are the roots of $x^2 - 7x + 12 = 0$?",
    options: [
      { id: "a", ne: "$-3, -4$", en: "$-3, -4$" },
      { id: "b", ne: "$2, 6$", en: "$2, 6$" },
      { id: "c", ne: "$1, 12$", en: "$1, 12$" },
      { id: "d", ne: "$3, 4$", en: "$3, 4$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$-3$ र $-4$ राख्दा मध्य पद $+7x$ बन्छ, $-7x$ होइन।",
        en: "Roots -3, -4 correspond to x² + 7x + 12 = 0.",
      },
      b: { ne: "$2 + 6 = 8 \\neq 7$।", en: "2 + 6 = 8, not 7." },
    },
    explanation: {
      ne: "$x^2 - 7x + 12 = (x - 3)(x - 4) = 0 \\implies x = 3, 4$।",
      en: "$(x - 3)(x - 4) = 0 \\implies x = 3, 4$.",
    },
  },
  {
    nodeCode: "math-10-triangles-quads",
    title: "SEE Capstone 05: Median Divides Triangle Into Equal Area Halves",
    difficulty: 3,
    marks: 1,
    tags: ["see", "maths", "geometry"],
    ne: "त्रिभुज $ABC$ मा मध्यिका $AD$ (जहाँ $D$ भुजा $BC$ को मध्यबिन्दु हो) ले $\\triangle ABC$ लाई कुन अनुपातमा क्षेत्रफल विभाजन गर्छ ?",
    en: "Median $AD$ (joining vertex $A$ to midpoint $D$ of $BC$) divides $\\triangle ABC$ into $\\triangle ABD$ and $\\triangle ACD$ of area ratio:",
    options: [
      { id: "a", ne: "$1 : 1$ (बराबर क्षेत्रफल)", en: "$1 : 1$ (Equal areas)" },
      { id: "b", ne: "$2 : 1$", en: "$2 : 1$" },
      { id: "c", ne: "$1 : 4$", en: "$1 : 4$" },
      { id: "d", ne: "त्रिभुजको कोणमा निर्भर हुन्छ", en: "Depends on angle A" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "बराबर आधार $BD = DC$ र उही उचाइ भएकाले क्षेत्रफल सधैँ बराबर ($1:1$) हुन्छ।",
        en: "Equal bases BD = DC and shared altitude produce equal areas.",
      },
      c: {
        ne: "$1:4$ त भुजाका मध्यबिन्दुहरू जोड्दा बन्ने सानो त्रिभुज र मूल त्रिभुजको अनुपात हो।",
        en: "1:4 is the medial triangle ratio.",
      },
    },
    explanation: {
      ne: "$\\triangle ABD$ र $\\triangle ACD$ को आधार ($BD=DC$) र एउटै शीर्ष $A$ बाट उचाइ समान भएकाले $\\text{Area}(\\triangle ABD) = \\text{Area}(\\triangle ACD)$।",
      en: "Both triangles share equal bases ($BD=DC$) and identical height from $A$, giving $1:1$ area ratio.",
    },
  },
  {
    nodeCode: "math-12-circles",
    title: "SEE Capstone 06: Tangent Perpendicularity & Length From External Point",
    difficulty: 4,
    marks: 1,
    tags: ["see", "maths", "circles"],
    ne: "केन्द्र $O$ बाट $13\\text{ cm}$ टाढा रहेको बाह्य बिन्दु $P$ बाट $5\\text{ cm}$ अर्धव्यास भएको वृत्तमा खिचिएको स्पर्शरेखा $PT$ को लम्बाइ कति हुन्छ ?",
    en: "A tangent $PT$ is drawn from an external point $P$ at distance $13\\text{ cm}$ from the centre $O$ of a circle of radius $5\\text{ cm}$. Find $PT$.",
    options: [
      { id: "a", ne: "$8\\text{ cm}$", en: "$8\\text{ cm}$" },
      { id: "b", ne: "$12\\text{ cm}$", en: "$12\\text{ cm}$" },
      { id: "c", ne: "$\\sqrt{194}\\text{ cm}$", en: "$\\sqrt{194}\\text{ cm}$" },
      { id: "d", ne: "$18\\text{ cm}$", en: "$18\\text{ cm}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$13 - 5 = 8$ घटाउने होइन; $\\angle OTP = 90^\\circ$ भएकाले पाइथागोरस साध्य लगाउनुपर्छ।",
        en: "Apply Pythagoras since radius OT is perpendicular to tangent PT.",
      },
      c: {
        ne: "$OP = 13$ कर्ण (Hypotenuse) भएकाले $13^2 - 5^2$ घटाउनुपर्छ, जोड्ने होइन।",
        en: "OP = 13 is hypotenuse, so PT² = 13² - 5².",
      },
    },
    explanation: {
      ne: "$\\angle OTP = 90^\\circ \\implies PT = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\text{ cm}$।",
      en: "$PT = \\sqrt{OP^2 - r^2} = \\sqrt{13^2 - 5^2} = 12\\text{ cm}$.",
    },
  },
  {
    nodeCode: "math-13-trigonometry",
    title: "SEE Capstone 07: Area of Triangle Using 1/2 ab sin C",
    difficulty: 3,
    marks: 1,
    tags: ["see", "maths", "trigonometry"],
    ne: "यदि $\\triangle ABC$ मा भुजा $a = 8\\text{ cm}$, $b = 10\\text{ cm}$ र तिनीहरू बीचको कोण $C = 30^\\circ$ भए त्रिभुजको क्षेत्रफल कति हुन्छ ?",
    en: "Find the area of $\\triangle ABC$ given $a = 8\\text{ cm}$, $b = 10\\text{ cm}$, and included angle $C = 30^\\circ$.",
    options: [
      { id: "a", ne: "$40\\text{ cm}^2$", en: "$40\\text{ cm}^2$" },
      { id: "b", ne: "$20\\sqrt{3}\\text{ cm}^2$", en: "$20\\sqrt{3}\\text{ cm}^2$" },
      { id: "c", ne: "$20\\text{ cm}^2$", en: "$20\\text{ cm}^2$" },
      { id: "d", ne: "$80\\text{ cm}^2$", en: "$80\\text{ cm}^2$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$40\\text{ cm}^2$ त कोण $90^\\circ$ हुँदा मात्र आउँछ; यहाँ $\\sin 30^\\circ = 0.5$ ले गुणन हुन्छ।",
        en: "Multiply ½(8)(10) = 40 by sin 30° = 0.5 to get 20.",
      },
      b: { ne: "$20\\sqrt{3}$ कोण $60^\\circ$ हुँदा आउँछ।", en: "20√3 applies to 60°, not 30°." },
    },
    explanation: {
      ne: "$\\text{Area} = \\frac{1}{2}ab\\sin C = \\frac{1}{2}(8)(10)\\sin 30^\\circ = 40 \\times \\frac{1}{2} = 20\\text{ cm}^2$।",
      en: "$\\frac{1}{2}(8)(10)\\sin 30^\\circ = 40 \\times 0.5 = 20\\text{ cm}^2$.",
    },
  },
  {
    nodeCode: "math-15-probability",
    title: "SEE Capstone 08: Fair Die and Coin Combined Event",
    difficulty: 5,
    marks: 1,
    tags: ["see", "maths", "probability"],
    ne: "एउटा सिक्का र एउटा निष्पक्ष पासा सँगै उफार्दा सिक्कामा **टेल (Tail)** र पासामा **जोड सङ्ख्या (Even number)** आउने सम्भावना कति हुन्छ ?",
    en: "A fair coin and a fair 6-sided die are tossed together. Find the probability of getting a **Tail** and an **even number**.",
    options: [
      { id: "a", ne: "$\\frac{1}{12}$", en: "$\\frac{1}{12}$" },
      { id: "b", ne: "$\\frac{1}{2}$", en: "$\\frac{1}{2}$" },
      { id: "c", ne: "$\\frac{3}{4}$", en: "$\\frac{3}{4}$" },
      { id: "d", ne: "$\\frac{1}{4}$", en: "$\\frac{1}{4}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "पासामा जोड सङ्ख्या `{2, 4, 6}` अर्थात् $3/6 = 1/2$ हुन्छ, $1/6$ होइन।",
        en: "P(even) = 3/6 = 1/2, so ½ × ½ = ¼.",
      },
      b: { ne: "स्वतन्त्र घटना सँगै (AND) पर्दा सम्भावना गुणन हुन्छ, एउटाको मात्र होइन।", en: "Multiply ½ × ½ = ¼." },
    },
    explanation: {
      ne: "$P(\\text{Tail}) = \\frac{1}{2}$, $P(\\text{Even}) = \\frac{3}{6} = \\frac{1}{2} \\implies \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$।",
      en: "$\\frac{1}{2} \\times \\frac{3}{6} = \\frac{1}{4}$.",
    },
  },
  {
    nodeCode: "sci-04-heredity",
    title: "SEE Capstone 09: Chromosomal Count Diploid vs Gamete",
    difficulty: 1,
    marks: 1,
    tags: ["see", "science", "genetics"],
    ne: "अर्धसूत्री विभाजन (Meiosis) मुख्यतया कुन कोषहरूको निर्माणका लागि प्रजनन अङ्ग (Gonads) मा हुन्छ ?",
    en: "**Meiosis** takes place primarily in reproductive organs to form:",
    options: [
      {
        id: "a",
        ne: "अगुणित युग्मक कोषहरू (Haploid gametes — शुक्रकीट/डिम्ब)",
        en: "Haploid gametes (sperm & ova)",
      },
      { id: "b", ne: "छाला र हाडका काया कोषहरू", en: "Somatic skin & bone cells" },
      { id: "c", ne: "रातो रक्तकोष (RBC)", en: "Red blood cells" },
      { id: "d", ne: "स्नायु कोष (Neurons)", en: "Motor neurons" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "काया कोषको वृद्धि र घाउ मर्मत माइटोसिस (Mitosis) बाट हुन्छ।",
        en: "Growth and repair use mitosis.",
      },
      c: {
        ne: "RBC हाडको मासी (Bone marrow) मा बन्छन्।",
        en: "RBCs originate from stem cells in bone marrow.",
      },
    },
    explanation: {
      ne: "प्रजनन कोष (Germ cells) मा मेयोसिस भई आधा क्रोमोजोम ($n$) भएका युग्मकहरू बन्छन्।",
      en: "Meiosis halves chromosome number ($2n \\to n$) to form haploid gametes.",
    },
  },
  {
    nodeCode: "sci-05-life-process",
    title: "SEE Capstone 10: High Uric Acid vs Diabetes Causes",
    difficulty: 3,
    marks: 1,
    tags: ["see", "science", "health"],
    ne: "रगतमा **युरिक एसिड (Uric acid)** को मात्रा अत्यधिक बढेर जोर्नीहरू सुन्निने र दुख्ने रोगलाई के भनिन्छ ?",
    en: "Painful inflammation of joints caused by crystallization of excess **uric acid** is clinically termed:",
    options: [
      { id: "a", ne: "रक्तअल्पता (Anaemia)", en: "Anaemia" },
      { id: "b", ne: "गाउट / बाथ (Gout)", en: "Gout" },
      { id: "c", ne: "मधुमेह (Diabetes)", en: "Diabetes mellitus" },
      { id: "d", ne: "हेमोफिलिया", en: "Haemophilia" },
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "Anaemia हेमोग्लोबिन/RBC कमीले हुन्छ।", en: "Anaemia reflects low haemoglobin." },
      c: { ne: "Diabetes रगतमा ग्लुकोज नियन्त्रण नहुँदा हुन्छ।", en: "Diabetes involves elevated blood glucose." },
    },
    explanation: {
      ne: "प्युरीन (Purine) युक्त रातो मासु/गेडागुडी अधिक खाँदा वा मृगौलाले नछान्दा **Gout (युरिक एसिड बाथ)** हुन्छ।",
      en: "Accumulated urate crystals inside joints cause **Gout**.",
    },
  },
  {
    nodeCode: "science-technology-force",
    title: "SEE Capstone 11: Altitude Variation of g Acceleration",
    difficulty: 4,
    marks: 1,
    tags: ["see", "science", "gravitation"],
    ne: "पृथ्वीको सतह ($R$) बाट **$h = R$ उचाइमा** पुग्दा गुरुत्व प्रवेग **$g'$** सतहको $g$ को तुलनामा कति हुन्छ ?",
    en: "At an altitude **$h = R$** (one Earth radius above Earth's surface), how does acceleration due to gravity $g'$ compare to surface $g$?",
    options: [
      { id: "a", ne: "$g / 2$", en: "$g / 2$" },
      { id: "b", ne: "$0$", en: "$0$" },
      { id: "c", ne: "$g / 4$", en: "$g / 4$" },
      { id: "d", ne: "$2g$", en: "$2g$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$g' = g \\left(\\frac{R}{R+h}\\right)^2$ मा दुरी दोब्बर हुँदा वर्गले घटेर $1/4$ हुन्छ, $1/2$ होइन।",
        en: "Inverse-square law gives 1 / (2)² = 1/4, not 1/2.",
      },
      b: {
        ne: "अति धेरै उचाइमा पनि $g$ ठ्याक्कै शून्य हुँदैन (अन्तरिक्षमा मात्र नगन्य हुन्छ)।",
        en: "Gravity drops inversely as square distance rather than hitting zero at h = R.",
      },
    },
    explanation: {
      ne: "केन्द्रबाट दूरी $= R + R = 2R$ हुने भएकाले $g' = \\frac{GM}{(2R)^2} = \\frac{g}{4}$।",
      en: "$g' = \\frac{g}{(1 + h/R)^2} = \\frac{g}{(1 + 1)^2} = \\frac{g}{4}$.",
    },
  },
  {
    nodeCode: "sci-08-pressure",
    title: "SEE Capstone 12: Atmospheric Barometer Mercury Height",
    difficulty: 2,
    marks: 1,
    tags: ["see", "science", "pressure"],
    ne: "समुद्री सतहमा सामान्य वायुमण्डलीय चाप ($1\\text{ atm}$) पारो (Mercury) को ब्यारोमिटरमा कति उचाइसँग बराबर हुन्छ ?",
    en: "Standard atmospheric pressure ($1\\text{ atm}$) at sea level supports what column height of mercury in a barometer?",
    options: [
      { id: "a", ne: "$76\\text{ m}$", en: "$76\\text{ m}$" },
      { id: "b", ne: "$100\\text{ cm}$", en: "$100\\text{ cm}$" },
      { id: "c", ne: "$760\\text{ cm}$", en: "$760\\text{ cm}$" },
      { id: "d", ne: "$760\\text{ mm}$ ($76\\text{ cm}$)", en: "$760\\text{ mm}$ ($76\\text{ cm}$)" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$76$ मिटर होइन सेन्टिमिटर हो; पानीको स्तम्भ मात्र करिब $10.3\\text{ m}$ हुन्छ।",
        en: "76 cm (0.76 m), not 76 metres.",
      },
      c: { ne: "$760$ मिलिमिटर हुन्छ, सेन्टिमिटर होइन।", en: "760 is in millimetres (76 cm)." },
    },
    explanation: {
      ne: "सामान्य वायुमण्डलीय चाप $= 760\\text{ mmHg} = 76\\text{ cmHg} \\approx 1.013 \\times 10^5\\text{ Pa}$।",
      en: "$1\\text{ atm} = 760\\text{ mmHg} = 76\\text{ cmHg}$.",
    },
  },
  {
    nodeCode: "sci-10-wave-light",
    title: "SEE Capstone 13: Long-Sightedness Hypermetropia Correction",
    difficulty: 3,
    marks: 1,
    tags: ["see", "science", "optics"],
    ne: "**दूरदृष्टि दोष (Hypermetropia)** मा नजिकका अक्षर धमिलो देखिँदा प्रतिबिम्ब रेटिनाभन्दा **पछाडि** बन्छ; यसको सुधारका लागि कुन लेन्स चाहिन्छ ?",
    en: "In **hypermetropia (long-sightedness)**, light from nearby objects focuses behind the retina. Which lens corrects it?",
    options: [
      { id: "a", ne: "उत्तल लेन्स (Convex lens)", en: "Convex (converging) lens" },
      { id: "b", ne: "अवतल लेन्स (Concave lens)", en: "Concave (diverging) lens" },
      { id: "c", ne: "बेलनाकार लेन्स (Cylindrical lens)", en: "Cylindrical lens" },
      { id: "d", ne: "समतल ऐना", en: "Plane glass" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "अवतल (Concave) लेन्स निकटदृष्टि दोष (Myopia) सुधार गर्न प्रयोग गरिन्छ।",
        en: "Concave lens fixes myopia (short-sightedness).",
      },
      c: { ne: "बेलनाकार लेन्स Astigmatism सुधारमा प्रयोग हुन्छ।", en: "Cylindrical lenses fix astigmatism." },
    },
    explanation: {
      ne: "रेटिना पछाडि बनेको प्रतिबिम्बलाई अगाडि तान्न अभिसारी (**Convex**) लेन्स प्रयोग गरिन्छ।",
      en: "A converging **convex lens** brings the focus forward onto the retina.",
    },
  },
  {
    nodeCode: "sci-11-electricity-magnetism",
    title: "SEE Capstone 14: Step-Down Transformer Turns Inequality",
    difficulty: 2,
    marks: 1,
    tags: ["see", "science", "transformers"],
    ne: "$220\\text{ V}$ AC लाई $12\\text{ V}$ मोबाइल चार्जरमा घटाउने **Step-down ट्रान्सफर्मर** मा कुन सम्बन्ध सत्य हुन्छ ?",
    en: "In a **step-down transformer** converting $220\\text{ V}$ AC to $12\\text{ V}$ AC, how do primary ($N_p$) and secondary ($N_s$) coil turns compare?",
    options: [
      { id: "a", ne: "$N_s > N_p$", en: "$N_s > N_p$" },
      { id: "b", ne: "$N_p > N_s$", en: "$N_p > N_s$" },
      { id: "c", ne: "$N_p = N_s$", en: "$N_p = N_s$" },
      { id: "d", ne: "ट्रान्सफर्मर DC मा मात्र चल्छ", en: "Operates solely on DC" },
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "$N_s > N_p$ ले भोल्टेज बढाउँछ (Step-up)।", en: "Ns > Np steps UP voltage." },
      d: {
        ne: "ट्रान्सफर्मर अन्योन्य प्रेरण (AC) मा मात्र चल्छ, स्थिर DC मा काम गर्दैन।",
        en: "Transformers require changing flux (AC), never steady DC.",
      },
    },
    explanation: {
      ne: "$V_s / V_p = N_s / N_p$ भएकाले भोल्टेज घटाउन सेकेन्डरी फेरा कम ($N_s < N_p$) राखिन्छ।",
      en: "Stepping down voltage requires fewer secondary turns ($N_p > N_s$).",
    },
  },
  {
    nodeCode: "sci-15-chemical-reactions",
    title: "SEE Capstone 15: Endothermic vs Exothermic Decomposition Thermal",
    difficulty: 3,
    marks: 1,
    tags: ["see", "science", "reactions"],
    ne: "चूनढुङ्गा तताउँदा हुने विच्छेदन प्रतिक्रिया $\\text{CaCO}_3 + \\text{Heat} \\to \\text{CaO} + \\text{CO}_2$ कस्तो प्रकारको ऊर्जा प्रतिक्रिया हो ?",
    en: "Thermal decomposition of limestone ($\\text{CaCO}_3 + \\text{Heat} \\to \\text{CaO} + \\text{CO}_2$) is classified thermally as:",
    options: [
      { id: "a", ne: "तापक्षेपी (Exothermic)", en: "Exothermic" },
      { id: "b", ne: "विद्युत् अपघटन", en: "Electrolysis" },
      { id: "c", ne: "तापशोषी (Endothermic)", en: "Endothermic" },
      { id: "d", ne: "तटस्थीकरण", en: "Neutralization" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "यहाँ प्रतिक्रिया सम्पन्न हुन बाहिरबाट ताप (ऊर्जा) सोसिएको छ, निष्कासन भएको होइन।",
        en: "Thermal decomposition absorbs external heat, making it endothermic.",
      },
      b: {
        ne: "यो तापद्वारा गरिएको विच्छेदन हो, विद्युत्‌द्वारा होइन।",
        en: "Heat drives thermal decomposition rather than electric current.",
      },
    },
    explanation: {
      ne: "रासायनिक बन्धन तोड्न बाह्य ताप ऊर्जा अवशोषित गर्ने प्रतिक्रियालाई **तापशोषी (Endothermic)** भनिन्छ।",
      en: "Reactions requiring continuous heat absorption are **endothermic**.",
    },
  },
  {
    nodeCode: "sci-16-gases",
    title: "SEE Capstone 16: Ammonia Dry Over Quicklime CaO Reason",
    difficulty: 5,
    marks: 1,
    tags: ["see", "science", "gases"],
    ne: "प्रयोगशालामा उत्पादित **अमोनिया ग्यास ($\\text{NH}_3$)** सुकाउन सान्द्र $\\text{H}_2\\text{SO}_4$ वा निर्जल $\\text{CaCl}_2$ प्रयोग नगरी **चून ($\\text{CaO}$)** किन प्रयोग गरिन्छ ?",
    en: "Why is laboratory **ammonia ($\\text{NH}_3$)** dried over quicklime ($\\text{CaO}$) instead of concentrated $\\text{H}_2\\text{SO}_4$?",
    options: [
      { id: "a", ne: "$\\text{CaO}$ धेरै सस्तो भएकाले मात्र", en: "Solely because CaO is cheaper" },
      { id: "b", ne: "अमोनिया पानीभन्दा गरुङ्गो हुने भएकाले", en: "Because ammonia is heavier than water" },
      { id: "c", ne: "अमोनिया सान्द्र अम्लमा आगो लाग्ने भएकाले", en: "Because ammonia catches fire in acid" },
      {
        id: "d",
        ne: "अमोनिया क्षारीय ग्यास भएकाले अम्ल $\\text{H}_2\\text{SO}_4$ सँग प्रतिक्रिया गरी लवण बनाउँछ तर क्षारीय $\\text{CaO}$ सँग प्रतिक्रिया गर्दैन",
        en: "Basic $\\text{NH}_3$ reacts with acidic $\\text{H}_2\\text{SO}_4$ (and complexes $\\text{CaCl}_2$), whereas basic $\\text{CaO}$ dries it safely",
      },
    ],
    correct: "d",
    whyWrong: {
      b: {
        ne: "अमोनिया हावाभन्दा हल्का हुन्छ र ऊर्ध्व विस्थापन (Downward displacement of air) बाट जम्मा गरिन्छ।",
        en: "Ammonia is lighter than air.",
      },
      c: {
        ne: "$2\\text{NH}_3 + \\text{H}_2\\text{SO}_4 \\to (\\text{NH}_4)_2\\text{SO}_4$ लवण बन्छ, आगो लाग्दैन।",
        en: "It reacts to form ammonium sulfate salt.",
      },
    },
    explanation: {
      ne: "अमोनिया क्षारीय प्रकृतिको हुने हुँदा $\\text{H}_2\\text{SO}_4$ सँग $(NH_4)_2SO_4$ बनाउँछ, त्यसैले क्षारीय **Quicklime (CaO)** ले मात्र सुरक्षित रूपमा सुकाउँछ।",
      en: "Since $\\text{NH}_3$ is a base, acidic drying agents neutralize it; basic **$\text{CaO}$** removes moisture cleanly.",
    },
  },
];

/**
 * Wave 32 Part B — NEB Class 11 Capstone Question Bank (8 MCQs).
 * 3 Easy, 3 Medium, 2 Hard; 2 each across a/b/c/d.
 */
export const WAVE32_NEB11_CAPSTONE_QUESTIONS: BankQuestionSpec[] = [
  {
    nodeCode: "c11-phy-dynamics",
    title: "NEB 11 Capstone 01: Action-Reaction Law Different Bodies",
    difficulty: 1,
    marks: 1,
    tags: ["neb11", "physics", "laws"],
    ne: "न्यूटनको तेस्रो नियमअनुसार **क्रिया र प्रतिक्रिया बल (Action and Reaction forces)** कहिल्यै एकअर्कालाई रद्द (Cancel) गर्दैनन्, किन ?",
    en: "Why do Newton's Third Law **action and reaction forces** never cancel each other out?",
    options: [
      {
        id: "a",
        ne: "किनकि तिनीहरू सधैँ **दुई भिन्न वस्तुहरू (Two different bodies)** मा लाग्दछन्",
        en: "Because they always act on **two different bodies**",
      },
      { id: "b", ne: "किनकि तिनीहरूको परिमाण फरक हुन्छ", en: "Because their magnitudes differ" },
      { id: "c", ne: "किनकि तिनीहरू एउटै दिशामा लाग्दछन्", en: "Because they act in the same direction" },
      { id: "d", ne: "किनकि प्रतिक्रिया ढिलो सुरु हुन्छ", en: "Because reaction acts later" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "तिनीहरूको परिमाण सधैँ बराबर र दिशा विपरीत हुन्छ।", en: "Magnitudes are always strictly equal." },
      d: {
        ne: "क्रिया र प्रतिक्रिया एकैक्षण (Simultaneously) लाग्दछन्।",
        en: "Action and reaction act simultaneously.",
      },
    },
    explanation: {
      ne: "एउटै वस्तुमा लाग्ने विपरीत बलमात्र आपसमा काटिन्छन्; क्रिया एक वस्तुमा र प्रतिक्रिया अर्को वस्तुमा लाग्छ।",
      en: "Only forces acting on the **same body** cancel; Third Law pairs act on separate interacting objects.",
    },
  },
  {
    nodeCode: "c11-che-atomic-bonding",
    title: "NEB 11 Capstone 02: Ammonia vs Water Bond Angle Lone Pair Repulsion",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "chemistry", "vsepr"],
    ne: "दुवै $sp^3$ संकरण भए पनि $\\text{NH}_3$ ($107^\\circ$) भन्दा $\\text{H}_2\\text{O}$ ($104.5^\\circ$) को बन्धन कोण सानो हुनुको कारण के हो ?",
    en: "Why is the bond angle in $\\text{H}_2\\text{O}$ ($104.5^\\circ$) smaller than in $\\text{NH}_3$ ($107^\\circ$) even though both are $sp^3$?",
    options: [
      { id: "a", ne: "अक्सिजनको परमाणु आकार सानो हुनु", en: "Oxygen has no lone pairs" },
      {
        id: "b",
        ne: "पानीमा अक्सिजनमाथि **२ वटा लोन पेयर (lp–lp प्रतिकर्षण)** हुनु, जबकि अमोनियामा १ मात्र छ",
        en: "Oxygen carries **2 lone pairs** ($lp\\text{–}lp > lp\\text{–}bp$ repulsion), compressing bond pairs further",
      },
      { id: "c", ne: "हाइड्रोजन बन्धन अभाव", en: "Absence of hydrogen atoms" },
      { id: "d", ne: "अमोनिया समतलीय हुनु", en: "Ammonia is trigonal planar" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "अक्सिजनमा २ र नाइट्रोजनमा १ लोन पेयर (Lone pair) हुन्छ।",
        en: "O has 2 lone pairs while N has 1.",
      },
      d: { ne: "अमोनिया त्रिभुजाकार पिरामिड (Trigonal pyramidal) हो।", en: "NH3 is trigonal pyramidal." },
    },
    explanation: {
      ne: "VSEPR प्रतिकर्षण क्रम $lp\\text{–}lp > lp\\text{–}bp > bp\\text{–}bp$ अनुसार २ लोन पेयरले बन्धनलाई अझ नजिक च्याप्छन्।",
      en: "Two lone pairs on O exert stronger repulsion than Nitrogen's single lone pair.",
    },
  },
  {
    nodeCode: "c11-mat-calculus",
    title: "NEB 11 Capstone 03: Tangent Slope Perpendicular to Line",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "maths", "calculus"],
    ne: "वक्ररेखा $y = x^2 - 4x + 5$ को कुन बिन्दुमा स्पर्शरेखा (Tangent) X-अक्षसँग **समानान्तर (Slope = 0)** हुन्छ ?",
    en: "At what point on the curve $y = x^2 - 4x + 5$ is the **tangent parallel to the X-axis**?",
    options: [
      { id: "a", ne: "$(0, 5)$", en: "$(0, 5)$" },
      { id: "b", ne: "$(4, 5)$", en: "$(4, 5)$" },
      { id: "c", ne: "$(2, 1)$", en: "$(2, 1)$" },
      { id: "d", ne: "$(-2, 17)$", en: "$(-2, 17)$" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "$x=0$ मा झुकाव $2(0)-4 = -4$ छ।", en: "At x = 0, slope is -4, not 0." },
      b: { ne: "$x=4$ मा झुकाव $8-4 = +4$ छ।", en: "At x = 4, slope is +4." },
    },
    explanation: {
      ne: "$\\frac{dy}{dx} = 2x - 4 = 0 \\implies x = 2$, र $y = 4 - 8 + 5 = 1 \\implies (2, 1)$।",
      en: "$dy/dx = 2x - 4 = 0 \\implies x = 2,\\; y = 1$.",
    },
  },
  {
    nodeCode: "c11-bio-botany",
    title: "NEB 11 Capstone 04: Peptide vs Phosphodiester Linkage",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "biology", "biomolecules"],
    ne: "प्रोटिन शृङ्खलामा दुई **अमीनो एसिड (Amino acids)** आपसमा कुन सहसंयोजक बन्धनले जोडिन्छन् ?",
    en: "Adjacent **amino acid** monomers in a polypeptide protein chain are joined by a:",
    options: [
      { id: "a", ne: "ग्लाइकोसिडिक बन्धन", en: "Glycosidic bond" },
      { id: "b", ne: "फस्फोडाइएस्टर बन्धन", en: "Phosphodiester bond" },
      { id: "c", ne: "इस्टर बन्धन", en: "Ester bond" },
      { id: "d", ne: "पेप्टाइड बन्धन (Peptide bond — $-\\text{CONH}-$)", en: "Peptide bond ($-\\text{CONH}-$)" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "Glycosidic बन्धन कार्बोहाइड्रेट (Polysaccharides) मा हुन्छ।",
        en: "Glycosidic bonds link monosaccharides.",
      },
      b: {
        ne: "Phosphodiester बन्धन DNA र RNA का न्युक्लियोटाइडमा हुन्छ।",
        en: "Phosphodiester bonds link nucleotides in DNA/RNA.",
      },
    },
    explanation: {
      ne: "एक अमीनो एसिडको $-\\text{COOH}$ र अर्कोको $-\\text{NH}_2$ बीच जलनिष्कासन भई **Peptide bond** बन्छ।",
      en: "Condensation between $-\\text{COOH}$ and $-\\text{NH}_2$ forms an amide **peptide bond**.",
    },
  },
  {
    nodeCode: "c11-comp-c-web",
    title: "NEB 11 Capstone 05: C Array Zero-Based Index Access",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "computer", "c"],
    ne: "C मा `int arr[5] = {10, 20, 30, 40, 50};` घोषणा गरिएको छ भने `arr[3]` को मान कति हुन्छ ?",
    en: "Given the C array `int arr[5] = {10, 20, 30, 40, 50};`, what is `arr[3]`?",
    options: [
      { id: "a", ne: "`40`", en: "`40`" },
      { id: "b", ne: "`30`", en: "`30`" },
      { id: "c", ne: "`50`", en: "`50`" },
      { id: "d", ne: "`20`", en: "`20`" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "C मा एरे इन्डेक्स `0` बाट सुरु हुन्छ: `arr[0]=10, arr[1]=20, arr[2]=30, arr[3]=40`।",
        en: "C arrays are zero-indexed, so index 3 is the 4th element (40).",
      },
      c: { ne: "`50` त `arr[4]` हो।", en: "50 is at index 4." },
    },
    explanation: {
      ne: "०-आधारित इन्डेक्स: `arr[0]=10, arr[1]=20, arr[2]=30, arr[3]=40`।",
      en: "Counting from index 0: index 3 evaluates to `40`.",
    },
  },
  {
    nodeCode: "c11-acc-adjustments",
    title: "NEB 11 Capstone 06: Bad Debts Provision Net Debtors Treatment",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "accountancy", "adjustments"],
    ne: "अन्तिम खातामा समायोजनभित्र दिइएको **नयाँ शङ्कास्पद ऋण व्यवस्था (Provision for Bad Debts)** लाई वासलात (Balance Sheet) मा कहाँ देखाइन्छ ?",
    en: "In Final Accounts, a new **Provision for Bad & Doubtful Debts** given in Adjustments is shown in the Balance Sheet by:",
    options: [
      { id: "a", ne: "रोकड (Cash) बाट घटाउने", en: "Deducting from Cash" },
      {
        id: "b",
        ne: "आसामी (Sundry Debtors) बाट घटाउने (र P&L Dr. मा राख्ने)",
        en: "Deducting from Sundry Debtors (and debiting P&L A/c)",
      },
      { id: "c", ne: "पूँजीमा जोड्ने", en: "Adding to Capital" },
      { id: "d", ne: "बिक्रीमा जोड्ने", en: "Adding to Sales" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "शङ्कास्पद ऋण उधारो ग्राहक (Debtors) सँग सम्बन्धित हुन्छ, नगदसँग होइन।",
        en: "Doubtful debts reduce expected receivable collection from Debtors.",
      },
      c: {
        ne: "सम्भावित नोक्सानले नाफा घटाउँछ, पूँजी बढाउँदैन।",
        en: "Conservative provisioning reduces profit/equity.",
      },
    },
    explanation: {
      ne: "रूढीवादिता सिद्धान्तअनुसार P&L Account को डेबिटमा राखी वासलातमा **Sundry Debtors** बाट घटाइन्छ।",
      en: "Debit the provision in P&L A/c and subtract it from **Sundry Debtors** on the Balance Sheet.",
    },
  },
  {
    nodeCode: "c11-eco-micro",
    title: "NEB 11 Capstone 07: Law of Supply Positive Slope",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "economics", "supply"],
    ne: "अन्य कुरा समान रहेमा वस्तुको मूल्य र पूर्ति परिमाणबीच प्रत्यक्ष सम्बन्ध हुने हुनाले **पूर्ति वक्ररेखा (Supply Curve)** कतातिर ढल्केको हुन्छ ?",
    en: "Because price and quantity supplied move directly under the **Law of Supply**, a normal supply curve slopes:",
    options: [
      { id: "a", ne: "तलतिर (Downward)", en: "Downward left to right" },
      { id: "b", ne: "क्षैतिज (Flat horizontal)", en: "Perfectly flat" },
      { id: "c", ne: "माथितिर (Upward left to right)", en: "Upward from left to right" },
      { id: "d", ne: "ऋणात्मक कोणमा", en: "With negative slope" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "तलतिर ढल्केको वक्ररेखा माग वक्ररेखा (Demand curve) हो।",
        en: "Downward slope characterizes demand curves.",
      },
      d: {
        ne: "पूर्ति वक्ररेखाको झुकाव धनात्मक ($+\\Delta P / +\\Delta Q > 0$) हुन्छ।",
        en: "Supply curves have positive slope.",
      },
    },
    explanation: {
      ne: "उच्च मूल्यमा उत्पादकलाई नाफा बढी हुने हुँदा पूर्ति परिमाण बढ्छ, त्यसैले Supply Curve बायाँबाट दायाँ **माथितिर** उकालो हुन्छ।",
      en: "Higher prices incentivize greater output, giving an **upward-sloping** supply curve.",
    },
  },
  {
    nodeCode: "c11-phy-heat-optics",
    title: "NEB 11 Capstone 08: Apparent Depth & Real Depth Refractive Index",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "physics", "optics"],
    ne: "$\\mu = \\frac{4}{3}$ अपवर्तनाङ्क भएको सफा पानीको ट्याङ्कीको वास्तविक गहिराइ $12\\text{ m}$ भए माथिबाट सिधा हेर्दा **आभासी गहिराइ (Apparent depth)** कति देखिन्छ ?",
    en: "Viewed vertically from air above a tank of water ($\\mu = 4/3$) that is $12\\text{ m}$ deep, what is the **apparent depth**?",
    options: [
      { id: "a", ne: "$16\\text{ m}$", en: "$16\\text{ m}$" },
      { id: "b", ne: "$12\\text{ m}$", en: "$12\\text{ m}$" },
      { id: "c", ne: "$6\\text{ m}$", en: "$6\\text{ m}$" },
      { id: "d", ne: "$9\\text{ m}$", en: "$9\\text{ m}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "सघन माध्यम माथि उठेको (कम गहिरो) देखिन्छ: $\\text{Apparent} = \\text{Real} / \\mu$।",
        en: "Water looks shallower, not deeper: divide by μ = 4/3.",
      },
      b: { ne: "अपवर्तनले पिँध माथि उठेको देखिन्छ।", en: "Refraction shifts the apparent bottom upward." },
    },
    explanation: {
      ne: "$\\mu = \\frac{\\text{Real depth}}{\\text{Apparent depth}} \\implies \\text{Apparent depth} = \\frac{12}{4/3} = 9\\text{ m}$।",
      en: "$\\text{Apparent depth} = \\frac{12}{4/3} = 9\\text{ m}$.",
    },
  },
];

/**
 * Wave 32 Part C — NEB Class 12 Capstone Question Bank (8 MCQs).
 * 2 Easy, 3 Medium, 3 Hard; 2 each across a/b/c/d.
 */
export const WAVE32_NEB12_CAPSTONE_QUESTIONS: BankQuestionSpec[] = [
  {
    nodeCode: "c12-phy-mechanics",
    title: "NEB 12 Capstone 01: Angular Momentum Skater Arm Tuck",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "physics", "rotational"],
    ne: "घुमिरहेको बरफ स्केटर (Ice skater) ले हात भित्र खुम्च्याउँदा जडत्वाघूर्ण $I$ घट्छ; **कोणीय संवेग संरक्षण** अनुसार कोणीय वेग $\\omega$ मा के असर पर्छ ?",
    en: "When a spinning ice skater pulls her arms inward (decreasing moment of inertia $I$), conservation of angular momentum causes her angular speed $\\omega$ to:",
    options: [
      { id: "a", ne: "बढ्छ ($I_1\\omega_1 = I_2\\omega_2$)", en: "Increase ($I_1\\omega_1 = I_2\\omega_2$)" },
      { id: "b", ne: "घट्छ", en: "Decrease" },
      { id: "c", ne: "शून्य हुन्छ", en: "Drop to zero" },
      { id: "d", ne: "अपरिवर्तित रहन्छ", en: "Remain unchanged" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "बाहिरी टर्क शून्य हुँदा $I\\omega = \\text{constant}$, त्यसैले $I$ घट्दा $\\omega$ बढ्छ।",
        en: "Smaller I multiplies ω up to preserve Iω.",
      },
      d: { ne: "$L$ स्थिर रहन्छ तर $\\omega$ बढ्छ।", en: "L stays constant while ω increases." },
    },
    explanation: {
      ne: "$L = I\\omega = \\text{अचर}$ भएकाले $I$ घट्दा **$\\omega$ बढ्छ**।",
      en: "With zero external torque, $I\\omega = \\text{const}$, so decreasing $I$ increases $\\omega$.",
    },
  },
  {
    nodeCode: "c12-che-organic",
    title: "NEB 12 Capstone 02: Reimer-Tiemann Reaction Phenol to Salicylaldehyde",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "chemistry", "organic"],
    ne: "फिनोल ($\\text{C}_6\\text{H}_5\\text{OH}$) लाई क्लोरोफर्म ($\\text{CHCl}_3$) र जलीय $\\text{NaOH}$ सँग तताउँदा **स्यालिसाल्डिहाइड** बन्ने अभिक्रिया कुन हो ?",
    en: "Heating phenol with $\\text{CHCl}_3$ and aqueous $\\text{NaOH}$ to yield **salicylaldehyde** (*o*-hydroxybenzaldehyde) is the:",
    options: [
      { id: "a", ne: "कोल्बे अभिक्रिया (Kolbe's reaction)", en: "Kolbe reaction (uses CO₂)" },
      { id: "b", ne: "राइमर–टाइमान अभिक्रिया (Reimer-Tiemann reaction)", en: "Reimer-Tiemann reaction" },
      { id: "c", ne: "उर्ट्ज अभिक्रिया", en: "Wurtz reaction" },
      { id: "d", ne: "हफम्यान अभिक्रिया", en: "Hofmann reaction" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "कोल्बे अभिक्रियामा $\\text{CO}_2$ प्रयोग भई **स्यालिसिलिक अम्ल** बन्छ।",
        en: "Kolbe uses CO₂ to produce salicylic acid.",
      },
      c: { ne: "उर्ट्ज अभिक्रिया अल्काइल हलाइडबाट अल्केन बनाउने विधि हो।", en: "Wurtz couples alkyl halides." },
    },
    explanation: {
      ne: "डाइक्लोरोकार्बिन ($:\\text{CCl}_2$) मध्यवर्तीमार्फत $\\text{C}_6\\text{H}_5\\text{OH} + \\text{CHCl}_3 + \\text{NaOH} \\to$ **Salicylaldehyde** (**Reimer-Tiemann**)।",
      en: "**Reimer-Tiemann reaction** formylates phenol ortho to `-OH` via dichlorocarbene.",
    },
  },
  {
    nodeCode: "c12-mat-algebra",
    title: "NEB 12 Capstone 03: Middle Term Index In Even-Power Binomial",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "maths", "binomial"],
    ne: "द्विपद विस्तार $(x + a)^{10}$ मा कुल ११ पदहरू हुन्छन्; यिनको ठिक **मध्य पद (Middle term)** कुन हो ?",
    en: "In the expansion of $(x + a)^{10}$ (which has $11$ terms), which term is the **single middle term**?",
    options: [
      { id: "a", ne: "पाँचौँ पद ($T_5$)", en: "5th term ($T_5$)" },
      { id: "b", ne: "दशौँ पद ($T_{10}$)", en: "10th term ($T_{10}$)" },
      { id: "c", ne: "छैटौँ पद ($T_6 = T_{10/2 + 1}$)", en: "6th term ($T_6$)" },
      { id: "d", ne: "सातौँ पद ($T_7$)", en: "7th term ($T_7$)" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सम घात $n=10$ हुँदा मध्य पद $n/2 + 1 = 5 + 1 = 6$ औँ पद हुन्छ।",
        en: "Formula is (n/2 + 1)th term = 6th term.",
      },
      d: { ne: "$T_7$ केन्द्रभन्दा एक पद दायाँ छ।", en: "T_7 has 6 terms before it and 4 after." },
    },
    explanation: {
      ne: "जब $n$ सम हुन्छ, तब एउटै मध्य पद $= \\left(\\frac{n}{2} + 1\\right)$ औँ $= \\left(\\frac{10}{2} + 1\\right) = 6$ औँ पद ($T_6$) हुन्छ।",
      en: "For even $n=10$, middle term index is $\\frac{10}{2} + 1 = 6$th term.",
    },
  },
  {
    nodeCode: "c12-bio-zoology",
    title: "NEB 12 Capstone 04: Innate vs Active Vaccination Immunity",
    difficulty: 1,
    marks: 1,
    tags: ["neb12", "biology", "immunology"],
    ne: "खोप (**Vaccination**) लगाएर शरीरमै एन्टिबडी र मेमोरी कोष विकास गराउनु कुन प्रकारको प्रतिरक्षा (**Immunity**) हो ?",
    en: "Immunization via a **vaccine** that stimulates the host's own B/T cells to build memory antibodies confers:",
    options: [
      { id: "a", ne: "प्राकृतिक निष्क्रिय प्रतिरक्षा (Mother's colostrum)", en: "Natural passive immunity" },
      { id: "b", ne: "कृत्रिम निष्क्रिय प्रतिरक्षा (Snake anti-venom)", en: "Artificial passive immunity" },
      { id: "c", ne: "अविशिष्ट अवरोध (Innate skin)", en: "Innate physical barrier" },
      {
        id: "d",
        ne: "कृत्रिम सक्रिय प्रतिरक्षा (Artificially acquired active immunity)",
        en: "Artificial active immunity",
      },
    ],
    correct: "d",
    whyWrong: {
      b: {
        ne: "रेडिमेड एन्टिबडी इन्जेक्सन (जस्तै सर्प विष प्रतिरोधी) Artificial Passive हो; खोपमा शरीरले आफैँ एन्टिबडी बनाउँछ।",
        en: "Preformed antivenom antibodies give passive immunity; vaccines trigger active self-production.",
      },
      a: {
        ne: "आमाको दूध/कोलोस्ट्रम (IgA) Natural passive हो।",
        en: "Maternal IgA/IgG transfer is natural passive immunity.",
      },
    },
    explanation: {
      ne: "कमजोर वा मृत एन्टिजेन (खोप) दिएर शरीरलाई स्वयं एन्टिबडी र स्मृति कोष बनाउन प्रेरित गर्नु **Artificial Active Immunity** हो।",
      en: "Vaccines expose controlled antigens so the recipient develops **artificial active immunity**.",
    },
  },
  {
    nodeCode: "c12-comp-dbms-net",
    title: "NEB 12 Capstone 05: Class C Default Subnet Mask /24",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "computer", "networking"],
    ne: "IPv4 को **Class C** सञ्जाल (जस्तै `192.168.1.10`) का लागि मानक पूर्वनिर्धारित **सबनेट मास्क (Default Subnet Mask)** कुन हो ?",
    en: "What is the standard default **subnet mask** for an IPv4 **Class C** network (`192–223`)?",
    options: [
      { id: "a", ne: "`255.255.255.0` (`/24`)", en: "`255.255.255.0` (`/24`)" },
      { id: "b", ne: "`255.0.0.0` (`/8`)", en: "`255.0.0.0` (`/8`)" },
      { id: "c", ne: "`255.255.0.0` (`/16`)", en: "`255.255.0.0` (`/16`)" },
      { id: "d", ne: "`255.255.255.255`", en: "`255.255.255.255`" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "`255.0.0.0` त Class A सञ्जालको मास्क हो।", en: "255.0.0.0 is Class A." },
      c: { ne: "`255.255.0.0` Class B को मास्क हो।", en: "255.255.0.0 is Class B." },
    },
    explanation: {
      ne: "Class C मा सुरुका ३ अक्टेट (24 बिट) नेटवर्क र अन्तिम १ अक्टेट होस्टका लागि हुने भएकाले **`255.255.255.0`** प्रयोग हुन्छ।",
      en: "Class C allocates 24 network bits → **`255.255.255.0`**.",
    },
  },
  {
    nodeCode: "c12-acc-company",
    title: "NEB 12 Capstone 06: Cash Flow Classification of Dividend Paid",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "accountancy", "cashflow"],
    ne: "नगद प्रवाह विवरण (Cash Flow Statement) तयार गर्दा शेयरधनीलाई गरिएको **नगद लाभांश भुक्तानी (Dividend Paid)** कुन गतिविधिमा राखिन्छ ?",
    en: "In a **Cash Flow Statement**, **Dividends Paid** to shareholders are classified under:",
    options: [
      { id: "a", ne: "सञ्चालन गतिविधि (Operating)", en: "Operating Activities" },
      {
        id: "b",
        ne: "वित्तीय गतिविधि (Financing Activities — Outflow)",
        en: "Financing Activities (Cash Outflow)",
      },
      { id: "c", ne: "लगानी गतिविधि (Investing)", en: "Investing Activities" },
      { id: "d", ne: "कुनै पनि गतिविधिमा पर्दैन", en: "Excluded from Cash Flow" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "व्यावसायिक लाभांश भुक्तानी पूँजी प्रदायकलाई दिने प्रतिफल हो, दैनिक सञ्चालन खर्च होइन।",
        en: "Shareholder dividends reward equity capital providers (Financing).",
      },
      c: {
        ne: "अन्य कम्पनीमा गरेको लगानीबाट **प्राप्त** लाभांश (Dividend Received) पो Investing हुन्छ।",
        en: "Dividend RECEIVED is Investing inflow; dividend PAID is Financing outflow.",
      },
    },
    explanation: {
      ne: "शेयर/ऋण पूँजीसँग सम्बन्धित निकासा (Share issue, Loan, **Dividend Paid**) **Financing Activities** मा पर्दछन्।",
      en: "Equity capital servicing such as **Dividends Paid** is a **Financing Activity outflow**.",
    },
  },
  {
    nodeCode: "c12-eco-macro",
    title: "NEB 12 Capstone 07: Monetary Policy Central Bank Repo Tool",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "economics", "banking"],
    ne: "नेपालमा **मौद्रिक नीति (Monetary Policy)** निर्माण गरी वाणिज्य बैंकहरूको तरलता र ब्याजदर नियमन गर्ने प्रमुख संस्था कुन हो ?",
    en: "Which institution formulates and implements **Monetary Policy** in Nepal?",
    options: [
      { id: "a", ne: "अर्थ मन्त्रालय (Ministry of Finance — Fiscal policy)", en: "Ministry of Finance" },
      { id: "b", ne: "नेपाल धितोपत्र बोर्ड (SEBON)", en: "SEBON" },
      {
        id: "c",
        ne: "नेपाल राष्ट्र बैंक (Nepal Rastra Bank — Central Bank)",
        en: "Nepal Rastra Bank (Central Bank)",
      },
      { id: "d", ne: "राष्ट्रिय योजना आयोग", en: "National Planning Commission" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "अर्थ मन्त्रालयले कर र सरकारी बजेटसम्बन्धी **वित्त नीति (Fiscal Policy)** बनाउँछ।",
        en: "Ministry of Finance handles Fiscal Policy (taxation & budget).",
      },
      b: { ne: "SEBON पूँजी बजार/सेयर नियमनकारी निकाय हो।", en: "SEBON regulates securities markets." },
    },
    explanation: {
      ne: "केन्द्रीय बैंकको हैसियतले **नेपाल राष्ट्र बैंक** ले ब्याजदर कोरिडोर, CRR/SLR र मुद्रास्फीति नियन्त्रण गर्न मौद्रिक नीति जारी गर्छ।",
      en: "**Nepal Rastra Bank** sets policy rates, reserve ratios, and monetary policy.",
    },
  },
  {
    nodeCode: "c12-phy-modern",
    title: "NEB 12 Capstone 08: Stopping Potential vs Work Function Graph Intercept",
    difficulty: 5,
    marks: 1,
    tags: ["neb12", "physics", "quantum"],
    ne: "फोटोइलेक्ट्रिक प्रयोगमा **रोक्ने विभवान्तर $V_s$ र आवृत्ति $f$** बीचको सिधा रेखा ग्राफको **झुकाव (Slope $\\frac{\\Delta V_s}{\\Delta f}$)** कुन विश्वव्यापी अनुपात बराबर हुन्छ ?",
    en: "In a photoelectric experiment, what does the **slope** of the linear graph between stopping potential $V_s$ (y-axis) and incident frequency $f$ (x-axis) equal?",
    options: [
      { id: "a", ne: "$h$ (प्ल्याङ्क स्थिराङ्क)", en: "$h$" },
      { id: "b", ne: "$e / h$", en: "$e / h$" },
      { id: "c", ne: "$h \\cdot e$", en: "$h \\cdot e$" },
      { id: "d", ne: "$\\frac{h}{e}$", en: "$\\frac{h}{e}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$V_s$ को समीकरण $eV_s = hf - \\phi_0$ भएकाले दुवै पक्षमा $e$ ले भाग गर्दा झुकाव $h/e$ आउँछ।",
        en: "Divide both sides of eVs = hf - φ₀ by electron charge e.",
      },
      b: { ne: "अनुपात $h/e$ हुन्छ, उल्टो $e/h$ होइन।", en: "Slope is h/e (in V·s), not e/h." },
    },
    explanation: {
      ne: "$V_s = \\left(\\frac{h}{e}\\right)f - \\frac{\\phi_0}{e}$ लाई $y = mx + c$ सँग तुलना गर्दा झुकाव **$m = \\frac{h}{e}$** (सबै धातुका लागि समान!) हुन्छ।",
      en: "From $V_s = (h/e)f - \\phi_0/e$, the universal slope is **$h/e$** for any metal.",
    },
  },
];

/**
 * Wave 32 Part D — Entrance & Loksewa Capstone Question Bank (16 MCQs).
 * 5 Easy, 6 Medium, 5 Hard; 4 each across a/b/c/d.
 */
export const WAVE32_ENTRANCE_CAPSTONE_QUESTIONS: BankQuestionSpec[] = [
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Capstone 01: Dimensional Consistency Force = Energy / Distance",
    difficulty: 1,
    marks: 1,
    tags: ["ioe", "physics", "dimensions"],
    ne: "**कार्य / दूरी** (Work per unit distance) ले कुन भौतिक राशिको विमीय सूत्र दिन्छ ?",
    en: "**Work / Distance** has the exact dimensions of:",
    options: [
      { id: "a", ne: "बल (Force — $[MLT^{-2}]$)", en: "Force ($[MLT^{-2}]$)" },
      { id: "b", ne: "चाप (Pressure)", en: "Pressure" },
      { id: "c", ne: "संवेग (Momentum)", en: "Momentum" },
      { id: "d", ne: "सामर्थ्य (Power)", en: "Power" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "चाप भनेको ऊर्जा प्रति एकाइ **आयतन** (Work / Volume) बराबर हुन्छ।",
        en: "Energy/volume shares dimensions with pressure.",
      },
      d: { ne: "सामर्थ्य कार्य / समय हो।", en: "Power is Work / Time." },
    },
    explanation: {
      ne: "$W = F \\cdot d \\implies F = W/d$ भएको हुनाले विमीय सूत्र **$[MLT^{-2}]$ (Force)** आउँछ।",
      en: "Since $W = F\\cdot d$, $W/d = F$ ($[MLT^{-2}]$).",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "IOE Capstone 02: Capacitor Equivalent Series Capacitance Drop",
    difficulty: 4,
    marks: 1,
    tags: ["ioe", "physics", "capacitors"],
    ne: "तीनवटा समान $6\\,\\mu\\text{F}$ का क्यापासिटरहरू **श्रेणी (Series)** क्रममा जोडिँदा जम्मा समतुल्य धारिता ($C_{\\text{eq}}$) कति हुन्छ ?",
    en: "Three identical $6\\,\\mu\\text{F}$ capacitors are connected in **series**. What is the equivalent capacitance?",
    options: [
      { id: "a", ne: "$18\\,\\mu\\text{F}$", en: "$18\\,\\mu\\text{F}$" },
      { id: "b", ne: "$2\\,\\mu\\text{F}$", en: "$2\\,\\mu\\text{F}$" },
      { id: "c", ne: "$3\\,\\mu\\text{F}$", en: "$3\\,\\mu\\text{F}$" },
      { id: "d", ne: "$9\\,\\mu\\text{F}$", en: "$9\\,\\mu\\text{F}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$18\\,\\mu\\text{F}$ समानान्तर (Parallel) जोड्दा आउँछ; क्यापासिटरको सूत्र प्रतिरोधको ठिक उल्टो हुन्छ!",
        en: "Parallel capacitors add (18 μF); series capacitors divide C/n = 6/3 = 2 μF.",
      },
      c: { ne: "$6/2 = 3$ दुईवटा जोड्दा मात्र हुन्छ।", en: "Divide by 3 identical capacitors: 6/3 = 2 μF." },
    },
    explanation: {
      ne: "$\\frac{1}{C_{\\text{eq}}} = \\frac{1}{6} + \\frac{1}{6} + \\frac{1}{6} = \\frac{3}{6} \\implies C_{\\text{eq}} = 2\\,\\mu\\text{F}$।",
      en: "$C_{\\text{eq}} = C/n = 6/3 = 2\\,\\mu\\text{F}$.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "IOE Capstone 03: Graham's Law Molar Mass Diffusion Ratio",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "chemistry", "gases"],
    ne: "कुनै अज्ञात ग्यास $X$ को विसरण गति मिथेन ($\\text{CH}_4, M=16$) को **आधा** छ भने ग्यास $X$ को मोलर पिण्ड कति हुन्छ ?",
    en: "An unknown gas $X$ effuses at **half** the rate of methane ($\\text{CH}_4$, $M=16\\text{ g/mol}$). What is the molar mass of $X$?",
    options: [
      { id: "a", ne: "$8\\text{ g/mol}$", en: "$8\\text{ g/mol}$" },
      { id: "b", ne: "$32\\text{ g/mol}$", en: "$32\\text{ g/mol}$" },
      {
        id: "c",
        ne: "$64\\text{ g/mol}$ (जस्तै $\\text{SO}_2$)",
        en: "$64\\text{ g/mol}$ (e.g., $\\text{SO}_2$)",
      },
      { id: "d", ne: "$4\\text{ g/mol}$", en: "$4\\text{ g/mol}$" },
    ],
    correct: "c",
    whyWrong: {
      b: {
        ne: "$r$ आधा हुन मोलर पिण्ड $2^2 = 4$ गुणा भारी हुनुपर्छ ($16 \\times 4 = 64$)।",
        en: "Rate halves when molar mass quadruples: 16 × 4 = 64 g/mol.",
      },
      a: { ne: "ढिलो ग्यास भारी हुनुपर्छ, हल्का होइन।", en: "Slower effusion means heavier molar mass." },
    },
    explanation: {
      ne: "$\\frac{r_X}{r_{\\text{CH}_4}} = \\frac{1}{2} = \\sqrt{\\frac{16}{M_X}} \\implies \\frac{16}{M_X} = \\frac{1}{4} \\implies M_X = 64\\text{ g/mol}$।",
      en: "$(\\frac{1}{2})^2 = \\frac{16}{M_X} \\implies M_X = 64\\text{ g/mol}$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Capstone 04: Continuity Function Value Limit Check",
    difficulty: 5,
    marks: 1,
    tags: ["ioe", "maths", "calculus"],
    ne: "यदि $f(x) = \\frac{x^2 - 16}{x - 4}$ ($x \\neq 4$) र $f(4) = k$ बिन्दु $x = 4$ मा सन्तत (Continuous) भए $k$ को मान कति हुन्छ ?",
    en: "Given $f(x) = \\frac{x^2 - 16}{x - 4}$ for $x \\neq 4$, what value $f(4) = k$ makes $f$ **continuous** at $x = 4$?",
    options: [
      { id: "a", ne: "$4$", en: "$4$" },
      { id: "b", ne: "$0$", en: "$0$" },
      { id: "c", ne: "$16$", en: "$16$" },
      { id: "d", ne: "$8$", en: "$8$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$(x-4)$ काटेपछि $x + 4$ बाँकी रहन्छ: $4 + 4 = 8$।",
        en: "Cancel (x - 4) to evaluate 4 + 4 = 8.",
      },
      b: { ne: "$0/0$ अनिर्णित रूप हटाएपछि $8$ आउँछ।", en: "Evaluate the limit after factoring x² - 16." },
    },
    explanation: {
      ne: "$k = \\lim_{x\\to 4} \\frac{(x-4)(x+4)}{x-4} = 4 + 4 = 8$।",
      en: "$k = \\lim_{x\\to 4}(x + 4) = 8$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "IOE Capstone 05: Scalar Dot Product Orthogonal Condition",
    difficulty: 2,
    marks: 1,
    tags: ["ioe", "maths", "vectors"],
    ne: "कुन शर्तमा दुई अशून्य सदिश $\\vec{u}$ र $\\vec{v}$ परस्पर **लम्ब ($90^\\circ$)** हुन्छन् ?",
    en: "Two non-zero vectors $\\vec{u}$ and $\\vec{v}$ are perpendicular if and only if:",
    options: [
      { id: "a", ne: "$\\vec{u} \\cdot \\vec{v} = 0$", en: "$\\vec{u} \\cdot \\vec{v} = 0$" },
      { id: "b", ne: "$\\vec{u} \\times \\vec{v} = \\vec{0}$", en: "$\\vec{u} \\times \\vec{v} = \\vec{0}$" },
      { id: "c", ne: "$|\\vec{u}| = |\\vec{v}|$", en: "$|\\vec{u}| = |\\vec{v}|$" },
      { id: "d", ne: "$\\vec{u} + \\vec{v} = \\vec{0}$", en: "$\\vec{u} + \\vec{v} = \\vec{0}$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "क्रस गुणनफल $\\vec{0}$ समानान्तर (Parallel) वा संरेख सदिशमा हुन्छ।",
        en: "Cross product zero signals parallel vectors.",
      },
      d: {
        ne: "$\\vec{u} + \\vec{v} = 0$ विपरीत ($180^\\circ$) सदिशमा हुन्छ।",
        en: "Opposite equal vectors are 180° apart.",
      },
    },
    explanation: {
      ne: "$\\vec{u}\\cdot\\vec{v} = |u||v|\\cos 90^\\circ = 0$।",
      en: "Perpendicularity makes $\\cos 90^\\circ = 0$, zeroing the dot product.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "IOE Capstone 06: Preposition Choice 'Accused Of' vs 'Charged With'",
    difficulty: 3,
    marks: 1,
    tags: ["ioe", "english", "prepositions"],
    ne: "सही Preposition छान्नुहोस्: `The official was accused ______ embezzling public funds.`",
    en: "Choose the correct preposition: `The official was accused ______ embezzling public funds.`",
    options: [
      { id: "a", ne: "`with`", en: "`with`" },
      { id: "b", ne: "`of`", en: "`of`" },
      { id: "c", ne: "`for`", en: "`for`" },
      { id: "d", ne: "`about`", en: "`about`" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`charged WITH` हुन्छ, तर `accused` सँग सधैँ `of` लाग्छ।",
        en: "Use `charged with`, but `accused OF`.",
      },
      c: { ne: "`accused` पछि `for` प्रयोग गरिँदैन।", en: "`accused` collocates strictly with `of`." },
    },
    explanation: {
      ne: "निश्चित शब्द-सम्बद्धता: **`accused of`** र `charged with`।",
      en: "Fixed collocation is **`accused of`**.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Capstone 07: Malaria Vector Female Anopheles Mosquito",
    difficulty: 2,
    marks: 1,
    tags: ["cee", "zoology", "vectors"],
    ne: "मलेरिया परजीवी *Plasmodium* को प्राथमिक पोषक (Definitive host — जहाँ लैङ्गिक चक्र चल्छ) कुन हो ?",
    en: "Which organism serves as the **definitive (primary) host** where sexual reproduction of *Plasmodium* occurs?",
    options: [
      { id: "a", ne: "मानिस (Human)", en: "Human" },
      { id: "b", ne: "भाले क्युलेक्स लामखुट्टे", en: "Male *Culex* mosquito" },
      { id: "c", ne: "पोथी एनोफिलिज लामखुट्टे (Female *Anopheles*)", en: "Female *Anopheles* mosquito" },
      { id: "d", ne: "एडिस एजिप्टाई", en: "*Aedes aegypti*" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "मानिसमा अलैङ्गिक चक्र मात्र हुन्छ, त्यसैले मानिस माध्यमिक (Secondary) पोषक हो।",
        en: "Humans are the secondary host (asexual schizogony).",
      },
      d: { ne: "*Aedes* डेंगी र चिकनगुनिया फैलाउँछ।", en: "*Aedes* transmits dengue." },
    },
    explanation: {
      ne: "युग्मक संलयन (Gametogony/Syngamy) **पोथी एनोफिलिज** को पेटमा हुने भएकाले यही प्राथमिक पोषक हो।",
      en: "Sexual syngamy occurs inside the **female *Anopheles* mosquito**, making it the definitive host.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "CEE Capstone 08: Normal Tidal Volume Adult Human Lungs",
    difficulty: 4,
    marks: 1,
    tags: ["cee", "zoology", "respiration"],
    ne: "सामान्य विश्राम अवस्थामा एक वयस्क मानिसले प्रति श्वास भित्र लिने वा बाहिर फाल्ने **टायडल आयतन (Tidal Volume)** करिब कति हुन्छ ?",
    en: "What is the approximate **Tidal Volume (TV)** moved during one normal quiet breath in an adult?",
    options: [
      { id: "a", ne: "$1,100\\text{ mL}$", en: "$1,100\\text{ mL}$" },
      { id: "b", ne: "$3,000\\text{ mL}$", en: "$3,000\\text{ mL}$" },
      { id: "c", ne: "$4,600\\text{ mL}$", en: "$4,600\\text{ mL}$" },
      { id: "d", ne: "$500\\text{ mL}$", en: "$500\\text{ mL}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$1,100–1,200\\text{ mL}$ अवशिष्ट आयतन (Residual volume) हो।",
        en: "1,100–1,200 mL is Residual Volume / ERV.",
      },
      c: {
        ne: "$4,600\\text{ mL}$ भाइटल क्यापासिटी (Vital capacity) को आसपास हो।",
        en: "~4,600 mL approximates Vital Capacity.",
      },
    },
    explanation: {
      ne: "सामान्य श्वासप्रश्वासको **Tidal Volume ≈ $500\\text{ mL}$** ($6\\text{–}8\\text{ L/min}$ वायुप्रवाह)।",
      en: "Quiet resting **Tidal Volume** averages **$500\\text{ mL}$** per breath.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Capstone 09: RuBisCO Most Abundant Protein Biosphere",
    difficulty: 1,
    marks: 1,
    tags: ["cee", "botany", "enzymes"],
    ne: "समग्र जीवमण्डल (Biosphere) मा पृथ्वीभरि **सबैभन्दा प्रचुर मात्रामा पाइने प्रोटिन/इन्जाइम** कुन हो ?",
    en: "Which enzyme is the **most abundant protein in the entire biosphere**?",
    options: [
      { id: "a", ne: "रुबिस्को (RuBisCO — $\\text{CO}_2$ स्थिरीकरण इन्जाइम)", en: "RuBisCO" },
      { id: "b", ne: "कोलाजेन (Collagen)", en: "Collagen (animals only)" },
      { id: "c", ne: "इन्सुलिन", en: "Insulin" },
      { id: "d", ne: "हेमोग्लोबिन", en: "Haemoglobin" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "Collagen प्राणी जगतमा मात्र सर्वाधिक पाइन्छ, पूरै जीवमण्डलमा होइन।",
        en: "Collagen is most abundant in animals; RuBisCO dominates the global biosphere.",
      },
      d: { ne: "हेमोग्लोबिन कशेरुकी रगतमा मात्र हुन्छ।", en: "Haemoglobin is restricted to blood." },
    },
    explanation: {
      ne: "हरिया बिरुवा र शैवालको स्ट्रोमामा प्रचुर पाइने **RuBisCO** संसारकै सर्वाधिक प्रोटिन हो।",
      en: "Every photosynthetic organism packs **RuBisCO** in huge quantities to fix $\\text{CO}_2$.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "CEE Capstone 10: Mitosis Anaphase Sister Chromatid Separation",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "botany", "cell-cycle"],
    ne: "कोष विभाजनको कुन चरणमा सेन्ट्रोमियर फुटेर **सिस्टर क्रोमाटिडहरू विपरीत ध्रुवतर्फ** अलग हुन्छन् ?",
    en: "During mitosis, centromeres split and **sister chromatids separate** toward opposite poles in:",
    options: [
      { id: "a", ne: "प्रोफेज (Prophase)", en: "Prophase" },
      { id: "b", ne: "एनाफेज (Anaphase)", en: "Anaphase" },
      { id: "c", ne: "मेटाफेज (Metaphase)", en: "Metaphase" },
      { id: "d", ne: "टेलोफेज (Telophase)", en: "Telophase" },
    ],
    correct: "b",
    whyWrong: {
      c: {
        ne: "मेटाफेजमा क्रोमोजोम मध्य रेखामा पङ्क्तिबद्ध (Equatorial plate) मात्र हुन्छन्।",
        en: "Metaphase aligns chromosomes at the equator prior to splitting.",
      },
      d: { ne: "टेलोफेजमा न्युक्लियर झिल्ली पुनः बन्छ।", en: "Telophase reforms the nuclear envelope." },
    },
    explanation: {
      ne: "**Anaphase** मा सेन्ट्रोमियर विभाजित भई सिस्टर क्रोमाटिडहरू स्पिन्डल तन्तुद्वारा विपरीत ध्रुवमा तानिन्छन्।",
      en: "Centromere splitting and poleward chromatid migration define **anaphase**.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "CEE Capstone 11: Unit of Coefficient of Self-Inductance Henry",
    difficulty: 3,
    marks: 1,
    tags: ["cee", "physics", "inductance"],
    ne: "स्व-प्रेरकत्व (Self-inductance $L$) को SI एकाइ कुन हो ?",
    en: "What is the SI unit of **self-inductance ($L$)**?",
    options: [
      { id: "a", ne: "फ्याराड (Farad)", en: "Farad" },
      { id: "b", ne: "वेबर (Weber)", en: "Weber" },
      { id: "c", ne: "हेनरी (Henry, $\\text{H}$)", en: "Henry ($\text{H}$)" },
      { id: "d", ne: "टेस्ला (Tesla)", en: "Tesla" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "फ्याराड क्यापासिट्यान्स ($C$) को एकाइ हो।", en: "Farad measures capacitance." },
      b: { ne: "वेबर चुम्बकीय प्रवाह ($\\Phi$) को एकाइ हो।", en: "Weber measures magnetic flux." },
    },
    explanation: {
      ne: "$\\mathcal{E} = -L\\frac{dI}{dt}$ बाट $L$ को SI एकाइ **Henry ($\text{H} = \\text{V}\\cdot\\text{s/A}$)** हो।",
      en: "Inductance $L$ is measured in **Henrys (H)**.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "CEE Capstone 12: Pauli & Aufbau Ground State Chromium 3d5 4s1",
    difficulty: 5,
    marks: 1,
    tags: ["cee", "chemistry", "atomic"],
    ne: "क्रोमियम (**Cr, $Z = 24$**) को सही ग्राउन्ड-स्टेट बाहिरी इलेक्ट्रोन विन्यास कुन हो ?",
    en: "What is the ground-state outer electronic configuration of **Chromium ($\\text{Cr}, Z = 24$)**?",
    options: [
      { id: "a", ne: "$[\\text{Ar}]\\,3d^4\\,4s^2$", en: "$[\\text{Ar}]\\,3d^4\\,4s^2$" },
      { id: "b", ne: "$[\\text{Ar}]\\,3d^6\\,4s^0$", en: "$[\\text{Ar}]\\,3d^6\\,4s^0$" },
      { id: "c", ne: "$[\\text{Ar}]\\,3d^3\\,4s^2\\,4p^1$", en: "$[\\text{Ar}]\\,3d^3\\,4s^2\\,4p^1$" },
      {
        id: "d",
        ne: "$[\\text{Ar}]\\,3d^5\\,4s^1$ (अर्ध-भरिएको स्थायित्व)",
        en: "$[\\text{Ar}]\\,3d^5\\,4s^1$ (extra half-filled stability)",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$3d^4$ भन्दा ठीक आधा भरिएको **$3d^5$** र $4s^1$ सममित र एक्सचेन्ज ऊर्जाले धेरै स्थिर हुन्छ।",
        en: "Half-filled 3d⁵ configuration lowers energy via exchange stabilization.",
      },
      b: { ne: "तटस्थ परमाणुमा $4s$ पूर्ण खाली हुँदैन।", en: "Neutral Cr retains one 4s electron." },
    },
    explanation: {
      ne: "$Cr\\,(24): [\\text{Ar}]\\,3d^5\\,4s^1$ र $Cu\\,(29): [\\text{Ar}]\\,3d^{10}\\,4s^1$ औफबाउ अपवाद हुन्।",
      en: "Symmetry and exchange energy stabilize **$[\\text{Ar}]\\,3d^5\\,4s^1$**.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Loksewa Capstone 13: SAARC Founding Date & Kathmandu HQ",
    difficulty: 2,
    marks: 1,
    tags: ["loksewa", "gk", "saarc"],
    ne: "**दक्षिण एसियाली क्षेत्रीय सहयोग सङ्गठन (SAARC)** को स्थापना **सन् १९८५ डिसेम्बर ८** मा कहाँ भएको थियो (र सचिवालय काठमाडौँमा छ) ?",
    en: "**SAARC** (whose secretariat is in Kathmandu) was founded on **December 8, 1985** in which city?",
    options: [
      { id: "a", ne: "ढाका, बङ्गलादेश", en: "Dhaka, Bangladesh" },
      { id: "b", ne: "काठमाडौँ, नेपाल", en: "Kathmandu, Nepal" },
      { id: "c", ne: "नयाँ दिल्ली, भारत", en: "New Delhi, India" },
      { id: "d", ne: "कोलम्बो, श्रीलङ्का", en: "Colombo, Sri Lanka" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "काठमाडौँमा **सचिवालय** (१९८७ जनवरी १६) स्थापना भएको हो, घोषणापत्र ढाकामा हस्ताक्षर भएको थियो।",
        en: "Kathmandu hosts the Secretariat (established 1987); SAARC itself was founded at the Dhaka Summit (1985).",
      },
      c: { ne: "पहिलो शिखर सम्मेलन ढाकामा सम्पन्न भएको थियो।", en: "First SAARC Summit met in Dhaka." },
    },
    explanation: {
      ne: "प्रथम सार्क शिखर सम्मेलन (सन् १९८५ डिसेम्बर ७–८) **ढाका** मा भई बडापत्र जारी भएको थियो।",
      en: "The SAARC Charter was adopted at the first summit in **Dhaka** on Dec 8, 1985.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Loksewa Capstone 14: Average Age Addition Missing Student",
    difficulty: 3,
    marks: 1,
    tags: ["loksewa", "iq", "average"],
    ne: "१९ विद्यार्थीहरूको औसत उमेर **१५ वर्ष** छ। यदि शिक्षकको उमेर थप्दा औसत **१६ वर्ष** पुग्छ भने शिक्षकको उमेर कति वर्ष होला ?",
    en: "The average age of $19$ students is $15$ years. When the teacher joins, the average becomes $16$. What is the teacher's age?",
    options: [
      { id: "a", ne: "$30$ वर्ष", en: "$30$ years" },
      { id: "b", ne: "$35$ वर्ष", en: "$35$ years" },
      { id: "c", ne: "$31$ वर्ष", en: "$31$ years" },
      { id: "d", ne: "$40$ वर्ष", en: "$40$ years" },
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "$20 \\times 16 - 19 \\times 15 = 320 - 285 = 35$ वर्ष।", en: "320 - 285 = 35 years." },
      c: {
        ne: "जम्मा १९ होइन २० जनाका लागि १-१ वर्ष थपिएको छ ($16 + 19 = 35$)।",
        en: "Adding the teacher adds +1 year to 19 students plus base 16 = 35.",
      },
    },
    explanation: {
      ne: "शिक्षकको उमेर $= (20 \\times 16) - (19 \\times 15) = 320 - 285 = 35$ वर्ष (वा सर्टकट: $16 + 19\\times 1 = 35$)।",
      en: "$320 - 285 = 35$ years.",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "CMAT Capstone 15: Boat Downstream & Upstream Speed Average",
    difficulty: 3,
    marks: 1,
    tags: ["cmat", "csit", "quant"],
    ne: "एक डुङ्गा नदीको बहावसँगै (**Downstream**) $16\\text{ km/h}$ र बहाव विपरीत (**Upstream**) $10\\text{ km/h}$ गतिमा चल्छ भने स्थिर पानीमा डुङ्गाको गति कति हुन्छ ?",
    en: "A boat rows $16\\text{ km/h}$ downstream and $10\\text{ km/h}$ upstream. Find the speed of the boat in **still water**.",
    options: [
      { id: "a", ne: "$3\\text{ km/h}$", en: "$3\\text{ km/h}$" },
      { id: "b", ne: "$6\\text{ km/h}$", en: "$6\\text{ km/h}$" },
      { id: "c", ne: "$13\\text{ km/h}$", en: "$13\\text{ km/h}$" },
      { id: "d", ne: "$26\\text{ km/h}$", en: "$26\\text{ km/h}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$3\\text{ km/h}$ त नदीको धाराको वेग ($\\frac{16-10}{2}$) हो।",
        en: "3 km/h is the stream speed, not boat speed.",
      },
      b: {
        ne: "स्थिर पानीको वेग औसत $\\frac{D + U}{2}$ हुन्छ।",
        en: "Boat speed = (Downstream + Upstream) / 2.",
      },
    },
    explanation: {
      ne: "स्थिर पानीमा डुङ्गाको गति $= \\frac{16 + 10}{2} = 13\\text{ km/h}$।",
      en: "Still-water boat speed $= \\frac{16 + 10}{2} = 13\\text{ km/h}$.",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "CMAT Capstone 16: Binary Search Prerequisite Sorted Order",
    difficulty: 4,
    marks: 1,
    tags: ["csit", "cmat", "algorithms"],
    ne: "एरे (Array) मा **बाइनरी खोज (Binary Search)** प्रयोग गर्न डेटा सूची कुन अवस्थामा हुनैपर्छ ?",
    en: "Which strict precondition must hold on an array before running **Binary Search**?",
    options: [
      { id: "a", ne: "कम्तीमा १०० तत्व हुनुपर्ने", en: "Minimum of 100 elements" },
      { id: "b", ne: "सबै सङ्ख्या जोर हुनुपर्ने", en: "All numbers must be even" },
      { id: "c", ne: "Linked List मा भण्डारण भएको", en: "Must be stored in a singly linked list" },
      {
        id: "d",
        ne: "डेटा क्रमबद्ध (Sorted — आरोही वा अवरोही) र Random Access उपलब्ध हुनुपर्ने",
        en: "The sequence must be **sorted** with constant-time index access",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "Binary Search सानो वा ठूलो जुनसुकै साइजको क्रमबद्ध सूचीमा काम गर्छ।",
        en: "Size doesn't matter; sorted order does.",
      },
      c: {
        ne: "Linked list मा मध्य बिन्दु $O(1)$ मा पुग्न नमिल्ने हुँदा Array प्रयोग गरिन्छ।",
        en: "Linked lists do not support O(1) middle-element indexing.",
      },
    },
    explanation: {
      ne: "मध्य मानसँग तुलना गरी आधा सूची खारेज गर्न डेटा **क्रमबद्ध (Sorted)** हुनैपर्छ।",
      en: "Comparing the middle element to discard half the search space only works on **sorted** data.",
    },
  },
];

/** Publishes all 48 capstone SEE/NEB/Entrance MCQs idempotently. */
export async function seedWave32CapstoneBank(
  content: ContentService,
  people: StaffPool,
  seeNodes: Map<string, string>,
  class11Nodes: Map<string, string>,
  class12Nodes: Map<string, string>,
  entranceNodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedQuestionBank(content, people, seeNodes, WAVE32_SEE_CAPSTONE_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(
    content,
    people,
    class11Nodes,
    WAVE32_NEB11_CAPSTONE_QUESTIONS,
    stats,
    existingTitles,
  );
  await seedQuestionBank(
    content,
    people,
    class12Nodes,
    WAVE32_NEB12_CAPSTONE_QUESTIONS,
    stats,
    existingTitles,
  );
  await seedQuestionBank(
    content,
    people,
    entranceNodes,
    WAVE32_ENTRANCE_CAPSTONE_QUESTIONS,
    stats,
    existingTitles,
  );
}

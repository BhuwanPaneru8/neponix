import type { DigitalTopicSpec } from "./helpers.js";
import {
  callout,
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

export const SEE_MATHS_TOPICS_PART1: DigitalTopicSpec[] = [
  // ── Ch 2: Compound Interest ────────────────────────────────────────────────
  {
    parentCode: "compulsory-mathematics-compound-interest",
    code: "math-02-t1-annual-half-yearly",
    titleNe: "वार्षिक, अर्धवार्षिक र त्रैमासिक चक्रवृद्धि ब्याज",
    titleEn: "Annual, Half-Yearly & Quarterly Compound Interest",
    prefix: "SEE Math Ch2: Annual, Half-Yearly & Quarterly Compound Interest",
    lessonNe: [
      p(
        "{{चक्रवृद्धि ब्याज|Compound Interest}} मा प्रत्येक अवधिपछि ब्याज सावाँमा जोडिन्छ र अर्को अवधिको ब्याज बढेको रकममा गणना हुन्छ।",
      ),
      table(
        ["ब्याज संयोजन", "प्रत्येक अवधिको दर", "अवधि सङ्ख्या", "मिश्रधन (CA) सूत्र"],
        [
          ["वार्षिक (Annually)", "$R\\%$", "$T$", "$P\\left(1 + \\frac{R}{100}\\right)^T$"],
          [
            "अर्धवार्षिक (Half-yearly)",
            "$\\frac{R}{2}\\%$",
            "$2T$",
            "$P\\left(1 + \\frac{R}{200}\\right)^{2T}$",
          ],
          ["त्रैमासिक (Quarterly)", "$\\frac{R}{4}\\%$", "$4T$", "$P\\left(1 + \\frac{R}{400}\\right)^{4T}$"],
        ],
        "चक्रवृद्धि मिश्रधन तालिका",
      ),
      callout("tip", "ब्याज ($CI$) सोधिए मिश्रधनबाट सावाँ घटाउन नबिर्सिनुहोस्: $CI = CA - P$।"),
      formulaCard(
        "चक्रवृद्धि ब्याजको मुख्य सूत्र",
        "CI = P\\left[\\left(1 + \\frac{R}{100k}\\right)^{kT} - 1\\right]",
        [
          { symbol: "P", meaning: "सावाँ (Principal)" },
          { symbol: "R", meaning: "वार्षिक ब्याजदर (%)" },
          { symbol: "k", meaning: "वर्षमा ब्याज जोडिने पटक (१, २ वा ४)" },
        ],
        "वार्षिक, अर्धवार्षिक वा त्रैमासिक ब्याज तुलना गर्दा।",
      ),
      explorer(
        "compoundInterest",
        "साधारण र चक्रवृद्धि ब्याज तुलना प्रयोगशाला",
        "सावाँ (P), दर (R) र समय (T) बदलेर साधारण, वार्षिक र अर्धवार्षिक ब्याजको अन्तर तुरुन्तै हेर्नुहोस्।",
      ),
      quickCheck(
        "समान सावाँ, दर र समय ($T \\ge 1$ वर्ष) का लागि कुन ब्याज सबैभन्दा बढी हुन्छ ?",
        [
          { id: "a", text: "साधारण ब्याज" },
          { id: "b", text: "वार्षिक चक्रवृद्धि ब्याज" },
          { id: "c", text: "अर्धवार्षिक चक्रवृद्धि ब्याज" },
        ],
        "c",
        "ब्याज जति छिटो सावाँमा जोडिन्छ, ब्याजमाथि ब्याज त्यति नै छिटो बढ्छ।",
      ),
    ],
    lessonEn: [
      p(
        "In **Compound Interest (CI)**, earned interest is added back to the principal at the end of each compounding period so future interest grows on interest too.",
      ),
      formulaCard(
        "General Compound Interest Formula",
        "CI = P\\left[\\left(1 + \\frac{R}{100k}\\right)^{kT} - 1\\right]",
        [
          { symbol: "P", meaning: "Principal amount (Rs.)" },
          { symbol: "R", meaning: "Annual interest rate (%)" },
          { symbol: "k", meaning: "Compounding periods per year (1, 2, or 4)" },
        ],
        "Comparing annual, half-yearly, and quarterly compounding in SEE problems.",
      ),
      table(
        ["Compounding Frequency", "Rate per Period", "Periods", "Compound Amount ($CA$) Formula"],
        [
          ["Annually ($k=1$)", "$R\\%$", "$T$", "$P\\left(1 + \\frac{R}{100}\\right)^T$"],
          ["Semi-annually ($k=2$)", "$\\frac{R}{2}\\%$", "$2T$", "$P\\left(1 + \\frac{R}{200}\\right)^{2T}$"],
          ["Quarterly ($k=4$)", "$\\frac{R}{4}\\%$", "$4T$", "$P\\left(1 + \\frac{R}{400}\\right)^{4T}$"],
        ],
        "Compound Amount Formulas by Frequency",
      ),
      explorer(
        "compoundInterest",
        "Compound vs. Simple Interest Lab",
        "Slide P, R, and T to see how half-yearly compounding pulls ahead over time.",
      ),
      quickCheck(
        "For the same principal, rate, and time ($T \\ge 1$ year), which yields the highest interest?",
        [
          { id: "a", text: "Simple Interest" },
          { id: "b", text: "Annual Compound Interest" },
          { id: "c", text: "Half-Yearly Compound Interest" },
        ],
        "c",
        "More frequent compounding adds earned interest sooner so subsequent interest grows faster.",
      ),
      callout(
        "tip",
        "Always check whether the SEE question asks for **Compound Amount ($CA$)** or **Compound Interest ($CI = CA - P$)** before writing your final boxed answer.",
      ),
    ],
    noteNe: [
      m("CI = P\\left[\\left(1 + \\frac{R}{100k}\\right)^{kT} - 1\\right]"),
      p(
        "अर्धवार्षिक ब्याजमा दर आधा ($R/2$) र समय दोब्बर ($2T$) हुन्छ। समान दर र समयमा त्रैमासिक > अर्धवार्षिक > वार्षिक ब्याज हुन्छ।",
      ),
    ],
    noteEn: [
      m("CI = P\\left[\\left(1 + \\frac{R}{100k}\\right)^{kT} - 1\\right]"),
      p(
        "For the same principal, nominal rate, and time ($T \\ge 1$), quarterly compounding always yields more than half-yearly, which yields more than annual compounding.",
      ),
    ],
    exampleNe: [
      p("रु. ८,००० को वार्षिक १०% दरले १ वर्षको अर्धवार्षिक चक्रवृद्धि ब्याज कति हुन्छ ?"),
      step(1, "दिइएको: $P = 8000$, $R = 10\\%$, $T = 1$ वर्ष (अर्धवार्षिक $\\implies 2T = 2$)।"),
      step(2, "$CI = 8000\\left[\\left(1 + \\frac{10}{200}\\right)^2 - 1\\right] = 8000[(1.05)^2 - 1]$"),
      step(3, "$CI = 8000(1.1025 - 1) = 8000 \\times 0.1025 = \\text{रु. } 820$।"),
    ],
    exampleEn: [
      p("Find the compound interest on Rs. 8,000 for 1 year at 10% p.a. compounded semi-annually."),
      step(1, "Given: $P = 8,000$, $R = 10\\%$, $T = 1$ year, semi-annual compounding."),
      step(
        2,
        "$CI = P\\left[\\left(1 + \\frac{R}{200}\\right)^{2T} - 1\\right] = 8000\\left[(1.05)^2 - 1\\right]$.",
      ),
      step(3, "$CI = 8000(1.1025 - 1) = \\text{Rs. } 820$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("रु. १०,००० को वार्षिक १०% दरले १ वर्षको अर्धवार्षिक चक्रवृद्धि ब्याज (रु. मा) कति हुन्छ ?")],
      en: [
        p(
          "Calculate the compound interest (in Rs.) on Rs. 10,000 for 1 year at 10% p.a. compounded half-yearly.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 1025,
        tolerance: 0.5,
        unit: "Rs.",
        explanation: {
          ne: [p("$CI = 10000[(1.05)^2 - 1] = 10000(0.1025) = \\text{रु. } 1,025$।")],
          en: [p("$CI = 10000\\left[(1 + 0.05)^2 - 1\\right] = 10000 \\times 0.1025 = \\text{Rs. } 1,025$.")],
        },
      },
    },
  },
  {
    parentCode: "compulsory-mathematics-compound-interest",
    code: "math-02-t2-si-vs-ci",
    titleNe: "साधारण ब्याज र चक्रवृद्धि ब्याजको तुलना",
    titleEn: "Comparing Simple Interest and Compound Interest",
    prefix: "SEE Math Ch2: Comparing Simple Interest and Compound Interest",
    lessonNe: [
      p(
        "पहिलो वर्ष (वार्षिक संयोजनमा) साधारण ब्याज ($SI$) र चक्रवृद्धि ब्याज ($CI$) बराबर हुन्छन्। दोस्रो वर्षदेखि ब्याजमाथि ब्याज लाग्ने हुँदा $CI > SI$ हुन्छ।",
      ),
      m("SI = \\frac{PTR}{100}, \\qquad CI - SI\\;(\\text{२ वर्षका लागि}) = P\\left(\\frac{R}{100}\\right)^2"),
    ],
    lessonEn: [
      p(
        "For 1 year under annual compounding, Simple Interest ($SI$) and Compound Interest ($CI$) are identical. From year 2 onward, $CI$ exceeds $SI$ because prior interest earns interest.",
      ),
      m(
        "SI = \\frac{PTR}{100}, \\qquad CI - SI\\;(\\text{for } T=2\\text{ years}) = P\\left(\\frac{R}{100}\\right)^2",
      ),
    ],
    noteNe: [
      list([
        "२ वर्षको वार्षिक अन्तर: $CI - SI = P\\left(\\frac{R}{100}\\right)^2$।",
        "यदि प्रश्नले 'चक्रवृद्धि ब्याज कति बढी हुन्छ ?' सोधेमा $CI - SI$ निकाल्नुहोस्।",
      ]),
    ],
    noteEn: [
      list([
        "Shortcut identity for 2-year annual difference: $CI - SI = P(R/100)^2$.",
        "Bank vs cooperative deposit comparison questions in SEE Group D usually pair $SI$ in one bank against semi-annual $CI$ in another.",
      ]),
    ],
    exampleNe: [
      p("रु. १०,००० को वार्षिक १०% दरले २ वर्षमा वार्षिक $CI$ र $SI$ बिचको अन्तर निकाल्नुहोस्।"),
      step(1, "$SI = \\frac{10000 \\times 2 \\times 10}{100} = \\text{रु. } 2,000$।"),
      step(2, "$CI = 10000[(1.1)^2 - 1] = 10000(0.21) = \\text{रु. } 2,100$।"),
      step(3, "अन्तर $= 2100 - 2000 = \\text{रु. } 100$ (छोटो सूत्रबाट: $10000 \\times 0.1^2 = 100$)।"),
    ],
    exampleEn: [
      p("Find the difference between annual CI and SI on Rs. 10,000 for 2 years at 10% p.a."),
      step(1, "$SI = \\frac{10000 \\times 2 \\times 10}{100} = \\text{Rs. } 2,000$."),
      step(2, "$CI = 10000[(1.1)^2 - 1] = 10000(0.21) = \\text{Rs. } 2,100$."),
      step(3, "Difference $= 2,100 - 2,000 = \\text{Rs. } 100$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p("रु. २०,००० को वार्षिक ५% दरले २ वर्षको वार्षिक चक्रवृद्धि ब्याज र साधारण ब्याजको अन्तर (रु. मा) कति हुन्छ ?"),
      ],
      en: [p("Find the difference (in Rs.) between annual CI and SI on Rs. 20,000 at 5% p.a. for 2 years.")],
      answer: {
        type: "numeric",
        value: 50,
        tolerance: 0.1,
        unit: "Rs.",
        explanation: {
          ne: [
            p("$CI - SI = 20000\\left(\\frac{5}{100}\\right)^2 = 20000 \\times 0.0025 = \\text{रु. } 50$।"),
          ],
          en: [p("$CI - SI = 20000(0.05)^2 = 20000 \\times 0.0025 = \\text{Rs. } 50$.")],
        },
      },
    },
  },
  {
    parentCode: "compulsory-mathematics-compound-interest",
    code: "math-02-t3-finding-rate-time",
    titleNe: "चक्रवृद्धि ब्याजमा सावाँ, दर र समय निकाल्ने",
    titleEn: "Finding Principal, Rate & Time in CI",
    prefix: "SEE Math Ch2: Finding Principal, Rate & Time in CI",
    lessonNe: [
      p(
        "दुई लगातार वा फरक वर्षका चक्रवृद्धि मिश्रधन दिइएमा तिनीहरूलाई भाग गरी सावाँ $P$ काटेर दर $R$ र समय $T$ सजिलै निकाल्न सकिन्छ।",
      ),
      m("\\frac{CA_2}{CA_1} = \\left(1 + \\frac{R}{100}\\right)^{T_2 - T_1}"),
    ],
    lessonEn: [
      p(
        "When two compound amounts or a principal-amount pair are given, divide equations to cancel $P$ and solve directly for $(1 + R/100)$ or match base powers for $T$.",
      ),
      m("\\frac{CA_2}{CA_1} = \\left(1 + \\frac{R}{100}\\right)^{T_2 - T_1}"),
    ],
    noteNe: [
      p(
        "मिश्रधन दिइएको र समय अज्ञात हुँदा आधार (Base) बराबर गरी घाताङ्क तुलना गर्नुहोस्: जस्तै $(1.1)^T = 1.331 = (1.1)^3 \\implies T = 3$।",
      ),
    ],
    noteEn: [
      p(
        "Compare exponents once the ratio $\\frac{CA}{P}$ is reduced to simplest fractional powers, e.g. $\\frac{1331}{1000} = \\left(\\frac{11}{10}\\right)^3 \\implies T = 3$.",
      ),
    ],
    exampleNe: [
      p("रु. ५,००० वार्षिक चक्रवृद्धि ब्याजमा २ वर्षमा रु. ६,०५० हुन्छ भने ब्याजदर $R$ कति होला ?"),
      step(
        1,
        "$6050 = 5000\\left(1 + \\frac{R}{100}\\right)^2 \\implies \\left(1 + \\frac{R}{100}\\right)^2 = \\frac{6050}{5000} = 1.21$।",
      ),
      step(2, "वर्गमूल लिँदा $1 + \\frac{R}{100} = 1.1$।"),
      step(3, "$\\frac{R}{100} = 0.1 \\implies R = 10\\%$।"),
    ],
    exampleEn: [
      p("At what annual rate of compound interest will Rs. 5,000 amount to Rs. 6,050 in 2 years?"),
      step(
        1,
        "$6050 = 5000\\left(1 + \\frac{R}{100}\\right)^2 \\implies \\left(1 + \\frac{R}{100}\\right)^2 = \\frac{6050}{5000} = \\frac{121}{100}$.",
      ),
      step(2, "Take square roots: $1 + \\frac{R}{100} = \\frac{11}{10} = 1.1$."),
      step(3, "$R = 10\\%$ p.a."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("रु. १,००० वार्षिक १०% चक्रवृद्धि ब्याजदरले कति वर्षमा रु. १,३३१ हुन्छ ?")],
      en: [p("In how many years will Rs. 1,000 amount to Rs. 1,331 at 10% p.a. compounded annually?")],
      answer: {
        type: "numeric",
        value: 3,
        tolerance: 0.01,
        unit: "years",
        explanation: {
          ne: [p("$\\left(1.1\\right)^T = \\frac{1331}{1000} = (1.1)^3 \\implies T = 3$ वर्ष।")],
          en: [p("$(1.1)^T = 1.331 = (1.1)^3 \\implies T = 3$ years.")],
        },
      },
    },
  },

  // ── Ch 3: Population Growth & Depreciation ─────────────────────────────────
  {
    parentCode: "math-03-growth-depreciation",
    code: "math-03-t1-population-growth",
    titleNe: "जनसङ्ख्या वृद्धि र बसाइँसराइका समस्या",
    titleEn: "Population Growth & Migration Problems",
    prefix: "SEE Math Ch3: Population Growth & Migration Problems",
    lessonNe: [
      p(
        "कुनै स्थानको जनसङ्ख्या वार्षिक $R\\%$ दरले बढ्दा $T$ वर्षपछिको जनसङ्ख्या $P_T$ चक्रवृद्धि वृद्धि सूत्रबाट निकालिन्छ। बसाइँसराइ (In-migration / Out-migration) वा मृत्यु भएमा अन्तिम वर्षमा क्रमशः जोडिन्छ वा घटाइन्छ।",
      ),
      m(
        "P_T = P\\left(1 + \\frac{R}{100}\\right)^T, \\qquad P_{\\text{before } T\\text{ yrs}} = \\frac{P_{\\text{now}}}{\\left(1 + \\frac{R}{100}\\right)^T}",
      ),
    ],
    lessonEn: [
      p(
        "Population increases geometrically using compound growth $P_T = P(1 + R/100)^T$. When people migrate in or out during a specific year, apply compound growth up to that year, add inflows or subtract outflows, then continue.",
      ),
      m(
        "P_T = P\\left(1 + \\frac{R}{100}\\right)^T, \\qquad P_0 = \\frac{P_T}{\\left(1 + \\frac{R}{100}\\right)^T}",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "'२ वर्षअघिको जनसङ्ख्या' निकाल्न $(1 - R/100)^2$ ले गुणा नगर्नुहोस् — बरु वर्तमान जनसङ्ख्यालाई $(1 + R/100)^2$ ले भाग गर्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Never multiply by $(1 - R/100)^T$ to go backwards in time; always divide $P_{\\text{now}}$ by $(1 + R/100)^T$.",
      ),
    ],
    exampleNe: [
      p("एउटा नगरपालिकाको जनसङ्ख्या ५०,००० छ र वार्षिक २% ले बढ्छ। २ वर्षपछिको जनसङ्ख्या कति हुन्छ ?"),
      step(1, "$P = 50,000$, $R = 2\\%$, $T = 2$।"),
      step(
        2,
        "$P_2 = 50000\\left(1 + \\frac{2}{100}\\right)^2 = 50000 \\times (1.02)^2 = 50000 \\times 1.0404$।",
      ),
      step(3, "$P_2 = 52,020$।"),
    ],
    exampleEn: [
      p("A town has 50,000 people and grows at 2% p.a. Find its population after 2 years."),
      step(1, "$P = 50,000,\\; R = 2\\%,\\; T = 2$."),
      step(2, "$P_2 = 50000(1.02)^2 = 50000 \\times 1.0404$."),
      step(3, "$P_2 = 52,020$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("कुनै गाउँको जनसङ्ख्या १०,००० छ र वार्षिक १०% ले बढ्दै गएमा २ वर्षपछि कति पुग्छ ?")],
      en: [
        p(
          "A village has population 10,000 growing at 10% per annum. What will its population be after 2 years?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 12100,
        tolerance: 1,
        explanation: {
          ne: [p("$10000 \\times (1.1)^2 = 12,100$।")],
          en: [p("$10000 \\times 1.21 = 12,100$.")],
        },
      },
    },
  },
  {
    parentCode: "math-03-growth-depreciation",
    code: "math-03-t2-compound-depreciation",
    titleNe: "मेसिन र सवारीसाधनको चक्रवृद्धि मूल्यह्रास",
    titleEn: "Compound Depreciation of Vehicles & Machines",
    prefix: "SEE Math Ch3: Compound Depreciation of Vehicles & Machines",
    lessonNe: [
      p(
        "प्रयोग, समय र खिइँदै जाने कारणले मेसिन, मोटरसाइकल वा ल्यापटपको मूल्य प्रत्येक वर्ष निश्चित प्रतिशतले घट्छ, जसलाई {{चक्रवृद्धि मूल्यह्रास|Compound Depreciation}} भनिन्छ।",
      ),
      m("V_T = V_0\\left(1 - \\frac{R}{100}\\right)^T, \\qquad \\text{कुल ह्रास} = V_0 - V_T"),
    ],
    lessonEn: [
      p(
        "Vehicles and machines lose value at a fixed annual percentage on their remaining depreciated value rather than original price.",
      ),
      m("V_T = V_0\\left(1 - \\frac{R}{100}\\right)^T, \\qquad D = V_0 - V_T"),
    ],
    noteNe: [
      p(
        "फरक-फरक वर्षमा फरक ह्रास दर ($R_1, R_2$) भए: $V_2 = V_0\\left(1 - \\frac{R_1}{100}\\right)\\left(1 - \\frac{R_2}{100}\\right)$।",
      ),
    ],
    noteEn: [
      p(
        "For successive different rates $R_1\\%$ and $R_2\\%$: $V_2 = V_0\\left(1 - \\frac{R_1}{100}\\right)\\left(1 - \\frac{R_2}{100}\\right)$.",
      ),
    ],
    exampleNe: [
      p("रु. १,००,००० मा किनिएको मेसिनमा वार्षिक १०% ले ह्रास आएमा २ वर्षपछिको मूल्य निकाल्नुहोस्।"),
      step(1, "$V_0 = 1,00,000,\\; R = 10\\%,\\; T = 2$।"),
      step(
        2,
        "$V_2 = 100000\\left(1 - \\frac{10}{100}\\right)^2 = 100000 \\times (0.9)^2 = 100000 \\times 0.81$।",
      ),
      step(3, "$V_2 = \\text{रु. } 81,000$।"),
    ],
    exampleEn: [
      p("A machine bought for Rs. 1,00,000 depreciates at 10% p.a. Find its value after 2 years."),
      step(1, "$V_0 = 100,000,\\; R = 10\\%,\\; T = 2$."),
      step(2, "$V_2 = 100000(0.9)^2 = 100000 \\times 0.81$."),
      step(3, "$V_2 = \\text{Rs. } 81,000$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("रु. ८०,००० को ल्यापटपमा वार्षिक २५% ले ह्रास आउँछ भने १ वर्षपछिको मूल्य (रु. मा) कति हुन्छ ?")],
      en: [p("A laptop worth Rs. 80,000 depreciates by 25% in 1 year. Find its depreciated value in Rs.")],
      answer: {
        type: "numeric",
        value: 60000,
        tolerance: 1,
        unit: "Rs.",
        explanation: {
          ne: [p("$80000 \\times (1 - 0.25) = 80000 \\times 0.75 = \\text{रु. } 60,000$।")],
          en: [p("$80000 \\times 0.75 = \\text{Rs. } 60,000$.")],
        },
      },
    },
  },

  // ── Ch 4: Currency Exchange ────────────────────────────────────────────────
  {
    parentCode: "math-04-currency-exchange",
    code: "math-04-t1-buying-selling-rate",
    titleNe: "खरिद दर (Buying Rate) र बिक्री दर (Selling Rate)",
    titleEn: "Buying vs Selling Rate (NRB Exchange Table)",
    prefix: "SEE Math Ch4: Buying vs Selling Rate",
    lessonNe: [
      p(
        "बैंक तथा मनी एक्सचेन्जरले सधैँ **बैंकको दृष्टिकोणबाट** दर तोक्दछन्: ग्राहकले विदेशी मुद्रा साटेर रु. लिँदा **बैंकले किन्ने हुनाले खरिद दर (Buying Rate)** र ग्राहकले रु. तिरेर विदेशी मुद्रा किन्दा **बैंकले बेच्ने हुनाले बिक्री दर (Selling Rate)** लागू हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Exchange tables are always quoted **from the bank's perspective**. When a traveller exchanges USD into NPR, the bank *buys* USD (**Buying Rate**). When a student buys USD with NPR, the bank *sells* USD (**Selling Rate**).",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "बिक्री दर सधैँ खरिद दरभन्दा थोरै बढी हुन्छ। कुन दर लागू हुन्छ भन्ने कुरा बैंकले के गरिरहेको छ भन्नेबाट तय हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Selling rate is always slightly higher than buying rate. Ask: 'Is the bank buying or selling foreign currency in this step?'",
      ),
    ],
    exampleNe: [
      p(
        "यदि $\\$1 = \\text{रु. } 132$ (खरिद) र $\\$1 = \\text{रु. } 133$ (बिक्री) छ भने $\\$500$ साट्दा कति नेपाली रुपैयाँ पाइन्छ ?",
      ),
      step(1, "बैंकले $\\$500$ खरिद गरिरहेको छ $\\implies$ खरिद दर रु. १३२ लागू हुन्छ।"),
      step(2, "नेपाली रुपैयाँ $= 500 \\times 132 = \\text{रु. } 66,000$।"),
    ],
    exampleEn: [
      p(
        "If $\\$1$ Buying = Rs. 132 and Selling = Rs. 133, how many NPR does a tourist receive for $\\$500$?",
      ),
      step(1, "The bank buys $\\$500$ from the tourist $\\implies$ use Buying Rate Rs. 132."),
      step(2, "$500 \\times 132 = \\text{Rs. } 66,000$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("यदि $\\$1$ को खरिद दर रु. १३३ र बिक्री दर रु. १३४ छ भने $\\$200$ किन्न कति नेपाली रुपैयाँ चाहिन्छ ?")],
      en: [p("If 1 USD Buying = Rs. 133 and Selling = Rs. 134, how many Rs. are needed to buy USD 200?")],
      answer: {
        type: "numeric",
        value: 26800,
        tolerance: 1,
        unit: "Rs.",
        explanation: {
          ne: [p("बैंकले डलर बेच्दै छ $\\implies$ बिक्री दर $200 \\times 134 = \\text{रु. } 26,800$।")],
          en: [p("Bank sells USD $\\implies 200 \\times 134 = \\text{Rs. } 26,800$.")],
        },
      },
    },
  },
  {
    parentCode: "math-04-currency-exchange",
    code: "math-04-t2-devaluation-commission",
    titleNe: "मुद्रा अवमूल्यन, अधिमूल्यन र कमिसन",
    titleEn: "Currency Devaluation, Revaluation & Commission",
    prefix: "SEE Math Ch4: Devaluation, Revaluation & Commission",
    lessonNe: [
      p(
        "**अवमूल्यन (Devaluation):** नेपाली मुद्राको मूल्य $x\\%$ ले घटेमा १ विदेशी मुद्रा किन्न पहिलेभन्दा $x\\%$ **बढी** ने.रु. लाग्छ (नयाँ दर $= \\text{पुरानो} \\times \\frac{100+x}{100}$)। **अधिमूल्यन (Revaluation)** मा ने.रु. बलियो हुँदा $x\\%$ कम ने.रु. लाग्छ।",
      ),
    ],
    lessonEn: [
      p(
        "**Devaluation of NPR by $x\\%$** weakens the rupee, so 1 USD costs **$x\\%$ more NPR**: $\\text{New} = \\text{Old} \\times (1 + x/100)$. **Revaluation of NPR by $x\\%$** strengthens it: $\\text{New} = \\text{Old} \\times (1 - x/100)$. Bank commission is added to payment or deducted from receipts.",
      ),
    ],
    noteNe: [
      p(
        "डलर किन्नुअघि कमिसन लाग्दा: कुल ने.रु. $= \\text{विनिमय मूल्य} \\times (1 + \\frac{\\text{कमिसन }\\%}{100})$।",
      ),
    ],
    noteEn: [
      p(
        "When buying USD with $c\\%$ bank commission: calculate USD price in NPR first, then add $c\\%$ commission.",
      ),
    ],
    exampleNe: [
      p("$\\$1 = \\text{रु. } 140$ हुँदा नेपाली मुद्रा १०% ले अधिमूल्यन (Revalue) भएमा नयाँ विनिमय दर कति हुन्छ ?"),
      step(1, "नेपाली रुपैयाँ १०% बलियो हुँदा $\\$1$ बराबर लाग्ने ने.रु. १०% घट्छ।"),
      step(2, "नयाँ दर $= 140\\left(1 - \\frac{10}{100}\\right) = 140 \\times 0.90 = \\text{रु. } 126$।"),
    ],
    exampleEn: [
      p("If $\\$1 = \\text{Rs. } 140$ and NPR is revalued by 10%, find the new rate."),
      step(1, "NPR becomes stronger, so 1 USD requires 10% fewer rupees."),
      step(2, "$140 \\times (1 - 0.10) = \\text{Rs. } 126$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "$\\$1 = \\text{रु. } 130$ हुँदा नेपाली मुद्रा १०% ले अवमूल्यन (Devalue) भएमा नयाँ विनिमय दर (रु. मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If $\\$1 = \\text{Rs. } 130$ and Nepali currency devalues by 10%, what is the new rate for $\\$1$ (in Rs.)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 143,
        tolerance: 0.1,
        unit: "Rs.",
        explanation: {
          ne: [p("अवमूल्यनमा दर बढ्छ: $130 \\times 1.10 = \\text{रु. } 143$।")],
          en: [p("Devaluation raises NPR per USD: $130 \\times 1.10 = \\text{Rs. } 143$.")],
        },
      },
    },
  },

  // ── Ch 5: Mensuration ──────────────────────────────────────────────────────
  {
    parentCode: "math-05-mensuration",
    code: "math-05-t1-square-pyramid",
    titleNe: "वर्गाकार आधार भएको पिरामिड",
    titleEn: "Square-Based Pyramid (Slant Height, Surface Area & Volume)",
    prefix: "SEE Math Ch5: Square-Based Pyramid",
    lessonNe: [
      p("आधार भुजा $a$, लम्ब उचाइ $h$ र छड्के उचाइ (Slant height) $l$ भएको वर्गाकार पिरामिडका प्रमुख सूत्रहरू:"),
      m(
        "l^2 = h^2 + \\left(\\frac{a}{2}\\right)^2, \\quad LSA = 2al, \\quad TSA = a^2 + 2al, \\quad V = \\frac{1}{3}a^2 h",
      ),
    ],
    lessonEn: [
      p(
        "For a right square-based pyramid of base edge $a$, vertical height $h$, and triangular face slant height $l$:",
      ),
      m(
        "l^2 = h^2 + \\left(\\frac{a}{2}\\right)^2, \\qquad LSA = 2al, \\qquad TSA = a^2 + 2al, \\qquad V = \\frac{1}{3}a^2 h",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "पाइथागोरस सम्बन्धमा आधार भुजाको पूरै $a$ होइन, आधा **$\\frac{a}{2}$** राख्नुहोस्; तर आयतन निकाल्दा $l$ होइन, लम्ब उचाइ **$h$** प्रयोग गर्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Use half-base $a/2$ (not $a$) in $l^2 = h^2 + (a/2)^2$, and always use vertical height $h$ (never $l$) in volume $V = \\frac{1}{3}a^2 h$.",
      ),
    ],
    exampleNe: [
      p(
        "आधार भुजा $12\\text{ cm}$ र लम्ब उचाइ $8\\text{ cm}$ भएको वर्गाकार पिरामिडको छड्के उचाइ र आयतन निकाल्नुहोस्।",
      ),
      step(
        1,
        "$\\frac{a}{2} = 6\\text{ cm} \\implies l = \\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = 10\\text{ cm}$।",
      ),
      step(2, "आयतन $V = \\frac{1}{3}a^2 h = \\frac{1}{3}(144)(8) = 384\\text{ cm}^3$।"),
    ],
    exampleEn: [
      p(
        "A square pyramid has base edge $a = 12\\text{ cm}$ and vertical height $h = 8\\text{ cm}$. Find $l$ and volume $V$.",
      ),
      step(1, "Half-base $a/2 = 6\\text{ cm} \\implies l = \\sqrt{8^2 + 6^2} = 10\\text{ cm}$."),
      step(2, "$V = \\frac{1}{3}(12)^2(8) = 384\\text{ cm}^3$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "आधार भुजा $6\\text{ cm}$ र लम्ब उचाइ $4\\text{ cm}$ भएको वर्गाकार पिरामिडको छड्के उचाइ ($l$, $\\text{cm}$ मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Find the slant height $l$ (in cm) of a square pyramid with base edge $6\\text{ cm}$ and height $4\\text{ cm}$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 5,
        tolerance: 0.05,
        unit: "cm",
        explanation: {
          ne: [p("$l = \\sqrt{4^2 + (6/2)^2} = \\sqrt{16 + 9} = 5\\text{ cm}$।")],
          en: [p("$l = \\sqrt{4^2 + 3^2} = 5\\text{ cm}$.")],
        },
      },
    },
  },
  {
    parentCode: "math-05-mensuration",
    code: "math-05-t2-cone-cylinder-sphere",
    titleNe: "सोली, बेलना, गोला र अर्धगोला",
    titleEn: "Cone, Cylinder, Sphere & Hemisphere Formulas",
    prefix: "SEE Math Ch5: Cone, Cylinder, Sphere & Hemisphere",
    lessonNe: [
      formulaCard(
        "सोली, बेलना र गोलाका प्रमुख सूत्रहरू",
        "V_{\\text{cyl}} = \\pi r^2 h, \\quad V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h, \\quad V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3",
        [
          { symbol: "l = √(h² + r²)", meaning: "सोलीको तिर्यक उचाइ (Slant height)" },
          { symbol: "TSA (अर्धगोला)", meaning: "3πr² (समतल वृत्ताकार भाग πr² सहित)" },
        ],
        "समान अर्धव्यास र उचाइ हुँदा बेलनाको आयतन सोलीको ठीक ३ गुणा हुन्छ।",
      ),
      table(
        ["ठोस वस्तु", "वक्र सतह ($CSA$)", "पूरा सतह ($TSA$)", "आयतन ($V$)"],
        [
          ["बेलना (Cylinder)", "$2\\pi rh$", "$2\\pi r(r + h)$", "$\\pi r^2 h$"],
          ["सोली (Cone, $l^2=h^2+r^2$)", "$\\pi rl$", "$\\pi r(r + l)$", "$\\frac{1}{3}\\pi r^2 h$"],
          ["गोला (Sphere)", "$4\\pi r^2$", "$4\\pi r^2$", "$\\frac{4}{3}\\pi r^3$"],
          ["अर्धगोला (Hemisphere)", "$2\\pi r^2$", "$3\\pi r^2$", "$\\frac{2}{3}\\pi r^3$"],
        ],
        "वृत्ताकार ठोस वस्तुका सूत्र तालिका",
      ),
      quickCheck(
        "एउटै अर्धव्यास $r$ भएको ठोस अर्धगोलाको **पूरा सतह क्षेत्रफल ($TSA$)** कति हुन्छ ?",
        [
          { id: "a", text: "$2\\pi r^2$" },
          { id: "b", text: "$3\\pi r^2$" },
          { id: "c", text: "$4\\pi r^2$" },
          { id: "d", text: "$\\frac{2}{3}\\pi r^3$" },
        ],
        "b",
        "ठोस अर्धगोलाको वक्र सतह $2\\pi r^2$ र माथिल्लो वृत्ताकार आधार $\\pi r^2$ जोड्दा कुल $3\\pi r^2$ हुन्छ।",
      ),
    ],
    lessonEn: [
      formulaCard(
        "Curved Solids Area & Volume Identities",
        "V_{\\text{cyl}} = \\pi r^2 h, \\quad V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h, \\quad V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3",
        [
          { symbol: "l = √(h² + r²)", meaning: "Slant height of a right circular cone" },
          { symbol: "TSA (Hemisphere)", meaning: "3πr² (2πr² curved + πr² flat circular base)" },
        ],
        "Notice a cylinder holds 3× the volume of a cone with matching radius and height.",
      ),
      table(
        ["Solid", "Curved Surface Area ($CSA$)", "Total Surface Area ($TSA$)", "Volume ($V$)"],
        [
          ["Cylinder", "$2\\pi rh$", "$2\\pi r(r+h)$", "$\\pi r^2 h$"],
          ["Cone ($l=\\sqrt{h^2+r^2}$)", "$\\pi rl$", "$\\pi r(r+l)$", "$\\frac{1}{3}\\pi r^2 h$"],
          ["Sphere", "$4\\pi r^2$", "$4\\pi r^2$", "$\\frac{4}{3}\\pi r^3$"],
          ["Hemisphere", "$2\\pi r^2$", "$3\\pi r^2$", "$\\frac{2}{3}\\pi r^3$"],
        ],
        "Curved Solids Formula Sheet",
      ),
      quickCheck(
        "What is the **Total Surface Area ($TSA$)** of a solid hemisphere of radius $r$?",
        [
          { id: "a", text: "$2\\pi r^2$" },
          { id: "b", text: "$3\\pi r^2$" },
          { id: "c", text: "$4\\pi r^2$" },
          { id: "d", text: "$\\frac{2}{3}\\pi r^3$" },
        ],
        "b",
        "Add the curved dome ($2\\pi r^2$) and flat circular face ($\\pi r^2$) to get $3\\pi r^2$.",
      ),
    ],
    noteNe: [p("व्यास $d$ दिइएमा सधैँ पहिले अर्धव्यास $r = d/2$ निकाल्नुहोस् र $\\pi = \\frac{22}{7}$ प्रयोग गर्नुहोस्।")],
    noteEn: [
      p(
        "Always halve given diameter ($r = d/2$) before substituting, and use $\\pi = \\frac{22}{7}$ unless stated otherwise.",
      ),
    ],
    exampleNe: [
      p("अर्धव्यास $7\\text{ cm}$ र लम्ब उचाइ $24\\text{ cm}$ भएको सोलीको वक्र सतह क्षेत्रफल निकाल्नुहोस्।"),
      step(1, "$l = \\sqrt{h^2 + r^2} = \\sqrt{24^2 + 7^2} = \\sqrt{625} = 25\\text{ cm}$।"),
      step(2, "$CSA = \\pi rl = \\frac{22}{7} \\times 7 \\times 25 = 550\\text{ cm}^2$।"),
    ],
    exampleEn: [
      p(
        "Find the curved surface area of a cone with radius $7\\text{ cm}$ and vertical height $24\\text{ cm}$.",
      ),
      step(1, "$l = \\sqrt{24^2 + 7^2} = \\sqrt{576+49} = 25\\text{ cm}$."),
      step(2, "$CSA = \\pi rl = \\frac{22}{7}\\times 7\\times 25 = 550\\text{ cm}^2$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "अर्धव्यास $7\\text{ cm}$ भएको ठोस अर्धगोलाको पूरा सतहको क्षेत्रफल ($TSA$, $\\text{cm}^2$ मा) कति हुन्छ ? ($\\pi = \\frac{22}{7}$)",
        ),
      ],
      en: [
        p(
          "Calculate the Total Surface Area (in $\\text{cm}^2$) of a solid hemisphere of radius $7\\text{ cm}$ ($\\pi = 22/7$).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 462,
        tolerance: 0.5,
        unit: "cm^2",
        explanation: {
          ne: [p("$TSA = 3\\pi r^2 = 3 \\times \\frac{22}{7} \\times 49 = 462\\text{ cm}^2$।")],
          en: [p("$TSA = 3\\pi r^2 = 3 \\times 22 \\times 7 = 462\\text{ cm}^2$.")],
        },
      },
    },
  },
  {
    parentCode: "math-05-mensuration",
    code: "math-05-t3-combined-solids",
    titleNe: "संयुक्त ठोस वस्तुको क्षेत्रफल र आयतन",
    titleEn: "Combined Solids (Cylinder-Cone & Hemisphere-Cone)",
    prefix: "SEE Math Ch5: Combined Solids",
    lessonNe: [
      p(
        "संयुक्त ठोस वस्तुको **आयतन** जहिले पनि दुवै भागको आयतनको योगफल हुन्छ; तर **पूरा सतह क्षेत्रफल** निकाल्दा बाहिर देखिने सतह मात्र जोडिन्छ (जोडिएको भित्री वृत्त गनिँदैन)।",
      ),
    ],
    lessonEn: [
      p(
        "For a **combined solid** sharing a common circular base of radius $r$, total **Volume** is the sum of the parts, while total **Surface Area** counts only *exposed exterior faces*—never the hidden joined circle.",
      ),
    ],
    noteNe: [
      list([
        "बेलना + सोली (आधार बन्द): $SA = \\pi r^2 + 2\\pi r h_{\\text{cyl}} + \\pi r l$।",
        "अर्धगोला + सोली (आइसक्रिम): $SA = 2\\pi r^2 + \\pi r l$।",
      ]),
    ],
    noteEn: [
      list([
        "Closed cylinder topped with cone: $SA = \\pi r^2 + 2\\pi r h_{\\text{cyl}} + \\pi r l$.",
        "Hemisphere + cone (toy/cone): $SA = 2\\pi r^2 + \\pi r l$.",
      ]),
    ],
    exampleNe: [
      p(
        "अर्धव्यास $7\\text{ cm}$ र बेलना भागको उचाइ $10\\text{ cm}$ भएको बन्द बेलनामाथि सोही अर्धव्यासको अर्धगोला राखेको ठोसको पूरा सतह निकाल्नुहोस्।",
      ),
      step(1, "देखिने भाग: तल्लो आधार ($\\pi r^2$) + बेलना $CSA$ ($2\\pi rh$) + अर्धगोला $CSA$ ($2\\pi r^2$)।"),
      step(
        2,
        "$SA = 3\\pi r^2 + 2\\pi r h = 3\\times\\frac{22}{7}\\times 49 + 2\\times\\frac{22}{7}\\times 7\\times 10 = 462 + 440 = 902\\text{ cm}^2$।",
      ),
    ],
    exampleEn: [
      p(
        "A solid has a closed cylinder ($r=7\\text{ cm}, h=10\\text{ cm}$) topped by a hemisphere ($r=7\\text{ cm}$). Find its exposed surface area.",
      ),
      step(
        1,
        "Exposed faces: bottom base ($\\pi r^2$) + cylinder CSA ($2\\pi rh$) + hemisphere CSA ($2\\pi r^2$).",
      ),
      step(2, "$SA = 462 + 440 = 902\\text{ cm}^2$."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "अर्धव्यास $r$ भएको अर्धगोलामाथि सोही आधारको सोली राखी बनेको संयुक्त ठोस (लट्टु आकार) को पूरा सतह क्षेत्रफल कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Which expression gives the total exterior surface area of a solid formed by a cone (slant height $l$) mounted on a hemisphere of the same radius $r$?",
        ),
      ],
      options: [
        opt("a", "$2\\pi r^2 + \\pi r l$", "$2\\pi r^2 + \\pi r l$"),
        opt("b", "$3\\pi r^2 + \\pi r(r + l)$", "$3\\pi r^2 + \\pi r(r + l)$"),
        opt("c", "$4\\pi r^2 + \\pi r l$", "$4\\pi r^2 + \\pi r l$"),
        opt("d", "$\\frac{2}{3}\\pi r^3 + \\pi r l$", "$\\frac{2}{3}\\pi r^3 + \\pi r l$"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: { ne: "बन्द भित्री वृत्त जोड्नु हुँदैन।", en: "Hidden joined bases should not be counted." },
          c: {
            ne: "गोला होइन अर्धगोला ($2\\pi r^2$) हो।",
            en: "Hemisphere curved area is $2\\pi r^2$, not $4\\pi r^2$.",
          },
          d: { ne: "आयतन र क्षेत्रफल मिसाउन मिल्दैन।", en: "Cannot add volume to surface area." },
        }),
        explanation: {
          ne: [p("अर्धगोलाको वक्र सतह $2\\pi r^2$ र सोलीको वक्र सतह $\\pi r l$ मात्र बाहिर देखिन्छ।")],
          en: [p("Only the hemisphere CSA ($2\\pi r^2$) and cone CSA ($\\pi r l$) are exposed.")],
        },
      },
    },
  },

  // ── Ch 6: Sequence & Series ────────────────────────────────────────────────
  {
    parentCode: "math-06-sequence-series",
    code: "math-06-t1-arithmetic-progression",
    titleNe: "अङ्कगणितीय अनुक्रम, मध्यक र योगफल",
    titleEn: "Arithmetic Sequence, Means & Sum",
    prefix: "SEE Math Ch6: Arithmetic Sequence, Means & Sum",
    lessonNe: [
      p(
        "प्रत्येक पछिल्लो पद अघिल्लो पदमा समान अन्तर $d = t_2 - t_1$ जोडेर आउने अनुक्रम {{अङ्कगणितीय अनुक्रम|Arithmetic Sequence}} हो।",
      ),
      formulaCard(
        "अङ्कगणितीय अनुक्रम (AP) का सूत्रहरू",
        "t_n = a + (n - 1)d, \\qquad S_n = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)",
        [
          { symbol: "a", meaning: "पहिलो पद (First term)" },
          { symbol: "d", meaning: "समान अन्तर t₂ - t₁ (Common difference)" },
          { symbol: "n", meaning: "पद सङ्ख्या" },
        ],
        "अन्तिम पद l थाहा भएमा छोटा सूत्र S_n = n/2 (a + l) प्रयोग गर्नुहोस्।",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "value",
          bars: [
            { label: "t₁ (a=5)", value: 5, tone: "neutral" },
            { label: "t₂ (+4)", value: 9, tone: "primary" },
            { label: "t₃ (+4)", value: 13, tone: "primary" },
            { label: "t₄ (+4)", value: 17, tone: "success" },
            { label: "t₅ (+4)", value: 21, tone: "success" },
          ],
        },
        "समान अन्तर d = +4 सँग रेखीय वृद्धि (5, 9, 13, 17, 21)",
        "हरेक पद अघिल्लो पदभन्दा ठीक +4 को बराबर स्तम्भले बढ्दै जान्छ।",
      ),
      quickCheck(
        "अनुक्रम $3, 8, 13, 18, \\dots$ मा $t_1 = a$ र $d$ को मान कति हो ?",
        [
          { id: "a", text: "$a = 3, d = 5$" },
          { id: "b", text: "$a = 5, d = 3$" },
          { id: "c", text: "$a = 3, d = 8$" },
          { id: "d", text: "$a = 8, d = 5$" },
        ],
        "a",
        "पहिलो पद $a = 3$ र समान अन्तर $d = 8 - 3 = 5$।",
      ),
    ],
    lessonEn: [
      p(
        "An **Arithmetic Sequence (AP)** adds a constant common difference $d = t_{n+1} - t_n$ at every step.",
      ),
      formulaCard(
        "Arithmetic Progression (AP) General Term & Sum",
        "t_n = a + (n - 1)d, \\qquad S_n = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)",
        [
          { symbol: "a", meaning: "First term of the sequence" },
          { symbol: "d", meaning: "Constant common difference (t₂ - t₁)" },
          { symbol: "l", meaning: "Last term t_n" },
        ],
        "Use S_n = (n/2)(a + l) whenever both first and last terms are known.",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "value",
          bars: [
            { label: "t₁ (5)", value: 5, tone: "neutral" },
            { label: "t₂ (+4)", value: 9, tone: "primary" },
            { label: "t₃ (+4)", value: 13, tone: "primary" },
            { label: "t₄ (+4)", value: 17, tone: "success" },
            { label: "t₅ (+4)", value: 21, tone: "success" },
          ],
        },
        "Constant Step Growth (d = +4) in 5, 9, 13, 17, 21",
        "Equal increments at every step create a straight-line progression.",
      ),
      quickCheck(
        "In the AP $3, 8, 13, 18, \\dots$, what are $a$ and $d$?",
        [
          { id: "a", text: "$a = 3, d = 5$" },
          { id: "b", text: "$a = 5, d = 3$" },
          { id: "c", text: "$a = 3, d = 8$" },
          { id: "d", text: "$a = 8, d = 5$" },
        ],
        "a",
        "First term $a = 3$ and common difference $d = 8 - 3 = 5$.",
      ),
    ],
    noteNe: [
      p(
        "$a$ र $b$ बिच एक अङ्कगणितीय मध्यक $AM = \\frac{a+b}{2}$, र $n$ ओटा मध्यक राख्दा $d = \\frac{b - a}{n + 1}$।",
      ),
    ],
    noteEn: [
      p(
        "Between $a$ and $b$, single $AM = \\frac{a+b}{2}$; when inserting $n$ means, $d = \\frac{b - a}{n + 1}$.",
      ),
    ],
    exampleNe: [
      p("अनुक्रम $5, 9, 13, \\dots$ को १० औँ पद निकाल्नुहोस्।"),
      step(1, "$a = 5,\\; d = 9 - 5 = 4,\\; n = 10$।"),
      step(2, "$t_{10} = 5 + (10 - 1)(4) = 5 + 36 = 41$।"),
    ],
    exampleEn: [
      p("Find the 10th term of the arithmetic sequence $5, 9, 13, \\dots$"),
      step(1, "Here $a = 5,\\; d = 4,\\; n = 10$."),
      step(2, "$t_{10} = a + 9d = 5 + 36 = 41$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("अङ्कगणितीय अनुक्रम $3, 8, 13, \\dots$ को ११ औँ पद कति हुन्छ ?")],
      en: [p("Find the 11th term of the AP $3, 8, 13, \\dots$")],
      answer: {
        type: "numeric",
        value: 53,
        tolerance: 0.01,
        explanation: {
          ne: [p("$t_{11} = 3 + (11 - 1)(5) = 3 + 50 = 53$।")],
          en: [p("$t_{11} = 3 + 10(5) = 53$.")],
        },
      },
    },
  },
  {
    parentCode: "math-06-sequence-series",
    code: "math-06-t2-geometric-progression",
    titleNe: "गुणोत्तर अनुक्रम, मध्यक र योगफल",
    titleEn: "Geometric Sequence, Means & Sum",
    prefix: "SEE Math Ch6: Geometric Sequence, Means & Sum",
    lessonNe: [
      p(
        "प्रत्येक पछिल्लो पद अघिल्लो पदलाई स्थिर अनुपात $r = \\frac{t_2}{t_1}$ ले गुणन गर्दा आउने अनुक्रम {{गुणोत्तर अनुक्रम|Geometric Sequence}} हो।",
      ),
      m("t_n = a r^{n - 1}, \\qquad S_n = \\frac{a(r^n - 1)}{r - 1}\\;(r \\neq 1), \\qquad GM = \\sqrt{ab}"),
    ],
    lessonEn: [
      p("A **Geometric Sequence (GP)** multiplies each term by a fixed common ratio $r = \\frac{t_2}{t_1}$."),
      m("t_n = a r^{n - 1}, \\qquad S_n = \\frac{a(r^n - 1)}{r - 1}\\;(r \\neq 1), \\qquad GM = \\sqrt{ab}"),
    ],
    noteNe: [
      p("$a$ र $b$ बिच $n$ गुणोत्तर मध्यक राख्दा $r = \\left(\\frac{b}{a}\\right)^{\\frac{1}{n+1}}$ हुन्छ।"),
    ],
    noteEn: [
      p("When inserting $n$ geometric means between $a$ and $b$, the common ratio is $r = (b/a)^{1/(n+1)}$."),
    ],
    exampleNe: [
      p("गुणोत्तर अनुक्रम $2, 6, 18, \\dots$ को ५ औँ पद निकाल्नुहोस्।"),
      step(1, "$a = 2,\\; r = 6 / 2 = 3$।"),
      step(2, "$t_5 = 2 \\times 3^{5 - 1} = 2 \\times 81 = 162$।"),
    ],
    exampleEn: [
      p("Find the 5th term of the geometric sequence $2, 6, 18, \\dots$"),
      step(1, "$a = 2,\\; r = 3$."),
      step(2, "$t_5 = 2 \\cdot 3^4 = 2 \\times 81 = 162$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("$4$ र $9$ बिचको धनात्मक गुणोत्तर मध्यक (Geometric Mean) कति हुन्छ ?")],
      en: [p("Find the positive geometric mean between $4$ and $9$.")],
      answer: {
        type: "numeric",
        value: 6,
        tolerance: 0.01,
        explanation: {
          ne: [p("$GM = \\sqrt{4 \\times 9} = \\sqrt{36} = 6$।")],
          en: [p("$GM = \\sqrt{4 \\times 9} = 6$.")],
        },
      },
    },
  },

  // ── Ch 7: Quadratic Equations ──────────────────────────────────────────────
  {
    parentCode: "math-07-quadratic-equations",
    code: "math-07-t1-formula-discriminant",
    titleNe: "वर्ग समीकरण सूत्र र मूलको प्रकृति",
    titleEn: "Factorisation, Quadratic Formula & Nature of Roots",
    prefix: "SEE Math Ch7: Quadratic Formula & Roots",
    lessonNe: [
      p(
        "मानक वर्ग समीकरण $ax^2 + bx + c = 0\\;(a \\neq 0)$ का मूलहरू श्रीधराचार्य सूत्रबाट निस्कन्छन्, र विभेदक $\\Delta = b^2 - 4ac$ ले मूलको प्रकृति बताउँछ:",
      ),
      m("x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"),
      list([
        "$\\Delta > 0 \\implies$ दुई फरक वास्तविक मूल",
        "$\\Delta = 0 \\implies$ बराबर वास्तविक मूल",
        "$\\Delta < 0 \\implies$ काल्पनिक मूल (कुनै वास्तविक मूल हुँदैन)",
      ]),
      formulaCard(
        "श्रीधराचार्य वर्ग समीकरण सूत्र",
        "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
        [
          { symbol: "\\Delta = b^2 - 4ac", meaning: "विभेदक (Discriminant)" },
          { symbol: "-b/(2a)", meaning: "प्याराबोलाको शीर्ष (Vertex) को x-निर्देशाङ्क" },
        ],
        "गुणनखण्ड गर्न कठिन वर्ग समीकरण हल गर्न।",
      ),
      explorer(
        "quadratic",
        "प्याराबोला र विभेदक (Δ) प्रयोगशाला",
        "a, b र c बदलेर ग्राफले x-अक्षलाई कति ठाउँमा काट्छ र मूल कसरी बदलिन्छन् हेर्नुहोस्।",
      ),
      quickCheck(
        "यदि ग्राफ (Parabola) ले x-अक्षलाई ठ्याक्कै एउटै बिन्दुमा मात्र छोएमा $\\Delta$ को मान कति हुन्छ ?",
        [
          { id: "a", text: "$\\Delta > 0$" },
          { id: "b", text: "$\\Delta = 0$" },
          { id: "c", text: "$\\Delta < 0$" },
        ],
        "b",
        "$\\Delta = 0$ हुँदा दुई बराबर वास्तविक मूल हुन्छन्, त्यसैले शीर्षबिन्दुले x-अक्षलाई एक ठाउँमा मात्र छुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "For $ax^2 + bx + c = 0$ ($a \\neq 0$), roots come from the quadratic formula while the discriminant $\\Delta = b^2 - 4ac$ determines root nature:",
      ),
      formulaCard(
        "Quadratic Formula & Discriminant",
        "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
        [
          { symbol: "\\Delta = b^2 - 4ac", meaning: "Discriminant determining root count" },
          { symbol: "-b/(2a)", meaning: "x-coordinate of the parabola vertex" },
        ],
        "Finding exact roots when middle-term splitting is not obvious.",
      ),
      list([
        "$\\Delta > 0$: two distinct real roots",
        "$\\Delta = 0$: real and equal roots",
        "$\\Delta < 0$: no real roots",
      ]),
      explorer(
        "quadratic",
        "Quadratic Parabola & Discriminant Lab",
        "Adjust a, b, and c to watch the vertex shift and roots appear or vanish.",
      ),
      quickCheck(
        "When the parabola touches the x-axis at exactly one point, what is the discriminant $\\Delta$?",
        [
          { id: "a", text: "$\\Delta > 0$" },
          { id: "b", text: "$\\Delta = 0$" },
          { id: "c", text: "$\\Delta < 0$" },
        ],
        "b",
        "A tangent parabola has two equal real roots, which happens when $\\Delta = b^2 - 4ac = 0$.",
      ),
    ],
    noteNe: [p("गुणनखण्ड विधिमा मध्य पद $bx$ लाई $p+q = b$ र $pq = ac$ हुने गरी छुट्याउनुहोस्।")],
    noteEn: [
      p(
        "Always rearrange an equation to $= 0$ first so $a, b, c$ carry the right signs before computing $\\Delta = b^2 - 4ac$.",
      ),
    ],
    exampleNe: [
      p("समीकरण $x^2 - 5x + 6 = 0$ हल गर्नुहोस्।"),
      step(1, "$(x - 2)(x - 3) = 0$।"),
      step(2, "$x = 2$ वा $x = 3$।"),
    ],
    exampleEn: [
      p("Solve $x^2 - 5x + 6 = 0$."),
      step(1, "Factorise: $(x - 2)(x - 3) = 0$."),
      step(2, "Roots: $x = 2$ or $x = 3$."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("यदि $ax^2 + bx + c = 0$ मा $b^2 - 4ac = 0$ भएमा मूलहरू कस्ता हुन्छन् ?")],
      en: [p("If the discriminant $b^2 - 4ac = 0$ in $ax^2 + bx + c = 0$, the roots are:")],
      options: [
        opt("a", "वास्तविक र असमान", "Real and unequal"),
        opt("b", "वास्तविक र बराबर", "Real and equal"),
        opt("c", "काल्पनिक (अवास्तविक)", "Imaginary (non-real)"),
        opt("d", "शून्य मात्र", "Zero only"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "$\\Delta > 0$ हुँदा असमान हुन्छन्।", en: "$\\Delta > 0$ gives unequal roots." },
          c: { ne: "$\\Delta < 0$ हुँदा काल्पनिक हुन्छन्।", en: "$\\Delta < 0$ gives non-real roots." },
          d: {
            ne: "दोहोरो मूल $-b/(2a)$ हुन्छ, सधैँ शून्य होइन।",
            en: "Repeated root is $-b/(2a)$, not necessarily $0$.",
          },
        }),
        explanation: {
          ne: [p("$\\Delta = 0$ हुँदा दुवै मूल $x = -\\frac{b}{2a}$ मा बराबर हुन्छन्।")],
          en: [p("When $b^2 - 4ac = 0$, both roots equal $-b/(2a)$.")],
        },
      },
    },
  },
  {
    parentCode: "math-07-quadratic-equations",
    code: "math-07-t2-quadratic-word-problems",
    titleNe: "उमेर, अङ्क र क्षेत्रफलसम्बन्धी शब्द-समस्या",
    titleEn: "Age, Two-Digit Number & Rectangle Word Problems",
    prefix: "SEE Math Ch7: Quadratic Word Problems",
    lessonNe: [
      p(
        "उमेर वा ज्यामितीय समस्यामा अज्ञात राशि $x$ मानी प्रश्नको सर्तअनुसार वर्ग समीकरण बनाउनुहोस्। ऋणात्मक उमेर, लम्बाइ वा धनात्मक सङ्ख्या सोध्दा ऋणात्मक मूललाई *अमान्य (Rejected)* लेख्नुपर्छ।",
      ),
    ],
    lessonEn: [
      p(
        "In SEE Group C/D word problems, define a single unknown $x$ (for age, width, or tens digit $10x + y$), form a quadratic equation, and **reject** negative roots whenever the quantity (age, side length) must be positive.",
      ),
    ],
    noteNe: [p("दुई अङ्कको सङ्ख्या $= 10x + y$, र अङ्क उल्टाउँदा बन्ने सङ्ख्या $= 10y + x$।")],
    noteEn: [
      p(
        "Remember: a two-digit number with tens digit $x$ and ones digit $y$ equals $10x + y$, and reversed it is $10y + x$.",
      ),
    ],
    exampleNe: [
      p("दुई लगातार धनात्मक जोर सङ्ख्याहरूको गुणनफल ४८ छ भने ती सङ्ख्याहरू पत्ता लगाउनुहोस्।"),
      step(1, "सङ्ख्याहरू $x$ र $x+2$ मानौँ: $x(x+2) = 48 \\implies x^2 + 2x - 48 = 0$।"),
      step(2, "$(x + 8)(x - 6) = 0 \\implies x = 6$ ($x = -8$ अमान्य)।"),
      step(3, "सङ्ख्याहरू **६ र ८** हुन्।"),
    ],
    exampleEn: [
      p("The product of two consecutive positive even integers is 48. Find the integers."),
      step(1, "Let integers be $x$ and $x+2$: $x(x+2) = 48 \\implies x^2 + 2x - 48 = 0$."),
      step(2, "$(x+8)(x-6) = 0 \\implies x = 6$ (rejecting $-8$)."),
      step(3, "The integers are **6 and 8**."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("दुई लगातार धनात्मक पूर्णसङ्ख्याहरूको गुणनफल ५६ छ भने तीमध्ये ठुलो सङ्ख्या कति हो ?")],
      en: [p("The product of two consecutive positive integers is 56. What is the larger integer?")],
      answer: {
        type: "numeric",
        value: 8,
        tolerance: 0.01,
        explanation: {
          ne: [p("$x(x+1) = 56 \\implies x = 7$, त्यसैले ठुलो सङ्ख्या $= 8$।")],
          en: [p("$x(x+1) = 56 \\implies x = 7$, larger integer $= 8$.")],
        },
      },
    },
  },

  // ── Ch 8: Algebraic Fractions ──────────────────────────────────────────────
  {
    parentCode: "math-08-algebraic-fractions",
    code: "math-08-t1-hcf-lcm-polynomials",
    titleNe: "बीजीय व्यञ्जकहरूको म.स. (HCF) र ल.स. (LCM)",
    titleEn: "HCF & LCM of Algebraic Expressions",
    prefix: "SEE Math Ch8: HCF & LCM of Polynomials",
    lessonNe: [
      p(
        "पहिले प्रत्येक बहुपदलाई पूर्ण **गुणनखण्ड (Factorise)** गर्नुहोस्: साझा गुणनखण्डहरूको गुणनफल **म.स. (HCF)** हो भने साझा गुणनखण्ड एक पटक र बाँकी सबै गुणनखण्डको गुणनफल **ल.स. (LCM)** हो।",
      ),
      m("P(x) \\times Q(x) = \\text{HCF} \\times \\text{LCM}"),
    ],
    lessonEn: [
      p(
        "Factorise every polynomial completely first: **HCF** collects common factors with smallest powers, while **LCM** takes common factors once multiplied by all remaining factors.",
      ),
      m("P(x) \\times Q(x) = \\text{HCF} \\times \\text{LCM}"),
    ],
    noteNe: [
      p(
        "$a^3 - b^3 = (a-b)(a^2 + ab + b^2)$ र $a^4 + a^2b^2 + b^4 = (a^2 + ab + b^2)(a^2 - ab + b^2)$ परीक्षामा नियमित आउँछन्।",
      ),
    ],
    noteEn: [p("Key SEE factorisation: $a^4 + a^2b^2 + b^4 = (a^2 + ab + b^2)(a^2 - ab + b^2)$.")],
    exampleNe: [
      p("$x^2 - 9$ र $x^2 - 5x + 6$ को म.स. निकाल्नुहोस्।"),
      step(1, "$x^2 - 9 = (x - 3)(x + 3)$, र $x^2 - 5x + 6 = (x - 3)(x - 2)$।"),
      step(2, "साझा गुणनखण्ड $= x - 3 \\implies \\text{HCF} = x - 3$।"),
    ],
    exampleEn: [
      p("Find the HCF of $x^2 - 9$ and $x^2 - 5x + 6$."),
      step(1, "$x^2 - 9 = (x-3)(x+3)$ and $x^2 - 5x + 6 = (x-3)(x-2)$."),
      step(2, "Common factor is $(x-3)$, so $\\text{HCF} = x - 3$."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("दुई बीजीय व्यञ्जक $P(x)$ र $Q(x)$ को $\\text{HCF} \\times \\text{LCM}$ केसँग बराबर हुन्छ ?")],
      en: [p("For any two polynomials $P(x)$ and $Q(x)$, $\\text{HCF} \\times \\text{LCM}$ equals:")],
      options: [
        opt("a", "$P(x) + Q(x)$", "$P(x) + Q(x)$"),
        opt("b", "$P(x) \\times Q(x)$", "$P(x) \\times Q(x)$"),
        opt("c", "$P(x) / Q(x)$", "$P(x) / Q(x)$"),
        opt("d", "$1$", "$1$"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "मौलिक सर्वसमिका गुणनफल हो।", en: "The identity relates the product of polynomials." },
          c: { ne: "भाग होइन गुणन हुन्छ।", en: "Product, not quotient." },
          d: { ne: "सामान्यतया $1$ हुँदैन।", en: "Only true for special reciprocals." },
        }),
        explanation: {
          ne: [p("कुनै पनि दुई व्यञ्जकको गुणनफल तिनीहरूको म.स. र ल.स. को गुणनफलसँग बराबर हुन्छ।")],
          en: [p("Product of two expressions equals product of their HCF and LCM.")],
        },
      },
    },
  },
  {
    parentCode: "math-08-algebraic-fractions",
    code: "math-08-t2-rational-simplification",
    titleNe: "बीजीय भिन्नको सरलीकरण र चक्रीय क्रम",
    titleEn: "Simplifying Algebraic Fractions & Cyclic Identities",
    prefix: "SEE Math Ch8: Simplifying Algebraic Fractions",
    lessonNe: [
      p(
        "भिन्न जोड्दा वा घटाउँदा पहिले हरको गुणनखण्ड गरी ल.स. (LCM) लिनुहोस्। चक्रीय क्रममा $(b - a) = -(a - b)$ चिह्न सच्याउँदा हिसाब सजिलो बन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Factor denominators before combining rational expressions. For cyclic terms, flip reversed differences cleanly using $(b - a) = -(a - b)$ so factors cancel directly.",
      ),
    ],
    noteNe: [
      p(
        "$\\frac{1}{1 + a^{x-y}} + \\frac{1}{1 + a^{y-x}} = \\frac{1}{1 + a^{x-y}} + \\frac{a^{x-y}}{a^{x-y} + 1} = 1$।",
      ),
    ],
    noteEn: [
      p(
        "Classic SEE identity: $\\frac{1}{1 + a^{x-y}} + \\frac{1}{1 + a^{y-x}} = 1$ by multiplying numerator and denominator of the second fraction by $a^{x-y}$.",
      ),
    ],
    exampleNe: [
      p("सरल गर्नुहोस्: $\\frac{1}{x - 2} - \\frac{1}{x + 2}$।"),
      step(1, "ल.स. $(x - 2)(x + 2)$: $\\frac{(x + 2) - (x - 2)}{(x - 2)(x + 2)}$।"),
      step(2, "$= \\frac{x + 2 - x + 2}{x^2 - 4} = \\frac{4}{x^2 - 4}$।"),
    ],
    exampleEn: [
      p("Simplify $\\frac{1}{x - 2} - \\frac{1}{x + 2}$."),
      step(1, "LCM is $(x-2)(x+2)$: $\\frac{(x+2) - (x-2)}{(x-2)(x+2)}$."),
      step(2, "$= \\frac{4}{x^2 - 4}$."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("$\\frac{1}{1 + x^{a - b}} + \\frac{1}{1 + x^{b - a}}$ को सरल मान कति हुन्छ ?")],
      en: [p("What is the simplified value of $\\frac{1}{1 + x^{a - b}} + \\frac{1}{1 + x^{b - a}}$?")],
      options: [
        opt("a", "$0$", "$0$"),
        opt("b", "$1$", "$1$"),
        opt("c", "$x^{a-b}$", "$x^{a-b}$"),
        opt("d", "$2$", "$2$"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "अंश हरसँग बराबर भई $1$ आउँछ।",
            en: "The numerators sum to the common denominator, giving $1$.",
          },
          c: { ne: "हर घटेर रद्द हुन्छ।", en: "Powers cancel cleanly to $1$." },
          d: { ne: "हर $1 + x^{a-b}$ समान हुने हुँदा $1$ मात्र आउँछ।", en: "Equal fractions sum to $1$, not $2$." },
        }),
        explanation: {
          ne: [p("$\\frac{1}{1+x^{a-b}} + \\frac{x^{a-b}}{1+x^{a-b}} = 1$।")],
          en: [p("$\\frac{1 + x^{a-b}}{1 + x^{a-b}} = 1$.")],
        },
      },
    },
  },
];

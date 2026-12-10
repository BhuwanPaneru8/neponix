import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

/**
 * Wave 30 — SEE Grade 10 Compulsory Maths & Science Deep Practice Bank (48 MCQs).
 * 24 Compulsory Maths + 24 Science across 24 core syllabus chapters.
 * Balanced 16 Easy (1-2), 16 Medium (3), 16 Hard (4-5) and 12 each across a/b/c/d.
 */
export const WAVE30_SEE_CORE_DEEP_QUESTIONS: BankQuestionSpec[] = [
  // ── SEE Compulsory Mathematics (24 MCQs) ──────────────────────────────────
  {
    nodeCode: "math-03-growth-depreciation",
    title: "SEE Deep Math 01: Annual Population Growth Formula",
    difficulty: 1,
    marks: 1,
    tags: ["see", "maths", "growth"],
    ne: "यदि हालको जनसङ्ख्या $P_0$ छ र वार्षिक वृद्धिदर $R\\%$ भए $T$ वर्षपछिको जनसङ्ख्या $P_T$ को सूत्र कुन हो ?",
    en: "If current population is $P_0$ growing at $R\\%$ annually, what is the population $P_T$ after $T$ years?",
    options: [
      {
        id: "a",
        ne: "$P_0\\left(1 + \\frac{R}{100}\\right)^T$",
        en: "$P_0\\left(1 + \\frac{R}{100}\\right)^T$",
      },
      {
        id: "b",
        ne: "$P_0\\left(1 - \\frac{R}{100}\\right)^T$",
        en: "$P_0\\left(1 - \\frac{R}{100}\\right)^T$",
      },
      {
        id: "c",
        ne: "$P_0\\left(1 + \\frac{RT}{100}\\right)$",
        en: "$P_0\\left(1 + \\frac{RT}{100}\\right)$",
      },
      { id: "d", ne: "$\\frac{P_0 R T}{100}$", en: "$\\frac{P_0 R T}{100}$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "ऋणात्मक चिन्ह ह्रास (Depreciation) वा घट्ने दरका लागि प्रयोग हुन्छ।",
        en: "Minus sign applies to compound depreciation.",
      },
      c: {
        ne: "जनसङ्ख्या वृद्धि चक्रवृद्धि (Exponential) हुन्छ, साधारण होइन।",
        en: "Population compounds each year rather than scaling linearly.",
      },
    },
    explanation: {
      ne: "जनसङ्ख्या वृद्धिदर चक्रवृद्धि प्रकृतिको हुने हुँदा $P_T = P_0\\left(1 + \\frac{R}{100}\\right)^T$ प्रयोग गरिन्छ।",
      en: "Compound growth follows $P_T = P_0(1 + R/100)^T$.",
    },
  },
  {
    nodeCode: "math-03-growth-depreciation",
    title: "SEE Deep Math 02: Two-Year Compound Depreciation Calculation",
    difficulty: 4,
    marks: 1,
    tags: ["see", "maths", "depreciation"],
    ne: "रु. ४,००,००० मा किनिएको एक मेसिनको मूल्य प्रत्येक वर्ष $10\\%$ ले घट्छ भने २ वर्षपछि यसको मूल्य कति हुन्छ ?",
    en: "A machine purchased for Rs. $400,000$ depreciates at $10\\%$ per annum. Find its value after $2$ years.",
    options: [
      { id: "a", ne: "रु. ३,२०,०००", en: "Rs. $320,000$" },
      { id: "b", ne: "रु. ३,२४,०००", en: "Rs. $324,000$" },
      { id: "c", ne: "रु. ३,६०,०००", en: "Rs. $360,000$" },
      { id: "d", ne: "रु. ३,४०,०००", en: "Rs. $340,000$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "सीधा $20\\%$ घटाउँदा गल्ती हुन्छ; दोस्रो वर्ष घटिसकेको ३,६०,००० मा $10\\%$ घट्छ।",
        en: "Simple 20% subtraction ignores compounding; Year 2 drops 10% of 360,000.",
      },
      c: { ne: "रु. ३,६०,००० १ वर्षपछिको मात्र मूल्य हो।", en: "Rs. 360,000 is value after 1 year." },
    },
    explanation: {
      ne: "$V_2 = 4,00,000(1 - 0.1)^2 = 4,00,000 \\times 0.81 = \\text{रु. } 3,24,000$।",
      en: "$V_2 = 400,000 \\times (0.9)^2 = 400,000 \\times 0.81 = \\text{Rs. } 324,000$.",
    },
  },
  {
    nodeCode: "math-04-currency-exchange",
    title: "SEE Deep Math 03: Currency Conversion With Commission Deduction",
    difficulty: 2,
    marks: 1,
    tags: ["see", "maths", "exchange"],
    ne: "यदि $\\$1 = \\text{रु. } 132$ भए $\\$250$ साट्दा कति नेपाली रुपैयाँ प्राप्त हुन्छ (कमिसन नलागेमा) ?",
    en: "If $\\$1 = \\text{Rs. } 132$, how many NPR equal $\\$250$ with zero commission?",
    options: [
      { id: "a", ne: "रु. ३२,५००", en: "Rs. $32,500$" },
      { id: "b", ne: "रु. ३५,०००", en: "Rs. $35,000$" },
      { id: "c", ne: "रु. ३३,०००", en: "Rs. $33,000$" },
      { id: "d", ne: "रु. २६,४००", en: "Rs. $26,400$" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "$250 \\times 130 = 32,500$ हुन्छ; यहाँ दर १३२ छ।", en: "Check rate 132: 250 × 132 = 33,000." },
      d: { ne: "२६,४०० त २०० डलरको मूल्य मात्र हो।", en: "26,400 is for $200, not $250." },
    },
    explanation: {
      ne: "$250 \\times 132 = 250 \\times (130 + 2) = 32,500 + 500 = \\text{रु. } 33,000$।",
      en: "$250 \\times 132 = \\text{Rs. } 33,000$.",
    },
  },
  {
    nodeCode: "math-04-currency-exchange",
    title: "SEE Deep Math 04: Buying vs Selling Bank Spread After Travel",
    difficulty: 3,
    marks: 1,
    tags: ["see", "maths", "exchange"],
    ne: "बैंकको खरिद दर रु. १३२ र बिक्री दर रु. १३३ हुँदा यात्रुले **नेपाली रुपैयाँ तिरेर डलर किन्न** कुन दर लागू हुन्छ ?",
    en: "Given Bank Buying Rate = Rs. $132$ and Selling Rate = Rs. $133$ per USD, which rate applies when a student **buys USD using NPR**?",
    options: [
      { id: "a", ne: "खरिद दर रु. १३२", en: "Buying Rate Rs. $132$" },
      { id: "b", ne: "दुवैको औसत रु. १३२.५०", en: "Mid-rate Rs. $132.50$" },
      { id: "c", ne: "कमिसन घटाई रु. १३०", en: "Rs. $130$ after spread" },
      { id: "d", ne: "बिक्री दर रु. १३३", en: "Selling Rate Rs. $133$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "दर सधैँ बैंकको तर्फबाट तय हुन्छ; ग्राहकले डलर किन्दा बैंकले डलर **बेचिरहेको** हुन्छ।",
        en: "Quote perspective is the bank's: bank sells USD when customer buys USD.",
      },
      b: {
        ne: "बैंकले औसत दर होइन तोकिएको बिक्री दर नै लिन्छ।",
        en: "Banks trade at the published Selling Rate, not the average.",
      },
    },
    explanation: {
      ne: "विदेशी मुद्रा विनिमय दर बैंकको दृष्टिकोणबाट राखिन्छ: बैंकले डलर बेच्दा **बिक्री दर रु. १३३** लागू हुन्छ।",
      en: "Since the bank is **selling** foreign currency to the student, apply **Selling Rate Rs. 133**.",
    },
  },
  {
    nodeCode: "math-05-mensuration",
    title: "SEE Deep Math 05: Square-Based Pyramid Slant Height Relation",
    difficulty: 2,
    marks: 1,
    tags: ["see", "maths", "mensuration"],
    ne: "आधार भुजा $a = 10\\text{ cm}$ र लम्ब उचाइ $h = 12\\text{ cm}$ भएको वर्गाकार पिरामिडको छड्के उचाइ (Slant height $l$) कति हुन्छ ?",
    en: "Find the slant height ($l$) of a square-based pyramid with base edge $a = 10\\text{ cm}$ and vertical height $h = 12\\text{ cm}$.",
    options: [
      { id: "a", ne: "$13\\text{ cm}$", en: "$13\\text{ cm}$" },
      { id: "b", ne: "$15\\text{ cm}$", en: "$15\\text{ cm}$" },
      { id: "c", ne: "$\\sqrt{244}\\text{ cm}$", en: "$\\sqrt{244}\\text{ cm}$" },
      { id: "d", ne: "$11\\text{ cm}$", en: "$11\\text{ cm}$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$5^2 + 12^2 = 169 \\implies l = 13\\text{ cm}$ हुन्छ।",
        en: "Check Pythagorean triple 5-12-13.",
      },
      c: {
        ne: "सूत्रमा पूरा आधार $a = 10$ होइन, आधा $a/2 = 5$ राखिन्छ!",
        en: "Use half base a/2 = 5 in l² = h² + (a/2)², not full base 10.",
      },
    },
    explanation: {
      ne: "$l = \\sqrt{h^2 + (a/2)^2} = \\sqrt{12^2 + 5^2} = \\sqrt{169} = 13\\text{ cm}$।",
      en: "$l = \\sqrt{12^2 + (10/2)^2} = \\sqrt{144 + 25} = 13\\text{ cm}$.",
    },
  },
  {
    nodeCode: "math-05-mensuration",
    title: "SEE Deep Math 06: Volume Ratio Cone to Same-Radius Cylinder",
    difficulty: 5,
    marks: 1,
    tags: ["see", "maths", "mensuration"],
    ne: "यदि एक बेलना र सोलीको अर्धव्यास बराबर $r$ र उचाइ बराबर $h$ छ भने **बेलनाको आयतन : सोलीको आयतन** अनुपात कति हुन्छ ?",
    en: "A solid cylinder and a cone have equal radii $r$ and equal heights $h$. What is the ratio **Volume of Cylinder : Volume of Cone**?",
    options: [
      { id: "a", ne: "$1 : 3$", en: "$1 : 3$" },
      { id: "b", ne: "$3 : 1$", en: "$3 : 1$" },
      { id: "c", ne: "$2 : 1$", en: "$2 : 1$" },
      { id: "d", ne: "$4 : 3$", en: "$4 : 3$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "क्रम बेलना : सोली सोधिएको छ, सोली : बेलना होइन।",
        en: "Notice order: Cylinder : Cone is 3 : 1, not 1 : 3.",
      },
      c: {
        ne: "सोलीको आयतन $\\frac{1}{3}\\pi r^2 h$ हुन्छ, आधा होइन।",
        en: "A cone holds one-third of a matching cylinder's volume.",
      },
    },
    explanation: {
      ne: "$\\frac{V_{\\text{cyl}}}{V_{\\text{cone}}} = \\frac{\\pi r^2 h}{\\frac{1}{3}\\pi r^2 h} = 3 : 1$।",
      en: "$V_{\\text{cyl}}/V_{\\text{cone}} = \\frac{\\pi r^2 h}{(1/3)\\pi r^2 h} = 3 : 1$.",
    },
  },
  {
    nodeCode: "math-06-sequence-series",
    title: "SEE Deep Math 07: Inserting Three Arithmetic Means",
    difficulty: 3,
    marks: 1,
    tags: ["see", "maths", "sequence"],
    ne: "$4$ र $24$ का बीचमा ३ वटा अङ्कगणितीय मध्यकहरू (Arithmetic means) राख्दा समान अन्तर $d$ कति हुन्छ ?",
    en: "When $3$ arithmetic means are inserted between $4$ and $24$, what is the common difference $d$?",
    options: [
      { id: "a", ne: "$4$", en: "$4$" },
      { id: "b", ne: "$6$", en: "$6$" },
      { id: "c", ne: "$5$", en: "$5$" },
      { id: "d", ne: "$\\frac{20}{3}$", en: "$\\frac{20}{3}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$4$ ले भाग होइन; $n$ मध्यक राख्दा जम्मा $n + 2$ पद हुने भएकाले $d = (b-a)/(n+1) = 20/4 = 5$।",
        en: "Divide by n + 1 = 4, giving 20 / 4 = 5.",
      },
      d: { ne: "$n$ ले होइन $n + 1$ ले भाग गर्नुपर्छ।", en: "Denominator is n + 1 (4 intervals), not n (3)." },
    },
    explanation: {
      ne: "$d = \\frac{b - a}{n + 1} = \\frac{24 - 4}{3 + 1} = \\frac{20}{4} = 5$ (अतः पदहरू $4, 9, 14, 19, 24$)।",
      en: "$d = \\frac{24 - 4}{3 + 1} = 5$ (sequence: $4, 9, 14, 19, 24$).",
    },
  },
  {
    nodeCode: "math-06-sequence-series",
    title: "SEE Deep Math 08: Geometric Progression Common Ratio Sum",
    difficulty: 4,
    marks: 1,
    tags: ["see", "maths", "sequence"],
    ne: "ज्यामितीय अनुक्रम (GP) $2, 6, 18, 54, \\dots$ का प्रथम **५ पदको योगफल ($S_5$)** कति हुन्छ ?",
    en: "Find the sum of the first **$5$ terms ($S_5$)** of the geometric progression $2, 6, 18, 54, \\dots$",
    options: [
      { id: "a", ne: "$162$", en: "$162$" },
      { id: "b", ne: "$486$", en: "$486$" },
      { id: "c", ne: "$121$", en: "$121$" },
      { id: "d", ne: "$242$", en: "$242$" },
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "$162$ पाँचौँ पद $t_5$ मात्र हो, योगफल होइन।", en: "162 is the 5th term alone, not the sum." },
      c: {
        ne: "$121$ पहिलो पद $a=2$ ले गुणन नगर्दाको मान $(3^5-1)/2$ हो।",
        en: "Remember to multiply by first term a = 2.",
      },
    },
    explanation: {
      ne: "$a=2, r=3 \\implies S_5 = \\frac{2(3^5 - 1)}{3 - 1} = 243 - 1 = 242$।",
      en: "$S_5 = \\frac{2(3^5 - 1)}{3 - 1} = 3^5 - 1 = 242$.",
    },
  },
  {
    nodeCode: "math-07-quadratic-equations",
    title: "SEE Deep Math 09: Discriminant for Real and Equal Roots",
    difficulty: 1,
    marks: 1,
    tags: ["see", "maths", "quadratic"],
    ne: "वर्ग समीकरण $ax^2 + bx + c = 0$ का दुई मूलहरू **वास्तविक र बराबर (Real and equal)** हुन विवेचक $b^2 - 4ac$ को मान कति हुनुपर्छ ?",
    en: "For a quadratic equation $ax^2 + bx + c = 0$ to have **real and equal roots**, its discriminant $b^2 - 4ac$ must equal:",
    options: [
      { id: "a", ne: "$0$", en: "$0$" },
      { id: "b", ne: "$> 0$", en: "$> 0$" },
      { id: "c", ne: "$< 0$", en: "$< 0$" },
      { id: "d", ne: "$1$", en: "$1$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$b^2 - 4ac > 0$ मा दुई असमान वास्तविक मूल बन्छन्।",
        en: "Positive discriminant produces two distinct real roots.",
      },
      c: {
        ne: "ऋणात्मक विवेचकमा वास्तविक मूल हुँदैनन् (काल्पनिक हुन्छन्)।",
        en: "Negative discriminant produces complex non-real roots.",
      },
    },
    explanation: {
      ne: "द्विघात सूत्र $x = \\frac{-b \\pm \\sqrt{0}}{2a}$ ले एकै दोहोरिएको मूल $-b/(2a)$ दिन्छ जब $b^2 - 4ac = 0$ हुन्छ।",
      en: "When $\\Delta = b^2 - 4ac = 0$, both roots collapse to $-b/(2a)$.",
    },
  },
  {
    nodeCode: "math-07-quadratic-equations",
    title: "SEE Deep Math 10: Finding Unknown k From Equal Quadratic Roots",
    difficulty: 4,
    marks: 1,
    tags: ["see", "maths", "quadratic"],
    ne: "यदि वर्ग समीकरण $x^2 - kx + 9 = 0$ का मूलहरू बराबर छन् र $k > 0$ भए $k$ को मान कति हुन्छ ?",
    en: "If $x^2 - kx + 9 = 0$ has equal roots and $k > 0$, find $k$.",
    options: [
      { id: "a", ne: "$3$", en: "$3$" },
      { id: "b", ne: "$6$", en: "$6$" },
      { id: "c", ne: "$9$", en: "$9$" },
      { id: "d", ne: "$12$", en: "$12$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$k^2 = 36 \\implies k = 6$, न कि $\\sqrt{9} = 3$।",
        en: "b² - 4ac = k² - 36 = 0 gives k = 6, not 3.",
      },
      c: { ne: "$9$ त $c$ को मान हो, $4ac = 36$ हुन्छ।", en: "Remember 4ac = 4(1)(9) = 36." },
    },
    explanation: {
      ne: "$b^2 - 4ac = 0 \\implies (-k)^2 - 4(1)(9) = 0 \\implies k^2 = 36 \\implies k = 6$ ($k > 0$)।",
      en: "Equal roots mean $k^2 - 36 = 0 \\implies k = 6$ for $k > 0$.",
    },
  },
  {
    nodeCode: "math-08-algebraic-fractions",
    title: "SEE Deep Math 11: HCF vs LCM Polynomial Product",
    difficulty: 3,
    marks: 1,
    tags: ["see", "maths", "algebra"],
    ne: "व्यञ्जक $x^2 - 9$ र $x^2 - 6x + 9$ को **म.स. (HCF)** कुन हो ?",
    en: "Find the **HCF** of $x^2 - 9$ and $x^2 - 6x + 9$.",
    options: [
      { id: "a", ne: "$x + 3$", en: "$x + 3$" },
      { id: "b", ne: "$(x - 3)^2$", en: "$(x - 3)^2$" },
      { id: "c", ne: "$x - 3$", en: "$x - 3$" },
      { id: "d", ne: "$x^2 - 9$", en: "$x^2 - 9$" },
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "$x + 3$ दोस्रो व्यञ्जकमा गुणनखण्डका रूपमा छैन।", en: "(x + 3) does not divide (x - 3)²." },
      b: {
        ne: "$(x-3)^2$ दुवैको साझा गुणनखण्ड होइन (पहिलोमा एक मात्र $x-3$ छ)।",
        en: "HCF uses lowest common power: (x - 3)¹.",
      },
    },
    explanation: {
      ne: "खण्डीकरण: $x^2 - 9 = (x-3)(x+3)$ र $x^2 - 6x + 9 = (x-3)^2 \\implies \\text{HCF} = x - 3$।",
      en: "$(x-3)(x+3)$ and $(x-3)^2$ share the common factor $x - 3$.",
    },
  },
  {
    nodeCode: "math-08-algebraic-fractions",
    title: "SEE Deep Math 12: Simplifying Cyclic Symmetric Fraction",
    difficulty: 5,
    marks: 1,
    tags: ["see", "maths", "algebra"],
    ne: "सरल गर्नुहोस्: $\\frac{x}{x - y} + \\frac{y}{y - x}$ को मान कति हुन्छ ?",
    en: "Simplify completely: $\\frac{x}{x - y} + \\frac{y}{y - x}$.",
    options: [
      { id: "a", ne: "$0$", en: "$0$" },
      { id: "b", ne: "$\\frac{x+y}{x-y}$", en: "$\\frac{x+y}{x-y}$" },
      { id: "c", ne: "$-1$", en: "$-1$" },
      { id: "d", ne: "$1$", en: "$1$" },
    ],
    correct: "d",
    whyWrong: {
      b: {
        ne: "$y - x = -(x - y)$ हुने भएकाले बीचको चिन्ह `-` बन्छ, `+` होइन।",
        en: "Flipping (y - x) to -(x - y) turns addition into subtraction.",
      },
      a: {
        ne: "अंश $(x - y)$ र हर $(x - y)$ काटिँदा $1$ बन्छ, $0$ होइन।",
        en: "(x - y) / (x - y) simplifies to 1.",
      },
    },
    explanation: {
      ne: "$\\frac{x}{x-y} - \\frac{y}{x-y} = \\frac{x-y}{x-y} = 1$ (जहाँ $x \\neq y$)।",
      en: "$\\frac{x}{x-y} - \\frac{y}{x-y} = \\frac{x-y}{x-y} = 1$ ($x \\neq y$).",
    },
  },
  {
    nodeCode: "math-09-indices",
    title: "SEE Deep Math 13: Zero and Negative Exponent Evaluation",
    difficulty: 2,
    marks: 1,
    tags: ["see", "maths", "indices"],
    ne: "$(5^0 + 2^{-1}) \\times 2^2$ को सरल मान कति हुन्छ ?",
    en: "Evaluate $(5^0 + 2^{-1}) \\times 2^2$.",
    options: [
      { id: "a", ne: "$6$", en: "$6$" },
      { id: "b", ne: "$4$", en: "$4$" },
      { id: "c", ne: "$2$", en: "$2$" },
      { id: "d", ne: "$8$", en: "$8$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$5^0 = 1$ हुन्छ, $0$ होइन! अतः $(1 + 0.5) \\times 4 = 6$।",
        en: "Remember a⁰ = 1 (not 0), so (1 + 0.5) × 4 = 6.",
      },
      c: { ne: "$2^{-1} = 1/2$ हुन्छ, $-2$ होइन।", en: "2⁻¹ equals 1/2, not -2." },
    },
    explanation: {
      ne: "$(1 + \\frac{1}{2}) \\times 4 = \\frac{3}{2} \\times 4 = 6$।",
      en: "$(1 + 0.5) \\times 4 = 1.5 \\times 4 = 6$.",
    },
  },
  {
    nodeCode: "math-09-indices",
    title: "SEE Deep Math 14: Exponential Equation Substitution Root",
    difficulty: 3,
    marks: 1,
    tags: ["see", "maths", "indices"],
    ne: "यदि $3^{x-1} = 27$ भए $x$ को मान कति हुन्छ ?",
    en: "Solve for $x$: $3^{x-1} = 27$.",
    options: [
      { id: "a", ne: "$3$", en: "$3$" },
      { id: "b", ne: "$4$", en: "$4$" },
      { id: "c", ne: "$2$", en: "$2$" },
      { id: "d", ne: "$9$", en: "$9$" },
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "$3^3 = 27 \\implies x - 1 = 3 \\implies x = 4$।", en: "Set x - 1 = 3, giving x = 4." },
      c: { ne: "$x = 2$ राख्दा $3^1 = 3$ मात्र हुन्छ।", en: "At x = 2, LHS = 3, not 27." },
    },
    explanation: {
      ne: "$3^{x-1} = 3^3 \\implies x - 1 = 3 \\implies x = 4$।",
      en: "$3^{x-1} = 3^3 \\implies x = 4$.",
    },
  },
  {
    nodeCode: "math-10-triangles-quads",
    title: "SEE Deep Math 15: Parallelogram vs Triangle Area Same Base",
    difficulty: 1,
    marks: 1,
    tags: ["see", "maths", "geometry"],
    ne: "एउटै आधार र उही समानान्तर रेखाहरू बीच बनेको समानान्तर चतुर्भुजको क्षेत्रफल $60\\text{ cm}^2$ भए सोही आधारमा बनेको **त्रिभुजको क्षेत्रफल** कति हुन्छ ?",
    en: "A parallelogram and a triangle stand on the **same base** between the **same parallels**. If the parallelogram area is $60\\text{ cm}^2$, what is the triangle's area?",
    options: [
      { id: "a", ne: "$60\\text{ cm}^2$", en: "$60\\text{ cm}^2$" },
      { id: "b", ne: "$120\\text{ cm}^2$", en: "$120\\text{ cm}^2$" },
      { id: "c", ne: "$30\\text{ cm}^2$", en: "$30\\text{ cm}^2$" },
      { id: "d", ne: "$15\\text{ cm}^2$", en: "$15\\text{ cm}^2$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "समान क्षेत्रफल त दुई **समानान्तर चतुर्भुज** बिच मात्र हुन्छ।",
        en: "Parallelograms share equal area; triangles are half.",
      },
      b: {
        ne: "त्रिभुजको क्षेत्रफल समानान्तर चतुर्भुजको आधा ($1/2$) हुन्छ, दोब्बर होइन।",
        en: "A triangle has half the parallelogram's area.",
      },
    },
    explanation: {
      ne: "साध्य अनुसार उही आधार र समानान्तर रेखा बीच बनेको त्रिभुजको क्षेत्रफल समानान्तर चतुर्भुजको **आधा** $= 60/2 = 30\\text{ cm}^2$ हुन्छ।",
      en: "Area of $\\triangle = \\frac{1}{2}$ Area of parallelogram $= 30\\text{ cm}^2$.",
    },
  },
  {
    nodeCode: "math-10-triangles-quads",
    title: "SEE Deep Math 16: Parallelogram Diagonal Bisection Area Property",
    difficulty: 4,
    marks: 1,
    tags: ["see", "maths", "geometry"],
    ne: "समानान्तर चतुर्भुज $ABCD$ का दुवै विकर्ण $AC$ र $BD$ बिन्दु $O$ मा काटिन्छन्। यदि $\\triangle AOB$ को क्षेत्रफल $18\\text{ cm}^2$ भए सम्पूर्ण $ABCD$ को क्षेत्रफल कति हुन्छ ?",
    en: "Diagonals of parallelogram $ABCD$ intersect at $O$. If $\\text{Area}(\\triangle AOB) = 18\\text{ cm}^2$, find $\\text{Area}(ABCD)$.",
    options: [
      { id: "a", ne: "$36\\text{ cm}^2$", en: "$36\\text{ cm}^2$" },
      { id: "b", ne: "$54\\text{ cm}^2$", en: "$54\\text{ cm}^2$" },
      { id: "c", ne: "$18\\text{ cm}^2$", en: "$18\\text{ cm}^2$" },
      { id: "d", ne: "$72\\text{ cm}^2$", en: "$72\\text{ cm}^2$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "विकर्णहरूले समानान्तर चतुर्भुजलाई **४ बराबर त्रिभुज** मा बाँड्छन्, २ भागमा मात्र होइन।",
        en: "Two diagonals partition a parallelogram into 4 equal-area triangles.",
      },
      b: { ne: "$18 \\times 4 = 72$ हुन्छ, $3$ ले होइन।", en: "Multiply 18 by 4 triangles = 72 cm²." },
    },
    explanation: {
      ne: "समानान्तर चतुर्भुजका विकर्णहरूले क्षेत्रफललाई ४ बराबर भागमा विभाजन गर्ने हुँदा $4 \\times 18 = 72\\text{ cm}^2$।",
      en: "Four equal triangles formed by bisecting diagonals sum to $4 \\times 18 = 72\\text{ cm}^2$.",
    },
  },
  {
    nodeCode: "math-12-circles",
    title: "SEE Deep Math 17: Angle Subtended in a Semicircle",
    difficulty: 2,
    marks: 1,
    tags: ["see", "maths", "circles"],
    ne: "कुनै वृत्तको **अर्धवृत्त (Semicircle)** भित्र परिधिमा बन्ने परिधिकोण जहिले पनि कति डिग्री हुन्छ ?",
    en: "An inscribed angle standing on a diameter (**angle in a semicircle**) always measures:",
    options: [
      { id: "a", ne: "$90^\\circ$ (समकोण)", en: "$90^\\circ$ (Right angle)" },
      { id: "b", ne: "$180^\\circ$", en: "$180^\\circ$" },
      { id: "c", ne: "$60^\\circ$", en: "$60^\\circ$" },
      { id: "d", ne: "$45^\\circ$", en: "$45^\\circ$" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$180^\\circ$ त व्यास (केन्द्रमा बनेको सीधा कोण) हो; परिधि कोण यसको आधा हुन्छ।",
        en: "180° is the central angle along the diameter; inscribed angle is half.",
      },
      c: {
        ne: "समबाहु त्रिभुजको कोण $60^\\circ$ हुन्छ, अर्धवृत्त कोण सधैँ $90^\\circ$ हुन्छ।",
        en: "Thales' theorem sets every semicircle angle to 90°.",
      },
    },
    explanation: {
      ne: "व्यासले केन्द्रमा $180^\\circ$ बनाउँछ; परिधिकोण केन्द्रकोणको आधा $= 180^\\circ/2 = 90^\\circ$ हुन्छ।",
      en: "Inscribed angle $= \\frac{1}{2} \\times \\text{central angle} = \\frac{1}{2}(180^\\circ) = 90^\\circ$.",
    },
  },
  {
    nodeCode: "math-12-circles",
    title: "SEE Deep Math 18: Opposite Angles of Cyclic Quadrilateral Sum",
    difficulty: 3,
    marks: 1,
    tags: ["see", "maths", "circles"],
    ne: "चक्रीय चतुर्भुज (Cyclic quadrilateral) $PQRS$ मा $\\angle P = (2x + 10)^\\circ$ र सम्मुख कोण $\\angle R = (x + 20)^\\circ$ भए $x$ को मान कति हुन्छ ?",
    en: "In cyclic quadrilateral $PQRS$, opposite angles are $\\angle P = (2x+10)^\\circ$ and $\\angle R = (x+20)^\\circ$. Find $x$.",
    options: [
      { id: "a", ne: "$30$", en: "$30$" },
      { id: "b", ne: "$50$", en: "$50$" },
      { id: "c", ne: "$60$", en: "$60$" },
      { id: "d", ne: "$40$", en: "$40$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "चक्रीय चतुर्भुजका सम्मुख कोण **पूरक ($180^\\circ$)** हुन्छन्, बराबर होइनन्।",
        en: "Opposite angles sum to 180° (supplementary), rather than being equal.",
      },
      c: { ne: "$3x + 30 = 180 \\implies 3x = 150 \\implies x = 50$।", en: "3x = 150 gives x = 50." },
    },
    explanation: {
      ne: "$\\angle P + \\angle R = 180^\\circ \\implies 3x + 30 = 180 \\implies x = 50$।",
      en: "$(2x + 10) + (x + 20) = 180 \\implies 3x = 150 \\implies x = 50$.",
    },
  },
  {
    nodeCode: "math-13-trigonometry",
    title: "SEE Deep Math 19: Shadow Length Equal to Tower Height",
    difficulty: 3,
    marks: 1,
    tags: ["see", "maths", "trigonometry"],
    ne: "यदि एक धरहराको उचाइ र जमीनमा परेको यसको छायाँको लम्बाइ **बराबर** छन् भने सूर्यको उन्नतांश कोण (Angle of elevation) कति डिग्री हुन्छ ?",
    en: "When a tower's vertical height equals the length of its horizontal shadow on level ground, the sun's **angle of elevation** is:",
    options: [
      { id: "a", ne: "$30^\\circ$", en: "$30^\\circ$" },
      { id: "b", ne: "$60^\\circ$", en: "$60^\\circ$" },
      { id: "c", ne: "$45^\\circ$", en: "$45^\\circ$" },
      { id: "d", ne: "$90^\\circ$", en: "$90^\\circ$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$30^\\circ$ मा छायाँ उचाइभन्दा $\\sqrt{3}$ गुणा लामो हुन्छ।",
        en: "At 30°, shadow is √3 times taller than height.",
      },
      b: { ne: "$60^\\circ$ मा उचाइ छायाँभन्दा $\\sqrt{3}$ गुणा अग्लो हुन्छ।", en: "At 60°, tan 60° = √3." },
    },
    explanation: {
      ne: "$\\tan\\theta = \\frac{\\text{height}}{\\text{shadow}} = 1 \\implies \\theta = 45^\\circ$।",
      en: "$\\tan\\theta = h/h = 1 \\implies \\theta = 45^\\circ$.",
    },
  },
  {
    nodeCode: "math-13-trigonometry",
    title: "SEE Deep Math 20: Two-Triangle Height Observation Distance",
    difficulty: 5,
    marks: 1,
    tags: ["see", "maths", "trigonometry"],
    ne: "$60\\text{ m}$ अग्लो टावरको टुप्पाबाट एउटै सिधा रेखामा रहेका दुई कारहरूको अवनमन कोण $45^\\circ$ र $30^\\circ$ भए दुई कार बीचको दूरी कति हुन्छ ?",
    en: "From the top of a $60\\text{ m}$ cliff, the angles of depression to two boats in a straight line are $45^\\circ$ and $30^\\circ$. Find the distance between the boats.",
    options: [
      { id: "a", ne: "$60\\sqrt{3}\\text{ m}$", en: "$60\\sqrt{3}\\text{ m}$" },
      { id: "b", ne: "$60(\\sqrt{3} + 1)\\text{ m}$", en: "$60(\\sqrt{3} + 1)\\text{ m}$" },
      { id: "c", ne: "$30(\\sqrt{3} - 1)\\text{ m}$", en: "$30(\\sqrt{3} - 1)\\text{ m}$" },
      { id: "d", ne: "$60(\\sqrt{3} - 1)\\text{ m}$", en: "$60(\\sqrt{3} - 1)\\text{ m}$" },
    ],
    correct: "d",
    whyWrong: {
      b: {
        ne: "दुवै कार टावरको **एउटै तर्फ** भएकाले ठूलो दूरी $60\\sqrt{3}$ बाट सानो दूरी $60$ घटाउनुपर्छ।",
        en: "Boats on the same side require subtracting the shorter distance 60 from 60√3.",
      },
      a: {
        ne: "$60\\sqrt{3}$ टाढाको कारको टावरसम्मको कुल दूरी हो।",
        en: "60√3 is total distance from cliff to the outer boat.",
      },
    },
    explanation: {
      ne: "नजिकको दूरी $x_1 = 60\\cot 45^\\circ = 60\\text{ m}$, टाढाको $x_2 = 60\\cot 30^\\circ = 60\\sqrt{3}\\text{ m} \\implies \\text{दूरी} = 60(\\sqrt{3} - 1)\\text{ m}$।",
      en: "Distance $= 60\\cot 30^\\circ - 60\\cot 45^\\circ = 60(\\sqrt{3} - 1)\\text{ m}$.",
    },
  },
  {
    nodeCode: "math-14-statistics",
    title: "SEE Deep Math 21: Grouped Median Class Selection Rule",
    difficulty: 1,
    marks: 1,
    tags: ["see", "maths", "statistics"],
    ne: "वर्गीकृत तथ्याङ्कमा मध्यिका वर्ग (Median class) छान्न **सञ्चित बारम्बारता ($c.f.$)** तालिकामा कुन मान बराबर वा लगत्तै ठूलो वर्ग हेरिन्छ ?",
    en: "To locate the **median class** in grouped data ($N = \\sum f$), look for the cumulative frequency ($c.f.$) just greater than or equal to:",
    options: [
      { id: "a", ne: "$\\frac{N}{2}$", en: "$\\frac{N}{2}$" },
      { id: "b", ne: "$\\frac{N}{4}$", en: "$\\frac{N}{4}$" },
      { id: "c", ne: "$\\frac{3N}{4}$", en: "$\\frac{3N}{4}$" },
      { id: "d", ne: "$N$", en: "$N$" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "$N/4$ त पहिलो चतुर्थांश ($Q_1$) का लागि प्रयोग हुन्छ।", en: "N/4 locates the lower quartile Q1." },
      c: { ne: "$3N/4$ त तेस्रो चतुर्थांश ($Q_3$) का लागि प्रयोग हुन्छ।", en: "3N/4 locates the upper quartile Q3." },
    },
    explanation: {
      ne: "मध्यिका ($M_d = Q_2$) ठिक ५०% मान हुने हुँदा **$N/2$** स्थानबाट मध्यिका वर्ग छानिन्छ।",
      en: "Median marks the 50th percentile, so locate the class covering $N/2$.",
    },
  },
  {
    nodeCode: "math-14-statistics",
    title: "SEE Deep Math 22: Mean Value Missing Frequency Solve",
    difficulty: 3,
    marks: 1,
    tags: ["see", "maths", "statistics"],
    ne: "सङ्ख्याहरू $6, 8, x, 12, 14$ को औसत (Arithmetic Mean) $10$ छ भने $x$ को मान कति हुन्छ ?",
    en: "If the arithmetic mean of $6, 8, x, 12, 14$ is $10$, find $x$.",
    options: [
      { id: "a", ne: "$12$", en: "$12$" },
      { id: "b", ne: "$10$", en: "$10$" },
      { id: "c", ne: "$8$", en: "$8$" },
      { id: "d", ne: "$11$", en: "$11$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "पाँचवटै सङ्ख्याको योगफल $5 \\times 10 = 50$ हुनुपर्छ; ज्ञात योग $40$ भएकाले $x = 10$।",
        en: "Total sum must be 5 × 10 = 50; known numbers add to 40, leaving 10.",
      },
      c: { ne: "$40 + 8 = 48 \\implies \\text{औसत} = 9.6$।", en: "x = 8 gives a mean of 9.6." },
    },
    explanation: {
      ne: "$\\frac{6+8+x+12+14}{5} = 10 \\implies 40 + x = 50 \\implies x = 10$।",
      en: "$40 + x = 5 \\times 10 = 50 \\implies x = 10$.",
    },
  },
  {
    nodeCode: "math-15-probability",
    title: "SEE Deep Math 23: Two Fair Coins Probability at Least One Head",
    difficulty: 3,
    marks: 1,
    tags: ["see", "maths", "probability"],
    ne: "दुई वटा निष्पक्ष सिक्का एकैपटक उफार्दा **कम्तीमा एउटा हेड (At least one Head)** पर्ने सम्भावना कति हुन्छ ?",
    en: "Two fair coins are tossed simultaneously. What is the probability of getting **at least one Head**?",
    options: [
      { id: "a", ne: "$\\frac{1}{4}$", en: "$\\frac{1}{4}$" },
      { id: "b", ne: "$\\frac{1}{2}$", en: "$\\frac{1}{2}$" },
      { id: "c", ne: "$\\frac{3}{4}$", en: "$\\frac{3}{4}$" },
      { id: "d", ne: "$\\frac{2}{3}$", en: "$\\frac{2}{3}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$1/4$ दुवै हेड ($HH$) वा दुवै टेल ($TT$) पर्ने सम्भावना मात्र हो।",
        en: "1/4 is P(HH) only; HH, HT, TH all satisfy at least one Head.",
      },
      b: {
        ne: "जम्मा ४ परिणाम `{HH, HT, TH, TT}` मध्ये ३ मा हेड छ।",
        en: "Out of 4 outcomes, 3 contain at least one Head.",
      },
    },
    explanation: {
      ne: "नमूना समष्टि `{HH, HT, TH, TT}` मध्ये $3$ परिणाममा कम्तीमा एक हेड छ, वा $1 - P(TT) = 1 - \\frac{1}{4} = \\frac{3}{4}$।",
      en: "$P(\\ge 1\\text{ H}) = 1 - P(TT) = 1 - \\frac{1}{4} = \\frac{3}{4}$.",
    },
  },
  {
    nodeCode: "math-15-probability",
    title: "SEE Deep Math 24: Drawing Without Replacement Dependent Cards",
    difficulty: 4,
    marks: 1,
    tags: ["see", "maths", "probability"],
    ne: "५२ पत्ताको तासको गड्डीबाट **पुनः नराखी (Without replacement)** एकपछि अर्को २ पत्ता झिक्दा **दुवै एक्का (Both Aces)** पर्ने सम्भावना कति हुन्छ ?",
    en: "Two cards are drawn sequentially **without replacement** from a well-shuffled $52$-card deck. Find the probability that **both are Aces**.",
    options: [
      { id: "a", ne: "$\\frac{1}{169}$", en: "$\\frac{1}{169}$" },
      { id: "b", ne: "$\\frac{1}{26}$", en: "$\\frac{1}{26}$" },
      { id: "c", ne: "$\\frac{4}{663}$", en: "$\\frac{4}{663}$" },
      { id: "d", ne: "$\\frac{1}{221}$", en: "$\\frac{1}{221}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$1/169 = (4/52)\\times(4/52)$ पुनः राख्दा (**With replacement**) को नतिजा हो।",
        en: "1/169 assumes replacement; without replacement leaves 3 Aces in 51 cards.",
      },
      c: {
        ne: "$\\frac{4}{52} \\times \\frac{3}{51} = \\frac{1}{13} \\times \\frac{1}{17} = \\frac{1}{221}$ हुन्छ।",
        en: "Simplify 12 / (52×51) = 1 / 221.",
      },
    },
    explanation: {
      ne: "$P(\\text{Ace}_1) = \\frac{4}{52} = \\frac{1}{13}$ र पहिलो एक्का झिकेपछि दोस्रो $P(\\text{Ace}_2) = \\frac{3}{51} = \\frac{1}{17} \\implies \\frac{1}{13} \\times \\frac{1}{17} = \\frac{1}{221}$।",
      en: "$\\frac{4}{52} \\times \\frac{3}{51} = \\frac{1}{13} \\times \\frac{1}{17} = \\frac{1}{221}$.",
    },
  },

  // ── SEE Science & Technology (24 MCQs) ────────────────────────────────────
  {
    nodeCode: "sci-01-scientific-learning",
    title: "SEE Deep Sci 01: Derived vs Fundamental SI Units",
    difficulty: 1,
    marks: 1,
    tags: ["see", "science", "units"],
    ne: "निम्नमध्ये कुन भौतिक राशिको एकाइ **आधारभूत SI एकाइ (Fundamental SI Unit)** हो ?",
    en: "Which of the following is measured in a **fundamental SI unit**?",
    options: [
      { id: "a", ne: "विद्युत् धारा (Ampere, A)", en: "Electric current (Ampere, A)" },
      { id: "b", ne: "बल (Newton, N)", en: "Force (Newton, N)" },
      { id: "c", ne: "कार्य / ऊर्जा (Joule, J)", en: "Work / Energy (Joule, J)" },
      { id: "d", ne: "चाप (Pascal, Pa)", en: "Pressure (Pascal, Pa)" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "न्युटन ($\\text{kg}\\cdot\\text{m/s}^2$) एक व्युत्पन्न (Derived) एकाइ हो।",
        en: "Newton is derived from kg, m, and s.",
      },
      d: { ne: "पास्कल ($\\text{N/m}^2$) पनि व्युत्पन्न एकाइ हो।", en: "Pascal is a derived unit." },
    },
    explanation: {
      ne: "७ आधारभूत SI एकाइ (m, kg, s, **A**, K, mol, cd) मध्ये **Ampere** एक आधारभूत एकाइ हो।",
      en: "**Ampere (A)** is one of the 7 SI base units; N, J, and Pa are derived units.",
    },
  },
  {
    nodeCode: "sci-01-scientific-learning",
    title: "SEE Deep Sci 02: Independent vs Dependent Variable Identification",
    difficulty: 4,
    marks: 1,
    tags: ["see", "science", "variables"],
    ne: "ताजा मलको मात्रा परिवर्तन गरी बिरुवाको उचाइ नाप्ने प्रयोगमा **'बिरुवाको उचाइ'** कुन चर (Variable) हो ?",
    en: "In an experiment measuring how fertilizer quantity affects plant height, **plant height** acts as the:",
    options: [
      { id: "a", ne: "स्वतन्त्र चर (Independent variable)", en: "Independent variable" },
      { id: "b", ne: "आश्रित चर (Dependent variable)", en: "Dependent variable" },
      { id: "c", ne: "नियन्त्रित चर (Controlled variable)", en: "Controlled variable" },
      { id: "d", ne: "अनियन्त्रित त्रुटि", en: "Random error" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "मलको मात्रा प्रयोगकर्ताले बदल्ने स्वतन्त्र चर हो।",
        en: "Fertilizer amount is the manipulated independent variable.",
      },
      c: {
        ne: "माटो, पानी र प्रकाश समान राखिने नियन्त्रित चर हुन्।",
        en: "Sunlight and water are kept fixed (controlled).",
      },
    },
    explanation: {
      ne: "स्वतन्त्र चर (मल) को असर स्वरूप नापिने नतिजा ('बिरुवाको उचाइ') लाई **आश्रित चर (Dependent variable)** भनिन्छ।",
      en: "The measured outcome responding to changes in the independent variable is the **dependent variable**.",
    },
  },
  {
    nodeCode: "sci-02-classification",
    title: "SEE Deep Sci 03: Amphibians vs Reptiles Skin & Heart Feature",
    difficulty: 2,
    marks: 1,
    tags: ["see", "science", "classification"],
    ne: "भ्यागुता (Amphibia) र छेपारो/सर्प (Reptilia) बीच छुट्याउने मुख्य विशेषतामध्ये **उभयचर (Amphibia)** मा पाइने गुण कुन हो ?",
    en: "Which characteristic specifically distinguishes **Amphibia** (like frogs) from **Reptilia**?",
    options: [
      { id: "a", ne: "सुख्खा र कत्लायुक्त (Scaly) छाला", en: "Dry epidermal scales" },
      { id: "b", ne: "४-कोठे मुटु र प्वाँख", en: "4-chambered heart with feathers" },
      {
        id: "c",
        ne: "ओसिलो ग्रन्थि-युक्त छाला (Moist glandular skin) जसबाट छालाबाटै श्वासप्रश्वास हुन्छ",
        en: "Moist, glandular skin without scales used for cutaneous respiration",
      },
      { id: "d", ne: "खोक्रा हाड र पखेटा", en: "Hollow pneumatic bones" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सुख्खा कत्लायुक्त छाला सरीसृप (Reptiles) को पहिचान हो।",
        en: "Dry scaly skin is a hallmark of reptiles.",
      },
      d: {
        ne: "खोक्रा हाड (Pneumatic bones) चराहरू (Aves) मा उडान अनुकूलन हो।",
        en: "Pneumatic bones adapt birds (Aves) for flight.",
      },
    },
    explanation: {
      ne: "भ्यागुता जस्ता उभयचरको छाला कत्लाबिहीन र ओसिलो हुन्छ, जसले पानी वा हिलोमा श्वास फेर्न सघाउँछ।",
      en: "Amphibians possess smooth, moist, glandular skin enabling cutaneous gas exchange.",
    },
  },
  {
    nodeCode: "sci-02-classification",
    title: "SEE Deep Sci 04: Gymnosperms vs Angiosperms Naked Seed",
    difficulty: 3,
    marks: 1,
    tags: ["see", "science", "classification"],
    ne: "सल्ला र धुपी जस्ता **जिम्नोस्पर्म (Gymnosperms)** बिरुवाहरूको प्रमुख विशेषता के हो ?",
    en: "What defines **Gymnosperms** (such as *Pinus* / pine and *Cycas*)?",
    options: [
      { id: "a", ne: "फलभित्र ढाकिएका बीज र फूल", en: "True flowers and seeds enclosed in fruits" },
      { id: "b", ne: "बीज नभएका स्पोर्स मात्र", en: "Seedless plants reproducing solely by spores" },
      { id: "c", ne: "पाइने जरा र भास्कुलर तन्तु नै हुँदैन", en: "Lack of true vascular tissues (xylem/phloem)" },
      {
        id: "d",
        ne: "अण्डाशय बिना शङ्कु (Cones) मा नाङ्गा बीज (Naked seeds)",
        en: "Cone-bearing plants with **naked seeds** (not enclosed inside a fruit)",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "फूल र फलभित्र ढाकिएको बीज एन्जियोस्पर्म (Angiosperms) मा हुन्छ।",
        en: "Enclosed seeds inside fruits belong to Angiosperms.",
      },
      b: {
        ne: "टेरिडोफाइट (उनिउ) र ब्रायोफाइट बीजविहीन हुन्छन्; जिम्नोस्पर्ममा बीज हुन्छ।",
        en: "Gymnosperms do produce seeds (naked, on cones).",
      },
    },
    explanation: {
      ne: "*Gymno* = नाङ्गो, *sperma* = बीज: अण्डाशय नहुने भएकाले सल्लाका बीज फलभित्र नभई शङ्कु (Cones) मा खुला रहन्छन्।",
      en: "Gymnosperms bear ovules/seeds exposed on cone scales with no ovary or fruit wall.",
    },
  },
  {
    nodeCode: "sci-04-heredity",
    title: "SEE Deep Sci 05: Meiosis Chromosome Reduction In Gametes",
    difficulty: 2,
    marks: 1,
    tags: ["see", "science", "genetics"],
    ne: "मानिसको काया कोषमा $46$ ($2n$) क्रोमोजोम हुन्छन् भने **मियोसिस (Meiosis)** बाट बन्ने शुक्रकीट र डिम्बमा कति-कति क्रोमोजोम हुन्छन् ?",
    en: "Human somatic cells carry $46$ chromosomes ($2n$). After **meiosis**, each gamete (sperm or ovum) contains:",
    options: [
      { id: "a", ne: "$23$ ($n$ — अगुणित)", en: "$23$ ($n$ — haploid)" },
      { id: "b", ne: "$46$ ($2n$ — द्विगुणित)", en: "$46$ ($2n$ — diploid)" },
      { id: "c", ne: "$92$", en: "$92$" },
      { id: "d", ne: "$22$ मात्र", en: "$22$ only" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "समान $46$ क्रोमोजोम माइटोसिस (Mitosis) मा मात्र रहन्छ।",
        en: "Mitosis maintains 46 chromosomes; meiosis halves the count.",
      },
      d: {
        ne: "$22$ जोडी Autosomes सँग १ Sex chromosome जोडी कुल **२३** हुन्छ।",
        en: "22 autosomes + 1 sex chromosome = 23 total.",
      },
    },
    explanation: {
      ne: "Reductional विभाजन (Meiosis) ले क्रोमोजोम आधा ($2n \\to n = 23$) बनाउने हुँदा निषेचनपछि सन्ततिमा फेरि $23+23 = 46$ स्थिर रहन्छ।",
      en: "Meiosis halves chromosomes to $n = 23$, keeping species ploidy constant upon fertilization.",
    },
  },
  {
    nodeCode: "sci-04-heredity",
    title: "SEE Deep Sci 06: Human Sex Chromosome Responsibility for Boy/Girl",
    difficulty: 5,
    marks: 1,
    tags: ["see", "science", "genetics"],
    ne: "मानव सन्ततिमा **छोरा ($XY$)** वा **छोरी ($XX$)** जन्मनु कुन क्रोमोजोम युक्त शुक्रकीटको निषेचनमा निर्भर हुन्छ ?",
    en: "Whether a human embryo develops into a **son ($XY$)** or **daughter ($XX$)** depends strictly on:",
    options: [
      { id: "a", ne: "आमाको डिम्बमा रहेको $X$ वा $Y$ क्रोमोजोम", en: "Whether the mother's egg carries X or Y" },
      {
        id: "b",
        ne: "बाबुको शुक्रकीटले $Y$ वा $X$ क्रोमोजोम ल्याएको छ",
        en: "Whether the father's fertilizing sperm carries a Y or X chromosome",
      },
      { id: "c", ne: "गर्भावस्थाको तापक्रम", en: "Incubation temperature" },
      { id: "d", ne: "आमाको रक्त समूह", en: "Maternal ABO blood type" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "महिलामा $XX$ मात्र हुने भएकाले सबै डिम्बमा सधैँ $X$ क्रोमोजोम मात्र हुन्छ।",
        en: "Females are homogametic (XX), so every egg carries X.",
      },
      c: {
        ne: "तापक्रममा लिङ्ग निर्धारण कछुवा वा गोहीमा देखिन्छ, मानिसमा होइन।",
        en: "Human sex is chromosomally determined (XY system).",
      },
    },
    explanation: {
      ne: "आमाबाट सधैँ $X$ आउँछ; बाबुको $Y$-युक्त शुक्रकीटले निषेचन गरे छोरा ($XY$) र $X$-युक्तले गरे छोरी ($XX$) हुन्छ।",
      en: "Eggs always carry $X$; a $Y$-bearing sperm yields $XY$ (male) and an $X$-bearing sperm yields $XX$ (female).",
    },
  },
  {
    nodeCode: "sci-05-life-process",
    title: "SEE Deep Sci 07: Heart Valves Preventing Backflow",
    difficulty: 3,
    marks: 1,
    tags: ["see", "science", "physiology"],
    ne: "मानव मुटुको बायाँ अलिन्द (Left atrium) र बायाँ निलय (Left ventricle) बीच रगत पछाडि फर्कन नदिने भल्भ कुन हो ?",
    en: "Which heart valve guards the opening between the **left atrium** and **left ventricle**?",
    options: [
      { id: "a", ne: "ट्राइकस्पिड भल्भ (Tricuspid valve)", en: "Tricuspid valve" },
      { id: "b", ne: "पल्मोनरी सेमिलुनार भल्भ", en: "Pulmonary semilunar valve" },
      { id: "c", ne: "बाइकस्पिड / माइट्रल भल्भ (Bicuspid / Mitral valve)", en: "Bicuspid (Mitral) valve" },
      { id: "d", ne: "एओर्टिक भल्भ", en: "Aortic semilunar valve" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "ट्राइकस्पिड भल्भ मुटुको **दायाँ** अलिन्द र दायाँ निलय बीच हुन्छ।",
        en: "Tricuspid valve lies on the right side of the heart.",
      },
      d: { ne: "एओर्टिक भल्भ बायाँ निलय र महाधमनी (Aorta) बीच रहन्छ।", en: "Aortic valve exits into the aorta." },
    },
    explanation: {
      ne: "बायाँ भागमा दुई पल्ला भएको **बाइकस्पिड (Mitral)** भल्भ र दायाँ भागमा **ट्राइकस्पिड** भल्भ रहन्छन्।",
      en: "The two-flap **bicuspid (mitral)** valve prevents backflow into the left atrium during systole.",
    },
  },
  {
    nodeCode: "sci-05-life-process",
    title: "SEE Deep Sci 08: Hypertension Systolic/Diastolic Threshold",
    difficulty: 4,
    marks: 1,
    tags: ["see", "science", "physiology"],
    ne: "स्वस्थ वयस्क मानिसको सामान्य रक्तचाप (Normal Blood Pressure: Systolic / Diastolic) कति मानिन्छ ?",
    en: "What is the standard normal resting **blood pressure (Systolic / Diastolic)** of a healthy adult?",
    options: [
      { id: "a", ne: "$80 / 120\\text{ mmHg}$", en: "$80 / 120\\text{ mmHg}$" },
      { id: "b", ne: "$140 / 90\\text{ mmHg}$", en: "$140 / 90\\text{ mmHg}$" },
      { id: "c", ne: "$90 / 60\\text{ mmHg}$", en: "$90 / 60\\text{ mmHg}$" },
      { id: "d", ne: "$120 / 80\\text{ mmHg}$", en: "$120 / 80\\text{ mmHg}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "माथि सिस्टोलिक (ठूलो सङ्ख्या $120$) र तल डायस्टोलिक (सानो सङ्ख्या $80$) लेखिन्छ।",
        en: "Systolic (120) always precedes Diastolic (80).",
      },
      b: {
        ne: "$140 / 90\\text{ mmHg}$ वा माथि उच्च रक्तचाप (Hypertension) हो।",
        en: "140/90 mmHg or above indicates hypertension.",
      },
    },
    explanation: {
      ne: "निलय खुम्चँदाको **Systolic 120 mmHg** र फुक्दाको **Diastolic 80 mmHg** सामान्य रक्तचाप हो।",
      en: "Normal arterial blood pressure averages **120 / 80 mmHg** (measured by sphygmomanometer).",
    },
  },
  {
    nodeCode: "sci-08-pressure",
    title: "SEE Deep Sci 09: Archimedes Upthrust Weight Displaced Liquid",
    difficulty: 1,
    marks: 1,
    tags: ["see", "science", "upthrust"],
    ne: "कुनै वस्तुलाई तरलमा आंशिक वा पूर्ण रूपमा डुबाउँदा त्यसमा लाग्ने **ऊर्ध्वचाप (Upthrust)** केसँग बराबर हुन्छ ?",
    en: "According to **Archimedes' Principle**, the upward buoyant force (upthrust) on a submerged body equals:",
    options: [
      {
        id: "a",
        ne: "वस्तुले विस्थापित गरेको तरलको तौल (Weight of displaced fluid)",
        en: "The weight of the fluid displaced by the body",
      },
      { id: "b", ne: "वस्तुको कुल हावामा तौल", en: "Total weight of the object in air" },
      { id: "c", ne: "भाँडोको कुल पानीको तौल", en: "Total weight of liquid in the tank" },
      { id: "d", ne: "वायुमण्डलीय चाप", en: "Atmospheric air pressure" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "तैरने वस्तुमा पो ऊर्ध्वचाप वस्तुको तौल बराबर हुन्छ; सामान्य रूपमा यो विस्थापित तरलको तौल बराबर हुन्छ।",
        en: "Upthrust equals displaced fluid weight whether floating or sinking.",
      },
      c: {
        ne: "भाँडोमा जति पानी भए पनि विस्थापित आयतन बराबरको तौल मात्र ऊर्ध्वचाप दिन्छ।",
        en: "Only the displaced volume determines upthrust.",
      },
    },
    explanation: {
      ne: "आर्किमिडिजको सिद्धान्त: $U = V\\rho_{\\text{fluid}} g =$ विस्थापित तरलको तौल।",
      en: "Buoyant force $U = \\rho_{\\text{fluid}} V_{\\text{sub}} g$, equal to displaced fluid weight.",
    },
  },
  {
    nodeCode: "sci-08-pressure",
    title: "SEE Deep Sci 10: Salt Water Upthrust vs Fresh Water Egg Float",
    difficulty: 4,
    marks: 1,
    tags: ["see", "science", "density"],
    ne: "ताजा पानीमा डुब्ने अण्डा **नुनिलो पानी (Salty water)** मा किन तैरिन्छ ?",
    en: "Why does a fresh egg that sinks in tap water **float** in concentrated salt water?",
    options: [
      { id: "a", ne: "अण्डाको घनत्व एक्कासि घट्ने हुँदा", en: "The egg's density suddenly shrinks" },
      {
        id: "b",
        ne: "नुनिलो पानीको घनत्व बढी भई अण्डामा लाग्ने ऊर्ध्वचाप (Upthrust) बढ्नाले",
        en: "Higher density of salt water increases the buoyant upthrust above the egg's weight",
      },
      { id: "c", ne: "नुनले अण्डाको खोल पगाल्ने हुँदा", en: "Salt dissolves the eggshell" },
      { id: "d", ne: "गुरुत्व प्रवेग $g$ शून्य हुने हुँदा", en: "Gravity stops acting inside salt solution" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "अण्डाको घनत्व उही रहन्छ; वरिपरिको तरलको घनत्व पो बढेको हो।",
        en: "The solution's density increases, not the egg's.",
      },
      d: { ne: "गुरुत्वाकर्षण सधैँ तलतिर लागिरहन्छ।", en: "Gravity remains unchanged." },
    },
    explanation: {
      ne: "$U = V\\rho g$ मा नुनिलो पानीको घनत्व ($\\rho$) ताजा पानीभन्दा बढी भएकाले पर्याप्त ऊर्ध्वचाप उत्पन्न भई अण्डा तैरन्छ।",
      en: "Higher solution density raises $U = V\\rho g$ until upthrust matches the egg's weight.",
    },
  },
  {
    nodeCode: "sci-09-heat",
    title: "SEE Deep Sci 11: Anomalous Expansion of Water Between 0C and 4C",
    difficulty: 3,
    marks: 1,
    tags: ["see", "science", "heat"],
    ne: "पानीको **असङ्गत प्रसार (Anomalous Expansion)** अनुसार कुन तापक्रममा शुद्ध पानीको **घनत्व अधिकतम** र आयतन न्यूनतम हुन्छ ?",
    en: "Due to the **anomalous expansion of water**, water reaches its **maximum density** (and minimum volume) at:",
    options: [
      { id: "a", ne: "$0^\\circ\\text{C}$", en: "$0^\\circ\\text{C}$" },
      { id: "b", ne: "$100^\\circ\\text{C}$", en: "$100^\\circ\\text{C}$" },
      { id: "c", ne: "$4^\\circ\\text{C}$", en: "$4^\\circ\\text{C}$" },
      { id: "d", ne: "$-4^\\circ\\text{C}$", en: "$-4^\\circ\\text{C}$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$4^\\circ\\text{C}$ बाट $0^\\circ\\text{C}$ सम्म चिस्याउँदा पानी खुम्चिनुको साटो फैलिन्छ, त्यसैले $0^\\circ\\text{C}$ मा घनत्व कम हुन्छ।",
        en: "Water expands as it cools from 4°C to 0°C, lowering density at 0°C.",
      },
      b: { ne: "$100^\\circ\\text{C}$ उमलने तापक्रम हो।", en: "100°C is the boiling point." },
    },
    explanation: {
      ne: "हाइड्रोजन बन्धनको खुला संरचनाले गर्दा $0^\\circ\\text{C}$–$4^\\circ\\text{C}$ बीच तताउँदा पानी खुम्चिई **$4^\\circ\\text{C}$** मा अधिकतम घनत्व ($1000\\text{ kg/m}^3$) पाउँछ।",
      en: "Water contracts when warmed from $0^\\circ\\text{C}$ to $4^\\circ\\text{C}$, peaking in density at $4^\\circ\\text{C}$ (keeping lake bottoms above freezing).",
    },
  },
  {
    nodeCode: "sci-09-heat",
    title: "SEE Deep Sci 12: Calorimetry Heat Calculation Formula",
    difficulty: 5,
    marks: 1,
    tags: ["see", "science", "calorimetry"],
    ne: "$2\\text{ kg}$ पानीको तापक्रम $25^\\circ\\text{C}$ बाट $75^\\circ\\text{C}$ पुर्‍याउन कति किलो-जुल ($\\text{kJ}$) ताप शक्ति चाहिन्छ ? ($s = 4200\\text{ J/kg}\\cdot^\\circ\\text{C}$)",
    en: "How much heat energy (in **kJ**) is needed to warm $2\\text{ kg}$ of water from $25^\\circ\\text{C}$ to $75^\\circ\\text{C}$? ($s = 4200\\text{ J/kg}\\cdot^\\circ\\text{C}$)",
    options: [
      { id: "a", ne: "$210\\text{ kJ}$", en: "$210\\text{ kJ}$" },
      { id: "b", ne: "$840\\text{ kJ}$", en: "$840\\text{ kJ}$" },
      { id: "c", ne: "$42\\text{ kJ}$", en: "$42\\text{ kJ}$" },
      { id: "d", ne: "$420\\text{ kJ}$", en: "$420\\text{ kJ}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "पिण्ड $2\\text{ kg}$ ले गुणन गर्न नबिर्सनुहोस्: $\\Delta t = 50$ र $m=2$।",
        en: "Check mass factor m = 2 kg: 2 × 4200 × 50 = 420,000 J = 420 kJ.",
      },
      c: {
        ne: "जुलबाट किलो-जुलमा जाँदा १०,००० होइन १,००० ले भाग गर्नुपर्छ।",
        en: "1 kJ = 1000 J, so 420,000 J = 420 kJ.",
      },
    },
    explanation: {
      ne: "$Q = ms\\Delta t = 2 \\times 4200 \\times (75 - 25) = 2 \\times 4200 \\times 50 = 4,20,000\\text{ J} = 420\\text{ kJ}$।",
      en: "$Q = 2 \\times 4200 \\times 50 = 420,000\\text{ J} = 420\\text{ kJ}$.",
    },
  },
  {
    nodeCode: "sci-10-wave-light",
    title: "SEE Deep Sci 13: Lens Power Calculation Focal Length Sign",
    difficulty: 2,
    marks: 1,
    tags: ["see", "science", "optics"],
    ne: "एक चस्माको लेन्सको शक्ति (Power) **$-2.5\\text{ D}$** छ भने यसको केन्द्रीकरण दूरी (Focal length) र प्रकार के हो ?",
    en: "A corrective spectacle lens has power **$-2.5\\text{ D}$**. Find its focal length and lens type.",
    options: [
      {
        id: "a",
        ne: "$-40\\text{ cm}$, अवतल लेन्स (Concave — निकटदृष्टि दोष)",
        en: "$-40\\text{ cm}$, Concave lens (Myopia)",
      },
      { id: "b", ne: "$+40\\text{ cm}$, उत्तल लेन्स (Convex)", en: "$+40\\text{ cm}$, Convex lens" },
      { id: "c", ne: "$-25\\text{ cm}$, अवतल लेन्स", en: "$-25\\text{ cm}$, Concave lens" },
      { id: "d", ne: "$-0.4\\text{ cm}$, अवतल लेन्स", en: "$-0.4\\text{ cm}$, Concave lens" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "ऋणात्मक शक्ति (`-`) सधैँ अपसारी (Concave) लेन्सको हुन्छ।",
        en: "Negative power always denotes a diverging concave lens.",
      },
      d: {
        ne: "$1 / (-2.5) = -0.4\\text{ m} = -40\\text{ cm}$ हुन्छ, $-0.4\\text{ cm}$ होइन!",
        en: "f = -0.4 m equals -40 cm, not -0.4 cm.",
      },
    },
    explanation: {
      ne: "$f = \\frac{1}{P} = \\frac{1}{-2.5} = -0.4\\text{ m} = -40\\text{ cm}$ — ऋणात्मक चिन्हले निकटदृष्टि दोष (Myopia) सुधार गर्ने **Concave lens** जनाउँछ।",
      en: "$f = 1/(-2.5) = -0.4\\text{ m} = -40\\text{ cm}$ (diverging concave lens).",
    },
  },
  {
    nodeCode: "sci-10-wave-light",
    title: "SEE Deep Sci 14: Total Internal Reflection Critical Angle",
    difficulty: 3,
    marks: 1,
    tags: ["see", "science", "optics"],
    ne: "अप्टिकल फाइबर र हीराको चमकमा उपयोग हुने **पूर्ण आन्तरिक परावर्तन (Total Internal Reflection)** का लागि कुन शर्त आवश्यक छ ?",
    en: "Which pair of conditions is essential for **Total Internal Reflection (TIR)**?",
    options: [
      { id: "a", ne: "विरल माध्यमबाट सघन माध्यममा जानु र $i < C$", en: "Rarer to denser medium with $i < C$" },
      {
        id: "b",
        ne: "सघन माध्यमबाट विरल माध्यममा जानु र आपतन कोण $i > C$ (क्रान्तिक कोण)",
        en: "Denser to rarer medium with angle of incidence $i >$ critical angle $C$",
      },
      { id: "c", ne: "आपतन कोण $i = 0^\\circ$ हुनु", en: "Normal incidence $i = 0^\\circ$" },
      { id: "d", ne: "प्रिज्म र लेन्स दुवै जोड्नु", en: "Pairing a concave lens with air" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "विरलबाट सघनमा जाँदा प्रकाश लम्बतिर झुकन्छ र कहिल्यै TIR हुँदैन।",
        en: "Light travelling from rarer to denser bends toward the normal, never producing TIR.",
      },
      c: {
        ne: "$0^\\circ$ मा किरण सीधै आरपार जान्छ।",
        en: "At 0° rays transmit straight through without TIR.",
      },
    },
    explanation: {
      ne: "TIR हुन प्रकाश (१) **सघनबाट विरल माध्यम** मा प्रवेश गर्न खोजेको र (२) आपतन कोण **$i > C$** हुनैपर्छ।",
      en: "TIR requires (1) denser → rarer boundary and (2) incidence angle exceeding critical angle $C$.",
    },
  },
  {
    nodeCode: "sci-11-electricity-magnetism",
    title: "SEE Deep Sci 15: Household Parallel Wiring Advantage",
    difficulty: 1,
    marks: 1,
    tags: ["see", "science", "electricity"],
    ne: "घरको वायरिङमा सबै विद्युतीय उपकरणहरू **समानान्तर (Parallel)** क्रममा किन जोडिन्छन् ?",
    en: "Why are household appliances connected in **parallel** rather than in series?",
    options: [
      { id: "a", ne: "सबैमा एउटै धारा बगाउन", en: "To force equal current through every device" },
      { id: "b", ne: "कुल प्रतिरोध अधिकतम पार्न", en: "To maximize circuit resistance" },
      {
        id: "c",
        ne: "हरेक उपकरणले पूरा $220\\text{ V}$ पाउने र एउटा बिग्रँदा अरू नरोकिने",
        en: "Each device receives full $220\\text{ V}$ and operates independently with its own switch",
      },
      { id: "d", ne: "बिजुली बिल दोब्बर बनाउन", en: "To double total fuse rating" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "समान धारा त श्रेणी (Series) क्रममा बग्छ; घरका बल्ब र हिटरलाई फरक धारा चाहिन्छ।",
        en: "Equal current applies to series wiring.",
      },
      b: { ne: "समानान्तर जडानले जम्मा प्रतिरोध घटाउँछ।", en: "Parallel wiring decreases effective resistance." },
    },
    explanation: {
      ne: "समानान्तर जडानमा प्रत्येक कोठाको बत्ती/पंखामा पूरा $220\\text{ V}$ विभवान्तर रहन्छ र छुट्टाछुट्टै स्विचबाट चलाउन मिल्छ।",
      en: "Parallel branches receive full supply voltage ($220\\text{ V}$) independently.",
    },
  },
  {
    nodeCode: "sci-11-electricity-magnetism",
    title: "SEE Deep Sci 16: Electric Bill kWh Energy Consumption",
    difficulty: 4,
    marks: 1,
    tags: ["see", "science", "electricity"],
    ne: "$1,500\\text{ W}$ को एक विद्युतीय हिटर दैनिक **४ घण्टा** का दरले **३० दिन** चलाउँदा कति युनिट ($\text{kWh}$) बिजुली खपत हुन्छ ?",
    en: "A $1,500\\text{ W}$ electric heater runs **$4\\text{ hours/day}$** for **$30\\text{ days}$**. How many **kWh (units)** of electricity does it consume?",
    options: [
      { id: "a", ne: "$60\\text{ units}$", en: "$60\\text{ units}$" },
      { id: "b", ne: "$120\\text{ units}$", en: "$120\\text{ units}$" },
      { id: "c", ne: "$150\\text{ units}$", en: "$150\\text{ units}$" },
      { id: "d", ne: "$180\\text{ units}$", en: "$180\\text{ units}$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$60$ त $500\\text{ W}$ वा $10$ दिनको मात्र खपत हो।",
        en: "Check power in kW: 1.5 kW × 4 h × 30 d = 180 kWh.",
      },
      b: {
        ne: "$1.5 \\times 4 = 6\\text{ kWh/day}$; ३० दिनको $180$ हुन्छ।",
        en: "6 kWh/day × 30 days = 180 units.",
      },
    },
    explanation: {
      ne: "$P = 1.5\\text{ kW}$, जम्मा घण्टा $= 4 \\times 30 = 120\\text{ h} \\implies \\text{Units} = 1.5 \\times 120 = 180\\text{ kWh}$।",
      en: "$1.5\\text{ kW} \\times (4 \\times 30\\text{ h}) = 180\\text{ kWh}$.",
    },
  },
  {
    nodeCode: "sci-14-elements",
    title: "SEE Deep Sci 17: Valence Shell Electrons & Group Trend",
    difficulty: 2,
    marks: 1,
    tags: ["see", "science", "periodic-table"],
    ne: "एउटै **समूह (Group)** मा माथिबाट तल झर्दा धातुहरूको रासायनिक सक्रियता (Reactivity of metals) किन बढ्छ ?",
    en: "Why does the **reactivity of alkali/alkaline metals increase** down a group in the Modern Periodic Table?",
    options: [
      {
        id: "a",
        ne: "नयाँ शेल थपिँदा परमाणुको आकार बढ्छ र बाहिरी इलेक्ट्रोन सजिलै गुमाउन सकिन्छ",
        en: "Atomic radius increases down the group, making outer valence electrons easier to lose",
      },
      { id: "b", ne: "संयोजक इलेक्ट्रोन सङ्ख्या बढ्ने हुँदा", en: "Valence electron count doubles down a group" },
      {
        id: "c",
        ne: "न्युक्लियसको आकर्षण बल बलियो हुने हुँदा",
        en: "Nuclear pull becomes stronger on outer electrons",
      },
      { id: "d", ne: "परमाणु अधातुमा बदलिने हुँदा", en: "Metallic character turns non-metallic" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "एउटै समूहका सबै तत्वमा बाहिरी संयोजक इलेक्ट्रोन सङ्ख्या बराबर हुन्छ।",
        en: "Elements in the same group share identical valence electron count.",
      },
      c: {
        ne: "दूरी र स्क्रिनिङ बढ्दा न्युक्लियसको तान्ने बल कमजोर हुन्छ, बलियो होइन।",
        en: "Outer pull weakens as more electron shells are added.",
      },
    },
    explanation: {
      ne: "तल झर्दा अतिरिक्त शेल थपिनाले आयनीकरण ऊर्जा घट्छ र धातुले इलेक्ट्रोन छिटो त्यागी सक्रिय बन्छ।",
      en: "Larger atomic size reduces effective nuclear grip on the valence shell, letting metals donate electrons more readily.",
    },
  },
  {
    nodeCode: "sci-14-elements",
    title: "SEE Deep Sci 18: Halogen Period & Valence Electron Count",
    difficulty: 3,
    marks: 1,
    tags: ["see", "science", "periodic-table"],
    ne: "परमाणु सङ्ख्या $17$ भएको क्लोरिन ($\\text{Cl}$) तत्व आधुनिक आवर्त तालिकाको कुन पिरियड र समूह (Group) मा पर्छ ?",
    en: "Chlorine (atomic number $17$, configuration $2, 8, 7$) belongs to which Period and Group in the Modern Periodic Table?",
    options: [
      { id: "a", ne: "पिरियड २, समूह VIIA", en: "Period 2, Group VIIA (17)" },
      { id: "b", ne: "पिरियड ३, समूह VIIA (17 — हेलोजन)", en: "Period 3, Group VIIA (17 — Halogens)" },
      { id: "c", ne: "पिरियड ३, समूह IA", en: "Period 3, Group IA (1)" },
      { id: "d", ne: "पिरियड ४, समूह IIA", en: "Period 4, Group IIA (2)" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$2, 8, 7$ मा ३ वटा शेल ($K, L, M$) भएकाले पिरियड **३** हुन्छ, २ होइन।",
        en: "Three electron shells place Chlorine in Period 3.",
      },
      c: {
        ne: "बाहिरी शेलमा $7$ इलेक्ट्रोन भएकाले समूह VIIA/17 हुन्छ, IA होइन।",
        en: "7 valence electrons place it in Group 17 (VIIA).",
      },
    },
    explanation: {
      ne: "शेल सङ्ख्या = $3$ (पिरियड ३) र संयोजक इलेक्ट्रोन = $7$ (समूह VIIA / 17 हेलोजन)।",
      en: "3 shells $\\implies$ Period 3; 7 valence electrons $\\implies$ Group 17 (VIIA).",
    },
  },
  {
    nodeCode: "sci-15-chemical-reactions",
    title: "SEE Deep Sci 19: Double Displacement Neutralization Reaction",
    difficulty: 3,
    marks: 1,
    tags: ["see", "science", "reactions"],
    ne: "$\\text{NaOH} + \\text{HCl} \\to \\text{NaCl} + \\text{H}_2\\text{O}$ कुन प्रकारको रासायनिक प्रतिक्रिया हो ?",
    en: "Classify the reaction: $\\text{NaOH} + \\text{HCl} \\to \\text{NaCl} + \\text{H}_2\\text{O}$.",
    options: [
      { id: "a", ne: "संयोजन प्रतिक्रिया (Combination)", en: "Combination reaction" },
      { id: "b", ne: "विच्छेदन प्रतिक्रिया (Decomposition)", en: "Decomposition reaction" },
      {
        id: "c",
        ne: "तटस्थीकरण / दोहोरो विस्थापन (Neutralization / Acid-Base)",
        en: "Neutralization / Double Displacement",
      },
      { id: "d", ne: "एकल विस्थापन", en: "Single Displacement" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "संयोजनमा दुई पदार्थ मिलेर **एउटै** यौगिक बन्छ; यहाँ नुन र पानी दुई उत्पाद छन्।",
        en: "Combination merges reactants into one product.",
      },
      b: { ne: "विच्छेदनमा एउटै यौगिक टुक्रिन्छ।", en: "Decomposition splits one compound into simpler ones." },
    },
    explanation: {
      ne: "अम्ल ($\\text{HCl}$) र क्षार ($\\text{NaOH}$) बीच आयन साटासाट भई नुन र पानी बन्ने प्रतिक्रिया **Acid-Base Neutralization** हो।",
      en: "Acid + Base forming salt and water via ion exchange is a **Neutralization (double displacement)** reaction.",
    },
  },
  {
    nodeCode: "sci-15-chemical-reactions",
    title: "SEE Deep Sci 20: Role of MnO2 Positive Catalyst on KClO3",
    difficulty: 5,
    marks: 1,
    tags: ["see", "science", "catalysts"],
    ne: "$\\text{KClO}_3$ तताएर अक्सिजन ग्यास बनाउँदा थपिने **$\\text{MnO}_2$** ले प्रतिक्रियामा के भूमिका खेल्छ ?",
    en: "What role does manganese dioxide ($\\text{MnO}_2$) play when heating potassium chlorate ($\\text{KClO}_3$) to prepare oxygen?",
    options: [
      { id: "a", ne: "यो अक्सिजनको मुख्य स्रोत हो", en: "It supplies the oxygen atoms directly" },
      {
        id: "b",
        ne: "यसले प्रतिक्रियाको गति घटाउँछ (Negative catalyst)",
        en: "It acts as a negative catalyst slowing decomposition",
      },
      { id: "c", ne: "प्रतिक्रियामा आफैँ पूर्ण नष्ट हुन्छ", en: "It is chemically consumed into KMnO4" },
      {
        id: "d",
        ne: "सक्रियण ऊर्जा घटाएर प्रतिक्रिया छिटो बनाउने **सकारात्मक उत्प्रेरक (Positive catalyst)** हो",
        en: "It acts as a **positive catalyst** speeding up decomposition at lower temperature",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "अक्सिजन $\\text{KClO}_3$ बाट निस्कन्छ; $\\text{MnO}_2$ को तौल प्रतिक्रिया अन्त्यमा उही रहन्छ।",
        en: "MnO2 stays chemically unchanged; KClO3 provides oxygen.",
      },
      b: {
        ne: "ग्लिसरोल वा फस्फोरिक अम्ल जस्तो सुस्त पार्ने पदार्थ Negative catalyst हुन्; $\\text{MnO}_2$ ले गति बढाउँछ।",
        en: "MnO2 accelerates decomposition at ~250°C instead of >360°C.",
      },
    },
    explanation: {
      ne: "$2\\text{KClO}_3 \\xrightarrow{\\text{MnO}_2, \\Delta} 2\\text{KCl} + 3\\text{O}_2$ मा **$\\text{MnO}_2$** सकारात्मक उत्प्रेरक भई कम तापक्रममै छिटो ग्यास निकाल्छ।",
      en: "$\\text{MnO}_2$ lowers activation energy as a positive catalyst without being consumed.",
    },
  },
  {
    nodeCode: "sci-17-metals",
    title: "SEE Deep Sci 21: Principal Ore of Aluminium (Bauxite)",
    difficulty: 1,
    marks: 1,
    tags: ["see", "science", "metallurgy"],
    ne: "निम्नमध्ये एल्युमिनियम ($\\text{Al}$) धातुको प्रमुख धाउ (**Chief Ore**) कुन हो ?",
    en: "Which mineral is the principal ore of **Aluminium ($\\text{Al}$)**?",
    options: [
      {
        id: "a",
        ne: "बक्साइट (Bauxite — $\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O}$)",
        en: "Bauxite ($\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O}$)",
      },
      { id: "b", ne: "हेमाटाइट (Haematite)", en: "Haematite" },
      { id: "c", ne: "चाल्कोपाइराइट (Chalcopyrite)", en: "Chalcopyrite" },
      { id: "d", ne: "अर्जेन्टाइट (Argentite)", en: "Argentite" },
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "हेमाटाइट फलाम (Iron) को प्रमुख धाउ हो।", en: "Haematite (Fe2O3) is an ore of Iron." },
      c: { ne: "चाल्कोपाइराइट तामा (Copper) को धाउ हो।", en: "Chalcopyrite (CuFeS2) is a Copper ore." },
    },
    explanation: {
      ne: "**Bauxite** एल्युमिनियमको, Haematite फलामको, Chalcopyrite तामाको र Argentite चाँदीको मुख्य धाउ हुन्।",
      en: "**Bauxite** ($\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O}$) is the chief commercial ore of aluminium.",
    },
  },
  {
    nodeCode: "sci-17-metals",
    title: "SEE Deep Sci 22: Brass vs Bronze Alloy Composition",
    difficulty: 3,
    marks: 1,
    tags: ["see", "science", "alloys"],
    ne: "तामा ($\\text{Cu}$) र जस्ता ($\\text{Zn}$) मिसाएर बनाइने मिश्रधातु (Alloy) कुन हो ?",
    en: "Which useful alloy is composed primarily of **Copper ($\\text{Cu}$) and Zinc ($\\text{Zn}$)**?",
    options: [
      { id: "a", ne: "काँस (Bronze)", en: "Bronze" },
      { id: "b", ne: "पित्तल (Brass)", en: "Brass" },
      { id: "c", ne: "स्टेनलेस स्टिल", en: "Stainless Steel" },
      { id: "d", ne: "सोल्डर (Solder)", en: "Solder" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "काँस (Bronze) तामा ($\\text{Cu}$) र टिन ($\\text{Sn}$) बाट बन्छ।",
        en: "Bronze alloys Copper with Tin (Sn).",
      },
      d: { ne: "सोल्डर टिन ($\\text{Sn}$) र सिसा ($\\text{Pb}$) को मिश्रण हो।", en: "Solder is Tin + Lead." },
    },
    explanation: {
      ne: "**पित्तल (Brass) = Cu + Zn** र काँस (Bronze) = Cu + Sn।",
      en: "**Brass** = Copper + Zinc, whereas Bronze = Copper + Tin.",
    },
  },
  {
    nodeCode: "sci-18-hydrocarbons",
    title: "SEE Deep Sci 23: Alkene Unsaturated General Formula",
    difficulty: 3,
    marks: 1,
    tags: ["see", "science", "hydrocarbons"],
    ne: "कार्बन–कार्बन बीच कम्तीमा एक **द्विबन्ध ($C=C$)** रहने असंतृप्त हाइड्रोकार्बन (**अल्किन / Alkene**) को सामान्य सूत्र कुन हो ?",
    en: "What is the general molecular formula of the **Alkene** homologous series (containing one $C=C$ double bond)?",
    options: [
      { id: "a", ne: "$\\text{C}_n\\text{H}_{2n+2}$", en: "$\\text{C}_n\\text{H}_{2n+2}$" },
      { id: "b", ne: "$\\text{C}_n\\text{H}_{2n-2}$", en: "$\\text{C}_n\\text{H}_{2n-2}$" },
      { id: "c", ne: "$\\text{C}_n\\text{H}_{2n}$", en: "$\\text{C}_n\\text{H}_{2n}$" },
      {
        id: "d",
        ne: "$\\text{C}_n\\text{H}_{2n+1}\\text{OH}$",
        en: "$\\text{C}_n\\text{H}_{2n+1}\\text{OH}$",
      },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$\\text{C}_n\\text{H}_{2n+2}$ संतृप्त अल्केन (Alkane) को सूत्र हो।",
        en: "CnH2n+2 is the saturated Alkane formula.",
      },
      b: {
        ne: "$\\text{C}_n\\text{H}_{2n-2}$ त्रिबन्ध अल्काइन (Alkyne) को सूत्र हो।",
        en: "CnH2n-2 is the Alkyne formula.",
      },
    },
    explanation: {
      ne: "इथिन ($\\text{C}_2\\text{H}_4$), प्रोपिन ($\\text{C}_3\\text{H}_6$) जस्ता अल्किनहरूको सामान्य सूत्र **$\\text{C}_n\\text{H}_{2n}$** हो।",
      en: "Alkenes ($n \\ge 2$) follow **$\\text{C}_n\\text{H}_{2n}$**.",
    },
  },
  {
    nodeCode: "sci-18-hydrocarbons",
    title: "SEE Deep Sci 24: Trihydric Alcohol Glycerol Uses & Structure",
    difficulty: 4,
    marks: 1,
    tags: ["see", "science", "alcohols"],
    ne: "३ वटा हाइड्रोक्सिल ($-\\text{OH}$) समूह भएका तीन फरक कार्बन परमाणुसँग जोडिएको **ग्लिसेरोल (Glycerol)** को IUPAC नाम कुन हो ?",
    en: "What is the IUPAC name of **glycerol** ($\\text{CH}_2(\\text{OH})-\\text{CH}(\\text{OH})-\\text{CH}_2(\\text{OH})$), used as a skin humectant?",
    options: [
      { id: "a", ne: "प्रोपान-१-अल", en: "Propan-1-ol" },
      { id: "b", ne: "इथेन-१,२-डाइअल (ग्लाइकोल)", en: "Ethane-1,2-diol" },
      { id: "c", ne: "मिथानोल", en: "Methanol" },
      { id: "d", ne: "प्रोपेन-१,२,३-ट्राइअल (Propane-1,2,3-triol)", en: "Propane-1,2,3-triol" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "ग्लिसेरोलमा एउटा होइन ३ वटा $-\\text{OH}$ समूह हुन्छन्।",
        en: "Glycerol is a trihydric alcohol (three -OH groups).",
      },
      b: { ne: "इथेन-१,२-डाइअल २-कार्बन ग्लाइकोल हो।", en: "Ethane-1,2-diol is ethylene glycol." },
    },
    explanation: {
      ne: "३ कार्बन शृङ्खलामा क्रमशः १, २ र ३ कार्बनमा $-\\text{OH}$ समूह रहने भएकाले **Propane-1,2,3-triol** भनिन्छ।",
      en: "Three $-\\text{OH}$ groups on carbons 1, 2, and 3 of propane give **Propane-1,2,3-triol**.",
    },
  },
];

/** Publishes all 48 SEE Grade 10 Compulsory Maths & Science deep questions idempotently. */
export async function seedWave30SeeCoreDeepBank(
  content: ContentService,
  people: StaffPool,
  seeNodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedQuestionBank(content, people, seeNodes, WAVE30_SEE_CORE_DEEP_QUESTIONS, stats, existingTitles);
}

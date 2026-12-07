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
 * Wave 18 (Part A) — 6 NEB Class 11 topics (Accounting, Economics, Computer Security/ETA & Nepali Grammar).
 */
export const NEB11_WAVE18_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c11-acc-principles",
    code: "c11-acc-t7-trial-balance-suspense-account-errors",
    titleNe: "NEB कक्षा ११ लेखा: सन्तुलन परीक्षण (Trial Balance), Suspense Account र त्रुटि वर्गीकरण",
    titleEn: "NEB Class 11 Accounting: Trial Balance, Suspense Account & Error Types",
    prefix: "NEB 11 Accounting 7: Trial Balance & Suspense",
    lessonNe: [
      p(
        "**Trial Balance (सन्तुलन परीक्षण)** ले खातापाता (Ledger) का सबै डेबिट र क्रेडिट बाँकी रकमको गणितीय शुद्धता जाँच गर्छ। यदि डेबिट कुल र क्रेडिट कुल बराबर भएन भने अस्थायी रूपमा फरक रकमलाई **Suspense Account** मा राखी पछि **Rectification of Errors** मार्फत मिलान गरिन्छ!",
      ),
      table(
        ["त्रुटिको प्रकार", "उदाहरण", "के Trial Balance मिल्छ?"],
        [
          ["**1. Error of Omission (छुट त्रुटि)**", "पूरा लेनदेन Journal मै नलेख्नु", "मिल्छ (दुवै पक्ष छुटेकाले)"],
          [
            "**2. Error of Commission (लेखा त्रुटि)**",
            "रामको सट्टा श्यामको खातामा सही रकम Debit गर्नु",
            "मिल्छ (कुल रकम बराबर छ)",
          ],
          [
            "**3. Error of Principle (सैद्धान्तिक त्रुटि)**",
            "मेसिन किनेको (Capital) लाई Repairs (Revenue) मा राख्नु",
            "मिल्छ (तर नाफा गलत हुन्छ)",
          ],
          [
            "**4. Compensating Error (पूरक त्रुटि)**",
            "एक तर्फ Rs 500 बढी, अर्को खातामा Rs 500 कम",
            "मिल्छ (त्रुटि लुक्छ)",
          ],
          [
            "**5. One-sided Error (एकपक्षीय त्रुटि)**",
            "Sales Book को जोडमा Rs 1,000 कम लेख्नु",
            "**मिल्दैन** — Suspense Account चाहिन्छ",
          ],
        ],
      ),
      m(
        "\\text{Total Debit Balances} + \\text{Debit Diff in Suspense} = \\text{Total Credit Balances} + \\text{Credit Diff in Suspense}",
      ),
    ],
    lessonEn: [
      p(
        "A **Trial Balance** tests the arithmetical accuracy of double-entry ledger postings before preparing Final Accounts. While two-sided errors leave debit and credit totals equal, **one-sided errors** break agreement and require a temporary **Suspense Account** until investigated and rectified.",
      ),
      table(
        ["Error Category", "Mechanism & Example", "Affects Trial Balance?"],
        [
          [
            "**Complete Omission**",
            "Invoice neither journalized nor posted anywhere",
            "No — totals stay equal",
          ],
          [
            "**Error of Principle**",
            "Asset purchase debited to expense account (Capital vs Revenue)",
            "No — corrupts profit/balance sheet",
          ],
          [
            "**Error of Commission**",
            "Posted Rs 2,000 to Hari instead of Ram (correct side)",
            "No — totals stay equal",
          ],
          [
            "**Compensating Errors**",
            "Overcast Purchases Rs 400 & overcast Sales Rs 400",
            "No — opposite errors cancel out",
          ],
          [
            "**One-Sided Posting / Cast Error**",
            "Wrong side posting, transposition (Rs 540 vs 450), wrong cast",
            "**Yes** — opens Suspense Account",
          ],
        ],
      ),
      m("\\text{Trial Balance Total Rule: } \\sum \\text{Debit Balances} = \\sum \\text{Credit Balances}"),
    ],
    noteNe: [
      callout(
        "tip",
        "**NEB बोर्ड सर्टकट — कुन खातामा कुन Balance?**\nसबै **Assets + Expenses + Drawings + Debtors** जहिले पनि **Debit** हुन्छन्; अनि **Liabilities + Capital + Revenue + Creditors + Provisions/Reserves** जहिले पनि **Credit** हुन्छन्। यदि Credit कुल Rs 85,000 र Debit कुल Rs 82,500 छ भने फरक Rs 2,500 **Suspense Account (Debit)** मा राखिन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "note",
        "**Quick Normal-Balance Rule (DEAD CLIC):**\n**D**ebit = Expenses, Assets, Drawings; **C**redit = Liabilities, Income (Revenue), Capital. When Trial Balance shows Debit Rs 1,20,000 and Credit Rs 1,16,500, place Rs 3,500 on the **Credit side of Suspense Account** to balance temporarily.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** तलका खाता बाँकीहरू दिइएका छन्: Capital Rs 1,00,000, Cash Rs 35,000, Purchases Rs 65,000, Sales Rs 82,000, Furniture Rs 40,000, Creditors Rs 15,000, Rent Paid Rs 22,000, Salary Rs 31,000। Trial Balance र Suspense पत्ता लगाउनुहोस्।",
      ),
      step(
        1,
        "Debit खाता (Assets + Expenses) जोड्नुहोस्: Cash 35,000 + Purchases 65,000 + Furniture 40,000 + Rent 22,000 + Salary 31,000 = Rs 1,93,000।",
      ),
      step(
        2,
        "Credit खाता (Capital + Liabilities + Sales) जोड्नुहोस्: Capital 1,00,000 + Sales 82,000 + Creditors 15,000 = Rs 1,97,000।",
      ),
      step(
        3,
        "Debit कुल Rs 4,000 ले कम देखियो — तसर्थ **Suspense Account (Debit balance) = Rs 4,000** खडा गरी कुल Rs 1,97,000 बराबर गरिन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Prepare a Trial Balance and identify any Suspense Balance from: Capital Rs 1,00,000; Cash Rs 35,000; Purchases Rs 65,000; Sales Rs 82,000; Furniture Rs 40,000; Creditors Rs 15,000; Rent Rs 22,000; Salary Rs 31,000.",
      ),
      step(
        1,
        "Sum Debit balances (Assets + Expenses): Rs (35,000 + 65,000 + 40,000 + 22,000 + 31,000) = Rs 1,93,000.",
      ),
      step(
        2,
        "Sum Credit balances (Capital + Sales + Creditors): Rs (1,00,000 + 82,000 + 15,000) = Rs 1,97,000.",
      ),
      step(
        3,
        "Shortfall on the Debit side = Rs 1,97,000 - Rs 1,93,000 = Rs 4,000 -> Record **Suspense Account Dr = Rs 4,000** until the one-sided discrepancy is traced.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("कुन त्रुटिले Trial Balance को डेबिट र क्रेडिट कुल बराबर नहुने भई **Suspense Account** खोल्नु पर्ने बनाउँछ?")],
      en: [
        p(
          "Which of the following errors causes the Trial Balance totals to disagree, requiring a **Suspense Account**?",
        ),
      ],
      options: [
        opt(
          "A",
          "Sales Return Book को जोड Rs 1,500 ले कम लेखिनु (Under-casting)",
          "Under-casting the Sales Return Book total by Rs 1,500",
        ),
        opt(
          "B",
          "मेसिनरी मर्मत खर्चलाई मेसिनरी खातामा Debit गर्नु",
          "Debiting machinery repair expense to the Machinery account",
        ),
        opt(
          "C",
          "उधारो खरिदको पूरा बीजक Journal मै छुटाउनु",
          "Completely omitting a credit purchase invoice from the Journal",
        ),
        opt(
          "D",
          "रामको सट्टा श्यामको खातामा सही साइडमा उही रकम पोस्ट गर्नु",
          "Posting the right amount on the right side to Shyam instead of Ram",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "यो Error of Principle हो — डेबिट रकम सही भएकाले Trial Balance त मिल्छ।",
            en: "This is an Error of Principle — debit equals credit, so the Trial Balance still agrees.",
          },
          C: {
            ne: "Complete Omission मा न डेबिट चढ्छ न क्रेडिट, त्यसैले Trial Balance मिल्छ।",
            en: "Complete omission skips both debit and credit equally, leaving Trial Balance totals balanced.",
          },
          D: {
            ne: "Error of Commission ले गलत व्यक्ति देखाउँछ तर डेबिट-क्रेडिट बराबर राख्छ।",
            en: "An Error of Commission hits the wrong personal account on the correct side, so totals remain equal.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-acc-adjustments",
    code: "c11-acc-t8-government-accounting-nepal-agf-budget-sheet",
    titleNe: "NEB कक्षा ११ लेखा: नेपालको सरकारी लेखाप्रणाली (AGF फारम, Bank Cash Book र Budget Sheet)",
    titleEn:
      "NEB Class 11 Accounting: Nepal Government Accounting (AGF Forms, Budget Sheet & Bank Cash Book)",
    prefix: "NEB 11 Accounting 8: Nepal Govt Accounting",
    lessonNe: [
      p(
        "नेपालको सरकारी कार्यालयहरूमा प्रयुक्त **New Accounting System (नयाँ लेखा प्रणाली, २०१८)** अनुसार सबै खर्च बजेट शीर्षक र **महालेखापरीक्षक फारम (AGF — Auditor General Form)** को आधारमा **Cash Basis + Modified Double Entry** बाट राखिन्छ!",
      ),
      table(
        ["AGF फारम नं.", "नेपाली/अंग्रेजी नाम", "मुख्य उद्देश्य र लेखा नियम"],
        [
          [
            "**AGF No. 5 / 205**",
            "**Journal Voucher (गोश्वारा भौचर)**",
            "बजेट खर्च, पेश्की (Advance) र निकासाको प्रारम्भिक अभिलेख",
          ],
          [
            "**AGF No. 5 / म.ले.प. २०९**",
            "**Bank Cash Book (बैंक नगदी किताब)**",
            "कार्यालयको बैंक खाता (TSA), नगद, बजेट र पेश्कीको दोहोरो स्तम्भीय लेखा",
          ],
          [
            "**AGF No. 8 / म.ले.प. २१०**",
            "**Budget Sheet (बजेट सिट)**",
            "बजेट रकम, निकासा र शीर्षकगत खर्च तुलना (बाँकी बजेट नियन्त्रण)",
          ],
          [
            "**AGF No. 13**",
            "**Statement of Expenditure (खर्चको फाँटवारी)**",
            "महिनाको अन्त्यमा को.ले.नि.का. (DTCO) मा बुझाइने खर्च प्रतिवेदन",
          ],
        ],
      ),
      m(
        "\\text{Available Budget Balance} = \\text{Annual Budget Allocation} - \\text{Cumulative Budget Expenditure}",
      ),
    ],
    lessonEn: [
      p(
        "Nepal's **Government Accounting System (established BS 2018)** records public revenue and budgeted expenditure on a **cash basis** using standardized **AGF (Auditor General Forms)** supervised by the **Office of the Auditor General (OAG)** and **FCGO (Treasury Single Account — TSA)**.",
      ),
      table(
        ["Key Government Form", "Primary Function", "Double-Entry Treatment"],
        [
          [
            "**Journal Voucher (Goshwara Voucher)**",
            "First-entry document for every payment, advance, or release",
            "Dr Budget Expenditure / Advance; Cr Bank / Clearance",
          ],
          [
            "**Bank Cash Book (Multi-column)**",
            "Tracks Cash, Bank, Budget Expenditure, Advance & Misc simultaneously",
            "Eliminates separate Cash & Bank ledgers at office level",
          ],
          [
            "**Budget Sheet**",
            "Monitors Annual Appropriation vs Releases vs Expenditure by Sub-head",
            "Prevents unauthorized over-spending beyond parliamentary vote",
          ],
          [
            "**Statement of Expenditure (Phantwari)**",
            "Monthly expenditure return sent to DTCO (Ko.Le.Ni.Ka.)",
            "Basis for next-month fund replenishment under TSA",
          ],
        ],
      ),
      m(
        "\\text{Net Budget Remaining} = \\text{Approved Budget} - (\\text{Cleared Expenses} + \\text{Uncleared Advances})",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**पेश्की (Advance) को सरकारी नियम — विद्यार्थीले बारम्बार गल्ती गर्ने बुँदा!**\nकुनै कर्मचारीलाई यात्रा वा खरिदका लागि **Advance** दिँदा **Advance Account Debit** र **Nepal Rastra Bank (TSA) Credit** हुन्छ र यसलाई **Budget Expenditure** मानिन्छ; तर पछि बिल पेश गरी **Advance Clear** गर्दा यदि कम खर्च भई रकम फिर्ता आयो भने बाँकी बजेट पुनः उपलब्ध हुन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Clearance of Advance vs Real Expenditure:**\nIn Nepal government accounting, issuing an advance temporarily uses budget authority (`Dr Advance / Cr Bank`). When settled later with verified bills (`Dr Budget Expenditure / Cr Advance`), cash/bank is NOT credited again, and any unspent cash returned is debited back to Bank!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** सरकारी विद्यालयको मर्मत शीर्षक (22212) मा वार्षिक बजेट **Rs 4,00,000** स्वीकृत छ। माघमा **Rs 1,20,000** सोझै खर्च भयो र **Rs 50,000** पेश्की दिइयो। फागुनमा **Rs 42,000** को बिल र **Rs 8,000** फिर्ता भौचर जम्मा भयो। बाँकी बजेट निकाल्नुहोस्।",
      ),
      step(1, "माघमा कुल बजेट उपयोग = Rs 1,20,000 + Rs 50,000 = **Rs 1,70,000**।"),
      step(
        2,
        "फागुनमा **Rs 42,000** को बिल स्वीकृत भई **Rs 8,000** बैंकमा फिर्ता हुँदा कुल वास्तविक खर्च = Rs 1,20,000 + Rs 42,000 = **Rs 1,62,000**।",
      ),
      step(3, "बाँकी खर्च गर्न सकिने बजेट = Rs 4,00,000 - Rs 1,62,000 = **Rs 2,38,000**।"),
    ],
    exampleEn: [
      p(
        "**Problem:** Annual budget under Maintenance Head 22212 is **Rs 4,00,000**. In Magh, direct expense was **Rs 1,20,000** and staff advance was **Rs 50,000**. In Falgun, bills of **Rs 42,000** and bank refund of **Rs 8,000** were settled. Find remaining budget.",
      ),
      step(1, "Magh budget committed = Rs 1,20,000 + Rs 50,000 = **Rs 1,70,000**."),
      step(
        2,
        "Falgun settlement: net cumulative expense = Rs 1,20,000 + Rs 42,000 = **Rs 1,62,000** (Rs 8,000 returned to bank).",
      ),
      step(3, "Remaining available budget balance = Rs 4,00,000 - Rs 1,62,000 = **Rs 2,38,000**."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "कुनै सरकारी कार्यालयमा शैक्षिक सामग्री शीर्षकको वार्षिक बजेट **Rs 3,00,000** छ। हालसम्म **Rs 1,10,000** सोझै खर्च भयो र **Rs 30,000** पेश्की दिइएकोमा **Rs 25,000** को मात्र बिल फछ्र्यौट भई **Rs 5,000** बैंकमा फिर्ता जम्मा भयो। अब बाँकी बजेट रकम (Rs मा) कति छ?",
        ),
      ],
      en: [
        p(
          "A government office has an annual budget of **Rs 3,00,000** for Stationery. Direct expenditure so far is **Rs 1,10,000**, and out of **Rs 30,000** advance given, bills of **Rs 25,000** were cleared with **Rs 5,000** refunded to bank. What is the remaining available budget (in Rs)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 165000,
        tolerance: 0,
        unit: "Rs",
        explanation: {
          ne: [
            p("फछ्र्यौटपछिको कुल खर्च = सोझै खर्च Rs 1,10,000 + बिल स्वीकृत पेश्की Rs 25,000 = **Rs 1,35,000**।"),
            p(
              "बाँकी बजेट = Rs 3,00,000 - Rs 1,35,000 = **Rs 1,65,000**। (नोट: फिर्ता भएको Rs 5,000 फेरि खर्चमा जोडिँदैन!)",
            ),
          ],
          en: [
            p(
              "Total net expenditure after advance clearance = Direct expense Rs 1,10,000 + Cleared bills Rs 25,000 = **Rs 1,35,000**.",
            ),
            p(
              "Remaining budget balance = Rs 3,00,000 - Rs 1,35,000 = **Rs 1,65,000** (the Rs 5,000 bank refund restores available funds).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-eco-micro",
    code: "c11-eco-t7-price-elasticity-income-cross-elasticity",
    titleNe: "NEB कक्षा ११ अर्थशास्त्र: मागको मूल्य, आय र क्रस लोच (Elasticity of Demand & Numericals)",
    titleEn: "NEB Class 11 Economics: Price, Income & Cross Elasticity of Demand with Numericals",
    prefix: "NEB 11 Economics 7: Demand Elasticities",
    lessonNe: [
      p(
        "**Law of Demand** ले मूल्य बढ्दा माग घट्छ भन्ने दिशा (direction) मात्र बताउँछ; तर कति प्रतिशतले घट्छ भन्ने परिमाण **Elasticity of Demand** ले नाप्छ! NEB कक्षा ११ मा **Price ($E_p$), Income ($E_y$), र Cross ($E_{xy}$) Elasticity** को सूत्र र चिह्न (sign) अत्यन्त महत्त्वपूर्ण छन्।",
      ),
      m(
        "E_p = -\\frac{\\Delta Q}{\\Delta P} \\times \\frac{P}{Q}, \\qquad E_y = \\frac{\\Delta Q}{\\Delta Y} \\times \\frac{Y}{Q}, \\qquad E_{xy} = \\frac{\\Delta Q_x}{\\Delta P_y} \\times \\frac{P_y}{Q_x}",
      ),
      table(
        ["लोचको प्रकार र चिह्न/मान", "आर्थिक अर्थ", "नेपाली व्यवहारिक उदाहरण"],
        [
          [
            "$E_p > 1$ (Relatively Elastic)",
            "मूल्यभन्दा मागको प्रतिशत परिवर्तन बढी",
            "लक्जरी स्मार्टफोन, रेस्टुरेन्ट भोजन",
          ],
          [
            "$E_p < 1$ (Relatively Inelastic)",
            "मूल्य बदलिए पनि माग थोरै मात्र बदलिने",
            "नुन, इन्सुलिन/औषधि, दैनिक चामल",
          ],
          [
            "$E_y > 0$ vs $E_y < 0$",
            "$E_y > 0$: Normal Good; $E_y < 0$: **Inferior Good**",
            "आम्दानी बढ्दा मोटो चामल/कोदो घट्नु ($E_y < 0$)",
          ],
          [
            "$E_{xy} > 0$ vs $E_{xy} < 0$",
            "$E_{xy} > 0$: **Substitutes**; $E_{xy} < 0$: **Complements**",
            "चिया-कफी ($+ve$); पेट्रोल-मोटरसाइकल ($-ve$)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "While the **Law of Demand** gives only the inverse direction between price and quantity demanded, **Elasticity of Demand** measures the exact **percentage responsiveness** of quantity to changes in price ($E_p$), consumer income ($E_y$), or related goods' prices ($E_{xy}$).",
      ),
      m(
        "E_p = \\left|\\frac{\\Delta Q}{\\Delta P} \\cdot \\frac{P}{Q}\\right|, \\qquad E_y = \\frac{\\Delta Q}{\\Delta Y} \\cdot \\frac{Y}{Q}, \\qquad E_{xy} = \\frac{\\Delta Q_x}{\\Delta P_y} \\cdot \\frac{P_y}{Q_x}",
      ),
      table(
        ["Measure / Value", "Economic Classification", "Practical Example"],
        [
          [
            "$|E_p| > 1$ vs $|E_p| < 1$",
            "Elastic (luxury/close substitutes) vs Inelastic (necessities)",
            "Air travel ($>1$) vs cooking salt / medicine ($<1$)",
          ],
          [
            "$|E_p| = 0, 1, \\infty$",
            "Perfectly Inelastic (vertical) / Unitary (hyperbola) / Elastic (horizontal)",
            "Fixed dosage vaccine ($0$) vs constant spend ($1$)",
          ],
          [
            "$E_y > 0$ vs $E_y < 0$",
            "**Normal good** ($+ve$) vs **Inferior good** ($-ve$)",
            "Dairy & fruits ($+ve$) vs coarse grain ($-ve$)",
          ],
          [
            "$E_{xy} > 0$ vs $E_{xy} < 0$",
            "**Substitutes** ($+ve$) vs **Complements** ($-ve$)",
            "Tea & Coffee ($+ve$) vs Printer & Ink cartridges ($-ve$)",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**Total Outlay / Expenditure Method (कुल खर्च विधि):**\nमूल्य घट्दा कुल खर्च ($P \\times Q$) **बढ्छ** भने $E_p > 1$; कुल खर्च **समान** रहन्छ भने $E_p = 1$; अनि मूल्य घट्दा कुल खर्च **घट्छ** भने $E_p < 1$ हुन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "note",
        "**Percentage Base Formula Reminder:**\nPercentage change uses the **initial base** in NEB Class 11 numericals: $\\%\\Delta Q = \\frac{Q_2 - Q_1}{Q_1} \\times 100$ and $\\%\\Delta P = \\frac{P_2 - P_1}{P_1} \\times 100$.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** कुनै वस्तुको मूल्य Rs 50 बाट घटेर **Rs 40** हुँदा माग 100 एकाइबाट बढेर **130 एकाइ** पुग्यो। Price Elasticity गणना गर्नुहोस्।",
      ),
      step(1, "आधारभूत मान: $P = 50, \\Delta P = 40 - 50 = -10$; अनि $Q = 100, \\Delta Q = 130 - 100 = 30$।"),
      step(
        2,
        "सूत्रमा राख्दा: $E_p = -\\frac{30}{-10} \\times \\frac{50}{100} = 3 \\times 0.5 = \\mathbf{1.5}$।",
      ),
      step(
        3,
        "निष्कर्ष: चूँकि $E_p = 1.5 > 1$, माग **Relatively Elastic** छ (र कुल खर्च Rs 5,000 बाट बढेर Rs 5,200 पुग्यो)!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Price drops from $P_1 = \\text{Rs } 50$ to $P_2 = \\text{Rs } 40$, and quantity rises from $Q_1 = 100$ to $Q_2 = 130$ units. Calculate $E_p$.",
      ),
      step(1, "Compute changes: $\\Delta P = 40 - 50 = -10$ and $\\Delta Q = 130 - 100 = +30$."),
      step(
        2,
        "Apply formula: $E_p = -\\frac{\\Delta Q}{\\Delta P} \\times \\frac{P}{Q} = -\\left(\\frac{30}{-10}\\right) \\times \\frac{50}{100} = 3 \\times 0.5 = 1.5$.",
      ),
      step(
        3,
        "Since $E_p = 1.5 > 1$, demand is **relatively elastic** (consistent with Total Outlay rising from Rs 5,000 to Rs 5,200).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "कफीको मूल्य २०% ले बढ्दा चियाको माग ३०% ले बढ्यो भने चिया र कफी कस्ता वस्तु हुन् र **Cross Elasticity ($E_{xy}$)** कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "When the price of coffee rises by 20%, the quantity demanded of tea increases by 30%. What type of goods are tea and coffee, and what is the **Cross Elasticity ($E_{xy}$)**?",
        ),
      ],
      options: [
        opt("A", "Substitutes; $E_{xy} = +1.5$", "Substitutes; $E_{xy} = +1.5$"),
        opt("B", "Complements; $E_{xy} = -1.5$", "Complements; $E_{xy} = -1.5$"),
        opt("C", "Substitutes; $E_{xy} = +0.67$", "Substitutes; $E_{xy} = +0.67$"),
        opt("D", "Inferior goods; $E_{xy} = -0.67$", "Inferior goods; $E_{xy} = -0.67$"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "पूरक (Complements) मा एउटाको मूल्य बढ्दा अर्कोको माग घट्छ ($-ve$)।",
            en: "Complementary goods move inversely, yielding a negative cross elasticity.",
          },
          C: {
            ne: "यहाँ $20 / 30$ होइन, $\\%\\Delta Q_{\\text{tea}} / \\%\\Delta P_{\\text{coffee}} = 30 / 20$ गर्नुपर्छ।",
            en: "Formula puts quantity change on top: $30\\% / 20\\% = +1.5$, not $20\\% / 30\\%$.",
          },
          D: {
            ne: "Inferior good आय लोच ($E_y < 0$) सँग सम्बन्धित हुन्छ, क्रस मूल्य लोचसँग होइन।",
            en: "Inferiority relates to negative income elasticity ($E_y < 0$), not cross-price elasticity.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-eco-macro-nepal",
    code: "c11-eco-t8-nepal-agriculture-tourism-remittance-hydropower",
    titleNe: "NEB कक्षा ११ अर्थशास्त्र: नेपालको कृषि, पर्यटन, विप्रेषण (Remittance) र जलविद्युत् अर्थतन्त्र",
    titleEn: "NEB Class 11 Economics: Nepal's Agriculture, Tourism, Remittance & Hydropower Pillars",
    prefix: "NEB 11 Economics 8: Sectors of Nepal Economy",
    lessonNe: [
      p(
        "नेपालको अर्थतन्त्र कृषिमा आधारित हुँदै बिस्तारै **Service Sector (सेवा क्षेत्र)** तर्फ रूपान्तरण भइरहेको छ। परीक्षा र समसामयिक विश्लेषण दुवैका लागि कृषि, पर्यटन, जलविद्युत् र **विप्रेषण (Remittance)** का विशेषता, योगदान र मुख्य चुनौती जान्नु अति जरुरी छ।",
      ),
      table(
        ["अर्थतन्त्रको प्रमुख क्षेत्र", "मुख्य तथ्य र योगदान", "प्रमुख समस्या र समाधान"],
        [
          [
            "**1. कृषि (Agriculture)**",
            "लगभग ५०–६०% जनसंख्याको रोजगारी तर GDP मा करिब २४% मात्र योगदान (अल्प उत्पादकत्व)",
            "सिँचाइ, रासायनिक मल अभाव; यान्त्रिकीकरण र कृषि व्यवसायीकरण आवश्यक",
          ],
          [
            "**2. जलविद्युत् (Hydropower)**",
            "कुल सम्भाव्यता ~८३,००० MW (आर्थिक रूपले उपयुक्त ~४२,००० MW); स्वच्छ निर्यात सम्भावना",
            "प्रसारण लाइन, वर्षायाममा बढी र हिउँदमा घट्ने उत्पादन (Storage परियोजना चाहिने)",
          ],
          [
            "**3. पर्यटन (Tourism)**",
            "विदेशी मुद्रा आर्जन, ट्रेकिङ/पर्वतारोहण, पशुपतिनाथ/लुम्बिनी धार्मिक पर्यटन",
            "हवाई सुरक्षा, पूर्वाधार र गुणस्तरीय बसाइ अवधि (Length of stay) बढाउनुपर्ने",
          ],
          [
            "**4. विप्रेषण (Remittance)**",
            "GDP को करिब २२–२५% हाराहारी; विदेशी विनिमय सञ्चिति र गरिबी न्यूनीकरणको आधार",
            "उत्पादनशील पूँजी निर्माणको साटो आयातित उपभोग (Consumption) मा बढी खर्च",
          ],
        ],
      ),
      m(
        "\\text{Trade Balance} = X - M \\quad (\\text{Nepal faces persistent Trade Deficit because } M \\gg X)",
      ),
    ],
    lessonEn: [
      p(
        "Nepal's economy exhibits structural transition: **agriculture** still employs over half the workforce yet contributes roughly a quarter of GDP, while **remittances**, **hydropower expansion**, and **nature/cultural tourism** anchor foreign exchange and service growth.",
      ),
      table(
        ["Sector Pillar", "Core Reality in Nepal", "Bottlenecks & Policy Reforms"],
        [
          [
            "**Agriculture**",
            "Low productivity, monsoon dependence, fragmented landholdings",
            "Commercialization, cold storage, year-round irrigation, timely fertilizer",
          ],
          [
            "**Hydropower**",
            "~83,000 MW theoretical (~42,000 MW feasible); rising cross-border power trade",
            "Reservoir/storage projects, high-voltage transmission corridors",
          ],
          [
            "**Tourism**",
            "Everest/Annapurna trekking, Lumbini/Janakpur pilgrimage, hospitality jobs",
            "Road/air connectivity, diversification beyond seasonal peak months",
          ],
          [
            "**Foreign Employment & Remittance**",
            "Supports household education, health & BoP stability (~22–25% of GDP)",
            "Dutch-disease import surge; needs productive investment & skilled migration",
          ],
        ],
      ),
      m(
        "\\text{Labor Productivity in Agriculture} = \\frac{\\text{Agricultural GDP}}{\\text{Agricultural Workforce}}",
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**प्राकृतिक स्रोत वर्गीकरण र विकास योजना:**\nनेपालमा जलस्रोत **असीमित सम्भावना भएको नवीकरणीय स्रोत** हो भने वन क्षेत्र करिब ४५% भूभाग ढाक्ने **प्राकृतिक पूँजी** हो। विकास योजनामा **Remittance-to-Investment** र **Agro-processing** जोड्न नसक्दा व्यापार घाटा उच्च रहने गरेको छ।",
      ),
    ],
    noteEn: [
      callout(
        "note",
        "**High-Yield Board Distinction — Trade Deficit vs Current Account:**\nBecause Nepal's **merchandise imports ($M$)** far exceed **merchandise exports ($X$)**, the **Balance of Trade** is strongly negative; however, massive **remittance inflows (secondary income)** often cushion or offset the **Balance of Payments / Current Account**!",
      ),
    ],
    exampleNe: [
      p(
        "**विश्लेषणात्मक प्रश्न:** नेपालको अर्थतन्त्रमा विप्रेषण (Remittance) को दोहोरो प्रभाव (सकारात्मक र नकारात्मक) विश्लेषण गर्नुहोस्।",
      ),
      step(
        1,
        "**सकारात्मक प्रभाव:** परिवारको औसत आय वृद्धि, विद्यालय/स्वास्थ्य पहुँचमा सुधार र बैंकिङ प्रणालीमा तरलता एवं विदेशी विनिमय सञ्चिति सुदृढ।",
      ),
      step(
        2,
        "**जोखिम पक्ष:** युवा जनशक्ति पलायन हुँदा गाउँमा **खेतीयोग्य जमिन बाँझो** बस्नु र भित्रिएको पैसाले स्वदेशी उत्पादनभन्दा आयातित वस्तु किनिँदा **व्यापार घाटा** बढ्नु।",
      ),
      step(
        3,
        "**नीतिगत उपाय:** दक्ष जनशक्ति पठाउने (Skilled Migration) र विप्रेषण रकमलाई जलविद्युत्/उत्पादनशील सेयर तथा स्थानीय उद्योगमा लगानी गर्ने।",
      ),
    ],
    exampleEn: [
      p("**Analytical Task:** Evaluate the dual macroeconomic impact of remittance inflows in Nepal."),
      step(
        1,
        "**Positive channel:** Remittances reduce absolute household poverty, finance children's schooling/health, and shore up Nepal Rastra Bank's foreign exchange reserves.",
      ),
      step(
        2,
        "**Structural risk:** Rural youth out-migration leaves farmland fallow while remittance-fueled consumption pulls in imports, widening the merchandise trade deficit.",
      ),
      step(
        3,
        "**Policy fix:** Channel savings into infrastructure bonds, hydropower shares, and agro-industrial SMEs while upskilling departing workers.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "नेपालको व्यापार घाटा (Trade Deficit) अत्यधिक हुँदाहुँदै पनि धेरै वर्षहरूमा समग्र **Balance of Payments / Foreign Exchange Reserve** जोगिनुमा तलकामध्ये कुन कारकको भूमिका सबैभन्दा प्रमुख हुन्छ?",
        ),
      ],
      en: [
        p(
          "Despite Nepal's large merchandise **Trade Deficit**, which economic inflow plays the biggest role in cushioning Nepal's **Balance of Payments and Foreign Exchange Reserves**?",
        ),
      ],
      options: [
        opt(
          "A",
          "वैदेशिक रोजगारीबाट प्राप्त विप्रेषण (Remittance Inflows)",
          "Remittance inflows from foreign employment",
        ),
        opt(
          "B",
          "तेस्रो मुलुकमा हुने भारी औद्योगिक मेसिन निर्यात",
          "Heavy industrial machinery exports to third countries",
        ),
        opt("C", "कच्चा तेल र कोइलाको स्वदेशी निर्यात", "Domestic exports of crude petroleum and coal"),
        opt(
          "D",
          "सेयर बजारमा विदेशी सर्वसाधारणको प्रत्यक्ष लगानी",
          "Foreign retail equity inflows in the domestic stock exchange",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "नेपालको निर्यात मुख्यतः कृषि, गलैँचा, चिया, धागो र विद्युत् मा सीमित छ, भारी मेसिन होइन।",
            en: "Nepal imports heavy machinery rather than exporting it in large volumes.",
          },
          C: {
            ne: "पेट्रोलियम र कोइला नेपालको प्रमुख आयात (निर्यात होइन) हो।",
            en: "Petroleum products are Nepal's largest import bill, not an export revenue earner.",
          },
          D: {
            ne: "नेपालको NEPSE मा विदेशी खुद्रा लगानी सीमित छ।",
            en: "Foreign retail portfolio participation in NEPSE is minimal.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-comp-system-logic",
    code: "c11-comp-t8-cyber-security-digital-ethics-nepal-ita",
    titleNe: "NEB कक्षा ११ कम्प्युटर: साइबर सुरक्षा, Encryption, Digital Signature र नेपालको Cyber Law (ETA 2063)",
    titleEn:
      "NEB Class 11 Computer: Cyber Security, Encryption & Nepal Electronic Transactions Act (ETA 2063)",
    prefix: "NEB 11 Computer 8: Cyber Security & ETA Nepal",
    lessonNe: [
      p(
        "इन्टरनेट र डिजिटल भुक्तानीको युगमा डेटाको गोपनीयता, अखण्डता र उपलब्धता जोगाउन **CIA Triad (Confidentiality, Integrity, Availability)** र नेपालको **विद्युतीय कारोबार ऐन २०६३ (Electronic Transactions Act — ETA 2063)** जान्नु अनिवार्य छ।",
      ),
      table(
        ["अवधारणा / आक्रमण", "यो कसरी काम गर्छ?", "बच्ने सुरक्षा उपाय"],
        [
          [
            "**Phishing / Social Engineering**",
            "नक्कली बैंक/ईसेवा लिंक पठाई OTP र पासवर्ड चोर्नु",
            "URL डोमेन जाँच गर्ने, 2FA/MFA राख्ने, OTP कसैलाई नदिने",
          ],
          [
            "**Malware & Ransomware**",
            "हानीकारक कोडले फाइल Encrypt गरी फिरौती (Ransom) माग्नु",
            "Offline ३-२-१ Backup, Antivirus, OS Patch Update",
          ],
          [
            "**Symmetric vs Asymmetric Encryption**",
            "Symmetric मा एउटै Key; Asymmetric (RSA) मा Public + Private Key जोडी",
            "HTTPS / SSL-TLS ले डेटा ट्रान्जिटमा Encrypt गर्छ",
          ],
          [
            "**ETA 2063 (Nepal Cyber Law)**",
            "Digital Signature लाई कानुनी मान्यता र अनलाइन ठगी/ह्याकिङमा दण्ड",
            "कम्प्युटर स्रोत कोड दुरुपयोग वा अनधिकृत पहुँचमा जरिवाना र कैद",
          ],
        ],
      ),
      m(
        "\\text{Security Triad} = \\{\\text{Confidentiality},\\ \\text{Integrity},\\ \\text{Availability}\\}",
      ),
    ],
    lessonEn: [
      p(
        "Modern computer systems protect digital assets using the **CIA Triad**—**Confidentiality** (preventing unauthorized reading), **Integrity** (preventing tampering), and **Availability** (ensuring reliable uptime)—backed legally in Nepal by the **Electronic Transactions Act (ETA) 2063 (2008)**.",
      ),
      table(
        ["Security Mechanism / Law", "Core Concept", "Practical Application"],
        [
          [
            "**Symmetric vs Asymmetric Crypto**",
            "Shared secret key (AES) vs Public/Private keypair (RSA/ECC)",
            "Fast bulk data encryption vs secure key exchange & signing",
          ],
          [
            "**Digital Signature**",
            "Message hash signed with sender's **Private Key**",
            "Proves **Integrity** + **Authenticity** + **Non-repudiation**",
          ],
          [
            "**Hashing (SHA-256 / Argon2)**",
            "Fixed-length irreversible one-way digest",
            "Safe password storage & file integrity checksums",
          ],
          [
            "**ETA 2063 (Nepal)**",
            "Legal status for electronic records & digital signatures; cybercrime penalties",
            "Creates Controller of Certification & IT Tribunal",
          ],
        ],
      ),
      m(
        "\\text{Digital Signature Verification: } \\text{Verify}_{\\text{Public}}(H(M),\\ \\text{Sig}_{\\text{Private}}(H(M))) \\to \\text{Valid}",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**Encryption vs Hashing — बोर्ड परीक्षाको मनपर्ने प्रश्न!**\n**Encryption** दुईतर्फी (Reversible — Key ले Decrypt हुन्छ) हुन्छ भने **Hashing (SHA-256)** एकतर्फी (One-way) हुन्छ — त्यसैले डेटाबेसमा पासवर्ड सधैँ **Hashed (+ Salted)** रूपमा भण्डारण गरिन्छ, Plaintext वा Reversible रूप होइन!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Who signs vs who verifies a Digital Signature?**\nTo **encrypt a secret** for Ram, you lock it with Ram's **Public Key** (only Ram's Private Key opens it). To **digitally sign** a document from Sita, Sita signs with Sita's **Private Key** (anyone can verify with Sita's Public Key)!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** सीताले रामलाई अत्यन्त गोप्य कागजात (Document) पठाउनु छ र बाटोमा कसैले नहेरोस् अनि रामले 'यो पक्का सीताबाटै आएको हो' भनी प्रमाणित गरोस् भन्ने चाहना छ। कुन Key कसरी प्रयोग हुन्छ?",
      ),
      step(
        1,
        "**Confidentiality (गोपनीयता) का लागि:** सीताले **रामको Public Key** प्रयोग गरी फाइल Encrypt गर्छिन् -> बाटोमा कसैले खोल्न सक्दैन, केवल **रामको Private Key** ले मात्र Decrypt गर्छ।",
      ),
      step(
        2,
        "**Authentication (प्रमाणिकरण) का लागि:** सीताले कागजातको Hash मा **आफ्नै (सीताको) Private Key** ले **Digital Signature** लगाउँछिन् -> रामले **सीताको Public Key** बाट हस्ताक्षर जाँच गर्छ।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Sita wants to send Ram a confidential contract so only Ram can read it and Ram can verify Sita genuinely sent it.",
      ),
      step(
        1,
        "For **Confidentiality**, Sita encrypts the message using **Ram's Public Key** — only **Ram's Private Key** can decrypt it.",
      ),
      step(
        2,
        "For **Authentication**, Sita generates a **Digital Signature** using **Sita's Private Key** — Ram verifies it using **Sita's Public Key**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "कुनै व्यक्तिले पठाएको कागजातमा परिवर्तन नभएको (Integrity) र पठाउने व्यक्ति उनै हुन् (Non-repudiation) भनी प्रमाणित गर्न **Digital Signature** सिर्जना गर्दा कुन Key प्रयोग गरिन्छ?",
        ),
      ],
      en: [
        p(
          "To guarantee message integrity and non-repudiation, which key does a sender use to **create** a **Digital Signature**?",
        ),
      ],
      options: [
        opt("A", "पठाउने व्यक्तिको Private Key (Sender's Private Key)", "Sender's Private Key"),
        opt("B", "पठाउने व्यक्तिको Public Key (Sender's Public Key)", "Sender's Public Key"),
        opt("C", "प्राप्त गर्ने व्यक्तिको Public Key (Receiver's Public Key)", "Receiver's Public Key"),
        opt("D", "सबै इन्टरनेट प्रयोगकर्ताको साझा डिफल्ट पासवर्ड", "Shared default router password"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "पठाउने व्यक्तिको Public Key हस्ताक्षर *जाँच* (Verify) गर्न प्रयोग हुन्छ, सिर्जना गर्न होइन।",
            en: "The sender's Public Key is used by recipients to *verify* the signature, not create it.",
          },
          C: {
            ne: "Receiver's Public Key ले गोपनीयता (Confidentiality) दिन्छ, पठाउनेको पहिचान प्रमाणित गर्दैन।",
            en: "Receiver's Public Key provides confidentiality, not sender authentication.",
          },
          D: {
            ne: "डिफल्ट पासवर्डले असुरक्षा निम्त्याउँछ र Digital Signature मा प्रयोग हुँदैन।",
            en: "Shared default passwords have nothing to do with asymmetric digital signatures.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-nep-sahitya",
    code: "c11-nep-t6-karak-vibhakti-samas-vigraha-neb11",
    titleNe: "NEB कक्षा ११ नेपाली व्याकरण: कारक, विभक्ति र समास–विग्रहका नियम",
    titleEn: "NEB Class 11 Nepali Grammar: Karak, Vibhakti & Samas Vigraha Rules",
    prefix: "NEB 11 Nepali 6: Karak, Vibhakti & Samas",
    lessonNe: [
      p(
        "NEB कक्षा ११ नेपाली व्याकरणमा वाक्यभित्र नाम वा सर्वनामको क्रियासँगको सम्बन्ध देखाउने **कारक (Karak) र विभक्ति (Vibhakti)** तथा शब्द निर्माणमा दुई वा बढी पद मिलेर बन्ने **समास (Samas)** बाट नियमित वस्तुनिष्ठ तथा प्रयोगमूलक प्रश्न सोधिन्छन्।",
      ),
      table(
        ["कारक", "विभक्ति चिह्न / पहिचान", "सटीक उदाहरण (नेपाली वाक्य)"],
        [
          ["**१. कर्ता कारक**", "ले (सकर्मक भूतकालमा), शून्य (∅)", "**रामले** पुस्तक पढ्यो। / **भाइ** हाँस्यो।"],
          ["**२. कर्म कारक**", "लाई, शून्य (निर्जीव वस्तुमा प्रायः शून्य)", "शिक्षकले **विद्यार्थीलाई** पढाउनुभयो।"],
          ["**३. करण कारक**", "ले, बाट, द्वारा (साधन/माध्यम बुझाउने)", "ऊ **कलमले** चिठी लेख्छ। / **बसबाट** आयो।"],
          ["**४. सम्प्रदान कारक**", "लाई, निम्ति, निमित्त (दिनु/उपकार भाव)", "धनीले **गरिबलाई** कम्बल दियो।"],
          ["**५. अपादान कारक**", "बाट, देखि (छुट्टिने/अलग्गिने भाव)", "**रूखबाट** पात झर्‍यो। / **काठमाडौँदेखि** गयो।"],
          [
            "**६. अधिकरण कारक**",
            "मा, माथि, भित्र (स्थान वा समय आधार)",
            "किताब **टेबुलमा** छ। / परीक्षा **फागुनमा** हुन्छ।",
          ],
        ],
      ),
      table(
        ["समासका प्रमुख भेद", "लक्षण (पहिचान)", "समस्त शब्द -> विग्रह"],
        [
          [
            "**तत्पुरुष समास**",
            "पछिल्लो पद प्रधान, बीचमा विभक्ति लोप",
            "**राजपुत्र** = राजाको पुत्र / **देशभक्त** = देशको भक्त",
          ],
          [
            "**द्वन्द्व समास**",
            "दुवै पद प्रधान (`र / वा / अनि` लोप)",
            "**मातापिता** = माता र पिता / **दिनरात** = दिन र रात",
          ],
          [
            "**द्विगु समास**",
            "पहिलो पद सङ्ख्यावाचक (समूह अर्थ)",
            "**चौबाटो** = चार बाटाको समूह / **त्रिभुवन** = तीन भुवन",
          ],
          [
            "**कर्मधारय समास**",
            "विशेषण–विशेष्य वा उपमान–उपमेय सम्बन्ध",
            "**नीलकमल** = नीलो कमल / **महापुरुष** = महान् पुरुष",
          ],
          ["**बहुव्रीहि समास**", "दुवै पद गौण भई तेस्रो विशेष अर्थ", "**वीणापाणि** = वीणा छ हातमा जसको (सरस्वती)"],
        ],
      ),
    ],
    lessonEn: [
      p(
        "In NEB Class 11 Compulsory Nepali grammar, **Karak & Vibhakti** classify the syntactic relation between nouns/pronouns and the verb, while **Samas (compound formation) and Vigraha (expansion)** combine words cleanly with omitted postpositions or conjunctions.",
      ),
      table(
        ["Karak (Case Role)", "Typical Vibhakti Markers", "Example & Key Test"],
        [
          [
            "**Karta (Agent)**",
            "`-ले` (mostly transitive past), or zero (`∅`)",
            "`बहिनीले गीत गाइन्` / `बच्चा सुत्यो`",
          ],
          ["**Karma (Direct Object)**", "`-लाई` or zero (`∅`)", "`आमाले भाइलाई बोलाउनुभयो`"],
          ["**Karana (Instrument)**", "`-ले`, `-बाट`, `-द्वारा` (tool/means)", "`कलमले लेख्छ` (pen = instrument)"],
          [
            "**Sampradan (Recipient)**",
            "`-लाई`, `-निम्ति` (giving/beneficiary)",
            "`रोगीलाई औषधि दियो` (giving action)",
          ],
          [
            "**Apadan (Separation)**",
            "`-बाट`, `-देखि` (detachment/fear/comparison)",
            "`हिमालबाट नदी बग्छ` (separates/originates)",
          ],
          ["**Adhikaran (Locative)**", "`-मा`, `-माथि`, `-भित्र` (place/time base)", "`पुस्तक झोलामा छ`"],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**करण vs अपादान र कर्म vs सम्प्रदान — झुक्किने ठूला बुँदा!**\nदुवैमा `बाट` आउन सक्छ: **'हँसियाबाट घाँस काट्यो'** मा हँसिया काम गर्ने **साधन** भएकाले **करण कारक** हो, तर **'रूखबाट फल झर्‍यो'** मा अलग हुने भाव भएकाले **अपादान कारक** हो! त्यस्तै स्थायी दान भाव (`गरिबलाई दान दियो`) मा **सम्प्रदान कारक** हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Quick Distinction — Karmadharaya vs Bahuvrihi Samas:**\nTake **'पीताम्बर'**: if expanded as *'पहेँलो वस्त्र'* (describing the yellow cloth itself), it is **Karmadharaya**; if expanded as *'पहेँलो छ वस्त्र जसको (श्रीकृष्ण)'* referring to a third person, it becomes **Bahuvrihi Samas**!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** *'किसानले कुटोबाट खेत खनेर हिमालबाट बगेको पानी कुलोमा ल्यायो।'* यस वाक्यमा कारक र समास पहिचान गर्नुहोस्।",
      ),
      step(1, "**किसानले** = कर्ता कारक (`ले` सक्रिय कर्ता); **कुटोबाट** = **करण कारक** (खन्ने साधन/हतियार)।"),
      step(
        2,
        "**हिमालबाट** = **अपादान कारक** (पानी हिमालबाट छुट्टिएर/निस्केर बगेको); **कुलोमा** = **अधिकरण कारक** (स्थान आधार)।",
      ),
      step(
        3,
        "समास विग्रह: **पञ्चामृत** -> पाँच अमृतको समूह (**द्विगु समास**); **चन्द्रमुखी** -> चन्द्रमा जस्तो मुख भएकी (**कर्मधारय/बहुव्रीहि** सन्दर्भअनुसार)।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Analyze the cases in *'Kisan-le kuto-bata khet khanera Himal-bata bageko pani kulo-ma lyayo.'* and classify Samas.",
      ),
      step(
        1,
        "**Kisan-le** -> Karta Karak (agent); **kuto-bata** -> **Karana Karak** (spade used as a digging instrument).",
      ),
      step(
        2,
        "**Himal-bata** -> **Apadan Karak** (origin/separation of flowing water); **kulo-ma** -> **Adhikaran Karak** (canal location).",
      ),
      step(
        3,
        "Samas breakdown: **Panchamrit** ('group of five nectars' -> **Dvigu**); **Matapita** ('mother and father' -> **Dvandva**).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("*'बिरालोदेखि मुसो डरायो'* र *'रूखबाट पात खस्यो'* यी दुवै वाक्यमा रेखांकित शब्दहरूमा कुन कारक रहेको छ?")],
      en: [
        p(
          "In the Nepali sentences *'बिरालोदेखि मुसो डरायो'* (The mouse feared the cat) and *'रूखबाट पात खस्यो'* (A leaf fell from the tree), which **Karak** applies to both underlined nouns?",
        ),
      ],
      options: [
        opt(
          "A",
          "अपादान कारक (Apadan Karak — डर, तुलना र अलग हुने भाव)",
          "Apadan Karak (separation, origin, or fear)",
        ),
        opt("B", "करण कारक (Karana Karak — साधन/माध्यम)", "Karana Karak (instrument or tool)"),
        opt("C", "सम्प्रदान कारक (Sampradan Karak — दान/उपकार)", "Sampradan Karak (giving or beneficiary)"),
        opt("D", "अधिकरण कारक (Adhikaran Karak — आधार/स्थान)", "Adhikaran Karak (location or time base)"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "यहाँ बिरालो वा रूख काम गर्ने साधन होइनन्; डर र अलग्गिने भाव छ।",
            en: "Neither the cat nor the tree serves as a tool/instrument here.",
          },
          C: {
            ne: "सम्प्रदान कारक दिने र उपकार गर्ने सन्दर्भमा (`लाई/निम्ति`) लाग्छ।",
            en: "Sampradan denotes receiving a gift or benefit, not fear or separation.",
          },
          D: {
            ne: "अधिकरण कारक `मा/माथि/भित्र` विभक्ति सहित स्थान वा समय आधारमा लाग्छ।",
            en: "Adhikaran uses `-मा` to denote static location or time.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 18 (Part B) — 6 NEB Class 12 topics (Accountancy NFRS/Costing, Economics Factor/Macro, English/Nepali Board).
 */
export const NEB12_WAVE18_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c12-acc-company",
    code: "c12-acc-t7-nfrs-income-statement-balance-sheet-worksheet",
    titleNe: "NEB कक्षा १२ लेखा: NFRS आधारित नाफा–नोक्सान विवरण, वासलात (SOFP) र Worksheet समायोजन",
    titleEn: "NEB Class 12 Accounting: NFRS Income Statement, Statement of Financial Position & Worksheet",
    prefix: "NEB 12 Accounting 7: NFRS Statements & Worksheet",
    lessonNe: [
      p(
        "NEB कक्षा १२ लेखाशास्त्रमा कम्पनीको अन्तिम खाता अब परम्परागत T-shape सट्टा **NFRS (Nepal Financial Reporting Standards)** आधारित **Multi-Step Statement of Profit or Loss** र **Statement of Financial Position (SOFP)** ढाँचामा र **१०/१२-स्तम्भीय Worksheet** मार्फत तयार गरिन्छ!",
      ),
      table(
        ["NFRS Statement खण्ड", "समावेश मुख्य शीर्षकहरू", "मुख्य वर्षान्त समायोजन (Adjustments)"],
        [
          [
            "**1. Revenue & Gross Profit**",
            "Sales Revenue (-) Cost of Goods Sold (Opening + Purchases - Closing)",
            "Closing Stock ले Cost of Goods Sold घटाउँछ र Current Asset मा चढ्छ",
          ],
          [
            "**2. Operating & Admin Expenses**",
            "Salaries, Rent, Depreciation, Bad Debts / Provision",
            "Prepaid घट्छ; Outstanding थपिन्छ र Current Liability बन्छ",
          ],
          [
            "**3. Finance Cost & Tax**",
            "Interest on Debentures/Loan अनि Income Tax Provision",
            "Net Profit Before Tax बाट Tax घटाएपछि **Profit After Tax**",
          ],
          [
            "**4. Statement of Financial Position**",
            "Non-Current Assets + Current Assets = Equity & Reserves + Liabilities",
            "Proposed Dividend / Transfer to Reserve retained earnings बाट घट्छ",
          ],
        ],
      ),
      m(
        "\\text{Gross Profit} = \\text{Net Sales} - (\\text{Opening Stock} + \\text{Net Purchases} + \\text{Direct Exp.} - \\text{Closing Stock})",
      ),
    ],
    lessonEn: [
      p(
        "NEB Grade 12 Company Financial Statements follow **NFRS Multi-Step vertical reporting**: **Statement of Profit or Loss** (Sales -> COGS -> Gross Profit -> Operating Expenses -> Finance Costs -> Tax -> Net Profit) and **Statement of Financial Position (SOFP)**, often organized via an **Accounting Worksheet**.",
      ),
      table(
        ["Year-End Adjustment Item", "Effect in Income Statement (P/L)", "Effect in Balance Sheet (SOFP)"],
        [
          [
            "**Closing Inventory** (outside TB)",
            "Deducted inside Cost of Goods Sold (reduces COGS)",
            "Current Asset",
          ],
          ["**Outstanding Expense**", "Added to respective expense head", "Current Liability"],
          ["**Prepaid / Unexpired Expense**", "Deducted from respective expense head", "Current Asset"],
          [
            "**Depreciation on PPE**",
            "Operating / Admin Expense",
            "Deducted from Gross PPE (Carrying Value)",
          ],
          [
            "**New Provision for Bad Debts**",
            "Added to Selling/Admin Expenses (net change)",
            "Deducted from Trade Receivables (Debtors)",
          ],
        ],
      ),
      m("\\text{Carrying Amount of PPE} = \\text{Historical Cost} - \\text{Accumulated Depreciation}"),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**Trial Balance भित्र vs Adjustment (बाहिर) — दोहोरो नियम नबिर्सनुहोस्!**\nयदि कुनै समायोजन (जस्तै **Outstanding Salary** वा **Prepaid Insurance**) **Trial Balance भित्रै** दिइएको छ भने **एक ठाउँमा मात्र (SOFP मा)** चढ्छ; तर Trial Balance **बाहिर Adjustment** मा छ भने सधैँ **दुई ठाउँमा (Income Statement र SOFP)** देखाउनै पर्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Provision for Doubtful Debts Change Formula:**\nIf Trial Balance already carries an Old Provision of Rs 4,000, and year-end adjustment requires 5% on Rs 1,00,000 Debtors (New Provision = Rs 5,000), charge only **Net Expense = New (5,000) - Old (4,000) = Rs 1,000** in Profit or Loss, while deducting full **Rs 5,000** from Debtors in SOFP!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** Net Sales = Rs 9,50,000; Opening Stock = Rs 80,000; Purchases = Rs 5,20,000; Closing Stock = Rs 1,10,000; Admin & Selling Expenses = Rs 1,60,000; Debenture Interest = Rs 20,000; Corporate Tax = 25%। Gross Profit र Profit After Tax निकाल्नुहोस्।",
      ),
      step(1, "**Cost of Goods Sold (COGS)** = 80,000 + 5,20,000 - 1,10,000 = **Rs 4,90,000**।"),
      step(2, "**Gross Profit** = 9,50,000 - 4,90,000 = **Rs 4,60,000**।"),
      step(
        3,
        "**Profit Before Tax (PBT)** = 4,60,000 - 1,60,000 - 20,000 = **Rs 2,80,000** -> Tax (25% of 2,80,000) = Rs 70,000 -> **Profit After Tax = Rs 2,10,000**।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Sales Rs 9,50,000; Opening Stock Rs 80,000; Purchases Rs 5,20,000; Closing Stock Rs 1,10,000; Operating Expenses Rs 1,60,000; Interest Rs 20,000; Tax rate = 25%. Find Gross Profit and Profit After Tax.",
      ),
      step(1, "Compute **COGS** = Rs (80,000 + 5,20,000 - 1,10,000) = **Rs 4,90,000**."),
      step(2, "Compute **Gross Profit** = Rs 9,50,000 - Rs 4,90,000 = **Rs 4,60,000**."),
      step(
        3,
        "Compute **PBT** = 4,60,000 - 1,60,000 (OpEx) - 20,000 (Finance Cost) = **Rs 2,80,000** -> Tax = 25% of 2,80,000 = Rs 70,000 -> **Profit After Tax = Rs 2,10,000**.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "कुनै कम्पनीको Gross Profit **Rs 3,80,000**, Operating Expenses **Rs 1,20,000**, Loan Interest **Rs 20,000**, र Profit Before Tax को **25%** Income Tax छ। करपछिको खुद नाफा (**Profit After Tax**, Rs मा) कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "A company reports Gross Profit of **Rs 3,80,000**, Operating Expenses of **Rs 1,20,000**, Finance Cost (Interest) of **Rs 20,000**, and Income Tax at **25%** on Profit Before Tax. What is the **Profit After Tax** (in Rs)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 180000,
        tolerance: 0,
        unit: "Rs",
        explanation: {
          ne: [
            p("Profit Before Tax (PBT) = 3,80,000 - 1,20,000 - 20,000 = **Rs 2,40,000**।"),
            p("Tax (25%) = Rs 60,000 -> **Profit After Tax** = 2,40,000 - 60,000 = **Rs 1,80,000**।"),
          ],
          en: [
            p("Profit Before Tax = 3,80,000 - 1,20,000 - 20,000 = **Rs 2,40,000**."),
            p("Tax = 0.25 * 2,40,000 = Rs 60,000 -> **Profit After Tax = Rs 1,80,000**."),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-acc-cost",
    code: "c12-acc-t8-cost-reconciliation-statement-labour-remuneration",
    titleNe: "NEB कक्षा १२ लेखा: Cost Reconciliation Statement र श्रम ज्याला प्रणाली (Piece Rate / Time)",
    titleEn: "NEB Class 12 Accounting: Cost Reconciliation Statement & Labour Wage Systems",
    prefix: "NEB 12 Accounting 8: Cost Reconciliation & Wages",
    lessonNe: [
      p(
        "**Cost Accounting** र **Financial Accounting** का पुस्तकहरू छुट्टाछुट्टै राख्दा दुवैले देखाउने नाफा फरक आउन सक्छ। त्यो फरक पत्ता लगाई मिलाउने विवरणलाई **Cost Reconciliation Statement** भनिन्छ! साथै NEB कक्षा १२ मा **Time Rate vs Piece Rate** श्रम पारिश्रमिक प्रणालीको हिसाब पनि सोधिन्छ।",
      ),
      m(
        "\\text{Time Wage} = T \\times R, \\qquad \\text{Piece Wage} = N \\times r, \\qquad \\text{Halsey Earnings} = (T \\times R) + 50\\% (S - T) R",
      ),
      table(
        ["Cost Profit बाट सुरु गर्दा फरक पर्ने बुँदा", "Cost vs Financial असर", "Reconciliation समायोजन"],
        [
          [
            "**1. Overheads over-absorbed in Cost Accounts**",
            "Cost मा खर्च बढी काटिएकाले Cost Profit कम छ",
            "**Add (+)** गर्नुहोस्",
          ],
          [
            "**2. Overheads under-absorbed in Cost Accounts**",
            "Cost मा खर्च कम काटिएकाले Cost Profit बढी छ",
            "**Less (-)** गर्नुहोस्",
          ],
          [
            "**3. Pure Financial Expenses** (Income Tax, Interest paid, Loss on asset sale)",
            "Financial मा मात्र घटाइएको तर Cost मा नघटाइएको",
            "**Less (-)** गर्नुहोस्",
          ],
          [
            "**4. Pure Financial Incomes** (Dividend received, Rent received, Bank interest)",
            "Financial मा मात्र जोडिएको नाफा",
            "**Add (+)** गर्नुहोस्",
          ],
          [
            "**5. Opening Stock higher in Cost / Closing Stock lower in Cost**",
            "Cost मा नाफा कम देखियो",
            "**Add (+)** गर्नुहोस्",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "When firms maintain non-integrated Cost and Financial ledgers, reported profits differ due to overhead absorption differences, inventory valuation bases, and purely financial items (like dividends or income tax). A **Cost Reconciliation Statement** bridges the two profits. NEB Grade 12 also tests **Time Rate, Piece Rate, and Halsey Incentive Wage** calculations.",
      ),
      m(
        "\\text{Time Wages} = T \\cdot R, \\qquad \\text{Piece Wages} = \\text{Units} \\cdot r, \\qquad \\text{Halsey Total} = T \\cdot R + \\frac{1}{2}(S - T)\\cdot R",
      ),
      table(
        [
          "Starting Point: Profit as per Cost Accounts",
          "Why Profits Differ",
          "Sign to reach Financial Profit",
        ],
        [
          [
            "**Over-absorbed factory/office overhead**",
            "Cost deducted more expense than actual financial overhead",
            "**Add (+)**",
          ],
          [
            "**Under-absorbed overhead in Costing**",
            "Cost deducted less expense than financial accounts",
            "**Less (-)**",
          ],
          [
            "**Pure Financial Expenses** (Income Tax, Goodwill written off, Fines)",
            "Charged only in Financial P/L, omitted in Cost Sheet",
            "**Less (-)**",
          ],
          [
            "**Pure Financial Income** (Interest/Dividend received, Rent earned)",
            "Credited only in Financial P/L",
            "**Add (+)**",
          ],
          [
            "**Closing Stock over-valued in Financial Accounts**",
            "Higher closing stock raises Financial Profit",
            "**Add (+)**",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**कुनै रटान नचाहिने ३-सेकेन्ड नियम:**\nआफूलाई **Cost Account Profit** मा उभिएर सोच्नुहोस् र पुग्नु पर्ने गन्तव्य **Financial Profit** हो: यदि Financial Profit सो कारणले **बढी** छ भने **Add (+)**, अनि यदि Financial Profit **कम** छ भने **Less (-)** गर्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "note",
        "**Universal Target-Side Rule:**\nNever memorize opposite tables! Starting from **Profit as per Cost Accounts** -> ask: *Does this item make Financial Profit higher or lower than Cost Profit?* If Financial Profit is **higher**, **Add**; if **lower**, **Less**!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** Net Profit as per Cost Accounts = **Rs 1,20,000**; Works Overhead over-absorbed in Cost = Rs 8,000; Income Tax paid (Financial only) = Rs 18,000; Bank Interest received = Rs 5,000; Closing Stock higher in Cost by Rs 4,000। Financial Profit पत्ता लगाउनुहोस्।",
      ),
      step(
        1,
        "Works Overhead over-absorbed (Financial बढी छ): **+ Rs 8,000**; Bank Interest received (Financial मा मात्र आय): **+ Rs 5,000** -> Add कुल = Rs 13,000।",
      ),
      step(
        2,
        "Income Tax paid (Financial मा मात्र खर्च): **- Rs 18,000**; Closing Stock Cost मा बढी (Financial मा कम नाफा): **- Rs 4,000** -> Less कुल = Rs 22,000।",
      ),
      step(3, "**Net Profit as per Financial Accounts** = 1,20,000 + 13,000 - 22,000 = **Rs 1,11,000**।"),
    ],
    exampleEn: [
      p(
        "**Problem:** Cost Accounts Profit = **Rs 1,20,000**; Works overhead over-absorbed = Rs 8,000; Income tax paid = Rs 18,000; Bank interest received = Rs 5,000; Closing stock higher in Costing by Rs 4,000. Reconcile to Financial Profit.",
      ),
      step(
        1,
        "**Add (+)** items making Financial profit higher: Works overhead over-absorbed (+8,000) + Bank interest received (+5,000) = +Rs 13,000.",
      ),
      step(
        2,
        "**Less (-)** items making Financial profit lower: Income tax paid (-18,000) + Closing stock higher in Costing (-4,000) = -Rs 22,000.",
      ),
      step(3, "**Profit as per Financial Accounts** = Rs (1,20,000 + 13,000 - 22,000) = **Rs 1,11,000**."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "कुनै उद्योगको Cost Account अनुसार नाफा **Rs 90,000** छ। Financial पुस्तकमा **Rs 12,000** आयकर (Income Tax) घटाइएको छ, **Rs 6,000** लाभांश प्राप्त (Dividend Received) भएको छ, र Cost पुस्तकमा Factory Overhead **Rs 5,000** ले Over-absorbed भएको छ। Financial Account अनुसार खुद नाफा (Rs मा) कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "Cost Accounts show a net profit of **Rs 90,000**. Financial Accounts recorded **Rs 12,000** Income Tax paid and **Rs 6,000** Dividend received, while Factory Overhead was **over-absorbed by Rs 5,000** in Cost Accounts. Find the **Profit as per Financial Accounts** (in Rs).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 89000,
        tolerance: 0,
        unit: "Rs",
        explanation: {
          ne: [
            p(
              "Cost Profit Rs 90,000 + Factory Overhead over-absorbed Rs 5,000 + Dividend received Rs 6,000 - Income Tax paid Rs 12,000 = **Rs 89,000**।",
            ),
          ],
          en: [
            p(
              "Financial Profit = 90,000 + 5,000 (over-absorbed overhead) + 6,000 (dividend income) - 12,000 (tax) = **Rs 89,000**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-eco-market",
    code: "c12-eco-t7-ricardian-rent-liquidity-preference-profit-theories",
    titleNe: "NEB कक्षा १२ अर्थशास्त्र: भाडा (Ricardian Rent), ब्याज (Keynes) र नाफाका सिद्धान्तहरू",
    titleEn: "NEB Class 12 Economics: Ricardian Rent, Liquidity Preference Interest & Profit Theories",
    prefix: "NEB 12 Economics 7: Rent, Interest & Profit",
    lessonNe: [
      p(
        "उत्पादनका ४ साधन (भूमि, श्रम, पूँजी र संगठन) लाई प्रतिफल बाँड्ने प्रक्रिया **Factor Pricing (साधन मूल्य निर्धारण)** हो। NEB कक्षा १२ मा **Ricardo को लगान/भाडा सिद्धान्त**, **Keynes को ब्याजको तरलता अधिमान सिद्धान्त (Liquidity Preference)**, र **नाफाका जोखिम/अनिश्चितता/नवप्रवर्तन सिद्धान्त** अत्यन्त महत्त्वपूर्ण छन्।",
      ),
      m(
        "\\text{Economic Rent} = \\text{Actual Earnings} - \\text{Transfer Earnings}, \\qquad \\text{Ricardian Rent} = \\text{Intra-marginal Output} - \\text{Marginal Land Output}",
      ),
      table(
        ["उत्पादन साधन र सिद्धान्त", "प्रतिपादक (अर्थशास्त्री)", "मुख्य निष्कर्ष र परीक्षा बुँदा"],
        [
          [
            "**1. Rent (भाडा / लगान)**",
            "**David Ricardo**",
            "जमिनको उर्वरता र स्थान भिन्नताले भाडा उत्पन्न हुन्छ; **Marginal Land (सीमान्त भूमि)** को भाडा **शून्य (Zero)** हुन्छ",
          ],
          [
            "**2. Quasi-Rent (आभास लगान)**",
            "**Alfred Marshall**",
            "अल्पकालमा मेसिन/औजारको आपूर्ति स्थिर हुँदा पाइने अतिरिक्त आय: $QR = TR - TVC$",
          ],
          [
            "**3. Wage Theories**",
            "Classical / Marginal Productivity",
            "उद्यमीले श्रमिकलाई उसको **Marginal Revenue Productivity ($MRP_L$)** बराबर ज्याला दिन्छन्",
          ],
          [
            "**4. Interest (ब्याज)**",
            "**J. M. Keynes** (Liquidity Preference)",
            "मानिसले नगद राख्ने ३ उद्देश्य: **Transaction, Precautionary, Speculative**; तरलता त्यागको पुरस्कार नै ब्याज हो",
          ],
          [
            "**5. Profit (नाफा)**",
            "**Hawley** (Risk), **Knight** (Uncertainty), **Schumpeter** (Innovation)",
            "**Knight** का अनुसार बीमा गर्न सकिने जोखिमबाट होइन, **Non-insurable Uncertainty** बाट वास्तविक नाफा आउँछ",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Factor Pricing** explains how national output is distributed as **Rent (land)**, **Wages (labour)**, **Interest (capital)**, and **Profit (entrepreneurship)**—core theory for NEB Class 12 Microeconomics.",
      ),
      m(
        "\\text{Economic Rent} = \\text{Actual Earnings} - \\text{Transfer Earnings}, \\qquad \\text{Quasi-Rent} = TR - TVC",
      ),
      table(
        ["Theory", "Economist", "Key Testable Principle"],
        [
          [
            "**Differential Theory of Rent**",
            "**David Ricardo**",
            "Rent arises from superior soil fertility / location; **no-rent (marginal) land** covers cost only with **zero rent**",
          ],
          [
            "**Modern Rent Theory**",
            "**Joan Robinson / Boulding**",
            "If factor supply is perfectly inelastic, **100% of earnings is Economic Rent**; if perfectly elastic, Rent = 0",
          ],
          [
            "**Liquidity Preference Theory**",
            "**J. M. Keynes**",
            "Interest is the monetary reward for parting with liquidity; determined by Money Supply ($M_s$) & Money Demand ($L_1 + L_2$)",
          ],
          [
            "**Risk vs Uncertainty Theory**",
            "**F. B. Hawley** vs **Frank Knight**",
            "Hawley credits general risk; **Knight** proves true economic profit stems ONLY from **non-insurable uncertainty**",
          ],
          [
            "**Innovation Theory**",
            "**Joseph Schumpeter**",
            "Temporary dynamic profit rewards introducing new products, tech, or markets until imitators catch up",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**Keynes को Liquidity Trap (तरलता पासो):**\nब्याजदर अत्यन्त न्यून स्तरमा झर्दा मानिसले बन्ड (Bonds) किन्नुको साटो सम्पूर्ण मुद्रा **नगदमै** थुपारेर राख्न चाहन्छन् — जसले गर्दा **Speculative Demand Curve** तेर्सो (**Horizontal / Perfectly Elastic**) बन्छ! यस अवस्थामा मुद्रा आपूर्ति बढाए पनि ब्याजदर अझ घट्दैन।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Distinguishing Gross Interest vs Net Interest:**\n**Gross Interest** paid to a commercial lender includes: **Net (Pure) Interest** + **Reward for Risk** + **Payment for Management/Inconvenience** + **Inflation premium**.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** कुनै प्रविधिज्ञले वर्तमान कम्पनीमा मासिक **Rs 95,000** तलब पाउँछिन् र दोस्रो उत्कृष्ट वैकल्पिक जागिर बाट **Rs 72,000** पाउन सक्छिन्। उनको Economic Rent निकाल्नुहोस्।",
      ),
      step(1, "**Transfer Earnings** = वैकल्पिक आय = Rs 72,000 (त्यो न्यूनतम आय जसले उनलाई वर्तमान काममै टिकाउँछ)।"),
      step(
        2,
        "**Economic Rent** = Actual Earnings - Transfer Earnings = 95,000 - 72,000 = **Rs 23,000/महिना**।",
      ),
      step(
        3,
        "अल्पकालीन मेसिन उदाहरण: यदि $TR = \\text{Rs } 1,50,000$ र $TVC = \\text{Rs } 90,000$ भए **Quasi-Rent** $= TR - TVC = \\mathbf{\\text{Rs } 60,000}$ हुन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** A specialist earns **Rs 95,000/month** in her current role; her next-best alternative offer is **Rs 72,000/month**. Find her Economic Rent and also compute Quasi-Rent when $TR = \\text{Rs } 1,50,000$ and $TVC = \\text{Rs } 90,000$.",
      ),
      step(
        1,
        "Identify **Transfer Earnings** = Rs 72,000 (minimum required to keep the factor in current use).",
      ),
      step(
        2,
        "Compute **Economic Rent** = Actual Earnings - Transfer Earnings = Rs 95,000 - Rs 72,000 = **Rs 23,000/month**.",
      ),
      step(3, "Compute **Quasi-Rent** = $TR - TVC = 1,50,000 - 90,000 = \\mathbf{\\text{Rs } 60,000}$."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "**Alfred Marshall** द्वारा प्रतिपादित अल्पकालीन उत्पादन यन्त्रबाट प्राप्त हुने **Quasi-Rent (आभास लगान)** को सही सूत्र कुन हो?",
        ),
      ],
      en: [
        p(
          "According to **Alfred Marshall**, what is the correct formula for short-run **Quasi-Rent** earned by man-made capital equipment?",
        ),
      ],
      options: [
        opt(
          "A",
          "$\\text{Total Revenue} - \\text{Total Variable Cost}$ ($TR - TVC$)",
          "$\\text{Total Revenue} - \\text{Total Variable Cost}$ ($TR - TVC$)",
        ),
        opt(
          "B",
          "$\\text{Total Revenue} - \\text{Total Fixed Cost}$ ($TR - TFC$)",
          "$\\text{Total Revenue} - \\text{Total Fixed Cost}$ ($TR - TFC$)",
        ),
        opt(
          "C",
          "$\\text{Total Fixed Cost} - \\text{Total Variable Cost}$",
          "$\\text{Total Fixed Cost} - \\text{Total Variable Cost}$",
        ),
        opt(
          "D",
          "$\\text{Marginal Cost} + \\text{Average Revenue}$",
          "$\\text{Marginal Cost} + \\text{Average Revenue}$",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "अल्पकालमा कुल आयबाट परिवर्तनशील लागत ($TVC$) घटाएपछि बचेको अतिरिक्त रकम Quasi-Rent हो।",
            en: "Quasi-rent is the surplus over Total Variable Cost, not Total Fixed Cost.",
          },
          C: {
            ne: "लागत र स्थिर लागतको अन्तरले आय/लगान नाप्दैन।",
            en: "Subtracting variable cost from fixed cost does not measure revenue surplus.",
          },
          D: {
            ne: "MC र AR जोड्नु अर्थहीन छ।",
            en: "Summing marginal cost and average revenue has no economic meaning.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-eco-macro",
    code: "c12-eco-t8-index-numbers-laspeyres-paasche-bop-nepal",
    titleNe: "NEB कक्षा १२ अर्थशास्त्र: सूचकाङ्क (Laspeyres/Paasche/Fisher Index) र भुक्तानी सन्तुलन (BoP)",
    titleEn:
      "NEB Class 12 Economics: Price Index Numbers (Laspeyres, Paasche & Fisher) & Balance of Payments",
    prefix: "NEB 12 Economics 8: Index Numbers & BoP Nepal",
    lessonNe: [
      p(
        "मुद्रास्फीति (Inflation / CPI) नाप्न प्रयोग हुने **Price Index Number (मूल्य सूचकाङ्क)** NEB कक्षा १२ अर्थशास्त्रको अनिवार्य गणितीय एकाइ हो — र यसले आधार वर्ष ($p_0, q_0$) सँग चालू वर्ष ($p_1, q_1$) को औसत मूल्य तुलना गर्छ!",
      ),
      m(
        "P_{01}^{L} = \\frac{\\sum p_1 q_0}{\\sum p_0 q_0} \\times 100, \\qquad P_{01}^{P} = \\frac{\\sum p_1 q_1}{\\sum p_0 q_1} \\times 100, \\qquad P_{01}^{F} = \\sqrt{P_{01}^{L} \\times P_{01}^{P}}",
      ),
      table(
        ["सूचकाङ्क सूत्र", "Weight (भार)", "मुख्य विशेषता"],
        [
          [
            "**Simple Aggregate ($P_{01}$)**",
            "कुनै भार (Weight) हुँदैन",
            "$\\frac{\\sum p_1}{\\sum p_0} \\times 100$ (एकाइ परिवर्तनले नतिजा बदलिन्छ)",
          ],
          [
            "**Laspeyres Price Index ($P_{01}^L$)**",
            "आधार वर्षको परिमाण ($q_0$)",
            "गणना गर्न सजिलो तर प्रायः **Upward Bias** देखाउँछ",
          ],
          [
            "**Paasche Price Index ($P_{01}^P$)**",
            "चालू वर्षको परिमाण ($q_1$)",
            "नयाँ उपभोग ढाँचा समेट्छ तर **Downward Bias** रहन सक्छ",
          ],
          [
            "**Fisher's Ideal Index ($P_{01}^F$)**",
            "Laspeyres र Paasche को Geometric Mean",
            "**Time Reversal** र **Factor Reversal** दुवै टेस्ट पास गर्छ!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Price Index Numbers** track changes in the general price level (CPI / inflation) between a **base year ($0$)** and a **current year ($1$)**, forming a major numerical section of NEB Class 12 Macroeconomics.",
      ),
      m(
        "P_{01}^{\\text{Laspeyres}} = \\frac{\\sum p_1 q_0}{\\sum p_0 q_0} \\times 100, \\qquad P_{01}^{\\text{Paasche}} = \\frac{\\sum p_1 q_1}{\\sum p_0 q_1} \\times 100, \\qquad P_{01}^{\\text{Fisher}} = \\sqrt{P_{01}^L \\times P_{01}^P}",
      ),
      table(
        ["Index Formula", "Weight Used", "Exam Characteristic"],
        [
          [
            "**Laspeyres Index**",
            "Base-year quantities ($q_0$)",
            "Widely used in CPI; tends to **overstate inflation** (ignores substitution)",
          ],
          [
            "**Paasche Index**",
            "Current-year quantities ($q_1$)",
            "Uses fresh consumption basket; costly to survey annually",
          ],
          [
            "**Fisher's Ideal Index**",
            "Geometric mean $\\sqrt{L \\times P}$",
            "Called **'Ideal'** because it satisfies both Time Reversal ($P_{01}\\cdot P_{10}=1$) and Factor Reversal tests!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**Balance of Trade vs Balance of Payments (BoP):**\n**Balance of Trade** ले केवल *दृष्टिगोचर वस्तु (Visible Goods)* को आयात–निर्यात अन्तर देखाउँछ; तर **Balance of Payments (BoP)** मा **Current Account (Goods + Services + Remittance)**, **Capital Account**, र **Financial Account** सबै पर्दछन् — र लेखांकन दृष्टिले BoP सधैँ सन्तुलित हुन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Zero-Confusion Subscript Reminder for $\\sum p q$:**\nAll 4 sums use **$p_1 q_0$, $p_0 q_0$, $p_1 q_1$, $p_0 q_1$**: Notice **$1$ is always in the numerator** ($p_1$) and **$0$ is always in the denominator** ($p_0$); Laspeyres fixes quantities at **$0$** ($q_0$), while Paasche fixes quantities at **$1$** ($q_1$)!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** दिइएको योगफल: $\\sum p_0 q_0 = 200$, $\\sum p_1 q_0 = 288$, $\\sum p_0 q_1 = 250$, $\\sum p_1 q_1 = 300$। Laspeyres, Paasche र Fisher सूचकाङ्क पत्ता लगाउनुहोस्।",
      ),
      step(1, "**Laspeyres Index ($P_{01}^L$)** $= \\frac{288}{200} \\times 100 = \\mathbf{144}$।"),
      step(2, "**Paasche Index ($P_{01}^P$)** $= \\frac{300}{250} \\times 100 = \\mathbf{120}$।"),
      step(
        3,
        "**Fisher's Ideal Index ($P_{01}^F$)** $= \\sqrt{144 \\times 120} = \\sqrt{17280} \\approx \\mathbf{131.45}$ (अर्थात् आधार वर्षभन्दा मूल्य लगभग ३१.४५% ले बढेको)।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Given basket totals $\\sum p_0 q_0 = 200$, $\\sum p_1 q_0 = 288$, $\\sum p_0 q_1 = 250$, $\\sum p_1 q_1 = 300$, compute Laspeyres, Paasche, and Fisher Price Indices.",
      ),
      step(1, "**Laspeyres Index ($L$)** $= \\frac{288}{200} \\times 100 = 144$."),
      step(2, "**Paasche Index ($P$)** $= \\frac{300}{250} \\times 100 = 120$."),
      step(
        3,
        "**Fisher's Ideal Index ($F$)** $= \\sqrt{L \\times P} = \\sqrt{144 \\times 120} \\approx 131.45$ (indicating roughly a 31.45% price rise).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि कुनै वस्तु समूहका लागि $\\sum p_0 q_0 = 400$ र $\\sum p_1 q_0 = 540$ छ भने **Laspeyres Price Index ($P_{01}^L$)** कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "For a basket of commodities, if $\\sum p_0 q_0 = 400$ and $\\sum p_1 q_0 = 540$, what is the **Laspeyres Price Index ($P_{01}^L$)**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 135,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "सूत्र अनुसार $P_{01}^L = \\frac{\\sum p_1 q_0}{\\sum p_0 q_0} \\times 100 = \\frac{540}{400} \\times 100 = 1.35 \\times 100 = \\mathbf{135}$।",
            ),
          ],
          en: [
            p(
              "$P_{01}^L = \\frac{\\sum p_1 q_0}{\\sum p_0 q_0} \\times 100 = \\frac{540}{400} \\times 100 = \\mathbf{135}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-eng-board",
    code: "c12-eng-t6-formal-proposal-press-release-minutes-memo",
    titleNe: "NEB कक्षा १२ अंग्रेजी लेखन: Formal Proposal, Press Release, Memo र Meeting Minutes",
    titleEn: "NEB Class 12 Functional Writing: Proposal, Press Release, Office Memo & Meeting Minutes",
    prefix: "NEB 12 English 6: Proposals, Memos & Releases",
    lessonNe: [
      p(
        "NEB कक्षा १२ अंग्रेजीको **Guided & Free Writing** खण्डमा **Memo, Meeting Minutes, Press Release** र **Proposal / Brochure** बाट ७ देखि १० अङ्कका निश्चित प्रश्न सोधिन्छन् — जसको अङ्क मुख्यतः **Format + Formal Tone + Specific Action Details** मा निर्भर हुन्छ!",
      ),
      table(
        ["Functional Format", "अनिवार्य संरचना (Format Elements)", "सही भाषा शैली (Register)"],
        [
          [
            "**1. Office Memo**",
            "TO / FROM / DATE / SUBJECT -> Background -> Action Bullet Points",
            "प्रत्यक्ष, संक्षिप्त, आन्तरिक कार्यालय पत्र (No 'Dear Sir/Yours')",
          ],
          [
            "**2. Press Release**",
            "**FOR IMMEDIATE RELEASE** / Headline / **CITY, Date —** Lead (Who-What-When-Where) / Quote / Contact",
            "तेस्रो पुरुष (Third Person), औपचारिक पत्रकारिता शैली, अन्त्यमा `###`",
          ],
          [
            "**3. Meeting Minutes**",
            "Title, Date/Venue, Attendees, Agenda Items, **Resolutions (निर्णयहरू)**, Adjourned & Signature",
            "**Past Tense & Passive/Formal Voice** (`It was decided that...`)",
          ],
          [
            "**4. Formal Proposal**",
            "Title -> Rationale/Problem -> Objectives -> Budget & Timeline -> Conclusion",
            "तथ्यपूर्ण र आकर्षक (Persuasive yet objective), स्पष्ट बजेट तालिका",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "In NEB Class 12 English Board exams, **Functional / Workplace Writing** tasks—**Office Memos, Meeting Minutes, Press Releases, and Formal Proposals**—carry high guaranteed marks when you pair exact structural conventions with the right grammatical register.",
      ),
      table(
        ["Document Type", "Must-Have Layout Headings", "Grammar & Tone Rules"],
        [
          [
            "**Internal Office Memo**",
            "**MEMORANDUM** / `To:` / `From:` / `Date:` / `Subject:` / Body / Signature",
            "No salutation (`Dear...`) and no complimentary close (`Yours...`)",
          ],
          [
            "**Press Release**",
            "`FOR IMMEDIATE RELEASE` / Punchy Headline / Dateline (`KATHMANDU, Dec 2 —`) / Body + Quote / Media Contact",
            "Third-person objective style; Inverted Pyramid (key facts first); end with `###`",
          ],
          [
            "**Meeting Minutes**",
            "Meeting Title, Date/Time/Venue, Present/Absent, Agenda, **Discussion & Resolutions**, Sign-off",
            "Reported Past Tense (`resolved that...`, `voted unanimously to...`)",
          ],
          [
            "**Project Proposal**",
            "Title, Background/Need, Clear Objectives, Implementation Plan, Estimated Budget, Expected Outcome",
            "Professional persuasive prose + measurable deliverables",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**बोर्ड परीक्षकले काट्ने ३ ठूला गल्ती:**\n१) **Memo** मा कहिल्यै *'Dear Manager'* र *'Yours faithfully'* नलेख्नुहोस्! २) **Meeting Minutes** मा *'We will organize...'* (Future) को सट्टा सधैँ **'It was resolved that the committee would organize...'** (Past) लेख्नुहोस्! ३) **Press Release** मा *'I am very happy'* होइन, **तेस्रो पुरुषमा प्रवक्ताको उद्धरण** राख्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Scoring 9/10 on a Press Release in 12 Minutes:**\nCover **5W1H** (Who, What, When, Where, Why, How) in the **first 2 sentences**, add **one direct quote** from an executive or principal, and include a clear **Media Contact** block at the bottom.",
      ),
    ],
    exampleNe: [
      p(
        "**नमुना अभ्यास:** विद्यालय विज्ञान प्रदर्शनीका लागि Office Memo र Meeting Minute Resolution को सही ढाँचा बनाउनुहोस्।",
      ),
      step(
        1,
        "**Memo Header:** `MEMORANDUM` | `To: All Science Department Faculty` | `From: Principal, Shiksha Sadan Secondary` | `Date: Mangsir 18, 2083` | `Subject: Duty Allocation for Annual Science Expo`।",
      ),
      step(
        2,
        "**Memo Body:** पहिलो हरफमै उद्देश्य (`Please submit final student project lists by 4:00 PM Friday...`), तल बुलेटमा जिम्मेवारी; अन्त्यमा केवल नाम/हस्ताक्षर।",
      ),
      step(
        3,
        "**Meeting Minute Resolution (सही Past Tense नमुना):** *'Agenda 2 — Budget Approval: After reviewing quotations from three suppliers, **it was unanimously resolved that Rs 45,000 be sanctioned** for laboratory display boards before Poush 5.'*",
      ),
    ],
    exampleEn: [
      p("**Model Task:** Write an accurate Memo header and a formal Meeting Minute resolution."),
      step(
        1,
        "**Correct Memo Header:** `MEMORANDUM` -> `To: All Grade 12 Class Coordinators` | `From: Vice-Principal` | `Date: 2 Dec 2026` | `Subject: Submission of Pre-Board Practical Marks`.",
      ),
      step(
        2,
        "**Concise Memo Body:** State action deadline directly without *'Dear Sir'* or *'Yours sincerely'*.",
      ),
      step(
        3,
        "**Correct Minutes Entry (Reported Past):** *'Item 3 — Library Upgrade: The committee reviewed vendor quotes and **unanimously resolved to purchase** 150 reference titles within Rs 60,000 by 20 December.'*",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "कुनै कार्यालयको **Meeting Minutes** तयार गर्दा र **Office Memo** लेख्दा व्याकरण तथा ढाँचा (Format) को कुन नियम पूर्णतः सही छ?",
        ),
      ],
      en: [
        p(
          "Which statement accurately follows the standard conventions for **Meeting Minutes** and an **Office Memo** in NEB Class 12 English?",
        ),
      ],
      options: [
        opt(
          "A",
          "Minutes भूतकाल (Past Tense / Passive) मा लेखिन्छ र Memo मा 'Dear Sir' / 'Yours faithfully' राखिँदैन",
          "Minutes use Past/Reported Tense, and a Memo omits salutations like 'Dear Sir' and 'Yours faithfully'",
        ),
        opt(
          "B",
          "Minutes वर्तमान/भविष्यत् कालमा र Memo को अन्त्यमा 'Yours lovingly' राखिन्छ",
          "Minutes use future tense and a Memo closes with 'Yours lovingly'",
        ),
        opt(
          "C",
          "Press Release प्रथम पुरुष ('I/We are proud') मा लेखिन्छ तर Memo मा Date राखिँदैन",
          "Press Releases use first-person 'I/We' while Memos omit the Date",
        ),
        opt(
          "D",
          "Meeting Minutes मा सहभागीको नाम र निर्णयहरू (Resolutions) लेख्नु आवश्यक हुँदैन",
          "Meeting Minutes do not require listing attendees or formal resolutions",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "Minutes मा भइसकेको बैठकको निर्णय भूतकालमा लेखिन्छ र औपचारिक Memo मा व्यक्तिगत बिदाइ शब्द हुँदैनन्।",
            en: "Minutes summarize completed meetings in the past tense, and formal Memos never use personal closings.",
          },
          C: {
            ne: "Press Release पत्रकारिताका लागि तेस्रो पुरुषमा लेखिन्छ र हरेक Memo मा Date अनिवार्य हुन्छ।",
            en: "Press releases use third-person journalistic tone, and Memos must always carry a Date.",
          },
          D: {
            ne: "सहभागी (Attendance) र निर्णय (Resolutions) नै Minutes को मुख्य प्रमाण हो।",
            en: "Attendance and Resolutions are the defining legal record of any Meeting Minutes.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-nep-board",
    code: "c12-nep-t6-vakya-parivartan-bhab-bistar-prashna-uttar-neb12",
    titleNe: "NEB कक्षा १२ नेपाली: वाक्य परिवर्तन, भाव विस्तार र सप्रसङ्ग व्याख्या लेखन कला",
    titleEn: "NEB Class 12 Nepali: Sentence Transformation, Theme Expansion & Contextual Explanation",
    prefix: "NEB 12 Nepali 6: Vakya Parivartan & Bhab Bistar",
    lessonNe: [
      p(
        "NEB कक्षा १२ अनिवार्य नेपालीमा उच्च ग्रेड (A/A+) ल्याउन व्याकरणको **वाक्य संश्लेषण–विश्लेषण (सरल/संयुक्त/मिश्र वाक्य)** तथा साहित्य/रचनात्मक खण्डको **सप्रसङ्ग व्याख्या** र **भाव विस्तार** लेख्ने वैज्ञानिक ढाँचा जान्नुपर्छ।",
      ),
      table(
        ["वाक्यका रचनागत भेद", "संरचना र संयोजक पहिचान", "उदाहरण रूपान्तरण"],
        [
          [
            "**१. सरल वाक्य (Simple)**",
            "एउटा मात्र समापिका क्रिया र एउटा मुख्य उद्देश्य",
            "**मेहनत गर्ने विद्यार्थी सफल हुन्छ।**",
          ],
          [
            "**२. संयुक्त वाक्य (Compound)**",
            "`र, तर, वा, अनि, त्यसैले, तर पनि` ले जोडिएका स्वतन्त्र उपवाक्य",
            "**विद्यार्थी मेहनत गर्छ र सफल हुन्छ।**",
          ],
          [
            "**३. मिश्र वाक्य (Complex)**",
            "`जसले–उसले, जब–तब, यदि–भने, किनकि, जुन` (आश्रित + मुख्य)",
            "**जो विद्यार्थी मेहनत गर्छ, ऊ सफल हुन्छ।**",
          ],
        ],
      ),
      table(
        ["अर्थगत वाक्य रूपान्तरण", "अर्थ नबिगारी बदल्ने नियम", "उदाहरण"],
        [
          [
            "**अकरण <-> करण**",
            "`छ/गर्छ` <-> `छैन/गर्दैन` (निर्देशन अनुसार सकारात्मक/नकारात्मक परिवर्तन)",
            "म घर **जान्छु** -> म घर **जाँदिनँ**",
          ],
          [
            "**प्रेरणार्थक (Causative)**",
            "कर्ता + अरुद्वारा काम गराउने (`-आउ/-उ` प्रत्यय)",
            "भाइले किताब पढ्यो -> दिदीले भाइलाई किताब **पढाइन्**।",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "To earn top marks in NEB Class 12 Compulsory Nepali, students must master **syntactic transformation** across **Simple (सरल), Compound (संयुक्त), and Complex (मिश्र)** sentences as well as the structured 3–4 paragraph technique for **Contextual Explanation (सप्रसङ्ग व्याख्या)** and **Theme Expansion (भाव विस्तार)**.",
      ),
      table(
        ["Sentence Structure", "Key Structural Clue", "Transformable Example"],
        [
          ["**सरल वाक्य (Simple)**", "Single finite verb (`समापिका क्रिया`)", "`पानी परेकाले म विद्यालय गइनँ।`"],
          [
            "**संयुक्त वाक्य (Compound)**",
            "Equal clauses linked by `र, तर, त्यसैले, अनि, वा`",
            "`पानी पर्‍यो, त्यसैले म विद्यालय गइनँ।`",
          ],
          [
            "**मिश्र वाक्य (Complex)**",
            "Subordinate + main clause via `किनभने, जब–तब, जो–सो, यदि–भने`",
            "`म विद्यालय गइनँ किनभने पानी पर्‍यो।`",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**सप्रसङ्ग व्याख्या र भाव विस्तारमा ४-अनुच्छेदको जादुयी सूत्र:**\n**१) सन्दर्भ परिचय:** पाठको नाम, विधा (कविता/कथा/निबन्ध) र लेखक; **२) मूल आशय:** उद्धरणले दिन खोजेको मुख्य सन्देश; **३) विस्तृत विश्लेषण:** व्यवहारिक/सामाजिक उदाहरण र उखान–सूक्ति; **४) निष्कर्ष:** सारगर्भित सन्देश।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**High-Scoring Reference Check for सप्रसङ्ग व्याख्या:**\nAlways double-check **author and genre name** before writing the opening sentence (`प्रस्तुत हरफ कक्षा १२ को नेपाली पाठ्यपुस्तकको '...' पाठबाट...`) and never leave a long unbroken wall of text—split cleanly into **Context -> Core Explanation -> Conclusion**.",
      ),
    ],
    exampleNe: [
      p("**उदाहरण:** एउटै विचारलाई सरल, संयुक्त र मिश्र वाक्यमा रूपान्तरण गर्नुहोस्।"),
      step(1, "**सरल वाक्य:** *'घाम लाग्नासाथ कुहिरो फाटेर आकाश सफा भयो।'* (एक मात्र समापिका क्रिया: `भयो`)।"),
      step(
        2,
        "**संयुक्त वाक्य:** *'घाम लाग्यो, **अनि** कुहिरो फाट्यो **र** आकाश सफा भयो।'* (`अनि / र` संयोजकले समान स्तरका उपवाक्य जोडिए)।",
      ),
      step(
        3,
        "**मिश्र वाक्य:** *'**जब** घाम लाग्यो, **तब** कुहिरो फाटेर आकाश सफा भयो।'* (`जब–तब` सापेक्ष संयोजकले आश्रित र मुख्य उपवाक्य बने)।",
      ),
    ],
    exampleEn: [
      p("**Problem:** Convert one idea smoothly into Simple, Compound, and Complex Nepali sentences."),
      step(1, "**Simple (`सरल`):** *'घाम लाग्नासाथ आकाश सफा भयो।'* — only one finite verb (`भयो`)."),
      step(
        2,
        "**Compound (`संयुक्त`):** *'घाम लाग्यो र आकाश सफा भयो।'* — joined by coordinating conjunction `र`.",
      ),
      step(
        3,
        "**Complex (`मिश्र`):** *'जब घाम लाग्यो, तब आकाश सफा भयो।'* — paired subordinating markers `जब–तब`.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("*'जो व्यक्ति इमानदार हुन्छ, उसलाई सबैले विश्वास गर्छन्'* — संरचनाका आधारमा यो कुन प्रकारको वाक्य हो?")],
      en: [
        p(
          "Classify the Nepali sentence *'जो व्यक्ति इमानदार हुन्छ, उसलाई सबैले विश्वास गर्छन्'* by clause structure.",
        ),
      ],
      options: [
        opt("A", "मिश्र वाक्य (Complex Sentence)", "Complex Sentence (मिश्र वाक्य)"),
        opt("B", "सरल वाक्य (Simple Sentence)", "Simple Sentence (सरल वाक्य)"),
        opt("C", "संयुक्त वाक्य (Compound Sentence)", "Compound Sentence (संयुक्त वाक्य)"),
        opt(
          "D",
          "इच्छार्थक मात्र (Optative only — संरचनागत भेद होइन)",
          "Optative mood only (not a structural type)",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "सरल वाक्यमा एउटै मात्र मुख्य/समापिका क्रिया हुन्छ तर यहाँ 'हुन्छ' र 'गर्छन्' दुई क्रिया छन् र 'जो–उसलाई' आश्रित सम्बन्ध छ।",
            en: "Simple sentences contain only one finite verb and no `जो–उसलाई` subordination.",
          },
          C: {
            ne: "संयुक्त वाक्यमा 'र, तर, अनि, वा, त्यसैले' जस्ता स्वतन्त्र संयोजक लाग्छन्; 'जो–उसलाई' सापेक्ष आश्रित हो।",
            en: "Compound sentences link independent clauses with `र / तर / अनि`, whereas `जो–उसलाई` is subordinate.",
          },
          D: {
            ne: "इच्छार्थक अर्थगत/भावगत भेद हो, संरचनागत भेद सरल/संयुक्त/मिश्र नै हुन्।",
            en: "Optative describes verb mood rather than structural clause type.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 18 (Part C) — 2 Bachelor Management (BBS/BBA) topics (Corporate Finance WACC/CAPM + HRM/OB).
 */
export const BACHELOR_WAVE18_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "bac-mgmt-core",
    code: "bac-mgmt-t9-wacc-capm-cost-of-capital-dividend-policy",
    titleNe: "BBS / BBA कर्पोरेट फाइनान्स: Cost of Capital (WACC), CAPM र Dividend Policy",
    titleEn: "Corporate Finance (BBS/BBA): WACC, CAPM Cost of Equity & Dividend Policy",
    prefix: "BBS Finance 9: WACC, CAPM & Dividends",
    lessonNe: [
      p(
        "कुनै कम्पनीले नयाँ परियोजना स्वीकृत गर्नुअघि त्यहाँ लाग्ने पूँजीको औसत न्यूनतम लागत (**WACC — Weighted Average Cost of Capital**) जान्नुपर्छ। यदि परियोजनाको **IRR > WACC** छ भने मात्र सेयरधनीको सम्पत्ति (**Shareholder Wealth**) बढ्छ!",
      ),
      m(
        "k_d(\\text{after-tax}) = k_d(1 - T), \\qquad k_e = R_f + \\beta(R_m - R_f), \\qquad \\text{WACC} = w_d k_d(1-T) + w_p k_p + w_e k_e",
      ),
      table(
        ["पूँजीको स्रोत", "गणना सूत्र", "मुख्य वित्तीय व्याख्या"],
        [
          [
            "**1. After-Tax Debt ($k_d(1-T)$)**",
            "ऋणको ब्याज करमा कटौती (Tax Shield) हुने भएकाले $k_d(1-T)$",
            "सबैभन्दा सस्तो पूँजी, तर अत्यधिक ऋणले Financial Distress Risk बढाउँछ",
          ],
          [
            "**2. CAPM Cost of Equity ($k_e$)**",
            "$R_f + \\beta (R_m - R_f)$",
            "$\\beta > 1$ भन्नाले बजारभन्दा बढी अस्थिर/जोखिमपूर्ण सेयर",
          ],
          [
            "**3. Gordon Dividend Model**",
            "$k_e = \\frac{D_1}{P_0} + g$",
            "स्थिर लाभांश वृद्धिदर $g$ हुँदा प्रयोग हुने मूल्य निर्धारण सूत्र",
          ],
          [
            "**4. Dividend Policy**",
            "**Walter / Gordon vs MM Irrelevance**",
            "यदि $r > k_e$ (Growth Firm) भए 0% Payout र $r < k_e$ भए 100% Payout उत्तम",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "In TU BBS and BBA Corporate Finance, the **Weighted Average Cost of Capital (WACC)** serves as the firm's hurdle rate for capital budgeting (`Accept project if NPV > 0 or IRR > WACC`). Computing WACC accurately requires tax-adjusting debt and pricing equity via **CAPM** or the **Dividend Growth Model**.",
      ),
      m(
        "k_e = R_f + \\beta(R_m - R_f) = \\frac{D_1}{P_0} + g, \\qquad \\text{WACC} = w_d k_d (1 - T) + w_p k_p + w_e k_e",
      ),
      table(
        ["Component", "Formula / Inputs", "Finance Rule"],
        [
          [
            "**After-Tax Cost of Debt**",
            "$k_d \\times (1 - T)$ where $T$ is marginal corporate tax rate",
            "Interest is tax-deductible, creating an interest tax shield",
          ],
          [
            "**Cost of Equity (CAPM)**",
            "Risk-free rate $R_f$ + Beta $\\beta$ × Market Risk Premium $(R_m - R_f)$",
            "Measures systematic (non-diversifiable) market risk",
          ],
          [
            "**Target Capital Weights**",
            "Prefer **Market Value** weights ($w_d + w_e + w_p = 1$)",
            "Market weights reflect current economic opportunity cost",
          ],
          [
            "**Walter Dividend Model**",
            "Optimal payout: 0% if $r > k_e$, 100% if $r < k_e$",
            "Retain earnings only when internal return beats shareholder hurdle",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**Tax Shield किन Equity र Preferred Stock मा हुँदैन?**\nआयकर ऐन अनुसार **ऋणको ब्याज (Interest)** नाफा बाट कर गणना गर्नुअघि खर्चका रूपमा घट्छ, तर **सेयर लाभांश (Dividend)** कर तिरेपछिको नाफाबाट बाँडिने भएकाले Equity/Preference मा $(1 - T)$ गुणन गरिँदैन!",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Use Market Value Weights, Not Book Value:**\nWhen both market value and book value of debt and equity are given, always compute WACC weights from **Market Value** unless the question explicitly specifies Book Value weights.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** कम्पनीको पूँजी संरचनामा **40% Debt** (Pre-tax $k_d = 10\\%$, Tax rate $T = 25\\%$) र **60% Equity** छ। बजार विवरण: $R_f = 5\\%$, Expected Market Return $R_m = 13\\%$, र कम्पनीको Beta ($\\beta$) $= 1.25$। WACC पत्ता लगाउनुहोस्।",
      ),
      step(1, "**After-tax $k_d$** $= 10\\%(1 - 0.25) = \\mathbf{7.5\\%}$।"),
      step(2, "**CAPM $k_e$** $= 5\\% + 1.25(13\\% - 5\\%) = 5\\% + 10\\% = \\mathbf{15\\%}$।"),
      step(
        3,
        "**WACC** $= (0.40 \\times 7.5\\%) + (0.60 \\times 15\\%) = 3.0\\% + 9.0\\% = \\mathbf{12.0\\%}$।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Firm has **40% Debt** (pre-tax $k_d = 10\\%$, corporate tax rate $T = 25\\%$) and **60% Equity**, with $R_f = 5\\%$, $R_m = 13\\%$, $\\beta = 1.25$. Calculate WACC.",
      ),
      step(1, "Compute After-tax $k_d = 10\\%(1 - 0.25) = \\mathbf{7.5\\%}$."),
      step(2, "Compute CAPM $k_e = 5\\% + 1.25(13\\% - 5\\%) = \\mathbf{15\\%}$."),
      step(
        3,
        "Compute **WACC** $= (0.40 \\times 7.5\\%) + (0.60 \\times 15\\%) = 3.0\\% + 9.0\\% = \\mathbf{12.0\\%}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "कुनै कम्पनीमा **50% Debt** (Pre-tax $k_d = 12\\%$, Corporate Tax $T = 25\\%$) र **50% Equity** ($k_e = 17\\%$) छ। कम्पनीको **WACC (प्रतिशत % मा)** कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "A company's capital structure has **50% Debt** (pre-tax $k_d = 12\\%$, corporate tax rate $T = 25\\%$) and **50% Equity** ($k_e = 17\\%$). Calculate the **WACC (in %)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 13,
        tolerance: 0.01,
        unit: "%",
        explanation: {
          ne: [
            p("After-tax $k_d = 12\\%(1 - 0.25) = 9\\%$।"),
            p(
              "$\\text{WACC} = (0.50 \\times 9\\%) + (0.50 \\times 17\\%) = 4.5\\% + 8.5\\% = \\mathbf{13\\%}$।",
            ),
          ],
          en: [
            p("After-tax $k_d = 12\\%(1 - 0.25) = 9\\%$."),
            p("$\\text{WACC} = 0.50(9\\%) + 0.50(17\\%) = 4.5\\% + 8.5\\% = \\mathbf{13\\%}$."),
          ],
        },
      },
    },
  },
  {
    parentCode: "bac-mgmt-core",
    code: "bac-mgmt-t10-hrm-organizational-behavior-leadership-motivation",
    titleNe: "BBS / BBA HRM & OB: उत्प्रेरणा सिद्धान्त (Maslow, Herzberg, McGregor) र नेतृत्व शैली",
    titleEn: "HRM & Organizational Behavior: Maslow, Herzberg Two-Factor & Leadership Models",
    prefix: "BBS HRM 10: Motivation & Leadership",
    lessonNe: [
      p(
        "कुनै पनि संगठन वा टेक/बैंकिङ कम्पनीमा कर्मचारीको कार्यदक्षता (Performance) = $\\text{Ability} \\times \\text{Motivation} \\times \\text{Opportunity}$ हुन्छ! BBS/BBA व्यवस्थापन तथा लोकसेवा संस्थानमा **Maslow, Herzberg, McGregor र Situational Leadership** बाट नियमित प्रश्न सोधिन्छन्।",
      ),
      table(
        ["प्रसिद्ध OB / HRM सिद्धान्त", "मुख्य वर्गीकरण र अवधारणा", "व्यावहारिक व्यवस्थापकीय पाठ"],
        [
          [
            "**1. Maslow's Need Hierarchy**",
            "Physiological -> Safety -> Social -> Esteem -> Self-Actualization",
            "तल्लो तहको आधारभूत आवश्यकता पूरा भएपछि मात्र माथिल्लो तहले उत्प्रेरित गर्छ",
          ],
          [
            "**2. Herzberg Two-Factor**",
            "**Hygiene Factors** (Salary, Policy, Safety) vs **Motivators** (Recognition, Growth, Responsibility)",
            "Hygiene कम भए **Dissatisfaction** हुन्छ, तर वास्तविक उत्साह **Motivators** ले मात्र दिन्छ!",
          ],
          [
            "**3. McGregor Theory X & Y**",
            "**Theory X**: कामचोर/नियन्त्रण चाहने मान्छे; **Theory Y**: सिर्जनशील/स्व-निर्देशित",
            "आधुनिक ज्ञान-आधारित संस्थामा **Theory Y** (सहभागितामूलक) शैली सफल हुन्छ",
          ],
          [
            "**4. Vroom's Expectancy Theory**",
            "$\\text{Motivation} = \\text{Expectancy} \\times \\text{Instrumentality} \\times \\text{Valence}$",
            "कुनै १ तत्व शून्य भए समग्र उत्प्रेरणा शून्य हुन्छ",
          ],
        ],
      ),
      m(
        "M = E \\times I \\times V \\quad (\\text{Vroom's Expectancy Model: effort} \\to \\text{performance} \\to \\text{reward})",
      ),
    ],
    lessonEn: [
      p(
        "Human Resource Management and Organizational Behavior explain how organizations recruit, motivate, appraise, and lead talent. Understanding **Maslow's Hierarchy, Herzberg's Two-Factor Theory, Vroom's Expectancy ($E \\times I \\times V$), and Transformational vs Transactional Leadership** bridges university exams and real-world management.",
      ),
      table(
        ["Theory / Framework", "Core Distinction", "Managerial Implication"],
        [
          [
            "**Maslow's Hierarchy (1943)**",
            "5 steps: Physiological -> Safety -> Social -> Esteem -> Self-Actualization",
            "Satisfied needs no longer motivate; match incentives to the next active rung",
          ],
          [
            "**Herzberg's Two-Factor**",
            "**Hygiene** (Pay, Working Conditions, Supervision) vs **Motivators** (Achievement, Autonomy, Growth)",
            "Fixing Hygiene removes **dissatisfaction**, but only Motivators create true **job satisfaction**",
          ],
          [
            "**McGregor's Theory X vs Y**",
            "X = passive/requires strict control; Y = self-motivated/seeks responsibility",
            "Theory Y aligns with empowerment, OKRs, and modern knowledge teams",
          ],
          [
            "**Transactional vs Transformational**",
            "Rewards/penalties for routine targets vs inspiring shared vision & innovation",
            "Transactional fits stable ops; Transformational drives strategic change",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**360-Degree Performance Appraisal र Training vs Development:**\n**Training** ले हालको जागिरका लागि प्राविधिक सीप (Short-term) दिन्छ भने **Development** ले भविष्यको नेतृत्व भूमिका (Long-term career growth) तयार पार्छ। **360-Degree Appraisal** मा Boss, Peers, Subordinates, र Self सबैबाट मूल्याङ्कन लिइन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "note",
        "**Classic Exam Trap — Is Pay a Motivator in Herzberg's Model?**\nUnder **Herzberg's Two-Factor Theory**, **Base Salary, Company Policy, and Job Security** are classified as **Hygiene (Maintenance) Factors**, NOT Motivators—underpaying destroys morale, but raising base pay alone rarely sustains long-term intrinsic drive.",
      ),
    ],
    exampleNe: [
      p(
        "**व्यावहारिक केस:** काठमाडौँको एउटा सफ्टवेयर कम्पनीले बजारसरह तलब र राम्रो अफिस दिँदा पनि अनुभवी इन्जिनियरहरू ६–१२ महिनामै जागिर छोडिरहेका छन्। Herzberg अनुसार कारण र समाधान बताउनुहोस्।",
      ),
      step(
        1,
        "**निदान (Diagnosis):** तलब र सुविधा (**Hygiene**) ठीक भएकाले असन्तुष्टि त छैन, तर **Motivators** (स्वायत्तता, प्रशंसा, सिक्ने अवसर र करियर वृद्धि) को कमी देखियो।",
      ),
      step(
        2,
        "**समाधान:** स्पष्ट Tech Lead मार्ग, नवप्रवर्तन प्रोजेक्टमा स्वामित्व र सार्वजनिक पहिचान (Recognition) थप्दा कर्मचारी टिकिरहने दर बढ्छ।",
      ),
    ],
    exampleEn: [
      p(
        "**Case Study:** A Kathmandu IT firm pays competitive salaries with great AC offices, yet mid-level developers quit within a year. Diagnose via Herzberg's model.",
      ),
      step(
        1,
        "Diagnosis: Hygiene factors are adequate (preventing overt dissatisfaction), but **Motivators**—ownership, skill growth, and recognition—are absent.",
      ),
      step(
        2,
        "Action: Introduce clear promotion tracks, technical mentorship autonomy, and structured peer recognition to boost intrinsic retention.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "**Frederick Herzberg** को **Two-Factor Theory** अनुसार तलकामध्ये कुनचाहिँ **Hygiene (Maintenance) Factor** मा पर्छ, जसको अभावले असन्तुष्टि त ल्याउँछ तर एक्लैले दीर्घकालीन उच्च उत्प्रेरणा सिर्जना गर्दैन?",
        ),
      ],
      en: [
        p(
          "According to **Frederick Herzberg's Two-Factor Theory**, which of the following is classified as a **Hygiene Factor** (preventing dissatisfaction rather than acting as an intrinsic motivator)?",
        ),
      ],
      options: [
        opt(
          "A",
          "तलब (Base Salary) र कार्यस्थलका नीति–नियम (Company Policy)",
          "Base Salary and Company Policies",
        ),
        opt("B", "उपलब्धिको अनुभूति (Sense of Achievement)", "Sense of Personal Achievement"),
        opt("C", "कामप्रतिको वास्तविक पहिचान र प्रशंसा (Recognition)", "Recognition for Excellence"),
        opt(
          "D",
          "बढेको जिम्मेवारी र व्यक्तिगत करियर वृद्धि (Responsibility & Growth)",
          "Increased Responsibility and Career Growth",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "Achievement त स्वयं कामभित्रै रहने उच्च स्तरको Motivator हो।",
            en: "Sense of achievement is a classic intrinsic Motivator.",
          },
          C: {
            ne: "Recognition (पहिचान/प्रशंसा) Herzberg का प्रमुख Motivators मध्ये एक हो।",
            en: "Recognition for work accomplished is an intrinsic Motivator.",
          },
          D: {
            ne: "Responsibility र Growth लाई Herzberg ले वास्तविक Motivator मानेका छन्।",
            en: "Responsibility and Growth belong to the Motivators category.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 18 (Part D) — 2 English Communication & Grammar Mastery topics (Gerunds/Infinitives & Phrasal Verbs/Collocations).
 */
export const ENGLISH_WAVE18_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "eng-g-tenses-verbs",
    code: "eng-t10-gerunds-infinitives-participles-mastery",
    titleNe: "अंग्रेजी व्याकरण १०: Gerund (-ing), Infinitive (to + V1) र Participle का परीक्षा नियम",
    titleEn: "Gerunds, Infinitives & Participles: High-Frequency Exam & IELTS Traps",
    prefix: "English Grammar 10: Gerunds & Infinitives",
    lessonNe: [
      p(
        "SEE, NEB ११/१२, र IELTS मा विद्यार्थीले सबैभन्दा धेरै अङ्क गुमाउने स्थान **Gerund (`V-ing`), To-Infinitive (`to + V1`), र Bare Infinitive (`V1` मात्र)** हो। एउटै वाक्यमा कहिले *'stop smoking'* र कहिले *'stop to smoke'* लेख्नुपर्छ — यी दुवैको अर्थ आकाश–जमिन फरक छ!",
      ),
      table(
        ["निर्णायक क्रिया / संरचना", "लाग्ने रूप", "सही उदाहरण (नेपाली अर्थसहित)"],
        [
          [
            "**enjoy, avoid, admit, deny, mind, finish, suggest, keep, practice**",
            "**Gerund (`V-ing`)**",
            "He avoided **meeting** me. / Would you mind **opening** the door?",
          ],
          [
            "**Prepositions + look forward to, used to, accustomed to, capable of**",
            "**Gerund (`V-ing`)**",
            "I look forward to **hearing** from you. (`to hear` गलत!)",
          ],
          [
            "**decide, hope, agree, refuse, manage, expect, promise, want**",
            "**To-Infinitive (`to + V1`)**",
            "She refused **to sign** the contract.",
          ],
          [
            "**let, make (active), had better, would rather, Modal verbs**",
            "**Bare Infinitive (`V1`)**",
            "Let him **go**. / You had better **leave** now. (Passive: He was made **to** leave!)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Non-finite verbs**—**Gerunds (`V-ing` acting as nouns)**, **To-Infinitives (`to + V1`)**, **Bare Infinitives (`V1`)**, and **Participles**—power concise, accurate English and feature heavily in SEE/NEB sentence completion and IELTS Grammar.",
      ),
      table(
        ["Verb / Construction Pattern", "Required Form", "Model Example & Trap"],
        [
          [
            "`enjoy, avoid, deny, finish, mind, suggest, postpone, can't help`",
            "**Gerund (`V-ing`)**",
            "Would you mind **waiting** five minutes? (Never *to wait*)",
          ],
          [
            "`look forward to, be used to, object to, in addition to`",
            "**Gerund (`V-ing`)**",
            "`to` is a **preposition** here -> *I am used to **waking** up early.*",
          ],
          [
            "`agree, decide, expect, manage, offer, refuse, seem, fail`",
            "**To-Infinitive (`to + V1`)**",
            "They managed **to complete** the bridge ahead of schedule.",
          ],
          [
            "`make, let, had better, would rather, help` (active)",
            "**Bare Infinitive (`V1`)**",
            "The coach made us **run** 5 km. (Passive: *We were made **to run** 5 km.*)",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**Remember / Forget / Stop / Try — अर्थ नै बदलिने ४ जादुयी क्रिया!**\n१) *'I stopped **to smoke**'* = चुरोट खान बाटोमा रोकिएँ (उद्देश्य); *'I stopped **smoking**'* = चुरोट खाने बानी नै छोडिदिएँ! २) *'Remember **to lock**'* = भविष्यको काम नबिर्सनु; *'I remember **locking** it'* = पहिले ताल्चा लगाइसकेको सम्झना छ।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Meanings Shift Completely with `stop`, `remember`, `forget`, and `regret`!**\nCompare: *'She forgot **to post** the letter'* (she never mailed it) vs *'She will never forget **meeting** the poet'* (she remembers a past event). Similarly, *'We regret **to inform** you...'* (bad news now) vs *'I regret **not studying** harder'* (past remorse).",
      ),
    ],
    exampleNe: [
      p("**अभ्यास:** तलका प्रचलित परीक्षा त्रुटिहरू सच्याउनुहोस्:"),
      step(
        1,
        "**अशुद्ध:** *I am looking forward to **meet** you next week.* -> `to` यहाँ Preposition भएकाले **शुद्ध:** *I am looking forward to **meeting** you next week.*",
      ),
      step(
        2,
        "**अशुद्ध:** *You had better **to consult** a doctor.* -> `had better` पछि Bare Infinitive लाग्छ। **शुद्ध:** *You had better **consult** a doctor.*",
      ),
      step(
        3,
        "**Dangling Participle सुधार:** *'Walking down the street, a temple was seen'* गलत -> **शुद्ध:** *'Walking down the street, **I** saw a temple.'*",
      ),
    ],
    exampleEn: [
      p("**Problem:** Fix these high-frequency Gerund, Bare Infinitive, and Participle traps."),
      step(
        1,
        "Wrong: *I look forward to **see** you.* -> Fixed: *I look forward to **seeing** you.* (`to` is a preposition inside `look forward to`).",
      ),
      step(
        2,
        "Wrong: *You had better **to revise** tonight.* -> Fixed: *You had better **revise** tonight.* (`had better` takes bare infinitive `V1`).",
      ),
      step(
        3,
        "Dangling Participle Fix: *'Opening the door, the cat jumped out'* implies the cat opened it; fix the subject -> *'Opening the door, **Ramesh** saw the cat jump out.'*",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          'तलको वाक्यका लागि व्याकरणिक रूपले शुद्ध विकल्प छान्नुहोस्: *"She isn\'t used to ______ in noisy traffic, and her boss made her ______ late."*',
        ),
      ],
      en: [
        p(
          'Choose the grammatically accurate pair to complete the sentence: *"She isn\'t used to ______ in noisy traffic, and her boss made her ______ late."*',
        ),
      ],
      options: [
        opt("A", "driving / stay", "driving / stay"),
        opt("B", "drive / to stay", "drive / to stay"),
        opt("C", "driving / to stay", "driving / to stay"),
        opt("D", "drive / stay", "drive / stay"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "`be used to` (बानी पर्नु) पछि `V-ing` आउँछ र active `make + object` पछि `to` बिनाको `V1` आउँछ।",
            en: "`be used to` requires a gerund (`V-ing`), and active `make + person` takes a bare infinitive without `to`.",
          },
          C: {
            ne: "`her boss made her...` Active voice भएकाले `to stay` होइन, `stay` मात्र लाग्छ।",
            en: "Active causative `make` takes the bare infinitive `stay`, though passive `was made` would take `to stay`.",
          },
          D: {
            ne: "`isn't used to` पछि `drive` होइन, Gerund `driving` अनिवार्य हुन्छ।",
            en: "Unlike past habit `used to + V1`, `be used to` means accustomed to and takes `driving`.",
          },
        }),
      },
    },
  },
  {
    parentCode: "eng-g-clauses-tags",
    code: "eng-t11-phrasal-verbs-idioms-collocations-fluency",
    titleNe: "अंग्रेजी शब्दभण्डार ११: Phrasal Verbs, Idioms र Collocations (IELTS र परीक्षा विशेष)",
    titleEn: "High-Yield Phrasal Verbs, Idioms & Collocations for Exams & IELTS",
    prefix: "English Vocabulary 11: Phrasal Verbs & Idioms",
    lessonNe: [
      p(
        "अंग्रेजी परीक्षा, IELTS Writing/Speaking र लोकसेवा अंग्रेजीमा एउटै मूल क्रिया (*give, put, call, take, look*) सँग फरक Preposition जोडिँदा पूरै नयाँ अर्थ बन्छ — यिनै **Phrasal Verbs** र स्वाभाविक शब्द जोडी (**Collocations**) ले साधारण र प्रभावशाली अंग्रेजीबीचको फरक बनाउँछन्!",
      ),
      table(
        ["उच्च-उपयोगी Phrasal Verb", "सही अर्थ", "दैनिक/परीक्षा वाक्य"],
        [
          [
            "**call off** vs **put off**",
            "**cancel** (रद्द गर्नु) vs **postpone** (सार्नु)",
            "They **called off** the strike (cancelled) vs **put off** the exam (delayed).",
          ],
          [
            "**give up** vs **give in**",
            "हार्नु / बानी छोड्नु vs दबाबमा **झुक्नु**",
            "Never **give up** hope; the committee refused to **give in** to threats.",
          ],
          [
            "**look up to** vs **look down on**",
            "आदर गर्नु vs हेय दृष्टिले हेर्नु",
            "Youngsters **look up to** honest mentors.",
          ],
          [
            "**turn down** vs **bring up**",
            "अस्वीकार गर्नु (reject) vs विषय उठाउनु / हुर्काउनु",
            "She **turned down** the offer; he **brought up** the budget issue.",
          ],
          [
            "**run out of** vs **come across**",
            "सकिनु vs अचानक भेटिनु/पाइनु",
            "We **ran out of** ink; I **came across** an old diary.",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Phrasal verbs** (verb + particle) and **natural collocations** (words that habitually belong together) elevate IELTS/TOEFL lexical resource scores and dominate competitive English fill-in-the-blank questions.",
      ),
      table(
        ["Phrasal Verb / Idiom", "Exact Meaning", "Natural Context Example"],
        [
          [
            "**put off** vs **call off**",
            "**postpone** vs **cancel completely**",
            "Rain forced them to **put off** the match until Sunday.",
          ],
          [
            "**get over** vs **put up with**",
            "**recover from** vs **tolerate patiently**",
            "It took weeks to **get over** the flu; we can't **put up with** delays.",
          ],
          [
            "**break down** vs **break out**",
            "stop working / collapse vs erupt suddenly (fire/war/disease)",
            "Our bus **broke down** in Muglin; wildfires **broke out** in March.",
          ],
          [
            "**burn the midnight oil** / **bite the bullet**",
            "study/work late into night / endure tough duty bravely",
            "Students **burn the midnight oil** before NEB finals.",
          ],
          [
            "**Key Exam Collocations**",
            "`make` effort/mistake; `do` homework/research; `heavy` traffic/rain",
            "She **made** rapid progress after **doing** extra research.",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**प्राकृतिक Collocations — नेपालीबाट सोझै अनुवाद गर्दा हुने गल्ती:**\nनेपालीमा 'अपराध गर्नु' वा 'निर्णय लिनु' भने पनि अंग्रेजीमा सधैँ **commit** a crime (*do a crime* होइन!), **make** a decision / mistake (*do a decision* होइन!), **heavy** rain (*strong rain* होइन!), र **strong** tea/coffee प्रयोग हुन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Separable vs Inseparable Pronoun Rule:**\nWith separable phrasal verbs (`turn off`, `pick up`, `call off`), a **pronoun object MUST sit in the middle**: say *'Call **it** off'* or *'Pick **him** up'* — NEVER *'Call off it'*!",
      ),
    ],
    exampleNe: [
      p("**उदाहरण:** वाक्यमा सही Phrasal Verb, सर्वनाम स्थान र Collocation भर्नुहोस्:"),
      step(
        1,
        "*The board decided to ______ the meeting until next Monday due to the strike.* -> सार्ने अर्थमा **put off** (स्थायी रद्द भएको भए `call off`)।",
      ),
      step(2, "*Please turn the radio off -> Pronoun 'it' राख्दा:* **Turn it off** (मध्यभागमा राख्नु अनिवार्य)।"),
      step(
        3,
        "*After working hard, she ______ a rare manuscript.* -> संयोगवश फेला पार्नु = **came across** (र *'made a discovery'* सही collocation हो)।",
      ),
    ],
    exampleEn: [
      p("**Problem:** Contrast `put off` vs `call off`, pronoun placement, and verb collocations."),
      step(
        1,
        "*Because the hall flooded, organizers had to **put off** the seminar until May.* (`put off` = postpone; `call off` = cancel entirely).",
      ),
      step(
        2,
        "Pronoun placement: Replace *the form* in *'Fill out the form'* -> *'Fill **it** out'* (never *Fill out it*).",
      ),
      step(
        3,
        "Collocation contrast: We **do** homework and research, **make** mistakes and progress, **commit** fraud, and face **heavy** traffic.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p("कुन वाक्यमा **Phrasal Verb** र **Collocation** को प्रयोग व्याकरण तथा अर्थ दुवै दृष्टिले शतप्रतिशत सही छ?"),
      ],
      en: [
        p(
          "Which sentence uses both a **phrasal verb** (including pronoun placement) and a **natural English collocation** accurately?",
        ),
      ],
      options: [
        opt(
          "A",
          "Because of heavy rain, the principal decided to put the picnic off until next Friday.",
          "Because of heavy rain, the principal decided to put the picnic off until next Friday.",
        ),
        opt(
          "B",
          "Because of strong rain, the principal decided to call off it until next Friday.",
          "Because of strong rain, the principal decided to call off it until next Friday.",
        ),
        opt(
          "C",
          "She did several small mistakes before she looked down to her mentor.",
          "She did several small mistakes before she looked down to her mentor.",
        ),
        opt(
          "D",
          "We must commit all our homework before the engine breaks out on the highway.",
          "We must commit all our homework before the engine breaks out on the highway.",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "`strong rain` को सट्टा `heavy rain` सही collocation हो, र `call off it` गलत क्रम हो (`call it off` हुनुपर्छ)।",
            en: "`heavy rain` is the standard collocation (not *strong rain*), and pronouns go before `off` (`call it off`).",
          },
          C: {
            ne: "`do mistakes` होइन `make mistakes` हुन्छ, र आदर गर्न `look up to` लाग्छ (`look down on` = हेप्नु)।",
            en: "English uses *make mistakes* (not *do*) and *look up to* for admiration.",
          },
          D: {
            ne: "Homework मा `do` लाग्छ (`commit` होइन) र गाडी बिग्रन `break down` लाग्छ (`break out` होइन)।",
            en: "We *do* homework (not *commit*), and vehicles *break down* (fires/wars *break out*).",
          },
        }),
      },
    },
  },
];

export async function seedNeb11Wave18Topics(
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
    NEB11_WAVE18_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedNeb12Wave18Topics(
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
    NEB12_WAVE18_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedBachelorWave18Topics(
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
    BACHELOR_WAVE18_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedEnglishWave18Topics(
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
    ENGLISH_WAVE18_TOPICS,
    stats,
    existingTitles,
  );
}

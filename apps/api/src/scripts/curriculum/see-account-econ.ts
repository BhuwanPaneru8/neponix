import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  list,
  m,
  opt,
  p,
  publishItemIfMissing,
  type SeedStats,
  type StaffPool,
  step,
  table,
  whyWrong,
} from "./helpers.js";

export async function seedSeeAccountEcon(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const n = (code: string) => {
    const id = nodes.get(code);
    if (!id) throw new Error(`Missing account/econ node: ${code}`);
    return id;
  };
  const pub = (
    nodeCode: string,
    role: "lesson" | "note" | "example" | "practice",
    item: Parameters<typeof publishItemIfMissing>[4],
  ) => publishItemIfMissing(content, people, n(nodeCode), role, item, stats, existingTitles);

  // ── Optional Accountancy: Chapters 1–16 Highlights & Core Practicals ───────
  await pub("acc-01-office-management", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Acc 01 Lesson: Office Procedure, Tippani & Report Writing" },
    body: {
      ne: [
        list([
          "**कार्यालय कार्यविधि:** चिठीपत्र दर्ता-चलानी (Registration & Dispatch), टिप्पणी (Tippani) लेखन र प्रतिवेदन (Report) तयारी यसअन्तर्गत पर्दछन्।",
          "**टिप्पणी (Tippani):** नीतिगत निर्णयका लागि तल्लो तहबाट प्रमाण र रायसहित उच्च अधिकारीसमक्ष पेस गरिने लिखित प्रस्ताव हो।",
        ]),
      ],
      en: [
        list([
          "**Office Procedures:** Proper handling of incoming mail registration (*Darta*), outgoing dispatch (*Chalani*), *Tippani* memos, and formal organizational reports.",
          "**Tippani:** A written analytical note initiated by subordinate staff presenting facts, rules, and recommendations to senior authorities for administrative decision-making.",
        ]),
      ],
    },
  });

  await pub("acc-02-filing-indexing", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Acc 02 Lesson: Alphabetical, Numerical & Horizontal/Vertical Filing" },
    body: {
      ne: [
        p(
          "भविष्यमा आवश्यक परेको बेला कागजात तुरुन्त फेला पार्न गरिने व्यवस्थित भण्डारण **फाइलिङ** र फाइलको स्थान देखाउने निर्देशिका **अनुक्रमणिका (Indexing)** हो। नेपालका सरकारी कार्यालयमा प्रायः विषयगत र वर्णानुक्रमिक मिसिल फाइलिङ प्रयोग गरिन्छ।",
        ),
      ],
      en: [
        p(
          "**Filing** systematically preserves records for quick retrieval, while **Indexing** acts as a locator guide (card index, strip index, or computer database). Modern offices prefer vertical suspension filing arranged alphabetically, numerically, geographically, or by subject.",
        ),
      ],
    },
  });

  await pub("acc-03-bank-insurance", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Acc 03 Lesson: Cheques, Types of Banks, Life & Non-Life Insurance" },
    body: {
      ne: [
        list([
          "**नेपालका बैंक वर्ग (NRB ऐन):** 'क' वाणिज्य बैंक, 'ख' विकास बैंक, 'ग' वित्त कम्पनी र 'घ' लघुवित्त वित्तीय संस्था।",
          "**चेकका प्रकार:** बाहक चेक (Bearer), आदेश चेक (Order) र रेखांकित चेक (Crossed cheque — खातामा मात्र जम्मा हुने, अधिक सुरक्षित)।",
          "**बिमा:** जीवन बिमा (निश्चित अवधि वा मृत्युमा भुक्तानी) र निर्जीवन बिमा (आगलागी, सामुद्रिक, सवारी क्षतिपूर्ति)।",
        ]),
      ],
      en: [
        list([
          "**Banking Classes (Nepal Rastra Bank):** Class A (Commercial), Class B (Development), Class C (Finance Companies), Class D (Microfinance), supervised by the Central Bank (**NRB**).",
          "**Cheques:** Bearer (payable to holder), Order (payable to named payee/endorsee), and **Crossed Cheque** (two parallel lines restricting payment to a bank account for security).",
          "**Insurance:** Transfers financial risk—**Life Insurance** guarantees payout upon maturity or death, whereas **Non-Life Insurance** indemnifies actual fire, marine, or motor loss.",
        ]),
      ],
    },
  });

  await pub("acc-04-tax", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Acc 04 Lesson: Direct vs Indirect Tax & Nepal VAT (13%)" },
    body: {
      ne: [
        p(
          "**प्रत्यक्ष कर** (आयकर, सम्पत्ति कर) जसले तिर्छ भार पनि उसैमा पर्छ। **अप्रत्यक्ष कर** (मूल्य अभिवृद्धि कर VAT १३%, भन्सार, अन्तःशुल्क) को भार अन्तिम उपभोक्तामा सरिन्छ।",
        ),
      ],
      en: [
        p(
          "**Direct Taxes** (Income Tax, Property Tax) are paid directly by the person bearing the burden. **Indirect Taxes** (13% Value Added Tax / VAT, Customs Duty, Excise Duty) are passed forward to final consumers.",
        ),
      ],
    },
  });

  await pub("acc-05-business-accounting", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Acc 05 Lesson: Trial Balance & Accounting Principles" },
    body: {
      ne: [
        p(
          "दोहोरो स्रेस्ता प्रणालीअनुसार खाताका प्रत्येक प्रविष्टिको गणितीय शुद्धता जाँच्न बनाइने सूची **परीक्षण सन्तुलन (Trial Balance)** हो। सम्पत्ति र खर्च डेबिट (Dr.) पक्षमा तथा दायित्व, पुँजी र आम्दानी क्रेडिट (Cr.) पक्षमा राखिन्छ।",
        ),
      ],
      en: [
        p(
          "Under the Double-Entry System, a **Trial Balance** summarizes debit and credit ledger balances at period-end to verify arithmetic accuracy: **Assets & Expenses $\\to$ Debit**, while **Liabilities, Capital & Revenues $\\to$ Credit**.",
        ),
      ],
    },
  });

  // Detailed Chapter 6: Bank Reconciliation Statement (SEE core numerical)
  await pub("acc-06-bank-reconciliation", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Acc 06 Lesson: Bank Reconciliation Statement (BRS) Rules & Format" },
    body: {
      ne: [
        p(
          "व्यवसायले राख्ने **नगद पुस्तिका (Cash Book)** र बैंकले दिने **पास बुक (Pass Book)** को मौज्दात समय-अन्तर (Timing differences) र गल्तीका कारण नमिल्दा मिलाप गर्न बनाइने विवरण **बैंक हिसाब मिलान विवरण (BRS)** हो।",
        ),
        table(
          ["कारोबार / कारण", "नगद पुस्तिकाबाट सुरु गर्दा (Dr. Balance)", "पास बुकबाट सुरु गर्दा (Cr. Balance)"],
          [
            ["चेक जारी तर भुक्तानी नभएको", "जोड्नुहोस् (Add)", "घटाउनुहोस् (Less)"],
            ["चेक जम्मा तर सङ्कलन नभएको", "घटाउनुहोस् (Less)", "जोड्नुहोस् (Add)"],
            ["बैंकले ब्याज दिएको (नगदमा नलेखिएको)", "जोड्नुहोस् (Add)", "घटाउनुहोस् (Less)"],
            ["बैंक सेवा शुल्क काटेको (नगदमा नलेखिएको)", "घटाउनुहोस् (Less)", "जोड्नुहोस् (Add)"],
          ],
          "BRS समायोजन नियम तालिका",
        ),
        callout(
          "commonMistake",
          "बैंक शुल्क (Bank Charges) ले पास बुक घटाएको हुन्छ — त्यसैले नगद पुस्तिका (Cash Book) बाट सुरु गर्दा पास बुकसँग मिलाउन बैंक शुल्क सधैँ **घटाउनुपर्छ**।",
        ),
      ],
      en: [
        p(
          "A **Bank Reconciliation Statement (BRS)** reconciles differences between the Cash Book bank column and the bank Pass Book caused by timing gaps, bank-only entries, and recording errors.",
        ),
        table(
          [
            "Reconciling Item",
            "Starting with Cash Book (Favourable Dr.)",
            "Starting with Pass Book (Favourable Cr.)",
          ],
          [
            ["Cheques issued but not presented", "**Add** (bank balance is still higher)", "**Less**"],
            ["Cheques deposited but not collected", "**Less** (bank balance has not risen yet)", "**Add**"],
            ["Interest allowed / direct customer deposit", "**Add** (pass book is higher)", "**Less**"],
            ["Bank charges / dishonoured cheques", "**Less** (pass book is lower)", "**Add**"],
          ],
          "Standard SEE BRS Add / Less Rules",
        ),
        callout(
          "commonMistake",
          "Bank charges reduce the Pass Book balance; therefore, starting from the Cash Book balance requires subtracting (Less) bank charges—never adding them.",
        ),
      ],
    },
  });

  await pub("acc-06-bank-reconciliation", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Acc 06 Example: Reconciling Cash Book Rs. 200 to Pass Book" },
    body: {
      ne: [
        p(
          "राम एण्ड सन्सको नगद पुस्तिका मौज्दात रु. २०० छ: जम्मा तर असुल नभएको चेक रु. १,५००; जारी तर भुक्तानी नभएको चेक रु. २,५००; बैंक शुल्क रु. २००; बैंक ब्याज रु. १००; ग्राहकको सिधै जम्मा रु. ७००। पास बुक मौज्दात निकाल्नुहोस्।",
        ),
        step(1, "सुरु मौज्दात (Cash Book): रु. २००"),
        step(
          2,
          "जोड्ने (Add): जारी तर भुक्तानी नभएको (२,५००) + बैंक ब्याज (१००) + सिधै जम्मा (७००) = रु. ३,३०० $\\implies$ जम्मा रु. ३,५००",
        ),
        step(3, "घटाउने (Less): जम्मा तर असुल नभएको (१,५००) + बैंक शुल्क (२००) = रु. १,७००"),
        step(4, "पास बुक अनुसारको मौज्दात $= 3500 - 1700 = \\text{रु. } 1,800$।"),
      ],
      en: [
        p(
          "Cash Book balance is Rs. 200. Cheques deposited not collected: Rs. 1,500; Cheques issued not presented: Rs. 2,500; Bank charges: Rs. 200; Interest allowed: Rs. 100; Direct deposit by customer: Rs. 700. Find Pass Book balance.",
        ),
        step(1, "Balance as per Cash Book = Rs. $200$."),
        step(
          2,
          "Add: Cheques issued not presented ($2,500$) + Bank interest ($100$) + Direct customer deposit ($700$) = Rs. $3,300 \\implies$ Subtotal Rs. $3,500$.",
        ),
        step(3, "Less: Cheques deposited not collected ($1,500$) + Bank charges ($200$) = Rs. $1,700$."),
        step(4, "Balance as per Pass Book = $3,500 - 1,700 = \\text{Rs. } 1,800$."),
      ],
    },
  });

  await pub("acc-06-bank-reconciliation", "practice", {
    kind: "question",
    questionType: "numeric",
    meta: { title: "SEE Acc 06 Numeric: Computing Pass Book Balance", marks: 2, difficulty: 2 },
    body: {
      ne: [
        p(
          "नगद पुस्तिकाको मौज्दात रु. ५,००० छ। जारी तर प्रस्तुत नभएको चेक रु. २,००० र जम्मा तर सङ्कलन नभएको चेक रु. १,२०० मात्र फरक छन् भने पास बुक मौज्दात कति रुपैयाँ हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Cash Book balance is Rs. 5,000. Cheques issued not presented are Rs. 2,000 and cheques deposited not cleared are Rs. 1,200. What is the Pass Book balance (in Rs.)?",
        ),
      ],
    },
    answer: {
      type: "numeric",
      value: 5800,
      tolerance: 0.5,
      unit: "Rs.",
      explanation: {
        ne: [p("$5000 + 2000 - 1200 = \\text{रु. } 5,800$।")],
        en: [p("$5000 + 2000 - 1200 = \\text{Rs. } 5,800$")],
      },
    },
  });

  await pub("acc-07-accounting-errors", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Acc 07 Lesson: Accounting Errors & Suspense Account" },
    body: {
      ne: [
        p(
          "परीक्षण सन्तुलनमा प्रकट हुने एकपक्षीय त्रुटि (जस्तै जोड्ने गल्ती, गलत पक्षमा चढाउनु) सच्याउन अस्थायी **उचन्त खाता (Suspense A/c)** खोलिन्छ भने दुवै पक्षमा असर नगर्ने सैद्धान्तिक वा छुटेको गल्ती सच्याउन साधारण जर्नल प्रविष्टि गरिन्छ।",
        ),
      ],
      en: [
        p(
          "Errors not caught by a Trial Balance include errors of omission, commission, principle, and compensating errors. One-sided posting or casting errors create an imbalance temporarily bridged using a **Suspense Account** until rectified.",
        ),
      ],
    },
  });

  await pub("acc-08-final-accounts", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Acc 08 Lesson: Trading A/c, P&L A/c & Balance Sheet" },
    body: {
      ne: [
        list([
          "**व्यापार खाता (Trading Account):** सुरु मौज्दात, खरिद, प्रत्यक्ष खर्च (ज्याला, ढुवानी) र बिक्रीबाट **कुल नाफा/नोक्सान (Gross Profit/Loss)** निकाल्छ।",
          "**नाफा-नोक्सान खाता (P&L Account):** तलब, भाडा, ह्रास जस्ता अप्रत्यक्ष खर्च समायोजन गरी **खुद नाफा/नोक्सान (Net Profit/Loss)** निकाल्छ।",
          "**वासलात (Balance Sheet):** आर्थिक वर्षको अन्त्यमा पुँजी/दायित्व र सम्पत्तिको वित्तीय अवस्था ($Assets = Capital + Liabilities$) देखाउने विवरण हो।",
        ]),
      ],
      en: [
        list([
          "**Trading Account:** Matches Opening Stock, Net Purchases, and Direct Expenses (wages, carriage inward) against Net Sales and Closing Stock to find **Gross Profit**.",
          "**Profit & Loss Account:** Deducts indirect office, selling, and financial expenses (plus closing adjustments like depreciation and outstanding salary) to find **Net Profit**.",
          "**Balance Sheet:** Statement of financial position on closing date verifying **Total Assets = Capital (+ Net Profit − Drawings) + Liabilities**.",
        ]),
      ],
    },
  });

  await pub("acc-09-govt-accounting", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Acc 09–16 Guide: Nepal New Government Accounting & Oversight Bodies" },
    body: {
      ne: [
        list([
          "**नयाँ लेखा प्रणाली र एकल कोष खाता (TSA):** नेपालमा वि.सं. २०१८ देखि लागू दोहोरो स्रेस्ता आधारित सरकारी लेखा प्रणालीमा **AGF (Auditor General Form)** फारम, **CGAS** र स्थानीय तहमा **SuTRA** प्रयोग गरिन्छ।",
          "**सरकारी लेखाका मुख्य उप-प्रणाली:** राजस्व लेखा (१०), सरकारी खर्च लेखा — बैंक नगदी किताब र बजेट हिसाब (११), जिन्सी लेखा — माग फारम/दाखिला/खर्च (१२), र धरौटी लेखा (१३)।",
          "**प्रमुख संवैधानिक र नियमन निकाय:** **महालेखापरीक्षकको कार्यालय (OAG)** ले अन्तिम लेखापरीक्षण गर्छ; **महालेखा नियन्त्रक कार्यालय (FCGO)** ले कोष निकासा र आन्तरिक लेखापरीक्षण गर्छ; **नेपाल राष्ट्र बैंक (NRB)** सरकारको बैंकर हो।",
        ]),
      ],
      en: [
        list([
          "**New Accounting System & Digital Gov-Accounting:** Nepal's double-entry cash-based public system uses standardized **म.ले.प. फा.नं. (AGF)** forms alongside **TSA** (Treasury Single Account), **CGAS** (federal/provincial), and **SuTRA** (municipalities).",
          "**Core Government Subsystems (Ch 10–13):** Revenue accounting, Expenditure & Bank Cash Book/Budget Sheet, Store Inventory (*Jinsi* — requisition & issue forms), and Security Deposit (*Dharauti*) accounts.",
          "**Oversight Agencies (Ch 14–16):** **Office of the Auditor General (OAG)** performs constitutional final external audit; **FCGO** handles treasury release and internal audit; **Nepal Rastra Bank** acts as central government banker.",
        ]),
      ],
    },
  });

  // ── Optional Economics: Units 1–6 (Aligned with Class 10 Master Sheet) ──────
  await pub("econ-01-basic-concepts", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Econ 01 Lesson: Scarcity, Choice, Opportunity Cost & Macro Variables" },
    body: {
      ne: [
        list([
          "**दुर्लभता र छनौट (रोबिन्स):** मानव आवश्यकता असीमित र साधन सीमित (दुर्लभ) भएकाले वैकल्पिक प्रयोगबिच छनौट गर्नुपर्छ।",
          "**अवसर लागत (Opportunity Cost):** एउटा विकल्प छान्दा त्याग्नुपरेको दोस्रो उत्तम विकल्पको मूल्य नै अवसर लागत हो।",
          "**समष्टिगत चलहरू:** कुल गार्हस्थ्य उत्पादन (**GDP** — देशको सीमाभित्र उत्पादित अन्तिम वस्तु/सेवा मूल्य), कुल राष्ट्रिय उत्पादन (**GNP** = GDP + विदेशबाट खुद आय), मुद्रास्फीति र बेरोजगारी।",
        ]),
      ],
      en: [
        list([
          "**Scarcity & Choice:** Because human wants are unlimited while productive resources are scarce and have alternative uses, every economy chooses *what, how, and for whom* to produce.",
          "**Opportunity Cost:** The value of the next best foregone alternative when making an economic choice.",
          "**Macroeconomic Variables:** **GDP** (final output value produced within domestic borders in one year), **GNP** ($\\text{GDP} + \\text{Net Factor Income from Abroad}$), CPI/Inflation, and Employment rate.",
        ]),
      ],
    },
  });

  await pub("econ-02-microeconomics", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Econ 02 Lesson: Revenue, Cost Curves & Market Pricing" },
    body: {
      ne: [
        m(
          "TR = P \\times Q, \\qquad AR = \\frac{TR}{Q} = P, \\qquad MR = \\frac{\\Delta TR}{\\Delta Q}, \\qquad TC = TFC + TVC",
        ),
        p(
          "पूर्ण प्रतिस्पर्धा बजार (Perfect Competition) मा धेरै क्रेता-विक्रेता र समरूप वस्तु हुँदा फर्म मूल्य स्वीकारक (Price taker, $AR = MR$) हुन्छ। एकाधिकार (Monopoly) मा एउटै मात्र विक्रेता भई मूल्य नियन्त्रण रहन्छ ($AR > MR$)।",
        ),
      ],
      en: [
        m(
          "TR = P \\times Q, \\qquad AR = \\frac{TR}{Q} = P, \\qquad MR = \\frac{\\Delta TR}{\\Delta Q}, \\qquad TC = TFC + TVC",
        ),
        p(
          "Under **Perfect Competition** (many buyers/sellers, homogeneous product), firms are price takers ($P = AR = MR$). Under **Monopoly** (single seller, barriers to entry), the firm is a price maker with downward-sloping demand ($AR > MR$). Factor pricing covers Rent, Wages, Interest, and Profit.",
        ),
      ],
    },
  });

  await pub("econ-03-macroeconomics", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Econ 03 Lesson: Public Finance & International Trade" },
    body: {
      ne: [
        p(
          "सरकारी वित्तअन्तर्गत सरकारी खर्च (चालु र पुँजीगत), राजस्व (कर र गैर-कर) र बजेट (सन्तुलित, बचत र घाटा बजेट) पर्दछन्। अन्तर्राष्ट्रिय व्यापारमा नेपालको निर्यातभन्दा आयात उच्च रहँदा व्यापार घाटा (Trade Deficit) बढेको छ।",
        ),
      ],
      en: [
        p(
          "**Public Finance** studies government expenditure (recurrent & capital), tax/non-tax revenue, and fiscal budgets. **International Trade** promotes comparative advantage, though Nepal faces persistent trade deficits requiring import substitution and export diversification.",
        ),
      ],
    },
  });

  await pub("econ-04-development", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Econ 04–05 Lesson: Human Development & Economy of Nepal" },
    body: {
      ne: [
        list([
          "**विकास सूचकाङ्क:** आर्थिक वृद्धि मात्र नभई **HDI** (आयु, शिक्षा र प्रतिव्यक्ति आय) ले जीवनस्तर मापन गर्छ।",
          "**नेपाली अर्थतन्त्रका ४ खम्बा:** **कृषि** (अधिकांश जनसङ्ख्या आश्रित तर निर्वाहमुखी), **उद्योग** (ऊर्जा र पुँजी अभाव), **पर्यटन** (हिमाल, सगरमाथा, लुम्बिनी — विदेशी मुद्राको प्रमुख स्रोत), र **वैदेशिक रोजगारी** (विप्रेषण/Remittance ले अर्थतन्त्र धानिएको तर दक्ष जनशक्ति पलायनको चुनौती)।",
        ]),
      ],
      en: [
        list([
          "**Economic Growth vs Development:** Growth measures higher real GDP; Development adds human welfare measured via the **Human Development Index (HDI)** (health, education, decent income).",
          "**Four Pillars of Nepal's Economy (Unit 5):** **Agriculture** (backbone of employment, needs irrigation/modernisation), **Industry**, **Tourism** (high foreign-exchange potential via heritage & Himalayan trekking), and **Foreign Employment** (major remittance inflow vs brain/labour drain).",
        ]),
      ],
    },
  });

  await pub("econ-06-quantitative", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Econ 06 Lesson: Data Diagrams & Central Tendency" },
    body: {
      ne: [
        p(
          "अर्थशास्त्रमा तथ्याङ्कलाई स्तम्भ-चित्र (Bar Diagram), वृत्त-चित्र (Pie Chart) र बारम्बारता बहुभुजद्वारा प्रस्तुत गरी मध्यक ($\\bar{X} = \\frac{\\sum X}{N}$), मध्यका ($M_d$) र रीत ($M_o$) मार्फत विश्लेषण गरिन्छ।",
        ),
      ],
      en: [
        p(
          "Economic data is presented clearly via simple/subdivided Bar Diagrams and Pie Charts ($360^\\circ$ sector angles), and summarized via **Mean** ($\\bar{X}$), **Median** ($M_d$), and **Mode** ($M_o$).",
        ),
      ],
    },
  });

  await pub("econ-02-microeconomics", "practice", {
    kind: "question",
    questionType: "mcq",
    meta: { title: "SEE Econ 02 MCQ: Total Cost Identity", marks: 1, difficulty: 1 },
    body: {
      ne: [p("कुल लागत (Total Cost, $TC$) भन्नाले कुन-कुन लागतको योगफल बुझिन्छ ?")],
      en: [p("Total Cost ($TC$) at any positive level of output equals:")],
      options: [
        opt(
          "a",
          "कुल स्थिर लागत ($TFC$) + कुल परिवर्तनीय लागत ($TVC$)",
          "Total Fixed Cost ($TFC$) + Total Variable Cost ($TVC$)",
        ),
        opt("b", "औसत लागत ($AC$) + सीमान्त लागत ($MC$)", "Average Cost ($AC$) + Marginal Cost ($MC$)"),
        opt("c", "कुल आम्दानी ($TR$) - नाफा", "Total Revenue ($TR$) + Fixed Cost"),
        opt("d", "$TVC - TFC$", "$TVC - TFC$"),
      ],
    },
    answer: {
      type: "mcq",
      correct: "a",
      whyWrong: whyWrong({
        b: {
          ne: "$AC$ प्रति एकाइ लागत हो र $MC$ अतिरिक्त एकाइको लागत हो।",
          en: "$AC$ and $MC$ are per-unit/incremental costs, not total sums.",
        },
        c: { ne: "$TR - TC$ नाफा हुन्छ।", en: "Revenue minus cost defines profit." },
        d: { ne: "दुवै लागत जोडिनुपर्छ, घटाइँदैन।", en: "Total cost adds fixed and variable costs." },
      }),
      explanation: {
        ne: [p("$TC = TFC + TVC$; उत्पादन शून्य हुँदा पनि स्थिर लागत $TFC$ रहन्छ।")],
        en: [p("$TC = TFC + TVC$; fixed costs remain positive even at zero output.")],
      },
    },
  });

  const accEconChapterGuides: Array<{
    code: string;
    title: string;
    ne: string[];
    en: string[];
  }> = [
    {
      code: "acc-10-revenue-accounting",
      title: "SEE Acc 10 Lesson: Government Revenue Accounting & Deposit Forms",
      ne: [
        "**सरकारी राजस्व:** कर राजस्व (भन्सार, मूल्य अभिवृद्धि कर, आयकर) र गैर-कर राजस्व (शुल्क, दस्तुर, जरिवाना) देशको सङ्घीय सञ्चित कोषमा जम्मा गरिन्छ।",
        "**नगद र बैंक जम्मा:** संकलित राजस्व सोही दिन वा भोलिपल्ट बैंक भौचरमार्फत राजस्व खातामा दाखिला गरी नगद किताब (AGF 108) र मासिक विवरण अद्यावधिक गरिन्छ।",
      ],
      en: [
        "**Government Revenue Classification:** Direct & indirect tax revenues (income tax, VAT, customs) and non-tax revenues (fees, royalties, fines) flow into the Consolidated Fund.",
        "**Recording & Daily Deposit:** Revenue collected in cash or bank draft is deposited promptly into the government revenue account via bank voucher and posted in daily cash and monthly revenue registers.",
      ],
    },
    {
      code: "acc-11-expenditure-accounting",
      title: "SEE Acc 11 Lesson: Bank Cash Book, Budget Sheet & Expenditure Statement",
      ne: [
        "**बैंक नगदी किताब (AGF 209):** सरकारी कार्यालयको नगद, बैंक, बजेट खर्च र पेस्की कारोबार एकै स्थानमा दर्ता गर्ने मुख्य अभिलेख हो।",
        "**बजेट सिट (AGF 208):** वार्षिक स्वीकृत बजेट, मासिक निकासा, हालसम्मको खर्च र बाँकी बजेट मौज्दात तुलना गरी बजेट सीमा नाघ्न दिँदैन।",
      ],
      en: [
        "**Bank Cash Book (AGF 209):** Multi-column primary book tracking Cash, Bank, Budget Expenditure, Advances, and Miscellaneous balances in every public office.",
        "**Budget Sheet (AGF 208):** Tracks annual budget allocation, cumulative release, expenditure by budget sub-head, and remaining balance to enforce fiscal discipline.",
      ],
    },
    {
      code: "acc-12-store-accounting",
      title: "SEE Acc 12 Lesson: Jinsi (Store) Accounting, Requisition & Issue Ledger",
      ne: [
        "**जिन्सी वर्ग:** खप्ने मालसामान (फर्निचर, कम्प्युटर) र नखप्ने/खर्च भएर जाने मालसामान (कागज, मसी, इन्धन) छुट्टाछुट्टै जिन्सी खातामा राखिन्छ।",
        "**मुख्य फारम:** माग फारम (Requisition Form), खरिद आदेश, दाखिला प्रतिवेदन (Entry Report) र निकासा/खर्च फारममार्फत स्टोर नियन्त्रण गरिन्छ।",
      ],
      en: [
        "**Store Inventory Classes:** Distinguishes **Expendable goods** (stationery, fuel consumed in use) from **Non-expendable fixed property** (furniture, equipment tracked until auction/write-off).",
        "**Control Flow:** Requisition Form $\\to$ Purchase Order $\\to$ Entry Report (*Dakhila*) $\\to$ Issue Voucher (*Kharcha*) recorded cleanly in the Bin Card and Store Ledger.",
      ],
    },
    {
      code: "acc-13-fund-retention",
      title: "SEE Acc 13 Lesson: Retention / Security Deposit (Dharauti) Accounting",
      ne: [
        "**धरौटी (Retention/Deposit):** ठेक्कापट्टा वा बोलपत्र सुरक्षणका लागि आपूर्तिकर्ता वा ठेकेदारबाट लिइने अस्थायी जमानत रकम हो।",
        "**फिर्ता र जफत:** काम सन्तोषजनक सम्पन्न भए धरौटी फिर्ता गरिन्छ; सम्झौता भङ्ग भए सरकारी राजस्वमा जफत (Forfeit) गरी आम्दानी जनाइन्छ।",
      ],
      en: [
        "**Purpose of Retention Money (*Dharauti*):** Temporary security deposits collected from bidders or contractors to guarantee contract performance.",
        "**Settlement Entries:** Refunded to contractor upon satisfactory completion, or forfeited to Government Revenue upon breach of contract.",
      ],
    },
    {
      code: "acc-14-audit",
      title: "SEE Acc 14 Lesson: Internal Control, Internal Audit & Constitutional Audit",
      ne: [
        "**आन्तरिक लेखापरीक्षण:** आर्थिक वर्षभित्रै कोष तथा लेखा नियन्त्रक कार्यालय (DTCO / FCGO) बाट खर्च नियमितता र मितव्ययिता जाँचिन्छ।",
        "**अन्तिम लेखापरीक्षण:** नेपालको संविधानबमोजिम **महालेखापरीक्षकको कार्यालय (OAG)** ले सरकारी आय-व्ययको स्वतन्त्र अन्तिम लेखापरीक्षण गरी बेरुजु औँल्याउँछ।",
      ],
      en: [
        "**Internal Audit:** Conducted periodically within the fiscal year by Treasury Comptroller Offices under FCGO to spot voucher or budget errors early.",
        "**Final External Audit:** Independent constitutional audit by the **Office of the Auditor General (OAG)** verifying legality, regularity, economy, and efficiency of public spending.",
      ],
    },
    {
      code: "acc-15-govt-agencies",
      title: "SEE Acc 15 Lesson: Roles of Ministry of Finance, FCGO & OAG",
      ne: [
        "**अर्थ मन्त्रालय:** राष्ट्रिय बजेट तर्जुमा, राजस्व नीति निर्माण र वैदेशिक सहायता समन्वय गर्छ।",
        "**FCGO र OAG:** महालेखा नियन्त्रक कार्यालय (FCGO) ले कोष निकासा र एकीकृत वित्तीय विवरण तयार गर्छ भने महालेखापरीक्षक (OAG) ले अन्तिम परीक्षण गर्छ।",
      ],
      en: [
        "**Ministry of Finance:** Formulates the national fiscal budget, tax policy, and economic administration.",
        "**FCGO & OAG:** Financial Comptroller General Office (FCGO) manages treasury cash release and TSA reporting; Office of the Auditor General (OAG) audits public accounts independently.",
      ],
    },
    {
      code: "acc-16-it-accounting",
      title: "SEE Acc 16 Lesson: Computerised Accounting, CGAS, TSA & SuTRA",
      ne: [
        "**डिजिटल प्रणाली:** नेपाल सरकारको **TSA** (एकल कोष खाता), **CGAS** (केन्द्र र प्रदेश खर्च प्रणाली), **LMBIS** (बजेट प्रणाली) र स्थानीय तहको **SuTRA** प्रयोगमा छन्।",
        "**कम्प्युटर लेखाका फाइदा:** छिटो प्रतिवेदन, मानवीय जोड-घटाउ गल्ती न्यूनीकरण, रियल-टाइम पारदर्शिता र सुरक्षित डेटा ब्याकअप।",
      ],
      en: [
        "**Nepal Public Financial Platforms:** **TSA** (Treasury Single Account), **CGAS** (Computerised Government Accounting System), **LMBIS** (budget software), and **SuTRA** for local governments.",
        "**Benefits:** Instant trial balance/reports, zero arithmetic posting errors, role-based audit trails, and real-time fiscal transparency.",
      ],
    },
    {
      code: "econ-05-nepal-economy",
      title: "SEE Econ 05 Lesson: Pillars, Potential & Challenges of Nepal's Economy",
      ne: [
        "**प्रमुख क्षेत्र:** कृषि (उत्पादकत्व र सिँचाइ सुधार आवश्यक), जलविद्युत् र पर्यटन (दिगो विदेशी मुद्रा आम्दानी), र विप्रेषण (दक्ष जनशक्ति पलायन न्यूनीकरण आवश्यक)।",
        "**विकास रणनीति:** आयात प्रतिस्थापन, कृषि-उद्योग प्रवर्द्धन, व्यापार घाटा न्यूनीकरण र वित्तीय साक्षरता विस्तार।",
      ],
      en: [
        "**Core Economic Sectors:** Agriculture (needs irrigation and commercial value chains), Hydropower & Tourism (high clean foreign-exchange potential), and Foreign Remittances.",
        "**Structural Priorities:** Narrowing the merchandise trade deficit, promoting export-oriented SMEs, improving infrastructure, and expanding productive domestic jobs.",
      ],
    },
  ];

  for (const guide of accEconChapterGuides) {
    await pub(guide.code, "lesson", {
      kind: "lesson",
      questionType: null,
      answer: null,
      meta: { title: guide.title },
      body: {
        ne: [list(guide.ne)],
        en: [list(guide.en)],
      },
    });
  }
}

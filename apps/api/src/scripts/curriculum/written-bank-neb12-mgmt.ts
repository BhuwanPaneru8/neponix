import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { laq, saq, seedWrittenBankList, vsaq, type WrittenBankSpec } from "./written-bank-helper.js";

type Row = [
  nodeCode: string,
  tier: "vsaq" | "saq" | "laq",
  diff: 1 | 2 | 3 | 4 | 5,
  promptEn: string,
  promptNe: string,
  answerEn: string,
  answerNe: string,
];

function buildSpecs(prefix: string, rows: readonly Row[]): WrittenBankSpec[] {
  return rows.map(([nodeCode, tier, diff, pEn, pNe, aEn, aNe], idx) => {
    const code = `${prefix}-${idx + 1}`;
    if (tier === "vsaq") return vsaq(nodeCode, code, diff, pEn, pNe, aEn, aNe, 2);
    if (tier === "saq") {
      return saq(
        nodeCode,
        code,
        diff,
        pEn,
        pNe,
        aEn,
        aNe,
        [
          { en: "Definition / concept / format", ne: "परिभाषा / अवधारणा / ढाँचा", marks: 2 },
          { en: "Detailed points / accounting treatment", ne: "विस्तृत बुँदा / लेखा प्रक्रिया", marks: 3 },
        ],
        5,
      );
    }
    return laq(
      nodeCode,
      code,
      diff,
      pEn,
      pNe,
      aEn,
      aNe,
      [
        { en: "Introduction / framework", ne: "परिचय / आधार", marks: 2 },
        { en: "Core analysis / full statement", ne: "मुख्य विश्लेषण / पूर्ण विवरण", marks: 4 },
        { en: "Conclusion / evaluation", ne: "निष्कर्ष / मूल्यांकन", marks: 2 },
      ],
      8,
    );
  });
}

const ROWS: Row[] = [
  // ── Accounting (NEB Class 12) ────────────────────────────────────────────────
  [
    "c12-acc-company",
    "vsaq",
    2,
    "Distinguish between Equity Shares and Preference Shares (any two points).",
    "साधारण सेयर र पूर्वाधिकार सेयरबीच दुई भिन्नता लेख्नुहोस्।",
    "Preference shares carry fixed dividend rate and priority in dividend/capital repayment; equity shares have voting rights and variable dividend.",
    "पूर्वाधिकार सेयरमा निश्चित लाभांश र प्राथमिकता हुन्छ; साधारण सेयरमा मताधिकार र परिवर्तनशील लाभांश हुन्छ।",
  ],
  [
    "c12-acc-company",
    "saq",
    3,
    "ABC Ltd. issued 10,000 shares of Rs. 100 each at 10% premium, payable Rs. 40 on application, Rs. 50 (including premium) on allotment, and Rs. 20 on first & final call. Pass journal entries assuming full subscription and receipt.",
    "ABC Ltd. ले रु. १०० दरका १०,००० सेयर १०% प्रिमियममा निष्कासन गर्यो: आवेदनमा रु. ४०, बाँडफाँडमा रु. ५० (प्रिमियमसहित) र अन्तिम कलमा रु. २०। आवश्यक जर्नल प्रविष्टि गर्नुहोस्।",
    "App Bank Dr 4,00,000 To Share App; Share App Dr To Share Capital 4,00,000; Allotment Dr 5,00,000 To Capital 4,00,000 To Securities Premium 1,00,000; Call Dr 2,00,000 To Capital.",
    "आवेदन, बाँडफाँड (प्रिमियमसहित) र अन्तिम कलका जर्नल प्रविष्टिहरू।",
  ],
  [
    "c12-acc-company",
    "laq",
    4,
    "Explain the three activities of a Cash Flow Statement under NFRS (Operating, Investing, and Financing) with two examples of cash inflows and outflows for each.",
    "NFRS अनुसार नगद प्रवाह विवरणका तीन गतिविधिहरू (सञ्चालन, लगानी र वित्तीय) प्रत्येकका दुई–दुई नगद आगमन र बहिर्गमन उदाहरणसहित व्याख्या गर्नुहोस्।",
    "Operating: cash from customers / paid to suppliers, staff, tax. Investing: purchase/sale of PPE, investments. Financing: issue of shares/debentures, loan repayment, dividend paid.",
    "सञ्चालन, लगानी र वित्तीय गतिविधिहरूको विस्तृत व्याख्या र उदाहरण।",
  ],
  [
    "c12-acc-cost",
    "vsaq",
    2,
    "Define Economic Order Quantity (EOQ) and write its formula.",
    "मितव्ययी खरिद परिमाण (EOQ) परिभाषित गरी सूत्र लेख्नुहोस्।",
    "Optimal order size minimizing total ordering and carrying costs: EOQ = √(2AO / C), where A = annual demand, O = ordering cost, C = carrying cost per unit.",
    "EOQ = √(2AO / C)।",
  ],
  [
    "c12-acc-cost",
    "saq",
    3,
    "State four reasons why profit shown by Cost Accounts differs from profit shown by Financial Accounts.",
    "लागत लेखा र वित्तीय लेखाले देखाउने नाफा फरक पर्नुका चार कारण लेख्नुहोस्।",
    "Items included only in financial accounts (interest/dividend received, goodwill written off), notional rent/interest in cost accounts, stock valuation differences, under/over-absorption of overheads.",
    "वित्तीय खर्च/आम्दानी, काल्पनिक लागत, मौज्दात मूल्यांकन र ओभरहेड समायोजन।",
  ],

  // ── Economics (NEB Class 12) ─────────────────────────────────────────────────
  [
    "c12-eco-market",
    "saq",
    3,
    "Explain the relationship between Average Revenue (AR) and Marginal Revenue (MR) under perfect competition and monopoly.",
    "पूर्ण प्रतिस्पर्धा र एकाधिकार बजारमा औसत आय (AR) र सीमान्त आय (MR) बीचको सम्बन्ध व्याख्या गर्नुहोस्।",
    "Perfect competition: price is constant so AR = MR = P (horizontal line). Monopoly: AR slopes downward and MR lies below AR with twice the slope.",
    "पूर्ण प्रतिस्पर्धामा AR = MR; एकाधिकारमा MR, AR भन्दा तल झरेको हुन्छ।",
  ],
  [
    "c12-eco-market",
    "laq",
    4,
    "Explain how price and output are determined in the short run under Monopoly (showing supernormal profit, normal profit, and loss).",
    "एकाधिकार बजारमा अल्पकालमा मूल्य र उत्पादन कसरी निर्धारण हुन्छ (असाधारण नाफा, सामान्य नाफा र नोक्सान चित्रसहित) व्याख्या गर्नुहोस्।",
    "Equilibrium at MR = MC with MC cutting MR from below. Supernormal profit when AR > AC, normal when AR = AC, loss when AVC < AR < AC.",
    "MR = MC सन्तुलन बिन्दु र AR vs AC बाट नाफा/नोक्सान निर्धारण।",
  ],
  [
    "c12-eco-macro",
    "vsaq",
    2,
    "What is meant by deficit financing?",
    "घाटा बजेट वित्तीयन (Deficit financing) भन्नाले के बुझिन्छ?",
    "Financing the excess of government expenditure over revenue receipts through internal/external borrowing or central bank credit.",
    "सरकारी आम्दानीभन्दा खर्च बढी हुँदा आन्तरिक/बाह्य ऋण वा केन्द्रीय बैंकबाट पूर्ति गर्ने व्यवस्था।",
  ],
  [
    "c12-eco-macro",
    "saq",
    3,
    "Explain the canon of taxation and distinguish between progressive and regressive taxes.",
    "करका सिद्धान्त उल्लेख गरी प्रगतिशील र प्रतिगामी करबीच भिन्नता लेख्नुहोस्।",
    "Adam Smith's canons: equality, certainty, convenience, economy. Progressive tax rate increases with income; regressive tax takes a larger % of lower incomes.",
    "समानता, निश्चितता, सुविधा र मितव्ययिता सिद्धान्त तथा प्रगतिशील र प्रतिगामी कर।",
  ],

  // ── Business Studies (NEB Class 12) ──────────────────────────────────────────
  [
    "c12-bus-01-nature-of-management",
    "vsaq",
    1,
    "Write two differences between administration and management.",
    "प्रशासन र व्यवस्थापनबीच दुई भिन्नता लेख्नुहोस्।",
    "Administration is top-level policy formulation; management is middle/lower-level execution of those policies.",
    "प्रशासन नीति निर्माण र व्यवस्थापन नीति कार्यान्वयन हो।",
  ],
  [
    "c12-bus-02-management-thought",
    "saq",
    3,
    "Explain any five of Henry Fayol's 14 principles of management.",
    "हेनरी फेयोलका १४ व्यवस्थापन सिद्धान्तमध्ये कुनै पाँचको व्याख्या गर्नुहोस्।",
    "Division of work, Authority & Responsibility, Unity of Command, Unity of Direction, Esprit de Corps.",
    "कार्य विभाजन, अधिकार र उत्तरदायित्व, आदेशको एकता, निर्देशनको एकता र सामूहिक भावना।",
  ],
  [
    "c12-bus-04-decision-making",
    "saq",
    3,
    "Describe the rational decision-making process in an organization.",
    "संगठनमा तर्कसंगत निर्णय प्रक्रियाका चरणहरू वर्णन गर्नुहोस्।",
    "Identify problem → gather info → develop alternatives → evaluate alternatives → choose best → implement → follow-up.",
    "समस्या पहिचानदेखि कार्यान्वयन र अनुगमनसम्मका चरण।",
  ],
  [
    "c12-bus-06-delegation",
    "vsaq",
    2,
    "Distinguish between delegation and decentralization of authority.",
    "अधिकार प्रत्यायोजन (Delegation) र विकेन्द्रीकरण (Decentralization) बीच भिन्नता लेख्नुहोस्।",
    "Delegation is assigning tasks/authority from superior to immediate subordinate; decentralization is systematic dispersal of decision-making across all levels.",
    "प्रत्यायोजन व्यक्ति–केन्द्रित र विकेन्द्रीकरण संगठन–व्यापी नीति हो।",
  ],
  [
    "c12-bus-08-leadership-motivation",
    "laq",
    4,
    "Explain Maslow's Hierarchy of Needs theory of motivation with a neat diagram.",
    "मास्लोको आवश्यकताको पदसोपान (Hierarchy of Needs) सिद्धान्त चित्रसहित व्याख्या गर्नुहोस्।",
    "Five levels from bottom to top: Physiological, Safety, Social/Belongingness, Esteem, Self-actualization.",
    "शारीरिक, सुरक्षा, सामाजिक, सम्मान र आत्म–सिद्धि आवश्यकताको पाँच तह।",
  ],
  [
    "c12-bus-10-controlling",
    "saq",
    3,
    "Explain the steps in the managerial controlling process.",
    "व्यवस्थापकीय नियन्त्रण प्रक्रियाका चरणहरू व्याख्या गर्नुहोस्।",
    "1. Setting performance standards, 2. Measuring actual performance, 3. Comparing actual with standards, 4. Analyzing deviations and taking corrective action.",
    "मापदण्ड निर्धारण, मापन, तुलना र सुधारात्मक कदम।",
  ],
  [
    "c12-bus-12-business-letters",
    "saq",
    3,
    "Draft an order letter from Everest Stationery, Kathmandu to Himalayan Paper Mills ordering 200 reams of A4 printing paper.",
    "काठमाडौँको एभरेस्ट स्टेसनरीका तर्फबाट हिमालयन पेपर मिल्सलाई २०० रिम A4 कागज माग गर्दै व्यापारिक आदेश पत्र लेख्नुहोस्।",
    "Business letterhead, date, inside address, subject, item/quantity/price/delivery terms table, and complimentary close.",
    "व्यापारिक पत्रको ढाँचामा स्पष्ट आदेश तालिकासहितको पत्र।",
  ],
  [
    "c12-bus-13-business-plan",
    "laq",
    4,
    "What is a business plan? Describe the key components of a comprehensive business plan for a startup in Nepal.",
    "व्यावसायिक योजना (Business Plan) भन्नाले के बुझिन्छ? नेपालमा नयाँ उद्यमका लागि व्यावसायिक योजनाका मुख्य अंगहरू वर्णन गर्नुहोस्।",
    "Executive summary, business description, market analysis, marketing plan, operations plan, management team, and financial projections.",
    "कार्यकारी सारांश, बजार विश्लेषण, सञ्चालन, व्यवस्थापन र वित्तीय प्रक्षेपण।",
  ],

  // ── Compulsory English, Nepali & Social Studies (NEB Class 12) ───────────────
  [
    "c12-eng-board",
    "vsaq",
    2,
    "Transform into a complex sentence: 'In spite of heavy rain, the farmers continued planting paddy.'",
    "Complex sentence मा रूपान्तरण गर्नुहोस्: 'In spite of heavy rain, the farmers continued planting paddy.'",
    "Although it rained heavily, the farmers continued planting paddy.",
    "Although it rained heavily, the farmers continued planting paddy.",
  ],
  [
    "c12-eng-board",
    "saq",
    3,
    "Write a concise book or film review (150 words) recommending it to Class 12 students.",
    "कक्षा १२ का विद्यार्थीलाई सिफारिस गर्दै कुनै एक पुस्तक वा चलचित्रको समीक्षा (१५० शब्द) लेख्नुहोस्।",
    "Title, creator, brief plot/theme without spoilers, strengths (acting/writing/message), and recommendation.",
    "शीर्षक, मुख्य विषय, सबल पक्ष र सिफारिस।",
  ],
  [
    "c12-nep-board",
    "vsaq",
    1,
    "वाच्य परिवर्तन गर्नुहोस्: 'किसानले खेतमा धान रोपे।' (कर्मवाच्यमा)",
    "वाच्य परिवर्तन गर्नुहोस्: 'किसानले खेतमा धान रोपे।' (कर्मवाच्यमा)",
    "किसानद्वारा खेतमा धान रोपियो।",
    "किसानद्वारा खेतमा धान रोपियो।",
  ],
  [
    "c12-nep-board",
    "laq",
    4,
    "'डिजिटल साक्षरता र आधुनिक शिक्षा' विषयमा २५० शब्दमा एक विश्लेषणात्मक निबन्ध लेख्नुहोस्।",
    "'डिजिटल साक्षरता र आधुनिक शिक्षा' विषयमा २५० शब्दमा एक विश्लेषणात्मक निबन्ध लेख्नुहोस्।",
    "डिजिटल साक्षरताको अर्थ, अनलाइन सिकाइका अवसर, डिजिटल विभाजन चुनौती र समाधान।",
    "परिचय, अवसर, चुनौती र निष्कर्ष।",
  ],
  [
    "c12-soc-01-chintan",
    "vsaq",
    1,
    "Distinguish between critical thinking and creative thinking.",
    "समालोचनात्मक चिन्तन र सिर्जनात्मक चिन्तनबीच भिन्नता लेख्नुहोस्।",
    "Critical thinking evaluates claims using logic and evidence; creative thinking generates original, novel ideas and solutions.",
    "समालोचनात्मक चिन्तनले तर्क/प्रमाण जाँच्छ; सिर्जनात्मक चिन्तनले नयाँ विचार उत्पन्न गर्छ।",
  ],
  [
    "c12-soc-02-anusandhan-bauddhik",
    "saq",
    3,
    "What is intellectual property (IP)? Explain copyright, patent, and trademark briefly.",
    "बौद्धिक सम्पत्ति (IP) भन्नाले के बुझिन्छ? प्रतिलिपि अधिकार, पेटेन्ट र ट्रेडमार्क संक्षिप्तमा व्याख्या गर्नुहोस्।",
    "IP protects creations of the mind: copyright (literary/artistic works), patent (inventions), trademark (brand logos/names).",
    "प्रतिलिपि अधिकार (सिर्जना), पेटेन्ट (आविष्कार) र ट्रेडमार्क (ब्रान्ड चिह्न)।",
  ],
  [
    "c12-soc-04-samaveshikaran",
    "saq",
    3,
    "Explain the constitutional provisions for social inclusion in Nepal.",
    "नेपालमा सामाजिक समावेशीकरणका संवैधानिक प्रावधानहरू व्याख्या गर्नुहोस्।",
    "Proportional representation, reservation for Dalit, Janajati, Madhesi, Tharu, Muslim, women, and persons with disabilities, plus inclusive education.",
    "समानुपातिक समावेशी सिद्धान्त, आरक्षण र संवैधानिक आयोगहरू।",
  ],
  [
    "c12-soc-09-sanghiyata-pradesh",
    "laq",
    4,
    "Analyze the cooperation, coexistence, and coordination principles among Federal, Provincial, and Local levels under Nepal's Constitution 2072.",
    "नेपालको संविधान २०७२ अनुसार संघ, प्रदेश र स्थानीय तहबीचको सहकारिता, सहअस्तित्व र समन्वयको सिद्धान्त विश्लेषण गर्नुहोस्।",
    "Article 232 principles, shared/exclusive lists (Schedules 5–9), Inter-Provincial Council, fiscal equalization grants, and dispute resolution.",
    "धारा २३२, अनुसूची ५–९ को अधिकार बाँडफाँड, अन्तर–प्रदेश परिषद् र वित्तीय समानीकरण।",
  ],
];

export const NEB12_MGMT_WRITTEN_SPECS: WrittenBankSpec[] = buildSpecs("n12-mgmt", ROWS);

export async function seedWrittenBankNeb12Mgmt(
  content: ContentService,
  people: StaffPool,
  nodeByCode: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedWrittenBankList(NEB12_MGMT_WRITTEN_SPECS, content, people, nodeByCode, stats, existingTitles);
}

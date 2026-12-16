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
  // ── Accounting (NEB Class 11) ────────────────────────────────────────────────
  [
    "c11-acc-principles",
    "vsaq",
    1,
    "Explain the Business Entity Concept in accounting.",
    "लेखाङ्कनमा व्यवसाय अस्तित्व अवधारणा (Business Entity Concept) स्पष्ट पार्नुहोस्।",
    "A business is treated as a separate accounting entity distinct from its owner(s); owner's capital is a liability of the business.",
    "व्यवसायलाई मालिकभन्दा छुट्टै एकाइ मानिन्छ।",
  ],
  [
    "c11-acc-principles",
    "saq",
    3,
    "Explain five objectives of preparing a Trial Balance.",
    "परीक्षण सन्तुलन (Trial Balance) तयार गर्नुका पाँच उद्देश्य व्याख्या गर्नुहोस्।",
    "1. Check arithmetical accuracy, 2. Locate ledger posting errors, 3. Summarize all ledger balances in one place, 4. Basis for Final Accounts, 5. Compare balances across periods.",
    "अंकगणितीय शुद्धता जाँच, गल्ती पहिचान, सारांश र अन्तिम खाताको आधार।",
  ],
  [
    "c11-acc-adjustments",
    "vsaq",
    2,
    "What is reserve for doubtful debts?",
    "शंकास्पद ऋणको व्यवस्था (Reserve for doubtful debts) भन्नाले के बुझिन्छ?",
    "A provision created out of profit to cover estimated future losses from debtors who may fail to pay.",
    "असामीबाट उठ्न नसक्ने अनुमानित रकमका लागि नाफाबाट छुट्याइने कोष।",
  ],
  [
    "c11-acc-adjustments",
    "laq",
    4,
    "Explain the meaning, causes, and straight-line vs diminishing-balance methods of depreciation with merits and demerits.",
    "ह्रासकट्टीको अर्थ र कारण व्याख्या गरी सोझो रेखा र घट्दो मौज्दात विधिबीच फाइदा–बेफाइदासहित तुलना गर्नुहोस्।",
    "Permanent fall in value of fixed assets due to wear/tear, obsolescence, effluxion of time. Straight-line charges equal annual amount; WDV charges fixed % on reducing book value.",
    "ह्रासकट्टीको अर्थ, कारण र दुवै विधिको तुलना।",
  ],

  // ── Economics (NEB Class 11) ─────────────────────────────────────────────────
  [
    "c11-eco-micro",
    "saq",
    3,
    "Explain price elasticity of demand and its five degrees with neat diagrams.",
    "मागको मूल्य लोच र यसका पाँच प्रकारहरू चित्रसहित व्याख्या गर्नुहोस्।",
    "Ep = (% change in Qd) / (% change in P). Five degrees: Ep = ∞, Ep > 1, Ep = 1, Ep < 1, Ep = 0.",
    "Ep = ∞, Ep > 1, Ep = 1, Ep < 1, Ep = 0 को रेखाचित्र र व्याख्या।",
  ],
  [
    "c11-eco-micro",
    "saq",
    4,
    "Explain the Law of Variable Proportions (three stages of production) with a schedule.",
    "परिवर्तनशील अनुपातको नियम (उत्पादनका तीन चरण) तालिकासहित व्याख्या गर्नुहोस्।",
    "Stage I: Increasing returns (TP rises at increasing rate, MP rises). Stage II: Diminishing returns (TP rises at diminishing rate to max, MP falls to 0 — rational stage). Stage III: Negative returns (TP falls, MP < 0).",
    "बढ्दो, घट्दो र ऋणात्मक प्रतिफलका तीन चरण।",
  ],
  [
    "c11-eco-macro-nepal",
    "vsaq",
    2,
    "Distinguish between GDP and GNP.",
    "GDP र GNP बीच भिन्नता लेख्नुहोस्।",
    "GDP measures output produced within domestic territory; GNP = GDP + Net Factor Income from Abroad (NFIA).",
    "GDP देशको सिमानाभित्रको उत्पादन हो; GNP = GDP + विदेशबाट प्राप्त खुद साधन आय।",
  ],
  [
    "c11-eco-macro-nepal",
    "saq",
    3,
    "Explain the causes of inflation in Nepal and suggest four monetary/fiscal control measures.",
    "नेपालमा मुद्रास्फीतिका कारणहरू व्याख्या गरी नियन्त्रणका चार उपाय लेख्नुहोस्।",
    "Causes: import-driven cost push, supply bottlenecks, remittance liquidity, deficit financing. Measures: CRR/bank rate hike, supply monitoring, domestic production boost, fiscal discipline.",
    "आयात–निर्भर लागत वृद्धि, आपूर्ति अवरोध कारण र मौद्रिक/राजकोषीय नियन्त्रण उपाय।",
  ],

  // ── Business Studies (NEB Class 11) ──────────────────────────────────────────
  [
    "c11-bus-01-business-concept",
    "vsaq",
    1,
    "Define business and distinguish between industry and commerce.",
    "व्यवसाय परिभाषित गरी उद्योग र वाणिज्यबीच भिन्नता लेख्नुहोस्।",
    "Business is regular economic activity for profit; industry relates to production/extraction, commerce handles distribution and aids to trade.",
    "उद्योग उत्पादनसँग र वाणिज्य वितरण तथा व्यापार सहायक सेवासँग सम्बन्धित छ।",
  ],
  [
    "c11-bus-02-business-resources",
    "saq",
    3,
    "Explain the 5Ms of business resources (Man, Money, Machine, Material, Method).",
    "व्यवसायका स्रोतहरू (५M: जनशक्ति, पूँजी, मेसिन, सामग्री, विधि) को व्याख्या गर्नुहोस्।",
    "Each resource's role in converting inputs into customer value.",
    "पाँचवटै स्रोतको व्यावसायिक महत्त्व।",
  ],
  [
    "c11-bus-04-business-environment",
    "saq",
    3,
    "Explain the components of external business environment using PESTEL.",
    "PESTEL ढाँचामा बाह्य व्यावसायिक वातावरणका तत्वहरू व्याख्या गर्नुहोस्।",
    "Political, Economic, Socio-cultural, Technological, Ecological/Environmental, Legal factors.",
    "राजनीतिक, आर्थिक, सामाजिक, प्राविधिक, वातावरणीय र कानुनी पक्ष।",
  ],
  [
    "c11-bus-06-partnership",
    "vsaq",
    2,
    "What is a partnership deed?",
    "साझेदारी कबुलियतनामा (Partnership Deed) भन्नाले के बुझिन्छ?",
    "A written legal agreement specifying terms, capital ratio, profit sharing, duties, and dissolution rules among partners.",
    "साझेदारहरूबीच पूँजी, नाफा बाँडफाँड र अधिकार उल्लेख गरिएको लिखित सम्झौता।",
  ],
  [
    "c11-bus-07-company",
    "laq",
    4,
    "Distinguish between a Private Limited Company and a Public Limited Company under Nepal's Companies Act.",
    "नेपालको कम्पनी ऐनअनुसार प्राइभेट लिमिटेड कम्पनी र पब्लिक लिमिटेड कम्पनीबीच भिन्नता स्पष्ट पार्नुहोस्।",
    "Minimum/maximum shareholders, public share issue, transferability of shares, minimum paid-up capital, statutory meeting, and 'Pvt. Ltd.' vs 'Ltd.' suffix.",
    "सेयरधनी संख्या, सार्वजनिक सेयर निष्कासन, सेयर हस्तान्तरण र कानुनी प्रावधान।",
  ],
  [
    "c11-bus-08-cooperatives",
    "saq",
    3,
    "Explain five principles of cooperative organizations in Nepal.",
    "नेपालमा सहकारी संस्थाका पाँच सिद्धान्त व्याख्या गर्नुहोस्।",
    "Voluntary open membership, democratic member control, economic participation, autonomy, education/community concern.",
    "खुला सदस्यता, लोकतान्त्रिक नियन्त्रण, आर्थिक सहभागिता, स्वायत्तता र समुदायप्रति चासो।",
  ],
  [
    "c11-bus-10-taxation",
    "vsaq",
    2,
    "What is PAN (Permanent Account Number) in Nepal?",
    "नेपालमा स्थायी लेखा नम्बर (PAN) भन्नाले के बुझिन्छ?",
    "A unique 9-digit tax identification number issued by the Inland Revenue Department (IRD) of Nepal.",
    "आन्तरिक राजस्व विभागद्वारा जारी गरिने ९ अंकको विशिष्ट कर पहिचान नम्बर।",
  ],
  [
    "c11-bus-11-insurance",
    "saq",
    3,
    "Explain four essential principles of insurance (utmost good faith, insurable interest, indemnity, subrogation).",
    "बीमाका चार मुख्य सिद्धान्त (परम सद्भाव, बीमायोग्य हित, क्षतिपूर्ति, प्रतिस्थापन) व्याख्या गर्नुहोस्।",
    "Clear definition and practical example of each principle.",
    "चारवटै सिद्धान्तको परिभाषा र उदाहरण।",
  ],
  [
    "c11-bus-12-office-management",
    "saq",
    3,
    "Explain Darta (Registration) and Chalani (Dispatch) procedures in Nepali offices.",
    "नेपाली कार्यालयहरूमा दर्ता (Darta) र चलानी (Chalani) प्रक्रियाको व्याख्या गर्नुहोस्।",
    "Darta records incoming mail with serial number, date, sender, and department; Chalani records outgoing letters with dispatch number and recipient.",
    "आउने चिठी दर्ता किताबमा र पठाउने चिठी चलानी किताबमा अभिलेख राख्ने प्रक्रिया।",
  ],

  // ── Compulsory English, Nepali & Social Studies (NEB Class 11) ───────────────
  [
    "c11-eng-lang-lit",
    "vsaq",
    2,
    "Rewrite using 'Unless': 'If you do not submit the form today, you will miss the deadline.'",
    "'Unless' प्रयोग गरी पुनः लेख्नुहोस्: 'If you do not submit the form today, you will miss the deadline.'",
    "Unless you submit the form today, you will miss the deadline.",
    "Unless you submit the form today, you will miss the deadline.",
  ],
  [
    "c11-eng-lang-lit",
    "laq",
    4,
    "Write a job application with a brief CV for the post of Junior Computer Operator in a reputed school in Pokhara.",
    "पोखराको एक प्रतिष्ठित विद्यालयमा जुनियर कम्प्युटर अपरेटर पदका लागि बायोडाटा (CV) सहित निवेदन लेख्नुहोस्।",
    "Formal cover letter (To, Subject, Qualification/Skills, Experience, Closing) + structured CV (Personal details, Education, Skills, References).",
    "औपचारिक निवेदन र व्यवस्थित बायोडाटा (CV)।",
  ],
  [
    "c11-nep-sahitya",
    "vsaq",
    1,
    "समास विग्रह गर्नुहोस्: 'नीलकमल', 'त्रिभुवन' र 'दाजुभाइ'।",
    "समास विग्रह गर्नुहोस्: 'नीलकमल', 'त्रिभुवन' र 'दाजुभाइ'।",
    "नीलो छ जो कमल (कर्मधारय), तीन भुवनको समूह (द्विगु), दाजु र भाइ (द्वन्द्व)।",
    "नीलो छ जो कमल, तीन भुवनको समूह, दाजु र भाइ।",
  ],
  [
    "c11-nep-sahitya",
    "laq",
    4,
    "नेपाली साहित्यमा सामाजिक यथार्थवादको महत्त्व कुनै एक पठित कथा वा निबन्धका आधारमा स्पष्ट पार्नुहोस्।",
    "नेपाली साहित्यमा सामाजिक यथार्थवादको महत्त्व कुनै एक पठित कथा वा निबन्धका आधारमा स्पष्ट पार्नुहोस्।",
    "सामाजिक यथार्थवादको परिचय, समाजका विकृति–विसंगति चित्रण, मानवीय संवेदना र साहित्यिक निष्कर्ष।",
    "परिचय, सामाजिक चित्रण, मानवीय संवेदना र निष्कर्ष।",
  ],
  [
    "c11-soc-02-jivanopayogi-sip",
    "vsaq",
    1,
    "Define empathy and active listening as life skills.",
    "जीवनोपयोगी सीपको रूपमा समानुभूति (Empathy) र सक्रिय श्रवण परिभाषित गर्नुहोस्।",
    "Empathy is understanding another person's feelings from their perspective; active listening means paying full attention and responding thoughtfully.",
    "अरूको भावना बुझ्नु समानुभूति र ध्यानपूर्वक सुनेर प्रतिक्रिया दिनु सक्रिय श्रवण हो।",
  ],
  [
    "c11-soc-03-tanav-dvandva",
    "saq",
    3,
    "Explain five healthy stress-management strategies for students.",
    "विद्यार्थीहरूका लागि तनाव व्यवस्थापनका पाँच स्वस्थ उपाय व्याख्या गर्नुहोस्।",
    "Time management, regular physical exercise/yoga, adequate sleep, talking to trusted mentors/family, and mindfulness/breathing.",
    "समय व्यवस्थापन, व्यायाम, पर्याप्त निद्रा, संवाद र ध्यान।",
  ],
  [
    "c11-soc-08-manav-vatavaran",
    "saq",
    3,
    "Explain the concept of sustainable development and its three pillars.",
    "दिगो विकासको अवधारणा र यसका तीन आधारस्तम्भ व्याख्या गर्नुहोस्।",
    "Development meeting present needs without compromising future generations; three pillars: Economic growth, Social equity, Environmental protection.",
    "आर्थिक, सामाजिक र वातावरणीय सन्तुलनसहितको दिगो विकास।",
  ],
  [
    "c11-soc-12-vipad-vyavasthapan",
    "laq",
    4,
    "Describe the disaster management cycle (Preparedness, Response, Recovery, Mitigation) in the context of earthquakes and landslides in Nepal.",
    "नेपालमा भूकम्प र पहिरोको सन्दर्भमा विपद् व्यवस्थापन चक्र (पूर्वतयारी, प्रतिकार्य, पुनर्लाभ, न्यूनीकरण) को वर्णन गर्नुहोस्।",
    "Detailed explanation of all four phases with Nepal-specific examples (building codes, early warning, local rescue, resilient reconstruction).",
    "चारै चरणको नेपाल सन्दर्भसहित विस्तृत वर्णन।",
  ],
];

export const NEB11_MGMT_WRITTEN_SPECS: WrittenBankSpec[] = buildSpecs("n11-mgmt", ROWS);

export async function seedWrittenBankNeb11Mgmt(
  content: ContentService,
  people: StaffPool,
  nodeByCode: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedWrittenBankList(NEB11_MGMT_WRITTEN_SPECS, content, people, nodeByCode, stats, existingTitles);
}

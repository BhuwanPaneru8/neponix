import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  type DigitalTopicSpec,
  diagram,
  formulaCard,
  opt,
  p,
  publishDigitalTopics,
  quickCheck,
  type SeedStats,
  type StaffPool,
  step,
  table,
  whyWrong,
} from "./helpers.js";

/**
 * NEB Class 11 Business Studies (all 12 textbook units under `c11-business`, D-144).
 * Every unit has bilingual lesson + formula/summary table + diagram + worked example + quickCheck + practice MCQ.
 */
export const NEB11_BUSINESS_TOPICS: DigitalTopicSpec[] = [
  {
    parentCode: "c11-bus-01-business-concept",
    code: "c11-bus-01-t1",
    titleNe: "व्यवसायको अवधारणा: उद्योग, वाणिज्य र व्यवसायका कार्यहरू",
    titleEn: "Business: Concept, Industry vs Commerce & Functions",
    prefix: "NEB 11 Business Studies Ch1",
    lessonNe: [
      p(
        "{{व्यवसाय|Business}} भन्नाले समाजको आवश्यकता पूरा गरी नाफा आर्जन गर्ने उद्देश्यले वस्तु तथा सेवाको नियमित उत्पादन, खरिद–बिक्री र विनिमय गर्ने आर्थिक क्रियाकलाप हो। यसका दुई मुख्य अङ्ग **उद्योग (Industry)** र **वाणिज्य (Commerce)** हुन्।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "व्यवसाय (Business)", detail: "नियमित आर्थिक गतिविधि + जोखिम", tone: "primary" },
            { label: "उद्योग (Industry)", detail: "रूप उपयोगिता (Form Utility) सिर्जना", tone: "neutral" },
            { label: "वाणिज्य (Commerce)", detail: "व्यापार + व्यापारका सहायक सेवा", tone: "warning" },
            { label: "ग्राहक सन्तुष्टि", detail: "स्थान, समय र स्वामित्व उपयोगिता", tone: "success" },
          ],
        },
        "व्यवसायको संरचना: उद्योग र वाणिज्यको समन्वय",
        "उद्योगले कच्चा पदार्थलाई तयारी वस्तुमा बदल्छ भने वाणिज्यले उत्पादकबाट उपभोक्तासम्म पुर्‍याउँछ।",
      ),
      table(
        ["अङ्ग", "मुख्य कार्य", "सिर्जना हुने उपयोगिता"],
        [
          ["उद्योग (Primary/Secondary)", "निष्कर्षण, कृषि, निर्माण र उत्पादन", "रूप उपयोगिता (Form Utility)"],
          ["व्यापार (Trade)", "आन्तरिक तथा वैदेशिक खरिद–बिक्री", "स्वामित्व उपयोगिता (Possession)"],
          ["सहायक सेवा (Auxiliaries)", "यातायात, गोदाम, बैंक, बीमा, विज्ञापन", "स्थान, समय, वित्त र जोखिम सुरक्षा"],
        ],
        "व्यवसायका अङ्ग र उपयोगिता सिर्जना",
      ),
      quickCheck(
        "तैयारी वस्तुलाई कारखानाबाट ग्राहकसम्म पुर्‍याउन **यातायात र गोदाम (Warehousing)** ले क्रमशः कुन उपयोगिता सिर्जना गर्छन् ?",
        [
          { id: "a", text: "रूप र स्वामित्व उपयोगिता" },
          { id: "b", text: "स्थान (Place) र समय (Time) उपयोगिता" },
          { id: "c", text: "जोखिम र विज्ञापन उपयोगिता" },
        ],
        "b",
        "यातायातले वस्तुलाई आवश्यक **स्थान** मा पुर्‍याएर स्थान उपयोगिता र गोदामले चाहेको बेला उपलब्ध गराएर **समय** उपयोगिता सिर्जना गर्छ।",
        "यातायात = दुरी हटाउने, गोदाम = समय अन्तराल हटाउने।",
      ),
    ],
    lessonEn: [
      p(
        "{{Business|व्यवसाय}} encompasses regular economic activities directed at producing and distributing goods or services to earn profit while creating societal value. Its two broad pillars are **Industry** and **Commerce**.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Business", detail: "Regular economic activity under risk", tone: "primary" },
            { label: "Industry", detail: "Creates Form Utility (extraction/manufacturing)", tone: "neutral" },
            { label: "Commerce", detail: "Trade + Auxiliaries to Trade", tone: "warning" },
            { label: "End Consumer", detail: "Time, Place & Possession Utilities", tone: "success" },
          ],
        },
        "Architecture of Modern Business: Industry + Commerce",
        "Industry converts raw inputs into usable outputs; Commerce bridges producers and consumers.",
      ),
      table(
        ["Branch", "Core Activities", "Utility Created"],
        [
          ["Industry (Genetic/Extractive/Mfg)", "Farming, mining, factory processing", "Form Utility"],
          [
            "Trade (Home & Foreign)",
            "Wholesale, retail, import/export buying",
            "Possession / Ownership Utility",
          ],
          [
            "Auxiliaries to Trade",
            "Transport, warehousing, banking, insurance",
            "Place, Time, Finance & Risk Utility",
          ],
        ],
        "Components of Business and Utilities",
      ),
      quickCheck(
        "Which pair of utilities are created respectively by **Transport** and **Warehousing**?",
        [
          { id: "a", text: "Form and Possession utility" },
          { id: "b", text: "Place and Time utility" },
          { id: "c", text: "Finance and Risk utility" },
        ],
        "b",
        "Transport bridges geographic distance (**Place utility**), whereas warehousing holds goods until needed (**Time utility**).",
        "Link transport to geography and warehousing to timing.",
      ),
    ],
    noteNe: [
      table(
        ["व्यवसाय", "पेशा (Profession)", "रोजगारी (Employment)"],
        [
          [
            "पुँजी लगानी अनिवार्य, प्रतिफल नाफा (अनिश्चित)",
            "विशेष डिग्री र आचारसंहिता, प्रतिफल शुल्क (Fee)",
            "नियुक्तिपत्रअनुसार सेवा, प्रतिफल तलब (Salary)",
          ],
          ["सबैभन्दा उच्च जोखिम", "सीमित जोखिम", "लगभग शून्य आर्थिक जोखिम"],
        ],
        "आर्थिक क्रियाकलापको तुलनात्मक तालिका",
      ),
    ],
    noteEn: [
      table(
        ["Dimension", "Business", "Profession", "Employment"],
        [
          ["Reward", "Profit (uncertain)", "Professional Fee", "Salary / Wage (fixed)"],
          [
            "Qualification",
            "No minimum formal degree needed",
            "Certified body (e.g., ICAN, NMC)",
            "Depends on employer's job spec",
          ],
          ["Risk", "High capital & market risk", "Moderate reputational risk", "Minimal financial risk"],
        ],
        "Comparison of Economic Activities",
      ),
    ],
    exampleNe: [
      p(
        "कुनै फर्मले जुम्लाबाट स्याउ सङ्कलन गरी कोल्ड-स्टोरमा राखेर तिहारमा काठमाडौँ बेच्छ भने यसमा संलग्न व्यवसायका अङ्ग पहिचान गर्नुहोस्।",
      ),
      step(1, "स्याउ खेती गर्नु **आनुवंशिक/प्राथमिक उद्योग** हो।"),
      step(
        2,
        "जुम्लाबाट काठमाडौँ ढुवानी (स्थान उपयोगिता), कोल्ड-स्टोर भण्डारण (समय उपयोगिता) र खुद्रा बिक्री (स्वामित्व उपयोगिता) **वाणिज्य** अन्तर्गत पर्दछन्।",
      ),
    ],
    exampleEn: [
      p(
        "An agro-firm harvests apples in Jumla, stores them in cold storage, and retails them in Kathmandu during Tihar. Classify each activity.",
      ),
      step(1, "Apple cultivation falls under **Primary / Genetic Industry**."),
      step(
        2,
        "Cold storage (Time utility), refrigerated transport (Place utility), and wholesaling/retailing (Trade) fall under **Commerce**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("निम्नलिखितमध्ये कुन कार्यले वस्तुमा **समय उपयोगिता (Time Utility)** सिर्जना गरी मौसमी असन्तुलन हटाउँछ ?")],
      en: [p("Which auxiliary to trade removes seasonal mismatch by creating **Time Utility**?")],
      options: [
        opt("a", "ढुवानी / यातायात (Transport)", "Transport"),
        opt("b", "गोदाम / भण्डारण (Warehousing)", "Warehousing"),
        opt("c", "विज्ञापन (Advertising)", "Advertising"),
        opt("d", "बीमा (Insurance)", "Insurance"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "यातायातले स्थानको अवरोध हटाई **स्थान उपयोगिता** दिन्छ।",
            en: "Transport removes distance barriers, creating **Place Utility**.",
          },
          d: {
            ne: "बीमाले जोखिमको अवरोध हटाउँछ, भण्डारण समय होइन।",
            en: "Insurance covers risk hindrance rather than time hindrance.",
          },
        }),
        explanation: {
          ne: [
            p(
              "वस्तु उत्पादन भएको समय र उपभोग हुने समयबीचको अन्तराल मिलाउन **गोदाम (Warehousing)** ले समय उपयोगिता दिन्छ।",
            ),
          ],
          en: [
            p(
              "**Warehousing** bridges the gap between production time and consumption time, creating **Time Utility**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-bus-02-business-resources",
    code: "c11-bus-02-t1",
    titleNe: "व्यवसायका स्रोतहरू (5Ms): मानव, पुँजी, मेसिन, सामग्री र प्रविधि",
    titleEn: "Resources of Business: 5Ms (Men, Money, Machines, Materials, Methods)",
    prefix: "NEB 11 Business Studies Ch2",
    lessonNe: [
      p(
        "कुनै पनि व्यवसाय सञ्चालन गर्न आवश्यक पर्ने आधारभूत आगतहरूलाई व्यवस्थापन शास्त्रमा **5Ms** भनिन्छ: {{मानव शक्ति|Human Resource}}, वित्तीय पुँजी (Money), भौतिक यन्त्र (Machines), कच्चा सामग्री (Materials) र कार्यविधि/प्रविधि (Methods/Information)।",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "प्रभाव",
          bars: [
            { label: "Manpower (सक्रिय स्रोत)", value: 100, tone: "primary" },
            { label: "Money (वित्तीय जीवनरक्त)", value: 90, tone: "success" },
            { label: "Machines & Methods", value: 80, tone: "warning" },
            { label: "Materials (कच्चा आगत)", value: 75, tone: "neutral" },
          ],
        },
        "व्यावसायिक स्रोतहरूको सापेक्षिक भूमिका: मानव शक्ति एकमात्र सक्रिय संसाधन",
        "बाँकी सबै निष्क्रिय स्रोतहरूलाई मानव शक्तिले नै परिचालन गरी मूल्य सिर्जना गर्छ।",
      ),
      table(
        ["स्रोत (M)", "नेपालका उदाहरण", "व्यवस्थापकीय चुनौती"],
        [
          ["Man (मानव)", "दक्ष प्रबन्धक, इन्जिनियर, कामदार", "सीप तालिम र पलायन रोक्नु"],
          ["Money (वित्त)", "सेयर पुँजी, बैंक ऋण, सञ्चित मुनाफा", "कम ब्याज लागत र तरलता सन्तुलन"],
          ["Materials & Machines", "कच्चा कपास, जलविद्युत टर्बाइन, सफ्टवेयर", "गुणस्तर र आयात आपूर्ति शृङ्खला"],
        ],
        "व्यावसायिक स्रोत र नेपालको सन्दर्भ",
      ),
      quickCheck(
        "व्यवसायका 5Ms मध्ये अन्य सबै निष्क्रिय स्रोतहरूलाई गतिशील बनाउने एकमात्र **सक्रिय संसाधन (Active Resource)** कुन हो ?",
        [
          { id: "a", text: "वित्तीय स्रोत (Money)" },
          { id: "b", text: "मानव संसाधन (Human Resource / Man)" },
          { id: "c", text: "भौतिक यन्त्र (Machine)" },
        ],
        "b",
        "**मानव संसाधन (Man)** मात्र सोच्न, निर्णय लिन र अन्य भौतिक–वित्तीय स्रोतलाई उत्पादक कार्यमा परिचालन गर्न सक्ने सक्रिय संसाधन हो।",
        "पैसा वा मेसिन आफैँ चल्दैनन्।",
      ),
    ],
    lessonEn: [
      p(
        "Every enterprise depends on five essential inputs often grouped as the **5Ms**: {{Human Resources|मानव संसाधन}} (Man), Finance (Money), Physical Assets (Machines), Raw Inputs (Materials), and Operating Know-How (Methods/Information).",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "impact",
          bars: [
            { label: "Human Resource (Active Driver)", value: 100, tone: "primary" },
            { label: "Financial Capital (Lifeblood)", value: 90, tone: "success" },
            { label: "Technology & Methods", value: 80, tone: "warning" },
            { label: "Physical & Materials", value: 75, tone: "neutral" },
          ],
        },
        "Interdependence of Business Resources (5Ms)",
        "Human talent is the sole active resource that transforms passive capital, materials, and equipment into goods.",
      ),
      table(
        ["Resource Category", "Primary Role", "Control Metric"],
        [
          ["Human (Skilled/Unskilled)", "Planning, operating, innovating", "Labor productivity & retention"],
          ["Financial (Equity & Debt)", "Fixed assets & working capital", "Cost of capital & liquidity"],
          ["Physical & Information", "Production capacity & MIS/ERP data", "Capacity utilization & quality"],
        ],
        "Key Business Resource Dimensions",
      ),
      quickCheck(
        "Among the 5Ms of business, which is the only **active resource** that mobilizes all other passive inputs?",
        [
          { id: "a", text: "Money (Financial capital)" },
          { id: "b", text: "Human Resource (Men)" },
          { id: "c", text: "Machines and Technology" },
        ],
        "b",
        "**Human resources** provide judgment, creativity, and coordination to deploy capital, materials, and machines effectively.",
        "Capital and machinery sit idle without people.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "स्थिर पुँजी (Fixed Capital: जग्गा, मेसिन) र चालु पुँजी (Working Capital: तलब, कच्चा पदार्थ) बीच सन्तुलन राख्नु वित्त व्यवस्थापनको मुख्य काम हो।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Balancing **Fixed Capital** (plant, land, equipment) against **Working Capital** (inventory, receivables, daily wages) keeps operations solvent.",
      ),
    ],
    exampleNe: [
      p("चितवनको एउटा डेरी उद्योगका लागि 5Ms वर्गीकरण गर्नुहोस्।"),
      step(1, "**मानव**: खाद्य प्राविधिक र वितरण चालक; **पुँजी**: सेयर पुँजी र कृषि विकास बैंक ऋण।"),
      step(
        2,
        "**सामग्री**: किसानबाट सङ्कलित दूध; **मेसिन**: पास्चुराइजर र चिलिङ भ्याट; **विधि**: ISO स्वच्छता मापदण्ड।",
      ),
    ],
    exampleEn: [
      p("Classify the 5Ms for a modern dairy processing plant in Chitwan."),
      step(
        1,
        "**Men**: food technologists and route drivers; **Money**: promoter equity + agricultural bank loan.",
      ),
      step(
        2,
        "**Materials**: raw farm milk + packaging pouches; **Machines**: pasteurizers & chillers; **Methods**: HACCP quality SOPs.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("दैनिक व्यवसाय सञ्चालनमा कच्चा माल खरिद र तलब भुक्तानी गर्न चाहिने अल्पकालीन कोषलाई के भनिन्छ ?")],
      en: [
        p(
          "What is the short-term capital required to buy raw materials and pay daily operating expenses called?",
        ),
      ],
      options: [
        opt("a", "स्थिर पुँजी (Fixed Capital)", "Fixed Capital"),
        opt("b", "चालु पुँजी (Working Capital)", "Working Capital"),
        opt("c", "स्थायी ऋणपत्र", "Long-term Debenture"),
        opt("d", "अमूर्त सम्पत्ति", "Intangible Goodwill"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "स्थिर पुँजी जग्गा, भवन र ठूला मेसिनजस्ता दीर्घकालीन सम्पत्तिमा लगानी हुन्छ।",
            en: "Fixed capital funds long-term assets like land and buildings.",
          },
          c: {
            ne: "ऋणपत्र पुँजी जुटाउने दीर्घकालीन स्रोत हो, चालु खर्च होइन।",
            en: "Debentures are a long-term debt source, not day-to-day operational funds.",
          },
        }),
        explanation: {
          ne: [
            p(
              "कच्चा पदार्थ, स्टक र दैनिक सञ्चालन खर्च धान्न चाहिने अल्पकालीन कोषलाई **चालु पुँजी (Working Capital)** भनिन्छ।",
            ),
          ],
          en: [
            p(
              "**Working Capital** finances short-term operating cycles: inventory, receivables, wages, and utility bills.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-bus-03-business-ideas",
    code: "c11-bus-03-t1",
    titleNe: "सिर्जनशीलता, नवप्रवर्तन र व्यावसायिक विचारको छनोट",
    titleEn: "Creativity, Innovation & Business Idea Generation",
    prefix: "NEB 11 Business Studies Ch3",
    lessonNe: [
      p(
        "{{सिर्जनशीलता|Creativity}} भन्नाले मनमा नयाँ विचार सोच्ने क्षमता हो भने {{नवप्रवर्तन|Innovation}} भनेको त्यही विचारलाई बजारमा बिक्रीयोग्य वस्तु वा सेवामा रूपान्तरण गर्ने व्यावहारिक प्रक्रिया हो।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "विचार सङ्कलन", detail: "Brainstorming, समस्या अवलोकन", tone: "primary" },
            { label: "प्रारम्भिक छनोट (Screening)", detail: "माग, सिप र स्रोत जाँच", tone: "neutral" },
            { label: "सम्भाव्यता अध्ययन (Feasibility)", detail: "प्राविधिक, आर्थिक र कानुनी", tone: "warning" },
            { label: "व्यावसायिक योजना (Launch)", detail: "पाइलट उत्पादन र बजार प्रवेश", tone: "success" },
          ],
        },
        "व्यावसायिक विचारदेखि उद्यम सुरुवातसम्मका चरण",
        "प्रत्येक आकर्षक विचार नाफामूलक नहुने हुँदा सम्भाव्यता अध्ययन अनिवार्य छ।",
      ),
      quickCheck(
        "नयाँ अवधारणालाई मूर्त रूप दिएर **बजारमा नाफामूलक वस्तु वा सेवाका रूपमा ल्याउने प्रक्रिया** लाई के भनिन्छ ?",
        [
          { id: "a", text: "नवप्रवर्तन (Innovation)" },
          { id: "b", text: "केवल कल्पना (Daydreaming)" },
          { id: "c", text: "अनुकरण (Pure Imitation)" },
        ],
        "a",
        "कल्पना र विचारलाई व्यावसायिक उत्पादन/प्रणालीमा ढाल्ने कार्यलाई **नवप्रवर्तन (Innovation)** भनिन्छ।",
        "Creativity = सोच्नु, Innovation = कार्यान्वयन गर्नु।",
      ),
    ],
    lessonEn: [
      p(
        "{{Creativity|सिर्जनशीलता}} is the ability to generate novel ideas, whereas {{Innovation|नवप्रवर्तन}} transforms those ideas into commercially viable products, services, or processes.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Idea Generation", detail: "Brainstorming, focus groups, gaps", tone: "primary" },
            { label: "Macro Screening", detail: "Market size & legal feasibility", tone: "neutral" },
            { label: "Feasibility Study", detail: "Technical, financial & breakeven", tone: "warning" },
            { label: "Business Plan & MVP", detail: "Resource mobilization & launch", tone: "success" },
          ],
        },
        "From Raw Business Idea to Viable Venture",
        "Creative ideas fail without feasibility testing on cost, customer demand, and regulations.",
      ),
      quickCheck(
        "Which stage converts a novel creative concept into a **marketable commercial product or process**?",
        [
          { id: "a", text: "Innovation" },
          { id: "b", text: "Pure creativity" },
          { id: "c", text: "Passive observation" },
        ],
        "a",
        "**Innovation** is applied creativity—commercializing new solutions in the marketplace.",
        "Creativity thinks of new things; innovation creates new things in the market.",
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "Brainstorming सत्रमा विचार सङ्कलन गर्दा सुरुमै आलोचना वा खण्डन (Criticism) गर्नु हुँदैन; पहिले धेरै विचार बटुलेर मात्र मूल्याङ्कन गरिन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "During **Brainstorming**, criticism is strictly deferred until idea generation ends so participants produce maximum divergent options.",
      ),
    ],
    exampleNe: [
      p("पोखरामा पर्यटकका लागि विद्युतीय साइकल (E-bike) भाडा सुरु गर्नुअघि कस्तो सम्भाव्यता परीक्षण गर्नुपर्छ ?"),
      step(1, "**बजार सम्भाव्यता**: दैनिक पर्यटक आगमन, भाडा तिर्ने क्षमता र प्रतिस्पर्धी दर जाँच।"),
      step(2, "**प्राविधिक र वित्तीय सम्भाव्यता**: ब्याट्री चार्ज स्टेशन, मर्मत लागत र ब्रेक-इभन अवधि गणना।"),
    ],
    exampleEn: [
      p(
        "Before launching an E-bike rental service in Pokhara, state two essential feasibility dimensions to test.",
      ),
      step(
        1,
        "**Market & Legal feasibility**: seasonal tourist demand, willingness to pay, and municipal licensing.",
      ),
      step(
        2,
        "**Technical & Financial feasibility**: charging infrastructure, battery life, maintenance cost, and payback period.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("समूहमा बसेर बिना रोकटोक धेरैभन्दा धेरै नयाँ व्यावसायिक विचार सङ्कलन गर्ने प्रविधिलाई के भनिन्छ ?")],
      en: [
        p(
          "Which structured group technique generates a large pool of spontaneous business ideas without initial criticism?",
        ),
      ],
      options: [
        opt("a", "मस्तिष्क मन्थन (Brainstorming)", "Brainstorming"),
        opt("b", "अन्तिम लेखापरीक्षण (Final Audit)", "Final Audit"),
        opt("c", "लागत कटौती", "Downsizing"),
        opt("d", "बजार एकाधिकार", "Monopoly Pricing"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "लेखापरीक्षण वित्तीय विवरण जाँच्ने प्रक्रिया हो, विचार सिर्जना होइन।",
            en: "Auditing verifies historical financial statements rather than generating ideas.",
          },
          c: {
            ne: "लागत कटौती खर्च घटाउने कदम हो।",
            en: "Downsizing cuts staff or operations rather than creating concepts.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**Brainstorming** मा समूहका सदस्यहरूले आलोचना बिना स्वतन्त्र रूपमा विचार प्रस्तुत गर्छन् जसबाट नवीन व्यावसायिक अवसर पत्ता लाग्छ।",
            ),
          ],
          en: [
            p(
              "**Brainstorming** encourages free-flowing group ideation while suspending judgment until the evaluation step.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-bus-04-business-environment",
    code: "c11-bus-04-t1",
    titleNe: "व्यावसायिक वातावरण: आन्तरिक (SW) र बाह्य PESTEL विश्लेषण",
    titleEn: "Business Environment: Internal (SWOT) & External PESTEL Analysis",
    prefix: "NEB 11 Business Studies Ch4",
    lessonNe: [
      p(
        "{{व्यावसायिक वातावरण|Business Environment}} भन्नाले व्यवसायको कार्यसम्पादनमा प्रत्यक्ष वा अप्रत्यक्ष प्रभाव पार्ने आन्तरिक (नियन्त्रणीय) र बाह्य (अनियन्त्रणीय) शक्तिहरूको समग्र रूप हो।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "आन्तरिक (SW)", detail: "लक्ष्य, संस्कृति, पुँजी -> नियन्त्रणीय", tone: "success" },
            { label: "कार्य वातावरण (Task)", detail: "ग्राहक, आपूर्तिकर्ता, प्रतिस्पर्धी", tone: "warning" },
            { label: "सामान्य बाह्य (PESTEL)", detail: "राजनीतिक, आर्थिक, सामाजिक, प्राविधिक", tone: "primary" },
            { label: "रणनीति निर्माण", detail: "अवसर (O) प्रयोग, खतरा (T) न्यूनीकरण", tone: "neutral" },
          ],
        },
        "आन्तरिक र बाह्य वातावरणको तहगत प्रभाव",
        "SWOT मा S र W आन्तरिक वातावरणबाट तथा O र T बाह्य वातावरणबाट आउँछन्।",
      ),
      table(
        ["SWOT घटक", "स्रोत (आन्तरिक/बाह्य)", "नेपालको व्यवसाय उदाहरण"],
        [
          ["Strength (S) र Weakness (W)", "आन्तरिक (नियन्त्रणयोग्य)", "S: बलियो ब्रान्ड; W: उच्च ऋण लागत"],
          ["Opportunity (O) र Threat (T)", "बाह्य (नियन्त्रणबाहिर)", "O: डिजिटल भुक्तानी विस्तार; T: नीति अस्थिरता"],
        ],
        "SWOT विश्लेषण ढाँचा",
      ),
      quickCheck(
        "SWOT विश्लेषणमा **Opportunities (अवसर)** र **Threats (चुनौती/खतरा)** व्यवसायको कुन वातावरणबाट उत्पन्न हुन्छन् ?",
        [
          { id: "a", text: "आन्तरिक वातावरण (नियन्त्रणीय)" },
          { id: "b", text: "बाह्य वातावरण (नियन्त्रणबाहिरको)" },
          { id: "c", text: "केवल कर्मचारी सङ्घबाट" },
        ],
        "b",
        "Strengths र Weaknesses **आन्तरिक** हुन् भने Opportunities र Threats नियन्त्रणबाहिरको **बाह्य** वातावरणबाट उत्पन्न हुन्छन्।",
        "O र T बजार, सरकार र प्रविधिजस्ता बाह्य शक्ति हुन्।",
      ),
    ],
    lessonEn: [
      p(
        "The {{Business Environment|व्यावसायिक वातावरण}} combines controllable internal factors (Strengths and Weaknesses) and uncontrollable external macro forces (**PESTEL**: Political, Economic, Socio-cultural, Technological, Environmental, Legal) shaping Opportunities and Threats.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            {
              label: "Internal (Controllable)",
              detail: "Resources, culture, structure -> S & W",
              tone: "success",
            },
            { label: "Micro / Task Layer", detail: "Customers, rivals, suppliers, banks", tone: "warning" },
            {
              label: "Macro / PESTEL",
              detail: "Monetary policy, demographics, AI/tech, laws",
              tone: "primary",
            },
            { label: "Strategic Fit", detail: "Match Strengths to Opportunities", tone: "neutral" },
          ],
        },
        "Internal vs Task vs Macro Business Environment",
        "Environmental scanning acts as an early-warning system for regulatory and market shifts.",
      ),
      table(
        ["SWOT Element", "Origin", "Practical Example"],
        [
          [
            "Strength (S) / Weakness (W)",
            "Internal (within firm)",
            "Skilled engineering team vs outdated machinery",
          ],
          [
            "Opportunity (O) / Threat (T)",
            "External (macro/market)",
            "QR digital adoption vs new import tariff hike",
          ],
        ],
        "SWOT Matrix Breakdown",
      ),
      quickCheck(
        "In SWOT analysis, **Opportunities (O)** and **Threats (T)** originate from which environment?",
        [
          { id: "a", text: "Internal controllable environment" },
          { id: "b", text: "External uncontrollable environment" },
          { id: "c", text: "Solely internal finance department" },
        ],
        "b",
        "Strengths and Weaknesses are **internal**, whereas Opportunities and Threats come from the **external** micro/macro environment.",
        "Can a single firm control tax rates or competitor launches?",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "SWOT परीक्षामा उच्च ब्याजदर वा सरकारी कर वृद्धि आन्तरिक कमजोरी (Weakness) होइन, बाह्य खतरा (Threat) मा पर्छ भन्ने स्पष्ट राख्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "In exams, macro factors like NRB interest-rate hikes or tax changes are **Threats (external)**, never **Weaknesses (internal)**.",
      ),
    ],
    exampleNe: [
      p("PESTEL ढाँचामा नेपाल राष्ट्र बैंकको मौद्रिक नीति र जनसाङ्ख्यिक परिवर्तन (वैदेशिक रोजगारी) कुन घटकमा पर्दछन् ?"),
      step(1, "राष्ट्र बैंकको ब्याजदर र मुद्रास्फीति नीति **आर्थिक (Economic)** वातावरण हो।"),
      step(2, "युवा जनसङ्ख्याको बसाइँसराइ र उपभोग शैली **सामाजिक–सांस्कृतिक (Socio-cultural)** वातावरणमा पर्दछ।"),
    ],
    exampleEn: [
      p("Classify NRB monetary policy changes and youth migration trends under PESTEL."),
      step(1, "NRB interest rates and liquidity rules fall under the **Economic** factor."),
      step(
        2,
        "Demographic migration and shifting consumer lifestyles fall under the **Socio-cultural** factor.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("व्यावसायिक वातावरणको PESTEL विश्लेषणमा कुन कारक **आन्तरिक (नियन्त्रणयोग्य)** होइन ?")],
      en: [p("Which factor below belongs to the **uncontrollable external environment** of a business?")],
      options: [
        opt("a", "कम्पनीको संगठनात्मक संरचना", "Company organizational structure"),
        opt("b", "नेपाल सरकारको औद्योगिक तथा कर नीति", "Government industrial & tax policy"),
        opt("c", "कर्मचारीको कार्यक्षमता र तालिम", "Staff training & efficiency"),
        opt("d", "फर्मको आन्तरिक बजारीकरण बजेट", "Internal marketing budget"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "संगठनात्मक संरचना व्यवस्थापनले आफैँ परिवर्तन गर्न सक्ने आन्तरिक तत्व हो।",
            en: "Organizational structure can be redesigned internally by management.",
          },
          c: {
            ne: "तालिम र कार्यसंस्कृति आन्तरिक वातावरणका अङ्ग हुन्।",
            en: "Employee training is internally controlled.",
          },
        }),
        explanation: {
          ne: [
            p(
              "सरकारको कर तथा औद्योगिक नीति राजनीतिक–कानुनी (Political-Legal) बाह्य वातावरण हो जसलाई एउटै फर्मले नियन्त्रण गर्न सक्दैन।",
            ),
          ],
          en: [
            p(
              "Government tax and industrial laws belong to the external Political–Legal environment outside a single firm's control.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-bus-05-sole-trading",
    code: "c11-bus-05-t1",
    titleNe: "एकल व्यवसाय (Sole Trading): विशेषता, दर्ता र असीमित दायित्व",
    titleEn: "Sole Trading Concern: Features, Registration & Unlimited Liability",
    prefix: "NEB 11 Business Studies Ch5",
    lessonNe: [
      p(
        "{{एकल व्यवसाय|Sole Trading Concern}} एकै व्यक्तिको स्वामित्व, लगानी, नियन्त्रण र जोखिममा सञ्चालित सबैभन्दा पुरानो र सरल व्यावसायिक संगठन हो। यसमा मालिक र व्यवसाय बीच कानुनी पृथकता नहुने भएकाले **असीमित दायित्व (Unlimited Liability)** हुन्छ।",
      ),
      table(
        ["विशेषता", "एकल व्यवसायमा प्रभाव", "फाइदा / सीमा"],
        [
          ["एकल स्वामित्व र निर्णय", "गोपनीयता र छिटो निर्णय", "लामो परामर्श आवश्यक नपर्ने"],
          [
            "असीमित दायित्व (Unlimited)",
            "व्यावसायिक ऋण तिर्न निजी सम्पत्ति समेत दायी",
            "ऋणदातालाई सुरक्षा तर मालिकलाई उच्च जोखिम",
          ],
          ["सीमित पुँजी र निरन्तरता", "मालिकको मृत्यु वा अस्वस्थतामा व्यवसाय अवरुद्ध", "ठूला उद्योगका लागि अनुपयुक्त"],
        ],
        "एकल व्यवसायका सबल पक्ष र सीमाहरू",
      ),
      callout(
        "commonMistake",
        "एकल व्यवसायमा व्यवसाय र मालिक एउटै कानुनी अस्तित्व भएकाले 'Separate Legal Entity हुँदैन' — यही कारण असीमित दायित्व उत्पन्न हुन्छ।",
      ),
      quickCheck(
        "एकल व्यवसाय टाट पल्टिएर व्यावसायिक सम्पत्तिले ऋण नपुगेमा साहुले मालिकको **व्यक्तिगत घर/जग्गा** बाट समेत असुल गर्न पाउनु कुन विशेषता हो ?",
        [
          { id: "a", text: "सीमित दायित्व (Limited Liability)" },
          { id: "b", text: "असीमित दायित्व (Unlimited Liability)" },
          { id: "c", text: "स्थायी उत्तराधिकार (Perpetual Succession)" },
        ],
        "b",
        "एकल व्यवसायमा **असीमित दायित्व (Unlimited Liability)** हुने भएकाले व्यवसायको ऋण तिर्न निजी सम्पत्तिसमेत उत्तरदायी हुन्छ।",
        "कम्पनीमा सीमित र एकल व्यवसायमा असीमित दायित्व हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "A {{Sole Trading Concern|एकल व्यवसाय}} (sole proprietorship) is owned, financed, managed, and controlled by a single individual. Because law does not separate the owner from the firm, the proprietor bears **Unlimited Liability**.",
      ),
      table(
        ["Feature", "Operational Impact", "Trade-Off"],
        [
          [
            "Single ownership & quick control",
            "Instant decisions and complete trade secrecy",
            "Risk of narrow personal expertise",
          ],
          [
            "Unlimited liability",
            "Personal assets can be claimed to pay firm debts",
            "Deters large capital-intensive projects",
          ],
          [
            "Easy formation (Private Firm Act)",
            "Minimal registration cost at local ward/commerce office",
            "Lacks perpetual succession",
          ],
        ],
        "Merits and Limitations of Sole Trading",
      ),
      callout(
        "commonMistake",
        "Never write that a sole proprietorship has a 'separate legal entity' — only incorporated companies and registered cooperatives have separate legal personality.",
      ),
      quickCheck(
        "If a sole proprietorship fails and business assets cannot cover creditors, why can creditors claim the owner's personal assets?",
        [
          { id: "a", text: "Limited liability rule" },
          { id: "b", text: "Unlimited liability without separate legal entity" },
          { id: "c", text: "Perpetual succession" },
        ],
        "b",
        "Because a sole trading concern lacks separate legal personality, its owner has **unlimited liability** extending to personal property.",
        "The owner and the proprietorship are one legal person.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "नेपालमा एकल व्यवसाय **प्राइभेट फर्म रजिस्ट्रेसन ऐन, २०१४** (र स्थानीय तह/वाणिज्य कार्यालय) अन्तर्गत दर्ता गरिन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "In Nepal, sole trading firms register under the **Private Firm Registration Act, 2014** (plus ward/PAN registration).",
      ),
    ],
    exampleNe: [
      p("किराना पसल, सिलाइ केन्द्र र सानो बेकरी किन एकल व्यवसायका रूपमा सञ्चालन गर्न उपयुक्त हुन्छन् ?"),
      step(1, "कम प्रारम्भिक पुँजी, छिटो ग्राहक सेवा र मालिकको प्रत्यक्ष निगरानी चाहिने हुँदा।"),
      step(2, "कानुनी औपचारिकता कम भई सम्पूर्ण नाफा मालिक एक्लैले उपभोग गर्न सक्ने हुँदा।"),
    ],
    exampleEn: [
      p("Why are retail grocery shops, salons, and local bakeries well suited to sole proprietorship?"),
      step(1, "They require modest capital, personalized customer care, and swift day-to-day decisions."),
      step(2, "Formation costs are low and the owner retains 100% of net profits."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("नेपालमा एकल स्वामित्व व्यवसाय मुख्यतः कुन ऐनअन्तर्गत दर्ता गरिन्छ ?")],
      en: [p("Under which Act is a sole trading firm primarily registered in Nepal?")],
      options: [
        opt("a", "कम्पनी ऐन, २०६३", "Companies Act, 2063"),
        opt("b", "सहकारी ऐन, २०७४", "Cooperatives Act, 2074"),
        opt("c", "प्राइभेट फर्म रजिस्ट्रेसन ऐन, २०१४", "Private Firm Registration Act, 2014"),
        opt("d", "साझेदारी ऐन, २०२०", "Partnership Act, 2020"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "कम्पनी ऐन २०६३ प्राइभेट वा पब्लिक लिमिटेड कम्पनीका लागि हो।",
            en: "Companies Act 2063 governs Private and Public Limited companies.",
          },
          d: {
            ne: "साझेदारी ऐन २०२० दुई वा बढी व्यक्ति मिलेर चलाउने फर्मका लागि हो।",
            en: "Partnership Act 2020 applies to multi-partner firms.",
          },
        }),
        explanation: {
          ne: [p("एकल स्वामित्व भएको प्राइभेट फर्म **प्राइभेट फर्म रजिस्ट्रेसन ऐन, २०१४ (BS)** अनुसार दर्ता गरिन्छ।")],
          en: [
            p(
              "Sole proprietorships in Nepal are registered under the **Private Firm Registration Act, 2014**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-bus-06-partnership",
    code: "c11-bus-06-t1",
    titleNe: "साझेदारी फर्म: साझेदारी ऐन २०२०, सम्झौतापत्र र साझेदारका प्रकार",
    titleEn: "Partnership Firm: Partnership Act 2020, Deed & Types of Partners",
    prefix: "NEB 11 Business Studies Ch6",
    lessonNe: [
      p(
        "{{साझेदारी व्यवसाय|Partnership Firm}} भनेको नेपालको **साझेदारी ऐन, २०२०** बमोजिम एउटै नाममा नाफा बाँड्ने गरी दुई वा सोभन्दा बढी व्यक्तिहरू बीच लिखित/मौखिक सम्झौता (Partnership Deed) द्वारा सञ्चालित व्यवसाय हो।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "न्यूनतम २ साझेदार", detail: "कम्पनी ऐनअनुसार अधिकतम २० सीमा", tone: "primary" },
            { label: "साझेदारी पत्र (Deed)", detail: "पुँजी, नाफा-नोक्सान अनुपात र कर्तव्य", tone: "neutral" },
            { label: "पारस्परिक एजेन्सी", detail: "हरेक साझेदार मालिक र एजेन्ट दुवै", tone: "warning" },
            {
              label: "संयुक्त र व्यक्तिगत दायित्व",
              detail: "Joint & Several Unlimited Liability",
              tone: "success",
            },
          ],
        },
        "साझेदारी व्यवसायका मुख्य स्तम्भहरू",
        "निवेश गरेर व्यवस्थापनमा भाग नलिने साझेदारलाई निष्क्रिय (Sleeping/Dormant Partner) भनिन्छ।",
      ),
      table(
        ["साझेदार प्रकार", "पुँजी लगानी", "व्यवस्थापनमा सहभागिता", "तेस्रो पक्षप्रति दायित्व"],
        [
          ["सक्रिय (Active)", "गर्दछ", "गर्दछ", "असीमित"],
          ["निष्क्रिय (Sleeping/Dormant)", "गर्दछ", "गर्दैन", "असीमित"],
          ["नाममात्रको (Nominal)", "गर्दैन (नाम मात्र दिन्छ)", "गर्दैन", "असीमित (प्रदर्शनका कारण)"],
        ],
        "साझेदारहरूको वर्गीकरण",
      ),
      quickCheck(
        "लिखित साझेदारी पत्र (Partnership Deed) मा **नाफा–नोक्सान विभाजन अनुपात उल्लेख नभएको खण्डमा** साझेदारी ऐनअनुसार नाफा कसरी बाँडिन्छ ?",
        [
          { id: "a", text: "लगानी गरेको पुँजीको अनुपातमा" },
          { id: "b", text: "सबै साझेदारहरू बीच बराबर (Equally)" },
          { id: "c", text: "सक्रिय साझेदारलाई दोब्बर" },
        ],
        "b",
        "कुनै विपरीत सम्झौता नभएमा साझेदारी ऐन, २०२० बमोजिम सबै साझेदारहरूले **बराबर (Equally)** नाफा–नोक्सान बाँड्नुपर्छ।",
        "पुँजी बराबर नभए पनि सम्झौता नहुँदा नियम बराबर हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Under Nepal's **Partnership Act, 2020**, a {{Partnership Firm|साझेदारी फर्म}} arises when two or more persons agree (via a written **Partnership Deed**) to share profits of a business carried on by all or any of them acting for all (**Mutual Agency**).",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "2+ Partners", detail: "Combined capital & diverse skills", tone: "primary" },
            {
              label: "Partnership Deed",
              detail: "Profit ratio, capital, interest & duties",
              tone: "neutral",
            },
            { label: "Mutual Agency", detail: "Each partner binds all other partners", tone: "warning" },
            { label: "Joint & Several", detail: "Unlimited liability across all partners", tone: "success" },
          ],
        },
        "Core Legal Foundations of a Partnership Firm",
        "Mutual agency means every partner acts simultaneously as both Principal and Agent.",
      ),
      table(
        ["Partner Type", "Contributes Capital", "Manages Operations", "Liability to Creditors"],
        [
          ["Active Partner", "Yes", "Yes", "Unlimited"],
          ["Sleeping (Dormant)", "Yes", "No", "Unlimited (same as active)"],
          ["Nominal Partner", "No (lends name/credit)", "No", "Unlimited (by holding out)"],
        ],
        "Comparison of Partner Types",
      ),
      quickCheck(
        "When a Partnership Deed is silent on the **profit-sharing ratio**, how must profits and losses be distributed?",
        [
          { id: "a", text: "In proportion to capital contributed" },
          { id: "b", text: "Equally among all partners" },
          { id: "c", text: "70% to active and 30% to sleeping partners" },
        ],
        "b",
        "Unless explicitly agreed otherwise in the Deed, the Partnership Act mandates **equal sharing** regardless of capital differences.",
        "Check default statutory rule when the contract omits a ratio.",
      ),
    ],
    noteNe: [
      callout(
        "warning",
        "साझेदारी ऐन, २०२० को दफा १२ अनुसार दर्ता नभएको साझेदारी फर्मले तेस्रो पक्षविरुद्ध अदालतमा मुद्दा हाल्न सक्दैन।",
      ),
    ],
    noteEn: [
      callout(
        "warning",
        "Under the Partnership Act 2020, an **unregistered partnership** loses legal standing to sue third parties in court to enforce contracts.",
      ),
    ],
    exampleNe: [
      p(
        "साझेदार $A$ ले रु ६ लाख र $B$ ले रु ४ लाख लगानी गरी साझेदारी पत्र बिना रु १,००,००० नाफा कमाए। प्रत्येकको भाग कति हुन्छ ?",
      ),
      step(1, "साझेदारी पत्रमा अनुपात उल्लेख नभएकाले पुँजी अनुपात ($6:4$) लागू हुँदैन।"),
      step(
        2,
        "कानुनी नियमअनुसार बराबर अर्थात् $A = \\text{रु } 50{,}000$ र $B = \\text{रु } 50{,}000$ प्राप्त गर्छन्।",
      ),
    ],
    exampleEn: [
      p(
        "Partners $A$ (Rs. $6$ lakh) and $B$ (Rs. $4$ lakh) earn Rs. $100{,}000$ profit without signing any profit-ratio clause. Find each share.",
      ),
      step(1, "Because there is no agreed ratio, capital ratio ($6:4$) does not apply."),
      step(
        2,
        "Statute mandates equal distribution: $A = \\text{Rs. } 50{,}000$ and $B = \\text{Rs. } 50{,}000$.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 3,
      ne: [p("लगानी गर्ने, नाफा–नोक्सान बराबरी व्यहोर्ने तर दैनिक व्यवस्थापनमा भाग नलिने साझेदारलाई के भनिन्छ ?")],
      en: [
        p(
          "What is a partner who invests capital and shares unlimited liability, yet takes no part in active management?",
        ),
      ],
      options: [
        opt("a", "नाममात्रको साझेदार (Nominal Partner)", "Nominal Partner"),
        opt("b", "निष्क्रिय / सुसुप्त साझेदार (Sleeping/Dormant Partner)", "Sleeping / Dormant Partner"),
        opt("c", "नाबालक साझेदार (Minor)", "Minor Partner"),
        opt("d", "अर्ध–साझेदार (Partner by Estoppel)", "Partner by Estoppel"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "नाममात्रको साझेदारले न पुँजी लगानी गर्छ न नाफामा हिस्सा लिन्छ; ऊ केवल आफ्नो प्रतिष्ठा (नाउ) दिन्छ।",
            en: "A Nominal partner contributes neither capital nor management, only their name.",
          },
          d: {
            ne: "Partner by Estoppel बाहिरी व्यक्ति हो जसले साझेदारजस्तो व्यवहार गरेर विश्वसनीयता देखाएको मात्र हुन्छ।",
            en: "Partner by Estoppel is an outsider held liable due to representing themselves as a partner.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**निष्क्रिय (Sleeping/Dormant)** साझेदारले पुँजी लगानी गरी नाफा–नोक्सान र असीमित दायित्व बोक्छ तर व्यवस्थापनमा संलग्न हुँदैन।",
            ),
          ],
          en: [
            p(
              "A **Sleeping (Dormant) Partner** invests capital, shares profits/losses with unlimited liability, and stays passive in day-to-day operations.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-bus-07-company",
    code: "c11-bus-07-t1",
    titleNe: "संयुक्त पुँजी कम्पनी: कम्पनी ऐन २०६३, प्राइभेट vs पब्लिक र बहुराष्ट्रिय कम्पनी",
    titleEn: "Joint Stock Company — Companies Act 2063, Private vs Public & MNCs",
    prefix: "NEB 11 Business Studies Ch7",
    lessonNe: [
      p(
        "{{संयुक्त पुँजी कम्पनी|Joint Stock Company}} कानुनद्वारा सिर्जित कृत्रिम व्यक्ति हो जसको **पृथक कानुनी अस्तित्व**, **स्थायी उत्तराधिकार (Perpetual Succession)** र शेयरधनीको **सीमित दायित्व** हुन्छ। नेपालमा यो कम्पनी रजिष्ट्रारको कार्यालय (OCR) मा **कम्पनी ऐन, २०६३** अन्तर्गत दर्ता हुन्छ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "प्रवर्धन (Promotion)", detail: "प्रबन्धपत्र (MOA) र नियमावली (AOA) तयारी", tone: "primary" },
            { label: "OCR दर्ता", detail: "संस्थापना प्रमाणपत्र (Certificate of Incorporation)", tone: "neutral" },
            { label: "प्राइभेट (Pvt. Ltd.)", detail: "तुरुन्त व्यवसाय सुरु गर्न पाउने", tone: "warning" },
            { label: "पब्लिक (Ltd.)", detail: "कारोबार सुरुवात प्रमाणपत्र + IPO सेयर", tone: "success" },
          ],
        },
        "नेपालमा कम्पनी ऐन २०६३ बमोजिम कम्पनी दर्ता प्रक्रिया",
        "प्रबन्धपत्र (MOA) ले कम्पनीको उद्देश्य र बाह्य सीमा तोक्छ भने नियमावली (AOA) ले आन्तरिक सञ्चालन नियम तोक्छ।",
      ),
      table(
        ["आधार", "प्राइभेट कम्पनी (Pvt. Ltd.)", "पब्लिक कम्पनी (Public Ltd.)"],
        [
          ["सेयरधनी सङ्ख्या", "१ देखि १०१ सम्म (संशोधित ऐन)", "न्यूनतम ७, अधिकतम असीमित"],
          [
            "सेयर हस्तान्तरण र IPO",
            "सेयर हस्तान्तरणमा बन्देज, IPO जारी नगर्ने",
            "सेयर स्वतन्त्र किनबेच (NEPSE) र सर्वसाधारणमा IPO",
          ],
          [
            "व्यवसाय सुरुवात प्रमाणपत्र",
            "संस्थापना लगत्तै सुरु गर्न पाउने",
            "कारोबार अनुमति प्रमाणपत्र (Commencement) पछि मात्र",
          ],
        ],
        "प्राइभेट र पब्लिक कम्पनी बीच भिन्नता (नेपाल कम्पनी ऐन २०६३)",
      ),
      quickCheck(
        "कम्पनी ऐन, २०६३ (संशोधनसहित) अनुसार **पब्लिक लिमिटेड कम्पनी** स्थापना गर्न न्यूनतम कति जना संस्थापक शेयरधनी र **प्राइभेट कम्पनी** मा अधिकतम कति जना आवश्यक छ ?",
        [
          { id: "a", text: "पब्लिक न्यूनतम २, प्राइभेट अधिकतम ५०" },
          { id: "b", text: "पब्लिक न्यूनतम ७, प्राइभेट अधिकतम १०१" },
          { id: "c", text: "पब्लिक न्यूनतम ५, प्राइभेट अधिकतम २०" },
        ],
        "b",
        "नेपालको कम्पनी ऐन, २०६३ अनुसार पब्लिक कम्पनीमा **न्यूनतम ७** (अधिकतम असीमित) र प्राइभेट कम्पनीमा **१ देखि अधिकतम १०१** सेयरधनी रहन सक्छन्।",
        "पब्लिकमा ७, प्राइभेटमा १०१ (२०७४ संशोधनपछि)।",
      ),
    ],
    lessonEn: [
      p(
        "Registered under Nepal's **Companies Act, 2063** at the Office of the Company Registrar (OCR), a {{Joint Stock Company|संयुक्त पुँजी कम्पनी}} is an artificial legal person possessing **separate legal entity**, **perpetual succession**, and **limited liability**.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Promotion & Docs", detail: "Prepare MOA & AOA", tone: "primary" },
            { label: "OCR Incorporation", detail: "Certificate of Incorporation issued", tone: "neutral" },
            { label: "Private Ltd.", detail: "May begin business immediately", tone: "warning" },
            { label: "Public Ltd.", detail: "Needs Certificate of Commencement + IPO", tone: "success" },
          ],
        },
        "Company Incorporation Flow under Nepal's Companies Act, 2063",
        "**MOA (प्रबन्धपत्र)** defines external objectives and capital limits; **AOA (नियमावली)** governs internal bylaws.",
      ),
      table(
        ["Criterion", "Private Company (Pvt. Ltd.)", "Public Company (Public Ltd.)"],
        [
          ["Shareholders", "Minimum 1, Maximum 101", "Minimum 7, No maximum cap"],
          [
            "Public Capital (IPO)",
            "Prohibited from public invitation",
            "Permitted via Prospectus & NEPSE listing",
          ],
          ["Commencement Approval", "Not required separately", "Mandatory Certificate of Commencement"],
        ],
        "Private vs Public Limited Company in Nepal",
      ),
      quickCheck(
        "Under Nepal's Companies Act 2063 (as amended), what is the minimum shareholder count for a **Public Company** and maximum limit for a **Private Company**?",
        [
          { id: "a", text: "Min 2 Public, Max 50 Private" },
          { id: "b", text: "Min 7 Public, Max 101 Private" },
          { id: "c", text: "Min 5 Public, Max 20 Private" },
        ],
        "b",
        "Nepal's Companies Act prescribes at least **7** shareholders for a Public company and **1 to 101** shareholders for a Private company.",
        "Recall the 2074 amendment raising Private Ltd. cap from 50 to 101.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**बहुराष्ट्रिय कम्पनी (MNC)** को मुख्यालय एक देशमा रही नेपाल (जस्तै Unilever Nepal, Ncell, Dabur Nepal) जस्ता विभिन्न देशमा सहायक कम्पनीमार्फत उत्पादन र व्यापार गर्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "A **Multinational Company (MNC)** operates production or service subsidiaries across multiple countries under centralized parent strategy (e.g., Unilever Nepal, Dabur Nepal).",
      ),
    ],
    exampleNe: [
      p(
        "यदि एउटी शेयरधनीले रु १०० दरको ५०० शेयर लिएकी छिन् (प्रति शेयर रु ७० चुक्ता) र कम्पनी विघटनमा गयो भने उनको अधिकतम दायित्व कति हुन्छ ?",
      ),
      step(1, "कम्पनीमा शेयरधनीको दायित्व नतिरेको शेयर अङ्कित मूल्य (Unpaid face value) सम्म मात्र सीमित हुन्छ।"),
      step(
        2,
        "प्रति शेयर बाँकी $= 100 - 70 = \\text{रु } 30 \\implies 500 \\times 30 = \\text{रु } 15{,}000$ मात्र। निजी सम्पत्ति दाबी गर्न मिल्दैन।",
      ),
    ],
    exampleEn: [
      p(
        "A shareholder holds $500$ shares of Rs. $100$ par (Rs. $70$ paid-up) when a limited company liquidates. What is her maximum liability?",
      ),
      step(
        1,
        "Under limited liability, a member is liable strictly for the unpaid nominal value on shares held.",
      ),
      step(
        2,
        "Unpaid amount per share $= 100 - 70 = \\text{Rs. } 30 \\implies 500 \\times 30 = \\text{Rs. } 15{,}000$ maximum.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("कम्पनीको मुख्य उद्देश्य, ठेगाना, अधिकृत पुँजी र बाह्य कार्यक्षेत्र तोक्ने मूल कानुनी दस्तावेज कुन हो ?")],
      en: [
        p(
          "Which charter document defines a company's objectives, registered office, authorized capital, and external scope?",
        ),
      ],
      options: [
        opt("a", "प्रबन्धपत्र (Memorandum of Association — MOA)", "Memorandum of Association (MOA)"),
        opt("b", "नियमावली (Articles of Association — AOA)", "Articles of Association (AOA)"),
        opt("c", "विवरणपत्र (Prospectus)", "Prospectus"),
        opt("d", "शेयर प्रमाणपत्र", "Share Certificate"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "नियमावली (AOA) ले कम्पनीभित्रका आन्तरिक नियम र सञ्चालक समितिको अधिकार मात्र तोक्छ।",
            en: "AOA defines internal management bylaws subordinate to the MOA.",
          },
          c: {
            ne: "विवरणपत्र (Prospectus) पब्लिक कम्पनीले सर्वसाधारणमा सेयर/ऋणपत्र जारी गर्दा निकाल्ने आमन्त्रण पत्र हो।",
            en: "A Prospectus invites the public to subscribe for shares or debentures.",
          },
        }),
        explanation: {
          ne: [p("**प्रबन्धपत्र (MOA)** कम्पनीको संविधान हो जसले बाह्य जगतसँगको सीमा, उद्देश्य, नाम र पुँजी स्पष्ट पार्छ।")],
          en: [
            p(
              "The **Memorandum of Association (MOA)** acts as the company's constitution defining objectives and external boundaries.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-bus-08-cooperatives",
    code: "c11-bus-08-t1",
    titleNe: "सहकारी संस्था (सहकारी ऐन २०७४) र सार्वजनिक संस्थानहरू",
    titleEn: "Cooperatives (Cooperative Act 2074) & Public Enterprises in Nepal",
    prefix: "NEB 11 Business Studies Ch8",
    lessonNe: [
      p(
        "{{सहकारी संस्था|Cooperative Society}} भन्नाले आर्थिक तथा सामाजिक रूपमा कमजोर वा समान उद्देश्य भएका व्यक्तिहरूको स्वैच्छिक सहभागितामा **नाफाभन्दा सेवा र पारस्परिक हित** का लागि **एक व्यक्ति एक मत (One Member, One Vote)** सिद्धान्तमा सञ्चालित संस्था हो।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "स्वैच्छिक सदस्यता", detail: "जाति, लिङ्ग, धर्म भेदभाव रहित प्रवेश", tone: "primary" },
            { label: "लोकतान्त्रिक नियन्त्रण", detail: "पुँजी जति भए नि १ सदस्य = १ मत", tone: "neutral" },
            { label: "सहकारी ऐन २०७४", detail: "आर्थिक सहभागिता + लाभांश सीमितता", tone: "warning" },
            { label: "समुदाय समृद्धि", detail: "बचत-ऋण, कृषि, दुग्ध र उपभोक्ता सहकारी", tone: "success" },
          ],
        },
        "सहकारीका ७ अन्तर्राष्ट्रिय सिद्धान्त र नेपालमा सञ्चालन",
        "सार्वजनिक संस्थान (Public Enterprises — जस्तै NEA, NTC) मा सरकारको ५१% वा सोभन्दा बढी स्वामित्व हुन्छ।",
      ),
      table(
        ["संस्थाको रूप", "मुख्य उद्देश्य", "मताधिकार नियम"],
        [
          ["सहकारी (Cooperative)", "सदस्य सेवा र आर्थिक उन्नति", "१ सदस्य = १ मत (पुँजीसँग सरोकार छैन)"],
          ["कम्पनी (Company)", "शेयरधनी नाफा अधिकतमकरण", "१ शेयर = १ मत"],
          ["सार्वजनिक संस्थान (PE)", "जनसेवा र आधारभूत पूर्वाधार", "नेपाल सरकारको बहुमत नियन्त्रण (>५०% सेयर)"],
        ],
        "सहकारी, कम्पनी र सार्वजनिक संस्थान तुलना",
      ),
      quickCheck(
        "सहकारी संस्थामा कुनै सदस्यसँग १० कित्ता सेयर छ र अर्कोसँग १,००० कित्ता सेयर छ भने साधारणसभामा मताधिकार कसरी लागू हुन्छ ?",
        [
          { id: "a", text: "१,००० कित्ता हुनेलाई १,००० मत" },
          { id: "b", text: "दुवै सदस्यलाई समान १–१ मत ('एक सदस्य, एक मत')" },
          { id: "c", text: "कित्ता आधारमा आनुपातिक मत" },
        ],
        "b",
        "सहकारी लोकतान्त्रिक नियन्त्रण सिद्धान्तअनुसार सेयर सङ्ख्या जतिसुकै भए पनि **'एक व्यक्ति, एक मत'** प्रणाली लागू हुन्छ।",
        "सहकारी पुँजीको होइन, सदस्य व्यक्तिको संगठन हो।",
      ),
    ],
    lessonEn: [
      p(
        "Governed in Nepal by the **Cooperatives Act, 2074**, a {{Cooperative Society|सहकारी संस्था}} is an autonomous voluntary association prioritizing **service over profit** and operating democratically on the **'One Member, One Vote'** rule.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Voluntary Membership", detail: "Open entry without discrimination", tone: "primary" },
            {
              label: "Democratic Control",
              detail: "1 Member = 1 Vote regardless of shares",
              tone: "neutral",
            },
            { label: "Equitable Surplus", detail: "Dividend cap & patronage bonus", tone: "warning" },
            {
              label: "Community Impact",
              detail: "Dairy, savings-credit, agriculture co-ops",
              tone: "success",
            },
          ],
        },
        "ICA Cooperative Principles in Practice",
        "Public Enterprises (e.g., Nepal Electricity Authority, Nepal Telecom) maintain >= 51% government ownership for public utilities.",
      ),
      table(
        ["Organization Type", "Primary Goal", "Voting Principle", "Ownership"],
        [
          ["Cooperative Society", "Mutual member welfare & service", "1 Member = 1 Vote", "Local members"],
          [
            "Joint Stock Company",
            "Shareholder profit & wealth",
            "1 Share = 1 Vote",
            "Private/public investors",
          ],
          [
            "Public Enterprise",
            "Public infrastructure & balanced growth",
            "State/board control",
            "Government (>= 51% equity)",
          ],
        ],
        "Cooperatives vs Companies vs Public Enterprises",
      ),
      quickCheck(
        "In a cooperative society, if Member A holds 10 shares and Member B holds 500 shares, how many votes do they cast at the AGM?",
        [
          { id: "a", text: "Member B casts 50× more votes" },
          { id: "b", text: "1 vote each ('One Member, One Vote')" },
          { id: "c", text: "Votes proportional to loan balance" },
        ],
        "b",
        "Democratic member control guarantees **1 Member = 1 Vote**, preventing wealthy shareholders from dominating the cooperative.",
        "Unlike joint-stock companies, cooperatives vote per person, not per share.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "सार्वजनिक संस्थान गठनका तीन ढाँचा: (१) विभागीय उपक्रम (Departmental), (२) वैधानिक निगम (विशेष ऐन: जस्तै ने.वि.प्रा.), र (३) सरकारी कम्पनी (कम्पनी ऐन: जस्तै नेपाल टेलिकम)।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Three legal forms of Public Enterprises in Nepal: Departmental Undertakings, Statutory Corporations (special Act, e.g., NEA), and Government Companies (Companies Act, e.g., Nepal Telecom).",
      ),
    ],
    exampleNe: [
      p("नेपालका ग्रामीण भेगमा दुग्ध उत्पादक सहकारी संस्थाले किसानलाई कसरी लाभ दिन्छ ?"),
      step(1, "बिचौलिया बिना साना किसानहरूको दूध एकत्रित गरी उचित मूल्य र चिलिङ भ्याट सुविधा दिलाउँछ।"),
      step(2, "वर्षको अन्त्यमा कारोबार अनुपातमा संरक्षण बोनस (Patronage refund) सदस्य किसानमै फिर्ता बाँड्छ।"),
    ],
    exampleEn: [
      p("How does a rural Dairy Cooperative benefit small dairy farmers in Nepal?"),
      step(
        1,
        "It pools daily milk output, eliminates exploitative middlemen, and provides collective chilling/veterinary support.",
      ),
      step(2, "Annual surplus returns to farmers in proportion to their milk deliveries (patronage bonus)."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "संसदको **विशेष ऐन (Special Act)** द्वारा स्थापित सार्वजनिक संस्थान (जस्तै नेपाल राष्ट्र बैंक वा नेपाल विद्युत प्राधिकरण) कुन श्रेणीमा पर्दछ ?",
        ),
      ],
      en: [
        p(
          "A Public Enterprise established by a **Special Act of Parliament** (e.g., Nepal Electricity Authority or NRB) is called:",
        ),
      ],
      options: [
        opt("a", "विभागीय उपक्रम (Departmental Undertaking)", "Departmental Undertaking"),
        opt("b", "निजी साझेदारी", "Private Partnership"),
        opt("c", "वैधानिक निगम / सार्वजनिक संस्थान (Statutory Corporation)", "Statutory Corporation"),
        opt("d", "एकल व्यवसाय", "Sole Proprietorship"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "विभागीय उपक्रम (जस्तै हुलाक सेवा) सिधै मन्त्रालयअन्तर्गत चल्छ, छुट्टै ऐनद्वारा स्वायत्त निगम हुँदैन।",
            en: "Departmental undertakings run directly under a ministry without a separate corporate statute.",
          },
          b: {
            ne: "सार्वजनिक संस्थान सरकारी स्वामित्वमा हुन्छ।",
            en: "Public enterprises have majority state ownership.",
          },
        }),
        explanation: {
          ne: [
            p(
              "संसदबाट पारित विशेष ऐनअन्तर्गत छुट्टै कानुनी व्यक्तित्वसहित गठन हुने संस्थानलाई **वैधानिक निगम (Statutory Corporation)** भनिन्छ।",
            ),
          ],
          en: [
            p(
              "Enterprises created by a **Special Act of Parliament** defining powers and autonomy are **Statutory Corporations**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-bus-09-business-ethics",
    code: "c11-bus-09-t1",
    titleNe: "व्यावसायिक नैतिकता र संस्थागत सामाजिक उत्तरदायित्व (CSR)",
    titleEn: "Business Ethics & Corporate Social Responsibility (CSR)",
    prefix: "NEB 11 Business Studies Ch9",
    lessonNe: [
      p(
        "{{व्यावसायिक नैतिकता|Business Ethics}} भन्नाले व्यवसाय सञ्चालन गर्दा अपनाइने इमान्दारी, निष्पक्षता र नैतिक आचरण हो भने {{संस्थागत सामाजिक उत्तरदायित्व|CSR}} भन्नाले व्यवसायले समाज, वातावरण, ग्राहक र कर्मचारीप्रति निभाउने स्वेच्छिक तथा कानुनी जिम्मेवारी हो।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "सेयरधनी र मालिक", detail: "निष्पक्ष लाभांश र पारदर्शी लेखा", tone: "primary" },
            { label: "ग्राहक (Consumers)", detail: "शुद्ध तौल, सुरक्षित गुणस्तर, उचित मूल्य", tone: "success" },
            { label: "कर्मचारी (Employees)", detail: "न्यायोचित ज्याला र सुरक्षित कार्यस्थल", tone: "neutral" },
            { label: "समाज र वातावरण", detail: "प्रदूषण नियन्त्रण, शिक्षा/स्वास्थ्य CSR", tone: "warning" },
          ],
        },
        "सरोकारवालाहरू (Stakeholders) प्रति व्यावसायिक सामाजिक उत्तरदायित्व",
        "नेपालको औद्योगिक व्यवसाय ऐनअनुसार तोकिएका ठूला उद्योगले वार्षिक खुद नाफाको कम्तीमा १% CSR मा खर्च गर्नुपर्ने व्यवस्था छ।",
      ),
      table(
        ["सरोकारवाला वर्ग", "नैतिक र सामाजिक दायित्वका उदाहरण"],
        [
          ["उपभोक्ता (Consumers)", "मिसावट नगर्ने, म्याद नाघेको सामान नबेच्ने, सही मूल्यसूची राख्ने"],
          ["कर्मचारी (Employees)", "बालश्रम निषेध, समयमै पारिश्रमिक, सामाजिक सुरक्षा (SSF)"],
          ["सरकार र वातावरण", "नियमित कर/भ्याट भुक्तानी, वृक्षारोपण र फोहोर पानी प्रशोधन"],
        ],
        "विभिन्न सरोकारवालाप्रति दायित्व",
      ),
      quickCheck(
        "कारोबारमा सही तौल, शुद्ध गुणस्तर र उचित मूल्य कायम राख्नु व्यवसायको मुख्यतः कसप्रतिको सामाजिक उत्तरदायित्व हो ?",
        [
          { id: "a", text: "प्रतिस्पर्धी फर्महरूप्रति" },
          { id: "b", text: "उपभोक्ता / ग्राहकप्रति (Towards Consumers)" },
          { id: "c", text: "आपूर्तिकर्ता बैंकप्रति" },
        ],
        "b",
        "सुरक्षित वस्तु, शुद्ध तौल र भ्रामक विज्ञापन नगरी सही मूल्य दिनु **उपभोक्ता (Consumers)** प्रतिको प्रमुख सामाजिक दायित्व हो।",
        "तौल र गुणस्तरले कसको हित रक्षा गर्छ?",
      ),
    ],
    lessonEn: [
      p(
        "{{Business Ethics|व्यावसायिक नैतिकता}} defines moral fairness and integrity in commercial decisions, while {{Corporate Social Responsibility|CSR}} encompasses a company's economic, legal, ethical, and philanthropic duties toward all stakeholders.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Shareholders", detail: "Fair return & transparent audits", tone: "primary" },
            { label: "Consumers", detail: "Safe quality, accurate weights, honest ads", tone: "success" },
            { label: "Employees", detail: "Safe workplace, fair pay, SSF benefits", tone: "neutral" },
            {
              label: "Society & Ecology",
              detail: "Emission control & community CSR (>=1%)",
              tone: "warning",
            },
          ],
        },
        "Corporate Social Responsibility Across Key Stakeholders",
        "Under Nepal's Industrial Enterprises Act, qualifying medium/large industries allocate at least 1% of net annual profit to CSR.",
      ),
      table(
        ["Stakeholder", "CSR & Ethical Commitments"],
        [
          ["Consumers", "Zero adulteration, clear expiry/MRP labeling, after-sales warranty"],
          ["Employees", "Zero child labor, safe OSH conditions, training & SSF enrollment"],
          ["Environment & State", "Effluent treatment, green energy, full tax & VAT compliance"],
        ],
        "Stakeholder-Wise Ethical Responsibility",
      ),
      quickCheck(
        "Ensuring unadulterated products, accurate weights, and honest labeling satisfies responsibility toward which stakeholder?",
        [
          { id: "a", text: "Rival competitors" },
          { id: "b", text: "Consumers" },
          { id: "c", text: "Trade unions" },
        ],
        "b",
        "Product safety, fair pricing, and truthful labeling fulfill direct responsibility toward **consumers**.",
        "Who directly purchases and uses the finished good?",
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "Carroll's CSR Pyramid मा ४ तह हुन्छन्: (१) आर्थिक (नाफा), (२) कानुनी (नियम पालना), (३) नैतिक (न्यायपूर्ण आचरण), र (४) परोपकारी (समाज सेवा)।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "Carroll's CSR Pyramid climbs through 4 tiers: **Economic** (be profitable) -> **Legal** (obey law) -> **Ethical** (do what is right) -> **Philanthropic** (be a good corporate citizen).",
      ),
    ],
    exampleNe: [
      p("औद्योगिक व्यवसाय ऐन, २०७६ बमोजिम रु १ करोड खुद नाफा कमाउने ठूला उद्योगले न्यूनतम कति CSR बजेट छुट्याउनुपर्छ ?"),
      step(1, "ऐनअनुसार खुद नाफाको कम्तीमा $1\\%$ CSR मा खर्च गर्नुपर्छ।"),
      step(
        2,
        "$1{,}00{,}00{,}000 \\times 1\\% = \\text{रु } 1{,}00{,}000$ शिक्षा, स्वास्थ्य वा विपद्/पर्यावरण कोषमा।",
      ),
    ],
    exampleEn: [
      p(
        "If a qualifying large enterprise in Nepal earns Rs. $10{,}000{,}000$ net profit, compute its minimum mandatory 1% CSR spend.",
      ),
      step(1, "Nepal's Industrial Enterprises Act requires at least $1\\%$ of annual net profit on CSR."),
      step(2, "$10{,}000{,}000 \\times 0.01 = \\text{Rs. } 100{,}000$."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "नेपालको औद्योगिक व्यवसाय ऐन अनुसार तोकिएका मझौला तथा ठूला उद्योगले वार्षिक खुद मुनाफाको कम्तीमा कति प्रतिशत CSR मा छुट्याउनुपर्छ ?",
        ),
      ],
      en: [
        p(
          "Under Nepal's Industrial Enterprises Act, qualifying medium and large industries must allocate at least what % of net profit to CSR?",
        ),
      ],
      options: [
        opt("a", "$1\\%$", "$1\\%$"),
        opt("b", "$5\\%$", "$5\\%$"),
        opt("c", "$10\\%$", "$10\\%$"),
        opt("d", "$0.25\\%$", "$0.25\\%$"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "५% होइन, औद्योगिक व्यवसाय ऐनले न्यूनतम **१%** तोकेको छ।",
            en: "The statutory floor in Nepal is $1\\%$, not $5\\%$.",
          },
          c: {
            ne: "१०% अनिवार्य CSR दर होइन।",
            en: "$10\\%$ is far above the statutory requirement.",
          },
        }),
        explanation: {
          ne: [
            p(
              "नेपालको औद्योगिक व्यवसाय ऐनअनुसार वार्षिक खुद मुनाफाको **कम्तीमा १%** संस्थागत सामाजिक उत्तरदायित्व (CSR) मा खर्च गर्नुपर्ने कानुनी व्यवस्था छ।",
            ),
          ],
          en: [
            p(
              "Qualifying industries in Nepal must allocate at least **$1\\%$ of annual net profit** to CSR initiatives.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-bus-10-taxation",
    code: "c11-bus-10-t1",
    titleNe: "नेपालमा व्यावसायिक कर: आयकर ऐन २०५८, १३% VAT र IRD स्थायी लेखा नम्बर (PAN)",
    titleEn: "Business Taxation in Nepal: Income Tax Act 2058, 13% VAT & IRD PAN",
    prefix: "NEB 11 Business Studies Ch10",
    lessonNe: [
      p(
        "नेपालमा आन्तरिक राजस्व विभाग (IRD) ले {{स्थायी लेखा नम्बर|PAN}} (९ अङ्कको कर परिचय नम्बर) मार्फत प्रत्यक्ष **आयकर (आयकर ऐन, २०५८)** र अप्रत्यक्ष **१३% मूल्य अभिवृद्धि कर (VAT)** सङ्कलन गर्छ।",
      ),
      formulaCard(
        "खुद तिर्नुपर्ने VAT गणना सूत्र (नेपाल दर १३%)",
        "\\text{Net VAT Payable} = \\text{Output VAT (बिक्रीमा)} - \\text{Input VAT (खरिदमा)}",
        [
          { symbol: "13\\%", meaning: "नेपालमा मानक मूल्य अभिवृद्धि कर (VAT) दर" },
          { symbol: "\\text{PAN}", meaning: "९ अङ्कको स्थायी लेखा नम्बर (सबै करदाताका लागि अनिवार्य)" },
        ],
        "VAT खरिदकर्ताबाट उठाएको Output VAT मा आफूले तिरेको Input VAT कटाएर बाँकी मात्र सरकारलाई बुझाइन्छ।",
      ),
      table(
        ["कर प्रणाली", "प्रकार", "मुख्य विशेषता"],
        [
          ["आयकर (Income Tax Act 2058)", "प्रत्यक्ष कर", "व्यक्ति वा कम्पनीको खुद करयोग्य आयमा लाग्ने"],
          ["VAT (मु.अ.कर ऐन २०५२)", "अप्रत्यक्ष कर (१३%)", "हरेक तहको मूल्य अभिवृद्धिमा लाग्ने, शून्य र छुट दर"],
          ["अन्तःशुल्क (Excise Duty)", "अप्रत्यक्ष कर", "मदिरा, सुर्ती र विलासिता उत्पादन/आयातमा"],
        ],
        "नेपालका प्रमुख व्यावसायिक करहरू",
      ),
      quickCheck(
        "यदि एक थोक बिक्रेताले रु १,००,००० मूल्यको सामान खरिद गर्दा रु १३,००० (Input VAT) तिरे र रु १,५०,००० मा बेच्दा रु १९,५०० (Output VAT) उठाए भने सरकारलाई खुद कति VAT बुझाउनुपर्छ ?",
        [
          { id: "a", text: "रु १९,५००" },
          { id: "b", text: "रु ६,५००" },
          { id: "c", text: "रु १३,०००" },
        ],
        "b",
        "$\\text{Net VAT Payable} = \\text{Output VAT} - \\text{Input VAT} = 19{,}500 - 13{,}000 = \\text{रु } 6{,}500$ (अर्थात् रु ५०,००० मूल्य अभिवृद्धिको १३%)।",
        "बिक्री करबाट खरिद कर घटाउनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "In Nepal, the Inland Revenue Department (IRD) assigns a unique 9-digit **{{PAN (Permanent Account Number)|स्थायी लेखा नम्बर}}** to collect direct **Income Tax (Income Tax Act, 2058)** and the **$13\\%$ Value Added Tax (VAT)**.",
      ),
      formulaCard(
        "Nepal VAT Payable & Tax Credit Formula (13%)",
        "\\text{Net VAT Payable} = \\text{Output VAT (on Sales)} - \\text{Input VAT (on Purchases)}",
        [
          { symbol: "13\\%", meaning: "Standard VAT rate in Nepal (0% on exports)" },
          { symbol: "\\text{PAN}", meaning: "Mandatory 9-digit tax ID before business transactions" },
        ],
        "Net VAT = 13% of the Value Added by that stage alone.",
      ),
      table(
        ["Tax Type", "Direct / Indirect", "Statutory Governance"],
        [
          ["Income Tax (Personal / Corporate)", "Direct Tax", "Income Tax Act, 2058 on net taxable income"],
          ["Value Added Tax (VAT)", "Indirect Tax (13%)", "VAT Act, 2052; shifted to end consumers"],
          [
            "TDS (Tax Deducted at Source)",
            "Withholding Tax",
            "Deducted by payer on rent, salary, services & remitted to IRD",
          ],
        ],
        "Nepal Business Tax Framework",
      ),
      quickCheck(
        "A trader pays Rs. $13{,}000$ Input VAT on Rs. $100{,}000$ purchases and collects Rs. $19{,}500$ Output VAT on Rs. $150{,}000$ sales. How much Net VAT goes to IRD?",
        [
          { id: "a", text: "Rs. $19{,}500$" },
          { id: "b", text: "Rs. $6{,}500$" },
          { id: "c", text: "Rs. $13{,}000$" },
        ],
        "b",
        "$\\text{Net VAT} = 19{,}500 - 13{,}000 = \\text{Rs. } 6{,}500$ (which equals $13\\%$ of the Rs. $50{,}000$ value added).",
        "Claim the Input VAT credit against Output VAT.",
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "प्यान (PAN) लिने प्रक्रिया: व्यवसाय दर्ता -> आन्तरिक राजस्व विभाग पोर्टलमा अनलाइन फारम (बायोमेट्रिक सहित) -> कर कार्यालय प्रमाणीकरण -> ९ अङ्कको PAN प्रमाणपत्र।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "Steps for IRD PAN registration in Nepal: Business registration certificate -> Online IRD Taxpayer Portal submission -> Biometric verification at Tax Office -> 9-digit PAN issued.",
      ),
    ],
    exampleNe: [
      p(
        "एक बिक्रेताले रु २,००,००० मा माल किनी (Input VAT १३%) रु २,६०,००० मा बेचे (Output VAT १३%)। सरकारलाई तिर्ने खुद VAT निकाल्नुहोस्।",
      ),
      step(
        1,
        "$\\text{Input VAT} = 2{,}00{,}000 \\times 13\\% = \\text{रु } 26{,}000$; $\\text{Output VAT} = 2{,}60{,}000 \\times 13\\% = \\text{रु } 33{,}800$।",
      ),
      step(2, "खुद बुझाउनुपर्ने VAT $= 33{,}800 - 26{,}000 = \\text{रु } 7{,}800$।"),
    ],
    exampleEn: [
      p(
        "Goods bought for Rs. $200{,}000$ ($+$ $13\\%$ VAT) are sold for Rs. $260{,}000$ ($+$ $13\\%$ VAT). Compute Net VAT payable to IRD.",
      ),
      step(
        1,
        "Input VAT $= 200{,}000 \\times 13\\% = \\text{Rs. } 26{,}000$; Output VAT $= 260{,}000 \\times 13\\% = \\text{Rs. } 33{,}800$.",
      ),
      step(2, "Net VAT payable $= 33{,}800 - 26{,}000 = \\text{Rs. } 7{,}800$."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "नेपालमा आन्तरिक राजस्व विभाग (IRD) बाट जारी गरिने **स्थायी लेखा नम्बर (PAN)** कति अङ्कको हुन्छ र वर्तमान मानक VAT दर कति छ ?",
        ),
      ],
      en: [
        p("How many digits does a **PAN** issued by Nepal's IRD contain, and what is the standard VAT rate?"),
      ],
      options: [
        opt("a", "७ अङ्क, १०%", "7 digits, $10\\%$"),
        opt("b", "९ अङ्क, १३%", "9 digits, $13\\%$"),
        opt("c", "१० अङ्क, १५%", "10 digits, $15\\%$"),
        opt("d", "९ अङ्क, १०%", "9 digits, $10\\%$"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "VAT दर १०% बाट २०६१ सालदेखि १३% कायम छ र PAN ९ अङ्कको हुन्छ।",
            en: "Nepal's standard VAT rate has been $13\\%$ (not $10\\%$), and PAN is 9 digits.",
          },
          c: {
            ne: "१० अङ्क भारतको PAN मा हुन्छ; नेपालमा ९ अङ्क र १३% VAT छ।",
            en: "Indian PAN is 10 alphanumeric characters; Nepal uses 9 digits and $13\\%$ VAT.",
          },
        }),
        explanation: {
          ne: [p("नेपालमा स्थायी लेखा नम्बर (PAN) **९ अङ्क** को हुन्छ र मानक मूल्य अभिवृद्धि कर (VAT) दर **१३%** हो।")],
          en: [p("Nepal's IRD **PAN is 9 digits** long and the standard **VAT rate is 13%**.")],
        },
      },
    },
  },
  {
    parentCode: "c11-bus-11-insurance",
    code: "c11-bus-11-t1",
    titleNe: "जोखिम व्यवस्थापन र बीमाका सिद्धान्त (बीमा ऐन २०७९)",
    titleEn: "Risk Management & Principles of Insurance (Insurance Act 2079)",
    prefix: "NEB 11 Business Studies Ch11",
    lessonNe: [
      p(
        "{{बीमा|Insurance}} भनेको बीमितले निश्चित शुल्क (**Premium**) तिरेर सम्भावित आगलागी, समुद्री वा जीवन क्षतिको जोखिम बीमक (Insurer) मा हस्तान्तरण गर्ने कानुनी करार हो। नेपालमा **नेपाल बीमा प्राधिकरण (Insurance Authority)** ले बीमा ऐन, २०७९ अनुसार नियमन गर्छ।",
      ),
      formulaCard(
        "अग्नि बीमाको औसत खण्ड सूत्र (Average Clause — कम बीमाको दशामा)",
        "\\text{Claim} = \\frac{\\text{Policy Value (बीमाङ्क)}}{\\text{Actual Value (वास्तविक मूल्य)}} \\times \\text{Actual Loss}",
        [
          {
            symbol: "\\text{Indemnity}",
            meaning: "क्षतिपूर्ति: वास्तविक नोक्सानभन्दा बढी नाफा नदिने (जीवन बीमा बाहेक)",
          },
          {
            symbol: "\\text{Subrogation}",
            meaning: "अधिकार स्थानान्तरण: क्षतिपूर्ति दिएपछि क्षतिग्रस्त मालमा बीमकको हक",
          },
        ],
        "वास्तविक मूल्यभन्दा कम मूल्यमा बीमा (Under-insurance) गराएको बेला आंशिक क्षति दाबी निकाल्न।",
      ),
      table(
        ["बीमा सिद्धान्त", "मुख्य अर्थ", "लागू क्षेत्र"],
        [
          ["परम सद्भाव (Utmost Good Faith)", "दुवै पक्षले सम्पूर्ण तथ्य नलुकाई सत्य खुलाउनुपर्ने", "सबै बीमा"],
          [
            "बीमायोग्य हित (Insurable Interest)",
            "सम्पत्ति/जीवन सुरक्षित रहँदा लाभ र नासिँदा आर्थिक क्षति हुने सम्बन्ध",
            "सबै बीमा",
          ],
          [
            "क्षतिपूर्ति र प्रतिस्थापन (Indemnity)",
            "वास्तविक नोक्सान बराबर मात्र भरण (नाफा कमाउन नपाइने)",
            "अग्नि, सामुद्रिक (जीवन बीमामा लागू नहुने)",
          ],
        ],
        "बीमाका आधारभूत सिद्धान्तहरू",
      ),
      quickCheck(
        "रु १० लाख मूल्यको गोदामको केवल रु ६ लाखको मात्र अग्नि बीमा गरिएको थियो। आगलागीबाट रु ३ लाखको क्षति भए औसत खण्ड (Average Clause) अनुसार बीमकले कति क्षतिपूर्ति दिन्छ ?",
        [
          { id: "a", text: "रु ३,००,००० (पूरै क्षति)" },
          { id: "b", text: "रु १,८०,०००" },
          { id: "c", text: "रु ६,००,०००" },
        ],
        "b",
        "$\\text{Claim} = \\frac{6{,}00{,}000}{10{,}00{,}000} \\times 3{,}00{,}000 = 0.6 \\times 3{,}00{,}000 = \\text{रु } 1{,}80{,}000$।",
        "Under-insurance मा बीमाले आनुपातिक (६०%) मात्र क्षति तिर्छ।",
      ),
    ],
    lessonEn: [
      p(
        "{{Insurance|बीमा}} transfers pure financial risks (fire, marine, health, life) to an insurer in exchange for a **premium**. In Nepal, the **Nepal Insurance Authority (NEA/Beema Pradhikaran)** regulates insurers under the **Insurance Act, 2079**.",
      ),
      formulaCard(
        "Average Clause Claim Formula (Under-Insurance)",
        "\\text{Claim} = \\frac{\\text{Policy Value}}{\\text{Actual Value}} \\times \\text{Actual Loss}",
        [
          {
            symbol: "\\text{Indemnity}",
            meaning: "Restores exact actual loss only (excludes life insurance)",
          },
          {
            symbol: "\\text{Subrogation}",
            meaning: "Insurer takes legal rights over salvage after paying claim",
          },
        ],
        "Prevents firms from under-insuring property and claiming 100% of partial losses.",
      ),
      table(
        ["Insurance Principle", "Legal Duty", "Applies To"],
        [
          [
            "Utmost Good Faith (Uberrimae Fidei)",
            "Full disclosure of material health/risk facts",
            "Life & Non-life",
          ],
          [
            "Insurable Interest",
            "Policyholder must suffer real financial loss if asset/life perishes",
            "All contracts",
          ],
          [
            "Indemnity & Contribution",
            "No profit from a claim; co-insurers share proportionally",
            "Fire/Marine (NOT Life)",
          ],
        ],
        "Core Principles of Insurance",
      ),
      quickCheck(
        "A warehouse worth Rs. $1{,}000{,}000$ is fire-insured for Rs. $600{,}000$ under an Average Clause. If fire causes Rs. $300{,}000$ loss, what claim is payable?",
        [
          { id: "a", text: "Rs. $300{,}000$" },
          { id: "b", text: "Rs. $180{,}000$" },
          { id: "c", text: "Rs. $600{,}000$" },
        ],
        "b",
        "$\\text{Claim} = \\frac{600{,}000}{1{,}000{,}000} \\times 300{,}000 = 0.6 \\times 300{,}000 = \\text{Rs. } 180{,}000$.",
        "Because only 60% of true value was insured, only 60% of partial loss is covered.",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**क्षतिपूर्तिको सिद्धान्त (Indemnity)** जीवन बीमामा लागू हुँदैन, किनकि मानव जीवनको वास्तविक आर्थिक मूल्य अङ्कमा नाप्न सकिँदैन।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "The **Principle of Indemnity** applies to Fire, Marine, and Property insurance, **NOT to Life Insurance**, since human life cannot be valued as a financial loss.",
      ),
    ],
    exampleNe: [
      p(
        "यदि एउटै भवनलाई कम्पनी X मा रु ६० लाख र कम्पनी Y मा रु ४० लाखको बीमा गरी रु २० लाखको क्षति भए **योगदान सिद्धान्त (Contribution)** अनुसार दुवैले कति तिर्छन् ?",
      ),
      step(1, "बीमा अनुपात $X : Y = 60 : 40 = 3 : 2$।"),
      step(
        2,
        "कम्पनी X ले $\\frac{3}{5} \\times 20 = \\text{रु } 12$ लाख र कम्पनी Y ले $\\frac{2}{5} \\times 20 = \\text{रु } 8$ लाख (जम्मा रु २० लाख मात्र)।",
      ),
    ],
    exampleEn: [
      p(
        "A factory is insured for Rs. $60$ lakh with Insurer X and Rs. $40$ lakh with Insurer Y. Under the **Principle of Contribution**, how do they share a Rs. $20$ lakh loss?",
      ),
      step(1, "Sum insured ratio $X : Y = 60 : 40 = 3 : 2$."),
      step(
        2,
        "X pays $\\frac{3}{5} \\times 20 = \\text{Rs. } 12$ lakh; Y pays $\\frac{2}{5} \\times 20 = \\text{Rs. } 8$ lakh (total Rs. $20$ lakh only).",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 3,
      ne: [
        p(
          "बीमा गरिएको क्षतिग्रस्त गाडी वा सामानको पूर्ण क्षतिपूर्ति भुक्तानी गरेपछि त्यो **अवशेष (Salvage) तथा तेस्रो पक्षबाट असुल्ने हक** बीमकमा सर्ने सिद्धान्तलाई के भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "Once full indemnity is paid, the legal right to salvaged property or recovery from a third party transfers to the insurer under:",
        ),
      ],
      options: [
        opt("a", "योगदान (Contribution)", "Principle of Contribution"),
        opt("b", "प्रत्यासन / अधिकार स्थानान्तरण (Subrogation)", "Principle of Subrogation"),
        opt("c", "निकटतम कारण (Causa Proxima)", "Causa Proxima"),
        opt("d", "क्षति न्यूनीकरण", "Mitigation of Loss"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Contribution दोहोरो बीमा हुँदा बीमकहरूबीच दाबी बाँडफाँड गर्ने नियम हो।",
            en: "Contribution splits claims across multiple insurers covering the same risk.",
          },
          c: {
            ne: "Causa Proxima ले क्षतिको सबैभन्दा निकट र प्रत्यक्ष कारण पत्ता लगाउँछ।",
            en: "Causa Proxima identifies the nearest active cause of loss.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**प्रत्यासन (Subrogation)** ले बीमितलाई एउटै नोक्सानबाट दोहोरो लाभ लिन नदिई बीमकलाई क्षतिग्रस्त अवशेषको मालिक बनाउँछ।",
            ),
          ],
          en: [
            p(
              "**Subrogation** prevents double recovery by transferring ownership of salvage and third-party claim rights to the insurer after settlement.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-bus-12-office-management",
    code: "c11-bus-12-t1",
    titleNe: "कार्यालय व्यवस्थापन: दर्ता–चलानी, फाइलिङ र अनुक्रमणिका (Indexing)",
    titleEn: "Office Management, Darta-Chalani, Filing & Indexing",
    prefix: "NEB 11 Business Studies Ch12",
    lessonNe: [
      p(
        "{{कार्यालय|Office}} कुनै पनि व्यवसायको प्रशासनिक मस्तिष्क हो जसले सूचना सङ्कलन, अभिलेखन (Record Management), दर्ता–चलानी (Incoming/Outgoing Mail), फाइलिङ र अनुक्रमणिका (Indexing) मार्फत निर्णय प्रक्रिया सहज बनाउँछ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "चिठी प्राप्ति", detail: "खाम खोलेर मिति छाप र दर्ता (Darta)", tone: "primary" },
            { label: "सम्बन्धित शाखा", detail: "कारबाही र अधिकारीको तोकआदेश", tone: "neutral" },
            { label: "फाइलिङ र अनुक्रमणिका", detail: "ठाडो (Vertical) फाइल + कार्ड इन्डेक्स", tone: "warning" },
            { label: "निष्कासन (Chalani)", detail: "चलानी किताबमा चढाएर प्रेषण", tone: "success" },
          ],
        },
        "कार्यालयीय पत्राचार र अभिलेख व्यवस्थापन चक्र",
        "नेपालका सरकारी र व्यावसायिक कार्यालयमा भित्रिने पत्र 'दर्ता' किताबमा र बाहिर जाने पत्र 'चलानी' किताबमा अभिलेख गरिन्छ।",
      ),
      table(
        ["फाइलिङ / अनुक्रमणिका विधि", "ढाँचा र प्रयोग", "फाइदा"],
        [
          ["तेर्सो (Horizontal / Flat)", "फाइल एकमाथि अर्को खप्ट्याएर राख्ने", "सस्तो तर तलको फाइल झिक्न कठिन"],
          [
            "ठाडो (Vertical Filing)",
            "दराजभित्र फोल्डरहरू ठाडो उभ्याएर राख्ने",
            "छिटो खोज, गोपनीयता र आधुनिक विस्तारयोग्य",
          ],
          ["कार्ड इन्डेक्स (Card Index)", "वर्णानुक्रममा गाइड कार्ड र अनुक्रमणिका", "हजारौँ फाइल सेकेन्डमै फेला पार्न"],
        ],
        "आधुनिक फाइलिङ र अनुक्रमणिका प्रणाली",
      ),
      quickCheck(
        "कार्यालयबाट **बाहिर पठाइने पत्र** हरूको क्रमसङ्ख्या, मिति र प्रापक ठेगाना अभिलेख गर्ने किताबलाई नेपालमा के भनिन्छ ?",
        [
          { id: "a", text: "दर्ता किताब (Entry / Register Book)" },
          { id: "b", text: "चलानी किताब (Dispatch Book)" },
          { id: "c", text: "रोकड किताब (Cash Book)" },
        ],
        "b",
        "कार्यालयमा आउने पत्र **दर्ता (Darta)** किताबमा र बाहिर पठाइने पत्र **चलानी (Chalani / Dispatch)** किताबमा अभिलेख राखिन्छ।",
        "'चल्ने/पठाउने' -> चलानी।",
      ),
    ],
    lessonEn: [
      p(
        "An {{Office|कार्यालय}} acts as an enterprise's information hub, ensuring systematic mail handling (**Darta-Chalani**), classification, **Filing**, and **Indexing** so records remain secure and instantly retrievable.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Incoming Mail (Darta)", detail: "Stamp date & log Entry Register", tone: "primary" },
            { label: "Action Routing", detail: "Forward to unit head for remark", tone: "neutral" },
            { label: "Vertical Filing + Index", detail: "Upright folders + guide cards", tone: "warning" },
            { label: "Dispatch (Chalani)", detail: "Number & log outgoing mail", tone: "success" },
          ],
        },
        "Office Correspondence & Records Lifecycle",
        "Modern firms prefer **Vertical Filing** paired with **Card Indexing** over flat horizontal piles for fast retrieval.",
      ),
      table(
        ["System", "Arrangement", "Practical Assessment"],
        [
          [
            "Horizontal (Flat) Filing",
            "Papers stacked flat inside box/lever files",
            "Cheap but slow when retrieving bottom folders",
          ],
          [
            "Vertical Filing",
            "Folders stand upright in drawer cabinets",
            "Fast retrieval, space-saving, easily scalable",
          ],
          [
            "Indexing (Book/Card/Visible)",
            "Alphabetical, numerical, or subject pointers",
            "Quick pointer index to locate any file immediately",
          ],
        ],
        "Filing and Indexing Methods",
      ),
      quickCheck(
        "In Nepali office administration, which register records **outgoing letters dispatched** to external recipients?",
        [
          { id: "a", text: "Entry Book (Darta Kitab)" },
          { id: "b", text: "Dispatch Book (Chalani Kitab)" },
          { id: "c", text: "Trial Balance Ledger" },
        ],
        "b",
        "Incoming mail is logged in **Darta (Entry Register)**, while outgoing correspondence is numbered and logged in **Chalani (Dispatch Register)**.",
        "Darta = incoming arrival; Chalani = outgoing dispatch.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "फाइलिङका ५ तरिका: वर्णानुक्रम (Alphabetical), सङ्ख्यात्मक (Numerical), विषयगत (Subject), भौगोलिक (Geographical) र कालक्रम (Chronological)।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Five classic bases of filing classification: **Alphabetical** (by name), **Numerical** (by ID/code), **Geographical** (by district/province), **Subject** (by topic), and **Chronological** (by date).",
      ),
    ],
    exampleNe: [
      p("३,००० विद्यार्थीको अभिलेख राख्न विद्यालय प्रशासनले कुन फाइलिङ र वर्गीकरण विधि रोज्नु उत्तम हुन्छ ?"),
      step(1, "दराजमा **ठाडो फाइलिङ (Vertical Filing)** प्रयोग गर्ने ताकि कुनै विद्यार्थीको फाइल तुरुन्त झिक्न मिलोस्।"),
      step(2, "सङ्ख्यात्मक कोड (Roll/Registration No.) मा फाइल र नामअनुसार **कार्ड इन्डेक्स** राख्ने।"),
    ],
    exampleEn: [
      p(
        "Which filing and indexing combination works best for $3{,}000$ active student files at a college office?",
      ),
      step(1, "Use **Vertical Filing** in labeled cabinets for non-disruptive access and expansion."),
      step(
        2,
        "Organize folders **numerically** by Registration ID and cross-reference via an **alphabetical Card Index**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("ठूला व्यावसायिक कार्यालयमा हजारौँ फाइलहरू नखप्ट्याई ठाडो पारेर छिटो झिक्न मिल्ने आधुनिक फाइलिङ कुन हो ?")],
      en: [
        p(
          "Which modern filing method stores folders upright in drawer cabinets for rapid access and easy expansion?",
        ),
      ],
      options: [
        opt("a", "तार फाइल (Wire Filing)", "Spike / Wire Filing"),
        opt("b", "तेर्सो फाइलिङ (Horizontal Filing)", "Horizontal Filing"),
        opt("c", "ठाडो फाइलिङ (Vertical Filing)", "Vertical Filing"),
        opt("d", "रजिस्टर प्रतिलिपि", "Press Copying"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "तार फाइल स-साना बिल/चिट अस्थायी रूपमा सिउरिन मात्र प्रयोग हुन्छ।",
            en: "Wire/spike filing pierces temporary slips and cannot scale to office records.",
          },
          b: {
            ne: "तेर्सो फाइलमा फाइलहरू खप्टिने हुँदा तलको पत्र निकाल्न पूरै थाक उठाउनुपर्छ।",
            en: "Horizontal filing stacks folders flat, making retrieval slow.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**ठाडो फाइलिङ (Vertical Filing)** मा फोल्डरहरू दराजभित्र ठाडो उभिने भएकाले अनुक्रमणिका कार्डको मद्दतले सेकेन्डमै खोज्न सकिन्छ।",
            ),
          ],
          en: [
            p(
              "**Vertical Filing** keeps individual folders upright beside index guide cards for instant retrieval and scalability.",
            ),
          ],
        },
      },
    },
  },
];

/**
 * Seeds all 12 units of NEB Class 11 Business Studies digital lessons under `c11-business`.
 */
export async function seedNeb11BusinessTopics(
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
    NEB11_BUSINESS_TOPICS,
    stats,
    existingTitles,
  );
}

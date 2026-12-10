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
 * NEB Class 12 Social Studies and Life Skills Education (all 12 textbook units under `c12-social`, D-146).
 * Every unit carries bilingual lesson + visual/formula + worked example + quickCheck + whyWrong MCQ.
 */
export const NEB12_SOCIAL_TOPICS: DigitalTopicSpec[] = [
  {
    parentCode: "c12-soc-01-chintan",
    code: "c12-soc-01-t1",
    titleNe: "पूर्वीय दर्शन, समालोचनात्मक र सिर्जनात्मक चिन्तन",
    titleEn: "Eastern Philosophy, Critical & Creative Thinking",
    prefix: "NEB 12 Social Studies Ch1",
    lessonNe: [
      p(
        "{{पूर्वीय चिन्तन|Eastern Philosophy}} (वैदिक/उपनिषद्, बौद्ध, मुन्धुम/किरात र जैन परम्परा) ले आत्मज्ञान, अहिंसा, सहअस्तित्व र प्रकृतिको सम्मान सिकाउँछ। आधुनिक जीवनमा **समालोचनात्मक चिन्तन (Critical Thinking)** ले तथ्य जाँचेर निर्णय लिन्छ भने **सिर्जनात्मक चिन्तन (Creative Thinking)** ले नवीन उपाय जन्माउँछ।",
      ),
      table(
        ["चिन्तन / दर्शन परम्परा", "मूल सन्देश र विधि", "समकालीन महत्त्व"],
        [
          ["वैदिक / उपनिषद् दर्शन", "'वसुधैव कुटुम्बकम्', सत्य र कर्तव्य", "विश्व बन्धुत्व र वातावरणीय नैतिकता"],
          ["बौद्ध दर्शन", "चार आर्य सत्य, अष्टाङ्गिक मार्ग र मध्यम मार्ग", "अहिंसा, शान्ति र वैज्ञानिक कारण–कार्य नियम"],
          ["किरात / मुन्धुम परम्परा", "प्रकृति पूजा, सामूहिकता र सद्भाव", "पारिस्थितिक सन्तुलन र सामुदायिक एकता"],
          [
            "समालोचनात्मक र सिर्जनात्मक चिन्तन",
            "तथ्य प्रमाण जाँच (Convergent) र नयाँ विचार (Divergent)",
            "भ्रामक सूचना अस्वीकार र उद्यमशील नवप्रवर्तन",
          ],
        ],
        "पूर्वीय दर्शन र आधुनिक चिन्तन कौशल",
      ),
      quickCheck(
        "अति–विलासिता र कठोर आत्मपीडा दुवै त्यागी **सन्तुलित विवेकपूर्ण जीवन जिउने बौद्ध सिद्धान्त** लाई के भनिन्छ ?",
        [
          { id: "a", text: "मध्यम मार्ग (Middle Path)" },
          { id: "b", text: "अन्धभक्ति मार्ग" },
          { id: "c", text: "चरम भौतिकवाद" },
        ],
        "a",
        "गौतम बुद्धद्वारा प्रतिपादित **मध्यम मार्ग (अष्टाङ्गिक मार्ग)** ले अतिवादबाट टाढा रही प्रज्ञा, शील र समाधिमा सन्तुलन ल्याउँछ।",
        "लुम्बिनीमा जन्मेका बुद्धको मूल सन्तुलन सिद्धान्त सम्झनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Eastern Philosophy|पूर्वीय दर्शन}}—spanning Vedic *Vasudhaiva Kutumbakam*, Buddhist compassion, and Kirat *Mundhum* ecological harmony—complements **Critical Thinking** (evaluating evidence objectively) and **Creative Thinking** (generating novel, practical solutions).",
      ),
      table(
        ["Tradition / Thinking Mode", "Core Principles", "Modern Application"],
        [
          [
            "Vedic & Upanishadic",
            "Universal kinship, truth & duty",
            "Global solidarity & ecological stewardship",
          ],
          [
            "Buddhist Philosophy",
            "Four Noble Truths & Middle Path",
            "Mindfulness, non-violence & cause–effect inquiry",
          ],
          [
            "Kirat Mundhum",
            "Nature reverence & community reciprocity",
            "Indigenous forest and watershed conservation",
          ],
          [
            "Critical vs Creative",
            "Evidence testing vs divergent ideation",
            "Media fact-checking + innovative startups",
          ],
        ],
        "Synthesis of Eastern Wisdom & Modern Thinking Skills",
      ),
      quickCheck(
        "Which Buddhist ethical principle advocates **balance between extreme indulgence and extreme austerity**?",
        [
          { id: "a", text: "The Middle Path (Madhyama Pratipada)" },
          { id: "b", text: "Dogmatic absolutism" },
          { id: "c", text: "Blind determinism" },
        ],
        "a",
        "The **Middle Path** (expressed in the Noble Eightfold Path) cultivates wisdom, ethical conduct, and mental discipline.",
        "Recall Gautama Buddha's balanced philosophy taught after enlightenment.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "समालोचनात्मक चिन्तक (Critical Thinker) ले 'कसले भन्यो?' भन्दा **'प्रमाण के छ?'** भनी प्रश्न गर्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "A **critical thinker** checks source credibility, separates facts from bias, and distinguishes correlation from causation.",
      ),
    ],
    exampleNe: [
      p(
        "सामाजिक सञ्जालमा 'तातो कागती पानीले सबै भाइरस तुरुन्त मार्छ' भन्ने भाइरल पोस्ट आयो। समालोचनात्मक चिन्तन कसरी लागू गर्नुहुन्छ ?",
      ),
      step(1, "**स्रोत जाँच:** विश्व स्वास्थ्य सङ्गठन (WHO) वा स्वास्थ्य मन्त्रालयको आधिकारिक सन्दर्भ छ कि छैन भनी जाँच्ने।"),
      step(2, "**प्रमाण मूल्याङ्कन:** वैज्ञानिक परीक्षणबिनाको दाबी भएकाले सेयर नगरी सत्य जानकारी मात्र फैलाउने।"),
    ],
    exampleEn: [
      p(
        "A viral message claims a home concoction cures every viral fever overnight. Apply critical thinking.",
      ),
      step(1, "**Verify authority:** Cross-check with WHO or Nepal Ministry of Health guidelines."),
      step(
        2,
        "**Refrain from sharing:** Reject unverified medical anecdotes and share evidence-based public health advice.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p("एउटै समस्याको **अनेकौँ मौलिक, अपरम्परागत र उपयोगी विकल्पहरू (Divergent Thinking)** खोज्ने चिन्तन कुन हो ?"),
      ],
      en: [
        p(
          "Which mode of thinking generates **diverse, original, and unconventional solutions (Divergent Thinking)** to a problem?",
        ),
      ],
      options: [
        opt("a", "अन्धानुकरण", "Blind imitation"),
        opt("b", "सिर्जनात्मक चिन्तन (Creative Thinking)", "Creative thinking"),
        opt("c", "पूर्वाग्रही सोच", "Biased thinking"),
        opt("d", "नकारात्मक चिन्तन", "Fatalistic thinking"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "अन्धानुकरणले अरूको नक्कल मात्र गर्छ, मौलिकता ल्याउँदैन।",
            en: "Blind imitation copies existing routines without originality.",
          },
          c: { ne: "पूर्वाग्रहले खुला विचार रोक्छ।", en: "Bias blocks objective and imaginative options." },
          d: {
            ne: "नकारात्मक सोचले नयाँ प्रयोग गर्न निरुत्साहित गर्छ।",
            en: "Fatalism discourages problem solving.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**सिर्जनात्मक चिन्तन** (Divergent Thinking) ले परम्परागत सीमाबाहिर सोची नयाँ विचार, कला र नवप्रवर्तन जन्माउँछ।",
            ),
          ],
          en: [
            p(
              "**Creative thinking** relies on divergent ideation to discover novel products, strategies, and solutions.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-soc-02-anusandhan-bauddhik",
    code: "c12-soc-02-t1",
    titleNe: "सामाजिक अनुसन्धान र बौद्धिक सम्पत्ति अधिकार (IPR)",
    titleEn: "Social Research Methodology & Intellectual Property Rights",
    prefix: "NEB 12 Social Studies Ch2",
    lessonNe: [
      p(
        "{{सामाजिक अनुसन्धान|Social Research}} सामाजिक घटना र समस्याहरूको कारण पत्ता लगाउने व्यवस्थित वैज्ञानिक प्रक्रिया हो। अनुसन्धानबाट सिर्जित मौलिक ज्ञान, आविष्कार, कला र ब्रान्डको कानुनी सुरक्षालाई **बौद्धिक सम्पत्ति अधिकार (Intellectual Property Rights — IPR)** भनिन्छ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "समस्या र साहित्य समीक्षा", detail: "अनुसन्धान प्रश्न र परिकल्पना", tone: "primary" },
            { label: "ढाँचा र नमुना छनोट", detail: "Sampling र प्रश्नावली निर्माण", tone: "neutral" },
            { label: "तथ्याङ्क विश्लेषण", detail: "परिमाणात्मक र गुणात्मक अध्ययन", tone: "warning" },
            { label: "नैतिक निष्कर्ष", detail: "उद्धरण (Citation) र IPR सम्मान", tone: "success" },
          ],
        },
        "सामाजिक अनुसन्धानका वैज्ञानिक चरणहरू",
        "परिकल्पना (Hypothesis) अनुसन्धानको प्रारम्भिक परीक्षणयोग्य अनुमान हो।",
      ),
      table(
        ["बौद्धिक सम्पत्ति प्रकार", "संरक्षण गर्ने विषय", "नेपाली कानुन / उदाहरण"],
        [
          ["प्रतिलिपि अधिकार (Copyright)", "पुस्तक, गीत, चित्र, सफ्टवेयर कोड, लेख", "प्रतिलिपि अधिकार ऐन, २०५९"],
          ["पेटेन्ट (Patent)", "नयाँ औद्योगिक आविष्कार वा प्रविधि", "पेटेन्ट, डिजाइन र ट्रेडमार्क ऐन, २०२२"],
          ["ट्रेडमार्क (Trademark)", "कम्पनीको लोगो, नाम र ब्रान्ड चिह्न", "वाइवाइ, हिमालयन जाभा वा उत्पाद ब्रान्ड"],
          ["औद्योगिक डिजाइन (Design)", "उत्पादनको आकर्षक बाह्य आकार/स्वरूप", "हस्तकला र प्याकेजिङ डिजाइन"],
        ],
        "बौद्धिक सम्पत्तिका ४ प्रमुख रूपहरू",
      ),
      quickCheck(
        "नयाँ **औद्योगिक मेसिन वा प्रविधिको आविष्कार** को एकाधिकार संरक्षण गर्न कुन बौद्धिक सम्पत्ति दर्ता गरिन्छ ?",
        [
          { id: "a", text: "पेटेन्ट (Patent)" },
          { id: "b", text: "केवल ट्रेडमार्क" },
          { id: "c", text: "नागरिकता प्रमाणपत्र" },
        ],
        "a",
        "नयाँ प्राविधिक आविष्कार र प्रक्रिया **पेटेन्ट (Patent)** द्वारा सुरक्षित गरिन्छ भने साहित्य/संगीत **कपिराइट** र लोगो **ट्रेडमार्क** बाट सुरक्षित हुन्छन्।",
        "आविष्कार (Invention) र ब्रान्ड लोगो (Trademark) बिच फरक गर्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Social research|सामाजिक अनुसन्धान}} investigates human behavior systematically through testable hypotheses, sampling, and empirical verification. Original works resulting from human intellect are protected under **Intellectual Property Rights (IPR)**.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Problem & Review", detail: "Literature check & hypothesis", tone: "primary" },
            { label: "Design & Sampling", detail: "Quantitative / qualitative plan", tone: "neutral" },
            { label: "Analysis", detail: "Coding themes & statistical checks", tone: "warning" },
            { label: "Report & Citations", detail: "Zero plagiarism & IPR respect", tone: "success" },
          ],
        },
        "Scientific Social Research Pipeline",
        "Accurate referencing protects academic integrity and author credit.",
      ),
      table(
        ["IPR Instrument", "What It Protects", "Nepal Legal Framework"],
        [
          ["Copyright", "Books, music, films, software & essays", "Copyright Act, 2059 BS"],
          ["Patent", "Novel technological inventions & processes", "Patent, Design & Trademark Act, 2022 BS"],
          ["Trademark", "Distinctive brand names, slogans & logos", "Registered with Dept. of Industry"],
          [
            "Geographical Indication",
            "Origin-linked heritage goods (tea, coffee)",
            "Promotes Nepal specialty exports",
          ],
        ],
        "Core Forms of Intellectual Property Rights",
      ),
      quickCheck(
        "Which IPR category legally protects a **newly invented machine or industrial process** from unauthorized copying?",
        [
          { id: "a", text: "Patent" },
          { id: "b", text: "Trademark only" },
          { id: "c", text: "Sales receipt" },
        ],
        "a",
        "**Patents** protect novel technical inventions, whereas **Copyright** covers artistic works and **Trademarks** safeguard logos.",
        "Match technical invention to its legal shield.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "साहित्यिक चोरी (Plagiarism) अन्त्य गर्न अरूको विचार वा तथ्याङ्क प्रयोग गर्दा सधैँ **लेखकको नाम, वर्ष र स्रोत (APA/MLA)** उल्लेख गर्नुपर्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Avoiding **plagiarism** requires proper attribution (citations + quotation marks) whenever reusing another author's data, text, or visuals.",
      ),
    ],
    exampleNe: [
      p("कुनै युवा अन्वेषकले नेपालमै सौर्य ऊर्जाबाट चल्ने अन्न सुकाउने मेसिन र त्यसको आकर्षक लोगो बनाए। दुवै कसरी सुरक्षित गर्ने ?"),
      step(1, "**मेसिनको प्राविधिक आविष्कार:** उद्योग विभागमा **पेटेन्ट (Patent)** दर्ता गर्ने।"),
      step(
        2,
        "**ब्रान्ड नाम/लोगो र प्रयोगकर्ता पुस्तिका:** लोगोको **ट्रेडमार्क (Trademark)** र पुस्तिकाको **प्रतिलिपि अधिकार (Copyright)** सुरक्षित गर्ने।",
      ),
    ],
    exampleEn: [
      p(
        "A startup invents a solar grain dryer with a unique brand logo and illustrated user manual. Protect every asset.",
      ),
      step(1, "**Invention mechanism:** File a **Patent** application with the Department of Industry."),
      step(
        2,
        "**Brand logo & manual:** Register the brand mark as a **Trademark**, while original manual text holds **Copyright** protection.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("अर्काको शोधपत्र, पुस्तक वा लेखको अंश **स्रोत र लेखकको नाम नखुलाई आफ्नै नाममा प्रस्तुत गर्नु** के हो ?")],
      en: [
        p(
          "Presenting another author's words, data, or ideas as one's own **without proper citation** is known as:",
        ),
      ],
      options: [
        opt("a", "समीक्षात्मक लेखन", "Peer review"),
        opt("b", "साहित्यिक / बौद्धिक चोरी (Plagiarism)", "Plagiarism"),
        opt("c", "परिकल्पना परीक्षण", "Hypothesis testing"),
        opt("d", "सन्दर्भ ग्रन्थसूची", "Bibliography"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Peer review विज्ञद्वारा गुणस्तर जाँच गर्ने प्रक्रिया हो।",
            en: "Peer review evaluates research quality.",
          },
          c: {
            ne: "परिकल्पना परीक्षण तथ्याङ्क विश्लेषण हो।",
            en: "Hypothesis testing checks empirical propositions.",
          },
          d: { ne: "सन्दर्भ ग्रन्थसूची श्रेय दिने उचित तरीका हो।", en: "A bibliography properly credits sources." },
        }),
        explanation: {
          ne: [
            p(
              "स्रोत उल्लेख नगरी अरूको सिर्जना कपी गर्नु **Plagiarism (बौद्धिक चोरी)** हो जुन शैक्षिक र कानुनी अपराध मानिन्छ।",
            ),
          ],
          en: [
            p(
              "**Plagiarism** violates research ethics and copyright law by failing to acknowledge original creators.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-soc-03-rajnitik-itihas",
    code: "c12-soc-03-t1",
    titleNe: "नेपालको आधुनिक राजनीतिक इतिहास र संवैधानिक विकास",
    titleEn: "Modern Political History of Nepal (1825 BS – Constitution 2072 BS)",
    prefix: "NEB 12 Social Studies Ch3",
    lessonNe: [
      p(
        "{{नेपालको आधुनिक राजनीतिक इतिहास|Modern Political History of Nepal}} पृथ्वीनारायण शाहको एकीकरण (वि.सं. १८२५ काठमाडौँ विजय) पछि **जहानियाँ राणा शासन (१९०३–२००७)**, **२००७ को क्रान्ति**, **पञ्चायत काल (२०१७–२०४६)**, **२०४६ र २०६२/६३ को जनआन्दोलन** हुँदै **संघीय लोकतान्त्रिक गणतन्त्र संविधान २०७२** सम्म आइपुग्यो।",
      ),
      table(
        ["ऐतिहासिक मिति (वि.सं.)", "प्रमुख घटना", "राजनीतिक परिणाम"],
        [
          ["१९०३ आश्विन २", "कोत पर्व (जङ्गबहादुर राणा)", "१०४ वर्षे जहानियाँ राणा शासनको उदय"],
          ["२००७ फाल्गुन ७", "प्रजातन्त्र स्थापना क्रान्ति", "राणा शासनको अन्त्य, बहुदलीय प्रजातन्त्र सुरु"],
          ["२०१७ पौष १", "शाही कदम / संसद् विघटन", "३० वर्षे दलविहीन पञ्चायत व्यवस्था सुरु"],
          ["२०४६ चैत्र २६", "पहिलो जनआन्दोलन सफलता", "बहुदलीय प्रजातन्त्र र संवैधानिक राजतन्त्र पुनर्वहाली"],
          [
            "२०६२/६३ (२०६५ जेठ १५)",
            "दोस्रो जनआन्दोलन र संविधानसभा",
            "राजतन्त्र अन्त्य र संघीय लोकतान्त्रिक गणतन्त्र घोषणा",
          ],
          ["२०७२ आश्विन ३", "नेपालको संविधान जारी", "७ प्रदेश र ३ तहको संघीय गणतन्त्रात्मक प्रणाली लागू"],
        ],
        "नेपालको आधुनिक राजनीतिक परिवर्तनका प्रमुख कोसेढुङ्गाहरू",
      ),
      quickCheck(
        "नेपालको इतिहासमा पहिलो संविधानसभाको पहिलो बैठकले **औपचारिक रूपमा संघीय लोकतान्त्रिक गणतन्त्र घोषणा** कहिले गरेको थियो ?",
        [
          { id: "a", text: "२०६५ जेठ १५ (१५ जेठ गणतन्त्र दिवस)" },
          { id: "b", text: "२००७ फाल्गुन ७" },
          { id: "c", text: "२०४६ चैत्र २६" },
        ],
        "a",
        "**वि.सं. २०६५ जेठ १५** गते संविधानसभाले राजतन्त्र अन्त्य गरी नेपाललाई संघीय लोकतान्त्रिक गणतन्त्र घोषणा गर्‍यो।",
        "नेपालमा प्रत्येक वर्ष जेठ १५ मा कुन राष्ट्रिय दिवस मनाइन्छ ?",
      ),
    ],
    lessonEn: [
      p(
        "Nepal's modern political trajectory moved from Prithvi Narayan Shah's unification (1825 BS) through the **104-year Rana autocracy (1903–2007 BS)**, the **1951 (2007 BS) Democratic Revolution**, the **Panchayat era (2017–2046 BS)**, the **1990 (2046 BS)** and **2006 (2062/63 BS) People's Movements**, and the landmark **Constitution of Nepal 2072 BS (2015)**.",
      ),
      table(
        ["Date (BS)", "Historic Event", "Constitutional Outcome"],
        [
          [
            "2007 Falgun 7 (1951)",
            "Anti-Rana Democratic Revolution",
            "End of hereditary Rana rule; interim democratic charter",
          ],
          [
            "2017 Poush 1 (1960)",
            "Royal dismissal of elected parliament",
            "30-year party-less Panchayat era initiated",
          ],
          [
            "2046 Chaitra 26 (1990)",
            "First People's Movement (Jana Andolan I)",
            "Restoration of multi-party democracy (2047 BS Constitution)",
          ],
          [
            "2065 Jestha 15 (2008)",
            "First Constituent Assembly Vote",
            "Abolition of 240-year monarchy; Federal Republic declared",
          ],
          [
            "2072 Ashwin 3 (2015)",
            "Constitution of Nepal promulgated",
            "7 provinces, 3-tier federalism & expanded human rights",
          ],
        ],
        "Major Milestones in Nepal's Political History",
      ),
      quickCheck(
        "On which date did Nepal's first Constituent Assembly formally declare the **Federal Democratic Republic of Nepal**?",
        [
          { id: "a", text: "2065 Jestha 15 (May 28, 2008)" },
          { id: "b", text: "2007 Falgun 7" },
          { id: "c", text: "2072 Ashwin 3" },
        ],
        "a",
        "Nepal celebrates **Republic Day (गणतन्त्र दिवस)** annually on **Jestha 15** honoring the 2065 BS declaration.",
        "Ashwin 3 is Constitution Day; which date is Republic Day?",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "राष्ट्रिय दिवस स्मरण: **फाल्गुन ७** = प्रजातन्त्र दिवस (२००७), **जेठ १५** = गणतन्त्र दिवस (२०६५), **आश्विन ३** = संविधान दिवस (२०७२)।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Key dates: **Falgun 7 (2007 BS)** Democracy Day; **Jestha 15 (2065 BS)** Republic Day; **Ashwin 3 (2072 BS)** Constitution Day.",
      ),
    ],
    exampleNe: [
      p("वि.सं. २०४६ को जनआन्दोलन र २०६२/६३ को जनआन्दोलनबिचको मुख्य संवैधानिक भिन्नता के थियो ?"),
      step(
        1,
        "**२०४६ जनआन्दोलन:** संवैधानिक राजतन्त्रसहित बहुदलीय प्रजातन्त्र पुनर्वहाली गरी २०४७ को संविधान जारी गरियो।",
      ),
      step(
        2,
        "**२०६२/६३ जनआन्दोलन:** जनताद्वारा निर्वाचित संविधानसभामार्फत **गणतन्त्र, संघीयता, धर्मनिरपेक्षता र समानुपातिक समावेशिता** स्थापित गरियो।",
      ),
    ],
    exampleEn: [
      p(
        "Contrast the constitutional outcomes of **Jana Andolan I (2046 BS)** and **Jana Andolan II (2062/63 BS)**.",
      ),
      step(
        1,
        "**2046 BS (1990):** Restored multi-party parliamentary democracy within a constitutional monarchy.",
      ),
      step(
        2,
        "**2062/63 BS (2006):** Empowered an elected Constituent Assembly to establish **republican federalism, secularism, and proportional inclusion**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 1,
      ne: [p("नेपालको **वर्तमान संविधान (नेपालको संविधान)** जननिर्वाचित संविधानसभामार्फत कहिले जारी भएको हो ?")],
      en: [
        p(
          "When was Nepal's **current Constitution** formally promulgated by the elected Constituent Assembly?",
        ),
      ],
      options: [
        opt("a", "२०४७ कार्तिक २३", "2047 Kartik 23 BS"),
        opt("b", "२०६३ माघ १", "2063 Magh 1 BS"),
        opt("c", "२०७२ आश्विन ३ (२० सेप्टेम्बर २०१५)", "2072 Ashwin 3 BS (20 Sep 2015)"),
        opt("d", "२००७ फाल्गुन ७", "2007 Falgun 7 BS"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "२०४७ कार्तिक २३ मा नेपाल अधिराज्यको संविधान (संवैधानिक राजतन्त्रकालीन) जारी भएको थियो।",
            en: "2047 BS promulgated the 1990 monarchic-era constitution.",
          },
          b: {
            ne: "२०६३ माघ १ मा नेपालको अन्तरिम संविधान, २०६३ लागू भएको थियो।",
            en: "2063 Magh 1 enacted the Interim Constitution.",
          },
          d: {
            ne: "२००७ फाल्गुन ७ मा राणा शासन अन्त्य भई प्रजातन्त्र स्थापना भयो।",
            en: "2007 Falgun 7 marked the end of Rana rule.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**वि.सं. २०७२ आश्विन ३** गते संविधानसभाले नेपालको वर्तमान संघीय लोकतान्त्रिक गणतन्त्रात्मक संविधान जारी गर्‍यो।",
            ),
          ],
          en: [
            p(
              "Nepal's current federal democratic republican constitution was promulgated on **2072 Ashwin 3 BS**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-soc-04-samaveshikaran",
    code: "c12-soc-04-t1",
    titleNe: "सामाजिक समावेशीकरण, आरक्षण र समावेशी शिक्षा",
    titleEn: "Social Inclusion, Constitutional Equity (Art. 42) & Inclusive Education",
    prefix: "NEB 12 Social Studies Ch4",
    lessonNe: [
      p(
        "{{सामाजिक समावेशीकरण|Social Inclusion}} भन्नाले आर्थिक, सामाजिक, भाषिक, लैङ्गिक, क्षेत्रीय वा शारीरिक कारणले पछाडि पारिएका समूहलाई **निर्णय प्रक्रिया, अवसर र स्रोतमा समानुपातिक पहुँच** दिलाउने लोकतान्त्रिक प्रक्रिया हो।",
      ),
      table(
        ["नीतिगत संयन्त्र", "संवैधानिक आधार", "नेपालमा अभ्यास"],
        [
          [
            "समानुपातिक समावेशी सहभागिता",
            "धारा ४२ (सामाजिक न्यायको हक)",
            "निजामती सेवा, प्रहरी र संसदमा आरक्षण / कोटा",
          ],
          [
            "विशेष लक्षित हक",
            "धारा ३८ (महिला), ४० (दलित), ३९ (बालबालिका)",
            "निःशुल्क छात्रवृत्ति र मातृभाषा/सांकेतिक शिक्षा",
          ],
          [
            "समावेशी शिक्षा (Inclusive Education)",
            "धारा ३१ (शिक्षासम्बन्धी हक)",
            "ब्रेल लिपि, सांकेतिक भाषा, र्‍याम्प र विपन्न छात्रवृत्ति",
          ],
        ],
        "नेपालमा सामाजिक समावेशीकरणका संवैधानिक उपकरणहरू",
      ),
      quickCheck(
        "नेपालको संविधानको कुन धाराले **सामाजिक रूपले पछाडि परेका वर्गलाई समानुपातिक समावेशी सिद्धान्तका आधारमा राज्यका निकायमा सहभागिताको हक** प्रदान गर्दछ ?",
        [
          { id: "a", text: "धारा ४२ (सामाजिक न्यायको हक)" },
          { id: "b", text: "धारा १६ मात्र" },
          { id: "c", text: "धारा १ मात्र" },
        ],
        "a",
        "**धारा ४२** (सामाजिक न्यायको हक) ले महिला, दलित, आदिवासी जनजाति, मधेसी, थारू, मुस्लिम, पिछडिएका वर्ग र अपाङ्गता भएका व्यक्तिलाई समावेशी प्रतिनिधित्वको हक दिन्छ।",
        "सामाजिक न्यायको हक समेट्ने धारा ४२ सम्झनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Social inclusion|सामाजिक समावेशीकरण}} empowers historically marginalized communities—women, Dalits, Indigenous nationalities (*Adivasi Janajati*), Madhesis, Tharus, Muslims, persons with disabilities, and remote regions—with equitable voice and representation, anchored in **Article 42 (Right to Social Justice)**.",
      ),
      table(
        ["Mechanism", "Constitutional Basis", "Practical Policy in Nepal"],
        [
          [
            "Proportional Inclusion",
            "Article 42 (Social Justice)",
            "Civil service & parliamentary PR representation",
          ],
          [
            "Disability & Minority Rights",
            "Articles 31 & 42",
            "Braille books, sign-language education & school ramps",
          ],
          [
            "Equal vs Equitable Support",
            "Positive Discrimination (Art. 18(3))",
            "Need-based scholarships for remote & marginalized youth",
          ],
        ],
        "From Equality to Substantive Equity & Inclusion",
      ),
      quickCheck(
        "Which constitutional mechanism permits Nepal to reserve seats in parliament and civil service for **underrepresented groups**?",
        [
          { id: "a", text: "Proportional inclusion and positive discrimination (Articles 18(3) & 42)" },
          { id: "b", text: "Hereditary appointment" },
          { id: "c", text: "Tax exemptions for monopolies" },
        ],
        "a",
        "**Articles 18(3) and 42** authorize targeted affirmative policies (*सकारात्मक विभेद*) so historically excluded citizens reach true equality.",
        "Notice the difference between formal sameness and affirmative inclusion.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**समानता (Equality)** ले सबैलाई एउटै जुत्ता दिन्छ; **समता (Equity) र समावेशीकरण** ले प्रत्येकलाई खुट्टा सुहाउँदो अवसर र सिँढी दिन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Inclusion** goes beyond physical integration: an inclusive school adapts pedagogy, ramps, Braille/sign language, and attitudes so every learner thrives.",
      ),
    ],
    exampleNe: [
      p(
        "कुनै सामुदायिक विद्यालयमा दृष्टिविहीन र ह्विलचेयर प्रयोगकर्ता विद्यार्थी भर्ना भए। प्रधानाध्यापकले समावेशी शिक्षाका कस्ता कदम चाल्नुपर्छ ?",
      ),
      step(
        1,
        "**भौतिक र सिकाइ पहुँच:** कक्षाकोठा भुइँतलामा सार्ने, र्‍याम्प/अपाङ्गमैत्री शौचालय र ब्रेल/अडियो शिक्षण सामग्री व्यवस्था गर्ने।",
      ),
      step(
        2,
        "**मनोसामाजिक वातावरण:** सहपाठी सचेतना र सहकार्यमूलक समूह सिकाइमार्फत भेदभावरहित सम्मानजनक माहोल बनाउने।",
      ),
    ],
    exampleEn: [
      p(
        "Make a neighborhood NEB secondary school genuinely inclusive for a visually impaired student and a wheelchair user.",
      ),
      step(
        1,
        "**Infrastructure & Materials:** Shift classrooms to the ground floor, add accessible ramps, and provide Braille/screen-reader resources.",
      ),
      step(
        2,
        "**Culture:** Train peer buddies and teachers in inclusive assessment so neither student faces stigma.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "अपाङ्गता भएका, आर्थिक रूपले विपन्न र भाषिक–सांस्कृतिक विविधता बोकेका **सबै बालबालिकालाई एउटै नियमित विद्यालयमा उपयुक्त सहयोगसहित अध्ययन गराउने पद्धति** कुन हो ?",
        ),
      ],
      en: [
        p(
          "Educating learners with disabilities, economic barriers, and diverse backgrounds **together in mainstream schools with tailored support** is called:",
        ),
      ],
      options: [
        opt("a", "समावेशी शिक्षा (Inclusive Education)", "Inclusive education"),
        opt("b", "पृथक्कीकृत कारागार शिक्षा", "Segregated schooling"),
        opt("c", "शुल्क–आधारित निजी एकाधिकार", "Exclusive elite tutoring"),
        opt("d", "परीक्षा बहिष्कार नीति", "Exam exemption policy"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "पृथक्कीकरणले विभेद बढाउँछ; समावेशी शिक्षाले सँगै सिकाउँछ।",
            en: "Segregation isolates students instead of integrating support.",
          },
          c: {
            ne: "महँगो निजी शिक्षा विपन्न समावेशी पहुँचको विपरीत हुन्छ।",
            en: "Elite barriers exclude low-income families.",
          },
          d: { ne: "समावेशी शिक्षामा अनुकूलनसहित मूल्याङ्कन गरिन्छ।", en: "Accommodations support fair assessment." },
        }),
        explanation: {
          ne: [
            p(
              "**समावेशी शिक्षा** ले 'हरेक बालबालिका फरक–फरक क्षमताका भए पनि एउटै वातावरणमा सिक्ने हकदार छन्' भन्ने सिद्धान्त लागू गर्छ।",
            ),
          ],
          en: [
            p(
              "**Inclusive education** adapts teaching, infrastructure, and assessments so all children learn side by side.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-soc-05-samajik-rupantaran",
    code: "c12-soc-05-t1",
    titleNe: "सामाजिक रूपान्तरण, आधुनिकीकरण र शिक्षाको भूमिका",
    titleEn: "Social Transformation, Modernisation & Education as a Catalyst",
    prefix: "NEB 12 Social Studies Ch5",
    lessonNe: [
      p(
        "{{सामाजिक रूपान्तरण|Social Transformation}} भन्नाले समाजको मूल्य–मान्यता, संरचना, संस्था र जीवनशैलीमा आउने गहिरो एवं गुणात्मक परिवर्तन हो। **शिक्षा** अन्धविश्वास हटाउने, महिला सशक्तीकरण बढाउने र सीपमूलक अर्थतन्त्र निर्माण गर्ने सबैभन्दा शक्तिशाली उत्प्रेरक हो।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "गुणस्तरीय शिक्षा", detail: "वैज्ञानिक सोच र व्यावसायिक सिप", tone: "primary" },
            { label: "कुप्रथा उन्मूलन", detail: "बालविवाह र लैङ्गिक विभेदमा कमी", tone: "neutral" },
            { label: "आर्थिक आत्मनिर्भरता", detail: "नवप्रवर्तन, रोजगारी र गरिबी निवारण", tone: "warning" },
            { label: "समतामूलक समाज", detail: "न्यायपूर्ण, सभ्य र गतिशील राष्ट्र", tone: "success" },
          ],
        },
        "सामाजिक रूपान्तरणमा शिक्षाको प्रभाव चक्र",
        "संस्कृति संवर्द्धन र आधुनिक प्रविधिबिचको सन्तुलन नै स्वस्थ आधुनिकीकरण हो।",
      ),
      quickCheck(
        "नेपालमा बालविवाह दर घट्नु, महिला साक्षरता बढ्नु र सचेत मतदाता विस्तार हुनुमा कुन कारकको **दीर्घकालीन भूमिका** सबैभन्दा निर्णायक मानिन्छ ?",
        [
          { id: "a", text: "केवल जनसङ्ख्या वृद्धि" },
          { id: "b", text: "सर्वसुलभ र समतामूलक शिक्षाको विस्तार" },
          { id: "c", text: "कुरीतिको संरक्षण" },
        ],
        "b",
        "**शिक्षा** ले सामाजिक सचेतना, स्वास्थ्य ज्ञान, आर्थिक स्वतन्त्रता र अधिकारको माग गर्ने क्षमता एकसाथ विकास गर्दछ।",
        "सामाजिक रूपान्तरणको मूल इन्जिन सम्झनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Social transformation|सामाजिक रूपान्तरण}} denotes deep structural shifts in norms, gender roles, mobility, and institutions. Universal, critical **education** accelerates women's empowerment, weakens superstition, and bridges traditional heritage with constructive modernisation.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            {
              label: "Equitable Education",
              detail: "Scientific literacy & vocational skills",
              tone: "primary",
            },
            { label: "Mindset Shift", detail: "Challenging caste/gender stigma", tone: "neutral" },
            { label: "Economic Agency", detail: "Higher female & youth employment", tone: "warning" },
            {
              label: "Transformed Society",
              detail: "Just, plural & resilient institutions",
              tone: "success",
            },
          ],
        },
        "Education as the Primary Catalyst of Social Transformation",
        "True modernisation adopts science and human rights without blindly discarding positive local values.",
      ),
      quickCheck(
        "How does distinguishing **Modernisation** from blind **Westernisation** protect Nepal's social fabric?",
        [
          {
            id: "a",
            text: "By adopting scientific progress & rights while preserving beneficial local heritage",
          },
          { id: "b", text: "By prohibiting all digital technology and foreign languages" },
          { id: "c", text: "By erasing Nepali festivals and civic traditions" },
        ],
        "a",
        "**Modernisation** strengthens rational institutions, sanitation, and equality alongside positive cultural identity.",
        "Compare rational progress vs superficial imitation.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**आधुनिकीकरण (Modernisation)** ले विज्ञान, समानता र लोकतान्त्रिक संस्था अपनाउँछ; **अन्धानुकरण (Westernisation)** ले बाहिरी फेसन मात्र सार्दछ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Education fosters **endogenous modernisation**—upgrading health, technology, and equity while keeping Nepal's linguistic and communal warmth alive.",
      ),
    ],
    exampleNe: [
      p(
        "सामुदायिक विद्यालयमा किशोरी छात्रवृत्ति र प्राविधिक धार (CTEVT/STEM) सुरु भएपछि स्थानीय समाजमा कस्तो रूपान्तरण देखियो ?",
      ),
      step(1, "किशोरीहरूको विद्यालय छोड्ने दर (Dropout) र सानै उमेरको विवाह उल्लेखनीय रूपमा घट्यो।"),
      step(2, "युवाहरू सीपयुक्त स्वरोजगारमा लाग्दा परिवारको आम्दानी र निर्णयमा महिला सहभागिता बढ्यो।"),
    ],
    exampleEn: [
      p(
        "Trace two cascading impacts of girls' secondary scholarships and technical/vocational streams in rural Nepal.",
      ),
      step(
        1,
        "Secondary retention rises sharply, delaying average marriage age and lowering maternal health risks.",
      ),
      step(2, "Vocational credentials expand women's off-farm earnings and household decision-making power."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "कुन अवधारणाले **वैज्ञानिक सोच, शिक्षा, प्रविधि र लोकतान्त्रिक मूल्य अपनाउँदै प्रगतिशील परिवर्तन** लाई जनाउँछ तर केवल विदेशी पोसाक वा संस्कृतिको अन्धानुकरण होइन ?",
        ),
      ],
      en: [
        p(
          "Which concept refers to **progressive adoption of rational inquiry, education, science, and civic institutions** rather than superficial imitation?",
        ),
      ],
      options: [
        opt("a", "आधुनिकीकरण (Modernisation)", "Modernisation"),
        opt("b", "रूढिवाद (Orthodoxy)", "Orthodoxy"),
        opt("c", "सांस्कृतिक पलायन", "Cultural erasure"),
        opt("d", "अलगाववाद (Isolationism)", "Isolationism"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "रूढिवादले पुरानै असमान परम्परालाई अडिग राख्छ।",
            en: "Orthodoxy resists progressive social change.",
          },
          c: {
            ne: "आफ्नो मौलिक भाषा र सकारात्मक संस्कृति त्याग्नु पलायन हो, स्वस्थ आधुनिकीकरण होइन।",
            en: "Erasing native identity is cultural loss, not balanced modernisation.",
          },
          d: {
            ne: "अलगाववादले विश्व ज्ञानबाट टाढा राख्छ।",
            en: "Isolationism rejects constructive global learning.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**आधुनिकीकरण** ले तार्किकता, मानव अधिकार, स्वास्थ्य, शिक्षा र प्रविधिमैत्री संस्थागत विकासलाई प्राथमिकता दिन्छ।",
            ),
          ],
          en: [
            p(
              "**Modernisation** upgrades knowledge, institutional efficiency, and human equity while adapting constructively to society.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-soc-06-sushasan-suchana",
    code: "c12-soc-06-t1",
    titleNe: "सुशासन, भ्रष्टाचार निवारण र सूचनाको हक (RTI)",
    titleEn: "Good Governance, Anti-Corruption & Right to Information (2064 BS)",
    prefix: "NEB 12 Social Studies Ch6",
    lessonNe: [
      p(
        "{{सुशासन|Good Governance}} भन्नाले विधिको शासन, पारदर्शिता, जवाफदेहिता, जनसहभागिता र भ्रष्टाचारमुक्त सार्वजनिक सेवा प्रवाह हो। नेपालमा **संविधानको धारा २७** र **सूचनाको हकसम्बन्धी ऐन, २०६४** ले नागरिकलाई सार्वजनिक निकायको कामकारबाही जान्ने मौलिक हक दिएको छ।",
      ),
      table(
        ["सुशासन स्तम्भ / संयन्त्र", "मुख्य संस्था वा कानुन", "नागरिक लाभ"],
        [
          [
            "सूचनाको हक (RTI)",
            "धारा २७, ऐन २०६४ र राष्ट्रिय सूचना आयोग (NIC)",
            "सार्वजनिक बजेट र ठेक्का विवरण १५ दिनभित्र माग्न पाइने",
          ],
          [
            "भ्रष्टाचार नियन्त्रण",
            "अख्तियार दुरुपयोग अनुसन्धान आयोग (CIAA)",
            "सार्वजनिक पद दुरुपयोग र घुसखोरीविरुद्ध अनुसन्धान",
          ],
          [
            "नागरिक बडापत्र (Citizen Charter)",
            "सुशासन ऐन, २०६४",
            "कार्यालयमा सेवा शुल्क, कागजात र लाग्ने समय सार्वजनिक",
          ],
          [
            "इ–गभर्नेन्स र सामाजिक परीक्षण",
            "सार्वजनिक सुनुवाइ (Public Hearing)",
            "वडा/विद्यालयको आयव्यय जनतासामु प्रत्यक्ष प्रस्तुत",
          ],
        ],
        "नेपालमा सुशासन र पारदर्शिता सुनिश्चित गर्ने संयन्त्र",
      ),
      quickCheck(
        "सूचनाको हकसम्बन्धी ऐन, २०६४ अनुसार नागरिकले सूचना अधिकारीसमक्ष निवेदन दिएपछि **सामान्यतया कति दिनभित्र** सूचना उपलब्ध गराउनुपर्छ ?",
        [
          { id: "a", text: "६० दिनभित्र" },
          { id: "b", text: "१५ दिनभित्र (र जीवन रक्षासम्बन्धी २४ घण्टाभित्र)" },
          { id: "c", text: "१ वर्षभित्र" },
        ],
        "b",
        "ऐनको दफा ७ अनुसार तत्काल दिन मिल्ने सूचना तत्कालै र नसके **अधिकतम १५ दिनभित्र** (मानव जीवन सुरक्षामा **२४ घण्टा** भित्र) दिनुपर्छ।",
        "सूचनाको हकको १५ दिने वैधानिक अवधि स्मरण गर्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Good governance|सुशासन}} ensures transparent, accountable, participatory, and corruption-free administration under the Rule of Law. In Nepal, **Article 27** and the **Right to Information (RTI) Act, 2064 BS** empower citizens to scrutinize public decisions.",
      ),
      table(
        ["Governance Pillar", "Institutional Mechanism", "Public Accountability Role"],
        [
          [
            "Right to Information",
            "Art. 27, RTI Act 2064 BS & NIC",
            "Information Officer must provide data within 15 days",
          ],
          [
            "Anti-Corruption",
            "CIAA (अख्तियार) & National Vigilance",
            "Investigates bribery and abuse of public authority",
          ],
          [
            "Citizen Charter",
            "Good Governance Act, 2064 BS",
            "Displays exact fees, required papers & turnaround time",
          ],
          [
            "Social Audit",
            "Public Hearings & Social Audits",
            "Tracks school/ward spending openly before locals",
          ],
        ],
        "Pillars of Transparency & Accountability in Nepal",
      ),
      quickCheck(
        "Under Nepal's **Right to Information Act, 2064 BS**, within how many days must an Information Officer normally supply requested public records?",
        [
          { id: "a", text: "90 days" },
          { id: "b", text: "15 days (24 hours if life/security is at stake)" },
          { id: "c", text: "6 months" },
        ],
        "b",
        "Section 7 requires delivery within **15 days** (or **24 hours** when urgent human life or personal liberty is involved).",
        "Recall Nepal's 15-day statutory RTI timeline.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "संवैधानिक मर्यादा: सूचनाको हक अन्तर्गत सार्वभौमसत्ता, अपराध अनुसन्धान, आर्थिक/मौद्रिक गोपनीयता र व्यक्तिगत निजतामा आँच आउने ५ वर्गीकृत विषयबाहेक सबै सार्वजनिक सूचना माग गर्न सकिन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Every public office—schools, municipalities, ministries, and NGOs funded by public taxes—must appoint an **Information Officer**.",
      ),
    ],
    exampleNe: [
      p("तपाईंको गाउँपालिकाको बाटो ग्राभेल योजनाको गुणस्तर र खर्चमा शङ्का लाग्यो। सूचनाको हक कसरी प्रयोग गर्नुहुन्छ ?"),
      step(
        1,
        "गाउँपालिकाको **सूचना अधिकारी** लाई लिखित निवेदन दिई बिल, लगत स्टिमेट र अनुगमन प्रतिवेदन माग गर्ने (१५ दिनको समयसीमा)।",
      ),
      step(
        2,
        "१५ दिनमा सूचना नदिएमा **कार्यालय प्रमुख समक्ष ७ दिनभित्र उजुरी** र तत्पश्चात् **राष्ट्रिय सूचना आयोग** मा पुनरावेदन गर्ने।",
      ),
    ],
    exampleEn: [
      p("Verify spending on a ward road gravel project using the **RTI Act, 2064 BS**."),
      step(
        1,
        "Submit a written RTI request to the municipality's **Information Officer** for approved estimates and payment bills.",
      ),
      step(
        2,
        "If denied or unanswered after 15 days, complain to the Office Chief within 7 days and appeal to the **National Information Commission**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "नेपालमा **सार्वजनिक पद धारण गरेको व्यक्तिले गरेको भ्रष्टाचार र अख्तियार दुरुपयोग** को अनुसन्धान तथा मुद्दा दायर गर्ने संवैधानिक निकाय कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which independent constitutional body in Nepal investigates and prosecutes **abuse of authority and corruption by public officials**?",
        ),
      ],
      options: [
        opt("a", "निर्वाचन आयोग", "Election Commission"),
        opt("b", "लोक सेवा आयोग", "Public Service Commission"),
        opt(
          "c",
          "अख्तियार दुरुपयोग अनुसन्धान आयोग (CIAA)",
          "Commission for the Investigation of Abuse of Authority (CIAA)",
        ),
        opt("d", "महालेखा नियन्त्रक कार्यालय", "Financial Comptroller Office"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "निर्वाचन आयोगले निर्वाचन सञ्चालन र मतदाता नामावली हेर्छ।",
            en: "The Election Commission manages elections.",
          },
          b: {
            ne: "लोक सेवा आयोगले निजामती सेवाको योग्यता परीक्षा सञ्चालन गर्छ।",
            en: "PSC conducts civil service recruitment exams.",
          },
          d: {
            ne: "महालेखा परीक्षक/नियन्त्रक लेखापरीक्षण र सरकारी हिसाबमा केन्द्रित हुन्छन्।",
            en: "Audit/comptroller bodies review financial accounts, whereas CIAA prosecutes corruption.",
          },
        }),
        explanation: {
          ne: [
            p(
              "संविधानको भाग २१ अनुसार **अख्तियार दुरुपयोग अनुसन्धान आयोग (CIAA)** ले सार्वजनिक पदको दुरुपयोगमा अनुसन्धान र विशेष अदालतमा मुद्दा दायर गर्छ।",
            ),
          ],
          en: [
            p(
              "Part 21 empowers the **CIAA** to investigate official corruption and file cases in the Special Court.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-soc-07-janasankhya-sahari",
    code: "c12-soc-07-t1",
    titleNe: "जनसङ्ख्या गतिशीलता, बसाइँसराइ र नेपालको जनगणना २०७८",
    titleEn: "Population Dynamics, Migration & Nepal Census 2078 BS",
    prefix: "NEB 12 Social Studies Ch7",
    lessonNe: [
      p(
        "{{जनसङ्ख्या गतिशीलता|Population Dynamics}} जन्म, मृत्यु र बसाइँसराइ तीनै तत्वबाट निर्धारित हुन्छ। **राष्ट्रिय जनगणना २०७८** अनुसार नेपालको कुल जनसङ्ख्या **$2{,}91{,}64{,}578$** (करिब २ करोड ९१ लाख ६४ हजार), वार्षिक जनसङ्ख्या वृद्धिदर **$0.92\\%$** र तराई क्षेत्रको हिस्सा **$53.61\\%$** पुगेको छ।",
      ),
      formulaCard(
        "प्रमुख जनसाङ्ख्यिक सूचकहरू (Demographic Formulas)",
        "Population Growth = (Births - Deaths) + Net Migration",
        [
          { symbol: "CBR / CDR", meaning: "(वार्षिक जन्म वा मृत्यु ÷ मध्यवर्षीय जनसङ्ख्या) × १,०००" },
          { symbol: "RNI (%)", meaning: "प्राकृतिक वृद्धिदर = (CBR − CDR) ÷ १०" },
          { symbol: "2078 Census", meaning: "सहरी/नगरपालिका जनसङ्ख्या = ६६.१७%, जनघनत्व = १९८/वर्ग कि.मि." },
        ],
        "पहाड–हिमालबाट तराई र काठमाडौँतर्फ आन्तरिक बसाइँसराइ तीव्र हुँदा असन्तुलित सहरीकरण बढेको छ।",
      ),
      quickCheck(
        "राष्ट्रिय जनगणना २०७८ अनुसार नेपालको **वार्षिक जनसङ्ख्या वृद्धिदर** कति प्रतिशत मापन गरिएको छ ?",
        [
          { id: "a", text: "२.२५%" },
          { id: "b", text: "१.३५%" },
          { id: "c", text: "०.९२%" },
        ],
        "c",
        "२०६८ को जनगणनामा $1.35\\%$ रहेको वार्षिक वृद्धिदर २०७८ मा घटेर **$0.92\\%$** मा झरेको छ (सन् १९११ पछि कैयौँ पहाडी जिल्लामा ऋणात्मक वृद्धि)।",
        "२०७८ जनगणनाको प्रमुख नतिजा सम्झनुहोस् (१% भन्दा कम)।",
      ),
    ],
    lessonEn: [
      p(
        "{{Population dynamics|जनसङ्ख्या गतिशीलता}} depends on **fertility (CBR), mortality (CDR), and migration**. According to Nepal's **National Population Census 2078 BS (2021)**, total population reached **$29,164,578$**, the annual growth rate slowed to **$0.92\\%$**, and **Terai** holds **$53.61\\%$** of residents alongside surging urbanization.",
      ),
      formulaCard(
        "Core Demographic Equations & Nepal Census 2078 BS",
        "RNI (%) = (CBR - CDR) / 10",
        [
          { symbol: "CBR / CDR", meaning: "(Annual Births or Deaths / Mid-Year Pop.) × 1,000" },
          { symbol: "Growth Rate", meaning: "0.92% per year (Census 2078 BS); Density = 198 per sq km" },
          {
            symbol: "Migration Driver",
            meaning: "Push factors (lack of jobs/landslides) vs Pull factors (education/health/cities)",
          },
        ],
        "Over 66% of citizens reside in municipalities (urban/peri-urban local units).",
      ),
      quickCheck(
        "What annual **population growth rate** was recorded in Nepal's National Census 2078 BS (2021)?",
        [
          { id: "a", text: "2.25%" },
          { id: "b", text: "1.35%" },
          { id: "c", text: "0.92%" },
        ],
        "c",
        "Nepal's annual growth fell from $1.35\\%$ (2068 BS) to **$0.92\\%$** (2078 BS) due to declining fertility and youth emigration.",
        "Recall the sub-1% figure from the 2078 BS Census.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "जनसाङ्ख्यिक लाभांश (Demographic Dividend): नेपालमा १५–५९ वर्षको कामकाजी उमेर समूह ६०%+ रहेकाले स्वदेशमै सीप र रोजगारी सिर्जना गर्ने स्वर्णिम अवसर छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Nepal currently enjoys a **Demographic Dividend** (~62% working-age population), which pays off only through domestic skills, jobs, and quality planned cities.",
      ),
    ],
    exampleNe: [
      p(
        "कुनै सहरको मध्यवर्षीय जनसङ्ख्या $1{,}00{,}000$ छ। एक वर्षमा $1{,}800$ जीवित जन्म र $600$ मृत्यु भएमा **प्राकृतिक वृद्धिदर (RNI%)** कति हुन्छ ?",
      ),
      step(
        1,
        "$\\text{CBR} = (1{,}800 / 1{,}00{,}000) \\times 1{,}000 = 18$ प्रति हजार; $\\text{CDR} = (600 / 1{,}00{,}000) \\times 1{,}000 = 6$ प्रति हजार।",
      ),
      step(2, "$\\text{RNI} = (18 - 6) / 10 = \\mathbf{1.2\\%}$ वार्षिक प्राकृतिक वृद्धि।"),
    ],
    exampleEn: [
      p(
        "A town of $100{,}000$ mid-year population logs $1{,}800$ live births and $600$ deaths in one year. Compute its **Rate of Natural Increase (RNI%)**.",
      ),
      step(1, "$\\text{CBR} = 18$ per $1{,}000$ and $\\text{CDR} = 6$ per $1{,}000$."),
      step(2, "$\\text{RNI} = (18 - 6) / 10 = \\mathbf{1.2\\%}$ natural population increase."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "पहाड तथा ग्रामीण क्षेत्रबाट मानिसहरूलाई **सहर र वैदेशिक रोजगारीतर्फ आकर्षित गर्ने कारणहरू** (शिक्षा, अस्पताल, रोजगारी, बाटोघाटो) लाई के भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "Opportunities such as **better colleges, hospitals, transit, and jobs** that attract migrants into cities are known as:",
        ),
      ],
      options: [
        opt("a", "पुस कारक (Push Factors)", "Push factors"),
        opt("b", "प्राकृतिक प्रकोप दर", "Natural hazard rates"),
        opt("c", "अशोधित मृत्यु दर", "Crude death rates"),
        opt("d", "पुल / आकर्षण कारक (Pull Factors)", "Pull factors"),
      ],
      answer: {
        type: "mcq",
        correct: "d",
        whyWrong: whyWrong({
          a: {
            ne: "Push Factors ले गरिबी, बेरोजगारी वा पहिरो जस्ता घर छोड्न बाध्य पार्ने कारण जनाउँछन्।",
            en: "Push factors (poverty, landslides, crop failure) drive people away from origin areas.",
          },
          b: { ne: "प्रकोप मूल स्थान छोड्ने Push कारक हो।", en: "Disasters act as push factors." },
          c: { ne: "CDR मृत्यु मापक हो, बसाइँसराइ आकर्षण होइन।", en: "CDR measures mortality, not urban pull." },
        }),
        explanation: {
          ne: [p("राम्रो सेवा, सुरक्षा र आयको अपेक्षा राखेर गन्तव्य स्थानले तान्ने सकारात्मक तत्व **Pull Factors** हुन्।")],
          en: [
            p(
              "**Pull factors** attract migrants toward destinations offering stronger services, wages, and security.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-soc-08-arthik-vikas-garibi",
    code: "c12-soc-08-t1",
    titleNe: "आर्थिक विकास, व्यापार घाटा, मानव विकास सूचकाङ्क (HDI) र गरिबी निवारण",
    titleEn: "Economic Development, Trade Deficit, HDI & Poverty Reduction",
    prefix: "NEB 12 Social Studies Ch8",
    lessonNe: [
      p(
        "{{आर्थिक वृद्धि|Economic Growth}} ले केवल कुल गार्हस्थ उत्पादन (GDP) बढेको देखाउँछ भने {{आर्थिक विकास|Economic Development}} ले शिक्षा, स्वास्थ्य, समानता र जीवनस्तरमा आएको समग्र सुधार मापन गर्दछ, जसको प्रमुख अन्तर्राष्ट्रिय सूचक **मानव विकास सूचकाङ्क (HDI)** हो।",
      ),
      formulaCard(
        "व्यापार सन्तुलन र मानव विकास सूचकाङ्क (HDI)",
        "Trade Balance = Exports (X) - Imports (M)",
        [
          { symbol: "Trade Deficit", meaning: "आयात (M) > निर्यात (X) हुँदा (नेपालको मुख्य चुनौती)" },
          {
            symbol: "HDI (0–1)",
            meaning: "३ आयाम: दीर्घ जीवन (Health) + शिक्षा (Education) + प्रतिव्यक्ति आय (GNI)",
          },
          {
            symbol: "LDC Graduation",
            meaning: "नेपाल सन् २०२६ नोभेम्बर २४ मा विकासशील राष्ट्रमा स्तरोन्नति हुने लक्ष्य",
          },
        ],
        "व्यापार घाटा घटाउन जलविद्युत निर्यात, पर्यटन, कृषि प्रशोधन र IT सेवा प्रवर्द्धन निर्णायक छन्।",
      ),
      quickCheck(
        "संयुक्त राष्ट्रसङ्घीय विकास कार्यक्रम (UNDP) ले गणना गर्ने **मानव विकास सूचकाङ्क (HDI)** कुन ३ आयाममा आधारित हुन्छ ?",
        [
          { id: "a", text: "आयु (स्वास्थ्य), शिक्षा (साक्षरता/स्कुलिङ) र प्रतिव्यक्ति आय (जीवनस्तर)" },
          { id: "b", text: "केवल सैन्य खर्च र भूगोल" },
          { id: "c", text: "सडक लम्बाइ र मोबाइल टावर संख्या मात्र" },
        ],
        "a",
        "महबूब उल हक र अमर्त्य सेनको अवधारणामा **HDI** ले स्वास्थ्य, शिक्षा र आयको ज्यामितीय औसत निकाल्छ।",
        "मानिसको जीवन गुणस्तर नाप्ने ३ आधारभूत स्तम्भ सम्झनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Economic growth|आर्थिक वृद्धि}} measures rising GDP output alone, whereas {{economic development|आर्थिक विकास}} reflects broad gains in health, schooling, dignity, and reduced poverty—captured globally by the **Human Development Index (HDI)** alongside tackling Nepal's structural **trade deficit**.",
      ),
      formulaCard(
        "Trade Deficit & Human Development Index",
        "Trade Balance = Exports (X) - Imports (M)",
        [
          {
            symbol: "Nepal Trade Gap",
            meaning: "High imports (fuel, machinery, grain) exceed merchandise exports",
          },
          {
            symbol: "3 HDI Pillars",
            meaning: "Life Expectancy at Birth + Expected/Mean Years of Schooling + GNI per capita",
          },
          {
            symbol: "Poverty Remedies",
            meaning: "Agro-value addition, hydro exports, tourism, SME credit & skills",
          },
        ],
        "Nepal is scheduled for LDC graduation in November 2026.",
      ),
      quickCheck(
        "Which three dimensions form the **UNDP Human Development Index (HDI)**?",
        [
          {
            id: "a",
            text: "Long & healthy life, Knowledge (education), and Decent standard of living (GNI/capita)",
          },
          { id: "b", text: "Highway length, defence budget, and gold reserves" },
          { id: "c", text: "Number of political parties and cities" },
        ],
        "a",
        "Developed by Mahbub ul Haq and Amartya Sen, **HDI** combines life expectancy, education years, and income per capita on a $0$–$1$ scale.",
        "Focus on human capabilities beyond raw GDP.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**निरपेक्ष गरिबी (Absolute Poverty)** भन्नाले न्यूनतम क्यालोरी/आधारभूत आवश्यकता पूरा गर्न नसक्ने अवस्था हो; **सापेक्ष गरिबी** ले समाजभित्रको आय असमानता देखाउँछ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Closing Nepal's **trade deficit** sustainably relies on domestic hydro replacing petroleum imports, value-added exports (cardamom, tea, software/BPO), and import substitution in food grains.",
      ),
    ],
    exampleNe: [
      p(
        "कुनै वर्ष नेपालको वस्तु आयात रु. १६ खर्ब र निर्यात रु. १.५ खर्ब भएमा व्यापार स्थिति के हुन्छ र सुधारका २ उपाय के हुन् ?",
      ),
      step(1, "**व्यापार घाटा** = $1.5 - 16 = -\\mathbf{14.5}$ खर्ब रुपैयाँ।"),
      step(
        2,
        "**सुधार उपाय:** (क) विद्युतीय सवारी र चुल्हो प्रयोग गरी इन्धन आयात घटाउने, (ख) जलविद्युत, पर्यटन र सूचना प्रविधि (IT) निर्यात बढाउने।",
      ),
    ],
    exampleEn: [
      p(
        "If annual merchandise imports equal NPR 1,600B and exports equal NPR 150B, calculate the balance and suggest remedies.",
      ),
      step(1, "**Trade Balance** = $150 - 1{,}600 = -\\mathbf{1{,}450}$ Billion (Trade Deficit)."),
      step(
        2,
        "**Remedies:** Curb fossil-fuel imports via hydro electrification and scale exportable services (tourism & IT outsourcing) plus specialty agro-processing.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 1,
      ne: [
        p(
          "जब कुनै देशको **वस्तु आयात (Imports) सोही अवधिमा भएको निर्यात (Exports) भन्दा बढी** हुन्छ, त्यो अवस्थालाई के भनिन्छ ?",
        ),
      ],
      en: [
        p("When a country's total **value of imports exceeds its exports** during a year, it experiences a:"),
      ],
      options: [
        opt("a", "व्यापार घाटा (Trade Deficit)", "Trade deficit"),
        opt("b", "व्यापार बचत (Trade Surplus)", "Trade surplus"),
        opt("c", "शून्य मुद्रास्फीति", "Zero inflation"),
        opt("d", "बजेट नाफा", "Fiscal surplus"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "निर्यात > आयात हुँदा मात्र व्यापार बचत (Surplus) हुन्छ।",
            en: "Surplus requires exports to exceed imports.",
          },
          c: { ne: "मुद्रास्फीति मूल्यस्तरसँग सम्बन्धित हुन्छ।", en: "Inflation measures general price changes." },
          d: {
            ne: "बजेट नाफा सरकारी राजस्व र खर्चसँग सम्बन्धित छ।",
            en: "Fiscal balance compares government tax revenue vs expenditure.",
          },
        }),
        explanation: {
          ne: [p("निर्यातभन्दा आयात बढी हुँदा विदेशी मुद्रा बाहिरिने **व्यापार घाटा (Trade Deficit)** सिर्जना हुन्छ।")],
          en: [
            p(
              "A **trade deficit** arises whenever $M > X$, causing net foreign-exchange outflow on merchandise trade.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-soc-09-sanghiyata-pradesh",
    code: "c12-soc-09-t1",
    titleNe: "नेपालको संघीयता, तीन तहको सरकार र अन्तरसम्बन्ध",
    titleEn: "Nepal's Federalism, 3-Tier Governance & Inter-Provincial Relations",
    prefix: "NEB 12 Social Studies Ch9",
    lessonNe: [
      p(
        "{{संघीयता|Federalism}} भन्नाले संविधानद्वारा नै एउटै देशमा बहु–तहका सरकारबिच राज्यशक्ति र कार्यजिम्मेवारीको स्पष्ट बाँडफाँड गर्ने प्रणाली हो। नेपालको संविधान २०७२ ले **संघ (१), प्रदेश (७) र स्थानीय तह (७५३)** गरी **३ तहको सहकारी संघीयता** स्थापना गरेको छ।",
      ),
      table(
        ["संवैधानिक अनुसूची", "अधिकार क्षेत्र", "मुख्य कार्यहरू"],
        [
          ["अनुसूची ५", "संघ (केन्द्र) को एकल अधिकार", "रक्षा, परराष्ट्र, मुद्रा/केन्द्रीय बैंक, राहदानी, ठुला राजमार्ग"],
          ["अनुसूची ६", "प्रदेशको एकल अधिकार", "प्रदेश प्रहरी/प्रशासन, प्रदेश विश्वविद्यालय, भूमि व्यवस्थापन"],
          [
            "अनुसूची ८",
            "स्थानीय तहको एकल अधिकार (२२ सूची)",
            "नगर प्रहरी, आधारभूत र माध्यमिक शिक्षा, आधारभूत स्वास्थ्य, स्थानीय कर",
          ],
          [
            "अनुसूची ७ र ९",
            "साझा अधिकार (Concurrent Powers)",
            "विपद्, वन–वातावरण, शिक्षा–स्वास्थ्य मापदण्ड र सवारी कर",
          ],
        ],
        "संविधान २०७२ को अनुसूची ५–९ अनुसार अधिकार विभाजन",
      ),
      callout(
        "tip",
        "धारा २३२ अनुसार संघ, प्रदेश र स्थानीय तहबिचको सम्बन्ध **सहकारिता (Cooperation), सहअस्तित्व (Coexistence) र समन्वय (Coordination)** मा आधारित हुन्छ। विवाद समाधानका लागि **अन्तर–प्रदेश परिषद् (धारा २३४)** रहन्छ।",
      ),
      quickCheck(
        "नेपालको संविधानको धारा २३४ अनुसार **संघ र प्रदेश वा प्रदेश–प्रदेशबिचको राजनीतिक विवाद समाधान** गर्न कसको अध्यक्षतामा **अन्तर–प्रदेश परिषद्** गठन हुन्छ ?",
        [
          { id: "a", text: "प्रधानमन्त्रीको अध्यक्षतामा" },
          { id: "b", text: "प्रमुख जिल्ला अधिकारी (CDO) को अध्यक्षतामा" },
          { id: "c", text: "मेयरको अध्यक्षतामा" },
        ],
        "a",
        "**प्रधानमन्त्री अध्यक्ष** र संघीय गृह/अर्थमन्त्री तथा सातै प्रदेशका **मुख्यमन्त्री सदस्य** रहने **अन्तर–प्रदेश परिषद्** संविधानको धारा २३४ मा व्यवस्था छ।",
        "संघ र मुख्यमन्त्रीबिच समन्वय गर्ने सर्वोच्च राजनीतिक परिषद् कसले नेतृत्व गर्छ ?",
      ),
    ],
    lessonEn: [
      p(
        "Nepal's Constitution 2072 BS divides state power across **three tiers**: the **Federal Government (1)**, **Provincial Governments (7)**, and **Local Levels (753)**—operating under **cooperative federalism** (Article 232: *Cooperation, Coexistence, and Coordination*).",
      ),
      table(
        ["Schedule (2072 BS)", "Tier Jurisdiction", "Key Assigned Functions"],
        [
          [
            "Schedule 5",
            "Exclusive Federal Powers",
            "Defense, foreign policy, currency, treaties, national railways",
          ],
          [
            "Schedule 6",
            "Exclusive Provincial Powers",
            "Provincial police, provincial universities, land & agriculture",
          ],
          [
            "Schedule 8",
            "Exclusive Local Powers (22 items)",
            "Basic & secondary schooling, local roads, vital registration, sanitation",
          ],
          [
            "Schedules 7 & 9",
            "Concurrent / Shared Lists",
            "Disaster management, forests, drinking water, health standards",
          ],
        ],
        "Distribution of State Powers Across Federal Nepal",
      ),
      callout(
        "tip",
        "**Fiscal Federalism:** The National Natural Resources and Fiscal Commission (**NNRFC**) recommends fair revenue sharing and equalization grants among federal, provincial, and local tiers.",
      ),
      quickCheck(
        "Under **Article 234** of Nepal's Constitution, who chairs the **Inter-Provincial Council** resolving political disputes between the federation and provinces?",
        [
          { id: "a", text: "The Prime Minister of Nepal" },
          { id: "b", text: "The Inspector General of Police" },
          { id: "c", text: "A Rural Municipality Vice-Chair" },
        ],
        "a",
        "Chaired by the **Prime Minister** (with Federal Home & Finance Ministers plus all 7 Chief Ministers), the **Inter-Provincial Council** fosters cooperative federalism.",
        "Who leads the national cabinet alongside the 7 Chief Ministers?",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "स्थानीय तह = ६ महानगर + ११ उपमहानगर + २७६ नगरपालिका + ४६० गाउँपालिका = जम्मा **७५३ स्थानीय तह**।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Nepal's **753 Local Levels** comprise 6 Metropolitan Cities, 11 Sub-Metropolitan Cities, 276 Municipalities, and 460 Rural Municipalities.",
      ),
    ],
    exampleNe: [
      p(
        "दुई छिमेकी प्रदेशबिच सीमा नदीको सिँचाइ र राजस्व बाँडफाँडमा असहमति देखियो। संविधानअनुसार कस्ता २ संयन्त्र प्रयोग हुन्छन् ?",
      ),
      step(1, "**राजनीतिक समन्वय:** प्रधानमन्त्री अध्यक्ष रहेको **अन्तर–प्रदेश परिषद् (धारा २३४)** वा पारस्परिक संवाद।"),
      step(
        2,
        "**वित्तीय/प्राकृतिक स्रोत र कानुनी निरूपण:** **राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग** को सिफारिस र संवैधानिक विवादमा सर्वोच्च अदालतको संवैधानिक इजलास।",
      ),
    ],
    exampleEn: [
      p(
        "How does Nepal's constitution settle an inter-provincial dispute over river water sharing and fiscal royalties?",
      ),
      step(
        1,
        "**Political coordination:** Convene the **Inter-Provincial Council (Article 234)** and inter-provincial bilateral meetings.",
      ),
      step(
        2,
        "**Technical/Legal settlement:** Apply recommendations of the **NNRFC** or petition the Supreme Court's Constitutional Bench (Article 137).",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p("नेपालको संविधानको धारा २३२ अनुसार **संघ, प्रदेश र स्थानीय तहबिचको सम्बन्धको ३ आधारभूत सिद्धान्त** के–के हुन् ?"),
      ],
      en: [
        p(
          "According to **Article 232** of Nepal's Constitution, intergovernmental relations among the three tiers rest upon which three principles?",
        ),
      ],
      options: [
        opt("a", "आदेश, नियन्त्रण र केन्द्रीकरण", "Command, control, and centralization"),
        opt("b", "सहकारिता, सहअस्तित्व र समन्वय", "Cooperation, coexistence, and coordination"),
        opt("c", "प्रतिस्पर्धा, विभाजन र बहिष्कार", "Rivalry, division, and exclusion"),
        opt("d", "अधिकार कटौती र स्थगन", "Suspension of local autonomy"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "केन्द्रीकरण संघीयताको मर्मविपरीत हुन्छ।",
            en: "Centralized command contradicts constitutional federalism.",
          },
          c: { ne: "द्वन्द्व र विभाजनले संघीय शासन कमजोर पार्छ।", en: "Exclusion undermines national unity." },
          d: {
            ne: "तीनै तहका अधिकार संविधानमै सुरक्षित छन्।",
            en: "All three tiers derive autonomous powers directly from the Constitution.",
          },
        }),
        explanation: {
          ne: [p("धारा २३२(१) ले **सहकारिता, सहअस्तित्व र समन्वय** लाई नेपाली संघीयताको आधार मानेको छ।")],
          en: [
            p(
              "Article 232(1) mandates **cooperation, coexistence, and coordination** (*सहकारिता, सहअस्तित्व र समन्वय*) across Nepal's 3 tiers.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-soc-10-vipad-janasahabhagita",
    code: "c12-soc-10-t1",
    titleNe: "समुदायमा आधारित विपद् व्यवस्थापन (CBDRM) र जनसहभागिता",
    titleEn: "Community-Based Disaster Risk Management (CBDRM) & Citizen Action",
    prefix: "NEB 12 Social Studies Ch10",
    lessonNe: [
      p(
        "विपद् आउँदा सबैभन्दा पहिले घटनास्थलमा पुग्ने पक्ष **स्थानीय समुदाय** नै भएकाले **समुदायमा आधारित विपद् जोखिम व्यवस्थापन (CBDRM)** अपरिहार्य हुन्छ। यसमा वडा तहको नक्साङ्कन (VCA), पूर्वचेतावनी र स्वयम्सेवामार्फत क्षति न्यूनतम गरिन्छ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "स्थानीय जोखिम नक्साङ्कन", detail: "पहिरो, डुबान र सुरक्षित थलो पहिचान", tone: "primary" },
            { label: "समुदाय स्तरीय तालिम", detail: "प्राथमिक उपचार र हल्का उद्धार टोली", tone: "neutral" },
            { label: "पूर्वचेतावनी र उद्धार", detail: "साइरन, SMS र तुरुन्त सुरक्षित स्थानान्तरण", tone: "warning" },
            { label: "साझा पुनर्स्थापना", detail: "स्थानीय सरकार, रेडक्रस र युवाको सहकार्य", tone: "success" },
          ],
        },
        "समुदायमा आधारित विपद् व्यवस्थापन (CBDRM) प्रक्रिया",
        "स्थानीय युवा, रेडक्रस स्वयम्सेवक र वडा विपद् समिति 'फर्स्ट रेस्पोन्डर' का रूपमा काम गर्छन्।",
      ),
      quickCheck(
        "बाढी वा पहिरोको उच्च जोखिम भएको बस्तीमा **बाहिरी सुरक्षा टोली पुग्नुअघि नै जीवन जोगाउने 'पहिलो प्रतिकार्यकर्ता (First Responder)'** को हुन्छ ?",
        [
          { id: "a", text: "तालिमप्राप्त स्थानीय समुदाय, छिमेकी र वडा स्वयम्सेवक" },
          { id: "b", text: "विदेशी पर्यटक मात्र" },
          { id: "c", text: "केन्द्रीय मन्त्रालय मात्र" },
        ],
        "a",
        "विपद्को सुनौलो समय (Golden Hour) मा **स्थानीय समुदाय** नै सबैभन्दा नजिक र छिटो उद्धारकर्ता हुने भएकाले CBDRM अत्यन्त प्रभावकारी हुन्छ।",
        "प्रकोपको सुरुवाती ३० मिनेटमा घटनास्थलमा को उपस्थित हुन्छ ?",
      ),
    ],
    lessonEn: [
      p(
        "Because neighbors and local youth are always the earliest on-scene during an earthquake, flood, or landslide, **Community-Based Disaster Risk Management (CBDRM)** trains citizens to map local hazards, relay early warnings, and lead first aid alongside municipalities.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Hazard Mapping (VCA)", detail: "Chart flood zones & safe shelters", tone: "primary" },
            { label: "Community Drills", detail: "First-aid & light search teams", tone: "neutral" },
            { label: "Early Warning", detail: "River gauges, SMS & evacuation", tone: "warning" },
            { label: "Joint Recovery", detail: "Ward office + Red Cross + citizens", tone: "success" },
          ],
        },
        "Community-Based Disaster Risk Management (CBDRM) Workflow",
        "Nepal's Local Disaster Management Committees integrate civic volunteers into official municipal plans.",
      ),
      quickCheck(
        "Why is **community participation (CBDRM)** vital during the first critical hour after a severe landslide or flood?",
        [
          {
            id: "a",
            text: "Local trained residents act immediately as first responders before distant teams arrive",
          },
          { id: "b", text: "Only international airlines handle neighborhood rescue" },
          { id: "c", text: "Maps eliminate the need for any evacuation" },
        ],
        "a",
        "Trained local youth, women's groups, and ward teams save most lives within the first crucial 'golden hour' before roads reopen.",
        "Think about road blockages in Nepal's hills after heavy monsoon rain.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "पूर्वचेतावनी प्रणाली (Early Warning System): जस्तै तराईका नदीहरूमा पानीको सतह नापेर माथिल्लो र तल्लो तटीय बस्तीबिच मोबाइल सन्देश पठाउनु।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Upstream–downstream early warning SMS systems** along Nepalese rivers (like Karnali, Babai, Narayani) give lowland communities precious hours to evacuate.",
      ),
    ],
    exampleNe: [
      p("तपाईंको पहाडी वडामा मनसुनमा पहिरो जाने उच्च सम्भावना छ। युवा क्लबको तर्फबाट कस्तो CBDRM योजना बनाउनुहुन्छ ?"),
      step(
        1,
        "बायो–इन्जिनियरिङ (बाँस, अम्रिसो रोप्ने) र भल कटान व्यवस्थापनका साथै सुरक्षित सामुदायिक आश्रयस्थल (विद्यालय चौर) चिन्हित गर्ने।",
      ),
      step(
        2,
        "घरधुरीमा **११५५ (मौसम/विपद् हेल्पलाइन)** र स्थानीय साइरन नेटवर्कसहित ज्येष्ठ नागरिक तथा अपाङ्गता भएका व्यक्तिको उद्धार सूची तयार राख्ने।",
      ),
    ],
    exampleEn: [
      p("Design a pre-monsoon **CBDRM** checklist for a landslide-prone hill ward."),
      step(
        1,
        "Plant bio-engineering grasses (*Amriso*/bamboo) above unstable cuts, clear drainage channels, and mark safe shelter grounds.",
      ),
      step(
        2,
        "Register vulnerable elderly/disabled households for priority evacuation and post **1155** weather/flood alert helplines.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "बाढी आउनुपूर्व नै नदीको पानी सतह बढेपछि **तल्लो तटीय बस्तीलाई सुरक्षित स्थानमा सार्न दिइने समयबद्ध सूचना संयन्त्र** लाई के भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "An upstream monitoring and alert network giving downstream villages advance notice to evacuate **before floodwaters arrive** is called:",
        ),
      ],
      options: [
        opt("a", "विपद् पछिको लेखापरीक्षण", "Post-disaster audit"),
        opt("b", "बीमा दाबी मूल्याङ्कन", "Insurance appraisal"),
        opt("c", "पूर्वचेतावनी प्रणाली (Early Warning System)", "Early Warning System (EWS)"),
        opt("d", "अन्तिम दाहसंस्कार व्यवस्थापन", "Emergency demolition"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "लेखापरीक्षण विपद् पछि हिसाब जाँच्ने काम हो।", en: "Audits occur long after an event." },
          b: {
            ne: "बीमा मूल्याङ्कन क्षतिपूर्ति निर्धारण प्रक्रिया हो।",
            en: "Insurance appraisal evaluates damage after losses occur.",
          },
          d: { ne: "यो उद्धार वा पूर्वतयारी प्रणाली होइन।", en: "Irrelevant to flood evacuation notices." },
        }),
        explanation: {
          ne: [
            p(
              "**पूर्वचेतावनी प्रणाली (EWS)** ले प्रकोप आउनुअगावै जोखिम सूचना पुर्‍याई शून्य मानवीय क्षति लक्ष्य हासिल गर्न मद्दत गर्छ।",
            ),
          ],
          en: [
            p(
              "An **Early Warning System (EWS)** transforms meteorological/hydrological alerts into timely, life-saving evacuations.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-soc-11-kishorawastha-pariwar",
    code: "c12-soc-11-t1",
    titleNe: "किशोरावस्था, पारिवारिक मूल्य र नागरिक कर्तव्य (धारा ४८)",
    titleEn: "Adolescence Transitions, Family Bonding & Citizen Duties (Art. 48)",
    prefix: "NEB 12 Social Studies Ch11",
    lessonNe: [
      p(
        "{{किशोरावस्था|Adolescence}} ($10$–$19$ वर्ष, WHO) शारीरिक, मानसिक र संवेगात्मक परिवर्तनको महत्त्वपूर्ण चरण हो। यस उमेरमा परिवारको खुला संवाद, ज्येष्ठ नागरिकप्रति सम्मान र **संविधानको धारा ४८** बमोजिम **नागरिक कर्तव्य** पालनले जिम्मेवार वयस्क बनाउँछ।",
      ),
      table(
        ["संवैधानिक व्यवस्था (धारा ४८)", "नागरिकका ४ प्रमुख कर्तव्य", "किशोर/युवाको भूमिका"],
        [
          [
            "धारा ४८(क)",
            "राष्ट्रप्रति निष्ठावान् हुँदै नेपालको सार्वभौमसत्ता, भौगोलिक अखण्डता र स्वाधीनताको रक्षा गर्नु",
            "राष्ट्रिय एकता र सद्भाव प्रवर्द्धन",
          ],
          ["धारा ४८(ख)", "संविधान र कानुनको पालना गर्नु", "ट्राफिक नियम, साइबर र कर नियम पालना"],
          ["धारा ४८(ग)", "राज्यले चाहेका बखत अनिवार्य सेवा गर्नु", "विपद् उद्धार र राष्ट्रिय स्वयम्सेवामा तत्परता"],
          ["धारा ४८(घ)", "सार्वजनिक सम्पत्तिको सुरक्षा र संरक्षण गर्नु", "विद्यालय, पार्क, मन्दिर र वनजङ्गल जोगाउनु"],
        ],
        "नेपालको संविधान, धारा ४८: नागरिकका कर्तव्यहरू",
      ),
      quickCheck(
        "नेपालको संविधान २०७२ को कुन धाराले **सार्वजनिक सम्पत्तिको सुरक्षा, कानुनको पालना र राष्ट्रको रक्षा** लाई नागरिक कर्तव्यको रूपमा तोकेको छ ?",
        [
          { id: "a", text: "धारा ४८ (नागरिकका कर्तव्य)" },
          { id: "b", text: "धारा १० मात्र" },
          { id: "c", text: "अनुसूची १ मात्र" },
        ],
        "a",
        "मौलिक हकका धाराहरू ($16$–$47$) पछि **धारा ४८** ले चार स्पष्ट नागरिक कर्तव्य उल्लेख गरेको छ।",
        "हकसँगै आउने धारा ४८ को शीर्षक सम्झनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Adolescence|किशोरावस्था}} ($10$–$19$ years per WHO) brings rapid physical, cognitive, and emotional maturation. Healthy family dialogue, elder respect, safe peer choices, and fulfilling **Citizen Duties under Article 48** bridge youth into ethical adulthood.",
      ),
      table(
        ["Constitution Art. 48", "Four Statutory Duties of Every Citizen", "Youth Action Example"],
        [
          [
            "Clause (a)",
            "Safeguard Nepal's sovereignty, integrity & independence",
            "Promoting communal harmony & civic respect",
          ],
          [
            "Clause (b)",
            "Abide by the Constitution and law",
            "Following traffic laws, cyber ethics & age norms",
          ],
          [
            "Clause (c)",
            "Render compulsory service when required by the State",
            "Disaster volunteerism during floods/earthquakes",
          ],
          [
            "Clause (d)",
            "Protect and preserve public property",
            "Defending schools, heritage monuments & public parks",
          ],
        ],
        "Rights Balanced With Responsibilities (Article 48)",
      ),
      quickCheck(
        "Which Article of Nepal's Constitution establishes **protecting public property and obeying the law** as citizen duties?",
        [
          { id: "a", text: "Article 48" },
          { id: "b", text: "Article 17" },
          { id: "c", text: "Article 22" },
        ],
        "a",
        "Immediately following Fundamental Rights (Articles 16–47), **Article 48** enumerates the four Duties of Citizens.",
        "Rights end at Article 47; what follows in Article 48?",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "अधिकार र कर्तव्य एउटै सिक्काका दुई पाटा हुन्: अरूको अधिकारको सम्मान नै मेरो कर्तव्यको सुरुवात हो।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Rights and Duties are inseparable:** protecting schools, heritage, and parks ensures future students enjoy the same public rights.",
      ),
    ],
    exampleNe: [
      p("किशोरावस्थामा साथीभाइ र अभिभावकबिच बुझाइको दूरी (Generation Gap) बढ्न नदिन किशोरहरूले के गर्न सक्छन् ?"),
      step(1, "आफ्ना शैक्षिक योजना, चिन्ता र अनलाइन गतिविधिबारे अभिभावकसँग नियमित सकारात्मक संवाद गर्ने।"),
      step(2, "हजुरबुबा/हजुरआमाको जीवन अनुभव सुनेर सम्मान गर्दै डिजिटल सिप (स्मार्टफोन, बैंकिङ) उहाँहरूलाई सिकाउने।"),
    ],
    exampleEn: [
      p("Bridge the **generation gap** constructively at home during adolescence."),
      step(
        1,
        "Share career worries and digital routines openly with parents through respectful, calm dialogue.",
      ),
      step(
        2,
        "Exchange skills: learn life experience and family heritage from grandparents while helping them use digital banking safely.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 1,
      ne: [
        p(
          "नेपालको संविधानको धारा ४८ बमोजिम सार्वजनिक विद्यालय, ऐतिहासिक चौतारी, पार्क र यातायात बसहरूको रक्षा गर्नु प्रत्येक नागरिकको के हो ?",
        ),
      ],
      en: [
        p(
          "Under **Article 48(d)** of Nepal's Constitution, safeguarding public parks, heritage sites, and schools is every citizen's:",
        ),
      ],
      options: [
        opt(
          "a",
          "नागरिक कर्तव्य (Protection of Public Property)",
          "Constitutional duty to protect public property",
        ),
        opt("b", "ऐच्छिक मनोरञ्जन मात्र", "Optional hobby only"),
        opt("c", "विदेशी नियोगको मात्र काम", "Foreign embassy duty"),
        opt("d", "कर छल्ने अधिकार", "Right to evade tax"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "यो ऐच्छिक होइन संवैधानिक नागरिक कर्तव्य हो।",
            en: "Protecting public assets is a solemn civic duty, not an optional pastime.",
          },
          c: { ne: "प्रत्येक नेपाली नागरिकको दायित्व हो।", en: "It applies directly to every citizen of Nepal." },
          d: {
            ne: "सार्वजनिक सम्पत्ति संरक्षण कर सदुपयोगसँग जोडिएको कर्तव्य हो।",
            en: "There is no right to evade tax.",
          },
        }),
        explanation: {
          ne: [
            p("धारा ४८(घ) अनुसार **सार्वजनिक सम्पत्तिको सुरक्षा र संरक्षण गर्नु** प्रत्येक नागरिकको संवैधानिक कर्तव्य हो।"),
          ],
          en: [
            p(
              "Article 48(d) explicitly makes **preserving public property** a constitutional duty of every Nepalese citizen.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-soc-12-suchana-prabidhi-samaj",
    code: "c12-soc-12-t1",
    titleNe: "डिजिटल नेपाल, कृत्रिम बुद्धिमत्ता (AI) र डेटा गोपनीयता",
    titleEn: "Digital Nepal, AI Transformation, Privacy & Algorithmic Ethics",
    prefix: "NEB 12 Social Studies Ch12",
    lessonNe: [
      p(
        "{{डिजिटल रूपान्तरण|Digital Transformation}} (इ–बैंकिङ, QR भुक्तानी, टेलिमेडिसिन, **डिजिटल नेपाल फ्रेमवर्क**, क्लाउड र **कृत्रिम बुद्धिमत्ता / AI**) ले नेपाली समाजलाई तीव्र गतिमा जोडेको छ। साथमा **डेटा गोपनीयता (Privacy — धारा २८)**, **Deepfake/भ्रामक समाचार**, स्क्रिन लत र डिजिटल विभाजन (Digital Divide) न्यूनीकरण प्रमुख चुनौती हुन्।",
      ),
      table(
        ["अवसर (Digital Dividends)", "सामाजिक चुनौती", "सन्तुलित समाधान"],
        [
          [
            "नागरिक एप र इ–पेमेन्ट (QR)",
            "सहर–गाउँ डिजिटल खाडल (Digital Divide)",
            "सामुदायिक विद्यालयमा ब्रोडब्यान्ड र स्थानीय भाषा इ–सेवा",
          ],
          [
            "AI र अनलाइन शिक्षा/स्वास्थ्य",
            "Deepfake, भ्रम र रोजगार प्रतिस्थापन",
            "AI साक्षरता, तथ्य–जाँच र मानव सीप स्तरोन्नति",
          ],
          [
            "क्लाउड र डिजिटल अभिलेख",
            "डेटा चोरी र गोपनीयता भङ्ग (धारा २८)",
            "सहमतिमा आधारित डेटा संकलन, 2FA र कडा साइबर कानुन",
          ],
        ],
        "सूचना प्रविधि र आधुनिक नेपाली समाज: अवसर, जोखिम र नीति",
      ),
      quickCheck(
        "गाउँ र सहर वा धनी र गरिबबिच **इन्टरनेट तथा डिजिटल उपकरणको पहुँचमा देखिने असमानता** लाई के भनिन्छ ?",
        [
          { id: "a", text: "डिजिटल खाडल / विभाजन (Digital Divide)" },
          { id: "b", text: "डिजिटल बचत" },
          { id: "c", text: "फाइबर अभिसरण" },
        ],
        "a",
        "**Digital Divide** भन्नाले प्रविधिमा पहुँच र डिजिटल साक्षरताको असमानता हो, जसले शैक्षिक र आर्थिक अवसरमा खाडल पार्दछ।",
        "पहुँचमा देखिने असमान खाडललाई अंग्रेजीमा के भनिन्छ ?",
      ),
    ],
    lessonEn: [
      p(
        "{{Digital Nepal|डिजिटल नेपाल}}—powered by QR retail payments, telemedicine, **Nagarik App**, cloud learning, and **Artificial Intelligence (AI)**—expands service reach across hills and Terai. Sustaining trust requires **Data Privacy (Constitution Art. 28)**, countering **Deepfakes**, preventing screen addiction, and closing the **Digital Divide**.",
      ),
      table(
        ["Digital Opportunity", "Social Risk", "Ethical Policy Response"],
        [
          [
            "e-Governance & FinTech",
            "Rural–urban Digital Divide",
            "Public broadband & Nepali-language interfaces",
          ],
          [
            "Generative AI & EdTech",
            "Deepfakes & academic dishonesty",
            "Human verification, critical media literacy & upskilling",
          ],
          [
            "Digital Citizen Records",
            "Surveillance & data leaks (Art. 28)",
            "Consent-first privacy laws, encryption & 2FA",
          ],
        ],
        "Balancing Digital Innovation & Social Ethics",
      ),
      quickCheck(
        "What term describes the **gap in internet connectivity, devices, and digital skills** between urban centers and remote households?",
        [
          { id: "a", text: "The Digital Divide" },
          { id: "b", text: "Cyber Synergy" },
          { id: "c", text: "Net Neutrality" },
        ],
        "a",
        "Closing the **Digital Divide** ensures remote students share equal access to online courses and economic services.",
        "Focus on unequal access to ICT infrastructure and skills.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "AI उपयोग सिद्धान्त: AI लाई **सिकाइ सहयोगी (Co-pilot)** बनाउनुहोस्—उत्तर अन्धाधुन्ध कपी गर्ने होइन, अवधारणा बुझ्न र तथ्य प्रमाणित गर्न प्रयोग गर्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Use AI ethically:** verify every factual claim against primary textbooks, protect personal ID/medical records from public prompts, and never pass AI output off as unaided personal research.",
      ),
    ],
    exampleNe: [
      p(
        "सामाजिक सञ्जालमा कसैको अनुहार र आवाज नक्कल गरिएको शङ्कास्पद भिडियो (Deepfake) फैलियो। सचेत नागरिकको दायित्व के हो ?",
      ),
      step(1, "आँखाको झिम्काइ, ओठ–आवाज तालमेल र आधिकारिक समाचार एजेन्सीबाट **तथ्य प्रमाणित** नगरी शेयर नगर्ने।"),
      step(
        2,
        "**गोपनीयताको हक (धारा २८)** र विद्युतीय कारोबार ऐनअन्तर्गत अनलाइन पीडितको सम्मान रक्षा गर्दै प्लेटफर्ममा रिपोर्ट गर्ने।",
      ),
    ],
    exampleEn: [
      p(
        "A manipulated AI voice/video clip (**Deepfake**) accuses a local official falsely before exams. How should citizens respond?",
      ),
      step(
        1,
        "Verify with independent national media and inspect lip-sync/lighting artifacts before forwarding.",
      ),
      step(
        2,
        "Report manipulated media rather than amplifying defamation, upholding **Article 28 Privacy & Digital Ethics**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "नेपालको संविधानको **धारा २८** ले प्रत्येक नागरिकको जीउ, आवास, सम्पत्ति, लिखत, तथ्याङ्क र पत्राचारको अनधिकृत पहुँचविरुद्ध कुन मौलिक हक सुनिश्चित गरेको छ ?",
        ),
      ],
      en: [
        p(
          "**Article 28** of Nepal's Constitution guarantees which fundamental right protecting personal data, records, and correspondence?",
        ),
      ],
      options: [
        opt("a", "आवास तथा रोजगारको हक मात्र", "Right to shelter only"),
        opt("b", "निःशुल्क वाइफाइको हक", "Right to free Wi-Fi"),
        opt("c", "असीमित निगरानीको अधिकार", "Right to mass surveillance"),
        opt("d", "गोपनीयताको हक (Right to Privacy)", "Right to Privacy"),
      ],
      answer: {
        type: "mcq",
        correct: "d",
        whyWrong: whyWrong({
          a: {
            ne: "आवास र रोजगारी धारा ३७ र ३३ मा छन्; धारा २८ गोपनीयताको हक हो।",
            en: "Housing and employment sit in Articles 37 and 33.",
          },
          b: {
            ne: "निःशुल्क वाइफाइ संवैधानिक मौलिक हक होइन।",
            en: "Free Wi-Fi is not a constitutional fundamental right.",
          },
          c: {
            ne: "संविधानले मनपरी निगरानी रोक्छ, गोपनीयता रक्षा गर्छ।",
            en: "Article 28 restricts unauthorized intrusion rather than granting surveillance.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**धारा २८ (गोपनीयताको हक)** ले डिजिटल तथ्याङ्क, इमेल, बायोमेट्रिक र व्यक्तिगत अभिलेखलाई कानुनबमोजिम बाहेक अनतिक्रम्य राख्छ।",
            ),
          ],
          en: [
            p(
              "**Article 28 (Right to Privacy)** protects digital records, correspondence, and personal data as inviolable except under law.",
            ),
          ],
        },
      },
    },
  },
];

/** Publishes all 12 NEB Class 12 Social Studies & Life Skills topics (idempotent across reruns). */
export async function seedNeb12SocialTopics(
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
    NEB12_SOCIAL_TOPICS,
    stats,
    existingTitles,
  );
}

import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  type DigitalTopicSpec,
  list,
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
 * SEE Grade 10 Optional Accountancy Complete Coverage — 10 topics filling
 * every remaining chapter from Office Management & VAT to CGAS/SuTRA.
 */
export const SEE_ACCOUNT_COMPLETE_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "acc-01-office-management",
    code: "acc-01-t1-office-procedures-tippani-darta-chalani",
    titleNe: "कार्यालय सञ्चालन, टिप्पणी, दर्ता (Darta) र चलानी (Chalani)",
    titleEn: "Office Procedures, Tippani Writing, Darta & Chalani Registers",
    prefix: "SEE Account 1: Office Procedures & Tippani",
    lessonNe: [
      p(
        "कार्यालयको प्रशासनिक र निर्णय प्रक्रिया पारदर्शी, व्यवस्थित र प्रमाणयोग्य बनाउन प्रचलित सरकारी तथा व्यावसायिक कार्यालय विधि प्रयोग गरिन्छ। यसका मुख्य आधारहरू **टिप्पणी (Tippani)**, **दर्ता (Darta)**, **चलानी (Chalani)** र **परिपत्र (Circular)** हुन्।",
      ),
      table(
        ["अभिलेख / कार्य", "मुख्य उद्देश्य र प्रयोग", "कसले / कहिले तयार गर्छ ?"],
        [
          [
            "दर्ता किताब (Entry Register)",
            "बाहिरबाट कार्यालयमा प्राप्त चिठीपत्रको क्रमबद्ध अभिलेख राख्ने",
            "दर्ता शाखा / चिठी पाउने बित्तिकै",
          ],
          [
            "चलानी किताब (Dispatch Register)",
            "कार्यालयबाट बाहिर पठाइने पत्रहरूको दर्ता र प्रमाण राख्ने",
            "चलानी शाखा / पत्र पठाउँदा",
          ],
          [
            "टिप्पणी (Tippani)",
            "नीतिगत वा प्रशासनिक निर्णयका लागि तल्लो तहबाट रायसहित माथिल्लो अधिकारीसमक्ष पेश गरिने लिखित प्रतिवेदन",
            "सम्बन्धित सहायक वा शाखा अधिकृतले निर्णयको लागि",
          ],
          [
            "प्रतिवेदन (Report)",
            "कुनै कार्य, अनुगमन वा घटनाको तथ्यगत विवरण र सुझाव प्रस्तुत गर्ने दस्तावेज",
            "जिम्मेवार व्यक्ति वा समितिले कार्य सम्पन्न भएपछि",
          ],
        ],
        "कार्यालय व्यवस्थापनका प्रमुख अभिलेखहरू",
      ),
    ],
    lessonEn: [
      p(
        "Systematic office management creates a verifiable paper trail for decisions and correspondence. In Nepalese government and corporate offices, four core instruments coordinate communication and accountability: **Darta (Entry Register)**, **Chalani (Dispatch Register)**, **Tippani (Decision Memo)**, and **Report (Pratibedan)**.",
      ),
      list([
        "**Darta (Registration / दर्ता):** Records incoming letters sequentially with date, sender name, subject, and forwarding department.",
        "**Chalani (Dispatch / चलानी):** Assigns a unique dispatch number and date to every outgoing letter for legal tracking.",
        "**Tippani (Official Memo / टिप्पणी):** Prepared upward from lower/concerned desk officers stating facts, rules/acts involved, and clear recommendation so the final authority can approve (**Sadar / सदर**).",
      ]),
    ],
    noteNe: [
      p(
        "टिप्पणी लेख्दा सर्वप्रथम विषय, पृष्ठभूमि/तथ्य, प्रचलित ऐन–नियमको व्यवस्था र अन्त्यमा **स्पष्ट राय वा सिफारिस** लेखी दस्तखत र मिति अनिवार्य राखिन्छ। दर्ता र चलानी प्रत्येक आर्थिक वर्षको **साउन १ गते** बाट क्रमसंख्या **१** बाट पुनः सुरु गरिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Remember the key directional difference: **Darta** handles *incoming* correspondence; **Chalani** handles *outgoing* correspondence; **Tippani** moves *upward* internally for decision approval.",
      ),
    ],
    exampleNe: [
      p(
        "कुनै विद्यालयले जिल्ला शिक्षा समन्वय इकाइमा छात्रवृत्ति सिफारिस पत्र पठाउँदा र त्यहाँको उत्तर आउँदा कुन–कुन किताबमा चढाइन्छ ?",
      ),
      step(1, "विद्यालयबाट सिफारिस पत्र बाहिर पठाउँदा **चलानी किताब (Chalani)** मा चलानी नं. दिई दर्ता गरिन्छ।"),
      step(2, "इकाइबाट स्वीकृति पत्र प्राप्त हुँदा **दर्ता किताब (Darta)** मा दर्ता नं. र मिति लेखी अभिलेख राखिन्छ।"),
    ],
    exampleEn: [
      p(
        "Why does a Tippani cite specific rules or budget heads before asking the chief officer for approval?",
      ),
      step(
        1,
        "Because government and institutional decisions must be lawful and auditable — citing the Act/Rule empowers the approving authority to sign **Approved (Sadar)** immediately.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "मातहत कर्मचारीले प्रचलित नियम र राय उल्लेख गरी निर्णयका लागि माथिल्लो अधिकारीसमक्ष पेश गर्ने लिखित प्रस्तावलाई के भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "Which written document is submitted upward by a subordinate officer stating facts, relevant rules, and recommendations for a formal decision?",
        ),
      ],
      options: [
        opt("a", "दर्ता किताब (Darta)", "Darta Register"),
        opt("b", "चलानी किताब (Chalani)", "Chalani Register"),
        opt("c", "टिप्पणी (Tippani)", "Tippani (Memo)"),
        opt("d", "भौचर (Voucher)", "Voucher"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "दर्ता बाहिरबाट आएका पत्र चढाउने अभिलेख हो।", en: "Darta records incoming mail." },
          b: { ne: "चलानी बाहिर पठाउने पत्रको अभिलेख हो।", en: "Chalani records outgoing mail." },
          d: { ne: "भौचर आर्थिक कारोबारको प्रमाण हो।", en: "Voucher supports financial transactions." },
        }),
        explanation: {
          ne: [
            p(
              "**टिप्पणी (Tippani)** निर्णयको लागि तथ्य, नियम र रायसहित माथिल्लो अधिकारीसमक्ष पेश गरिने आधिकारिक लिखत हो।",
            ),
          ],
          en: [
            p(
              "A **Tippani** presents facts, legal provisions, and recommendations to a higher authority for formal decision-making.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "acc-02-filing-indexing",
    code: "acc-02-t1-filing-systems-indexing-methods",
    titleNe: "फाइलिङ प्रणाली (Filing) र अनुक्रमणिका (Indexing) विधिहरू",
    titleEn: "Modern Filing Systems & Indexing Methods",
    prefix: "SEE Account 2: Filing & Indexing",
    lessonNe: [
      p(
        "कार्यालयका महत्त्वपूर्ण कागजात, पत्र र प्रमाणहरू सुरक्षित राख्न तथा भविष्यमा तुरुन्तै फेला पार्न क्रमबद्ध मिलाएर राख्ने विधिलाई **फाइलिङ (Filing)** भनिन्छ। फाइल कुन दराज वा स्थानमा छ भनी छिटो पत्ता लगाउने सूचक नै **अनुक्रमणिका (Indexing)** हो।",
      ),
      table(
        ["फाइलिङ वर्गीकरण", "आधार", "नेपालमा प्रयोग / उपयुक्तता"],
        [
          [
            "वर्णानुक्रम (Alphabetical)",
            "नाम वा संस्थाको पहिलो अक्षर (A–Z / क–ज्ञ)",
            "व्यक्ति, ग्राहक वा विद्यालय विद्यार्थी फाइल",
          ],
          [
            "संख्यात्मक (Numerical)",
            "हरेक फाइललाई क्रमिक संख्या (101, 102...)",
            "बैंक खाता, नागरिकता, करदाता PAN फाइल",
          ],
          [
            "भौगोलिक (Geographical)",
            "प्रदेश, जिल्ला, पालिका अनुसार",
            "राष्ट्रिय वाणिज्य, बिक्री शाखा र सरकारी निकाय",
          ],
          [
            "विषयगत (Subject-wise)",
            "कार्य वा विषयको शीर्षक अनुसार (बजेट, लेखा, खरिद)",
            "आन्तरिक प्रशासन र मन्त्रालय शाखा",
          ],
          [
            "तिथिमिति (Chronological)",
            "पहिले आएको पहिले वा पछिल्लो मिति अनुसार",
            "दैनिक बिल, रसिद र दर्ता/चलानी प्रतिलिपि",
          ],
        ],
        "फाइलिङ वर्गीकरणका ५ मुख्य आधारहरू",
      ),
    ],
    lessonEn: [
      p(
        "**Filing** is the systematic preservation of office documents so they remain safe and instantly retrievable. **Indexing** serves as a quick locator guide (like a book's table of contents) pointing directly to a file's folder number or cabinet.",
      ),
      list([
        "**Horizontal (Flat) Filing:** Papers placed flat one on top of another inside box/lever-arch files; ideal for chronological orders.",
        "**Vertical Filing:** Folders stand upright inside metal cabinets with visible title tabs; faster search and modern standard.",
        "**Types of Index:** Page Index, Card Index (most flexible — cards easily added/removed), Visible Strip Index, and Vowel Index.",
      ]),
    ],
    noteNe: [
      p(
        "संख्यात्मक फाइलिङ (Numerical Filing) प्रयोग गर्दा सधैँ **कार्ड इन्डेक्स (Card Index)** आवश्यक पर्छ, किनभने व्यक्तिको नामबाट सिधै फाइल नम्बर थाहा नहुने हुँदा पहिले अनुक्रमणिका कार्ड हेरेर मात्र फाइल नम्बर निकालिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "**Alphabetical & Subject filing** are self-indexing, whereas **Numerical filing** *requires* a separate alphabetical index card to map a person/company name to its numeric file code.",
      ),
    ],
    exampleNe: [
      p("नेपालका ७७ जिल्लाका शाखा कार्यालयका प्रतिवेदन राख्ने बहुराष्ट्रिय कम्पनीका लागि कुन फाइलिङ विधि सर्वोत्तम हुन्छ ?"),
      step(
        1,
        "प्रदेश र जिल्लाको नामअनुसार अलग–अलग फोल्डर बनाउन **भौगोलिक फाइलिङ (Geographical Filing)** सबैभन्दा उपयुक्त हुन्छ।",
      ),
    ],
    exampleEn: [
      p("Why is Card Indexing preferred over bound Page Indexing in large hospitals or banks?"),
      step(
        1,
        "Because new patient/account cards can be inserted in exact alphabetical order and closed records removed without rewriting the entire register.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नागरिकता नम्बर, बैंक खाता नम्बर वा कर्मचारी संकेत नम्बरको आधारमा कागजात मिलाएर राख्ने फाइलिङ कुन हो ?")],
      en: [
        p("Which filing classification arranges folders by Citizenship No., Account No., or Employee ID?"),
      ],
      options: [
        opt("a", "वर्णानुक्रम फाइलिङ", "Alphabetical Filing"),
        opt("b", "भौगोलिक फाइलिङ", "Geographical Filing"),
        opt("c", "संख्यात्मक फाइलिङ", "Numerical Filing"),
        opt("d", "तिथिमिति फाइलिङ", "Chronological Filing"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "वर्णानुक्रम अक्षरमा आधारित हुन्छ।", en: "Alphabetical sorts by letters." },
          b: { ne: "भौगोलिक स्थान/जिल्लामा आधारित हुन्छ।", en: "Geographical groups by region." },
          d: { ne: "तिथिमिति मितिको क्रममा आधारित हुन्छ।", en: "Chronological sorts by date." },
        }),
        explanation: {
          ne: [p("अंक वा संकेत नम्बर दिएर फाइल व्यवस्थित गर्ने प्रणाली **संख्यात्मक फाइलिङ (Numerical Filing)** हो।")],
          en: [
            p(
              "**Numerical Filing** assigns unique serial numbers to files, typically paired with an alphabetical card index.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "acc-03-bank-insurance",
    code: "acc-03-t1-banking-cheques-insurance-principles",
    titleNe: "बैङ्किङ, चेकका प्रकार र बीमाका आधारभूत सिद्धान्त",
    titleEn: "Banking, Types of Cheques & Fundamental Principles of Insurance",
    prefix: "SEE Account 3: Banking & Insurance",
    lessonNe: [
      p(
        "**नेपाल राष्ट्र बैङ्क (NRB)** नेपालको केन्द्रीय बैङ्क हो जसले नोट निष्कासन, मौद्रिक नीति र वाणिज्य ('क'), विकास ('ख'), वित्त ('ग') तथा लघुवित्त ('घ') संस्थाको नियमन गर्छ। **चेक (Cheque)** बैङ्कलाई निश्चित रकम भुक्तानी गर्न खातावालाले दिएको लिखित आदेश हो।",
      ),
      table(
        ["चेकको प्रकार", "विशेषता र सुरक्षा", "भुक्तानी कसरी हुन्छ ?"],
        [
          [
            "वाहक चेक (Bearer Cheque)",
            "हस्तान्तरण सहज तर हराएमा जोखिम उच्च",
            "काउन्टरमा चेक लिएर जाने जोकोहीलाई नगद",
          ],
          [
            "आदेशित चेक (Order Cheque)",
            "नाम तोकिएको व्यक्ति वा उसको आदेशअनुसार",
            "पहिचान प्रमाणित गरेर मात्र नगद भुक्तानी",
          ],
          [
            "रेखांकित चेक (Crossed Cheque)",
            "बायाँ माथि कुनामा दुई समानान्तर रेखा (`//` वा `& Co.`)",
            "नगद हातमा नदिई सिधै **बैंक खातामा जम्मा** — सर्वाधिक सुरक्षित",
          ],
        ],
        "प्रचलित तीन प्रकारका चेकहरू",
      ),
      list([
        "**बीमाका आधारभूत सिद्धान्त (Insurance Principles):** (१) परम सद्विश्वास (Utmost Good Faith), (२) बीमायोग्य हित (Insurable Interest), (३) क्षतिपूर्ति (Indemnity — जीवन बीमा बाहेक), (४) स्थानग्रहण (Subrogation), (५) योगदान (Contribution), (६) निकटतम कारण (Proximate Cause)।",
      ]),
    ],
    lessonEn: [
      p(
        "Nepal's four-tier banking architecture (**Class A Commercial, B Development, C Finance, D Microfinance**) operates under **Nepal Rastra Bank (NRB)**. Modern digital instruments include **IPS/ConnectIPS, RTGS, QR Pay, Debit/Credit Cards, and LC (Letter of Credit)** for international trade.",
      ),
      list([
        "**Cheque Dishonour:** Occurs due to insufficient balance, signature mismatch, post-dated/stale cheque (valid for 6 months in Nepal), or alterations without signature.",
        "**Life vs Non-Life Insurance:** Life insurance pays the full assured sum + bonus (NOT a contract of indemnity); Fire & Marine insurance compensate actual verified loss only.",
      ]),
    ],
    noteNe: [
      p(
        "**क्षतिपूर्तिको सिद्धान्त (Principle of Indemnity)** केवल निर्जीवन बीमा (अग्नि, सामुद्रिक, सवारी) मा लागु हुन्छ — जीवनको मूल्य रुपैयाँमा मापन नहुने हुँदा **जीवन बीमामा क्षतिपूर्ति सिद्धान्त लागु हुँदैन**।",
      ),
    ],
    noteEn: [
      p(
        "Exam favourite: A **Crossed Cheque** (two parallel transverse lines at the top-left corner) cannot be encashed over the counter; it MUST be credited into a bank account.",
      ),
    ],
    exampleNe: [
      p(
        "रु. १०,००,००० को घरको रु. ८,००,००० को अग्नि बीमा गरियो र आगलागीबाट रु. ५,००,००० को क्षति भयो भने बीमकले कति रकम तिर्छ ?",
      ),
      step(
        1,
        "क्षतिपूर्ति सिद्धान्तअनुसार वास्तविक क्षति वा बिमाङ्कमध्ये **कम्ती रकम** दिइन्छ; यहाँ वास्तविक क्षति **रु. ५,००,०००** भुक्तानी हुन्छ (नाफा कमाउन पाइँदैन)।",
      ),
    ],
    exampleEn: [
      p("Why can a crossed cheque be traced immediately if misappropriated?"),
      step(
        1,
        "Because funds clear strictly through an identifiable payee bank account rather than anonymous cash withdrawal.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("देहायमध्ये कुन बीमामा 'क्षतिपूर्तिको सिद्धान्त (Principle of Indemnity)' लागु हुँदैन ?")],
      en: [p("To which type of insurance does the **Principle of Indemnity** NOT apply?")],
      options: [
        opt("a", "अग्नि बीमा (Fire Insurance)", "Fire Insurance"),
        opt("b", "सामुद्रिक बीमा (Marine Insurance)", "Marine Insurance"),
        opt("c", "सवारी साधन बीमा (Motor Insurance)", "Motor Insurance"),
        opt("d", "जीवन बीमा (Life Insurance)", "Life Insurance"),
      ],
      answer: {
        type: "mcq",
        correct: "d",
        whyWrong: whyWrong({
          a: {
            ne: "अग्नि बीमामा वास्तविक क्षतिको मात्र भुक्तानी हुन्छ।",
            en: "Fire insurance reimburses actual loss.",
          },
          b: { ne: "सामुद्रिक बीमामा पनि क्षतिपूर्ति लागु हुन्छ।", en: "Marine insurance is an indemnity contract." },
          c: {
            ne: "सवारी बीमामा पनि वास्तविक मर्मत/क्षतिपूर्ति दिइन्छ।",
            en: "Motor insurance indemnifies actual loss.",
          },
        }),
        explanation: {
          ne: [p("मानव जीवनको क्षति पैसामा नाप्न नसकिने हुनाले **जीवन बीमा** मा क्षतिपूर्तिको सिद्धान्त लागु हुँदैन।")],
          en: [
            p(
              "Human life cannot be valued financially, so **Life Insurance** pays the full assured sum regardless of monetary loss calculation.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "acc-04-tax",
    code: "acc-04-t1-vat-income-tax-pan-nepal",
    titleNe: "प्रत्यक्ष र अप्रत्यक्ष कर, मूल्य अभिवृद्धि कर (VAT १३%) र PAN",
    titleEn: "Direct vs Indirect Tax, 13% VAT Calculation & PAN in Nepal",
    prefix: "SEE Account 4: Taxation & VAT Nepal",
    lessonNe: [
      p(
        "सरकारले कानुनबमोजिम नागरिक तथा व्यवसायबाट सार्वजनिक खर्च पूरा गर्न असुल्ने अनिवार्य योगदान नै **कर (Tax)** हो। कर मुख्यतया **प्रत्यक्ष कर (Direct Tax — आयकर, घरजग्गा कर)** र **अप्रत्यक्ष कर (Indirect Tax — VAT, भन्सार, अन्तःशुल्क)** गरी दुई प्रकारका हुन्छन्।",
      ),
      table(
        ["करका शीर्षक", "भार कसले बोक्छ ?", "नेपालमा उदाहरण र दर"],
        [
          [
            "प्रत्यक्ष कर (Direct Tax)",
            "करदाताले नै प्रत्यक्ष तिर्छ (भार सार्न मिल्दैन)",
            "व्यक्तिगत/संस्थागत आयकर, पारिश्रमिक कर",
          ],
          [
            "अप्रत्यक्ष कर (Indirect Tax)",
            "व्यापारीले असुली अन्तिम उपभोक्तामा भार सर्छ",
            "मूल्य अभिवृद्धि कर (**VAT १३%**), अन्तःशुल्क (Excise), भन्सार",
          ],
          [
            "PAN (स्थायी लेखा नम्बर)",
            "आन्तरिक राजस्व विभाग (IRD) ले दिने ९-अंकीय पहिचान",
            "व्यक्तिगत तथा व्यावसायिक कर पारदर्शिताको आधार",
          ],
        ],
        "नेपालको कर प्रणालीका मुख्य पक्षहरू",
      ),
    ],
    lessonEn: [
      p(
        "Under Nepal's VAT Act, businesses registered under **VAT** collect **13% Value Added Tax** on taxable sales (**Output VAT**) and deduct tax already paid on purchases (**Input VAT**), remitting only the net **VAT Payable = Output VAT − Input VAT** to the **Inland Revenue Department (IRD)**.",
      ),
      list([
        "**Direct Tax:** Burden stays on the earner (**Income Tax, Corporate Tax**); progressive in nature.",
        "**Indirect Tax:** Burden passes to final consumer (**13% VAT, Customs Duty, Excise Duty**); embedded in retail prices.",
        "**PAN (Permanent Account Number):** Mandatory 9-digit tax ID in Nepal before opening institutional bank accounts, getting salaries, or issuing tax invoices.",
      ]),
    ],
    noteNe: [
      p(
        "यदि वस्तुको मूल्य **VAT सहित (Inclusive)** रु. $11,300$ दिइएको छ भने मूल मूल्य निकाल्न $\\frac{11,300}{1.13} = \\text{रु. } 10,000$ र **VAT = रु. १,३००** हुन्छ — कहिल्यै $11,300 \\times 13\\%$ ननिकाल्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Critical numerical rule: From a **VAT-inclusive total**, divide by **$1.13$** first to recover the tax-exclusive price, then take **$13\\%$** (or subtract base price from total).",
      ),
    ],
    exampleNe: [
      p(
        "एक व्यापारीले रु. २०,००० (VAT बाहेक) मा सामान खरिद गरी रु. २५,००० (VAT बाहेक) मा बिक्री गर्‍यो भने सरकारलाई बुझाउनुपर्ने खुद VAT कति हुन्छ ?",
      ),
      step(1, "**Input VAT (खरिद कर):** $20,000 \\times 13\\% = \\text{रु. } 2,600$।"),
      step(2, "**Output VAT (बिक्री कर):** $25,000 \\times 13\\% = \\text{रु. } 3,250$।"),
      step(
        3,
        "**Net VAT Payable:** $3,250 - 2,600 = \\text{रु. } 650$ (वा मूल्य अभिवृद्धि रु. $5,000$ को $13\\% = \\text{रु. } 650$)।",
      ),
    ],
    exampleEn: [
      p("A laptop invoice including 13% VAT totals NPR 90,400. Find the VAT amount included."),
      step(1, "Price before VAT $= \\frac{90,400}{1.13} = \\text{NPR } 80,000$."),
      step(2, "Included 13% VAT $= 90,400 - 80,000 = \\text{NPR } 10,400$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "नेपालमा १३% मूल्य अभिवृद्धि कर (VAT) सहित कुनै मोबाइलको बिल रु. २२,६०० उठेको छ भने त्यसमा समावेश **VAT रकम** कति रुपैयाँ छ ?",
        ),
      ],
      en: [
        p(
          "A mobile phone bill inclusive of 13% VAT in Nepal amounts to NPR 22,600. Calculate the **VAT amount** in NPR.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 2600,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "मूल मूल्य $= \\frac{22,600}{1.13} = 20,000$, तसर्थ **VAT $= 22,600 - 20,000 = \\text{रु. } 2,600$**।",
            ),
          ],
          en: [
            p(
              "Pre-VAT base price $= 22,600 / 1.13 = 20,000$, so **VAT $= 22,600 - 20,000 = \\text{NPR } 2,600$**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "acc-10-revenue-accounting",
    code: "acc-10-t1-govt-revenue-accounting-agf-forms",
    titleNe: "सरकारी राजस्व लेखाप्रणाली (Revenue Accounting) र म.ले.प. फारामहरू",
    titleEn: "Government Revenue Accounting & AGF Revenue Forms in Nepal",
    prefix: "SEE Account 10: Govt Revenue Accounting",
    lessonNe: [
      p(
        "सरकारले कर (आयकर, VAT, भन्सार) तथा गैर-कर स्रोत (शुल्क, दस्तुर, दण्ड-जरिवाना, रोयल्टी) बाट प्राप्त गर्ने सबै आम्दानीलाई **राजस्व (Revenue)** भनिन्छ। प्राप्त राजस्व तुरुन्तै **संचित कोष (Consolidated Fund)** मा दाखिला गरी तोकिएका म.ले.प. फाराममा अभिलेख राखिन्छ।",
      ),
      table(
        ["नयाँ म.ले.प. फाराम (प्रचलित)", "साविक फाराम नं.", "प्रमुख प्रयोग र विवरण"],
        [
          ["म.ले.प. फा. नं. १०१", "साविक ११", "नगद रसिद (Cash Receipt) — राजस्व बुझिलिएको प्रमाण"],
          ["म.ले.प. फा. नं. १०५", "साविक ५", "दैनिक राजस्व अभिलेख / बैंक दाखिला किताब"],
          ["म.ले.प. फा. नं. १०८", "साविक ९", "राजस्व खाता (Revenue Ledger) — शीर्षकगत आम्दानी"],
          ["म.ले.प. फा. नं. १११", "साविक १५", "राजस्वको मासिक प्रतिवेदन (Monthly Statement)"],
        ],
        "सरकारी राजस्व लेखाका प्रमुख म.ले.प. (AGF) फारामहरू",
      ),
    ],
    lessonEn: [
      p(
        "In Nepal's **New Accounting System (NAS)**, government revenues fall into **Tax Revenue** (VAT, Customs, Income Tax) and **Non-Tax Revenue** (passport fees, fines, license renewals, royalties). Offices MUST deposit collected cash daily or by the next banking day into the designated **Government Consolidated Fund (Sanchit Kosh)** account at Nepal Rastra Bank / authorized commercial banks.",
      ),
      list([
        "**Accounting Basis:** Government revenue is strictly accounted on a **Cash Basis** when actually received.",
        "**Receipt Voucher (AGF 101):** Three copies issued — Original to payer, Second for bank/audit verification, Counterfoil retained by office.",
      ]),
    ],
    noteNe: [
      p(
        "सरकारी कार्यालयमा प्राप्त भएको राजस्वबाट **सिधै कार्यालयको खर्च कटाउन पाइँदैन** — सम्पूर्ण राजस्व संचित कोषमा जम्मा हुनुपर्छ र खर्च निकासा बजेट शीर्षकबाट अलगै गरिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Key rule: Revenue collected by a government office can **NEVER** be directly spent on office expenses; 100% must go into the **Consolidated Fund**.",
      ),
    ],
    exampleNe: [
      p(
        "मालपोत कार्यालयले दिनभरिमा रजिस्ट्रेसन शुल्क रु. ८५,००० संकलन गरी राष्ट्र बैंकमा दाखिला गर्दा कुन लेखाप्रणाली र शीर्षक प्रयोग गर्छ ?",
      ),
      step(
        1,
        "करदातालाई नगद रसिद (म.ले.प. फा. नं. १०१) दिई संकलित रकम **संचित कोष / बैंक खातामा डेबिट** र **राजस्व शीर्षकमा क्रेडिट** गरी दैनिक राजस्व अभिलेखमा चढाइन्छ।",
      ),
    ],
    exampleEn: [
      p("Classify Nepal's Passport Renewal Fee and Income Tax into Tax vs Non-Tax revenue."),
      step(1, "**Income Tax** = Tax Revenue; **Passport Fee** = Non-Tax Revenue (Administrative Fee)."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("सरकारी कार्यालयहरूले संकलन गरेको सम्पूर्ण राजस्व कुन मुख्य कोषमा अनिवार्य जम्मा गर्नुपर्दछ ?")],
      en: [
        p("Into which central public fund must Nepalese government offices deposit all collected revenue?"),
      ],
      options: [
        opt("a", "धरौटी कोष (Deposit Fund)", "Deposit Fund"),
        opt("b", "संचित कोष (Consolidated Fund)", "Consolidated Fund (Sanchit Kosh)"),
        opt("c", "कर्मचारी कल्याण कोष", "Staff Welfare Fund"),
        opt("d", "विविध आय कोष", "Miscellaneous Petty Cash"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "धरौटी फिर्ता गर्नुपर्ने अस्थायी जमानत रकम हो।",
            en: "Deposit fund holds refundable security amounts.",
          },
          c: { ne: "कल्याण कोष आन्तरिक कर्मचारी सुविधा कोष हो।", en: "Welfare fund serves employee benefits." },
          d: {
            ne: "सरकारी कार्यालयले राजस्वलाई निजी पेटी क्यासमा राख्न पाउँदैन।",
            en: "Revenues cannot sit in petty cash.",
          },
        }),
        explanation: {
          ne: [
            p(
              "नेपालको संविधान र आर्थिक कार्यविधिअनुसार सम्पूर्ण सरकारी राजस्व **संचित कोष (Consolidated Fund)** मा दाखिला गरिन्छ।",
            ),
          ],
          en: [
            p(
              "Under Nepal's constitutional financial procedures, all public revenues must be credited to the **Consolidated Fund**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "acc-12-store-accounting",
    code: "acc-12-t1-store-ledger-bin-card-agf",
    titleNe: "जिन्सी लेखाप्रणाली (Store Accounting): खर्च भएर जाने र नजाने सामान",
    titleEn: "Government Store Accounting: Expendable vs Non-Expendable Ledger",
    prefix: "SEE Account 12: Store Accounting",
    lessonNe: [
      p(
        "सरकारी कार्यालयमा खरिद वा प्राप्त गरिएका भौतिक सामग्रीहरूको आम्दानी, खर्च (निकासा) र मौज्दातको शुद्ध विवरण राख्ने विधिलाई **जिन्सी लेखाप्रणाली (Store Accounting)** भनिन्छ। सामग्रीलाई प्रकृतिअनुसार दुई समूहमा बाँडिन्छ:",
      ),
      table(
        ["वर्गीकरण", "परिभाषा र अवधि", "उदाहरण र म.ले.प. जिन्सी खाता"],
        [
          [
            "खर्च भएर जाने (Expendable)",
            "एक पटक वा छोटो अवधिमै उपभोग भई सकिने (सामान्यतः १ वर्षभित्र)",
            "कागज, कलम, मसी, इन्धन, चक, औषधि (**म.ले.प. फा. नं. ४०७ / साविक ५२**)",
          ],
          [
            "खर्च भएर नजाने (Non-Expendable / टिकाउ)",
            "लामो समयसम्म पटक-पटक प्रयोग भइरहने पुँजीगत/टिकाउ सम्पत्ति",
            "फर्निचर, कम्प्युटर, सवारी साधन, प्रिन्टर (**म.ले.प. फा. नं. ४०८ / साविक ४७**)",
          ],
        ],
        "खर्च भएर जाने र नजाने जिन्सी मालसामानको वर्गीकरण",
      ),
      list([
        "**खरिद माग फाराम (Purchase Requisition — फा. नं. ४०१):** स्टोरमा सामान कम भएमा खरिदका लागि पेश गरिने फाराम।",
        "**खरिद आदेश (Purchase Order — फा. नं. ४०२):** आपूर्तिकर्तालाई सामान पठाउन दिइने लिखित आदेश।",
        "**दाखिला प्रतिवेदन (Store Entry Report — फा. नं. ४०३):** सामान प्राप्त भएपछि परिमाण र गुणस्तर जाँच गरी जिन्सी किताबमा चढाउने प्रमाण।",
        "**हस्तान्तरण फाराम (Handover — फा. नं. ४०६) र लिलाम/मिनाहा फाराम (फा. नं. ४१०):** मर्मत नहुने पुराना सामान लिलाम वा मिनाहा गर्ने।",
      ]),
    ],
    lessonEn: [
      p(
        "**Store Accounting** safeguards physical assets against theft, waste, and duplication. Nepal's Auditor General Forms separate items strictly into **Expendable Goods** (consumables depleted quickly: stationery, fuel, toner) and **Non-Expendable / Fixed Assets** (durable goods lasting >1 year: desks, laptops, vehicles).",
      ),
      list([
        "**Key Workflow Sequence:** Demand / Requisition Form → Purchase Order (PO) → Receiving & Inspection → Entry in Store Ledger (Expendable vs Non-Expendable) → Issue against Requisition → Annual Physical Verification (Jinsi Nirikshan).",
      ]),
    ],
    noteNe: [
      p(
        "खर्च भएर नजाने सामान कर्मचारीलाई प्रयोग गर्न दिए पनि संस्थाको स्वामित्व कायमै रहन्छ र **जिन्सी निरीक्षण (Physical Stock Verification)** वर्षमा कम्तीमा **एक पटक** अनिवार्य गर्नुपर्छ।",
      ),
    ],
    noteEn: [
      p(
        "Notice: Stationery (**A4 paper, markers**) is logged in the **Expendable Store Ledger** because its useful stock diminishes immediately on issue, whereas an **Office Printer** enters the **Non-Expendable Store Ledger**.",
      ),
    ],
    exampleNe: [
      p(
        "एउटा सामुदायिक विद्यालयले रु. ५०,००० को ४ ओटा कम्प्युटर र रु. ५,००० को २० रिम फोटोकपी पेपर किन्यो भने कुन–कुन जिन्सी खातामा चढाइन्छ ?",
      ),
      step(1, "**फोटोकपी पेपर (खर्च भएर जाने):** म.ले.प. खर्च भएर जाने जिन्सी खातामा चढाइन्छ र वितरण गर्दा घट्दै जान्छ।"),
      step(
        2,
        "**कम्प्युटर (खर्च भएर नजाने):** म.ले.प. खर्च भएर नजाने (स्थिर सम्पत्ति) जिन्सी खातामा दर्ता गरी ल्याब वा कर्मचारीको जिम्मामा लेखिन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "Why is a Store Entry Report (Dakhila Pratibedan) mandatory before releasing payment to a stationery supplier?",
      ),
      step(
        1,
        "Because payment requires proof that goods matching exact Purchase Order specifications and quantity physically entered the store.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("देहायमध्ये कुन सामग्री 'खर्च भएर नजाने (Non-Expendable)' जिन्सी खातामा दर्ता गरिन्छ ?")],
      en: [p("Which item belongs in a government office's **Non-Expendable** store ledger?")],
      options: [
        opt("a", "A4 प्रिन्टिङ कागज र मार्कर", "A4 printing paper and markers"),
        opt("b", "मोटरसाइकल इन्धन (पेट्रोल)", "Motorcycle fuel (petrol)"),
        opt("c", "स्टील दराज र कम्प्युटर", "Steel cabinet and computer"),
        opt("d", "चियापत्ती र चिनी", "Tea and sugar supplies"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "कागज र मार्कर प्रयोगसँगै सकिने (खर्च भएर जाने) हुन्।", en: "Stationery is consumed on use." },
          b: { ne: "इन्धन एकपटकमा खपत भई सकिन्छ।", en: "Fuel is expendable." },
          d: { ne: "चिया/चिनी उपभोग्य वस्तु हुन्।", en: "Consumables are expendable." },
        }),
        explanation: {
          ne: [p("**स्टील दराज र कम्प्युटर** टिकाउ सम्पत्ति भएकाले खर्च भएर नजाने जिन्सी खातामा अभिलेख राखिन्छ।")],
          en: [
            p(
              "A **steel cabinet and computer** remain usable over multiple years, so they belong in the Non-Expendable Store Ledger.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "acc-13-fund-retention",
    code: "acc-13-t1-dharauti-deposit-fund-accounting",
    titleNe: "धरौटी लेखाप्रणाली (Deposit / Dharauti Fund Accounting)",
    titleEn: "Deposit (Dharauti) Fund Accounting & Forfeiture Procedures",
    prefix: "SEE Account 13: Deposit / Dharauti Fund",
    lessonNe: [
      p(
        "ठेक्कापट्टा, अदालत, भन्सार वा बोलपत्र (Tender) प्रक्रियामा काम समयमै र सर्तअनुसार पूरा हुने विश्वास (जमानत) का लागि ठेकेदार वा व्यक्तिबाट कार्यालयले अस्थायी रूपमा राख्ने रकमलाई **धरौटी (Deposit / Dharauti)** भनिन्छ। यो सरकारको स्थायी आम्दानी होइन, काम पूरा भएपछि **फिर्ता (Refund)** गर्नुपर्छ।",
      ),
      list([
        "**धरौटी प्राप्त हुँदा (Receipt):** बैंक खाता Debit, सम्बन्धित व्यक्तिको धरौटी खाता Credit (म.ले.प. फा. नं. ५३ / धरौटी रसिद)।",
        "**धरौटी फिर्ता गर्दा (Refund):** ठेक्का वा कार्य सन्तोषजनक पूरा भएपछि धरौटी खाता Debit र बैंक खाता Credit गरी फिर्ता दिइन्छ।",
        "**धरौटी सदर स्याहा / जफत (Forfeiture):** ठेकेदारले सर्त उल्लंघन गरेमा वा दाबी गर्न म्याद नाघेमा सो धरौटी **राजस्व आम्दानी (संचित कोष)** मा सार्नुपर्छ (**सदर स्याहा**)।",
      ]),
    ],
    lessonEn: [
      p(
        "A **Deposit (Dharauti)** is temporary security money collected from contractors, bidders, or litigants as a performance/bid guarantee (**Performance Security / Retention Money**). Unlike tax revenue, Dharauti creates a **liability** for the office until refunded or legally forfeited.",
      ),
      table(
        ["Event", "Accounting Treatment", "Effect on Deposit Balance"],
        [
          [
            "Cash/Bank Deposit Received",
            "Dr. Bank (Dharauti) / Cr. Depositor Account",
            "Increases Liability",
          ],
          [
            "Successful Completion & Refund",
            "Dr. Depositor Account / Cr. Bank (Dharauti)",
            "Clears Liability to 0",
          ],
          [
            "Breach / Unclaimed Expiry (Sadar Syaha)",
            "Dr. Depositor Account / Cr. Revenue (Consolidated Fund)",
            "Converts to Govt Revenue",
          ],
        ],
        "Lifecycle of Government Deposit (Dharauti) Accounting",
      ),
    ],
    noteNe: [
      p(
        "बोलपत्र (Tender) धरौटी काम सम्पन्न भएको वा ठेक्का असफल भएको निश्चित दिनभित्र फिर्ता गर्नुपर्छ; बिना कारण रोक्नु वित्तीय अनुशासन विपरीत मानिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Never confuse **Dharauti (Deposit)** with **Revenue**: Deposit is refundable security; Revenue is non-refundable public income.",
      ),
    ],
    exampleNe: [
      p(
        "ठेकेदार श्री हरिले सडक निर्माणका लागि राखेको रु. २,००,००० धरौटीमध्ये काम बीचमै अलपत्र पारेका कारण रु. २,००,००० जफत (सदर स्याहा) गर्ने निर्णय भयो भने के गरिन्छ ?",
      ),
      step(1, "धरौटी कोषबाट उक्त रु. २,००,००० झिकी **सरकारी विविध राजस्व शीर्षकमा (संचित कोषमा)** जम्मा गरिन्छ।"),
    ],
    exampleEn: [
      p(
        "When a bidder loses a transparent tender competition legally, what happens to their Bid Security deposit?",
      ),
      step(
        1,
        "The office debits their Deposit Ledger and **refunds the full amount** via bank transfer/account-payee cheque.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("ठेक्काका सर्त पूरा नगर्दा जफत गरिएको धरौटी रकमलाई पछि कुन खातामा सार्नुपर्छ (सदर स्याहा) ?")],
      en: [p("Where is forfeited contractor deposit (Dharauti) legally transferred after **Sadar Syaha**?")],
      options: [
        opt("a", "पेटी क्यास कोषमा", "Petty Cash Fund"),
        opt("b", "राजस्व खाता (संचित कोष) मा", "Government Revenue (Consolidated Fund)"),
        opt("c", "ठेकेदारको अर्को पेश्की खातामा", "Contractor's Advance Ledger"),
        opt("d", "कार्यालय भैपरी खर्चमा", "Office Contingency Expense"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "पेटी क्यास सानो खर्च चलाउन मात्र हो।", en: "Petty cash is only for small expenses." },
          c: {
            ne: "जफत रकम ठेकेदारलाई फेरि फाइदा दिन मिल्दैन।",
            en: "Forfeited funds do not revert to the defaulting contractor.",
          },
          d: {
            ne: "कार्यालयले सिधै खर्च नगरी पहिले राजस्व दाखिला गर्नुपर्छ।",
            en: "Funds cannot bypass Consolidated Fund revenue accounting.",
          },
        }),
        explanation: {
          ne: [
            p(
              "सर्त उल्लंघन वा म्याद नाघेपछि सदर स्याहा गरिएको धरौटी रकम **सरकारी राजस्व खाता (संचित कोष)** मा आम्दानी बाँधिन्छ।",
            ),
          ],
          en: [
            p(
              "Forfeited Dharauti is transferred (**Sadar Syaha**) directly into **Government Revenue / Consolidated Fund**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "acc-14-audit",
    code: "acc-14-t1-internal-vs-final-audit-oag",
    titleNe: "आन्तरिक र अन्तिम लेखापरीक्षण (Internal vs Final Audit)",
    titleEn: "Auditing Fundamentals: Internal vs Final Audit & Auditor General",
    prefix: "SEE Account 14: Internal vs Final Audit",
    lessonNe: [
      p(
        "कुनै कार्यालय वा व्यवसायले तयार पारेका वित्तीय हिसाबकिताब, भौचर र प्रतिवेदन प्रचलित ऐन, नियम र लेखासिद्धान्तअनुरूप शुद्ध र वास्तविक छन् कि छैनन् भनी स्वतन्त्र रूपले गरिने जाँचपडताल नै **लेखापरीक्षण (Auditing)** हो।",
      ),
      table(
        ["तुलनाको आधार", "आन्तरिक लेखापरीक्षण (Internal Audit)", "अन्तिम लेखापरीक्षण (Final Audit)"],
        [
          [
            "गर्ने निकाय (नेपाल सरकार)",
            "कोष तथा लेखा नियन्त्रक कार्यालय (**को.ले.नि.का. / DTCO**)",
            "**महालेखा परीक्षकको कार्यालय (OAG)** — संवैधानिक अंग",
          ],
          ["समय र आवृत्ति", "आर्थिक वर्षभरि निरन्तर / त्रैमासिक रूपमा", "आर्थिक वर्ष समाप्त भएपछि वार्षिक रूपमा"],
          [
            "मुख्य उद्देश्य",
            "त्रुटि र अनियमितता सुरुमै सच्याउने र सुधार गर्ने",
            "वार्षिक हिसाबमा निष्पक्ष राय दिने र **बेरुजु (Irregularities)** औँल्याउने",
          ],
        ],
        "आन्तरिक र अन्तिम लेखापरीक्षणबीच प्रमुख भिन्नता",
      ),
    ],
    lessonEn: [
      p(
        "**Auditing** provides independent assurance that financial records are free from material misstatement, fraud, and legal non-compliance. In Nepal's public finance:",
      ),
      list([
        "**Internal Audit (आन्तरिक लेखापरीक्षण):** Conducted continuously/quarterly by **District Treasury Controller Office (DTCO / को.ले.नि.का.)** under FCGO to catch posting mistakes early before closing.",
        "**Final Audit (अन्तिम लेखापरीक्षण):** Conducted annually after year-end by the independent **Office of the Auditor General (OAG / महालेखा परीक्षक)**, reporting **Beruju (बेरुजु — irregularities)** to Parliament's Public Accounts Committee.",
      ]),
    ],
    noteNe: [
      p(
        "कानुन वा नियमविपरीत खर्च भएको, कागजात नपुगेको वा असुलउपर हुनुपर्ने भनी अन्तिम लेखापरीक्षणले औँल्याएको कैफियतलाई **बेरुजु (Beruju)** भनिन्छ। बेरुजु असुल गर्नुपर्ने, नियमित गर्नुपर्ने र पेश्की बेरुजु गरी ३ किसिमका हुन्छन्।",
      ),
    ],
    noteEn: [
      p(
        "Mnemonic: **Internal Audit** is by **FCGO/DTCO** (during the year, corrective); **Final Audit** is by **OAG** (after year-end, constitutional oversight).",
      ),
    ],
    exampleNe: [
      p(
        "यदि कुनै विद्यालयको खर्च भौचरमा प्रधानाध्यापकको स्वीकृति दस्तखत छुटेको छ भने आन्तरिक लेखापरीक्षक र अन्तिम लेखापरीक्षकको भूमिका के हुन्छ ?",
      ),
      step(1, "**आन्तरिक लेखापरीक्षक** ले आर्थिक वर्षभित्रै दस्तखत र कागजात पूरा गर्न सचेत गराई त्रुटि सच्याउन लगाउँछ।"),
      step(
        2,
        "वर्षान्तसम्म पनि नसच्याए **अन्तिम लेखापरीक्षक (महालेखा परीक्षक)** ले त्यसलाई **बेरुजु** को रूपमा प्रतिवेदनमा उल्लेख गर्छ।",
      ),
    ],
    exampleEn: [
      p("Distinguish between Regularization Beruju and Recoverable Beruju."),
      step(
        1,
        "**Regularization (नियमित गर्नुपर्ने):** Genuine public expense missing minor approval/paperwork; **Recoverable (असुल गर्नुपर्ने):** Overpayment or unauthorized expense that must be paid back in cash.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("नेपालमा संघ, प्रदेश र स्थानीय तहका सरकारी कार्यालयहरूको **अन्तिम लेखापरीक्षण (Final Audit)** कसले गर्दछ ?"),
      ],
      en: [
        p(
          "Which constitutional body conducts the **Final Audit** of Nepalese federal, provincial, and local government offices?",
        ),
      ],
      options: [
        opt("a", "नेपाल राष्ट्र बैङ्क (NRB)", "Nepal Rastra Bank"),
        opt("b", "महालेखा नियन्त्रक कार्यालय (FCGO)", "FCGO / DTCO"),
        opt("c", "महालेखा परीक्षकको कार्यालय (OAG)", "Office of the Auditor General (OAG)"),
        opt("d", "अर्थ मन्त्रालय (Ministry of Finance)", "Ministry of Finance"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "NRB केन्द्रीय मौद्रिक र बैंकिङ नियामक हो।", en: "NRB is the central bank." },
          b: {
            ne: "FCGO / कोलेनिकाले आन्तरिक लेखापरीक्षण र निकासा गर्छ।",
            en: "FCGO handles internal audit and treasury control.",
          },
          d: {
            ne: "अर्थ मन्त्रालयले बजेट निर्माण गर्छ, अन्तिम लेखापरीक्षण गर्दैन।",
            en: "Ministry of Finance prepares budgets.",
          },
        }),
        explanation: {
          ne: [
            p(
              "नेपालको संविधानबमोजिम सम्पूर्ण सरकारी निकायको स्वतन्त्र **अन्तिम लेखापरीक्षण** **महालेखा परीक्षक (Auditor General)** ले गर्दछ।",
            ),
          ],
          en: [
            p(
              "The constitutional **Office of the Auditor General (OAG)** performs the independent Final Audit across all public tiers in Nepal.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "acc-15-govt-agencies",
    code: "acc-15-t1-fcgo-oag-nrb-financial-oversight",
    titleNe: "नेपालका प्रमुख वित्तीय नियमनकारी निकायहरू (OAG, FCGO र को.ले.नि.का.)",
    titleEn: "Government Financial Oversight Agencies of Nepal (OAG, FCGO & DTCO)",
    prefix: "SEE Account 15: Financial Agencies Nepal",
    lessonNe: [
      p(
        "नेपालको सार्वजनिक वित्तीय प्रशासन, बजेट निकासा, आन्तरिक नियन्त्रण र लेखापरीक्षणलाई पारदर्शी राख्न तीन प्रमुख संवैधानिक तथा सरकारी निकायहरू समन्वयमा कार्य गर्छन्:",
      ),
      table(
        ["निकाय (नेपाली / अंग्रेजी)", "तह र मूल दायित्व", "मुख्य कार्यहरू"],
        [
          [
            "महालेखा परीक्षक (Office of the Auditor General — OAG)",
            "संवैधानिक निकाय (धारा २४०)",
            "अन्तिम लेखापरीक्षण, बेरुजु औँल्याउने र म.ले.प. फारामको ढाँचा स्वीकृत गर्ने",
          ],
          [
            "महालेखा नियन्त्रक कार्यालय (FCGO)",
            "अर्थ मन्त्रालय अन्तर्गत केन्द्रीय निकाय",
            "संचित कोष सञ्चालन, बजेट निकासा व्यवस्था र **आन्तरिक लेखापरीक्षण नीति/नियन्त्रण**",
          ],
          [
            "कोष तथा लेखा नियन्त्रक कार्यालय (DTCO / को.ले.नि.का.)",
            "जिल्ला स्तरीय FCGO एकाइ (७७ जिल्ला)",
            "जिल्लास्थित कार्यालयलाई एकल खाता कोष (**TSA**) बाट भुक्तानी निकासा र आन्तरिक लेखापरीक्षण",
          ],
        ],
        "नेपालको सरकारी लेखा तथा वित्तीय नियमनका ३ मुख्य निकाय",
      ),
    ],
    lessonEn: [
      p(
        "A common exam mix-up is confusing **OAG (महालेखा परीक्षक)** with **FCGO (महालेखा नियन्त्रक)** — understand their clear separation of powers (checks and balances):",
      ),
      list([
        "**OAG (Auditor General):** Constitutional external auditor accountable to Parliament; approves official **AGF (म.ले.प.) Accounting Forms** and conducts Final Audit.",
        "**FCGO (Financial Comptroller General Office):** Executive treasury arm under Ministry of Finance; manages the **Treasury Single Account (TSA)**, nationwide internal audit via 77 **DTCOs**, and consolidated government accounts.",
        "**Parliamentary Public Accounts Committee (सार्वजनिक लेखा समिति):** Reviews OAG's annual audit report and holds officials accountable for Beruju settlement.",
      ]),
    ],
    noteNe: [
      p(
        "सरकारी लेखाका नयाँ म.ले.प. फारामहरूको ढाँचा **महालेखा परीक्षक (OAG)** को स्वीकृतिमा लागु हुन्छ भने देशभरको **एकल खाता कोष (TSA)** सञ्चालन **महालेखा नियन्त्रक (FCGO)** ले गर्दछ।",
      ),
    ],
    noteEn: [
      p(
        "Quick memory tip: **C**omptroller (**FCGO**) = **C**ash/Treasury Control & Internal Audit; **A**uditor (**OAG**) = External Final **A**udit & AGF Form approval.",
      ),
    ],
    exampleNe: [
      p(
        "कुनै जिल्ला अस्पतालको तलब र विकास बजेट खर्च निकासा एकल खाता कोष (TSA) बाट पठाउने तथा त्रैमासिक आन्तरिक लेखापरीक्षण गर्ने निकाय कुन हो ?",
      ),
      step(1, "सही निकाय सम्बन्धित जिल्लाको **कोष तथा लेखा नियन्त्रक कार्यालय (DTCO / को.ले.नि.का.)** हो।"),
    ],
    exampleEn: [
      p(
        "Who prepares the Consolidated Annual Financial Statement of the Government of Nepal before submitting it to OAG?",
      ),
      step(
        1,
        "**FCGO (Financial Comptroller General Office)** consolidates receipts and expenditures across all ministries and submits them for Final Audit.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "नेपाल सरकारको संचित कोषको सञ्चालन, आन्तरिक लेखापरीक्षण र एकल खाता कोष (TSA) व्यवस्थापन गर्ने केन्द्रीय निकाय कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which central office operates Nepal's Consolidated Fund, manages the **Treasury Single Account (TSA)**, and oversees internal audit?",
        ),
      ],
      options: [
        opt("a", "महालेखा नियन्त्रक कार्यालय (FCGO)", "Financial Comptroller General Office (FCGO)"),
        opt("b", "राष्ट्रिय योजना आयोग (NPC)", "National Planning Commission"),
        opt("c", "लोक सेवा आयोग (PSC)", "Public Service Commission"),
        opt("d", "नेपाल धितोपत्र बोर्ड (SEBON)", "SEBON"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "योजना आयोगले आवधिक विकास योजना तर्जुमा गर्छ।",
            en: "NPC formulates national development plans.",
          },
          c: { ne: "लोक सेवा आयोगले निजामती कर्मचारी छनोट गर्छ।", en: "PSC recruits civil servants." },
          d: { ne: "SEBON पुँजी बजार (सेयर) नियामक हो।", en: "SEBON regulates securities markets." },
        }),
        explanation: {
          ne: [
            p("**महालेखा नियन्त्रक कार्यालय (FCGO)** ले संचित कोष सञ्चालन, TSA र आन्तरिक लेखापरीक्षण व्यवस्थापन गर्छ।"),
          ],
          en: [
            p(
              "**FCGO** manages Nepal's Treasury Single Account (TSA), Consolidated Fund cash flows, and internal audit system.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "acc-16-it-accounting",
    code: "acc-16-t1-computerized-accounting-cgass-sutra",
    titleNe: "कम्प्युटरमा आधारित लेखाप्रणाली, Tally, CGAS र स्थानीय तहको SuTRA",
    titleEn: "Computerized Accounting Systems in Nepal: CGAS, SuTRA, LMBIS & Tally",
    prefix: "SEE Account 16: IT Accounting, CGAS & SuTRA",
    lessonNe: [
      p(
        "सूचना प्रविधिको प्रयोग गरी छिटो, त्रुटिरहित र वास्तविक समयमा (Real-time) आर्थिक अभिलेख राख्ने प्रणाली नै **कम्प्युटरमा आधारित लेखाप्रणाली (Computerized Accounting System)** हो। नेपालमा निजी व्यवसायदेखि संघीय/स्थानीय सरकारसम्म विशेष सफ्टवेयर लागु गरिएका छन्:",
      ),
      table(
        ["सफ्टवेयर प्रणाली", "पूरा रूप र सञ्चालन निकाय", "नेपालमा प्रयोग क्षेत्र"],
        [
          [
            "**CGAS**",
            "Computerized Government Accounting System (FCGO)",
            "संघ र प्रदेश तहका सरकारी कार्यालयहरूको लेखा, भौचर र प्रतिवेदन",
          ],
          [
            "**SuTRA**",
            "Sub-national Treasury Regulatory Application (FCGO)",
            "नेपालका **७५३ स्थानीय तह** (महानगर, नगर, गाउँपालिका) को बजेट तथा लेखा",
          ],
          [
            "**LMBIS**",
            "Line Ministry Budgetary Information System",
            "मन्त्रालयस्तरीय वार्षिक बजेट तर्जुमा र स्वीकृति",
          ],
          [
            "**Tally / FinPro / Busy**",
            "व्यावसायिक लेखा सफ्टवेयर",
            "निजी व्यापार, कम्पनी, बिलिङ, VAT प्रतिवेदन र नाफा–नोक्सान खाता",
          ],
        ],
        "नेपालमा प्रचलित सरकारी तथा व्यावसायिक लेखा सफ्टवेयरहरू",
      ),
    ],
    lessonEn: [
      p(
        "Digital accounting automates ledger posting, trial balance generation, and financial statements instantly from one journal/voucher entry — eliminating arithmetic addition errors. In Nepal's modern e-governance:",
      ),
      list([
        "**CGAS:** Tracks federal and provincial ministries' vouchers, TSA bank payments, and AGF reports electronically.",
        "**SuTRA:** Standardized accounting & budgeting system mandatory across all **753 Local Levels** (Palikas) in Nepal.",
        "**Manual vs Computerized Accounting:** Manual is low initial cost but slow and error-prone; Computerized enables instant backup, speed, automated tax/VAT reports, and multi-user access (requiring cybersecurity & power backups).",
      ]),
    ],
    noteNe: [
      p(
        "SEE परीक्षामा **SuTRA (स्थानीय तहको लेखा सफ्टवेयर)** र **CGAS (संघीय सरकारी लेखा सफ्टवेयर)** को पूरा रूप र भिन्नता बारम्बार सोधिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Key distinction: **CGAS** is used by **Federal & Provincial** spending offices, whereas **SuTRA** is dedicated to Nepal's **753 Local Governments (Palikas)**.",
      ),
    ],
    exampleNe: [
      p(
        "कुनै गाउँपालिकाको कार्यालयले वार्षिक बजेट प्रविष्ट गर्न र वडागत खर्चको इलेक्ट्रोनिक गोश्वारा भौचर काट्न कुन सरकारी प्रणाली प्रयोग गर्छ ?",
      ),
      step(
        1,
        "स्थानीय तहका लागि FCGO ले निर्माण गरेको **SuTRA (Sub-national Treasury Regulatory Application)** सफ्टवेयर प्रयोग गरिन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "Why does computerized accounting automatically guarantee that the Trial Balance stays balanced on every valid voucher?",
      ),
      step(
        1,
        "Because software validation rejects any voucher where total Debit does not equal total Credit before saving.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "नेपालका ७५३ वटै स्थानीय तह (गाउँपालिका तथा नगरपालिका) मा बजेट र लेखा व्यवस्थापनका लागि लागु गरिएको सफ्टवेयर कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which standardized government accounting software is implemented across Nepal's **753 Local Levels (Municipalities & Rural Municipalities)**?",
        ),
      ],
      options: [
        opt("a", "Tally Prime", "Tally Prime"),
        opt("b", "SuTRA (सुत्र)", "SuTRA"),
        opt("c", "Adobe Acrobat", "Adobe Acrobat"),
        opt("d", "QBASIC", "QBASIC"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Tally निजी व्यापारिक संस्थामा प्रयोग हुने सफ्टवेयर हो।",
            en: "Tally is a commercial private-sector software.",
          },
          c: { ne: "Acrobat PDF कागजात हेर्ने सफ्टवेयर हो।", en: "Acrobat is a PDF viewer." },
          d: {
            ne: "QBASIC आधारभूत प्रोग्रामिङ भाषा सिकाउने टुल हो।",
            en: "QBASIC is an educational programming tool.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**SuTRA** (Sub-national Treasury Regulatory Application) नेपालका सबै स्थानीय तहको बजेट तथा लेखा प्रणाली हो।",
            ),
          ],
          en: [
            p(
              "**SuTRA** stands for Sub-national Treasury Regulatory Application, powering budgeting and accounting for Nepal's local governments.",
            ),
          ],
        },
      },
    },
  },
];

/** Publishes all 10 remaining SEE Grade 10 Accountancy topics. */
export async function seedSeeAccountComplete(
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
    SEE_ACCOUNT_COMPLETE_TOPICS,
    stats,
    existingTitles,
  );
}

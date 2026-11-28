import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  h,
  list,
  opt,
  p,
  publishItemIfMissing,
  type SeedStats,
  type StaffPool,
  schemeStep,
  table,
  whyWrong,
} from "./helpers.js";

export async function seedSeeLanguagesSocial(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  const n = (code: string) => {
    const id = nodes.get(code);
    if (!id) throw new Error(`Missing language/social node: ${code}`);
    return id;
  };
  const pub = (
    nodeCode: string,
    role: "lesson" | "note" | "example" | "practice",
    item: Parameters<typeof publishItemIfMissing>[4],
  ) => publishItemIfMissing(content, people, n(nodeCode), role, item, stats, existingTitles);

  // ── Social Studies (9 Official CDC Units) ──────────────────────────────────
  await pub("soc-01-we-and-society", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Soc 01–02 Lesson: Socialization, Diversity & Nepal Federalism" },
    body: {
      ne: [
        list([
          "**सामाजीकरण र पहिचान (एकाइ १):** परिवार, विद्यालय र समुदायमार्फत व्यक्तिले मूल्य, नियम र संस्कृति सिक्दछ। नेपाल बहुजातीय, बहुभाषिक र बहुसांस्कृतिक 'विविधतामा एकता' भएको राष्ट्र हो।",
          "**विकासका पूर्वाधार र सङ्घीयता (एकाइ २):** शिक्षा, स्वास्थ्य, यातायात, विद्युत् र सञ्चार विकासका आधार हुन्। नेपालको संविधान २०७२ अनुसार **७ प्रदेश** र **७५३ स्थानीय तह** (६ महानगर, ११ उपमहानगर, २७६ नगरपालिका, ४६० गाउँपालिका) रहेका छन्।",
        ]),
      ],
      en: [
        list([
          "**Socialization & National Unity (Unit 1):** Family, school, and peers instill civic norms and empathy. Nepal celebrates rich linguistic, cultural, and geographical diversity (*Unity in Diversity*).",
          "**Federal Governance & Infrastructure (Unit 2):** Nepal operates a three-tier federal republic (**Federal government**, **7 Provinces**, and **753 Local Levels**: 6 Metropolitan, 11 Sub-Metropolitan, 276 Municipalities, 460 Rural Municipalities).",
        ]),
      ],
    },
  });

  await pub("soc-03-tradition-values", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Soc 03–04 Lesson: Folk Culture, Social Problems & Legal Remedies" },
    body: {
      ne: [
        list([
          "**लोकसंस्कृति (एकाइ ३):** नेपाली लोकगीत, पञ्चैबाजा (सहनइ, ढोलकी, दमाहा, ट्याम्को, झ्याली), सारङ्गी र मादल; साकेला, देउडा र सोरठी नृत्य हाम्रा जीवन्त सम्पदा हुन्।",
          "**सामाजिक समस्या र समाधान (एकाइ ४):** मानव बेचबिखन, घरेलु हिंसा, भ्रष्टाचार, लागुऔषध र अन्धविश्वास उन्मूलनका लागि शिक्षा, जनचेतना, कानुनी दण्ड र माइती नेपाल/सीडब्ल्यूआईएन जस्ता संस्थाको सक्रियता आवश्यक छ।",
        ]),
      ],
      en: [
        list([
          "**Cultural Heritage (Unit 3):** Traditional Nepali folk instruments (*Sarangi, Madal, Panchai Baja*) and regional dances (*Sakela, Deuda, Sorathi, Charya*) preserve community heritage.",
          "**Combating Social Evils (Unit 4):** Tackling human trafficking, domestic violence, corruption, and superstition requires strict law enforcement, awareness campaigns, and support organisations (e.g. Maiti Nepal, CIAA).",
        ]),
      ],
    },
  });

  await pub("soc-05-civic-sense", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Soc 05 Lesson: Constitution of Nepal 2072 & Three Organs of State" },
    body: {
      ne: [
        table(
          ["राज्यको अङ्ग", "नेपालको संरचना", "मुख्य कार्य"],
          [
            [
              "व्यवस्थापिका (Legislature)",
              "सङ्घीय संसद्: प्रतिनिधिसभा (२७५) + राष्ट्रिय सभा (५९)",
              "कानुन निर्माण र सरकारको अनुगमन",
            ],
            [
              "कार्यपालिका (Executive)",
              "प्रधानमन्त्रीको नेतृत्वमा मन्त्रिपरिषद् (अधिकतम २५ सदस्य)",
              "कानुन कार्यान्वयन र दैनिक प्रशासन",
            ],
            [
              "न्यायपालिका (Judiciary)",
              "सर्वोच्च अदालत, उच्च अदालत (७) र जिल्ला अदालत (७७)",
              "संविधान व्याख्या र न्याय प्रदान",
            ],
          ],
          "नेपालको संविधान २०७२ अनुसार राज्यका तीन अङ्ग",
        ),
        p("संविधानको भाग ३ (धारा १६–४६) मा ३१ वटा मौलिक हक र भाग ४ (धारा ४८) मा नागरिकका ४ कर्तव्य उल्लेख छन्।"),
      ],
      en: [
        table(
          ["Organ of State", "Structure under Constitution 2072", "Core Function"],
          [
            [
              "Legislature",
              "House of Representatives (275) + National Assembly (59)",
              "Enacts laws, approves budgets, oversees executive",
            ],
            [
              "Executive",
              "Council of Ministers led by Prime Minister (max 25)",
              "Implements laws and runs public administration",
            ],
            [
              "Judiciary",
              "Supreme Court, 7 High Courts, 77 District Courts",
              "Interprets Constitution, protects Fundamental Rights",
            ],
          ],
          "Separation of Powers in Nepal",
        ),
        p(
          "Part 3 (Articles 16–46) guarantees 31 Fundamental Rights (including right to education, equality, and clean environment), balanced by Fundamental Duties in Article 48.",
        ),
      ],
    },
  });

  await pub("soc-06-our-earth", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Soc 06 Lesson: Climatic Zones, Map Work & Earthquake Resilience" },
    body: {
      ne: [
        list([
          "**हावापानी र विश्व प्रदेश:** अक्षांश, उचाइ (Altitude — प्रति १६५ मि. माथि जाँदा $1^\\circ\\text{C}$ घट्छ), समुद्रदेखिको दूरी र हावाको दिशाले उष्ण, समशीतोष्ण र शीत प्रदेश निर्धारण गर्छ।",
          "**नक्सा कार्य र प्रविधि:** GIS, GPS र गुगल अर्थबाट आधुनिक नक्साङ्कन हुन्छ; एसईईमा नेपालको नक्सा बनाई मुख्य नदी, राजमार्ग र राष्ट्रिय निकुञ्ज देखाउनुपर्छ।",
          "**भूकम्प सुरक्षा:** भूकम्पमापन रिएक्टर स्केलमा गरिन्छ; सुरक्षित खुला स्थानमा बस्ने र 'झुक, ओत लाग र समाउ' (Drop, Cover, Hold On) अपनाउनुपर्छ।",
        ]),
      ],
      en: [
        list([
          "**Climate Factors & World Biomes:** Latitude, altitude (temperature drops ~$1^\\circ\\text{C}$ per $165\\text{ m}$), distance from sea, and monsoon winds shape Equatorial, Tropical Grassland, Temperate, and Polar zones.",
          "**Map Skills & GIS/GPS:** SEE expects clean outline map sketching of Nepal and locator symbols for rivers, peaks, and protected areas.",
          "**Disaster Preparedness:** Nepal sits in an active Himalayan seismic belt; practise Drop, Cover, and Hold On plus earthquake-resistant building codes.",
        ]),
      ],
    },
  });

  await pub("soc-07-our-past", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Soc 07–09 Lesson: Modern Nepali History, Economy & Foreign Policy" },
    body: {
      ne: [
        list([
          "**नेपालको आधुनिक इतिहास (एकाइ ७):** वि.सं. २००७ को क्रान्ति र दिल्ली सम्झौताबाट १०४ वर्षे राणा शासन अन्त्य भयो; २०१७ सालमा पञ्चायती व्यवस्था सुरु भयो; २०४६ को जनआन्दोलनले बहुदलीय प्रजातन्त्र र २०६२/६३ को जनआन्दोलनपछि वि.सं. २०६५ जेठ १५ मा सङ्घीय लोकतान्त्रिक गणतन्त्र स्थापना भयो।",
          "**आर्थिक र अन्तर्राष्ट्रिय सम्बन्ध (एकाइ ८–९):** सहकारी संस्था, वाणिज्य बैंक र पर्यटन विकास आर्थिक आधार हुन्। नेपालले पञ्चशील र असंलग्न परराष्ट्र नीति (Non-Alignment) अपनाउँदै UN र SAARC मा सक्रिय भूमिका खेलेको छ।",
        ]),
      ],
      en: [
        list([
          "**Modern History Milestones (Unit 7):** 2007 B.S. Revolution (end of 104-year Rana autocracy & Delhi Accord) $\\to$ 2017–2046 B.S. Panchayat Era $\\to$ 2046 B.S. People's Movement I (multiparty democracy) $\\to$ 2062/63 B.S. Movement II $\\to$ Federal Democratic Republic declared on Jestha 15, 2065 B.S.",
          "**Economy & Global Diplomacy (Units 8–9):** Cooperatives, commercial banking, and sustainable tourism strengthen rural livelihoods. Nepal's foreign policy upholds **Panchasheel** principles, Non-Alignment, and UN Peacekeeping leadership.",
        ]),
      ],
    },
  });

  await pub("soc-05-civic-sense", "practice", {
    kind: "question",
    questionType: "mcq",
    meta: { title: "SEE Soc 05 MCQ: Constitution of Nepal Local Levels Count", marks: 1, difficulty: 1 },
    body: {
      ne: [p("सङ्घीय नेपालमा जम्मा कतिवटा स्थानीय तह (महानगर, उपमहानगर, नगर र गाउँपालिका) रहेका छन् ?")],
      en: [
        p("How many total local levels (municipalities and rural municipalities) exist in federal Nepal?"),
      ],
      options: [
        opt("a", "$77$", "$77$"),
        opt("b", "$275$", "$275$"),
        opt("c", "$753$", "$753$"),
        opt("d", "$7$", "$7$"),
      ],
    },
    answer: {
      type: "mcq",
      correct: "c",
      whyWrong: whyWrong({
        a: { ne: "$77$ नेपालका जिल्लाहरूको सङ्ख्या हो।", en: "$77$ is the number of districts." },
        b: { ne: "$275$ प्रतिनिधिसभा सदस्य सङ्ख्या हो।", en: "$275$ is House of Representatives seat count." },
        d: { ne: "$7$ प्रदेशहरूको सङ्ख्या हो।", en: "$7$ is the number of provinces." },
      }),
      explanation: {
        ne: [p("नेपालमा ६ महानगर, ११ उपमहानगर, २७६ नगरपालिका र ४६० गाउँपालिका गरी जम्मा **७५३** स्थानीय तह छन्।")],
        en: [p("Total local levels = $6 + 11 + 276 + 460 = 753$.")],
      },
    },
  });

  // ── Compulsory English (Core SEE Reading, Writing & Grammar) ───────────────
  await pub("eng-01-current-affairs", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Eng 01–04 Guide: Formal Letters, Newspaper Articles & Reading" },
    body: {
      ne: [
        p(
          "एसईई अनिवार्य अङ्ग्रेजीमा Formal Letter र Newspaper Article लेखन नियमित सोधिन्छ। Formal Letter मा Sender's Address $\\to$ Date $\\to$ Inside Address $\\to$ Subject $\\to$ Salutation (`Sir/Madam`) $\\to$ Body (३ अनुच्छेद) $\\to$ Complementary Close (`Sincerely/Yours faithfully`) अनिवार्य राख्नुहोस्।",
        ),
      ],
      en: [
        h("SEE Free Writing: Formal Letter & Newspaper Article Blueprints"),
        list([
          "**Formal Letter to Mayor / Editor:** Sender's Address $\\to$ Date $\\to$ Inside Address $\\to$ **Subject** $\\to$ Salutation (`Respected Sir/Madam`) $\\to$ Body (Purpose / Key arguments / Request) $\\to$ Complimentary close (`Sincerely yours`) + Signature.",
          "**Newspaper Article:** Catchy Headline $\\to$ Byline (`By: Staff Correspondent`) $\\to$ Dateline (`Kathmandu, ...`) $\\to$ Lead paragraph (Who/What/Where/When) $\\to$ Balanced analysis $\\to$ Concluding call to action.",
        ]),
        callout(
          "tip",
          "In unseen reading passages, always paraphrase answers rather than copying long sentences verbatim—examiners award full marks for concise accuracy.",
        ),
      ],
    },
  });

  await pub("eng-07-cyber-security", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Eng Grammar Pack: Reported Speech, Passive Voice & Conditionals" },
    body: {
      ne: [
        p(
          "एसईई अङ्ग्रेजी व्याकरण (Question 9–10) मा Active $\\to$ Passive Voice, Direct $\\to$ Indirect Speech, Question Tags र Conditional Sentences सधैँ सोधिन्छन्।",
        ),
      ],
      en: [
        table(
          ["Grammar Structure", "Rule", "Example Transformation"],
          [
            [
              "Reported Speech",
              "Shift tense back ($V_1\\to V_2$, *will* $\\to$ *would*); *said to* $\\to$ *told/asked*",
              'He said, "I am ready." $\\to$ He said that he **was** ready.',
            ],
            [
              "Passive Voice",
              "Object becomes subject + appropriate *be* + $V_3$",
              "People speak Nepali here. $\\to$ Nepali **is spoken** here.",
            ],
            [
              "Conditionals Type 2 / 3",
              "If + $V_2$, would + $V_1$; If + had $V_3$, would have $V_3$",
              "If she **had studied**, she **would have passed**.",
            ],
            [
              "Question Tag",
              "Positive statement $\\to$ negative tag; let's $\\to$ *shall we*",
              "Everyone loves peace, **don't they?**",
            ],
          ],
          "High-Frequency SEE English Grammar Rules",
        ),
      ],
    },
  });

  await pub("eng-07-cyber-security", "practice", {
    kind: "question",
    questionType: "mcq",
    meta: { title: "SEE Eng MCQ: Type-3 Conditional Sentence Agreement", marks: 1, difficulty: 2 },
    body: {
      ne: [p("सही रूप छान्नुहोस्: If you had informed me earlier, I ______ you.")],
      en: [p("Choose the grammatically correct completion: If you had informed me earlier, I ______ you.")],
      options: [
        opt("a", "will help", "will help"),
        opt("b", "would help", "would help"),
        opt("c", "would have helped", "would have helped"),
        opt("d", "helped", "helped"),
      ],
    },
    answer: {
      type: "mcq",
      correct: "c",
      whyWrong: whyWrong({
        a: {
          ne: "`will + V1` Type 1 (Present simple if-clause) मा मात्र लाग्छ।",
          en: "`will help` pairs with simple present (`If you inform me`).",
        },
        b: {
          ne: "`would + V1` Type 2 (`If you informed me`) मा प्रयोग हुन्छ।",
          en: "`would help` requires past simple in the if-clause.",
        },
        d: { ne: "अपूर्ण रूप।", en: "Does not complete a conditional apodosis." },
      }),
      explanation: {
        ne: [p("Type 3 Conditional: `If + Subject + had + V3`, `Subject + would have + V3`।")],
        en: [
          p(
            "Past unreal (Type 3) conditionals pair `had + past participle` with `would have + past participle`.",
          ),
        ],
      },
    },
  });

  // ── Compulsory Nepali (साहित्य, व्यावहारिक रचना र व्याकरण) ─────────────────
  await pub("nep-01-ujyalo-yatra", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Nep 01 Lesson: 'उज्यालो यात्रा' शब्दभण्डार र मूलभाव" },
    body: {
      ne: [
        p(
          "'उज्यालो यात्रा' कविताले अज्ञानता, कुरीति र अन्यायको अन्धकार चिरेर ज्ञान, परिश्रम र सहकार्यको उज्यालोतिर अघि बढ्ने सन्देश दिन्छ।",
        ),
        table(
          ["शब्द", "अर्थ / पर्यायवाची", "विपरीतार्थी शब्द"],
          [
            ["संकल्प / सगौरव", "दृढ निश्चय / गर्वसहित", "अनिश्चय / लाजमर्दो"],
            ["त्याग / धर्ती", "स्वामित्व छोड्नु / पृथ्वी", "स्वार्थ / आकाश"],
            ["अज्ञान / अन्याय", "ज्ञानको कमी / न्याय विपरीत", "ज्ञान / न्याय"],
          ],
          "पाठ १ मुख्य शब्दभण्डार तालिका",
        ),
      ],
      en: [
        p(
          "Lesson 1 (*Ujyalo Yatra* poem) inspires learners to overcome ignorance and injustice through unity, effort, and knowledge. SEE tests synonyms (*पर्यायवाची*), antonyms (*विपरीतार्थी*), and theme-based comprehension.",
        ),
      ],
    },
  });

  await pub("nep-10-byabasayik-chithi", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE Nep 10–16 Guide: व्यावसायिक चिठी, वाच्य र काल व्याकरण" },
    body: {
      ne: [
        list([
          "**व्यावसायिक चिठी / निवेदन ढाँचा:** दायाँ कुनामा मिति $\\to$ बायाँतर्फ सम्बोधन (`श्रीमान् ...`) $\\to$ विषय $\\to$ महोदय $\\to$ मुख्य व्यहोरा $\\to$ अन्त्यमा भवदीय / निवेदक।",
          "**पदवर्ग (Word Class):** नाम, सर्वनाम, विशेषण, क्रिया, नामयोगी, क्रियायोगी, संयोजक, विस्मयादिबोधक र निपात (`त, पो, नै, नि, खै`)।",
          "**वाच्य परिवर्तन:** कर्तृवाच्य (*म भात खान्छु*) $\\to$ कर्मवाच्य (*मद्वारा भात खाइन्छ*); भाववाच्य (*आफू त राम्रै हाँसिन्छ*)।",
        ]),
        callout(
          "tip",
          "निपातहरू वाक्यमा स्वतन्त्र अर्थ नराखे पनि कथनलाई मीठास र बल दिन प्रयोग हुन्छन् (जस्तै: *तिमी पनि आयौ **नि**!*)।",
        ),
      ],
      en: [
        list([
          "**Nepali Business Letter Structure:** Date (top-right) $\\to$ Salutation & Office Address (top-left) $\\to$ Clear Subject (`विषय`) $\\to$ Polite Body $\\to$ Closing (`भवदीय / निवेदक`).",
          "**SEE Nepali Grammar Core:** Parts of speech (*पदवर्ग*, especially distinguishing postpositions *नामयोगी* from adverbs *क्रियायोगी* and particles *निपात*), tense/aspect (*काल र पक्ष*), and Voice (*कर्तृ, कर्म र भाव वाच्य*).",
        ]),
      ],
    },
  });

  await pub("nep-16-aayam", "practice", {
    kind: "question",
    questionType: "written_saq",
    meta: { title: "SEE Nep 16 SAQ: वाक्य र वाच्य परिवर्तन अभ्यास", marks: 2, difficulty: 2 },
    body: {
      ne: [
        p("दिइएको कर्तृवाच्य वाक्यलाई कर्मवाच्यमा बदल्नुहोस्: (क) किसानले खेत जोत्यो। (ख) हामीले नेपाली साहित्य पढ्नुपर्छ।"),
      ],
      en: [
        p(
          "Convert the following active (*Kartri Vachya*) Nepali sentences into passive (*Karma Vachya*): (a) किसानले खेत जोत्यो। (b) हामीले नेपाली साहित्य पढ्नुपर्छ।",
        ),
      ],
    },
    answer: {
      type: "written_saq",
      modelAnswer: {
        ne: [p("(क) किसानद्वारा खेत जोतियो। (ख) हामीद्वारा नेपाली साहित्य पढिनुपर्छ।")],
        en: [p("(a) किसानद्वारा खेत जोतियो। (b) हामीद्वारा नेपाली साहित्य पढिनुपर्छ।")],
      },
      scheme: [
        schemeStep(
          1,
          "सही कर्मवाच्य '(क) किसानद्वारा खेत जोतियो।'",
          "Correct passive transformation for sentence (a)",
        ),
        schemeStep(
          1,
          "सही कर्मवाच्य '(ख) हामीद्वारा नेपाली साहित्य पढिनुपर्छ।'",
          "Correct passive transformation for sentence (b)",
        ),
      ],
    },
  });

  const remainingLanguageSocialGuides: Array<{
    code: string;
    title: string;
    ne: string[];
    en: string[];
  }> = [
    // Remaining 4 Social Studies units
    {
      code: "soc-02-development",
      title: "SEE Soc 02 Lesson: Infrastructure of Development & Human Resource",
      ne: [
        "**विकासका पूर्वाधार:** शिक्षा, स्वास्थ्य, यातायात, सञ्चार र विद्युत् विकासका आधारभूत खम्बा हुन्; यीबिना दिगो आर्थिक रूपान्तरण सम्भव हुँदैन।",
        "**दक्ष जनशक्ति:** प्राविधिक र व्यावसायिक तालिमले बेरोजगारी घटाई आत्मनिर्भर समाज निर्माणमा सहयोग पुर्‍याउँछ।",
      ],
      en: [
        "**Pillars of Infrastructure:** Education, Healthcare, Transportation, Energy (hydropower), and Communication enable equitable regional growth.",
        "**Human Capital:** Skilled vocational youth convert natural endowment into sustainable national productivity.",
      ],
    },
    {
      code: "soc-04-social-problems",
      title: "SEE Soc 04 Lesson: Social Evils, Legal Provisions & Civic Action",
      ne: [
        "**प्रमुख सामाजिक समस्या:** छुवाछूत, दाइजो प्रथा, छाउपडी, मानव बेचबिखन, बालविवाह र लागुऔषध दुर्व्यसन।",
        "**नियन्त्रण उपाय:** कठोर कानुनी कार्यान्वयन (संविधान र मुलुकी अपराध संहिता), सामुदायिक सचेतना र पीडित पुनःस्थापना केन्द्रको सक्रियता।",
      ],
      en: [
        "**Social Challenges:** Untouchability, dowry, chhaupadi, human trafficking, child marriage, and substance abuse violate human dignity.",
        "**Solutions:** Legal enforcement alongside community education, economic empowerment, and active civil-society watchdogs.",
      ],
    },
    {
      code: "soc-08-economic-activities",
      title: "SEE Soc 08 Lesson: Plans, Cooperatives, Banking & Financial Literacy",
      ne: [
        "**आर्थिक संस्था:** सहकारीले ग्रामीण बचत र सहुलियत ऋण परिचालन गर्छ; वाणिज्य बैंक, विकास बैंक र बिमाले वित्तीय सुरक्षा र लगानी बढाउँछन्।",
        "**योजनाबद्ध विकास:** आवधिक विकास योजनामार्फत दिगो विकास लक्ष्य (SDGs) र गरिबी निवारण हासिल गरिन्छ।",
      ],
      en: [
        "**Economic Institutions:** Cooperatives mobilise local savings; commercial banks (regulated by NRB) and insurance foster entrepreneurship and risk protection.",
        "**Planned Development:** Periodic plans align infrastructure investment with inclusive poverty reduction and SDGs.",
      ],
    },
    {
      code: "soc-09-international-relations",
      title: "SEE Soc 09 Lesson: UN Peacekeeping, SAARC, BIMSTEC & Foreign Policy",
      ne: [
        "**परराष्ट्र नीति:** पञ्चशीलका ५ सिद्धान्त (सार्वभौमसत्ता सम्मान, अनाक्रमण, अहस्तक्षेप, समानता, शान्तिपूर्ण सह-अस्तित्व) र असंलग्नता नेपालको परराष्ट्र आधार हुन्।",
        "**क्षेत्रीय र विश्व सहयोग:** संयुक्त राष्ट्रसङ्घीय शान्ति सेनामा नेपाल अग्रणी देश हो; SAARC र BIMSTEC मार्फत क्षेत्रीय व्यापार, कनेक्टिभिटी र जलवायु सहकार्य गरिन्छ।",
      ],
      en: [
        "**Foreign Policy Principles:** Panchasheel (mutual sovereignty, non-aggression, non-interference, equality, peaceful coexistence) and Non-Alignment guide Nepal's diplomacy.",
        "**Global Engagement:** Nepal is a leading contributor to UN Peacekeeping operations and collaborates via **SAARC** and **BIMSTEC** on trade, transit, and Himalayan climate resilience.",
      ],
    },

    // Compulsory English Units 2–6, 8–18
    {
      code: "eng-02-festivals",
      title: "SEE Eng 02 Guide: Festivals, Celebrations & Cultural Essays",
      ne: [
        "चाडपर्वसम्बन्धी अनुच्छेद वा निबन्ध लेख्दा ऐतिहासिक पृष्ठभूमि, मनाउने विधि र सामाजिक सद्भावको महत्त्व क्रमबद्ध रूपमा उल्लेख गर्नुहोस्।",
      ],
      en: [
        "**Writing Focus:** Descriptive & narrative paragraphs on festivals (Dashain, Tihar, Chhath, Lhosar) balancing cultural heritage with inclusive celebration.",
        "**Grammar Focus:** Prepositions of time/place (*at, on, in, during*) and expressing wishes/congratulations appropriately.",
      ],
    },
    {
      code: "eng-03-health-wellness",
      title: "SEE Eng 03 Guide: Health, Nutrition & Giving Advice Modals",
      ne: [
        "स्वास्थ्य र पोषण विषयमा सुझाव दिन `should`, `ought to`, र `had better` जस्ता मोडल क्रियाहरूको सही प्रयोग अभ्यास गर्नुहोस्।",
      ],
      en: [
        "**Speaking & Functional Grammar:** Giving health advice with *should / ought to / had better*; interpreting brochures and leaflets concisely.",
        "**Vocabulary:** Balanced diet, hygiene, preventive care, mental wellbeing, and sedentary habits.",
      ],
    },
    {
      code: "eng-04-work-leisure",
      title: "SEE Eng 04 Guide: Work-Life Balance,CVs & Formal Requests",
      ne: [
        "काम र फुर्सदको सन्तुलन, बायोडाटा (CV) ढाँचा र विनम्र अनुरोध (*Would you mind...?* / *Could you please...?*) मुख्य परीक्षा बुँदा हुन्।",
      ],
      en: [
        "**Functional English:** Polite requests and responses; writing an organised Curriculum Vitae (Personal Details, Education, Skills, Experience) and cover letter.",
        "**Reading Strategy:** Scanning job notices and timetables for specific details.",
      ],
    },
    {
      code: "eng-05-science-experiment",
      title: "SEE Eng 05 Guide: Scientific Method, Process Passive & Connectors",
      ne: [
        "प्रयोगात्मक चरण वर्णन गर्दा Passive Voice (`First, water is heated...`) र क्रमवाचक संयोजक (*First, Next, Then, Finally*) प्रयोग गर्नुहोस्।",
      ],
      en: [
        "**Process Writing:** Describing scientific observations objectively using present simple passive and sequence markers (*First, After that, Consequently*).",
        "**Grammar Focus:** Cause-and-effect clauses (*because, therefore, so that, in order to*).",
      ],
    },
    {
      code: "eng-06-food-cuisine",
      title: "SEE Eng 06 Guide: Nepali & Global Cuisine — Recipe Sequencing",
      ne: [
        "परिकार बनाउने विधि (Recipe) लेख्दा आज्ञार्थक क्रिया (*Chop, Stir, Simmer*) र सामग्रीको सटिक परिमाण लेख्नुहोस्।",
      ],
      en: [
        "**Writing Task:** Writing clear step-by-step recipes and food reviews using imperative verbs and sensory adjectives.",
        "**Grammar Focus:** Countable vs uncountable quantifiers (*many/much, few/little, a lot of*).",
      ],
    },
    {
      code: "eng-08-hobbies-interests",
      title: "SEE Eng 08 Guide: Expressing Preferences, Gerunds & Infinitives",
      ne: [
        "रुचि व्यक्त गर्दा `prefer A to B`, `fond of + V-ing`, र `would rather + V1` संरचनाको सही प्रयोग गर्नुहोस्।",
      ],
      en: [
        "**Grammar Focus:** Verbs followed by gerunds (*enjoy, avoid, keep*) vs infinitives (*decide, hope, agree*), and *prefer ... to ...* / *would rather*.",
        "**Composition:** Interpreting survey charts on teen reading and leisure trends.",
      ],
    },
    {
      code: "eng-09-history-culture",
      title: "SEE Eng 09 Guide: Biography Writing, Heritage & Past Tense Narration",
      ne: ["जीवनी र ऐतिहासिक घटना लेख्दा Simple Past र Past Perfect कालको सटिक क्रम तथा समयरेखा अनुसरण गर्नुहोस्।"],
      en: [
        "**Writing Task:** Coherent short biographies using chronological cues (*born in, later founded, remembered for*).",
        "**Grammar Focus:** Past simple vs past continuous vs past perfect for narrating historical sequences.",
      ],
    },
    {
      code: "eng-10-games-sports",
      title: "SEE Eng 10 Guide: Sports News Reporting & Subject-Verb Agreement",
      ne: [
        "खेल समाचार लेख्दा शीर्षक, नतिजा, मुख्य क्षण र `Either/Neither` सँग क्रिया मिलान (Concord) मा ध्यान दिनुहोस्।",
      ],
      en: [
        "**Writing Task:** Concise news reports and notices on inter-school sports meets.",
        "**Grammar Focus:** Concord rules (`Either...or`, `Neither...nor`, collective nouns, `Each/Every` + singular verb).",
      ],
    },
    {
      code: "eng-11-ethics-morality",
      title: "SEE Eng 11 Guide: Ethical Reasoning, Parables & Persuasive Essays",
      ne: ["नैतिक कथाको सन्देश संक्षेपण र तार्किक विचार लेखनमा उदाहरणसहित स्पष्ट निष्कर्ष प्रस्तुत गर्नुहोस्।"],
      en: [
        "**Critical Reading:** Identifying theme, irony, and moral choices in fables and essays.",
        "**Grammar Focus:** Expressing obligation and deduction (*must, might, can't have*).",
      ],
    },
    {
      code: "eng-12-nature-development",
      title: "SEE Eng 12 Guide: Climate Action, Biodiversity & Balanced Arguments",
      ne: ["पर्यावरण र विकासबिचको सन्तुलन विषयमा पक्ष र विपक्ष दुवै समेटिने सन्तुलित निबन्ध लेख्नुहोस्।"],
      en: [
        "**Argumentative Writing:** Balancing conservation with sustainable infrastructure using contrast linkers (*Although, However, Despite, In spite of*).",
        "**Grammar Focus:** Relative clauses (*who, which, where, whose*) defining environmental terms.",
      ],
    },
    {
      code: "eng-13-globalization",
      title: "SEE Eng 13 Guide: Globalization, Migration & Data Interpretation",
      ne: [
        "बसाइँसराइ र भूमण्डलीकरणका असर चार्ट/ग्राफबाट व्याख्या गर्दा तुलनात्मक शब्द (*sharply increased, steady decline*) प्रयोग गर्नुहोस्।",
      ],
      en: [
        "**Graph & Table Interpretation:** Summarising migration statistics and remittance trends objectively in 120–150 words.",
        "**Grammar Focus:** Articles (`a / an / the`) and causative verbs (`have / get / make`).",
      ],
    },
    {
      code: "eng-14-travel-adventure",
      title: "SEE Eng 14 Guide: Travelogues, Brochures & Giving Directions",
      ne: ["यात्रा संस्मरण र पर्यटन विवरण लेख्दा स्पष्ट दिशा-निर्देश र जीवन्त दृश्य वर्णन समेट्नुहोस्।"],
      en: [
        "**Practical Writing:** Designing informative travel brochures and lively travel diary entries.",
        "**Grammar Focus:** Reported speech for questions and requests; prepositions of movement.",
      ],
    },
    {
      code: "eng-15-people-places",
      title: "SEE Eng 15 Guide: Character Sketch & Descriptive Geography",
      ne: ["व्यक्तित्व र स्थान चित्रण गर्दा बाहिरी स्वरूपसँगै आचरण, योगदान र सांस्कृतिक विशेषता समेट्नुहोस्।"],
      en: [
        "**Descriptive Writing:** Crafting memorable character sketches and hometown profiles.",
        "**Grammar Focus:** Comparison of adjectives, intensifiers, and appositive clauses.",
      ],
    },
    {
      code: "eng-16-success-celebration",
      title: "SEE Eng 16 Guide: Congratulation Letters, Speeches & Motivation",
      ne: ["बधाई पत्र र मन्तव्य लेख्दा विनम्र अभिवादन, उपलब्धिको कदर र भावी शुभकामना स्पष्ट लेख्नुहोस्।"],
      en: [
        "**Functional Writing:** Letters of congratulation, condolence, and formal welcome/farewell speeches.",
        "**Grammar Focus:** Exclamatory sentences and cleft emphasis structures.",
      ],
    },
    {
      code: "eng-17-countries-towns",
      title: "SEE Eng 17 Guide: Urban vs Rural Life — Comparing Places",
      ne: ["सहर र गाउँ जीवन तुलना गर्दा दुवैका सकारात्मक पक्ष र सुधारका क्षेत्र सन्तुलित रूपमा प्रस्तुत गर्नुहोस्।"],
      en: [
        "**Comparative Essays:** Weighing urban opportunities against rural serenity and community cohesion.",
        "**Grammar Focus:** Adverbial clauses of concession and comparison.",
      ],
    },
    {
      code: "eng-18-media-entertainment",
      title: "SEE Eng 18 Guide: Media Literacy, Film Reviews & Digital Etiquette",
      ne: ["चलचित्र वा पुस्तक समीक्षा लेख्दा सारांश नतानी विषयवस्तु, प्रस्तुति र समग्र मूल्याङ्कन प्रस्तुत गर्नुहोस्।"],
      en: [
        "**Analytical Writing:** Writing critical film/book reviews and evaluating online media credibility.",
        "**Grammar Focus:** Tag questions and editing/proofreading common tense errors.",
      ],
    },

    // Compulsory Nepali Lessons 2–9, 11–15
    {
      code: "nep-02-ghargajdo",
      title: "SEE Nep 02 Lesson: 'घरझगडा' कथा — पारिवारिक मेलमिलाप र संवाद",
      ne: [
        "**मूलभाव:** 'घरझगडा' कथाले अहङ्कार र अविश्वासले परिवार टुक्रिने तर धैर्य, संवाद र सहिष्णुताले घरमा शान्ति र समृद्धि आउने सन्देश दिन्छ।",
        "**अभ्यास बुँदा:** पात्रको चारित्रिक विश्लेषण, कथांशको बोध प्रश्न र तद्भव-आगन्तुक शब्द पहिचान।",
      ],
      en: [
        "Story *Gharjhagada* highlights how tolerance, dialogue, and empathy preserve family harmony over ego.",
      ],
    },
    {
      code: "nep-03-chikitsa-bigyan",
      title: "SEE Nep 03 Lesson: 'चिकित्सा विज्ञान र आयुर्वेद' — प्रबन्ध अध्ययन",
      ne: [
        "**मूलभाव:** आधुनिक शल्यक्रिया तथा निदान प्रविधिसँगै प्राचीन नेपाली-पूर्वीय आयुर्वेद (जडीबुटी, योग, पथ्य आहार) को समन्वय मानव स्वास्थ्यका लागि उपयोगी छ।",
        "**व्याकरण जोड:** प्राविधिक पारिभाषिक शब्द र तत्सम शब्दको शुद्धलेखन।",
      ],
      en: [
        "Expository essay contrasting modern medical diagnostics with holistic Ayurvedic herbal traditions.",
      ],
    },
    {
      code: "nep-04-yesto-kahilai-nahos",
      title: "SEE Nep 04 Lesson: 'यस्तो कहिल्यै नहोस्' — मानवीय संवेदना र युद्धविरोध",
      ne: [
        "**मूलभाव:** युद्ध, हिंसा र अमानवीय व्यवहारले निर्दोष बालबालिका र समाजमा गहिरो पीडा दिने भएकाले विश्वशान्ति र मानवता रोज्नुपर्छ।",
        "**परीक्षा टिप:** भावात्मक वाक्यको सप्रसङ्ग व्याख्या र पर्यायवाची शब्दभण्डार।",
      ],
      en: ["Literary piece advocating compassion and peace by depicting the human toll of conflict."],
    },
    {
      code: "nep-05-laxmi-prasad",
      title: "SEE Nep 05 Lesson: 'लक्ष्मीप्रसाद देवकोटा' — महाकवि जीवनी र योगदान",
      ne: [
        "**मूलभाव:** नेपाली साहित्यका महाकवि लक्ष्मीप्रसाद देवकोटाको विद्रोही चेतना, कल्पनाशीलता र 'मुनामदन', 'शाकुन्तल', 'सुलोचना' जस्ता कृतिले नेपाली वाङ्मयलाई विश्वस्तरमा पुर्‍यायो।",
        "**लेखन अभ्यास:** जीवनीबाट प्रेरणा बुँदा र उपसर्ग-प्रत्यय शब्द निर्माण।",
      ],
      en: ["Biography of Mahakavi Laxmi Prasad Devkota, covering his literary humanism and landmark epics."],
    },
    {
      code: "nep-06-adhikar-thulo-ki-kartavya",
      title: "SEE Nep 06 Lesson: 'अधिकार ठुलो कि कर्तव्य ठुलो ?' — वादविवाद कला",
      ne: [
        "**मूलभाव:** अधिकार र कर्तव्य एकै सिक्काका दुई पाटा हुन्; एकको अधिकार अरूको कर्तव्यको पालनाबाट मात्र सुरक्षित हुन्छ।",
        "**रचना ढाँचा:** वादविवादमा सम्बोधन, तर्क, प्रतिपक्षको मर्यादित खण्डन र सन्तुलित निष्कर्ष।",
      ],
      en: [
        "Debate format balancing Fundamental Rights with Civic Duties as inseparable pillars of democracy.",
      ],
    },
    {
      code: "nep-07-satru",
      title: "SEE Nep 07 Lesson: 'शत्रु' कथा — मानवीय ईर्ष्या र आत्मबोध",
      ne: [
        "**मूलभाव:** बाहिरी शत्रुभन्दा मनभित्रको ईर्ष्या, शङ्का र घमण्ड नै मानिसको वास्तविक शत्रु हो; क्षमा र सहकार्यले शत्रुतालाई मित्रतामा बदल्छ।",
        "**परीक्षा जोड:** कथाका घटनाक्रम सारांश र उखान-टुक्का वाक्य प्रयोग।",
      ],
      en: ["Psychological short story exploring how inner jealousy harms more than external rivals."],
    },
    {
      code: "nep-08-nepali-hamro-shram",
      title: "SEE Nep 08 Lesson: 'नेपाली हाम्रो श्रम र सिप' — पौरख र स्वावलम्बन",
      ne: [
        "**मूलभाव:** नेपाली माटोमा परिश्रम, परम्परागत कालिगडी तथा आधुनिक सिपको सम्मान गरी स्वदेशमै रोजगारी र समृद्धि सिर्जना गर्नुपर्ने आह्वान।",
        "**व्याकरण जोड:** समास र विग्रह तथा नामयोगी प्रयोग।",
      ],
      en: [
        "Celebrates indigenous craftsmanship, dignity of labour, and self-reliant entrepreneurship in Nepal.",
      ],
    },
    {
      code: "nep-09-mero-desh-ko-shiksha",
      title: "SEE Nep 09 Lesson: 'मेरो देशको शिक्षा' — व्यावहारिक र जीवनोपयोगी शिक्षा",
      ne: [
        "**मूलभाव:** घोकन्ते शिक्षाभन्दा सिपमूलक, नैतिक र अनुसन्धानमुखी शिक्षाले मात्र देशको आवश्यकता पूरा गर्न सक्छ।",
        "**रचना अभ्यास:** शिक्षा सुधार विषयमा तार्किक अनुच्छेद र निबन्ध।",
      ],
      en: ["Critiques rote learning and advocates skill-based, ethical education rooted in local reality."],
    },
    {
      code: "nep-11-kartavya",
      title: "SEE Nep 11 Lesson: 'कर्तव्य' — नैतिक दायित्व र सामाजिक उत्तरदायित्व",
      ne: [
        "**मूलभाव:** विद्यार्थी, अभिभावक र नागरिक आ-आफ्नो कर्तव्यमा इमानदार रहेमा समाज स्वतः अनुशासित र प्रगतिशील बन्छ।",
        "**व्याकरण जोड:** काल र पक्ष (सामान्य, अपूर्ण, पूर्ण र अज्ञात भूत)।",
      ],
      en: ["Reflective lesson on personal integrity and civic duty across daily roles."],
    },
    {
      code: "nep-12-pablo-picasso",
      title: "SEE Nep 12 Lesson: 'पाब्लो पिकासो' — विश्वकला र सिर्जनात्मकता",
      ne: [
        "**मूलभाव:** आधुनिक चित्रकलाका प्रवर्तक पाब्लो पिकासोको क्युबिज्म (घनवाद) र 'गुएर्निका' चित्रमार्फत युद्धविरुद्ध मानवतावादी सन्देश।",
        "**परीक्षा टिप:** अनुच्छेद बोध र आगन्तुक शब्दहरूको मानक हिज्जे।",
      ],
      en: ["World art biography highlighting Pablo Picasso, Cubism, and anti-war expression in *Guernica*."],
    },
    {
      code: "nep-13-pakhnau",
      title: "SEE Nep 13 Lesson: 'पखनाऊ' एकाङ्की — नाटक र संवाद विश्लेषण",
      ne: [
        "**मूलभाव:** एकाङ्की नाटकमा संवाद र मञ्चीय निर्देशमार्फत सामाजिक रूढि र पुस्तान्तरण द्वन्द्वको सजीव चित्रण गरिन्छ।",
        "**अभ्यास बुँदा:** एकाङ्कीका संवादबाट चरित्र चित्रण र सन्दर्भ व्याख्या।",
      ],
      en: ["One-act play study focusing on dramatic dialogue, stage cues, and intergenerational themes."],
    },
    {
      code: "nep-14-ghar-ko-maya",
      title: "SEE Nep 14 Lesson: 'घरको माया' — मातृभूमि र पारिवारिक स्नेह",
      ne: [
        "**मूलभाव:** परदेश वा टाढा रहे पनि जन्मभूमि र परिवारप्रतिको अगाध मायाले मानिसलाई जरा र पहिचानसँग जोडिरहन्छ।",
        "**व्याकरण जोड:** अलङ्कार, भावविस्तार र वाक्य संश्लेषण।",
      ],
      en: ["Explores emotional attachment to home, heritage, and homeland."],
    },
    {
      code: "nep-15-gau-mathi-euta-kabita",
      title: "SEE Nep 15 Lesson: 'गाउँमाथि एउटा कविता' — ग्रामीण सौन्दर्य र लय",
      ne: [
        "**मूलभाव:** पहाडी-ग्रामीण जीवनको सरलता, प्रकृतिको काख र परिवर्तनको आकाङ्क्षालाई बिम्ब र प्रतीकमार्फत प्रस्तुत गरिएको कविता।",
        "**परीक्षा टिप:** काव्यांशको लय, बिम्ब पहिचान र ८०–१०० शब्दमा मूलभाव व्याख्या।",
      ],
      en: ["Poetic imagery study celebrating Nepali rural landscape, simplicity, and rural renewal."],
    },
  ];

  for (const guide of remainingLanguageSocialGuides) {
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

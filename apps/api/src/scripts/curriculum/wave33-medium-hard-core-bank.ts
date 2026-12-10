import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

/**
 * Wave 33 SEE Question Bank (16 MCQs): strengthens Medium/Hard coverage in SEE English, Nepali,
 * Social Studies, and Economics (4 each). Balanced 4a / 4b / 4c / 4d, 3 Easy / 6 Medium / 7 Hard.
 */
export const WAVE33_SEE_THIN_QUESTIONS: BankQuestionSpec[] = [
  // SEE English (4)
  {
    nodeCode: "eng-01-current-affairs",
    title: "SEE Bank W33 Eng 01: Subjunctive 'It is high time'",
    difficulty: 3,
    marks: 1,
    tags: ["see-english", "grammar", "tense"],
    ne: "`It is high time the municipality ____ the leaking water mains.` खाली ठाउँमा उपयुक्त क्रिया छान्नुहोस्:",
    en: "Choose the correct verb form: `It is high time the municipality ____ the leaking water mains.`",
    options: [
      { id: "a", ne: "`repairs`", en: "`repairs`" },
      { id: "b", ne: "`repaired`", en: "`repaired`" },
      { id: "c", ne: "`has repaired`", en: "`has repaired`" },
      { id: "d", ne: "`will repair`", en: "`will repair`" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`It is high time` पछि वर्तमान `repairs` होइन, पास्ट सिम्पल (V2) प्रयोग हुन्छ।",
        en: "`It is high time + subject` takes an unreal past V2 verb, not present simple.",
      },
      c: {
        ne: "पूर्ण वर्तमान `has repaired` ले अपेक्षित तात्कालिकता जनाउँदैन।",
        en: "Present perfect `has repaired` violates the idiomatic past-subjunctive rule.",
      },
      d: {
        ne: "भविष्यत् `will repair` यहाँ व्याकरणीय रूपमा अशुद्ध छ।",
        en: "Future `will repair` is ungrammatical after `It is high time + subject`.",
      },
    },
    explanation: {
      ne: "`It is high time + कर्ता` पछि कार्य तुरुन्तै हुनुपर्ने आशय व्यक्त गर्न V2 (`repaired`) प्रयोग गरिन्छ।",
      en: "`It is high time + subject` triggers a past-tense form (`repaired`) to express overdue action.",
    },
  },
  {
    nodeCode: "eng-05-science-experiment",
    title: "SEE Bank W33 Eng 02: Causative Verbs (Make vs Get)",
    difficulty: 4,
    marks: 1,
    tags: ["see-english", "grammar", "causative"],
    ne: "सही प्रेरणार्थक वाक्य छान्नुहोस् (`got` / `made` प्रयोग):",
    en: "Select the grammatically accurate causative sentence:",
    options: [
      {
        id: "a",
        ne: "`The teacher made the students to repeat the experiment.`",
        en: "`The teacher made the students to repeat the experiment.`",
      },
      {
        id: "b",
        ne: "`The teacher got the students repeat the experiment.`",
        en: "`The teacher got the students repeat the experiment.`",
      },
      {
        id: "c",
        ne: "`The teacher got the laboratory calibrated before inspection.`",
        en: "`The teacher got the laboratory calibrated before inspection.`",
      },
      {
        id: "d",
        ne: "`The teacher had the apparatus test twice.`",
        en: "`The teacher had the apparatus test twice.`",
      },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "Active `made + object` पछि `to` बिना V1 आउँछ (`repeat`, `to repeat` होइन)।",
        en: "`make + agent` takes a bare infinitive (`repeat`), not `to repeat`.",
      },
      b: {
        ne: "`get + agent` पछि `to + V1` आउनुपर्छ (`to repeat`)।",
        en: "`get + agent` requires a `to`-infinitive (`got the students to repeat`).",
      },
      d: {
        ne: "निर्जीव कर्म `apparatus` पछि V3 (`tested`) आउनुपर्छ।",
        en: "Passive `have + object` requires the past participle `tested`.",
      },
    },
    explanation: {
      ne: "`get + कर्म (the laboratory) + V3 (calibrated)` संरचना कर्मवाच्य प्रेरणार्थक रूपमा शुद्ध छ।",
      en: "`get + object + past participle` (`got the laboratory calibrated`) is the standard passive causative.",
    },
  },
  {
    nodeCode: "eng-07-cyber-security",
    title: "SEE Bank W33 Eng 03: Mixed Conditional & Modal Perfect",
    difficulty: 4,
    marks: 1,
    tags: ["see-english", "grammar", "conditional"],
    ne: "`Had users enabled two-factor authentication, their accounts ____ compromised yesterday.` सही रूप छान्नुहोस्:",
    en: "Complete the inverted third conditional: `Had users enabled two-factor authentication, their accounts ____ compromised yesterday.`",
    options: [
      { id: "a", ne: "`would not have been`", en: "`would not have been`" },
      { id: "b", ne: "`will not be`", en: "`will not be`" },
      { id: "c", ne: "`would not be`", en: "`would not be`" },
      { id: "d", ne: "`had not been`", en: "`had not been`" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "भूतकाल `yesterday` र `Had enabled` शर्तसँग `will` मिल्दैन।",
        en: "`will not be` fits Type 1 present/future conditionals, not past counterfactuals.",
      },
      c: {
        ne: "`yesterday` ले स्पष्ट भूतकालको परिणाम जनाएकाले `would have + V3` आवश्यक छ।",
        en: "`yesterday` specifies a completed past outcome requiring `would not have been`.",
      },
      d: {
        ne: "मुख्य वाक्यमा `had not been` प्रयोग हुँदैन, `would have` आउँछ।",
        en: "Result clauses of conditionals require modal `would`, not `had`.",
      },
    },
    explanation: {
      ne: "विपरीत भूतकालीन Type-3 शर्तवाचक (`Had + S + V3`) को परिणाम खण्डमा `would/could/might + have + V3` (कर्मवाच्यमा `have been + V3`) आउँछ।",
      en: "An inverted Type-3 conditional (`Had + S + V3`) pairs with `would not have been + V3` for a past passive outcome.",
    },
  },
  {
    nodeCode: "eng-11-ethics-morality",
    title: "SEE Bank W33 Eng 04: Reported Speech Question Word Order",
    difficulty: 2,
    marks: 1,
    tags: ["see-english", "grammar", "reported-speech"],
    ne: '`Rama asked me, "Why did you leave the meeting early?"` को सही अप्रत्यक्ष कथन कुन हो ?',
    en: 'Convert into indirect speech: `Rama asked me, "Why did you leave the meeting early?"`',
    options: [
      {
        id: "a",
        ne: "`Rama asked me why had I left the meeting early.`",
        en: "`Rama asked me why had I left the meeting early.`",
      },
      {
        id: "b",
        ne: "`Rama asked me why I left the meeting early?`",
        en: "`Rama asked me why I left the meeting early?`",
      },
      {
        id: "c",
        ne: "`Rama asked me that why I had left the meeting early.`",
        en: "`Rama asked me that why I had left the meeting early.`",
      },
      {
        id: "d",
        ne: "`Rama asked me why I had left the meeting early.`",
        en: "`Rama asked me why I had left the meeting early.`",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "अप्रत्यक्ष प्रश्नमा कर्ता (`I`) पछि मात्र सहायक क्रिया (`had`) आउँछ।",
        en: "Indirect questions use statement order (`why I had`), not inverted `why had I`.",
      },
      b: {
        ne: "Simple past `did leave` लाई Past perfect `had left` मा सार्नुपर्छ र प्रश्नचिह्न हट्छ।",
        en: "Backshift `did leave` -> `had left`, and replace `?` with a period.",
      },
      c: {
        ne: "WH-शब्द (`why`) अघि संयोजक `that` राखिँदैन।",
        en: "Never place `that` before a WH-clause in reported questions.",
      },
    },
    explanation: {
      ne: "अप्रत्यक्ष प्रश्नमा `WH + subject + had + V3.` क्रम र अन्तमा पूर्णविराम प्रयोग गरिन्छ।",
      en: "Indirect WH-questions keep statement word order (`why I had left`) and drop `did` and the question mark.",
    },
  },

  // SEE Nepali (4)
  {
    nodeCode: "nep-01-ujyalo-yatra",
    title: "SEE Bank W33 Nep 01: शब्दस्रोत — तत्सम र तद्भव पहिचान",
    difficulty: 3,
    marks: 1,
    tags: ["see-nepali", "byakaran", "shabda-srot"],
    ne: "तलका शब्दसमूहमध्ये **तत्सम (Sanskrit-derived unchanged)** शब्द मात्र रहेको समूह कुन हो ?",
    en: "Which group contains exclusively unchanged Sanskrit loanwords (**Tatsam** words in Nepali)?",
    options: [
      { id: "a", ne: "सूर्य, ज्ञान, अग्नि, राष्ट्र", en: "Surya, Gyan, Agni, Rashtra" },
      { id: "b", ne: "आगो, घाम, हात, दूध", en: "Aago, Gham, Haat, Dudh" },
      { id: "c", ne: "कलम, किताब, स्कुल, टिकट", en: "Kalam, Kitab, School, Ticket" },
      { id: "d", ne: "झ्याल, ढोका, कोदालो, डोको", en: "Jhyal, Dhoka, Kodalo, Doko" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "आगो (< अग्नि), हात (< हस्त), दूध (< दुग्ध) तद्भव शब्द हुन्।",
        en: "Aago, Haat, and Dudh evolved sound changes from Sanskrit and are Tadbhav.",
      },
      c: {
        ne: "कलम/किताब (अरबी–फारसी) र स्कुल/टिकट (अङ्ग्रेजी) आगन्तुक शब्द हुन्।",
        en: "Kalam, Kitab, School, and Ticket are foreign loanwords (Aagantuk).",
      },
      d: {
        ne: "झ्याल, डोको आदि मौलिक झर्रा वा देशीय नेपाली शब्द हुन्।",
        en: "Jhyal and Doko are indigenous Nepali/Deshaj vocabulary.",
      },
    },
    explanation: {
      ne: "संस्कृत भाषाबाट बिना परिवर्तन नेपालीमा भित्रिएका 'सूर्य, ज्ञान, अग्नि, राष्ट्र' तत्सम शब्द हुन्।",
      en: "Surya, Gyan, Agni, and Rashtra retain their original Sanskrit spelling and form (Tatsam).",
    },
  },
  {
    nodeCode: "nep-05-laxmi-prasad",
    title: "SEE Bank W33 Nep 02: कृदन्त र तद्धित प्रत्यय भेद",
    difficulty: 4,
    marks: 1,
    tags: ["see-nepali", "shabda-nirman", "pratyaya"],
    ne: "नाम, सर्वनाम वा विशेषणमा प्रत्यय लागेर बनेको **तद्धितान्त** शब्द तलकामध्ये कुन हो ?",
    en: "Which derived word below is formed by adding a suffix to a noun/adjective (**Taddhitant**, not a verb root)?",
    options: [
      { id: "a", ne: "पढाइ ($\\text{पढ्} + \\text{आइ}$)", en: "Padhai (padh + ai)" },
      { id: "b", ne: "लेखक ($\\text{लेख्} + \\text{अक}$)", en: "Lekhak (lekh + ak)" },
      { id: "c", ne: "मानवता ($\\text{मानव} + \\text{ता}$)", en: "Manavata (manav + ta)" },
      { id: "d", ne: "हँसाइ ($\\text{हँस्} + \\text{आइ}$)", en: "Hansai (hans + ai)" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "पढ् धातुमा आइ लाग्दा बन्ने 'पढाइ' कृदन्त शब्द हो।",
        en: "Padh is a verb root, making Padhai a Kridant (verbal derivative).",
      },
      b: {
        ne: "लेख् धातुबाट बनेको 'लेखक' पनि कृदन्त हो।",
        en: "Lekh is a verb root, so Lekhak is Kridant.",
      },
    },
    explanation: {
      ne: "'मानव' नाम शब्दमा 'ता' तद्धित प्रत्यय जोडिएर 'मानवता' तद्धितान्त भाववाचक नाम बनेको हो; बाँकी धातुबाट बनेका कृदन्त हुन्।",
      en: "Manav is a noun taking the suffix `-ta` to form Manavata (Taddhitant); the others attach to verb roots (Kridant).",
    },
  },
  {
    nodeCode: "nep-10-byabasayik-chithi",
    title: "SEE Bank W33 Nep 03: अज्ञात भूत र अभ्यस्त भूत पक्ष पहिचान",
    difficulty: 4,
    marks: 1,
    tags: ["see-nepali", "kaal-paksha", "verb-form"],
    ne: "'म सानो छँदा बिहानै नदी किनारमा दौडिन्थेँ।' वाक्य कुन काल र पक्षमा पर्दछ ?",
    en: "Identify the tense/aspect of: 'म सानो छँदा बिहानै नदी किनारमा दौडिन्थेँ' (Used to run in childhood).",
    options: [
      { id: "a", ne: "अपूर्ण भूत (Past Continuous)", en: "Past Continuous" },
      { id: "b", ne: "अभ्यस्त भूत (Past Habitual)", en: "Past Habitual (Abhyasta Bhoot)" },
      { id: "c", ne: "अज्ञात भूत (Unseen/Mirative Past)", en: "Unseen Past (Agyat Bhoot)" },
      { id: "d", ne: "पूर्ण भूत (Past Perfect)", en: "Past Perfect" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "अपूर्ण भूतमा 'दौडिँदै थिएँ' जस्तो रूप आउँछ।",
        en: "Past continuous would use `-dai thiye` (running at that moment).",
      },
      c: {
        ne: "अज्ञात भूतमा '-एछु / -एछन्' (जस्तै 'गएछु') प्रत्यय लाग्छ।",
        en: "Agyat Bhoot uses `-echha/-echhu` mirative suffixes.",
      },
    },
    explanation: {
      ne: "विगतको बानी वा दोहोरिने कार्य बुझाउने '-न्थेँ / -न्थ्यौ / -न्थ्यो' प्रत्यय **अभ्यस्त भूतकाल** को पहिचान हो।",
      en: "The `-nthen / -nthyo` suffix denotes a habitual action in the past (**Abhyasta Bhoot**).",
    },
  },
  {
    nodeCode: "nep-16-aayam",
    title: "SEE Bank W33 Nep 04: अकरण रूपान्तरण (Affirmative to Negative)",
    difficulty: 2,
    marks: 1,
    tags: ["see-nepali", "wakya-paribartan", "karan-akaran"],
    ne: "'तिमी सधैँ सत्य बोल्ने गर।' वाक्यको अर्थ नबदलिने वा व्याकरणसम्मत अकरण रूपान्तरण कुन हो ?",
    en: "What is the correct structural negative (Akaran) transformation of 'तिमी सधैँ सत्य बोल्ने गर'?",
    options: [
      { id: "a", ne: "तिमी सधैँ सत्य नबोल्ने गर।", en: "तिमी सधैँ सत्य नबोल्ने गर।" },
      { id: "b", ne: "तिमी कहिल्यै असत्य नबोल।", en: "तिमी कहिल्यै असत्य नबोल।" },
      { id: "c", ne: "तिमी कहिल्यै सत्य नबोल्ने गर।", en: "तिमी कहिल्यै सत्य नबोल्ने गर।" },
      { id: "d", ne: "तिमी सत्य बोल्दैनौ।", en: "तिमी सत्य बोल्दैनौ।" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "'सधैँ' सँग 'न' लगाएर आज्ञार्थ अर्थ बिगार्छ।",
        en: "Keeping 'always' with direct negation breaks natural Nepali syntax.",
      },
      d: {
        ne: "यो आज्ञार्थबाट सामान्य वर्तमानमा सर्यो, अर्थ र भाव दुवै बदलियो।",
        en: "That shifts the imperative mood into indicative present tense.",
      },
    },
    explanation: {
      ne: "अर्थ सुरक्षित राख्दै अकरण बनाउँदा 'सधैँ' -> 'कहिल्यै' र 'सत्य' -> 'असत्य' गरी क्रियामा 'न-' उपसर्ग राखिन्छ।",
      en: "Replacing 'always' -> 'never' (`कहिल्यै`) and 'truth' -> 'untruth' (`असत्य`) with `नबोल` preserves meaning while negating.",
    },
  },

  // SEE Social Studies (4)
  {
    nodeCode: "soc-04-social-problems",
    title: "SEE Bank W33 Soc 01: मानव बेचबिखन तथा ओसारपसार नियन्त्रण ऐन २०६४",
    difficulty: 3,
    marks: 1,
    tags: ["see-social", "law", "social-problems"],
    ne: "नेपालमा 'मानव बेचबिखन तथा ओसारपसार (नियन्त्रण) ऐन, २०६४' अन्तर्गत मान्छे किन्ने वा बेच्ने व्यक्तिलाई कति वर्षसम्म कैद र जरिवानाको व्यवस्था छ ?",
    en: "Under Nepal's Human Trafficking and Transportation (Control) Act 2064, what is the maximum imprisonment for buying or selling a person?",
    options: [
      { id: "a", ne: "५ वर्ष कैद र रु ५०,००० जरिवाना", en: "5 years imprisonment and Rs. 50,000 fine" },
      { id: "b", ne: "१० वर्ष कैद र रु १,००,००० जरिवाना", en: "10 years imprisonment and Rs. 100,000 fine" },
      { id: "c", ne: "२० वर्ष कैद र रु २,००,००० जरिवाना", en: "20 years imprisonment and Rs. 200,000 fine" },
      { id: "d", ne: "२ वर्ष कैद र रु २५,००० जरिवाना", en: "2 years imprisonment and Rs. 25,000 fine" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "५ वर्ष कैद मानव बेचबिखनजस्तो जघन्य अपराधको सजायभन्दा कम हो।",
        en: "5 years is far below the statutory penalty for buying/selling a human being.",
      },
      b: {
        ne: "१०–१५ वर्ष कैद शोषण उद्देश्यले ओसारपसारका अन्य कसुरमा लागू हुन्छ; प्रत्यक्ष खरिद–बिक्रीमा २० वर्ष तोकिएको छ।",
        en: "10–15 years applies to lesser trafficking offenses; direct sale/purchase carries 20 years.",
      },
    },
    explanation: {
      ne: "ऐनको दफा १५(१)(क) अनुसार मानिस किन्ने वा बेच्ने मुख्य कसुरदारलाई **२० वर्ष कैद र रु २,००,००० जरिवाना** हुने व्यवस्था छ।",
      en: "Section 15(1)(a) of the 2064 Act mandates **20 years imprisonment and a Rs. 200,000 fine** for buying or selling a person.",
    },
  },
  {
    nodeCode: "soc-05-civic-sense",
    title: "SEE Bank W33 Soc 02: सङ्घ, प्रदेश र स्थानीय तहको एकल तथा साझा अधिकार",
    difficulty: 4,
    marks: 1,
    tags: ["see-social", "constitution", "federalism"],
    ne: "नेपालको संविधान २०७२ को कुन अनुसूचीमा **स्थानीय तहको एकल अधिकार** र कुनमा **तीन तहको साझा अधिकार** उल्लेख छ ?",
    en: "In Nepal's Constitution 2072, which Schedules list **Local Level exclusive powers** and **Concurrent powers of Federation, Province & Local Level**?",
    options: [
      { id: "a", ne: "अनुसूची ५ र अनुसूची ७", en: "Schedule 5 and Schedule 7" },
      { id: "b", ne: "अनुसूची ८ र अनुसूची ९", en: "Schedule 8 and Schedule 9" },
      { id: "c", ne: "अनुसूची ६ र अनुसूची ८", en: "Schedule 6 and Schedule 8" },
      { id: "d", ne: "अनुसूची ७ र अनुसूची ९", en: "Schedule 7 and Schedule 9" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "अनुसूची ५ सङ्घको र ७ सङ्घ–प्रदेश साझा अधिकार हो।",
        en: "Schedule 5 is Federal exclusive, and Schedule 7 is Federal–Provincial concurrent.",
      },
      c: {
        ne: "अनुसूची ६ प्रदेशको एकल अधिकारसूची हो।",
        en: "Schedule 6 covers Provincial exclusive powers.",
      },
    },
    explanation: {
      ne: "संविधान २०७२ को अनुसूची ५ (सङ्घ), ६ (प्रदेश), ७ (सङ्घ+प्रदेश), **८ (स्थानीय तह एकल)** र **९ (सङ्घ+प्रदेश+स्थानीय साझा)** मा विभाजन गरिएको छ।",
      en: "Schedule 8 lists the 22 exclusive Local Level powers, while Schedule 9 lists the 15 concurrent powers shared by all three tiers.",
    },
  },
  {
    nodeCode: "soc-06-our-earth",
    title: "SEE Bank W33 Soc 03: दक्षिण अमेरिका, अफ्रिका र अक्षक-देशान्तर समय गणना",
    difficulty: 5,
    marks: 1,
    tags: ["see-social", "geography", "time-zone"],
    ne: "यदि ग्रीनविच मानक समय ($0^\\circ$) मा मध्यान्ह १२:०० बजेको छ भने **$86^\\circ 15'$ पूर्वी देशान्तर** मा आधारित नेपाल मानक समय (NPT) कति बजेको हुन्छ ?",
    en: "If GMT ($0^\\circ$) reads 12:00 noon, what is Nepal Standard Time (NPT), based on **$86^\\circ 15'\\text{ E}$**?",
    options: [
      { id: "a", ne: "बेलुका ५:४५ बजे", en: "5:45 PM" },
      { id: "b", ne: "बिहान ६:१५ बजे", en: "6:15 AM" },
      { id: "c", ne: "बेलुका ५:३० बजे", en: "5:30 PM" },
      { id: "d", ne: "बेलुका ६:०० बजे", en: "6:00 PM" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "पूर्व देशान्तरमा समय अगाडि हुन्छ, पछाडि होइन।",
        en: "East longitudes are ahead of GMT, not behind.",
      },
      c: {
        ne: "५:३० ($+5\\text{h }30\\text{m}$) त भारतको मानक समय ($82^\\circ 30'\\text{ E}$) हो, नेपालको होइन।",
        en: "+5:30 is Indian Standard Time ($82^\\circ 30'\\text{ E}$); Nepal uses $86^\\circ 15'\\text{ E}$.",
      },
    },
    explanation: {
      ne: "हरेक $1^\\circ$ देशान्तरमा $4\\text{ मिनेट}$ र $15'$ मा $1\\text{ मिनेट}$ फरक पर्ने भएकाले $86\\times 4 + 1 = 345\\text{ मिनेट} = 5\\text{ घण्टा } 45\\text{ मिनेट}$ अगाडि अर्थात् **५:४५ बजे** हुन्छ।",
      en: "At $4\\text{ min}$ per degree and $1\\text{ min}$ per $15'$, $86^\\circ 15'\\text{ E} = 345\\text{ min} = +5\\text{h }45\\text{m}$, giving 5:45 PM.",
    },
  },
  {
    nodeCode: "soc-09-international-relations",
    title: "SEE Bank W33 Soc 04: संयुक्त राष्ट्रसङ्घ सुरक्षा परिषद् भिटो अधिकार",
    difficulty: 2,
    marks: 1,
    tags: ["see-social", "uno", "international-relations"],
    ne: "संयुक्त राष्ट्रसङ्घको सुरक्षा परिषद् (UN Security Council) मा कति जना सदस्य रहन्छन् र भिटो (Veto) अधिकार कसलाई हुन्छ ?",
    en: "How many total members serve on the UN Security Council, and who holds Veto power?",
    options: [
      { id: "a", ne: "५४ सदस्य (सभामुखलाई भिटो)", en: "54 members (chair holds veto)" },
      { id: "b", ne: "१० सदस्य (५ स्थायी र ५ अस्थायी)", en: "10 members (5 permanent and 5 non-permanent)" },
      { id: "c", ne: "१५ सदस्य (सबै १५ सदस्यलाई भिटो)", en: "15 members (all 15 hold veto)" },
      {
        id: "d",
        ne: "१५ सदस्य (५ स्थायीलाई मात्र भिटो)",
        en: "15 members (only the 5 permanent members hold veto)",
      },
    ],
    correct: "d",
    whyWrong: {
      b: {
        ne: "अस्थायी सदस्य ५ होइन, २ वर्षे कार्यकालका १० जना हुन्छन्।",
        en: "There are 10 non-permanent members elected for 2-year terms, not 5.",
      },
      c: {
        ne: "भिटो अधिकार ५ स्थायी सदस्य (USA, UK, France, Russia, China) सँग मात्र सीमित छ।",
        en: "Only the P5 (USA, UK, France, Russia, China) hold veto power.",
      },
    },
    explanation: {
      ne: "सुरक्षा परिषद्मा ५ स्थायी (P5, भिटो अधिकारसहित) र १० अस्थायी गरी कुल **१५ सदस्य** हुन्छन्।",
      en: "The UN Security Council comprises 15 members: 5 permanent veto-holding members and 10 elected non-permanent members.",
    },
  },

  // SEE Economics (4)
  {
    nodeCode: "econ-02-microeconomics",
    title: "SEE Bank W33 Econ 01: सीमान्त लागत ($MC$) र औसत लागत ($AC$) सम्बन्ध",
    difficulty: 5,
    marks: 1,
    tags: ["see-economics", "cost-curves", "calculus"],
    ne: "यदि कुल लागत फलन $TC = Q^3 - 6Q^2 + 30Q$ छ भने औसत लागत $AC$ न्यूनतम हुने उत्पादन मात्रा $Q$ कति हो ?",
    en: "Given the total cost function $TC = Q^3 - 6Q^2 + 30Q$, at what output $Q$ is Average Cost ($AC$) minimized?",
    options: [
      { id: "a", ne: "$Q = 2$ एकाइ", en: "$Q = 2$ units" },
      { id: "b", ne: "$Q = 6$ एकाइ", en: "$Q = 6$ units" },
      { id: "c", ne: "$Q = 3$ एकाइ", en: "$Q = 3$ units" },
      { id: "d", ne: "$Q = 4$ एकाइ", en: "$Q = 4$ units" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$Q=2$ मा $MC = 18 < AC = 22$ हुने भएकाले $AC$ अझै घट्दै गरेको हुन्छ।",
        en: "At $Q=2$, $MC=18 < AC=22$, so $AC$ is still falling.",
      },
      b: {
        ne: "$2Q - 6 = 0$ बाट $Q = 3$ आउँछ, $6$ होइन।",
        en: "Setting $\\frac{d(AC)}{dQ} = 2Q - 6 = 0$ gives $Q = 3$, not $6$.",
      },
    },
    explanation: {
      ne: "$AC = \\frac{TC}{Q} = Q^2 - 6Q + 30$। न्यूनतम विन्दुमा $\\frac{d(AC)}{dQ} = 2Q - 6 = 0 \\implies Q = 3$ एकाइ (जहाँ $AC = MC = 21$ हुन्छ)।",
      en: "$AC = Q^2 - 6Q + 30$. Minimizing gives $\\frac{d(AC)}{dQ} = 2Q - 6 = 0 \\implies Q = 3$ (where $AC = MC = 21$).",
    },
  },
  {
    nodeCode: "econ-03-macroeconomics",
    title: "SEE Bank W33 Econ 02: पूर्ण प्रतिस्पर्धा बनाम एकाधिकार (MR वक्र)",
    difficulty: 3,
    marks: 1,
    tags: ["see-economics", "market-structure", "monopoly"],
    ne: "पूर्ण प्रतिस्पर्धा (Perfect Competition) र एकाधिकार (Monopoly) बजारमा औसत आय ($AR$) र सीमान्त आय ($MR$) बीच के भिन्नता हुन्छ ?",
    en: "How do the Average Revenue ($AR$) and Marginal Revenue ($MR$) curves differ between Perfect Competition and Monopoly?",
    options: [
      {
        id: "a",
        ne: "पूर्ण प्रतिस्पर्धामा $P = AR = MR$ तेर्सो हुन्छ; एकाधिकारमा $MR$ वक्र $AR$ को तल आधी ढलानमा झर्छ",
        en: "Under competition $P = AR = MR$ is horizontal; under monopoly $MR$ lies below $AR$ at twice its downward slope",
      },
      {
        id: "b",
        ne: "एकाधिकारमा $MR$ र $AR$ एउटै तेर्सो रेखा हुन्छ",
        en: "Under monopoly $MR$ equals $AR$ horizontally",
      },
      {
        id: "c",
        ne: "दुवै बजारमा $MR$ सधैँ $AR$ भन्दा माथि हुन्छ",
        en: "$MR$ lies above $AR$ in both markets",
      },
      {
        id: "d",
        ne: "एकाधिकारमा $MR$ कहिल्यै शून्य वा ऋणात्मक हुँदैन",
        en: "In monopoly $MR$ can never be zero or negative",
      },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "मूल्यस्थिरता पूर्ण प्रतिस्पर्धामा मात्र हुन्छ; एकाधिकारवादीले बढी बेच्न मूल्य घटाउनुपर्छ।",
        en: "Constant price ($AR=MR$) holds only for competitive price-takers.",
      },
      d: {
        ne: "माङ्ग लोच $|e| < 1$ हुने क्षेत्रमा एकाधिकारको $MR$ ऋणात्मक हुन्छ।",
        en: "$MR$ becomes negative in the inelastic portion ($|e| < 1$) of demand.",
      },
    },
    explanation: {
      ne: "रेखीय माङ्ग वक्र $P = a - bQ$ मा $AR = a - bQ$ तर $MR = a - 2bQ$ भएकाले एकाधिकारमा $MR$ वक्र $AR$ को ठीक आधा दुरीमा तल झर्छ।",
      en: "For a competitive firm price is fixed ($P=AR=MR$). For a monopolist facing $P = a - bQ$, $MR = a - 2bQ$ sits strictly below $AR$ with twice the slope.",
    },
  },
  {
    nodeCode: "econ-05-nepal-economy",
    title: "SEE Bank W33 Econ 03: प्रत्यक्ष कर बनाम अप्रत्यक्ष कर र मूल्य अभिवृद्धि कर (VAT)",
    difficulty: 3,
    marks: 1,
    tags: ["see-economics", "public-finance", "vat"],
    ne: "नेपालमा लागू मूल्य अभिवृद्धि कर (VAT १३%) कुन प्रकारको कर हो र यसमा 'कर भार (Tax Shifting)' कसरी हुन्छ ?",
    en: "What category of tax is Nepal's $13\\%$ Value Added Tax (VAT), and how does its tax incidence work?",
    options: [
      {
        id: "a",
        ne: "प्रत्यक्ष कर, जसको भार उत्पादकले नै भोग्छ",
        en: "Direct tax borne entirely by the producer",
      },
      {
        id: "b",
        ne: "प्रगतिशील सम्पत्ति कर",
        en: "Progressive property tax",
      },
      {
        id: "c",
        ne: "आयात भन्सारमा मात्र लाग्ने शुल्क",
        en: "Tariff charged strictly on imports only",
      },
      {
        id: "d",
        ne: "अप्रत्यक्ष कर, जसको वास्तविक भार मूल्यमार्फत अन्तिम उपभोक्तामा सरिन्छ",
        en: "Indirect tax whose final burden is shifted forward to the consumer",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "उत्पादक/बिक्रेताले दर्ता भई Input Credit कटाएर कर सङ्कलन मात्र गर्छन्, अन्तिम भार उपभोक्तामा पर्छ।",
        en: "Registered sellers collect VAT via input-tax credits; final burden shifts to consumers.",
      },
      c: {
        ne: "VAT आन्तरिक उत्पादन, सेवा र आयात तीनै तहका मूल्य अभिवृद्धिमा लाग्छ।",
        en: "VAT applies across domestic production, distribution, services, and imports.",
      },
    },
    explanation: {
      ne: "VAT मा कर तिर्ने दायित्व (Impact) व्यवसायीमा तर वास्तविक भार (Incidence) उपभोक्तामा पर्ने भएकाले यो **अप्रत्यक्ष कर** हो।",
      en: "Because VAT's statutory point of collection sits with businesses while its economic burden is shifted forward to end buyers, it is an **indirect tax**.",
    },
  },
  {
    nodeCode: "econ-06-quantitative",
    title: "SEE Bank W33 Econ 04: लास्पेयर्स मूल्य सूचकाङ्क (Laspeyres Index) गणना",
    difficulty: 4,
    marks: 1,
    tags: ["see-economics", "statistics", "index-numbers"],
    ne: "यदि आधार वर्षको परिमाणमा मूल्याङ्कन गर्दा $\\sum p_0 q_0 = 200$ र चालू वर्षको मूल्यमा $\\sum p_1 q_0 = 250$ भए लास्पेयर्स मूल्य सूचकाङ्क ($P_{01}$) कति हुन्छ ?",
    en: "Given $\\sum p_0 q_0 = 200$ and $\\sum p_1 q_0 = 250$, compute the **Laspeyres Price Index ($P_{01}$)**.",
    options: [
      { id: "a", ne: "$80$", en: "$80$" },
      { id: "b", ne: "$120$", en: "$120$" },
      { id: "c", ne: "$150$", en: "$150$" },
      { id: "d", ne: "$125$", en: "$125$" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$\\frac{200}{250}\\times 100 = 80$ हर र अंश उल्ट्याउँदा आउँछ।",
        en: "$80$ inverts the ratio ($p_0 q_0 / p_1 q_0$).",
      },
      b: {
        ne: "$50/200 = 25\\%$ वृद्धि हो, $20\\%$ होइन।",
        en: "An increase of $50$ over base $200$ is $+25\\%$, not $+20\\%$.",
      },
    },
    explanation: {
      ne: "$P_{01}^L = \\frac{\\sum p_1 q_0}{\\sum p_0 q_0} \\times 100 = \\frac{250}{200} \\times 100 = 125$।",
      en: "Laspeyres index uses base quantities $q_0$: $P_{01}^L = \\frac{250}{200} \\times 100 = 125$.",
    },
  },
];

/**
 * Wave 33 NEB Class 11 Question Bank (16 MCQs): expands Medium/Hard pools in Bio, CS, Account,
 * Economics, English, and Nepali. Balanced 4a / 4b / 4c / 4d, 3 Easy / 7 Medium / 6 Hard.
 */
export const WAVE33_NEB11_THIN_QUESTIONS: BankQuestionSpec[] = [
  // Biology (3)
  {
    nodeCode: "c11-bio-botany",
    title: "NEB 11 Bank W33 Bio 01: Meiosis Prophase I — Crossing Over Stage",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "biology", "meiosis"],
    ne: "अर्धसूत्री विभाजनको Prophase-I अन्तर्गत **Crossing over** र **Chiasmata स्पष्ट देखिने** उप-चरणहरू क्रमशः कुन हुन् ?",
    en: "In Meiosis Prophase-I, during which substages do **crossing over** and **chiasmata terminalization** occur respectively?",
    options: [
      { id: "a", ne: "Zygotene र Leptotene", en: "Zygotene and Leptotene" },
      { id: "b", ne: "Pachytene र Diplotene/Diakinesis", en: "Pachytene and Diplotene/Diakinesis" },
      { id: "c", ne: "Leptotene र Pachytene", en: "Leptotene and Pachytene" },
      { id: "d", ne: "Diplotene र Zygotene", en: "Diplotene and Zygotene" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "Zygotene मा Synapsis हुन्छ, Crossing over होइन।",
        en: "Zygotene is chromosome pairing (synapsis); crossing over happens next.",
      },
      c: {
        ne: "Leptotene मा क्रोमोजोम केवल पातलो धागोजस्तो सङ्कुचित हुन्छ।",
        en: "Leptotene is merely chromosome condensation, prior to synapsis.",
      },
    },
    explanation: {
      ne: "**Pachytene** मा non-sister chromatids बीच Crossing over (Recombinase) हुन्छ र **Diplotene/Diakinesis** मा Chiasmata प्रस्ट र अन्त्यतिर सरिन्छ।",
      en: "Crossing over takes place at **Pachytene**; X-shaped chiasmata become distinct in **Diplotene** and terminalize in **Diakinesis**.",
    },
  },
  {
    nodeCode: "c11-bio-botany",
    title: "NEB 11 Bank W33 Bio 02: Solanaceae Floral Formula & Placentation",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "biology", "taxonomy"],
    ne: "Solanaceae कुल (जस्तै आलु/टमाटर) को अण्डाशयमा **swollen placenta** र तिरछो विभाजनसहित कुन प्रकारको Placentation पाइन्छ ?",
    en: "Which placentation with an obliquely placed ovary and swollen placenta characterizes the family Solanaceae?",
    options: [
      { id: "a", ne: "Basal placentation", en: "Basal placentation" },
      { id: "b", ne: "Free-central placentation", en: "Free-central placentation" },
      { id: "c", ne: "Axile placentation", en: "Axile placentation" },
      { id: "d", ne: "Marginal placentation", en: "Marginal placentation" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "Basal placentation Compositae (Asteraceae) मा पाइन्छ।",
        en: "Basal placentation is typical of Asteraceae, not Solanaceae.",
      },
      d: {
        ne: "Marginal placentation Fabaceae/Leguminosae (केराउ) मा हुन्छ।",
        en: "Marginal placentation belongs to Fabaceae pods.",
      },
    },
    explanation: {
      ne: "Solanaceae मा द्विकार्पेलरी, सिन्कार्पस, सुपीरियर अण्डाशय तिरछो (oblique) भई फूलेको प्लासेन्टामा **Axile placentation** पाइन्छ।",
      en: "Solanaceae flowers possess a bicarpellary, syncarpous, superior ovary tilted obliquely with a swollen **axile** placenta.",
    },
  },
  {
    nodeCode: "c11-bio-zoology",
    title: "NEB 11 Bank W33 Bio 03: Earthworm Septal Nephridia Function",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "biology", "earthworm"],
    ne: "गँड्यौला (*Pheretima posthuma*) को कुन नेफ्रिडिया जोडी आन्द्रामा खुल्ने (Enteronephric) भई पानी संरक्षणमा सघाउँछ ?",
    en: "Which nephridia in *Pheretima* are **enteronephric** (discharging into the gut to conserve water)?",
    options: [
      { id: "a", ne: "Integumentary nephridia मात्र", en: "Integumentary nephridia only" },
      { id: "b", ne: "Septal र Pharyngeal nephridia", en: "Septal and Pharyngeal nephridia" },
      { id: "c", ne: "Pharyngeal nephridia मात्र", en: "Pharyngeal nephridia only" },
      { id: "d", ne: "Exonephric nephridia मात्र", en: "Exonephric nephridia" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "Integumentary nephridia शरीरको भित्ताबाहिर खुल्छन् (Exonephric)।",
        en: "Integumentary nephridia open directly outside via body wall pores (exonephric).",
      },
      c: {
        ne: "Septal nephridia पनि Supra-intestinal excretory duct मार्फत आन्द्रामा खुल्छन्।",
        en: "Septal nephridia also drain into the intestine via septal excretory canals.",
      },
    },
    explanation: {
      ne: "Septal (खण्ड १५ पछि) र Pharyngeal (खण्ड ४–६) दुवै **Enteronephric** हुन् जसले युरिया आन्द्रामा पठाई पानी पुनः सोस्न मद्दत गर्छन्।",
      en: "Both **Septal** and **Pharyngeal** nephridia discharge wastes into the alimentary canal (enteronephric) to reabsorb water.",
    },
  },

  // Computer Science (3)
  {
    nodeCode: "c11-comp-system-logic",
    title: "NEB 11 Bank W33 Comp 01: 8-bit 2's Complement Signed Representation",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "computer", "number-system"],
    ne: "8-बिट **2's complement** प्रणालीमा दशमलव सङ्ख्या **$-18$** को बाइनरी रूप के हुन्छ ?",
    en: "What is the 8-bit **2's complement** representation of decimal **$-18$**?",
    options: [
      { id: "a", ne: "`11101110`", en: "`11101110`" },
      { id: "b", ne: "`11101101`", en: "`11101101`" },
      { id: "c", ne: "`10010010`", en: "`10010010`" },
      { id: "d", ne: "`00010010`", en: "`00010010`" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`11101101` त 1's complement मात्र हो; 2's complement का लागि १ जोड्नुपर्छ।",
        en: "`11101101` is 1's complement; add `1` to get 2's complement.",
      },
      c: {
        ne: "`10010010` Sign-magnitude रूप हो, 2's complement होइन।",
        en: "`10010010` is sign-magnitude representation.",
      },
    },
    explanation: {
      ne: "$+18 = \\texttt{00010010}_2$ -> 1's comp $= \\texttt{11101101}$ -> $+1 = \\texttt{11101110}_2$।",
      en: "$+18 = \\texttt{00010010}$; invert bits to $\\texttt{11101101}$ and add $1$ to get $\\texttt{11101110}$.",
    },
  },
  {
    nodeCode: "c11-comp-system-logic",
    title: "NEB 11 Bank W33 Comp 02: Boolean Consensus / Absorption Law",
    difficulty: 5,
    marks: 1,
    tags: ["neb-11", "computer", "boolean-algebra"],
    ne: "बुलियन अभिव्यक्ति $F = A + \\bar{A}B + A\\bar{B}$ लाई सरल बनाउँदा के परिणाम आउँछ ?",
    en: "Simplify the Boolean expression $F = A + \\bar{A}B + A\\bar{B}$.",
    options: [
      { id: "a", ne: "$A$", en: "$A$" },
      { id: "b", ne: "$B$", en: "$B$" },
      { id: "c", ne: "$A + B$", en: "$A + B$" },
      { id: "d", ne: "$1$", en: "$1$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$A=0, B=1$ हुँदा $\\bar{A}B = 1$ हुने भएकाले $F$ को मान $1$ आउँछ तर $A=0$ हुन्छ।",
        en: "When $A=0, B=1$, $\\bar{A}B = 1$, so $F \\neq A$.",
      },
      d: {
        ne: "$A=0, B=0$ हुँदा सबै पद शून्य हुने भएकाले $F=0$ आउँछ, $1$ होइन।",
        en: "When $A=0, B=0$, all three terms are $0$.",
      },
    },
    explanation: {
      ne: "Absorption नियमले $A + A\\bar{B} = A$, अनि $A + \\bar{A}B = (A+\\bar{A})(A+B) = 1\\cdot(A+B) = A + B$।",
      en: "First $A + A\\bar{B} = A$ (absorption), leaving $A + \\bar{A}B = (A + \\bar{A})(A + B) = A + B$.",
    },
  },
  {
    nodeCode: "c11-comp-c-web",
    title: "NEB 11 Bank W33 Comp 03: C Array Passing & `continue` Loop Flow",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "computer", "c-programming"],
    ne: 'C कोड: `int s=0; for(int i=1;i<=5;i++){ if(i%2==0) continue; s+=i; } printf("%d", s);` ले के प्रिन्ट गर्छ ?',
    en: 'What does the C loop print: `int s=0; for(int i=1;i<=5;i++){ if(i%2==0) continue; s+=i; } printf("%d", s);`?',
    options: [
      { id: "a", ne: "`15`", en: "`15`" },
      { id: "b", ne: "`6`", en: "`6`" },
      { id: "c", ne: "`4`", en: "`4`" },
      { id: "d", ne: "`9`", en: "`9`" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`continue` ले जोड अङ्क $2, 4$ लाई जोड्नुअघि नै अर्को पुनरावृत्तिमा पठाउँछ।",
        en: "`continue` skips `s += i` whenever `i` is even, so it won't sum all 5 values.",
      },
      b: {
        ne: "$6$ त जोड अङ्कहरू ($2+4$) को मात्र योगफल हो।",
        en: "$6$ is the sum of the skipped even numbers ($2+4$).",
      },
    },
    explanation: {
      ne: "`i=2, 4` मा `continue` ले तलको कथन छल्छ; अतः बिजोर अङ्क $1 + 3 + 5 = 9$ मात्र `s` मा जोडिन्छ।",
      en: "`continue` skips even `i` values (2 and 4), so `s` sums the odd numbers $1 + 3 + 5 = 9$.",
    },
  },

  // Accountancy (3)
  {
    nodeCode: "c11-acc-principles",
    title: "NEB 11 Bank W33 Acc 01: Conservatism (Prudence) Convention",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "accountancy", "gaap"],
    ne: "'सम्भावित नोक्सानका लागि जगेडा (Provision) राख्ने तर प्राप्त नभएको अनुमानित नाफा नदेखाउने' कुन लेखाङ्कन अवधारणा हो ?",
    en: "Under which accounting convention are Closing Stock valued at 'cost or NRV whichever is lower' and Provisions made for doubtful debts?",
    options: [
      { id: "a", ne: "स्थिरता सिद्धान्त (Consistency)", en: "Consistency Principle" },
      {
        id: "b",
        ne: "रूढिवादिता / सतर्कता (Conservatism / Prudence)",
        en: "Conservatism / Prudence Convention",
      },
      { id: "c", ne: "भौतिकता अवधारणा (Materiality)", en: "Materiality Convention" },
      { id: "d", ne: "व्यावसायिक एकाइ (Business Entity)", en: "Business Entity Concept" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "Consistency ले हरेक वर्ष एउटै लेखाविधि अपनाउन सल्लाह दिन्छ।",
        en: "Consistency requires using the same accounting policies across periods.",
      },
      d: {
        ne: "Business Entity ले मालिक र व्यवसायलाई अलग एकाइ मान्छ।",
        en: "Business Entity separates owner transactions from the firm.",
      },
    },
    explanation: {
      ne: "**Conservatism (Prudence)** ले 'भविष्यका नोक्सानको अनुमान गर तर नाफा प्राप्त नभई अभिलेख नगर' भन्दछ।",
      en: "**Conservatism (Prudence)** states: anticipate all probable losses, record no unrealized profits.",
    },
  },
  {
    nodeCode: "c11-acc-adjustments",
    title: "NEB 11 Bank W33 Acc 02: Provision for Doubtful Debts Net Adjustment",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "accountancy", "adjustments"],
    ne: "ट्रायल ब्यालेन्समा Debtors रु ८०,००० र पुरानो Provision रु २,००० छ। नयाँ Provision **५%** राख्ने निर्णय भए P&L A/c को Debit मा कति रकम चढ्छ ?",
    en: "Trial Balance shows Debtors Rs. $80{,}000$ and Old Provision Rs. $2{,}000$. If New Provision is $5\\%$ of Debtors, what net amount is debited to P&L A/c?",
    options: [
      { id: "a", ne: "रु ४,०००", en: "Rs. $4{,}000$" },
      { id: "b", ne: "रु ६,०००", en: "Rs. $6{,}000$" },
      { id: "c", ne: "रु २,०००", en: "Rs. $2{,}000$" },
      { id: "d", ne: "रु १,०००", en: "Rs. $1{,}000$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "रु ४,००० जम्मा नयाँ जगेडा हो; त्यसबाट पुरानो जगेडा रु २,००० घटाउनुपर्छ।",
        en: "Rs. $4{,}000$ is the total closing balance required; subtract Old Provision Rs. $2{,}000$.",
      },
      b: {
        ne: "पुरानो Provision जोड्ने होइन, घटाउने गरिन्छ।",
        en: "Old provision reduces the new P&L charge rather than adding to it.",
      },
    },
    explanation: {
      ne: "नयाँ Provision $= 80{,}000 \\times 5\\% = \\text{रु } 4{,}000$। P&L मा चढ्ने रकम $= \\text{New} - \\text{Old} = 4{,}000 - 2{,}000 = \\text{रु } 2{,}000$।",
      en: "New Provision $= 5\\%$ of $80{,}000 = 4{,}000$; net charge to P&L $= 4{,}000 - 2{,}000 = \\text{Rs. } 2{,}000$.",
    },
  },
  {
    nodeCode: "c11-acc-adjustments",
    title: "NEB 11 Bank W33 Acc 03: Two-Sided vs Suspense-Clearing Error",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "accountancy", "rectification"],
    ne: "रामलाई रु ५,००० को उधारो बिक्री Sales Book बाट पूर्णतः छुटेको (Error of Complete Omission) छ भने त्यसले Trial Balance मा कस्तो असर गर्छ ?",
    en: "If a credit sale of Rs. $5{,}000$ to Ram was completely omitted from the Sales Book, how does it affect the Trial Balance?",
    options: [
      { id: "a", ne: "Debit पक्ष रु ५,००० ले बढी हुन्छ", en: "Debit column exceeds by Rs. $5{,}000$" },
      { id: "b", ne: "Credit पक्ष रु ५,००० ले कम हुन्छ", en: "Credit column is short by Rs. $5{,}000$" },
      { id: "c", ne: "Suspense A/c खोल्नुपर्छ", en: "Forces opening a Suspense Account" },
      {
        id: "d",
        ne: "Trial Balance दुवै तर्फ बराबर मिल्छ (प्रभावित हुँदैन)",
        en: "Trial Balance still agrees (two-sided error)",
      },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "पूर्ण लोप हुँदा Debit (Ram) र Credit (Sales) दुवैमा अभिलेख नभएकाले असन्तुलन आउँदैन।",
        en: "Complete omission omits both debit and credit entries equally.",
      },
      c: {
        ne: "Suspense A/c त एकपक्षीय त्रुटि (Trial Balance नमिलेमा) मा मात्र खोलिन्छ।",
        en: "Suspense Account is opened only for one-sided errors causing a Trial Balance mismatch.",
      },
    },
    explanation: {
      ne: "Error of Complete Omission दुईपक्षीय त्रुटि हो जसले Debit र Credit दुवै समान राशिले छुटाउँछ, अतः Trial Balance मिल्दछ।",
      en: "Complete omission misses both the debit (Ram) and credit (Sales) sides equally, so the Trial Balance totals remain matched.",
    },
  },

  // Economics (3)
  {
    nodeCode: "c11-eco-micro",
    title: "NEB 11 Bank W33 Econ 01: Price Elasticity of Demand Numerical",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "economics", "elasticity"],
    ne: "जब मूल्य रु २० बाट घटेर रु १६ हुन्छ र माङ्ग परिमाण १०० बाट बढेर १३० एकाइ हुन्छ, माङ्गको मूल्य लोच $|E_p|$ कति हुन्छ ?",
    en: "When price falls from Rs. $20$ to Rs. $16$ and quantity demanded rises from $100$ to $130$ units, compute price elasticity $|E_p|$ (proportionate method).",
    options: [
      { id: "a", ne: "$1.5$ (लोचदार माङ्ग)", en: "$1.5$ (Relatively elastic)" },
      { id: "b", ne: "$0.67$ (कम लोचदार)", en: "$0.67$ (Relatively inelastic)" },
      { id: "c", ne: "$1.0$ (एकाइ लोचदार)", en: "$1.0$ (Unitary elastic)" },
      { id: "d", ne: "$2.5$ (उच्च लोचदार)", en: "$2.5$ (Highly elastic)" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$0.67 = \\frac{1}{1.5}$ सूत्र उल्टो राख्दा आउँछ।",
        en: "$0.67$ results from inverting $\\%\\Delta P / \\%\\Delta Q$.",
      },
      d: {
        ne: "माङ्गमा ३०% वृद्धि र मूल्यमा २०% ह्रास छ, ३०/२० = १.५ हुन्छ।",
        en: "$+30\\%$ change in Q divided by $-20\\%$ change in P equals $1.5$, not $2.5$.",
      },
    },
    explanation: {
      ne: "$|E_p| = \\left|\\frac{\\Delta Q}{\\Delta P}\\cdot\\frac{P}{Q}\\right| = \\left|\\frac{30}{-4}\\cdot\\frac{20}{100}\\right| = 1.5$।",
      en: "$|E_p| = \\frac{\\%\\Delta Q}{|\\%\\Delta P|} = \\frac{30\\%}{20\\%} = 1.5$.",
    },
  },
  {
    nodeCode: "c11-eco-micro",
    title: "NEB 11 Bank W33 Econ 02: Marginal Rate of Substitution (MRS) on Indifference Curve",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "economics", "utility"],
    ne: "तटस्थता वक्र (Indifference Curve) मूलबिन्दुतर्फ **Convex** किन हुन्छ ?",
    en: "Why is a standard Indifference Curve **convex** toward the origin?",
    options: [
      { id: "a", ne: "सीमान्त उपयोगिता बढ्दै जाने हुनाले", en: "Because marginal utility increases indefinitely" },
      {
        id: "b",
        ne: "घट्दो सीमान्त प्रतिस्थापन दर (Diminishing $MRS_{XY}$) का कारणले",
        en: "Because of Diminishing Marginal Rate of Substitution ($MRS_{XY}$)",
      },
      { id: "c", ne: "उपभोक्ताको आय निरन्तर बढ्नाले", en: "Because consumer income continuously grows" },
      {
        id: "d",
        ne: "दुवै वस्तु पूर्ण विकल्प (Perfect substitutes) हुनाले",
        en: "Because both goods are perfect substitutes",
      },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "उपभोग बढ्दा सीमान्त उपयोगिता घट्दै जान्छ, बढ्दैन।",
        en: "Diminishing marginal utility—not increasing utility—underlies convex preferences.",
      },
      d: {
        ne: "पूर्ण विकल्प वस्तुको IC सिधा रेखा हुन्छ, Convex होइन।",
        en: "Perfect substitutes yield a straight downward line (constant MRS), not convex.",
      },
    },
    explanation: {
      ne: "वस्तु $X$ को मात्रा बढाउँदै जाँदा उपभोक्ता $X$ को थप १ एकाइका लागि त्याग्न तयार हुने $Y$ को मात्रा ($MRS_{XY} = -\\frac{\\Delta Y}{\\Delta X}$) घट्दै जाने हुनाले IC मूलबिन्दुतर्फ Convex हुन्छ।",
      en: "Because a consumer sacrifices fewer units of $Y$ for each extra unit of $X$ (**Diminishing MRS**), the slope flattens moving rightward, making the IC convex to the origin.",
    },
  },
  {
    nodeCode: "c11-eco-macro-nepal",
    title: "NEB 11 Bank W33 Econ 03: GDP Deflator & Real GDP Relation",
    difficulty: 5,
    marks: 1,
    tags: ["neb-11", "economics", "national-income"],
    ne: "यदि मौद्रिक (Nominal) GDP रु २,४०० अर्ब र वास्तविक (Real) GDP रु २,००० अर्ब भए **GDP Deflator** कति हुन्छ ?",
    en: "If Nominal GDP is Rs. $2{,}400$ billion and Real GDP is Rs. $2{,}000$ billion, what is the **GDP Deflator**?",
    options: [
      { id: "a", ne: "$83.3$", en: "$83.3$" },
      { id: "b", ne: "$140$", en: "$140$" },
      { id: "c", ne: "$120$", en: "$120$" },
      { id: "d", ne: "$20$", en: "$20$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$83.3$ त हर र अंश साट्दा ($2000/2400 \\times 100$) आउँछ।",
        en: "$83.3$ reverses Nominal and Real GDP.",
      },
      d: {
        ne: "$20\\%$ मुद्रास्फीति दर हो, तर GDP Deflator आधार $100$ मा नापिने हुनाले $120$ हुन्छ।",
        en: "$20\\%$ is the cumulative inflation over the base year; the deflator index is $100 + 20 = 120$.",
      },
    },
    explanation: {
      ne: "$\\text{GDP Deflator} = \\frac{\\text{Nominal GDP}}{\\text{Real GDP}}\\times 100 = \\frac{2400}{2000}\\times 100 = 120$।",
      en: "$\\text{GDP Deflator} = \\frac{\\text{Nominal}}{\\text{Real}} \\times 100 = \\frac{2400}{2000} \\times 100 = 120$.",
    },
  },

  // English & Nepali (4)
  {
    nodeCode: "c11-eng-lang-lit",
    title: "NEB 11 Bank W33 Eng 01: Subjunctive & Correlative Inversion",
    difficulty: 5,
    marks: 1,
    tags: ["neb-11", "english", "syntax"],
    ne: "`Seldom ____ such disciplined teamwork in an inter-college tournament.` सही विकल्प छान्नुहोस्:",
    en: "Choose the correct inverted clause: `Seldom ____ such disciplined teamwork in an inter-college tournament.`",
    options: [
      { id: "a", ne: "`the judges have seen`", en: "`the judges have seen`" },
      { id: "b", ne: "`the judges saw`", en: "`the judges saw`" },
      { id: "c", ne: "`seen the judges`", en: "`seen the judges`" },
      { id: "d", ne: "`have the judges seen`", en: "`have the judges seen`" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "वाक्यको सुरुमा नकारात्मक क्रियाविशेषण `Seldom` आउँदा सहायक क्रिया कर्ताअगाडि सर्नुपर्छ।",
        en: "Fronted negative adverbs (`Seldom`, `Never`, `Hardly`) require subject-auxiliary inversion.",
      },
      b: {
        ne: "यो विकल्पमा Inversion (`did the judges see`) गरिएको छैन।",
        en: "Simple past without `did` inversion is ungrammatical after fronted `Seldom`.",
      },
    },
    explanation: {
      ne: "`Seldom`, `Never`, `Not only` बाट वाक्य सुरु हुँदा प्रश्नकै ढाँचा (`auxiliary + subject + main verb`) अर्थात् `have the judges seen` प्रयोग हुन्छ।",
      en: "Negative-adverb fronting triggers inversion: `Seldom + auxiliary (have) + subject (the judges) + V3 (seen)`.",
    },
  },
  {
    nodeCode: "c11-eng-lang-lit",
    title: "NEB 11 Bank W33 Eng 02: Syllable Count & Consonant Cluster",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "english", "phonology"],
    ne: "`strengths` (/streŋθs/) शब्दमा अक्षर (Syllables) कतिवटा छन् र अन्तिम Consonant cluster कति ध्वनि मिलेर बनेको छ ?",
    en: "How many syllables does `strengths` (/streŋθs/) have, and how many consonants form its coda cluster?",
    options: [
      { id: "a", ne: "२ अक्षर, २ व्यञ्जन", en: "2 syllables, 2 consonants" },
      { id: "b", ne: "३ अक्षर, ३ व्यञ्जन", en: "3 syllables, 3 consonants" },
      { id: "c", ne: "१ अक्षर, ५ व्यञ्जन", en: "1 syllable, 5 consonants" },
      { id: "d", ne: "१ अक्षर, ३ व्यञ्जन (-ŋθs)", en: "1 syllable, 3 consonants (-ŋθs)" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "एउटै स्वर ध्वनि `/e/` मात्र भएकाले यो एक अक्षरीय (monosyllabic) शब्द हो।",
        en: "There is only one vowel nucleus `/e/`, so it is strictly 1 syllable.",
      },
      c: {
        ne: "अन्त्यमा ५ अक्षर भए पनि उच्चारणमा ३ व्यञ्जन ध्वनि `/ŋ/`, `/θ/`, `/s/` मात्र छन्।",
        en: "Spelling has `ngths`, whereas phonemes in the coda are 3 sounds: `/ŋ/`, `/θ/`, `/s/`.",
      },
    },
    explanation: {
      ne: "`/streŋθs/` मा १ मात्र स्वर `/e/` छ (१ अक्षर), सुरुमा CCC (`str`) र अन्त्यमा CCC (`-ŋθs`, ३ व्यञ्जन) गुच्छ छ।",
      en: "`/streŋθs/` has a single vowel nucleus `/e/` (1 syllable) flanked by a 3-consonant onset and a 3-consonant coda (`-ŋθs`).",
    },
  },
  {
    nodeCode: "c11-nep-sahitya",
    title: "NEB 11 Bank W33 Nep 01: नेपाली ध्वनि वर्गीकरण — घोष/अघोष र प्राणत्व",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "nepali", "dhwani"],
    ne: "नेपाली उच्चारणमा तलकामध्ये **अघोष महाप्राण (Voiceless Aspirated)** व्यञ्जन वर्ण कुन हो ?",
    en: "In Nepali phonology, which consonant below is **Voiceless Aspirated (अघोष महाप्राण)**?",
    options: [
      { id: "a", ne: "`ख`", en: "`ख (kha)`" },
      { id: "b", ne: "`घ`", en: "`घ (gha)`" },
      { id: "c", ne: "`क`", en: "`क (ka)`" },
      { id: "d", ne: "`ग`", en: "`ग (ga)`" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`घ` महाप्राण भए पनि सघोष (Voiced) वर्गमा पर्छ।",
        en: "`घ (gha)` is voiced aspirated (सघोष महाप्राण).",
      },
      c: {
        ne: "`क` अघोष भए पनि अल्पप्राण (Unaspirated) हो।",
        en: "`क (ka)` is voiceless unaspirated (अघोष अल्पप्राण).",
      },
    },
    explanation: {
      ne: "वर्गीय व्यञ्जनको पहिलो र दोस्रो वर्ण अघोष हुन्छन् तथा दोस्रो र चौथो वर्ण महाप्राण हुन्छन्; अतः दोस्रो वर्ण `ख` **अघोष महाप्राण** हो।",
      en: "Columns 1–2 are voiceless and columns 2 & 4 are aspirated; column 2 (`ख, छ, ठ, थ, फ`) is voiceless aspirated.",
    },
  },
  {
    nodeCode: "c11-nep-sahitya",
    title: "NEB 11 Bank W33 Nep 02: सन्धि विच्छेद — यण् र गुण सन्धि",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "nepali", "sandhi"],
    ne: "'अत्यावश्यक' शब्दको शुद्ध सन्धि विच्छेद र सन्धि प्रकार कुन हो ?",
    en: "Identify the correct Sandhi split and Sandhi type for the Nepali word `अत्यावश्यक`:",
    options: [
      { id: "a", ne: "अति + आवश्यक (यण् सन्धि)", en: "अति + आवश्यक (Yan Sandhi)" },
      { id: "b", ne: "अत्य + आवश्यक (वृद्धि सन्धि)", en: "अत्य + आवश्यक (Vriddhi Sandhi)" },
      { id: "c", ne: "अति + आवश्यक (दीर्घ सन्धि)", en: "अति + आवश्यक (Dirgha Sandhi)" },
      { id: "d", ne: "अत + आवश्यक (गुण सन्धि)", en: "अत + आवश्यक (Guna Sandhi)" },
    ],
    correct: "a",
    whyWrong: {
      c: {
        ne: "`इ + आ` मिल्दा दीर्घ होइन `या` बन्ने हुनाले यो यण् सन्धि हो।",
        en: "`i + ā -> yā` is Yan Sandhi, whereas Dirgha Sandhi joins identical vowels.",
      },
      b: {
        ne: "`अत्य` उपसर्ग होइन, शुद्ध उपसर्ग `अति` हो।",
        en: "The valid prefix is `अति`, not `अत्य`.",
      },
    },
    explanation: {
      ne: "`इ/ई` पछि भिन्न स्वर (`आ`) आउँदा `य्` बन्ने नियम (यण् सन्धि) अनुसार `अति + आवश्यक -> अत्यावश्यक` बन्छ।",
      en: "Under Yan Sandhi, `i/ī` followed by a dissimilar vowel (`ā`) turns into `y` (`अति + आवश्यक -> अत्यावश्यक`).",
    },
  },
];

/**
 * Wave 33 NEB Class 12 Question Bank (16 MCQs): strengthens Medium/Hard pools across Bio, CS,
 * Account, Economics, English, and Nepali. Balanced 4a / 4b / 4c / 4d, 2 Easy / 7 Medium / 7 Hard.
 */
export const WAVE33_NEB12_THIN_QUESTIONS: BankQuestionSpec[] = [
  // Biology (3)
  {
    nodeCode: "c12-bio-botany",
    title: "NEB 12 Bank W33 Bio 01: Griffith Transformation vs Hershey-Chase",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "biology", "molecular-genetics"],
    ne: "हर्से र चेज (Hershey–Chase, 1952) प्रयोगले DNA नै आनुवंशिक पदार्थ हो भनी प्रमाणित गर्न ब्याक्टेरियोफेजमा कुन रेडियोधर्मी समस्थानिक (Isotopes) प्रयोग गर्‍यो ?",
    en: "Which radioactive isotopes did Hershey and Chase (1952) use in T2 bacteriophage to prove DNA—not protein—is the genetic material?",
    options: [
      { id: "a", ne: "$^{14}\\text{C}$ र $^{15}\\text{N}$", en: "$^{14}\\text{C}$ and $^{15}\\text{N}$" },
      {
        id: "b",
        ne: "$^{32}\\text{P}$ (DNA) र $^{35}\\text{S}$ (प्रोटिन)",
        en: "$^{32}\\text{P}$ (DNA) and $^{35}\\text{S}$ (protein)",
      },
      { id: "c", ne: "$^{3}\\text{H}$ र $^{18}\\text{O}$", en: "$^{3}\\text{H}$ and $^{18}\\text{O}$" },
      { id: "d", ne: "$^{35}\\text{P}$ र $^{32}\\text{S}$", en: "$^{35}\\text{P}$ and $^{32}\\text{S}$" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$^{15}\\text{N}$ त मेसल्सन र स्टाल (Meselson-Stahl) प्रयोगमा अर्ध-संरक्षित प्रतिकृति देखाउन प्रयोग भएको थियो।",
        en: "$^{15}\\text{N}$ was used by Meselson and Stahl to prove semiconservative replication.",
      },
      d: {
        ne: "समस्थानिक र अणु उल्टिएको छ: प्रोटिनमा सल्फर $^{35}\\text{S}$ र DNA मा फस्फोरस $^{32}\\text{P}$ हुन्छ।",
        en: "The mass numbers are swapped: DNA uses $^{32}\\text{P}$ and protein coats use $^{35}\\text{S}$.",
      },
    },
    explanation: {
      ne: "DNA मा फस्फोरस ($^{32}\\text{P}$, सल्फर शून्य) र प्रोटिन कोटमा सल्फर ($^{35}\\text{S}$, फस्फोरस शून्य) रहने हुनाले ब्याक्टेरियाभित्र केवल $^{32}\\text{P}$ प्रवेश गरेको पाइयो।",
      en: "DNA contains phosphorus ($^{32}\\text{P}$) without sulfur, while viral protein coats contain sulfur ($^{35}\\text{S}$) without phosphorus; only $^{32}\\text{P}$ entered bacterial pellets.",
    },
  },
  {
    nodeCode: "c12-bio-botany",
    title: "NEB 12 Bank W33 Bio 02: Lac Operon Negative Regulation",
    difficulty: 5,
    marks: 1,
    tags: ["neb-12", "biology", "lac-operon"],
    ne: "*E. coli* को **Lac Operon** मा लैक्टोज (Inducer) नभएको अवस्थामा के हुन्छ ?",
    en: "In *E. coli*'s **Lac Operon**, what happens when **lactose (allolactose)** is absent from the medium?",
    options: [
      {
        id: "a",
        ne: "सक्रिय रिप्रेसर प्रोटिन Operator क्षेत्रसँग टाँसिएर RNA polymerase को ट्रान्सक्रिप्सन रोक्छ",
        en: "The active repressor protein binds the Operator region, blocking RNA polymerase transcription",
      },
      {
        id: "b",
        ne: "$lacZ$, $lacY$, र $lacA$ जीनहरू तीव्र गतिमा ट्रान्सक्राइब हुन्छन्",
        en: "$lacZ$, $lacY$, and $lacA$ genes are rapidly transcribed",
      },
      {
        id: "c",
        ne: "Promoter जीन नष्ट हुन्छ",
        en: "The Promoter gene degrades permanently",
      },
      {
        id: "d",
        ne: "$\beta$-galactosidase को संश्लेषण दोब्बर हुन्छ",
        en: "$\beta$-galactosidase synthesis doubles",
      },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "संरचनात्मक जीनहरू लैक्टोज उपस्थित हुँदा मात्र अन (ON) हुन्छन्।",
        en: "Structural genes transcribe only when allolactose inactivates the repressor.",
      },
      d: {
        ne: "लैक्टोज नहुँदा $\beta$-galactosidase ($lacZ$ उत्पादन) बन्द रहन्छ।",
        en: "Without lactose, $\beta$-galactosidase expression stays switched OFF.",
      },
    },
    explanation: {
      ne: "$lacI$ जीनले बनाएको सक्रिय रिप्रेसर प्रोटिन Operator (`o`) मा बाँधिएर `lacZ-Y-A` जीनहरूको ट्रान्सक्रिप्सन बन्द राख्छ।",
      en: "Absent lactose, the `lacI` repressor stays bound to the Operator, physically preventing RNA polymerase from transcribing `lacZ`, `lacY`, and `lacA`.",
    },
  },
  {
    nodeCode: "c12-bio-zoology",
    title: "NEB 12 Bank W33 Bio 03: Nephrons — Loop of Henle & ADH Action",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "biology", "excretion"],
    ne: "मानव मृगौलामा हर्मोन **ADH (Vasopressin)** ले मुख्यतः कहाँ काम गरी गाढा पिसाब निर्माण गर्छ र **हेन्लेको लुप (Descending limb)** केका लागि पारगम्य हुन्छ ?",
    en: "In the human nephron, where does **ADH** primarily increase water reabsorption, and what is the **descending limb of the Loop of Henle** permeable to?",
    options: [
      { id: "a", ne: "PCT र NaCl मात्र", en: "PCT, permeable to NaCl only" },
      { id: "b", ne: "बोमेन्स क्याप्सुल र युरिया", en: "Bowman's capsule and urea" },
      {
        id: "c",
        ne: "DCT / Collecting Duct, र Descending limb पानीका लागि पारगम्य हुन्छ",
        en: "DCT / Collecting Duct, and descending limb is permeable to water",
      },
      { id: "d", ne: "Ascending limb र पानी", en: "Ascending limb and water" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "PCT मा अनिवार्य पानी अवशोषण हर्मोनबिनै हुन्छ।",
        en: "PCT water reabsorption is obligatory, not regulated by ADH.",
      },
      d: {
        ne: "Ascending limb पानीका लागि अपारगम्य हुन्छ तर नुन ($\\text{NaCl}$) बाहिर पम्प गर्छ।",
        en: "The ascending limb is impermeable to water and actively transports salts out.",
      },
    },
    explanation: {
      ne: "ADH ले DCT र Collecting duct मा Aquaporins खोलेर पानी सोस्छ, जबकि हेन्लेको Descending पाखुरा पानीका लागि पारगम्य (इलेक्ट्रोलाइटका लागि अपारगम्य) हुन्छ।",
      en: "ADH acts on the DCT and Collecting Duct to insert water channels, while the descending limb is permeable to water and concentrates filtrate.",
    },
  },

  // Computer Science (3)
  {
    nodeCode: "c12-comp-dbms-net",
    title: "NEB 12 Bank W33 Comp 01: SQL `GROUP BY` + `HAVING` vs `WHERE`",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "computer", "sql"],
    ne: "SQL मा `AVG(marks) >= 75` जस्ता **aggregate condition** बाट समूहहरू छान्न (Filter गर्न) कुन क्लज प्रयोग गरिन्छ ?",
    en: "In SQL, which clause is required to filter grouped rows using an aggregate condition like `AVG(marks) >= 75`?",
    options: [
      { id: "a", ne: "`WHERE AVG(marks) >= 75`", en: "`WHERE AVG(marks) >= 75`" },
      { id: "b", ne: "`ORDER BY AVG(marks) >= 75`", en: "`ORDER BY AVG(marks) >= 75`" },
      { id: "c", ne: "`FILTER BY AVG(marks) >= 75`", en: "`FILTER BY AVG(marks) >= 75`" },
      { id: "d", ne: "`HAVING AVG(marks) >= 75`", en: "`HAVING AVG(marks) >= 75`" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`WHERE` क्लज `GROUP BY` भन्दा पहिले चल्ने हुनाले यसमा Aggregate फलन राख्न पाइँदैन।",
        en: "`WHERE` runs before grouping and cannot contain aggregate functions like `AVG()`.",
      },
      b: {
        ne: "`ORDER BY` क्रमबद्ध गर्नका लागि मात्र हो, छनोट गर्न होइन।",
        en: "`ORDER BY` sorts results rather than filtering groups.",
      },
    },
    explanation: {
      ne: "`WHERE` ले एकल पङ्क्तिहरू र `GROUP BY` पछि **`HAVING`** क्लजले समूहीकृत परिणाममा शर्त लगाउँछ।",
      en: "`WHERE` filters raw rows before `GROUP BY`, whereas **`HAVING`** filters aggregated groups afterward.",
    },
  },
  {
    nodeCode: "c12-comp-dbms-net",
    title: "NEB 12 Bank W33 Comp 02: Normalization — 3NF Elimination Rule",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "computer", "dbms"],
    ne: "डेटाबेस तालिका 2NF बाट **3NF (Third Normal Form)** मा पुर्‍याउन कुन किसिमको निर्भरता हटाइन्छ ?",
    en: "Moving a relation from 2NF to **3NF (Third Normal Form)** eliminates which type of functional dependency?",
    options: [
      { id: "a", ne: "बहु-मूल्ययुक्त विशेषता (Multi-valued attributes)", en: "Multi-valued attributes" },
      {
        id: "b",
        ne: "संक्रमणीय निर्भरता (Transitive dependency between non-key attributes)",
        en: "Transitive dependency among non-key attributes",
      },
      {
        id: "c",
        ne: "आंशिक निर्भरता (Partial dependency on composite PK)",
        en: "Partial dependency on part of a composite key",
      },
      { id: "d", ne: "Foreign key सन्दर्भ अखण्डता", en: "Foreign key referential integrity" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "Multi-valued र दोहोरिएका स्तम्भ 1NF मै हटाइन्छ।",
        en: "Atomic values remove multi-valued attributes in 1NF.",
      },
      c: {
        ne: "Partial dependency 2NF मा हटाइन्छ।",
        en: "Partial dependency is removed when reaching 2NF.",
      },
    },
    explanation: {
      ne: "1NF (परमाणु मान), 2NF (आंशिक निर्भरता हटाउने), र **3NF ले Non-key स्तम्भहरू बीचको Transitive dependency हटाउँछ**।",
      en: "1NF enforces atomicity, 2NF eliminates partial dependencies, and **3NF removes transitive dependencies** (where a non-prime attribute depends on another non-prime attribute).",
    },
  },
  {
    nodeCode: "c12-comp-c-oop",
    title: "NEB 12 Bank W33 Comp 03: C Pointers & Dereferencing Output",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "computer", "c-pointers"],
    ne: 'C कोड: `int a = 5, *p = &a; *p += 3; printf("%d", a * 2);` ले के आउटपुट प्रिन्ट गर्छ ?',
    en: 'What does this C snippet output: `int a = 5, *p = &a; *p += 3; printf("%d", a * 2);`?',
    options: [
      { id: "a", ne: "`16`", en: "`16`" },
      { id: "b", ne: "`10`", en: "`10`" },
      { id: "c", ne: "`13`", en: "`13`" },
      { id: "d", ne: "`8`", en: "`8`" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`*p += 3` ले पोइन्टरमार्फत `a` को मान नै $5+3=8$ बनाइदिन्छ, अतः $5 \\times 2 = 10$ होइन।",
        en: "`*p += 3` modifies `a` indirectly through its memory address to `8`.",
      },
      d: {
        ne: "`a` को मान `8` हो, तर `printf` ले `a * 2 = 16` प्रिन्ट गर्छ।",
        en: "`a` is `8`, and the code prints `a * 2 = 16`.",
      },
    },
    explanation: {
      ne: "`p` ले `a` को ठेगाना बोक्ने हुँदा `*p += 3` ले `a` लाई $8$ बनाउँछ; अतः `a * 2 = 16` प्रिन्ट हुन्छ।",
      en: "Since `p` points to `a`, `*p += 3` updates `a` to `8`; `printf` then outputs `8 * 2 = 16`.",
    },
  },

  // Accountancy (3)
  {
    nodeCode: "c12-acc-company",
    title: "NEB 12 Bank W33 Acc 01: Share Forfeiture, Reissue & Capital Reserve",
    difficulty: 5,
    marks: 1,
    tags: ["neb-12", "accountancy", "share-forfeiture"],
    ne: "रु १० का दरले जारी ५०० शेयर जफत गरिए (जसमा रु ६ तिरिएको थियो तर रु ४ को Final Call नतिरेको)। यदि ती सबै शेयर रु ८ मा पूर्ण-भुक्तानी मानी पुनःजारी (Reissue) गरिए **Capital Reserve** मा कति रकम जान्छ ?",
    en: "$500$ shares of Rs. $10$ each (Rs. $6$ paid, Rs. $4$ unpaid) are forfeited and all $500$ are reissued at Rs. $8$ fully paid. How much is transferred to **Capital Reserve**?",
    options: [
      { id: "a", ne: "रु ३,०००", en: "Rs. $3{,}000$" },
      { id: "b", ne: "रु १,०००", en: "Rs. $1{,}000$" },
      { id: "c", ne: "रु २,०००", en: "Rs. $2{,}000$" },
      { id: "d", ne: "रु ४,०००", en: "Rs. $4{,}000$" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "रु ३,००० त जम्मा जफत क्रेडिट हो; पुनःजारी छूट रु १,००० घटाउन बाँकी छ।",
        en: "Rs. $3{,}000$ is total forfeited credit before deducting the Rs. $1{,}000$ reissue discount.",
      },
      b: {
        ne: "रु १,००० ($500 \\times 2$) पुनःजारीमा दिइएको छूट हो, नाफा होइन।",
        en: "Rs. $1{,}000$ ($500 \\times 2$) is the discount allowed on reissue.",
      },
    },
    explanation: {
      ne: "जफत खातामा जम्मा $= 500 \\times 6 = 3{,}000$; पुनःजारी छूट $= 500 \\times (10 - 8) = 1{,}000$। Capital Reserve $= 3{,}000 - 1{,}000 = \\text{रु } 2{,}000$।",
      en: "Forfeited amount $= 500 \\times 6 = 3{,}000$; discount on reissue $= 500 \\times (10 - 8) = 1{,}000$. Capital Reserve $= 3{,}000 - 1{,}000 = \\text{Rs. } 2{,}000$.",
    },
  },
  {
    nodeCode: "c12-acc-cost",
    title: "NEB 12 Bank W33 Acc 02: Economic Order Quantity (EOQ) Computation",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "accountancy", "costing", "eoq"],
    ne: "यदि वार्षिक खपत ($A$) = १,६०० एकाइ, अर्डर लागत ($O$) = रु १०० प्रति अर्डर र भण्डारण लागत ($C$) = रु ८ प्रति एकाइ वार्षिक भए **EOQ** कति एकाइ हुन्छ ?",
    en: "Given Annual usage $A = 1{,}600$ units, Ordering cost $O = \\text{Rs. } 100$/order, and Carrying cost $C = \\text{Rs. } 8$/unit/year, find **EOQ**.",
    options: [
      { id: "a", ne: "$100$ एकाइ", en: "$100$ units" },
      { id: "b", ne: "$400$ एकाइ", en: "$400$ units" },
      { id: "c", ne: "$160$ एकाइ", en: "$160$ units" },
      { id: "d", ne: "$200$ एकाइ", en: "$200$ units" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "अंशमा २ गुणन नगरी $\\sqrt{AO/C} = 141$ हुन्छ, $\\sqrt{2AO/C}$ लगाउनुपर्छ।",
        en: "Always include factor $2$ inside $\\sqrt{\\frac{2AO}{C}}$.",
      },
      b: {
        ne: "$\\sqrt{40{,}000} = 200$ हुन्छ, $400$ होइन।",
        en: "$\\sqrt{40{,}000} = 200$, not $400$.",
      },
    },
    explanation: {
      ne: "$\\text{EOQ} = \\sqrt{\\frac{2AO}{C}} = \\sqrt{\\frac{2\\times 1600\\times 100}{8}} = \\sqrt{40{,}000} = 200$ एकाइ।",
      en: "$\\text{EOQ} = \\sqrt{\\frac{2 \\times 1600 \\times 100}{8}} = \\sqrt{40{,}000} = 200$ units.",
    },
  },
  {
    nodeCode: "c12-acc-cost",
    title: "NEB 12 Bank W33 Acc 03: FIFO vs Weighted Average Under Rising Prices",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "accountancy", "stores-ledger"],
    ne: "मुद्रास्फीति (लगातार मूल्य बढिरहेको अवस्था) मा **FIFO** विधि प्रयोग गर्दा LIFO वा भारित औसतको तुलनामा **Closing Stock** र नाफामा कस्तो असर पर्छ ?",
    en: "During a period of rising material prices (inflation), using the **FIFO** inventory method produces what effect on **Closing Stock** and Profit?",
    options: [
      {
        id: "a",
        ne: "Closing Stock मूल्य बढी र नाफा बढी देखिन्छ",
        en: "Higher Closing Stock valuation and higher reported profit",
      },
      {
        id: "b",
        ne: "Closing Stock मूल्य कम र नाफा कम देखिन्छ",
        en: "Lower Closing Stock valuation and lower profit",
      },
      {
        id: "c",
        ne: "दुवै लागत बराबर रहन्छ",
        en: "Identical closing stock and profit to LIFO",
      },
      {
        id: "d",
        ne: "उत्पादन लागत (COGS) सबैभन्दा बढी हुन्छ",
        en: "Highest Cost of Goods Sold",
      },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "पछिल्लो महँगो स्टक गोदाममा बाँकी रहने हुनाले Closing Stock को मूल्य बढी हुन्छ।",
        en: "Because earlier cheaper units are issued first, newer expensive units stay in Closing Stock.",
      },
      d: {
        ne: "FIFO मा सस्तो पुरानो माल खर्चमा जाने भएकाले COGS सबैभन्दा कम हुन्छ।",
        en: "FIFO records the lowest COGS during inflation.",
      },
    },
    explanation: {
      ne: "FIFO मा सस्ता पुराना सामग्री पहिले जारी हुन्छन् र महँगा नयाँ सामग्री मौज्दातमा रहन्छन्; अतः Closing Stock र नाफा उच्च देखिन्छ।",
      en: "In FIFO, older lower-cost items move to production while recent higher-cost purchases remain in Closing Stock, raising both Closing Stock value and profit.",
    },
  },

  // Economics (3)
  {
    nodeCode: "c12-eco-market",
    title: "NEB 12 Bank W33 Econ 01: Monopoly Equilibrium Shutdown & Supernormal Profit",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "economics", "monopoly"],
    ne: "अल्पकालमा पूर्ण प्रतिस्पर्धी फर्मले उत्पादन कहिले बन्द गर्छ (Shut-down point) र दीर्घकालीन सन्तुलन कहाँ हुन्छ ?",
    en: "In the short run, when does a perfectly competitive firm reach its **shut-down point**, and what characterizes long-run equilibrium?",
    options: [
      {
        id: "a",
        ne: "जब मूल्य $P < AC$ हुन्छ तब बन्द गर्छ",
        en: "Shuts down immediately whenever $P < AC$",
      },
      {
        id: "b",
        ne: "जब $P = \\min AVC$ तब shut-down विन्दु; दीर्घकालमा $P = \\min LAC = LMC$ (सामान्य नाफा मात्र)",
        en: "Shut-down at $P < \\min AVC$; long-run equilibrium at $P = \\min LAC = LMC$ (normal profit)",
      },
      {
        id: "c",
        ne: "दीर्घकालमा असामान्य नाफा (Supernormal profit) कायम रहन्छ",
        en: "Supernormal profits persist in long-run competition",
      },
      {
        id: "d",
        ne: "$MR > MC$ विन्दुमा सन्तुलन हुन्छ",
        en: "Equilibrium occurs where $MR > MC$",
      },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$AVC < P < AC$ हुँदा फर्मले स्थिर लागतको केही अंश उठाउन अल्पकालमा उत्पादन जारी राख्छ।",
        en: "As long as $P > AVC$, the firm covers variable cost and part of fixed cost.",
      },
      c: {
        ne: "नयाँ फर्महरूको स्वतन्त्र प्रवेशले दीर्घकालीन असामान्य नाफा समाप्त पार्छ।",
        en: "Free entry in the long run bids away any supernormal profit.",
      },
    },
    explanation: {
      ne: "अल्पकालमा औसत परिवर्त्य लागत ($min AVC$) समेत नउठेमा फर्म बन्द हुन्छ, र दीर्घकालमा प्रवेश/बहिर्गमनले $P = \\min LAC$ मा सामान्य नाफा मात्र दिन्छ।",
      en: "A competitive firm shuts down in the short run only if $P < \\min AVC$; in the long run free entry yields $P = \\min LAC = LMC$ with zero economic profit.",
    },
  },
  {
    nodeCode: "c12-eco-market",
    title: "NEB 12 Bank W33 Econ 02: Ricardian Differential Rent Formula",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "economics", "rent"],
    ne: "डेभिड रिकार्डोको लगान सिद्धान्तअनुसार यदि सीमान्त भूमि (No-rent land) बाट प्रति हेक्टर १० क्विन्टल र A-ग्रेड भूमिबाट १८ क्विन्टल अन्न उत्पादन हुन्छ भने A-ग्रेड भूमिको विभेदक लगान कति हुन्छ ?",
    en: "Under Ricardo's theory of rent, if marginal (no-rent) land yields $10$ quintals and Grade-A land yields $18$ quintals per hectare at identical cost, what is Grade-A differential rent?",
    options: [
      { id: "a", ne: "$18$ क्विन्टल", en: "$18$ quintals" },
      { id: "b", ne: "$10$ क्विन्टल", en: "$10$ quintals" },
      { id: "c", ne: "$8$ क्विन्टल", en: "$8$ quintals" },
      { id: "d", ne: "$28$ क्विन्टल", en: "$28$ quintals" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$18$ कुल उत्पादन हो; त्यसबाट सीमान्त भूमिको लागत बराबरको $10$ क्विन्टल घटाउनुपर्छ।",
        en: "$18$ is gross produce; subtract the marginal land produce ($10$) to get differential surplus.",
      },
      b: {
        ne: "$10$ सीमान्त भूमिको उपज हो जसमा आर्थिक लगान शून्य हुन्छ।",
        en: "$10$ is the produce of no-rent marginal land itself.",
      },
    },
    explanation: {
      ne: "लगान $= \\text{उर्वर भूमि उत्पादन} - \\text{सीमान्त भूमि उत्पादन} = 18 - 10 = 8$ क्विन्टल (अथवा त्यसको बजार मूल्य)।",
      en: "Ricardian differential rent $= \\text{Grade A output} - \\text{Marginal land output} = 18 - 10 = 8$ quintals.",
    },
  },
  {
    nodeCode: "c12-eco-macro",
    title: "NEB 12 Bank W33 Econ 03: Quantitative vs Qualitative Monetary Instruments",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "economics", "monetary-policy"],
    ne: "नेपाल राष्ट्र बैंकले तरलता नियन्त्रणका लागि **CRR (Cash Reserve Ratio)** र **Bank Rate** परिवर्तन गर्नु कुन प्रकारको मौद्रिक औजार हो ?",
    en: "When Nepal Rastra Bank adjusts the **Cash Reserve Ratio (CRR)** or **Bank Rate** to control money supply, what type of instrument is it using?",
    options: [
      { id: "a", ne: "राजस्व नीति (Fiscal Policy)", en: "Fiscal Policy instrument" },
      { id: "b", ne: "गुणात्मक साख नियन्त्रण (Qualitative)", en: "Qualitative / Selective credit control" },
      { id: "c", ne: "प्रत्यक्ष भन्सार कर नीति", en: "Direct customs tariff" },
      { id: "d", ne: "परिमाणात्मक साख नियन्त्रण (Quantitative)", en: "Quantitative credit control instrument" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "राजस्व नीति (कर र सरकारी खर्च) अर्थ मन्त्रालयले बजेटमार्फत सञ्चालन गर्छ, केन्द्रीय बैंकले होइन।",
        en: "Fiscal policy (taxes & government spending) is set by the Finance Ministry, not the central bank.",
      },
      b: {
        ne: "गुणात्मक औजारमा मार्जिन नियम, नैतिक दबाब (Moral suasion) र उपभोक्ता साख नियमन पर्दछन्।",
        en: "Qualitative tools regulate specific sectors (margin requirements, moral suasion).",
      },
    },
    explanation: {
      ne: "CRR, SLR, Open Market Operations र Bank Rate ले अर्थव्यवस्थाको कुल मुद्रा आपूर्ति मात्रा नियन्त्रण गर्ने हुँदा यी **परिमाणात्मक (Quantitative)** औजार हुन्।",
      en: "Bank Rate, CRR, SLR, and Open Market Operations alter overall credit volume and are **Quantitative** monetary policy tools.",
    },
  },

  // English & Nepali (4)
  {
    nodeCode: "c12-eng-board",
    title: "NEB 12 Bank W33 Eng 01: Relative Clause — Defining vs Non-defining",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "english", "relative-clause"],
    ne: "`Mount Everest, ____ is 8,848.86 m tall, attracts climbers worldwide.` खाली ठाउँमा सही Relative Pronoun छान्नुहोस्:",
    en: "Choose the correct relative pronoun in this non-defining clause: `Mount Everest, ____ is 8,848.86 m tall, attracts climbers worldwide.`",
    options: [
      { id: "a", ne: "`which`", en: "`which`" },
      { id: "b", ne: "`that`", en: "`that`" },
      { id: "c", ne: "`who`", en: "`who`" },
      { id: "d", ne: "`what`", en: "`what`" },
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "अल्पविराम `,` भित्र आउने **Non-defining** सापेक्ष उपवाक्यमा `that` प्रयोग गर्न निषेध छ।",
        en: "`that` cannot be used after a comma in non-defining relative clauses.",
      },
      c: {
        ne: "`who` व्यक्तिवाचक नामका लागि मात्र आउँछ।",
        en: "`who` applies only to people.",
      },
    },
    explanation: {
      ne: "कमाले छुट्याइएको अतिरिक्त जानकारी दिने Non-defining उपवाक्यमा निर्जीव नामका लागि सधैँ **`which`** मात्र प्रयोग हुन्छ, `that` हुँदैन।",
      en: "Non-defining relative clauses (set off by commas) strictly require **`which`** for things, never `that`.",
    },
  },
  {
    nodeCode: "c12-eng-board",
    title: "NEB 12 Bank W33 Eng 02: Inversion with 'No sooner ... than' & 'Hardly ... when'",
    difficulty: 5,
    marks: 1,
    tags: ["neb-12", "english", "correlative"],
    ne: "`Hardly had the monsoon arrived ____ the hillside trails grew green.` खाली ठाउँमा शुद्ध संयोजक छान्नुहोस्:",
    en: "Complete the correlative structure: `Hardly had the monsoon arrived ____ the hillside trails grew green.`",
    options: [
      { id: "a", ne: "`than`", en: "`than`" },
      { id: "b", ne: "`when`", en: "`when`" },
      { id: "c", ne: "`then`", en: "`then`" },
      { id: "d", ne: "`that`", en: "`that`" },
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`than` त तुलनात्मक `No sooner ... than` सँग मात्र प्रयोग हुन्छ।",
        en: "`than` pairs with `No sooner`, whereas `Hardly/Scarcely` pair with `when`.",
      },
      c: {
        ne: "`then` समय क्रमिक शब्द हो, `Hardly` को जोडी संयोजक होइन।",
        en: "`then` is not the correlative conjunction for `Hardly`.",
      },
    },
    explanation: {
      ne: "`Hardly / Scarcely ... when` र `No sooner ... than` नेपाली परीक्षामा अत्यन्त महत्त्वपूर्ण सह-संयोजक जोडी हुन्।",
      en: "Standard correlative pairing: `Hardly / Scarcely ... when` and `No sooner ... than`.",
    },
  },
  {
    nodeCode: "c12-nep-board",
    title: "NEB 12 Bank W33 Nep 01: समास र समास-विग्रह — द्वन्द्व र बहुव्रीहि",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "nepali", "samas"],
    ne: "'पीताम्बर' (पहेंलो वस्त्र धारण गर्ने अर्थात् विष्णु/कृष्ण) र 'नीलकण्ठ' कुन समासका उदाहरण हुन् ?",
    en: "When `पीताम्बर` (one wearing yellow robes = Vishnu) and `नीलकण्ठ` denote a third person beyond literal components, which Samas do they form?",
    options: [
      { id: "a", ne: "कर्मधारय समास", en: "Karmadharaya Samas" },
      { id: "b", ne: "द्विगु समास", en: "Dwigu Samas" },
      { id: "c", ne: "बहुव्रीहि समास", en: "Bahuvrihi Samas" },
      { id: "d", ne: "द्वन्द्व समास", en: "Dwandwa Samas" },
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "यहाँ पूर्वपद र उत्तरपद मिलेर अन्य विशेष व्यक्ति (तेस्रो अर्थ) बुझाएकाले कर्मधारय होइन बहुव्रीहि हुन्छ।",
        en: "When the compound refers metaphorically to an external third entity, it becomes Bahuvrihi, not Karmadharaya.",
      },
      b: {
        ne: "द्विगु समासमा पूर्वपद सङ्ख्यावाची हुनुपर्छ।",
        en: "Dwigu Samas requires a numerical first element.",
      },
    },
    explanation: {
      ne: "समस्त शब्दका दुवै पदको प्रधानता नरही कुनै तेस्रो अर्थको प्रधानता हुने समास **बहुव्रीहि समास** हो।",
      en: "**Bahuvrihi Samas** creates an exocentric meaning pointing to a third entity outside the literal components.",
    },
  },
  {
    nodeCode: "c12-nep-board",
    title: "NEB 12 Bank W33 Nep 02: अक्षर संरचना (Syllables) र ह्रस्व-दीर्घ शुद्धीकरण",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "nepali", "akshar-sanrachana"],
    ne: "'नेपाल' र 'विज्ञान' शब्दमा अक्षर सङ्ख्या र प्रकार क्रमशः कति-कति छन् ?",
    en: "How many syllables are in `नेपाल` (/ne.pāl/) and `विज्ञान` (/big.gyān/) in Nepali syllable structure (Grade 12)?",
    options: [
      { id: "a", ne: "३ र ३ अक्षर", en: "3 and 3 syllables" },
      { id: "b", ne: "२ र ३ अक्षर", en: "2 and 3 syllables" },
      { id: "c", ne: "४ र ३ अक्षर", en: "4 and 3 syllables" },
      { id: "d", ne: "२ (`ने` र `पा+ल` = ने-पाल्) र २ (`विग्-ज्ञान्`) अक्षर", en: "2 and 2 syllables" },
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "उच्चारणमा शब्दको अन्त्यमा रहेका हलन्त (अ-लोप) व्यञ्जन छुट्टै अक्षर बन्दैन्न्; ती अघिल्लै स्वरसँग मिसिएर बद्ध अक्षर (CVC) बनाउँछन्।",
        en: "Final silent consonants (`ल्`, `न्`) merge as codas into the preceding closed syllable (CVC) rather than forming a 3rd syllable.",
      },
      b: {
        ne: "उच्चारणमा `ज्ञ` = `ग्य` हुने भएकाले `विग्-ज्ञान्` दुई अक्षरीय बन्दछ।",
        en: "Pronounced `/big.gyān/`, it contains exactly 2 vowel nuclei (2 syllables).",
      },
    },
    explanation: {
      ne: "नेपाली उच्चारणमा स्वरको सङ्ख्याअनुसार अक्षर गनिन्छ: ने-पाल् (CV + CVC = २) र विग्-ज्ञान् (CVC + CCVC = २)।",
      en: "Nepali syllables follow spoken vowel nuclei: `/ne.pāl/` has 2 syllables (`CV + CVC`) and `/big.gyān/` has 2 syllables (`CVC + CCVC`).",
    },
  },
];

/**
 * Seeds Wave 33 Medium/Hard Core & Elective MCQs (48 questions) across SEE, NEB 11, and NEB 12.
 */
export async function seedWave33MediumHardCoreBank(
  content: ContentService,
  people: StaffPool,
  seeNodes: Map<string, string>,
  class11Nodes: Map<string, string>,
  class12Nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedQuestionBank(content, people, seeNodes, WAVE33_SEE_THIN_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(content, people, class11Nodes, WAVE33_NEB11_THIN_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(content, people, class12Nodes, WAVE33_NEB12_THIN_QUESTIONS, stats, existingTitles);
}

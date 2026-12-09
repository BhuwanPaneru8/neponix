import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

const optText = (id: "a" | "b" | "c" | "d", ne: string, en: string) => ({ id, ne, en });

/**
 * Wave 38 SEE Core Languages, Social Studies, Economics & Accountancy Bank (32 bilingual MCQs).
 * Distribution: 8 English, 8 Nepali, 6 Social, 5 Economics, 5 Account | 6 Easy, 14 Medium, 12 Hard | 8a/8b/8c/8d.
 */
export const WAVE38_SEE_HUMANITIES_QUESTIONS: BankQuestionSpec[] = [
  // ── Compulsory English (1–8: a,b,c,d,b,c,d,a) ──────────────────────────────────────────
  {
    nodeCode: "eng-01-current-affairs",
    title: "Wave 38 SEE Humanities/Mgmt #1 — Tag question negative imperative/bare rule",
    difficulty: 2,
    marks: 1,
    tags: ["see", "english", "grammar", "question-tag"],
    ne: 'सही Question Tag छान्नुहोस्: "Nobody was present in the assembly hall, ________?"',
    en: 'Choose the grammatically correct question tag: "Nobody was present in the assembly hall, ________?"',
    options: [
      optText("a", "were they", "were they"),
      optText("b", "wasn't he", "wasn't he"),
      optText("c", "was he", "was he"),
      optText("d", "weren't they", "weren't they"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "'Nobody' पहिले नै नकारात्मक सर्वनाम भएकोले ट्याग सकारात्मक र बहुवचन ('they') हुन्छ।",
        en: "'Nobody' requires a positive plural tag (`they`), not negative singular.",
      },
      c: {
        ne: "'Nobody/Everyone' का लागि ट्यागमा सर्वनाम 'they' र क्रिया 'were' आउँछ।",
        en: "Indefinite pronouns like `nobody` take `they` with plural `were` in tags.",
      },
      d: {
        ne: "मुख्य वाक्य नकारात्मक ('Nobody') हुँदा दोहोरो नकारात्मक ट्याग हुँदैन।",
        en: "Since `Nobody` is already negative, the tag must be positive.",
      },
    },
    explanation: {
      ne: "`Nobody` नकारात्मक अर्थ र ट्यागमा `they` लिने हुँदा सही ट्याग **`were they`** हुन्छ।",
      en: "`Nobody` makes the statement negative and pairs with `they` + `were` in the positive tag **`were they`**.",
    },
  },
  {
    nodeCode: "eng-03-health-wellness",
    title: "Wave 38 SEE Humanities/Mgmt #2 — Third Conditional counterfactual regret",
    difficulty: 3,
    marks: 1,
    tags: ["see", "english", "grammar", "conditionals"],
    ne: 'वाक्य पूरा गर्नुहोस्: "If the patient had reached Pokhara hospital earlier, the doctors ________ his life."',
    en: 'Complete the Third Conditional sentence: "If the patient had reached Pokhara hospital earlier, the doctors ________ his life."',
    options: [
      optText("a", "would save", "would save"),
      optText("b", "would have saved", "would have saved"),
      optText("c", "will save", "will save"),
      optText("d", "had saved", "had saved"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`would save` Type-2 वर्तमान/काल्पनिक शर्त (`If + V2`) मा मात्र प्रयोग हुन्छ।",
        en: "`would + V1` matches Type 2 (`If + past simple`), not `had reached`.",
      },
      c: {
        ne: "`will save` Type-1 सम्भावित भविष्य (`If + V1/V5`) मा आउँछ।",
        en: "`will save` belongs to Type 1 present conditionals.",
      },
      d: {
        ne: "परिणाम खण्ड (Main clause) मा `had + V3` हुँदैन।",
        en: "The main clause requires modal perfect `would have + V3`.",
      },
    },
    explanation: {
      ne: "Type-3 अवास्तविक विगत शर्त: `If + S + had + V3`, **`S + would have + V3`** (`would have saved`)।",
      en: "Third Conditional follows the pattern `If + had + V3, S + would have + V3`.",
    },
  },
  {
    nodeCode: "eng-05-science-experiment",
    title: "Wave 38 SEE Humanities/Mgmt #3 — Causative verb 'have' with object + V3",
    difficulty: 4,
    marks: 1,
    tags: ["see", "english", "grammar", "causative"],
    ne: 'सही रूप छान्नुहोस्: "The lab technician had the broken microscope ________ before the practical exam."',
    en: 'Choose the correct causative form: "The lab technician had the broken microscope ________ before the practical exam."',
    options: [
      optText("a", "repair", "repair"),
      optText("b", "to repair", "to repair"),
      optText("c", "repaired", "repaired"),
      optText("d", "repairing", "repairing"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`microscope` निर्जीव वस्तु (Agent होइन, Receiver) भएकोले `V1` (`repair`) मिल्दैन।",
        en: "Bare infinitive `repair` applies after a human agent (`had the mechanic repair`), not an inanimate object.",
      },
      b: {
        ne: "`have` कजेटिभ क्रियामा `to + V1` प्रयोग हुँदैन।",
        en: "Causative `have` never takes `to`-infinitive.",
      },
      d: {
        ne: "`repaired` निष्क्रिय कजेटिभ संरचना पूरा गर्छ।",
        en: "Passive causative requires past participle `V3` (`repaired`).",
      },
    },
    explanation: {
      ne: "निर्जीव कर्म (Thing) आउँदा **`have/get + Object + V3`** (`repaired`) प्रयोग हुन्छ।",
      en: "Passive causatives use **`have/get + thing + past participle (V3)`** (`repaired`).",
    },
  },
  {
    nodeCode: "eng-07-cyber-security",
    title: "Wave 38 SEE Humanities/Mgmt #4 — Reported speech backshift for past simple",
    difficulty: 3,
    marks: 1,
    tags: ["see", "english", "grammar", "reported-speech"],
    ne: 'Indirect Speech मा बदल्नुहोस्: **Sita said to Kiran, "Did you change your email password yesterday?"**',
    en: 'Convert into Indirect Speech: **Sita said to Kiran, "Did you change your email password yesterday?"**',
    options: [
      optText(
        "a",
        "Sita asked Kiran if he changed his password yesterday.",
        "Sita asked Kiran if he changed his password yesterday.",
      ),
      optText(
        "b",
        "Sita told Kiran did he change his password the day before.",
        "Sita told Kiran did he change his password the day before.",
      ),
      optText(
        "c",
        "Sita asked Kiran whether he changes his password the previous day.",
        "Sita asked Kiran whether he changes his password the previous day.",
      ),
      optText(
        "d",
        "Sita asked Kiran if he had changed his email password the previous day.",
        "Sita asked Kiran if he had changed his email password the previous day.",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "यहाँ `Did` लाई `had changed` र `yesterday` लाई `the previous day` मा बदल्न छुटेको छ।",
        en: "Past simple must backshift to past perfect (`had changed`) and `yesterday` to `the previous day`.",
      },
      b: {
        ne: "Indirect प्रश्नमा `asked + if/whether` पछि `Subject + Verb` आउँछ (`told` वा `did he` होइन)।",
        en: "Indirect yes/no questions require `asked + if/whether + S + V`, without `did` inversion.",
      },
      c: {
        ne: "रिपोर्टिङ क्रिया `said` विगत हुँदा वर्तमान `changes` राखिँदैन।",
        en: "Present tense `changes` violates sequence of tenses.",
      },
    },
    explanation: {
      ne: "Yes/No प्रश्न (`Did + V1`) अप्रत्यक्ष कथनमा **`asked + if + S + had + V3`** र `yesterday → the previous day` बन्छ।",
      en: "Simple past questions backshift to **`asked ... if + S + had + V3`** with `yesterday -> the previous day`.",
    },
  },
  {
    nodeCode: "eng-11-ethics-morality",
    title: "Wave 38 SEE Humanities/Mgmt #5 — Subject-verb agreement with 'along with'",
    difficulty: 2,
    marks: 1,
    tags: ["see", "english", "grammar", "concord"],
    ne: 'सही क्रिया छान्नुहोस्: "The school principal, along with twenty volunteer students, ________ planting saplings today."',
    en: 'Select the correct verb form: "The school principal, along with twenty volunteer students, ________ planting saplings today."',
    options: [
      optText("a", "are", "are"),
      optText("b", "is", "is"),
      optText("c", "were", "were"),
      optText("d", "have been", "have been"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`along with` ले मुख्य कर्ता ('The school principal' — एकवचन) बदल्दैन।",
        en: "`along with` does not form a plural compound subject.",
      },
      c: {
        ne: "`today` ले वर्तमान काल र एकवचन कर्ता `is` जनाउँछ।",
        en: "`were` is both plural and past tense, clashing with `today`.",
      },
      d: {
        ne: "एकवचन कर्तासँग `have` होइन `has` र अहिलेको कार्य `today` मा `is` उपयुक्त हुन्छ।",
        en: "`have` fails singular agreement with `principal`.",
      },
    },
    explanation: {
      ne: "`as well as / along with / together with` ले जोडिएका दुई नाममध्ये **पहिलो कर्ता** (`The school principal`, singular) अनुसार **`is`** लाग्छ।",
      en: "Phrases like `along with` act as parenthetical modifiers; the verb agrees with the head noun **`The school principal` (`is`)**.",
    },
  },
  {
    nodeCode: "eng-13-globalization",
    title: "Wave 38 SEE Humanities/Mgmt #6 — Relative pronoun 'whose' vs 'whom'",
    difficulty: 3,
    marks: 1,
    tags: ["see", "english", "grammar", "relative-clause"],
    ne: 'उचित Relative Pronoun राख्नुहोस्: "The Nepalese engineer ________ solar inverter won the national award comes from Mustang."',
    en: 'Choose the correct relative pronoun: "The Nepalese engineer ________ solar inverter won the national award comes from Mustang."',
    options: [
      optText("a", "who", "who"),
      optText("b", "whom", "whom"),
      optText("c", "whose", "whose"),
      optText("d", "which", "which"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`who` पछाडि सिधै क्रिया आउँछ; यहाँ स्वामित्व देखाउने नाम `solar inverter` छ।",
        en: "`who` needs a following verb, whereas `solar inverter` shows possession.",
      },
      b: {
        ne: "`whom` कर्म कारक हो, स्वामित्व (`के को / कसको`) जनाउँदैन।",
        en: "`whom` marks an object pronoun, not possession.",
      },
      d: {
        ne: "व्यक्ति र स्वामित्व दुवैका लागि `which` प्रयोग हुँदैन।",
        en: "`which` does not denote human possession.",
      },
    },
    explanation: {
      ne: "नाम–स्वामित्व ('engineer's solar inverter') जनाउन **`whose`** प्रयोग हुन्छ।",
      en: "**`whose`** expresses possessive relationship (`the engineer's solar inverter`).",
    },
  },
  {
    nodeCode: "eng-16-success-celebration",
    title: "Wave 38 SEE Humanities/Mgmt #7 — Passive voice of modal perfect",
    difficulty: 4,
    marks: 1,
    tags: ["see", "english", "grammar", "voice"],
    ne: 'Passive Voice मा बदल्नुहोस्: **"Someone must have uploaded the SEE model paper."**',
    en: 'Choose the accurate Passive transformation: **"Someone must have uploaded the SEE model paper."**',
    options: [
      optText("a", "The SEE model paper must be uploaded.", "The SEE model paper must be uploaded."),
      optText(
        "b",
        "The SEE model paper has been uploaded by someone.",
        "The SEE model paper has been uploaded by someone.",
      ),
      optText("c", "The SEE model paper must have uploaded.", "The SEE model paper must have uploaded."),
      optText(
        "d",
        "The SEE model paper must have been uploaded.",
        "The SEE model paper must have been uploaded.",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`must have + V3` को निष्क्रिय रूप `must have been + V3` हुन्छ, `must be` होइन।",
        en: "Dropping `have` loses the past certainty modal tense.",
      },
      b: { ne: "मूल `must` मोडल क्रिया गायब हुनु हुँदैन।", en: "Deleting `must` alters modal meaning." },
      c: {
        ne: "`been` बिना कर्मवाच्य अपूर्ण र कर्तृवाच्य जस्तै देखिन्छ।",
        en: "Omitting `been` leaves the clause active and ungrammatical.",
      },
    },
    explanation: {
      ne: "Active `Modal + have + V3` को Passive रूप **`Modal + have been + V3`** र अस्पष्ट कर्ता `by someone` हटाइन्छ।",
      en: "`must have uploaded` converts to **`must have been uploaded`**, omitting vague `by someone`.",
    },
  },
  {
    nodeCode: "eng-18-media-entertainment",
    title: "Wave 38 SEE Humanities/Mgmt #8 — Preposition 'despite' vs 'in spite of'",
    difficulty: 3,
    marks: 1,
    tags: ["see", "english", "grammar", "connectives"],
    ne: 'सही वाक्य संयोजक छान्नुहोस्: "________ the heavy monsoon rain, thousands of students attended the science fair."',
    en: 'Choose the correct connective: "________ the heavy monsoon rain, thousands of students attended the science fair."',
    options: [
      optText("a", "In spite of (वा Despite)", "In spite of (or Despite)"),
      optText("b", "Although", "Although"),
      optText("c", "Despite of", "Despite of"),
      optText("d", "Even though", "Even though"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`Although` पछाडि पूर्ण उपवाक्य (Subject + Verb) आउनुपर्छ, Noun Phrase होइन।",
        en: "`Although` must introduce a full Subject + Verb clause.",
      },
      c: {
        ne: "`Despite` सँग कहिल्यै `of` जोडिँदैन (`Despite of` गलत अङ्ग्रेजी हो)।",
        en: "`Despite` never takes `of`.",
      },
      d: {
        ne: "`Even though` ले पनि Subject + Verb लिन्छ।",
        en: "`Even though` takes a finite clause, not a bare noun phrase.",
      },
    },
    explanation: {
      ne: "Noun Phrase (`the heavy monsoon rain`) का अगाडि **`In spite of`** (वा `of` बिना **`Despite`**) प्रयोग हुन्छ।",
      en: "Before a noun phrase, use **`In spite of`** or **`Despite`** (never `Although` or `Despite of`).",
    },
  },

  // ── Compulsory Nepali (9–16: c,d,a,b,d,a,b,c) ───────────────────────────────────────────
  {
    nodeCode: "nep-01-ujyalo-yatra",
    title: "Wave 38 SEE Humanities/Mgmt #9 — उपसर्ग र प्रत्यय (तद्धित/कृदन्त शब्द निर्माण)",
    difficulty: 2,
    marks: 1,
    tags: ["see", "nepali", "grammar"],
    ne: "'अविस्मरणीय' शब्द कुन–कुन उपसर्ग, धातु र प्रत्यय मिलेर बनेको छ ?",
    en: "Which prefix, root, and suffix decompose the Nepali word **'अविस्मरणीय'** correctly?",
    options: [
      optText("a", "अवि + स्मरण + ईय", "अवि + स्मरण + ईय"),
      optText("b", "अ + विस्मर + णीय", "अ + विस्मर + णीय"),
      optText("c", "अ + वि + स्मरण + ईय", "अ + वि + स्मरण + ईय"),
      optText("d", "अव + इस्मरण + ईय", "अव + इस्मरण + ईय"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "'अवि' एउटै उपसर्ग होइन; 'अ' र 'वि' दुई उपसर्ग हुन्।",
        en: "'अवि' splits into two prefixes: `अ` + `वि`.",
      },
      b: {
        ne: "'विस्मर' मूल शब्द होइन र प्रत्यय 'ईय' हो।",
        en: "Root noun/verb stem is `स्मरण` (`स्मृ`), not `विस्मर`.",
      },
      d: { ne: "सन्धि विच्छेदमा 'अव + इ' होइन, 'अ + वि' उपसर्ग रहन्छ।", en: "There is no `अव` prefix here." },
    },
    explanation: {
      ne: "मूल शब्द **स्मरण** का अगाडि **अ** र **वि** दुई उपसर्ग अनि पछाडि **ईय** प्रत्यय लागेर 'अविस्मरणीय' बन्दछ।",
      en: "Two prefixes (`अ + वि`) + base stem (`स्मरण`) + adjectival suffix (`ईय`) form **अविस्मरणीय**.",
    },
  },
  {
    nodeCode: "nep-03-chikitsa-bigyan",
    title: "Wave 38 SEE Humanities/Mgmt #10 — तत्सम, तद्भव र आगन्तुक शब्द पहिचान",
    difficulty: 3,
    marks: 1,
    tags: ["see", "nepali", "vocabulary"],
    ne: "तलका मध्ये संस्कृतबाट रूप परिवर्तन नभई जस्ताको तस्तै नेपालीमा आएका **तत्सम शब्दहरूको समूह** कुन हो ?",
    en: "Which option lists exclusively **Tatsam** words borrowed directly from Sanskrit without phonetic alteration?",
    options: [
      optText("a", "आँखा, हात, आगो, दुध", "आँखा, हात, आगो, दुध"),
      optText("b", "अस्पताल, डाक्टर, एक्सरे, बस", "अस्पताल, डाक्टर, एक्सरे, बस"),
      optText("c", "झ्याल, गुन्द्री, डोको, खुकुरी", "झ्याल, गुन्द्री, डोको, खुकुरी"),
      optText("d", "चिकित्सा, नेत्र, सूर्य, विद्यालय", "चिकित्सा, नेत्र, सूर्य, विद्यालय"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "आँखा (अक्षि), हात (हस्त), आगो (अग्नि), दुध (दुग्ध) संस्कृतबाट रूप बदलिएर आएका **तद्भव** शब्द हुन्।",
        en: "आँखा, हात, आगो, and दुध are **Tadbhav** derived forms.",
      },
      b: {
        ne: "अस्पताल, डाक्टर र बस अङ्ग्रेजी मूलका **आगन्तुक** शब्द हुन्।",
        en: "These are English loanwords (**Agantuk**).",
      },
      c: { ne: "डोको र गुन्द्री नेपाली मौलिक / ठेट देशी शब्द हुन्।", en: "These are indigenous Nepali terms." },
    },
    explanation: {
      ne: "**चिकित्सा, नेत्र, सूर्य, विद्यालय** संस्कृतका मूल हिज्जे (ष/त्र/य/र्य) सहित जस्ताको तस्तै प्रयुक्त **तत्सम** शब्द हुन्।",
      en: "Tatsam words retain pure Sanskrit orthography (**चिकित्सा, नेत्र, सूर्य, विद्यालय**).",
    },
  },
  {
    nodeCode: "nep-05-laxmi-prasad",
    title: "Wave 38 SEE Humanities/Mgmt #11 — नेपाली व्याकरण: समास र विग्रह",
    difficulty: 3,
    marks: 1,
    tags: ["see", "nepali", "samas"],
    ne: "**'त्रिवेणी'** र **'पीताम्बर'** समस्त शब्दहरू क्रमशः कुन–कुन समासका उदाहरण हुन् ?",
    en: "Identify the respective **Samas (compound)** types for **'त्रिवेणी'** and **'पीताम्बर'**:",
    options: [
      optText("a", "द्विगु समास र बहुब्रीहि समास", "Dwigu Samas and Bahuvrihi Samas"),
      optText("b", "द्वन्द्व समास र अव्ययीभाव समास", "Dwandwa Samas and Avyayibhava Samas"),
      optText("c", "कर्मधारय र तत्पुरुष समास", "Karmadharaya and Tatpurusha Samas"),
      optText("d", "केवल तत्पुरुष समास", "Tatpurusha for both"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "त्रिवेणीमा सङ्ख्यावाचक 'त्रि' (तीन) अगाडि भएकोले द्वन्द्व होइन द्विगु समास हो।",
        en: "A leading numeral (`त्रि`) marks Dwigu, not Dwandwa.",
      },
      c: {
        ne: "त्रिवेणी सङ्ख्यावाचक द्विगु हो र पीताम्बरले तेस्रो अर्थ (विष्णु/कृष्ण) बुझाउँछ।",
        en: "पीताम्बर points to a third referent (Lord Vishnu), defining Bahuvrihi.",
      },
      d: { ne: "दुवैमा विभक्ति लोप भएको तत्पुरुष होइन।", en: "Neither is Tatpurusha." },
    },
    explanation: {
      ne: "'तीन वेणीको समूह' = **द्विगु समास** (पहिलो पद सङ्ख्यावाचक); 'पहेँलो छ वस्त्र जसको (विष्णु)' = **बहुब्रीहि समास**।",
      en: "**त्रिवेणी** starts with numeral *three* (**Dwigu**), whereas **पीताम्बर** carries an external third meaning (**Bahuvrihi**).",
    },
  },
  {
    nodeCode: "nep-06-adhikar-thulo-ki-kartavya",
    title: "Wave 38 SEE Humanities/Mgmt #12 — वाच्य परिवर्तन (कर्तृवाच्यबाट कर्मवाच्य)",
    difficulty: 4,
    marks: 1,
    tags: ["see", "nepali", "vachya"],
    ne: "'विद्यार्थीहरूले असल व्यवहार सिक्छन् ।' यस कर्तृवाच्य वाक्यको **सही कर्मवाच्य रूप** कुन हो ?",
    en: "Convert into proper Nepali **Karmavachya (Passive Voice)**: 'विद्यार्थीहरूले असल व्यवहार सिक्छन् ।'",
    options: [
      optText("a", "विद्यार्थीहरू असल व्यवहार सिक्तछन् ।", "विद्यार्थीहरू असल व्यवहार सिक्तछन् ।"),
      optText("b", "विद्यार्थीहरूद्वारा असल व्यवहार सिकिन्छ ।", "विद्यार्थीहरूद्वारा असल व्यवहार सिकिन्छ ।"),
      optText("c", "विद्यार्थीहरूबाट असल व्यवहार सिकिनेछ ।", "विद्यार्थीहरूबाट असल व्यवहार सिकिनेछ ।"),
      optText("d", "विद्यार्थीहरूले असल व्यवहार सिके ।", "विद्यार्थीहरूले असल व्यवहार सिके ।"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "यहाँ कर्तामा 'द्वारा/बाट' र क्रियामा '-इ-' कर्मवाच्य प्रत्यय छैन।",
        en: "Neither agentive `द्वारा/बाट` nor passive stem `-इ-` is added.",
      },
      c: {
        ne: "मूल वाक्य सामान्य वर्तमान ('सिक्छन्') भएकाले भविष्यत् ('सिकिनेछ') काल बदल्न मिल्दैन।",
        en: "Changing present tense to future (`सिकिनेछ`) violates tense preservation.",
      },
      d: {
        ne: "यो सामान्य भूतकालको कर्तृवाच्य वाक्य हो।",
        en: "That converts tense into past active rather than passive.",
      },
    },
    explanation: {
      ne: "कर्तामा **द्वारा/बाट** लगाई कर्म ('असल व्यवहार', एकवचन) अनुसार वर्तमान कर्मवाच्य क्रिया **'सिकिन्छ'** राखिन्छ।",
      en: "Attach `द्वारा` to the agent and conjugate the verb passively in the same present tense (`सिक्छन्` -> **`सिकिन्छ`**).",
    },
  },
  {
    nodeCode: "nep-08-nepali-hamro-shram",
    title: "Wave 38 SEE Humanities/Mgmt #13 — अशुद्ध र शुद्ध नेपाली हिज्जे (वर्णविन्यास)",
    difficulty: 4,
    marks: 1,
    tags: ["see", "nepali", "spelling"],
    ne: "मानक नेपाली वर्णविन्यास अनुसार **सबै शब्द शुद्ध लेखिएको विकल्प** छान्नुहोस् :",
    en: "Identify the option in which **every Nepalese word is spelled accurately** according to standard orthography:",
    options: [
      optText("a", "सामाजिक, उज्वल, परिक्षा, श्रिमती", "सामाजिक, उज्वल, परिक्षा, श्रिमती"),
      optText("b", "समाजिक, उज्ज्वल, परीक्षा, श्रीमती", "समाजिक, उज्ज्वल, परीक्षा, श्रीमती"),
      optText("c", "सामाजिक, उज्जवल, परिक्षा, श्रीमति", "सामाजिक, उज्जवल, परिक्षा, श्रीमति"),
      optText("d", "सामाजिक, उज्ज्वल, परीक्षा, श्रीमती", "सामाजिक, उज्ज्वल, परीक्षा, श्रीमती"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "'उज्ज्वल' मा दुई आधा 'ज', 'परीक्षा' मा दीर्घ 'री' र 'श्रीमती' मा दीर्घ 'श्री/ती' हुनुपर्छ।",
        en: "`उज्वल`, `परिक्षा`, and `श्रिमती` contain vowel-length and geminate errors.",
      },
      b: {
        ne: "'समाज + इक = सामाजिक' मा आदि वृद्धि 'सा' हुन्छ, 'समाजिक' अशुद्ध हो।",
        en: "`समाजिक` misses initial vowel lengthening (`सामाजिक`).",
      },
      c: {
        ne: "'उज्ज्वल' र 'परीक्षा' अशुद्ध छन् अनि 'श्रीमती' को 'ती' दीर्घ हुन्छ।",
        en: "`उज्जवल`, `परिक्षा`, and `श्रीमति` violate Sanskrit-derived spelling rules.",
      },
    },
    explanation: {
      ne: "**सामाजिक** (`समाज+इक` आदि वृद्धि), **उज्ज्वल** (`उत्+ज्वल`), **परीक्षा** (दीर्घ `ई`) र **श्रीमती** (अन्त्य `ई` दीर्घ) मानक शुद्ध रूप हुन्।",
      en: "Standard orthography requires **सामाजिक, उज्ज्वल, परीक्षा, श्रीमती**.",
    },
  },
  {
    nodeCode: "nep-10-byabasayik-chithi",
    title: "Wave 38 SEE Humanities/Mgmt #14 — कारक र विभक्ति पहिचान",
    difficulty: 3,
    marks: 1,
    tags: ["see", "nepali", "karak"],
    ne: "'हिमालबाट चिसो बतास बह्यो ।' यस वाक्यमा **'हिमालबाट'** कुन कारक अन्तर्गत पर्दछ ?",
    en: "In the Nepalese sentence 'हिमालबाट चिसो बतास बह्यो ।', which grammatical case (**Karak**) does **'हिमालबाट'** represent?",
    options: [
      optText("a", "अपादान कारक (पृथक् वा उद्गम भाव)", "Apadan Karak (Ablative / separation)"),
      optText("b", "करण कारक (साधन)", "Karan Karak (Instrumental)"),
      optText("c", "सम्प्रदान कारक", "Sampradan Karak (Dative)"),
      optText("d", "अधिकरण कारक", "Adhikaran Karak (Locative)"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "'कलमले लेखियो' मा साधन बुझाउँदा मात्र करण कारक हुन्छ; यहाँ छुट्टिने/निस्रने भाव छ।",
        en: "`करण` marks instrument (`कलमले`), whereas `हिमालबाट` marks source/separation.",
      },
      c: {
        ne: "सम्प्रदान कारक ('लाइ / निम्ति') दान वा हितका लागि लाग्छ।",
        en: "Sampradan applies to recipients (`भाइलाई`).",
      },
      d: {
        ne: "अधिकरण कारक ('मा / माथि') स्थान वा समय आधारका लागि लाग्छ।",
        en: "Adhikaran denotes static location (`कोठामा`).",
      },
    },
    explanation: {
      ne: "कुनै स्थान वा वस्तुबाट अलग हुने, निस्कने वा उत्पन्न हुने भावमा पञ्चमी विभक्ति (**बाट/देखि**) सहित **अपादान कारक** हुन्छ।",
      en: "Source, emergence, or separation indicated by `बाट/देखि` defines **अपादान कारक (Ablative)**.",
    },
  },
  {
    nodeCode: "nep-11-kartavya",
    title: "Wave 38 SEE Humanities/Mgmt #15 — वाक्य संश्लेषण (सरल वाक्यबाट मिश्र वाक्य)",
    difficulty: 3,
    marks: 1,
    tags: ["see", "nepali", "vakya"],
    ne: "**'मिहिनेत गर्ने विद्यार्थी सधैँ सफल हुन्छ ।'** यस सरल वाक्यको सही **मिश्र वाक्य (Complex Sentence)** रूपान्तरण कुन हो ?",
    en: "Which option correctly transforms the simple sentence 'मिहिनेत गर्ने विद्यार्थी सधैँ सफल हुन्छ ।' into a **Complex Sentence (मिश्र वाक्य)**?",
    options: [
      optText("a", "विद्यार्थीले मिहिनेत गर्छ र सधैँ सफल हुन्छ ।", "विद्यार्थीले मिहिनेत गर्छ र सधैँ सफल हुन्छ ।"),
      optText("b", "जो विद्यार्थीले मिहिनेत गर्छ, ऊ सधैँ सफल हुन्छ ।", "जो विद्यार्थीले मिहिनेत गर्छ, ऊ सधैँ सफल हुन्छ ।"),
      optText("c", "मिहिनेती विद्यार्थीहरू सफल भएका छन् ।", "मिहिनेती विद्यार्थीहरू सफल भएका छन् ।"),
      optText("d", "विद्यार्थी सफल हुने कारण मिहिनेत हो ।", "विद्यार्थी सफल हुने कारण मिहिनेत हो ।"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "'र' संयोजकले जोडिएको दुई स्वतन्त्र वाक्य **संयुक्त वाक्य (Compound Sentence)** हो।",
        en: "Coordinating `र` creates a Compound sentence (`संयुक्त वाक्य`).",
      },
      c: {
        ne: "यसमा एउटै मात्र समापिका क्रिया भएकोले सरल वाक्य नै हो।",
        en: "With only one finite clause, this remains a simple sentence.",
      },
      d: { ne: "यसमा पनि मुख्य र आश्रित उपवाक्य जोडी छैन।", en: "It lacks a subordinator pair (`जो ... ऊ`)." },
    },
    explanation: {
      ne: "सापेक्ष संयोजक **'जो ... ऊ'** (वा 'जसले ... ऊ') ले आश्रित र मुख्य उपवाक्य जोड्दा **मिश्र वाक्य** बन्छ।",
      en: "Correlative subordinators **`जो ... ऊ`** join a dependent clause to the main clause to form a **Complex Sentence**.",
    },
  },
  {
    nodeCode: "nep-16-aayam",
    title: "Wave 38 SEE Humanities/Mgmt #16 — नेपाली काल र पक्ष (अभ्यस्त भूत)",
    difficulty: 4,
    marks: 1,
    tags: ["see", "nepali", "tense-aspect"],
    ne: "बाल्यकालमा नियमित रूपमा दोहोरिने बानी वा अभ्यास बुझाउने **अभ्यस्त भूत पक्ष (Habitual Past Aspect)** को शुद्ध वाक्य कुन हो ?",
    en: "Which sentence correctly uses the **Habitual Past Aspect (अभ्यस्त भूत पक्ष)** in Nepali?",
    options: [
      optText(
        "a",
        "हामी सानो छँदा बिहानै खोलामा पौडी खेलिरहेका छौँ ।",
        "हामी सानो छँदा बिहानै खोलामा पौडी खेलिरहेका छौँ ।",
      ),
      optText(
        "b",
        "हामी सानो छँदा बिहानै खोलामा पौडी खेलेका थियौँ ।",
        "हामी सानो छँदा बिहानै खोलामा पौडी खेलेका थियौँ ।",
      ),
      optText("c", "हामी सानो छँदा बिहानै खोलामा पौडी खेल्थ्यौँ ।", "हामी सानो छँदा बिहानै खोलामा पौडी खेल्थ्यौँ ।"),
      optText("d", "हामी भोलि बिहानै खोलामा पौडी खेल्नेछौँ ।", "हामी भोलि बिहानै खोलामा पौडी खेल्नेछौँ ।"),
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "यो अपूर्ण वर्तमान पक्ष हो।", en: "`खेलिरहेका छौँ` is Present Continuous." },
      b: {
        ne: "यो पूर्ण भूत पक्ष (कुनै एक काम सकिएको) हो, नियमित बानी होइन।",
        en: "`खेलेका थियौँ` denotes Past Perfect, not repeated past habit.",
      },
      d: { ne: "यो सामान्य भविष्यत् काल हो।", en: "`खेल्नेछौँ` is Simple Future." },
    },
    explanation: {
      ne: "धातुमा **'-थ्यो / -थ्यौँ / -थे'** प्रत्यय लागी विगतको नियमित अभ्यास जनाउने क्रिया **'खेल्थ्यौँ'** अभ्यस्त भूत पक्ष हो।",
      en: "The verb suffix **`-थ्यौँ`** (`खेल्थ्यौँ` = *used to play*) marks the **Habitual Past Aspect**.",
    },
  },

  // ── Social Studies (17–22: a,b,c,d,b,c) ────────────────────────────────────────────────
  {
    nodeCode: "soc-02-development",
    title: "Wave 38 SEE Humanities/Mgmt #17 — Federal Nepal Province & Local unit structure",
    difficulty: 2,
    marks: 1,
    tags: ["see", "social", "nepal-geography", "federalism"],
    ne: "नेपालको वर्तमान प्रशासनिक विभाजनअनुसार जम्मा ७७ जिल्ला र कतिवटा **स्थानीय तह (Local Levels)** र **महानगरपालिका** रहेका छन् ?",
    en: "Under Nepal's federal administrative structure across 77 districts, how many **Local Levels** and **Metropolitan Cities** exist in total?",
    options: [
      optText("a", "७५३ स्थानीय तह र ६ महानगरपालिका", "753 Local Levels and 6 Metropolitan Cities"),
      optText("b", "७५३ स्थानीय तह र ११ महानगरपालिका", "753 Local Levels and 11 Metropolitan Cities"),
      optText("c", "२७६ स्थानीय तह र ६ महानगरपालिका", "276 Local Levels and 6 Metropolitan Cities"),
      optText("d", "४६० स्थानीय तह र ४ महानगरपालिका", "460 Local Levels and 4 Metropolitan Cities"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "११ वटा **उपमहानगरपालिका** (Sub-Metropolitan) हुन्, महानगरपालिका ६ मात्र छन्।",
        en: "11 is the count of Sub-Metropolitan Cities, while Metropolitan Cities equal 6.",
      },
      c: {
        ne: "२७६ नगरपालिका मात्र हुन् (कुल ७५३ = ६ महानगर + ११ उपमहानगर + २७६ नगर + ४६० गाउँपालिका)।",
        en: "276 refers strictly to Municipalities.",
      },
      d: { ne: "४६० गाउँपालिकाको सङ्ख्या मात्र हो।", en: "460 refers solely to Rural Municipalities." },
    },
    explanation: {
      ne: "६ महानगरपालिका (काठमाडौँ, ललितपुर, पोखरा, भरतपुर, वीरगञ्ज, विराटनगर) + ११ उपमहानगर + २७६ नगर + ४६० गाउँ = **७५३ स्थानीय तह**।",
      en: "Nepal comprises **753 Local Levels**: **6 Metropolitan**, 11 Sub-Metropolitan, 276 Urban, and 460 Rural Municipalities.",
    },
  },
  {
    nodeCode: "soc-04-social-problems",
    title: "Wave 38 SEE Humanities/Mgmt #18 — Article 24 Untouchability & Constitutional Commission",
    difficulty: 3,
    marks: 1,
    tags: ["see", "social", "constitution"],
    ne: "नेपालको संविधान २०७२ ले **दलित हक** (धारा ४०) सँगै भाग २७ मा कुन स्वतन्त्र **संवैधानिक आयोगहरू** मार्फत सामाजिक न्याय र समावेशिता अनुगमन गर्दछ ?",
    en: "In Part 27 of Nepal's Constitution 2072 BS, which set of **independent Constitutional Commissions** monitors social justice and inclusion?",
    options: [
      optText("a", "केवल योजना आयोगमात्र", "National Planning Commission alone"),
      optText(
        "b",
        "राष्ट्रिय महिला, दलित, समावेशी, आदिवासी जनजाति, मधेसी, थारू र मुस्लिम आयोग",
        "National Women, Dalit, Inclusion, Janajati, Madhesi, Tharu & Muslim Commissions",
      ),
      optText("c", "व्यापार प्रवर्द्धन केन्द्रमात्र", "Trade Export Promotion Center only"),
      optText("d", "नेपाल राष्ट्र बैंकमात्र", "Nepal Rastra Bank only"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "योजना आयोग कार्यकारिणी नीति निकाय हो, भाग २७ को संवैधानिक समावेशी आयोग होइन।",
        en: "NPC is an executive advisory body, not a Part 27 commission.",
      },
      c: { ne: "यो व्यापार सहजीकरण निकाय हो।", en: "TEPC handles exports." },
      d: { ne: "NRB केन्द्रीय मौद्रिक बैंक हो।", en: "NRB is Nepal's central bank." },
    },
    explanation: {
      ne: "संविधान २०७२ को भाग २७ ले पिछडिएका वर्ग र समुदायका हक संरक्षणका लागि ७ विशेष **संवैधानिक आयोग** गठन गरेको छ।",
      en: "Part 27 establishes dedicated constitutional commissions (Women, Dalit, Inclusion, Indigenous Nationalities, Madhesi, Tharu, Muslim) to safeguard equity.",
    },
  },
  {
    nodeCode: "soc-05-civic-sense",
    title: "Wave 38 SEE Humanities/Mgmt #19 — Writs jurisdiction of Supreme Court (Article 133)",
    difficulty: 4,
    marks: 1,
    tags: ["see", "social", "civics", "judiciary"],
    ne: "कुनै नागरिकलाई गैरकानुनी रूपमा थुनामा राखिएमा **तुरुन्त अदालतमा सशरीर उपस्थित गराई रिहाइको आदेश दिन** सर्वोच्च वा उच्च अदालतले कुन रिट जारी गर्छ ?",
    en: "When a citizen is unlawfully detained, which constitutional **Writ** orders authorities to produce the detainee physically in court?",
    options: [
      optText("a", "परमादेश (Mandamus)", "Mandamus"),
      optText("b", "अधिकारपृच्छा (Quo Warranto)", "Quo Warranto"),
      optText("c", "बन्दीप्रत्यक्षीकरण (Habeas Corpus)", "Habeas Corpus"),
      optText("d", "उत्प्रेषण (Certiorari)", "Certiorari"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "परमादेश सार्वजनिक अधिकारीलाई कानुनी कर्तव्य पूरा गर्न दिइने आदेश हो।",
        en: "Mandamus compels officials to perform public duties.",
      },
      b: {
        ne: "अधिकारपृच्छा सार्वजनिक पद धारण गरेको वैधानिकता सोध्ने रिट हो।",
        en: "Quo Warranto questions authority to hold public office.",
      },
      d: {
        ne: "उत्प्रेषण तल्लो निकायको गैरकानुनी निर्णय बदर गर्ने रिट हो।",
        en: "Certiorari quashes ultra-vires lower court/quasi-judicial orders.",
      },
    },
    explanation: {
      ne: "**बन्दीप्रत्यक्षीकरण (Habeas Corpus = 'शरीर उपस्थित गर')** व्यक्तिको वैयक्तिक स्वतन्त्रता जोगाउने सर्वोच्च रिट हो।",
      en: "**Habeas Corpus** safeguards personal liberty by challenging illegal detention.",
    },
  },
  {
    nodeCode: "soc-06-our-earth",
    title: "Wave 38 SEE Humanities/Mgmt #20 — Monsoon mechanism and rainshadow Mustang/Dolpa",
    difficulty: 4,
    marks: 1,
    tags: ["see", "social", "geography"],
    ne: "नेपालमा पोखरा (लुम्ले) मा अत्यधिक वर्षा हुँदा अन्नपूर्ण र धवलागिरि हिमशृङ्खला पारिको **मुस्ताङ र उपल्लो डोल्पा** सुख्खा मरुभूमि जस्तै कम वर्षा हुनुको भौगोलिक कारण के हो ?",
    en: "Why do **Mustang and Upper Dolpa** remain arid while Pokhara/Lumle just south of the Annapurna–Dhaulagiri massif receives Nepal's heaviest monsoon rainfall?",
    options: [
      optText("a", "मुस्ताङ समुद्री सतहभन्दा तल भएकाले", "Mustang lies below sea level"),
      optText("b", "त्यहाँ भूमध्यरेखीय तातो हावा मात्र चल्ने भएकाले", "Equatorial trade winds blow year-round"),
      optText("c", "त्यहाँ वर्षभरि शून्य डिग्री तापक्रम मात्र रहने भएकाले", "Air temperatures never exceed freezing"),
      optText(
        "d",
        "उच्च हिमालको उत्तरतिरको **वृष्टिछाया क्षेत्र (Rain-Shadow Leeward Zone)** मा परेकाले",
        "They lie inside the **orographic rain-shadow (leeward) zone** north of high peaks",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "मुस्ताङ $2{,}800+$ मि. उच्च हिमाली उपत्यका हो।",
        en: "Mustang sits at high elevation above 2,800 m.",
      },
      b: {
        ne: "नेपालमा बङ्गालको खाडीबाट मनसुनी हावा चल्छ।",
        en: "Summer monsoon arrives from the Bay of Bengal.",
      },
      c: {
        ne: "ग्रीष्म ऋतुमा मुस्ताङमा तापक्रम न्यानो हुन्छ तर ओसिलो बादल पर्वत नाघेर आउँदैन।",
        en: "Lack of moisture—not permanent sub-zero temperatures—causes aridity.",
      },
    },
    explanation: {
      ne: "बङ्गालको खाडीबाट आउने जलवाष्पयुक्त मनसुन उच्च हिमालको दक्षिणी पाखामा ठोक्किएर बर्सन्छ र उत्तरी पाखामा सुख्खा **वृष्टिछाया (Rain Shadow)** बन्छ।",
      en: "Moist monsoon winds shed rain on the windward southern slopes, leaving dry descending air over the northern **rain-shadow valleys** of Mustang and Manang.",
    },
  },
  {
    nodeCode: "soc-07-our-past",
    title: "Wave 38 SEE Humanities/Mgmt #21 — Sugauli Treaty year & territorial impact",
    difficulty: 3,
    marks: 1,
    tags: ["see", "social", "history"],
    ne: "नेपाल–अङ्ग्रेज युद्ध (१८१४–१८१६) पश्चात् भएको **सुगौली सन्धि (३ मार्च १८१६)** ले नेपालको पूर्वी–पश्चिमी सिमाना कहाँ सीमित गर्‍यो ?",
    en: "Following the Anglo-Nepal War (1814–1816), what river boundaries were imposed by the **Treaty of Sugauli (ratified March 1816)**?",
    options: [
      optText("a", "पूर्व टिस्टा र पश्चिम काँगडा", "Teesta in the east and Kangra in the west"),
      optText(
        "b",
        "पूर्व मेची नदी र पश्चिम महाकाली नदी",
        "Mechi River in the east and Mahakali River in the west",
      ),
      optText("c", "पूर्व कोशी र पश्चिम गण्डकी", "Koshi in the east and Gandaki in the west"),
      optText("d", "पूर्व ब्रह्मपुत्र र पश्चिम सतलज", "Brahmaputra and Sutlej"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "सन्धिपूर्व विशाल नेपालको सिमाना पूर्व टिस्टादेखि पश्चिम काँगडा–सतलजसम्म थियो।",
        en: "Teesta–Kangra was Nepal's maximum border prior to 1816.",
      },
      c: {
        ne: "मेची र महाकाली आधुनिक पूर्वी र पश्चिमी सिमाना हुन्।",
        en: "Koshi and Gandaki are internal river basins.",
      },
      d: {
        ne: "सुगौली सन्धिले मेची र महाकाली तोकेको हो (पछि १८६० मा नयाँ मुलुक बाँके, बर्दिया, कैलाली, कञ्चनपुर फिर्ता भयो)।",
        en: "Mechi and Mahakali became Nepal's east–west borders.",
      },
    },
    explanation: {
      ne: "वि.सं. १८७२ (१८१६ ई.) को सुगौली सन्धिअनुसार नेपालले एक–तिहाइ भूभाग गुमाएर **पूर्व मेची र पश्चिम महाकाली** भित्र सीमित हुनुपर्‍यो।",
      en: "The **Treaty of Sugauli (1816)** restricted Nepal from Teesta–Sutlej to the **Mechi–Mahakali** corridor.",
    },
  },
  {
    nodeCode: "soc-09-international-relations",
    title: "Wave 38 SEE Humanities/Mgmt #22 — Panchsheel & UN membership year of Nepal",
    difficulty: 3,
    marks: 1,
    tags: ["see", "social", "diplomacy", "un"],
    ne: "नेपाल संयुक्त राष्ट्रसङ्घ (UN) को सदस्य कहिले बन्यो र नेपालको असंलग्न परराष्ट्र नीतिको प्रमुख आधार के हो ?",
    en: "When was **Nepal admitted to the United Nations**, and what core principle underpins its foreign policy?",
    options: [
      optText("a", "सन् १९४५ — सैन्य गठबन्धन", "1945 — Military alignment"),
      optText("b", "सन् १९७० — एकपक्षीय कूटनीति", "1970 — Unilateral isolation"),
      optText(
        "c",
        "सन् १९५५ डिसेम्बर १४ — पञ्चशील र असंलग्नता (Non-Alignment)",
        "December 14, 1955 — Panchsheel & Non-Alignment",
      ),
      optText("d", "सन् १९९० — नाटो सदस्यता", "1990 — NATO integration"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सन् १९४५ मा UN स्थापना भए पनि नेपालको सदस्यता १९५५ मा स्वीकृत भएको हो।",
        en: "While the UN formed in 1945, Nepal joined a decade later in 1955.",
      },
      b: {
        ne: "नेपाल असंलग्न आन्दोलनको संस्थापकमध्ये एक हो।",
        en: "Nepal actively joined the Non-Aligned Movement early on.",
      },
      d: { ne: "नेपाल कुनै पनि सैन्य गठबन्धनमा संलग्न छैन।", en: "Nepal is constitutional non-aligned." },
    },
    explanation: {
      ne: "नेपालले **१९५५ डिसेम्बर १४** मा UN सदस्यता प्राप्त गर्‍यो र **संविधानको धारा ५१(ड)** बमोजिम UN बडापत्र, **पञ्चशील र असंलग्नता** अवलम्बन गर्दछ।",
      en: "Nepal joined the UN on **14 Dec 1955** and guides diplomacy by the **UN Charter, Panchsheel, and Non-Alignment**.",
    },
  },

  // ── Optional Economics (23–27: d,a,c,d,a) ──────────────────────────────────────────────
  {
    nodeCode: "econ-01-basic-concepts",
    title: "Wave 38 SEE Humanities/Mgmt #23 — Wealth vs Welfare Economics definitions",
    difficulty: 2,
    marks: 1,
    tags: ["see", "economics", "definitions"],
    ne: "*'अर्थशास्त्र मानव जातिको दैनिक जीवनव्यवहार र भौतिक कल्याण प्राप्तिका साधनको अध्ययन हो'* भनी **कल्याणकेन्द्रित परिभाषा (Welfare Definition)** कसले दिएका हुन् ?",
    en: "Who defined Economics as a study of mankind in the **ordinary business of life focusing on material welfare**?",
    options: [
      optText("a", "लियोनेल रबिन्स (दुर्लभता र छनोट)", "Lionel Robbins"),
      optText("b", "एडम स्मिथ (धनको विज्ञान)", "Adam Smith"),
      optText("c", "कार्ल मार्क्स", "Karl Marx"),
      optText("d", "अल्फ्रेड मार्शल (Alfred Marshall)", "Alfred Marshall"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "रबिन्स (१९३२) ले **दुर्लभता र छनोट (Scarcity)** केन्द्रित आधुनिक परिभाषा दिए।",
        en: "Robbins gave the scarcity/choice definition.",
      },
      b: {
        ne: "एडम स्मिथ (१७७६, *Wealth of Nations*) ले **धन (Wealth)** केन्द्रित परिभाषा दिए।",
        en: "Adam Smith gave the classical wealth definition.",
      },
      c: { ne: "मार्क्स राजनीतिक अर्थशास्त्रका समाजवादी चिन्तक हुन्।", en: "Marx authored *Das Kapital*." },
    },
    explanation: {
      ne: "**अल्फ्रेड मार्शल (१८९०, *Principles of Economics*)** ले धनभन्दा मानव **कल्याण (Material Welfare)** लाई प्राथमिकता दिए।",
      en: "**Alfred Marshall** shifted economics from pure wealth accumulation toward **human material welfare**.",
    },
  },
  {
    nodeCode: "econ-02-microeconomics",
    title: "Wave 38 SEE Humanities/Mgmt #24 — Law of Diminishing Marginal Utility equilibrium",
    difficulty: 4,
    marks: 1,
    tags: ["see", "economics", "utility"],
    ne: "हास्मान सीमान्त उपयोगिता नियम अनुसार **कुल उपयोगिता (TU) अधिकतम** भएको बिन्दुमा **सीमान्त उपयोगिता (MU)** को मान कति हुन्छ ?",
    en: "According to the Law of Diminishing Marginal Utility, what is the value of **Marginal Utility (MU)** exactly when **Total Utility (TU) reaches its maximum**?",
    options: [
      optText("a", "शून्य ($MU = 0$ — पूर्ण सन्तुष्टि बिन्दु)", "Zero ($MU = 0$, point of satiety)"),
      optText("b", "अधिकतम र धनात्मक", "Maximum positive"),
      optText("c", "ऋणात्मक ($MU < 0$)", "Negative ($MU < 0$)"),
      optText("d", "अनन्त ($\\infty$)", "Infinite"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "MU उच्च हुँदा कुल उपयोगिता अझ बढ्दो क्रममा हुन्छ।",
        en: "When MU is positive, TU continues climbing.",
      },
      c: { ne: "$MU < 0$ हुँदा कुल उपयोगिता **घट्न थाल्छ**।", en: "Negative MU pulls TU downward." },
      d: {
        ne: "अतिरिक्त एकाइ उपभोगसँगै MU लगातार घट्दै जाने हुँदा अनन्त हुँदैन।",
        en: "Diminishing MU declines toward zero.",
      },
    },
    explanation: {
      ne: "जबसम्म $MU > 0$, TU बढ्छ; **$MU = 0$ हुँदा TU अधिकतम (Point of Satiety)** हुन्छ र त्यसपछि $MU < 0$ भई TU घट्छ।",
      en: "**TU peaks exactly at $MU = 0$** (Point of Satiety); beyond that unit, negative MU reduces total satisfaction.",
    },
  },
  {
    nodeCode: "econ-03-macroeconomics",
    title: "Wave 38 SEE Humanities/Mgmt #25 — Real vs Nominal Per Capita Income",
    difficulty: 3,
    marks: 1,
    tags: ["see", "economics", "macro"],
    ne: "कुनै देशको राष्ट्रिय आय रु. ५,५०० अर्ब र कुल जनसङ्ख्या २.७५ करोड छ भने **प्रतिव्यक्ति आय (Per Capita Income)** कति हुन्छ ?",
    en: "If National Income equals NPR 5,500 billion and population is 27.5 million ($2.75$ crore), what is **Per Capita Income**?",
    options: [
      optText("a", "NPR 1,00,000", "NPR 1,00,000"),
      optText("b", "NPR 1,50,000", "NPR 1,50,000"),
      optText("c", "NPR 2,00,000", "NPR 2,00,000"),
      optText("d", "NPR 20,000", "NPR 20,000"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$5{,}500 \\div 27.5\\text{ million}$ मा $1{,}00{,}000$ होइन $2{,}00{,}000$ आउँछ।",
        en: "Notice $5500 / 27.5 = 200$, yielding NPR 2,00,000.",
      },
      b: { ne: "भागफल $5500 / 27.5 = 200$ हजार हुन्छ।", en: "$5500 / 27.5 = 200$." },
      d: {
        ne: "एक शून्य कम गणना भएको छ ($10^9 / 10^6 = 10^3$)।",
        en: "Remember $1\\text{ billion} / 1\\text{ million} = 1{,}000$.",
      },
    },
    explanation: {
      ne: "$\\text{PCI} = \\frac{5{,}500 \\times 10^9}{27.5 \\times 10^6} = 200 \\times 1{,}000 = \\mathbf{\\text{रु. } 2{,}00{,}000}$।",
      en: "$\\text{Per Capita Income} = (5{,}500\\text{ B}) / (27.5\\text{ M}) = \\mathbf{\\text{NPR } 2,00,000}$.",
    },
  },
  {
    nodeCode: "econ-04-development",
    title: "Wave 38 SEE Humanities/Mgmt #26 — Vicious circle of poverty (Nurkse)",
    difficulty: 4,
    marks: 1,
    tags: ["see", "economics", "development"],
    ne: "रेग्नार नर्क्से (Ragnar Nurkse) को **गरिबीको दुष्चक्र (Vicious Circle of Poverty)** को आपूर्ति पक्षले विकासोन्मुख देशमा किन न्यून पुँजी निर्माण हुन्छ भनी देखाउँछ ?",
    en: "According to Ragnar Nurkse's **supply side of the Vicious Circle of Poverty**, why does low capital formation persist?",
    options: [
      optText("a", "अत्यधिक आय -> उच्च बचत -> अति लगानी", "High income -> high saving -> over-investment"),
      optText("b", "उच्च उत्पादकत्व -> कम गरिबी", "High productivity -> falling poverty"),
      optText("c", "असीमित विदेशी पुँजी प्रवाह", "Unlimited capital inflows"),
      optText(
        "d",
        "न्यून वास्तविक आय -> न्यून बचत क्षमता -> न्यून लगानी र पुँजी अभाव -> न्यून उत्पादकत्व",
        "Low real income -> low saving capacity -> low investment/capital -> low productivity",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "उच्च बचतले त दुष्चक्र तोड्छ, बनाउँदैन।", en: "High savings represent a virtuous cycle of growth." },
      b: { ne: "उच्च उत्पादकत्वले गरिबी घटाउँछ।", en: "High productivity raises incomes." },
      c: { ne: "न्यून पुँजी र प्रविधि अभाव मूल समस्या हो।", en: "Capital scarcity defines the supply-side trap." },
    },
    explanation: {
      ne: "'देश गरिब छ किनकि ऊ गरिब छ': **न्यून आय → न्यून बचत → न्यून लगानी → न्यून पुँजी → न्यून उत्पादकत्व → पुनः न्यून आय**।",
      en: "Supply-side cycle: **Low Income → Low Saving → Low Investment → Low Capital → Low Productivity → Low Income**.",
    },
  },
  {
    nodeCode: "econ-05-nepal-economy",
    title: "Wave 38 SEE Humanities/Mgmt #27 — Hydropower theoretical vs feasible potential of Nepal",
    difficulty: 2,
    marks: 1,
    tags: ["see", "economics", "nepal-economy", "energy"],
    ne: "नेपालको कुल **सैद्धान्तिक जलविद्युत उत्पादन क्षमता करिब ८३,००० मेगावाट** मानिँदा **आर्थिक तथा प्राविधिक रूपमा सम्भाव्य (Economically Feasible) क्षमता** करिब कति अनुमानित छ ?",
    en: "While Nepal's theoretical hydropower potential is ~83,000 MW, approximately how much is estimated as **economically and technically feasible**?",
    options: [
      optText("a", "करिब ४२,००० – ४३,००० मेगावाट", "Around 42,000 – 43,000 MW"),
      optText("b", "केवल १,००० मेगावाट", "Only 1,000 MW"),
      optText("c", "५,००,००० मेगावाट", "500,000 MW"),
      optText("d", "शून्य", "Zero MW"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "नेपालमा हाल जडित क्षमता नै ३,०००+ MW नाघिसकेको छ।",
        en: "Installed capacity already exceeds 3,000 MW.",
      },
      c: {
        ne: "५ लाख MW सैद्धान्तिकभन्दा पनि ६ गुणा बढी हो।",
        en: "83,000 MW is the total theoretical upper ceiling.",
      },
      d: {
        ne: "नेपालको पहाडी नदी प्रणाली ऊर्जा भण्डार हो।",
        en: "Steep river gradients provide massive feasible potential.",
      },
    },
    explanation: {
      ne: "डा. हरिमान श्रेष्ठको ऐतिहासिक अध्ययनअनुसार ८३,००० MW सैद्धान्तिकमध्ये करिब **४२,०००–४३,००० MW आर्थिक रूपले सम्भाव्य** छ।",
      en: "Approximately **42,000–43,000 MW** (around half of the ~83,000 MW theoretical maximum) is economically viable.",
    },
  },

  // ── Optional Account (28–32: b,c,d,a,b) ────────────────────────────────────────────────
  {
    nodeCode: "acc-04-tax",
    title: "Wave 38 SEE Humanities/Mgmt #28 — Nepal VAT standard rate calculation",
    difficulty: 2,
    marks: 1,
    tags: ["see", "accountancy", "tax", "vat"],
    ne: "एउटा किताब पसलले मूल्य अभिवृद्धि कर (VAT) बाहेक रु. ५०,००० को शैक्षिक सामग्री बेच्यो। नेपालको **१३% मानक VAT** जोड्दा ग्राहकले कुल कति भुक्तानी गर्नुपर्छ ?",
    en: "A stationery supplier sells books/equipment worth NPR 50,000 before tax. Including Nepal's **standard 13% VAT**, what is the total invoice amount?",
    options: [
      optText("a", "NPR 55,000", "NPR 55,000"),
      optText("b", "NPR 56,500", "NPR 56,500"),
      optText("c", "NPR 63,000", "NPR 63,000"),
      optText("d", "NPR 53,000", "NPR 53,000"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "१०% करमा रु. ५५,००० हुन्छ; नेपालको VAT दर १३% हो।",
        en: "NPR 55,000 applies a 10% rate rather than Nepal's 13% VAT.",
      },
      c: { ne: "५०,००० को १३% रु. ६,५०० हुन्छ, १३,००० होइन।", en: "13% of 50,000 is NPR 6,500, not 13,000." },
      d: { ne: "कर रकम ५००० + १५०० = ६५०० हुन्छ।", en: "Verify $50,000 \\times 0.13 = 6,500$." },
    },
    explanation: {
      ne: "$\\text{VAT} = 50{,}000 \\times 13\\% = 6{,}500$; कुल बिल $= 50{,}000 + 6{,}500 = \\mathbf{\\text{रु. } 56{,}500}$।",
      en: "$\text{VAT} = 50,000 \\times 13\\% = 6,500$, giving Total Invoice $= \\mathbf{\\text{NPR } 56,500}$.",
    },
  },
  {
    nodeCode: "acc-06-bank-reconciliation",
    title: "Wave 38 SEE Humanities/Mgmt #29 — Cheque issued but not presented in BRS",
    difficulty: 3,
    marks: 1,
    tags: ["see", "accountancy", "brs"],
    ne: "नगदी किताब (Cash Book) को **अनुकूल बैंक मौज्दात (Dr.)** बाट BRS सुरु गर्दा **'चेक जारी गरिएको तर बैंकमा भुक्तानीका लागि प्रस्तुत नभएको (Cheque issued but not presented)'** रु. १८,००० के गरिन्छ ?",
    en: "Starting a BRS from **Favourable Cash Book Balance**, how is **NPR 18,000 of cheques issued but not yet presented** at bank adjusted?",
    options: [
      optText("a", "घटाइन्छ (Deducted)", "Deducted"),
      optText("b", "पूर्णतया बेवास्ता गरिन्छ", "Ignored altogether"),
      optText(
        "c",
        "जोडिन्छ (Added), किनकि बैंकले अझै पैसा काटेको छैन",
        "Added back, because the bank has not yet deducted the payment",
      ),
      optText("d", "बिक्री खातामा सारिन्छ", "Transferred to Sales A/c"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "चेक काट्ने बित्तिकै Cash Book घटिसकेको छ तर Pass Book उच्च छ; मिलाउन जोड्नुपर्छ।",
        en: "Cash Book already subtracted the check while Pass Book still holds the higher amount; add back to match Pass Book.",
      },
      b: {
        ne: "यो समय–भिन्नता (Timing difference) को मुख्य बुँदा हो।",
        en: "Unpresented checks are a classic BRS timing difference.",
      },
      d: { ne: "यसले बिक्री खातालाई असर गर्दैन।", en: "Unpresented checks do not alter Sales." },
    },
    explanation: {
      ne: "Cash Book मौज्दात घटेको तर Pass Book नघटेको हुनाले अनुकूल Cash Book बाट Pass Book पुग्न **रु. १८,००० जोडिन्छ**।",
      en: "Pass Book remains higher by NPR 18,000 until encashment, so **add** it back when reconciling from favourable Cash Book balance.",
    },
  },
  {
    nodeCode: "acc-08-final-accounts",
    title: "Wave 38 SEE Humanities/Mgmt #30 — Gross Profit from Net Sales and COGS",
    difficulty: 3,
    marks: 1,
    tags: ["see", "accountancy", "final-accounts"],
    ne: "व्यापार खाता (Trading Account) मा नेट बिक्री रु. ४,५०,०००, सुरु मौज्दात रु. ६०,०००, खुद खरिद रु. २,८०,००० र प्रत्यक्ष खर्च रु. ३०,००० अनि **अन्तिम मौज्दात रु. ५०,०००** छ भने **कुल नाफा (Gross Profit)** कति हुन्छ ?",
    en: "With Net Sales NPR 4,50,000, Opening Stock NPR 60,000, Net Purchases NPR 2,80,000, Direct Expenses NPR 30,000, and **Closing Stock NPR 50,000**, find **Gross Profit**:",
    options: [
      optText("a", "NPR 80,000", "NPR 80,000"),
      optText("b", "NPR 1,00,000", "NPR 1,00,000"),
      optText("c", "NPR 3,20,000", "NPR 3,20,000"),
      optText("d", "NPR 1,30,000", "NPR 1,30,000"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "क्रेडिटमा अन्तिम मौज्दात रु. ५०,००० जोड्न छुटेको छ।",
        en: "You omitted Closing Stock (NPR 50,000) from COGS/credit total.",
      },
      b: {
        ne: "प्रत्यक्ष खर्च रु. ३०,००० घटाउन ध्यान दिनुहोस् ($5{,}00{,}000 - 3{,}70{,}000$)।",
        en: "Check Trading Credit ($5,00,000$) minus Debit ($3,70,000$).",
      },
      c: {
        ne: "रु. ३,२०,००० त बेचेको मालको लागत (COGS) मात्र हो।",
        en: "NPR 3,20,000 is COGS, not Gross Profit.",
      },
    },
    explanation: {
      ne: "Credit $= 4{,}50{,}000 + 50{,}000 = 5{,}00{,}000$; Debit $= 60{,}000 + 2{,}80{,}000 + 30{,}000 = 3{,}70{,}000$; Gross Profit $= \\mathbf{1{,}30{,}000}$।",
      en: "COGS $= 60k + 280k + 30k - 50k = 3,20,000$; Gross Profit $= 4,50,000 - 3,20,000 = \\mathbf{\\text{NPR } 1,30,000}$.",
    },
  },
  {
    nodeCode: "acc-09-govt-accounting",
    title: "Wave 38 SEE Humanities/Mgmt #31 — Single-entry vs Double-entry & New Accounting System",
    difficulty: 3,
    marks: 1,
    tags: ["see", "accountancy", "govt-accounting"],
    ne: "नेपालको सरकारी लेखा प्रणालीमा **नयाँ लेखा प्रणाली (New Accounting System, वि.सं. २०१८)** लागू हुनुअघि प्रचलित 'स्याहा स्रेस्ता' र 'फारम स्रेस्ता' कुन प्रणालीमा आधारित थिए ?",
    en: "Before Nepal adopted the **New Accounting System (2018 BS / 1961)** based on double-entry bookkeeping, traditional Syaha & Faram Shresta relied on:",
    options: [
      optText("a", "एकहोरो लेखा प्रणाली (Single-Entry System)", "Single-Entry accounting system"),
      optText("b", "कम्प्युटराइज्ड ब्लकचेन लेजर", "Blockchain distributed ledger"),
      optText("c", "अन्तर्राष्ट्रिय IFRS प्रविधि", "International IFRS"),
      optText("d", "अन्तिम मौज्दात LIFO प्रणाली", "LIFO perpetual cost system"),
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "ब्लकचेन आधुनिक प्रविधि हो।", en: "Blockchain did not exist in historic administrative records." },
      c: { ne: "IFRS आधुनिक अन्तर्राष्ट्रिय मानक हो।", en: "IFRS emerged decades later." },
      d: { ne: "LIFO स्टक मूल्याङ्कन विधि हो।", en: "LIFO prices physical inventory issues." },
    },
    explanation: {
      ne: "वि.सं. २०१८ चैत्र २ मा लागू गरिएको दोहोरो (Double-Entry) नयाँ सरकारी लेखा प्रणालीअघि परम्परागत प्रणाली **एकहोरो (Single-Entry)** मा आधारित थिए।",
      en: "Earlier traditional government records (*Syaha*, *Faram*) were **single-entry** logs replaced in 2018 BS by modern **double-entry** budget accounting.",
    },
  },
  {
    nodeCode: "acc-14-audit",
    title: "Wave 38 SEE Humanities/Mgmt #32 — Constitutional Final Audit Authority of Nepal",
    difficulty: 2,
    marks: 1,
    tags: ["see", "accountancy", "govt-accounting", "audit"],
    ne: "नेपालको संविधानको भाग २२ अनुसार संघ, प्रदेश र स्थानीय तहका सबै सरकारी कार्यालयको **अन्तिम लेखापरीक्षण (Final Audit)** कसले गर्दछ ?",
    en: "Under Part 22 of Nepal's Constitution, who serves as the constitutional **Final Audit authority** for federal, provincial, and local public accounts?",
    options: [
      optText("a", "आन्तरिक राजस्व विभाग (IRD)", "Inland Revenue Department"),
      optText(
        "b",
        "महालेखापरीक्षक (Office of the Auditor General — OAG)",
        "Auditor General of Nepal (Office of the Auditor General)",
      ),
      optText("c", "निर्वाचन आयोग", "Election Commission"),
      optText("d", "व्यावसायिक बैंक", "Commercial banks"),
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "IRD ले कर सङ्कलन र कर लेखापरीक्षण मात्र गर्छ।", en: "IRD administers tax revenue collection." },
      c: { ne: "निर्वाचन आयोगले निर्वाचन सञ्चालन गर्छ।", en: "The Election Commission conducts polls." },
      d: {
        ne: "वाणिज्य बैंक लेखापरीक्षण संवैधानिक अङ्ग होइन।",
        en: "Commercial banks handle deposits, not public audits.",
      },
    },
    explanation: {
      ne: "**महालेखापरीक्षक (Auditor General)** ले नियमितता, मितव्ययिता, कार्यदक्षता, प्रभावकारिता र औचित्यताको आधारमा अन्तिम लेखापरीक्षण गरी राष्ट्रपतिमा वार्षिक प्रतिवेदन बुझाउँछन्।",
      en: "The **Auditor General (महालेखापरीक्षक)** conducts independent regularity and performance audits across all three government tiers.",
    },
  },
];

/**
 * Wave 38 NEB Class 11 Humanities/Management/Languages Bank (24 bilingual MCQs).
 * Distribution: 6 Business, 6 Social, 6 English, 6 Nepali | 6 Easy, 10 Medium, 8 Hard | 6a/6b/6c/6d.
 */
export const WAVE38_NEB11_HUM_MGMT_QUESTIONS: BankQuestionSpec[] = [
  // ── Business Studies (1–6: a,b,c,d,a,b) ────────────────────────────────────────────────
  {
    nodeCode: "c11-bus-01-business-concept",
    title: "Wave 38 NEB 11 Hum/Mgmt #1 — Industry vs Commerce vs Trade scope",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "business", "fundamentals"],
    ne: "व्यवसायका दुई प्रमुख अङ्गमध्ये **वाणिज्य (Commerce)** मा के–के समावेश हुन्छन् ?",
    en: "Within the two broad branches of Business (`Industry + Commerce`), what does **Commerce** directly encompass?",
    options: [
      optText(
        "a",
        "व्यापार (Trade) र व्यापारका सहायक सेवा (बैंकिङ, यातायात, बीमा, गोदाम, विज्ञापन)",
        "Trade plus Auxiliaries to Trade (banking, transport, insurance, warehousing, promotion)",
      ),
      optText("b", "केवल खनिज उत्खनन र कृषि मात्र", "Extractive mining and farming only"),
      optText("c", "निजी घरपरिवारको घरायसी खाना पकाउने कार्य", "Unpaid domestic household chores"),
      optText("d", "सरकारी फौजदारी अदालत मात्र", "Criminal courts only"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "उत्खनन र उत्पादन कार्य **उद्योग (Industry)** अन्तर्गत पर्दछन्।",
        en: "Extraction and manufacturing belong to **Industry**.",
      },
      c: {
        ne: "आर्थिक प्रतिफलबिनाको घरायसी कार्य गैर–आर्थिक क्रियाकलाप हो।",
        en: "Unpaid domestic chores are non-economic activities.",
      },
      d: { ne: "न्यायपालिकाले व्यापारिक वितरण गर्दैन।", en: "Courts are state governance organs." },
    },
    explanation: {
      ne: "$\\text{Business} = \\text{Industry} + \\text{Commerce}$; जहाँ **Commerce = Trade (किनबेच) + Auxiliaries to Trade** (स्थान, समय, जोखिम र वित्तको बाधा हटाउने सेवा)।",
      en: "**Commerce** removes place, time, risk, and credit barriers between producers and consumers via **Trade + Aids to Trade**.",
    },
  },
  {
    nodeCode: "c11-bus-04-business-environment",
    title: "Wave 38 NEB 11 Hum/Mgmt #2 — PESTEL vs Internal SWOT control",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "business", "environment", "swot"],
    ne: "SWOT र व्यावसायिक वातावरण विश्लेषणमा **सरकारको नयाँ कर नीति, राष्ट्र बैंकको ब्याजदर र प्रविधि परिवर्तन** कुन श्रेणीमा पर्दछन् ?",
    en: "In business environment and SWOT analysis, how are **new tax laws, NRB interest rates, and technological shifts** classified?",
    options: [
      optText("a", "आन्तरिक सबल पक्ष (Internal Strengths)", "Internal Strengths"),
      optText(
        "b",
        "बाह्य समष्टि वातावरण (External Macro / PESTEL: Opportunities & Threats)",
        "External Macro Environment (PESTEL — Opportunities & Threats)",
      ),
      optText("c", "फर्मको गोदाम व्यवस्थापन", "Internal warehouse layout"),
      optText("d", "कर्मचारीको दैनिक हाजिरी", "Staff attendance records"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "Strength र Weakness आन्तरिक (नियन्त्रणयोग्य) पक्ष हुन्; कर वा ब्याजदर फर्मको नियन्त्रणबाहिर हुन्छन्।",
        en: "Internal Strengths/Weaknesses are controllable by the firm; tax and central bank policy are external.",
      },
      c: { ne: "गोदाम आन्तरिक सञ्चालन हो।", en: "Warehousing is an internal micro variable." },
      d: { ne: "हाजिरी आन्तरिक HR व्यवस्थापन हो।", en: "Attendance is strictly internal." },
    },
    explanation: {
      ne: "राजनैतिक/कानुनी, आर्थिक र प्राविधिक तत्वहरू **External Macro Environment (PESTEL)** का अनियन्त्रणीय कारक हुन् जसले **Opportunities वा Threats** जन्माउँछन्।",
      en: "Macro factors outside management control belong to **PESTEL**, shaping external **Opportunities and Threats**.",
    },
  },
  {
    nodeCode: "c11-bus-06-partnership",
    title: "Wave 38 NEB 11 Hum/Mgmt #3 — Unlimited joint liability in Partnership Firm",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "business", "partnership"],
    ne: "नेपालको साझेदारी ऐन, २०२० बमोजिम सामान्य **साझेदारी फर्म (Partnership Firm)** विघटन हुँदा फर्मको सम्पत्तिले ऋण तिर्न नपुगे साझेदारहरूको दायित्व कस्तो हुन्छ ?",
    en: "Under Nepal's Partnership Act 2020 BS, if firm assets cannot pay off debts upon dissolution, partners face what form of liability?",
    options: [
      optText("a", "केवल नाफा हिस्सा बराबर सीमित", "Strictly limited to profit share"),
      optText("b", "शून्य दायित्व — बैंकले मिनाहा गर्छ", "Zero liability — automatically written off"),
      optText(
        "c",
        "असीमित तथा संयुक्त/पृथक् दायित्व (Unlimited Joint & Several Liability)",
        "Unlimited, joint, and several liability reaching personal assets",
      ),
      optText("d", "सरकारले तिरिदिने ग्यारेन्टी", "Guaranteed full state bailout"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "कम्पनीका शेयरधनीहरूको दायित्व मात्र सेयर मूल्यमा सीमित (Limited Liability) हुन्छ।",
        en: "Limited liability protects joint-stock shareholders, not general partners.",
      },
      b: {
        ne: "ऋणदाताले व्यक्तिगत सम्पत्तिबाट समेत असुल गर्न सक्छन्।",
        en: "Creditors can claim partners' private estates.",
      },
      d: {
        ne: "निजी साझेदारी घाटा सरकारले व्यहोर्दैन।",
        en: "The state never underwrites private partnership losses.",
      },
    },
    explanation: {
      ne: "साझेदारी फर्ममा अलग कानुनी अस्तित्व नहुने भएकाले सबै साझेदार **संयुक्त र व्यक्तिगत (Joint & Several) रूपले असीमित** दायित्वका भागी हुन्छन्।",
      en: "General partners carry **unlimited joint and several liability**, putting personal wealth at risk for partnership debts.",
    },
  },
  {
    nodeCode: "c11-bus-07-company",
    title: "Wave 38 NEB 11 Hum/Mgmt #4 — Minimum shareholders in Nepal Public vs Private Ltd",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "business", "company-act"],
    ne: "नेपालको कम्पनी ऐन, २०६३ अनुसार **पब्लिक लिमिटेड कम्पनी (Public Limited Company)** स्थापना गर्न कम्तीमा कति जना संस्थापक शेयरधनी आवश्यक पर्दछन् ?",
    en: "Under Nepal's Companies Act 2063 BS, what is the **minimum number of promoter shareholders** required to incorporate a **Public Limited Company**?",
    options: [
      optText("a", "१ जना", "1 promoter"),
      optText("b", "२ जना", "2 promoters"),
      optText("c", "५० जना", "50 promoters"),
      optText(
        "d",
        "कम्तीमा ७ जना (र अधिकतम सीमा नभएको)",
        "At least 7 promoters (with no upper cap on shareholders)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "१ जना मात्र संस्थापक **एकल प्राइभेट कम्पनी (Single-person Private Ltd.)** मा सम्भव छ।",
        en: "1 founder applies only to a single-shareholder Private Ltd. company.",
      },
      b: { ne: "२ जना पब्लिक कम्पनीका लागि अपुग हुन्छन्।", en: "Public companies require at least 7." },
      c: {
        ne: "१०१ को सीमा प्राइभेट कम्पनीको अधिकतम सङ्ख्या हो (पहिले ५० थियो), पब्लिकको न्यूनतम होइन।",
        en: "101 is the ceiling for Private Ltd. shareholders, not the Public minimum.",
      },
    },
    explanation: {
      ne: "कम्पनी ऐन २०६३ को दफा ३(२) अनुसार पब्लिक कम्पनी खोल्न **कम्तीमा ७ जना संस्थापक** र न्यूनतम चुक्ता पूँजी रु. १ करोड चाहिन्छ।",
      en: "Section 3(2) of Nepal's Companies Act 2063 BS mandates at least **7 founders** (and NPR 1 crore minimum paid-up capital) for a Public Ltd. company.",
    },
  },
  {
    nodeCode: "c11-bus-10-taxation",
    title: "Wave 38 NEB 11 Hum/Mgmt #5 — Purpose of Permanent Account Number (PAN)",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "business", "pan", "tax"],
    ne: "नेपालमा **स्थायी लेखा नम्बर (PAN)** को मुख्य विशेषता र व्यावसायिक उपयोगिता कुन हो ?",
    en: "What is the key characteristic and business purpose of Nepal's **Permanent Account Number (PAN)** issued by IRD?",
    options: [
      optText(
        "a",
        "आजीवन एउटै अद्वितीय करदाता पहिचान नं. — तलब, कारोबार र TDS अभिलेख पारदर्शी राख्न",
        "A unique lifetime taxpayer ID ensuring transparent income, salary TDS & trade records",
      ),
      optText("b", "प्रत्येक आर्थिक वर्षमा फेर्नुपर्ने अस्थायी बैंक कोड", "A temporary bank routing code renewed monthly"),
      optText("c", "केवल विदेश यात्रा भिसा मात्र", "Passport visa endorsement only"),
      optText("d", "कुनै कर तिर्नु नपर्ने छुट कार्ड", "A complete lifetime tax-exemption pass"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "'Permanent' नामले नै यो आजीवन एउटै स्थायी कर कोड हुने स्पष्ट गर्छ।",
        en: "PAN remains unchanged throughout a taxpayer's life.",
      },
      c: { ne: "यो आन्तरिक राजस्व विभाग (IRD) को कर परिचय नम्बर हो।", en: "PAN is an inland tax identifier." },
      d: {
        ne: "PAN ले कर छुट होइन, कर अनुपालन र TDS क्रेडिट दाबी सहज बनाउँछ।",
        en: "PAN tracks tax compliance and TDS credits.",
      },
    },
    explanation: {
      ne: "व्यक्तिगत वा व्यावसायिक कारोबारका लागि **स्थायी लेखा नम्बर (PAN)** जीवनभर एउटै रहने कर पहिचान प्रणाली हो ('PAN बिना तलब भुक्तानी नहुने' नियमसहित)।",
      en: "**PAN** is an unchangeable lifetime taxpayer identification code linking salary, business invoices, and TDS records.",
    },
  },
  {
    nodeCode: "c11-bus-11-insurance",
    title: "Wave 38 NEB 11 Hum/Mgmt #6 — Principle of Indemnity in Fire vs Life Insurance",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "business", "insurance"],
    ne: "कुनै व्यापारीले रु. २० लाखको गोदाम **रु. २५ लाखमा अग्नि बीमा (Fire Insurance)** गराए र आगलागीबाट रु. १२ लाखको मात्र वास्तविक क्षति भयो। **क्षतिपूर्ति सिद्धान्त (Principle of Indemnity)** अनुसार बीमा कम्पनीले कति तिर्छ ?",
    en: "A trader insures stock worth NPR 20 lakh for NPR 25 lakh under **Fire Insurance**. A fire causes NPR 12 lakh actual damage. Under the **Principle of Indemnity**, how much does the insurer pay?",
    options: [
      optText("a", "रु. २५ लाख (बीमाङ्क पूरा)", "NPR 25 lakh (full face sum)"),
      optText(
        "b",
        "रु. १२ लाख मात्र (वास्तविक क्षति बराबर, ताकि बीमाबाट नाफा नहोस्)",
        "NPR 12 lakh only (actual loss, preventing profit from insurance)",
      ),
      optText("c", "रु. २० लाख", "NPR 20 lakh"),
      optText("d", "रु. ३७ लाख", "NPR 37 lakh"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "निर्जिवन बीमा (Fire/Marine) मा वास्तविक नोक्सानीभन्दा बढी रकम पाइँदैन।",
        en: "Non-life indemnity caps payout at actual verified loss or sum insured, whichever is lower.",
      },
      c: {
        ne: "बीमाको उद्देश्य क्षति हुनुअघिको अवस्थामा फर्काउनु हो, नाफा दिनु होइन।",
        en: "Insured cannot profit beyond the NPR 12 lakh loss.",
      },
      d: { ne: "बीमाङ्क र क्षति जोडिँदैन।", en: "Indemnity never pays sums above actual damages." },
    },
    explanation: {
      ne: "अग्नि/समुद्री बीमामा **Principle of Indemnity** लागू हुने हुँदा वास्तविक क्षति (**रु. १२ लाख**) मात्र भुक्तानी गरिन्छ (जीवन बीमा यसको अपवाद हो)।",
      en: "Under **Indemnity** (applicable to Fire/Marine, unlike Life Insurance), payout equals actual financial loss (**NPR 12 lakh**).",
    },
  },

  // ── Social Studies (7–12: c,d,a,b,c,d) ─────────────────────────────────────────────────
  {
    nodeCode: "c11-soc-02-jivanopayogi-sip",
    title: "Wave 38 NEB 11 Hum/Mgmt #7 — Empathy vs Sympathy distinction",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "social", "life-skills"],
    ne: "WHO का १० जीवनोपयोगी सिपमध्ये **'Sympathy' र 'Empathy'** बिचको सबैभन्दा सटीक भिन्नता कुन हो ?",
    en: "Among WHO's core life skills, what best distinguishes **Empathy** from **Sympathy**?",
    options: [
      optText("a", "Empathy मा अरूको पीडालाई टाढाबाट दया मात्र देखाइन्छ", "Empathy maintains emotional distance"),
      optText("b", "Sympathy ले अरूको विचार अस्वीकार गर्छ", "Sympathy rejects others' viewpoints"),
      optText(
        "c",
        "Empathy ले आफूलाई अरूको परिस्थितिमा राखेर भावना बुझ्दछ भने Sympathy ले बाहिरबाट दया/दुःख व्यक्त गर्छ",
        "Empathy steps into another's perspective to share understanding, while Sympathy feels pity from outside",
      ),
      optText("d", "दुवै शब्दको अर्थ पूर्णतया विपरीत होइन र एउटै हुन्", "Both terms mean identical aloofness"),
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "टाढाबाट दया देखाउनु Sympathy हो, Empathy होइन।", en: "Distant pity describes Sympathy." },
      b: {
        ne: "Sympathy मा पनि सहानुभूति हुन्छ तर गहिरो दृष्टिकोण ग्रहण (Perspective-taking) कम हुन्छ।",
        en: "Sympathy acknowledges distress without perspective-taking.",
      },
      d: {
        ne: "जीवनोपयोगी शिक्षामा Empathy उच्च सामाजिक कौशल मानिन्छ।",
        en: "Empathy requires deeper emotional resonance than sympathy.",
      },
    },
    explanation: {
      ne: "**Empathy (समानुभूति)** = *'म तिमीजस्तै परिस्थितिमा भएको भए के महसुस गर्थेँ?'* भनी भावनात्मक समझदारी विकास गर्नु।",
      en: "**Empathy** actively mirrors another person's lived experience (*feeling with*), whereas Sympathy feels *for* them at arm's length.",
    },
  },
  {
    nodeCode: "c11-soc-05-suchana-prabidhi",
    title: "Wave 38 NEB 11 Hum/Mgmt #8 — Electronic Transactions Act 2063 BS purpose",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "social", "ict", "cyber-law"],
    ne: "नेपालमा **विद्युतीय कारोबार ऐन, २०६३** ले कुन दुई प्रमुख कानुनी कार्यलाई समेटेको छ ?",
    en: "Nepal's **Electronic Transactions Act, 2063 BS** establishes legal authority primarily for which two areas?",
    options: [
      optText("a", "केवल टेलिभिजन केबल शुल्क र सिनेमा टिकट", "Cable television tariffs and cinema tickets only"),
      optText("b", "विद्युतीय जलविद्युत प्रसारण लाइन निर्माण", "High-voltage hydro grid construction"),
      optText("c", "केवल परम्परागत हुलाक टिकट", "Paper postage stamps"),
      optText(
        "d",
        "डिजिटल हस्ताक्षर र विद्युतीय अभिलेखको मान्यता तथा साइबर कसुरको दण्ड",
        "Legal recognition of digital signatures/records AND prosecution of cyber offences",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "यो डिजिटल कारोबार, डिजिटल सिग्नेचर र साइबर अपराधसम्बन्धी ऐन हो।",
        en: "It governs digital commerce, signatures, and cybercrimes.",
      },
      b: { ne: "विद्युत उत्पादन/प्रसारण ऊर्जा ऐन अन्तर्गत पर्छ।", en: "Power grids sit under electricity statutes." },
      c: { ne: "हुलाक सेवा अलग ऐनद्वारा सञ्चालित हुन्छ।", en: "Postal services fall under separate legislation." },
    },
    explanation: {
      ne: "**विद्युतीय कारोबार ऐन, २०६३** ले डिजिटल हस्ताक्षरलाई कानुनी वैधता र अनलाइन ह्याकिङ/चरित्रहत्यालाई दण्डनीय अपराध बनाएको छ।",
      en: "The **ETA 2063 BS** validates **digital signatures/e-records** and defines **cybercrime penalties**.",
    },
  },
  {
    nodeCode: "c11-soc-08-manav-vatavaran",
    title: "Wave 38 NEB 11 Hum/Mgmt #9 — Brundtland Sustainable Development definition",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "social", "sdg", "environment"],
    ne: "सन् १९८७ को **ब्रुन्टल्याण्ड प्रतिवेदन (*Our Common Future*)** अनुसार **दिगो विकास (Sustainable Development)** को सर्वमान्य परिभाषा के हो ?",
    en: "As defined by the 1987 **Brundtland Report (*Our Common Future*)**, what is **Sustainable Development**?",
    options: [
      optText(
        "a",
        "भावी पुस्ताको आवश्यकता पूरा गर्ने क्षमतामा आँच नआउने गरी वर्तमान पुस्ताको आवश्यकता पूरा गर्ने विकास",
        "Development meeting present needs without compromising future generations' ability to meet theirs",
      ),
      optText(
        "b",
        "भावी पुस्ताको वास्ता नगरी आजै सबै खनिज र वन सिध्याउने वृद्धि",
        "Maximizing current GDP by exhausting forests immediately",
      ),
      optText("c", "सबै कारखाना र यातायात सधैँका लागि बन्द गर्नु", "Halting all industry and infrastructure"),
      optText("d", "केवल सहरी अग्ला भवन मात्र निर्माण गर्नु", "Building high-rises without green cover"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "स्रोत दोहन भावी पुस्ताविरोधी असन्तुलित विकास हो।",
        en: "Depleting future resources violates intergenerational equity.",
      },
      c: {
        ne: "दिगो विकासले पर्यावरणमैत्री विकासलाई निरन्तरता दिन्छ, शून्य विकास होइन।",
        en: "Sustainable development balances growth with ecology rather than stopping progress.",
      },
      d: { ne: "एकतर्फी निर्माण दिगो हुँदैन।", en: "Urbanization without ecology undermines resilience." },
    },
    explanation: {
      ne: "वर्तमान र भावी पुस्ताबिच **अन्तरपुस्ता समता (Intergenerational Equity)** नै ब्रुन्टल्याण्ड दिगो विकास अवधारणाको मूल सार हो।",
      en: "Intergenerational balance—preserving natural capital while improving present livelihoods—defines **sustainable development**.",
    },
  },
  {
    nodeCode: "c11-soc-10-loktantra-nirvachan",
    title: "Wave 38 NEB 11 Hum/Mgmt #10 — National Party threshold in Nepal HoR elections",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "social", "elections", "civics"],
    ne: "नेपालको प्रतिनिधिसभा निर्वाचन ऐनअनुसार कुनै राजनीतिक दलले **समानुपातिक (PR) बाट सिट पाउन र 'राष्ट्रिय दल' को मान्यता पाउन** कति मत र प्रत्यक्ष सिट जित्नुपर्छ ?",
    en: "Under Nepal's Federal Election Law, what combined requirement must a party pass to qualify for **Proportional Representation (PR) seats and National Party status**?",
    options: [
      optText("a", "केवल १% समानुपातिक मत मात्र", "1% PR votes only"),
      optText(
        "b",
        "कुल सदर मतको कम्तीमा ३% समानुपातिक मत र प्रत्यक्ष (FPTP) तर्फ कम्तीमा १ सिट (PR सिटका लागि ३% मत)",
        "At least 3% valid national PR votes (plus >= 1 FPTP seat for National Party status)",
      ),
      optText("c", "कम्तीमा ५०% प्रत्यक्ष सिट", "50% of all FPTP seats"),
      optText("d", "कुनै थ्रेसहोल्ड सीमा छैन", "Zero threshold rules apply"),
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "१% मतले सिट प्राप्त हुँदैन।", en: "The statutory PR floor is 3%, not 1%." },
      c: {
        ne: "५०% आवश्यक छैन; थ्रेसहोल्ड ३% PR र १ FPTP सिट हो।",
        en: "50% is an absolute majority, not the threshold.",
      },
      d: {
        ne: "२०७४ देखि थ्रेसहोल्ड प्रणाली लागू छ।",
        en: "Thresholds have operated since the 2074 BS federal elections.",
      },
    },
    explanation: {
      ne: "दलीय विखण्डन रोक्न **३% समानुपातिक थ्रेसहोल्ड** (र राष्ट्रिय दल बन्न +१ प्रत्यक्ष सिट) कानुनमा राखिएको छ।",
      en: "The **3% PR threshold** (paired with **>= 1 FPTP seat** for National Party status) prevents extreme parliamentary fragmentation.",
    },
  },
  {
    nodeCode: "c11-soc-11-arthik-niti",
    title: "Wave 38 NEB 11 Hum/Mgmt #11 — Fiscal Policy vs NRB Monetary Policy authority",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "social", "economy"],
    ne: "नेपालमा वार्षिक राजस्व, भन्सार कर दर र विकास खर्च समेटिने **वित्तीय नीति (Fiscal Policy)** र ब्याजदर/मुद्रा आपूर्ति समेटिने **मौद्रिक नीति (Monetary Policy)** क्रमशः कुन निकायले जारी गर्दछन् ?",
    en: "Which two authorities formulate **Fiscal Policy (Annual Budget)** and **Monetary Policy** respectively in Nepal?",
    options: [
      optText("a", "दुवै निर्वाचन आयोगले", "Both by Election Commission"),
      optText(
        "b",
        "मौद्रिक नीति अर्थ मन्त्रालय र वित्तीय नीति राष्ट्र बैंकले",
        "Monetary by Finance Ministry and Fiscal by NRB",
      ),
      optText(
        "c",
        "वित्तीय नीति नेपाल सरकार (अर्थ मन्त्रालय) र मौद्रिक नीति नेपाल राष्ट्र बैंक (NRB) ले",
        "Fiscal Policy by Government/Ministry of Finance and Monetary Policy by Nepal Rastra Bank",
      ),
      optText("d", "वाणिज्य महासङ्घ (FNCCI) ले", "Private Chamber FNCCI"),
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "निर्वाचन आयोगले निर्वाचन सञ्चालन गर्छ।", en: "Election Commission oversees polls." },
      b: { ne: "अधिकार उल्टो लेखिएको छ।", en: "The agencies are reversed." },
      d: {
        ne: "FNCCI निजी क्षेत्रको प्रतिनिधि संस्था हो, सरकारी नीति निर्माता होइन।",
        en: "FNCCI represents business lobbies rather than issuing state policy.",
      },
    },
    explanation: {
      ne: "जेठ १५ मा **अर्थ मन्त्रालयले संघीय बजेट (वित्तीय नीति)** र साउनतिर **नेपाल राष्ट्र बैंकले मौद्रिक नीति** सार्वजनिक गर्दछ।",
      en: "The **Ministry of Finance** presents the constitutional Fiscal Budget (Jestha 15), while **NRB** issues Monetary Policy.",
    },
  },
  {
    nodeCode: "c11-soc-12-vipad-vyavasthapan",
    title: "Wave 38 NEB 11 Hum/Mgmt #12 — Disaster equation Risk = (Hazard x Vulnerability)/Capacity",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "social", "disaster"],
    ne: "विपद् जोखिम विश्लेषण समीकरण $\\text{Risk} = \\frac{\\text{Hazard} \\times \\text{Vulnerability}}{\\text{Capacity}}$ अनुसार यदि स्थानीय समुदायले **भूकम्प प्रतिरोधी क्षमता र पूर्वतयारी तालिम (Capacity)** दोब्बर बनायो भने जोखिम के हुन्छ ?",
    en: "In the disaster equation $\\text{Risk} = \\frac{\\text{Hazard} \\times \\text{Vulnerability}}{\\text{Capacity}}$, doubling local **Capacity** (building codes, drills, EWS) has what effect on overall Risk?",
    options: [
      optText("a", "जोखिम दोब्बर बढ्छ", "Risk doubles"),
      optText("b", "कुनै असर पर्दैन", "Zero effect"),
      optText("c", "प्राकृतिक प्रकोप (भूकम्प) आउनै छोड्छ", "Earthquakes stop occurring physically"),
      optText(
        "d",
        "समान प्रकोपमा पनि मानवीय र भौतिक विपद् जोखिम आधाले घट्दछ",
        "Disaster risk halves for the same natural hazard",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "Capacity हर (Denominator) मा हुने भएकाले क्षमता बढ्दा जोखिम घट्छ, बढ्दैन।",
        en: "Capacity sits in the denominator, so higher capacity reduces risk.",
      },
      b: {
        ne: "क्षमताले जीवनरक्षा र क्षति नियन्त्रणमा प्रत्यक्ष फरक पार्छ।",
        en: "Capacity inversely governs disaster outcomes.",
      },
      c: {
        ne: "प्राकृतिक Hazard (भूकम्प वा वर्षा) प्रकृतिले ल्याउँछ तर क्षति/विपद् रोक्न सकिन्छ।",
        en: "Capacity cannot prevent plate tectonics, only catastrophic damage.",
      },
    },
    explanation: {
      ne: "प्राकृतिक प्रकोप (**Hazard**) रोक्न नसकिए पनि ज्ञान, संहिता र पूर्वतयारी (**Capacity**) बढाउँदा **जोखिम आधाले घट्छ**।",
      en: "Since **Capacity** sits in the denominator, doubling community resilience cuts **Disaster Risk** in half.",
    },
  },

  // ── Compulsory English (13–18: a,b,c,d,a,b) ────────────────────────────────────────────
  {
    nodeCode: "c11-eng-lang-lit",
    title: "Wave 38 NEB 11 Hum/Mgmt #13 — Inversion after negative adverb 'Seldom'",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "english", "grammar", "inversion"],
    ne: 'नकारात्मक क्रियाविशेषणबाट सुरु भएको वाक्य सही बनाउनुहोस्: "Seldom ________ such breathtaking Himalayan sunrises outside Mustang."',
    en: 'Complete with correct subject-auxiliary inversion: "Seldom ________ such breathtaking Himalayan sunrises outside Mustang."',
    options: [
      optText("a", "have travellers witnessed", "have travellers witnessed"),
      optText("b", "travellers have witnessed", "travellers have witnessed"),
      optText("c", "travellers witnessed", "travellers witnessed"),
      optText("d", "has travellers witness", "has travellers witness"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`Seldom / Never / Rarely` वाक्यको सुरुमा आउँदा **सहायक क्रिया (have) कर्ताभन्दा अगाडि** सर्छ (Inversion)।",
        en: "Fronted negative adverbs require auxiliary-before-subject inversion.",
      },
      c: { ne: "यहाँ सहायक क्रिया र Inversion दुवै छुटेका छन्।", en: "Lacks inverted auxiliary verb." },
      d: {
        ne: "`travellers` बहुवचन हो र `V3` (`witnessed`) लाग्छ।",
        en: "Agreement error (`has` with plural `travellers` + base `witness`).",
      },
    },
    explanation: {
      ne: "`Seldom / Hardly / Not only` अगाडि आउँदा प्रश्नवाचक शैलीको क्रम (**`Auxiliary + Subject + Main Verb`**) प्रयोग हुन्छ: **`have travellers witnessed`**।",
      en: "Negative fronting triggers inversion (`Negative adverb + auxiliary + subject + V3`): **`have travellers witnessed`**.",
    },
  },
  {
    nodeCode: "c11-eng-lang-lit",
    title: "Wave 38 NEB 11 Hum/Mgmt #14 — Subjunctive mood after 'It is imperative that'",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "english", "grammar", "subjunctive"],
    ne: 'औपचारिक सल्लाह वाक्य पूरा गर्नुहोस्: "It is imperative that every mountaineer ________ an emergency oxygen cylinder above 5,000 m."',
    en: 'Choose the formal **mandative subjunctive** verb form: "It is imperative that every mountaineer ________ an emergency oxygen cylinder above 5,000 m."',
    options: [
      optText("a", "carries", "carries"),
      optText("b", "carry", "carry"),
      optText("c", "carrying", "carrying"),
      optText("d", "carried", "carried"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "Subjunctive संरचना (`imperative/essential/suggest that...`) मा एकवचन कर्तासँग पनि `-s/-es` नलागी **मूल रूप (`carry`)** आउँछ।",
        en: "Mandative subjunctive drops `-s`, keeping the bare infinitive `carry`.",
      },
      c: { ne: "`carrying` अपूर्ण कृदन्त हो; परिमित क्रिया चाहिन्छ।", en: "`carrying` lacks a finite auxiliary." },
      d: {
        ne: "यहाँ सर्वमान्य नियम बताइएकोले `V2` भूतकाल उपयुक्त हुँदैन।",
        en: "Present requirement takes bare base form `carry`.",
      },
    },
    explanation: {
      ne: "`It is imperative/vital/recommended that + Subject + V1 (bare infinitive)` अनुसार **`carry`** सही छ।",
      en: "Mandative subjunctive uses base verb **`carry`** regardless of singular subject `every mountaineer`.",
    },
  },
  {
    nodeCode: "c11-eng-lang-lit",
    title: "Wave 38 NEB 11 Hum/Mgmt #15 — 'Used to + V1' vs 'Be used to + V-ing'",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "english", "grammar"],
    ne: 'दुवै खालि स्थान भर्नुहोस्: "Kiran ________ up early now because he is used to ________ long distances in Jumla."',
    en: 'Choose the correct pair: "Kiran ________ up early now because he is used to ________ long distances in Jumla."',
    options: [
      optText("a", "used to wake ... walk", "used to wake ... walk"),
      optText("b", "is waking ... walked", "is waking ... walked"),
      optText("c", "wakes ... walking", "wakes ... walking"),
      optText("d", "wake ... to walk", "wake ... to walk"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`now` ले वर्तमान बानी जनाउँछ र **`be used to` (बानी परेको)** पछि सधैँ **`V-ing` (Gerund)** आउँछ, `V1` होइन।",
        en: "`be used to` is a preposition taking gerund **`walking`**, not `walk`.",
      },
      b: { ne: "`be used to` पछाडि `walked` अशुद्ध हुन्छ।", en: "`to walked` is ungrammatical." },
      d: {
        ne: "`Kiran` एकवचन हुँदा `wakes` र `be used to walking` हुनुपर्छ।",
        en: "Needs `wakes` and gerund `walking`.",
      },
    },
    explanation: {
      ne: "`used to + V1` (विगतको बानी) ≠ **`be used to + V-ing`** (अहिले अभ्यस्त हुनु); त्यसैले `wakes ... walking` सही हो।",
      en: "`be used to` treats `to` as a preposition requiring **gerund `-ing` (`walking`)**.",
    },
  },
  {
    nodeCode: "c11-eng-lang-lit",
    title: "Wave 38 NEB 11 Hum/Mgmt #16 — Alliteration vs Personification poetic device",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "english", "literature", "figures-of-speech"],
    ne: 'अङ्ग्रेजी कवितामा *"The glacial river whispered ancient songs to the sleeping pine trees"* कुन अलङ्कार (Figure of Speech) को उदाहरण हो ?',
    en: 'Identify the dominant figurative device in the line: *"The glacial river whispered ancient songs to the sleeping pine trees."*',
    options: [
      optText("a", "अनुप्रास (Alliteration) मात्र", "Alliteration only"),
      optText("b", "श्लेष (Pun)", "Pun"),
      optText("c", "विरोधाभास (Oxymoron)", "Oxymoron"),
      optText("d", "मानवीकरण (Personification)", "Personification"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "Alliteration ले सुरुवाती व्यञ्जन ध्वनि दोहोर्‍याउँछ; यहाँ मानव गुण दिइएको छ।",
        en: "No dominant consonant repetition structures the metaphor.",
      },
      b: { ne: "Pun ले दोहोरो शब्दार्थमा हास्य ल्याउँछ।", en: "No wordplay pun is intended." },
      c: {
        ne: "Oxymoron ले दुई विपरीत शब्द (जस्तै *sweet sorrow*) सँगै राख्छ।",
        en: "Oxymoron pairs contradictory terms side by side.",
      },
    },
    explanation: {
      ne: "निर्जीव नदी र सल्लाका रूखलाई मानवीय गुण ('whispered', 'sleeping') आरोपित गरिएकाले **Personification** हो।",
      en: "Attributing human actions (*whispered*, *sleeping*) to rivers and trees is classic **Personification**.",
    },
  },
  {
    nodeCode: "c11-eng-lang-lit",
    title: "Wave 38 NEB 11 Hum/Mgmt #17 — Gerund vs Infinitive after 'avoid' & 'look forward to'",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "english", "grammar", "gerund"],
    ne: 'सही विकल्प छान्नुहोस्: "We look forward to ________ your research proposal and should avoid ________ unverified citations."',
    en: 'Complete with accurate verbals: "We look forward to ________ your research proposal and should avoid ________ unverified citations."',
    options: [
      optText("a", "reading ... using", "reading ... using"),
      optText("b", "read ... use", "read ... use"),
      optText("c", "reading ... to use", "reading ... to use"),
      optText("d", "to read ... using", "to read ... using"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "दुवै `look forward to` र `avoid` ले Gerund (`V-ing`) लिन्छन्।",
        en: "Both expressions require `-ing` gerunds.",
      },
      c: {
        ne: "`avoid` पछि `to`-infinitive होइन `using` आउँछ।",
        en: "`avoid` takes a gerund (`using`), never an infinitive.",
      },
      d: {
        ne: "`look forward to` मा `to` प्रिपोजिसन भएकोले `reading` आउँछ।",
        en: "`look forward to` requires `-ing` (`reading`).",
      },
    },
    explanation: {
      ne: "**`look forward to + V-ing`** र **`avoid + V-ing`** दुवैले अनिवार्य रूपले Gerund (`reading ... using`) लिन्छन्।",
      en: "Because `to` in `look forward to` is prepositional and `avoid` selects gerunds, **`reading ... using`** is required.",
    },
  },
  {
    nodeCode: "c11-eng-lang-lit",
    title: "Wave 38 NEB 11 Hum/Mgmt #18 — 'Neither ... nor' proximity concord rule",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "english", "grammar", "concord"],
    ne: 'वाक्य पूरा गर्नुहोस्: "Neither the research coordinator nor her field assistants ________ submitted the report yet."',
    en: 'Choose the matching verb: "Neither the research coordinator nor her field assistants ________ submitted the report yet."',
    options: [
      optText("a", "has", "has"),
      optText("b", "have", "have"),
      optText("c", "was", "was"),
      optText("d", "is", "is"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`nor` पछाडिको नजिकको कर्ता `her field assistants` बहुवचन भएकोले `has` मिल्दैन।",
        en: "Proximity agreement follows plural `her field assistants` (`have`).",
      },
      c: {
        ne: "`was` एकवचन र गलत निष्क्रिय अर्थ दिन्छ।",
        en: "`was submitted` creates singular passive mismatch.",
      },
      d: {
        ne: "`is submitted` पनि बहुवचन र वर्तमान पूर्ण क्रियासँग मिल्दैन।",
        en: "`is` clashes with plural `assistants` and active `submitted`.",
      },
    },
    explanation: {
      ne: "`Neither A nor B` मा क्रिया नजिकको कर्ता (`B = her field assistants`, plural) अनुसार **`have`** प्रयोग हुन्छ।",
      en: "With `neither...nor`, the verb matches the **closer subject** (`assistants` -> **`have`**).",
    },
  },

  // ── Compulsory Nepali (19–24: c,d,a,b,c,d) ─────────────────────────────────────────────
  {
    nodeCode: "c11-nep-sahitya",
    title: "Wave 38 NEB 11 Hum/Mgmt #19 — नेपाली पदवर्ग: निपात र विस्मयादिबोधक पहिचान",
    difficulty: 2,
    marks: 1,
    tags: ["neb11", "nepali", "padavarga"],
    ne: "'अहा! सगरमाथाको दृश्य त कति मनोरम देखियो नि !' यस वाक्यमा **'त' र 'नि'** कुन पदवर्ग (Word Class) अन्तर्गत पर्दछन् ?",
    en: "In the Nepali sentence 'अहा! सगरमाथाको दृश्य त कति मनोरम देखियो नि !', what parts of speech are **'त'** and **'नि'**?",
    options: [
      optText("a", "समुच्चयबोधक संयोजक", "Coordinating conjunctions"),
      optText("b", "नामयोगी (Postpositions)", "Postpositions"),
      optText("c", "निपात (Particles adding emphasis/tone)", "Nipat (Emphatic/modal particles)"),
      optText("d", "क्रियाविशेषण", "Adverbs of time"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "संयोजक ('र, तर, किनकि') ले दुई शब्द वा उपवाक्य जोड्छन्।",
        en: "Conjunctions link clauses or words.",
      },
      b: {
        ne: "नामयोगी ('सँग, भित्र, पछाडि') नामसँग टाँसिएर आउँछन्।",
        en: "Postpositions attach to nouns (`घरभित्र`).",
      },
      d: {
        ne: "'त, नि, पो, ल, नै, रे' ले वाक्यमा विशेष आशय/बल थप्ने हुनाले निपात हुन्।",
        en: "`त` and `नि` do not modify verb manner/time; they color sentence tone.",
      },
    },
    explanation: {
      ne: "अव्यय शब्द **'त', 'नि', 'पो', 'रे', 'खै', 'हँ'** ले कथनमा विशेष भाव र बल थप्ने हुनाले **निपात** कहलाउँछन् (जबकि 'अहा!' विस्मयादिबोधक हो)।",
      en: "**'त', 'नि', 'पो', 'रे', 'नै'** are emphatic/modal Nepali **Nipat (निपात)** particles.",
    },
  },
  {
    nodeCode: "c11-nep-sahitya",
    title: "Wave 38 NEB 11 Hum/Mgmt #20 — कथा र निबन्धका तत्व (नेपाली साहित्य समीक्षा)",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "nepali", "literature"],
    ne: "कुनै पनि नेपाली **कथा** को संरचनावस्तु (कथानक / Plot) विकास हुने प्रमुख क्रम कुन हो ?",
    en: "In Nepali literary criticism, what is the standard structural progression of a short story's **Plot (कथानक)**?",
    options: [
      optText("a", "चरमोत्कर्ष → आदि → उपसंहार", "Climax → Exposition → Conclusion"),
      optText("b", "कथानकविहीन शब्दकोश मात्र", "Plotless dictionary listing"),
      optText("c", "केवल अन्त्यबाट सुरुवातमा उल्टो गणना", "Only reverse ending without conflict"),
      optText(
        "d",
        "आदि (आरम्भ) → मध्य (द्वन्द्व विकास र चरमोत्कर्ष) → अन्त्य (निष्कर्ष/उपसंहार)",
        "Exposition (Beginning) → Rising conflict & Climax (Middle) → Resolution (Ending)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "चरमोत्कर्ष (Climax) मध्य भागको उत्कर्ष बिन्दु हो, आदि होइन।",
        en: "Climax occurs after rising conflict, never first.",
      },
      b: { ne: "कथामा घटनावली (कथानक) अनिवार्य हुन्छ।", en: "Plot is a foundational pillar of fiction." },
      c: {
        ne: "आदि, मध्य र अन्त्य कथाको सर्वमान्य संरचना हो।",
        en: "Classical narratives develop conflict sequentially.",
      },
    },
    explanation: {
      ne: "प्रभावकारी कथा **आरम्भ (पात्र/परिवेश) → द्वन्द्व र चरमोत्कर्ष (Climax) → संवेदनशील अन्त्य** को कसिलो कथानकमा बुनिन्छ।",
      en: "A well-crafted plot moves from **Exposition** through **Conflict & Climax** into **Denouement/Resolution**.",
    },
  },
  {
    nodeCode: "c11-nep-sahitya",
    title: "Wave 38 NEB 11 Hum/Mgmt #21 — अलङ्कार पहिचान (उपमा बनाम रूपक)",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "nepali", "alankar"],
    ne: "*'नेपाल प्रकृतिको स्वर्ग हो'* र *'मुख चन्द्रमा जस्तै उज्यालो छ'* क्रमशः कुन–कुन अलङ्कारका उदाहरण हुन् ?",
    en: "Identify the respective figures of speech for **'नेपाल प्रकृतिको स्वर्ग हो'** and **'मुख चन्द्रमा जस्तै उज्यालो छ'**:",
    options: [
      optText(
        "a",
        "पहिलो रूपक (Metaphor) र दोस्रो उपमा (Simile)",
        "First is Metaphor (रूपक) and second is Simile (उपमा)",
      ),
      optText("b", "पहिलो उपमा र दोस्रो रूपक", "First Simile, second Metaphor"),
      optText("c", "दुवै अनुप्रास मात्र", "Both Alliteration"),
      optText("d", "दुवै वक्रोक्ति अलङ्कार", "Both Vakrokti"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "'जस्तै' तुलनावाचक शब्द दोस्रोमा भएकोले दोस्रो उपमा हो र पहिलो अभेद आरोप रूपक हो।",
        en: "`जस्तै` (`like`) marks the Simile in the second example, not the first.",
      },
      c: {
        ne: "यी अर्थालङ्कार (Meaning figures) हुन्, केवल वर्ण दोहोर्याइ होइन।",
        en: "Both belong to semantic figures (*Arthalankar*).",
      },
      d: { ne: "वक्रोक्ति छेडखानी वा बाङ्गो अर्थ हो।", en: "Vakrokti relies on witty oblique twist." },
    },
    explanation: {
      ne: "'जस्तै/सरी' बिना सिधै आरोप लगाउनु **रूपक (Metaphor)** हो; 'जस्तै/तुल्य' तुलना शब्द आउनु **उपमा (Simile)** हो।",
      en: "Direct identification without *like/as* is **रूपक (Metaphor)**; explicit comparison using `जस्तै` is **उपमा (Simile)**.",
    },
  },
  {
    nodeCode: "c11-nep-sahitya",
    title: "Wave 38 NEB 11 Hum/Mgmt #22 — सन्धिनिषेध र स्वर सन्धि ('सूर्योदय', 'अत्याचार')",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "nepali", "sandhi"],
    ne: "'सूर्योदय' र 'अत्याचार' शब्दको शुद्ध **सन्धि विच्छेद** कुन विकल्पमा दिइएको छ ?",
    en: "Which option provides the exact Sanskrit/Nepali **Sandhi splitting** for **'सूर्योदय'** and **'अत्याचार'**?",
    options: [
      optText("a", "सूर्यो + दय र अत्या + चार", "सूर्यो + दय and अत्या + चार"),
      optText("b", "सूर्य + उदय (गुण सन्धि) र अति + आचार (यण् सन्धि)", "सूर्य + उदय (Guna) and अति + आचार (Yan)"),
      optText("c", "सूर्य + ओदय र अत्य + आचार", "सूर्य + ओदय and अत्य + आचार"),
      optText("d", "सुर + उदय र अती + अचार", "सुर + उदय and अती + अचार"),
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "'दय' र 'चार' ले मूल अर्थ गुमाउँछन्।", en: "Arbitrary splitting ignores root words." },
      c: {
        ne: "अ + उ → ओ (गुण सन्धि) र इ + आ → या (यण् सन्धि) हुन्छ।",
        en: "$a + u \\to o$ and $i + \\bar{a} \\to y\\bar{a}$ dictate `उदय` and `अति`.",
      },
      d: {
        ne: "'सुर' (देवता) सूर्य होइन र 'अति' मा ह्रस्व 'ति' हुन्छ।",
        en: "`सुर` means deity, and `अति` takes short `इ`.",
      },
    },
    explanation: {
      ne: "`सूर्य (अ) + उदय (उ) = सूर्योदय` (**गुण सन्धि**) अनि `अति (इ) + आचार (आ) = अत्याचार` (**यण् सन्धि**)।",
      en: "**`सूर्य + उदय`** ($a+u=o$, Guna Sandhi) and **`अति + आचार`** ($i+\\bar{a}=y\\bar{a}$, Yan Sandhi).",
    },
  },
  {
    nodeCode: "c11-nep-sahitya",
    title: "Wave 38 NEB 11 Hum/Mgmt #23 — पत्र लेखन र प्रतिवेदनको भाषाशैली",
    difficulty: 3,
    marks: 1,
    tags: ["neb11", "nepali", "writing"],
    ne: "कार्यालयीय निवेदन र **अनुसन्धान प्रतिवेदन लेखन** मा कस्तो भाषाशैली र पुरुष (Person) अपनाउनु मानक मानिन्छ ?",
    en: "In formal Nepali official letters and **research reports**, what writing register and perspective are considered standard?",
    options: [
      optText("a", "कथा–उपन्यासको जस्तो भावुक र काल्पनिक शैली", "Emotional fictional storytelling"),
      optText("b", "गालीगलौज र अनौपचारिक ठट्टा", "Casual slang"),
      optText(
        "c",
        "वस्तुनिष्ठ, तथ्याङ्कनिष्ठ, शिष्ट, स्पष्ट र तृतीय पुरुष वा कर्मवाच्य शैली",
        "Objective, evidence-based, polite, concise, using third-person/formal register",
      ),
      optText("d", "कुनै मिति वा सम्बोधन बिनाको खाली पाना", "Unstructured notes without date or salutation"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "प्रतिवेदन कल्पनामा होइन वास्तविक अवलोकन र प्रमाणमा टिक्छ।",
        en: "Reports rely on verified field findings, not fiction.",
      },
      b: { ne: "औपचारिक लेखनमा सभ्य मानक भाषा चाहिन्छ।", en: "Formal documents prohibit slang." },
      d: {
        ne: "पत्र र प्रतिवेदनमा मिति, विषय र शीर्षक ढाँचा अनिवार्य हुन्छ।",
        en: "Formal headings, date, and subject line are essential.",
      },
    },
    explanation: {
      ne: "व्यावसायिक प्रतिवेदन र निवेदनमा **तथ्यपरकता, संक्षिप्तता, शिष्टता र मानक शुद्ध हिज्जे** अनिवार्य गुण हुन्।",
      en: "Formal Nepalese reports uphold **objectivity, factual clarity, courteous tone, and standardized structure**.",
    },
  },
  {
    nodeCode: "c11-nep-sahitya",
    title: "Wave 38 NEB 11 Hum/Mgmt #24 — नेपाली महाकवि र आदि/युगकवि योगदान",
    difficulty: 4,
    marks: 1,
    tags: ["neb11", "nepali", "literature"],
    ne: "नेपाली आधुनिक साहित्यका महान् स्रष्टा **लक्ष्मीप्रसाद देवकोटा (मुनामदन, शाकुन्तल महाकाव्य)** र **सिद्धिचरण श्रेष्ठ** क्रमशः कुन उपाधिले चिनिन्छन् ?",
    en: "By which celebrated Nepali literary titles are **Laxmi Prasad Devkota** (*Muna Madan*) and **Siddhicharan Shrestha** (*Okhaldhunga*) known?",
    options: [
      optText("a", "आदिकवि र आशुकवि", "Adikavi and Ashukavi"),
      optText("b", "युगकवि र राष्ट्रकवि", "Yugakavi and Rashtrakavi"),
      optText("c", "कविशिरोमणि र नाट्यसम्राट्", "Kavishiromani and Natyasamrat"),
      optText(
        "d",
        "महाकवि (लक्ष्मीप्रसाद देवकोटा) र युगकवि (सिद्धिचरण श्रेष्ठ)",
        "Mahakavi (Laxmi Prasad Devkota) and Yugakavi (Siddhicharan Shrestha)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "आदिकवि भानुभक्त आचार्य र आशुकवि शम्भुप्रसाद ढुङ्गेल हुन्।",
        en: "Adikavi is Bhanubhakta Acharya; Ashukavi is Shambhu Prasad Dhungel.",
      },
      b: { ne: "राष्ट्रकवि माधवप्रसाद घिमिरे हुन्।", en: "Rashtrakavi is Madhav Prasad Ghimire." },
      c: {
        ne: "कविशिरोमणि लेखनाथ पौड्याल र नाट्यसम्राट् बालकृष्ण सम हुन्।",
        en: "Kavishiromani is Lekhnath Paudyal and Natyasamrat is Balkrishna Sama.",
      },
    },
    explanation: {
      ne: "**महाकवि** = लक्ष्मीप्रसाद देवकोटा, **युगकवि** = सिद्धिचरण श्रेष्ठ, **कविशिरोमणि** = लेखनाथ पौड्याल, **राष्ट्रकवि** = माधव घिमिरे।",
      en: "**Mahakavi** honors Laxmi Prasad Devkota, while **Yugakavi** honors Siddhicharan Shrestha.",
    },
  },
];

/**
 * Wave 38 NEB Class 12 Humanities/Management/Languages Bank (24 bilingual MCQs).
 * Distribution: 6 Business, 6 Social, 6 English, 6 Nepali | 6 Easy, 10 Medium, 8 Hard | 6a/6b/6c/6d.
 */
export const WAVE38_NEB12_HUM_MGMT_QUESTIONS: BankQuestionSpec[] = [
  // ── Business Studies (1–6: a,b,c,d,a,b) ────────────────────────────────────────────────
  {
    nodeCode: "c12-bus-02-management-thought",
    title: "Wave 38 NEB 12 Hum/Mgmt #1 — Fayol Unity of Command vs Unity of Direction",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "business", "management"],
    ne: "हेनरी फेयोलको व्यवस्थापन सिद्धान्तअनुसार प्रत्येक कर्मचारीले **एउटै मात्र बोस/सुपरभाइजरबाट आदेश पाउनुपर्छ** भन्ने नियम कुन हो ?",
    en: "Which of Henri Fayol's 14 principles states that **an employee should receive orders from only one immediate superior**?",
    options: [
      optText("a", "आदेशको एकता (Unity of Command)", "Unity of Command"),
      optText("b", "निर्देशनको एकता (Unity of Direction)", "Unity of Direction"),
      optText("c", "अधिकारको विकेन्द्रीकरण", "Decentralisation"),
      optText("d", "समानताको सिद्धान्त (Equity)", "Principle of Equity"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "Unity of Direction ('एक समूह, एक प्रमुख, एक योजना') ले समान उद्देश्यका कार्यलाई एउटै योजनामा ल्याउँछ।",
        en: "Unity of Direction unites similar activities under 'one head and one plan'.",
      },
      c: {
        ne: "विकेन्द्रीकरण तल्लो तहमा निर्णय अधिकार फैलाउने व्यवस्था हो।",
        en: "Decentralisation disperses authority.",
      },
      d: { ne: "Equity न्यायपूर्ण व्यवहारसँग सम्बन्धित छ।", en: "Equity concerns fairness and impartiality." },
    },
    explanation: {
      ne: "द्विविधा र दोहोरो उत्तरदायित्व हटाउन **Unity of Command** ('One boss for one subordinate') लागू गरिन्छ।",
      en: "**Unity of Command** prevents confusion and conflicting priorities by ensuring each subordinate answers to a single direct supervisor.",
    },
  },
  {
    nodeCode: "c12-bus-04-decision-making",
    title: "Wave 38 NEB 12 Hum/Mgmt #2 — Programmed vs Non-Programmed Decisions",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "business", "decision-making"],
    ne: "नयाँ बजार विस्तार गर्ने, प्रतिस्पर्धी कम्पनी खरिद गर्ने वा अप्रत्याशित महामारी सङ्कट व्यवस्थापन गर्ने निर्णय कुन श्रेणीमा पर्दछन् ?",
    en: "Strategic decisions such as acquiring a rival firm or launching into an uncertain market are classified as:",
    options: [
      optText("a", "दैनिक रूटीन निर्णय (Programmed Decisions)", "Programmed routine decisions"),
      optText(
        "b",
        "गैर–कार्यक्रमित रणनीतिक निर्णय (Non-Programmed Decisions)",
        "Non-programmed strategic decisions",
      ),
      optText("c", "स्वचालित लिपिक कार्य", "Automated clerical rules"),
      optText("d", "नगदी छुट बिल मात्र", "Standard cash discount invoices"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "Programmed निर्णय दोहोरिने, पूर्वनिर्धारित नीति/SOP भित्रका दैनिक निर्णय (जस्तै बिदा स्वीकृति) हुन्।",
        en: "Programmed decisions handle repetitive, well-defined SOP cases.",
      },
      c: {
        ne: "नयाँ रणनीतिक जोखिमलाई सधैँ मानवीय विवेक चाहिन्छ।",
        en: "Novel uncertainty requires creative executive judgment.",
      },
      d: {
        ne: "छुट बिल नीतिगत नियमअनुसार चल्ने प्रोग्राम्ड निर्णय हो।",
        en: "Invoice discounts follow preset formulas.",
      },
    },
    explanation: {
      ne: "अद्वितीय, जटिल र पूर्व–नियम नभएका दीर्घकालीन समस्यामा शीर्ष तहले **Non-Programmed Decisions** लिन्छ।",
      en: "**Non-programmed decisions** address novel, unstructured high-stakes situations requiring judgment and strategic analysis.",
    },
  },
  {
    nodeCode: "c12-bus-06-delegation",
    title: "Wave 38 NEB 12 Hum/Mgmt #3 — Can Accountability ever be delegated?",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "business", "delegation"],
    ne: "अधिकार प्रत्यायोजन (Delegation of Authority) का तीन तत्वमध्ये **उत्तरदायित्व (Accountability)** किन पूर्णतः तल्लो तहमा सार्न मिल्दैन ?",
    en: "In **Delegation of Authority**, why can **Accountability** never be fully abdicated upward by the delegating manager?",
    options: [
      optText(
        "a",
        "कर्मचारीले मात्र सजाय भोग्नुपर्छ, प्रबन्धकको भूमिका शून्य हुन्छ",
        "Only subordinates bear legal responsibility",
      ),
      optText(
        "b",
        "प्रबन्धकले अधिकार मात्र होइन उत्तरदायित्व पनि पूर्ण मेटाउन सक्छ",
        "Managers erase all responsibility once tasks are assigned",
      ),
      optText(
        "c",
        "उत्तरदायित्व तल्लो बाट माथिल्लो तहतर्फ प्रवाहित हुन्छ र प्रबन्धक अन्तिम परिणामप्रति अझै उत्तरदायी रहन्छ",
        "Accountability flows upward and the delegator remains ultimately answerable for final outcomes",
      ),
      optText("d", "अधिकार र उत्तरदायित्वको कुनै सम्बन्ध हुँदैन", "Authority and accountability are unrelated"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सुपरिवेक्षण र परिणामको जबाफदेहिता प्रबन्धकको रहिरहन्छ।",
        en: "Executives cannot shift ultimate blame onto subordinates.",
      },
      b: {
        ne: "कार्य र अधिकार सुम्पिए पनि प्रबन्धकको अन्तिम जबाफदेहिता कायम रहन्छ।",
        en: "Authority moves downward, whereas final accountability stays with the superior.",
      },
      d: {
        ne: "अधिकारबिनाको उत्तरदायित्व र उत्तरदायित्वबिनाको अधिकार दुवै असन्तुलित हुन्छन्।",
        en: "Parity between authority and responsibility is a core organizing principle.",
      },
    },
    explanation: {
      ne: "अधिकार तलतिर प्रत्यायोजन भए पनि **Accountability माथितिर बहन्छ**: प्रबन्धकले कार्यको अन्तिम जबाफदेहिताबाट पन्छिन पाउँदैनन्।",
      en: "**Delegation creates obligation**, yet final **accountability cannot be delegated**—the manager stays answerable to seniors.",
    },
  },
  {
    nodeCode: "c12-bus-08-leadership-motivation",
    title: "Wave 38 NEB 12 Hum/Mgmt #4 — Herzberg Two-Factor Hygiene vs Motivators",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "business", "motivation"],
    ne: "हर्जबर्गको **Two-Factor Theory** अनुसार कुन तत्वहरू केवल असन्तुष्टि रोक्ने **Hygiene (Maintenance) Factors** हुन् र आफैँमा दीर्घकालीन सन्तुष्टि (Motivators) होइनन् ?",
    en: "Under Herzberg's **Two-Factor Theory**, which items operate as **Hygiene Factors** (preventing dissatisfaction) rather than true intrinsic **Motivators**?",
    options: [
      optText("a", "काममा उपलब्धि र पहिचान", "Achievement and personal recognition"),
      optText("b", "जिम्मेवारी र वृत्ति विकास", "Advancement and added responsibility"),
      optText("c", "रोचक सिर्जनात्मक कार्य", "Meaningful growth and challenging work"),
      optText(
        "d",
        "कम्पनी नीति, तलब, कार्य–वातावरण र पर्यवेक्षण गुणस्तर",
        "Company policy, base salary, physical working conditions & supervision quality",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "उपलब्धि (Achievement) र पहिचान (Recognition) वास्तविक Motivators हुन्।",
        en: "Achievement and Recognition are core intrinsic Motivators.",
      },
      b: {
        ne: "जिम्मेवारी र पदोन्नति आन्तरिक उत्प्रेरक (Motivators) हुन्।",
        en: "Responsibility and Advancement act as motivators.",
      },
      c: { ne: "सिर्जनात्मक कार्य नै उच्च प्रेरक हो।", en: "The work itself is a key motivator." },
    },
    explanation: {
      ne: "तलब र कार्यस्थल सुधार (**Hygiene Factors**) कम भए असन्तुष्टि आउँछ तर दीर्घकालीन उत्साह केवल **Motivators (उपलब्धि, पहिचान, विकास)** ले दिन्छन्।",
      en: "**Hygiene factors** (pay, policy, safety) eliminate job dissatisfaction without creating sustained high motivation on their own.",
    },
  },
  {
    nodeCode: "c12-bus-10-controlling",
    title: "Wave 38 NEB 12 Hum/Mgmt #5 — Break-Even Point BEP vs Contribution Margin",
    difficulty: 4,
    marks: 2,
    tags: ["neb12", "business", "controlling", "bep"],
    ne: "कुनै उद्योगको वार्षिक स्थायी लागत (Fixed Cost) रु. ४,००,०००, प्रति इकाइ बिक्री मूल्य रु. २५० र प्रति इकाइ परिवर्तनीय लागत (Variable Cost) रु. १५० भएमा **सम–विच्छेद बिन्दु (BEP)** कति इकाइ हुन्छ ?",
    en: "Given Fixed Cost NPR 4,00,000, Selling Price NPR 250/unit, and Variable Cost NPR 150/unit, find the **Break-Even Point (BEP in units)**:",
    options: [
      optText("a", "४,००० इकाइ ($4{,}000$ units)", "4,000 units"),
      optText("b", "१,६०० इकाइ", "1,600 units"),
      optText("c", "२,६६७ इकाइ", "2,667 units"),
      optText("d", "१,००० इकाइ", "1,000 units"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "विक्री मूल्य २५० ले भाग होइन, योगदान नाफा $(250 - 150 = 100)$ ले भाग गर्नुपर्छ।",
        en: "Divide Fixed Cost by Contribution Margin ($250 - 150 = 100$), not selling price ($250$).",
      },
      c: {
        ne: "परिवर्तनीय लागत १५० ले मात्र भाग गर्न मिल्दैन।",
        en: "Dividing by variable cost ignores selling price.",
      },
      d: { ne: "$4{,}00{,}000 / 100 = 4{,}000$ हुन्छ।", en: "$4,00,000 / 100 = 4,000$, not $1,000$." },
    },
    explanation: {
      ne: "Contribution Margin $= 250 - 150 = \\text{रु. } 100$/unit → $\\text{BEP} = \\frac{4{,}00{,}000}{100} = \\mathbf{4{,}000\\text{ units}}$।",
      en: "Unit contribution $= 250 - 150 = \\text{NPR } 100$; thus $\\text{BEP} = 4,00,000 / 100 = \\mathbf{4,000\\text{ units}}$.",
    },
  },
  {
    nodeCode: "c12-bus-13-business-plan",
    title: "Wave 38 NEB 12 Hum/Mgmt #6 — Business Plan Executive Summary vs Marketing Plan",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "business", "business-plan"],
    ne: "बैंक ऋणदाता वा लगानीकर्ताले व्यावसायिक योजना (Business Plan) खोल्दा **सबैभन्दा पहिले पढ्ने र सम्पूर्ण व्यवसायको १–२ पाने सार समेट्ने खण्ड** कुन हो ?",
    en: "Which opening section of a formal **Business Plan** summarizes the core venture idea, market advantage, and funding needs for busy investors?",
    options: [
      optText("a", "परिशिष्ट कच्चा बिल रसिद", "Raw expense receipts appendix"),
      optText("b", "कार्यकारी सारांश (Executive Summary)", "Executive Summary"),
      optText("c", "दैनिक सफाइ तालिका", "Daily janitorial roster"),
      optText("d", "पृष्ठ सङ्ख्या सूचकाङ्कमात्र", "Blank back cover"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "वित्तीय बिल र कागजात अन्तिम परिशिष्ट (Appendix) मा हुन्छन्।",
        en: "Supporting bills belong in the Appendix at the back.",
      },
      c: { ne: "दैनिक तालिका सञ्चालनको सानो अङ्ग हो।", en: "Routines sit inside Operational Plan details." },
      d: {
        ne: "लगानीकर्ताले पहिले Executive Summary बाट आकर्षण मूल्याङ्कन गर्छन्।",
        en: "Executive Summary frames the investment pitch up front.",
      },
    },
    explanation: {
      ne: "**Executive Summary** योजनाको सुरुमै राखिए पनि सम्पूर्ण योजना तयार गरिसकेपछि सबैभन्दा आकर्षक सारको रूपमा अन्त्यमा लेखिन्छ।",
      en: "The **Executive Summary** introduces the entire business case, though authors draft it last so all projections match.",
    },
  },

  // ── Social Studies (7–12: c,d,a,b,c,d) ─────────────────────────────────────────────────
  {
    nodeCode: "c12-soc-02-anusandhan-bauddhik",
    title: "Wave 38 NEB 12 Hum/Mgmt #7 — Sampling Probability vs Non-Probability",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "social", "research"],
    ne: "सामाजिक अनुसन्धानमा जनसङ्ख्याको **प्रत्येक सदस्यलाई छनोट हुने बराबर र ज्ञात अवसर मिल्ने नमुना छनोट विधि** कुन हो ?",
    en: "Which research sampling method gives **every member of the target population an equal, non-zero chance of selection**?",
    options: [
      optText("a", "सुविधा नमुना छनोट (Convenience Sampling)", "Convenience sampling"),
      optText("b", "स्नोबल नमुना छनोट (Snowball Sampling)", "Snowball sampling"),
      optText(
        "c",
        "सरल अनियमित / सम्भाव्यता नमुना छनोट (Simple Random / Probability Sampling)",
        "Simple Random (Probability) Sampling",
      ),
      optText("d", "निर्णयात्मक / कोटा नमुना छनोट", "Purposive judgmental sampling"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सुविधा छनोटमा पूर्वाग्रह रहन्छ (सबैलाई समान अवसर हुँदैन)।",
        en: "Convenience sampling introduces selection bias.",
      },
      b: {
        ne: "स्नोबल छनोटमा उत्तरदाताले अर्को चिनेको व्यक्ति सिफारिस गर्छन्।",
        en: "Snowball relies on chain referrals rather than random selection.",
      },
      d: {
        ne: "निर्णयात्मक छनोटमा अनुसन्धानकर्ताको स्वविवेक हावी हुन्छ।",
        en: "Purposive sampling is non-probability.",
      },
    },
    explanation: {
      ne: "गोलाप्रथा वा यादृच्छिक अङ्क तालिकामा आधारित **Simple Random Sampling** मा पक्षपातरहित वैज्ञानिक नमुना छनिन्छ।",
      en: "**Simple Random Sampling** removes subjective bias by ensuring equal selection probability across all sampling frames.",
    },
  },
  {
    nodeCode: "c12-soc-03-rajnitik-itihas",
    title: "Wave 38 NEB 12 Hum/Mgmt #8 — Delhi Agreement 2007 vs Jana Andolan I & II",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "social", "history", "nepal"],
    ne: "वि.सं. **२००७ माघमा सम्पन्न त्रिपक्षीय 'दिल्ली सम्झौता'** का तीन पक्षहरू को–को थिए ?",
    en: "Who were the three parties to the **1951 (2007 BS) Delhi Agreement** that ended 104 years of Rana rule?",
    options: [
      optText("a", "चीन, तिब्बत र नेपाल", "China, Tibet, and Nepal"),
      optText("b", "मल्ल राजा, गोर्खा र ब्रिटिस इस्ट इन्डिया", "Malla Kings, Gorkha, and British EIC"),
      optText("c", "संयुक्त राष्ट्रसङ्घ र स्थानीय तह", "UN and local wards"),
      optText(
        "d",
        "राणा पक्ष, राजा त्रिभुवन र नेपाली कांग्रेस (भारतको मध्यस्थतामा)",
        "The Rana regime, King Tribhuvan, and the Nepali Congress (mediated by India)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "२००७ को क्रान्ति नेपालको आन्तरिक राणाविरोधी लोकतान्त्रिक आन्दोलन थियो।",
        en: "The 1951 compromise involved internal Nepali political forces.",
      },
      b: { ne: "मल्ल काल १८२५ वि.सं. मै समाप्त भइसकेको थियो।", en: "The Malla period ended in 1825 BS." },
      c: {
        ne: "संयुक्त राष्ट्रसङ्घमा नेपाल सन् १९५५ (२०१२ वि.सं.) मा प्रवेश गर्‍यो।",
        en: "Nepal joined the UN later in 1955.",
      },
    },
    explanation: {
      ne: "**राजा त्रिभुवन, राणा शासक (मोहन शमशेर) र नेपाली कांग्रेस** बिचको दिल्ली सम्झौतापछि २००७ फाल्गुन ७ मा प्रजातन्त्र घोषणा भयो।",
      en: "The tripartite **Delhi Accord** between King Tribhuvan, the Ranas, and the Nepali Congress led to the Democracy Declaration on Falgun 7, 2007 BS.",
    },
  },
  {
    nodeCode: "c12-soc-06-sushasan-suchana",
    title: "Wave 38 NEB 12 Hum/Mgmt #9 — 5 exempted confidential categories under RTI Act 2064",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "social", "rti", "governance"],
    ne: "सूचनाको हकसम्बन्धी ऐन, २०६४ अनुसार कुन अवस्थामा सार्वजनिक निकायले **सूचना प्रवाह गर्न अनिवार्य नहुने (वर्गीकृत अपवाद)** व्यवस्था छ ?",
    en: "Under Nepal's **Right to Information Act, 2064 BS**, which category is legally exempt from public disclosure?",
    options: [
      optText(
        "a",
        "अपराधको अनुसन्धान/अभियोजनमा प्रत्यक्ष असर पार्ने वा राष्ट्रिय सुरक्षा/सार्वभौमसत्तामा गम्भीर आँच आउने सूचना",
        "Information jeopardizing active criminal investigation or gravely harming national sovereignty/security",
      ),
      optText(
        "b",
        "वडाको बाटो तथा विद्यालय मर्मतको बजेट र खर्च बिल",
        "Ward road construction and school maintenance budgets",
      ),
      optText(
        "c",
        "नगरपालिकाको नागरिक बडापत्र र सेवा शुल्क",
        "Municipal citizen charter and public fee schedules",
      ),
      optText("d", "खाद्य तथा औषधि गुणस्तर परीक्षण नतिजा", "Public food safety inspection results"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "बजेट र ठेक्का खर्च पारदर्शिता र सामाजिक परीक्षणका अनिवार्य सार्वजनिक विषय हुन्।",
        en: "Public works budgets are open civic information.",
      },
      c: {
        ne: "नागरिक बडापत्र त स्वतः प्रत्येक कार्यालयबाहिर टाँस्नुपर्छ।",
        en: "Citizen Charters must be proactively disclosed.",
      },
      d: {
        ne: "जनस्वास्थ्य सुरक्षा जानकारी सार्वजनिक हितमा दिनैपर्छ।",
        en: "Public health testing serves consumer protection.",
      },
    },
    explanation: {
      ne: "दफा ३(३) अनुसार **सार्वभौमसत्ता, अपराध अनुसन्धान, आर्थिक/व्यापारिक गोपनीयता, जातीय सद्भाव र व्यक्तिगत निजता** मा गम्भीर आँच आउने ५ विषयमात्र अपवाद हुन्।",
      en: "Section 3(3) restricts only five narrow grounds (sovereignty, criminal probes, financial secrecy, social harmony, and personal privacy).",
    },
  },
  {
    nodeCode: "c12-soc-07-janasankhya-sahari",
    title: "Wave 38 NEB 12 Hum/Mgmt #10 — Sex Ratio & Literacy Rate in Nepal Census 2078 BS",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "social", "census-2078"],
    ne: "राष्ट्रिय जनगणना २०७८ अनुसार नेपालको **कुल साक्षरता दर (५ वर्ष र सोभन्दा माथि)** कति प्रतिशत पुगेको छ ?",
    en: "According to **Nepal's National Census 2078 BS (2021)**, what is the overall **national literacy rate (age 5+)**?",
    options: [
      optText("a", "६५.९% (२०६८ को दर)", "65.9% (2068 BS figure)"),
      optText(
        "b",
        "७६.२% / करिब ७६.३% (पुरुष ~८३.६%, महिला ~६९.४%)",
        "Around 76.2% – 76.3% (Male ~83.6%, Female ~69.4%)",
      ),
      optText("c", "९९.०%", "99.0%"),
      optText("d", "४२.५%", "42.5%"),
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "६५.९% २०६८ को जनगणनाको साक्षरता दर थियो।", en: "65.9% was the previous 2068 BS Census rate." },
      c: {
        ne: "साक्षरता १०% भन्दा धेरैले बढे पनि अझै शतप्रतिशत पुग्न बाँकी छ।",
        en: "Universal 99% literacy remains an active SDG goal.",
      },
      d: { ne: "४२.५% बहुतै पुरानो ऐतिहासिक आँकडा हो।", en: "Nepal moved well past 42% decades ago." },
    },
    explanation: {
      ne: "२०६८ मा $65.9\\%$ रहेको साक्षरता दर **२०७८ को जनगणनामा $76.2\\%+$** पुगेको छ यद्यपि लैङ्गिक खाडल ($83.6\\%$ vs $69.4\\%$) घटाउने चुनौती कायमै छ।",
      en: "Literacy jumped over 10 percentage points between 2068 and **2078 BS (~76.2%)**, though closing the gender gap remains vital.",
    },
  },
  {
    nodeCode: "c12-soc-08-arthik-vikas-garibi",
    title: "Wave 38 NEB 12 Hum/Mgmt #11 — Lorenz Curve vs Gini Coefficient inequality",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "social", "development", "inequality"],
    ne: "कुनै देशमा आय वितरणको असमानता नाप्ने **गिनी गुणांक (Gini Coefficient)** को मान $0$ बाट बढेर **$0.85$** पुग्यो भने त्यसको अर्थ के हुन्छ ?",
    en: "If a nation's **Gini Coefficient** rises from near $0$ up toward **$0.85$**, what does that indicate?",
    options: [
      optText("a", "पूर्ण आय समानता (Perfect Income Equality)", "Perfect income equality"),
      optText("b", "सम्पत्ति कर शून्य भएको", "Zero property tax"),
      optText(
        "c",
        "अत्यधिक आय असमानता — थोरै धनीसँग अधिकांश सम्पत्ति केन्द्रित हुनु",
        "Extreme income inequality — wealth heavily concentrated among a small elite",
      ),
      optText("d", "शून्य बेरोजगारी", "Zero unemployment"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "पूर्ण समानतामा Gini Coefficient को मान **$0$** हुन्छ।",
        en: "Perfect equality corresponds to Gini = $0$.",
      },
      b: { ne: "गिनी सूचक आय वितरणको सांख्यिकीय मापन हो।", en: "Gini measures income/wealth dispersion." },
      d: {
        ne: "अति उच्च असमानताले अवसर र रोजगारी असन्तुलन दर्शाउँछ।",
        en: "High inequality does not imply full employment.",
      },
    },
    explanation: {
      ne: "Gini स्केल **$0$ (पूर्ण समानता) देखि $1$ (पूर्ण असमानता)** सम्म हुन्छ; तसर्थ $0.85$ ले गम्भीर आय असमानता देखाउँछ।",
      en: "Gini spans $0$ (perfect equality) to $1$ (total inequality), so **$0.85$ signals severe income concentration**.",
    },
  },
  {
    nodeCode: "c12-soc-09-sanghiyata-pradesh",
    title: "Wave 38 NEB 12 Hum/Mgmt #12 — NNRFC role in Nepal Fiscal Federalism",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "social", "federalism"],
    ne: "संघ, प्रदेश र स्थानीय तहबिच राजस्व बाँडफाँड र वित्तीय समानीकरण अनुदानको मापदण्ड तय गर्ने **संवैधानिक आयोग** कुन हो ?",
    en: "Which constitutional body determines formulas for **revenue sharing and fiscal equalization grants** across Nepal's 3 tiers of government?",
    options: [
      optText("a", "महालेखा नियन्त्रक कार्यालय", "Financial Comptroller General"),
      optText("b", "लोक सेवा आयोग", "Public Service Commission"),
      optText("c", "अख्तियार दुरुपयोग अनुसन्धान आयोग", "CIAA"),
      optText(
        "d",
        "राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग (NNRFC)",
        "National Natural Resources and Fiscal Commission (NNRFC)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "FCGO सरकारी कोष सञ्चालन र खर्च लेखाङ्कन गर्छ, राजस्व बाँडफाँड सूत्र बनाउँदैन।",
        en: "FCGO administers treasury accounts.",
      },
      b: { ne: "PSC कर्मचारी भर्ती परीक्षा लिन्छ।", en: "PSC handles civil service testing." },
      c: { ne: "CIAA भ्रष्टाचार अनुसन्धान निकाय हो।", en: "CIAA handles anti-corruption." },
    },
    explanation: {
      ne: "संविधानको भाग २६ (धारा २५०–२५१) अन्तर्गत **राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग (NNRFC)** ले तीनै तहबिच निष्पक्ष स्रोत वितरण गर्छ।",
      en: "Established under Part 26, the **NNRFC** sets objective indices (population, area, HDI, cost) for intergovernmental transfers.",
    },
  },

  // ── Compulsory English (13–18: a,b,c,d,a,b) ────────────────────────────────────────────
  {
    nodeCode: "c12-eng-board",
    title: "Wave 38 NEB 12 Hum/Mgmt #13 — Mixed Conditional past action -> present effect",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "english", "grammar", "conditionals"],
    ne: 'मिश्रित शर्तवाचक वाक्य (Mixed Conditional) पूरा गर्नुहोस्: "If they had repaired the bridge last winter, villagers ________ across the river easily today."',
    en: 'Complete the Mixed Conditional expressing a **present result of an unreal past condition**: "If they had repaired the bridge last winter, villagers ________ across the river easily today."',
    options: [
      optText("a", "would be driving", "would be driving"),
      optText("b", "will drive", "will drive"),
      optText("c", "would have driven", "would have driven"),
      optText("d", "drove", "drove"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "काल्पनिक अवास्तविक शर्तमा `will` प्रयोग हुँदैन।",
        en: "Unreal past conditions require `would`, not `will`.",
      },
      c: {
        ne: "वाक्यको अन्त्यमा **`today`** समय–सङ्केत भएकोले परिणाम वर्तमानको छ (`would be driving`)।",
        en: "`today` indicates a present ongoing consequence rather than `would have driven`.",
      },
      d: {
        ne: "सामान्य भूत `drove` ले परिणाम खण्डको शर्त अर्थ दिँदैन।",
        en: "Simple past `drove` breaks the conditional structure.",
      },
    },
    explanation: {
      ne: "`If + had + V3 (past)` + `would + V1 / be V-ing ... today (present)` ले विगतको कार्यको **आजको असर** देखाउँछ।",
      en: "A **Mixed Conditional** links past `had + V3` with present outcome `would + base / be -ing` when anchored by **`today`**.",
    },
  },
  {
    nodeCode: "c12-eng-board",
    title: "Wave 38 NEB 12 Hum/Mgmt #14 — Passive of reporting verb 'People believe that...'",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "english", "grammar", "voice"],
    ne: 'वैयक्तिक निष्क्रिय रूप (Personal Passive) छान्नुहोस्: **"Historians believe that Licchavi craftsmen carved this stone inscription in the 5th century."**',
    en: 'Choose the accurate **Personal Passive** transformation: **"Historians believe that Licchavi craftsmen carved this stone inscription in the 5th century."**',
    options: [
      optText(
        "a",
        "Licchavi craftsmen are believed to carve it today.",
        "Licchavi craftsmen are believed to carve it today.",
      ),
      optText(
        "b",
        "Licchavi craftsmen are believed to have carved this stone inscription in the 5th century.",
        "Licchavi craftsmen are believed to have carved this stone inscription in the 5th century.",
      ),
      optText(
        "c",
        "Historians are believed to carve this stone inscription.",
        "Historians are believed to carve this stone inscription.",
      ),
      optText(
        "d",
        "It believed Licchavi craftsmen carved the stone.",
        "It believed Licchavi craftsmen carved the stone.",
      ),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "पाँचौँ शताब्दीको विगत कार्य जनाउन `to carve` होइन **Perfect Infinitive (`to have carved`)** चाहिन्छ।",
        en: "Completed past action (`5th century`) needs `to have + V3`, not present `to carve`.",
      },
      c: {
        ne: "इतिहासकारले होइन लिच्छवि कालिगढले कुँदेको मानिन्छ।",
        en: "Misidentifies historians as the sculptors.",
      },
      d: {
        ne: "`It believed` निष्क्रिय संरचना होइन (`It is believed` हुनुपर्छ)।",
        en: "`It believed` lacks passive auxiliary `is`.",
      },
    },
    explanation: {
      ne: "वर्तमान विश्वास (`believe`) ले विगतको घटना (`carved`) जनाउँदा **`are believed to have + V3`** प्रयोग हुन्छ।",
      en: "Present reporting + past event converts to **`Subject + is/are believed + to have + V3`**.",
    },
  },
  {
    nodeCode: "c12-eng-board",
    title: "Wave 38 NEB 12 Hum/Mgmt #15 — Academic linking contrast 'Whereas' vs 'Consequently'",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "english", "writing", "connectives"],
    ne: 'तर्कसंगत संयोजक छान्नुहोस्: "Solar installation requires higher upfront capital; ________, its running electricity cost is nearly zero for twenty years."',
    en: 'Select the logical conjunctive adverb: "Solar installation requires higher upfront capital; ________, its running electricity cost is nearly zero for twenty years."',
    options: [
      optText("a", "therefore", "therefore"),
      optText("b", "similarly", "similarly"),
      optText("c", "however", "however"),
      optText("d", "moreover", "moreover"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "उच्च लागतको नतिजा शून्य खर्च आउनु कारण–परिणाम होइन, **विपरीत सन्तुलन (Contrast)** हो।",
        en: "High capital vs near-zero operating cost contrasts two facts rather than stating a cause.",
      },
      b: { ne: "`similarly` समानताका लागि आउँछ।", en: "`similarly` signals likeness." },
      d: {
        ne: "`moreover` ले एउटै दिशाको थप तर्क जोड्छ।",
        en: "`moreover` adds aligned points rather than contrasting upside.",
      },
    },
    explanation: {
      ne: "सकारात्मक र नकारात्मक पाटो तुलना गर्दा अर्धविराम (`;`) पछि **`however`** (वा *nevertheless*) प्रयोग हुन्छ।",
      en: "**`; however,`** cleanly links a downside (upfront capital) with its contrasting benefit (near-zero fuel cost).",
    },
  },
  {
    nodeCode: "c12-eng-board",
    title: "Wave 38 NEB 12 Hum/Mgmt #16 — Participle clause reducing adverbial time",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "english", "grammar", "participle"],
    ne: 'सही कृदन्त उपवाक्य छान्नुहोस्: "________ her NEB board exams with distinction, Prativa applied for an engineering scholarship."',
    en: 'Choose the accurate participle opening: "________ her NEB board exams with distinction, Prativa applied for an engineering scholarship."',
    options: [
      optText("a", "Pass", "Pass"),
      optText("b", "To passing", "To passing"),
      optText("c", "Passed", "Passed"),
      optText("d", "Having passed", "Having passed"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "वाक्यको सुरुमा `Pass` आज्ञार्थक जस्तो र असंगत हुन्छ।",
        en: "Bare `Pass` creates a broken imperative.",
      },
      b: { ne: "`To passing` व्याकरणिक रूपले अशुद्ध संरचना हो।", en: "`To passing` is ungrammatical." },
      c: {
        ne: "`Passed` ले निष्क्रिय अर्थ दिन्छ ('Prativa was passed' होइन, उनले परीक्षा उत्तीर्ण गरिन्)।",
        en: "`Passed` makes Prativa passive rather than the active achiever.",
      },
    },
    explanation: {
      ne: "एउटा काम पहिले **पूर्ण भइसकेपछि** अर्को काम सुरु भएको देखाउन **`Having + V3` (Perfect Participle)** प्रयोग हुन्छ।",
      en: "**`Having passed`** concisely expresses a completed prior action sharing the same subject (`Prativa`).",
    },
  },
  {
    nodeCode: "c12-eng-board",
    title: "Wave 38 NEB 12 Hum/Mgmt #17 — Expressing wish/regret in past ('I wish I had...')",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "english", "grammar"],
    ne: "अतीतको पछुतो व्यक्त गर्नुहोस्: \"Aarav failed to backup his project files yesterday. He now says: 'I wish I ________ a backup earlier.'\"",
    en: "Express past regret accurately: \"Aarav lost unsaved project files yesterday. Now he says, 'I wish I ________ a backup earlier.'\"",
    options: [
      optText("a", "had saved", "had saved"),
      optText("b", "save", "save"),
      optText("c", "will save", "will save"),
      optText("d", "am saving", "am saving"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`wish` पछाडि कहिल्यै सामान्य वर्तमान वा भविष्यत् लाग्दैन।",
        en: "`wish` expresses counter-factual situations and never uses present `save`.",
      },
      c: {
        ne: "`will` वर्तमान/भविष्यत् अवास्तविक इच्छामा पनि `would` बन्छ।",
        en: "`will` does not follow `I wish`.",
      },
      d: { ne: "हिजोको कामको पछुतोमा Past Perfect आउँछ।", en: "Past regret demands past perfect." },
    },
    explanation: {
      ne: "बितिसकेको गल्ती वा पछुतो व्यक्त गर्न **`I wish + S + had + V3`** (`had saved`) नियम लाग्छ।",
      en: "Regret over a past action takes **`wish + past perfect (had saved)`**.",
    },
  },
  {
    nodeCode: "c12-eng-board",
    title: "Wave 38 NEB 12 Hum/Mgmt #18 — Modals of past deduction ('can't have' vs 'must have')",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "english", "grammar", "modals"],
    ne: 'तर्कसंगत अनुमान भर्नुहोस्: "Deepak was in Pokhara with us all morning; he ________ the Kathmandu seminar at 9 AM."',
    en: 'Choose the modal expressing logical impossibility in the past: "Deepak was in Pokhara with us all morning; he ________ the Kathmandu seminar at 9 AM."',
    options: [
      optText("a", "must have attended", "must have attended"),
      optText("b", "couldn't have attended (वा can't have attended)", "couldn't / can't have attended"),
      optText("c", "should attend", "should attend"),
      optText("d", "may have to attend", "may have to attend"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`must have` त शतप्रतिशत हो भनी निश्चय गर्दा मात्र लाग्छ; यहाँ त असम्भव प्रमाण छ।",
        en: "`must have` indicates certainty that it happened, opposite to the context.",
      },
      c: { ne: "`should` सल्लाह/कर्तव्य हो र विगत होइन।", en: "`should attend` is present advisability." },
      d: { ne: "भविष्यको बाध्यता मिल्दैन।", en: "Mismatch in tense and certainty." },
    },
    explanation: {
      ne: "बलियो प्रमाणका आधारमा **विगतमा यो हुनै सक्दैनथ्यो** भनी निष्कर्ष निकाल्न **`couldn't / can't have + V3`** प्रयोग गरिन्छ।",
      en: "**`can't / couldn't have + V3`** expresses near-certain logical impossibility about a past event.",
    },
  },

  // ── Compulsory Nepali (19–24: c,d,a,b,c,d) ─────────────────────────────────────────────
  {
    nodeCode: "c12-nep-board",
    title: "Wave 38 NEB 12 Hum/Mgmt #19 — नेपाली वाक्य प्रकार: सरल, संयुक्त र मिश्र पहिचान",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "nepali", "vakya"],
    ne: "**'बादल लाग्यो तर पानी परेन ।' र 'जब घाम झुल्कियो, तब कुहिरो फाट्यो ।'** क्रमशः कस्ता वाक्य हुन् ?",
    en: "Classify the two Nepalese sentences: **'बादल लाग्यो तर पानी परेन ।'** and **'जब घाम झुल्कियो, तब कुहिरो फाट्यो ।'**",
    options: [
      optText("a", "दुवै सरल वाक्य", "Both Simple sentences"),
      optText("b", "पहिलो मिश्र र दोस्रो संयुक्त", "First Complex, second Compound"),
      optText(
        "c",
        "पहिलो संयुक्त वाक्य ('तर' निरपेक्ष संयोजक) र दोस्रो मिश्र वाक्य ('जब...तब' सापेक्ष संयोजक)",
        "First is Compound ('तर') and second is Complex ('जब...तब')",
      ),
      optText("d", "दुवै आज्ञार्थक वाक्य", "Both Imperative"),
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "दुवैमा दुई–दुई समापिका क्रिया र उपवाक्य छन्, सरल होइनन्।", en: "Both combine two finite clauses." },
      b: {
        ne: "'तर, र, अनि, वा, तर' संयुक्त वाक्यका निरपेक्ष संयोजक हुन्; 'जब–तब' मिश्र वाक्यको जोडी हो।",
        en: "`तर` is coordinating (Compound), while `जब–तब` is subordinating (Complex).",
      },
      d: { ne: "यहाँ आदेश छैन, सामान्य कथन छन्।", en: "Both are declarative sentences." },
    },
    explanation: {
      ne: "निरपेक्ष संयोजक (`र, तर, वा`) → **संयुक्त वाक्य**; सापेक्ष संयोजक (`जब...तब, यदि...भने`) → **मिश्र वाक्य**।",
      en: "Independent linkers (`तर`) create **संयुक्त**, whereas correlative subordinators (`जब...तब`) form **मिश्र**.",
    },
  },
  {
    nodeCode: "c12-nep-board",
    title: "Wave 38 NEB 12 Hum/Mgmt #20 — नेपाली छन्द र मुक्तक (मातृक/वर्णिक छन्द आधार)",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "nepali", "prosody", "literature"],
    ne: "शास्त्रीय छन्दको **'यमाताराजभानसलगा'** सूत्रअनुसार प्रत्येक गण (त्रि–अक्षरी समूह) कसरी छुट्याइन्छ र 'शार्दूलविक्रीडित' कस्तो छन्द हो ?",
    en: "In Nepalese classical prosody (`यमाताराजभानसलगा`), how are **Ganas** counted and what category does **Shardulvikridita (शार्दूलविक्रीडित)** belong to?",
    options: [
      optText("a", "५ अक्षरको मात्रा — गद्य कविता", "5-mora prose verse"),
      optText("b", "गद्य मुक्तक (कुनै नियम नभएको)", "Free prose without meter"),
      optText("c", "केवल २ अक्षरको दोहा", "2-syllable couplet"),
      optText(
        "d",
        "लघु–गुरु क्रमका ३–३ अक्षरको ८ गण; शार्दूलविक्रीडित १९ अक्षरे शास्त्रीय वार्णिक छन्द हो",
        "3-syllable groups (8 Ganas of Laghu–Guru); Shardulvikridita is a 19-syllable Varnik meter",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "गण ३ अक्षर (लघु र गुरु) बाट बन्छन्।", en: "Each classical Gana comprises 3 syllables." },
      b: {
        ne: "शार्दूलविक्रीडित अत्यन्त अनुशासित वार्णिक छन्द हो (जस्तै *'पहाडी सानो देश...'*)।",
        en: "Shardulvikridita obeys strict syllabic rhythm.",
      },
      c: {
        ne: "नेपाली वार्णिक छन्द ३–३ अक्षरको म, य, र, स, त, ज, भ, न आठ गणमा चल्छ।",
        en: "Eight standard Ganas use 3 syllables each.",
      },
    },
    explanation: {
      ne: "भानुभक्त आचार्यको *रामायण* लगायत क्लासिक नेपाली काव्यमा प्रयुक्त **शार्दूलविक्रीडित** १९ अक्षर (म–स–ज–स–त–त–गु) को प्रसिद्ध **वार्णिक छन्द** हो।",
      en: "Each Gana encodes 3 Laghu/Guru beats (`यमाताराजभानसलगा`); **Shardulvikridita** is a grand 19-syllable classical **Varnik** meter.",
    },
  },
  {
    nodeCode: "c12-nep-board",
    title: "Wave 38 NEB 12 Hum/Mgmt #21 — समालोचनात्मक टिप्पणी र तार्किक निबन्ध संरचना",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "nepali", "writing"],
    ne: "NEB कक्षा १२ को **तार्किक/विचारपरक निबन्ध** मा पक्ष र विपक्षका तर्क सन्तुलित राख्ने मुख्य खण्ड कुन हो ?",
    en: "In a formal NEB Grade 12 **argumentative Nepali essay**, where are balanced pros, cons, and supporting evidence developed systematically?",
    options: [
      optText("a", "मध्यभाग / विषयविस्तार (Body Paragraphs)", "Middle body paragraphs (विषयविस्तार)"),
      optText("b", "केवल शीर्षक लाइनमा", "Title line alone"),
      optText("c", "अन्तिम दस्तखत स्थानमा", "Signature block only"),
      optText("d", "अनुक्रमणिका तालिकामा", "Table of contents"),
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "शीर्षक संक्षिप्त र आकर्षक विषय सूचक मात्र हो।", en: "The title states the topic concisely." },
      c: { ne: "निबन्धमा औपचारिक चिठीको जस्तो दस्तखत हुँदैन।", en: "Essays do not end with letter signatures." },
      d: {
        ne: "लामो पुस्तकमा मात्र अनुक्रमणिका हुन्छ, निबन्धमा आदि–मध्य–अन्त्य हुन्छ।",
        en: "Essays follow Introduction → Body → Conclusion.",
      },
    },
    explanation: {
      ne: "परिचय (**आदि**) ले विषय प्रवेश गराउँछ, **विषयविस्तार (मध्यभाग)** मा तर्क र उदाहरण पुष्ट्याइँ हुन्छ र **निष्कर्ष (अन्त्य)** ले सार दिन्छ।",
      en: "An essay states the thesis in the intro, builds evidence and counter-arguments in the **Body (विषयविस्तार)**, and synthesizes in the conclusion.",
    },
  },
  {
    nodeCode: "c12-nep-board",
    title: "Wave 38 NEB 12 Hum/Mgmt #22 — नेपाली वाक्य विश्लेषण: अकर्मक र सकर्मक क्रिया",
    difficulty: 3,
    marks: 1,
    tags: ["neb12", "nepali", "verbs"],
    ne: "तलका मध्ये **द्विकर्मक क्रिया (Ditransitive Verb — प्रत्यक्ष र अप्रत्यक्ष दुई कर्म भएको)** वाक्य कुन हो ?",
    en: "Which Nepalese sentence features a **Ditransitive Verb (द्विकर्मक क्रिया)** taking both a direct and indirect object?",
    options: [
      optText("a", "बालक मस्तले निदायो ।", "बालक मस्तले निदायो ।"),
      optText("b", "गुरुले शिष्यलाई व्याकरण सिकाउनुभयो ।", "गुरुले शिष्यलाई व्याकरण सिकाउनुभयो ।"),
      optText("c", "पानी निरन्तर बगिरह्यो ।", "पानी निरन्तर बगिरह्यो ।"),
      optText("d", "चराहरू आकाशमा उडे ।", "चराहरू आकाशमा उडे ।"),
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "'निदाउनु' अकर्मक क्रिया हो (कुनै कर्म छैन)।", en: "`निदायो` is intransitive." },
      c: { ne: "'बग्नु' अकर्मक क्रिया हो।", en: "`बगिरह्यो` takes no object." },
      d: {
        ne: "'आकाशमा' अधिकरण कारक (स्थान) हो, कर्म होइन; 'उड्नु' अकर्मक क्रिया हो।",
        en: "`आकाशमा` is locative, and `उडे` is intransitive.",
      },
    },
    explanation: {
      ne: "'कसलाई?' → **शिष्यलाई** (अप्रत्यक्ष कर्म) र 'के?' → **व्याकरण** (प्रत्यक्ष कर्म) दुई कर्म भएकाले **'सिकाउनुभयो'** द्विकर्मक क्रिया हो।",
      en: "Answering both *whom?* (`शिष्यलाई`) and *what?* (`व्याकरण`), `सिकाउनुभयो` is a classic **Ditransitive Verb**.",
    },
  },
  {
    nodeCode: "c12-nep-board",
    title: "Wave 38 NEB 12 Hum/Mgmt #23 — नेपाली उखान र टुक्काको लाक्षणिक प्रयोग",
    difficulty: 2,
    marks: 1,
    tags: ["neb12", "nepali", "idioms"],
    ne: "'अकबरी सुनलाई कसी लाउनुपर्दैन' भन्ने नेपाली उखानले कस्तो वास्तविक आशय प्रकट गर्छ ?",
    en: "What figurative truth is conveyed by the Nepalese proverb **'अकबरी सुनलाई कसी लाउनुपर्दैन'**?",
    options: [
      optText("a", "सुन किन्दा कहिल्यै तौल नाप्नु हुँदैन", "Never weigh gold jewelry"),
      optText("b", "सक्कली र नक्कली छुट्याउन असम्भव छ", "Genuine quality cannot be tested"),
      optText(
        "c",
        "वास्तविक गुणवान् र असल वस्तु वा व्यक्तिलाई बाहिरी आडम्बर वा विज्ञापन चाहिँदैन",
        "True merit and genuine excellence speak for themselves without boastful display",
      ),
      optText("d", "सुनचाँदी व्यापार गर्नु अवैध हो", "Gold trading is prohibited"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "उखानले शाब्दिक अर्थ होइन लाक्षणिक जीवन–दर्शन बोक्छ।",
        en: "Proverbs express metaphorical wisdom rather than literal advice.",
      },
      b: { ne: "असली गुण आफैँ प्रस्ट देखिन्छ भन्ने भाव छ।", en: "Opposite meaning—real merit shines naturally." },
      d: { ne: "सन्दर्भविहीन अर्थ हो।", en: "Unrelated to the idiom." },
    },
    explanation: {
      ne: "शुद्ध सुन घोटेर जाँच्नै नपरेजस्तै **सच्चा प्रतिभा र इमान्दारी आफ्नो कर्मबाटै प्रमाणित हुन्छ**।",
      en: "Pure gold needs no touchstone test: **authentic integrity and talent prove themselves through quiet excellence**.",
    },
  },
  {
    nodeCode: "c12-nep-board",
    title: "Wave 38 NEB 12 Hum/Mgmt #24 — नेपाली साहित्यका प्रमुख वाद (स्वच्छन्दतावाद र यथार्थवाद)",
    difficulty: 4,
    marks: 1,
    tags: ["neb12", "nepali", "literature"],
    ne: "समाजका वास्तविक दुःख, शोषण, गरिबी र मानवीय मनोविज्ञानलाई जस्ताको तस्तै चित्रण गर्ने आधुनिक नेपाली कथाकार **गुरुप्रसाद मैनाली (*परालको आगो*, *नासो*)** कुन साहित्यिक धाराका प्रमुख प्रणेता मानिन्छन् ?",
    en: "Which literary movement is pioneered in modern Nepali fiction by **Guru Prasad Mainali** (*Naso*, *Paralko Aago*), depicting authentic rural life and human realities?",
    options: [
      optText("a", "प्रयोगवाद (Experimentalism)", "Experimentalism"),
      optText("b", "आदिम शृङ्गारिक वीरगाथा", "Heroic medieval ballads"),
      optText("c", "साइबर फिक्सन", "Cyberpunk fiction"),
      optText(
        "d",
        "सामाजिक यथार्थवाद / आदर्शोन्मुख यथार्थवाद (Social Realism)",
        "Social Realism (आदर्शोन्मुख सामाजिक यथार्थवाद)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "प्रयोगवाद पछि इन्द्रबहादुर राई र तेस्रो आयामजस्ता धाराले भित्र्याएका हुन्।",
        en: "Experimentalism emerged later through movements like Tesro Aayam.",
      },
      b: {
        ne: "वीरधारा सुगौली सन्धिपूर्वको प्राथमिक कालमा सीमित थियो।",
        en: "Heroic *Veerdhara* belongs to early pre-1816 poetry.",
      },
      c: {
        ne: "मैनाली १९९२ वि.सं. कै सामाजिक कथा परम्पराका आधारशिला हुन्।",
        en: "Mainali laid the realist rural Nepali short-story foundation in the 1930s.",
      },
    },
    explanation: {
      ne: "वि.सं. १९९२ मा *'नासो'* बाट आधुनिक नेपाली कथा थालेका **गुरुप्रसाद मैनाली** आदर्शोन्मुख **सामाजिक यथार्थवाद** का अग्रणी हुन्।",
      en: "**Guru Prasad Mainali** inaugurated modern **Nepali Social Realism** (*आदर्शोन्मुख यथार्थवाद*) in 1935 (*Naso*).",
    },
  },
];

/** Publishes 80 Wave 38 SEE & NEB Humanities, Languages, Business & Social Studies MCQs. */
export async function seedWave38SeeNebHumMgmtBank(
  content: ContentService,
  people: StaffPool,
  seeNodes: Map<string, string>,
  class11Nodes: Map<string, string>,
  class12Nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedQuestionBank(content, people, seeNodes, WAVE38_SEE_HUMANITIES_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(
    content,
    people,
    class11Nodes,
    WAVE38_NEB11_HUM_MGMT_QUESTIONS,
    stats,
    existingTitles,
  );
  await seedQuestionBank(
    content,
    people,
    class12Nodes,
    WAVE38_NEB12_HUM_MGMT_QUESTIONS,
    stats,
    existingTitles,
  );
}

import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

const optText = (id: "a" | "b" | "c" | "d", ne: string, en: string) => ({ id, ne, en });

/**
 * Wave 41 SEE Grade 10 Languages & Social Studies Set 3 Bank (24 bilingual MCQs).
 * Distribution: 8 English, 8 Nepali, 8 Social | 6 Easy, 10 Medium, 8 Hard | exact 6a / 6b / 6c / 6d.
 */
export const WAVE41_SEE_SET3_QUESTIONS: BankQuestionSpec[] = [
  // ── Compulsory English (1–8: a,b,c,d,a,b,c,d) ───────────────────────────────────────────
  {
    nodeCode: "eng-02-festivals",
    title: "Wave 41 SEE Set 3 #1 — Indirect Yes/No question reporting",
    difficulty: 2,
    marks: 1,
    tags: ["see", "english", "reported-speech"],
    ne: 'Indirect Speech मा बदल्नुहोस्: Sita asked Hari, "Have you celebrated Indra Jatra in Basantapur?"',
    en: 'Convert into Indirect Speech: Sita asked Hari, "Have you celebrated Indra Jatra in Basantapur?"',
    options: [
      optText(
        "a",
        "Sita asked Hari if he had celebrated Indra Jatra in Basantapur.",
        "Sita asked Hari if he had celebrated Indra Jatra in Basantapur.",
      ),
      optText(
        "b",
        "Sita asked Hari that he had celebrated Indra Jatra in Basantapur.",
        "Sita asked Hari that he had celebrated Indra Jatra in Basantapur.",
      ),
      optText(
        "c",
        "Sita asked Hari had he celebrated Indra Jatra in Basantapur.",
        "Sita asked Hari had he celebrated Indra Jatra in Basantapur.",
      ),
      optText(
        "d",
        "Sita told Hari whether he celebrates Indra Jatra in Basantapur.",
        "Sita told Hari whether he celebrates Indra Jatra in Basantapur.",
      ),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "Yes/No प्रश्नमा संयोजक `that` प्रयोग हुँदैन, `if/whether` राखिन्छ।",
        en: "Yes/No reported questions take `if` or `whether`, never `that`.",
      },
      c: {
        ne: "अप्रत्यक्ष प्रश्नमा सहायक क्रिया `had` कर्ताभन्दा अगाडि होइन पछाडि आउँछ।",
        en: "Reported questions use declarative subject + verb order (`he had`), not `had he`.",
      },
      d: {
        ne: "`asked` पछि `tense` पछाडि सर्छ (`Have` $\\to$ `had`) र `told` प्रश्नका लागि उपयुक्त होइन।",
        en: "Questions require `asked` and tense backshift (`have` $\\to$ `had`).",
      },
    },
    explanation: {
      ne: "Yes/No प्रश्नमा **`if/whether + कर्ता + Past Perfect (`he had celebrated`)** शुद्ध रूपान्तरण हो।",
      en: "Yes/No questions convert using **`if/whether` + statement word order + backshift (`he had celebrated`)**.",
    },
  },
  {
    nodeCode: "eng-04-work-leisure",
    title: "Wave 41 SEE Set 3 #2 — Verb preposition collocation 'congratulate on'",
    difficulty: 3,
    marks: 1,
    tags: ["see", "english", "prepositions"],
    ne: 'उचित Preposition छान्नुहोस्: "The headteacher congratulated Bina ________ winning the national debate medal."',
    en: 'Choose the standard preposition: "The headteacher congratulated Bina ________ winning the national debate medal."',
    options: [
      optText("a", "for", "for"),
      optText("b", "on", "on"),
      optText("c", "with", "with"),
      optText("d", "at", "at"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`thank someone for` हुन्छ तर `congratulate someone on` मानक अङ्ग्रेजी प्रयोग हो।",
        en: "`thank` takes `for`, whereas `congratulate` pairs idiomatically with `on`.",
      },
      c: {
        ne: "`congratulate` सँग `with` प्रयोग गरिँदैन।",
        en: "`with` is unidiomatic after `congratulate`.",
      },
      d: {
        ne: "`at` स्थान वा समय जनाउन आउँछ, बधाईको विषयमा होइन।",
        en: "`at` does not introduce the achievement being congratulated.",
      },
    },
    explanation: {
      ne: "मानक अङ्ग्रेजी कोलोकेसन **`congratulate [person] on [achievement/gerund]`** हो।",
      en: "Standard English pairs **`congratulate someone on doing something`**.",
    },
  },
  {
    nodeCode: "eng-05-science-experiment",
    title: "Wave 41 SEE Set 3 #3 — Gerund complement after 'look forward to'",
    difficulty: 4,
    marks: 1,
    tags: ["see", "english", "gerunds"],
    ne: 'खाली ठाउँ भर्नुहोस्: "Our Grade 10 robotics team is looking forward to ________ the science exhibition tomorrow."',
    en: 'Complete the sentence: "Our Grade 10 robotics team is looking forward to ________ the science exhibition tomorrow."',
    options: [
      optText("a", "attend", "attend"),
      optText("b", "attended", "attended"),
      optText("c", "attending", "attending"),
      optText("d", "be attend", "be attend"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`look forward to` मा `to` इन्फिनिटिभ चिह्न होइन प्रीपोजिसन भएकोले पछि `V1` होइन `V-ing` आउँछ।",
        en: "In `look forward to`, `to` is a preposition requiring `-ing`, not bare `V1`.",
      },
      b: {
        ne: "प्रीपोजिसन `to` पछि भूतकाल `V2` आउँदैन।",
        en: "Past tense `attended` cannot follow a preposition.",
      },
      d: {
        ne: "`be attend` व्याकरणिक रूपमा गलत संरचना हो।",
        en: "`be attend` is ungrammatical.",
      },
    },
    explanation: {
      ne: "`look forward to`, `be used to`, `object to` जस्ता पदावलीमा `to` पछि **Gerund (`attending`)** आउँछ।",
      en: "Phrases ending in prepositional `to` (`look forward to`) always take a **gerund (`attending`)**.",
    },
  },
  {
    nodeCode: "eng-07-cyber-security",
    title: "Wave 41 SEE Set 3 #4 — First-person imperative tag 'Let's'",
    difficulty: 3,
    marks: 1,
    tags: ["see", "english", "question-tag"],
    ne: 'सही Question Tag छान्नुहोस्: "Let\'s back up our project files on a secure drive, ________?"',
    en: 'Pick the correct Question Tag: "Let\'s back up our project files on a secure drive, ________?"',
    options: [
      optText("a", "will you", "will you"),
      optText("b", "won't we", "won't we"),
      optText("c", "don't we", "don't we"),
      optText("d", "shall we", "shall we"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`will you` अरूलाई अनुमति वा आदेश (`Let us = Allow us` वा `Open the door`) मा आउँछ, `Let's` सुझावमा होइन।",
        en: "`will you` accompanies second-person imperatives, not inclusive `Let's` suggestions.",
      },
      b: {
        ne: "सुझाव जनाउने `Let's` को निश्चित ट्याग `shall we` मात्र हुन्छ।",
        en: "`Let's` uses fixed tag `shall we`, not `won't we`.",
      },
      c: {
        ne: "ट्यागमा `do/don't` प्रयोग हुँदैन।",
        en: "`don't we` never tags a `Let's` proposal.",
      },
    },
    explanation: {
      ne: "साझा सुझाव बुझाउने **`Let's ...`** वाक्यको मानक ट्याग सधैं **`shall we`** हुन्छ।",
      en: "Inclusive suggestions beginning with **`Let's`** always take the fixed tag **`shall we`**.",
    },
  },
  {
    nodeCode: "eng-09-history-culture",
    title: "Wave 41 SEE Set 3 #5 — Relative adverb 'where' for historical location",
    difficulty: 2,
    marks: 1,
    tags: ["see", "english", "relative-clauses"],
    ne: 'उचित Relative Word छान्नुहोस्: "Patan Durbar Square is the historic courtyard ________ traditional Newa architecture thrives."',
    en: 'Choose the right relative word: "Patan Durbar Square is the historic courtyard ________ traditional Newa architecture thrives."',
    options: [
      optText("a", "where", "where"),
      optText("b", "which", "which"),
      optText("c", "whom", "whom"),
      optText("d", "whose", "whose"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`which` प्रयोग गर्नुपरे वाक्यको अन्त्यमा `in` (`which ... thrives in` वा `in which`) आवश्यक पर्थ्यो।",
        en: "`which` needs a preposition (`in which`), whereas `thrives` alone needs place adverb `where`.",
      },
      c: {
        ne: "`whom` मानिसका लागि कर्म कारकमा प्रयोग हुन्छ, स्थानका लागि होइन।",
        en: "`whom` refers strictly to persons.",
      },
      d: {
        ne: "`whose` ले स्वामित्व (Possession) जनाउँछ, स्थान क्रियाविशेषण होइन।",
        en: "`whose` shows ownership, not location adverbial (`in that place`).",
      },
    },
    explanation: {
      ne: "स्थान (`courtyard`) भित्र क्रिया भइरहेको अर्थ (`= in which`) दिन **`where`** प्रयोग गरिन्छ।",
      en: "**`where`** replaces `in/at which` when modifying a physical place.",
    },
  },
  {
    nodeCode: "eng-11-ethics-morality",
    title: "Wave 41 SEE Set 3 #6 — Past regret structure ('I wish + Past Perfect')",
    difficulty: 3,
    marks: 1,
    tags: ["see", "english", "grammar", "wish-clauses"],
    ne: 'विगतको पछुतो व्यक्त गर्नुहोस्: "I missed the scholarship deadline yesterday; I wish I ________ the form last week."',
    en: 'Express past regret accurately: "I missed the scholarship deadline yesterday; I wish I ________ the form last week."',
    options: [
      optText("a", "submit", "submit"),
      optText("b", "had submitted", "had submitted"),
      optText("c", "submitted", "submitted"),
      optText("d", "would submit", "would submit"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`wish` पछि अवास्तविक वा विगत पछुतोमा कहिल्यै `V1` आउँदैन।",
        en: "Base verb `submit` cannot express an unreal past wish.",
      },
      c: {
        ne: "`submitted` (Simple Past) ले वर्तमानको अवास्तविक चाहना बुझाउँछ; `last week` विगतको पश्चात्तापमा `had + V3` चाहिन्छ।",
        en: "Past simple expresses present unreal wishes; past time `last week` needs Past Perfect.",
      },
      d: {
        ne: "`wish + would` अरूको बानी परिवर्तन वा भविष्यको गुनासोमा प्रयोग हुन्छ, आफ्नै विगत कार्यमा होइन।",
        en: "`would` after `I wish` applies to future/other habits, rarely same-subject past actions.",
      },
    },
    explanation: {
      ne: "विगतमा छुटेको कामप्रति पछुतो देखाउन **`I wish + Subject + had + V3`** (`had submitted`) प्रयोग हुन्छ।",
      en: "Regret over an unfulfilled past action uses **`wish + had + past participle`** (`had submitted`).",
    },
  },
  {
    nodeCode: "eng-13-globalization",
    title: "Wave 41 SEE Set 3 #7 — Correlative 'Neither...nor' proximity verb agreement",
    difficulty: 4,
    marks: 1,
    tags: ["see", "english", "subject-verb-agreement"],
    ne: 'सही क्रिया छान्नुहोस्: "Neither the foreign envoy nor the delegates ________ briefed about the flight delay yet."',
    en: 'Choose the right verb: "Neither the foreign envoy nor the delegates ________ briefed about the flight delay yet."',
    options: [
      optText("a", "has been", "has been"),
      optText("b", "was", "was"),
      optText("c", "have been", "have been"),
      optText("d", "is being", "is being"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`nor` पछि नजिकको कर्ता `the delegates` बहुवचन भएकोले एकवचन `has been` मिल्दैन।",
        en: "The closer subject `the delegates` is plural, so singular `has been` is wrong.",
      },
      b: {
        ne: "`was` एकवचन र `yet` संकेतसँग असंगत छ।",
        en: "Singular `was` mismatches plural `delegates` and `yet`.",
      },
      d: {
        ne: "`is being` एकवचन र अपूर्ण वर्तमानमा छ, `yet` सँग Present Perfect (`have been`) मिल्छ।",
        en: "Singular `is being` violates proximity agreement and `yet` aspect.",
      },
    },
    explanation: {
      ne: "**`Neither A nor B`** मा क्रिया नजिकको कर्ता (`the delegates` — बहुवचन) अनुसार बहुवचन **`have been`** हुन्छ।",
      en: "Under proximity rule for `Neither A nor B`, the verb agrees with plural `the delegates`: **`have been`**.",
    },
  },
  {
    nodeCode: "eng-16-success-celebration",
    title: "Wave 41 SEE Set 3 #8 — Zero Conditional universal scientific fact",
    difficulty: 4,
    marks: 1,
    tags: ["see", "english", "conditionals"],
    ne: 'Zero Conditional वाक्य पूरा गर्नुहोस्: "Whenever pure water is heated to 100°C at sea level, it ________."',
    en: 'Complete the Zero Conditional: "Whenever pure water is heated to 100°C at sea level, it ________."',
    options: [
      optText("a", "would boil", "would boil"),
      optText("b", "will boiled", "will boiled"),
      optText("c", "had boiled", "had boiled"),
      optText("d", "boils", "boils"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`would boil` काल्पनिक Type-2 परिणाम हो, सधैं सत्य हुने भौतिक नियम होइन।",
        en: "`would boil` belongs to hypothetical Type 2 conditionals.",
      },
      b: {
        ne: "मोडल `will` पछि `V2/V3` (`boiled`) व्याकरणिक रूपमा गलत छ।",
        en: "`will + past tense` is ungrammatical.",
      },
      c: {
        ne: "`had boiled` भूतकाल जनाउँछ, सार्वभौम तथ्य होइन।",
        en: "`had boiled` shifts a general truth into past perfect.",
      },
    },
    explanation: {
      ne: "वैज्ञानिक नियम र सधैं दोहोरिने तथ्य (**Zero Conditional**) मा दुवै खण्ड **Simple Present (`boils`)** हुन्छ।",
      en: "**Zero Conditional** laws use Simple Present in both clauses (**`boils`**).",
    },
  },

  // ── Compulsory Nepali (9–16: b,c,d,a,c,d,a,b) ───────────────────────────────────────────
  {
    nodeCode: "nep-01-ujyalo-yatra",
    title: "Wave 41 SEE Set 3 #9 — अपूर्ण भूत काल पहिचान",
    difficulty: 2,
    marks: 1,
    tags: ["see", "nepali", "vyakaran", "kaal"],
    ne: "\"बिहान घाम झुल्किँदा किसान खेत जोत्दै थियो।\" यस वाक्यमा प्रयुक्त क्रिया 'जोत्दै थियो' कुन काल र पक्ष हो?",
    en: 'In "बिहान घाम झुल्किँदा किसान खेत जोत्दै थियो", what tense and aspect is "जोत्दै थियो"?',
    options: [
      optText("a", "सामान्य भूत", "Simple Past"),
      optText("b", "अपूर्ण भूत", "Past Continuous (अपूर्ण भूत)"),
      optText("c", "पूर्ण भूत", "Past Perfect"),
      optText("d", "अभ्यस्त भूत", "Habitual Past"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "सामान्य भूत रूप 'जोत्यो' हुन्छ, 'जोत्दै थियो' होइन।",
        en: "Simple past is 'जोत्यो'.",
      },
      c: {
        ne: "पूर्ण भूतमा '-एको थियो' ('जोतेको थियो') प्रयोग हुन्छ।",
        en: "Past perfect uses '-एको थियो' ('जोतेको थियो').",
      },
      d: {
        ne: "अभ्यस्त भूतमा 'जोत्थ्यो' जस्तो विगतको बानी जनाउने रूप आउँछ।",
        en: "Habitual past is 'जोत्थ्यो'.",
      },
    },
    explanation: {
      ne: "धातु + **`-दै` + `थियो/थिइन्/थिए`** संरचनाले विगतमा कार्य निरन्तर चलिरहेको बुझाउने हुँदा **अपूर्ण भूत** हुन्छ।",
      en: "Verb root + `-दै` + `थियो` marks ongoing action in the past: **अपूर्ण भूत (Past Continuous)**.",
    },
  },
  {
    nodeCode: "nep-03-chikitsa-bigyan",
    title: "Wave 41 SEE Set 3 #10 — तत्सम र तद्भव शब्द पहिचान",
    difficulty: 3,
    marks: 1,
    tags: ["see", "nepali", "vyakaran", "tatsam-tadbhav"],
    ne: "संस्कृतबाट रूप परिवर्तन नभई जस्ताको तस्तै नेपालीमा आएका 'तत्सम' शब्दहरूको मात्र शुद्ध जोडी कुन हो?",
    en: "Which pair consists strictly of pure *Tatsam* words borrowed from Sanskrit without phonological change into Nepali?",
    options: [
      optText("a", "आगो, पानी", "आगो, पानी"),
      optText("b", "दुध, सुन", "दुध, सुन"),
      optText("c", "अग्नि, जल", "अग्नि, जल"),
      optText("d", "हात, आँखा", "हात, आँखा"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "'आगो' ('अग्नि' बाट) र 'पानी' ('पानीय' बाट) रूप बदलिएर आएका तद्भव शब्द हुन्।",
        en: "'आगो' and 'पानी' evolved into *Tadbhav* forms.",
      },
      b: {
        ne: "'दुध' ('दुग्ध') र 'सुन' ('स्वर्ण') तद्भव शब्द हुन्।",
        en: "'दुध' and 'सुन' are *Tadbhav* evolutions from Sanskrit *दुग्ध* and *स्वर्ण*.",
      },
      d: {
        ne: "'हात' ('हस्त') र 'आँखा' ('अक्षि') तद्भव शब्द हुन्।",
        en: "'हात' (*हस्त*) and 'आँखा' (*अक्षि*) are modified *Tadbhav* nouns.",
      },
    },
    explanation: {
      ne: "**'अग्नि'** र **'जल'** संस्कृतकै मूल स्वरूपमा नेपालीमा प्रयोग हुने शुद्ध **तत्सम (Tatsam)** शब्द हुन्।",
      en: "**अग्नि** and **जल** retain exact Sanskrit spelling/structure as **Tatsam** words.",
    },
  },
  {
    nodeCode: "nep-05-laxmi-prasad",
    title: "Wave 41 SEE Set 3 #11 — महाकवि देवकोटा र 'लक्ष्मी निबन्ध सङ्ग्रह'",
    difficulty: 4,
    marks: 1,
    tags: ["see", "nepali", "sahitya", "devkota"],
    ne: "'के नेपाल सानो छ?', 'पहाडी जीवन' र 'वीरहरू' जस्ता प्रसिद्ध निबन्धहरू महाकवि लक्ष्मीप्रसाद देवकोटाको कुन कृतिमा सङ्ग्रहीत छन्?",
    en: "Classic Nepali essays such as *Ke Nepal Sano Chha?* and *Pahadi Jivan* are collected in which book by Laxmi Prasad Devkota?",
    options: [
      optText("a", "सुलोचना", "Sulochana"),
      optText("b", "शाकुन्तल", "Shakuntal"),
      optText("c", "चम्पा", "Champa"),
      optText("d", "लक्ष्मी निबन्ध सङ्ग्रह", "Laxmi Nibandha Sangraha"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "'सुलोचना' देवकोटाको महाकाव्य हो, निबन्ध सङ्ग्रह होइन।",
        en: "*Sulochana* is an epic poem (*Mahakavya*), not an essay collection.",
      },
      b: {
        ne: "'शाकुन्तल' (वि.सं. २००२) नेपाली भाषाको प्रथम आधुनिक महाकाव्य हो।",
        en: "*Shakuntal* is Devkota's first epic poem.",
      },
      c: {
        ne: "'चम्पा' देवकोटाद्वारा लिखित उपन्यास हो।",
        en: "*Champa* is Devkota's novel.",
      },
    },
    explanation: {
      ne: "वि.सं. २००२ मा प्रकाशित ***लक्ष्मी निबन्ध सङ्ग्रह*** ले देवकोटालाई आधुनिक नेपाली निबन्धका सर्वश्रेष्ठ स्रष्टाका रूपमा चिनायो।",
      en: "***Laxmi Nibandha Sangraha*** (2002 BS) cemented Devkota's mastery of romantic and patriotic Nepali essays.",
    },
  },
  {
    nodeCode: "nep-07-satru",
    title: "Wave 41 SEE Set 3 #12 — दीर्घ स्वर सन्धि विच्छेद ('विद्यालय / देवालय')",
    difficulty: 3,
    marks: 1,
    tags: ["see", "nepali", "vyakaran", "sandhi"],
    ne: "'पुस्तकालय' र 'सूर्योदय' शब्दहरूको सही सन्धि–विच्छेद र सन्धि प्रकार कुन हो?",
    en: "Identify the exact *Sandhi* splits and types for 'पुस्तकालय' and 'सूर्योदय':",
    options: [
      optText(
        "a",
        "पुस्तक + आलय (दीर्घ सन्धि) र सूर्य + उदय (गुण सन्धि)",
        "पुस्तक + आलय (Dirgha) and सूर्य + उदय (Guna)",
      ),
      optText(
        "b",
        "पुस्तका + लय (व्यञ्जन सन्धि) र सूरी + उदय (विसर्ग सन्धि)",
        "पुस्तका + लय (Vyanjan) and सूरी + उदय (Visarga)",
      ),
      optText(
        "c",
        "पुस्तक + अलय (गुण सन्धि) र सूर्य + ओदय (वृद्धि सन्धि)",
        "पुस्तक + अलय (Guna) and सूर्य + ओदय (Vriddhi)",
      ),
      optText("d", "पुस्त + कालय (यण् सन्धि) र सूर्यो + दय (अयादि सन्धि)", "पुस्त + कालय (Yan) and सूर्यो + दय (Ayadi)"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "'पुस्तका + लय' र 'सूरी' सार्थक मूल शब्द होइनन् र दुवै स्वर सन्धि हुन्।",
        en: "'पुस्तका' and 'सूरी' are invalid roots; both undergo vowel (*Swar*) sandhi.",
      },
      c: {
        ne: "'अलय' निरर्थक शब्द हो; 'आलय' (घर) + `अ + आ = आ` दीर्घ सन्धि हुन्छ।",
        en: "'अलय' is invalid; 'आलय' produces Dirgha (`अ+आ=आ`).",
      },
      d: {
        ne: "'सूर्य + उदय' मा `अ + उ = ओ` बन्नु गुण सन्धि हो, अयादि होइन।",
        en: "`अ + उ = ओ` defines *Guna Sandhi*, not *Ayadi*.",
      },
    },
    explanation: {
      ne: "`अ + आ = आ` (**पुस्तक + आलय $\\to$ दीर्घ सन्धि**) र `अ + उ = ओ` (**सूर्य + उदय $\\to$ गुण सन्धि**) हुन्।",
      en: "`अ + आ = आ` yields **Dirgha Sandhi** (`पुस्तकालय`), and `अ + उ = ओ` yields **Guna Sandhi** (`सूर्योदय`).",
    },
  },
  {
    nodeCode: "nep-09-mero-desh-ko-shiksha",
    title: "Wave 41 SEE Set 3 #13 — निपात पद पहिचान ('पो, त, नि, रे')",
    difficulty: 2,
    marks: 1,
    tags: ["see", "nepali", "vyakaran", "nipat"],
    ne: '"तिमी त हिजो नै पो घर गयौ रे नि!" यस वाक्यमा प्रयुक्त स्वतन्त्र अर्थ नदिने तर भाव बलियो बनाउने निपात शब्दहरू कुन–कुन हुन्?',
    en: 'In "तिमी त हिजो नै पो घर गयौ रे नि!", which emphatic particles belong to Nepali *Nipat*?',
    options: [
      optText("a", "तिमी, हिजो", "तिमी, हिजो"),
      optText("b", "घर, गयौ", "घर, गयौ"),
      optText("c", "त, पो, रे, नि", "त, पो, रे, नि"),
      optText("d", "तिमी, घर, हिजो", "तिमी, घर, हिजो"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "'तिमी' सर्वनाम र 'हिजो' कालवाचक क्रियाविशेषण हुन्।",
        en: "'तिमी' is a pronoun and 'हिजो' is a time adverb.",
      },
      b: {
        ne: "'घर' नाम र 'गयौ' क्रियापद हुन्।",
        en: "'घर' is a noun and 'गयौ' is a finite verb.",
      },
      d: {
        ne: "यी नाम, सर्वनाम र क्रियाविशेषण पदहरू हुन्, निपात होइनन्।",
        en: "Those are lexical pronouns/nouns/adverbs, not *Nipat*.",
      },
    },
    explanation: {
      ne: "वाक्यमा आग्रह, आश्चर्य, कथन वा जोड दिन आउने **त, पो, रे, नि, नै, कि, क्यारे** शब्द **निपात** अव्यय हुन्।",
      en: "**त, पो, रे, नि** function as indeclinable discourse particles (*Nipat*) adding emphasis, hearsay, or surprise.",
    },
  },
  {
    nodeCode: "nep-11-kartavya",
    title: "Wave 41 SEE Set 3 #14 — अनेकार्थी शब्द 'अर्थ' र 'कर' को अर्थभेद",
    difficulty: 3,
    marks: 1,
    tags: ["see", "nepali", "shabdartha", "anekarthi"],
    ne: "नेपाली भाषामा 'कर' शब्दको अनेकार्थी (एकभन्दा बढी प्रचलित अर्थ) जोडी कुन हो?",
    en: "Which pair accurately captures distinct polysemous meanings (*Anekarthi*) of the Nepali word 'कर'?",
    options: [
      optText("a", "पुस्तक र कलम", "Book and Pen"),
      optText("b", "हिमाल र नदी", "Mountain and River"),
      optText("c", "सूर्य र चन्द्रमा", "Sun and Moon"),
      optText(
        "d",
        "सरकारी शुल्क/तिरो (Tax) तथा बल/जिद्दी वा हात (Hand)",
        "State tax/revenue and compulsion/hand",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "पुस्तक र कलम लेखन सामग्री हुन्, 'कर' का अर्थ होइनन्।",
        en: "Book and pen have no lexical link to 'कर'.",
      },
      b: {
        ne: "हिमाल र नदी भौगोलिक नाम मात्र हुन्।",
        en: "Mountain and river do not match 'कर'.",
      },
      c: {
        ne: "सूर्य र चन्द्रमा का अर्थ 'कर' बाट आउँदैन।",
        en: "'कर' means ray/tax/hand, not sun or moon.",
      },
    },
    explanation: {
      ne: "**'कर'** का प्रचलित अर्थ राज्यले उठाउने **तिरो/कर (Tax)**, **जबर्जस्ती/जिद्दी** र संस्कृत तत्सममा **हात/किरण** समेत हुन्छन्।",
      en: "**कर** functions polysemously in Nepali as **tax**, **insistence/compulsion**, and **hand/ray**.",
    },
  },
  {
    nodeCode: "nep-13-pakhnau",
    title: "Wave 41 SEE Set 3 #15 — शुद्ध वर्णविन्यास ('उज्ज्वल / शृङ्गार / आशीर्वाद')",
    difficulty: 4,
    marks: 1,
    tags: ["see", "nepali", "vyakaran", "varnavinyas"],
    ne: "मानक नेपाली वर्णविन्यास अनुसार चारैवटा शब्द शुद्ध लेखिएको समूह कुन हो?",
    en: "Which option contains ALL four Nepali words spelled in exact standard orthography (*Varnavinyas*)?",
    options: [
      optText("a", "उज्ज्वल, आशीर्वाद, कवयित्री, शृङ्गार", "उज्ज्वल, आशीर्वाद, कवयित्री, शृङ्गार"),
      optText("b", "उज्वल, आशिर्वाद, कवियित्री, श्रृंगार", "उज्वल, आशिर्वाद, कवियित्री, श्रृंगार"),
      optText("c", "उज्जवल, आर्शिवाद, कवयत्री, श्रिङ्गार", "उज्जवल, आर्शिवाद, कवयत्री, श्रिङ्गार"),
      optText("d", "उज्वोल, आसिर्बाद, कवइत्री, श्रृङ्गार", "उज्वोल, आसिर्बाद, कवइत्री, श्रृङ्गार"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "'उज्वल' मा दोस्रो ज्, 'आशिर्वाद' मा दीर्घ 'शी', 'कवियित्री' मा 'यि' अशुद्ध छन्।",
        en: "'उज्वल', 'आशिर्वाद', and 'कवियित्री' contain classic spelling errors.",
      },
      c: {
        ne: "'आर्शिवाद' मा रेफ 'व' माथि आउँछ ('शी' होइन 'र्वा'), अनि 'कवयत्री' गलत छ।",
        en: "'आर्शिवाद' misplaces the repha, and 'कवयत्री' omits `यि`.",
      },
      d: {
        ne: "चारवटै शब्दमा स्वर मात्रा र संयुक्ताक्षर अशुद्धि छ।",
        en: "All four spellings violate standard Devanagari norms.",
      },
    },
    explanation: {
      ne: "शुद्ध मानक रूप **उज्ज्वल** (`उत् + ज्वल`), **आशीर्वाद** (`शी` दीर्घ + `र्वा`), **कवयित्री** र **शृङ्गार** (`श + ऋ`) हुन्।",
      en: "Standard forms are **उज्ज्वल**, **आशीर्वाद**, **कवयित्री**, and **शृङ्गार** (`श् + ऋ`, not `श्र् + ऋ`).",
    },
  },
  {
    nodeCode: "nep-15-gau-mathi-euta-kabita",
    title: "Wave 41 SEE Set 3 #16 — नेपाली उखानको मर्म ('आकाशको फल आँखा तरी मर्')",
    difficulty: 4,
    marks: 1,
    tags: ["see", "nepali", "ukhan-tukka"],
    ne: "नेपाली प्रचलित उखान 'आकाशको फल आँखा तरी मर्' ले कुन अवस्थालाई सटीक व्यङ्ग्य गर्छ?",
    en: "What situation does the classic Nepali proverb 'आकाशको फल आँखा तरी मर्' express?",
    options: [
      optText("a", "निरन्तर परिश्रमपछि पक्कै सफलता प्राप्त हुनु", "Guaranteed reward after steady effort"),
      optText(
        "b",
        "पहुँच र क्षमताभन्दा बाहिरको अप्राप्य वस्तुको व्यर्थै लालसा राख्नु",
        "Desiring something completely beyond one's reach or capability",
      ),
      optText("c", "मित्रताको बलले जस्तोसुकै सङ्कट टर्नु", "Overcoming adversity through loyal friendship"),
      optText("d", "सानो गल्ती लुकाउँदा ठुलो नाफा हुनु", "Profiting from concealing minor mistakes"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "परिश्रमको फल जनाउने उखान 'रोपे पो फल्छ / दुःखको फल मीठो' हो।",
        en: "Hard work rewarded is expressed by other proverbs, whereas 'आकाशको फल' signals impossibility.",
      },
      c: {
        ne: "मित्रताको बलसँग यस उखानको सम्बन्ध छैन।",
        en: "It does not refer to friendship.",
      },
      d: {
        ne: "यसले अप्राप्य लालसा र विवशता जनाउँछ, नाफा होइन।",
        en: "It highlights futile longing rather than profit.",
      },
    },
    explanation: {
      ne: "माथि आकाशको फल टपक्क टिप्न नसकी हेरेर मात्र चित्त बुझाउनुपर्दा **अप्राप्य वस्तुको असम्भव चाहना** बुझाउन यो उखान बोलिन्छ।",
      en: "Like staring helplessly at fruit high in the sky, it describes **craving an unattainable object**.",
    },
  },

  // ── SEE Social Studies (17–24: c,d,a,b,d,a,b,c) ─────────────────────────────────────────
  {
    nodeCode: "soc-01-we-and-society",
    title: "Wave 41 SEE Set 3 #17 — Federal Nepal administrative tiers (7-77-753)",
    difficulty: 2,
    marks: 1,
    tags: ["see", "social-studies", "federalism"],
    ne: "नेपालको संविधान (२०७२) अनुसार सङ्घीय संरचनामा प्रदेश, जिल्ला र स्थानीय तह (गाउँपालिका + नगरपालिका) को कुल सङ्ख्या क्रमशः कति–कति छ?",
    en: "Under Nepal's federal constitution, what are the total counts of Provinces, Districts, and Local Levels?",
    options: [
      optText("a", "५ विकास क्षेत्र, ७५ जिल्ला, ३९१५ गाविस", "5 Development Regions, 75 Districts, 3,915 VDCs"),
      optText("b", "७ प्रदेश, ७५ जिल्ला, ७४४ स्थानीय तह", "7 Provinces, 75 Districts, 744 Local Levels"),
      optText("c", "७ प्रदेश, ७७ जिल्ला र ७५३ स्थानीय तह", "7 Provinces, 77 Districts, and 753 Local Levels"),
      optText("d", "९ प्रदेश, ७७ जिल्ला र ७७७ स्थानीय तह", "9 Provinces, 77 Districts, and 777 Local Levels"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "विकास क्षेत्र र गाविस २०७२ अघिको एकात्मक संरचना थियो।",
        en: "Development Regions and VDCs belonged to the pre-2015 unitary system.",
      },
      b: {
        ne: "सुरुमा ७४४ स्थानीय तह र ७५ जिल्ला थिए, पछि नवलपरासी र रुकुम विभाजनसहित ७७ जिल्ला र ७५३ स्थानीय तह कायम गरियो।",
        en: "Districts and local levels were later finalized at 77 and 753 respectively.",
      },
      d: {
        ne: "नेपालमा ७ प्रदेश मात्र छन्, ९ होइनन्।",
        en: "Nepal comprises 7 provinces, not 9.",
      },
    },
    explanation: {
      ne: "वर्तमान सङ्घीय नेपालमा **७ प्रदेश, ७७ जिल्ला र ७५३ स्थानीय तह** (२९३ नगरपालिका + ४६० गाउँपालिका) रहेका छन्।",
      en: "Nepal's federal system consists of **7 Provinces, 77 Districts, and 753 Local Levels**.",
    },
  },
  {
    nodeCode: "soc-02-development",
    title: "Wave 41 SEE Set 3 #18 — Three core dimensions of UNDP Human Development Index (HDI)",
    difficulty: 3,
    marks: 1,
    tags: ["see", "social-studies", "hdi", "development"],
    ne: "संयुक्त राष्ट्रसङ्घीय विकास कार्यक्रम (UNDP) ले 'मानव विकास सूचकाङ्क (HDI)' गणना गर्दा कुन तीन मुख्य आयामहरू मापन गर्छ?",
    en: "Which three core dimensions form the UNDP Human Development Index (HDI)?",
    options: [
      optText(
        "a",
        "सैन्य बजेट, कुल सुन भण्डार र जनसङ्ख्या घनत्व",
        "Military budget, gold reserves, and population density",
      ),
      optText("b", "आयात परिमाण, निर्यात कर र सवारी सङ्ख्या", "Import volume, tariffs, and vehicle count"),
      optText(
        "c",
        "सामाजिक सञ्जाल प्रयोगकर्ता, सडक लम्बाइ र बिजुली महसुल",
        "Social media users, road mileage, and power tariffs",
      ),
      optText(
        "d",
        "दीर्घ तथा स्वस्थ जीवन (आयु), ज्ञान/शिक्षा (विद्यालय वर्ष) र मर्यादित जीवनस्तर (प्रतिव्यक्ति GNI)",
        "Long & healthy life (Life Expectancy), Knowledge (Education), and Decent standard of living (GNI per capita PPP)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "सैन्य खर्च वा जनघनत्व मानव क्षमता मापनका सूचक होइनन्।",
        en: "Defense budgets and population density do not measure human capabilities.",
      },
      b: {
        ne: "व्यापार तथ्याङ्कले स्वास्थ्य वा शिक्षाको स्तर देखाउँदैन।",
        en: "Trade tariffs ignore health and educational attainment.",
      },
      c: {
        ne: "भौतिक पूर्वाधार अप्रत्यक्ष सहायक भए पनि HDI का तीन मानक आयु, शिक्षा र प्रतिव्यक्ति आय हुन्।",
        en: "HDI is strictly parameterized by health, education, and per-capita income.",
      },
    },
    explanation: {
      ne: "**HDI** ले औसत आयु (**स्वास्थ्य**), अपेक्षित तथा औसत विद्यालय वर्ष (**शिक्षा**) र **प्रतिव्यक्ति कुल राष्ट्रिय आय (GNI)** को ज्यामितीय औसत निकाल्छ।",
      en: "**HDI** combines **Life Expectancy at birth**, **Mean/Expected Years of Schooling**, and **GNI per capita (PPP)**.",
    },
  },
  {
    nodeCode: "soc-03-tradition-values",
    title: "Wave 41 SEE Set 3 #19 — UNESCO World Heritage Sites in Nepal",
    difficulty: 3,
    marks: 1,
    tags: ["see", "social-studies", "heritage", "unesco"],
    ne: "नेपालमा हालसम्म UNESCO विश्व सम्पदा सूचीमा सूचीकृत गरिएका सांस्कृतिक र प्राकृतिक सम्पदाहरूको सही विभाजन कुन हो?",
    en: "Which breakdown accurately lists Nepal's Cultural and Natural properties inscribed on the UNESCO World Heritage List?",
    options: [
      optText(
        "a",
        "सांस्कृतिक: काठमाडौँ उपत्यका (७ स्मारक क्षेत्र समूह) र लुम्बिनी; प्राकृतिक: सगरमाथा र चितवन राष्ट्रिय निकुञ्ज",
        "Cultural: Kathmandu Valley & Lumbini; Natural: Sagarmatha & Chitwan National Parks",
      ),
      optText(
        "b",
        "सांस्कृतिक: रारा ताल; प्राकृतिक: पशुपतिनाथ र जानकी मन्दिर",
        "Cultural: Rara Lake; Natural: Pashupatinath and Janaki Mandir",
      ),
      optText(
        "c",
        "प्राकृतिक मात्र ४ वटा — सगरमाथा, अन्नपूर्ण, लाङटाङ र बर्दिया",
        "Only 4 Natural sites — Everest, Annapurna, Langtang, and Bardia",
      ),
      optText("d", "सांस्कृतिक १० वटा र प्राकृतिक ० वटा", "10 Cultural sites and 0 Natural sites"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "पशुपतिनाथ काठमाडौँ उपत्यका सांस्कृतिक सम्पदाभित्र पर्छ; रारा ताल अस्थायी सूचीमा रहे पनि सूचीकृत भइसकेको छैन।",
        en: "Pashupatinath is part of the Cultural Kathmandu Valley property, while Rara Lake is not yet inscribed.",
      },
      c: {
        ne: "प्राकृतिक विश्व सम्पदा सगरमाथा (१९७९) र चितवन (१९८४) गरी २ वटा क्षेत्र छन्।",
        en: "Nepal has two UNESCO Natural World Heritage Sites: Sagarmatha and Chitwan.",
      },
      d: {
        ne: "नेपालमा काठमाडौँ उपत्यका (७ स्मारक क्षेत्र) र लुम्बिनी गरी २ मुख्य सांस्कृतिक र २ प्राकृतिक सम्पदा क्षेत्र सूचीकृत छन्।",
        en: "Nepal holds both Cultural and Natural World Heritage properties.",
      },
    },
    explanation: {
      ne: "नेपालका विश्व सम्पदामा **सांस्कृतिक** (काठमाडौँ उपत्यकाका ७ क्षेत्र + लुम्बिनी) र **प्राकृतिक** (सगरमाथा + चितवन राष्ट्रिय निकुञ्ज) पर्दछन्।",
      en: "Nepal's UNESCO sites comprise **Kathmandu Valley** and **Lumbini** (Cultural) plus **Sagarmatha** and **Chitwan National Parks** (Natural).",
    },
  },
  {
    nodeCode: "soc-04-social-problems",
    title: "Wave 41 SEE Set 3 #20 — Criminalization of Chhaupadi and Dowry in Muluki Criminal Code 2074",
    difficulty: 4,
    marks: 1,
    tags: ["see", "social-studies", "social-problems", "nepal-law"],
    ne: "नेपालको 'मुलुकी अपराध संहिता, २०७४' ले छाउपडी, बोक्सीको आरोप र दाइजो प्रथाजस्ता सामाजिक कुरीतिलाई कुन रूपमा वर्गीकरण गरेको छ?",
    en: "How does Nepal's *Muluki Criminal Code 2074 BS* legally treat social evils such as *Chhaupadi*, witchcraft accusations, and dowry coercion?",
    options: [
      optText("a", "परम्परागत संस्कृति भएकाले कानुनी छुट दिइएको", "Protected as traditional cultural exemptions"),
      optText(
        "b",
        "कैद तथा जरिवानासमेत हुने दण्डनीय फौजदारी अपराध (Punishable Criminal Offenses)",
        "Punishable criminal offenses carrying imprisonment and fines",
      ),
      optText(
        "c",
        "केवल मौखिक चेतावनी मात्र दिइने सामान्य व्यवहार",
        "Minor civic infractions drawing only verbal warnings",
      ),
      optText(
        "d",
        "अदालतमा उजुरी नै नलाग्ने पारिवारिक विषय",
        "Private household matters exempt from judicial review",
      ),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "मानव मर्यादा र संविधानको समानताको हकविपरीत हुने कुरीतिलाई सांस्कृतिक छुट दिइएको छैन।",
        en: "Practices violating human dignity receive no constitutional exemption.",
      },
      c: {
        ne: "अपराध संहिताको दफा १६८(३), १६८(४) र १७४ ले कैद तथा जरिवानाको कडा दण्ड तोकेको छ।",
        en: "The Code mandates jail terms and monetary fines, not mere verbal warnings.",
      },
      d: {
        ne: "यस्ता अमानवीय व्यवहार राज्यवादी फौजदारी मुद्दाका रूपमा प्रहरी र अदालतमा दर्ता हुन्छन्।",
        en: "Affected victims and citizens can prosecute these as state-prosecuted offenses.",
      },
    },
    explanation: {
      ne: "**मुलुकी अपराध संहिता, २०७४** ले छाउपडी (महिनावारी बार्ने बाध्यता), दाइजो लेनदेन र बोक्सी आरोपलाई **फौजदारी कसुर (कैद + जरिवाना)** बनाएको छ।",
      en: "Nepal's *Muluki Criminal Code 2074* criminalizes *Chhaupadi*, dowry coercion, and witchcraft accusations with **jail sentences and fines**.",
    },
  },
  {
    nodeCode: "soc-05-civic-sense",
    title: "Wave 41 SEE Set 3 #21 — Four pillars of Good Governance",
    difficulty: 2,
    marks: 1,
    tags: ["see", "social-studies", "good-governance"],
    ne: "सार्वजनिक प्रशासनमा 'सुशासन (Good Governance)' का आधारभूत स्तम्भहरू कुन समूहले सही दर्शाउँछ?",
    en: "Which set of core pillars defines democratic Good Governance in public administration?",
    options: [
      optText("a", "गोप्यता, एकाधिकार र जनसहभागिता निषेध", "Secrecy, monopoly, and zero citizen participation"),
      optText("b", "नातावाद, कृपावाद र ढिलासुस्ती", "Nepotism, favoritism, and bureaucratic delay"),
      optText("c", "केन्द्रीकृत हुकुमी शासन र कर छली", "Arbitrary decree rule and fiscal opacity"),
      optText(
        "d",
        "पारदर्शिता, जवाफदेहिता, विधिको शासन (Rule of Law) र जनसहभागिता",
        "Transparency, Accountability, Rule of Law, and Inclusive Participation",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "गोप्यता र एकाधिकार सुशासन होइन निरङ्कुश शासनका लक्षण हुन्।",
        en: "Secrecy and monopoly contradict transparent democratic governance.",
      },
      b: {
        ne: "नातावाद र ढिलासुस्ती कुशासन (Bad Governance) र भ्रष्टाचारका रूप हुन्।",
        en: "Nepotism and delay are hallmarks of maladministration.",
      },
      c: {
        ne: "विधिको शासनबिनाको हुकुमी आदेश सुशासन हुन सक्दैन।",
        en: "Arbitrary commands violate the rule of law.",
      },
    },
    explanation: {
      ne: "**पारदर्शिता, जवाफदेहिता, विधिको शासन, सहभागिता, प्रभावकारिता र समता** लोकतान्त्रिक **सुशासन** का स्तम्भ हुन्।",
      en: "**Transparency, Accountability, Rule of Law, and Participation** anchor modern Good Governance.",
    },
  },
  {
    nodeCode: "soc-06-our-earth",
    title: "Wave 41 SEE Set 3 #22 — Altitude-driven climate zones in Nepal",
    difficulty: 3,
    marks: 1,
    tags: ["see", "social-studies", "geography", "climate"],
    ne: "उही अक्षांशमा रहे पनि नेपालको तराई, पहाड र हिमाली भेगमा हावापानी फरक–फरक हुनुको प्रमुख भौगोलिक कारण के हो?",
    en: "Despite spanning a narrow latitude band, why does Nepal's climate vary sharply from Tropical Terai to Arctic/Alpine Himalaya?",
    options: [
      optText(
        "a",
        "समुद्र सतहबाट उचाइमा हुने तीव्र भिन्नता (Altitude variation from ~60 m to 8,848.86 m)",
        "Extreme variation in Altitude (elevation from ~60 m to 8,848.86 m)",
      ),
      optText("b", "नेपाल भूमध्यरेखा (Equator) माथि सीधा परेकोले", "Nepal straddling the geographic Equator"),
      optText("c", "तीनतिर प्रशान्त र आन्ध्र महासागरले घेरिएकोले", "Bordering Atlantic and Pacific ocean currents"),
      optText(
        "d",
        "पृथ्वीको घुम्ने गति नेपालमा मात्र फरक भएकाले",
        "Unique planetary rotation speed over the Himalayas",
      ),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "नेपाल $26^\\circ 22'\\text{ N}$ देखि $30^\\circ 27'\\text{ N}$ उत्तरी उपोष्ण अक्षांशमा अवस्थित छ, भूमध्यरेखामा होइन।",
        en: "Nepal lies around $26^\\circ\\text{–}30^\\circ\\text{ N}$, well north of the Equator.",
      },
      c: {
        ne: "नेपाल भूपरिवेष्टित (Landlocked) देश हो।",
        en: "Nepal is landlocked and lacks direct ocean borders.",
      },
      d: {
        ne: "उचाइ बढ्दा प्रति १,००० मिटरमा करिब $6.5^\\circ\\text{C}$ तापक्रम घट्ने Normal Lapse Rate मुख्य कारक हो।",
        en: "Climate varies primarily with elevation lapse rate, not axial spin changes.",
      },
    },
    explanation: {
      ne: "करिब ६० मि. झापा (केचना) देखि ८,८४८.८६ मि. सगरमाथासम्मको **उचाइगत विविधता (Altitude)** ले नेपालमा ५ प्रकारको हावापानी निर्माण गर्छ।",
      en: "Dramatic **altitudinal relief** from ~60 m Terai plains to 8,848.86 m Mt. Everest produces Nepal's five climate belts.",
    },
  },
  {
    nodeCode: "soc-07-our-past",
    title: "Wave 41 SEE Set 3 #23 — Founding of United Nations (Oct 24, 1945)",
    difficulty: 3,
    marks: 1,
    tags: ["see", "social-studies", "history", "united-nations"],
    ne: "दोस्रो विश्वयुद्धपछि विश्व शान्ति र सुरक्षा कायम गर्न संयुक्त राष्ट्रसङ्घ (UNO) को औपचारिक स्थापना कहिले भएको थियो र नेपाल कहिले सदस्य बन्यो?",
    en: "When was the United Nations formally established after WWII, and in what year was Nepal admitted as a member?",
    options: [
      optText("a", "स्थापना: १९१९ जनवरी १०, नेपाल सदस्यता: १९४८", "Founded Jan 10, 1919; Nepal admitted 1948"),
      optText(
        "b",
        "स्थापना: १९४५ अक्टोबर २४, नेपाल सदस्यता: १९५५ डिसेम्बर १४",
        "Founded Oct 24, 1945; Nepal admitted Dec 14, 1955",
      ),
      optText("c", "स्थापना: १९४७ अगस्ट १५, नेपाल सदस्यता: १९६०", "Founded Aug 15, 1947; Nepal admitted 1960"),
      optText("d", "स्थापना: १९५० जनवरी २६, नेपाल सदस्यता: १९७२", "Founded Jan 26, 1950; Nepal admitted 1972"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "१९१९ मा स्थापना भएको संस्था लीग अफ नेसन्स (League of Nations) थियो, UNO होइन।",
        en: "The post-WWI organization founded in 1919/1920 was the League of Nations.",
      },
      c: {
        ne: "१९४७ अक्टोबर २४ मा UN चार्टर होइन, १९४५ अक्टोबर २४ मा चार्टर लागू भएको हो।",
        en: "The UN Charter entered into force on October 24, 1945, not 1947.",
      },
      d: {
        ne: "नेपाल १४ डिसेम्बर १९५५ (२९ मङ्सिर २०१२) मा UN सदस्य बनेको हो।",
        en: "Nepal joined the UN in December 1955 under the 'package deal'.",
      },
    },
    explanation: {
      ne: "**१९४५ अक्टोबर २४** मा UNO स्थापना भयो (UN Day) र नेपाल **१९५५ डिसेम्बर १४** (मङ्सिर २९, २०१२) मा सदस्य बन्यो।",
      en: "The UN launched on **Oct 24, 1945**, and Nepal became a member on **Dec 14, 1955**.",
    },
  },
  {
    nodeCode: "soc-09-international-relations",
    title: "Wave 41 SEE Set 3 #24 — Nepal Foreign Policy Panchsheel & Non-Alignment",
    difficulty: 4,
    marks: 1,
    tags: ["see", "social-studies", "foreign-policy", "panchsheel"],
    ne: "नेपालको संविधान र परराष्ट्र नीतिको मार्गदर्शक 'पञ्चशील (Panchsheel)' का पाँच सिद्धान्तमध्ये कुन बुँदा सही हो?",
    en: "Which principle is part of the five 'Panchsheel' principles guiding Nepal's Non-Aligned Foreign Policy?",
    options: [
      optText(
        "a",
        "ठूला छिमेकी राष्ट्रको सैनिक गठबन्धनमा अनिवार्य सहभागी हुने",
        "Mandatory military alignment with superpower blocs",
      ),
      optText(
        "b",
        "छिमेकी देशको आन्तरिक निर्वाचन र कानुनमा हस्तक्षेप गर्ने",
        "Active interference in neighbors' domestic legislation",
      ),
      optText(
        "c",
        "सार्वभौमिकता र क्षेत्रीय अखण्डताको पारस्परिक सम्मान, अनाक्रमण, अहस्तक्षेप, समानता र शान्तिपूर्ण सहअस्तित्व",
        "Mutual respect for sovereignty & territorial integrity, non-aggression, non-interference, equality, and peaceful coexistence",
      ),
      optText(
        "d",
        "अन्तर्राष्ट्रिय सन्धिलाई एकतर्फी रूपमा अस्वीकार गर्ने",
        "Unilateral rejection of UN charters and treaties",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "नेपाल असंलग्न आन्दोलन (NAM) को संस्थापक सदस्य हो र कुनै सैनिक गुटमा लाग्दैन।",
        en: "Nepal upholds Non-Alignment (NAM) outside military blocs.",
      },
      b: {
        ne: "अहस्तक्षेप (Non-interference) पञ्चशीलको तेस्रो मूल सिद्धान्त हो।",
        en: "Panchsheel strictly affirms mutual non-interference.",
      },
      d: {
        ne: "नेपाल संयुक्त राष्ट्रसङ्घको बडापत्र र अन्तर्राष्ट्रिय कानुनप्रति प्रतिबद्ध छ।",
        en: "Nepal's Constitution affirms commitment to the UN Charter and international law.",
      },
    },
    explanation: {
      ne: "संयुक्त राष्ट्रसङ्घको बडापत्र, असंलग्नता र **पञ्चशील** (सार्वभौमिकता सम्मान, अनाक्रमण, अहस्तक्षेप, समान लाभ र शान्तिपूर्ण सहअस्तित्व) नेपालको परराष्ट्र नीतिका आधार हुन्।",
      en: "Nepal anchors its diplomacy on the UN Charter, Non-Alignment, and the five **Panchsheel** principles of peaceful coexistence.",
    },
  },
];

/**
 * Wave 41 NEB Class 11 Science, Bio, CS, Account & Economics Set 3 Bank (24 bilingual MCQs).
 * Distribution: 4 Physics, 4 Chemistry, 4 Maths, 4 Biology, 4 CS, 4 Account/Econ
 * | 6 Easy, 10 Medium, 8 Hard | exact 6a / 6b / 6c / 6d.
 */
export const WAVE41_NEB11_SET3_QUESTIONS: BankQuestionSpec[] = [
  // ── Class 11 Physics (1–4: a,b,c,d) ─────────────────────────────────────────────────────
  {
    nodeCode: "c11-phy-units-vectors",
    title: "Wave 41 NEB 11 Set 3 #1 — Dimensional equivalence of Impulse and Momentum",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "physics", "dimensions"],
    ne: "निम्न भौतिक राशिहरूमध्ये कुन जोडीको विमीय सूत्र (Dimensional Formula) समान $[M^1 L^1 T^{-1}]$ हुन्छ?",
    en: "Which pair of physical quantities shares the identical dimensional formula $[M^1 L^1 T^{-1}]$?",
    options: [
      optText("a", "आवेग (Impulse) र रैखिक संवेग (Linear Momentum)", "Impulse and Linear Momentum"),
      optText("b", "बल (Force) र कार्य (Work)", "Force and Work"),
      optText("c", "शक्ति (Power) र ऊर्जा (Energy)", "Power and Energy"),
      optText("d", "चाप (Pressure) र बल (Force)", "Pressure and Force"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "बल $[MLT^{-2}]$ र कार्य $[ML^2T^{-2}]$ को विमा फरक हुन्छ।",
        en: "Force is $[MLT^{-2}]$ whereas Work is $[ML^2T^{-2}]$.",
      },
      c: {
        ne: "शक्ति $[ML^2T^{-3}]$ कार्य प्रति समय हो, ऊर्जा $[ML^2T^{-2}]$ सँग मिल्दैन।",
        en: "Power is $[ML^2T^{-3}]$, differing by $T^{-1}$ from Energy.",
      },
      d: {
        ne: "चाप $[ML^{-1}T^{-2}]$ र बल $[MLT^{-2}]$ फरक विमाका हुन्।",
        en: "Pressure $[ML^{-1}T^{-2}]$ differs from Force $[MLT^{-2}]$.",
      },
    },
    explanation: {
      ne: "$\\text{Impulse} = F \\cdot \\Delta t = [MLT^{-2}][T] = \\mathbf{[M^1 L^1 T^{-1}]}$, जुन रैखिक संवेग ($mv$) सँग ठ्याक्कै मिल्छ।",
      en: "$\\text{Impulse} = F\\Delta t = \\mathbf{[M^1 L^1 T^{-1}]} = \\text{Linear Momentum}$ ($mv$).",
    },
  },
  {
    nodeCode: "c11-phy-kinematics",
    title: "Wave 41 NEB 11 Set 3 #2 — Projectile launch angle for maximum horizontal range",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "physics", "kinematics", "projectile"],
    ne: "समतल सतहबाट $u = 20\\text{ m/s}$ वेगमा फ्याँकिएको प्रक्षेप्य (Projectile) ले अधिकतम क्षैतिज दूरी (Maximum Range) तय गर्न कति कोणमा प्रक्षेपण गर्नुपर्छ र सो अधिकतम दूरी कति हुन्छ? ($g = 10\\text{ m/s}^2$)",
    en: "At what launch angle does a projectile thrown at $u = 20\\text{ m/s}$ achieve maximum horizontal range over flat ground, and what is $R_{\\max}$? ($g = 10\\text{ m/s}^2$)",
    options: [
      optText("a", "$30^\\circ$, $20\\text{ m}$", "$30^\\circ$, $20\\text{ m}$"),
      optText("b", "$45^\\circ$, $40\\text{ m}$", "$45^\\circ$, $40\\text{ m}$"),
      optText("c", "$60^\\circ$, $40\\text{ m}$", "$60^\\circ$, $40\\text{ m}$"),
      optText("d", "$90^\\circ$, $20\\text{ m}$", "$90^\\circ$, $20\\text{ m}$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$30^\\circ$ मा $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2} < 1$ हुने हुँदा अधिकतम रेन्ज हुँदैन।",
        en: "At $30^\\circ$, $\\sin(2\\theta) = \\sqrt{3}/2 < 1$.",
      },
      c: {
        ne: "$60^\\circ$ मा रेन्ज $40\\sin 120^\\circ = 20\\sqrt{3}\\text{ m} \\approx 34.6\\text{ m}$ मात्र हुन्छ।",
        en: "At $60^\\circ$, range is $20\\sqrt{3}\\text{ m} < 40\\text{ m}$.",
      },
      d: {
        ne: "$90^\\circ$ मा प्रक्षेप्य सिधै माथि गएर फर्कन्छ, क्षैतिज रेन्ज $0$ हुन्छ।",
        en: "Vertical launch at $90^\\circ$ yields $0$ horizontal range.",
      },
    },
    explanation: {
      ne: "$R = \\frac{u^2 \\sin 2\\theta}{g}$ अधिकतम तब हुन्छ जब $\\sin 2\\theta = 1 \\implies \\theta = \\mathbf{45^\\circ}$, र $R_{\\max} = \\frac{20^2}{10} = \\mathbf{40\\text{ m}}$।",
      en: "Horizontal range $R = \\frac{u^2\\sin 2\\theta}{g}$ peaks at $\\theta = \\mathbf{45^\\circ}$ where $R_{\\max} = u^2/g = \\mathbf{40\\text{ m}}$.",
    },
  },
  {
    nodeCode: "c11-phy-work-energy",
    title: "Wave 41 NEB 11 Set 3 #3 — Mechanical energy conservation speed after free fall",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "physics", "work-energy"],
    ne: "$2\\text{ kg}$ को ढुङ्गा $20\\text{ m}$ उचाइबाट विश्राम अवस्थाबाट खस्दा भुइँबाट $5\\text{ m}$ माथि पुग्दा यसको गति (Speed) कति हुन्छ? ($g = 10\\text{ m/s}^2$, वायु घर्षण नगण्य)",
    en: "A $2\\text{ kg}$ stone drops from rest at height $20\\text{ m}$. Neglecting air drag ($g = 10\\text{ m/s}^2$), find its speed at height $5\\text{ m}$ above ground.",
    options: [
      optText("a", "$10\\text{ m/s}$", "$10\\text{ m/s}$"),
      optText("b", "$15\\text{ m/s}$", "$15\\text{ m/s}$"),
      optText("c", "$10\\sqrt{3}\\text{ m/s}$", "$10\\sqrt{3}\\text{ m/s}$"),
      optText("d", "$20\\text{ m/s}$", "$20\\text{ m/s}$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$10\\text{ m/s}$ केवल $5\\text{ m}$ खस्दा मात्र प्राप्त हुन्छ; यहाँ $20 - 5 = 15\\text{ m}$ तल खसेको छ।",
        en: "The stone fell $20 - 5 = 15\\text{ m}$, not $5\\text{ m}$.",
      },
      b: {
        ne: "$v = \\sqrt{2gh} = \\sqrt{300} = 10\\sqrt{3}\\text{ m/s}$ हो, १५ होइन।",
        en: "$v = \\sqrt{2(10)(15)} = \\sqrt{300} = 10\\sqrt{3}$, not $15$.",
      },
      d: {
        ne: "$20\\text{ m/s}$ त पूरै $20\\text{ m}$ खसेर भुइँमा ठोक्किने क्षणको वेग हो।",
        en: "$20\\text{ m/s}$ is the impact speed at $h = 0\\text{ m}$.",
      },
    },
    explanation: {
      ne: "यान्त्रिक ऊर्जा संरक्षण अनुसार $\\frac{1}{2}mv^2 = mg(h_1 - h_2) \\implies v = \\sqrt{2 \\times 10 \\times (20-5)} = \\sqrt{300} = \\mathbf{10\\sqrt{3}\\text{ m/s}}$।",
      en: "By energy conservation, $v = \\sqrt{2g(20 - 5)} = \\sqrt{300} = \\mathbf{10\\sqrt{3}\\text{ m/s}}$.",
    },
  },
  {
    nodeCode: "c11-phy-heat-optics",
    title: "Wave 41 NEB 11 Set 3 #4 — Apparent depth of submerged coin in water",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "physics", "optics", "refraction"],
    ne: "$12\\text{ cm}$ गहिरो पानीले भरिएको ट्याङ्की ($\\mu = 4/3$) को पिँधमा रहेको सिक्का सिधै माथिबाट हेर्दा कति गहिराइमा (Apparent Depth) देखिन्छ?",
    en: "A coin lies at the bottom of a tank filled to $12\\text{ cm}$ depth with water ($\\mu = 4/3$). Viewed normally from above, what is its apparent depth?",
    options: [
      optText("a", "$16\\text{ cm}$", "$16\\text{ cm}$"),
      optText("b", "$8\\text{ cm}$", "$8\\text{ cm}$"),
      optText("c", "$10\\text{ cm}$", "$10\\text{ cm}$"),
      optText("d", "$9\\text{ cm}$", "$9\\text{ cm}$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$12 \\times 4/3 = 16\\text{ cm}$ गर्दा झन् गहिरो देखिन्छ, जबकि अपवर्तनले सिक्का माथि उठेको देखिन्छ।",
        en: "Dividing wrong way gives $16\\text{ cm} > 12\\text{ cm}$; refraction shifts apparent depth shallower.",
      },
      b: {
        ne: "$12 / 1.5 = 8\\text{ cm}$ काँच ($\\mu = 1.5$) को लागि हो, पानी ($4/3$) को होइन।",
        en: "$8\\text{ cm}$ assumes glass ($\\mu = 1.5$), not water ($\\mu = 4/3$).",
      },
      c: {
        ne: "$12 / (4/3) = 9\\text{ cm}$ हुन्छ, $10\\text{ cm}$ होइन।",
        en: "$12 / (4/3) = 9\\text{ cm}$, not $10\\text{ cm}$.",
      },
    },
    explanation: {
      ne: "$\\mu = \\frac{\\text{Real Depth}}{\\text{Apparent Depth}} \\implies \\text{Apparent Depth} = \\frac{12}{4/3} = \\mathbf{9\\text{ cm}}$।",
      en: "$\\text{Apparent Depth} = \\frac{d_{\\text{real}}}{\\mu} = \\frac{12}{4/3} = \\mathbf{9\\text{ cm}}$.",
    },
  },

  // ── Class 11 Chemistry (5–8: b,c,d,a) ───────────────────────────────────────────────────
  {
    nodeCode: "c11-che-stoichiometry",
    title: "Wave 41 NEB 11 Set 3 #5 — Limiting reagent water yield calculation",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "chemistry", "stoichiometry", "limiting-reagent"],
    ne: "$2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$ प्रतिक्रियामा $4\\text{ g}$ $\\text{H}_2$ र $64\\text{ g}$ $\\text{O}_2$ मिसाउँदा कति ग्राम पानी ($\\text{H}_2\\text{O}$) बन्छ? ($\\text{H}=1, \\text{O}=16$)",
    en: "In $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, mixing $4\\text{ g}$ of $\\text{H}_2$ with $64\\text{ g}$ of $\\text{O}_2$ yields how many grams of $\\text{H}_2\\text{O}$?",
    options: [
      optText("a", "$68\\text{ g}$", "$68\\text{ g}$"),
      optText("b", "$36\\text{ g}$", "$36\\text{ g}$"),
      optText("c", "$72\\text{ g}$", "$72\\text{ g}$"),
      optText("d", "$18\\text{ g}$", "$18\\text{ g}$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "सरासर $4 + 64 = 68\\text{ g}$ प्रतिक्रिया हुँदैन; $\\text{H}_2$ सकिएपछि ३२ g $\\text{O}_2$ बाँकी नै रहन्छ।",
        en: "Reactants don't both finish completely; $\\text{H}_2$ runs out first, leaving $32\\text{ g}$ excess $\\text{O}_2$.",
      },
      c: {
        ne: "$72\\text{ g}$ ($4\\text{ mol}$ पानी) बन्न $2\\text{ mol O}_2$ सँग $4\\text{ mol}$ ($8\\text{ g}$) $\\text{H}_2$ चाहिन्थ्यो।",
        en: "Producing $72\\text{ g H}_2\\text{O}$ requires $8\\text{ g H}_2$.",
      },
      d: {
        ne: "$18\\text{ g}$ त १ मोल मात्र हो, यहाँ $2\\text{ mol H}_2$ ले $2\\text{ mol}$ ($36\\text{ g}$) पानी बनाउँछ।",
        en: "$2\\text{ mol H}_2$ yields $2\\text{ mol H}_2\\text{O} = 36\\text{ g}$, not $18\\text{ g}$.",
      },
    },
    explanation: {
      ne: "$\\text{H}_2 = 2\\text{ mol}$ र $\\text{O}_2 = 2\\text{ mol}$ मध्ये २:१ अनुपातमा **$\\text{H}_2$ Limiting Reagent** बन्छ, जसले $2\\text{ mol H}_2\\text{O} = 2 \\times 18 = \\mathbf{36\\text{ g}}$ दिन्छ।",
      en: "Between $2\\text{ mol H}_2$ and $2\\text{ mol O}_2$, **$\\text{H}_2$ is limiting** (consumes $1\\text{ mol O}_2$), forming $2\\text{ mol H}_2\\text{O} = \\mathbf{36\\text{ g}}$.",
    },
  },
  {
    nodeCode: "c11-che-atomic-bonding",
    title: "Wave 41 NEB 11 Set 3 #6 — Quantum numbers n=3, l=2 orbital identity and capacity",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "chemistry", "atomic-structure", "quantum-numbers"],
    ne: "प्रमुख क्वान्टम सङ्ख्या $n = 3$ र अजीमुथल क्वान्टम सङ्ख्या $l = 2$ ले कुन सब–सेल जनाउँछ र यसमा अधिकतम कति इलेक्ट्रोन अटाउँछन्?",
    en: "Which subshell corresponds to quantum numbers $n = 3$ and $l = 2$, and what is its maximum electron capacity?",
    options: [
      optText("a", "$3s$ सब–सेल, अधिकतम २ इलेक्ट्रोन", "$3s$ subshell, max 2 electrons"),
      optText("b", "$3p$ सब–सेल, अधिकतम ६ इलेक्ट्रोन", "$3p$ subshell, max 6 electrons"),
      optText("c", "$3d$ सब–सेल, अधिकतम १० इलेक्ट्रोन", "$3d$ subshell, max 10 electrons"),
      optText("d", "$3f$ सब–सेल, अधिकतम १४ इलेक्ट्रोन", "$3f$ subshell, max 14 electrons"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$s$ सब–सेलका लागि $l = 0$ हुन्छ, $l = 2$ होइन।",
        en: "$s$ subshells have $l = 0$.",
      },
      b: {
        ne: "$p$ सब–सेलका लागि $l = 1$ हुन्छ।",
        en: "$p$ subshells correspond to $l = 1$.",
      },
      d: {
        ne: "$l = 3$ ($f$ सब–सेल) $n = 3$ मा सम्भव नै हुँदैन किनकि $l \\le n - 1$।",
        en: "$f$ requires $l = 3$, which cannot exist for $n = 3$.",
      },
    },
    explanation: {
      ne: "$l = 2$ ले $d$ अर्बिटल जनाउँछ ($m = -2,-1,0,+1,+2$, ५ अर्बिटल); अतः **$3d$ सब–सेल** मा अधिकतम $2(2l+1) = \\mathbf{10}$ इलेक्ट्रोन अटाउँछन्।",
      en: "$l = 2$ denotes $d$ (5 orbitals), so $n=3, l=2$ is **$3d$** holding $2(5) = \\mathbf{10}$ electrons.",
    },
  },
  {
    nodeCode: "c11-che-periodic-redox",
    title: "Wave 41 NEB 11 Set 3 #7 — Chromium oxidation state in K2Cr2O7",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "chemistry", "redox", "oxidation-number"],
    ne: "पोटासियम डाइक्रोमेट ($\\text{K}_2\\text{Cr}_2\\text{O}_7$) मा क्रोमियम ($\\text{Cr}$) को अक्सिडेसन अङ्क (Oxidation State) कति हुन्छ?",
    en: "What is the oxidation state of Chromium ($\\text{Cr}$) in Potassium Dichromate ($\\text{K}_2\\text{Cr}_2\\text{O}_7$)?",
    options: [
      optText("a", "$+3$", "$+3$"),
      optText("b", "$+4$", "$+4$"),
      optText("c", "$+7$", "$+7$"),
      optText("d", "$+6$", "$+6$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$+3$ अवकरण भएपछि बन्ने $\\text{Cr}^{3+}$ को अवस्था हो।",
        en: "$+3$ is the reduced chromic ion state after redox reaction.",
      },
      b: {
        ne: "$2(+1) + 2x + 7(-2) = 0$ बाट $+4$ आउँदैन।",
        en: "Balancing $2 + 2x - 14 = 0$ does not yield $+4$.",
      },
      c: {
        ne: "$+7$ पोटासियम परम्याङ्गनेट ($\\text{KMnO}_4$) मा $\\text{Mn}$ को अक्सिडेसन अङ्क हो।",
        en: "$+7$ is Manganese's oxidation state in $\\text{KMnO}_4$.",
      },
    },
    explanation: {
      ne: "$2(+1) + 2x + 7(-2) = 0 \\implies 2x = 12 \\implies x = \\mathbf{+6}$।",
      en: "From $2(+1) + 2x + 7(-2) = 0$, $2x = 12 \\implies x = \\mathbf{+6}$.",
    },
  },
  {
    nodeCode: "c11-che-organic",
    title: "Wave 41 NEB 11 Set 3 #8 — IUPAC nomenclature of CH3-CH=CH-CH3",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "chemistry", "organic", "iupac"],
    ne: "हाइड्रोकार्बन $\\text{CH}_3\\text{-CH=CH-CH}_3$ को शुद्ध IUPAC नाम के हो र यसले कुन समरचनात्मक समावयवता (Isomerism) देखाउँछ?",
    en: "What is the IUPAC name of $\\text{CH}_3\\text{-CH=CH-CH}_3$, and what stereoisomerism does it exhibit?",
    options: [
      optText(
        "a",
        "But-2-ene; ज्यामितीय समावयवता (*cis* / *trans*)",
        "But-2-ene; Geometrical (*cis* / *trans*) isomerism",
      ),
      optText("b", "But-1-ene; केवल प्रकाशिक समावयवता", "But-1-ene; Optical isomerism only"),
      optText("c", "Butane; शृङ्खला समावयवता मात्र", "Butane; Chain isomerism only"),
      optText("d", "2-Methylpropene; स्थान समावयवता", "2-Methylpropene; Positional isomerism only"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "दोहोरो बन्ध (Double bond) दोस्रो र तेस्रो कार्बन बीचमा भएकोले But-2-ene हुन्छ र यसमा काइरल कार्बन छैन।",
        en: "The double bond sits at C2–C3 (`But-2-ene`) and it lacks any chiral center.",
      },
      c: {
        ne: "दोहोरो बन्ध भएको एल्किन (`-ene`) हो, संतृप्त एल्केन (`Butane`) होइन।",
        en: "The carbon chain contains a C=C double bond (`-ene`), not all single bonds.",
      },
      d: {
        ne: "यो सीधा ४–कार्बनको अशाखित शृङ्खला हो, साखित होइन।",
        en: "It is an unbranched 4-carbon chain, not a methylpropene branch.",
      },
    },
    explanation: {
      ne: "C2–C3 मा दोहोरो बन्ध र प्रत्येक $\\text{sp}^2$ कार्बनमा दुई फरक समूह ($\\text{H}$ र $\\text{CH}_3$) हुँदा **But-2-ene** ले ***cis/trans* ज्यामितीय समावयवता** देखाउँछ।",
      en: "With C=C at C2 and distinct groups ($\\text{H}, \\text{CH}_3$) on each alkene carbon, **But-2-ene** shows ***cis*/*trans* geometrical isomerism**.",
    },
  },

  // ── Class 11 Mathematics (9–12: c,d,a,b) ────────────────────────────────────────────────
  {
    nodeCode: "c11-mat-algebra",
    title: "Wave 41 NEB 11 Set 3 #9 — Complex number modulus calculation",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "maths", "complex-numbers"],
    ne: "जटिल सङ्ख्या $z = 3 - 4i$ को मापाङ्क (Modulus $|z|$) र अनुबद्ध (Conjugate $\\bar{z}$) के–के हुन्छन्?",
    en: "For the complex number $z = 3 - 4i$, find its modulus $|z|$ and conjugate $\\bar{z}$.",
    options: [
      optText("a", "$|z| = 7,\\ \\bar{z} = 3 + 4i$", "$|z| = 7,\\ \\bar{z} = 3 + 4i$"),
      optText("b", "$|z| = 5,\\ \\bar{z} = -3 + 4i$", "$|z| = 5,\\ \\bar{z} = -3 + 4i$"),
      optText("c", "$|z| = 5,\\ \\bar{z} = 3 + 4i$", "$|z| = 5,\\ \\bar{z} = 3 + 4i$"),
      optText("d", "$|z| = 25,\\ \\bar{z} = 3 - 4i$", "$|z| = 25,\\ \\bar{z} = 3 - 4i$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$|z| = \\sqrt{3^2 + (-4)^2} = \\sqrt{25} = 5$ हुन्छ, ३ र ४ सिधै जोडिँदैन।",
        en: "Modulus follows Euclidean norm $\\sqrt{3^2 + 4^2} = 5$, not $3 + 4 = 7$.",
      },
      b: {
        ne: "कन्जुगेट $\\bar{z}$ लिँदा काल्पनिक भाग ($i$) को मात्र चिह्न बदलिन्छ, वास्तविक भाग ३ को होइन।",
        en: "Complex conjugation flips only the imaginary part ($-4i \\to +4i$), preserving $+3$.",
      },
      d: {
        ne: "$25$ त $|z|^2$ हो, वर्गमूल $|z| = 5$ लिनुपर्छ।",
        en: "$25$ is $|z|^2$; taking the square root gives $|z| = 5$.",
      },
    },
    explanation: {
      ne: "$|z| = \\sqrt{3^2 + (-4)^2} = \\mathbf{5}$ र काल्पनिक चिह्न उल्ट्याउँदा $\\bar{z} = \\mathbf{3 + 4i}$ हुन्छ।",
      en: "$|z| = \\sqrt{9 + 16} = \\mathbf{5}$ and $\\bar{z} = \\mathbf{3 + 4i}$.",
    },
  },
  {
    nodeCode: "c11-mat-trig-geo",
    title: "Wave 41 NEB 11 Set 3 #10 — Trigonometric solutions of sin x = 1/2 in [0, 2pi)",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "maths", "trigonometry"],
    ne: "अन्तराल $[0, 2\\pi)$ भित्र समीकरण $\\sin x = \\frac{1}{2}$ का सम्पूर्ण हल (Principal Solutions) कुन–कुन हुन्?",
    en: "Find all solutions to $\\sin x = \\frac{1}{2}$ within the interval $[0, 2\\pi)$.",
    options: [
      optText("a", "$\\frac{\\pi}{3},\\ \\frac{2\\pi}{3}$", "$\\frac{\\pi}{3},\\ \\frac{2\\pi}{3}$"),
      optText("b", "$\\frac{\\pi}{6},\\ \\frac{7\\pi}{6}$", "$\\frac{\\pi}{6},\\ \\frac{7\\pi}{6}$"),
      optText("c", "$\\frac{\\pi}{6},\\ \\frac{11\\pi}{6}$", "$\\frac{\\pi}{6},\\ \\frac{11\\pi}{6}$"),
      optText("d", "$\\frac{\\pi}{6},\\ \\frac{5\\pi}{6}$", "$\\frac{\\pi}{6},\\ \\frac{5\\pi}{6}$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$\\sin(\\pi/3) = \\frac{\\sqrt{3}}{2}$ हुन्छ, $\\frac{1}{2}$ होइन।",
        en: "$\\sin(\\pi/3) = \\sqrt{3}/2 \\neq 1/2$.",
      },
      b: {
        ne: "तेस्रो चतुर्थांशको कोण $7\\pi/6$ मा साइन ऋणात्मक ($-1/2$) हुन्छ।",
        en: "In Quadrant III, $\\sin(7\\pi/6) = -1/2$.",
      },
      c: {
        ne: "चौथो चतुर्थांशको $11\\pi/6$ मा साइन ऋणात्मक ($-1/2$) हुन्छ।",
        en: "In Quadrant IV, $\\sin(11\\pi/6) = -1/2$.",
      },
    },
    explanation: {
      ne: "$\\sin x > 0$ पहिलो ($\\frac{\\pi}{6}$) र दोस्रो ($\\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$) चतुर्थांशमा धनात्मक हुन्छ।",
      en: "Sine is $+1/2$ in Quadrants I and II: $x = \\mathbf{\\frac{\\pi}{6}}$ and $\\pi - \\frac{\\pi}{6} = \\mathbf{\\frac{5\\pi}{6}}$.",
    },
  },
  {
    nodeCode: "c11-mat-vectors-stats",
    title: "Wave 41 NEB 11 Set 3 #11 — Centroid coordinates of a triangle",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "maths", "coordinate-geometry", "centroid"],
    ne: "शीर्षविन्दुहरू $A(1, 2)$, $B(4, 5)$ र $C(7, 8)$ भएको त्रिभुज $ABC$ को केन्द्रक (Centroid $G$) को निर्देशाङ्क के हुन्छ?",
    en: "Find the coordinates of the centroid $G$ of triangle $ABC$ with vertices $A(1, 2)$, $B(4, 5)$, and $C(7, 8)$.",
    options: [
      optText("a", "$(4, 5)$", "$(4, 5)$"),
      optText("b", "$(6, 7.5)$", "$(6, 7.5)$"),
      optText("c", "$(3, 4)$", "$(3, 4)$"),
      optText("d", "$(12, 15)$", "$(12, 15)$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "तीनवटै शीर्षको औसत लिन ३ ले भाग गरिन्छ, २ ले होइन।",
        en: "The centroid divides the coordinate sum by $3$, not $2$.",
      },
      c: {
        ne: "$(1+4+7)/3 = 4$ र $(2+5+8)/3 = 5$ हुन्छ, $(3, 4)$ होइन।",
        en: "Averages are $(12/3, 15/3) = (4, 5)$, not $(3, 4)$.",
      },
      d: {
        ne: "$(12, 15)$ त निर्देशाङ्कहरूको कुल योगफल मात्र हो।",
        en: "$(12, 15)$ omits dividing by $3$.",
      },
    },
    explanation: {
      ne: "$G = \\left(\\frac{1+4+7}{3}, \\frac{2+5+8}{3}\\right) = \\left(\\frac{12}{3}, \\frac{15}{3}\\right) = \\mathbf{(4, 5)}$।",
      en: "Centroid $G = \\left(\\frac{1+4+7}{3}, \\frac{2+5+8}{3}\\right) = \\mathbf{(4, 5)}$.",
    },
  },
  {
    nodeCode: "c11-mat-calculus",
    title: "Wave 41 NEB 11 Set 3 #12 — Polynomial derivative slope at x=2",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "maths", "calculus", "derivative"],
    ne: "फलन $f(x) = x^3 - 5x + 2$ को $x = 2$ बिन्दुमा अवकलज (Derivative $f'(2)$) अर्थात् स्पर्शरेखाको ढाल कति हुन्छ?",
    en: "Find the derivative $f'(2)$ (tangent slope at $x = 2$) for $f(x) = x^3 - 5x + 2$.",
    options: [
      optText("a", "$0$", "$0$"),
      optText("b", "$7$", "$7$"),
      optText("c", "$12$", "$12$"),
      optText("d", "$9$", "$9$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$f(2) = 8 - 10 + 2 = 0$ फलनको मान हो, अवकलज $f'(2)$ होइन।",
        en: "$0$ is $f(2)$ itself, not its derivative $f'(2)$.",
      },
      c: {
        ne: "$12$ ले $-5x$ को अवकलज $-5$ घटाउन छुटाउँछ।",
        en: "$12$ forgets to subtract the derivative of $5x$ ($-5$).",
      },
      d: {
        ne: "$3(2)^2 - 5 = 12 - 5 = 7$ हुन्छ, अचर $2$ को अवकलज $0$ हुने भएकाले $+2$ जोडिँदैन।",
        en: "The constant $+2$ differentiates to $0$, giving $12 - 5 = 7$, not $9$.",
      },
    },
    explanation: {
      ne: "$f'(x) = 3x^2 - 5 \\implies f'(2) = 3(2)^2 - 5 = 12 - 5 = \\mathbf{7}$।",
      en: "Differentiating gives $f'(x) = 3x^2 - 5$, so $f'(2) = 12 - 5 = \\mathbf{7}$.",
    },
  },

  // ── Class 11 Biology (13–16: d,a,b,c) ────────────────────────────────────────────────────
  {
    nodeCode: "c11-bio-botany",
    title: "Wave 41 NEB 11 Set 3 #13 — ICBN Binomial Nomenclature formatting rules",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "biology", "botany", "taxonomy"],
    ne: "कारोलस लिनियस र ICBN को द्विपद नामकरण (Binomial Nomenclature) नियम अनुसार गुराँस वा आँपको कुन वैज्ञानिक नाम लेखाइ पूर्ण शुद्ध छ?",
    en: "Following ICBN rules for Binomial Nomenclature, which formatting of mango's scientific name is strictly valid?",
    options: [
      optText(
        "a",
        "`mangifera Indica` (छपाईमा सीधा र सानो `m`)",
        "`mangifera Indica` (upright, lowercase `m`)",
      ),
      optText("b", "`MANGIFERA INDICA` (सबै ठूला अक्षर)", "`MANGIFERA INDICA` (all caps)"),
      optText("c", "`Indica mangifera` (प्रजाति पहिले, वंश पछि)", "`Indica mangifera` (species before genus)"),
      optText(
        "d",
        "*`Mangifera indica`* (वंशको पहिलो अक्षर ठुलो, प्रजाति सानो, छपाईमा छड्के/इटालिक)",
        "*`Mangifera indica`* (Genus capitalized, species lowercase, italicized)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "वंश (Genus) को पहिलो अक्षर ठुलो (`M`) र प्रजाति (species) को सानो (`i`) हुनुपर्छ, उल्टो होइन।",
        en: "Genus must start uppercase and specific epithet lowercase, never reversed.",
      },
      b: {
        ne: "वैज्ञानिक नाम सबै क्यापिटल अक्षर र बिनाइटालिक लेखिँदैन।",
        en: "Scientific names are never printed in non-italicized ALL CAPS.",
      },
      c: {
        ne: "पहिलो शब्द सधैं Genus (`Mangifera`) र दोस्रो शब्द species (`indica`) हुन्छ।",
        en: "The genus epithet always precedes the specific epithet.",
      },
    },
    explanation: {
      ne: "द्विपद नामकरणमा **प्रथम शब्द Genus (प्रथम अक्षर Capital)**, **दोस्रो species (सबै lowercase)** र छपाईमा **Italics** (हातले लेख्दा छुट्टाछुट्टै Underline) गरिन्छ।",
      en: "Binomial names always format **`Genus species`** italicized (or separately underlined when handwritten).",
    },
  },
  {
    nodeCode: "c11-bio-botany",
    title: "Wave 41 NEB 11 Set 3 #14 — Plasmolysis of plant cell in hypertonic solution",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "biology", "botany", "osmosis"],
    ne: "वनस्पति कोष (Plant Cell) लाई गाढा चिनी वा नुनको घोल (Hypertonic Solution) मा राख्दा कोषिकाद्रव्य (Protoplast) कोषभित्तिबाट खुम्चिएर छुट्टिने प्रक्रियालाई के भनिन्छ?",
    en: "When a turgid plant cell is placed in a hypertonic salt/sugar solution, what is the shrinkage of its protoplast away from the cell wall called?",
    options: [
      optText(
        "a",
        "प्लाज्मोलाइसिस (Plasmolysis — बाह्य परासरण Exosmosis का कारण)",
        "Plasmolysis (due to Exosmosis)",
      ),
      optText("b", "इम्बाइबिसन (Imbibition)", "Imbibition"),
      optText("c", "गटेसन (Guttation)", "Guttation"),
      optText("d", "डिप्लाज्मोलाइसिस (Deplasmolysis)", "Deplasmolysis"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "इम्बाइबिसन कोलोइडल सुख्खा पदार्थ (जस्तै बीउ/काठ) ले पानी सोस्ने सतही प्रक्रिया हो।",
        en: "Imbibition is adsorption of water by dry hydrophilic colloids, such as seeds.",
      },
      c: {
        ne: "गटेसन पातको किनारा (Hydathodes) बाट बिहान तरल पानीका थोपा निस्कने प्रक्रिया हो।",
        en: "Guttation is exudation of liquid xylem sap droplets from leaf margins.",
      },
      d: {
        ne: "खुम्चिएको कोषलाई शुद्ध पानी (Hypotonic) मा राख्दा पुनः फुल्ने प्रक्रिया Deplasmolysis हो।",
        en: "Deplasmolysis is the recovery of a plasmolyzed cell in hypotonic water.",
      },
    },
    explanation: {
      ne: "हाइपरटोनिक घोलमा भ्याकुओलबाट पानी बाहिर (**Exosmosis**) निस्कनाले प्रोटोप्लास्ट कोषभित्तिबाट छुट्टिने प्रक्रिया **Plasmolysis** हो।",
      en: "**Exosmosis** into a hypertonic medium draws water out of the vacuole, causing **Plasmolysis**.",
    },
  },
  {
    nodeCode: "c11-bio-zoology",
    title: "Wave 41 NEB 11 Set 3 #15 — Monera prokaryotic placement in Whittaker's Five Kingdoms",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "biology", "zoology", "taxonomy"],
    ne: "आर.एच. ह्विटेकर (R.H. Whittaker, 1969) को पाँच–जगत् (Five-Kingdom) वर्गीकरणमा सबै प्रोक्यारियोटिक जीवहरू (जस्तै ब्याक्टेरिया र सायनोब्याक्टेरिया) कुन जगत्मा पर्दछन्?",
    en: "In R.H. Whittaker's Five-Kingdom Classification, which kingdom contains exclusively prokaryotic organisms (bacteria and cyanobacteria)?",
    options: [
      optText("a", "प्रोटिस्टा (Protista)", "Kingdom Protista"),
      optText("b", "मोनेरा (Monera)", "Kingdom Monera"),
      optText("c", "फञ्जाइ (Fungi)", "Kingdom Fungi"),
      optText("d", "प्लान्टे (Plantae)", "Kingdom Plantae"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "प्रोटिस्टामा एककोषीय तर स्पष्ट न्युक्लियस भएका **युक्यारियोटिक (Eukaryotic)** जीव (जस्तै *Amoeba, Euglena*) पर्दछन्।",
        en: "Protista groups unicellular **eukaryotes** (like *Amoeba* and *Paramecium*), not prokaryotes.",
      },
      c: {
        ne: "फञ्जाइ (ढुसी/च्याउ) विषमपोषी (Absorptive Heterotrophic) युक्यारियोट हुन्।",
        en: "Fungi are eukaryotic heterotrophs with chitin cell walls.",
      },
      d: {
        ne: "प्लान्टे बहुकोषीय स्वपोषी (Autotrophic) युक्यारियोटिक बोटबिरुवा हुन्।",
        en: "Plantae comprises multicellular eukaryotic autotrophs.",
      },
    },
    explanation: {
      ne: "झिल्लीयुक्त न्युक्लियस (Nuclear membrane) र माइटोकन्ड्रिया नभएका सबै प्रोक्यारियोटहरू **Kingdom Monera** मा मात्र राखिन्छन्।",
      en: "**Kingdom Monera** unites all single-celled **prokaryotes** lacking a membrane-bound nucleus.",
    },
  },
  {
    nodeCode: "c11-bio-zoology",
    title: "Wave 41 NEB 11 Set 3 #16 — Phylum Arthropoda jointed appendages & chitin",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "biology", "zoology", "invertebrates"],
    ne: "प्राणी जगत्को सबैभन्दा ठुलो फाइलम कुन हो जसमा खण्डित शरीर, जोर्नीदार खुट्टा (Jointed Appendages) र काइटिनयुक्त बाह्यकङ्काल (Chitinous Exoskeleton) हुन्छ?",
    en: "Which is the largest phylum in the Animal Kingdom, characterized by segmented bodies, jointed appendages, and a chitinous exoskeleton?",
    options: [
      optText("a", "एनिलिडा (Annelida)", "Phylum Annelida"),
      optText("b", "मोलस्का (Mollusca)", "Phylum Mollusca"),
      optText("c", "आर्थ्रोपोडा (Arthropoda)", "Phylum Arthropoda"),
      optText("d", "इकाइनोडर्माटा (Echinodermata)", "Phylum Echinodermata"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "गँड्यौला जस्ता एनिलिडामा जोर्नीदार खुट्टा र काइटिनयुक्त कङ्काल हुँदैन।",
        en: "Annelids (earthworms) lack jointed legs and chitinous armor.",
      },
      b: {
        ne: "मोलस्का (शङ्खेकिरा) दोस्रो ठुलो फाइलम हो जसमा नरम शरीर र क्याल्सियम कार्बोनेटको खपटा हुन्छ।",
        en: "Mollusca is the second-largest phylum with soft unsegmented bodies and calcareous shells.",
      },
      d: {
        ne: "इकाइनोडर्माटा (तारामाछा) समुद्री, काँडेदार र पञ्चरेखीय (Pentamerous) सममितिका प्राणी हुन्।",
        en: "Echinoderms are marine pentamerous invertebrates with water-vascular systems.",
      },
    },
    explanation: {
      ne: "*Arthros* (जोर्नी) + *podos* (खुट्टा) अर्थ बोकेको **आर्थ्रोपोडा (Arthropoda)** — कीटपतङ्ग, माकुरा, गङ्गटा — प्राणी जगत्को सबैभन्दा ठुलो फाइलम हो।",
      en: "**Phylum Arthropoda** (insects, arachnids, crustaceans) accounts for over three-quarters of named animal species.",
    },
  },

  // ── Class 11 Computer Science (17–20: a,b,c,d) ──────────────────────────────────────────
  {
    nodeCode: "c11-comp-system-logic",
    title: "Wave 41 NEB 11 Set 3 #17 — Universal Logic Gate pair (NAND & NOR)",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "computer", "logic-gates"],
    ne: "डिजिटल लजिकमा कुन लजिक गेट जोडीलाई 'युनिभर्सल गेट (Universal Gates)' भनिन्छ किनभने यिनैबाट NOT, AND र OR सबै गेट बनाउन सकिन्छ?",
    en: "Which pair of logic gates are called 'Universal Gates' because every other boolean gate (NOT, AND, OR, XOR) can be constructed from them alone?",
    options: [
      optText("a", "NAND र NOR गेट", "NAND and NOR gates"),
      optText("b", "XOR र XNOR गेट", "XOR and XNOR gates"),
      optText("c", "केवल AND र OR गेट", "AND and OR gates alone"),
      optText("d", "केवल Buffer र NOT गेट", "Buffer and NOT gates alone"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "XOR र XNOR बाट तार्किक पूरक NOT र सबै बेसिक गेट सजिलै मात्र बनिँदैनन्; यिनलाई Derived Gates भनिन्छ।",
        en: "XOR and XNOR are arithmetic/comparison derived gates, not functionally complete universal gates by themselves.",
      },
      c: {
        ne: "केवल AND र OR ले सिग्नल उल्ट्याउने (NOT / inversion) कार्य गर्न सक्दैनन्।",
        en: "AND + OR without NOT cannot invert boolean signals (not functionally complete).",
      },
      d: {
        ne: "NOT मात्रैले बहु–इनपुट संयोजन (AND/OR) बनाउन सक्दैन।",
        en: "Single-input NOT/Buffer cannot synthesize two-input AND/OR logic.",
      },
    },
    explanation: {
      ne: "**NAND** र **NOR** प्रत्येक एक्लैले NOT, AND र OR तीनैवटा आधारभूत गेट निर्माण गर्न सक्ने हुनाले **Universal Gates** हुन्।",
      en: "Both **NAND** and **NOR** are individually functionally complete, so either can implement all digital circuits.",
    },
  },
  {
    nodeCode: "c11-comp-system-logic",
    title: "Wave 41 NEB 11 Set 3 #18 — Octal 75 conversion to Decimal",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "computer", "number-system"],
    ne: "अक्टल सङ्ख्या $(75)_8$ को डेसिमल (Base 10) मान कति हुन्छ?",
    en: "Convert the octal number $(75)_8$ into its decimal (Base 10) value.",
    options: [
      optText("a", "$75_{10}$", "$75_{10}$"),
      optText("b", "$61_{10}$", "$61_{10}$"),
      optText("c", "$59_{10}$", "$59_{10}$"),
      optText("d", "$65_{10}$", "$65_{10}$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$75_{10}$ बेस–१० मान हो, बेस–८ मा स्थानीय मान $8^1$ र $8^0$ हुन्छ।",
        en: "$75_8$ uses base-$8$ weights ($8^1, 8^0$), not base-$10$.",
      },
      c: {
        ne: "$7 \\times 8 + 5 = 56 + 5 = 61$ हुन्छ, ५९ होइन।",
        en: "$56 + 5 = 61$, not $59$.",
      },
      d: {
        ne: "$65_{10}$ भनेको $(101)_8$ हो।",
        en: "$65_{10} = 101_8$.",
      },
    },
    explanation: {
      ne: "$(75)_8 = (7 \\times 8^1) + (5 \\times 8^0) = 56 + 5 = \\mathbf{61_{10}}$।",
      en: "$(75)_8 = 7(8) + 5(1) = \\mathbf{61_{10}}$.",
    },
  },
  {
    nodeCode: "c11-comp-c-web",
    title: "Wave 41 NEB 11 Set 3 #19 — Purpose of 'break' inside C switch-case",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "computer", "c-programming", "control-flow"],
    ne: "C प्रोग्रामिङ भाषामा `switch` स्टेटमेन्टको प्रत्येक `case` अन्त्यमा `break;` नलेखेमा के नतिजा आउँछ?",
    en: "In C programming, what happens if you omit the `break;` statement at the end of a matched `case` block inside a `switch`?",
    options: [
      optText(
        "a",
        "कम्पाइलरले सिधै सिन्ट्याक्स त्रुटि (Compilation Error) दिन्छ",
        "The C compiler aborts with a syntax error",
      ),
      optText("b", "प्रोग्राम इन्फिनाइट लुपमा फस्छ", "Execution freezes in an infinite loop"),
      optText(
        "c",
        "सही केस पछि पनि तलका क्रमशः अन्य `case`/`default` ब्लकहरूमा प्रवेश गर्छ (Fall-through)",
        "Execution falls through sequentially into subsequent `case`/`default` blocks until a `break` or end",
      ),
      optText(
        "d",
        "कार्यक्रम स्वतः `main()` बाट बाहिरिन्छ (`return 0`)",
        "The program immediately terminates `main()`",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "C मा `break` वैकल्पिक (optional) मानिन्छ, त्यसैले कम्पाइल त्रुटि आउँदैन।",
        en: "`break` is optional syntax in C `switch` statements.",
      },
      b: {
        ne: "`switch` लुप होइन, ब्रान्चिङ (Branching) संरचना भएकोले एकचोटि तल बगेर निस्कन्छ।",
        en: "`switch` is a branch jump table, not a backward loop.",
      },
      d: {
        ne: "`break` ले `switch` ब्लक मात्र छोड्छ र `break` नहुँदा पनि `main()` बन्द हुँदैन।",
        en: "Execution continues through the remaining statements rather than exiting `main()`.",
      },
    },
    explanation: {
      ne: "C भाषाको `switch` मा `break;` ले ब्लकबाट बाहिर निकाल्छ; नभए **Case Fall-through** भएर तल्ला केसहरू पनि चल्छन्।",
      en: "Without `break;`, C exhibits **case fall-through**, executing subsequent cases until hitting a `break` or `}`.",
    },
  },
  {
    nodeCode: "c11-comp-c-web",
    title: "Wave 41 NEB 11 Set 3 #20 — HTML table row vs header vs cell tags",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "computer", "web-tech", "html"],
    ne: "HTML तालिका (Table) भित्र पङ्क्ति (Row), शीर्षक कोठा (Header Cell) र सामान्य डेटा कोठा (Data Cell) परिभाषित गर्ने सही ट्याग क्रम कुन हो?",
    en: "Which ordered triple of HTML tags defines a Table Row, a Header Cell, and a Standard Data Cell inside `<table>`?",
    options: [
      optText("a", "`<table>`, `<head>`, `<cell>`", "`<table>`, `<head>`, `<cell>`"),
      optText("b", "`<row>`, `<h1>`, `<data>`", "`<row>`, `<h1>`, `<data>`"),
      optText("c", "`<tr>`, `<thead>`, `<cell>`", "`<tr>`, `<thead>`, `<cell>`"),
      optText("d", "`<tr>`, `<th>`, `<td>`", "`<tr>`, `<th>`, `<td>`"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`<head>` वेबपेजको मेटा–डेटा भाग हो र `<cell>` मान्य HTML ट्याग होइन।",
        en: "`<head>` is document metadata and `<cell>` is not a valid HTML element.",
      },
      b: {
        ne: "`<row>` र `<data>` मानक HTML तालिका ट्याग होइनन्।",
        en: "`<row>` and `<data>` are not HTML table elements.",
      },
      c: {
        ne: "`<thead>` ले पूरै हेडर सेक्सन समेट्छ तर कोठा `<th>` ले बनाउँछ, `<cell>` होइन।",
        en: "`<thead>` wraps header rows, while cells use `<th>` and `<td>`.",
      },
    },
    explanation: {
      ne: "**`<tr>`** (Table Row) भित्र मोटो/केन्द्रित शीर्षकका लागि **`<th>`** (Table Header) र डेटा मानका लागि **`<td>`** (Table Data) राखिन्छ।",
      en: "Rows are created with **`<tr>`**, heading cells with **`<th>`**, and standard cells with **`<td>`**.",
    },
  },

  // ── Class 11 Accountancy & Economics (21–24: c,d,a,b) ───────────────────────────────────
  {
    nodeCode: "c11-acc-principles",
    title: "Wave 41 NEB 11 Set 3 #21 — Conservatism (Prudence) accounting convention",
    difficulty: 2,
    marks: 1,
    tags: ["neb-11", "accountancy", "accounting-principles"],
    ne: '"कुनै सम्भावित भावी नाफाको अग्रिम लेखाङ्कन नगर्नू, तर सबै सम्भावित नोक्सानीको व्यवस्था पहिले नै गर्नू" (Closing Stock at cost or market value whichever is lower) भन्ने लेखा अवधारणा कुन हो?',
    en: 'Which accounting convention states "Anticipate no profits, yet provide for all possible losses" (e.g., valuing inventory at lower of cost or market)?',
    options: [
      optText("a", "व्यावसायिक इकाई अवधारणा (Business Entity Concept)", "Business Entity Concept"),
      optText("b", "चलिरहने व्यवसाय अवधारणा (Going Concern Concept)", "Going Concern Concept"),
      optText(
        "c",
        "रूढिवादिता / विवेकशीलता सिद्धान्त (Convention of Conservatism / Prudence)",
        "Convention of Conservatism / Prudence",
      ),
      optText("d", "द्वि–पक्षीय अवधारणा (Dual Aspect Concept)", "Dual Aspect Concept"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "व्यावसायिक इकाई अवधारणाले मालिक र व्यवसायको लेखा अलग राख्छ।",
        en: "Business Entity separates owner personal finances from firm books.",
      },
      b: {
        ne: "Going Concern ले व्यवसाय अनिश्चित भविष्यसम्म चलिरहने मान्यता राख्छ।",
        en: "Going Concern assumes indefinite operational continuity.",
      },
      d: {
        ne: "Dual Aspect ले $\\text{Assets} = \\text{Liabilities} + \\text{Capital}$ बताउँछ।",
        en: "Dual Aspect underlies double-entry debits matching credits.",
      },
    },
    explanation: {
      ne: "**Conservatism / Prudence** ले नाफा बढाइचढाइ देखाउन रोकी आसामी शङ्कास्पद ऋण कोष र कम मौज्दात मूल्याङ्कन सुनिश्चित गर्छ।",
      en: "**Conservatism (Prudence)** prevents overstating assets or income by provisioning expected losses (e.g., Doubtful Debts).",
    },
  },
  {
    nodeCode: "c11-acc-adjustments",
    title: "Wave 41 NEB 11 Set 3 #22 — Final Accounts Prepaid Expense treatment",
    difficulty: 3,
    marks: 1,
    tags: ["neb-11", "accountancy", "final-accounts", "adjustments"],
    ne: "वर्षान्तको समायोजन (Adjustment) मा दिइएको 'अग्रिम भुक्तानी गरिएको भाडा (Prepaid Rent Rs. 12,000)' लाई अन्तिम खातामा कहाँ–कहाँ देखाइन्छ?",
    en: "Given outside the Trial Balance, how is 'Prepaid Rent Rs. 12,000' adjusted in Final Accounts (Profit & Loss A/c and Balance Sheet)?",
    options: [
      optText(
        "a",
        "P&L A/c मा भाडा खर्चमा जोडिन्छ र वासलातको दायित्व (Liability) मा राखिन्छ",
        "Added to Rent in P&L A/c and listed under Liabilities",
      ),
      optText("b", "व्यापार खाताको क्रेडिट पक्षमा मात्र देखाइन्छ", "Shown solely on the Credit side of Trading A/c"),
      optText(
        "c",
        "भाडाबाट घटाइन्छ र वासलातको पूँजीबाट घटाइन्छ",
        "Deducted from Rent and subtracted from Capital",
      ),
      optText(
        "d",
        "P&L A/c मा सम्बन्धित भाडा खर्चबाट घटाइन्छ र वासलातको चालु सम्पत्ति (Current Assets) पक्षमा देखाइन्छ",
        "Deducted from Rent expense in P&L A/c and shown as a Current Asset in Balance Sheet",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "अर्को वर्षको लागि तिरिसकिएको रकम चालु वर्षको खर्च होइन बरु भविष्यमा सेवा पाउने सम्पत्ति हो।",
        en: "Prepaid rent belongs to next year, so it reduces current expense and forms an asset, not a liability.",
      },
      b: {
        ne: "भाडा अप्रत्यक्ष खर्च (P&L) हो, प्रत्यक्ष उत्पादन खर्च (Trading A/c) होइन, र दुवै पक्षीय प्रभाव वासलातमा चाहिन्छ।",
        en: "Office rent belongs in P&L A/c and must also appear in the Balance Sheet.",
      },
      c: {
        ne: "पूँजीबाट घटाइँदैन; यो आउने वर्षको सेवा अधिकार भएकोले चालु सम्पत्ति (Current Asset) हो।",
        en: "Prepayments are Current Assets, not Capital deductions.",
      },
    },
    explanation: {
      ne: "समायोजनमा रहेको **Prepaid Expense** ले चालु वर्षको खर्च घटाउँछ (**P&L बाट घटाउने**) र वासलातमा **Current Asset** का रूपमा रहन्छ।",
      en: "Year-end **Prepaid Rent** is **subtracted from Rent Expense** in P&L and recorded as a **Current Asset** in the Balance Sheet.",
    },
  },
  {
    nodeCode: "c11-eco-micro",
    title: "Wave 41 NEB 11 Set 3 #23 — Total Utility peak at zero Marginal Utility",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "economics", "microeconomics", "utility"],
    ne: "ह्रासमान सीमान्त उपयोगिता नियम (Law of Diminishing Marginal Utility) अनुसार जब सीमान्त उपयोगिता ($MU$) शून्य हुन्छ, तब कुल उपयोगिता ($TU$) को अवस्था के हुन्छ?",
    en: "Under the Law of Diminishing Marginal Utility, what is true about Total Utility ($TU$) at the saturation point where Marginal Utility ($MU$) equals zero?",
    options: [
      optText(
        "a",
        "कुल उपयोगिता ($TU$) अधिकतम (Maximum / Point of Satiety) हुन्छ",
        "Total Utility ($TU$) reaches its Maximum (Point of Satiety)",
      ),
      optText("b", "कुल उपयोगिता ($TU$) शून्य र ऋणात्मक हुन्छ", "Total Utility ($TU$) becomes zero or negative"),
      optText("c", "कुल उपयोगिता न्यूनतम (Minimum) हुन्छ", "Total Utility ($TU$) hits its minimum"),
      optText(
        "d",
        "कुल उपयोगिता अझै तीव्र गतिले बढ्न थाल्छ",
        "Total Utility accelerates upward faster than before",
      ),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$MU = 0$ हुँदा $TU$ घट्न सुरु गर्दैन, बरु सर्वोच्च शिखरमा पुग्छ।",
        en: "At $MU = 0$, $TU$ is at its peak, not zero.",
      },
      c: {
        ne: "$MU$ ऋणात्मक भएपछि मात्र $TU$ तल झर्न थाल्छ।",
        en: "$TU$ declines only when $MU < 0$.",
      },
      d: {
        ne: "$MU$ घट्दै जाँदा $TU$ घट्दो दरमा बढ्छ र $MU = 0$ मा बढ्न रोकिई अधिकतम हुन्छ।",
        en: "Zero marginal change means $TU$ stops rising at its peak.",
      },
    },
    explanation: {
      ne: "$MU = \\frac{\\Delta TU}{\\Delta Q} = 0$ हुँदा थप एकाइबाट उपयोगिता नथपिने हुँदा **$TU$ अधिकतम (Point of Satiety)** मा पुग्छ।",
      en: "When **$MU = 0$**, consuming one more unit adds zero extra satisfaction, marking **maximum Total Utility ($TU_{\\max}$)**.",
    },
  },
  {
    nodeCode: "c11-eco-macro-nepal",
    title: "Wave 41 NEB 11 Set 3 #24 — Monetary Policy authority of Nepal Rastra Bank",
    difficulty: 4,
    marks: 1,
    tags: ["neb-11", "economics", "nepal-economy", "monetary-policy"],
    ne: "नेपालमा मुद्रा प्रदाय, ब्याजदर, अनिवार्य नगद मौज्दात (CRR) र मुद्रास्फीति नियन्त्रण गर्ने 'मौद्रिक नीति (Monetary Policy)' कुन संस्थाले तर्जुमा तथा कार्यान्वयन गर्छ?",
    en: "Which institution formulates and implements Monetary Policy (CRR, Bank Rate, Open Market Operations) in Nepal?",
    options: [
      optText("a", "सङ्घीय अर्थ मन्त्रालय (वित्त नीति/बजेट मात्र)", "Federal Ministry of Finance (Fiscal Policy)"),
      optText("b", "नेपाल राष्ट्र बैंक (Nepal Rastra Bank — केन्द्रीय बैंक)", "Nepal Rastra Bank (Central Bank)"),
      optText("c", "राष्ट्रिय योजना आयोग (National Planning Commission)", "National Planning Commission"),
      optText("d", "नेपाल धितोपत्र बोर्ड (SEBON)", "Securities Board of Nepal (SEBON)"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "अर्थ मन्त्रालयले कर र सरकारी खर्चसम्बन्धी **वित्त नीति (Fiscal Policy / वार्षिक बजेट)** जारी गर्छ।",
        en: "The Ministry of Finance sets **Fiscal Policy** (taxes and public spending), not Monetary Policy.",
      },
      c: {
        ne: "राष्ट्रिय योजना आयोगले पञ्चवर्षीय आवधिक विकास योजना तयार पार्छ।",
        en: "NPC drafts periodic development plans rather than setting CRR/policy rates.",
      },
      d: {
        ne: "SEBON ले पुँजी बजार (सेयर/डिबेन्चर) नियमन गर्छ।",
        en: "SEBON regulates capital markets rather than banking liquidity.",
      },
    },
    explanation: {
      ne: "नेपालको केन्द्रीय बैंक **नेपाल राष्ट्र बैंक (NRB)** ले हरेक वर्ष **मौद्रिक नीति (Monetary Policy)** मार्फत तरलता, ब्याजदर र विनिमय स्थिरता कायम राख्छ।",
      en: "As Nepal's central bank, **Nepal Rastra Bank (NRB)** governs money supply, CRR, and inflation via **Monetary Policy**.",
    },
  },
];

/**
 * Wave 41 NEB Class 12 Science, Bio, CS, Account & Economics Set 3 Bank (24 bilingual MCQs).
 * Distribution: 4 Physics, 4 Chemistry, 4 Maths, 4 Biology, 4 CS, 4 Account/Econ
 * | 6 Easy, 10 Medium, 8 Hard | exact 6a / 6b / 6c / 6d.
 */
export const WAVE41_NEB12_SET3_QUESTIONS: BankQuestionSpec[] = [
  // ── Class 12 Physics (1–4: b,c,d,a) ─────────────────────────────────────────────────────
  {
    nodeCode: "c12-phy-mechanics",
    title: "Wave 41 NEB 12 Set 3 #1 — Solid disc moment of inertia about symmetry axis",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "physics", "rotational-dynamics"],
    ne: "$4\\text{ kg}$ पिण्ड र $0.5\\text{ m}$ अर्धव्यास भएको एकसमान ठोस चक्का (Solid Disc) को केन्द्रबाट समतलसँग लम्ब जाने अक्ष (Central Symmetry Axis) को सापेक्ष जडत्व आघूर्ण (Moment of Inertia) कति हुन्छ?",
    en: "Find the Moment of Inertia of a uniform solid disc of mass $4\\text{ kg}$ and radius $0.5\\text{ m}$ about its central perpendicular axis.",
    options: [
      optText("a", "$1.0\\text{ kg}\\cdot\\text{m}^2$", "$1.0\\text{ kg}\\cdot\\text{m}^2$"),
      optText("b", "$0.5\\text{ kg}\\cdot\\text{m}^2$", "$0.5\\text{ kg}\\cdot\\text{m}^2$"),
      optText("c", "$0.25\\text{ kg}\\cdot\\text{m}^2$", "$0.25\\text{ kg}\\cdot\\text{m}^2$"),
      optText("d", "$2.0\\text{ kg}\\cdot\\text{m}^2$", "$2.0\\text{ kg}\\cdot\\text{m}^2$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$MR^2 = 1.0$ त रिंग (Circular Ring/Hoop) को जडत्व आघूर्ण हो, ठोस चक्काको आधा $\\frac{1}{2}MR^2$ हुन्छ।",
        en: "$MR^2 = 1.0$ applies to a hollow hoop/ring, not a solid disc ($\\frac{1}{2}MR^2$).",
      },
      c: {
        ne: "$0.25$ केवल $R^2$ मात्र हो, $\\frac{1}{2}M = 2$ गुणा गर्न बिर्सियो।",
        en: "$0.25$ is only $R^2$, forgetting $\\frac{1}{2}M = 2$.",
      },
      d: {
        ne: "$MR = 2.0$ गलत सूत्र हो, दूरीको वर्ग $R^2$ प्रयोग हुन्छ।",
        en: "$2.0$ mistakenly uses $MR$ instead of $\\frac{1}{2}MR^2$.",
      },
    },
    explanation: {
      ne: "ठोस चक्काको जडत्व आघूर्ण $I = \\frac{1}{2}MR^2 = \\frac{1}{2}(4)(0.5)^2 = 2 \\times 0.25 = \\mathbf{0.5\\text{ kg}\\cdot\\text{m}^2}$।",
      en: "For a uniform solid disc, $I = \\frac{1}{2}MR^2 = \\frac{1}{2}(4)(0.25) = \\mathbf{0.5\\text{ kg}\\cdot\\text{m}^2}$.",
    },
  },
  {
    nodeCode: "c12-phy-thermo-waves",
    title: "Wave 41 NEB 12 Set 3 #2 — Fundamental frequency of closed organ pipe",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "physics", "waves", "organ-pipe"],
    ne: "$0.5\\text{ m}$ लामो एक छेउ बन्द (Closed Organ Pipe) पाइपमा ध्वनिको वेग $340\\text{ m/s}$ हुँदा आधारभूत आवृत्ति ($f_1$) र उत्पन्न हुने हार्मोनिक अनुपात कति हुन्छ?",
    en: "If sound travels at $340\\text{ m/s}$ inside a $0.5\\text{ m}$ closed-end organ pipe, what are its fundamental frequency $f_1$ and overtone harmonic series?",
    options: [
      optText("a", "$340\\text{ Hz}$; सबै हार्मोनिक ($1:2:3$)", "$340\\text{ Hz}$; all harmonics ($1:2:3$)"),
      optText("b", "$170\\text{ Hz}$; सबै हार्मोनिक ($1:2:3$)", "$170\\text{ Hz}$; all harmonics ($1:2:3$)"),
      optText(
        "c",
        "$170\\text{ Hz}$; केवल बिजोर हार्मोनिक ($1:3:5$)",
        "$170\\text{ Hz}$; only odd harmonics ($1:3:5$)",
      ),
      optText(
        "d",
        "$85\\text{ Hz}$; केवल जोर हार्मोनिक ($2:4:6$)",
        "$85\\text{ Hz}$; only even harmonics ($2:4:6$)",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$340\\text{ Hz}$ र $1:2:3$ दुवै छेउ खुला (Open) पाइपको नतिजा हो।",
        en: "$340\\text{ Hz}$ and all harmonics occur in an open pipe of length $0.5\\text{ m}$.",
      },
      b: {
        ne: "बन्द पाइपमा नोड र एन्टिनोड सीमा शर्तका कारण सम (Even) हार्मोनिकहरू कहिल्यै बन्दैनन्।",
        en: "Boundary conditions in a closed pipe suppress even harmonics.",
      },
      d: {
        ne: "$f_1 = v/(4L) = 340/(4\\times 0.5) = 170\\text{ Hz}$ हुन्छ, ८५ होइन।",
        en: "$340 / (4 \\times 0.5) = 170\\text{ Hz}$, not $85\\text{ Hz}$.",
      },
    },
    explanation: {
      ne: "बन्द पाइपमा $L = \\lambda/4 \\implies f_1 = \\frac{v}{4L} = \\frac{340}{2} = \\mathbf{170\\text{ Hz}}$ र केवल **बिजोर हार्मोनिक ($1:3:5$)** उत्पन्न हुन्छन्।",
      en: "A closed organ pipe gives $f_1 = \\frac{v}{4L} = \\mathbf{170\\text{ Hz}}$ and supports **odd harmonics only ($1:3:5$)**.",
    },
  },
  {
    nodeCode: "c12-phy-em-ac",
    title: "Wave 41 NEB 12 Set 3 #3 — Series LCR circuit electrical resonance properties",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "physics", "ac-circuits", "resonance"],
    ne: "श्रृङ्खलाबद्ध (Series) LCR AC परिपथमा विद्युतीय अनुनाद (Resonance) को अवस्थामा तलका मध्ये कुन अवस्था सही हुन्छ?",
    en: "At electrical resonance in a series $L\\text{–}C\\text{–}R$ AC circuit, which set of circuit properties holds?",
    options: [
      optText(
        "a",
        "प्रबाधा $Z$ अधिकतम हुन्छ र करेन्ट शून्यमा झर्छ",
        "Impedance $Z$ is maximum and current drops to zero",
      ),
      optText(
        "b",
        "$X_L > X_C$ र पावर फ्याक्टर $\\cos\\phi = 0$",
        "$X_L > X_C$ and power factor $\\cos\\phi = 0$",
      ),
      optText("c", "भोल्टेज र करेन्टबीच $90^\\circ$ फेज अन्तर रहन्छ", "Current lags source voltage by $90^\\circ$"),
      optText(
        "d",
        "$X_L = X_C$, प्रबाधा न्यूनतम $Z_{\\min} = R$, करेन्ट अधिकतम र पावर फ्याक्टर $\\cos\\phi = 1$",
        "$X_L = X_C$, impedance is minimum ($Z = R$), current peaks, and power factor $\\cos\\phi = 1$",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "प्रबाधा न्यूनतम $R$ हुने भएकाले करेन्ट अधिकतम ($I = V/R$) बग्छ।",
        en: "Minimum impedance $R$ maximizes current rather than zeroing it.",
      },
      b: {
        ne: "अनुनादमा $X_L = X_C$ भई $\\cos\\phi = R/Z = 1$ हुन्छ।",
        en: "At resonance $X_L = X_C$, yielding unity power factor $\\cos\\phi = 1$.",
      },
      c: {
        ne: "शुद्ध रेसिस्टिभ ($Z = R$) व्यवहार हुने हुँदा करेन्ट र भोल्टेज समान फेज ($\\phi = 0^\\circ$) मा हुन्छन्।",
        en: "Phase angle $\\phi = 0^\\circ$ because reactive drops cancel.",
      },
    },
    explanation: {
      ne: "$f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$ मा **$X_L = X_C$**, **$Z = R$ (न्यूनतम)**, **करेन्ट अधिकतम** र **Power Factor $= 1$** हुन्छ।",
      en: "At $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$, $X_L = X_C$ cancels reactance, making $Z_{\\min} = R$, maximizing current, with $\\cos\\phi = \\mathbf{1}$.",
    },
  },
  {
    nodeCode: "c12-phy-modern",
    title: "Wave 41 NEB 12 Set 3 #4 — Einstein Photoelectric maximum kinetic energy",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "physics", "modern-physics", "photoelectric"],
    ne: "एक धातुको कार्यफलन (Work Function $\\phi$) $4.0\\text{ eV}$ छ। यदि त्यस सतहमा $6.5\\text{ eV}$ ऊर्जाका फोटोनहरू खसालियो भने उत्सर्जित इलेक्ट्रोनको अधिकतम गतिज ऊर्जा ($K_{\\max}$) र स्टपिङ पोटेन्सियल ($V_0$) कति हुन्छ?",
    en: "A metal surface has work function $\\phi = 4.0\\text{ eV}$. If $6.5\\text{ eV}$ photons strike it, find the maximum photoelectron kinetic energy $K_{\\max}$ and stopping potential $V_0$.",
    options: [
      optText(
        "a",
        "$K_{\\max} = 2.5\\text{ eV},\\ V_0 = 2.5\\text{ V}$",
        "$K_{\\max} = 2.5\\text{ eV},\\ V_0 = 2.5\\text{ V}$",
      ),
      optText(
        "b",
        "$K_{\\max} = 10.5\\text{ eV},\\ V_0 = 10.5\\text{ V}$",
        "$K_{\\max} = 10.5\\text{ eV},\\ V_0 = 10.5\\text{ V}$",
      ),
      optText(
        "c",
        "$K_{\\max} = 4.0\\text{ eV},\\ V_0 = 4.0\\text{ V}$",
        "$K_{\\max} = 4.0\\text{ eV},\\ V_0 = 4.0\\text{ V}$",
      ),
      optText(
        "d",
        "$K_{\\max} = 6.5\\text{ eV},\\ V_0 = 6.5\\text{ V}$",
        "$K_{\\max} = 6.5\\text{ eV},\\ V_0 = 6.5\\text{ V}$",
      ),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "कार्यफलन जोडिँदैन, आइन्स्टाइन समीकरण $K_{\\max} = hf - \\phi$ अनुसार घटाइन्छ।",
        en: "Work function is subtracted ($hf - \\phi$), never added.",
      },
      c: {
        ne: "$4.0\\text{ eV}$ त इलेक्ट्रोन बाहिर निकाल्नै खर्च हुने न्यूनतम कार्यफलन मात्र हो।",
        en: "$4.0\\text{ eV}$ is the metal's threshold work function, not $K_{\\max}$.",
      },
      d: {
        ne: "पूरा फोटोन ऊर्जा $6.5\\text{ eV}$ गतिज ऊर्जा बन्दैन, $\\phi$ काटिन्छ।",
        en: "Threshold binding energy $\\phi$ must be overcome first.",
      },
    },
    explanation: {
      ne: "आइन्स्टाइनको प्रकाश–विद्युत् समीकरण: $K_{\\max} = E - \\phi = 6.5 - 4.0 = \\mathbf{2.5\\text{ eV}}$, अतः $V_0 = K_{\\max}/e = \\mathbf{2.5\\text{ V}}$।",
      en: "Einstein's equation gives $K_{\\max} = 6.5 - 4.0 = \\mathbf{2.5\\text{ eV}}$, matching stopping potential $V_0 = \\mathbf{2.5\\text{ V}}$.",
    },
  },

  // ── Class 12 Chemistry (5–8: c,d,a,b) ───────────────────────────────────────────────────
  {
    nodeCode: "c12-che-physical",
    title: "Wave 41 NEB 12 Set 3 #5 — Molarity and Normality of H2SO4 solution",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "chemistry", "volumetric-analysis", "solutions"],
    ne: "$9.8\\text{ g}$ सल्फ्युरिक अम्ल ($\\text{H}_2\\text{SO}_4$, $M = 98\\text{ g/mol}$) लाई पानीमा घोली $500\\text{ mL}$ घोल बनाउँदा घोलको मोलारिटी ($M$) र नर्मालिटी ($N$) कति हुन्छ?",
    en: "Dissolving $9.8\\text{ g}$ of $\\text{H}_2\\text{SO}_4$ ($M = 98\\text{ g/mol}$) to make $500\\text{ mL}$ aqueous solution gives what Molarity and Normality?",
    options: [
      optText("a", "$0.1\\text{ M}$ र $0.1\\text{ N}$", "$0.1\\text{ M}$ and $0.1\\text{ N}$"),
      optText("b", "$0.2\\text{ M}$ र $0.2\\text{ N}$", "$0.2\\text{ M}$ and $0.2\\text{ N}$"),
      optText("c", "$0.2\\text{ M}$ र $0.4\\text{ N}$", "$0.2\\text{ M}$ and $0.4\\text{ N}$"),
      optText("d", "$0.4\\text{ M}$ र $0.2\\text{ N}$", "$0.4\\text{ M}$ and $0.2\\text{ N}$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$0.1\\text{ mol}$ त ५०० mL ($0.5\\text{ L}$) मा छ, १ लिटरमा नबदली मोलारिटी ०.१ लेख्नु गल्ती हो।",
        en: "$0.1\\text{ mol}$ in $0.5\\text{ L}$ doubles to $0.2\\text{ M}$.",
      },
      b: {
        ne: "$\\text{H}_2\\text{SO}_4$ को क्षारीयता (Basicity $n$) २ हुने भएकाले नर्मालिटी मोलारिटीको दोब्बर ($0.4\\text{ N}$) हुन्छ।",
        en: "Diprotic $\\text{H}_2\\text{SO}_4$ ($n=2$) has Normality $= 2 \\times \\text{Molarity} = 0.4\\text{ N}$.",
      },
      d: {
        ne: "मोलारिटी र नर्मालिटीको मान आपसमा उल्टो राखिएको छ।",
        en: "Molarity ($0.2\\text{ M}$) cannot exceed Normality ($0.4\\text{ N}$).",
      },
    },
    explanation: {
      ne: "$n = \\frac{9.8}{98} = 0.1\\text{ mol}$, आयतन $= 0.5\\text{ L} \\implies M = \\frac{0.1}{0.5} = \\mathbf{0.2\\text{ M}}$, र $N = 2 \\times M = \\mathbf{0.4\\text{ N}}$।",
      en: "$\\text{Molarity} = 0.1/0.5 = \\mathbf{0.2\\text{ M}}$, and with basicity $2$, $\\text{Normality} = 2 \\times 0.2 = \\mathbf{0.4\\text{ N}}$.",
    },
  },
  {
    nodeCode: "c12-che-electro-thermo",
    title: "Wave 41 NEB 12 Set 3 #6 — Thermodynamic spontaneity via ΔG° and E°cell",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "chemistry", "electrochemistry", "thermodynamics"],
    ne: "कुनै ग्याल्भानिक कोष (Galvanic Cell) को प्रतिक्रिया मानक अवस्थामा स्वतःस्फूर्त (Spontaneous) हुन मानक गिब्स मुक्त ऊर्जा ($\\Delta G^\\circ$) र $E^\\circ_{\\text{cell}}$ बीचको सर्त के हुनुपर्छ?",
    en: "For a Galvanic cell reaction to be thermodynamically spontaneous under standard conditions, what must hold for $\\Delta G^\\circ$ and $E^\\circ_{\\text{cell}}$?",
    options: [
      optText(
        "a",
        "$\\Delta G^\\circ > 0$ र $E^\\circ_{\\text{cell}} < 0$",
        "$\\Delta G^\\circ > 0$ and $E^\\circ_{\\text{cell}} < 0$",
      ),
      optText(
        "b",
        "$\\Delta G^\\circ = 0$ र $E^\\circ_{\\text{cell}} < 0$",
        "$\\Delta G^\\circ = 0$ and $E^\\circ_{\\text{cell}} < 0$",
      ),
      optText(
        "c",
        "$\\Delta G^\\circ < 0$ र $E^\\circ_{\\text{cell}} < 0$",
        "$\\Delta G^\\circ < 0$ and $E^\\circ_{\\text{cell}} < 0$",
      ),
      optText(
        "d",
        "$\\Delta G^\\circ < 0$ र $E^\\circ_{\\text{cell}} > 0$ ($\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}$)",
        "$\\Delta G^\\circ < 0$ and $E^\\circ_{\\text{cell}} > 0$ (via $\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}$)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "धनात्मक $\\Delta G^\\circ$ ले गैर–स्वतःस्फूर्त (Non-spontaneous / Electrolytic) प्रक्रिया जनाउँछ।",
        en: "$\\Delta G^\\circ > 0$ represents a non-spontaneous reaction.",
      },
      b: {
        ne: "$\\Delta G = 0$ त रासायनिक सन्तुलन (Equilibrium, मृत ब्याट्री) को अवस्था हो।",
        en: "$\\Delta G = 0$ signifies equilibrium (dead battery).",
      },
      c: {
        ne: "समीकरण $\\Delta G^\\circ = -nFE^\\circ$ मा दुवै एकैसाथ ऋणात्मक हुन सक्दैनन्।",
        en: "$\\Delta G^\\circ$ and $E^\\circ_{\\text{cell}}$ always carry opposite signs.",
      },
    },
    explanation: {
      ne: "$\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}$ अनुसार **$\\Delta G^\\circ < 0$** का लागि कोष विभव **$\\mathbf{E^\\circ_{\\text{cell}} > 0}$** (धनात्मक) हुनुपर्छ।",
      en: "From $\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}$, spontaneity (**$\\Delta G^\\circ < 0$**) requires positive EMF (**$E^\\circ_{\\text{cell}} > 0$**).",
    },
  },
  {
    nodeCode: "c12-che-inorganic",
    title: "Wave 41 NEB 12 Set 3 #7 — Calcination vs Roasting in ore metallurgy",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "chemistry", "metallurgy"],
    ne: "धातुकर्म (Metallurgy) मा सान्द्रित धाउलाई अक्साइडमा बदल्दा प्रयोग गरिने 'क्याल्सिनेसन (Calcination)' र 'रोस्टिङ (Roasting)' बीचको मुख्य भेद के हो?",
    en: "In extractive metallurgy, what distinguishes Calcination from Roasting when converting concentrated ores into oxides?",
    options: [
      optText(
        "a",
        "क्याल्सिनेसन कार्बोनेट/हाइड्रेटेड धाउलाई हावाको अनुपस्थिति वा सीमित हावामा तताउने प्रक्रिया हो भने रोस्टिङ सल्फाइड धाउलाई प्रशस्त अक्सिजनमा तताउने प्रक्रिया हो",
        "Calcination heats carbonate/hydrated ores with little or no air, whereas Roasting heats sulphide ores in excess air/oxygen",
      ),
      optText("b", "क्याल्सिनेसन सल्फाइड धाउमा मात्र गरिन्छ", "Calcination applies exclusively to sulphide ores"),
      optText("c", "रोस्टिङमा अक्सिजनको पूर्ण अनुपस्थिति राखिन्छ", "Roasting completely excludes oxygen"),
      optText(
        "d",
        "दुवै प्रक्रियाले धातुलाई सिधै विद्युत्–विश्लेषणबाट शुद्ध पार्छन्",
        "Both steps represent final electrolytic refining",
      ),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "सल्फाइड धाउ ($\\text{ZnS}, \\text{PbS}, \\text{CuFeS}_2$) का लागि रोस्टिङ गरिन्छ।",
        en: "Sulphide ores undergo Roasting, not Calcination.",
      },
      c: {
        ne: "रोस्टिङमा सल्फरलाई $\\text{SO}_2$ का रूपमा हटाउन प्रशस्त अक्सिजन आवश्यक पर्छ।",
        en: "Roasting deliberately supplies excess $\\text{O}_2$ to oxidize sulphides.",
      },
      d: {
        ne: "यी धाउ शुद्धीकरण (Refining) होइनन्, प्रारम्भिक अक्साइड रूपान्तरण चरण हुन्।",
        en: "They are preliminary thermal conversions before reduction and refining.",
      },
    },
    explanation: {
      ne: "**Calcination** ($\\text{CaCO}_3 / \\text{ZnCO}_3$, सीमित/शून्य हावा) र **Roasting** ($\\text{ZnS} + \\text{O}_2$, प्रशस्त हावा) बीचको भिन्नता हावाको उपस्थिति र धाउको प्रकार हो।",
      en: "**Calcination** targets carbonates/hydroxides in absent/limited air; **Roasting** oxidizes sulphides in excess air.",
    },
  },
  {
    nodeCode: "c12-che-organic",
    title: "Wave 41 NEB 12 Set 3 #8 — SN1 vs SN2 reactivity order of alkyl halides",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "chemistry", "organic", "haloalkanes"],
    ne: "प्रोटिक विलायकमा एक–आणविक न्युक्लियोफिलिक प्रतिस्थापन ($\\text{S}_\\text{N}1$) प्रतिक्रियातर्फ ह्यालोअल्केन (Alkyl Halides) को क्रियाशीलता क्रम कुन हो?",
    en: "What is the correct reactivity order of alkyl halides toward $\\text{S}_\\text{N}1$ substitution in polar protic solvents?",
    options: [
      optText(
        "a",
        "$\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ > 3^\\circ$",
        "$\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ > 3^\\circ$",
      ),
      optText(
        "b",
        "$3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$",
        "$3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$",
      ),
      optText(
        "c",
        "$2^\\circ > 3^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$",
        "$2^\\circ > 3^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$",
      ),
      optText(
        "d",
        "$1^\\circ > 3^\\circ > 2^\\circ > \\text{CH}_3\\text{X}$",
        "$1^\\circ > 3^\\circ > 2^\\circ > \\text{CH}_3\\text{X}$",
      ),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ > 3^\\circ$ क्रम त **$\\text{S}_\\text{N}2$** प्रतिक्रियाको हो जहाँ स्टेरिक अवरोध (Steric hindrance) निर्णायक हुन्छ।",
        en: "$\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ > 3^\\circ$ is the **$\\text{S}_\\text{N}2$** reactivity order.",
      },
      c: {
        ne: "तृतीयक ($3^\\circ$) कार्बोक्याटायन हाइपरकन्जुगेसन र इन्डक्टिभ प्रभावले $2^\\circ$ भन्दा निकै स्थिर हुन्छ।",
        en: "Tertiary ($3^\\circ$) carbocations are markedly more stable than secondary ($2^\\circ$).",
      },
      d: {
        ne: "अस्थिर $1^\\circ$ कार्बोक्याटायनले छिटो $\\text{S}_\\text{N}1$ दिँदैन।",
        en: "Primary carbocations are too unstable for fast $\\text{S}_\\text{N}1$ solvolysis.",
      },
    },
    explanation: {
      ne: "$\\text{S}_\\text{N}1$ को वेग कार्बोक्याटायन मध्यवर्ती स्थिरतामा निर्भर हुने हुँदा **$3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$** क्रम आउँछ।",
      en: "Because $\\text{S}_\\text{N}1$ rate depends on carbocation intermediate stability, reactivity follows **$3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$**.",
    },
  },

  // ── Class 12 Mathematics (9–12: d,a,b,c) ────────────────────────────────────────────────
  {
    nodeCode: "c12-mat-algebra",
    title: "Wave 41 NEB 12 Set 3 #9 — Circular permutation of 5 students around a table",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "maths", "permutation"],
    ne: "५ जना विद्यार्थीलाई एउटा गोलो टेबुलको वरिपरि (Circular Table) कति फरक तरिकाले बसाल्न सकिन्छ?",
    en: "In how many distinct ways can $5$ students be seated around a circular table?",
    options: [
      optText("a", "$120$", "$120$"),
      optText("b", "$60$", "$60$"),
      optText("c", "$12$", "$12$"),
      optText("d", "$24$", "$24$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$5! = 120$ त सीधा लाइन (Linear row) मा राख्ने तरिका हो।",
        en: "$5! = 120$ applies to linear seating, not circular tables without fixed reference seats.",
      },
      b: {
        ne: "$5!/2 = 60$ घडीको दिशा र उल्टो दिशा समान मान्दा (जस्तै हारमा मोती गाँस्दा) मात्र आउँछ।",
        en: "$(n-1)!/2$ or $60$ assumes reflection symmetry like a flipped necklace ($12$), not distinct seats ($24$).",
      },
      c: {
        ne: "१२ त माला/गहनामा पल्टाएर उस्तै देखिने हार विन्यास $\\frac{(5-1)!}{2}$ हो; विद्यार्थी टेबुलमा दायाँ–बायाँ फरक हुन्छ।",
        en: "$(5-1)!/2 = 12$ counts flippable necklaces, whereas seated people distinguish clockwise vs counterclockwise.",
      },
    },
    explanation: {
      ne: "गोलाकार क्रमचय सूत्र $(n-1)!$ अनुसार $n = 5$ को लागि $(5-1)! = 4! = \\mathbf{24}$ तरिका हुन्छन्।",
      en: "Circular permutations around a table equal $(n - 1)! = 4! = \\mathbf{24}$.",
    },
  },
  {
    nodeCode: "c12-mat-geo-vectors",
    title: "Wave 41 NEB 12 Set 3 #10 — Eccentricity of standard ellipse x^2/25 + y^2/16 = 1",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "maths", "conic-sections", "ellipse"],
    ne: "दीर्घवृत्त (Ellipse) $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ को उत्केन्द्रता (Eccentricity $e$) कति हुन्छ?",
    en: "What is the eccentricity $e$ of the ellipse $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$?",
    options: [
      optText("a", "$\\frac{3}{5}$", "$\\frac{3}{5}$"),
      optText("b", "$\\frac{4}{5}$", "$\\frac{4}{5}$"),
      optText("c", "$\\frac{5}{4}$", "$\\frac{5}{4}$"),
      optText("d", "$\\frac{\\sqrt{41}}{5}$", "$\\frac{\\sqrt{41}}{5}$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$\\frac{4}{5} = \\frac{b}{a}$ अनुपात मात्र हो, $c = \\sqrt{a^2 - b^2} = 3$ बाट $e = 3/5$ आउँछ।",
        en: "$4/5$ is $b/a$, not $\\sqrt{1 - b^2/a^2}$.",
      },
      c: {
        ne: "दीर्घवृत्तको उत्केन्द्रता सधैं $0 < e < 1$ हुन्छ; $1$ भन्दा ठुलो मान अतिपरवलय (Hyperbola) को हुन्छ।",
        en: "An ellipse always has $e < 1$, whereas $5/4 > 1$ belongs to a hyperbola.",
      },
      d: {
        ne: "$\\sqrt{a^2 + b^2}/a = \\frac{\\sqrt{41}}{5}$ त हाइपरबोलाको सूत्र हो, दीर्घवृत्तको होइन।",
        en: "$\\sqrt{a^2+b^2}/a$ is the eccentricity formula for a hyperbola.",
      },
    },
    explanation: {
      ne: "$a^2 = 25, b^2 = 16$ का लागि $e = \\sqrt{1 - \\frac{b^2}{a^2}} = \\sqrt{1 - \\frac{16}{25}} = \\sqrt{\\frac{9}{25}} = \\mathbf{\\frac{3}{5}}$।",
      en: "With $a^2=25$ and $b^2=16$, $e = \\sqrt{1 - 16/25} = \\mathbf{3/5}$.",
    },
  },
  {
    nodeCode: "c12-mat-calculus",
    title: "Wave 41 NEB 12 Set 3 #11 — Definite integral evaluation of 3x^2 from 0 to 2",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "maths", "calculus", "integration"],
    ne: "निश्चित समाकलन (Definite Integral) $\\int_0^2 3x^2\\,dx$ को मान कति हुन्छ?",
    en: "Evaluate the definite integral $\\int_0^2 3x^2\\,dx$.",
    options: [
      optText("a", "$6$", "$6$"),
      optText("b", "$8$", "$8$"),
      optText("c", "$12$", "$12$"),
      optText("d", "$4$", "$4$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "अवकलन $6x$ होइन, समाकलन $x^3$ मा सीमा राख्नुपर्छ।",
        en: "Do not differentiate ($6x$); integrate to $x^3$.",
      },
      c: {
        ne: "उपल्लो सीमा २ राख्दा $3(2)^2 = 12$ समाकल्य फलनको मान मात्र हो।",
        en: "$12$ is merely the integrand $3x^2$ evaluated at $x=2$.",
      },
      d: {
        ne: "$2^3 - 0^3 = 8$ हुन्छ, ४ होइन।",
        en: "$2^3 = 8$, not $4$.",
      },
    },
    explanation: {
      ne: "$\\int_0^2 3x^2\\,dx = \\left[x^3\\right]_0^2 = 2^3 - 0^3 = \\mathbf{8}$।",
      en: "$\\int_0^2 3x^2\\,dx = [x^3]_0^2 = 8 - 0 = \\mathbf{8}$.",
    },
  },
  {
    nodeCode: "c12-mat-calculus",
    title: "Wave 41 NEB 12 Set 3 #12 — Integrating Factor of first-order linear ODE",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "maths", "differential-equations"],
    ne: "प्रथम कोटिको रैखिक अवकल समीकरण $\\frac{dy}{dx} + \\frac{2}{x}y = x$ ($x > 0$) को समाकलन गुणक (Integrating Factor — IF) कुन हो?",
    en: "Find the Integrating Factor (IF) for the first-order linear differential equation $\\frac{dy}{dx} + \\frac{2}{x}y = x$ ($x > 0$).",
    options: [
      optText("a", "$2x$", "$2x$"),
      optText("b", "$\\ln(x^2)$", "$\\ln(x^2)$"),
      optText("c", "$x^2$", "$x^2$"),
      optText("d", "$e^{2x}$", "$e^{2x}$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$e^{2\\ln x} = e^{\\ln(x^2)} = x^2$ हुन्छ, $2x$ होइन।",
        en: "$e^{2\\ln x}$ simplifies to $x^2$, not $2x$.",
      },
      b: {
        ne: "$\\ln(x^2)$ त $e$ को घाताङ्क $\\int P\\,dx$ मात्र हो, $e^{\\int P\\,dx}$ होइन।",
        en: "$\\ln(x^2)$ omits the exponential $e^{(\\cdot)}$ step.",
      },
      d: {
        ne: "$e^{2x}$ त जब $P(x) = 2$ स्थिर हुन्छ तब मात्र आउँछ, $\\frac{2}{x}$ हुँदा होइन।",
        en: "$e^{2x}$ corresponds to constant $P(x) = 2$, not $2/x$.",
      },
    },
    explanation: {
      ne: "$P(x) = \\frac{2}{x}$ हुँदा $IF = e^{\\int \\frac{2}{x}dx} = e^{2\\ln x} = e^{\\ln x^2} = \\mathbf{x^2}$।",
      en: "With $P(x) = 2/x$, $\\text{IF} = e^{\\int (2/x)\\,dx} = e^{\\ln(x^2)} = \\mathbf{x^2}$.",
    },
  },

  // ── Class 12 Biology (13–16: a,b,c,d) ────────────────────────────────────────────────────
  {
    nodeCode: "c12-bio-botany",
    title: "Wave 41 NEB 12 Set 3 #13 — DNA Ligase joining Okazaki fragments on lagging strand",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "biology", "genetics", "dna-replication"],
    ne: "DNA प्रतिकृति (Replication) का क्रममा पछाडि पर्ने लड़ी (Lagging Strand) मा बनेका खण्डित 'ओकाजाकी खण्ड (Okazaki Fragments)' हरूलाई एकआपसमा जोड्ने इन्जाइम कुन हो?",
    en: "During semi-conservative DNA replication, which enzyme seals the nicks between Okazaki fragments on the lagging strand?",
    options: [
      optText("a", "DNA लाइगेज (DNA Ligase)", "DNA Ligase"),
      optText("b", "DNA हेलिकेज (DNA Helicase)", "DNA Helicase"),
      optText("c", "टोपोआइसोमेरेज (Topoisomerase)", "Topoisomerase"),
      optText("d", "RNA प्राइमेज (Primase)", "Primase"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "हेलिकेजले दुई DNA लड़ीबीचको हाइड्रोजन बन्ध खोल्ने (Unzip) काम गर्छ।",
        en: "Helicase unwinds the double helix ahead of the replication fork.",
      },
      c: {
        ne: "टोपोआइसोमेरेजले DNA खुल्दा बन्ने सुपरकोइलिङ तनाव (Supercoiling) हटाउँछ।",
        en: "Topoisomerase relieves supercoiling tension ahead of the fork.",
      },
      d: {
        ne: "प्राइमेजले न्युक्लियोटाइड थप्न सुरुवाती सानो RNA प्राइमर बनाउँछ।",
        en: "Primase synthesizes short RNA primers to initiate synthesis.",
      },
    },
    explanation: {
      ne: "**DNA Ligase** ('Molecular Glue') ले ओकाजाकी खण्डहरूबीच फस्फोडाइएस्टर बन्ध बनाएर निरन्तर लड़ी पूरा गर्छ।",
      en: "**DNA Ligase** catalyzes phosphodiester bonds between adjacent Okazaki fragments on the lagging strand.",
    },
  },
  {
    nodeCode: "c12-bio-botany",
    title: "Wave 41 NEB 12 Set 3 #14 — Ethylene gaseous phytohormone fruit ripening",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "biology", "botany", "plant-hormones"],
    ne: "वनस्पति हर्मोनहरूमध्ये कुन एकमात्र ग्याँसयुक्त फाइटोहर्मोन (Gaseous Phytohormone) हो जसले मुख्यतः फल पकाउन (Fruit Ripening) र सेनेसेन्समा भूमिका खेल्छ?",
    en: "Which plant growth regulator is the sole gaseous phytohormone primarily famous for promoting fruit ripening?",
    options: [
      optText("a", "अक्सिन (Auxin — IAA)", "Auxin (IAA)"),
      optText("b", "इथिलिन (Ethylene — $\\text{C}_2\\text{H}_4$)", "Ethylene ($\\text{C}_2\\text{H}_4$)"),
      optText("c", "जिबरेलिन (Gibberellic Acid)", "Gibberellic Acid ($\\text{GA}_3$)"),
      optText("d", "साइटोकाइनिन (Cytokinin)", "Cytokinin"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "अक्सिन शिखर प्रमुखता (Apical Dominance) र जरा विकासमा सघाउने तरल/ठोस हर्मोन हो।",
        en: "Auxin regulates apical dominance and root initiation.",
      },
      c: {
        ne: "जिबरेलिनले काण्डको लम्बाइ (Bolting) र बीउ अङ्कुरणमा मद्दत गर्छ।",
        en: "Gibberellins promote stem elongation and seed germination.",
      },
      d: {
        ne: "साइटोकाइनिनले कोष विभाजन (Cytokinesis) र बुढ्यौली ढिलो (Richmond-Lang effect) गराउँछ।",
        en: "Cytokinins stimulate cell division and delay leaf senescence.",
      },
    },
    explanation: {
      ne: "**इथिलिन ($\\text{C}_2\\text{H}_4$)** ग्याँस अवस्थामा पाइने प्राकृतिक हर्मोन हो जसले श्वासप्रश्वास (Climacteric rise) बढाई फल पकाउँछ।",
      en: "**Ethylene** is a gaseous plant hormone triggering climacteric respiration and rapid **fruit ripening**.",
    },
  },
  {
    nodeCode: "c12-bio-zoology",
    title: "Wave 41 NEB 12 Set 3 #15 — Pancreatic Islets Alpha Glucagon vs Beta Insulin",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "biology", "endocrinology"],
    ne: "मानव अग्न्याशय (Pancreas) को आइसलेट्स अफ ल्याङ्गरह्यान्समा रहेका बिटा कोष ($\\beta$-cells) र अल्फा कोष ($\\alpha$-cells) बाट स्रावित हुने हर्मोन जोडी क्रमशः कुन हो?",
    en: "Which pair of hormones is secreted respectively by $\\beta$-cells and $\\alpha$-cells of the Pancreatic Islets of Langerhans?",
    options: [
      optText("a", "थाइरोक्सिन र क्याल्सिटोनिन", "Thyroxine and Calcitonin"),
      optText("b", "एड्रेनालिन र कोर्टिसोल", "Adrenaline and Cortisol"),
      optText(
        "c",
        "इन्सुलिन (रगतमा ग्लुकोज घटाउने) र ग्लुकागोन (रगतमा ग्लुकोज बढाउने)",
        "Insulin (lowers blood glucose) and Glucagon (raises blood glucose)",
      ),
      optText("d", "अक्सिटोसिन र भ्यासोप्रेसिन", "Oxytocin and Vasopressin"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "थाइरोक्सिन र क्याल्सिटोनिन थाइरोइड ग्रन्थिबाट स्रावित हुन्छन्।",
        en: "Thyroxine and Calcitonin come from the Thyroid gland.",
      },
      b: {
        ne: "एड्रेनालिन र कोर्टिसोल एड्रेनल ग्रन्थिबाट निस्कन्छन्।",
        en: "Adrenaline and Cortisol originate in the Adrenal glands.",
      },
      d: {
        ne: "अक्सिटोसिन र भ्यासोप्रेसिन (ADH) हाइपोथ्यालामसमा बनेर पोस्टेरियर पिट्युटरीबाट स्रावित हुन्छन्।",
        en: "Oxytocin and ADH are released by the Posterior Pituitary.",
      },
    },
    explanation: {
      ne: "$\\beta$-कोषबाट स्रावित **इन्सुलिन** ले ग्लाइकोजेनेसिसद्वारा सुगर घटाउँछ र $\\alpha$-कोषबाट स्रावित **ग्लुकागोन** ले ग्लाइकोजिनोलाइसिसद्वारा सुगर बढाउँछ।",
      en: "Beta cells secrete **Insulin** (hypoglycemic), while Alpha cells secrete **Glucagon** (hyperglycemic) to maintain glucose homeostasis.",
    },
  },
  {
    nodeCode: "c12-bio-zoology",
    title: "Wave 41 NEB 12 Set 3 #16 — O-negative universal red-cell donor immunology",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "biology", "blood-groups", "immunology"],
    ne: "रातो रक्तकोष (RBC) आधानको दृष्टिले किन **O-नेगेटिभ (`O-`)** रक्त समूहलाई 'सार्वत्रिक दाता (Universal Donor)' मानिन्छ?",
    en: "Immunologically, why is blood group **O-negative (`O-`)** regarded as the Universal Red Blood Cell Donor?",
    options: [
      optText(
        "a",
        "यसको रातो रक्तकोषमा A र B एन्टिजेन दुवै प्रशस्त हुन्छन्",
        "Its RBCs express both A and B surface antigens",
      ),
      optText("b", "यो रगतमा प्लाज्मा एन्टिबडी शून्य हुन्छन्", "Its plasma lacks all antibodies completely"),
      optText("c", "यसको RBC सतहमा Rh-पोजिटिभ D एन्टिजेन उच्च हुन्छ", "Its RBCs carry the Rh D antigen"),
      optText(
        "d",
        "यसको RBC सतहमा A, B र Rh(D) कुनै पनि एन्टिजेन नहुने भएकाले प्रापकको एन्टिबडीसँग एग्लुटिनेसन (Clumping) हुँदैन",
        "Its RBCs lack A, B, and Rh(D) surface antigens, preventing agglutination by recipient antibodies",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "A र B दुवै एन्टिजेन हुने समूह `AB+` हो जुन सार्वत्रिक ग्राही (Universal Recipient) हुन्छ।",
        en: "`AB+` carries A, B, and Rh antigens, making it the universal recipient instead.",
      },
      b: {
        ne: "`O` समूहको प्लाज्मामा एन्टी–A र एन्टी–B दुवै एन्टिबडी हुन्छन्, तर Packed RBC दिँदा दाताको RBC मा एन्टिजेन नहुनु निर्णायक हुन्छ।",
        en: "Type O plasma actually contains both anti-A and anti-B antibodies; compatibility holds for washed/packed RBCs.",
      },
      c: {
        ne: "Rh-नेगेटिभ (`-`) भन्नाले नै RBC मा D एन्टिजेन नहुनु हो।",
        en: "Rh-negative specifically denotes absence of the Rh(D) antigen.",
      },
    },
    explanation: {
      ne: "**O-नेगेटिभ RBC** को झिल्लीमा **A, B वा Rh(D) एन्टिजेन शून्य** हुने हुँदा कुनै पनि रक्त समूहको व्यक्तिमा आकस्मिक रक्तस्राव रोक्न सकिन्छ।",
      en: "Lacking **A, B, and D antigens**, **O-negative RBCs** avoid triggering agglutination in emergency transfusions.",
    },
  },

  // ── Class 12 Computer Science (17–20: c,d,a,b) ──────────────────────────────────────────
  {
    nodeCode: "c12-comp-dbms-net",
    title: "Wave 41 NEB 12 Set 3 #17 — Third Normal Form (3NF) transitive dependency removal",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "computer", "dbms", "normalization"],
    ne: "डेटाबेस सामान्यीकरण (Normalization) मा तालिका २NF मा हुनुका साथै सबै गैर–प्रमुख विशेषताहरू (Non-key Attributes) आपसमा निर्भर नहुनु (No Transitive Dependency) कुन रूप हो?",
    en: "In relational database normalization, eliminating transitive dependencies between non-key attributes (while already in 2NF) satisfies which normal form?",
    options: [
      optText("a", "प्रथम सामान्य रूप (1NF — Atomic values)", "First Normal Form (1NF)"),
      optText("b", "द्वितीय सामान्य रूप (2NF — Partial dependency removal)", "Second Normal Form (2NF)"),
      optText("c", "तृतीय सामान्य रूप (3NF — Transitive dependency removal)", "Third Normal Form (3NF)"),
      optText("d", "असामान्यीकृत तालिका (Unnormalized Form)", "Unnormalized Form (0NF)"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "1NF ले केवल दोहोरिएका समूह र बहु–मान (Repeating groups) हटाई आणविक मान (Atomic values) राख्छ।",
        en: "1NF only ensures atomic column values without repeating groups.",
      },
      b: {
        ne: "2NF ले कम्पोजिट प्राइमरी कीको आंशिक निर्भरता (Partial Functional Dependency) मात्र हटाउँछ।",
        en: "2NF eliminates partial dependencies on composite primary keys.",
      },
      d: {
        ne: "0NF मा कुनै सामान्यीकरण नियम लागू गरिएको हुँदैन।",
        en: "0NF represents raw unnormalized data.",
      },
    },
    explanation: {
      ne: "**3NF** ले गैर–की विशेषताहरू केवल Primary Key मा मात्र पूर्ण निर्भर रहने (Transitive Dependency $A \\to B \\to C$ नहुने) ग्यारेन्टी गर्छ।",
      en: "**3NF** removes **transitive dependencies** so every non-key column depends on the key, the whole key, and nothing but the key.",
    },
  },
  {
    nodeCode: "c12-comp-dbms-net",
    title: "Wave 41 NEB 12 Set 3 #18 — Transport Layer TCP 3-way handshake vs UDP",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "computer", "networking", "tcp-udp"],
    ne: "TCP/IP मोडेलको Transport Layer मा **TCP** र **UDP** बीचको मुख्य भिन्नता के हो?",
    en: "At the Transport Layer of TCP/IP, what primarily separates **TCP** from **UDP**?",
    options: [
      optText(
        "a",
        "UDP जडान–उन्मुख र सुस्त छ भने TCP जडानरहित छ",
        "UDP is connection-oriented and slower while TCP is connectionless",
      ),
      optText(
        "b",
        "TCP ले मात्र IP ठेगाना प्रयोग गर्छ, पोर्ट नम्बर प्रयोग गर्दैन",
        "TCP omits port numbers completely",
      ),
      optText(
        "c",
        "UDP ले डेटा प्याकेटको क्रम र डेलिभरी ग्यारेन्टी गर्छ",
        "UDP guarantees ordered packet delivery with ACKs",
      ),
      optText(
        "d",
        "TCP जडान–उन्मुख, त्रुटि–जाँच र विश्वसनीय (Reliable) प्रोटोकल हो भने UDP जडानरहित तर छिटो (Low-latency) प्रोटोकल हो",
        "TCP is connection-oriented and reliable (ACK/retransmission), whereas UDP is connectionless and low-latency",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "यो ठ्याक्कै उल्टो छ: TCP जडान–उन्मुख (3-way handshake) र UDP जडानरहित हो।",
        en: "Roles are reversed: TCP establishes connections via 3-way handshake; UDP is connectionless.",
      },
      b: {
        ne: "TCP र UDP दुवैले ट्रान्सपोर्ट लेयरमा पोर्ट नम्बर (`80, 443, 53`, आदि) प्रयोग गर्छन्।",
        en: "Both TCP and UDP multiplex applications via port numbers.",
      },
      c: {
        ne: "रिसिप्ट ACK र हराएको प्याकेट पुनः पठाउने ग्यारेन्टी TCP मा हुन्छ, UDP (जस्तै भिडियो स्ट्रिमिङ/DNS) मा होइन।",
        en: "Guaranteed ordering and retransmission belong to TCP, not UDP.",
      },
    },
    explanation: {
      ne: "**TCP** (HTTP/HTTPS, SMTP) ले विश्वसनीय डेलिभरी सुनिश्चित गर्छ भने **UDP** (VoIP, live streaming) ले न्यूनतम ढिलाइ (Low overhead) दिन्छ।",
      en: "**TCP** guarantees ordered, error-free delivery; **UDP** trades reliability guarantees for minimal overhead in real-time traffic.",
    },
  },
  {
    nodeCode: "c12-comp-c-oop",
    title: "Wave 41 NEB 12 Set 3 #19 — OOP Encapsulation vs Polymorphism definition",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "computer", "oop", "polymorphism"],
    ne: "Object-Oriented Programming (OOP) मा एउटै फंक्सन वा अपरेटर नामले फरक–फरक कक्षा (Class) वा आर्गुमेन्ट अनुसार फरक व्यवहार देखाउने गुणलाई के भनिन्छ?",
    en: "In Object-Oriented Programming (OOP), which pillar enables the same interface or function name to behave differently across distinct types or arguments?",
    options: [
      optText(
        "a",
        "बहुरूपता (Polymorphism — जस्तै Method Overloading / Overriding)",
        "Polymorphism (e.g., Method Overloading & Overriding)",
      ),
      optText("b", "तथ्य संकुचन (Encapsulation alone)", "Encapsulation alone"),
      optText("c", "गार्बेज कलेक्सन (Garbage Collection)", "Garbage Collection"),
      optText("d", "लिङ्कर (Linker error)", "Static Linker Binding only"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "Encapsulation ले डेटा (variables) र विधिलाई एउटै Class भित्र बाँधेर बाह्य प्रत्यक्ष पहुँचबाट सुरक्षा गर्छ।",
        en: "Encapsulation bundles data and methods while restricting direct access via private visibility.",
      },
      c: {
        ne: "Garbage collection स्मृति (Heap memory) सफाइ प्रणाली हो।",
        en: "Garbage collection handles automatic memory reclamation.",
      },
      d: {
        ne: "लिङ्कर कम्पाइलेसन चरणको उपकरण हो, OOP अवधारणा होइन।",
        en: "Linking is a build phase, not an OOP pillar.",
      },
    },
    explanation: {
      ne: "**Polymorphism** ('Many forms') ले Compile-time (Overloading) वा Runtime (`virtual` Method Overriding) मार्फत एउटै नामलाई बहु–व्यवहार दिन्छ।",
      en: "**Polymorphism** ('many forms') supports function/operator overloading and dynamic method overriding through shared interfaces.",
    },
  },
  {
    nodeCode: "c12-comp-c-oop",
    title: "Wave 41 NEB 12 Set 3 #20 — C pointer swap passing addresses",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "computer", "c-programming", "pointers"],
    ne: "C भाषामा दुई रिएबल `a` र `b` को मान अर्को फंक्सन `swap()` बाट साट्न (Call by Reference) फंक्सन कल गर्दा के पठाउनुपर्छ?",
    en: "To permanently swap two integers `a` and `b` using a helper function `void swap(int *x, int *y)` in C (Call by Reference), how must it be called?",
    options: [
      optText("a", "`swap(a, b);` (मान मात्र पठाएर)", "`swap(a, b);` (pass by value)"),
      optText(
        "b",
        "`swap(&a, &b);` (मेमोरी ठेगाना/पोइन्टर पठाएर)",
        "`swap(&a, &b);` (passing memory addresses)",
      ),
      optText("c", "`swap(*a, *b);`", "`swap(*a, *b);`"),
      optText("d", "`swap(int a, int b);`", "`swap(int a, int b);`"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`swap(a, b)` ले मानको प्रतिलिपि (Call by Value) मात्र पठाउँछ र मुख्य `a, b` बदलिँदैन।",
        en: "Passing `a, b` sends copies by value without modifying original variables.",
      },
      c: {
        ne: "`a, b` साधारण `int` हुँदा `*a` डिरेफरेन्स गर्न मिल्दैन।",
        en: "Dereferencing non-pointer integers `*a` fails compilation.",
      },
      d: {
        ne: "फंक्सन कल गर्दा डेटा टाइप `int` लेखिँदैन।",
        en: "Type keywords cannot appear inside function call arguments.",
      },
    },
    explanation: {
      ne: "ठेगाना अपरेटर **`&a, &b`** पठाउँदा `swap` फंक्सनले वास्तविक मेमोरी स्थानमा रहेका मान साट्न सक्छ।",
      en: "Passing addresses **`swap(&a, &b)`** lets the `int *` parameters dereference and mutate original memory.",
    },
  },

  // ── Class 12 Accountancy & Economics (21–24: b,c,d,a) ───────────────────────────────────
  {
    nodeCode: "c12-acc-company",
    title: "Wave 41 NEB 12 Set 3 #21 — Capital Reserve transfer on reissue of forfeited shares",
    difficulty: 2,
    marks: 1,
    tags: ["neb-12", "accountancy", "company-accounts", "share-forfeiture"],
    ne: "जफत गरिएका सेयरहरू (Forfeited Shares) पुनः निष्कासन (Reissue) गरिसकेपछि 'Share Forfeited Account' मा बचेको खुद नाफा रकम कुन खातामा स्थानान्तरण गरिन्छ?",
    en: "After reissuing forfeited equity shares, where is the remaining credit balance in the 'Share Forfeiture Account' transferred?",
    options: [
      optText("a", "सामान्य बिक्री आम्दानी (Sales Revenue A/c)", "Sales Revenue Account"),
      optText("b", "पूँजीगत जगेडा खाता (Capital Reserve Account)", "Capital Reserve Account"),
      optText("c", "अस्थायी उचन्ती खाता (Suspense Account)", "Suspense Account"),
      optText("d", "विविध देनदार खाता (Sundry Debtors Account)", "Sundry Debtors Account"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "सेयर जफतीबाट भएको लाभ नियमित व्यापारिक बिक्री आम्दानी होइन, पूँजीगत लाभ हो।",
        en: "Gains from share forfeiture are capital gains, not operating revenue.",
      },
      c: {
        ne: "Suspense A/c केवल सन्तुलन परीक्षण नमिल्दा अस्थायी रूपमा प्रयोग हुन्छ।",
        en: "Suspense handles temporary trial-balance discrepancies, not capital gains.",
      },
      d: {
        ne: "देनदार उधारो बिक्रीका ग्राहक हुन्, सेयर पूँजी जगेडा होइनन्।",
        en: "Debtors track trade receivables.",
      },
    },
    explanation: {
      ne: "जफत रकमबाट पुनः निष्कासन छुट कटाएपछि बाँकी रहने शुद्ध लाभ पूँजीगत प्रकृतिको हुने हुँदा **Capital Reserve A/c** क्रेडिट गरिन्छ।",
      en: "Net surplus left in Share Forfeiture after absorbing reissue discount is a capital gain transferred to **Capital Reserve A/c**.",
    },
  },
  {
    nodeCode: "c12-acc-cost",
    title: "Wave 41 NEB 12 Set 3 #22 — Economic Order Quantity (EOQ) numerical",
    difficulty: 3,
    marks: 1,
    tags: ["neb-12", "accountancy", "cost-accounting", "eoq"],
    ne: "कुनै उद्योगको वार्षिक कच्चा पदार्थ माग ($A$) $= 800$ एकाइ, प्रति अर्डर लागत ($O$) $= रु.\\ 25$ र प्रति एकाइ वार्षिक भण्डारण लागत ($C$) $= रु.\\ 4$ छ भने मितव्ययी आदेश परिमाण ($EOQ$) कति हुन्छ?",
    en: "For a factory with annual demand $A = 800$ units, ordering cost $O = \\text{Rs. } 25$/order, and annual carrying cost $C = \\text{Rs. } 4$/unit, find the Economic Order Quantity ($EOQ$).",
    options: [
      optText("a", "$50$ एकाइ", "$50$ units"),
      optText("b", "$200$ एकाइ", "$200$ units"),
      optText("c", "$100$ एकाइ", "$100$ units"),
      optText("d", "$400$ एकाइ", "$400$ units"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$EOQ = \\sqrt{\\frac{2AO}{C}} = \\sqrt{10000} = 100$ हुन्छ, ५० होइन।",
        en: "$\\sqrt{10,000} = 100$, not $50$.",
      },
      b: {
        ne: "$200$ त गुणनफलमा भण्डारण लागत $4$ ले भाग गर्न छुटाउँदा ($\\sqrt{40000}$) आउँछ।",
        en: "$200$ skips dividing by carrying cost $C = 4$.",
      },
      d: {
        ne: "$400$ वर्गमूल नलिँदा वा गलत हर प्रयोग गर्दा आउने मान हो।",
        en: "$400$ overstates the balanced order lot size.",
      },
    },
    explanation: {
      ne: "$EOQ = \\sqrt{\\frac{2AO}{C}} = \\sqrt{\\frac{2 \\times 800 \\times 25}{4}} = \\sqrt{10,000} = \\mathbf{100}$ एकाइ।",
      en: "$EOQ = \\sqrt{\\frac{2 \\times 800 \\times 25}{4}} = \\sqrt{10,000} = \\mathbf{100\\text{ units}}$.",
    },
  },
  {
    nodeCode: "c12-eco-market",
    title: "Wave 41 NEB 12 Set 3 #23 — Short-run shut-down condition under Perfect Competition",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "economics", "market-structure", "perfect-competition"],
    ne: "पूर्ण प्रतिस्पर्धा बजारमा अल्पकालीन अवधिमा एउटा फर्म कुन बिन्दु (Shut-down Point) भन्दा तल मूल्य झरेमा उत्पादन पूर्ण रूपले बन्द गर्न बाध्य हुन्छ?",
    en: "In Perfect Competition, below what critical threshold (the Short-Run Shut-Down Point) should a firm cease production immediately?",
    options: [
      optText(
        "a",
        "मूल्य $P$ औसत कुल लागत ($ATC$) भन्दा कम हुनासाथ",
        "As soon as price $P$ drops slightly below $ATC$",
      ),
      optText("b", "जब सीमान्त लागत $MC$ शून्य हुन्छ", "Whenever Marginal Cost reaches zero"),
      optText("c", "जब स्थिर लागत (TFC) शून्य हुन्छ", "When Total Fixed Cost is zero"),
      optText(
        "d",
        "जब बजार मूल्य $P$ न्यूनतम औसत परिवर्तनशील लागत ($\\min AVC$) भन्दा कम हुन्छ",
        "When price $P$ falls below minimum Average Variable Cost ($P < \\min AVC$)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "यदि $AVC < P < ATC$ छ भने फर्मले परिवर्तनशील लागत उठाएर केही स्थिर लागत (TFC) घटाउने हुँदा अल्पकालमा उत्पादन जारी राख्छ।",
        en: "If $AVC \\le P < ATC$, staying open still covers variable costs and reduces fixed losses.",
      },
      b: {
        ne: "नाफा अधिकतमीकरण $P = MC$ (जहाँ $MC$ बढ्दो हुन्छ) मा हुन्छ, $MC=0$ मा होइन।",
        en: "Profit maximization sets $P = MC$ on the rising segment.",
      },
      c: {
        ne: "अल्पकालमा स्थिर लागत (जस्तै कारखाना भाडा) उत्पादन बन्द गरे पनि तिर्नैपर्छ।",
        en: "Fixed costs remain sunk in the short run even at zero output.",
      },
    },
    explanation: {
      ne: "जब मूल्यले प्रति एकाइ परिवर्तनशील ज्याला/कच्चा पदार्थ खर्च (**$\\min AVC$**) समेत नधान्ने ($P < AVC$) हुन्छ, तब फर्म बन्द गर्नु नै न्यूनतम नोक्सानी विकल्प हो।",
      en: "If revenue fails to even cover variable inputs (**$P < \\min AVC$**), shutting down limits losses strictly to fixed costs.",
    },
  },
  {
    nodeCode: "c12-eco-macro",
    title: "Wave 41 NEB 12 Set 3 #24 — Keynesian investment multiplier from MPC",
    difficulty: 4,
    marks: 1,
    tags: ["neb-12", "economics", "macroeconomics", "multiplier"],
    ne: "केन्सियन अर्थशास्त्रमा यदि सीमान्त उपभोग प्रवृत्ति $MPC = 0.75$ छ भने लगानी गुणक (Investment Multiplier $k$) को मान कति हुन्छ?",
    en: "In Keynesian macroeconomics, if the Marginal Propensity to Consume is $MPC = 0.75$, what is the Investment Multiplier $k$?",
    options: [
      optText("a", "$4$", "$4$"),
      optText("b", "$1.33$", "$1.33$"),
      optText("c", "$0.25$", "$0.25$"),
      optText("d", "$2.5$", "$2.5$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$1 / 0.75 = 1.33$ सूत्र गलत छ; हरमा $1 - MPC$ (अर्थात् $MPS$) राखिन्छ।",
        en: "$1/MPC = 1.33$ forgets subtracting $MPC$ from $1$.",
      },
      c: {
        ne: "$0.25$ त सीमान्त बचत प्रवृत्ति ($MPS = 1 - 0.75$) मात्र हो, यसको व्युत्क्रम $k$ हो।",
        en: "$0.25$ is $MPS$; the multiplier is its reciprocal $1/MPS$.",
      },
      d: {
        ne: "$2.5$ तब हुन्छ जब $MPC = 0.6$ ($1/0.4$) हुन्छ।",
        en: "$k = 2.5$ holds when $MPC = 0.60$, not $0.75$.",
      },
    },
    explanation: {
      ne: "$k = \\frac{1}{1 - MPC} = \\frac{1}{1 - 0.75} = \\frac{1}{0.25} = \\mathbf{4}$।",
      en: "Multiplier $k = \\frac{1}{1 - MPC} = \\frac{1}{0.25} = \\mathbf{4}$.",
    },
  },
];

/**
 * Wave 41 Entrance & Loksewa Set 3 Question Bank (28 bilingual MCQs).
 * Distribution: 8 IOE, 10 CEE, 5 Loksewa/IQ, 5 CMAT/CSIT | 6 Easy, 12 Medium, 10 Hard | exact 7a / 7b / 7c / 7d.
 */
export const WAVE41_ENTRANCE_SET3_QUESTIONS: BankQuestionSpec[] = [
  // ── IOE BE Engineering (1–8: a,b,c,d,a,b,c,d) ───────────────────────────────────────────
  {
    nodeCode: "ent-ioe-physics",
    title: "Wave 41 Entrance Set 3 #1 — Parallel-series resistor network equivalent resistance",
    difficulty: 2,
    marks: 1,
    tags: ["entrance", "ioe", "physics", "circuits"],
    ne: "दुईवटा $6\\,\\Omega$ प्रतिरोधकलाई समानान्तर (Parallel) जोडी उक्त संयोजनलाई $7\\,\\Omega$ प्रतिरोधकसँग श्रृङ्खला (Series) मा जोड्दा कुल समतुल्य प्रतिरोध कति हुन्छ?",
    en: "Two $6\\,\\Omega$ resistors are connected in parallel, and this combination is placed in series with a $7\\,\\Omega$ resistor. Find the total equivalent resistance.",
    options: [
      optText("a", "$10\\,\\Omega$", "$10\\,\\Omega$"),
      optText("b", "$19\\,\\Omega$", "$19\\,\\Omega$"),
      optText("c", "$3\\,\\Omega$", "$3\\,\\Omega$"),
      optText("d", "$13\\,\\Omega$", "$13\\,\\Omega$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$6+6+7 = 19\\,\\Omega$ तीनैवटा श्रृङ्खलामा जोड्दा मात्र आउँछ।",
        en: "$19\\,\\Omega$ adds all three resistors in series.",
      },
      c: {
        ne: "$3\\,\\Omega$ त समानान्तर जोडीको मात्र प्रतिरोध हो, $7\\,\\Omega$ जोड्न छुटेको छ।",
        en: "$3\\,\\Omega$ ignores the series $7\\,\\Omega$ resistor.",
      },
      d: {
        ne: "$13\\,\\Omega$ एकमात्र $6\\,\\Omega$ र $7\\,\\Omega$ को योग हो।",
        en: "$13\\,\\Omega$ treats the parallel pair as a single $6\\,\\Omega$ branch.",
      },
    },
    explanation: {
      ne: "$R_{\\parallel} = \\frac{6 \\times 6}{6+6} = 3\\,\\Omega \\implies R_{\\text{eq}} = 3 + 7 = \\mathbf{10\\,\\Omega}$।",
      en: "Parallel pair yields $3\\,\\Omega$, plus $7\\,\\Omega$ in series equals **$\\mathbf{10\\,\\Omega}$**.",
    },
  },
  {
    nodeCode: "ent-ioe-physics",
    title: "Wave 41 Entrance Set 3 #2 — Simple pendulum period scaling with 4x length",
    difficulty: 3,
    marks: 1,
    tags: ["entrance", "ioe", "physics", "shm"],
    ne: "यदि साधारण लोलक (Simple Pendulum) को प्रभावकारी लम्बाइ ४ गुणा बढाइयो भने यसको दोलन अवधि (Time Period $T$) कति गुणा परिवर्तन हुन्छ?",
    en: "If the effective length of a simple pendulum is quadrupled ($4L$), by what factor does its time period $T$ change?",
    options: [
      optText("a", "$4$ गुणा", "$4$ times"),
      optText("b", "$2$ गुणा", "$2$ times"),
      optText("c", "अपरिवर्तित", "Unchanged"),
      optText("d", "आधा ($0.5$ गुणा)", "Halved ($0.5$ times)"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$T$ लम्बाइ $L$ सँग प्रत्यक्ष होइन वर्गमूल ($\\sqrt{L}$) सँग समानुपाती हुन्छ।",
        en: "$T \\propto \\sqrt{L}$, not $L^1$.",
      },
      c: {
        ne: "पिण्ड (Mass) बदल्दा $T$ अपरिवर्तित रहन्छ, लम्बाइ बदल्दा होइन।",
        en: "$T$ is independent of bob mass, not pendulum length.",
      },
      d: {
        ne: "लम्बाइ बढ्दा लोलक सुस्त भई अवधि बढ्छ, घट्दैन।",
        en: "Longer pendulums swing slower (larger period).",
      },
    },
    explanation: {
      ne: "$T = 2\\pi\\sqrt{\\frac{L}{g}} \\implies T' = 2\\pi\\sqrt{\\frac{4L}{g}} = \\mathbf{2T}$ (अर्थात् **२ गुणा**)।",
      en: "Since $T \\propto \\sqrt{L}$, $T' = \\sqrt{4}\\,T = \\mathbf{2T}$.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "Wave 41 Entrance Set 3 #3 — Bond angle compression among sp3 hydrides CH4, NH3, H2O",
    difficulty: 4,
    marks: 1,
    tags: ["entrance", "ioe", "chemistry", "vsepr"],
    ne: "तीनवटै केन्द्रीय परमाणुमा $sp^3$ संकरण भए तापनि $\\text{CH}_4$, $\\text{NH}_3$ र $\\text{H}_2\\text{O}$ बीच बन्ध कोण (Bond Angle) घट्ने सही क्रम र कारण के हो?",
    en: "Even though $\\text{CH}_4$, $\\text{NH}_3$, and $\\text{H}_2\\text{O}$ all feature $sp^3$ hybridization, what is their exact decreasing bond angle order and VSEPR cause?",
    options: [
      optText(
        "a",
        "$\\text{H}_2\\text{O} > \\text{NH}_3 > \\text{CH}_4$",
        "$\\text{H}_2\\text{O} > \\text{NH}_3 > \\text{CH}_4$",
      ),
      optText("b", "तीनवटैमा ठीक $109.5^\\circ$ बराबर हुन्छ", "All three share exact $109.5^\\circ$ angles"),
      optText(
        "c",
        "$\\text{CH}_4 (109.5^\\circ) > \\text{NH}_3 (107^\\circ) > \\text{H}_2\\text{O} (104.5^\\circ)$ — लोन–पेयर प्रतिकर्षण बढ्दै जाने भएकाले",
        "$\\text{CH}_4 (109.5^\\circ) > \\text{NH}_3 (107^\\circ) > \\text{H}_2\\text{O} (104.5^\\circ)$ due to rising lone-pair repulsion",
      ),
      optText(
        "d",
        "$\\text{NH}_3 > \\text{CH}_4 > \\text{H}_2\\text{O}$",
        "$\\text{NH}_3 > \\text{CH}_4 > \\text{H}_2\\text{O}$",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "अक्सिजनमा २ लोन–पेयर हुने भएकाले $\\text{H}_2\\text{O}$ को बन्ध कोण सबैभन्दा साँघुरो हुन्छ।",
        en: "Two lone pairs compress water's angle to the smallest value.",
      },
      b: {
        ne: "लोन–पेयर (lp–lp > lp–bp > bp–bp) ले बन्ध जोडीलाई भित्र धकेल्दा कोण घट्छ।",
        en: "Lone pairs exert stronger repulsion than bonding pairs, compressing bond angles.",
      },
      d: {
        ne: "$\\text{NH}_3$ मा १ लोन–पेयर भएकोले $\\text{CH}_4$ ($0$ लोन–पेयर) भन्दा कम हुन्छ।",
        en: "One lone pair in $\\text{NH}_3$ compresses its angle below tetrahedral $\\text{CH}_4$.",
      },
    },
    explanation: {
      ne: "लोन–पेयर सङ्ख्या क्रमशः $0, 1, 2$ बढ्दा `lp-bp` र `lp-lp` प्रतिकर्षणले कोण **$\\text{CH}_4 (109.5^\\circ) > \\text{NH}_3 (107^\\circ) > \\text{H}_2\\text{O} (104.5^\\circ)$** बन्छ।",
      en: "With $0$, $1$, and $2$ lone pairs respectively, VSEPR repulsion narrows bond angles: **$\\text{CH}_4 > \\text{NH}_3 > \\text{H}_2\\text{O}$**.",
    },
  },
  {
    nodeCode: "ent-ioe-chemistry",
    title: "Wave 41 Entrance Set 3 #4 — pH and pOH of 0.001 M HNO3 at 25C",
    difficulty: 3,
    marks: 1,
    tags: ["entrance", "ioe", "chemistry", "ph"],
    ne: "$25^\\circ\\text{C}$ मा $0.001\\text{ M}$ प्रबल अम्ल $\\text{HNO}_3$ घोलको $\\text{pH}$ र $\\text{pOH}$ मान क्रमशः कति हुन्छन्?",
    en: "What are the $\\text{pH}$ and $\\text{pOH}$ of an aqueous $0.001\\text{ M}$ $\\text{HNO}_3$ solution at $25^\\circ\\text{C}$?",
    options: [
      optText("a", "$\\text{pH} = 11,\\ \\text{pOH} = 3$", "$\\text{pH} = 11,\\ \\text{pOH} = 3$"),
      optText("b", "$\\text{pH} = 1,\\ \\text{pOH} = 13$", "$\\text{pH} = 1,\\ \\text{pOH} = 13$"),
      optText("c", "$\\text{pH} = 4,\\ \\text{pOH} = 10$", "$\\text{pH} = 4,\\ \\text{pOH} = 10$"),
      optText("d", "$\\text{pH} = 3,\\ \\text{pOH} = 11$", "$\\text{pH} = 3,\\ \\text{pOH} = 11$"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$\\text{HNO}_3$ अम्ल भएकोले $\\text{pH} < 7$ हुन्छ; $\\text{pH} = 11$ त क्षारको हुन्छ।",
        en: "An acid cannot have basic $\\text{pH} = 11$; you swapped $\\text{pH}$ and $\\text{pOH}$.",
      },
      b: {
        ne: "$\\text{pH} = 1$ त $0.1\\text{ M}$ घोलको लागि हुन्छ, $10^{-3}\\text{ M}$ को लागि होइन।",
        en: "$\\text{pH} = 1$ corresponds to $0.1\\text{ M}$, not $10^{-3}\\text{ M}$.",
      },
      c: {
        ne: "$0.001 = 10^{-3}$ मा घाताङ्क $-3$ हो, $-4$ होइन।",
        en: "$0.001 = 10^{-3}$, giving $\\text{pH} = 3$.",
      },
    },
    explanation: {
      ne: "$[\\text{H}^+] = 10^{-3}\\text{ M} \\implies \\text{pH} = -\\log(10^{-3}) = \\mathbf{3}$ र $\\text{pOH} = 14 - 3 = \\mathbf{11}$।",
      en: "$[\\text{H}^+] = 10^{-3}\\text{ M} \\implies \\text{pH} = \\mathbf{3}$ and $\\text{pOH} = 14 - 3 = \\mathbf{11}$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "Wave 41 Entrance Set 3 #5 — Sum of infinite geometric series",
    difficulty: 2,
    marks: 1,
    tags: ["entrance", "ioe", "maths", "series"],
    ne: "अनन्त गुणोत्तर श्रेणी (Infinite GP) $1 + \\frac{1}{3} + \\frac{1}{9} + \\frac{1}{27} + \\dots$ को कुल योगफल ($S_\\infty$) कति हुन्छ?",
    en: "Find the sum to infinity ($S_\\infty$) of the geometric series $1 + \\frac{1}{3} + \\frac{1}{9} + \\frac{1}{27} + \\dots$.",
    options: [
      optText("a", "$\\frac{3}{2}$", "$\\frac{3}{2}$"),
      optText("b", "$\\frac{2}{3}$", "$\\frac{2}{3}$"),
      optText("c", "$3$", "$3$"),
      optText("d", "$2$", "$2$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$1 - r = 2/3$ हर मात्र हो, व्युत्क्रम $\\frac{1}{1-r} = \\frac{3}{2}$ आउँछ।",
        en: "$2/3$ is $1 - r$; dividing $1$ by $2/3$ gives $3/2$.",
      },
      c: {
        ne: "$3$ त तब आउँछ जब $r = 2/3$ हुन्छ, यहाँ $r = 1/3$ छ।",
        en: "$3$ would require ratio $r = 2/3$.",
      },
      d: {
        ne: "$2$ त $1 + \\frac{1}{2} + \\frac{1}{4} + \\dots$ ($r=1/2$) को योगफल हो।",
        en: "$2$ is the infinite sum when $r = 1/2$.",
      },
    },
    explanation: {
      ne: "$|r| = \\frac{1}{3} < 1$ हुँदा $S_\\infty = \\frac{a}{1-r} = \\frac{1}{1 - 1/3} = \\mathbf{\\frac{3}{2}}$।",
      en: "$S_\\infty = \\frac{a}{1-r} = \\frac{1}{1 - 1/3} = \\mathbf{\\frac{3}{2}}$.",
    },
  },
  {
    nodeCode: "ent-ioe-maths",
    title: "Wave 41 Entrance Set 3 #6 — Area bounded under parabola y = x^2 from 0 to 3",
    difficulty: 4,
    marks: 1,
    tags: ["entrance", "ioe", "maths", "area-under-curve"],
    ne: "वक्र $y = x^2$, X-अक्ष र रेखाहरू $x = 0$ तथा $x = 3$ द्वारा घेरिएको क्षेत्रफल कति वर्ग एकाइ हुन्छ?",
    en: "Compute the area bounded by the parabola $y = x^2$, the $x$-axis, $x = 0$, and $x = 3$.",
    options: [
      optText("a", "$3$ वर्ग एकाइ", "$3$ sq. units"),
      optText("b", "$9$ वर्ग एकाइ", "$9$ sq. units"),
      optText("c", "$27$ वर्ग एकाइ", "$27$ sq. units"),
      optText("d", "$\\frac{9}{2}$ वर्ग एकाइ", "$\\frac{9}{2}$ sq. units"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$3$ समाकलन नगरी त्रुटिपूर्ण मान निकाल्दा मात्र आउँछ।",
        en: "$3$ omits the cubic antiderivative factor.",
      },
      c: {
        ne: "$3^3 = 27$ हो तर हरमा रहेको $3$ (`x^3 / 3`) ले भाग गर्न छुटेको छ।",
        en: "$27$ forgets dividing by $3$ in $\\frac{x^3}{3}$.",
      },
      d: {
        ne: "$9/2 = 4.5$ त त्रिभुज $y = x$ ($0$ देखि $3$) को क्षेत्रफल हो।",
        en: "$9/2$ is the area under the line $y = x$, not $y = x^2$.",
      },
    },
    explanation: {
      ne: "$A = \\int_0^3 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^3 = \\frac{27}{3} - 0 = \\mathbf{9}$ वर्ग एकाइ।",
      en: "$A = \\int_0^3 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^3 = \\frac{27}{3} = \\mathbf{9\\text{ sq. units}}$.",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "Wave 41 Entrance Set 3 #7 — Vocabulary antonym precision ('Ephemeral')",
    difficulty: 4,
    marks: 1,
    tags: ["entrance", "ioe", "english", "vocabulary"],
    ne: "दिइएको शब्द **EPHEMERAL** को ठीक विपरीतार्थी (Antonym) शब्द कुन हो?",
    en: "Choose the closest antonym for **EPHEMERAL**:",
    options: [
      optText("a", "Transient", "Transient"),
      optText("b", "Fleeting", "Fleeting"),
      optText("c", "Enduring", "Enduring"),
      optText("d", "Fragile", "Fragile"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`Transient` (क्षणिक) त `Ephemeral` को समानार्थी (Synonym) हो, विपरीतार्थी होइन।",
        en: "`Transient` is a direct synonym of `ephemeral`.",
      },
      b: {
        ne: "`Fleeting` (क्षणभङ्गुर) पनि `Ephemeral` कै समानार्थी हो।",
        en: "`Fleeting` likewise means short-lived (synonym).",
      },
      d: {
        ne: "`Fragile` को अर्थ कमजोर/फुट्ने खालको हुन्छ, समय अवधिको स्थायी विपरीतार्थ होइन।",
        en: "`Fragile` contrasts with sturdy, whereas `ephemeral` concerns duration.",
      },
    },
    explanation: {
      ne: "**Ephemeral** को अर्थ 'अल्पकालीन / क्षणिक' हुने हुँदा यसको ठीक विपरीत **Enduring** ('दीर्घस्थायी / दिगो') हुन्छ।",
      en: "**Ephemeral** means short-lived or momentary; its direct antonym is **Enduring** (lasting permanently).",
    },
  },
  {
    nodeCode: "ent-ioe-english",
    title: "Wave 41 Entrance Set 3 #8 — Inverted Third Conditional ('Had + S + V3')",
    difficulty: 5,
    marks: 1,
    tags: ["entrance", "ioe", "english", "conditionals"],
    ne: 'औपचारिक `If`-रहित Inverted Conditional वाक्य पूरा गर्नुहोस्: "________ the retaining wall earlier, the monsoon landslide would not have damaged the highway."',
    en: 'Complete the formal inverted conditional clause: "________ the retaining wall earlier, the monsoon landslide would not have damaged the highway."',
    options: [
      optText("a", "If engineers reinforce", "If engineers reinforce"),
      optText("b", "Were engineers reinforced", "Were engineers reinforced"),
      optText("c", "Should engineers reinforced", "Should engineers reinforced"),
      optText("d", "Had engineers reinforced", "Had engineers reinforced"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "मुख्य खण्ड `would not have damaged` (Type 3) सँग वर्तमान `reinforce` मिल्दैन।",
        en: "Type 3 main clause `would not have damaged` requires past perfect, not simple present.",
      },
      b: {
        ne: "`Were + S + V3` निस्क्रिय अर्थ दिन्छ र विगत पूर्णकाल `had + V3` जनाउँदैन।",
        en: "`Were engineers reinforced` makes engineers passive recipients and mismatches Type 3.",
      },
      c: {
        ne: "`Should` Type-1 अनिश्चित भविष्यका लागि V1 सँग आउँछ, विगतमा होइन।",
        en: "`Should` pairs with bare infinitive V1 for future Type 1 inversion.",
      },
    },
    explanation: {
      ne: "`If engineers had reinforced` को `If` हटाएर व्युत्क्रम (Inversion) गर्दा **`Had engineers reinforced`** हुन्छ।",
      en: "Omitting `If` in Type 3 inverts auxiliary `Had`: **`Had engineers reinforced ... would not have damaged`**.",
    },
  },

  // ── CEE Medical (9–18: b,c,d,a,b,c,d,a,b,c) ────────────────────────────────────────────
  {
    nodeCode: "ent-cee-zoology",
    title: "Wave 41 Entrance Set 3 #9 — Sinoatrial (SA) Node as natural heart pacemaker",
    difficulty: 2,
    marks: 1,
    tags: ["entrance", "cee", "zoology", "cardiology"],
    ne: "मानव मुटुमा विद्युतीय आवेग (Action Potential) स्वतः सुरु गरी मुटुको धड्कन गति तय गर्ने 'प्राकृतिक पेसमेकर (Natural Pacemaker)' कुन हो?",
    en: "Which specialized nodal tissue spontaneously generates rhythmic action potentials, acting as the heart's natural pacemaker?",
    options: [
      optText("a", "एट्रियोभेन्ट्रिकुलर नोड (AV Node)", "Atrioventricular (AV) Node"),
      optText(
        "b",
        "साइनोएट्रियल नोड (SA Node — दायाँ अलिन्दको माथिल्लो भित्तामा)",
        "Sinoatrial (SA) Node in the upper right atrium",
      ),
      optText("c", "बन्डल अफ हिज (Bundle of His)", "Bundle of His"),
      optText("d", "पुर्किन्जे फाइबर (Purkinje Fibers)", "Purkinje Fibers"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "AV Node ले आवेगलाई भेन्ट्रिकलमा पठाउनुअघि करिब ०.१ सेकेन्ड ढिलो (Delay) गर्छ, मूल पेसमेकर होइन।",
        en: "The AV node relays and delays impulses (~0.1 s); it serves only as a secondary backup.",
      },
      c: {
        ne: "Bundle of His सेप्टम हुँदै विद्युतीय सिग्नल तल पठाउने चालन तन्तु हो।",
        en: "The Bundle of His conducts impulses down the interventricular septum.",
      },
      d: {
        ne: "Purkinje Fibers ले आवेगलाई भेन्ट्रिकल मांसपेशीमा फैलाउँछन्।",
        en: "Purkinje fibers distribute excitation throughout ventricular myocardium.",
      },
    },
    explanation: {
      ne: "दायाँ अलिन्द (Right Atrium) माथिल्लो कुनामा रहेको **SA Node** ले सबैभन्दा छिटो (७०–७५ पटक/मिनेट) आवेग पैदा गर्ने हुँदा यही **प्राकृतिक पेसमेकर** हो।",
      en: "Positioned in the upper right atrium, the **SA Node** sets the fastest intrinsic firing rate (~72 bpm) as the natural pacemaker.",
    },
  },
  {
    nodeCode: "ent-cee-zoology",
    title: "Wave 41 Entrance Set 3 #10 — ADH Antidiuretic Hormone action in kidney nephron",
    difficulty: 3,
    marks: 1,
    tags: ["entrance", "cee", "zoology", "excretion"],
    ne: "शरीरमा पानीको कमी हुँदा पिट्युटरी ग्रन्थिबाट निस्कने ADH (Vasopressin) हर्मोनले मिर्गौलाको नेफ्रोनको कुन भागमा पानी पुनः अवशोषण (Water Reabsorption) बढाउँछ?",
    en: "During dehydration, where along the nephron does Antidiuretic Hormone (ADH / Vasopressin) increase facultative water reabsorption?",
    options: [
      optText("a", "ग्लोमेरुलस (Glomerulus)", "Glomerular capillaries"),
      optText("b", "बोम्यान क्याप्सुल (Bowman's Capsule)", "Bowman's Capsule"),
      optText(
        "c",
        "डिस्टल कन्भोलुटेड ट्युब्युल (DCT) र कलेक्टिङ डक्ट (Collecting Duct)",
        "Distal Convoluted Tubule (DCT) and Collecting Duct",
      ),
      optText(
        "d",
        "हेन्लेको लुपको आरोही खण्ड (Ascending Limb of Loop of Henle)",
        "Thick Ascending Limb of Loop of Henle",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "ग्लोमेरुलसमा अल्ट्राफिल्ट्रेसन हुन्छ, ADH द्वारा पानी पुनः अवशोषण होइन।",
        en: "Glomeruli carry out pressure ultrafiltration.",
      },
      b: {
        ne: "बोम्यान क्याप्सुलले निस्यन्दित तरल सङ्कलन मात्र गर्छ।",
        en: "Bowman's capsule merely receives glomerular filtrate.",
      },
      d: {
        ne: "हेन्लेको लुपको आरोही खण्ड पानीका लागि पूर्णतः अभेद्य (Impermeable to water) हुन्छ।",
        en: "The ascending limb is impermeable to water and actively pumps out salts.",
      },
    },
    explanation: {
      ne: "**ADH** ले **DCT र Collecting Duct** मा एक्कापोरिन (Aquaporin-2) पानी च्यानल खोली सान्द्र पिसाब (Hypertonic urine) बनाएर पानी जोगाउँछ।",
      en: "**ADH** inserts aquaporin channels in the **DCT and Collecting Duct**, conserving water and concentrating urine.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "Wave 41 Entrance Set 3 #11 — C4 Hatch-Slack cycle primary CO2 acceptor PEP",
    difficulty: 3,
    marks: 1,
    tags: ["entrance", "cee", "botany", "photosynthesis"],
    ne: "मकै र उखुजस्ता $C_4$ बोटबिरुवा (Kranz Anatomy) का मेसोफिल कोषमा $\\text{CO}_2$ को प्राथमिक ग्राहक (Primary Acceptor) कुन यौगिक हो?",
    en: "In mesophyll cells of $C_4$ plants (maize, sugarcane), which compound serves as the primary $\\text{CO}_2$ acceptor in the Hatch–Slack pathway?",
    options: [
      optText("a", "RuBP (5-कार्बन रिबुलोज बिसफस्फेट)", "RuBP (5C Ribulose-1,5-bisphosphate)"),
      optText("b", "OAA (4-कार्बन अक्ज्यालोएसिटिक अम्ल)", "OAA (4C Oxaloacetic Acid)"),
      optText("c", "पाइरुभिक अम्ल (Pyruvic Acid)", "Pyruvic Acid"),
      optText("d", "PEP (3-कार्बन फस्फोइनोलपाइरुभेट)", "PEP (3C Phosphoenolpyruvate)"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "RuBP मेसोफिलमा नभई बन्डल–सिथ कोषको क्याल्भिन ($C_3$) चक्रमा प्राथमिक ग्राहक हो।",
        en: "RuBP is the primary $\\text{CO}_2$ acceptor in $C_3$ plants and bundle-sheath cells, not $C_4$ mesophyll.",
      },
      b: {
        ne: "OAA (4C) त $\\text{CO}_2$ जोडिएपछि बन्ने **प्रथम स्थिर उत्पाद (First Stable Product)** हो, ग्राहक होइन।",
        en: "OAA is the first stable 4-carbon product formed after fixation, not the acceptor.",
      },
      c: {
        ne: "पाइरुभेट बन्डल–सिथबाट मेसोफिलमा फर्कने पूर्ववर्ती मात्र हो।",
        en: "Pyruvate returns to mesophyll to regenerate PEP using ATP.",
      },
    },
    explanation: {
      ne: "$C_4$ मेसोफिलमा **PEP (3C)** ले **PEPcase** इन्जाइमको मद्दतले $\\text{CO}_2$ समातेर ४–कार्बन **OAA** बनाउँछ, जसले फोटोरेस्पिरेसन रोक्छ।",
      en: "In $C_4$ mesophyll cells, 3-carbon **PEP** + $\\text{HCO}_3^-$ via **PEPcase** forms 4-carbon **OAA**, bypassing photorespiration.",
    },
  },
  {
    nodeCode: "ent-cee-botany",
    title: "Wave 41 Entrance Set 3 #12 — Angiosperm Double Fertilization ploidy 2n and 3n",
    difficulty: 4,
    marks: 1,
    tags: ["entrance", "cee", "botany", "reproduction"],
    ne: "आवृतबीजी (Angiosperm) वनस्पतिमा दोहोरो निषेचन (Double Fertilization) पश्चात् बन्ने युग्मनज (Zygote) र प्राथमिक भ्रूणपोष न्युक्लियस (PEN) को प्लोइडी क्रमशः कति हुन्छ?",
    en: "Following Double Fertilization in angiosperms, what are the ploidy levels of the resulting Zygote and Primary Endosperm Nucleus (PEN)?",
    options: [
      optText(
        "a",
        "Zygote द्विगुणित ($2n$) र PEN त्रिगुणित ($3n$)",
        "Zygote is diploid ($2n$) and PEN is triploid ($3n$)",
      ),
      optText("b", "दुवै द्विगुणित ($2n$)", "Both are diploid ($2n$)"),
      optText(
        "c",
        "Zygote त्रिगुणित ($3n$) र PEN द्विगुणित ($2n$)",
        "Zygote is triploid ($3n$) and PEN is diploid ($2n$)",
      ),
      optText(
        "d",
        "Zygote अगुणित ($n$) र PEN द्विगुणित ($2n$)",
        "Zygote is haploid ($n$) and PEN is diploid ($2n$)",
      ),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "एक नर गामेट ($n$) दुई पोलार न्युक्लिआई ($n + n$) सँग मिल्ने भएकाले PEN त्रिगुणित ($3n$) बन्छ।",
        en: "Triple fusion merges one male gamete ($n$) with two polar nuclei ($n+n$), yielding $3n$.",
      },
      c: {
        ne: "Zygote ($n+n=2n$) र PEN ($n+2n=3n$) को क्रम उल्टो पारिएको छ।",
        en: "Ploidy values of Zygote and PEN are inverted.",
      },
      d: {
        ne: "निषेचनपछि युग्मनज अगुणित ($n$) रहँदैन, द्विगुणित हुन्छ।",
        en: "Syngamy restores diploidy ($2n$) in the zygote.",
      },
    },
    explanation: {
      ne: "Syngamy ($n\\text{ अण्ड} + n\\text{ शुक्रकीट} \\to \\mathbf{2n}\\text{ Zygote}$) + Triple Fusion ($2n\\text{ Secondary Nucleus} + n \\to \\mathbf{3n}\\text{ PEN}$)।",
      en: "Syngamy produces a **$2n$ Zygote** and Triple Fusion produces a **$3n$ Primary Endosperm Nucleus (PEN)**.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "Wave 41 Entrance Set 3 #13 — Escape velocity vs projectile mass & orbital speed",
    difficulty: 2,
    marks: 1,
    tags: ["entrance", "cee", "physics", "gravitation"],
    ne: "पृथ्वीको सतहबाट पलायन वेग (Escape Velocity $v_e \\approx 11.2\\text{ km/s}$) का सम्बन्धमा कुन कथन सत्य हो?",
    en: "Which statement is strictly true regarding Earth's surface Escape Velocity ($v_e \\approx 11.2\\text{ km/s}$)?",
    options: [
      optText(
        "a",
        "यो प्रक्षेपण गरिएको रकेट वा वस्तुको पिण्ड ($m$) सँग प्रत्यक्ष समानुपाती हुन्छ",
        "It scales directly with the launched satellite's mass $m$",
      ),
      optText(
        "b",
        "यो प्रक्षेपित वस्तुको पिण्डबाट स्वतन्त्र ($v_e = \\sqrt{2GM/R} = \\sqrt{2}\\,v_o$) हुन्छ",
        "It is independent of the projectile's mass $m$, satisfying $v_e = \\sqrt{2GM/R} = \\sqrt{2}\\,v_o$",
      ),
      optText(
        "c",
        "पृथ्वीबाट $60^\\circ$ मा प्रक्षेपण गर्दा पलायन वेग शून्य हुन्छ",
        "Launching at $60^\\circ$ drops escape speed to zero",
      ),
      optText("d", "चन्द्रमामा पलायन वेग पृथ्वीको भन्दा बढी हुन्छ", "Moon's escape speed exceeds Earth's"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "ऊर्जा समीकरण $\\frac{1}{2}mv_e^2 = \\frac{GMm}{R}$ मा दुवैतिरबाट $m$ कटिन्छ।",
        en: "Mass $m$ cancels out of $\\frac{1}{2}mv_e^2 = \\frac{GMm}{R}$.",
      },
      c: {
        ne: "वायु अवरोध नगण्य मान्दा पलायन वेग प्रक्षेपण कोण र वस्तुको पिण्ड दुवैबाट स्वतन्त्र हुन्छ।",
        en: "Neglecting drag, $v_e$ is independent of launch angle and mass.",
      },
      d: {
        ne: "चन्द्रमाको पिण्ड र गुरुत्व सानो हुने हुँदा त्यहाँ पलायन वेग करिब $2.38\\text{ km/s}$ मात्र हुन्छ।",
        en: "Moon's weaker gravity gives $v_e \\approx 2.38\\text{ km/s} \\ll 11.2\\text{ km/s}$.",
      },
    },
    explanation: {
      ne: "$v_e = \\sqrt{2gR} = \\sqrt{2}\\,v_o$ ग्रहको पिण्ड $M$ र अर्धव्यास $R$ मा मात्र निर्भर रहन्छ, रकेटको **पिण्ड $m$ मा निर्भर रहँदैन**।",
      en: "$v_e = \\sqrt{2gR} = \\sqrt{2}\\,v_o$ depends solely on planetary mass/radius, **not on projectile mass $m$**.",
    },
  },
  {
    nodeCode: "ent-cee-physics",
    title: "Wave 41 Entrance Set 3 #14 — Young's double slit fringe width scaling",
    difficulty: 3,
    marks: 1,
    tags: ["entrance", "cee", "physics", "wave-optics"],
    ne: "योङ्गको दोहोरो झिरी प्रयोग (YDSE) मा स्लिटहरूबीचको दूरी $d$ आधा ($d/2$) पार्दै स्क्रिनको दूरी $D$ उही राखेमा फ्रिन्ज चौडाइ (Fringe Width $\\beta$) कति हुन्छ?",
    en: "In Young's Double-Slit Experiment, if slit separation $d$ is halved ($d/2$) while wavelength $\\lambda$ and screen distance $D$ stay constant, how does fringe width $\\beta$ change?",
    options: [
      optText("a", "आधा ($\\beta/2$) घट्छ", "Halves ($\\beta/2$)"),
      optText("b", "चौथाइ ($\\beta/4$) घट्छ", "Drops to one-fourth"),
      optText("c", "दोब्बर ($2\\beta$) बढ्छ", "Doubles ($2\\beta$)"),
      optText("d", "समान ($\\beta$) रहन्छ", "Remains unchanged"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$\\beta = \\frac{\\lambda D}{d}$ मा $d$ हर (Denominator) मा भएकोले $d$ घट्दा $\\beta$ बढ्छ।",
        en: "Since $\\beta \\propto 1/d$, halving $d$ enlarges fringes rather than shrinking them.",
      },
      b: {
        ne: "व्युत्क्रम सम्बन्ध रैखिक ($1/d$) हो, वर्ग ($1/d^2$) होइन।",
        en: "Dependence on $d$ is inverse linear ($1/d$), not quadratic.",
      },
      d: {
        ne: "स्लिट नजिक ल्याउँदा फ्रिन्जहरू झन् फराकिला देखिन्छन्।",
        en: "Closer slits spread interference fringes wider apart.",
      },
    },
    explanation: {
      ne: "$\\beta = \\frac{\\lambda D}{d} \\implies \\beta' = \\frac{\\lambda D}{d/2} = \\mathbf{2\\beta}$ (अर्थात् **दोब्बर** हुन्छ)।",
      en: "From $\\beta = \\lambda D / d$, replacing $d$ with $d/2$ yields **$\\mathbf{2\\beta}$**.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "Wave 41 Entrance Set 3 #15 — Lucas Test alcohol reactivity speed",
    difficulty: 4,
    marks: 1,
    tags: ["entrance", "cee", "chemistry", "alcohols", "lucas-test"],
    ne: "कोठाको तापक्रममा लुकास अभिकर्मक (Lucas Reagent: $\\text{conc. HCl + anhydrous ZnCl}_2$) सँग मिसाउँदा **तत्कालै (Immediately)** सेतो धमिलोपन (Cloudiness/Turbidity) कुन अल्कोहलले दिन्छ?",
    en: "When shaken with Lucas Reagent ($\text{conc. HCl + anhydrous ZnCl}_2$) at room temperature, which class of alcohol turns cloudy immediately?",
    options: [
      optText("a", "केवल प्राथमिक ($1^\\circ$) अल्कोहल", "Primary ($1^\\circ$) alcohols only"),
      optText("b", "केवल मेथानोल ($\\text{CH}_3\\text{OH}$)", "Methanol only"),
      optText("c", "फिनोल (Phenol)", "Phenol"),
      optText(
        "d",
        "तृतीयक ($3^\\circ$) अल्कोहल — अत्यन्त स्थिर $3^\\circ$ कार्बोक्याटायन बन्ने भएकाले",
        "Tertiary ($3^\\circ$) alcohols via stable $3^\\circ$ carbocation formation",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "प्राथमिक अल्कोहलले कोठाको तापक्रममा धमिलोपन दिँदैन, तताउनुपर्छ।",
        en: "Primary ($1^\\circ$) alcohols show no turbidity at room temperature.",
      },
      b: {
        ne: "मेथानोल कोठाको तापक्रममा लुकास अभिकर्मकसँग अघुलनशील लेयर बनाउँदैन।",
        en: "Methanol remains clear at room temperature.",
      },
      c: {
        ne: "फिनोलको $-\\text{OH}$ बेन्जिन रिङसँग अनुनादमा आबद्ध भएकाले $\\text{C-O}$ बन्ध सजिलै टुट्दैन।",
        en: "Phenol resists C–O cleavage due to partial double-bond resonance character.",
      },
    },
    explanation: {
      ne: "लुकास परीक्षण कार्बोक्याटायन स्थिरता ($3^\\circ > 2^\\circ > 1^\\circ$) मा चल्ने हुँदा **$3^\\circ$ अल्कोहल** ले तत्कालै धमिलोपन दिन्छ ($2^\\circ$ मा ~५ मिनेट लाग्छ)।",
      en: "Lucas test speed mirrors carbocation stability: **$3^\\circ$ immediate**, $2^\\circ$ ~5 min, and $1^\\circ$ only on heating.",
    },
  },
  {
    nodeCode: "ent-cee-chemistry",
    title: "Wave 41 Entrance Set 3 #16 — Graham's Law CH4 vs SO2 diffusion rate ratio",
    difficulty: 3,
    marks: 1,
    tags: ["entrance", "cee", "chemistry", "gases"],
    ne: "समान तापक्रम र चापमा मिथेन ($\\text{CH}_4, M=16$) र सल्फर डाइअक्साइड ($\\text{SO}_2, M=64$) ग्याँसको विसरण दर (Rate of Diffusion $r_{\\text{CH}_4} : r_{\\text{SO}_2}$) को अनुपात कति हुन्छ?",
    en: "Under identical temperature and pressure, find the ratio of diffusion rates $r_{\\text{CH}_4} : r_{\\text{SO}_2}$ given molar masses $\\text{CH}_4 = 16$ and $\\text{SO}_2 = 64$.",
    options: [
      optText("a", "$2 : 1$", "$2 : 1$"),
      optText("b", "$4 : 1$", "$4 : 1$"),
      optText("c", "$1 : 2$", "$1 : 2$"),
      optText("d", "$1 : 4$", "$1 : 4$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "ग्राह्मको नियम अनुसार दर मोलार पिण्डको वर्गमूल ($\\sqrt{M}$) सँग व्युत्क्रमानुपाती हुन्छ, सीधा $64/16 = 4$ होइन।",
        en: "Rate varies as $1/\\sqrt{M}$, not $1/M$.",
      },
      c: {
        ne: "हलुका ग्याँस ($\\text{CH}_4$) भारी ग्याँस ($\\text{SO}_2$) भन्दा छिटो फैलिन्छ, ढिलो होइन।",
        en: "Lighter gas $\\text{CH}_4$ diffuses faster than heavier $\\text{SO}_2$.",
      },
      d: {
        ne: "$1:4$ ले नियम र क्रम दुवै उल्ट्याएको छ।",
        en: "$1:4$ both inverts the ratio and omits the square root.",
      },
    },
    explanation: {
      ne: "ग्राह्मको नियम: $\\frac{r_{\\text{CH}_4}}{r_{\\text{SO}_2}} = \\sqrt{\\frac{64}{16}} = \\sqrt{4} = \\mathbf{2 : 1}$।",
      en: "Graham's Law gives $\\frac{r_{\\text{CH}_4}}{r_{\\text{SO}_2}} = \\sqrt{\\frac{64}{16}} = \\mathbf{2 : 1}$.",
    },
  },
  {
    nodeCode: "ent-cee-mat",
    title: "Wave 41 Entrance Set 3 #17 — Alpha-numeric progression sequence P20",
    difficulty: 4,
    marks: 1,
    tags: ["entrance", "cee", "mat", "series"],
    ne: "तार्किक अक्षर–अङ्क शृङ्खला पूरा गर्नुहोस्: `B2, D5, G9, K14, ?`",
    en: "Complete the alpha-numeric sequence: `B2, D5, G9, K14, ?`",
    options: [
      optText("a", "`O19`", "`O19`"),
      optText("b", "`P20`", "`P20`"),
      optText("c", "`P19`", "`P19`"),
      optText("d", "`Q20`", "`Q20`"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "अक्षर अन्तर $+2, +3, +4$ पछि अब $+5$ (`K(11) + 5 = 16 = P`) आउँछ र सङ्ख्या अन्तर $+3, +4, +5$ पछि $+6$ (`14 + 6 = 20`) हुन्छ।",
        en: "Next step adds $+5$ to letter position (`K+5 = P`) and $+6$ to numbers (`14+6 = 20`).",
      },
      c: {
        ne: "सङ्ख्या श्रेणीमा $+3, +4, +5$ पछि अब $+6$ थप्दा `14 + 6 = 20` हुन्छ, १९ होइन।",
        en: "Number increments increase as $+3, +4, +5, +6$, giving $14 + 6 = 20$.",
      },
      d: {
        ne: "`K` पछि ५ औँ स्थान `P` ($11+5=16$) हो, `Q` ($17$) होइन।",
        en: "$11 + 5 = 16$ corresponds to `P`, not `Q`.",
      },
    },
    explanation: {
      ne: "अक्षर क्रम: $B(2)\\xrightarrow{+2}D(4)\\xrightarrow{+3}G(7)\\xrightarrow{+4}K(11)\\xrightarrow{+5}\\mathbf{P(16)}$; अङ्क क्रम: $2\\xrightarrow{+3}5\\xrightarrow{+4}9\\xrightarrow{+5}14\\xrightarrow{+6}\\mathbf{20}$ $\\implies$ **`P20`**।",
      en: "Letters jump $+2, +3, +4, +5$ to **`P`** (`16`), and numbers jump $+3, +4, +5, +6$ to **`20`** $\\implies$ **`P20`**.",
    },
  },
  {
    nodeCode: "ent-cee-mat",
    title: "Wave 41 Entrance Set 3 #18 — Analog clock acute angle at 3:30",
    difficulty: 4,
    marks: 1,
    tags: ["entrance", "cee", "mat", "clocks"],
    ne: "एउटा सामान्य सुई घडीमा **३:३० बजे** घण्टा र मिनेटको सुईबीच कति डिग्रीको न्यून कोण (Acute Angle) बन्छ?",
    en: "What is the acute angle between the hour and minute hands of an analog clock at **3:30**?",
    options: [
      optText("a", "$90^\\circ$", "$90^\\circ$"),
      optText("b", "$60^\\circ$", "$60^\\circ$"),
      optText("c", "$75^\\circ$", "$75^\\circ$"),
      optText("d", "$82.5^\\circ$", "$82.5^\\circ$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "३० मिनेट बित्दा घण्टाको सुई ठ्याक्कै ३ मै नबसी $15^\\circ$ अगाडि सरिसकेको हुन्छ।",
        en: "By 3:30, the hour hand has advanced $15^\\circ$ past the `3` mark.",
      },
      b: {
        ne: "$|90 - 165| = 75^\\circ$ आउँछ, ६० होइन।",
        en: "Halfway between 3 and 4 is $105^\\circ$ from 12; $|180^\\circ - 105^\\circ| = 75^\\circ$, not $60^\\circ$.",
      },
      d: {
        ne: "$82.5^\\circ$ त ३:१५ वा ३:४५ को जस्तो १५ मिनेट खण्डमा मात्र आउने कोण मान हो।",
        en: "At $M = 30$, $5.5 \\times 30 = 165$, giving an exact integer difference $|90 - 165| = 75^\\circ$.",
      },
    },
    explanation: {
      ne: "कोण सूत्र $\\theta = |30H - 5.5M| = |30(3) - 5.5(30)| = |90 - 165| = \\mathbf{75^\\circ}$।",
      en: "Using $\\theta = |30H - 5.5M| = |90 - 165| = \\mathbf{75^\\circ}$.",
    },
  },

  // ── Loksewa & IQ (19–23: d,a,b,c,d) ───────────────────────────────────────────────────────
  {
    nodeCode: "ent-lok-core",
    title: "Wave 41 Entrance Set 3 #19 — Nepal's largest National Park & longest river",
    difficulty: 2,
    marks: 1,
    tags: ["entrance", "loksewa", "nepal-gk", "geography"],
    ne: "क्षेत्रफलको आधारमा नेपालको सबैभन्दा ठुलो राष्ट्रिय निकुञ्ज र नेपालभित्र बग्ने सबैभन्दा लामो नदीको सही जोडी कुन हो?",
    en: "Which pair accurately names Nepal's largest National Park by area and the longest river flowing inside Nepal?",
    options: [
      optText("a", "चितवन राष्ट्रिय निकुञ्ज र सप्तकोशी नदी", "Chitwan National Park and Koshi River"),
      optText("b", "रारा राष्ट्रिय निकुञ्ज र गण्डकी नदी", "Rara National Park and Gandaki River"),
      optText("c", "बर्दिया राष्ट्रिय निकुञ्ज र महाकाली नदी", "Bardiya National Park and Mahakali River"),
      optText(
        "d",
        "शे–फोक्सुण्डो राष्ट्रिय निकुञ्ज ($3,555\\text{ वर्ग कि.मि.}$) र कर्णाली नदी ($507\\text{ कि.मि.}$)",
        "Shey Phoksundo National Park ($3,555\\text{ km}^2$) and Karnali River ($507\\text{ km}$)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "चितवन पहिलो (स्थापना वि.सं. २०३०) राष्ट्रिय निकुञ्ज हो र सप्तकोशी सबैभन्दा ठुलो/बढी जलप्रवाह नदी हो, लम्बाइमा कर्णाली पहिलो हो।",
        en: "Chitwan is Nepal's *first* National Park and Koshi is largest by discharge, whereas Karnali is longest.",
      },
      b: {
        ne: "रारा क्षेत्रफलको हिसाबले नेपालको सबैभन्दा सानो ($106\\text{ km}^2$) राष्ट्रिय निकुञ्ज हो।",
        en: "Rara ($106\\text{ km}^2$) is Nepal's *smallest* National Park.",
      },
      c: {
        ne: "बर्दिया तराईको ठुलो निकुञ्ज भए पनि शे–फोक्सुण्डो देशभरमै सर्वाधिक ठुलो हो।",
        en: "Bardiya is the largest in the Terai, while Shey Phoksundo in Dolpa/Mugu is largest nationwide.",
      },
    },
    explanation: {
      ne: "डोल्पा/मुगुस्थित **शे–फोक्सुण्डो ($3,555\\text{ km}^2$)** नेपालको सबैभन्दा ठुलो निकुञ्ज र **कर्णाली ($507\\text{ km}$)** सबैभन्दा लामो नदी हो।",
      en: "**Shey Phoksundo ($3,555\\text{ km}^2$)** is Nepal's largest National Park, and **Karnali ($507\\text{ km}$)** is the longest river.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Wave 41 Entrance Set 3 #20 — Nepal Constitution Art. 56 Three Tiers of State Power",
    difficulty: 3,
    marks: 1,
    tags: ["entrance", "loksewa", "constitution", "governance"],
    ne: "नेपालको संविधान (२०७२) को धारा ५६ अनुसार नेपालको राज्यशक्तिको प्रयोग कुन–कुन तीन तहबाट गरिने संवैधानिक व्यवस्था छ?",
    en: "According to Article 56 of Nepal's Constitution (2072 BS), across which three constitutional tiers is State power distributed?",
    options: [
      optText(
        "a",
        "सङ्घ, प्रदेश र स्थानीय तह (Federation, Province, and Local Level)",
        "Federation, Province, and Local Level",
      ),
      optText("b", "केन्द्र, अञ्चल र जिल्ला पञ्चायत", "Center, Zone, and District Panchayat"),
      optText("c", "कार्यपालिका, निर्वाचन आयोग र स्थानीय क्लब", "Executive, Election Commission, and Ward Clubs"),
      optText("d", "केवल सङ्घ र प्रदेश (२ तह मात्र)", "Only Federation and Province (2 tiers)"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "अञ्चल र पञ्चायत एकात्मक पञ्चायती व्यवस्थाका विघटित इकाइ हुन्।",
        en: "Zones and Panchayats were abolished structures from the unitary period.",
      },
      c: {
        ne: "यी तीन तहगत सङ्घीय संरचना होइनन्।",
        en: "Those do not correspond to Nepal's constitutional tiers.",
      },
      d: {
        ne: "जिल्ला समन्वय समिति तह होइन, स्थानीय तह (नगर/गाउँपालिका) तेस्रो स्वायत्त संवैधानिक तह हो।",
        en: "Local Levels constitute the explicit third constitutional tier in Article 56(1).",
      },
    },
    explanation: {
      ne: "धारा ५६(१) अनुसार सङ्घीय लोकतान्त्रिक गणतन्त्र नेपालको मूल संरचना **सङ्घ, प्रदेश र स्थानीय तह** गरी तीन तहको हुनेछ।",
      en: "Article 56(1) establishes three tiers of state structure: **Federation, Province, and Local Level**.",
    },
  },
  {
    nodeCode: "ent-lok-core",
    title: "Wave 41 Entrance Set 3 #21 — Nepal WTO membership date (April 23, 2004)",
    difficulty: 3,
    marks: 1,
    tags: ["entrance", "loksewa", "nepal-gk", "international"],
    ne: "नेपाल विश्व व्यापार सङ्गठन (WTO) को १४७ औँ सदस्य राष्ट्रका रूपमा कहिले औपचारिक प्रवेश गरेको हो?",
    en: "When did Nepal formally accede to the World Trade Organization (WTO) as its 147th member?",
    options: [
      optText("a", "१९९५ जनवरी १", "January 1, 1995"),
      optText("b", "२००४ अप्रिल २३", "April 23, 2004"),
      optText("c", "२०१० अक्टोबर १५", "October 15, 2010"),
      optText("d", "१९८५ डिसेम्बर ८", "December 8, 1985"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "१ जनवरी १९९५ मा WTO को स्थापना भएको मिति हो, नेपालको प्रवेश मिति होइन।",
        en: "Jan 1, 1995 was the founding date of the WTO itself.",
      },
      c: {
        ne: "नेपालले क्यानकुन मन्त्रीस्तरीय सम्मेलन (२००३) अनुमोदनपछि २३ अप्रिल २००४ मा पूर्ण सदस्यता पाएको हो।",
        en: "Nepal joined in April 2004, not 2010.",
      },
      d: {
        ne: "८ डिसेम्बर १९८५ त सार्क (SAARC) स्थापना भएको दिन हो।",
        en: "Dec 8, 1985 marks SAARC's founding charter.",
      },
    },
    explanation: {
      ne: "नेपाल **२३ अप्रिल २००४** (११ वैशाख २०६१) मा WTO को **१४७ औँ सदस्य** (वार्ताद्वारा प्रवेश गर्ने प्रथम LDC) बनेको हो।",
      en: "Nepal acceded on **April 23, 2004** as the 147th WTO member (and first Least Developed Country via full working-party negotiation).",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Wave 41 Entrance Set 3 #22 — Average age calculation after adding mother",
    difficulty: 4,
    marks: 1,
    tags: ["entrance", "loksewa", "iq", "averages"],
    ne: "४ जना दाजुभाइको औसत उमेर १२ वर्ष छ। आमाको उमेरसमेत जोड्दा ५ जनाको औसत उमेर १८ वर्ष हुन्छ भने आमाको उमेर कति वर्ष होला?",
    en: "The average age of 4 brothers is 12 years. When their mother's age is included, the average of all 5 becomes 18 years. How old is the mother?",
    options: [
      optText("a", "$36$ वर्ष", "$36$ years"),
      optText("b", "$48$ वर्ष", "$48$ years"),
      optText("c", "$42$ वर्ष", "$42$ years"),
      optText("d", "$38$ वर्ष", "$38$ years"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$36$ मा $48 + 36 = 84$, ५ ले भाग गर्दा १६.८ वर्ष मात्र आउँछ।",
        en: "If mother is $36$, the 5-person average would be $84/5 = 16.8$, not $18$.",
      },
      b: {
        ne: "$48$ त चारै जना दाजुभाइको संयुक्त उमेर मात्र हो।",
        en: "$48$ is the combined age of the 4 brothers.",
      },
      d: {
        ne: "$90 - 48 = 42$ हुन्छ, ३८ होइन।",
        en: "$90 - 48 = 42$, not $38$.",
      },
    },
    explanation: {
      ne: "४ भाइको कुल उमेर $= 4 \\times 12 = 48$; ५ जनाको कुल उमेर $= 5 \\times 18 = 90 \\implies \\text{आमाको उमेर} = 90 - 48 = \\mathbf{42}$ वर्ष।",
      en: "Sum of 4 brothers $= 48$; sum of 5 people $= 5 \\times 18 = 90 \\implies \\text{Mother} = 90 - 48 = \\mathbf{42\\text{ years}}$.",
    },
  },
  {
    nodeCode: "ent-iq-core",
    title: "Wave 41 Entrance Set 3 #23 — Direction sense Euclidean displacement 6 km N + 8 km E",
    difficulty: 3,
    marks: 1,
    tags: ["entrance", "loksewa", "iq", "direction-sense"],
    ne: "सुमन सुरुको बिन्दुबाट उत्तरतर्फ ६ कि.मि. हिँडेपछि दायाँ फर्केर पूर्वतर्फ ८ कि.मि. हिँडिन्। उनी सुरुको बिन्दुबाट सबैभन्दा छोटो सिधा दूरी कति टाढा र कुन दिशामा छिन्?",
    en: "Suman walks $6\\text{ km}$ North from home, turns right, and walks $8\\text{ km}$ East. What is her straight-line displacement and direction from home?",
    options: [
      optText("a", "$14\\text{ km}$ उत्तर–पूर्व", "$14\\text{ km}$ North-East"),
      optText("b", "$10\\text{ km}$ दक्षिण–पश्चिम", "$10\\text{ km}$ South-West"),
      optText("c", "$2\\text{ km}$ पूर्व", "$2\\text{ km}$ East"),
      optText("d", "$10\\text{ km}$ उत्तर–पूर्व (North-East)", "$10\\text{ km}$ North-East"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$6 + 8 = 14\\text{ km}$ कुल हिँडेको दूरी हो, सिधा विस्थापन (Displacement) पाइथागोरसबाट निकालिन्छ।",
        en: "$14\\text{ km}$ is path length walked; displacement uses the hypotenuse.",
      },
      b: {
        ne: "दिशा उत्तर र पूर्वतर्फ सरेकाले उत्तर–पूर्व (NE) हुन्छ, दक्षिण–पश्चिम होइन।",
        en: "Displacement points North-East, not South-West.",
      },
      c: {
        ne: "विपरीत दिशा नभई $90^\\circ$ कोण बनेकाले घटाउन मिल्दैन।",
        en: "Orthogonal legs do not subtract.",
      },
    },
    explanation: {
      ne: "$\\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = \\mathbf{10\\text{ km}}$ र दिशा **उत्तर–पूर्व (North-East)**।",
      en: "By Pythagoras, $\\sqrt{6^2 + 8^2} = \\mathbf{10\\text{ km}}$ **North-East**.",
    },
  },

  // ── CMAT & BSc CSIT (24–28: a,d,a,b,c) ──────────────────────────────────────────────────
  {
    nodeCode: "ent-cmat-quant",
    title: "Wave 41 Entrance Set 3 #24 — Net profit/loss from 25% markup and 20% discount",
    difficulty: 2,
    marks: 1,
    tags: ["entrance", "cmat", "quant", "profit-loss"],
    ne: "एक व्यापारीले सामानको मूल्य क्रयमूल्य (CP) भन्दा २५% बढाएर अङ्कित मूल्य (MP) तोक्छ र त्यसमा २०% छुट दिन्छ भने उसको खुद नाफा वा नोक्सान प्रतिशत कति हुन्छ?",
    en: "A trader marks up goods $25\\%$ above Cost Price (CP) and offers a $20\\%$ discount on Marked Price. What is the resulting net profit or loss percentage?",
    options: [
      optText("a", "$0\\%$ (न नाफा, न नोक्सान — Breakeven)", "$0\\%$ (No profit, no loss)"),
      optText("b", "$5\\%$ नाफा", "$5\\%$ Profit"),
      optText("c", "$5\\%$ नोक्सान", "$5\\%$ Loss"),
      optText("d", "$4\\%$ नोक्सान", "$4\\%$ Loss"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "२०% छुट बढाइएको १२५ एकाइमा लाग्ने हुँदा २५ घटेर १०० मै पुग्छ ($25 - 20 = 5\\%$ गलत घटाउ हो)।",
        en: "Applying $20\\%$ off the higher Marked Price ($125$) drops SP right back to $100$ CP.",
      },
      c: {
        ne: "$1.25 \\times 0.80 = 1.00$ हुने हुँदा घाटा हुँदैन।",
        en: "$1.25 \\times 0.80 = 1.00$, not $0.95$.",
      },
      d: {
        ne: "$4\\%$ घाटा त तब आउँछ जब क्रमशः $+20\\%$ र $-20\\%$ हुन्छ ($-400/100\\%$)।",
        en: "A $4\\%$ loss occurs under equal $+20\\%$ and $-20\\%$ adjustments, not $+25\\%$ and $-20\\%$.",
      },
    },
    explanation: {
      ne: "मानौँ $\\text{CP}=100 \\implies \\text{MP}=125 \\implies \\text{SP}=125 \\times 0.80 = \\mathbf{100} = \\text{CP}$ (अर्थात् **०% नो-प्रोफिट नो-लस**)।",
      en: "With $\\text{CP}=100$, $\\text{MP}=125$, and $\\text{SP}=125 \\times 0.80 = 100$, yielding **$0\\%$ breakeven**.",
    },
  },
  {
    nodeCode: "ent-cmat-quant",
    title: "Wave 41 Entrance Set 3 #25 — Work and time combined rate (12 & 24 days)",
    difficulty: 3,
    marks: 1,
    tags: ["entrance", "cmat", "quant", "work-time"],
    ne: "A ले एक्लै एउटा काम १२ दिनमा र B ले सोही काम २४ दिनमा पूरा गर्छ। यदि दुवै जना मिलेर काम गरे कति दिनमा काम सकिन्छ?",
    en: "A alone completes a task in 12 days, and B alone completes it in 24 days. Working together, how many days will they take?",
    options: [
      optText("a", "$18$ दिन", "$18$ days"),
      optText("b", "$12$ दिन", "$12$ days"),
      optText("c", "$6$ दिन", "$6$ days"),
      optText("d", "$8$ दिन", "$8$ days"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$(12+24)/2 = 18$ दिन औसत हो, सँगै काम गर्दा त छिटो (१२ दिनभन्दा कम) सकिन्छ।",
        en: "Two people working together finish faster than either working alone ($< 12$ days).",
      },
      b: {
        ne: "A एक्लैले १२ दिनमा गर्ने काममा B थपिँदा अझै कम दिन लाग्छ।",
        en: "Adding B's labor strictly reduces time below 12 days.",
      },
      c: {
        ne: "$6$ दिन त दुवै १२–१२ दिन बराबर दक्ष हुँदा मात्र लाग्ने थियो।",
        en: "$6$ days applies if both finished in 12 days.",
      },
    },
    explanation: {
      ne: "१ दिनको संयुक्त काम $= \\frac{1}{12} + \\frac{1}{24} = \\frac{3}{24} = \\frac{1}{8} \\implies$ कुल समय $= \\mathbf{8}$ दिन।",
      en: "Combined rate $= \\frac{1}{12} + \\frac{1}{24} = \\frac{1}{8}$ task/day, so they finish in **8 days**.",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "Wave 41 Entrance Set 3 #26 — Scientific instrument verbal analogy",
    difficulty: 3,
    marks: 1,
    tags: ["entrance", "cmat", "verbal", "analogy"],
    ne: "तार्किक सम्बन्ध (Analogy) पूरा गर्नुहोस्: `Thermometer : Temperature :: Anemometer : ?`",
    en: "Complete the verbal analogy: `Thermometer : Temperature :: Anemometer : ?`",
    options: [
      optText("a", "Wind speed", "Wind speed"),
      optText("b", "Atmospheric pressure", "Atmospheric pressure"),
      optText("c", "Relative humidity", "Relative humidity"),
      optText("d", "Earthquake intensity", "Earthquake intensity"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "वायुमण्डलीय चाप नाप्ने यन्त्र Barometer हो।",
        en: "Atmospheric pressure is measured by a Barometer.",
      },
      c: {
        ne: "सापेक्ष आर्द्रता (Humidity) Hygrometer ले नाप्छ।",
        en: "Relative humidity is measured by a Hygrometer.",
      },
      d: {
        ne: "भूकम्पीय तरङ्ग Seismograph ले अभिलेख गर्छ।",
        en: "Earthquakes are recorded by a Seismograph.",
      },
    },
    explanation: {
      ne: "थर्मोमिटरले तापक्रम नापेझैँ **Anemometer** (*anemos* = हावा) ले **हावाको गति (Wind speed)** नाप्छ।",
      en: "Just as a thermometer measures temperature, an **anemometer** measures **wind speed**.",
    },
  },
  {
    nodeCode: "ent-cmat-verbal",
    title: "Wave 41 Entrance Set 3 #27 — Vocabulary contrast ('Mitigate' vs 'Aggravate')",
    difficulty: 3,
    marks: 1,
    tags: ["entrance", "cmat", "verbal", "vocabulary"],
    ne: "**MITIGATE** शब्दको ठीक विपरीत अर्थ (Antonym) दिने शब्द कुन हो?",
    en: "Which word is the strongest opposite in meaning (Antonym) of **MITIGATE**?",
    options: [
      optText("a", "Alleviate", "Alleviate"),
      optText("b", "Aggravate", "Aggravate"),
      optText("c", "Pacify", "Pacify"),
      optText("d", "Diminish", "Diminish"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`Alleviate` को अर्थ पीडा वा समस्या कम गर्नु (समानार्थी) हो।",
        en: "`Alleviate` is a synonym meaning to ease or lessen.",
      },
      c: {
        ne: "`Pacify` को अर्थ शान्त पार्नु हो, गम्भीर बनाउनु होइन।",
        en: "`Pacify` means to calm or soothe (similar tone).",
      },
      d: {
        ne: "`Diminish` को अर्थ घटाउनु हो जुन `Mitigate` सँग मिल्दोजुल्दो छ।",
        en: "`Diminish` means to reduce, aligning with `mitigate`.",
      },
    },
    explanation: {
      ne: "**Mitigate** भनेको तीव्रता/हानि घटाउनु हो; यसको ठीक विपरीत **Aggravate** ('अझ चर्काउनु / बिगार्नु') हो।",
      en: "**Mitigate** means make less severe; its exact antonym is **Aggravate** (worsen or intensify).",
    },
  },
  {
    nodeCode: "ent-cmat-logic",
    title: "Wave 41 Entrance Set 3 #28 — Categorical syllogism transitive deduction",
    difficulty: 4,
    marks: 1,
    tags: ["entrance", "cmat", "logic", "syllogism"],
    ne: 'आधारवाक्य (Statements): (1) "सबै राउटरहरू नेटवर्क उपकरण हुन्।" (2) "सबै नेटवर्क उपकरणले विद्युत् खपत गर्छन्।" — तलका मध्ये कुन निष्कर्ष तार्किक रूपमा अनिवार्य सत्य हुन्छ?',
    en: 'Premises: (1) "All routers are network devices." (2) "All network devices consume electrical power." Which conclusion MUST follow logically?',
    options: [
      optText("a", "विद्युत् खपत गर्ने सबै वस्तु राउटर नै हुन्", "All things that consume electrical power are routers"),
      optText("b", "केही राउटरहरूले विद्युत् खपत गर्दैनन्", "Some routers do not consume electrical power"),
      optText("c", "सबै राउटरहरूले विद्युत् खपत गर्छन्", "All routers consume electrical power"),
      optText(
        "d",
        "नेटवर्क उपकरण बाहेक अरू कुनै यन्त्रले विद्युत् खपत गर्दैन",
        "Nothing outside network devices consumes power",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`All A are B` बाट `All B are A` (Converse) अनिवार्य सत्य हुँदैन।",
        en: "Universal affirmative conversion (`All B are A`) is an illicit logical fallacy.",
      },
      b: {
        ne: "दुवै सर्वव्यापी सकारात्मक आधारवाक्यले राउटरलाई विद्युत् खपत गर्ने समूहभित्रै राख्छ।",
        en: "Universal containment directly contradicts any 'some do not' exception.",
      },
      d: {
        ne: "रेफ्रिजिरेटर वा हिटरबारे आधारवाक्यले कुनै निषेध गरेको छैन।",
        en: "The premises make no claim excluding other electric appliances.",
      },
    },
    explanation: {
      ne: "$\\text{Routers} \\subseteq \\text{Network Devices} \\subseteq \\text{Power Consumers}$ भएकोले **सबै राउटरले विद्युत् खपत गर्छन्** अनिवार्य सत्य हो।",
      en: "By transitive subset inclusion ($A \\subseteq B \\subseteq C$), **All routers consume electrical power** necessarily follows.",
    },
  },
];

/** Publishes all 100 Wave 41 Milestone-1000 MCQs across SEE (24), NEB 11 (24), NEB 12 (24), and Entrance (28). */
export async function seedWave41Milestone1000Bank(
  content: ContentService,
  people: StaffPool,
  seeNodes: Map<string, string>,
  class11Nodes: Map<string, string>,
  class12Nodes: Map<string, string>,
  entranceNodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedQuestionBank(content, people, seeNodes, WAVE41_SEE_SET3_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(content, people, class11Nodes, WAVE41_NEB11_SET3_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(content, people, class12Nodes, WAVE41_NEB12_SET3_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(
    content,
    people,
    entranceNodes,
    WAVE41_ENTRANCE_SET3_QUESTIONS,
    stats,
    existingTitles,
  );
}

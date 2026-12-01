import { callout, type DigitalTopicSpec, list, opt, p, step, table, whyWrong } from "./helpers.js";

/**
 * English Grammar, Writing & Communication — 14 practical, bilingual topic modules.
 * Explains every high-search English topic clearly for Nepali & international learners.
 */
export const OPEN_ENGLISH_TOPICS: DigitalTopicSpec[] = [
  // ── Chapter 1: Tenses, Agreement, Articles & Prepositions ──────────────────
  {
    parentCode: "eng-g-tenses-verbs",
    code: "eng-t1-all-12-tenses-mastery",
    titleNe: "अङ्ग्रेजी १२ ओटै काल (Tenses) र समय संकेत चिह्न",
    titleEn: "All 12 English Tenses with Time Markers",
    prefix: "English Grammar 1: 12 Tenses Mastery",
    lessonNe: [
      p(
        "अङ्ग्रेजीमा समय (**Present, Past, Future**) र अवस्था (**Simple, Continuous, Perfect, Perfect Continuous**) मिलेर १२ काल बन्छन्। परीक्षा र संवादमा समय बुझाउने शब्द (*Time markers*) ले सही काल चिनाउँछन्:",
      ),
      table(
        ["Tense", "Structure", "Key Time Markers & Usage"],
        [
          ["Simple Present", "$S + V_1/V_5 + O$", "*always, daily, usually, universal truth*"],
          ["Present Continuous", "$S + \\text{is/am/are} + V_4$", "*now, at the moment, Look!*"],
          ["Present Perfect", "$S + \\text{has/have} + V_3$", "*just, already, yet, ever, since/for*"],
          ["Simple Past", "$S + V_2 + O$", "*yesterday, ago, last night, in 2020*"],
          [
            "Past Continuous",
            "$S + \\text{was/were} + V_4$",
            "*while + past action when another $V_2$ happened*",
          ],
          ["Past Perfect", "$S + \\text{had} + V_3$", "Earlier of two past actions (*before, after*)"],
          [
            "Future / Perfect",
            "$S + \\text{will} + V_1$ / $\\text{will have } V_3$",
            "*tomorrow, next week / by next year*",
          ],
        ],
        "अङ्ग्रेजी कालको द्रुत तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Master all 12 English tenses by pairing **time frames** (Present / Past / Future) with **aspect** and recognising diagnostic **time-marker adverbs**:",
      ),
      table(
        ["Tense Form", "Verb Formula", "Typical Signal Words & Example"],
        [
          [
            "Simple Present",
            "$V_1 / V_5$ (add `-s/-es` for he/she/it)",
            "*every day, generally* — Water **boils** at $100^\\circ\\text{C}$.",
          ],
          [
            "Present Continuous",
            "is/am/are + $V_4$ (`-ing`)",
            "*now, Look!, Listen!* — She **is reading** now.",
          ],
          [
            "Present Perfect",
            "has/have + $V_3$",
            "*already, yet, just, since/for* — He **has left** already.",
          ],
          [
            "Present Perfect Cont.",
            "has/have been + $V_4$",
            "Action started earlier & still going (**since/for**)",
          ],
          ["Simple Past", "$V_2$", "*yesterday, ago, last week* — I **met** him yesterday."],
          [
            "Past Perfect",
            "had + $V_3$",
            "Two past events: earlier event takes **had + $V_3$**, later takes **$V_2$**.",
          ],
        ],
        "Core English Tense Structures",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "*She don't* र *I am knowing* गलत हुन् — एकवचन तृतीय पुरुषसँग **$V_5$ / does**, र अनुभूति क्रिया (*know, love, belong, seem*) मा प्रायः **-ing** प्रयोग हुँदैन।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Stative verbs (*know, believe, own, belong, love*) rarely take continuous `-ing` forms: write *'I have known her since 2019'*, NOT *'I am knowing her'*.",
      ),
    ],
    exampleNe: [
      p(
        "खाली ठाउँ भर्नुहोस्: *Look! It ______ (rain) outside.* र *By the time we reached the bus stop, the bus ______ (leave).*",
      ),
      step(1, "**Look!** ले हाल भइरहेको काम जनाउँछ $\\implies$ Present Continuous: **is raining**।"),
      step(2, "हामी पुग्नुअघि नै बस हिँडिसकेको (दुई भूतमध्ये अघिल्लो) $\\implies$ Past Perfect: **had left**।"),
    ],
    exampleEn: [
      p("Choose the right form: *'She ______ (live) in Pokhara since 2018.'*"),
      step(
        1,
        "*Since 2018* connects a past start to the present moment $\\implies$ Present Perfect Continuous (or Perfect).",
      ),
      step(2, "Answer: **has been living** (or **has lived**)."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("खाली ठाउँमा मिल्दो काल छान्नुहोस्: *The patient ______ before the doctor arrived.*")],
      en: [p("Select the grammatically accurate verb form: *The patient ______ before the doctor arrived.*")],
      options: [
        opt("a", "died", "died"),
        opt("b", "has died", "has died"),
        opt("c", "had died", "had died"),
        opt("d", "was dying", "was dying"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "पहिल्यै घटिसकेको अर्को भूत कार्य जनाउन Past Perfect चाहिन्छ।",
            en: "With two sequenced past actions connected by 'before', the earlier one requires Past Perfect.",
          },
          b: {
            ne: "'arrived' भूतकाल भएकाले Present Perfect मिल्दैन।",
            en: "Present Perfect clashes with past-tense 'arrived'.",
          },
          d: {
            ne: "प्रक्रिया पूरा भइसकेको अर्थ आउँदैन।",
            en: "Implies incomplete progressive action rather than prior completion.",
          },
        }),
        explanation: {
          ne: [
            p(
              "दुई भूतकालीन घटनामध्ये पहिले घटेको कार्यमा Past Perfect (**had + V₃**) र पछिल्लोमा Simple Past (**V₂**) प्रयोग हुन्छ।",
            ),
          ],
          en: [
            p(
              "The earlier of two past events uses Past Perfect (**had died**), and the later uses Simple Past (**arrived**).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-g-tenses-verbs",
    code: "eng-t2-subject-verb-agreement",
    titleNe: "कर्ता–क्रिया मेल (Subject-Verb Agreement) का २० सुनौला नियम",
    titleEn: "Subject-Verb Agreement (Concord) Rules",
    prefix: "English Grammar 2: Subject-Verb Agreement",
    lessonNe: [
      p(
        "वाक्यको **कर्ता (Subject)** एकवचन भए क्रिया एकवचन (**is, was, has, does, $V_5$**) र बहुवचन भए क्रिया बहुवचन (**are, were, have, do, $V_1$**) हुन्छ। नेपालका परीक्षामा धेरै आउने मुख्य नियमहरू:",
      ),
      list([
        "**Each / Every / Either / Neither / Everyone / Someone / Nothing:** सधैँ **एकवचन क्रिया** (*Neither of the boys **was** present*)।",
        "**Either ... or / Neither ... nor / Not only ... but also:** नजिकको कर्ताअनुसार क्रिया (*Neither Sita nor her friends **are** coming*)।",
        "**As well as / Along with / Together with / Including:** पहिलो मुख्य कर्ताअनुसार क्रिया (*The teacher along with his students **is** here*)।",
        "**News, Physics, Mathematics, Politics, Economics:** अन्त्यमा `-s` भए पनि **एकवचन क्रिया** (*Mathematics **is** easy*); तर **Police, Cattle, People** सधैँ **बहुवचन** (*The police **have** arrived*)।",
      ]),
    ],
    lessonEn: [
      p(
        "A finite verb must agree in number and person with its true **head subject**, never a distracting noun in a prepositional phrase:",
      ),
      table(
        ["Subject Pattern", "Required Verb", "Example"],
        [
          [
            "Each, every, someone, nobody, either/neither of",
            "**Singular**",
            "*Each of the three pens **costs** Rs. 50.*",
          ],
          [
            "A with/along with/as well as B",
            "Matches **A** (first noun)",
            "*The principal, as well as teachers, **is** happy.*",
          ],
          [
            "Either A or B / Neither A nor B",
            "Matches **B** (closer noun)",
            "*Neither Rama nor her brothers **were** late.*",
          ],
          ["News, Physics, Economics, Measles", "**Singular**", "*No news **is** good news.*"],
          [
            "A number of ... vs The number of ...",
            "Plural vs **Singular**",
            "***A** number of books **are** torn* vs ***The** number **is** rising.*",
          ],
          ["Fixed distance/money/time unit", "**Singular**", "*Ten kilometres **is** a long walk.*"],
        ],
        "High-Frequency Concord Rules",
      ),
    ],
    noteNe: [
      p(
        "**Slow and steady wins the race** वा **Bread and butter is my breakfast** जस्ता एउटै विचार जनाउने जोडामा **एकवचन क्रिया** लाग्छ।",
      ),
    ],
    noteEn: [
      p(
        "Pair expressing a single dish or idea (*Rice and curry*, *Time and tide*, *Slow and steady*) takes a **singular verb**.",
      ),
    ],
    exampleNe: [
      p("सही क्रिया छान्नुहोस्: *The quality of these apples ______ (is/are) very good.*"),
      step(1, "यहाँ मुख्य कर्ता बहुवचन *apples* होइन, **The quality** (एकवचन) हो।"),
      step(2, "त्यसैले एकवचन क्रिया **is** सही हुन्छ।"),
    ],
    exampleEn: [
      p("Pick the verb: *Either the manager or the assistants ______ (is/are) responsible.*"),
      step(1, "With *either...or*, match the verb to the nearer noun (*assistants*, plural)."),
      step(2, "Correct: **are**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "खाली ठाउँमा सही क्रिया छान्नुहोस्: *Neither the teacher nor the students ______ in the hall right now.*",
        ),
      ],
      en: [
        p("Choose the correct verb: *Neither the teacher nor the students ______ in the hall right now.*"),
      ],
      options: [
        opt("a", "is", "is"),
        opt("b", "was", "was"),
        opt("c", "are", "are"),
        opt("d", "has been", "has been"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "नजिकको कर्ता 'students' बहुवचन भएकाले 'is' लाग्दैन।",
            en: "Nearer subject 'students' is plural.",
          },
          b: { ne: "'right now' ले वर्तमान र बहुवचन माग्छ।", en: "'was' is both singular and past tense." },
          d: { ne: "'has' एकवचन क्रिया हो।", en: "'has been' is singular." },
        }),
        explanation: {
          ne: [
            p("'Neither...nor' मा नजिकको कर्ता 'students' (बहुवचन) र 'right now' (वर्तमान) अनुसार **are** लाग्छ।"),
          ],
          en: [
            p(
              "With *neither...nor*, the verb matches the closer subject (*students*, plural present $\\implies$ **are**).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-g-tenses-verbs",
    code: "eng-t3-articles-prepositions",
    titleNe: "Articles (a, an, the) र Prepositions को सही प्रयोग",
    titleEn: "Mastering Articles (a/an/the) & Prepositions (in/on/at)",
    prefix: "English Grammar 3: Articles & Prepositions",
    lessonNe: [
      p(
        "**a / an** ले अक्षर होइन **पहिलो उच्चारण ध्वनि (Sound)** हेर्छ: *an hour / an MBA / an honest man* (स्वर ध्वनि अ/आ/ए), तर *a university / a European / a one-eyed man* (य/व व्यञ्जन ध्वनि)!",
      ),
      list([
        "**The:** निश्चित वस्तु, नदी, हिमाल शृङ्खला (*the Himalayas* — तर एकल हिमाल *Mt. Everest* मा लाग्दैन!), धार्मिक ग्रन्थ, समाचारपत्र, वाद्यवादन (*play the guitar*), र Superlative (*the tallest*)।",
        "**Zero Article (×):** भाषा (*English*), खेल (*football*), रोग, देश (बहुवचन/संघबाहेक — *the USA, the UK*), र सामान्य भोजन (*breakfast*)।",
        "**at / on / in (समय र स्थान):** सानो बिन्दु/निश्चित घडीमा **at** (*at 6 AM, at the door*), दिन/मिति/सतहमा **on** (*on Sunday, on May 5, on the table*), र महिना/वर्ष/ऋतु/भित्रमा **in** (*in 2082, in winter, in Nepal*)।",
      ]),
    ],
    lessonEn: [
      p(
        "Articles depend on **pronunciation sound**, not spelling letter, and whether a noun is **specific vs general**:",
      ),
      table(
        ["Article / Prep", "Golden Rule", "Tricky Examples"],
        [
          [
            "**a** vs **an**",
            "Consonant sound vs Vowel sound",
            "*a **u**niversity*, *a **o**ne-rupee coin*, ***an h**onest boy*, ***an M**A*",
          ],
          [
            "**the**",
            "Unique, second mention, rivers, ranges, superlatives",
            "*the Bagmati, the Himalayas, the sun, the best*; NO 'the' before *Mt. Everest* or *Nepal*",
          ],
          [
            "**at / on / in** (Time)",
            "Clock/noon $\\to$ Days/dates $\\to$ Months/years",
            "***at** 7 PM, **at** night, **on** Monday, **in** July, **in** 2025*",
          ],
          [
            "**since** vs **for**",
            "Point of time vs Duration",
            "***since** 2021 / morning*; ***for** three hours / ages*",
          ],
        ],
        "Articles & Core Prepositions",
      ),
    ],
    noteNe: [
      p(
        "मृत्यु कारण (रोगले: **died of** cancer), निर्भर हुनु (**depend on**), सिपालु (**good at**), र रूचि (**interested in**) जस्ता Fixed prepositions सधैँ सम्झनुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Write *discuss the issue* (no 'about'), *reach home* (no 'at'), *senior **to*** (never 'than'), and *angry **with** a person / **at** something*.",
      ),
    ],
    exampleNe: [
      p("खाली ठाउँ भर्नुहोस्: *He is ______ MSc student who wants to climb ______ Mt. Everest.*"),
      step(1, "*MSc* को उच्चारण 'एम्.एस्.सी' स्वर ध्वनिबाट आउने हुँदा **an MSc student**।"),
      step(2, "*Mt. Everest* एकल शिखर (Mountain peak) भएकाले यहाँ Article लाग्दैन (**×**)।"),
    ],
    exampleEn: [
      p("Fill with `in`, `on`, or `at`: *Our exam starts ______ 8:00 AM ______ Tuesday ______ Baisakh.*"),
      step(1, "Exact time $\\to$ **at** 8:00 AM; Day $\\to$ **on** Tuesday; Month $\\to$ **in** Baisakh."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("सही Article छान्नुहोस्: *My elder brother is ______ university lecturer in Kathmandu.*")],
      en: [p("Choose the correct article: *My elder brother is ______ university lecturer in Kathmandu.*")],
      options: [
        opt("a", "a", "a"),
        opt("b", "an", "an"),
        opt("c", "the", "the"),
        opt("d", "zero article (×)", "no article"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "'university' को उच्चारण 'युनिभर्सिटी' (व्यञ्जन ध्वनि /j/) बाट हुन्छ, स्वरबाट होइन।",
            en: "'university' begins with a consonant /j/ ('yoo') sound, not a vowel sound.",
          },
          c: {
            ne: "पहिलो पटक सामान्य पेशा चिनाउँदा 'the' आवश्यक पर्दैन।",
            en: "Introducing one unspecified lecturer takes an indefinite article.",
          },
          d: {
            ne: "एकवचन गणनीय संज्ञा 'lecturer' मा article चाहिन्छ।",
            en: "Singular countable noun 'lecturer' requires an article.",
          },
        }),
        explanation: {
          ne: [p("'university' को सुरुवाती ध्वनि 'य' (Consonant sound) भएकाले **a** लाग्छ।")],
          en: [p("Because 'university' starts with a consonant /j/ sound, **a** is required.")],
        },
      },
    },
  },

  // ── Chapter 2: Active/Passive Voice, Reported Speech & Conditionals ────────
  {
    parentCode: "eng-g-voice-speech",
    code: "eng-t4-active-passive-voice",
    titleNe: "Active र Passive Voice (कर्मवाच्य) रूपान्तरण नियम",
    titleEn: "Active & Passive Voice Transformations",
    prefix: "English Grammar 4: Active & Passive Voice",
    lessonNe: [
      p(
        "कर्ता प्रधान वाक्य (**Active**) बाट कर्म प्रधान (**Passive**) बनाउँदा: **Object $\\to$ Subject**, उपयुक्त **be + $V_3$**, र आवश्यक परे मात्र **by + Agent** राखिन्छ:",
      ),
      table(
        ["Active Form", "Passive Form", "Example"],
        [
          ["$V_1 / V_5$", "is / am / are + $V_3$", "*She writes poems $\\to$ Poems are written by her.*"],
          ["$V_2$", "was / were + $V_3$", "*Raju broke the cup $\\to$ The cup was broken by Raju.*"],
          [
            "is/are/was + $V_4$",
            "is/are/was + **being** + $V_3$",
            "*They are building a bridge $\\to$ A bridge is being built.*",
          ],
          [
            "has/have/had + $V_3$",
            "has/have/had + **been** + $V_3$",
            "*Someone stole my pen $\\to$ My pen has been stolen.*",
          ],
          [
            "Modal ($can/must/will$) + $V_1$",
            "Modal + **be** + $V_3$",
            "*We must help the poor $\\to$ The poor must be helped.*",
          ],
          [
            "Imperative ($Open\\; the\\; door$)",
            "**Let** + Obj + **be** + $V_3$",
            "*Let the door be opened.*",
          ],
        ],
        "Voice परिवर्तन तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Only **transitive verbs** (verbs with an object) convert into Passive Voice, always built around **be-verb + $V_3$ (Past Participle)**:",
      ),
      list([
        "**Drop vague agents** (*someone, somebody, people, they, nobody* $\\to$ omit *'by them'*).",
        "**Two objects:** *'She gave **me a book**'* $\\to$ *'I was given a book by her'* OR *'A book was given to me by her'*.",
        "**Who questions:** *'Who broke this?'* $\\to$ *'By whom was this broken?'*",
      ]),
    ],
    noteNe: [
      p(
        "अनिश्चित कर्ता *Someone, Somebody, Nobody, People* आएमा Passive मा **by someone/people लेखिँदैन** (*People speak Nepali here $\\to$ Nepali is spoken here*)।",
      ),
    ],
    noteEn: [
      p(
        "When converting *Nobody saw him* to Passive, keep the negative meaning: *He was **not** seen (by anyone)*.",
      ),
    ],
    exampleNe: [
      p("Passive बनाउनुहोस्: *Someone has stolen my bicycle.*"),
      step(1, "कर्म *My bicycle* अगाडि ल्याउनुहोस् (एकवचन)।"),
      step(2, "Present Perfect Passive $\\implies$ *has been + $V_3$* र *someone* हटाउने।"),
      step(3, "उत्तर: **My bicycle has been stolen.**"),
    ],
    exampleEn: [
      p("Change into Passive: *Who teaches you Mathematics?*"),
      step(1, "*Who* shifts to *By whom* (or *Who ... by*)."),
      step(2, "Simple Present interrogative $\\implies$ **By whom are you taught Mathematics?**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("वाक्य *'They are repairing the highway.'* को सही Passive रूप कुन हो ?")],
      en: [p("Choose the correct passive form of: *'They are repairing the highway.'*")],
      options: [
        opt("a", "The highway is repaired by them.", "The highway is repaired by them."),
        opt("b", "The highway is being repaired.", "The highway is being repaired."),
        opt("c", "The highway has been repaired.", "The highway has been repaired."),
        opt("d", "The highway was being repaired.", "The highway was being repaired."),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "Continuous वाक्यमा 'being' छुट्यो।", en: "Continuous passive requires 'being'." },
          c: {
            ne: "'has been' Perfect का लागि हो, Continuous का लागि होइन।",
            en: "'has been' shifts the aspect to Perfect.",
          },
          d: { ne: "'was' ले वर्तमानलाई भूतमा बदल्छ।", en: "'was' wrongly shifts Present tense to Past." },
        }),
        explanation: {
          ne: [
            p(
              "Present Continuous Active (`are + V₄`) को Passive रूप `is/are + being + V₃` हुन्छ र अनिश्चित 'by them' हट्छ।",
            ),
          ],
          en: [p("Present Continuous maps to `is being repaired`, dropping vague agent `by them`.")],
        },
      },
    },
  },
  {
    parentCode: "eng-g-voice-speech",
    code: "eng-t5-reported-speech-direct-indirect",
    titleNe: "Direct र Indirect Speech (प्रत्यक्ष / परोक्ष कथन)",
    titleEn: "Reported Speech: Statements, Questions & Commands",
    prefix: "English Grammar 5: Reported Speech",
    lessonNe: [
      p(
        "अर्काको भनाइ आफ्नै शब्दमा बताउँदा (Reporting verb भूतकाल **said/told** मा भएमा) काल, सर्वनाम (SON नियम: **1st $\\to$ Subject, 2nd $\\to$ Object, 3rd $\\to$ No change**) र समय/दूरी सूचक शब्द बदलिन्छन्:",
      ),
      table(
        ["प्रकार", "Reporting Verb + Conjunction", "प्रमुख परिवर्तन"],
        [
          [
            "Statement (कथन)",
            "said / told + **that**",
            "$V_1\\to V_2$, $is\\to was$, $V_2\\to had\\;V_3$, $will\\to would$",
          ],
          ["Yes/No प्रश्न", "asked + **if / whether**", "प्रश्नवाचक क्रम हटाई **कर्ता + क्रिया** (Statement क्रम)"],
          [
            "Wh-प्रश्न",
            "asked + **उही Wh-शब्द**",
            "*what/where/why* पछि सिधै कर्ता + क्रिया (`asked where he lived`)",
          ],
          [
            "Command / Request",
            "ordered / requested / advised + **to / not to**",
            "*to + $V_1$* / *not to + $V_1$* (`told me to sit down`)",
          ],
        ],
        "Indirect Speech रूपान्तरण नियम",
      ),
    ],
    lessonEn: [
      p(
        "When the reporting verb is in the past (`said` / `asked`), shift tenses **one step back** (unless stating a **universal truth** like *The sun rises in the east*), and change pronouns + time words (*today $\\to$ that day, yesterday $\\to$ the day before, tomorrow $\\to$ the next day, here $\\to$ there, this $\\to$ that*):",
      ),
      list([
        "**Statements:** `said to me` $\\to$ `told me that ...`",
        "**Yes/No Questions:** `asked me if/whether + Subject + Verb` (NO `did/do` or question mark!).",
        "**Wh-Questions:** `asked me + Wh-word + Subject + Verb` (NOT *asked where did he go*, write *asked where he had gone*!).",
        "**Imperatives:** `ordered/requested/advised + object + (not) to + V₁`.",
      ]),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "Indirect प्रश्नमा कहिल्यै क्रिया अगाडि नराख्नुहोस्: *He asked where I lived.* (सही), *He asked where did I live.* (गलत!)",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Never keep inverted question word order or `?` in Reported Questions: write *She asked me what my name **was***, NOT *what was my name?*",
      ),
    ],
    exampleNe: [
      p(
        "Indirect बनाउनुहोस्: *The teacher said, 'Open your books.'* र *Hari said to me, 'Where do you live?'*",
      ),
      step(1, "*The teacher **told/asked the students to open their** books.*"),
      step(2, "*Hari **asked me where I lived**.*"),
    ],
    exampleEn: [
      p("Report: *Sita said, 'Water boils at 100°C.'*"),
      step(1, "Scientific/universal truths do **not** backshift tense even after `said`."),
      step(2, "Answer: **Sita said that water boils at 100°C.**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("Indirect बनाउँदा कुन सही छ ? *Ram said to me, 'Are you busy tomorrow?'*")],
      en: [p("Which sentence correctly reports: *Ram said to me, 'Are you busy tomorrow?'*")],
      options: [
        opt("a", "Ram asked me if I was busy the next day.", "Ram asked me if I was busy the next day."),
        opt("b", "Ram asked me if was I busy tomorrow.", "Ram asked me if was I busy tomorrow."),
        opt("c", "Ram told me that I am busy the next day.", "Ram told me that I am busy the next day."),
        opt("d", "Ram asked me that if I was busy today.", "Ram asked me that if I was busy today."),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "'was I' प्रश्नवाचक क्रम रह्यो र 'tomorrow' बदलिएन।",
            en: "Keeps inverted question order ('was I') and unshifted 'tomorrow'.",
          },
          c: {
            ne: "Yes/No प्रश्नमा 'told that' होइन 'asked if' लाग्छ र काल 'am' बदलिन्छ।",
            en: "Uses statement 'told that' and fails to backshift 'are'.",
          },
          d: { ne: "'that' र 'if' सँगै प्रयोग हुँदैन।", en: "Never pair 'that' and 'if' together." },
        }),
        explanation: {
          ne: [p("Yes/No प्रश्नमा `asked + if + कर्ता + क्रिया (was)` र `tomorrow → the next day` हुन्छ।")],
          en: [p("Uses `asked me if`, statement order `I was`, and `tomorrow → the next day`.")],
        },
      },
    },
  },
  {
    parentCode: "eng-g-voice-speech",
    code: "eng-t6-conditional-clauses-if-unless",
    titleNe: "सर्तवाचक वाक्य (Conditionals: Types 0, 1, 2, 3 र Unless)",
    titleEn: "Conditional Sentences (Types 0, 1, 2, 3 & Unless)",
    prefix: "English Grammar 6: Conditional Sentences",
    lessonNe: [
      table(
        ["प्रकार", "If-Clause (सर्त)", "Main Clause (परिणाम)", "प्रयोग / अर्थ"],
        [
          [
            "Type 0 (वैज्ञानिक सत्य)",
            "Simple Present ($V_1/V_5$)",
            "Simple Present ($V_1/V_5$)",
            "*If you heat ice, it melts.*",
          ],
          [
            "Type 1 (सम्भावित भविष्य)",
            "Simple Present ($V_1/V_5$)",
            "will / can / may + $V_1$",
            "*If it rains, we will stay home.*",
          ],
          [
            "Type 2 (काल्पनिक वर्तमान)",
            "Simple Past ($V_2$ / **were**)",
            "would / could + $V_1$",
            "*If I **were** a bird, I would fly.*",
          ],
          [
            "Type 3 (बितिसकेको पछुतो)",
            "Past Perfect (**had + $V_3$**)",
            "would have + $V_3$",
            "*If she had studied, she would have passed.*",
          ],
        ],
        "४ प्रकारका सर्तवाचक वाक्यहरू",
      ),
    ],
    lessonEn: [
      p("Conditional sentences follow strict tense symmetry between the `if`-clause and result clause:"),
      table(
        ["Conditional Type", "If-Clause", "Result Clause", "Meaning"],
        [
          [
            "Zero (Universal fact)",
            "Present Simple",
            "Present Simple",
            "Always true (*If you mix red and blue, you get purple.*)",
          ],
          [
            "First (Real likely)",
            "Present Simple",
            "`will/can` + $V_1$",
            "Likely future (*If you hurry, you will catch the bus.*)",
          ],
          [
            "Second (Unreal present)",
            "Past Simple / **were**",
            "`would/could` + $V_1$",
            "Imaginary now (*If I had wings, I would fly.*)",
          ],
          [
            "Third (Unreal past)",
            "`had` + $V_3$",
            "`would have` + $V_3$",
            "Past regret (*If he had called, I would have gone.*)",
          ],
        ],
        "Conditional Formula Table",
      ),
    ],
    noteNe: [
      p(
        "**Unless = If ... not**: *Unless you work hard, you will fail* = *If you don't work hard, you will fail*। काल्पनिक Type 2 मा `I/he/she` सबैसँग **were** प्रयोग हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "NEVER use `will` or `would` inside the `if`-clause itself (write *If she **comes***, NOT *If she will come*; write *Had he studied*, NOT *If he would have studied*).",
      ),
    ],
    exampleNe: [
      p("पूरा गर्नुहोस्: *If I ______ (know) his address, I would visit him today.*"),
      step(1, "दोस्रो खण्डमा `would + V₁` भएकाले यो **Type 2** काल्पनिक वाक्य हो।"),
      step(2, "त्यसैले `if`- खण्डमा $V_2$ (**knew**) लाग्छ।"),
    ],
    exampleEn: [
      p("Convert without changing meaning: *If you do not water the plants, they will die.* (Use `Unless`)"),
      step(1, "Replace `If ... do not` with `Unless`: **Unless you water the plants, they will die.**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("Type 3 सर्तवाचक वाक्य पूरा गर्नुहोस्: *If they had left earlier, they ______ the first train.*")],
      en: [p("Complete the conditional sentence: *If they had left earlier, they ______ the first train.*")],
      options: [
        opt("a", "will catch", "will catch"),
        opt("b", "would catch", "would catch"),
        opt("c", "would have caught", "would have caught"),
        opt("d", "caught", "caught"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "'will catch' Type 1 (Simple Present सँग) मात्र लाग्छ।",
            en: "'will catch' pairs with Simple Present (Type 1).",
          },
          b: {
            ne: "'would catch' Type 2 (Simple Past सँग) मात्र लाग्छ।",
            en: "'would catch' pairs with Simple Past (Type 2).",
          },
          d: { ne: "Past Perfect सँग मुख्य खण्डमा केवल V₂ मिल्दैन।", en: "Type 3 requires 'would have + V₃'." },
        }),
        explanation: {
          ne: [
            p(
              "If-खण्डमा Past Perfect (`had + V₃`) हुँदा मुख्य खण्डमा `would have + V₃` (**would have caught**) प्रयोग हुन्छ।",
            ),
          ],
          en: [
            p(
              "Past Perfect (`had left`) in the if-clause requires `would have + V₃` (**would have caught**) in Type 3.",
            ),
          ],
        },
      },
    },
  },

  // ── Chapter 3: Question Tags, Connectives & Modals ─────────────────────────
  {
    parentCode: "eng-g-clauses-tags",
    code: "eng-t7-question-tags-inversion",
    titleNe: "प्रश्न ट्याग (Question Tags) का विशेष नियमहरू",
    titleEn: "Question Tags: Standard Rules & Special Exceptions",
    prefix: "English Grammar 7: Question Tags",
    lessonNe: [
      p(
        "सकारात्मक कथनमा **नकारात्मक ट्याग**, र नकारात्मक कथनमा **सकारात्मक ट्याग** लाग्छ (सधैँ संक्षिप्त रूप र सर्वनाम *pronoun* मात्र प्रयोग गरी अन्त्यमा `?` राखिन्छ):",
      ),
      table(
        ["विशेष वाक्य", "सही Question Tag", "कारण"],
        [
          [
            "*I am ready, ______?*",
            "**aren't I?**",
            "*I am* को नकारात्मक ट्याग सधैँ `aren't I` हुन्छ (*amn't I* होइन)",
          ],
          [
            "*Let's go home, ______?*",
            "**shall we?**",
            "*Let's* प्रस्तावमा `shall we?` तर *Let me/him* आदेशमा `will you?`",
          ],
          [
            "*Open the window, ______?*",
            "**will you?**",
            "आदेश/अनुरोध (Imperative) मा सकारात्मक/नकारात्मक दुवैमा `will you?`",
          ],
          [
            "*Everybody / Everyone / Nobody came, ______?*",
            "**didn't they? / did they?**",
            "*Everyone/Nobody* मा सर्वनाम **they** र *Nobody/Seldom/Hardly/Never* नकारात्मक हुन्!",
          ],
          [
            "*Nothing is impossible, ______?*",
            "**is it?**",
            "*Nothing/Everything* मा सर्वनाम **it** प्रयोग हुन्छ",
          ],
        ],
        "प्रश्न ट्यागका विशेष अपवादहरू",
      ),
    ],
    lessonEn: [
      p(
        "Base rule: **Positive statement $\\to$ Negative contracted tag**; **Negative statement $\\to$ Positive tag**, always ending with a subject **pronoun**:",
      ),
      list([
        "**`I am` exception:** *I am late, **aren't I?*** (Negative uses *am I not? / aren't I?* — *I am not late, **am I?***).",
        "**Hidden negatives** (*never, seldom, hardly, rarely, scarcely, barely, little, few, nobody, nothing*) take **positive tags**: *She hardly smiles, **does she?***",
        "**Everyone / Someone / Nobody:** take **plural pronoun `they`** (*Everyone likes music, **don't they?***).",
        "**`Let's` vs Imperatives:** *Let's study, **shall we?*** vs *Pass the salt / Don't shout, **will you?***",
      ]),
    ],
    noteNe: [
      p(
        "*I'd rather* = *I would rather* $\\to$ `wouldn't I?`; तर *I'd better* = *I had better* $\\to$ `hadn't I?`!",
      ),
    ],
    noteEn: [
      p(
        "Distinguish `'s` and `'d` carefully: *He's waiting* (`isn't he?`) vs *He's finished* (`hasn't he?`); *He'd better go* (`hadn't he?`) vs *He'd like tea* (`wouldn't he?`).",
      ),
    ],
    exampleNe: [
      p("सही ट्याग लेख्नुहोस्: (क) *Nobody helped us, ______?* (ख) *Don't make noise, ______?*"),
      step(1, "(क) *Nobody* नकारात्मक र बहुवचन सर्वनाम *they*, र *helped* ($V_2$) भएकाले: **did they?**"),
      step(2, "(ख) नकारात्मक आदेश (Imperative) मा पनि: **will you?**"),
    ],
    exampleEn: [
      p("Add the tag: *He seldom visits his village, ______?*"),
      step(1, "*Seldom* is negative in meaning, and *visits* is Simple Present ($V_5$)."),
      step(2, "Tag: **does he?**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("सही Question Tag छान्नुहोस्: *Everyone enjoyed the cultural programme, ______?*")],
      en: [p("Select the correct question tag: *Everyone enjoyed the cultural programme, ______?*")],
      options: [
        opt("a", "didn't he?", "didn't he?"),
        opt("b", "didn't they?", "didn't they?"),
        opt("c", "did they?", "did they?"),
        opt("d", "wasn't it?", "wasn't it?"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'Everyone/Everybody' सँग ट्यागमा 'he' होइन 'they' राखिन्छ।",
            en: "'Everyone' takes the pronoun 'they' in question tags.",
          },
          c: {
            ne: "कथन सकारात्मक भएकाले ट्याग नकारात्मक हुनुपर्छ।",
            en: "Positive statement takes a negative tag.",
          },
          d: {
            ne: "मुख्य क्रिया Simple Past 'enjoyed' भएकाले auxiliary 'did' चाहिन्छ।",
            en: "Action verb 'enjoyed' takes 'didn't', not 'wasn't'.",
          },
        }),
        explanation: {
          ne: [p("कथन सकारात्मक ($V_2$ enjoyed) र कर्ता *Everyone* भएकाले ट्याग **didn't they?** हुन्छ।")],
          en: [p("Positive past statement + indefinite plural-tag pronoun *they* gives **didn't they?**")],
        },
      },
    },
  },
  {
    parentCode: "eng-g-clauses-tags",
    code: "eng-t8-connectives-causative-relative",
    titleNe: "संयोजक (Although / Because / In spite of), Relative र Causative",
    titleEn: "Connectives, Relative Pronouns & Causative Verbs",
    prefix: "English Grammar 8: Connectives & Causatives",
    lessonNe: [
      list([
        "**कारण (Reason):** `Because / Since / As + वाक्य (S+V)` vs `Because of / Due to + संज्ञा वा V-ing`।",
        "**विपरीत अर्थ (Contrast):** `Although / Though / Even though + वाक्य` vs `In spite of / Despite + संज्ञा वा V-ing` (*Despite** मा *of* लाग्दैन!)।",
        "**Relative Clauses:** व्यक्ति **who** (कर्ता) / **whom** (कर्म) / **whose** (सम्बन्ध), वस्तु **which/that**, ठाउँ **where**, समय **when**।",
        "**Causative Verbs (अर्काबाट काम गराउँदा):** `make/have + व्यक्ति + V₁` (*I made him laugh*), `get + व्यक्ति + **to** + V₁` (*I got him **to** wash the car*), तर `have/get + **वस्तु** + V₃` (*I had my hair **cut***)।",
      ]),
    ],
    lessonEn: [
      table(
        ["Concept", "Pattern + Clause ($S+V$)", "Pattern + Noun / Gerund (`V-ing`)"],
        [
          ["Reason", "*Because / Since / As* it rained...", "*Because of / Owing to* the heavy rain..."],
          ["Contrast", "*Although / Even though* he was ill...", "*In spite of / Despite* his illness..."],
          ["Purpose", "*so that / in order that* + $S$ + can/could", "*to / in order to* + $V_1$"],
        ],
        "Clause vs Phrase Connectives",
      ),
      p(
        "**Causatives:** `Subject + make + person + V₁` (force) | `Subject + get + person + to V₁` (persuade) | `Subject + have/get + object + V₃` (service done for you).",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Although** सँग **but** कहिल्यै नजोड्नुहोस् र **Despite** पछाडि **of** कहिल्यै नराख्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Never combine *Although ... but* in one sentence, and never write *Despite of* (*Despite his poverty* or *In spite of his poverty*).",
      ),
    ],
    exampleNe: [
      p(
        "रूपान्तरण गर्नुहोस्: (क) *Although she was tired, she finished her homework.* (`In spite of` बाट) (ख) *My bicycle needs repair, so I got a mechanic ______ (fix) it.*",
      ),
      step(1, "(क) **In spite of being tired**, she finished her homework."),
      step(2, "(ख) `get + व्यक्ति` भएकाले infinitive: **to fix**।"),
    ],
    exampleEn: [
      p("Fill with `made`, `cut`, or `to cut`: *Yesterday I went to the barber and had my hair ______.*"),
      step(1, "*my hair* is an inanimate **object** receiving the action (`had + object + V₃`)."),
      step(2, "Answer: **cut** ($V_3$ of cut is cut)."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("सही वाक्य छान्नुहोस्: *______ the heavy rainfall, the football match continued.*")],
      en: [p("Choose the correct connective: *______ the heavy rainfall, the football match continued.*")],
      options: [
        opt("a", "Although", "Although"),
        opt("b", "Because", "Because"),
        opt("c", "In spite of", "In spite of"),
        opt("d", "Despite of", "Despite of"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "'Although' पछाडि पूरा वाक्य (कर्ता + क्रिया) चाहिन्छ; यहाँ संज्ञा पदावली मात्र छ।",
            en: "'Although' requires a full Subject+Verb clause, not a noun phrase.",
          },
          b: {
            ne: "अर्थ विपरीत छ (वर्षा हुँदा पनि खेल चलिरह्यो), कारण होइन।",
            en: "'Because' reverses the contrast meaning.",
          },
          d: {
            ne: "'Despite' सँग कहिल्यै 'of' लाग्दैन।",
            en: "'Despite of' is grammatically incorrect (never use 'of' with Despite).",
          },
        }),
        explanation: {
          ne: [
            p(
              "विपरीत अर्थमा संज्ञा पदावली ('the heavy rainfall') अगाडि **In spite of** (वा Despite) प्रयोग हुन्छ।",
            ),
          ],
          en: [p("**In spite of** pairs correctly with a noun phrase to show contrast.")],
        },
      },
    },
  },
  {
    parentCode: "eng-g-clauses-tags",
    code: "eng-t9-modals-degrees-comparison",
    titleNe: "Modal Verbs (can/must/should/used to) र विशेषणका डिग्री",
    titleEn: "Modal Auxiliaries & Degrees of Comparison",
    prefix: "English Grammar 9: Modals & Adjectives",
    lessonNe: [
      list([
        "**Modal Verbs (सधैँ पछाडि $V_1$):** `can/could` (क्षमता/विनम्र अनुरोध), `may/might` (अनुमति/सम्भावना), `must` (बाध्यता वा बलियो अनुमान: *He hasn't eaten all day; he **must** be hungry*), `should / ought to` (सल्लाह/कर्तव्य), `used to` (पुरानो बानी)।",
        "**Degrees of Comparison (Positive → Comparative → Superlative):** छोटो शब्दमा `-er / -est` (*tall, taller, tallest*), लामो शब्दमा `more / most` (*more beautiful, most beautiful*), अनियमित: **good → better → best**, **bad → worse → worst**।",
      ]),
    ],
    lessonEn: [
      p(
        "**Modal Auxiliaries** never add `-s` or `to` directly after them (except `ought to / used to`), and express probability, obligation, ability, or advice:",
      ),
      list([
        "**Obligation:** *must* (internal/strict rule) vs *should / ought to* (advice). Negatives differ: *mustn't* = prohibited vs *needn't / don't have to* = unnecessary!",
        "**Adjective Comparison Traps:** Never write double comparatives (*more better* ❌). Use *No other ... as tall as* $\\leftrightarrow$ *taller than any other* $\\leftrightarrow$ *the tallest*.",
      ]),
    ],
    noteNe: [
      p("**mustn't** = गर्नु निषेध छ (*You mustn't park here*), तर **don't have to / needn't** = गर्नु जरुरी छैन।"),
    ],
    noteEn: [
      p(
        "Past deduction uses **must have + $V_3$**: *The roads are wet; it **must have rained** last night.*",
      ),
    ],
    exampleNe: [
      p("Superlative बाट Positive बनाउनुहोस्: *Mt. Everest is the highest peak in the world.*"),
      step(1, "**No other peak** in the world is **as high as** Mt. Everest."),
    ],
    exampleEn: [
      p("Transform into Comparative: *Pokhara is one of the cleanest cities in Nepal.*"),
      step(1, "*one of the + superlative* uses *than **most other** + plural noun*."),
      step(2, "**Pokhara is cleaner than most other cities in Nepal.**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("वाक्य पूरा गर्नुहोस्: *The grass is soaking wet; it ______ heavily last night.*")],
      en: [
        p(
          "Complete with the best modal deduction: *The grass is soaking wet; it ______ heavily last night.*",
        ),
      ],
      options: [
        opt("a", "must rain", "must rain"),
        opt("b", "must have rained", "must have rained"),
        opt("c", "should rain", "should rain"),
        opt("d", "can't have rained", "can't have rained"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'last night' बितिसकेको समयमा 'must + V₁' प्रयोग हुँदैन।",
            en: "'must + V₁' applies to present/future, not 'last night'.",
          },
          c: {
            ne: "'should rain' सल्लाह/अपेक्षा हो, प्रमाण सहितको भूत अनुमान होइन।",
            en: "'should rain' expresses expectation/advice, not past certainty.",
          },
          d: {
            ne: "घाँस भिजेकाले नपरेको अनुमान विपरीत भयो।",
            en: "Contradicts the evidence of soaking wet grass.",
          },
        }),
        explanation: {
          ne: [p("प्रत्यक्ष प्रमाण देखेर बितिसकेको कुरामा बलियो अनुमान गर्न **must have + V₃** प्रयोग गरिन्छ।")],
          en: [p("Past logical deduction based on present evidence uses **must have + V₃**.")],
        },
      },
    },
  },

  // ── Chapter 4: Academic & Professional Writing ─────────────────────────────
  {
    parentCode: "eng-w-academic-pro",
    code: "eng-t10-formal-letters-emails-applications",
    titleNe: "औपचारिक पत्र, निवेदन, इमेल र सम्पादकलाई चिठी",
    titleEn: "Formal Letters, Job Applications & Professional Emails",
    prefix: "English Writing 1: Formal Letters & Emails",
    lessonNe: [
      p(
        "नेपालका परीक्षा (SEE / +2) र कार्यालयमा **Block Format** (बायाँ किनाराबाट सबै भाग मिल्ने) औपचारिक पत्र लेखिन्छ:",
      ),
      list([
        "**१. प्रेषकको ठेगाना र मिति** (लेखकको नाम यहाँ होइन, अन्त्यमा!),",
        "**२. प्रापकको पद र संस्था** (*The Principal / The Editor, The Rising Nepal*),",
        "**३. Subject:** १ छोटो र स्पष्ट शीर्षक (रेखांकित वा गाढा),",
        "**४. अभिवादन:** *Sir/Madam* (नाम नचिनेको भए) → **अन्त्य:** *Yours faithfully* (नाम थाहा भए *Yours sincerely*),",
        "**५. अनुच्छेद ३ भाग:** (क) उद्देश्य, (ख) मुख्य विवरण/समस्या/योग्यता, (ग) अनुरोध/निष्कर्ष।",
      ]),
    ],
    lessonEn: [
      p(
        "Use the clean **Left-Aligned Full Block Format** for all SEE/NEB exams, scholarship requests, Letters to the Editor, and workplace emails:",
      ),
      table(
        ["Section", "Letter Content", "Modern Professional Email Equivalent"],
        [
          ["Top Block", "Sender's address + Date (NEVER writer's name here)", "`From` header auto-filled"],
          [
            "Recipient + Subject",
            "Title/Org address + crisp `Subject: ...` line",
            "Clear `To:` + specific `Subject: Application for ...`",
          ],
          [
            "Salutation → Body",
            "*Dear Sir/Madam,* + Purpose $\\to$ Details $\\to$ Action",
            "Polite greeting + 3 concise paragraphs (no SMS slang)",
          ],
          [
            "Sign-off",
            "*Yours faithfully* (unknown name) / *sincerely* (named)",
            "*Sincerely / Best regards,* + Name & phone",
          ],
        ],
        "Formal Letter vs Professional Email Structure",
      ),
    ],
    noteNe: [p("परीक्षाको औपचारिक पत्रमा **`Your's`** भनी apostrophe नराख्नुहोस् — सही हिज्जे **`Yours`** हो!")],
    noteEn: [
      callout(
        "commonMistake",
        "Write **Yours faithfully** (no apostrophe in *Yours*!). Match *Dear Sir/Madam* $\\to$ *Yours faithfully*, and *Dear Mr. Sharma* $\\to$ *Yours sincerely*.",
      ),
    ],
    exampleNe: [
      p(
        "नगरपालिकाको सडक बत्ती बिग्रिएको विषयमा सम्पादकलाई चिठी (Letter to the Editor) को सुरुवाती ढाँचा कस्तो हुन्छ ?",
      ),
      step(
        1,
        "*To, The Editor, The Himalayan Times, Kathmandu — Subject: Urgent need to repair streetlights in Ward 4.*",
      ),
      step(
        2,
        "*Through the columns of your esteemed daily, I wish to draw the attention of the concerned authorities to...*",
      ),
    ],
    exampleEn: [
      p("Write an effective opening line for a job application email seen in a newspaper."),
      step(
        1,
        "*With reference to your advertisement in The Kathmandu Post dated 20 November for the post of Junior Accountant, I wish to apply for the position.*",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "अपरिचित प्रापकलाई *'Dear Sir/Madam,'* बाट सुरु गरिएको औपचारिक पत्रको अन्त्यमा कुन अभिवादन (Sign-off) सबैभन्दा उपयुक्त हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Which complementary close correctly matches an official letter beginning with *'Dear Sir/Madam,'*?",
        ),
      ],
      options: [
        opt("a", "Yours lovingly,", "Yours lovingly,"),
        opt("b", "Your's faithfully,", "Your's faithfully,"),
        opt("c", "Yours faithfully,", "Yours faithfully,"),
        opt("d", "See you soon,", "See you soon,"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "'lovingly' परिवार/साथीको अनौपचारिक पत्रमा मात्र प्रयोग हुन्छ।",
            en: "'lovingly' is strictly informal for family letters.",
          },
          b: { ne: "'Yours' मा apostrophe (') राखिँदैन।", en: "'Your's' has an incorrect apostrophe." },
          d: { ne: "'See you soon' अनौपचारिक वाक्य हो।", en: "'See you soon' is casual, not formal." },
        }),
        explanation: {
          ne: [p("नाम नखुलेको *Sir/Madam* सम्बोधनमा **Yours faithfully** (apostrophe बिना) मानक रूप हो।")],
          en: [
            p(
              "Formal letters starting with *Dear Sir/Madam* close with **Yours faithfully** (no apostrophe).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-w-academic-pro",
    code: "eng-t11-essays-reports-cv-writing",
    titleNe: "निबन्ध (Essay), प्रतिवेदन (Report) र प्रभावकारी CV लेखन",
    titleEn: "Structured Essays, News/Event Reports & CV Writing",
    prefix: "English Writing 2: Essays, Reports & CVs",
    lessonNe: [
      list([
        "**निबन्ध (Essay — ५ अनुच्छेद संरचना):** (१) आकर्षक परिचय + *Thesis statement*, (२–४) ३ अलग कारण/पक्षका मुख्य अनुच्छेद (*Topic sentence + उदाहरण*), (५) सन्तुलित निष्कर्ष (नयाँ बुँदा नथप्ने)।",
        "**प्रतिवेदन (News / School Event Report):** शीर्षक + *Byline (By... / Kathmandu, Date)* + पहिलो वाक्यमै **को, के, कहिले, कहाँ, किन** (5 Ws) स्पष्ट पार्ने।",
        "**बायोडाटा (CV / Resume):** व्यक्तिगत सम्पर्क, करिअर उद्देश्य, शैक्षिक योग्यता (पछिल्लो डिग्री पहिले — *Reverse chronological*), सीप/तालिम, अनुभव र सन्दर्भ (References)।",
      ]),
    ],
    lessonEn: [
      p("Clear structure beats fancy vocabulary in every high-scoring piece of writing:"),
      table(
        ["Format", "Mandatory Sections", "Scoring Secret"],
        [
          [
            "Opinion / Discursive Essay",
            "Intro (Hook + Thesis) $\\to$ 2–3 Body Paragraphs $\\to$ Conclusion",
            "Each body paragraph argues **one clear idea** with a real example & linker (*However, Moreover*)",
          ],
          [
            "News / Event Report",
            "Headline $\\to$ Byline & Place/Date $\\to$ Lead (5 Ws) $\\to$ Details $\\to$ Quote",
            "Write objectively in **Past Simple** and **Passive Voice**",
          ],
          [
            "Curriculum Vitae (CV)",
            "Contact $\\to$ Profile $\\to$ Education (newest first) $\\to$ Skills $\\to$ Referees",
            "Keep to 1–2 crisp pages; quantify skills (*Fluent English/Nepali, MS Excel*)",
          ],
        ],
        "Academic & Workplace Writing Blueprints",
      ),
    ],
    noteNe: [
      p(
        "लेखनपछि सधैँ **काल (Tense), कर्ता–क्रिया मेल र विरामचिह्न** जाँच्न १ मिनेट छुट्याउनुहोस् — साना व्याकरणिक गल्ती हटाउँदा तुरुन्तै अङ्क बढ्छ।",
      ),
    ],
    noteEn: [
      p(
        "Always list degrees in **reverse chronological order** (latest degree at top) inside an Academic/Job CV.",
      ),
    ],
    exampleNe: [
      p("'Importance of Tourism in Nepal' शीर्षक निबन्धको प्रभावकारी *Thesis statement* कसरी लेख्ने ?"),
      step(
        1,
        "*Endowed with the mighty Himalayas and rich cultural heritage, sustainable tourism boosts Nepal's foreign exchange, local employment, and rural infrastructure.*",
      ),
    ],
    exampleEn: [
      p("Write a strong 2-line opening lead for a school Science Exhibition news report."),
      step(
        1,
        "**Science Exhibition Showcases Young Innovators in Pokhara**\n*By Staff Reporter | Pokhara, Nov 25:* Over 400 students from 18 schools presented solar, robotics, and water-filtration models at a two-day Science Fair yesterday.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "प्रभावकारी बायोडाटा (CV) मा शैक्षिक योग्यता (Academic Qualifications) कुन क्रममा लेख्नु सबैभन्दा मानक मानिन्छ ?",
        ),
      ],
      en: [
        p("In a modern professional CV / Resume, in what order should Academic Qualifications be listed?"),
      ],
      options: [
        opt("a", "सबैभन्दा पुरानो (SEE) माथि र नयाँ तल", "Oldest qualification first (chronological)"),
        opt("b", "अक्षर (Alphabetical) क्रममा", "Alphabetical order by school name"),
        opt(
          "c",
          "सबैभन्दा नयाँ / उच्च योग्यता माथि (Reverse chronological)",
          "Most recent / highest degree first (reverse chronological)",
        ),
        opt("d", "जुनसुकै क्रममा छरिएर", "Random order"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "रोजगारदाताले तुरुन्तै हालको उच्चतम योग्यता हेर्न चाहन्छन्।",
            en: "Recruiters look first at your latest highest degree.",
          },
          b: { ne: "अक्षर क्रमले समय र प्रगति देखिँदैन।", en: "Alphabetical sorting hides academic progression." },
          d: { ne: "अव्यवस्थित सूची अव्यावसायिक देखिन्छ।", en: "Unordered entries look disorganised." },
        }),
        explanation: {
          ne: [
            p(
              "CV मा शैक्षिक योग्यता र कार्य अनुभव सधैँ पछिल्लो/उच्चतम माथि र पुरानो तल (Reverse chronological) राखिन्छ।",
            ),
          ],
          en: [
            p(
              "Modern CVs list education and experience in reverse chronological order so your latest qualification appears first.",
            ),
          ],
        },
      },
    },
  },

  // ── Chapter 5: Reading Strategy, Spoken English & Idioms ───────────────────
  {
    parentCode: "eng-w-speaking-vocab",
    code: "eng-t12-unseen-reading-comprehension",
    titleNe: "पठन बोध (Reading Comprehension) र सारांश लेखन रणनीति",
    titleEn: "Skimming, Scanning & Reading Comprehension Mastery",
    prefix: "English Writing 3: Reading Comprehension Strategy",
    lessonNe: [
      p("अपरिचित गद्यांश (Unseen passage) छिटो र शतप्रतिशत सही बुझ्ने **३ चरणको रणनीति**:"),
      list([
        "**१. Skimming (मूल भाव टिप्ने):** पहिले प्रश्नहरू सरसर्ती हेरेर अनुच्छेदको पहिलो र अन्तिम वाक्य पढ्दै मुख्य विषय बुझ्नुहोस्।",
        "**२. Scanning (शब्द खोज्ने):** मिति, नाम, संख्या जस्ता तथ्यका लागि आँखाले सिधै त्यो कीवर्ड पत्ता लगाउनुहोस्।",
        "**३. संदर्भबाट शब्दार्थ (Vocabulary in context):** अपरिचित शब्दको अघिपछि (*however, means, such as*) बाट सकारात्मक/नकारात्मक भाव र *Part of speech* (नाम/क्रिया/विशेषण) पहिचान गर्नुहोस्।",
      ]),
    ],
    lessonEn: [
      p("Handle any unseen exam passage or technical article accurately in half the time:"),
      list([
        "**Preview Questions First:** Read the 4–5 questions *before* reading line-by-line so your brain filters relevant clues immediately.",
        "**Skim for Gist vs Scan for Facts:** Skim topic sentences (first lines of paragraphs) for the main idea; scan numbers/capitalised names for detail answers.",
        "**Paraphrase Answers:** Answer comprehension questions in complete grammatical sentences using the tense of the question rather than blindly copying irrelevant surrounding lines.",
      ]),
    ],
    noteNe: [
      p(
        "True/False वा Matching मा *always, never, only, every* जस्ता शब्द आएमा अनुच्छेदमा ठ्याक्कै त्यही सीमा छ कि छैन ध्यान दिएर जाँच्नुहोस्।",
      ),
    ],
    noteEn: [
      p(
        "In Vocabulary Synonym questions, match **Parts of Speech**: a verb in the passage must match a verb option; an adverb matches an `-ly` adverb.",
      ),
    ],
    exampleNe: [
      p(
        "अनुच्छेदमा वाक्य छ: *'Although the trek was **arduous**, the breathtaking Himalayan sunrise made every step worth it.'* यहाँ `arduous` को अर्थ के होला ?",
      ),
      step(1, "*Although* ले विपरीत अर्थ देखाउँछ — दोस्रो भाग रमाइलो भएकाले पहिलो भाग कठिन/थाक्ने बुझाउँछ।"),
      step(
        2,
        "र `arduous` संज्ञा वा विशेषण रूपमा *trek* को गुण बताउने **विशेषण (Adjective)** भएकाले अर्थ **difficult / tiring** हुन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "What is the fastest strategy to answer *'According to the passage, in which year did Nepal adopt federalism?'*",
      ),
      step(
        1,
        "**Scan** visually for 4-digit numbers / `federalism` rather than re-reading the whole essay from word one.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("गद्यांशमा मिति, स्थान वा व्यक्तिको नाम जस्तो विशेष तथ्य छिटो पत्ता लगाउन कुन पठन सीप प्रयोग गरिन्छ ?")],
      en: [
        p(
          "Which reading technique is best for quickly locating a specific year, name, or statistic inside a long passage?",
        ),
      ],
      options: [
        opt("a", "Scanning (तथ्य खोजी पठन)", "Scanning"),
        opt("b", "Reciting aloud (जोरले कण्ठ गर्ने)", "Reciting aloud"),
        opt("c", "Word-by-word dictionary lookup", "Checking every word in a dictionary"),
        opt("d", "Guessing without reading", "Guessing without looking"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: { ne: "कण्ठ गर्दा समय बर्बाद हुन्छ र तथ्य खोजी हुँदैन।", en: "Memorising slows down fact lookup." },
          c: {
            ne: "परीक्षामा हरेक शब्दको शब्दकोश हेर्न मिल्दैन र समय लाग्छ।",
            en: "Too slow and unneeded for simple factual lookup.",
          },
          d: { ne: "अन्दाजले गलत उत्तर आउँछ।", en: "Guessing is unreliable." },
        }),
        explanation: {
          ne: [
            p(
              "**Scanning** आँखाको गतिले विशेष कीवर्ड, मिति वा नाम छिटो खोज्ने पठन विधि हो (Skimming चाहिँ मुख्य सारांश बुझ्नका लागि हो)।",
            ),
          ],
          en: [p("**Scanning** sweeps the text rapidly for exact keywords, dates, or names.")],
        },
      },
    },
  },
  {
    parentCode: "eng-w-speaking-vocab",
    code: "eng-t13-daily-spoken-english-functions",
    titleNe: "दैनिक अङ्ग्रेजी संवाद, विनम्र अनुरोध र नेपाली अनुवाद त्रुटि",
    titleEn: "Daily Spoken English Functions & Common Translation Fixes",
    prefix: "English Speaking 1: Daily Spoken Functions",
    lessonNe: [
      p("नेपालीबाट अङ्ग्रेजी बोल्दा वा लेख्दा धेरैले गर्ने गल्ती र त्यसको स्वाभाविक (Natural English) रूप:"),
      table(
        ["अस्वाभाविक / गलत अनुवाद", "सही र स्वाभाविक अङ्ग्रेजी", "अवस्था"],
        [
          [
            "*I am having two brothers.*",
            "**I have two brothers.**",
            "सम्बन्ध / स्वामित्व (*have*, not *am having*)",
          ],
          [
            "*Please return back my book.*",
            "**Please return my book.**",
            "*return* भित्रै *back* अर्थ लुकेको हुन्छ",
          ],
          [
            "*Discuss about the plan.*",
            "**Discuss the plan.**",
            "*discuss / enter / describe* पछि *about/into* नराख्ने",
          ],
          ["*Myself Ram Thapa.*", "**I am Ram Thapa / My name is...**", "आत्मपरिचय"],
        ],
        "आम नेपाली–अङ्ग्रेजी संवाद सुधार तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Sound natural and confident in interviews, classrooms, and workplaces by fixing common direct-translation habits and using polite conversational frames:",
      ),
      table(
        ["Conversational Function", "Natural Polite Expressions"],
        [
          [
            "Polite Request",
            "*Could you please pass me the file? / Would you mind opening the window?* (`+ V-ing`)",
          ],
          [
            "Agreeing / Disagreeing Politely",
            "*I completely agree with you.* / *I see your point, however I think...*",
          ],
          ["Asking Directions", "*Excuse me, could you tell me how to get to the nearest bus stop?*"],
          [
            "Fixing Direct Translations",
            "Say ***open/turn on the light*** (not *open*), ***pass out? No—graduate from college***, ***cousin*** (not *cousin brother*).",
          ],
        ],
        "Everyday Spoken English Kit",
      ),
    ],
    noteNe: [
      p(
        "*'Would you mind + V-ing?'* मा यदि तपाईं सहमत हुनुहुन्छ भने **'No, not at all'** (मलाई कुनै आपत्ति छैन) भनिन्छ — *Yes* भन्दा आपत्ति छ भन्ने अर्थ लाग्छ!",
      ),
    ],
    noteEn: [
      p(
        "Reply **'No, not at all / Of course not'** when agreeing to *'Would you mind helping me?'* (`mind` means `object`).",
      ),
    ],
    exampleNe: [
      p("तलका २ वाक्य सुधार्नुहोस्: (क) *He is my cousin brother.* (ख) *Could you please repeat it again?*"),
      step(1, "(क) **He is my cousin.** (*cousin* ले नै दाजु/भाइ/दिदी/बहिनी बुझाउँछ।)"),
      step(2, "(ख) **Could you please repeat that?** (*repeat* भित्रै *again* हुन्छ।)"),
    ],
    exampleEn: [
      p("Upgrade this blunt command into a polite spoken request: *'Give me your pen.'*"),
      step(1, "**'Could you lend me your pen for a moment, please?'**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("व्याकरण र स्वाभाविक प्रयोगका हिसाबले कुन अङ्ग्रेजी वाक्य **शुद्ध** छ ?")],
      en: [p("Which of the following sentences is completely natural and grammatically correct?")],
      options: [
        opt("a", "We discussed about the project yesterday.", "We discussed about the project yesterday."),
        opt(
          "b",
          "She returned back the library book on time.",
          "She returned back the library book on time.",
        ),
        opt("c", "Please look forward to hearing from me.", "I look forward to hearing from you."),
        opt("d", "Myself Sita, from Lalitpur.", "Myself Sita, from Lalitpur."),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "'discuss' सँग 'about' राखिँदैन।", en: "'discuss' does not take 'about'." },
          b: { ne: "'return' मा 'back' दोहोरियो।", en: "'return back' is redundant." },
          d: {
            ne: "'Myself' बाट वाक्यको कर्ता सुरु गरिँदैन; 'I am Sita' लेखिन्छ।",
            en: "Never start a self-introduction with reflexive 'Myself'.",
          },
        }),
        explanation: {
          ne: [p("'look forward to + V-ing' (`hearing`) शुद्ध र मानक प्रयोग हो।")],
          en: [p("`'look forward to'` takes a gerund (`hearing`) and avoids redundancy.")],
        },
      },
    },
  },
  {
    parentCode: "eng-w-speaking-vocab",
    code: "eng-t14-phrasal-verbs-idioms-punctuation",
    titleNe: "प्रमुख Phrasal Verbs, मुहावरा (Idioms) र विरामचिह्न",
    titleEn: "Essential Phrasal Verbs, Idioms & Punctuation Rules",
    prefix: "English Vocabulary: Phrasal Verbs & Punctuation",
    lessonNe: [
      table(
        ["Phrasal Verb / Idiom", "अर्थ (Meaning)", "प्रयोग उदाहरण"],
        [
          [
            "**give up** / **put off**",
            "हार मान्नु / स्थगित गर्नु",
            "*Never give up; don't put off today's work.*",
          ],
          ["**look after** / **look up**", "हेरचाह गर्नु / शब्दकोशमा खोज्नु", "*Nurses look after patients.*"],
          [
            "**call off** / **break down**",
            "रद्द गर्नु / मेसिन बिग्रनु वा भावुक हुनु",
            "*The strike was called off.*",
          ],
          ["**Once in a blue moon**", "धेरै विरलै (Rarely)", "*He visits Kathmandu once in a blue moon.*"],
          [
            "**A piece of cake** / **Break a leg**",
            "धेरै सजिलो काम / शुभकामना!",
            "*The math paper was a piece of cake!*",
          ],
        ],
        "परीक्षा र दैनिक प्रयोगका Phrasal Verbs र Idioms",
      ),
    ],
    lessonEn: [
      p(
        "Master common **phrasal verbs** (verb + particle with a new idiomatic meaning) and punctuation essentials:",
      ),
      list([
        "**`bring up`** (raise a child/topic) | **`carry out`** (conduct an experiment/order) | **`run out of`** (exhaust supply) | **`turn down`** (reject an offer / lower volume).",
        "**Apostrophe (`'`) Traps:** **`it's`** = *it is / it has*; **`its`** = *possessive* (*The dog wagged **its** tail*). Multiple plural possession: *boys' hostel* (`s'`), irregular plural: *children's park* (`'s`).",
        "**Semicolon (`;`) & Colon (`:`):** Semicolon joins two closely related full sentences; Colon introduces a list or explanation.",
      ]),
    ],
    noteNe: [p("`its` (यसको) र `it's` (यो हो) कहिल्यै नझुक्किनुहोस्: **The cat licked its paw; it's happy.**")],
    noteEn: [
      p(
        "Test `it's` vs `its` by expanding to *'it is'*: if *'it is'* makes zero sense, use **its** without an apostrophe.",
      ),
    ],
    exampleNe: [
      p("अर्थ खुलाउँदै वाक्य बनाउनुहोस्: **put off** र **A blessing in disguise**।"),
      step(1, "*put off (postpone):* Bad weather forced us to **put off** the picnic until Saturday."),
      step(
        2,
        "*blessing in disguise (सुरुमा नराम्रो लागे पनि पछि फाइदा हुने):* Missing that slow bus was a **blessing in disguise**, as I found a direct express cab.",
      ),
    ],
    exampleEn: [
      p("Punctuate cleanly: *my friends ram sita and hari visited lumbini last week isnt it amazing*"),
      step(1, "**My friends, Ram, Sita, and Hari, visited Lumbini last week. Isn't it amazing?**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "उपयुक्त Phrasal Verb छान्नुहोस्: *Due to heavy fog, the airport authorities had to ______ the morning flight.*",
        ),
      ],
      en: [
        p(
          "Choose the right phrasal verb: *Due to heavy fog, the airport had to ______ (cancel) the morning flight.*",
        ),
      ],
      options: [
        opt("a", "call on", "call on"),
        opt("b", "call off", "call off"),
        opt("c", "look after", "look after"),
        opt("d", "get along", "get along"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'call on' को अर्थ कसैलाई भेट्न जानु हो।",
            en: "'call on' means to visit or appeal to someone.",
          },
          c: { ne: "'look after' को अर्थ हेरचाह गर्नु हो।", en: "'look after' means to take care of." },
          d: {
            ne: "'get along' को अर्थ मिलजुल गरी बस्नु हो।",
            en: "'get along' means to have a friendly relationship.",
          },
        }),
        explanation: {
          ne: [p("**call off** को अर्थ निर्धारित कार्यक्रम वा उडान रद्द (Cancel) गर्नु हो।")],
          en: [p("**call off** means to cancel a scheduled event or flight.")],
        },
      },
    },
  },
];

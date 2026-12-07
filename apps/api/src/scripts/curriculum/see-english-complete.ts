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
 * SEE Grade 10 Compulsory English Complete Coverage — 15 remaining CDC units
 * covering exact grammar targets, comprehension skills, and exam writing tasks.
 */
export const SEE_ENGLISH_COMPLETE_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "eng-02-festivals",
    code: "eng-02-t1-festivals-reported-speech-essay",
    titleNe: "चाडपर्व र संस्कृति: प्रत्यक्ष/अप्रत्यक्ष कथन (Reported Speech) र वर्णनात्मक निबन्ध",
    titleEn: "Festivals & Celebrations: Reported Speech & Descriptive Essay Writing",
    prefix: "SEE English 2: Reported Speech & Festivals",
    lessonNe: [
      p(
        "SEE अंग्रेजी पाठ्यक्रमको एकाइ २ (**Festivals and Celebrations**) ले नेपाल तथा विश्वका प्रमुख चाडपर्व (जस्तैः दशैँ, तिहार, छठ, ल्होसार, इद) को सांस्कृतिक महत्त्वसँगै **Reported Speech (Indirect Speech)** र **वर्णनात्मक निबन्ध (Descriptive Essay)** सीप सिकाउँछ।",
      ),
      table(
        ["प्रत्यक्ष वाक्य (Direct Speech)", "अप्रत्यक्ष रूपान्तरण नियम", "उदाहरण (Indirect)"],
        [
          [
            "Simple Present → Simple Past",
            "V1/V5 → V2 (असत्य वा सामान्य सत्य बाहेक)",
            "He said, 'I love Tihar.' → He said that he **loved** Tihar.",
          ],
          [
            "Yes/No Question (`Did/Is/Can...`)",
            "`if / whether` जोडी प्रश्नवाचक क्रम हटाउने",
            "She asked, 'Did you visit Pokhara?' → She asked **if I had visited** Pokhara.",
          ],
          [
            "Imperative (`Clean... / Don't...`)",
            "`to + V1` वा `not to + V1` प्रयोग गर्ने",
            "Mother told me, 'Light the diyo.' → Mother told me **to light** the diyo.",
          ],
          [
            "समय र स्थान परिवर्तन",
            "`today → that day`, `yesterday → the previous day`, `here → there`",
            "'We saw a rally yesterday.' → They said they had seen a rally **the day before**.",
          ],
        ],
        "Reported Speech रूपान्तरणका अनिवार्य नियम",
      ),
    ],
    lessonEn: [
      p(
        "When reporting someone's words (**Indirect Speech**), always adjust **reporting verb + conjunction + pronoun + tense backshift + time/place adverbials**. Keep **universal truths** and **habitual present facts** unchanged in tense (e.g., *The teacher said that water boils at 100°C*).",
      ),
      list([
        "**Wh-Questions:** Retain the Wh-word (`where/why/what`) and switch to **Subject + Verb** order — NEVER leave `did/do` helper after the Wh-word (*He asked me where I lived*, NOT *where did I live*).",
        "**Descriptive Essay Structure:** (1) Engaging Hook & Festival Origin → (2) Sensory Rituals (food, lamps, music, attire) → (3) Social Harmony & Personal Reflection.",
      ]),
    ],
    noteNe: [
      p(
        "**सावधानी (Exam Trap):** Indirect Question मा वाक्यको अन्त्यमा प्रश्नचिह्न (?) नभई **पूर्णविराम (.)** राखिन्छ र क्रिया कर्ताभन्दा पछि आउँछ (*She asked where he had gone.* — *where had he gone* गल्ती हुन्छ!)।",
      ),
    ],
    noteEn: [
      p(
        "Top SEE mark saver: Once a direct question moves into reported speech, **invert back to statement word order** (`if + subject + verb`) and end with a full stop.",
      ),
    ],
    exampleNe: [
      p('परिवर्तन गर्नुहोस्ः *Sita said to Ram, "When did you return home yesterday?"*'),
      step(1, "`said to` प्रश्न भएकाले `asked` मा बदलिन्छ र `When` नै योजक बन्छ।"),
      step(
        2,
        "Simple Past (`did return`) → Past Perfect (`had returned`) र `yesterday` → `the previous day`।",
      ),
      step(3, "उत्तर: **Sita asked Ram when he had returned home the previous day.**"),
    ],
    exampleEn: [
      p('Report: *The priest said to the devotees, "Keep your lamps burning brightly tonight."*'),
      step(
        1,
        "Imperative request/instruction: **The priest advised the devotees to keep their lamps burning brightly that night.**",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p('अप्रत्यक्ष कथनमा रूपान्तरण गर्नुहोस्: *Bina asked me, "Are you celebrating Lhosar tomorrow?"*')],
      en: [
        p(
          'Choose the grammatically accurate Indirect Speech for: *Bina asked me, "Are you celebrating Lhosar tomorrow?"*',
        ),
      ],
      options: [
        opt(
          "a",
          "Bina asked me if was I celebrating Lhosar the next day.",
          "Bina asked me if was I celebrating Lhosar the next day.",
        ),
        opt(
          "b",
          "Bina asked me if I was celebrating Lhosar the next day.",
          "Bina asked me if I was celebrating Lhosar the next day.",
        ),
        opt(
          "c",
          "Bina asked me that I am celebrating Lhosar tomorrow.",
          "Bina asked me that I am celebrating Lhosar tomorrow.",
        ),
        opt(
          "d",
          "Bina told me whether I celebrate Lhosar tomorrow.",
          "Bina told me whether I celebrate Lhosar tomorrow.",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'was I' प्रश्नवाचक क्रम नै रह्यो, 'I was' हुनुपर्छ।",
            en: "Keeps inverted question order ('was I').",
          },
          c: {
            ne: "Yes/No प्रश्नमा 'that' र 'am/tomorrow' मिल्दैन।",
            en: "'that' cannot join yes/no questions; lacks backshift.",
          },
          d: { ne: "तनाव/समय र वाक्य रूपान्तरण अधुरो छ।", en: "Wrong verb tense and adverbial." },
        }),
        explanation: {
          ne: [p("Yes/No प्रश्नमा `if + Subject + was/were` र `tomorrow → the next day` प्रयोग गरिन्छ।")],
          en: [
            p(
              "Yes/No questions convert with `if + subject + backshifted verb` and `tomorrow → the next day`.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-03-health-wellness",
    code: "eng-03-t1-health-wellness-modals-advice",
    titleNe: "स्वास्थ्य र तन्दुरुस्ती: सल्लाह/बाध्यता जनाउने Modal Verbs र संवाद लेखन",
    titleEn: "Health & Wellness: Modals of Advice, Necessity & Dialogue Writing",
    prefix: "SEE English 3: Modals & Health",
    lessonNe: [
      p(
        "स्वास्थ्य र जीवनशैली एकाइमा सल्लाह, नैतिक कर्तव्य, अनुमति र बाध्यता व्यक्त गर्न **Modal Auxiliary Verbs** (`should, ought to, had better, must, have to`) र चिकित्सक–बिरामी **संवाद लेखन (Dialogue Writing)** को अभ्यास गरिन्छ।",
      ),
      table(
        ["Modal Verb", "भाव र बल (Strength)", "स्वास्थ्य/दैनिक वाक्य उदाहरण"],
        [
          [
            "`should / ought to`",
            "सामान्य वा नैतिक सल्लाह (Advice)",
            "You **should** sleep at least 7 hours daily.",
          ],
          [
            "`had better (+ V1)`",
            "नमाने नराम्रो परिणाम हुने चेतावनीयुक्त सल्लाह",
            "You **had better** consult a doctor before the fever worsens.",
          ],
          [
            "`must` vs `have to`",
            "`must` = आन्तरिक/कडा जरुरी; `have to` = बाहिरी नियम",
            "Students **must** wash hands; patients **have to** complete the course.",
          ],
          [
            "`mustn't` vs `don't have to`",
            "`mustn't` = निषेध (Forbidden); `don't have to` = अनिवार्य छैन",
            "You **mustn't** self-medicate antibiotics; you **don't have to** fast today.",
          ],
        ],
        "Modal Verbs का सूक्ष्म भिन्नताहरू",
      ),
    ],
    lessonEn: [
      p(
        "Modals stay unchanged in form (never add `-s` or `-ed`) and take the **bare infinitive (`V1`)** directly after them (except `ought to` and `have to`). Knowing the sharp gap between **`must not` (prohibition)** and **`don't have to` (lack of necessity)** prevents common grammar traps.",
      ),
      list([
        "**Past Advice / Regret:** Use `should have + V3` for something advisable that wasn't done (*You should have worn a warm jacket*).",
        "**Dialogue Writing Tips:** Open with polite greeting, explore symptoms/issue over 5–6 natural exchanges using contractions (`I've`, `shouldn't`), and conclude with actionable advice.",
      ]),
    ],
    noteNe: [
      p(
        "**सावधानी:** `had better` को अर्थ भूतकाल **होइन** — यसले वर्तमान वा भविष्यको कडा सल्लाह जनाउँछ र यसपछि सधैँ **क्रियाको पहिलो रूप (`V1`)** मात्र आउँछ (`had better go`, कहिल्यै `had better to go` वा `went` होइन!)।",
      ),
    ],
    noteEn: [
      p(
        "Grammar check: Always follow **`had better`** with bare `V1` (**had better drink** water, never *had better to drink*).",
      ),
    ],
    exampleNe: [
      p(
        "खाना खाँदा बासी र सडेगलेको खाना नखान चेतावनी दिँदा र वैकल्पिक परीक्षण अनिवार्य नभएको बताउँदा उपयुक्त Modal छान्नुहोस्।",
      ),
      step(1, "निषेध/खतरा: *You **mustn't** eat stale street food.*"),
      step(
        2,
        "अनिवार्यता नहुँदा: *Since your blood pressure is normal, you **don't have to** take pills daily.*",
      ),
    ],
    exampleEn: [
      p("Rewrite *'It is strictly forbidden to smoke inside the hospital premises'* using a modal verb."),
      step(1, "**Visitors must not smoke inside the hospital premises.**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "अस्पतालमा पूर्ण निषेध (Prohibition) जनाउन खाली ठाउँ भर्नुहोस्: *Patients ______ smoke near oxygen cylinders.*",
        ),
      ],
      en: [
        p(
          "Select the correct modal showing strict prohibition: *Visitors ______ use open flames near oxygen cylinders.*",
        ),
      ],
      options: [
        opt("a", "don't have to", "don't have to"),
        opt("b", "mustn't", "mustn't"),
        opt("c", "needn't", "needn't"),
        opt("d", "ought not", "ought not"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'don't have to' ले अनिवार्य छैन मात्र भन्छ, निषेध होइन।",
            en: "'don't have to' means no obligation, not forbidden.",
          },
          c: { ne: "'needn't' ले आवश्यक छैन भन्ने जनाउँछ।", en: "'needn't' means optional." },
          d: {
            ne: "'ought not' पछि 'to' छुट्यो र पूर्ण निषेध कमजोर हुन्छ।",
            en: "Missing 'to' and weaker than safety prohibition.",
          },
        }),
        explanation: {
          ne: [p("खतरनाक वा निषेधित कार्य रोक्न सधैँ **`mustn't` (must not)** प्रयोग गरिन्छ।")],
          en: [p("**`mustn't`** expresses strict prohibition due to danger or rule.")],
        },
      },
    },
  },
  {
    parentCode: "eng-04-work-leisure",
    code: "eng-04-t1-work-leisure-gerunds-infinitives",
    titleNe: "काम र फुर्सद: Gerund (V-ing) vs Infinitive (to + V1) र CV/बायोडाटा लेखन",
    titleEn: "Work & Leisure: Gerunds vs Infinitives & Curriculum Vitae (CV) Writing",
    prefix: "SEE English 4: Gerunds, Infinitives & CV",
    lessonNe: [
      p(
        "अंग्रेजीमा कतिपय क्रिया (Verbs) र नामपदपछि **Gerund (`V-ing`)** आउँछ भने कतिपयपछि **Infinitive (`to + V1`)** वा **Bare Infinitive (`V1`)** आउँछ। साथै रोजगार आवेदनका लागि **CV / Bio-data** लेख्ने ढाँचा यस एकाइमा सिकाइन्छ।",
      ),
      table(
        ["संरचना (Structure)", "प्रमुख क्रिया / शब्दावलीहरू", "उदाहरण वाक्य"],
        [
          [
            "**Verb + Gerund (`V-ing`)**",
            "`enjoy, avoid, mind, finish, suggest, keep, look forward to`",
            "She **enjoys painting** landscapes in her leisure time.",
          ],
          [
            "**Verb + `to + V1`**",
            "`decide, hope, plan, promise, refuse, manage, agree, want`",
            "We **decided to launch** a community library.",
          ],
          [
            "**Preposition + `V-ing`**",
            "`in, on, at, for, by, without, fond of, interested in`",
            "He left **without saying** a word. / **Thank you for helping**.",
          ],
          [
            "**Bare Infinitive (`V1`)**",
            "`let, make, had better, would rather, hear/see` (active)",
            "They **made him apologize** for arriving late.",
          ],
        ],
        "Gerund, To-Infinitive र Bare Infinitive को प्रयोग नियम",
      ),
    ],
    lessonEn: [
      p(
        "A **Gerund (`V-ing`)** acts as a noun (*Swimming builds stamina*); a **To-Infinitive (`to + V1`)** states purpose or future intent (*She stayed late to finish the report*). Careful: **`look forward to`**, **`used to (be/get used to)`**, and **`devoted to`** contain `to` as a **preposition**, so they require **`V-ing`**!",
      ),
      list([
        "**Essential CV Sections:** Header (Name, Phone, Email) → Career Objective → Academic Qualifications (SLC/SEE, +2, Bachelor in reverse chronological order) → Work/Volunteer Experience → Key Skills & Languages → Two References.",
      ]),
    ],
    noteNe: [
      p(
        "**उच्च-परीक्षा प्रश्न:** *I look forward to ______ you soon.* मा धेरै विद्यार्थी `meet` लेखेर गल्ती गर्छन् — यहाँ `to` Preposition भएकाले सही उत्तर **`meeting`** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Always check whether **`to`** is part of `be used to` / `look forward to` (Preposition → **`V-ing`**) vs standalone `used to` (past habit → **`V1`**).",
      ),
    ],
    exampleNe: [
      p(
        "सही रूप छान्नुहोस्: *Would you mind ______ (open) the window?* र *My brother promised ______ (help) me.*",
      ),
      step(1, "`mind` पछि सधैँ Gerund: **Would you mind opening the window?**"),
      step(2, "`promise` पछि सधैँ Infinitive: **My brother promised to help me.**"),
    ],
    exampleEn: [
      p("Compare meanings: *He stopped **to smoke*** vs *He stopped **smoking***."),
      step(
        1,
        "*stopped **to smoke*** = paused walking in order to smoke; *stopped **smoking*** = quit the habit completely.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("सही विकल्पले खाली ठाउँ भर्नुहोस्: *I am looking forward to ______ from your office soon.*")],
      en: [p("Complete accurately: *We are really looking forward to ______ your project prototype.*")],
      options: [
        opt("a", "see", "see"),
        opt("b", "saw", "saw"),
        opt("c", "seeing", "seeing"),
        opt("d", "have seen", "have seen"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "'look forward to' पछि V1 नभई V-ing आउँछ।",
            en: "Here 'to' is a preposition, not an infinitive marker.",
          },
          b: { ne: "भूतकाल रूप लाग्दैन।", en: "Past tense verb is ungrammatical after preposition 'to'." },
          d: { ne: "पूर्ण रूप यहाँ उपयुक्त हुँदैन।", en: "Incorrect structure." },
        }),
        explanation: {
          ne: [
            p("**`look forward to`** वाक्यांशमा `to` Preposition भएकाले सधैँ Gerund (**`seeing`**) प्रयोग हुन्छ।"),
          ],
          en: [
            p(
              "In **`look forward to`**, `to` functions as a preposition, demanding a **Gerund (`seeing`)**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-05-science-experiment",
    code: "eng-05-t1-science-causative-verbs-process",
    titleNe: "विज्ञान र प्रयोग: Causative Verbs (Make/Have/Get) र प्रक्रिया लेखन",
    titleEn: "Science & Experiments: Causative Verbs (Make/Have/Get) & Process Description",
    prefix: "SEE English 5: Causative Verbs & Science",
    lessonNe: [
      p(
        "आफैँले काम नगरी अरूलाई लगाउँदा वा कुनै उपकरण/प्रक्रियाबाट काम गराउँदा अंग्रेजीमा **Causative Verbs (`make, have, get`)** प्रयोग गरिन्छ। यो SEE व्याकरण खण्डको सबैभन्दा नियमित प्रश्न हो।",
      ),
      table(
        ["Causative Verb", "व्यक्ति (Agent) सँग ढाँचा", "वस्तु (Object) सँग (Passive अर्थ)", "उदाहरण"],
        [
          [
            "**make** (बाध्य/प्रभाव)",
            "`make + Person + V1`",
            "सामान्यतः व्यक्तिसँग",
            "The teacher **made students repeat** the experiment.",
          ],
          [
            "**have** (जिम्मेवारी)",
            "`have + Person + V1`",
            "`have + Thing + V3`",
            "I **had the mechanic repair** my microscope / **had it repaired**.",
          ],
          [
            "**get** (मनाउनु/गराउनु)",
            "`get + Person + to + V1`",
            "`get + Thing + V3`",
            "She **got her lab partner to record** the data / **got data recorded**.",
          ],
        ],
        "Causative Verbs को सुनौलो सूत्र तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Spot the **object type immediately** before picking `V1`, `to + V1`, or `V3`:\n- **Active Agent (Doer) with `make` or `have`:** bare infinitive **`V1`** (*She made him sign; I had him check*).\n- **Active Agent with `get`:** full infinitive **`to + V1`** (*I got him **to check** the wiring*).\n- **Passive Receiver (Thing) with `have` or `get`:** past participle **`V3`** (*We got the circuit **tested** before submission*).",
      ),
      list([
        "**Note Passive `make`:** When the sentence itself is passive (`be made`), use **`to + V1`** — *The students were made **to wear** lab coats.*",
      ]),
    ],
    noteNe: [
      p(
        "**छोटो सूत्र:** व्यक्ति भए: `make/have + V1` तर **`get + to + V1`**; वस्तु (Thing) भए: **`have/get + V3`** — यति ३ नियम याद राखे Causative को कुनै प्रश्न बिग्रँदैन!",
      ),
    ],
    noteEn: [
      p(
        "Rapid check formula: **`get + person + to V1`** vs **`have/make + person + V1`** vs **`have/get + thing + V3`**.",
      ),
    ],
    exampleNe: [
      p(
        "खाली ठाउँ भर्नुहोस्: (क) *He got his bicycle ______ (mend).* (ख) *He got the technician ______ (calibrate) the scale.*",
      ),
      step(1, "(क) `his bicycle` वस्तु (Thing) भएकाले `V3`: **mended**।"),
      step(2, "(ख) `the technician` व्यक्ति (Agent) र `get` भएकाले `to + V1`: **to calibrate**।"),
    ],
    exampleEn: [
      p("Convert to passive-causative: *Someone serviced Dr. Sharma's telescope yesterday.*"),
      step(1, "**Dr. Sharma had his telescope serviced yesterday.**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "सही क्रिया रूप छान्नुहोस्: *The science teacher got the lab assistant ______ the solutions carefully.*",
        ),
      ],
      en: [
        p(
          "Choose the exact form: *The science teacher got the lab assistant ______ the solutions carefully.*",
        ),
      ],
      options: [
        opt("a", "label", "label"),
        opt("b", "to label", "to label"),
        opt("c", "labeled", "labeled"),
        opt("d", "labeling", "labeling"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'have/make' सँग मात्र V1 लाग्छ, 'get + person' सँग होइन।",
            en: "'get + person' requires 'to + V1', unlike 'have/make'.",
          },
          c: {
            ne: "'the lab assistant' कार्य गर्ने व्यक्ति (Agent) हो, वस्तु होइन।",
            en: "The assistant is the active agent, not a passive object.",
          },
          d: { ne: "यहाँ V-ing संरचना मिल्दैन।", en: "Ungrammatical here." },
        }),
        explanation: {
          ne: [
            p("Active Agent (`the lab assistant`) सँग **`get`** प्रयोग हुँदा सधैँ **`to + V1` (`to label`)** आउँछ।"),
          ],
          en: [
            p(
              "With a human agent performing the action, **`get + person`** takes **`to + V1` (`to label`)**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-06-food-cuisine",
    code: "eng-06-t1-food-cuisine-passive-voice-recipes",
    titleNe: "नेपाली परिकार र पाककला: Passive Voice र विधि/रेसिपी लेखन",
    titleEn: "Food & Cuisine: Passive Voice in Processes & Recipe Writing",
    prefix: "SEE English 6: Passive Voice & Cuisine",
    lessonNe: [
      p(
        "नेपालका मौलिक परिकारहरू (मोमो, योमरी, ढिँडो, गुन्द्रुक, सेलरोटी) र खाद्य संस्कृति वर्णन गर्दा **कुन काम कसरी गरिन्छ** भन्ने देखाउन **Passive Voice (`be + V3`)** तथा क्रमबद्ध **रेसिपी/मेनु लेखन** प्रयोग हुन्छ।",
      ),
      table(
        ["Tense / Form", "Active Structure", "Passive Structure (`be + V3`)"],
        [
          ["Simple Present", "She boils water.", "Water **is boiled**."],
          ["Present Continuous", "They are kneading dough.", "Dough **is being kneaded**."],
          ["Simple Past", "Chef added spices.", "Spices **were added** by the chef."],
          ["Modals (`can/must/should`)", "You must steam momos.", "Momos **must be steamed**."],
          [
            "Imperative (`Wash the rice.`)",
            "`V1 + Object`",
            "**Let the rice be washed** / Rice should be washed.",
          ],
        ],
        "प्रक्रिया र सामान्य वाक्यको Active-to-Passive रूपान्तरण",
      ),
    ],
    lessonEn: [
      p(
        "In scientific processes, food production, and news writing, **Passive Voice** highlights the **item being transformed** rather than an unimportant agent (`by someone / people` is omitted!). Notice the golden rule: **every Passive tense ALWAYS keeps the exact same tense inside its `be` auxiliary + `V3`**.",
      ),
      list([
        "**Who → By whom:** *Who cooked this dish?* → ***By whom** was this dish cooked?* (or *Who was this dish cooked by?*).",
        "**Recipe Sequence Connectors:** *First, Next, Then, Meanwhile, After 10 minutes, Finally serve hot with tomato achar.*",
      ]),
    ],
    noteNe: [
      p(
        "Active वाक्यमा कर्ता **`People, Someone, Nobody, They, We`** जस्तो अनिश्चित भए Passive बनाउँदा `by people` वा `by someone` **हटाइन्छ**! (तर `Nobody helped me` मा नकारात्मक अर्थ बचाउन `I was **not** helped` बनाइन्छ)।",
      ),
    ],
    noteEn: [
      p(
        "Never add **`being`** in simple tenses (`is cooked`, NOT *is being cooked*) unless the active verb is **Continuous** (`is cooking`).",
      ),
    ],
    exampleNe: [
      p("Passive बनाउनुहोस्: *People eat Selroti during Tihar.* र *Is she making Yomari?*"),
      step(1, "*People* हटाई Simple Present Passive: **Selroti is eaten during Tihar.**"),
      step(2, "Present Continuous प्रश्न Passive: **Is Yomari being made by her?**"),
    ],
    exampleEn: [
      p("Change to passive: *You should soak black lentils overnight before cooking Dal Makhani.*"),
      step(1, "**Black lentils should be soaked overnight before cooking Dal Makhani.**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("सही Passive रूप छान्नुहोस्: *Someone has already served the traditional Thakali Thali.*")],
      en: [
        p(
          "Select the correct Passive transformation: *Someone has already served the traditional Thakali Thali.*",
        ),
      ],
      options: [
        opt(
          "a",
          "The traditional Thakali Thali was already served.",
          "The traditional Thakali Thali was already served.",
        ),
        opt(
          "b",
          "The traditional Thakali Thali has already been served.",
          "The traditional Thakali Thali has already been served.",
        ),
        opt(
          "c",
          "The traditional Thakali Thali is already being served.",
          "The traditional Thakali Thali is already being served.",
        ),
        opt(
          "d",
          "The traditional Thakali Thali had already served by someone.",
          "The traditional Thakali Thali had already served by someone.",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'has served' Present Perfect हो, 'was' Simple Past हुन्छ।",
            en: "Changes Present Perfect into Simple Past.",
          },
          c: { ne: "'is being' ले Continuous अर्थ दिन्छ।", en: "Wrong continuous aspect." },
          d: {
            ne: "'been' छुट्यो र 'by someone' अनावश्यक छ।",
            en: "Missing 'been' (stays active form) and unnecessary agent.",
          },
        }),
        explanation: {
          ne: [
            p("Present Perfect (`has + V3`) को Passive **`has/have + been + V3`** हुन्छ र `someone` लोप हुन्छ।"),
          ],
          en: [
            p(
              "Present Perfect (`has + V3`) converts to **`has/have + been + V3`**, dropping vague `someone`.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-08-hobbies-interests",
    code: "eng-08-t1-hobbies-relative-clauses-biography",
    titleNe: "रुचि र व्यक्तित्व: Relative Clauses (Who/Which/Whose) र जीवनी लेखन",
    titleEn: "Hobbies & Personalities: Relative Clauses (Who/Which/Whose/Where) & Biography",
    prefix: "SEE English 8: Relative Clauses & Biography",
    lessonNe: [
      p(
        "दुई वाक्यलाई जोडी व्यक्ति, वस्तु, स्थान वा समयबारे थप परिचय दिन **Relative Pronouns (`who, whom, whose, which, that`)** र **Relative Adverbs (`where, when, why`)** प्रयोग गरिन्छ। यसै एकाइमा प्रसिद्ध व्यक्तिहरूको **जीवनी (Biography)** लेख्न सिकाइन्छ।",
      ),
      table(
        ["Relative Word", "केका लागि प्रयोग हुन्छ ?", "उदाहरण वाक्य"],
        [
          [
            "**who**",
            "व्यक्ति (Subject को स्थानमा)",
            "Pasang Lhamu Sherpa was the woman **who** climbed Everest.",
          ],
          [
            "**whom**",
            "व्यक्ति (Object को स्थानमा)",
            "The mentor **whom** every student respects arrived today.",
          ],
          [
            "**whose**",
            "स्वामित्व/सम्बन्ध (Possessive — व्यक्तिको/वस्तुको)",
            "That is the poet **whose** verses inspired our nation.",
          ],
          [
            "**which / that**",
            "वस्तु वा जनावर (Non-defining मा `that` हुँदैन!)",
            "Photography, **which** is my hobby, requires patience.",
          ],
          [
            "**where**",
            "स्थान (Preposition + स्थान बुझाउने अर्थ)",
            "Lumbini is the sacred birthplace **where** Buddha was born.",
          ],
        ],
        "Relative Pronouns र Relative Adverbs को सही चयन",
      ),
    ],
    lessonEn: [
      p(
        "Master the two most common SEE distinctions:\n1. **`whose` vs `who's`:** Use **`whose`** before a **noun** showing possession (*the boy **whose** bike broke*); `who's` means *who is/has*.\n2. **`where` vs `which` for places:** If the clause lacks `in/at` (*where I lived*), use **`where`**; if the verb takes the place as a direct object (*the city **which** attracts tourists*), use **`which/that`**!",
      ),
      list([
        "**Short Biography Blueprint:** Birth date/place & family → Early education & formative hobby/passion → Major milestones & awards → Enduring legacy (use Past Simple + Chronological transitions).",
      ]),
    ],
    noteNe: [
      p(
        "**कममा (Comma) नियम:** जब व्यक्ति वा स्थानको नाम पहिले नै स्पष्ट हुन्छ (*Nepal, **which** lies in South Asia...*), अल्पविरामभित्र `which / who` मात्र आउँछ — **`that` कहिल्यै आउँदैन!**",
      ),
    ],
    noteEn: [
      p(
        "Check after the blank: **Noun** following the blank (`______ guitar was stolen`) almost always signals **`whose`**!",
      ),
    ],
    exampleNe: [
      p("वाक्य जोड्नुहोस्: *I met a young mountaineer. Her father guided Tenzing Norgay.*"),
      step(1, "दोस्रो वाक्यमा `Her` स्वामित्व (Possessive) हटाई **`whose`** ले जोडिन्छ।"),
      step(2, "उत्तर: **I met a young mountaineer whose father guided Tenzing Norgay.**"),
    ],
    exampleEn: [
      p(
        "Fill `where` or `which`: *(a) Pokhara is the valley ______ I grew up. (b) Pokhara is the city ______ draws millions of hikers.*",
      ),
      step(
        1,
        "(a) *grew up* needs *in Pokhara* → **where**. (b) *draws* needs a direct subject → **which**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "उपयुक्त Relative Pronoun छान्नुहोस्: *The musician ______ flute performance amazed the whole hall lives in Lalitpur.*",
        ),
      ],
      en: [
        p(
          "Choose the right relative word: *The musician ______ flute performance amazed everyone lives in Lalitpur.*",
        ),
      ],
      options: [
        opt("a", "who", "who"),
        opt("b", "whom", "whom"),
        opt("c", "whose", "whose"),
        opt("d", "which", "which"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "'flute performance' नामपदसँग स्वामित्व देखाउन 'who' मिल्दैन।",
            en: "'who' cannot modify a noun phrase directly.",
          },
          b: {
            ne: "'whom' पछि अर्को व्यक्ति-कर्ता आउँछ, स्वामित्व होइन।",
            en: "'whom' cannot show possession over 'flute performance'.",
          },
          d: {
            ne: "व्यक्तिको स्वामित्वमा 'which' लाग्दैन।",
            en: "'which' does not apply to a person's possession.",
          },
        }),
        explanation: {
          ne: [
            p(
              "गायक/वाद्यवादक र उसको बाँसुरी प्रस्तुति (`flute performance`) बीचको सम्बन्ध देखाउन **`whose`** प्रयोग हुन्छ।",
            ),
          ],
          en: [
            p("**`whose`** connects the musician cleanly to the possessive noun phrase *flute performance*."),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-09-history-culture",
    code: "eng-09-t1-history-culture-past-tenses-narrative",
    titleNe: "इतिहास र संस्कृति: भूतकालका ४ रूप (Past Tenses) र कथा/घटना लेखन",
    titleEn: "History & Culture: Contrast of Past Tenses & Historical Narrative",
    prefix: "SEE English 9: Past Tenses & History",
    lessonNe: [
      p(
        "इतिहास, पुरातात्त्विक सम्पदा (जस्तैः पाटन दरबार, चाँगुनारायण, जानकी मन्दिर) र पुराना संस्मरण वर्णन गर्दा **Past Simple, Past Continuous, Past Perfect र `used to`** को सटीक तालमेल जान्नुपर्छ।",
      ),
      table(
        ["काल (Past Tense)", "प्रयोगको अवस्था", "उदाहरण वाक्य"],
        [
          [
            "**Simple Past (`V2`)**",
            "निश्चित विगत समय (`in 1953, ago, last week`) को घटना",
            "Tenzing and Hillary **reached** the summit in 1953.",
          ],
          [
            "**Past Continuous (`was/were + V-ing`)**",
            "विगतमा भइरहेको कार्य (अर्को सानो घटना हुँदा)",
            "Archaeologists **were excavating** when they **found** a coin.",
          ],
          [
            "**Past Perfect (`had + V3`)**",
            "विगतका दुई कार्यमध्ये **पहिले नै सकिएको कार्य**",
            "By the time we arrived at the museum, it **had already closed**.",
          ],
          [
            "**`used to + V1`**",
            "विगतको नियमित बानी (अहिले नहुने)",
            "Villagers **used to carry** loads along stone trails.",
          ],
        ],
        "विगतका ४ रूपहरूबीच सटीक भिन्नता",
      ),
    ],
    lessonEn: [
      p(
        "Whenever **two past actions** appear together, trace their timeline carefully:\n- **Long background + sudden interruption:** **`was/were + V-ing`** (background) + **`when + V2`** (interruption).\n- **Earlier past + later past:** **`had + V3`** (earlier action, often with `before / by the time / already`) + **`V2`** (later action).",
      ),
      list([
        "**Historical Narrative Tips:** Set the time and setting clearly, blend sensory architectural details with chronological verbs, and close with modern preservation significance.",
      ]),
    ],
    noteNe: [
      p(
        "**परीक्षा नियम:** `yesterday, in 2015, last month, five years ago` जस्ता निश्चित विगत समयवाचक शब्द देखिए **Simple Past (`V2`)** मात्र लगाउनुहोस् — `has gone` वा `had gone` (एक्लै वाक्यमा) नलेख्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Rule check: Past Perfect (`had + V3`) is normally used **only** when establishing a sequence before *another* past point (`when / before / already`).",
      ),
    ],
    exampleNe: [
      p(
        "दुवै खाली ठाउँ भर्नुहोस्: *The procession ______ (start) before the visitors ______ (reach) Patan Durbar Square.*",
      ),
      step(1, "शोभायात्रा पहिले सुरु भएको र पाहुना पछि पुगेका हुन्।"),
      step(
        2,
        "पहिलेको काम (`had + V3`) + पछिको काम (`V2`): **The procession had started before the visitors reached Patan Durbar Square.**",
      ),
    ],
    exampleEn: [
      p("Correct the tense: *When the earthquake has struck in 2015, residents ran outdoors.*"),
      step(
        1,
        "`in 2015` specifies a finished past point → **When the earthquake struck in 2015, residents ran outdoors.**",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "उपयुक्त Past Tense छान्नुहोस्: *Before the historian arrived at the archive, the ancient manuscript ______ already ______.*",
        ),
      ],
      en: [
        p(
          "Choose the right verb sequence: *Before the historian arrived at the archive, someone ______ already ______ the rare manuscript.*",
        ),
      ],
      options: [
        opt("a", "has / preserved", "has / preserved"),
        opt("b", "was / preserving", "was / preserving"),
        opt("c", "had / preserved", "had / preserved"),
        opt("d", "will / preserve", "will / preserve"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "'arrived' भूतकाल हुँदा 'has' वर्तमान रूप मिल्दैन।",
            en: "Present perfect clashes with past 'arrived'.",
          },
          b: {
            ne: "'before + arrived' सँग पहिले नै सकिएको अर्थमा Continuous हुँदैन।",
            en: "'already' + 'before' marks completed prior action, not continuous.",
          },
          d: { ne: "भविष्यत् काल यहाँ असंगत छ।", en: "Future tense does not match past narration." },
        }),
        explanation: {
          ne: [
            p(
              "भूतकालमा एउटा घटना (`arrived`) अघि नै अर्को कार्य सम्पन्न भइसकेको जनाउन **Past Perfect (`had preserved`)** प्रयोग हुन्छ।",
            ),
          ],
          en: [
            p(
              "To express an action completed prior to a past arrival (`arrived`), use **Past Perfect (`had preserved`)**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-10-games-sports",
    code: "eng-10-t1-games-sports-conditionals-news-report",
    titleNe: "खेलकुद र प्रतिस्पर्धा: Conditional Sentences (Type 0/1/2/3) र समाचार लेखन",
    titleEn: "Games & Sports: Conditional Sentences (Type 0, 1, 2, 3) & News Report",
    prefix: "SEE English 10: Conditionals & Sports News",
    lessonNe: [
      p(
        "खेलकुद रणनीति र नतिजा सम्भावना बताउन **If-Conditional Sentences** (शर्तवाचक वाक्य) को मुख्य भूमिका हुन्छ। SEE परीक्षामा Type 1, Type 2 र Type 3 का सूत्रहरू अनिवार्य सोधिन्छन्:",
      ),
      table(
        ["प्रकार", "`If`-खण्ड (Condition)", "मुख्य खण्ड (Result)", "खेलकुद उदाहरण"],
        [
          [
            "Type 0 (सत्य/नियम)",
            "Simple Present (`V1/V5`)",
            "Simple Present (`V1/V5`)",
            "If you **heat** water, it **boils**.",
          ],
          [
            "Type 1 (सम्भावित)",
            "Simple Present (`V1/V5`)",
            "`will / can / may + V1`",
            "If Nepal **wins** today, fans **will celebrate**.",
          ],
          [
            "Type 2 (काल्पनिक वर्तमान)",
            "Simple Past (`V2 / were`)",
            "`would / could + V1`",
            "If I **were** the coach, I **would select** three defenders.",
          ],
          [
            "Type 3 (बितेको पछुतो)",
            "Past Perfect (`had + V3`)",
            "`would have + V3`",
            "If she **had practiced** penalties, we **would have won**.",
          ],
        ],
        "चारओटै Conditional वाक्यका सुनौलो सूत्र",
      ),
    ],
    lessonEn: [
      p(
        "Always check the verb inside the **`If`-clause** (or inversion like ***Had he played...*** = *If he had played*):\n- **Type 2 (`If + were / V2`):** Imagining a present impossibility → **`would + V1`** (*If we **had** a stadium here, matches **would run** weekly*).\n- **Type 3 (`If + had V3`):** Regretting an unchangeable past match → **`would have + V3`**.\n- **Unless = If ... not:** *Unless you train hard, you won't qualify* (avoid double negative after *unless*!).",
      ),
      list([
        "**News Report Format (SEE):** Catchy Headline (Present Tense, short) → Byline & Dateline (`KATHMANDU, Nov 12:`) → Lead Paragraph (Who, What, Where, When) → Supporting Quotes & Match Statistics → Concluding Outlook.",
      ]),
    ],
    noteNe: [
      p(
        "Type 2 काल्पनिक वाक्यमा `I, He, She, It` सबै कर्तासँग औपचारिक व्याकरणमा `was` को सट्टा **`were`** प्रयोग गरिन्छ (*If I **were** a cricketer, I would bowl fast.*) र `If`-खण्डमा कहिल्यै **`will / would`** राखिँदैन!",
      ),
    ],
    noteEn: [
      p(
        "Exam iron rule: **NEVER put `will` or `would` inside the `If`-clause** (`If it rains`, NEVER *If it will rain*).",
      ),
    ],
    exampleNe: [
      p("पूरा गर्नुहोस्: *If the goalkeeper had jumped earlier, he ______ (save) the crucial penalty.*"),
      step(1, "`If`-खण्डमा `had jumped` (`had + V3` — Type 3) छ।"),
      step(2, "त्यसैले मुख्य खण्ड `would have + V3`: **would have saved** हुन्छ।"),
    ],
    exampleEn: [
      p("Rewrite using *Unless*: *If the athletes do not warm up properly, they may suffer muscle cramps.*"),
      step(1, "**Unless the athletes warm up properly, they may suffer muscle cramps.**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "Type 3 शर्तवाचक वाक्य पूरा गर्नुहोस्: *Had Nepal scored in extra time, the team ______ into the SAFF final.*",
        ),
      ],
      en: [p("Complete accurately: *Had Nepal scored in extra time, the team ______ into the final.*")],
      options: [
        opt("a", "will advance", "will advance"),
        opt("b", "would advance", "would advance"),
        opt("c", "would have advanced", "would have advanced"),
        opt("d", "advanced", "advanced"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "Type 1 वर्तमान/भविष्यमा मात्र लागु हुन्छ।",
            en: "Type 1 doesn't fit inverted Past Perfect 'Had Nepal scored'.",
          },
          b: {
            ne: "Type 2 मा `had + V3` हुँदैन।",
            en: "'would advance' pairs with Type 2 Simple Past, not Type 3.",
          },
          d: {
            ne: "मुख्य खण्डमा modal 'would have' आवश्यक छ।",
            en: "Missing conditional result modal 'would have'.",
          },
        }),
        explanation: {
          ne: [
            p(
              "`Had Nepal scored` (= `If Nepal had scored`) Type 3 भएकाले परिणाम खण्डमा **`would have + V3` (`would have advanced`)** आउँछ।",
            ),
          ],
          en: [
            p(
              "`Had Nepal scored` is inverted **Type 3** (`If Nepal had scored`), requiring **`would have + V3`**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-11-ethics-morality",
    code: "eng-11-t1-ethics-morality-subject-verb-agreement",
    titleNe: "नैतिकता र इमानदारिता: Subject-Verb Agreement (Concord) र तार्किक निबन्ध",
    titleEn: "Ethics & Morality: Subject-Verb Agreement Rules & Argumentative Essay",
    prefix: "SEE English 11: Subject-Verb Agreement",
    lessonNe: [
      p(
        "अंग्रेजी वाक्यमा **कर्ता (Subject)** एकवचन (Singular) वा बहुवचन (Plural) कस्तो छ भन्ने आधारमा सही **क्रिया (Verb)** राख्ने नियमलाई **Subject-Verb Agreement (Concord)** भनिन्छ। SEE परीक्षामा झुक्याउने प्रमुख नियमहरू यसप्रकार छन्:",
      ),
      table(
        ["कर्ताको बनोट", "लाग्ने क्रिया", "सही उदाहरण वाक्य"],
        [
          [
            "`Either...or / Neither...nor / Not only...but also`",
            "नजिकको कर्ता (Nearest Subject) अनुसार",
            "Neither the students nor the teacher **is** absent.",
          ],
          [
            "`Each, Every, Someone, Nobody, Everyone`",
            "सधैँ **एकवचन (Singular Verb)**",
            "**Everyone** in our community **deserves** respect.",
          ],
          [
            "`As well as, Along with, Together with`",
            "**पहिलो कर्ता** अनुसार",
            "Honesty, as well as kindness, **builds** trust.",
          ],
          [
            "`A number of + Plural` vs `The number of + Plural`",
            "`A number` → Plural; `The number` → Singular",
            "**A number of** youths **are** volunteering; **the number** **is** rising.",
          ],
          [
            "एकल रकम, समय, दूरी र विषयको नाम (`Mathematics, News`)",
            "**एकवचन (Singular Verb)**",
            "Ten kilometres **is** a long walk. / **Ethics matters**.",
          ],
        ],
        "Subject-Verb Agreement का मुख्य नियम",
      ),
    ],
    lessonEn: [
      p(
        "Ignore prepositional clutter between subject and verb (*The box **of apples** **is** heavy*, NOT *are*!). Watch the two most tested pairs:\n- **Pair Nouns (`Bread and butter`, `Slow and steady`):** Single unified idea → **Singular (`is / wins`)**; two separate people (`My friend and my advisor`) → **Plural (`are`)**.\n- **`One of the + Plural Noun + Singular Verb`:** *One of the finalists **has** returned the extra prize.*",
      ),
      list([
        "**Argumentative Essay Structure:** Clear Thesis Statement (`For` or `Against`) → 2 Evidence-Backed Body Paragraphs → Counter-Argument + Rebuttal → Strong Final Conclusion.",
      ]),
    ],
    noteNe: [
      p(
        "**सजिलो नियम:** अनिश्चित वाक्यांश `The teacher, **along with** his 20 students, ______ coming` मा **पहिलो कर्ता (`The teacher`)** हेरेर **`is`** लेख्नुहोस् — पछाडिको `students` ले झुक्किनु हुँदैन!",
      ),
    ],
    noteEn: [
      p(
        "Remember: **`Either / Neither / Or / Nor`** agrees with the **closer** subject; **`as well as / along with`** agrees with the **first** subject.",
      ),
    ],
    exampleNe: [
      p("सही क्रिया छान्नुहोस्: *Either Priya or her brothers ______ (is/are) organizing the charity drive.*"),
      step(1, "`or` पछि नजिकको कर्ता `her brothers` बहुवचन (Plural) छ।"),
      step(2, "त्यसैले सही क्रिया: **are** (*Either Priya or her brothers **are** organizing...*)।"),
    ],
    exampleEn: [
      p("Verify: *Each of the ten essays ______ (has/have) been checked fairly.*"),
      step(1, "Head word is **`Each`** (always singular) → **has** been checked fairly."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "कर्ता–क्रिया मेल मिलाउनुहोस्: *Neither integrity nor personal values ______ sacrificed by true leaders, along with the number of supporters that ______ growing.*",
        ),
      ],
      en: [
        p(
          "Pick the correct verb pair: *The principal, along with the senior teachers, ______ addressing the assembly, and each of the students ______ listening quietly.*",
        ),
      ],
      options: [
        opt("a", "are / are", "are / are"),
        opt("b", "is / are", "is / are"),
        opt("c", "is / is", "is / is"),
        opt("d", "were / were", "were / were"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "'along with' मा पहिलो कर्ता ('The principal') र 'each' एकवचन हुन्छन्।",
            en: "Both 'The principal' and 'each' are singular.",
          },
          b: { ne: "'each of the students' सँग बहुवचन 'are' हुँदैन।", en: "'each' takes a singular verb." },
          d: { ne: "दुवै कर्ता एकवचन भएकाले 'were' लाग्दैन।", en: "Plural 'were' fails both singular subjects." },
        }),
        explanation: {
          ne: [
            p(
              "`along with` मा पहिलो कर्ता **The principal** एकवचन हुँदा **`is`**, र **`each of...`** सँग सधैँ एकवचन **`is`** लाग्दछ।",
            ),
          ],
          en: [
            p(
              "`The principal (along with...)` takes singular **`is`**, and **`each of the students`** also takes singular **`is`**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-13-globalization",
    code: "eng-13-t1-globalization-connectives-opinion",
    titleNe: "विश्वव्यापीकरण: योजक शब्दहरू (Although/Despite/Because) र विचार निबन्ध",
    titleEn: "Globalization & Economy: Connectives of Contrast/Reason & Opinion Essay",
    prefix: "SEE English 13: Connectives & Globalization",
    lessonNe: [
      p(
        "विश्वव्यापीकरण, वैदेशिक व्यापार, रेमिट्यान्स र डिजिटल श्रमजस्ता विषयमा पक्ष–विपक्ष र कारण–परिणाम जोड्न **Connectives (Conjunctions & Prepositional Linkers)** अत्यन्त उपयोगी हुन्छन्।",
      ),
      table(
        ["अर्थ / कार्य", "योजक (Clause + Verb सँग)", "योजक (Noun / V-ing वाक्यांश सँग)"],
        [
          [
            "विरोध/विपरीत (Contrast)",
            "`Although / Even though / Though + S + V`",
            "`Despite / In spite of + Noun / V-ing`",
          ],
          [
            "कारण (Reason/Cause)",
            "`Because / Since / As + S + V`",
            "`Because of / Due to / Owing to + Noun / V-ing`",
          ],
          [
            "उद्देश्य (Purpose)",
            "`so that / in order that + S + can/could`",
            "`to / in order to + V1` / `for + V-ing`",
          ],
          ["परिणाम (Result)", "`so...that`, `therefore`, `consequently`", "`such a/an + Adj + Noun + that`"],
        ],
        "वाक्य खण्ड र पदबन्धानुसार Connectives को चयन",
      ),
    ],
    lessonEn: [
      p(
        "Never place a full clause directly after `Despite` or `Because of` — those are prepositions!\n- Wrong: *Although the high inflation, trade grew.* / *Despite it rained, we worked.*\n- Right: ***Despite** the high inflation...* / ***Although** it rained...* / ***Despite the fact that** it rained...*\n- Remember: NEVER use **`although`** and **`but`** together in the same sentence!",
      ),
      list([
        "**Note `Because` vs `Because of`:** *Exports rose **because** quality improved* (`S + V`) vs *Exports rose **because of** improved quality* (`Noun phrase`).",
      ]),
    ],
    noteNe: [
      p(
        "दुई ठूला परीक्षा गल्तीबाट बच्नुहोस्: (१) **`Despite`** पछि कहिल्यै `of` नलेख्नुहोस् (`In spite of` मात्र `of` लिन्छ); (२) **`Although`** भएको वाक्यमा बीचमा `but` नथप्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Golden pair rule: **`Despite`** NEVER takes `of`; **`In spite`** ALWAYS takes `of`. Both require a noun phrase or `V-ing`.",
      ),
    ],
    exampleNe: [
      p(
        "रूपात्मक परिवर्तन गर्नुहोस्: *Although rural roads were muddy, local farmers delivered fresh vegetables to town.* (`Despite` प्रयोग गरी)",
      ),
      step(1, "`rural roads were muddy` (Clause) लाई Noun वाक्यांश `the muddy rural roads` बनाउनुहोस्।"),
      step(2, "उत्तर: **Despite the muddy rural roads, local farmers delivered fresh vegetables to town.**"),
    ],
    exampleEn: [
      p("Combine with `so that`: *Many students learn digital marketing. They want to work remotely.*"),
      step(1, "**Many students learn digital marketing so that they can work remotely.**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "उपयुक्त योजक छान्नुहोस्: *______ fierce global competition, Nepali handmade carpets remain famous worldwide.*",
        ),
      ],
      en: [
        p(
          "Select the grammatically accurate connective: *______ fierce global competition, Nepali handmade carpets remain famous worldwide.*",
        ),
      ],
      options: [
        opt("a", "Although", "Although"),
        opt("b", "Despite of", "Despite of"),
        opt("c", "In spite of", "In spite of"),
        opt("d", "Because", "Because"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "'Although' पछि पूरा Subject + Verb चाहिन्छ, केवल Noun Phrase होइन।",
            en: "'Although' requires a subject + finite verb clause.",
          },
          b: { ne: "'Despite' सँग कहिल्यै 'of' जोडिँदैन।", en: "'Despite of' is always incorrect." },
          d: { ne: "अर्थ विपरीत (contrast) हो, कारण होइन।", en: "Meaning is contrast, not cause." },
        }),
        explanation: {
          ne: [
            p(
              "`fierce global competition` (Noun Phrase) सँग विरोध जनाउन **`In spite of`** (वा `Despite`) मात्र सही हुन्छ।",
            ),
          ],
          en: [
            p(
              "**`In spite of`** takes a noun phrase directly without an auxiliary verb and expresses contrast accurately.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-14-travel-adventure",
    code: "eng-14-t1-travel-adventure-prepositions-travelogue",
    titleNe: "यात्रा र साहसिक पर्यटन: Prepositions र यात्रा संस्मरण (Travelogue)",
    titleEn: "Travel & Adventure: Prepositions of Time/Place/Movement & Travelogue",
    prefix: "SEE English 14: Prepositions & Travel",
    lessonNe: [
      p(
        "अन्नपूर्ण पदमार्ग, सगरमाथा आधार शिविर वा रारा तालको यात्रा वर्णन गर्दा स्थान, समय र दिशाको शुद्ध सम्बन्ध देखाउन **Prepositions (`in, on, at, across, through, between, among`)** तथा रोचक **यात्रा संस्मरण (Travelogue)** आवश्यक पर्छ।",
      ),
      table(
        ["Preposition समूह", "नियम र प्रयोग", "सटीक उदाहरण"],
        [
          [
            "समय: `at / on / in`",
            "`at` (ठ्याक्कै घडी/चाडपर्व); `on` (दिन/मिति); `in` (महिना/वर्ष/ऋतु)",
            "**at** 6:30 a.m. / **on** Sunday morning / **in** October 2026",
          ],
          [
            "वाहन/यात्रा: `by` vs `on / in`",
            "सामान्य यातायात `by bus/plane`; निश्चित वाहन `on a bus / in a car`",
            "We travelled **by bus** (no article) / **on foot** / sat **in a taxi**.",
          ],
          [
            "संख्यात्मक समूह: `between` vs `among`",
            "`between` = दुई वा स्पष्ट अलग-अलग एकाइ; `among` = ३ वा बढी समूह",
            "Route runs **between** Pokhara and Jomsom / shared **among** hikers.",
          ],
          [
            "गतिशील: `into / across / through`",
            "`across` (सतह पार); `through` (जंगल/सुरुङ भित्रबाट)",
            "walked **across** the suspension bridge / trekked **through** the pine forest.",
          ],
        ],
        "SEE Prepositions मा सधैँ सोधिने मुख्य भिन्नताहरू",
      ),
    ],
    lessonEn: [
      p(
        "Check three high-frequency Preposition rules before finalizing your answer:\n1. **`since` vs `for`:** `since` + exact starting point (*since Monday / since 2018*); `for` + total duration (*for two weeks*).\n2. **Fixed Verb Collocations:** `afraid of`, `fond of`, `keen on`, `accused of`, `congratulate on`, `depend on`, `listen to`, `good at` (NEVER *good in*!).\n3. **Travelogue Style:** Blend itinerary landmarks with vivid weather, trail altitude, local hospitality, and memorable personal insight.",
      ),
    ],
    noteNe: [
      p(
        "**याद राख्ने बुँदा:** पैदल यात्रामा सधैँ **`on foot`** (कहिल्यै *by foot* होइन!) अनि विशिष्ट दक्षता जनाउँदा **`good at`** (*good at trekking / maths*) लेखिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Keep clean: **by bus / by air**, NEVER *by a bus*; **on foot**, NEVER *by foot*; **on Sunday morning** (`on` governs *Sunday*, even when *morning* follows!).",
      ),
    ],
    exampleNe: [
      p("खाली ठाउँ भर्नुहोस्: *Our team reached Namche Bazaar ______ foot ______ a crisp autumn morning.*"),
      step(1, "पैदल: **on foot**; विशेष दिनको बिहान (modifier सहित): **on a crisp autumn morning**।"),
    ],
    exampleEn: [
      p("Contrast `in time` vs `on time` for flights:"),
      step(
        1,
        "**on time** = punctual to schedule; **in time** = early enough before a deadline or departure closes.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "उपयुक्त Prepositions जोडी छान्नुहोस्: *The sherpa has been guiding trekkers ______ 2015, walking ______ dense rhododendron forests.*",
        ),
      ],
      en: [
        p(
          "Select the correct preposition pair: *The guide has been leading expeditions ______ 2015, trekking ______ dense rhododendron forests.*",
        ),
      ],
      options: [
        opt("a", "for / across", "for / across"),
        opt("b", "since / through", "since / through"),
        opt("c", "from / between", "from / between"),
        opt("d", "since / among", "since / among"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "२०१५ सुरुआती बिन्दु भएकाले 'for' लाग्दैन।", en: "'for' marks duration, not a starting year." },
          c: {
            ne: "'has been' (Perfect Continuous) मा 'from' नभई 'since' प्रयोग हुन्छ।",
            en: "Perfect continuous uses 'since', not 'from'.",
          },
          d: {
            ne: "जंगल भित्रबाट हिँड्नुमा 'among' उपयुक्त हुँदैन।",
            en: "'through' describes moving from one end to another inside a forest.",
          },
        }),
        explanation: {
          ne: [
            p(
              "निश्चित सुरुआती वर्ष (`2015`) सँग **`since`** र जंगलको भित्री बाटो पार गर्दा **`through`** प्रयोग हुन्छ।",
            ),
          ],
          en: [
            p(
              "**`since`** marks a starting year with Present Perfect Continuous, and **`through`** expresses movement inside a dense forest.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-15-people-places",
    code: "eng-15-t1-people-places-articles-brochure",
    titleNe: "व्यक्ति र स्थान: Articles (a / an / the / Zero) र पर्यटन पुस्तिका (Brochure)",
    titleEn: "People & Places: Definiteness & Articles (a/an/the/Zero) + Tourist Brochure",
    prefix: "SEE English 15: Articles & Tourist Brochure",
    lessonNe: [
      p(
        "नेपालका पर्यटकीय गन्तव्य (चितवन, लुम्बिनी, पोखरा, इलाम) को **पर्यटन पुस्तिका (Tourist Brochure)** बनाउँदा र सामान्य लेखनमा **Articles (`a, an, the, ∅`)** को शुद्ध प्रयोग अनिवार्य हुन्छ।",
      ),
      table(
        ["Article", "मुख्य प्रयोग नियम (Sound र Specificity)", "नेपालका सटीक उदाहरण"],
        [
          [
            "**a / an** (अनिश्चित)",
            "स्वर **ध्वनि (Vowel Sound)** भए `an`, व्यञ्जन ध्वनि भए `a`",
            "**an** honest man, **an** SEE student, **a** university (`य`), **a** one-horned rhino (`व`)",
          ],
          [
            "**the** (निश्चित)",
            "नदी, हिमशृंखला, सागर, ग्रन्थ, वाद्ययन्त्र, सुपरलेटिभ, अद्वितीय",
            "**the** Karnali, **the** Himalayas, **the** highest peak, playing **the** madal",
          ],
          [
            "**Zero Article (∅)**",
            "देशको नाम, भाषा, विषय, खेल, भोजन, हिमालको एकल चुचुरो",
            "**∅** Nepal (तर **the** UK/USA), **∅** Mount Everest, **∅** Science, **∅** volleyball",
          ],
        ],
        "Articles (`a, an, the` र Zero Article) प्रयोगको सुनौलो तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Never choose `a` vs `an` by **spelling** — always pronounce the **initial sound**:\n- **`a`** before consonant sounds: *a **y**university, a **y**European, a **w**one-rupee note*.\n- **`an`** before vowel sounds: *an **o**nest girl, an **e**M.B.B.S. doctor, an **e**S.E.E. graduate, an **a**hour*.\n- **Mountain Ranges vs Single Peaks:** Use **`the`** for chains (**the Himalayas, the Annapurnas**), **NO article** for single peaks (**∅ Mount Everest, ∅ Machhapuchhre**).",
      ),
      list([
        "**Brochure Writing Format:** Compelling Title & Tagline → Brief Overview (Location & Climate) → Major Attractions (Bullet points with action verbs) → How to Reach & Best Season → Practical Travel Tips.",
      ]),
    ],
    noteNe: [
      p(
        "बहुचर्चित SEE अपवाद: **एकल पहाड (`Mount Everest`) मा `the` लाग्दैन**, तर **हिमशृंखला (`the Himalayas`)** र **नदी (`the Koshi / Bagmati`)** मा **`the`** अनिवार्य लाग्छ!",
      ),
    ],
    noteEn: [
      p(
        "Sound check rule: Say abbreviations aloud! *S-E-E* begins with `'eh'` sound → **`an SEE graduate`**; *B.B.S.* starts with `'bee'` → **`a BBS graduate`**.",
      ),
    ],
    exampleNe: [
      p(
        "Article भर्नुहोस्: *______ Koshi river flows near ______ eastern border of ______ Nepal, beneath ______ Himalayas.*",
      ),
      step(
        1,
        "नदी: **The Koshi**, दिशा: **the eastern**, देश (साधारण नाम): **× (Zero)**, हिमशृंखला: **the Himalayas**।",
      ),
    ],
    exampleEn: [
      p("Why do we write *an honorable guest* and *a useful guidebook*?"),
      step(
        1,
        "*honorable* starts with silent `h` (vowel sound `/ɒ/`) → **an**; *useful* starts with `/j/` (`yu`) consonant sound → **a**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "सही Article क्रम छान्नुहोस्: *She is ______ honest NGO worker hoping to climb ______ Mount Everest in ______ Himalayas.*",
        ),
      ],
      en: [
        p(
          "Pick the exact article sequence: *He is ______ honorable guide working near ______ Mount Everest in ______ Himalayas.*",
        ),
      ],
      options: [
        opt("a", "a / the / ∅", "a / the / ∅"),
        opt("b", "an / ∅ / the", "an / ∅ / the"),
        opt("c", "an / the / the", "an / the / the"),
        opt("d", "the / ∅ / ∅", "the / ∅ / ∅"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'honorable' मा स्वर ध्वनि आउँछ र 'Mount Everest' एकल हिमाल हो।",
            en: "Wrong initial sound article and mountain rule.",
          },
          c: {
            ne: "'Mount Everest' एकल शिखर भएकाले अघि 'the' राखिँदैन।",
            en: "Single peaks like Mount Everest take no article.",
          },
          d: {
            ne: "प्रथम परिचयमा 'the honorable' र 'Himalayas' मा zero मिल्दैन।",
            en: "Incorrect indefinite reference and missing 'the' before range.",
          },
        }),
        explanation: {
          ne: [
            p(
              "`honorable` को `h` मौन हुने हुँदा **`an`**, एकल चुचुरो `Mount Everest` मा **`∅ (No article)`**, र हिमशृंखला `Himalayas` मा **`the`** लाग्दछ।",
            ),
          ],
          en: [
            p(
              "**`an`** before silent-`h` vowel sound, **zero article** before single peak `Mount Everest`, and **`the`** before mountain range `Himalayas`.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-16-success-celebration",
    code: "eng-16-t1-success-celebration-tag-questions-speech",
    titleNe: "सफलता र उत्सव: Question Tags र बधाई/भाषण लेखन",
    titleEn: "Success & Celebration: Question Tags Rules & Speech / Congratulation Writing",
    prefix: "SEE English 16: Question Tags & Speech",
    lessonNe: [
      p(
        "वार्तालापमा श्रोताको सहमति पुष्टि गर्न प्रयोग गरिने छोटो पुच्छ्रे प्रश्न **Question Tag** र सफलताको अवसरमा दिइने **बधाई सन्देश (Congratulation) / औपचारिक भाषण (Speech)** यस एकाइका मुख्य अंश हुन्।",
      ),
      table(
        ["वाक्य प्रकार (Statement)", "Tag नियम (अपवादसहित)", "सटीक उदाहरण"],
        [
          ["सकारात्मक → नकारात्मक", "`Aux + n't + Pronoun?`", "Rina passed with GPA 4.0, **didn't she?**"],
          [
            "`I am ...` vs `I am not ...`",
            "`aren't I?` (सकारात्मकमा) / `am I?`",
            "I am the class captain, **aren't I?**",
          ],
          [
            "`Everyone / Nobody / Someone`",
            "Tag मा सर्वनाम सधैँ **`they`** हुन्छ!",
            "Nobody missed the ceremony, **did they?**",
          ],
          [
            "`Let's ...` vs `Let us/me ...`",
            "`Let's` → **`shall we?`**; अन्य आदेश → **`will you?`**",
            "Let's celebrate together, **shall we?** / Open the gate, **will you?**",
          ],
          [
            "गोप्य नकारात्मक (`hardly, seldom, never, few, little`)",
            "अर्थ नकारात्मक हुने हुँदा **Positive Tag!**",
            "He **seldom** arrives late, **does he?**",
          ],
        ],
        "Question Tag का ८०% परीक्षा प्रश्न आउने मुख्य अपवादहरू",
      ),
    ],
    lessonEn: [
      p(
        "Three crucial SEE Tag traps to master:\n1. **Contrast `a few / a little` vs `few / little`:** `a few / a little` = positive (*some*) → **negative tag**; `few / little` = negative (*almost none*) → **positive tag** (*Few guests noticed the error, **did they**?*).\n2. **`'d` contraction decode:** `'d + V1` = **`would`**; `'d + V3` = **`had`**; `'d better` = **`hadn't`**; `'d rather` = **`wouldn't`**.\n3. **`Used to`:** Takes **`didn't + Pronoun?`**.",
      ),
      list([
        "**Speech Structure:** Salutation (*Respected Principal, Teachers, and dear friends...*) → Greeting & Purpose → 2–3 Structured Core Points with relatable example → Inspirational Close & *Thank you!*.",
      ]),
    ],
    noteNe: [
      p(
        "**नझुक्किनुहोस्:** *Someone **has** won the medal* मा `has` भए पनि `they` बहुवचन भएकाले Tag मा `hasn't they` होइन, **`haven't they?`** बनाइन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Keep subject agreement synced in the tag: **Statement** `Everyone is happy` → plural pronoun **`they`** needs plural **`aren't they?`**, never *isn't they*!",
      ),
    ],
    exampleNe: [
      p(
        "सही Question Tag थप्नुहोस्: *(क) I'm eligible for the scholarship, ______? (ख) Nobody could break her record, ______?*",
      ),
      step(1, "(क) `I am` को अपवाद: **aren't I?**"),
      step(2, "(ख) `Nobody` नकारात्मक अर्थ + बहुवचन सर्वनाम `they`: **could they?**"),
    ],
    exampleEn: [
      p(
        "Compare `Let's` vs `Let me`: *(a) Let's congratulate the winners, ______? (b) Let me deliver the vote of thanks, ______?*",
      ),
      step(
        1,
        "(a) Suggestion with *Let's* → **shall we?**; (b) Permission/imperative *Let me* → **will you?**",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("सही Question Tag छान्नुहोस्: *Everyone in the auditorium hardly expected such a record, ______?*"),
      ],
      en: [
        p("Pick the accurate Question Tag: *Everyone in the hall hardly expected such a record, ______?*"),
      ],
      options: [
        opt("a", "didn't he?", "didn't he?"),
        opt("b", "did they?", "did they?"),
        opt("c", "didn't they?", "didn't they?"),
        opt("d", "did he?", "did he?"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'hardly' नकारात्मक शब्द हो र 'Everyone' को Tag सर्वनाम 'they' हुन्छ।",
            en: "'hardly' makes the clause negative and 'Everyone' requires 'they'.",
          },
          c: { ne: "'hardly' भएकाले नकारात्मक 'didn't' दोहोरिन्छ।", en: "'hardly' requires a positive tag." },
          d: {
            ne: "'Everyone' को Tag सर्वनाम 'he' नभई 'they' हुन्छ।",
            en: "Tag pronoun for 'Everyone' is always 'they'.",
          },
        }),
        explanation: {
          ne: [
            p(
              "`hardly` ले वाक्यलाई नकारात्मक अर्थ दिन्छ र `Everyone` का लागि Tag सर्वनाम **`they`** आउँछ, तसर्थ **`did they?`** सही हुन्छ।",
            ),
          ],
          en: [
            p(
              "Semi-negative `hardly` requires a positive tag, and indefinite pronoun `Everyone` pairs with **`they`** → **`did they?`**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-17-countries-towns",
    code: "eng-17-t1-countries-towns-comparison-chart",
    titleNe: "देश र शहरहरू: तुलनाका रूप (Degrees of Comparison) र चार्ट/ग्राफ व्याख्या",
    titleEn: "Countries & Towns: Degrees of Comparison & Chart / Bar-Graph Interpretation",
    prefix: "SEE English 17: Comparison & Chart Interpretation",
    lessonNe: [
      p(
        "शहर, जनसंख्या, तापक्रम वा साक्षरता तथ्याङ्क तुलना गर्न **Degrees of Comparison (`Positive, Comparative, Superlative`)** र **Bar Chart / Pie Chart / Table व्याख्या (Data Interpretation)** SEE खण्डमा १००% आउने प्रश्न हो।",
      ),
      table(
        ["Degree (तुलनाको तह)", "संरचना र योजक", "तुलनात्मक रूपान्तरण (अर्थ एउटै)"],
        [
          ["**Superlative**", "`the + -est / the most + Adj`", "Kathmandu is **the largest** city in Nepal."],
          [
            "**Comparative**",
            "`-er / more ... than any other`",
            "Kathmandu is **larger than any other** city in Nepal.",
          ],
          [
            "**Positive (`No other`)**",
            "`No other ... as/so + Adj + as`",
            "**No other** city in Nepal is **as large as** Kathmandu.",
          ],
          [
            "**Double Comparative**",
            "`The + comp..., the + comp...`",
            "**The higher** the altitude, **the cooler** the climate.",
          ],
        ],
        "अर्थ नबदली Superlative, Comparative र Positive रूपान्तरण",
      ),
    ],
    lessonEn: [
      p(
        "Always check **irregular adjectives** (*good-better-best, bad-worse-worst, little-less-least, far-farther/further*) and watch **Latin comparatives (`senior, junior, superior, inferior, prefer`)**: they NEVER take `more` or `than` — they take **`to`** (*Rural silence is preferable **to** urban noise*).",
      ),
      list([
        "**Chart / Graph Interpretation Formula (100–120 words, 5 marks in SEE):** (1) **Overview Topic Sentence** (what the chart shows & time/units) → (2) **Highest & Lowest Peaks** with exact numbers → (3) **Notable Trends / Comparisons** (*twice as high as, rose sharply, slight decline*) → (4) **Brief Concluding Summary** (do NOT invent outside reasons not shown in the chart!).",
      ]),
    ],
    noteNe: [
      p(
        "**ग्राफ व्याख्या टिप्स:** तालिका वा ग्राफ वर्णन गर्दा सधैँ **दिइएको तथ्याङ्कको एकाइ (`%, million, °C`) र अधिकतम–न्यूनतम अंक** अनिवार्य उल्लेख गर्नुहोस् र आफैँ मनगढन्ते कारण नथप्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Check `one of the + Superlative`: Use **plural noun + `than most other`** when converting (*Pokhara is one of the cleanest cities* = *Pokhara is cleaner than **most other** cities*).",
      ),
    ],
    exampleNe: [
      p("रूपान्तरण गर्नुहोस्: *No other river in Nepal is as deep as the Narayani.* (Superlative मा)"),
      step(1, "`No other` → एकल सर्वोत्तम (`the deepest`): **The Narayani is the deepest river in Nepal.**"),
    ],
    exampleEn: [
      p("Join using Double Comparative: *If a town grows rapidly, housing becomes expensive.*"),
      step(1, "**The more rapidly a town grows, the more expensive housing becomes.**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("अशुद्ध वाक्य सुधार्नुहोस्: *Living in a quiet Himalayan town is ______ living in a crowded metropolis.*"),
      ],
      en: [
        p(
          "Choose the grammatically correct comparison: *Public transport in Tokyo is far ______ in many capitals.*",
        ),
      ],
      options: [
        opt("a", "more efficient than", "more efficient than"),
        opt("b", "most efficient than", "most efficient than"),
        opt("c", "more efficient to", "more efficient to"),
        opt("d", "as efficient than", "as efficient than"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "'than' सँग Superlative 'most' प्रयोग हुँदैन।",
            en: "Superlative 'most' cannot pair with 'than'.",
          },
          c: {
            ne: "'more + Adj' सँग 'to' होइन 'than' आउँछ।",
            en: "'more efficient' requires 'than', not 'to'.",
          },
          d: {
            ne: "'as ... as' को सट्टा 'as ... than' अशुद्ध हो।",
            en: "Correlative structure is 'as ... as', never 'as ... than'.",
          },
        }),
        explanation: {
          ne: [p("३ वा बढी syllable भएको विशेषण `efficient` को Comparative **`more efficient than`** हुन्छ।")],
          en: [
            p(
              "Multi-syllable adjective `efficient` takes **`more efficient than`** in comparative comparison.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-18-media-entertainment",
    code: "eng-18-t1-media-entertainment-film-book-review",
    titleNe: "सञ्चार र मनोरञ्जन: चलचित्र/पुस्तक समीक्षा, सूचना (Notice) र विज्ञापन लेखन",
    titleEn: "Media & Entertainment: Film/Book Review, Notice & Advertisement Writing",
    prefix: "SEE English 18: Reviews, Notice & Media",
    lessonNe: [
      p(
        "आधुनिक सञ्चार माध्यम, पत्रकारिता र सिर्जनात्मक मूल्याङ्कन अन्तर्गत **पुस्तक वा चलचित्र समीक्षा (Book/Film Review)**, विद्यालय/संस्थाको **औपचारिक सूचना (Notice)** र **आकर्षक विज्ञापन (Advertisement / Vacancy)** लेख्ने व्यावहारिक सीप SEE मा अत्यन्तै महत्त्वपूर्ण छ।",
      ),
      table(
        ["लेखन प्रकार", "अत्यावश्यक संरचना तत्वहरू", "सही भाषा शैली"],
        [
          [
            "**Film / Book Review**",
            "शीर्षक, निर्देशक/लेखक, विधा, मुख्य पात्र, कथावस्तु (सस्पेन्स नखोली!), सवल/दुर्बल पक्ष र सिफारिस",
            "**Simple Present** (कथा र पात्र वर्णन गर्दा)",
          ],
          [
            "**Formal Notice**",
            "संस्थाको नाम (माथि), `NOTICE` शीर्षक, मिति, विषय, **What/When/Where/Who**, दस्तखत र पद (बक्स भित्र!)",
            "संक्षिप्त, स्पष्ट, औपचारिक र भविष्य/निर्देशन काल",
          ],
          [
            "**Vacancy / Ad**",
            "पदको नाम, योग्यता, अनुभव, सेवा–सुविधा, **आवेदन पठाउने अन्तिम मिति र इमेल**, (बक्स भित्र)",
            "प्रभावकारी बुँदागत (Bullets) प्रस्तुति",
          ],
        ],
        "SEE Writing Section का उच्च अंकदायी ढाँचाहरू",
      ),
    ],
    lessonEn: [
      p(
        "Reviewing a Nepalese classic (such as *Seto Bagh*, *Muna Madan*, or *Caravan*) requires **analytical judgment**, not mere plot retelling:\n1. **Introduction & Credits:** Name, author/director, release year, genre.\n2. **Brief Synopsis (No Spoilers!):** Introduce central conflict without revealing the ending.\n3. **Critical Evaluation:** Acting, cinematography/prose style, theme, music/dialogue, and one constructive flaw.\n4. **Verdict & Audience Recommendation:** Who will enjoy it and star rating.",
      ),
      list([
        "**Box Presentation Rule:** Both **Notices** and **Advertisements / Congratulation Cards** earn clean layout marks when neatly framed inside a rectangular box with clear centered headings.",
      ]),
    ],
    noteNe: [
      p(
        "**समीक्षामा सधैँ सम्झने बुँदा:** चलचित्र वा पुस्तकको **कथा सारांश (Plot) सधैँ Simple Present Tense** मा लेखिन्छ र अन्त्य (**Spoiler**) कहिल्यै भनिँदैन!",
      ),
    ],
    noteEn: [
      p(
        "Always check **Tense Discipline** in Book/Film Reviews: summarize plot events in the **Literary Present** (*Set in rural Solukhumbu, the film **follows** a young teacher who **transforms**...*).",
      ),
    ],
    exampleNe: [
      p("कुनै विद्यालयमा वार्षिक विज्ञान प्रदर्शनीको **Notice** लेख्दा पाठकले तुरुन्तै पाउनुपर्ने ४ तथ्य के–के हुन् ?"),
      step(
        1,
        "**कार्यक्रम के हो** (Science Exhibition), **कहिले** (मिति र समय), **कहाँ** (विद्यालय हल), र **को/कसरी दर्ता गर्ने** (सम्पर्क/अन्तिम मिति)।",
      ),
    ],
    exampleEn: [
      p("Which tense should dominate the plot summary paragraph of a book review?"),
      step(
        1,
        "**Simple Present Tense** (standard literary present convention), e.g., *Palpasa Cafe narrates an artist's journey during conflict.*",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("औपचारिक पुस्तक वा चलचित्र समीक्षा (Book/Film Review) लेख्दा कुन पक्षबाट बच्नुपर्छ र कुन कालमा कथावस्तु लेखिन्छ ?"),
      ],
      en: [
        p(
          "In a well-written **Book or Film Review**, what tense summarizes the storyline and what must the reviewer avoid?",
        ),
      ],
      options: [
        opt("a", "Future tense; avoid mentioning the author", "Future tense; avoid naming the author"),
        opt(
          "b",
          "Simple Present; avoid revealing ending spoilers",
          "Simple Present; avoid revealing ending spoilers",
        ),
        opt(
          "c",
          "Past Perfect; avoid mentioning main characters",
          "Past Perfect; avoid mentioning main characters",
        ),
        opt(
          "d",
          "Passive Imperative; avoid giving a final verdict",
          "Passive imperative; avoid giving any verdict",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "लेखकको नाम समीक्षामा अनिवार्य लेखिन्छ र भविष्यत् काल हुँदैन।",
            en: "Author credit is required; storyline uses literary present.",
          },
          c: {
            ne: "मुख्य पात्र र कथानक विश्लेषण अनिवार्य हुन्छ।",
            en: "Characters must be discussed without Past Perfect throughout.",
          },
          d: {
            ne: "निष्कर्ष र सिफारिस समीक्षाको मुख्य अंग हो।",
            en: "Recommendation/verdict is essential in every review.",
          },
        }),
        explanation: {
          ne: [
            p(
              "समीक्षामा कथावस्तु सधैँ **Simple Present Tense** मा लेखिन्छ र अन्त्यको रहस्य (**Spoiler**) कहिल्यै खोलिँदैन।",
            ),
          ],
          en: [
            p(
              "Reviews use **Simple Present** (literary present) for plot summary and intentionally avoid **ending spoilers**.",
            ),
          ],
        },
      },
    },
  },
];

/** Publishes all 15 remaining SEE Grade 10 Compulsory English units. */
export async function seedSeeEnglishComplete(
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
    SEE_ENGLISH_COMPLETE_TOPICS,
    stats,
    existingTitles,
  );
}

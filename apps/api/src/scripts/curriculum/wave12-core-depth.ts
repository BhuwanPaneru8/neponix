import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  type DigitalTopicSpec,
  list,
  m,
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
 * Wave 12 (Part A) — 4 NEB Class 11 Compulsory English & Compulsory Nepali topics.
 */
export const NEB11_WAVE12_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c11-eng-lang-lit",
    code: "c11-eng-t3-reported-speech-voice-conditionals",
    titleNe: "NEB कक्षा ११ अंग्रेजी व्याकरण: Voice, Reported Speech र Conditionals",
    titleEn: "NEB Class 11 Grammar Mastery: Active/Passive Voice, Reported Speech & Conditionals",
    prefix: "NEB 11 English 3: Voice, Speech & Conditionals",
    lessonNe: [
      p(
        "NEB कक्षा ११ को बोर्ड परीक्षामा व्याकरण खण्डबाट पूर्ण अङ्क ल्याउन **Passive Voice**, **Indirect (Reported) Speech** र **Conditional Sentences ($0, 1, 2, 3$)** का रूपान्तरण नियम एकदमै प्रष्ट हुनुपर्छ।",
      ),
      table(
        ["अवस्था / प्रकार", "मुख्य सूत्र (Structure)", "NEB परीक्षा उदाहरण"],
        [
          ["**Type 0 (वैज्ञानिक सत्य)**", "`If + V1/V5, V1/V5`", "*If ice melts, it becomes water.*"],
          [
            "**Type 1 (सम्भावित भविष्य)**",
            "`If + V1/V5, will/can + V1`",
            "*If she studies hard, she will top NEB.*",
          ],
          [
            "**Type 2 (अवास्तविक वर्तमान)**",
            "`If + V2/were, would + V1`",
            "*If I **were** a bird, I **would fly** to Pokhara.*",
          ],
          [
            "**Type 3 (भूतको पछुतो)**",
            "`If + had + V3, would have + V3`",
            "*If he **had left** early, he **would have caught** the bus.*",
          ],
        ],
        "Conditional Sentences का ४ प्रकार — NEB Class 11 High-Yield",
      ),
      callout(
        "keyPoint",
        "**Reported Speech समय परिवर्तन नियम:** बाहिर *said* (Past) हुँदा `is/am -> was`, `V1 -> V2`, `V2/have+V3 -> had + V3`, `will -> would`, `today -> that day`, `yesterday -> the previous day`; तर **सार्वभौम सत्य (Universal Truth)** मा Tense कहिल्यै बदलिँदैन!",
      ),
    ],
    lessonEn: [
      p(
        "**Active to Passive Quick Formula:** Move Object to Subject position + insert matching **`be` verb ($is/am/are/was/were/been/being$) + $V_3$** + *(optional `by + Agent`)*. Special NEB verbs: *People say that he is honest* $\\rightarrow$ **He is said to be honest**; *Who broke the glass?* $\\rightarrow$ **By whom was the glass broken?**",
      ),
      list([
        "**Questions in Reported Speech:** Remove *do/does/did* and put **Subject BEFORE Verb** (*'Where did you go?'* $\\rightarrow$ *He asked where I **had gone***, NOT *where had I gone*!).",
        "**Yes/No Questions:** Always join with **`if` or `whether`** (*She asked if I liked tea*).",
        "**Imperatives & Requests:** Use **`to + V1`** or **`not to + V1`** (*The teacher told us not to make noise*).",
      ]),
    ],
    noteNe: [
      p(
        "**NEB Trap:** *'I wish I were rich'* र *'If I were the PM'* मा एकवचन `I/he/she` सँग पनि काल्पनिक अवस्थामा **`was` को सट्टा `were`** प्रयोग हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Watch out for **prepositions after passive verbs**: *know* takes **`to`** (*He is known **to** me*, NOT *by me*); *satisfy/please* takes **`with`**; *surprise/amaze* takes **`at`**.",
      ),
    ],
    exampleNe: [
      p('परिवर्तन गर्नुहोस् (Reported Speech): *Sita said to me, "Did you complete the homework yesterday?"*'),
      step(
        1,
        "`Yes/No` भूतकाल प्रश्न भएकाले `if` + कर्ता + `had + V3`: **Sita asked me if I had completed the homework the previous day.**",
      ),
    ],
    exampleEn: [
      p(
        "Rewrite starting with *'Had...'*: *If you had studied the syllabus carefully, you would not have panicked.*",
      ),
      step(
        1,
        "Type 3 inversion drops *'If'*: **Had you studied the syllabus carefully, you would not have panicked.**",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("सही **Type 3 Conditional** वाक्य छान्नुहोस्:")],
      en: [p("Choose the grammatically correct **Type 3 Conditional** sentence:")],
      options: [
        opt(
          "a",
          "If he studied harder, he would have passed the exam.",
          "If he studied harder, he would have passed the exam.",
        ),
        opt(
          "b",
          "If he had studied harder, he would pass the exam.",
          "If he had studied harder, he would pass the exam.",
        ),
        opt(
          "c",
          "If he had studied harder, he would have passed the exam.",
          "If he had studied harder, he would have passed the exam.",
        ),
        opt(
          "d",
          "If he studies harder, he would have passed the exam.",
          "If he studies harder, he would have passed the exam.",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "प्रथम खण्ड Past Simple (`studied`) भए मुख्य खण्ड `would + V1` हुन्छ, `would have` होइन।",
            en: "Past simple in the if-clause pairs with `would + V1` (Type 2), not `would have + V3`.",
          },
          b: {
            ne: "`had + V3` सँग भूत परिणामका लागि `would have + V3` चाहिन्छ।",
            en: "Type 3 requires `would have + V3` in the result clause.",
          },
          d: {
            ne: "Present Simple (`studies`) सँग भविष्य (`will + V1`) मिल्छ।",
            en: "Present simple in the if-clause pairs with `will + V1` (Type 1).",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-eng-lang-lit",
    code: "c11-eng-t4-reading-comprehension-summary-note-making",
    titleNe: "NEB कक्षा ११ अंग्रेजी: Unseen Comprehension, Summary Writing र Note-Making",
    titleEn: "NEB Class 11 Skills: Reading Comprehension, 1/3rd Summary & Note-Making",
    prefix: "NEB 11 English 4: Reading, Summary & Notes",
    lessonNe: [
      p(
        "NEB कक्षा ११ अंग्रेजी परीक्षामा करिब **३५% भन्दा बढी अङ्क** पठन बोध (**Reading Comprehension**), **Summary (सारांश)** र सूचना–व्यवस्थित **Note-Making** बाट आउँछ।",
      ),
      list([
        "**१. Unseen Passage हल गर्ने ३ चरण:** पहिला प्रश्न पढेर की–वर्ड (नाम, वर्ष, कारण) चिन्ह लगाउनुहोस्; दोस्रो अनुच्छेदमा उत्तरको क्षेत्र पत्ता लगाउनुहोस् (**Skimming & Scanning**); तेस्रो उत्तर **आफ्नै सफा वाक्यमा** लेख्नुहोस् (प्याराग्राफ जस्ताको तस्तै सार्दा अङ्क घट्छ!)।",
        "**२. १/३ Summary Writing नियम:** मूल अनुच्छेद १८० शब्दको छ भने सारांश करिब **६० शब्द ($1/3$)** भित्रै एउटा मात्र अनुच्छेदमा लेख्नुपर्छ; **उदाहरण, दोहोरिएका विशेषण र उद्धरण चिन्ह (Quotes) हटाउनुहोस्**।",
        "**३. Note-Making ढाँचा:** मुख्य शीर्षक **1., 2., 3.** र उप–बुँदा **1.1, 1.2** मा छोटा वाक्यांश (**Abbreviations** सहित, पूरा वाक्य होइन!) राखी शीर्षक (Title) दिनुपर्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "**Summary Golden Rule ($1/3\\text{ Length}$):** Never write *'The author says in this paragraph...'* inside a summary! Speak in objective **third-person**, merge main ideas across paragraphs into one cohesive block, preserve exact factual meaning without adding personal opinions, and always give a crisp **Title**.",
      ),
      callout(
        "tip",
        "**Vocabulary-in-Context Questions:** When asked for a word from the passage meaning *'shortage'*, verify that the extracted word matches the **same part of speech** (noun $\\leftrightarrow$ noun like *scarcity*, verb $\\leftrightarrow$ verb).",
      ),
    ],
    noteNe: [
      p(
        "**Summary शब्द गन्ती सजिलो विधि:** १ अनुच्छेद (१८० शब्द) को सारांश लगभग **५५–६५ शब्द** ($\\approx 1/3$) बनाउनुहोस् र तल कोष्ठकमा *`(Word count: 60 words)`* लेखिदिनुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "**Note-Making check:** Headings use capital phrases (e.g., `1. CAUSES OF POLLUTION`), sub-points indent cleanly (`1.1 Vehicle exhaust`), and full stops + articles (`a/an/the`) are omitted for crisp density.",
      ),
    ],
    exampleNe: [
      p(
        "यदि मूल अनुच्छेद $150$ शब्दको छ र त्यसमा तीनवटा उदाहरण तथा एउटा कथन छ भने **Summary** कति शब्द र कस्तो हुनुपर्छ ?",
      ),
      step(
        1,
        "लगभग **$50$ शब्द** ($150 \\div 3$) भित्र एउटै अनुच्छेदमा उदाहरण र प्रत्यक्ष उद्धरण नराखी मूल सन्देश मात्र लेख्ने।",
      ),
    ],
    exampleEn: [
      p(
        "A 210-word passage gives statistics on solar hydro adoption in rural Nepal plus two farmer anecdotes. How long should your summary be and what gets cut?",
      ),
      step(
        1,
        "Aim for **~70 words** ($210 / 3$), focusing only on the core trend and causes while cutting the personal farmer anecdotes.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("मानक **Summary Writing (सारांश लेखन)** मा सामान्यतया कुन कुरा **समावेश गर्नु हुँदैन** ?")],
      en: [p("Which element should be **avoided** when writing a formal one-paragraph summary?")],
      options: [
        opt("a", "मूल अनुच्छेदको मुख्य विचार (Central idea)", "The central idea of the original passage"),
        opt(
          "b",
          "व्यक्तिगत राय, अतिरिक्त उदाहरण र प्रत्यक्ष उद्धरण",
          "Personal opinions, extra examples, and direct quotes",
        ),
        opt("c", "एउटा उपयुक्त छोटा शीर्षक (Title)", "A concise suitable title"),
        opt("d", "अन्य पुरुषमा लेखिएका सरल र स्पष्ट वाक्य", "Concise third-person sentences"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "मुख्य विचार नै सारांशको मेरुदण्ड हो।",
            en: "The central idea is essential to any good summary.",
          },
          c: {
            ne: "उपयुक्त शीर्षकले सारांशलाई पूर्ण र सफा बनाउँछ।",
            en: "A clear title helps summarize the passage theme.",
          },
          d: {
            ne: "सारांश हमेशा तटस्थ र अन्य पुरुष (third-person) भाषामा लेखिन्छ।",
            en: "Objective third-person phrasing is expected in academic summaries.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-nep-sahitya",
    code: "c11-nep-t3-chhanda-alankar-ras-sahitya-parichaya",
    titleNe: "नेपाली साहित्य परिचय: छन्द, अलङ्कार, रस र कथा–कविता समालोचना",
    titleEn: "NEB Class 11 Nepali Literature: Chhanda, Alankar, Ras & Critical Appreciation",
    prefix: "NEB 11 Nepali 3: Chhanda, Alankar & Ras",
    lessonNe: [
      p(
        "NEB कक्षा ११ को नेपाली साहित्य खण्डमा पद्य (कविता) र गद्य (कथा, निबन्ध, जीवनी) को कलात्मक सौन्दर्य बुझ्न **छन्द (Metre)**, **अलङ्कार (Figures of speech)** र **रस (Sentiment)** को स्पष्ट ज्ञान आवश्यक हुन्छ।",
      ),
      table(
        ["साहित्यिक तत्व", "मुख्य प्रकार र परिभाषा", "प्रसिद्ध नेपाली उदाहरण"],
        [
          [
            "**छन्द (लौकिक/वार्णिक)**",
            "निश्चित गण–मात्रा नियममा बाँधिएको पद्य लय — **अनुष्टुप् ($8$ अक्षर/पाउ), शार्दूलविक्रीडित ($19$), मन्दाक्रान्ता ($17$), झ्याउरे ($16$ अक्षर/चरण)**",
            "*'ईश्वर तँ सब देख्छस्...'* (शार्दूलविक्रीडित); *'कुञ्जमा कोइली...'*",
          ],
          ["**उपमा अलङ्कार**", "जस्तो, झैँ, सरि शब्द राखी दुई वस्तुको तुलना", "*'चन्द्रमा **झैँ** उज्यालो मुहार'*"],
          ["**रूपक अलङ्कार**", "तुलना शब्द नराखी सोझै एकरूप देखाउने", "*'जीवन एउटा **सङ्ग्राम** हो'* / *'मुखचन्द्र'*"],
          [
            "**रस (नवरस मध्ये प्रमुख)**",
            "वीर (उत्साह), करुण (शोक), शृङ्गार (प्रेम), हास्य, शान्त (वैराग्य)",
            "राष्ट्रभक्ति कवितामा **वीर रस**; वियोगमा **करुण रस**",
          ],
        ],
        "नेपाली साहित्यका प्रमुख काव्य–सौन्दर्य तत्व",
      ),
    ],
    lessonEn: [
      p(
        "**Three Quick Distinctions for NEB Nepali Literature Essays:**\n1. **गद्य (Prose) vs पद्य (Poetry):** Rhythmic verses bound by syllable groups (**गण: यमाताराजभानसलगा**) use **शास्त्रीय छन्द** (like *अनुष्टुप्, शिखरिणी, शार्दूलविक्रीडित*) or folk **लोकछन्द** (*झ्याउरे, सवाई*), while modern *गद्य कविता* relies on internal cadence without fixed metre.\n2. **कथाको संरचना (Story Elements):** कथानक (Plot), पात्र (Characters), परिवेश (Setting), संवाद (Dialogue), भाषाशैली र मूल उद्देश्य (Theme).\n3. **उपमा vs रूपक:** Look for connector words (**जस्तो, सरी, झैँ**) — if present, it is **उपमा (Simile)**; if omitted in direct identification (*विद्याधन*), it is **रूपक (Metaphor)**!",
      ),
    ],
    noteNe: [
      p(
        "**८ गण सम्झने सूत्र (यमाताराजभानसलगा):** लघु ($I = 1$) र गुरु ($S = 2$) चिह्न लगाउँदा ८ वटै गण (**य, म, त, र, ज, भ, न, स**) तुरुन्तै छुट्टिन्छन्, र **अनुप्रास** मा एउटै व्यञ्जन वर्ण दोहोरिन्छ (*'कनक कनक...'*)।",
      ),
    ],
    noteEn: [
      p(
        "Remember Nepal's traditional folk rhythm **झ्याउरे छन्द**: each line has **$16$ syllables** arranged in `$3+2+3+2+3+3$` beats (used masterfully by **Laxmi Prasad Devkota** in *मुनामदन*!).",
      ),
    ],
    exampleNe: [
      p("महाकवि लक्ष्मीप्रसाद देवकोटाको खण्डकाव्य **'मुनामदन'** कुन छन्दमा लेखिएको छ र त्यसको मुख्य रस कुन हो ?"),
      step(
        1,
        "**'मुनामदन'** लोकलय **झ्याउरे छन्द** ($16$ अक्षर) मा लेखिएको छ र वियोग–वेदनाले भरिएको हुनाले मुख्यतः **करुण रस** प्रधान छ।",
      ),
    ],
    exampleEn: [
      p("Identify the Alankar in *'तिमी मेरो जीवनको ध्रुवतारा हौ'* vs *'तिमी ध्रुवतारा जस्तै अटल छौ'*."),
      step(
        1,
        "The first omits any comparison marker so it is **रूपक (Metaphor)**; the second uses *'जस्तै'* so it is **उपमा (Simile)**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("लक्ष्मीप्रसाद देवकोटाको प्रसिद्ध खण्डकाव्य **'मुनामदन'** कुन लोकप्रचलित छन्दमा रचना गरिएको हो ?")],
      en: [
        p(
          "In which popular Nepali folk metre was Laxmi Prasad Devkota's classic epic **Muna Madan** composed?",
        ),
      ],
      options: [
        opt("a", "शार्दूलविक्रीडित छन्द", "Shardulavikridita Chhanda"),
        opt("b", "झ्याउरे छन्द (लोकछन्द)", "Jhyaure Chhanda (Folk Metre)"),
        opt("c", "मन्दाक्रान्ता छन्द", "Mandakranta Chhanda"),
        opt("d", "भुजङ्गप्रयात छन्द", "Bhujangaprayata Chhanda"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "शार्दूलविक्रीडित १९ अक्षरे शास्त्रीय वार्णिक छन्द हो, मुनामदनको लोकलय होइन।",
            en: "Shardulavikridita is a 19-syllable classical Sanskrit metre.",
          },
          c: {
            ne: "मन्दाक्रान्ता १७ अक्षरे शास्त्रीय छन्द हो (जस्तै मेघदूत)।",
            en: "Mandakranta is a 17-syllable classical metre.",
          },
          d: {
            ne: "भुजङ्गप्रयात १२ अक्षरे शास्त्रीय छन्द हो।",
            en: "Bhujangaprayata is a 12-syllable classical metre.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-nep-sahitya",
    code: "c11-nep-t4-nivedan-chithi-byabaharik-lekhan",
    titleNe: "व्यावहारिक नेपाली लेखन: निवेदन, कार्यालयीय चिठी र सूचना लेखन ढाँचा",
    titleEn: "NEB Class 11 Practical Writing: Application (Nivedan), Official Letter & Public Notice",
    prefix: "NEB 11 Nepali 4: Nivedan, Letter & Notice",
    lessonNe: [
      p(
        "दैनिक प्रशासन, विद्यालय, बैंक वा स्थानीय तहमा काम गर्दा **निवेदन (Application)**, **कार्यालयीय पत्र** र **सार्वजनिक सूचना** शुद्ध ढाँचा र मर्यादित भाषामा लेख्न सक्नु परीक्षा र वास्तविक जीवन दुवैमा अत्यावश्यक छ।",
      ),
      table(
        ["भाग / अङ्ग", "निवेदनमा राखिने क्रम", "जरुरी सावधानी"],
        [
          [
            "**१. मिति र सम्बोधन**",
            "दायाँ माथि **मिति** (वि.सं.); बायाँ **श्रीमान् प्राचार्यज्यू / अध्यक्षज्यू**, संस्थाको नाम र ठेगाना",
            "कहिल्यै 'श्रीमान् सर' नलेख्ने; पद अनुसार मर्यादा राख्ने",
          ],
          [
            "**२. विषय**",
            "बीचमा छोटो र स्पष्ट **विषय: छात्रवृत्ति / चारित्रिक प्रमाणपत्र पाऊँ ।**",
            "विषय एक पङ्क्तिमा स्पष्ट हुनुपर्छ",
          ],
          [
            "**३. मुख्य व्यहोरा**",
            "*महोदय,* पछि २ अनुच्छेद: परिचय र कारण $\\rightarrow$ विनम्र अनुरोध",
            "निजी कथा लामो नबनाई तथ्य मात्र लेख्ने",
          ],
          [
            "**४. अन्त्य र संलग्नक**",
            "दायाँ **भवदीय / निवेदक** (नाम, कक्षा, रोल नं., हस्ताक्षर) + बायाँ **संलग्न कागजात**",
            "परीक्षामा वास्तविक नामको सट्टा *क, ख, ग* लेख्ने!",
          ],
        ],
        "मानक नेपाली निवेदन र कार्यालयीय पत्रको ढाँचा",
      ),
    ],
    lessonEn: [
      p(
        "**Format Checklist for Official Notices (सूचना लेखन):**\n1. Center top: Issuing organization name & address.\n2. Bold center heading: **सूचना ! सूचना ! सूचना !** (plus Notice No. & Date).\n3. Single crisp paragraph answering **Who**, **What**, **When (Date/Time)**, **Where**, and **Required action**.\n4. Bottom right: Signature + Name + Designation (e.g., *प्रधानाध्यापक / सूचना अधिकारी*).",
      ),
      callout(
        "warning",
        "**NEB Exam Privacy Rule:** When writing letters, applications, or notices in NEB board exams, **never write your real name, real phone number, or real school name** — always write placeholders like *'क. ख. ग.'* or *'नमुना मा. वि., काठमाडौं'*!",
      ),
    ],
    noteNe: [
      p(
        "**शिष्टाचार शब्द भिन्नता:** गुरु वा ठूलालाई **आदरणीय / पूजनीय**, कार्यालय प्रमुखलाई **महोदय**, र निवेदनको अन्त्यमा **भवदीय / निवेदक** तथा आत्मीय चिठीमा **उही तपाईँको आज्ञाकारी** लेखिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Always check **क्रियापद समायोजन (Honourific agreement)**: when addressing *प्रधानाध्यापकज्यू* or *महोदय*, use high-honourific verbs like **गरिदिनुहुन हार्दिक अनुरोध गर्दछु** (never casual *गरिदेऊ*!).",
      ),
    ],
    exampleNe: [
      p(
        "स्थानान्तरण प्रमाणपत्र (Transfer Certificate) पाउन प्रधानाध्यापकलाई लेखिने निवेदनमा सुरुको **विषय** र **अन्त्य** कसरी लेखिन्छ ?",
      ),
      step(
        1,
        "**विषय:** स्थानान्तरण प्रमाणपत्र (T.C.) उपलब्ध गराई पाऊँ । ... अन्त्यमा दायाँतिर **भवदीय / निवेदक, क. ख. ग., कक्षा ११, रोल नं. ...**।",
      ),
    ],
    exampleEn: [
      p(
        "Where should the Nepali Bikram Sambat date (`मिति`) and recipient block appear in a standard official application (`निवेदन`)?",
      ),
      step(
        1,
        "Place **मिति** at top-right (`२०८३/०८/१५`), and the recipient's designation + office at top-left (`श्रीमान् प्रधानाध्यापकज्यू...`), followed by centered **विषय:**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "औपचारिक कार्यालयीय निवेदनको **अन्त्यमा (दायाँपट्टि)** निवेदकको परिचय खुल्ने गरी कुन शिष्ट शब्द लेख्नु उपयुक्त हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Which formal closing sign-off is appropriate on the bottom-right of an official Nepali application (`निवेदन`)?",
        ),
      ],
      options: [
        opt("a", "उही तिम्रो प्यारो मित्र", "Your loving friend"),
        opt(
          "b",
          "निवेदक / भवदीय (नाम, ठेगाना, हस्ताक्षर)",
          "Nivedak / Bhavadiya (Applicant, Details, Signature)",
        ),
        opt("c", "ल बाइ बाइ (आशा छ काम हुन्छ)", "Bye bye"),
        opt("d", "जसले लेख्यो उही", "Whoever wrote this"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'प्यारो मित्र' अनौपचारिक र साथीलाई लेखिने चिठीमा मात्र प्रयोग हुन्छ।",
            en: "'प्यारो मित्र' belongs only in informal personal letters to friends.",
          },
          c: {
            ne: "कार्यालयीय पत्रमा बोलचालको असभ्य अन्त्य कहिल्यै प्रयोग गर्नु हुँदैन।",
            en: "Colloquial closings violate official correspondence etiquette.",
          },
          d: {
            ne: "औपचारिक निवेदनमा स्पष्ट 'निवेदक' वा 'भवदीय' लेख्नुपर्छ।",
            en: "Formal applications require standard sign-offs like निवेदक or भवदीय.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 12 (Part B) — 8 NEB Class 12 Compulsory Languages, Computer Science & Economics topics.
 */
export const NEB12_WAVE12_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c12-eng-board",
    code: "c12-eng-t3-modals-prepositions-clauses-board-grammar",
    titleNe: "NEB कक्षा १२ अंग्रेजी व्याकरण: Modals, Prepositions, Relative Clauses र Concord",
    titleEn: "NEB Class 12 Board Grammar: Modals, Fixed Prepositions, Clauses & Subject-Verb Agreement",
    prefix: "NEB 12 English 3: Modals, Clauses & Prepositions",
    lessonNe: [
      p(
        "NEB कक्षा १२ अंग्रेजी बोर्ड परीक्षाको Section B (Grammar) मा १० अङ्कका प्रश्न मुख्यतः **Modal Verbs**, **Prepositions**, **Relative Clauses (`who/whom/whose/which`)**, र **Subject-Verb Agreement** बाट सोधिन्छन्।",
      ),
      table(
        ["व्याकरण नियम", "सही प्रयोग सूत्र", "सामान्य गल्ती vs सही वाक्य"],
        [
          [
            "**`used to` vs `be used to`**",
            "`used to + V1` (विगत बानी) vs `is/am/are used to + V4 (-ing)` (बानी परेको)",
            "*She is used to **getting** up early* (NOT *get*!)",
          ],
          [
            "**Past Deduction (`must/can't`)**",
            "`must have + V3` (निश्चय अनुमान), `can't have + V3` (असम्भव)",
            "*Roads are wet; it **must have rained** last night.*",
          ],
          [
            "**Either...or / Neither...nor**",
            "क्रिया **नजिकको कर्ता (Nearest Subject)** अनुसार",
            "*Neither the teacher nor **the students were** present.*",
          ],
          [
            "**With / Along with / As well as**",
            "क्रिया **पहिलो कर्ता** अनुसार",
            "***Ramesh**, along with his friends, **is** coming.*",
          ],
        ],
        "NEB Class 12 Board Grammar १०-अङ्क पक्का गर्ने मुख्य सूत्र",
      ),
    ],
    lessonEn: [
      p(
        "**4 High-Frequency NEB Class 12 Grammar Traps:**\n1. **Number rules:** **`A number of`** students **are** absent (plural!); **`The number of`** students **is** increasing (singular!).\n2. **`Who` vs `Whom` vs `Whose`:** Use **`who`** before a verb (*the boy **who won***), **`whom`** before a subject+verb (*the doctor **whom I met***), and **`whose`** for possession (*the author **whose novel***).\n3. **Preposition accuracy:** *prevent someone **from** doing*, *insist **on** going*, *prefer tea **to** coffee*, *abide **by** the rules*, *accuse **of***.\n4. **Subjunctive / `It's high time`:** Use **$V_2$** after *It is high time*: *It is high time we **stopped** plastic burning.*",
      ),
    ],
    noteNe: [
      p(
        "**`Too...to` र `So...that` नियम:** *'He is **too** weak **to** walk'* = *'He is **so** weak **that he cannot** walk'* (नकारात्मक अर्थ पहिले नै `too` भित्र लुकेको हुन्छ!)।",
      ),
    ],
    noteEn: [
      p(
        "Watch **`despite` vs `in spite of`**: *Despite* NEVER takes *of* (**Despite** heavy rain = **In spite of** heavy rain).",
      ),
    ],
    exampleNe: [
      p("खाली ठाउँ भर्नुहोस्: *Neither Hari nor his sisters ______ (was/were) invited to the seminar.*"),
      step(1, "`nor` पछाडिको नजिकको कर्ता **`his sisters` (Plural)** भएकाले सही क्रिया **`were`** हुन्छ।"),
    ],
    exampleEn: [
      p(
        "Choose the right verb: *The coach, together with twelve players, ______ (has/have) arrived in Pokhara.*",
      ),
      step(
        1,
        "`together with` follows the **first subject** (*The coach*, singular), so **`has`** is correct.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "सही वाक्य छान्नुहोस्: *'The Prime Minister, along with three cabinet ministers, ______ attending the summit.'*",
        ),
      ],
      en: [
        p(
          "Select the correct verb to complete: *'The Prime Minister, along with three cabinet ministers, ______ attending the summit.'*",
        ),
      ],
      options: [
        opt("a", "are", "are"),
        opt("b", "is", "is"),
        opt("c", "were", "were"),
        opt("d", "have been", "have been"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "`along with` ले जोड्दा पहिलो कर्ता (`The Prime Minister`, एकवचन) अनुसार क्रिया हुन्छ।",
            en: "Phrases like `along with` do not make the subject plural; match the first singular noun.",
          },
          c: {
            ne: "`were` बहुवचन भूतकाल क्रिया हो, जुन एकवचन कर्तासँग मिल्दैन।",
            en: "`were` is plural and disagrees with the singular subject `The Prime Minister`.",
          },
          d: {
            ne: "`have been` बहुवचन क्रिया हो।",
            en: "`have been` is plural and disagrees with the singular first noun.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-eng-board",
    code: "c12-eng-t4-argumentative-essay-film-book-review-letter",
    titleNe: "NEB कक्षा १२ अंग्रेजी लेखन: Argumentative Essay, Book/Film Review र Letter to Editor",
    titleEn: "NEB Class 12 Composition: Argumentative Essay, Film/Book Review & Letter to Editor",
    prefix: "NEB 12 English 4: Essays, Reviews & Editor Letter",
    lessonNe: [
      p(
        "NEB कक्षा १२ अंग्रेजीको Free Writing (२५ अङ्क) मा **Letter to the Editor (सम्पादकलाई चिठी)**, **Book/Film Review (समीक्षा)**, र **Argumentative Essay** उत्कृष्ट अङ्क तान्ने निर्णायक प्रश्न हुन्।",
      ),
      list([
        "**१. Letter to the Editor ढाँचा:** माथि Sender Address + Date $\\rightarrow$ `The Editor, The Kathmandu Post, Kathmandu` $\\rightarrow$ `Subject:` $\\rightarrow$ `Sir/Madam,` $\\rightarrow$ पहिलो अनुच्छेद (*Through the columns of your esteemed daily...*), दोस्रो अनुच्छेद (समस्या र प्रमाण), तेस्रो अनुच्छेद (सुझाव) $\\rightarrow$ `Yours faithfully, A Concerned Citizen`।",
        "**२. Film / Book Review (५ खण्ड):** Title & Director/Author $\\rightarrow$ Genre & Lead Cast $\\rightarrow$ Brief Plot Summary (**Spoiler नदिई!**) $\\rightarrow$ Critique (Cinematography / Theme / Acting) $\\rightarrow$ Recommendation & Star Rating.",
        "**३. Argumentative Essay:** पक्ष–विपक्ष दुवै स्वीकारेर (*Admittedly..., However...*) आफ्नो तार्किक अडान प्रमाण सहित पुष्टि गर्ने।",
      ]),
    ],
    lessonEn: [
      p(
        "**How to Write a Film/Book Review without Spoilers:** Never reveal the ending twist! Summarize only the central premise and setting in $3$–$4$ present-tense sentences, then devote half your review to evaluating **themes, characterization, dialogues, cinematography/writing style**, and concluding clearly *who should watch/read it*.",
      ),
      callout(
        "note",
        "**Editor Letter Sign-Off Trap:** Write **`Yours faithfully`** when starting *Sir/Madam* (because you don't know the editor's name!), and reserve *Yours sincerely* for named recipients like *Dear Mr. Adhikari*.",
      ),
    ],
    noteNe: [
      p(
        "**उच्च अङ्क लिंक शब्द (Cohesive Devices):** *Furthermore, Consequently, On the other hand, Nevertheless, In conclusion* जस्ता शब्दको सन्तुलित प्रयोगले निबन्धको प्रवाह व्यावसायिक बनाउँछ।",
      ),
    ],
    noteEn: [
      p(
        "**Rule for Book/Film Reviews:** Always write plot events in the **Literary Present Tense** (*'The protagonist struggles to rebuild his village...'*, not past tense!).",
      ),
    ],
    exampleNe: [
      p("सम्पादकलाई चिठी (`Letter to the Editor`) को सुरुवाती वाक्य कसरी प्रभावशाली बनाउने ?"),
      step(
        1,
        "*'Through the columns of your esteemed newspaper, I wish to draw the attention of the concerned authorities to the growing plastic pollution in...'*",
      ),
    ],
    exampleEn: [
      p(
        "Suppose you review a Nepali social drama film for NEB Grade 12. Should you tell the audience how the villain is caught in the final scene?",
      ),
      step(
        1,
        "**No!** Give only the opening conflict and evaluate strengths/weaknesses without spoiling the climax.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "**'Sir/Madam'** सम्बोधनबाट सुरु गरिएको औपचारिक `Letter to the Editor` मा कुन अन्त्य (`Subscription`) लेख्नु मानक व्याकरण मानिन्छ ?",
        ),
      ],
      en: [
        p(
          "When a formal `Letter to the Editor` opens with `Sir/Madam`, which sign-off is standard British/NEB convention?",
        ),
      ],
      options: [
        opt("a", "Yours lovingly,", "Yours lovingly,"),
        opt("b", "Yours faithfully,", "Yours faithfully,"),
        opt("c", "With lots of hugs,", "With lots of hugs,"),
        opt("d", "Yours truly friend,", "Yours truly friend,"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'Yours lovingly' परिवारका सदस्यलाई लेखिने अनौपचारिक चिठीमा मात्र प्रयोग हुन्छ।",
            en: "'Yours lovingly' is strictly for close family or friends.",
          },
          c: {
            ne: "औपचारिक समाचारपत्रको सम्पादकलाई अनौपचारिक भाषा वर्जित हुन्छ।",
            en: "Informal sign-offs do not fit formal newspaper correspondence.",
          },
          d: {
            ne: "'Yours truly friend' व्याकरणिक रूपमा अशुद्ध अभिव्यक्ति हो।",
            en: "'Yours truly friend' is grammatically awkward and non-standard.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-nep-board",
    code: "c12-nep-t3-shuddha-varnavinyas-hraswa-dirgha-vyakaran",
    titleNe: "NEB कक्षा १२ नेपाली: शुद्ध वर्णविन्यास (ह्रस्व–दीर्घ, श–ष–स) र वाक्य परिवर्तन",
    titleEn: "NEB Class 12 Nepali Grammar: Spelling Rules (Hraswa-Dirgha) & Sentence Synthesis",
    prefix: "NEB 12 Nepali 3: Varnavinyas & Vakya Parivartan",
    lessonNe: [
      p(
        "NEB कक्षा १२ नेपाली बोर्ड परीक्षामा **शुद्ध वर्णविन्यास (Orthography)**, **श–ष–स / व–ब प्रयोग**, **वाच्य (Voice)** र **सरल–संयुक्त–मिश्र वाक्य रूपान्तरण** हरेक वर्ष अनिवार्य सोधिन्छ।",
      ),
      table(
        ["नियमको क्षेत्र", "शुद्ध नेपाली लेखन नियम", "प्रमुख उदाहरण (अशुद्ध ❌ → शुद्ध ✔)"],
        [
          [
            "**ह्रस्व इ/उ (तद्भव/आगन्तुक)**",
            "तद्भव र आगन्तुक शब्दको सुरु र बीचमा सामान्यतः **ह्रस्व**; शब्दको अन्त्यमा स्त्रीलिङ्गी/विशेषण भए **दीर्घ ई**",
            "*सहिद ✔* (शहीद ❌), *कानुन ✔* (कानून ❌), *गरिब ✔*, तर *नेपाली, नदी, छोरी* ✔",
          ],
          [
            "**तत्सम शब्द (संस्कृत)**",
            "मूल संस्कृत नियम यथावत् (ईश्वर, नीति, जीवन, पूजा, सूर्य, भूमि, शान्ति)",
            "*जिवन ❌ → जीवन ✔*; *पुजा ❌ → पूजा ✔*",
          ],
          [
            "**ष प्रयोग नियम**",
            "केवल **तत्सम (संस्कृत)** शब्दमा मात्र (ऋषि, भाषा, वर्ष, कृषि, विष)",
            "तद्भव/आगन्तुकमा **स** मात्र: *पुलिस ✔*, *रिस ✔*, *पोसाक ✔*",
          ],
          [
            "**वाक्य परिवर्तन**",
            "**सरल** (१ समापिका क्रिया); **संयुक्त** (*र, तर, अनि, वा*); **मिश्र** (*जब–तब, जो–ऊ, किनभने*)",
            "*ऊ घर आयो **र** किताब पढ्यो* (संयुक्त)",
          ],
        ],
        "नेपाल प्रज्ञा प्रतिष्ठान मानक वर्णविन्यास मुख्य नियम",
      ),
    ],
    lessonEn: [
      p(
        "**Top 5 Spelling Traps in NEB Class 12 Nepali:**\n- Write **गरिब** and **सहिद** (not *गरीब/शहीद*), **कानुन** and **सुरु** (not *कानून/शुरू*), **अध्ययन** and **उज्ज्वल** (double `ज्ज्`), **आशीर्वाद** (not *आशिर्वाद*), and **परीक्षा** (दीर्घ `री`, not *परिक्षा*!).\n- **पदयोग र पदवियोग:** विभक्ति चिह्न (*राम**ले**, घर**मा**, बाटो**बाट***) मूल शब्दसँग **जोडेर** लेखिन्छ भने नामयोगी (*घर **अगाडि**, राम **समान*** वा सामान्य सहायक पछि *आएको **थियो***) **छुट्ट्याएर** लेखिन्छ।",
      ),
    ],
    noteNe: [
      p(
        "**'परीक्षा' र 'आशीर्वाद' सूत्र:** `प + री + क्षा = परीक्षा` (दीर्घ ई) र रेफ अर्को अक्षरको टाउकोमा बस्छ (`आ + शी + र् + वा + द = आशीर्वाद`)!",
      ),
    ],
    noteEn: [
      p(
        "**Simple / Compound / Complex test:** If two independent clauses join via *र, अनि, तर, त्यसैले*, it is **संयुक्त वाक्य**; if a dependent clause starts with *जो, जुन, जब, यदि, किनकि*, it is **मिश्र वाक्य**.",
      ),
    ],
    exampleNe: [
      p("शुद्ध पारेर लेख्नुहोस्: *'बिधार्थीहरुले परिक्षामा आशिर्वाद पाएर उज्वल भविस्य बनाउँछन्।'*"),
      step(1, "**'विद्यार्थीहरूले परीक्षामा आशीर्वाद पाएर उज्ज्वल भविष्य बनाउँछन्।'** (५ वटै शब्द शुद्ध पारिएका छन्)।"),
    ],
    exampleEn: [
      p("Convert into **सरल वाक्य** (Simple sentence): *'जब पानी पर्यो तब किसानहरू खुसी भए।'*"),
      step(1, "**'पानी पर्नाले किसानहरू खुसी भए।'** (one finite verb `भए`!)."),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("नेपाली मानक वर्णविन्यास अनुसार चारै शब्द **पूर्णतः शुद्ध** रहेको विकल्प छान्नुहोस्:")],
      en: [p("Choose the option where all four Nepali words follow **standard spelling rules**:")],
      options: [
        opt("a", "परिक्षा, आशिर्वाद, उज्वल, बिज्ञान", "परिक्षा, आशिर्वाद, उज्वल, बिज्ञान"),
        opt("b", "परीक्षा, आशीर्वाद, उज्ज्वल, विज्ञान", "परीक्षा, आशीर्वाद, उज्ज्वल, विज्ञान"),
        opt("c", "परीक्षा, आशिर्वाद, उज्ज्वल, बिज्ञान", "परीक्षा, आशिर्वाद, उज्ज्वल, बिज्ञान"),
        opt("d", "परिक्षा, आशीर्वाद, उज्वल, विज्ञान", "परिक्षा, आशीर्वाद, उज्वल, विज्ञान"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "परिक्षा ❌ (परीक्षा), आशिर्वाद ❌ (आशीर्वाद), उज्वल ❌ (उज्ज्वल), बिज्ञान ❌ (विज्ञान)।",
            en: "All four words contain spelling errors in vowel length or consonant doubling.",
          },
          c: {
            ne: "'आशिर्वाद' र 'बिज्ञान' अशुद्ध छन् ('आशीर्वाद' र 'विज्ञान' शुद्ध हुन्)।",
            en: "'आशिर्वाद' and 'बिज्ञान' are misspelled.",
          },
          d: {
            ne: "'परिक्षा' र 'उज्वल' अशुद्ध छन् ('परीक्षा' र 'उज्ज्वल' शुद्ध हुन्)।",
            en: "'परिक्षा' and 'उज्वल' are misspelled.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-nep-board",
    code: "c12-nep-t4-jibani-nibandha-samiksha-board-lekhan",
    titleNe: "NEB कक्षा १२ नेपाली सिर्जनात्मक लेखन: जीवनी, निबन्ध र सप्रसङ्ग व्याख्या",
    titleEn: "NEB Class 12 Nepali Creative & Critical Writing: Biography, Essay & Contextual Explanation",
    prefix: "NEB 12 Nepali 4: Jibani, Essay & Board Review",
    lessonNe: [
      p(
        "NEB कक्षा १२ नेपाली परीक्षामा राम्रो ग्रेड ($A / A+$) ल्याउन **सप्रसङ्ग व्याख्या**, **तार्किक/विवरणात्मक निबन्ध** र **बौद्धिक जीवनी (Jibani) लेखन** को मानक ३-चरण ढाँचा पछ्याउनु अत्यन्त प्रभावकारी हुन्छ।",
      ),
      list([
        "**१. सप्रसङ्ग व्याख्या (३ अनुच्छेद):** **(क) प्रसंग परिचय** (उद्धृत अंश कुन पाठ, विधा र लेखकको हो), **(ख) मूल व्याख्या र भाव** (वाक्यको गहिरो अर्थ, सामाजिक/नैतिक सन्देश), **(ग) साहित्यिक वैशिष्ट्य** (भाषाशैली, बिम्ब, अलङ्कार र निष्कर्ष)।",
        "**२. निबन्ध लेखन (२५०+ शब्द):** शीर्षक $\\rightarrow$ **आदि/भूमिका** (आकर्षक सुरुवात र विषय प्रवेश) $\\rightarrow$ **मध्य भाग** (२–३ अनुच्छेदमा कारण, तथ्य, उदाहरण र विश्लेषण) $\\rightarrow$ **अन्त्य/उपसंहार** (सकारात्मक सन्देश सहित समापन)।",
        "**३. जीवनी (Biography):** दिइएका बुँदाहरू जन्म, मातापिता, शिक्षा, कार्यक्षेत्र/योगदान, पुरस्कार र निधन/सन्देशलाई **कालक्रम (Chronological order)** मा सरल र सजीव वाक्यमा जोड्ने।",
      ]),
    ],
    lessonEn: [
      p(
        "**Boosting Marks in NEB Nepali Essay & Review:**\n- Never write bullet points inside an **Essay (`निबन्ध`)** or **Biography (`जीवनी`)** — weave points smoothly into cohesive paragraphs!\n- For **सप्रसङ्ग व्याख्या**, cite the **exact lesson title and author name** in the opening two sentences (e.g., *'प्रस्तुत मार्मिक गद्यांश कक्षा १२ नेपाली पाठ्यपुस्तकको ... शीर्षक पाठबाट साभार गरिएको हो जसका लेखक ... हुनुहुन्छ।'*); even one clear textual insight earns high examiner trust.",
      ),
    ],
    noteNe: [
      p(
        "**जीवनी लेखन नियम:** जीवित वा दिवङ्गत व्यक्तिको जीवनी हमेशा **अन्य पुरुष (Third Person)** र **आदरार्थी क्रिया (*गर्नुभयो, जन्मनुभएको थियो, प्रदान गरियो*)** मा लेखिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Pro Tip on Nepali Essays:** Open essays like *'नेपालमा पर्यटन र युवा उद्यमशीलता'* with a crisp proverb or real Nepali context rather than textbook clichés, and conclude with actionable vision.",
      ),
    ],
    exampleNe: [
      p(
        "यदि प्रश्नमा महाकवि देवकोटा वा भानुभक्त आचार्यको जन्ममिति, शिक्षा र कृतिका बुँदा दिइएका छन् भने कुन काल र आदरार्थी प्रयोग गर्ने ?",
      ),
      step(
        1,
        "**भूतकाल उच्च आदरार्थी** (जस्तै: *'वि.सं. १८७१ मा जन्मनुभएको थियो'*, *'योगदान पुर्याउनुभएको छ'*) प्रयोग गरी बुँदालाई अनुच्छेदमा उन्ने।",
      ),
    ],
    exampleEn: [
      p(
        "What are the three mandatory structural sections of a **सप्रसङ्ग व्याख्या (Contextual Explanation)** in NEB Class 12 Nepali?",
      ),
      step(
        1,
        "**१) पाठ र लेखकको सन्दर्भ (Context)**, **२) मूल आशयको व्याख्या (Core Interpretation)**, र **३) भाषाशैली तथा निष्कर्ष (Literary Evaluation & Conclusion)**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("नेपाली परीक्षामा **'सप्रसङ्ग व्याख्या'** लेख्दा सुरुमै कुन कुरा अनिवार्य खुलाउनु पर्छ ?")],
      en: [
        p(
          "What must be stated right at the beginning of a standard **सप्रसङ्ग व्याख्या (Contextual Explanation)** in Nepali?",
        ),
      ],
      options: [
        opt("a", "आफ्नो घरको ठेगाना र मिति", "Your own home address and date"),
        opt(
          "b",
          "उद्धृत अंश लिएको पाठको नाम, विधा र लेखक/रचनाकारको परिचय",
          "Lesson title, literary genre, and author/poet attribution",
        ),
        opt("c", "शब्दकोषबाट उतारिएको अक्षर–संख्या", "Word count copied from a dictionary"),
        opt("d", "केवल व्याकरणको कारक तालिका मात्र", "Only a grammar case table"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "ठेगाना र मिति चिठी/निवेदनमा राखिन्छ, सप्रसङ्ग व्याख्यामा होइन।",
            en: "Address and date belong to letters, not literary explanations.",
          },
          c: { ne: "शब्द संख्या व्याख्याको सन्दर्भ होइन।", en: "Word counts do not establish literary context." },
          d: {
            ne: "व्याकरण तालिकाले पाठको साहित्यिक भाव खुलाउँदैन।",
            en: "Grammar tables cannot replace textual analysis.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-comp-dbms-net",
    code: "c12-comp-t5-sql-queries-joins-er-diagram",
    titleNe: "SQL Queries, Primary/Foreign Key, Joins र ER-Diagram (NEB कक्षा १२ DBMS)",
    titleEn: "SQL Queries (DDL/DML), Keys, Joins & ER Diagrams for NEB Class 12 CS",
    prefix: "NEB 12 Computer 5: SQL Queries, Joins & ER",
    lessonNe: [
      p(
        "NEB कक्षा १२ Computer Science मा **DBMS (Database Management System)** अन्तर्गत **ER Diagram**, **Primary / Foreign Key** र **SQL Queries (`CREATE`, `INSERT`, `SELECT`, `UPDATE`, `JOIN`)** बाट प्रायोगिक र लिखित दुवैमा प्रत्यक्ष अङ्क आउँछ।",
      ),
      table(
        ["SQL प्रकार", "प्रमुख आदेश (Commands)", "उदाहरण र काम"],
        [
          ["**DDL** (संरचना)", "`CREATE TABLE`, `ALTER`, `DROP`", "नयाँ तालिका वा स्तम्भ बनाउने / हटाउने"],
          [
            "**DML** (तथ्याङ्क)",
            "`INSERT INTO`, `UPDATE ... SET`, `DELETE FROM`",
            "`WHERE` नछुटाउनुहोला — नत्र पूरा तालिका बदलिन्छ/मेटिन्छ!",
          ],
          [
            "**DQL** (खोज)",
            "`SELECT ... FROM ... WHERE ... ORDER BY ...`",
            "`GROUP BY` + `HAVING` (समुहको शर्त!) र `COUNT()`, `AVG()`",
          ],
        ],
        "SQL आदेश वर्गीकरण र NEB Class 12 परीक्षा कुञ्जी",
      ),
      callout(
        "commonMistake",
        "**`WHERE` vs `HAVING` परीक्षा जाल:** व्यक्तिगत हरफ (Rows) छान्न **`WHERE`** र `GROUP BY` पछि बनेको समुह (*COUNT/AVG/SUM*) छान्न **`HAVING`** प्रयोग हुन्छ (`WHERE COUNT(*) > 5` अमान्य हुन्छ!)।",
      ),
    ],
    lessonEn: [
      p(
        "**ER-Diagram Mapping & Joins:**\n- **Rectangle** = Entity (*Student, Course*), **Oval** = Attribute (*RollNo* underlined = Primary Key), **Diamond** = Relationship (*Enrolls*, with Cardinality `1:1`, `1:N`, or `M:N`).\n- **`INNER JOIN`** returns only rows with matching keys in both tables: `SELECT s.name, c.title FROM Students s INNER JOIN Courses c ON s.course_id = c.id;`.\n- **Referential Integrity:** A **`FOREIGN KEY`** in a child table must always match an existing **`PRIMARY KEY`** in the parent table (or be `NULL`).",
      ),
    ],
    noteNe: [
      p(
        "**Primary Key vs Foreign Key:** एउटा तालिकामा प्रत्येक पङ्क्ति अद्वितीय बनाउने कुञ्जी **Primary Key** (`NOT NULL` + `UNIQUE`) हो, र अर्को तालिकाको Primary Key लाई सन्दर्भ गर्ने स्तम्भ **Foreign Key** हो।",
      ),
    ],
    noteEn: [
      p(
        "**SQL Execution Order trap:** Writing `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY` is mandatory syntax order — put `ORDER BY` last!",
      ),
    ],
    exampleNe: [
      p(
        "`Students(id, name, grade, marks)` तालिकाबाट कक्षा १२ का $80$ वा सोभन्दा बढी अङ्क ल्याएका विद्यार्थीलाई अङ्कको घट्दो क्रममा देखाउने SQL लेख्नुहोस्।",
      ),
      step(1, "`SELECT name, marks FROM Students WHERE grade = 12 AND marks >= 80 ORDER BY marks DESC;`"),
    ],
    exampleEn: [
      p("Update Ramesh's salary by $+10\\%$ in table `Staff(emp_id, name, salary)` for `emp_id = 42`."),
      step(1, "`UPDATE Staff SET salary = salary * 1.10 WHERE emp_id = 42;`"),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "SQL मा **`GROUP BY`** प्रयोग गरिसकेपछि समग्र गणना (*`COUNT`, `SUM`, `AVG`*) का आधारमा समुहहरू फिल्टर गर्न कुन क्लज प्रयोग गरिन्छ ?",
        ),
      ],
      en: [
        p(
          "In SQL, which clause filters aggregated groups produced by **`GROUP BY`** (e.g., departments with `COUNT(*) > 5`)?",
        ),
      ],
      options: [
        opt("a", "WHERE", "WHERE"),
        opt("b", "HAVING", "HAVING"),
        opt("c", "ORDER BY", "ORDER BY"),
        opt("d", "DISTINCT", "DISTINCT"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "`WHERE` ले grouping हुनुअघि व्यक्तिगत पङ्क्तिहरू मात्र छान्छ, aggregate फङ्सनसँग चल्दैन।",
            en: "`WHERE` filters rows before grouping and cannot evaluate aggregate functions directly.",
          },
          c: {
            ne: "`ORDER BY` ले केवल क्रम मिलाउँछ (ASC/DESC), फिल्टर गर्दैन।",
            en: "`ORDER BY` sorts results rather than filtering groups.",
          },
          d: {
            ne: "`DISTINCT` ले दोहोरिएका मानहरू हटाउँछ, समूह शर्त लगाउँदैन।",
            en: "`DISTINCT` removes duplicates rather than filtering `GROUP BY` aggregates.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-comp-c-oop",
    code: "c12-comp-t6-javascript-dom-validation-oop-concepts",
    titleNe: "JavaScript Form Validation, DOM र Object-Oriented Programming (OOP ४ स्तम्भ)",
    titleEn: "JavaScript DOM Form Validation & Four Pillars of Object-Oriented Programming (OOP)",
    prefix: "NEB 12 Computer 6: JS Form Validation & OOP",
    lessonNe: [
      p(
        "NEB कक्षा १२ को पाठ्यक्रममा **Client-side JavaScript** (HTML Form जाँच र DOM) तथा **Object-Oriented Programming (OOP)** का चार आधारभूत स्तम्भहरू बाट प्रत्येक बोर्ड परीक्षामा प्रश्न आउँछन्।",
      ),
      table(
        ["OOP स्तम्भ", "परिभाषा (सरल शब्दमा)", "NEB परीक्षा उदाहरण"],
        [
          [
            "**Encapsulation**",
            "Data (Properties) र Functions (Methods) लाई एउटै Class भित्र सुरक्षासहित बाँध्नु",
            "`BankAccount` भित्र `private balance` र `deposit()` method",
          ],
          [
            "**Abstraction**",
            "भित्री जटिल कोड लुकाएर आवश्यक प्रयोग मात्र देखाउनु",
            "कारको ब्रेक थिच्दा गाडी रोकिनु (हाइड्रोलिक पम्प नदेखी!)",
          ],
          [
            "**Inheritance**",
            "आमा Class (Superclass) का गुण बच्चा Class (Subclass) ले सार्नु (`extends`)",
            "`class Student extends Person`",
          ],
          [
            "**Polymorphism**",
            "एउटै नामको Method फरक–फरक परिस्थितिमा फरक व्यवहार देखाउनु",
            "`area(r)` (वृत्त) vs `area(l, b)` (आयत) — Overloading/Overriding",
          ],
        ],
        "OOP का ४ स्तम्भ (NEB Class 12 & BCS/CSIT Foundation)",
      ),
    ],
    lessonEn: [
      p(
        '**Client-Side JavaScript DOM Essentials:**\n- Grab input elements via **`document.getElementById("email").value.trim()`**.\n- Prevent invalid form submission using **`return false;`** (or `event.preventDefault()`) when fields are empty, `isNaN(age)` is true, or `@` / `.` is missing from email.\n- Note the **DOM vs Server difference:** JavaScript validates instantly in the browser to improve UX, while **PHP / Node / SQL on the server** re-validates security before saving to database!',
      ),
    ],
    noteNe: [
      p(
        "**Class vs Object:** **Class** भनेको घरको *नक्सा (Blueprint)* हो जसले मेमोरी लिँदैन; **Object** भनेको त्यही नक्साबाट बनेको *वास्तविक घर (Instance)* हो जसले मेमोरी स्थान ओगट्छ!",
      ),
    ],
    noteEn: [
      p(
        '**`==` vs `===` in JavaScript:** `"5" == 5` is `true` (type coercion), whereas **`"5" === 5` is `false`** (strict value + type equality — always prefer `===`!).',
      ),
    ],
    exampleNe: [
      p(
        "यदि फारममा प्रयोगकर्ताले पासवर्ड $8$ अक्षरभन्दा कम हाल्यो भने JavaScript बाट पठाउन रोक्ने सानो जाँच तर्क लेख्नुहोस्।",
      ),
      step(1, '`if (pwd.length < 8) { alert("कम्तीमा ८ अक्षर राख्नुहोस्"); return false; }`'),
    ],
    exampleEn: [
      p(
        "Why is OOP's **Inheritance** beneficial when building a school system with `Student`, `Teacher`, and `Staff` classes?",
      ),
      step(
        1,
        "Common attributes (`name`, `phone`, `address`) live once in a base `Person` class, eliminating duplicated code across subclasses.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "OOP को कुन गुणले एक **Parent (Base) Class** का विशेषता र मेथडहरू **Child (Derived) Class** मा स्वतः सर्न दिन्छ ?",
        ),
      ],
      en: [
        p("Which OOP pillar allows a child class to reuse properties and methods defined in a parent class?"),
      ],
      options: [
        opt("a", "Polymorphism", "Polymorphism"),
        opt("b", "Inheritance", "Inheritance"),
        opt("c", "Compilation", "Compilation"),
        opt("d", "Recursion", "Recursion"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Polymorphism ले एउटै इन्टरफेस वा मेथडको बहु–रूप व्यवहार जनाउँछ।",
            en: "Polymorphism means one interface/method taking multiple behaviors.",
          },
          c: {
            ne: "Compilation प्रोग्राम अनुवाद प्रक्रिया हो, OOP स्तम्भ होइन।",
            en: "Compilation translates source code to machine code; it is not an OOP concept.",
          },
          d: {
            ne: "Recursion फङ्सनले आफैँलाई बोलाउने विधि हो।",
            en: "Recursion is a function calling itself, not class hierarchy reuse.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-eco-market",
    code: "c12-eco-t5-revenue-cost-curves-perfect-monopoly",
    titleNe: "NEB कक्षा १२ अर्थशास्त्र: लागत र आय वक्र (AC/MC, AR/MR) तथा पूर्ण प्रतिस्पर्धा vs एकाधिकार",
    titleEn: "NEB Class 12 Economics: Cost/Revenue Curves & Perfect Competition vs Monopoly",
    prefix: "NEB 12 Economics 5: Cost/Revenue & Markets",
    lessonNe: [
      p(
        "उत्पादन फर्मले नाफा अधिकतम (**Profit Maximization: $MC = MR$**) कहाँ गर्छ भन्ने बुझ्न **लागत वक्र ($TC, AC, MC$)** र **आय वक्र ($TR, AR, MR$)** को ज्यामितीय सम्बन्ध जान्नै पर्छ।",
      ),
      m(
        "TC = TFC + TVC, \\qquad AC = AFC + AVC, \\qquad MR = \\frac{\\Delta TR}{\\Delta Q}, \\qquad MC = \\frac{\\Delta TC}{\\Delta Q}",
      ),
      table(
        ["लक्षण", "पूर्ण प्रतिस्पर्धा (Perfect Competition)", "एकाधिकार (Monopoly — जस्तै NEA)"],
        [
          [
            "**मूल्य निर्धारण र वक्र**",
            "फर्म **Price Taker**; $P = AR = MR$ (क्षितिज सीधा रेखा)",
            "फर्म **Price Maker**; $AR$ र $MR$ दुवै **तलतिर झर्ने**, जहाँ $AR > MR$",
          ],
          ["**प्रवेश र निकास**", "पूर्णतः स्वतन्त्र (Free Entry & Exit)", "कठोर कानुनी वा प्राकृतिक अवरोध (Barriers)"],
          [
            "**दीर्घकालीन नाफा**",
            "केवल सामान्य नाफा (**Normal Profit: $P = \\min LAC$**)",
            "अतिरिक्त नाफा (**Supernormal Profit**) सम्भव",
          ],
        ],
        "पूर्ण प्रतिस्पर्धा र एकाधिकार बजारको तुलना — NEB Class 12",
      ),
    ],
    lessonEn: [
      p(
        "**Three Crucial Diagram Rules:**\n1. **Why is $MC$ U-shaped and cuts $AC$ at its minimum?** As long as marginal cost $MC < AC$, average cost falls; when $MC > AC$, average cost rises — so **$MC$ cuts both $AVC$ and $AC$ at their lowest points from below**!\n2. **$AFC$ Curve shape:** Rectangular hyperbola (continuously falling toward zero but never touching the horizontal axis since $TFC > 0$).\n3. **Firm Equilibrium Conditions:** (i) **$MR = MC$**, and (ii) **$MC$ cuts $MR$ from below** ($MC$ must be rising at equilibrium).",
      ),
    ],
    noteNe: [
      p(
        "**सधैँ सत्य सम्बन्ध:** **Average Revenue ($AR$) भनेकै वस्तुको प्रति एकाइ मूल्य ($P$)** हो किनकि $AR = \\frac{TR}{Q} = \\frac{P \\times Q}{Q} = P$!",
      ),
    ],
    noteEn: [
      p(
        "Notice why **Monopoly $MR$ falls twice as fast as a straight-line $AR$ (Demand) curve**: to sell one more unit at a lower price, the monopolist cuts the price not just on the new unit, but on all previous units too!",
      ),
    ],
    exampleNe: [
      p(
        "यदि कुनै कम्पनीको कुल स्थिर लागत ($TFC$) रु. $500$ र कुल परिवर्तनशील लागत ($TVC$) रु. $1,500$ छ (उत्पादन $Q = 100$ एकाइ) भने **$AC$** र **$AFC$** निकाल्नुहोस्।",
      ),
      step(
        1,
        "$TC = 500 + 1,500 = 2,000 \\implies AC = \\frac{2,000}{100} = \\mathbf{\\text{रु. } 20}$, र $AFC = \\frac{500}{100} = \\mathbf{\\text{रु. } 5}$।",
      ),
    ],
    exampleEn: [
      p(
        "Output rises from $10$ to $11$ units; Total Cost rises from Rs. $400$ to Rs. $445$. Calculate Marginal Cost ($MC$).",
      ),
      step(1, "$MC = \\Delta TC / \\Delta Q = (445 - 400) / (11 - 10) = \\mathbf{\\text{Rs. } 45}$."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "उत्पादन लागत वक्र (Cost Curves) अनुसार **Marginal Cost ($MC$)** रेखाले **Average Cost ($AC$)** रेखालाई कहाँ काट्छ ?",
        ),
      ],
      en: [
        p(
          "According to cost theory, where does the **Marginal Cost ($MC$)** curve intersect the **Average Cost ($AC$)** curve?",
        ),
      ],
      options: [
        opt("a", "AC को अधिकतम (Maximum) बिन्दुमा माथिबाट", "At the maximum point of AC from above"),
        opt("b", "AC को न्यूनतम (Minimum) बिन्दुमा तलबाट", "At the minimum point of AC from below"),
        opt("c", "सधैँ उत्पत्ति बिन्दु (Origin) मा", "Always at the origin"),
        opt("d", "MC र AC कहिल्यै भेटिँदैनन्", "MC and AC never intersect"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "AC वक्र U-आकारको हुन्छ (अधिकतम होइन, न्यूनतम बिन्दु हुन्छ)।",
            en: "Short-run AC is U-shaped with a minimum point, not a peak intersection.",
          },
          c: {
            ne: "कुल स्थिर लागत $TFC$ शून्य नहुने हुँदा AC कहिल्यै शून्य/उत्पत्तिबाट सुरु हुँदैन।",
            en: "AC is undefined at zero output because fixed cost creates vertical start near infinity.",
          },
          d: {
            ne: "जब $MC < AC$, औसत लागत घट्छ; जब $MC > AC$, बढ्छ — त्यसैले न्यूनतम बिन्दुमा ठीक काट्छन्।",
            en: "MC must equal AC right at AC's minimum turning point.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-eco-macro",
    code: "c12-eco-t6-banking-monetary-fiscal-policy-nepal",
    titleNe: "NEB कक्षा १२ अर्थशास्त्र: नेपाल राष्ट्र बैंक, मौद्रिक नीति vs वित्तीय नीति र वैदेशिक व्यापार",
    titleEn: "NEB Class 12 Macroeconomics: Nepal Rastra Bank, Monetary vs Fiscal Policy & Trade",
    prefix: "NEB 12 Economics 6: NRB, Monetary & Fiscal Policy",
    lessonNe: [
      p(
        "अर्थतन्त्रमा मूल्यवृद्धि (Inflation) नियन्त्रण, बेरोजगारी घटाउने र आर्थिक वृद्धि हासिल गर्न राज्यले **नेपाल राष्ट्र बैंक (NRB)** मार्फत **मौद्रिक नीति (Monetary Policy)** र **अर्थ मन्त्रालय (सरकार)** मार्फत **वित्तीय नीति (Fiscal Policy)** चलाउँछ।",
      ),
      table(
        ["आधार", "मौद्रिक नीति (Monetary Policy)", "वित्तीय नीति (Fiscal Policy)"],
        [
          [
            "**जारी गर्ने निकाय**",
            "**नेपाल राष्ट्र बैंक (Central Bank — NRB)**",
            "**नेपाल सरकार / अर्थ मन्त्रालय** (वार्षिक बजेट जेठ १५ मा!)",
          ],
          [
            "**मुख्य औजारहरू**",
            "**Bank Rate**, **CRR** (नगद मौज्दात अनुपात), **SLR**, **OMO** (Open Market Operations)",
            "**सरकारी खर्च**, **कर (VAT / आयकर)** र **सार्वजनिक ऋण**",
          ],
          [
            "**महँगी (Inflation) रोक्न**",
            "ब्याजदर / CRR **बढाउने** (बजारको पैसा खिच्ने)",
            "सरकारी चालु खर्च **घटाउने** वा कर **बढाउने**",
          ],
        ],
        "नेपालमा मौद्रिक र वित्तीय नीतिको स्पष्ट अन्तर — NEB Class 12 & Loksewa",
      ),
    ],
    lessonEn: [
      p(
        "**NRB Monetary Tools Exam Summary:**\n- **Quantitative Tools** control total credit volume: **Bank Rate / Policy Rate**, **Cash Reserve Ratio (CRR)** (fraction of deposits banks must park idle at NRB), **Statutory Liquidity Ratio (SLR)**, and **Open Market Operations (OMO)** (NRB *sells* treasury bills to soak up excess money during inflation).\n- **Qualitative Tools:** Margin requirements, credit rationing, moral suasion, and directed sector lending (e.g., mandatory % to Agriculture/Energy/SMEs in Nepal).",
      ),
      callout(
        "tip",
        "**Nepal Constitutional Budget Date:** Under Article 119 of the Constitution of Nepal 2072, the Federal Finance Minister tables the annual Revenue and Expenditure Estimates (**Budget**) on **Jestha 15** every year!",
      ),
    ],
    noteNe: [
      p(
        "**Balance of Trade vs Balance of Payments (BoP):** **व्यापार सन्तुलन (BoT)** मा केवल दृश्य वस्तु (*Goods*) को निर्यात–आयात हिसाब हुन्छ; **भुक्तानी सन्तुलन (BoP)** मा वस्तुका साथै सेवा (*पर्यटन*), **रेमिट्यान्स** र पुँजीगत प्रवाह सबै जोडिन्छन्!",
      ),
    ],
    noteEn: [
      p(
        "**Why does NRB keep Nepal's NPR pegged at `1 INR = 1.60 NPR`?** Over two-thirds of Nepal's merchandise trade is with India, so a fixed exchange peg lowers trade uncertainty and stabilizes imported inflation.",
      ),
    ],
    exampleNe: [
      p(
        "बजारमा अत्यधिक मुद्रा प्रवाह भई महँगी बढ्यो भने नेपाल राष्ट्र बैंकले **CRR** र **Open Market Operations** मा कस्तो कदम चाल्छ ?",
      ),
      step(
        1,
        "NRB ले वाणिज्य बैंकको **CRR दर बढाउँछ** र बजारमा **सरकारी ऋणपत्र बिक्री (Sell Bonds)** गरी अतिरिक्त नगद सोसेर लिन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "Classify Nepal's tourist hotel receipts and foreign remittances under **Balance of Trade (BoT)** or **Balance of Payments (BoP)**.",
      ),
      step(
        1,
        "Both belong to **Balance of Payments (BoP)** (specifically services & secondary income/transfers), NOT Balance of Trade (which counts visible goods only).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "नेपालमा वार्षिक **मौद्रिक नीति (Monetary Policy)** कसले जारी गर्छ र महँगी नियन्त्रण गर्न नगद मौज्दात अनुपात (**CRR**) मा के गरिन्छ ?",
        ),
      ],
      en: [
        p(
          "Who issues Nepal's **Monetary Policy**, and how is the **Cash Reserve Ratio (CRR)** adjusted to fight high inflation?",
        ),
      ],
      options: [
        opt("a", "अर्थ मन्त्रालयले — CRR घटाउँछ", "Ministry of Finance — lowers CRR"),
        opt("b", "नेपाल राष्ट्र बैंकले — CRR बढाउँछ", "Nepal Rastra Bank — raises CRR"),
        opt("c", "नेपाल राष्ट्र बैंकले — CRR शून्य गर्छ", "Nepal Rastra Bank — sets CRR to zero"),
        opt("d", "नेपाल स्टक एक्सचेन्ज (NEPSE) ले — CRR बढाउँछ", "NEPSE — raises CRR"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "अर्थ मन्त्रालयले वित्तीय नीति (बजेट) ल्याउँछ, र CRR घटाउँदा झन् पैसा बढेर महँगी थपिन्छ।",
            en: "The Ministry of Finance sets fiscal policy, and cutting CRR fuels inflation.",
          },
          c: {
            ne: "CRR शून्य गर्दा बैंकहरूले शतप्रतिशत ऋण बाँडी बजारमा भारी महँगी निम्तिन्छ।",
            en: "Zero CRR expands credit unchecked and worsens inflation.",
          },
          d: {
            ne: "NEPSE सेयर बजार हो, मौद्रिक नीति र CRR निर्धारण गर्ने केन्द्रीय बैंक होइन।",
            en: "NEPSE is the stock exchange; NRB is Nepal's central bank.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 12 (Part C) — 4 Primary & Basic School (Grades 1–5) interactive lessons.
 */
export const PRIMARY_WAVE12_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "pri-math-core",
    code: "pri-math-t5-time-money-measurement-perimeter",
    titleNe: "समय (घडी/पात्रो), नेपाली पैसा र साधारण आकृतिको परिमिति (कक्षा १–५)",
    titleEn: "Telling Time, Nepali Money Math, Unit Measurement & Simple Perimeter (Grades 1–5)",
    prefix: "Primary Math 5: Time, Money & Perimeter",
    lessonNe: [
      p(
        "दैनिक पसलमा किनमेल गर्दा, विद्यालय जाने समय हेर्दा र बगैँचामा बार लगाउँदा हमें **समय, पैसा र नाप (परिमिति)** को गणित चाहिन्छ!",
      ),
      table(
        ["दैनिक विषय", "याद राख्ने मुख्य सम्बन्ध", "सजिलो उदाहरण"],
        [
          [
            "**समय (Clock)**",
            "$1\\text{ घण्टा} = 60\\text{ मिनेट}$; $1\\text{ दिन} = 24\\text{ घण्टा}$",
            "३ बजेदेखि ३:४५ सम्म **४५ मिनेट** हुन्छ",
          ],
          [
            "**नेपाली पैसा**",
            "$1\\text{ रुपैयाँ} = 100\\text{ पैसा}$",
            "रु. $100$ को नोटबाट रु. $65$ किन्दा फिर्ता $= 100 - 65 = \\text{रु. } 35$",
          ],
          [
            "**लम्बाइ र तौल**",
            "$1\\text{ मिटर} = 100\\text{ से.मि.}$; $1\\text{ के.जी.} = 1,000\\text{ ग्राम}$",
            "$2\\text{ के.जी. } 500\\text{ ग्राम} = 2,500\\text{ ग्राम}$",
          ],
          [
            "**परिमिति (Perimeter)**",
            "सबै बाहिरी भुजाको **जोड** ($P_{\\text{square}} = 4 \\times \\text{भुजा}$)",
            "$5\\text{ से.मि.}$ भुजा भएको वर्गको परिमिति $= 4 \\times 5 = 20\\text{ से.मि.}$",
          ],
        ],
        "प्राथमिक गणित: समय, पैसा र परिमिति",
      ),
    ],
    lessonEn: [
      p(
        "**Fun Everyday Math Rules for Grades 1–5:**\n1. **Clock Tip:** The short hand points to the **hour**; the long minute hand steps by **$5\\text{ minutes}$** on every number ($1 \\rightarrow 5, 2 \\rightarrow 10, 3 \\rightarrow 15, 6 \\rightarrow 30\\text{ (half past)}, 12 \\rightarrow 00$).\n2. **Smart Shopkeeper Check:** Always verify **Change = Cash Given − Total Bill**!\n3. **Perimeter means Fence Distance:** Walk all the way *around* a shape and **add every outer edge**: for a rectangle with length $l$ and width $w$, **Perimeter $= l + w + l + w = 2(l + w)$**.",
      ),
    ],
    noteNe: [
      p(
        "**१ सवा र आधा घण्टा:** $3:15$ लाई सवा तीन (*quarter past 3*), $3:30$ लाई साढे तीन (*half past 3*) र $3:45$ लाई पौने चार (*quarter to 4*) भनिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Unit Trap Check:** Never add **Rupees** and **Paisa** or **Meters** and **Centimeters** straight without matching units first ($1\\text{ m} = 100\\text{ cm}$)!",
      ),
    ],
    exampleNe: [
      p("सबिताले रु. $15$ को कलम र रु. $25$ को कापी किनेर पसलेलाई **रु. $50$** दिइन्। पसलेले कति पैसा फिर्ता दिनुपर्छ ?"),
      step(1, "कुल खर्च $= 15 + 25 = \\text{रु. } 40$; फिर्ता $= 50 - 40 = \\mathbf{\\text{रु. } 10}$।"),
    ],
    exampleEn: [
      p(
        "A rectangular notebook cover is $10\\text{ cm}$ long and $6\\text{ cm}$ wide. Find its outer **perimeter**.",
      ),
      step(1, "Add all four sides: $10 + 6 + 10 + 6 = \\mathbf{32\\text{ cm}}$. "),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एक वर्गाकार खेलमैदानको हरेक भुजा **$7\\text{ मिटर}$** लामो छ। मैदानको चारैतिर एक चक्कर लगाउँदा कति **परिमिति (मिटरमा)** हिँडिन्छ ?",
        ),
      ],
      en: [
        p(
          "Each side of a square garden is **$7\\text{ m}$** long. Calculate its total **perimeter (in m)** around all 4 sides.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 28,
        tolerance: 0,
        explanation: {
          ne: [p("वर्गको परिमिति $= 4 \\times 7 = 28\\text{ मिटर}$।")],
          en: [p("Perimeter of square $= 4 \\times 7 = 28\\text{ m}$.")],
        },
      },
    },
  },
  {
    parentCode: "pri-science-core",
    code: "pri-sci-t5-simple-machines-force-light-sound",
    titleNe: "बल, सरल यन्त्र (Simple Machines), प्रकाश र ध्वनि (कक्षा ४–५ विज्ञान)",
    titleEn: "Force, Friction, Six Simple Machines, Light & Sound (Grades 4–5 Science)",
    prefix: "Primary Science 5: Machines, Force & Light",
    lessonNe: [
      p(
        "हाम्रो दैनिक काम सजिलो, छिटो र कम बलमा पूरा गरिदिने उपकरणलाई **सरल यन्त्र (Simple Machine)** भनिन्छ। हाम्रो भान्सा र खेतबारीमै ६ वटै सरल यन्त्र प्रयोग हुन्छन्!",
      ),
      table(
        ["सरल यन्त्र", "काम गर्ने तरिका", "नेपाली दैनिक उदाहरण"],
        [
          [
            "**उत्तोलक (Lever)**",
            "एउटा आलम्ब बिन्दु (*Fulcrum*) मा टेकेर गह्रौँ वस्तु उठाउँछ",
            "कैँची (Scissors), सनासो, ढिकी, लिभर",
          ],
          [
            "**पुली (Pulley)**",
            "डोरी र पाङ्ग्राको सहायताले तान्ने दिशा बदल्छ",
            "इनारबाट पानी तान्ने घिर्नी, झण्डा उठाउने डोरी",
          ],
          [
            "**छड्के सतह (Inclined Plane)**",
            "भर्याङ वा ढल्को बाटोबाट गह्रौँ भार सजिलै चढाउँछ",
            "भर्याङ, अस्पतालको र्याम्प (Ramp)",
          ],
          [
            "**खिल / पाङ्ग्रा–बिँड / पेच**",
            "चक्कु (**Wedge**), ढोकाको ह्यान्डल/पाङ्ग्रा (**Wheel & Axle**), बोतल बिर्को (**Screw**)",
            "बन्चरो, गाडीको स्टेरिङ, स्क्रू किला",
          ],
        ],
        "६ प्रकारका सरल यन्त्र र नेपाली जीवनका उदाहरण",
      ),
    ],
    lessonEn: [
      p(
        "**Light, Shadow & Sound Facts for Grades 4–5:**\n- **Light travels in straight lines:** An **opaque** object (book, wood, human body) blocks light completely to cast a dark **shadow**; **transparent** glass lets light pass cleanly; **translucent** frosted glass/butter paper lets only partial light pass.\n- **Sound needs a medium (solid, liquid, or gas) to travel:** Sound comes from **vibrating** objects (like a madal drumhead or guitar string) and **cannot travel through empty space (vacuum)**!",
      ),
    ],
    noteNe: [
      p(
        "**घर्षण बल (Friction):** जुत्ताको तलुवामा खस्रो बनाइन्छ ताकि भुइँसँग घर्षण भई **नचिप्लियोस्**; तर मेसिनको पाङ्ग्रा नखियोस् भनी तेल/ग्रीज हालेर घर्षण **घटाइन्छ**!",
      ),
    ],
    noteEn: [
      p(
        "Notice how our **Moon** does not make its own light — it only **reflects Sunlight**, whereas the **Sun**, glowing **bulbs**, and **fireflies** are **luminous** sources!",
      ),
    ],
    exampleNe: [
      p("दाउरा चिर्ने **बन्चरो** र इनारबाट बाल्टी तान्ने **घिर्नी** कुन–कुन सरल यन्त्रका उदाहरण हुन् ?"),
      step(
        1,
        "बन्चरो दोहोरो धारिलो पाता भएकाले **फाली / खिल (Wedge)** हो भने घिर्नी पाङ्ग्रा र डोरी भएकाले **पुली (Pulley)** हो।",
      ),
    ],
    exampleEn: [
      p("Why does a glass window show no sharp black shadow while a wooden door casts a dark shadow?"),
      step(
        1,
        "Clear glass is **transparent** (light passes through), whereas wood is **opaque** (blocks light completely).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("गाउँ–घरमा **इनारबाट बाल्टीको पानी तान्न** प्रयोग गरिने घिर्नी (चक्का र डोरी) कुन सरल यन्त्र हो ?")],
      en: [
        p("Which simple machine uses a grooved wheel and rope to pull a water bucket easily from a well?"),
      ],
      options: [
        opt("a", "पेच (Screw)", "Screw"),
        opt("b", "पुली / घिर्नी (Pulley)", "Pulley"),
        opt("c", "खिल (Wedge)", "Wedge"),
        opt("d", "छड्के सतह (Inclined Plane)", "Inclined Plane"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "पेचमा घुमाउरो थ्रेड हुन्छ (जस्तै बोतलको बिर्को वा किला)।",
            en: "A screw has spiral threads, like a jar lid or bolt.",
          },
          c: {
            ne: "खिल (Wedge) काट्ने वा चिर्ने धारिलो औजार हो (जस्तै चक्कु, बन्चरो)।",
            en: "A wedge splits or cuts objects, like a knife or axe.",
          },
          d: {
            ne: "छड्के सतह स्थिर ढल्को बाटो वा भर्याङ हो।",
            en: "An inclined plane is a stationary sloped ramp.",
          },
        }),
      },
    },
  },
  {
    parentCode: "pri-english-core",
    code: "pri-eng-t5-prepositions-conjunctions-punctuation-paragraph",
    titleNe: "Prepositions (in/on/at), Conjunctions र सफा अनुच्छेद लेखन (कक्षा ३–५)",
    titleEn: "Everyday Prepositions (in, on, at), Conjunctions, Punctuation & Short Paragraphs",
    prefix: "Primary English 5: Prepositions & Paragraphs",
    lessonNe: [
      p(
        "साना अङ्ग्रेजी वाक्यलाई राम्ररी जोड्न र स्थान–समय देखाउन **`in`, `on`, `at`, `under`** जस्ता **Prepositions** तथा **`and`, `but`, `because`** जस्ता **Conjunctions** धेरै काम लाग्छन्!",
      ),
      table(
        ["शब्द", "सरल नियम र प्रयोग", "सजिलो उदाहरण"],
        [
          [
            "**`in`**",
            "भित्र (कोठा, बाकस) / महिना र वर्ष",
            "*The book is **in** the bag.* / *born **in** May*",
          ],
          ["**`on`**", "माथि सतह छोएको / बार र मिति", "*The cup is **on** the table.* / ***on** Sunday*"],
          [
            "**`at`**",
            "ठ्याक्कै समय (घडी) / सानो स्थान",
            "*School starts **at** 9:00 AM.* / ***at** the bus stop*",
          ],
          [
            "**`and / but / because`**",
            "**`and`** जोड्छ; **`but`** उल्टो कुरा; **`because`** कारण बताउँछ",
            "*I stayed home **because** it rained.*",
          ],
        ],
        "Primary English Prepositions र Conjunctions चार्ट",
      ),
    ],
    lessonEn: [
      p(
        "**Three Easy Punctuation Rules:**\n1. Always start every sentence and every **proper noun** (*Nepal, Kathmandu, Gita, Monday, Dashain*) with a **CAPITAL letter**.\n2. End a telling sentence with a **full stop (.)**, an asking question (*Where do you live?*) with a **question mark (?)**, and an excited sentence (*Hurray! We won!*) with an **exclamation mark (!)**.\n3. Use **commas (,)** when listing 3 or more items: *I bought apples, bananas, and oranges.*",
      ),
    ],
    noteNe: [
      p(
        "**समयको `IN–ON–AT` पिरामिड सम्झनुहोस्:** ठूलो समय (वर्ष/महिना) = **`in`**; बीचको (दिन/बार) = **`on`**; ठ्याक्कै घडीको समय (`10 AM`) = **`at`**!",
      ),
    ],
    noteEn: [
      p(
        "Never forget to capitalize the pronoun **`I`** even in the middle of a sentence: *My friend and **I** love reading books.*",
      ),
    ],
    exampleNe: [
      p(
        "सही शब्द भरेर वाक्य पूरा गर्नुहोस्: *The cat is sleeping ______ (on / in / under) the chair.* (बिरालो कुर्सीमुनि सुतिरहेको छ)",
      ),
      step(1, "'मुनि' अर्थ आउने प्रीपोजिसन **`under`** भएकाले उत्तर: *The cat is sleeping **under** the chair.*"),
    ],
    exampleEn: [
      p("Join with `and`, `but`, or `because`: *Rina ran fast ______ she missed the school bus.*"),
      step(1, "Opposite result! So use **`but`**: *Rina ran fast **but** she missed the school bus.*"),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p("खाली ठाउँमा सही Preposition छान्नुहोस्: *'Our school assembly begins ______ 9:30 AM ______ Sunday.'*"),
      ],
      en: [
        p(
          "Pick the correct pair of prepositions: *'Our school assembly begins ______ 9:30 AM ______ Sunday.'*",
        ),
      ],
      options: [
        opt("a", "in ... at", "in ... at"),
        opt("b", "at ... on", "at ... on"),
        opt("c", "on ... in", "on ... in"),
        opt("d", "under ... to", "under ... to"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "घडीको ठ्याक्कै समयअघि `at` र बार (Sunday) अघि `on` लाग्छ।",
            en: "Exact clock times take `at`, while days of the week take `on`.",
          },
          c: {
            ne: "`Sunday` अघि `on` सही हो तर घडीको समय `9:30 AM` अघि `at` चाहिन्छ।",
            en: "`on` goes before days, not clock times.",
          },
          d: {
            ne: "`under` ले मुनि र `to` ले दिशा जनाउँछ, समय होइन।",
            en: "`under` expresses location, not time.",
          },
        }),
      },
    },
  },
  {
    parentCode: "pri-nepali-social-core",
    code: "pri-nep-t5-nepali-vachan-linga-kriya-nibandha",
    titleNe: "नेपाली आधारभूत व्याकरण: वचन, लिङ्ग, काल र 'मेरो विद्यालय' निबन्ध (कक्षा ३–५)",
    titleEn: "Primary Nepali Grammar: Number (Vachan), Gender (Linga), Tenses & Short Essay",
    prefix: "Primary Nepali 5: Vachan, Linga & Short Essay",
    lessonNe: [
      p(
        "सुन्दर र शुद्ध नेपाली वाक्य लेख्न तीन कुरा मिलेको हुनुपर्छ — **वचन (एक/बहु)**, **लिङ्ग (पुल्लिङ्ग/स्त्रीलिङ्ग)** र **काल (भूत/वर्तमान/भविष्यत्)**!",
      ),
      table(
        ["व्याकरण भाग", "पहिचान र परिवर्तन नियम", "उदाहरण"],
        [
          [
            "**वचन (एकवचन ↔ बहुवचन)**",
            "एक मात्र = एकवचन; १ भन्दा बढी (`-हरू` वा क्रियाबाट) = बहुवचन",
            "*केटा → केटाहरू*; *किताब → किताबहरू*; *उनी → उनीहरू*",
          ],
          [
            "**लिङ्ग (पुल्लिङ्ग ↔ स्त्रीलिङ्ग)**",
            "पुरुष जनाउने = पुल्लिङ्ग; स्त्री जनाउने = स्त्रीलिङ्ग",
            "*बाबु → आमा*; *दाजु → दिदी*; *राजा → रानी*; *बाघ → बघिनी*",
          ],
          [
            "**तीन काल (Tense)**",
            "बितेको = **भूत** (*गयो*); अहिले = **वर्तमान** (*जान्छ*); आउने = **भविष्यत्** (*जानेछ*)",
            "*म विद्यालय गएँ / जान्छु / जानेछु ।*",
          ],
        ],
        "कक्षा ३–५ आधारभूत नेपाली व्याकरण सार",
      ),
    ],
    lessonEn: [
      p(
        "**Writing a Clean 6-Sentence Essay ('मेरो विद्यालय' / My School):**\n1. Start with your school's name and location.\n2. Describe classrooms, library, playground, and clean drinking water.\n3. Mention caring teachers and friends.\n4. Explain what you enjoy most (Science, Maths, Art, Sports).\n5. End with how proud you feel studying there!",
      ),
      callout(
        "note",
        "**Always keep Subject + Verb matching in Nepali!** If the subject is plural (*साथीहरू*), use plural verb (**खेलिरहेका छन्**, never singular *खेलिरहेको छ*). If addressing elders (*हजुरबा*), use **आउनुभयो**!",
      ),
    ],
    noteNe: [
      p(
        "**काल चिन्ने सजिलो उपाय:** वाक्यको अन्तिम शब्द हेर्नुहोस् — **`-यो / -एँ / -थ्यो`** भए **भूतकाल**; **`-छ / -छु / -दैछ`** भए **वर्तमानकाल**; र **`-नेछ / -नेछु / -नेछन्`** भए **भविष्यत्काल**!",
      ),
    ],
    noteEn: [
      p(
        "Remember special Nepali opposite genders: *गोरु (Ox) ↔ गाई (Cow)*, *भाले (Rooster) ↔ पोथी (Hen)*, and *लेखक ↔ लेखिका*!",
      ),
    ],
    exampleNe: [
      p("'भाइले आज मिठो गीत गायो।' यस वाक्यलाई **भविष्यत्काल** मा बदल्नुहोस्।"),
      step(1, "क्रिया *गायो* (भूत) लाई भविष्यत् बनाउँदा: **'भाइले भोलि मिठो गीत गाउनेछ।'**"),
    ],
    exampleEn: [
      p("Change into **स्त्रीलिङ्ग (Feminine)** sentence: *'मेरो बुबा घर आउनुभयो।'*"),
      step(1, "*'बुबा'* becomes *'आमा'* and *'मेरो'* matches: **'मेरी आमा घर आउनुभयो।'**"),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("'नेपालका किसानहरू खेतमा काम गर्दैछन्।' यो वाक्य कुन **काल (Tense)** र **वचन** मा छ ?")],
      en: [p("Identify the tense and number of the Nepali sentence: 'नेपालका किसानहरू खेतमा काम गर्दैछन्।'")],
      options: [
        opt("a", "भूतकाल, एकवचन", "Past tense, Singular"),
        opt("b", "वर्तमानकाल, बहुवचन", "Present tense, Plural"),
        opt("c", "भविष्यत्काल, एकवचन", "Future tense, Singular"),
        opt("d", "भूतकाल, बहुवचन", "Past tense, Plural"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'गर्दैछन्' ले अहिले चलिरहेको काम र बहुवचन देखाउँछ, बितेको होइन।",
            en: "'गर्दैछन्' expresses ongoing present action and plural number.",
          },
          c: {
            ne: "भविष्यत्कालमा 'गर्नेछन्' हुन्थ्यो र 'किसानहरू' बहुवचन हो।",
            en: "Future tense would use 'गर्नेछन्' and 'किसानहरू' is plural.",
          },
          d: {
            ne: "भूतकालमा 'गरेका थिए' वा 'गरे' हुन्छ, 'गर्दैछन्' वर्तमान हो।",
            en: "'गर्दैछन्' is present progressive, not past tense.",
          },
        }),
      },
    },
  },
];

export async function seedNeb11Wave12Topics(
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
    NEB11_WAVE12_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedNeb12Wave12Topics(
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
    NEB12_WAVE12_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedPrimaryWave12Topics(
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
    PRIMARY_WAVE12_TOPICS,
    stats,
    existingTitles,
  );
}

import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  type DigitalTopicSpec,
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
 * Wave 19 (Part A) — 3 NEB Class 11 Language topics (English Functional/Grammar + Nepali Board Writing).
 */
export const NEB11_WAVE19_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c11-eng-lang-lit",
    code: "c11-eng-t6-formal-email-curriculum-vitae-biography-writing",
    titleNe: "NEB कक्षा ११ अंग्रेजी लेखन: Formal Email, CV / Resume र Biography (जीवनी लेखन)",
    titleEn: "NEB Class 11 Writing: Formal Email, CV / Cover Letter & Biography Sketch",
    prefix: "NEB 11 English 6: Email, CV & Biography",
    lessonNe: [
      p(
        "NEB कक्षा ११ अंग्रेजीको **Guided & Free Writing** खण्डमा कार्यालय/विश्वविद्यालयका लागि लेखिने **Formal Email**, रोजगार आवेदनको **Cover Letter + CV (Curriculum Vitae)** र दिइएका बुँदाबाट तयार पारिने **Biography (जीवनी)** अत्यन्त उच्च अङ्कदायी प्रश्न हुन्!",
      ),
      table(
        ["लेखन प्रकार", "अनिवार्य खण्डहरू (Checklist)", "शैली र परीक्षा सल्लाह"],
        [
          [
            "**1. Formal Email**",
            "`To` / `Subject` (स्पष्ट ५–८ शब्द) -> Salutation -> Purpose -> Details -> Action/Closing",
            "संक्षिप्त, शिष्ट, प्रत्यक्ष; *'Dear Mr./Ms. + Surname'* वा *'Dear Hiring Manager'*",
          ],
          [
            "**2. Job Application + CV**",
            "Cover Letter (पद र विज्ञापन सन्दर्भ) + CV (Personal Info, Summary, **Education reverse-chronological**, Skills, Referees)",
            "कहिल्यै अनावश्यक गफ नलेख्नुहोस्; उपलब्धिहरू सक्रिय क्रिया (*Led, Designed*) ले लेख्नुहोस्",
          ],
          [
            "**3. Biographical Sketch**",
            "जन्म/परिवार -> शिक्षा -> मुख्य योगदान/कृति -> पुरस्कार र समाजमा प्रभाव",
            "**Third Person + Past Tense** (यदि जीवित व्यक्ति भए हालको स्थिति Present Tense मा)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "In NEB Class 11 English, workplace and biographical writing tasks test clarity of layout and accuracy of tone: **Formal Emails**, **Job Applications with CVs**, and **Biographical Sketches** expanded from fact prompts.",
      ),
      table(
        ["Task Format", "Required Sections", "Tone & Grammar Rules"],
        [
          [
            "**Formal Email**",
            "Clear `Subject:` line, formal salutation, 3-part body (reason, key facts, polite next step), sign-off",
            "Avoid slang/SMS abbreviations (`pls`, `u`); end `Yours sincerely` (if named) or `Yours faithfully` (unnamed)",
          ],
          [
            "**CV & Cover Letter**",
            "Cover Letter linking your qualifications to the ad + 1–2 page CV (Contact, Objective, Education, Experience, Skills, References)",
            "List degrees **latest-first (reverse chronological)**; keep CV strictly scannable with bullet fragments",
          ],
          [
            "**Biography Writing**",
            "Full name & birth details -> upbringing/education -> career breakthroughs & works -> awards & lasting legacy",
            "Objective third-person prose; **Simple Past** for deceased icons, switching to **Present** for living impact",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**'Yours sincerely' कि 'Yours faithfully'? — NEB परीक्षाको अनिवार्य नियम!**\nयदि पत्रको सुरुमा व्यक्तिको नाम छ (`Dear Ms. Thapa`) भने अन्त्यमा **'Yours sincerely'** लेख्नुहोस्; यदि नाम थाहा नभई `Dear Sir/Madam` लेखिएको छ भने **'Yours faithfully'** लेख्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Never Invent Fake Personal Data on Exam CVs:**\nUse neutral exam placeholders like `Aarav Adhikari`, `abc@example.com`, and `ABC College, Lalitpur`, and always match the exact **job title** and **newspaper/portal source** mentioned in the question prompt.",
      ),
    ],
    exampleNe: [
      p(
        "**नमुना:** *'Laxmi Prasad Devkota: born 1909 AD Kathmandu, MA BL, Mahakavi, Muna Madan, died 1959'* बुँदाबाट सटीक Biography अनुच्छेद बनाउनुहोस्।",
      ),
      step(
        1,
        "**पहिलो वाक्य (पहिचान + जन्म):** *Laxmi Prasad Devkota, revered as Nepal's Mahakavi (Great Poet), was born in Dhobidhara, Kathmandu in 1909 AD (1966 BS).*",
      ),
      step(
        2,
        "**शिक्षा र कृति (Past Tense):** *Known for his extraordinary speed and command of both Nepali and English literature, he authored timeless classics such as Muna Madan, Shakuntala, and Sulochana.*",
      ),
      step(
        3,
        "**निधन र विरासत:** *Although he passed away in 1959 AD, his humanist ideals and lyrical power continue to inspire generations of Nepali readers.*",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Expand prompt notes for a formal email requesting a character certificate from your campus chief.",
      ),
      step(
        1,
        "**Subject line:** `Subject: Request for Character Certificate — Aarav Karki (Grade 11, Roll 14)`.",
      ),
      step(
        2,
        "**Salutation & opening:** `Dear Sir/Madam,` followed by a direct request explaining your admission deadline.",
      ),
      step(
        3,
        "**Sign-off:** `I would be grateful if the certificate could be issued by Thursday.` -> `Yours faithfully, Aarav Karki`.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "तपाईँले कुनै कम्पनीको मानव संसाधन प्रमुखको **नाम थाहा नभएको** अवस्थामा `Dear Sir/Madam,` लेखेर Formal Cover Letter सुरु गर्नुभयो भने अन्त्यमा कुन बिदाइ वाक्य (Complimentary Close) व्याकरणिक रूपले शुद्ध हुन्छ?",
        ),
      ],
      en: [
        p(
          "When opening a formal application letter or email with **`Dear Sir/Madam,`** (recipient's name unknown), which complimentary close is standard?",
        ),
      ],
      options: [
        opt("A", "Yours faithfully,", "Yours faithfully,"),
        opt("B", "Yours sincerely,", "Yours sincerely,"),
        opt("C", "Your obedient lovely friend,", "Your obedient lovely friend,"),
        opt("D", "See you soon buddy,", "See you soon buddy,"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "`Yours sincerely` तब मात्र राखिन्छ जब सुरुमा नाम राखिएको हुन्छ (`Dear Ms. Rai`)।",
            en: "`Yours sincerely` pairs with a named recipient (`Dear Ms. Rai`), whereas unnamed openings pair with `Yours faithfully`.",
          },
          C: {
            ne: "औपचारिक रोजगार/कार्यालय पत्रमा व्यक्तिगत वा अतिरञ्जित शब्द राखिँदैन।",
            en: "Overly informal or archaic phrases are inappropriate in modern formal letters.",
          },
          D: {
            ne: "यो अनौपचारिक (Casual) भाषा हो, कार्यालय पत्राचारमा अमान्य हुन्छ।",
            en: "Casual conversational closings lose format marks in formal writing.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-eng-lang-lit",
    code: "c11-eng-t7-syntax-clauses-articles-prepositions-neb11",
    titleNe: "NEB कक्षा ११ अंग्रेजी व्याकरण: Adverbial Clauses, Articles र Fixed Prepositions",
    titleEn: "NEB Class 11 Grammar: Adverbial Clauses (Despite/Although), Articles & Prepositions",
    prefix: "NEB 11 English 7: Clauses, Articles & Prepositions",
    lessonNe: [
      p(
        "NEB कक्षा ११ अंग्रेजी व्याकरणमा **Concessive Clauses (`Although / Even though / Despite / In spite of`)**, **Relative Clauses (`who / whom / whose / which`)**, र परीक्षामा बारम्बार दोहोरिने **Articles (`a/an/the/zero`) र Fixed Prepositions** बाट प्रायः हरेक वर्ष ५–८ अङ्कका प्रश्न आउँछन्!",
      ),
      table(
        ["संरचनात्मक जोडी", "पछिल्तिर के आउँछ?", "सही उदाहरण र सर्टकट"],
        [
          [
            "**Although / Though / Even though**",
            "**Subject + Verb** (पूरा उपवाक्य)",
            "*Although **it rained heavily**, we attended class.* (`Although` पछि `but` कहिल्यै नराख्नुहोस्!)",
          ],
          [
            "**Despite / In spite of**",
            "**Noun / Pronoun / V-ing (Gerund)** मात्र",
            "*Despite **the heavy rain**, we attended class.* (`Despite of` **कहिल्यै नलेख्नुहोस्**!)",
          ],
          [
            "**Because** vs **Because of**",
            "`Because` + **Clause**; `Because of` + **Noun/V-ing**",
            "*Because **she was ill**...* vs *Because of **her illness**...*",
          ],
          [
            "**Articles (`a` vs `an` vs `the`)**",
            "लेखाइ होइन **उच्चारण ध्वनि (Sound)** हेर्ने",
            "**an** honest man (`अ` ध्वनि); **a** university (`य` ध्वनि); **the** Himalayan Times",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Grade 11 NEB grammar heavily tests clause synthesis and accuracy: contrasting **clauses vs phrases** (`Although` + clause vs `Despite` + noun/gerund), **sound-based Articles (`a/an`)**, and **high-frequency verb/adjective + Preposition pairs**.",
      ),
      table(
        ["High-Yield Grammar Rule", "Structure Check", "Accurate Example"],
        [
          [
            "`Although` vs `Despite`",
            "`Although + S + V` vs `Despite + Noun/V-ing` (no `of` after `despite`!)",
            "*In spite of **having** a fever, she finished the exam.*",
          ],
          [
            "`Despite` vs `Despite the fact that`",
            "Add `the fact that` if a full verb clause follows",
            "*Despite the fact that he worked hard, funding stalled.*",
          ],
          [
            "`a / an / the` Sound Rule",
            "`an` before vowel **sounds** (`an hour`, `an MBA`); `a` before consonant sounds (`a European`, `a one-rupee coin`)",
            "*He earned **an** MSc degree after **a** one-year research fellowship.*",
          ],
          [
            "Tricky Prepositions",
            "`agree with` (person), `agree to` (proposal), `prefer X to Y`, `congratulate on`, `married to`",
            "*I prefer **tea to coffee**; she was married **to** an architect.*",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**नेपाली विद्यार्थीले गर्ने ३ महँगा गल्ती (आजै छोड्नुहोस्!):**\n१) *Despite of* गलत — सही **Despite** वा **In spite of** मात्र! २) *Although he tried hard, **but** he failed* गलत — `Although` सँग `but` नराखी कमा (`,`) मात्र राख्नुहोस्! ३) *He married **with** Sita* गलत — Active मा `married Sita` वा Passive मा `married **to** Sita`!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Quick `Unless` vs `If ... not` & `Hardly/No sooner` Pairs:**\nKeep paired correlatives locked: **`No sooner ... than`**, **`Hardly / Scarcely ... when`**, and remember **`prefer A to B`** (NEVER *prefer A than B*!).",
      ),
    ],
    exampleNe: [
      p(
        "**अभ्यास:** *'Though she had a severe headache, she completed the science project.'* लाई `Despite` प्रयोग गरी रूपान्तरण गर्नुहोस्।",
      ),
      step(
        1,
        "Conjunction `Though` हटाई `Despite` राख्नुहोस् र पछिल्लो `she had` उपवाक्यलाई **Noun Phrase / Gerund (`having`)** मा बदल्नुहोस्।",
      ),
      step(
        2,
        "**शुद्ध रूप:** *'Despite **having a severe headache** (वा **her severe headache**), she completed the science project.'*",
      ),
      step(
        3,
        "Article अभ्यास: *'He is ______ MBBS doctor working in ______ remote village.'* -> `MBBS` को उच्चारण `'एम...'` स्वर ध्वनि भएकाले **`an`** र `'remote'` व्यञ्जन भएकाले **`a`**!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Rewrite *'Although traffic was terrible, the ambulance reached on time'* using `In spite of`.",
      ),
      step(
        1,
        "Convert the finite clause *'traffic was terrible'* into a noun phrase (`the terrible traffic`).",
      ),
      step(2, "**Correct sentence:** *'In spite of the terrible traffic, the ambulance reached on time.'*"),
      step(
        3,
        "Article check: **an** honorable judge (`o` sound), **a** union leader (`yu` sound), **a** one-eyed deer (`wa` sound).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("तलकामध्ये Article, Preposition र Conjunction सबै दृष्टिले पूर्णतः **शुद्ध वाक्य** कुन हो?")],
      en: [
        p(
          "Which sentence is **100% grammatically correct** in its use of articles, prepositions, and clause connectors?",
        ),
      ],
      options: [
        opt(
          "A",
          "Despite being an MBBS graduate from a university abroad, she prefers rural service to city practice.",
          "Despite being an MBBS graduate from a university abroad, she prefers rural service to city practice.",
        ),
        opt(
          "B",
          "Despite of being a MBBS graduate from an university abroad, she prefers rural service than city practice.",
          "Despite of being a MBBS graduate from an university abroad, she prefers rural service than city practice.",
        ),
        opt(
          "C",
          "Although she is an MBBS graduate, but she prefers rural service than city practice.",
          "Although she is an MBBS graduate, but she prefers rural service than city practice.",
        ),
        opt(
          "D",
          "In spite she is a MBBS graduate, she married with an honest doctor.",
          "In spite she is a MBBS graduate, she married with an honest doctor.",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "`Despite of` हुँदैन, `a MBBS` र `an university` अशुद्ध छन्, अनि `prefer ... than` गलत हो।",
            en: "Contains 4 errors: *Despite of*, *a MBBS* (`an`), *an university* (`a`), and *prefers ... than* (`to`).",
          },
          C: {
            ne: "`Although` पछि `but` आउँदैन र `prefers ... to` हुनुपर्छ (`than` होइन)।",
            en: "Do not pair `although` with `but`, and use `prefer X to Y`.",
          },
          D: {
            ne: "`In spite` पछि `of + Noun/V-ing` चाहिन्छ, `a MBBS` गलत छ, र `married with` अशुद्ध छ।",
            en: "`In spite` requires `of` before a noun/gerund, `MBBS` takes `an`, and `married` does not take `with`.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-nep-sahitya",
    code: "c11-nep-t7-patra-baktabya-tippani-sahitya-samiksha-neb11",
    titleNe: "NEB कक्षा ११ नेपाली लेखन: वक्तव्य, टिप्पणी, संवाद र साहित्य समीक्षा ढाँचा",
    titleEn: "NEB Class 11 Nepali Writing: Speech (Baktabya), Office Note (Tippani) & Literary Review",
    prefix: "NEB 11 Nepali 7: Speech, Tippani & Review",
    lessonNe: [
      p(
        "NEB कक्षा ११ नेपालीको रचनात्मक लेखन खण्डमा **समारोह वक्तव्य (Baktabya)**, सरकारी/संस्थागत **टिप्पणी (Tippani)**, **संवाद/वार्तालाप**, र कथा/कविता/निबन्धको **साहित्यिक समीक्षा** बाट नियमित लामा प्रश्न आउँछन् — जसमा **सही सम्बोधन, तार्किक क्रम र शुद्ध हिज्जे** बाट पूरा अङ्क पाइन्छ।",
      ),
      table(
        ["रचनाको विधा", "सुरुवात र ढाँचा सूत्र", "महत्त्वपूर्ण परीक्षा टिप्स"],
        [
          [
            "**१. वक्तव्य / भाषण**",
            "शीर्षक -> आसनग्रहण र क्रमशः **सम्बोधन** (*अध्यक्षज्यू, प्रमुख अतिथिज्यू...*) -> विषय प्रवेश -> तर्क र उदाहरण -> **धन्यवाद/जय नेपाल/नमस्कार**",
            "श्रोतासँग प्रत्यक्ष संवाद जस्तै सजीव शैली; तथ्याङ्क वा सूक्ति राख्नुहोस्",
          ],
          [
            "**२. टिप्पणी (Tippani)**",
            "संस्था/कार्यालयको नाम -> मिति -> **विषय: ...** -> *'श्रीमान् प्रमुखज्यू, ...'* -> हालको अवस्था र कारण -> निर्णयका लागि सिफारिस -> पेश गर्ने/स्वीकृत गर्ने हस्ताक्षर",
            "प्रथम पुरुष वा कार्यालय औपचारिक भाषा; अति संक्षिप्त र स्पष्ट प्रस्ताव",
          ],
          [
            "**३. कृति / पाठ समीक्षा**",
            "स्रष्टा र कृति परिचय -> **कथानक/विषयवस्तु -> पात्र/भाव -> भाषाशैली -> सन्देश र मूल्याङ्कन**",
            "केवल कथाको सारांश नलेखेर कला, भाषा र सामाजिक सान्दर्भिकताको गुण–दोष विश्लेषण गर्ने",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "NEB Grade 11 Nepali functional and critical writing rewards exact structural formatting: **Public Speeches (`वक्तव्य`)**, **Official Decision Memos (`टिप्पणी`)**, and **Literary Reviews (`समीक्षा`)** evaluating theme, characterization, and style rather than merely retelling the plot.",
      ),
      table(
        ["Nepali Composition Form", "Expected Format Progression", "Common Pitfall to Avoid"],
        [
          [
            "**वक्तव्य (Speech)**",
            "Event title -> Hierarchical address (`आदरणीय अध्यक्षज्यू...`) -> Topic hook -> Evidence & appeal -> Polite closing",
            "Skipping proper audience salutations or ending without a clear conclusion",
          ],
          [
            "**टिप्पणी (Office Note)**",
            "Office letterhead -> `विषय` -> Background problem -> Actionable proposal (`निकासाका लागि पेश गर्दछु`) -> Submitted / Approved signatures",
            "Writing casual story prose instead of concise administrative wording",
          ],
          [
            "**साहित्य समीक्षा (Review)**",
            "Author/genre facts -> Theme & plot essence -> Language/symbolism -> Balanced critique (strengths + relevance)",
            "Merely summarizing events without evaluating literary craft and message",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**वक्तव्यमा सम्बोधन क्रम (Protocol Order) नबिगारौँ:**\nसधैँ **कार्यक्रमका सभाध्यक्ष -> प्रमुख अतिथि -> विशेष अतिथि / शिक्षक / गुरुजन -> आदरणीय दाजुभाइ तथा दिदीबहिनी / प्यारा साथीहरू** को क्रममा सम्बोधन गरेपछि मात्र भाषणको मूल विषयमा प्रवेश गर्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "note",
        "**Evaluating Literature (`समीक्षा`) vs Telling the Story (`सारांश`):**\nEven a brief 2-sentence reflection on **diction (शब्दचयन), imagery/figures of speech (अलंकार/प्रतीक), and societal message** elevates a NEB review from average (`4/8`) to top-tier (`7–8/8`).",
      ),
    ],
    exampleNe: [
      p("**नमुना:** विद्यालयमा 'डिजिटल शिक्षा र विद्यार्थी दायित्व' विषयक वक्तव्यको प्रभावकारी सुरुवात र अन्त्य लेख्नुहोस्।"),
      step(
        1,
        "**सम्बोधन:** *आजको यस गरिमामय समारोहका सभाध्यक्ष महोदय, प्रमुख अतिथिज्यू, आदरणीय गुरुवर्ग तथा मेरा प्यारा सहपाठी साथीहरू, हार्दिक नमस्कार।*",
      ),
      step(
        2,
        "**विषय प्रवेश (Hook):** *हामी यस्तो युगमा बाँचिरहेका छौँ जहाँ एउटा स्मार्टफोन पुस्तकालय पनि बन्न सक्छ र समय चोर्ने जाल पनि — डिजिटल शिक्षाको उपयोग यही विवेकमा निर्भर गर्छ!*",
      ),
      step(3, "**अन्त्य:** *अतः प्रविधिलाई ज्ञान र सिर्जनशीलताको साधन बनाऔँ भन्दै म मेरो वक्तव्य यहीँ टुङ्ग्याउँछु। धन्यवाद!*"),
    ],
    exampleEn: [
      p("**Model Outline (`टिप्पणी` for School Computer Lab):** Draft the proposal paragraph cleanly."),
      step(
        1,
        "Header: `श्री आदर्श माध्यमिक विद्यालय, कास्की` | `मिति: २०८३।०८।१८` | `विषय: कम्प्युटर प्रयोगशाला मर्मत तथा इन्टरनेट जडान सम्बन्धमा।`",
      ),
      step(
        2,
        "Proposal sentence: *'श्रीमान् प्रधानाध्यापकज्यू, कक्षा ११/१२ का विद्यार्थीको प्रयोगात्मक अभ्यासका लागि बिग्रिएका ६ थान कम्प्युटर मर्मत र फाइबर इन्टरनेट जडान गर्न अनुमानित रु. १८,००० निकासा स्वीकृतिका लागि यो टिप्पणी पेश गर्दछु।'*",
      ),
      step(
        3,
        "Bottom block: Left side `पेश गर्ने (कम्प्युटर संयोजक)` and Right side `निर्णय / स्वीकृत गर्ने (प्रधानाध्यापक)`.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p("कुनै विद्यालय वा सरकारी कार्यालयमा **टिप्पणी (Tippani)** लेख्दा अनिवार्य रूपमा कुन प्रक्रिया र अङ्ग समेटिनुपर्छ?"),
      ],
      en: [
        p(
          "When drafting an official Nepali **Tippani (office decision memo)**, which combination of elements is essential?",
        ),
      ],
      options: [
        opt(
          "A",
          "शीर्षक/विषय, पृष्ठभूमि कारण, निर्णयार्थ स्पष्ट प्रस्ताव र 'पेश गर्ने / स्वीकृत गर्ने' हस्ताक्षर खण्ड",
          "Subject line, factual background, specific decision proposal, and 'Submitted by / Approved by' signature blocks",
        ),
        opt(
          "B",
          "सुरुमा 'प्रमुख अतिथिज्यू' सम्बोधन र अन्त्यमा कथाको नैतिक शिक्षा",
          "Audience speech salutation at top and moral of a story at bottom",
        ),
        opt(
          "C",
          "कविताको छन्द र अलङ्कारको विस्तृत छानबिन मात्र",
          "Detailed meter and figure-of-speech literary criticism only",
        ),
        opt(
          "D",
          "बिना मिति र बिना विषय केवल अनौपचारिक पारिवारिक समाचार",
          "Undated informal family greeting without subject",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "'प्रमुख अतिथिज्यू' सम्बोधन वक्तव्य (Speech) को अङ्ग हो, कार्यालय टिप्पणीको होइन।",
            en: "Addressing chief guests belongs to a public speech, not an official Tippani.",
          },
          C: {
            ne: "छन्द–अलङ्कार विश्लेषण साहित्यिक समीक्षा (Samiksha) मा हुन्छ।",
            en: "Analyzing Chhanda and Alankar belongs to literary criticism.",
          },
          D: {
            ne: "कार्यालय टिप्पणीमा मिति, विषय र औपचारिक पदीय सम्बोधन अनिवार्य हुन्छ।",
            en: "Every official Tippani requires a date, subject heading, and formal administrative request.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 19 (Part B) — 3 NEB Class 12 topics (English Lit Devices, Nepali Idioms/Vocab, Computer SQL Joins/3NF/PHP CRUD).
 */
export const NEB12_WAVE19_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c12-eng-board",
    code: "c12-eng-t7-literature-themes-symbolism-character-neb12",
    titleNe: "NEB कक्षा १२ अंग्रेजी साहित्य: Theme, Symbolism, Satire र Character Sketch लेखन रणनीति",
    titleEn: "NEB Class 12 Literature Strategy: Theme, Symbolism, Irony, Satire & Character Analysis",
    prefix: "NEB 12 English 7: Themes, Symbolism & Character",
    lessonNe: [
      p(
        "NEB कक्षा १२ अंग्रेजी बोर्डको **Literature Section (35 Marks)** मा कविता, छोटो कथा, निबन्ध र नाटकबाट आउने **Short (2 marks)** र **Long Reference-to-Context / Critical Analysis (5–8 marks)** प्रश्नमा केवल कथा दोहोर्‍याएर हुँदैन — पाठको **Central Theme, Symbolism, Tone (Irony/Satire), र Character Motivation** स्पष्ट लेख्नुपर्छ!",
      ),
      table(
        ["साहित्यिक विश्लेषण आयाम", "प्रश्नमा कसरी चिनिन्छ?", "उत्तर लेख्दा प्रयोग गर्ने उच्च-स्तरीय शब्द"],
        [
          [
            "**1. Central Theme**",
            "'What is the central idea/message?'",
            "*Explores human resilience, class hypocrisy, illusion vs reality, ecological harmony...*",
          ],
          [
            "**2. Symbolism (प्रतीक)**",
            "'What does the river / mirror / wall symbolize?'",
            "*Represents, embodies, mirrors, serves as a metaphor for liberation/division...*",
          ],
          [
            "**3. Irony & Satire**",
            "'Why is the ending ironic / satirical?'",
            "*Exposes social pretensions through biting humor, subtle contrast between expectation and outcome...*",
          ],
          [
            "**4. Character Analysis**",
            "'Sketch the character of...' or 'Compare A and B'",
            "**Claim -> Textual Evidence -> Trait Insight** (उदाहरणसहित ३ गुण + १ कमजोरी)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "High scores on the **NEB Class 12 Literature section** depend on moving beyond plot summary to analytical literary commentary: proving **Themes**, decoding **Symbols**, distinguishing **Satire vs Irony**, and building evidence-backed **Character Sketches**.",
      ),
      table(
        ["Exam Question Type", "Scoring Structure (PEE Method)", "Vocabulary That Earns Top Marks"],
        [
          [
            "**Character Sketch**",
            "**P**oint (3–4 adjectives) + **E**vidence (what they do/say) + **E**valuation (growth or flaw)",
            "*Pragmatic, altruistic, ambivalent, principled, cynical, resilient*",
          ],
          [
            "**Symbolism / Metaphor**",
            "Literal object -> Abstract psychological/social meaning -> Author's purpose",
            "*Signifies, underscores, foreshadows, juxtaposes*",
          ],
          [
            "**Satire / Humor**",
            "Target vice/folly + Exaggeration or irony used + Corrective social moral",
            "*Lampoons, critiques, unmasks hypocrisy, poignant contrast*",
          ],
          [
            "**Compare & Contrast**",
            "Use alternating thematic paragraphs (never two disconnected summaries)",
            "*Whereas, conversely, in stark contrast, parallels*",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**५–८ अङ्कको Literature उत्तरमा ४-वाक्य PEE (Point-Evidence-Explain) विधि:**\n१) सिधै प्रश्नको उत्तर (**Thesis**) दिनुहोस्; २) पाठको घटना वा पात्रको बोली (**Evidence**) उल्लेख गर्नुहोस्; ३) लेखकले किन त्यसो देखाए (**Analysis**) लेख्नुहोस्; ४) आजको समाजसँग १ वाक्यको **Universal Relevance** जोड्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "**Avoid Tense Drift in Literature Essays:**\nEven if a story is narrated in the past tense, literary analysis standardly uses **Literary Present Tense** (*'The author depicts...', 'The protagonist realizes...'*), switching carefully only when referring to historical biography.",
      ),
    ],
    exampleNe: [
      p(
        "**नमुना:** *'Evaluate a character who chooses integrity over easy wealth'* — 4-sentence analytical model बनाउनुहोस्।",
      ),
      step(
        1,
        "**Point:** *The protagonist exemplifies moral integrity and quiet courage throughout the crisis.*",
      ),
      step(
        2,
        "**Evidence:** *Despite acute financial hardship, she declines the bribe and discloses the altered ledger to protect public trust.*",
      ),
      step(
        3,
        "**Explanation & Theme:** *Through her sacrifice, the author critiques rampant opportunism while affirming that dignity outweighs transient material gain.*",
      ),
    ],
    exampleEn: [
      p(
        "**Model:** Upgrade a weak summary line into an analytical literary comment using the **PEE** pattern.",
      ),
      step(1, "*Weak (Plot only):* He lived in a big house with locked gates and never talked to neighbors."),
      step(
        2,
        "*Strong (Analytical):* **The locked iron gate symbolizes emotional isolation** (`Point`); by refusing every neighbor's greeting (`Evidence`), the character exposes how unchecked pride breeds loneliness (`Explanation`).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "कुनै साहित्यिक पाठमा समाजका पाखण्ड, भ्रष्टाचार वा अन्धविश्वासलाई व्यङ्ग्य (Humor/Ridicule) को माध्यमबाट सुधार गर्ने उद्देश्यले प्रहार गरिन्छ भने त्यो कुन साहित्यिक प्रविधि हो?",
        ),
      ],
      en: [
        p(
          "Which literary technique uses humor, exaggeration, or irony specifically to **expose and critique human folly, corruption, or social hypocrisy**?",
        ),
      ],
      options: [
        opt("A", "Satire (व्यङ्ग्य)", "Satire"),
        opt("B", "Alliteration (अनुप्रास)", "Alliteration"),
        opt("C", "Onomatopoeia (ध्वन्यात्मक शब्द)", "Onomatopoeia"),
        opt("D", "Chronological Index (कालानुक्रम सूचकाङ्क)", "Chronological Index"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "Alliteration एउटै व्यञ्जन ध्वनिको पुनरावृत्ति मात्र हो (जस्तै *Peter Piper*)।",
            en: "Alliteration repeats initial consonant sounds, not social critique.",
          },
          C: {
            ne: "Onomatopoeia ले ध्वनिको नक्कल गर्छ (*buzz, hiss*)।",
            en: "Onomatopoeia imitates natural sounds rather than critiquing society.",
          },
          D: {
            ne: "यो साहित्यिक आलोचनाको प्रविधि होइन।",
            en: "A chronological index is a reference listing, not a literary device.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-nep-board",
    code: "c12-nep-t7-ukhan-tukka-paryayavachi-shabdasampada-neb12",
    titleNe: "NEB कक्षा १२ नेपाली शब्दभण्डार: उखान–टुक्का, पर्यायवाची, विपरीतार्थक र अनेकार्थी शब्द",
    titleEn: "NEB Class 12 Nepali Vocabulary: Ukhan-Tukka (Proverbs/Idioms), Synonyms & Homonyms",
    prefix: "NEB 12 Nepali 7: Ukhan, Tukka & Vocabulary",
    lessonNe: [
      p(
        "नेपाली भाषाको सौन्दर्य र भावगहनता **उखान (Proverbs)**, **टुक्का (Idioms)**, तथा **पर्यायवाची / विपरीतार्थक / अनेकार्थी / श्रुतिसमभिन्नार्थक** शब्दमा लुकेको हुन्छ। NEB कक्षा १२ र लोकसेवा नेपालीमा वाक्यमा सटीक उखान–टुक्का प्रयोग र अर्थ–भेद पहिचान बारम्बार सोधिन्छ!",
      ),
      table(
        ["अभिव्यक्ति / शब्द भेद", "उदाहरण र शुद्ध अर्थ", "प्रयोगको भिन्नता"],
        [
          [
            "**टुक्का (Idiom)** — अपूर्ण वाक्यांश",
            "**आकाश–पाताल जोड्नु** (अत्यधिक गफ हाँक्नु); **कानमा तेल हाल्नु** (बेवास्ता गर्नु)",
            "वाक्यभित्र कर्ता र काल अनुसार क्रिया बदलिन्छ (*ऊ कानमा तेल हालेर **बस्यो***)",
          ],
          [
            "**उखान (Proverb)** — पूर्ण लोकअनुभव",
            "**नाच्न नजान्ने आँगन टेढो** (आफ्नो कमजोरी अर्कामाथि थुपार्नु); **जता मल्कु उतै ढल्कु** (स्वार्थी)",
            "पूरा स्वतन्त्र वाक्यका रूपमा प्रयोग हुन्छ",
          ],
          [
            "**श्रुतिसमभिन्नार्थक**",
            "**दिन** (दिवस) vs **दीन** (गरिब); **कुल** (जम्मा/वंश) vs **कूल** (नदी किनार)",
            "सुन्दा उस्तै तर ह्रस्व–दीर्घ ले अर्थ पूरै बदलिन्छ!",
          ],
          [
            "**अनेकार्थी शब्द**",
            "**कर** = हात / राजस्व टैक्स / हात्तीको सुँड; **अर्थ** = धन / मतलब",
            "प्रसङ्ग अनुसार फरक–फरक अर्थ बुझिन्छ",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Precise Nepali writing in Grade 12 and competitive Loksewa papers requires distinguishing **Tukka (idiomatic verb phrases that inflect for tense)**, **Ukhan (fixed folk proverbs)**, and **minimal-pair homophones (`श्रुतिसमभिन्नार्थक`)** where vowel length changes meaning completely.",
      ),
      table(
        ["Word Category", "High-Yield Pairs & Idioms", "Core Meaning"],
        [
          [
            "**Tukka (Idioms)**",
            "`आँखाको नानी हुनु` / `दाँतबाट पसिना आउनु` / `नौ दो एघार हुनु`",
            "To be dearest / to work extremely hard / to flee suddenly",
          ],
          [
            "**Ukhan (Proverbs)**",
            "`अचानोको पिर खुकुरीले जान्दैन` / `हात्ती आयो हात्ती आयो फुस्सा`",
            "Only the sufferer truly feels pain / huge hype yielding nothing",
          ],
          [
            "**Hraswa–Dirgha Minimal Pairs**",
            "`चिर` (दीर्घकाल) vs `चीर` (कपडा); `शोक` (दुःख) vs `सोक/शौक` (रुचि)",
            "Long vs short vowel alters word identity completely",
          ],
          [
            "**Anekarthi (Polysemous)**",
            "`अङ्क` (सङ्ख्या / काख / नाटकको खण्ड); `पत्र` (पात / चिठी / पाना)",
            "Context determines exact meaning",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**टुक्का प्रयोग गर्दा हुने २ आम गल्ती:**\n१) टुक्काको *शाब्दिक अर्थ* अनुवाद गरी वाक्य नबनाउनुहोस् (जस्तै *'गोडा तान्नु'* ले प्रगतिमा बाधा पुर्‍याउनु बुझाउँछ, शारीरिक खुट्टा समात्नु होइन)! २) वाक्य बनाउँदा टुक्का प्रयोग भएको भाव स्पष्ट झल्किनुपर्छ।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Ukhan vs Tukka Recognition Trick:**\nAlmost every **Tukka** ends with an infinitive verb (`-नु`: *आँखा चिम्लनु, टाप कस्नु*), whereas an **Ukhan** is a full rhyming or balanced folk saying (`जसको शक्ति उसको भक्ति`).",
      ),
    ],
    exampleNe: [
      p("**अभ्यास:** *'कान चिरेका जोगी जस्तो नहोऊ'* र *'रात रहे अग्राख पलाउँछ'* को सही अर्थ तथा वाक्य प्रयोग गर्नुहोस्।"),
      step(
        1,
        "**रात रहे अग्राख पलाउँछ** (उखान): सही समयमा काम नगरे झन् कठिनाइ र बाधा बढ्छ -> *हामीले परियोजना आजै सुरु गर्नुपर्छ, नत्र रात रहे अग्राख पलाउँछ।*",
      ),
      step(2, "**दिन vs दीन** (श्रुतिसमभिन्नार्थक): *आज **दिन**भर **दीन**दुःखीको सेवामा समय बित्यो।*"),
    ],
    exampleEn: [
      p("**Problem:** Contrast `दिन` vs `दीन` and `कुल` vs `कूल` inside one natural Nepali sentence each."),
      step(1, "`दिन` (day) vs `दीन` (poor/humble): *दिनभरि परिश्रम गर्ने किसानले दीनदुःखीलाई पनि सहयोग गर्छ।*"),
      step(2, "`कुल` (total/clan) vs `कूल` (riverbank): *आज हाम्रो कुल जनसङ्ख्यामध्ये धेरै मानिस नदीको कूलमा बसेका छन्।*"),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("तलका शब्दजोडीमध्ये **'दिवस र गरिब'** अर्थ बुझाउने क्रमशः शुद्ध **श्रुतिसमभिन्नार्थक जोडी** कुन हो?")],
      en: [
        p(
          "Which Nepali **minimal-pair homophone couplet** accurately translates to **'day' and 'poor/needy'**, respectively?",
        ),
      ],
      options: [
        opt("A", "दिन (दिवस) — दीन (गरिब/दुःखी)", "दिन (day) — दीन (poor/needy)"),
        opt("B", "दीन (दिवस) — दिन (गरिब/दुःखी)", "दीन (day) — दिन (poor/needy)"),
        opt("C", "कुल (नदी किनार) — कूल (वंश/जम्मा)", "कुल (riverbank) — कूल (total/family)"),
        opt("D", "चिर (कपडा) — चीर (धेरै समय)", "चिर (cloth) — चीर (long time)"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "ह्रस्व इकार (`दिन`) ले समय/दिवस बुझाउँछ र दीर्घ ईकार (`दीन`) ले गरिब/असहाय बुझाउँछ।",
            en: "Short vowel `दिन` means day, while long vowel `दीन` means poor or humble.",
          },
          C: {
            ne: "`कुल` (ह्रस्व) = जम्मा वा वंश हो; `कूल` (दीर्घ) = नदीको किनार हो (उल्टो दिइएको छ)।",
            en: "These meanings are swapped: `कुल` = total/clan, `कूल` = riverbank.",
          },
          D: {
            ne: "`चिर` = दीर्घकाल (जस्तै चिरपरिचित) र `चीर` = कपडा/वस्त्र हो (उल्टो दिइएको छ)।",
            en: "Swapped: `चिर` = eternal/long time, `चीर` = cloth/garment.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-comp-dbms-net",
    code: "c12-comp-t8-php-mysql-crud-normalization-sql-joins",
    titleNe: "NEB कक्षा १२ कम्प्युटर: Database Normalization (1NF–3NF), SQL Joins र PHP-MySQL CRUD",
    titleEn: "NEB Class 12 Computer: 1NF–3NF Normalization, SQL JOINs & PHP-MySQL CRUD Security",
    prefix: "NEB 12 Computer 8: SQL Joins, 3NF & PHP CRUD",
    lessonNe: [
      p(
        "NEB कक्षा १२ कम्प्युटर विज्ञानको सबैभन्दा महत्त्वपूर्ण व्यावहारिक खण्ड **RDBMS & Web Technology II (PHP + MySQL)** हो! डेटा दोहोरिन नदिन **Normalization (1NF -> 2NF -> 3NF)**, दुई टेबल जोड्न **SQL INNER/LEFT JOIN**, र सुरक्षित **PHP Prepared Statements (PDO/mysqli)** जान्नु अनिवार्य छ।",
      ),
      table(
        ["Normal Form", "हटाउनु पर्ने समस्या", "सजिलो पहिचान नियम"],
        [
          [
            "**1NF (First)**",
            "Multi-valued वा दोहोरिएका Columns",
            "प्रत्येक सेलमा **एकल (Atomic) मान** मात्र हुनुपर्छ",
          ],
          [
            "**2NF (Second)**",
            "**Partial Dependency** (संयुक्त Key को एक भागमा मात्र निर्भरता)",
            "पहिले 1NF होस् र हर Non-key column पूरै Primary Key मा निर्भर होस्",
          ],
          [
            "**3NF (Third)**",
            "**Transitive Dependency** (Non-key -> अर्को Non-key मा निर्भरता)",
            "पहिले 2NF होस् र `Non-key -> Non-key` निर्भरता (जस्तै `Emp -> Dept -> Dept_Phone`) हटाइयोस्",
          ],
        ],
      ),
      m(
        '\\text{Safe PHP Query Pattern: } \\texttt{mysqli\\_prepare}(\\$conn,\\ \\texttt{"SELECT * FROM students WHERE id = ?"}) \\to \\text{Blocks SQL Injection}',
      ),
    ],
    lessonEn: [
      p(
        "In NEB Class 12 Computer Science, **Database Design (1NF, 2NF, 3NF)** eliminates insert/update/delete anomalies, **SQL `JOIN`s** combine normalized tables cleanly, and **PHP Prepared Statements** prevent **SQL Injection** when performing **CRUD (Create, Read, Update, Delete)** operations.",
      ),
      table(
        ["Concept / SQL Clause", "Exact Behavior", "Exam Code Snippet"],
        [
          [
            "**1NF -> 2NF -> 3NF**",
            "Atomic cells -> No partial key dependency -> No transitive non-key dependency",
            "Split `(StudentID, DeptName, DeptHead)` into `Students` + `Departments`",
          ],
          [
            "**`INNER JOIN` vs `LEFT JOIN`**",
            "Matching rows in both tables vs ALL left-table rows + NULL if unmatched on right",
            "`SELECT s.name, c.title FROM students s INNER JOIN courses c ON s.cid = c.id;`",
          ],
          [
            "**PHP `mysqli` CRUD**",
            'Use `?` placeholders + `bind_param()` instead of string concatenation `"$user"`',
            '`$stmt = $conn->prepare("INSERT INTO users(name) VALUES(?)");`',
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**SQL Injection बाट बच्ने नियम (PHP-MySQL):**\nकहिल्यै प्रयोगकर्ताको इनपुट सीधै Query मा नजोड्नुहोस् (`\"SELECT * FROM users WHERE email = '$email'\"` अत्यन्त असुरक्षित छ)! सधैँ **Prepared Statement (`?` placeholder + `bind_param`)** प्रयोग गर्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        '**1-Line Rhyme for All 3 Normal Forms (E. F. Codd):**\nNon-key attributes must depend on **"The Key (1NF), The Whole Key (2NF), and Nothing But The Key (3NF)"**!',
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** टेबल `Orders(OrderID, ProductID, Qty, ProductName, SupplierCity)` हाल **1NF** मा छ र Composite Primary Key `(OrderID, ProductID)` छ। यसलाई 2NF/3NF मा लैजानुहोस्।",
      ),
      step(
        1,
        "`ProductName` केवल `ProductID` मा निर्भर छ (`OrderID` मा होइन) -> यो **Partial Dependency** हो, त्यसैले **2NF उल्लंघन** भयो!",
      ),
      step(
        2,
        "**2NF सुधार:** `OrderItems(OrderID, ProductID, Qty)` र `Products(ProductID, ProductName, SupplierCity)` अलग गर्नुहोस्।",
      ),
      step(
        3,
        "**3NF सुधार:** यदि `SupplierCity` ले अन्य Non-key `SupplierID` बाट आउँछ भने `Suppliers(SupplierID, SupplierCity)` छुट्टै टेबल बनाउनुहोस्!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Write a safe SQL `INNER JOIN` returning every student's name alongside their enrolled class title, and explain why `(StudentID, CourseID, CourseFee)` violates 2NF.",
      ),
      step(
        1,
        "`CourseFee` depends **only** on `CourseID` (part of the composite key `(StudentID, CourseID)`) -> **Partial dependency violates 2NF**; move `CourseFee` to `Courses(CourseID, CourseFee)`.",
      ),
      step(
        2,
        "**Join Query:** `SELECT s.name, c.title FROM students s INNER JOIN enrollments e ON s.id = e.student_id INNER JOIN courses c ON e.course_id = c.id;`",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "कुनै डेटाबेस रिलेसन **2NF** मा त छ तर एक **Non-key column** अर्को **Non-key column** मा निर्भर (**Transitive Dependency**) छ भने त्यसलाई कुन Normal Form मा लैजान छुट्ट्याउनु पर्छ?",
        ),
      ],
      en: [
        p(
          "A database table already satisfies **2NF**, but a non-key attribute (`DeptCity`) depends on another non-key attribute (`DeptID`) rather than directly on the Primary Key. Removing this **transitive dependency** achieves which Normal Form?",
        ),
      ],
      options: [
        opt("A", "Third Normal Form (3NF)", "Third Normal Form (3NF)"),
        opt("B", "First Normal Form (1NF)", "First Normal Form (1NF)"),
        opt("C", "Unnormalized Form (UNF)", "Unnormalized Form (UNF)"),
        opt("D", "SQL Injection Defense Form", "SQL Injection Defense Form"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "1NF ले केवल प्रत्येक सेलमा एउटै (Atomic) मान राख्ने कुरा गर्छ।",
            en: "1NF addresses repeating groups and multi-valued cells, not transitive dependencies.",
          },
          C: {
            ne: "UNF भन्नाले असंरचित (unnormalized) अवस्था हो।",
            en: "UNF is raw unnormalized data.",
          },
          D: {
            ne: "SQL Injection सुरक्षा वेब क्वेरी कोडिङ (Prepared Statements) हो, Normalization को तह होइन।",
            en: "SQL injection prevention deals with query parameterization, not database normal forms.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 19 (Part C) — 4 Primary & Basic School topics (Grades 1–5 Math, Science, English & Social/Civic).
 */
export const PRIMARY_WAVE19_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "pri-math-core",
    code: "pri-math-t8-area-perimeter-volume-angles-basics",
    titleNe: "आधारभूत गणित ८: परिमिति (Perimeter), क्षेत्रफल (Area) र कोणका प्रकार (कक्षा ३–५)",
    titleEn: "Primary Math 8: Perimeter, Area & Types of Angles (Grades 3–5)",
    prefix: "Primary Math 8: Area, Perimeter & Angles",
    lessonNe: [
      p(
        "खेलमैदानको वरिपरि बार लगाउन कति तार चाहिन्छ जान्न **परिमिति (Perimeter = चारैतिरको बाहिरी जोड)** र मैदानभित्र कति घाँस रोप्ने भनी जान्न **क्षेत्रफल (Area = भित्री सतह)** गणना गरिन्छ!",
      ),
      m(
        "\\text{Rectangle Perimeter } P = 2(l + b), \\qquad \\text{Rectangle Area } A = l \\times b, \\qquad \\text{Square Area } = s \\times s",
      ),
      table(
        ["ज्यामितीय आकृति / कोण", "नियम र पहिचान", "दैनिक उदाहरण"],
        [
          [
            "**Perimeter (परिमिति)**",
            "सबै छेउको कुल लम्बाइ (एकाइ: $\\text{cm}, \\text{m}$)",
            "कापीको किनारामा फिता लगाउनु",
          ],
          [
            "**Area (क्षेत्रफल)**",
            "भित्री ठाउँ ढाकेको भाग (एकाइ: $\\text{cm}^2, \\text{m}^2$)",
            "कोठामा कार्पेट ओछ्याउनु",
          ],
          [
            "**Acute Angle (न्यून कोण)**",
            "$0^\\circ$ भन्दा ठूलो र $90^\\circ$ भन्दा सानो",
            "अलि खुला कैँची वा सानो केकको टुक्रा",
          ],
          ["**Right Angle (समकोण)**", "ठीक **$90^\\circ$** ($L$-आकार)", "किताबको कुना, भित्ता र भुइँको कुना"],
          [
            "**Obtuse Angle (अधिक कोण)**",
            "$90^\\circ$ भन्दा ठूलो र $180^\\circ$ भन्दा सानो",
            "अलि फराकिलो खुलेको किताब वा पङ्खा",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Perimeter** measures the total boundary distance around a shape (like fencing a garden), whereas **Area** counts how many unit squares cover the flat surface inside (like laying tiles on a classroom floor).",
      ),
      m(
        "\\text{Perimeter of Rectangle } = 2(l + b), \\qquad \\text{Area of Rectangle } = l \\times b, \\qquad \\text{Square Perimeter } = 4s",
      ),
      table(
        ["Angle Type", "Degree Range", "Everyday Visual"],
        [
          ["**Acute Angle**", "Between $0^\\circ$ and $90^\\circ$", "Slice of pizza or a sharp beak"],
          ["**Right Angle**", "Exactly **$90^\\circ$**", "Corner of a notebook or blackboard"],
          ["**Obtuse Angle**", "Between $90^\\circ$ and $180^\\circ$", "Reclining chair backrest"],
          ["**Straight Angle**", "Exactly **$180^\\circ$**", "Open flat ruler / straight horizon line"],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**एकाइ (Unit) मा गल्ती नगर्नुहोस्!**\nपरिमिति सधैँ सरल लम्बाइ (**$\\text{cm}$ वा $\\text{m}$**) मा हुन्छ भने क्षेत्रफल सधैँ वर्ग एकाइ (**$\\text{cm}^2$ वा $\\text{m}^2$**) मा लेखिन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Easy Memory Trick:**\n**P**erimeter = **P**ath all around the **rim** (add all outer sides); **A**rea = **All** the space **inside** (multiply length × breadth for rectangles!).",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** एउटा आयताकार बगैँचाको लम्बाइ **$12\\text{ m}$** र चौडाइ **$5\\text{ m}$** छ। यसको परिमिति र क्षेत्रफल निकाल्नुहोस्।",
      ),
      step(1, "**परिमिति ($P$)** $= 2(l + b) = 2(12 + 5) = 2 \\times 17 = \\mathbf{34\\text{ m}}$।"),
      step(2, "**क्षेत्रफल ($A$)** $= l \\times b = 12 \\times 5 = \\mathbf{60\\text{ m}^2}$।"),
    ],
    exampleEn: [
      p(
        "**Problem:** A rectangular classroom carpet is **$12\\text{ m}$** long and **$5\\text{ m}$** wide. Find its perimeter and area.",
      ),
      step(1, "**Perimeter** $= 2(12 + 5) = 2 \\times 17 = \\mathbf{34\\text{ m}}$."),
      step(2, "**Area** $= 12 \\times 5 = \\mathbf{60\\text{ m}^2}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एउटा आयताकार खेलमैदानको लम्बाइ **$14\\text{ m}$** र चौडाइ **$6\\text{ m}$** छ। यसको **क्षेत्रफल (Area)** कति वर्ग मिटर ($\\text{m}^2$) हुन्छ?",
        ),
      ],
      en: [
        p(
          "A rectangular garden is **$14\\text{ m}$** long and **$6\\text{ m}$** wide. What is its **Area** in square meters ($\\text{m}^2$)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 84,
        tolerance: 0,
        unit: "m^2",
        explanation: {
          ne: [
            p(
              "आयतको क्षेत्रफल $= \\text{लम्बाइ} \\times \\text{चौडाइ} = 14 \\times 6 = \\mathbf{84\\text{ m}^2}$।",
            ),
          ],
          en: [
            p(
              "Rectangle Area $= \\text{length} \\times \\text{width} = 14 \\times 6 = \\mathbf{84\\text{ m}^2}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "pri-science-core",
    code: "pri-sci-t8-simple-machines-magnets-electricity-safety",
    titleNe: "आधारभूत विज्ञान ८: सरल यन्त्र (Simple Machines), चुम्बक र विद्युत् सुरक्षा (कक्षा ३–५)",
    titleEn: "Primary Science 8: Simple Machines, Magnets & Everyday Electrical Safety (Grades 3–5)",
    prefix: "Primary Science 8: Simple Machines & Magnets",
    lessonNe: [
      p(
        "हाम्रो दैनिक काम छिटो, सजिलो र कम बलमा पूरा गर्न मद्दत गर्ने उपकरणहरूलाई **सरल यन्त्र (Simple Machines)** भनिन्छ — जस्तै कैँची, घिर्नी (Pulley), भिरालो सतह (Ramp) र पाङ्ग्रा–अक्ष (Wheel & Axle)!",
      ),
      table(
        ["सरल यन्त्र / अवधारणा", "के काम गर्छ?", "दैनिक जीवनका उदाहरण"],
        [
          [
            "**1. Lever (उत्तोलक)**",
            "एउटा आलम्ब (**Fulcrum**) वरिपरि घुमी कम बलमा भारी उठाउँछ",
            "ढिकी, कैँची, सी–स (See-saw), ह्यामर, चिम्टा",
          ],
          [
            "**2. Pulley (घिर्नी)**",
            "डोरी तान्ने दिशा बदलेर काम सजिलो पार्छ",
            "इनारबाट पानी तान्ने घिर्नी, झन्डा उठाउने डोरी",
          ],
          [
            "**3. Inclined Plane & Wedge**",
            "भारी सामान उचाइमा गुडाएर लैजान सजिलो बनाउँछ",
            "भर्‍याङ, ह्विलचेयर र्‍याम्प, बन्चरो/चक्कु (Wedge)",
          ],
          [
            "**4. Magnet (चुम्बक)**",
            "फलाम, निकल, कोबाल्ट तान्छ; **समान ध्रुव विकर्षण (N–N)** र **विपरीत ध्रुव आकर्षण (N–S)**",
            "कम्पास सियो सधैँ उत्तर–दक्षिण फर्किन्छ",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Simple Machines** make work feel easier by changing the size or direction of our push/pull. Along with **magnets** (which have **North and South poles**) and safe **electric circuits**, they power tools all around our homes and schools.",
      ),
      table(
        ["Science Topic", "Key Fact", "Everyday Example"],
        [
          [
            "**6 Classic Simple Machines**",
            "Lever, Pulley, Wheel & Axle, Inclined Plane, Wedge, Screw",
            "Scissors (lever), flagpole pulley, screwdriver, bicycle pedal",
          ],
          [
            "**Magnetic Poles**",
            "**Like poles repel** (`N–N`, `S–S`); **unlike poles attract** (`N–S`)",
            "Magnetic compass aligns North–South; fridge door seals",
          ],
          [
            "**Conductors vs Insulators**",
            "Metals (copper/iron) let electricity flow; rubber, dry wood, plastic block it",
            "Electricians wear rubber gloves and use plastic-handled pliers",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "warning",
        "**विद्युत् सुरक्षा (Electrical Safety) का ३ स्वर्ण नियम:**\n१) **भिजेको हातले** कहिल्यै बिजुलीको स्विच वा प्लग नछुनुहोस् (पानीले करेन्ट लगाउन सक्छ)! २) बिजुलीका नाङ्गो तार र ट्रान्सफर्मर नजिक चङ्गा नउडाउनुहोस्! ३) एउटै सकेटमा धेरै भारी हिटर/प्लग नजोड्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Magnetic Test — Attraction vs Repulsion:**\nBoth magnets and unmagnetized iron bars get attracted to a magnet, so **repulsion** (pushing away when two like poles face each other) is the **only sure test** of a true magnet!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** इनारबाट भारी बाल्टिन पानी तान्न कुन सरल यन्त्र प्रयोग हुन्छ, र दुई चुम्बकका North–North ध्रुव नजिक ल्याउँदा के हुन्छ?",
      ),
      step(
        1,
        "इनारमा डोरीसहित घुम्ने चक्कालाई **घिर्नी (Pulley)** भनिन्छ, जसले माथि उचाल्नुपर्ने बललाई तलतिर तानेर सजिलो बनाउँछ।",
      ),
      step(
        2,
        "समान ध्रुव (**North–North** वा South–South) एकअर्काको नजिक ल्याउँदा ती **विकर्षित (Repel / टाढा धकेलिने)** हुन्छन्।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Which simple machine helps lift water cleanly from a village well, and why are copper wires wrapped in plastic?",
      ),
      step(
        1,
        "A **Pulley** lets you pull downward using your body weight instead of straining upward to lift the bucket.",
      ),
      step(
        2,
        "Copper is an electrical **conductor** carrying current efficiently, while outer plastic is an **insulator** protecting people from electric shock.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("दुईवटा बार चुम्बक (Bar Magnets) का **North Pole र North Pole** आमनेसामने राखी नजिक ल्याउँदा के हुन्छ?")],
      en: [
        p(
          "What happens when the **North Pole** of one bar magnet is brought close to the **North Pole** of another bar magnet?",
        ),
      ],
      options: [
        opt("A", "ती एकअर्काबाट टाढा धकेलिन्छन् (Repel)", "They push away (repel) each other"),
        opt("B", "ती जोडले टाँसिन्छन् (Attract)", "They snap together (attract)"),
        opt("C", "दुवै चुम्बक बिजुलीमा बदलिन्छन्", "Both turn into electric batteries"),
        opt("D", "तातो भएर पग्लिन्छन्", "They melt from heat"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "आकर्षण विपरीत ध्रुव (North र South) बीच मात्र हुन्छ।",
            en: "Magnets attract only when **unlike poles** (North and South) face each other.",
          },
          C: {
            ne: "चुम्बकको ध्रुवले एकअर्कालाई धकेल्छ वा तान्छ, ब्याट्री बन्दैन।",
            en: "Bar magnets exert magnetic force rather than turning into batteries.",
          },
          D: {
            ne: "सामान्य चुम्बक ध्रुव नजिक ल्याउँदा पग्लिँदैन।",
            en: "Magnetic repulsion does not melt metal.",
          },
        }),
      },
    },
  },
  {
    parentCode: "pri-english-core",
    code: "pri-eng-t8-conjunctions-prepositions-story-sequencing",
    titleNe: "आधारभूत अंग्रेजी ८: Conjunctions (and/but/because), Prepositions र Story Writing",
    titleEn: "Primary English 8: Conjunctions, Place/Time Prepositions & Guided Story Sequencing",
    prefix: "Primary English 8: Conjunctions & Story Writing",
    lessonNe: [
      p(
        "दुई छोटा वाक्यलाई जोडेर मीठो वाक्य बनाउने शब्दलाई **Conjunctions (`and, but, because, or, so`)** भनिन्छ! त्यस्तै वस्तु कहाँ छ वा काम कहिले भयो बताउन **Prepositions (`in, on, under, beside, between`)** प्रयोग हुन्छ।",
      ),
      table(
        ["Conjunction", "कति बेला प्रयोग गर्ने?", "सजिलो उदाहरण"],
        [
          ["**and**", "उस्तै दुई कुरा जोड्न", "Sita bought a pen **and** a notebook."],
          ["**but**", "उल्टो / फरक कुरा देखाउन", "He ran fast, **but** he missed the bus."],
          ["**because**", "कारण बताउन ('किनभने')", "I carried an umbrella **because** it was raining."],
          ["**so**", "नतिजा ('त्यसैले') देखाउन", "It was raining, **so** I carried an umbrella."],
          ["**or**", "दुईमध्ये एक विकल्प छान्न", "Do you want milk **or** juice?"],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Conjunctions** glue ideas smoothly together (`and`, `but`, `because`, `so`, `or`), **Prepositions** show exact place or time (`on`, `under`, `behind`, `between`), and **Story Sequencing (`First, Next, Then, Finally`)** helps Grades 3–5 students write clear, exciting short stories!",
      ),
      table(
        ["Tool", "Job in Sentence", "Clear Example"],
        [
          [
            "`because` vs `so`",
            "`because` points to the **reason**; `so` points to the **result**",
            "*She studied hard, **so** she smiled* / *She smiled **because** she studied hard.*",
          ],
          [
            "`in / on / under / between`",
            "Inside / resting atop / beneath / in the middle of two",
            "*The puppy slept **between** two warm cushions **under** the table.*",
          ],
          [
            "`First -> Next -> Then -> Finally`",
            "Orders story events logically from beginning to moral",
            "*First, the crow felt thirsty... Finally, he drank the cool water!*",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**`because` vs `so` झुक्किने भए यो जादु हेर्नुहोस्!**\nनतिजा पहिले र कारण पछि छ भने **`because`** (*I slept early **because** I was tired*); कारण पहिले र नतिजा पछि छ भने **`so`** (*I was tired, **so** I slept early*) राख्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "note",
        "**4-Line Guided Story Formula for Grades 3–5:**\n1. **Start** (*Once upon a time...*), 2. **Problem** (*One hot day...*), 3. **Smart Action** (*Using pebbles/teamwork...*), 4. **Happy Ending + Moral** (*Moral: Where there is a will, there is a way.*).",
      ),
    ],
    exampleNe: [
      p("**अभ्यास:** खाली ठाउँमा `but`, `because`, वा `between` मध्य सही शब्द भर्नुहोस्:"),
      step(1, "*The book is ______ the apple and the glass.* -> दुई वस्तुको बीचमा भएकाले **between**।"),
      step(2, "*Ramesh is small, ______ he is very strong.* -> विपरीत गुण भएकाले **but**।"),
      step(3, "*We stayed inside ______ it was storming.* -> कारण बताएकाले **because**।"),
    ],
    exampleEn: [
      p("**Problem:** Put the 3 jumbled story sentences in correct time order using sequence words."),
      step(1, "**First**, Maya planted tomato seeds in soft soil."),
      step(2, "**Next**, she watered them gently every morning and pulled weeds."),
      step(3, "**Finally**, bright red tomatoes grew ready for harvest!"),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          'खाली ठाउँको लागि सबैभन्दा उपयुक्त Conjunction छान्नुहोस्: *"Anju could not play outside ______ her ankle was hurt."*',
        ),
      ],
      en: [
        p(
          'Choose the best conjunction to complete the sentence: *"Anju could not play outside ______ her ankle was hurt."*',
        ),
      ],
      options: [
        opt("A", "because", "because"),
        opt("B", "or", "or"),
        opt("C", "between", "between"),
        opt("D", "but", "but"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "`or` विकल्प छान्न लाग्छ, कारण बताउन होइन।",
            en: "`or` presents a choice rather than explaining a reason.",
          },
          C: {
            ne: "`between` स्थान देखाउने Preposition हो, वाक्य जोड्ने Conjunction होइन।",
            en: "`between` is a preposition of place, not a clause conjunction.",
          },
          D: {
            ne: "`but` उल्टो/विरोधाभासी नतिजा देखाउन लाग्छ; यहाँ चोट लाग्नु खेल्न नसक्नुको कारण हो।",
            en: "`but` shows contrast, whereas the injured ankle is the direct reason.",
          },
        }),
      },
    },
  },
  {
    parentCode: "pri-nepali-social-core",
    code: "pri-nep-t8-local-government-civic-duties-traffic-safety",
    titleNe: "आधारभूत सामाजिक ८: स्थानीय सरकार (गाउँ/नगरपालिका), नागरिक कर्तव्य र ट्राफिक नियम",
    titleEn: "Primary Social 8: Local Government (Ward/Municipality), Civic Duties & Traffic Rules",
    prefix: "Primary Social 8: Local Govt & Traffic Safety",
    lessonNe: [
      p(
        "हाम्रो घर, टोल र विद्यालय वरिपरि बाटो बनाउने, फोहोर व्यवस्थापन गर्ने र जन्मदर्ता/नागरिकता सिफारिस दिने नजिकको सरकार **स्थानीय तह (गाउँपालिका वा नगरपालिका)** हो! साथै असल नागरिक बन्न **नागरिक कर्तव्य र सडक ट्राफिक नियम** पालन गर्नुपर्छ।",
      ),
      table(
        ["नागरिक विषय / ट्राफिक सङ्केत", "मुख्य अर्थ र जिम्मेवारी", "राम्रो बानी"],
        [
          [
            "**स्थानीय तह (Ward / Municipality)**",
            "प्रत्येक वडामा **वडाध्यक्ष (Ward Chair)** र पालिकामा **प्रमुख/अध्यक्ष** हुन्छन्",
            "सार्वजनिक धारा, पार्क र विद्यालय जोगाउन मद्दत गर्ने",
          ],
          [
            "**ट्राफिक बत्ती (Traffic Lights)**",
            "**रातो (Red)** = रोकिनुहोस्; **पहेँलो (Yellow)** = तयार हुनुहोस्; **हरियो (Green)** = जानुहोस्",
            "सधैँ **Zebra Crossing** बाट दायाँ–बायाँ हेरेर मात्र बाटो काट्ने",
          ],
          [
            "**सार्वजनिक सम्पत्तिको सुरक्षा**",
            "मठ–मन्दिर, बिजुलीका खम्बा, बस बिसौनी र जंगल हामी सबैका साझा सम्पत्ति हुन्",
            "फोहोर डस्टबिनमा हाल्ने र भित्तामा केरमेट नगर्ने",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Our closest democratic government in Nepal is our **Local Level (`गाउँपालिका` Rural Municipality or `नगरपालिका` Urban Municipality)** divided into **Wards**, led by elected representatives who care for local roads, clean water, schools, and birth registration.",
      ),
      table(
        ["Civic & Safety Rule", "What It Means", "How Students Practice It"],
        [
          [
            "**Rights + Duties Together**",
            "Every right (education, clean air) comes with a **duty** (keep classrooms clean, respect others)",
            "Help elders, follow school queues, conserve water/electricity",
          ],
          [
            "**Traffic Light Colors**",
            "**Red** = Stop completely; **Yellow/Amber** = Get ready/Slow; **Green** = Go safely",
            "Use footpaths on the side of the road and cross ONLY at **Zebra Crossings**",
          ],
          [
            "**Local Office Services**",
            "Ward offices issue birth certificates (`जन्मदर्ता`), recommendations & organize cleaning drives",
            "Participate in community tree planting (`वृक्षरोपण`)",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "warning",
        "**सडक सुरक्षा नियम (सधैँ याद राखौँ!):**\nबाटो काट्दा पहिले **दायाँ, त्यसपछि बायाँ र फेरि दायाँ** हेरेर सवारी रोकिएपछि मात्र **Zebra Crossing** वा आकाशे पुल (Overhead Bridge) बाट पार गर्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Remember Nepal's 753 Local Levels:**\nNepal has **3 tiers of government** (Federal, Provincial, Local) with **753 Local Levels**—your nearest Ward Office is where families register a child's birth (`जन्मदर्ता`)!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** तपाईंको टोलको खानेपानी पाइप फुट्यो र सडक बत्ती बिग्रियो भने कसलाई खबर गर्नुपर्छ, र विद्यालय आउँदा रातो ट्राफिक बत्ती बलेको बेला गाडीले के गर्नुपर्छ?",
      ),
      step(
        1,
        "टोलको खानेपानी, बाटो र बिजुली मर्मतका लागि नजिकको **वडा कार्यालय (Ward Office) / स्थानीय पालिका** मा खबर गर्नुपर्छ।",
      ),
      step(
        2,
        "**रातो बत्ती (Red Light)** बलेको बेला सबै सवारी साधन **रोकिनुपर्छ**, र पैदलयात्रीले सुरक्षित रूपमा Zebra Crossing बाट बाटो काट्न सक्छन्।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Identify who fixes neighborhood street lights and what drivers must do when the traffic light turns **Yellow** then **Red**.",
      ),
      step(
        1,
        "Neighborhood street lights, sanitation, and local roads are managed by your **Ward Office / Municipality (स्थानीय तह)**.",
      ),
      step(
        2,
        "**Yellow** warns drivers to slow down and prepare to stop; **Red** means **stop completely** behind the white stop line.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "सडकमा पैदलयात्रीले बाटो काट्ने सेतो–कालो धर्सा भएको सुरक्षित स्थानलाई के भनिन्छ, र त्यहाँ पुग्दा कस्तो ट्राफिक बत्तीमा सवारी साधन रोकिन्छन्?",
        ),
      ],
      en: [
        p(
          "What is the black-and-white striped pedestrian path called, and which traffic signal tells vehicles to **stop**?",
        ),
      ],
      options: [
        opt("A", "Zebra Crossing; रातो (Red) बत्ती बलेको बेला", "Zebra Crossing; when the Red light is on"),
        opt("B", "Footpath; हरियो (Green) बत्ती बलेको बेला", "Footpath; when the Green light is on"),
        opt("C", "Highway Lane; पहेँलो बत्ती मात्र", "Highway Lane; Yellow light only"),
        opt("D", "Runway; गाडी नरोकी दौडने ठाउँ", "Runway; vehicles never stop"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "हरियो बत्तीमा त गाडी चल्छन् (अगाडि बढ्छन्)।",
            en: "Green light means vehicles go, not stop.",
          },
          C: {
            ne: "पहेँलो बत्ती तयार हुने/रोकिन सजग गराउने सङ्केत हो र बाटो काट्ने स्थान Zebra Crossing हो।",
            en: "Yellow signals caution/get ready, and pedestrians cross on a Zebra Crossing.",
          },
          D: {
            ne: "Runway विमानस्थलमा हवाइजहाज उड्ने–बस्ने ठाउँ हो।",
            en: "A runway is for airplanes at an airport.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 19 (Part D) — 4 Programming & Digital Skills topics (Python, CSS/Accessibility, Web Security, Excel XLOOKUP/Pivots).
 */
export const PROG_WAVE19_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "prog-py-basics",
    code: "prog-py-t9-list-comprehensions-lambda-regex-basics",
    titleNe: "Python 9: List Comprehension, Lambda / map / filter र Regular Expressions (re)",
    titleEn: "Python 9: List & Dict Comprehensions, Lambda Functions & Regex Pattern Matching",
    prefix: "Python 9: Comprehensions, Lambda & Regex",
    lessonNe: [
      p(
        "Python मा लामो `for` लुप लेख्नुको सट्टा एउटै सफा हरफमा नयाँ List वा Dictionary बनाउने तरिका **Comprehension** हो! त्यस्तै साना नामहीन (anonymous) फङ्क्सनका लागि **`lambda`** र इमेल/फोन नम्बर जस्ता ढाँचा जाँच गर्न **`re` (Regular Expression)** मोड्युल प्रयोग गरिन्छ।",
      ),
      m(
        "\\texttt{[expr for x in iterable if cond]} \\quad\\equiv\\quad \\text{Clean Pythonic filter + transform in } O(n)",
      ),
      table(
        ["Python अवधारणा", "सफा कोड वाक्यरचना", "कति बेला प्रयोग गर्ने?"],
        [
          [
            "**List Comprehension**",
            "`squares = [x * x for x in range(1, 6) if x % 2 == 1]`",
            "List बाट फिल्टर गरी नयाँ List बनाउँदा (`[1, 9, 25]`)",
          ],
          [
            "**Dict Comprehension**",
            "`passed = {k: v for k, v in scores.items() if v >= 40}`",
            "डेटा सफा गरी नयाँ key–value नक्सा बनाउँदा",
          ],
          [
            "**`lambda` + `sorted(..., key=)`**",
            "`sorted(students, key=lambda s: s['marks'], reverse=True)`",
            "List/Tuple/Dict लाई खास field अनुसार क्रमबद्ध (Sort) गर्न",
          ],
          [
            "**Regex (`re.findall`, `re.match`)**",
            "`re.findall(r\"\\d+\", \"Order 45 costs 90\")` -> `['45', '90']`",
            "टेक्स्टबाट नम्बर, मिति वा इमेल ढाँचा छान्न",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Idiomatic Python replaces verbose accumulation loops with concise **List & Dict Comprehensions**, uses **`lambda`** keys inside `sorted()` / `min()` / `max()`, and leverages Python's built-in **`re` module** for text extraction and input validation.",
      ),
      m("\\texttt{result = [x * 2 for x in nums if x > 0]}"),
      table(
        ["Feature", "Readable Pattern", "Output & Best Practice"],
        [
          [
            "**List Comprehension**",
            "`[w.upper() for w in words if len(w) > 3]`",
            "Builds filtered transformed list; avoid nesting >2 loops for readability",
          ],
          [
            "**Generator Expression**",
            "`sum(x * x for x in range(1_000_000))`",
            "Uses `(...)` instead of `[...]` for **$O(1)$ memory** streaming!",
          ],
          [
            "**`lambda` Sort Key**",
            "`sorted(rows, key=lambda r: (r['grade'], -r['score']))`",
            "Clean inline multi-column sorting without defining helper functions",
          ],
          [
            '**Regex Raw Strings (`r"..."`)**',
            '`re.fullmatch(r"98\\d{8}", phone)`',
            'Always prefix regex with **`r"..."`** so `\\d`, `\\w`, `\\b` aren\'t escaped twice',
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        '**Regex मा `r"..."` (Raw String) नछुटाउनुहोस् र `[ ]` vs `( )` चिन्नुहोस्:**\n`[x for x in data]` ले पूरा **List** तुरुन्तै RAM मा बनाउँछ, तर `(x for x in data)` ले **Generator** बनाउँछ — ठूलो फाइलमा `sum(x for x in ...)` प्रयोग गर्दा स्मृति (RAM) बचत हुन्छ!',
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        '**Comprehension Trap — `if` Position Matters!**\nTo **filter items out**, put `if` at the END: `[x for x in nums if x > 0]`. To **choose between two values** for every item, use ternary `if/else` BEFORE `for`: `["even" if x % 2 == 0 else "odd" for x in nums]`!',
      ),
    ],
    exampleNe: [
      p(
        '**उदाहरण:** `[x * x for x in range(6) if x % 2 == 0]` ले के नतिजा दिन्छ र `re.findall(r"\\d+", "SEE 2083 Set 4")` ले के फर्काउँछ?',
      ),
      step(1, "`range(6)` भन्नाले `0, 1, 2, 3, 4, 5`। यसमा `x % 2 == 0` (जोड) मानहरू `0, 2, 4` हुन्।"),
      step(2, "वर्ग गर्दा `[0*0, 2*2, 4*4]` -> **`[0, 4, 16]`** बन्छ।"),
      step(3, "`re.findall(r\"\\d+\", ...)` ले लगातार आएका अंकहरू खोज्छ -> **`['2083', '4']`**।"),
    ],
    exampleEn: [
      p("**Trace the output:** `nums = [3, 6, 9, 12]; res = [n // 3 for n in nums if n > 5]`."),
      step(1, "Filter `n > 5` keeps `[6, 9, 12]` (drops `3`)."),
      step(2, "Integer divide each kept item by `3` -> **`[2, 3, 4]`**."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "तलको Python कोड चल्दा `out` को मान के प्रिन्ट हुन्छ?\n`out = [x * 2 for x in [1, 2, 3, 4, 5] if x % 2 == 1]`",
        ),
      ],
      en: [
        p(
          "What does the following Python list comprehension evaluate to?\n`out = [x * 2 for x in [1, 2, 3, 4, 5] if x % 2 == 1]`",
        ),
      ],
      options: [
        opt("A", "`[2, 6, 10]`", "`[2, 6, 10]`"),
        opt("B", "`[4, 8]`", "`[4, 8]`"),
        opt("C", "`[1, 3, 5]`", "`[1, 3, 5]`"),
        opt("D", "`SyntaxError`", "`SyntaxError`"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "`if x % 2 == 1` ले बिजोर संख्या (`1, 3, 5`) छान्छ, जोड (`2, 4`) होइन।",
            en: "`x % 2 == 1` selects odd numbers (`1, 3, 5`), not even numbers.",
          },
          C: {
            ne: "`[1, 3, 5]` फिल्टर मात्र हो; अगाडि `x * 2` पनि लागू हुन्छ।",
            en: "Forgets to multiply each filtered element by `2` (`x * 2`).",
          },
          D: {
            ne: "वाक्यरचना पूर्णतः शुद्ध छ — पहिले `x * 2`, बीचमा `for`, र अन्त्यमा `if` फिल्टर।",
            en: "Syntax is completely valid Python list comprehension.",
          },
        }),
      },
    },
  },
  {
    parentCode: "prog-web-core",
    code: "prog-web-t9-css-grid-flexbox-responsive-accessibility",
    titleNe: "Web Dev 9: CSS Flexbox, CSS Grid, Responsive Media Queries र Web Accessibility (a11y)",
    titleEn: "Web Dev 9: CSS Flexbox vs CSS Grid, Responsive Design & Accessibility (WCAG a11y)",
    prefix: "Web Dev 9: Flexbox, CSS Grid & Accessibility",
    lessonNe: [
      p(
        "आधुनिक मोबाइल र डेस्कटप दुवै स्क्रिनमा फिट हुने वेबसाइट बनाउन **1D लेआउटका लागि Flexbox (`display: flex`)** र **2D पङ्क्ति–स्तम्भ लेआउटका लागि CSS Grid (`display: grid`)** प्रयोग गरिन्छ — साथै दृष्टिविहीन र किबोर्ड प्रयोगकर्ताका लागि **Accessibility (Semantic HTML + ARIA + Contrast)** अनिवार्य मानिन्छ!",
      ),
      table(
        ["CSS लेआउट / a11y प्रविधि", "मुख्य गुण (Properties)", "कति बेला कुन रोज्ने?"],
        [
          [
            "**Flexbox (`display: flex`)**",
            "`flex-direction`, `justify-content` (Main Axis), `align-items` (Cross Axis), `gap`",
            "Navbar, बटन समूह, कार्डभित्र आइकन र टेक्स्ट एक लाइन (1D) मा मिलाउन",
          ],
          [
            "**CSS Grid (`display: grid`)**",
            "`grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))`",
            "२-आयामी (2D Rows + Columns) ड्यासबोर्ड र Media Queries बिना नै auto-wrapping कार्ड ग्रिड!",
          ],
          [
            "**Responsive Units**",
            "`rem` (Font), `% / vw`, र `@media (min-width: 768px)` (Mobile-First)",
            "निश्चित `px` चौडाइ राखे मोबाइलमा तेर्सो Scrollbar आउँछ (`overflow-x`)",
          ],
          [
            "**Accessibility (WCAG 2.1)**",
            "Semantic `<button> / <nav> / <main>`, `alt` टेक्स्ट, `:focus-visible`, ४.५:१ Contrast",
            "क्लिक हुने काममा `<div onClick>` होइन, सधैँ **Keyboard-accessible `<button>`** राख्नुहोस्!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Great modern frontend engineering pairs **CSS Flexbox** (1-dimensional alignment along a row or column) with **CSS Grid** (2-dimensional page and card matrices) alongside **Mobile-First `@media` rules** and **WCAG Accessibility** so every user—mouse, keyboard, or screen reader—can navigate effortlessly.",
      ),
      table(
        ["Tool / Standard", "Key Properties", "Best Practice"],
        [
          [
            "**Flexbox (1D)**",
            "`justify-content` aligns main axis; `align-items` centers cross axis; `flex-wrap: wrap`",
            "Use for toolbars, navigation bars, form button rows, and vertical centering",
          ],
          [
            "**CSS Grid (2D)**",
            "`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem;`",
            "Responsive card grids automatically collapse from 3 -> 2 -> 1 columns without extra breakpoints",
          ],
          [
            "**Semantic HTML & a11y**",
            "`<header>`, `<main>`, `<nav>`, `<label for>`, descriptive `alt`, focus ring (`:focus-visible`)",
            "Screen readers announce `<button>` and allow `Enter/Space`; `<div onClick>` silently breaks keyboard navigation!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**Flexbox मा `justify-content` vs `align-items` नझुक्किनुहोस्:**\n`flex-direction: row` हुँदा `justify-content: center` ले **तेर्सो (Horizontal)** बीचमा ल्याउँछ र `align-items: center` ले **ठाडो (Vertical)** बीचमा ल्याउँछ; तर `flex-direction: column` राख्दा ठ्याक्कै उल्टो (Main = ठाडो, Cross = तेर्सो) हुन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Never Remove `:focus` Outline Without a Replacement:**\nRemoving browser focus rings (`outline: none`) traps keyboard-only users who `Tab` through forms. Instead style `:focus-visible` cleanly with high-contrast borders!",
      ),
    ],
    exampleNe: [
      p("**उदाहरण:** ६ वटा कोर्स कार्ड भएको ग्रिड डेस्कटपमा ३ स्तम्भ र मोबाइलमा स्वतः १ स्तम्भ देखिने CSS नियम लेख्नुहोस्।"),
      step(
        1,
        "कन्टेनरमा `.cards { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }` लेख्नुहोस्।",
      ),
      step(
        2,
        "यहाँ हरेक कार्ड कम्तीमा `260px` रहन्छ र स्क्रिन साँघुरिँदा स्वतः अर्को लाइनमा झर्छ — एक लाइनको Media Query बिना नै responsive बन्छ!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Center a hero CTA vertically and horizontally inside a `400px`-tall container using Flexbox, and explain why `<button>` beats `<div onclick>`.",
      ),
      step(
        1,
        "Apply `display: flex; justify-content: center; align-items: center; min-height: 400px;` on the parent container.",
      ),
      step(
        2,
        'Native `<button type="button">` gets automatic `Tab` focus, `Enter`/`Space` activation, and screen-reader role announcements for free.',
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "CSS Grid मा Media Query नलेखी नै स्क्रिनको चौडाइ अनुसार कार्डहरू स्वतः ३, २ वा १ स्तम्भ (Responsive) मा मिल्न कुन गुण सर्वोत्तम हुन्छ?",
        ),
      ],
      en: [
        p(
          "Which CSS Grid declaration automatically wraps responsive cards into as many columns as fit cleanly at a `250px` minimum width without needing extra `@media` queries?",
        ),
      ],
      options: [
        opt(
          "A",
          "`grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));`",
          "`grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));`",
        ),
        opt(
          "B",
          "`grid-template-columns: 250px 250px 250px;`",
          "`grid-template-columns: 250px 250px 250px;`",
        ),
        opt(
          "C",
          "`position: fixed; float: left; width: 900px;`",
          "`position: fixed; float: left; width: 900px;`",
        ),
        opt("D", "`outline: none; overflow: hidden;`", "`outline: none; overflow: hidden;`"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "तीनवटा स्थिर `250px` स्तम्भ राख्दा मोबाइल (३७५px) स्क्रिनमा तेर्सो Overflow हुन्छ।",
            en: "Fixed `250px 250px 250px` overflows narrow 375px mobile screens horizontally.",
          },
          C: {
            ne: "स्थिर `900px` चौडाइ र `fixed` पोजिसन responsive होइन।",
            en: "Hardcoded `900px` breaks mobile responsiveness.",
          },
          D: {
            ne: "`outline: none` accessibility को लागि हानिकारक छ र यसले Grid बनाउँदैन।",
            en: "Disabling focus outlines harms accessibility and does not lay out columns.",
          },
        }),
      },
    },
  },
  {
    parentCode: "prog-web-core",
    code: "prog-web-t10-web-security-cors-jwt-cookies-owasp",
    titleNe: "Web Dev 10: Web Security (CORS, HttpOnly Cookies, JWT, XSS र CSRF सुरक्षा)",
    titleEn: "Web Dev 10: HTTPS, CORS, HttpOnly Cookies vs JWT, XSS & CSRF Defense (OWASP)",
    prefix: "Web Dev 10: HTTPS, CORS, JWT & OWASP",
    lessonNe: [
      p(
        "वेब एप्लिकेसन निर्माण गर्दा केवल फिचर चल्नु पर्याप्त हुँदैन — ब्राउजरका **Same-Origin Policy / CORS** नियम बुझ्नु, र प्रमुख **OWASP Web आक्रमण (XSS, CSRF, SQL Injection)** बाट प्रयोगकर्ताको खाता तथा टोकन जोगाउनु हरेक सफ्टवेयर इन्जिनियरको मूल कर्तव्य हो!",
      ),
      table(
        ["अवधारणा / आक्रमण", "यो के हो?", "सुरक्षित उद्योग अभ्यास"],
        [
          [
            "**1. XSS (Cross-Site Scripting)**",
            "ह्याकरले वेबसाइटमा खराब `<script>` घुसाएर `localStorage` वा DOM बाट डेटा चोर्नु",
            "React/JSX Auto-escaping, `CSP (Content-Security-Policy)`, र **`HttpOnly` Cookie**",
          ],
          [
            "**2. CSRF (Cross-Site Request Forgery)**",
            "अर्को खराब वेबसाइटबाट ब्राउजरमा लग-इन भइरहेको बैंक Cookie मार्फत गोप्य POST अनुरोध पठाउनु",
            "**`SameSite=Lax/Strict`** कुकी र **CSRF Token** जाँच",
          ],
          [
            "**3. CORS (Cross-Origin Resource Sharing)**",
            "`https://app.site` ले `https://api.site` सँग कुरा गर्दा सर्भरले `Access-Control-Allow-Origin` पठाउनु पर्ने नियम",
            "Cookie पठाउने API मा कहिल्यै `*` नराखी विश्वसनीय Origin मात्र राख्नुहोस्!",
          ],
          [
            "**4. Session Cookie vs `localStorage` JWT**",
            "JavaScript ले `localStorage` पढ्न सक्छ तर `HttpOnly` Cookie पढ्न सक्दैन",
            "Authentication टोकन **`HttpOnly; Secure; SameSite=Lax`** कुकीमा राख्नुहोस्",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Production web apps defend users against **OWASP Top 10** threats using browser security boundaries (**Same-Origin Policy + CORS**), strict input/output encoding (**XSS defense**), and hardened session storage (**`HttpOnly; Secure; SameSite` cookies**).",
      ),
      table(
        ["Mechanism / Threat", "How It Works", "Primary Mitigation"],
        [
          [
            "**XSS (Cross-Site Scripting)**",
            "Injected malicious JS runs in victim browser and reads `localStorage` or DOM",
            "HTML escaping, strict `Content-Security-Policy` (CSP), never dangerously inject raw HTML",
          ],
          [
            "**CSRF**",
            "Forged cross-site form/request exploits auto-sent cookies",
            "**`SameSite=Lax` or `Strict`** cookie flag + anti-CSRF synchronizer token on state-changing routes",
          ],
          [
            "**CORS Policy**",
            "Server-controlled `Access-Control-Allow-Origin` header permitting specific frontends",
            "Explicitly allow trusted frontend origin (never `*` with `credentials: true`)",
          ],
          [
            "**JWT vs Server Session**",
            "Signed stateless token (`Header.Payload.Sig`) — payload is Base64-encoded (readable!), NOT encrypted",
            "Never store passwords/secrets in JWT payload; keep expiry short & revoke on password reset",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**JWT मा हुने सबैभन्दा ठूलो भ्रम:**\nJWT को बीचको भाग (Payload) **Encrypted हुँदैन, केवल Base64Url Encoded** हुन्छ — जोसुकैले एक सेकेन्डमा Decode गरी पढ्न सक्छ! त्यसैले JWT भित्र कहिल्यै पासवर्ड वा गोप्य कुञ्जी नराख्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Why `HttpOnly` Cookies Beat `localStorage` for Auth Tokens:**\nEven if a third-party script or XSS payload executes on your page, browser JavaScript (`document.cookie`) **cannot read an `HttpOnly` cookie**, keeping the session credential out of attacker reach!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** तपाईंको React Frontend `http://localhost:5173` मा र API `http://localhost:3000` मा छ, अनि Login भएपछि Cookie पठाउनु छ। कुन CORS र Cookie सेटिङ चाहिन्छ?",
      ),
      step(
        1,
        "पोर्ट फरक (`5173` vs `3000`) भएकाले यो **Cross-Origin** हो; Backend ले `Access-Control-Allow-Origin: http://localhost:5173` (ठीक origin, `*` होइन!) र `Access-Control-Allow-Credentials: true` पठाउनुपर्छ।",
      ),
      step(
        2,
        "Auth Cookie मा **`HttpOnly; Secure; SameSite=Lax`** सेट गर्दा XSS ले चोर्न सक्दैन र धेरैजसो CSRF आक्रमण रोकिन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Diagnose why setting `Access-Control-Allow-Origin: *` breaks cookie-authenticated `fetch(..., { credentials: 'include' })` requests.",
      ),
      step(
        1,
        "Browsers reject wildcard `*` CORS responses whenever `credentials: 'include'` is used, to stop arbitrary sites from reading private responses.",
      ),
      step(
        2,
        "**Fix:** Echo or validate an explicit allowlisted origin (`https://learn.neponix.edu.np`) alongside `Access-Control-Allow-Credentials: true`.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "वेबसाइटमा **XSS (Cross-Site Scripting)** आक्रमण भएर खराब JavaScript चल्दा समेत ब्राउजरको JavaScript (`document.cookie`) ले प्रयोगकर्ताको Session Token **पढ्न र चोर्न नसकोस्** भन्नाका लागि कुन Cookie Attribute अनिवार्य हुन्छ?",
        ),
      ],
      en: [
        p(
          "Which cookie flag ensures that client-side JavaScript (`document.cookie`) **cannot access** a session token even if an **XSS** script runs on the page?",
        ),
      ],
      options: [
        opt("A", "`HttpOnly`", "`HttpOnly`"),
        opt("B", "`PublicRead`", "`PublicRead`"),
        opt("C", "`AllowEval`", "`AllowEval`"),
        opt("D", "`localStorageOnly`", "`localStorageOnly`"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "`PublicRead` भन्ने मानक Cookie Attribute हुँदैन।",
            en: "`PublicRead` is not a valid HTTP cookie attribute.",
          },
          C: {
            ne: "`AllowEval` Cookie को झन्डा होइन; `eval()` त XSS जोखिम बढाउने कारण हो।",
            en: "`AllowEval` does not exist for cookies and `eval()` worsens XSS risk.",
          },
          D: {
            ne: "`localStorage` मा राखेको टोकन JavaScript ले सजिलै पढ्न र XSS मा चोर्न सक्छ।",
            en: "Tokens in `localStorage` are directly readable by any injected XSS script.",
          },
        }),
      },
    },
  },
  {
    parentCode: "prog-office-core",
    code: "prog-off-t9-excel-pivot-tables-xlookup-conditional-format",
    titleNe: "Office Tech 9: Excel Pivot Tables, XLOOKUP / VLOOKUP र Conditional Formatting",
    titleEn: "Office Tech 9: Excel Pivot Tables, XLOOKUP / INDEX-MATCH & Conditional Formatting",
    prefix: "Office Tech 9: XLOOKUP, Pivot Tables & Rules",
    lessonNe: [
      p(
        "बैंक, लेखा कार्यालय, विद्यालयको नतिजा विश्लेषण र डेटा जागिरमा **Excel / Google Sheets** का ३ महाशक्ति उपकरण जान्ने व्यक्ति घण्टौँको काम **३० सेकेन्डमै** सिध्याउँछन् — १) **Pivot Table**, २) **XLOOKUP / VLOOKUP**, र ३) **Conditional Formatting**!",
      ),
      table(
        ["Excel महाशक्ति", "मुख्य सूत्र / चरण", "कुन कामको लागि प्रयोग हुन्छ?"],
        [
          [
            "**1. `VLOOKUP` vs `XLOOKUP`**",
            '`=XLOOKUP(lookup_val, lookup_arr, return_arr, "Not Found")`',
            "**XLOOKUP** बायाँ र दायाँ दुवैतिर खोज्न सक्छ, स्तम्भ थप्दा फुट्दैन र Default **Exact Match** गर्छ!",
          ],
          [
            "**2. `INDEX` + `MATCH`**",
            "`=INDEX(C2:C50, MATCH(E2, A2:A50, 0))`",
            "पुरानो Excel मा बायाँपट्टिको स्तम्भ खोज्न (`VLOOKUP` को सीमा पार गर्न)",
          ],
          [
            "**3. Pivot Table**",
            "`Insert -> PivotTable` (Rows = Category, Values = Sum/Count)",
            "हजारौँ पङ्क्ति डेटाबाट ५ सेकेन्डमा शाखा–अनुसार बिक्री वा ग्रेड सारांश रिपोर्ट बनाउन",
          ],
          [
            "**4. Data Validation + Conditional Formatting**",
            "Drop-down सूची + `$B2 < 40` लाई स्वतः **रातो रङ** लगाउने नियम",
            "मानवीय टाइपिङ गल्ती रोक्न र फेल/बाँकी नतिजा तुरुन्तै हाइलाइट गर्न",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Workplace Excel/Google Sheets mastery rests on three productivity multipliers: **Pivot Tables** (instant multi-dimensional summaries without writing formulas), **`XLOOKUP` / `VLOOKUP(..., FALSE)`** (merging lookup tables reliably), and **Conditional Formatting + Data Validation** (visual alerts and clean dropdown inputs).",
      ),
      table(
        ["Spreadsheet Tool", "Exact Syntax / Setup", "Pro Guardrail"],
        [
          [
            "**`VLOOKUP`**",
            "`=VLOOKUP(id, $A$2:$D$100, 3, FALSE)`",
            "Always pass **`FALSE` (0)** as the 4th argument for exact ID match and lock table range with `$`!",
          ],
          [
            "**`XLOOKUP`**",
            '`=XLOOKUP(id, $A$2:$A$100, $C$2:$C$100, "Missing")`',
            "Looks left or right, doesn't break when columns insert, built-in fallback text",
          ],
          [
            "**Pivot Table**",
            "Select clean tabular headers -> Insert -> PivotTable -> Drag to Rows / Columns / Values",
            "Never put blank header rows or merged cells inside source data tables",
          ],
          [
            "**Conditional Formatting**",
            "Formula rule like `=$D2 < 40` across `$A$2:$E$100`",
            "Mix `$D2` (locked column, unlocked row) so entire rows highlight automatically!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**`VLOOKUP` मा `FALSE` नलेखे के हुन्छ?**\nचौथो विकल्प खाली छोड्दा Excel ले **Approximate Match (`TRUE`)** मान्छ र क्रमबद्ध नभएको तालिकामा गलत व्यक्तिको तलब वा ग्रेड तानिदिन सक्छ — त्यसैले ID/नाम खोज्दा सधैँ **`FALSE` (वा `0`)** लेख्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Absolute (`$`) vs Mixed (`$D2`) References:**\nLock lookup table ranges with **`$A$2:$D$100`** (`F4` key) before dragging formulas down, and use mixed locking **`=$D2<40`** in Conditional Formatting so every cell checks Column `D` of its own row!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** विद्यार्थीको Roll No (`F2` मा छ) बाट `A2:C40` तालिकाको तेस्रो स्तम्भ (Total Marks) खोज्ने र पूरा रो हाइलाइट गर्ने नियम लेख्नुहोस्।",
      ),
      step(
        1,
        'Exact Match सूत्र: **`=VLOOKUP(F2, $A$2:$C$40, 3, FALSE)`** वा आधुनिक **XLOOKUP**: **`=XLOOKUP(F2, $A$2:$A$40, $C$2:$C$40, "N/A")`**।',
      ),
      step(
        2,
        "`40` भन्दा कम अङ्क आउने विद्यार्थीको पूरा पङ्क्ति पहेँलो रङ लगाउन Conditional Formatting नियममा **`=$C2 < 40`** राख्नुहोस्।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Look up an employee's Department (Column C) by ID (`F2`) inside `$A$2:$D$50`, and safely handle missing IDs.",
      ),
      step(
        1,
        'Modern `XLOOKUP`: **`=XLOOKUP(F2, $A$2:$A$50, $C$2:$C$50, "ID Not Found")`** (returns clean message instead of `#N/A`).',
      ),
      step(
        2,
        'Classic `VLOOKUP` fallback: **`=IFERROR(VLOOKUP(F2, $A$2:$D$50, 3, FALSE), "ID Not Found")`**.',
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "Excel मा `VLOOKUP(E2, $A$2:$D$100, 3, FALSE)` सूत्रमा चौथो तर्क **`FALSE` (वा `0`)** राख्नुको मुख्य उद्देश्य के हो?",
        ),
      ],
      en: [
        p(
          "In Excel's `=VLOOKUP(E2, $A$2:$D$100, 3, FALSE)`, what is the exact purpose of the fourth argument **`FALSE`**?",
        ),
      ],
      options: [
        opt("A", "ठिक मेल खाने मान (Exact Match) मात्र खोज्नु", "Require an exact match for the lookup key"),
        opt("B", "तेस्रो स्तम्भको मानलाई उल्टो क्रममा राख्नु", "Sort column 3 in descending order"),
        opt("C", "सूत्रमा त्रुटि आए ० प्रिन्ट गर्नु", "Replace `#N/A` errors with zero automatically"),
        opt("D", "सबै सूत्र लुकाउनु", "Hide all spreadsheet formulas"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "`FALSE` ले नतिजा Sort गर्दैन, Exact Match खोज्छ।",
            en: "`FALSE` controls exact vs approximate matching, not sorting.",
          },
          C: {
            ne: "`#N/A` त्रुटि सफा गर्न `IFERROR(..., 0)` चाहिन्छ, `FALSE` होइन।",
            en: "Handling `#N/A` cleanly requires `IFERROR(...)` or `XLOOKUP`'s fallback argument.",
          },
          D: {
            ne: "सूत्र लुकाउन Cell Protection (Hidden) प्रयोग हुन्छ।",
            en: "Hiding formulas is done via cell formatting and sheet protection.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 19 (Part E) — 2 SEE Grade 10 core topics (MS Access DBMS Queries & Nepal Federalism/Constitution).
 */
export const SEE_WAVE19_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "comp-2-1-dbms",
    code: "see-comp-t2-ms-access-queries-forms-reports-keys",
    titleNe: "SEE कम्प्युटर विज्ञान: MS Access (Primary Key, Query, Form, Report र Data Types)",
    titleEn: "SEE Grade 10 Computer: MS Access DBMS (Data Types, Keys, Queries, Forms & Reports)",
    prefix: "SEE Computer 2: MS Access Queries & Forms",
    lessonNe: [
      p(
        "SEE कक्षा १० कम्प्युटर विज्ञानको **DBMS (MS Access)** एकाइबाट हरेक वर्ष १० अङ्कका सैद्धान्तिक र प्रयोगात्मक प्रश्न आउँछन् — जसमा **Table, Primary Key, Data Types, Select/Action Query, Form र Report** को स्पष्ट भिन्नता जान्नु जरुरी छ!",
      ),
      table(
        ["MS Access Object / नियम", "मुख्य कार्य", "SEE परीक्षा उदाहरण"],
        [
          [
            "**Table (तालिका)**",
            "Rows (Records/Tuples) र Columns (Fields/Attributes) मा मूल डेटा भण्डारण",
            "विद्यार्थीको Roll, Name, DOB, Fee राख्ने आधार",
          ],
          [
            "**Query (प्रश्न/फिल्टर)**",
            "मापदण्ड (Criteria) अनुसार डेटा छान्ने, अद्यावधिक (Update) वा मेटाउने (Delete)",
            '`Marks >= 80 AND Grade = "A"` भएका विद्यार्थी मात्र देखाउनु',
          ],
          [
            "**Form (फारम)**",
            "डेटा प्रविष्टि (Data Entry) र सम्पादनका लागि आकर्षक ग्राफिकल स्क्रिन",
            "कम्प्युटर अपरेटरले टेबल नखोलीकनै फारमबाट रेकर्ड भर्नु",
          ],
          [
            "**Report (प्रतिवेदन)**",
            "प्रिन्ट गर्न मिल्ने सफा सारांश र बिल/ग्रेडसिट ढाँचा तयार पार्नु",
            "मासिक शुल्क रसिद वा SEE नतिजा प्रिन्ट",
          ],
          [
            "**Primary Key vs Foreign Key**",
            "**Primary Key** (Unique + Not Null पहिचानकर्ता) vs अर्को टेबलको Primary Key सन्दर्भ (**Foreign Key**)",
            "`Student_ID` = Primary Key (दोहोरिन र खाली हुन पाउँदैन!)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "For **SEE Class 10 Computer Science**, mastering **MS Access Objects (`Table`, `Query`, `Form`, `Report`)**, **Field Data Types (`Short Text`, `Number`, `Currency`, `AutoNumber`, `Yes/No`, `OLE Object`)**, and **Primary Key integrity rules** guarantees full marks in Unit 2.1!",
      ),
      table(
        ["MS Access Data Type", "Best Used For", "Storage & Validation Rule"],
        [
          [
            "**`Short Text`** (formerly Text)",
            "Names, addresses, phone numbers (`9841...` — never calculate on phone!)",
            "Up to **255 characters** (`Long Text` holds up to ~65,535 chars)",
          ],
          [
            "**`AutoNumber`**",
            "Automatic unique sequential ID for **Primary Key** (`1, 2, 3...`)",
            "Read-only auto-increment; prevents duplicate IDs",
          ],
          [
            "**`Currency`**",
            "Salaries, fees, product prices",
            "Avoids floating-point rounding drift cleanly",
          ],
          [
            "**`Yes/No`**",
            "Boolean flags (`FeePaid?`, `Hostel?`)",
            "Stores True/False (`1` bit visual checkbox)",
          ],
          [
            "**`OLE Object` / `Attachment`**",
            "Student photo, scanned certificate, Word/Excel files",
            "Embeds external multimedia/documents in a record",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**SEE को मनपर्ने ट्रिक प्रश्न — 'फोन नम्बर कुन Data Type हो?'**\nफोन नम्बर अंकमा लेखिए पनि कहिल्यै जोड्ने–घटाउने गरिँदैन (र अगाडि `0` वा `+977` आउन सक्छ), त्यसैले MS Access मा Phone Number का लागि **`Number` होइन, `Short Text`** उत्तम Data Type मानिन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Form vs Report in 1 Line:**\nUse a **Form** to **put data IN** interactively on screen; use a **Report** to **get data OUT** formatted nicely for printing or PDF export!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** एउटा `Students` टेबलमा `SID`, `FullName`, `DOB`, `Salary_Allowance`, `IsActive`, र `Photo` फील्ड छन्। प्रत्येकको उपयुक्त MS Access Data Type छान्नुहोस्।",
      ),
      step(
        1,
        "`SID` = **`AutoNumber` (Primary Key)**; `FullName` = **`Short Text`**; `DOB` = **`Date/Time`**।",
      ),
      step(
        2,
        "`Salary_Allowance` = **`Currency`**; `IsActive` = **`Yes/No`**; `Photo` = **`OLE Object` (वा Attachment)**।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Choose the right MS Access object and query expression to list all Grade 10 students scoring above 75 in Science and print their mark-sheet.",
      ),
      step(1, "Filter rows using a **Select Query** with criteria `> 75` under the `Science` field."),
      step(2, "Format the printable grade-sheet output using a **Report** bound to that saved Select Query."),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("MS Access मा **Primary Key** का रूपमा तोकिएको Field मा तलकामध्ये कुन नियम सधैँ लागू हुन्छ?")],
      en: [
        p(
          "Which integrity rule ALWAYS applies to a field designated as the **Primary Key** in an MS Access database table?",
        ),
      ],
      options: [
        opt(
          "A",
          "प्रत्येक मान अद्वितीय (Unique) हुनैपर्छ र खाली (Null) छोड्न पाइँदैन",
          "Every value must be strictly unique and cannot be left Null (empty)",
        ),
        opt(
          "B",
          "उही ID धेरै विद्यार्थीलाई दोहोर्‍याएर दिन पाइन्छ",
          "Duplicate values are allowed across multiple rows",
        ),
        opt(
          "C",
          "यो केवल Report प्रिन्ट गर्दा मात्र काम लाग्छ, Table मा होइन",
          "It works only inside printable Reports, not Tables",
        ),
        opt("D", "यसमा सधैँ Yes/No डेटा मात्र राख्नुपर्छ", "It must strictly use the Yes/No boolean data type"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "Primary Key को मुख्य उद्देश्य नै हरेक रेकर्ड अलग चिन्नु भएकाले Duplicate मान अस्वीकार गरिन्छ।",
            en: "Primary Keys exist precisely to forbid duplicate identifiers across records.",
          },
          C: {
            ne: "Primary Key मूल रूपमा Table स्तरमा परिभाषित हुन्छ र Relationship निर्माण गर्छ।",
            en: "Primary Keys live on Tables and anchor relationships between tables.",
          },
          D: {
            ne: "`Yes/No` मा २ मात्र मान हुने भएकाले त्यसलाई कहिल्यै बहु-पङ्क्ति Primary Key बनाइँदैन; `AutoNumber`, `Number`, वा `Short Text` प्रयोग हुन्छ।",
            en: "A boolean field can only hold 2 distinct values and cannot serve as a multi-row Primary Key.",
          },
        }),
      },
    },
  },
  {
    parentCode: "soc-05-civic-sense",
    code: "see-soc-t2-nepal-federalism-three-tiers-constitution",
    titleNe: "SEE सामाजिक अध्ययन: नेपालको संविधान २०७२, तीन तहको सङ्घीयता र मौलिक हक",
    titleEn: "SEE Grade 10 Social Studies: Constitution of Nepal 2072, Federalism & Fundamental Rights",
    prefix: "SEE Social 2: Nepal Federalism & Constitution",
    lessonNe: [
      p(
        "**नेपालको संविधान २०७२** (असोज ३, २०७२ मा जारी) ले नेपाललाई **सङ्घीय लोकतान्त्रिक गणतन्त्रात्मक राज्य** घोषणा गर्दै **३५ भाग, ३०८ धारा र ९ अनुसूची** मा नागरिकका **३१ वटा मौलिक हक** र **३ तहको सरकार** को व्यवस्था गरेको छ!",
      ),
      table(
        ["संवैधानिक व्यवस्था", "प्रमुख तथ्य (SEE परीक्षा बुँदा)", "उदाहरण र अधिकार बाँडफाँड"],
        [
          [
            "**तीन तहको सरकार**",
            "१) **सङ्घीय (Federal)**, २) **प्रदेश (७ Provinces)**, ३) **स्थानीय (७५३ Local Levels)**",
            "रक्षा/विदेश नीति/मुद्रा = सङ्घ; प्रदेश प्रहरी = प्रदेश; आधारभूत/माध्यमिक शिक्षा र स्थानीय बाटो = स्थानीय तह",
          ],
          [
            "**मौलिक हक (भाग ३, धारा १६–४६)**",
            "सम्मानपूर्वक बाँच्न पाउने हक (धारा १६) देखि संवैधानिक उपचारको हक (धारा ४६) सम्म **३१ हक**",
            "निःशुल्क आधारभूत शिक्षा, स्वास्थ्य, सूचनाको हक, बालबालिका र उपभोक्ता हक",
          ],
          [
            "**नागरिक कर्तव्य (धारा ४८)**",
            "अधिकारसँगै संविधानको पालन, कर तिर्नु र सार्वजनिक सम्पत्तिको संरक्षण गर्नु अनिवार्य कर्तव्य",
            "राष्ट्रिय एकता, सार्वभौमसत्ता र वातावरण जोगाउनु",
          ],
          [
            "**सङ्घीय संसद्**",
            "द्विसदनात्मक: **प्रतिनिधिसभा (२७५ सदस्य)** र **राष्ट्रियसभा (५९ सदस्य)**",
            "५ वर्षे कार्यकाल (प्रतिनिधिसभा) vs ६ वर्षे स्थायी सदन (राष्ट्रियसभा)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Promulgated on **3 Ashwin 2072 BS (20 Sept 2015)**, the **Constitution of Nepal** establishes **35 Parts, 308 Articles, and 9 Schedules**, structuring a **3-tier Federal Democratic Republic** alongside **31 Fundamental Rights (Part 3)** and **4 Civic Duties (Article 48)**.",
      ),
      table(
        ["Constitutional Tier / Feature", "Exact Composition", "Schedule Jurisdiction"],
        [
          [
            "**Federal Level (Centre)**",
            "Bicameral Parliament: House of Representatives (**275**) + National Assembly (**59**)",
            "**Schedule 5**: Defense, foreign policy, central banking (NRB), railways, telecom",
          ],
          [
            "**Provincial Level (7 Provinces)**",
            "7 Provincial Assemblies & Councils of Ministers",
            "**Schedule 6**: Provincial police, agriculture, regional roads, higher ed coordination",
          ],
          [
            "**Local Level (753 Units)**",
            "6 Metros, 11 Sub-metros, 276 Municipalities, 460 Rural Municipalities",
            "**Schedule 8**: Basic & secondary school management, sanitation, local roads, vital registration",
          ],
          [
            "**Constitutional Remedy (Art. 46)**",
            "Supreme Court & High Courts issue writs (`Habeas Corpus, Mandamus, Certiorari, Prohibition, Quo Warranto`)",
            "Guarantees citizens can legally enforce any violated Fundamental Right",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**SEE परीक्षामा नझुक्किने सङ्ख्याहरू:**\nसंविधान २०७२ मा **३५ भाग, ३०८ धारा, ९ अनुसूची**, **३१ मौलिक हक (धारा १६–४६)**, र स्थानीय तह **७५३** (६ महानगर + ११ उपमहानगर + २७६ नगरपालिका + ४६० गाउँपालिका) रहेका छन्!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Mixed Electoral System in Nepal's House of Representatives (275 Seats):**\n**165 members (60%)** are directly elected via First-Past-The-Post (**FPTP**), while **110 members (40%)** enter via **Proportional Representation (PR)** to ensure inclusive voice for women, Dalits, Madhesi, Janajati, and backward regions.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** यदि कुनै नागरिकलाई कारण नखोली गैरकानुनी थुनामा राखियो भने संविधानको धारा ४६ र १३३ अन्तर्गत अदालतले कुन रिट (Writ) जारी गर्छ, र आधारभूत शिक्षा कुन तहको एकल अधिकार (Schedule 8) मा पर्छ?",
      ),
      step(1, "गैरकानुनी थुनाबाट मुक्त गराउन **बन्दीप्रत्यक्षीकरण (Habeas Corpus)** रिट जारी गरिन्छ।"),
      step(
        2,
        "आधारभूत र माध्यमिक शिक्षा सञ्चालन तथा व्यवस्थापन अनुसूची ८ अनुसार **स्थानीय तह (गाउँपालिका / नगरपालिका)** को अधिकार क्षेत्रभित्र पर्छ।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Contrast Schedule 5 (Federal exclusive power) with Schedule 8 (Local exclusive power) in 2 concrete examples.",
      ),
      step(
        1,
        "**Schedule 5 (Federal):** Currency issuance/monetary policy and national defense belong strictly to the central government.",
      ),
      step(
        2,
        "**Schedule 8 (Local):** Managing community schools (basic/secondary), local market monitoring, and birth/death registration belong to Nepal's 753 municipalities.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "**नेपालको संविधान २०७२** को भाग ३ (धारा १६ देखि ४६ सम्म) मा नागरिकका लागि जम्मा कतिवटा **मौलिक हक (Fundamental Rights)** को व्यवस्था गरिएको छ?",
        ),
      ],
      en: [
        p(
          "How many **Fundamental Rights** are guaranteed to citizens in **Part 3 (Articles 16–46)** of the **Constitution of Nepal 2072**?",
        ),
      ],
      options: [
        opt("A", "३१ वटा मौलिक हक", "31 Fundamental Rights"),
        opt("B", "७ वटा मौलिक हक", "7 Fundamental Rights"),
        opt("C", "१५ वटा मौलिक हक", "15 Fundamental Rights"),
        opt("D", "५९ वटा मौलिक हक", "59 Fundamental Rights"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "७ नेपालमा रहेका प्रदेश (Provinces) को सङ्ख्या हो।",
            en: "7 is the number of Provinces in Nepal.",
          },
          C: {
            ne: "१५ वा २० नभई धारा १६ देखि ४६ सम्म जम्मा ३१ वटा मौलिक हक छन्।",
            en: "Articles 16 through 46 span 31 distinct Fundamental Rights.",
          },
          D: {
            ne: "५९ राष्ट्रियसभा (National Assembly) का सदस्यहरूको सङ्ख्या हो।",
            en: "59 is the seat count of Nepal's National Assembly.",
          },
        }),
      },
    },
  },
];

export async function seedNeb11Wave19Topics(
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
    NEB11_WAVE19_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedNeb12Wave19Topics(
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
    NEB12_WAVE19_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedPrimaryWave19Topics(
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
    PRIMARY_WAVE19_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedProgWave19Topics(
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
    PROG_WAVE19_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedSeeWave19Topics(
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
    SEE_WAVE19_TOPICS,
    stats,
    existingTitles,
  );
}

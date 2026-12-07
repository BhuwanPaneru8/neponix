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
 * Wave 20 (Part A) — 3 NEB Class 11 topics (Critical Reading Inference, Nepali Precis/Bodh & C Structs).
 */
export const NEB11_WAVE20_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c11-eng-lang-lit",
    code: "c11-eng-t8-critical-reading-inference-tone-vocab-context",
    titleNe: "NEB कक्षा ११ अंग्रेजी: अपठित गद्यांश, Inference, Author Tone र Context Vocabulary",
    titleEn: "NEB Class 11 Reading: Inference, Author's Tone & Vocabulary-in-Context Strategy",
    prefix: "NEB 11 English 8: Reading Inference & Tone",
    lessonNe: [
      p(
        "NEB कक्षा ११ को अपठित गद्यांश (**Unseen Comprehension Passage**) र IELTS/TOEFL मा सीधै हरफ सार्ने होइन, लेखकको **नलेखिएको निष्कर्ष (Inference)**, **भावनात्मक शैली (Author Tone — objective, ironic, cautionary, optimistic)** र अनुच्छेदभित्रको **Contextual Vocabulary** पत्ता लगाउनुपर्छ!",
      ),
      table(
        ["प्रश्नको प्रकार", "पहिचान गर्ने विधि", "बच्नुपर्ने परीक्षा पासो"],
        [
          [
            "**Main Idea / Best Title**",
            "पहिलो र अन्तिम वाक्य + दोहोरिएको मूल शब्द समेट्नुहोस्",
            "अति साँघुरो (एउटै उदाहरण मात्र) वा अति फराकिलो विकल्प नरोज्नुहोस्",
          ],
          [
            "**Inference (तार्किक अनुमान)**",
            "'It can be inferred / implies that...' = अनुच्छेदमा भएका **२ तथ्य जोडेर** आउने पक्का निष्कर्ष",
            "बाहिरी दुनियाँको ज्ञान होइन, अनुच्छेदले समर्थन गर्ने मात्र सही हुन्छ",
          ],
          [
            "**Author's Tone**",
            "विशेषण र क्रिया हेर्नुहोस्: *alarming, urgent, skeptical, appreciative, detached*",
            "केवल 'Good' वा 'Bad' को सट्टा सटीक Tone शब्द पहिचान गर्नुहोस्",
          ],
          [
            "**Word-in-Context**",
            "शब्द छोडेर खाली ठाउँमा पर्यायवाची शब्द राखी पूरा वाक्य पुनः पढ्नुहोस्",
            "शब्दकोशको मुख्य अर्थभन्दा **प्रसङ्गअनुसारको अर्थ** (जस्तै `bank` = नदी किनार / बैंक) सही हुन्छ",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "High-band reading comprehension in NEB Class 11 and IELTS requires reading *between the lines*: isolating the **main claim vs supporting evidence**, inferring unstated conclusions strictly from passage facts, identifying **authorial tone**, and solving **vocabulary-in-context**.",
      ),
      table(
        ["Reading Skill", "Reliable Solving Technique", "Distractor Trap to Reject"],
        [
          [
            "**Inference**",
            "Combine two explicitly stated facts -> ask *what MUST also be true?*",
            "Extreme absolutes (`always`, `never`, `impossible`, `only`) unsupported by text",
          ],
          [
            "**Author's Tone**",
            "Track evaluative adjectives/adverbs (`commendable`, `shortsighted`, `cautionary`, `objective`)",
            "Mistaking one quoted critic's anger for the author's overall neutral tone",
          ],
          [
            "**Pronoun Reference**",
            "Look immediately left for the nearest grammatical noun matching singular/plural & sense",
            "Grabbing a plural noun from an earlier paragraph by habit",
          ],
          [
            "**Contextual Vocabulary**",
            "Mask the target word and predict your own synonym from surrounding contrast clues (`however`, `despite`)",
            "Picking dictionary definition #1 when the passage uses figurative or secondary sense",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**'Extreme Words Trap' र Contrast Signals (`Although / However / Yet`):**\nगद्यांशका महत्त्वपूर्ण मोडहरू `However`, `Nevertheless`, `Contrary to popular belief` बाट सुरु हुन्छन् — मुख्य उत्तर प्रायः यिनै शब्दपछिको वाक्यमा लुकेको हुन्छ! साथै प्रश्नले अपठित उत्तर माग्दा **आफ्नै वाक्यमा (Paraphrase)** लेख्दा पूरा अङ्क मिल्छ।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "**Never Copy Long Unedited Sentences Into Comprehension Answers:**\nAnswer direct factual questions cleanly in **1–2 paraphrased sentences** of your own words unless the question explicitly commands *'Quote the exact phrase'*. Trim irrelevant subordinate examples.",
      ),
    ],
    exampleNe: [
      p(
        '**गद्यांश टुक्रा:** *"While rooftop solar panels have dropped 70% in hardware cost over ten years, rural cooperatives in Nepal still delay installation because skilled maintenance technicians remain scarce outside major highways."*',
      ),
      step(
        1,
        "**प्रमुख अवरोध (Inference):** उपकरण महँगो भएर होइन (**cost dropped 70%**), बरु गाउँमा दक्ष **मर्मत प्राविधिक (Maintenance Technicians) को अभाव** नै ढिलाइको कारण हो।",
      ),
      step(
        2,
        "**सन्दर्भ अर्थ (`scarce`):** वरपरको कारण हेर्दा `scarce` को अर्थ **rare / insufficient in supply (अभावग्रस्त)** हुन्छ।",
      ),
    ],
    exampleEn: [
      p(
        '**Mini-Passage:** *"Although solar hardware prices fell steeply, rural adoption stalled wherever trained local maintenance crews were lacking."*',
      ),
      step(
        1,
        "**Valid Inference:** Lower equipment price alone does not guarantee rural adoption without trained technical support.",
      ),
      step(
        2,
        "**Vocabulary (`stalled`):** Context (`although prices fell...`) shows `stalled` means **slowed down / stopped progressing**, not *sold out*.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          'अनुच्छेद: *"Even though urban libraries across Nepal digitized over 40,000 manuscripts, weekday visitor numbers doubled after community clubs launched evening storytelling circles for elders and students."* — यसबाट कुन निष्कर्ष (**Inference**) सही साबित हुन्छ?',
        ),
      ],
      en: [
        p(
          'Passage: *"Even though urban libraries across Nepal digitized over 40,000 manuscripts, weekday visitor numbers doubled after community clubs launched evening storytelling circles for elders and students."* — Which **inference** is best supported?',
        ),
      ],
      options: [
        opt(
          "A",
          "डिजिटल अभिलेख भए पनि सामुदायिक अन्तरक्रिया कार्यक्रमले भौतिक पुस्तकालय आगमन बढाउन मद्दत गर्‍यो",
          "Community-led interactive programming helped increase physical library attendance alongside digitization",
        ),
        opt(
          "B",
          "डिजिटाइजेसनले गर्दा नै सबै पाठक पुस्तकालय जान पूर्णतः बन्द भए",
          "Digitization completely stopped people from ever visiting libraries",
        ),
        opt(
          "C",
          "नेपालका सबै ४०,००० पाण्डुलिपिहरू केटाकेटीहरूले मात्र लेखेका हुन्",
          "All 40,000 digitized manuscripts were written exclusively by school children",
        ),
        opt(
          "D",
          "साँझको कथा वाचन कार्यक्रमले पुस्तकालय बन्द गर्ने निर्णय गरायो",
          "Evening storytelling forced urban libraries to close permanently",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "पाठले स्पष्ट रूपमा आगन्तुक संख्या **दोब्बर (doubled)** भएको उल्लेख गरेको छ, बन्द भएको होइन।",
            en: "The passage explicitly states physical visitor numbers *doubled*.",
          },
          C: {
            ne: "पाण्डुलिपि कसले लेखेको हो भन्ने कुरा पाठमा कतै उल्लेख छैन (अपुष्ट अनुमान)।",
            en: "Authorship of the manuscripts is never mentioned.",
          },
          D: {
            ne: "कार्यक्रमले आगन्तुक संख्या बढाएको छ, पुस्तकालय बन्द गराएको होइन।",
            en: "Storytelling circles coincided with doubled attendance, not library closure.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-nep-sahitya",
    code: "c11-nep-t8-bodh-sankshepikaran-anuchhed-lekhan-neb11",
    titleNe: "NEB कक्षा ११ नेपाली: अपठित बोध, बुँदा टिपोट र एक–तिहाइ सारांश लेखन (Sankshepikaran)",
    titleEn: "NEB Class 11 Nepali: Unseen Comprehension, Note-Making & One-Third Precis (Sankshepikaran)",
    prefix: "NEB 11 Nepali 8: Comprehension & Precis",
    lessonNe: [
      p(
        "NEB कक्षा ११ र १२ दुवै नेपाली परीक्षामा **अनुच्छेद बोध (Comprehension)** सँगै **बुँदा टिपोट (Note-Making)** र **एक–तिहाइ सारांश लेखन (One-Third Precis / संक्षेपीकरण)** अनिवार्य उच्च-अङ्क खण्ड हो! थोरै शब्दमा मूल भाव नछुटाई लेख्ने कला यसमा सिकाइन्छ।",
      ),
      m(
        "\\text{Target Precis Length} = \\frac{\\text{Total Words in Given Passage}}{3} \\quad (\\pm 5\\text{ words tolerance})",
      ),
      table(
        ["सारांश लेखनका ४ चरण", "के गर्ने?", "बच्नुपर्ने गल्ती"],
        [
          [
            "**१. शब्द गणना र तीन भाग**",
            "अनुच्छेदका कुल शब्द गनी ३ ले भाग गर्नुहोस् (जस्तै १८० शब्द -> लक्ष्य **६० शब्द**)",
            "धेरै लामो (१/२) वा अति छोटो (१/४) नबनाउनुहोस्",
          ],
          [
            "**२. सटीक शीर्षक (Title)**",
            "मूल अनुच्छेद सुहाउँदो **२–४ शब्दको आकर्षक शीर्षक** माथि बीचमा लेख्नुहोस्",
            "शीर्षक लेख्न बिर्सनु वा पूरा वाक्य शीर्षकमा राख्नु",
          ],
          [
            "**३. बुँदा र मुख्य भाव छनोट**",
            "उदाहरण, उखान, दोहोरिएका कुरा र विशेषण सजावट हटाएर मुख्य विचार मात्र टिप्नुहोस्",
            "आफ्नै तर्फबाट बाहिरी विचार वा आलोचना नथप्नुहोस्!",
          ],
          [
            "**४. एउटै अनुच्छेद र शब्द सङ्ख्या**",
            "तेस्रो पुरुष (Third Person) मा कसिलो **१ अनुच्छेद** लेखी तल कोष्ठकमा कुल/सारांश शब्द सङ्ख्या दिनुहोस्",
            "मौलिक अनुच्छेदका लामा हरफ जस्ताको तस्तै नसार्नुहोस्",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "One of the most reliable scoring sections in NEB Nepali (Grades 11 & 12) and Loksewa written papers is **Sankshepikaran (One-Third Precis Writing)** paired with **Bullet-Point Note-Making (`बुँदा टिपोट`)**.",
      ),
      m("\\text{Target Word Count} = \\frac{\\text{Original Word Count}}{3}"),
      table(
        ["Checklist Item", "Standard Convention", "Why Marks Are Deducted"],
        [
          [
            "**Heading (`शीर्षक`)**",
            "Centered concise 2–5 word noun phrase reflecting the central theme",
            "Missing heading or writing a full verb sentence as title",
          ],
          [
            "**One Paragraph Only**",
            "Never split a one-third summary into multiple paragraphs",
            "Drafting multiple disjointed mini-paragraphs",
          ],
          [
            "**Concise Paraphrase**",
            "Condense lists/examples (e.g., *apples, bananas, mangoes* -> *fruits*) into compact formal Nepali",
            "Lifting verbatim sentences from the prompt",
          ],
          [
            "**Word Count Footer**",
            "End cleanly with: `(मूल अनुच्छेद शब्द: ..., सारांश शब्द: ...)`",
            "Skipping word count verification box",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**बुँदा टिपोट (Note-Making) लेख्दा `गर्नु / हुनु / पर्नु / छ` ध्यान दिनुहोस्:**\nबुँदा सधैँ **समापिका क्रिया बिनाको संक्षिप्त वाक्यांश (उदाहरण: `• शिक्षा र सीपमूलक प्रविधिको विस्तारमा जोड दिइएको`)** वा अति संक्षिप्त असमापिका ढाँचामा लेखिँदा सफा, व्यवस्थित र आकर्षक देखिन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Compression Trick for Word Budgets:**\nReplace lengthy multi-word descriptions with compact single-word **Samas or Tatsam** terms (e.g., *'जो कहिल्यै मर्दैन'* -> *'अमर'*; *'अति धेरै पानी परेर आएको क्षति'* -> *'अतिवृष्टि क्षति'*).",
      ),
    ],
    exampleNe: [
      p("**नमुना:** ९० शब्दको अनुच्छेदलाई **३० शब्द** मा संक्षेपीकरण (Title + 1 Paragraph) कसरी गरिन्छ हेर्नुहोस्:"),
      step(
        1,
        "**दिइएको मूल सार (९० शब्द):** पहाड र तराईमा कृषि प्रणाली र युवाको बसाइँसराइ, प्रविधिको कमी, सिँचाइ अभाव र स्थानीय उत्पादनलाई बजारसँग जोड्दा समृद्धि आउने विषय छ।",
      ),
      step(2, "**शीर्षक:** `नेपालमा आधुनिक कृषि र समृद्धि`"),
      step(
        3,
        "**एक–तिहाइ सारांश (~३० शब्द):** *परम्परागत खेती, सिँचाइ अभाव र युवा पलायनका कारण नेपालको कृषि कमजोर बनेको छ। आधुनिक प्रविधि, सिँचाइ र बजार पहुँच सुनिश्चित गर्न सके स्वदेशमै रोजगारी सिर्जना भई आर्थिक समृद्धि हासिल गर्न सकिन्छ।* (`मूल शब्द: ९०, सारांश शब्द: ३०`)",
      ),
    ],
    exampleEn: [
      p(
        "**Calculation Check:** A passage contains **156 words**. Compute the acceptable target word range for its NEB one-third precis (`संक्षेपीकरण`).",
      ),
      step(1, "Ideal exact third $= 156 \\div 3 = \\mathbf{52\\text{ words}}$."),
      step(
        2,
        "Keep your final summary strictly within **47 to 57 words** (`52 ± 5`), include a 3-word centered title, and state both word counts cleanly below.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "NEB नेपाली परीक्षामा दिइएको अपठित अनुच्छेदमा जम्मा **१८० शब्द** छन् भने मानक **एक–तिहाइ संक्षेपीकरण (One-Third Summary)** को लक्ष्य शब्द सङ्ख्या कति हुनुपर्छ?",
        ),
      ],
      en: [
        p(
          "An unseen passage in an NEB Nepali exam contains **180 words**. What is the exact target word count for a standard **one-third summary (`संक्षेपीकरण`)**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 60,
        tolerance: 0,
        unit: "words",
        explanation: {
          ne: [p("एक–तिहाइ संक्षेपीकरण सूत्र: $180 \\div 3 = \\mathbf{60\\text{ शब्द}}$।")],
          en: [p("One-third summary target: $180 \\div 3 = \\mathbf{60\\text{ words}}$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-comp-c-web",
    code: "c11-comp-t9-c-structures-unions-file-handling-intro",
    titleNe: "NEB कक्षा ११ कम्प्युटर: C मा Structure, Union र File Handling (fopen/fprintf/fclose)",
    titleEn: "NEB Class 11 Computer: C Structures vs Unions & File Handling Essentials",
    prefix: "NEB 11 Computer 9: C Structs & File Intro",
    lessonNe: [
      p(
        "C भाषामा Array ले *समान* डेटा प्रकार (जस्तै केवल `int`) मात्र एकैसाथ राख्छ; तर विद्यार्थीको `roll (int)`, `name (char[])` र `gpa (float)` जस्ता **फरक प्रकारका डेटा** एकै इकाइमा समेट्न **`struct`** प्रयोग हुन्छ! साथै प्रोग्राम बन्द भएपछि पनि डेटा डिस्कमा सुरक्षित राख्न **`FILE *` File Handling** चाहिन्छ।",
      ),
      table(
        ["C अवधारणा", "सिन्ट्याक्स र मेमोरी व्यवहार", "महत्त्वपूर्ण परीक्षा उदाहरण"],
        [
          [
            "**`struct` (Structure)**",
            "सबै सदस्यका लागि **छुट्टाछुट्टै मेमोरी** (`Size >= Sum of members`)",
            "`struct Student { int roll; char name[30]; float gpa; };`",
          ],
          [
            "**`union` (Union)**",
            "सबै सदस्यले **एउटै मेमोरी साझा** गर्छन् (`Size = Largest member`); एक पटकमा १ मात्र सदस्य सक्रिय",
            "`union Data { int i; float f; };` (मेमोरी बचतका लागि)",
          ],
          [
            "**Dot `.` vs Arrow `->`**",
            "Normal struct variable मा `.` (`s.roll`); Pointer struct मा `->` (`ptr->roll`)",
            '`scanf("%d", &s[i].roll);`',
          ],
          [
            "**`fopen` Modes**",
            '`"r"` (पढ्न — नभए NULL), `"w"` (नयाँ लेख्न/पुरानो मेटाउन), `"a"` (पछाडि थप्न/Append)',
            '`FILE *fp = fopen("records.txt", "a");` ... `fclose(fp);`',
          ],
        ],
      ),
      m(
        "\\text{Size}(\\texttt{struct}) \\ge \\sum \\text{sizeof}(\\text{members}), \\qquad \\text{Size}(\\texttt{union}) = \\max \\text{sizeof}(\\text{member})",
      ),
    ],
    lessonEn: [
      p(
        "While C arrays store homogeneous values, a **`struct`** bundles heterogeneous fields (like `roll`, `name`, and `marks`) into a single user-defined record type, a **`union`** lets fields overlay the exact same memory bytes, and **C File I/O (`FILE *`, `fopen`, `fprintf`/`fscanf`, `fclose`)** persists data to disk.",
      ),
      table(
        ["Feature", "`struct` vs `union` / Mode Detail", "Board Exam Notes"],
        [
          [
            "**Memory Allocation**",
            "`struct` allocates independent storage per member; `union` allocates **max(member sizes)**",
            "Modifying one `union` member overwrites the others!",
          ],
          [
            '**File Mode `"w"` vs `"a"`**',
            '`"w"` creates file or **truncates existing file to 0 bytes**; `"a"` preserves history and **appends** at EOF',
            'Never open a log file with `"w"` when you want to keep prior entries',
          ],
          [
            "**Closing Files**",
            "Always call `fclose(fp)` before `return 0;`",
            "Flushes memory output buffers to disk and prevents file handle leaks",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        '**`"w"` Mode को खतरा र Semicolon `;` नभुल्नुहोस्!**\n१) `struct Student { ... };` को बन्द `{ }` पछि **अर्धविराम (`;`) अनिवार्य** हुन्छ। २) पहिले नै डेटा भएको फाइललाई `"w"` मोडमा खोल्दा पुरानो सम्पूर्ण डेटा **तुरुन्तै मेटिन्छ** — थप्नका लागि सधैँ **`"a"` (Append)** प्रयोग गर्नुहोस्!',
      ),
    ],
    noteEn: [
      callout(
        "tip",
        '**Check `if (fp == NULL)` After Every `fopen()`:**\nOpening a missing file in `"r"` mode returns `NULL` rather than creating it; dereferencing a `NULL` file pointer with `fscanf(fp, ...)` immediately crashes the C program!',
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** मानौँ एउटा 64-bit वा 32-bit प्रणालीमा `int` = 4 bytes र `char code[20]` = 20 bytes छ। `struct Book { int id; char code[20]; };` र `union Tag { int id; char code[20]; };` को न्यूनतम मेमोरी आकार तुलना गर्नुहोस् (alignment बाहेक)।",
      ),
      step(1, "**`struct Book`:** दुवै सदस्य एकसाथ रहने भएकाले कुल आकार = $4 + 20 = \\mathbf{24\\text{ bytes}}$।"),
      step(
        2,
        "**`union Tag`:** सबै सदस्यले एउटै मेमोरी साझा गर्ने भएकाले आकार = $\\max(4, 20) = \\mathbf{20\\text{ bytes}}$।",
      ),
    ],
    exampleEn: [
      p(
        '**Code Trace:** `FILE *fp = fopen("marks.txt", "a");` — what happens if `marks.txt` already contains 5 student rows?',
      ),
      step(
        1,
        'Because mode is **`"a"` (append)**, C keeps all 5 existing rows intact and positions the write cursor at the **end of the file**.',
      ),
      step(2, "New output via `fprintf(fp, ...)` appends cleanly as row 6+ when followed by `fclose(fp)`."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "C भाषामा पहिले नै छात्रवृत्तिका रेकर्डहरू भएको `data.txt` फाइलको **पुरानो डेटा नमेटाईकन** अन्त्यमा नयाँ विद्यार्थी थप्न `fopen()` मा कुन मोड प्रयोग गर्नुपर्छ?",
        ),
      ],
      en: [
        p(
          "In C file handling, which `fopen()` mode adds new student records at the end of an existing `data.txt` **without erasing its previous contents**?",
        ),
      ],
      options: [
        opt("A", '`"a"` (Append mode)', '`"a"` (Append mode)'),
        opt("B", '`"w"` (Write mode)', '`"w"` (Write mode)'),
        opt("C", '`"r"` (Read-only mode)', '`"r"` (Read-only mode)'),
        opt("D", '`"x"` (Clear memory)', '`"x"` (Clear memory)'),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: '`"w"` मोडले अवस्थित फाइलको पुरानो सबै डेटा मेटाएर (Truncate) शून्यबाट लेख्छ।',
            en: '`"w"` overwrites and wipes the existing file contents.',
          },
          C: {
            ne: '`"r"` केवल पढ्न (Read-only) को लागि हो, यसले लेख्न दिँदैन।',
            en: '`"r"` opens strictly for reading, not appending.',
          },
          D: {
            ne: '`"x"` C89/99 मा मानक `fopen` लेखन मोड होइन।',
            en: '`"x"` is not a standard standalone append mode in ISO C99.',
          },
        }),
      },
    },
  },
];

/**
 * Wave 20 (Part B) — 3 NEB Class 12 topics (English Research/Synthesis, Nepali Essay/Argumentation, Computer OOP & JS Events).
 */
export const NEB12_WAVE20_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c12-eng-board",
    code: "c12-eng-t8-academic-research-report-citation-synthesis",
    titleNe: "NEB कक्षा १२ अंग्रेजी: Academic Research Report, Paraphrasing र APA/MLA Citation",
    titleEn: "NEB Class 12 Writing: Academic Research Reports, Synthesis & Avoiding Plagiarism",
    prefix: "NEB 12 English 8: Research Report & Synthesis",
    lessonNe: [
      p(
        "NEB कक्षा १२ र स्नातक (Bachelor) स्तरको उच्च शिक्षामा केवल निबन्ध होइन, तथ्य र तथ्याङ्कमा आधारित **Formal Research / Investigation Report**, दुई स्रोत मिलाएर लेखिने **Synthesis**, र **बौद्धिक चोरी (Plagiarism) बाट बच्ने Citation** सीप अनिवार्य हुन्छ!",
      ),
      table(
        ["रिपोर्ट / लेखन खण्ड", "के समेटिनुपर्छ?", "उदाहरण वाक्य शैली"],
        [
          [
            "**1. Report Title & Introduction**",
            "Terms of Reference (कसले, किन र कहिले प्रतिवेदन तयार पार्‍यो)",
            "*This report investigates plastic waste management in Ward 4 as commissioned on...*",
          ],
          [
            "**2. Findings (तथ्य/निष्कर्ष)**",
            "सर्वेक्षण सङ्ख्या, अवलोकन र उप–शीर्षकहरू (Passive Objective Tone)",
            "*Of the 120 households surveyed, 68% reported...*",
          ],
          [
            "**3. Conclusion & Recommendations**",
            "तथ्यबाट निस्केको सार र व्यवहारिक **कार्यान्वयन बुँदा (`should / must`)**",
            "*It is recommended that the municipality install segregated bins...*",
          ],
          [
            "**4. Quote vs Paraphrase + Citation**",
            'अर्काको विचार जस्ताको तस्तै (`"..."`) वा **आफ्नै शब्दमा सार (Paraphrase)** लेखी लेखक/वर्ष (`(Adhikari, 2025)`) उल्लेख गर्नु',
            "स्रोत नखुलाई कपी गर्दा **Plagiarism** मानिन्छ!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Grade 12 academic literacy and university readiness rely on **Investigation Reports**, **Source Synthesis** (connecting evidence across multiple texts rather than summarizing sequentially), and **Ethical Citation (APA/MLA)** to avoid **Plagiarism**.",
      ),
      table(
        ["Academic Skill", "Best Practice", "Common Trap"],
        [
          [
            "**Investigation Report Layout**",
            "Title -> Introduction / Purpose -> Procedure -> Key Findings (numbered bullets) -> Conclusion & Recommendations",
            "Writing emotional personal opinion (`I feel angry`) instead of formal data findings",
          ],
          [
            "**Paraphrasing Properly**",
            "Keep technical terms (`photosynthesis`, `%`), change both **vocabulary AND sentence grammar**, and **still cite the source**",
            "Changing only 2 words (`patchwriting`) or omitting citation after paraphrasing",
          ],
          [
            "**Synthesis Signal Verbs**",
            "`According to...`, `Similarly, ... corroborates`, `Conversely, ... challenges this view`",
            "Writing separate isolated mini-summaries without connecting them",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**'मैले त शब्द बदलेर (Paraphrase) लेखेँ, अब Citation चाहिँदैन नि?' — गलत!**\nअर्काको अनुसन्धान तथ्य वा सिद्धान्तलाई आफ्नै शब्दमा लेख्दा पनि विचारको श्रेय दिनु अनिवार्य हुन्छ, नत्र बिना सन्दर्भ-सूची प्रयोग गरिएको सामग्री **Plagiarism** मा गनिन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Keep Investigation Report Headings Crystal Clear:**\nUse clear numbered sections (`1. Terms of Reference`, `2. Methodology`, `3. Findings`, `4. Conclusion`, `5. Recommendations`) and write Findings objectively (`It was observed that...`).",
      ),
    ],
    exampleNe: [
      p(
        '**नमुना:** *"Daily sleep under 6 hours sharply reduces memory consolidation in adolescents." (Sharma, 2024)* लाई सटीक **Paraphrase + Citation** गर्नुहोस्।',
      ),
      step(
        1,
        "**गलत (Patchwriting):** *Daily sleeping under 6 hours drops memory consolidation in youths.* (शब्द थोरै मात्र बदलेर citation छुट्यो)।",
      ),
      step(
        2,
        "**शुद्ध (Paraphrase + Citation):** *Teenagers who consistently rest fewer than six hours per night struggle to retain newly learned material (Sharma, 2024).*",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Write one synthesis sentence connecting Author A (argues digital tablets cut paper waste) and Author B (warns device e-waste and eye fatigue rise).",
      ),
      step(
        1,
        "*Synthesis sentence:* **While** Author A highlights how tablets curb deforestation by replacing printed handouts, Author B counters that shorter hardware lifespans generate toxic electronic waste.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "यदि तपाईंले अर्को लेखकको अनुसन्धान तथ्याङ्कलाई **आफ्नै शब्दमा Paraphrase** गरी Academic Report मा राख्नुभयो तर मूल लेखकको नाम र वर्ष (**Citation**) उल्लेख गर्नुभएन भने के हुन्छ?",
        ),
      ],
      en: [
        p(
          "If you rewrite another researcher's statistical finding in your **own words (paraphrase)** inside an academic report **without citing the original author**, how is it classified?",
        ),
      ],
      options: [
        opt(
          "A",
          "बौद्धिक चोरी (Plagiarism — विचार अर्काको भएकाले Citation अनिवार्य छ)",
          "Plagiarism — ideas and data still require an in-text citation",
        ),
        opt("B", "पूर्णतः मौलिक अनुसन्धान (Original primary discovery)", "Completely original primary discovery"),
        opt("C", "व्याकरणिक अशुद्धि मात्र", "Only a spelling mistake"),
        opt("D", "स्वीकार्य निष्कर्ष (Recommendations format)", "Standard citation-free recommendation"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "शब्द बदल्दैमा अर्काको डेटा वा तर्क तपाईंको मौलिक खोज बन्दैन।",
            en: "Changing wording never turns someone else's research finding into your own discovery.",
          },
          C: {
            ne: "यो स्रोत लुकाउने शैक्षिक नैतिकता (Academic Integrity) सम्बन्धी गम्भीर त्रुटि हो।",
            en: "Omitting attribution is an academic integrity issue, not mere punctuation.",
          },
          D: {
            ne: "Recommendations सँगै स्रोतको सन्दर्भ खुलाउनु अनिवार्य हुन्छ।",
            en: "Supporting claims in reports still require proper attribution.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-nep-board",
    code: "c12-nep-t8-nibandha-shaili-tarkik-lekhan-board-neb12",
    titleNe: "NEB कक्षा १२ नेपाली: निबन्ध लेखन (आत्मपरक र वस्तुपरक) र तार्किक अनुच्छेद संरचना",
    titleEn: "NEB Class 12 Nepali Composition: Reflective vs Argumentative Essays & Coherence",
    prefix: "NEB 12 Nepali 8: Board Essay & Argumentation",
    lessonNe: [
      p(
        "NEB कक्षा १२ नेपालीमा लामा प्रश्नहरूमध्ये सबैभन्दा उच्च अङ्क भार **निबन्ध लेखन (Essay Writing)** मा हुन्छ। निबन्ध विषयवस्तुको प्रकृतिअनुसार **वस्तुपरक (विचारात्मक / वर्णनात्मक / तार्किक)** र **आत्मपरक (निजात्मक / अनुभूतिप्रधान)** गरी दुई मुख्य शैलीमा लेखिन्छ।",
      ),
      table(
        ["निबन्धको अङ्ग", "कुल शब्दको अनुपात", "के लेख्ने?"],
        [
          [
            "**१. आदि भाग (भूमिका / परिचय)**",
            "~१५–२०%",
            "विषयको परिभाषा, सूक्ति/तथ्य वा प्रभावशाली प्रश्नबाट पाठक तान्ने सुरुवात",
          ],
          [
            "**२. मध्य भाग (मुख्य विषय–विस्तार)**",
            "~६०–७०%",
            "३–४ अनुच्छेदमा कारण, नेपालको सन्दर्भ, सकारात्मक–नकारात्मक पक्ष, र व्यवहारिक समाधान",
          ],
          [
            "**३. अन्त्य भाग (उपसंहार / निष्कर्ष)**",
            "~१५%",
            "मुख्य विचारको समेटी, सकारात्मक आशावादी सन्देश र भविष्यको मार्गचित्र",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Full-length **Nepali Essays (`निबन्ध`)** in NEB Grade 12 evaluate thematic depth, cohesive paragraph linking (`यसर्थ, अर्कोतर्फ, यद्यपि, निष्कर्षमा`), idiomatic diction, and balanced structure across **Introduction -> Body Paragraphs -> Persuasive Conclusion**.",
      ),
      table(
        ["Essay Style", "Tone & Perspective", "Sample NEB Topic"],
        [
          [
            "**आत्मपरक (Reflective/Personal)**",
            "First-person (`म / मेरो अनुभूति`), poetic imagery, emotional depth",
            "*मेरो जन्मभूमिप्रतिको प्रेम* / *पुस्तकालयमा बितेको एउटा साँझ*",
          ],
          [
            "**वस्तुपरक / विचारात्मक (Objective/Argumentative)**",
            "Third-person (`नेपाल, समाज, युवा`), statistics, logical cause–effect analysis",
            "*नेपालमा डिजिटल साक्षरता* / *विदेश पलायन र स्वदेशमै अवसर*",
          ],
          [
            "**निर्णायक Cohesive Markers**",
            "Smooth connectors linking paragraphs logically",
            "`सर्वप्रथम, यसका साथै, तथापि, अर्कोतर्फ, अन्ततः`",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**निबन्धमा अनुच्छेद विभाजन र उखान–सूक्ति जादु:**\nकहिल्यै एउटै ३ पेज लामो अनुच्छेद नलेख्नुहोस्! प्रत्येक नयाँ विचारका लागि नयाँ अनुच्छेद फेर्नुहोस् र सन्दर्भ सुहाउँदो एउटा **संस्कृत/नेपाली सूक्ति वा उखान** (*जस्तै 'जननी जन्मभूमिश्च स्वर्गादपि गरीयसी'*) राख्नाले भाषाको स्तर उचालिन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "note",
        "**Match Style to Prompt:**\nNever force rigid government statistics into a poetic **आत्मपरक** prompt, and never write vague emotional guesses inside a data-oriented **वस्तुपरक** prompt!",
      ),
    ],
    exampleNe: [
      p("**नमुना रूपरेखा (`नेपालमा पर्यटन प्रवर्द्धन` — विचारात्मक निबन्ध):**"),
      step(1, "**भूमिका:** 'अतिथि देवो भव' को नेपाली संस्कार र हिमाल–तराई भौगोलिक विविधता।"),
      step(
        2,
        "**मुख्य भाग:** आर्थिक महत्व (विदेशी मुद्रा, रोजगारी), चुनौती (सडक/हवाई पूर्वाधार, प्रवर्द्धन कमी), र समाधान (होमस्टे, इको–टुरिजम, डिजिटल मार्केटिङ)।",
      ),
      step(3, "**निष्कर्ष:** सुरक्षित र दिगो पर्यटनले मात्र 'समृद्ध नेपाल' निर्माणमा दीर्घकालीन योगदान दिन सक्छ।"),
    ],
    exampleEn: [
      p(
        "**Paragraph Coherence:** Link *'Youth migration drains skilled hands'* + *'Local startups can retain graduates'* using a Nepali logical connector.",
      ),
      step(
        1,
        "*Connected form:* युवा जनशक्ति पलायनले स्वदेशी उत्पादन कमजोर बनाएको छ; **तथापि** प्रविधि र कृषि उद्यममा लगानी बढाउन सके स्वदेशमै रोजगारी सिर्जना गर्न सकिन्छ।",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "*'विदेश पलायनभन्दा स्वदेशमै सीपमूलक उद्यमशीलता उत्तम विकल्प हो'* — यस तर्कपूर्ण र तथ्यमा आधारित निबन्ध कुन शैलीमा लेख्नु सर्वोत्तम हुन्छ?",
        ),
      ],
      en: [
        p(
          "Which essay style and perspective best suits the NEB Grade 12 prompt *'विदेश पलायनभन्दा स्वदेशमै सीपमूलक उद्यमशीलता उत्तम विकल्प हो'* (Skill-based entrepreneurship at home over foreign out-migration)?",
        ),
      ],
      options: [
        opt(
          "A",
          "वस्तुपरक / विचारात्मक शैली (तथ्य, कारण–प्रभाव र समाधानमा केन्द्रित तेस्रो पुरुष)",
          "Objective/Argumentative style (`वस्तुपरक/विचारात्मक`) focusing on facts, causes, and solutions",
        ),
        opt("B", "केवल कथा र दन्त्यकथा मात्र लेख्ने शैली", "Pure fairytale fiction without any social reasoning"),
        opt(
          "C",
          "कुनै अनुच्छेद र शीर्षक नराखी एउटै हरफमा लेख्ने टिपोट",
          "One unbroken run-on note with no heading or paragraphs",
        ),
        opt("D", "केवल व्याकरणका कारक चिह्नको सूची मात्र", "Only listing grammatical Vibhakti markers"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "आर्थिक–सामाजिक विषयवस्तुमा काल्पनिक दन्त्यकथा होइन, वास्तविक तथ्य र तार्किक विश्लेषण चाहिन्छ।",
            en: "Socio-economic topics require factual reasoning rather than fiction.",
          },
          C: {
            ne: "अनुच्छेद र शीर्षक बिनाको लेखनले संरचनात्मक अङ्क गुमाउँछ।",
            en: "Lack of title and paragraph organization drops structural marks sharply.",
          },
          D: {
            ne: "यो रचनात्मक निबन्ध हो, व्याकरण तालिका होइन।",
            en: "An essay asks for connected prose argumentation, not grammar lists.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-comp-c-oop",
    code: "c12-comp-t9-oop-classes-inheritance-polymorphism-js",
    titleNe: "NEB कक्षा १२ कम्प्युटर: OOP (Encapsulation, Inheritance, Polymorphism) र JavaScript Events",
    titleEn: "NEB Class 12 Computer: OOP Four Pillars (Class/Inheritance/Polymorphism) & JS DOM Events",
    prefix: "NEB 12 Computer 9: OOP & JS Event Handling",
    lessonNe: [
      p(
        "NEB कक्षा १२ कम्प्युटर विज्ञानमा प्रक्रियागत प्रोग्रामिङ (C) बाट आधुनिक **Object-Oriented Programming (OOP)** तर्फको यात्रा र क्लाइन्ट–साइड अन्तरक्रियात्मक **JavaScript DOM Event Handling (`onclick`, `addEventListener`, Form Validation)** अनिवार्य खण्ड हुन्!",
      ),
      table(
        ["OOP को ४ प्रमुख स्तम्भ", "सरल परिभाषा", "वास्तविक/कोड उदाहरण"],
        [
          [
            "**1. Encapsulation**",
            "डेटा (Attributes) र मेथडलाई एउटै **Class** भित्र बन्दी राखी `private` डेटा सुरक्षित गर्नु",
            "बैंक खाताको `balance` सीधै नबदली `deposit()` बाट मात्र बदल्नु",
          ],
          [
            "**2. Abstraction**",
            "जटिल आन्तरिक कार्यान्वयन लुकाएर केवल आवश्यक इन्टरफेस देखाउनु",
            "कार चलाउँदा इन्जिनको भित्री पिस्टन नदेखीकन केवल Brake/Accelerator प्रयोग गर्नु",
          ],
          [
            "**3. Inheritance (`extends`)**",
            "अभिभावक (**Parent/Base**) क्लासका गुण र मेथड सन्तान (**Child/Derived**) क्लासले स्वतः पाउनु",
            "`class Student extends Person` (कोड पुनः प्रयोग / Reusability)",
          ],
          [
            "**4. Polymorphism**",
            "एउटै मेथड नाम (`draw()` वा `area()`) ले फरक Object मा फरक काम गर्नु",
            "**Method Overriding** (Runtime) र Method Overloading",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Modern software engineering on the NEB Class 12 syllabus builds upon two core skills: **Object-Oriented Programming (OOP)**—organizing code into reusable **Classes & Objects** via the **4 Pillars**—and client-side **JavaScript DOM Events & Form Validation** (`e.preventDefault()`, regex checks, live DOM feedback).",
      ),
      table(
        ["OOP / JS Concept", "Core Idea", "Code Pattern"],
        [
          [
            "**Class vs Object**",
            "Class = blueprint/template; Object = concrete memory instance built with `new`",
            '`const u = new User("Sita");`',
          ],
          [
            "**Inheritance & Polymorphism**",
            "Child class inherits parent behavior (`extends`/`super`) and overrides methods cleanly",
            "`Dog.speak()` returns `Woof`, `Cat.speak()` returns `Meow`",
          ],
          [
            "**JS Event Listeners**",
            '`element.addEventListener("submit", (e) => { ... })` keeps HTML & JS cleanly separated',
            "`e.preventDefault()` stops instant page reload when validation fails!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**JavaScript Form Validation मा `event.preventDefault()` को जादु:**\nHTML `<form>` मा Submit बटन थिच्दा फारम खाली भए पनि पेज तुरुन्तै Reload भइदिन्छ! तर JavaScript ले इमेल वा पासवर्ड गलत फेला पारेमा **`event.preventDefault()`** चलाएर पेज Reload रोकिन्छ र प्रयोगकर्तालाई तुरुन्तै त्रुटि सन्देश देखाइन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Encapsulation Security Advantage:**\nKeep sensitive fields private (`#balance`) and expose validated setter/action methods (`withdraw(amt)`) so negative balances can never slip in anywhere in the codebase.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** OOP मा `Vehicle` क्लासबाट `ElectricBus` क्लास बनाउनुहोस् र JS मा खाली नाम पठाउन रोक्ने Submit जाँच देखाउनुहोस्।",
      ),
      step(
        1,
        "`class Vehicle { start() { ... } }` अनि `class ElectricBus extends Vehicle { start() { return 'Silent battery start'; } }` -> **Inheritance + Method Overriding (Polymorphism)**।",
      ),
      step(
        2,
        "JS मा: `if (nameInput.value.trim() === '') { event.preventDefault(); alert('नाम अनिवार्य छ!'); }`।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Contrast `Encapsulation` and `Inheritance` cleanly and show why `input.value.trim()` beats `input.value` in JS validation.",
      ),
      step(
        1,
        "**Encapsulation** hides internal data fields inside a class behind safe methods; **Inheritance** creates specialized subclasses reusing parent logic.",
      ),
      step(
        2,
        '`.trim()` strips leading/trailing whitespace so submitting `"   "` (3 blank spaces) doesn\'t bypass a required-field check!',
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "OOP मा अभिभावक (**Parent/Super**) क्लासको गुण र मेथडहरूलाई सन्तान (**Child/Sub**) क्लासले पुनः प्रयोग गर्न र विस्तार गर्न सक्ने विशेषतालाई के भनिन्छ?",
        ),
      ],
      en: [
        p(
          "Which OOP pillar allows a Child (subclass) to reuse and extend attributes and methods defined on a Parent (superclass)?",
        ),
      ],
      options: [
        opt("A", "Inheritance (उत्तराधिकार)", "Inheritance"),
        opt("B", "Compilation Linking", "Compilation Linking"),
        opt("C", "Global Variable Overwrite", "Global Variable Overwrite"),
        opt("D", "SQL Table Truncation", "SQL Table Truncation"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "Linking कम्पाइलरको चरण हो, OOP को सिद्धान्त होइन।",
            en: "Linking is a build/compiler step, not an OOP pillar.",
          },
          C: {
            ne: "Global variables ले Encapsulation र सुरक्षा कमजोर पार्छन्।",
            en: "Global mutable state opposes OOP encapsulation.",
          },
          D: {
            ne: "`TRUNCATE` डेटाबेस तालिका खाली गर्ने SQL कमान्ड हो।",
            en: "Truncation belongs to SQL databases.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 20 (Part C) — 4 Nepal Entrance, Loksewa & Practical Citizen Skills topics.
 */
export const ENTRANCE_WAVE20_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t12-nepal-current-affairs-budget-fiscal-federalism",
    titleNe: "लोकसेवा GK १२: नेपालको बजेट प्रक्रिया, वित्तीय सङ्घीयता र ४ प्रकारका अनुदान (Grants)",
    titleEn: "Loksewa GK 12: Nepal Budget Cycle, Jestha 15 Date & 4 Constitutional Fiscal Grants",
    prefix: "Loksewa GK 12: Nepal Budget & Fiscal Federalism",
    lessonNe: [
      p(
        "नेपालको संविधान २०७२ को भाग १० (**धारा ११९**) अनुसार अर्थमन्त्रीले हरेक वर्ष **जेठ १५ गते (Jestha 15)** सङ्घीय संसद्‌को दुवै सदनको संयुक्त बैठकमा वार्षिक राजस्व र व्ययको अनुमान (**बजेट**) पेश गर्नुपर्ने संवैधानिक बाध्यता छ — लोकसेवा, नायब सुब्बा र खरिदारमा बजेट मिति, घाटा वित्त र ४ प्रकारका अनुदानबाट बारम्बार प्रश्न आउँछन्!",
      ),
      table(
        ["वित्तीय सङ्घीयता / बजेट तथ्य", "संवैधानिक मिति / निकाय", "मुख्य विवरण"],
        [
          [
            "**बजेट पेश मिति (संवैधानिक)**",
            "**जेठ १५** (सङ्घीय); **असार १** (प्रदेश); **असार १०** (स्थानीय तह)",
            "राजनीतिक अस्थिरतामा पनि विकास बजेट समयमै पास होस् भनी संविधानमै मिति तोकिएको",
          ],
          [
            "**सञ्चित कोष (Consolidated Fund)**",
            "धारा ११६ — सरकारको सम्पूर्ण राजस्व जम्मा हुने मूल कोष",
            "संसद्को स्वीकृति (विनियोजन ऐन) बिना सञ्चित कोषबाट रकम झिक्न पाइँदैन!",
          ],
          [
            "**आकस्मिक कोष (Contingency Fund)**",
            "धारा १२४ — विपद् र आकस्मिक खर्चका लागि",
            "पछि विनियोजन ऐनबाट शोधभर्ना गरिन्छ",
          ],
          [
            "**राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग (NNRFC)**",
            "संवैधानिक आयोग (धारा २५०–२५१)",
            "सङ्घ, प्रदेश र स्थानीय तहबीच **राजस्व बाँडफाँड र अनुदान सूत्र** सिफारिस गर्छ",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "In **Loksewa Public Administration & Economics GK**, **Nepal's Budget & Fiscal Federalism** is high-yield: Article 119 locks Federal Budget Day at **Jestha 15**, followed by Provincial budgets (**Ashar 1**) and Local budgets (**Ashar 10**), while NNRFC guides **4 intergovernmental fiscal transfers**.",
      ),
      table(
        ["4 Constitutional Grants (अनुदान)", "Purpose & Flexibility", "Loksewa Distinction"],
        [
          [
            "**1. Fiscal Equalization (वित्तीय समानीकरण)**",
            "Unconditional block grant bridging poorer provinces/local bodies based on expenditure need & revenue capacity",
            "Most autonomous grant for local priorities",
          ],
          [
            "**2. Conditional Grant (सशर्त अनुदान)**",
            "Earmarked for national flagship priorities (e.g., school teacher salaries, health posts)",
            "Strictly tied to specified programs; unspent returns to centre",
          ],
          [
            "**3. Matching / Complementary (समपूरक)**",
            "Joint co-funding infrastructure projects between federal & provincial/local levels",
            "Requires cost-sharing match by local government",
          ],
          [
            "**4. Special Grant (विशेष अनुदान)**",
            "Targeted upliftment for disadvantaged regions, food security, or strategic innovation",
            "Short-to-medium targeted intervention",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**बजेट मिति याद राख्ने १५-१-१० सूत्र (Loksewa Gold!):**\n**जेठ १५** = सङ्घीय बजेट -> **असार १** = ७ प्रदेशको बजेट -> **असार १०** = ७५३ स्थानीय तहको बजेट -> **साउन १** = नेपालको आर्थिक वर्ष (Fiscal Year) सुरु!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Revenue Sharing (VAT & Internal Excise Formula):**\nUnder Nepal's Intergovernmental Fiscal Arrangement Act 2074, domestic VAT & Excise revenue goes **70% Federal, 15% Provincial, and 15% Local**!",
      ),
    ],
    exampleNe: [
      p(
        "**अभ्यास:** यदि स्थानीय तहले केन्द्रबाट कुनै शर्त नलागीकन गरिबी, जनसंख्या र क्षेत्रफल सूत्रका आधारमा पाउने अनुदान कुन हो, र **साउन १** देखि सुरु हुने आर्थिक वर्ष कहिले अन्त्य हुन्छ?",
      ),
      step(
        1,
        "जनसंख्या, क्षेत्रफल, HDI र न्यून आय सूत्रमा आधारित स्वतन्त्र अनुदान **वित्तीय समानीकरण अनुदान (Fiscal Equalization Grant)** हो।",
      ),
      step(2, "नेपालको आर्थिक वर्ष **साउन १** मा सुरु भई अर्को वर्ष **असार मसान्त (असार ३१/३२)** मा समाप्त हुन्छ।"),
    ],
    exampleEn: [
      p(
        "**Loksewa Quick Drill:** Pair the 3 government tiers with their statutory budget tabling deadlines.",
      ),
      step(
        1,
        "**Federal:** Jestha 15 (`जेठ १५`) -> **Provincial (7):** Ashar 1 (`असार १`) -> **Local (753):** Ashar 10 (`असार १०`).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "**नेपालको संविधान २०७२ को धारा ११९** अनुसार सङ्घीय सरकारको आगामी आर्थिक वर्षको वार्षिक बजेट हरेक वर्ष कुन निश्चित मितिमा संसद्‌मा पेश गर्नुपर्छ?",
        ),
      ],
      en: [
        p(
          "Under **Article 119** of the **Constitution of Nepal 2072**, on which fixed Nepali calendar date must the Federal Budget be presented to Parliament each year?",
        ),
      ],
      options: [
        opt("A", "जेठ १५ गते (Jestha 15)", "Jestha 15"),
        opt("B", "साउन १ गते (Shrawan 1)", "Shrawan 1"),
        opt("C", "असार १ गते (Ashar 1)", "Ashar 1"),
        opt("D", "चैत ३० गते (Chaitra 30)", "Chaitra 30"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "साउन १ आर्थिक वर्ष सुरु हुने र बजेट कार्यान्वयन हुने दिन हो।",
            en: "Shrawan 1 marks the start of the Fiscal Year for execution, not tabling.",
          },
          C: {
            ne: "असार १ प्रदेश सरकारले बजेट पेश गर्ने मिति हो।",
            en: "Ashar 1 is the statutory deadline for Provincial budgets.",
          },
          D: {
            ne: "चैत मसान्त बजेट पेश गर्ने मिति होइन।",
            en: "Chaitra 30 has no constitutional budget tabling role.",
          },
        }),
      },
    },
  },
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t13-nepal-rivers-peaks-national-parks-ramsar",
    titleNe: "लोकसेवा GK १३: नेपालका प्रमुख नदी प्रणाली, १२ राष्ट्रिय निकुञ्ज र १० रामसार (Ramsar) क्षेत्र",
    titleEn: "Loksewa GK 13: Nepal River Systems, 12 National Parks, 10 Ramsar Wetlands & UNESCO Sites",
    prefix: "Loksewa GK 13: Rivers, Parks & Ramsar Sites",
    lessonNe: [
      p(
        "नेपालको भूगोल खण्डबाट लोकसेवा, सेना/प्रहरी अधिकृत र शिक्षक सेवा आयोगमा **३ प्रमुख नदी प्रणाली (कोसी, गण्डकी, कर्णाली)**, **१२ राष्ट्रिय निकुञ्ज (National Parks)**, र **१० रामसार सिमसार क्षेत्र (Ramsar Wetlands)** बाट प्रत्येक वर्ष शतप्रतिशत प्रश्न आउँछन्!",
      ),
      table(
        ["प्रमुख नदी प्रणाली", "७ सहायक नदी र मुख्य विशेषता", "सबैभन्दा ठूलो / लामो तथ्य"],
        [
          [
            "**१. सप्तकोसी (पूर्व)**",
            "अरुण, तमोर, सुनकोसी, दुधकोसी, तामाकोसी, लिखु, इन्द्रावती",
            "नेपालको **सबैभन्दा ठूलो नदी प्रणाली** (प्रवाह क्षेत्रका आधारमा)",
          ],
          [
            "**२. सप्तगण्डकी (मध्य)**",
            "कालीगण्डकी, बूढीगण्डकी, सेती, मादी, मर्स्याङ्दी, दरौंदी, त्रिशूली",
            "शालिग्राम पाइने = **कालीगण्डकी**; सबैभन्दा गहिरो गल्छी = **अन्धगल्छी**",
          ],
          [
            "**३. कर्णाली (पश्चिम)**",
            "हुम्ला कर्णाली, मुगु कर्णाली, तिला, बुढीगंगा, सेती, भेरी, सानो भेरी",
            "नेपालको **सबैभन्दा लामो नदी** (**५०७ km**)!",
          ],
        ],
      ),
      table(
        ["संरक्षित क्षेत्र / रामसार तथ्य", "नेपाली कीर्तिमान / स्थान", "सन् / स्थापना तथ्य"],
        [
          [
            "**१२ राष्ट्रिय निकुञ्ज**",
            "पहिलो: **चितवन राष्ट्रिय निकुञ्ज**; सबैभन्दा ठूलो: **शे–फोक्सुन्डो (३,५५५ वर्ग कि.मि.)**; सबैभन्दा सानो: **रारा (१०६ वर्ग कि.मि.)**",
            "कान्छो निकुञ्ज: **पर्सा** र **शुक्लाफाँटा** (२०७३ मा स्तरोन्नति, पर्सा पछिल्लो)",
          ],
          [
            "**१० रामसार क्षेत्र (Ramsar)**",
            "पहिलो: **कोशी टप्पु** (१९८७); सबैभन्दा उच्च: **गोक्यो ताल** (४,७००–५,०००m); **पोखराका ९ ताल** (फेवा, बेगनास, रूपा आदि)",
            "विश्व सिमसार दिवस: **फेब्रुअरी २**",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Nepal geography questions across Loksewa and competitive exams consistently test **3 major snow-fed river basins**, **12 National Parks**, **10 Ramsar Wetlands**, and **UNESCO World Heritage sites**.",
      ),
      table(
        ["Geography Milestone", "Record Holder in Nepal", "Critical Exam Numbers"],
        [
          [
            "**Largest vs Longest River**",
            "**Koshi** (largest drainage/discharge) vs **Karnali** (longest)",
            "Karnali length inside Nepal = **507 km**",
          ],
          [
            "**Oldest / Largest / Smallest NP**",
            "**Chitwan** (first, 1973) / **Shey-Phoksundo** (largest) / **Rara** (smallest)",
            "**12 National Parks** total; Shey-Phoksundo = **3,555 sq km**, Rara = **106 sq km**",
          ],
          [
            "**First vs Highest Ramsar Site**",
            "**Koshi Tappu** (1987) / **Gokyo & Associated Lakes** (4,700–5,000m)",
            "**10 Ramsar sites** total (including Lake Cluster of Pokhara Valley in 2016)",
          ],
          [
            "**UNESCO Heritage Sites (4 Entries)**",
            "2 Cultural (**Kathmandu Valley 7 zones, Lumbini**) + 2 Natural (**Sagarmatha, Chitwan**)",
            "Chitwan listed 1984; Lumbini 1997; Sagarmatha & Kathmandu Valley 1979",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**रारा र शे–फोक्सुन्डो तालको उचाइ–कीर्तिमान नझुक्किनुहोस्:**\nनेपालको **सबैभन्दा ठूलो ताल रारा ताल** (मुगु, २,९९० मि.) हो र **सबैभन्दा गहिरो ताल शे–फोक्सुन्डो** (डोल्पा, ~१४५/६५० मि. विवादरहित गहिरो कीर्तिमान) हो; विश्वकै उच्चमध्येको **तिलिचो ताल** (मनाङ, ४,९१९ मि.) मा अवस्थित छ!",
      ),
    ],
    noteEn: [
      callout(
        "note",
        "**7 Tributaries Memory Aid (`कोसी` East):**\nSaptakoshi includes **Sunkoshi, Tamakoshi, Dudhkoshi, Indrawati, Likhu, Arun, and Tamor**—note that **Arun** originates in Tibet (`तिब्बत`) before carving the deep Arun Valley.",
      ),
    ],
    exampleNe: [
      p(
        "**अभ्यास:** नेपालका ४ विश्व सम्पदा क्षेत्रमध्ये प्राकृतिक सम्पदा (Natural UNESCO Sites) कुन–कुन हुन् र सबैभन्दा सानो राष्ट्रिय निकुञ्ज कुन हो?",
      ),
      step(1, "प्राकृतिक सम्पदा २ वटा: **सगरमाथा राष्ट्रिय निकुञ्ज (१९७९)** र **चितवन राष्ट्रिय निकुञ्ज (१९८४)**।"),
      step(2, "सबैभन्दा सानो राष्ट्रिय निकुञ्ज **रारा राष्ट्रिय निकुञ्ज (१०६ वर्ग कि.मि.)** हो।"),
    ],
    exampleEn: [
      p(
        "**Quick Elimination:** Match the 3 river records: Deepest river = *Narayani/Gandaki*, Largest system = *Koshi*, Longest single river in Nepal = *Karnali (507 km)*.",
      ),
      step(
        1,
        "Check park superlatives: First = **Chitwan (2030 BS / 1973 AD)**; Largest = **Shey-Phoksundo**; Smallest = **Rara**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "नेपालका १२ राष्ट्रिय निकुञ्जमध्ये क्षेत्रफलका आधारमा **सबैभन्दा ठूलो** र **सबैभन्दा सानो** राष्ट्रिय निकुञ्जको सही जोडी कुन हो?",
        ),
      ],
      en: [
        p(
          "Among Nepal's 12 National Parks, which pair correctly names the **largest** and the **smallest** park by area, respectively?",
        ),
      ],
      options: [
        opt(
          "A",
          "शे–फोक्सुन्डो (सबैभन्दा ठूलो) र रारा (सबैभन्दा सानो)",
          "Shey-Phoksundo (Largest) and Rara (Smallest)",
        ),
        opt("B", "चितवन (सबैभन्दा ठूलो) र बर्दिया (सबैभन्दा सानो)", "Chitwan (Largest) and Bardiya (Smallest)"),
        opt(
          "C",
          "लाङटाङ (सबैभन्दा ठूलो) र सगरमाथा (सबैभन्दा सानो)",
          "Langtang (Largest) and Sagarmatha (Smallest)",
        ),
        opt(
          "D",
          "शुक्लाफाँटा (सबैभन्दा ठूलो) र मकालु बरुण (सबैभन्दा सानो)",
          "Shuklaphanta (Largest) and Makalu Barun (Smallest)",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "चितवन नेपालको पहिलो (सबैभन्दा पुरानो) निकुञ्ज हो, सबैभन्दा ठूलो होइन।",
            en: "Chitwan is Nepal's oldest/first national park, not the largest.",
          },
          C: {
            ne: "लाङटाङ र सगरमाथा दुवै मध्यम आकारका हिमाली निकुञ्ज हुन्।",
            en: "Langtang (~1,710 sq km) and Sagarmatha (~1,148 sq km) are neither the largest nor smallest.",
          },
          D: {
            ne: "मकालु बरुण ठूलो निकुञ्ज (~१,५०० वर्ग कि.मि.) हो र शुक्लाफाँटा ३०५ वर्ग कि.मि. छ।",
            en: "Makalu Barun is large (1,500 sq km), whereas Rara at 106 sq km is the smallest.",
          },
        }),
      },
    },
  },
  {
    parentCode: "ent-ioe-cee-core",
    code: "ent-ioe-t11-calculus-shortcuts-integration-limits-lhopital",
    titleNe: "IOE / Entrance ११: Limits (L'Hopital), Definite Integral ट्रिक्स र King Property",
    titleEn: "IOE Engineering 11: L'Hopital Limits, Definite Integral Symmetry & 10-Second MCQ Shortcuts",
    prefix: "IOE/CEE 11: L'Hopital & Integration Shortcuts",
    lessonNe: [
      p(
        "IOE प्रवेश परीक्षामा एउटा Calculus प्रश्न हल गर्न ५०–६० सेकेन्ड मात्र पाइन्छ! लामो Substitution गर्नुको सट्टा **L'Hopital's Rule** ($\\frac{0}{0}$ वा $\\frac{\\infty}{\\infty}$ रूप), **King Property** ($\\int_a^b f(x)dx = \\int_a^b f(a+b-x)dx$), र **Odd/Even Symmetry** ले ८०% प्रश्न १० सेकेन्डमै मिलाउँछन्!",
      ),
      m(
        "\\int_{-a}^{a} f(x)\\,dx = \\begin{cases} 0 & \\text{if } f(-x) = -f(x)\\ (\\text{Odd}) \\\\ 2\\int_{0}^{a} f(x)\\,dx & \\text{if } f(-x) = f(x)\\ (\\text{Even}) \\end{cases}",
      ),
      table(
        ["Entrance Shortcut नियम", "सूत्र / ट्रिक", "१०-सेकेन्ड उदाहरण"],
        [
          [
            "**1. $1^\\infty$ Limit Shortcut**",
            "$\\lim_{x\\to a} f(x)^{g(x)} = e^{\\lim (f(x)-1)g(x)}$",
            "$\\lim_{x\\to\\infty} (1 + \\frac{k}{x})^{mx} = e^{km}$",
          ],
          [
            "**2. King Property (Definite)**",
            "$\\int_0^a \\frac{\\sqrt{x}}{\\sqrt{x} + \\sqrt{a-x}}\\,dx = \\mathbf{\\frac{a}{2}}$",
            "$\\int_0^{\\pi/2} \\frac{\\sin^n x}{\\sin^n x + \\cos^n x}\\,dx = \\mathbf{\\frac{\\pi}{4}}$ (सधैँ! $n$ जे सुकै होस्!)",
          ],
          [
            "**3. Cancellation Integral**",
            "$\\int e^x [f(x) + f'(x)]\\,dx = e^x f(x) + C$",
            "$\\int e^x (\\sin x + \\cos x)\\,dx = e^x \\sin x + C$",
          ],
          [
            "**4. L'Hopital ($0/0$ वा $\\infty/\\infty$)**",
            "अंश र हर अलग–अलग Derivative ($\\frac{f'(x)}{g'(x)}$) निकाल्नुहोस्",
            "$\\lim_{x\\to 0} \\frac{e^{3x}-1}{x} = \\frac{3e^0}{1} = 3$",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "With ~60 seconds per MCQ in the **IOE Engineering Entrance**, brute-force integration loses precious time. Mastering **Exponent $1^\\infty$ limits**, **King's Definite Integral Symmetry (`P-4`)**, **Odd/Even Bounds**, and **Cancellation Integrals $\\int e^x(f+f')\\,dx$** delivers instant 10-second answers.",
      ),
      m(
        "I = \\int_a^b \\frac{f(x)}{f(x) + f(a+b-x)}\\,dx \\implies 2I = \\int_a^b 1\\,dx \\implies I = \\frac{b - a}{2}",
      ),
      table(
        ["Pattern Recognition", "Instant Formula", "Classic IOE Benchmark"],
        [
          [
            "$\\lim_{x\\to 0} \\frac{1 - \\cos ax}{x^2}$",
            "$= \\frac{a^2}{2}$ (Taylor: $\\cos\\theta \\approx 1 - \\theta^2/2$)",
            "$\\lim_{x\\to 0}\\frac{1-\\cos 4x}{x^2} = \\frac{16}{2} = 8$",
          ],
          [
            "$\\lim_{n\\to\\infty} \\left(1 + \\frac{a}{n}\\right)^{bn}$",
            "$= e^{ab}$",
            "$\\lim_{x\\to\\infty}(1 - 2/x)^{3x} = e^{-6}$",
          ],
          [
            "$\\int_{-a}^a \\text{Odd}\\,dx$",
            "Instant **$0$** (verify symmetric limits $-a$ to $+a$!)",
            "$\\int_{-\\pi/2}^{\\pi/2} x^3 \\cos x\\,dx = 0$ (`odd * even = odd`)",
          ],
          [
            "$\\int e^x [f(x) + f'(x)]\\,dx$",
            "$e^x f(x) + C$",
            "$\\int e^x(\\tan x + \\sec^2 x)\\,dx = e^x\\tan x + C$",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**L'Hopital's Rule मा Quotient Rule नलगाउनुहोस्!**\nविद्यार्थीले झुक्किएर $\\frac{f}{g}$ को पूरा Quotient Rule लगाउँछन् — L'Hopital मा अंश $f'(x)$ र हर $g'(x)$ **छुट्टाछुट्टै** अवकलन गरिन्छ, र त्यो केवल $\\frac{0}{0}$ वा $\\frac{\\infty}{\\infty}$ रूप आउँदा मात्र मान्य हुन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**King's Fraction Identity Saves 90 Seconds:**\nWhenever you spot $\\int_a^b \\frac{g(x)}{g(x) + g(a+b-x)}\\,dx$ (whether $\\sin^5 x$, $\\sqrt{x}$, or $e^x$), do NOT expand trig identities—the integral ALWAYS equals **$\\frac{b-a}{2}$**!",
      ),
    ],
    exampleNe: [
      p("**IOE नमुना:** $\\int_{-2}^{2} \\left(x^5 + 3x^3 - 7x + 4\\right)\\,dx$ को मान १० सेकेन्डमा निकाल्नुहोस्।"),
      step(
        1,
        "सीमा $-2$ देखि $+2$ सममित (Symmetric) छ! Odd घात पदहरू $x^5, 3x^3, -7x$ को समाकलन शून्य ($0$) हुन्छ।",
      ),
      step(
        2,
        "केवल Even पद $+4$ बाँकी रह्यो: $\\int_{-2}^{2} 4\\,dx = 2 \\int_0^2 4\\,dx = 4 \\times (2 - (-2)) = \\mathbf{16}$!",
      ),
    ],
    exampleEn: [
      p("**Quick Calculation:** Evaluate $\\lim_{x\\to 0} \\frac{\\sin 5x - 3x}{\\tan 2x}$."),
      step(
        1,
        "Substitution gives $0/0$. Apply L'Hopital separately to numerator and denominator: $\\lim_{x\\to 0} \\frac{5\\cos 5x - 3}{2\\sec^2 2x}$.",
      ),
      step(2, "Plug in $x = 0$: $\\frac{5(1) - 3}{2(1)} = \\frac{2}{2} = \\mathbf{1}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "Definite Integral को Odd/Even Symmetry प्रयोग गरी $\\int_{-3}^{3} \\left(x^7 + 5x^3 + 2\\right)\\,dx$ को मान निकाल्नुहोस्।",
        ),
      ],
      en: [
        p(
          "Using definite integral symmetry on $[-3, 3]$, evaluate $\\int_{-3}^{3} \\left(x^7 + 5x^3 + 2\\right)\\,dx$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 12,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$x^7$ र $5x^3$ Odd फलन भएकाले $\\int_{-3}^{3}(x^7 + 5x^3)\\,dx = 0$। केवल अचर $2$ को समाकलन $= 2 \\times [3 - (-3)] = 2 \\times 6 = \\mathbf{12}$।",
            ),
          ],
          en: [
            p(
              "Since $x^7$ and $5x^3$ are odd functions on $[-3, 3]$, their integral vanishes ($0$), leaving $\\int_{-3}^{3} 2\\,dx = 2 \\times 6 = \\mathbf{12}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-life-core",
    code: "ent-life-t12-nepal-pan-tax-nepse-demat-meroshare-guide",
    titleNe: "नेपाल व्यवहारिक ज्ञान १२: PAN दर्ता, आयकर स्ल्याब, Demat, MeroShare र IPO आवेदन",
    titleEn:
      "Nepal Practical Skills 12: Personal PAN, Income Tax Basics, Demat, C-ASBA & MeroShare IPO Guide",
    prefix: "Nepal Practical 12: PAN, Tax, Demat & MeroShare",
    lessonNe: [
      p(
        "नेपालमा पहिलो जागिर सुरु गर्दा, बैंकमा १० लाखभन्दा माथि कारोबार गर्दा वा सेयर बजार (**NEPSE / IPO**) मा लगानी गर्न चाहँदा **व्यक्तिगत PAN (Permanent Account Number)**, **Demat खाता**, **C-ASBA CRN नम्बर**, र **MeroShare** प्रणालीको व्यावहारिक ज्ञान प्रत्येक नेपाली युवा र विद्यार्थीलाई नभई हुँदैन!",
      ),
      table(
        ["प्रणाली / कागजात", "यो के हो र कहाँबाट लिने?", "मुख्य सुरक्षा र व्यावहारिक नियम"],
        [
          [
            "**1. Personal PAN (स्थायी लेखा नम्बर)**",
            "**आन्तरिक राजस्व विभाग (IRD)** पोर्टल (`ird.gov.np`) बाट अनलाइन फारम भरी नजिकको कर कार्यालयबाट निःशुल्क",
            "१% सामाजिक सुरक्षा कर वा तलब TDS दाखिला गर्न **PAN अनिवार्य** छ (नागरिकता वा राष्ट्रिय परिचयपत्र चाहिन्छ)",
          ],
          [
            "**2. Demat Account & MeroShare**",
            "तपाईंले किनेका सेयर विद्युतीय रूपमा राख्ने डिजिटल खाता (नजिकको **बैंक/ब्रोकर DP** मार्फत)",
            "**CDSC** द्वारा सञ्चालित; वार्षिक नवीकरण शुल्क (~रु. १००–१५०) समयमै तिर्नुपर्छ",
          ],
          [
            "**3. CRN (C-ASBA Registration)**",
            "आफ्नै बैंक खाताबाट IPO रकम रोक्का (**Hold/Block**) गर्ने अनुमति नम्बर",
            "IPO पर्‍यो भने मात्र पैसा काटिन्छ; नपरेको रकम बैंक खातामै फुकुवा हुन्छ!",
          ],
          [
            "**4. Primary IPO vs Secondary NEPSE**",
            "**IPO** (प्रत्यक्ष रु. १०० अंकित मूल्यमा आवेदन) vs **TMS** ब्रोकर खाताबाट सेकेन्डरी खरिद–बिक्री",
            "सेयरमा नाफा हुँदा **CGT** (अल्पकालीन ७.५% vs दीर्घकालीन १ वर्षमाथि ५%) लाग्छ",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Stepping into adulthood, freelancing, salaried work, or investing in Nepal requires four practical citizen accounts: a **Personal PAN** (for tax compliance/TDS), a **Bank Account + CRN** (for C-ASBA), a **Demat + MeroShare** account (for IPOs via CDSC), and disciplined financial protection against scams.",
      ),
      table(
        ["Account / ID", "Issuing Body & Cost", "Key Fact Every Citizen Should Know"],
        [
          [
            "**Personal PAN**",
            "Inland Revenue Department (**IRD**) — **Free** via citizenship/NID",
            "Tracks salary **TDS**, freelance tax, and bank interest withholding cleanly under your tax ID",
          ],
          [
            "**Demat Account**",
            "Licensed Bank / Capital / Broker **Depository Participant (DP)**",
            "Holds dematerialized NEPSE shares electronically; links directly to your **BOID (16 digits)**",
          ],
          [
            "**CRN via Bank**",
            "Your own commercial bank branch or mobile banking **C-ASBA** request",
            "Required to apply for IPOs on **MeroShare**; blocks application money safely in your bank",
          ],
          [
            "**Capital Gains Tax (CGT)**",
            "Deducted automatically on profitable NEPSE stock sales by broker/CDSC",
            "Individual rates in Nepal favor holding (>365 days = **5%** vs short-term **7.5%**)",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "warning",
        "**बैंकिङ र MeroShare सुरक्षा सावधानी:**\nकहिल्यै कसैको नाममा **१ जनाको नागरिकताबाट २ वटा IPO (बैंक खाता दोहोर्‍याएर)** नहाल्नुहोस् — एउटै **BOID** वा दोहोरो आवेदन परे तुरुन्तै **Invalid** हुन्छ! त्यस्तै सामाजिक सुरक्षा कोष (**SSF**) वा आयकर स्ल्याबमा कर योग्य रकम छ भने समयमै **PAN TDS प्रमाणित** चेक गर्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**First Job Salary Slip — Why 1% Social Security / Basic Tax Appears:**\nEven inside the first zero/1% tax slab in Nepal, salaried employees need a **Personal PAN** so employers file monthly e-TDS (`ETDS`) against your exact PAN ID rather than leaving uncredited anonymous deductions.",
      ),
    ],
    exampleNe: [
      p("**व्यवहारिक चरण:** कलेज विद्यार्थीले **रु. १,००० मा १० कित्ता IPO** भर्न चाहँदा के–के क्रममा गर्नुपर्छ?"),
      step(
        1,
        "बचत बैंक खाता खोल्नुहोस् र त्यहीँबाट **Demat + MeroShare** खोली **१६ अङ्कको BOID** तथा **CRN नम्बर** लिनुहोस्।",
      ),
      step(
        2,
        "`meroshare.cdsc.com.np` लग-इन -> **My ASBA -> Apply for Issue** -> कित्ता (जस्तै १० कित्ता) र Bank Account छानी **CRN** तथा **४-अङ्कको Transaction PIN** राखी Confirm गर्नुहोस्!",
      ),
    ],
    exampleEn: [
      p(
        "**Profit & CGT Calculation:** An investor buys 50 shares at Rs 400 (Rs 20,000) and sells 6 months later for Rs 30,000 net of brokerage. Which individual CGT rate applies to the Rs 10,000 gain?",
      ),
      step(
        1,
        "Holding period is **6 months (< 1 year / 365 days)** -> Short-term individual CGT rate (**7.5%**) applies.",
      ),
      step(
        2,
        "Tax deducted $= 7.5\\% \\text{ of } \\text{Rs } 10,000 = \\mathbf{\\text{Rs } 750}$ (longer than 365 days drops to 5% = Rs 500).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "नेपालमा बैंक खाताबाटै सुरक्षित रूपमा **MeroShare** मार्फत **IPO** आवेदन दिँदा आवेदकको रकम सीधै अर्को खातामा नपठाई आफ्नै बैंक खातामा रोक्का (**Block/Hold**) गर्न आवश्यक पर्ने बैंक अनुमोदित नम्बर कुन हो?",
        ),
      ],
      en: [
        p(
          "When applying for an **IPO via MeroShare** in Nepal using C-ASBA, which bank-issued registration number authorizes your bank to safely **block/hold funds** inside your own account?",
        ),
      ],
      options: [
        opt("A", "CRN (C-ASBA Registration Number)", "CRN (C-ASBA Registration Number)"),
        opt("B", "ATM CVV2 Code", "ATM CVV2 Code"),
        opt("C", "Passport Visa Number", "Passport Visa Number"),
        opt("D", "IMEI Mobile Serial Number", "IMEI Mobile Serial Number"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "CVV2 एटीएम कार्डको गोप्य सुरक्षा नम्बर हो, कहिल्यै साझेदारी वा C-ASBA आवेदनमा प्रयोग हुँदैन।",
            en: "CVV2 is a private payment card code, never used for C-ASBA IPOs.",
          },
          C: {
            ne: "IPO भर्न राहदानी होइन, नागरिकता/बैंक C-ASBA CRN चाहिन्छ।",
            en: "Passport visa numbers have no role in MeroShare C-ASBA.",
          },
          D: {
            ne: "IMEI मोबाइल फोनको हार्डवेयर सिरियल नम्बर हो।",
            en: "IMEI is a phone hardware identifier.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 20 (Part D) — 4 SEE Grade 10 topics (QBASIC SUB/FUNCTION & File Handling, Modern History, Climate/Disasters, Cooperatives/SDGs).
 */
export const SEE_WAVE20_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "comp-3-2-modular",
    code: "see-comp-t3-qbasic-sub-function-file-handling-programs",
    titleNe: "SEE कम्प्युटर विज्ञान: QBASIC मा SUB, FUNCTION र File Handling (OUTPUT/INPUT/APPEND)",
    titleEn: "SEE Grade 10 Computer: QBASIC Modular Programming (SUB vs FUNCTION) & Sequential Files",
    prefix: "SEE Computer 3: QBASIC SUB, FUNCTION & Files",
    lessonNe: [
      p(
        "SEE कक्षा १० कम्प्युटर विज्ञानमा प्रोग्रामिङ खण्डबाट १५ अङ्कको प्रश्न आउँछ — जसमा ठूला प्रोग्रामलाई साना भागमा बाँड्न **`SUB ... END SUB`** र **`FUNCTION ... END FUNCTION`**, अनि डेटा सुरक्षित राख्न **Sequential Data File Handling (`OPEN ... FOR OUTPUT / INPUT / APPEND`)** अनिवार्य रूपमा सोधिन्छन्!",
      ),
      table(
        ["QBASIC संरचना / मोड", "मुख्य नियम र सिन्ट्याक्स", "कति बेला प्रयोग गर्ने?"],
        [
          [
            "**`SUB ... END SUB`**",
            "`CALL Area(l, b)` बाट बोलाइन्छ; मान सीधै नाममा फर्काउँदैन",
            "आफैँ स्क्रिनमा नतिजा Print गर्ने वा बहु–मान `ByRef` बदल्ने मोड्युल",
          ],
          [
            "**`FUNCTION ... END FUNCTION`**",
            "नाममै मान फर्काउँछ (`Area = l * b`) र `CALL` बिना नै `PRINT Area(5, 3)` वा `x = Area(5, 3)` मा चल्छ",
            "जब एकल मान (Single Return Value) गणना गरी फर्काउनु छ",
          ],
          [
            '**`OPEN "emp.dat" FOR OUTPUT AS #1`**',
            "नयाँ फाइल बनाउँछ (पहिले छ भने मेटाउँछ); लेख्न `WRITE #1, n$, sal`",
            "शून्यबाट रेकर्ड फाइल सिर्जना गर्न",
          ],
          [
            "**`FOR INPUT AS #1`** vs **`FOR APPEND AS #1`**",
            "`INPUT #1` ले फाइल पढ्छ (`WHILE NOT EOF(1)`); `APPEND` ले पुरानो नमेटाई अन्त्यमा थप्छ",
            "रेकर्ड खोज्न/प्रिन्ट गर्न `INPUT`, नयाँ विद्यार्थी थप्न **`APPEND`**!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**SEE Grade 10 Computer Science Unit 3.2** tests **Modular Programming in QBASIC** (`SUB` procedures vs `FUNCTION` procedures, formal vs actual parameters, `ByRef` vs `ByVal`) and **Sequential File Handling** (`OPEN`, `WRITE #`, `INPUT #`, `EOF(1)`, `CLOSE #1`).",
      ),
      table(
        ["QBASIC Keyword / Statement", "Core Exam Distinction", "Syntax Example"],
        [
          [
            "**`DECLARE SUB` vs `DECLARE FUNCTION`**",
            "Top-of-file forward prototype declarations before main logic",
            "`DECLARE FUNCTION Fact (N)`",
          ],
          [
            "**Returning Value**",
            "`SUB` has no direct return value (`CALL Sum(a, b)`); `FUNCTION` assigns return value to function's own name",
            "`Sum = A + B` inside `FUNCTION Sum(A, B)`",
          ],
          [
            "**`EOF(1)` Loop Guard**",
            "`WHILE NOT EOF(1)` reads lines safely until End-Of-File without `Input past end of file` error",
            "`INPUT #1, n$, cls%, gpa`",
          ],
          [
            "**`KILL` vs `NAME ... AS`**",
            '`KILL "old.dat"` deletes file; `NAME "a.dat" AS "b.dat"` renames it',
            "Frequently tested 1-mark QBASIC commands",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**SEE विद्यार्थीले गर्ने ३ साना तर महँगा QBASIC गल्ती:**\n१) **`FUNCTION`** बोलाउँदा कहिल्यै `CALL` नलेख्नुहोस् (`CALL` केवल **`SUB`** मा मात्र लाग्छ)! २) फाइल पढ्दा **`WHILE NOT EOF(1)`** नछुटाउनुहोस् र अन्त्यमा **`CLOSE #1`** अनिवार्य लेख्नुहोस्! ३) `SHARED` नलेखेको स्थानीय रिएबल अन्य मोड्युलमा देखिँदैन।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Pass by Value (`(x)`) vs Reference (`x`) in QBASIC:**\nInside `CALL Show(a)`, `a` is passed **By Reference** (callee modifies original `a`), whereas wrapping in parentheses **`CALL Show((a))`** forces **Pass by Value** so `a` stays unchanged in caller!",
      ),
    ],
    exampleNe: [
      p(
        "**SEE ४-अङ्क नमुना:** `FOR INPUT` र `EOF(1)` प्रयोग गरी `student.dat` बाट `marks >= 80` भएका विद्यार्थी मात्र देखाउने कोड बुझ्नुहोस्:",
      ),
      step(1, '`OPEN "student.dat" FOR INPUT AS #1` -> फाइल पढ्न खोलियो।'),
      step(
        2,
        "`WHILE NOT EOF(1)` -> भित्र `INPUT #1, n$, c%, m` -> `IF m >= 80 THEN PRINT n$, c%, m` -> `WEND`।",
      ),
      step(3, "अन्त्यमा **`CLOSE #1`** र `END`। (फाइलमा `APPEND` गर्नु परे `OPEN ... FOR APPEND AS #1` राखिन्छ!)"),
    ],
    exampleEn: [
      p(
        "**Code Trace:** `DECLARE FUNCTION Square(N) : CLS : PRINT Square(6) : END` with `FUNCTION Square(N) : Square = N * N : END FUNCTION`.",
      ),
      step(1, "`Square(6)` passes `N = 6` to the `FUNCTION` procedure (no `CALL` keyword)."),
      step(2, "`Square = 6 * 6` returns **`36`** cleanly to `PRINT`."),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("QBASIC मा **`SUB` र `FUNCTION`** बीचको मुख्य प्राविधिक भिन्नता तलकामध्ये कुन हो?")],
      en: [
        p(
          "In QBASIC modular programming, what is the key difference between a **`SUB`** procedure and a **`FUNCTION`** procedure?",
        ),
      ],
      options: [
        opt(
          "A",
          "`FUNCTION` ले आफ्नो नाममार्फत सिधै मान (Return Value) फर्काउँछ र `CALL` बिना प्रयोग हुन्छ; `SUB` लाई `CALL` चाहिन्छ र सिधै मान फर्काउँदैन",
          "`FUNCTION` returns a single value through its name without `CALL`, whereas `SUB` does not return a direct value and is invoked with `CALL`",
        ),
        opt(
          "B",
          "`SUB` ले मात्र फाइल खोल्न सक्छ, `FUNCTION` ले गणितीय हिसाब गर्दैन",
          "Only `SUB` can open files while `FUNCTION` cannot calculate math",
        ),
        opt("C", "`FUNCTION` भित्र कुनै Argument पठाउन मिल्दैन", "`FUNCTION` cannot accept parameters"),
        opt("D", "दुवै एउटै हुन् र सधैँ `CALL` लेखेर मात्र बोलाउनुपर्छ", "Both are identical and both require `CALL`"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "`FUNCTION` विशेष गरी गणितीय वा तार्किक मान गणना गरी फर्काउन नै प्रयोग हुन्छ।",
            en: "Calculating and returning computed math/string values is `FUNCTION`'s exact purpose.",
          },
          C: {
            ne: "दुवै `SUB` र `FUNCTION` ले Formal Parameters लिन सक्छन्।",
            en: "Both `SUB` and `FUNCTION` accept argument lists.",
          },
          D: {
            ne: "`FUNCTION` मा `CALL` लेख्दा Syntax Error आउँछ।",
            en: "Using `CALL` on a QBASIC `FUNCTION` is invalid syntax.",
          },
        }),
      },
    },
  },
  {
    parentCode: "soc-07-our-past",
    code: "see-soc-t3-nepal-modern-history-2007-2046-2062-timeline",
    titleNe: "SEE सामाजिक अध्ययन: आधुनिक नेपालको इतिहास (राणा शासन अन्त्य २००७, २०४६ र २०६२/६३ जनआन्दोलन)",
    titleEn: "SEE Social Studies 3: Modern Nepal History (1951 Revolution, Panchayat, 1990 & 2006 Democracy)",
    prefix: "SEE Social 3: Modern Nepal History Timeline",
    lessonNe: [
      p(
        "नेपालको आधुनिक राजनीतिक इतिहासले १०४ वर्षे जहानियाँ राणा शासन (**वि.सं. १९०३–२००७**) को अन्त्यदेखि **२०४६ को जनआन्दोलन**, **२०६२/६३ को दोस्रो जनआन्दोलन** र **२०६५ जेठ १५ मा सङ्घीय लोकतान्त्रिक गणतन्त्र** स्थापनासम्मको महत्त्वपूर्ण कालक्रम समेट्छ!",
      ),
      table(
        ["ऐतिहासिक मिति (BS / AD)", "प्रमुख ऐतिहासिक घटना", "SEE परीक्षाको मुख्य तथ्य"],
        [
          [
            "**१९०३ असोज २** (१८४६ ई.)",
            "कोत पर्व (Kot Massacre)",
            "जङ्गबहादुर राणाले १०४ वर्षे **राणा शासन** को जग बसालेको",
          ],
          [
            "**२००७ फागुन ७** (१९५१ ई.)",
            "**प्रजातन्त्र स्थापना** (राणा शासन अन्त्य)",
            "**दिल्ली सम्झौता** पछि त्रिभुवन, कांग्रेस र राणाबीच संयुक्त सरकार (अन्तिम राणा प्र.म. मोहनशमशेर)",
          ],
          [
            "**२०१७ पुस १**",
            "राजा महेन्द्रद्वारा निर्वाचित संसद् भङ्ग र **पञ्चायती व्यवस्था** सुरु",
            "प्रथम जननिर्वाचित प्र.म. **बी.पी. कोइराला** पदच्युत; ३० वर्षे दलविहीन पञ्चायत",
          ],
          [
            "**२०४६ फागुन ७ – चैत २६**",
            "**जनआन्दोलन I** -> बहुदलीय प्रजातन्त्र पुनःस्थापना",
            "कृष्णप्रसाद भट्टराई अन्तरिम प्र.म.; **२०४७ कात्तिक २३** मा संविधान जारी",
          ],
          [
            "**२०६२/६३ (चैत २४ – वैशाख ११)**",
            "**ऐतिहासिक जनआन्दोलन II**",
            "संविधानसभा निर्वाचन (२०६४) -> **२०६५ जेठ १५** मा नेपाल **गणतन्त्र** घोषणा -> **२०७२ असोज ३** मा नयाँ संविधान!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Unit 7 of **SEE Class 10 Social Studies** traces Nepal's century-long journey from **Rana oligarchy (1846–1951 AD / 1903–2007 BS)** through **1951 Democracy**, the **30-year Panchayat era (2017–2046 BS)**, the **1990 People's Movement**, and the **2006 Jana Andolan II** culminating in a Federal Democratic Republic.",
      ),
      table(
        ["Milestone Date (BS)", "Event", "Historic Impact"],
        [
          [
            "**2007 Falgun 7**",
            "End of 104-year Rana Rule",
            "First democratic proclamation by King Tribhuvan; Nepal Prajatantra Diwas",
          ],
          [
            "**2015–2017 BS**",
            "First General Election & Royal Takeover",
            "B.P. Koirala became Nepal's first elected PM (2016 BS) before 2017 Poush 1 coup",
          ],
          [
            "**2036–2037 BS**",
            "National Referendum (`जनमत संग्रह`)",
            "Panchayat system vs Multi-party democracy — Reformed Panchayat won narrowly (54.7%)",
          ],
          [
            "**2046 Chaitra 26**",
            "Jana Andolan I Restores Multi-Party Democracy",
            "Led jointly by Nepali Congress (Ganesh Man Singh) & United Left Front",
          ],
          [
            "**2063 Baisakh 11 & 2065 Jestha 15**",
            "Jana Andolan II & Republic Declaration",
            "Reinstated parliament, 12-Point Understanding / CPA, abolished monarchy",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**SEE मा बारम्बार सोधिने मिति-पहिचान ट्रिक:**\n- **२००७ फागुन ७** = प्रजातन्त्र दिवस (Democracy Day)\n- **२०३७ वैशाख २०** = जनमत सङ्ग्रहको मिति (२०३६ जेठ १० मा घोषणा)\n- **२०६३ वैशाख ११** = लोकतन्त्र दिवस (जनआन्दोलन II विजय)\n- **२०६५ जेठ १५** = **गणतन्त्र दिवस** (Republic Day)\n- **२०७२ असोज ३** = **संविधान दिवस**!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Don't Mix Up 1990 (`२०४६`) vs 2006 (`२०६२/६३`) Movements:**\n- **1990 (`२०४६`)**: Ended Panchayat -> restored **Constitutional Monarchy + Multi-party system**.\n- **2006 (`२०६२/६३`)**: Comprehensive Peace Accord (`२०६३ मङ्सिर ५`) -> Constituent Assembly -> **Republic (`२०६५ जेठ १५`)** -> **2072 Federal Constitution**.",
      ),
    ],
    exampleNe: [
      p(
        "**कालक्रम अभ्यास:** तलका ४ घटनालाई समयक्रम (सबैभन्दा पहिलेदेखि पछि) अनुसार मिलाउनुहोस्: *(क) जनमत सङ्ग्रह, (ख) गणतन्त्र घोषणा, (ग) प्रजातन्त्र स्थापना, (घ) बहुदलीय पुनःस्थापना २०४६*।",
      ),
      step(
        1,
        "**(ग) २००७ फागुन ७** (प्रजातन्त्र) -> **(क) २०३७** (जनमत सङ्ग्रह) -> **(घ) २०४६ चैत २६** (बहुदलीय पुनःस्थापना) -> **(ख) २०६५ जेठ १५** (गणतन्त्र घोषणा)।",
      ),
    ],
    exampleEn: [
      p(
        "**Exam Fact Check:** Name Nepal's 4 Democratic Martyrs (`चार सहिद`) executed in **1997 BS (1941 AD)** by the Rana regime.",
      ),
      step(
        1,
        "**Shukraraj Shastri, Dharma Bhakta Mathema, Dashrath Chand, and Ganga Lal Shrestha** — commemorated every year on Magh 16 (**Martyrs' Day / सहिद दिवस**).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "संविधानसभाको पहिलो बैठकबाट नेपाललाई विधिवत् रूपमा **'सङ्घीय लोकतान्त्रिक गणतन्त्रात्मक राज्य'** कहिले घोषणा गरिएको थियो (**गणतन्त्र दिवस**)?",
        ),
      ],
      en: [
        p(
          "On which historic date did Nepal's first Constituent Assembly formally abolish the monarchy and declare Nepal a **Federal Democratic Republic** (Republic Day)?",
        ),
      ],
      options: [
        opt("A", "वि.सं. २०६५ जेठ १५ गते", "Jestha 15, 2065 BS (May 28, 2008)"),
        opt("B", "वि.सं. २००७ फागुन ७ गते", "Falgun 7, 2007 BS (Feb 18, 1951)"),
        opt("C", "वि.सं. २०४६ चैत २६ गते", "Chaitra 26, 2046 BS (April 8, 1990)"),
        opt("D", "वि.सं. २०७२ असोज ३ गते", "Ashwin 3, 2072 BS (Sept 20, 2015)"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "२००७ फागुन ७ राणा शासन अन्त्य भई प्रजातन्त्र आएको दिन हो (प्रजातन्त्र दिवस)।",
            en: "Falgun 7, 2007 BS marks the fall of the Rana regime (Democracy Day).",
          },
          C: {
            ne: "२०४६ चैत २६ जनआन्दोलन १ पछि बहुदलीय व्यवस्था पुनःस्थापना भएको दिन हो।",
            en: "Chaitra 26, 2046 BS restored multi-party democracy under constitutional monarchy.",
          },
          D: {
            ne: "२०७२ असोज ३ नेपालको वर्तमान संविधान जारी भएको दिन (संविधान दिवस) हो।",
            en: "Ashwin 3, 2072 BS is Constitution Day when the new constitution was promulgated.",
          },
        }),
      },
    },
  },
  {
    parentCode: "soc-06-our-earth",
    code: "see-soc-t4-nepal-climate-zones-natural-vegetation-disasters",
    titleNe: "SEE सामाजिक अध्ययन: नेपालका ५ हावापानी क्षेत्र, प्राकृतिक वनस्पति र विपद् व्यवस्थापन",
    titleEn:
      "SEE Social Studies 4: Nepal's 5 Altitude Climate Zones, Natural Vegetation & Disaster Preparedness",
    prefix: "SEE Social 4: Nepal Climate & Disaster Prep",
    lessonNe: [
      p(
        "नेपाल दक्षिणमा करिब ५९ मिटर (केचना/मुसहरनिया) देखि उत्तरमा ८,८४८.८६ मिटर (सगरमाथा) सम्म फैलिएकाले यहाँ उचाइअनुसार **५ किसिमका हावापानी र वनस्पति क्षेत्र** पाइन्छन्! साथै भूगर्भीय संवेदनशीलताका कारण **भूकम्प, बाढी र पहिरो (Disaster Risk Reduction)** बारे सचेत हुनैपर्छ।",
      ),
      table(
        ["क्र.सं.", "हावापानी क्षेत्र (Climate Zone)", "उचाइ सीमा (Altitude)", "प्रमुख वनस्पति (Natural Vegetation)"],
        [
          [
            "१",
            "**उष्ण मनसुनी (Tropical)** — तराई, भावर, भित्री मधेस",
            "१,२०० मिटरसम्म",
            "साल, सिस्सो, खयर, सिमल (कठोर सदाबहार वन)",
          ],
          [
            "२",
            "**समशीतोष्ण न्यानो (Warm Temperate)** — मध्य पहाड",
            "१,२०० – २,१०० मिटर",
            "चिलाउने, कटुस, उत्तिस, गुराँस (मिश्रित पतझर वन)",
          ],
          [
            "३",
            "**समशीतोष्ण चिसो (Cool Temperate)** — महाभारत/उच्च पहाड",
            "२,१०० – ३,३०० मिटर",
            "सल्ला, देबदार, धुपी, लालीगुराँस (कोणधारी वन)",
          ],
          [
            "४",
            "**लेकाली (Alpine Climate)** — उच्च हिमाली पाटन",
            "३,३०० – ५,००० मिटर",
            "निगालो, बुकी घाँस, सानो धुपी र जडीबुटी (यार्सागुम्बा!)",
          ],
          [
            "५",
            "**टुन्ड्रा / हिमाली (Tundra / Polar)**",
            "५,००० मिटरमाथि",
            "सधैँ हिउँ (Snowline) — केवल झ्याउ र लेउ (Moss & Lichen)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Within just ~193 km south-to-north width, Nepal rises from ~60 m in the Terai to **8,848.86 m at Mt. Everest**, creating **5 distinct vertical climate and vegetation belts** alongside steep seismic and monsoon hazards (**earthquakes, landslides, GLOFs, floods**) managed under Nepal's **Disaster Risk Reduction (DRR)** framework.",
      ),
      table(
        ["Climate Belt", "Elevation (m)", "Dominant Trees & Agriculture"],
        [
          [
            "**1. Sub-tropical / Tropical**",
            "Up to `1,200 m`",
            "Sal (`शाल`), Sissoo, Khair; rice, sugarcane, mango",
          ],
          [
            "**2. Warm Temperate**",
            "`1,200 – 2,100 m`",
            "Chilaune, Katus, Uttis; maize, millet, tea, citrus (`सुन्तला`)",
          ],
          [
            "**3. Cool Temperate (Coniferous)**",
            "`2,100 – 3,300 m`",
            "Pine (`सल्ला`), Oak, Rhododendron (`लालीगुराँस`), Fir; apples, buckwheat",
          ],
          [
            "**4. Alpine**",
            "`3,300 – 5,000 m`",
            "Alpine meadows (`पाटन`), scrub juniper, Yarsagumba herbs; yak grazing",
          ],
          [
            "**5. Tundra / Nival**",
            "Above `5,000 m`",
            "Permanent snow & ice above Tree Line (`~4,000m`); lichens/moss only",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "warning",
        "**भूकम्प र पहिरोमा जीवन बचाउने ३-चरण नियम (`Drop -> Cover -> Hold On`):**\nभूकम्प आउँदा तुरुन्त लिफ्ट वा भर्‍याङमा नदौडनुहोस्; बलियो **टेबलमुनि लुक्नुहोस् (`Drop, Cover, Hold`)**, वा खुला चौरमा जानुहोस्! पहिरो जोखिममा छ भने भिरालो जमिनमा रुख कटान नगरी बायो–इन्जिनियरिङ (बाँस/अम्रिसो) रोप्नुपर्छ।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Altitude Temperature Lapse Rate Explained:**\nAir cools roughly **$6.5^\\circ\\text{C}$ per $1,000\\text{ m}$** rise in elevation—explaining why Chitwan can swelter at $38^\\circ\\text{C}$ on the same day Namche Bazaar sits near freezing!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** नेपालको **यार्सागुम्बा** र याक चरण क्षेत्र मुख्यतः कुन हावापानी क्षेत्रमा पर्दछन्, र मुस्ताङ/मनाङमा कम वर्षा (Rain Shadow) किन हुन्छ?",
      ),
      step(
        1,
        "३,३०० – ५,००० मिटर उचाइको पाटन घाँसे मैदान (**Alpine Climate / लेकाली हावापानी**) मा यार्सागुम्बा र याक/च्याङ्ग्रा पालन पाइन्छ।",
      ),
      step(
        2,
        "अन्नपूर्ण–धौलागिरि जस्ता अग्ला हिमशृङ्खलाले दक्षिणबाट आउने मनसुनी बादल रोक्ने हुनाले उत्तरतर्फको मुस्ताङ र मनाङ **वृष्टिछायाँ क्षेत्र (Rain Shadow Area)** भई कम वर्षा हुन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Explain why Nepal's Terai receives summer monsoon rain first from the East, while Mustang remains semi-arid.",
      ),
      step(
        1,
        "Bay of Bengal **Southeast Monsoon** enters eastern Nepal (Jhapa/Ilam) first, dropping heavy rain across southern hills as moisture cools rising slopes.",
      ),
      step(
        2,
        "Because Mustang and Upper Dolpa sit behind towering **Annapurna/Dhaulagiri** ranges, descending air warms and dries inside a **Rain Shadow Zone**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "नेपालमा **३,३०० मिटरदेखि ५,००० मिटर** सम्मको उचाइमा पर्ने घाँसे पाटन, निगालो र यार्सागुम्बा पाइने हावापानी क्षेत्र कुन हो?",
        ),
      ],
      en: [
        p(
          "Which altitude climate belt in Nepal stretches from **`3,300 m` to `5,000 m`**, featuring alpine meadows (`पाटन`), scrub bushes, and *Yarsagumba*?",
        ),
      ],
      options: [
        opt("A", "लेकाली हावापानी (Alpine Climate)", "Alpine Climate (`लेकाली हावापानी`)"),
        opt("B", "उष्ण मनसुनी हावापानी (Tropical Monsoon)", "Tropical Monsoon Climate"),
        opt("C", "भूमध्यसागरीय हावापानी (Mediterranean)", "Mediterranean Climate"),
        opt("D", "विषुवतीय मरुभूमि हावापानी (Equatorial Desert)", "Equatorial Desert Climate"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "उष्ण मनसुनी १,२०० मिटरसम्मको तराई/भित्री मधेस क्षेत्रमा मात्र हुन्छ।",
            en: "Tropical Monsoon covers lowlands below 1,200 m.",
          },
          C: {
            ne: "भूमध्यसागरीय हावापानी (जाडोमा वर्षा हुने) नेपालको ५ उचाइ क्षेत्रमध्ये पर्दैन।",
            en: "Mediterranean winter-rain climate is not one of Nepal's vertical zones.",
          },
          D: {
            ne: "५,००० मिटरमाथि मात्र टुन्ड्रा/हिमाली क्षेत्र आउँछ, ३,३००–५,०००m मा लेकाली (Alpine) हुन्छ।",
            en: "Above 5,000 m is Tundra/Nival, whereas 3,300–5,000 m is Alpine.",
          },
        }),
      },
    },
  },
  {
    parentCode: "soc-08-economic-activities",
    code: "see-soc-t5-nepal-cooperatives-insurance-sustainable-dev",
    titleNe: "SEE सामाजिक अध्ययन: सहकारी प्रणाली, बीमा (Insurance) र दिगो विकास लक्ष्य (SDGs)",
    titleEn:
      "SEE Social Studies 5: Cooperatives in Nepal, Insurance Principles & Sustainable Development (SDGs)",
    prefix: "SEE Social 5: Cooperatives, Insurance & SDGs",
    lessonNe: [
      p(
        "नेपालको संविधान २०७२ ले **सार्वजनिक, निजी र सहकारी** क्षेत्रको सहभागितामा आधारित **तीन-खम्बे अर्थनीति** अङ्गीकार गरेको छ! ग्रामीण किसानदेखि सहरी उद्यमीसम्मका लागि **सहकारी (Cooperatives)**, जोखिम सुरक्षाका लागि **बीमा (Insurance)** र भावी पुस्ता जोगाउने **दिगो विकास लक्ष्य (SDGs 2015–2030)** मुख्य आर्थिक विषय हुन्।",
      ),
      table(
        ["आर्थिक अवधारणा", "मुख्य सिद्धान्त / तथ्य", "नेपाल सन्दर्भ उदाहरण"],
        [
          [
            "**1. सहकारी (Cooperatives)**",
            "'एकका लागि सबै र सबैका लागि एक'; **लोकतान्त्रिक नियन्त्रण (१ व्यक्ति १ मत)**",
            "कृषि सहकारी, दुग्ध उत्पादक सहकारी, साकोस (बचत तथा ऋण सहकारी — तर चर्को ब्याज/असुरक्षित ऋणबाट जोगिनुपर्छ!)",
          ],
          [
            "**2. जीवन vs निर्जीवन बीमा**",
            "**Life Insurance** (जीवन सुरक्षा + दीर्घकालीन बचत); **Non-Life** (आगलागी, सवारी, कृषि बाली र पशु क्षतिपूर्ति)",
            "सरकारी स्वामित्व: **नेपाल बीमा प्राधिकरण** (नियामक); बाली/पशु बीमामा सरकारको अनुदान",
          ],
          [
            "**3. दिगो विकास (Sustainable Dev.)**",
            "वर्तमानको आवश्यकता पूरा गर्दा **भावी पुस्ताको अधिकार नष्ट नगरी** वातावरण, समाज र अर्थतन्त्र सन्तुलन राख्ने विकास",
            "१७ लक्ष्य (UN SDGs 2030): गरिबी अन्त्य, गुणस्तरीय शिक्षा (SDG 4), स्वच्छ ऊर्जा (SDG 7)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Nepal's constitutional economic framework rests on three pillars: **Public, Private, and Cooperative sectors**. Understanding **7 Cooperative Principles**, **Life vs Non-Life Insurance**, and **Sustainable Development (`SDGs 1–17`, 2015–2030)** equips students with practical economic literacy.",
      ),
      table(
        ["Economic Institution", "Core Principle", "Real-World Protection"],
        [
          [
            "**Cooperatives (`सहकारी`)**",
            "Self-help, voluntary open membership, **One Member = One Vote** regardless of share count",
            "Dairy co-ops collect village milk daily at fair price, eliminating middlemen",
          ],
          [
            "**Insurance (`बीमा`)**",
            "Risk pooling: many pay modest **premiums** so affected families recover catastrophic loss",
            "**Life** covers family income / endowment; **Non-Life** indemnifies property, vehicles, health & crops",
          ],
          [
            "**Sustainable Development**",
            "Balance **Economic growth + Social equity + Environmental conservation** (Brundtland 1987)",
            "Hydropower & community forestry (`सामुदायिक वन`) align directly with SDG 7 & SDG 15!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**कम्पनी (Share) vs सहकारी (Cooperative) मतदान अन्तर:**\nप्राइभेट/पब्लिक लिमिटेड कम्पनीमा **१ सेयर = १ भोट** (बढी सेयर किन्नेको बढी शक्ति) हुन्छ; तर **सहकारी संस्थामा कसैसँग १० कित्ता भए नि र १,००० कित्ता भए नि '१ सदस्य = १ मत'** नियम लागू हुन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Life vs Non-Life Insurance (`Indemnity` vs `Assurance`):**\nYou cannot put an exact replacement price on human life (**Life Assurance** pays the agreed Sum Assured + bonus), whereas **Non-Life Insurance** follows **Indemnity**—paying ONLY the actual loss value, never creating profit from damage!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** नेपालको तीन-खम्बे अर्थनीतिमा रहेका ३ खम्बा लेख्नुहोस्, र कुनै किसानले रु. ५०,००० को गाइको बीमा गरी गाईको मृत्यु भएमा कुन किसिमको बीमा लागू हुन्छ?",
      ),
      step(1, "**तीन खम्बा:** १) **सार्वजनिक क्षेत्र (सरकारी)**, २) **निजी क्षेत्र**, र ३) **सहकारी क्षेत्र**।"),
      step(
        2,
        "पशु/बाली सुरक्षा **निर्जीवन बीमा (Non-Life Insurance)** अन्तर्गत पर्दछ र यसमा सरकारी अनुदानसमेत उपलब्ध छ।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Contrast **Community Forestry** and unchecked logging against the 1987 UN Brundtland definition of **Sustainable Development**.",
      ),
      step(
        1,
        "Unchecked logging satisfies short-term cash demand while destroying soil, watersheds, and future generations' timber supply (**unsustainable**).",
      ),
      step(
        2,
        "**Community Forestry** enforces rotational pruning, replanting, and fair local sharing (**sustainable balance** of economy + ecology).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "सहकारी संस्था (Cooperative) को लोकतान्त्रिक नियन्त्रण सिद्धान्तअनुसार साधारणसभामा मतदान अधिकार कसरी निर्धारित हुन्छ?",
        ),
      ],
      en: [
        p(
          "Under the international democratic member-control principle of **Cooperatives (`सहकारी`)**, how is voting power allocated at an Annual General Meeting?",
        ),
      ],
      options: [
        opt(
          "A",
          "एक सदस्य बराबर एक मत (One Member, One Vote — सेयर सङ्ख्या जति भए पनि)",
          "One Member, One Vote regardless of share count",
        ),
        opt(
          "B",
          "धेरै सेयर किन्ने धनी व्यक्तिले मात्र सबै निर्णय गर्न पाउने",
          "One Share, One Vote giving majority control to the richest holder",
        ),
        opt("C", "सरकारी मन्त्रीले मात्र एक्लै भोट हाल्न पाउने", "Sole vote cast by a government minister"),
        opt("D", "बैंकको ब्याजदर अनुसार भोट घटबढ हुने", "Voting rights fluctuate daily with bank interest rates"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "'१ सेयर = १ मत' नियम पब्लिक लिमिटेड कम्पनीमा हुन्छ, सहकारीमा होइन।",
            en: "One-Share-One-Vote applies to investor-owned companies, not cooperatives.",
          },
          C: {
            ne: "सहकारी सदस्य–स्वामित्व र स्वायत्ततामा आधारित हुन्छ।",
            en: "Cooperatives are member-owned autonomous organizations.",
          },
          D: {
            ne: "ब्याजदरसँग मतदान अधिकारको कुनै सम्बन्ध हुँदैन।",
            en: "Bank interest rates never decide cooperative voting weights.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 20 (Part E) — 2 Programming & Office Productivity topics (Python FastAPI/venv & Cloud Collaboration/AI Prompting).
 */
export const PROG_WAVE20_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "prog-py-applied",
    code: "prog-py-t10-fastapi-rest-apis-json-virtual-envs",
    titleNe: "Python 10: Virtual Environments (`venv`), FastAPI REST APIs र JSON Validation (Pydantic)",
    titleEn: "Python 10: Virtual Environments (venv), FastAPI REST Endpoints & JSON Pydantic Validation",
    prefix: "Python 10: FastAPI REST APIs & Virtual Envs",
    lessonNe: [
      p(
        "आधुनिक Python ब्याकएन्ड र AI सेवाहरू बनाउँदा २ वटा कुरा अनिवार्य हुन्छन्: १) प्रोजेक्ट–पिच्छे लाइब्रेरी भर्सन नजुधोस् भनी **`venv` (Virtual Environment)** बनाउनु, र २) स्वतः OpenAPI Docs (`/docs`) तथा Type Validation दिने **FastAPI** मार्फत JSON REST API लेख्नु!",
      ),
      table(
        ["अवधारणा / कमान्ड", "के काम गर्छ?", "व्यावहारिक कमान्ड / कोड"],
        [
          [
            "**`python -m venv .venv`**",
            "हरेक प्रोजेक्टका लागि अलग, सफा Python वातावरण सिर्जना गर्छ",
            "`source .venv/bin/activate` (Mac/Linux) वा `.venv\\Scripts\\activate` (Win)",
          ],
          [
            "**`pip freeze > requirements.txt`**",
            "प्रोजेक्टमा प्रयोग भएका ठिक प्याकेज भर्सन सुरक्षित फाइलमा राख्छ",
            "अर्को सर्भरमा उही वातावरण स्थापना गर्न: `pip install -r requirements.txt`",
          ],
          [
            "**FastAPI Path vs Query**",
            "`/items/{item_id}` (Path) vs `/items?limit=10` (Query Parameter)",
            '`@app.get("/items/{item_id}")` + type hint `item_id: int` -> स्वतः 422 जाँच!',
          ],
          [
            "**Pydantic `BaseModel`**",
            "आउने POST JSON डेटा प्रकार (`str`, `int`, `float > 0`) स्वचालित जाँच",
            "अमान्य JSON पठाउँदा सर्भर क्र्यास नभई स्पष्ट HTTP `422 Unprocessable Entity` दिन्छ",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Professional Python backends rely on isolated **virtual environments (`venv` + `requirements.txt`)** so project dependencies never conflict globally, and **FastAPI** (built on **ASGI + Pydantic type annotations**) to serve validated JSON APIs with auto-generated Swagger docs at `/docs`.",
      ),
      table(
        ["Tool / Layer", "Command or Snippet", "Engineering Benefit"],
        [
          [
            "**Isolate Packages (`venv`)**",
            "`python -m venv .venv && pip install fastapi uvicorn`",
            "Avoids breaking OS/system Python tools or other repo versions",
          ],
          [
            "**Lock & Share Deps**",
            "`pip freeze > requirements.txt` (commit this, NEVER commit `.venv/`!)",
            "Add `.venv/` to `.gitignore` immediately so 500MB binaries stay out of Git",
          ],
          [
            "**FastAPI Type Validation**",
            "`class QuizReq(BaseModel): score: int; topic: str`",
            "Automatically coerces types, generates OpenAPI JSON, returns HTTP `422` on bad payloads",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**`.venv/` फोल्डर कहिल्यै Git मा Push नगर्नुहोस्!**\n`.venv/` भित्र हजारौँ ठूला बाइनरी फाइल हुन्छन् — त्यसैले `.gitignore` मा `.venv/` राख्नुहोस् र केवल हलुका **`requirements.txt`** मात्र Git मा कमिट गर्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Sync vs `async def` in FastAPI:**\nUse **`async def`** when calling async I/O drivers (`await db.fetch()`, `httpx`), and keep plain **`def`** if calling older blocking sync libraries (FastAPI runs sync endpoints safely in a threadpool without blocking the event loop!).",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** `/students/{roll}` मा GET गर्दा विद्यार्थीको `roll: int` र optional query `?lang=ne` लिने न्यूनतम FastAPI endpoint लेख्नुहोस्।",
      ),
      step(
        1,
        '`@app.get("/students/{roll}")` र `def get_student(roll: int, lang: str = "en"): return {"roll": roll, "lang": lang}`।',
      ),
      step(
        2,
        "यदि कसैले `/students/abc` अनुरोध गर्‍यो भने `roll: int` नमिल्दा FastAPI ले स्वतः **HTTP 422 Validation Error** पठाउँछ!",
      ),
    ],
    exampleEn: [
      p(
        "**Workflow Check:** A teammate clones your Python FastAPI repo. Write the exact 3 terminal commands to run it cleanly without touching global Python.",
      ),
      step(1, "`python -m venv .venv` -> creates isolated virtual environment."),
      step(
        2,
        "`source .venv/bin/activate && pip install -r requirements.txt` -> installs exact pinned versions.",
      ),
      step(3, "`uvicorn main:app --reload` -> starts live local API server and Swagger UI at `/docs`."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "Python प्रोजेक्ट सहकर्मीसँग GitHub मा सेयर गर्दा प्रोजेक्टका प्याकेजहरू र तिनीहरूको भर्सन अरूले पुनः स्थापना गर्न कुन फाइल Git मा राख्नुपर्छ (जबकि `.venv/` लाई `.gitignore` मा राखिन्छ)?",
        ),
      ],
      en: [
        p(
          "When sharing a Python project on GitHub (with `.venv/` inside `.gitignore`), which file should you commit so teammates can reproduce the exact installed libraries?",
        ),
      ],
      options: [
        opt(
          "A",
          "`requirements.txt` (`pip freeze > requirements.txt` बाट बनेको)",
          "`requirements.txt` (generated via `pip freeze > requirements.txt` or `pyproject.toml`)",
        ),
        opt("B", "सङ्कुचित `C:/Windows` बाइनरी फोल्डर", "Compressed OS system binaries"),
        opt("C", "`.env` भित्रका गोप्य API Password हरू", "Plaintext production passwords inside `.env`"),
        opt("D", "`.pyc` बाइटकोड फाइलहरू मात्र (`__pycache__/`)", "Only compiled `__pycache__/*.pyc` files"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "अर्को अपरेटिङ सिस्टम (Mac/Linux/Windows) बीच बाइनरी फाइल चल्दैन।",
            en: "OS binaries are platform-specific and bloated.",
          },
          C: {
            ne: "`.env` फाइल गोप्य पासवर्ड र API Key का लागि हो — कहिल्यै Git मा हाल्नु हुँदैन!",
            en: "Never commit `.env` secrets to Git.",
          },
          D: {
            ne: "`__pycache__/` स्वचालित बन्ने स्थानीय क्यास हो, लाइब्रेरी सूची होइन।",
            en: "`__pycache__/` is auto-generated local bytecode, not a dependency manifest.",
          },
        }),
      },
    },
  },
  {
    parentCode: "prog-office-core",
    code: "prog-off-t10-cloud-collaboration-google-workspace-ai-prompting",
    titleNe: "Office Tech 10: Cloud Collaboration (Google Docs/Drive), Version History र सुरक्षित AI Prompting",
    titleEn: "Office Tech 10: Cloud Collaboration (Permissions, Version History) & Safe AI Prompting",
    prefix: "Office Tech 10: Cloud Docs & Safe AI Prompting",
    lessonNe: [
      p(
        "आधुनिक कार्यालय र विश्वविद्यालय समूह-कार्यमा फाइल इमेलमा `Final_v1`, `Final_v2_REALLY_FINAL.docx` पठाउनुको साटो **Cloud Documents (Google Docs / Drive / OneDrive)** बाट एउटै लिंकमा **Viewer, Commenter, वा Editor** अधिकार दिई सहकार्य गरिन्छ — साथै **AI Tools (ChatGPT/Gemini)** प्रयोग गर्दा स्पष्ट Prompt र गोपनीयता सुरक्षा जान्नुपर्छ!",
      ),
      table(
        ["Cloud / AI अवधारणा", "सही अर्थ र प्रयोग", "महत्त्वपूर्ण सुरक्षा नियम"],
        [
          [
            "**Viewer vs Commenter vs Editor**",
            "`Viewer`: हेर्ने मात्र; `Commenter`: **Suggestion** र टिप्पणी मात्र (मूल पाठ नबिगारी); `Editor`: प्रत्यक्ष सम्पादन",
            "ग्राहक वा अन्य विद्यालयलाई पठाउँदा सधैँ **Viewer वा Commenter** मात्र दिनुहोस्!",
          ],
          [
            "**Version History**",
            "हरेक परिवर्तनको समय र कसले सम्पादन गर्‍यो देखाउने टाइमलाइन",
            "कसैले झुक्किएर पेज मेटाए १ क्लिकमा पुरानो **Snapshot Restore** गर्न मिल्छ",
          ],
          [
            "**प्रभावकारी AI Prompt (RCF)**",
            "**Role** (कुन विशेषज्ञ) + **Context** (नेपाल SEE/कार्यालय अवस्था) + **Format** (तालिका/बुँदा/भाषा)",
            "*'Write about water'* भन्दा *'Act as a Grade 9 teacher; summarize water purification in 5 bullets'* उत्कृष्ट हुन्छ",
          ],
          [
            "**AI Privacy & Hallucination Check**",
            "AI ले कहिलेकाहीँ आत्मविश्वासका साथ गलत तथ्य वा नक्कली कानुनी धारा (**Hallucination**) लेख्न सक्छ",
            "**PII (नागरिकता, बैंक PIN, ग्राहक पासवर्ड)** कहिल्यै पब्लिक AI च्याटमा नहाल्नुहोस्!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Modern digital teams eliminate chaotic `Report_final_v7.docx` attachments by working in real-time **Cloud Workspaces** (`Google Docs / Drive / MS 365`) using least-privilege sharing (**Viewer, Commenter, Editor** + **Version History**), alongside **responsible AI Prompt Engineering** and fact-checking.",
      ),
      table(
        ["Skill Area", "Practical Best Practice", "Risk Prevented"],
        [
          [
            "**Drive Sharing Hygiene**",
            'Avoid *"Anyone with the link can EDIT"*; grant specific emails `Commenter` for peer review',
            "Accidental deletion or unauthorized leakage of private school/office files",
          ],
          [
            "**Reviewing with Suggesting Mode**",
            "Switch to **Suggesting / Track Changes** so authors can Accept (`✓`) or Reject (`×`) edits cleanly",
            "Preserves original voice while showing clear redline diff",
          ],
          [
            "**Structured AI Prompting**",
            "Specify **Audience + Task + Constraints + Output Format** (table, length, bilingual check)",
            "Eliminates vague generic wall-of-text AI replies",
          ],
          [
            "**Zero-Trust Verification**",
            "Double-check every AI-generated statistic, Nepali Constitution Article, or math calculation manually",
            "Catches plausible-sounding AI **hallucinations** before submission!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "warning",
        "**AI प्रयोगको २ सुनौलो नियम (विद्यार्थी र कार्यालय दुवैका लागि):**\n१) **गोप्य डेटा निषेध:** नागरिकता फोटो, विद्यार्थीको निजी फोन/ठेगाना, बैंक खाता वा कम्पनीको पासवर्ड पब्लिक AI मा कहिल्यै Paste नगर्नुहोस्। २) **Verify Before Trusting:** AI ले दिएको मिति, ऐन/धारा र हिसाब किताबबाट पक्का जाँच गरेर मात्र स्वीकार गर्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Least-Privilege Sharing Checklist Before Clicking 'Copy Link':**\nAsk: *Does the recipient only need to read a PDF/syllabus?* -> Choose **Viewer**. *Do they give feedback?* -> **Commenter**. *Are they a co-author?* -> Invite their specific email as **Editor**.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** तपाईंले शिक्षकलाई गृहकार्य ड्राफ्ट जाँच्न पठाउनु छ तर उहाँले तपाईंको मूल हरफ नहराई टिप्पणी र सल्लाह (Suggestions) मात्र दिन सक्ने बनाउन कुन Share Permission रोज्नुपर्छ?",
      ),
      step(
        1,
        "**`Commenter` (अथवा Word मा Review/Suggest)** अधिकार छान्नुहोस् — शिक्षकले हाइलाइट गरी सल्लाह दिन सक्नुहुन्छ तर मूल कागजात मेट्न वा स्थायी परिवर्तन गर्न सक्नुहुन्न (तपाईंले पछि Accept/Reject गर्न सक्नुहुन्छ)।",
      ),
    ],
    exampleEn: [
      p('**Prompt Upgrade:** Transform the weak prompt *"Explain Nepal tax"* into a reliable RCF prompt.'),
      step(
        1,
        "*Upgraded Prompt:* **Role:** Act as a Nepal accounting tutor. **Context:** Grade 11 student preparing for NEB exams. **Task & Format:** Compare Direct vs Indirect tax in Nepal using a 3-column table with 2 real local examples each, in clear simple English.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "क्लाउडमा साझा गरिएको डकुमेन्टमा अरू साथीहरूले **सिधै मूल पाठ मेटाउन वा स्थायी परिवर्तन गर्न नसकून्**, तर केवल **टिप्पणी (Comments) र सुधार सुझाव (Suggestions)** मात्र दिन सकून् भनी कुन Share Role दिनुपर्छ?",
        ),
      ],
      en: [
        p(
          "In Google Docs / Drive sharing settings, which permission role lets reviewers highlight text and post **comments or edit suggestions without directly overwriting the document**?",
        ),
      ],
      options: [
        opt("A", "`Commenter`", "`Commenter`"),
        opt("B", "`Editor` (with full ownership transfer)", "`Editor` (with full ownership transfer)"),
        opt("C", "`Viewer` (No commenting disabled)", "`Viewer` (Strictly read-only)"),
        opt("D", "`Public Administrator`", "`Public Administrator`"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "`Editor` अधिकारले मूल पाठ सीधै मेटाउन वा बदल्न र डकुमेन्टको सेटिङ चलाउन दिन्छ।",
            en: "`Editor` grants permission to modify or delete source text directly.",
          },
          C: {
            ne: "`Viewer` ले पढ्न मात्र सक्छ, टिप्पणी (Comment) वा Suggestion छोड्न पाउँदैन।",
            en: "Strict `Viewer` role prevents leaving comments or suggestions.",
          },
          D: {
            ne: "Google Drive मा `Public Administrator` भन्ने मानक फाइल भूमिका हुँदैन।",
            en: "That is not a standard Google Drive document sharing role.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 20 (Part F) — 2 English Communication / IELTS Topics (Academic Task 1 Charts & Speaking Cue Card Part 2).
 */
export const ENGLISH_WAVE20_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "eng-w-academic-pro",
    code: "eng-w-t11-ielts-academic-task1-charts-graphs-language",
    titleNe: "अंग्रेजी लेखन ११: IELTS Academic Task 1 (Line/Bar Graph, Pie Chart र Overview लेखन)",
    titleEn: "English Writing 11: IELTS Academic Task 1 (Charts, Trend Language & Overview Formula)",
    prefix: "English Writing 11: IELTS Task 1 Charts & Trends",
    lessonNe: [
      p(
        "IELTS Academic Writing **Task 1** (कम्तीमा १५० शब्द, २० मिनेट) मा तपाईंले Line Graph, Bar Chart, Pie Chart वा Process Diagram को **निष्पक्ष र तथ्यपरक वर्णन** गर्नुपर्छ — जसमा मुख्य **Overview अनुच्छेद** छुटाएमा Band ६ माथि उक्लिन गाह्रो हुन्छ!",
      ),
      table(
        ["IELTS Task 1 अनुच्छेद ढाँचा", "के लेख्ने?", "उच्च-ब्यान्ड शब्दभण्डार"],
        [
          [
            "**1. Introduction (१–२ वाक्य)**",
            "प्रश्नको शीर्षक र एकाइ/समयलाई **Paraphrase** गर्नुहोस् (*'The line graph illustrates...'*)",
            "`illustrates, compares, depicts, proportion of, across a decade`",
          ],
          [
            "**2. Overview (सबैभन्दा महत्त्वपूर्ण!)**",
            "कुनै सानो अङ्क नराखी **२ मुख्य समग्र प्रवृत्ति (Overall Trends / Highest vs Lowest)** लेख्नुहोस्",
            "`Overall, it is evident that...`, `While X rose steadily, Y experienced a sharp decline.`",
          ],
          [
            "**3. Body 1 & Body 2 (Details)**",
            "समान वर्ग मिलाएर सटीक **तथ्याङ्क, तुलना र परिवर्तन** (`from 20% to 45%`, `peaked at`, `plateaued`) लेख्नुहोस्",
            "`soared dramatically, fluctuated slightly, accounted for nearly half, overtook`",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "To score **Band 7.0+** on **IELTS Academic Writing Task 1** (`150+ words` in `20 minutes`), follow the 4-paragraph formula—**Paraphrased Intro -> Big-Picture Overview (ZERO specific numbers needed!) -> Grouped Detail Body 1 -> Detail Body 2**—strictly avoiding personal opinions or outside guesses.",
      ),
      table(
        ["Trend / Grammar Feature", "Verb + Adverb Pattern", "Adjective + Noun Pattern"],
        [
          [
            "**Sharp Upward Rise**",
            "*Exports **rose dramatically** from 10 to 50 units.*",
            "*There was a **dramatic rise** in exports.*",
          ],
          [
            "**Gradual Decrease**",
            "*Coal usage **declined steadily** over the decade.*",
            "*Coal showed a **steady decline** over the period.*",
          ],
          [
            "**High Peak vs Stability**",
            "*Solar output **peaked at** 80 GW before **leveling off**.*",
            "*Output reached a **peak of** 80 GW and **remained stable**.*",
          ],
          [
            "**Preposition Precision**",
            "`rose BY 20%` (change amount) vs `rose TO 65%` (final level) vs `stood AT 45%`",
            "Confusing `by` and `to` flips the numerical meaning completely!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**IELTS Task 1 मा कहिल्यै 'किन' भनेर अनुमान नथप्नुहोस् र Conclusion नलेख्नुहोस्!**\nTask 1 केवल ग्राफमा देखिएको डेटा रिपोर्ट हो — *'सरकारको नीतिले गर्दा घट्यो होला'* जस्ता कारण बाहिरबाट नलेख्नुहोस्; अनि Task 1 मा छुट्टै *'In conclusion, we should...'* चाहिँदैन, बरु बलियो **Overview** अनिवार्य छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Instant Preposition Test (`rose by` vs `rose to`):**\nIf enrollment grows from **40%** in 2020 to **70%** in 2025, write EITHER *'rose **by** 30 percentage points'* OR *'rose **to** 70%'*—never mix them!",
      ),
    ],
    exampleNe: [
      p(
        "**नमुना:** चार्टमा सन् २०१५ मा इन्टरनेट प्रयोग १५% र सन् २०२५ मा ७५% देखिएको छ। यसको **Paraphrase + Detail** वाक्य बनाउनुहोस्।",
      ),
      step(
        1,
        "*Internet penetration **increased fivefold**, climbing **from 15% in 2015 to 75% in 2025** — a net rise **of 60 percentage points**.*",
      ),
    ],
    exampleEn: [
      p(
        "**Model Overview Statement:** Wind power grew fast across 3 countries while coal shrank every year from 2010 to 2020.",
      ),
      step(
        1,
        "*Overview:* **Overall**, renewable wind generation expanded steadily across all three nations over the decade, **whereas** reliance on coal declined markedly, making wind the dominant power source by 2020.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "सन् २०२० मा साक्षरता दर **५०%** बाट बढेर सन् २०२५ मा **८०%** पुग्यो भने IELTS Writing Task 1 मा Preposition **`by` र `to`** को शुद्ध प्रयोग भएको वाक्य कुन हो?",
        ),
      ],
      en: [
        p(
          "Literacy climbed from **50%** in 2020 to **80%** in 2025. Which IELTS Academic Task 1 sentence uses **`by`** and **`to`** with 100% mathematical accuracy?",
        ),
      ],
      options: [
        opt(
          "A",
          "The literacy rate rose by 30 percentage points, climbing to 80% by 2025.",
          "The literacy rate rose by 30 percentage points, climbing to 80% by 2025.",
        ),
        opt(
          "B",
          "The literacy rate rose to 30%, reaching by 80% in 2025.",
          "The literacy rate rose to 30%, reaching by 80% in 2025.",
        ),
        opt(
          "C",
          "In my opinion, citizens should study more so literacy reached 80%.",
          "In my opinion, citizens should study more so literacy reached 80%.",
        ),
        opt(
          "D",
          "Literacy was peak at 50% and fell down to 80%.",
          "Literacy was peak at 50% and fell down to 80%.",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "`by` (अन्तर = 30) र `to` (अन्तिम स्तर = 80) ठिक उल्टो प्रयोग भएको छ।",
            en: "Swaps `by` (difference) and `to` (final target), inverting the figures.",
          },
          C: {
            ne: "Task 1 मा `In my opinion` र सुझाव (`should`) कहिल्यै राखिँदैन।",
            en: "Task 1 forbids personal opinions (`In my opinion`) and recommendations (`should`).",
          },
          D: {
            ne: "५०% बाट ८०% पुग्नु बढ्नु हो, `fell down` (घट्नु) होइन; `peaked` क्रिया वा `a peak` नाउन हो।",
            en: "50% to 80% is growth, not falling, and `was peak` is ungrammatical.",
          },
        }),
      },
    },
  },
  {
    parentCode: "eng-w-speaking-vocab",
    code: "eng-w-t12-ielts-speaking-part2-cue-card-fluency-linkers",
    titleNe: "अंग्रेजी बोल्ने कला १२: IELTS Speaking Part 2 (Cue Card), २-मिनेट ढाँचा र Discourse Markers",
    titleEn: "English Speaking 12: IELTS Speaking Part 2 (2-Minute Cue Card) & Fluency Linkers",
    prefix: "English Speaking 12: IELTS Cue Card & Linkers",
    lessonNe: [
      p(
        "IELTS Speaking **Part 2 (Long Turn)** मा परीक्षकले तपाईंलाई एउटा **Cue Card** र **१ मिनेट नोट लेख्ने समय** दिन्छन्, त्यसपछि नरोकिईकन **१.५ देखि २ मिनेट** लगातार बोल्नुपर्छ! धेरै विद्यार्थी ३० सेकेन्डमै अड्किन्छन् — **PAST-PRESENT-FUTURE (PPF)** र **Discourse Markers** प्रयोग गरे २ मिनेट सहजै भरिन्छ!",
      ),
      table(
        ["Cue Card १-मिनेट नोट ट्रिक", "के लेख्ने? (Keyword मात्र)", "बोल्दा प्रयोग गर्ने Discourse Markers"],
        [
          [
            "**1. Opening + Setting** (२० सेकेन्ड)",
            "कहाँ, कहिले, कोसँग (१ शब्द मात्र नोट: `Pokhara / 2024 / cousin`)",
            "*To begin with, I'd love to share a memorable experience back in...*",
          ],
          [
            "**2. Core Bullet Story** (५० सेकेन्ड)",
            "मुख्य घटना + सानो रोचक विवरण (Indefinite -> Specific)",
            "*What stood out to me most was... On top of that...*",
          ],
          [
            "**3. Feelings & Reflection** (३० सेकेन्ड)",
            "तपाईंलाई कस्तो लाग्यो र त्यसले के सिकायो?",
            "*Looking back, I felt genuinely relieved because...*",
          ],
          [
            "**4. Future Tie-in** (२० सेकेन्ड)",
            "अब भविष्यमा के गर्न चाहनुहुन्छ?",
            "*In fact, if I ever get another chance, I'd definitely...*",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "In **IELTS Speaking Part 2**, running dry after 40 seconds hurts Fluency & Coherence even if your grammar is good. Use your **60-second prep time** to sketch **4 PPF keywords (`Past context -> Present story -> Personal feeling -> Future lesson`)** rather than full sentences, linking them smoothly with natural **Discourse Markers**.",
      ),
      table(
        ["Speaking Function", "Natural Band 7.5+ Expressions", "What Examiners Reward"],
        [
          [
            "**Buying Thinking Time Naturally**",
            '*"That\'s an interesting question — off the top of my head..."*, *"How should I put it..."*',
            "Natural self-correction without long dead silence or repetitive `umm`",
          ],
          [
            "**Signaling Stories & Contrast**",
            '*"Initially..."*, *"Having said that..."*, *"Ironically enough..."*, *"What struck me was..."*',
            "Effortless **Coherence** across the full 2-minute monologue",
          ],
          [
            "**Rich Idiomatic Vocabulary**",
            '*"once in a blue moon"*, *"worth every penny"*, *"on cloud nine"*, *"a steep learning curve"*',
            "Targeted natural idioms used accurately without sounding memorized",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**रटेको जस्तो सुन्ने वाक्य नबोल्नुहोस् र Tense सन्तुलन राख्नुहोस्!**\n१) तयारीको १ मिनेटमा कहिल्यै पूरा अनुच्छेद नलेख्नुहोस् (पढ्दा रोबोट जस्तो सुनिन्छ) — केवल **४–६ मुख्य शब्द** टिप्नुहोस्! २) यदि प्रश्न विगत अनुभव (`Describe a trip you took...`) हो भने **Past Simple / Past Continuous** मा अडिग रहनुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Keep Talking Until the Examiner Politely Stops You!**\nExaminers MUST interrupt at the 2:00-minute mark by rule—being stopped at 2:00 is a **GREAT** sign meaning you sustained natural fluent speech without running out of ideas!",
      ),
    ],
    exampleNe: [
      p(
        "**Cue Card नमुना:** *Describe a useful skill you learned recently.* — **PPF Method** ले ४ खण्ड बनाउनुहोस्:",
      ),
      step(
        1,
        "**Intro:** *One practical skill that transformed my daily productivity was learning Excel pivot tables last winter.*",
      ),
      step(
        2,
        "**Story + Obstacle:** *Initially, formulas felt intimidating, yet after practicing fifteen minutes daily...*",
      ),
      step(
        3,
        "**Feeling + Future:** *Looking back, it boosted my confidence enormously, and next month I plan to automate monthly club accounts.*",
      ),
    ],
    exampleEn: [
      p(
        "**1-Minute Prep Card Technique:** Question asks *'Describe a book or article you enjoyed reading'*.",
      ),
      step(
        1,
        "Jot ONLY 6 keywords: `Muna Madan | Devkota | school library | loyalty vs wealth | poetic rhythm | recommend friend`.",
      ),
      step(
        2,
        "Expand smoothly using natural connectors (`Initially`, `What resonated deeply was`, `To this day`)—aim cleanly for `1:45–2:00` minutes.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "IELTS Speaking Part 2 (Cue Card) मा बोल्नुअघि पाइने **१ मिनेटको तयारी समय (Preparation Time)** सदुपयोग गर्ने सबैभन्दा प्रभावकारी रणनीति कुन हो?",
        ),
      ],
      en: [
        p(
          "What is the most effective way to spend the **1-minute preparation time** before your 2-minute **IELTS Speaking Part 2 Cue Card** monologue?",
        ),
      ],
      options: [
        opt(
          "A",
          "मुख्य ४ खण्डका छोटा **Keywords/संकेत शब्दहरू मात्र** टिपोट गर्ने (ताकि स्वाभाविक बोल्न सकियोस्)",
          "Jot short bulleted keywords covering Past, Event, Feeling & Future to speak naturally without reading",
        ),
        opt(
          "B",
          "१ मिनेटमा २०० शब्दको पूरा निबन्ध लेखेर कापी हेर्दै शब्द–शब्द पढ्ने",
          "Write a full 200-word script and read it word-for-word without looking up",
        ),
        opt(
          "C",
          "कुनै नोट नलेखी रटेको असम्बन्धित भाषण सिधै सुनाउने",
          "Recite a pre-memorized unrelated speech regardless of the card prompt",
        ),
        opt("D", "३० सेकेन्डमै बोल्न बन्द गरी परीक्षा कोठाबाट निस्कने", "Stop speaking at 30 seconds"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "१ मिनेटमा पूरा स्क्रिप्ट लेख्न सम्भव हुँदैन र हेरेर पढ्दा Fluency & Pronunciation अङ्क घट्छ।",
            en: "You cannot script 200 words in 60 seconds, and reading verbatim hurts fluency.",
          },
          C: {
            ne: "रटेको असम्बन्धित उत्तरलाई IELTS परीक्षकले तुरुन्तै चिनेर Band score काट्छन्।",
            en: "Examiners penalize memorized off-topic responses heavily.",
          },
          D: {
            ne: "१.५ देखि २ मिनेट पूरा नबोल्दा Fluency and Coherence अङ्क न्यून हुन्छ।",
            en: "Stopping at 30 seconds fails the 1–2 minute long-turn requirement.",
          },
        }),
      },
    },
  },
];

export async function seedNeb11Wave20Topics(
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
    NEB11_WAVE20_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedNeb12Wave20Topics(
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
    NEB12_WAVE20_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedEntranceWave20Topics(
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
    ENTRANCE_WAVE20_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedSeeWave20Topics(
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
    SEE_WAVE20_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedProgWave20Topics(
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
    PROG_WAVE20_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedEnglishWave20Topics(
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
    ENGLISH_WAVE20_TOPICS,
    stats,
    existingTitles,
  );
}

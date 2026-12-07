import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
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
 * NEB Class 11 Deep Coverage (Wave 6) — 10 core modules across Zoology,
 * Computer Science, Accountancy, Economics, English, and Nepali.
 */
export const NEB11_WAVE6_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c11-bio-zoology",
    code: "c11-bio-t4-frog-anatomy-digestive-circulatory",
    titleNe: "भ्यागुताको शरीर रचना (Rana tigrina): पाचन, श्वसन र ३-कोठे मुटु",
    titleEn: "Frog Anatomy (Rana tigrina): Digestive, Respiratory & 3-Chambered Heart",
    prefix: "NEB 11 Biology 4: Frog Anatomy",
    lessonNe: [
      p(
        "**Rana tigrina** (भारतीय/नेपाली भ्यागुता) उभयचर (Amphibian) वर्गमा पर्ने **चिसो रगत भएको (Poikilothermic)** प्राणी हो, जसले जाडोमा **Hibernation** र गर्मीमा **Aestivation** गर्छ। यसमा **३-कोठे मुटु** (२ Auricles + १ Ventricle, साथै Sinus venosus र Truncus arteriosus) पाइन्छ।",
      ),
      table(
        ["श्वसन विधि (Respiration)", "अङ्ग / माध्यम", "भ्यागुताले कहिले प्रयोग गर्छ ?"],
        [
          [
            "त्वचीय श्वसन (**Cutaneous**)",
            "ओसिलो, रगतनलीयुक्त छाला",
            "पानीभित्र, जमिनमा र **Hibernation / Aestivation** का बेला",
          ],
          ["मुखग्रसनी श्वसन (**Buccopharyngeal**)", "मुखको छानो (Buccal lining)", "स्थलमा शान्त विश्राम अवस्थामा"],
          ["फोक्सो श्वसन (**Pulmonary**)", "एक जोडी साधारण फोक्सो", "जमिनमा सक्रिय वा दौडिरहेको बेला"],
        ],
        "भ्यागुताका ३ प्रकारका श्वसन प्रणाली",
      ),
    ],
    lessonEn: [
      p(
        "The common frog (**Rana tigrina**) adapts across aquatic and terrestrial habitats using three distinct respiratory modes (**cutaneous, buccopharyngeal, pulmonary**) and a **3-chambered heart** (`2 atria + 1 undivided ventricle`, supplemented by dorsal **Sinus venosus** receiving deoxygenated venous blood and ventral **Conus/Truncus arteriosus**).",
      ),
      list([
        "**Digestive Speciality:** Toothless lower jaw; sticky bilobed tongue attached at the **front** (`anteriorly`) flips outward rapidly; stomach secretes HCl & pepsinogen; pancreas and liver secrete digestive juices into the duodenum; exits through **Cloaca**.",
        "**Renal Portal & Hepatic Portal Systems:** Both are well developed in frogs (unlike mammals which lack a functional renal portal system!).",
      ]),
    ],
    noteNe: [
      p(
        "**CEE / NEB विशेष बुँदा:** भ्यागुताको मुटुमा कोठा त **३ ओटा** हुन्छन्, तर **Sinus venosus** र **Truncus arteriosus** गरी **२ सहायक कोठा (Accessory chambers)** पनि हुन्छन् — र **Red Blood Cells (RBCs) केन्द्रकयुक्त (Nucleated) र अण्डाकार** हुन्छन्!",
      ),
    ],
    noteEn: [
      p(
        "Exam alert: Unlike human biconcave non-nucleated RBCs, frog erythrocytes are **oval, biconvex, and nucleated**; and frog hibernation relies 100% on **cutaneous skin breathing**.",
      ),
    ],
    exampleNe: [
      p("शीतनिद्रा (Hibernation) को समयमा माटोभित्र गाडिएको भ्यागुताले कसरी सास फेर्छ ?"),
      step(
        1,
        "फोक्सो निस्क्रिय रहँदा छालामा भएका रक्तनलीमार्फत **Cutaneous respiration (त्वचीय श्वसन)** द्वारा ओसिलो छालाबाट अक्सिजन लिन्छ।",
      ),
    ],
    exampleEn: [
      p("Trace deoxygenated blood from the frog's body tissues until it enters the ventricle."),
      step(
        1,
        "**Precaval & Postcaval veins → Sinus venosus → Right Auricle → Ventricle** (where partial mixing occurs before Truncus arteriosus pumps blood via Spiral Valve).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("शीतनिद्रा (**Hibernation**) र ग्रीष्मनिद्रा (**Aestivation**) मा भ्यागुताले कुन अङ्गबाट मात्र श्वसन गर्दछ ?"),
      ],
      en: [
        p(
          "Which mode of respiration is exclusively active when a frog undergoes winter **hibernation** underground?",
        ),
      ],
      options: [
        opt("a", "फोक्सो श्वसन (Pulmonary)", "Pulmonary respiration"),
        opt("b", "त्वचीय / छाला श्वसन (Cutaneous)", "Cutaneous respiration"),
        opt("c", "गिल श्वसन (Branchial)", "Branchial gill respiration"),
        opt("d", "मुखग्रसनी श्वसन (Buccopharyngeal)", "Buccopharyngeal respiration"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "शीतनिद्रामा फोक्सो प्रयोग हुँदैन।", en: "Lungs remain inactive underground." },
          c: { ne: "गिल केवल टेडपोल लार्भामा मात्र हुन्छ।", en: "Gills exist only in larval tadpoles." },
          d: { ne: "मुखको चाल शीतनिद्रामा बन्द हुन्छ।", en: "Mouth remains closed during dormancy." },
        }),
        explanation: {
          ne: [
            p(
              "माटोभित्र सुषुप्त अवस्थामा भ्यागुताले ओसिलो र रक्तनलीयुक्त छालाबाट **त्वचीय श्वसन (Cutaneous respiration)** गर्छ।",
            ),
          ],
          en: [
            p(
              "Dormant adult frogs breathe exclusively through moist vascular skin (**Cutaneous respiration**).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-bio-zoology",
    code: "c11-bio-t5-plasmodium-paramecium-human-evolution",
    titleNe: "प्लाज्मोडियम (मलेरिया चक्र), प्यारामिसियम र मानव क्रमविकास (Human Evolution)",
    titleEn: "Plasmodium Malaria Cycle, Paramecium Conjugation & Human Evolution",
    prefix: "NEB 11 Biology 5: Protozoa & Human Evolution",
    lessonNe: [
      p(
        "औलो (**Malaria**) रोग लगाउने प्रोटोजोवा परजीवी **Plasmodium vivax** को जीवनचक्र दुई होस्ट (Digenetic) मा पूरा हुन्छ: **प्रमुख होस्ट (Definitive Host) = पोथी एनोफिलिज लामखुट्टे** (लैङ्गिक चक्र) र **मध्यवर्ती होस्ट (Intermediate Host) = मानव** (कलेजो र राता रक्तकोषमा अलैङ्गिक **Schizogony** चक्र)।",
      ),
      table(
        ["मानव विकास क्रम", "मस्तिष्क क्षमता (cc)", "प्रमुख वैज्ञानिक विशेषता"],
        [
          [
            "**Dryopithecus / Ramapithecus**",
            "~300 cc",
            "आदिम पूर्वज — **बुटवल (तिनाउ खोला)** मा *Ramapithecus* दाँतको जीवाश्म पाइएको!",
          ],
          ["**Homo habilis** (Handyman)", "650–800 cc", "प्रथम ढुङ्गाको औजार बनाउने मानव पूर्वज"],
          ["**Homo erectus** (Java/Peking Man)", "900 cc", "आगोको प्रयोग र सीधा हिँडाइ"],
          ["**Neanderthal Man**", "1400 cc", "छालाको लुगा, शव गाड्ने संस्कृति र चिसो युरोप"],
          [
            "**Cro-Magnon** (*H. sapiens fossilis*)",
            "**1650 cc**",
            "गुफा चित्रकला र आधुनिक मानवको प्रत्यक्ष पुर्खा (औसत मस्तिष्क आधुनिकभन्दा केही ठूलो!)",
          ],
        ],
        "मानव क्रमविकासका प्रमुख चरण र मस्तिष्क क्षमता",
      ),
    ],
    lessonEn: [
      p(
        "Three vital Zoology exam takeaways:\n1. **Malaria Transmission:** Infective stage injected by female *Anopheles* mosquito into human blood is **Sporozoite**; mosquito ingests **Gametocytes** during blood meal. Fever/chills follow **RBC rupture** releasing toxic **Haemozoin**.\n2. **Paramecium (*P. caudatum*):** Dimorphic nuclei — large kidney-shaped **Macronucleus** (vegetative metabolism) + small spherical **Micronucleus** (reproduction/conjugation). Two contractile vacuoles perform **osmoregulation**.\n3. **Nepal Fossil Highlight:** *Ramapithecus* jaw fossils discovered along the **Tinau River (Butwal)** mark a globally notable hominid find in Nepal!",
      ),
    ],
    noteNe: [
      p(
        "**परजीवी चक्र सूत्र:** मानव शरीरमा प्रवेश गर्ने संक्रामक अवस्था **Sporozoite**, कलेजोभित्र **Cryptomerozoites**, र RBC फुटेपछि निस्कने विषालु पदार्थ **Haemozoin** (जसले कामज्वरो ल्याउँछ!)।",
      ),
    ],
    noteEn: [
      p(
        "Remember: *Plasmodium* undergoes **sexual cycle** inside the **female *Anopheles* mosquito gut** (making the mosquito its *Definitive/Primary Host*), and asexual **Schizogony** inside human liver & RBCs.",
      ),
    ],
    exampleNe: [
      p("प्यारामिसियमका दुई भिन्न केन्द्रक (Dimorphic nuclei) का अलग–अलग कार्य के हुन् ?"),
      step(1, "**Macronucleus:** दैनिक जैविक र चयापचय (Vegetative) क्रियाकलाप नियन्त्रण गर्छ।"),
      step(2, "**Micronucleus:** द्वैविभाजन र Conjugation (लैङ्गिक पुनर्संयोजन) प्रक्रिया नियन्त्रण गर्छ।"),
    ],
    exampleEn: [
      p("Why does Malaria fever recur periodically every 48 or 72 hours?"),
      step(
        1,
        "Because synchronized erythrocytic schizogony ruptures infected RBCs cyclically, releasing bursts of toxic **Haemozoin** pigment.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "पोथी *Anopheles* लामखुट्टेले टोक्दा मानव रगतमा प्रवेश गर्ने *Plasmodium* को **संक्रामक अवस्था (Infective stage for man)** कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which stage of *Plasmodium* is injected by an infected female *Anopheles* mosquito into humans as the **infective stage**?",
        ),
      ],
      options: [
        opt("a", "Gametocyte (गेमेटोसाइट)", "Gametocyte"),
        opt("b", "Sporozoite (स्पोरोजोइट)", "Sporozoite"),
        opt("c", "Ookinete (उकिनेट)", "Ookinete"),
        opt("d", "Trophozoite (ट्रोफोजोइट)", "Trophozoite"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "गेमेटोसाइट मानवबाट लामखुट्टेमा सर्ने संक्रामक अवस्था हो।",
            en: "Gametocytes are the infective stage transmitted from human back to mosquito.",
          },
          c: {
            ne: "उकिनेट लामखुट्टेको आमाशयमा बन्ने गतिशील युग्मनज हो।",
            en: "Ookinete forms inside the mosquito stomach.",
          },
          d: {
            ne: "ट्रोफोजोइट RBC भित्रको पोषण अवस्था हो।",
            en: "Trophozoite is the feeding ring stage inside RBCs.",
          },
        }),
        explanation: {
          ne: [p("लामखुट्टेको थुकग्रन्थीमा जम्मा भएका **Sporozoites** टोकाइको माध्यमबाट मानव रगत हुँदै कलेजोमा पुग्छन्।")],
          en: [
            p(
              "Sickle-shaped **Sporozoites** reside in the mosquito salivary glands and infect human hepatocytes first.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-comp-c-web",
    code: "c11-comp-t4-c-arrays-strings-functions",
    titleNe: "C प्रोग्रामिङ: Array (1D/2D), String Functions र User-Defined Function",
    titleEn: "C Programming: 1D/2D Arrays, String Manipulation & User-Defined Functions",
    prefix: "NEB 11 Computer 4: C Arrays & Functions",
    lessonNe: [
      p(
        "समान डेटा प्रकारका धेरै मान एउटै नाममा भण्डारण गर्न **Array** प्रयोग गरिन्छ (`int marks[5];` मा सूचकाङ्क **`0` देखि `n-1`** सम्म हुन्छ)। अक्षरहरूको समूह (**String**) `\\0` (Null character) बाट अन्त्य हुन्छ, जसलाई `<string.h>` ले सम्हाल्छ।",
      ),
      table(
        ["प्रमुख विषय", "C सिन्ट्याक्स / फलन", "व्यावहारिक कार्य र उदाहरण"],
        [
          [
            "1D Array (खोज र क्रम)",
            "`int a[50];` (`for` लूप `i = 0` देखि `n-1`)",
            "N विद्यार्थीको औसत वा उच्चतम अंक (Max) निकाल्ने",
          ],
          [
            "2D Matrix योग/ट्रान्सपोज",
            "`int A[3][3], B[3][3];` (Nested `for` लूप)",
            "`C[i][j] = A[i][j] + B[i][j]` वा `T[j][i] = A[i][j]`",
          ],
          [
            "`<string.h>` फलनहरू",
            "`strlen(), strcpy(), strcat(), strcmp(), strrev()`",
            "`strcmp(s1, s2) == 0` भए दुई स्ट्रिङ ठ्याक्कै बराबर!",
          ],
          [
            "User-Defined Function",
            "Prototype → Call → Definition",
            "Return र Argument वा Recursion (`fact(n)`) बाट कोड पुन:प्रयोग",
          ],
        ],
        "NEB Class 11 C प्रोग्रामिङका प्रमुख प्रयोगात्मक कम्पोनेन्टहरू",
      ),
    ],
    lessonEn: [
      p(
        "Arrays in C allocate **contiguous memory**: `int arr[5]` spans indices `arr[0]` to `arr[4]` (never `arr[5]`, which overflows!). C strings are `char[]` arrays terminated by `'\\0'` — always size a 5-letter word as `char name[6]` or larger.\n\n**Top Board Programs:** Largest element in an Array, Bubble Sort (ascending/descending), `3x3` Matrix Addition / Transpose, Palindrome string check (`strrev` or two-pointer loop), and Factorial/Fibonacci via Functions.",
      ),
    ],
    noteNe: [
      p(
        "**बोर्ड परीक्षा कोड टिप्स:** C मा `strcmp(a, b)` ले बराबर भए **`0`** फर्काउँछ (`if (strcmp(a, b) == 0)` — केवल `if (strcmp(a, b))` लेख्दा उल्टो काम गर्छ!)।",
      ),
    ],
    noteEn: [
      p(
        'Watch out for `scanf("%s", str)` vs `fgets()`: `%s` stops at the first whitespace! Also remember `strcmp(s1, s2)` returns **`0`** on exact equality.',
      ),
    ],
    exampleNe: [
      p("कुनै संख्या `n` को भाज्य (**Factorial**) निकाल्ने Recursive C Function को मुख्य तर्क लेख्नुहोस्।"),
      step(1, "`int fact(int n) { if (n <= 1) return 1; return n * fact(n - 1); }`"),
      step(2, "`fact(4)` कल गर्दा `4 * 3 * 2 * 1 = 24` फिर्ता आउँछ।"),
    ],
    exampleEn: [
      p("Declare and transpose a `2x3` integer matrix `A` into `3x2` matrix `T`."),
      step(
        1,
        "Loop `i = 0..1` and `j = 0..2`, assigning **`T[j][i] = A[i][j];`** cleanly swapping rows with columns.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "C प्रोग्रामिङमा यदि `int arr[5] = {10, 25, 30, 45, 50};` घोषित गरिएको छ भने `arr[3] + arr[0]` को मान कति निस्कन्छ ?",
        ),
      ],
      en: [
        p(
          "In C, given `int arr[5] = {10, 25, 30, 45, 50};`, what integer value does `arr[3] + arr[0]` evaluate to?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 55,
        tolerance: 0,
        explanation: {
          ne: [p("शून्य-आधारित सूचकाङ्कमा `arr[0] = 10` र `arr[3] = 45`, तसर्थ $45 + 10 = 55$।")],
          en: [p("C arrays are 0-indexed: `arr[0] = 10` and `arr[3] = 45`, so $45 + 10 = 55$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-comp-c-web",
    code: "c11-comp-t5-html5-css3-responsive-web",
    titleNe: "वेब टेक्नोलोजी: HTML5 Semantic Tags, Tables/Forms र CSS3 Box Model",
    titleEn: "Web Technology (NEB 11): HTML5 Tables, Forms & CSS3 Box Model / Selectors",
    prefix: "NEB 11 Computer 5: HTML5 & CSS3",
    lessonNe: [
      p(
        "NEB Class 11 वेब प्रविधि एकाइमा वेबसाइट संरचना तयार गर्न **HTML5** (`<table>`, `<form>`, `<header>`, `<nav>`, `<section>`) र आकर्षण/लेआउट दिन **CSS3** (Inline, Internal, External CSS, Class `.cls` vs ID `#id`, र Box Model: Content → Padding → Border → Margin) अभ्यास गरिन्छ।",
      ),
      table(
        ["CSS / HTML अवधारणा", "ट्याग वा गुण", "मुख्य कार्य र उदाहरण"],
        [
          ["**Table मर्जिङ**", "`colspan` / `rowspan`", "तेर्सो वा ठाडो कोठाहरू (Cells) आपसमा गाभ्न"],
          [
            "**HTML Form Controls**",
            '`<input type="text|radio|checkbox|password">`',
            "रेडियो बटन एउटै रोज्न एउटै **`name`** गुण अनिवार्य राख्नुपर्छ!",
          ],
          [
            "**CSS Selectors**",
            "Element `p`, Class `.card`, ID `#hero`",
            "**ID (`#`)** पेजमा अद्वितीय (Unique) र उच्च प्राथमिकता, **Class (`.`)** पुन:प्रयोग्य",
          ],
          [
            "**CSS Box Model**",
            "`margin` / `border` / `padding` / `width`",
            "Padding = Border **भित्र**को खाली ठाउँ; Margin = Border **बाहिर**को दूरी",
          ],
        ],
        "HTML5 र CSS3 परीक्षामा सोधिने व्यावहारिक नियम",
      ),
    ],
    lessonEn: [
      p(
        'Separate concerns cleanly on the web:\n- **HTML5** defines structure & semantics (`<h1>`–`<h6>`, `<ul>/<ol>`, `<table border>`, `<form method="post">`). Always give `<input type="radio">` options the **same `name`** attribute so only one choice selects at a time.\n- **CSS3 Cascade Priority:** Inline `style="..."` > `#id` selector > `.class` selector > element `tag` selector.',
      ),
    ],
    noteNe: [
      p(
        '**बोर्ड प्रश्न ध्यान दिनुहोस्:** HTML तालिकामा `rowspan="2"` ले **तलका २ पङ्क्ति (Rows)** गाभ्छ भने `colspan="3"` ले **दायाँतिर ३ स्तम्भ (Columns)** एउटै सेलमा गाभ्छ!',
      ),
    ],
    noteEn: [
      p(
        "CSS Box Model mnemonic (inside-out): **Content → Padding → Border → Margin**. Total rendered width in default `content-box` adds width + 2×padding + 2×border!",
      ),
    ],
    exampleNe: [
      p("HTML Form मा प्रयोगकर्ताले 'Male' वा 'Female' मध्ये **एक मात्र** छान्न पाउने गरी रेडियो बटन कसरी लेखिन्छ ?"),
      step(
        1,
        '`<input type="radio" name="gender" value="M"> Male` र `<input type="radio" name="gender" value="F"> Female` (दुवैमा `name="gender"` एउटै राखेर)।',
      ),
    ],
    exampleEn: [
      p('Compare `<ol type="A">` vs `<ul>` and External CSS linking tag inside `<head>`.'),
      step(
        1,
        '`<ol type="A">` yields `A, B, C...` ordered list; External stylesheet attaches via `<link rel="stylesheet" href="style.css">`.',
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "CSS Box Model मा **Content र Border बीचको भित्री खाली ठाउँ** लाई के भनिन्छ र HTML तालिकामा तेर्सो सेल गाभ्न कुन attribute प्रयोग हुन्छ ?",
        ),
      ],
      en: [
        p(
          "In CSS Box Model, which property controls space **inside** the border around content, and which HTML attribute merges cells horizontally?",
        ),
      ],
      options: [
        opt("a", "margin / rowspan", "margin / rowspan"),
        opt("b", "padding / colspan", "padding / colspan"),
        opt("c", "margin / colspan", "margin / colspan"),
        opt("d", "padding / rowspan", "padding / rowspan"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'margin' border बाहिर हुन्छ र 'rowspan' ठाडो (rows) गाभ्छ।",
            en: "'margin' sits outside border and 'rowspan' merges vertically.",
          },
          c: { ne: "'margin' बाहिरी दूरी हो, भित्री होइन।", en: "'margin' is outer spacing." },
          d: { ne: "'rowspan' ठाडो पङ्क्ति गाभ्न प्रयोग हुन्छ।", en: "'rowspan' merges rows vertically." },
        }),
        explanation: {
          ne: [p("Border भित्रको दूरी **padding** हो र तेर्सो स्तम्भ गाभ्ने HTML attribute **colspan** हो।")],
          en: [
            p(
              "**padding** spaces content inside the border; **colspan** spans table cells horizontally across columns.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-acc-principles",
    code: "c11-acc-t3-subsidiary-cash-book-brs",
    titleNe: "त्रि-स्तम्भीय नगद किताब (Triple Column Cash Book) र बैङ्क समाधान विवरण (BRS)",
    titleEn: "Triple Column Cash Book, Subsidiary Books & Bank Reconciliation Statement (BRS)",
    prefix: "NEB 11 Account 3: Cash Book & BRS",
    lessonNe: [
      p(
        "नगद र बैङ्क कारोबार दुवैको साथसाथै छुट (**Discount**) समेत अभिलेख राखिने खातालाई **Triple Column Cash Book** भनिन्छ। यसमा एउटै कारोबारले नगद र बैङ्क दुवै महल असर पार्दा (**Bank बाट नगद झिक्दा वा नगद Bank मा जम्मा गर्दा**) दोहोरो पट्टि **`Contra Entry (C)`** लेखिन्छ!",
      ),
      table(
        ["BRS समायोजन कारण (Cash Book आधार लिँदा)", "Pass Book मा असर", "Cash Book Balance मा के गर्ने ?"],
        [
          ["Cheque issued / drawn but **not yet presented**", "Bank मा घट्न बाँकी (बढी देखिन्छ)", "**Add (+)**"],
          [
            "Cheque deposited / paid in but **not yet cleared**",
            "Bank मा बढ्न बाँकी (कम देखिन्छ)",
            "**Less (-)**",
          ],
          ["Bank charges / interest on overdraft debited by Bank", "Bank ले सिधै घटायो", "**Less (-)**"],
          ["Direct deposit by customer / dividend collected by Bank", "Bank ले सिधै बढायो", "**Add (+)**"],
        ],
        "Bank Reconciliation Statement (BRS — Pass Book तर्फ मिल्ने नियम)",
      ),
    ],
    lessonEn: [
      p(
        "**Contra Entry (`C`) Rules in Triple-Column Cash Book:**\n1. **Cash deposited into Bank:** Dr. *Bank column* (`To Cash A/c` — `C`), Cr. *Cash column* (`By Bank A/c` — `C`).\n2. **Cash withdrawn from Bank for office use:** Dr. *Cash column* (`To Bank A/c` — `C`), Cr. *Bank column* (`By Cash A/c` — `C`).\n*(Caution: Drawing cash for **personal** use is Drawings, NOT a Contra Entry!)*\n\n**Subsidiary Books:** *Purchase Book* and *Sales Book* record **ONLY credit purchases/sales of goods** — cash transactions and fixed-asset purchases NEVER enter them!",
      ),
    ],
    noteNe: [
      p(
        "**BRS जादुई नियम (Pass Book अनुकूल बनाउँदा):** जब सुरुआती ब्यालेन्स **Dr. Balance as per Cash Book (Favourable)** हुन्छ, *Pass Book बढेको कारण* **Add** गर्नुहोस् र *Pass Book घटेको कारण* **Less** गर्नुहोस् (**Overdraft / Cr. Balance** भए ठ्याक्कै उल्टो गर्नुहोस्!)।",
      ),
    ],
    noteEn: [
      p(
        "BRS golden check: When reconciling *from* **Favourable Cash Book** *to* **Pass Book**, mimic whatever the Bank Pass Book currently reflects: Add unpresented cheques & direct bank credits; Subtract uncollected cheques & bank charges.",
      ),
    ],
    exampleNe: [
      p(
        "Cash Book अनुसार अनुकूल मौज्दात रु. ५०,००० छ। रु. १२,००० को चेक काटियो तर बैंकमा साटिएको छैन र रु. ५,००० को ग्राहक चेक बैंकमा जम्मा गरेको क्लियर हुन बाँकी छ। Pass Book मौज्दात कति हुन्छ ?",
      ),
      step(1, "सुरुआती Cash Book: `50,000` + Unpresented cheque `12,000` = `62,000`।"),
      step(2, "घटाउने (Uncollected cheque): `62,000 - 5,000` = **रु. ५७,०००** (Balance as per Pass Book)।"),
    ],
    exampleEn: [
      p("Does buying office furniture on credit from Global Furnishing enter the Purchase Book?"),
      step(
        1,
        "**No!** Purchase Book records credit purchases of *merchandise meant for resale* only; credit furniture enters **Journal Proper**.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "नगद किताब अनुसार बैंक मौज्दात रु. ४०,००० छ। रु. ८,००० को चेक जारी गरिएको तर भुक्तानी नभएको (`not presented`), र बैंकले रु. १,००० सेवा शुल्क (`Bank charges`) काटेको छ भने **Pass Book मौज्दात** कति रुपैयाँ हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Favourable Cash Book balance is NPR 40,000. Cheques issued but unpresented total NPR 8,000, and bank debited NPR 1,000 charges. Find the **Pass Book balance** in NPR.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 47000,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "Pass Book Balance $= 40,000 + 8,000\\text{ (unpresented)} - 1,000\\text{ (charges)} = \\text{रु. } 47,000$।",
            ),
          ],
          en: [p("$40,000 + 8,000 - 1,000 = \\text{NPR } 47,000$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-acc-adjustments",
    code: "c11-acc-t4-final-accounts-adjustments-depreciation",
    titleNe: "अन्तिम खाता (समायोजनसहित) र ह्रासकट्टी (SLM vs WDV Depreciation)",
    titleEn: "Final Accounts with Year-End Adjustments & Depreciation Methods (SLM vs WDV)",
    prefix: "NEB 11 Account 4: Final Accounts & Depreciation",
    lessonNe: [
      p(
        "**Final Accounts** (Trading A/c → Profit & Loss A/c → Balance Sheet) तयार गर्दा Trial Balance बाहिर दिइने प्रत्येक **समायोजन (Adjustment)** ले सधैँ **दुई ठाउँमा** प्रभाव पार्छ!",
      ),
      table(
        ["Trial Balance बाहिरको समायोजन", "पहिलो स्थान (Trading / P&L)", "दोस्रो स्थान (Balance Sheet)"],
        [
          ["Closing Stock", "Trading Cr. मा", "Current Assets मा"],
          ["Outstanding Expense (तिर्न बाँकी)", "सम्बन्धित खर्चमा **Add (+)**", "Current Liabilities मा"],
          ["Prepaid Expense (अग्रिम तिरेको)", "सम्बन्धित खर्चबाट **Less (-)**", "Current Assets मा"],
          ["Depreciation on Fixed Asset", "P&L Dr. मा खर्च", "Balance Sheet मा सोही Asset बाट **Less (-)**"],
          [
            "Provision for Bad Debts (New)",
            "P&L Dr. मा (Add: New Bad Debts)",
            "Sundry Debtors बाट **Less (-)**",
          ],
        ],
        "प्रत्येक समायोजनको दोहोरो लेखा प्रभाव (Dual Posting)",
      ),
    ],
    lessonEn: [
      p(
        "**Depreciation Comparison:**\n1. **Straight Line Method (Fixed Installment / SLM):** Equal annual depreciation $= \\frac{\\text{Original Cost} - \\text{Scrap Value}}{\\text{Useful Life}}$, charged on **original cost** every year.\n2. **Diminishing / Written-Down Value Method (WDV):** Annual depreciation $= \\text{Book Value (Opening WDV)} \\times \\text{Rate}\\%$, decreasing steadily each year while repair costs rise.\n\n**Capital vs Revenue Expenditure:** Buying machinery or extending capacity = **Capital** (Balance Sheet Asset); routine servicing/painting = **Revenue** (P&L Expense).",
      ),
    ],
    noteNe: [
      p(
        "**Trial Balance भित्र vs बाहिरको जाल:** यदि **Trial Balance भित्रै** *Outstanding Salary* वा *Closing Stock* दिइएको छ भने केवल **एक मात्र स्थान (Balance Sheet)** मा राख्नुहोस् — P&L वा Trading मा नराख्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Single vs Double Rule: Adjustments **outside** Trial Balance go to **TWO places**; adjusted items already **inside** Trial Balance go to **ONE place** only!",
      ),
    ],
    exampleNe: [
      p("रु. १,००,००० को मेसिन १०% **WDV (घट्दो शेष)** विधिबाट २ वर्षपछि कति Book Value रहन्छ ?"),
      step(1, "वर्ष १ ह्रास: `1,00,000 × 10% = 10,000` → वर्ष १ अन्त्यमा मूल्य = **रु. ९०,०००**।"),
      step(
        2,
        "वर्ष २ ह्रास (WDV मा): `90,000 × 10% = 9,000` → वर्ष २ अन्त्यमा Book Value = `90,000 - 9,000` = **रु. ८१,०००**।",
      ),
    ],
    exampleEn: [
      p(
        "Calculate Gross Profit if Sales = NPR 250,000, Opening Stock = 40,000, Purchases = 140,000, Wages = 20,000, Closing Stock = 50,000.",
      ),
      step(
        1,
        "Cr Total (`250k + 50k = 300k`) minus Dr Total (`40k + 140k + 20k = 200k`) = **Gross Profit NPR 100,000**.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "रु. २,००,००० मा खरिद गरिएको उपकरणमा **१०% वार्षिक घट्दो शेष विधि (WDV)** अनुसार **दोस्रो वर्षको अन्त्यमा** कति **अन्तिम मूल्य (Book Value)** बाँकी रहन्छ ?",
        ),
      ],
      en: [
        p(
          "Equipment bought for NPR 200,000 depreciates at **10% p.a. on Diminishing Balance (WDV)**. Find its **Book Value at the end of Year 2**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 162000,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "वर्ष १ पछि $= 200,000 \\times 0.9 = 180,000$; वर्ष २ पछि $= 180,000 \\times 0.9 = \\text{रु. } 162,000$।",
            ),
          ],
          en: [
            p(
              "Year 1 end: $200,000 - 20,000 = 180,000$; Year 2 depreciation: $18,000$ → Book Value $= \\text{NPR } 162,000$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-eco-micro",
    code: "c11-eco-t3-production-law-variable-proportions-cost",
    titleNe: "उत्पादन र लागत: परिवर्तनशील अनुपातको नियम र अल्पकालीन लागत वक्र (SAC/SMC)",
    titleEn: "Theory of Production (Law of Variable Proportions) & Short-Run Cost/Revenue Curves",
    prefix: "NEB 11 Economics 3: Production & Costs",
    lessonNe: [
      p(
        "अल्पकालमा पुँजी/भूमि स्थिर राखी श्रम मात्र थप्दै जाँदा कुल उत्पादन (**TP**), औसत उत्पादन (**AP**) र सीमान्त उत्पादन (**MP**) मा ३ चरण देखा पर्छन् — यसलाई **परिवर्तनशील अनुपातको नियम (Law of Variable Proportions)** भनिन्छ।",
      ),
      table(
        ["अवस्था (Stage)", "TP, AP र MP को व्यवहार", "विवेकशील उत्पादक निर्णय"],
        [
          [
            "**प्रथम चरण (Increasing Returns)**",
            "TP छिटो बढ्छ; AP उच्चतम बिन्दुमा पुग्दा `AP = MP` हुन्छ",
            "अझै श्रम थप्न सकिन्छ",
          ],
          [
            "**दोस्रो चरण (Diminishing Returns)**",
            "`TP` घट्दो दरमा बढ्दै **उच्चतम** पुग्छ; **`MP = 0` हुँदा TP अधिकतम**",
            "**सधैँ यही चरणमा उत्पादन गर्नुपर्छ!**",
          ],
          [
            "**तेस्रो चरण (Negative Returns)**",
            "`TP` घट्न थाल्छ; **`MP` ऋणात्मक** (`< 0`) हुन्छ",
            "अकुशल चरण — कहिल्यै नजाने",
          ],
        ],
        "परिवर्तनशील अनुपात नियमका तीन चरणहरू",
      ),
      m("TC = TFC + TVC, \\qquad AC = AFC + AVC, \\qquad MC_n = TC_n - TC_{n-1}"),
    ],
    lessonEn: [
      p(
        "Understand three key microeconomic geometry truths tested in NEB 11:\n1. **MP cuts AP at AP's maximum**, just as **SMC cuts both SAVC and SAC at their minimum points from below**!\n2. **TFC (Total Fixed Cost)** is a horizontal straight line; **AFC** is a rectangular hyperbola falling smoothly toward zero without ever touching the X-axis.\n3. **Under Perfect Competition:** $P = AR = MR$ (a horizontal line because the firm is a price taker); under Monopoly: both $AR$ and $MR$ slope downward with $MR$ strictly below $AR$ (at twice the slope).",
      ),
    ],
    noteNe: [
      p(
        "**बोर्ड परीक्षा सूत्र:** जब **कुल उत्पादन (TP) अधिकतम** हुन्छ, त्यही बिन्दुमा **सीमान्त उत्पादन (MP) शून्य** हुन्छ; अनि **MC वक्रले सधैँ AC वक्रको न्यूनतम बिन्दुमा तलबाट काट्छ!**",
      ),
    ],
    noteEn: [
      p(
        "Universal marginal-average rule: Whenever marginal falls below average (`MC < AC`), average is pulled down; whenever `MC > AC`, average rises — forcing `MC = AC` strictly at minimum `AC`.",
      ),
    ],
    exampleNe: [
      p(
        "यदि `Q = 4` एकाइमा कुल लागत (`TC`) रु. ५०० र `Q = 5` एकाइमा `TC` रु. ५८० छ, तथा `TFC = रु. २००` भए `Q = 5` मा **MC** र **AVC** कति हुन्छ ?",
      ),
      step(1, "**MC** = $580 - 500 = \\text{रु. } 80$।"),
      step(
        2,
        "**TVC** = $TC - TFC = 580 - 200 = 380 \\implies \\mathbf{AVC} = \\frac{380}{5} = \\text{रु. } 76$।",
      ),
    ],
    exampleEn: [
      p("Why does Stage II remain the only rational production zone?"),
      step(
        1,
        "Because in Stage I fixed factors aren't fully utilized, while in Stage III marginal product is negative (`MP < 0`), lowering total output despite paying more workers.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "कुनै फर्मको स्थिर लागत (`TFC`) रु. १०० छ र ५ एकाइ उत्पादन गर्दा कुल लागत (`TC`) रु. ३५० छ भने **औसत परिवर्तनशील लागत (`AVC`)** कति रुपैयाँ हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If Total Fixed Cost (`TFC`) is NPR 100 and Total Cost (`TC`) at 5 units of output is NPR 350, calculate **Average Variable Cost (`AVC`)** per unit.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 50,
        tolerance: 0,
        explanation: {
          ne: [p("$TVC = TC - TFC = 350 - 100 = 250 \\implies AVC = \\frac{250}{5} = \\text{रु. } 50$।")],
          en: [p("$TVC = 350 - 100 = 250$, hence $AVC = 250 / 5 = \\text{NPR } 50$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-eco-macro-nepal",
    code: "c11-eco-t4-national-income-gdp-nepal-economy",
    titleNe: "राष्ट्रिय आय मापन (GDP vs GNP) र नेपालको कृषि, पर्यटन तथा विप्रेषण",
    titleEn: "National Income Accounting (GDP/GNP/NNP) & Pillars of Nepal's Economy",
    prefix: "NEB 11 Economics 4: GDP & Nepal Economy",
    lessonNe: [
      p(
        "एक आर्थिक वर्षभित्र देशको भौगोलिक सीमाभित्र उत्पादित सम्पूर्ण अन्तिम वस्तु तथा सेवाको बजार मूल्य नै **कुल गार्हस्थ्य उत्पादन (GDP)** हो। स्वदेश र विदेशमा रहेका देशका नागरिकले कमाएको खुद वैदेशिक आय (**NFIA**) जोड्दा **कुल राष्ट्रिय उत्पादन (GNP)** बन्दछ:",
      ),
      m("GNP = GDP + \\text{NFIA}, \\qquad NNP = GNP - \\text{Depreciation}"),
      table(
        ["अवधारणा", "गणना सूत्र र प्रमुख भिन्नता", "नेपालको आर्थिक सन्दर्भ"],
        [
          [
            "**GDP (Gross Domestic Product)**",
            "सीमाभित्र उत्पादन (**$C + I + G + (X - M)$**)",
            "कृषि (~२४%), सेवा (~६१%), उद्योग (~१४%) योगदान",
          ],
          [
            "**GNP (Gross National Product)**",
            "`GDP + Net Factor Income from Abroad (NFIA)`",
            "नेपाली नागरिक/कम्पनीले विदेशबाट कमाएको खुद आय थपिन्छ",
          ],
          [
            "**Per Capita Income (प्रतिव्यक्ति आय)**",
            "`Total National Income / Total Population`",
            "नागरिकको औसत जीवनस्तर मापन सूचक",
          ],
          [
            "**विप्रेषण (Remittance)**",
            "वैदेशिक रोजगारीबाट देश भित्रिने आय (**GDP को ~२३–२५%**)",
            "गरिबी न्यूनीकरण र विदेशी मुद्रा सञ्चिति आधार, तर उपभोगमुखी जोखिम",
          ],
        ],
        "राष्ट्रिय आयका मुख्य सूत्र र नेपालको अर्थतन्त्रका आधारस्तम्भ",
      ),
    ],
    lessonEn: [
      p(
        "Three National Income calculation methods yield the exact same total if free of **Double Counting**:\n1. **Product / Value Added Method:** Sum `Gross Value Added` at each stage (avoid counting intermediate flour when counting bread!).\n2. **Income Method:** `Rent + Wages + Interest + Profit + Mixed Income`.\n3. **Expenditure Method:** $Y = C + I + G + (X - M)$.\n\nNotice **NI at Factor Cost** $= NNP_{MP} - \\text{Net Indirect Taxes}$, and avoid counting **transfer payments** (old-age allowances, gifts, scholarships) or second-hand goods sales in GDP!",
      ),
    ],
    noteNe: [
      p(
        "**दुई पटक गणना (Double Counting) बाट बच्ने उपाय:** राष्ट्रिय आयमा केवल **अन्तिम वस्तु र सेवा** को मूल्य वा हरेक चरणको **मूल्य अभिवृद्धि (Value Added)** मात्र जोडिन्छ — मध्यवर्ती कच्चा पदार्थ दोहोर्याएर जोडिँदैन!",
      ),
    ],
    noteEn: [
      p(
        "Exam catch: Excluded from GDP are **transfer payments** (pensions, unemployment relief), **intermediate inputs**, **non-market unpaid housework**, and **resale of existing assets**.",
      ),
    ],
    exampleNe: [
      p(
        "यदि `GDP = रु. ५० खरब`, विदेशबाट नेपालीले पठाएको कारक आय = `रु. ८ खरब` र विदेशीले नेपालबाट लगेको कारक आय = `रु. ३ खरब` भए **GNP** कति हुन्छ ?",
      ),
      step(1, "$\\text{NFIA} = 8 - 3 = \\text{रु. } 5\\text{ खरब}$।"),
      step(2, "$GNP = 50 + 5 = \\text{रु. } 55\\text{ खरब}$।"),
    ],
    exampleEn: [
      p("Compute Value Added if a bakery buys flour for NPR 40 and bakes bread sold for NPR 95."),
      step(
        1,
        "Value Added $= 95 - 40 = \\text{NPR } 55$ (counting only $95 + 40$ would double-count flour!).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एक अर्थव्यवस्थामा उपभोग खर्च `C = 600`, लगानी `I = 200`, सरकारी खर्च `G = 150`, निर्यात `X = 80` र आयात `M = 130` (सबै अर्बमा) छ भने **GDP ($C + I + G + X - M$)** कति अर्ब हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Using the expenditure method with $C = 600$, $I = 200$, $G = 150$, Exports $X = 80$, and Imports $M = 130$ (in billion), calculate **GDP**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 900,
        tolerance: 0,
        explanation: {
          ne: [p("$GDP = 600 + 200 + 150 + (80 - 130) = 950 - 50 = \\text{रु. } 900$ अर्ब।")],
          en: [p("$GDP = 600 + 200 + 150 + (80 - 130) = 900$ billion.")],
        },
      },
    },
  },
  {
    parentCode: "c11-eng-lang-lit",
    code: "c11-eng-t2-neb11-grammar-essay-report-review",
    titleNe: "NEB Class 11 English: Word Formation, Grammar Mastery & Formal Reports/Reviews",
    titleEn: "NEB 11 English Mastery: Syntax Transformations, Formal Reports & Literature Analysis",
    prefix: "NEB 11 English 2: Grammar & Formal Writing",
    lessonNe: [
      p(
        "कक्षा ११ को अनिवार्य अंग्रेजी परीक्षा (७५ अंक लिखित) मा व्याकरण खण्ड (**Word Classes, Reported Speech, Subjunctive, Modals of Deduction, Inversions**) र लेखन खण्ड (**Formal Report, Opinion Essay, Email/Letter, Book/Film Review, Literature Short Questions**) बाट प्रश्न आउँछन्।",
      ),
      table(
        ["NEB 11 व्याकरण/लेखन बुँदा", "प्रमुख नियम / ढाँचा", "सटीक उदाहरण"],
        [
          [
            "**Modals of Past Deduction**",
            "`must have + V3` (पक्का अनुमान); `can't have + V3` (असम्भव)",
            "The streets are flooded; it **must have rained** heavily.",
          ],
          [
            "**Inversion (`Seldom / Never / Not only`)**",
            "वाक्यको सुरुमा नकारात्मक adverb आए `Aux + Subject + V`",
            "**Seldom have I seen** such dedication.",
          ],
          [
            "**Formal Report Format**",
            "`To, From, Date, Subject` → Introduction → Findings → Conclusion & Recommendations",
            "Investigation / Survey Report on Library Facilities",
          ],
          [
            "**Literature Analysis**",
            "कविता/कथाको **Literal meaning** मात्र नलेखी **Theme, Symbolism, Irony** जोड्ने",
            "E.g., contrast appearance vs reality cleanly",
          ],
        ],
        "NEB Class 11 अंग्रेजी बोर्ड परीक्षाका उच्च अंकदायी कौशलहरू",
      ),
    ],
    lessonEn: [
      p(
        "High-yield NEB Class 11 grammar contrasts often missed by students:\n1. **Past Speculation:** Use **`must have + V3`** (near certainty positive), **`might/could have + V3`** (possibility), and **`couldn't / can't have + V3`** (logical impossibility — NEVER *mustn't have* for deduction!).\n2. **`Wish / If only`:** Present regret takes **Past Simple (`were / V2`)**; past unchangeable regret takes **Past Perfect (`had + V3`)** (*I wish I **had studied** earlier*).\n3. **Short Literary Answers (2 marks):** Start directly with the question's core answer in sentence 1, then back it with one textual detail.",
      ),
    ],
    noteNe: [
      p(
        "**सावधानी (Modal Deduction Trap):** 'पक्कै भएन होला' भन्ने तार्किक असम्भव अनुमान जनाउँदा *mustn't have* लेखिँदैन — सधैँ **`can't have + V3`** वा **`couldn't have + V3`** लेखिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Key deduction rule: Positive logical certainty in the past = **`must have + V3`**; negative logical impossibility = **`can't have + V3`** (never *mustn't have*).",
      ),
    ],
    exampleNe: [
      p("नकारात्मक/उल्टो क्रम (Inversion) बाट सुरु गर्नुहोस्: *I have never witnessed such hospitality before.*"),
      step(
        1,
        "`Never` अगाडि ल्याई सहायक क्रिया `have` कर्ताअघि राख्नुहोस्: **Never before have I witnessed such hospitality.**",
      ),
    ],
    exampleEn: [
      p(
        "Complete past regret: *I left my umbrella at home and got soaked. If only I ______ (check) the forecast!*",
      ),
      step(1, "Unchangeable past regret uses Past Perfect: **had checked**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "तार्किक अनुमान पूरा गर्नुहोस्: *Ramesh was in Pokhara with us all week; he ______ attended yesterday's Kathmandu meeting!*",
        ),
      ],
      en: [
        p(
          "Pick the accurate past modal deduction: *Ramesh was with us in Pokhara all week; he ______ attended yesterday's Kathmandu seminar.*",
        ),
      ],
      options: [
        opt("a", "mustn't have", "mustn't have"),
        opt("b", "can't have", "can't have"),
        opt("c", "shouldn't have", "shouldn't have"),
        opt("d", "wouldn't have to", "wouldn't have to"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'mustn't have' अनुमान (deduction) को लागि अंग्रेजीमा प्रयोग हुँदैन।",
            en: "'mustn't have' is not used for logical past deduction.",
          },
          c: {
            ne: "'shouldn't have' ले पछि पछुतो/गल्ती ('गर्न नहुने थियो') बुझाउँछ।",
            en: "'shouldn't have' means he did go but wrongly.",
          },
          d: { ne: "अर्थ असंगत छ।", en: "Wrong meaning." },
        }),
        explanation: {
          ne: [
            p(
              "कुनै कुरा विगतमा हुनै नसक्ने पक्का प्रमाण भए **Modal Deduction** मा **`can't have + V3`** प्रयोग गरिन्छ।",
            ),
          ],
          en: [p("**`can't have + V3`** expresses near-certain logical impossibility in the past.")],
        },
      },
    },
  },
  {
    parentCode: "c11-nep-sahitya",
    code: "c11-nep-t2-neb11-vyakaran-samas-sandhi-nibandha",
    titleNe: "कक्षा ११ नेपाली व्याकरण र लेखन: तत्सम/तद्भव, पदसङ्गति, भाषिक शुद्धता र समालोचना",
    titleEn: "NEB 11 Nepali Grammar & Literary Analysis: Tatsam/Tadbhav, Padasangati & Essay",
    prefix: "NEB 11 Nepali 2: Vyakaran & Samiksha",
    lessonNe: [
      p(
        "कक्षा ११ को अनिवार्य नेपालीमा उच्चस्तरीय **पदसङ्गति (लिङ्ग, वचन, पुरुष, आदर मेल)**, **शब्दस्रोत (तत्सम, तद्भव, आगन्तुक)**, **सन्धि–समास**, **चिठी/निवेदन/सम्पादकीय**, र पाठगत **समीक्षात्मक व्याख्या** बाट प्रश्नहरू आउँछन्।",
      ),
      table(
        ["शब्दस्रोत वर्ग", "परिभाषा र पहिचान", "सटीक उदाहरणहरू"],
        [
          ["**तत्सम शब्द**", "संस्कृतबाट रूप नफेरिई जस्ताको तस्तै नेपालीमा आएका", "अग्नि, दुग्ध, पुष्प, सूर्य, कर्ण, मयूर"],
          [
            "**तद्भव शब्द**",
            "संस्कृतबाट प्राकृत हुँदै नेपाली बोलीचालीमा रूप फेरिएर आएका",
            "आगो (`अग्नि`), दूध (`दुग्ध`), फूल (`पुष्प`), कान (`कर्ण`), घिउ",
          ],
          ["**झर्रो / देशज**", "नेपाली पहाड–मधेसकै मौलिक र अनुकरणात्मक शब्द", "डोको, नाम्लो, ढिँडो, झमझम, टलक्क, खुकुरी"],
          [
            "**आगन्तुक शब्द**",
            "अरबी, फारसी, अंग्रेजी, हिन्दी आदि विदेशी भाषाबाट आएका",
            "कानुन, वकिल, स्कूल, कम्प्युटर, टिकट, टेबल",
          ],
        ],
        "उत्पत्ति/स्रोतका आधारमा नेपाली शब्दको वर्गीकरण",
      ),
    ],
    lessonEn: [
      p(
        "Key Class 11 Nepali Board scoring areas:\n- **Padasangati (Agreement):** Check Honorifics (`उच्च आदर` → *गर्नुभयो / गरिबक्सियो*; `मध्यम आदर` → *गर्‍यौ / गर*; `सामान्य` → *गर्‍यो*) and Gender (`स्त्रीलिङ्ग` → *गइन्, पढिन्*) consistently throughout sentences.\n- **Editorial / Formal Letter (`सम्पादकीय / निवेदन`):** Clear recipient designation, concise subject line, factual civic problem + realistic recommendation.\n- **Literary Analysis (`विवेचना`):** Organize into **परिचय/प्रसङ्ग → मूल भाव वस्तुपरक विश्लेषण → पात्र/भाषाशैली → निष्कर्ष**.",
      ),
    ],
    noteNe: [
      p(
        "**हिज्जे र वर्णविन्यास नियम:** (१) आगन्तुक र तद्भव शब्दमा दीर्घ `ई / ऊ` पछाडि बाहेक सुरु र बीचमा सामान्यतः ह्रस्व **`इ / उ`** (*किलो, पुलिस, स्कुल*); (२) `ऋ`, `क्ष`, `त्र`, `ज्ञ`, `श`, `ष` र आधा संयुक्ताक्षर धेरैजसो **तत्सम** शब्दमा मात्र आउँछन्!",
      ),
    ],
    noteEn: [
      p(
        "Fast word-origin tip: Sanskrit clusters like `क्ष, त्र, ज्ञ, ऋ, ण` (`अक्षर, ज्ञान, मित्र, ऋण`) almost always signal **Tatsam**, whereas naturalized forms (`आँखा, काम, दूध`) are **Tadbhav**.",
      ),
    ],
    exampleNe: [
      p("शब्दस्रोत छुट्याउनुहोस्: **रात्रि**, **रात**, **कम्प्युटर**, **डोको**।"),
      step(1, "**रात्रि** = तत्सम; **रात** = तद्भव; **कम्प्युटर** = आगन्तुक (अंग्रेजी); **डोको** = झर्रो नेपाली (देशज)।"),
    ],
    exampleEn: [
      p("Correct the honorific/gender agreement: *आमा बजारबाट ताजा तरकारी किनेर ल्यायो।*"),
      step(1, "**आमा बजारबाट ताजा तरकारी किनेर ल्याउनुभयो** (उच्च आदर र स्त्रीलिङ्ग सङ्गति मिलान)।"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("देहायका शब्दहरूमध्ये **तत्सम (संस्कृतबाट जस्ताको तस्तै आएको)** र **तद्भव (फेरिएर बनेको)** जोडी कुन हो ?")],
      en: [
        p(
          "Which pair correctly matches a Sanskrit **Tatsam** word with its evolved Nepali **Tadbhav** counterpart?",
        ),
      ],
      options: [
        opt("a", "कान — कर्ण", "कान — कर्ण"),
        opt("b", "दुग्ध — दूध", "दुग्ध — दूध"),
        opt("c", "किताब — पुस्तक", "किताब — पुस्तक"),
        opt("d", "स्कुल — विद्यालय", "स्कुल — विद्यालय"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "क्रम उल्टो छ — 'कर्ण' तत्सम र 'कान' तद्भव हो।",
            en: "Order is reversed: कर्ण is Tatsam and कान is Tadbhav.",
          },
          c: { ne: "'किताब' अरबी/फारसी आगन्तुक शब्द हो।", en: "'किताब' is an Arabic/Persian loanword (आगन्तुक)." },
          d: { ne: "'स्कुल' अंग्रेजी आगन्तुक शब्द हो।", en: "'स्कुल' is an English loanword." },
        }),
        explanation: {
          ne: [p("**दुग्ध** संस्कृतको जस्ताको तस्तै तत्सम रूप हो र **दूध** त्यसैबाट रूप फेरिएर बनेको तद्भव नेपाली शब्द हो।")],
          en: [p("**दुग्ध** is pure Sanskrit Tatsam, which evolved naturally into Nepali Tadbhav **दूध**.")],
        },
      },
    },
  },
];

/**
 * NEB Class 12 Deep Coverage (Wave 6) — 10 final board modules across Zoology,
 * Computer Science, Accountancy, Economics, English, and Nepali.
 */
export const NEB12_WAVE6_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c12-bio-zoology",
    code: "c12-bio-t4-human-nervous-endocrine-sense-organs",
    titleNe: "मानव स्नायु प्रणाली (मस्तिष्क), संवेदी अङ्ग (आँखा/कान) र हर्मोन ग्रन्थीहरू",
    titleEn: "Human Brain, Nerve Impulse Conduction, Eye/Ear & Endocrine Glands",
    prefix: "NEB 12 Biology 4: Nervous & Endocrine",
    lessonNe: [
      p(
        "मानव शरीरको द्रुत नियन्त्रण **स्नायु प्रणाली (Nervous System)** ले विद्युतीय आवेग (Action Potential) बाट गर्छ भने दीर्घकालीन र रासायनिक नियन्त्रण नलिकाविहीन **अन्तःस्रावी ग्रन्थी (Endocrine Glands)** का हर्मोनले गर्छन्।",
      ),
      table(
        ["अन्तःस्रावी ग्रन्थी", "प्रमुख हर्मोन", "कार्य र कमी/बढी हुँदा लाग्ने रोग"],
        [
          [
            "**पिट्यूटरी (Master Gland)**",
            "GH (Somatotropin), TSH, ADH, Oxytocin",
            "कमी → Dwarfism; बढी → Gigantism / Acromegaly; ADH कमी → Diabetes Insipidus",
          ],
          [
            "**थाइरोइड (Thyroid)**",
            "Thyroxine ($T_4$), Calcitonin",
            "आयोडिन कमी → **Goitre (गाँड)** / Cretinism; बढी → Exophthalmic Goitre",
          ],
          [
            "**प्यान्क्रियाज (Islets of Langerhans)**",
            "**Insulin** ($\\beta$-cells) / Glucagon ($\\alpha$-cells)",
            "Insulin रगतको ग्लुकोज घटाउँछ — कमी हुँदा **Diabetes Mellitus (मधुमेह)**",
          ],
          [
            "**एड्रिनल (Adrenal Medulla)**",
            "Adrenaline (Fight-or-Flight)",
            "आपत्कालीन अवस्थामा मुटु र रक्तचाप बढाउँछ",
          ],
        ],
        "प्रमुख मानव अन्तःस्रावी ग्रन्थी, हर्मोन र विकारहरू",
      ),
    ],
    lessonEn: [
      p(
        "Three high-yield Human Physiology clusters for NEB Class 12 & CEE:\n1. **Brain Divisions:** **Cerebrum** (largest — memory, reasoning, voluntary control; Gyri & Sulci); **Cerebellum** (posture, balance, smooth coordination); **Medulla Oblongata** (involuntary breathing, heartbeat, vomiting); **Hypothalamus** (thermostat, hunger, thirst, pituitary link).\n2. **Eye & Ear:** **Rods** (dim light, Rhodopsin + Vitamin A); **Cones** (colour vision in bright light); **Fovea centralis** (sharpest vision, cones only). **Organ of Corti** (cochlea = hearing); **Semicircular canals + Vestibule** (equilibrium/balance!).\n3. **Synapse & Impulse:** Resting membrane potential is **$-70\\text{ mV}$** (via $3\\text{Na}^+/2\\text{K}^+$ pump); rapid **$\\text{Na}^+$ influx** triggers depolarization; **Acetylcholine** transmits signals across chemical synapses.",
      ),
    ],
    noteNe: [
      p(
        "**मस्तिष्क र मधुमेह भेद:** (१) रगतमा ग्लुकोज नियन्त्रण गर्ने **Insulin** $\\beta$-कोषबाट निस्कन्छ र कमीले **Diabetes Mellitus** हुन्छ; पानी सन्तुलन राख्ने **ADH (Vasopressin)** कमीले **Diabetes Insipidus** हुन्छ! (२) कानमा सुन्ने अङ्ग **Cochlea (Organ of Corti)** हो भने शरीर सन्तुलन **Semicircular Canals** ले राख्छ।",
      ),
    ],
    noteEn: [
      p(
        "Memorize: **Myopia** (short-sightedness, image before retina) → fixed by **Concave lens**; **Hypermetropia** (far-sightedness) → fixed by **Convex lens**; **Cataract** → cloudy lens.",
      ),
    ],
    exampleNe: [
      p(
        "यदि रक्सी (Alcohol) सेवन गर्दा व्यक्तिको हिँडाइ र सन्तुलन बिग्रन्छ भने मस्तिष्कको कुन भाग सबैभन्दा बढी प्रभावित भएको हो ?",
      ),
      step(1, "शरीरको सन्तुलन, चाल र मांसपेशी समन्वय नियन्त्रण गर्ने **अनुमस्तिष्क (Cerebellum)** प्रभावित हुन्छ।"),
    ],
    exampleEn: [
      p("Which neuroglial cells myelinate axons inside the CNS vs PNS?"),
      step(
        1,
        "**Oligodendrocytes** myelinate axons in the CNS; **Schwann cells** form myelin sheaths with Nodes of Ranvier in the PNS.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "मानव आँखाको रेटिनाको कुन बिन्दुमा केवल **Cones** मात्र हुन्छन् र त्यहाँ सबैभन्दा तीखो (Sharpest) स्पष्ट आकृति बन्छ ?",
        ),
      ],
      en: [
        p(
          "Which spot on the human retina contains densely packed **cones** exclusively and provides the sharpest daylight vision?",
        ),
      ],
      options: [
        opt("a", "अन्धो बिन्दु (Blind Spot)", "Blind Spot (Optic disc)"),
        opt("b", "फोभिया सेन्ट्रालिस (Fovea centralis / Yellow spot)", "Fovea centralis (Macula)"),
        opt("c", "कोरोइड तह (Choroid)", "Choroid layer"),
        opt("d", "सिलियरी बडी (Ciliary body)", "Ciliary body"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Blind spot मा न त Rods न Cones — कुनै दृष्टिकोष हुँदैन।",
            en: "Blind spot lacks photoreceptors completely.",
          },
          c: { ne: "कोरोइड रक्तसञ्चार र कालो रङ तह हो।", en: "Choroid provides vascular supply." },
          d: { ne: "सिलियरी बडीले लेन्सको आकार समायोजन गर्छ।", en: "Ciliary body adjusts lens curvature." },
        }),
        explanation: {
          ne: [
            p(
              "रेटिनाको मध्य पहेँलो भाग **Fovea centralis** मा केवल Cones खचाखच रहने हुँदा त्यहाँ उच्चतम स्पष्ट दृष्टि बन्छ।",
            ),
          ],
          en: [
            p("**Fovea centralis** has only cone cells at peak density, delivering maximum visual acuity."),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-bio-zoology",
    code: "c12-bio-t5-human-reproduction-immunology-diseases",
    titleNe: "मानव प्रजनन, मासिक चक्र, खोप–प्रतिरक्षा (Immunity) र मानव रोगहरू",
    titleEn: "Human Reproduction, Gametogenesis, Immunology & Major Diseases (HIV/TB/Cancer)",
    prefix: "NEB 12 Biology 5: Reproduction & Immunity",
    lessonNe: [
      p(
        "मानवमा **शुक्रकीटजनन (Spermatogenesis — ४ सक्रिय शुक्रकीट)** र **डिम्बजनन (Oogenesis — १ परिपक्व डिम्ब + ध्रुवीय पिण्डहरू)** पछि **Fallopian tube (Ampulla)** मा निषेचन (**Fertilization**) हुन्छ। २८-दिने **मासिक चक्र** मा १४औँ दिन वरपर **LH surge** ले **Ovulation** गराउँछ।",
      ),
      table(
        ["प्रतिरक्षा (Antibody / Immunity)", "प्रकार र स्रोत", "प्रमुख विशेषता"],
        [
          [
            "**IgG**",
            "सक्रिय/गर्भनाल पार गर्ने",
            "एक्लै **Placenta** पार गरी भ्रूणलाई बचाउने एन्टिबडी (सबैभन्दा बढी ~७५%)",
          ],
          ["**IgA**", "आमाको पहिलो दूध (**Colostrum**), आँसु, थुक", "नवजात शिशुको पाचन र श्वासप्रश्वास रक्षा"],
          [
            "**Active vs Passive Immunity**",
            "रोग/खोप vs तयार एन्टिबडी इन्जेक्सन",
            "खोप (BCG, DPT) = **Active**; आमाको Colostrum / सर्पविष Anti-venom = **Passive**",
          ],
          [
            "**HIV / AIDS**",
            "Retrovirus (ssRNA + Reverse Transcriptase)",
            "**CD4+ T-helper lymphocytes** नष्ट गरी प्रतिरक्षा ध्वस्त पार्छ (ELISA जाँच)",
          ],
        ],
        "प्रतिरक्षा विज्ञान (Immunology) र प्रमुख संक्रामक रोग सारांश",
      ),
    ],
    lessonEn: [
      p(
        "Integrate Human Embryology & Immunology cleanly:\n- **Menstrual Hormones:** Follicular phase (**FSH + Estrogen** rebuild endometrium) → Day 14 **LH Surge** triggers **Ovulation** → Luteal phase (**Corpus luteum** secretes **Progesterone** sustaining pregnancy; if no fertilization, progesterone drops causing shedding).\n- **Cell-Mediated vs Humoral Immunity:** **T-lymphocytes** mature in Thymus (cell-mediated graft rejection); **B-lymphocytes** mature in Bone Marrow and secrete antibodies (humoral).\n- **Cancer Hallmarks:** Uncontrolled mitosis losing **Contact Inhibition**; spreading to distant sites = **Metastasis** (malignant tumour).",
      ),
    ],
    noteNe: [
      p(
        "**परिवर्तित हर्मोन:** गर्भवती भए/नभएको **Pregnancy Test (UPT)** ले पिसाबमा **hCG (Human Chorionic Gonadotropin)** जाँच्छ, र निषेचन महिलाको **Fallopian tube (Oviduct)** भित्र हुन्छ (पाठेघरमा होइन — पाठेघरमा केवल रोपण / Implantation हुन्छ!)।",
      ),
    ],
    noteEn: [
      p(
        "Exam alert: Fertilization happens in the **ampullary region of the Fallopian tube**, followed ~7 days later by **blastocyst implantation** into the uterine endometrium.",
      ),
    ],
    exampleNe: [
      p(
        "नवजात शिशुले आमाको पहिलो बाक्लो दूध (Colostrum) बाट पाउने प्रतिरक्षा Active हो कि Passive, र कुन Antibody हुन्छ ?",
      ),
      step(
        1,
        "शिशुको शरीर आफैँले नबनाई तयारी एन्टिबडी पाएकाले यो **Natural Passive Immunity** हो र प्रमुख एन्टिबडी **IgA** हो।",
      ),
    ],
    exampleEn: [
      p("Explain why **Anti-retroviral Therapy (ART)** targets Reverse Transcriptase in HIV."),
      step(
        1,
        "HIV is a retrovirus whose enzyme **Reverse Transcriptase** copies viral RNA into proviral DNA inside host CD4+ T-cells; blocking it halts viral replication.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "२८-दिने मासिक चक्रको लगभग १४औँ दिनमा **डिम्ब निष्कासन (Ovulation)** गराउन मुख्य जिम्मेवार पिट्यूटरी हर्मोन कुन हो ?",
        ),
      ],
      en: [
        p(
          "A sudden sharp surge of which pituitary hormone around Day 14 triggers **Ovulation** in the human menstrual cycle?",
        ),
      ],
      options: [
        opt("a", "Oxytocin (अक्सिटोसिन)", "Oxytocin"),
        opt("b", "Prolactin (प्रोल्याक्टिन)", "Prolactin"),
        opt("c", "Luteinizing Hormone (LH surge)", "Luteinizing Hormone (LH)"),
        opt("d", "Testosterone (टेस्टोस्टेरोन)", "Testosterone"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "अक्सिटोसिन सुत्केरी प्रसव पीडा र दूध निकाल्न मद्दत गर्छ।",
            en: "Oxytocin controls uterine contractions and milk ejection.",
          },
          b: { ne: "प्रोल्याक्टिन स्तनमा दूध निर्माण गराउँछ।", en: "Prolactin drives milk synthesis." },
          d: { ne: "टेस्टोस्टेरोन पुरुष प्रजनन हर्मोन हो।", en: "Testosterone is the primary male androgen." },
        }),
        explanation: {
          ne: [
            p(
              "मासिक चक्रको मध्यमा **LH (Luteinizing Hormone) Surge** ले परिपक्व Graafian follicle फुटाई डिम्ब बाहिर निकाल्छ।",
            ),
          ],
          en: [
            p(
              "Mid-cycle **LH Surge** ruptures the mature Graafian follicle to release the secondary oocyte (**Ovulation**).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-comp-dbms-net",
    code: "c12-comp-t3-networking-osi-tcpip-security",
    titleNe: "डाटा सञ्चार र नेटवर्किङ: OSI ७-तह मोडल, IPv4, टोपोलोजी र साइबर सुरक्षा",
    titleEn: "Computer Networks: Guided/Unguided Media, OSI 7-Layer Model & TCP/IP",
    prefix: "NEB 12 Computer 3: Networking & OSI",
    lessonNe: [
      p(
        "NEB Class 12 कम्प्युटर विज्ञानको सबैभन्दा महत्त्वपूर्ण नेटवर्क पाठमा **Simplex / Half-Duplex / Full-Duplex**, प्रसारण माध्यम (Twisted Pair, Coaxial, **Optical Fiber — TIR सिद्धान्त**, Radio/Microwave/Satellite), नेटवर्क यन्त्र (Switch vs Router) र **७-तहको OSI Reference Model** पर्दछन्।",
      ),
      table(
        ["OSI तह (Top → Bottom)", "प्रोटोकल / डेटा एकाइ (PDU)", "प्रमुख नेटवर्क कार्य र यन्त्र"],
        [
          [
            "7. Application / 6. Presentation / 5. Session",
            "HTTP, HTTPS, FTP, SMTP, DNS (Data)",
            "प्रयोगकर्ता इन्टरफेस, इन्क्रिप्सन, सत्र नियन्त्रण",
          ],
          [
            "**4. Transport Layer**",
            "**TCP / UDP** (Segments)",
            "End-to-end विश्वसनीय डेलिभरी, पोर्ट नं. (`80, 443`) र Flow control",
          ],
          [
            "**3. Network Layer**",
            "**IP (IPv4/IPv6), ICMP** (Packets)",
            "तार्किक ठेगाना (**IP Address**) र सर्वोत्तम बाटो छनोट (**Router**)",
          ],
          [
            "**2. Data Link Layer**",
            "Ethernet, Wi-Fi (Frames)",
            "भौतिक ठेगाना (**48-bit MAC Address**), Error check (**Switch / Bridge**)",
          ],
          [
            "**1. Physical Layer**",
            "Cables, Fiber, Hubs (Bits)",
            "विद्युतीय/प्रकाशीय संकेत (`0` र `1`) पठाउने (**Hub / Repeater**)",
          ],
        ],
        "OSI ७-तह मोडल: तह, यन्त्र र प्रोटोकल सारांश",
      ),
    ],
    lessonEn: [
      p(
        "Remember the clear NEB board distinctions:\n- **Switch (Layer 2) vs Router (Layer 3):** Switch connects devices within the same LAN using **MAC addresses** (no collision domain waste); Router connects **different networks/LANs to WAN/Internet** using **IP addresses**.\n- **TCP vs UDP:** **TCP** is connection-oriented, acknowledged, reliable (Web browsing, Email); **UDP** is connectionless and low-latency (Live video streaming, DNS, VoIP).\n- **IPv4 Class Ranges:** Class A (`1–126`), Class B (`128–191`), Class C (`192–223` — e.g. `192.168.1.1`).",
      ),
    ],
    noteNe: [
      p(
        "**७ तह याद राख्ने सजिलो सूत्र (Bottom to Top):** **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way → **Physical → Data Link → Network → Transport → Session → Presentation → Application**!",
      ),
    ],
    noteEn: [
      p(
        "Hardware layer quick map: **Hub/Repeater** = Layer 1; **Switch/Bridge/MAC** = Layer 2; **Router/IP** = Layer 3; **Firewall/Proxy** = Layer 3–7.",
      ),
    ],
    exampleNe: [
      p(
        "नेटवर्कमा प्रत्येक नोड एकल केन्द्रीय Hub/Switch सँग जोडिने **Star Topology** र एकल मुख्य केबलमा जोडिने **Bus Topology** बीचको मुख्य सुरक्षा भिन्नता के हो ?",
      ),
      step(
        1,
        "**Bus** मा मुख्य केबल चुँडिए पूरा नेटवर्क ठप्प हुन्छ र टकराव बढी हुन्छ; **Star** मा एउटा केबल बिग्रँदा अन्य कम्प्युटर चल्छन् तर केन्द्रीय Switch बिग्रिए मात्र समग्र नेटवर्क रोकिन्छ।",
      ),
    ],
    exampleEn: [
      p("Contrast `HTTP (Port 80)` vs `HTTPS (Port 443)` for banking and logins."),
      step(
        1,
        "`HTTP` transmits plaintext vulnerable to sniffing, whereas `HTTPS` encrypts traffic via **TLS/SSL** protecting credentials and ensuring server authenticity.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "OSI मोडलको कुन तहमा **IP Addressing** र **Routing (Router यन्त्र)** ले डेटा प्याकेटलाई फरक नेटवर्कहरूबीच पठाउने काम गर्दछ ?",
        ),
      ],
      en: [
        p("Which OSI layer handles logical **IP addressing** and best-path **packet routing via Routers**?"),
      ],
      options: [
        opt("a", "Physical Layer (Layer 1)", "Physical Layer"),
        opt("b", "Data Link Layer (Layer 2)", "Data Link Layer"),
        opt("c", "Network Layer (Layer 3)", "Network Layer"),
        opt("d", "Transport Layer (Layer 4)", "Transport Layer"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "Physical Layer ले केवल कच्चा Bits (0/1) तारबाट पठाउँछ।",
            en: "Physical layer transmits raw bit streams only.",
          },
          b: {
            ne: "Data Link Layer ले MAC address र Switch द्वारा Frames पठाउँछ।",
            en: "Data Link layer uses MAC addresses and Switches for Frames.",
          },
          d: {
            ne: "Transport Layer ले TCP/UDP द्वारा End-to-End पोर्ट सञ्चार गर्छ।",
            en: "Transport layer handles TCP/UDP ports and Segments.",
          },
        }),
        explanation: {
          ne: [
            p(
              "OSI को तेस्रो तह **Network Layer** ले IP ठेगाना र **Router** मार्फत फरक नेटवर्कहरूबिच प्याकेट मार्गनिर्देशन गर्छ।",
            ),
          ],
          en: [
            p("**Network Layer (Layer 3)** governs logical IP addressing and cross-network packet routing."),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-comp-c-oop",
    code: "c12-comp-t4-c-pointers-structures-php-mysql",
    titleNe: "C Pointers, File Handling (`fprintf`/`fscanf`) र JavaScript / PHP–MySQL",
    titleEn: "C Pointers, Structures, File Handling (`fopen`) & JavaScript / PHP-MySQL",
    prefix: "NEB 12 Computer 4: C Files, Pointers & PHP",
    lessonNe: [
      p(
        "कक्षा १२ कम्प्युटर बोर्ड परीक्षामा **C Structure & Union**, **Pointer (`*` र `&`)**, **File Handling (`FILE *fp`, `fopen`, `fprintf`, `fscanf`, `fclose`)** र वेब तर्फ **Client-side JavaScript** तथा **Server-side PHP + MySQL CRUD** बाट अनिवार्य लामो प्रश्न आउँछन्।",
      ),
      table(
        ["अवधारणा", "मुख्य सिन्ट्याक्स / मोड", "बोर्ड परीक्षा प्रयोग"],
        [
          [
            "**`struct` vs `union`**",
            "`struct` ले हरेक सदस्यको लागि अलग मेमोरी राख्छ; `union` ले सबैबिच **साझा (अधिकतम सदस्य बराबर)**",
            "विद्यार्थी रेकर्ड `(roll, name, marks)` स्टोर गर्न **`struct`** उपयुक्त!",
          ],
          [
            "**Pointers (`&` र `*`)**",
            "`int *p = &x;` (`&` = ठेगाना; `*` = Dereference मान)",
            "`Call by Reference` द्वारा `swap(&a, &b)` कार्यान्वयन",
          ],
          [
            "**C File Modes (`fopen`)**",
            '`"w"` (नयाँ/ओभरराइट), `"a"` (पछाडि थप्ने), `"r"` (पढ्ने मात्र)',
            '`fprintf(fp, "%d %s", id, name);` / `fscanf(...) != EOF`',
          ],
          [
            "**JavaScript vs PHP**",
            "JS: Browser (DOM/Form validate); PHP: Server (`mysqli_connect`) + SQL",
            "अन्तिम परियोजना र Web DB दर्ता/लगइन प्रक्रिया",
          ],
        ],
        "NEB Class 12 प्रोग्रामिङ र डेटाबेस वेब कनेक्सन मुख्य बुँदा",
      ),
    ],
    lessonEn: [
      p(
        'Master the two guaranteed NEB 12 coding questions:\n1. **C File Handling Template:** Always declare `FILE *fp; fp = fopen("student.txt", "a");`, check `if (fp == NULL) exit(1);`, write formatted fields with `fprintf`, read back loop with `while (fscanf(fp, ...) != EOF)`, and call **`fclose(fp);`**.\n2. **PHP-MySQL Server Flow:** Client fills HTML `<form method="POST">` → PHP retrieves `$_POST[\'field\']`, validates, executes prepared MySQL query (`INSERT / SELECT`) via **`mysqli` / PDO**, and sends clean HTML response back — client **never** sees PHP source code!',
      ),
    ],
    noteNe: [
      p(
        '**C फाइल मोड सावधानी:** पुरानो डेटा सुरक्षित राखी **नयाँ रेकर्ड थप्न (Append)** सधैँ `"a"` मोड प्रयोग गर्नुहोस् — `"w"` मोडले पहिलेको सम्पूर्ण फाइल मेटाएर नयाँ बनाउँछ!',
      ),
    ],
    noteEn: [
      p(
        'Check `fopen` modes cleanly: **`"w"`** overwrites existing file contents from byte 0, whereas **`"a"`** preserves old records and appends to the end.',
      ),
    ],
    exampleNe: [
      p(
        "यदि `struct Student { int id; char name[20]; float gpa; };` छ भने `sizeof(struct Student)` लगभग कति बाइट हुन्छ (`int=4, float=4`) ?",
      ),
      step(
        1,
        "`struct` ले हरेक सदस्यको मेमोरी जोड्ने हुँदा न्यूनतम $4 + 20 + 4 = 28$ बाइट (padding सहित ~28–32 बाइट) लिन्छ (जबकि `union` भए अधिकतम सदस्य $20$ बाइट मात्र लिन्थ्यो!)।",
      ),
    ],
    exampleEn: [
      p("Write the core PHP snippet line to connect cleanly to a local MySQL database named `college_db`."),
      step(
        1,
        '`$conn = mysqli_connect("localhost", "root", "", "college_db");` followed by `if (!$conn) die("Connection failed");`.',
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "C भाषामा पहिले नै रहेको फाइलको डेटा **नमेटाई** पछाडि नयाँ रेकर्ड थप्न `fopen()` मा कुन फाइल मोड प्रयोग गर्नुपर्दछ ?",
        ),
      ],
      en: [
        p(
          "In C file handling, which `fopen()` mode adds new student records at the end **without erasing** existing file data?",
        ),
      ],
      options: [
        opt("a", '"r"', '"r"'),
        opt("b", '"w"', '"w"'),
        opt("c", '"a"', '"a"'),
        opt("d", '"x"', '"x"'),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: '"r" पढ्नको लागि मात्र (Read-only) हो।', en: '"r" opens read-only.' },
          b: { ne: '"w" ले पहिलेका सबै डेटा मेटाएर शून्यबाट लेख्छ।', en: '"w" truncates/wipes existing data.' },
          d: { ne: 'फाइल पहिले नै भए "x" ले असफल हुन्छ।', en: '"x" fails if the file already exists.' },
        }),
        explanation: {
          ne: [p('**`"a"` (Append Mode)** ले अवस्थित फाइलको अन्त्यबाट नयाँ डेटा थप्छ र पहिलेको डेटा सुरक्षित राख्छ।')],
          en: [p('**`"a"` (Append Mode)** preserves existing file contents and writes strictly at the end.')],
        },
      },
    },
  },
  {
    parentCode: "c12-acc-company",
    code: "c12-acc-t3-cash-flow-statement-ratio-analysis",
    titleNe: "नगद प्रवाह विवरण (Cash Flow Statement) र वित्तीय अनुपात विश्लेषण (Ratio Analysis)",
    titleEn: "Cash Flow Statement (Operating/Investing/Financing) & Financial Ratio Analysis",
    prefix: "NEB 12 Account 3: Cash Flow & Ratios",
    lessonNe: [
      p(
        "**नगद प्रवाह विवरण (Cash Flow Statement — NAS 07)** ले निश्चित अवधिभित्र व्यापारमा नगद कहाँबाट आयो (**Inflow**) र कहाँ खर्च भयो (**Outflow**) भनी तीन प्रमुख गतिविधिमा विभाजन गर्छ: **(१) Operating, (२) Investing र (३) Financing Activities**।",
      ),
      table(
        ["गतिविधि / अनुपात", "समावेश प्रमुख कारोबार / सूत्र", "आदर्श / अर्थ"],
        [
          [
            "**Operating Activities**",
            "बिक्री नगद, आपूर्तिकर्ता/कर्मचारी भुक्तानी, कर, (+ चालु सम्पत्ति घटे/चालु दायित्व बढे Add!)",
            "व्यापारको दैनिक मूल अपरेसनबाट प्राप्त नगद",
          ],
          [
            "**Investing Activities**",
            "स्थिर सम्पत्ति/मेसिनरी **खरिद (-)** वा **बिक्री (+)**, दीर्घकालीन लगानी",
            "दीर्घकालीन क्षमता विस्तार वा विनिवेश",
          ],
          [
            "**Financing Activities**",
            "सेयर/ऋणपत्र निष्कासन (**+**), ऋण फिर्ता (**-**), **लाभांश (Dividend Paid -)**",
            "पुँजी संरचना र वित्त पोषण",
          ],
          [
            "**Current & Quick Ratio**",
            "`CA / CL` (आदर्श **2:1**); Quick = `(CA - Stock - Prepaid) / CL` (आदर्श **1:1**)",
            "अल्पकालीन ऋण तिर्ने तरलता क्षमता",
          ],
        ],
        "Cash Flow Statement र Liquidity Ratios सारांश",
      ),
      m(
        "\\text{Current Ratio} = \\frac{\\text{CA}}{\\text{CL}}, \\qquad \\text{Inventory Turnover} = \\frac{\\text{COGS}}{\\text{Average Inventory}}",
      ),
    ],
    lessonEn: [
      p(
        "Three board exam traps in **Cash Flow & Ratio Analysis**:\n1. **Direct vs Indirect Operating CF:** In Indirect Method, add back non-cash expenses (**Depreciation, Goodwill amortization, Loss on sale of fixed asset**) and **Decrease in Current Assets / Increase in Current Liabilities**.\n2. **Non-Cash Events Excluded:** Bonus shares issued, depreciation alone, and converting debentures into equity shares NEVER appear in Cash Flow Statement!\n3. **Debt-Equity & Profitability:** `Debt-Equity = Long-Term Debt / Shareholders' Funds`; `Gross Profit Ratio = (GP / Net Sales) × 100`.",
      ),
    ],
    noteNe: [
      p(
        "**ध्यान दिनुहोस् (Cash Flow Golden Check):** सञ्चालन + लगानी + वित्तीय (१ + २ + ३) को खुद योगफलमा **प्रारम्भिक नगद मौज्दात (Opening Cash & Bank)** जोड्दा सधैँ ठ्याक्कै **अन्तिम नगद मौज्दात (Closing Cash)** निस्कनुपर्छ!",
      ),
    ],
    noteEn: [
      p(
        "Self-audit rule: Always verify `Operating CF + Investing CF + Financing CF + Opening Cash == Closing Cash & Cash Equivalents` right on the exam sheet!",
      ),
    ],
    exampleNe: [
      p(
        "यदि `Current Assets = रु. ३,००,०००`, `Inventory = रु. ८०,०००`, र `Current Liabilities = रु. १,१०,०००` भए **Quick Ratio** निकाल्नुहोस्।",
      ),
      step(1, "`Liquid (Quick) Assets = CA - Inventory = 3,00,000 - 80,000 = रु. २,२०,०००`।"),
      step(2, "`Quick Ratio = 2,20,000 / 1,10,000` = **2 : 1**।"),
    ],
    exampleEn: [
      p(
        "Classify *Purchase of Machinery NPR 400,000* and *Dividend Paid NPR 50,000* inside a Cash Flow Statement.",
      ),
      step(
        1,
        "Machinery purchase → **Investing outflow (-400k)**; Dividend paid → **Financing outflow (-50k)**.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एक कम्पनीको चालु सम्पत्ति (`CA`) रु. ४,५०,०००, मौज्दात (`Inventory`) रु. १,५०,००० र चालु दायित्व (`CL`) रु. १,५०,००० छ भने **Quick Ratio** (अनुपात मान) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If Current Assets = NPR 450,000, Closing Inventory = NPR 150,000, and Current Liabilities = NPR 150,000, compute the **Quick (Acid-Test) Ratio**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 2,
        tolerance: 0.01,
        explanation: {
          ne: [
            p(
              "Quick Assets $= 450,000 - 150,000 = 300,000 \\implies \\text{Quick Ratio} = \\frac{300,000}{150,000} = 2$ (अर्थात् **2:1**)।",
            ),
          ],
          en: [
            p(
              "$\\text{Quick Assets} = 450,000 - 150,000 = 300,000$; $\\text{Quick Ratio} = 300,000 / 150,000 = 2$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-acc-cost",
    code: "c12-acc-t4-cost-sheet-eoq-fifo-lifo",
    titleNe: "लागत तालिका (Cost Sheet), मितव्ययी खरिद परिमाण (EOQ) र FIFO / LIFO",
    titleEn: "Cost Sheet Preparation, Economic Order Quantity (EOQ) & FIFO / LIFO Store Ledger",
    prefix: "NEB 12 Account 4: Cost Sheet & EOQ",
    lessonNe: [
      p(
        "**Cost Accounting** ले प्रति एकाइ उत्पादन लागत पत्ता लगाउन **Cost Sheet** र सामग्री खरिद–भण्डारण लागत न्यूनतम राख्न **Economic Order Quantity (EOQ)** प्रयोग गर्छ।",
      ),
      m("\\text{EOQ} = \\sqrt{\\frac{2AO}{C}}, \\qquad \\text{Number of Orders} = \\frac{A}{\\text{EOQ}}"),
      table(
        ["Cost Sheet चरण / विधि", "समावेश लागत र सूत्र", "नियन्त्रण उद्देश्य"],
        [
          [
            "**१. Prime Cost**",
            "`Direct Material Consumed + Direct Labour + Direct Expenses`",
            "प्रत्यक्ष उत्पादन लागत आधार",
          ],
          [
            "**२. Factory / Works Cost**",
            "`Prime Cost + Factory Overhead (+ Op WIP - Cl WIP)`",
            "कारखाना तहको लागत",
          ],
          [
            "**३. Cost of Production**",
            "`Factory Cost + Office/Admin Overhead`",
            "बिक्री अघिको तयारी वस्तु लागत (`(+ Op FG - Cl FG) → COGS`)",
          ],
          [
            "**४. EOQ** ($A, O, C$)",
            "$A$ = वार्षिक माग, $O$ = प्रति अर्डर लागत, $C$ = प्रति एकाइ वार्षिक भण्डारण खर्च",
            "**Ordering Cost र Carrying Cost ठ्याक्कै बराबर** हुने परिमाण!",
          ],
        ],
        "Cost Sheet संरचना र EOQ सूत्र सारांश",
      ),
    ],
    lessonEn: [
      p(
        "Three core NEB 12 Cost Accounting formulas & store methods:\n- **Material Consumed:** `Opening Stock + Purchases + Carriage Inward − Closing Stock − Purchase Returns`.\n- **EOQ Optimum Property:** At **EOQ**, Annual Ordering Cost ($\\frac{A}{\\text{EOQ}} \\times O$) **exactly equals** Annual Carrying Cost ($\\frac{\\text{EOQ}}{2} \\times C$).\n- **FIFO vs LIFO:** **FIFO** (First-In First-Out) issues oldest lots first (leaves closing stock at *latest market prices*); **LIFO** issues newest lots first; during inflation, **FIFO yields higher closing stock & higher reported profit**.",
      ),
    ],
    noteNe: [
      p(
        "**Cost Reconciliation नबिर्सने बुँदा:** Financial Accounts बाट Cost Accounts तर्फ जाँदा — *Financial मा बढी खर्च (Goodwill written off, Dividend, Income Tax) वा कम आम्दानी भए Add गर्नुहोस्*; र Cost Sheet मा **Direct Tax वा Dividend कहिल्यै जोडिँदैन!**",
      ),
    ],
    noteEn: [
      p(
        "Keep financial-only items **out of Cost Sheet**: Interest on debentures, dividends paid, income tax, and goodwill write-off appear ONLY in Financial Accounts (creating reconciliation differences).",
      ),
    ],
    exampleNe: [
      p(
        "वार्षिक आवश्यकता ($A$) = $1,600$ एकाइ, प्रति अर्डर लागत ($O$) = रु. $50$ र प्रति एकाइ वार्षिक भण्डारण खर्च ($C$) = रु. $4$ छ भने **EOQ** कति हुन्छ ?",
      ),
      step(
        1,
        "$\\text{EOQ} = \\sqrt{\\frac{2 \\times 1,600 \\times 50}{4}} = \\sqrt{\\frac{160,000}{4}} = \\sqrt{40,000} = \\mathbf{200}$ एकाइ।",
      ),
      step(2, "वार्षिक अर्डर संख्या $= \\frac{1,600}{200} = 8$ पटक।"),
    ],
    exampleEn: [
      p(
        "Under FIFO: Buy 100 units @ NPR 10, then 100 units @ NPR 15; issue 120 units. What is Closing Stock value?",
      ),
      step(1, "First 100 @ 10 + 20 @ 15 issued → Remaining 80 units @ NPR 15 = **NPR 1,200**."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि वार्षिक माग $A = 2,000$ एकाइ, प्रति अर्डर खर्च $O = \\text{रु. } 900$ र भण्डारण खर्च $C = \\text{रु. } 10$ प्रति एकाइ भए **EOQ (एकाइमा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Given Annual Demand $A = 2,000$ units, Ordering Cost $O = \\text{NPR } 900$ per order, and Carrying Cost $C = \\text{NPR } 10$ per unit/year, calculate **EOQ** (in units).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 600,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$\\text{EOQ} = \\sqrt{\\frac{2 \\times 2,000 \\times 900}{10}} = \\sqrt{360,000} = 600$ एकाइ।",
            ),
          ],
          en: [
            p(
              "$\\text{EOQ} = \\sqrt{\\frac{2 \\times 2,000 \\times 900}{10}} = \\sqrt{360,000} = 600$ units.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-eco-market",
    code: "c12-eco-t3-monopoly-monopolistic-factor-pricing",
    titleNe: "एकाधिकार, एकाधिकारात्मक प्रतिस्पर्धा र उत्पादनका साधनको मूल्य निर्धारण",
    titleEn: "Monopoly, Monopolistic Competition & Factor Pricing (Rent, Wages, Interest, Profit)",
    prefix: "NEB 12 Economics 3: Market & Factor Pricing",
    lessonNe: [
      p(
        "अपूर्ण प्रतिस्पर्धाअन्तर्गत **एकाधिकार (Monopoly — एक मात्र विक्रेता, जस्तै NEA)** र **एकाधिकारात्मक प्रतिस्पर्धा (Monopolistic Competition — धेरै विक्रेता र वस्तु विभेदीकरण/Product Differentiation)** मा फर्मको सन्तुलन सधैँ **$MC = MR$** र **$MC$ ले $MR$ लाई तलबाट काट्दा** हुन्छ।",
      ),
      table(
        ["बजार रूप / कारक", "प्रमुख विशेषता", "आर्थिक सिद्धान्त / मुख्य नाम"],
        [
          [
            "**Monopoly**",
            "एक मात्र विक्रेता, प्रवेशमा पूर्ण बन्देज, मूल्य विभेद (**Price Discrimination**)",
            "$AR > MR$ (तल ढल्केको); दीर्घकालमा पनि **Super-normal profit**",
          ],
          [
            "**Monopolistic Comp.**",
            "धेरै फर्म, नजिकका प्रतिस्थापन, विज्ञापन (Selling Cost)",
            "दीर्घकालमा स्वतन्त्र प्रवेश/बहिर्गमनले **Normal profit ($AR = LAC$)** मात्र",
          ],
          [
            "**लगान (Rent)**",
            "भूमिको मौलिक/अविनाशी उर्वरा शक्तिका लागि भुक्तानी",
            "**Ricardo**: सीमाहीन (No-rent) भूमिमा लगान शून्य; **Modern**: `Actual Earning - Transfer Earning`",
          ],
          [
            "**ब्याज / नाफा**",
            "तरलता परित्याग मूल्य (Interest); जोखिम वहन पुरस्कार (Profit)",
            "**Keynes Liquidity Preference** / **Knight** (Uncertain risk-bearing profit)",
          ],
        ],
        "बजार संरचना र साधन मूल्य निर्धारण (Factor Pricing) सारांश",
      ),
    ],
    lessonEn: [
      p(
        "Compare Profit-Maximization Equilibrium cleanly across market forms:\n1. **Condition I:** Marginal Cost = Marginal Revenue (**$MC = MR$**).\n2. **Condition II:** $MC$ curve cuts $MR$ curve **from below** (rising $MC$).\n- **Modern Theory of Rent:** $\\text{Economic Rent} = \\text{Actual Earning} - \\text{Transfer Earning}$. If a factor has **zero alternative use** (perfectly inelastic supply, like land), Transfer Earning $= 0$, so **100% of its earning is Economic Rent**; if perfectly elastic, Rent $= 0$!",
      ),
    ],
    noteNe: [
      p(
        "**Keynes ब्याज सिद्धान्त:** केन्सका अनुसार मुद्राको माग ३ उद्देश्यले गरिन्छ — **(१) Transaction, (२) Precautionary र (३) Speculative motive** (जुन ब्याजदरसँग विपरीत सम्बन्धित हुन्छ र कम ब्याजदरमा **Liquidity Trap** बन्छ!)।",
      ),
    ],
    noteEn: [
      p(
        "Exam alert: **Hawley & Knight** distinguish *measurable insurable risks* from **non-insurable uncertainty** — only **uncertainty-bearing** earns dynamic **pure economic profit**!",
      ),
    ],
    exampleNe: [
      p(
        "कुनै विशेष सीप भएको फुटबल खेलाडीले क्लबबाट मासिक रु. ५,००,००० पाउँछ तर अन्य वैकल्पिक पेशा (प्रशिक्षक) बाट अधिकतम रु. १,५०,००० मात्र कमाउन सक्छ भने उसको **आर्थिक लगान (Economic Rent)** कति हो ?",
      ),
      step(
        1,
        "$\\text{Economic Rent} = \\text{Actual Earning} - \\text{Transfer Earning} = 5,00,000 - 1,50,000 = \\text{रु. } 3,50,000$।",
      ),
    ],
    exampleEn: [
      p(
        "Why do firms under Monopolistic Competition earn only Normal Profit in the long run unlike Monopoly?",
      ),
      step(
        1,
        "Because **free entry and exit of rival firms** shifts each firm's demand curve inward until $P = AR = LAC$ tangency eliminates abnormal profit.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि कुनै उत्पादन साधनको वास्तविक आम्दानी (Actual Earning) रु. ८०,००० र वैकल्पिक हस्तान्तरण आम्दानी (Transfer Earning) रु. ५५,००० छ भने आधुनिक सिद्धान्तअनुसार **आर्थिक लगान (Economic Rent)** कति रुपैयाँ हुन्छ ?",
        ),
      ],
      en: [
        p(
          "According to the Modern Theory of Rent, if a factor's Actual Earning is NPR 80,000 and Transfer Earning is NPR 55,000, calculate its **Economic Rent** in NPR.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 25000,
        tolerance: 0,
        explanation: {
          ne: [p("$\\text{Economic Rent} = 80,000 - 55,000 = \\text{रु. } 25,000$।")],
          en: [
            p(
              "$\\text{Economic Rent} = \\text{Actual Earning} - \\text{Transfer Earning} = 80,000 - 55,000 = \\text{NPR } 25,000$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-eco-macro",
    code: "c12-eco-t4-monetary-fiscal-policy-nrb-foreign-trade",
    titleNe: "मौद्रिक र वित्त नीति (NRB), बैङ्किङ प्रणाली, सरकारी बजेट र नेपालको वैदेशिक व्यापार",
    titleEn: "Monetary vs Fiscal Policy, Central Bank (NRB), Public Finance & Nepal Foreign Trade",
    prefix: "NEB 12 Economics 4: NRB, Fiscal & Trade",
    lessonNe: [
      p(
        "देशमा मुद्रास्फीति (महँगी) नियन्त्रण र आर्थिक वृद्धि हासिल गर्न दोहोरो नीति परिचालन गरिन्छ: **नेपाल राष्ट्र बैङ्क (NRB)** ले **मौद्रिक नीति (Monetary Policy)** चलाउँछ भने **अर्थ मन्त्रालय (सरकार)** ले वार्षिक **वित्त/बजेट नीति (Fiscal Policy)** कार्यान्वयन गर्छ।",
      ),
      table(
        ["नीति / उपकरण", "सञ्चालनकर्ता", "मुद्रास्फीति (Inflation) नियन्त्रण कदम"],
        [
          [
            "**मौद्रिक नीति (Monetary)** — CRR, SLR, Bank Rate, Open Market",
            "**नेपाल राष्ट्र बैङ्क (NRB)**",
            "CRR र Bank Rate **बढाउने**, सरकारी ऋणपत्र **बिक्री गर्ने** (बजारको पैसा खिच्ने)",
          ],
          [
            "**वित्त नीति (Fiscal)** — कर, सरकारी खर्च, सार्वजनिक ऋण",
            "**सरकार / अर्थ मन्त्रालय**",
            "प्रत्यक्ष कर **बढाउने** र अनुत्पादक सरकारी खर्च **घटाउने** (Surplus Budget)",
          ],
          [
            "**नेपालको वैदेशिक व्यापार**",
            "WTO सदस्य (२००४), भारत (~६४% व्यापार हिस्सा)",
            "निर्यात न्यून, **व्यापार घाटा (Trade Deficit)** उच्च — विद्युत्/पर्यटन/हस्तकला प्रवर्द्धन आवश्यक",
          ],
        ],
        "मौद्रिक नीति, वित्त नीति र नेपालको वैदेशिक व्यापार सारांश",
      ),
    ],
    lessonEn: [
      p(
        "Board exam clarity on Nepal Banking & Macro Policy:\n- **Commercial Bank vs Central Bank (NRB):** Commercial banks accept public deposits, create credit (`Credit Multiplier = 1 / CRR`), and maximize profit; **NRB** has monopoly of note issue, acts as **Banker to the Government & Lender of Last Resort**, maintains foreign exchange reserves, and does NOT deal with retail individuals.\n- **Government Budget & Deficit Financing:** Three balances — Balanced, Surplus (`Rev > Exp`), and Deficit (`Exp > Rev` — common in developing Nepal to fund hydropower/roads).",
      ),
    ],
    noteNe: [
      p(
        "**CRR र साख सिर्जना सूत्र:** यदि अनिवार्य नगद मौज्दात अनुपात (**CRR**) $10\\%$ छ र प्राथमिक निक्षेप रु. $10,000$ छ भने वाणिज्य बैङ्कहरूले कुल **$10,000 \\times \\frac{1}{0.10} = \\text{रु. } 1,00,000$** बराबर साख सिर्जना गर्छन्!",
      ),
    ],
    noteEn: [
      p(
        "Watch inflation tool direction: To cool **Inflation**, Central Bank moves rates **UP** (CRR ↑, Bank Rate ↑) and **sells** bonds; during **Recession**, move rates **DOWN** and **buy** bonds.",
      ),
    ],
    exampleNe: [
      p(
        "वाणिज्य बैङ्कहरूमा रु. ५०,००० प्राथमिक निक्षेप आउँदा यदि **CRR = २०%** तोकिएको छ भने कुल अधिकतम साख सिर्जना कति हुन्छ ?",
      ),
      step(1, "$\\text{Credit Multiplier} = \\frac{1}{20\\%} = \\frac{1}{0.20} = 5$।"),
      step(2, "कुल निक्षेप/साख सिर्जना $= 50,000 \\times 5 = \\text{रु. } 2,50,000$।"),
    ],
    exampleEn: [
      p("State two structural reasons behind Nepal's persistent merchandise Trade Deficit."),
      step(
        1,
        "(1) Heavy import dependence for petroleum, machinery, electronics, and consumer goods; (2) Narrow export base with low industrial value-addition and high transit cost.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "अर्थव्यवस्थामा तीव्र **मुद्रास्फीति (Inflation / महँगी)** नियन्त्रण गर्न केन्द्रीय बैङ्क (NRB) ले कुन मौद्रिक कदम चाल्नु उपयुक्त हुन्छ ?",
        ),
      ],
      en: [
        p(
          "To curb rising **Inflation**, which monetary policy action should Nepal Rastra Bank (NRB) implement?",
        ),
      ],
      options: [
        opt("a", "CRR घटाउने र बैंक ब्याजदर घटाउने", "Lower CRR and lower Bank Rate"),
        opt(
          "b",
          "CRR र Bank Rate दुवै बढाउने तथा सरकारी ऋणपत्र बिक्री गर्ने",
          "Increase CRR & Bank Rate and sell govt securities",
        ),
        opt("c", "नोट छापेर सरकारी खर्च अनियन्त्रित बढाउने", "Print more currency to raise spending"),
        opt("d", "सरकारी ऋणपत्र बजारबाट किनेर नगद प्रवाह बढाउने", "Buy bonds in Open Market to inject cash"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "ब्याजदर घटाउँदा बजारमा पैसा अझै बढेर महँगी झन् चुलिन्छ।",
            en: "Lowering rates injects more money, worsening inflation.",
          },
          c: { ne: "नोट छाप्दा मुद्रास्फीति अति तीव्र हुन्छ।", en: "Printing money fuels hyperinflation." },
          d: {
            ne: "ऋणपत्र किन्दा बजारमा पैसा पठाइन्छ (मन्दीमा मात्र उपयुक्त)।",
            en: "Buying bonds injects liquidity (recession measure).",
          },
        }),
        explanation: {
          ne: [
            p(
              "**CRR र Bank Rate बढाउँदा** तथा सरकारी ऋणपत्र बिक्री गर्दा बजारको अतिरिक्त तरलता खिचिएर मुद्रास्फीति घट्छ।",
            ),
          ],
          en: [
            p(
              "Tightening **CRR, Bank Rate, and selling OMO securities** drains excess liquidity to tame inflation.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-eng-board",
    code: "c12-eng-t2-neb12-critical-reading-cv-academic-writing",
    titleNe: "NEB Class 12 English Board: Critical Literature Analysis, Job CV & Academic Essays",
    titleEn: "NEB 12 English Mastery: Critical Synthesis, Cover Letter/CV & Academic Writing",
    prefix: "NEB 12 English 2: Board Synthesis & Writing",
    lessonNe: [
      p(
        "NEB Class 12 अन्तिम बोर्ड परीक्षा (७५ अंक) मा केवल पाठको कथा दोहोर्याउनु पर्याप्त हुँदैन — **१०-अंकीय / ५-अंकीय Critical Thinking प्रश्न**, **Job Application with CV**, **Press Release / Email**, **News Article**, तथा उन्नत **Grammar Transformations** मा उच्च तर्कशक्ति चाहिन्छ।",
      ),
      table(
        ["NEB 12 परीक्षा कार्य", "उच्च अंक ल्याउने मुख्य रणनीति", "साधारण गल्ती जोगिने तरिका"],
        [
          [
            "**Critical Literature Answer**",
            "Topic Claim + **Textual Evidence / Metaphor** + Nepal / Real-world Relevance",
            "कथा मात्र सुनाएर प्रश्नको मूल तर्क नछोड्ने",
          ],
          [
            "**Cover Letter + CV**",
            "आकर्षक `To / Subject`, पद उल्लेख + `Enclosure: CV` अनि अर्को पृष्ठ/भागमा CV तालिका",
            "आवेदन पत्रमा तलब माग नराखी सीप र योग्यता जोड्ने",
          ],
          [
            "**Unseen Comprehension**",
            "आफ्नै शब्दमा संक्षेप उत्तर (वाक्य जस्ताको तस्तै कपि नगर्ने!) + Synonym शब्द छनोट",
            "True/False मा पाठ बाहिरको ज्ञान नमिसाउने",
          ],
          [
            "**Subjunctive & Complex Grammar**",
            "`It is vital that he **be** / **attend**` (No `-s` in formal subjunctive!)",
            "`Used to` vs `Be used to + V-ing` भिन्नता राख्ने",
          ],
        ],
        "NEB Class 12 अंग्रेजी बोर्डमा A+ प्राप्त गर्ने रणनीतिक तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Three advanced NEB 12 grammar highlights frequently tested in Section B:\n1. **Mandative Subjunctive:** After verbs/adjectives of urgency (*insist, suggest, recommend, vital, essential + that*), use the **base verb without `-s` or `should`** — *The principal insisted that every examinee **arrive** (not arrives) by 7:45 a.m.*\n2. **Cleft Sentences (`It is/was ... that` & `What ... is`):** Used for emphasis (*It was **through perseverance** that she topped*).\n3. **Participle Clauses:** Make subjects match! Wrong: *Walking down Durbar Marg, the clock tower caught my eye.* Right: *Walking down Durbar Marg, **I** saw the clock tower.*",
      ),
    ],
    noteNe: [
      p(
        "**Dangling Participle सावधानी:** यदि वाक्य `-ing / V3` बाट सुरु हुन्छ भने अल्पविरामपछि तुरुन्तै **त्यो कार्य गर्ने सही कर्ता** राख्नुपर्छ — नत्र वाक्य व्याकरणिक अशुद्ध मानिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Subjunctive check: *It is imperative that the municipality **preserve** (NOT preserves) heritage ponds*.",
      ),
    ],
    exampleNe: [
      p("Subjunctive अनुसार सुधार्नुहोस्: *The doctor recommended that the patient avoids oily food.*"),
      step(
        1,
        "`recommend that + Subject + bare V1` नियमअनुसार `avoids` लाई **`avoid`** बनाइन्छ: **The doctor recommended that the patient avoid oily food.**",
      ),
    ],
    exampleEn: [
      p("Draft a crisp closing line for a formal Job Cover Letter applying as Junior Accountant."),
      step(
        1,
        "*I would welcome an opportunity to discuss how my Tally and accounting skills can contribute to your finance team. Thank you for considering my application.*",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("उच्च अंग्रेजी व्याकरण (Mandative Subjunctive) अनुसार शुद्ध वाक्य छान्नुहोस्:")],
      en: [p("Choose the sentence demonstrating correct formal **Mandative Subjunctive** usage:")],
      options: [
        opt(
          "a",
          "It is essential that every candidate brings their admit card.",
          "It is essential that every candidate brings their admit card.",
        ),
        opt(
          "b",
          "It is essential that every candidate bring their admit card.",
          "It is essential that every candidate bring their admit card.",
        ),
        opt(
          "c",
          "It is essential that every candidate brought their admit card.",
          "It is essential that every candidate brought their admit card.",
        ),
        opt(
          "d",
          "It is essential that every candidate is bringing admit card.",
          "It is essential that every candidate is bringing admit card.",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Subjunctive मा '-s' (brings) राखिँदैन, मूल रूप 'bring' हुन्छ।",
            en: "Formal subjunctive drops 3rd-person '-s'.",
          },
          c: { ne: "विगत रूप 'brought' यहाँ लाग्दैन।", en: "Past tense does not satisfy mandative urgency." },
          d: { ne: "Continuous रूप असंगत छ।", en: "Wrong verb aspect." },
        }),
        explanation: {
          ne: [
            p(
              "`essential that / insist that / suggest that` पछि औपचारिक अंग्रेजीमा कर्ता एकवचन भए पनि **मूल क्रिया (`bring`)** प्रयोग हुन्छ।",
            ),
          ],
          en: [
            p(
              "Triggers like **`It is essential that`** govern bare base form **`bring`** in formal mandative subjunctive.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-nep-board",
    code: "c12-nep-t2-neb12-board-bibechana-pratibedan-vyakaran",
    titleNe: "कक्षा १२ नेपाली बोर्ड: प्रतिवेदन/विज्ञप्ति, भाषिक शुद्धता र समालोचनात्मक विवेचना",
    titleEn: "NEB 12 Nepali Board: Report / Press Release, Spelling Precision & Critical Review",
    prefix: "NEB 12 Nepali 2: Board Writing & Bibechana",
    lessonNe: [
      p(
        "NEB Class 12 नेपाली बोर्ड परीक्षामा **औपचारिक प्रतिवेदन (Report)**, **प्रेस विज्ञप्ति (Press Release)**, **वक्तृता**, **वर्णविन्यास शुद्धीकरण** (ह्रस्व/दीर्घ, श/ष/स, व/ब, क्ष/छ र पदयोग/वियोग), तथा कथा/उपन्यास/निबन्धको **सैद्धान्तिक समालोचना (चरित्र, भाषाशैली, द्वन्द्व, युगबोध)** उच्च भारका हुन्छन्।",
      ),
      table(
        ["बोर्ड प्रश्न प्रकार", "अनिवार्य संरचनात्मक अङ्ग", "पूर्ण अंक ल्याउने सूत्र"],
        [
          [
            "**प्रतिवेदन (Report)**",
            "शीर्षक → पृष्ठभूमि र उद्देश्य → **अवलोकन/तथ्य प्राप्ति** → समस्या र **व्यावहारिक सुझाव** → अन्त्यमा मिति/तयारकर्ता नाम",
            "भ्रम बिना **भूतकाल/तथ्यपरक वस्तुनिष्ठ भाषा** प्रयोग गर्ने",
          ],
          [
            "**प्रेस विज्ञप्ति (Press Release)**",
            "संस्थाको लेटरहेड/नाम → `प्रेस विज्ञप्ति` शीर्षक + मिति → आधिकारिक तथ्य/निर्णय अनुच्छेद → **प्रवक्ता/अध्यक्ष दस्तखत**",
            "कुनै व्यक्तिगत आक्रोश बिना संक्षिप्त र आधिकारिक शब्दावली",
          ],
          [
            "**समालोचनात्मक उत्तर (८ अंक)**",
            "भूमिका (लेखक/प्रवृत्ति) → ३–४ **उपशीर्षक** मा सोधिएको तत्वको पाठगत उदाहरणसहित विश्लेषण → निष्कर्ष",
            "केवल कथा नलेखी **दृष्टिकोण, प्रतीक र सामाजिक सन्दर्भ** जोड्ने!",
          ],
        ],
        "NEB Class 12 नेपाली बोर्ड लेखन र समालोचना रणनीति",
      ),
    ],
    lessonEn: [
      p(
        "Three crucial NEB Class 12 Nepali Orthography (*वर्णविन्यास*) & Style Mastery Rules:\n1. **ह्रस्व vs दीर्घ:** Words ending in `-आइ` (*बसाइ, पढाइ*), `-इया` (*दुनियाँ, बगिया*), and non-feminine initial syllables use **ह्रस्व `इ/उ`**; feminine nouns (*दिदी, बहिनी, छोरी*), adjectives (*गुणी, नेपाली*), and verbs (*गरी, खाई, गइन्/गइ* vs *थियो/भएन*) follow strict **नेपाली बृहत् शब्दकोश** rules.\n2. **पदयोग (Join) vs पदवियोग (Separate):** Join **नामयोगी** (*घरभित्र, रामसँगै*) and **असमस्त समास** (*आमाबाबु, दाजुभाइ*); separate **निपात** (*ऊ **पनि** आयो, म **नै** जान्छु*).\n3. **सप्रसङ्ग व्याख्या / समालोचना:** Maintain unbiased academic tone (*यहाँ लेखकले ... अभिव्यक्त गरेका छन्*).",
      ),
    ],
    noteNe: [
      p(
        "**नियमित वर्णविन्यास परीक्षा जाल:** `निपात` (`पनि, नै, त, नि, पो`) सधैँ शब्दबाट **छुट्ट्याएर (पदवियोग)** लेखिन्छन् भने `नामयोगी` (`माथि, भित्र, तिर, बिना, सँग`) नामसँग **जोडेर (पदयोग)** लेखिन्छन्!",
      ),
    ],
    noteEn: [
      p(
        "Spelling invariant check: Join postpositions (**नामयोगी**) directly onto preceding nouns (*नेपालभित्र, मसँग*), but keep emphatic particles (**निपात**) separated (*ऊ **पनि**, यही **त***).",
      ),
    ],
    exampleNe: [
      p("शुद्ध पारेर लेख्नुहोस्: *राजेस र दिदि आजै काठमाडौ तिर गए छन तर किताब पनि लगेनन।*"),
      step(
        1,
        "**राजेश र दिदी आजै काठमाडौँतिर गएछन् तर किताब पनि लगेनन्।** (`श` तत्सम `राजेश`, स्त्रीलिङ्ग `दिदी` दीर्घ, नामयोगी `तिर` जोड्ने, निपात `पनि` छुट्ट्याउने, अन्त्यमा खुट्टा काट्ने हलन्त `न्`)।",
      ),
    ],
    exampleEn: [
      p("What distinguishes an objective *Pratibedan* (Report) from a personal *Nibandha* (Essay)?"),
      step(
        1,
        "A **Pratibedan** sticks strictly to verified observations, methodology, findings, and actionable recommendations after completing an inspection/event; an **Essay** explores personal insight and reflective prose.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नेपाली मानक वर्णविन्यास (पदयोग/पदवियोग र ह्रस्व–दीर्घ) अनुसार **पूर्णतः शुद्ध** वाक्य कुन हो ?")],
      en: [p("Select the sentence following **standard Nepali orthography (पदयोग, दीर्घ, र हलन्त)**:")],
      options: [
        opt("a", "मेरो बहिनी स्कुल भित्र पसीन तर कलम पनि लिइनन।", "मेरो बहिनी स्कुल भित्र पसीन तर कलम पनि लिइनन।"),
        opt("b", "मेरी बहिनी स्कुलभित्र पसिन् तर कलम पनि लिइनन्।", "मेरी बहिनी स्कुलभित्र पसिन् तर कलम पनि लिइनन्।"),
        opt("c", "मेरि बहिनि स्कूलभित्र पसीन् तर कलमपनि लिइनन्।", "मेरि बहिनि स्कूलभित्र पसीन् तर कलमपनि लिइनन्।"),
        opt("d", "मेरी बहिनी स्कुलभित्र पसिन् तर कलमपनि लिइनन्।", "मेरी बहिनी स्कुलभित्र पसिन् तर कलमपनि लिइनन्।"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'मेरो' र 'बहिनी' मा लिङ्ग सङ्गति मिलेन, 'भित्र' छुट्टियो र 'न्' मा हलन्त छुट्यो।",
            en: "Gender agreement, postposition join, and halant are missing.",
          },
          c: {
            ne: "'बहिनि' दीर्घ हुनुपर्छ र निपात 'पनि' जोडियो।",
            en: "Wrong vowel length in 'बहिनी' and wrongly joined particle 'पनि'.",
          },
          d: {
            ne: "निपात 'पनि' लाई 'कलम' सँग जोडेर अशुद्ध बनाइयो।",
            en: "Particle 'पनि' must remain separated from 'कलम'.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**मेरी बहिनी** (स्त्रीलिङ्ग सङ्गति र दीर्घ `ई`), **स्कुलभित्र** (नामयोगी पदयोग), **कलम पनि** (निपात वियोग) र **पसिन् / लिइनन्** (हलन्त `न्`) पूर्णतः शुद्ध छन्।",
            ),
          ],
          en: [
            p(
              "Feminine agreement (`मेरी बहिनी`), attached postposition (`स्कुलभित्र`), separated particle (`कलम पनि`), and final halant (`पसिन् / लिइनन्`) are all exact.",
            ),
          ],
        },
      },
    },
  },
];

/** Publishes 10 NEB Class 11 deeper modules (Wave 6). */
export async function seedNeb11Wave6Topics(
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
    NEB11_WAVE6_TOPICS,
    stats,
    existingTitles,
  );
}

/** Publishes 10 NEB Class 12 deeper modules (Wave 6). */
export async function seedNeb12Wave6Topics(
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
    NEB12_WAVE6_TOPICS,
    stats,
    existingTitles,
  );
}

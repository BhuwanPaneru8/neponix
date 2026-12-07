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
 * Wave 17 (Part A) — 4 NEB Class 11 topics (Compulsory Languages Literary/Grammar + Biology Tissues & Ecosystems).
 */
export const NEB11_WAVE17_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c11-eng-lang-lit",
    code: "c11-eng-t5-poetry-drama-short-story-literary-devices",
    titleNe: "NEB कक्षा ११ अंग्रेजी साहित्य: कविता, एकाङ्की, कथा र Literary Devices (Simile/Irony)",
    titleEn: "NEB Class 11 English Literature: Short Stories, Poetry, Drama & Literary Devices",
    prefix: "NEB 11 English 5: Literary Devices & Analysis",
    lessonNe: [
      p(
        "NEB कक्षा ११ अंग्रेजीको **Literature Section** मा कविता, कथा, निबन्ध र एकाङ्की नाटकबाट ४–८ अङ्कका विश्लेषणात्मक प्रश्न आउँछन् — जसको उत्तर लेख्न **Character, Setting, Theme, Point of View** र प्रमुख **Literary Devices** स्पष्ट जान्नै पर्छ!",
      ),
      table(
        ["Literary Device", "परिभाषा (सरल शब्दमा)", "उदाहरण र परीक्षा पहिचान"],
        [
          [
            "**Simile vs Metaphor**",
            "Simile मा `like / as` राखी तुलना; Metaphor मा सीधै एकरूप",
            "*'He fought **like** a lion'* (Simile) vs *'He was a **lion** in battle'* (Metaphor)",
          ],
          [
            "**Personification (मानवीकरण)**",
            "निर्जीव वस्तु वा प्रकृतिलाई मानव गुण दिनु",
            "*'The wind **whispered** through the Himalayan pines.'*",
          ],
          [
            "**Irony (व्यङ्ग्य / विडम्बना)**",
            "अपेक्षित वा भनिएको अर्थभन्दा ठीक उल्टो वास्तविक परिणाम",
            "*'The fire station burned down yesterday.'* (**Situational Irony**)",
          ],
          [
            "**Alliteration & Imagery**",
            "शब्दको सुरुआतमा एउटै व्यञ्जन दोहोरिनु (Alliteration); पञ्चइन्द्रिय चित्र (Imagery)",
            "*'Silver stars silently shone'* (**Alliteration** + Visual Imagery)",
          ],
        ],
        "NEB Class 11 साहित्यिक अलङ्कार र विश्लेषण कुञ्जी",
      ),
    ],
    lessonEn: [
      p(
        "**How to Write High-Scoring NEB Literature Answers (10 Marks Long Question):**\n1. **Direct Thesis in Sentence 1:** State the author's message clearly rather than retelling the plot.\n2. **Quote/Cite Concrete Textual Evidence:** Mention two specific turning-point moments from the story/poem (*e.g., character choice, conflict, symbol*).\n3. **Use Analytical Verbs:** Write *symbolizes, foreshadows, critiques, contrasts, underscores* rather than repeatedly writing *'the story says'*!",
      ),
      callout(
        "tip",
        "**Plot Summary vs Literary Analysis Trap:** Retelling events earns only half marks in NEB Grade 11 Literature — always connect *what happened* to ***why the poet/writer used it* (social/human theme)**!",
      ),
    ],
    noteNe: [
      p(
        "**Foreshadowing र Flashback:** कथाले भविष्यमा आउने घटनाको सुक्ष्म सङ्केत दिनु **Foreshadowing** हो, र वर्तमान घटनाबाट विगतको सम्झनामा फर्कनु **Flashback** हो।",
      ),
    ],
    noteEn: [
      p(
        "Spot **Oxymoron** quickly: two contradictory words placed side-by-side for striking effect (*'deafening silence'*, *'bittersweet'*).",
      ),
    ],
    exampleNe: [
      p("यी हरफमा कुन Literary Device छ: *'O Death, why do you arrive quietly to steal bright dreams?'*"),
      step(1, "मृत्युलाई मानव झैँ बोलाएर सम्बोधन गरिएकोले **Apostrophe & Personification** प्रयोग भएको छ।"),
    ],
    exampleEn: [
      p("Distinguish **Verbal Irony** from **Dramatic Irony** in a one-act play."),
      step(
        1,
        "**Verbal Irony** = a character says *'Great weather!'* in a storm; **Dramatic Irony** = the **audience** knows a secret (*e.g., hidden identity or danger*) that the character does not!",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "*'The angry storm kicked open the wooden windows and roared all night.'* यस वाक्यमा कुन **Literary Device** प्रमुख रूपले प्रयोग भएको छ ?",
        ),
      ],
      en: [
        p(
          "Which **literary device** is primarily used in: *'The angry storm kicked open the wooden windows and roared all night.'*?",
        ),
      ],
      options: [
        opt("a", "Simile (उत्प्रेक्षा / उपमा)", "Simile"),
        opt("b", "Personification (मानवीकरण)", "Personification"),
        opt("c", "Oxymoron (विरोधाभास)", "Oxymoron"),
        opt("d", "Onomatopoeia मात्र", "Onomatopoeia only"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "यहाँ तुलनाका लागि `like` वा `as` शब्द प्रयोग भएको छैन।",
            en: "No comparison connector like `like` or `as` is used here.",
          },
          c: {
            ne: "Oxymoron मा ठीक उल्टा दुई शब्द सँगै आउँछन् ('living dead' जस्तै)।",
            en: "Oxymoron pairs two directly opposite words side-by-side.",
          },
          d: {
            ne: "आँधीलाई 'रिसाएको', 'लात हानेको' र 'गर्जेको' मानवीय क्रिया दिइएकाले Personification मुख्य हो।",
            en: "Attributing human emotion (`angry`) and action (`kicked`) to a storm defines personification.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-nep-sahitya",
    code: "c11-nep-t5-kriya-dhatu-paksha-vachya-neb11",
    titleNe: "नेपाली व्याकरण: धातु, क्रियापद, पक्ष (सामान्य/अपूर्ण/पूर्ण) र वाच्य (कर्तृ/कर्म/भाव)",
    titleEn: "NEB Class 11 Nepali Grammar: Verb Roots (Dhatu), Aspect (Paksha) & Voice (Vachya)",
    prefix: "NEB 11 Nepali 5: Dhatu, Paksha & Vachya",
    lessonNe: [
      p(
        "नेपाली वाक्यमा **धातु** (जस्तै `पढ्, जा, खा, लेख्`) मा प्रत्यय लागेर **क्रियापद** बन्छ। त्यस्तै कालको भित्री अवस्था (**सामान्य, अपूर्ण, पूर्ण, अज्ञात, अभ्यस्त**) लाई **पक्ष (Aspect)** र कर्ता/कर्मको प्रधानता अनुसार **वाच्य (Voice)** भनिन्छ!",
      ),
      table(
        ["अवधारणा", "संरचना पहिचान सूत्र", "स्पष्ट नेपाली उदाहरण"],
        [
          [
            "**धातु र अकर्मक vs सकर्मक**",
            "`पढ्`, `जा` धातु; कर्म ('के/कसलाई') लिने = **सकर्मक**, नलिने = **अकर्मक**",
            "**राम सुत्यो** (अकर्मक — कर्म छैन); **सीताले किताब पढिन्** (सकर्मक!)",
          ],
          [
            "**पक्ष (अपूर्ण vs पूर्ण)**",
            "**अपूर्ण** = `दैछ / दैथ्यो`; **पूर्ण** = `एको छ / एका थिए`",
            "*ऊ लेख्**दैछ*** (अपूर्ण वर्तमान); *ऊ घर **आएको छ*** (पूर्ण वर्तमान)",
          ],
          [
            "**अज्ञात र अभ्यस्त भूत**",
            "**अज्ञात** = `एछ` (पछि मात्र थाहा!); **अभ्यस्त** = `थ्यो / थी` (पुरानो बानी)",
            "*राति पानी **परेछ*** (अज्ञात); *हामी सानोमा दौडन्**थ्यौँ*** (अभ्यस्त)",
          ],
          [
            "**३ वाच्य (Vachya)**",
            "**कर्तृ** (कर्ता मुख्य); **कर्म** (`द्वारा` + सकर्मक); **भाव** (`द्वारा` + अकर्मक `इन्छ/इयो`)",
            "**मबाट हाँसियो** (भाववाच्य); **किसानद्वारा धान काटियो** (कर्मवाच्य)",
          ],
        ],
        "नेपाली धातु, पक्ष र वाच्य — NEB Class 11 व्याकरण सार",
      ),
    ],
    lessonEn: [
      p(
        "**Changing Active to Passive/Impersonal Voice in Nepali (`वाच्य परिवर्तन`):**\n1. Attach **`द्वारा`** or **`बाट`** after the subject (`रामले` $\\rightarrow$ **`रामद्वारा` / `रामबाट`**).\n2. Drop `-लाई` from direct object in `कर्मवाच्य` if present, matching the verb to object if third-person singular/plural.\n3. Transform main verb stem by inserting **`-इ`** (`लेख्यो` $\\rightarrow$ **`लेखियो`**, `गर्छ` $\\rightarrow$ **`गरिन्छ`**, `सुत्यो` $\\rightarrow$ **`सुतियो`** — note `सुतियो` with intransitive verbs is **`भाववाच्य`**!).",
      ),
    ],
    noteNe: [
      p(
        "**कर्मवाच्य vs भाववाच्य सजिलो टेस्ट:** वाक्यमा क्रिया **सकर्मक** (कर्म भएको — जस्तै *चिठी लेखियो*) भए त्यो **कर्मवाच्य** हो; क्रिया **अकर्मक** (*रामबाट बेसरी दौडियो / मबाट हाँसियो*) भए त्यो सधैँ **भाववाच्य** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**अज्ञात भूत (Mirative Past):** Endings **`-एछ / -इछन्`** (*'ऊ त पास भएछ!'*) signal a past event the speaker **only just discovered** right now!",
      ),
    ],
    exampleNe: [
      p("वाक्यलाई **अभ्यस्त भूतकाल** मा परिवर्तन गर्नुहोस्: *'म बिहानै उठेर व्यायाम गर्छु।'*"),
      step(1, "बानी दोहोरिने भूतकाल `-थ्यो/-थेँ`: **'म बिहानै उठेर व्यायाम गर्थें।'**"),
    ],
    exampleEn: [
      p("Convert into **कर्मवाच्य (Passive Voice)**: *'बहिनीले सुन्दर चित्र बनाइन्।'*"),
      step(1, "Change subject marker and insert `-इ`: **'बहिनीद्वारा सुन्दर चित्र बनाइयो।'**"),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("*'बिरामीबाट राति सजिलै सुतियो।'* यो वाक्य नेपाली व्याकरण अनुसार कुन **वाच्य (Voice)** अन्तर्गत पर्छ ?")],
      en: [
        p(
          "Under Nepali grammar, which **Vachya (Voice)** does the sentence *'बिरामीबाट राति सजिलै सुतियो।'* represent?",
        ),
      ],
      options: [
        opt("a", "कर्तृवाच्य (Active Voice)", "Kartri Vachya (Active)"),
        opt("b", "कर्मवाच्य (Object-focused Passive)", "Karma Vachya"),
        opt("c", "भाववाच्य (Impersonal Voice with Intransitive Verb)", "Bhava Vachya"),
        opt("d", "अभ्यस्त भूतपक्ष", "Habitual Past Aspect"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "कर्तृवाच्यमा 'बिरामी राति सजिलै सुत्यो' हुन्थ्यो ('बाट' + 'सुतियो' होइन)।",
            en: "Active voice would use 'बिरामी सुत्यो', not 'बिरामीबाट सुतियो'.",
          },
          b: {
            ne: "'सुत्नु' अकर्मक (intransitive) क्रिया भएकाले कर्म नै छैन, तसर्थ कर्मवाच्य हुँदैन।",
            en: "'सुत्नु' (sleep) is intransitive without an object, so this cannot be Karma Vachya.",
          },
          d: {
            ne: "अभ्यस्त भूत 'सुत्थ्यो' हुन्छ; यहाँ वाच्य सोधिएको छ।",
            en: "Habitual past aspect uses '-थ्यो', whereas this asks for Vachya.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-bio-zoology",
    code: "c11-bio-t6-animal-tissues-epithelial-connective-muscular",
    titleNe: "प्राणी ऊतक: Epithelial, Connective (रक्त/हड्डी), Muscular र Nervous ऊतक",
    titleEn: "NEB Class 11 Zoology: Animal Tissues — Epithelial, Connective, Muscular & Nervous Systems",
    prefix: "NEB 11 Biology 8: Animal Tissues",
    lessonNe: [
      p(
        "मानव र उच्च प्राणीको शरीर ४ प्रमुख ऊतकबाट बनेको छ — आवरण र स्राव गर्ने **Epithelial**, जोड्ने **Connective**, गति दिने **Muscular**, र सन्देश पठाउने **Nervous Tissue**!",
      ),
      table(
        ["ऊतक वर्ग", "प्रमुख प्रकार र स्थान", "NEB / CEE मुख्य पहिचान"],
        [
          [
            "**Epithelial Tissue**",
            "Squamous (फोक्सो Alveoli), Cuboidal (Kidney tubules), Ciliated Columnar (Trachea)",
            "रक्तनली हुँदैन (**Avascular**); तल्लो **Basement membrane** मा बस्छ!",
          ],
          [
            "**Connective Tissue**",
            "**Areolar, Adipose, Tendon/Ligament**, Cartilage, Bone, **Blood (Fluid)**",
            "**Tendon** (Muscle–Bone — Inelastic Collagen); **Ligament** (Bone–Bone — Elastic!)",
          ],
          [
            "**Muscular Tissue**",
            "**Skeletal** (Voluntary, Multinucleate); **Smooth** (Involuntary, Spindle); **Cardiac** (Intercalated Discs!)",
            "**हृदय मांसपेशी (Cardiac)** अनैच्छिक, शाखित र **Intercalated discs** युक्त हुन्छ (कहिल्यै थाक्दैन!)",
          ],
          [
            "**Nervous Tissue**",
            "**Neuron** (Dendrite $\\rightarrow$ Soma $\\rightarrow$ Axon) + Neuroglia",
            "अक्सोनमा **Myelin Sheath** (Schwann cells) बीचका खाली ठाउँ **Nodes of Ranvier** (तीव्र Saltatory चालन!)",
          ],
        ],
        "४ प्रकारका प्राणी ऊतक — NEB & CEE High-Yield तुलना",
      ),
    ],
    lessonEn: [
      p(
        "**Three Instant Histology Distinctions:**\n1. **Tendon vs Ligament Mnemonic (`BLT / MTB`):** **L**igament links **B**one-to-**B**one (fibrous, elastic — sprain tears ligaments!); **T**endon connects **M**uscle-to-**B**one (dense inelastic collagen).\n2. **Bone (Osteocytes in Haversian Canals) vs Cartilage (Chondrocytes in Lacunae):** Mammalian bone matrix has hard **calcium phosphate/carbonate** plus central blood-rich **Haversian canals**; cartilage matrix (**chondrin**) is pliable and lacks Haversian canals.\n3. **Why Blood is Fluid Connective Tissue:** Mesodermal origin with cells (RBC/WBC/Platelets) suspended in liquid Plasma matrix containing soluble Fibrinogen fibers!",
      ),
    ],
    noteNe: [
      p(
        "**परीक्षा जाल:** स्तनधारी (Mammals) को परिपक्व **RBC (रक्तकोष)** मा **केन्द्रक (Nucleus) हुँदैन** (अपवाद: **उँट / Camel र Llama**), जबकि भ्यागुताको RBC मा केन्द्रक **हुन्छ**!",
      ),
    ],
    noteEn: [
      p(
        "**Intercalated discs** in heart muscle act as low-resistance gap junctions letting electrical impulses sweep rapidly so cardiac chambers contract in unison!",
      ),
    ],
    exampleNe: [
      p("यदि धावकको खुट्टा मर्कियो (*Ankle sprain*) भने कुन तन्तु तन्किएको हुन्छ र मांसपेशीलाई हड्डीसँग के ले जोड्छ ?"),
      step(1, "मर्किँदा हड्डी–हड्डी जोड्ने **Ligament** तन्किन्छ; मांसपेशी–हड्डी जोड्ने तन्तु **Tendon** हो।"),
    ],
    exampleEn: [
      p(
        "Which specialized epithelial lining sweeps mucus and dust upward out of the human trachea (windpipe)?",
      ),
      step(1, "**Pseudostratified Ciliated Columnar Epithelium** (beats cilia rhythmically upward)."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "मानव शरीरमा **मांसपेशीलाई हड्डीसँग (Muscle to Bone)** जोड्ने र **हड्डीलाई हड्डीसँग (Bone to Bone)** जोड्ने संयोजक ऊतक क्रमशः कुन हुन् ?",
        ),
      ],
      en: [p("Which connective tissues connect **Muscle to Bone** and **Bone to Bone** respectively?")],
      options: [
        opt("a", "Ligament र Tendon", "Ligament and Tendon"),
        opt("b", "Tendon र Ligament", "Tendon and Ligament"),
        opt("c", "Areolar र Adipose", "Areolar and Adipose"),
        opt("d", "Cartilage र Plasma", "Cartilage and Plasma"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "क्रम उल्टो छ: Muscle–Bone जोड्ने **Tendon** र Bone–Bone जोड्ने **Ligament** हो।",
            en: "Reversed order: Tendon attaches muscle to bone; Ligament joins bone to bone.",
          },
          c: {
            ne: "Areolar छाला मुनि ठाउँ भर्छ र Adipose बोसो सञ्चय गर्छ।",
            en: "Areolar and adipose bind skin and store fat, not skeletal joints.",
          },
          d: {
            ne: "Cartilage नरम कुर्कुरे हड्डी हो र Plasma रगतको तरल भाग हो।",
            en: "Cartilage cushions joints/nose/ears and plasma is liquid blood matrix.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-bio-botany",
    code: "c11-bio-t7-ecosystem-food-chain-biogeochemical-cycles",
    titleNe: "पारिस्थितिक प्रणाली (Ecosystem), १०% ऊर्जा नियम, पारिस्थितिक पिरामिड र नाइट्रोजन चक्र",
    titleEn: "NEB Class 11 Ecology: Ecosystem Pyramids, Lindeman 10% Law & Nitrogen Biogeochemical Cycle",
    prefix: "NEB 11 Biology 9: Ecosystem & Cycles",
    lessonNe: [
      p(
        "जीव (Biotic) र अजैविक वातावरण (Abiotic) बीच ऊर्जा प्रवाह एकदिशात्मक (**Unidirectional**) र पोषक तत्व (**Carbon, Nitrogen**) चक्रीय (**Cyclic**) हुन्छ! **Lindeman को १०% ऊर्जा नियम** अनुसार हरेक पोषण तहमा केवल **$10\\%$ ऊर्जा मात्र** माथि सर्छ र $90\\%$ ताप र श्वसनमा खर्च हुन्छ!",
      ),
      m(
        "E_{\\text{next level}} = 0.10 \\times E_{\\text{previous}}, \\qquad \\text{Pyramid of Energy} = \\text{Always Upright!}",
      ),
      table(
        ["पारिस्थितिक पिरामिड", "साधारण वन / घाँसेमैदान आकार", "महत्त्वपूर्ण अपवाद (Exam Question!)"],
        [
          [
            "**Pyramid of Number**",
            "सीधा (Upright)",
            "एउटै ठूलो बरको रूख पारिस्थितिक प्रणाली (**उल्टो / Spindle**)!",
          ],
          [
            "**Pyramid of Biomass**",
            "स्थलीय मा सीधा (Upright)",
            "पोखरी / समुद्री प्रणाली (**उल्टो / Inverted** — साना फाइटोप्लाङ्क्टन छिटो विभाजन भई ठूला माछालाई पाल्छन्!)",
          ],
          [
            "**Pyramid of Energy**",
            "**सधैँ सीधा (ALWAYS Upright)**",
            "**कुनै अपवाद छैन** (ऊर्जा माथि जाँदा सधैँ घट्छ!)",
          ],
        ],
        "पारिस्थितिक पिरामिड तुलना र अपवाद — NEB & CEE High-Yield",
      ),
    ],
    lessonEn: [
      p(
        "**Four Steps of the Nitrogen Cycle (Critical Bacteria Names!):**\n1. **Nitrogen Fixation ($\\text{N}_2 \\rightarrow \\text{NH}_3$):** Symbiotic ***Rhizobium*** in legume root nodules, free-living ***Azotobacter***, and cyanobacteria (*Nostoc/Anabaena*) using nitrogenase.\n2. **Ammonification:** Decomposer bacteria convert dead proteins into ammonia.\n3. **Nitrification (Chemoautotrophs!):** ***Nitrosomonas*** converts $\\text{NH}_3 \\rightarrow \\text{NO}_2^-$ (nitrite); ***Nitrobacter*** converts $\\text{NO}_2^- \\rightarrow \\text{NO}_3^-$ (nitrate absorbed by roots!).\n4. **Denitrification ($\\text{NO}_3^- \\rightarrow \\text{N}_2$):** Anaerobic ***Pseudomonas*** returns $\\text{N}_2$ gas to the air!",
      ),
    ],
    noteNe: [
      p(
        "**१०% नियम जाल:** यदि उत्पादक (घाँस) सँग **$10,000\\text{ J}$** ऊर्जा छ (र सूर्यबाट आएको ऊर्जालाई सोधिएको छैन भने) बाख्रा (Primary consumer) मा **$1,000\\text{ J}$**, ब्वाँसो (Secondary) मा **$100\\text{ J}$**, र बाघ (Tertiary) मा केवल **$10\\text{ J}$** पुग्छ!",
      ),
    ],
    noteEn: [
      p(
        "Remember: **Solar energy captured by plants is only ~$1$–$2\\%$ of incident PAR**, after which each trophic transfer passes **$10\\%$** upward!",
      ),
    ],
    exampleNe: [
      p(
        "यदि खाद्य शृङ्खला `घाँस -> फट्याङ्ग्रा -> भ्यागुतो -> सर्प` मा उत्पादक (घाँस) मा **$2,000\\text{ J}$** रासायनिक ऊर्जा सञ्चित छ भने तेस्रो तह **भ्यागुतो** सम्म कति जुल ऊर्जा पुग्छ ?",
      ),
      step(
        1,
        "फट्याङ्ग्रा $= 10\\% \\times 2,000 = 200\\text{ J}$; भ्यागुतो $= 10\\% \\times 200 = \\mathbf{20\\text{ J}}$ (र सर्पमा $2\\text{ J}$)।",
      ),
    ],
    exampleEn: [
      p(
        "Name the two soil bacteria that perform **Nitrification** sequentially from ammonia to plant-absorbable nitrate.",
      ),
      step(
        1,
        "***Nitrosomonas*** ($\\text{NH}_3 \\rightarrow \\text{NO}_2^-$) followed by ***Nitrobacter*** ($\\text{NO}_2^- \\rightarrow \\text{NO}_3^-$).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एक खाद्य शृङ्खलामा (`बिरुवा -> मृग -> बाघ`) उत्पादक बिरुवामा **$5,000\\text{ J}$** ऊर्जा छ भने Lindeman को **$10\\%$ ऊर्जा नियम** अनुसार बाघ (Secondary Consumer) मा कति **जुल (J)** ऊर्जा पुग्छ ?",
        ),
      ],
      en: [
        p(
          "In a food chain (`Plants -> Deer -> Tiger`), plants contain **$5,000\\text{ J}$** of stored energy. By Lindeman's **$10\\%$ law**, how many **Joules (J)** reach the **Tiger**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 50,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "मृग (Primary) $= 10\\% \\times 5,000 = 500\\text{ J} \\implies$ बाघ (Secondary) $= 10\\% \\times 500 = 50\\text{ J}$।",
            ),
          ],
          en: [p("Deer receives $500\\text{ J}$, so Tiger receives $10\\% \\times 500 = 50\\text{ J}$.")],
        },
      },
    },
  },
];

/**
 * Wave 17 (Part B) — 5 NEB Class 12 topics (Languages, Zoology/Botany Physiology & CS SDLC/Cyber Law).
 */
export const NEB12_WAVE17_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c12-eng-board",
    code: "c12-eng-t5-essay-paraphrasing-idioms-board-model-answers",
    titleNe: "NEB कक्षा १२ अंग्रेजी: Sentence Synthesis, Idioms/Phrasal Verbs र Common Errors",
    titleEn: "NEB Class 12 English Board Prep: Sentence Transformation, Idioms, Phrasal Verbs & Error Fix",
    prefix: "NEB 12 English 5: Synthesis, Idioms & Errors",
    lessonNe: [
      p(
        "NEB कक्षा १२ को अङ्ग्रेजी परीक्षामा वाक्य जोड्ने (**Conjunctions & Inversion**), सही **Phrasal Verbs**, र **Common Grammatical Errors** सच्याउने अभ्यासले व्याकरण र लेखन दुवैमा उच्च ग्रेड सुनिश्चित गर्छ।",
      ),
      table(
        ["अभिव्यक्ति / वाक्य नियम", "सही प्रयोग / अर्थ", "उदाहरण (गलत ❌ → सही ✔)"],
        [
          [
            "**`Hardly / Scarcely ... when`**",
            "भूतकाल जोडी र **Inversion**: `Hardly had S + V3 ... when`",
            "*Hardly had I reached school **when** the bell rang* (NOT *than*!)",
          ],
          [
            "**`No sooner ... than`**",
            "**Inversion** पछि `did/had` र संयोजक **`than`**",
            "*No sooner **did** she enter **than** silence fell.*",
          ],
          [
            "**`Look forward to` / `With a view to`**",
            "यहाँ `to` Preposition भएकाले पछाडि सधैँ **$V_4$ (`-ing`)** लाग्छ!",
            "*I look forward to **meeting** you* ✔ (NOT *meet* ❌)",
          ],
          [
            "**प्रमुख Phrasal Verbs**",
            "`put off` (स्थगित), `call off` (रद्द), `give up` (हार मान्नु), `run out of` (सकिनु)",
            "*The match was **called off** due to heavy rain.*",
          ],
        ],
        "NEB Class 12 वाक्य रूपान्तरण र उच्च–आवृत्ति Phrasal Verbs",
      ),
    ],
    lessonEn: [
      p(
        "**5 Common Board Errors to Catch Before Submitting Paper:**\n1. Never write *'discuss **about**'* or *'return **back**'* or *'cousin **brother**'* (redundant!). Write **discuss the issue**, **return home**, **my cousin**!\n2. Write *'He gave me **good advice**'* or *'**some pieces of advice**'* — **advice, furniture, luggage, information, news** are **uncountable** (never *advices/informations/furnitures*!).\n3. Compare **`few / a few`**: *few* = almost none (negative), *a few* = some/sufficient!",
      ),
    ],
    noteNe: [
      p(
        "**`Scenery / Information / Luggage` नियम:** अङ्ग्रेजीमा `information, advice, luggage, furniture, scenery` हमेशा **एकवचन (Uncountable)** हुन्छन् (`sceneries` ❌ $\\rightarrow$ `scenery` ✔)!",
      ),
    ],
    noteEn: [
      p(
        "**Contrast Connectives check:** Use **`Although / Even though + Clause (S + V)`**, whereas **`Despite / In spite of + Noun / Gerund (-ing)`** (never mix them up!).",
      ),
    ],
    exampleNe: [
      p("सही पारेर लेख्नुहोस्: *'Hardly I had stepped outside than it started pouring.'*"),
      step(
        1,
        "Inversion (`had I`) र संयोजक `when`: **'Hardly had I stepped outside when it started pouring.'**",
      ),
    ],
    exampleEn: [
      p(
        "Replace the underlined phrase with a single NEB phrasal verb: *'The committee **postponed** the meeting until next Tuesday.'*",
      ),
      step(1, "`postponed` = **`put off`** (Note: `called off` means cancelled permanently!)."),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("सही **अङ्ग्रेजी वाक्य** छान्नुहोस्:")],
      en: [p("Select the grammatically **accurate** English sentence:")],
      options: [
        opt(
          "a",
          "No sooner had we arrived at the station when the train left.",
          "No sooner had we arrived at the station when the train left.",
        ),
        opt(
          "b",
          "No sooner had we arrived at the station than the train left.",
          "No sooner had we arrived at the station than the train left.",
        ),
        opt(
          "c",
          "No sooner we had arrived at the station than the train left.",
          "No sooner we had arrived at the station than the train left.",
        ),
        opt(
          "d",
          "I am looking forward to meet you soon in Kathmandu.",
          "I am looking forward to meet you soon in Kathmandu.",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "`No sooner` सँग सधैँ तुलनात्मक **`than`** आउँछ, `when` होइन (`Hardly` सँग मात्र `when` आउँछ)।",
            en: "`No sooner` pairs strictly with `than`, not `when`.",
          },
          c: {
            ne: "नकारात्मक सुरुआत `No sooner` पछि **Inversion (`had we`)** अनिवार्य हुन्छ।",
            en: "Negative inversion (`had we arrived`) is mandatory after `No sooner`.",
          },
          d: {
            ne: "`look forward to` पछि प्रीपोजिसन भएकाले `to meeting` (-ing) चाहिन्छ।",
            en: "`look forward to` takes a gerund (`to meeting`), not bare `meet`.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-nep-board",
    code: "c12-nep-t5-sandhi-upasarga-pratyaya-shabdanirman-neb12",
    titleNe: "NEB कक्षा १२ नेपाली शब्दनिर्माण: उपसर्ग, प्रत्यय, सन्धि र द्वित्व प्रक्रिया",
    titleEn:
      "NEB Class 12 Nepali Word Formation: Prefixes (Upasarga), Suffixes (Pratyaya), Sandhi & Reduplication",
    prefix: "NEB 12 Nepali 5: Upasarga, Pratyaya & Sandhi",
    lessonNe: [
      p(
        "नेपाली भाषामा एउटै मूल शब्दबाट दर्जनौँ नयाँ अर्थपूर्ण शब्द बन्ने ४ प्रमुख तरीका छन् — **उपसर्ग** (अगाडि जोडिने), **प्रत्यय** (पछाडि जोडिने), **समास** (दुई शब्द मिल्ने) र **द्वित्व** (शब्द दोहोरिने)!",
      ),
      table(
        ["शब्दनिर्माण विधि", "नियम र बनावट सूत्र", "उदाहरण र विग्रह"],
        [
          [
            "**उपसर्ग (Prefix)**",
            "अगाडि जुटेर अर्थ बदल्छ (स्वतः छुट्टै प्रयोग नहुने शब्दांश)",
            "`वि + देश = विदेश`; `अ + धर्म = अधर्म`; `प्र + गती = प्रगति`; `कु + कर्म = कुकर्म`",
          ],
          [
            "**प्रत्यय (Suffix — कृत् / तद्धित)**",
            "धातु पछि = **कृत्** (`पढ् + आइ = पढाइ`); नाम/विशेषण पछि = **तद्धित** (`नेपाल + ई = नेपाली`)",
            "`समाज + इक = सामाजिक` (पहिलो अक्षर दीर्घ वृद्धि: अ→आ!)",
          ],
          [
            "**स्वर सन्धि नियम**",
            "`अ/आ + इ/ई = ए` (**गुण**); `इ + अ = य्` (**यण्**); `अ + अ = आ` (**दीर्घ**)",
            "`महा + इन्द्र = महेन्द्र` (गुण); `अति + अधिक = अत्यधिक` (यण्); `विद्या + आलय = विद्यालय` (दीर्घ)",
          ],
          [
            "**द्वित्व (पूर्ण / आंशिक)**",
            "एउटै शब्द दोहोरिएर विशेष भाव या जोर दिनु",
            "`घरघर` (पूर्ण), `ससाना` (आंशिक), `भातसात` / `झिलिमिली` (अपरिवर्तित/अनुकरणात्मक)",
          ],
        ],
        "NEB Class 12 शब्दनिर्माण ४ स्तम्भ तालिका",
      ),
    ],
    lessonEn: [
      p(
        "**Three Instant Tricks for NEB Class 12 Word Formation:**\n1. **Why does `समाज + इक` become `सामाजिक` (and NOT *समाजिक*)?** Adding **`-इक`** causes **Adi-Vriddhi** (initial vowel lengthening: `अ → आ`, `इ/ए → ऐ`, `उ/ओ → औ`): `इतिहास + इक = ऐतिहासिक`, `उद्योग + इक = औद्योगिक`, `भूत + इक = भौतिक`!\n2. **Upasarga vs Pre-word Check:** Ensure the root word after stripping Upasarga retains standalone sense (`अनु + सार`, `उप + कार`, `निस् + चल = निश्चल`).\n3. **Krudanta vs Taddhitanta Suffixes:** Strip the suffix mentally — if a **verb stem** remains (`लेख् + अक = लेखक`, `खेल + आडी = खेलाडी`), it is **कृदन्त (कृत्)**; if a **noun/adjective** remains (`धनी = धन + ई`, `मानवता = मानव + ता`), it is **तद्धितान्त (तद्धित)**!",
      ),
    ],
    noteNe: [
      p(
        "**`-इक` प्रत्यय हिज्जे नियम:** जहिले शब्दको अन्त्यमा **`-इक`** लाग्छ, सुरुको अक्षर तन्किन्छ (`धर्म → धार्मिक`, `परिवार → पारिवारिक`, `भूगोल → भौगोलिक`, `विज्ञान → वैज्ञानिक`) — तर सधैँ **ह्रस्व `ि`** मात्र राख्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "**Sanskrit Visarga Sandhi note:** `निः + फल = निष्फल`, `दुः + जन = दुर्जन`, `मनः + रथ = मनोरथ`, and `तपः + वन = तपोवन`!",
      ),
    ],
    exampleNe: [
      p("**'इतिहास + इक'** र **'अति + आवश्यक'** जोडिएर बन्ने शुद्ध शब्द र शब्दनिर्माण/सन्धि प्रकार लेख्नुहोस्।"),
      step(
        1,
        "`इतिहास + इक` = **ऐतिहासिक** (प्रत्यय विधि — आदि वृद्धि नियम); `अति + आवश्यक` = **अत्यावश्यक** (यण् स्वर सन्धि: `इ + आ = या`)।",
      ),
    ],
    exampleEn: [
      p(
        "Break **'स्वागत'** (`सु + आगत`) and **'सूर्योदय'** (`सूर्य + उदय`) into constituent morphemes and name their Sandhi types.",
      ),
      step(1, "*सु + आगत* = **यण् सन्धि** (`उ + आ = वा`); *सूर्य + उदय* = **गुण सन्धि** (`अ + उ = ओ`)."),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("नेपाली शब्दनिर्माण अनुसार **`उद्योग + इक`** मिलेर बन्ने **पूर्णतः शुद्ध** शब्द कुन हो ?")],
      en: [p("Applying standard Nepali `-इक` suffix vowel-lengthening rules, what is **`उद्योग + इक`**?")],
      options: [
        opt("a", "उद्योगिक", "उद्योगिक"),
        opt("b", "औद्योगिक", "औद्योगिक"),
        opt("c", "औद्यौगिक", "औद्यौगिक"),
        opt("d", "औध्योगीक", "औध्योगीक"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "`-इक` प्रत्यय जोडिँदा सुरुको स्वर `उ` वृद्धि भई `औ` बन्छ।",
            en: "Initial `उ` must lengthen to `औ` when appending `-इक`.",
          },
          c: {
            ne: "आदि वृद्धि केवल पहिलो अक्षरमा मात्र हुन्छ, दोस्रो `यो` को `औ` हुँदैन।",
            en: "Vowel lengthening applies only to the initial syllable, not the second.",
          },
          d: {
            ne: "`-इक` सधैँ ह्रस्व इकार हुन्छ, दीर्घ ईक होइन, र `द्यो` मा `ध` हुँदैन।",
            en: "`-इक` takes short `इ`, and `उद्योग` uses `द्यो`, not `ध्यो`.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-bio-zoology",
    code: "c12-bio-t6-human-digestive-respiratory-excretory-nephron",
    titleNe: "मानव शरीरक्रिया (Physiology): पाचन इन्जाइम, श्वसन ग्यास विनिमय र Nephron मूत्र निर्माण",
    titleEn: "NEB Class 12 Human Physiology: Digestive Enzymes, O2-Hb Dissociation & Nephron Urine Formation",
    prefix: "NEB 12 Biology 8: Digestion, Breathing & Nephron",
    lessonNe: [
      p(
        "NEB कक्षा १२ प्राणीशास्त्र र **CEE Medical Entrance** को सबैभन्दा महत्त्वपूर्ण खण्ड मानव **पाचन (Digestion)**, **श्वसन (Respiration)** र **उत्सर्जन प्रणाली (Kidney Nephron)** हो — जहाँ इन्जाइम, pH र हर्मोन नियन्त्रणबाट सीधा प्रश्न आउँछन्!",
      ),
      table(
        ["प्रणाली / अङ्ग", "प्रमुख स्राव / प्रक्रिया", "NEB / CEE उच्च–अङ्क कुञ्जी"],
        [
          [
            "**मुख र आमाशय (Stomach)**",
            "Salivary Amylase (pH 6.8); **HCl** (pH 1.5–2) + **Pepsin** (प्रोटिन $\\rightarrow$ Peptones)",
            "Oxyntic/Parietal cells ले **HCl र Castle Intrinsic Factor** (Vit B12 अवशोषण!) निकाल्छन्",
          ],
          [
            "**सानो आन्द्रा (Pancreas/Bile)**",
            "**Bile** (इन्जाइम हुँदैन, बोसो **Emulsification**!); Trypsin, Lipase (pH 7.8–8.4)",
            "**Enterokinase** (आन्द्राबाट) ले निष्क्रिय Trypsinogen लाई सक्रिय Trypsin बनाउँछ!",
          ],
          [
            "**श्वसन र Bohr Effect**",
            "$97\\%$ $\\text{O}_2$ = **Oxyhaemoglobin**; **$70\\%$ $\\text{CO}_2$ = Bicarbonate ($\\text{HCO}_3^-$)** रूप",
            "उच्च $p\\text{CO}_2$, उच्च $H^+$ र तापले $\\text{O}_2$–Hb वक्र **दायाँतिर (Bohr Shift)** सार्छ!",
          ],
          [
            "**Nephron ३ चरण**",
            "(१) **Ultrafiltration** (Glomerulus), (२) **Selective Reabsorption** ($70$–$80\\%$ PCT मा), (३) Tubular Secretion",
            "**Loop of Henle (Counter-current)** ले पिसाब गाढा बनाउँछ; **ADH** ले पानी सोस्छ!",
          ],
        ],
        "मानव पाचन, श्वसन र उत्सर्जन सारांश — NEB Class 12 & CEE",
      ),
    ],
    lessonEn: [
      p(
        "**5 Rapid-Fire Physiology Traps for NEB & CEE:**\n1. **Glomerular Filtration Rate (GFR):** Healthy human kidneys filter **~$125\\text{ mL/min}$ ($180\\text{ L/day}$)**, yet **$99\\%$** is reabsorbed along PCT, Loop of Henle, DCT & Collecting Duct to produce only ~$1.5\\text{ L/day}$ urine!\n2. **Diabetes Insipidus vs Diabetes Mellitus:** Deficiency of **ADH (Vasopressin)** from posterior pituitary causes dilute excess water urination (**Diabetes Insipidus**), whereas Insulin deficiency raises blood/urine glucose (**Diabetes Mellitus**).\n3. **Carbonic Anhydrase Speed:** Enzyme inside RBC accelerates $\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{CO}_3$ (**Chloride Shift / Hamburger Phenomenon** maintains ionic neutrality!).",
      ),
    ],
    noteNe: [
      p(
        "**पित्त (Bile Juice) जाल:** पित्तमा **एउटा पनि पाचन इन्जाइम हुँदैन**, तैपनि यसले बोसोलाई साना–साना थोपामा फुटाउने (**Emulsification**) तथा क्षारीय माध्यम बनाउने अनिवार्य काम गर्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Nitrogenous Waste Comparison:** Fish/aquatic tadpoles excrete toxic **Ammonia** (**Ammonotelic**); adult frogs & humans excrete **Urea** (**Ureotelic**); birds, reptiles & insects conserve water by excreting insoluble paste **Uric Acid** (**Uricotelic**)!",
      ),
    ],
    exampleNe: [
      p(
        "यदि कसैको आमाशयमा **HCl स्राव गर्ने Parietal cells** नष्ट भए भने प्रोटिन पाचन र रक्तअल्पता (Anemia) मा के असर पर्छ ?",
      ),
      step(
        1,
        "pH अम्लीय नहुँदा **Pepsinogen → Pepsin** बन्न सक्दैन र **Intrinsic Factor** नहुँदा भिटामिन $B_{12}$ नसोसिई **Pernicious Anemia** हुन्छ!",
      ),
    ],
    exampleEn: [
      p(
        "How is nearly **$70\\%$ of $\\text{CO}_2$** transported from body tissues to the lungs in human blood?",
      ),
      step(
        1,
        "As **Bicarbonate ions ($\\text{HCO}_3^-$)** dissolved in blood plasma (about $23\\%$ as carbaminohaemoglobin and $7\\%$ physically dissolved).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "मानव रक्तसञ्चार प्रणालीमा तन्तुहरूबाट निस्केको करिब **$70\\%$ कार्बन डाइअक्साइड ($\\text{CO}_2$)** फोक्सोसम्म मुख्यतया कुन रूपमा परिवहन हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Roughly **$70\\%$ of metabolic $\\text{CO}_2$** is transported in human blood from tissues to alveoli primarily as:",
        ),
      ],
      options: [
        opt("a", "प्लाज्मामा सीधै घुलेको ग्यासको रूपमा", "Free dissolved CO2 gas in plasma"),
        opt("b", "बाइकार्बोनेट आयन (HCO3-) को रूपमा", "Bicarbonate ions (HCO3-) in plasma"),
        opt("c", "कार्बोक्सीहेमोग्लोबिन (CO + Hb) को रूपमा", "Carboxyhaemoglobin (CO + Hb)"),
        opt("d", "रक्त प्लेटलेट्स भित्र ठोस कणको रूपमा", "Solid crystals inside platelets"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "प्लाज्मामा सीधै घुलेको $\\text{CO}_2$ करिब **$7\\%$** मात्र हुन्छ।",
            en: "Directly dissolved CO2 accounts for only about 7%.",
          },
          c: {
            ne: "कार्बोक्सीहेमोग्लोबिन **कार्बन मोनोअक्साइड ($\\text{CO}$)** विष सँग बन्छ ($\\text{CO}_2$ सँग होइन; $\\text{CO}_2$ सँग बन्ने Carbaminohaemoglobin $\\approx 23\\%$ हो)।",
            en: "Carboxyhaemoglobin forms with toxic carbon monoxide (CO), not CO2.",
          },
          d: {
            ne: "प्लेटलेट्स रगत जमाउने कोषीय टुक्रा हुन्, ग्यास परिवहन गर्दैनन्।",
            en: "Platelets mediate blood clotting, not CO2 transport.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-bio-botany",
    code: "c12-bio-t7-plant-hormones-auxin-gibberellin-photoperiodism",
    titleNe: "वनस्पति हर्मोन (Auxin, Gibberellin, Cytokinin, ABA, Ethylene) र Photoperiodism",
    titleEn: "NEB Class 12 Botany: Plant Growth Regulators (Phytohormones), Tropisms & Vernalization",
    prefix: "NEB 12 Biology 9: Plant Hormones & Tropisms",
    lessonNe: [
      p(
        "बिरुवामा कोष विभाजन, जरा पलाउने, फल पाक्ने र सुषुप्त अवस्था (Dormancy) नियन्त्रण गर्न ५ मुख्य **Plant Growth Regulators (Phytohormones)** ले काम गर्छन् — तीन **वृद्धिकारक** (`Auxin, Gibberellin, Cytokinin`) र दुई **नियन्त्रक/बुढ्यौली कारक** (`ABA, Ethylene`)!",
      ),
      table(
        ["वनस्पति हर्मोन", "प्रमुख प्राकृतिक / कृषि कार्य", "NEB / CEE परीक्षा की–वर्ड"],
        [
          [
            "**Auxin (IAA, 2,4-D)**",
            "**Apical Dominance**, जरा पलाउनु (Rooting), **Parthenocarpy** (बीउरहित टमाटर)",
            "`2,4-D` ले **चौडा पात भएका झार (Dicot weeds)** नष्ट गर्छ!",
          ],
          [
            "**Gibberellin (GA₃)**",
            "**Bolting** (बन्दा/चुकन्दरको डाँठ लामो पार्ने), Seed Dormancy तोड्ने, **$\\alpha$-Amylase** सक्रिय",
            "बामपुड्के मकै/केराउमा उचाइ बढाउँछ; अङ्गुरको दाना ठूलो पार्छ",
          ],
          [
            "**Cytokinin (Kinetin / Zeatin)**",
            "**कोष विभाजन**, पात पहेँलो हुने (Senescence) रोक्ने (**Richmond–Lang Effect**)",
            "Tissue Culture मा उच्च Cytokinin:Auxin = **Shoot (डाँठ/पात)**!",
          ],
          [
            "**Abscisic Acid (ABA)**",
            "**Stress Hormone**: खडेरीमा **Stomata बन्द** गर्ने, बीउ सुषुप्तता बढाउने",
            "Gibberellin को ठीक **विपरीत (Antagonist)** कार्य गर्छ",
          ],
          [
            "**Ethylene ($\\text{C}_2\\text{H}_4$)**",
            "एकमात्र **ग्याँसीय हर्मोन**: **फल पकाउने (Fruit Ripening)** र Triple Response",
            "काँचो केरा/आँप पकाउन प्रयोग हुने **Ethephon** स्रोत",
          ],
        ],
        "५ प्रमुख वनस्पति हर्मोन — NEB Class 12 & Agriculture Entrance",
      ),
    ],
    lessonEn: [
      p(
        "**Photoperiodism & Vernalization Key Facts:**\n- **Florigen** signal is perceived by **leaves** (NOT shoot tips!), mediated by **Phytochrome ($P_r \\rightleftharpoons P_{fr}$)** pigment.\n- **Short-Day Plants (SDP)** (*Rice, Tobacco, Chrysanthemum*): actually require an **uninterrupted critical DARK period** — even a brief flash of red light at midnight stops flowering! **Long-Day Plants (LDP)** (*Wheat, Radish, Spinach*) flower when light exceeds critical photoperiod.\n- **Vernalization:** Chilling biennial winter crops at $0$–$5^\\circ\\text{C}$ induces timely spring flowering!",
      ),
    ],
    noteNe: [
      p(
        "**चिया बगानमा काँटछाँट (Pruning) को वैज्ञानिक कारण:** बिरुवाको टुप्पो काट्दा **Auxin को Apical Dominance** हट्छ र बगलका मुना (*Lateral buds*) पलाएर चियाको बोट बाक्लो र झ्याम्म हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Plant Tissue Culture Morphogenesis Rule:** **High Auxin / Low Cytokinin** induces **Roots**; **High Cytokinin / Low Auxin** induces **Shoots**!",
      ),
    ],
    exampleNe: [
      p(
        "यदि किसानले काँचो केरा वा आँप छिटो र समान रूपमा पकाउन तथा रबरको बोटबाट दूध (*Latex*) बढाउन चाहन्छन् भने कुन एकमात्र **ग्याँसीय हर्मोन** काम लाग्छ ?",
      ),
      step(
        1,
        "**Ethylene (इथिलीन / Ethephon)** — यो एकमात्र ग्यास अवस्थामा पाइने वनस्पति हर्मोन हो जसले Respiratory Climacteric मार्फत फल पकाउँछ।",
      ),
    ],
    exampleEn: [
      p(
        "A florist shines a 10-second red light flash in the middle of the long dark night on **Chrysanthemum (a Short-Day Plant)**. What happens?",
      ),
      step(
        1,
        "Because **SDPs require an unbroken critical dark night**, the flash converts $P_r \\to P_{fr}$ and **inhibits flowering**!",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "खडेरीको समयमा विरुवाका **रन्ध्रहरू (Stomata) तुरुन्त बन्द गरी** पानी बचाउन मद्दत गर्ने **Stress Hormone** कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which phytohormone acts as the **Stress Hormone**, closing stomata during drought to conserve plant water?",
        ),
      ],
      options: [
        opt("a", "Gibberellin (GA3)", "Gibberellin (GA3)"),
        opt("b", "Cytokinin", "Cytokinin"),
        opt("c", "Abscisic Acid (ABA)", "Abscisic Acid (ABA)"),
        opt("d", "Indole Acetic Acid (IAA)", "Indole Acetic Acid (IAA)"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "Gibberellin ले वृद्धि, अंकुरण र डाँठ लम्ब्याउने काम गर्छ (ABA यसको विपरीत हो)।",
            en: "Gibberellin promotes stem elongation and germination, opposing ABA.",
          },
          b: {
            ne: "Cytokinin ले कोष विभाजन र Stomata खोल्न मद्दत गर्छ।",
            en: "Cytokinin drives cell division and opposes leaf senescence.",
          },
          d: {
            ne: "IAA (Auxin) डाँठ–जरा वृद्धि र Apical Dominance को हर्मोन हो।",
            en: "IAA is the natural auxin governing apical dominance and rooting.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-comp-c-oop",
    code: "c12-comp-t7-sdlc-waterfall-agile-cyber-law-nepal",
    titleNe: "NEB कक्षा १२ Computer: SDLC मोडल (Waterfall vs Agile), Cloud/AI र नेपाल साइबर कानुन २०६३",
    titleEn: "NEB Class 12 CS: Software Development Life Cycle (SDLC Models), Cloud & Nepal ETA Cyber Law",
    prefix: "NEB 12 Computer 7: SDLC, Agile & Cyber Law",
    lessonNe: [
      p(
        "कुनै सफ्टवेयर बनाउँदा हतारमा कोड लेख्नुको सट्टा चरणबद्ध **SDLC (Software Development Life Cycle)** अपनाइन्छ, र नेपालमा डिजिटल कारोबार–अपराध नियमन **विद्युतीय कारोबार ऐन २०६३ (ETA 2063)** ले गर्छ!",
      ),
      table(
        ["SDLC चरण / विषय", "मुख्य कार्य / विशेषता", "NEB परीक्षा मुख्य तथ्य"],
        [
          [
            "**७ SDLC चरण क्रम**",
            "Problem Study $\\rightarrow$ Feasibility $\\rightarrow$ Analysis (**DFD/ER**) $\\rightarrow$ Design $\\rightarrow$ Coding $\\rightarrow$ **Testing** $\\rightarrow$ Maintenance",
            "Feasibility मा **TELOS**: Technical, Economic, Legal, Operational, Schedule",
          ],
          [
            "**Waterfall vs Agile**",
            "**Waterfall** = क्रमबद्ध तर पछि फर्कन गाह्रो; **Agile/Scrum** = साना **Sprints ($2$–$4$ हप्ता)** र निरन्तर ग्राहक फीडब्याक",
            "छिटो परिवर्तन हुने वेब/मोबाइल प्रोजेक्टमा **Agile** उत्तम!",
          ],
          [
            "**Black-box vs White-box**",
            "Black-box = कोड नहेरी केवल Input/Output जाँच; White-box = आन्तरिक कोड र लजिक लाइन–बाइ–लाइन जाँच",
            "**Alpha Test** (कम्पनीभित्र); **Beta Test** (वास्तविक प्रयोगकर्ता बीच!)",
          ],
          [
            "**नेपाल साइबर कानुन**",
            "**Electronic Transaction Act (ETA) 2063 B.S. (2006 A.D.)**",
            "Digital Signature मान्यता, ह्याकिङ/डाटा चोरी दण्ड, साइबर अपराध विरुद्ध कानुनी कारबाही",
          ],
        ],
        "SDLC मोडल, Testing र नेपाल साइबर कानुन सारांश — NEB Class 12",
      ),
    ],
    lessonEn: [
      p(
        "**Three Guaranteed Board Short-Note Questions:**\n1. **Why is System Maintenance often the most expensive SDLC phase?** Because real software runs for years: **Corrective** (fix unseen bugs), **Adaptive** (OS/tax law updates), **Perfective** (speed & new features).\n2. **Cloud Service Models (`IaaS -> PaaS -> SaaS`):** **IaaS** gives virtual servers/disks (AWS EC2); **PaaS** gives managed runtime + DB (Vercel/Render); **SaaS** gives ready end-user apps in browser (Google Workspace/Neponix!).\n3. **Unit vs Integration vs System Testing:** Individual function $\\rightarrow$ Combined modules $\\rightarrow$ Whole system against SRS requirements.",
      ),
    ],
    noteNe: [
      p(
        "**ऐतिहासिक मिति:** नेपालमा डिजिटल कारोबार र साइबर अपराध नियमन गर्ने मूल कानुन **विद्युतीय कारोबार ऐन (Electronic Transaction Act)** **वि.सं. २०६३** मा जारी भएको हो!",
      ),
    ],
    noteEn: [
      p(
        "**DFD vs Flowchart Distinction:** A **System Flowchart** traces step-by-step control logic and decisions, whereas a **Data Flow Diagram (DFD)** maps *where data enters, gets processed, and stays stored* without control-flow loops!",
      ),
    ],
    exampleNe: [
      p(
        "यदि कुनै बैंकको मोबाइल एप प्रोजेक्टमा ग्राहकका आवश्यकता हरेक महिना बदलिरहन्छन् भने **Waterfall** कि **Agile** मोडल रोज्नु बुद्धिमानी हुन्छ ?",
      ),
      step(1, "**Agile Model**, किनकि यसले सानो Sprint चक्रमा काम गरी परिवर्तनशील आवश्यकता सहजै स्वीकार गर्छ।"),
    ],
    exampleEn: [
      p("Contrast **Technical Feasibility** vs **Economic Feasibility** during an SDLC Feasibility Study."),
      step(
        1,
        "**Technical** checks whether required hardware/software skills can actually build it; **Economic (Cost–Benefit Analysis)** verifies projected ROI justifies the development budget.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "नेपालमा विद्युतीय अभिलेख, डिजिटल हस्ताक्षर र साइबर अपराध सम्बन्धी कानुनी व्यवस्था गर्ने प्रमुख ऐन **Electronic Transaction Act (ETA)** कहिले जारी भएको हो ?",
        ),
      ],
      en: [
        p(
          "In which Bikram Sambat year was Nepal's **Electronic Transaction Act (ETA)** covering cybercrime and digital signatures enacted?",
        ),
      ],
      options: [
        opt("a", "वि.सं. २०५०", "2050 B.S."),
        opt("b", "वि.सं. २०६३ (सन् २००६)", "2063 B.S. (2006 A.D.)"),
        opt("c", "वि.सं. २०७९", "2079 B.S."),
        opt("d", "वि.सं. २०४६", "2046 B.S."),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "२०५० सालमा नेपालमा सार्वजनिक इन्टरनेट र डिजिटल कारोबार कानुन बनेको थिएन।",
            en: "ETA did not exist in 2050 B.S.",
          },
          c: {
            ne: "ETA धेरै पहिले वि.सं. २०६३ मै लागू भइसकेको हो।",
            en: "ETA was enacted in 2063 B.S., well before 2079.",
          },
          d: {
            ne: "२०४६ मा जनआन्दोलन भएको थियो, साइबर कानुन होइन।",
            en: "2046 B.S. was the first People's Movement, not Nepal's cyber law.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 17 (Part C) — 4 Primary & Basic School (Grades 1–5) topics.
 */
export const PRIMARY_WAVE17_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "pri-math-core",
    code: "pri-math-t7-decimals-percentages-averages-word-problems",
    titleNe: "दशमलव (Decimals), प्रतिशत (%) र औसत (Average) — रमाइला दैनिक हिसाब (कक्षा ४–५)",
    titleEn: "Primary Maths (Grades 4–5): Decimals, Converting Fractions to Percent & Simple Averages",
    prefix: "Primary Math 7: Decimals, Percent & Average",
    lessonNe: [
      p(
        "खेलमा कति रनको **औसत (Average)** बन्यो, परीक्षामा कति **प्रतिशत ($\\%$)** अङ्क आयो वा पसलमा रु. **$12.50$** हिसाब गर्न **दशमलव, प्रतिशत र औसत** एकदम काम लाग्छ!",
      ),
      m(
        "\\text{Average} = \\frac{\\text{Sum of All Numbers}}{\\text{Total Count}}, \\qquad \\text{Percent} = \\frac{\\text{Part}}{\\text{Whole}} \\times 100\\%",
      ),
      table(
        ["अवधारणा", "सजिलो नियम", "दैनिक उदाहरण"],
        [
          [
            "**दशमलव जोड/घटाउ**",
            "सधैँ **दशमलव बिन्दु (`.`) एकै लाइन (सीधा तल)** मिलाएर राख्ने!",
            "`12.5 + 3.25 = 12.50 + 3.25 = 15.75`",
          ],
          [
            "**भिन्न → प्रतिशत (`%`)**",
            "**$100\\%$ ले गुणन** गर्ने ('Per cent' = प्रति १००!)",
            "$\\frac{3}{4} = \\frac{3}{4} \\times 100\\% = \\mathbf{75\\%}$; $\\frac{1}{2} = \\mathbf{50\\%}$",
          ],
          [
            "**प्रतिशत → दशमलव**",
            "$100$ ले भाग (दशमलव **२ स्थान देब्रे** सार्ने)",
            "$25\\% = 0.25$; $8\\% = 0.08$ (ध्यान दिनुस् `0.8` होइन!)",
          ],
          [
            "**औसत (Average)**",
            "सबै जोडेर जति ओटा छन् त्यतिले **भाग** गर्ने",
            "$10, 12, 14$ को औसत $= \\frac{36}{3} = \\mathbf{12}$",
          ],
        ],
        "कक्षा ४–५ दशमलव, प्रतिशत र औसत सूत्र सार",
      ),
    ],
    lessonEn: [
      p(
        "**Three Everyday Tricks Kids Love:**\n1. **Zero After Rightmost Decimal Doesn't Change Value:** `0.5 = 0.50 = 0.500`! Padding zeroes makes comparing `0.5` vs `0.38` effortless (`0.50 > 0.38`, NEVER think `38 > 5`!).\n2. **Half, Quarter & Tenth Shortcuts:** **`50%` = Half ($\\div 2$)**, **`25%` = Quarter ($\\div 4$)**, **`10%` = Divide by 10**! For example, $25\\%$ of Rs. $80$ is $80 \\div 4 = \\mathbf{\\text{Rs. } 20}$!\n3. **Finding Missing Score From Average:** If average of $3$ tests is $20$, their total sum is **$3 \\times 20 = 60$**.",
      ),
    ],
    noteNe: [
      p(
        "**दशमलव तुलना सावधानी:** `0.6` र `0.45` मा कुन ठूलो ? पछाडि शून्य थपेर समान बनाऔँ (`0.60` vs `0.45`) — तसर्थ **`0.6` नै ठूलो** हो!",
      ),
    ],
    noteEn: [
      p(
        "Percent always stands for **out of 100**: `$80\\%$` in a $50$-mark exam does NOT mean $80$ marks — it means $\\frac{80}{100} \\times 50 = \\mathbf{40\\text{ marks}}$!",
      ),
    ],
    exampleNe: [
      p("हरिले ३ खेलमा क्रमशः **$12, 18$ र $15$ रन** बनायो। उसको **औसत रन** कति हो ?"),
      step(
        1,
        "कुल रन $= 12 + 18 + 15 = 45$; खेल संख्या $= 3 \\implies \\text{औसत} = \\frac{45}{3} = \\mathbf{15\\text{ रन}}$।",
      ),
    ],
    exampleEn: [
      p("Convert $\\frac{3}{5}$ into both a **decimal** and a **percentage**."),
      step(1, "$3 \\div 5 = \\mathbf{0.6}$; $0.6 \\times 100\\% = \\mathbf{60\\%}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("अंकहरू **$8, 10, 12, 14$** र **$16$** को **औसत (Average)** कति हुन्छ ?")],
      en: [p("Calculate the **average** of the numbers **$8, 10, 12, 14, 16$**.")],
      answer: {
        type: "numeric",
        value: 12,
        tolerance: 0,
        explanation: {
          ne: [p("जम्मा योग $= 8+10+12+14+16 = 60$; संख्या $= 5 \\implies \\text{औसत} = \\frac{60}{5} = 12$।")],
          en: [p("Sum $= 60$, Count $= 5 \\implies \\text{Average} = 60 / 5 = 12$.")],
        },
      },
    },
  },
  {
    parentCode: "pri-science-core",
    code: "pri-sci-t7-matter-states-mixtures-filtration-evaporation",
    titleNe: "पदार्थका ३ अवस्था (ठोस, तरल, ग्यास) र मिश्रण छान्ने विधि (कक्षा ३–५ विज्ञान)",
    titleEn: "Primary Science: Three States of Matter, Soluble/Insoluble & Separation of Mixtures",
    prefix: "Primary Science 7: States of Matter & Mixtures",
    lessonNe: [
      p(
        "हाम्रो वरिपरिको हरेक वस्तु जसको तौल हुन्छ र ठाउँ ओगट्छ, त्यो **पदार्थ (Matter)** हो। एउटै **पानी** चिस्याउँदा **बरफ (ठोस)**, कोठामा **पानी (तरल)** र उमाल्दा **बाफ (ग्यास)** तीनवटै अवस्थामा देख्न सकिन्छ!",
      ),
      table(
        ["अवस्था / विधि", "मुख्य विशेषता", "भान्सा र जीवनका उदाहरण"],
        [
          ["**ठोस (Solid)**", "निश्चित आकार र निश्चित आयतन (अणु कसिलो गरी बसेका)", "ढुङ्गा, किताब, बरफ, कलम"],
          ["**तरल (Liquid)**", "आकार भाँडा अनुसार बदलिन्छ तर आयतन निश्चित", "पानी, दूध, तेल, जुस"],
          ["**ग्यास (Gas)**", "न आकार निश्चित न आयतन — पूरा कोठा भरी फैलिन्छ!", "हावा, अक्सिजन, पानीको बाफ"],
          [
            "**छान्ने विधि (Separation)**",
            "**छान्ने (Filtration)** = नघुल्ने ठोस (चियापत्ती); **वाष्पीकरण (Evaporation)** = घुलेको नुन अलग पार्ने!",
            "चामल–भुस बत्ताउने (**Winnowing**); फलाम अलग पार्न **चुम्बक**",
          ],
        ],
        "पदार्थका ३ अवस्था र मिश्रण छुट्याउने सरल तरिका",
      ),
    ],
    lessonEn: [
      p(
        "**Heating & Cooling Changes Between States:**\n- **Melting:** Solid $\\rightarrow$ Liquid (Ice melts into water).\n- **Evaporation / Boiling:** Liquid $\\rightarrow$ Gas (Wet clothes dry in the sun!).\n- **Condensation:** Gas $\\rightarrow$ Liquid (Morning dew drops on grass and cold water bottle outer droplets!).\n- **Freezing:** Liquid $\\rightarrow$ Solid.",
      ),
      callout(
        "note",
        "**How Do We Separate Salt Dissolved in Water?** A tea strainer (**Filtration**) CANNOT trap dissolved salt because salt molecules pass right through paper/cloth holes! Boil the salty water (**Evaporation**) so water vapor escapes and white **salt crystals** remain!",
      ),
    ],
    noteNe: [
      p(
        "**चिसो बोतल बाहिर पानी कहाँबाट आउँछ ?** फ्रिजबाट निकालेको चिसो बोतल बाहिरको थोपा बोतल *चुहेर* आएको होइन — कोठाको हावामा रहेको अदृश्य जलवाष्प चिसो सतहमा छोएर **Condensation (सङ्घनन)** भई तरल बनेको हो!",
      ),
    ],
    noteEn: [
      p(
        "**Solute + Solvent = Solution:** In sweet tea, sugar is the **solute**, hot water is the **solvent**, and sweet water is the **solution**; sand stays **insoluble**!",
      ),
    ],
    exampleNe: [
      p("हिलो (माटो) र पानी मिसिएको घोलबाट सफा पानी र माटो छुट्याउन भान्सा/प्रयोगशालामा कुन प्रक्रिया अपनाइन्छ ?"),
      step(
        1,
        "पहिले अलि बेर थिग्रन दिने (**Sedimentation & Decantation**) अनि फिल्टर पेपर वा सफा कपडाले छान्ने (**Filtration**)।",
      ),
    ],
    exampleEn: [
      p(
        "Someone accidentally spilled tiny iron nails into a bowl of rice. What is the fastest 3-second way to separate them?",
      ),
      step(
        1,
        "Move a **Magnet** (**Magnetic Separation**) over the rice — only the iron nails stick cleanly!",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("समुद्रको नुनिलो पानीबाट (वा पानीमा घुलेको नुनबाट) शुद्ध **नुन प्राप्त गर्न** कुन विधि प्रयोग गरिन्छ ?")],
      en: [p("Which method separates **dissolved salt** from a clear salt-water solution?")],
      options: [
        opt("a", "फिल्टर पेपरले छानेर (Filtration)", "Filtration through paper"),
        opt("b", "वाष्पीकरण (Evaporation — पानी तताएर उडाएर)", "Evaporation (boiling/heating away the water)"),
        opt("c", "नाङ्लोले बत्ताएर (Winnowing)", "Winnowing"),
        opt("d", "चुम्बक चलाएर (Magnet)", "Magnetic separation"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "घुलेको नुन पानीसँगै फिल्टर पेपरबाट तल छिर्छ, रोकिँदैन।",
            en: "Dissolved salt passes straight through filter paper.",
          },
          c: {
            ne: "नाङ्लोले हल्का र गह्रौँ सुख्खा ठोस (चामल–भुस) मात्र छुट्याउँछ।",
            en: "Winnowing separates dry mixtures of light husk and heavy grain.",
          },
          d: { ne: "नुन चुम्बकमा टाँसिँदैन।", en: "Table salt is non-magnetic." },
        }),
      },
    },
  },
  {
    parentCode: "pri-english-core",
    code: "pri-eng-t7-adverbs-degrees-comparison-letter-writing",
    titleNe: "Adverbs (-ly), तुलनात्मक रूप (Degrees: Tall/Taller/Tallest) र सानो पत्र लेखन (कक्षा ३–५)",
    titleEn: "Primary English: Adverbs, Degrees of Comparison (-er/-est) & Friendly Note Writing",
    prefix: "Primary English 7: Adverbs, Degrees & Letters",
    lessonNe: [
      p(
        "क्रियापदले काम गरेको तरिका (*कहिले? कहाँ? कसरी?*) बताउने शब्द **Adverb** हो (प्रायः विशेषणमा **`-ly`** थपेर बन्छ: *quick $\\rightarrow$ quickly*)। अनि दुई वा धेरै वस्तुको तुलना गर्न **Degrees of Comparison** प्रयोग हुन्छन्!",
      ),
      table(
        ["अवस्था (Degree)", "नियम र प्रयोग", "सजिलो उदाहरण"],
        [
          [
            "**Positive (साधारण)**",
            "कुनै तुलना नहुँदा वा `as ... as` मा",
            "*Hari is **tall**.* / *as fast as a deer*",
          ],
          [
            "**Comparative (२ बीच)**",
            "**`-er + than`** वा लामा शब्दमा **`more ... than`**",
            "*Mount Everest is **higher than** Annapurna.*",
          ],
          [
            "**Superlative (३ वा सबैमा)**",
            "**`the + -est`** वा **`the most ...`**",
            "*Everest is **the highest** peak in the world.*",
          ],
          [
            "**अनियमित रूप (Irregular)**",
            "`good → better → best`; `bad → worse → worst`",
            "*Reading every day is **better** than guessing.*",
          ],
        ],
        "Primary English तुलनाका ३ अवस्था (Degrees of Comparison)",
      ),
    ],
    lessonEn: [
      p(
        "**Three Super Easy Comparison & Adverb Rules:**\n1. Never write *'more taller'* or *'most best'* (**Double comparatives/superlatives are mistakes!**). Pick EITHER `-er/-est` for short words (*big → bigger → biggest*) OR `more/most` for long words (*beautiful → more beautiful → most beautiful*).\n2. **Always put `the` before a Superlative:** *She is **the fastest** runner in school.*\n3. **Adjective describes a Noun; Adverb describes a Verb:** *He is a **careful** driver* (Noun), vs *He drives **carefully*** (Verb!).",
      ),
    ],
    noteNe: [
      p(
        "**`Good` vs `Well` जाँच:** *'You sang **well**'* (क्रिया बताउने Adverb!), र *'That was a **good** song'* (नाम बताउने Adjective!) — दुवै सही प्रयोग हुन्!",
      ),
    ],
    noteEn: [
      p(
        "Notice how adjectives ending in consonant + `-y` swap `-y` for **`-ier / -iest`**: *happy → happier → happiest*; *heavy → heavier → heaviest*!",
      ),
    ],
    exampleNe: [
      p(
        "कोष्ठकको शब्दको सही रूप भरेर वाक्य पूरा गर्नुहोस्: *Pokhara is ______ (clean) than many crowded cities, and Rara is the ______ (clear) lake.*",
      ),
      step(1, "`than` भएकाले Comparative = **`cleaner`** र `the` भएकाले Superlative = **`clearest`**।"),
    ],
    exampleEn: [
      p("Pick `slow` or `slowly`: *The old tortoise walked ______ across the garden path.*"),
      step(1, "Describing how it *walked* (a verb) needs an adverb: **`slowly`**."),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("सही **Comparative वा Superlative** वाक्य छान्नुहोस्:")],
      en: [p("Pick the grammatically **correct** comparison sentence:")],
      options: [
        opt("a", "Sita is more smarter than her cousin.", "Sita is more smarter than her cousin."),
        opt("b", "Rara is the deepest than Phewa Lake.", "Rara is the deepest than Phewa Lake."),
        opt(
          "c",
          "Kathmandu is larger than Pokhara, and Tokyo is the largest of the three.",
          "Kathmandu is larger than Pokhara, and Tokyo is the largest of the three.",
        ),
        opt("d", "He ran quick to catch the bus.", "He ran quick to catch the bus."),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "`more smarter` दोहोरो तुलना गलत हो ('smarter' मात्र ठीक हुन्छ)।",
            en: "Never combine `more` and `-er` (`smarter` alone is right).",
          },
          b: {
            ne: "`than` सँग Superlative (`the deepest`) होइन, Comparative (`deeper than`) लाग्छ।",
            en: "Two-item comparison with `than` requires `deeper`, not `the deepest`.",
          },
          d: {
            ne: "`ran` क्रियापद हो, त्यसैले Adverb **`quickly`** चाहिन्छ।",
            en: "Modifying the verb `ran` calls for the adverb `quickly`.",
          },
        }),
      },
    },
  },
  {
    parentCode: "pri-nepali-social-core",
    code: "pri-nep-t7-nepal-great-personalities-heritage-sites",
    titleNe: "नेपालका राष्ट्रिय विभूति, विश्व सम्पदा (UNESCO) र गौरवका पहिचान (कक्षा ४–५ सामाजिक)",
    titleEn: "Primary Social Studies: National Heroes (Bibhuti) & UNESCO World Heritage Sites of Nepal",
    prefix: "Primary Social 7: National Heroes & Heritage",
    lessonNe: [
      p(
        "हाम्रो देश नेपाल प्राचीन संस्कृति, प्राकृतिक सुन्दरता र महान् विभूतिहरूको भूमि हो! नेपालका **४ वटा UNESCO विश्व सम्पदा (२ सांस्कृतिक र २ प्राकृतिक)** र प्रमुख **राष्ट्रिय विभूतिहरू** हरेक नेपाली बालबालिकाले गौरवका साथ जान्नै पर्छ!",
      ),
      table(
        ["गौरव / सम्पदा", "स्थान / मुख्य योगदान", "विशेष पहिचान"],
        [
          [
            "**लुम्बिनी** (विश्व सम्पदा)",
            "रुपन्देही जिल्ला (लुम्बिनी प्रदेश)",
            "**गौतम बुद्ध (शान्तिका अग्रदूत)** को पावन जन्मस्थल!",
          ],
          [
            "**काठमाडौं उपत्यका ७ सम्पदा**",
            "पशुपतिनाथ, स्वयम्भूनाथ, बौद्धनाथ, चाँगुनारायण र ३ दरबार स्क्वायर",
            "नेपाली काष्ठकला, प्यागोडा मन्दिर र स्तूपको अद्वितीय सङ्गम",
          ],
          [
            "**सगरमाथा र चितवन निकुञ्ज**",
            "सोलुखुम्बु र चितवन",
            "सगरमाथा = **विश्वको सर्वोच्च शिखर**; चितवन = **एकसिंगे गैंडा** घर",
          ],
          [
            "**सीता, भानुभक्त, अरनिको, पासाङ ल्हामु**",
            "जनकी/मिथिला, आदिकवि, विश्वप्रसिद्ध कलाकार, सगरमाथा आरोही",
            "राष्ट्रिय विभूति: ज्ञान, कला, साहित्य र साहसका प्रतीक",
          ],
        ],
        "नेपालका UNESCO विश्व सम्पदा र राष्ट्रिय विभूति परिचय",
      ),
    ],
    lessonEn: [
      p(
        "**Four UNESCO World Heritage Sites in Nepal (2 Cultural + 2 Natural):**\n1. **Lumbini (Cultural):** Sacred birthplace of Lord Buddha (**Siddhartha Gautam**).\n2. **Kathmandu Valley Monument Zone (Cultural):** Groups 7 marvels — **Pashupatinath, Swayambhunath, Boudhanath, Changunarayan**, and the 3 historic **Durbar Squares (Kathmandu, Patan, Bhaktapur)**.\n3. **Sagarmatha National Park (Natural):** Home to Mount Everest ($8,848.86\\text{ m}$) and endangered Snow Leopards/Red Pandas.\n4. **Chitwan National Park (Natural):** Nepal's first national park (2030 B.S.), protecting Greater **One-Horned Rhinoceros** and Bengal Tigers!",
      ),
    ],
    noteNe: [
      p(
        "**याद राख्ने तथ्य:** रामायणलाई संस्कृतबाट सरल नेपाली लोकभाषामा अनुवाद गर्ने **भानुभक्त आचार्य** लाई **आदिकवि**, महाकवि उपाधि **लक्ष्मीप्रसाद देवकोटा**, र सगरमाथा चढ्ने प्रथम नेपाली महिला **पासाङ ल्हामु शेर्पा** हुन्!",
      ),
    ],
    noteEn: [
      p(
        "**Araniko (अरणिको):** Young Nepali architect/sculptor from the $13^{\\text{th}}$ century who traveled to China and built the famous **White Stupa (Baita Temple)** in Beijing!",
      ),
    ],
    exampleNe: [
      p("नेपालका कुन–कुन **२ प्राकृतिक निकुञ्ज** विश्व सम्पदा सूची (UNESCO World Natural Heritage) मा पर्छन् ?"),
      step(1, "**सगरमाथा राष्ट्रिय निकुञ्ज** (हिमाली) र **चितवन राष्ट्रिय निकुञ्ज** (तराई)।"),
    ],
    exampleEn: [
      p(
        "Who was the **first Nepali woman** to climb Mount Everest ($8,848.86\\text{ m}$) in **2050 B.S. (1993)**?",
      ),
      step(1, "**Pasang Lhamu Sherpa** (honored as a National Hero / राष्ट्रिय विभूति of Nepal)."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "नेपालका विश्व प्रसिद्ध वास्तुकलाविद् **अरनिको (Araniko)** ले चीनमा निर्माण गरेको प्रसिद्ध ऐतिहासिक सम्पदा कुन हो र गौतम बुद्ध कहाँ जन्मेका थिए ?",
        ),
      ],
      en: [p("Which two facts correctly pair Nepal's **Araniko** and **Lord Buddha's birthplace**?")],
      options: [
        opt("a", "ताजमहल र जनकपुर", "Taj Mahal and Janakpur"),
        opt("b", "बेइजिङको सेतो चैत्य (White Stupa) र लुम्बिनी", "White Stupa in Beijing and Lumbini"),
        opt("c", "धरहरा र पोखरा", "Dharahara and Pokhara"),
        opt("d", "अङ्कोरवाट र मुगु", "Angkor Wat and Mugu"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "जनकपुर माता सीताको भूमि हो र ताजमहल भारतमा मुगल सम्राटले बनाएका हुन्।",
            en: "Janakpur is Goddess Sita's sacred city and the Taj Mahal is in India.",
          },
          c: {
            ne: "धरहरा काठमाडौंमा छ र पोखरा पर्यटन सहर हो।",
            en: "Dharahara is in Kathmandu and Pokhara is in Gandaki.",
          },
          d: {
            ne: "अङ्कोरवाट कम्बोडियामा छ र मुगुमा रारा ताल पर्छ।",
            en: "Angkor Wat is in Cambodia and Mugu holds Rara Lake.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 17 (Part D) — 4 Programming, Web Engineering & Workplace Data Visualization topics.
 */
export const PROG_WAVE17_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "prog-core-dev",
    code: "prog-core-t7-data-structures-hashmaps-trees-graphs-intro",
    titleNe: "डेटा संरचना (Data Structures): Hash Map (`dict`), Stack/Queue र Binary Tree आधार",
    titleEn: "Programming Core: Hash Maps (O(1) Lookup), Stacks, Queues, Trees & Graphs Intuition",
    prefix: "Programming Core 7: Hash Maps, Trees & Queues",
    lessonNe: [
      p(
        "दश लाख विद्यार्थीको लिस्टबाट एक विद्यार्थी खोज्दा साधारण `Array` ले $10,00,000$ पाइला चेक गर्नुपर्छ ($O(n)$), तर **Hash Map (`dict` / `Map`)** ले सिधै Key बाट औसत **$1$ पाइलामै ($O(1)$)** उत्तर निकाल्छ — यही कारण सफ्टवेयर इन्जिनियरिङमा सही **Data Structure** छनोट नै गतिको आधार हो!",
      ),
      table(
        ["डेटा संरचना", "कार्य सिद्धान्त / समय जटिलता", "नेपाली वास्तविक सफ्टवेयर उदाहरण"],
        [
          [
            "**Stack (LIFO)**",
            "Last-In, First-Out (`push/pop` — $O(1)$)",
            "ब्राउजर **Back बटन**, Editor **Undo (`Ctrl+Z`)**, Function Call Stack",
          ],
          [
            "**Queue (FIFO)**",
            "First-In, First-Out (`enqueue/dequeue` — $O(1)$)",
            "प्रिन्टर लाइन, eSewa/बैंक टिकटिङ क्यू, **BFS Graph Search**",
          ],
          [
            "**Hash Map / Set**",
            "Key $\\xrightarrow{\\text{hash()}}$ Bucket (**$O(1)$ औसत खोज**)",
            "डेटाबेस इन्डेक्स, शब्द गन्ती (Frequency Map), Duplicate हटाउने",
          ],
          [
            "**Binary Search Tree (BST)**",
            "बायाँ बच्चा $<$ बाबु $<$ दायाँ बच्चा (**$O(\\log n)$ संतुलित खोज**)",
            "फोल्डर ट्री, JSON DOM Tree, Autocomplete (Trie)",
          ],
        ],
        "हरेक डेभलपरको ४ अनिवार्य Data Structures तालिका",
      ),
    ],
    lessonEn: [
      p(
        "**Picking the Right Data Structure Under Interview Pressure:**\n- Need **'Next person waiting gets served first'** or level-by-level tree scan (**BFS**)? Use a **Queue**!\n- Need **'Most recent open bracket `(`, `[`, `{` closes first'** or **DFS**? Use a **Stack**!\n- Need **instant lookup `'Have we seen this ID/Two-Sum partner already?'`**? Use a **Hash Set / Map (`O(1)`)** instead of nested $O(n^2)$ loops!",
      ),
      callout(
        "tip",
        "**Binary Search Tree (BST) Traversal Secret:** Running an **In-Order Traversal** (`Left -> Root -> Right`) on any valid BST ALWAYS outputs all numbers in **sorted ascending order**!",
      ),
    ],
    noteNe: [
      p(
        "**Stack vs Queue सम्झने सजिलो तरीका:** भान्सामा थुप्रिएका प्लेट **Stack (माथिको पहिला निस्कने — LIFO)** र सिनेमा हलको लाइन **Queue (अगाडि बसेको पहिला पस्ने — FIFO)** हो!",
      ),
    ],
    noteEn: [
      p(
        "Notice worst-case Hash Map caveat: poor hash functions causing heavy collisions degrade lookup toward $O(n)$, though modern languages randomize hash seeds against Hash-DoS attacks.",
      ),
    ],
    exampleNe: [
      p(
        "यदि ब्राउजरमा पछाडि फर्कने (**History Back**) र कोड एडिटरमा **`Undo (Ctrl+Z)`** सुविधा बनाउनु छ भने कुन डेटा संरचना ठीक हुन्छ ?",
      ),
      step(1, "**Stack (LIFO)** — किनकि सबैभन्दा पछिल्लो कार्य/पेज नै पहिला बाहिर निकाल्नुपर्छ (Pop)।"),
    ],
    exampleEn: [
      p(
        "How does **Hash Map (`O(1)`)** optimize finding two numbers adding to a target (`Two Sum`) inside $100,000$ numbers?",
      ),
      step(
        1,
        "Store seen numbers inside a `Map`; for each `x`, check instantly if `target - x` is already in the map (**$O(n)$ total** vs $O(n^2)$ nested loop!).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "लग–इन गरिएको प्रयोगकर्ता नाम वा ID भण्डारण गरी औसत **$O(1)$ समयमा (अर्थात् लिस्टको साइज १० लाख भए पनि लगभग उही झट्कामा)** छ कि छैन भनी जाँच्न कुन डेटा संरचना सर्वोत्तम हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Which data structure supports **average $O(1)$ constant-time** key membership lookup regardless of dataset size?",
        ),
      ],
      options: [
        opt("a", "Unsorted Singly Linked List", "Unsorted Singly Linked List"),
        opt("b", "Hash Table / Hash Set (or Hash Map)", "Hash Table / Hash Set (or Hash Map)"),
        opt("c", "Bubble Sort Loop", "Bubble Sort Loop"),
        opt("d", "FIFO Print Queue", "FIFO Print Queue"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Linked List मा खोज्न हरेक नोड क्रमशः हेर्नुपर्ने हुँदा **$O(n)$** लाग्छ।",
            en: "Scanning a linked list sequentially takes $O(n)$ linear time.",
          },
          c: {
            ne: "Bubble Sort क्रम मिलाउने अल्गोरिदम हो ($O(n^2)$), खोजी संरचना होइन।",
            en: "Bubble sort is an $O(n^2)$ sorting algorithm.",
          },
          d: {
            ne: "Queue FIFO क्रमको लागि हो, मनपरी कुञ्जी खोज्न $O(n)$ समय लिन्छ।",
            en: "Queues serve FIFO ends and require $O(n)$ linear scan for arbitrary key search.",
          },
        }),
      },
    },
  },
  {
    parentCode: "prog-core-dev",
    code: "prog-core-t8-open-source-github-pull-requests-code-review",
    titleNe: "GitHub सहकार्य र Open Source: Feature Branch, Pull Request (PR) र Code Review संस्कृति",
    titleEn: "Team Git & Open Source Workflow: Feature Branches, Pull Requests (PRs) & Clean Code Review",
    prefix: "Programming Core 8: GitHub PRs & Open Source",
    lessonNe: [
      p(
        "कुनै आधुनिक सफ्टवेयर कम्पनी वा Open-Source प्रोजेक्टमा एक्लै `main` ब्रान्चमा सीधै पुस (Direct Push) गरिँदैन! टिममा बग नआओस् भनी **Feature Branch → Pull Request (PR) → Automated CI/Tests → Peer Code Review → Merge** कार्यप्रवाह अपनाइन्छ।",
      ),
      list([
        "**१. स्वच्छ Feature Branch बनाउने:** `git checkout -b feat/nepali-search` — एउटा PR एउटै स्पष्ट काममा सीमित राख्नुहोस् (५० फाइल एकै पटक नचलाउनुहोस्!)।",
        "**२. सफा Commit सन्देश:** `fix: handle zero-division in score percentage` जस्तो स्पष्ट सन्देश लेख्नुहोस् (`update` वा `asdf` होइन!)।",
        "**३. Code Review र Merge Conflict समाधान:** सिनियर समीक्षकले सुझाव दिँदा *व्यक्तिगत आलोचना होइन, कोड सुधार* मान्नुहोस्; `git pull origin main` गरी Conflict म्यानुअल रूपमा मिलाएर मात्र मर्ज गर्नुहोस्।",
      ]),
    ],
    lessonEn: [
      p(
        "**How Nepali Students Land Remote Internships via Open Source:**\n1. Fork a real project, read `CONTRIBUTING.md`, and run tests locally first.\n2. Pick a small genuine fix (documentation typo, failing edge-case test, accessible ARIA label).\n3. Open a crisp **Pull Request** explaining **What changed**, **Why**, and **Verification screenshot / test log**!",
      ),
      callout(
        "warning",
        "**Golden Safety Rule:** NEVER force-push (`git push --force`) onto shared **`main`**, and NEVER commit `.env` API tokens or database passwords into a PR (even if deleted in a later commit, Git history still remembers them!).",
      ),
    ],
    noteNe: [
      p(
        "**Merge Conflict चिन्ह:** जब `<<<<<<< HEAD ... ======= ... >>>>>>> main` देखा पर्छ, ती चिन्ह नडराई दुवै कोड हेरेर सही संस्करण राखी ती `<<< === >>>` धर्काहरू **हटाएर** मात्र कमिट गर्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "**`git fetch` vs `git pull`:** `git fetch` safely downloads remote updates without touching your working files; `git pull` downloads AND immediately merges into your current branch.",
      ),
    ],
    exampleNe: [
      p("यदि तिमी `main` ब्रान्चमा नछोई नयाँ `dark-mode` फिचर कोड लेख्न चाहन्छौ भने पहिलो Git कमाण्ड के चलाउने ?"),
      step(
        1,
        "**`git switch -c feat/dark-mode`** (वा `git checkout -b feat/dark-mode`) चलाएर अलग ब्रान्चमा काम सुरु गर्ने।",
      ),
    ],
    exampleEn: [
      p(
        "What happens when two developers edit the exact same lines in `Header.tsx` and both try merging into `main`?",
      ),
      step(
        1,
        "Git pauses the second merge with a **Merge Conflict** (`<<<<<<<` ... `>>>>>>>`) so a human resolves the combined intent explicitly before committing.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "टिमवर्कमा `main` ब्रान्च सुरक्षित राख्दै आफ्नो नयाँ फिचर कोड समीक्षा (**Review**) र स्वचालित **Tests पास भएपछि मात्र मर्ज** गर्न GitHub/GitLab मा कुन प्रक्रिया प्रयोग गरिन्छ ?",
        ),
      ],
      en: [
        p(
          "Which standard collaborative workflow lets teammates review your diff and run automated CI tests **before merging** feature work into `main`?",
        ),
      ],
      options: [
        opt("a", "आफ्नो ल्यापटप बाट ZIP इमेल पठाउने", "Emailing a ZIP folder of code"),
        opt(
          "b",
          "Feature Branch बाट Pull Request (PR / Merge Request) खोल्ने",
          "Opening a Pull Request (PR) from a Feature Branch",
        ),
        opt(
          "c",
          "सीधै `git push --force origin main` चलाउने",
          "Running `git push --force origin main` directly",
        ),
        opt("d", "टेस्ट फाइलहरू डिलिट गरिदिने", "Deleting failing test files"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "ZIP पठाउँदा लाइन–बाइ–लाइन diff, इतिहास र स्वचालित CI जाँच सम्भव हुँदैन।",
            en: "ZIP files lack line-by-line diffs, commit history, and automated CI checks.",
          },
          c: {
            ne: "Force-push ले टिममेटको काम मेट्न र उत्पादन कोड तोड्न सक्छ!",
            en: "Force-pushing directly to `main` risks overwriting teammates' commits.",
          },
          d: {
            ne: "टेस्ट डिलिट गर्नाले बग समाधान हुँदैन, बरु उत्पादनमा क्र्यास पठाउँछ।",
            en: "Deleting tests hides bugs instead of verifying fixes.",
          },
        }),
      },
    },
  },
  {
    parentCode: "prog-web-core",
    code: "prog-web-t8-typescript-interfaces-generics-nextjs-basics",
    titleNe: "TypeScript र आधुनिक Full-Stack वेब: Types, Interfaces, Union Types र SSR/SPA ढाँचा",
    titleEn: "Modern Web Engineering: TypeScript Interfaces, Unions, Generics & SSR vs SPA Architecture",
    prefix: "Web Dev 8: TypeScript & Full-Stack Basics",
    lessonNe: [
      p(
        "ठूला React, Node.js र Fastify प्रोजेक्टमा **JavaScript को रनटाइम बग (`Cannot read properties of undefined`)** ब्राउजरमा पुग्नु अगावै रोक्न **TypeScript** प्रयोग गरिन्छ — साथमा **SSR (Server-Side Rendering)** ले गुगल SEO र छिटो लोड सुनिश्चित गर्छ!",
      ),
      table(
        ["TypeScript / Web अवधारणा", "सिन्ट्याक्स उदाहरण", "किन शक्तिशाली छ ?"],
        [
          [
            "**`interface` & `type`**",
            '`interface User { id: string; role: "student" \\| "admin"; }`',
            "गलत फिल्ड वा टाइपो लेख्नेबित्तिकै **Editor ले नै रातो रेखा देखाउँछ**!",
          ],
          [
            "**Discriminated Union**",
            '`{ status: "ok"; data: T } \\| { status: "err"; msg: string }`',
            "`switch(res.status)` भित्र हरेक अवस्था Type-safe हुन्छ (`any` बाट बच्नुहोस्!)",
          ],
          [
            "**Generics `<T>`**",
            "`function firstItem<T>(arr: T[]): T \\| undefined`",
            "Type सुरक्षित राख्दै एउटै फङ्सन जुनसुकै प्रकारमा पुन: प्रयोग",
          ],
          [
            "**SSR vs CSR (SPA)**",
            "SSR = सर्भरबाटै पूर्ण HTML आउँछ (`<title>`, Schema.org); CSR = ब्राउजरमा JS ले DOM बनाउँछ",
            "Google Search SEO को लागि **SSR/Pre-rendering** अनमोल छ!",
          ],
        ],
        "TypeScript र आधुनिक Full-Stack वेब सार",
      ),
    ],
    lessonEn: [
      p(
        "**Replacing Dangerous `any` with Safe `unknown`:**\nWhenever JSON arrives from an external API or user input, avoid writing `: any` (which disables TypeScript entirely!). Parse external JSON with **Zod** (`Schema.parse(raw)`), guaranteeing BOTH compile-time types AND runtime data safety!",
      ),
      callout(
        "tip",
        "**Why Neponix Combines SSR HTML + Client PWA:** Crawlers and social previews (Viber/WhatsApp/Googlebot) immediately read rich semantic `<article>` HTML and Schema.org JSON-LD from `/learn/:id`, while learners then get instant offline-capable React navigation!",
      ),
    ],
    noteNe: [
      p(
        '**`unknown` vs `any`:** `any` ले टाइप जाँच **बन्द** गरिदिन्छ; तर **`unknown`** ले पहिला `if (typeof val === "string")` जाँच नगरी त्यो मान प्रयोग गर्नै दिँदैन — अत्यन्त सुरक्षित!',
      ),
    ],
    noteEn: [
      p(
        "**`?` Optional vs `??` Nullish Coalescing:** `const port = env.PORT ?? 3000;` falls back ONLY for `null` or `undefined` (preserving valid `0` or `false`, unlike `||`!).",
      ),
    ],
    exampleNe: [
      p("यदि `const score = 0;` छ भने **`score || 50`** र **`score ?? 50`** को नतिजामा के फरक आउँछ ?"),
      step(
        1,
        "`0 || 50` ले `0` लाई असत्य मानी गल्तीले **`50`** दिन्छ, जबकि **`0 ?? 50`** ले `0` (गैर-null/undefined) सुरक्षित राख्दै ठ्याक्कै **`0`** दिन्छ!",
      ),
    ],
    exampleEn: [
      p(
        "Define a TypeScript interface `LessonItem` having required `id: string`, `marks: number`, and optional `hint?: string`.",
      ),
      step(1, "`interface LessonItem { id: string; marks: number; hint?: string; }`"),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "TypeScript मा बाह्य API बाट आएको अज्ञात डेटा ह्यान्डल गर्दा टाइप–सेफ्टी **पूर्णतः निष्क्रिय पार्ने `any`** को सट्टा कुन सुरक्षित टाइप प्रयोग गर्नुपर्छ (जसलाई जाँच नगरी प्रयोग गर्न मिल्दैन) ?",
        ),
      ],
      en: [
        p(
          "In TypeScript, which safer top type forces explicit runtime type narrowing before access—unlike `any`, which disables type checking?",
        ),
      ],
      options: [
        opt("a", "never", "never"),
        opt("b", "unknown", "unknown"),
        opt("c", "void *", "void *"),
        opt("d", "undefined[]", "undefined[]"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "`never` कुनै मान नै नहुने अवस्था (उदा. सधैँ throw गर्ने फङ्सन) को लागि हो।",
            en: "`never` represents impossible values that never occur.",
          },
          c: {
            ne: "`void *` C भाषाको पोइन्टर हो, मान्य TypeScript टाइप होइन।",
            en: "`void *` is C pointer syntax, not valid TypeScript.",
          },
          d: {
            ne: "`undefined[]` ले `undefined` मात्र भएको Array जनाउँछ।",
            en: "`undefined[]` only accepts arrays of `undefined`.",
          },
        }),
      },
    },
  },
  {
    parentCode: "prog-office-core",
    code: "prog-off-t8-data-visualization-dashboards-canva-presentations",
    titleNe: "डेटा भिजुअलाइजेसन (Charts), Excel Dashboard र प्रभावशाली Presentation बनाउने सीप",
    titleEn: "Office Analytics & Design: Choosing Right Charts (Bar/Line/Pie), Dashboards & Crisp Slides",
    prefix: "Office Skills 8: Charts, Dashboards & Slides",
    lessonNe: [
      p(
        "लामो टेबल भरी अङ्क देखाउँदा हाकिम वा ग्राहक अलमलिन्छन् — तर ठीक **Chart (ग्राफ)**, सफा **KPI Dashboard** र न्यूनतम पाठ भएको **Presentation Slide** ले १० सेकेन्डमै निर्णय स्पष्ट पारिदिन्छ!",
      ),
      table(
        ["डेटाको उद्देश्य", "सही Chart छनोट", "बच्नुपर्ने सामान्य गल्ती"],
        [
          [
            "**समुह/जिल्ला तुलना (Compare)**",
            "**Bar / Column Chart**",
            "१० वटा श्रेणी राखेर 3D Pie Chart बनाउनु (पढ्नै नसकिने!)",
          ],
          [
            "**समय अनुसार परिवर्तन (Trend)**",
            "**Line Chart** (२०७८→२०८२)",
            "समय क्रमिक डेटा लाई Pie Chart मा हाल्नु",
          ],
          [
            "**कुल १००% भित्रको हिस्सा (Share)**",
            "**Pie / Stacked Bar** ($\\le 4\\text{–}5$ टुक्रा मात्र!)",
            "३–५ भन्दा बढी टुक्रा भए Bar Chart नै स्पष्ट हुन्छ",
          ],
          [
            "**दुई चर बीच सम्बन्ध**",
            "**Scatter Plot** (उचाइ vs तौल)",
            "अनुपातहीन वा काटिएको Y-Axis ले दर्शकलाई झुक्याउनु",
          ],
        ],
        "व्यावसायिक डेटा भिजुअलाइजेसन Chart छनोट नियम",
      ),
    ],
    lessonEn: [
      p(
        "**5 Golden Rules for Clean Presentations (PowerPoint / Google Slides / Canva):**\n1. **Follow the 6x6 Rule (or less):** Keep max $5$–$6$ short bullet phrases per slide — **you are the presenter, the slide is your visual anchor**, NOT a Word document to read aloud!\n2. **High Contrast Always:** Dark bold text (`#111827`) on soft light backgrounds (`24pt+` body font so the back row reads clearly!).\n3. **Data Honesty:** Start comparison **Bar Chart Y-axes at `0`**, or small differences look artificially giant!",
      ),
    ],
    noteNe: [
      p(
        "**Pie Chart नियम:** यदि श्रेणी संख्या **५ भन्दा बढी** छ भने कहिल्यै **Pie Chart** नबनाउनुहोस् — सानोबाट ठूलो क्रममा **Horizontal Bar Chart** बनाउँदा १० गुणा सफा देखिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Use a **Line Chart** for continuous time trends (*monthly school attendance*), and a **Column/Bar Chart** for discrete categories (*votes across 7 provinces*)!",
      ),
    ],
    exampleNe: [
      p(
        "यदि तिमीलाई वि.सं. २०७७ देखि २०८२ सम्म ६ वर्षको नेपाल जलविद्युत् उत्पादन वृद्धि देखाउनु छ भने **Pie Chart** वा **Line Chart** मध्ये कुन ठीक हुन्छ ?",
      ),
      step(1, "**Line Chart** — किनकि समयक्रम (Time-series trend) को वृद्धि–गिरावट लाइन चार्टले तुरुन्तै देखाउँछ।"),
    ],
    exampleEn: [
      p("Why should comparison Bar Charts generally start their vertical numerical axis at **zero (`0`)**?"),
      step(
        1,
        "Truncating the Y-axis visually exaggerates small differences into fake giant gaps, misleading readers.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "लगातार **१२ महिनाको मासिक बिक्री प्रवृत्ति (Monthly Sales Trend)** स्पष्ट देखाउन कुन चार्ट प्रकार सबैभन्दा उपयुक्त मानिन्छ ?",
        ),
      ],
      en: [
        p(
          "Which chart type best visualizes a continuous **12-month time-series trend** (e.g., monthly revenue from Jan to Dec)?",
        ),
      ],
      options: [
        opt("a", "3D Exploded Pie Chart", "3D Exploded Pie Chart"),
        opt("b", "Line Chart (रेखाचित्र)", "Line Chart"),
        opt("c", "Donut Chart with 12 slices", "Donut Chart with 12 slices"),
        opt("d", "Venn Diagram", "Venn Diagram"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "१२ टुक्रा भएको 3D Pie Chart ले समय क्रम र कोण तुलना दोनों बिगार्छ।",
            en: "A 12-slice 3D pie chart hides sequential trends and distorts slice angles.",
          },
          c: {
            ne: "१२ टुक्रा Donut ले महिना–महिना बीचको वृद्धि/गिरावट स्पष्ट देखाउँदैन।",
            en: "12-slice donuts do not clearly show rising/falling trajectories.",
          },
          d: {
            ne: "Venn Diagram समुह बीचको साझा भाग देखाउन मात्र हो।",
            en: "Venn diagrams show set overlaps, not time-series trends.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 17 (Part E) — 2 Career & Lifelong Productivity Mastery topics (STAR Interviews & Deep Work).
 */
export const BACHELOR_CAREER_WAVE17_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "bac-career-core",
    code: "bac-car-t9-technical-behavioral-interview-star-method",
    titleNe: "अन्तर्वार्ता सफलता (Job & Scholarship Interview): STAR विधि र सामान्य प्रश्नको सटीक उत्तर",
    titleEn: "Career Skills: Mastering Job & Scholarship Interviews Using the STAR Behavioral Method",
    prefix: "Career Skills 9: Interviews & STAR Method",
    lessonNe: [
      p(
        "कम्पनी वा छात्रवृत्ति अन्तर्वार्तामा *'Tell me about a time you solved a difficult problem'* वा *'Tell me about yourself'* सोधिँदा गफ नलम्बाई प्रभावशाली उत्तर दिन विश्वभरि **STAR (Situation, Task, Action, Result)** ढाँचा प्रयोग गरिन्छ!",
      ),
      table(
        ["STAR अक्षर", "के बताउने ? (९० सेकेन्ड भित्र)", "उदाहरण वाक्य संरचना"],
        [
          [
            "**S — Situation**",
            "छोटो पृष्ठभूमि (कहिले/कहाँको प्रोजेक्ट वा टिम)",
            "*'हाम्रो कलेज इभेन्ट दर्ता वेबसाइटमा अन्तिम दिन ट्राफिक बढेर स्लो भयो।'*",
          ],
          [
            "**T — Task**",
            "तपाईँको ठोस जिम्मेवारी के थियो ?",
            "*'मैले २ घण्टाभित्र डेटाबेस स्लो हुने कारण खोजेर समाधान गर्नुपर्ने थियो।'*",
          ],
          [
            "**A — Action**",
            "***म (I)*** ले के ठोस कदम चालेँ ? (**'We' मात्र होइन, 'I'!**)",
            "*'मैले Query Profiling गरी २ स्तम्भमा SQL Index र Caching थपेँ।'*",
          ],
          [
            "**R — Result**",
            "**मापन गर्न मिल्ने नतिजा (Numbers!)**",
            "*'पेज लोड समय ३.२ सेकेन्डबाट ०.२ सेकेन्डमा झर्यो र ५००+ दर्ता सहज भयो।'*",
          ],
        ],
        "Behavioral Interview मा ९०–सेकेन्ड STAR ढाँचा",
      ),
    ],
    lessonEn: [
      p(
        "**Answering the 3 Most Common Nepali & Remote Interview Questions:**\n1. ***'Tell me about yourself' (Present -> Past -> Future):*** Start with what you currently build/study (*15s*), highlight $2$ quantified achievements (*25s*), and connect cleanly to *why this role fits your next step* (*15s*)!\n2. ***'What is your biggest weakness?'*** Never use fake humblebrags (*'I work too hard!'*). Share a genuine non-fatal skill gap PLUS the active system you already put in place to fix it!\n3. ***'Do you have any questions for us?'*** NEVER say *'No, nothing'*! Ask thoughtful role questions (*'What does success in the first 90 days look like for this team?'*).",
      ),
    ],
    noteNe: [
      p(
        "**`We` vs `I` गल्ती:** टिमको प्रोजेक्ट सुनाउँदा समेत **Action** भागमा *'हामीले गर्यौँ'* मात्र नभनी **'मैले यो भाग आफैँले डिजाइन/कोड गरेँ'** भनी स्पष्ट खुलाउनुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "**End your interview gracefully:** Research the employer's recent products beforehand and prepare $2$ concrete STAR stories covering (i) resolving a technical/deadline failure and (ii) handling team disagreement respectfully.",
      ),
    ],
    exampleNe: [
      p(
        "यदि अन्तर्वार्ताकारले *'कुनै टिम विवाद कसरी सुल्झाउनुभयो?'* सोध्यो भने **Result** भाग किन अङ्क या ठोस प्रमाण सहित टुङ्ग्याउनुपर्छ ?",
      ),
      step(
        1,
        "ठोस नतिजा (जस्तै *'दुवै विकल्प प्रोटोटाइप जाँचपछि छानिएको डिजाइनले समय २०% बचत गर्यो र प्रोजेक्ट समयमै बुझाइयो'*) ले तपाईँ समस्या–समाधानकर्ता भएको प्रमाण दिन्छ।",
      ),
    ],
    exampleEn: [
      p("Why does saying *'My biggest weakness is that I am a perfectionist'* backfire in interviews?"),
      step(
        1,
        "Experienced interviewers spot disguised humblebrags immediately — share a real improvable habit (e.g., over-explaining details) paired with concrete corrective practice (timed checklists).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("Job / Scholarship Behavioral Interview मा अपनाइने **STAR** सूत्रको पूरा रूप र सही क्रम के हो ?")],
      en: [p("What do the four letters in the behavioral interview **STAR** framework stand for?")],
      options: [
        opt("a", "Start, Talk, Answer, Repeat", "Start, Talk, Answer, Repeat"),
        opt("b", "Situation, Task, Action, Result", "Situation, Task, Action, Result"),
        opt("c", "Study, Test, Apply, Relax", "Study, Test, Apply, Relax"),
        opt("d", "Salary, Title, Agreement, Role", "Salary, Title, Agreement, Role"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "यो वास्तविक अन्तर्वार्ता ढाँचा होइन।", en: "Not the standard behavioral framework." },
          c: {
            ne: "अध्ययन आदत जस्तो देखिए पनि STAR को अर्थ Situation, Task, Action, Result हो।",
            en: "STAR refers to Situation, Task, Action, Result.",
          },
          d: {
            ne: "तलब/पद सम्झौता (Offer negotiation) पछिको चरण हो, Behavioral उत्तर ढाँचा होइन।",
            en: "Salary and role terms belong to offer discussion, not STAR answers.",
          },
        }),
      },
    },
  },
  {
    parentCode: "bac-career-core",
    code: "bac-car-t10-time-management-deep-work-burnout-prevention",
    titleNe: "समय व्यवस्थापन, Deep Work (एकाग्र अध्ययन) र परीक्षा/कामको तनाव (Burnout) रोकथाम",
    titleEn: "Lifelong Productivity: Eisenhower Matrix, Deep Work Focus Blocks & Burnout Prevention",
    prefix: "Career Skills 10: Deep Work & Focus",
    lessonNe: [
      p(
        "दिनभरि मोबाइल हेर्दै १४ घण्टा किताब अगाडि बस्नुभन्दा **बिना डिस्टर्बेन्स ३–४ घण्टा 'Deep Work'** गर्नु १० गुणा बढी प्रभावकारी हुन्छ! सही प्राथमिकता छुट्याउन **Eisenhower Matrix** र फोकसका लागि **Time Blocking** प्रयोग गरिन्छ।",
      ),
      table(
        ["Eisenhower चतुर्थांश", "विशेषता", "सही स्मार्ट कदम"],
        [
          [
            "**१. Urgent + Important**",
            "भोलिको बोर्ड परीक्षा, सर्भर डाउन, मेडिकल आकस्मिकता",
            "**तुरुन्त आफैँ गर्नुहोस् (Do First)** — तर पछि कम पार्न अगाडि योजना बनाउनुहोस्!",
          ],
          [
            "**२. Not Urgent + Important (सुनौलो क्षेत्र!)**",
            "दैनिक ३–घण्टा अवधारणा अध्ययन, सीप विकास, व्यायाम, निद्रा",
            "**क्यालेन्डरमा समय ब्लक (Schedule)** गर्नुहोस् — यही क्षेत्रले जीवन बदल्छ!",
          ],
          [
            "**३. Urgent + Not Important**",
            "अनावश्यक फोन घण्टी, तत्काल नचाहिने बैठक, अरूको सानो अनुरोध",
            "**Delegate गर्नुहोस् वा पछि सार्नुहोस्**",
          ],
          [
            "**४. Not Urgent + Not Important**",
            "घण्टौँ लक्ष्यहीन Reels/Shorts स्क्रोलिङ, बेकारको बहस",
            "**हटाउनुहोस् (Eliminate / App Limit)**",
          ],
        ],
        "उच्च–उत्पादकता समय व्यवस्थापन: Eisenhower Matrix र Deep Work",
      ),
    ],
    lessonEn: [
      p(
        "**Three Science-Backed Rules Against Attention Residue & Burnout:**\n1. **Eliminate Context Switching:** Checking WhatsApp/Reels for $1$ minute mid-problem leaves **Attention Residue** slowing deep comprehension for $15+$ minutes — silence phone in another room during $50$-minute Deep Work blocks!\n2. **Protect $7$–$8$ Hours Sleep Before Big Exams:** Overnight memory consolidation (**Hippocampus $\\to$ Cortex**) requires deep sleep stages; pulling an all-nighter shrinks recall speed and numerical accuracy the next morning!\n3. **Eat the Frog First:** Tackle your hardest subject/task in your first morning focus block while willpower is highest.",
      ),
    ],
    noteNe: [
      p(
        "**निद्रा र परीक्षा स्मरण:** राति जाग्राम बसेर रट्नुभन्दा $50$–मिनेट एकाग्र ब्लक + $10$–मिनेट हिँडडुल (ब्रेक) र राति **७–८ घण्टा निद्रा** लिँदा पढेको कुरा मस्तिष्कमा पक्का बस्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Active Rest vs Fake Rest:** Scrolling fast social feeds exhausts dopamine without resting your eyes/mind; take a $10$-minute outdoor walk, stretch, or drink water between focus blocks!",
      ),
    ],
    exampleNe: [
      p(
        "यदि तिमी २ महिनापछिको लोकसेवा वा NEB बोर्ड परीक्षाको तयारी गर्दै छौ भने कुन काम **Eisenhower Matrix को Quadrant 2 (महत्त्वपूर्ण तर हतार नभएको)** मा पर्छ ?",
      ),
      step(
        1,
        "दैनिक निश्चित समय ब्लकमा कमजोर पाठहरूको **Active Recall + Past Paper अभ्यास** गर्नु Quadrant 2 हो (यही निरन्तर अभ्यासले अन्तिम रातको तनाव रोक्छ!)।",
      ),
    ],
    exampleEn: [
      p(
        "Why does turning off phone notifications for two morning $50$-minute blocks outperform $5$ hours of distracted studying?",
      ),
      step(
        1,
        "It prevents **Attention Residue** and keeps working memory completely dedicated to deep problem synthesis.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "दीर्घकालीन शैक्षिक र व्यावसायिक सफलता निर्माण गर्ने **Eisenhower Matrix को Quadrant 2** मा कस्ता कार्यहरू पर्छन् ?",
        ),
      ],
      en: [
        p(
          "Which types of tasks belong to **Quadrant 2** of the Eisenhower Matrix—the key zone for long-term growth?",
        ),
      ],
      options: [
        opt("a", "अत्यन्त हतार भएका तर महत्वहीन फोन कलहरू", "Urgent but unimportant interruptions"),
        opt(
          "b",
          "महत्त्वपूर्ण तर तत्काल हतार नदेखिने (दीर्घकालीन सीप, नियमित अध्ययन, स्वास्थ्य)",
          "Important but Not Urgent (skill building, steady study, health)",
        ),
        opt("c", "न त हतार न त महत्त्व भएका मनोरञ्जन स्क्रोलिङ", "Neither urgent nor important scrolling"),
        opt("d", "अन्तिम मिनेटको आकस्मिक हतार मात्र", "Last-minute crisis firefighting only"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "हतार तर महत्वहीन काम Quadrant 3 मा पर्छ।",
            en: "Urgent but unimportant items belong in Quadrant 3.",
          },
          c: {
            ne: "न हतार न महत्त्व काम Quadrant 4 (Eliminate) मा पर्छ।",
            en: "Time-wasting distractions belong in Quadrant 4.",
          },
          d: {
            ne: "अन्तिम मिनेटको आकस्मिक संकट Quadrant 1 (Urgent & Important) मा पर्छ।",
            en: "Emergencies fall in Quadrant 1.",
          },
        }),
      },
    },
  },
];

export async function seedNeb11Wave17Topics(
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
    NEB11_WAVE17_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedNeb12Wave17Topics(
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
    NEB12_WAVE17_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedPrimaryWave17Topics(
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
    PRIMARY_WAVE17_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedProgWave17Topics(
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
    PROG_WAVE17_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedBachelorWave17Topics(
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
    BACHELOR_CAREER_WAVE17_TOPICS,
    stats,
    existingTitles,
  );
}

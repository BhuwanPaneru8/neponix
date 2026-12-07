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
 * SEE Grade 10 Compulsory Nepali Complete Coverage — 13 remaining CDC chapters
 * combining literary analysis (मूलभाव, चरित्रचित्रण, समीक्षा) & Nepali Vyakaran mastery.
 */
export const SEE_NEPALI_COMPLETE_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "nep-02-ghargajdo",
    code: "nep-02-t1-ghargajdo-katha-shabdabarga",
    titleNe: "घरझगडा कथा: सामाजिक मूलभाव र शब्दवर्ग (नाम, सर्वनाम, विशेषण, क्रिया, अव्यय) पहिचान",
    titleEn: "Gharjhagada Story & Nepali Word Classes (Shabdabarga Identification)",
    prefix: "SEE Nepali 2: Gharjhagada & Shabdabarga",
    lessonNe: [
      p(
        "बद्रीनाथ भट्टराईद्वारा रचित **'घरझगडा'** ऐतिहासिक र सामाजिक यथार्थपरक कथा हो, जसले नेपाली समाजमा आपसी वैमनस्य, स्वार्थ, भाइफुटे र आन्तरिक कलहले परिवार तथा राष्ट्रलाई कसरी कमजोर बनाउँछ भन्ने सन्देश दिन्छ। पाठगत व्याकरणमा **शब्दवर्ग (पदवर्ग)** पहिचान मुख्य अभ्यास हो।",
      ),
      table(
        ["शब्दवर्ग (विकारी / अविकारी)", "पहिचान गर्ने मूल प्रश्न / लक्षण", "सटीक उदाहरण"],
        [
          ["नाम (Noun)", "को / के भनी प्रश्न गर्दा आउने प्राणी, वस्तु, स्थान वा भाव", "काठमाडौँ, हिमाल, मित्रता, शिक्षा"],
          ["सर्वनाम (Pronoun)", "नामको सट्टामा दोहोरिन नदिन आउने शब्द", "म, ऊ, हामी, को, जो, यो, त्यो"],
          [
            "विशेषण (Adjective)",
            "नाम वा सर्वनामको गुण, संख्या, परिमाण वा अवस्था बताउने",
            "इमानदार, पाँच, रातो, नेपाली, त्यो घर",
          ],
          ["क्रिया (Verb)", "वाक्य टुङ्ग्याउने र कार्य वा अवस्था जनाउने", "पढ्छ, गयो, हुनेछ, लेख्दै छ"],
          [
            "अव्यय (नामयोगी, क्रियायोगी, संयोजक, विस्मयादिबोधक, निपात)",
            "लिङ्ग, वचन, पुरुषले नबदलिने रूप",
            "आज, बाहिर, माथि, र, तर, हरे!, पो, नै",
          ],
        ],
        "SEE परीक्षामा ३–४ अंकमा अनिवार्य सोधिने शब्दवर्ग तालिका",
      ),
    ],
    lessonEn: [
      p(
        "The historical story **Gharjhagada (Family Quarrel)** illustrates how internal division and distrust destroy collective strength—whereas unity, mutual forgiveness, and dialogue restore harmony. Alongside literary comprehension, master **Nepali Shabdabarga (Parts of Speech)**:",
      ),
      list([
        "**विकारी vs अविकारी:** नाम, सर्वनाम, विशेषण र क्रियापद लिङ्ग–वचन अनुसार फेरिन्छन् (**विकारी**); क्रियायोगी, नामयोगी, संयोजक, विस्मयादिबोधक र निपात कहिल्यै फेरिँदैनन् (**अविकारी**)।",
        "**विशेषण vs सर्वनाम भेद:** *'यो किताब राम्रो छ'* मा नाम (`किताब`) को अगाडि आएकाले **`यो`** **सार्वनामिक विशेषण** हो; *'यो राम्रो छ'* मा नाम नआएकाले **`यो`** **सर्वनाम** हो!",
      ]),
    ],
    noteNe: [
      p(
        "**सूक्ष्म नियम:** *उसको, मेरो, हाम्रो* जस्ता शब्द नामको अगाडि आए **विशेषण (सार्वनामिक)** मानिन्छन् भने *बाट, सँग, माथि, पछाडि* नामसँग टाँसिएर आए **नामयोगी** तर स्वतन्त्र क्रियाअघि आए **क्रियायोगी** हुन्छन्!",
      ),
    ],
    noteEn: [
      p(
        "Watch demonstrative words (`यो / त्यो`): right **before a noun** (`त्यो कलम`) it acts as an **Adjective (विशेषण)**; standing **alone** (`त्यो ल्याऊ`) it is a **Pronoun (सर्वनाम)**.",
      ),
    ],
    exampleNe: [
      p("वाक्यमा रेखांकित पद पहिचान गर्नुहोस्: *आज साँझ इमानदार भाइ र बहिनी घरभित्र पसे।*"),
      step(
        1,
        "**आज** (समयवाचक क्रियायोगी), **इमानदार** (गुणबोधक विशेषण), **र** (संयोजक), **भित्र** (`घर` नामसँग टाँसिएकाले नामयोगी), **पसे** (क्रिया)।",
      ),
    ],
    exampleEn: [
      p("What is the central moral lesson of the story *Gharjhagada* in Nepalese context?"),
      step(
        1,
        "Internal sibling/political feud invites external exploitation; unity and peaceful reconciliation build family and national resilience.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("'*हामीले कठिन परिश्रम र इमानदारीका साथ काम गर्‍यौँ*' वाक्यमा **'कठिन'** कुन शब्दवर्ग अन्तर्गत पर्दछ ?")],
      en: [p("In the sentence '*हामीले कठिन परिश्रम गर्‍यौँ*', identify the word class of **'कठिन'** (hard).")],
      options: [
        opt("a", "नाम (Noun)", "Noun"),
        opt("b", "क्रियायोगी (Adverb)", "Adverb"),
        opt("c", "विशेषण (Adjective)", "Adjective"),
        opt("d", "संयोजक (Conjunction)", "Conjunction"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "'कठिन' नाम नभई 'परिश्रम' नामको विशेषता हो।", en: "'कठिन' modifies the noun 'परिश्रम'." },
          b: {
            ne: "क्रियायोगीले क्रियाको स्थान/समय बताउँछ, नामको गुण होइन।",
            en: "Adverbs modify verbs, not the noun 'परिश्रम'.",
          },
          d: { ne: "'र' संयोजक हो, 'कठिन' होइन।", en: "'र' is the conjunction." },
        }),
        explanation: {
          ne: [p("'कठिन' ले 'परिश्रम' नामको गुण र अवस्था बताउने हुँदा यो **विशेषण** हो।")],
          en: [p("'कठिन' qualifies the noun 'परिश्रम', making it an **Adjective (विशेषण)**.")],
        },
      },
    },
  },
  {
    parentCode: "nep-03-chikitsa-bigyan",
    code: "nep-03-t1-chikitsa-bigyan-nibandha-upasarga-pratyaya",
    titleNe: "चिकित्सा विज्ञान र आयुर्वेद: प्रबन्ध र उपसर्ग/प्रत्यय शब्दनिर्माण",
    titleEn: "Medical Science & Ayurveda Essay: Prefix & Suffix Word Formation",
    prefix: "SEE Nepali 3: Medical Science & Affixes",
    lessonNe: [
      p(
        "**'चिकित्सा विज्ञान र आयुर्वेद'** ज्ञानमूलक प्रबन्धले प्राचीन आयुर्वेदिक जडीबुटी चिकित्सा (सुश्रुत, चरक, धन्वन्तरि र नेपालको हिमाली यार्सागुम्बा/चिराइतो) र आधुनिक शल्यचिकित्सा (Allopathy/Surgery) बीचको पूरक सम्बन्ध प्रस्तुत गर्छ। व्याकरण खण्डमा **उपसर्ग (Prefix)** र **प्रत्यय (Suffix)** बाट शब्दनिर्माण सिकाइन्छ।",
      ),
      table(
        ["शब्दनिर्माण विधि", "जोडिने स्थान", "परीक्षा उपयोगी उदाहरणहरू"],
        [
          [
            "**उपसर्ग (Prefix)**",
            "मूल शब्दको **अगाडि** लाग्ने शब्दांश",
            "वि + ज्ञान = **विज्ञान**, अ + स्वस्थ = **अस्वस्थ**, उप + चार = **उपचार**, सु + पथ = **सुपथ**",
          ],
          [
            "**कृत् प्रत्यय**",
            "**धातु (क्रियाको मूल)** को पछाडि लाग्ने",
            "पढ् + आइ = **पढाइ**, लेख् + अक = **लेखक**, खा + ने = **खाने**, हाँस् + ओ = **हाँसो**",
          ],
          [
            "**तद्धित प्रत्यय**",
            "**नाम, सर्वनाम, विशेषण** पछाडि लाग्ने",
            "चिकित्सा + इक = **चिकित्सक**, समाज + इक = **सामाजिक**, हिमाल + ई = **हिमाली**",
          ],
        ],
        "उपसर्ग र प्रत्ययद्वारा व्युत्पन्न शब्दनिर्माण",
      ),
    ],
    lessonEn: [
      p(
        "The informational essay highlights how Nepal's Himalayan biodiversity supplies vital medicinal herbs (**Yarsagumba, Panchaunle, Timur, Chiraito**) and how holistic preventive Ayurveda complements modern diagnostic surgery and vaccines.",
      ),
      list([
        "**`इक` प्रत्ययको सुनौलो नियम:** नामको पछाडि **`इक`** जोडिँदा पहिलो स्वर दीर्घ/वृद्धि हुन्छ — `विज्ञान + इक = **वैज्ञानिक**`, `इतिहास + इक = **ऐतिहासिक**`, `प्रकृति + इक = **प्राकृतिक**`!",
      ]),
    ],
    noteNe: [
      p(
        "**अत्यन्तै महत्त्वपूर्ण:** `विज्ञान + इक = वैज्ञानिक` र `नीति + इक = नैतिक` मा पहिलो वर्ण (`वि → वै`, `नी → नै`) परिवर्तन हुने नियम र शुद्ध हिज्जे SEE मा सधैँ सोधिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Morphology rule: Adding Nepali suffix **`-इक` (-ika)** strengthens the first vowel (`अ → आ`, `इ/ई → ऐ`, `उ/ऊ → औ`): *समाज → **सामाजिक***, *उद्योग → **औद्योगिक***.",
      ),
    ],
    exampleNe: [
      p("उपसर्ग र प्रत्यय छुट्याउनुहोस्: (१) **सुपरिचित**, (२) **मानवता**, (३) **पढाइ**।"),
      step(1, "**सुपरिचित** = सु (उपसर्ग) + परि (उपसर्ग) + चित (मूल)।"),
      step(2, "**मानवता** = मानव (नाम) + ता (तद्धित प्रत्यय); **पढाइ** = पढ् (धातु) + आइ (कृत् प्रत्यय)।"),
    ],
    exampleEn: [
      p("Why should modern healthcare integrate both Ayurveda and allopathic science in Nepal?"),
      step(
        1,
        "Because Ayurveda excels in lifestyle prevention and herbal wellness while modern medicine saves lives in emergencies and infectious surgery.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("**'औद्योगिक'** शब्द कुन मूल शब्द र प्रत्ययको योगबाट बनेको हो ?")],
      en: [p("Identify the correct root + suffix formation of the word **'औद्योगिक'** (Industrial).")],
      options: [
        opt("a", "औद्योग + इक", "औद्योग + इक"),
        opt("b", "उद्योग + इक", "उद्योग + इक"),
        opt("c", "उ + द्योगिक", "उ + द्योगिक"),
        opt("d", "औद्योगिक + अ", "औद्योगिक + अ"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'औद्योग' सार्थक मूल शब्द होइन, मूल शब्द 'उद्योग' हो।",
            en: "'औद्योग' is not a standalone root noun.",
          },
          c: { ne: "यो उपसर्ग विभाजन होइन।", en: "Not a valid prefix split." },
          d: { ne: "व्युत्पन्न शब्दलाई पुनः विभाजन गर्न मिल्दैन।", en: "Does not identify the derivational suffix." },
        }),
        explanation: {
          ne: [p("`उद्योग` मा `इक` प्रत्यय लाग्दा आदि स्वर `उ` को `औ` भई **औद्योगिक** बन्दछ।")],
          en: [p("Root noun **उद्योग** + suffix **इक** lengthens initial `उ` into `औ`, giving **औद्योगिक**.")],
        },
      },
    },
  },
  {
    parentCode: "nep-04-yesto-kahilai-nahos",
    code: "nep-04-t1-yesto-kahilai-nahos-manobad-samas",
    titleNe: "यस्तो कहिल्यै नहोस्: मनोवादको मर्म र समास/विग्रह नियम",
    titleEn: "Yesto Kahilai Nahos (Monologue) & Nepali Compound Words (Samas)",
    prefix: "SEE Nepali 4: Manobad & Samas",
    lessonNe: [
      p(
        "**'यस्तो कहिल्यै नहोस्'** एक कारुणिक **मनोवाद (Monologue)** हो, जसमा युद्ध, हिंसा, प्राकृतिक प्रकोप वा पारिवारिक विघटनको पीडा भोगेको पात्रको आन्तरिक वेदना र शान्तिपूर्ण, मानवीय संसारको कामना व्यक्त गरिएको छ। व्याकरणमा दुई वा बढी शब्द मिली नयाँ समस्त शब्द बन्ने प्रक्रिया **समास (Samas)** पढिन्छ।",
      ),
      table(
        ["समासको प्रकार", "पहिचान र विग्रह (फुकाउने) विधि", "उदाहरण"],
        [
          [
            "**द्वन्द्व समास**",
            "दुवै पद प्रधान; विग्रहमा **`र`** वा `वा` आउने",
            "आमाबाबु (**आमा र बाबु**), दिनरात (**दिन र रात**), सुखदुःख",
          ],
          [
            "**द्विगु समास**",
            "पहिलो पद **संख्यावाचक** र समूह बुझाउने",
            "चौबाटो (**चार बाटाको समूह**), त्रिभुवन (**तीन भुवनको समूह**), पञ्चतत्त्व",
          ],
          [
            "**तत्पुरुष समास**",
            "दोस्रो पद प्रधान; विग्रहमा **विभक्ति (को, ले, बाट, मा, का लागि)** लोप हुने",
            "देशभक्ति (**देशप्रतिको भक्ति**), राजकुमार (**राजाको कुमार**), अनाथालय",
          ],
          [
            "**कर्मधारय समास**",
            "विशेषण–विशेष्य वा उपमान–उपमेय सम्बन्ध (`जस्तो / रूपी`)",
            "नीलकमल (**नीलो कमल**), चन्द्रमुख (**चन्द्र जस्तो मुख**), महापुरुष",
          ],
          [
            "**बहुव्रीहि समास**",
            "दुवै पद छोडी **तेस्रो विशेष अर्थ** बुझाउने (`जसको... छ त्यो`)",
            "पीताम्बर (**पहेँलो वस्त्र लगाउने — कृष्ण/विष्णु**), दशानन (**रावण**), वीणापाणि",
          ],
          [
            "**अव्ययीभाव समास**",
            "पहिलो पद **अव्यय / उपसर्ग** भई क्रियायोगी बन्ने",
            "यथाशक्ति (**शक्ति अनुसार**), आजीवन (**जीवनभरि**), प्रतिदिन",
          ],
        ],
        "नेपाली व्याकरणका छ मुख्य समास र विग्रह सूत्र",
      ),
    ],
    lessonEn: [
      p(
        "**Samas (Compound Formation)** combines two or more meaningful words by dropping case markers (`विभक्ति`) into one compact word (**समस्त शब्द**). Notice the classic exam contrast between **Karmadharaya / Dvigu** vs **Bahuvrihi**: if the phrase simply names an object (*तीन नेत्रको समूह*), it is **Dvigu**; if **`जसको ... छ (त्यो शिवजी)`** points to a **third entity**, it becomes **Bahuvrihi**!",
      ),
    ],
    noteNe: [
      p(
        "**परीक्षा युक्ति:** विग्रह गर्दा वाक्यको अन्त्यमा **`र`** आए **द्वन्द्व**, **`समूह/समाहार`** आए **द्विगु**, र **`जसको/जसमा... छ त्यो`** भनी तेस्रो व्यक्ति/वस्तु बुझाए **बहुव्रीहि समास** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Samas quick key: **आमाबाबु** (both equal → *Dvandva*), **दोबाटो** (starts with number → *Dvigu*), **जन्मभूमि** (case particle *को* dropped → *Tatpurush*).",
      ),
    ],
    exampleNe: [
      p("विग्रह गरी समासको नाम लेख्नुहोस्: (क) **दोबाटो**, (ख) **गौरीशङ्कर**, (ग) **लम्बोदर**।"),
      step(
        1,
        "**दोबाटो** = दुई बाटोको समूह (**द्विगु समास**); **गौरीशङ्कर** = गौरी र शङ्कर (**द्वन्द्व समास**); **लम्बोदर** = लामो उदर छ जसको — गणेश (**बहुव्रीहि समास**)।",
      ),
    ],
    exampleEn: [
      p("What distinguishes a *Manobad* (Monologue) from a *Samvad* (Dialogue)?"),
      step(
        1,
        "A **Manobad** expresses inner feelings and self-reflection of a single character alone, whereas a **Samvad** exchanges spoken lines between two or more speakers.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("'चार मासको समूह — **चौमासा**' र 'सधैँभरि — **आजीवन**' क्रमशः कुन–कुन समासका उदाहरण हुन् ?")],
      en: [
        p(
          "Identify the Samas classes of **चौमासा** (group of 4 months) and **आजीवन** (throughout life) respectively.",
        ),
      ],
      options: [
        opt("a", "द्वन्द्व र तत्पुरुष", "Dvandva and Tatpurush"),
        opt("b", "द्विगु र अव्ययीभाव", "Dvigu and Avyayibhava"),
        opt("c", "कर्मधारय र बहुव्रीहि", "Karmadharaya and Bahuvrihi"),
        opt("d", "तत्पुरुष र द्विगु", "Tatpurush and Dvigu"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'चौमासा' मा संख्या (चार) छ र 'आजीवन' मा अव्यय ('आ') उपसर्ग छ।",
            en: "Wrong — 'चौ' is numeric and 'आ' is an indeclinable prefix.",
          },
          c: { ne: "यहाँ तेस्रो अर्थ वा विशेषण–विशेष्य छैन।", en: "Not Karmadharaya or Bahuvrihi." },
          d: { ne: "क्रम उल्टो र गलत छ।", en: "Incorrect order and mismatch for 'आजीवन'." },
        }),
        explanation: {
          ne: [
            p(
              "पहिलो पद संख्यावाचक (`चौ = चार`) भएकाले **चौमासा द्विगु समास**, र अव्यय उपसर्ग (`आ`) भएकाले **आजीवन अव्ययीभाव समास** हो।",
            ),
          ],
          en: [
            p(
              "Numeric first element (`चौ` = four) marks **Dvigu**; indeclinable prefix (`आ`) marks **Avyayibhava**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "nep-05-laxmi-prasad",
    code: "nep-05-t1-laxmi-prasad-devkota-jiwani-sandhi",
    titleNe: "महाकवि लक्ष्मीप्रसाद देवकोटा: जीवनी र सन्धि/वर्णविन्यास नियम",
    titleEn: "Mahakavi Laxmi Prasad Devkota Biography & Sandhi / Nepali Orthography",
    prefix: "SEE Nepali 5: Devkota & Sandhi",
    lessonNe: [
      p(
        "विसं १९६६ कार्तिक २७ (लक्ष्मीपूजाको रात) काठमाडौँको डिल्लीबजारमा जन्मेका **महाकवि लक्ष्मीप्रसाद देवकोटा** नेपाली साहित्यका आधुनिक स्वच्छन्दतावादी युगका शिखर व्यक्तित्व हुन्। उनका अमर कृति **'मुनामदन'** (झ्याउरे छन्द), **'शाकुन्तल'**, **'सुलोचना'** र निबन्ध संग्रह **'लक्ष्मी निबन्ध संग्रह'** नेपाली वाङ्मयका धरोहर हुन्।",
      ),
      table(
        ["सन्धि प्रकार", "सन्धि नियम (जोडिने सूत्र)", "प्रमुख उदाहरण (विच्छेद र सन्धि)"],
        [
          [
            "दीर्घ स्वर सन्धि",
            "अ/आ + अ/आ = आ; इ/ई + इ/ई = ई",
            "हिम + आलय = **हिमालय**, कपि + ईश = **कपीश**, विद्या + अर्थी = **विद्यार्थी**",
          ],
          [
            "गुण सन्धि",
            "अ/आ + इ/ई = **ए**; अ/आ + उ/ऊ = **ओ**",
            "महा + इन्द्र = **महेन्द्र**, सूर्य + उदय = **सूर्योदय**, देव + ऋषि = **देवर्षि**",
          ],
          [
            "वृद्धि सन्धि",
            "अ/आ + ए/ऐ = **ऐ**; अ/आ + ओ/औ = **औ**",
            "एक + एक = **एकैक**, सदा + एव = **सदैव**, जल + ओघ = **जलौघ**",
          ],
          [
            "यण सन्धि",
            "इ/ई + भिन्न स्वर = **य्**; उ/ऊ + भिन्न स्वर = **व्**",
            "इति + आदि = **इत्यादि**, अति + आवश्यक = **अत्यावश्यक**, सु + आगत = **स्वागत**",
          ],
        ],
        "संस्कृत तत्सम शब्दमा प्रयुक्त मुख्य सन्धि नियमहरू",
      ),
    ],
    lessonEn: [
      p(
        "**Laxmi Prasad Devkota (1909–1959 CE)** championed human dignity over wealth (*'मानिस ठूलो दिलले हुन्छ जातले हुँदैन'*), natural simplicity, and fearless artistic originality (*Shakuntal* epic written in three months). Alongside biography themes, practice **Sandhi (vowel & consonant euphonic fusion)** rules for SEE spelling accuracy.",
      ),
      list([
        "**प्रमुख वर्णविन्यास नियम:** (१) पदयोग/वियोग: नामयोगी नामसँग जोडेर लेख्ने (*घरमाथि, ऊसँग*); (२) `श / ष / स` प्रयोग तत्सम संस्कृत शब्दमा मात्र गर्ने, तद्भव र झर्रो नेपालीमा दन्त्य **`स`** प्रयोग गर्ने (*सहर, कोसिस*)।",
      ]),
    ],
    noteNe: [
      p(
        "**याद राख्ने प्रश्न:** देवकोटालाई अमर बनाउने खण्डकाव्य **'मुनामदन'** हो (महाकाव्य होइन!) भने प्रथम नेपाली महाकाव्य **'शाकुन्तल'** (देवकोटा रचित) हो।",
      ),
    ],
    noteEn: [
      p(
        "Literary distinction: *Muna Madan* is Devkota's most beloved **Khandakavya (folk-metre lyric narrative)** in Jhyaure chhanda, whereas *Shakuntal* and *Sulochana* are full **Mahakavyas (epics)**.",
      ),
    ],
    exampleNe: [
      p("सन्धि र सन्धिविच्छेद गर्नुहोस्: (क) `सु + आगत`, (ख) `अत्याचार`, (ग) `महोत्सव`।"),
      step(
        1,
        "(क) `सु + आगत` = **स्वागत** (यण सन्धि: उ + आ = वा); (ख) **अत्याचार** = `अति + आचार`; (ग) **महोत्सव** = `महा + उत्सव` (गुण सन्धि)।",
      ),
    ],
    exampleEn: [
      p("Which iconic line from Devkota's poetry captures Nepal's humanist ideal?"),
      step(1, "*'क्षेत्रीको छोरो यो पाउ छुन्छ, घिनले छुँदैन — मानिस ठूलो दिलले हुन्छ, जातले हुँदैन।'* (Muna Madan)."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("सही सन्धिविच्छेद छान्नुहोस्: **'स्वागत'** र **'सदैव'** को शुद्ध विच्छेद कुन हो ?")],
      en: [p("Select the accurate Sandhi split for **'स्वागत'** and **'सदैव'**:")],
      options: [
        opt("a", "स्व + आगत / सद + एव", "स्व + आगत / सद + एव"),
        opt("b", "सु + आगत / सदा + एव", "सु + आगत / सदा + एव"),
        opt("c", "स्वा + गत / सदा + ऐव", "स्वा + गत / सदा + ऐव"),
        opt("d", "सु + गत / सद् + एव", "सु + गत / सद् + एव"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'स्व + आगत' ले दीर्घ सन्धि 'स्वागत' बनाउँछ तर वास्तविक उपसर्ग 'सु' (राम्रो) हो; 'सद' सार्थक होइन।",
            en: "Wrong roots ('स्व' means self, not good 'सु'; 'सद' is incomplete).",
          },
          c: { ne: "'स्वा' र 'ऐव' अशुद्ध विच्छेद हुन्।", en: "Invalid morpheme split." },
          d: { ne: "'सु + गत' ले 'स्वागत' बन्दैन।", en: "'सु + गत' omits 'आ'." },
        }),
        explanation: {
          ne: [
            p(
              "यण सन्धि अनुसार `सु + आगत` (`उ + आ = वा`) = **स्वागत**, र वृद्धि सन्धि अनुसार `सदा + एव` (`आ + ए = ऐ`) = **सदैव** बन्दछ।",
            ),
          ],
          en: [
            p("**सु + आगत** yields **स्वागत** (Yan Sandhi) and **सदा + एव** yields **सदैव** (Vriddhi Sandhi)."),
          ],
        },
      },
    },
  },
  {
    parentCode: "nep-06-adhikar-thulo-ki-kartavya",
    code: "nep-06-t1-adhikar-kartavya-wadbibad-kal-paksha",
    titleNe: "अधिकार ठूलो कि कर्तव्य: वादविवाद लेखन र काल–पक्ष (Tense & Aspect)",
    titleEn: "Rights vs Duties Debate Writing & Nepali Tense / Aspect (Kal-Paksha)",
    prefix: "SEE Nepali 6: Rights/Duties Debate & Kal",
    lessonNe: [
      p(
        "**'अधिकार ठूलो कि कर्तव्य?'** संवादात्मक **वादविवाद (Debate)** पाठले नागरिक सचेतना सिकाउँछ: अधिकार र कर्तव्य एकै रथका दुई पाङ्ग्रा वा सिक्काका दुई पाटा हुन् — कर्तव्य पालन नगरी दिगो अधिकार सुरक्षित हुँदैन। व्याकरण खण्डमा **काल (भूत, वर्तमान, भविष्यत्)** र तिनका **पक्षहरू (सामान्य, अपूर्ण, पूर्ण, अज्ञात, अभ्यस्त)** अभ्यास गरिन्छ।",
      ),
      table(
        ["पक्ष (Aspect)", "पहिचान प्रत्यय (उदाहरणः `लेख्` धातु)", "भूतकाल उदाहरण"],
        [
          [
            "**सामान्य (Simple)**",
            "विना सहायक क्रिया मूल काल प्रत्यय",
            "उसले पत्र **लेख्यो**। (वर्तमान: **लेख्छ** / भविष्य: **लेख्नेछ**)",
          ],
          ["**अपूर्ण (Progressive)**", "`-दै + छ / थि- / हुने-`", "ऊ पत्र **लेख्दै थियो**। (वर्तमान: **लेख्दै छ**)"],
          ["**पूर्ण (Perfect)**", "`-एको / -एका + छ / थि-`", "उसले पत्र **लेखेको थियो**। (वर्तमान: **लेखेको छ**)"],
          [
            "**अज्ञात भूत (Unknown Past)**",
            "`-एछ / -इछ / -एछन्` (पछि मात्र थाहा पाइएको)",
            "राति असिना **परेछ**! (बिहान देख्दा थाहा भएको)",
          ],
          [
            "**अभ्यस्त भूत (Habitual Past)**",
            "`-थ्यो / -न्थे / -थ्यौ` (पहिलेको बानी)",
            "हजुरबुबा सधैँ कथा **सुनाउनुहुन्थ्यो**।",
          ],
        ],
        "नेपाली व्याकरणमा काल र पक्ष पहिचान सूत्र",
      ),
    ],
    lessonEn: [
      p(
        "In Nepal's SEE Nepali exam, **Wadbibad (Debate Writing)** and **Kal-Paksha Parivartan** carry major marks:\n- **Debate Structure:** Start with formal chair/jury salutation (*आदरणीय सभाध्यक्ष, निर्णायक मण्डल र प्रतिपक्षी मित्रहरू...*), state clear stance (*मेरो विचारमा...*), support with 3 logical arguments + counter the opponent respectfully.\n- **Verb Aspect Precision:** `लेख्दै छ` = **अपूर्ण वर्तमान**, `लेखेको छ` = **पूर्ण वर्तमान**, `लेखेछ` = **अज्ञात भूत**, `लेख्थ्यो` = **अभ्यस्त भूत**!",
      ),
    ],
    noteNe: [
      p(
        "**उच्च गल्ती हुने पक्ष:** विद्यार्थीहरू `पानी परेछ` देख्नेबित्तिकै `छ` देखेर वर्तमान भन्ठान्छन् — सावधान! **`-एछ / -इछ` सधैँ 'अज्ञात भूतकाल' हो, वर्तमान होइन!**",
      ),
    ],
    noteEn: [
      p(
        "Classic Nepali grammar catch: Forms ending in **`-एछ` / `-इछ`** (e.g., *परेछ, गएछ*) look like present `छ` but strictly belong to **अज्ञात भूतकाल (Unknown/Mirative Past)**!",
      ),
    ],
    exampleNe: [
      p("परिवर्तन गर्नुहोस्: *किसानले बिहानै खेत खन्यो।* → (१) अपूर्ण वर्तमान र (२) अभ्यस्त भूतमा बदल्नुहोस्।"),
      step(1, "**अपूर्ण वर्तमान:** किसान बिहानै खेत **खन्दै छ**। (अकर्मक/सकर्मक नियमअनुसार कर्ता `ले` हट्छ!)।"),
      step(2, "**अभ्यस्त भूत:** किसान बिहानै खेत **खन्थ्यो**।"),
    ],
    exampleEn: [
      p("Why are citizen Rights and Duties inseparable in a democracy?"),
      step(
        1,
        "One person's legal **right** (e.g., clean air or free expression) only works when others perform their civic **duty** not to pollute or silence dissent.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("'*राति घरबाहिर धेरै हिउँ परेछ*' वाक्यको क्रिया कुन काल र पक्षमा छ ?")],
      en: [p("Identify the Tense and Aspect of **'परेछ'** in *'राति धेरै हिउँ परेछ'*:")],
      options: [
        opt("a", "सामान्य वर्तमान", "Simple Present"),
        opt("b", "पूर्ण वर्तमान", "Present Perfect"),
        opt("c", "अज्ञात भूत", "Unknown Past (अज्ञात भूत)"),
        opt("d", "अभ्यस्त भूत", "Habitual Past"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "सामान्य वर्तमानमा 'पर्छ' हुन्छ, 'परेछ' होइन।", en: "Simple present would be 'पर्छ'." },
          b: { ne: "पूर्ण वर्तमानमा 'परेको छ' हुन्छ।", en: "Present perfect requires '-एको छ' ('परेको छ')." },
          d: { ne: "अभ्यस्त भूतमा 'पर्थ्यो' हुन्छ।", en: "Habitual past is 'पर्थ्यो'." },
        }),
        explanation: {
          ne: [p("बितेको घटना पछि मात्र थाहा पाउँदा **`-एछ`** प्रत्यय लागेर **अज्ञात भूतकाल** बन्दछ।")],
          en: [p("Suffix **`-एछ`** signals a past event discovered later (**अज्ञात भूतकाल / Unknown Past**).")],
        },
      },
    },
  },
  {
    parentCode: "nep-07-satru",
    code: "nep-07-t1-satru-katha-vachya-parivartan",
    titleNe: "शत्रु कथा (विश्वेश्वरप्रसाद कोइराला): मनोवैज्ञानिक व्यङ्ग्य र वाच्य परिवर्तन",
    titleEn: "Satru Story (B.P. Koirala) & Nepali Voice Transformation (Vachya)",
    prefix: "SEE Nepali 7: Satru Story & Vachya",
    lessonNe: [
      p(
        "विश्वेश्वरप्रसाद कोइरालाको प्रसिद्ध मनोवैज्ञानिक कथा **'शत्रु'** मा मुख्य पात्र **कृष्ण राय** ले बाहिर काल्पनिक 'शत्रु' खोज्ने क्रममा भित्रै रहेको आफ्नै शङ्का, ईर्ष्या र अहम् नै वास्तविक शत्रु हो भन्ने आत्मबोध गर्छन्। व्याकरण खण्डमा **वाच्य (Voice: कर्तृ, कर्म, भाव)** परिवर्तन सिकाइन्छ।",
      ),
      table(
        ["वाच्य प्रकार", "मुख्य विशेषता (कर्ता र क्रिया सम्बन्ध)", "सटीक उदाहरण"],
        [
          [
            "**कर्तृवाच्य** (Active)",
            "कर्ता प्रमुख (`ले` लाग्ने/नलाग्ने) र क्रिया कर्ताअनुसार",
            "**भाइले** मिठाई **खायो**। / **ऊ** बिहानै **उठ्छ**।",
          ],
          [
            "**कर्मवाच्य** (Passive — सकर्मक मात्र)",
            "कर्तामा `द्वारा/बाट`, **कर्म प्रमुख**, क्रियामा **`-इ`** प्रत्यय",
            "**भाइद्वारा** मिठाई **खाइयो**। / **उनबाट** पत्र **लेखियो**।",
          ],
          [
            "**भाववाच्य** (Impersonal — अकर्मक मात्र)",
            "कर्तामा `द्वारा/बाट` (वा लोप), क्रिया सधैँ **तृतीय पुरुष एकवचन पुल्लिङ्ग (`-इयो/-इन्छ`)**",
            "**उनीद्वारा** मस्त **सुतियो**। / **आज छिट्टै गइन्छ**।",
          ],
        ],
        "कर्तृ, कर्म र भाव वाच्य रूपान्तरणका मुख्य नियम",
      ),
    ],
    lessonEn: [
      p(
        "B.P. Koirala's classic psychological story **Satru** shows how suspicious fear (*शङ्का*) turns innocent neighbors into imagined enemies until truth exposes self-delusion. In Nepali grammar (**Vachya / वाच्य**):\n- **Transitive verbs (`सकर्मक`)** transform into **कर्मवाच्य** (agreeing with the **Object**, e.g., *पत्रहरू लेखिए*).\n- **Intransitive verbs (`अकर्मक`: हाँस्नु, सुत्नु, रुनु, हिँड्नु)** have no object, so they ONLY form **भाववाच्य** (always neutral 3rd-person singular: *हाँसियो, सुतियो, गइन्छ*)!",
      ),
    ],
    noteNe: [
      p(
        "**नियम नबिर्सनुहोस्:** कर्मवाच्य र भाववाच्य बनाउँदा धातुमा सधैँ **`-इ`** जोडिन्छ (`गर् → गरियो`, `लेख् → लेखियो`, `हाँस् → हाँसियो`) र **काल कहिल्यै बदलिँदैन**!",
      ),
    ],
    noteEn: [
      p(
        "Voice invariance: Tense **never changes** when changing Vachya in Nepali — Past `पढ्यो` becomes Past `पढियो`; Present `पढ्छ` becomes Present `पढिन्छ`.",
      ),
    ],
    exampleNe: [
      p("वाच्य परिवर्तन गर्नुहोस्: (क) *विद्यार्थीले कविता पढे।* (कर्मवाच्य); (ख) *बहिनी मीठो हाँसिन्।* (भाववाच्य)।"),
      step(1, "(क) **विद्यार्थीद्वारा कविता पढियो** (`कविता` एकवचन हुँदा `पढियो`)।"),
      step(2, "(ख) `हाँस्` अकर्मक भएकाले **बहिनीद्वारा मीठो हाँसियो**।"),
    ],
    exampleEn: [
      p("Who turns out to be Krishna Rai's real 'enemy' in the story *Satru*?"),
      step(1, "His own **suspicious mind and paranoia**, not the village neighbors he blamed."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("'*हामी सधैँ बिहान हिँड्छौँ*' (कर्तृवाच्य) को शुद्ध **भाववाच्य** रूप कुन हो ?")],
      en: [p("Choose the exact **Bhavavachya** conversion of *'हामी सधैँ बिहान हिँड्छौँ'*: ")],
      options: [
        opt("a", "हामीद्वारा सधैँ बिहान हिँडिन्छ।", "हामीद्वारा सधैँ बिहान हिँडिन्छ।"),
        opt("b", "हामीद्वारा सधैँ बिहान हिँडियो।", "हामीद्वारा सधैँ बिहान हिँडियो।"),
        opt("c", "हामीले सधैँ बिहान हिँडिन्छौँ।", "हामीले सधैँ बिहान हिँडिन्छौँ।"),
        opt("d", "हामीबाट सधैँ बिहान हिँडिन्छन्।", "हामीबाट सधैँ बिहान हिँडिन्छन्।"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "'हिँडियो' ले भूतकाल बनायो, मूल वाक्य वर्तमान ('हिँड्छौँ') हो।",
            en: "'हिँडियो' wrongly shifts Present tense into Past.",
          },
          c: {
            ne: "भाववाच्यमा कर्तामा 'ले' र क्रियामा 'औँ' लाग्दैन।",
            en: "Wrong case particle and plural agreement.",
          },
          d: {
            ne: "भाववाच्य क्रिया कहिल्यै बहुवचन ('हिँडिन्छन्') हुँदैन।",
            en: "Impersonal voice must remain singular.",
          },
        }),
        explanation: {
          ne: [
            p("अकर्मक क्रियाको भाववाच्यमा वर्तमान काल कायम राख्दै एकवचन रूप **`हामीद्वारा सधैँ बिहान हिँडिन्छ`** बन्छ।"),
          ],
          en: [
            p(
              "Preserving Simple Present and switching to 3rd-person singular impersonal **`हिँडिन्छ`** gives the exact Bhavavachya.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "nep-08-nepali-hamro-shram",
    code: "nep-08-t1-nepali-shram-kabita-bhavbistar-karan-akaran",
    titleNe: "नेपाली हाम्रो श्रम र सीप कविता: भावविस्तार र करण/अकरण परिवर्तन",
    titleEn: "Nepali Hamro Shram Ra Sip Poem: Stanza Interpretation & Karan/Akaran",
    prefix: "SEE Nepali 8: Shram Kabita & Karan-Akaran",
    lessonNe: [
      p(
        "कवि धर्मराज थापा / राष्ट्रकवि परम्पराको श्रम–गौरव कविता **'नेपाली हाम्रो श्रम र सीप'** ले स्वदेशमै पसिना बगाएर कृषि, हस्तकला र जलस्रोतबाट आत्मनिर्भर समृद्ध नेपाल निर्माण गर्न युवाहरूलाई आह्वान गर्छ। व्याकरण खण्डमा **करण (सकारात्मक) र अकरण (नकारात्मक)** परिवर्तन प्रमुख पाठ हो।",
      ),
      list([
        "**करण–अकरण सुनौला नियम:** (१) क्रियामा `न` (पहिले/बीचमा/पछाडि) थपी अकरण बनाइन्छ — *पढ्यो → पढेन, पढ्छ → पढ्दैन, पढ्नेछ → पढ्ने छैन*; (२) **`छ → छैन`, `हो → होइन`, `थियो → थिएन`**, अनि आज्ञार्थक *'जाऊ'* → ***'नजाऊ'***!",
        "**विशेष शब्द परिवर्तन (अति जरुरी):** करणबाट अकरण बनाउँदा **`सबै → कोही पनि`, `केही → केही पनि`, `सधैँ → कहिल्यै`** मा बदलिन्छ!",
        "**सप्रसङ्ग व्याख्या / भावविस्तार ढाँचा (४ अंक):** (१) **कवि र कविताको परिचय** (सन्दर्भ) → (२) **श्लोकको मूल मर्म र व्याख्या** → (३) **सन्देश / निष्कर्ष**।",
      ]),
    ],
    lessonEn: [
      p(
        "This patriotic lyric poem celebrates **dignity of labour, local craftsmanship, and self-reliant nation building** over passive dependency. For SEE **Karan-Akaran (Affirmative ↔ Negative)** questions:\n- Notice verb root endings: Present habitual *'गर्छ'* → ***'गर्दैन'***; Present continuous *'गर्दै छ'* → ***'गर्दै छैन'***; Future *'गर्नेछ'* → ***'गर्ने छैन'***; Existential *'छ'* → ***'छैन'***; Identity *'हो'* → ***'होइन'***!",
      ),
    ],
    noteNe: [
      p(
        "**नझुक्किनुहोस्:** *'ऊ सधैँ मिहिनेत गर्छ'* को अकरण बनाउँदा केवल `गर्दैन` मात्र नलेख्नुहोस् — **`सधैँ`** लाई **`कहिल्यै`** बनाएर *'ऊ **कहिल्यै** अल्छी **गर्दैन**'* वा *'ऊ **कहिल्यै** मिहिनेत **गर्दैन**'* (अर्थ र नियम अनुसार) शुद्ध पार्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Key distinction: **हो → होइन** (identity/definition) vs **छ → छैन** (existence/location/progressive auxiliary).",
      ),
    ],
    exampleNe: [
      p("अकरण बनाउनुहोस्: (क) *सबैले आफ्नै श्रमको सम्मान गरे।* (ख) *भोलि भारी वर्षा हुनेछ।*"),
      step(1, "(क) **कसैले पनि** आफ्नै श्रमको सम्मान **गरेनन्**।"),
      step(2, "(ख) भोलि भारी वर्षा **हुने छैन**।"),
    ],
    exampleEn: [
      p("How should a student write a 4-mark *Bhavbistar* (elaboration) on a poetic couplet in SEE Nepali?"),
      step(
        1,
        "Cite the **poem & poet** in paragraph 1, unpack symbolic metaphors clearly in paragraph 2, and summarize the universal social message in paragraph 3.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("'*सबै विद्यार्थी समयमै विद्यालय आएका छन्*' वाक्यको शुद्ध **अकरण** रूप कुन हो ?")],
      en: [p("Choose the exact **Akaran (Negative)** conversion of *'सबै विद्यार्थी समयमै विद्यालय आएका छन्'*: ")],
      options: [
        opt("a", "सबै विद्यार्थी समयमै विद्यालय आएका होइनन्।", "सबै विद्यार्थी समयमै विद्यालय आएका होइनन्।"),
        opt("b", "कोही पनि विद्यार्थी समयमै विद्यालय आएका छैनन्।", "कोही पनि विद्यार्थी समयमै विद्यालय आएका छैनन्।"),
        opt("c", "सबै विद्यार्थी समयमै विद्यालय नआएका छन्।", "सबै विद्यार्थी समयमै विद्यालय नआएका छन्।"),
        opt("d", "कोही विद्यार्थी समयमै विद्यालय आएनछन्।", "कोही विद्यार्थी समयमै विद्यालय आएनछन्।"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'छन्' को अकरण 'छैनन्' हुन्छ ('होइनन्' होइन), र 'सबै → कोही पनि' हुनुपर्छ।",
            en: "Negative of 'छन्' is 'छैनन्', and 'सबै' changes to 'कोही पनि'.",
          },
          c: { ne: "प्रमुख क्रियापछिको 'छन्' लाई नै अकरण गरिन्छ।", en: "Auxiliary must be negated cleanly." },
          d: { ne: "'आएनछन्' ले अज्ञात भूतमा काल बदल्यो।", en: "Shifts tense to unknown past." },
        }),
        explanation: {
          ne: [p("करणको `सबै` अकरणमा `कोही पनि` बन्छ र पूर्ण वर्तमान `आएका छन्` को अकरण **`आएका छैनन्`** हुन्छ।")],
          en: [
            p(
              "`सबै` flips to `कोही पनि` and auxiliary `छन्` negates to **`छैनन्`** while preserving Present Perfect aspect.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "nep-09-mero-desh-ko-shiksha",
    code: "nep-09-t1-mero-desh-shiksha-nibandha-wakya-parivartan",
    titleNe: "मेरो देशको शिक्षा निबन्ध: सीपमूलक शिक्षा र वाक्य परिवर्तन (सरल/संयुक्त/मिश्र)",
    titleEn: "Education of My Country Essay & Nepali Sentence Synthesis (Saral, Samyukta, Mishra)",
    prefix: "SEE Nepali 9: Education & Wakya Synthesis",
    lessonNe: [
      p(
        "**'मेरो देशको शिक्षा'** चिन्तनशील निबन्धले घोकन्ते र प्रमाणपत्रमुखी शिक्षाको सट्टा जीवनोपयोगी, प्राविधिक, सीपमूलक र नैतिक शिक्षाको आवश्यकता औँल्याउँछ। व्याकरणमा वाक्यको बनावटका आधारमा **सरल, संयुक्त र मिश्र वाक्य** संश्लेषण–विश्लेषण अभ्यास गरिन्छ।",
      ),
      table(
        ["वाक्य प्रकार", "बनावट र चिह्न", "उदाहरण"],
        [
          [
            "**सरल वाक्य**",
            "**एक मात्र समापिका क्रिया** (र स्वतन्त्र कर्ता)",
            "सीपमूलक शिक्षा पाएर युवाहरू आत्मनिर्भर बन्छन्।",
          ],
          [
            "**संयुक्त वाक्य**",
            "दुई स्वतन्त्र वाक्य **निरपेक्ष योजक (`र, तर, अनि, वा, तर पनि`)** ले जोडिएका",
            "युवाहरूले सीपमूलक शिक्षा पाए **र** स्वदेशमै स्वरोजगार बने।",
          ],
          [
            "**मिश्र वाक्य**",
            "एक मुख्य + एक आश्रित उपवाक्य **सापेक्ष योजक (`जब...तब, यदि...भने, किनकि, जो...त्यो`)** ले जोडिएका",
            "**जब** देशमा गुणस्तरीय शिक्षा लागू हुन्छ, **तब** पलायन रोकिन्छ।",
          ],
        ],
        "सरल, संयुक्त र मिश्र वाक्य पहिचान र परिवर्तन नियम",
      ),
    ],
    lessonEn: [
      p(
        "The essay contrasts rote textbook learning with practical vocational skills, agricultural modernization, and critical inquiry tailored to Nepal's needs. Master **Wakya Parivartan** for SEE Grammar:\n- **सरल → संयुक्त:** Split the non-finite participle (`पाएर`, `गर्दा`) into two finite verbs joined by **`र / तर / अनि`**.\n- **सरल → मिश्र:** Expand an adjective or reason phrase into a dependent clause pair (`जसले... उसले`, `किनभने`, `यदि... भने`).",
      ),
    ],
    noteNe: [
      p(
        "**सजिलो सूत्र:** `गरेर, खाँदा, पढ्न` जस्ता **असमापिका क्रिया** राख्दा लामो वाक्य पनि **सरल वाक्य** नै हुन्छ; दुईओटै पट्टि पूर्ण समापिका क्रिया र बीचमा **`र / तर`** आए **संयुक्त** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Diagnostic test: Count **finite ending verbs (`समापिका क्रिया`)**. **1 finite verb** = **सरल**; **2+ equal finite verbs joined by `र/तर/अनि`** = **संयुक्त**; **1 main + 1 subordinate clause (`जब...तब / यदि...भने`)** = **मिश्र**.",
      ),
    ],
    exampleNe: [
      p("वाक्य परिवर्तन गर्नुहोस्: *मिहिनेती विद्यार्थीहरूले छात्रवृत्ति प्राप्त गरे।* → मिश्र वाक्यमा बदल्नुहोस्।"),
      step(1, "**मिश्र वाक्य:** **जो** विद्यार्थी मिहिनेती थिए, **तिनीहरूले** छात्रवृत्ति प्राप्त गरे।"),
    ],
    exampleEn: [
      p(
        "Convert to Simple (सरल) sentence: *ऊ बिरामी भएकाले आज विद्यालय जान सकेन* / *जब पानी पर्‍यो तब किसान खुसी भए*.",
      ),
      step(1, "**पानी परेकाले किसान खुसी भए।** (One finite verb *भए*!)."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("'*जब देशमा प्राविधिक शिक्षा विस्तार हुन्छ, तब बेरोजगारी घट्छ*' — बनावटका आधारमा यो कस्तो वाक्य हो ?")],
      en: [p("Classify by structure: *'जब देशमा प्राविधिक शिक्षा विस्तार हुन्छ, तब बेरोजगारी घट्छ'*:")],
      options: [
        opt("a", "सरल वाक्य", "Simple Sentence (सरल)"),
        opt("b", "संयुक्त वाक्य", "Compound Sentence (संयुक्त)"),
        opt("c", "मिश्र वाक्य", "Complex Sentence (मिश्र)"),
        opt("d", "इच्छार्थक वाक्य", "Optative Sentence"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "यहाँ दुई समापिका क्रिया ('हुन्छ' र 'घट्छ') र सापेक्ष योजक छन्।",
            en: "Contains two clauses linked by correlative subordinators.",
          },
          b: {
            ne: "संयुक्त वाक्यमा 'र / तर / अनि' जस्ता निरपेक्ष योजक आउँछन्, 'जब... तब' होइन।",
            en: "'जब... तब' creates an unequal dependent + main clause pair.",
          },
          d: {
            ne: "इच्छार्थक अर्थका आधारमा गरिने वर्गीकरण हो, बनावट होइन।",
            en: "Optative is semantic mood, not structural type.",
          },
        }),
        explanation: {
          ne: [p("सापेक्ष योजक **`जब ... तब`** ले आश्रित र मुख्य उपवाक्य जोड्ने हुँदा यो **मिश्र वाक्य** हो।")],
          en: [
            p(
              "Correlative subordinator pair **`जब ... तब`** links a subordinate clause to a main clause, forming a **Complex Sentence (मिश्र वाक्य)**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "nep-11-kartavya",
    code: "nep-11-t1-kartavya-katha-pratyaksha-apratyaksha",
    titleNe: "कर्तव्य कथा (गुरुप्रसाद मैनाली): नैतिक सन्देश र प्रत्यक्ष/अप्रत्यक्ष कथन (उक्ति परिवर्तन)",
    titleEn: "Kartavya Story (Guruprasad Mainali) & Direct/Indirect Speech in Nepali",
    prefix: "SEE Nepali 11: Kartavya & Ukti Parivartan",
    lessonNe: [
      p(
        "आधुनिक नेपाली कथाका प्रवर्तक गुरुप्रसाद मैनालीको **'कर्तव्य'** कथा (नासो कथासङ्ग्रह) ले पारिवारिक सम्बन्ध, वचनबद्धता, भाइ–भाइबीचको त्याग र आदर्श **मुरलीधर र श्रीधर** को चरित्रमार्फत नेपाली सामाजिक कर्तव्यबोध उजागर गर्छ। व्याकरणमा **प्रत्यक्ष र अप्रत्यक्ष कथन (उक्ति परिवर्तन)** पढिन्छ।",
      ),
      table(
        ["अवयव", "प्रत्यक्ष कथन (Direct)", "अप्रत्यक्ष कथन (Indirect) मा परिवर्तन"],
        [
          [
            "अवतरण चिह्न (`“...”`)",
            "भनाइभित्र पूर्ण रूपमा रहन्छ",
            "उद्धरण चिह्न हट्छ र अन्त्यमा **`भनेर` वा `कि ... भनी`** जोडिन्छ",
          ],
          ["सर्वनाम", "वक्ताको दृष्टिकोण (`म, मेरो, तिमी`)", "प्रस्तोताको दृष्टिकोणअनुसार (`ऊ, उसले, आफू, आफ्नो`)"],
          ["समय र स्थान शब्द", "`आज, भोलि, हिजो, यहाँ`", "`त्यो दिन, भोलिपल्ट, अघिल्लो दिन, त्यहाँ`"],
          ["क्रियापद / आज्ञा", "'जाऊ' / 'गर्छु'", "आज्ञा → **जानू भनी**, साधारण → **अन्तिम `भने`** / `गर्ने बताए`"],
        ],
        "प्रत्यक्ष र अप्रत्यक्ष कथन (उक्ति परिवर्तन) नियम तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Guruprasad Mainali's *Kartavya* portrays how silent sacrifice and moral integrity preserve extended family bonds without seeking reward. In Nepali **Ukti Parivartan (Reported Speech)**:",
      ),
      list([
        "**Drop Quotation Marks:** Remove `“...”` and link with **`भनी / भनेर / कि ... भनी`**.",
        "**Pronoun Shift:** First person (`म / हामी`) adjusts to the speaker (`ऊ / उनीहरू / आफू`); second person (`तिमी`) adjusts to the listener (`उसलाई / मलाई`).",
        "**Command Verbs:** Imperative `“गृहकार्य गर”` turns into **`गृहकार्य गर्नू भनी अह्राउनुभयो / भने`**.",
      ]),
    ],
    noteNe: [
      p(
        "**सधैँ याद राख्नुहोस्:** अप्रत्यक्ष कथनमा सधैँ **आदरार्थ र सर्वनाम** मिल्नुपर्छ: *आमाले भन्नुभयो, “म भोलि फर्कन्छु।”* → ***आमाले आफू भोलिपल्ट फर्कने बताउनुभयो / भन्नुभयो।***",
      ),
    ],
    noteEn: [
      p(
        "Important Nepali detail: When reporting one's own words about oneself, reflexive pronoun **`आफू / आफ्नो`** replaces `म / मेरो` naturally.",
      ),
    ],
    exampleNe: [
      p("अप्रत्यक्ष कथनमा बदल्नुहोस्: *गुरुले भन्नुभयो, “तिमीहरू सधैँ आफ्नो कर्तव्य पूरा गर।”*"),
      step(1, "आज्ञावाचक (`पूरा गर`) लाई `पूरा गर्नू` मा र `तिमीहरू` लाई `विद्यार्थीहरू/हामीलाई` मा बदल्नुहोस्।"),
      step(2, "उत्तर: **गुरुले हामीलाई सधैँ आ–आफ्नो कर्तव्य पूरा गर्नू भनी उपदेश दिनुभयो।**"),
    ],
    exampleEn: [
      p("Summarize the central conflict resolved in Guruprasad Mainali's *Kartavya*."),
      step(
        1,
        "Brother duty triumphs over personal wealth or pride when quiet generosity restores a broken household with dignity.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("*सीताले भनिन्, “म भोलि बिहानै पोखरा जान्छु।”* को शुद्ध **अप्रत्यक्ष कथन** कुन हो ?")],
      en: [
        p(
          "Choose the correct **Indirect Speech (अप्रत्यक्ष कथन)** for *सीताले भनिन्, “म भोलि बिहानै पोखरा जान्छु।”*:",
        ),
      ],
      options: [
        opt("a", "सीताले भनिन् कि म भोलि बिहानै पोखरा जान्छु।", "सीताले भनिन् कि म भोलि बिहानै पोखरा जान्छु।"),
        opt("b", "सीताले आफू भोलिपल्ट बिहानै पोखरा जाने बताइन्।", "सीताले आफू भोलिपल्ट बिहानै पोखरा जाने बताइन्।"),
        opt("c", "सीताद्वारा भोलि पोखरा गइने भनियो।", "सीताद्वारा भोलि पोखरा गइने भनियो।"),
        opt("d", "सीताले ऊ भोलि बिहानै पोखरा गइन् भनिन्।", "सीताले ऊ भोलि बिहानै पोखरा गइन् भनिन्।"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "सर्वनाम 'म' र समय 'भोलि' परिवर्तन गरिएन।",
            en: "Fails to shift 'म' → 'आफू' and 'भोलि' → 'भोलिपल्ट'.",
          },
          c: {
            ne: "यो वाच्य परिवर्तन हो र 'भोलि' बदलियोइन।",
            en: "Passive shift without reporting pronoun/time update.",
          },
          d: { ne: "'भोलि' र भूतकाल 'गइन्' को काल असंगत छ।", en: "Clashes future 'भोलि' with past verb 'गइन्'." },
        }),
        explanation: {
          ne: [
            p(
              "`म → आफू`, `भोलि → भोलिपल्ट` र उद्धरण चिह्न हटाई शुद्ध अप्रत्यक्ष रूप **सीताले आफू भोलिपल्ट बिहानै पोखरा जाने बताइन्** बन्छ।",
            ),
          ],
          en: [p("Pronoun shifts to reflexive `आफू`, time shifts to `भोलिपल्ट`, and quotes drop cleanly.")],
        },
      },
    },
  },
  {
    parentCode: "nep-12-pablo-picasso",
    code: "nep-12-t1-pablo-picasso-jiwani-karak-vibhakti",
    titleNe: "पाब्लो पिकासो जीवनी: आधुनिक कला र कारक–विभक्ति प्रयोग",
    titleEn: "Pablo Picasso Biography & Nepali Case Systems (Karak & Vibhakti)",
    prefix: "SEE Nepali 12: Picasso & Karak-Vibhakti",
    lessonNe: [
      p(
        "स्पेनमा जन्मेका विश्वप्रसिद्ध चित्रकार **पाब्लो पिकासो (१८८१–१९७३)** ले घनवाद (**Cubism**) को प्रतिपादन गरी आधुनिक कलामा क्रान्ति ल्याए। उनको **'गुएर्निका (Guernica)'** चित्र युद्धविरोधी विश्वचेतनाको प्रतीक हो। व्याकरणमा नाम–सर्वनामको क्रियासँग सम्बन्ध देखाउने **कारक र विभक्ति (Karak & Vibhakti)** यस पाठमा पर्छ।",
      ),
      table(
        ["कारक (Case)", "विभक्ति चिह्न (प्रत्यय)", "वाक्य उदाहरण र भूमिका"],
        [
          ["**कर्ता कारक**", "`ले` / शून्य (`∅`)", "**पिकासोले** अद्वितीय चित्र बनाए। (काम गर्ने प्रमुख)"],
          ["**कर्म कारक**", "`लाई` / शून्य (`∅`)", "संसारले **कलालाई** सम्मान गर्छ। (कामको प्रभाव पर्ने)"],
          ["**करण कारक**", "`ले / द्वारा / बाट` (साधन)", "उनले **कुचीले** (साधन) चित्र कोरे।"],
          ["**सम्प्रदान कारक**", "`लाई / का निम्ति / का लागि`", "गुरुले **शिष्यलाई** पुरस्कार दिनुभयो। (दान/हित पाउने)"],
          ["**अपादान कारक**", "`बाट / देखि` (छुट्टिने/तुलना)", "**रूखबाट** पात झर्‍यो। / **काठमाडौँदेखि** पोखरा"],
          ["**अधिकरण कारक**", "`मा` (स्थान वा समय)", "**सङ्ग्रहालयमा** चित्र राखिएको छ। / **बिहानमा**"],
        ],
        "नेपाली व्याकरणका छ कारक र विभक्ति पहिचान तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Pablo Picasso's biography illustrates lifelong experimentation (**Blue Period, Rose Period, Cubism**) and moral courage against war brutality in *Guernica*. Master the two tricky **Karak (Case)** pairs in Nepali SEE grammar:\n1. **`ले` (कर्ता vs करण):** Who performs the action (`किसानले` = कर्ता) vs the tool/instrument used (`हलोले / कलमले` = **करण कारक**).\n2. **`लाई` (कर्म vs सम्प्रदान):** Direct object affected (`भाइलाई बोलायो` = कर्म) vs recipient of giving/doing something for (`गरिबलाई दान दियो / आमालाई फलफूल ल्यायो` = **सम्प्रदान कारक**)!",
      ),
    ],
    noteNe: [
      p(
        "**सजिलो पहिचान:** `बाट` प्रत्यय **अपादान कारक** मा टाँसिएर वा अलग भएर छुटिने अर्थमा आउँछ (*घरबाट हिँड्यो*) भने `ले` साधन बन्दा (*चम्चाले खायो*) **करण कारक** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Quick distinction: `कलमले लेख्यो` (`कलमले` = **करण कारक**, tool), whereas `विद्यार्थीले लेख्यो` (`विद्यार्थीले` = **कर्ता कारक**, doer).",
      ),
    ],
    exampleNe: [
      p("कारक छुट्याउनुहोस्: *चित्रकारले रङ र कुचीले क्यानभासमा प्रख्यात चित्र बनाए।*"),
      step(
        1,
        "**चित्रकारले** = कर्ता कारक; **कुचीले** = करण कारक (साधन); **क्यानभासमा** = अधिकरण कारक; **चित्र** = कर्म कारक।",
      ),
    ],
    exampleEn: [
      p(
        "Which artistic movement co-founded by Pablo Picasso shattered traditional 2D perspective into geometric facets?",
      ),
      step(1, "**Cubism (घनवाद)** — representing subjects from multiple viewpoints simultaneously."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "'*हिमालबाट चिसो बतास चल्यो*' र '*विद्यार्थीले कलमले चित्र कोर्‍यो*' वाक्यमा क्रमशः **'हिमालबाट'** र **'कलमले'** कुन–कुन कारक हुन् ?",
        ),
      ],
      en: [
        p(
          "Identify the Karak (case roles) of **'हिमालबाट'** and **'कलमले'** in those two sentences respectively:",
        ),
      ],
      options: [
        opt("a", "करण र कर्ता", "Karan and Karta"),
        opt("b", "अपादान र करण", "Apadan and Karan"),
        opt("c", "अधिकरण र कर्म", "Adhikaran and Karma"),
        opt("d", "सम्प्रदान र अपादान", "Sampradan and Apadan"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'हिमालबाट' अलग हुने स्थान हो र 'कलमले' साधन हो, कर्ता होइन।",
            en: "'हिमालबाट' shows separation; 'कलमले' is an instrument.",
          },
          c: { ne: "'बाट' अधिकरण ('मा') होइन।", en: "Adhikaran uses 'मा'." },
          d: { ne: "सम्प्रदान दान/उद्देश्यमा आउँछ।", en: "Wrong case ordering." },
        }),
        explanation: {
          ne: [p("`हिमालबाट` (अलग हुने स्रोत) **अपादान कारक** हो र `कलमले` (कोर्ने साधन) **करण कारक** हो।")],
          en: [
            p(
              "Separation from a source (`हिमालबाट`) marks **Apadan Karak**; physical tool (`कलमले`) marks **Karan Karak**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "nep-13-pakhnau",
    code: "nep-13-t1-pakhnau-kabita-alankar-tukka",
    titleNe: "पख्नुस् कविता: साहित्यिक व्यङ्ग्य, उखान–टुक्का र पारिभाषिक शब्द प्रयोग",
    titleEn: "Pakhnau Poem Literary Satire & Nepali Idioms / Proverbs (Ukhan-Tukka)",
    prefix: "SEE Nepali 13: Pakhnau & Ukhan-Tukka",
    lessonNe: [
      p(
        "**'पख्नुस्'** व्यङ्ग्यात्मक र जागरणमूलक कविताले समाजमा व्याप्त ढिलासुस्ती, आश्वासनको राजनीति, अन्याय र 'भोलिवाद' माथि तीखो प्रहार गर्दै तत्काल सार्थक कर्म र परिवर्तनको माग गर्छ। भाषा भण्डार खण्डमा **उखान–टुक्का (Proverbs & Idioms)** र **पारिभाषिक शब्द** महत्त्वपूर्ण छन्।",
      ),
      table(
        ["उखान / टुक्का", "सटीक अर्थ", "उचित वाक्य प्रयोग"],
        [
          [
            "**नाच्न नजान्ने आँगन टेढो** (उखान)",
            "आफूमा सीप नहुँदा अरूलाई दोष दिनु",
            "गृहकार्य नगरेर किताब नराम्रो भन्नु त *नाच्न नजान्ने आँगन टेढो* जस्तै हो।",
          ],
          [
            "**आँखाको तारो** (टुक्का)",
            "अत्यन्त प्यारो वा सबैले रुचाइएको",
            "इमानदार आचरणले रमा गुरुबाको *आँखाको तारो* बनेकी छिन्।",
          ],
          [
            "**कानमा तेल हाल्नु** (टुक्का)",
            "सुने पनि नसुने झैँ बेवास्ता गर्नु",
            "नागरिकका समस्यामा नेतृत्वले *कानमा तेल हालेर* बस्नु हुँदैन।",
          ],
          [
            "**हात बाँधेर बस्नु** (टुक्का)",
            "कुनै प्रयास नगरी निस्क्रिय रहनु",
            "विपत्का बेला *हात बाँधेर बस्नु* भन्दा सहयोगमा जुट्नु बेस हुन्छ।",
          ],
        ],
        "SEE परीक्षामा बारम्बार सोधिने उखान–टुक्का र प्रयोग",
      ),
    ],
    lessonEn: [
      p(
        "The satirical poem mocks bureaucratic delay and empty promises (*'Wait until tomorrow!'*), urging citizens to reject passivity and demand transparent accountability today. In Nepali vocabulary mastery:\n- **टुक्का (Idiom):** A short figurative phrase whose verb still conjugates with tense (*कानमा तेल हाल्नु → हाल्यो, हाल्छ*).\n- **उखान (Proverb):** A complete fixed folk saying stating a timeless truth (*आकासको फल आँखा तरी मर्*, *जसको सिङ छैन उसैको नाम तिखे*).",
      ),
    ],
    noteNe: [
      p(
        "**अंक पाउने उपाय:** वाक्यमा टुक्का प्रयोग गर्दा टुक्काको **अर्थ** मात्र नलेखेर वाक्यभित्र **स्वाभाविक परिस्थिति र क्रिया रूपायन** स्पष्ट देखिने गरी प्रयोग गर्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Exam rule: An idiom (**टुक्का**) changes its final verb to match subject & tense in your sentence (*मूर्खहरूले सल्लाहमा **कानमा तेल हाले***), whereas a proverb (**उखान**) is quoted intact.",
      ),
    ],
    exampleNe: [
      p("अर्थ स्पष्ट हुने गरी वाक्यमा प्रयोग गर्नुहोस्: **आकाश–पाताल जोड्नु**।"),
      step(1, "अर्थ: असम्भव वा अत्यन्त कठिन कल्पना गर्नु / अतिशयोक्ति गर्नु।"),
      step(2, "वाक्य प्रयोग: **एउटै झुट लुकाउन उसले भाषणमा आकाश–पाताल जोडेर गफ दियो।**"),
    ],
    exampleEn: [
      p("What social evil does *Pakhnau* target through sharp repetition of the command 'Wait'?"),
      step(
        1,
        "Chronically postponing justice, development, and civic action (**भोलिवाद** / procrastination in public leadership).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("अति महत्त्वपूर्ण चेतावनी वा सल्लाह सुनेर पनि वास्ता नगर्नु भन्ने अर्थ कुन **टुक्का** ले दिन्छ ?")],
      en: [p("Which Nepali idiom means 'deliberately ignoring urgent warnings or pleas'?")],
      options: [
        opt("a", "आँखाको तारो बन्नु", "आँखाको तारो बन्नु"),
        opt("b", "कानमा तेल हाल्नु", "कानमा तेल हाल्नु"),
        opt("c", "नाच्न नजान्ने आँगन टेढो", "नाच्न नजान्ने आँगन टेढो"),
        opt("d", "दङ्गदास पर्नु", "दङ्गदास पर्नु"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "यसको अर्थ 'अति प्यारो बन्नु' हो।", en: "Means being extremely dear/beloved." },
          c: {
            ne: "यो आफ्नो कमजोरी ढाक्न अर्कालाई दोष दिने उखान हो।",
            en: "Means blaming surroundings for one's own lack of skill.",
          },
          d: { ne: "यसको अर्थ 'छक्क पर्नु' हो।", en: "Means stunned or amazed." },
        }),
        explanation: {
          ne: [p("**कानमा तेल हाल्नु** टुक्काको ठोस अर्थ सुने पनि नसुने झैँ गरी बेवास्ता गर्नु हो।")],
          en: [p("**कानमा तेल हाल्नु** idiomatically expresses turning a deaf ear to advice or complaints.")],
        },
      },
    },
  },
  {
    parentCode: "nep-14-ghar-ko-maya",
    code: "nep-14-t1-ghar-ko-maya-ekanki-natak-samvad",
    titleNe: "घरको माया एकाङ्की: नाट्यतत्त्व, पात्र–संवाद र समीक्षा लेखन",
    titleEn: "Ghar Ko Maya One-Act Play (Ekanki): Drama Elements & Literary Review",
    prefix: "SEE Nepali 14: Ekanki & Natak Samiksha",
    lessonNe: [
      p(
        "भीमनिधि तिवारीद्वारा रचित **'घरको माया'** सामाजिक **एकाङ्की (One-Act Play)** हो, जसले वैदेशिक रोजगारी वा परदेश बसाइँको आकर्षणभन्दा जन्मभूमि, आमाबाबु, परिवार र आफ्नै घर–माटोप्रतिको आत्मीय प्रेम कति अमूल्य हुन्छ भनी मार्मिक संवादमार्फत दर्शाउँछ।",
      ),
      list([
        "**एकाङ्कीका ५ प्रमुख नाट्यतत्त्व:** (१) **कथावस्तु (Plot — एकल घटनामा केन्द्रित)**, (२) **पात्र / चरित्र (निर्मल, माता–पिता आदि)**, (३) **संवाद र मञ्चसज्जा (कोष्ठकभित्र हाउभाउ निर्देश)**, (४) **द्वन्द्व र चरमोत्कर्ष (Climax)**, (५) **देशकाल–वातावरण र उद्देश्य**।",
        "**समीक्षा लेखन (Book/Story/Play Review) ढाँचा (SEE ४–५ अंक):** शीर्षक र लेखक परिचय → संक्षिप्त कथावस्तु → पात्र र भाषाशैली मूल्याङ्कन → सबल पक्ष/सन्देश र निष्कर्ष।",
      ]),
    ],
    lessonEn: [
      p(
        "Bhimnidhi Tiwari's beloved Ekanki **Ghar Ko Maya (Love for Home)** portrays generational longing and the emotional value of family roots over distant urban glitter. Unlike a multi-act *Natak*, an **Ekanki** obeys unity of time, place, and a single crisp dramatic conflict resolving swiftly within one compact act.",
      ),
    ],
    noteNe: [
      p(
        "**नाटकीय संवाद लेख्दा:** पात्रको नामपछाडि कोष्ठक `(खिन्न स्वरमा / मुस्कुराउँदै)` राखी मञ्चनिर्देश दिनु र छोटा, स्वाभाविक वाक्य लेख्नु एकाङ्की/संवाद प्रश्नमा पूर्ण अंक ल्याउने मुख्य आधार हो।",
      ),
    ],
    noteEn: [
      p(
        "Stage directions in brackets `(प्रवेश गर्दै / भावुक हुँदै)` reveal emotion concisely in playwriting and SEE dialogue tasks.",
      ),
    ],
    exampleNe: [
      p("नाटक र एकाङ्कीबीचका प्रमुख २ भिन्नता लेख्नुहोस्।"),
      step(
        1,
        "**आकार र अङ्क:** नाटकमा धेरै अङ्क र दृश्य (विस्तृत कथा) हुन्छन् भने एकाङ्की **एउटै अङ्कमा** एउटै घटनामा केन्द्रित हुन्छ।",
      ),
      step(2, "**अवधि र पात्र:** एकाङ्की सीमित पात्र र थोरै समयमा मञ्चन गरिन्छ।"),
    ],
    exampleEn: [
      p("Name the central dramatic theme explored in Bhimnidhi Tiwari's *Ghar Ko Maya*."),
      step(
        1,
        "Deep emotional attachment to homeland, ancestral home, and family bonds triumphing over material alienation.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("अनेक अङ्क नराखी एउटै अङ्क, सीमित पात्र र एकल घटनामा आधारित मञ्चनीय नाट्य विधालाई के भनिन्छ ?")],
      en: [
        p(
          "Which dramatic genre unfolds within a single act, limited characters, and one unified incident on stage?",
        ),
      ],
      options: [
        opt("a", "महाकाव्य (Epic)", "Epic"),
        opt("b", "उपन्यास (Novel)", "Novel"),
        opt("c", "एकाङ्की (One-Act Play)", "Ekanki (One-Act Play)"),
        opt("d", "यात्रासंस्मरण (Travelogue)", "Travelogue"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "महाकाव्य दीर्घ पद्य काव्य हो।", en: "Epics are long multi-canto poems." },
          b: { ne: "उपन्यास दीर्घ आख्यान गद्य हो, मञ्च नाटक होइन।", en: "Novels are extended prose fiction." },
          d: { ne: "यात्रासंस्मरण व्यक्तिगत भ्रमण अनुभव हो।", en: "Travelogues narrate real journeys." },
        }),
        explanation: {
          ne: [
            p(
              "एक अङ्क र मञ्चनीय संवादमा रचिने नाट्य रूप **एकाङ्की** हो ('घरको माया' भीमनिधि तिवारी रचित प्रसिद्ध एकाङ्की हो)।",
            ),
          ],
          en: [p("**Ekanki** is a single-act stage play built around one tight dramatic conflict.")],
        },
      },
    },
  },
  {
    parentCode: "nep-15-gau-mathi-euta-kabita",
    code: "nep-15-t1-gau-mathi-kabita-sankshepikaran-budatipot",
    titleNe: "गाउँमाथि एउटा कविता: ग्रामीण परिवेश, बुँदाटिपोट, सारांश लेखन र बोध उत्तर",
    titleEn: "Gaun Mathi Euta Kabita & Exam Precis / Note-Making (Budatipot & Saramsha)",
    prefix: "SEE Nepali 15: Rural Poem & Sankshepikaran",
    lessonNe: [
      p(
        "दिनेश अधिकारी रचित **'गाउँमाथि एउटा कविता'** ले आधुनिक सहरिया चहलपहल र बसाइँसराइबिच उपेक्षित तर आत्मीय नेपाली गाउँको पाखापखेरा, कोदो–मकै, पँधेरो र सरल ग्रामीण जीवनको चित्रण गर्छ। SEE परीक्षाको अनदेखा/पठित गद्यांश खण्डमा **बुँदाटिपोट र सारांश लेखन (संक्षेपीकरण)** र **बोध उत्तर** अनिवार्य आउँछ।",
      ),
      table(
        ["परीक्षा सीप", "कठोर मापदण्ड (SEE अंक विभाजन)", "गर्नुपर्ने / नगर्नुपर्ने नियम"],
        [
          [
            "**बुँदाटिपोट** (४ बुँदा — २ अंक)",
            "अनुच्छेदको १/३ लम्बाइमा मुख्य तथ्य मात्र",
            "पूर्ण वाक्य (`छ/हुन्छ`) नलेखी संक्षिप्त पदावली (`–नु, –ने, –इनु` वा असमापिका अन्त्य) मा लेख्ने!",
          ],
          [
            "**सारांश लेखन** (संक्षेपीकरण — ३ अंक)",
            "मूल गद्यांशको ठीक **एक तिहाइ (१/३) शब्दसंख्या**",
            "आफ्नै भाषामा एउटै अनुच्छेदमा लेख्ने, अन्त्यमा **कुल शब्द / सारांश शब्द** कोष्ठकमा दिने र उदाहरण नदोहोर्याउने!",
          ],
          ["**उपयुक्त शीर्षक**", "२–५ शब्दको आकर्षक र विषयकेन्द्रित नाम", "अनुच्छेदको मूल भाव झल्कने (अतिरिक्त सजावट बिना)"],
        ],
        "SEE नेपाली बुँदाटिपोट र सारांश लेखनमा शतप्रतिशत अंक ल्याउने विधि",
      ),
    ],
    lessonEn: [
      p(
        "**Gaun Mathi Euta Kabita** celebrates Nepal's serene hill villages—terraced millet fields, streamside solidarity, and enduring rural simplicity despite outward migration. For SEE **Budatipot & Sankshepikaran (Precis Writing)**:\n1. **Count Original Words** first (e.g., 150 words → aim cleanly for **48–52 words**, i.e., **1/3rd**).\n2. **Budatipot (4 Bullet Points):** Write noun/gerund phrases rather than full finite sentences.\n3. **Single Unified Paragraph:** Write the summary in third-person neutral Nepali, drop metaphors/repetitions/quotes, and print word count neatly below (`मूल अनुच्छेद शब्दः १५० | सारांश शब्दः ५०`)!",
      ),
    ],
    noteNe: [
      p(
        "**शीर्षक कहिल्यै नबिर्सनुहोस्:** सारांश लेख्दा माथि **शीर्षक** र तल **शब्दसंख्या गणना** अनिवार्य राख्नुहोस् — र १/३ भन्दा धेरै लामो वा धेरै छोटो (१/४ भन्दा कम) नपार्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Target ratio rule: Standard Nepali Sankshepikaran MUST compress the passage cleanly into **one-third (1/3) of original words** in a **single paragraph** with an appropriate title.",
      ),
    ],
    exampleNe: [
      p("यदि अनुच्छेदमा १८० शब्द छन् भने सारांश कति शब्दको र कति अनुच्छेदमा लेखिनुपर्छ ?"),
      step(1, "सारांश शब्द $= \\frac{180}{3} = 60$ शब्द वरपर (५५–६५ शब्द) र **केवल एक अनुच्छेद** मा।"),
    ],
    exampleEn: [
      p("Why are specific anecdotes and quoted statistics trimmed out during Sankshepikaran?"),
      step(
        1,
        "Because precis writing preserves only the core central ideas concisely while eliminating illustrative examples.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि SEE परीक्षामा दिइएको मूल गद्यांशमा जम्मा **१५० शब्द** छन् भने आदर्श **सारांश लेखन (संक्षेपीकरण)** लगभग कति शब्दमा तयार पारिनुपर्छ ?",
        ),
      ],
      en: [
        p(
          "If a reading passage contains **150 words**, how many words should the ideal **one-third Sankshepikaran (Precis)** contain?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 50,
        tolerance: 5,
        explanation: {
          ne: [p("सारांश मूल अनुच्छेदको एक तिहाइ ($150 \\div 3 = 50$ शब्द) हुनुपर्दछ।")],
          en: [p("A standard precis compresses the text to one-third ($150 / 3 = 50$ words).")],
        },
      },
    },
  },
];

/** Publishes all 13 remaining SEE Grade 10 Compulsory Nepali units. */
export async function seedSeeNepaliComplete(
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
    SEE_NEPALI_COMPLETE_TOPICS,
    stats,
    existingTitles,
  );
}

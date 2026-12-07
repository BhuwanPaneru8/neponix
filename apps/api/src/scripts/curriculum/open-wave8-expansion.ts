import { type DigitalTopicSpec, m, opt, p, step, table, whyWrong } from "./helpers.js";

/**
 * Wave 8 Expansion (Part A) — 10 Loksewa GK, Constitution, Banking & IQ Speed Topics
 * under `nepal-entrance-loksewa` (`ent-lok-core` x6 & `ent-iq-core` x4).
 */
export const WAVE8_LOKSEWA_IQ_TOPICS: readonly DigitalTopicSpec[] = [
  // ── Loksewa GK, Constitution, History, Geography & Banking (6 under ent-lok-core) ──
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t5-nepal-history-unification-democracy",
    titleNe: "नेपालको इतिहास (लोकसेवा विशेष): एकीकरण, राणा शासन, २००७ र गणतन्त्र क्रम",
    titleEn: "History of Nepal (Loksewa GK): Unification Campaign, Rana Rule & Democratic Milestones",
    prefix: "Loksewa GK 5: Nepal History Timeline",
    lessonNe: [
      p(
        "लोकसेवा (खरिदार, नासु, शाखा अधिकृत) प्रथम पत्रमा नेपालको **प्राचीन काल (किरात–लिच्छवि–मल्ल)**, **गोरखा एकीकरण (पृथ्वीनारायण शाह)**, **राणा शासन (१९०३–२००७)** र **आधुनिक लोकतान्त्रिक आन्दोलन** का तिथि–मिति र प्रणेता नियमित सोधिन्छन्।",
      ),
      table(
        ["ऐतिहासिक काल / मिति (वि.सं.)", "प्रमुख घटना र पात्र", "परीक्षा स्मरणीय तथ्य"],
        [
          [
            "लिच्छवि काल (**स्वर्ण युग**)",
            "मानदेव, अंशुवर्मा (कैलाशकूट भवन), नरेन्द्रदेव",
            "**मानदेव** प्रथम ऐतिहासिक राजा (चाँगुनारायण अभिलेख — वि.सं. ५२१)",
          ],
          [
            "मल्ल काल (उपत्यका समृद्धि)",
            "जयस्थिति मल्ल, यक्ष मल्ल, प्रताप मल्ल, भूपतीन्द्र मल्ल",
            "जयस्थिति मल्ल: **४ वर्ण ३६ जात** र जग्गा नापी; सिद्धिनरसिंह: कृष्ण मन्दिर",
          ],
          [
            "**नेपाल एकीकरण अभियान**",
            "पृथ्वीनारायण शाह (वि.सं. १८०१ नुवाकोट → **१८२५ काठमाडौँ इन्द्रजात्रा**)",
            "**१८७१–७२** अंग्रेज युद्ध र **सन् १८१६ मार्च ४ सुगौली सन्धि**",
          ],
          [
            "**प्रमुख आधुनिक कोसेढुङ्गा**",
            "२००७ फागुन ७ (प्रजातन्त्र), २०४६ चैत २६ (बहुदल), **२०६५ जेठ १५ (गणतन्त्र)**",
            "**२०७२ असोज ३**: नेपालको वर्तमान संविधान जारी",
          ],
        ],
        "लोकसेवा परीक्षाका अनिवार्य नेपाल इतिहास कालक्रम",
      ),
    ],
    lessonEn: [
      p(
        "Loksewa First Paper History Anchor Facts:\n- **Gorkha Unification Timeline (BS):** Nuwakot (`1801`), Kirtipur (`1822` — 3rd attempt), **Kantipur/Kathmandu (`1825 Ashwin 13` during Indrajatra)**, Patan (`1825`), Bhaktapur (`1826 Mangsir 1`).\n- **Rana Autocracy (1903–2007 BS):** Triggered by **Kot Parva (1903 Ashwin 2)** under Jung Bahadur Rana; lasted **104 years**; **Bhimshen Thapa** was Nepal's first Mukhtiyar (Prime Minister); **Padma Shumsher** introduced the 2004 BS Nepal Government Act; **Mohan Shumsher** was the last Rana PM.\n- **Democratic Eras:** `2007 Falgun 7` Democracy Day; `2015 Falgun 7` First General Election (B.P. Koirala first elected PM); `2017 Poush 1` Panchayat begins; `2046 Chaitra 26` Multiparty restoration; `2065 Jestha 15` Federal Democratic Republic; `2072 Ashwin 3` Current Constitution!",
      ),
    ],
    noteNe: [
      p(
        "**नझुक्किने मिति (लोकसेवा ट्रिक):** मल्ल राजा **प्रताप मल्ल** ले रानीपोखरी बनाएका हुन् भने **सिद्धि नरसिंह मल्ल** ले पाटनको २१-गजुरी कृष्ण मन्दिर — अनि **चाँगुनारायणको प्रसिद्ध शिलालेख (वि.सं. ५२१)** राजा **मानदेव** ले राखेका हुन्!",
      ),
    ],
    noteEn: [
      p(
        "Mnemonic for Treaty & Charter Dates: **Kot Parva** = `1903 BS`; **Sugauli Treaty signed** = `1815 Dec 2` (ratified **`March 4, 1816`**); **Democracy Day** = `2007 Falgun 7`; **Republic Day** = `2065 Jestha 15`.",
      ),
    ],
    exampleNe: [
      p(
        "वि.सं. १८२५ मा काठमाडौँ र ललितपुर विजयपछि पृथ्वीनारायण शाहले कहिले र कसको पालामा **भक्तपुर** विजय गरी उपत्यका एकीकरण पूरा गरे ?",
      ),
      step(1, "वि.सं. **१८२६ मङ्सिर १** मा अन्तिम मल्ल राजा **रणजित मल्ल** को पालामा भक्तपुर विजय भएको थियो।"),
    ],
    exampleEn: [
      p("Why is the Lichhavi period famously hailed as the 'Golden Age' of ancient Nepal?"),
      step(
        1,
        "Because of flourishing Sanskrit scholarship, minted coins (*Mananka, Gunanka*), organized irrigation/taxation, and architectural triumphs like *Kailashkut Bhavan* and *Changu Narayan*.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "नेपालमा वि.सं. २०२८/२९ बाट होइन, **२०६५ सालमा संघीय लोकतान्त्रिक गणतन्त्र** कुन ऐतिहासिक मितिमा घोषणा गरिएको थियो ?",
        ),
      ],
      en: [
        p(
          "On which BS date was Nepal officially declared a **Federal Democratic Republic** by the Constituent Assembly?",
        ),
      ],
      options: [
        opt("a", "२०६३ वैशाख ११", "2063 Baisakh 11"),
        opt("b", "२०६५ जेठ १५", "2065 Jestha 15"),
        opt("c", "२०७२ असोज ३", "2072 Ashwin 3"),
        opt("d", "२००७ फागुन ७", "2007 Falgun 7"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "२०६३ वैशाख ११ लोकतन्त्र दिवस (संसद पुनर्स्थापना) हो।",
            en: "2063 Baisakh 11 is Loktantra Day (Parliament restoration).",
          },
          c: { ne: "२०७२ असोज ३ संविधान दिवस हो।", en: "2072 Ashwin 3 is Constitution Day." },
          d: { ne: "२००७ फागुन ७ राष्ट्रिय प्रजातन्त्र दिवस हो।", en: "2007 Falgun 7 is National Democracy Day." },
        }),
        explanation: {
          ne: [
            p(
              "**२०६५ जेठ १५** गते संविधानसभाको पहिलो बैठकले नेपाललाई **गणतन्त्र** घोषणा गरेको हो (जेठ १५ = गणतन्त्र दिवस)।",
            ),
          ],
          en: [
            p(
              "**2065 Jestha 15** marks Nepal's Republic Day when the first Constituent Assembly abolished the monarchy.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t6-nepal-geography-rivers-mountains-parks",
    titleNe: "नेपालको भूगोल (लोकसेवा): नदी प्रणाली, अग्ला हिमाल र राष्ट्रिय निकुञ्जहरू",
    titleEn: "Geography of Nepal (Loksewa GK): Three River Systems, 8000m Peaks & National Parks",
    prefix: "Loksewa GK 6: Nepal Geography Facts",
    lessonNe: [
      p(
        "नेपालको क्षेत्रफल **$1,47,516\\text{ वर्ग कि.मि.}$** (पूर्व–पश्चिम औसत लम्बाइ **८८५ कि.मि.**, उत्तर–दक्षिण औसत चौडाइ **१९३ कि.मि.**; **UTC +५:४५** — दोलखाको **गौरीशङ्कर हिमाल** लाई आधार मानी २०४२ वैशाख १ देखि!) छ। विश्वका **१४ आठ-हजार मिटर अग्ला हिमालमध्ये ८ ओटा नेपालमा** पर्छन्।",
      ),
      table(
        ["भौगोलिक समूह", "प्रमुख नाम र संख्या / स्थान", "लोकसेवा विशेष तथ्य"],
        [
          [
            "**तीन ठूला नदी प्रणाली**",
            "**कोशी** (७ शाखा), **गण्डकी** (७ शाखा), **कर्णाली** (७ शाखा)",
            "सबैभन्दा ठूलो = **सप्तकोशी**; गहिरो = **नारायणी/गण्डकी**; **सबैभन्दा लामो = कर्णाली ($507\\text{ km}$)**",
          ],
          [
            "**८ अग्ला हिमाल ($>8000\\text{ m}$)**",
            "सगरमाथा (`8848.86`), कञ्चनजङ्घा (`8586`), ल्होत्से, मकालु, चोयु, धौलागिरि, मनास्लु, अन्नपूर्ण I",
            "सबैभन्दा पश्चिमको ८००० मि. हिमाल = **धौलागिरि**; पूर्व = **कञ्चनजङ्घा**",
          ],
          [
            "**१२ राष्ट्रिय निकुञ्ज (केही प्रमुख)**",
            "चितवन (पहिलो, १९७३), सगरमाथा, बर्दिया, रारा (**सबैभन्दा सानो $106\\text{ km}^2$**), शे-फोक्सुन्डो (**सबैभन्दा ठूलो $3555\\text{ km}^2$**)",
            "बैंक/विश्व सम्पदामा सूचीकृत निकुञ्ज = **चितवन र सगरमाथा**",
          ],
          [
            "**प्रमुख ताल र झरना**",
            "**रारा** (सबैभन्दा ठूलो ताल), **तिलिचो** (४,९१९ मी.), **पचाल झरना** (कालिकोट — $381\\text{ m}$)",
            "फोक्सुन्डो = नेपालको **सबैभन्दा गहिरो** ($145\\text{ m}$) ताल!",
          ],
        ],
        "लोकसेवा नेपाल भूगोलको अचुक परीक्षा तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Lock down the highest-frequency **Loksewa Geography** distinctions:\n- **Koshi 7 Tributaries:** Indrawati, Sunkoshi, Tama Koshi, Likhu, Dudh Koshi, Arun (trans-Himalayan origin!), Tamor.\n- **Gandaki (Narayani) 7 Tributaries:** Kali Gandaki, Budhi Gandaki, Seti, Madi, Marsyangdi, Daraundi, Trishuli (**Kali Gandaki Gorge** is one of the world's deepest gorges!).\n- **Karnali 7 Tributaries:** Humla Karnali, Mugu Karnali, Tila, Seti, Bheri, Thuli Bheri, Budhi Ganga.\n- **Protected Areas Total (`20%`+ of Nepal):** **12 National Parks + 1 Wildlife Reserve (Koshi Tappu) + 1 Hunting Reserve (Dhorpatan, Nepal's only hunting reserve!) + 6 Conservation Areas**.",
      ),
    ],
    noteNe: [
      p(
        "**तुलनात्मक सूत्र (नझुक्किनुहोस्):** नेपालको **सबैभन्दा ठूलो नदी = सप्तकोशी** (जलप्रवाह), **सबैभन्दा लामो नदी = कर्णाली** ($507\\text{ km}$), **सबैभन्दा ठूलो ताल = रारा (मुगु)**, अनि **सबैभन्दा गहिरो ताल = शे-फोक्सुन्डो (डोल्पा)**!",
      ),
    ],
    noteEn: [
      p(
        "Standard Time Check: Nepal Standard Time (**UTC +5:45**) passes along the `$86^\\circ 15'\\text{ E}$` meridian touching **Mount Gaurishankar (Dolakha)** — 15 minutes ahead of India (`+5:30`).",
      ),
    ],
    exampleNe: [
      p("नेपालका १२ राष्ट्रिय निकुञ्जमध्ये क्षेत्रफलमा **सबैभन्दा ठूलो** र **सबैभन्दा सानो** निकुञ्ज कुन–कुन हुन् ?"),
      step(1, "सबैभन्दा ठूलो: **शे-फोक्सुन्डो राष्ट्रिय निकुञ्ज** ($3,555\\text{ km}^2$, डोल्पा/मुगु)।"),
      step(2, "सबैभन्दा सानो: **रारा राष्ट्रिय निकुञ्ज** ($106\\text{ km}^2$, मुगु/जुम्ला)।"),
    ],
    exampleEn: [
      p("Name Nepal's ONLY Hunting Reserve and ONLY Wildlife Reserve currently active."),
      step(
        1,
        "**Dhorpatan Hunting Reserve** (Baglung/Rukum/Myagdi — Blue sheep/Ghoral); **Koshi Tappu Wildlife Reserve** (Sunsari/Saptari/Udayapur — Arna/Wild water buffalo).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "नेपालभित्र बग्ने लम्बाइका आधारमा **सबैभन्दा लामो नदी** ($507\\text{ km}$) र **सबैभन्दा ठूलो राष्ट्रिय निकुञ्ज** को सही जोडी कुन हो ?",
        ),
      ],
      en: [
        p(
          "Select the correct pair for Nepal's **Longest River ($507\\text{ km}$)** and **Largest National Park**:",
        ),
      ],
      options: [
        opt("a", "सप्तकोशी र चितवन निकुञ्ज", "Saptakoshi & Chitwan NP"),
        opt("b", "कर्णाली र शे-फोक्सुन्डो निकुञ्ज", "Karnali River & Shey-Phoksundo NP"),
        opt("c", "नारायणी र बर्दिया निकुञ्ज", "Narayani & Bardiya NP"),
        opt("d", "महाकाली र रारा निकुञ्ज", "Mahakali & Rara NP"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "सप्तकोशी जलप्रवाहमा ठूलो हो र चितवन नेपालको पहिलो निकुञ्ज हो।",
            en: "Koshi has largest flow; Chitwan was Nepal's first park.",
          },
          c: {
            ne: "नारायणी गहिरो र बर्दिया तराईको ठूलो निकुञ्ज मात्र हो।",
            en: "Bardiya is largest in Terai, not overall Nepal.",
          },
          d: { ne: "रारा सबैभन्दा सानो निकुञ्ज हो।", en: "Rara is Nepal's smallest national park." },
        }),
        explanation: {
          ne: [
            p(
              "**कर्णाली** नेपालभित्र सबैभन्दा लामो ($507\\text{ km}$) नदी हो र **शे-फोक्सुन्डो** ($3,555\\text{ km}^2$) सबैभन्दा ठूलो निकुञ्ज हो।",
            ),
          ],
          en: [
            p(
              "**Karnali** is Nepal's longest river ($507\\text{ km}$) and **Shey-Phoksundo** ($3,555\\text{ km}^2$) is the largest national park.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t7-nepal-constitution-2072-federalism",
    titleNe: "नेपालको संविधान २०७२ (लोकसेवा): भाग–धारा, ३ तहको सरकार र संवैधानिक आयोग",
    titleEn: "Constitution of Nepal 2072 (Loksewa): Parts, Fundamental Rights & Constitutional Bodies",
    prefix: "Loksewa GK 7: Constitution 2072",
    lessonNe: [
      p(
        "२०७२ असोज ३ गते जारी **नेपालको संविधान** मा **३५ भाग, ३०८ धारा र ९ अनुसूची** रहेका छन्। लोकसेवाको हरेक तहमा संविधानको संरचना, राज्यशक्ति बाँडफाँट (अनुसूची ५–९), र संवैधानिक निकायको भाग/धारा अनिवार्य सोधिन्छ!",
      ),
      table(
        ["संवैधानिक विषय", "संविधान २०७२ को व्यवस्था (भाग / धारा / अनुसूची)", "मुख्य विवरण"],
        [
          [
            "**मौलिक हक र कर्तव्य**",
            "भाग ३ (**धारा १६–४६** = ३१ मौलिक हक; धारा ४८ नागरिक कर्तव्य)",
            "भाग ३ मा ३१ हक; संकटकालमा निलम्बन नहुने **धारा १६, १७(क–च), १८ आदि**",
          ],
          [
            "**संघीय संसद (द्विसदनात्मक)**",
            "भाग ८: **प्रतिनिधि सभा (२७५)** + **राष्ट्रिय सभा (५९)**",
            "प्रतिनिधि सभा: १६५ प्रत्यक्ष + ११० समानुपातिक; राष्ट्रिय सभा: ५६ निर्वाचित + ३ मनोनीत",
          ],
          [
            "**प्रमुख संवैधानिक आयोग**",
            "भाग २१ अख्तियार (**धारा २३८**); भाग २२ म.ले.प. (**२४०**); भाग २३ लोकसेवा (**२४२**)",
            "निर्वाचन आयोग (**२४५**), मानव अधिकार आयोग (**२४८**), समावेशी/विषयगत आयोग (भाग २७)",
          ],
          [
            "**अधिकार सूची (अनुसूची ५–९)**",
            "अनुसूची ५ = संघ; ६ = प्रदेश; ८ = **स्थानीय तह (२२ अधिकार)**; ९ = साझा",
            "आधारभूत तथा माध्यमिक शिक्षा अनुसूची ८ (स्थानीय) र साझा ९ मा!",
          ],
        ],
        "नेपालको संविधान २०७२ को लोकसेवा परीक्षा सारांश",
      ),
    ],
    lessonEn: [
      p(
        "Rapid Loksewa Constitution Facts (35 Parts, 308 Articles, 9 Schedules):\n- **Historical Milestones:** Nepal's 7th Constitution (`2004, 2007, 2015, 2019, 2047, 2063 Interim, 2072`).\n- **Article Anchors You MUST Know:** Art. **7** Official Language (Nepali in Devanagari); Art. **11** Citizenship; Art. **16–46** 31 Fundamental Rights; Art. **50–55** Directive Principles; Art. **84** House of Representatives (**275**); Art. **86** National Assembly (**59** — 6-year staggered terms); Art. **274** Constitutional Amendment (2/3 majority of both federal houses).\n- **Local Government Elections:** 753 Local Levels (**6 Metropolitan Cities, 11 Sub-Metropolitan, 276 Municipalities, 460 Rural Municipalities**)!",
      ),
    ],
    noteNe: [
      p(
        "**संख्या र मिति याद राख्नुहोस्:** संविधान २०७२ = **३५ भाग, ३०८ धारा, ९ अनुसूची**; ३१ मौलिक हक (**धारा १६–४६**); ४८ नागरिक कर्तव्य (**धारा ४८**); अनि लोकसेवा आयोग **भाग २३ (धारा २४२–२४४)**!",
      ),
    ],
    noteEn: [
      p(
        "Federal Legislature Check: Joint Federal Parliament has **275 + 59 = 334** members, and Money Bills (**Art. 110**) can originate ONLY in the House of Representatives!",
      ),
    ],
    exampleNe: [
      p(
        "नेपालको संविधान २०७२ को कुन अनुसूचीमा **स्थानीय तह (पालिका) को एकल २२ अधिकार** र कुनमा **तीन तहको साझा अधिकार** राखिएको छ ?",
      ),
      step(
        1,
        "**अनुसूची ८** = स्थानीय तहको एकल अधिकार (२२ बुँदा); **अनुसूची ९** = संघ, प्रदेश र स्थानीय तहको साझा अधिकार (१५ बुँदा)।",
      ),
    ],
    exampleEn: [
      p(
        "How many members sit in Nepal's National Assembly (राष्ट्रिय सभा), and how many are nominated by the President?",
      ),
      step(
        1,
        "**59 total**: 56 elected (8 per province including 3 women, 1 Dalit, 1 person with disability/minority) + **3 nominated by the President** on Council of Ministers' recommendation (at least 1 woman).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "नेपालको संविधान २०७२ को भाग ३ अन्तर्गत धारा १६ देखि धारा ४६ सम्म जम्मा कति ओटा **मौलिक हकहरू (Fundamental Rights)** व्यवस्था गरिएका छन् ?",
        ),
      ],
      en: [
        p(
          "How many **Fundamental Rights** are enshrined across Articles 16–46 in Part 3 of the Constitution of Nepal 2072?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 31,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "धारा १६ (सम्मानपूर्वक बाँच्न पाउने हक) देखि धारा ४६ (संवैधानिक उपचारको हक) सम्म जम्मा **३१ ओटा मौलिक हक** छन्।",
            ),
          ],
          en: [p("Counting Articles 16 through 46 inclusively yields **31 Fundamental Rights**.")],
        },
      },
    },
  },
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t8-international-orgs-un-saarc-bimstec",
    titleNe: "अन्तर्राष्ट्रिय संस्था (UNO, SAARC, BIMSTEC): मुख्यालय, स्थापना र नेपालको संलग्नता",
    titleEn: "International Affairs (Loksewa GK): UN Agencies, SAARC Secretariat & BIMSTEC",
    prefix: "Loksewa GK 8: UN, SAARC & BIMSTEC",
    lessonNe: [
      p(
        "विश्वव्यापी र क्षेत्रीय समसामयिक ज्ञानमा **संयुक्त राष्ट्र संघ (UNO)**, काठमाडौँमा सचिवालय रहेको **सार्क (SAARC)**, **बिम्स्टेक (BIMSTEC)** र विश्व व्यापार संगठन (**WTO**) का स्थापना मिति, मुख्यालय र सदस्य संख्या लोकसेवामा अत्यन्त सोधिन्छन्।",
      ),
      table(
        ["संस्था", "स्थापना र नेपाल सदस्यता", "मुख्यालय र सदस्य संख्या"],
        [
          [
            "**UNO (संयुक्त राष्ट्र संघ)**",
            "सन् **१९४५ अक्टोबर २४**; नेपाल सदस्य: **१९५५ डिसेम्बर १४**",
            "मुख्यालय: **न्यूयोर्क**; १९३ सदस्य; ६ आधिकारिक भाषा (अंग्रेजी, फ्रेन्च, रुसी, स्पेनी, चिनियाँ, अरबी)",
          ],
          [
            "**SAARC (सार्क)**",
            "सन् **१९८५ डिसेम्बर ८** (ढाका); सचिवालय स्थापना १९८७ जन १७",
            "सचिवालय: **काठमाडौँ (ठमेल/त्रिदेवी मार्ग)**; **८ सदस्य** (अफगानिस्तान ८औँ २००७ मा!)",
          ],
          [
            "**BIMSTEC**",
            "सन् **१९९७ जुन ६** (ब्याङ्कक घोषणा); नेपाल २००४ फेब्रुअरी ८ मा प्रवेश",
            "सचिवालय: **ढाका**; **७ सदस्य** (बंगलादेश, भुटान, भारत, म्यानमार, नेपाल, श्रीलंका, थाइल्यान्ड)",
          ],
          [
            "**WTO (विश्व व्यापार संगठन)**",
            "सन् १९९५ जन १; नेपाल **१४७औँ सदस्य (२००४ अप्रिल २३)**",
            "मुख्यालय: **जेनेभा (स्विट्जरल्यान्ड)** (नेपाल पहिलो LDC प्रवेश!)",
          ],
        ],
        "प्रमुख अन्तर्राष्ट्रिय र क्षेत्रीय संगठनहरूको परीक्षा सारांश",
      ),
    ],
    lessonEn: [
      p(
        "Also keep UN Principal Organs & Specialized Headquarters crisp:\n- **Security Council (UNSC):** 15 members — **5 Permanent (`P5` with Veto power: USA, UK, France, Russia, China)** + 10 elected for 2-year terms.\n- **6 Principal Organs:** Only the **International Court of Justice (ICJ)** sits outside New York — in **The Hague, Netherlands** (15 judges, 9-year terms).\n- **Geneva Cluster:** **WHO, ILO, WTO, WIPO, UNHCR, WMO** all sit in **Geneva**; **UNESCO** sits in **Paris**; **FAO & WFP** sit in **Rome**; **World Bank & IMF** sit in **Washington D.C.**; **ADB** sits in **Manila**.",
      ),
    ],
    noteNe: [
      p(
        "**नेपालको गर्व र मिति:** (१) सार्कको प्रथम महासचिव = **अबुल अहसान (बंगलादेश)**; नेपालका प्रथम महासचिव = **यादवकान्त सिलवाल**; अनि **सार्क सचिवालय काठमाडौँ** मा पर्छ! (२) नेपाल **संयुक्त राष्ट्र संघको सदस्य १९५५ डिसेम्बर १४ (२०१२ मङ्सिर २९)** मा बनेको हो!",
      ),
    ],
    noteEn: [
      p(
        "Check SAARC vs BIMSTEC overlap: **Bangladesh, Bhutan, India, Nepal, Sri Lanka** belong to BOTH; Pakistan, Afghanistan, Maldives are in SAARC only; **Myanmar & Thailand** sit in BIMSTEC!",
      ),
    ],
    exampleNe: [
      p(
        "कुन–कुन २ दक्षिण एसियाली सार्क राष्ट्रहरू **BIMSTEC** मा छैनन् र कुन २ दक्षिणपूर्वी एसियाली राष्ट्र **BIMSTEC** मा छन् ?",
      ),
      step(
        1,
        "SAARC मात्र (BIMSTEC बाहिर): **पाकिस्तान, अफगानिस्तान, माल्दिभ्स** (३ देश); ASEAN बाट BIMSTEC मा: **म्यानमार र थाइल्यान्ड**।",
      ),
    ],
    exampleEn: [
      p("Where are the headquarters of **ICJ**, **UNESCO**, and **ADB (Asian Development Bank)** located?"),
      step(1, "**ICJ** → The Hague; **UNESCO** → Paris; **ADB** → Mandaluyong/Manila (Philippines)."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नेपाल **संयुक्त राष्ट्र संघ (UNO)** र **विश्व व्यापार संगठन (WTO)** को सदस्य क्रमशः कहिले बनेको हो ?")],
      en: [
        p(
          "When did Nepal join the **United Nations (UNO)** and the **World Trade Organization (WTO)** respectively?",
        ),
      ],
      options: [
        opt("a", "१९४५ अक्टोबर २४ / १९९५ जन १", "1945 Oct 24 / 1995 Jan 1"),
        opt("b", "१९५५ डिसेम्बर १४ / २००४ अप्रिल २३", "1955 Dec 14 / 2004 April 23"),
        opt("c", "१९८५ डिसेम्बर ८ / १९९७ जुन ६", "1985 Dec 8 / 1997 June 6"),
        opt("d", "१९५० डिसेम्बर / २००८ मे", "1950 Dec / 2008 May"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "ती क्रमशः UN र WTO को स्थापना मिति हुन्, नेपाल सदस्य बनेको होइन।",
            en: "Those are founding dates of the UN and WTO, not Nepal's accession.",
          },
          c: { ne: "ती सार्क र बिम्स्टेक स्थापना मिति हुन्।", en: "Those are SAARC and BIMSTEC founding dates." },
          d: { ne: "गलत मिति।", en: "Incorrect accession dates." },
        }),
        explanation: {
          ne: [p("नेपाल **१९५५ डिसेम्बर १४** मा UN सदस्य र **२००४ अप्रिल २३** मा WTO को १४७औँ सदस्य बनेको हो।")],
          en: [
            p(
              "Nepal became a UN member on **14 December 1955** and the 147th WTO member on **23 April 2004**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t9-nepal-banking-nrb-rbb-nbl-prep",
    titleNe: "नेपाल बैङ्किङ सेवा परीक्षा (NRB / RBB / NBL / ADBL): ऐन, CRR/SLR, KYC र AML",
    titleEn: "Nepal Banking Exam Prep (NRB, RBB, NBL, ADBL): NRB Act, BAFIA, KYC, AML & Monetary Ratios",
    prefix: "Banking Prep: NRB, RBB, NBL & BAFIA",
    lessonNe: [
      p(
        "**नेपाल राष्ट्र बैङ्क (NRB — स्थापना २०१३ वैशाख १४)**, **नेपाल बैङ्क लिमिटेड (प्रथम बैंक — १९९४ कार्तिक ३०)**, **राष्ट्रिय वाणिज्य बैङ्क (RBB — २०२२)** र **कृषि विकास बैङ्क (ADBL — २०२४)** को लिखित तथा मौखिक परीक्षामा **NRB Act 2058, BAFIA 2073, Banking Offence & Punishment Act 2064, AML/CFT र Basel III** नियमित सोधिन्छन्!",
      ),
      table(
        ["नेपाल बैङ्किङ अवधारणा / ऐन", "कानुनी व्यवस्था र वर्गीकरण", "परीक्षा मुख्य बुँदा"],
        [
          [
            "**BAFIA 2073 (बैंक वर्गीकरण)**",
            "**क** = वाणिज्य, **ख** = विकास, **ग** = वित्त, **घ** = लघुवित्त, (+ पूर्वाधार विकास बैंक)",
            "क वर्ग (Commercial): **Letter of Credit (LC)** र सम्पूर्ण विदेशी विनिमय कारोबार अधिकार",
          ],
          [
            "**NRB Act 2058 (केन्द्रीय बैङ्क)**",
            "नोट निष्कासन एकाधिकार, मुद्रास्फीति नियन्त्रण, **बैंकहरूको बैंक र अन्तिम ऋणदाता**",
            "गभर्नरको कार्यकाल = **५ वर्ष**; सञ्चालक समिति (Board) = ७ सदस्य",
          ],
          [
            "**CRR र SLR (तरलता औजार)**",
            "**CRR** = NRB मा बिना ब्याज राखिने नगद अनुपात; **SLR** = नगद + सरकारी ऋणपत्र",
            "अत्यधिक कर्जा/महँगी रोक्न NRB ले **CRR र Bank Rate बढाउँछ**",
          ],
          [
            "**KYC, CDD र AML (सम्पत्ति शुद्धीकरण)**",
            "Know Your Customer + Money Laundering Prevention Act 2064 (FIU नेपाल)",
            "नगद कारोबार सीमा (**Rs 10 Lakh+**) मा **TTR (Threshold)** र शंकास्पदमा **STR** रिपोर्ट!",
          ],
        ],
        "नेपाल बैङ्किङ लोकसेवा (Assistant / Officer Level) सार तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Essential Nepal Banking Milestones & Concepts:\n- **First Bank of Nepal:** **Nepal Bank Limited (NBL)** founded on `1994 Kartik 30 BS` (`Nov 15, 1937`) under Juddha Shumsher; **First Paper Notes** (`Mohar 5, 10, 100`) issued in `2002 Ashwin 1` by Sadar Mulukikhana!\n- **Nepal Rastra Bank (NRB):** Established `2013 Baisakh 14 BS` under NRB Act 2012; current **NRB Act 2058** governs autonomy & monetary policy.\n- **Financial Literacy Ratios:** **NPL (Non-Performing Loan)** occurs when principal/interest defaults past **90 days** (`Pass 0–1m, Watchlist 1–3m, Substandard 3–6m, Doubtful 6–12m, Loss >12m`!); **CD Ratio (Credit-to-Deposit)** caps how much deposit a bank lends out safely.",
      ),
    ],
    noteNe: [
      p(
        "**NRB / RBB परीक्षा रट्नुपर्ने क्रोनोलोजी:** प्रथम बैंक (**NBL १९९४**), प्रथम कागजी नोट (**२००२ असोज १**), राष्ट्र बैङ्क (**२०१३ वैशाख १४**), RBB (**२०२२ माघ १०**), ADBL (**२०२४ माघ ७**), र सम्पत्ती शुद्धीकरण **TTR सीमा रु. १० लाख (१ दिनमा एउटै/पटक-पटक कारोबार)**!",
      ),
    ],
    noteEn: [
      p(
        "Distinguish **NPA Loan Classification**: **Pass (Active/0–1m)** and **Watchlist (1–3m)** remain Performing; once overdue **beyond 90 days (3 months)** it turns **Non-Performing (Substandard → Doubtful → Bad/Loss)** requiring higher loan-loss provisioning!",
      ),
    ],
    exampleNe: [
      p(
        "कुनै ग्राहकले एउटै दिनमा बैङ्कमा **रु. १२ लाख नगद** जम्मा गर्दा NRB को वित्तीय जानकारी इकाइ (FIU-Nepal) मा कुन प्रतिवेदन पठाउनुपर्छ ?",
      ),
      step(
        1,
        "नेपालमा एकै दिनमा **रु. १० लाख वा सोभन्दा बढी** नगद कारोबार हुँदा अनिवार्य रूपमा **Threshold Transaction Report (TTR)** पठाउनुपर्छ (शंकास्पद भए अलगै **STR**)!",
      ),
    ],
    exampleEn: [
      p(
        "Under BAFIA 2073, which licensed class handles international Letters of Credit (LC) freely across all sectors?",
      ),
      step(
        1,
        "**Class 'A' Commercial Banks** (`क वर्गका वाणिज्य बैङ्कहरू`) enjoy full wholesale, retail, LC, and foreign exchange authority.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "नेपालको प्रथम वाणिज्य बैंक **नेपाल बैङ्क लिमिटेड (१९९४ कार्तिक ३०)** पछि देशको केन्द्रीय बैङ्क **नेपाल राष्ट्र बैङ्क (NRB)** को स्थापना कहिले भएको थियो ?",
        ),
      ],
      en: [p("On which BS date was **Nepal Rastra Bank (NRB)** established as Nepal's central bank?")],
      options: [
        opt("a", "२०१३ वैशाख १४", "2013 Baisakh 14"),
        opt("b", "१९९४ कार्तिक ३०", "1994 Kartik 30"),
        opt("c", "२०२२ माघ १०", "2022 Magh 10"),
        opt("d", "२०५८ माघ १७", "2058 Magh 17"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "१९९४ कार्तिक ३० नेपाल बैङ्क लिमिटेडको स्थापना मिति हो।",
            en: "1994 Kartik 30 marks Nepal Bank Ltd founding.",
          },
          c: {
            ne: "२०२२ माघ १० राष्ट्रिय वाणिज्य बैङ्क (RBB) को स्थापना हो।",
            en: "2022 Magh 10 marks RBB founding.",
          },
          d: {
            ne: "२०५८ माघ १७ प्रचलित NRB ऐन २०५८ जारी भएको मिति हो।",
            en: "2058 Magh 17 marks NRB Act 2058 enactment.",
          },
        }),
        explanation: {
          ne: [p("**नेपाल राष्ट्र बैङ्क** को स्थापना वि.सं. **२०१३ वैशाख १४** (२६ अप्रिल १९५६) मा भएको हो।")],
          en: [
            p(
              "**Nepal Rastra Bank (NRB)** was formally established on **2013 Baisakh 14 BS** (26 April 1956).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t10-loksewa-governance-civil-service-act",
    titleNe: "सार्वजनिक व्यवस्थापन र निजामती सेवा ऐन: सुशासन, समावेशिता र कर्मचारी दायित्व",
    titleEn: "Public Management & Civil Service Act (Loksewa): Governance, RTI & Reservation",
    prefix: "Loksewa Governance: Act & Good Governance",
    lessonNe: [
      p(
        "खरिदार, नायब सुब्बा र शाखा अधिकृतको द्वितीय/तृतीय पत्र तथा प्रशासनिक परीक्षणमा **सुशासन (Good Governance — ऐन २०६४)**, **सूचनाको हक (RTI २०६४ — १५ दिनभित्र सूचना)**, र **निजामती सेवा ऐन २०४९** का मूल प्रावधान मुख्य प्रश्न बन्छन्।",
      ),
      table(
        ["सार्वजनिक प्रशासन विषय", "कानुनी व्यवस्था र संख्या", "मुख्य परीक्षा विवरण"],
        [
          [
            "**निजामती समावेशी सिट (४५% कोटा विभाजन)**",
            "बाँकी ५५% खुला प्रतिस्पर्धा; **४५% आरक्षित सिटलाई १००% मान्दा**:",
            "महिला **३३%**, आदिवासी/जनजाति **२७%**, मधेसी **२२%**, दलित **९%**, अपाङ्ग **५%**, पिछडिएको क्षेत्र **४%**!",
          ],
          [
            "**सूचनाको हक (RTI २०६४)**",
            "नागरिकले लिखित निवेदन दिए **१५ दिनभित्र** सूचना दिनुपर्ने",
            "तत्काल जीवन–सुरक्षामा **२४ घण्टाभित्र**; सूचना अधिकारी अनिवार्य",
          ],
          [
            "**सुशासनका आधारभूत स्तम्भ**",
            "विधिको शासन, पारदर्शिता, जवाफदेहिता, सहभागिता, प्रभावकारिता",
            "**नागरिक वडापत्र (Citizen Charter)** कार्यालयको देखिने स्थानमा अनिवार्य",
          ],
          [
            "**निजामती आचरण र सजाय**",
            "राजनैतिक तटस्थता, समयपालन र **सम्पत्ति विवरण ६० दिनभित्र**",
            "भ्रष्टाचार/फौजदारी कसुरमा भविष्यमा सरकारी सेवा अयोग्य बर्खास्ती",
          ],
        ],
        "निजामती सेवा र सुशासनका अनिवार्य संवैधानिक तथा कानुनी अंकहरू",
      ),
    ],
    lessonEn: [
      p(
        "Remember two exact quantitative tables in Nepal's Civil Service & Governance exams:\n1. **45% Reservation Breakdown (out of 100% of reserved pool):** Women **33%** + Janajati **27%** + Madhesi **22%** + Dalit **9%** + Persons with Disability **5%** + Backward Regions (`९ दुर्गम जिल्ला`: Achham, Kalikot, Jajarkot, Jumla, Dolpa, Bajhang, Bajura, Mugu, Humla) **4%** = `100%`!\n2. **Age Limits for Entry:** General Civil Service Gazetted/Non-Gazetted: **18–35 years** for Men, up to **40 years** for Women & Persons with Disability; Mandatory retirement age under Civil Service Act 2049 is **58 years**.",
      ),
    ],
    noteNe: [
      p(
        "**समावेशी प्रतिशत क्रमैसँग रट्ने सूत्र:** `३३ + २७ + २२ + ९ + ५ + ४ = १००` (**म–ज–म–द–अ–पि**) र प्रचलित निजामती सेवा ऐन २०४९ अनुसार **अवकाश उमेर ५८ वर्ष** अनि निवेदनमा **सूचनाको हक (RTI) १५ दिन**!",
      ),
    ],
    noteEn: [
      p(
        "Citizen Charter (`नागरिक वडापत्र`) lists exact **required documents, service fees, timeline, and responsible desk officer** prominently outside public offices for transparent accountability!",
      ),
    ],
    exampleNe: [
      p(
        "निजामती सेवाको ४५% समावेशी कोटालाई १००% मान्दा **महिला** र **मधेसी** समूहका लागि कति–कति प्रतिशत सिट छुट्याइएको छ ?",
      ),
      step(1, "**महिला ३३%** र **मधेसी २२%** (जनजाति २७%, दलित ९%, अपाङ्ग ५%, पिछडिएको ४%)।"),
    ],
    exampleEn: [
      p(
        "Under Nepal's Right to Information Act 2064, within how many days must an Information Officer respond to a regular written request?",
      ),
      step(
        1,
        "Within **15 days** (or within **24 hours** if life and personal liberty are at immediate risk!).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "नेपालको सूचनाको हकसम्बन्धी ऐन २०६४ अनुसार सामान्य लिखित निवेदन प्राप्त भएको सामान्यतः अधिकतम कति **दिनभित्र** सूचना अधिकारीले सूचना उपलब्ध गराउनुपर्दछ ?",
        ),
      ],
      en: [
        p(
          "Under Nepal's Right to Information Act 2064, within how many **days** must an Information Officer normally provide requested public information?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 15,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "सूचनाको हक ऐन २०६४ अनुसार सामान्य निवेदनमा **१५ दिनभित्र** सूचना उपलब्ध गराउनुपर्दछ (जीवन सुरक्षामा २४ घण्टाभित्र)।",
            ),
          ],
          en: [p("The standard deadline under the Right to Information Act 2064 is **15 days**.")],
        },
      },
    },
  },
  // ── Loksewa IQ Speed Tricks (4 topics under ent-iq-core) ─────────────────────
  {
    parentCode: "ent-iq-core",
    code: "ent-iq-t5-coding-decoding-blood-relations",
    titleNe: "लोकसेवा IQ: कोडिङ–डिकोडिङ (`EJOTY` सूत्र) र रगतको नाता (Blood Relations) सर्टकट",
    titleEn: "Loksewa IQ Mastery: Alphabet Coding-Decoding (EJOTY) & Family Tree Blood Relations",
    prefix: "Loksewa IQ 5: Coding & Blood Relations",
    lessonNe: [
      p(
        "खरिदार, नासु, अधिकृत र CMAT/Banking IQ मा **Coding–Decoding** र **Blood Relations** का प्रश्नहरू केवल **१५ सेकेन्डमा** मिलाउन **`EJOTY` वर्णमाला स्थान** र **पुस्ता–चिह्न रेखाचित्र (Tree Notation)** प्रयोग गरिन्छ!",
      ),
      table(
        ["IQ प्रविधि", "द्रुत सूत्र / चिह्न प्रणाली", "तत्काल उदाहरण"],
        [
          [
            "**`EJOTY` स्थान सूत्र**",
            "`E=5, J=10, O=15, T=20, Y=25`",
            "`M`? `J=10` पछि ३ कदम → **13**; `W`? `T=20` पछि ३ → **23**!",
          ],
          [
            "**विपरीत अक्षर (Sum = 27)**",
            "विपरीत अक्षर स्थानको योग सधैँ **२७**",
            "`A(1) ↔ Z(26)`, `K(11) ↔ P(16)`, `M(13) ↔ N(14)` (`27 - pos`)",
          ],
          [
            "**Blood Relation चिह्न**",
            "पुरुष: `[+]` वर्ग, महिला: `(-)` वृत्त; **पुस्ता ↑↓**; दम्पती `=` ; दाजुभाइ `—`",
            "केवल १ पुस्ता तल/माथि रेखा कोर्नासाथ भ्रम शून्य!",
          ],
        ],
        "Coding–Decoding र Blood Relations का अचुक सर्टकट",
      ),
    ],
    lessonEn: [
      p(
        "Two quick-solve strategies for Loksewa & Banking IQ:\n1. **Forward vs Opposite Alphabet Coding:** First test `±k` shift on the first two letters; if shifts look irregular (`B → Y`, `C → X`), compute **`27 - Position`** immediately (`Opposite letter pairs`: **A-Z, B-Y, C-X, D-W, E-V, F-U, G-T, H-S, I-R, J-Q, K-P, L-O, M-N**!).\n2. **Blood Relation 'My' Anchor Method:** On phrasing traps like *'He is the son of the **only son of my grandfather**'*, always split backwards starting at **`my`** — *only son of my grandfather* = **my father**, whose *son* = **myself or my brother**!",
      ),
    ],
    noteNe: [
      p(
        "**सावधानी (Gender Trap):** `'A is B's brother'` ले **B पुरुष कि महिला भनी कहिल्यै खुलाउँदैन!** प्रश्नले *'How is B related to A?'* सोधेमा यदि B को लिङ्ग खुलेको छैन भने उत्तर **'Cannot be determined (Brother or Sister)'** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Remember `'My father's only child'` vs `'My father's only son'`: if the speaker is female, *only son* is her brother, whereas *only child* is herself!",
      ),
    ],
    exampleNe: [
      p(
        "यदि `NEPAL` लाई `+2` क्रममा `PGPCN` लेखिन्छ र `KATHMANDU` को प्रत्येक अक्षर उल्टो जोडी (`27 - pos`) बाट कोड गरिए `A` र `K` कसमा बदलिन्छन् ?",
      ),
      step(1, "`A(1) → 27 - 1 = 26` (**Z**); `K(11) → 27 - 11 = 16` (**P**)!"),
    ],
    exampleEn: [
      p(
        "Pointing to a photograph, Asha says, *'He is the only son of my mother's father.'* How is the man related to Asha?",
      ),
      step(
        1,
        "`mother's father` = Asha's maternal grandfather → his `only son` = **Asha's Maternal Uncle (मामा)**!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "एउटा तस्वीरतिर देखाउँदै सञ्जयले भन्यो, *'ऊ मेरो हजुरबुबाको एक मात्र छोराकी एक मात्र बहिनीको छोरो हो।'* तस्वीरको व्यक्ति सञ्जयको को पर्दछ ?",
        ),
      ],
      en: [
        p(
          "Pointing to a boy, Sanjay says, *'He is the son of the only sister of the only son of my grandfather.'* How is the boy related to Sanjay?",
        ),
      ],
      options: [
        opt("a", "दाइ / भाइ (Brother)", "Brother"),
        opt("b", "फुपूको छोरो (Cousin)", "Cousin (Aunt's son)"),
        opt("c", "मामा (Maternal Uncle)", "Maternal Uncle"),
        opt("d", "काका (Paternal Uncle)", "Paternal Uncle"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "एक मात्र बहिनी (फुपू) को छोरो दाजुभाइ होइन, फुपू–भाइ (Cousin) हुन्छ।",
            en: "Sister's son is a cousin, not brother.",
          },
          c: { ne: "यहाँ आमा पक्ष (मावली) उल्लेख छैन।", en: "No maternal link is specified." },
          d: {
            ne: "बुबाकी बहिनीको छोरो भएकाले एक पुस्ता तलको Cousin हो, Uncle होइन।",
            en: "Aunt's son sits in Sanjay's generation (Cousin).",
          },
        }),
        explanation: {
          ne: [
            p(
              "`मेरो हजुरबुबाको एक मात्र छोरा` = सञ्जयका बुबा → `उनकी बहिनी` = सञ्जयकी फुपू → `फुपूको छोरो` = **फुपू–चेला भाइ (Cousin)**।",
            ),
          ],
          en: [
            p(
              "Grandfather's only son = Sanjay's father → father's sister = Sanjay's paternal aunt → aunt's son = **Cousin**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-iq-core",
    code: "ent-iq-t6-direction-sense-ranking-seating",
    titleNe: "लोकसेवा IQ: दिशा ज्ञान (Shadow & पाइथागोरस), क्रम/स्थान निर्धारण (Ranking) र बसाइ",
    titleEn: "Loksewa IQ Mastery: Direction Sense Shadows, Ranking Order & Circular Seating",
    prefix: "Loksewa IQ 6: Direction, Ranking & Seating",
    lessonNe: [
      p(
        "दिशा, पङ्क्ति क्रम (**Ranking**) र वृत्ताकार बसाइ (**Seating Arrangement**) प्रश्नहरू बिना स्केच अनुमान नगरी ठ्याक्कै ३ सूत्रबाट हल हुन्छन्:",
      ),
      table(
        ["IQ प्रकार", "अचुक सूत्र र नियम", "तत्काल प्रयोग"],
        [
          [
            "**पङ्क्तिमा कुल संख्या**",
            "$\\text{Total} = (\\text{Left} + \\text{Right}) - 1$",
            "एकै व्यक्ति बायाँबाट ७औँ र दायाँबाट १२औँ भए कुल $= 7 + 12 - 1 = \\mathbf{18}$",
          ],
          [
            "**बिहान/साँझ छाया (Shadow)**",
            "**बिहान** (सूर्य पूर्व → छाया **पश्चिम**); **साँझ** (सूर्य पश्चिम → छाया **पूर्व**)",
            "छाया व्यक्तिको बायाँ परे व्यक्ति **उत्तर** फर्किएको हुन्छ (बिहानमा)!",
          ],
          [
            "**न्यूनतम दूरी (Displacement)**",
            "उत्तर–दक्षिण घटाउनुहोस्, पूर्व–पश्चिम घटाउनुहोस्, अनि $\\sqrt{\\Delta x^2 + \\Delta y^2}$",
            "पूर्व ३ कि.मि. + उत्तर ४ कि.मि. → सीधी दूरी $= \\sqrt{3^2+4^2} = \\mathbf{5\\text{ km}}$",
          ],
          [
            "**Circular Seating (केन्द्रतिर)**",
            "**दायाँ = घडीको उल्टो (Anti-clockwise)**; **बायाँ = घडीको दिशा (Clockwise)**",
            "बाहिर फर्किएको भए ठ्याक्कै उल्टो!",
          ],
        ],
        "दिशा, क्रम र बसाइ व्यवस्था IQ सूत्रहरू",
      ),
    ],
    lessonEn: [
      p(
        "Never skip the `− 1` in Ranking questions! A single person sitting at the `7th` spot from the left AND `12th` from the right gets counted **twice**, so always compute **`Total = L + R − 1`**, and reversely **`R = (Total + 1) − L`**.\n\n**Clockwise Rotation Trick for Directions:** Turning **Right** adds `+90°` clockwise (**N → E → S → W**); Turning **Left** subtracts `−90°` (**N → W → S → E**). Opposite turns cancel (`1 Right + 1 Left = 0 net turn`)!",
      ),
    ],
    noteNe: [
      p(
        "**ओभरल्याप (Overlap) पङ्क्ति नियम:** दुई व्यक्तिबिच जम्मा कति जना छन् भनी सोध्दा यदि $L + R > \\text{Total}$ भए (अर्थात् दुवै एकअर्कालाई पार गरेमा) बीचको संख्या $= (L + R - \\text{Total}) - 2$ हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Shadow shortcuts (`Morning Sun = East`): Facing **North** casts shadow to your **Left**; Facing **South** casts shadow to your **Right** (flip both in Evening Sun = West!).",
      ),
    ],
    exampleNe: [
      p("४० विद्यार्थीको पङ्क्तिमा गीता दायाँबाट १५औँ स्थानमा छिन् भने बायाँबाट उनको स्थान कतिऔँ हुन्छ ?"),
      step(
        1,
        "$\\text{Left} = (\\text{Total} + 1) - \\text{Right} = (40 + 1) - 15 = \\mathbf{26\\text{औँ स्थान}}$।",
      ),
    ],
    exampleEn: [
      p(
        "Suman walks 10 m North, turns Right for 6 m, turns Right again for 2 m. Find straight-line distance from start.",
      ),
      step(
        1,
        "Net North $= 10 - 2 = 8\\text{ m}$, East $= 6\\text{ m}$ → Distance $= \\sqrt{8^2 + 6^2} = \\sqrt{100} = \\mathbf{10\\text{ m}}$ North-East!",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एउटा लाइनमा बिनोद अगाडिबाट **१३औँ** स्थानमा र पछाडिबाट **१८औँ** स्थानमा उभिएका छन् भने त्यस लाइनमा जम्मा कति जना मानिस छन् ?",
        ),
      ],
      en: [
        p(
          "In a queue, Binod stands **13th from the front** and **18th from the back**. How many total people are in the queue?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 30,
        tolerance: 0,
        explanation: {
          ne: [p("कुल संख्या $= (13 + 18) - 1 = 31 - 1 = 30$ जना।")],
          en: [p("$\\text{Total} = 13 + 18 - 1 = 30$.")],
        },
      },
    },
  },
  {
    parentCode: "ent-iq-core",
    code: "ent-iq-t7-syllogism-venn-logical-deduction",
    titleNe: "लोकसेवा IQ: Syllogism (कथन–निष्कर्ष) र भेन चित्र (Venn Diagram) तर्कशास्त्र",
    titleEn: "Loksewa IQ Mastery: Syllogisms (All / Some / No) & Categorical Venn Diagrams",
    prefix: "Loksewa IQ 7: Syllogisms & Venn Logic",
    lessonNe: [
      p(
        "कथन र निष्कर्ष (**Syllogism**) प्रश्नमा बाहिरी वास्तविक ज्ञान नमिसाई केवल **दिइएको कथनमात्र १००% सत्य** मानी कम्तीमा बन्ने भेन चित्र (**Basic Venn Diagram**) को आधारमा निश्चित निष्कर्ष (**Definite Conclusions**) छुट्याउनुपर्छ!",
      ),
      table(
        ["कथन प्रकार", "आधारभूत भेन अर्थ", "के निश्चित (True) हुन्छ / हुँदैन ?"],
        [
          [
            "**All A are B**",
            "$A$ वृत्त पूरै $B$ भित्र",
            "`Some B are A` सधैँ **True**; तर `All B are A` सधैँ निश्चित **हैन**!",
          ],
          [
            "**Some A are B**",
            "$A$ र $B$ आंशिक काटिएका",
            "`Some B are A` **True**; तर `Some A are NOT B` निश्चित **हैन** (सबै पनि हुन सक्छन्!)",
          ],
          ["**No A is B**", "$A$ र $B$ पूर्ण अलग", "`No B is A` **True** र `Some A are not B` पनि **True**"],
          [
            "**Either–Or (या त १ या २)**",
            "कुनै १ पक्का नहुने तर Complementary जोडी",
            "`Some A are B` + `No A is B` दुवै अलग-अलग असत्य भए **Either I or II** सही!",
          ],
        ],
        "Syllogism का निश्चित निष्कर्ष नियम",
      ),
    ],
    lessonEn: [
      p(
        "Four strict Syllogism Golden Rules (avoid intuitive errors!):\n1. **Ignore Real-World Truth:** Even if a premise reads *'All rivers are mountains'*, obey the premise strictly.\n2. **Negative from Two Positives is IMPOSSIBLE:** Positive statements (`All / Some`) NEVER produce a guaranteed negative (`No / Some not`) definite conclusion!\n3. **Positive Statement Does Not Imply Its Own Negative:** *'Some books are pens'* does NOT guarantee *'Some books are not pens'* (because ALL books could be pens cleanly inside a larger Pens circle!).\n4. **Check 'Possibility' vs 'Definite':** A conclusion holds **definitely** ONLY if it remains true across **ALL valid Venn diagrams**!",
      ),
    ],
    noteNe: [
      p(
        "**सबैभन्दा धेरै फँस्ने नियम:** `'Some X are Y'` कथनबाट `'Some X are NOT Y'` निष्कर्ष **कहिल्यै निश्चित रूपले निस्कँदैन** — अनि दुई सकारात्मक कथनबाट नकारात्मक (`No / Not`) निष्कर्ष **आउँदैन!**",
      ),
    ],
    noteEn: [
      p(
        "Either-Or Test: Check (1) Same subject & predicate terms (`Cats` & `Dogs`), (2) Both individual conclusions fail separately, and (3) One is positive + one is negative (**Some + No** or **All + Some not**)!",
      ),
    ],
    exampleNe: [
      p(
        "कथन: (१) *All stars are moons.* (२) *Some moons are planets.* → निष्कर्ष: I. *All planets are stars.* II. *Some moons are stars.*",
      ),
      step(1, "निष्कर्ष I: `planets` र `stars` बीच कुनै सीधा सम्बन्ध अनिवार्य छैन → **गलत**।"),
      step(2, "निष्कर्ष II: सबै तारा चन्द्रमाभित्र भएकाले कम्तीमा केही चन्द्रमा तारा अवश्य छन् → **केवल II सत्य**!"),
    ],
    exampleEn: [
      p("Choose the right Venn diagram linking **Asia, Nepal, and Kathmandu**."),
      step(
        1,
        "Three concentric nested circles: **Kathmandu** entirely inside **Nepal**, and **Nepal** entirely inside **Asia**!",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "कथन: (१) **सबै कलम कापी हुन् (All pens are copies)** (२) **सबै कापी झोला हुन् (All copies are bags)**। तलका निष्कर्षमध्ये कुन **निश्चित रूपमा सत्य** छ ?",
        ),
      ],
      en: [
        p(
          "Statements: (1) *All pens are copies.* (2) *All copies are bags.* Which conclusion follows **with 100% certainty**?",
        ),
      ],
      options: [
        opt("a", "सबै झोला कलम हुन् (All bags are pens)", "All bags are pens"),
        opt(
          "b",
          "सबै कलम झोला हुन् (All pens are bags) र केही झोला कलम हुन्",
          "All pens are bags (and Some bags are pens)",
        ),
        opt("c", "कुनै झोला कलम होइन", "No bag is a pen"),
        opt("d", "केवल I (सबै झोला कलम) मात्र सत्य", "Only 'All bags are pens'"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "बाहिरी ठूलो वृत्त 'झोला' सबै भित्री सानो वृत्त 'कलम' नहुन सक्छ।",
            en: "All outer Bags need not lie inside inner Pens.",
          },
          c: {
            ne: "दुई सकारात्मक कथनबाट नकारात्मक निष्कर्ष निस्कँदैन।",
            en: "Negative conclusion cannot follow two universal affirmatives.",
          },
          d: { ne: "उल्टो निष्कर्ष गलत छ।", en: "Converse 'All bags are pens' fails." },
        }),
        explanation: {
          ne: [
            p(
              "कलम $\\subset$ कापी $\\subset$ झोला भएकाले **सबै कलम झोला हुन्** र **केही झोला कलम हुन्** दुवै पूर्णतः सत्य छन्।",
            ),
          ],
          en: [
            p(
              "Concentric circles (`Pens ⊂ Copies ⊂ Bags`) guarantee **All pens are bags** and therefore **Some bags are pens**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "ent-iq-core",
    code: "ent-iq-t8-clocks-calendars-dice-cube-tricks",
    titleNe: "लोकसेवा IQ: घडी कोण (`|30H−5.5M|`), पात्रो बार (Odd Days) र पासा (Dice) सर्टकट",
    titleEn: "Loksewa IQ Mastery: Clock Angle Formula, Calendar Odd Days & Dice Opposite Tricks",
    prefix: "Loksewa IQ 8: Clocks, Calendars & Dice",
    lessonNe: [
      p(
        "घडीको सुई बीचको कोण, मितिको बार पत्ता लगाउने **पात्रो (Calendar Odd Days)** र **पासा (Dice)** का प्रश्नहरू लोकसेवामा केवल एक लाइनको सूत्रबाट हल हुन्छन्:",
      ),
      m("\\theta = |30H - 5.5M| \\quad (\\text{वा } \\frac{11}{2}M - 30H)"),
      table(
        ["विषय", "अचुक सूत्र र नियम", "उदाहरण"],
        [
          [
            "**घडी कोण (`θ`)**",
            "`|30H − 5.5M|` (यदि $>180^\\circ$ आए `360° − θ` लिनुहोस्!)",
            "**३:२० बजे**: `|30(3) − 5.5(20)| = |90 − 110|` = **$20^\\circ$**",
          ],
          [
            "**सुई खप्टिने / $180^\\circ$**",
            "१२ घण्टामा **११ पटक** ($0^\\circ$ र $180^\\circ$), २४ घण्टामा **२२ पटक**; $90^\\circ$ = २२/४४ पटक!",
            "घडी र ऐना समय: **`11:60` (वा `23:60`) बाट घटाउने!**",
          ],
          [
            "**पात्रो (Odd Days)**",
            "साधारण वर्ष = **१ अतिरिक्त दिन**; अधिक वर्ष (Leap) = **२ दिन**",
            "२०२४ Leap वर्ष (४ ले भाग जाने; शताब्दी ४०० ले भाग जाने!)",
          ],
          [
            "**पासा (Two-View Rule)**",
            "दुई चित्रमा **१ अंक साझा** भए **Clockwise घुमाउने**; **२ साझा** भए बाँकी विपरीत!",
            "Standard Dice: **विपरीत सतह योग $= 7$** (`1↔6, 2↔5, 3↔4`)",
          ],
        ],
        "घडी, पात्रो र पासाका सुपर-फास्ट लोकसेवा सूत्रहरू",
      ),
    ],
    lessonEn: [
      p(
        "Speed rules for exam day:\n- **Mirror Clock Time:** Subtract given clock reading from **`11:60`** (for times 1:00–10:59) or **`23:60`** (for 11:00–12:59)! Check `3:40` in a mirror → `11:60 − 3:40 = **8:20**`!\n- **Century Leap Year Check:** Years ending in `00` (`1700, 1800, 1900, 2100`) are **NOT** leap years unless divisible by **400** (`1600, 2000, 2400` ARE leap years!).\n- **Single-Common-Face Dice Rule:** Write the common number twice, step clockwise around both views, and vertical pairs automatically match opposite faces!",
      ),
    ],
    noteNe: [
      p(
        "**शताब्दी अधिक वर्ष (Leap Century Trap):** `1900` र `2100` लाई ४ ले भाग त जान्छ तर शताब्दी वर्ष भएकाले **४०० ले भाग नजाने हुँदा ती Leap Year होइनन्** (`2000` र `2400` मात्र हुन्)!",
      ),
    ],
    noteEn: [
      p(
        "Reflex angle check: Whenever `|30H − 5.5M|` yields $> 180^\\circ$ (such as at `10:10` → `245°`), remember the **smaller interior angle** is `360° − 245° = **115°**`!",
      ),
    ],
    exampleNe: [
      p("घडीमा **४:३० (साढे चार)** बज्दा घण्टा र मिनेट सुई बीचको कोण कति डिग्री हुन्छ ?"),
      step(1, "$\\theta = |30(4) - 5.5(30)| = |120 - 165| = \\mathbf{45^\\circ}$।"),
    ],
    exampleEn: [
      p(
        "If Tuesday falls on January 1st of a non-leap year, which weekday falls on December 31st of that same year?",
      ),
      step(
        1,
        "A standard 365-day year starts AND **ends on the exact same weekday** (`364 = 52×7` full weeks after Day 1) → **Tuesday**! (In a leap year, Dec 31 advances +1 to Wednesday).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("घडीमा ठीक **२:२० बजे** घण्टा र मिनेटको सुई बीचको सानो कोण कति **डिग्री** हुन्छ ?")],
      en: [
        p(
          "Calculate the smaller angle (in **degrees**) between the hour hand and minute hand of a clock at **2:20**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 50,
        tolerance: 0,
        explanation: {
          ne: [p("$\\theta = |30(2) - 5.5(20)| = |60 - 110| = 50^\\circ$।")],
          en: [p("$\\theta = |30 \\times 2 - 5.5 \\times 20| = |60 - 110| = 50^\\circ$.")],
        },
      },
    },
  },
];

/**
 * Wave 8 Expansion (Part B) — 4 Modern JS, React & Python Applied Topics
 * under `programming-digital-skills` (`prog-web-core` x2 & `prog-py-applied` x2).
 */
export const WAVE8_DEV_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "prog-web-core",
    code: "prog-web-t5-javascript-dom-events-fetch-api",
    titleNe: "आधुनिक JavaScript: DOM हेरफेर, Events, Async/Await र Fetch API",
    titleEn: "Modern JavaScript (ES6+): DOM Selection, Event Listeners & Async/Await Fetch API",
    prefix: "Web Dev 5: Modern JS & Fetch API",
    lessonNe: [
      p(
        "**HTML** ले वेबसाइटको कङ्काल बनाउँछ, **CSS** ले रूप र **JavaScript (JS)** ले त्यसमा **जीवन (Interactivity)** थप्छ। आधुनिक ES6+ JavaScript मा `const/let`, Arrow functions, **DOM Selection (`querySelector`)**, **`addEventListener`**, र ब्याकएन्ड सर्भरबाट लाइभ डेटा तान्ने **`async/await fetch()`** मुख्य स्तम्भ हुन्।",
      ),
      table(
        ["JS प्रविधि", "आधुनिक कोड नमुना", "कार्य र सर्वोत्तम बानी"],
        [
          [
            "**`const` vs `let`**",
            "`const api = '/v1/topics'; let count = 0;`",
            "पुन: मान नबदलिनेमा सधैँ **`const`**; पुरानो `var` नचलाउने!",
          ],
          [
            "**DOM & Events**",
            "`btn.addEventListener('click', () => box.classList.toggle('open'))`",
            "Inline `onclick=` को सट्टा JS बाट Event जोड्न सफा रहन्छ",
          ],
          [
            "**Array Methods**",
            "`.map()` (रूपान्तरण), `.filter()` (छान्ने), `.reduce()` (जम्मा गर्ने)",
            "`prices.filter(p => p > 500)` — मूल array नबिगारी (Immutable) काम",
          ],
          [
            "**`async / await` Fetch**",
            "`const res = await fetch(url); if (!res.ok) throw ...; const data = await res.json();`",
            "सर्भरबाट JSON डेटा ल्याई `try/catch` मा त्रुटि सम्हाल्ने!",
          ],
        ],
        "आधुनिक ES6+ JavaScript र Web API का मुख्य बुँदा",
      ),
    ],
    lessonEn: [
      p(
        "Understand three critical real-world JavaScript behaviors:\n1. **Strictly Check `res.ok` on `fetch()`:** `fetch()` ONLY rejects on network failure (like Wi-Fi off) — an HTTP `404` or `500` server error still resolves normally unless you check `if (!res.ok) throw new Error(...)`!\n2. **`preventDefault()` on Forms:** Inside `form.addEventListener('submit', (e) => { e.preventDefault(); ... })`, calling `e.preventDefault()` stops accidental full-page reloads so SPA/AJAX handlers run cleanly.\n3. **`===` vs `==`:** Always use strict equality **`===`** (`'5' === 5` is `false`), avoiding bizarre JS type-coercion bugs!",
      ),
    ],
    noteNe: [
      p(
        "**अत्यन्तै उपयोगी JS टिप्स:** सर्भरबाट आएको डेटा सधैँ पाठ (JSON String) हुन्छ, त्यसैले `fetch` पछि **`await res.json()`** (पनि `await` सहित!) चलाउन कहिल्यै नबिर्सनुहोस् — र `===` मात्र प्रयोग गर्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Avoid XSS vulnerabilities cleanly: Set user-generated strings using **`element.textContent = userInput`**, NEVER `element.innerHTML = userInput`!",
      ),
    ],
    exampleNe: [
      p(
        "यदि `const scores = [45, 82, 35, 91, 60];` भए पास भएका (`>= 40`) अंकमात्र छान्न आधुनिक JS मा एक लाइन कसरी लेखिन्छ ?",
      ),
      step(1, "`const passed = scores.filter((s) => s >= 40);` → परिणाम `[45, 82, 91, 60]`।"),
    ],
    exampleEn: [
      p("Write a safe async function fetching JSON from `/api/courses` with proper HTTP error handling."),
      step(
        1,
        "`async function load() { const r = await fetch('/api/courses'); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }`",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "प्रयोगकर्ताले टाइप गरेको नाम सुरक्षित रूपले HTML तत्वभित्र देखाउँदा सम्भावित **XSS (Cross-Site Scripting)** बाट जोगिन कुन DOM गुण प्रयोग गर्नुपर्दछ ?",
        ),
      ],
      en: [
        p(
          "Which DOM property inserts plain user-supplied text safely without parsing HTML tags (preventing XSS attacks)?",
        ),
      ],
      options: [
        opt("a", "innerHTML", "innerHTML"),
        opt("b", "outerHTML", "outerHTML"),
        opt("c", "textContent", "textContent"),
        opt("d", "eval()", "eval()"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "innerHTML ले '<script>' वा '<img>' जस्ता खतरनाक HTML ट्याग चलाइदिन सक्छ।",
            en: "innerHTML parses raw markup, creating XSS risks.",
          },
          b: { ne: "outerHTML ले पनि HTML पार्स गर्छ।", en: "outerHTML parses HTML markup too." },
          d: {
            ne: "eval() ले सिधै मनमानी JavaScript कोड चलाउँछ (अति खतरनाक)।",
            en: "eval() executes arbitrary JS code!",
          },
        }),
        explanation: {
          ne: [p("**`textContent`** ले कुनै पनि ट्यागलाई HTML को रूपमा नचलाई शुद्ध सुरक्षित अक्षरको रूपमा मात्र देखाउँछ।")],
          en: [
            p(
              "**`textContent`** treats the input strictly as literal text characters without executing HTML or scripts.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "prog-web-core",
    code: "prog-web-t6-react-components-state-hooks",
    titleNe: "React आधारभूत: Components, Props, `useState`, `useEffect` र List Keys",
    titleEn: "React Fundamentals: Reusable Components, Props vs State, Hooks & Reconciliation Keys",
    prefix: "Web Dev 6: React Components & Hooks",
    lessonNe: [
      p(
        "आधुनिक वेब एप्लिकेसन (जस्तै Neponix Student App) निर्माण गर्न **React** ले UI लाई स–साना स्वतन्त्र टुक्रा (**Components**) मा विभाजन गर्छ। डेटा माथिबाट तल **Props** मार्फत आउँछ र कम्पोनेन्ट भित्रको बदलिने डेटा **`useState`** ले सम्हाल्छ।",
      ),
      table(
        ["React अवधारणा", "मुख्य नियम र सिन्ट्याक्स", "सामान्य गल्ती र सही उपाय"],
        [
          [
            "**JSX & Components**",
            "नाम सधैँ **Capital अक्षर** (`TopicCard`) बाट सुरु हुने",
            "एउटै Root तत्व वा `<>...</>` Fragment फर्काउने",
          ],
          [
            "**Props vs State**",
            "`props` = बाबुआमा बाट आएको **अपरिवर्तनीय** डेटा; `state` = आन्तरिक **परिवर्तनशील** डेटा",
            "कहिल्यै `props.title = 'x'` भनी सिधै बदल्नु हुँदैन!",
          ],
          [
            "**`useState` Immutability**",
            "`setItems([...items, newItem])` (नयाँ Array/Object बनाउने)",
            "`items.push()` गरेर `setItems(items)` गर्दा UI रि-रेन्डर **हुँदैन**!",
          ],
          [
            "**`useEffect` + Cleanup**",
            "`useEffect(() => { ...; return () => cleanup(); }, [deps])`",
            "`deps` array (`[]` वा `[id]`) छुटाए **Infinite loop** लाग्न सक्छ!",
          ],
        ],
        "React कम्पोनेन्ट र Hooks का अनिवार्य व्यावहारिक नियम",
      ),
    ],
    lessonEn: [
      p(
        "Master three React rules every interviewer & real codebase expects:\n1. **Keys in `.map()` Lists:** Always use a **stable unique ID (`key={topic.id}`)** rather than array `index` when items can be added, sorted, or filtered — index keys cause subtle input-state mixups!\n2. **Functional State Updates:** When new state depends on previous state (`counter + 1` or async handlers), write **`setCount((prev) => prev + 1)`** instead of stale `setCount(count + 1)`.\n3. **Rules of Hooks:** Call `useState` / `useEffect` strictly at the **top level** of your component — NEVER inside `if` branches or `for` loops!",
      ),
    ],
    noteNe: [
      p(
        "**React Immutability सुनौलो नियम:** `useState` मा सूची थप्दा वा हटाउँदा सधैँ `.filter()` वा Spread `[...list, item]` बाट **नयाँ सन्दर्भ (New Reference)** दिनुहोस्; कहिल्यै `.push()` / `.splice()` बाट पुरानै array भित्र नचलाउनुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Performance clarity: Only store **minimal source-of-truth state** in `useState` — compute derived values like `const total = items.length` inline during render instead of syncing duplicate `useState` via `useEffect`!",
      ),
    ],
    exampleNe: [
      p("`todos` सूचीबाट `id === targetId` भएको काम हटाएर React State सुरक्षित रूपमा कसरी अपडेट गरिन्छ ?"),
      step(
        1,
        "`setTodos((prev) => prev.filter((item) => item.id !== targetId));` — पुरानो array नबदली नयाँ सफा सूची फिर्ता दिन्छ!",
      ),
    ],
    exampleEn: [
      p(
        "Why does React need a `dependency array` as the 2nd argument to `useEffect(() => fetchTopic(id), [id])`?",
      ),
      step(
        1,
        "It ensures the effect runs on initial mount and **only re-runs when `id` changes**, preventing wasteful fetches on unrelated state updates.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "React मा `.map()` बाट सूची रेन्डर गर्दा हरेक तत्वमा किन `index` को सट्टा **अद्वितीय स्थायी ID (`key={item.id}`)** दिनु उत्तम हुन्छ ?",
        ),
      ],
      en: [
        p(
          "When rendering dynamic lists via `.map()` in React, why is a stable unique **`key={item.id}`** preferred over array `index`?",
        ),
      ],
      options: [
        opt("a", "CSS रङ आफैँ बदल्न", "To automatically style colors"),
        opt(
          "b",
          "सूची थप्दा, मेटाउँदा वा क्रम बदल्दा React ले कुन तत्व बदलियो भनी ठ्याक्कै पहिचान गर्न सकोस्",
          "So React accurately tracks each element's identity across insertions, deletions, and reordering",
        ),
        opt("c", "HTML लाई SQL सँग सिधै जोड्न", "To connect JSX directly to SQL"),
        opt("d", "इन्टर्नेट नहुँदा पिन सेट गर्न", "To configure browser PINs offline"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "key ले CSS रङमा असर गर्दैन।", en: "Keys do not control CSS styling." },
          c: { ne: "JSX र SQL को प्रत्यक्ष सम्बन्ध हुँदैन।", en: "Unrelated to SQL." },
          d: { ne: "सुरक्षा पिनसँग कुनै सरोकार छैन।", en: "Unrelated to PINs." },
        }),
        explanation: {
          ne: [
            p(
              "Reconciliation क्रममा कुन कम्पोनेन्ट कायम राख्ने, सार्ने वा हटाउने भनी React ले **`key`** बाटै सही पहिचान गर्छ।",
            ),
          ],
          en: [
            p(
              "Stable ID keys let React's reconciliation engine preserve state cleanly without shifting component instances on reorders.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "prog-py-applied",
    code: "prog-py-t6-python-data-analysis-pandas-csv",
    titleNe: "Python डाटा विश्लेषण: Pandas DataFrame, CSV सफाई र सारांश तथ्याङ्क",
    titleEn: "Python Data Analysis: Pandas DataFrames, Filtering CSVs, Missing Values & GroupBy",
    prefix: "Python Applied 6: Pandas Data Analysis",
    lessonNe: [
      p(
        "नेपालका बैंक, टेलिकम, ई-कमर्स र अनुसन्धान क्षेत्रमा Excel ले धान्न नसक्ने ठूला CSV/Excel तालिकाहरू एक सेकेन्डमा सफा गर्न र विश्लेषण गर्न Python को **Pandas (`import pandas as pd`)** पुस्तकालय विश्वव्यापी मानक हो।",
      ),
      table(
        ["Pandas आदेश", "के काम गर्छ ?", "व्यावहारिक उदाहरण"],
        [
          [
            "`df = pd.read_csv('sales.csv')`",
            "CSV फाइललाई DataFrame तालिकामा लोड",
            "तुरुन्त `df.head()` र `df.info()` बाट कस्तो छ हेर्ने",
          ],
          ["`df[df['marks'] >= 80]`", "शर्तअनुसार पङ्क्तिहरू छान्ने (Filter)", "A+ ल्याएका विद्यार्थी मात्र निकाल्ने"],
          ["`df.dropna()` / `df.fillna(0)`", "खाली (`NaN`) मान हटाउने वा भर्ने", "फोहोर सर्वेक्षण डाटा सफा गर्ने"],
          [
            "`df.groupby('province')['sales'].mean()`",
            "समूहगत औसत / योगफल गणना",
            "प्रदेशअनुसार औसत बिक्री वा प्राप्ताङ्क निकाल्ने",
          ],
        ],
        "Pandas DataFrame का ४ सर्वाधिक उपयोगी डाटा विश्लेषण कार्य",
      ),
    ],
    lessonEn: [
      p(
        "Replace repetitive manual Excel clicks with clean, repeatable Pandas pipelines:\n1. **Inspect First (`df.shape`, `df.isna().sum()`, `df.describe()`):** Know missing counts and min/max outliers before computing averages.\n2. **Vectorized Speed (No Slow `for` Loops!):** Compute new columns in one C-speed statement: `df['total'] = df['qty'] * df['price']`.\n3. **`groupby().agg(...)`:** Summarize millions of district rows by Province, Subject, or Month in milliseconds and export cleanly with `df.to_csv('clean_report.csv', index=False)`!",
      ),
    ],
    noteNe: [
      p(
        "**CSV सेभ गर्दा सधैँ सम्झने:** `df.to_csv('out.csv', index=False)` मा **`index=False`** नराखे अनावश्यक `0, 1, 2...` स्तम्भ (`Unnamed: 0`) फाइलमा थपिन्छ — र बहु-शर्त Filter मा `&` र `( )` कोष्ठक अनिवार्य राख्नुहोस्: `df[(df['age'] >= 18) & (df['city'] == 'Pokhara')]`!",
      ),
    ],
    noteEn: [
      p(
        "Pandas Boolean Filter Syntax: Wrap each condition in parentheses **`(...)`** and join with **`&`** (AND) or **`|`** (OR) — using Python keywords `and` / `or` raises a `ValueError` on Series!",
      ),
    ],
    exampleNe: [
      p(
        "यदि `students.csv` मा `district` र `gpa` स्तम्भ छन् भने **हरेक जिल्लाको औसत GPA र उच्चतम GPA** एकै लाइनमा कसरी निकालिन्छ ?",
      ),
      step(1, "`summary = df.groupby('district')['gpa'].agg(['count', 'mean', 'max'])`"),
    ],
    exampleEn: [
      p("Drop rows missing `email` and fill missing `score` values cleanly with `0` in one Pandas sequence."),
      step(1, "`df = df.dropna(subset=['email']).copy(); df['score'] = df['score'].fillna(0)`"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "Pandas DataFrame बाट **प्रदेश (`province`) अनुसार औसत बिक्री (`revenue`)** निकाल्न कुन विधि प्रयोग गरिन्छ ?",
        ),
      ],
      en: [p("Which Pandas expression correctly computes average **`revenue`** per **`province`**?")],
      options: [
        opt("a", "df.sort_values('province')['revenue']", "df.sort_values('province')['revenue']"),
        opt("b", "df.groupby('province')['revenue'].mean()", "df.groupby('province')['revenue'].mean()"),
        opt("c", "df.fillna('province').sum()", "df.fillna('province').sum()"),
        opt("d", "df.drop_duplicates('revenue')", "df.drop_duplicates('revenue')"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "sort_values ले केवल क्रम मिलाउँछ, समूहगत औसत निकाल्दैन।",
            en: "sort_values sorts rows without grouping or averaging.",
          },
          c: { ne: "fillna ले खाली मान मात्र भर्छ।", en: "fillna fills NaN values." },
          d: { ne: "drop_duplicates ले दोहोरिएका पङ्क्ति हटाउँछ।", en: "drop_duplicates removes repeats." },
        }),
        explanation: {
          ne: [p("**`groupby('province')['revenue'].mean()`** ले प्रदेशअनुसार समूह बनाइ औसत गणना गर्छ।")],
          en: [
            p(
              "**`groupby('province')['revenue'].mean()`** partitions rows by province and computes column mean.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "prog-py-applied",
    code: "prog-py-t7-python-automation-apis-projects",
    titleNe: "Python स्वचालन (Automation): फाइल व्यवस्थापन (`pathlib`), JSON API र कार्य-स्वचालन",
    titleEn: "Python Automation & REST APIs: `pathlib` File Organizing, `requests` JSON & Error Handling",
    prefix: "Python Applied 7: Automation & APIs",
    lessonNe: [
      p(
        "दैनिक कम्पुटर काम (जस्तै हजारौँ डाउनलोड फाइल फोल्डरअनुसार मिलाउने, वा वेब API बाट मौसम/विनिमय दर तान्ने) एकैचोटि गर्न Python का **`pathlib`**, **`json`**, र **`requests` / `urllib`** उपकरणहरू अत्यन्त शक्तिशाली छन्।",
      ),
      table(
        ["स्वचालन कार्य", "आधुनिक Python मोड्युल / कोड", "व्यावहारिक लाभ"],
        [
          [
            "**फाइल/फोल्डर व्यवस्थापन**",
            "`from pathlib import Path; Path('Downloads').glob('*.pdf')`",
            "Windows `/` र Mac/Linux `/` सबैतिर एउटै सुरक्षित कोड चल्छ!",
          ],
          [
            "**सुरक्षित फाइल पढ्ने/लेख्ने**",
            "`with open('data.json', 'w', encoding='utf-8') as f:`",
            "`with` ब्लकले काम सकिनासाथ फाइल स्वतः बन्द (Close) गरिदिन्छ",
          ],
          [
            "**REST API बाट डेटा तान्ने**",
            "`r = requests.get(url, timeout=10); r.raise_for_status(); data = r.json()`",
            "`timeout` राख्नाले इन्टरनेट अड्किँदा प्रोग्राम अनन्तकाल झुण्डिँदैन!",
          ],
          [
            "**गोप्य API Key सुरक्षा**",
            "`os.environ.get('API_KEY')` (`.env` बाट पढ्ने)",
            "कहिल्यै पासवर्ड वा API Key कोडमा नलेख्ने / GitHub मा नहाल्ने!",
          ],
        ],
        "Python Automation का उत्पादनशील र सुरक्षित नियमहरू",
      ),
    ],
    lessonEn: [
      p(
        "Build reliable real-world Python scripts following 3 production habits:\n1. **Always set `timeout=` on HTTP requests** (`requests.get(url, timeout=10)`) + call `r.raise_for_status()` + wrap external I/O in `try / except requests.RequestException`.\n2. **Prefer `pathlib.Path`** (`p.suffix`, `p.stem`, `dest.mkdir(parents=True, exist_ok=True)`) over brittle manual string concatenation `'folder/' + filename`.\n3. **Dry-Run Before Deleting/Moving:** Print `[DRY RUN] Would move A → B` on bulk file renamers first before executing `shutil.move`!",
      ),
    ],
    noteNe: [
      p(
        "**नेपाली अक्षर (`UTF-8`) फाइल सावधानी:** Python मा नेपाली पाठ फाइल खोल्दा सधैँ **`encoding='utf-8'`** खुलाउनुहोस् (`open('notes.txt', encoding='utf-8')`), नत्र Windows मा `UnicodeDecodeError` आउन सक्छ!",
      ),
    ],
    noteEn: [
      p(
        "Security invariant: Never hardcode API tokens or DB passwords in `.py` files pushed to Git; read them via **`os.environ`** and add `.env` to `.gitignore`!",
      ),
    ],
    exampleNe: [
      p(
        "यदि `Downloads` फोल्डरमा छरिएका सबै `.pdf` फाइलहरूको नाम र आकार (KB मा) हेर्ने Python स्क्रिप्ट लेख्नुपरे कुन सुरक्षित कोड उपयुक्त हुन्छ ?",
      ),
      step(
        1,
        "`for f in Path.home().joinpath('Downloads').glob('*.pdf'): print(f.name, round(f.stat().st_size / 1024, 1), 'KB')`",
      ),
    ],
    exampleEn: [
      p("Why is adding `timeout=10` mandatory on automated `requests.get(...)` cron scripts?"),
      step(
        1,
        "Without a timeout, a hung remote server can freeze your Python process indefinitely instead of failing fast cleanly.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "Python स्क्रिप्टबाट बाह्य API Key प्रयोग गर्दा त्यो गोप्य कुञ्जी GitHub मा लिक नहोस् भन्न सर्वोत्तम सुरक्षित अभ्यास कुन हो ?",
        ),
      ],
      en: [
        p(
          "What is the safest practice for handling a secret **API key** inside a Python automation project?",
        ),
      ],
      options: [
        opt(
          "a",
          "सीधा script.py भित्र स्ट्रिङको रूपमा लेखेर सार्वजनिक GitHub मा राख्ने",
          "Hardcode the key directly inside script.py and commit it",
        ),
        opt(
          "b",
          "`.env` फाइलमा राखी `os.environ.get('API_KEY')` बाट पढ्ने र `.env` लाई `.gitignore` गर्ने",
          "Load it via environment variables (`os.environ`) from `.env` and exclude `.env` in `.gitignore`",
        ),
        opt("c", "फाइलको नाममै API Key राख्ने", "Put the API key in the filename"),
        opt("d", "सारा युजरलाई प्रिन्ट गरेर देखाउने", "Print the key to public logs"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "GitHub मा हालेको सेकेन्डभरमै बोटहरूले API Key चोरेर दुरुपयोग गर्छन्।",
            en: "Automated bots scrape exposed keys on GitHub within seconds.",
          },
          c: { ne: "फाइल नाम पनि सार्वजनिक र लगमा देखिन्छ।", en: "Filenames leak into repo trees and logs." },
          d: { ne: "पब्लिक लगमा गोप्य कुञ्जी राख्नु अस्वीकार्य छ।", en: "Logging secrets compromises access." },
        }),
        explanation: {
          ne: [
            p(
              "Environment variable (`os.environ`) र `.gitignore` मा `.env` राख्दा गोप्य कुञ्जी कोडबाट पूर्ण अलग रहन्छ।",
            ),
          ],
          en: [
            p(
              "Storing credentials in ignored `.env` files loaded via **`os.environ`** prevents accidental repository exposure.",
            ),
          ],
        },
      },
    },
  },
];

/**
 * Wave 8 Expansion (Part C) — 2 Practical Spoken English & Interview Confidence Topics
 * under `english-communication` (`eng-w-speaking-vocab`).
 */
export const WAVE8_ENGLISH_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "eng-w-speaking-vocab",
    code: "eng-s-t4-english-interview-presentation-confidence",
    titleNe: "अन्तर्वार्ता (Job / Scholarship Interview) र अंग्रेजी प्रस्तुतीकरण आत्मविश्वास सीप",
    titleEn: "English Job & Scholarship Interviews: STAR Method, 'Tell Me About Yourself' & Presentations",
    prefix: "English Speaking 4: Interviews & Presentations",
    lessonNe: [
      p(
        "IELTS Speaking, कलेज छात्रवृत्ति वा जागिर अन्तर्वार्ता (Interview) मा नेपाली विद्यार्थीहरूले प्रायः अड्किने ३ प्रश्न — **'Tell me about yourself'**, **'Tell me about a challenge you solved (STAR)'**, र **'What are your strengths & weaknesses?'** — सरल ३-चरण ढाँचाबाट धाराप्रवाह बोल्न सकिन्छ।",
      ),
      table(
        ["अन्तर्वार्ता प्रश्न / चरण", "असफल वा कमजोर उत्तर", "प्रभावकारी संरचना सूत्र (३०–६० सेकेन्ड)"],
        [
          [
            "**Tell me about yourself**",
            "'My name is Ram, I live in Pokhara, my father is...' (व्यक्तिगत कथा)",
            "**Present → Past → Future**: (१) हालको भूमिका/अध्ययन → (२) प्रमुख सीप/प्रोजेक्ट प्रमाण → (३) यो पद/अवसरमा किन फिट छु",
          ],
          [
            "**Behavioural ('Describe a challenge')**",
            "लामो अस्पष्ट कथा नतिजा बिना",
            "**STAR Method**: **S**ituation (अवस्था) → **T**ask (जिम्मेवारी) → **A**ction (**तपाईँले के गर्नुभयो?**) → **R**esult (मापनयोग्य नतिजा)",
          ],
          [
            "**Greatest Weakness**",
            "'I am a perfectionist / I work too hard' (नक्कली)",
            "वास्तविक तर **सुधारको प्रयाससहितको सानो कमजोरी**: *'Earlier I over-prepared slides, now I time-box strictly...'*",
          ],
        ],
        "अन्तर्वार्तामा उच्च प्रभाव पार्ने उत्तर ढाँचाहरू",
      ),
    ],
    lessonEn: [
      p(
        "Three instant upgrades for spoken interviews & class presentations:\n1. **Signposting in Presentations:** Guide listeners smoothly using markers: *'Today I'll focus on three aspects...'*, *'Moving on to our second finding...'*, *'To wrap up, the key takeaway is...'*.\n2. **Think-Aloud Pause Fillers (Skip 'uhm... ah...'):** Buy thinking time naturally like fluent speakers: *'That's a great question — let me share a specific example from...'*.\n3. **Strong Closing Question:** Never say *'No questions!'* when asked *'Do you have questions for us?'* — ask *'What would success in the first 90 days look like for this role?'*.",
      ),
    ],
    noteNe: [
      p(
        "**STAR विधिमा ध्यान दिनुहोस्:** अन्तर्वार्ताकारले 'हामीले टिममा काम गर्‍यौँ (`We`)' भन्दा बढी **`मैले (I) के ठोस कदम चालेँ`** र **अन्त्यमा के नतिजा निस्क्यो** भन्ने सुन्न चाहन्छन् — त्यसैले ७०% समय **Action र Result** मा दिनुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Keep answers crisp (**45–90 seconds**) — speaking nonstop for 4 minutes loses interviewer focus; watch eyes, smile warmly, and anchor every claim with ONE concrete mini-example!",
      ),
    ],
    exampleNe: [
      p(
        "**Present–Past–Future** ढाँचामा कलेज प्रोजेक्ट लिडरशिपको लागि 'Tell me about yourself' को ३०-सेकेन्डे नमुना बनाउनुहोस्।",
      ),
      step(
        1,
        "**Present:** I'm a final-year CSIT student specializing in accessible web apps. **Past:** Last semester I built a bilingual rural school notes app used by 200 peers. **Future:** I'm excited to bring this practical UI focus to your engineering team.",
      ),
    ],
    exampleEn: [
      p("Frame a STAR response in 4 crisp sentences for: *'Tell me about a tight deadline you met.'*"),
      step(
        1,
        "**S:** Two days before our science fair, our sensor broke. **T:** I needed a backup measurement setup fast. **A:** I refactored the Python script to log manual samples cleanly and tested with teammates overnight. **R:** We delivered on time and won 2nd place cleanly.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "अनुभव-आधारित ('Describe a time you solved a team problem') अन्तर्वार्ता प्रश्नको स्पष्ट र प्रमाणित उत्तर दिन प्रयोग गरिने **STAR** सूत्रको सही अर्थ कुन हो ?",
        ),
      ],
      en: [p("What does **STAR** stand for when structuring compelling behavioural interview answers?")],
      options: [
        opt("a", "Start, Talk, Agree, Repeat", "Start, Talk, Agree, Repeat"),
        opt("b", "Situation, Task, Action, Result", "Situation, Task, Action, Result"),
        opt("c", "Study, Test, Apply, Review", "Study, Test, Apply, Review"),
        opt("d", "Subject, Tense, Adjective, Rule", "Subject, Tense, Adjective, Rule"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "यो वास्तविक अन्तर्वार्ता ढाँचा होइन।", en: "Not the STAR behavioural framework." },
          c: { ne: "अध्ययन चक्र हो, STAR अन्तर्वार्ता होइन।", en: "Study routine, not interview STAR." },
          d: { ne: "व्याकरण पदहरू हुन्।", en: "Grammar terms, not STAR." },
        }),
        explanation: {
          ne: [
            p(
              "**Situation** (परिस्थिति), **Task** (लक्ष्य/काम), **Action** (तपाईँको ठोस प्रयास) र **Result** (अन्तिम नतिजा) नै STAR ढाँचा हो।",
            ),
          ],
          en: [
            p("**Situation → Task → Action → Result** keeps answers structured, evidence-rich, and concise."),
          ],
        },
      },
    },
  },
  {
    parentCode: "eng-w-speaking-vocab",
    code: "eng-s-t5-phrasal-verbs-idioms-common-nepali-mistakes",
    titleNe: "नेपाली शिक्षार्थीले प्रायः गर्ने अंग्रेजी गल्ती सुधार र प्रमुख Phrasal Verbs",
    titleEn: "Fixing Common Nepali-English Mistakes + Essential Phrasal Verbs & Collocations",
    prefix: "English Speaking 5: Errors & Phrasal Verbs",
    lessonNe: [
      p(
        "नेपाली भाषाको प्रत्यक्ष अनुवाद (Literal Translation) गर्दा धेरै विद्यार्थी र पेसाकर्मीहरूले अंग्रेजीमा अस्वाभाविक गल्ती गर्छन् (जस्तै *'I have a headache' लाई 'My head is paining'* भन्नु वा *'cousin brother'* जोड्नु)। ती त्रुटि सुधारेर **Phrasal Verbs** र स्वाभाविक अंग्रेजी प्रयोग गरौँ:",
      ),
      table(
        ["अस्वाभाविक / गलत वाक्य (छोड्नुहोस्)", "शुद्ध र स्वाभाविक अंग्रेजी", "किन गलत थियो ?"],
        [
          [
            "*He is my cousin brother / sister.*",
            "He/She is my **cousin**.",
            "`Cousin` शब्दले नै दाइ–दिदी बुझाउँछ; `brother/sister` दोहोर्याइन्छ!",
          ],
          [
            "*Please return back my book.*",
            "Please **return** my book (or *give it back*).",
            "`Return` भित्रै `back` अर्थ लुकेको हुन्छ (`revert back / repeat again` पनि गलत!)",
          ],
          [
            "*Yesterday I went to discuss about the project.*",
            "Yesterday I **discussed the project**.",
            "`Discuss, comprise, enter, order` सिधा कर्म लिन्छन् (`about/into` नजोड्नुहोस्!)",
          ],
          [
            "*I am coping up with the syllabus.*",
            "I am **coping with** the syllabus.",
            "मानक Phrasal Verb **`cope with`** हो (`up` थपिँदैन!)",
          ],
        ],
        "नेपालमा बारम्बार हुने अंग्रेजी अनुवाद गल्ती र तिनको शुद्ध रूप",
      ),
    ],
    lessonEn: [
      p(
        "Master 8 high-utility everyday **Phrasal Verbs** (`Verb + Particle` creating a new meaning):\n1. **Look into:** Investigate (*The principal will **look into** the complaint*).\n2. **Put off:** Postpone (*Never **put off** today's revision until tomorrow*).\n3. **Call off:** Cancel (*Bad weather forced them to **call off** the match*).\n4. **Give up:** Quit trying (*Keep going; don't **give up**!*).\n5. **Carry on:** Continue (*Please **carry on** with your presentation*).\n6. **Run out of:** Exhaust supply (*Our printer **ran out of** ink*).\n7. **Turn down:** Reject politely or lower volume (*She **turned down** the weak offer*).\n8. **Make up one's mind:** Decide firmly.",
      ),
    ],
    noteNe: [
      p(
        "**तत्काल सुधार्ने ३ जोडी:** (१) **`return` मात्र** (कहिल्यै *return back* होइन!); (२) **`repeat` मात्र** (*repeat again* होइन!); (३) **`discuss + topic`** (*discuss about* होइन!) र **`cope with`** (*cope up with* होइन!)।",
      ),
    ],
    noteEn: [
      p(
        "Quick Phrasal contrast: **`put off`** = postpone to a later date; **`call off`** = cancel completely!",
      ),
    ],
    exampleNe: [
      p(
        "यी ३ वाक्य सुधार्नुहोस्: (क) *We discussed about climate change.* (ख) *Don't put off your homework!* (अर्थ के हो?)",
      ),
      step(1, "(क) `about` हटाएर: **We discussed climate change.**"),
      step(2, "(ख) `put off` = **पछि सार्नु (Postpone)** — अर्थात् *'गृहकार्य भोलिका लागि नसार्नुहोस्!'*।"),
    ],
    exampleEn: [
      p("Fix the redundancy: *Kindly revert back and repeat that paragraph again, please.*"),
      step(1, "**Kindly reply (or revert) and repeat that paragraph, please.**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("प्राकृतिक र व्याकरणसम्मत मानक अंग्रेजी अनुसार कुन वाक्य **पूर्णतः शुद्ध** छ ?")],
      en: [p("Which sentence avoids redundancy and uses the accurate standard English idiom/phrasal verb?")],
      options: [
        opt(
          "a",
          "He is my cousin brother and we discussed about our startup.",
          "He is my cousin brother and we discussed about our startup.",
        ),
        opt(
          "b",
          "They had to call off the cricket match due to heavy rain, so I am coping with the delay.",
          "They had to call off the cricket match due to heavy rain, so I am coping with the delay.",
        ),
        opt(
          "c",
          "Please return back my notes so I can cope up with the exam.",
          "Please return back my notes so I can cope up with the exam.",
        ),
        opt(
          "d",
          "Kindly repeat the answer again without making noises.",
          "Kindly repeat the answer again without making noises.",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'cousin brother' र 'discussed about' दुवै अनावश्यक दोहोरो प्रयोग हुन्।",
            en: "'cousin brother' and 'discussed about' contain errors.",
          },
          c: {
            ne: "'return back' र 'cope up with' अशुद्ध छन्।",
            en: "'return back' and 'cope up with' are incorrect.",
          },
          d: {
            ne: "'repeat ... again' अनावश्यक दोहोरो हो र 'making noise' अनगन्ती हुन्छ।",
            en: "'repeat again' is redundant and 'noise' here is uncountable.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**`call off`** (रद्द गर्नु) र **`coping with`** (सामाना गर्नु — `up` बिना) दुवै पूर्णतः मानक र शुद्ध प्रयोग हुन्।",
            ),
          ],
          en: [
            p(
              "**`call off`** (cancel) and **`coping with`** (without superfluous *up*) are idiomatic and concise.",
            ),
          ],
        },
      },
    },
  },
];

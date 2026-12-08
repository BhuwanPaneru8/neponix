import {
  callout,
  type DigitalTopicSpec,
  diagram,
  formulaCard,
  list,
  m,
  opt,
  p,
  quickCheck,
  step,
  table,
  whyWrong,
} from "./helpers.js";

/**
 * Nepal Entrance, Loksewa GK/IQ & Everyday Financial Literacy — 14 high-utility bilingual modules.
 * Serves +2 entrance candidates, Loksewa aspirants, IOE/CEE students, and lifelong learners across Nepal.
 */
export const OPEN_ENTRANCE_TOPICS: DigitalTopicSpec[] = [
  // ── Loksewa GK, Constitution & Nepal ───────────────────────────────────────
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t1-nepal-geography-provinces-rivers",
    titleNe: "नेपालको भूगोल: ७ प्रदेश, ७७ जिल्ला, तीन प्रदेश–नदी र हिमाल",
    titleEn: "Nepal Geography: 7 Provinces, Rivers, Climate Belts & Peaks",
    prefix: "Loksewa GK 1: Geography of Nepal",
    lessonNe: [
      p(
        "नेपालको क्षेत्रफल **१,४७,१८१ वर्ग कि.मि.** (नयाँ राजनीतिक नक्सासहित **१,४७,५१६ वर्ग कि.मि.**; अक्षाशं $26^\\circ 22'–30^\\circ 27'$ उत्तर, देशान्तर $80^\\circ 04'–88^\\circ 12'$ पूर्व, औसत लम्बाइ **८८५ कि.मि.** पूर्व–पश्चिम, चौडाइ **१९३ कि.मि.**) छ:",
      ),
      list([
        "**तीन भौगोलिक क्षेत्र:** हिमाली (१५% क्षेत्रफल — ८००० मी. माथिका ८ ओटा हिमाल: **सगरमाथा ८,८४८.८६ मी.**), पहाडी (६८% क्षेत्रफल), तराई (१७% — 'अन्न भण्डार')।",
        "**७ प्रदेश र ७७ जिल्ला:** क्षेत्रफलमा ठुलो **कर्णाली** (डोल्पा देशकै ठुलो जिल्ला), सानो **मधेस** (भक्तपुर देशकै सानो जिल्ला); बढी जिल्ला भएको **कोशी (१४)**, कम **मधेस (८)**।",
        "**३ प्रमुख नदी प्रणाली:** **सप्तकोशी** (सबैभन्दा ठुलो, ७ सहायक: तमोर, अरुण, दुधकोशी, लिखु, तामाकोशी, सुनकोशी, इन्द्रावती), **सप्तगण्डकी** (सबैभन्दा गहिरो), **कर्णाली** (सबैभन्दा लामो **५०७ कि.मि.**)।",
      ]),
    ],
    lessonEn: [
      p(
        "Core factual geography of Nepal for Loksewa Kharidar, Nayab Subba, Section Officer, and quiz mastery:",
      ),
      table(
        ["Topic", "Key Facts"],
        [
          [
            "Physical Divisions",
            "Himalayan (15%), Hilly (68%), Terai (17%); North–South breadth ~193 km, East–West ~885 km",
          ],
          [
            "Provinces & Districts",
            "7 Provinces, 77 Districts (Largest district: **Dolpa**; Smallest: **Bhaktapur**; Highest peak: **Everest 8848.86 m**)",
          ],
          [
            "Major River Systems",
            "**Koshi** (largest drainage, 7 tributaries), **Gandaki** (deepest), **Karnali** (longest river inside Nepal: 507 km)",
          ],
          [
            "Time Reference",
            "Nepal Standard Time = UTC **+5:45**, anchored on **Gaurishankar Himal ($86^\\circ 15'\\text{ E}$)**",
          ],
        ],
        "Nepal Geography Quick Reference",
      ),
    ],
    noteNe: [
      p(
        "नेपालको प्रमाणिक समय **दोखलाको गौरीशङ्कर हिमाल ($86^\\circ 15'$ पूर्वी देशान्तर)** लाई आधार मानी ग्रिनविचभन्दा **५ घण्टा ४५ मिनेट छिटो** छ।",
      ),
    ],
    noteEn: [
      p(
        "Remember local geographic records: **Deepest gorge:** Dana/Kali Gandaki Gorge; **Highest lake:** Tilicho ($4919\\text{ m}$); **Largest lake:** Rara; **Deepest lake:** Shey Phoksundo.",
      ),
    ],
    exampleNe: [
      p("कोशी, गण्डकी र कर्णाली नदी प्रणालीलाई 'सबैभन्दा ठुलो, गहिरो र लामो' गुणअनुसार जोडा मिलाउनुहोस्।"),
      step(1, "सबैभन्दा ठुलो नदी प्रणाली (क्षेत्र/जलप्रवाह) $\\implies$ **सप्तकोशी**।"),
      step(2, "सबैभन्दा गहिरो $\\implies$ **गण्डकी**; सबैभन्दा लामो ($507\\text{ km}$) $\\implies$ **कर्णाली**।"),
    ],
    exampleEn: [
      p("Name the seven tributaries of the Sapta Koshi from East to West or major branch."),
      step(
        1,
        "Tamor, Arun (largest trans-Himalayan tributary), Dudhkoshi, Likhu, Tamakoshi, Sunkoshi, Indrawati.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नेपाल भित्र बग्ने **सबैभन्दा लामो नदी** (५०७ कि.मि.) कुन हो ?")],
      en: [p("Which river is the longest river flowing inside Nepal ($507\\text{ km}$)?")],
      options: [
        opt("a", "सप्तकोशी (Koshi)", "Sapta Koshi"),
        opt("b", "सप्तगण्डकी (Gandaki)", "Sapta Gandaki"),
        opt("c", "कर्णाली (Karnali)", "Karnali"),
        opt("d", "महाकाली (Mahakali)", "Mahakali"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "कोशी सबैभन्दा ठुलो नदी हो तर लम्बाइमा कर्णाली लामो छ।",
            en: "Koshi has the largest drainage area, not longest inside Nepal.",
          },
          b: { ne: "गण्डकी सबैभन्दा गहिरो नदी हो।", en: "Gandaki is the deepest river system." },
          d: {
            ne: "महाकाली पश्चिमी सीमा नदी हो, कर्णाली जति लामो होइन।",
            en: "Mahakali is shorter than Karnali inside Nepal.",
          },
        }),
        explanation: {
          ne: [p("**कर्णाली** नेपालभित्र करिब ५०७ कि.मि. बग्ने देशकै सबैभन्दा लामो नदी हो।")],
          en: [p("The **Karnali** is Nepal's longest river at roughly $507\\text{ km}$.")],
        },
      },
    },
  },
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t2-constitution-2072-federalism",
    titleNe: "नेपालको संविधान २०७२: मौलिक हक, ३ तहको सरकार र संवैधानिक अङ्ग",
    titleEn: "Constitution of Nepal 2072: Fundamental Rights & Federal Structure",
    prefix: "Loksewa GK 2: Constitution of Nepal 2072",
    lessonNe: [
      p("**नेपालको संविधान (२०७२ असोज ३)** मा **३५ भाग, ३०८ धारा र ९ अनुसूची** छन्। मुख्य संवैधानिक तथ्यहरू:"),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "संघ (Federal — अनुसूची ५)", detail: "प्रतिनिधिसभा २७५ + राष्ट्रियसभा ५९", tone: "primary" },
            { label: "७ प्रदेश (Provinces — अनुसूची ६)", detail: "प्रदेश सभा र प्रदेश सरकार", tone: "warning" },
            {
              label: "७५३ स्थानीय तह (अनुसूची ८)",
              detail: "६ महानगर, ११ उपमहानगर, २७६ न.पा., ४६० गा.पा.",
              tone: "success",
            },
          ],
        },
        "नेपालको तीन–तहको संघीय शासन संरचना (संविधान २०७२)",
        "तीनवटै तहको साझा अधिकार अनुसूची ९ (Concurrent List) मा समेटिएको छ।",
      ),
      list([
        "**मौलिक हक (भाग ३, धारा १६–४६):** **३१ ओटा** मौलिक हक (समानता धारा १८, स्वतन्त्रता १७, सूचना २७, शिक्षा ३१, स्वास्थ्य ३५, उपभोक्ता ४४, संवैधानिक उपचार ४६)।",
        "**राज्य पुनर्संरचना:** **३ तह** — **संघ (Federal: धारा ५७ अनुसूची ५)**, **७ प्रदेश (अनुसूची ६)**, **७५३ स्थानीय तह** (**अनुसूची ८**: ६ महानगर, ११ उपमहानगर, २७६ नगरपालिका, ४६० गाउँपालिका)।",
        "**सङ्घीय संसद्:** द्विसदनात्मक — **प्रतिनिधि सभा (२७५ सदस्य: १६५ प्रत्यक्ष + ११० समानुपातिक)** र **राष्ट्रिय सभा (५९ सदस्य, ६ वर्षे पदावधि)**।",
      ]),
      quickCheck(
        "नेपालको संविधान २०७२ को कुन **भाग र धारा** भित्र **३१ वटा मौलिक हक** समेटिएका छन् ?",
        [
          { id: "a", text: "भाग २, धारा १०–१५" },
          { id: "b", text: "भाग ३, धारा १६–४६" },
          { id: "c", text: "भाग ४, धारा ४९–५५" },
          { id: "d", text: "भाग ५, धारा ५६–६०" },
        ],
        "b",
        "संविधानको **भाग ३ (धारा १६ देखि ४६ सम्म)** जम्मा ३१ मौलिक हक र भाग ४ मा राज्यका नीति–निर्देशक सिद्धान्त छन्।",
      ),
    ],
    lessonEn: [
      p(
        "Promulgated on **Ashwin 3, 2072 BS (20 Sept 2015)**, the Constitution of Nepal contains **35 Parts, 308 Articles, and 9 Schedules**:",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Federation (Schedule 5)", detail: "275 House + 59 National Assembly", tone: "primary" },
            {
              label: "7 Provinces (Schedule 6)",
              detail: "Provincial Assemblies & Cabinets",
              tone: "warning",
            },
            {
              label: "753 Local Levels (Schedule 8)",
              detail: "6 Metro, 11 Sub-metro, 276 Urban, 460 Rural",
              tone: "success",
            },
          ],
        },
        "Nepal's Three-Tier Federal Governance Structure",
        "Schedule 9 defines shared Concurrent Powers across all three tiers.",
      ),
      table(
        ["Constitutional Pillar", "Key Article / Fact"],
        [
          [
            "Fundamental Rights",
            "**Part 3 (Articles 16–46):** 31 Fundamental Rights (e.g., Art 18 Equality, Art 27 Right to Information, Art 31 Education)",
          ],
          [
            "Three Governance Tiers",
            "Federation (Schedule 5), 7 Provinces (Schedule 6), **753 Local Levels** (Schedule 8: 6 Metros, 11 Sub-metros, 276 Municipalities, 460 Rural Municipalities)",
          ],
          [
            "Federal Parliament",
            "House of Representatives (**275 members**, 5-year term) + National Assembly (**59 members**, permanent/6-year staggered)",
          ],
          [
            "Key Commissions",
            "CIAA (Abuse of Authority), Auditor General, PSC (Loksewa), Election Commission, NHRC (Part 21–27)",
          ],
        ],
        "Constitution of Nepal 2072 Summary",
      ),
      quickCheck(
        "Under the Constitution of Nepal 2072, how many **Local Levels** operate nationwide?",
        [
          { id: "a", text: "77" },
          { id: "b", text: "753" },
          { id: "c", text: "275" },
          { id: "d", text: "460" },
        ],
        "b",
        "6 Metropolitan + 11 Sub-metropolitan + 276 Urban + 460 Rural = **753 local units** across 77 districts.",
      ),
    ],
    noteNe: [
      p(
        "**अनुसूची ५** = संघको अधिकार, **६** = प्रदेश, **७** = संघ–प्रदेश साझा, **८** = स्थानीय तह, **९** = तीनै तहको साझा अधिकार (शिक्षा/स्वास्थ्य/वन जस्ता साझा विषय यहाँ छन्!)।",
      ),
    ],
    noteEn: [
      p(
        "National symbols in Part 1: National flower **Lali Gurans (Rhododendron)**, colour **Simrik (Crimson)**, animal **Cow**, bird **Danphe**, Flag described in **Schedule 1**.",
      ),
    ],
    exampleNe: [
      p("नेपालमा कुल स्थानीय तह कति छन् र कुन प्रकारका कति छन् ?"),
      step(1, "महानगरपालिका ६ + उपमहानगरपालिका ११ + नगरपालिका २७६ + गाउँपालिका ४६० = **७५३ स्थानीय तह**।"),
    ],
    exampleEn: [
      p("Contrast the composition of Nepal's House of Representatives (275) and National Assembly (59)."),
      step(1, "**House of Representatives:** 165 FPTP elected + 110 Proportional Representation = 275."),
      step(
        2,
        "**National Assembly:** 56 elected by Electoral College (8 per province) + 3 nominated by President = 59.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("नेपालको संविधान २०७२ को भाग ३ (धारा १६–४६) अन्तर्गत जम्मा कति ओटा **मौलिक हक** व्यवस्था गरिएको छ ?")],
      en: [
        p(
          "How many Fundamental Rights are guaranteed in Part 3 (Articles 16–46) of the Constitution of Nepal 2072?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 31,
        tolerance: 0,
        unit: "rights",
        explanation: {
          ne: [p("धारा १६ (सम्मानपूर्वक बाँच्न पाउने हक) देखि धारा ४६ सम्म कुल ३१ मौलिक हक छन्।")],
          en: [p("Articles 16 through 46 establish 31 Fundamental Rights.")],
        },
      },
    },
  },
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t3-nepal-history-un-international",
    titleNe: "नेपालको इतिहास, युनेस्को सम्पदा, संयुक्त राष्ट्रसंघ र सार्क (SAARC)",
    titleEn: "Nepal History Landmarks, UNESCO Heritage, UN & SAARC",
    prefix: "Loksewa GK 3: History, Heritage & International Orgs",
    lessonNe: [
      list([
        "**नेपालको आधुनिक इतिहास:** वि.सं. १८२५ मा पृथ्वीनारायण शाहद्वारा काठमाडौँ एकीकरण, १८७२ सुगौली सन्धि, १९०३ कोतपर्व (राणा शासन सुरु), २००७ फागुन ७ प्रजातन्त्र, २०४६ बहुदल पुनस्र्थापना, २०६५ जेठ १५ गणतन्त्र घोषणा।",
        "**युनेस्को विश्व सम्पदा (नेपालका ४ स्थल, १० उप–स्थल):** **काठमाडौँ उपत्यका** (७ क्षेत्र: पशुपति, स्वयम्भू, बौद्ध, चाँगुनारायण र ३ दरबार), **लुम्बिनी**, **सगरमाथा रा.नि.**, **चितवन रा.नि.**।",
        "**अन्तर्राष्ट्रिय संगठन:** **UN** (१९४५ अक्टोबर २४; नेपाल सदस्य **१९५५ डिसेम्बर १४**, ५ स्थायी भिटो सदस्य); **SAARC** (**१९८५ डिसेम्बर ८** स्थापना, **८ सदस्य** — सचिवालय **काठमाडौँ**, अन्तिम सदस्य अफगानिस्तान)।",
      ]),
    ],
    lessonEn: [
      table(
        ["Organisation / Milestone", "Established / Nepal Joined", "Headquarters & Core Facts"],
        [
          [
            "United Nations (UN)",
            "24 Oct 1945 (Nepal: **14 Dec 1955**)",
            "HQ: New York; 6 official languages; 5 Security Council veto powers (USA, UK, France, Russia, China)",
          ],
          [
            "SAARC",
            "**8 Dec 1985** (Dhaka Charter)",
            "Secretariat: **Kathmandu**; 8 members (Nepal, India, Bhutan, Bangladesh, Sri Lanka, Maldives, Pakistan, Afghanistan)",
          ],
          [
            "UNESCO Sites in Nepal",
            "1979 (Kathmandu/Sagarmatha), 1984 (Chitwan), 1997 (Lumbini)",
            "2 Cultural (Kathmandu Valley's 7 zones + Lumbini) + 2 Natural (Sagarmatha NP + Chitwan NP)",
          ],
        ],
        "Nepal Global Institutions & Heritage",
      ),
    ],
    noteNe: [
      p("**मल्ल काल** लाई नेपालको कला–संस्कृतिको 'स्वर्ण युग' र **लिच्छवि काल** लाई इतिहासको 'स्वर्ण युग' मानिन्छ।"),
    ],
    noteEn: [
      p(
        "Nepal was the 2nd oldest country in South Asia to abolish *Sati* (1920 AD / 1977 BS by Chandra Shumsher) and end slavery (1924 AD / 1981 BS).",
      ),
    ],
    exampleNe: [
      p("नेपालका कुन दुई प्राकृतिक र दुई सांस्कृतिक सम्पदालाई युनेस्को विश्व सम्पदा सूचीमा राखिएको छ ?"),
      step(1, "**सांस्कृतिक (२):** काठमाडौँ उपत्यका (७ स्मारक क्षेत्र) र भगवान् बुद्धको जन्मस्थल **लुम्बिनी**।"),
      step(2, "**प्राकृतिक (२):** **सगरमाथा राष्ट्रिय निकुञ्ज** र **चितवन राष्ट्रिय निकुञ्ज**।"),
    ],
    exampleEn: [
      p("When did Nepal become a member of the United Nations and where is SAARC headquartered?"),
      step(
        1,
        "Nepal joined the UN on **14 December 1955**; SAARC Secretariat is in **Tridevi Marg, Kathmandu**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("दक्षिण एसियाली क्षेत्रीय सहयोग संगठन (SAARC) को सचिवालय कुन सहरमा अवस्थित छ ?")],
      en: [p("In which city is the permanent Secretariat of SAARC located?")],
      options: [
        opt("a", "नयाँ दिल्ली (New Delhi)", "New Delhi"),
        opt("b", "ढाका (Dhaka)", "Dhaka"),
        opt("c", "काठमाडौँ (Kathmandu)", "Kathmandu"),
        opt("d", "कोलम्बो (Colombo)", "Colombo"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "नयाँ दिल्लीमा सचिवालय छैन।", en: "Secretariat is not in New Delhi." },
          b: {
            ne: "ढाकामा सन् १९८५ मा स्थापना सम्मेलन भएको हो, सचिवालय होइन।",
            en: "Dhaka hosted the 1985 founding summit, not the secretariat.",
          },
          d: { ne: "कोलम्बोमा सचिवालय छैन।", en: "Colombo does not host the SAARC Secretariat." },
        }),
        explanation: {
          ne: [p("सन् १९८७ जनवरी १६ मा काठमाडौँमा सार्क सचिवालय स्थापना गरिएको हो।")],
          en: [p("The SAARC Secretariat was established in Kathmandu on 16 January 1987.")],
        },
      },
    },
  },

  // ── IQ, Quantitative Aptitude & Logic ──────────────────────────────────────
  {
    parentCode: "ent-iq-core",
    code: "ent-iq-t1-number-letter-series-coding",
    titleNe: "IQ श्रेणी (Number/Letter Series) र कोडिङ–डिकोडिङ सूत्र",
    titleEn: "IQ Number/Letter Series & Coding-Decoding Tricks",
    prefix: "IQ & Aptitude 1: Series & Coding-Decoding",
    lessonNe: [
      p("लोकसेवा, बैंक र प्रवेश परीक्षाको IQ खण्ड छिटो मिलाउने अचुक प्रविधि:"),
      list([
        "**EJOTY (अक्षर स्थान संख्या):** `E=5, J=10, O=15, T=20, Y=25` याद राख्दा हरेक अङ्ग्रेजी अक्षरको स्थान तुरुन्तै निस्कन्छ; विपरीत अक्षर जोडाको योग सधैँ **२७** हुन्छ (`A+Z = 1+26 = 27`, `B+Y = 27`)।",
        "**संख्या श्रेणी जाँच क्रम:** (१) फरक/दोहोरो फरक, (२) वर्ग/घन नजिक ($n^2\\pm 1$, $n^3\\pm n$), (३) गुणन + जोड ($\\times 2 + 1$), (४) वैकल्पिक दुई श्रेणी (Alternate series)।",
      ]),
    ],
    lessonEn: [
      p("Solve Series and Coding problems in under 20 seconds using three mechanical patterns:"),
      list([
        "**EJOTY Position Anchor:** Memorise `E=5, J=10, O=15, T=20, Y=25` ($A=1\\dots Z=26$). Opposite letter pairs always sum to **`27`** ($C=3 \\leftrightarrow X=24$).",
        "**Series Check Order:** Check (1) First & second differences, (2) Squares/Cubes $\\pm k$ ($n^2\\pm 1, n^3-1$), (3) $\\times k \\pm c$, (4) Interleaved alternating series.",
      ]),
    ],
    noteNe: [p("अचानक संख्या दोब्बर–तेब्बर वा धेरै छिटो बढेमा जोड होइन **गुणन वा वर्ग/घन** पक्का लागु भएको हुन्छ!")],
    noteEn: [
      p(
        "Rapid jump ($2, 6, 12, 20, 30, 42\\dots$) is the famous $n(n+1)$ or $n^2 + n$ Loksewa favourite—spotting consecutive products solves it instantly.",
      ),
    ],
    exampleNe: [
      p("पछिल्लो संख्या पत्ता लगाउनुहोस्: `2, 6, 12, 20, 30, ?` र `CAT → 24` भए `DOG → ?`"),
      step(1, "फरक: `+4, +6, +8, +10`, त्यसैले अर्को `+12` $\\implies 30 + 12 = 42$।"),
      step(2, "अक्षर स्थान जोड्दा `C(3)+A(1)+T(20) = 24`, त्यसैले `D(4)+O(15)+G(7) = 26`।"),
    ],
    exampleEn: [
      p("Find the next term: `3, 7, 15, 31, 63, ?`"),
      step(1, "Each step doubles and adds 1 (`prev * 2 + 1`)."),
      step(2, "`63 * 2 + 1 = 127`."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि निश्चित कोडमा `PEN = 35` (`P=16, E=5, N=14` योग) हुन्छ भने `BOOK` को कोड मान कति हुन्छ ? (`B=2, O=15, K=11`)",
        ),
      ],
      en: [
        p(
          "In a code language, `PEN` equals `35` (sum of alphabet positions `16+5+14`). What is the value of `BOOK` (`B=2, O=15, K=11`)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 43,
        tolerance: 0,
        explanation: {
          ne: [p("`2 + 15 + 15 + 11 = 43`।")],
          en: [p("`B(2) + O(15) + O(15) + K(11) = 43`.")],
        },
      },
    },
  },
  {
    parentCode: "ent-iq-core",
    code: "ent-iq-t2-time-work-speed-train-age",
    titleNe: "समय–कार्य (Time & Work), रेल–दूरी र उमेरसम्बन्धी सर्टकट सूत्र",
    titleEn: "Quantitative Shortcuts: Time & Work, Relative Speed & Ages",
    prefix: "IQ & Aptitude 2: Time, Work & Relative Speed",
    lessonNe: [
      formulaCard(
        "लोकसेवा IQ तथा बैंकिङ समय–वेग सर्टकट सूत्रहरू",
        "v_{\\text{avg}} = \\frac{2xy}{x+y}, \\qquad M_1 D_1 H_1 = M_2 D_2 H_2, \\qquad 1\\text{ km/h} = \\frac{5}{18}\\text{ m/s}",
        [
          { symbol: "2xy/(x+y)", meaning: "समान दूरीमा दुई वेगको औसत वेग (हरात्मक मध्यक)" },
          { symbol: "LCM विधि", meaning: "कुल काम = LCM(दिनहरू) मानी प्रतिदिन क्षमता निकाल्ने" },
        ],
        "विपरीत दिशामा सापेक्षिक वेग जोडिन्छ (v₁ + v₂) र एउटै दिशामा घट्छ |v₁ - v₂|।",
      ),
      list([
        "**कार्य LCM विधि:** A ले $10$ र B ले $15$ दिनमा काम सिध्याए कुल काम $\\text{LCM}(10,15) = 30$ एकाइ मानौँ $\\implies$ A को क्षमता $3$, B को $2$, दुवैको $5/\\text{दिन} \\implies \\frac{30}{5} = 6\\text{ दिन}$।",
        "**सापेक्षिक वेग:** विपरीत दिशा $\\implies (v_1 + v_2)$; एउटै दिशा $\\implies |v_1 - v_2|$।",
        "**व्युत्क्रमानुपाती ($M_1 D_1 H_1 = M_2 D_2 H_2$):** कामदार घटबढ हिसाब १ लाइनमा निस्कन्छ।",
      ]),
      quickCheck(
        "यदि एउटै दूरी जाँदा $30\\text{ km/h}$ र फर्कँदा $60\\text{ km/h}$ गति छ भने सम्पूर्ण यात्राको **औसत वेग** कति हुन्छ ?",
        [
          { id: "a", text: "$45\\text{ km/h}$" },
          { id: "b", text: "$40\\text{ km/h}$" },
          { id: "c", text: "$50\\text{ km/h}$" },
          { id: "d", text: "$36\\text{ km/h}$" },
        ],
        "b",
        "समान दूरीमा औसत वेग $= \\frac{2 \\times 30 \\times 60}{30 + 60} = \\frac{3600}{90} = 40\\text{ km/h}$ (साधारण औसत ४५ होइन!)।",
      ),
    ],
    lessonEn: [
      p("Solve classic Loksewa & Banking aptitude questions in two lines without messy fractions:"),
      formulaCard(
        "Aptitude Shortcuts: Work LCM & Average Speed",
        "v_{\\text{avg}} = \\frac{2ab}{a+b}, \\qquad M_1 D_1 = M_2 D_2, \\qquad \\text{m/s} = \\text{km/h} \\times \\frac{5}{18}",
        [
          { symbol: "2ab/(a+b)", meaning: "Harmonic mean average speed for equal-distance trips" },
          {
            symbol: "Relative speed",
            meaning: "Add (v₁ + v₂) if opposite; subtract |v₁ - v₂| if same direction",
          },
        ],
        "Assume Total Work = LCM(days) to turn fractions into crisp whole-number daily rates.",
      ),
      list([
        "**LCM Efficiency Method (Time & Work):** Take Total Work $= \\text{LCM}(\\text{days})$. Efficiency $= \\frac{\\text{Work}}{\\text{Days}}$; Combined days $= \\frac{\\text{Total Work}}{\\text{Sum of efficiencies}}$.",
        "**Train & Speed Conversions:** Multiply $\\text{km/h} \\times \\frac{5}{18}$ for $\\text{m/s}$; passing a bridge of length $L_b$ takes distance $L_{\\text{train}} + L_b$.",
        "**Round-trip Average Speed (equal halves):** Use harmonic mean $\\frac{2ab}{a+b}$, NEVER $\\frac{a+b}{2}$!",
      ]),
      quickCheck(
        "A car travels uphill at $30\\text{ km/h}$ and returns the same distance downhill at $60\\text{ km/h}$. What is its overall **average speed**?",
        [
          { id: "a", text: "$45\\text{ km/h}$" },
          { id: "b", text: "$40\\text{ km/h}$" },
          { id: "c", text: "$50\\text{ km/h}$" },
          { id: "d", text: "$36\\text{ km/h}$" },
        ],
        "b",
        "Harmonic mean $\\frac{2(30)(60)}{30 + 60} = \\frac{3600}{90} = 40\\text{ km/h}$.",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "जाँदा $40\\text{ km/h}$ र फर्कँदा $60\\text{ km/h}$ भए औसत वेग $(40+60)/2 = 50$ **होइन** — $\\frac{2\\times 40\\times 60}{40+60} = 48\\text{ km/h}$ हुन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Average speed across two equal distances is $\\frac{2v_1 v_2}{v_1 + v_2}$ ($48\\text{ km/h}$ for $40$ and $60$), NOT the arithmetic mean!",
      ),
    ],
    exampleNe: [
      p("$10$ जना कामदारले एउटा काम $12$ दिनमा सिध्याउँछन् भने $15$ जनाले कति दिनमा सिध्याउलान् ?"),
      step(1, "$M_1 D_1 = M_2 D_2 \\implies 10 \\times 12 = 15 \\times D_2$।"),
      step(2, "$D_2 = \\frac{120}{15} = 8$ दिन।"),
    ],
    exampleEn: [
      p(
        "A finishes a job in $12$ days and B in $24$ days. In how many days can A and B complete it together?",
      ),
      step(
        1,
        "Total Work $= \\text{LCM}(12, 24) = 24$ units $\\implies A = 2\\text{ units/day}, B = 1\\text{ unit/day}$.",
      ),
      step(2, "Together: $2+1 = 3\\text{ units/day} \\implies \\frac{24}{3} = 8\\text{ days}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "A ले एउटा काम $10$ दिनमा र B ले $15$ दिनमा पूरा गर्दछन् भने दुवै जना मिलेर सोही काम कति दिनमा पूरा गर्न सक्छन् ?",
        ),
      ],
      en: [
        p(
          "Pipe A fills a tank in $10$ hours and Pipe B fills it in $15$ hours. How many hours do both pipes take together?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 6,
        tolerance: 0.01,
        unit: "hours",
        explanation: {
          ne: [p("कुल काम $= \\text{LCM}(10,15) = 30$; क्षमता $3+2=5/\\text{घण्टा} \\implies 30/5 = 6$।")],
          en: [p("Total work = 30; combined rate = $3 + 2 = 5$/hr $\\implies 30 / 5 = 6$ hours.")],
        },
      },
    },
  },
  {
    parentCode: "ent-iq-core",
    code: "ent-iq-t3-direction-blood-relations-venn-calendar",
    titleNe: "दिशा–दूरी, रगतको नाता, घडी कोण र भेन चित्र (IQ Logic)",
    titleEn: "Direction Sense, Blood Relations, Clock Angles & Calendar IQ",
    prefix: "IQ & Aptitude 3: Logic, Clock & Blood Relations",
    lessonNe: [
      list([
        "**घडीका सुईको कोण:** $h$ बजेर $m$ मिनेट हुँदा कोण **$\\theta = |30h - 5.5m|$** (यदि $>180^\\circ$ आए $360^\\circ - \\theta$)!",
        "**दिशा र पाइथागोरस:** उत्तर $\\uparrow$, दक्षिण $\\downarrow$, पूर्व $\\rightarrow$, पश्चिम $\\leftarrow$; दायाँ ९०° = घडी दिशा (Clockwise), बायाँ ९०° = विपरीत दिशा।",
        "**रगतको नाता (Family Tree):** पुरुष $+$, महिला $-$, दाजुभाइ–दिदीबहिनी तेर्सो धर्का, दम्पती दोहोरो चिह्न, सन्तान तल पुस्ता बनाएर हल गर्दा गल्ती शून्य हुन्छ।",
      ]),
    ],
    lessonEn: [
      list([
        "**Exact Clock Angle Formula:** Between hour and minute hands at $h:m$: **$\\theta = |30h - 5.5m|$** (take $360^\\circ - \\theta$ if reflex angle $>180^\\circ$).",
        "**Odd Days in Calendar:** Ordinary year (365 days) = **1 odd day**; Leap year (divisible by 4, or by 400 for century years like `2000`) = **2 odd days**.",
        "**Syllogisms & Venn Logic:** Draw minimal overlapping circles; remember *'Some A are B'* allows *All A are B* too, unless ruled out.",
      ]),
    ],
    noteNe: [
      p(
        "घडीको सुई कोण सूत्र `$|30h - 5.5m|$` ले `3:30` ($|90 - 165| = 75^\\circ$) जस्ता सबै परीक्षा प्रश्न २ सेकेन्डमा निकाल्छ।",
      ),
    ],
    noteEn: [
      p(
        "Hands coincide every $65\\frac{5}{11}$ minutes (11 times in 12 hours, 22 times in 24 hours—never 12 times because 12:00 handles both 11–12 and 12–1!).",
      ),
    ],
    exampleNe: [
      p(
        "एक व्यक्ति पूर्वतिर $6\\text{ km}$ हिँडेर बायाँ मोडिई उत्तरतिर $8\\text{ km}$ हिँड्छ। ऊ सुरु बिन्दुबाट कति टाढा र कुन दिशामा छ ?",
      ),
      step(1, "सिधा विस्थापन $= \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = 10\\text{ km}$।"),
      step(2, "दिशा: सुरु बिन्दुबाट **उत्तर–पूर्व (North-East)**।"),
    ],
    exampleEn: [
      p("Find the acute angle between the hour and minute hands at **4:20**."),
      step(1, "$\\theta = |30(4) - 5.5(20)| = |120 - 110| = 10^\\circ$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "घडीमा ठीक **३ बजेर ३० मिनेट (3:30)** हुँदा घण्टा र मिनेटको सुई बिचको सानो कोण कति डिग्री ($^\\circ$) हुन्छ ?",
        ),
      ],
      en: [
        p("What is the acute angle (in degrees) between the hour and minute hands of a clock at **3:30**?"),
      ],
      answer: {
        type: "numeric",
        value: 75,
        tolerance: 0.01,
        unit: "deg",
        explanation: {
          ne: [p("$|30 \\times 3 - 5.5 \\times 30| = |90 - 165| = 75^\\circ$।")],
          en: [p("$|30(3) - 5.5(30)| = |90 - 165| = 75^\\circ$.")],
        },
      },
    },
  },

  // ── IOE Engineering & CEE Medical High-Yield ───────────────────────────────
  {
    parentCode: "ent-ioe-cee-core",
    code: "ent-ioe-t1-projectile-calculus-vectors",
    titleNe: "IOE भौतिकशास्त्र/गणित: प्रक्षेपण, सीमा (Limits) र डेरिभेटिभ सर्टकट",
    titleEn: "IOE High-Yield: Projectile Range, L'Hopital Limits & Derivatives",
    prefix: "IOE Entrance 1: Projectile & Calculus Shortcuts",
    lessonNe: [
      p("पुल्चोक/IOE इन्जिनियरिङ प्रवेश परीक्षा (MCQ) मा समय बचाउने उच्च–प्रतिफल सूत्रहरू:"),
      formulaCard(
        "IOE प्रवेश परीक्षा सर्टकट र त्रुटि नियम",
        "R_{\\max} = \\frac{u^2}{g} = 4H_{\\max} \\;(\\theta=45^\\circ), \\qquad \\lim_{x\\to 0}\\frac{\\sin ax}{bx} = \\frac{a}{b}, \\qquad \\int e^x[f+f']dx = e^x f",
        [
          { symbol: "%Δz त्रुटि", meaning: "z = aᵖbᑫ/cʳ मा अधिकतम प्रतिशत त्रुटि = p(%Δa)+q(%Δb)+r(%Δc)" },
          { symbol: "L'Hôpital", meaning: "0/0 वा ∞/∞ रूप आएमा अंश र हर अलग डेरिभेटिभ लिनुहोस्" },
        ],
        "प्रक्षेपण पथको सर्वोच्च बिन्दुमा वेग u cosθ रहन्छ, शून्य होइन!",
      ),
      list([
        "**पूरक कोण (Complementary Angles):** $\\theta$ र $90^\\circ - \\theta$ दुवैमा तेर्सो दूरी $R$ बराबर हुन्छ।",
        "**सीमा (Limits) L'Hospital नियम:** $\\frac{0}{0}$ वा $\\frac{\\infty}{\\infty}$ आएमा अंश र हरको अलग–अलग डेरिभेटिभ लिनुहोस् ($\\lim_{x\\to 0}\\frac{\\sin ax}{bx} = \\frac{a}{b}$, $\\lim_{x\\to 0}(1+kx)^{1/x} = e^k$)।",
      ]),
      quickCheck(
        "यदि एक गोलाको अर्धव्यास मापनमा **$2\\%$** त्रुटि ($\\Delta r / r = 2\\%$) छ भने आयतन $V = \\frac{4}{3}\\pi r^3$ मा अधिकतम प्रतिशत त्रुटि कति हुन्छ ?",
        [
          { id: "a", text: "$2\\%$" },
          { id: "b", text: "$4\\%$" },
          { id: "c", text: "$6\\%$" },
          { id: "d", text: "$8\\%$" },
        ],
        "c",
        "आयतन $r^3$ सँग समानुपातिक भएकाले अधिकतम प्रतिशत त्रुटि $= 3 \\times 2\\% = 6\\%$ हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Shave 45 seconds per MCQ on IOE / KU / +2 Physics & Maths entrances with exact analytical invariants:",
      ),
      formulaCard(
        "IOE High-Yield Invariants & Integrals",
        "R_{\\max} = 4H_{\\max} \\;(\\theta=45^\\circ), \\qquad \\int e^x[f(x)+f'(x)]\\,dx = e^x f(x) + C",
        [
          { symbol: "% Error (aᵖ/cʳ)", meaning: "Max error % = p(%Δa) + r(%Δc) — always ADD exponents!" },
          { symbol: "(1 + kx)^(1/x)", meaning: "Limit as x → 0 equals eᵏ" },
        ],
        "Note that % error always adds even for denominator variables!",
      ),
      list([
        "**Projectile Symmetry:** Equal horizontal range $R$ at $\\theta$ and $(90^\\circ - \\theta)$; at $45^\\circ$, **$R_{\\max} = \\frac{u^2}{g} = 4H_{\\max}$**; speed at peak height = **$u\\cos\\theta$** (NOT zero!).",
        "**Percentage Error ($\\% \\frac{\\Delta z}{z}$):** For $z = \\frac{a^2 b^{1/2}}{c^3}$, $\\% \\text{max error} = 2(\\%\\Delta a) + \\frac{1}{2}(\\%\\Delta b) + 3(\\%\\Delta c)$.",
        "**Calculus MCQs:** Use L'Hospital's rule once on $\\frac{0}{0}$; remember $\\int e^x[f(x) + f'(x)]dx = e^x f(x) + C$!",
      ]),
      quickCheck(
        "If radius $r$ of a sphere is measured with **$2\\%$** uncertainty, what is the maximum percentage error in its volume $V = \\frac{4}{3}\\pi r^3$?",
        [
          { id: "a", text: "$2\\%$" },
          { id: "b", text: "$4\\%$" },
          { id: "c", text: "$6\\%$" },
          { id: "d", text: "$8\\%$" },
        ],
        "c",
        "Relative error multiplies exponent $3 \\times 2\\% = 6\\%$.",
      ),
    ],
    noteNe: [
      p(
        "यदि $\\%\\Delta r = 2\\%$ भए गोलाको आयतन $V = \\frac{4}{3}\\pi r^3$ मा अधिकतम त्रुटि **$3 \\times 2\\% = 6\\%$** हुन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Two vectors $\\vec{A}$ and $\\vec{B}$ are perpendicular iff dot product **$\\vec{A} \\cdot \\vec{B} = 0$** (scalar check!), and parallel iff cross product vanishes.",
      ),
    ],
    exampleNe: [
      p(
        "प्रक्षेपण कोण $45^\\circ$ मा प्रक्षेपण गर्दा यदि अधिकतम तेर्सो दूरी $R = 100\\text{ m}$ छ भने अधिकतम उचाइ $H$ कति हुन्छ ?",
      ),
      step(1, "$\\theta = 45^\\circ$ मा सम्बन्ध: **$R = 4H$**।"),
      step(2, "$H = \\frac{100}{4} = 25\\text{ m}$।"),
    ],
    exampleEn: [
      p("Evaluate $\\lim_{x\\to 0} \\frac{\\sin 5x}{3x}$ and $\\lim_{x\\to 0} \\frac{e^{2x} - 1}{x}$."),
      step(
        1,
        "$\\frac{\\sin 5x}{3x} \\to \\frac{5}{3}$. Using L'Hospital on $\\frac{e^{2x}-1}{x}$ gives $\\frac{2e^0}{1} = 2$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एउटा बललाई $45^\\circ$ कोणमा फ्याँक्दा तेर्सो अधिकतम दूरी $R = 80\\text{ m}$ पुगेको छ भने बल पुगेको अधिकतम उचाइ $H$ (मिटरमा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A projectile launched at $45^\\circ$ reaches a maximum horizontal range of $80\\text{ m}$. Find the maximum vertical height $H$ (in metres).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 20,
        tolerance: 0.05,
        unit: "m",
        explanation: {
          ne: [p("$45^\\circ$ कोणमा $R = 4H \\implies H = 80 / 4 = 20\\text{ m}$।")],
          en: [p("At $45^\\circ$, $R_{\\max} = 4H \\implies H = 80 / 4 = 20\\text{ m}$.")],
        },
      },
    },
  },
  {
    parentCode: "ent-ioe-cee-core",
    code: "ent-cee-t2-biology-organic-chemistry-highyield",
    titleNe: "CEE चिकित्सा प्रवेश: कोशिका–रक्त–हर्मोन र अर्ग्यानिक रसायन परीक्षण",
    titleEn: "CEE Medical High-Yield: Physiology Traps & Organic Tests",
    prefix: "CEE Entrance 2: Biology & Organic High-Yield",
    lessonNe: [
      p("CEE मेडिकल/नर्सिङ प्रवेश परीक्षामा बारम्बार सोधिने जीवविज्ञान र रसायनका प्रमुख बिन्दु:"),
      table(
        ["विषय", "उच्च–सम्भावित तथ्य (High-Yield)"],
        [
          [
            "मुटुको पेसमेकर र भिटामिन",
            "**SA Node** (प्राकृतिक पेसमेकर); **Vit K** (रगत जमाउने प्रोथ्रोम्बिन), **Vit C** (स्कर्भी रोक्ने)",
          ],
          [
            "मृगौला (Nephron)",
            "रक्त छान्ने **Glomerulus / Bowman's capsule**; पानी पुनरवशोषण **ADH (Vasopressin)** बाट (कमी: Diabetes insipidus)",
          ],
          [
            "क्रान्ज एनाटोमी र रुबिसको",
            "**$C_4$ वनस्पति** (मकै, उखु) मा **Kranz anatomy**; प्रथम स्थिर उत्पादन ४-कार्बन OAA",
          ],
          [
            "अर्ग्यानिक परीक्षण",
            "**Tollens (Silver mirror) / Fehling:** एल्डिहाइड मात्र (किटोन होइन); **Lucas test:** $3^\\circ > 2^\\circ > 1^\\circ$ अल्कोहल तुरुन्त धमिलो",
          ],
        ],
        "CEE चिकित्सा प्रवेश सारांश",
      ),
    ],
    lessonEn: [
      p(
        "Nail commonly confused medical-entrance distinctions across Botany, Zoology, and Organic Chemistry:",
      ),
      list([
        "**Diabetes Mellitus vs Diabetes Insipidus:** Mellitus = **Insulin** deficiency (sweet urine glucose); Insipidus = **ADH** deficiency from posterior pituitary (excess dilute urine).",
        "**Universal Donor vs Recipient:** **O-negative** RBCs lack A, B, and Rh antigens (universal donor); **AB-positive** plasma lacks anti-A/B antibodies (universal recipient).",
        "**Organic Name Reactions:** **Wurtz** (alkyl halide + Na/dry ether $\\to$ even alkane), **Cannizzaro** (aldehydes lacking $\\alpha$-H, e.g., $HCHO$, benzaldehyde), **Haloform** ($CH_3CO-$ or $CH_3CH(OH)-$ gives yellow $CHI_3$).",
      ]),
    ],
    noteNe: [
      p(
        "**Insulin** प्यानक्रियासको Islets of Langerhans का **Beta ($\\beta$) कोष** बाट र **Glucagon** **Alpha ($\\alpha$) कोष** बाट निस्कन्छ।",
      ),
    ],
    noteEn: [
      p(
        "DNA replication is **semi-conservative** (Meselson & Stahl), leading strand runs continuously $5'\\to 3'$, Okazaki fragments join via **DNA Ligase**.",
      ),
    ],
    exampleNe: [
      p("एल्डिहाइड (Propanal) र किटोन (Propanone) लाई प्रयोगशालामा कसरी छुट्याउनुहुन्छ ?"),
      step(
        1,
        "**Tollens' reagent** (अम्मोनिकल $\\text{AgNO}_3$) सँग तताउँदा प्रोपानालले **चम्किलो चाँदीको ऐना (Silver mirror)** बनाउँछ।",
      ),
      step(2, "किटोन (Propanone) ले Tollens वा Fehling सँग प्रतिक्रिया गर्दैन।"),
    ],
    exampleEn: [
      p(
        "Arrange primary ($1^\\circ$), secondary ($2^\\circ$), and tertiary ($3^\\circ$) alcohols in decreasing speed of reaction with Lucas reagent (conc. $\\text{HCl} + \\text{ZnCl}_2$).",
      ),
      step(
        1,
        "Carbenium ion stability $3^\\circ > 2^\\circ > 1^\\circ$ gives speed **$3^\\circ$ (immediate cloudiness) > $2^\\circ$ (~5 min) > $1^\\circ$ (no turbidity at room temp)**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "रगत दान गर्दा कुन रक्त समूह र Rh प्रकार भएको व्यक्तिलाई 'सर्वव्यापी रक्तदाता' (Universal RBC Donor) मानिन्छ ?",
        ),
      ],
      en: [p("Which blood group is the Universal Red Blood Cell (RBC) Donor in emergency transfusions?")],
      options: [
        opt("a", "AB Positive (AB+)", "AB Positive (AB+)"),
        opt("b", "O Positive (O+)", "O Positive (O+)"),
        opt("c", "O Negative (O-)", "O Negative (O-)"),
        opt("d", "A Negative (A-)", "A Negative (A-)"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "AB+ सर्वव्यापी ग्राही (Universal recipient) हो।",
            en: "AB+ is the universal recipient, not donor.",
          },
          b: {
            ne: "O+ मा Rh एन्टिजेन हुने हुँदा Rh- ऋणात्मक व्यक्तिलाई दिन मिल्दैन।",
            en: "O+ carries the Rh antigen and triggers reaction in Rh- recipients.",
          },
          d: { ne: "A- मा A एन्टिजेन हुनाले B र O लाई मिल्दैन।", en: "A- carries the A surface antigen." },
        }),
        explanation: {
          ne: [
            p(
              "**O- (O Negative)** रगतको रातो कोषमा A, B र Rh कुनै पनि एन्टिजेन नहुने भएकाले आकस्मिक अवस्थामा सबैलाई दिन मिल्छ।",
            ),
          ],
          en: [p("**O-** RBCs carry zero A, B, or Rh antigens, preventing recipient agglutination.")],
        },
      },
    },
  },

  // ── Financial Literacy & Nepal Practical Systems ───────────────────────────
  {
    parentCode: "ent-life-core",
    code: "ent-life-t1-banking-budgeting-interest-cards",
    titleNe: "नेपाली बैंकिङ: बचत vs मुद्दती खाता, ५०–३०–२० बजेट र डिजिटल सुरक्षा",
    titleEn: "Banking in Nepal, 50/30/20 Budgeting & Smart Loan/Credit Sense",
    prefix: "Life Skills 1: Banking & Personal Finance",
    lessonNe: [
      p("विद्यार्थी र युवाहरूका लागि व्यावहारिक वित्तीय साक्षरता:"),
      table(
        ["खाता / अवधारणा", "मुख्य विशेषता", "कहाँ उपयोगी ?"],
        [
          ["चल्ती (Current)", "ब्याज नआउने, कारोबार सीमा खुला", "व्यापारिक फर्म / कम्पनीका लागि"],
          [
            "बचत (Savings)",
            "चक्रवृद्धि/त्रैमासिक ब्याज + सजिलो झिक्ने (ATM/ConnectIPS)",
            "दैनिक व्यक्तिगत र विद्यार्थी खर्च प्रबंधन",
          ],
          [
            "मुद्दती (Fixed Deposit — FD)",
            "निश्चित समय ($3$ महिना–५ वर्ष) लक्ड, सबैभन्दा उच्च ब्याज",
            "दीर्घकालीन सुरक्षित बचत",
          ],
          [
            "**५०–३०–२० बजेट नियम**",
            "**५०% आवश्यकता** (खाना/बसाइ/शिक्षा), **३०% चाहना**, **२०% बचत/लगानी**",
            "मासिक तलब वा पकेट–मनी नियन्त्रण",
          ],
        ],
        "बैंकिङ र व्यक्तिगत बजेट प्रणाली",
      ),
    ],
    lessonEn: [
      p("Build lifelong financial stability early in life using Nepal's practical banking rules:"),
      list([
        "**Account choice:** Use **Savings** (liquidity + quarterly interest) for an **emergency fund (3–6 months of living expenses)** and **Fixed Deposit (FD)** for higher guaranteed returns on idle funds.",
        "**50 / 30 / 20 Rule:** Allocate $50\\%$ of take-home income to **Needs** (rent, food, study), $30\\%$ to **Wants**, and $20\\%$ straight into **Savings / Investments** (pay yourself first!).",
        "**Loan Reality Check:** Always compare **Effective Annual Rate** (compound interest, service fee, insurance)—never confuse flat monthly quotes with true APR.",
      ]),
    ],
    noteNe: [
      p(
        "कुनै पनि स्किमले 'कुनै जोखिम बिना महिनामै पैसा दोब्बर' भन्छ भने त्यो **पोंजी/पिरामिड ठगी** हो — नेपाल राष्ट्र बैंक (NRB) बाट इजाजत प्राप्त संस्थामा मात्र कारोबार गर्नुहोस्।",
      ),
    ],
    noteEn: [
      p(
        "Check whether a bank or cooperative is licensed and regulated by **Nepal Rastra Bank (NRB)** before depositing hard-earned savings.",
      ),
    ],
    exampleNe: [
      p("मासिक रु. ३०,००० कमाइ हुने युवाले ५०–३०–२० नियमअनुसार बचतमा कति छुट्याउनुपर्छ ?"),
      step(
        1,
        "बचत / लगानी (२०%) $= 30,000 \\times 0.20 = \\text{रु. } 6,000$ प्रति महिना (वर्षमा रु. ७२,००० + ब्याज!)।",
      ),
    ],
    exampleEn: [
      p("Why should you pay into savings *on payday* rather than saving 'whatever is left' at month-end?"),
      step(
        1,
        "Automating $20\\%$ first ('Pay Yourself First') adapts discretionary spending smoothly and stops lifestyle inflation from wiping out savings.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "५०–३०–२० बजेट नियमअनुसार मासिक रु. $40,000$ आम्दानी हुँदा न्यूनतम कति रकम (रु. मा) बचत/लगानीका लागि छुट्याउनुपर्छ ?",
        ),
      ],
      en: [
        p(
          "Under the 50/30/20 budgeting rule, how many Rupees per month should go to Savings/Investment out of a Rs. $40,000$ income?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 8000,
        tolerance: 1,
        unit: "Rs.",
        explanation: {
          ne: [p("आम्दानीको २०% बचत $= 40,000 \\times 0.20 = \\text{रु. } 8,000$।")],
          en: [p("$20\\%\\text{ of } 40,000 = \\text{Rs. } 8,000$.")],
        },
      },
    },
  },
  {
    parentCode: "ent-life-core",
    code: "ent-life-t2-nepse-ipo-demat-meroshare",
    titleNe: "नेपालको सेयर बजार: IPO, DEMAT, मेरोसेयर र NEPSE आधारभूत",
    titleEn: "Nepal Stock Market Basics: IPO, DEMAT, MeroShare & C-ASBA",
    prefix: "Life Skills 2: NEPSE, IPO & DEMAT",
    lessonNe: [
      p("नेपालमा प्राथमिक (IPO) र दोस्रो बजार (NEPSE) मा लगानी गर्न चाहिने **४ मुख्य प्रणालीहरू**:"),
      list([
        "**DEMAT (हितग्राही) खाता र CRN:** सेयरलाई कागज होइन डिजिटल रूपमा राख्ने खाता (**CDSC** अन्तर्गत DP/बैंकबाट खोलिन्छ); बैंकमा **CRN (C-ASBA)** नम्बर दर्ता अनिवार्य हुन्छ।",
        "**MeroShare (मेरोसेयर):** घरमै बसी अनलाइन **IPO** (सामान्यतः प्रति कित्ता **रु. १००**, न्यूनतम **१० कित्ता = रु. १,०००**) आवेदन दिन र **EDIS / WACC** गर्न।",
        "**प्राथमिक (IPO) vs दोस्रो बजार (NEPSE):** कम्पनीले सिधै बेच्ने पहिलो सेयर IPO हो; **TMS (Broker)** मार्फत किनबेच हुने खुल्ला बजार **NEPSE** हो।",
        "**लाभांश (Dividend):** कम्पनीले नाफाबाट दिने **बोनस सेयर** वा **नगद लाभांश** (पुँजीगत लाभकर अल्पकालीन/दीर्घकालीन र ब्रोकर कमिसन लाग्छ)।",
      ]),
    ],
    lessonEn: [
      p(
        "Understand Nepal's regulated capital market pipeline governed by **SEBON** (regulator), **NEPSE** (exchange), and **CDSC** (central depository):",
      ),
      table(
        ["Term", "Full Meaning / Role", "Action for a Beginner"],
        [
          [
            "**DEMAT Account**",
            "Electronic locker holding your shares (dematerialised)",
            "Open via any licensed Depository Participant (Bank/Broker)",
          ],
          [
            "**C-ASBA & CRN**",
            "Blocks your IPO money cleanly inside your bank account until allotment",
            "Register C-ASBA at your bank to get your CRN number",
          ],
          [
            "**MeroShare**",
            "CDSC portal for IPO applications, portfolio view & EDIS settlement",
            "Apply min. 10 units (Rs. 1,000 at Rs. 100 face value)",
          ],
          [
            "**TMS (Broker)**",
            "Secondary market trading platform (buy/sell listed shares)",
            "Invest only money you don't need short-term; study EPS & P/E ratio",
          ],
        ],
        "Nepal IPO & Share Market Essentials",
      ),
    ],
    noteNe: [
      p(
        "**EDIS (Electronic Delivery Instruction Slip):** दोस्रो बजारमा सेयर बेचिसकेपछि २४ घण्टाभित्र **मेरोसेयर** बाट EDIS नगरे २०% भारी जरिवाना (Close-out penalty) लाग्छ!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Never chase social-media rumours without checking **EPS (Earnings Per Share)**, **P/E Ratio**, and company fundamentals—and always complete **EDIS on MeroShare** within T+1 day after selling shares!",
      ),
    ],
    exampleNe: [
      p("नयाँ विद्यार्थीले नेपालमा पहिलोपटक IPO भर्न कुन ३ चरण पूरा गर्नुपर्छ ?"),
      step(1, "बैंक खाता खोलेर सोही बैंक वा ब्रोकरबाट **DEMAT खाता** र **MeroShare** सक्रिय गर्ने।"),
      step(2, "बैंकमा **C-ASBA** फारम भरी **CRN नम्बर** लिने।"),
      step(3, "मेरोसेयरको `My ASBA` मा गई १० कित्ता (रु. १,०००) का लागि बैंक खातामा मौज्दात राखी आवेदन दिने।"),
    ],
    exampleEn: [
      p(
        "A company reports Annual Net Profit Rs. $20\\text{ Crore}$ across $1\\text{ Crore}$ shares, and trades at Rs. $400$/share. Find its **EPS** and **P/E Ratio**.",
      ),
      step(1, "$\\text{EPS} = \\frac{20}{1} = \\text{Rs. } 20$ per share."),
      step(
        2,
        "$\\text{P/E Ratio} = \\frac{\\text{Market Price}}{\\text{EPS}} = \\frac{400}{20} = 20\\times$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "नेपालमा प्रति कित्ता रु. १०० अङ्कित मूल्यमा खुलेको साधारण IPO मा न्यूनतम १० कित्ता आवेदन दिन बैंक खातामा कम्तीमा कति रुपैयाँ हुनुपर्छ ?",
        ),
      ],
      en: [
        p(
          "At the standard Nepali IPO par value of Rs. $100$ per share, what is the minimum rupee amount required to apply for the minimum $10$ units?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 1000,
        tolerance: 0,
        unit: "Rs.",
        explanation: {
          ne: [p("$10 \\text{ कित्ता} \\times \\text{रु. } 100 = \\text{रु. } 1,000$।")],
          en: [p("$10 \\text{ units} \\times \\text{Rs. } 100 = \\text{Rs. } 1,000$.")],
        },
      },
    },
  },
  {
    parentCode: "ent-life-core",
    code: "ent-life-t3-pan-vat-tax-civic-literacy",
    titleNe: "नेपालमा PAN दर्ता, आयकर स्ल्याब, १% सामाजिक सुरक्षा र नागरिक सेवा",
    titleEn: "Personal PAN in Nepal, Income Tax Slabs, 13% VAT & Civic Docs",
    prefix: "Life Skills 3: PAN, Tax & Civic Docs",
    lessonNe: [
      list([
        "**स्थायी लेखा नम्बर (Personal PAN):** आन्तरिक राजस्व विभाग (**IRD**) बाट नागरिकता आधारमा निःशुल्क निस्कने ९ अङ्कको कर परिचय नम्बर (जागिर, फ्रिल्यान्सिङ, ब्रोकर खाता वा बैंक ब्याज कर समायोजनमा अनिवार्य)।",
        "**१% सामाजिक सुरक्षा कर र प्रगतिशील आयकर:** अविवाहितका लागि पहिलो वार्षिक **रु. ५,००,०००** (र दम्पतीका लागि **रु. ६,००,०००**) सम्म केवल **१%** सामाजिक सुरक्षा कर (SSF/CIT योगदानकर्ता भए सो १% समेत नलाग्ने प्रावधान), र त्यसभन्दा माथिको आम्दानीमा मात्र क्रमशः १०%, २०%, ३०%, ३६% स्ल्याबअनुसार कर लाग्छ।",
        "**नागरिक कागजात सुरक्षा:** नागरिकता, राष्ट्रिय परिचयपत्र (NID), जन्मदर्ता, राहदानी र प्यान नम्बर सुरक्षित डिजिटली ब्याकअप राख्ने र **नागरिक एप (Nagarik App)** बाट आधिकारिक सेवा लिने।",
      ]),
    ],
    lessonEn: [
      list([
        "**Personal PAN (9 digits, IRD):** Free lifetime tax ID obtained with Nepali Citizenship via the Inland Revenue Department (`ird.gov.np`) or **Nagarik App**—required before salaried jobs, freelance payouts, or secondary share trading.",
        "**Progressive Income Tax (No whole-income jump!):** Higher tax slabs ($10\\%, 20\\%, 30\\%$) apply **only to the slice of income above each slab limit**, never retroactively to your first slab.",
        "**TDS (Tax Deducted at Source):** Freelancers ($15\\%$ / $1.5\\%$ VAT-registered) and bank interest ($6\\%$ on personal FD/savings interest) deduct tax upfront into your PAN record.",
      ]),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "माथिल्लो आयकर स्ल्याब लाग्दा पूरै तलबमा २०% वा ३०% **लाग्दैन** — केवल अघिल्लो सीमा नाघेको अतिरिक्त भागमा मात्र माथिल्लो दर लाग्छ!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Moving into a $10\\%$ or $20\\%$ income-tax bracket never reduces your take-home pay: progressive tax applies higher percentages **only to the incremental portion** above the slab threshold.",
      ),
    ],
    exampleNe: [
      p(
        "एक अविवाहित युवकको वार्षिक करयोग्य तलब रु. ७,००,००० छ (सामान्य स्ल्याब: पहिलो ५ लाखमा १%, अर्को २ लाखमा १०%)। वार्षिक कर कति हुन्छ ?",
      ),
      step(1, "पहिलो ५,००,००० मा १% $= \\text{रु. } 5,000$।"),
      step(
        2,
        "बाँकी २,००,००० मा १०% $= \\text{रु. } 20,000$ $\\implies$ कुल कर $= \\text{रु. } 25,000$ (करिब **३.५७% औसत दर** मात्र!)।",
      ),
    ],
    exampleEn: [
      p(
        "Compute total progressive tax on Rs. $6,00,000$ if the first Rs. $5,00,000$ is taxed at $1\\%$ and the remaining Rs. $1,00,000$ at $10\\%$.",
      ),
      step(1, "$1\\%\\text{ of } 5,00,000 = 5,000$; $10\\%\\text{ of } 1,00,000 = 10,000$."),
      step(2, "Total annual tax = **Rs. $15,000$**."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("यदि पसलमा रु. २,००० को सामान किन्दा १३% मूल्य अभिवृद्धि कर (VAT) थपिएमा जम्मा कति रुपैयाँ तिर्नुपर्छ ?")],
      en: [
        p(
          "If an electronics store adds Nepal's standard $13\\%$ VAT onto a Rs. $2,000$ net price, what is the total bill amount (in Rs.)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 2260,
        tolerance: 0.1,
        unit: "Rs.",
        explanation: {
          ne: [
            p("$13\\%\\text{ VAT} = 2000 \\times 0.13 = 260$, जम्मा बिल $= 2000 + 260 = \\text{रु. } 2,260$।"),
          ],
          en: [p("$13\\%\\text{ of } 2000 = 260 \\implies 2000 + 260 = \\text{Rs. } 2,260$.")],
        },
      },
    },
  },
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t4-nepal-economy-plans-sdgs",
    titleNe: "नेपालको अर्थतन्त्र, पञ्चवर्षीय योजना, कृषि/पर्यटन र दिगो विकास लक्ष्य",
    titleEn: "Nepal Economy, Periodic Plans, Tourism & Sustainable Development",
    prefix: "Loksewa GK 4: Nepal Economy & Plans",
    lessonNe: [
      p(
        "नेपालको योजनाबद्ध आर्थिक विकास वि.सं. २०१३ (प्रथम पञ्चवर्षीय योजना) बाट सुरु भई हाल **सोह्रौँ योजना (२०८१/८२ – २०८५/८६)** कार्यान्वयनमा छ:",
      ),
      list([
        "**अर्थतन्त्रका तीन स्तम्भ:** सेवा क्षेत्र (GDP मा करिब ६०%+ योगदान), कृषि (करिब २४%, तर करिब ६०% जनशक्ति संलग्न), र उद्योग/निर्माण।",
        "**विदेशी मुद्राका प्रमुख स्रोत:** विप्रेषण (Remittance — GDP को करिब २२–२५%), पर्यटन, र जलविद्युत/चिया/अलैँची/गलैँचा/पश्मिना निर्यात।",
        "**दिगो विकास लक्ष्य (SDGs 2016–2030):** १७ विश्वव्यापी लक्ष्यहरू (लक्ष्य १: गरिबी अन्त्य, लक्ष्य ४: गुणस्तरीय शिक्षा, लक्ष्य १३: जलवायु कार्य)।",
      ]),
    ],
    lessonEn: [
      p("Core macroeconomic structure of Nepal tested across Loksewa, NRB, and Banking exams:"),
      table(
        ["Domain", "Key Fact / Milestone"],
        [
          [
            "Planned Development",
            "Started **2013 BS (1956 AD)**; currently in the **16th Periodic Plan (2081/82–2085/86 BS)**",
          ],
          [
            "GDP Composition",
            "**Services (~62%)** leads GDP share; **Agriculture (~24%)** employs majority rural labour; **Industry (~14%)**",
          ],
          [
            "Central Bank",
            "**Nepal Rastra Bank (NRB)** established **2013 Baisakh 14** (regulates monetary policy, inflation, BFIs)",
          ],
          [
            "UN SDGs (2030)",
            "**17 Goals, 169 Targets** (Goal 4: Quality Education; Goal 7: Clean Hydro Energy)",
          ],
        ],
        "Nepal Economy & Development Summary",
      ),
    ],
    noteNe: [
      p(
        "**नेपाल राष्ट्र बैंक (NRB)** को स्थापना वि.सं. २०१३ वैशाख १४ मा भएको हो, र नेपाल **सन् २००४ (२३ अप्रिल)** मा विश्व व्यापार संगठन (WTO) को १४७ औँ सदस्य बनेको हो।",
      ),
    ],
    noteEn: [
      p(
        "Nepal joined the World Trade Organization (**WTO**) in **April 2004** (147th member) as the first Least Developed Country (LDC) via full negotiation.",
      ),
    ],
    exampleNe: [
      p("नेपालको पहिलो पञ्चवर्षीय योजना र नेपाल राष्ट्र बैंक दुवै कुन एउटै वर्षमा सुरु भएका थिए ?"),
      step(1, "दुवै **वि.सं. २०१३ (1956 AD)** मा सुरु भएका थिए — नेपालमा आधुनिक आर्थिक नीतिको ऐतिहासिक आधार वर्ष।"),
    ],
    exampleEn: [
      p("Name three major agricultural export products where Nepal holds strong niche advantage."),
      step(1, "**Large Cardamom (Alainchi)**, **Orthodox Himalayan Tea**, and **Ginger / Coffee**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नेपालको केन्द्रीय बैंक 'नेपाल राष्ट्र बैंक (NRB)' र पहिलो पञ्चवर्षीय योजना कुन वर्षदेखि सुरु भएका हुन् ?")],
      en: [
        p(
          "In which Bikram Sambat year were both Nepal Rastra Bank and Nepal's First Five-Year Plan launched?",
        ),
      ],
      options: [
        opt("a", "वि.सं. २००७ (2007 BS)", "2007 BS"),
        opt("b", "वि.सं. २०१३ (2013 BS)", "2013 BS"),
        opt("c", "वि.सं. २०२८ (2028 BS)", "2028 BS"),
        opt("d", "वि.सं. २०४६ (2046 BS)", "2046 BS"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "२००७ सालमा प्रजातन्त्र स्थापना भएको हो।", en: "2007 BS marked the end of Rana rule." },
          c: {
            ne: "२०२८ मा नयाँ शिक्षा योजना आएको हो।",
            en: "2028 BS introduced the National Education System Plan.",
          },
          d: { ne: "२०४६ मा बहुदलीय व्यवस्था पुनःस्थापना भएको हो।", en: "2046 BS restored multiparty democracy." },
        }),
        explanation: {
          ne: [p("वि.सं. २०१३ वैशाख १४ मा नेपाल राष्ट्र बैंक र सोही वर्ष प्रथम पञ्चवर्षीय योजना सुरु भएको थियो।")],
          en: [p("Both Nepal Rastra Bank and the First Five-Year Plan launched in **2013 BS (1956 AD)**.")],
        },
      },
    },
  },
  {
    parentCode: "ent-iq-core",
    code: "ent-iq-t4-data-interpretation-ratios-averages",
    titleNe: "तथ्याङ्क व्याख्या (DI तालिका/पाई चार्ट), प्रतिशत परिवर्तन र औसत",
    titleEn: "Data Interpretation (Tables/Pie Charts), Percent Change & Averages",
    prefix: "IQ & Aptitude 4: Data Interpretation & Percent",
    lessonNe: [
      p(
        "अधिकृत/बैंकिङ/प्रवेश परीक्षामा तालिका वा पाई चार्ट ($100\\% = 360^\\circ \\implies 1\\% = 3.6^\\circ$) बाट छिटो हिसाब निकाल्ने प्रमुख सूत्रहरू:",
      ),
      m(
        "\\text{प्रतिशत वृद्धि/कमी} = \\frac{\\text{नयाँ} - \\text{पुरानो}}{\\text{पुरानो}} \\times 100\\%, \\qquad \\text{लगातार } +a\\%, +b\\% \\implies a + b + \\frac{ab}{100}\\%",
      ),
    ],
    lessonEn: [
      p(
        "Handle **Data Interpretation (DI)** pie charts ($100\\% = 360^\\circ$, so **$1\\% = 3.6^\\circ$**) and successive percentage questions rapidly:",
      ),
      list([
        "**Net Change after $+x\\%$ then $-x\\%$:** Always a **net loss** of $\\frac{x^2}{100}\\%$ (e.g., $+20\\%$ then $-20\\%$ $= -4\\%$!).",
        "**Fraction equivalents speed up DI $5\\times$:** $\\frac{1}{6} = 16.67\\%$, $\\frac{1}{7} = 14.28\\%$, $\\frac{1}{8} = 12.5\\%$, $\\frac{1}{9} = 11.11\\%$.",
      ]),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "कुनै मूल्य २०% बढाएर तुरुन्त २०% घटाउँदा पुरानै मान **आउँदैन** — सधैँ **$\\frac{x^2}{100}\\% = 4\\%$ नोक्सान** हुन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Compare 'by what % is A more than B' (divide by **B**) cleanly against 'by what % is B less than A' (divide by **A**).",
      ),
    ],
    exampleNe: [
      p("पाई चार्टमा शिक्षा खर्चले कुल खर्चको $25\\%$ ओगट्छ भने केन्द्रमा कति डिग्री कोण बनाउँछ ?"),
      step(
        1,
        "$1\\% = 3.6^\\circ \\implies 25 \\times 3.6^\\circ = 90^\\circ$ (वा $25\\% = \\frac{1}{4}$ र $\\frac{360^\\circ}{4} = 90^\\circ$)।",
      ),
    ],
    exampleEn: [
      p(
        "If salary rises by $10\\%$ in Year 1 and another $20\\%$ in Year 2, find total net percentage rise.",
      ),
      step(1, "$10 + 20 + \\frac{10 \\times 20}{100} = 30 + 2 = 32\\%$ net increase."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एउटा सामानको मूल्य पहिले $10\\%$ ले बढाई फेरि $10\\%$ ले घटाइयो। यदि सुरुको मूल्य रु. $1,000$ थियो भने अन्तिम मूल्य (रु. मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A Rs. $1,000$ jacket price is raised by $10\\%$ and then reduced by $10\\%$. What is the final price (in Rs.)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 990,
        tolerance: 0.1,
        unit: "Rs.",
        explanation: {
          ne: [p("$1000 \\to 1100$ ($+10\\%$), अनि $1100 - 110 = \\text{रु. } 990$ (१% खुद कमी)।")],
          en: [p("$1000 \\times 1.10 = 1100$; $1100 \\times 0.90 = 990$ ($1\\%$ net decrease).")],
        },
      },
    },
  },
  {
    parentCode: "ent-ioe-cee-core",
    code: "ent-ioe-cee-t3-physical-chem-moles-ph-thermo",
    titleNe: "IOE/CEE भौतिक र अकार्बनिक रसायन: मोल, नर्मलिटी र pH सर्टकट",
    titleEn: "IOE & CEE Physical Chemistry: Mole, Dilution (M₁V₁), pH & Hybridisation",
    prefix: "IOE & CEE Entrance 3: Physical Chemistry Traps",
    lessonNe: [
      m(
        "n = \\frac{\\text{मात्रा (g)}}{M} = \\frac{V_{\\text{STP}}}{22.4\\text{ L}}, \\qquad M_1 V_1 = M_2 V_2, \\qquad N = M \\times n\\text{-factor}",
      ),
      list([
        "**pH सर्टकट:** $\\text{pH} = -\\log_{10}[H^+]$; जब अम्ललाई $10\\times$ पातलो (Dilute) पारिन्छ, pH **१ ले बढ्छ** (तर $10^{-8}\\text{ M HCl}$ को pH ८ होइन **$6.98$** हुन्छ किनकि पानीको $10^{-7}$ योगदान जोडिन्छ!)।",
        "**संकरण (Hybridisation $H = \\frac{1}{2}(V + M - C + A)$):** $CH_4 = sp^3$ (१०९.५°), $BF_3 = sp^2$ (१२०°), $BeCl_2 / CO_2 = sp$ (१८०°); $NH_3$ ($sp^3$, १ लोन पेयर $\\to 107^\\circ$), $H_2O$ ($sp^3$, २ लोन पेयर $\\to 104.5^\\circ$)।",
      ]),
    ],
    lessonEn: [
      p("Avoid the classic $pH$ and $VSEPR$ angle traps on IOE / CEE Chemistry papers:"),
      list([
        "**Ideal Gas vs Real Gas & Dilution:** $M_1 V_1 = M_2 V_2$ (Molarity); $N_1 V_1 = N_2 V_2$ (Normality titration always works across **any** stoichiometry!).",
        "**Ultra-dilute Acid Trap:** The pH of $10^{-8}\\text{ M HCl}$ is **$\\approx 6.98$** (just under $7$), NEVER $8$!",
        "**Bond Angle Compression:** Even though $CH_4, NH_3,$ and $H_2O$ are all $sp^3$, lone pairs push bonds closer: **$CH_4 (109.5^\\circ) > NH_3 (107^\\circ) > H_2O (104.5^\\circ)$**.",
      ]),
    ],
    noteNe: [
      p(
        "**इलेक्ट्रोन युग्म नियम:** बन्ड जोडी + लोन जोडी = २ ($sp$), ३ ($sp^2$), ४ ($sp^3$); प्रत्येक अतिरिक्त लोन पेयरले बन्ड कोण करिब **२.५°** ले घटाउँछ।",
      ),
    ],
    noteEn: [
      p(
        "Standard Hydrogen Electrode (**SHE**) is assigned exact reference potential **$0.00\\text{ V}$**; Fluorine ($F_2$) is the strongest oxidising agent ($E^\\circ = +2.87\\text{ V}$).",
      ),
    ],
    exampleNe: [
      p(
        "$250\\text{ mL}$ को $2\\text{ M NaOH}$ घोललाई पानी हाली $1000\\text{ mL}$ बनाइयो भने नयाँ मोलारिटी कति हुन्छ ?",
      ),
      step(1, "$M_1 V_1 = M_2 V_2 \\implies 2 \\times 250 = M_2 \\times 1000$।"),
      step(2, "$M_2 = \\frac{500}{1000} = 0.5\\text{ M}$।"),
    ],
    exampleEn: [
      p(
        "Calculate the volume occupied by $11\\text{ g}$ of $\\text{CO}_2$ gas at STP (Molar mass $= 44\\text{ g/mol}$).",
      ),
      step(
        1,
        "$n = \\frac{11}{44} = 0.25\\text{ mol} \\implies V = 0.25 \\times 22.4\\text{ L} = 5.6\\text{ L}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("$0.01\\text{ M}$ ($= 10^{-2}\\text{ M}$) सान्द्रता भएको पूर्ण आयनीकृत HCl अम्लको pH मान कति हुन्छ ?")],
      en: [p("What is the pH of a $0.01\\text{ M}$ ($10^{-2}\\text{ M}$) solution of strong acid HCl?")],
      answer: {
        type: "numeric",
        value: 2,
        tolerance: 0.05,
        explanation: {
          ne: [p("$[H^+] = 10^{-2}\\text{ M} \\implies \\text{pH} = -\\log_{10}(10^{-2}) = 2$।")],
          en: [p("Strong acid gives $[H^+] = 10^{-2}\\text{ M} \\implies \\text{pH} = 2$.")],
        },
      },
    },
  },
];

import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  h,
  list,
  opt,
  p,
  publishItemIfMissing,
  type SeedStats,
  type StaffPool,
  schemeStep,
  step,
  table,
  whyWrong,
} from "./helpers.js";
import type { MathsSeedOutput } from "./see-maths-part1.js";

export async function seedSeeComputer(
  content: ContentService,
  people: StaffPool,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<MathsSeedOutput> {
  const n = (code: string) => {
    const id = nodes.get(code);
    if (!id) throw new Error(`Missing computer science node: ${code}`);
    return id;
  };
  const pub = (
    nodeCode: string,
    role: "lesson" | "note" | "example" | "practice",
    item: Parameters<typeof publishItemIfMissing>[4],
  ) => publishItemIfMissing(content, people, n(nodeCode), role, item, stats, existingTitles);

  const mcq: string[] = [];
  const saq: string[] = [];
  const laq: string[] = [];

  // ── 1.1 Networking & Telecommunication ─────────────────────────────────────
  await pub("comp-1-1-networking", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE CS 1.1 Lesson: Network Types, Media, Devices & Topologies" },
    body: {
      ne: [
        table(
          ["प्रकार / पक्ष", "विवरण", "उदाहरण"],
          [
            [
              "सञ्चार मोड (Mode)",
              "Simplex (एकतर्फी), Half-Duplex (पालैपालो), Full-Duplex (दुवैतर्फ एकैसाथ)",
              "रेडियो, वाकी-टकी, टेलिफोन",
            ],
            ["नेटवर्क क्षेत्र", "LAN (कोठा/भवन), MAN (सहर), WAN (विश्वव्यापी)", "स्कुल ल्याब, केबल टिभी, इन्टरनेट"],
            ["टोपोलोजी (Topology)", "Bus, Star, Ring, Mesh, Tree", "Star मा Switch/Hub केन्द्रीय यन्त्र हुन्छ"],
          ],
          "कम्प्युटर नेटवर्क सारांश",
        ),
        p(
          "तारयुक्त माध्यम (Guided Media) मा Twisted Pair (RJ-45), Coaxial र Optical Fiber पर्छन् भने ताररहित (Unguided) मा Radio Wave, Microwave, Infrared र Satellite पर्दछन्। यन्त्रहरूमा Modem (Modulator-Demodulator), Switch र Router मुख्य हुन्।",
        ),
      ],
      en: [
        table(
          ["Concept", "Classification", "Real-World Examples"],
          [
            [
              "Transmission Mode",
              "Simplex (1-way), Half-Duplex (alternate 2-way), Full-Duplex (simultaneous 2-way)",
              "TV/Radio, Walkie-talkie, Telephone call",
            ],
            [
              "Network Scope",
              "PAN, LAN (building), MAN (city), WAN (global)",
              "Bluetooth, School lab, City ISP, Internet",
            ],
            [
              "Network Topology",
              "Bus (backbone), Star (central switch), Ring (token), Mesh (redundant paths)",
              "Most school/office LANs use Star topology",
            ],
          ],
          "Networking & Telecommunication Overview",
        ),
        p(
          "Guided media include Twisted Pair (UTP/STP), Coaxial cable, and high-speed Optical Fiber. Unguided media use Radio waves (Wi-Fi), Microwaves, and Satellites. Routers connect separate networks while Switches forward frames inside a LAN.",
        ),
      ],
    },
  });

  mcq.push(
    await pub("comp-1-1-networking", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE CS 1.1 MCQ: Star Topology Central Device", marks: 1, difficulty: 1 },
      body: {
        ne: [p("सबै कम्प्युटरहरूलाई एउटै केन्द्रीय हब वा स्विचमा जोड्ने नेटवर्क टोपोलोजी कुन हो ?")],
        en: [p("Which network topology connects every node directly to a central hub or switch?")],
        options: [
          opt("a", "बस टोपोलोजी (Bus)", "Bus topology"),
          opt("b", "स्टार टोपोलोजी (Star)", "Star topology"),
          opt("c", "रिङ टोपोलोजी (Ring)", "Ring topology"),
          opt("d", "मेस टोपोलोजी (Mesh)", "Mesh topology"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "बस टोपोलोजीमा एउटै मुख्य केबल (Backbone) प्रयोग हुन्छ।",
            en: "Bus uses a single shared backbone cable.",
          },
          c: {
            ne: "रिङ टोपोलोजीमा प्रत्येक नोड गोलो चक्रमा जोडिन्छ।",
            en: "Ring connects nodes in a closed loop.",
          },
          d: {
            ne: "मेसमा प्रत्येक नोड अरू सबै नोडसँग सिधै जोडिन्छ।",
            en: "Mesh interconnects nodes directly without a single central hub.",
          },
        }),
        explanation: {
          ne: [
            p(
              "स्टार टोपोलोजीमा केन्द्रीय स्विच वा हबमार्फत डेटा आदानप्रदान हुन्छ, त्यसैले एउटा केबल बिग्रँदा अन्यमा असर पर्दैन।",
            ),
          ],
          en: [p("In a Star topology, all hosts wire to a central switch/hub, making fault isolation easy.")],
        },
      },
    }),
  );

  // ── 1.2 Ethical & Social Issues in ICT ─────────────────────────────────────
  await pub("comp-1-2-ict-ethics", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE CS 1.2 Lesson: Cyber Ethics, Digital Citizenship & Nepal Cyber Law" },
    body: {
      ne: [
        list([
          "**डिजिटल नैतिकता र सिटिजनसिप:** डिजिटल फुटप्रिन्ट (Digital Footprint) अनलाइन गतिविधिको स्थायी अभिलेख हो। साइबर बुलिङ, फिसिङ (Phishing) र सफ्टवेयर पाइरेसीबाट टाढा रहनुपर्छ।",
          "**नेपालको साइबर कानुन:** नेपालमा डिजिटल हस्ताक्षर, ई-कमर्स र साइबर अपराध नियमन गर्न **विद्युतीय कारोबार ऐन, २०६३ (Electronic Transactions Act 2063 B.S.)** लागू गरिएको छ।",
        ]),
      ],
      en: [
        list([
          "**Digital Citizenship & Footprint:** Every search, post, and login leaves a persistent digital footprint. Respect intellectual property, obtain permission before sharing images, and guard against phishing and cyberbullying.",
          "**Cyber Law of Nepal:** The **Electronic Transactions Act (ETA), 2063 B.S. (2006 AD)** legalises digital signatures and punishes hacking, data theft, and online fraud in Nepal.",
        ]),
      ],
    },
  });

  mcq.push(
    await pub("comp-1-2-ict-ethics", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE CS 1.2 MCQ: Nepal's Cyber Law Act", marks: 1, difficulty: 1 },
      body: {
        ne: [p("नेपालमा साइबर अपराध नियन्त्रण र विद्युतीय कारोबार नियमन गर्न कुन ऐन लागू गरिएको छ ?")],
        en: [p("Which legislation governs cybercrime and electronic commerce in Nepal?")],
        options: [
          opt("a", "विद्युतीय कारोबार ऐन, २०६३", "Electronic Transactions Act, 2063 B.S."),
          opt("b", "शिक्षा ऐन, २०२८", "Education Act, 2028 B.S."),
          opt("c", "कम्पनी ऐन, २०६३", "Companies Act, 2063 B.S."),
          opt("d", "श्रम ऐन, २०७४", "Labour Act, 2074 B.S."),
        ],
      },
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: { ne: "शिक्षा ऐन विद्यालय प्रणालीसँग सम्बन्धित छ।", en: "Deals with education administration." },
          c: { ne: "कम्पनी दर्ता र व्यवसाय नियमनका लागि हो।", en: "Regulates corporate entities." },
          d: { ne: "रोजगार र श्रमिक अधिकारसम्बन्धी ऐन हो।", en: "Covers employment and workers' rights." },
        }),
        explanation: {
          ne: [p("नेपालको साइबर कानुन 'विद्युतीय कारोबार ऐन, २०६३' (ETA 2063) अन्तर्गत पर्दछ।")],
          en: [p("The Electronic Transactions Act, 2063 B.S. is Nepal's foundational cyber law.")],
        },
      },
    }),
  );

  // ── 1.3 Computer Security ──────────────────────────────────────────────────
  await pub("comp-1-3-security", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE CS 1.3 Lesson: Information Security, Malware, Cryptography & UPS" },
    body: {
      ne: [
        list([
          "**सूचना सुरक्षा (CIA):** गोपनीयता (Confidentiality), अखण्डता (Integrity) र उपलब्धता (Availability)।",
          "**मालवेयर प्रकार:** Virus (फाइलमा टाँसिन्छ), Worm (नेटवर्कमा आफैँ फैलिन्छ), Trojan Horse (उपयोगी बनेर भित्र पस्छ), Ransomware (डेटा लक गरी फिरौती माग्छ) र Spyware/Keylogger।",
          "**सुरक्षा उपाय:** Antivirus, Firewall, दोहोरो प्रमाणीकरण (2FA), बायोमेट्रिक, Backup, Surge Protector र **UPS (Uninterruptible Power Supply)**।",
          "**क्रिप्टोग्राफी:** सामान्य पाठ (Plaintext) लाई गुप्त पाठ (Ciphertext) मा बदल्ने **Encryption** र पुनः सामान्य बनाउने **Decryption**।",
        ]),
      ],
      en: [
        list([
          "**Security Mechanisms:** Strong passwords + MFA/biometrics, Firewalls (filter network traffic), Antivirus updates, and regular off-site Backups.",
          "**Hardware Security:** Locks, CCTV, Surge protectors, and **UPS** (gives clean backup power during outages to prevent disk corruption).",
          "**Cryptography:** **Encryption** scrambles readable plaintext into unreadable ciphertext using a key; **Decryption** restores the original plaintext.",
        ]),
      ],
    },
  });

  // ── 1.4 E-Commerce ─────────────────────────────────────────────────────────
  await pub("comp-1-4-ecommerce", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE CS 1.4 Lesson: E-Commerce Models (B2B, B2C, C2C) & Digital Wallets" },
    body: {
      ne: [
        list([
          "**B2B (Business-to-Business):** व्यवसायीबिच थोक अनलाइन कारोबार।",
          "**B2C (Business-to-Consumer):** अनलाइन पसल (जस्तै Daraz) बाट सिधै उपभोक्तालाई बिक्री।",
          "**C2C (Consumer-to-Consumer):** एक उपभोक्ताले अर्को उपभोक्तालाई पुराना सामग्री बेच्नु (जस्तै Hamrobazar)।",
          "**एम-कमर्स र डिजिटल वालेट (नेपाल):** मोबाइलमार्फत कारोबार र भुक्तानीका लागि **eSewa, Khalti, ConnectIPS** र मोबाइल बैंकिङ व्यापक प्रयोग हुन्छन्।",
        ]),
      ],
      en: [
        list([
          "**B2B:** Wholesale online transactions between two businesses.",
          "**B2C:** Retail businesses selling directly to end consumers (e.g. Daraz).",
          "**C2C:** Individuals trading goods/services directly with each other (e.g. Hamrobazar).",
          "**M-Commerce & Digital Payments in Nepal:** Smartphones enable QR payments, utility bills, and fund transfers via eSewa, Khalti, Fonepay, ConnectIPS, and Mobile Banking.",
        ]),
      ],
    },
  });

  // ── 1.5 Contemporary Technology ────────────────────────────────────────────
  await pub("comp-1-5-contemporary-tech", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE CS 1.5 Lesson: Cloud Computing, AI, IoT & E-Governance" },
    body: {
      ne: [
        list([
          "**Cloud Computing:** इन्टरनेटमार्फत अन-डिमान्ड सर्भर/भण्डारण/सफ्टवेयर सेवा — **IaaS, PaaS, SaaS**।",
          "**AI (Artificial Intelligence):** मानव बुद्धिमत्ता जस्तै सिक्ने र निर्णय गर्ने प्रणाली (जस्तै आवाज पहिचान, सिफारिस, चिकित्सा निदान)।",
          "**IoT (Internet of Things):** सेन्सर र इन्टरनेट जोडिएका स्मार्ट यन्त्रहरू (स्मार्ट घडी, स्मार्ट सिँचाइ)।",
          "**E-Governance:** **G2C, G2B, G2G, G2E** मार्फत नागरिकलाई पारदर्शी अनलाइन सरकारी सेवा (जस्तै Nagarik App)।",
        ]),
      ],
      en: [
        list([
          "**Cloud Computing:** On-demand delivery of compute, storage, and software over the Internet via **IaaS** (Infrastructure), **PaaS** (Platform), and **SaaS** (Software such as Google Workspace).",
          "**Artificial Intelligence (AI):** Systems capable of pattern recognition, natural language processing, and decision support.",
          "**Internet of Things (IoT):** Physical sensors and appliances connected online to exchange telemetry (smart agriculture, wearables).",
          "**E-Governance:** Digital public services (Nagarik App, online passport/tax portals) delivering **G2C, G2B, G2G, G2E** efficiency.",
        ]),
      ],
    },
  });

  // ── 1.6 Number System (Fixing all errors in source PDF) ────────────────────
  await pub("comp-1-6-number-system", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE CS 1.6 Lesson: Binary, Octal, Decimal, Hex & Binary Arithmetic" },
    body: {
      ne: [
        table(
          ["प्रणाली", "आधार (Radix)", "प्रयोग हुने अङ्क", "विशेषता"],
          [
            ["बाइनरी (Binary)", "$2$", "$0, 1$", "कम्प्युटरको आधारभूत बिट प्रणाली"],
            ["अक्टल (Octal)", "$8$", "$0\\text{–}7$", "प्रत्येक अक्टल अङ्क = ३ बाइनरी बिट"],
            ["दशमलव (Decimal)", "$10$", "$0\\text{–}9$", "दैनिक जीवनको सङ्ख्या प्रणाली"],
            [
              "हेक्साडेसिमल (Hex)",
              "$16$",
              "$0\\text{–}9, A\\text{–}F$",
              "$A=10\\dots F=15$; प्रत्येक अङ्क = ४ बिट (निबल)",
            ],
          ],
          "चार प्रमुख अङ्क प्रणालीहरू",
        ),
        h("बाइनरी जोड, घटाउ र गुणन नियम"),
        list([
          "**बाइनरी जोड:** $0+0=0,\\; 0+1=1,\\; 1+0=1,\\; 1+1=10_2$ ($0$ लेखी $1$ हात लाग्ने)।",
          "**बाइनरी घटाउ:** $0-0=0,\\; 1-0=1,\\; 1-1=0,\\; 10_2-1=1$ (पछिल्लो स्तम्भबाट सापटी लिएर)।",
          "**बाइनरी भाग:** $1\\div 1=1,\\; 0\\div 1=0$, तर $1\\div 0$ र $0\\div 0$ अपरिभाषित (Undefined) हुन्।",
          "**एकाइ:** $1\\text{ निबल} = 4\\text{ बिट}$, $1\\text{ बाइट} = 8\\text{ बिट}$।",
        ]),
      ],
      en: [
        table(
          ["System", "Base (Radix)", "Valid Digits / Symbols", "Bit Grouping Shortcut"],
          [
            ["Binary", "$2$", "$0, 1$", "Smallest unit is 1 bit; 4 bits = nibble; 8 bits = byte"],
            ["Octal", "$8$", "$0\\text{–}7$", "Each octal digit equals a **3-bit** binary group (`4-2-1`)"],
            ["Decimal", "$10$", "$0\\text{–}9$", "Human base-10 positional system"],
            [
              "Hexadecimal",
              "$16$",
              "$0\\text{–}9, A\\text{–}F$ ($A=10 \\dots F=15$)",
              "Each hex digit equals a **4-bit** group (`8-4-2-1`)",
            ],
          ],
          "Computer Number Systems Overview",
        ),
        h("Binary Arithmetic Rules"),
        list([
          "**Addition:** $0+0=0,\\; 0+1=1,\\; 1+0=1,\\; 1+1=10_2$ (sum $0$, carry $1$); $1+1+1=11_2$.",
          "**Subtraction:** $0-0=0,\\; 1-0=1,\\; 1-1=0,\\; 10_2-1=1$ (borrow $1$ worth $2$ from left column).",
          "**Division:** $0\\div 1=0,\\; 1\\div 1=1$; division by zero ($1\\div 0$ and $0\\div 0$) is **undefined**.",
        ]),
      ],
    },
  });

  await pub("comp-1-6-number-system", "example", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE CS 1.6 Example: Octal/Hex Conversions & Binary Division" },
    body: {
      ne: [
        p("(क) $(236)_8$ लाई हेक्साडेसिमलमा र (ख) $(1AC)_{16}$ लाई दशमलवमा रूपान्तरण गर्नुहोस्।"),
        step(
          1,
          "$(236)_8$ को प्रत्येक अङ्कलाई ३-बिटमा लेख्दा: $2 = 010$, $3 = 011$, $6 = 110 \\implies (010011110)_2$।",
        ),
        step(2, "दायाँबाट ४-बिट समूह बनाउँदा: `1001` (= $9$) र `1110` (= $14 = E$) $\\implies (9E)_{16}$।"),
        step(
          3,
          "$(1AC)_{16} = 1\\times 16^2 + 10\\times 16^1 + 12\\times 16^0 = 256 + 160 + 12 = (428)_{10}$।",
        ),
      ],
      en: [
        p("Convert (a) $(236)_8$ to hexadecimal, and (b) $(1AC)_{16}$ to decimal."),
        step(1, "Expand each octal digit into 3 bits: $2=010$, $3=011$, $6=110 \\implies (010011110)_2$."),
        step(
          2,
          "Regroup into 4 bits from right to left: `1001` ($9$) and `1110` ($14 = E$) $\\implies (9E)_{16}$.",
        ),
        step(
          3,
          "Positional expansion: $(1AC)_{16} = 1\\times 16^2 + 10\\times 16^1 + 12\\times 16^0 = 256 + 160 + 12 = 428_{10}$.",
        ),
      ],
    },
  });

  saq.push(
    await pub("comp-1-6-number-system", "practice", {
      kind: "question",
      questionType: "written_saq",
      meta: { title: "SEE CS 1.6 SAQ: Binary Multiplication & Number Conversion", marks: 4, difficulty: 2 },
      body: {
        ne: [
          p(
            "(क) $(1010)_2 + (1101)_2$ जोड्नुहोस् र $(10111)_2 - (101)_2$ घटाउनुहोस्। (ख) $(110010011)_2$ लाई अक्टल र हेक्साडेसिमलमा रूपान्तरण गर्नुहोस्।",
          ),
        ],
        en: [
          p(
            "(a) Compute $(1010)_2 + (1101)_2$ and $(10111)_2 - (101)_2$. (b) Convert $(110010011)_2$ into octal and hexadecimal.",
          ),
        ],
      },
      answer: {
        type: "written_saq",
        modelAnswer: {
          ne: [
            p(
              "(क) $1010_2 + 1101_2 = (10111)_2$; $10111_2 - 101_2 = (10010)_2$। (ख) $(623)_8$ र $(193)_{16}$।",
            ),
          ],
          en: [
            p(
              "(a) $1010_2 + 1101_2 = (10111)_2$, $10111_2 - 101_2 = (10010)_2$. (b) $(623)_8$ and $(193)_{16}$.",
            ),
          ],
        },
        scheme: [
          schemeStep(1, "बाइनरी जोड $= (10111)_2$", "Correct binary addition $(10111)_2$"),
          schemeStep(1, "बाइनरी घटाउ $= (10010)_2$", "Correct binary subtraction $(10010)_2$"),
          schemeStep(1, "अक्टल समूह `110 010 011` $= (623)_8$", "3-bit grouping to get $(623)_8$"),
          schemeStep(1, "हेक्सा समूह `0001 1001 0011` $= (193)_{16}$", "4-bit grouping to get $(193)_{16}$"),
        ],
      },
    }),
  );

  // ── 2.1 Database Management System (DBMS) ──────────────────────────────────
  await pub("comp-2-1-dbms", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE CS 2.1 Lesson: RDBMS, Primary/Foreign Keys & Access Objects" },
    body: {
      ne: [
        list([
          "**डाटाबेस र DBMS:** व्यवस्थित डाटा सङ्ग्रहलाई Database भनिन्छ; MS-Access, MySQL र PostgreSQL DBMS का उदाहरण हुन्।",
          "**प्राथमिक साँचो (Primary Key) र बाह्य साँचो (Foreign Key):** तालिकामा प्रत्येक पङ्क्ति (Record) अलग पहिचान गर्ने अद्वितीय र खाली नहुने स्तम्भ Primary Key हो; अर्को तालिकाको Primary Key लाई सन्दर्भ गर्ने स्तम्भ Foreign Key हो।",
          "**MS-Access का ४ मुख्य अवयव:** **Table** (डाटा भण्डारण), **Query** (छान्ने र हेर्ने), **Form** (डाटा प्रविष्टि इन्टरफेस) र **Report** (मुद्रणयोग्य सारांश)।",
        ]),
      ],
      en: [
        list([
          "**DBMS & RDBMS:** Software for creating, storing, querying, and securing structured databases (e.g. MS Access, SQLite, PostgreSQL).",
          "**Primary vs Foreign Key:** A Primary Key uniquely identifies every record (cannot be NULL or duplicated); a Foreign Key links to a Primary Key in another table to enforce referential integrity.",
          "**MS Access Objects:** **Tables** store data rows/fields; **Queries** filter/sort records; **Forms** provide friendly input UI; **Reports** format records cleanly for printing.",
        ]),
      ],
    },
  });

  mcq.push(
    await pub("comp-2-1-dbms", "practice", {
      kind: "question",
      questionType: "mcq",
      meta: { title: "SEE CS 2.1 MCQ: Primary Key Property", marks: 1, difficulty: 1 },
      body: {
        ne: [p("डाटाबेस तालिकामा प्राथमिक साँचो (Primary Key) को मुख्य विशेषता कुन हो ?")],
        en: [p("Which property must hold for a Primary Key column in a database table?")],
        options: [
          opt("a", "दोहोरिन र खाली (NULL) हुन पाउँदैन — अद्वितीय हुन्छ", "Must contain unique, non-null values"),
          opt("b", "सधैँ पाठ (Text) मात्र हुनुपर्छ", "Must always store text strings"),
          opt("c", "अन्य तालिकामा सधैँ खाली रहन्छ", "Must contain duplicate rows"),
          opt("d", "केवल रिपोर्टमा मात्र प्रयोग हुन्छ", "Exists only inside printed reports"),
        ],
      },
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "ID वा RollNo जस्ता सङ्ख्यात्मक स्तम्भ प्रायः Primary Key हुन्छन्।",
            en: "Numeric IDs are common primary keys.",
          },
          c: { ne: "डुप्लिकेट मानले अद्वितीय पहिचान भङ्ग गर्छ।", en: "Duplicates are forbidden in a primary key." },
          d: { ne: "यो तालिका स्तरको मुख्य कुञ्जी हो।", en: "It is defined on the table itself." },
        }),
        explanation: {
          ne: [p("Primary Key ले प्रत्येक रेकर्डलाई अद्वितीय पहिचान दिलाउँछ।")],
          en: [p("Uniqueness and `NOT NULL` guarantee every row can be referenced unambiguously.")],
        },
      },
    }),
  );

  // ── 3.1 – 3.3 QBASIC, Modular Programming & File Handling ──────────────────
  await pub("comp-3-1-qbasic", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE CS 3.1 Lesson: QBASIC Data Types, Loops & String/Math Functions" },
    body: {
      ne: [
        list([
          "**चर र डेटा प्रकार:** `%` (Integer), `&` (Long), `!` (Single), `#` (Double), `$` (String — अक्षर/पाठ)।",
          "**नियन्त्रण संरचना:** `SELECT CASE ... END SELECT`, `FOR ... NEXT`, `WHILE ... WEND`, `DO ... LOOP`।",
          "**उपयोगी स्ट्रिङ फङ्सन:** `LEN(S$)` (लम्बाइ), `LEFT$(S$, n)`, `RIGHT$(S$, n)`, `MID$(S$, start, len)`, `UCASE$` / `LCASE$`।",
        ]),
      ],
      en: [
        list([
          "**Variable Suffixes:** `%` Integer, `&` Long, `!` Single, `#` Double, `$` String.",
          "**Loops & Branching:** `IF...THEN...ELSE`, `SELECT CASE`, `FOR...NEXT`, `WHILE...WEND`, `DO...LOOP UNTIL`.",
          "**Built-in Functions:** `LEN()`, `LEFT$()`, `RIGHT$()`, `MID$()`, `UCASE$()`, `LCASE$()`, `INT()`, `SQR()`, `MOD`.",
        ]),
      ],
    },
  });

  await pub("comp-3-2-modular", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE CS 3.2 Lesson: SUB vs FUNCTION Procedures in QBASIC" },
    body: {
      ne: [
        table(
          ["तुलना", "SUB Procedure", "FUNCTION Procedure"],
          [
            [
              "मान फिर्ता (Return)",
              "सिधै मान फिर्ता गर्दैन (आफैँ OUTPUT प्रिन्ट गर्छ)",
              "फङ्सनको नाममार्फत एउटै मान फिर्ता गर्छ",
            ],
            [
              "बोलाउने तरिका",
              "`CALL ProcName(arg)` प्रयोग हुन्छ",
              "अभिव्यक्ति वा `PRINT FuncName(arg)` मा प्रयोग हुन्छ",
            ],
            ["सुरु / अन्त्य", "`SUB ... END SUB`", "`FUNCTION ... END FUNCTION`"],
          ],
          "SUB र FUNCTION बिचका भिन्नताहरू",
        ),
        callout(
          "keyPoint",
          "मुख्य प्रोग्रामबाट पठाइने मान **Actual Parameters (Arguments)** हुन् भने `SUB`/`FUNCTION` ले स्वीकार्ने चरहरू **Formal Parameters** हुन्।",
        ),
      ],
      en: [
        table(
          ["Feature", "SUB Procedure", "FUNCTION Procedure"],
          [
            [
              "Return value",
              "Does not return a value directly via name",
              "Returns one value by assigning to function name",
            ],
            [
              "Invocation",
              "Invoked with `CALL ProcName(args)`",
              "Called inside expressions, e.g. `PRINT Area(r)`",
            ],
            [
              "Block syntax",
              "`DECLARE SUB ...` / `SUB ... END SUB`",
              "`DECLARE FUNCTION ...` / `FUNCTION ... END FUNCTION`",
            ],
          ],
          "SUB vs FUNCTION Procedures in SEE QBASIC",
        ),
        callout(
          "keyPoint",
          "Variables in the `CALL` / expression are **Actual Parameters (Arguments)**; variables listed in the `SUB` or `FUNCTION` header are **Formal Parameters**.",
        ),
      ],
    },
  });

  await pub("comp-3-3-file-handling", "lesson", {
    kind: "lesson",
    questionType: null,
    answer: null,
    meta: { title: "SEE CS 3.3 Lesson: Sequential File Modes (OUTPUT, APPEND, INPUT)" },
    body: {
      ne: [
        table(
          ["मोड (Mode)", "उद्देश्य", "लेख्न / पढ्न प्रयोग हुने स्टेटमेन्ट"],
          [
            ["`OUTPUT`", "नयाँ फाइल बनाई रेकर्ड लेख्न (पुरानो भए मेटाउँछ)", "`WRITE #1, name$, marks`"],
            ["`APPEND`", "अवस्थित फाइलको अन्त्यमा नयाँ रेकर्ड थप्न", "`WRITE #1, ...` / `PRINT #1`"],
            ["`INPUT`", "फाइलबाट क्रमशः रेकर्ड पढ्न", "`WHILE NOT EOF(1)` ... `INPUT #1, ...`"],
          ],
          "QBASIC अनुक्रमिक फाइल ह्यान्डलिङ",
        ),
        callout(
          "commonMistake",
          "फाइल पढ्दा `EOF(1)` (End Of File) शर्त नराखी `INPUT #1` चलाए `Input past end of file` त्रुटि आउँछ। अन्त्यमा `CLOSE #1` अनिवार्य लेख्नुहोस्।",
        ),
      ],
      en: [
        table(
          ["OPEN Mode", "Behaviour", "I/O Statement"],
          [
            ["`OUTPUT`", "Creates new file (overwrites existing file)", "`WRITE #1, n$, cls, m`"],
            ["`APPEND`", "Adds records to end of existing file", "`WRITE #1, ...`"],
            ["`INPUT`", "Reads existing records sequentially", "`DO WHILE NOT EOF(1)` / `INPUT #1, ...`"],
          ],
          "Sequential Data File Handling in QBASIC",
        ),
        callout(
          "commonMistake",
          "Always guard reading loops with `WHILE NOT EOF(1)` and finish with `CLOSE #1` to flush buffers and avoid file-handle errors.",
        ),
      ],
    },
  });

  laq.push(
    await pub("comp-3-3-file-handling", "practice", {
      kind: "question",
      questionType: "written_laq",
      meta: {
        title: "SEE CS 3.3 LAQ: Reading & Filtering Sequential File in QBASIC",
        marks: 4,
        difficulty: 2,
      },
      body: {
        ne: [
          p(
            "`STUDENT.DAT` फाइलमा विद्यार्थीको नाम (`N$`), कक्षा (`C`), र अङ्क (`M`) भण्डारण गरिएको छ। कम्तीमा ६० अङ्क प्राप्त गर्ने विद्यार्थीहरूको नाम र अङ्क मात्र प्रदर्शन गर्ने QBASIC प्रोग्राम लेख्नुहोस्।",
          ),
        ],
        en: [
          p(
            "A sequential data file `STUDENT.DAT` stores Name (`N$`), Class (`C`), and Marks (`M`). Write a QBASIC program to display only those students scoring 60 marks or above.",
          ),
        ],
      },
      answer: {
        type: "written_laq",
        modelAnswer: {
          ne: [
            p(
              '`OPEN "STUDENT.DAT" FOR INPUT AS #1` गरी `WHILE NOT EOF(1)` लुपमा `INPUT #1, N$, C, M` पढी `IF M >= 60 THEN PRINT N$, M` लेख्ने र `CLOSE #1` ले बन्द गर्ने।',
            ),
          ],
          en: [
            p(
              '`OPEN "STUDENT.DAT" FOR INPUT AS #1`, loop `WHILE NOT EOF(1)`, `INPUT #1, N$, C, M`, `IF M >= 60 THEN PRINT N$, M`, `WEND`, `CLOSE #1`, `END`.',
            ),
          ],
        },
        scheme: [
          schemeStep(
            1,
            '`OPEN "STUDENT.DAT" FOR INPUT AS #1` प्रयोग',
            "Correct `OPEN ... FOR INPUT AS #1` syntax",
          ),
          schemeStep(
            1,
            "`WHILE NOT EOF(1)` ... `INPUT #1, N$, C, M` लुप",
            "Proper `EOF(1)` loop and `INPUT #1` variable list",
          ),
          schemeStep(1, "`IF M >= 60 THEN PRINT N$, M` सर्त जाँच", "Correct condition `M >= 60` and output"),
          schemeStep(1, "`WEND` र `CLOSE #1` समापन", "Loop closure and `CLOSE #1`"),
        ],
      },
    }),
  );

  return { mockItemIds: { mcq, saq, laq } };
}

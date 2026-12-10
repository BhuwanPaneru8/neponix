import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  type DigitalTopicSpec,
  diagram,
  formulaCard,
  list,
  opt,
  p,
  publishDigitalTopics,
  quickCheck,
  type SeedStats,
  type StaffPool,
  step,
  table,
  whyWrong,
} from "./helpers.js";

/**
 * SEE Grade 10 Computer Science (10 units) & Office Management / Accountancy (6 key chapters) = 16 topics.
 */
export const SEE_COMP_ACC_TOPICS: DigitalTopicSpec[] = [
  // ── SEE Computer Science (Units 1.1 – 3.3) ─────────────────────────────────
  {
    parentCode: "comp-1-1-networking",
    code: "comp-t1-osi-topology-media",
    titleNe: "नेटवर्क टोपोलोजी, प्रसारण माध्यम र प्रोटोकल",
    titleEn: "Network Topologies, Transmission Media & TCP/IP Protocols",
    prefix: "SEE Computer 1.1: Networking & Topologies",
    lessonNe: [
      p(
        "कम्प्युटर नेटवर्कमा उपकरण जोड्ने ढाँचा (**Bus, Star, Ring, Mesh**) र तार/ताररहित माध्यमहरू (**Twisted pair, Coaxial, Fibre optic, Wi-Fi, Satellite**) प्रमुख छन्। स्टार टोपोलोजी (Hub/Switch) सबैभन्दा लोकप्रिय छ, तर Hub बिग्रिए पूरै नेटवर्क रोकिन्छ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Application (HTTP/DNS)", detail: "ब्राउजर र प्रयोगकर्ता सेवा", tone: "primary" },
            { label: "Transport (TCP/UDP)", detail: "प्याकेट विभाजन र पोर्ट", tone: "warning" },
            { label: "Network (IP / Router)", detail: "IP ठेगाना र मार्ग निर्धारण", tone: "success" },
            { label: "Physical/Link (Switch)", detail: "UTP / Fibre तार र सिग्नल", tone: "neutral" },
          ],
        },
        "TCP/IP डेटा सञ्चार प्रवाह तहहरू",
        "पठाउने कम्प्युटरबाट डेटा क्रमशः प्याकेट र बिटमा बदलिई Switch/Router हुँदै गन्तव्यमा पुग्छ।",
      ),
      quickCheck(
        "दोहोरिने डोमेन नाम (जस्तै `example.com`) लाई IP ठेगानामा रूपान्तरण गर्ने प्रोटोकल कुन हो ?",
        [
          { id: "a", text: "FTP" },
          { id: "b", text: "SMTP" },
          { id: "c", text: "DNS" },
          { id: "d", text: "POP3" },
        ],
        "c",
        "**DNS (Domain Name System)** ले पढ्न सजिलो डोमेन नामलाई मेसिनले बुझ्ने IP ठेगानामा बदल्छ।",
      ),
    ],
    lessonEn: [
      p(
        "**Guided media** (UTP, Coaxial, fastest **Fibre Optic** using light TIR) vs **Unguided media** (Radio/Wi-Fi, Microwave line-of-sight, Satellite). **Switch** forwards packets intelligently by MAC address while **Router** connects different networks using IP addresses.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Application (HTTP/DNS)", detail: "User apps & name lookup", tone: "primary" },
            { label: "Transport (TCP/UDP)", detail: "Reliable segments & ports", tone: "warning" },
            { label: "Internet (IP / Router)", detail: "IP addressing & routing", tone: "success" },
            { label: "Link / Physical", detail: "Switch MAC frames & Fibre/UTP", tone: "neutral" },
          ],
        },
        "TCP/IP Encapsulation Stack Flow",
        "Switches route locally via MAC addresses; Routers connect separate IP networks.",
      ),
      quickCheck(
        "Which protocol translates human-readable domain names (like `neponix.org`) into numerical IP addresses?",
        [
          { id: "a", text: "FTP" },
          { id: "b", text: "SMTP" },
          { id: "c", text: "DNS" },
          { id: "d", text: "POP3" },
        ],
        "c",
        "**DNS (Domain Name System)** resolves domain names into IP addresses.",
      ),
    ],
    noteNe: [
      p(
        "**HTTP/HTTPS** (वेब), **FTP** (फाइल पठाउन), **SMTP/POP3** (इमेल), र **DNS** (डोमेन नामलाई IP मा बदल्ने)।",
      ),
    ],
    noteEn: [
      p(
        "Match protocols cleanly: **SMTP** sends email, **POP3/IMAP** receives email, **FTP** transfers files, **DNS** translates domain names to IP.",
      ),
    ],
    exampleNe: [
      p("लम्बाइ र गति दुवै बढी चाहिने मुख्य ब्याकबोन नेटवर्कमा कुन केबल उपयुक्त हुन्छ ?"),
      step(1, "**Fibre Optic Cable** — विद्युत चुम्बकीय हस्तक्षेप (EMI) नलाग्ने र प्रकाश वेगमा डेटा पठाउने हुँदा।"),
    ],
    exampleEn: [
      p("Why is Star topology preferred over Bus topology in schools?"),
      step(
        1,
        "One damaged client cable in Star topology affects only that PC without crashing the whole lab.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("दुई वा बढी अलग नेटवर्कहरू जोड्न र डेटा प्याकेटको उत्तम बाटो छान्न कुन उपकरण प्रयोग गरिन्छ ?")],
      en: [p("Which networking device connects separate networks and routes packets using IP addresses?")],
      options: [
        opt("a", "हब (Hub)", "Hub"),
        opt("b", "राउटर (Router)", "Router"),
        opt("c", "रिपिटर (Repeater)", "Repeater"),
        opt("d", "मोडेम मात्र", "Modem only"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "हबले एउटै LAN भित्र सबै पोर्टमा सिग्नल पठाउँछ।", en: "Hub only broadcasts within one LAN." },
          c: { ne: "रिपिटरले कमजोर सिग्नल मात्र बलियो बनाउँछ।", en: "Repeater only boosts attenuating signals." },
          d: {
            ne: "मोडेम सिग्नल रूपान्तरण (Analog↔Digital) गर्छ।",
            en: "Modem converts analog/digital modulation.",
          },
        }),
        explanation: {
          ne: [p("**राउटर** ले IP ठेगाना हेरेर फरक नेटवर्कहरू बिच डेटा मार्गनिर्देशन गर्छ।")],
          en: [p("A **Router** operates at the network layer to route IP traffic across distinct networks.")],
        },
      },
    },
  },
  {
    parentCode: "comp-1-2-ict-ethics",
    code: "comp-t2-cyber-ethics-law-nepal",
    titleNe: "साइबर नैतिकता, डिजिटल नागरिकता र नेपालको साइबर कानुन",
    titleEn: "Cyber Ethics, Plagiarism & Nepal Electronic Transactions Act 2063",
    prefix: "SEE Computer 1.2: Cyber Ethics & Law",
    lessonNe: [
      p(
        "**कम्प्युटर नैतिकता:** अरूको डेटा नचोर्ने, अनुमति बिना सफ्टवेयर कपी नगर्ने (Piracy निषेध), र बौद्धिक सम्पत्ति सम्मान गर्ने। नेपालमा **विद्युतीय कारोबार ऐन, २०६३** ले साइबर अपराध (ह्याकिङ, फिसिङ, चरित्रहत्या, डिजिटल हस्ताक्षर दुरुपयोग) मा दण्ड सजाय गर्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Good **digital citizenship** means avoiding plagiarism, respecting copyright, rejecting cyberbullying, and following Nepal's **Electronic Transactions Act 2063 BS**, which legally recognises digital signatures while penalising hacking and online fraud.",
      ),
    ],
    noteNe: [
      p("डिजिटल फुटप्रिन्ट (Digital footprint) भन्नाले इन्टरनेटमा हामीले छोड्ने स्थायी खोज, पोस्ट र कारोबारका निशान हुन्।"),
    ],
    noteEn: [
      p(
        "**Social engineering** tricks humans into revealing secrets (e.g., urgent bank SMS phishing) rather than breaking software code.",
      ),
    ],
    exampleNe: [
      p("डिजिटल हस्ताक्षर (Digital Signature) कसरी प्रमाणित हुन्छ ?"),
      step(
        1,
        "**Asymmetric cryptography (Public/Private key)** प्रयोग गरी पठाउने व्यक्तिको पहिचान र कागजातको अक्षुण्णता प्रमाणित गरिन्छ।",
      ),
    ],
    exampleEn: [
      p("Give two punishable acts under Nepal's Electronic Transactions Act 2063 BS."),
      step(
        1,
        "Unauthorised access/destruction of computer data, and online fraud/defamation/identity theft.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नेपालमा डिजिटल हस्ताक्षरलाई कानुनी मान्यता र साइबर अपराध नियन्त्रण गर्ने प्रमुख ऐन कुन हो ?")],
      en: [p("Which Nepali legislation governs cybercrime and grants legal validity to digital signatures?")],
      options: [
        opt("a", "विद्युतीय कारोबार ऐन, २०६३", "Electronic Transactions Act, 2063 BS"),
        opt("b", "शिक्षा ऐन, २०२८", "Education Act, 2028 BS"),
        opt("c", "कम्पनी ऐन, २०६३", "Companies Act, 2063 BS"),
        opt("d", "स्थानीय सरकार ऐन, २०७४", "Local Government Act, 2074 BS"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: { ne: "शिक्षा ऐन विद्यालय नियमनका लागि हो।", en: "Covers education." },
          c: { ne: "कम्पनी दर्ता/सञ्चालनका लागि हो।", en: "Governs companies." },
          d: { ne: "स्थानीय तह शासनका लागि हो।", en: "Governs municipalities." },
        }),
        explanation: {
          ne: [p("विद्युतीय कारोबार ऐन, २०६३ नेपालको मूल साइबर कानुन हो।")],
          en: [p("The **Electronic Transactions Act 2063 BS** is Nepal's core cyber law.")],
        },
      },
    },
  },
  {
    parentCode: "comp-1-3-security",
    code: "comp-t3-malware-firewall-cryptography",
    titleNe: "कम्प्युटर सुरक्षा: मालवेयर, फायरवाल, बायोमेट्रिक र एन्क्रिप्सन",
    titleEn: "Computer Security: Malware Types, Firewall & Encryption",
    prefix: "SEE Computer 1.3: Security & Cryptography",
    lessonNe: [
      list([
        "**मालवेयर:** **Virus** (फाइलमा टाँसिन्छ), **Worm** (आफैँ सञ्जालमा फैलिन्छ), **Trojan** (उपयोगी एपको भेषमा पस्छ), **Spyware/Keylogger** (गोप्य टाइप चोर्छ), **Ransomware** (फाइल लक गरी फिरौती माग्छ)।",
        "**सुरक्षा संयन्त्र:** **Antivirus**, **Firewall** (अनधिकृत ट्राफिक छेक्ने), **Biometrics** (औँठाछाप/आँखा स्क्यान), र **Encryption** (Plaintext $\\to$ Ciphertext)।",
      ]),
    ],
    lessonEn: [
      p(
        "Protect information security (**CIA Triad:** Confidentiality, Integrity, Availability) with layered controls: **Firewall** (filters incoming/outgoing network traffic), **UPS/Power Guard** (hardware protection), **Password + Biometrics**, and **Encryption**.",
      ),
    ],
    noteNe: [
      p(
        "**UPS (Uninterruptible Power Supply)** र **Volt Guard** हार्डवेयर सुरक्षा (Hardware security) का उपकरण हुन्; Antivirus र Firewall सफ्टवेयर सुरक्षा हुन्।",
      ),
    ],
    noteEn: [
      p(
        "**Decryption** converts unreadable **ciphertext** back to readable **plaintext** using a valid key.",
      ),
    ],
    exampleNe: [
      p("Worm र Trojan horse बिचको मुख्य भिन्नता लेख्नुहोस्।"),
      step(
        1,
        "**Worm** प्रयोगकर्ता बिना नै नेटवर्क हुँदै आफैँ फैलिन सक्छ; **Trojan** आफूलाई उपयोगी सफ्टवेयर वा खेल देखाएर प्रयोगकर्तालाई झुक्याई भित्र पस्छ (आफैँ दोहोरिँदैन)।",
      ),
    ],
    exampleEn: [
      p("Contrast Symmetric vs Asymmetric encryption briefly."),
      step(
        1,
        "Symmetric shares one key; Asymmetric uses a **Public key** to encrypt and a secret **Private key** to decrypt.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नेटवर्क बाहिरबाट आउने अनधिकृत पहुँच र संदिग्ध ट्राफिकलाई नियमअनुसार रोक्ने सुरक्षा प्रणाली कुन हो ?")],
      en: [
        p(
          "Which security barrier monitors and filters incoming/outgoing network traffic based on security rules?",
        ),
      ],
      options: [
        opt("a", "Defragmenter", "Disk Defragmenter"),
        opt("b", "Firewall", "Firewall"),
        opt("c", "UPS", "UPS"),
        opt("d", "Spooler", "Print Spooler"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "हार्डडिस्क फाइल मिलाउने उपयोगिता मात्र हो।", en: "Optimises disk storage." },
          c: { ne: "विद्युत ब्याकअप उपकरण हो।", en: "Provides battery power backup." },
          d: { ne: "प्रिन्ट कार्य लाम मिलाउने सफ्टवेयर हो।", en: "Manages print queues." },
        }),
        explanation: {
          ne: [p("**Firewall** ले आन्तरिक नेटवर्क र इन्टरनेट बिच ढाल बनेर अनधिकृत पहुँच रोक्छ।")],
          en: [p("A **Firewall** inspects packets and blocks unauthorised external/internal traffic.")],
        },
      },
    },
  },
  {
    parentCode: "comp-1-4-ecommerce",
    code: "comp-t4-ecommerce-models-mcommerce",
    titleNe: "ई–कमर्सका मोडेल (B2B, B2C, C2C), M-Commerce र डिजिटल भुक्तानी",
    titleEn: "E-Commerce Models (B2B/B2C/C2C), M-Commerce & Digital Payments",
    prefix: "SEE Computer 1.4: E-Commerce & Digital Pay",
    lessonNe: [
      list([
        "**B2B (Business-to-Business):** थोक विक्रेता $\\leftrightarrow$ खुद्रा व्यापार अनलाइन अर्डर।",
        "**B2C (Business-to-Consumer):** अनलाइन स्टोर (Daraz, Sastodeal) बाट सिधै ग्राहकलाई बिक्री।",
        "**C2C (Consumer-to-Consumer):** एक ग्राहकले अर्को ग्राहकलाई बेच्ने (Hamrobazar)।",
        "**M-Commerce & नेपाल डिजिटल वालेट:** **eSewa, Khalti, IME Pay, ConnectIPS, Fonepay QR** — २४ सै घण्टा तुरुन्त भुक्तानी।",
      ]),
    ],
    lessonEn: [
      p(
        "Match Nepal's digital commerce ecosystem: **B2C** (online store to consumer), **C2C** (classified peer listings like Hamrobazar), **B2B** (supplier wholesale portals), plus **M-Commerce** mobile apps using **QR Pay, ConnectIPS, and e-wallets**.",
      ),
    ],
    noteNe: [
      p(
        "**COD (Cash on Delivery):** सामान हातमा परेपछि मात्र नगद तिर्ने तरिका, जुन नेपालको ई–कमर्समा ग्राहक विश्वासका लागि लोकप्रिय छ।",
      ),
    ],
    noteEn: [
      p(
        "Benefits of E-Commerce: $24\\times 7$ availability, wider market reach, lower storefront overhead, instant digital receipts.",
      ),
    ],
    exampleNe: [
      p("एक विद्यार्थीले आफूले पढेको पुरानो साइकल अनलाइन मार्फत अर्को व्यक्तिलाई बेच्नु कुन ई–कमर्स मोडेल हो ?"),
      step(1, "दुवै पक्ष उपभोक्ता भएकाले यो **C2C (Consumer-to-Consumer)** मोडेल हो।"),
    ],
    exampleEn: [
      p("Give two advantages of M-Commerce over traditional brick-and-mortar shopping."),
      step(1, "Instant mobile bill/utility payments from anywhere + fast price comparison across vendors."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("एक सामान्य व्यक्तिले अर्को व्यक्तिलाई अनलाइन प्लेटफर्ममार्फत सिधै सामान बेच्ने ई–कमर्स मोडेल कुन हो ?")],
      en: [
        p(
          "When an individual sells a used laptop directly to another individual online, which E-Commerce model applies?",
        ),
      ],
      options: [
        opt("a", "B2B", "B2B"),
        opt("b", "B2C", "B2C"),
        opt("c", "C2C", "C2C"),
        opt("d", "G2B", "G2B"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "B2B दुई व्यवसाय बिच मात्र हुन्छ।", en: "B2B is business-to-business." },
          b: { ne: "B2C मा विक्रेता कम्पनी हुन्छ।", en: "B2C requires a business seller." },
          d: { ne: "G2B सरकार र व्यवसाय बिच हुन्छ।", en: "G2B is government-to-business." },
        }),
        explanation: {
          ne: [p("**C2C (Consumer-to-Consumer)** मा दुवै पक्ष सामान्य उपभोक्ता हुन्छन्।")],
          en: [p("**C2C** connects consumers trading directly with other consumers.")],
        },
      },
    },
  },
  {
    parentCode: "comp-1-5-contemporary-tech",
    code: "comp-t5-cloud-ai-iot-egov",
    titleNe: "क्लाउड कम्प्युटिङ, AI, IoT र नेपालमा ई–गभर्नेन्स",
    titleEn: "Cloud Computing (IaaS/PaaS/SaaS), AI, IoT & E-Governance",
    prefix: "SEE Computer 1.5: Cloud, AI, IoT & E-Gov",
    lessonNe: [
      list([
        "**क्लाउड सेवा:** **SaaS** (Google Docs/Gmail — तयार एप), **PaaS** (एप बनाउने प्लेटफर्म), **IaaS** (भर्चुअल सर्भर/स्टोरेज भाडामा)।",
        "**AI (कृत्रिम बुद्धिमत्ता) र रोबोटिक्स:** मेसिन लर्निङ, आवाज/तस्बिर पहिचान, मेडिकल निदान।",
        "**IoT (Internet of Things):** इन्टरनेट जडित स्मार्ट सेन्सर/घरायसी उपकरण; **ई–गभर्नेन्स (G2C, G2G, G2B, G2E):** नागरिक एप, अनलाइन कर/लोकसेवा फारम।",
      ]),
    ],
    lessonEn: [
      table(
        ["Technology / Term", "Meaning & Core Purpose", "Real Example"],
        [
          [
            "Cloud (**SaaS / PaaS / IaaS**)",
            "On-demand computing/storage over internet",
            "Gmail (SaaS), Cloud Hosting (IaaS)",
          ],
          [
            "Artificial Intelligence (**AI**)",
            "Software mimicking reasoning & pattern recognition",
            "Voice assistants, medical image analysis",
          ],
          [
            "Internet of Things (**IoT**)",
            "Sensor-equipped physical devices exchanging live data",
            "Smart irrigation soil sensors, smartwatches",
          ],
          [
            "**E-Governance**",
            "Digital delivery of government services",
            "Nagarik App (**G2C**), IRD PAN tax filing",
          ],
        ],
        "Contemporary Technologies for SEE",
      ),
    ],
    noteNe: [
      p(
        "**VR (Virtual Reality)** ले प्रयोगकर्तालाई पूर्ण कृत्रिम ३D संसारमा लैजान्छ (VR Headset); **AR** ले वास्तविक संसारमाथि डिजिटल चित्र थप्छ।",
      ),
    ],
    noteEn: [
      p(
        "Four pillars of E-Governance: **G2C** (Citizens), **G2B** (Businesses), **G2G** (Inter-agency), and **G2E** (Employees).",
      ),
    ],
    exampleNe: [
      p("SaaS र IaaS बिचको फरक एक उदाहरणसहित स्पष्ट पार्नुहोस्।"),
      step(
        1,
        "**SaaS** मा प्रयोगकर्ताले इन्टरनेटबाट तयार सफ्टवेयर चलाउँछ (Google Workspace); **IaaS** मा विकासकर्ताले कच्चा सर्भर/CPU/स्टोरेज भाडामा लिन्छ।",
      ),
    ],
    exampleEn: [
      p("Classify Nepal's online Passport & PAN registration portal under E-Governance models."),
      step(
        1,
        "**G2C (Government-to-Citizen)** because government delivers public services digitally to individuals.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "इन्टरनेट मार्फत प्रयोगकर्तालाई तयार सफ्टवेयर एप्लिकेसन (जस्तै Gmail वा Google Docs) सेवाका रूपमा उपलब्ध गराउने क्लाउड मोडेल कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which cloud service model delivers ready-to-use software applications (like Gmail or Google Docs) directly over a browser?",
        ),
      ],
      options: [
        opt("a", "IaaS", "IaaS"),
        opt("b", "PaaS", "PaaS"),
        opt("c", "SaaS", "SaaS"),
        opt("d", "LAN", "LAN"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "IaaS ले भर्चुअल हार्डवेयर/सर्भर पूर्वाधार दिन्छ।",
            en: "IaaS rents raw VMs and storage infrastructure.",
          },
          b: { ne: "PaaS ले एप विकास प्लेटफर्म दिन्छ।", en: "PaaS provides runtime platforms for developers." },
          d: { ne: "LAN स्थानीय नेटवर्क हो, क्लाउड मोडेल होइन।", en: "LAN is a local network." },
        }),
        explanation: {
          ne: [p("**SaaS (Software as a Service)** ले ब्राउजरबाटै सिधै तयार एप चलाउन दिन्छ।")],
          en: [p("**SaaS (Software as a Service)** provides complete hosted software over the internet.")],
        },
      },
    },
  },
  {
    parentCode: "comp-1-6-number-system",
    code: "comp-t6-binary-arithmetic-twos-comp",
    titleNe: "बाइनरी जोड, घटाउ, गुणन, भाग र आधार रूपान्तरण (SEE)",
    titleEn: "Binary Arithmetic (Add, Subtract, Multiply, Divide) for SEE",
    prefix: "SEE Computer 1.6: Binary Arithmetic",
    lessonNe: [
      p("SEE कम्प्युटर खण्डमा अनिवार्य सोधिने २–अङ्कका बाइनरी हिसाब नियमहरू:"),
      list([
        "**बाइनरी जोड:** `0+0=0`, `0+1=1`, `1+0=1`, `1+1 = 10` (० लेखी १ Carry), `1+1+1 = 11` (१ लेखी १ Carry)।",
        "**बाइनरी घटाउ:** `0 - 1` मा बायाँको `1` बाट सापटी (Borrow `2 = 10₂`) ल्याई `10 - 1 = 1` हुन्छ।",
        "**बाइनरी ↔ अक्टल/हेक्सा:** अक्टलमा **३ बिट** समूह र हेक्साडेसिमलमा **४ बिट** समूह बनाउनुहोस्।",
      ]),
    ],
    lessonEn: [
      p(
        "Verify every SEE binary calculation quickly by converting operands to decimal as a sanity double-check! Remember core binary addition: `1 + 1 = 0` carry `1`, and `1 + 1 + 1 = 1` carry `1`.",
      ),
    ],
    noteNe: [p("बाइनरी जोड/घटाउ गरिसकेपछि दुवैलाई दशमलवमा बदलेर उत्तर जाँच्नुभयो भने कहिल्यै गल्ती हुँदैन!")],
    noteEn: [p("Example sanity check: `(1011)_2 = 11`, `(101)_2 = 5`; `11 + 5 = 16 = (10000)_2`.")],
    exampleNe: [
      p("जोड्नुहोस्: $(1011)_2 + (1101)_2$।"),
      step(
        1,
        "दायाँबाट स्तम्भ जोड: `1+1=10` (`0`, carry `1`) $\\to$ `1+0+1=10` (`0`, carry `1`) $\\to$ `0+1+1=10` (`0`, carry `1`) $\\to$ `1+1+1=11`।",
      ),
      step(2, "नतिजा: **$(11000)_2$** (जाँच: $11 + 13 = 24 = 16 + 8$)।"),
    ],
    exampleEn: [
      p("Multiply $(101)_2 \\times (11)_2$."),
      step(
        1,
        "`101 * 1` = `101`, shifted `101 * 10` = `1010`; sum = **`(1111)_2`** (check: $5 \\times 3 = 15$).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [p("यदि $(1101)_2$ र $(101)_2$ बाइनरी संख्यालाई जोडिन्छ भने दशमलव (Decimal) मा जम्मा कति हुन्छ ?")],
      en: [p("What is the decimal value of the binary sum $(1101)_2 + (101)_2$?")],
      answer: {
        type: "numeric",
        value: 18,
        tolerance: 0,
        explanation: {
          ne: [p("$(1101)_2 = 13$ र $(101)_2 = 5$, योगफल $13 + 5 = 18 = (10010)_2$।")],
          en: [p("$13 + 5 = 18$ (binary `10010`).")],
        },
      },
    },
  },
  {
    parentCode: "comp-2-1-dbms",
    code: "comp-t7-ms-access-rdbms-keys",
    titleNe: "MS Access / RDBMS: Table, Query, Form, Report र Keys",
    titleEn: "Database Management (MS Access): Objects, Data Types & Keys",
    prefix: "SEE Computer 2.1: DBMS & MS Access",
    lessonNe: [
      p(
        "व्यवस्थित डेटा संग्रह **Database** र व्यवस्थापन सफ्टवेयर **DBMS / RDBMS** (MS Access, PostgreSQL, MySQL) हो:",
      ),
      list([
        "**४ मुख्य Objects:** **Table** (पङ्क्ति/रेकर्ड र स्तम्भ/फिल्डमा डेटा भण्डारण), **Query** (सर्तअनुसार डेटा खोज/सम्पादन), **Form** (डेटा प्रविष्टि इन्टरफेस), **Report** (प्रिन्ट/सार संक्षेप प्रतिवेदन)।",
        "**Primary Key:** दोहोरिन नपाउने र खाली (NULL) नहुने अद्वितीय पहिचान स्तम्भ (Roll_No / Emp_ID); **Foreign Key:** अर्को तालिकासँग सम्बन्ध जोड्ने स्तम्भ।",
        "**Validation Rule:** गलत मान रोक्ने सर्त (जस्तै अङ्क `>=0 AND <=100`)।",
      ]),
    ],
    lessonEn: [
      table(
        ["Access / RDBMS Object", "Primary Purpose", "Key Tip for SEE"],
        [
          [
            "**Table**",
            "Stores raw records (Tuples/Rows) & fields (Attributes/Columns)",
            "Set **Primary Key** to forbid duplicates & NULL",
          ],
          [
            "**Query**",
            "Filters, sorts, calculates & updates records",
            "Select Query reads; Action Query deletes/updates",
          ],
          [
            "**Form**",
            "User-friendly screen for data entry",
            "Links cleanly to table fields & validation rules",
          ],
          ["**Report**", "Formatted printable summary", "Read-only output layout"],
        ],
        "SEE Database Objects Summary",
      ),
    ],
    noteNe: [
      p(
        "MS Access मा **AutoNumber** ले हरेक नयाँ रेकर्डमा स्वतः १, २, ३... क्रमिक अद्वितीय संख्या थप्छ; **Yes/No** ले बूलियन मान राख्छ।",
      ),
    ],
    noteEn: [
      p(
        "**Referential Integrity** prevents orphan child rows in related tables when parent Primary Keys are updated or deleted.",
      ),
    ],
    exampleNe: [
      p("विद्यार्थी तालिकामा `Name`, `RollNo`, `Class`, `Photo` मध्ये Primary Key कुन उपयुक्त हुन्छ र किन ?"),
      step(
        1,
        "**`RollNo` (वा `StudentID`)** — किनकि एउटै कक्षामा एकै नाम (`Name`) का दुई विद्यार्थी हुन सक्छन्, तर विद्यार्थी परिचय अद्वितीय हुन्छ।",
      ),
    ],
    exampleEn: [
      p("Differentiate between **Data Redundancy** and **Data Integrity**."),
      step(
        1,
        "**Redundancy** = unnecessary duplication of the same data; **Integrity** = accuracy and consistency of stored records (enforced by RDBMS keys & constraints).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "डेटाबेस तालिकाको प्रत्येक पङ्क्ति (Record) लाई अद्वितीय रूपमा चिनाउने र खाली (NULL) छोड्न नपाइने फिल्डलाई के भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "Which database constraint uniquely identifies each record in a table and disallows NULL or duplicate values?",
        ),
      ],
      options: [
        opt("a", "Input Mask", "Input Mask"),
        opt("b", "Primary Key", "Primary Key"),
        opt("c", "Caption", "Caption"),
        opt("d", "Memo / Long Text", "Long Text"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "इनपुट मास्क टाइप ढाँचा (जस्तै फोन नम्बर) देखाउन हो।",
            en: "Input Mask controls entry formatting.",
          },
          c: { ne: "क्याप्सन स्तम्भको प्रदर्शन शीर्षक मात्र हो।", en: "Caption sets display header label." },
          d: { ne: "लङ टेक्स्ट लामो विवरण लेख्ने डेटा प्रकार हो।", en: "Long Text is a field data type." },
        }),
        explanation: {
          ne: [p("**Primary Key** ले प्रत्येक रेकर्ड अद्वितीय र अन–नल (Unique & NOT NULL) सुनिश्चित गर्छ।")],
          en: [p("A **Primary Key** enforces uniqueness and non-null identity on every row.")],
        },
      },
    },
  },
  {
    parentCode: "comp-3-1-qbasic",
    code: "comp-t8-qbasic-string-math-functions",
    titleNe: "QBASIC का String र Math फलन र लुप ट्रेसिङ",
    titleEn: "QBASIC Built-in String & Math Functions + Output Tracing",
    prefix: "SEE Computer 3.1: QBASIC Functions",
    lessonNe: [
      p("SEE परीक्षामा आउटपुट ट्रेस गर्न सोधिने प्रमुख QBASIC लाइब्रेरी फलनहरू:"),
      table(
        ["फलन", "काम", "उदाहरण → नतिजा"],
        [
          ["`LEN(A$)`", "स्ट्रिङको कुल अक्षर संख्या", '`LEN("NEPAL")` $\\to$ `5`'],
          [
            "`LEFT$(A$,n)` / `RIGHT$`",
            "बायाँ/दायाँबाट `n` अक्षर निकाल्ने",
            '`LEFT$("NEPONIX", 3)` $\\to$ `"NEP"`',
          ],
          ["`MID$(A$, s, n)`", "स्थान `s` बाट `n` अक्षर निकाल्ने", '`MID$("COMPUTER", 4, 3)` $\\to$ `"PUT"`'],
          ['`ASC("A")` / `CHR$(65)`', "ASCII मान र अक्षर रूपान्तरण", '`ASC("A") = 65`, `CHR$(66) = "B"`'],
          [
            "`INT(-3.2)` vs `FIX(-3.2)`",
            "`INT` तल्लो पूर्णांक; `FIX` दशमलव काट्छ",
            "`INT(-3.2) = -4`, `FIX(-3.2) = -3`",
          ],
        ],
        "QBASIC प्रमुख लाइब्रेरी फलन",
      ),
    ],
    lessonEn: [
      p(
        'Trace SEE QBASIC outputs cleanly by remembering **1-based string indexing** (`MID$("NEPAL", 2, 3) = "EPA"`) and how **`MOD`** computes integer remainder (`17 MOD 5 = 2`, while backslash `\\` computes integer division `17 \\ 5 = 3`).',
      ),
    ],
    noteNe: [
      p(
        '`MID$(A$, start, len)` मा गन्ती **१ बाट सुरु** हुन्छ (0 बाट होइन)! र `+` ले स्ट्रिङ जोड्छ (`"10" + "20" = "1020"`)।',
      ),
    ],
    noteEn: [
      p(
        "Negative numbers trap: `INT(-5.4)` rounds down to **`-6`**, while `FIX(-5.4)` truncates toward zero to **`-5`**.",
      ),
    ],
    exampleNe: [
      p('आउटपुट निकाल्नुहोस्: `A$ = "SCIENCE": PRINT RIGHT$(A$, 4); LEN(A$)`'),
      step(1, '`RIGHT$("SCIENCE", 4)` $\\to$ `"ENCE"`; `LEN("SCIENCE")` $\\to$ `7`।'),
      step(2, "अन्तिम आउटपुट: **`ENCE 7`**।"),
    ],
    exampleEn: [
      p("Evaluate `PRINT SQR(25) + 14 MOD 4` in QBASIC."),
      step(1, "`SQR(25) = 5` and `14 MOD 4 = 2` $\\implies 5 + 2 = 7$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p('QBASIC अभिव्यक्ति `LEN("NEPAL") + 17 MOD 5` को नतिजा कति हुन्छ ?')],
      en: [p('Evaluate the QBASIC expression: `LEN("NEPAL") + 17 MOD 5`')],
      answer: {
        type: "numeric",
        value: 7,
        tolerance: 0,
        explanation: {
          ne: [p('`LEN("NEPAL") = 5` र `17 MOD 5 = 2`, योग `5 + 2 = 7`।')],
          en: [p("`5 + 2 = 7`.")],
        },
      },
    },
  },
  {
    parentCode: "comp-3-2-modular",
    code: "comp-t9-qbasic-sub-function-passing",
    titleNe: "QBASIC मोड्युलर प्रोग्रामिङ: SUB र FUNCTION प्रक्रिया",
    titleEn: "Modular QBASIC: SUB vs FUNCTION & ByVal/ByRef Arguments",
    prefix: "SEE Computer 3.2: Modular QBASIC",
    lessonNe: [
      table(
        ["विशेषता", "SUB ... END SUB", "FUNCTION ... END FUNCTION"],
        [
          ["मान फर्काउने", "सिधै मान फर्काउँदैन (`CALL` बाट चल्छ)", "आफ्नै नाममा **१ मान फर्काउँछ** (`Area = l * b`)"],
          ["अन्त्यमा `$` वा `%`", "नाममा प्रकार चिह्न राखिँदैन", "स्ट्रिङ फर्काउँदा `$` (जस्तै `Rev$(S$)`) आवश्यक"],
        ],
        "SUB र FUNCTION बिचको भिन्नता",
      ),
      p(
        "पूर्वनिर्धारित रूपमा मान सन्दर्भ (**By Reference**) मा जाने हुँदा वास्तविक र औपचारिक पॅरामिटरको संख्या र क्रम बराबर हुनुपर्छ।",
      ),
    ],
    lessonEn: [
      p(
        "**Modular programming** breaks large code into independent **`SUB`** (no direct return value; invoked via `CALL name(...)`) and **`FUNCTION`** procedures (returns one value assigned to the function's own name).",
      ),
    ],
    noteNe: [
      p(
        "परीक्षाको कोडमा **`DECLARE SUB ...`** / **`DECLARE FUNCTION ...`** शीर्षमा लेख्न र मुख्य मोड्युल अन्त्यमा **`END`** राख्न कहिल्यै नबिर्सनुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "To pass an argument by **Value** instead of Reference in QBASIC so the original variable never changes, wrap it in extra parentheses: `CALL Calc((X))`.",
      ),
    ],
    exampleNe: [
      p("वृत्तको क्षेत्रफल फर्काउने `FUNCTION` मोड्युल लेख्नुहोस् (`pi = 3.14`)।"),
      step(1, "`DECLARE FUNCTION AREA(R)` + `FUNCTION AREA(R): AREA = 3.14 * R ^ 2: END FUNCTION`।"),
    ],
    exampleEn: [
      p("Why do Formal Parameters match Actual Arguments in order and type?"),
      step(
        1,
        "QBASIC maps arguments positionally from caller into procedure parameters—mismatched counts or string-vs-number types raise errors.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("QBASIC को कुन मोड्युलर प्रक्रियाले गणना गरिएको परिणाम आफ्नो नाममा राखेर मुख्य मोड्युलमा मान फर्काउँछ ?")],
      en: [
        p(
          "Which QBASIC modular procedure assigns a calculated result to its own name and returns a single value to the caller?",
        ),
      ],
      options: [
        opt("a", "SUB procedure", "SUB procedure"),
        opt("b", "FUNCTION procedure", "FUNCTION procedure"),
        opt("c", "GOTO label", "GOTO label"),
        opt("d", "DIM statement", "DIM statement"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "SUB प्रक्रियाले नाममा सिधै मान फर्काउँदैन।",
            en: "SUB executes actions without returning a value via its name.",
          },
          c: { ne: "GOTO अप्रशिक्षित जम्प हो, मोड्युल होइन।", en: "GOTO jumps linearly inside a routine." },
          d: { ne: "DIM एरे घोषणा गर्न हो।", en: "DIM declares arrays/variables." },
        }),
        explanation: {
          ne: [p("**FUNCTION** प्रक्रियाले गणना भएको मान आफ्नै नाममा राखी फर्काउँछ।")],
          en: [p("A **FUNCTION** procedure returns a value assigned to the function identifier.")],
        },
      },
    },
  },
  {
    parentCode: "comp-3-3-file-handling",
    code: "comp-t10-qbasic-sequential-file-handling",
    titleNe: "QBASIC फाइल ह्यान्डलिङ (OPEN, WRITE #, INPUT #, EOF)",
    titleEn: "QBASIC Sequential Data File Handling (OUTPUT / INPUT / APPEND)",
    prefix: "SEE Computer 3.3: QBASIC File Handling",
    lessonNe: [
      p("डाटा स्थायी रूपमा सेभ गर्न ३ मोड प्रयोग गरिन्छ:"),
      list([
        '**`OPEN "stud.dat" FOR OUTPUT AS #1`:** नयाँ फाइल बनाई `WRITE #1, n$, cls` बाट लेख्न (पुरानो भए मेटाउँछ)।',
        '**`OPEN "stud.dat" FOR APPEND AS #1`:** पुरानो रेकर्ड जोगाउँदै अन्त्यमा थप्न।',
        '**`OPEN "stud.dat" FOR INPUT AS #1`:** `WHILE NOT EOF(1)` लुप भित्र `INPUT #1, n$, cls` बाट पढ्न र अन्त्यमा **`CLOSE #1`** गर्न।',
      ]),
    ],
    lessonEn: [
      p(
        "Master QBASIC sequential file commands for SEE Group C programming: **`OUTPUT`** creates/overwrites, **`APPEND`** preserves and adds rows, **`INPUT`** reads with **`WHILE NOT EOF(1)`** + `INPUT #1, ...`, and **`CLOSE #1`** releases the handle.",
      ),
    ],
    noteNe: [
      p(
        'रेकर्ड हटाउने वा सच्याउने प्रोग्राममा मूल फाइल पढी नहटाउने रेकर्ड मात्र अस्थायी `"temp.dat"` मा लेखी `KILL` र `NAME ... AS ...` बाट साटिन्छ!',
      ),
    ],
    noteEn: [
      p(
        "`WRITE #1` automatically wraps strings in quotes and separates fields with commas cleanly for `INPUT #1`.",
      ),
    ],
    exampleNe: [
      p('`"emp.txt"` बाट नाम र तलब पढ्ने QBASIC लुप ढाँचा लेख्नुहोस्।'),
      step(
        1,
        '`OPEN "emp.txt" FOR INPUT AS #1: WHILE NOT EOF(1): INPUT #1, n$, sal: PRINT n$; sal: WEND: CLOSE #1`।',
      ),
    ],
    exampleEn: [
      p("What does `EOF(1)` test inside a QBASIC read loop?"),
      step(
        1,
        "**End Of File** on file buffer `#1`—returns true once the last record has been read, stopping the loop cleanly.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          'पहिले नै रहेको `"mark.dat"` फाइलको पुरानो रेकर्ड नमेटाई अन्त्यमा नयाँ विद्यार्थी रेकर्ड थप्न कुन फाइल मोड प्रयोग हुन्छ ?',
        ),
      ],
      en: [
        p(
          'Which QBASIC file mode adds new student records to the end of existing `"mark.dat"` without overwriting previous entries?',
        ),
      ],
      options: [
        opt("a", "INPUT", "FOR INPUT"),
        opt("b", "OUTPUT", "FOR OUTPUT"),
        opt("c", "APPEND", "FOR APPEND"),
        opt("d", "CLOSE", "CLOSE"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "INPUT पढ्न मात्र हो।", en: "INPUT only reads existing records." },
          b: { ne: "OUTPUT ले पुरानो फाइल पूर्ण मेट्छ।", en: "OUTPUT overwrites existing contents." },
          d: { ne: "CLOSE फाइल बन्द गर्न हो।", en: "CLOSE ends file access." },
        }),
        explanation: {
          ne: [p("**FOR APPEND** मोडले अवस्थित फाइल सुरक्षित राखी अन्त्यमा थप्छ।")],
          en: [p("**FOR APPEND** preserves existing records and writes new ones at the end.")],
        },
      },
    },
  },

  // ── SEE Office Management & Accountancy (6 Core Practical Topics) ──────────
  {
    parentCode: "acc-05-business-accounting",
    code: "acc-t1-double-entry-journal-trial-balance",
    titleNe: "दोहोरो लेखा प्रणाली, जर्नल र सन्तुलन परीक्षण (Trial Balance)",
    titleEn: "Double-Entry Golden Rules, Journal Entries & Trial Balance",
    prefix: "SEE Accountancy 1: Journal & Trial Balance",
    lessonNe: [
      p("हरेक कारोबारका डेबिट (Dr.) र क्रेडिट (Cr.) पक्ष बराबर हुने **दोहोरो लेखा प्रणाली** का ३ सुनौला नियम:"),
      table(
        ["खाताको प्रकार", "डेबिट (Dr.) नियम", "क्रेडिट (Cr.) नियम"],
        [
          ["**व्यक्तिगत (Personal)**", "पाउने व्यक्ति (Receiver)", "दिने व्यक्ति (Giver)"],
          ["**वास्तविक (Real — सम्पत्ति)**", "भित्री आउने (What comes in)", "बाहिर जाने (What goes out)"],
          ["**नाममात्र (Nominal — खर्च/आम्दानी)**", "सबै खर्च र नोक्सान", "सबै आम्दानी र नाफा"],
        ],
        "लेखाका तीन सुनौला नियम",
      ),
    ],
    lessonEn: [
      p(
        "Apply the Golden Rules cleanly to Journal $\\to$ Ledger $\\to$ **Trial Balance**: Assets & Expenses normally carry **Debit** balances, while Liabilities, Capital & Incomes carry **Credit** balances.",
      ),
    ],
    noteNe: [
      p(
        "**सन्तुलन परीक्षण (Trial Balance)** को डेबिट र क्रेडिट योग बराबर हुँदैमा पूर्ण शुद्ध छ भन्न सकिँदैन — सैद्धान्तिक त्रुटि वा छुटेको कारोबार त्यहाँ देखिँदैन!",
      ),
    ],
    noteEn: [
      p(
        "Remember: Cash & Bank are **Real** (come in Dr., go out Cr.), Capital is **Personal** (Owner's liability Cr.), Rent Paid is **Nominal** (Expense Dr.).",
      ),
    ],
    exampleNe: [
      p("'रु. ५०,००० नगद लगानी गरी व्यवसाय सुरु गरियो' को जर्नल बनाउनुहोस्।"),
      step(1, "`Cash A/c ... Dr. 50,000` (सम्पत्ति भित्र आयो)"),
      step(2, "`To Capital A/c ... 50,000` (मालिक दिने पक्ष)।"),
    ],
    exampleEn: [
      p("Journalise: Paid office rent Rs. $12,000$ by cheque."),
      step(
        1,
        "`Rent A/c ... Dr. 12,000` (Nominal expense) / `To Bank A/c ... 12,000` (Bank asset decreases).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "दोहोरो लेखा प्रणालीको नाममात्र खाता (Nominal Account) नियमअनुसार 'कार्यालय भाडा (Office Rent)' तिर्दा भाडा खाता के गरिन्छ ?",
        ),
      ],
      en: [
        p("Under Double-Entry Nominal Account rules, when paying office rent in cash, Office Rent A/c is:"),
      ],
      options: [
        opt("a", "डेबिट (Debited — खर्च)", "Debited (as an expense)"),
        opt("b", "क्रेडिट (Credited — आम्दानी)", "Credited"),
        opt("c", "कुनै प्रविष्टि हुँदैन", "Not recorded"),
        opt("d", "पूंजीमा जोडिन्छ", "Added to Capital"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "भाडा तिर्नु खर्च हो, त्यसैले क्रेडिट होइन डेबिट हुन्छ।",
            en: "Paying rent is an expense, not income.",
          },
          c: { ne: "सबै आर्थिक कारोबार लेखिन्छ।", en: "All monetary transactions are recorded." },
          d: { ne: "खर्च पुँजीबाट घट्छ, जोडिँदैन।", en: "Expenses reduce owner equity." },
        }),
        explanation: {
          ne: [p("नाममात्र नियम 'Debit all expenses and losses' अनुसार भाडा खर्च डेबिट र नगद/बैंक क्रेडिट हुन्छ।")],
          en: [p("Nominal account rule debits all expenses (`Rent A/c Dr.`).")],
        },
      },
    },
  },
  {
    parentCode: "acc-06-bank-reconciliation",
    code: "acc-t2-bank-reconciliation-brs",
    titleNe: "बैंक समायोजन विवरण (Bank Reconciliation Statement)",
    titleEn: "Bank Reconciliation Statement (BRS): Cash Book vs Pass Book",
    prefix: "SEE Accountancy 2: Bank Reconciliation",
    lessonNe: [
      p(
        "व्यापारीको **Cash Book (बैंक स्तम्भ)** र बैंकको **Pass Book (Bank Statement)** बिचको मितिका कारण देखिने फरक मिलाउन BRS बनाइन्छ:",
      ),
      list([
        "**चेक काटियो तर बैंकमा पेस भएन (Issued but not presented):** Cash book घटिसक्यो तर Pass book घटेको छैन $\\implies$ Cash book सुरु बिन्दु भए **Add (+)**, Pass book भए **Less (-)**।",
        "**चेक जम्मा गरियो तर साटिएन / सङ्कलन भएन (Deposited but not collected):** Cash book बढिसक्यो $\\implies$ Cash book बाट **Less (-)**।",
        "**बैंक चार्ज र बैंकले दिएको ब्याज:** Pass book मा पहिले देखिन्छ $\\implies$ Cash book बाट ब्याज **Add (+)** र शुल्क **Less (-)**।",
      ]),
    ],
    lessonEn: [
      p(
        "When starting with **Debit Balance as per Cash Book**, trace what the Bank Pass Book actually did: add items that increased Pass Book or haven't left Pass Book yet (unpresented cheques, direct bank interest/deposits), and subtract items that haven't entered Pass Book yet or were deducted by bank (uncollected cheques, bank charges).",
      ),
    ],
    noteNe: [
      p(
        "ओभरड्राफ्ट (**Bank Overdraft — Cr. Balance**) बाट सुरु गर्दा ठीक उल्टो नियम लाग्छ — सधैँ 'अर्को किताबमा के भयो?' सोचेर तुलना गर्दा १००% मिल्छ!",
      ),
    ],
    noteEn: [
      p(
        "BRS is a **reconciliation statement**, never a ledger account—and any bank errors or direct charges are subsequently updated inside the Cash Book.",
      ),
    ],
    exampleNe: [
      p("Cash Book मौज्दात रु. ४०,००० हुँदा रु. ५,००० को चेक काटियो तर बैंकमा पेस भएन। Pass Book मौज्दात कति हुन्छ ?"),
      step(1, "बैंकबाट पैसा ननिस्केको हुँदा Pass Book रु. ५,००० बढी ($40,000 + 5,000 = \\text{रु. } 45,000$) हुन्छ।"),
    ],
    exampleEn: [
      p(
        "Cash Book bank balance is Rs. $30,000$. A cheque of Rs. $4,000$ deposited into bank has not been cleared yet, and bank charged Rs. $500$ fee. Find Pass Book balance.",
      ),
      step(1, "$30,000 - 4,000 - 500 = \\text{Rs. } 25,500$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "यदि Cash Book अनुसार बैंक मौज्दात रु. $50,000$ छ, रु. $8,000$ को चेक काटियो तर बैंकमा पेस भएन, र रु. $1,000$ बैंक ब्याज जम्मा भयो भने Pass Book मौज्दात (रु. मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Debit balance as per Cash Book is Rs. $50,000$. Cheques issued but not presented = Rs. $8,000$; Bank interest credited = Rs. $1,000$. Find Pass Book balance (in Rs.).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 59000,
        tolerance: 1,
        unit: "Rs.",
        explanation: {
          ne: [p("$50,000 + 8,000 + 1,000 = \\text{रु. } 59,000$।")],
          en: [p("$50,000 + 8,000 + 1,000 = \\text{Rs. } 59,000$.")],
        },
      },
    },
  },
  {
    parentCode: "acc-07-accounting-errors",
    code: "acc-t3-rectification-suspense-account",
    titleNe: "लेखा त्रुटिहरू र सस्पेन्स खाता (Rectification of Errors)",
    titleEn: "Types of Accounting Errors & Rectification Entries",
    prefix: "SEE Accountancy 3: Accounting Errors",
    lessonNe: [
      list([
        "**सन्तुलन परीक्षणले नदेखिने त्रुटि:** पूरा छुटेको (Omission), गलत खाताको एउटै पक्षमा लेखेको (Commission — जस्तै रामको साटो श्याम डेबिट), सैद्धान्तिक त्रुटि (Principle — मेसिन किन्दा Purchases डेबिट गर्नु), र क्षतिपूरक त्रुटि (Compensating)।",
        "**एकपक्षीय त्रुटि (One-sided):** जोड वा पोस्टिङ एक पक्षमा मात्र बिग्रेमा **Suspense A/c** खोली सच्याइन्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "Errors that leave Trial Balance totals equal (**not disclosed**) include complete Omission, Principle errors (treating fixed asset purchase as revenue expense), and Compensating errors. One-sided posting errors break Trial Balance equality and are cleared using **Suspense A/c**.",
      ),
    ],
    noteNe: [p("कहिल्यै लेजर अङ्क केरमेट (Erase) नगरी सधैँ सुधारात्मक जर्नल (**Rectifying entry**) बाट सच्याइन्छ।")],
    noteEn: [
      p(
        "Classic Error of Principle: debiting **Repairs A/c** instead of **Machinery A/c** when installing new machinery.",
      ),
    ],
    exampleNe: [
      p("'रु. २५,००० को फर्निचर किन्दा गल्तीले Purchases A/c डेबिट गरियो' — सुधार जर्नल लेख्नुहोस्।"),
      step(1, "`Furniture A/c ... Dr. 25,000` (सही सम्पत्ति)"),
      step(2, "`To Purchases A/c ... 25,000` (गलत डेबिट उल्ट्याउने)।"),
    ],
    exampleEn: [
      p("Purchases Book was overcast (added too high) by Rs. $1,000$. Write the rectifying entry."),
      step(
        1,
        "Since Purchases has excess Debit, credit Purchases: `Suspense A/c Dr. 1,000 / To Purchases A/c 1,000`.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "रु. ५०,००० को कम्प्युटर किन्दा फर्निचर वा अफिस उपकरण खातामा नराखी 'Purchases A/c' डेबिट गर्नु कुन प्रकारको लेखा त्रुटि हो ?",
        ),
      ],
      en: [
        p(
          "Debiting 'Purchases A/c' instead of 'Office Equipment A/c' when buying a computer for office use is an:",
        ),
      ],
      options: [
        opt("a", "सैद्धान्तिक त्रुटि (Error of Principle)", "Error of Principle"),
        opt("b", "लोप त्रुटि (Error of Omission)", "Error of Complete Omission"),
        opt("c", "क्षतिपूरक त्रुटि (Compensating Error)", "Compensating Error"),
        opt("d", "एकपक्षीय जोड त्रुटि", "One-sided casting error"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "कारोबार लेखिएको छ, छुटेको होइन।",
            en: "The transaction was recorded, just in the wrong class.",
          },
          c: { ne: "यहाँ दुइटा अलग गल्तीले एकअर्कालाई काटेको होइन।", en: "Not two offsetting arithmetic errors." },
          d: { ne: "डेबिट रकम उति नै हुँदा Trial Balance मिल्छ।", en: "Trial balance still agrees." },
        }),
        explanation: {
          ne: [
            p(
              "पुँजीगत खर्च (Capital expenditure) लाई चालू खर्च (Revenue) मान्नु **सैद्धान्तिक त्रुटि (Error of Principle)** हो।",
            ),
          ],
          en: [
            p(
              "Confusing capital assets with revenue purchases violates accounting principles (**Error of Principle**).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "acc-08-final-accounts",
    code: "acc-t4-trading-pl-balance-sheet",
    titleNe: "अन्तिम खाता: ट्रेडिङ, नाफा–नोक्सान र वासलात (Final Accounts)",
    titleEn: "Trading Account, Profit & Loss A/c & Balance Sheet",
    prefix: "SEE Accountancy 4: Final Accounts",
    lessonNe: [
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Trial Balance", detail: "डेबिट र क्रेडिट शेष", tone: "neutral" },
            { label: "Trading Account", detail: "प्रत्यक्ष खर्च → कुल नाफा (GP)", tone: "primary" },
            { label: "Profit & Loss A/c", detail: "अप्रत्यक्ष खर्च → खुद नाफा (NP)", tone: "warning" },
            { label: "Balance Sheet", detail: "सम्पत्ति = दायित्व + पुँजी", tone: "success" },
          ],
        },
        "अन्तिम खाता (Final Accounts) तयार गर्ने क्रम",
        "ट्रेडिङको कुल नाफा P&L मा जान्छ र P&L को खुद नाफा वासलातको पुँजीमा जोडिन्छ।",
      ),
      formulaCard(
        "अन्तिम खाताका प्रमुख समीकरणहरू",
        "\\text{GP} = \\text{Net Sales} - \\text{COGS}, \\qquad \\text{Assets} = \\text{Capital} + \\text{NP} + \\text{Liabilities}",
        [
          { symbol: "GP / NP", meaning: "कुल नाफा (Trading) र खुद नाफा (P&L)" },
          { symbol: "Closing Stock", meaning: "ट्रेडिङको Cr. र वासलातको चालु सम्पत्ति दुवैमा पर्छ" },
        ],
        "प्रत्येक समायोजन (Adjustments) दुई स्थानमा चढाउन नबिर्सनुहोस्।",
      ),
      list([
        "**१. ट्रेडिङ खाता (Trading A/c):** प्रत्यक्ष खर्च (Purchases, Wages, Carriage Inward) र Sales बाट **कुल नाफा (Gross Profit)** निकाल्छ।",
        "**२. नाफा–नोक्सान खाता (P&L A/c):** अप्रत्यक्ष खर्च (Salary, Rent, Depreciation) घटाई **खुद नाफा (Net Profit)** निकाल्छ।",
        "**३. वासलात (Balance Sheet — सम्पत्ति = दायित्व + पुँजी):** कुनै निश्चित मितिमा संस्थाको वित्तीय स्थिति देखाउँछ (Closing Stock ट्रेडिङको Cr. र वासलातको सम्पत्ति दुवैमा पर्छ!)।",
      ]),
      quickCheck(
        "**Carriage Inward** (सामान ल्याउने ढुवानी भाडा) कुन खाताको डेबिट पक्षमा राखिन्छ ?",
        [
          { id: "a", text: "Trading Account" },
          { id: "b", text: "Profit & Loss Account" },
          { id: "c", text: "Balance Sheet (Assets)" },
          { id: "d", text: "Suspense Account" },
        ],
        "a",
        "कच्चा/खरिद सामान गोदामसम्म ल्याउने प्रत्यक्ष खर्च भएकाले **Trading Account** मा राखिन्छ (बिक्री पुर्‍याउने Carriage Outward चाहिँ P&L मा)।",
      ),
    ],
    lessonEn: [
      p(
        "**Final Accounts** progress cleanly through three statements: **Trading A/c** (`Sales + Closing Stock - COGS = Gross Profit`) $\\to$ **P&L A/c** (`Gross Profit + Indirect Income - Indirect Expenses = Net Profit`) $\\to$ **Balance Sheet** (`Assets = Capital + Net Profit + Liabilities`).",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Trial Balance", detail: "Verified ledger balances", tone: "neutral" },
            { label: "Trading Account", detail: "Direct costs → Gross Profit", tone: "primary" },
            { label: "Profit & Loss A/c", detail: "Indirect costs → Net Profit", tone: "warning" },
            { label: "Balance Sheet", detail: "Assets = Equity + Liabilities", tone: "success" },
          ],
        },
        "Final Accounts Flow",
        "Every end-of-year adjustment hits one income-statement item and one Balance Sheet item.",
      ),
      formulaCard(
        "Core Final Accounts Equations",
        "\\text{GP} = \\text{Net Sales} - \\text{COGS}, \\qquad \\text{Assets} = \\text{Capital} + \\text{NP} + \\text{Liabilities}",
        [
          { symbol: "Carriage Inward", meaning: "Direct buying cost → Trading A/c Dr." },
          { symbol: "Carriage Outward", meaning: "Selling distribution cost → P&L A/c Dr." },
        ],
        "Verify Assets = Liabilities + Capital + Net Profit at the end.",
      ),
      quickCheck(
        "Where is **Carriage Inward** (freight paid on purchases) debited?",
        [
          { id: "a", text: "Trading Account" },
          { id: "b", text: "Profit & Loss Account" },
          { id: "c", text: "Balance Sheet Assets" },
          { id: "d", text: "Balance Sheet Liabilities" },
        ],
        "a",
        "**Carriage Inward** is a direct purchase expense, debited to **Trading Account** (Carriage Outward goes to P&L).",
      ),
    ],
    noteNe: [
      p(
        "**Carriage Inward** (सामान ल्याउने भाडा) ट्रेडिङमा र **Carriage Outward** (बिक्री पुर्‍याउने भाडा) P&L मा पर्छ।",
      ),
    ],
    noteEn: [
      p(
        "Every Trial Balance adjustment (Closing Stock, Outstanding Expense, Prepaid Expense, Depreciation) appears in **two places** across Trading/P&L and the Balance Sheet.",
      ),
    ],
    exampleNe: [
      p(
        "यदि Sales = रु. १,२०,०००, Closing Stock = ३०,०००, Opening Stock = २०,०००, Purchases = ७०,००० र Wages = १०,००० भए Gross Profit निकाल्नुहोस्।",
      ),
      step(1, "Cr. योग $= 1,20,000 + 30,000 = 1,50,000$; Dr. योग $= 20,000 + 70,000 + 10,000 = 1,00,000$।"),
      step(2, "**Gross Profit** $= 1,50,000 - 1,00,000 = \\text{रु. } 50,000$।"),
    ],
    exampleEn: [
      p(
        "Given Gross Profit Rs. $50,000$, Salary Rs. $15,000$, Depreciation Rs. $5,000$, and Commission Received Rs. $2,000$, find Net Profit.",
      ),
      step(1, "$\\text{Net Profit} = (50,000 + 2,000) - (15,000 + 5,000) = \\text{Rs. } 32,000$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "ट्रेडिङ खातामा कुल बिक्री रु. $1,00,000$, अन्तिम मौज्दात रु. $20,000$, सुरु मौज्दात रु. $15,000$ र खरिद रु. $65,000$ भए **कुल नाफा (Gross Profit)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If Sales = Rs. $100,000$, Closing Stock = Rs. $20,000$, Opening Stock = Rs. $15,000$, and Purchases = Rs. $65,000$, find **Gross Profit** (in Rs.).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 40000,
        tolerance: 1,
        unit: "Rs.",
        explanation: {
          ne: [p("$(100,000 + 20,000) - (15,000 + 65,000) = 120,000 - 80,000 = \\text{रु. } 40,000$।")],
          en: [p("$120,000 - 80,000 = \\text{Rs. } 40,000$.")],
        },
      },
    },
  },
  {
    parentCode: "acc-09-govt-accounting",
    code: "acc-t5-nepal-govt-accounting-npsas-tsa",
    titleNe: "नेपालको सरकारी लेखा प्रणाली, मलेप फारम र एकल कोष खाता (TSA)",
    titleEn: "Nepal Government Accounting, AGF Forms, TSA & CGAS/SuTRA",
    prefix: "SEE Accountancy 5: Nepal Govt Accounting",
    lessonNe: [
      p(
        "नेपाल सरकारका कार्यालयहरूले **बजेट र नगदमा आधारित** दोहोरो लेखा प्रणाली (**महालेखा परीक्षकबाट स्वीकृत म.ले.प. फारमहरू — AGF**) र **CGAS / SuTRA** सफ्टवेयर प्रयोग गर्छन्:",
      ),
      table(
        ["अवधारणा / फारम", "पूर्ण रूप र कार्य"],
        [
          [
            "**TSA (Single Treasury A/c)**",
            "प्रत्येक कार्यालयको छुट्टै बैंक खाताको सट्टा **को.ले.नि.का. (DTCO)** मा रहने एकीकृत सरकारी कोष प्रणाली",
          ],
          [
            "**म.ले.प. फारम नं. २०३ (AGF 203)**",
            "**गोश्वारा भौचर (Journal Voucher)** — हरेक सरकारी कारोबारको आधारभूत भौचर",
          ],
          [
            "**म.ले.प. फारम नं. २०९ / २१०**",
            "**बैंक नगदी किताब (Cash Book)** र **बजेट हिसाब किताब (Budget Sheet)**",
          ],
          [
            "**FCGO / OAG**",
            "**महालेखा नियन्त्रक कार्यालय** (आन्तरिक लेखा/نिकासा) र **महालेखा परीक्षक** (अन्तिम लेखापरीक्षण)",
          ],
        ],
        "नेपाल सरकारी लेखा प्रणाली सार",
      ),
    ],
    lessonEn: [
      p(
        "Nepal's public finance tracks budget ceilings strictly across **AGF (Auditor General Forms)** on **CGAS** (federal/province) and **SuTRA** (local levels), routed through the **Treasury Single Account (TSA)** at District Treasury Controller Offices (DTCO / को.ले.नि.का.) instead of scattered commercial accounts.",
      ),
    ],
    noteNe: [
      p(
        "सरकारी खर्च लेख्दा **`BE (Budget Expenditure)`** डेबिट गरी **`DTCO / TSA`** क्रेडिट गरिन्छ; पेस्की (Advance) दिँदा **`Advance Given A/c Dr.`** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Office of the Auditor General (OAG)** performs the independent final external audit and submits its annual report to the President.",
      ),
    ],
    exampleNe: [
      p("कर्मचारीको तलब रु. ४०,००० एकल कोष खाता (TSA) मार्फत भुक्तानी गर्दा गोश्वारा भौचर (AGF 203) के हुन्छ ?"),
      step(1, "`Dr. BE Employee Remuneration ... 40,000`"),
      step(2, "`Cr. DTCO / TSA (Cash/Bank Release) ... 40,000` (अथवा कटौती भए सोहीअनुसार क्रेडिट)।"),
    ],
    exampleEn: [
      p("Distinguish between **FCGO** (Internal Control) and **OAG** (Final Audit) in Nepal."),
      step(
        1,
        "**FCGO** manages treasury releases & internal audit via DTCOs; **OAG** is a constitutional body conducting independent final external audits.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "नेपालका सरकारी कार्यालयहरूमा हरेक आर्थिक कारोबार अभिलेख गर्न सुरुमा प्रयोग गरिने मानक गोश्वारा भौचर म.ले.प. फारम कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which Auditor General Form (AGF) serves as the standard Journal Voucher (Goshwara Voucher) in Nepal's government offices?",
        ),
      ],
      options: [
        opt("a", "AGF No. 203 (गोश्वारा भौचर)", "AGF No. 203 (Journal Voucher)"),
        opt("b", "AGF No. 401", "AGF No. 401"),
        opt("c", "AGF No. 510", "AGF No. 510"),
        opt("d", "AGF No. 999", "AGF No. 999"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: { ne: "४०० शृङ्खला जिन्सी मालसामान फारमहरू हुन्।", en: "400-series forms relate to store inventory." },
          c: { ne: "गोश्वारा भौचर २०३ नम्बर हो।", en: "Journal Voucher is AGF 203." },
          d: { ne: "९९९ प्रचलित फारम होइन।", en: "Not the standard Journal Voucher." },
        }),
        explanation: {
          ne: [
            p("नेपालको संशोधित सरकारी लेखाअनुसार **म.ले.प. फारम नं. २०३** (AGF 203, पहिले नं. १०) गोश्वारा भौचर हो।"),
          ],
          en: [
            p(
              "**AGF No. 203** is the standard Goshwara (Journal) Voucher used across Nepal's government offices.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "acc-11-expenditure-accounting",
    code: "acc-t6-advance-clearance-payroll-voucher",
    titleNe: "सरकारी पेस्की फर्स्यौट (Advance Clearance) र तलब/कटौती भौचर",
    titleEn: "Government Advance Payment, Clearance & Payroll Deductions",
    prefix: "SEE Accountancy 6: Govt Advance & Payroll",
    lessonNe: [
      p("सरकारी कर्मचारीलाई भ्रमण वा खरिदका लागि दिइएको **पेस्की (Advance)** २ चरणमा हिसाब गरिन्छ:"),
      list([
        "**चरण १ (पेस्की दिँदा):** `Dr. BE [शीर्षक] [व्यक्ति नाम] Advance` / `Cr. TSA`।",
        "**चरण २ (बिल पेस गरी फर्स्यौट गर्दा):** वास्तविक खर्च `Dr. BE [शीर्षक]` र बाँकी नगद फिर्ता भए `Dr. TSA / Bank`; पूरै पेस्की रकम `Cr. BE ... Advance Clearance` बाट घटाइन्छ!",
        "**तलब भौचर:** `Dr. BE Salary + Allowance` $\\to$ क्रेडिट पक्षमा **PF (सञ्चय कोष — १०% + १०%), आयकर (TDS), CIT (नागरिक लगानी कोष)** र शुद्ध तलब `TSA/Bank`!",
      ]),
    ],
    lessonEn: [
      p(
        "Handle Nepal government **Advance & Clearance** cleanly: paying an advance debits `BE <Head> <Staff> Advance`. When the staff member returns with receipts, debit actual `BE <Head>` (plus `TSA/Cash` if unspent cash is returned, or credit `TSA` if extra was spent) and credit `BE <Staff> Advance Clearance`.",
      ),
    ],
    noteNe: [
      p(
        "**आर्थिक वर्षको अन्त्य (असार मसान्त) अगावै** पेस्की फर्स्यौट नगरेमा त्यो रकम **बेरुजु (Irregularity / Arrear)** का रूपमा महालेखा प्रतिवेदनमा उठ्छ!",
      ),
    ],
    noteEn: [
      p(
        "In payroll entries, employer matching **Provident Fund (10%)** is part of the salary/PF expense debit, while employee + employer PF deductions leave the salary credit toward EPF/Karmachari Sanchaya Kosh.",
      ),
    ],
    exampleNe: [
      p(
        "रमेशलाई रु. १०,००० भ्रमण पेस्की दिई पछि रु. ९,२०० को बिल र रु. ८०० नगद फिर्ता प्राप्त भयो। फर्स्यौट जर्नल लेख्नुहोस्।",
      ),
      step(1, "`Dr. BE Travelling Expense ... 9,200` र `Dr. TSA / Bank ... 800`"),
      step(2, "`Cr. BE Travelling Ramesh Advance Clearance ... 10,000`।"),
    ],
    exampleEn: [
      p(
        "Officer Sita received Rs. $15,000$ purchase advance and spent **Rs. $16,500$** with valid bills (reimbursed Rs. $1,500$). Write clearance entry.",
      ),
      step(
        1,
        "`Dr. BE Office Supplies 16,500` / `Cr. BE Sita Advance Clearance 15,000` / `Cr. TSA (reimbursement) 1,500`.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "यदि एक सरकारी कर्मचारीको कुल तलब स्केल रु. $40,000$ र कार्यालयबाट थप १०% सञ्चय कोष ($4,000$) सहित जम्मा २०% सञ्चय कोष ($8,000$) तथा रु. $1,000$ कर कटौती भयो भने कर्मचारीको बैंकमा जम्मा हुने **खुद तलब (Net Pay)** कति रुपैयाँ हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If gross salary = Rs. $40,000$, employer matching PF = Rs. $4,000$ (total PF deduction = Rs. $8,000$), and TDS tax = Rs. $1,000$, calculate the **Net Salary** transferred to the employee (in Rs.).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 35000,
        tolerance: 1,
        unit: "Rs.",
        explanation: {
          ne: [
            p(
              "कुल देय $= 40,000 + 4,000 = 44,000$; कटौती $= 8,000 + 1,000 = 9,000 \\implies$ खुद तलब $= 44,000 - 9,000 = \\text{रु. } 35,000$।",
            ),
          ],
          en: [
            p("Gross + Employer PF = $44,000$; minus deductions ($8,000 + 1,000$) = $\\text{Rs. } 35,000$."),
          ],
        },
      },
    },
  },
];

/** Populates all 16 SEE Computer Science & Accountancy topic modules. */
export async function seedSeeCompAccTopics(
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
    SEE_COMP_ACC_TOPICS,
    stats,
    existingTitles,
  );
}

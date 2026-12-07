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
import { ensureProgramTree } from "./neb-syllabus.js";
import type { SeeSyllabusResult, SyllabusNodeDef } from "./see-syllabus.js";
import { BACHELOR_CAREER_WAVE10_TOPICS } from "./wave10-milestone.js";

const BACHELOR_CAREER_NODES: SyllabusNodeDef[] = [
  {
    code: "bac-cs",
    parentCode: null,
    kind: "subject",
    titleNe: "स्नातक IT / CSIT / BCA मूल विषयहरू",
    titleEn: "CSIT / BCA / IT Core",
  },
  {
    code: "bac-cs-core",
    parentCode: "bac-cs",
    kind: "chapter",
    titleNe: "DSA, OS, नेटवर्क, सफ्टवेयर इन्जिनियरिङ र डाटाबेस",
    titleEn: "DSA, OS, Networks, Software Engineering, DBMS & Discrete Math",
  },
  {
    code: "bac-mgmt",
    parentCode: null,
    kind: "subject",
    titleNe: "स्नातक BBS / BBA व्यवस्थापन र वित्तशास्त्र",
    titleEn: "BBS / BBA Management & Finance",
  },
  {
    code: "bac-mgmt-core",
    parentCode: "bac-mgmt",
    kind: "chapter",
    titleNe: "वित्तीय अनुपात, मुद्राको समय मूल्य, मार्केटिङ र तथ्याङ्क",
    titleEn: "Ratios, Time Value of Money, Marketing & Business Statistics",
  },
  {
    code: "bac-career",
    parentCode: null,
    kind: "subject",
    titleNe: "करिअर, IELTS/PTE, अनुसन्धान र प्रभावकारी अध्ययन विज्ञान",
    titleEn: "Career, IELTS/PTE & Study Science",
  },
  {
    code: "bac-career-core",
    parentCode: "bac-career",
    kind: "chapter",
    titleNe: "भाषा परीक्षा, अन्तर्वार्ता, अनुसन्धान र सिकाइ विज्ञान",
    titleEn: "IELTS/PTE, Job Readiness, Research Citations & Memory Science",
  },
];

export const BACHELOR_CAREER_TOPICS: DigitalTopicSpec[] = [
  // ── CSIT / BCA / IT Core (6 topics) ────────────────────────────────────────
  {
    parentCode: "bac-cs-core",
    code: "bac-cs-t1-dsa-stacks-queues-trees",
    titleNe: "डेटा संरचना: Stack, Queue, Linked List र Binary Search Tree",
    titleEn: "Data Structures: Stacks, Queues, Linked Lists & Trees",
    prefix: "Bachelor CS 1: DSA Stacks, Queues & Trees",
    lessonNe: [
      table(
        ["संरचना", "नियम / प्रविधि", "प्रयोग र जटिलता"],
        [
          [
            "**Stack (स्ट्याक)**",
            "**LIFO** (*Push/Pop/Peek*)",
            "फंक्सन कल स्ट्याक, Undo/Redo, Postfix मूल्याङ्कन ($O(1)$)",
          ],
          [
            "**Queue (क्यु)**",
            "**FIFO** (*Enqueue/Dequeue*)",
            "प्रिन्टर स्पूलिङ, BFS ग्राफ ट्राभर्सल, OS CPU क्यु ($O(1)$)",
          ],
          ["**Linked List**", "डाटा + अर्को नोडको पोइन्टर", "सुरुमा थप्न/हटाउन $O(1)$, तर खोज्न $O(n)$"],
          [
            "**Binary Search Tree (BST)**",
            "बायाँ सानो $<$ जरा $<$ दायाँ ठुलो",
            "सन्तुलित अवस्थामा खोज/सम्मिलन **$O(\\log n)$**",
          ],
        ],
        "आधारभूत डेटा संरचना तुलना",
      ),
    ],
    lessonEn: [
      p(
        "Pick the optimal structure by workload: **Stack (LIFO)** tracks recursion & balanced parentheses cleanly; **Queue (FIFO)** runs schedulers & Breadth-First Search (BFS); **Doubly Linked Lists** insert/delete in $O(1)$ given a node pointer; **In-order DFS traversal** of a **BST** always outputs keys in strictly **sorted ascending order**.",
      ),
    ],
    noteNe: [
      p(
        "**BST ट्राभर्सल सूत्र:** **Inorder (Left-Root-Right)** = क्रमबद्ध सूची; **Preorder (Root-Left-Right)** = रूख कपी गर्न; **Postorder (Left-Right-Root)** = मेमोरी मुक्त गर्न।",
      ),
    ],
    noteEn: [p("Circular queues prevent array wastage by wrapping `rear = (rear + 1) % capacity` cleanly.")],
    exampleNe: [
      p("Postfix अभिव्यक्ति `5 3 + 2 *` को मान Stack प्रयोग गरी निकाल्नुहोस्।"),
      step(1, "`5`, `3` Push गर्ने; `+` आउँदा दुवै Pop गरी `5 + 3 = 8` Push गर्ने।"),
      step(2, "`2` Push गर्ने; `*` आउँदा `8 * 2 = 16` अन्तिम परिणाम हुन्छ।"),
    ],
    exampleEn: [
      p("Insert `50, 30, 70, 20` into an empty BST and list its In-order traversal."),
      step(1, "Left-Root-Right always visits keys ascending: **`20, 30, 50, 70`**."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("Stack मा आधारित Postfix अभिव्यक्ति `6 2 + 3 * 4 -` को नतिजा कति हुन्छ ?")],
      en: [p("Evaluate the Stack Postfix expression: `6 2 + 3 * 4 -`")],
      answer: {
        type: "numeric",
        value: 20,
        tolerance: 0,
        explanation: {
          ne: [p("`6+2 = 8`, अनि `8 * 3 = 24`, अन्त्यमा `24 - 4 = 20`।")],
          en: [p("`(6 + 2) * 3 - 4 = 8 * 3 - 4 = 20`.")],
        },
      },
    },
  },
  {
    parentCode: "bac-cs-core",
    code: "bac-cs-t2-os-scheduling-deadlock-paging",
    titleNe: "अपरेटिङ सिस्टम: CPU Scheduling, Deadlock र Virtual Memory",
    titleEn: "Operating Systems: CPU Scheduling, Deadlock (Coffman) & Paging",
    prefix: "Bachelor CS 2: Operating Systems",
    lessonNe: [
      list([
        "**CPU Scheduling:** **FCFS** (Convoy effect जोखिम), **SJF** (न्यूनतम औसत प्रतीक्षा समय), **Round Robin** (Time quantum $q$ — टाइम-सेयरिङ सिस्टमका लागि उत्तम)।",
        "**Deadlock का ४ आवश्यक सर्त (Coffman Conditions):** (१) Mutual Exclusion, (२) Hold and Wait, (३) No Preemption, (४) **Circular Wait** — चारै सँगै हुँदा मात्र डेडलक हुन्छ।",
        "**Virtual Memory (Paging):** मुख्य RAM भन्दा ठुला प्रोग्राम चलाउन डिस्कको पेज आवश्यकता पर्दा RAM मा ल्याइन्छ; पेज नभेटिँदा **Page Fault** हुन्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "OS kernels multiplex hardware safely across competing processes. **Round Robin** prevents starvation with fair time slices; **Banker's Algorithm** avoids **Deadlock** before granting resources; **Paging** splits logical address space into fixed-size pages mapped to physical RAM frames via Page Tables (**TLB** caches fast translations).",
      ),
    ],
    noteNe: [
      p(
        "**Context Switch** भन्नाले एउटा प्रक्रियाको CPU रेजिस्टर अवस्था PCB (Process Control Block) मा बचत गरी अर्को प्रक्रिया लोड गर्नु हो — धेरै सानो Time Quantum ले Context switch overhead बढाउँछ!",
      ),
    ],
    noteEn: [
      p(
        "**Thrashing** occurs when an overcommitted OS spends more CPU time swapping disk pages than executing real instructions.",
      ),
    ],
    exampleNe: [
      p(
        "Round Robin समय-क्वान्टम $q = 4\\text{ ms}$ मा प्रक्रिया P1 ($7\\text{ ms}$) र P2 ($3\\text{ ms}$) कसरी चल्छन् ?",
      ),
      step(
        1,
        "P1 ले $0–4\\text{ ms}$ चलाउँछ ($3\\text{ ms}$ बाँकी), त्यसपछि P2 ले $4–7\\text{ ms}$ मा काम पूरा गर्छ, अन्त्यमा P1 ले $7–10\\text{ ms}$ मा समाप्त गर्छ।",
      ),
    ],
    exampleEn: [
      p("List the 4 necessary Coffman conditions for Deadlock."),
      step(1, "Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "तलकामध्ये कुन CPU Scheduling एल्गोरिदमले प्रत्येक प्रक्रियालाई बराबर 'Time Quantum' दिई टाइम–सेयरिङ र अन्याय (Starvation) रोक्छ ?",
        ),
      ],
      en: [
        p(
          "Which CPU scheduling algorithm assigns every ready process a fixed fair time quantum to ensure interactive responsiveness?",
        ),
      ],
      options: [
        opt("a", "FCFS (First Come First Served)", "FCFS"),
        opt("b", "Non-preemptive SJF", "Non-preemptive SJF"),
        opt("c", "Round Robin (राउन्ड रोबिन)", "Round Robin"),
        opt("d", "LIFO Priority", "Strict LIFO Priority"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "FCFS मा लामो प्रक्रियाले सानालाई अड्काउँछ (Convoy effect)।",
            en: "FCFS causes long waiting (convoy effect).",
          },
          b: {
            ne: "SJF मा लामो प्रक्रिया अनन्त भोकमरी (Starvation) मा पर्न सक्छ।",
            en: "Long jobs risk starvation.",
          },
          d: { ne: "LIFO निष्पक्ष टाइम-सेयरिङ होइन।", en: "Not designed for fair time slicing." },
        }),
        explanation: {
          ne: [p("**Round Robin** ले निश्चित Time Quantum चक्रमा चलाएर प्रत्येक प्रक्रियालाई तुरुन्त प्रतिक्रिया दिन्छ।")],
          en: [p("**Round Robin** rotates processes per time quantum, eliminating starvation cleanly.")],
        },
      },
    },
  },
  {
    parentCode: "bac-cs-core",
    code: "bac-cs-t3-networks-subnetting-tcp-dns",
    titleNe: "कम्प्युटर नेटवर्क: IPv4 Subnetting (/24, /26), TCP 3-Way Handshake र DNS",
    titleEn: "Subnetting (/24 to /28), TCP 3-Way Handshake & DNS Resolution",
    prefix: "Bachelor CS 3: Subnetting & TCP/IP",
    lessonNe: [
      p(
        "CIDR `/n` सबनेटिङमा **$h = 32 - n$** होस्ट बिट र योग्य यन्त्र संख्या **$2^h - 2$** (Network ID र Broadcast घटाएर) हुन्छ:",
      ),
      table(
        ["CIDR Prefix", "Subnet Mask", "कुल ठेगाना", "उपयोगी होस्ट ($2^h - 2$)"],
        [
          ["`/24` ($h=8$)", "`255.255.255.0`", "$256$", "$254$"],
          ["`/25` ($h=7$)", "`255.255.255.128`", "$128$", "$126$"],
          ["`/26` ($h=6$)", "`255.255.255.192`", "$64$", "$62$"],
          ["`/27` ($h=5$)", "`255.255.255.224`", "$32$", "$30$"],
        ],
        "IPv4 Subnetting द्रुत तालिका",
      ),
      p("**TCP जडान:** भरपर्दो सञ्चारअघि **SYN $\\to$ SYN-ACK $\\to$ ACK** तीन चरणको ह्यान्डसेक हुन्छ।"),
    ],
    lessonEn: [
      p(
        "Compute usable hosts in any IPv4 subnet instantly via **$2^{32 - n} - 2$** (reserving first address for Network ID and last for Broadcast). Before HTTP/TLS data flows, **DNS** resolves domain names via UDP/53 and **TCP** runs a reliable **3-way handshake** (`SYN` $\\to$ `SYN-ACK` $\\to$ `ACK`).",
      ),
    ],
    noteNe: [
      p(
        "सबैभन्दा कम होस्ट चाहिने **Point-to-Point राउटर लिङ्क** मा `/30` ($2^2 - 2 = 2$ उपयोगी होस्ट) प्रयोग गरिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Default ports worth knowing: HTTP **80**, HTTPS **443**, SSH **22**, DNS **53**, PostgreSQL **5432**.",
      ),
    ],
    exampleNe: [
      p("एउटा कलेज प्रयोगशालामा ५० ओटा कम्प्युटर जोड्न सबैभन्दा सानो कुन CIDR सबनेट छान्ने ?"),
      step(
        1,
        "$/27$ ले ३० मात्र दिन्छ (अपुग); $/26$ ले $2^6 - 2 = 62$ होस्ट दिन्छ $\\implies$ **`/26`** सबनेट उपयुक्त हुन्छ!",
      ),
    ],
    exampleEn: [
      p("Trace TCP 3-way handshake messages between Client and Server."),
      step(
        1,
        "Client sends `SYN` $\\to$ Server replies `SYN-ACK` $\\to$ Client acknowledges `ACK` (connection ESTABLISHED).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "IPv4 CIDR सबनेट **`/26`** (Subnet mask `255.255.255.192`) भित्र नेटवर्कमा यन्त्रहरूलाई दिन मिल्ने अधिकतम **उपयोगी होस्ट IP** संख्या कति हुन्छ ?",
        ),
      ],
      en: [p("How many **usable host IP addresses** exist inside an IPv4 `/26` subnet?")],
      answer: {
        type: "numeric",
        value: 62,
        tolerance: 0,
        unit: "hosts",
        explanation: {
          ne: [p("होस्ट बिट $32 - 26 = 6 \\implies 2^6 - 2 = 64 - 2 = 62$ उपयोगी होस्ट।")],
          en: [p("$32 - 26 = 6$ host bits $\\implies 2^6 - 2 = 62$ usable hosts.")],
        },
      },
    },
  },
  {
    parentCode: "bac-cs-core",
    code: "bac-cs-t4-software-eng-rest-apis-testing",
    titleNe: "सफ्टवेयर इन्जिनियरिङ: REST APIs, Auth, Caching र Testing Pyramid",
    titleEn: "Software Engineering: REST API Design, Idempotency & Testing Pyramid",
    prefix: "Bachelor CS 4: Software Eng & REST APIs",
    lessonNe: [
      p("स्केलेबल वेब/मोबाइल सिस्टम निर्माणमा **RESTful API** नियम र **परीक्षण पिरामिड** आधारभूत हुन्छन्:"),
      list([
        "**REST सुरक्षित र Idempotent विधि:** `GET` (पढ्ने मात्र, Idempotent), `PUT`/`DELETE` (दोहोर्‍याए पनि उही नतिजा — Idempotent), `POST` (नयाँ सिर्जना — दोहोरो क्लिक रोक्न `Idempotency-Key` प्रयोग!)।",
        "**Testing Pyramid:** आधारमा धेरै छिटा **Unit Tests** (शुद्ध तर्क जाँच), बिचमा **Integration Tests** (API + Postgres DB), टुप्पोमा सीमित **End-to-End (E2E) ब्राउजर टेस्ट**।",
      ]),
    ],
    lessonEn: [
      p(
        "Production backend services separate validation (`Zod/Schema`), domain services, and repository SQL cleanly. **`GET`, `PUT`, and `DELETE`** are HTTP-idempotent, whereas retries of **`POST`** payments/orders should send an explicit **`Idempotency-Key` header**.",
      ),
    ],
    noteNe: [
      p(
        "लगइन सेसनमा पासवर्ड कहिल्यै Plain text मा होइन, **Argon2 / bcrypt** बाट बलियो ह्यास (Salted hash) बनाएर मात्र डाटाबेसमा राखिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Cache-Control headers** (`max-age`, `ETag`, `public` vs `private`) slash repeated API latency without serving stale personal data.",
      ),
    ],
    exampleNe: [
      p(
        "eSewa वा बैंक भुक्तानी `POST /payments` नेटवर्क टुटेर प्रयोगकर्ताले दोहोर्‍याएर थिच्दा दोहोरो पैसा काटिन नदिन के गरिन्छ ?",
      ),
      step(
        1,
        "अनुरोधमा अद्वितीय **`Idempotency-Key`** पठाई डाटाबेस ट्रान्जेक्सनभित्र पहिले प्रक्रिया भइसकेको भए पुरानै रसिद फिर्ता पठाइन्छ।",
      ),
    ],
    exampleEn: [
      p("Why are Unit Tests far more numerous than browser E2E tests in CI pipelines?"),
      step(
        1,
        "Unit tests run in milliseconds with zero flaky network/DOM timing issues, catching logic regressions instantly.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("प्रयोगकर्ताको पासवर्ड डाटाबेसमा सुरक्षित रूपमा भण्डारण गर्न कुन प्रविधि अनिवार्य मानिन्छ ?")],
      en: [p("Which method safely stores user passwords in a production database?")],
      options: [
        opt("a", "Plain text (साधारण अक्षरमै राख्ने)", "Plain text storage"),
        opt("b", "Base64 encoding मात्र", "Base64 encoding"),
        opt("c", "Salted slow cryptographic hash (Argon2 / bcrypt)", "Salted slow hash (Argon2 or bcrypt)"),
        opt("d", "URL query string मा राख्ने", "URL query parameters"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "डाटाबेस चुहिँदा सबै पासवर्ड सिधै खुल्छन्।", en: "Exposes every password immediately on breach." },
          b: {
            ne: "Base64 एन्क्रिप्सन वा ह्यास होइन, सजिलै उल्टिन्छ।",
            en: "Base64 is trivial encoding, not one-way hashing.",
          },
          d: { ne: "URL सर्भर लग र ब्राउजर हिस्ट्रीमा सेभ हुन्छ।", en: "Leaks credentials to access logs." },
        }),
        explanation: {
          ne: [
            p(
              "**Argon2id / bcrypt** जस्ता Slow salted hash एकतर्फी हुने हुँदा डाटाबेस बाहिरिए पनि वास्तविक पासवर्ड पत्ता लाग्दैन।",
            ),
          ],
          en: [
            p(
              "Salted memory-hard hashes like **Argon2** or **bcrypt** protect credentials against brute-force leaks.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "bac-cs-core",
    code: "bac-cs-t5-dbms-acid-transactions-indexes",
    titleNe: "डाटाबेस ट्रान्जेक्सन (ACID गुण), Deadlock र B-Tree Index",
    titleEn: "Database ACID Transactions, Isolation Levels & B-Tree Indexing",
    prefix: "Bachelor CS 5: ACID & Indexing",
    lessonNe: [
      p("बैंक र ई–कमर्स डाटाबेस विश्वसनीय हुन हरेक ट्रान्जेक्सनले **ACID** ४ गुण पालना गर्छ:"),
      list([
        "**Atomicity (परमाणुता):** कि पूरै सफल (`COMMIT`) वा पूरै फिर्ता (`ROLLBACK`) — आधा काम अड्किँदैन!",
        "**Consistency:** नियम र Balance सधैँ वैध।",
        "**Isolation:** समानान्तर प्रयोगकर्ताले एकअर्काको अपूर्ण परिवर्तन नदेख्ने।",
        "**Durability:** `COMMIT` भएपछि बत्ती गए पनि डेटा सुरक्षित।",
      ]),
      p(
        "**B-Tree Index** ले करोडौँ पङ्क्तिमा $O(n)$ स्क्यानको सट्टा **$O(\\log n)$** मा खोज पूरा गर्छ (तर धेरै Index ले `INSERT/UPDATE` अलि ढिलो पार्छ)।",
      ),
    ],
    lessonEn: [
      p(
        "**ACID guarantees:** Money transfers wrap debit + credit in one atomic transaction (`COMMIT` together or `ROLLBACK` both). Add **B-Tree Indexes** on `WHERE` / `JOIN` foreign-key columns to shrink query lookups from full table scans to sub-millisecond seeks.",
      ),
    ],
    noteNe: [
      p(
        "अनावश्यक स्तम्भमा अन्धाधुन्ध Index नराख्नुहोस् — हरेक लेखन कार्य (`INSERT/UPDATE`) मा Index पनि अद्यावधिक गर्नुपर्छ!",
      ),
    ],
    noteEn: [
      p(
        "Verify query performance in PostgreSQL using **`EXPLAIN ANALYZE`** to spot missing indexes (`Seq Scan` vs `Index Scan`).",
      ),
    ],
    exampleNe: [
      p("एउटा खाताबाट रु. ५,००० काटियो तर अर्कोमा जम्मा हुनुअघि सर्भर बन्द भयो भने ACID को कुन गुणले पैसा हराउन दिँदैन ?"),
      step(
        1,
        "**Atomicity ('All or Nothing')** — पूरा ट्रान्जेक्सन `ROLLBACK` भई रु. ५,००० पहिलेकै खातामा सुरक्षित रहन्छ।",
      ),
    ],
    exampleEn: [
      p("When does adding an extra database index hurt write throughput?"),
      step(
        1,
        "Every `INSERT`, `UPDATE`, or `DELETE` must also update all attached B-Tree indexes on that table.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("डाटाबेस ट्रान्जेक्सन कि पूर्णतः सफल (`COMMIT`) हुने नत्र शून्य स्थितिमा फर्कने (`ROLLBACK`) गुणलाई के भनिन्छ ?")],
      en: [
        p(
          "Which ACID property guarantees an 'all-or-nothing' transaction outcome (`COMMIT` completely or `ROLLBACK` cleanly)?",
        ),
      ],
      options: [
        opt("a", "Atomicity (परमाणुता)", "Atomicity"),
        opt("b", "Durability (स्थायित्व)", "Durability"),
        opt("c", "Normalisation", "Normalisation"),
        opt("d", "Scalability", "Scalability"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "Durability ले COMMIT भइसकेको डेटा क्र्यासपछि पनि जोगिने सुनिश्चित गर्छ।",
            en: "Durability persists already-committed changes across crashes.",
          },
          c: { ne: "Normalisation तालिका डिजाइन प्रक्रिया हो।", en: "Normalisation reduces redundancy." },
          d: { ne: "Scalability क्षमता विस्तार गुण हो।", en: "Scalability handles growth." },
        }),
        explanation: {
          ne: [p("**Atomicity** ले आंशिक (आधा) अद्यावधिक हुन दिँदैन।")],
          en: [p("**Atomicity** treats multi-statement transactions as one indivisible unit.")],
        },
      },
    },
  },
  {
    parentCode: "bac-cs-core",
    code: "bac-cs-t6-discrete-math-logic-pigeonhole-graphs",
    titleNe: "डिस्क्रिट गणित: तर्कशास्त्र (p → q), Pigeonhole र ग्राफ सिद्धांत",
    titleEn: "Discrete Maths: Propositional Logic, Pigeonhole Principle & Euler Graphs",
    prefix: "Bachelor CS 6: Discrete Maths & Graphs",
    lessonNe: [
      list([
        "**निहितार्थ ($p \\to q$):** केवल $p = T, q = F$ हुँदा मात्र False हुन्छ; समतुल्य रूप $\\neg p \\lor q$, र **Contrapositive ($\\neg q \\to \\neg p$)** सधैँ मूलसँग तार्किक बराबर हुन्छ!",
        "**Pigeonhole Principle:** $n$ गुँडमा $n+1$ परेवा राख्दा कम्तीमा एक गुँडमा $\\ge 2$ परेवा पक्का पर्छन्।",
        "**ग्राफ ($G = (V, E)$):** हात मिलाउने साध्य (Handshaking Lemma): **$\\sum \\deg(v) = 2|E|$**; **Euler circuit** का लागि सबै शीर्षको डिग्री जोर (Even) हुनुपर्छ!",
      ]),
    ],
    lessonEn: [
      p(
        "**Contrapositive equivalence:** $p \\to q \\equiv \\neg q \\to \\neg p$ (whereas Converse $q \\to p$ is NOT equivalent!). **Handshaking Lemma:** Sum of vertex degrees equals $2|E|$, so odd-degree vertices are always even in count; connected graphs have an Euler tour iff $0$ or $2$ odd-degree vertices exist.",
      ),
    ],
    noteNe: [
      p(
        "यदि समतलीय (Planar) जडित ग्राफमा $V$ शीर्ष, $E$ किनारा र $F$ क्षेत्र छन् भने आयलर सूत्र **$V - E + F = 2$** सधैँ लागू हुन्छ!",
      ),
    ],
    noteEn: [
      p("A connected **Tree** with $n$ vertices always contains exact **$n - 1$ edges** and zero cycles."),
    ],
    exampleNe: [
      p("यदि एउटा ग्राफमा $10$ ओटा किनारा (Edges) छन् भने सबै शीर्षहरूको डिग्रीको योग कति हुन्छ ?"),
      step(1, "$\\sum \\deg(v) = 2|E| = 2 \\times 10 = 20$।"),
    ],
    exampleEn: [
      p("Minimum students needed in a room to guarantee at least 2 share the same birth month?"),
      step(1, "With $12$ months (pigeonholes), $12 + 1 = \\mathbf{13}$ students guarantees a collision."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एउटा अप्रत्यक्ष (Undirected) सरल ग्राफमा जम्मा **$8$ ओटा किनारा (Edges)** छन् भने सबै शीर्षहरूको कुल डिग्री योग $\\sum \\deg(v)$ कति हुन्छ ?",
        ),
      ],
      en: [p("In an undirected graph with $8$ edges, what is the sum of the degrees of all its vertices?")],
      answer: {
        type: "numeric",
        value: 16,
        tolerance: 0,
        explanation: {
          ne: [p("ह्यान्डसेकिङ साध्य: $\\sum \\deg(v) = 2|E| = 2 \\times 8 = 16$।")],
          en: [p("By Handshaking Lemma, sum $= 2|E| = 2(8) = 16$.")],
        },
      },
    },
  },

  // ── BBS / BBA Management & Finance (4 topics) ──────────────────────────────
  {
    parentCode: "bac-mgmt-core",
    code: "bac-mgmt-t1-financial-ratios-liquidity-roe",
    titleNe: "वित्तीय अनुपात विश्लेषण (Current Ratio, Debt-Equity, ROE, EPS)",
    titleEn: "Financial Ratio Analysis: Liquidity, Solvency & Profitability (ROE/EPS)",
    prefix: "Bachelor Mgmt 1: Financial Ratios",
    lessonNe: [
      table(
        ["अनुपात (Ratio)", "सूत्र", "आदर्श स्तर / अर्थ"],
        [
          [
            "**Current Ratio**",
            "$\\frac{\\text{Current Assets}}{\\text{Current Liabilities}}$",
            "अल्पकालीन ऋण तिर्ने क्षमता ($2:1$ मानक)",
          ],
          [
            "**Quick Ratio**",
            "$\\frac{\\text{CA} - \\text{Inventory} - \\text{Prepaid}}{\\text{CL}}$",
            "तत्काल नगद तरलता ($1:1$ मानक)",
          ],
          [
            "**ROE (Return on Equity)**",
            "$\\frac{\\text{Net Profit}}{\\text{Shareholders' Equity}} \\times 100\\%$",
            "सेयरधनीको लगानीमा प्राप्त प्रतिफल दर",
          ],
          [
            "**EPS**",
            "$\\frac{\\text{Net Profit} - \\text{Pref. Dividend}}{\\text{Equity Shares}}$",
            "प्रति सेयर कमाइ (NEPSE मूल्याङ्कन आधार)",
          ],
        ],
        "प्रमुख वित्तीय विश्लेषण अनुपातहरू",
      ),
    ],
    lessonEn: [
      p(
        "Assess any company's financial health systematically across **Liquidity** (Current/Quick), **Leverage** (Debt-to-Equity), **Efficiency** (Inventory Turnover), and **Profitability** (Net Profit Margin, ROE, EPS). Quick Ratio strips out illiquid inventory cleanly.",
      ),
    ],
    noteNe: [
      p(
        "**DuPont समीकरण:** $\\text{ROE} = \\text{Net Margin} \\times \\text{Asset Turnover} \\times \\text{Equity Multiplier}$ — मुनाफा, बिक्री गति र ऋण उपयोग ३ तर्फबाट ROE बुझाउँछ।",
      ),
    ],
    noteEn: [
      p(
        "P/E Ratio ($\\frac{\\text{Share Price}}{\\text{EPS}}$) signals how many years of current earnings investors pay per share.",
      ),
    ],
    exampleNe: [
      p(
        "Current Assets = रु. ४,००,०००, Stock = १,००,००० र Current Liabilities = २,००,००० भए Current र Quick Ratio निकाल्नुहोस्।",
      ),
      step(1, "$\\text{Current Ratio} = \\frac{4,00,000}{2,00,000} = 2.0$ ($2:1$)।"),
      step(2, "$\\text{Quick Ratio} = \\frac{4,00,000 - 1,00,000}{2,00,000} = 1.5$ ($1.5:1$)।"),
    ],
    exampleEn: [
      p(
        "Compute ROE if Net Income is Rs. $15\\text{ Lakhs}$ on Shareholders' Equity of Rs. $100\\text{ Lakhs}$.",
      ),
      step(1, "$\\text{ROE} = \\frac{15}{100} \\times 100\\% = 15\\%$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि Current Assets रु. $3,00,000$, Inventory रु. $60,000$ र Current Liabilities रु. $1,20,000$ भए **Quick Ratio (Liquid ratio)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Given Current Assets = Rs. $300,000$, Inventory = Rs. $60,000$, and Current Liabilities = Rs. $120,000$, calculate the **Quick Ratio**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 2,
        tolerance: 0.01,
        explanation: {
          ne: [p("$\\text{Quick Assets} = 300,000 - 60,000 = 240,000 \\implies 240,000 / 120,000 = 2$।")],
          en: [p("$(300,000 - 60,000) / 120,000 = 2.0$.")],
        },
      },
    },
  },
  {
    parentCode: "bac-mgmt-core",
    code: "bac-mgmt-t2-tvm-npv-irr-capital-budgeting",
    titleNe: "मुद्राको समय मूल्य (TVM), NPV, IRR र पुँजीगत बजेटिङ",
    titleEn: "Time Value of Money (PV/FV), NPV & Capital Budgeting",
    prefix: "Bachelor Mgmt 2: Time Value & NPV",
    lessonNe: [
      p(
        "आजको रु. १०० भोलिको रु. १०० भन्दा बढी मूल्यवान् हुन्छ किनकि लगानीबाट ब्याज कमाउन सकिन्छ (**मुद्राको समय मूल्य**):",
      ),
      m("PV = \\frac{FV}{(1 + r)^n}, \\qquad NPV = \\sum_{t=1}^{n} \\frac{CF_t}{(1 + k)^t} - CF_0"),
      p("**निर्णय नियम:** यदि **$NPV > 0$** (अथवा $IRR > \\text{पुँजी लागत } k$) भए परियोजना **स्वीकार्य** हुन्छ!"),
    ],
    lessonEn: [
      p(
        "**Present Value ($PV$)** discounts future cash flows cleanly by cost of capital $r$: accept any project with **Net Present Value $NPV > 0$** (increases firm wealth!) or **Internal Rate of Return ($IRR$)** exceeding hurdle rate $k$.",
      ),
    ],
    noteNe: [
      p(
        "**Rule of 72:** पैसा दोब्बर हुन लाग्ने अनुमानित वर्ष $= \\frac{72}{\\text{ब्याजदर }\\%}$ (जस्तै १२% ब्याजमा $\\approx 6$ वर्षमा दोब्बर!)।",
      ),
    ],
    noteEn: [
      p(
        "Remember **Rule of 72** for fast mental doubling time: at $9\\%$ return, money doubles roughly every $72/9 = 8$ years.",
      ),
    ],
    exampleNe: [
      p("१०% ब्याजदरमा १ वर्षपछि पाइने रु. १,१०० को आजको वर्तमान मूल्य ($PV$) कति हो ?"),
      step(1, "$PV = \\frac{1100}{(1 + 0.10)^1} = \\frac{1100}{1.1} = \\text{रु. } 1,000$।"),
    ],
    exampleEn: [
      p(
        "An initial outlay of Rs. $10,000$ generates Rs. $12,100$ after 2 years at $10\\%$ discount rate. Find $NPV$.",
      ),
      step(
        1,
        "$PV = \\frac{12,100}{1.10^2} = \\frac{12,100}{1.21} = \\text{Rs. } 10,000 \\implies NPV = 0$ (Break-even!).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "$10\\%$ छूट दर (Discount rate) मा आजको रु. $1,000$ लागतको परियोजनाले ठीक १ वर्षपछि रु. $1,320$ नगद दिन्छ भने खुद वर्तमान मूल्य (**NPV**, रु. मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A Rs. $1,000$ investment returns Rs. $1,320$ in $1$ year at a $10\\%$ discount rate. Compute **NPV** (in Rs.).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 200,
        tolerance: 0.5,
        unit: "Rs.",
        explanation: {
          ne: [p("$PV = \\frac{1320}{1.10} = 1,200 \\implies NPV = 1,200 - 1,000 = \\text{रु. } 200$।")],
          en: [p("$PV = 1320 / 1.10 = 1200 \\implies NPV = 1200 - 1000 = \\text{Rs. } 200$.")],
        },
      },
    },
  },
  {
    parentCode: "bac-mgmt-core",
    code: "bac-mgmt-t3-marketing-4ps-seo-digital-funnel",
    titleNe: "मार्केटिङ मिक्स (4Ps / 7Ps), STP रणनीति र डिजिटल SEO फनेल",
    titleEn: "Marketing Mix (4Ps/7Ps), STP Strategy & Digital Search Funnel",
    prefix: "Bachelor Mgmt 3: Marketing & Digital SEO",
    lessonNe: [
      p(
        "आधुनिक मार्केटिङमा **STP** (*Segmentation → Targeting → Positioning*) पछि **4Ps** (**Product, Price, Place, Promotion**; सेवा व्यवसायमा थप **People, Process, Physical Evidence = 7Ps**) प्रयोग गरिन्छ। डिजिटल मार्केटिङमा **Organic Search (SEO)** ले विज्ञापन बिना नै ग्राहकको समस्या समाधान गरेर दिगो विश्वास (Conversion funnel) निर्माण गर्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Pair **STP (Segmentation, Targeting, Positioning)** with **7Ps of Service Marketing** (`Product, Price, Place, Promotion, People, Process, Physical Evidence`) and **Digital Search Marketing**: high-value organic educational content answers exact learner queries to drive compound trust at near-zero acquisition cost.",
      ),
    ],
    noteNe: [
      p(
        "**B2C / EdTech SEO सुनौलो नियम:** 'हामी उत्कृष्ट छौँ' भन्ने विज्ञापनभन्दा विद्यार्थीले खोज्ने प्रश्नको **स्पष्ट, भरपर्दो र सरल समाधान** दिने पृष्ठ सधैँ गुगलको शीर्ष स्थानमा रहन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Compare **Bounce Rate / Engagement** vs **Vanity Traffic**: useful solved examples convert visitors into long-term returning users.",
      ),
    ],
    exampleNe: [
      p(
        "कुनै विश्वविद्यालय/ई–लर्निङ सेवाका लागि अतिरिक्त **३ Ps** (People, Process, Physical Evidence) को १–१ उदाहरण दिनुहोस्।",
      ),
      step(
        1,
        "**People:** दक्ष शिक्षक/सहायक टोली; **Process:** सजिलो अनलाइन साइन–अप र सिकाइ प्रवाह; **Physical Evidence:** सफा वेबसाइट UI, प्रमाणपत्र र नतिजा ड्यासबोर्ड।",
      ),
    ],
    exampleEn: [
      p("Contrast **Penetration Pricing** vs **Price Skimming** for new launches."),
      step(
        1,
        "**Penetration** enters low to capture mass share rapidly; **Skimming** launches high for early adopters then lowers over time.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("सेवा मार्केटिङ (Service Marketing) को **7Ps** मोडेलमा पारम्परिक 4Ps बाहेक थपिने ३ तत्वहरू कुन–कुन हुन् ?")],
      en: [p("Which three additional elements expand McCarthy's 4Ps into the 7Ps of Service Marketing?")],
      options: [
        opt("a", "Production, Profit, Tax", "Production, Profit, and Tax"),
        opt("b", "People, Process, Physical Evidence", "People, Process, and Physical Evidence"),
        opt("c", "Politics, Patent, Packaging", "Politics, Patent, and Packaging"),
        opt("d", "Print, Poster, Podcast", "Print, Poster, and Podcast"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "कर र नाफा 7Ps तत्व होइनन्।", en: "Not the 3 extended Ps." },
          c: { ne: "प्याकेजिङ वा राजनीति होइन।", en: "Incorrect trio." },
          d: { ne: "ती Promotion च्यानल मात्र हुन्।", en: "Those are promotional media." },
        }),
        explanation: {
          ne: [p("सेवाको गुणस्तर बुझाउन **People, Process, र Physical Evidence** तीन अतिरिक्त P का रूपमा राखिन्छ।")],
          en: [p("Booms & Bitner extended 4Ps with **People, Process, and Physical Evidence**.")],
        },
      },
    },
  },
  {
    parentCode: "bac-mgmt-core",
    code: "bac-mgmt-t4-correlation-regression-stats",
    titleNe: "सहसम्बन्ध गुणांक (Karl Pearson r) र समाश्रयण रेखा (Regression)",
    titleEn: "Karl Pearson Correlation Coefficient (r) & Linear Regression",
    prefix: "Bachelor Mgmt 4: Correlation & Regression",
    lessonNe: [
      p(
        "दुई चर $X$ र $Y$ बिचको रैखिक सम्बन्धको बल र दिशा **कार्ल पियर्सनको सहसम्बन्ध गुणांक ($-1 \\le r \\le +1$)** ले देखाउँछ, र एक चरबाट अर्को अनुमान गर्न **समाश्रयण रेखा (Regression)** प्रयोग हुन्छ:",
      ),
      m("r = \\sqrt{b_{yx} \\cdot b_{xy}}, \\qquad Y - \\bar{Y} = b_{yx}(X - \\bar{X})"),
    ],
    lessonEn: [
      p(
        "**Pearson's $r$** stays strictly inside **$[-1, +1]$** ($+1$ perfect positive linear relation, $-1$ perfect negative, $0$ zero linear relation). Both regression lines pass through mean centroid **$(\\bar{X}, \\bar{Y})$**, and $r$ is the geometric mean of slopes $b_{yx}$ and $b_{xy}$ (carrying their common sign!).",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Correlation ≠ Causation:** गर्मीमा आइसक्रिम बिक्री र पौडी दुर्घटना दुवै सँगै बढ्नुको कारण गर्मी मौसम हो, आइसक्रिमले दुर्घटना गराएको होइन!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Never confuse correlation ($r$) with causation—hidden confounding factors can move two variables together. Also $b_{yx}$ and $b_{xy}$ MUST share the exact same sign!",
      ),
    ],
    exampleNe: [
      p("यदि दुई समाश्रयण गुणांक $b_{yx} = 0.8$ र $b_{xy} = 0.45$ छन् भने सहसम्बन्ध गुणांक $r$ निकाल्नुहोस्।"),
      step(1, "$r = +\\sqrt{0.8 \\times 0.45} = \\sqrt{0.36} = +0.6$।"),
    ],
    exampleEn: [
      p("If regression lines are $4X - 5Y + 33 = 0$ and $20X - 9Y = 107$, where do they intersect?"),
      step(1, "Solving both gives the sample means $(\\bar{X}, \\bar{Y}) = (13, 17)$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि समाश्रयण गुणांकहरू $b_{yx} = 0.9$ र $b_{xy} = 0.4$ छन् भने कार्ल पियर्सनको सहसम्बन्ध गुणांक ($r$) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Given regression coefficients $b_{yx} = 0.9$ and $b_{xy} = 0.4$, calculate Pearson's correlation coefficient $r$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 0.6,
        tolerance: 0.01,
        explanation: {
          ne: [p("$r = \\sqrt{0.9 \\times 0.4} = \\sqrt{0.36} = 0.6$।")],
          en: [p("$r = +\\sqrt{0.9 \\times 0.4} = 0.6$.")],
        },
      },
    },
  },

  // ── Career, IELTS/PTE & Study Science (4 topics) ───────────────────────────
  {
    parentCode: "bac-career-core",
    code: "bac-career-t1-ielts-pte-band7-strategy",
    titleNe: "IELTS / PTE Band 7+ रणनीति: True/False/NG, Task 1 & 2",
    titleEn: "IELTS & PTE Band 7+ Playbook: Reading Traps & Task 1/2 Cohesion",
    prefix: "Career Skills 1: IELTS & PTE Strategy",
    lessonNe: [
      list([
        "**Reading (True / False / Not Given):** तथ्य पाठसँग ठ्याक्कै मिले **TRUE**; पाठले स्पष्ट विपरीत भने **FALSE**; पाठमा तुलना वा जानकारी नै नदिएको भए **NOT GIVEN** (आफ्नै बाहिरी ज्ञान कहिल्यै नथप्नुहोस्!)।",
        "**Writing Task 1 (Academic):** परिचयमा शीर्षक *Paraphrase* गर्नुहोस् + **Overview** अनुच्छेद अनिवार्य लेख्नुहोस् (प्रमुख प्रवृति/शिखर-न्यूनतम उल्लेख, आँकडा र निष्कर्ष बिना पनि!)।",
        "**Writing Task 2 (Essay, २५०+ शब्द):** स्पष्ट **Position (Thesis)**, प्रति अनुच्छेद १ कारण + ठोस उदाहरण (*PEEL: Point–Explain–Example–Link*), र स्वाभाविक **Cohesive devices**।",
      ]),
    ],
    lessonEn: [
      p(
        "Break past Band 6.5 to **7.5+** systematically: solve **TRUE / FALSE / NOT GIVEN** strictly from passage evidence (never external trivia), include a crisp trend **Overview** inside every Task 1 chart/process report, and build **Task 2** paragraphs using **PEEL** (*Point $\\to$ Explain $\\to$ Example $\\to$ Link*) without repeating memorised template clichés.",
      ),
    ],
    noteNe: [
      p(
        "**Task 1 मा राय (Opinion) कहिल्यै नलेख्नुहोस्** र **Task 2 कम्तीमा २५० शब्द** पूरा नगरे अङ्क घट्छ — Task 2 ले कुल Writing अङ्कको **दुई–तिहाइ (६७%)** भार बोक्छ!",
      ),
    ],
    noteEn: [
      p(
        "Write Task 2 carefully before rushing Task 1—Task 2 contributes **twice the score weight** of Task 1.",
      ),
    ],
    exampleNe: [
      p(
        "पाठ: *'Pokhara hosted 1.2 million tourists in 2024.'* कथन: *'More tourists visited Pokhara than Lumbini in 2024.'* — यो True, False वा Not Given के हो ?",
      ),
      step(
        1,
        "पाठमा लुम्बिनीको संख्या उल्लेख नै नगरिएकाले तुलना प्रमाणित वा अस्वीकार गर्न मिल्दैन $\\implies$ **NOT GIVEN**।",
      ),
    ],
    exampleEn: [
      p("Distinguish **FALSE** from **NOT GIVEN** in one sentence."),
      step(
        1,
        "**FALSE** directly contradicts a stated passage fact; **NOT GIVEN** lacks any passage information confirming or denying the claim.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "IELTS Reading मा पाठले कथनलाई सीधा पुष्टि पनि गर्दैन र सीधा खण्डन (विपरीत) पनि गर्दैन भने सही उत्तर के हुन्छ ?",
        ),
      ],
      en: [
        p(
          "In IELTS Reading, if a statement is neither confirmed nor contradicted anywhere in the passage, the correct answer is:",
        ),
      ],
      options: [
        opt("a", "TRUE", "TRUE"),
        opt("b", "FALSE", "FALSE"),
        opt("c", "NOT GIVEN", "NOT GIVEN"),
        opt("d", "NO OPINION", "CANNOT TELL"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "पाठमा स्पष्ट पुष्टि नभएसम्म TRUE हुँदैन।", en: "Requires direct textual confirmation." },
          b: {
            ne: "FALSE हुनको लागि पाठमा स्पष्ट विपरीत तथ्य हुनैपर्छ।",
            en: "FALSE requires direct contradiction.",
          },
          d: { ne: "आधिकारिक विकल्प सूचीमा 'NOT GIVEN' मात्र मानक छ।", en: "Official label is NOT GIVEN." },
        }),
        explanation: {
          ne: [p("जानकारी वा तुलना पाठमा अनुपस्थित हुँदा **NOT GIVEN** छानिन्छ।")],
          en: [p("**NOT GIVEN** covers absent information without guessing from world knowledge.")],
        },
      },
    },
  },
  {
    parentCode: "bac-career-core",
    code: "bac-career-t2-interviews-star-portfolio-remote",
    titleNe: "प्रभावकारी जागिर अन्तर्वार्ता (STAR विधि), LinkedIn र पोर्टफोलियो",
    titleEn: "Acing Job Interviews (STAR Method), Portfolios & Nepal/Remote Work",
    prefix: "Career Skills 2: Interviews & Portfolios",
    lessonNe: [
      p(
        "कलेजपछि नेपाल वा अन्तर्राष्ट्रिय रिमोट रोजगारमा छनोट हुन प्रमाणित सीप र **STAR अन्तर्वार्ता ढाँचा** अत्यन्त उपयोगी हुन्छ:",
      ),
      list([
        "**S (Situation):** कस्तो परिस्थिति/परियोजना थियो,",
        "**T (Task):** तपाईंको ठ्याक्कै जिम्मेवारी के थियो,",
        "**A (Action):** तपाईंले स्वयं के समाधान/प्रविधि अपनाउनुभयो (*'हामी'* होइन *'मैले'*!),",
        "**R (Result):** परिमाणात्मक नतिजा (*लोड समय ४०% घट्यो, २०० विद्यार्थी लाभान्वित भए*)।",
      ]),
    ],
    lessonEn: [
      p(
        "Replace vague resume buzzwords (`hardworking team player`) with measurable **Proof of Work** (deployed GitHub project, community tutoring metrics, accounting ledger template) and answer behavioral interview prompts cleanly in 90 seconds via **S-T-A-R (Situation $\\to$ Task $\\to$ Action $\\to$ Quantified Result)**.",
      ),
    ],
    noteNe: [
      p(
        "अन्तर्वार्तामा *'म काम सिकाउन सक्नुहुन्छ?'* भन्दा पहिले कम्पनीको वेबसाइट/उत्पादन अध्ययन गरी १ सुधार सुझाव तयार राख्दा उत्कृष्ट प्रभाव पर्छ!",
      ),
    ],
    noteEn: [
      p(
        "Keep a concise 2-sentence elevator answer ready for *'Tell me about yourself'*: Present role/study + top 1 project achievement + why this team.",
      ),
    ],
    exampleNe: [
      p("STAR विधिको कमजोर vs बलियो उत्तर तुलना गर्नुहोस्।"),
      step(
        1,
        "*कमजोर:* मैले सफ्टवेयर बनाएँ। *बलियो (STAR):* कलेज पुस्तकालयमा किताब खोज्न गाह्रो हुँदा मैले React/PostgreSQL मा खोज प्रणाली बनाएँ (**Action**), जसले पुस्तक खोजी समय ५ मिनेटबाट १० सेकेन्डमा झार्‍यो (**Result**)!",
      ),
    ],
    exampleEn: [
      p("What belongs in the **`A` (Action)** step of STAR interviews?"),
      step(
        1,
        "Your specific technical steps, decisions, and tools used—always phrased using `'I'` rather than vague `'we'`.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("व्यवहारिक जागिर अन्तर्वार्तामा प्रयोग हुने **STAR** ढाँचाको अन्त्यमा रहेको **`R`** अक्षरले के जनाउँछ ?")],
      en: [
        p("In the **STAR** behavioural interview framework, what does the final letter **`R`** stand for?"),
      ],
      options: [
        opt("a", "Salary Rate (तलब दर)", "Remuneration"),
        opt("b", "Result (मापनयोग्य परिणाम र प्रभाव)", "Result (measurable outcome & impact)"),
        opt("c", "Reference Letter", "Reference"),
        opt("d", "Resignation", "Resignation"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "तलब वार्ता प्रश्नको ढाँचाभित्र होइन।", en: "Salary is separate negotiation." },
          c: { ne: "सन्दर्भ पत्र CV सँग सम्बन्धित छ।", en: "References appear on CVs." },
          d: { ne: "गलत।", en: "Incorrect." },
        }),
        explanation: {
          ne: [
            p(
              "STAR = **Situation, Task, Action, Result** — जहाँ **`R`** ले तपाईंको कामबाट आएको ठोस परिणाम जनाउँछ।",
            ),
          ],
          en: [p("STAR = **Situation, Task, Action, Result**—closing with measurable impact.")],
        },
      },
    },
  },
  {
    parentCode: "bac-career-core",
    code: "bac-career-t3-academic-research-apa-plagiarism",
    titleNe: "स्नातक अनुसन्धान विधि, साहित्य समीक्षा र APA 7 उद्धरण (Plagiarism रोक्ने)",
    titleEn: "Academic Research Design, Literature Review & APA 7 Citations",
    prefix: "Career Skills 3: Research & APA Citations",
    lessonNe: [
      list([
        "**अनुसन्धान चरण:** विषय छनोट → साहित्य समीक्षा (Literature Review) → **अनुसन्धान प्रश्न / परिकल्पना (Hypothesis)** → नमुना छनोट (Random vs Stratified) र प्रश्नावली → तथ्याङ्क विश्लेषण → निष्कर्ष र उद्धरण।",
        "**APA 7 उद्धरण शैली:** पाठ भित्र `(Adhikari, 2024)` वा `(Adhikari & Thapa, 2024, p. 15)`; सन्दर्भ सूची वर्णानुक्रम (Alphabetical) मा: *लेखक (वर्ष). शीर्षक. प्रकाशक/DOI*।",
        "**Plagiarism (साहित्यिक चोरी) बचत:** अरूको विचार सधैँ आफ्नै शब्दमा **Paraphrase** गरी मूल लेखकको सन्दर्भ उद्धृत गर्नुहोस्!",
      ]),
    ],
    lessonEn: [
      p(
        "Strong Bachelor dissertations & project reports combine unbiased **probability sampling** (*Simple Random, Stratified*) with accurate **APA 7th Edition referencing** (`(Author, Year)` in-text + hanging-indent alphabetical Reference list). Always distinguish **Primary Data** (surveys/experiments you collect) from **Secondary Data** (NRB reports/journals).",
      ),
    ],
    noteNe: [
      p(
        "नमुना आकार सानो वा पक्षपाती भएमा (जस्तै सहरका मात्र विद्यार्थी सोधेर देशभरको निष्कर्ष निकाल्नु) अनुसन्धानमा **Sampling Bias** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**et al.** in APA 7 triggers immediately for works with **3 or more authors** (`(Sharma et al., 2023)` from the very first citation!).",
      ),
    ],
    exampleNe: [
      p("नेपाल राष्ट्र बैंकको वार्षिक प्रतिवेदन प्रयोग गर्दा यो कुन प्रकारको डेटा स्रोत हो — प्राथमिक कि द्वितीयक ?"),
      step(
        1,
        "अरू निकायले पहिल्यै सङ्कलन गरी प्रकाशित गरेको तथ्याङ्क भएकाले यो **द्वितीयक डेटा (Secondary Data)** हो (र अनिवार्य NRB उद्धृत गर्नुपर्छ)।",
      ),
    ],
    exampleEn: [
      p("Format a 3-author citation `(Rai, Karki, & Gurung, 2024)` under strict APA 7th Edition rules."),
      step(1, "3+ authors collapse from the first mention: **`(Rai et al., 2024)`**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("अर्काको लेख, कोड वा अनुसन्धान विचारलाई स्रोत नखुलाई आफ्नै भनी प्रस्तुत गर्ने गम्भीर शैक्षिक त्रुटिलाई के भनिन्छ ?"),
      ],
      en: [
        p(
          "Presenting another author's ideas, prose, or research findings as your own without proper citation is called:",
        ),
      ],
      options: [
        opt("a", "Peer Review", "Peer Review"),
        opt("b", "Plagiarism (साहित्यिक चोरी)", "Plagiarism"),
        opt("c", "Hypothesis Testing", "Hypothesis Testing"),
        opt("d", "Stratification", "Stratification"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Peer review विज्ञहरूद्वारा लेख गुणस्तर जाँच्ने प्रक्रिया हो।",
            en: "Peer review checks academic quality.",
          },
          c: { ne: "परिकल्पना परीक्षण सांख्यिकीय विधि हो।", en: "Hypothesis testing is statistical evaluation." },
          d: {
            ne: "Stratification नमुना समूह वर्गीकरण हो।",
            en: "Stratification partitions populations for sampling.",
          },
        }),
        explanation: {
          ne: [p("स्रोत उल्लेख नगरी अर्काको सामग्री कपी गर्नु **Plagiarism (साहित्यिक चोरी)** हो।")],
          en: [p("**Plagiarism** is uncredited copying or misrepresentation of someone else's work.")],
        },
      },
    },
  },
  {
    parentCode: "bac-career-core",
    code: "bac-career-t4-active-recall-spaced-repetition-study",
    titleNe: "वैज्ञानिक सिकाइ कला: Active Recall, Spaced Repetition र Feynman विधि",
    titleEn: "Science of Learning: Active Recall, Spaced Repetition & Feynman Technique",
    prefix: "Career Skills 4: Study Science & Memory",
    lessonNe: [
      p(
        "लामो समयसम्म पढेको कुरा नबिर्सन र कम घण्टामा धेरै सिक्न संज्ञानात्मक विज्ञान (Cognitive Science) का **४ प्रमाणित प्रविधि**:",
      ),
      list([
        "**१. Active Recall (सक्रिय स्मरण):** किताब हेरेर दोहोर्‍याई मात्र नपढ्नुहोस् — किताब बन्द गरेर खाली पानामा प्रश्न/सूत्र सम्झेर लेख्नुहोस् वा अभ्यास प्रश्न हल गर्नुहोस्!",
        "**२. Spaced Repetition (अन्तराल पुनरावृत्ति):** एबिंगहाउसको बिर्सने वक्र (*Forgetting Curve*) रोक्न **१ दिन → ३ दिन → ७ दिन → २१ दिन** को अन्तरालमा दोहोर्‍याउनुहोस्।",
        "**३. Feynman प्रविधि:** जटिल अवधारणालाई कक्षा ६ को भाइबहिनीलाई जस्तै सरल भाषा र उदाहरणमा बुझाउनुहोस् — जहाँ अड्किनुहुन्छ, त्यही भाग पुनः पढ्नुहोस्।",
        "**४. Pomodoro / निद्रा:** २५–५० मिनेट पूर्ण ध्यान + ७–८ घण्टा गहिरो निद्रा (निद्राले स्मृति स्थायी *Memory consolidation* गर्छ!)।",
      ]),
    ],
    lessonEn: [
      p(
        "Passive highlighting gives the illusion of mastery; **Active Recall** (self-testing before re-reading) and **Spaced Repetition** (reviewing at expanding intervals 1d $\\to$ 3d $\\to$ 7d $\\to$ 21d) triple long-term exam retention. Pair **Interleaving** (mixing problem types) with the **Feynman Technique** (explaining simply aloud) to spot hidden gaps immediately.",
      ),
    ],
    noteNe: [
      p(
        "परीक्षाको अघिल्लो रात मात्र जाग्राम बसेर रट्ने (*Cramming*) भन्दा दैनिक १ घण्टा सानो–सानो अन्तरालमा अभ्यास गर्दा दिमागमा स्थायी न्यूरल सम्बन्ध बन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Sleep is not lost study time—during deep & REM sleep, the brain consolidates newly studied concepts into long-term memory.",
      ),
    ],
    exampleNe: [
      p("फिजिक्स वा गणितको अध्याय पढेपछि १० मिनेटमा पक्का सम्झना जाँच्ने सर्वोत्तम अभ्यास के हो ?"),
      step(
        1,
        "पुस्तक बन्द गरी मुख्य सूत्र र १ उदाहरण बिना हेरी सेतो पानामा उतार्नुहोस्, अनि बल्ल पुस्तकसँग मिलाएर गल्ती सच्याउनुहोस् (**Active Recall + Feedback**)।",
      ),
    ],
    exampleEn: [
      p("Apply the 4-step **Feynman Technique** to master Newton's 3rd Law or SQL JOINs."),
      step(
        1,
        "Write concept name $\\to$ Explain in plain everyday words as if teaching a younger student $\\to$ Spot shaky steps & revisit source $\\to$ Simplify analogy cleanly.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "पुस्तक दोहोर्‍याई नहेरी दिमागबाट प्रश्नको उत्तर र सूत्र स्वयं सम्झेर परीक्षण गर्ने सबैभन्दा प्रभावकारी सिकाइ प्रविधि कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which evidence-backed study strategy boosts memory retention by testing yourself from memory *before* re-reading notes?",
        ),
      ],
      options: [
        opt("a", "केवल हाइलाइटरले रङ्गाउनु (Passive highlighting)", "Passive highlighting"),
        opt("b", "Active Recall (सक्रिय स्मरण अभ्यास)", "Active Recall (retrieval practice)"),
        opt("c", "परीक्षाको अघिल्लो रात मात्र नसुती पढ्नु", "All-night cramming without sleep"),
        opt("d", "अन्य काम गर्दै अडियो सुन्नु", "Multitasking distractions"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "हाइलाइट मात्र गर्दा पढिएको भान (Illusion) मात्र हुन्छ।",
            en: "Highlighting creates familiarity illusion with weak recall.",
          },
          c: {
            ne: "निद्रा नपुग्दा स्मृति स्थिरीकरण बिग्रन्छ।",
            en: "Sleep deprivation impairs memory consolidation.",
          },
          d: { ne: "ध्यान बाँडिँदा गहिरो सिकाइ हुँदैन।", en: "Task switching slashes comprehension." },
        }),
        explanation: {
          ne: [p("**Active Recall** ले मस्तिष्कमा सूचना खोज्ने न्यूरल मार्ग बलियो बनाई दीर्घकालीन स्मरण बढाउँछ।")],
          en: [
            p("**Active Recall** strengthens memory retrieval pathways far better than passive re-reading."),
          ],
        },
      },
    },
  },
];

/** Ensures the 8th program (`bachelor-career-skills`) and seeds all 14 Bachelor/Career topics. */
export async function seedBachelorCareerTrack(
  academics: AcademicsService,
  content: ContentService,
  people: StaffPool,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<SeeSyllabusResult> {
  const track = await ensureProgramTree(
    academics,
    people.admin,
    "bachelor-career-skills",
    "स्नातक र करिअर सीप (CSIT / BBS / Career)",
    "Bachelor & Career Skills (CSIT, BBS & Workplace)",
    "Open-2082",
    BACHELOR_CAREER_NODES,
    stats,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    track.curriculumId,
    track.nodes,
    [...BACHELOR_CAREER_TOPICS, ...BACHELOR_CAREER_WAVE10_TOPICS],
    stats,
    existingTitles,
  );
  return track;
}

# Stage 1: Strategic Foundation

**Status:** Draft v0.2, founder answers recorded in §11
**Date:** 2026-11-25
**Role of this document:** This is the first entry in the project's single source of truth. Later stages build on the decisions here and must say why if they change any of them.

> **How to read the facts here.** Statements about Nepal marked **[K]** come from general knowledge and should be re-checked against primary sources (NEB, MoEST, NRB, CBS/NSO, NTA) during Stage 1 research. Anything marked **[A]** is a working assumption. Cost figures are order-of-magnitude estimates meant to support decisions. They are not quotes.

---

## 1. Interpretation of the mission

You are not building a course website. You are building a **trusted, organised, curriculum-aligned study system** that gives a student anywhere in Nepal what a good tutor gives a student in Kathmandu:

1. a clear explanation,
2. the right practice,
3. honest feedback on what they still don't know,
4. a plan for what to do next.

Software delivers this, but **content quality and curriculum fit decide whether it works.** Most of the platform's value, cost and moat sits in the content and the question bank. The software is mostly well-understood engineering. So the main strategic risk is not technical. It is producing excellent Nepali-curriculum content at a sustainable cost, and getting students to come back.

**Where I push back on the brief:**

| Assumption in the brief                                 | My position                                                                                                                                                        |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Cover Classes 1–12, entrance, university and vocational | Launch with **one** segment. Breadth too early is the most common way EdTech dies. Content cost grows with every subject added; quality does not.                  |
| Build a full internal OS (CRM, finance, support, HR)    | Build only the learning core and content pipeline. **Buy or borrow** support, accounting and CRM until volume proves they need custom work.                        |
| Free for students                                       | Achievable for the core, because the _marginal_ cost per learner is tiny (§5). The hard part is funding the _fixed_ costs, which are content and people.           |
| A "world-class" UI is a differentiator                  | It is necessary, but it does not differentiate. Students choose platforms for **content they trust** and **exam results**. The UI's job is to stay out of the way. |
| Software first                                          | **Validate content first.** Pilot one chapter with real students using off-the-shelf tools before writing platform code (§9).                                      |

---

## 2. What the product should become

**One sentence:** _The place a Nepali student opens when they sit down to study, because it knows their syllabus, remembers where they stopped, and shows them what to do next._

**At launch** (one segment), the product is:

- **A syllabus-mapped library.** Every chapter of the official curriculum has a short explanation (video and/or text), concise notes, and worked examples.
- **A practice engine.** Verified questions per topic, instant explanations, past-paper-style mock exams.
- **A memory.** "Continue where you left off", weak topics, what to revise.
- **Low-bandwidth by design.** Small videos, text-first fallbacks, offline downloads.

**What it should not become:** a video dump, a social network, a gamified engagement machine, or an AI chatbot wrapper.

**Long term:** the same core (content model + practice engine + progress), extended segment by segment to 11–12, entrance prep, university, and later skills. It is one platform, not a collection of products.

---

## 3. The most important problems to solve for Nepali students

Ranked by impact and by how well a platform can actually solve them:

| #   | Problem                                                                           | Best solved by                                                 | Software's role                   |
| --- | --------------------------------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------- |
| 1   | **Not understanding the explanation given in class**                              | Excellent, short, bilingual explanations with local examples   | Delivery and search               |
| 2   | **No good practice and no feedback** (people memorise guide-book answers)         | A verified question bank with explained solutions              | Practice engine, mistake tracking |
| 3   | **Scattered, unreliable resources** (YouTube, PDFs, guide books, Facebook groups) | One complete, curriculum-mapped structure                      | Information architecture          |
| 4   | **Cost of tuition and coaching**                                                  | A free core that is good enough to replace part of the tuition | Pricing model                     |
| 5   | **Poor connectivity, data cost, low-end phones**                                  | Small media, offline downloads, light app                      | Architecture and media pipeline   |
| 6   | **Not knowing what to study, inconsistent habits**                                | Simple next-step guidance and spaced revision                  | Progress model and reminders      |
| 7   | **Exam anxiety, unfamiliarity with the paper format**                             | Realistic mock exams with model answers                        | Assessment                        |

Problems that are **not** mainly software problems: teacher quality in schools, motivation, parental pressure. Content tone, communication and school partnerships address these better than features do.

---

## 4. Essential systems (the smallest complete set)

```
                 ┌──────────────────────────────────────────┐
                 │        Student app (Android-first)       │
                 │  Library · Lesson · Practice · Progress  │
                 └──────────────────┬───────────────────────┘
                                    │
┌──────────────────────────── Core platform (one modular monolith) ─────────────────────────┐
│ 1 Identity & access   2 Academic/content model   3 Assessment & question bank             │
│ 4 Progress & learning record   5 Entitlements (free/paid/sponsored)   6 Notifications     │
└───────┬───────────────────────────┬───────────────────────────┬───────────────────────────┘
        │                           │                           │
┌───────▼────────┐        ┌─────────▼─────────┐       ┌─────────▼──────────┐
│ Studio (admin) │        │ Media pipeline    │       │ Payments (later)   │
│ content workflow│       │ BUY: video host + │       │ BUY: eSewa/Khalti/ │
│ review, publish │       │ CDN               │       │ Fonepay gateway    │
└────────────────┘        └───────────────────┘       └────────────────────┘
   BUY / borrow: support desk, accounting, analytics, email/SMS, error tracking
```

| System                                                         | Build or buy                                           | Why                                                                             |
| -------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------- |
| Academic and content model (flexible tree, reusable resources) | **Build**                                              | Core IP. Everything else depends on it.                                         |
| Question bank and practice engine                              | **Build**                                              | Core learning value. Off-the-shelf quiz tools don't fit the curriculum mapping. |
| Progress and learning record                                   | **Build**                                              | Needed for "continue", weak topics, revision.                                   |
| Studio (one admin app with role-based views)                   | **Build** (thin)                                       | Content workflow is specific to us. Everything else here stays minimal.         |
| Identity                                                       | **Buy/library** (managed auth or a mature framework)   | Commodity, and easy to get wrong for security.                                  |
| Video hosting, transcoding, CDN                                | **Buy**                                                | Solved problem. Building it would waste a small team.                           |
| Payments                                                       | **Buy** gateways, build a thin order/entitlement layer | Needed only once there is something paid.                                       |
| Support, accounting, CRM                                       | **Buy/SaaS**                                           | Not differentiating. Revisit at scale.                                          |

---

## 5. Combining high quality with near-zero student cost

### 5.1 The economic insight

- **Marginal cost per learner is very low.** It is mostly video bandwidth.
- **Fixed costs dominate:** content production, academic review, and the team.
- So the strategy is: **make the core free, keep marginal cost low through engineering, and fund fixed costs through parties who value the outcome more than an individual student can pay.**

### 5.2 Indicative cost per active learner [A]

Assumptions: an active learner streams ~8 hours of video per month at 360p–480p (≈0.2 GB/hour, so ≈1.6 GB/month), CDN at $0.005–0.015/GB, and a modest managed cloud setup.

| Monthly active learners | Video delivery / month | Platform infra / month | Total tech / month | Tech cost per learner |
| ----------------------- | ---------------------- | ---------------------- | ------------------ | --------------------- |
| 1,000                   | ~1.6 TB → $10–25       | $150–400               | **$200–450**       | $0.20–0.45            |
| 10,000                  | ~16 TB → $80–240       | $300–800               | **$400–1,000**     | $0.04–0.10            |
| 100,000                 | ~160 TB → $0.8–2.4k    | $1.5–4k                | **$2.5–6.5k**      | $0.025–0.065          |
| 1,000,000               | ~1.6 PB → $8–24k       | $10–30k                | **$20–55k**        | $0.02–0.055           |

Main levers that lower this cost: smaller encodes, text-first lessons, offline downloads (one fetch, many plays), avoiding per-minute-priced video vendors at scale, and keeping the monolith on modest hardware.

**For comparison, the big fixed costs [A]:**

- **Content for one segment** (e.g. SEE: ~7 subjects × ~15 chapters × ~5 lessons ≈ 500–700 lessons, plus ~8–12k verified questions) is a one-time NPR 2–8M depending on format and teacher rates, plus ongoing revision.
- **Team** (8–12 people at the start) is very likely the largest line item every year.

**The data cost students pay is the real price of "free".** One hour at 480p ≈ 250 MB. Design must respect this: a 240p/audio-only option, text-first notes, and Wi-Fi downloads.

### 5.3 Recommended revenue model (tested in Stage 2)

| Layer                                    | Who pays                                            | What they get                                                                                      | Fit with the mission                                        |
| ---------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| **Free core, forever**                   | Nobody                                              | All syllabus lessons, notes, topic practice, progress                                              | This is the mission                                         |
| **Schools (B2B2C)**                      | Private and community schools, per student per year | Teacher/class view of practice and progress, assignment of chapters, mock exams for their students | Strong. Schools already pay for guide books and test series |
| **Premium exam prep**                    | Students/parents, low price                         | Full mock exam series, ranked national mocks, detailed analytics, possibly live doubt sessions     | Good if the free core stays complete                        |
| **Sponsored access**                     | CSR, donors, provincial/local governments, I/NGOs   | Sponsored premium/school licences for public schools or districts                                  | Strong, but grant money is not a business model on its own  |
| **Later:** entrance prep, skills courses | Students                                            | Paid courses with higher willingness to pay                                                        | Cross-subsidises the free core                              |

**Do not build:** ads (they destroy trust and focus), dark-pattern subscriptions, paywalls in the middle of a chapter.

**Corporate structure question:** a for-profit company with a mission lock, or a company plus a non-profit arm, changes which grants you can receive. Decide early (§10).

---

## 6. Running efficiently with a small team

**Principle: the software runs the routine; people do judgement work (teaching, reviewing, talking to schools).**

Initial core team [A], 8–12 people:

| Function                 | People                                                                               | Notes                                                        |
| ------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| Product and engineering  | 3–4 (1 lead/full-stack, 1–2 full-stack, 1 mobile; design part-time or contract)      | A monolith keeps this small                                  |
| Academic lead            | 1                                                                                    | Owns curriculum mapping and the quality standard             |
| Content production       | 2–3 (video editor, content coordinator) + contract teachers paid per approved lesson | Teachers as contracted contributors, not staff               |
| Academic reviewers       | Contract, paid per reviewed item                                                     | A second pair of eyes for every lesson and question          |
| Growth and partnerships  | 1–2                                                                                  | Schools, social channels, community                          |
| Ops, finance and support | 1                                                                                    | SaaS helpdesk and accounting software; outsource bookkeeping |

**Ways to stay small:**

1. **One content workflow inside the Studio** (draft → review → approve → publish) replaces email, Drive folders and spreadsheets.
2. **Self-serve everything** for students: no manual enrolments, no manual access grants.
3. **Support deflection through quality:** most tickets in EdTech come from confusion and payment issues. Good UX and reliable payment verification remove them.
4. **One metrics view built from the production database.** No hand-made reports.
5. **Pay contributors per approved unit**, tracked automatically from the content workflow.

---

## 7. The most important research questions (Stage 1 work)

**Segment and demand**

1. What are the current annual SEE (Grade 10) and NEB Grade 12 candidate counts, by province, and the pass and grade distributions? [K: roughly 400–500k SEE candidates/year; verify]
2. How is the SEE/Grade 10 exam currently governed and scheduled, and are there pending curriculum or exam changes (e.g. under a new School Education Act)? A curriculum change right after launch would be costly.
3. What share of students in the target segment takes paid tuition, and what do families spend per month?

**Students and context**
4. Which devices, Android versions, storage and data plans do target students actually have? How often are phones shared with parents?
5. In which language do students prefer explanations, by subject? (Science and Maths are often studied in English-medium private schools and Nepali-medium community schools.)
6. When, where and for how long do they study on a phone?

**Competition**
7. What do existing players offer, at what price, and where are they weak? (Examples to assess [K]: MeroSchool, Kullabs, Ambition Guru, Midas eClass, Sajilo Sikshya, strong YouTube channels, guide-book publishers.) Where do students say they fail?

**Supply**
8. Can we recruit excellent teachers per subject as paid contributors, and at what rate per finished lesson?
9. Can we legally use past exam papers and the official curriculum structure? What is the copyright position on CDC textbooks?

**Commercial and legal**
10. Would schools pay for a teacher/class view, how much, and who decides?
11. Which payment gateways (eSewa, Khalti, Fonepay, ConnectIPS) offer merchant APIs with reliable server-side verification and webhooks, and on what terms? [K: all exist; API quality and onboarding vary]
12. What do the Individual Privacy Act 2075, the Children's Act 2075, the Electronic Transactions Act 2063 and IRD e-billing rules require of us, especially for minors' data? [K: names to verify; consult a Nepali lawyer]

**Method:** 25–30 student interviews (urban/rural, private/community, Nepali/English medium), 8–10 teachers, 8–10 parents, 5 school principals. Hands-on teardown of 5 competitors. A spreadsheet cost model. A device/network test on 3 representative low-end phones.

---

## 8. Initial architectural principles

1. **Content model first.** A flexible tree (`Program → Subject → Unit/Chapter → Topic`) with **resources referenced, not copied**. The same lesson or question can appear in many places. Curriculum versions are first-class.
2. **One modular monolith, one relational database (PostgreSQL), one admin app.** Clear module boundaries. No microservices until a real constraint forces them.
3. **Android-first, low-end-first.** Budget: works well on a ~2–3 GB RAM Android phone on a slow 3G/4G connection. Light initial payload, offline downloads, resumable media.
4. **Text and practice are first-class, not add-ons to video.** They are cheaper to produce, cheaper to deliver, and often better for learning.
5. **Buy commodity, build the core.** Video, auth primitives, payments, support and accounting are bought.
6. **The learning record is the asset.** Capture clean, structured attempt and progress events from day one, because they power personalisation and outcome measurement later. AI comes later, on top of this data, and never as a dependency for core features.
7. **Entitlements are separate from payments.** Access comes from a single entitlement record, whether its source is free, a purchase, a school licence or a sponsorship. This keeps the business model changeable without rewriting.
8. **Bilingual by design:** UI strings and content carry a language and can be paired (Nepali/English versions of the same lesson).
9. **Privacy by default, because many users are minors:** minimal data collection, parental-consent design, no selling or sharing of data, audit logs on admin actions.
10. **Measure learning, not usage.** Every metric gets a written definition and a single source.

---

## 9. Proposed execution sequence

| Step                                            | What                                                                                                                                                       | Output                                                                 | Indicative time      |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | -------------------- |
| **1. Stage 1 research**                         | Interviews, competitor teardown, cost model, legal scan, segment decision                                                                                  | Research brief + **segment decision**                                  | 3–4 weeks            |
| **1b. Content pilot, run in parallel, no code** | Produce **one chapter** of one subject end-to-end (video, notes, 40 questions) using unlisted video plus a form-based quiz. Test with 50–100 real students | Proof that the format works; real cost per lesson; quality standard v1 | 3–4 weeks            |
| **2. Product definition**                       | Users, jobs-to-be-done, priorities, essential/next/future/do-not-build list                                                                                | PRD v1                                                                 | 2 weeks              |
| **3. Product architecture**                     | Modules, roles, journeys, information architecture                                                                                                         | Architecture + journey maps                                            | 1–2 weeks            |
| **4. Technical architecture and data model**    | Stack choice, ERD, APIs, media, security                                                                                                                   | Tech blueprint + ADRs                                                  | 2 weeks              |
| **5. UX/UI**                                    | Design system, key-screen wireframes, prototype tested with students                                                                                       | Design system + tested prototype                                       | 3 weeks (overlaps 4) |
| **6. Ops systems**                              | Content workflow, SOPs, metrics definitions, tool choices                                                                                                  | Ops blueprint                                                          | 1–2 weeks (overlaps) |
| **7. Roadmap and standards**                    | Phased build plan, engineering standards                                                                                                                   | Roadmap + standards                                                    | 1 week               |
| **Build: MVP**                                  | Content model, Studio, student app, practice, progress, one complete segment                                                                               | Usable product with full syllabus coverage for the segment             | ~4–6 months [A]      |

Content production for the launch segment must start **as soon as the pilot proves the format**, well before the software is finished. Content, not code, will be on the critical path.

**Provisional segment recommendation:** **SEE (Grade 10)**, possibly with Grade 9 later.

- _For:_ one national curriculum, a large and highly motivated cohort, a narrow subject set, big impact on rural and community-school students, and a natural funnel into 11–12 and entrance prep.
- _Against:_ lower willingness to pay than entrance prep, and seasonal usage.
- _Alternative:_ **Grade 11–12 Science + engineering/medical entrance.** Higher revenue potential, but more competitive, more content, and higher content difficulty.

Research step 1 will confirm or overturn this choice.

---

## 10. Critical questions for the founders

These materially change the strategy. Everything else gets provisional assumptions.

1. **Team and capital:** Who is on the founding team (engineering, teaching, business)? What budget or runway do you have for the first 12–18 months?
2. **Content supply:** Do you already have teachers, existing content, or a subject-matter network? In which subjects or levels?
3. **Segment:** Do you have a strong reason to start somewhere other than SEE? For example a personal network in entrance coaching, existing school relationships, or funder interest.
4. **Structure and funding:** For-profit, non-profit, or hybrid? Are you open to grants, CSR and government partnerships, and do you already have any relationships?
5. **School channel:** Do you have access to schools, private or community, that could pilot with you?
6. **Timeline pressure:** Is there a date you must hit (an exam season, a funding milestone)? SEE exams fall around Chaitra (March–April) [K], so a launch 4–6 months earlier captures the revision season.

---

## 11. Founder answers (2026-11-25) and what they change

| Question           | Answer                                                                                                          |
| ------------------ | --------------------------------------------------------------------------------------------------------------- |
| Team and capital   | Solo founder, possibly a small team. Decent self-funding. **No compromise on building a world-class platform.** |
| Content supply     | A network of teachers and existing content; ready to recruit more                                               |
| Structure          | Undecided; wants a recommendation                                                                               |
| Schools and timing | No school access yet; no fixed deadline                                                                         |

### 11.1 What "world-class" means with a small, self-funded team

World-class does not mean wide. It means **one segment done better than anyone else**: every SEE chapter covered, every question checked, every screen fast on a cheap phone. Self-funding makes this discipline necessary, not optional. Each extra subject or feature uses up runway that should go to quality.

**Never compromise on:**

- content accuracy and explanation quality;
- performance on low-end phones and weak networks;
- reliability of progress data and payments;
- security of minors' data.

**Compromise freely on:**

- breadth (subjects, levels, features);
- custom internal tools (use SaaS);
- anything students don't directly feel.

**Key hires, in this order:**

1. ~~A senior full-stack tech lead~~: not needed as a hire. The founder is technical and leads engineering with Claude Code (see D-011).
2. **An academic lead** for SEE: owns curriculum mapping and the quality standard.
3. **A product designer**, on contract at first.
4. A content coordinator and video editor.

Teachers and reviewers are paid per approved unit.

**Indicative 12-month burn [A]:** a lean core of 4–6 people plus contract content and tools, roughly NPR 1–2.5 crore depending on salaries and content volume. To be refined in Stage 7.

### 11.2 Existing content: audit before reuse

Run the existing content through a quick audit before it shapes the plan:

- **Rights:** do you own it outright?
- **Curriculum fit:** does it match the current CDC/SEE syllabus?
- **Quality:** accuracy, clarity, audio quality.
- **Format:** length, file size, and whether it can be cut into topic-sized pieces.

Content that passes becomes pilot and launch material. Content that doesn't pass still shows the quality bar we must exceed.

### 11.3 Structure recommendation

**Start as a private limited company with the mission written into the charter. Add a non-profit arm only when a specific grant requires one.**

- Self-funding plus school (B2B) revenue fits a company best.
- Sponsors do not need a non-profit to work with us. CSR budgets and donors can buy **sponsored licences** (free access for a district or set of schools) as a normal service contract.
- Nepal's Industrial Enterprise Act reportedly requires certain medium and large industries to spend **1% of annual profit on CSR**. If confirmed, this is a natural funding source for sponsored access to community schools. [P, verify with a lawyer]
- NGO registration and donor reporting add overhead a solo founder should not carry yet.
- Confirm with a Nepali corporate lawyer, including the option of a not-for-profit company under the Companies Act 2063 for later.

### 11.4 Pilot without schools or a deadline

Without school partners, the March 2027 pilot shrinks to a **direct-to-student content pilot**:

- **When:** Jan–Mar 2027, the SEE revision season.
- **What:** use existing and new content for **one subject**: a chapter-wise question bank, 2–3 mock papers, and explained solutions.
- **How:** delivered through a simple web page/PWA or form-based quizzes.
- **Reach:** students recruited via Facebook, TikTok and YouTube, plus teachers in the network who share it with their own students.

**Purpose:** learning, not scale. It tells us which content formats students finish, where they fail, what one finished lesson really costs, and whether Nepali-first explanations land.

**At the same time:** start building school relationships, aiming for 5–10 community schools signed up for the 2027–28 academic year. A free teacher view is the offer.

The launch target stays the SEE 2084 revision season (Oct 2027–Mar 2028). With no deadline pressure, quality decides the date, not the calendar.

---

## Decision log

Decisions are kept in one place: [docs/decisions/decision-log.md](../decisions/decision-log.md).

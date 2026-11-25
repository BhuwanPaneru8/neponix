# Stage 2: Product Requirements (PRD v1)

**Status:** Draft v0.1, for founder review
**Date:** 2026-11-25
**Builds on:** [strategy/01](../strategy/01-stage1-strategic-foundation.md), [strategy/02](../strategy/02-stage1-research-findings.md), [decision log](../decisions/decision-log.md). Parked proposals in strategy/03 are **not** assumed here.

> **Confidence key:** **[V]** verified in several sources · **[P]** one or two sources · **[A]** assumption · **[?]** unknown. New decisions this document proposes are listed in §11 and recorded in the decision log as _Proposed_.

---

## 1. Product summary

**For** Grade 10 students preparing for SEE, especially in community schools and Nepali-medium classrooms,
**who** don't get clear explanations, good practice or honest feedback, and can't afford tuition,
**the product is** a free, syllabus-mapped study app
**that** explains each topic simply, gives practice in the **same formats as the real SEE paper**, shows students exactly what they got wrong and why, and tells them what to study next, all on a cheap phone with weak internet.

**Unlike** video-heavy coaching apps and scattered free notes, it is **practice-first, verified, and built for the students most at risk of failing.**

### 1.1 New evidence that shapes this PRD

| Finding                                                                                                                                                                                | Source                     | Consequence                                                                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Mathematics has by far the most non-graded students.** SEE 2081: 128,215 NG in maths, 80,672 in English, 79,271 in Science & Technology, 54,735 in Nepali, 53,186 in Social Studies. | [V] myRepublica, eKantipur | **Pilot subject: Compulsory Mathematics.** MVP subjects: Maths, Science & Technology, English.            |
| **A student who scores below 35% in a subject is non-graded (NG)** and must sit a supplementary exam                                                                                   | [V]                        | NG students form a distinct, urgent user group with a second deadline months after the main exam.         |
| **The SEE paper uses very short (VSAQ), short (SAQ) and long answer (LAQ) items** (NEB specification grid)                                                                             | [P] NEB IBS                | **Written answers dominate.** Multiple-choice-only practice would not prepare students for the real exam. |
| 512,421 total SEE participants in 2082; 430,667 regular                                                                                                                                | [V]                        | Market size confirmed.                                                                                    |
| Officials attribute poor results to a lack of subject teachers in remote districts                                                                                                     | [P] eKantipur              | Confirms the core problem: no access to a good explanation.                                               |

---

## 2. Users

### 2.1 Primary: students (Grade 10, SEE)

| Persona                                                 | Situation                                                                                                                                         | What they need most                                                                                 |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **Sita: rural community-school student** (core persona) | Nepali-medium; no maths or science teacher for part of the year; a shared family Android phone in the evenings; mobile data bought in small packs | Simple explanations in Nepali, practice she can do offline, and to know whether her answer is right |
| **Aayush: urban private-school student**                | English-medium; owns a phone; attends tuition; wants better grades                                                                                | Exam-format practice, mock tests, fixing weak topics quickly                                        |
| **Bikash: NG student facing the supplementary exam**    | Failed maths in SEE; results arrive in Baisakh/Jestha, supplementary exam a few months later; often discouraged                                   | A short, focused plan covering only what he needs to pass, plus encouragement                       |

**Secondary later:** Grade 9 students (foundation), Grade 12 re-takers (D-009 expansion).

### 2.2 Other roles

| Role                                  | Relationship to product                                           | In MVP?                                           |
| ------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------- |
| **Teacher (school)**                  | Recommends the app; later assigns practice and sees class results | Recommend only. Teacher view is _Important next_. |
| **Parent**                            | Often owns the phone; pays for tuition today; wants reassurance   | Informational only. Parent reports are _Future_.  |
| **Content author** (contract teacher) | Writes lessons, questions and solutions in the Studio             | Yes                                               |
| **Academic reviewer**                 | Verifies every item before publishing                             | Yes                                               |
| **Academic lead / admin**             | Owns curriculum structure, assigns work, approves, publishes      | Yes                                               |
| **Support / ops**                     | Answers questions, handles reported content errors                | Yes (minimal)                                     |
| **Founder / management**              | Needs a reliable overview of key metrics                          | Yes (one metrics view)                            |

---

## 3. Problems and jobs to be done

Ranked by importance to the core persona. "When… I want to… so I can…"

| #   | Job                                                                                                                                    | Today's workaround                                   | Product answer                                                            |
| --- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------- |
| J1  | When I don't understand a topic from class, I want a clear explanation in my language, so I can do the homework and the exam questions | Guide books, random YouTube videos, asking a friend  | A short lesson per topic, with worked examples                            |
| J2  | When I practise, I want to know whether my answer is right and **why**, so I stop repeating mistakes                                   | Guide-book answers with no reasoning                 | Step-by-step solutions; for written answers, the SEE-style marking scheme |
| J3  | When I sit down to study, I want to know **what to do next**, so I don't waste my limited phone time                                   | Nothing; random studying                             | "Continue", "Practise next", "Revise" on Home                             |
| J4  | When the exam is near, I want to practise **real SEE-style papers under time pressure**, so I'm not surprised                          | Old question collections and guide-book "model sets" | Mock exams in the official format, with model answers                     |
| J5  | When I have a weak area, I want to see it and fix it, so I pass every subject                                                          | Usually unaware until results                        | Weak-topic list based on practice results, with targeted practice         |
| J6  | When data or signal is poor, I want to keep studying, so a bad connection doesn't stop me                                              | Downloaded PDFs                                      | Offline lessons and practice sets; low-data media                         |
| J7  | When I fail a subject, I want a focused plan to pass the supplementary exam                                                            | Re-reading everything                                | "Pass plan" for NG students (_Important next_, see §6)                    |

---

## 4. Product principles

1. **Practice is the product; content serves it.** Every lesson leads to practice, and every practice result leads to a next step.
2. **Exam-true.** Practice and mocks mirror the official SEE specification grid: item types, marks and difficulty.
3. **Nothing stands between a student and learning.** No login wall, no paywall inside the core, no promotional clutter.
4. **Low-end first.** Every screen works on a cheap Android phone on a slow, intermittent connection.
5. **Trust is visible.** Every item shows that it was verified, and every item has a "Report a mistake" button.
6. **Honest progress.** Show what the student can do (topics mastered, mock scores), not vanity numbers (minutes watched, streak coins).

---

## 5. Core experience (summary; detailed journeys in Stage 3)

```
Open app ──► Pick subject (Grade 10 is preset) ──► Home
                                                    │
        ┌───────────────────┬──────────────────────┼──────────────────────┐
        ▼                   ▼                      ▼                      ▼
   Continue lesson    Practise next topic    Revise weak topics      Take a mock exam
        │                   │                      │                      │
        ▼                   ▼                      ▼                      ▼
  Lesson (text/video, Questions: auto-marked   Mixed practice from     Timed SEE-format paper
  worked examples,    (objective/numeric) or   weak and earlier        → objective parts auto-marked
  key points)         self-marked against a    topics                  → written parts self-marked
        │             marking scheme                                     against the marking scheme
        └──────────────► Result: what was wrong and why ──► Progress updated ──► Next step on Home
```

**Navigation (provisional, finalised in Stage 3):** four destinations: **Home · Subjects · Practice · Me**.

---

## 6. Requirements and priorities

Each capability was checked against the decision framework (what problem it solves, who benefits, whether it's needed now, the simplest reliable version, and its cost).

**Classes:**

- **E**: Essential now (MVP launch)
- **N**: Important next (after the core works reliably)
- **F**: Future opportunity
- **X**: Do not build

**Pilot** marks what the Jan–Mar 2027 pilot needs (D-008).

### 6.1 Student: access and setup

| ID   | Requirement                                                                                                                              | Class | Pilot | Notes                                                         |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----- | ----- | ------------------------------------------------------------- |
| S-01 | **Start learning without an account.** Progress is stored on the device.                                                                 | E     | ✓     | Removes the biggest drop-off point                            |
| S-02 | Create an account to save and sync progress across devices: phone number with OTP, or Google sign-in                                     | E     | –     | Method and SMS cost decided in Stage 4. Collect minimal data. |
| S-03 | When an account is created, the guest progress on that device merges into it                                                             | E     | –     |                                                               |
| S-04 | **Quick account switch / log out** on a shared phone, with no progress leaking between people                                            | E     | –     | Shared phones (D-006)                                         |
| S-05 | Onboarding: grade (Grade 10 preset), preferred explanation language (Nepali/English), optional school and district. **At most 3 steps.** | E     | ✓     | District supports equity reporting; optional                  |
| S-06 | Parental consent flow for under-16 account holders                                                                                       | E     | –     | Legal review pending (02 §3)                                  |
| S-07 | Multiple local profiles on one device                                                                                                    | N     | –     | Re-evaluate after interviews on device sharing                |

### 6.2 Student: learning content

| ID   | Requirement                                                                                                             | Class | Pilot            | Notes                                                                    |
| ---- | ----------------------------------------------------------------------------------------------------------------------- | ----- | ---------------- | ------------------------------------------------------------------------ |
| L-01 | Browse by **Subject → Unit/Chapter → Topic**, following the official CDC syllabus                                       | E     | ✓                |                                                                          |
| L-02 | Topic lesson: objective, explanation (**text-first**, with video where it genuinely helps), worked examples, key points | E     | ✓                |                                                                          |
| L-03 | **Bilingual content:** Nepali and English versions of the same lesson, switchable                                       | E     | ✓ (Nepali-first) | Subject terms shown in both languages                                    |
| L-04 | Correct rendering of maths and science notation mixed with Devanagari                                                   | E     | ✓                | Technical requirement for Stage 4                                        |
| L-05 | Video player: low-data default (240p/360p), speed control, resume position                                              | E     | ✓                | Video hosting is bought                                                  |
| L-06 | Chapter notes (key points) viewable and downloadable                                                                    | E     | ✓                |                                                                          |
| L-07 | **Offline:** download a chapter (text, notes, practice) for offline use                                                 | E     | ✓ (PDF)          |                                                                          |
| L-08 | Offline video download                                                                                                  | E     | –                | Depends on the Stage 4 mobile choice; app storage limits apply           |
| L-09 | Bookmark a lesson or question                                                                                           | N     | –                | Cheap, but not core                                                      |
| L-10 | Personal notes on lessons                                                                                               | F     | –                | Paper notebooks work; low value per cost                                 |
| L-11 | Search: topics and questions, in Nepali, English and Romanized Nepali                                                   | N     | –                | Browsing the syllabus covers the MVP; search adds value as content grows |

### 6.3 Student: practice and assessment (the core)

| ID   | Requirement                                                                                                                                                           | Class | Pilot | Notes                                                 |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ----- | ----------------------------------------------------- |
| P-01 | Topic and chapter practice sets drawn from a tagged question bank                                                                                                     | E     | ✓     |                                                       |
| P-02 | **Auto-marked items:** multiple choice, numeric answer (with tolerance and units), short exact answer                                                                 | E     | ✓     |                                                       |
| P-03 | **Self-marked written items (VSAQ/SAQ/LAQ):** the student writes on paper, then sees the model answer and **step-wise marking scheme** and marks each step themselves | E     | ✓     | Mirrors the real exam. Recorded as self-assessed.     |
| P-04 | Every item has a step-by-step explanation; MCQs explain why each wrong option is wrong                                                                                | E     | ✓     |                                                       |
| P-05 | **Mistake review:** all wrong or low-scored items, with explanations, and a "try again" set                                                                           | E     | ✓     |                                                       |
| P-06 | **Weak topics:** topics where recent performance is below a threshold, shown on Home                                                                                  | E     | –     | A simple rule, not AI. Thresholds are set in Stage 3. |
| P-07 | **Revision sets:** mixed practice from weak and previously studied topics, with spaced repetition                                                                     | E     | –     | Research-backed retrieval and spacing                 |
| P-08 | **Mock exams:** full SEE-format papers (official specification grid), timed, auto-marked plus self-marked parts, with a total score and grade estimate                | E     | ✓     | Grade estimate labelled clearly as an estimate        |
| P-09 | Past-paper practice, if legal rights allow (02 §9)                                                                                                                    | E     | –     | Pending legal review                                  |
| P-10 | "Pass plan" for NG students: a focused sequence for the supplementary exam                                                                                            | N     | –     | Strong mission fit; build after the core works        |
| P-11 | Photo upload of a written answer for teacher marking                                                                                                                  | F     | –     | Costly to staff; AI marking not reliable enough yet   |
| P-12 | Leaderboards, points, badges, coins                                                                                                                                   | X     | –     | Reward clicking, not learning                         |

### 6.4 Student: progress and guidance

| ID   | Requirement                                                                     | Class | Pilot     | Notes                                                      |
| ---- | ------------------------------------------------------------------------------- | ----- | --------- | ---------------------------------------------------------- |
| G-01 | **Home** answers: where did I stop, what next, what to revise, how am I doing   | E     | –         | Pilot uses a simple page                                   |
| G-02 | Progress per subject: topics studied, topics strong or weak, mock score history | E     | ✓ (basic) | No vanity metrics                                          |
| G-03 | Study reminders, opt-in, at a time the student chooses                          | N     | –         | Push notifications; SMS is too costly                      |
| G-04 | Simple study plan to exam day (topics per week)                                 | N     | –         |                                                            |
| G-05 | AI-personalised recommendations or AI tutor                                     | F     | –         | Only once verified content and learning data exist (01 §8) |

### 6.5 Student: trust and help

| ID   | Requirement                                                                      | Class | Pilot | Notes                                                         |
| ---- | -------------------------------------------------------------------------------- | ----- | ----- | ------------------------------------------------------------- |
| H-01 | **"Report a mistake"** on every lesson and question, routed to the academic lead | E     | ✓     | Protects trust; cheap                                         |
| H-02 | Help and contact: FAQ plus a contact channel (support tool or messaging app)     | E     | ✓     | Buy, don't build                                              |
| H-03 | "Ask a teacher about this question"                                              | N     | –     | Measure demand in the pilot through the contact channel first |
| H-04 | Community forum or chat                                                          | X     | –     | Moderation cost and child-safety risk                         |

### 6.6 Teachers and schools

| ID   | Requirement                                                                                             | Class | Notes                                                                             |
| ---- | ------------------------------------------------------------------------------------------------------- | ----- | --------------------------------------------------------------------------------- |
| T-01 | Teacher account: create a class, share a join code, assign practice sets, see class and student results | N     | The basis for school revenue (D-002). Design the data model for it now (Stage 4). |
| T-02 | School licence management, sponsored access                                                             | N     | Entitlement model ready from day one (D-005)                                      |
| T-03 | Parent progress reports (SMS or messaging app)                                                          | F     |                                                                                   |

### 6.7 Studio (internal content system)

| ID   | Requirement                                                                                                                                                           | Class | Pilot           | Notes                                                            |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | --------------- | ---------------------------------------------------------------- |
| C-01 | Manage the curriculum tree (Program → Subject → Unit/Chapter → Topic) with curriculum versions, plus **separate exam definitions** (specification grid per exam body) | E     | –               | D-007                                                            |
| C-02 | Author lessons and questions in a structured editor: maths notation, images, Nepali text, language pairs                                                              | E     | –               | Pilot uses documents and forms                                   |
| C-03 | Question metadata: subject, chapter, topic, item type, marks, difficulty, language, source/past-paper reference                                                       | E     | ✓ (spreadsheet) |                                                                  |
| C-04 | Workflow: **Draft → In review → Changes requested → Approved → Published → Archived**, with roles and history                                                         | E     | ✓ (manual)      | Two-person verification: the author can't approve their own item |
| C-05 | **Reuse without copying:** a question or lesson can appear in many sets or places and is edited once                                                                  | E     | –               |                                                                  |
| C-06 | Versioning: published items keep a history; fixes go through review; students see the latest                                                                          | E     | –               |                                                                  |
| C-07 | Mock exam builder that checks a paper against the specification grid (item types and marks per area)                                                                  | E     | –               |                                                                  |
| C-08 | Contributor records: who authored or reviewed what, and approved units per period, exportable for payment                                                             | E     | ✓ (spreadsheet) | Pay per approved unit                                            |
| C-09 | Media upload to the bought video host, with automatic processing                                                                                                      | E     | –               |                                                                  |
| C-10 | Error-report queue (from H-01) with status and resolution                                                                                                             | E     | ✓               |                                                                  |
| C-11 | Bulk import of questions from a spreadsheet                                                                                                                           | E     | –               | Moves pilot content in, speeds up authoring                      |
| C-12 | AI-assisted drafting of questions and explanations, always human-verified                                                                                             | N     | –               | Could cut content cost; never publishes unreviewed               |

### 6.8 Operations and management

| ID   | Requirement                                                             | Class | Notes                                                      |
| ---- | ----------------------------------------------------------------------- | ----- | ---------------------------------------------------------- |
| O-01 | User lookup: account status, devices, consent, support history link     | E     | Minimal admin; audited access                              |
| O-02 | **One metrics view** with the §8 metrics, computed from production data | E     | Every metric defined once                                  |
| O-03 | Role-based access for Studio and admin                                  | E     |                                                            |
| O-04 | Audit log of admin actions and personal-data access                     | E     |                                                            |
| O-05 | Support desk                                                            | E     | **Buy** (SaaS)                                             |
| O-06 | Payments, orders, refunds, reconciliation                               | N     | No paid product at launch. Khalti and eSewa first (02 §6). |
| O-07 | CRM and lead pipeline                                                   | N     | Spreadsheet or SaaS until school sales grow                |
| O-08 | Accounting and expenses                                                 | E     | **Buy** (local accounting software)                        |

### 6.9 Do not build (explicit)

Ads, leaderboards and coins, a social feed or forum, live classes, an AI chatbot tutor (for now), custom video infrastructure, a custom CRM or helpdesk, a native iOS app, a separate web app per department.

---

## 7. Non-functional requirements

Targets are for the MVP. Measurement method is set in Stage 4.

| Area                  | Requirement                                                                                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Reference device**  | Android phone with ~2 GB RAM and limited storage, Android version per interview data **[A: Android 9+]**                                                     |
| **Reference network** | Slow 3G/4G profile (≈1.5 Mbps down, ≈300 ms round trip, intermittent)                                                                                        |
| **Speed**             | Lesson or practice screen usable in **≤3 s** on reference device and network (cached: ≤1 s). Practice answer feedback ≤300 ms. Video starts in ≤3 s at 240p. |
| **Data use**          | A text lesson with images ≤300 KB. Video defaults to the lowest good-quality stream. Every download shows its size first.                                    |
| **App size**          | ≤20 MB installed, before downloaded content **[A]**                                                                                                          |
| **Offline**           | Downloaded chapters and practice work fully offline. Progress syncs automatically when back online, with no data loss.                                       |
| **Availability**      | 99.5% monthly for student-facing services. Planned maintenance outside study hours (avoid 5–10 pm Nepal time).                                               |
| **Data safety**       | Backups: data loss ≤1 hour (RPO), restore within ≤4 hours (RTO). Restore tested quarterly.                                                                   |
| **Accessibility**     | WCAG 2.2 AA for the web; screen-reader labels; minimum 16 px body text; works at 200% font scale                                                             |
| **Language**          | Nepali UI copy written by a person; Devanagari plus maths rendering; Nepali or English numerals per content item                                             |
| **Privacy**           | Minimal personal data; parental consent under 16; no third-party ad trackers; data stays out of logs                                                         |
| **Security**          | Per [engineering standards §9](../engineering/standards.md)                                                                                                  |

---

## 8. Success metrics

Each metric is defined once here. The metrics view (O-02) computes exactly these.

### 8.1 North-star metric

**Weekly Practising Learners (WPL):** distinct learners (accounts or guest devices) who complete **at least one practice set or mock exam of 5 or more items** in a Nepal-time week (Sunday–Saturday).

_Why:_ it counts learning activity, not visits or video views. It grows only if students find the product useful enough to practise.

### 8.2 Supporting metrics

| Area                   | Metric                         | Definition                                                                                                                                                    |
| ---------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Learning**           | Topic improvement              | For learners with 2 or more attempts on the same topic using _different_ items: average score of later attempts minus the first attempt, in percentage points |
|                        | Mock improvement               | Change in score between a learner's first and latest mock exam in the same subject                                                                            |
|                        | Mistake recovery               | % of items answered wrong that are later answered right on retry or in revision                                                                               |
|                        | Reported SEE outcome _(later)_ | Opt-in survey after results: grade per subject, compared with the learner's mock estimates                                                                    |
| **Engagement quality** | Practice ratio                 | Practice sets completed ÷ lessons opened (are students practising, not only reading?)                                                                         |
|                        | Week-4 retention               | % of new learners who are WPL in week 4 after their first visit                                                                                               |
| **Experience**         | Time to first practice         | Median time from first app open to first answered question (target ≤2 min)                                                                                    |
|                        | Playback failure rate          | Failed or abandoned-on-error video starts ÷ video start attempts (target <1%)                                                                                 |
|                        | Crash-free sessions            | Target ≥99.5%                                                                                                                                                 |
| **Content quality**    | Verified coverage              | % of syllabus topics with a published lesson plus ≥20 verified questions                                                                                      |
|                        | Error rate                     | Confirmed content errors per 1,000 published items per month; median fix time                                                                                 |
| **Efficiency**         | Cost per active learner        | Monthly tech plus support cost ÷ monthly active learners                                                                                                      |
|                        | Content unit cost              | Total content spend ÷ approved lessons and questions, per period                                                                                              |
| **Equity**             | Reach                          | Share of learners from community schools and outside the Kathmandu Valley (optional self-reported fields)                                                     |

**Guardrail:** no metric is optimised in a way that adds friction to learning, such as notification spam, forced logins or artificial streaks.

---

## 9. Release scope

| Release                 | When [A]                                                          | Scope                                                                                                                                                                                                                      |
| ----------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pilot**               | Jan–Mar 2027                                                      | Compulsory Maths only. Minimal-code delivery: web/PWA or form-based plus PDFs. Requirements marked **Pilot** in §6. Purpose: validate the formats (self-marking, Nepali-first explanations), real content cost, and usage. |
| **MVP (public launch)** | By the SEE 2084 revision season; quality decides the date (D-008) | All **E** requirements; subjects: **Compulsory Maths, Science & Technology, English**, with full syllabus coverage, verified question banks and SEE-format mocks                                                           |
| **Next**                | After MVP stability                                               | **N** requirements: teacher and class view, school licences, payments, NG pass plan, reminders, search, bookmarks; then Nepali and Social Studies; then Grade 9                                                            |

**MVP done when:**

- 100% of syllabus topics in the 3 subjects meet "verified coverage";
- at least 5 mock exams per subject exist;
- all non-functional targets are met on the reference device and network;
- the payment-free entitlement model is in place;
- the Studio workflow is used for all content.

---

## 10. Assumptions and open questions

| #   | Question                                                                              | Why it matters                                            | How we resolve it                                                       |
| --- | ------------------------------------------------------------------------------------- | --------------------------------------------------------- | ----------------------------------------------------------------------- |
| Q1  | Exact SEE 2083 specification grid per subject (item types, marks)                     | Mock exam and question-bank structure                     | Get the NEB specification grid PDFs (academic lead)                     |
| Q2  | Will students actually self-mark written answers honestly and usefully?               | P-03 is central                                           | **Pilot test.** Compare self-marks with teacher marks on a sample.      |
| Q3  | Default explanation language, Nepali or English, per subject                          | Content production cost (two languages doubles some work) | Interviews plus pilot                                                   |
| Q4  | How common are shared phones, and how do students switch between users?               | S-04 vs S-07                                              | Interviews                                                              |
| Q5  | Phone OTP vs Google sign-in: cost, reach, and how many students have a Google account | S-02                                                      | Stage 4 plus interviews                                                 |
| Q6  | Are past papers and CDC textbook material usable?                                     | P-09, content cost                                        | Lawyer                                                                  |
| Q7  | Android version and storage distribution of target students                           | Reference device, L-08                                    | Interviews, device survey in the pilot                                  |
| Q8  | Will the provincial SEE change formats within the MVP horizon?                        | C-01, C-07                                                | Policy watch; the model already separates exams from curriculum (D-007) |

---

## 11. Decisions this PRD proposes

| ID    | Decision                                                                                                                             |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------ |
| D-015 | Pilot subject is **Compulsory Mathematics** (highest NG count)                                                                       |
| D-016 | MVP subjects: **Compulsory Maths, Science & Technology, English**                                                                    |
| D-017 | Practice mirrors SEE item formats: objective items auto-marked; **written items self-marked against a step-wise marking scheme**     |
| D-018 | **Guest-first:** learning without an account; an account is needed only to save and sync                                             |
| D-019 | North-star metric: **Weekly Practising Learners**, with the §8 definitions as the single metric source                               |
| D-020 | MVP scope = all requirements classed **E** in §6; **N/F/X** classes as listed                                                        |
| D-021 | NG students preparing for the supplementary exam are a named persona; the "Pass plan" is the first _Important next_ learning feature |

## Sources

- [myRepublica: Mathematics records highest number of non-graded students](https://myrepublica.nagariknetwork.com/amp/news/mathematics-records-highest-number-of-non-graded-students-in-see-this-year-73-28.html)
- [eKantipur: SEE 2082, 146,507 students non-graded](https://ekantipur.com/Education/2026/05/11/en/see-2082-146507-students-in-non-graded-48-36.html)
- [Kathmandu Post: SEE results show underperformance (2024)](https://kathmandupost.com/national/2024/06/28/see-results-show-significant-student-underperformance)
- [NEB: SEE specification grid (IBS)](https://ibs.neb.gov.np/mod/resource/view.php?id=77)
- [Himalayan Times: SEE results 65.98% graded](https://thehimalayantimes.com/education/see-results-6598-pc-students-graded)

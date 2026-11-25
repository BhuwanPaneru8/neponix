# Stage 3: Product Architecture

**Status:** v1.0, Accepted (delegated, D-022)
**Date:** 2026-11-25
**Builds on:** [PRD v1](01-stage2-prd.md), [decision log](../decisions/decision-log.md)

This document turns the PRD into a product blueprint covering modules, roles and permissions, journeys, and the screen inventory. Requirement IDs (S-01, P-03, …) refer to PRD §6.

---

## 1. Modules

There is one platform, split into eight modules with clear ownership. Each module owns its own data, and other modules use it only through its interface (D-004).

| Module         | Responsibility                                                                                                              | Owns (data)                                                              | Key requirements                      |
| -------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------- |
| **identity**   | Guest and registered accounts, sessions, account linking, profile, consent                                                  | users, sessions, accounts, profiles, consents                            | S-01–S-06                             |
| **academics**  | Programs, curriculum versions, the subject → unit/chapter → topic tree, exam definitions and specification grids            | programs, curricula, nodes, exams, exam spec rows                        | L-01, C-01                            |
| **content**    | Lessons, questions and notes as versioned items; placement in the tree; editorial workflow; media references; error reports | items, item versions, placements, reviews, media assets, content reports | L-02–L-06, C-02–C-06, C-09–C-11, H-01 |
| **assessment** | Practice-set generation, mock papers, marking (auto and self), results                                                      | practice sets, mock papers, attempt sessions, responses                  | P-01–P-05, P-08, C-07                 |
| **learning**   | Lesson progress, topic mastery, weak topics, revision scheduling, "what next"                                               | lesson progress, topic mastery, review schedule                          | P-06, P-07, G-01, G-02                |
| **access**     | Entitlements: what a user may access and why (free, purchase, licence, sponsor)                                             | entitlements                                                             | D-005 (payments later plug in here)   |
| **sync**       | Offline content packs and idempotent upload of offline activity                                                             | content pack manifests, sync receipts                                    | L-07, L-08                            |
| **ops**        | Admin user lookup, audit log, metrics, contributor exports                                                                  | audit log, metric snapshots                                              | O-01–O-04, C-08                       |

**Dependency direction (no cycles):**

```
identity ◄── access ◄─┐
academics ◄── content ◄── assessment ◄── learning
                  ▲            ▲             ▲
                  └──── sync ──┴─────────────┘
ops reads from all modules through their read interfaces
```

Teachers and classes (T-01), payments (O-06) and notifications (G-03) are **Important next**. They will be added as new modules (`classes`, `payments`, `notifications`) without restructuring the existing ones.

## 2. Roles and permissions

| Capability                                       | Guest | Student | Author | Reviewer    | Academic admin | Support     | Owner       |
| ------------------------------------------------ | ----- | ------- | ------ | ----------- | -------------- | ----------- | ----------- |
| Browse published content, practise, mocks        | ✓     | ✓       | ✓      | ✓           | ✓              | ✓           | ✓           |
| Progress synced across devices                   | –     | ✓       | –      | –           | –              | –           | –           |
| Report a content mistake                         | ✓     | ✓       | ✓      | ✓           | ✓              | ✓           | ✓           |
| Create and edit draft items                      | –     | –       | own    | –           | ✓              | –           | ✓           |
| Submit for review                                | –     | –       | own    | –           | ✓              | –           | ✓           |
| Review: approve or request changes               | –     | –       | –      | **not own** | **not own**    | –           | **not own** |
| Publish, archive, edit curriculum tree and exams | –     | –       | –      | –           | ✓              | –           | ✓           |
| Handle content error reports                     | –     | –       | –      | ✓           | ✓              | –           | ✓           |
| Look up users, view support info                 | –     | –       | –      | –           | –              | ✓ (audited) | ✓ (audited) |
| Manage staff roles                               | –     | –       | –      | –           | –              | –           | ✓           |
| Metrics view, contributor export                 | –     | –       | –      | –           | ✓              | –           | ✓           |

**Rules:**

- **No one approves their own work,** not even the owner. This is the two-person verification rule (C-04).
- **Staff roles are additive** (a person can be both author and reviewer, but never review their own items).
- **Every permission is checked on the server.**
- **Every staff action and every access to personal data is written to the audit log.**

## 3. Content lifecycle

```
            submit             approve              publish
 Draft ──────────────► In review ──────► Approved ──────────► Published
   ▲                      │                                     │
   └─ changes requested ◄─┘                         new version │  archive
                                                   (Draft) ◄────┘─────────► Archived
```

- **Edits never change a published version in place.** Editing creates a new draft version, and students keep seeing the published version until the new one is published.
- **A fix to a published item** (for example after an error report) goes through the same review. An academic admin can use an _expedited review_ for an urgent correction, but it still needs a second person.
- **Placements reference the item, not a version.** Every place an item appears shows its latest published version. That is how reuse without copying works (C-05).

## 4. Key journeys

### J-A. First visit to first practice: ≤2 minutes (time-to-first-practice metric)

1. Open the app or site. A guest account is created silently.
2. Onboarding, 3 steps at most: language (Nepali/English) → subject(s) → optional school and district.
3. Home shows "Start with <first topic>", or "Try a quick practice" for students who already know the basics.
4. Lesson → "Check yourself" questions → result.

### J-B. Practice with written answers (P-03)

1. The student opens a practice set. Objective items are answered on screen and marked instantly.
2. For a written item, the screen shows "Write your answer on paper", then **"Show model answer"**.
3. The model answer and marking scheme appear step by step. The student ticks each step they got (for example 3 of 4 marks).
4. The result screen shows auto-marked and self-marked scores separately. Wrong or partial items go to **Mistakes**.

### J-C. Mock exam (P-08)

1. Choose a mock (official specification-grid format; shows the time limit and total marks).
2. Timed attempt. Students can leave and resume, and the timer is honest about elapsed time.
3. Submit. Objective parts are marked automatically, then a self-marking pass goes through the written parts against the scheme.
4. Result: total, a clearly labelled grade estimate, a breakdown by topic, and weak topics feeding into Revision.

### J-D. Offline study (L-07/L-08)

1. On a chapter, tap **Download (size shown)**. Text, notes, practice items and, in the Android app, optionally video are downloaded.
2. Without a connection, lessons and practice work as usual and attempts are stored on the device.
3. Back online, attempts sync in the background. **Nothing is lost, and nothing is counted twice.**

### J-E. Shared phone (S-04)

1. **Me → Switch account**: log out, keeping that account's progress safe on the server.
2. The next person signs in or starts as a new guest. Downloaded content packs are shared on the device, but progress is not.

### J-F. Content production (C-02–C-06)

1. The academic admin assigns topics to authors.
2. The author drafts a lesson and questions, previews them as a student would see them, then submits.
3. A reviewer checks each item against the quality checklist, then approves or requests changes with comments.
4. The admin publishes, either per item or as a batch per chapter. The change history is preserved.

### J-G. Error report (H-01, C-10)

1. A student taps "Report a mistake" and chooses a reason, with an optional note.
2. The report lands in the Studio queue, linked to the exact item version.
3. A reviewer confirms it, the author fixes it as a new draft, it is reviewed and published, and the report is closed. Fix time is measured.

## 5. Information architecture

### 5.1 Student app: four destinations

```
Home ─ Continue · Practise next · Revise weak topics · Mock exams
Subjects ─ Subject ─ Chapter ─ Topic ─ Lesson
                              └─ Practice (topic / chapter)
Practice ─ Mistakes · Revision · Mock exams · History
Me ─ Profile · Language · Downloads · Switch account / Sign in · Help · Privacy
```

### 5.2 Student screen inventory (MVP)

| #   | Screen                   | Purpose                                                             |
| --- | ------------------------ | ------------------------------------------------------------------- |
| 1   | Onboarding (3 steps)     | Language, subjects, optional school and district                    |
| 2   | Home                     | Next actions: continue, practise, revise, mock                      |
| 3   | Subjects                 | Pick a subject; progress per subject                                |
| 4   | Subject / Chapter list   | The syllabus tree with status per chapter                           |
| 5   | Topic / Lesson           | Learn: objective, explanation, examples, key points, check-yourself |
| 6   | Practice session         | Answer items (objective plus written self-mark)                     |
| 7   | Practice result          | Score, what was wrong and why, next step                            |
| 8   | Mistakes                 | Review and retry wrong items                                        |
| 9   | Revision                 | Spaced mixed practice                                               |
| 10  | Mock exams list          | Available papers, past scores                                       |
| 11  | Mock session             | Timed paper                                                         |
| 12  | Mock result              | Total, grade estimate, topic breakdown                              |
| 13  | Progress                 | Topics strong/weak, mock history                                    |
| 14  | Downloads                | Offline packs, sizes, delete                                        |
| 15  | Me / Settings            | Account, language, switch account, privacy                          |
| 16  | Sign in / Create account | Phone OTP or Google; guest progress merge; parental consent         |
| 17  | Report a mistake (sheet) | Reason plus note                                                    |
| 18  | Help                     | FAQ and contact                                                     |

Plus shared states on every screen: **loading, empty, offline, error**.

### 5.3 Studio screen inventory (MVP)

| #   | Screen                         | Purpose                                                                                              |
| --- | ------------------------------ | ---------------------------------------------------------------------------------------------------- |
| 1   | My work                        | The user's drafts, review requests and assigned topics                                               |
| 2   | Curriculum tree                | Manage programs, curriculum versions and nodes; coverage status per topic                            |
| 3   | Item editor                    | Lesson or question editor (blocks, maths, images, language versions, metadata), plus student preview |
| 4   | Review queue and review screen | Checklist, diff from the previous version, approve or request changes                                |
| 5   | Publish                        | Publish approved items per item or per chapter                                                       |
| 6   | Question bank                  | Search and filter by tags, status and usage                                                          |
| 7   | Mock paper builder             | Assemble a paper and validate it against the specification grid                                      |
| 8   | Exams and specification grids  | Define exam bodies and formats (D-007)                                                               |
| 9   | Import                         | Bulk import questions from a spreadsheet                                                             |
| 10  | Error reports                  | Queue and resolution                                                                                 |
| 11  | Media                          | Upload video and images; processing status                                                           |
| 12  | Users (support)                | Lookup, status, consent (audited)                                                                    |
| 13  | Staff and roles                | Owner only                                                                                           |
| 14  | Metrics                        | PRD §8 metrics                                                                                       |
| 15  | Contributor export             | Approved units per person per period                                                                 |

## 6. Cross-cutting product rules

- **Language:** every user-facing string and content item has a Nepali and an English form. The student's choice applies everywhere, and an item missing a translation falls back visibly ("English only").
- **Dates:** shown in Bikram Sambat by default, with AD available; stored in UTC.
- **Numbers:** Devanagari or Western numerals follow the content item and the UI language.
- **Honesty:** self-marked scores are always labelled as self-marked, and grade estimates are always labelled as estimates.
- **No dark patterns:** no fake urgency, no forced sign-in to continue, no notification nagging.

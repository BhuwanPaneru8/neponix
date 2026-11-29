# Benchmark: NoteSwift (public repositories)

**Status:** Accepted as input (D-074). **Date:** 2026-11-30. **Author:** Claude (delegated team, D-022).

NoteSwift is a Nepali e-learning company. We read its five public repositories under `github.com/NoteSwiftNepal` to learn what it offers and how it is built. The goal is to adopt what helps students and avoid what doesn't. We **take ideas, never code**. Their repositories don't state a licence we can rely on, and ours is AGPL-3.0 (D-065).

Everything below comes from reading the code at the commits cloned on 2026-11-30. Their backend and mobile app are private. Statements about those come only from comments and API calls in the public code, and are marked "(inferred)".

## 1. What they have

| Repository | What it is | State |
|---|---|---|
| `Noteswift-student-web` | Next.js student web app: about 40 screens, 258 TS files | Live against the real backend (`NEXT_PUBLIC_API_URL`); ported from the mobile app |
| `noteswift-admin` | Next.js admin: courses, users, teachers, schools, orders, revenue, discount codes, promo banners, notifications, audit log, a full sales CRM, AI flows (Genkit and Google AI) for tagging, insights and recommendations | Live |
| `Noteswift-home` | Next.js marketing site in two languages: courses, tracks, blog, careers, events, impact, team, school partnership | Content stored as TS files in the repo |
| `noteswift-schools` | School dashboard: attendance, timetable, assignments, at-risk analytics, leave applications, parent messages | **Prototype on mock data** (`VITE_USE_MOCKS`, `src/mocks/mock-data.ts`) |
| `noteswift-parents` | Parent app: progress, attendance, payments, messages, career guidance | **Prototype on mock data** |

**Student product model (inferred from the types and endpoints):**
- A paid **course** (SEE, +2, Bachelor, CTEVT) holds subjects, and subjects hold modules.
- A module holds **video lectures, PDF notes, DPP (daily practice problem) PDFs and solution PDFs**, plus a **mind map**.
- Access comes from enrolment, a time-limited **trial** or a CRM grant. Payment is through **Fonepay**, verified on the server.
- Other features:
  - **live classes** (LiveKit) with recordings;
  - **direct chat with teachers** over a socket;
  - **doubts and a community Q&A board**;
  - **AI chat, doubt solver and question generator**;
  - **timed tests** (MCQ, or subjective answered with a photo and graded by a teacher), with attempts and ranks;
  - **streaks** with seven flame tiers and confetti;
  - bookmarks, history, downloads (encrypted on mobile);
  - notifications, a **parent link**, and **QR sign-in** from the phone.
- Data lives in MongoDB/Mongoose (inferred from `_id` and the subdocument comments).

## 2. What they do well (worth learning from)

1. **Everything for a chapter sits in one place.** Videos, notes, practice and solutions are together, which matches our class-hub direction (D-072).
2. **A daily habit loop.** DPP sets and streaks give students a reason to come back every day.
3. **Teachers are present.** Live classes, teacher chat and doubt answering are their strongest promise to paying students.
4. **Teacher-graded subjective answers.** A photo of a handwritten answer, graded by a teacher, fits how SEE is actually examined: long written answers.
5. **The commercial machinery is real.** Server-side checkout quotes, Fonepay verification, trials, temporary access and an audit log.
6. **Careful porting discipline.** Comments record which backend controller confirmed each type.

## 3. What we must not copy

1. **Five separate front-end apps** that repeat the same UI stack. Our charter (§6) forbids duplicated apps. One modular monolith and one design system serve every role.
2. **Two of the five apps run on invented data.** Our charter allows no fake data or buttons.
3. **No automated tests** in any of the five repositories (0 test files out of 682 TS files). We have 219 unit and integration tests plus end-to-end and accessibility tests, and every change brings its own.
4. **Content as PDFs and long videos.** These are heavy on a weak connection, impossible to search, and have no versions or review trail. Our content is structured, versioned and reviewed (D-031), and it reads well on a 2G connection.
5. **Fragile data identity.** Code comments warn that array positions are not stable keys, and that the signing endpoint "can only ever sign the FIRST item". We use UUIDs, foreign keys and version references (D-027).
6. **Pressure mechanics.** Ranks, seven streak tiers and confetti. The charter (Part D) says analytics serve learning, not anxiety.
7. **Open chat and community boards for minors without visible moderation.** Child protection (Part N) comes first.
8. **AI in the admin for "insights" and "recommendations"** without grounding or evaluation. The charter (Part J) requires AI to be grounded, labelled and tested.
9. **A sales CRM built into the product.** The charter (Part G) says not to rebuild tools that already exist elsewhere.

## 4. Verdict: what Neponix builds, and when

Each idea is classified with the charter's P0–P3 scale. "Ours" means how we would do it better.

| Idea seen at NoteSwift | Class | Ours |
|---|---|---|
| Chapter resources (notes, formula sheet, solutions, past papers) inside the class hub | **P0** | Structured notes and formula sheets in the block editor, searchable, bilingual and reviewed. Past papers and model sets as practice, not PDFs. Shown under each chapter and in `/classes/:code`. |
| Daily practice set (their DPP) | **P0** | "Today's practice": 5–10 questions chosen from due revision, weak topics and the next chapter. Built from our mastery and spaced-revision engine (D-063), so it is personal rather than the same PDF for everyone. |
| Bookmarks ("Saved") | **P1** | Save a topic, question or note. Stored on the device, and synced for account holders. |
| Study streak | **P1** | Honest and gentle: a day counts only when real practice or reading happened (not time spent). A weekly goal instead of a streak that resets to zero. No tiers or confetti. |
| Teacher-set timed tests for a class | **P1** | Extends classrooms (D-059). A teacher schedules a mock or chapter test for their class with an opening window. Uses our robust mock runner (D-069). |
| Subjective answers graded by a teacher (photo upload) | **P2** | After classrooms have real teachers. Needs safe image handling (D-044) and a marking rubric per question. |
| Guardian view of progress | **P2** | Part of the main app, not a separate one. A read-only link the learner chooses to share, built after guardian consent is verified (needs the SMS gateway). |
| School dashboard | **P2** | Inside Studio, on real classroom data only. |
| Short recorded explanations (video) | **P2** | After the video host (D-028). Short (under 5 minutes), adaptive quality, captions, attached to a topic. |
| AI doubt help | **P2** | Answers grounded only in our reviewed content, clearly labelled, tested against known questions, with a cost cap per learner (Part J). Core learning never depends on it. |
| Ask a teacher (moderated doubts) | **P2** | Asynchronous and moderated: no open DMs between adults and minors. |
| Payments, trials, discount codes | **P2** | Only when a premium offer exists. Server-side entitlements, eSewa, Khalti or Fonepay, idempotent (Part K). The core stays free. |
| QR sign-in to the web from the phone | **P2** | Useful once accounts are common. |
| Live classes | **P3 (for now)** | Costly, heavy on bandwidth and hard to moderate. Revisit with partner schools. |
| Open community board, ranks and leaderboards | **P3** | Against Part D and Part N. |
| Built-in CRM, promo banners, admin "AI insights" | **P3** | Use existing tools; no ungrounded AI. |
| Marketing pages without real substance (careers, events, impact, team) | **P3** | Only real pages (Part A). A blog may come later with real articles for SEO. |

## 5. Build order that follows from this

1. ✅ **Chapter resources (P0), built as the chapter page (D-075).** This is the biggest gap against NoteSwift and the founder's grade-wise goal. Notes and worked examples already exist as content (`note` items with `note` and `example` placements). What is missing is a chapter-level **Resources** view that gathers notes, formula sheets, examples and model questions for each chapter. It should be listed in the class hub and on each chapter, with a "formula sheet" marking for notes.
2. **Today's practice (P0).** Uses what we already have (mastery, revision, practice checking).
3. **Saved items and the honest weekly goal (P1).**
4. **Teacher-scheduled class tests (P1).**
5. Then the existing roadmap: hosting, the real content pipeline and Android (TWA).

**Where Neponix already leads:**
- free, open public pages with SEO;
- bilingual Nepali and English with correct typography;
- verified, versioned and reviewed content;
- practice that checks answers on the server and explains them;
- mocks that survive closing the app;
- offline chapter packs;
- privacy by default for minors, with data export and deletion;
- accessibility tested in CI;
- one codebase.

The gap is breadth of resources and daily habit, and that is what steps 1–3 close.

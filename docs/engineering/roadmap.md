# Build Roadmap

**Status:** v1.0, Accepted (delegated, D-022)
**Date:** 2026-11-25
**Builds on:** [PRD](../product/01-stage2-prd.md), [product architecture](../product/02-stage3-product-architecture.md), [technical architecture](../architecture/01-stage4-technical-architecture.md)

The roadmap builds the MVP (all **E** requirements, D-020) in vertical milestones. Each milestone ends with working, tested, deployable software. Durations are estimates [A] for the founder plus Claude Code.

| Milestone                                    | Outcome                                                                                                                                                                                                             | Main requirements                 | Estimate               |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ---------------------- |
| **M0 Foundation**                            | Monorepo, API skeleton with health check, both apps booting, shared contracts, database migrations wired up, CI                                                                                                     | Engineering standards             | **Done in this setup** |
| **M1 Academic and content core + Studio v1** | Staff can build the SEE maths tree, author lessons and questions in a block editor with maths, run the review workflow, publish, and bulk import                                                                    | C-01–C-06, C-08, C-11, O-03, O-04 | 3–4 weeks              |
| **M2 Student learning v1**                   | Guest access, onboarding, browse the syllabus, read lessons (shared block renderer, KaTeX, bilingual), video playback. Student components on the design system (tokens done in M1, D-040). Playwright end-to-end tests and the bundle budget in CI.   | S-01, S-05, L-01–L-06, H-01, H-02 | 3 weeks                |
| **M3 Practice engine**                       | Practice sets, auto-marking, written self-marking against schemes, results, mistakes, retry                                                                                                                         | P-01–P-05                         | 2–3 weeks              |
| **M4 Progress, revision and mocks**          | Topic mastery, weak topics, spaced revision, mock builder (spec-grid validation) and timed mocks, Home "what next", progress screen                                                                                 | P-06–P-08, C-07, G-01, G-02       | 3 weeks                |
| **M5 Offline + Android**                     | Content packs, IndexedDB store, sync endpoint, Capacitor Android app with offline video downloads, Downloads screen                                                                                                 | L-07, L-08                        | 3 weeks                |
| **M6 Accounts, ops and hardening**           | Phone OTP and Google sign-in with guest merge, parental consent, account switching, admin user lookup, metrics view, error-report queue, security review, performance on the reference device, staging → production | S-02–S-04, S-06, O-01, O-02, C-10 | 3 weeks                |
| **Beta**                                     | Public beta with Compulsory Maths fully published; Science and English content filling in                                                                                                                           | –                                 | –                      |

**Order rationale:**

- **M1 comes first** because content production is the critical path: the academic team needs the Studio as early as possible.
- **Practice (M3) comes before offline (M5)** because offline only matters once there is something worth downloading.
- **Accounts (M6) come late** because guest-first (D-018) means students can use everything before sign-in exists.

**Running in parallel, outside the software:**

- the Jan–Mar 2027 maths pilot (minimal code, D-008);
- hiring the academic lead (D-011);
- the content audit (D-012);
- a lawyer for privacy, contributor IP and past papers.

If M1–M3 are ready by February 2027, the pilot may use the real platform instead of forms. That is a bonus, not a dependency.

## M1 progress

| Slice | Status |
|---|---|
| 1. Core database schema (identity, academics, content, audit) + migrations, with database-enforced integrity rules | ✅ Done |
| 2. Academics API: programs, curriculum versions, syllabus tree (create, edit, move, delete), exams and spec grids, audited | ✅ Done |
| 3. Content workflow rules (state machine, two-person verification) | ✅ Done (domain logic; API in slice 5) |
| 4. Staff sign-in (Better Auth) and role guard wiring | ✅ Done, **needs senior human security review** before production (see security reviews) |
| 5. Content API: items, versions, placements, review queue, review, publish, archive, corrections | ✅ Done |
| 6. Studio UI: sign-in, curriculum tree, block editor with KaTeX preview, answer and marking-scheme editors, placements, review queue, review, publish, corrections, archive | ✅ Done, verified end to end in a browser. Not yet in the UI: exam spec-grid editor, media upload, change-password screen. |
| 7. Bulk import (C-11), contributor export (C-08), image upload (C-09), exam spec-grid editor, change password; design system (D-040) and Studio redesign (D-041) | ✅ Done, verified end to end in a browser. **Needs senior human security review** (SR-3, SR-4). |

**M1 is complete.** Not in M1 by design: video upload waits for the video host (ADR-0002).

## M2 progress

| Slice | Status |
|---|---|
| 1. Public learning API (catalog, outline with counts, topic pages, ETag caching) and anonymous mistake reports (H-01) | ✅ Done |
| 2. Student app: onboarding in 3 steps (S-05), Home with “continue/start here”, Subjects, syllabus with progress, topic pages with lessons, worked examples and printable notes (L-01–L-04, L-06), bilingual UI with Nepali numerals, Me, Help (H-02), offline banner, light/dark | ✅ Done, verified on a phone-sized screen. Needs senior human review (SR-5). |
| 3. Bundle budget enforced in the build (D-047) | ✅ Done (119 KB of 150 KB) |
| 4. Playwright end-to-end tests in CI with accessibility gates (D-052); installable PWA with offline copies of opened pages (D-050); brand mark and subject identity (D-051) | ✅ Done |
| 5. Video playback (L-05) | Blocked on the video host (ADR-0002) |

**M2 is complete except video playback**, which waits for the video host.

## M3 progress

| Slice | Status |
|---|---|
| 1. Practice API: topic and chapter sets (P-01), server-side marking with keys revealed only after an answer (P-02, P-04), retry by item | ✅ Done |
| 2. Practice session in focus mode: multiple choice with “why it's wrong”, numeric and short answers (Nepali digits accepted), written answers self-marked against the scheme (P-03) | ✅ Done |
| 3. Results (auto-marked and self-marked kept apart), mistakes list and “try again” sets (P-05), practice history; attempts stored on the device with UUIDv7 ids for later sync | ✅ Done, verified on a phone-sized screen and in end-to-end tests |

**M3 is complete.** Responses reach the server with accounts and sync (M6). Next: **M4, progress, revision and mocks** (topic mastery, weak topics, spaced revision, mock builder and timed mocks).

## M4 progress

| Slice | Status |
|---|---|
| 1. Mastery engine (`@elearning/contracts/mastery`), spaced revision endpoint (`GET /v1/practice/revision`), student Progress screen (`/progress`), Home & Practice revision cards, subject mastery badges, `table` content block & `0.5`-mark SEE rubrics | ✅ Done |
| 2. Studio mock paper builder with SEE spec-grid validation (C-07), `mock_papers` migration (`0002_mock_papers`), atomic key-withheld mock submission API, and timed student mock runner with SEE grade estimate & topic breakdown (P-08) | ✅ Done |

**M4 is complete.**

## Stabilisation (2026-11-28)

Work done outside the planned sequence (learner accounts and sync, staff governance, classrooms, ops, BS calendar, offline packs) was reviewed and hardened. Decisions D-056 to D-063; security reviews SR-6 to SR-9.

| Status | Item |
|---|---|
| ✅ Implemented | Learner data export and account deletion (D-066); Mastery and revision; mocks; offline chapter packs; optional learner accounts with a consent gate; cloud sync; staff governance; audit log page; mistake-report triage page; classrooms with program-scoped roster stats (D-114) and scheduled test windows (`opensAt`, D-106); platform notices; BS dates; honest weekly learning goal (D-113) |
| ⚠️ Partial | Guardian consent is declared, not verified (needs the SMS gateway); BS table verified only at year starts |
| ⚠️ Partial | Public website (D-067): open pages, landing, site navigation, search, About and Privacy are done; every learner screen has a wide-screen layout (lesson with chapter panel, practice by chapter, two-column Me); live sitemap, robots.txt, per-page metadata, structured data and a default link preview are done (D-068); every file has its own page (D-083); public pages arrive with their title, description, structured data and readable content already in the HTML, so per-page link previews and indexing work without JavaScript (D-084) |
| ❌ Not implemented | hosting, staging, backups, error tracking (ADR-0002); payments; analytics metric definitions; video (L-05) |
| 🧾 Debt | Indexes, CHECKs and triggers from migrations 0003–0007 are not modelled in the Drizzle schema (harmless; document them when touched); staff_role enum order differs between the database and the schema |

**Next, in order (charter P0 first):**
0. **From the NoteSwift benchmark (D-074):** ✅ chapter resources: the chapter page (D-075). ✅ PDF document files (D-076). ✅ Bulk import of the founder's PDFs (D-077; guide in `docs/content/importing-documents.md`). ✅ Today's practice (D-078). ✅ Saved topics and chapters (D-080). ✅ Teacher-scheduled class tests (`opensAt` window, D-106). ✅ Honest weekly learning goal (questions answered + topics finished per NST week, D-113). These need no server, so they come before hosting.
1. **Ship-readiness:** ✅ ADR-0002 hosting decided (Oracle Always Free) and the deploy kit was verified locally (`deploy/`). ✅ Account deletion and data export (D-066). Still to do: **the server itself**. ✅ Launching first on the free 1 GB AMD micro (D-127), measured and capped; **upgrade to the Arm server (or a paid VPS) before traffic grows: a founder-requested reminder**. The whole free Arm allowance now goes to Neponix (D-119). Hyderabad has had no Arm capacity, so a retry agent (`deploy/oci-launch.sh`) waits for it and deploys automatically. A Nepali VPS paid in rupees is the fallback. Runbook: `docs/engineering/operations-runbook.md`. Then the first deploy, the offsite backup remote, uptime alerts and error tracking. Video host and SMS gateway are still open.
2. **SEO for the public website (charter Part H):** the site structure (D-067), the search-engine foundation (D-068), file pages (D-083), rendered pages with per-page link previews (D-084), search that finds files (D-085), first-page previews with PDF text in search (D-086), and Preeti-to-Unicode PDF search conversion (D-105) are done. The content guide is `docs/content/structure-and-seo.md`. Still needed: submitting the sitemap in Google Search Console once the site is live.
3. **Real content pipeline:** load the Class 10 Compulsory Maths master sheet and model papers through CSV import and review in Studio.
4. **M5 Android:** a packaged app (TWA) once staging exists.

The Studio queue for mistake reports (C-10) stays in M6 as planned; reports are already stored against the exact version.

**Before the first staging deploy (M2):** ADR-0002, choosing the hosting provider, error tracking and the SMS gateway.

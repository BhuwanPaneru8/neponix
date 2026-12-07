# Development report

**Updated:** 2026-12-02
**Branch:** `main` holds everything up to D-082 (merged and pushed). New work is on `feat/seo-pages-and-resources`, **not pushed and not merged**.
**Health:** green. `npm run check` passes: lint (`393` files), types across all workspaces, `370` unit and integration tests (`67` test files across all workspaces), production builds, and zero Drizzle schema drift (`npm run db:generate`). `npm run e2e` passes: `10` of `10`, with accessibility checks in light and dark and the security policy enforced. The first download is **143.5 KB of the 150 KB budget**.

To review: `git log main..feat/seo-pages-and-resources`. To merge when you're happy: `git checkout main && git merge feat/seo-pages-and-resources`.

## Latest: found by search, easy to navigate (D-083 to D-086), Neponix's own notes (D-087 to D-104), Preeti search, scheduled tests, weekly goal & classroom privacy scoping (D-105 to D-114)

| # | What | Why it matters |
|---|---|---|
| A | **Every file has its own page** `/files/:id`: type, class and place as a breadcrumb, pages, size, language, description, Open/Download, a link to its chapter, and the other files beside it. Every file card links to it, and it is in the sitemap | Students search for "SEE maths model question pdf"; a page with a clear title ranks and can be shared on Viber or Facebook, while a bare PDF link does not |
| B | **Pages arrive with their content in the HTML**: title, description, canonical address, structured data and the full lesson text (Nepali and English, maths included), a chapter's topics, key points and examples, a file's details. Unknown pages answer a real 404 | Google indexes every lesson and file at once, and Facebook/Viber previews show the right title. Before, every address looked like the same empty page to them |
| C | **Content guide** `docs/content/structure-and-seo.md`: where each file goes (the smallest level that covers it), how to title it the way students search, descriptions, file quality | So the 1,200+ files arrive well organised and findable |
| D | **Neponix search finds files**: "model question 2081", "sets formula" or "समाधान" lists matching notes, papers and solutions with type, pages, size and place, ranked with the syllabus results. Nepali digits, filler words ("class", "pdf") and plurals are handled | Students find a file in one step instead of guessing which chapter holds it. Costs one small request per search; the syllabus part still works offline |
| E | **Every file shows its first page**: drawn on upload (about 10–35 KB), shown on the file's page and in Facebook/Viber link previews. Search also matches the words on a PDF's first pages. Old-font (Preeti) text is detected and left out | Students see the notes before spending 1–5 MB on a download; shared links look like real notes; files are found by what they contain. **After deploying, run `read-documents.js` once** (deploy/README.md) |
| F | **Neponix's own study resources (D-087)**: a pipeline (`packages/notes`) that turns Markdown into branded A4 PDFs, with Venn diagrams computed from data and checked at build time. Pilot kit for SEE Compulsory Maths, Chapter 1 Sets: notes (9 pages), formula sheet (2), practice sheet (2), solutions (4). Sources live in a private `content/` repository | Our own high-quality material instead of re-badged files. Plan for all subjects in `docs/content/neponix-resources.md` |
| G | **Handwritten notes (D-088–D-090)**: notes now look like a careful teacher's handwritten notes, with cream paper, a red margin line, one hand for text and maths, hand-drawn Venn diagrams and solids, a red teacher's pen and a highlighter. Each chapter has the big idea, numbered sections and examples, working one step per line, the chapter at a glance, and a check. **SEE Compulsory Maths: all 14 chapters written** (drafts), with hand-drawn geometry figures, ogives and probability trees. **SEE Science: all 19 units written** (drafts), with life-cycle rings, flows, computed Punnett squares, lens ray diagrams, hand-sketched biology drawings and laboratory set-ups | Notes students want to read, every number checked by the build |
| H | **Chemistry the build checks (D-096)**: chemical equations stop the build when they aren't balanced, and structural formulas when an atom has the wrong number of bonds; both caught real mistakes while Units 15 and 18 were written. Figures can sit beside their text, so a figure that moves to the next page no longer leaves a gap | Chemistry notes students can trust line by line, and fuller pages: Unit 11 went from 7 pages with gaps to 6 full ones |
| I | **Full kits for every Compulsory Maths chapter (D-097)**: a formula sheet, a 10-question practice sheet and step-by-step solutions for Chapters 2–14, like Sets. Every answer was computed before it was written. The build now lays pages out at print width before checking them, so a formula too wide for its column is caught | Students can revise, practise and check every chapter of the pilot subject: 56 maths PDFs in all |
| J | **NEB Class 11 Physics notes, all 26 chapters (D-098)**: derivations step by step, worked numericals, short questions and exercises with answers, every number computed first | The first NEB subject; Class 12 Physics is next, then the other subjects one at a time |
| K | **NEB Class 12 Physics notes, all 27 chapters (D-099)**: mechanics to modern physics, same pattern and checks as Class 11 | NEB Physics is now drafted for both classes (53 chapters); the next NEB subject is the founder's choice |
| L | **NEB Class 11 Mathematics notes, all 23 chapters, and a checked `graph` block (D-100)**: curves plotted from their equations, feasible regions worked out from the inequalities, points and corners checked by the build | Mathematics Class 12 is next |
| M | **Preeti-to-Unicode conversion for PDF search (D-105)**: older Nepali PDFs typed in Preeti are converted to Unicode Devanagari on upload/backfill (`preeti.ts`, `READING_VERSION = 2`), preserving mixed acronyms and years (`NEB - XII`, `2081`), validated as real Devanagari, and never displayed directly to learners | Older Nepali model/past papers become searchable by their body text in Nepali and English digits |
| N | **Teacher scheduled test windows (`opensAt`) & classrooms repo cleanup (D-106)**: teachers can set optional `opensAt` and `dueAt` windows on class assignments in Studio (`opens_at < due_at` checked in Zod and Postgres); students see when upcoming tests open in Nepal Bikram Sambat time (`formatBsDateTime`) and cannot open them early. All classrooms SQL/ORM queries moved into `apps/api/src/modules/classrooms/repo.ts` (resolving D-062 debt) | Enables timed school mock test windows without extra apps or dashboards |
| O | **Honest weekly learning goal & SR-13 sync hardening (D-113)**: students can choose a weekly target (`15 \| 25 \| 40 \| 60`, default `25`) in Me and track questions answered plus finished topics per NST Sunday–Saturday week on Home and Progress (never minutes spent). `/v1/sync` push prunes unknown saved `nodeId`s via `academics.describeNodes` | Celebrates weekly consistency honestly and prevents stale or fabricated saved IDs in sync state |
| P | **Program-scoped classroom roster stats (D-114)**: teacher roster stats (`sessionCount`, `responsesCount`, `accuracyPct`, `lastActiveAt`) in `classroomsRepo.listMembersWithStats` now filter strictly to the classroom's own `program_id`, matching the updated `/privacy` disclosure | Protects student privacy across classes so teachers never see practice done for other programs |
| Q | **NEB Compulsory Nepali skills set, 18 files for Classes 11 and 12 (D-120)**: every language, reading and writing item of the CDC specification charts (55–59 of 75 marks), with original passages and word-counted models; letters now take `@right`/`@center` lines, and the build stops when a mark splits a Devanagari letter from its vowel sign | Lesson guides for the set texts wait for the confirmed lesson lists |
| R | **NEB Accountancy, Classes 11 and 12: 41 notes (D-121)**: from the journal to company accounts, cost accounting and government accounting in Nepal, in the board's question formats; every account re-added by script | The Management stream now has Accountancy; Economics and Social Studies follow |
| S | **NEB Economics, Classes 11 and 12: 31 notes (D-122)**: micro and macro theory with curves drawn from their equations, Nepal's economy, trade, planning and the SDGs, and the statistics unit with fully worked tables | The Management stream now has Economics; Social Studies follows |
| T | **NEB Social Studies and Life Skills, Classes 11 and 12: 25 notes in Nepali and a paper sheet (D-124)**; and the builder now retries a note that spills onto one more page with slightly tighter spacing (D-123), so no note ends on a near-empty page | The Management stream's subjects are all drafted; NEB model papers are next |
| U | **NEB model papers with solutions, all 25 (D-125)**: Economics, Computer Science, Mathematics, Social Studies, Physics, Chemistry, Biology, English, Nepali and Accountancy (XI; XII sets A and B), Grades XI and XII; slips in the board's papers corrected openly; third-party passages replaced by our own | The SEE English reading texts are now our own too |
| V | **NEB Business Studies, Classes 11 and 12: 25 notes and both model papers with solutions (D-126)**, so every Science and Management core subject has notes, and all 27 NEB model papers have solutions | English literature and Nepali lesson guides wait for the confirmed lesson lists |

Checked end to end with the production web-server config in Docker, including the fallback when the API is down.

## What was built

| # | Feature | Why it matters | Decision |
|---|---|---|---|
| 1 | **Class hub** `/classes/:code`: a grade's subjects (with progress), practice by chapter, files and mock exams on one page | Your "everything in one place, grade-wise" goal | D-072 |
| 2 | **Chapter page** `/chapters/:id`: topics with a Start/Continue button, every key point on one **printable sheet** (Nepali or English), worked examples, files and practice. Works **offline** from a downloaded chapter | NoteSwift's biggest strength (all of a chapter's resources together), done better: structured, reviewed, printable, offline | D-075 |
| 3 | **PDF document files**: upload in Studio (checked by its bytes, no passwords, 25 MB at most, pages counted on the server), same two-person review as lessons. Students see type, pages, size and language **before** spending data, then Open or Download | You will add notes, model papers and solutions as files | D-076, SR-12 |
| 4 | **Bulk import** of your `Academic_Resources` folder in two checked steps (plan spreadsheet, then drafts). Step-by-step guide in `docs/content/importing-documents.md` | 1,620 files → 1,221 ready to import today, all of them passing the PDF check (8,138 pages) | D-077 |
| 5 | **Today's practice**: one ~10-minute daily set per learner (mistakes to retry, topics due for revision or weak, then current topics), on Home and the Practice tab, with a "done for today" state and no streak pressure | A daily habit, aimed at what each learner is forgetting | D-078 |
| 6 | **Content-Security-Policy** on the apps (only our own scripts run, no framing). The e2e tests fail if the policy blocks anything | Closes an open security-review item; the main defence against injected scripts | D-079 |
| 7 | **Review queue filter by kind**, and "approve & next" stays within the kind | ~1,200 PDFs will arrive at once; reviewers need to work through them efficiently | (with D-077) |
| 8 | **Saved topics and chapters**: Save on any lesson or chapter, a "Saved" list in Me, synced across phones (the newest save or un-save wins), included in the data export, deleted with the account | Students come back to what matters to them | D-080, SR-13 |
| 9 | **Classes reach students**: Me → My classes (join with the teacher's code, the work set with due dates, overdue and done states, one tap to open it), plus the teacher's unfinished work on Home. Teachers could set work before, but students had no way to see it | Makes the teacher feature real: the route to schools and to millions of students | D-081 |
| 10 | **Automatic background sync** for signed-in learners (on opening, after changes, when back online, on return to the app). Before, it only happened when someone pressed "Sync now" | Teachers see real completion; a second phone stays up to date | D-081 |
| 11 | **Studio fixes**: placements show where they are in *any* curriculum (they used to say "Node in another curriculum"); real not-found and error pages instead of the router's developer screen; pages no longer overflow sideways on narrow windows; wording fixes ("25 MB", "1 page") | Found by checking Studio in the browser | |
| 12 | **Smaller first download**: strings split per language (Nepali in the first download, English on demand); 148.0 → 142.3 KB | Faster first load on low-end phones and slow data; room for future features | D-082 |
| 13 | Earlier in this session (also on this branch): SEO (sitemap, robots, per-page meta, JSON-LD), rebuilt home page from real screens, mock exams that survive closing the app, your N logo everywhere, NoteSwift benchmark, phone tables that keep words whole | | D-068 to D-074 |

## Your resources folder: the first import plan

I ran the planner on `Academic_Resources` (read only; nothing in the folder was changed):

| Status | Files | What to do |
|---|---|---|
| ready | 1,221 | Check titles and places, then import |
| needs_node | 132 | Mostly **Class 11/12 Social Studies**, which isn't in our syllabus yet. Add the subject in Studio, then plan again |
| convert_to_pdf | 91 | Word files: export to PDF |
| too_big | 59 | Over 25 MB: compress (scans: 150 dpi greyscale) |
| not_a_document | 55 | Images: leave out, or add to lessons |
| duplicate | 51 | Same bytes elsewhere in the folder; the first copy is kept |
| check_rights | 6 | Under "Books": import only if we may share them |
| internal | 5 | Content master sheets for staff: left out |

The spreadsheet is in my temporary folder, which is not kept, and it isn't in the repo because the file names are private. Regenerate it with one command (about 6 seconds):

```bash
npm run documents:plan -w apps/api -- "Academic_Resources" --out documents-plan.csv
```

Most "ready" files are placed on the **whole subject** (107 on a specific chapter). That's because many file names don't name the chapter, and the Class 11/12 syllabi in the database have only 2–5 chapters per subject. Completing those syllabi will let far more files land on the right chapter.

## Bugs found and fixed

- Tables in lesson notes broke words mid-word on phones ("Onl y"). Words now stay whole and the table scrolls sideways, reachable by keyboard.
- Damaged PDFs could crash the upload check with a server error. They now get a clear 400 `invalid_document`.
- Phone layout: the file card's buttons were squeezed by the icon column; the chapter page's main buttons were uneven.
- An end-to-end test became ambiguous once the Practice tab showed today's set; it now targets the Mistakes card.
- Studio: the router's raw "404 Not Found" developer screen for unknown addresses → a proper page.
- Studio: item pages were wider than the screen at tablet widths (a grid column sized to its content).
- Studio: document placements said "Node in another curriculum" unless that syllabus was open.
- Student app: the "Saved" list briefly said "nothing saved" while syllabi loaded.
- Student app: sync only ran when a learner pressed "Sync now", so teachers never saw completed work.
- Curriculum seed scripts: fixed 10 single-backslash LaTeX escape bugs (`\text`, `\frac`, `\cdot`) in `see-science-bio.ts`, `see-science-chem.ts`, and `see-science-phys.ts`, and resolved all Biome lint/formatting errors across `packages/notes/src/code.ts` and new curriculum scripts.
- Production Dockerfiles (`deploy/Dockerfile.api`, `deploy/Dockerfile.web`): added `packages/notes/package.json` to `npm ci` workspace manifests so Docker builds do not fail on the added workspace.

## Needs you (decisions, credentials, or a human)

1. **Merge the branch** after a look; push when you're happy.
2. **Hosting** is still blocked (Oracle capacity; prepaid card). Nothing here depends on it, but students can't use any of this until a server exists.
3. **Syllabus for Classes 11 and 12**: complete the chapter lists from the official NEB curricula, and add Social Studies. I didn't invent them, because the charter requires verified curricula.
4. **Senior security reviews**: **SR-12** (file uploads), **SR-14** (reading PDFs on the server) and **SR-13** (saved items and daily sessions: minors' data), as the project rules require. Open points: PDFs from a separate cookie-less origin, whether drafts' files should be staff-only, stripping PDF metadata, and malware scanning before teachers can upload.
5. **Content**: compress the 59 large files, convert the 91 Word files, decide on the 6 books, then follow `docs/content/importing-documents.md`.

## Next priorities (in order)

1. **Hosting & first deploy** (ADR-0002), once the Oracle Arm capacity or Nepali VPS is ready.
2. **Android packaging (TWA)**, once staging exists.
3. **Complete Class 11/12 official syllabi and bulk-import `Academic_Resources`**, then run `read-documents.js` on the server so existing PDFs pick up `READING_VERSION = 2` (Preeti-to-Unicode search).

## Where things are

- Decisions: `docs/decisions/decision-log.md` (D-072 to D-082 are new). Roadmap: `docs/engineering/roadmap.md`. Security: `docs/engineering/security-reviews.md` (SR-12 and SR-13 are new).
- Saved items: `apps/student/src/components/SaveButton.tsx`, `SavedList.tsx`. Classes: `apps/student/src/components/MyClasses.tsx`. Background sync: `apps/student/src/lib/auto-sync.ts`.
- To see Studio against your current local API: launch config `studio-alt` (`API_PROXY_TARGET`).
- Files: `apps/api/src/modules/media/documents.ts`, `apps/studio/src/editor/DocumentEditor.tsx`, `apps/student/src/components/DocumentCard.tsx`.
- Bulk import: `apps/api/src/scripts/documents/` (`plan-core.ts`, `import-core.ts`), with commands `documents:plan` and `documents:import`.
- Chapter page: `apps/student/src/pages/Chapter.tsx`. Today's practice: `apps/student/src/lib/today.ts`.
- Migrations added: `0009_document_files`, `0010_today_practice`, `0011_saved_items`, `0012_organic_vargas` (applied to the local test database via Vitest/E2E; run `npm run db:migrate` against dev DB).

# Development report

**Updated:** 2026-11-30 (overnight autonomous session)
**Branch:** `feat/chapter-pages-and-documents`, 13 commits ahead of `main`, **not pushed and not merged**.
**Health:** green. `npm run check` passes: lint, types, 259 unit and integration tests, build. `npm run e2e` passes: 9 of 9, with accessibility checks in light and dark and the new security policy enforced. ⚠️ The first download is **148.0 KB of the 150 KB budget**; see next priority 1.

To review: `git log main..feat/chapter-pages-and-documents`. To merge when you're happy: `git checkout main && git merge feat/chapter-pages-and-documents`.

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
| 12 | Earlier in this session (also on this branch): SEO (sitemap, robots, per-page meta, JSON-LD), rebuilt home page from real screens, mock exams that survive closing the app, your N logo everywhere, NoteSwift benchmark, phone tables that keep words whole | | D-068 to D-074 |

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

## Needs you (decisions, credentials, or a human)

1. **Merge the branch** after a look; push when you're happy.
2. **Hosting** is still blocked (Oracle capacity; prepaid card). Nothing here depends on it, but students can't use any of this until a server exists.
3. **Syllabus for Classes 11 and 12**: complete the chapter lists from the official NEB curricula, and add Social Studies. I didn't invent them, because the charter requires verified curricula.
4. **Senior security reviews**: **SR-12** (file uploads) and **SR-13** (saved items and daily sessions: minors' data), as the project rules require. Open points: PDFs from a separate cookie-less origin, whether drafts' files should be staff-only, stripping PDF metadata, and malware scanning before teachers can upload.
5. **Content**: compress the 59 large files, convert the 91 Word files, decide on the 6 books, then follow `docs/content/importing-documents.md`.

## Next priorities (in order)

1. **Make room in the first download (148.0 of 150 KB).** The biggest single item is the translation table, `apps/student/src/lib/i18n.ts`, about 17 KB compressed with both languages. Load only the learner's language at start (import that locale's strings before the first render, and switch on toggle). That saves about 8 KB. Do this before adding anything else to Home, Subjects or the site frame.
2. **Weekly goal** (P1). First agree with the founder what counts as a week of real learning (practice answered and topics finished, never time spent).
3. **Teacher test windows**: let a teacher set an opening time as well as a due date for a mock, and show students when it opens (classrooms D-059, mock runner D-069).
4. **Search for files**: search currently covers subjects, chapters and topics only.
5. **Per-page link previews** for Facebook and Viber (server-side meta injection or prerender), once hosting exists.
6. **Android packaging (TWA)**, once staging exists.

## Where things are

- Decisions: `docs/decisions/decision-log.md` (D-072 to D-081 are new). Roadmap: `docs/engineering/roadmap.md`. Security: `docs/engineering/security-reviews.md` (SR-12 and SR-13 are new).
- Saved items: `apps/student/src/components/SaveButton.tsx`, `SavedList.tsx`. Classes: `apps/student/src/components/MyClasses.tsx`. Background sync: `apps/student/src/lib/auto-sync.ts`.
- To see Studio against your current local API: launch config `studio-alt` (`API_PROXY_TARGET`).
- Files: `apps/api/src/modules/media/documents.ts`, `apps/studio/src/editor/DocumentEditor.tsx`, `apps/student/src/components/DocumentCard.tsx`.
- Bulk import: `apps/api/src/scripts/documents/` (`plan-core.ts`, `import-core.ts`), with commands `documents:plan` and `documents:import`.
- Chapter page: `apps/student/src/pages/Chapter.tsx`. Today's practice: `apps/student/src/lib/today.ts`.
- Migrations added: `0009_document_files`, `0010_today_practice`, `0011_saved_items` (applied to the local database only).

# Neponix study resources: the standard and the plan

How Neponix makes its own notes, formula sheets, practice sheets and solutions (D-087). The aim is the best study material a Nepali student can get: correct, clear, beautiful, easy to revise from, and free.

The resource library the founder collected (notes, formula sheets, daily practice papers, model papers, past papers, syllabus overviews) is our **reference**, not our product. We do not re-badge other people's files. We write our own resources from it: better organised, fully worked, every number checked, with diagrams, and with Nepali terms beside English ones.

## 1. One chapter, one kit

Every chapter gets the same four resources, so students always know what to expect.

| Resource | What it is | Length |
|---|---|---|
| **Chapter notes** | Objectives, why the chapter matters, theory in plain language, diagrams, worked examples with full solutions, common mistakes, exam tips, a quick check with answers, a summary | 6–12 pages |
| **Formula & key points** | Every formula, the key diagram, the words-and-symbols table in English and Nepali, the method in steps. For the last week before the exam | 1–2 pages |
| **Practice sheet** | SEE/NEB-style questions with marks, from knowledge to higher ability, timed, with short answers at the end | 2–3 pages |
| **Solutions** | Every practice question solved step by step, the way the examiner marks it, with diagrams | 3–6 pages |

Model papers come as a pair as well: the paper in the board's layout, and full solutions.

## 2. What makes a Neponix resource better

| | Typical notes | Neponix |
|---|---|---|
| Words | Copied definitions, long paragraphs | Our own plain language, short paragraphs, one idea at a time |
| Numbers | Typed by hand; mistakes slip in | Diagrams computed from the data; the build stops if an example's numbers don't add up |
| Diagrams | Few, or screenshots | Drawn from data, sharp at any size, labelled, with a text description |
| Language | English or Nepali | English, with the Nepali term beside each key word (Nepali-medium editions too) |
| Exam help | Rare | Exam tips, common mistakes and step marks in every chapter |
| Page | Watermarks across the text | Clean pages; brand only in the masthead and footer |
| Print | Colour-only meaning | Every box has a label and icon, so it still works on a black-and-white photocopy |
| Trust | Unknown | A version number, "Draft" on every page until a second person reviews it, and a way to report mistakes |

## 3. The look and the voice

**Handwritten by default (D-089).** Each resource looks like the notes of a careful student or teacher:
- cream notebook paper with a red margin line;
- one hand throughout (Kalam, English and Nepali), maths included;
- red pen for headings and labels, green for key words, a yellow highlighter on the lines that matter most;
- frames, circles, underlines and Venn diagrams drawn by hand; tables ruled straight.

A printed look (black ink, one crimson accent, serif text) is available per file with `style: printed`.

**Voice (D-088): a good teacher, not a template.**
- Short, direct sentences. Say the thing; don't announce it.
- Write the working the way the board expects: "Here, …", one step per line with "=" lined up, "∴", "Hence, …".
- No "chapter overview", "real-life applications", "learning objectives", rhetorical questions, exclamation marks or emoji.
- Use names, places and money from Nepal (Rs, Kathmandu, Pokhara).

**No fixed template (D-093).** Each chapter is shaped by its topic, like real notes:
- Start with the notes themselves: no contents box, no "big idea" box, no overview paragraph.
- Use what the topic needs: worked examples for methods, figures for geometry and biology, comparison tables where two things are confused, a theorem box for theorems.
- Add a closing summary only if it is a real revision aid (a formula list, a list of theorems), named for what it holds. Never repeat tables that are already in the chapter.
- Maths chapters end with mistakes to avoid and a short exercise; science units end with "Give reasons" (statement in bold, answer on the next line) and a few questions.
- Write for the exam: the definitions students must reproduce, the "give reasons" and "differentiate" questions SEE asks, worked answers laid out the way they earn marks. Highlight only what is truly important.
- No wasted space: figures only as big as they need to be, and long tables and examples continue onto the next page.

The design lives in `packages/notes` (`styles.css`, `hand.css`, `sketch.ts`). Change it there and rebuild: every resource updates.

## 4. How a resource is made

1. **Read the sources** for the chapter: the syllabus overview, existing notes, formula sheets, practice papers and past questions. Note what the syllabus requires and what the board asks.
2. **Write the kit** in the private `content` repository (Markdown with maths and diagrams; see its README). Our own words and our own examples. Facts and formulas are shared knowledge; wording, explanations and examples are ours.
3. **Build** with `npm run notes:build -- content`. Fix anything it reports.
4. **Review** (two people, D-076). The reviewer checks it against the current textbook and specification grid, works every example, reads the Nepali terms, and checks the PDF on a phone. Then the reviewer's name goes into `reviewedBy` and the "Draft" mark disappears.
5. **Publish**: import the PDFs as documents (`docs/content/importing-documents.md`) on the chapter, titled the way students search (`structure-and-seo.md`), for example "Sets: chapter notes with Venn diagrams".

## 5. Rights

- We publish only what we wrote, or what we have written permission to use.
- **The founder's resource library is reference only** (founder's decision, 2026-11-30). Files marked with another organisation's copyright are never reused, re-badged or copied, in text or diagrams. We read them to see what the syllabus covers and what the board asks, then write and draw everything ourselves.
- Board papers (NEB/CDC model and past questions) may be reproduced as questions; our solutions are our own work.
- Textbooks are never copied.

## 6. The production plan

In the order the charter sets (SEE first, Compulsory Maths as the pilot, then Science and English):

| Phase | Scope | Kits | Notes |
|---|---|---|---|
| **1–2. Compulsory Maths** | SEE Compulsory Maths, all 14 chapters | 14 | **Done (draft)**: every chapter has notes, a formula sheet, a practice sheet and solutions (D-097) |
| **3** | SEE Science and Technology (19 units) | 19 | **Done (draft)**: all 19 units have notes, handwritten, with checked ray diagrams (D-095), balanced equations and structural formulas (D-096), and drawn apparatus, plus a bilingual formula and key-points sheet, a practice sheet and solutions (the D-097 kit) |
| **4** | SEE English, then Optional Maths, Social, Nepali, Accounts, Economics, Computer | ~90 | **English done (draft; D-108)**: a skills kit built on the CDC test specification, 15 chapters (Grammar 1–9, Reading 1–2, Writing 1–4), each with notes, a practice sheet in the exam's item formats and solutions (word-counted model answers for writing), plus two key-points sheets (grammar at a glance, writing formats at a glance). Nothing from the textbook is reproduced. **Social done (draft; D-109)**: the first kit written in Nepali, on the CDC specification grid; 10 units as 14 notes, each unit with a practice sheet in the paper's three groups and model answers, plus two key-points sheets (the paper and answer writing; dates and facts). **Nepali done (draft; D-110)**: a skills kit on the CDC grid, 14 chapters (language, reading, writing, and answering questions on the set texts) plus two key-points sheets; nothing from the textbook is reproduced. **Optional Maths done (draft; D-111)**: 15 chapters, each with notes, formula sheet, practice and solutions, every answer computed first. **Accounts done (draft; D-112)**: 12 unit kits and a formats sheet. **Economics done (draft; D-117)**: 11 unit kits and a key-points sheet. **Computer Science done (draft; D-115)**: 11 unit kits (including QBASIC, modular programming, file handling and C) and two key-points sheets; every QBASIC and C program is run by `npm run notes:check-code`. All SEE subjects are now drafted |
| **5** | SEE model papers with full solutions, and a separate practice / important-questions resource for every chapter | ~30 + one per chapter | **Model papers done (draft; D-118)**: all 16 SEE model questions in the library recreated in the board's layout with the Neponix band, each with full solutions (32 documents). Practice sheets exist in every chapter kit |
| **6** | Nepali-medium editions of the SEE kits | as above | Written in Nepali first, not translated word by word |
| **7** | NEB Classes 11 and 12, one subject at a time (D-098) | ~400 chapters | **Physics done for both classes (Class 11: 26 chapters, Class 12: 27 chapters, drafts; D-098, D-099). Mathematics Class 11 done (23 chapters, draft; D-100)**. **Mathematics Class 12 done (18 chapters, draft; D-101)**. **Accountancy done** for both classes (Class 11: 22 notes; Class 12: 19 notes; draft; D-121). **Economics done** for both classes (Class 11: 15 notes; Class 12: 16 notes; draft; D-122). **Social Studies and Life Skills done** for both classes (Class 11: 13 notes; Class 12: 12 notes; paper sheet; in Nepali; draft; D-124). **Nepali skills set done** for Classes 11 and 12 (18 files: paper sheet, 9 language, 2 reading, 5 writing, 1 literature method; draft; D-120); lesson guides wait for the confirmed lesson lists. **English skills set done** for Classes 11 and 12 (16 chapters: grammar, words and sounds, reading, writing; draft; D-102). English literature guides wait for the confirmed Grade 11 and 12 text lists. Chemistry in progress (D-103): chapter plan from the CDC 2076 syllabus (Class 11: 17 units as 22 notes; Class 12: 21 units as 21 notes); **Classes 11 and 12 done (22 notes each, draft; D-103)**. Computer Science in progress (D-104): unit plan for both classes, program listings checked by `npm run notes:check-code`; **Classes 11 and 12 done (Class 11: 9 units as 11 notes; Class 12: 7 units as 10 notes; draft).** Biology in progress (D-107): figure-led notes; **Classes 11 and 12 done (22 + 24 notes, about 200 labelled figures, draft)**. All SEE subject kits are now complete (draft). **NEB model papers done (D-125):** all 25 (Economics, Computer Science, Mathematics, Social Studies, Physics, Chemistry, Biology, English, Nepali, Accountancy; both classes; Accountancy XII has sets A and B), each with full solutions (50 documents, draft). **Business Studies done** for both classes (Class 11: 12 notes; Class 12: 13 notes; both model papers with solutions; draft; D-126). Still needs the Class 11/12 syllabi completed in the platform before publishing |

Each kit is a draft until reviewed. Claude writes the kits; a subject reviewer checks them. Diagram types are added to `packages/notes` as subjects need them.

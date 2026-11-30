# Adding your PDFs in bulk

This guide takes a folder of notes, formula sheets, model papers, worksheets and solutions and turns it into reviewed resources inside each class, subject and chapter (D-077). Nothing reaches students until a reviewer approves it and an admin publishes it in Studio.

It takes two steps. **Plan** proposes where every file belongs. **Import** creates drafts from the rows you have approved.

How to title, describe and place files so students find them (and Google does too): [structure-and-seo.md](structure-and-seo.md).

## Before you start

- The syllabus must exist for each class. Files are placed under subjects and chapters, so a subject missing from the syllabus can't receive files. Add it in Studio → Curriculum first.
- You need a staff account with the **author** role (or academic admin). The import runs as that person.
- Run both commands from the project folder. The examples assume your resources are in `Academic_Resources`.

## Step 1: plan

```bash
npm run documents:plan -w apps/api -- "Academic_Resources" --out documents-plan.csv
```

This reads every file. It changes nothing and uploads nothing. It writes `documents-plan.csv` and prints a count for each status. Open the file in Excel, LibreOffice or Google Sheets.

| Column | Meaning |
|---|---|
| `file` | The file's path inside the folder |
| `status` | `ready` will be imported. The other statuses explain what is needed (see below). |
| `program` | The class: `see-grade-10`, `neb-grade-11` or `neb-grade-12` |
| `node_code` | Where it goes: a chapter code, or the subject code for whole-subject files |
| `node_title` | The English name of that place, so you can check it |
| `type` | `notes`, `formula_sheet`, `model_paper`, `past_paper`, `solutions`, `worksheet`, `syllabus` or `other` |
| `language` | `ne`, `en` or `both` |
| `title` | What students will see, for example "Compound Interest: formula sheet" |
| `notes` | Why it got this status, and what to do |

How the guesses are made:
- **Class:** from folder names such as "Class 10" or "class 12". If a path names two classes, the deepest one wins.
- **Subject:** from folder names, including usual spellings ("Mathematic", "Opt. Math", "Accounts", "SCIENCE").
- **Chapter:** from the file name, matched against the chapter's English *or* Nepali title. A file whose name does not clearly match one chapter is placed on the whole subject, and the `notes` column says so.
- **Type:** from words such as "Formula Sheet", "Model Papers", "DPPs", "solution" and "PYQs".
- **Language:** a "Nepali" folder next to a subject name ("Mathematics Nepali", "Class 10 Nepali Medium") means the file is in Nepali.

### What to check

1. **Titles.** These are taken from file names, so tidy them up. "day 6 question" should become something like "Compound Interest: daily practice 6".
2. **Places.** Filter `notes` for "whole subject". If a file is about one chapter, put that chapter's code in `node_code`. Chapter codes are listed in Studio → Curriculum.
3. **Statuses that need you:**
   - `needs_node`: choose the class and the subject or chapter code, or add the missing subject to the syllabus.
   - `too_big`: larger than 25 MB. Compress it (for scans, 150 dpi greyscale is enough), then set the status to `ready`. Students pay for every megabyte.
   - `convert_to_pdf`: a Word or PowerPoint file. Export it to PDF, then plan again.
   - `check_rights`: looks like a book. Import it only if we have the right to share it.
   - `internal`: a planning sheet for staff, such as the content master sheet. Leave it out.
   - `duplicate`: the same file appears elsewhere in the folder. The first copy is kept.
   - `not_a_document`: an image or something else that isn't a document.
4. **Anything you don't want:** change its status to anything other than `ready` (for example `skip`).

## Step 2: check, then import

First, a dry run. It checks every `ready` row and writes nothing:

```bash
npm run documents:import -w apps/api -- documents-plan.csv --root "Academic_Resources" --as you@example.com
```

Open `documents-plan.results.csv`. Every row should say `would_import`. Fix any `error` row in the plan and run the dry run again.

When everything is clean, import. `--submit` also sends each draft to the review queue:

```bash
npm run documents:import -w apps/api -- documents-plan.csv --root "Academic_Resources" --as you@example.com --apply --submit
```

It is safe to run again. A file that was already imported (the same bytes) is skipped.

## Step 3: review and publish

In Studio → Review queue, a second person opens each file and checks:
- the file opens, every page is readable and nothing is cut off;
- it matches the official syllabus;
- the title, type and language are right.

Then an academic admin publishes it. Published files appear straight away on the topic, chapter and subject pages and in the class hub, with their size and page count shown before download.

## Good practice

- Name files after the chapter, for example `Compound Interest.pdf`. That is how the plan finds the chapter.
- Keep one language per file where you can, and put Nepali-medium files in a folder whose name includes "Nepali".
- Compress scans before adding them. A 2 MB file reaches far more students than a 20 MB one.

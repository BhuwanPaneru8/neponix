# How Neponix content is organised, and how it gets found

This is the plan for every resource we add: lessons, notes, model papers, solutions, and anything that comes later. It has two goals:

1. **A student never gets lost.** Everything has one obvious place, at most three taps from their class.
2. **Search brings students to us.** Whatever a student types into Google about a chapter, topic or paper, a Neponix page should answer it.

Decisions behind this: D-072 (class hub), D-075 (chapter page), D-076 (files), D-083 (a page for every file), D-084 (pages arrive with their content), D-085 (search finds files), D-086 (first-page previews). How Neponix writes its own resources: `neponix-resources.md` (D-087).

## 1. The structure (never changes)

```
Class (SEE Grade 10, Class 11, Class 12)          /classes/see-grade-10
└── Subject (Compulsory Mathematics)               /subjects/…
    ├── Whole-subject files: model papers, past papers, syllabus, full-book notes
    └── Chapter (Sets)                             /chapters/…
        ├── Chapter files: chapter notes, formula sheet, solutions, worksheets
        ├── Key points (one printable sheet), worked examples, practice
        └── Topic (Venn diagrams)                  /learn/…
            ├── The lesson (structured, interactive, bilingual)
            └── Topic files: only when a file really covers just this topic
```

Every page shows the trail above it (Class › Subject › Chapter › Topic), and so does Google in the search results.

**The one rule for placing a file:** put it at the **smallest level that covers all of it**.

| The file covers… | Place it on |
|---|---|
| One topic only | That topic |
| One chapter (notes, solutions of an exercise, formula sheet) | The chapter |
| Several chapters or the whole book (model paper, past paper, full notes, syllabus) | The subject |

Never place the same file in several places "to be safe". One file, one place; the pages above it gather it automatically.

## 2. Two kinds of notes, both on purpose

| | Structured lesson (written in Studio) | Document (PDF) |
|---|---|---|
| Feels like | An interactive app page | A real notebook or printed note |
| Best for | Learning a topic step by step, practice, offline reading, searching | Full chapter notes with hand-drawn diagrams, model papers, solutions, anything printed |
| Diagrams | Image blocks | Anything you draw or design |
| Found by Google through | The full text on the page (D-084) | Its own page: title, description, place (D-083) |

So: **keep your real notes as PDFs** (they look and feel like actual notes, with diagrams), and over time write the short structured lesson for each topic. The PDF and the lesson sit side by side on the same chapter page.

## 3. Titles: what students actually type

Google matches the title first, so write titles the way students search. Pattern:

> **[What it is] · [Chapter or paper] · [Class] [Subject] · [Year if any]**

| Good | Weak |
|---|---|
| Sets: complete notes with Venn diagram examples | Notes 1 |
| SEE Compulsory Maths Model Question 2081 with Solutions | model-qn-final.pdf |
| Class 10 Science: Force, exercise solutions | Solutions |
| Sets formula sheet | Formula |

- Put the most important words first: the chapter or paper name.
- Use the official chapter name from the syllabus (the one students see in their textbook).
- Add the year for papers (2081, 2080). Students search by year.
- "with Solutions" when the file has them: it is one of the most searched words.
- Nepali or English title: use the language of the file. A bilingual file gets an English title, with the Nepali chapter name in the description.

The page adds the class, subject and "PDF" itself, so you don't need to repeat them in every title.

## 4. Descriptions: one or two plain sentences

The description appears on the file's page and under the title in Google. Say what is inside and why it helps:

> All the formulas of Sets with a solved example for each, on two pages. Good for the last week before the exam.

Leave it empty rather than writing filler. The page then writes a factual one itself (type, place, pages, language).

## 5. The files themselves

- **One PDF per thing.** One model paper per file, one chapter's notes per file. Don't merge a whole book into one PDF and don't split one paper into many.
- **Text, not just photos.** A PDF exported from Word, Docs or a design app contains real text, which is sharper and smaller, and can later be searched inside. A phone photo or scan has no text. If you scan: 150 dpi greyscale.
- **25 MB at most** (most notes should be 1–5 MB; students pay for data).
- **Diagrams:** draw them clearly, label them, and keep them close to the text that explains them.
- **First page:** title, class, subject and chapter, and "Neponix". Neponix shows it as a picture on the file's page and in Facebook and Viber link previews (D-086), so it is the file's cover: make it clear and readable at a small size.
- **Unicode Nepali, not Preeti.** Text typed in Unicode fonts (Kalimati, Mangal, Noto Sans Devanagari) can be searched. Old fonts such as Preeti look the same on paper, but search can't read them.
- **Nothing we may not share.** Textbooks and other publishers' books stay out unless we have the rights.

## 6. Quality (unchanged)

Every file goes through the same two-person review as lessons: someone else checks it opens, is the right file, is correct and readable, and sits in the right place. Nothing is public until it is published.

## 7. What Neponix does automatically

You don't have to do anything for these:

- Every file, lesson, chapter and subject has its own **readable address** with the words students search for (`/learn/venn-diagrams-…`, `/files/sets-formula-sheet-…`), a title, description and breadcrumb. Renaming something is safe: the old address moves permanently to the new one (D-137).
- Search engines get the full text of lessons and the details of every file, in Nepali and English (D-084).
- The sitemap lists every public page and file as soon as it is published, split into pages, topics and files, each dated by its newest file (D-137). Empty "coming soon" pages are kept out of search results until they have content.
- Personal pages (progress, account) are never indexed; deleted or unpublished pages answer "not found".
- Sharing a link on Facebook or Viber shows the page's own title and description.
- Neponix search finds every published file by its title, type, place and description, in Nepali or English (D-085), and by the words on its first pages (D-086). A good title and description help here too.
- Every file's page shows a picture of its first page, and so do shared links (D-086).

## 8. What comes next on our side

1. ~~Search inside Neponix that finds files as well as topics.~~ Done (D-085).
2. ~~A preview image of each PDF's first page on its page~~ Done (D-086).
3. ~~Text from inside PDFs used for search~~ Done (D-086). Next: convert Preeti text to Unicode, so older Nepali PDFs can be searched too.
4. ~~Readable words in addresses, with redirects.~~ Done (D-137).
5. **Google Search Console and Bing Webmaster Tools**: steps in the operations runbook ("Search engines"). Watch which searches bring students and which pages get impressions but few clicks.

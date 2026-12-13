import type { BlogPostSource } from "../authoring.js";

export const post: BlogPostSource = {
  slug: "neb-class-12-model-questions-guide",
  title: "NEB Class 12 Model Questions: How to Practise for Boards",
  description:
    "How to use NEB Class 12 model questions well: when to start, how to time and mark a paper, and how to turn every lost mark into a revision plan.",
  category: "NEB",
  kicker: "Class 12 · NEB",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  reviewedBy: "Bhuwan Paneru",
  body: `
Model questions are the closest thing to the real NEB board exam that you can practise before the day. Used well, they show you the pattern of the paper, train your timing and reveal exactly where you lose marks. Used badly, by reading solutions without trying, they give a false sense of being ready. This guide shows how to use them well.

## Why model questions matter

A model paper follows the board's specification: the same sections, the same kinds of questions and the same marks as the real exam. Practising with it teaches three things that reading a textbook cannot:

- **The pattern:** how many short, medium and long questions there are, and how marks are split.
- **Timing:** how long each section really takes you.
- **Pressure:** how you perform with a clock running and no notes.

## When to start

Finish each subject's syllabus first, at least once. Then:

- **Three months before the exam:** one model paper per main subject every two weeks.
- **Two months before:** one per main subject every week.
- **The final month:** a paper every two or three days, alternating subjects.

Starting too early, before you have covered the chapters, only shows you what you have not studied yet. Starting too late leaves no time to fix what the papers show you.

## How to sit a model paper

1. **Set the real time limit**, and use a timer.
2. **Clear your desk:** no notes, no phone, no textbook.
3. **Read the whole paper first**, then start with the questions you are surest of.
4. **Write full answers**, with steps, units and diagrams, as you would in the exam.
5. **Stop when the time ends**, even if you have not finished. That is useful information.

> tip: Sit at a table and write on loose sheets, as in the exam hall. Practising on a bed or with a phone nearby trains the wrong habits.

## How to mark it honestly

Mark the paper with the solutions as an examiner would. Give marks for each correct step, not just the final answer, and take marks away for missing units, unlabelled diagrams and incomplete reasoning. Then fill a simple table:

| Question | Marks lost | Why | What to do |
|---|---|---|---|
| Physics Q7 | 3 | Wrong formula for electric power | Revise the electricity chapter formulas |
| Chemistry Q3 | 2 | Unbalanced equation | Practise balancing ten equations |
| Accountancy Q5 | 4 | Ran out of time | Practise this question type under a timer |

The last column is your revision plan for the next week.

## Turn lost marks into a plan

Sort your lost marks into three groups:

- **Did not know:** go back to that chapter's notes and practise its questions.
- **Knew, but made a mistake:** add it to your mistakes notebook and practise that type of question.
- **Ran out of time:** practise that section with a shorter time limit until it becomes quick.

Most students find that the second and third groups are bigger than the first. That is good news, because they are the fastest to fix.

## Subject tips

**Physics and Chemistry:** derivations and numericals carry many marks. Write the formula, the values with units and the answer with its unit. Practise drawing the diagrams and apparatus your syllabus names.

**Mathematics:** practise each chapter's question types until they are automatic, and always check answers when you can.

**Biology:** labelled diagrams and precise definitions earn marks. Practise the main diagrams of each chapter.

**Accountancy:** formats matter. Practise journal entries, ledgers and final accounts on paper, neatly ruled, within the time limit.

**Economics and Business Studies:** answer to the length the marks suggest, with headings and examples. A five-mark answer needs five clear points.

**English and Nepali:** practise writing tasks in the correct format and within the word limit.

## A four-week model paper schedule

| Week | Plan |
|---|---|
| 1 | One paper in your hardest subject; record lost marks |
| 2 | One paper in each of two other main subjects; revise last week's weak chapters |
| 3 | One paper in each remaining main subject; practise timing for slow sections |
| 4 | Repeat the hardest subject with a new paper and compare your score |

Repeat the cycle until the exam, adding a paper in English and Nepali every second week.

## Questions students often ask

**Should I memorise model paper answers?** No. Papers change from year to year. Learn the method behind each answer so you can solve a differently worded question.

**What if my score is low the first time?** That is normal, and it is why you practise. Compare your second and third attempts, not your first.

**How many papers are enough?** Quality matters more than number. Four to six papers per main subject, each marked and learned from, prepare you better than many papers solved carelessly.

## Mistakes to avoid

- Reading solutions without attempting the paper first.
- Solving only the sections you like.
- Not timing yourself.
- Marking generously, or not recording why marks were lost.
- Solving many papers but never revising the weak chapters they reveal.

> mistake: Ten papers solved carelessly teach less than four papers solved, marked and learned from properly.

## Key points

- Start model papers once the syllabus is covered, and increase them as the exam gets closer.
- Sit every paper under real conditions: timer, no notes, full answers.
- Mark honestly, record why you lost each mark, and turn that into next week's plan.
- Most lost marks come from mistakes and timing, which are the fastest to fix.

Start this week: pick your hardest subject, set the timer for the full exam time, and sit one model paper. Mark it the same day, fill in the lost-marks table, and let it decide what you revise next. One honest paper is the best study plan you can make.

`,
  links: [
    {
      kind: "page",
      href: "/model-papers?class=neb-grade-12",
      title: "Class 12 model papers",
      text: "NEB board-style papers with full solutions, by subject.",
    },
    {
      kind: "class",
      program: "neb-grade-12",
      title: "Class 12 (NEB) subjects",
      text: "Notes, practice and tests for every Science and Management subject.",
    },
    {
      kind: "page",
      href: "/tests?class=neb-grade-12",
      title: "Class 12 practice and tests",
      text: "Chapter practice and timed mock tests.",
    },
    {
      kind: "page",
      href: "/model-papers?class=neb-grade-11",
      title: "Class 11 model papers",
      text: "Board-style papers for Class 11.",
    },
  ],
  sources: [{ title: "National Examinations Board, Nepal", url: "https://www.neb.gov.np/" }],
};

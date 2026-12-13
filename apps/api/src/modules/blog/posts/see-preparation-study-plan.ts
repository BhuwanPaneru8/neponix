import type { BlogPostSource } from "../authoring.js";

export const post: BlogPostSource = {
  slug: "see-preparation-study-plan",
  title: "SEE Preparation: A 100-Day Study Plan That Works",
  description:
    "A practical 100-day SEE study plan for Class 10: what to study each phase, a daily timetable, how to use model papers, and how to revise in the final weeks.",
  category: "SEE",
  kicker: "Class 10 · SEE",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  reviewedBy: "Bhuwan Paneru",
  body: `
One hundred days is enough time to prepare well for SEE, if the days are planned. Most students do not fail for lack of effort. They spend weeks on favourite subjects, leave weak chapters for later, and then run out of time. This plan splits the hundred days into three phases, each with a clear goal, and shows what a normal study day looks like.

## Before you start: make your chapter list

Take a notebook and write every chapter of every subject: Compulsory Maths, Science and Technology, English, Nepali, Social Studies, your optional subjects, and the rest. Beside each chapter, write one word:

- **Strong:** you can solve its questions without help.
- **Okay:** you understand it but make mistakes.
- **Weak:** you are not confident, or you have not studied it yet.

This list is your map for the next hundred days. Update it every Saturday. The goal is simple: by day 70, no chapter should still say weak.

## Phase 1, days 1 to 50: cover everything once

The first phase is about finishing the syllabus properly, not quickly.

- Study **two subjects a day**, one numerical (Maths, Science, Accountancy or Optional Maths) and one language or theory subject.
- Finish **one chapter per subject every two or three days**.
- For each chapter: read the notes, study the worked examples, then solve the practice questions **without looking at the notes**.
- Write every mistake in a **mistakes notebook**, with the correct method beside it.

> tip: Start each study session with ten minutes of questions from a chapter you finished last week. Coming back to old material after a gap, called spaced practice, makes it stick far better than reading it again.

### What a study day looks like in phase 1

| Time | What to do |
|---|---|
| Morning, 60–90 min | Numerical subject: new chapter, examples, practice |
| After school, 30 min | Quick review of yesterday's work |
| Evening, 60–90 min | Theory or language subject: new chapter, short answers |
| Before bed, 15 min | Read the mistakes notebook and formulas |

Three to four focused hours on a school day are enough. On Saturdays, add a longer session for the subject that is furthest behind.

## Phase 2, days 51 to 85: practise like the exam

Once every chapter has been covered, the goal changes from learning to performing.

- Solve **one full model paper per main subject each week** under exam conditions: a timer, a quiet room and no notes.
- Mark it honestly with the solutions, and give yourself the marks an examiner would, not the marks you hoped for.
- Turn every lost mark into an action: a chapter to revise, a formula to learn, or a type of question to practise.
- Keep **chapter practice** going for the chapters still marked okay or weak.

By the end of this phase you should know how long each section of each paper takes you, and which questions you tend to leave for last.

### Balance subjects by marks, not by feelings

It is natural to spend time on subjects you like. Instead, look at your last model paper results and give more time to the subjects with the lowest scores. Moving a weak subject from 50% to 70% improves your GPA more than moving a strong one from 85% to 88%.

## Phase 3, days 86 to 100: revise and rest

The last two weeks are for sharpening, not for new chapters.

- Revise from **short notes, formula sheets and your mistakes notebook**, not from the full textbook.
- Do a **timed paper every two or three days**, alternating subjects.
- Practise the questions you got wrong in phase 2 until you can solve them easily.
- Keep a steady routine and **sleep seven to eight hours**. Late nights before an exam cost more marks than they win.

> key: In the final week, stop starting new topics. Use the time to make what you already know fast and accurate.

## How to study a chapter well

Whatever the subject, the same four steps work:

1. **Understand:** read the notes and the worked examples slowly, and make sure each step makes sense.
2. **Recall:** close the notes and write the key points or formulas from memory.
3. **Practise:** solve questions without help, then check.
4. **Review:** come back after two or three days and again after a week.

Steps 2 and 3 feel harder than reading, and that is exactly why they work. Effort spent remembering is what builds memory.

## Using model papers the right way

Model papers are the closest you can get to the real exam before the real exam. Use them to learn three things:

- **The pattern:** which chapters appear, and how many marks each type of question carries.
- **Your timing:** where you are slow, and where you can save minutes.
- **Your mistakes:** the errors you repeat under pressure.

Do not only read solutions. Attempt the paper first, then compare. A paper you solved yourself teaches ten times more than one you read.

## Staying healthy and focused

- Keep your phone in another room during study sessions, or use it only for study apps.
- Take a short break every 45 to 50 minutes: stand up, drink water, look outside.
- Eat regular meals and get some daily movement. A short walk helps concentration.
- If you feel anxious, talk to a teacher, a parent or a friend. Exam stress is common, and sharing it helps.

## Your plan for this week

- Write your chapter list and mark every chapter strong, okay or weak.
- Choose your two subjects for each day.
- Finish one chapter in Maths or Science with its practice questions.
- Start your mistakes notebook.

A hundred days from now, the work you start this week will be the reason you walk into the exam hall calm and ready.
`,
  links: [
    {
      kind: "class",
      program: "see-grade-10",
      title: "Class 10 (SEE) subjects",
      text: "PDF notes, digital notes, model papers and practice for every SEE subject.",
    },
    {
      kind: "subject",
      program: "see-grade-10",
      subject: "compulsory-mathematics",
      view: "practice",
      title: "Compulsory Maths practice",
      text: "Practise chapter by chapter, with answers checked and explained.",
    },
    {
      kind: "page",
      href: "/model-papers?class=see-grade-10",
      title: "SEE model papers",
      text: "Full papers with solutions for your weekly timed practice.",
    },
    {
      kind: "page",
      href: "/exam-calendar",
      title: "Exam calendar",
      text: "Countdowns to SEE and other exams, and a BS–AD date converter.",
    },
  ],
  sources: [
    {
      title: "Dunlosky et al. (2013), Improving Students' Learning With Effective Learning Techniques",
      url: "https://journals.sagepub.com/doi/10.1177/1529100612453266",
    },
  ],
};

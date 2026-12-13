import type { BlogPostSource } from "../authoring.js";

export const post: BlogPostSource = {
  slug: "how-to-study-for-board-exams",
  title: "How to Study for Board Exams: 7 Methods Backed by Research",
  description:
    "Study smarter for SEE and NEB board exams with seven methods research supports: retrieval practice, spacing, mixed practice, worked examples, sleep and more.",
  category: "Study skills",
  kicker: "SEE · NEB · Study skills",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  reviewedBy: "Bhuwan Paneru",
  body: `
Many students study for hours and still feel unprepared. Usually the problem is not effort but method. Reading notes again and highlighting feel productive, yet research on learning has found them among the least effective ways to prepare for a test. The good news is that the methods that work are simple, free and can start today. Here are seven of them, and how to use each one for SEE or NEB.

## 1. Test yourself instead of reading again

Trying to remember something, without looking, strengthens memory far more than reading it again. Psychologists call this **retrieval practice**, and it is one of the best-supported findings in learning research.

How to use it:

- After studying a topic, close the book and write down everything you remember.
- Solve practice questions before checking the notes.
- Make question-and-answer cards for definitions and formulas.

> key: If studying feels easy, you are probably reading. If it feels a little hard, you are probably learning.

## 2. Space your study over days

Studying a topic for one hour on each of three days works better than three hours in one day. Coming back after a gap, when you have started to forget, makes memory last longer. This is called **spaced practice**.

How to use it:

- Review each new topic after one day, then after three days, then after a week.
- Start every study session with ten minutes on something from last week.
- Avoid cramming a whole subject the night before.

## 3. Mix different types of questions

Practising one type of question many times in a row feels smooth, but in the exam, questions come mixed. Practising mixed sets, called **interleaving**, teaches you to recognise which method each question needs.

How to use it: once you have learned several chapters of a subject, practise sets that mix questions from all of them, the way a model paper does.

## 4. Learn from worked examples, then fade them

For new problem types in maths, physics or accountancy, study a fully worked example first, then try a similar problem with the example covered, then a problem with no example at all. This takes you from understanding to doing.

## 5. Explain it in your own words

Asking yourself "why is this true?" and "how does this connect to what I already know?" builds understanding that lasts. Try explaining a topic out loud as if teaching a younger student. Wherever you get stuck is exactly what you need to study again.

## 6. Use your mistakes

Every wrong answer shows you something specific to fix. Keep a mistakes notebook: the question, what you did wrong, and the correct method. Read it twice a week and re-solve those questions. Students who learn from their mistakes improve much faster than students who only count their scores.

## 7. Sleep, move and take breaks

Sleep is when the brain stores what you learned during the day. Cutting sleep to study more often leaves you remembering less. Aim for seven to eight hours. Short breaks every 45 to 50 minutes, and some daily physical activity, also help you concentrate.

## What to stop doing

| Common habit | Why it does not help much | Do this instead |
|---|---|---|
| Reading notes again and again | Feels familiar, but familiarity is not memory | Close the notes and recall |
| Highlighting whole pages | Marks everything, decides nothing | Write questions in the margin |
| Cramming the night before | Memory fades within days | Spread study over weeks |
| Only studying favourite subjects | Weak subjects stay weak | Plan time by weakness |
| Studying with the phone nearby | Each check breaks focus | Keep it in another room |

## A one-week example for SEE or NEB students

| Day | Plan |
|---|---|
| Monday | New chapter in Maths: worked examples, then practice without notes |
| Tuesday | New chapter in Science; 10-minute recall of Monday's maths |
| Wednesday | English writing task; mixed maths questions from three chapters |
| Thursday | New chapter in a theory subject; recall Tuesday's science |
| Friday | Mistakes notebook: re-solve the week's wrong answers |
| Saturday | One timed model paper; mark it honestly |
| Sunday | Light review and rest |

## Build a weekly review routine

Good methods work best inside a simple routine. Once a week, for about thirty minutes:

1. Look back at what you studied this week and list the topics.
2. Test yourself on each topic for two or three minutes, without notes.
3. Mark each topic as remembered, partly remembered or forgotten.
4. Schedule the forgotten ones into the coming week.

This review turns separate study sessions into a system, and it shows you exactly where to spend your time.

## How to know your method is working

Do not judge your studying by how many hours you spent or how many pages you read. Judge it by results you can measure: can you answer questions on last week's chapters without notes? Are your model paper scores rising? Are the same mistakes disappearing from your mistakes notebook? If yes, your method is working. If not, change one thing at a time, such as more self-testing or more spacing, and check again after two weeks.

## Key points

- Testing yourself beats reading again.
- Spread study over days and weeks, and mix question types.
- Study worked examples, then solve problems on your own.
- Learn from every mistake, and protect your sleep.

These methods are not tricks. They are how memory works. Use them for a month and you will notice that what you study stays with you, which is exactly what a board exam needs.

Pick one method from this list and use it every day this week, such as closing your notes and writing what you remember after each chapter. Add a second method next week. Small changes, kept up, make the biggest difference by exam time.

`,
  links: [
    {
      kind: "page",
      href: "/tests",
      title: "Practice and tests",
      text: "Retrieval practice for every chapter, with answers checked and explained.",
    },
    {
      kind: "page",
      href: "/tests/create",
      title: "Build your own test",
      text: "Mix chapters, choose the number of questions and set a time limit.",
    },
    {
      kind: "page",
      href: "/model-papers",
      title: "Model papers",
      text: "Board-style papers for Class 10, 11 and 12, with solutions.",
    },
    {
      kind: "page",
      href: "/exams",
      title: "Mock tests",
      text: "Timed tests on the board's pattern, marked as soon as you submit.",
    },
  ],
  sources: [
    {
      title: "Dunlosky et al. (2013), Improving Students' Learning With Effective Learning Techniques",
      url: "https://journals.sagepub.com/doi/10.1177/1529100612453266",
    },
    {
      title: "Roediger and Karpicke (2006), Test-Enhanced Learning",
      url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x",
    },
    {
      title: "Cepeda et al. (2006), Distributed Practice in Verbal Recall Tasks",
      url: "https://doi.org/10.1037/0033-2909.132.3.354",
    },
  ],
};

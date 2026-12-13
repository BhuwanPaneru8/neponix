import type { BlogPostSource } from "../authoring.js";

export const post: BlogPostSource = {
  slug: "see-compulsory-maths-revision-guide",
  title: "SEE Compulsory Maths: Chapter-by-Chapter Revision Guide",
  description:
    "Revise SEE Compulsory Mathematics chapter by chapter: the key formulas, the question types to practise, and the common mistakes that cost marks in each chapter.",
  category: "SEE",
  kicker: "Class 10 · Maths",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  reviewedBy: "Bhuwan Paneru",
  body: `
Compulsory Maths is the subject where good preparation pays most reliably: the same types of questions come back every year, and every step you write can earn marks. This guide goes through the Class 10 syllabus chapter by chapter, with the formulas to know, the questions to practise and the mistakes to avoid.

## How to revise maths

- **Solve, do not read.** Maths is learned with a pencil. Read a worked example once, then close it and solve a similar question yourself.
- **Learn question types.** Each chapter has a small number of question types. List them and practise each until it is automatic.
- **Write every step.** Write the formula, substitute the values, simplify, and give the answer with its unit.
- **Check by substituting back.** For equations, put your answer back into the question. It takes seconds and catches most errors.

## Sets

Questions use Venn diagrams for two or three sets. The key formula for two sets is:

$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$

Draw the Venn diagram first and fill the middle region, $n(A \\cap B)$, before anything else. For "only A" use $n_o(A) = n(A) - n(A \\cap B)$, and for "neither" subtract the union from the universal set.

> mistake: Adding n(A) and n(B) without subtracting the overlap counts the common students twice.

## Compound interest

The amount after $T$ years at $R\\%$ a year, compounded yearly, is:

$A = P\\left(1 + \\frac{R}{100}\\right)^T$

For half-yearly compounding, use $\\frac{R}{2}$ and $2T$; for quarterly, use $\\frac{R}{4}$ and $4T$. Compound interest is $A - P$. Practise questions comparing simple and compound interest, and questions where the rate changes from one year to the next.

## Population growth and depreciation

Population growth uses the same idea as compound interest: $P_T = P\\left(1 + \\frac{R}{100}\\right)^T$. Depreciation reduces value, so the sign changes: $V_T = V\\left(1 - \\frac{R}{100}\\right)^T$.

> mistake: Using a plus sign for depreciation, or forgetting that the question may ask for the decrease, not the final value.

## Currency and exchange rate

Know the difference between the buying rate and the selling rate, and which one applies when you change money. Read each question carefully: is the bank buying foreign currency from you or selling it to you? Practise questions with commission and with currency devaluation or revaluation.

## Area and volume (mensuration)

Learn the surface area and volume of prisms, cylinders, cones, spheres and hemispheres, and of combined solids. For a cylinder: curved surface area $2\\pi rh$, volume $\\pi r^2 h$. For a cone: curved surface area $\\pi r l$, volume $\\frac{1}{3}\\pi r^2 h$, with slant height $l = \\sqrt{r^2 + h^2}$. For a sphere: surface area $4\\pi r^2$, volume $\\frac{4}{3}\\pi r^3$.

For combined solids, add only the surfaces that are on the outside. Check that all lengths are in the same unit before you start.

## Sequence and series

For an arithmetic sequence: $t_n = a + (n-1)d$ and $S_n = \\frac{n}{2}\\left[2a + (n-1)d\\right]$. For a geometric sequence: $t_n = ar^{n-1}$ and, for $r > 1$, $S_n = \\frac{a(r^n - 1)}{r - 1}$. Practise finding arithmetic and geometric means between two numbers.

## Quadratic equations

Solve by factorisation when you can, and by the formula when you cannot:

$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$

Word problems (ages, numbers, rectangles) are common. Define the unknown clearly, form the equation, solve it, and reject answers that make no sense, such as a negative length.

## Algebraic fractions and indices

Factorise numerators and denominators fully before cancelling. In indices, learn the laws: $a^m \\times a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$, $a^0 = 1$ and $a^{-n} = \\frac{1}{a^n}$. Many index equations are solved by writing both sides with the same base.

## Geometry: triangles, quadrilaterals, construction and circles

- **Triangles and quadrilaterals:** learn the theorems about parallelograms and triangles on the same base and between the same parallels, and practise writing proofs with a reason for every statement.
- **Construction:** keep a sharp pencil, compass and ruler; draw lightly first and keep construction arcs visible.
- **Circles:** learn the theorems on angles at the centre and circumference, angles in a semicircle, cyclic quadrilaterals and tangents.

> tip: In proofs, write statements and reasons in two columns. Examiners give marks for correct reasons, not only for the final conclusion.

## Trigonometry: height and distance

Draw a clear right-angled triangle for every question and mark the angle of elevation or depression. Use $\\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}}$ most often. Learn the values for 30°, 45° and 60°, and practise two-triangle questions where an observer moves.

## Statistics

Learn to find the mean, median and quartiles of grouped data, and to identify the modal class. Draw tables neatly with cumulative frequency, and show the formula you use. Check that class intervals are continuous before using the median formula.

## Probability

Probability is always between 0 and 1. Learn the addition law for mutually exclusive events and the multiplication law for independent events, and practise tree diagrams for questions with and without replacement.

> mistake: In "without replacement" questions, the total number of items goes down by one after the first draw.

## In the exam hall

Read the whole paper in the first few minutes and tick the questions you can solve quickly. Do those first: they build confidence and bank marks early. Keep an eye on the clock and move on from any question that takes far longer than its marks deserve; you can come back to it at the end. Write neatly, number every answer exactly as in the question paper, and draw a line under each finished answer. If a long question has several parts, attempt every part you can, because each part earns its own marks even if an earlier one went wrong.

Leave the last ten minutes for checking. Look for copying errors, signs that changed between lines, missing units and unanswered parts. These ten minutes often recover more marks than anything else you could do with them.

## A two-week maths revision plan

| Days | Chapters |
|---|---|
| 1–2 | Sets; compound interest |
| 3–4 | Population growth and depreciation; currency and exchange |
| 5–6 | Area and volume |
| 7–8 | Sequence and series; quadratic equations |
| 9–10 | Algebraic fractions; indices |
| 11–12 | Triangles, quadrilaterals, construction, circles |
| 13 | Trigonometry; statistics; probability |
| 14 | One full model paper under exam conditions |

Repeat the cycle with harder questions, and spend extra days on any chapter where you lost marks in the model paper.
`,
  links: [
    {
      kind: "subject",
      program: "see-grade-10",
      subject: "compulsory-mathematics",
      view: "digital",
      title: "Compulsory Maths digital notes",
      text: "Every chapter explained topic by topic, with worked examples.",
    },
    {
      kind: "subject",
      program: "see-grade-10",
      subject: "compulsory-mathematics",
      view: "practice",
      title: "Compulsory Maths practice and tests",
      text: "Chapter practice with instant answers, and timed mock tests.",
    },
    {
      kind: "subject",
      program: "see-grade-10",
      subject: "compulsory-mathematics",
      view: "papers",
      title: "Compulsory Maths model papers",
      text: "Board-style papers with solutions.",
    },
    {
      kind: "subject",
      program: "see-grade-10",
      subject: "optional-mathematics",
      title: "Optional Mathematics",
      text: "Notes and practice for Optional Maths, chapter by chapter.",
    },
  ],
  sources: [],
};

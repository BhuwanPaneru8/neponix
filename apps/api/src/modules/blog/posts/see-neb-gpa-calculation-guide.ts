import type { BlogPostSource } from "../authoring.js";

export const post: BlogPostSource = {
  slug: "see-neb-gpa-calculation-guide",
  title: "How to Calculate SEE & NEB GPA in Nepal (CDC 2078 Guide)",
  description:
    "Step-by-step guide to calculating SEE Class 10 and NEB Class 11–12 GPA under Nepal's CDC Letter Grading Directive 2078, with NG rules and worked examples.",
  category: "SEE",
  kicker: "SEE & NEB · Grading",
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
  reviewedBy: "Bhuwan Paneru",
  body: `
Students across Nepal often ask how percentage marks turn into a Grade Point Average (GPA) in SEE and NEB Class 11 and 12. Under the **Letter Grading Directive 2078** issued by the Curriculum Development Centre (CDC), GPA is not a simple average of percentages. Instead, each subject is converted into a letter grade and grade point, weighted by credit hours, and checked separately against minimum passing thresholds in theory and practical exams.

Knowing the exact formula helps you set realistic mark targets before exam day and avoid unexpected **NG (Not Graded)** results.

## The CDC 2078 letter grading scale

Every subject's total percentage determines its final letter grade and grade point on a 4.0 scale:

| Percentage | Grade | Grade point | Achievement level |
|---|---|---|---|
| 90 and above | A+ | 4.0 | Outstanding |
| 80 to below 90 | A | 3.6 | Excellent |
| 70 to below 80 | B+ | 3.2 | Very good |
| 60 to below 70 | B | 2.8 | Good |
| 50 to below 60 | C+ | 2.4 | Satisfactory |
| 40 to below 50 | C | 2.0 | Acceptable |
| 35 to below 40 | D | 1.6 | Basic |
| Below 35 | NG | 0.0 | Not graded |

Unlike older percentage divisions, there is no E grade. Any score under 35% in theory or under 40% in internal/practical assessment turns the entire subject into **NG**, even if the combined percentage looks above 40%.

## Minimum marks needed to avoid NG

In most SEE and NEB subjects, 100 full marks are divided into **75 marks for theory** and **25 marks for practical or internal assessment**. Both components have independent passing minimums:

- **Theory minimum (35%):** At least **26.25 out of 75** in the written board paper (or 35 out of 100 in non-practical subjects such as compulsory mathematics when internal marks are assessed separately).
- **Practical / Internal minimum (40%):** At least **10 out of 25** in practical exams, project work, and school records.

> warning: Even if you score 25 out of 25 in practicals and 25 out of 75 in the written exam (50 out of 100 overall), missing the 35% theory mark results in NG for that subject.

## The credit-hour weighted GPA formula

Your final GPA combines each subject's **grade point** weighted by its **credit hours**:

$$\\text{GPA} = \\frac{\\sum (\\text{Credit Hour}_i \\times \\text{Grade Point}_i)}{\\sum \\text{Credit Hour}_i}$$

Because different subjects carry different weekly credit hours (commonly 4 or 5 credit hours for core SEE subjects and varying 3–5 credit hours in NEB Science and Management), doing well in a 5-credit-hour subject lifts your overall GPA noticeably more than a 3-credit-hour subject.

## Worked example: SEE Class 10 GPA calculation

Suppose a Class 10 student earns the following combined percentages and grades across 6 subjects (plus an optional subject) totaling 32 credit hours:

1. **English (5 credit hours):** 82% gives grade **A** ($3.6$). Weighted points: $5 \\times 3.6 = 18.0$.
2. **Nepali (5 credit hours):** 74% gives grade **B+** ($3.2$). Weighted points: $5 \\times 3.2 = 16.0$.
3. **Compulsory Mathematics (5 credit hours):** 91% gives grade **A+** ($4.0$). Weighted points: $5 \\times 4.0 = 20.0$.
4. **Science and Technology (5 credit hours):** 86% gives grade **A** ($3.6$). Weighted points: $5 \\times 3.6 = 18.0$.
5. **Social Studies (4 credit hours):** 71% gives grade **B+** ($3.2$). Weighted points: $4 \\times 3.2 = 12.8$.
6. **Optional I Mathematics (4 credit hours):** 90% gives grade **A+** ($4.0$). Weighted points: $4 \\times 4.0 = 16.0$.
7. **Optional II Computer Science (4 credit hours):** 85% gives grade **A** ($3.6$). Weighted points: $4 \\times 3.6 = 14.4$.

Now add the weighted points: $18.0 + 16.0 + 20.0 + 18.0 + 12.8 + 16.0 + 14.4 = 115.2$. Divide by the total credit hours ($32$):

$$\\text{GPA} = \\frac{115.2}{32} = 3.60$$

Notice that scoring A+ in Compulsory Mathematics added $2.0$ full weighted points compared to a B+ ($5 \\times 0.8 = 4.0$ difference), which raised the final GPA by over $0.12$.

## How NEB Class 11 and 12 GPA works

NEB Class 11 and Class 12 follow the exact same **Letter Grading Directive 2078** thresholds. Students in Science (Physics, Chemistry, Biology or Mathematics, English, Nepali) and Management (Accountancy, Economics, Business Studies, English, Nepali, Optional Mathematics or Social Studies) take subjects worth varying credit hours. Each subject still requires **35% in written theory** and **40% in practical/internal** before a passing grade point is assigned.

> tip: In theory-heavy papers like Physics, Chemistry, and Accountancy, securing 24–25 out of 25 in practical files and viva exams means you only need 65–66 out of 75 in theory to cross the 90% A+ boundary.

## What happens if you get NG in one or two subjects?

Getting an NG does not show up as a numerical GPA; instead, the certificate records NG until the failed subject is cleared. Under current NEB rules, students with NG in **up to two subjects** can sit the **grade increment (supplementary) examination** held shortly after results are published, rather than repeating all subjects the next academic year. If more than two subjects receive NG, all non-graded subjects are retaken in the following board cycle.

## Common mistakes students make when estimating GPA

- **Using simple averages:** Adding all grade points and dividing by 6 or 7 gives an inaccurate GPA whenever credit hours differ. Always multiply by credit hours first.
- **Ignoring theory vs practical splits:** Checking only the total out of 100 hides theory risk in subjects where internal assessment is generous.
- **Confusing old percentage cut-offs:** 80% is A ($3.6$), not A+; 90% and above is required for A+ ($4.0$).
- **Rounding too early:** Sum all weighted credit points first, divide once at the end, and round to two decimal places.

## Key points

- **A+ ($4.0$)** starts at **90%**, while **NG** occurs below **35% theory** or below **40% practical/internal**.
- **GPA** is always a **credit-hour weighted average** of subject grade points, never a direct percentage average.
- High-credit subjects like **Mathematics, Science, English, and Nepali** carry the largest weight in your final GPA.
- Test your own marks instantly with Neponix's free offline GPA Calculator, which applies the official CDC 2078 rules automatically.
`,
  links: [
    {
      kind: "page",
      href: "/gpa-calculator",
      title: "SEE & NEB GPA Calculator",
      text: "Enter your theory and practical marks to calculate weighted GPA with NG checks.",
    },
    {
      kind: "class",
      program: "see-grade-10",
      title: "Class 10 (SEE) notes & papers",
      text: "Free chapter notes, solved examples, model papers and practice for every SEE subject.",
    },
    {
      kind: "class",
      program: "neb-grade-12",
      title: "Class 12 (NEB) notes & papers",
      text: "Complete Science and Management notes, model questions and timed mock exams.",
    },
    {
      kind: "page",
      href: "/exam-calendar",
      title: "Nepal Exam Calendar & BS–AD Converter",
      text: "Check upcoming SEE, NEB and grade increment exam windows in BS and AD dates.",
    },
  ],
  sources: [
    {
      title: "Curriculum Development Centre (CDC) — Letter Grading Directive 2078",
      url: "https://moecdc.gov.np/",
    },
    {
      title: "National Examinations Board (NEB), Nepal",
      url: "https://www.neb.gov.np/",
    },
  ],
};

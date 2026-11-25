# Stage 1: Plan Review and Upgrades

**Status:** Parked proposals, not adopted (founder decision 2026-11-25). Nothing here is part of the plan until it is explicitly approved.
**Date:** 2026-11-25
**Builds on:** [01-stage1-strategic-foundation.md](01-stage1-strategic-foundation.md), [02-stage1-research-findings.md](02-stage1-research-findings.md)

I reviewed the plan as it stands and looked for what is missing, wrong, or too weak to carry the next stages. Below are the gaps, ordered by how much they matter, and the upgrades I'm making. Items marked **[K]** are general knowledge that still needs checking.

---

## Summary

| #   | Gap                                                                                                                     | Severity                                   | Upgrade                                                                                   |
| --- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------- |
| 1   | **Nothing on how students will find us.** The incumbent (Ambition Guru) has distribution; we have none.                 | Critical                                   | Distribution strategy (§1)                                                                |
| 2   | **The timeline ignores the school calendar.** Launching in Oct 2027 meets Grade 10 students halfway through their year. | High                                       | Release content in syllabus order and start a beta at the start of the academic year (§2) |
| 3   | **The pilot has no success criteria.** Without thresholds it can't tell us anything.                                    | High                                       | Hypotheses, metrics, go/no-go (§3)                                                        |
| 4   | **No definition of a "good lesson" or "good question."** Teachers would each produce something different.               | High                                       | Learning design standard v1 (§4)                                                          |
| 5   | **No answer to "who do I ask when I'm stuck?"**, one of students' biggest needs                                         | Medium                                     | Test demand for doubt-solving in the pilot (§5)                                           |
| 6   | **No requirements for the Nepali language and maths** (Devanagari plus formulas, Romanized search)                      | Medium                                     | Language requirements (§6)                                                                |
| 7   | **No content IP protection.** Teachers' work isn't contractually ours yet.                                              | Medium (cheap to fix now, expensive later) | Contributor agreements from day one (§7)                                                  |
| 8   | **Seasonality.** SEE demand peaks Jan–Mar; the rest of the year could be empty.                                         | Medium                                     | Year-round plan (§8)                                                                      |
| 9   | **No statement of what makes us hard to copy**                                                                          | Medium                                     | Moat statement (§9)                                                                       |
| 10  | **No risk register yet**                                                                                                | Medium                                     | Risk register v0 (§10)                                                                    |

---

## 1. Distribution: the biggest gap

A better product with no distribution loses to a good-enough product that people already know about. Nepali students already spend their time on **YouTube, TikTok and Facebook**, and teachers already have their students' attention. Plan around that instead of expecting students to find an app.

| Channel                                                                              | Role                                                                                                            | Cost                  | Priority                                   |
| ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- | --------------------- | ------------------------------------------ |
| **YouTube and short video** (free chapter explanations, "most-missed SEE questions") | Top of funnel. Every video links to free practice on our platform. Content we make anyway, used twice.          | Low                   | **Essential now**, starting with the pilot |
| **Teachers** (our network, and later any teacher)                                    | Teachers assign our practice sets to their class and see results. They become the channel, not the competition. | Low                   | **Essential now**                          |
| **Community schools**                                                                | Free teacher view → class-wide adoption → sponsored licences                                                    | Medium (field visits) | Start in 2027                              |
| **Private schools**                                                                  | Paid licences                                                                                                   | Medium                | After launch                               |
| **Search** (SEO for "Class 10 science chapter X solutions" etc.)                     | Long-term, compounding traffic; server-rendered public content pages                                            | Low                   | Built into the architecture                |
| **Paid ads**                                                                         | Only to test messages                                                                                           | –                     | Do not rely on                             |

**Implications for the architecture:**

- Public, **indexable chapter and question pages**: free content is discoverable without logging in.
- Share links that open straight to a practice set.
- A **teacher "assign and see results"** flow moves up to the MVP, in its simplest form.

## 2. Align with the school calendar [K: the academic year starts in Baisakh, around mid-April]

SEE 2084 students start Grade 10 in **Baisakh 2084 (April 2027)**. Launching everything in October 2027 misses the first half of their year. And producing a whole syllabus before launch is the most expensive way to start.

**Upgrade: "just-in-time" content in syllabus order.**

| When                | What                                                                                     |
| ------------------- | ---------------------------------------------------------------------------------------- |
| Jan–Mar 2027        | Direct-to-student pilot, one subject (unchanged)                                         |
| Apr–Jun 2027        | MVP build. Produce the **first units** of 3–4 subjects in the order schools teach them.  |
| **~Jul 2027**       | **Public beta.** Content released unit by unit, just ahead of what schools are teaching. |
| Oct 2027 – Mar 2028 | All units complete; mock exams and revision mode for the SEE 2084 season                 |

This spreads content cost over time, gets real users months earlier, and makes the platform useful all year, not just in revision season. It also needs a **teaching-order map** (which unit is taught in which month), which the academic lead produces.

## 3. Pilot hypotheses and go/no-go criteria

The thresholds below are initial targets [A], to be revised after the first two weeks.

| Hypothesis                                     | Metric                                                                    | Target                                             |
| ---------------------------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------- |
| H1. Students will practise, not just watch     | % of registered students who complete ≥3 practice sets                    | ≥40%                                               |
| H2. Practice with explanations improves scores | Mean score gain from a diagnostic test to a mock exam for the same topics | ≥10 percentage points                              |
| H3. Nepali-first explanations work             | Preference poll and completion rate by language version                   | Clear preference, plus completion at least as high |
| H4. Students come back without being pushed    | Students active in ≥3 separate weeks                                      | ≥25%                                               |
| H5. Content cost is sustainable                | Real cost per finished lesson and per verified question                   | Within the Stage 1 estimate (NPR 2–8M per segment) |
| H6. Teachers will share it                     | Teachers in the network who share it with their class                     | ≥50%                                               |

**Decision rule:** if H1 and H2 pass, proceed to the MVP. If they fail, fix the content format before writing platform code.

**Required pilot instruments:** a short diagnostic test before practice, a mock exam after, and a 5-question student survey.

## 4. Learning design standard v1

Every lesson and question follows one structure, so quality is consistent and reviewers check against a list rather than taste.

**A lesson (one topic, 5–12 minutes of attention):**

1. **Objective:** "After this you can…", one or two lines.
2. **Hook:** a familiar Nepali example or a likely exam question.
3. **Explanation:** short video _or_ text with diagrams. Video only where motion or demonstration actually helps.
4. **Worked example(s)**, step by step.
5. **Check yourself:** 2–3 quick retrieval questions with instant feedback.
6. **Key points:** a summary of 5 lines or fewer, which doubles as revision notes.
7. **Common mistakes** in this topic.

**A question:**

- tagged by subject, chapter, topic, difficulty, type, and exam relevance (past-paper reference where there is one);
- has a correct answer, a **step-by-step explanation**, and, for MCQs, a reason why each wrong option is wrong;
- passes **two-person verification** (author plus reviewer) before it is published;
- carries a language version and links to its paired translation.

**Research-backed rules:**

- **Retrieval practice** after every lesson.
- **Spaced review** of earlier topics in practice sets: about 20% of questions come from earlier chapters.
- **Interleaved** mock exams.
- **Immediate, explanatory feedback.**
- **No points or streak games** that reward clicking over learning. A simple record of study days is acceptable.

## 5. Doubt-solving: test before building

"I'm stuck and there's no one to ask" is one of the strongest pains students feel. A full Q&A system is expensive to moderate, and AI tutors are risky on accuracy. So we test demand first.

- **Pilot:** one moderated channel, for example a Viber/WhatsApp community or a simple form, answered by a paid teacher within 24 hours. Measure the volume, the types of questions, and the cost per answer.
- **The data decides the design.** If most doubts cluster around the same questions, better explanations solve them more cheaply. A "Ask about this question" button attached to each question comes later, as **Important next**. AI-assisted answers come only once a verified answer bank exists to draw on (see Stage 1 §8, principle 6).

## 6. Requirements for the Nepali language and maths

These are easy to get wrong and expensive to fix later, so they go into the Stage 4 tech requirements now:

- **Devanagari and maths/science notation in the same line** (e.g. KaTeX/MathML with Nepali text). Test it on low-end Android browsers.
- **Search that handles Unicode Nepali, English, and Romanized Nepali** ("bal ra gati" → बल र गति). Students type in all three.
- Support for **Nepali numerals** (०-९) and English numerals, chosen per content item.
- A **subset web font** for Devanagari to keep pages small.
- UI copy written in Nepali by a person, not machine-translated.

## 7. Content IP and contributor agreements

Before any teacher produces pilot content:

- a **contributor agreement**: IP assigned to the company (or an exclusive licence), payment per approved unit, quality and revision obligations, and attribution rights;
- a **rights check on existing content** (Stage 1 §11.2);
- a policy on **using CDC textbooks and NEB past papers**: link and reference rather than copy, pending legal advice.

This costs a few days of a lawyer's time now. Without it, the content library, which is the company's main asset, is legally fragile.

## 8. Seasonality and year-round use

- **During the school year (Baisakh–Poush):** chapter-by-chapter learning and practice that follows the teaching-order map, plus teacher-assigned practice.
- **Revision season (Magh–Chaitra):** mock exams, weak-topic revision, past-paper practice.
- **After SEE (Baisakh–Jestha):** a natural gap. Do **not** run bridge courses (regulatory risk; see 02 §3). Optionally offer free "Grade 11 readiness" foundational content, once the ban's scope is clarified.
- **Expansion that smooths the year:** Grade 9 (the foundation for Grade 10) is the cheapest next segment, because the subjects, teachers and question-bank structure are shared.

## 9. Moat: why someone else can't simply copy us

Content can be copied over time. The things that compound are:

1. **A verified, finely tagged question bank** with explanations: tens of thousands of items, each with a review history.
2. **Learning data:** which questions students fail, which explanations fix it. Over time this makes our content measurably better and powers trustworthy personalisation.
3. **Teacher and school relationships.** Once a teacher's class uses us, switching costs are real.
4. **Trust:** no ads, accurate content, and visible teacher and reviewer credentials on every lesson.

Strategy should invest where these compound, and avoid features that don't build any of them.

## 10. Risk register v0

| #   | Risk                                                        | Likelihood | Impact | Mitigation                                                                                |
| --- | ----------------------------------------------------------- | ---------- | ------ | ----------------------------------------------------------------------------------------- |
| R1  | Founder bandwidth (solo)                                    | High       | High   | Hire the tech lead and academic lead early; buy SaaS for operations; strict scope         |
| R2  | Can't hire a strong tech lead                               | Medium     | High   | Start recruiting now; consider equity; use the pilot (no code) to buy time                |
| R3  | Content cost or time overruns                               | High       | High   | Standard v1 (§4), pay per approved unit, just-in-time release (§2)                        |
| R4  | The incumbent copies the practice-first approach            | Medium     | Medium | Moat (§9); focus on the community-school / Nepali-medium segment they don't prioritise    |
| R5  | Regulation: provincial SEE, coaching ban extended to online | Medium     | Medium | `Exam` separate from `Curriculum` (D-007); position as curriculum learning; legal watch   |
| R6  | Low retention outside exam season                           | High       | Medium | Year-round plan (§8), teacher-assigned practice                                           |
| R7  | Content accuracy errors damage trust                        | Medium     | High   | Two-person verification, an error-report button on every item, a published correction SLA |
| R8  | Poor video performance on Nepali networks                   | Medium     | Medium | Text-first lessons, CDN latency tests (02 §9), offline downloads                          |
| R9  | Minors' data or privacy incident                            | Low        | High   | Collect minimal data, parental consent, security baseline in Stage 4                      |
| R10 | Self-funding runs out before revenue                        | Medium     | High   | Narrow scope, early school and CSR conversations, a 12-month burn plan in Stage 7         |

---

## What I deliberately did not add

- **AI tutor or chatbot:** still "future opportunity" until a verified answer bank and learning data exist (§5).
- **A native app and offline video at the pilot stage:** the pilot uses web/PWA plus PDFs. The mobile technology decision stays in Stage 4.
- **Gamification, leaderboards, social features:** they don't build the moat or improve learning.
- **Live classes:** expensive, and the incumbent's strength. This could be revisited as a paid add-on later.

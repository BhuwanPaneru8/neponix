# Stage 1: Desk Research Findings

**Status:** v0.1, desk research only (no interviews yet)
**Date:** 2026-11-25
**Builds on:** [01-stage1-strategic-foundation.md](01-stage1-strategic-foundation.md)

> **Confidence key.** **[V]** means reported consistently by several outlets or found in official docs. **[P]** means one or two secondary sources, plausible but not yet checked against the primary source. **[?]** means sources conflict or the status is unknown. Before any number goes into a funding deck, check it against the primary source: NEB, MoEST, the Economic Survey, NTA, or the provider's own docs.

---

## Summary: what changes because of this research

| #   | Finding                                                                                                                                                   | Consequence                                                                                                                                                                 |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Free SEE content is already available.** Ambition Guru offers free SEE prep and claims 830k+ app users; Kullabs offers free notes for Grades 6–12.      | "Free SEE content" is **not** a differentiator on its own. We need a sharper wedge (see §6).                                                                                |
| 2   | **About 146,500 regular SEE students are non-graded every year** (pass rate 65.98%), and **62% of students attend community schools.**                    | Strongest unmet need: **community-school, mostly Nepali-medium students at risk of failing**, especially in the hardest subjects.                                           |
| 3   | **SEE governance is in flux.** The School Education Bill proposes moving SEE to the provinces; final passage is unconfirmed.                              | The content model must keep **curriculum** separate from **exam body**, so up to 7 provincial exam variants can sit on one national curriculum.                             |
| 4   | **In March 2026 the government moved to ban entrance-prep and bridge courses up to Grade 12.** The notice was partly withdrawn and its status is unclear. | Regulatory risk for "entrance coaching" aimed at school students. Position the product as curriculum learning, not coaching. Entrance prep slides further down the roadmap. |
| 5   | **The next SEE exam is around the first or second week of Chaitra 2083 (≈ mid-March 2027)**, about 16 weeks from now.                                     | Too soon for a full platform, but **ideal for a focused pilot** (practice + mock exams in 1–2 subjects).                                                                    |
| 6   | **Asia CDN pricing is higher than I first assumed** (Bunny Standard: $0.03/GB in Asia; the Volume tier is $0.005/GB but has only 10 PoPs).                | Video costs per learner may be 2–3× my Stage 1 estimate on the standard tier. This strengthens the case for **text-first content and offline downloads**.                   |

---

## 1. Size of the school exam market

| Metric                               | Figure                                                                        | Confidence |
| ------------------------------------ | ----------------------------------------------------------------------------- | ---------- |
| SEE 2082 candidates (regular)        | **430,667**                                                                   | [V]        |
| SEE 2082 candidates (all categories) | 512,421 reported by one outlet; the gap from the regular count is unexplained | [?]        |
| SEE 2082 pass (graded) rate          | **65.98%**: 284,160 graded, **146,507 non-graded**                            | [V]        |
| SEE 2082 results published           | 12 May 2026                                                                   | [V]        |
| Grade 12 (NEB) 2082 candidates       | **≈511,000** in total (396,347 regular + 114,640 partial)                     | [V]        |
| Grade 12 2082 pass rate              | 61.17%                                                                        | [V]        |
| Grade 12 supplementary exam          | 104,026 sat, 76,367 passed                                                    | [P]        |
| IOE engineering entrance 2082        | ≈11,500 applicants for **4,344 seats**                                        | [P]        |
| MECEE-BL (medical) 2082              | Results published Nov 2025; no candidate count found                          | [?]        |

**Interpretation:**

- SEE and Grade 12 are each a cohort of **~400–500k students every year**.
- Engineering entrance is roughly **40× smaller** than SEE. Entrance prep pays better per student, but it is a small market with heavy competition, and it now carries regulatory risk (§3).
- Grade 12 has a large **partial/re-take population** (≈115k plus ≈104k supplementary). These are students who failed one or more subjects and need targeted remediation. This is a strong future segment.

## 2. School landscape

| Metric           | Figure                                                                                         | Confidence                                                                     |
| ---------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Schools          | 35,951 in total: 25,623 community, 8,941 institutional (private), 1,387 religious              | [V] (Economic Survey FY 2025/26; one CEHRD-based report says 27,010 community) |
| Enrollment split | **62% community** (4.38M) / **38% private** (2.66M); ten years ago it was 80/20                | [V]                                                                            |
| Trend            | Community schools shrinking through mergers, migration, and demand for English-medium teaching | [V]                                                                            |

**Interpretation:**

- **Students:** most still study in community schools, where teaching is often in Nepali. This is the largest and most underserved group, and the group the mission is about.
- **Schools as customers:** private schools are a growing, paying B2B channel.
- **Business model:** this supports the free core for students plus paid school licences.

## 3. Policy and regulation

**School Education Bill (replacing the 1971 Education Act)** [?]

- 2025 drafts went back and forth: a subcommittee proposed scrapping SEE, then the full committee (June 2025) kept SEE but moved it to provincial level, effective once each province passes its own law. A later draft mentions Grade 8 and Grade 10 exams at local level.
- The committee passed the bill in Aug 2025 over dissent. **I found no confirmation of final enactment as of Nov 2026.**
- **Design implication:** up to **7 provincial SEE variants**, possibly with differing paper formats and question styles, while the CDC curriculum most likely stays national. `Exam` must be its own entity, linked to `Curriculum`, not baked into it.

**Ban on entrance-prep and bridge courses (March 2026)** [?]

- MoEST announced a halt to entrance preparation and bridge courses for students up to Grade 12, from Baisakh 1, 2083 (14 April 2026). The reasons given were harm to students and the financial burden on families.
- The scope was disputed, the notice was pulled from the ministry website after backlash, and later reports conflict. Some institutes closed anyway.
- **It is unclear whether online offerings are covered.** Treat this as a live regulatory risk for any product marketed as "entrance coaching" or a "bridge course" to school students.

**Data protection** [P]

- The Individual Privacy Act 2075 (2018) and the Privacy Regulation 2077 require **consent before collecting or processing personal data**, but they do not define consent or set rules specific to children.
- **Our policy:** treat under-16s as needing parental consent anyway, collect minimal data, and never share or sell it. A Nepali lawyer should confirm this, and check whether newer data legislation applies, before launch.

## 4. Competitors (first pass, to be confirmed by hands-on teardown)

| Player                                      | What we know                                                                                                                                                                                                                           | Confidence |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| **Ambition Guru**                           | Market leader in app-based exam prep. Claims 830k+ students (recruiting post). Free SEE prep site claiming reach in all 7 provinces. Freemium app with in-app purchases. Hiring 30–50 staff a month; planning an international launch. | [P]        |
| **MeroSchool**                              | Vernacular video courses on a subscription (Rs 999/30 days up to Rs 4,999/year on the latest listing). An older report said ~29k enrolled and ~500 paid. Has moved towards skills courses.                                             | [P]        |
| **Kullabs**                                 | Free notes and content for Grades 6–12.                                                                                                                                                                                                | [P]        |
| **Midas eClass, MeroGurukul**               | K-12 digital content sold mainly to schools (smart-class model).                                                                                                                                                                       | [P]        |
| **YouTube teachers, guide-book publishers** | Free or cheap and very widely used. They are the real default.                                                                                                                                                                         | [P]        |

**Pattern:** the market already has _free content_ (Kullabs, Ambition Guru SEE, YouTube) and _paid coaching apps_ (Ambition Guru, MeroSchool). What I could not find anyone clearly doing well:

- a **practice-first** system for **community-school / Nepali-medium** students: a verified question bank, explained solutions, and weak-topic tracking;
- that works on **low bandwidth / offline**;
- with a **teacher view that community schools can actually use**.

This gap is a hypothesis, to be tested in interviews and the teardown.

## 5. Devices and connectivity

| Metric                               | Figure                                                               | Confidence |
| ------------------------------------ | -------------------------------------------------------------------- | ---------- |
| Households with a smartphone         | 85.1% (NMICS 2024/25)                                                | [P]        |
| Households with internet             | 82%                                                                  | [P]        |
| Individuals using the internet       | ~56% (DataReportal, end of 2025)                                     | [P]        |
| Mobile broadband subscriptions       | ~94% of population (NTA); subscriptions, not people                  | [P]        |
| Average mobile data per subscription | 17.6 GB/month (ITU)                                                  | [P]        |
| Data affordability                   | Mobile data basket at 2–2.9% of GNI per capita (ITU; baskets differ) | [P]        |
| 4G                                   | Growing fast, but users report slow speeds and patchy coverage       | [P]        |

**Interpretation:**

- **Households have phones, individuals often don't.** The gap between 85% of households owning a smartphone and 56% of individuals using the internet strongly suggests **shared family phones**.
- **Design for:** quick login and logout or profiles, small app size, offline content, and no assumption of continuous connection.
- **Mobile data is not cheap** relative to income. This confirms the text-first, low-resolution, download-once approach.

## 6. Payments (only needed once something is paid)

| Provider              | Integration                                                  | Verification model                                                                              | Onboarding                                                |
| --------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| **Khalti**            | Official ePayment docs for web and mobile, with a sandbox    | The callback is followed by a **server-side lookup API**; payment links expire after 60 minutes | Merchant agreement + KYC                                  |
| **eSewa**             | ePay merchant API, staging then live                         | **Server-side verification API** before delivering the service                                  | Online merchant onboarding                                |
| **ConnectIPS (NCHL)** | Official gateway docs                                        | Redirect carries a TXNID only; **merchant must call the validation API**                        | NCHL merchant registration                                |
| **Fonepay**           | Dynamic QR through partner banks; public API docs are scarce | Verification endpoint exists (second-hand docs)                                                 | Through an acquiring bank; integration fees via resellers |

**Implications:**

- All four providers follow the same pattern: **never trust the redirect; verify server-side; make verification idempotent.** One internal payment adapter can cover all of them.
- **Start with Khalti + eSewa.** They have the best documentation and the widest wallet reach. Add ConnectIPS for bank transfers from schools.
- **Payments are not needed for the MVP** if the launch is free.

## 7. Revised media cost model

Using Bunny's published rates [V]: Standard Asia $0.03/GB; Volume $0.005/GB up to 500 TB, then $0.004/GB.

| Monthly active learners | Video traffic (1.6 GB each) | Standard Asia | Volume tier |
| ----------------------- | --------------------------- | ------------- | ----------- |
| 10,000                  | 16 TB                       | ~$480/mo      | ~$80/mo     |
| 100,000                 | 160 TB                      | ~$4,800/mo    | ~$800/mo    |
| 1,000,000               | 1.6 PB                      | ~$48k/mo      | ~$6–7k/mo   |

**Notes:**

- The Volume tier has only 10 PoPs, so **latency and stalling from Nepal must be tested on real networks.**
- Halving video share through text-first lessons, using 240p/360p encodes, and offline caching each cut this roughly linearly.
- At 100k learners, media costs **$0.01–0.05 per learner per month**. The core conclusion stands: **the marginal cost of a learner is small, and the fixed costs are content and people.**

---

## 8. Updated recommendation

**Segment (D-001, revised):** keep **SEE / Grade 10**, but narrow the positioning:

> **Practice-first SEE preparation for community-school and Nepali-medium students, built to work on shared phones and weak connections, so that fewer students end up non-graded.**

- **Why this wedge:**
  - the largest underserved group (62% of enrollment);
  - a measurable outcome (graded vs non-graded);
  - competitors focus on video and coaching, not verified practice;
  - funders such as CSR, donors and government care about pass rates in community schools.
- **Subjects first:** the compulsory subjects with the highest share of non-graded results. Likely Compulsory Mathematics, Science and English; **confirm this with NEB subject-wise data.**
- **Bilingual:** Nepali-first explanations, with English terms alongside.

**Timeline (new D-008):**

| When                    | What                                                                                                                                                                                                                                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dec 2026 – mid-Mar 2027 | **SEE 2083 pilot (minimal code or no code):** 1–2 subjects, a verified question bank organised by chapter, 3–5 full mock papers with explained solutions, delivered as a light web page or PWA plus PDFs, with 3–10 partner community schools. Measure: usage, mock score improvement, and which questions students fail. |
| Apr – Sep 2027          | Build the MVP platform, informed by the pilot data. Produce full content for 3–4 subjects in parallel.                                                                                                                                                                                                                    |
| Oct 2027 – Mar 2028     | Full launch for the SEE 2084 revision season. Onboard schools before Dashain/Tihar.                                                                                                                                                                                                                                       |

**Deprioritised:** entrance prep and bridge courses (small market, regulatory risk, strong incumbent). The Grade 12 partial/re-take segment becomes the first expansion candidate.

---

## 9. Still unknown (needs primary sources or interviews)

1. NEB **subject-wise non-graded rates** for SEE. This decides which subjects come first.
2. Final status of the School Education Bill and its timeline for provincial SEE.
3. Whether the coaching ban covers online and free offerings.
4. Ambition Guru's actual SEE product depth and quality (hands-on teardown).
5. Real study behaviour of community-school students: device sharing, study time, language preference, what they use today (interviews).
6. Copyright status of CDC textbooks and NEB past papers.
7. Willingness of private and community schools to adopt a teacher view, and to pay for it.
8. Latency of Bunny Volume vs Standard vs Cloudflare from NTC and Ncell networks.

---

## Sources

**Exams:**

- [Himalayan Times: SEE results 65.98% graded](https://thehimalayantimes.com/education/see-results-6598-pc-students-graded)
- [myRepublica: NEB publishes SEE 2082 results](https://myrepublica.nagariknetwork.com/news/neb-publishes-see-2082-results-nearly-66-percent-pass-73-28.html)
- [eKantipur: SEE 2082 results](https://ekantipur.com/Education/2026/05/11/en/see-2082-results-announced-6598-percent-pass-rate-20-04.html)
- [Edusanjal: Grade 12 results 2082](https://edusanjal.com/news/grade-12-results-2082-published/)
- [CollegeNP: NEB Class 12 results 2082](https://www.collegenp.com/news/neb-class-12-results-2082-published)
- [Edusanjal: IOE applications up 11% in 2082](https://edusanjal-frontend.pages.dev/news/ioe-entrance-exam-applications-surge-by-11-in-2082)
- [Edusanjal: MECEE-BL 2026 results](https://edusanjal.com/news/mecee-bl-2026-entrance-result-published/)
- [Educate Nepal: SEE 2083–2084 schedule](https://www.educatenepal.com/news/detail/see-2083-2084-exam-routine-academic-schedule-calendar)

**Policy:**

- [Kathmandu Post: SEE to be conducted by provinces](https://kathmandupost.com/national/2025/06/29/see-is-here-to-stay-but-will-be-conducted-by-provinces)
- [Kathmandu Post: House committee passes education bill](https://kathmandupost.com/politics/2025/08/22/house-committee-passes-education-bill-despite-opposition)
- [Edusanjal: School Education Bill provisions](https://edusanjal.com/news/school-education-bill-end-of-see-and-new-rules-for-teacher-recruitment/)
- [Himalayan Times: Govt to ban entrance prep and bridge courses](https://thehimalayantimes.com/nepal/govt-to-ban-entrance-preparation-bridge-courses-for-school-students)
- [eKantipur: Contradiction in minister's decision](https://ekantipur.com/news/2026/03/30/en/contradiction-in-the-minister-of-educations-decision-has-the-decision-been-made-to-close-all-entrance-and-bridge-course-classes-35-31.html)
- [Ratopati: Ban from April 14](https://english.ratopati.com/story/56214)

**Schools:**

- [Kathmandu Post: Community schools shrink as private education expands](https://kathmandupost.com/national/2026/06/02/community-schools-shrink-as-private-education-expands-in-nepal)
- [Kathmandu Post: Economic Survey on falling community school enrollment](https://kathmandupost.com/national/2026/05/28/economic-survey-shows-falling-enrollment-in-community-schools-and-rapid-growth-in-public-health-facilities)

**Competitors:**

- [Ambition Guru SEE](https://see.ambition.guru/)
- [Kumarijob: Ambition Guru listing](https://www.kumarijob.com/more-jobs/74858-english-mentor)
- [MeroSchool](https://mero.school/home)
- [Techlekh: MeroSchool profile](https://techlekh.com/meroschool-nepal/)
- [Edusanjal: LMS in Nepal](https://edusanjal.com/blog/online-learning-softwares-in-nepal/)
- [pdpspectra: Nepal edtech 2026](https://pdpspectra.com/blog/nepal-edtech-online-learning-2026)

**Connectivity:**

- [Nepali Telecom: only 56% use internet](https://www.nepalitelecom.com/2026/05/only-56-percent-use-intermet-in-nepal-sharp-reality-vs-expection-in-datareportal-figures.html)
- [Nepali Telecom: 82% households have internet](https://www.nepalitelecom.com/2026/02/nepals-82-households-have-internet-but-digital-skills-fall-short.html)
- [Kathmandu Post: ICT index](https://kathmandupost.com/science-technology/2026/07/02/nepal-returns-to-global-ict-index-but-digital-use-still-lags-infrastructure-growth)
- [Kathmandu Post: 4G growth and slow speeds](https://kathmandupost.com/science-technology/2026/04/14/4g-keeps-growing-fast-in-nepal-while-users-still-face-slow-speeds-and-patchy-coverage)
- [DataReportal: Digital 2025 Nepal](https://datareportal.com/reports/digital-2025-nepal)

**Payments:**

- [Khalti docs: getting started](https://docs.khalti.com/getting-started)
- [Khalti ePayment](https://docs.khalti.com/khalti-epayment)
- [eSewa merchant API](https://blog.esewa.com.np/esewa-merchant-api-payment-gateway-integration)
- [ConnectIPS gateway docs](https://doc.connectips.com/docs/connectIPS-Gateway/introduction)
- [Fonepay dynamic QR](https://fonepay.com/blogs/fonepay-dynamic-qr-code)
- [Blanxer: Fonepay integration](https://www.blanxer.com/resources/blanxer-qr-payments)

**Privacy:**

- [Privacy Act 2075 (English, ADB)](https://lpr.adb.org/sites/default/files/resource/%5Bnid%5D/nepal-the-privacy-act-2075-2018-english.pdf)
- [DLA Piper: Data protection in Nepal](https://www.dlapiperdataprotection.com/?c=NP&t=law)
- [ConsentStack: Nepal Privacy Act](https://www.consentstack.io/regulations/np-privacy)

**Media:**

- [Bunny Stream pricing](https://docs.bunny.net/stream/pricing)
- [Bunny CDN pricing](https://docs.bunny.net/cdn/pricing)

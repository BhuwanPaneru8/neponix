import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  type DigitalTopicSpec,
  list,
  m,
  opt,
  p,
  publishDigitalTopics,
  type SeedStats,
  type StaffPool,
  step,
  table,
  whyWrong,
} from "./helpers.js";
import type { OpenLearningSyllabi } from "./open-tracks-syllabus.js";

/**
 * Wave 15 (Part A) — 6 NEB Class 11 Physics & Mathematics depth topics,
 * closing the remaining 1-topic physics chapters (Units/Errors & Dynamics).
 */
export const NEB11_WAVE15_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c11-phy-units-vectors",
    code: "c11-phy-t9-dimensional-analysis-errors-significant-figures",
    titleNe: "NEB कक्षा ११ भौतिकशास्त्र: Dimensional Analysis, प्रतिशत त्रुटि र सार्थक अङ्क (Significant Figures)",
    titleEn: "NEB Class 11 Physics: Dimensional Homogeneity, Percentage Error Propagation & Precision",
    prefix: "NEB 11 Physics 9: Dimensions & Errors",
    lessonNe: [
      p(
        "भौतिक विज्ञानमा कुनै सूत्र ठीक छ कि छैन भनी तुरुन्तै जाँच्ने औजार **Dimensional Analysis** हो (**Principle of Homogeneity**: केवल समान विमा भएका राशिहरू मात्र जोड्न वा घटाउन सकिन्छ!)। त्यस्तै प्रयोगशालामा मापन त्रुटि गणना गर्न **Percentage Error Propagation** प्रयोग हुन्छ।",
      ),
      m(
        "\\text{If } Z = \\frac{A^p B^q}{C^r} \\implies \\frac{\\Delta Z}{Z} = p\\frac{\\Delta A}{A} + q\\frac{\\Delta B}{B} + r\\frac{\\Delta C}{C}",
      ),
      table(
        ["भौतिक राशि", "सजिलो सूत्र", "Dimensional Formula"],
        [
          ["**बल (Force) र कार्य/ऊर्जा**", "$F = ma$, $W = Fd$", "$[M^1 L^1 T^{-2}]$ र $[M^1 L^2 T^{-2}]$"],
          [
            "**दबाब / प्रतिबल (Pressure / Stress)**",
            "$P = F / A$",
            "$[M^1 L^{-1} T^{-2}]$ (Elastic Modulus सँग समान!)",
          ],
          [
            "**प्लाङ्क स्थिराङ्क ($h$) / कोणीय संवेग**",
            "$E = h\\nu$, $L = mvr$",
            "$[M^1 L^2 T^{-1}]$ (**दुवैको विमा समान!**)",
          ],
          ["**गुरुत्वाकर्षण स्थिराङ्क ($G$)**", "$F = Gm_1 m_2 / r^2$", "$[M^{-1} L^3 T^{-2}]$"],
        ],
        "NEB र IOE/CEE सर्वाधिक सोधिने समान विमा जोडी",
      ),
    ],
    lessonEn: [
      p(
        "**Three Rules That Never Fail in NEB & IOE Problems:**\n1. **Transcendental Functions Are Dimensionless:** Arguments inside **$\\sin(\\omega t - kx)$**, **$e^{-\\lambda t}$**, or **$\\ln(V/V_0)$** MUST be completely dimensionless ($[M^0 L^0 T^0]$) — giving instantaneous checks like $[k] = [L^{-1}]$ and $[\\omega] = [T^{-1}]$!\n2. **Errors ALWAYS Add:** Even when $C^r$ is in the **denominator**, its fractional error $r\\frac{\\Delta C}{C}$ is **added** (never subtracted) because worst-case maximum error accumulates.\n3. **Precision vs Accuracy:** Zeroes after a decimal point on the right ($0.0450$) count toward significant figures ($3$ sig figs here, NOT leading zeroes!).",
      ),
      callout(
        "keyPoint",
        "**Classic Pairs with Identical Dimensions:** **Torque & Work** ($[M L^2 T^{-2}]$); **Planck's constant & Angular Momentum** ($[M L^2 T^{-1}]$); **Stress, Pressure & Young's Modulus** ($[M L^{-1} T^{-2}]$).",
      ),
    ],
    noteNe: [
      p(
        "**अधिकतम प्रतिशत त्रुटि जाल:** जब $K = \\frac{1}{2}mv^2$ मा वेग $v$ नाप्ने त्रुटि $2\\%$ र पिण्ड $m$ मा $1\\%$ छ, तब $v^2$ को घात **$2$** गुणन भई $\\Delta K / K = 1\\% + 2(2\\%) = \\mathbf{5\\%}$ हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Counting significant figures quickly: **$2.400 \\times 10^5$** has **$4$** significant figures (trailing zeros after a decimal are significant; the power of 10 never counts!).",
      ),
    ],
    exampleNe: [
      p(
        "कुनै भौतिक मात्रा $P = \\frac{a^3 b^2}{\\sqrt{c}\\,d}$ मा $a, b, c, d$ को मापन प्रतिशत त्रुटि क्रमशः $1\\%, 2\\%, 4\\%, 1\\%$ छ भने $P$ मा **अधिकतम प्रतिशत त्रुटि** कति हुन्छ ?",
      ),
      step(1, "$3(1\\%) + 2(2\\%) + \\frac{1}{2}(4\\%) + 1(1\\%) = 3 + 4 + 2 + 1 = \\mathbf{10\\%}$।"),
    ],
    exampleEn: [
      p(
        "In $y = A\\sin(\\omega t - kx)$, given $[x] = L$ and $[t] = T$, find dimensions of $k$ and $\\omega$.",
      ),
      step(
        1,
        "Angle must be dimensionless: $[kx] = 1 \\implies [k] = L^{-1}$; $[\\omega t] = 1 \\implies [\\omega] = T^{-1}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि कुनै गोलाको त्रिज्या $R$ मापन गर्दा **$2\\%$ प्रतिशत त्रुटि** देखियो भने गोलाको आयतन **$V = \\frac{4}{3}\\pi R^3$** को गणनामा आउने **अधिकतम प्रतिशत त्रुटि (% मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If the measured radius $R$ of a sphere has an error of **$2\\%$**, calculate the maximum **percentage error (in %)** in computing its volume $V = \\frac{4}{3}\\pi R^3$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 6,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$\\frac{\\Delta V}{V}\\% = 3\\left(\\frac{\\Delta R}{R}\\%\\right) = 3 \\times 2\\% = 6\\%$ (स्थिराङ्क $\\frac{4}{3}\\pi$ मा त्रुटि शून्य हुन्छ)।",
            ),
          ],
          en: [p("$\\frac{\\Delta V}{V}\\% = 3 \\times 2\\% = 6\\%$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-phy-dynamics",
    code: "c11-phy-t10-newtons-laws-friction-pulley-inclined-plane",
    titleNe: "न्युटनका गति नियम, घर्षण कोण (Friction Angle), पुली प्रणाली र संवेग संरक्षण",
    titleEn: "NEB Class 11 Physics: Newtons Laws, Static/Kinetic Friction, Inclined Planes & Pulleys",
    prefix: "NEB 11 Physics 10: Friction & Pulleys",
    lessonNe: [
      p(
        "गतिशील पिण्डमा बल, त्वरण र डोरीको तनाव (**Tension $T$**) निकाल्न सधैँ **Free Body Diagram (FBD)** बनाएर $\\sum F = ma$ लगाइन्छ! घर्षण भएको सतहमा पिण्ड चल्नुअघि अधिकतम स्थिर घर्षण **$f_{\\max} = \\mu_s N$** र चलिसकेपछि **$f_k = \\mu_k N$** लाग्छ ($\\mu_s > \\mu_k$)!",
      ),
      m(
        "a_{\\text{Atwood}} = \\frac{(m_2 - m_1)g}{m_1 + m_2}, \\qquad T = \\frac{2 m_1 m_2 g}{m_1 + m_2}, \\qquad \\tan\\alpha = \\mu_s",
      ),
      table(
        ["प्रणाली / अवस्था", "मुख्य भौतिक सूत्र", "NEB / IOE निष्कर्ष"],
        [
          [
            "**कोण $\\theta$ छड्के समतल (Frictionless)**",
            "तलतिरको बल $= mg\\sin\\theta$; प्रतिक्रिया $N = mg\\cos\\theta$",
            "त्वरण $= g\\sin\\theta$ (**पिण्डको वजनमा निर्भर हुँदैन!**)",
          ],
          [
            "**विश्राम कोण (Angle of Repose $\\alpha$)**",
            "जब पिण्ड झर्न ठिक्क पर्छ: **$\\mu_s = \\tan\\alpha$**",
            "Angle of Friction र Angle of Repose बराबर हुन्छन्!",
          ],
          [
            "**लिफ्ट भित्रको आभासी तौल ($R$)**",
            "माथि $a$ ले जाँदा: $R = m(g + a)$; तल झर्दा: $m(g - a)$",
            "डोरी चुँडिएर स्वतन्त्र खसाइ ($a = g$) मा तौल **शून्य ($0$)**!",
          ],
        ],
        "Dynamics, पुली र घर्षणका अनिवार्य सूत्र",
      ),
    ],
    lessonEn: [
      p(
        "**Newton's Second Law & Rocket / Recoil Applications:**\n1. **Why Is Pulling a Lawn Roller Easier Than Pushing?** Pushing adds a downward vertical force component ($N = mg + F\\sin\\theta$, *increasing* friction!), whereas **pulling** lifts slightly ($N = mg - F\\sin\\theta$, **reducing normal reaction and friction**!).\n2. **Conservation of Linear Momentum ($F_{\\text{ext}} = 0$):** When a gun fires a bullet ($m_b v_b$) or a bomb splits at rest, total vector momentum remains conserved ($M V_{\\text{recoil}} + m v_b = 0$).",
      ),
    ],
    noteNe: [
      p(
        "**Atwood Machine ($m_1$ र $m_2$ पुली) सूत्र:** प्रणालीको त्वरण $a = \\frac{m_2 - m_1}{m_1 + m_2}g$ र पुलीको हुकमा लाग्ने कुल बल $= \\mathbf{2T}$ हुन्छ (धेरै विद्यार्थी $T$ मात्र लेखेर गल्ती गर्छन्!)।",
      ),
    ],
    noteEn: [
      p(
        "**Friction self-adjusting trap:** If limiting friction $f_{\\max} = 20\\text{ N}$ and you push with only $12\\text{ N}$, static friction acting right then is **$12\\text{ N}$** (equal to applied force), NOT $20\\text{ N}$!",
      ),
    ],
    exampleNe: [
      p(
        "घर्षणरहित पुलीको दुवै छेउमा **$4\\text{ kg}$** र **$6\\text{ kg}$** पिण्ड झुण्ड्याइएको छ ($g = 10\\text{ m/s}^2$) भने प्रणालीको त्वरण $a$ र डोरीको तनाव $T$ निकाल्नुहोस्।",
      ),
      step(
        1,
        "$a = \\frac{6 - 4}{6 + 4} \\times 10 = \\mathbf{2\\text{ m/s}^2}$; $T = \\frac{2(4)(6)(10)}{4 + 6} = \\mathbf{48\\text{ N}}$।",
      ),
    ],
    exampleEn: [
      p(
        "A block starts sliding down a rough wooden plank precisely when tilt reaches $\\theta = 45^\\circ$. Find coefficient of static friction $\\mu_s$.",
      ),
      step(1, "$\\mu_s = \\tan\\theta = \\tan 45^\\circ = \\mathbf{1.0}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एक $5\\text{ kg}$ को बाकस तेर्सो भुइँमा राखिएको छ जहाँ $\\mu_s = 0.4$ र $g = 10\\text{ m/s}^2$ छ। बाकस सार्न आवश्यक न्यूनतम **अधिकतम स्थिर घर्षण बल ($f_{\\max}$, न्यूटनमा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A $5\\text{ kg}$ block rests on a horizontal floor with $\\mu_s = 0.4$ ($g = 10\\text{ m/s}^2$). Calculate the **limiting static friction (in N)** required to start motion.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 20,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$N = mg = 5 \\times 10 = 50\\text{ N} \\implies f_{\\max} = \\mu_s N = 0.4 \\times 50 = 20\\text{ N}$।",
            ),
          ],
          en: [p("$f_{\\max} = \\mu_s mg = 0.4 \\times 5 \\times 10 = 20\\text{ N}$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-mat-algebra",
    code: "c11-mat-t9-matrices-determinants-cramers-rule-inverse",
    titleNe: "NEB कक्षा ११ गणित: Matrices, Determinants, Cramer's Rule र Matrix Inverse",
    titleEn: "NEB Class 11 Maths: Determinants Properties, Matrix Inverse & Cramers Rule",
    prefix: "NEB 11 Maths 9: Matrices & Cramers Rule",
    lessonNe: [
      p(
        "रैखिक समीकरण प्रणाली हल गर्न, क्षेत्रफल निकाल्न र कम्प्युटर ग्राफिक्स रूपान्तरणमा **Determinants ($|A|$)** र **Matrix Algebra** आधारभूत औजार हुन्।",
      ),
      m(
        "A^{-1} = \\frac{1}{|A|}\\operatorname{adj}(A) \\quad (|A| \\neq 0), \\qquad (AB)^{-1} = B^{-1}A^{-1}, \\qquad |kA|_{n\\times n} = k^n |A|",
      ),
      table(
        ["नियम / प्रमेय", "गणितीय सूत्र", "NEB परीक्षा मुख्य निष्कर्ष"],
        [
          ["**Singular Matrix**", "$|A| = 0$", "**Inverse $A^{-1}$ अस्तित्वमा हुँदैन!**"],
          [
            "**२×२ Adjoint ट्रिक**",
            "$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ को $\\operatorname{adj}(A)$",
            "मुख्य विकर्ण **साट्नुस् ($d, a$)** र अर्कोमा **चिन्ह फेर्नुस् ($-b, -c$)**!",
          ],
          [
            "**Cramer's Rule**",
            "$x = \\frac{D_x}{D}, \\ y = \\frac{D_y}{D}, \\ z = \\frac{D_z}{D}$",
            "$D \\neq 0 \\implies$ अद्वितीय हल; $D = 0$ भए असङ्गत वा अनन्त हल",
          ],
        ],
        "Matrices & Determinants — NEB Class 11 High-Yield",
      ),
    ],
    lessonEn: [
      p(
        "**Time-Saving Determinant Row Operations (`NEB 4–5 Marks Guaranteed Question`):**\n- **Two identical/proportional rows or columns** $\\implies |A| = \\mathbf{0}$ immediately!\n- Pulling common factor $k$ out of a single row pulls out $k$ once; therefore **$|kA| = k^n |A|$** for an $n \\times n$ matrix (**NOT** $k|A|$!).\n- For symmetric matrix **$A^T = A$**; for skew-symmetric matrix **$A^T = -A$** (every diagonal element MUST be **$0$**!).",
      ),
    ],
    noteNe: [
      p(
        "**म्याट्रिक्स गुणन क्रम:** $AB$ र $BA$ प्रायः **बराबर हुँदैनन् ($AB \\neq BA$)**; तर ट्रान्सपोज र इन्भर्समा सधैँ **'जुत्ता–मोजा नियम'** लाग्छ: $(AB)^T = B^T A^T$ र $(AB)^{-1} = B^{-1} A^{-1}$!",
      ),
    ],
    noteEn: [
      p(
        "Shortcut for **$|\\operatorname{adj}(A)|$** of an $n \\times n$ matrix: **$|\\operatorname{adj}(A)| = |A|^{n - 1}$** (for $3 \\times 3$, $|\\operatorname{adj}(A)| = |A|^2$!).",
      ),
    ],
    exampleNe: [
      p(
        "यदि $A = \\begin{pmatrix} 5 & 2 \\\\ 3 & 2 \\end{pmatrix}$ एक $2 \\times 2$ म्याट्रिक्स हो भने $|3A|$ को मान कति हुन्छ ?",
      ),
      step(
        1,
        "$|A| = 5(2) - 2(3) = 10 - 6 = 4$; $2 \\times 2$ भएकाले $|3A| = 3^2 |A| = 9 \\times 4 = \\mathbf{36}$।",
      ),
    ],
    exampleEn: [
      p(
        "Find `k` so the matrix $\\begin{pmatrix} k & 4 \\\\ 3 & 6 \\end{pmatrix}$ is **singular** (has no inverse).",
      ),
      step(1, "Set determinant to zero: $6k - 12 = 0 \\implies k = \\mathbf{2}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि कुनै **$3 \\times 3$** वर्ग म्याट्रिक्स $A$ को Determinant **$|A| = 5$** छ भने **$|2A|$** को मान कति हुन्छ ? (संकेत: $|kA| = k^n |A|$)",
        ),
      ],
      en: [
        p(
          "If $A$ is a **$3 \\times 3$** square matrix with determinant **$|A| = 5$**, compute the exact value of **$|2A|$**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 40,
        tolerance: 0,
        explanation: {
          ne: [p("$|2A| = 2^3 |A| = 8 \\times 5 = 40$।")],
          en: [p("$|2A| = 2^3 |A| = 8 \\times 5 = 40$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-mat-trig-geo",
    code: "c11-mat-t10-trigonometric-equations-inverse-properties-triangles",
    titleNe: "NEB कक्षा ११ गणित: Trigonometric Equations, Inverse Functions र Properties of Triangles",
    titleEn: "NEB Class 11 Maths: General Trig Equations, Inverse Identities & Properties of Triangles",
    prefix: "NEB 11 Maths 10: Trig Equations & Triangles",
    lessonNe: [
      p(
        "कुनै कोण दोहोरिरहने आवर्ती (Periodic) फलन भएकाले **$\\sin\\theta = \\sin\\alpha$** को एउटा होइन अनन्त सामान्य हल (**General Solutions**) हुन्छन्; त्यस्तै त्रिभुजका भुजा र कोणबीच **Sine र Cosine नियम** जोडिन्छन्।",
      ),
      m(
        "\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n\\alpha, \\qquad \\cos\\theta = \\cos\\alpha \\implies \\theta = 2n\\pi \\pm \\alpha",
      ),
      m(
        "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R, \\qquad \\cos A = \\frac{b^2 + c^2 - a^2}{2bc}",
      ),
      table(
        ["प्रकार / सूत्र", "सामान्य हल / मान", "मुख्य शर्त (Domain/Range)"],
        [
          ["**$\\tan\\theta = \\tan\\alpha$**", "$\\theta = n\\pi + \\alpha$", "$n \\in \\mathbb{Z}$"],
          [
            "**$\\sin^{-1}x + \\cos^{-1}x$**",
            "$\\frac{\\pi}{2}$ ($x \\in [-1, 1]$)",
            "त्यस्तै $\\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}$",
          ],
          [
            "**$\\tan^{-1}x + \\tan^{-1}y$**",
            "$\\tan^{-1}\\left(\\frac{x + y}{1 - xy}\\right)$",
            "$xy < 1$ (यदि $xy > 1$ भए $+\\pi$ थप्नुपर्छ!)",
          ],
        ],
        "त्रिकोणमितीय समीकरण र Inverse identities सारांश",
      ),
    ],
    lessonEn: [
      p(
        "**4 Guaranteed Triangles & Trig Tricks for NEB Class 11:**\n1. **Using $a\\cos\\theta + b\\sin\\theta = c$:** Always divide the whole equation by **$\\sqrt{a^2 + b^2}$** to convert it cleanly into $\\cos(\\theta - \\alpha) = \\frac{c}{\\sqrt{a^2+b^2}}$! Solution exists ONLY if **$|c| \\le \\sqrt{a^2 + b^2}$**!\n2. **Law of Cosines Angle Check:** For sides $a, b, c$, check $b^2 + c^2 - a^2$: positive means angle $A < 90^\\circ$, zero means $A = 90^\\circ$, negative means $A > 90^\\circ$ (**Obtuse**).\n3. **Area of Triangle:** $\\Delta = \\frac{1}{2}ab\\sin C = \\frac{abc}{4R}$.",
      ),
    ],
    noteNe: [
      p(
        "**Principal Range जाल:** $\\sin^{-1}(\\sin 120^\\circ)$ को उत्तर $120^\\circ$ हुँदैन! किनकि Principal Branch $[-90^\\circ, +90^\\circ]$ हो — $\\sin 120^\\circ = \\sin 60^\\circ \\implies$ सही उत्तर **$60^\\circ$ ($\\frac{\\pi}{3}$)** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Compute $\\tan^{-1}(1) + \\tan^{-1}(2) + \\tan^{-1}(3)$? Since $xy > 1$, the $\\pi$ correction yields exact **$\\pi$ ($180^\\circ$)**!",
      ),
    ],
    exampleNe: [
      p("यदि $\\triangle ABC$ मा भुजा $a = 3, b = 5, c = 7$ छ भने सबैभन्दा ठूलो कोण $C$ कति डिग्री हुन्छ ?"),
      step(
        1,
        "$\\cos C = \\frac{a^2 + b^2 - c^2}{2ab} = \\frac{9 + 25 - 49}{2(3)(5)} = \\frac{-15}{30} = -\\frac{1}{2} \\implies C = \\mathbf{120^\\circ}$।",
      ),
    ],
    exampleEn: [
      p("Solve $\\tan^{-1}(1/2) + \\tan^{-1}(1/3)$."),
      step(
        1,
        "Here $xy = \\frac{1}{6} < 1$: $\\tan^{-1}\\left(\\frac{1/2 + 1/3}{1 - 1/6}\\right) = \\tan^{-1}\\left(\\frac{5/6}{5/6}\\right) = \\tan^{-1}(1) = \\mathbf{\\frac{\\pi}{4}}$ ($45^\\circ$).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि $\\triangle ABC$ को परिधि वृत्त त्रिज्या (**Circumradius $R$**) **$10\\text{ cm}$** र कोण $A = 30^\\circ$ छ भने कोण $A$ को सम्मुख भुजा **$a$ (cm मा)** कति लामो हुन्छ ? (संकेत: $\\frac{a}{\\sin A} = 2R$)",
        ),
      ],
      en: [
        p(
          "In $\\triangle ABC$, circumradius **$R = 10\\text{ cm}$** and angle **$A = 30^\\circ$**. Calculate the length of side **$a$ (in cm)** opposite angle $A$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 10,
        tolerance: 0,
        explanation: {
          ne: [p("$a = 2R\\sin A = 2(10)\\sin 30^\\circ = 20 \\times \\frac{1}{2} = 10\\text{ cm}$।")],
          en: [p("$a = 2R\\sin A = 20 \\times 0.5 = 10\\text{ cm}$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-mat-calculus",
    code: "c11-mat-t11-limits-continuity-first-principles-derivatives",
    titleNe: "NEB कक्षा ११ क्याल्कुलस: Limits, Continuity, प्रथम सिद्धान्त (First Principles) र अवकलन",
    titleEn: "NEB Class 11 Calculus: Limits, Continuity, Differentiation from First Principles & Chain Rule",
    prefix: "NEB 11 Maths 11: Limits & Derivatives",
    lessonNe: [
      p(
        "**Limits & Continuity** क्याल्कुलसको जग हो: जब प्रत्यक्ष मान राख्दा $\\frac{0}{0}$ वा $\\frac{\\infty}{\\infty}$ (**Indeterminate form**) आउँछ, तब Factorize, Rationalize वा मानक सीमान्त सूत्र लगाइन्छ! अनि **First Principles** बाटै सबै अवकलन सूत्र जन्मिन्छन्:",
      ),
      m(
        "\\lim_{x \\to 0}\\frac{\\sin x}{x} = 1, \\qquad \\lim_{x \\to 0}\\frac{e^x - 1}{x} = 1, \\qquad f'(x) = \\lim_{h \\to 0}\\frac{f(x+h) - f(x)}{h}",
      ),
      table(
        ["अवधारणा / सूत्र", "नियम / निष्कर्ष", "उदाहरण"],
        [
          ["**Continuity at $x = a$**", "$\\text{LHL} = \\text{RHL} = f(a)$", "तीनै बराबर र परिमित हुनै पर्छ!"],
          [
            "**Power & Exponential**",
            "$\\frac{d}{dx}(x^n) = nx^{n-1}$; $\\frac{d}{dx}(e^{ax}) = a e^{ax}$",
            "$\\frac{d}{dx}(\\ln x) = \\frac{1}{x}$",
          ],
          [
            "**Product & Quotient Rule**",
            "$(uv)' = u v' + v u'$; $\\left(\\frac{u}{v}\\right)' = \\frac{v u' - u v'}{v^2}$",
            "Quotient मा हर हमेशा $v^2$ र बीचमा **घटाउ**!",
          ],
        ],
        "Limits, Continuity र Differentiation मुख्य सूत्र",
      ),
    ],
    lessonEn: [
      p(
        "**4 NEB Class 11 Limit & Derivative Traps:**\n1. **Radians Rule:** $\\lim_{x \\to 0}\\frac{\\sin x^\\circ}{x}$ equals **$\\frac{\\pi}{180}$** (NOT $1$!), because standard formulas hold only when angle $x$ is in **radians**!\n2. **Derivative = Tangent Slope:** $f'(x_0)$ gives the exact instantaneous slope of the tangent line at $(x_0, f(x_0))$.\n3. **Every Differentiable Function is Continuous**, but the **converse is false** (e.g., $|x|$ is continuous at $x = 0$ yet has a sharp corner $\\text{LHD} = -1 \\neq \\text{RHD} = +1$, so NOT differentiable there!).",
      ),
    ],
    noteNe: [
      p(
        "**Chain Rule (शृङ्खला नियम):** बाहिरबाट भित्रतिर अवकलन गर्दै गुणन गर्नुहोस् — $\\frac{d}{dx}\\sin(3x^2) = \\cos(3x^2) \\cdot \\frac{d}{dx}(3x^2) = \\mathbf{6x\\cos(3x^2)}$!",
      ),
    ],
    noteEn: [
      p(
        "Standard algebraic limit shortcut: **$\\lim_{x \\to a}\\frac{x^n - a^n}{x - a} = n a^{n-1}$** evaluates $\\lim_{x \\to 2}\\frac{x^5 - 32}{x - 2} = 5(2)^4 = \\mathbf{80}$ in $2$ seconds!",
      ),
    ],
    exampleNe: [
      p("मान निकाल्नुहोस्: $\\lim_{x \\to 0}\\frac{\\sin 5x}{\\tan 2x}$।"),
      step(
        1,
        "$\\lim_{x \\to 0}\\frac{(\\sin 5x / 5x) \\cdot 5x}{(\\tan 2x / 2x) \\cdot 2x} = \\frac{1 \\cdot 5}{1 \\cdot 2} = \\mathbf{\\frac{5}{2}} = 2.5$।",
      ),
    ],
    exampleEn: [
      p("Differentiate $y = \\ln(\\sin x)$ using the Chain Rule."),
      step(1, "$\\frac{dy}{dx} = \\frac{1}{\\sin x} \\cdot \\cos x = \\mathbf{\\cot x}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("मान निकाल्नुहोस्: **$\\lim_{x \\to 2}\\frac{x^4 - 16}{x - 2}$**।")],
      en: [p("Evaluate the exact limit: **$\\lim_{x \\to 2}\\frac{x^4 - 16}{x - 2}$**.")],
      answer: {
        type: "numeric",
        value: 32,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$\\lim_{x \\to a}\\frac{x^n - a^n}{x - a} = n a^{n-1} \\implies 4 \\times 2^3 = 4 \\times 8 = 32$।",
            ),
          ],
          en: [p("Using $\\frac{x^4 - 2^4}{x - 2} \\to 4(2)^3 = 32$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-mat-vectors-stats",
    code: "c11-mat-t12-correlation-dispersion-sd-cv-variance",
    titleNe: "NEB कक्षा ११ तथ्याङ्कशास्त्र: विचलन (Standard Deviation), CV र सहसम्बन्ध (Correlation)",
    titleEn:
      "NEB Class 11 Statistics: Standard Deviation, Coefficient of Variation & Karl Pearson Correlation",
    prefix: "NEB 11 Maths 12: Dispersion, SD & CV",
    lessonNe: [
      p(
        "दुई कलेज वा दुई खेलाडीको **औसत (Mean) बराबर** हुँदा को बढी **स्थिर (Consistent / Uniform)** छ भनी तुलना गर्न **Standard Deviation ($\\sigma$)** र **Coefficient of Variation ($CV$)** हेरिन्छ — **कम $CV$ = बढी स्थिरता**!",
      ),
      m(
        "\\sigma = \\sqrt{\\frac{\\sum x^2}{N} - \\left(\\frac{\\sum x}{N}\\right)^2}, \\qquad \\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100\\%",
      ),
      table(
        ["तथ्याङ्क माप", "मुख्य विशेषता", "NEB / Business परीक्षा निष्कर्ष"],
        [
          [
            "**Variance ($\\sigma^2$) र SD ($\\sigma$)**",
            "**मूलबिन्दु (Add/Subtract) बाट स्वतन्त्र**, तर **Scale (Multiply $k$) मा निर्भर**!",
            "प्रत्येक मानमा $+5$ जोड्दा $\\sigma$ बदलिँदैन; तर $\\times 3$ गर्दा नयाँ $\\sigma' = 3\\sigma$!",
          ],
          [
            "**Coefficient of Variation ($CV$)**",
            "एकाइ रहित सापेक्ष माप ($CV = \\frac{\\sigma}{\\bar{x}} \\times 100\\%$)",
            "**कम $CV$** भएको समुह सधैँ **बढी स्थिर (Consistent)** मानिन्छ!",
          ],
          [
            "**Karl Pearson Correlation ($r$)**",
            "$r = \\frac{\\operatorname{Cov}(X,Y)}{\\sigma_x \\sigma_y}$, हमेशा **$-1 \\le r \\le +1$**",
            "$r = +1$ पूर्ण सकारात्मक; $r = 0$ रैखिक सहसम्बन्ध शून्य",
          ],
        ],
        "Measures of Dispersion र Correlation सारांश",
      ),
    ],
    lessonEn: [
      p(
        "**Quick Properties Tested Every Year:**\n1. **Shift invariance of Variance & SD:** Adding or subtracting any constant $c$ to every observation shifts Mean by $+c$ (`x_bar' = x_bar + c`) but leaves **Standard Deviation and Variance completely UNCHANGED**!\n2. **Scale effect:** Multiplying every value by $k$ multiplies **SD by $|k|$** and **Variance by $k^2$**!\n3. **Range of Correlation $r$:** If your calculation ever gives $r = 1.25$ or $-1.05$, recheck arithmetic immediately because $r$ MUST stay in **$[-1, +1]$**.",
      ),
    ],
    noteNe: [
      p(
        "**तुलना सूत्र:** यदि टिम A को Mean $= 50, SD = 5$ ($CV = 10\\%$) र टिम B को Mean $= 50, SD = 10$ ($CV = 20\\%$) छ भने **कम CV ($10\\%$) भएको टिम A बढी स्थिर** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Mean Deviation is **least** when taken about the **Median**, whereas Sum of Squares of Deviations is **least** when taken about the **Arithmetic Mean**!",
      ),
    ],
    exampleNe: [
      p(
        "यदि कुनै तथ्याङ्क समुहको माध्य ($\\bar{x}$) $= 40$ र प्रसरण (Variance $\\sigma^2$) $= 64$ छ भने **Coefficient of Variation ($CV$)** कति हुन्छ ?",
      ),
      step(
        1,
        "पहिले Standard Deviation $\\sigma = \\sqrt{64} = 8$; त्यसपछि $CV = \\frac{8}{40} \\times 100\\% = \\mathbf{20\\%}$।",
      ),
    ],
    exampleEn: [
      p(
        "A dataset has $\\sigma = 6$. If every data point is tripled ($\\times 3$) and then $+10$ is added, find the new standard deviation.",
      ),
      step(
        1,
        "Adding $+10$ has zero effect on SD; tripling scales SD by $3 \\implies \\sigma_{\\text{new}} = 3 \\times 6 = \\mathbf{18}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "कुनै विद्यार्थीको अङ्क समुहको **औसत (Mean) $= 50$** र **Standard Deviation ($\\sigma$) $= 15$** छ भने **Coefficient of Variation (CV, % मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A student score distribution has **Mean $= 50$** and **Standard Deviation ($\\sigma$) $= 15$**. Calculate the **Coefficient of Variation (CV in %)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 30,
        tolerance: 0,
        explanation: {
          ne: [p("$CV = \\frac{\\sigma}{\\bar{x}} \\times 100\\% = \\frac{15}{50} \\times 100\\% = 30\\%$।")],
          en: [p("$CV = \\frac{15}{50} \\times 100\\% = 30\\%$.")],
        },
      },
    },
  },
];

/**
 * Wave 15 (Part B) — 3 NEB Class 12 Chemistry & Mathematics depth topics.
 */
export const NEB12_WAVE15_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c12-che-inorganic",
    code: "c12-che-t10-coordination-compounds-crystal-field-metallurgy",
    titleNe: "NEB कक्षा १२ अकार्बनिक: Coordination Compounds, IUPAC नामकरण र धातु निष्कर्षण (Metallurgy)",
    titleEn: "NEB Class 12 Chemistry: Coordination Complexes, Crystal Field Splitting & Metallurgy",
    prefix: "NEB 12 Chemistry 10: Coordination & Metallurgy",
    lessonNe: [
      p(
        "संक्रमण धातु (*d-block: $\\text{Fe, Cu, Co, Ni}$*) ले इलेक्ट्रोन जोडी स्वीकार गरी **Coordination Compounds** (जस्तै **Haemoglobin, Chlorophyll, Cis-platin, Potassium ferrocyanide $\\text{K}_4[\\text{Fe(CN)}_6]$**) बनाउँछन्।",
      ),
      table(
        ["अवधारणा / अयस्क", "मुख्य उदाहरण / सूत्र", "NEB / CEE मुख्य तथ्य"],
        [
          [
            "**Ambidentate & Chelate Ligands**",
            "**$\text{CN}^- / \\text{NO}_2^-$** (Ambidentate); **EDTA⁴⁻** (Hexadentate, **Chelate**)",
            "Chelate रिंगले जटिल यौगिकको **स्थिरता बढाउँछ**!",
          ],
          [
            "**Crystal Field Splitting ($\\Delta_o$)**",
            "Spectrochemical: $\\text{I}^- < \\text{Cl}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{CN}^- < \\text{CO}$",
            "**Strong field ($\\text{CN}^-, \\text{CO}$)** ले जोडी (Low spin) बनाउँछ!",
          ],
          [
            "**मुख्य धातु अयस्क (Ores)**",
            "**Haematite ($\\text{Fe}_2\\text{O}_3$)**, **Bauxite ($\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O}$)**, **Copper Pyrites ($\\text{CuFeS}_2$)**",
            "Sulphide अयस्क **Froth Floatation** बाट सांद्रित गरिन्छ!",
          ],
          [
            "**Roasting vs Calcination**",
            "Roasting = $O_2$ सहित तताउनु (Sulphide); Calcination = सीमित हावामा (Carbonate)",
            "$\\text{CaCO}_3 \\xrightarrow{\\Delta} \\text{CaO} + \\text{CO}_2$ (Calcination)",
          ],
        ],
        "Coordination Chemistry र Metallurgy सारांश (NEB Class 12)",
      ),
    ],
    lessonEn: [
      p(
        "**Primary vs Secondary Valency & Hybridization (`Werner's Theory`):**\n- **Primary valency** = Oxidation state (ionizable); **Secondary valency** = **Coordination Number (CN)** (directional geometry!).\n- Remember **$[\\text{Ni(CO)}_4]$** ($sp^3$ tetrahedral, diamagnetic), **$[\\text{Ni(CN)}_4]^{2-}$** ($dsp^2$ **square planar**, diamagnetic), and **$[\\text{NiCl}_4]^{2-}$** ($sp^3$ tetrahedral, **paramagnetic** with 2 unpaired $e^-$!).\n- **Blast Furnace Iron:** Coke burns to $\\text{CO}$, reducing $\\text{Fe}_2\\text{O}_3$ to Pig Iron, while **Limestone ($\\text{CaCO}_3$)** flux removes silica ($\\text{SiO}_2$) gangue as molten **Calcium Silicate slag ($\\text{CaSiO}_3$)**!",
      ),
    ],
    noteNe: [
      p(
        "**IUPAC र आवेश गणना:** $\\text{K}_4[\\text{Fe(CN)}_6]$ मा प्रत्येक $\\text{K}^+$ को $+1$ र $\\text{CN}^-$ को $-1$ भएकाले: $4(+1) + x + 6(-1) = 0 \\implies$ **Fe को Oxidation State $= +2$** (नाम: *Potassium hexacyanidoferrate(II)*)!",
      ),
    ],
    noteEn: [
      p(
        "**Magnetic Moment Spin-Only Formula:** **$\\mu = \\sqrt{n(n + 2)}\\text{ BM}$** where $n$ = unpaired electrons ($n=2 \\implies \\sqrt{8} = 2.83\\text{ BM}$!).",
      ),
    ],
    exampleNe: [
      p("धातु निष्कर्षणमा **Flux + Gangue** मिलेर बन्ने हल्का गलित पदार्थ के हो र सल्फाइड अयस्क शुद्ध पार्ने विधि कुन हो ?"),
      step(
        1,
        "**Flux + Gangue = Slag** (जस्तै $\\text{CaO} + \\text{SiO}_2 \\rightarrow \\text{CaSiO}_3$); सल्फाइड अयस्क **Froth Floatation Process** बाट सांद्रित गरिन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "Compute the oxidation state and coordination number of Cobalt in **$[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$**.",
      ),
      step(
        1,
        "Oxidation state: $x + 5(0) - 1 = +2 \\implies \\mathbf{+3}$; Coordination Number $= 5 + 1 = \\mathbf{6}$ (Octahedral).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "सङ्कुल यौगिक **$[\\text{Ni(CN)}_4]^{2-}$** मा केन्द्रिय **Nickel ($\\text{Ni}$)** परमाणुको **Oxidation State** र **Coordination Number** को योग कति हुन्छ ? (संकेत: $\\text{CN}^-$ को आवेश $-1$)",
        ),
      ],
      en: [
        p(
          "For the complex ion **$[\\text{Ni(CN)}_4]^{2-}$**, calculate the sum of Nickel's **oxidation state** and its **coordination number**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 6,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "Oxidation state: $x + 4(-1) = -2 \\implies x = +2$; Coordination number $= 4 \\implies$ योग $= 2 + 4 = 6$।",
            ),
          ],
          en: [p("Oxidation state $= +2$ and coordination number $= 4$, so sum $= 2 + 4 = 6$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-che-electro-thermo",
    code: "c12-che-t11-conductance-kohlrausch-corrosion-fuel-cells",
    titleNe: "NEB कक्षा १२ भौतिक रसायन: Molar Conductance, Kohlrausch नियम, Fuel Cell र खिया रोकथाम",
    titleEn: "NEB Class 12 Electrochemistry: Specific & Molar Conductance, Kohlrausch Law & Corrosion",
    prefix: "NEB 12 Chemistry 11: Conductance & Corrosion",
    lessonNe: [
      p(
        "इलेक्ट्रोलाइटिक घोलमा करेन्ट बग्ने क्षमता नाप्न **Specific Conductance / Conductivity ($\\kappa$)** र **Molar Conductance ($\\Lambda_m$)** प्रयोग गरिन्छ — पानी हालेर घोल पातलो (**Dilution**) पार्दा एकअर्का विपरीत कसरी बदलिन्छन् भन्ने कुरा NEB मा बारम्बार सोधिन्छ!",
      ),
      m(
        "\\Lambda_m = \\frac{\\kappa \\times 1000}{M} \\quad (\\text{S cm}^2\\text{ mol}^{-1}), \\qquad \\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda_m^\\circ(\\text{HCl}) - \\Lambda_m^\\circ(\\text{NaCl})",
      ),
      table(
        ["राशि / प्रक्रिया", "पातलो पार्दा (Dilution) वा प्रभाव", "NEB परीक्षा मुख्य तथ्य"],
        [
          [
            "**Conductivity ($\\kappa$)**",
            "Dilution गर्दा **घट्छ**",
            "प्रति $\\text{cm}^3$ आयतनमा आयन सङ्ख्या घट्ने भएकाले!",
          ],
          [
            "**Molar Conductance ($\\Lambda_m$)**",
            "Dilution गर्दा **बढ्छ**",
            "कुल आयतन बढेर आयन स्वतन्त्र चल्ने (र Weak Electrolyte अझ वियोजित हुने)!",
          ],
          [
            "**Kohlrausch's Law**",
            "अनन्त तनुतामा प्रत्येक आयनले स्वतन्त्र योगदान दिन्छ",
            "Acetic acid जस्तो **Weak Electrolyte** को $\\Lambda_m^\\circ$ निकाल्न प्रयोग",
          ],
          [
            "**Galvanization र Fuel Cell**",
            "फलाममा **Zinc ($\\text{Zn}$) को तह** लेप (Sacrificial Anode!)",
            "$\\text{H}_2\\text{-O}_2$ **Fuel Cell** ले उच्च दक्षतामा सफा **पानी** मात्र बनाउँछ (रकेट/स्पेस)!",
          ],
        ],
        "Electrochemistry Conductance र Corrosion सारांश",
      ),
    ],
    lessonEn: [
      p(
        "**Why Zinc Protects Scratched Galvanized Iron Better Than Tin Coating:** Zinc is **more reactive ($E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0.76\\text{ V} < E^\\circ_{\\text{Fe}} = -0.44\\text{ V}$)**, so even if the galvanized zinc layer is scratched open, Zinc preferentially oxidizes as the **Sacrificial Anode**, keeping Iron intact! By contrast, scratched Tin ($-0.14\\text{ V}$) accelerates iron rusting!",
      ),
    ],
    noteNe: [
      p(
        "**Dilution जाल (सबैभन्दा प्रख्यात प्रश्न):** पानी थप्दै जाँदा **Conductivity ($\\kappa$) घट्छ** तर **Molar Conductance ($\\Lambda_m$) बढ्छ**!",
      ),
    ],
    noteEn: [
      p(
        "**Debye–Hückel–Onsager strong vs weak curve:** Strong electrolytes (KCl) increase linearly as $\\sqrt{C} \\to 0$, whereas weak electrolytes ($\text{CH}_3\\text{COOH}$) curve steeply upward near zero concentration due to rapid jump in degree of ionization $\\alpha = \\Lambda_m / \\Lambda_m^\\circ$.",
      ),
    ],
    exampleNe: [
      p(
        "Kohlrausch नियम प्रयोग गरी $\\text{CH}_3\\text{COOH}$ को $\\Lambda_m^\\circ$ निकाल्नुहोस् यदि $\\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) = 91$, $\\Lambda_m^\\circ(\\text{HCl}) = 426$ र $\\Lambda_m^\\circ(\\text{NaCl}) = 126\\text{ S cm}^2\\text{mol}^{-1}$ छ।",
      ),
      step(
        1,
        "$\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = 91 + 426 - 126 = \\mathbf{391\\text{ S cm}^2\\text{mol}^{-1}}$।",
      ),
    ],
    exampleEn: [
      p(
        "An aqueous solution has $\\kappa = 0.02\\text{ S cm}^{-1}$ at Molarity $M = 0.5\\text{ mol L}^{-1}$. Calculate $\\Lambda_m$.",
      ),
      step(
        1,
        "$\\Lambda_m = \\frac{0.02 \\times 1000}{0.5} = \\frac{20}{0.5} = \\mathbf{40\\text{ S cm}^2\\text{mol}^{-1}}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि अनन्त तनुतामा $\\Lambda_m^\\circ(\\text{NH}_4\\text{Cl}) = 130$, $\\Lambda_m^\\circ(\\text{NaOH}) = 248$ र $\\Lambda_m^\\circ(\\text{NaCl}) = 126\\text{ S cm}^2\\text{mol}^{-1}$ छ भने Kohlrausch नियमबाट **$\\Lambda_m^\\circ(\\text{NH}_4\\text{OH})$** को मान कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Given limiting molar conductances $\\Lambda_m^\\circ(\\text{NH}_4\\text{Cl}) = 130$, $\\Lambda_m^\\circ(\\text{NaOH}) = 248$, and $\\Lambda_m^\\circ(\\text{NaCl}) = 126\\text{ S cm}^2\\text{mol}^{-1}$, apply **Kohlrausch's Law** to find **$\\Lambda_m^\\circ(\\text{NH}_4\\text{OH})$**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 252,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$\\Lambda_m^\\circ(\\text{NH}_4\\text{OH}) = 130 + 248 - 126 = 252\\text{ S cm}^2\\text{mol}^{-1}$।",
            ),
          ],
          en: [p("$130 + 248 - 126 = 252\\text{ S cm}^2\\text{mol}^{-1}$.")],
        },
      },
    },
  },
  {
    parentCode: "c12-mat-geo-vectors",
    code: "c12-mat-t9-hyperbola-eccentricity-asymptotes-vector-product",
    titleNe: "NEB कक्षा १२ गणित: Hyperbola (अतिपरवलय) र सदिश गुणनफल (Cross & Scalar Triple Product)",
    titleEn: "NEB Class 12 Maths: Hyperbola Asymptotes & Eccentricity + Vector Cross/Triple Products",
    prefix: "NEB 12 Maths 9: Hyperbola & Vector Products",
    lessonNe: [
      p(
        "Conic Sections मा **Ellipse ($e < 1$)** पछि **Hyperbola ($e > 1$)** को मुख्य समीकरण, Focus, Latus Rectum र Asymptotes बाट NEB र IOE मा सिधै प्रश्न आउँछन्। त्यस्तै ३डी क्षेत्रमितिमा **Cross Product** ले क्षेत्रफल र **Scalar Triple Product** ले आयतन दिन्छ!",
      ),
      m(
        "\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1, \\qquad e = \\sqrt{1 + \\frac{b^2}{a^2}} > 1, \\qquad [\\vec{a}\\ \\vec{b}\\ \\vec{c}] = \\vec{a}\\cdot(\\vec{b} \\times \\vec{c})",
      ),
      table(
        ["अवधारणा", "मानक सूत्र", "ज्यामितीय अर्थ"],
        [
          [
            "**Hyperbola नाभि र Latus Rectum**",
            "Foci $(\\pm ae, 0)$, Latus Rectum $= \\frac{2b^2}{a}$",
            "**Rectangular Hyperbola ($a = b$)** मा $e = \\mathbf{\\sqrt{2}}$ र Asymptotes $90^\\circ$ मा काटिन्छन्!",
          ],
          ["**Asymptotes**", "$y = \\pm\\frac{b}{a}x$", "अनन्तमा Hyperbola लाई छुने सिधा रेखाहरू"],
          [
            "**सदिश गुणनफल ($\\vec{a} \\times \\vec{b}$)**",
            "समानान्तर चतुर्भुजको क्षेत्रफल $= |\\vec{a} \\times \\vec{b}|$",
            "त्रिभुजको क्षेत्रफल $= \\frac{1}{2}|\\vec{a} \\times \\vec{b}|$",
          ],
          [
            "**Scalar Triple Product $[\\vec{a}\\ \\vec{b}\\ \\vec{c}]$**",
            "Parallelepiped को आयतन",
            "यदि $[\\vec{a}\\ \\vec{b}\\ \\vec{c}] = 0 \\implies$ तीन सदिश **Coplanar (एउटै समतलमा)**!",
          ],
        ],
        "Hyperbola र सदिश त्रिक गुणनफल सारांश (NEB Class 12)",
      ),
    ],
    lessonEn: [
      p(
        "**Spot Ellipse vs Hyperbola Instant Formula Flip:**\nIn an Ellipse ($\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$), $e = \\sqrt{1 - \\frac{b^2}{a^2}} < 1$; in a Hyperbola ($\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$), simply flip minus to plus: **$e = \\sqrt{1 + \\frac{b^2}{a^2}} > 1$** (note $a$ stays under the positive $x^2$ term even if $b > a$!).",
      ),
      callout(
        "tip",
        "**Tetrahedron vs Parallelepiped Volume:** Volume of a parallelepiped $= |[\\vec{a}\\ \\vec{b}\\ \\vec{c}]|$; volume of a tetrahedron spanned by the same three coterminous edges is **$\\frac{1}{6}|[\\vec{a}\\ \\vec{b}\\ \\vec{c}]|$**!",
      ),
    ],
    noteNe: [
      p(
        "**क्रस प्रोडक्ट क्रम नियम:** $\\vec{a} \\times \\vec{b} = -(\\vec{b} \\times \\vec{a})$, तसर्थ $\\hat{i} \\times \\hat{j} = \\hat{k}$ तर $\\hat{j} \\times \\hat{i} = -\\hat{k}$ र $\\vec{a} \\times \\vec{a} = \\vec{0}$!",
      ),
    ],
    noteEn: [
      p(
        "Three vectors $\\vec{a}, \\vec{b}, \\vec{c}$ are **coplanar** if and only if their $3 \\times 3$ determinant (**Scalar Triple Product**) equals **$0$**!",
      ),
    ],
    exampleNe: [
      p(
        "यदि $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$ एक Hyperbola हो भने यसको **Eccentricity ($e$)** र **Latus Rectum** निकाल्नुहोस्।",
      ),
      step(
        1,
        "$a^2 = 16 \\ (a=4)$, $b^2 = 9 \\ (b=3) \\implies e = \\sqrt{1 + \\frac{9}{16}} = \\frac{5}{4} = \\mathbf{1.25}$; Latus Rectum $= \\frac{2(9)}{4} = \\mathbf{4.5}$।",
      ),
    ],
    exampleEn: [
      p(
        "Find the area of the triangle with adjacent edge vectors $\\vec{a} = 3\\hat{i} + 4\\hat{j}$ and $\\vec{b} = 5\\hat{k}$.",
      ),
      step(
        1,
        "$|\\vec{a}| = 5$, $|\\vec{b}| = 5$, angle $= 90^\\circ \\implies \\text{Area} = \\frac{1}{2}|\\vec{a} \\times \\vec{b}| = \\frac{1}{2}(5)(5) = \\mathbf{12.5}$ sq. units.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि सदिशहरू $\\vec{a} = 2\\hat{i} + \\hat{j}$, $\\vec{b} = \\hat{i} + 3\\hat{j} + 2\\hat{k}$, र $\\vec{c} = 3\\hat{i} + \\hat{j} + \\hat{k}$ ले एउटा **Parallelepiped** बनाउँछन् भने यसको **आयतन (Volume, घन एकाइमा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Find the volume of the parallelepiped (in cubic units) spanned by $\\vec{a} = 2\\hat{i} + \\hat{j}$, $\\vec{b} = \\hat{i} + 3\\hat{j} + 2\\hat{k}$, and $\\vec{c} = 3\\hat{i} + \\hat{j} + \\hat{k}$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 7,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$|[\\vec{a}\\ \\vec{b}\\ \\vec{c}]| = |2(3\\cdot 1 - 2\\cdot 1) - 1(1\\cdot 1 - 2\\cdot 3) + 0| = |2 - (-5)| = 7$ घन एकाइ।",
            ),
          ],
          en: [
            p(
              "$\\det\\begin{pmatrix} 2 & 1 & 0 \\\\ 1 & 3 & 2 \\\\ 3 & 1 & 1 \\end{pmatrix} = 2(3 - 2) - 1(1 - 6) = 2 + 5 = 7$.",
            ),
          ],
        },
      },
    },
  },
];

/**
 * Wave 15 (Part C) — 2 Open English Academic & Workplace Writing topics.
 */
export const OPEN_ENGLISH_WAVE15_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "eng-w-academic-pro",
    code: "eng-t15-research-proposal-report-citation-apa-writing",
    titleNe: "विश्वविद्यालय र व्यावसायिक लेखन: Research Proposal, Field Report र APA Citation",
    titleEn: "Academic & University Writing: Research Proposal Structure, Reports & APA Citation Rules",
    prefix: "English Writing 15: Research & APA Citations",
    lessonNe: [
      p(
        "स्नातक/स्नातकोत्तर (TU, KU, PU) प्रोजेक्ट, थेसिस र NGO/अनुसन्धान प्रतिवेदन लेख्दा सटीक **Research Proposal ढाँचा**, **Literature Review**, र **APA 7th Edition Citation** जान्नु अनिवार्य हुन्छ — यसले **Plagiarism (बौद्धिक चोरी)** बाट जोगाउँछ!",
      ),
      list([
        "**१. Research Proposal का ५ खण्ड:** **(1) Title & Problem Statement** (के र किन अध्ययन गर्ने?), **(2) Research Objectives & Questions**, **(3) Brief Literature Review**, **(4) Methodology** (Sample size, Survey/Experiment, Tools), र **(5) Expected Timeline & Budget**।",
        "**२. APA 7th In-Text Citation सूत्र:** उद्धरण गर्दा `(Author, Year)` वा पराफ्रेज गर्दा *Sharma (2024) found that...*; प्रत्यक्ष उद्धरण भए पृष्ठ संख्या पनि राख्नुहोस्: `(Adhikari, 2023, p. 45)`।",
        "**३. Reference List नियम:** पानाको अन्त्यमा लेखका थरको **वर्णानुक्रम (A–Z)** मा राखी दोस्रो हरफमा **Hanging Indent** दिने!",
      ]),
    ],
    lessonEn: [
      p(
        "**Three Rules to Avoid Plagiarism in University Assignments:**\n1. **Paraphrase genuinely:** Do not swap just two adjectives — understand the idea, close the PDF, and write it cleanly in your own structure **while STILL citing `(Author, Year)`**!\n2. **Three or more authors in APA 7th:** Immediately use **`et al.`** right from the very first citation: `(Thapa et al., 2024)`.\n3. **Formal Academic Tone:** Prefer active/objective phrasing (*'Data indicate a $15\\%$ rise'* rather than casual *'Basically guys, the numbers went way up'*).",
      ),
    ],
    noteNe: [
      p(
        "**उद्धरण नियम:** अर्काको विचार आफ्नै शब्दमा सारांश (Paraphrase) लेखे पनि **Author र Year (`(Thapa, 2024)`) उल्लेख गर्नै पर्छ** — नत्र त्यो Plagiarism मानिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**APA 7th Edition update:** Unlike older APA 6th, **APA 7th omits publisher city location** in book references (*Oxford University Press.*, not *New York, NY: Oxford*).",
      ),
    ],
    exampleNe: [
      p(
        "यदि ३ जना लेखक (Bhandari, Gurung, & Rai, 2024) को शोधपत्र पहिलो पटक वाक्यभित्र उद्धृत गर्नु छ भने **APA 7th** अनुसार कसरी लेख्ने ?",
      ),
      step(1, "तीन वा बढी लेखक हुँदा पहिलो पटकबाटै **`(Bhandari et al., 2024)`** लेखिन्छ।"),
    ],
    exampleEn: [
      p("Fix this weak problem statement: *'Students are lazy and bad at math.'*"),
      step(
        1,
        "Academic rewrite: *'Despite syllabus reforms, Grade 10 students in rural public schools report persistent conceptual difficulty in quadratic word problems.'*",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "यदि तपाईँले अर्को शोधकर्ताको अध्ययनबाट मुख्य निष्कर्ष **आफ्नै शब्दमा सारांश (Paraphrase)** लेख्नुभयो भने **APA Citation** अनुसार के गर्नुपर्छ ?",
        ),
      ],
      en: [
        p(
          "When you **paraphrase** a researcher's findings completely in your own words in an academic paper, what is required under APA style?",
        ),
      ],
      options: [
        opt(
          "a",
          "आफ्नै शब्द भएकाले लेखक र वर्ष कतै नराखे पनि हुन्छ",
          "No citation is needed because the wording is original",
        ),
        opt(
          "b",
          "वाक्यमा (Author, Year) उद्धृत गरी Reference List मा पूर्ण विवरण राख्नुपर्छ",
          "Include an in-text (Author, Year) citation and full entry in References",
        ),
        opt("c", "लेखकको नाम मेटाएर 'Internet' मात्र लेख्नुपर्छ", "Write 'Internet' instead of the author"),
        opt("d", "रङ्गीन फन्टमा राखिदिए पुग्छ", "Simply change text color to blue"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "शब्द आफ्नै भए पनि विचार अर्काको भएकाले स्रोत नदिँदा Plagiarism ठहरिन्छ।",
            en: "Borrowing ideas without attribution is still plagiarism even when paraphrased.",
          },
          c: { ne: "'Internet' स्रोत उद्धरण होइन।", en: "'Internet' is not a valid academic citation." },
          d: {
            ne: "फन्ट रङले उद्धरणको कानुनी र शैक्षिक नियम पूरा गर्दैन।",
            en: "Formatting alone never credits a source.",
          },
        }),
      },
    },
  },
  {
    parentCode: "eng-w-academic-pro",
    code: "eng-t16-business-emails-meeting-minutes-memo-writing",
    titleNe: "अफिस अङ्ग्रेजी लेखन: Business Email, Meeting Minutes र Official Memo",
    titleEn: "Workplace English Communication: Actionable Business Emails, Meeting Minutes & Memos",
    prefix: "English Writing 16: Emails, Minutes & Memos",
    lessonNe: [
      p(
        "नेपालका कर्पोरेट बैंक, IT कम्पनी र विकास संस्थामा स्पष्ट **Business Email**, बैठकको निर्णय अभिलेख (**Meeting Minutes**), र आन्तरिक **Memo** लेख्न जान्दा तपाईँको व्यावसायिक विश्वसनीयता तुरुन्तै बढ्छ!",
      ),
      table(
        ["कागजात प्रकार", "अनिवार्य भागहरू", "उच्च स्तरीय लेखन नियम"],
        [
          [
            "**Business Email**",
            "Clear Subject line (`Action Required: Q3 Budget by Dec 5`), Greeting, Bottom-Line First (`BLUF`), Sign-off",
            "पहिले नै उद्देश्य लेख्नुहोस्, त्यसपछि बुँदामा कारण र अर्को कदम!",
          ],
          [
            "**Meeting Minutes**",
            "Date/Time, Attendees (Present/Apologies), Agenda Items, **Decisions Taken**, **Action Owner + Deadline**",
            "व्यक्तिगत गफ होइन, केवल **के निर्णय भयो र कसले कहिले पूरा गर्ने** लेख्नुहोस्!",
          ],
          [
            "**Internal Memo**",
            "`TO:`, `FROM:`, `DATE:`, `SUBJECT:` + Short Directive/Update",
            "प्रत्यक्ष, मर्यादित र बुलेट बुँदामा सीमित राख्नुहोस्",
          ],
        ],
        "कार्यालय अङ्ग्रेजी लेखन मानक तालिका",
      ),
    ],
    lessonEn: [
      p(
        "**5 Golden Habits for Crisp Workplace Emails:**\n1. Write an explicit, searchable **Subject Line** (*'Leave Request: Dec 8–10 (A. Karki)'*, never *'Urgent'* or *'Hello'*!).\n2. Put your core request in the **first $2$ lines** (**BLUF — Bottom Line Up Front**).\n3. Use **`CC`** for people who should stay informed and **`BCC`** carefully (such as bulk customer/student updates so private emails stay hidden!).\n4. Verify attachments BEFORE clicking Send if you wrote *'Please find attached...'*.\n5. End with concrete next steps (*'Could you confirm by Thursday 4:00 PM?'*).",
      ),
    ],
    noteNe: [
      p(
        "**Meeting Minutes नियम:** बैठक सकिएको **२४ घण्टाभित्रै** पास्ट टेन्समा (उदा. *'The committee **approved**...', 'Sita **will submit** the draft by Monday'*) इमेल पठाउनु उत्तम मानिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Never use **`Reply All`** on a $50$-person company announcement just to say *'Noted, thanks!'* — reply directly to the sender only!",
      ),
    ],
    exampleNe: [
      p(
        "यदि तिमीले ४० जना ग्राहकलाई एउटै प्रवर्द्धन वा शुल्क सूचना इमेल पठाउँदै छौ ताकि कसैले अर्काको इमेल ठेगाना नदेखोस् भने कुन फिल्ड प्रयोग गर्ने ?",
      ),
      step(1, "**`BCC` (Blind Carbon Copy)** फिल्डमा ग्राहकका इमेलहरू राख्ने (`To` मा आफ्नै कार्यालयको ठेगाना राख्ने)।"),
    ],
    exampleEn: [
      p(
        "Rewrite this vague email opener: *'Hi sir, regarding the file thing we talked about sometime last week, please check fast.'*",
      ),
      step(
        1,
        "*'Dear Mr. Shrestha, Could you please review the attached Q3 Invoice summary and share any edits by Friday, 3:00 PM?'*",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("बैठकको अभिलेख (**Meeting Minutes**) लेख्दा कुन दुई कुरा प्रत्येक निर्णयसँगै अनिवार्य रूपमा उल्लेख गर्नुपर्छ ?")],
      en: [
        p(
          "When recording **Meeting Minutes**, what two details must accompany every assigned action item for real workplace accountability?",
        ),
      ],
      options: [
        opt("a", "सबै सदस्यको रङीन फोटो र खाजाको बिल", "Color photos of members and snack receipts"),
        opt(
          "b",
          "जिम्मेवार व्यक्ति (Action Owner) र पूरा गर्ने समयसीमा (Deadline)",
          "The responsible Action Owner and explicit Deadline",
        ),
        opt("c", "बैठक कक्षको भित्ता रङ र तापक्रम", "Room wall color and temperature"),
        opt("d", "अध्यक्षको व्यक्तिगत डायरी", "The chairperson's personal diary"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "खाजा बिल र फोटो बैठकको कार्य–निर्णय अभिलेख होइनन्।",
            en: "Catering receipts and photos do not establish task ownership.",
          },
          c: {
            ne: "कोठाको रङ वा तापक्रम बैठकको निर्णयमा असम्बन्धित हुन्छन्।",
            en: "Room decor is irrelevant to project accountability.",
          },
          d: {
            ne: "व्यक्तिगत डायरी आधिकारिक संस्थागत Minutes होइन।",
            en: "Personal diaries do not track shared team commitments.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 15 (Part D) — 1 High-Demand Foundations / Loksewa IQ Maths topic (Unitary, Time & Work, Pipes).
 */
export const FOUNDATIONS_WAVE15_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "fnd-math-numbers",
    code: "fnd-math-t12-unitary-method-time-work-pipes-cisterns",
    titleNe: "ऐकिक नियम (Unitary Method), समय–काम (Time & Work) र धारा–ट्याङ्की (Pipes & Cisterns)",
    titleEn: "Foundations & Exam Maths: Unitary Method, Time & Work + Pipes & Cisterns Shortcuts",
    prefix: "Foundations Math 12: Unitary, Time & Work",
    lessonNe: [
      p(
        "कक्षा ६–८ BLE, SEE, CMAT र **लोकसेवा IQ** मा **समय र काम (Time & Work)** का प्रश्न सबैभन्दा छिटो **LCM (कुल कार्य एकाइ)** विधिबाट हल हुन्छन् — भिन्न जोडेर समय खेर फाल्नै पर्दैन!",
      ),
      m("\\text{Combined Time} = \\frac{AB}{A + B}, \\qquad M_1 D_1 H_1 / W_1 = M_2 D_2 H_2 / W_2"),
      table(
        ["अवस्था", "सर्टकट सूत्र / तर्क", "सावधानी (Exam Trap)"],
        [
          [
            "**प्रत्यक्ष vs व्युत्क्रम विचरण**",
            "**बढी मान्छे = कम दिन** (Inverse: $M_1 D_1 = M_2 D_2$)",
            "बढी कलम = बढी मूल्य (Direct); तर काम गर्ने मान्छे र दिन **उल्टो** हुन्छन्!",
          ],
          [
            "**A एक्लैले $A$ दिन र B ले $B$ दिन**",
            "दुवै मिलेर $= \\frac{A \\times B}{A + B}$ दिन",
            "LCM मेथड: कुल काम $= \\text{LCM}(A, B)$ एकाइ मान्ने!",
          ],
          [
            "**भर्ने धारा ($+$) र खाली गर्ने ($-$)**",
            "खुला प्वालले ट्याङ्की रित्याउने हुँदा दर **घटाउनुपर्छ** ($+$ र $-$)",
            "$\\text{Net Rate} = \\frac{1}{A} - \\frac{1}{B}$",
          ],
        ],
        "ऐकिक नियम, समय–काम र धारा–ट्याङ्की सूत्र तालिका",
      ),
    ],
    lessonEn: [
      p(
        "**30-Second LCM Work Method (Beats Fractions Every Time!):**\nSuppose Tap A fills a tank in **$12\\text{ hours}$**, Tap B fills in **$15\\text{ hours}$**, and Drain Pipe C empties it in **$20\\text{ hours}$**. Assume total tank capacity $= \\text{LCM}(12, 15, 20) = \\mathbf{60\\text{ litres}}$!\n- Rates per hour: Tap A $= +5\\text{ L/h}$, Tap B $= +4\\text{ L/h}$, Drain C $= -3\\text{ L/h}$.\n- All three open together: Net fill $= 5 + 4 - 3 = \\mathbf{+6\\text{ L/h}} \\implies$ Time $= \\frac{60}{6} = \\mathbf{10\\text{ hours}}$!",
      ),
    ],
    noteNe: [
      p(
        "**ज्याला (Wages) नियम:** यदि A र B ले सँगै काम पूरा गरे भने पाउने कुल पैसा (ज्याला) उनीहरूले **गरेको काम / कार्यक्षमताको अनुपात** मा बाँडिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**MDH Rule check:** If $12$ workers build $3$ walls in $8$ days, how many days take $16$ workers to build $4$ walls? Set $\\frac{12 \\times 8}{3} = \\frac{16 \\times D_2}{4} \\implies 32 = 4 D_2 \\implies D_2 = \\mathbf{8\\text{ days}}$!",
      ),
    ],
    exampleNe: [
      p(
        "यदि **१० जना कामदार** ले एउटा घरको काम **१२ दिनमा** सिध्याउँछन् भने त्यही काम **८ दिनमै** सिध्याउन कति जना कामदार चाहिन्छन् ?",
      ),
      step(
        1,
        "व्युत्क्रम सम्बन्ध भएकाले $M_1 D_1 = M_2 D_2 \\implies 10 \\times 12 = M_2 \\times 8 \\implies M_2 = \\frac{120}{8} = \\mathbf{15\\text{ जना}}$।",
      ),
    ],
    exampleEn: [
      p(
        "Sita finishes a task alone in $10$ days and Gita finishes it alone in $15$ days. How many days do they take **together**?",
      ),
      step(
        1,
        "Using $\\frac{AB}{A+B} = \\frac{10 \\times 15}{10 + 15} = \\frac{150}{25} = \\mathbf{6\\text{ days}}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "रामले एउटा काम एक्लै **$12$ दिनमा** र श्यामले त्यही काम एक्लै **$24$ दिनमा** पूरा गर्छन्। दुवै जना **मिलेर सँगै** काम गरेमा कति **दिनमा** पूरा हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Ram can complete a job alone in **$12$ days**, and Shyam can complete it alone in **$24$ days**. How many **days** will they take working **together**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 8,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$\\text{Days} = \\frac{12 \\times 24}{12 + 24} = \\frac{288}{36} = 8\\text{ दिन}$ (वा LCM $= 24$, दर $2 + 1 = 3 \\implies 24 / 3 = 8$)।",
            ),
          ],
          en: [p("$\\frac{12 \\times 24}{12 + 24} = \\frac{288}{36} = 8\\text{ days}$.")],
        },
      },
    },
  },
];

export async function seedNeb11Wave15Topics(
  academics: AcademicsService,
  content: ContentService,
  people: StaffPool,
  curriculumId: string,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await publishDigitalTopics(
    academics,
    content,
    people,
    curriculumId,
    nodes,
    NEB11_WAVE15_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedNeb12Wave15Topics(
  academics: AcademicsService,
  content: ContentService,
  people: StaffPool,
  curriculumId: string,
  nodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await publishDigitalTopics(
    academics,
    content,
    people,
    curriculumId,
    nodes,
    NEB12_WAVE15_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedOpenWave15Topics(
  academics: AcademicsService,
  content: ContentService,
  people: StaffPool,
  openSyllabi: OpenLearningSyllabi,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await publishDigitalTopics(
    academics,
    content,
    people,
    openSyllabi.english.curriculumId,
    openSyllabi.english.nodes,
    OPEN_ENGLISH_WAVE15_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    openSyllabi.foundations.curriculumId,
    openSyllabi.foundations.nodes,
    FOUNDATIONS_WAVE15_TOPICS,
    stats,
    existingTitles,
  );
}

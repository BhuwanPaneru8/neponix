import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  type DigitalTopicSpec,
  list,
  m,
  opt,
  p,
  publishDigitalTopics,
  type SeedStats,
  type StaffPool,
  step,
  whyWrong,
} from "./helpers.js";

/**
 * NEB Class 11 Remaining Units — 12 bilingual topics completing all 9 Class 11 subjects.
 */
export const NEB11_REMAINING_TOPICS: DigitalTopicSpec[] = [
  {
    parentCode: "c11-phy-work-energy",
    code: "c11-phy-t5-work-energy-theorem-power",
    titleNe: "कार्य–ऊर्जा साध्य, संरक्षी बल र यान्त्रिक ऊर्जा संरक्षण",
    titleEn: "Work-Energy Theorem, Conservative Forces & Vertical Loop",
    prefix: "NEB 11 Physics 5: Work-Energy Theorem",
    lessonNe: [
      p(
        "**कार्य–ऊर्जा साध्य:** कुल बलले गरेको कार्य वस्तुको गतिज ऊर्जा परिवर्तनसँग बराबर हुन्छ (**$W = \\Delta KE = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$**)। घर्षणरहित यान्त्रिक प्रणालीमा $KE + PE = \\text{स्थिर}$ रहन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Work done by a variable force equals $\\int F\\,dx$, and net work equals change in kinetic energy ($W_{\\text{net}} = \\Delta K$). For a mass looping vertically without string slack, minimum bottom launch speed is $v_{\\text{bottom}} = \\sqrt{5gr}$ and top speed is $\\sqrt{gr}$.",
      ),
    ],
    noteNe: [
      p(
        "स्प्रिङमा संचित प्रत्यास्थ स्थितिज ऊर्जा $U = \\frac{1}{2}kx^2$ हुन्छ; असमान पथमा गुरुत्वाकर्षण कार्य **पथमा निर्भर नहुने (Path-independent)** भएकाले संरक्षी बल हो।",
      ),
    ],
    noteEn: [
      p(
        "Horsepower conversion: **$1\\text{ HP} = 746\\text{ Watts}$**; instantaneous power $P = \\vec{F}\\cdot\\vec{v}$.",
      ),
    ],
    exampleNe: [
      p("$2\\text{ kg}$ को वस्तुमा कार्य गरी वेग $3\\text{ m/s}$ बाट $5\\text{ m/s}$ पुर्‍याउँदा कति कार्य भयो ?"),
      step(1, "$W = \\frac{1}{2}(2)(5^2 - 3^2) = 1 \\times (25 - 9) = 16\\text{ J}$।"),
    ],
    exampleEn: [
      p("Find energy stored in a spring ($k = 200\\text{ N/m}$) compressed by $0.1\\text{ m}$."),
      step(1, "$U = \\frac{1}{2}kx^2 = 0.5 \\times 200 \\times 0.01 = 1\\text{ J}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि $4\\text{ kg}$ पिण्डको वेग $2\\text{ m/s}$ बाट बढेर $4\\text{ m/s}$ पुग्छ भने कति जुल (J) खुद कार्य गरियो ?",
        ),
      ],
      en: [
        p(
          "How much net work (in Joules) accelerates a $4\\text{ kg}$ object from $2\\text{ m/s}$ to $4\\text{ m/s}$?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 24,
        tolerance: 0.05,
        unit: "J",
        explanation: {
          ne: [p("$W = \\frac{1}{2}(4)(4^2 - 2^2) = 2 \\times 12 = 24\\text{ J}$।")],
          en: [p("$W = \\Delta KE = 2 \\times (16 - 4) = 24\\text{ J}$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-che-inorganic",
    code: "c11-che-t5-halogens-ammonia-metallurgy",
    titleNe: "ह्यालोजन (Cl₂/Br₂/I₂), अक्सिजन/सल्फर र धातु निष्कासन सिद्धान्त",
    titleEn: "Halogens, Sulphuric Acid (Contact Process) & Carbon/Iron Metallurgy",
    prefix: "NEB 11 Chemistry 5: Non-Metals & Metallurgy",
    lessonNe: [
      p(
        "**कन्ट्याक्ट विधि ($H_2SO_4$):** $\\text{S} \\to \\text{SO}_2 \\xrightarrow{\\text{V}_2\\text{O}_5,\\; 450^\\circ\\text{C}} \\text{SO}_3 \\xrightarrow{H_2SO_4} \\text{H}_2\\text{S}_2\\text{O}_7\\text{ (Oleum)} \\xrightarrow{\\text{H}_2\\text{O}} \\text{H}_2\\text{SO}_4$। **ह्यालोजन:** इलेक्ट्रोन बन्धुता क्रम $Cl > F > Br > I$, अक्सिकरण शक्ति $F_2 > Cl_2 > Br_2 > I_2$।",
      ),
    ],
    lessonEn: [
      p(
        "**Contact Process** uses **$V_2O_5$ catalyst** at $450^\\circ\\text{C}$ and absorbs $\\text{SO}_3$ in conc. $\\text{H}_2\\text{SO}_4$ (not directly in water, which forms acid fog!) to yield **Oleum**. **Ellingham principles:** Carbon reduces moderately reactive metal oxides like ZnO/Fe₂O₃ cleanly.",
      ),
    ],
    noteNe: [
      p(
        "सान्द्र सल्फ्युरिक अम्ललाई पानीमा तनु बनाउँदा सधैँ **विस्तारै अम्ललाई पानीमा** हालिन्छ — उल्टो पानीलाई अम्लमा हाले अत्यधिक तापले छिटा पर्न सक्छ!",
      ),
    ],
    noteEn: [
      p(
        "Hydrogen bonding makes HF liquid at room temperature ($b.p.\\; 19.5^\\circ\\text{C}$) whereas HCl, HBr, and HI are gases.",
      ),
    ],
    exampleNe: [
      p(
        "कन्ट्याक्ट विधिमा $\\text{SO}_3$ ग्यास सिधै पानीमा नघुलाई सान्द्र $\\text{H}_2\\text{SO}_4$ मा किन सोसिन्छ ?",
      ),
      step(
        1,
        "पानीसँग सिधै प्रतिक्रिया अत्यधिक तापक्षेपी हुँदा सल्फ्युरिक अम्लको बाक्लो कुहिरो (Acid mist) बनेर संकलन गर्न असम्भव हुन्छ; तसर्थ ओलियम ($\\text{H}_2\\text{S}_2\\text{O}_7$) बनाएर मात्र पानी मिसाइन्छ।",
      ),
    ],
    exampleEn: [
      p("Arrange halogen hydrides in order of decreasing acidic strength in water."),
      step(1, "**HI > HBr > HCl > HF** because longer H–I bond breaks easiest to release $H^+$."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("सल्फ्युरिक अम्ल उत्पादन गर्ने आधुनिक 'कन्ट्याक्ट विधि' मा कुन उत्प्रेरक (Catalyst) प्रयोग गरिन्छ ?")],
      en: [
        p("Which catalyst is used in the Contact Process for converting $\\text{SO}_2$ into $\\text{SO}_3$?"),
      ],
      options: [
        opt("a", "म्याङ्गानिज डाइअक्साइड ($\\text{MnO}_2$)", "MnO2"),
        opt("b", "भ्यानेडियम पेन्टाअक्साइड ($\\text{V}_2\\text{O}_5$)", "Vanadium pentoxide (V2O5)"),
        opt("c", "फलाम + मोलिब्डेनम", "Fe / Mo"),
        opt("d", "निकेल (Ni)", "Nickel"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "$\\text{MnO}_2$ ले $\\text{KClO}_3$/$\\text{H}_2\\text{O}_2$ विच्छेदन गर्छ।",
            en: "Decomposes KClO3/H2O2.",
          },
          c: { ne: "Fe/Mo ह्याबर अमोनिया विधिमा प्रयोग हुन्छ।", en: "Used in Haber ammonia process." },
          d: { ne: "निकेल वनस्पति घ्यु हाइड्रोजनीकरणमा हो।", en: "Used in hydrogenation." },
        }),
        explanation: {
          ne: [
            p(
              "$\\text{V}_2\\text{O}_5$ उत्प्रेरकले $2\\text{SO}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{SO}_3$ छिटो गराउँछ।",
            ),
          ],
          en: [p("Vanadium(V) oxide ($\\text{V}_2\\text{O}_5$) catalyses $\\text{SO}_2$ oxidation cleanly.")],
        },
      },
    },
  },
  {
    parentCode: "c11-mat-trig-geo",
    code: "c11-mat-t3-general-trig-pair-of-lines",
    titleNe: "त्रिकोणमितिको व्यापक मान (General Value) र सरलरेखा जोडा",
    titleEn: "General Trigonometric Solutions & Pair of Straight Lines",
    prefix: "NEB 11 Maths 3: General Trig & Analytical Geo",
    lessonNe: [
      m(
        "\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n\\alpha, \\quad \\cos\\theta = \\cos\\alpha \\implies \\theta = 2n\\pi \\pm \\alpha, \\quad \\tan\\theta = \\tan\\alpha \\implies \\theta = n\\pi + \\alpha",
      ),
      p(
        "दुई समघाती रेखा $ax^2 + 2hxy + by^2 = 0$ बिचको कोण **$\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{a + b}$**।",
      ),
    ],
    lessonEn: [
      p(
        "Express infinite periodic solutions compactly via integers $n \\in \\mathbb{Z}$ (`nπ + (-1)ⁿα` for sine, `2nπ ± α` for cosine, `nπ + α` for tangent). For $ax^2 + 2hxy + by^2 = 0$, the angle bisector pair is $\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}$.",
      ),
    ],
    noteNe: [p("यसमा कोण $\\alpha$ लाई सधैँ **रेडियन ($\\pi/6, \\pi/4, \\pi/3$)** मा लेख्नुहोस्, डिग्रीमा होइन!")],
    noteEn: [
      p(
        "Principal value $\\alpha$ always lies in $[-\\pi/2, \\pi/2]$ for sine/tangent and $[0, \\pi]$ for cosine.",
      ),
    ],
    exampleNe: [
      p("$\\tan\\theta = 1$ को व्यापक मान (General value) लेख्नुहोस्।"),
      step(
        1,
        "$\\tan\\theta = \\tan\\left(\\frac{\\pi}{4}\\right) \\implies \\theta = n\\pi + \\frac{\\pi}{4},\\; n\\in\\mathbb{Z}$।",
      ),
    ],
    exampleEn: [
      p("Find acute angle between lines $x^2 - 4xy + y^2 = 0$ ($a=1, 2h=-4 \\implies h=-2, b=1$)."),
      step(1, "$\\tan\\theta = \\frac{2\\sqrt{4 - 1}}{1 + 1} = \\sqrt{3} \\implies \\theta = 60^\\circ$."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("$\\cos\\theta = \\cos\\alpha$ को सही व्यापक मान (General solution, $n \\in \\mathbb{Z}$) कुन हो ?"),
      ],
      en: [
        p(
          "Which formula gives the general solution of $\\cos\\theta = \\cos\\alpha$ for $n \\in \\mathbb{Z}$?",
        ),
      ],
      options: [
        opt("a", "$n\\pi + (-1)^n\\alpha$", "nπ + (-1)^n α"),
        opt("b", "$2n\\pi \\pm \\alpha$", "2nπ ± α"),
        opt("c", "$n\\pi + \\alpha$", "nπ + α"),
        opt("d", "$n\\pi - \\alpha$", "nπ - α"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "यो $\\sin\\theta = \\sin\\alpha$ को व्यापक मान हो।", en: "General solution for sine." },
          c: { ne: "यो $\\tan\\theta = \\tan\\alpha$ को व्यापक मान हो।", en: "General solution for tangent." },
          d: { ne: "अपूर्ण रूप हो।", en: "Incomplete expression." },
        }),
        explanation: {
          ne: [
            p("$\\cos$ सम (Even) फलन हुने भएकाले $+\\alpha$ र $-\\alpha$ दुवै समान भई $2n\\pi \\pm \\alpha$ हुन्छ।"),
          ],
          en: [p("Since cosine is even and $2\\pi$-periodic, $\\theta = 2n\\pi \\pm \\alpha$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-mat-vectors-stats",
    code: "c11-mat-t4-vectors-skewness-conditional-prob",
    titleNe: "भेक्टर, स्किउनेस (Skewness) र ससर्त सम्भाव्यता (Bayes)",
    titleEn: "Vectors, Skewness Measures & Conditional Probability / Bayes Rule",
    prefix: "NEB 11 Maths 4: Skewness & Probability",
    lessonNe: [
      m(
        "Sk_p = \\frac{\\bar{X} - M_o}{\\sigma} \\approx \\frac{3(\\bar{X} - M_d)}{\\sigma}, \\qquad P(A|B) = \\frac{P(A \\cap B)}{P(B)}",
      ),
      p(
        "स्वतन्त्र घटनाका लागि $P(A \\cap B) = P(A) \\cdot P(B)$; **परस्पर अपवर्जी (Mutually Exclusive)** मा $P(A \\cup B) = P(A) + P(B)$।",
      ),
    ],
    lessonEn: [
      p(
        "**Karl Pearson's Skewness ($Sk_p$)** measures distribution asymmetry ($0$ if Mean = Median = Mode). **Conditional probability** narrows sample space to $B$: $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$, powering **Bayes' Theorem**.",
      ),
    ],
    noteNe: [p("तथ्याङ्क दायाँतिर तन्किएको (**Positive Skew**) भए **Mean > Median > Mode** हुन्छ!")],
    noteEn: [
      p(
        "Bowley's Skewness relies purely on quartiles: $Sk_B = \\frac{Q_3 + Q_1 - 2M_d}{Q_3 - Q_1}$ (stays inside $[-1, +1]$).",
      ),
    ],
    exampleNe: [
      p("यदि $\\bar{X} = 45$, $M_o = 40$ र $\\sigma = 10$ भए कार्ल पियर्सनको विषमता गुणांक ($Sk_p$) निकाल्नुहोस्।"),
      step(1, "$Sk_p = \\frac{45 - 40}{10} = +0.5$ (धनात्मक स्किउड)।"),
    ],
    exampleEn: [
      p("Given $P(A) = 0.5, P(B) = 0.4, P(A\\cap B) = 0.2$, compute $P(A|B)$."),
      step(1, "$P(A|B) = \\frac{0.2}{0.4} = 0.5$ (notice $A$ and $B$ are independent!)."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("यदि $P(A \\cap B) = 0.15$ र $P(B) = 0.30$ छ भने ससर्त सम्भाव्यता $P(A|B)$ कति हुन्छ ?")],
      en: [p("If $P(A \\cap B) = 0.15$ and $P(B) = 0.30$, find $P(A|B)$.")],
      answer: {
        type: "numeric",
        value: 0.5,
        tolerance: 0.01,
        explanation: {
          ne: [p("$P(A|B) = \\frac{0.15}{0.30} = 0.5$।")],
          en: [p("$P(A|B) = 0.15 / 0.30 = 0.5$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-bio-zoology",
    code: "c11-bio-t2-malaria-plasmodium-frog-evolution",
    titleNe: "प्लाज्मोडियम जीवनचक्र (मलेरिया), भ्यागुताको शरीर र क्रमविकास",
    titleEn: "Life Cycle of Plasmodium (Malaria), Frog Anatomy & Evolution Theories",
    prefix: "NEB 11 Biology 2: Plasmodium & Evolution",
    lessonNe: [
      list([
        "**मलेरिया (*Plasmodium vivax*):** प्राथमिक पोषक (Primary host — लैङ्गिक चक्र) **पोथी एनोफिलिज लामखुट्टे**, र द्वितीयक पोषक (अलैङ्गिक *Schizogony*) **मानव (कलेजो र RBC)** — सङ्क्रामक चरण **Sporozoite** र ज्वरो आउने विषालु कण **Haemozoin**।",
        "**क्रमविकास:** **लामार्क** (अङ्ग उपयोग र उपार्जित गुण वंशाणुगत), **डार्विन** (प्राकृतिक छनोट / Survival of the fittest), **ह्युगो डि भ्रिज** (उत्परिवर्तन / Mutation)।",
      ]),
    ],
    lessonEn: [
      p(
        "**Plasmodium** completes sexual cycle inside female *Anopheles* mosquito and asexual cycle (**exo-erythrocytic + erythrocytic**) inside humans—48-hour malarial chill fever triggers when ruptured RBCs release **haemozoin** toxin. **Darwin's Natural Selection** vs **Lamarck's Use/Disuse** explain adaptive speciation.",
      ),
    ],
    noteNe: [
      p(
        "मलेरिया सार्ने केवल **पोथी एनोफिलिज** लामखुट्टे मात्र हो किनकि अण्डा परिपक्व गर्न रगतको प्रोटिन चाहिन्छ; भाले शाकाहारी (रस पिउने) हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Homologous organs (bat wing, whale flipper, human arm) show **divergent evolution** from a common ancestor; Analogous organs (insect wing, bird wing) show **convergent evolution**.",
      ),
    ],
    exampleNe: [
      p("मानिसमा मलेरिया सार्ने प्लाज्मोडियमको सङ्क्रामक चरण (Infective stage) कुन हो ?"),
      step(1, "लामखुट्टेको थुक ग्रन्थिबाट रगतमा पस्ने **स्पोरोजोइट (Sporozoite)** मानवका लागि सङ्क्रामक चरण हो।"),
    ],
    exampleEn: [
      p("Compare Homologous vs Analogous structures cleanly."),
      step(
        1,
        "Homologous = same embryonic structure, different function; Analogous = different structure, same function (flying/swimming).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("पोथी एनोफिलिज लामखुट्टेले टोक्दा मानव रगतमा प्रवेश गर्ने *Plasmodium* को सङ्क्रामक चरण कुन हो ?")],
      en: [
        p(
          "Which infective stage of *Plasmodium* is injected into human blood when an infected female *Anopheles* mosquito bites?",
        ),
      ],
      options: [
        opt("a", "मेरोजोइट (Merozoite)", "Merozoite"),
        opt("b", "स्पोरोजोइट (Sporozoite)", "Sporozoite"),
        opt("c", "ग्यामिटोसाइट (Gametocyte)", "Gametocyte"),
        opt("d", "ट्रफोजोइट (Trophozoite)", "Trophozoite"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "मेरोजोइट कलेजो/RBC फुटेर निस्कने चरण हो।", en: "Merozoite exits ruptured liver/RBC cells." },
          c: {
            ne: "ग्यामिटोसाइट मानवबाट लामखुट्टेका लागि सङ्क्रामक चरण हो।",
            en: "Gametocytes infect the mosquito.",
          },
          d: { ne: "ट्रफोजोइट RBC भित्रको पोषण चरण हो।", en: "Trophozoite is the feeding stage inside RBCs." },
        }),
        explanation: {
          ne: [p("**Sporozoite** लामखुट्टेको थुकबाट मानवमा प्रवेश गर्ने सङ्क्रामक रूप हो।")],
          en: [p("**Sporozoites** stored in mosquito salivary glands infect humans.")],
        },
      },
    },
  },
  {
    parentCode: "c11-comp-c-web",
    code: "c11-comp-t2-c-arrays-strings-html-css",
    titleNe: "कक्षा ११ C प्रोग्रामिङ (Arrays/Functions) र HTML/CSS आधारभूत",
    titleEn: "Class 11 C Functions/Strings & Web Tech I (HTML Tables/Forms + CSS)",
    prefix: "NEB 11 Computer 2: C Functions & Web Tech I",
    lessonNe: [
      p(
        'C भाषामा `<string.h>` लाइब्रेरीका **`strlen()`, `strcpy()`, `strcmp()`, `strrev()`** प्रयोग गरी पेलिन्ड्रोम (`MADAM`) वा नाम क्रमबद्ध गर्न सकिन्छ; साथै वेब टेक I मा `<form action method="POST">`, `<table>` (`colspan/rowspan`), र बाह्य CSS (`<link rel="stylesheet">`) प्रयोग गरिन्छ।',
      ),
    ],
    lessonEn: [
      p(
        "Master C string handling (`strcmp(s1, s2) == 0` tests string equality—never use `s1 == s2` on char arrays!) and HTML5 Semantic layout + `<form>` inputs (`<select>`, radio `name` grouping, `colspan`/`rowspan` tables) styled cleanly with CSS.",
      ),
    ],
    noteNe: [
      p(
        'HTML रेडियो बटन (Male / Female) मा एउटै मात्र छान्न मिल्न दुवै `<input type="radio">` मा एउटै **`name` एट्रिब्युट** राख्नु अनिवार्य छ!',
      ),
    ],
    noteEn: [p("Recursive C factorial base case `if (n <= 1) return 1;` prevents stack overflow cleanly.")],
    exampleNe: [
      p('यदि `char a[] = "CAT", b[] = "CAT";` भए C मा `strcmp(a, b)` ले कति मान फर्काउँछ ?'),
      step(1, "दुवै स्ट्रिङ बराबर हुँदा `strcmp()` ले **`0`** फर्काउँछ!"),
    ],
    exampleEn: [
      p("Merge 2 columns horizontally inside an HTML table header cell."),
      step(1, '`<th colspan="2">Marks Summary</th>`.'),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p('C भाषाको `strcmp("NEPAL", "NEPAL")` फलनले दुई समान स्ट्रिङ तुलना गर्दा कति पूर्णांक मान फर्काउँछ ?')],
      en: [
        p('In C, what integer does `strcmp("NEPAL", "NEPAL")` return when two strings match identically?'),
      ],
      answer: {
        type: "numeric",
        value: 0,
        tolerance: 0,
        explanation: {
          ne: [p("C मा दुई स्ट्रिङ पूर्ण बराबर हुँदा `strcmp()` ले `0` (शून्य) दिन्छ।")],
          en: [p("`strcmp()` returns `0` whenever both strings are identical.")],
        },
      },
    },
  },
  {
    parentCode: "c11-acc-principles",
    code: "c11-acc-t1-gaap-journal-subsidiary-cashbook",
    titleNe: "लेखा सिद्धान्त (GAAP), जर्नल, सहायक किताब र त्रि–स्तम्भीय नगद किताब",
    titleEn: "GAAP Concepts, Journal, Subsidiary Books & Triple-Column Cash Book",
    prefix: "NEB 11 Accounting 1: GAAP & Cash Book",
    lessonNe: [
      p(
        "लेखा सिद्धान्त (**Business Entity, Going Concern, Accrual, Matching, Conservatism/Prudence — भविष्यको सम्भावित नाफा नलेख्ने तर नोक्सानको व्यवस्था राख्ने**) अनुसार नै जर्नल, खरिद/बिक्री सहायक किताब र **त्रि–स्तम्भीय नगद किताब** (Discount, Cash, Bank) राखिन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Apply **GAAP Concepts** (**Business Entity**, **Accrual**, **Prudence/Conservatism**, **Matching**) cleanly across **Subsidiary Books** (credit-only Purchase/Sales Books!) and **Triple-Column Cash Book** where cash deposited into bank or withdrawn for office use records a **Contra Entry (`C`)** on both Debit & Credit sides.",
      ),
    ],
    noteNe: [
      p(
        "बैंकमा नगद जम्मा गर्दा वा कार्यालय प्रयोजनका लागि बैंकबाट झिक्दा मात्र **Contra Entry (`C`)** हुन्छ — मालिकले निजी खर्चका लागि (Drawings) झिक्दा Contra हुँदैन!",
      ),
    ],
    noteEn: [
      p(
        "Only **credit** goods purchases enter the Purchase Book; cash purchases enter the Cash Book, and credit machinery buys enter Journal Proper.",
      ),
    ],
    exampleNe: [
      p("'कार्यालय प्रयोगका लागि बैंकबाट रु. १५,००० झिकियो' — त्रि–स्तम्भीय नगद किताबमा कसरी लेखिन्छ ?"),
      step(
        1,
        "Dr. पक्षमा **To Bank A/c (C)** र Cash स्तम्भमा `15,000`; Cr. पक्षमा **By Cash A/c (C)** र Bank स्तम्भमा `15,000`।",
      ),
    ],
    exampleEn: [
      p(
        "Under which GAAP convention are Closing Stocks valued at Cost or Net Realisable Value, whichever is lower?",
      ),
      step(1, "**Conservatism (Prudence) Principle**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("त्रि–स्तम्भीय नगद किताबको **दोहोरो प्रविष्टि (Contra Entry `C`)** तलकामध्ये कुन कारोबारमा गरिन्छ ?")],
      en: [p("Which transaction requires a **Contra Entry (`C`)** in a Triple-Column Cash Book?")],
      options: [
        opt("a", "नगदमा मालसामान खरिद", "Goods purchased for cash"),
        opt("b", "कार्यालयको नगद बैंक खातामा जम्मा गर्दा", "Depositing office cash into the bank account"),
        opt("c", "व्यापार मालिकले निजी खर्चका लागि नगद झिक्दा", "Cash withdrawn by owner for personal use"),
        opt("d", "कर्मचारीलाई चेकबाट तलब तिर्दा", "Salaries paid by cheque"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "नगद खरिदमा केवल Purchases र Cash मात्र प्रभावित हुन्छ।",
            en: "Affects Cash credit side only.",
          },
          c: {
            ne: "व्यक्तिगत प्रयोगमा Drawings प्रभावित हुन्छ।",
            en: "Owner drawings affect Capital, not Cash+Bank together.",
          },
          d: { ne: "तलबले Bank क्रेडिट र Salary डेबिट मात्र गर्छ।", en: "Affects Bank credit side only." },
        }),
        explanation: {
          ne: [
            p(
              "कार्यालयको **नगद (Cash)** र **बैंक (Bank)** दुवै एउटै खातामा सँगै प्रभावित हुँदा Contra Entry `C` गरिन्छ।",
            ),
          ],
          en: [
            p(
              "Moving cash between office till and bank affects both Cash and Bank columns (**Contra Entry `C`**).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-acc-adjustments",
    code: "c11-acc-t2-depreciation-reserves-npo",
    titleNe: "ह्रासकट्टी (SLM/WDM), जगेडा कोष र नाफारहित संस्था लेखा",
    titleEn: "Depreciation (Straight-Line vs Diminishing), Provisions & NPO Accounts",
    prefix: "NEB 11 Accounting 2: Depreciation & NPO",
    lessonNe: [
      p(
        "स्थिर सम्पत्तिमा मूल्य घट्ने खर्च **ह्रासकट्टी (Depreciation)** गणनाका २ मुख्य विधि: **स्थिर किस्ता (SLM — वार्षिक रकम उही: $\\frac{\\text{लागत} - \\text{कबाडी मूल्य}}{\\text{आयु}}$)** र **घट्दो शेष (Diminishing Balance / WDV — हरेक वर्ष बाँकी Book Value मा निश्चित %)**।",
      ),
    ],
    lessonEn: [
      p(
        "**Straight-Line Method** charges fixed annual depreciation (`(Cost - Scrap)/Life`); **Written-Down Value (Diminishing Balance)** applies a percentage to remaining net book value each year. For **Non-Profit Organisations (NPOs)**, prepare **Receipts & Payments A/c** (cash summary) and **Income & Expenditure A/c** (accrual-based revenue surplus/deficit).",
      ),
    ],
    noteNe: [
      p(
        "नाफारहित संस्थामा **आजीवन सदस्यता शुल्क (Life membership fee)** वा **विशेष दान** पुँजीगत प्राप्ति भएकाले सिधै Balance Sheet को **Capital Fund** मा जान्छ!",
      ),
    ],
    noteEn: [
      p(
        "Profit or Loss on asset sale compares **Sale Price** cleanly against **Depreciated Book Value on date of sale**.",
      ),
    ],
    exampleNe: [
      p("रु. १,००,००० को मेसिनमा १०% घट्दो शेष (Diminishing Balance) विधिबाट दोस्रो वर्षको ह्रास कति हुन्छ ?"),
      step(1, "पहिलो वर्ष ह्रास $= 10,000 \\implies$ Book Value $= 90,000$।"),
      step(2, "दोस्रो वर्ष ह्रास $= 10\\%\\text{ of } 90,000 = \\text{रु. } 9,000$।"),
    ],
    exampleEn: [
      p(
        "A machine costs Rs. $60,000$, scrap value Rs. $10,000$, useful life $5$ years. Find annual SLM depreciation.",
      ),
      step(1, "$\\frac{60,000 - 10,000}{5} = \\text{Rs. } 10,000/\\text{yr}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "रु. $50,000$ को उपकरणमा वार्षिक **$10\\%$ घट्दो शेष विधि (Diminishing Balance)** बाट **दोस्रो वर्षको अन्त्यमा** मेसिनको खुद मूल्य (Book value, रु. मा) कति बाँकी रहन्छ ?",
        ),
      ],
      en: [
        p(
          "A Rs. $50,000$ machine depreciates at $10\\%$ p.a. under the **Diminishing Balance Method**. Find its Book Value at the end of **Year 2** (in Rs.).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 40500,
        tolerance: 1,
        unit: "Rs.",
        explanation: {
          ne: [p("वर्ष १ पछि: $50,000 - 5,000 = 45,000$; वर्ष २ पछि: $45,000 - 4,500 = \\text{रु. } 40,500$।")],
          en: [
            p("Year 1: $50,000 \\times 0.9 = 45,000$; Year 2: $45,000 \\times 0.9 = \\text{Rs. } 40,500$."),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-eco-micro",
    code: "c11-eco-t1-elasticity-marginal-utility-production",
    titleNe: "सीमान्त उपयोगिता (MU), माग लोच र उत्पादनका नियमहरू",
    titleEn: "Law of Diminishing Marginal Utility, Elasticity & Law of Variable Proportions",
    prefix: "NEB 11 Economics 1: Utility, Elasticity & Production",
    lessonNe: [
      p(
        "उपभोग बढाउँदै जाँदा प्रत्येक अतिरिक्त एकाइबाट मिल्ने सन्तुष्टि घट्दै जानु **ह्रासमान सीमान्त उपयोगिता नियम** हो — जहाँ $MU = 0$ हुन्छ, त्यहाँ कुल उपयोगिता (**TU**) अधिकतम हुन्छ!",
      ),
      m(
        "e_p = \\frac{\\%\\Delta Q}{\\%\\Delta P}, \\qquad \\text{गोसेन दोस्रो नियम: } \\frac{MU_x}{P_x} = \\frac{MU_y}{P_y}",
      ),
    ],
    lessonEn: [
      p(
        "When **$MU = 0$, Total Utility ($TU$) peaks**. **Price Elasticity of Demand ($E_p$):** $> 1$ (Elastic — luxuries), $< 1$ (Inelastic — salt/medicines), $0$ (Perfectly inelastic vertical line). Rational producers operate inside **Stage II** of Variable Proportions where Marginal Product is positive and diminishing.",
      ),
    ],
    noteNe: [p("अत्यावश्यक औषधि वा खाने नुनको माग सधैँ **बेलोचदार ($e_p < 1$)** हुन्छ — मूल्य बढ्दा पनि मान्छेले किन्नैपर्छ।")],
    noteEn: [p("Marginal Product ($MP$) cuts Average Product ($AP$) right at **$AP$'s maximum point**.")],
    exampleNe: [
      p("यदि वस्तुको मूल्य $10\\%$ ले घट्दा माग $25\\%$ ले बढ्यो भने मूल्य लोच ($|e_p|$) कति हुन्छ ?"),
      step(1, "$|e_p| = \\frac{25\\%}{10\\%} = 2.5 > 1$ (अत्यधिक लोचदार / Elastic)।"),
    ],
    exampleEn: [
      p("State why Total Product ($TP$) reaches its maximum right when Marginal Product ($MP$) hits $0$."),
      step(
        1,
        "As long as $MP > 0$, each added worker adds output; once $MP = 0$, $TP$ peaks; when $MP < 0$ (Stage III overcrowding), $TP$ falls.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("कुनै वस्तुको मूल्य $20\\%$ ले घट्दा माग $30\\%$ ले वृद्धि भएमा मागको मूल्य लोच ($|e_p|$) कति हुन्छ ?")],
      en: [
        p(
          "If a $20\\%$ drop in price causes quantity demanded to rise by $30\\%$, calculate Price Elasticity of Demand $|e_p|$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 1.5,
        tolerance: 0.05,
        explanation: {
          ne: [p("$|e_p| = 30 / 20 = 1.5$।")],
          en: [p("$30\\% / 20\\% = 1.5$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-eco-macro-nepal",
    code: "c11-eco-t2-national-income-inflation-nepal",
    titleNe: "राष्ट्रिय आय मापन विधि (Product/Income/Exp), फिसर समीकरण र नेपाल अर्थतन्त्र",
    titleEn: "Three Methods of National Income Accounting & Quantity Theory of Money",
    prefix: "NEB 11 Economics 2: National Income & Money",
    lessonNe: [
      p(
        "राष्ट्रिय आय गणना ३ समान विधिबाट हुन्छ: **(१) उत्पादन / मूल्य अभिवृद्धि विधि**, **(२) आय विधि** ($W + R + i + \\pi$), र **(३) व्यय विधि** (**$GDP = C + I + G + (X - M)$**)।",
      ),
      p(
        "**फिसरको मुद्रा परिमाण समीकरण:** **$MV = PT$** (अथवा $MV + M'V' = PT$) — मुद्रा आपूर्ति दोब्बर र $V, T$ स्थिर भए मूल्य स्तर दोब्बर हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Expenditure Method: **$GDP = C + I + G + (X - M)$**. **Irving Fisher's Equation ($MV = PT$)** shows price level $P$ varies proportionally with money supply $M$ when velocity $V$ and transactions $T$ stay constant.",
      ),
    ],
    noteNe: [
      p(
        "हस्तान्तरण भुक्तानी (**Transfer Payments**: वृद्धभत्ता, छात्रवृत्ति, उपहार) राष्ट्रिय आय **GDP मा जोडिँदैन** किनकि त्यसबापत कुनै नयाँ वस्तु/सेवा उत्पादन भएको हुँदैन!",
      ),
    ],
    noteEn: [
      p(
        "Always exclude transfer payments (pensions, unemployment relief, scholarships) and second-hand sales when calculating GDP.",
      ),
    ],
    exampleNe: [
      p("यदि $C = 600, I = 200, G = 150, X = 100, M = 150$ भए GDP निकाल्नुहोस्।"),
      step(1, "$GDP = 600 + 200 + 150 + (100 - 150) = 900$।"),
    ],
    exampleEn: [
      p("Convert GDP at Market Price ($GDP_{MP}$) to GDP at Factor Cost ($GDP_{FC}$)."),
      step(
        1,
        "$GDP_{FC} = GDP_{MP} - \\text{Net Indirect Taxes} \\;(\\text{Indirect Taxes} - \\text{Subsidies})$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि उपभोग $C = 500$, लगानी $I = 200$, सरकारी खर्च $G = 150$, र खुद निर्यात $(X - M) = -50$ भए कुल गार्हस्थ्य उत्पादन ($GDP$) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Given Consumption $C = 500$, Investment $I = 200$, Govt spending $G = 150$, and Net Exports $(X-M) = -50$, compute $GDP$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 800,
        tolerance: 0,
        explanation: {
          ne: [p("$GDP = 500 + 200 + 150 - 50 = 800$।")],
          en: [p("$500 + 200 + 150 + (-50) = 800$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-eng-lang-lit",
    code: "c11-eng-t1-grammar-critical-literature-essay",
    titleNe: "कक्षा ११ अङ्ग्रेजी: साहित्य समीक्षा, Critical Writing र Grammar",
    titleEn: "Class 11 English: Literary Elements, Summary & Grammar Accuracy",
    prefix: "NEB 11 English: Literature & Grammar",
    lessonNe: [
      p(
        "NEB कक्षा ११ अङ्ग्रेजी साहित्य (*The Selfish Giant, Civil Peace, Corona Says*) को समीक्षा र परीक्षा लेखनमा कथा/कविताको **Plot, Setting, Character, Symbolism र Theme** स्पष्ट पार्नुहोस्; व्याकरणमा **Modal perfect (`must/should have + V₃`), Inversion (`Never have I...`), Relative clauses** मा ध्यान दिनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "Score top bands in NEB Class 11 English across **short/long literary responses** (always weave textual evidence without copying summaries blindly) and **formal writing** (paragraphs, emails, film/book reviews, narrative accounts) using negative inversion (*Seldom have I seen...*) and complex relative clauses smoothly.",
      ),
    ],
    noteNe: [
      p("साहित्य उत्तरमा लेखकको नाम, मुख्य पात्र र **सन्देश (Theme)** ३–४ वाक्यमै स्पष्ट लेखी उदाहरण सहित पुष्टि गर्नुहोस्।"),
    ],
    noteEn: [
      p(
        "Negative adverbials placed at the start (*Never, Seldom, Hardly, Not only*) require subject–auxiliary inversion (*Never **did he** complain*).",
      ),
    ],
    exampleNe: [
      p("सुधार्नुहोस्: *Seldom I have visited such a peaceful monastery.*"),
      step(
        1,
        "*Seldom* अगाडि आउँदा सहायक क्रिया कर्ताअगाडि आउँछ: **Seldom have I visited such a peaceful monastery.**",
      ),
    ],
    exampleEn: [
      p("Name the five structural elements of a narrative short story."),
      step(1, "**Exposition $\\to$ Rising Action $\\to$ Climax $\\to$ Falling Action $\\to$ Resolution**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नकारात्मक शब्द अगाडि आएकाले व्याकरणअनुसार कुन वाक्य **शुद्ध Inversion** मा लेखिएको छ ?")],
      en: [p("Which sentence demonstrates grammatically correct negative adverbial inversion?")],
      options: [
        opt("a", "Hardly he had entered when the bell rang.", "Hardly he had entered when the bell rang."),
        opt("b", "Hardly had he entered when the bell rang.", "Hardly had he entered when the bell rang."),
        opt(
          "c",
          "Hardly did he had entered when the bell rang.",
          "Hardly did he had entered when the bell rang.",
        ),
        opt("d", "Hardly entered he when the bell rang.", "Hardly entered he when the bell rang."),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'Hardly' पछि सहायक क्रिया 'had' कर्ताभन्दा अगाडि आउनुपर्छ।",
            en: "Missing auxiliary inversion ('had he').",
          },
          c: { ne: "दोहोरो सहायक क्रिया 'did' र 'had' एकैसाथ मिल्दैन।", en: "Double auxiliary error." },
          d: { ne: "मुख्य क्रिया सिधै अगाडि सार्नु हुँदैन।", en: "Auxiliary verb inverts, not lexical verb." },
        }),
        explanation: {
          ne: [
            p(
              "नकारात्मक क्रि.वि. *Hardly/Scarcely* वाक्यको सुरुमा आउँदा **`Hardly + had + Subject + V₃ ... when`** ढाँचा लाग्छ।",
            ),
          ],
          en: [p("Correct inverted pattern: **`Hardly + had + subject + V₃ ... when`**.")],
        },
      },
    },
  },
  {
    parentCode: "c11-nep-sahitya",
    code: "c11-nep-t1-sahitya-varnavinyas-vyakaran",
    titleNe: "कक्षा ११ नेपाली: साहित्य विश्लेषण, वर्णविन्यास र वाक्य संश्लेषण",
    titleEn: "Class 11 Nepali: Literary Analysis, Orthography & Grammar",
    prefix: "NEB 11 Nepali: Literature & Grammar",
    lessonNe: [
      p(
        "NEB कक्षा ११ नेपालीमा **वर्णविन्यास (शुद्ध हिज्जे — श/ष/स, ब/व, क्ष/छ्य, ह्रस्व–दीर्घ)**, **शब्दस्रोत (तत्सम, तद्भव, आगन्तुक)**, **कारक र विभक्ति (कर्ता–ले, कर्म–लाई, करण–ले/द्वारा, सम्प्रदान–लाई/निम्ति, अपादान–देखि/बाट, अधिकरण–मा)**, र कथा/निबन्ध/कविता **आस्वादन** प्रमुख छन्।",
      ),
    ],
    lessonEn: [
      p(
        "Master NEB Class 11 Nepali grammar anchors cleanly: **Word origins** (*Tatsama* unchanged Sanskrit like `सूर्य`, *Tadbhava* evolved Nepali like `सूरज/हात`, *Agantuk* borrowed like `स्कुल/बजार`), **6 Karakas (Cases)**, and structured **साहित्य आस्वादन** (Theme, Style, Imagery, Character analysis).",
      ),
    ],
    noteNe: [
      p(
        "**पञ्चम वर्ण नियम:** पछाडिको अक्षर जुन वर्गको हो (क–वर्ग $\\to$ ङ, च $\\to$ ञ, ट $\\to$ ण, त $\\to$ न, प $\\to$ म), तद्भव र आगन्तुकमा प्रायः शिरविन्दु वा आधा पञ्चम वर्ण लेखन नियमअनुसार प्रयोग हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Separate **करण कारक (`चक्कुले फल काट्यो`)** (instrument) from **अपादान कारक (`रूखबाट पात झर्‍यो`)** (separation).",
      ),
    ],
    exampleNe: [
      p("कारक छुट्याउनुहोस्: *'किसानले हँसियाले घाँस काटेर गोठबाट गाई फुकायो।'*"),
      step(
        1,
        "**किसानले** = कर्ता कारक; **हँसियाले** = करण कारक (औजार); **घाँस** = कर्म; **गोठबाट** = अपादान (छुटिने स्थान)।",
      ),
    ],
    exampleEn: [
      p("Classify *सूर्य, हात, र डाक्टर* into तत्सम, तद्भव, and आगन्तुक."),
      step(1, "*सूर्य* = तत्सम; *हात* (Sanskrit *हस्त* से) = तद्भव; *डाक्टर* = आगन्तुक।"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("वाक्य *'रूखबाट पाकेको आँप भुइँमा खस्यो'* मा रेखांकित पद **'रूखबाट'** कुन कारकमा पर्दछ ?")],
      en: [p("In *'रूखबाट पाकेको आँप भुइँमा खस्यो'*, which Nepali grammatical case (कारक) is **'रूखबाट'**?")],
      options: [
        opt("a", "करण कारक", "Karana Karaka (Instrument)"),
        opt("b", "अपादान कारक", "Apadana Karaka (Separation)"),
        opt("c", "सम्प्रदान कारक", "Sampradana Karaka (Recipient)"),
        opt("d", "अधिकरण कारक", "Adhikarana Karaka (Location)"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "करण औजार वा साधनका लागि मात्र हो।", en: "Karana indicates an instrument/tool." },
          c: { ne: "सम्प्रदान कसैलाई दिनु/लागि हो।", en: "Sampradana marks beneficiary." },
          d: {
            ne: "यहाँ 'भुइँमा' अधिकरण हो, 'रूखबाट' होइन।",
            en: "'भुइँमा' is Adhikarana; 'रूखबाट' shows detachment.",
          },
        }),
        explanation: {
          ne: [p("कुनै वस्तु अर्कोबाट अलग वा छुटिने आधार बुझाउँदा **अपादान कारक (`बाट / देखि`)** हुन्छ।")],
          en: [p("Detachment or origin of separation takes **Apadana Karaka**.")],
        },
      },
    },
  },
];

/** Populates remaining 12 NEB Class 11 topics across all missing subjects. */
export async function seedNeb11RemainingTopics(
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
    NEB11_REMAINING_TOPICS,
    stats,
    existingTitles,
  );
}

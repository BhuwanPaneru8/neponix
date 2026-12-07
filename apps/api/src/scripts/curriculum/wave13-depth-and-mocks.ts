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

/**
 * Wave 13 (Part A) — 5 NEB Class 11 Economics, Computer Science & Accounting topics.
 */
export const NEB11_WAVE13_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c11-eco-micro",
    code: "c11-eco-t5-indifference-curve-budget-line-consumer-eq",
    titleNe: "NEB कक्षा ११ अर्थशास्त्र: उदासीनता वक्र (Indifference Curve), बजेट रेखा र उपभोक्ता सन्तुलन",
    titleEn: "NEB Class 11 Economics: Indifference Curve Analysis, Budget Line & Consumer Equilibrium",
    prefix: "NEB 11 Economics 5: Indifference Curve & Budget",
    lessonNe: [
      p(
        "मार्शलको गन्ती उपयोगिता (**Cardinal Utility**) पछि हिक्स र एलेनले क्रमवाचक उपयोगिता (**Ordinal Utility**) अन्तर्गत **उदासीनता वक्र (Indifference Curve — IC)** ल्याए। एउटै IC मा रहेका वस्तु $X$ र $Y$ का हरेक संयोगले उपभोक्तालाई **ठ्याक्कै समान सन्तुष्टि** दिन्छन्!",
      ),
      m(
        "\\text{MRS}_{xy} = \\frac{\\Delta Y}{\\Delta X} = \\frac{MU_x}{MU_y}, \\qquad \\text{Budget Line: } P_x X + P_y Y = M",
      ),
      table(
        ["विशेषता (Property)", "अर्थ / कारण", "परीक्षा निष्कर्ष"],
        [
          [
            "**तलतिर ढल्केको (Downward sloping)**",
            "$X$ बढाउँदा समान सन्तुष्टि राख्न $Y$ घटाउनुपर्छ",
            "यदि दुवै बढाएमा माथिल्लो IC मा गइन्छ",
          ],
          [
            "**मूलबिन्दुतिर उन्नतोदर (Convex to origin)**",
            "सीमान्त प्रतिस्थापन दर (**MRS**) घट्दो क्रममा रहन्छ",
            "$X$ धेरै हुँदा $Y$ त्याग्ने इच्छा घट्छ",
          ],
          [
            "**दुई IC कहिल्यै नकाटिने**",
            "काटिएमा एउटै बिन्दुले फरक सन्तुष्टि दिने विरोधाभास आउँछ",
            "माथिल्लो IC सधैँ **बढी सन्तुष्टि**",
          ],
        ],
        "उदासीनता वक्रका प्रमुख ४ गुण (NEB Class 11 Microeconomics)",
      ),
    ],
    lessonEn: [
      p(
        "**Consumer Equilibrium Conditions under Indifference Curve Analysis:**\n1. **First-order (Tangency) Condition:** The budget line must be tangent to the highest reachable IC, meaning slope of IC equals slope of Budget Line: **$\\text{MRS}_{xy} = \\frac{P_x}{P_y}$**.\n2. **Second-order Condition:** At the point of tangency, IC must be strictly **convex to the origin** (diminishing $\\text{MRS}_{xy}$).",
      ),
      callout(
        "keyPoint",
        "**Income Effect vs Price Effect:** A rise in money income **$M$** shifts the entire budget line parallel to the right without changing its slope $-P_x / P_y$, whereas a fall in **$P_x$** pivots the budget line outward along the X-axis!",
      ),
    ],
    noteNe: [
      p(
        "**बजेट रेखाको ढलान (Slope):** बजेट रेखा $P_x X + P_y Y = M$ को ढलान हमेशा **$-\\frac{P_x}{P_y}$** हुन्छ; तसर्थ $X$ को मूल्य घटेमा बजेट रेखाको $X$-अक्ष खण्ड पर सर्छ!",
      ),
    ],
    noteEn: [
      p(
        "Remember the two special IC shapes: for **perfect substitutes**, IC is a **straight downward line** (constant MRS); for **perfect complements** (left & right shoes), IC is **L-shaped ($90^\\circ$)**!",
      ),
    ],
    exampleNe: [
      p(
        "यदि उपभोक्ताको कुल बजेट $M = \\text{रु. } 200$, स्याउको मूल्य $P_x = \\text{रु. } 40$ र सुन्तलाको मूल्य $P_y = \\text{रु. } 20$ छ भने अधिकतम स्याउ र सुन्तला कति–कति किन्न सकिन्छ ?",
      ),
      step(
        1,
        "सबै पैसा स्याउमा: $\\frac{200}{40} = \\mathbf{5\\text{ स्याउ}}$; सबै पैसा सुन्तलामा: $\\frac{200}{20} = \\mathbf{10\\text{ सुन्तला}}$; र सन्तुलनमा $\\text{MRS}_{xy} = \\frac{40}{20} = 2$।",
      ),
    ],
    exampleEn: [
      p(
        "Income $M = \\text{Rs. } 600$, $P_x = \\text{Rs. } 30$, $P_y = \\text{Rs. } 20$. What happens to the budget line if $P_x$ drops to Rs. 20?",
      ),
      step(
        1,
        "The X-intercept increases from $600/30 = 20$ to $600/20 = 30$, so the budget line **pivots outward on the X-axis** while Y-intercept stays at $30$.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("उदासीनता वक्र विश्लेषणमा उपभोक्ता **सन्तुलन (Equilibrium)** अवस्थाका लागि कुन शर्त पूरा हुनै पर्छ ?")],
      en: [p("In Indifference Curve analysis, which condition holds at **consumer equilibrium**?")],
      options: [
        opt(
          "a",
          "MRS_xy = P_x / P_y र IC मूलबिन्दुतिर उन्नतोदर (Convex) हुनुपर्छ",
          "MRS_xy = P_x / P_y and IC is convex to the origin",
        ),
        opt("b", "MRS_xy सधैँ शून्य हुनुपर्छ", "MRS_xy must equal zero"),
        opt("c", "दुईवटा उदासीनता वक्र एकआपसमा काटिनुपर्छ", "Two indifference curves must intersect"),
        opt("d", "बजेट रेखाको ढलान धनात्मक हुनुपर्छ", "Budget line must slope upward"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "यदि MRS शून्य भए दुवै वस्तुको मूल्य अनुपात समान नहुने र कुना समाधान (corner) बन्ने स्थिति आउँछ।",
            en: "MRS matches the price ratio P_x / P_y at interior tangency equilibrium.",
          },
          c: {
            ne: "दुई IC कहिल्यै काटिँदैनन् — त्यो उदासीनता वक्रको आधारभूत नियमको विपरीत हो।",
            en: "Indifference curves never intersect by transitivity.",
          },
          d: {
            ne: "बजेट रेखाको ढलान -P_x / P_y सधैँ तलतिर (ऋणात्मक) ढल्केको हुन्छ।",
            en: "The budget line always slopes downward (-P_x / P_y).",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-eco-macro-nepal",
    code: "c11-eco-t6-poverty-unemployment-development-planning-nepal",
    titleNe: "नेपालमा गरिबी, बेरोजगारी र आवधिक विकास योजना (१६औँ योजना)",
    titleEn: "Poverty, Unemployment & Periodic Development Planning in Nepal (NEB Class 11 Economics)",
    prefix: "NEB 11 Economics 6: Poverty & Nepal Plan",
    lessonNe: [
      p(
        "नेपाल जस्तो विकासोन्मुख अर्थतन्त्रको मुख्य चुनौती **बहुआयामिक गरिबी (Multidimensional Poverty)**, **मौसमी तथा प्रच्छन्न बेरोजगारी (Disguised Unemployment)** र पुँजी निर्माणको कमी हो। यी चुनौती समाधान गर्न वि.सं. २०१३ देखि आवधिक योजना सुरु गरिएको हो।",
      ),
      table(
        ["अवधारणा / प्रकार", "नेपाली अर्थतन्त्रमा अर्थ", "मुख्य नीतिगत उपाय"],
        [
          [
            "**निरपेक्ष vs सापेक्ष गरिबी**",
            "निरपेक्ष = न्यूनतम आधारभूत आवश्यकता (खाना, बास, शिक्षा) पूरा नहुनु; सापेक्ष = आय असमानता",
            "आधारभूत स्वास्थ्य, प्राविधिक शिक्षा र सामाजिक सुरक्षा",
          ],
          [
            "**प्रच्छन्न बेरोजगारी (Disguised)**",
            "आवश्यकताभन्दा बढी व्यक्ति एउटै खेतमा काम गर्दा **सीमान्त उत्पादकत्व ($MP$) शून्य** हुनु",
            "कृषि आधुनिकीकरण र गैर–कृषि उद्योग रोजगार",
          ],
          [
            "**मौसमी बेरोजगारी (Seasonal)**",
            "रोपाइँ र कटानी बाहेकका महिनामा कृषि श्रमिक खाली बस्नु",
            "सिँचाइ, कृषि–प्रशोधन र पर्यटन विस्तार",
          ],
          [
            "**आवधिक योजना (Periodic Plan)**",
            "प्रथम पञ्चवर्षीय योजना (**वि.सं. २०१३–२०१८**); हाल चालु **१६औँ पञ्चवर्षीय योजना (२०८१/८२–२०८५/८६)**",
            "राष्ट्रिय योजना आयोग (NPC) द्वारा लक्ष्य निर्धारण — 'सुशासन, सामाजिक न्याय र समृद्धि'",
          ],
        ],
        "नेपालको गरिबी, बेरोजगारी र योजनाबद्ध विकास — NEB Class 11",
      ),
    ],
    lessonEn: [
      p(
        "**Understanding Disguised Unemployment quantitatively:** Suppose $4$ family members produce $40$ quintals of paddy on $1$ hectare. If $2$ members leave for a hydropower site and paddy output remains **$40$ quintals**, those $2$ workers had **zero marginal productivity ($MP = 0$)** — classic **disguised unemployment** common in Nepali subsistence farming.",
      ),
      callout(
        "note",
        "**Nepal Poverty Line Benchmarks:** Monetary poverty measures minimum daily consumption/expenditure, whereas **MPI (Multidimensional Poverty Index)** evaluates $10$ indicators across three equal dimensions: **Health, Education, and Living Standards**.",
      ),
    ],
    noteNe: [
      p(
        "**नेपालको योजना इतिहास तथ्य:** नेपालमा योजनाबद्ध विकासको थालनी **वि.सं. २०१३** मा प्रथम पञ्चवर्षीय योजनाबाट भयो; हालसम्म चौधौँ, पन्ध्रौँ हुँदै **सोह्रौँ योजना (२०८१/८२–२०८५/८६)** कार्यान्वयनमा छ!",
      ),
    ],
    noteEn: [
      p(
        "Watch out in MCQs: **Educated unemployment** reflects mismatch between degrees and market vocational skills, whereas **Frictional unemployment** happens temporarily while switching jobs.",
      ),
    ],
    exampleNe: [
      p(
        "एउटा सानो बारीमा ३ जना किसान काम गर्दा मकै २० बोरा फल्छ र ५ जना काम गर्दा पनि २० बोरा नै फल्छ भने थपिएका २ जनामा कस्तो बेरोजगारी छ ?",
      ),
      step(
        1,
        "उनीहरूको सीमान्त उत्पादन शून्य ($20 - 20 = 0$) भएको हुँदा यो **प्रच्छन्न (लुकेको) बेरोजगारी (Disguised Unemployment)** हो।",
      ),
    ],
    exampleEn: [
      p(
        "In which Bikram Sambat year did Nepal launch its First Five-Year Development Plan, and which body prepares it today?",
      ),
      step(
        1,
        "First Plan started in **2013 B.S. (1956 A.D.)**, and periodic plans are formulated by Nepal's **National Planning Commission (NPC)**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "नेपालको ग्रामीण कृषि क्षेत्रमा श्रमिकको **सीमान्त उत्पादकत्व (Marginal Productivity) शून्य** हुने गरी आवश्यकताभन्दा बढी जनशक्ति खटिने अवस्थालाई के भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "What term describes a situation in subsistence farming where excess workers contribute **zero marginal product**?",
        ),
      ],
      options: [
        opt("a", "घर्षणात्मक बेरोजगारी (Frictional)", "Frictional unemployment"),
        opt("b", "प्रच्छन्न / लुकेको बेरोजगारी (Disguised Unemployment)", "Disguised (hidden) unemployment"),
        opt("c", "चक्रीय बेरोजगारी (Cyclical)", "Cyclical unemployment"),
        opt("d", "स्वैच्छिक बेरोजगारी (Voluntary)", "Voluntary unemployment"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "घर्षणात्मक बेरोजगारी जागिर बदल्दा लाग्ने छोटो संक्रमण समय हो।",
            en: "Frictional unemployment is short-term job switching.",
          },
          c: {
            ne: "चक्रीय बेरोजगारी आर्थिक मन्दीको चक्रसँग सम्बन्धित हुन्छ।",
            en: "Cyclical unemployment arises from macroeconomic recessions.",
          },
          d: {
            ne: "स्वैच्छिक बेरोजगारी भन्नाले प्रचलित ज्यालामा काम गर्न नचाहनु हो।",
            en: "Voluntary unemployment means choosing not to work at the prevailing wage.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-comp-system-logic",
    code: "c11-comp-t6-number-system-twos-complement-os-scheduling",
    titleNe: "NEB कक्षा ११ Computer: १'s/२'s Complement, IEEE/ASCII र Operating System कार्य",
    titleEn: "NEB Class 11 Computer: Signed Binary (1s & 2s Complement), Character Codes & OS Concepts",
    prefix: "NEB 11 Computer 6: 2s Complement & OS",
    lessonNe: [
      p(
        "कम्प्युटरले ऋणात्मक सङ्ख्या ($-5, -18$) भण्डारण र घटाउ गर्न **1's Complement** र **2's Complement** प्रणाली प्रयोग गर्छ, जसले गर्दा CPU भित्रै **Adder सर्किटबाटै घटाउ (Subtraction using Addition)** सम्भव हुन्छ!",
      ),
      table(
        ["अवधारणा", "गणना नियम / कोड", "उदाहरण ($8$-bit मा)"],
        [
          [
            "**1's Complement**",
            "सबै bit उल्ट्याउने (`0 -> 1`, `1 -> 0`)",
            "`00001010` ($10$) को 1's Comp = **`11110101`**",
          ],
          [
            "**2's Complement**",
            "**`1's Complement + 1`** (मानक आधुनिक विधि)",
            "`11110101 + 1` = **`11110110`** ($-10$)",
          ],
          [
            "**ASCII vs Unicode**",
            "ASCII = $7$-bit ($128$) वा Extended $8$-bit; **Unicode UTF-8/UTF-16** ले देवनागरी 'क', 'नेपाल' समेट्छ!",
            "नेपाली वेबसाइट UTF-8 बिना चल्दैनन्",
          ],
          [
            "**Operating System (OS)**",
            "हार्डवेयर र प्रयोगकर्ता बीचको पुल: **Process, Memory, File, Device Management**",
            "Windows, Linux Ubuntu, macOS, Android",
          ],
        ],
        "संख्या प्रणाली र Operating System सार — NEB Class 11",
      ),
    ],
    lessonEn: [
      p(
        "**2's Complement Subtraction in 3 Exam Steps ($A - B$ in $n$-bit binary):**\n1. Compute the **2's complement of $B$** (invert all bits of $B$, then add $1$).\n2. Add $A + (\\text{2's comp of } B)$.\n3. Check **End-Around Carry**: if a carry out of the MSB exists, **discard it** (result is positive); if NO carry exists, result is negative and expressed in 2's complement form!",
      ),
      callout(
        "tip",
        "**OS Multiprogramming vs Multiprocessing:** **Multiprogramming / Multitasking** shares **one CPU** rapidly via time-slicing (*Round Robin, FCFS*), whereas **Multiprocessing** runs tasks truly in parallel across **multiple CPU cores**!",
      ),
    ],
    noteNe: [
      p(
        "**MSB (Most Significant Bit) चिन्ह नियम:** Signed Binary मा देब्रेको पहिलो bit **`0`** भए धनात्मक (`+`) र **`1`** भए ऋणात्मक (`-`) सङ्ख्या हुन्छ; र **2's Complement** मा शून्य (`0`) को एउटै मात्र रूप हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Quick ASCII values worth knowing:** `'A'` = **$65$**, `'a'` = **$97$** (difference $32$), `'0'` = **$48$**.",
      ),
    ],
    exampleNe: [
      p("४-बिट बाइनरीमा **$-5$** लाई **2's Complement** मा कसरी लेखिन्छ ?"),
      step(
        1,
        "$+5 = 0101_2$ $\\rightarrow$ बिट उल्ट्याउँदा (1's Comp) $= 1010_2$ $\\rightarrow$ $+1$ जोड्दा **$= 1011_2$**।",
      ),
    ],
    exampleEn: [
      p("Compute `7 - 5` using $4$-bit **2's complement arithmetic**."),
      step(
        1,
        "$7 = 0111$, $-5 = 1011$. Add: $0111 + 1011 = 1\\,0010$. Discard carry `$1$` $\\rightarrow$ **`0010` ($+2$)**!",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("$4$-bit बाइनरीमा `$0110$` (**$+6$**) को **2's Complement** के हुन्छ ?")],
      en: [p("What is the $4$-bit **2's complement** representation of `$0110$` (**$+6$**)?")],
      options: [
        opt("a", "1001", "1001"),
        opt("b", "1010", "1010"),
        opt("c", "0111", "0111"),
        opt("d", "1100", "1100"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "`1001` त 1's Complement मात्र हो; 2's Complement का लागि थप `+1` जोड्नुपर्छ।",
            en: "`1001` is only the 1's complement; add `1` to get 2's complement.",
          },
          c: { ne: "`0111` भनेको `+7` हो।", en: "`0111` represents `+7`." },
          d: {
            ne: "`1100` को मान `-4` हुन्छ, `-6` होइन।",
            en: "`1100` represents `-4` in 4-bit signed 2's complement.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-comp-c-web",
    code: "c11-comp-t7-c-control-flow-loops-recursion-multimedia",
    titleNe: "C Programming Control Flow (for/while/switch), Recursion र Multimedia आधार",
    titleEn: "NEB Class 11 Computer: C Control Structures, Recursion & Multimedia Fundamentals",
    prefix: "NEB 11 Computer 7: C Loops & Recursion",
    lessonNe: [
      p(
        "C भाषामा प्रोग्रामको प्रवाह नियन्त्रण गर्न **`if-else`**, **`switch-case`** र दोहोरिने लूप (**`for`**, **`while`**, **`do-while`**) प्रयोग हुन्छन्। त्यस्तै फङ्सनले आफैँलाई बोलाउने विधि **Recursion** हो (जस्तै Factorial र Fibonacci)!",
      ),
      table(
        ["लूप / संरचना", "परीक्षण समय र विशेषता", "कुन बेला प्रयोग गर्ने ?"],
        [
          [
            "**`for` लूप**",
            "Entry-controlled; गन्ती सङ्ख्या थाहा हुँदा (`for(i=1; i<=10; i++)`)",
            "निश्चित पटक दोहोर्याउन (जस्तै गुणन तालिका)",
          ],
          [
            "**`while` लूप**",
            "Entry-controlled; शर्त असत्य भए ० पटक चल्छ",
            "कति पटक चल्छ अगाडि थाहा नहुँदा (जस्तै अङ्क पल्टाउन)",
          ],
          [
            "**`do-while` लूप**",
            "**Exit-controlled**; शर्त गलत भए पनि **कम्तीमा १ पटक** चल्छ (`;`)!",
            "मेनु देखाउने प्रोग्राममा (`do { ... } while(ch != 0);`)",
          ],
          [
            "**`break` vs `continue`**",
            "`break` ले पूरा लूप तोड्छ; `continue` ले हालको चरण मात्र छोडी अर्कोमा जान्छ",
            "`switch-case` मा `break` नराखे Fall-through हुन्छ!",
          ],
        ],
        "C Programming लूप र नियन्त्रण संरचना तुलना",
      ),
    ],
    lessonEn: [
      p(
        "**5 Components of Multimedia (NEB Unit 7):** Text, Audio (`.mp3`, `.wav`), Images/Graphics (**Raster/Bitmap** pixels `.jpg`/`.png` vs infinitely scalable **Vector** `.svg`), Animation, and Video (`.mp4`). Remember **Base Case in Recursion**: every recursive function (like `fact(n)`) MUST have a stopping condition (`if (n <= 1) return 1;`) to avoid stack overflow!",
      ),
    ],
    noteNe: [
      p(
        '**`while` र `do-while` फरक परीक्षा प्रश्न:** `do { printf("Hi"); } while(0);` ले **१ पटक `Hi`** प्रिन्ट गर्छ, जबकि `while(0) { printf("Hi"); }` ले **केही प्रिन्ट गर्दैन**!',
      ),
    ],
    noteEn: [
      p(
        "Notice C `switch` syntax requires `break;` after each `case` — forgetting `break` causes execution to **fall through** into subsequent cases!",
      ),
    ],
    exampleNe: [
      p(
        "यदि C कोडमा `int i = 1, sum = 0; while(i <= 4) { sum += i; i++; }` चलाइयो भने `sum` को अन्तिम मान कति हुन्छ ?",
      ),
      step(1, "`sum = 1 + 2 + 3 + 4 = 10` (र लूप निस्कँदा `i = 5` हुन्छ)।"),
    ],
    exampleEn: [
      p("Trace recursive output of `f(4)` if `int f(int n) { if (n <= 1) return 1; return n * f(n - 1); }`."),
      step(1, "`4 * 3 * 2 * 1 = 24` (Factorial $4!$)."),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("C भाषामा कुन लूपको शर्त सुरुमै असत्य (*False*) भए पनि त्यसभित्रको कथन **कम्तीमा एक पटक** चल्छ नै ?")],
      en: [
        p(
          "Which C loop is **exit-controlled**, guaranteeing its body executes **at least once** even if the condition starts false?",
        ),
      ],
      options: [
        opt("a", "for loop", "for loop"),
        opt("b", "while loop", "while loop"),
        opt("c", "do-while loop", "do-while loop"),
        opt("d", "switch statement", "switch statement"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "`for` लूप entry-controlled हो — सुरुमै शर्त असत्य भए १ पटक पनि चल्दैन।",
            en: "`for` tests its condition before entering the body.",
          },
          b: {
            ne: "`while` लूप पनि entry-controlled हो — ० पटक चल्न सक्छ।",
            en: "`while` checks the condition first and may execute zero times.",
          },
          d: {
            ne: "`switch` छनोट कथन (branching) हो, लूप होइन।",
            en: "`switch` is a conditional branch statement, not a loop.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-acc-adjustments",
    code: "c11-acc-t6-depreciation-straight-line-diminishing-npo",
    titleNe: "NEB कक्षा ११ लेखा: ह्रास कट्टी (SLM vs WDV Method) र गैर–नाफामूलक संस्था (NPO)",
    titleEn: "NEB Class 11 Accounting: Depreciation (Straight Line vs Diminishing Balance) & NPO",
    prefix: "NEB 11 Account 6: SLM vs WDV & NPO",
    lessonNe: [
      p(
        "स्थायी सम्पत्ति (Machinery, Furniture) निरन्तर प्रयोग गर्दा मूल्यमा आउने क्रमिक कमीलाई **Depreciation (ह्रास कट्टी)** भनिन्छ। NEB कक्षा ११ मा **Straight Line Method (SLM)** र **Diminishing / Written Down Value (WDV) Method** दुवै हिसाब अनिवार्य सोधिन्छन्!",
      ),
      m(
        "\\text{Annual Dep (SLM)} = \\frac{\\text{Cost} - \\text{Salvage Value}}{\\text{Useful Life}}, \\qquad \\text{WDV Dep} = \\text{Opening Book Value} \\times r",
      ),
      table(
        ["आधार", "Straight Line Method (SLM)", "Diminishing Balance (WDV)"],
        [
          [
            "**ह्रास गणना आधार**",
            "सधैँ **Original Cost** मा बराबर रकम घट्छ",
            "प्रत्येक वर्षको **Written Down Value (घटेको मूल्य)** मा घट्छ",
          ],
          ["**मेसिनको अन्तिम मूल्य**", "आयु सकिँदा Scrap/Zero हुन सक्छ", "कहिल्यै शून्य हुँदैन"],
          [
            "**NPO को मुख्य खाता**",
            "**Receipts & Payments A/c** = Cash Book जस्तै (नगद मात्र)",
            "**Income & Expenditure A/c** = P&L जस्तै (Accrual + चालू वर्ष मात्र!)",
          ],
        ],
        "ह्रास कट्टी विधि र NPO लेखा तुलना — NEB Class 11",
      ),
    ],
    lessonEn: [
      p(
        "**NPO (Clubs, Schools, Hospitals) Exam Rules:**\n- **Subscriptions Received Adjustments:** Add *Outstanding at End* and *Advance at Beginning*; subtract *Outstanding at Beginning* and *Advance at End* to get current-year **Income**.\n- **Capital vs Revenue Donations:** **Specific-purpose funds** (*Building Fund, Tournament Fund, Life Membership Fees*) go straight to Balance Sheet Liabilities (**Capitalized**); general donations go to Income & Expenditure A/c!",
      ),
      callout(
        "warning",
        "**Sale of Old Machine Profit/Loss Trap:** Always compute **Book Value on Date of Sale** after deducting current-year pro-rata depreciation (months used!), then compare with Sale Price: if Sale > Book Value = **Profit** (Cr. P&L); if Sale < Book Value = **Loss** (Cr. Machinery A/c, Dr. P&L)!",
      ),
    ],
    noteNe: [
      p(
        "**Journal Entry (ह्रास काट्दा):** *Depreciation A/c Dr. / To Machinery A/c*, र वर्षको अन्त्यमा नाफा–नोक्सान खातामा सार्दा *Profit & Loss A/c Dr. / To Depreciation A/c*!",
      ),
    ],
    noteEn: [
      p(
        "**Income & Expenditure A/c vs Receipts & Payments A/c:** Non-cash expenses like **Depreciation** and **Outstanding Expenses** appear ONLY in **Income & Expenditure A/c**, never in Receipts & Payments A/c!",
      ),
    ],
    exampleNe: [
      p("रु. $1,00,000$ को मेसिनमा **$10\\%$ WDV** विधिबाट पहिलो र दोस्रो वर्षको ह्रास कट्टी रकम कति–कति हुन्छ ?"),
      step(
        1,
        "पहिलो वर्ष $= 10\\%\\text{ of } 1,00,000 = \\mathbf{\\text{रु. } 10,000}$ (बाँकी WDV $= 90,000$); दोस्रो वर्ष $= 10\\%\\text{ of } 90,000 = \\mathbf{\\text{रु. } 9,000}$।",
      ),
    ],
    exampleEn: [
      p(
        "Machine cost Rs. $1,20,000$, installation Rs. $30,000$, scrap value Rs. $10,000$, life $7$ years under **SLM**. Find annual depreciation.",
      ),
      step(
        1,
        "$\\text{Total Cost} = 1,20,000 + 30,000 = 1,50,000$. Annual Dep $= (1,50,000 - 10,000) / 7 = 1,40,000 / 7 = \\mathbf{\\text{Rs. } 20,000}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "कम्पनीले **रु. $2,00,000$** मा मेसिन किन्यो। यदि **$10\\%$ वार्षिक Diminishing Balance (WDV)** विधिबाट **दोस्रो वर्ष** को ह्रास कट्टी रकम (रु. मा) निकाल्नु पर्यो भने कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A machine costs **Rs. 2,00,000** and is depreciated at **10% per annum on Diminishing Balance (WDV)** method. Calculate depreciation for the **2nd year (in Rs.)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 18000,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "पहिलो वर्ष ह्रास $= 10\\%\\text{ of } 2,00,000 = 20,000 \\implies \\text{WDV} = 1,80,000$। दोस्रो वर्ष ह्रास $= 10\\%\\text{ of } 1,80,000 = \\text{रु. } 18,000$।",
            ),
          ],
          en: [
            p(
              "Year 1 Dep $= 20,000$, WDV $= 1,80,000$. Year 2 Dep $= 10\\%\\text{ of } 1,80,000 = \\text{Rs. } 18,000$.",
            ),
          ],
        },
      },
    },
  },
];

/**
 * Wave 13 (Part B) — 3 NEB Class 12 Organic/Physical Chemistry & Company Accounting topics.
 */
export const NEB12_WAVE13_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c12-che-organic",
    code: "c12-che-t8-aldehydes-ketones-carboxylic-named-reactions",
    titleNe: "NEB कक्षा १२ रसायनशास्त्र: Aldehydes, Ketones, Carboxylic Acids र Named Reactions",
    titleEn: "NEB Class 12 Organic Chemistry: Carbonyl Tests & Crucial Named Reactions",
    prefix: "NEB 12 Chemistry 8: Aldehydes & Named Reactions",
    lessonNe: [
      p(
        "NEB कक्षा १२ Organic Chemistry र IOE/CEE प्रवेश परीक्षामा कार्बोनिल यौगिक ($\\text{-CHO}$ र $>\\text{C=O}$) छुट्याउने परीक्षण र **Named Reactions (Aldol, Cannizzaro, Clemmensen, Wolff-Kishner, HVZ)** बाट हरेक वर्ष पक्का प्रश्न आउँछन्!",
      ),
      table(
        ["अभिक्रिया / परीक्षण", "आवश्यक अभिकर्मक (Conditions)", "मुख्य प्रतिफल / पहिचान"],
        [
          [
            "**Tollens' Test (Silver Mirror)**",
            "Ammoniacal $\\text{AgNO}_3$",
            "**Aldehyde** (र $\\text{HCOOH}$) ले मात्र दिन्छ; **Ketone ले दिँदैन**!",
          ],
          [
            "**Iodoform Test ($\\text{CHI}_3$ पहेंलो)**",
            "$\\text{I}_2 + \\text{NaOH}$",
            "**$\\text{CH}_3\\text{CO-}$ वा $\\text{CH}_3\\text{CH(OH)}-$** समूह भए पहेँलो अवक्षेप (जस्तै Ethanol, Ethanal, Propanone)",
          ],
          [
            "**Aldol Condensation**",
            "Dilute $\\text{NaOH}$ + **$(\\alpha\\text{-H})$ भएको** Aldehyde/Ketone",
            "$\\beta$-hydroxy aldehyde (Aldol) $\\xrightarrow{\\Delta}$ $\\alpha,\\beta$-unsaturated aldehyde",
          ],
          [
            "**Cannizzaro Reaction**",
            "Conc. $50\\%$ $\\text{NaOH}$ + **$\\alpha\\text{-H}$ नभएको** ($\text{HCHO}$, $\\text{C}_6\\text{H}_5\\text{CHO}$)",
            "Disproportionation: आधा **Alcohol**, आधा **Carboxylate Salt**!",
          ],
        ],
        "NEB Class 12 Carbonyl परीक्षण र Named Reactions कुञ्जी तालिका",
      ),
    ],
    lessonEn: [
      p(
        "**Three Extra NEB Organic Scoring Essentials:**\n1. **Clemmensen vs Wolff-Kishner Reduction ($\\text{C=O} \\rightarrow \\text{CH}_2$):** Use **Zn-Hg / conc. HCl** (Clemmensen, acidic) or **$\\text{NH}_2\\text{NH}_2 / \\text{KOH}$** in ethylene glycol (Wolff-Kishner, basic).\n2. **Acidic Strength of Carboxylic Acids:** Electron-withdrawing substituents ($-\\text{F}, -\\text{Cl}, -\\text{NO}_2$) **increase** acidity ($\\text{CCl}_3\\text{COOH} > \\text{CHCl}_2\\text{COOH} > \\text{CH}_2\\text{ClCOOH} > \\text{CH}_3\\text{COOH}$); Methanoic acid ($\\text{HCOOH}$) is stronger than Ethanoic acid.\n3. **Rosenmund Reduction:** $\\text{RCOCl} + \\text{H}_2 \\xrightarrow{\\text{Pd}/\\text{BaSO}_4} \\text{RCHO}$ (BaSO₄ poisons Pd so aldehyde is not over-reduced to alcohol!).",
      ),
    ],
    noteNe: [
      p(
        "**Fehling's Test जाल:** Aliphatic Aldehyde ले रातो $\\text{Cu}_2\\text{O}$ अवक्षेप दिन्छ तर **Benzaldehyde (Aromatic Aldehyde) ले Fehling's र Benedict's परीक्षण दिँदैन** (तर **Tollens'** दिन्छ!)।",
      ),
    ],
    noteEn: [
      p(
        "**Quick $\\alpha$-Hydrogen rule:** Does **Formaldehyde ($\\text{HCHO}$)** or **Benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$)** undergo Aldol? **No!** Zero $\\alpha$-H means they undergo **Cannizzaro** with conc. $\\text{NaOH}$!",
      ),
    ],
    exampleNe: [
      p(
        "**Acetaldehyde ($\\text{CH}_3\\text{CHO}$)** र **Acetone ($\\text{CH}_3\\text{COCH}_3$)** लाई कसरी एउटै प्रयोगशाला परीक्षणबाट तुरुन्त छुट्याउने ?",
      ),
      step(
        1,
        "**Tollens' वा Fehling's Test** गर्ने: $\\text{CH}_3\\text{CHO}$ ले **Silver mirror** दिन्छ तर $\\text{CH}_3\\text{COCH}_3$ (Ketone) ले दिँदैन।",
      ),
    ],
    exampleEn: [
      p(
        "Which product pairs form when **Benzaldehyde** reacts with **$50\\%$ NaOH** (**Cannizzaro reaction**)?",
      ),
      step(
        1,
        "**Benzyl alcohol ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH}$)** and **Sodium benzoate ($\\text{C}_6\\text{H}_5\\text{COONa}$)**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "तलका मध्ये कुन यौगिकले गाढा $\\text{NaOH}$ सँग **Cannizzaro Reaction** देखाउँछ तर Aldol Condensation देखाउँदैन ?",
        ),
      ],
      en: [
        p(
          "Which carbonyl compound lacks $\\alpha$-hydrogen and therefore undergoes the **Cannizzaro reaction** with concentrated NaOH?",
        ),
      ],
      options: [
        opt("a", "Ethanal (CH₃CHO)", "Ethanal (CH3CHO)"),
        opt("b", "Propanone (CH₃COCH₃)", "Propanone (CH3COCH3)"),
        opt("c", "Methanal / Formaldehyde (HCHO)", "Methanal / Formaldehyde (HCHO)"),
        opt("d", "Propanal (CH₃CH₂CHO)", "Propanal (CH3CH2CHO)"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "Ethanal मा ३ वटा $\\alpha$-H भएकाले यसले Aldol Condensation गर्छ।",
            en: "Ethanal has 3 alpha-hydrogens and undergoes Aldol condensation.",
          },
          b: {
            ne: "Propanone मा ६ वटा $\\alpha$-H छन् (Aldol दिन्छ)।",
            en: "Propanone has 6 alpha-hydrogens and undergoes Aldol condensation.",
          },
          d: {
            ne: "Propanal मा २ वटा $\\alpha$-H छन् (Aldol दिन्छ)।",
            en: "Propanal has 2 alpha-hydrogens and undergoes Aldol condensation.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-che-physical",
    code: "c12-che-t9-chemical-kinetics-order-half-life-arrhenius",
    titleNe: "रासायनिक बलगतिकी: Rate Law, First Order Half-Life र Arrhenius समीकरण",
    titleEn: "NEB Class 12 Physical Chemistry: Chemical Kinetics, Order, Half-Life & Arrhenius Equation",
    prefix: "NEB 12 Chemistry 9: Chemical Kinetics & Half-Life",
    lessonNe: [
      p(
        "**रासायनिक बलगतिकी (Chemical Kinetics)** ले अभिक्रिया कति छिटो हुन्छ, **Rate Constant ($k$)** र **Order ($n$)** कसरी निकालिन्छ तथा तापक्रम/उत्प्रेरकको प्रभाव कस्तो हुन्छ भन्ने सिकाउँछ।",
      ),
      m(
        "t_{1/2\\text{ (Zero)}} = \\frac{[R]_0}{2k}, \\qquad t_{1/2\\text{ (First)}} = \\frac{0.693}{k}, \\qquad k = A e^{-E_a / RT}",
      ),
      table(
        ["अभिक्रिया क्रम (Order)", "Rate Constant $k$ को एकाइ", "Half-Life ($t_{1/2}$) को निर्भरता"],
        [
          [
            "**Zero Order ($n = 0$)**",
            "$\\text{mol L}^{-1}\\text{s}^{-1}$",
            "प्रारम्भिक सान्द्रता **$[R]_0$ सँग सोझै समानुपातिक** ($\\propto [R]_0$)",
          ],
          [
            "**First Order ($n = 1$)**",
            "$\\text{s}^{-1}$ (सान्द्रता रहित!)",
            "**प्रारम्भिक सान्द्रता $[R]_0$ मा निर्भर हुँदैन** (स्थिर $0.693/k$)!",
          ],
          [
            "**Second Order ($n = 2$)**",
            "$\\text{L mol}^{-1}\\text{s}^{-1}$",
            "व्युत्क्रमानुपातिक ($\\propto 1/[R]_0$)",
          ],
        ],
        "Zero vs First vs Second Order सारांश (NEB Class 12 & IOE/CEE)",
      ),
    ],
    lessonEn: [
      p(
        "**First-Order Shortcuts for NEB & Entrance Numericals:**\n1. Integrated equation: **$k = \\frac{2.303}{t}\\log_{10}\\frac{[R]_0}{[R]}$**.\n2. Useful milestone trick: Time for **$75\\%$ completion** $= \\mathbf{2 \\times t_{1/2}}$; time for **$99.9\\%$ completion** $\\approx \\mathbf{10 \\times t_{1/2}}$!\n3. **Catalyst role:** A positive catalyst opens an alternative pathway with **lower Activation Energy ($E_a$)** without changing reaction enthalpy $\\Delta H$ or equilibrium constant $K$!",
      ),
    ],
    noteNe: [
      p(
        "**Order vs Molecularity अन्तर:** **Molecularity** सैद्धान्तिक सानो पूर्ण सङ्ख्या ($1, 2, 3$) मात्र हुन्छ, कहिल्यै **० वा भिन्न** हुँदैन; तर **Order** प्रयोगात्मक मान भएकाले **$0$, भिन्न ($1.5$) वा ऋणात्मक** पनि हुन सक्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Unit Decoder Trick:** For general $n^{\\text{th}}$ order, units of $k$ are **$(\text{mol L}^{-1})^{1 - n}\\text{ s}^{-1}$** — plug $n = 0, 1, 2$ and never memorize separately!",
      ),
    ],
    exampleNe: [
      p(
        "कुनै **First-Order** अभिक्रियाको Rate Constant $k = 0.0693\\text{ min}^{-1}$ छ भने यसको **अर्ध–आयु ($t_{1/2}$)** कति मिनेट हुन्छ ?",
      ),
      step(
        1,
        "$t_{1/2} = \\frac{0.693}{k} = \\frac{0.693}{0.0693} = \\mathbf{10\\text{ min}}$ (र $75\\%$ पूरा हुन $2 \\times 10 = 20\\text{ min}$ लाग्छ)।",
      ),
    ],
    exampleEn: [
      p(
        "A first-order reaction is $50\\%$ complete in $15\\text{ min}$. How long does it take to reach **$87.5\\%$ completion**?",
      ),
      step(
        1,
        "$100\\% \\rightarrow 50\\% \\rightarrow 25\\% \\rightarrow 12.5\\%$ left ($87.5\\%$ reacted) spans **$3$ half-lives** $= 3 \\times 15 = \\mathbf{45\\text{ min}}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एक **First-Order** अभिक्रियाको अर्ध–आयु (**$t_{1/2}$**) **$20\\text{ मिनेट}$** छ भने सो अभिक्रिया **$75\\%$ पूरा हुन (अर्थात् $25\\%$ बाँकी रहन) कति मिनेट** समय लाग्छ ?",
        ),
      ],
      en: [
        p(
          "A **first-order reaction** has a half-life **$t_{1/2} = 20\\text{ minutes}$**. How many **minutes** does it take for the reaction to be **75% completed**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 40,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$100\\% \\rightarrow 50\\%$ (१ अर्ध–आयु) $\\rightarrow 25\\%$ (२ अर्ध–आयु = $2 \\times 20 = 40\\text{ min}$)।",
            ),
          ],
          en: [
            p(
              "$75\\%$ completion requires $2$ half-lives $= 2 \\times 20 = 40\\text{ minutes}$ ($25\\%$ reactant remaining).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-acc-company",
    code: "c12-acc-t5-debentures-issue-redemption-financial-ratios",
    titleNe: "NEB कक्षा १२ लेखा: ऋणपत्र (Debentures) निष्कासन–भुक्तानी र वित्तीय अनुपात (Ratios)",
    titleEn: "NEB Class 12 Accountancy: Issue & Redemption of Debentures and Financial Ratio Analysis",
    prefix: "NEB 12 Account 6: Debentures & Ratios",
    lessonNe: [
      p(
        "कम्पनीले बाह्य ऋण पुँजी उठाउन **Debentures (ऋणपत्र)** जारी गर्छ (जसमा निश्चित दरमा **ब्याज** दिनै पर्छ)। NEB कक्षा १२ को **Issue with Terms of Redemption** र **Ratio Analysis** बोर्डमा अत्यन्तै महत्त्वपूर्ण छन्!",
      ),
      table(
        ["वित्तीय अनुपात (Ratio)", "मुख्य सूत्र", "मानक / व्याख्या"],
        [
          [
            "**Current Ratio**",
            "$\\frac{\\text{Current Assets}}{\\text{Current Liabilities}}$",
            "आदर्श **$2 : 1$** (अल्पकालीन ऋण तिर्ने क्षमता)",
          ],
          [
            "**Quick (Acid-Test) Ratio**",
            "$\\frac{\\text{Current Assets} - \\text{Stock} - \\text{Prepaid}}{\\text{Current Liabilities}}$",
            "आदर्श **$1 : 1$** (तत्काल तरलता)",
          ],
          [
            "**Debt–Equity Ratio**",
            "$\\frac{\\text{Long-Term Debt}}{\\text{Shareholders' Equity}}$",
            "दीर्घकालीन पुँजी संरचना जोखिम जाँच",
          ],
          [
            "**Gross Profit & Net Profit Ratio**",
            "$\\frac{\\text{GP (or NP)}}{\\text{Net Sales}} \\times 100\\%$",
            "व्यापारिक कार्यक्षमता नाप",
          ],
        ],
        "NEB Class 12 महत्त्वपूर्ण वित्तीय अनुपात तालिका",
      ),
    ],
    lessonEn: [
      p(
        "**Rule for Debenture Issue & Redemption Journal Entries:** Whenever debentures are issued with a promise to **redeem at a Premium** (e.g., issued at Par/Discount, redeemable at $10\\%$ Premium), apply Conservatism right at issue time by debiting **`Loss on Issue of Debentures A/c`** and crediting **`Premium on Redemption of Debentures A/c`** (a Non-Current Liability)!",
      ),
      callout(
        "tip",
        "**Working Capital Formula Link:** If Current Ratio = $2.5 : 1$ and Working Capital ($CA - CL$) = $\\text{Rs. } 90,000$, let $CL = x$, then $2.5x - x = 90,000 \\implies 1.5x = 90,000 \\implies CL = \\mathbf{60,000}$ and $CA = \\mathbf{1,50,000}$!",
      ),
    ],
    noteNe: [
      p(
        "**ऋणपत्र vs सेयर (Debenture vs Share):** **Shareholder** कम्पनीका मालिक हुन् जसले नाफा भए **Dividend** पाउँछन्; **Debenture holder** ऋणदाता (Creditor) हुन् जसले नाफा वा नोक्सान जे भए पनि निश्चित **Interest** पाउँछन्!",
      ),
    ],
    noteEn: [
      p(
        "**Quick Assets shortcut:** Never include **Inventory/Closing Stock** or **Prepaid Expenses** inside Quick Assets because inventory takes time to convert to cash!",
      ),
    ],
    exampleNe: [
      p(
        "एक कम्पनीको **Current Assets रु. $3,00,000$**, Inventory **रु. $60,000$**, र Current Liabilities **रु. $1,20,000$** छ। Quick Ratio निकाल्नुहोस्।",
      ),
      step(
        1,
        "$\\text{Quick Assets} = 3,00,000 - 60,000 = 2,40,000 \\implies \\text{Quick Ratio} = \\frac{2,40,000}{1,20,000} = \\mathbf{2 : 1}$।",
      ),
    ],
    exampleEn: [
      p(
        "1,000 units of $10\\%$ Debentures of Rs. $100$ each are issued at **$5\\%$ discount** and redeemable at **$10\\%$ premium**. Find total Loss on Issue debited.",
      ),
      step(
        1,
        "Discount loss $= 5\\% \\times 1,00,000 = 5,000$; Redemption premium loss $= 10\\% \\times 1,00,000 = 10,000 \\implies \\text{Total Loss} = \\mathbf{\\text{Rs. } 15,000}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "कुनै कम्पनीको **Current Ratio $3 : 1$** र **Working Capital ($CA - CL$) रु. $1,00,000$** छ भने कम्पनीको **Current Liabilities (रु. मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A firm has a **Current Ratio of 3 : 1** and **Working Capital = Rs. 1,00,000**. Calculate its **Current Liabilities (in Rs.)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 50000,
        tolerance: 0,
        explanation: {
          ne: [p("$CA = 3CL \\implies WC = 3CL - CL = 2CL = 1,00,000 \\implies CL = \\text{रु. } 50,000$।")],
          en: [p("$CA = 3CL$, so $WC = CA - CL = 2CL = 1,00,000 \\implies CL = \\text{Rs. } 50,000$.")],
        },
      },
    },
  },
];

/**
 * Wave 13 (Part C) — 2 SEE Grade 10 Optional Economics topics.
 */
export const SEE_ECON_WAVE13_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "econ-02-microeconomics",
    code: "econ-t7-price-elasticity-demand-cost-revenue",
    titleNe: "SEE अर्थशास्त्र: मागको मूल्य लोच (Price Elasticity) र उत्पादन लागत–आय गणना",
    titleEn: "SEE Optional Economics: Price Elasticity of Demand, Total Cost & Revenue Calculations",
    prefix: "SEE Economics 7: Elasticity & Revenue",
    lessonNe: [
      p(
        "वस्तुको मूल्यमा आएको प्रतिशत परिवर्तनले माग परिमाणमा कति प्रतिशत परिवर्तन ल्याउँछ भनी नाप्ने मापदण्ड **मागको मूल्य लोच ($E_p$)** हो। SEE अर्थशास्त्रमा सानो हिसाब सहित इसके ५ प्रकार अनिवार्य सोधिन्छन्!",
      ),
      m(
        "E_p = \\frac{\\Delta Q}{\\Delta P} \\times \\frac{P}{Q}, \\qquad TR = P \\times Q, \\qquad AC = \\frac{TC}{Q}",
      ),
      table(
        ["लोचको प्रकार", "गणितिय मान ($|E_p|$)", "नेपाली दैनिक उदाहरण"],
        [
          [
            "**बढी लोचदार (Relatively Elastic)**",
            "$E_p > 1$",
            "विलासिताका सामान (फ्रिज, गहना): मूल्य अलिकति बढ्दा माग धेरै घट्छ",
          ],
          [
            "**कम लोचदार (Inelastic)**",
            "$E_p < 1$",
            "दैनिक अत्यावश्यक वस्तु (नुन, चामल, औषधि): मूल्य बढे पनि किन्नै पर्छ",
          ],
          [
            "**एकाइ लोचदार (Unitary Elastic)**",
            "$E_p = 1$",
            "मूल्यमा जति $\\%$ परिवर्तन, मागमा ठ्याक्कै उति नै विपरीत परिवर्तन",
          ],
        ],
        "SEE अर्थशास्त्र: मागको मूल्य लोच वर्गीकरण",
      ),
    ],
    lessonEn: [
      p(
        "**5 Steps for Any SEE Elasticity Numerical:**\n1. Identify initial price **$P_1$**, initial quantity **$Q_1$**, new price **$P_2$**, new quantity **$Q_2$**.\n2. Calculate absolute changes: **$\\Delta P = P_2 - P_1$** and **$\\Delta Q = Q_2 - Q_1$**.\n3. Plug into **$E_p = -\\frac{\\Delta Q}{\\Delta P} \\times \\frac{P_1}{Q_1}$** (the minus sign turns negative slope positive!).\n4. State whether demand is **elastic ($>1$)**, **unitary ($=1$)**, or **inelastic ($<1$)**!",
      ),
    ],
    noteNe: [
      p(
        "**अतिरिक्त जानकारी:** अत्यावश्यक वस्तु जस्तै **औषधि वा नुन** को माग हमेशा **कम लोचदार ($E_p < 1$)** हुन्छ; तर नजिकको विकल्प (चिया र कफी) भएमा माग **बढी लोचदार ($E_p > 1$)** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Don't confuse slope with elasticity: along a straight downward demand line, **slope is constant** while **$E_p$ varies from $\\infty$ at the Y-intercept to $0$ at the X-intercept**!",
      ),
    ],
    exampleNe: [
      p(
        "जब स्याउको मूल्य रु. $100/\\text{kg}$ बाट घटेर रु. $80/\\text{kg}$ भयो, तब माग $50\\text{ kg}$ बाट बढेर $70\\text{ kg}$ भयो। $E_p$ कति हुन्छ ?",
      ),
      step(
        1,
        "$|\\Delta P| = 20$, $\\Delta Q = 20 \\implies E_p = \\frac{20}{20} \\times \\frac{100}{50} = \\mathbf{2}$ (बढी लोचदार, $E_p > 1$)।",
      ),
    ],
    exampleEn: [
      p(
        "Price rises from Rs. $20$ to Rs. $25$, and quantity demanded falls from $100$ units to $80$ units. Compute $|E_p|$.",
      ),
      step(
        1,
        "$|E_p| = \\frac{20}{5} \\times \\frac{20}{100} = 4 \\times 0.2 = \\mathbf{0.8}$ (Relatively Inelastic, $<1$).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "कुनै वस्तुको मूल्य रु. **$50$ बाट घटेर रु. $40$** हुँदा माग परिमाण **$100$ एकाइबाट बढेर $140$ एकाइ** पुग्छ भने मागको मूल्य लोच **($|E_p|$)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "When price drops from **Rs. 50 to Rs. 40**, quantity demanded rises from **100 units to 140 units**. Calculate the magnitude of **price elasticity of demand $|E_p|$**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 2,
        tolerance: 0,
        explanation: {
          ne: [p("$|E_p| = \\frac{40}{10} \\times \\frac{50}{100} = 4 \\times 0.5 = 2$ (बढी लोचदार)।")],
          en: [p("$|E_p| = \\frac{40}{10} \\times \\frac{50}{100} = 2$ (Relatively Elastic).")],
        },
      },
    },
  },
  {
    parentCode: "econ-05-nepal-economy",
    code: "econ-t8-nepal-hydropower-foreign-trade-cooperatives",
    titleNe: "नेपालको अर्थतन्त्र: जलविद्युत् सम्भावना, वैदेशिक व्यापार घाटा र सहकारी क्षेत्र",
    titleEn: "Nepal Economy: Hydropower Potential, Foreign Trade Deficit & Cooperative Sector",
    prefix: "SEE Economics 8: Hydropower & Foreign Trade",
    lessonNe: [
      p(
        "नेपालको आर्थिक रूपान्तरणका तीन प्रमुख क्षेत्र **जलविद्युत् (Hydropower)**, **वैदेशिक व्यापार (Trade Balance)** र **तीन–खम्बे अर्थनीति (सरकारी, निजी र सहकारी)** हुन्। SEE अर्थशास्त्र र सामाजिकमा यिनका मुख्य तथ्य सोधिन्छन्।",
      ),
      list([
        "**जलविद्युत् (White Gold):** नेपालको सैद्धान्तिक जलविद्युत् क्षमता करिब **$83,000\\text{ MW}$** र आर्थिक/प्राविधिक दृष्टिले सम्भाव्य करिब **$42,000\\text{ MW}$** (केही नवीन अध्ययनमा $45,000+$ MW) मानिन्छ — भारत र बङ्गलादेशमा स्वच्छ ऊर्जा निर्यात गरी व्यापार घाटा घटाउने मुख्य आधार हो।",
        "**वैदेशिक व्यापार घाटा (Trade Deficit):** नेपालमा निर्यातभन्दा **आयात (पेट्रोलियम, फलाम, मेसिनरी, खाद्यान्न)** धेरै गुणा बढी भएकोले व्यापार सन्तुलन घाटामा छ; समाधान = स्वदेशी कृषि–ऊर्जा उत्पादन बढाउने र आयात प्रतिस्थापन गर्ने।",
        "**सहकारी (Cooperatives):** संविधानको तीन–खम्बे आर्थिक नीतिको एउटा महत्त्वपूर्ण खम्बा जहाँ *'एकका लागि सबै र सबैका लागि एक'* सिद्धान्तमा ग्रामीण बचत, कृषि र महिला सशक्तीकरण हुन्छ (तर सुशासन र नियमन अत्यावश्यक छ!)।",
      ]),
    ],
    lessonEn: [
      p(
        "**Turning Nepal's Trade Deficit into Opportunity:**\n1. **Why is Nepal's trade balance structurally in deficit?** High dependence on imported fossil fuels, electronics, machinery, and industrial raw materials vs narrow export base (carpets, pashmina, cardamom, tea, textiles, and emerging seasonal electricity exports).\n2. **Nepal's Three-Pillar Economy Model (Constitution Art. 50):** Balances **Public (State)**, **Private**, and **Cooperative** sectors for inclusive growth.",
      ),
    ],
    noteNe: [
      p(
        "**तथ्याङ्क स्पष्टीकरण:** नेपालको कुल सैद्धान्तिक जलविद्युत् क्षमता **$83,000\\text{ MW}$** (प्राविधिक/आर्थिक रूपले सम्भाव्य **$42,000\\text{ MW}$**) हो — SEE परीक्षामा दुवै अङ्क स्पष्ट छुट्याएर लेख्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Notice the difference: Nepal's **first hydropower plant** was **Pharping (Chandrajyoti, $500\\text{ kW}$, 1968 B.S. / 1911 A.D.)**, the second oldest in Asia!",
      ),
    ],
    exampleNe: [
      p("नेपालको वैदेशिक व्यापार घाटा कम गर्न सकिने ३ व्यावहारिक उपाय के–के हुन् ?"),
      step(
        1,
        "१) अतिरिक्त जलविद्युत् र EV को प्रयोग बढाएर इन्धन आयात घटाउने, २) अलैँची/अदुवा/जडीबुटी र चियाको प्रशोधित निर्यात बढाउने, र ३) स्वदेशी कृषि उत्पादनमा आत्मनिर्भर बन्ने।",
      ),
    ],
    exampleEn: [
      p("What are the three pillars recognized in Nepal's constitutional economic policy?"),
      step(1, "**Public Sector (सरकारी)**, **Private Sector (निजी)**, and **Cooperative Sector (सहकारी)**."),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("नेपालको संविधान र विकास नीति अनुसार देशको अर्थतन्त्र कुन **तीन–खम्बे नीति** मा आधारित छ ?")],
      en: [p("Which three sectors form the constitutionally recognized **Three-Pillar Economy** of Nepal?")],
      options: [
        opt("a", "कृषि, खानी र वैदेशिक ऋण मात्र", "Agriculture, mining, and foreign loans only"),
        opt("b", "सरकारी (सार्वजनिक), निजी र सहकारी क्षेत्र", "Public (State), Private, and Cooperative sectors"),
        opt("c", "निजी, विदेशी बैङ्क र निर्यात कर मात्र", "Private, foreign banks, and export taxes only"),
        opt("d", "संघ, प्रदेश र स्थानीय न्यायपालिका", "Federal, provincial, and local judiciaries"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "कृषि/खानी आर्थिक क्षेत्रका प्रकार हुन्, संविधानको तीन–खम्बे स्वामित्व ढाँचा होइन।",
            en: "These are industry categories, not Nepal's three constitutional ownership pillars.",
          },
          c: {
            ne: "तीन–खम्बे नीतिमा सहकारी र सार्वजनिक क्षेत्र अनिवार्य समावेश छन्।",
            en: "Nepal's model explicitly includes the Public and Cooperative sectors alongside Private.",
          },
          d: {
            ne: "यी राज्यका भौगोलिक तह र अङ्ग हुन्, आर्थिक तीन–खम्बे नीति होइन।",
            en: "These are governance tiers, not economic pillars.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 13 (Part D) — 2 Practical Programming & Web Engineering topics (Linux CLI & REST/Auth).
 */
export const PROG_WAVE13_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "prog-core-dev",
    code: "prog-core-t6-linux-bash-shell-permissions-networking",
    titleNe: "Linux र Bash Terminal CLI: फाइल अनुमति (`chmod`), पाइप र सर्भर डिबगिङ",
    titleEn: "Linux & Bash Shell Essentials: Directory Commands, File Permissions (`chmod`) & Pipes",
    prefix: "Programming Core 6: Linux & Bash CLI",
    lessonNe: [
      p(
        "व्यावसायिक सफ्टवेयर डेभलपमेन्ट, Cloud सर्भर (AWS/VPS) र DevOps मा काम गर्न **Linux Bash Terminal** जान्नै पर्छ — एकै कमाण्डले लाखौँ हरफको लग फाइल विश्लेषण र अनुमति व्यवस्थापन सेकेन्डभरमै गर्न सकिन्छ!",
      ),
      table(
        ["Linux Command / कोड", "काम (Function)", "व्यावहारिक उदाहरण"],
        [
          ["**`ls -la` / `pwd` / `cd`**", "लुकेका फाइल सहित हेर्ने र फोल्डर सार्ने", "`ls -la /var/log`"],
          ['**`grep -rn "text" .`**', "फोल्डरभित्रका सबै फाइलमा शब्द खोज्ने", '`grep -rn "ERROR" logs/`'],
          [
            "**Pipe `|` र `>` / `>>`**",
            "एक कमाण्डको नतिजा अर्कोमा पठाउने / फाइलमा बचत",
            '`cat access.log | grep "404" | wc -l`',
          ],
          [
            "**`chmod` (r=4, w=2, x=1)**",
            "Owner / Group / Others अनुमति सेट गर्ने",
            "`chmod 755 deploy.sh` (`rwxr-xr-x`)",
          ],
        ],
        "हरेक डेभलपरलाई चाहिने Linux Shell सार",
      ),
    ],
    lessonEn: [
      p(
        "**Decoding `chmod` Permissions (`4-2-1` Binary Weighting):**\n- **Read (`r`) = $4$**, **Write (`w`) = $2$**, **Execute (`x`) = $1$**.\n- `chmod 755 script.sh` assigns **Owner = `7` ($4+2+1 = rwx$)**, **Group = `5` ($4+0+1 = r-x$)**, and **Others = `5` ($4+0+1 = r-x$)**.\n- **Security Rule:** Never casually run **`chmod 777`** on production `.env` keys or SSH private keys — keep secrets **`chmod 600`** (`rw-------`) so only the owner can read/write!",
      ),
    ],
    noteNe: [
      p(
        "**`>` vs `>>` सावधानी:** एउटै `>` ले पुरानो फाइल पूरै मेटेर (Overwrite) नयाँ लेख्छ; पुरानो सुरक्षित राखी तल थप्न सधैँ **`>>`** प्रयोग गर्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Combine **`curl -I https://example.com`** with **`lsof -i :3000`** to diagnose quickly whether a backend port is running and what HTTP headers it returns.",
      ),
    ],
    exampleNe: [
      p(
        "यदि `notes.txt` फाइलमा Owner लाई Read+Write (`rw-`), र Group र Others लाई केवल Read (`r--`) मात्र दिनु छ भने `chmod` अङ्क कति हुन्छ ?",
      ),
      step(1, "Owner $= 4+2 = 6$, Group $= 4$, Others $= 4 \\implies$ **`chmod 644 notes.txt`**।"),
    ],
    exampleEn: [
      p("Explain what `cat server.log | grep 500 | wc -l` prints."),
      step(
        1,
        "It filters lines containing `500` from `server.log` and pipes them to `wc -l` to count total matching HTTP 500 log lines.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("Linux मा `chmod 754 app.sh` चलाउँदा **Owner (`7`)** लाई कस्तो अनुमति प्राप्त हुन्छ ?")],
      en: [p("In Linux, what permissions does `chmod 754 app.sh` grant to the **Owner (`7`)**?")],
      options: [
        opt("a", "Read र Write मात्र (Execute छैन)", "Read and Write only"),
        opt("b", "Read, Write र Execute तीनवटै (rwx)", "Read, Write, and Execute (rwx)"),
        opt("c", "Read मात्र (r--)", "Read only (r--)"),
        opt("d", "Execute मात्र (--x)", "Execute only (--x)"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "`r + w` को योग $4 + 2 = 6$ हुन्छ, $7$ मा Execute (`+1`) पनि जोडिन्छ।",
            en: "Read + Write equals `6` (`4 + 2`), whereas `7` includes Execute (`+ 1`).",
          },
          c: { ne: "Read मात्र `4` हो (तेस्रो अङ्क Others को `4`)।", en: "Read-only corresponds to `4`." },
          d: { ne: "Execute मात्र `1` हो।", en: "Execute-only corresponds to `1`." },
        }),
      },
    },
  },
  {
    parentCode: "prog-web-core",
    code: "prog-web-t7-rest-apis-json-authentication-security",
    titleNe: "REST API डिजाइन, HTTP Status Codes, JWT Auth र Web Security (CORS/XSS/SQLi)",
    titleEn: "RESTful API Design, HTTP Status Codes, Authentication & OWASP Security Essentials",
    prefix: "Web Dev 7: REST APIs, JSON & Auth",
    lessonNe: [
      p(
        "आधुनिक वेब र मोबाइल एपहरू (React, Flutter) ब्याकएन्ड सर्भरसँग **REST API + JSON** मार्फत संवाद गर्छन्। सुरक्षित र सफा API बनाउन सही **HTTP Methods**, **Status Codes**, र **OWASP सुरक्षा** अनिवार्य हुन्छ!",
      ),
      table(
        ["HTTP Method / Code", "मानक अर्थ (Semantics)", "उदाहरण / सावधानी"],
        [
          [
            "**`GET` / `POST` / `PATCH` / `DELETE`**",
            "`GET` (पढ्ने — Safe), `POST` (नयाँ बनाउने), `PATCH` (आंशिक अपडेट), `DELETE`",
            "`GET` ले कहिल्यै डाटाबेस नबदलोस्!",
          ],
          [
            "**`200` / `201` / `400` / `401` / `403` / `404`**",
            "`201` = Created; `401` = Login छैन; `403` = अनुमति छैन; `404` = फेला परेन",
            "`401` vs `403` अन्तर अन्तर्वार्तामा धेरै सोधिन्छ",
          ],
          [
            "**SQL Injection (SQLi) रोकथाम**",
            "कहिल्यै प्रयोगकर्ताको इनपुट सिधै String मा नजोड्ने; **Parameterized Queries (`$1`)** प्रयोग गर्ने",
            "Prepared statements ले डेटा र कोड छुट्याउँछ",
          ],
          [
            "**XSS & CSRF सुरक्षा**",
            "`innerHTML` को सट्टा `textContent` / React escaping, `HttpOnly` Cookie र CSP",
            "Token कहिल्यै अनसेनिटाइज्ड HTML मा नराख्ने",
          ],
        ],
        "REST API र वेब सुरक्षा आधारभूत सार",
      ),
    ],
    lessonEn: [
      p(
        "**Sessions (`HttpOnly` Cookies) vs JWT Tokens & Security Checklist:**\n- Store session IDs or auth tokens inside **`HttpOnly; Secure; SameSite=Lax`** cookies whenever possible so malicious JavaScript injected via XSS **cannot read `document.cookie`**!\n- **Rate Limiting & Password Hashing:** Never store plaintext passwords or fast MD5/SHA1 — use **Argon2 / bcrypt / scrypt** with per-user salts, and always verify authorization (`row.userId === currentUser.id`) on **every** private API endpoint (preventing IDOR!).",
      ),
    ],
    noteNe: [
      p(
        '**`401` vs `403` मुख्य फरक:** `401 Unauthorized` भनेको *"तिमी को हौ मलाई थाहा छैन (लग–इन गर!)"* हो, जबकि `403 Forbidden` भनेको *"तिमी लग–इन त छौ तर यो Admin पेज खोल्ने अधिकार छैन!"* हो।',
      ),
    ],
    noteEn: [
      p(
        "**`POST` vs `PUT` Idempotency:** Calling `PUT /users/7` ten times produces the same final user state (**idempotent**), whereas calling `POST /orders` twice may create two orders unless protected by an `Idempotency-Key`!",
      ),
    ],
    exampleNe: [
      p(
        "यदि सामान्य विद्यार्थीले अर्को प्रयोगकर्ता वा Admin को सेटिङ API endpoint बोलायो र ऊ पहिले नै लग–इन छ भने सर्भरले कुन HTTP Status Code पठाउनुपर्छ ?",
      ),
      step(1, "**`403 Forbidden`** (पहिचान खुले पनि पहुँच अधिकार नभएकाले; लग–इन नै नभएको भए `401`)।"),
    ],
    exampleEn: [
      p(
        'Why is building a SQL query via string concatenation (`"SELECT * FROM users WHERE email = \'" + req.body.email + "\'"`) dangerous?',
      ),
      step(
        1,
        "It allows **SQL Injection** (e.g., `' OR '1'='1`). Fix by passing parameters (`$1`) to a parameterized query or ORM like Drizzle.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "REST API मा प्रयोगकर्ता पहिले नै प्रमाणित (**Authenticated / Logged-in**) भइसकेको छ तर उसँग त्यो विशेष कार्य गर्ने अनुमति (**Permission**) छैन भने कुन HTTP Status Code फर्काइन्छ ?",
        ),
      ],
      en: [
        p(
          "Which HTTP status code should a REST API return when a user **is authenticated** cleanly, but lacks permission for the requested action?",
        ),
      ],
      options: [
        opt("a", "200 OK", "200 OK"),
        opt("b", "401 Unauthorized", "401 Unauthorized"),
        opt("c", "403 Forbidden", "403 Forbidden"),
        opt("d", "500 Internal Server Error", "500 Internal Server Error"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "`200 OK` अनुरोध सफल हुँदा मात्र फर्काइन्छ, अनुमति अस्वीकृत गर्दा होइन।",
            en: "`200 OK` signals success, not denied authorization.",
          },
          b: {
            ne: "`401` प्रयोगकर्ताको पहिचान नै नखुल्दा (लग–इन वा टोकन नहुँदा) दिइन्छ।",
            en: "`401` means unauthenticated (missing or invalid credentials).",
          },
          d: {
            ne: "`500` सर्भर भित्रको अनपेक्षित क्र्यास वा बगको सङ्केत हो।",
            en: "`500` indicates an unexpected server failure.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 13 (Part E) — 2 Bachelor Management (BBS/BBA) & Startup Execution topics.
 */
export const BACHELOR_WAVE13_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "bac-mgmt-core",
    code: "bac-mgmt-t7-break-even-cvp-working-capital-management",
    titleNe: "BBS/BBA लागत–परिमाण विश्लेषण: Break-Even Point (CVP), Margin of Safety र कार्यशील पुँजी",
    titleEn: "BBS/BBA Financial Analysis: Cost-Volume-Profit (CVP), Break-Even Point & Working Capital",
    prefix: "Business 7: Break-Even CVP & Working Capital",
    lessonNe: [
      p(
        'कुनै पनि व्यवसाय, क्याफे वा सफ्टवेयर कम्पनी सञ्चालन गर्दा **"कति सामान/सेवा बेचेपछि नोक्सान नहुने अवस्थामा पुगिन्छ ?"** भन्ने प्रश्नको ठोस उत्तर **Break-Even Point (BEP)** र **CVP (Cost-Volume-Profit) विश्लेषण** ले दिन्छ!',
      ),
      m(
        "\\text{BEP (Units)} = \\frac{\\text{Fixed Cost}}{\\text{SP per unit} - \\text{VC per unit}} = \\frac{\\text{FC}}{\\text{Contribution Margin}}, \\qquad \\text{P/V Ratio} = \\frac{CM}{SP}",
      ),
      m(
        "\\text{BEP (Rs.)} = \\frac{\\text{Fixed Cost}}{\\text{P/V Ratio}}, \\qquad \\text{Margin of Safety} = \\text{Actual Sales} - \\text{BEP Sales}",
      ),
      table(
        ["अवधारणा", "व्याख्या", "व्यावसायिक महत्त्व"],
        [
          [
            "**Contribution Margin ($CM$)**",
            "$\\text{Selling Price} - \\text{Variable Cost}$",
            "प्रत्येक एकाइ बिक्रीले स्थिर खर्च (भाडा, तलब) तिर्न र नाफा दिन पुग्ने योगदान",
          ],
          [
            "**Break-Even Point (BEP)**",
            "जहाँ कुल आय $=$ कुल लागत (नाफा $=$ **०**)",
            "न्यूनतम बिक्री लक्ष्य निर्धारण",
          ],
          [
            "**Margin of Safety (MOS)**",
            "वास्तविक बिक्री $-\\text{BEP}$ बिक्री",
            "व्यापार घाटामा नजाँदै बिक्री कति प्रतिशतसम्म झर्न सक्छ भन्ने सुरक्षा कवच",
          ],
        ],
        "BBS / BBA CVP र कार्यशील पुँजी विश्लेषण सारांश",
      ),
    ],
    lessonEn: [
      p(
        "**Target Profit Sales Formula & Cash Conversion Cycle:**\n- To earn desired profit **$\\Pi$**, simply add it above Fixed Costs: **$\\text{Target Sales Units} = \\frac{\\text{FC} + \\Pi}{\\text{CM per unit}}$**!\n- **Operating Working Capital ($NWC$):** Equals **Current Assets $-$ Current Liabilities** (Inventory + Receivables $-$ Payables). A lean Cash Conversion Cycle ($\\text{DIO} + \\text{DSO} - \\text{DPO}$) ensures profitable growth does not stall due to a cash crunch!",
      ),
    ],
    noteNe: [
      p(
        "**त्वरित सूत्र:** यदि P/V Ratio **$40\\%$** र कुल नाफा रु. **$80,000$** छ भने $\\text{Margin of Safety (Rs.)} = \\frac{\\text{Profit}}{\\text{P/V Ratio}} = \\frac{80,000}{0.40} = \\mathbf{\\text{रु. } 2,00,000}$ सिधै निस्कन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Profitability vs Liquidity rule:** Rapidly growing Nepali startups often fail NOT from lack of sales, but from **running out of working cash** while waiting 90 days for receivables!",
      ),
    ],
    exampleNe: [
      p(
        "एक बेकरीको मासिक स्थिर खर्च (भाडा+तलब) **रु. $60,000$** छ। एक केक रु. **$500$** मा बेचिन्छ र बनाउन परिवर्तनशील खर्च रु. **$300$** लाग्छ। **BEP (केक संख्या)** निकाल्नुहोस्।",
      ),
      step(
        1,
        "$CM = 500 - 300 = \\text{रु. } 200\\text{ प्रति केक} \\implies \\text{BEP} = \\frac{60,000}{200} = \\mathbf{300\\text{ केक/महिना}}$।",
      ),
    ],
    exampleEn: [
      p(
        "Using the bakery above ($FC = 60,000$, $CM = 200$), how many cakes must be sold monthly to earn a target profit of **Rs. $40,000$**?",
      ),
      step(
        1,
        "$\\text{Target Units} = \\frac{60,000 + 40,000}{200} = \\frac{1,00,000}{200} = \\mathbf{500\\text{ cakes}}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "एक व्यवसायको स्थिर लागत (**Fixed Cost**) **रु. $1,20,000$** छ। प्रति एकाइ बिक्री मूल्य **रु. $80$** र प्रति एकाइ परिवर्तनशील लागत (**Variable Cost**) **रु. $50$** छ भने **Break-Even Point (एकाइमा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A business has **Fixed Cost = Rs. 1,20,000**, **Selling Price = Rs. 80/unit**, and **Variable Cost = Rs. 50/unit**. Calculate the **Break-Even Point (in units)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 4000,
        tolerance: 0,
        explanation: {
          ne: [p("$CM = 80 - 50 = 30 \\implies \\text{BEP} = \\frac{1,20,000}{30} = 4,000\\text{ एकाइ}$।")],
          en: [
            p(
              "$CM = 80 - 50 = 30/\\text{unit} \\implies \\text{BEP} = \\frac{1,20,000}{30} = 4,000\\text{ units}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "bac-mgmt-core",
    code: "bac-mgmt-t8-entrepreneurship-business-plan-nepal-registration",
    titleNe: "नेपालमा उद्यमशीलता, Business Plan लेखन र कम्पनी/PAN दर्ता प्रक्रिया (OCR)",
    titleEn: "Entrepreneurship in Nepal: Lean Business Plan, Unit Economics & OCR Registration Basics",
    prefix: "Business 8: Business Plan & OCR Nepal",
    lessonNe: [
      p(
        "कुनै नयाँ व्यवसाय वा स्टार्टअप सुरु गर्न स्पष्ट **Business Plan (व्यावसायिक योजना)** र नेपालको कानुनी संरचना (**एकल स्वामित्व, साझेदारी वा प्राइभेट लिमिटेड — OCR**) अनुसार दर्ता र कर अनुपालन बुझ्नु अत्यावश्यक छ।",
      ),
      list([
        "**१. एकपृष्ठ Lean Business Plan का ५ स्तम्भ:** **(क) Problem & Solution**, **(ख) Target Customer (TAM/SAM/SOM)**, **(ग) Revenue Model & Unit Economics ($\\text{LTV} > 3 \\times \\text{CAC}$)**, **(घ) Marketing & Sales Channels**, र **(ङ) 12-Month Cash Flow Forecast**।",
        "**२. नेपालमा व्यवसाय दर्ताका प्रमुख रूप:** **Private Limited (Pvt. Ltd.)** = **Office of the Company Registrar (OCR)** मा दर्ता र **Limited Liability** (व्यक्तिगत सम्पत्ति सुरक्षित!); **Sole Proprietorship** = स्थानीय वडा/घरेलु कार्यालयमा छिटो दर्ता तर **Unlimited Liability**।",
        "**३. दर्ता पछिका अनिवार्य चरण:** **IRD (आन्तरिक राजस्व विभाग) बाट PAN / VAT** (वार्षिक कारोबार रु. ५० लाख वस्तुमा वा रु. ३० लाख सेवा–मिश्रितमा नाघे अनिवार्य VAT सीमा प्रचलित ऐन अनुसार जाँच्ने), स्थानीय वडा व्यवसाय दर्ता र वार्षिक लेखापरीक्षण (**Audit**)।",
      ]),
    ],
    lessonEn: [
      p(
        "**Why Incorporate as a Pvt. Ltd. (OCR Nepal) for Growth Ventures:**\n1. **Limited Liability Shield:** Shareholders risk only their invested capital rather than personal family land/savings.\n2. **Separate Legal Entity & Equity Split:** Easily issue shares among $2+$ co-founders (with vesting!), raise angel/seed investment, and bid for institutional/government B2B contracts.\n3. **Rule of Unit Economics:** Before scaling ads, verify **Customer Lifetime Value ($\\text{LTV}$) $\\ge 3\\times$ Customer Acquisition Cost ($\\text{CAC}$)**!",
      ),
      callout(
        "warning",
        "**Always Match Accounting Compliance:** Under Nepal Company Act 2063, even a zero-revenue registered Pvt. Ltd. company must submit annual AGM minutes and audited financial filings with **OCR** and annual tax returns with **IRD** to avoid accumulating late penalties!",
      ),
    ],
    noteNe: [
      p(
        "**Limited Liability (सीमित दायित्व):** Private Limited कम्पनी घाटामा गएर बन्द हुँदासमेत लगानीकर्ताको व्यक्तिगत घर–जग्गा नखोसिएर कम्पनीमा हालेको पुँजी बराबर मात्र दायित्व रहन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Start small with **Problem Validation** (talk to $20$ paying buyers and ship a Minimum Viable Product) before spending savings on office decor or heavy inventory.",
      ),
    ],
    exampleNe: [
      p(
        "३ जना विश्वविद्यालयका साथी मिलेर EdTech स्टार्टअप खोल्न र बाह्य लगानी भित्र्याउन नेपालमा कुन व्यावसायिक स्वरूप छान्नु उपयुक्त हुन्छ ?",
      ),
      step(
        1,
        "**Private Limited Company (कम्पनी रजिष्ट्रार कार्यालय — OCR मार्फत दर्ता)**, किनकि यसले सीमित दायित्व, सेयर बाँडफाँट र लगानी भित्र्याउने कानुनी आधार दिन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "An online course costs Rs. $300$ in Facebook ads per paying learner (**CAC**) and brings Rs. $1,200$ net contribution (**LTV**). What is the **LTV:CAC ratio**?",
      ),
      step(1, "$1,200 / 300 = \\mathbf{4 : 1}$ (healthy unit economics above the $3:1$ benchmark!)."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "नेपालमा एकभन्दा बढी साझेदारहरूले **सीमित दायित्व (Limited Liability)** र सेयर स्वामित्वसहित व्यावसायिक कम्पनी दर्ता गर्न मुख्यतया कुन कार्यालयमा आवेदन दिन्छन् ?",
        ),
      ],
      en: [
        p(
          "Which government office registers a **Private Limited (Pvt. Ltd.)** company with limited liability and share ownership in Nepal?",
        ),
      ],
      options: [
        opt("a", "कम्पनी रजिष्ट्रारको कार्यालय (OCR)", "Office of the Company Registrar (OCR)"),
        opt("b", "यातायात व्यवस्था कार्यालय (DOTM)", "Department of Transport Management (DOTM)"),
        opt("c", "नेपाल दूरसञ्चार प्राधिकरण (NTA)", "Nepal Telecommunications Authority (NTA)"),
        opt("d", "परराष्ट्र मन्त्रालय", "Ministry of Foreign Affairs"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "यातायात कार्यालयले सवारी दर्ता र चालक अनुमतिपत्र (License) जारी गर्छ।",
            en: "DOTM handles vehicles and driving licenses.",
          },
          c: { ne: "NTA ले टेलिकम र इन्टरनेट सेवा प्रदायक नियमन गर्छ।", en: "NTA regulates telecom and ISPs." },
          d: {
            ne: "परराष्ट्र मन्त्रालय कूटनीति र राहदानीसँग सम्बन्धित छ।",
            en: "MOFA manages foreign diplomacy and passports.",
          },
        }),
      },
    },
  },
];

export async function seedNeb11Wave13Topics(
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
    NEB11_WAVE13_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedNeb12Wave13Topics(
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
    NEB12_WAVE13_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedSeeWave13Topics(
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
    SEE_ECON_WAVE13_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedProgWave13Topics(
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
    PROG_WAVE13_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedBachelorWave13Topics(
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
    BACHELOR_WAVE13_TOPICS,
    stats,
    existingTitles,
  );
}

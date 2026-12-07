import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  type DigitalTopicSpec,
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
 * Wave 21 (Part A) — 4 SEE Grade 10 topics (Optional Economics Scarcity/Growth + Optional Maths Inverse Matrix/Identities).
 */
export const SEE_WAVE21_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "econ-01-basic-concepts",
    code: "see-econ-t2-scarcity-opportunity-cost-ppf-curve",
    titleNe: "SEE ऐच्छिक अर्थशास्त्र: दुर्लभता (Scarcity), छनोट, अवसर लागत (Opportunity Cost) र PPF",
    titleEn: "SEE Economics 2: Scarcity, Choice, Opportunity Cost & Production Possibility Frontier (PPF)",
    prefix: "SEE Economics 2: Scarcity, Opportunity Cost & PPF",
    lessonNe: [
      p(
        "मानिसका आवश्यकताहरू **असीमित (Unlimited)** छन् तर तिनलाई पूरा गर्ने साधन (**Resources — समय, पैसा, जमिन, पूँजी**) **सीमित (Scarce)** भएकाले वैकल्पिक प्रयोगमध्ये उत्तम रोज्नु (**Choice**) पर्छ — यही आर्थिक समस्याको जननी हो!",
      ),
      m("\\text{Opportunity Cost} = \\text{Value of the Next-Best Alternative Foregone}"),
      table(
        ["अर्थशास्त्रको आधारभूत अवधारणा", "परिभाषा (सरल शब्दमा)", "नेपाली विद्यार्थी उदाहरण"],
        [
          [
            "**१. Scarcity (दुर्लभता)**",
            "शून्य मूल्यमा मागभन्दा आपूर्ति कम हुनु (सापेक्षित अभाव)",
            "सीमित ८ घण्टा अध्ययन समयमा ५ विषय पढ्नुपर्ने अवस्था",
          ],
          [
            "**२. Opportunity Cost (अवसर लागत)**",
            "एउटा विकल्प रोज्दा त्याग्नु परेको **सबैभन्दा उत्तम दोस्रो विकल्प** को मूल्य",
            "कम्पनीमा मासिक रु. ३०,००० जागिर छोडेर कलेज पढ्दाको रु. ३०,००० अवसर लागत",
          ],
          [
            "**३. PPF / PPC वक्र**",
            "उपलब्ध स्रोत र प्रविधिबाट उत्पादित २ वस्तुका **अधिकतम सम्भावित जोडी** देखाउने वक्र",
            "वक्र **भित्र** को बिन्दु = स्रोतको अप्रयोग (Inefficiency); **बाहिर** = असम्भव (Unattainable)",
          ],
          [
            "**४. Positive vs Normative**",
            "**Positive** = तथ्य जाँच गर्न मिल्ने (*'के छ?'*); **Normative** = मूल्य/सल्लाह (*'के हुनुपर्छ?'*)",
            "*'बेरोजगारी ७% छ'* (Positive) vs *'सरकारले तलब बढाउनुपर्छ'* (Normative)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Economics begins with a universal tension: **unlimited human wants** vs **scarce, multi-use resources**. Making any **choice** therefore creates an **Opportunity Cost**—visualized cleanly along a concave **Production Possibility Frontier (PPF / PPC)**.",
      ),
      m(
        "\\text{MRT}_{XY} = \\left|\\frac{\\Delta Y}{\\Delta X}\\right| = \\text{Marginal Opportunity Cost along PPF}",
      ),
      table(
        ["Concept / Curve Point", "Exact Economic Meaning", "Why PPF Shifts Outward"],
        [
          [
            "**Point ON the PPF**",
            "Full & efficient employment of all resources",
            "Raising output of Good X requires cutting Good Y",
          ],
          [
            "**Point INSIDE the PPF**",
            "Unemployment or inefficient resource waste",
            "Economy can boost BOTH goods simultaneously at zero opportunity cost",
          ],
          [
            "**Point OUTSIDE the PPF**",
            "Unattainable today without growth",
            "Shifts outward via **new technology, skilled labour, or capital accumulation**",
          ],
          [
            "**Concave (Bowed-Out) Shape**",
            "Increasing Opportunity Cost ($MRT$ rises)",
            "Resources aren't equally productive in both industries",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**'सबै त्यागिएका विकल्पको जोड' होइन — केवल 'सबैभन्दा उत्तम दोस्रो विकल्प'!**\nअवसर लागत निकाल्दा यदि विद्यार्थीले रु. ४०,००० वा रु. २८,००० तलब पाइने दुई जागिर छाडेर पढे भने अवसर लागत दुवैको जोड (६८,०००) होइन, केवल **उत्कृष्ट दोस्रो विकल्प रु. ४०,०००** मात्र हो!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Adam Smith (1776) vs Lionel Robbins (1932):**\nAdam Smith defined Economics as the **Science of Wealth**, Alfred Marshall centered it on **Material Welfare**, and **Lionel Robbins** established the modern definition centered on **Scarcity & Choice**!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** एउटा कृषि फार्मले उपलब्ध सिँचाइ र मजदुरबाट या त **१०० क्विन्टल धान** (र ० गहुँ), या **८० क्विन्टल धान र ३० क्विन्टल गहुँ** उत्पादन गर्न सक्छ। ३० क्विन्टल गहुँ उत्पादनको अवसर लागत कति हो?",
      ),
      step(
        1,
        "३० क्विन्टल गहुँ बढाउन धान उत्पादन १०० बाट घटेर ८० भयो -> त्यागिएको धान $= 100 - 80 = \\mathbf{20\\text{ क्विन्टल}}$।",
      ),
      step(2, "प्रति क्विन्टल गहुँको औसत अवसर लागत $= 20 / 30 \\approx \\mathbf{0.67\\text{ क्विन्टल धान}}$।"),
    ],
    exampleEn: [
      p(
        "**Problem:** Moving from combination $A(120\\text{ tractors}, 0\\text{ buses})$ to $B(105\\text{ tractors}, 5\\text{ buses})$ on a PPF curve — compute the **opportunity cost per bus**.",
      ),
      step(1, "Total tractors foregone $= 120 - 105 = 15\\text{ tractors}$ to gain $5\\text{ buses}$."),
      step(
        2,
        "Opportunity cost per additional bus $= \\frac{15}{5} = \\mathbf{3\\text{ tractors per bus}}$.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "उत्पादन सम्भावना वक्र (**PPF / PPC**) भन्दा **ठिक भित्र (Inside the Curve)** रहेको बिन्दुले देशको कुन आर्थिक अवस्थालाई दर्शाउँछ?",
        ),
      ],
      en: [
        p(
          "What economic situation does a point located strictly **inside (below)** the **Production Possibility Frontier (PPF)** represent?",
        ),
      ],
      options: [
        opt(
          "A",
          "स्रोतहरूको अपूर्ण प्रयोग वा बेरोजगारी (Inefficiency / Underemployment)",
          "Unemployment or inefficient underutilization of available resources",
        ),
        opt("B", "असम्भव र पहुँचबाहिरको अत्यधिक उत्पादन", "An unattainable output beyond existing technology"),
        opt("C", "शतप्रतिशत पूर्ण दक्षता र शून्य बेरोजगारी", "100% productive efficiency with zero idle resources"),
        opt(
          "D",
          "मुद्रास्फीति शून्य भएको र उत्पादन अनन्त भएको अवस्था",
          "Zero inflation with infinite production capacity",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "पहुँचबाहिर (Unattainable) बिन्दु PPF वक्रभन्दा **बाहिर (माथि दायाँ)** हुन्छ।",
            en: "Unattainable points lie strictly *outside* (to the top-right of) the PPF.",
          },
          C: {
            ne: "पूर्ण दक्षता वक्रको **लाइनमाथि (On the PPF curve)** मात्र हुन्छ।",
            en: "Full productive efficiency occurs only *on* the frontier boundary.",
          },
          D: {
            ne: "PPF ले वास्तविक वस्तु उत्पादन क्षमता र अवसर लागत देखाउँछ, अनन्त उत्पादन होइन।",
            en: "Resources are always finite, so output is never infinite.",
          },
        }),
      },
    },
  },
  {
    parentCode: "econ-04-development",
    code: "see-econ-t3-hdi-poverty-line-sustainable-growth-nepal",
    titleNe: "SEE ऐच्छिक अर्थशास्त्र: मानव विकास सूचकाङ्क (HDI), गरिबीको रेखामूनि र आर्थिक वृद्धि vs विकास",
    titleEn: "SEE Economics 3: Economic Growth vs Development, HDI Dimensions & Poverty Alleviation in Nepal",
    prefix: "SEE Economics 3: HDI, Poverty & Economic Growth",
    lessonNe: [
      p(
        "धेरै विद्यार्थीले **आर्थिक वृद्धि (Economic Growth)** र **आर्थिक विकास (Economic Development)** लाई एउटै ठान्छन्! तर वास्तविक GDP बढ्नु मात्र *वृद्धि* हो; जब त्यससँगै **स्वास्थ्य, शिक्षा, रोजगारी र आय समानता** पनि सुध्रिन्छ, तब मात्र त्यो *आर्थिक विकास* कहलिन्छ — जसलाई **UNDP को HDI (Human Development Index)** ले नाप्छ!",
      ),
      table(
        ["अवधारणा", "मुख्य सूचक / मापन आधार", "परीक्षा तुलना"],
        [
          [
            "**Growth vs Development**",
            "Growth = **परिमाणात्मक (GDP % वृद्धि)**; Development = **गुणात्मक + परिमाणात्मक** जीवनस्तर सुधार",
            "विकास बिना वृद्धि सम्भव छ, तर दीर्घकालीन दिगो विकासका लागि वृद्धि + न्याय चाहिन्छ",
          ],
          [
            "**HDI (Human Development Index)**",
            "**३ आयाम:** १) **स्वास्थ्य** (औसत आयु — Life Expectancy), २) **शिक्षा** (औसत/अपेक्षित विद्यालय वर्ष), ३) **आय** (GNI per capita PPP)",
            "HDI मान सधैँ **$0$ देखि $1$** बीच हुन्छ (**Mahbub ul Haq** र **Amartya Sen** द्वारा विकसित)",
          ],
          [
            "**निरपेक्ष vs सापेक्ष गरिबी**",
            "**Absolute Poverty** = न्यूनतम आधारभूत आवश्यकता (खाना, बास, शिक्षा) नपुग्नु; **Relative** = समाजको धनी वर्गसँग आय असमानता",
            "नेपालमा गरिबी घटाउन शिक्षा, कृषि आधुनिकीकरण र विप्रेषण/रोजगारी लगानी महत्त्वपूर्ण छ",
          ],
        ],
      ),
      m(
        "\\text{HDI} = \\left(I_{\\text{Health}} \\times I_{\\text{Education}} \\times I_{\\text{Income}}\\right)^{1/3}, \\qquad 0 \\le \\text{HDI} \\le 1",
      ),
    ],
    lessonEn: [
      p(
        "**Economic Growth** is a quantitative rise in real output (Real GDP), whereas **Economic Development** represents holistic structural transformation raising living standards, health, literacy, and equity—measured globally by UNDP's **Human Development Index (HDI)**.",
      ),
      table(
        ["HDI Component / Indicator", "How UNDP Measures It", "Significance"],
        [
          [
            "**1. Long & Healthy Life**",
            "Life Expectancy at Birth (years)",
            "Captures sanitation, nutrition & public healthcare",
          ],
          [
            "**2. Knowledge / Education**",
            "Mean Years of Schooling + Expected Years of Schooling",
            "Measures human capital foundation",
          ],
          [
            "**3. Decent Standard of Living**",
            "GNI per capita (PPP $US$)",
            "Adjusted via logarithm so extreme luxury doesn't skew progress",
          ],
          [
            "**PQLI vs HDI**",
            "PQLI (Morris) uses Infant Mortality + Life Expectancy + Literacy ($0$–$100$); HDI uses $0$–$1$ + Income",
            "High-frequency SEE & Loksewa MCQ pair!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**HDI मा ३ आयाम — स्वास्थ्य, शिक्षा र जीवनस्तर (सधैँ याद राख्ने ३ शब्द!):**\nसंयुक्त राष्ट्रसंघीय विकास कार्यक्रम (**UNDP**) ले **सन् १९९०** देखि प्रकाशित गर्दै आएको HDI मा **१) औसत आयु, २) शिक्षा, ३) प्रतिव्यक्ति कुल राष्ट्रिय आय** पर्दछन्; यसमा *सैन्य खर्च वा कारखाना संख्या* प्रत्यक्ष सिधै राखिँदैन!",
      ),
    ],
    noteEn: [
      callout(
        "note",
        "**HDI Scale Intuition:**\nBecause HDI takes the **geometric mean** of three normalized $[0, 1]$ indices, a country cannot hide terrible schooling behind booming oil/mineral GNI—all three pillars must advance together.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** यदि देश A को GDP वार्षिक ८% ले बढे पनि अधिकांश आय १० धनी परिवारमा सीमित छ र साक्षरता तथा अस्पताल सुविधा बढेनन् भने यहाँ के भयो?",
      ),
      step(
        1,
        "देश A मा **आर्थिक वृद्धि (Economic Growth)** त भयो, तर व्यापक जीवनस्तर सुधार नभएकोले **आर्थिक विकास (Economic Development)** र **HDI सुधार** पर्याप्त भएन।",
      ),
    ],
    exampleEn: [
      p(
        "**Calculation:** Compute a simplified geometric HDI given normalized dimension scores: $I_{\\text{Health}} = 0.72$, $I_{\\text{Edu}} = 0.60$, $I_{\\text{Inc}} = 0.64$.",
      ),
      step(1, "Multiply: $0.72 \\times 0.60 \\times 0.64 = 0.27648$."),
      step(2, "Cube root: $(0.27648)^{1/3} \\approx \\mathbf{0.651}$ (Medium Human Development tier)."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "**UNDP** द्वारा प्रकाशित गरिने **मानव विकास सूचकाङ्क (HDI — Human Development Index)** गणना गर्दा तलकामध्ये कुन ३ प्रमुख आयाम समावेश गरिन्छन्?",
        ),
      ],
      en: [
        p(
          "Which three core dimensions are used by **UNDP** to compute a nation's **Human Development Index (HDI)**?",
        ),
      ],
      options: [
        opt(
          "A",
          "स्वास्थ्य (औसत आयु), शिक्षा (विद्यालय वर्ष) र सभ्य जीवनस्तर (प्रतिव्यक्ति GNI आय)",
          "Health (Life Expectancy), Education (Years of Schooling), and Standard of Living (GNI per capita PPP)",
        ),
        opt("B", "सैन्य बजेट, सुन सञ्चिति र सडकको कुल लम्बाइ", "Defense budget, gold reserves, and highway length"),
        opt(
          "C",
          "कुल जनसंख्या, भूभाग क्षेत्रफल र हिमालहरूको उचाइ",
          "Total population, land area, and mountain elevation",
        ),
        opt(
          "D",
          "सेयर बजार सूचकाङ्क, पर्यटक आगमन र विदेशी ऋण मात्र",
          "Stock index level, tourist arrivals, and external debt only",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "सैन्य खर्च र सुन सञ्चिति मानव कल्याणका प्रत्यक्ष HDI सूचक होइनन्।",
            en: "Military spending and gold reserves are excluded from HDI.",
          },
          C: {
            ne: "जनसंख्या र भूभागको आकार भौतिक विशेषता हुन्, मानव विकास मापन होइनन्।",
            en: "Geography and population size do not measure human well-being.",
          },
          D: {
            ne: "HDI को तीन स्तम्भ ठीक स्वास्थ्य, शिक्षा र प्रतिव्यक्ति आय (PPP) मात्र हुन्।",
            en: "Stock indices and debt are not UNDP HDI dimensions.",
          },
        }),
      },
    },
  },
  {
    parentCode: "optm-03-matrix",
    code: "see-optm-t3-matrix-inverse-cramers-rule-2x2-solver",
    titleNe: "SEE ऐच्छिक गणित: 2x2 Matrix Inverse, Adjoint र Cramer's Rule बाट समीकरण हल",
    titleEn:
      "SEE Optional Maths 3: 2x2 Matrix Inverse, Determinants & Solving Linear Systems via Cramer's Rule",
    prefix: "SEE Opt Math 3: 2x2 Matrix Inverse & Cramer's Rule",
    lessonNe: [
      p(
        "SEE ऐच्छिक गणित (Optional Mathematics) मा ४ अङ्क र ५ अङ्कको पक्का आउने प्रश्न **Matrix Method ($X = A^{-1}B$)** वा **Cramer's Rule** बाट दुई-चरीय युगपत् समीकरण ($a_1x+b_1y=c_1,\\ a_2x+b_2y=c_2$) हल गर्नु हो!",
      ),
      m(
        "A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\implies |A| = ad - bc, \\qquad A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}",
      ),
      table(
        ["विधि", "मुख्य सूत्र", "शर्त र सावधानी"],
        [
          [
            "**१. Matrix Inverse अस्तित्व**",
            "$A$ को **Singular Matrix** भएमा $|A| = 0$ -> $A^{-1}$ हुँदैन!",
            "सधैँ पहिले **$|A| = ad - bc \\neq 0$** प्रमाणित गरेर मात्र Inverse निकाल्नुहोस्",
          ],
          [
            "**२. $2\\times 2$ Adjoint सर्टकट**",
            "Main Diagonal ($a \\leftrightarrow d$) **साट्नुहोस्**, Off-diagonal ($b, c$) को **चिह्न बदल्नुहोस् ($-b, -c$)**",
            "चिह्न बदल्दा दोहोरो `-(-)` सधैँ `+` बन्ने कुरा ध्यान दिनुहोस्!",
          ],
          [
            "**३. Matrix समीकरण हल**",
            "$AX = B \\implies X = A^{-1}B$ (क्रम **अगाडि $A^{-1}$** नै राख्नुपर्छ!)",
            "कहिल्यै $B A^{-1}$ नलेख्नुहोस् — Matrix गुणन क्रम-विनिमेय ($AB \\neq BA$) हुँदैन!",
          ],
          [
            "**४. Cramer's Rule**",
            "$x = \\frac{D_x}{D}, \\quad y = \\frac{D_y}{D}$ जहाँ $D = \\begin{vmatrix} a_1 & b_1 \\\\ a_2 & b_2 \\end{vmatrix}$",
            "$D_x$ निकाल्दा पहिलो स्तम्भमा अचर $(c_1, c_2)$ राखिन्छ",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Solving 2-variable linear systems by **Matrix Inversion ($X = A^{-1}B$)** or **Cramer's Rule ($x = D_x/D, y = D_y/D$)** is a guaranteed high-score problem in SEE Optional Mathematics.",
      ),
      m(
        "D = \\begin{vmatrix} a_1 & b_1 \\\\ a_2 & b_2 \\end{vmatrix}, \\qquad D_x = \\begin{vmatrix} c_1 & b_1 \\\\ c_2 & b_2 \\end{vmatrix}, \\qquad D_y = \\begin{vmatrix} a_1 & c_1 \\\\ a_2 & c_2 \\end{vmatrix}",
      ),
      table(
        ["Step in Matrix Method", "What You Compute", "Common Exam Error"],
        [
          [
            "**1. Rewrite in Standard Form**",
            "Align variables on left and constants on right: $AX = B$",
            "Forgetting to move $+c$ to the RHS before building $B$",
          ],
          [
            "**2. Check Non-Singularity**",
            "Compute $|A| = ad - bc \\neq 0$",
            "Trying to divide by zero when lines are parallel ($|A| = 0$)",
          ],
          [
            "**3. Multiply $A^{-1}B$**",
            "Row of $A^{-1}$ dot Column $B$, THEN divide each entry by $|A|$",
            "Computing $B A^{-1}$ (dimension error!) or losing a minus sign in $\\text{adj}(A)$",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**SEE परीक्षामा उत्तर १००% पक्का जाँच्ने १०-सेकेन्ड तरिका:**\nतपाईंको निस्केको $(x, y)$ मान दुवै समीकरणमा राखी LHS = RHS मिल्यो कि मिलेन जाँच्नुहोस् — मिलेन भने $|A| = ad - bc$ वा Adjoint को चिह्न तुरुन्तै सच्याउन पाइन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "**Always Keep Constants on RHS ($ax + by = c$) Before Writing $D_x$!**\nIf the problem states $2x - 3y - 7 = 0$, rewrite as $2x - 3y = +7$ FIRST so $c_1 = +7$, NOT $-7$!",
      ),
    ],
    exampleNe: [
      p("**उदाहरण (Cramer's Rule र Inverse दुवै):** हल गर्नुहोस्: $3x + 2y = 12$ र $2x - y = 1$।"),
      step(
        1,
        "$D = \\begin{vmatrix} 3 & 2 \\\\ 2 & -1 \\end{vmatrix} = (3)(-1) - (2)(2) = -3 - 4 = \\mathbf{-7} \\neq 0$।",
      ),
      step(
        2,
        "$D_x = \\begin{vmatrix} 12 & 2 \\\\ 1 & -1 \\end{vmatrix} = -12 - 2 = \\mathbf{-14}$; अनि $D_y = \\begin{vmatrix} 3 & 12 \\\\ 2 & 1 \\end{vmatrix} = 3 - 24 = \\mathbf{-21}$।",
      ),
      step(
        3,
        "$x = \\frac{-14}{-7} = \\mathbf{2}$, $y = \\frac{-21}{-7} = \\mathbf{3}$ (जाँच: $3(2)+2(3)=12$ र $2(2)-3=1$ मिल्यो!)।",
      ),
    ],
    exampleEn: [
      p(
        "**Worked Inverse Check:** Find $A^{-1}$ for $A = \\begin{pmatrix} 5 & 2 \\\\ 2 & 1 \\end{pmatrix}$ and verify $A A^{-1} = I$.",
      ),
      step(1, "Determinant $|A| = (5)(1) - (2)(2) = 5 - 4 = 1$."),
      step(
        2,
        "Swap diagonal (`1` and `5`) and negate off-diagonal (`-2` and `-2`): $A^{-1} = \\begin{pmatrix} 1 & -2 \\\\ -2 & 5 \\end{pmatrix}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "Cramer's Rule वा Matrix Method प्रयोग गरी युगपत् समीकरण **$4x + y = 11$** र **$2x - y = 7$** हल गर्दा **$x$** को मान कति आउँछ?",
        ),
      ],
      en: [
        p(
          "Solve the system **$4x + y = 11$** and **$2x - y = 7$** using Cramer's Rule or Matrix Inversion. What is the value of **$x$**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 3,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$D = (4)(-1) - (1)(2) = -6$ र $D_x = (11)(-1) - (1)(7) = -18 \\implies x = \\frac{-18}{-6} = \\mathbf{3}$ (र $y = -1$)।",
            ),
          ],
          en: [
            p(
              "$D = (4)(-1) - (1)(2) = -6$ and $D_x = (11)(-1) - (1)(7) = -18 \\implies x = \\frac{-18}{-6} = \\mathbf{3}$ (with $y = -1$).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "optm-05-trigonometry",
    code: "see-optm-t4-submultiple-angles-conditional-identities",
    titleNe: "SEE ऐच्छिक गणित: Submultiple Angles (A/2, A/3) र त्रिभुजका Conditional Trig Identities",
    titleEn: "SEE Optional Maths 4: Submultiple Angles (A/2, A/3) & Conditional Triangle Identities",
    prefix: "SEE Opt Math 4: Submultiple Angles & Identities",
    lessonNe: [
      p(
        "SEE ऐच्छिक गणितको त्रिकोणमिति खण्डमा Multiple Angles ($2A, 3A$) कै ठीक आधा रूप **Submultiple Angles ($A/2, A/3$)** र **$A + B + C = 180^\\circ$ ($\\pi$)** दिइएको त्रिभुजको **Conditional Trigonometric Identities** बाट नियमित लामा प्रमाण र समीकरण आउँछन्!",
      ),
      m(
        "1 + \\cos A = 2\\cos^2\\frac{A}{2}, \\qquad 1 - \\cos A = 2\\sin^2\\frac{A}{2}, \\qquad \\sin A = \\frac{2\\tan(A/2)}{1 + \\tan^2(A/2)}",
      ),
      table(
        ["Submultiple / Conditional सूत्र", "Exact Expression", "प्रमाणमा कहिले प्रयोग गर्ने?"],
        [
          [
            "**1. Golden Half-Angle Squares**",
            "$1 + \\cos A = 2\\cos^2\\frac{A}{2}$, $\\quad 1 - \\cos A = 2\\sin^2\\frac{A}{2}$",
            "`\\frac{1-\\cos A}{\\sin A} = \\tan(A/2)` प्रमाणित गर्न!",
          ],
          [
            "**2. Submultiple $\\sin A, \\cos A$**",
            "$\\sin A = 2\\sin\\frac{A}{2}\\cos\\frac{A}{2}$; $\\quad \\cos A = \\cos^2\\frac{A}{2} - \\sin^2\\frac{A}{2}$",
            "अंश–हर काटेर $A/2$ मा बदल्न",
          ],
          [
            "**3. Triangle Shift ($A+B+C=180^\\circ$)**",
            "$\\sin(A+B) = \\sin C$, $\\quad \\cos(A+B) = -\\cos C$",
            "Conditional Identities का हरेक Step १ र अन्तिम Step मा!",
          ],
          [
            "**4. Half-Angle Triangle (`90° - C/2`)**",
            "$\\sin\\frac{A+B}{2} = \\cos\\frac{C}{2}$, $\\quad \\cos\\frac{A+B}{2} = \\sin\\frac{C}{2}$",
            "जहाँ `sin A + sin B + sin C = 4 cos(A/2)cos(B/2)cos(C/2)` प्रमाणित गर्नुपर्छ",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Half-angle (**submultiple**) formulas mirror double-angle identities by replacing $\\theta$ with $A/2$, while **Conditional Identities ($A + B + C = 180^\\circ$)** transform sums of sines, cosines, or tangents inside any triangle into clean products.",
      ),
      m(
        "\\tan\\frac{A}{2} = \\frac{1 - \\cos A}{\\sin A} = \\frac{\\sin A}{1 + \\cos A}, \\qquad A+B+C=\\pi \\implies \\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C",
      ),
      table(
        ["Triangle Relation ($A+B+C=\\pi$)", "Reduced Single-Angle Equivalent", "Key Proof Usage"],
        [
          [
            "$\\sin(A + B)$ vs $\\cos(A + B)$",
            "$+\\sin C$ vs **$-\\cos C$**",
            "Notice cosine flips sign because $\\pi - C$ sits in Quadrant II!",
          ],
          [
            "$\\sin\\left(\\frac{A+B}{2}\\right)$ vs $\\cos\\left(\\frac{A+B}{2}\\right)$",
            "$+\\cos\\frac{C}{2}$ vs $+\\sin\\frac{C}{2}$",
            "Complementary $90^\\circ - C/2$ switches sin and cos cleanly",
          ],
          [
            "Triple-Submultiple ($A/3$)",
            "$\\sin A = 3\\sin\\frac{A}{3} - 4\\sin^3\\frac{A}{3}$",
            "Inverse triple-angle substitution",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**Conditional Identity को ३-चरण SEE ब्लुप्रिन्ट (कहिल्यै नबिर्सिने!):**\n१) पहिले **पहिलो दुई पद** मा **Sum-to-Product (`C-D formula`)** लगाउनुहोस् (`sin A + sin B = 2 sin((A+B)/2) cos((A-B)/2)`); २) त्यसपछि $(A+B)$ लाई **$180^\\circ - C$** राखी तेस्रो पद (जस्तै $\\sin C = 2\\sin(C/2)\\cos(C/2)$) बाट **Common Factor** बाहिर निकाल्नुहोस्; ३) भित्र बचेको $C/2$ लाई फेरि $\\frac{A+B}{2}$ मा बदलेर अर्को `C-D` लगाउनुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Quadrant Sign Trap on $\\cos(A + B)$:**\nIn a triangle, $A + B = 180^\\circ - C$ lies in **Quadrant II**, where $\\sin(180^\\circ - C) = +\\sin C$ stays positive, while **$\\cos(180^\\circ - C) = -\\cos C$** and **$\\tan(180^\\circ - C) = -\\tan C$** MUST pick up a minus sign!",
      ),
    ],
    exampleNe: [
      p("**प्रमाणित गर्नुहोस्:** $\\frac{1 - \\cos A + \\sin A}{1 + \\cos A + \\sin A} = \\tan\\frac{A}{2}$।"),
      step(
        1,
        "अंशमा $1 - \\cos A = 2\\sin^2(A/2)$ र $\\sin A = 2\\sin(A/2)\\cos(A/2)$ राख्दा -> Common: $2\\sin(A/2)\\left[\\sin\\frac{A}{2} + \\cos\\frac{A}{2}\\right]$।",
      ),
      step(
        2,
        "हरमा $1 + \\cos A = 2\\cos^2(A/2)$ राख्दा -> Common: $2\\cos(A/2)\\left[\\cos\\frac{A}{2} + \\sin\\frac{A}{2}\\right]$।",
      ),
      step(
        3,
        "समान कोष्ठक काटिँदा: $\\frac{2\\sin(A/2)}{2\\cos(A/2)} = \\mathbf{\\tan\\frac{A}{2}}$ (प्रमाणित)!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** In $\\triangle ABC$ ($A + B + C = 180^\\circ$), prove $\\tan A + \\tan B + \\tan C = \\tan A \\tan B \\tan C$.",
      ),
      step(
        1,
        "Start with $A + B = 180^\\circ - C$ and take $\\tan$ on both sides: $\\frac{\\tan A + \\tan B}{1 - \\tan A \\tan B} = -\\tan C$.",
      ),
      step(2, "Cross-multiply: $\\tan A + \\tan B = -\\tan C + \\tan A \\tan B \\tan C$."),
      step(3, "Move $-\\tan C$ to LHS: $\\tan A + \\tan B + \\tan C = \\mathbf{\\tan A \\tan B \\tan C}$."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "यदि $\\triangle ABC$ मा $A + B + C = 180^\\circ$ छ भने **$\\cos(A + B)$** को मान निम्नमध्ये कुनसँग बराबर हुन्छ?",
        ),
      ],
      en: [
        p("In any triangle $ABC$ where $A + B + C = 180^\\circ$, what does **$\\cos(A + B)$** simplify to?"),
      ],
      options: [
        opt("A", "$-\\cos C$", "$-\\cos C$"),
        opt("B", "$+\\cos C$", "$+\\cos C$"),
        opt("C", "$+\\sin C$", "$+\\sin C$"),
        opt("D", "$-\\sin C$", "$-\\sin C$"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "$180^\\circ - C$ दोस्रो चतुर्थांश (Quadrant II) मा पर्छ जहाँ Cosine **ऋणात्मक ($-ve$)** हुन्छ।",
            en: "$180^\\circ - C$ sits in Quadrant II where cosine is negative, so $-\\cos C$.",
          },
          C: {
            ne: "$180^\\circ$ सँग त्रिकोणमितीय अनुपात परिवर्तन हुँदैन (`cos` नै रहन्छ; $90^\\circ$ मा मात्र `sin` बन्छ)।",
            en: "$180^\\circ$ preserves `cos` (only $90^\\circ$ switches `cos` to `sin`).",
          },
          D: {
            ne: "$180^\\circ$ ले नाम नबदल्ने भएकाले `sin C` होइन `-cos C` हुन्छ।",
            en: "$\\cos(180^\\circ - C)$ keeps cosine, giving $-\\cos C$, not $-\\sin C$.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 21 (Part B) — 8 NEB Class 11 STEM topics (Physics Error/Relative Motion/Pulleys/Gravitation + Chemistry Gases/Equilibrium/Industrial/Alkenes).
 */
export const NEB11_WAVE21_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c11-phy-units-vectors",
    code: "c11-phy-t12-error-analysis-significant-figures-uncertainty",
    titleNe: "NEB कक्षा ११ भौतिकशास्त्र: त्रुटि विश्लेषण (Percentage Error), Significant Figures र Vernier",
    titleEn: "NEB Class 11 Physics 12: Error Propagation (% Uncertainty), Significant Figures & Precision",
    prefix: "NEB 11 Physics 12: Error Analysis & Sig Figs",
    lessonNe: [
      p(
        "प्रयोगशाला र प्रवेश परीक्षा (IOE/CEE) दुवैमा बारम्बार आउने विषय **Percentage Error Propagation** हो! सूत्रमा भएका राशिहरू गुणन/भाग हुँदा निरपेक्ष त्रुटि होइन, **सापेक्ष/प्रतिशत त्रुटिहरू सधैँ जोडिन्छन् (भलै भाग नै किन नहोस्!)** र घात (Power) ले गुणन हुन्छ!",
      ),
      m(
        "Z = \\frac{A^p B^q}{C^r} \\implies \\%\\Delta Z_{\\max} = p(\\%\\Delta A) + q(\\%\\Delta B) + r(\\%\\Delta C)",
      ),
      table(
        ["मापन नियम", "गणितीय/प्रयोगशाला नियम", "सटीक उदाहरण"],
        [
          [
            "**1. Addition/Subtraction ($Z = A \\pm B$)**",
            "निरपेक्ष त्रुटि **जोडिन्छ**: $\\Delta Z = \\Delta A + \\Delta B$",
            "$(5.0 \\pm 0.2) - (2.0 \\pm 0.1) = \\mathbf{3.0 \\pm 0.3}$ (`0.2 - 0.1` होइन!)",
          ],
          [
            "**2. Multiply/Divide/Powers**",
            "प्रतिशत त्रुटि घातले गुणन गरी **सबै जोडिन्छ**",
            "$K = \\frac{1}{2}mv^2$: $\\%\\Delta K = \\%\\Delta m + 2(\\%\\Delta v)$",
          ],
          [
            "**3. Significant Figures (Sig Figs)**",
            "Leading zeros (`0.0045` = **2** sig figs) गनिँदैन; Trailing zeros दशमलवपछि (`2.400` = **4**) गनिन्छ",
            "$6.022 \\times 10^{23}$ मा **4** sig figs",
          ],
          [
            "**4. Accuracy vs Precision**",
            "**Accuracy** = वास्तविक मान नजिक हुनु; **Precision** = मापन दोहोरिँदा सँगै र साना इकाइमा हुनु",
            "सानो Least Count (जस्तै Screw Gauge `0.01 mm`) ले उच्च Precision दिन्छ",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "In **NEB Class 11 Physics** and IOE/CEE entrance numericals, errors **ALWAYS add up** in worst-case maximum uncertainty—even when dividing or subtracting two measured quantities! Powers act directly as percentage multipliers.",
      ),
      m(
        "X = \\frac{a^2 b^3}{c\\sqrt{d}} \\implies \\frac{\\Delta X}{X} = 2\\frac{\\Delta a}{a} + 3\\frac{\\Delta b}{b} + 1\\frac{\\Delta c}{c} + \\frac{1}{2}\\frac{\\Delta d}{d}",
      ),
      table(
        ["Rule Category", "Exact Handling", "Exam Benchmark"],
        [
          [
            "**Difference ($L_2 - L_1$)**",
            "Subtract values, **ADD** absolute errors ($\\pm(\\Delta L_1 + \\Delta L_2)$)",
            "$(10.5 \\pm 0.2) - (4.5 \\pm 0.1) = 6.0 \\pm 0.3$",
          ],
          [
            "**Power-Law % Error**",
            "Multiply each term's `%` error by absolute power and sum ALL terms",
            "Sphere Volume $V = \\frac{4}{3}\\pi r^3$: $\\%\\Delta V = 3(\\%\\Delta r)$ (ignore constants $\\frac{4}{3}\\pi$!)",
          ],
          [
            "**Sig Figs Counting**",
            "Zeroes between non-zeros count; trailing decimal zeroes count; leading zeroes DO NOT",
            "`0.05040` has **4** sig figs (`5, 0, 4, 0`)",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**प्रतिशत त्रुटि निकाल्दा संख्यात्मक अचर ($\\frac{1}{2}, \\frac{4}{3}\\pi, g$) र Minus चिह्न ध्यान दिनुहोस्:**\nसूत्रमा भएका शुद्ध अङ्क (जस्तै $\\frac{4}{3}\\pi$) को त्रुटि **शून्य** हुन्छ; अनि हर (Denominator) मा भएको राशिको त्रुटि कहिल्यै घटाउनु हुँदैन — **त्रुटि सधैँ थपिन्छ (`+`)**!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Simple Pendulum $g = \\frac{4\\pi^2 L}{T^2}$ Trap:**\nBecause $T$ appears **squared in the denominator**, a $2\\%$ error in measuring time period $T$ contributes **$2 \\times 2\\% = 4\\%$** error to $g$, added on top of $\\%\\Delta L$!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** एउटा भौतिक राशि $P = \\frac{a^3 b^2}{\\sqrt{c}\\,d}$ छ। यदि $a, b, c, d$ को मापनमा त्रुटि क्रमशः $1\\%, 2\\%, 4\\%, 2\\%$ छ भने $P$ मा अधिकतम प्रतिशत त्रुटि कति हुन्छ?",
      ),
      step(1, "$\\sqrt{c} = c^{1/2}$ र $d = d^1$ मा घात हेर्दा सबै घात क्रमशः $3, 2, 1/2, 1$ हुन्।"),
      step(
        2,
        "सबै प्रतिशत त्रुटि जोड्दा: $\\%\\Delta P = 3(1\\%) + 2(2\\%) + \\frac{1}{2}(4\\%) + 1(2\\%) = 3\\% + 4\\% + 2\\% + 2\\% = \\mathbf{11\\%}$।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Radius of a sphere is measured with a **$2\\%$ uncertainty**. What is the maximum percentage uncertainty in its **volume** $V = \\frac{4}{3}\\pi r^3$?",
      ),
      step(1, "Constants $\\frac{4}{3}\\pi$ carry $0\\%$ error, and exponent on $r$ is $3$."),
      step(2, "Maximum $\\%\\Delta V = 3 \\times \\%\\Delta r = 3 \\times 2\\% = \\mathbf{6\\%}$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एउटा तारको प्रतिरोध सूत्र $R = \\frac{V}{I}$ मा भोल्टेज ($V$) को प्रतिशत त्रुटि **$3\\%$** र करेन्ट ($I$) को प्रतिशत त्रुटि **$2\\%$** छ भने प्रतिरोध $R$ मा हुने अधिकतम प्रतिशत त्रुटि (% मा) कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "Given Ohm's Law $R = \\frac{V}{I}$, if the percentage uncertainty in measuring voltage $V$ is **$3\\%$** and current $I$ is **$2\\%$**, what is the maximum percentage uncertainty in resistance $R$ (in %)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 5,
        tolerance: 0,
        unit: "%",
        explanation: {
          ne: [
            p(
              "भाग गर्दा पनि अधिकतम प्रतिशत त्रुटि **जोडिन्छ**: $\\%\\Delta R_{\\max} = \\%\\Delta V + \\%\\Delta I = 3\\% + 2\\% = \\mathbf{5\\%}$।",
            ),
          ],
          en: [
            p(
              "Uncertainties add even in division: $\\%\\Delta R_{\\max} = \\%\\Delta V + \\%\\Delta I = 3\\% + 2\\% = \\mathbf{5\\%}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-phy-kinematics",
    code: "c11-phy-t13-relative-velocity-rain-boat-v-t-graphs",
    titleNe: "NEB कक्षा ११ भौतिकशास्त्र: सापेक्षिक वेग (Rain-Umbrella / River-Boat) र v-t ग्राफ",
    titleEn: "NEB Class 11 Physics 13: Relative Velocity (River-Boat & Rain-Man) and Motion Graphs",
    prefix: "NEB 11 Physics 13: Relative Velocity & v-t Graphs",
    lessonNe: [
      p(
        "हावामा पानी ठाडो पर्दा हिँडिरहेको मानिसलाई पानी **छड्के** आएको जस्तो देखिनु र बगिरहेको खोलामा **न्यूनतम समय** वा **न्यूनतम दूरी** मा डुङ्गा तार्नु **Relative Velocity ($\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$)** का प्रसिद्ध NEB तथा IOE समस्या हुन्!",
      ),
      m(
        "\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B, \\qquad t_{\\min} = \\frac{d}{v_b}\\ (\\text{cross } \\perp \\text{ river}), \\qquad \\sin\\theta = \\frac{v_r}{v_b}\\ (\\text{shortest path})",
      ),
      table(
        ["समस्याको प्रकार", "सही सूत्र / कोण दिशा", "मुख्य भौतिक निष्कर्ष"],
        [
          [
            "**1. Rain–Umbrella Problem**",
            "$\\vec{v}_{r,m} = \\vec{v}_r - \\vec{v}_m$; $\\tan\\theta = \\frac{v_m}{v_r}$ (ऊर्ध्व/Vertical सँग)",
            "छाता सधैँ **$\\vec{v}_{r,m}$ को ठिक विपरीत** (जता जाँदै छ त्यतैतिर झुकाएर) ओढिन्छ!",
          ],
          [
            "**2. River–Boat: Shortest Time**",
            "डुङ्गा नदीको धारासँग **ठीक $90^\\circ$** मा चलाउनुपर्छ; $t_{\\min} = \\frac{d}{v_b}$",
            "तर धारा कारण डुङ्गा तलतिर बग्छ ($\\text{Drift } x = v_r \\cdot t_{\\min}$)!",
          ],
          [
            "**3. River–Boat: Shortest Path ($0$ Drift)**",
            "धाराको विपरीत कोण $\\theta$ मा चलाउनुहोस् जहाँ $v_b \\sin\\theta = v_r$ ($v_b > v_r$ आवश्यक!)",
            "प्रभावी गति $\\sqrt{v_b^2 - v_r^2}$ र समय $t = \\frac{d}{\\sqrt{v_b^2 - v_r^2}}$",
          ],
          [
            "**4. Motion Graphs ($v$–$t$ & $x$–$t$)**",
            "$v$–$t$ ग्राफको **Slope = Acceleration ($a$)** र **Area = Displacement ($\\Delta x$)**",
            "Distance = Area को निरपेक्ष मान ($|A_1| + |A_2|$)",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Relative Velocity** analyzes motion as seen from a moving reference frame: **$\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$**. Two classic scenarios dominate Grade 11 NEB & IOE exams: tilting an umbrella against vertical rain and steering a boat across a flowing river.",
      ),
      m(
        "\\text{Shortest Time: } t_{\\min} = \\frac{w}{v_b}, \\qquad \\text{Shortest Path (Zero Drift): } \\sin\\theta = \\frac{v_r}{v_b},\\quad t = \\frac{w}{\\sqrt{v_b^2 - v_r^2}}",
      ),
      table(
        ["Problem Type", "Key Vector Equation", "Practical Distinction"],
        [
          [
            "**Rain Falling Vertically**",
            "$\\vec{v}_{rm} = \\vec{v}_r + (-\\vec{v}_m) \\implies \\tan\\theta = \\frac{v_m}{v_r}$ from vertical",
            "Tilt umbrella forward along walking direction",
          ],
          [
            "**Boat: Cross in Minimum Time**",
            "Aim strictly perpendicular to bank ($\\theta = 0^\\circ$): time ignores river speed $v_r$!",
            "Downstream drift $= v_r \\cdot (w / v_b)$",
          ],
          [
            "**$x$–$t$ vs $v$–$t$ Graphs**",
            "Slope of $x$–$t$ = velocity; Slope of $v$–$t$ = acceleration; Area under $v$–$t$ = displacement",
            "Zero slope on $v$–$t$ means constant velocity, NOT stationary unless $v=0$!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**न्यूनतम समय ($t_{\\min}$) मा खोला तर्न नदीको वेगले असर गर्दैन!**\nयदि नदीको चौडाइ $w = 100\\text{ m}$ र स्थिर पानीमा पौडीबाजको गति $v_b = 5\\text{ m/s}$ छ भने नदी जतिसुकै छिटो बगे पनि पार गर्ने न्यूनतम समय $t_{\\min} = \\frac{100}{5} = \\mathbf{20\\text{ s}}$ नै रहन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "**Displacement vs Distance Under a $v$–$t$ Curve:**\nAreas **below** the time axis represent backward motion (`negative displacement`). Add algebraically for **Displacement** ($A_{\\text{top}} - A_{\\text{bottom}}$), and add absolute values ($A_{\\text{top}} + A_{\\text{bottom}}$) for total **Distance**!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** $400\\text{ m}$ चौडा नदी $3\\text{ m/s}$ गतिमा बगिरहेको छ। स्थिर पानीमा $5\\text{ m/s}$ गति भएको डुङ्गालाई ठिक विपरीत बिन्दु (Shortest Path, $0$ Drift) मा पुग्न कति समय लाग्छ?",
      ),
      step(
        1,
        "लम्बाइ/धारा रद्द गर्न डुङ्गा ढल्काउने घटक $v_b \\sin\\theta = v_r = 3\\text{ m/s}$ -> प्रवाहित दिशापार गर्ने गति $v_{\\perp} = \\sqrt{5^2 - 3^2} = \\mathbf{4\\text{ m/s}}$।",
      ),
      step(
        2,
        "समय $t = \\frac{d}{v_{\\perp}} = \\frac{400}{4} = \\mathbf{100\\text{ seconds}}$ (न्यूनतम समय चाहिँ $400/5 = 80\\text{ s}$ हुन्थ्यो!)।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Rain falls vertically at $10\\text{ m/s}$ while a cyclist rides east at $10\\text{ m/s}$. At what angle to the vertical should she tilt her umbrella?",
      ),
      step(
        1,
        "Relative velocity components: $v_m = 10\\text{ m/s}$ horizontal, $v_r = 10\\text{ m/s}$ vertical.",
      ),
      step(
        2,
        "$\\tan\\theta = \\frac{v_m}{v_r} = \\frac{10}{10} = 1 \\implies \\theta = \\mathbf{45^\\circ}$ tilted forward toward the east.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एक **$300\\text{ m}$** चौडा नदी **$4\\text{ m/s}$** गतिमा पूर्वतिर बगिरहेको छ। स्थिर पानीमा **$6\\text{ m/s}$** गति भएको डुङ्गालाई **न्यूनतम समय (Minimum Time)** मा पार गर्न कति सेकेन्ड लाग्छ?",
        ),
      ],
      en: [
        p(
          "A **$300\\text{ m}$** wide river flows east at **$4\\text{ m/s}$**. A boat whose speed in still water is **$6\\text{ m/s}$** crosses in the **minimum possible time**. How many seconds does it take?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 50,
        tolerance: 0,
        unit: "s",
        explanation: {
          ne: [
            p(
              "न्यूनतम समयका लागि डुङ्गा नदीसँग $90^\\circ$ मा चलाउनुपर्छ: $t_{\\min} = \\frac{w}{v_b} = \\frac{300}{6} = \\mathbf{50\\text{ s}}$ (नदीको $4\\text{ m/s}$ गतिले Drift मात्र गराउँछ, पार गर्ने समय बदल्दैन)।",
            ),
          ],
          en: [
            p(
              "For minimum crossing time, steer straight across perpendicular to the bank: $t_{\\min} = \\frac{300}{6} = \\mathbf{50\\text{ s}}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-phy-dynamics",
    code: "c11-phy-t14-pulley-tension-apparent-weight-inclined-plane",
    titleNe: "NEB कक्षा ११ भौतिकशास्त्र: घिर्नी–तनाव (Pulley Tension), लिफ्टमा आभासी तौल र झुकेको सतह",
    titleEn: "NEB Class 11 Physics 14: Atwood Pulley Tension, Elevator Apparent Weight & Inclined Planes",
    prefix: "NEB 11 Physics 14: Pulleys, Lifts & Inclines",
    lessonNe: [
      p(
        "न्युटनको दोस्रो नियम ($\\sum F = ma$) को वास्तविक प्रयोग **Free-Body Diagram (FBD)** बनाएर हल गरिने ३ क्लासिक प्रणालीमा देखिन्छ: **१) Atwood Machine (घिर्नी र दुई तौल), २) त्वरित लिफ्ट (Elevator Apparent Weight), र ३) घर्षणयुक्त झुकेको समतल (Rough Inclined Plane)**!",
      ),
      m(
        "a = \\frac{F_{\\text{net}}}{M_{\\text{total}}}, \\qquad a_{\\text{Atwood}} = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)g, \\qquad T = \\frac{2m_1 m_2}{m_1 + m_2}g",
      ),
      table(
        ["प्रणाली / अवस्था", "प्रमुख सूत्र", "अतिरिक्त परीक्षा ज्ञान"],
        [
          [
            "**1. Atwood Pulley ($m_1 > m_2$)**",
            "$a = \\frac{m_1 - m_2}{m_1 + m_2}g$; $\\ T = \\frac{2 m_1 m_2}{m_1 + m_2}g$",
            "घिर्नीको हुकमा लाग्ने कुल बल $= \\mathbf{2T}$",
          ],
          [
            "**2. लिफ्ट माथि/तल जाँदा ($N$)**",
            "माथि त्वरण $a$: $N = m(g + a)$ (**भारी महसुस!**); तल त्वरण $a$: $N = m(g - a)$ (**हल्का!**)",
            "डोरी चुँडिए (**Free Fall**, $a = g$) -> $N = \\mathbf{0}$ (**Weightlessness**)!",
          ],
          [
            "**3. Smooth Inclined Plane ($\\theta$)**",
            "तलतिर तान्ने गुरुत्व घटक $= \\mathbf{mg\\sin\\theta}$; सतहमा Normal $= \\mathbf{mg\\cos\\theta}$",
            "त्वरण $a = g\\sin\\theta$ (द्रव्यमानमा निर्भर हुँदैन!)",
          ],
          [
            "**4. Rough Inclined Plane**",
            "घर्षण बल $f_k = \\mu_k N = \\mu_k mg\\cos\\theta$",
            "तल सर्दा $a = g(\\sin\\theta - \\mu_k\\cos\\theta)$",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Applying Newton's Second Law ($\\sum \\vec{F} = m\\vec{a}$) cleanly via **Free-Body Diagrams** unlocks **Connected Masses over Pulleys (Atwood Machine)**, **Elevator Apparent Weight**, and **Inclined Plane Motion**—backbone topics of Class 11 Dynamics.",
      ),
      m(
        "N_{\\text{lift up}} = m(g + a), \\qquad N_{\\text{lift down}} = m(g - a), \\qquad a_{\\text{rough incline}} = g(\\sin\\theta - \\mu_k \\cos\\theta)",
      ),
      table(
        ["System", "Acceleration & Tension / Reaction", "Intuition Check"],
        [
          [
            "**Atwood Machine**",
            "$a = \\frac{m_1 - m_2}{m_1 + m_2}g,\\quad T = \\frac{2 m_1 m_2}{m_1 + m_2}g$",
            "If $m_1 = m_2$, $a = 0$ and $T = mg$",
          ],
          [
            "**Horizontal Table + Hanging Mass**",
            "Frictionless: $a = \\frac{m_2 g}{m_1 + m_2},\\quad T = \\frac{m_1 m_2 g}{m_1 + m_2}$",
            "Tension pulls table block $m_1$ with $T = m_1 a$",
          ],
          [
            "**Constant-Speed Lift**",
            "$a = 0 \\implies N = mg$ (both going UP or DOWN at steady speed!)",
            "Direction of motion doesn't alter weight—ONLY **acceleration direction** does!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**लिफ्ट 'माथि जाँदैछ' भन्दैमा सधैँ तौल बढ्दैन!**\nयदि लिफ्ट माथितिर गइरहेको छ तर **रोकिनको लागि मन्दन (Decelerating / slowing down)** भइरहेको छ भने त्वरण **तलतिर** हुन्छ — तसर्थ त्यस बेला **$N = m(g - a)$** भएर तौल घट्छ! सधैँ वेग होइन **Acceleration को दिशा** हेर्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Zero-Error Incline Components Check:**\nThink $\\theta \\to 0^\\circ$ (flat floor): $\\sin 0^\\circ = 0$ (zero slide force along floor) and $\\cos 0^\\circ = 1$ (full $N = mg$). That guarantees **parallel = $mg\\sin\\theta$** and **perpendicular = $mg\\cos\\theta$** every single time!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** एउटा घर्षणरहित घिर्नीको डोरीको दुई छेउमा **$6\\text{ kg}$** र **$4\\text{ kg}$** का पिण्ड झुन्ड्याइएका छन् ($g = 10\\text{ m/s}^2$)। त्वरण $a$ र डोरीमा तनाव $T$ निकाल्नुहोस्।",
      ),
      step(
        1,
        "त्वरण $a = \\frac{m_1 - m_2}{m_1 + m_2}g = \\frac{6 - 4}{6 + 4} \\times 10 = \\frac{2}{10} \\times 10 = \\mathbf{2\\text{ m/s}^2}$।",
      ),
      step(
        2,
        "तनाव $T = \\frac{2 m_1 m_2}{m_1 + m_2}g = \\frac{2(6)(4)}{10} \\times 10 = \\mathbf{48\\text{ N}}$। (जाँच: $6g - T = 60 - 48 = 12 = 6a$ र $T - 4g = 48 - 40 = 8 = 4a$!)",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** A **$70\\text{ kg}$** passenger rides in an elevator accelerating **upward at $2\\text{ m/s}^2$** ($g = 10\\text{ m/s}^2$). What does the floor scale read?",
      ),
      step(1, "Upward acceleration increases floor normal reaction: $N = m(g + a)$."),
      step(
        2,
        "$N = 70(10 + 2) = 70 \\times 12 = \\mathbf{840\\text{ N}}$ (equivalent to $84\\text{ kg}$ scale reading).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "**$60\\text{ kg}$** तौल भएको विद्यार्थी एउटा लिफ्टमा उभिएको छ। यदि लिफ्ट **$2\\text{ m/s}^2$ को त्वरणले तलतिर** झर्न थाल्यो भने ($g = 10\\text{ m/s}^2$) तराजुले देखाउने आभासी तौल (Apparent Weight, $\\text{N}$ मा) कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "A **$60\\text{ kg}$** student stands on a scale inside an elevator accelerating **downward at $2\\text{ m/s}^2$** ($g = 10\\text{ m/s}^2$). What is the scale reading (apparent weight in **Newtons**)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 480,
        tolerance: 0,
        unit: "N",
        explanation: {
          ne: [p("तलतिर त्वरण हुँदा $N = m(g - a) = 60(10 - 2) = 60 \\times 8 = \\mathbf{480\\text{ N}}$।")],
          en: [
            p(
              "Downward acceleration reduces normal reaction: $N = m(g - a) = 60(10 - 2) = \\mathbf{480\\text{ N}}$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-phy-work-energy",
    code: "c11-phy-t15-banking-of-roads-conical-pendulum-gravitation",
    titleNe: "NEB कक्षा ११ भौतिकशास्त्र: सडकको Banking, Conical Pendulum, गुरुत्वाकर्षण र Escape Velocity",
    titleEn: "NEB Class 11 Physics 15: Banking of Roads, Vertical Circles & Orbital/Escape Velocity",
    prefix: "NEB 11 Physics 15: Road Banking & Gravitation",
    lessonNe: [
      p(
        "वृत्ताकार घुम्तीमा गाडी नचिप्लियोस् भनी बाहिरी किनारा थोरै उठाउने प्रविधि **Banking of Roads** हो! त्यस्तै आकाशीय पिण्डका लागि न्युटनको गुरुत्वाकर्षण नियम, **गहिराइ र उचाइअनुसार $g$ को परिवर्तन**, तथा **Orbital ($v_o$) र Escape Velocity ($v_e$)** परीक्षाका मुख्य विषय हुन्।",
      ),
      m(
        "\\tan\\theta = \\frac{v^2}{rg}, \\qquad g' = \\frac{g}{(1 + h/R)^2}\\ (\\approx g(1 - \\frac{2h}{R})), \\qquad v_e = \\sqrt{2gR} = \\sqrt{2}\\,v_o",
      ),
      table(
        ["अवधारणा", "सटीक सूत्र", "प्रमुख परीक्षा बुँदा"],
        [
          [
            "**1. Ideal Banked Road (No Friction)**",
            "$\\tan\\theta = \\frac{v^2}{rg} \\implies v = \\sqrt{rg\\tan\\theta}$",
            "घर्षण सहित अधिकतम सुरक्षित गति: $v_{\\max} = \\sqrt{rg\\left(\\frac{\\mu + \\tan\\theta}{1 - \\mu\\tan\\theta}\\right)}$",
          ],
          [
            "**2. Vertical Circular Loop**",
            "शीर्ष बिन्दुमा न्यूनतम गति $v_{\\text{top}} = \\sqrt{gR}$; तल न्यूनतम $v_{\\text{bottom}} = \\sqrt{5gR}$",
            "डोरीमा तनाव अन्तर $T_{\\text{bottom}} - T_{\\text{top}} = \\mathbf{6mg}$ (सधैँ!)",
          ],
          [
            "**3. Variation of $g$ (Depth $d$)**",
            "$g_{\\text{depth}} = g\\left(1 - \\frac{d}{R}\\right)$",
            "पृथ्वीको **केन्द्रमा ($d = R$) $g = \\mathbf{0}$** (तर भार $m$ शून्य हुँदैन!)",
          ],
          [
            "**4. Escape vs Orbital Velocity**",
            "$v_o = \\sqrt{\\frac{GM}{R}} = \\sqrt{gR} \\approx 7.9\\text{ km/s}$; $v_e = \\sqrt{2gR} \\approx \\mathbf{11.2\\text{ km/s}}$",
            "$v_e$ प्रक्षेपित वस्तुको द्रव्यमान $m$ र प्रक्षेपण कोणमा **निर्भर हुँदैन!**",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Centripetal dynamics governs highway safety (**Banking of Curved Roads** & **Conical Pendulums**) and spaceflight (**Variation of $g$ with Altitude/Depth**, **Kepler's Laws $T^2 \\propto r^3$**, **Orbital Velocity**, and **Escape Velocity**).",
      ),
      m(
        "\\tan\\theta = \\frac{v^2}{rg}, \\qquad v_{\\text{bottom, min}} = \\sqrt{5gR}, \\qquad v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}\\,v_o",
      ),
      table(
        ["Law / System", "Key Formula", "Must-Know Entrance Fact"],
        [
          [
            "**Height $h$ vs Depth $d$ ($g' = g/2$)**",
            "$g_h = g(1 - 2h/R)$ (small $h$); $g_d = g(1 - d/R)$",
            "A small drop in $g$ occurs **twice as fast going UP** ($h$) as going DOWN ($d = 2h$)!",
          ],
          [
            "**Vertical Circle Tension Jump**",
            "$T_{\\text{bottom}} - T_{\\text{top}} = 6mg$",
            "Independent of initial launch speed $v$ once loop is completed!",
          ],
          [
            "**Kepler's 3rd Law**",
            "$T^2 = \\frac{4\\pi^2}{GM} r^3$",
            "Geostationary satellite: $T = 24\\text{ hrs}$ above equator at $h \\approx 36,000\\text{ km}$",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**Escape Velocity को अद्भुत निष्कर्ष:**\nरकेट **१० kg** को होस् वा **१०,००० kg** को, पृथ्वीबाट सधैँका लागि पलायन हुन चाहिने न्यूनतम गति **$v_e = \\sqrt{2gR} \\approx 11.2\\text{ km/s}$** नै हो — यो पिण्डमा होइन, **ग्रहको $G, M, R$** मा मात्र निर्भर गर्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Percentage Drop in $g$ at Small Height vs Depth:**\nAt $1\\%$ of Earth's radius above ground ($h = 0.01R$), $g$ drops by **$2\\%$**; at depth $d = 0.01R$ underground, $g$ drops by only **$1\\%$**!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** $40\\text{ m}$ अर्धव्यास भएको घर्षणरहित घुम्तीमा $20\\text{ m/s}$ गतिमा गाडी सुरक्षित मोडाउन सडक कति कोण ($\\tan\\theta$) ले ढल्काउनुपर्छ ($g = 10\\text{ m/s}^2$)?",
      ),
      step(
        1,
        "Banking सूत्र: $\\tan\\theta = \\frac{v^2}{rg} = \\frac{20^2}{40 \\times 10} = \\frac{400}{400} = \\mathbf{1}$।",
      ),
      step(
        2,
        "$\\tan\\theta = 1 \\implies \\theta = \\mathbf{45^\\circ}$ (वास्तविक राजमार्गमा $\\mu$ मद्दतले सानो कोण मात्र राखिन्छ)!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** An asteroid orbits a planet with $v_o = 6\\text{ km/s}$. What extra speed factor turns its circular orbit into an **escape trajectory**?",
      ),
      step(1, "Use $v_e = \\sqrt{2}\\,v_o = 1.414 \\times 6 \\approx 8.485\\text{ km/s}$."),
      step(
        2,
        "That requires increasing speed by $(\\sqrt{2} - 1) \\times 100\\% \\approx \\mathbf{41.4\\%}$ (and kinetic energy by $100\\%$).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि एउटा **Orbital** उपग्रह पृथ्वीको सतह नजिक **$8\\text{ km/s}$** गतिमा घुमिरहेको छ भने पृथ्वीको **Escape Velocity** ($v_e = \\sqrt{2}\\,v_o$, $\\sqrt{2} \\approx 1.41$) लगभग कति $\\text{km/s}$ हुन्छ? (नजिकको पूर्णांकमा दिनुहोस्; $8 \\times 1.41 \\approx 11.28$)",
        ),
      ],
      en: [
        p(
          "If a low-Earth satellite orbits at **$v_o = 8\\text{ km/s}$**, calculate Earth's **Escape Velocity** in $\\text{km/s}$ rounded to **1 decimal place** (use $\\sqrt{2} = 1.40$ -> $8 \\times 1.4 = 11.2$).",
        ),
      ],
      answer: {
        type: "numeric",
        value: 11.2,
        tolerance: 0.2,
        unit: "km/s",
        explanation: {
          ne: [
            p(
              "$v_e = \\sqrt{2}\\,v_o \\approx 1.414 \\times 8 \\approx \\mathbf{11.2\\text{–}11.3\\text{ km/s}}$।",
            ),
          ],
          en: [p("$v_e = \\sqrt{2}\\,v_o = 1.4 \\times 8 = \\mathbf{11.2\\text{ km/s}}$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-che-stoichiometry",
    code: "c11-che-t12-dalton-partial-pressure-graham-diffusion-vanderwaals",
    titleNe: "NEB कक्षा ११ रसायन: Dalton को आंशिक चाप, Graham को विसरण नियम र Van der Waals ग्यास",
    titleEn: "NEB Class 11 Chemistry 12: Dalton's Partial Pressures, Graham's Diffusion & Real Gases",
    prefix: "NEB 11 Chemistry 12: Dalton, Graham & Real Gases",
    lessonNe: [
      p(
        "आदर्श ग्यास समीकरण ($PV = nRT$) ले कम चाप र उच्च तापक्रममा मात्र सही काम गर्छ! ग्यासको मिश्रणको कुल चाप नाप्न **Dalton's Law**, चुहावट/विसरण गति तुलना गर्न **Graham's Law of Diffusion**, र वास्तविक ग्यासको विचलन सुधार्न **Van der Waals Equation** प्रयोग गरिन्छ।",
      ),
      m(
        "P_i = X_i P_{\\text{total}}, \\qquad \\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}} = \\sqrt{\\frac{d_2}{d_1}}, \\qquad \\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT",
      ),
      table(
        ["ग्यास नियम / अचर", "भौतिक अर्थ", "प्रमुख परीक्षा बुँदा"],
        [
          [
            "**1. Dalton's Law of Partial Pressures**",
            "आपसमा प्रतिक्रिया **नगर्ने** ग्यास मिश्रणको कुल चाप = व्यक्तिगत आंशिक चापको योग",
            "**Dry Gas** को चाप $= P_{\\text{moist}} - \\text{Aqueous Tension}$ (पानीमाथि जम्मा गर्दा!)",
          ],
          [
            "**2. Graham's Law ($r \\propto 1/\\sqrt{M}$)**",
            "हल्का ग्यास (कम $M$) **छिटो विसरण (Diffuse)** हुन्छ",
            "$\\text{H}_2\\ (M=2)$ ग्यास $\\text{O}_2\\ (M=32)$ भन्दा $\\sqrt{32/2} = \\mathbf{4\\text{ गुणा छिटो}}$ फैलिन्छ!",
          ],
          [
            "**3. Compressibility Factor ($Z$)**",
            "$Z = \\frac{PV}{nRT}$ ($Z = 1$ Ideal; $Z < 1$ आकर्षण बल प्रभावी; $Z > 1$ विकर्षण)",
            "उच्च तापक्रम + न्यून चापमा वास्तविक ग्यास Ideal जस्तै व्यवहार गर्छ",
          ],
          [
            "**4. Van der Waals '$a$' & '$b$'**",
            "**'$a$'** = अन्तर–आणविक **आकर्षण बल** (Liquefaction सहजता); **'$b$'** = ग्यास अणुले ओगटेको आयतन ($4 \\times V_{\\text{molecule}}$)",
            "जति ठूलो **$a$** ($\\text{NH}_3, \\text{CO}_2$), ग्यास त्यति सजिलै तरल (**Liquefy**) बन्छ!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "While **Ideal Gas Theory** assumes point molecules with zero intermolecular attraction, **real gas engineering** relies on **Dalton's Law** (partial pressure $= X_i P_{\\text{tot}}$), **Graham's Diffusion Law** (lighter gases effuse faster via $1/\\sqrt{M}$), and **Van der Waals' correction factors $a$ and $b$**.",
      ),
      m(
        "P_{\\text{dry}} = P_{\\text{collected}} - P_{\\text{water vapor}}, \\qquad r = \\frac{\\text{Volume effused}}{\\text{time}} \\propto \\frac{1}{\\sqrt{M}}",
      ),
      table(
        ["Real Gas Concept", "Formula / Sign", "Exam Distinction"],
        [
          [
            "**Hydrogen ($\\text{H}_2$) & Helium ($\\text{He}$)**",
            "At 298 K, $Z > 1$ across pressures ($a$ is tiny, $b$ dominates)",
            "Hardest gases to liquefy (very low critical temperature $T_c$)",
          ],
          [
            "**Liquefaction Order (`a`)**",
            "Polar / H-bonded gases (`NH3`, `SO2`, `CO2`) carry larger **$a$**",
            "Higher $a \\implies$ easier liquefaction at lower pressure",
          ],
          [
            "**Time-vs-Rate Trap in Graham**",
            "Equal volumes take **LONGER** for heavier gases: $\\frac{t_1}{t_2} = \\sqrt{\\frac{M_1}{M_2}}$",
            "Be careful: Rate $r$ inverts $\\sqrt{M}$, while **time $t$ is directly proportional to $\\sqrt{M}$**!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Graham को नियममा Rate ($r$) र Time ($t$) उल्टो हुन्छन्!**\nसमान आयतन विसरण हुन लाग्ने समय $t \\propto \\frac{1}{r}$ भएकाले **$r_1/r_2 = \\sqrt{M_2/M_1}$** हुन्छ भने **$\\mathbf{t_1/t_2 = \\sqrt{M_1/M_2}}$** हुन्छ — भारी ग्यासलाई समय बढी लाग्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Dalton Trap — Reacting Gas Mixtures:**\nDo **NOT** sum partial pressures linearly if gases react chemically at that temperature (e.g., $\\text{NH}_3 + \\text{HCl} \\to \\text{NH}_4\\text{Cl(s)}$ or $\\text{NO} + \\text{O}_2$)! Dalton's Law applies strictly to **non-reacting mixtures**.",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** समान तापक्रम र चापमा मिथेन ($\\text{CH}_4, M=16$) र सल्फर डाइअक्साइड ($\\text{SO}_2, M=64$) को विसरण गति ($r_{\\text{CH}_4} : r_{\\text{SO}_2}$) अनुपात निकाल्नुहोस्।",
      ),
      step(
        1,
        "Graham को सूत्र: $\\frac{r_{\\text{CH}_4}}{r_{\\text{SO}_2}} = \\sqrt{\\frac{M_{\\text{SO}_2}}{M_{\\text{CH}_4}}} = \\sqrt{\\frac{64}{16}} = \\sqrt{4} = \\mathbf{2 : 1}$।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** A vessel at $298\\text{ K}$ contains $2\\text{ mol}$ $\\text{N}_2$ and $3\\text{ mol}$ $\\text{O}_2$ at a total pressure of $10\\text{ atm}$. Find the partial pressure of $\\text{N}_2$.",
      ),
      step(1, "Mole fraction $X_{\\text{N}_2} = \\frac{2}{2 + 3} = \\frac{2}{5} = 0.4$."),
      step(
        2,
        "$P_{\\text{N}_2} = X_{\\text{N}_2} \\cdot P_{\\text{total}} = 0.4 \\times 10 = \\mathbf{4\\text{ atm}}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "समान तापक्रम र चापमा हाइड्रोजन ($\\text{H}_2,\\ M = 2\\text{ g/mol}$) र अक्सिजन ($\\text{O}_2,\\ M = 32\\text{ g/mol}$) ग्यासको विसरण गति तुलना गर्दा **हाइड्रोजन अक्सिजनभन्दा कति गुणा छिटो** विसरण हुन्छ?",
        ),
      ],
      en: [
        p(
          "At identical temperature and pressure, how many times faster does **Hydrogen ($\\text{H}_2, M=2$)** diffuse compared to **Oxygen ($\\text{O}_2, M=32$)**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 4,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$\\frac{r_{\\text{H}_2}}{r_{\\text{O}_2}} = \\sqrt{\\frac{M_{\\text{O}_2}}{M_{\\text{H}_2}}} = \\sqrt{\\frac{32}{2}} = \\sqrt{16} = \\mathbf{4\\text{ गुणा}}$।",
            ),
          ],
          en: [
            p(
              "$\\frac{r_{\\text{H}_2}}{r_{\\text{O}_2}} = \\sqrt{\\frac{32}{2}} = \\sqrt{16} = \\mathbf{4}$ times faster.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-che-periodic-redox",
    code: "c11-che-t13-le-chatelier-kp-kc-chemical-equilibrium",
    titleNe: "NEB कक्षा ११ रसायन: रासायनिक सन्तुलन, Kp vs Kc सम्बन्ध र Le Chatelier नियम",
    titleEn: "NEB Class 11 Chemistry 13: Chemical Equilibrium, Kp vs Kc Relation & Le Chatelier's Principle",
    prefix: "NEB 11 Chemistry 13: Kp/Kc & Le Chatelier",
    lessonNe: [
      p(
        "उभयगामी प्रतिक्रिया (Reversible Reaction) मा अगाडिको गति ($R_f$) र पछाडिको गति ($R_b$) बराबर हुँदा **Dynamic Chemical Equilibrium** स्थापित हुन्छ! उद्योगमा अधिकतम उत्पादन लिन **Le Chatelier's Principle** र **$K_p = K_c(RT)^{\\Delta n_g}$** सम्बन्ध अनिवार्य मानिन्छ।",
      ),
      m(
        "K_p = K_c (R T)^{\\Delta n_g}, \\qquad \\Delta n_g = (\\text{moles of gaseous products}) - (\\text{moles of gaseous reactants})",
      ),
      table(
        ["बाह्य परिवर्तन (Stress)", "सन्तुलन सर्ने दिशा (Le Chatelier)", "ध्यान दिनुपर्ने नियम"],
        [
          [
            "**1. Reactant वा Product मात्रा बदल्दा**",
            "थपिएको पदार्थ **खपत हुने** विपरीत दिशामा सर्छ",
            "**Pure Solid / Liquid** थप्दा वा झिक्दा $K_c$ वा सन्तुलन सर्दैन!",
          ],
          [
            "**2. चाप (Pressure) बढाउँदा**",
            "जता ग्यास अणुको संख्या (**$n_g$**) **कम** छ, त्यतै सर्छ",
            "यदि $\\Delta n_g = 0$ (जस्तै $\\text{H}_2 + \\text{I}_2 \\rightleftharpoons 2\\text{HI}$) भए **चापले कुनै असर गर्दैन!**",
          ],
          [
            "**3. तापक्रम (Temperature) बढाउँदा**",
            "**Endothermic ($\\Delta H > 0$)** दिशा (ताप सोस्ने) तर्फ सर्छ",
            "**केवल तापक्रमले मात्र $K_c$ / $K_p$ को संख्यात्मक मान बदल्छ!**",
          ],
          [
            "**4. Catalyst थप्दा**",
            "दुवै $R_f$ र $R_b$ बराबर बढाउँछ -> सन्तुलन **छिटो** आउँछ तर $K_c$ / उत्पादन % **बदलिँदैन**",
            "Activation energy घटाउँछ",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "At **Dynamic Equilibrium**, forward and reverse reaction rates equalize so concentrations stay constant. **Le Chatelier's Principle** predicts how concentration, pressure, and temperature shift yield—and **$K_p = K_c(RT)^{\\Delta n_g}$** converts pressure and molar constants.",
      ),
      m(
        "\\text{For } \\text{N}_{2(g)} + 3\\text{H}_{2(g)} \\rightleftharpoons 2\\text{NH}_{3(g)}:\\quad \\Delta n_g = 2 - (1 + 3) = -2 \\implies K_p = K_c (RT)^{-2}",
      ),
      table(
        ["Question Trap", "Exact Rule", "Why"],
        [
          [
            "**What changes numerical value of $K_c$?**",
            "**ONLY Temperature!**",
            "Concentration, pressure, or catalyst shift composition/speed, NOT the constant $K$ at fixed $T$",
          ],
          [
            "**Adding Inert Gas at Constant Volume**",
            "**No shift** in equilibrium",
            "Molar concentrations $[X] = n_X / V$ remain unchanged",
          ],
          [
            "**Solid in $\\Delta n_g$ Calculation**",
            "Exclude solids & liquids (`CaCO3(s) -> CaO(s) + CO2(g)` has $\\Delta n_g = +1$)",
            "Active mass / vapor contribution comes solely from gas species",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**उत्प्रेरक (Catalyst) र अक्रिय ग्यास (Inert Gas at constant $V$):**\nयी दुवैले **कहिल्यै सन्तुलनको स्थिति वा $K_p/K_c$ बदल्दैनन्**! केवल तापक्रम ($T$) परिवर्तन हुँदा मात्र $K_p$ र $K_c$ को मान परिवर्तित हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Instant Check on $K_p$ vs $K_c$:**\nWhen **$\\Delta n_g = 0$** (same gaseous moles on both sides, like $\\text{N}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{NO}$), $(RT)^0 = 1$, so **$K_p = K_c$** numerically!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** $\\text{PCl}_{5(g)} \\rightleftharpoons \\text{PCl}_{3(g)} + \\text{Cl}_{2(g)}$ ($\\Delta H > 0$) प्रतिक्रियामा चाप बढाउँदा र तापक्रम बढाउँदा सन्तुलन कता सर्छ, अनि $\\Delta n_g$ कति हुन्छ?",
      ),
      step(1, "$\\Delta n_g = (1 + 1) - 1 = \\mathbf{+1}$ -> तसर्थ $K_p = K_c(RT)^1$।"),
      step(2, "**चाप बढाउँदा:** ग्यास मोल कम भएको तर्फ (अर्थात् **Backward / बायाँपट्टि** जहाँ १ मोल छ) सर्छ।"),
      step(
        3,
        "**तापक्रम बढाउँदा:** प्रतिक्रिया Endothermic ($\\Delta H > 0$) भएकाले **Forward (दायाँपट्टि)** सर्छ र $\\text{PCl}_5$ विघटन बढ्छ!",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Given $\\text{CaCO}_{3(s)} \\rightleftharpoons \\text{CaO}_{(s)} + \\text{CO}_{2(g)}$, write the correct $K_c$ expression and find $\\Delta n_g$.",
      ),
      step(
        1,
        "Pure solids take unit activity ($1$), so **$K_c = [\\text{CO}_2]$** and **$K_p = P_{\\text{CO}_2}$**.",
      ),
      step(
        2,
        "Counting **only gaseous** species: $\\Delta n_g = 1 - 0 = \\mathbf{+1} \\implies K_p = K_c(RT)$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "अमोनिया उत्पादन प्रतिक्रिया $\\text{N}_{2(g)} + 3\\text{H}_{2(g)} \\rightleftharpoons 2\\text{NH}_{3(g)}$ को लागि $K_p = K_c(RT)^{\\Delta n_g}$ सूत्रमा **$\\Delta n_g$** को मान कति हुन्छ?",
        ),
      ],
      en: [
        p(
          "For the ammonia synthesis reaction $\\text{N}_{2(g)} + 3\\text{H}_{2(g)} \\rightleftharpoons 2\\text{NH}_{3(g)}$, what is the value of **$\\Delta n_g$** in $K_p = K_c(RT)^{\\Delta n_g}$?",
        ),
      ],
      answer: {
        type: "numeric",
        value: -2,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$\\Delta n_g = \\text{उत्पादन ग्यास मोल} - \\text{प्रतिकारक ग्यास मोल} = 2 - (1 + 3) = \\mathbf{-2}$।",
            ),
          ],
          en: [p("$\\Delta n_g = n_p - n_r = 2 - (1 + 3) = \\mathbf{-2}$.")],
        },
      },
    },
  },
  {
    parentCode: "c11-che-inorganic",
    code: "c11-che-t14-ammonia-haber-nitric-ostwald-contact-process",
    titleNe: "NEB कक्षा ११ रसायन: Haber (अमोनिया), Ostwald (नाइट्रिक अम्ल) र Contact Process (H2SO4)",
    titleEn: "NEB Class 11 Chemistry 14: Industrial Manufacturing — Haber, Ostwald & Contact Processes",
    prefix: "NEB 11 Chemistry 14: Haber, Ostwald & Contact",
    lessonNe: [
      p(
        "NEB कक्षा ११ अकार्बनिक रसायन (Applied Inorganic Chemistry) को ५ र ८ अङ्कको सबैभन्दा महत्त्वपूर्ण खण्ड रसायन उद्योगका ३ मुख्य प्रक्रिया — **Haber's Process ($\\text{NH}_3$)**, **Ostwald's Process ($\\text{HNO}_3$)**, र **Contact Process ($\\text{H}_2\\text{SO}_4$)** हुन् — जसको समीकरण, उत्प्रेरक र अनुकूल तापक्रम/चाप सधैँ सोधिन्छ!",
      ),
      table(
        ["औद्योगिक प्रक्रिया र उत्पादन", "मुख्य रासायनिक समीकरण", "उत्प्रेरक (Catalyst) र अवस्था"],
        [
          [
            "**1. Haber's Process** (Ammonia — $\\text{NH}_3$)",
            "$\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3,\\quad \\Delta H = -92\\text{ kJ}$",
            "**Finely divided Fe** + Promoter **Mo** (`Al2O3`/`K2O`), **450–500°C**, **200–900 atm**",
          ],
          [
            "**2. Ostwald's Process** (Nitric Acid — $\\text{HNO}_3$)",
            "$4\\text{NH}_3 + 5\\text{O}_2 \\to 4\\text{NO} + 6\\text{H}_2\\text{O} \\to \\text{NO}_2 \\to \\text{HNO}_3$",
            "**Platinum–Rhodium (Pt–Rh) Gauze**, **750–850°C**",
          ],
          [
            "**3. Contact Process** (Sulfuric Acid — $\\text{H}_2\\text{SO}_4$)",
            "$2\\text{SO}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{SO}_3$; $\\ \\text{SO}_3 + \\text{H}_2\\text{SO}_4 \\to \\mathbf{\\text{H}_2\\text{S}_2\\text{O}_7}$ (Oleum)",
            "**$\\text{V}_2\\text{O}_5$** (वा Pt — तर **$\\text{V}_2\\text{O}_5$** विषालु नहुने हुनाले उत्तम!), **450°C**, **2 atm**",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "Large-scale industrial syntheses apply kinetics and **Le Chatelier equilibrium optimization**. Mastering the **catalyst, promoter, optimum temperature/pressure, and key intermediate** for **Haber ($\\text{NH}_3$), Ostwald ($\\text{HNO}_3$), and Contact ($\\text{H}_2\\text{SO}_4$)** guarantees high NEB marks.",
      ),
      table(
        ["Process", "Target Acid / Chemical", "Catalyst & Crucial Engineering Reason"],
        [
          [
            "**Haber's Process**",
            "Liquid Ammonia ($\\text{NH}_3$)",
            "**Iron (Fe) catalyst + Molybdenum (Mo) promoter**; $450^\\circ\\text{C}$ avoids sluggish rate at cold $T$ while $200\\text{ atm}$ boosts yield",
          ],
          [
            "**Ostwald's Process**",
            "Nitric Acid ($\\text{HNO}_3$)",
            "**Pt–Rh gauze** oxidizes $\\text{NH}_3 \\to \\text{NO}$; excess air oxidizes $\\text{NO} \\to \\text{NO}_2$, absorbed in water",
          ],
          [
            "**Contact Process**",
            "Sulfuric Acid ($\\text{H}_2\\text{SO}_4$)",
            "**$\\text{V}_2\\text{O}_5$** resists arsenic poisoning unlike Pt; $\\text{SO}_3$ dissolves in conc. $\\text{H}_2\\text{SO}_4$ -> **Oleum ($\\text{H}_2\\text{S}_2\\text{O}_7$)**",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Contact Process मा $\\text{SO}_3$ लाई किन सीधै पानीमा नघुलाइन्छ?**\n$\\text{SO}_3 + \\text{H}_2\\text{O}$ अत्यन्त **Exothermic** हुनाले पानीमा मिसाउँदा **सल्फ्युरिक अम्लको बाक्लो कुहिरो (Acid Mist/Fog)** बनेर तैरिरहन्छ र तरल अम्ल जम्मा गर्न असम्भव हुन्छ! त्यसैले पहिले गाढा $\\text{H}_2\\text{SO}_4$ मा घोलेर **Oleum ($\\text{H}_2\\text{S}_2\\text{O}_7$)** बनाई अनि मात्र तनु गरिन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Why Does Haber Use $450^\\circ\\text{C}$ Despite Being Exothermic?**\nAlthough Le Chatelier favors very low temperature for $\\Delta H < 0$, reaction speed collapses near room temp—so **$450^\\circ\\text{C}$** with Iron catalyst achieves the optimal industrial balance of **rate + equilibrium yield**!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** युरिया मल उद्योगका लागि अमोनिया बनाउने **Haber Process** मा **Mo** को भूमिका के हो, र Contact Process मा Pt भन्दा **$\\text{V}_2\\text{O}_5$** किन रुचाइन्छ?",
      ),
      step(
        1,
        "Haber Process मा **Fe (फलाम)** मुख्य **Catalyst** हो भने **Mo (मोलिब्डेनम)** उत्प्रेरकको कार्यक्षमता बढाउने **Promoter** हो।",
      ),
      step(
        2,
        "Contact Process मा **$\\text{V}_2\\text{O}_5$ (Vanadium Pentoxide)** सस्तो छ र आर्सेनिक (Arsenic) अशुद्धिबाट **Catalyst Poisoning** हुँदैन।",
      ),
    ],
    exampleEn: [
      p(
        "**Equation Balance Check:** Write the reaction converting **Oleum** cleanly into pure **$98\\%$ Sulfuric Acid**.",
      ),
      step(
        1,
        "Absorb $\\text{SO}_3$ in conc. acid: $\\text{SO}_3 + \\text{H}_2\\text{SO}_4 \\to \\mathbf{\\text{H}_2\\text{S}_2\\text{O}_7\\ (\\text{Oleum})}$.",
      ),
      step(
        2,
        "Dilute carefully with calculated water: $\\text{H}_2\\text{S}_2\\text{O}_7 + \\text{H}_2\\text{O} \\to \\mathbf{2\\text{H}_2\\text{SO}_4}$.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "सल्फ्युरिक अम्ल ($\\text{H}_2\\text{SO}_4$) उत्पादन गर्ने **Contact Process** मा सल्फर डाइअक्साइड ($\\text{SO}_2$) लाई अक्सिकरण गरी $\\text{SO}_3$ बनाउन सबैभन्दा उपयुक्त औद्योगिक उत्प्रेरक (**Catalyst**) कुन हो?",
        ),
      ],
      en: [
        p(
          "In the industrial **Contact Process** for manufacturing sulfuric acid, which catalyst is preferred for oxidizing $\\text{SO}_2$ to $\\text{SO}_3$ because it resists poisoning and costs less?",
        ),
      ],
      options: [
        opt(
          "A",
          "भ्यानाडियम पेन्टाअक्साइड ($\\text{V}_2\\text{O}_5$)",
          "Vanadium pentoxide ($\\text{V}_2\\text{O}_5$)",
        ),
        opt(
          "B",
          "तातो फलाम र मोलिब्डेनम ($\\text{Fe} + \\text{Mo}$)",
          "Finely divided Iron with Molybdenum ($\\text{Fe} + \\text{Mo}$)",
        ),
        opt("C", "निर्जल $\\text{AlCl}_3$", "Anhydrous Aluminum chloride ($\\text{AlCl}_3$)"),
        opt("D", "जिङ्क अमलगम ($\\text{Zn-Hg}/\\text{HCl}$)", "Zinc amalgam ($\\text{Zn-Hg}/\\text{HCl}$)"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "$\\text{Fe} + \\text{Mo}$ अमोनिया बनाउने **Haber's Process** को उत्प्रेरक हो।",
            en: "$\\text{Fe} + \\text{Mo}$ is used in **Haber's Process** for ammonia.",
          },
          C: {
            ne: "निर्जल $\\text{AlCl}_3$ अर्ग्यानिक **Friedel–Crafts** प्रतिक्रियाको उत्प्रेरक हो।",
            en: "Anhydrous $\\text{AlCl}_3$ catalyzes Friedel–Crafts alkylation/acylation.",
          },
          D: {
            ne: "$\\text{Zn-Hg}/\\text{conc. HCl}$ **Clemmensen Reduction** को अभिकर्मक हो।",
            en: "$\\text{Zn-Hg}/\\text{HCl}$ is the Clemmensen reduction reagent.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-che-organic",
    code: "c11-che-t15-alkenes-markovnikov-peroxide-ozonolysis",
    titleNe: "NEB कक्षा ११ रसायन: Alkenes (Markovnikov नियम, Peroxide प्रभाव र Ozonolysis ट्रिक)",
    titleEn: "NEB Class 11 Chemistry 15: Alkene Electrophilic Addition, Markovnikov, Kharash & Ozonolysis",
    prefix: "NEB 11 Chemistry 15: Markovnikov & Ozonolysis",
    lessonNe: [
      p(
        "असंतृप्त हाइड्रोकार्बन **Alkenes ($\\text{C=C}$)** मा $\\pi$-बन्ड सजिलै टुटेर **Electrophilic Addition** हुन्छ — जसबाट परीक्षा र CEE मा लगातार आउने ३ नियम बन्छन्: **Markovnikov's Rule**, **Peroxide Effect (Kharash Effect)** र **Reductive Ozonolysis ($\\text{O}_3, \\text{Zn}/\\text{H}_2\\text{O}$)**!",
      ),
      table(
        ["अल्किन प्रतिक्रिया", "मुख्य नियम / उत्पादन", "सजिलो परीक्षा सर्टकट"],
        [
          [
            "**1. Markovnikov Rule ($\\text{HCl/HBr/HI}$)**",
            "असममित अल्किनमा ऋणात्मक भाग (**$\\text{Br}^-$**) **कम हाइड्रोजन** भएको द्वि-बन्ध कार्बनमा जोडिन्छ",
            "`CH3-CH=CH2 + HBr -> CH3-CH(Br)-CH3` (2-Bromopropane — **Stable $2^\\circ$ Carbocation** बाट!)",
          ],
          [
            "**2. Anti-Markovnikov / Peroxide Effect**",
            "केवल **`HBr + Peroxide (ROOR)`** मा मात्र उल्टो (**बढी H भएको** छेउमा $\\text{Br}$)",
            "`HCl` वा `HI` मा Peroxide ले काम **गर्दैन**! (केवल **HBr** मा मात्र!)",
          ],
          [
            "**3. Baeyer's Test (Cold dil. $\\text{KMnO}_4$)**",
            "बैजनी रङ हराएर **Vicinal Diol** (Glycol) बन्छ",
            "Alkanes र Alkenes छुट्ट्याउने मुख्य परीक्षण",
          ],
          [
            "**4. Ozonolysis ($\\text{O}_3,\\ \\text{Zn}/\\text{H}_2\\text{O}$)**",
            "$\\text{C=C}$ बन्ड बीचमा काटेर दुवैतिर **$=\\text{O}$** जोड्नुहोस्!",
            "`CH3-CH=CH2` -> **`CH3CHO` + `HCHO`**!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "The electron-rich $\\pi$-bond of **Alkenes** undergoes characteristic **Electrophilic Addition**, while **Reductive Ozonolysis** cleanly cleaves double bonds into aldehydes/ketones—allowing both synthesis and backward structure elucidation in NEB & CEE Medical Entrance.",
      ),
      table(
        ["Reaction", "Major Product Rule", "Critical Trap"],
        [
          [
            "**Markovnikov ($\\text{HX}$ addition)**",
            "Adds $\\text{H}^+$ first to form the **more stable carbocation** ($3^\\circ > 2^\\circ > 1^\\circ$)",
            "Propene + $\\text{HBr}$ -> **2-Bromopropane** (80–90% major product)",
          ],
          [
            "**Kharash / Peroxide Effect**",
            "Free-radical mechanism puts $\\text{Br}$ on the carbon with **MORE H atoms**",
            "Applies **STRICTLY to $\\text{HBr} + \\text{ROOR}$**—never to $\\text{HCl}$ or $\\text{HI}$!",
          ],
          [
            "**Reductive Ozonolysis**",
            "Break `=` bond cleanly and cap both ends with `=O`",
            "If product contains a Ketone (`RCOR`), that alkene carbon carried **two alkyl groups**!",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**Ozonolysis को १-सेकेन्ड कैँची ट्रिक (Reverse & Forward दुवैमा!):**\n१) **अल्किन -> उत्पादन:** डबल बन्ड (`=`) लाई कैँचीले काटी दुवै काटेको छेउमा एक–एक वटा **`O`** टाँसिदिनुहोस्! २) **उत्पादन -> अल्किन (Reverse):** दुवै Carbonyl समूह (`=O`) का अक्सिजन हटाई ती दुई कार्बनलाई **`C=C`** ले जोडिदिनुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "**Does `HCl + Peroxide` Give Anti-Markovnikov Product?**\n**NO!** Only **$\\text{HBr} + \\text{Peroxide}$** undergoes fast radical propagation; `HCl` and `HI` still yield the normal **Markovnikov** product even when peroxide is present!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** एउटा अल्किनको Reductive Ozonolysis बाट **Propanone ($\\text{CH}_3\\text{COCH}_3$)** र **Ethanal ($\\text{CH}_3\\text{CHO}$)** मात्र बन्यो। मूल अल्किन पत्ता लगाउनुहोस्।",
      ),
      step(
        1,
        "उत्पादनहरू आमनेसामने राख्नुहोस्: $(\\text{CH}_3)_2\\text{C}=\\mathbf{O}$ र $\\mathbf{O}=\\text{CH}-\\text{CH}_3$।",
      ),
      step(
        2,
        "दुवै `$=\\text{O}$` हटाई कार्बन जोड्नुहोस्: **$(\\text{CH}_3)_2\\text{C}=\\text{CH}-\\text{CH}_3$** अर्थात् **2-Methylbut-2-ene**!",
      ),
    ],
    exampleEn: [
      p(
        "**Reaction Comparison:** Compare the major products of **Propene** with (i) $\\text{HBr}$ alone vs (ii) $\\text{HBr} + \\text{Benzoyl Peroxide}$ vs (iii) $\\text{HCl} + \\text{Benzoyl Peroxide}$.",
      ),
      step(1, "Propene + $\\text{HBr}$ -> **2-Bromopropane** (Markovnikov via $2^\\circ$ carbocation)."),
      step(
        2,
        "Propene + $\\text{HBr} + \\text{Peroxide}$ -> **1-Bromopropane** (Anti-Markovnikov radical path).",
      ),
      step(
        3,
        "Propene + $\\text{HCl} + \\text{Peroxide}$ -> **2-Chloropropane** (Peroxide effect fails with $\\text{HCl}$!).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "प्रोपिन ($\\text{CH}_3-\\text{CH}=\\text{CH}_2$) सँग **Peroxide ($\\text{R}_2\\text{O}_2$)** को उपस्थितिमा प्रतिक्रिया गराउँदा कुन अवस्थामा **Anti-Markovnikov** प्रमुख उत्पादन (जस्तै 1-haloalkane) प्राप्त हुन्छ?",
        ),
      ],
      en: [
        p(
          "When **Propene** reacts in the presence of organic **Peroxide ($\\text{ROOR}$)**, which hydrogen halide uniquely produces the **Anti-Markovnikov** major product (**1-halopropane**)?",
        ),
      ],
      options: [
        opt(
          "A",
          "केवल **$\\text{HBr}$** ($\\text{HBr} + \\text{ROOR} \\to$ 1-Bromopropane)",
          "**$\\text{HBr}$** only (gives 1-Bromopropane)",
        ),
        opt("B", "केवल **$\\text{HCl}$** (Kharash प्रभाव केवल HCl मा चल्छ)", "**$\\text{HCl}$** only"),
        opt("C", "केवल **$\\text{HI}$**", "**$\\text{HI}$** only"),
        opt("D", "$\\text{HF}$ सँग सूर्यको प्रकाश", "**$\\text{HF}$** under UV light"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "$\\text{H-Cl}$ बन्ड अति बलियो हुँदा रेडिकल चेन अगाडि बढ्न सक्दैन; तसर्थ HCl सधैँ Markovnikov दिन्छ।",
            en: "Strong $\\text{H-Cl}$ bond stops radical propagation, so $\\text{HCl}$ stays Markovnikov.",
          },
          C: {
            ne: "आयोडिन रेडिकलहरू आपसमा मिलेर $\\text{I}_2$ बन्ने हुनाले Peroxide effect चल्दैन।",
            en: "Iodine radicals recombine to $\\text{I}_2$ instead of propagating addition.",
          },
          D: {
            ne: "$\\text{HF}$ ले सामान्य रेडिकल Peroxide addition गर्दैन।",
            en: "$\\text{HF}$ has too high a bond dissociation energy for Kharash addition.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 21 (Part C) — 4 NEB Class 12 topics (Transition Metals, Applied Chemistry Nepal, Electrochemistry & Linear ODEs).
 */
export const NEB12_WAVE21_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c12-che-inorganic",
    code: "c12-che-t12-transition-metals-coordination-ligands-crystal-field",
    titleNe: "NEB कक्षा १२ रसायन: Transition Metals (d-Block), रङ्ग, चुम्बकीय गुण र Coordination Complexes",
    titleEn: "NEB Class 12 Chemistry 12: d-Block Transition Metals, Variable Oxidation, Color & Complexes",
    prefix: "NEB 12 Chemistry 12: Transition Metals & Complexes",
    lessonNe: [
      p(
        "आवर्त सारणीको **d-Block ($3d$ शृङ्खला: $\\text{Sc}$ देखि $\\text{Cu/Zn}$)** का तत्वहरूलाई **Transition Elements** भनिन्छ — तर आंशिक भरिएको $d$-कक्ष ($d^1$–$d^9$) हुने हुनाले यिनमा **परिवर्तनशील अक्सिकरण अवस्था, रङ्गीन आयन, अनुचुम्बकत्व (Paramagnetism), उत्प्रेरक गुण र Complex Ion निर्माण** जस्ता अनौठा विशेषता देखिन्छन्!",
      ),
      m(
        "\\text{Magnetic Moment } \\mu = \\sqrt{n(n + 2)}\\text{ BM} \\quad (n = \\text{unpaired } e^-\\text{ in } d\\text{-orbitals})",
      ),
      table(
        ["विशेष गुण", "वैज्ञानिक कारण (NEB २–३ अङ्क उत्तर)", "अपवाद र परीक्षा उदाहरण"],
        [
          [
            "**1. $\\text{Zn}, \\text{Cd}, \\text{Hg}$ किन True Transition होइनन्?**",
            "यिनको परमाणु र सामान्य $+2$ आयन दुवैमा $d$-कक्ष पूर्ण भरिएको (**$d^{10}$**) हुन्छ",
            "$\\text{Zn}^{2+}$ ($[\\text{Ar}]3d^{10}$) **रङ्गहीन (Colorless)** र Diamagnetic हुन्छ!",
          ],
          [
            "**2. रङ्ग (Color — $d$–$d$ Transition)**",
            "अपूर्ण $d^1$–$d^9$ आयनमा लिग्यान्ड आउँदा $d$ ऊर्जा तह फुट्छ ($t_{2g}, e_g$) र दृश्य प्रकाश सोसिन्छ",
            "$\\text{Cu}^{2+}$ ($3d^9$) नीलो; $\\text{Sc}^{3+}$ ($3d^0$) र $\\text{Cu}^+$ ($3d^{10}$) **रङ्गहीन**!",
          ],
          [
            "**3. अनुचुम्बकीय गुण ($\\mu$)**",
            "जति धेरै जोडी नमिलेका (**Unpaired**) $d$-इलेक्ट्रोन ($n$), त्यति बढी $\\mu$",
            "$\\text{Mn}^{2+}$ र $\\text{Fe}^{3+}$ मा $3d^5 \\implies n=5$ (सबैभन्दा उच्च $\\mu \\approx 5.92\\text{ BM}$)!",
          ],
          [
            "**4. Cr ($Z=24$) & Cu ($Z=29$) कन्फिगरेसन**",
            "अर्ध-भरिएको ($3d^5 4s^1$) र पूर्ण-भरिएको ($3d^{10} 4s^1$) कक्षको अतिरिक्त स्थिरता",
            "अक्सिकरण वा आयन बनाउँदा इलेक्ट्रोन **पहिले $4s$ बाट निस्कन्छ**!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**d-Block Transition Metals** feature partially filled $(n-1)d$ orbitals in their ground or common ionic states—creating **variable oxidation states (`Mn`: $+2$ to $+7$), colored hydrated salts (`d–d transition`), paramagnetism ($\\mu = \\sqrt{n(n+2)}$ BM), catalytic activity, and Werner Coordination Complexes**.",
      ),
      m(
        "\\text{Count unpaired } d\\text{ electrons } n:\\quad \\mu = \\sqrt{n(n+2)}\\text{ BM} \\implies n=1 \\to 1.73,\\ n=2 \\to 2.83,\\ n=5 \\to 5.92\\text{ BM}",
      ),
      table(
        ["Ion / Complex", "$d$-Configuration", "Color & Magnetic Behavior"],
        [
          ["$\\text{Sc}^{3+},\\ \\text{Ti}^{4+}$", "$3d^0$", "**Colorless & Diamagnetic** ($n = 0$)"],
          [
            "$\\text{Cu}^+,\\ \\text{Zn}^{2+}$",
            "$3d^{10}$",
            "**Colorless & Diamagnetic** ($n = 0$, full $d$-shell!)",
          ],
          [
            "$\\text{Cu}^{2+}$ (`[Cu(H2O)4]2+`)",
            "$3d^9$",
            "**Blue & Paramagnetic** ($n = 1,\\ \\mu = 1.73\\text{ BM}$); with excess $\\text{NH}_3 \\to$ deep-blue `[Cu(NH3)4]2+`",
          ],
          [
            "$\\text{Fe}^{2+}$ vs $\\text{Fe}^{3+}$",
            "$3d^6\\ (n=4)$ vs $3d^5\\ (n=5)$",
            "Light green ($4.90\\text{ BM}$) vs Yellow/brown ($5.92\\text{ BM}$ — half-filled stability!)",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**आयन बनाउँदा इलेक्ट्रोन पहिले $3d$ बाट होइन, बाहिरी $4s$ बाट झिक्नुपर्छ!**\nउदाहरण: $\\text{Fe}\\ (Z=26) = [\\text{Ar}] 3d^6 4s^2$ बाट $\\text{Fe}^{2+}$ बन्दा पहिले दुवै $4s$ इलेक्ट्रोन निस्कन्छन् -> **$[\\text{Ar}] 3d^6 4s^0$** (त्यसैले $n = 4$ जोडी नमिलेका इलेक्ट्रोन रहन्छन्, $3d^4 4s^2$ होइन)!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Instant Spin-Only Magnetic Moment Trick:**\nNotice that for $n = 1, 2, 3, 4, 5$, the Bohr Magneton value **ALWAYS starts with $n.\\dots$**: **$1.73, 2.83, 3.87, 4.90, 5.92\\text{ BM}$**! Spot the integer part directly without a calculator!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** $\\text{Zn}^{2+}$ र $\\text{Cu}^{2+}$ आयनमध्ये कुन रङ्गहीन हुन्छ र किन? अनि $\\text{Mn}^{2+}$ ($Z=25$) को चुम्बकीय आघूर्ण ($\\mu$) निकाल्नुहोस्।",
      ),
      step(
        1,
        "$\\text{Zn}^{2+} = [\\text{Ar}]3d^{10}$ मा सम्पूर्ण $d$-कक्ष भरिएकोले $d$–$d$ इलेक्ट्रोन सार्ने खाली ठाउँ हुँदैन -> **रङ्गहीन (Colorless)**; तर $\\text{Cu}^{2+} = [\\text{Ar}]3d^9$ रङ्गीन (नीलो) हुन्छ।",
      ),
      step(
        2,
        "$\\text{Mn}^{2+} = [\\text{Ar}]3d^5 \\implies n = 5 \\implies \\mu = \\sqrt{5(5+2)} = \\sqrt{35} \\approx \\mathbf{5.92\\text{ BM}}$।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Determine the oxidation state and coordination number of Iron in potassium ferrocyanide **$\\text{K}_4[\\text{Fe}(\\text{CN})_6]$**.",
      ),
      step(
        1,
        "Each $\\text{K}^+$ contributes $+1$ and each monodentate cyanide $\\text{CN}^-$ contributes $-1$: $4(+1) + x + 6(-1) = 0 \\implies x = \\mathbf{+2}$.",
      ),
      step(2, "Six $\\text{CN}^-$ ligands bond directly to Fe -> **Coordination Number = $6$**."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "तलका आयनहरूमध्ये कुन आयन पूर्ण भरिएको $3d^{10}$ वा खाली $3d^0$ कन्फिगरेसनका कारण जलीय घोलमा **रङ्गहीन (Colorless) र Diamagnetic** हुन्छ?",
        ),
      ],
      en: [
        p(
          "Which of the following $d$-block ions is **colorless and diamagnetic** in aqueous solution due to having zero unpaired $d$-electrons?",
        ),
      ],
      options: [
        opt("A", "$\\text{Zn}^{2+}$ ($3d^{10}$)", "$\\text{Zn}^{2+}$ ($3d^{10}$)"),
        opt("B", "$\\text{Cu}^{2+}$ ($3d^9$)", "$\\text{Cu}^{2+}$ ($3d^9$)"),
        opt("C", "$\\text{Fe}^{3+}$ ($3d^5$)", "$\\text{Fe}^{3+}$ ($3d^5$)"),
        opt("D", "$\\text{Ni}^{2+}$ ($3d^8$)", "$\\text{Ni}^{2+}$ ($3d^8$)"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "$\\text{Cu}^{2+}$ ($3d^9$) मा १ जोडी नमिलेको इलेक्ट्रोन छ, त्यसैले नीलो र अनुचुम्बकीय हुन्छ।",
            en: "$\\text{Cu}^{2+}$ ($3d^9$) has 1 unpaired electron, giving blue color and paramagnetism.",
          },
          C: {
            ne: "$\\text{Fe}^{3+}$ ($3d^5$) मा ५ जोडी नमिलेका इलेक्ट्रोन छन् (अत्यधिक अनुचुम्बकीय र पहेंलो/खैरो)।",
            en: "$\\text{Fe}^{3+}$ ($3d^5$) has 5 unpaired electrons.",
          },
          D: {
            ne: "$\\text{Ni}^{2+}$ ($3d^8$) मा २ जोडी नमिलेका इलेक्ट्रोन छन् र हरियो रङ्ग दिन्छ।",
            en: "$\\text{Ni}^{2+}$ ($3d^8$) has 2 unpaired electrons and green salts.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-che-inorganic",
    code: "c12-che-t13-cement-pulp-paper-fertilizer-applied-nepal",
    titleNe: "NEB कक्षा १२ रसायन: Applied Chemistry (सिमेन्ट उत्पादन, कागज र रासायनिक मल — युरिया/DAP)",
    titleEn: "NEB Class 12 Chemistry 13: Applied Chemistry — Portland Cement, Paper Pulp & Fertilizers",
    prefix: "NEB 12 Chemistry 13: Cement, Paper & Fertilizers",
    lessonNe: [
      p(
        "NEB कक्षा १२ रसायनको **Applied Chemistry (नेपाल सन्दर्भ)** एकाइमा **हेटौंडा/उदयपुर/होङ्सी सिमेन्ट उद्योग**, **भृकुटी कागज र सल्फर/क्राफ्ट पल्पिङ** तथा कृषिमा प्रयोग हुने **युरिया/NPK रासायनिक मल** निर्माण प्रक्रियाबाट नियमित ३–५ अङ्कका प्रश्न आउँछन्!",
      ),
      table(
        ["उद्योग", "प्रमुख कच्चा पदार्थ", "मुख्य रासायनिक तथ्य र परीक्षा बुँदा"],
        [
          [
            "**1. Portland Cement**",
            "**चुनढुङ्गा ($\\text{CaCO}_3$)** + **माटो / Clay ($\\text{SiO}_2, \\text{Al}_2\\text{O}_3, \\text{Fe}_2\\text{O}_3$)** + **जिप्सम (2–3%)**",
            "Clinker $1450^\\circ\\text{C}$ मा बन्छ; **जिप्सम ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$)** ले सिमेन्ट **तुरुन्तै जम्न नदिई Setting Time ढिला** पार्छ!",
          ],
          [
            "**2. Paper & Pulp**",
            "बाँस, पराल, नरम काठ (Cellulose)",
            "**Kraft (Sulfate) Process** ($\\text{NaOH} + \\text{Na}_2\\text{S}$) ले Lignin हटाई बलियो सेतो/खैरो पल्प बनाउँछ",
          ],
          [
            "**3. Chemical Fertilizers (NPK)**",
            "**Urea**: $\\text{NH}_3 + \\text{CO}_2 \\to \\text{NH}_2\\text{CONH}_2$ (~**46.6% N**!)",
            "**N** = पात/वृद्धि; **P** = जरा/फूल; **K** = रोग प्रतिरोध र फल गुणस्तर",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "NEB Grade 12 **Applied Chemistry** links industrial chemical synthesis directly to Nepal's core manufacturing sectors: **Portland Cement kilns**, **Kraft Pulp & Paper**, **Nitrogen/Phosphate Fertilizers (Urea ~46% N)**, and **Polymeric Pesticides/Plastics**.",
      ),
      table(
        ["Industrial Material", "Key Process / Composition", "Essential Board Exam Question"],
        [
          [
            "**Portland Cement Clinker**",
            "Tricalcium silicate ($\\text{C}_3\\text{S}$), Dicalcium silicate ($\\text{C}_2\\text{S}$), Tricalcium aluminate ($\\text{C}_3\\text{A}$)",
            "**Why add 2–3% Gypsum?** Slows flash-setting of $\\text{C}_3\\text{A}$ so concrete can be mixed and poured properly!",
          ],
          [
            "**Urea ($\\text{NH}_2\\text{CONH}_2$)**",
            "$2\\text{NH}_3 + \\text{CO}_2 \\to \\text{NH}_2\\text{COONH}_4 \\xrightarrow{\\Delta} \\text{NH}_2\\text{CONH}_2 + \\text{H}_2\\text{O}$",
            "Highest solid Nitrogen content among common fertilizers (**46.6% N** by mass)!",
          ],
          [
            "**Pulp & Paper Delignification**",
            "Boiling wood/bamboo chips with cooking liquor separates flexible **cellulose fibers** from dark **lignin**",
            "Followed by bleaching (`ClO2` / `H2O2` / `O3`) for bright writing paper",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**सिमेन्टमा जिप्सम (Gypsum) नहाले के हुन्छ?**\nताजा सिमेन्ट क्लिङ्करमा पानी हाल्नासाथ तुरुन्तै (Flash Set) जमेर ढुङ्गा बन्छ, जसले ढलान गर्न समय नै मिल्दैन! २–३% **Gypsum ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$)** ले काम गर्न पर्याप्त समय (**Initial Setting Time ~30 min**) दिन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Quick Calculation — Why Urea Has 46.6% Nitrogen:**\nMolar mass of $\\text{CO}(\\text{NH}_2)_2 = 12 + 16 + 2(14 + 2) = 60\\text{ g/mol}$; Nitrogen mass $= 28\\text{ g} \\implies \\%N = \\frac{28}{60} \\times 100 = \\mathbf{46.67\\%}$!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** नेपालका प्रमुख सिमेन्ट कारखानाहरू उदयपुर र हेटौंडा आदिमा मुख्य कच्चा पदार्थ चुनढुङ्गाको भूमिका र **$\\text{C}_3\\text{S}$** vs **$\\text{C}_2\\text{S}$** को कार्य बताउनुहोस्।",
      ),
      step(
        1,
        "**Tricalcium Silicate ($\\text{C}_3\\text{S}$):** प्रारम्भिक ७ दिनमै छिटो **Early Strength** दिन्छ।",
      ),
      step(
        2,
        "**Dicalcium Silicate ($\\text{C}_2\\text{S}$):** बिस्तारै जमेर २८ दिनदेखि महिनौँसम्म **दिगो अन्तिम शक्ति (Ultimate Strength)** दिन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "**Reaction Balance:** Write the industrial 2-step synthesis converting Ammonia and $\\text{CO}_2$ into **Urea**.",
      ),
      step(
        1,
        "Step 1 ($180^\\circ\\text{C}, 200\\text{ atm}$): $2\\text{NH}_3 + \\text{CO}_2 \\to \\text{NH}_2\\text{COONH}_4$ (Ammonium carbamate, exothermic).",
      ),
      step(
        2,
        "Step 2 (Dehydration): $\\text{NH}_2\\text{COONH}_4 \\to \\mathbf{\\text{NH}_2\\text{CONH}_2\\ (\\text{Urea})} + \\text{H}_2\\text{O}$.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "पोर्टल्यान्ड सिमेन्ट उत्पादनको अन्तिम चरणमा क्लिङ्कर पिस्दा **२–३% जिप्सम ($\\text{CaSO}_4 \\cdot 2\\text{H}_2\\text{O}$)** थप्नुको मुख्य रासायनिक कारण के हो?",
        ),
      ],
      en: [
        p(
          "Why is **2–3% Gypsum ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$)** ground together with cooled Portland cement clinker as the final manufacturing step?",
        ),
      ],
      options: [
        opt(
          "A",
          "सिमेन्ट जम्ने प्रक्रिया (Setting Time) ढिला गरी मिसाउने र ढलान गर्ने पर्याप्त समय दिन",
          "To retard (slow down) initial setting time so concrete can be mixed and placed cleanly",
        ),
        opt("B", "सिमेन्टलाई गाढा रातो रङ्ग दिन", "To dye the grey cement bright red"),
        opt("C", "सिमेन्टमा नाइट्रोजन मलको मात्रा ४६% पुर्‍याउन", "To raise nitrogen fertilizer content to 46%"),
        opt("D", "भट्टीको तापक्रम $-20^\\circ\\text{C}$ सम्म घटाउन", "To cool the kiln below freezing point"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "रङ्ग मुख्यतः फलामको अक्साइड ($\\text{Fe}_2\\text{O}_3$) र म्याग्नेसियममा निर्भर गर्छ, जिप्सम सेतो/हल्का रङ्गको सेटिङ नियन्त्रक हो।",
            en: "Color comes mainly from iron oxide, not gypsum.",
          },
          C: {
            ne: "४६% नाइट्रोजन युरिया मलको विशेषता हो, सिमेन्टको होइन।",
            en: "46% N belongs to Urea fertilizer.",
          },
          D: {
            ne: "जिप्सम राख्दा भट्टीको तापक्रम होइन, पानीसँग सिमेन्ट जम्ने समय नियन्त्रण हुन्छ।",
            en: "Gypsum regulates hydration setting rate, not kiln freezing.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c12-che-physical",
    code: "c12-che-t14-electrochemistry-nernst-faraday-conductance",
    titleNe: "NEB कक्षा १२ रसायन: Electrochemistry (Faraday को नियम, Kohlrausch र Nernst समीकरण)",
    titleEn: "NEB Class 12 Chemistry 14: Faraday's Laws, Kohlrausch Conductance & Nernst Equation",
    prefix: "NEB 12 Chemistry 14: Faraday Laws & Nernst Eq",
    lessonNe: [
      p(
        "विद्युत्–रसायन (**Electrochemistry**) ले विद्युत् र रासायनिक प्रतिक्रियाबीचको सम्बन्ध नाप्छ! **Electrolysis** मा कति ग्राम धातु जम्मा हुन्छ भन्न **Faraday's Laws ($w = Z I t$)**, र सांद्रता अनुसार Cell Voltage ($E_{\\text{cell}}$) निकाल्न **Nernst Equation** NEB तथा IOE/CEE को उच्च–अङ्क खण्ड हो।",
      ),
      m(
        "w = \\frac{E \\cdot I \\cdot t}{96500}, \\qquad E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n} \\log Q\\ (\\text{at } 298\\text{ K})",
      ),
      table(
        ["नियम / सूत्र", "मुख्य रासायनिक अर्थ", "परीक्षा हिसाब सर्टकट"],
        [
          [
            "**1. 1 Faraday ($1\\text{ F} = 96,500\\text{ C}$)**",
            "१ मोल इलेक्ट्रोनको चार्ज $= N_A \\cdot e \\approx 96,500\\text{ C}$",
            "$1\\text{ F}$ ले सधैँ **१ ग्राम–तुल्याङ्क ($E = M/n$)** पदार्थ निक्षेपण गर्छ!",
          ],
          [
            "**2. Nernst Equation (298 K)**",
            "$\\Delta G^\\circ = -n F E^\\circ_{\\text{cell}}$ र $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$",
            "स्वतः प्रक्रिया (**Spontaneous**) का लागि **$E_{\\text{cell}} > 0$** र **$\\Delta G < 0$** आवश्यक!",
          ],
          [
            "**3. Kohlrausch Law ($\\Lambda^\\circ_m$)**",
            "अनन्त तनुकरणमा $\\Lambda^\\circ_m = \\nu_+ \\lambda^\\circ_+ + \\nu_- \\lambda^\\circ_-$",
            "दुर्बल अम्ल ($\\text{CH}_3\\text{COOH}$) को $\\Lambda^\\circ_m$ बलियो इलेक्ट्रोलाइट जोडी–घटाई निकालिन्छ",
          ],
          [
            "**4. Dilution Effect on $\\kappa$ vs $\\Lambda_m$**",
            "पानी थप्दा आयन/$\\text{cm}^3$ घट्ने हुँदा **$\\kappa$ (Specific Conductance) घट्छ**, तर आयतन बढ्ने हुँदा **$Lambda_m$ बढ्छ**!",
            "यो CEE र NEB MCQ मा अत्यन्त धेरै दोहोरिने प्रश्न हो!",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**Electrochemistry** links electrical charge cleanly to chemical mass (**Faraday's First & Second Laws**: $1\\text{ F} = 96,500\\text{ C}$ deposits $1\\text{ eq wt}$), concentration-dependent voltage (**Nernst Equation at 298 K**), and ionic conductivity (**Kohlrausch's Law**).",
      ),
      m(
        "E_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} - \\frac{0.0591}{n}\\log_{10}\\left(\\frac{[\\text{Anode ion}]}{[\\text{Cathode ion}]}\\right)",
      ),
      table(
        ["Law / Principle", "Exact Formula", "Must-Watch Detail"],
        [
          [
            "**Faraday 1st Law**",
            "$w = \\frac{M \\cdot I \\cdot t}{n \\cdot 96500}$",
            "Watch $n$-factor! $\\text{Al}^{3+} + 3e^- \\to \\text{Al}$ needs **3 Faradays** per 27 g Al ($E = 27/3 = 9$)!",
          ],
          [
            "**Faraday 2nd Law**",
            "Same current in series: $\\frac{w_1}{w_2} = \\frac{E_1}{E_2}$",
            "Compare deposited masses via Equivalent Weights without needing $I$ or $t$",
          ],
          [
            "**Specific ($\\kappa$) vs Molar ($\\Lambda_m$)**",
            "Upon dilution: **$\\kappa$ decreases**, **$\\Lambda_m$ increases**",
            "Weak electrolytes (`CH3COOH`) spike sharply near infinite dilution (`Ostwald dilution`)",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**१ मोल Al र १ मोल Cu जम्मा गर्न कति Faraday चाहिन्छ?**\n$\\text{Ag}^+ + 1e^- \\to \\text{Ag}$ का लागि **$1\\text{ F}$**; $\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$ का लागि **$2\\text{ F}$**; अनि $\\text{Al}^{3+} + 3e^- \\to \\text{Al}$ का लागि **$3\\text{ F}$** चार्ज आवश्यक पर्छ!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Nernst At Equilibrium:**\nWhen a galvanic cell goes completely dead (**Equilibrium**), **$E_{\\text{cell}} = 0$** (NOT $E^\\circ_{\\text{cell}} = 0$!), giving $E^\\circ_{\\text{cell}} = \\frac{0.0591}{n}\\log_{10} K_c$!",
      ),
    ],
    exampleNe: [
      p(
        "**उदाहरण:** $\\text{CuSO}_4$ घोलमा **$2\\text{ A}$** करेन्ट **$965\\text{ seconds}$** सम्म पठाउँदा कति ग्राम तामा ($\\text{Cu}, M = 63.5$) जम्मा हुन्छ?",
      ),
      step(
        1,
        "$\\text{Cu}^{2+} + 2e^- \\to \\text{Cu} \\implies n = 2 \\implies E = \\frac{63.5}{2} = 31.75\\text{ g/eq}$।",
      ),
      step(
        2,
        "कुल चार्ज $Q = I \\cdot t = 2 \\times 965 = 1930\\text{ C} = \\frac{1930}{96500} = 0.02\\text{ F}$।",
      ),
      step(3, "जम्मा तामा $w = 0.02 \\times 31.75 = \\mathbf{0.635\\text{ g}}$।"),
    ],
    exampleEn: [
      p(
        "**Problem:** Compute standard cell potential $E^\\circ_{\\text{cell}}$ for a Daniell cell given $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0.76\\text{ V}$ and $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$.",
      ),
      step(1, "Higher SRP reduces (**Cu = Cathode**); lower SRP oxidizes (**Zn = Anode**)."),
      step(
        2,
        "$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = +0.34 - (-0.76) = \\mathbf{+1.10\\text{ V}}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "मोल्टेन $\\text{Al}_2\\text{O}_3$ को Electrolysis गरी **१ मोल ($27\\text{ g}$) शुद्ध एल्युमिनियम ($\\text{Al}^{3+} + 3e^- \\to \\text{Al}$)** प्राप्त गर्न कति **Faraday (F)** विद्युत् चार्ज आवश्यक पर्छ?",
        ),
      ],
      en: [
        p(
          "How many **Faradays (F)** of electrical charge are required to reduce and deposit **1 mole ($27\\text{ g}$) of Aluminum** from molten $\\text{Al}_2\\text{O}_3$ ($\\text{Al}^{3+} + 3e^- \\to \\text{Al}$)?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 3,
        tolerance: 0,
        unit: "F",
        explanation: {
          ne: [
            p(
              "$\\text{Al}^{3+}$ बाट $1\\text{ mol Al}$ बन्न $3\\text{ mol}$ इलेक्ट्रोन आवश्यक पर्छ — र १ मोल इलेक्ट्रोन = $1\\text{ F}$, तसर्थ कुल **3 Faraday**।",
            ),
          ],
          en: [
            p(
              "Each $\\text{Al}^{3+}$ ion consumes 3 electrons, so 1 mole Al requires 3 moles of electrons = **3 Faradays**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-mat-calculus",
    code: "c12-mat-t11-differential-equations-homogeneous-linear-if",
    titleNe:
      "NEB कक्षा १२ गणित: Differential Equations (Order/Degree, Homogeneous र Linear ODE Integrating Factor)",
    titleEn: "NEB Class 12 Maths 11: Differential Equations (Order/Degree, Homogeneous y=vx & Linear IF)",
    prefix: "NEB 12 Maths 11: Linear ODE & Integrating Factor",
    lessonNe: [
      p(
        "NEB कक्षा १२ गणितको Calculus खण्डमा ५–८ अङ्कको पक्का प्रश्न **First-Order Differential Equations** बाट आउँछ — विशेषतः **Order vs Degree**, **Homogeneous ($y = vx$)** र **Linear Differential Equation** हल गर्न प्रयोग हुने **Integrating Factor ($\\text{IF} = e^{\\int P\\,dx}$)**!",
      ),
      m(
        "\\frac{dy}{dx} + P(x)y = Q(x) \\implies \\text{IF} = e^{\\int P(x)\\,dx}, \\qquad y \\cdot (\\text{IF}) = \\int Q(x) \\cdot (\\text{IF})\\,dx + C",
      ),
      table(
        ["ODE प्रकार र रूप", "पहिचान र मानक हल विधि", "परीक्षा उदाहरण"],
        [
          [
            "**1. Order vs Degree**",
            "**Order** = उच्चतम Derivative; **Degree** = समीकरणलाई **Polynomial in derivatives** बनाएपछि उच्चतम Derivative को घात",
            "$\\left(\\frac{d^2y}{dx^2}\\right)^3 + \\sin\\left(\\frac{dy}{dx}\\right) = 0$: Order = **2**, Degree = **Not Defined** (`sin(y')` ले polynomial भत्काउँछ!)",
          ],
          [
            "**2. Variable Separable**",
            "$f(x)\\,dx = g(y)\\,dy \\implies \\int f(x)\\,dx = \\int g(y)\\,dy + C$",
            "$\\frac{dy}{dx} = \\frac{x}{y} \\implies y^2 - x^2 = C$",
          ],
          [
            "**3. Homogeneous ODE**",
            "$\\frac{dy}{dx} = \\frac{f(x,y)}{g(x,y)}$ (प्रत्येक पदको कुल डिग्री बराबर); **$y = vx$** अनि $\\frac{dy}{dx} = v + x\\frac{dv}{dx}$ राख्ने",
            "$x\\frac{dy}{dx} = y + \\sqrt{x^2 + y^2}$",
          ],
          [
            "**4. Linear ODE ($\\frac{dy}{dx} + Py = Q$)**",
            "**$\\text{IF} = e^{\\int P\\,dx}$** गुणन गरी सिधै समाकलन गर्नुहोस्",
            "$\\frac{dy}{dx} + \\frac{y}{x} = x^2 \\implies \\text{IF} = e^{\\ln x} = x$",
          ],
        ],
      ),
    ],
    lessonEn: [
      p(
        "**First-Order Ordinary Differential Equations (ODEs)** form a cornerstone of NEB Grade 12 & IOE Calculus. Success hinges on classifying the form fast: **Separable**, **Homogeneous ($y = vx$)**, or **Linear ($y' + Py = Q$)** solved cleanly with an **Integrating Factor**.",
      ),
      m(
        "\\text{IF} = e^{\\int P(x)\\,dx}, \\qquad e^{\\ln f(x)} = f(x) \\quad (\\text{simplifies nearly every textbook Linear ODE!})",
      ),
      table(
        ["Diagnostic Test", "Action Plan", "Watch-Out Trap"],
        [
          [
            "**Order & Degree**",
            "Clear fractional powers & radicals on derivatives FIRST (`(y'')^(1/2) = y' -> y'' = (y')^2`)",
            "Transcendental terms like $e^{dy/dx}$ or $\\cos(y'')$ make **Degree = Undefined**!",
          ],
          [
            "**Homogeneous (`y/x`)**",
            "Check $F(\\lambda x, \\lambda y) = F(x, y)$; substitute $y = vx,\\ \\frac{dy}{dx} = v + x\\frac{dv}{dx}$",
            "Don't forget to swap back $v = y/x$ at the end!",
          ],
          [
            "**Linear in $y$ vs Linear in $x$**",
            "If $\\frac{dy}{dx}$ is messy, flip upside-down to check $\\frac{dx}{dy} + P(y)x = Q(y)$!",
            "Remember $e^{-\\ln x} = e^{\\ln(x^{-1})} = \\frac{1}{x}$ (NEVER $-x$!)",
          ],
        ],
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**$e^{-\\ln x}$ को मान $-x$ होइन, $\\frac{1}{x}$ हुन्छ!**\nIntegrating Factor निकाल्दा यदि $\\int P\\,dx = -\\ln x$ वा $2\\ln x$ आयो भने पहिले घाताङ्क नियम ($\\ln x^{-1}$ वा $\\ln x^2$) भित्र पठाएर मात्र $e^{\\ln(\\dots)}$ काट्नुहोस्: **$e^{2\\ln x} = x^2$** र **$e^{-\\ln x} = \\frac{1}{x}$**!",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Spot Exact Differential in Linear ODEs:**\nMultiplying $\\frac{dy}{dx} + Py = Q$ by $\\text{IF}$ ALWAYS collapses the entire left-hand side cleanly into **$\\frac{d}{dx}[y \\cdot \\text{IF}]$**—so integrating directly gives $y \\cdot \\text{IF} = \\int Q \\cdot \\text{IF}\\,dx + C$!",
      ),
    ],
    exampleNe: [
      p("**उदाहरण (NEB ५ अङ्क):** हल गर्नुहोस्: $\\frac{dy}{dx} + \\frac{2}{x} y = x^3$ ($x > 0$)।"),
      step(1, "मानक Linear ODE $\\frac{dy}{dx} + Py = Q$ सँग तुलना गर्दा $P = \\frac{2}{x}$ र $Q = x^3$।"),
      step(
        2,
        "**Integrating Factor ($\\text{IF}$)** $= e^{\\int \\frac{2}{x}\\,dx} = e^{2\\ln x} = e^{\\ln x^2} = \\mathbf{x^2}$।",
      ),
      step(
        3,
        "पूर्ण हल: $y \\cdot x^2 = \\int x^3 \\cdot x^2\\,dx + C = \\int x^5\\,dx + C = \\mathbf{\\frac{x^6}{6} + C} \\implies y = \\frac{x^4}{6} + C x^{-2}$।",
      ),
    ],
    exampleEn: [
      p(
        "**Problem:** Find the **Order** and **Degree** of $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{3/2} = k \\frac{d^2y}{dx^2}$.",
      ),
      step(
        1,
        "Remove fractional power $(3/2)$ by squaring both sides: $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^3 = k^2 \\left(\\frac{d^2y}{dx^2}\\right)^2$.",
      ),
      step(
        2,
        "Highest derivative is $\\frac{d^2y}{dx^2}$ (**Order = 2**), raised to power **2** (**Degree = 2**).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "Linear Differential Equation **$\\frac{dy}{dx} + \\frac{1}{x} y = \\sin x$** ($x > 0$) को **Integrating Factor (IF)** निम्नमध्ये कुन हुन्छ?",
        ),
      ],
      en: [
        p(
          "What is the **Integrating Factor (IF)** for the first-order linear differential equation **$\\frac{dy}{dx} + \\frac{1}{x}y = \\sin x$** ($x > 0$)?",
        ),
      ],
      options: [
        opt("A", "$x$", "$x$"),
        opt("B", "$\\ln x$", "$\\ln x$"),
        opt("C", "$\\frac{1}{x}$", "$\\frac{1}{x}$"),
        opt("D", "$e^x$", "$e^x$"),
      ],
      answer: {
        type: "mcq",
        correct: "A",
        whyWrong: whyWrong({
          B: {
            ne: "$\\int \\frac{1}{x}\\,dx = \\ln x$ त घात मात्र हो; तर $\\text{IF} = e^{\\int P\\,dx} = e^{\\ln x} = x$ हुन्छ।",
            en: "$\\ln x$ is only the integral exponent; taking $e^{\\ln x}$ simplifies to $x$.",
          },
          C: {
            ne: "$+\\frac{1}{x}$ भएकोले $\\ln x$ धनात्मक आउँछ ($e^{-\\ln x}$ मात्र $1/x$ हुन्छ)।",
            en: "Because $+\\frac{1}{x}$ has a plus sign, $\\text{IF} = e^{+\\ln x} = x$, not $1/x$.",
          },
          D: {
            ne: "$P = 1$ हुँदा मात्र $\\text{IF} = e^x$ आउँछ, यहाँ $P = 1/x$ छ।",
            en: "$e^x$ corresponds to $P = 1$, not $P = 1/x$.",
          },
        }),
      },
    },
  },
];

export async function seedSeeWave21Topics(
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
    SEE_WAVE21_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedNeb11Wave21Topics(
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
    NEB11_WAVE21_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedNeb12Wave21Topics(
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
    NEB12_WAVE21_TOPICS,
    stats,
    existingTitles,
  );
}

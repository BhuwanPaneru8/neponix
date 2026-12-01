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
 * SEE Grade 10 Remaining 4 Subjects — 22 bilingual topic modules:
 * Optional Economics (6), Social Studies (9), Compulsory Nepali (4), Compulsory English (3).
 */
export const SEE_REMAINING_TOPICS: DigitalTopicSpec[] = [
  // ── Optional Economics (6 Units) ───────────────────────────────────────────
  {
    parentCode: "econ-01-basic-concepts",
    code: "econ-t1-scarcity-opportunity-cost-ppf",
    titleNe: "दुर्लभता, छनोट, अवसर लागत (Opportunity Cost) र PPF वक्र",
    titleEn: "Scarcity, Choice, Opportunity Cost & Production Possibility Curve",
    prefix: "SEE Economics 1: Scarcity & Opportunity Cost",
    lessonNe: [
      p(
        "मानिसका आवश्यकता असीमित तर साधन (भूमि, श्रम, पुँजी, संगठन) सीमित हुने अवस्था नै **दुर्लभता (Scarcity)** हो। सीमित स्रोतबाट एउटा विकल्प रोज्दा त्याग्नु परेको दोस्रो उत्तम विकल्पको मूल्य नै **अवसर लागत (Opportunity Cost)** हो।",
      ),
    ],
    lessonEn: [
      p(
        "Robbins defined economics around **unlimited wants** vs **scarce resources with alternative uses**. Choosing one option costs the next best foregone alternative (**Opportunity Cost**), visualised by a bowed-out concave **PPF (Production Possibility Frontier)**.",
      ),
    ],
    noteNe: [
      p(
        "PPF वक्र भित्रको बिन्दुले स्रोतको **अपूर्ण प्रयोग (बेराजगारी)**, वक्र माथिको बिन्दुले **पूर्ण दक्षता**, र बाहिरको बिन्दुले **असम्भव उत्पादन** जनाउँछ।",
      ),
    ],
    noteEn: [
      p(
        "Points inside the PPF indicate inefficient/idle resources; outward PPF shifts reflect technological progress or added labour/capital.",
      ),
    ],
    exampleNe: [
      p(
        "कुनै किसानले एउटै बारीमा या त रु. २०,००० को आलु वा रु. २८,००० को गोलभेँडा फलाउन सक्छ। गोलभेँडा छान्दा अवसर लागत कति हुन्छ ?",
      ),
      step(1, "त्यागिएको उत्तम विकल्प आलु भएकाले अवसर लागत **रु. २०,०००** हुन्छ।"),
    ],
    exampleEn: [
      p("Identify the three central economic problems every society must solve."),
      step(
        1,
        "**What to produce** (and how much), **How to produce** (labour vs capital technique), and **For whom to produce** (distribution).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("उत्पादन सम्भावना वक्र (PPF) **भित्र** रहेको बिन्दुले अर्थतन्त्रको कस्तो अवस्थालाई जनाउँछ ?")],
      en: [
        p(
          "What does a production point lying **strictly inside** the Production Possibility Frontier (PPF) indicate?",
        ),
      ],
      options: [
        opt("a", "पूर्ण रोजगार र अधिकतम दक्षता", "Full employment & maximum efficiency"),
        opt("b", "साधनको अपूर्ण प्रयोग वा बेरोजगारी", "Underutilisation / inefficiency of resources"),
        opt("c", "हालको प्रविधिमा असम्भव उत्पादन", "Unattainable output"),
        opt("d", "असीमित साधन", "Unlimited resources"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "पूर्ण दक्षता PPF वक्र माथि मात्र हुन्छ।", en: "Efficiency lies ON the frontier." },
          c: { ne: "असम्भव उत्पादन वक्रभन्दा बाहिर हुन्छ।", en: "Unattainable points lie outside the PPF." },
          d: { ne: "साधन सधैँ सीमित हुन्छन्।", en: "Resources remain scarce." },
        }),
        explanation: {
          ne: [p("PPF भित्रका बिन्दुले उपलब्ध श्रम वा पुँजी पूर्ण उपयोग नभएको (Inefficiency) अवस्था देखाउँछ।")],
          en: [p("Any interior point uses resources inefficiently or leaves labour/machinery idle.")],
        },
      },
    },
  },
  {
    parentCode: "econ-02-microeconomics",
    code: "econ-t2-demand-supply-market-equilibrium",
    titleNe: "मागको नियम, पूर्तिको नियम र बजार सन्तुलन (TR, AR, MR)",
    titleEn: "Law of Demand & Supply, Elasticity & Revenue Curves (TR/AR/MR)",
    prefix: "SEE Economics 2: Demand, Supply & Revenue",
    lessonNe: [
      p(
        "अन्य कुरा स्थिर रहेमा मूल्य बढ्दा **माग घट्छ** (ऋणात्मक झुकाव) र मूल्य बढ्दा **पूर्ति बढ्छ** (धनात्मक झुकाव)। जहाँ $Q_d = Q_s$ हुन्छ, त्यहाँ **सन्तुलन मूल्य (Equilibrium Price)** तय हुन्छ।",
      ),
      m("TR = P \\times Q, \\qquad AR = \\frac{TR}{Q} = P, \\qquad MR = \\frac{\\Delta TR}{\\Delta Q}"),
    ],
    lessonEn: [
      p(
        "**Market Equilibrium** occurs where quantity demanded equals quantity supplied ($Q_d = Q_s$). In perfect competition, **AR = MR = Price** (horizontal line), whereas under monopoly **MR falls twice as fast as AR**.",
      ),
    ],
    noteNe: [
      p("पूर्ण प्रतिस्पर्धा बजारमा प्रत्येक एकाइ समान मूल्यमा बिक्ने हुँदा $AR = MR = \\text{मूल्य (Price)}$ सधैँ बराबर रहन्छ!"),
    ],
    noteEn: [
      p(
        "Price rise causes contraction along the same curve; income/taste changes shift the entire demand curve left or right.",
      ),
    ],
    exampleNe: [
      p(
        "यदि $10$ ओटा कलम रु. २५ का दरले बिक्छन् र ११ औँ कलम बेच्दा कुल आम्दानी रु. २५० बाट २७० पुग्छ भने ११ औँ कलमको $MR$ कति हो ?",
      ),
      step(1, "$MR = 270 - 250 = \\text{रु. } 20$।"),
    ],
    exampleEn: [
      p("Find equilibrium price if $Q_d = 100 - 2P$ and $Q_s = 20 + 2P$."),
      step(1, "$100 - 2P = 20 + 2P \\implies 80 = 4P \\implies P = 20$ ($Q = 60$)."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("यदि प्रति एकाइ मूल्य रु. $15$ मा $20$ एकाइ सामान बिक्री हुँदा कुल आम्दानी ($TR$, रु. मा) कति हुन्छ ?")],
      en: [p("If a firm sells $20$ units at Rs. $15$ per unit, calculate Total Revenue ($TR$ in Rs.).")],
      answer: {
        type: "numeric",
        value: 300,
        tolerance: 0,
        unit: "Rs.",
        explanation: {
          ne: [p("$TR = P \\times Q = 15 \\times 20 = \\text{रु. } 300$।")],
          en: [p("$TR = P \\times Q = 15 \\times 20 = \\text{Rs. } 300$.")],
        },
      },
    },
  },
  {
    parentCode: "econ-03-macroeconomics",
    code: "econ-t3-gdp-gnp-inflation-fiscal-budget",
    titleNe: "राष्ट्रिय आय (GDP vs GNP), मुद्रास्फीति र सरकारी बजेट",
    titleEn: "GDP vs GNP, Inflation Types & Nepal Government Budget",
    prefix: "SEE Economics 3: GDP, Inflation & Budget",
    lessonNe: [
      list([
        "**GDP (कुल गार्हस्थ्य उत्पादन):** देशको **भौगोलिक सिमाना भित्र** १ वर्षमा उत्पादित अन्तिम वस्तु/सेवाको बजार मूल्य; **GNP = GDP + विदेशबाट खुद आम्दानी (NFIA)**।",
        "**मुद्रास्फीति (Inflation):** मूल्य स्तर निरन्तर बढ्नु (**Demand-pull** vs **Cost-push**), जसले मुद्राको क्रयशक्ति घटाउँछ।",
        "**सरकारी बजेट:** चालु खर्च (तलब/भत्ता), पुँजीगत खर्च (सडक/जलविद्युत विकास), र वित्तीय व्यवस्था; **प्रत्यक्ष कर** (आयकर) vs **अप्रत्यक्ष कर** (VAT, भन्सार)।",
      ]),
    ],
    lessonEn: [
      p(
        "**GDP** measures production strictly *inside Nepal's borders* regardless of worker nationality; **GNP = GDP + Net Factor Income from Abroad** (vital given Nepali remittances!). **Capital expenditure** builds schools/hydropower whereas **Recurrent expenditure** covers salaries/subsidies.",
      ),
    ],
    noteNe: [
      p("राष्ट्रिय आय गणना गर्दा मध्यवर्ती वस्तु (Intermediate goods — जस्तै रोटीमा गहुँ/पिठो अलग) दोहोर्‍याएर गन्नु हुँदैन!"),
    ],
    noteEn: [
      p(
        "Never double-count intermediate inputs in GDP—count only final market goods or sum Value Added at each stage.",
      ),
    ],
    exampleNe: [
      p("प्रत्यक्ष कर (Direct tax) र अप्रत्यक्ष कर (Indirect tax) को १–१ उदाहरण दिनुहोस्।"),
      step(1, "**प्रत्यक्ष कर:** आयकर (Income Tax) — तिर्ने भार अरूमा सार्न मिल्दैन।"),
      step(2, "**अप्रत्यक्ष कर:** मूल्य अभिवृद्धि कर ($13\\%$ VAT) — उपभोक्तामा सर्छ।"),
    ],
    exampleEn: [
      p(
        "Given GDP $= \\text{Rs. } 5000\\text{B}$ and Net Factor Income from Abroad $= +\\text{Rs. } 400\\text{B}$, find GNP.",
      ),
      step(1, "$\\text{GNP} = 5000 + 400 = \\text{Rs. } 5400\\text{B}$."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("तिर्ने व्यक्ति स्वयंले करको भार वहन गर्नुपर्ने र अरूमा सार्न नमिल्ने कर (जस्तै आयकर) कुन हो ?")],
      en: [p("Which tax burden falls directly on the taxpayer and cannot be shifted onto consumers?")],
      options: [
        opt("a", "मूल्य अभिवृद्धि कर (VAT)", "Value Added Tax (VAT)"),
        opt("b", "आयकर (Income Tax)", "Income Tax"),
        opt("c", "अन्तःशुल्क (Excise Duty)", "Excise Duty"),
        opt("d", "भन्सार महसुल (Customs)", "Customs Duty"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "VAT पसलले ग्राहकबाट उठाउने अप्रत्यक्ष कर हो।", en: "VAT is an indirect tax passed to buyers." },
          c: {
            ne: "अन्तःशुल्क उत्पादनबाट मूल्यमा जोडिने अप्रत्यक्ष कर हो।",
            en: "Excise is shifted in product price.",
          },
          d: { ne: "भन्सार आयात वस्तुमा उपभोक्तामा सर्ने अप्रत्यक्ष कर हो।", en: "Customs duty shifts to consumers." },
        }),
        explanation: {
          ne: [p("**आयकर (Income Tax)** प्रत्यक्ष कर भएकाले कमाउने व्यक्ति वा संस्थाले नै बेहोर्छ।")],
          en: [p("**Income Tax** is a direct tax borne directly by the earner.")],
        },
      },
    },
  },
  {
    parentCode: "econ-04-development",
    code: "econ-t4-economic-growth-vs-development-hdi",
    titleNe: "आर्थिक वृद्धि vs आर्थिक विकास र मानव विकास सूचकाङ्क (HDI)",
    titleEn: "Economic Growth vs Development & Human Development Index (HDI)",
    prefix: "SEE Economics 4: Growth, Development & HDI",
    lessonNe: [
      p(
        "**आर्थिक वृद्धि (Growth):** केवल GDP/प्रतिव्यक्ति आयमा हुने **परिमाणात्मक** वृद्धि; **आर्थिक विकास (Development):** वृद्धि + शिक्षा, स्वास्थ्य, समानता र जीवनस्तरमा **गुणात्मक** सुधार।",
      ),
      p(
        "**HDI (मापक ० देखि १):** ३ आधार — **(१) दीर्घायु (Life Expectancy)**, **(२) शिक्षा (साक्षरता र विद्यालय वर्ष)**, **(३) जीवनस्तर (GNI per capita)**।",
      ),
    ],
    lessonEn: [
      p(
        "**Economic Growth** is single-dimensional quantitative output rise; **Economic Development** encompasses growth plus structural shifts in health, education, gender equality, and poverty reduction—measured via **HDI (0 to 1)** across Life Expectancy, Education, and Per-capita GNI.",
      ),
    ],
    noteNe: [
      p(
        "गरिबीको दुष्चक्र (**Vicious Circle of Poverty — Ragnar Nurkse**): कम आय $\\to$ कम बचत $\\to$ कम लगानी $\\to$ कम उत्पादकत्व $\\to$ पुनः कम आय!",
      ),
    ],
    noteEn: [
      p(
        "Clean drinking water, hydropower infrastructure, and vocational education are decisive breaks in the vicious circle of rural poverty.",
      ),
    ],
    exampleNe: [
      p("किन केवल प्रतिव्यक्ति आय (Per Capita Income) मात्र विकासको पूर्ण सूचक मानिँदैन ?"),
      step(1, "औसत आय उच्च हुँदा पनि धनी र गरिबबिच ठुलो असमानता वा शिक्षा/स्वास्थ्य सेवा कमजोर रहन सक्छ।"),
    ],
    exampleEn: [
      p("List the three dimensions combined to compute a country's HDI."),
      step(
        1,
        "(1) Long & healthy life (Life expectancy), (2) Knowledge (Expected & mean years of schooling), (3) Decent standard of living (GNI per capita PPP).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("मानव विकास सूचकाङ्क (HDI) मा तलकामध्ये कुन सूचक समावेश **हुँदैन** ?")],
      en: [
        p(
          "Which indicator is **NOT** one of the three core dimensions used to calculate the Human Development Index (HDI)?",
        ),
      ],
      options: [
        opt("a", "औसत आयु (Life Expectancy)", "Life Expectancy at birth"),
        opt("b", "शिक्षा / विद्यालय अवधि (Education)", "Education / Years of schooling"),
        opt("c", "सैन्य खर्च (Military Budget)", "Military Expenditure"),
        opt("d", "प्रतिव्यक्ति कुल राष्ट्रिय आय (GNI per capita)", "GNI per capita (Standard of living)"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "स्वास्थ्य/औसत आयु HDI को मुख्य स्तम्भ हो।", en: "Life expectancy is HDI dimension 1." },
          b: { ne: "शिक्षा HDI को दोस्रो स्तम्भ हो।", en: "Education is HDI dimension 2." },
          d: { ne: "प्रतिव्यक्ति आय HDI को तेस्रो स्तम्भ हो।", en: "GNI per capita is HDI dimension 3." },
        }),
        explanation: {
          ne: [p("सैन्य खर्च HDI मा समावेश हुँदैन; स्वास्थ्य, शिक्षा र जीवनस्तर मात्र मापन गरिन्छ।")],
          en: [p("Military spending is excluded—HDI tracks health, education, and per-capita GNI.")],
        },
      },
    },
  },
  {
    parentCode: "econ-05-nepal-economy",
    code: "econ-t5-nepal-agriculture-tourism-remittance",
    titleNe: "नेपालको कृषि आधुनिकीकरण, जलविद्युत, पर्यटन र विप्रेषण",
    titleEn: "Nepal Agriculture, Hydropower Potential, Tourism & Remittances",
    prefix: "SEE Economics 5: Nepal Sectoral Economy",
    lessonNe: [
      list([
        "**कृषि र प्रच्छन्न बेरोजगारी:** बहुसङ्ख्यक जनसंख्या संलग्न भए पनि मौसमी सिँचाइ, आधुनिक मल/बीउ र बजार अभावले उत्पादकत्व कम छ (बजार/शीतभण्डार र चक्लाबन्दी समाधान)।",
        "**जलविद्युत:** नेपालको सैद्धान्तिक क्षमता **८३,००० मेगावाट** (व्यावसायिक सम्भाव्य ~४३,००० मेगावाट) — भारत/बङ्गलादेश निर्यात सम्भावना।",
        "**पर्यटन र विप्रेषण:** वैदेशिक मुद्राको मुख्य स्रोत **विप्रेषण (Remittance)** उपभोगमा मात्र नखर्ची **उत्पादनशील पुँजी** (उद्यम/जलविद्युत) मा लगाउनु जरुरी छ।",
      ]),
    ],
    lessonEn: [
      p(
        "Unlocking Nepal's structural transformation hinges on converting high **remittance** inflows into domestic capital, commercialising **high-value mountain crops** (cardamom, tea, coffee, herbs), monetising **43,000 MW feasible hydropower**, and expanding sustainable ecotourism.",
      ),
    ],
    noteNe: [
      p(
        "**प्रच्छन्न बेरोजगारी (Disguised unemployment):** एउटा खेतमा ४ जनाले पुग्ने काममा ७ जना खटिनु — अतिरिक्त ३ जनाको सीमान्त उत्पादन शून्य हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Foreign trade deficit occurs because Nepal's imports (fuel, vehicles, machinery, electronics) greatly exceed its exports.",
      ),
    ],
    exampleNe: [
      p("नेपालको व्यापार घाटा (Trade Deficit) घटाउन ३ ठोस नीतिगत उपाय लेख्नुहोस्।"),
      step(1, "जलविद्युत विस्तार गरी इन्धन आयात प्रतिस्थापन गर्ने (विद्युतीय सवारी र इन्डक्सन चुलो)।"),
      step(2, "चिया, अलैँची, जडीबुटी, सफ्टवेयर र पश्मिना निर्यात प्रवर्द्धन गर्ने।"),
    ],
    exampleEn: [
      p("Define Disguised Unemployment in Nepali rural farming."),
      step(
        1,
        "Marginal productivity of excess farm workers is zero—removing them causes no drop in total harvest.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "नेपालको अनुमानित कुल **सैद्धान्तिक जलविद्युत क्षमता** कति हजार मेगावाट (MW) मानिन्छ ? (उदाहरण: यदि ८३,००० MW भए `83000` लेख्नुहोस्)",
        ),
      ],
      en: [p("What is Nepal's widely cited total theoretical hydropower potential (in MW)?")],
      answer: {
        type: "numeric",
        value: 83000,
        tolerance: 100,
        unit: "MW",
        explanation: {
          ne: [
            p(
              "डा. हरिमान श्रेष्ठको अध्ययनअनुसार नेपालको सैद्धान्तिक जलविद्युत क्षमता **८३,००० MW** (४३,००० MW आर्थिक/प्राविधिक सम्भाव्य) छ।",
            ),
          ],
          en: [
            p(
              "Nepal's theoretical hydropower potential is cited at $83,000\\text{ MW}$ ($~43,000\\text{ MW}$ economically feasible).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "econ-06-quantitative",
    code: "econ-t6-laspeyres-price-index-equations",
    titleNe: "मूल्य सूचकाङ्क (Price Index) र आर्थिक समीकरण अभ्यास",
    titleEn: "Price Index Numbers (P₀₁) & Quantitative Economics Problems",
    prefix: "SEE Economics 6: Quantitative Methods",
    lessonNe: [
      p(
        "आधार वर्ष (Base year $0$) सँग तुलना गरी चालु वर्ष (Current year $1$) को मूल्य परिवर्तन नाप्न **सरल मूल्य सूचकाङ्क** प्रयोग हुन्छ:",
      ),
      m(
        "P_{01} = \\frac{\\sum P_1}{\\sum P_0} \\times 100 \\qquad (\\text{वा साधारण सापेक्षिक औसत } \\frac{\\sum \\left(\\frac{P_1}{P_0}\\times 100\\right)}{N})",
      ),
    ],
    lessonEn: [
      p(
        "An **Index Number** tracks relative percentage price shifts cleanly from a base period ($P_{01} = 100$ at base year): $P_{01} = 128$ means prices rose **$28\\%$** overall since the base year.",
      ),
    ],
    noteNe: [
      p(
        "यदि $P_{01} = 135$ आएमा चालु वर्षमा मूल्य आधार वर्षको तुलनामा **$35\\%$ ले बढेको** बुझिन्छ; $92$ आए $8\\%$ ले घटेको बुझिन्छ।",
      ),
    ],
    noteEn: [p("Always use subscript $0$ for the earlier **Base Year** and $1$ for the **Current Year**.")],
    exampleNe: [
      p("यदि $\\sum P_0 = 250$ र $\\sum P_1 = 300$ भए मूल्य सूचकाङ्क $P_{01}$ निकाल्नुहोस्।"),
      step(1, "$P_{01} = \\frac{300}{250} \\times 100 = 120$ (२०% मूल्य वृद्धि)।"),
    ],
    exampleEn: [
      p("If Total Revenue $TR = 50Q - 2Q^2$, evaluate $TR$ and Average Revenue ($AR$) at $Q = 5$."),
      step(1, "$TR(5) = 250 - 50 = 200$; $AR = TR/Q = 200/5 = 40$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि आधार वर्षमा वस्तुको कुल मूल्य $\\sum P_0 = 400$ र चालु वर्षमा $\\sum P_1 = 500$ भए **मूल्य सूचकाङ्क ($P_{01}$)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If base-year sum $\\sum P_0 = 400$ and current-year sum $\\sum P_1 = 500$, compute the Simple Aggregative Price Index $P_{01}$.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 125,
        tolerance: 0.01,
        explanation: {
          ne: [p("$P_{01} = \\frac{500}{400} \\times 100 = 125$।")],
          en: [p("$P_{01} = (500 / 400) \\times 100 = 125$.")],
        },
      },
    },
  },

  // ── Social Studies (9 Units) ───────────────────────────────────────────────
  {
    parentCode: "soc-01-we-and-society",
    code: "soc-t1-hdi-human-resource-socialization",
    titleNe: "मानव संसाधन विकास र सामाजिकीकरण (Socialisation)",
    titleEn: "Skilled Human Resource Development & Agents of Socialisation",
    prefix: "SEE Social 1: Human Resource & Society",
    lessonNe: [
      p(
        "सीप, शिक्षा र स्वास्थ्ययुक्त जनशक्ति नै **दक्ष मानव संसाधन (Skilled Human Resource)** हो जसले प्राकृतिक साधनलाई सम्पत्तिमा बदल्छ। समाजले व्यक्तिलाई संस्कार, नियम र सहअस्तित्व सिकाउने प्रक्रिया **सामाजिकीकरण** (परिवार, विद्यालय, समुदाय, सञ्चार) हो।",
      ),
    ],
    lessonEn: [
      p(
        "Natural wealth stays idle without **skilled human resources** trained via quality education, healthcare, and vocational training. **Socialisation** (through family, school, peers, media) shapes civic cooperation across Nepal's diverse communities.",
      ),
    ],
    noteNe: [
      p(
        "**ब्रेन ड्रेन (Brain Drain)** रोक्न स्वदेशमै सम्मानजनक रोजगारी, नवप्रवर्तन (Startup) र सीपमूलक प्राविधिक शिक्षा विस्तार आवश्यक छ।",
      ),
    ],
    noteEn: [
      p(
        "Distinguish between Raw Population and **Human Capital** (educated, healthy, skilled workforce driving productivity).",
      ),
    ],
    exampleNe: [
      p("नेपालमा जनसाङ्ख्यिक लाभांश (Demographic Dividend) उपयोग गर्ने २ उपाय लेख्नुहोस्।"),
      step(
        1,
        "युवा जनशक्तिलाई आईटी, पर्यटन, आधुनिक कृषि र प्राविधिक सीप (CTEVT) तालिम दिने र स्वदेशी उद्यममा सहुलियत कर्जा दिने।",
      ),
    ],
    exampleEn: [
      p("Name four primary agents of socialisation for teenagers."),
      step(1, "Family, School/Teachers, Peer Group, and Responsible Digital Media."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("शिक्षित र दक्ष नेपाली युवाहरू स्वदेशमा अवसर नपाएर स्थायी रूपमा विदेश पलायन हुने समस्यालाई के भनिन्छ ?")],
      en: [
        p(
          "What term describes the permanent migration of highly educated and skilled professionals out of their home country?",
        ),
      ],
      options: [
        opt("a", "सामाजिकीकरण (Socialisation)", "Socialisation"),
        opt("b", "प्रतिभा पलायन (Brain Drain)", "Brain Drain"),
        opt("c", "शहरीकरण (Urbanisation)", "Urbanisation"),
        opt("d", "विविधीकरण (Diversification)", "Diversification"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "सामाजिकीकरण संस्कार सिक्ने प्रक्रिया हो।", en: "Socialisation is learning social norms." },
          c: { ne: "शहरीकरण गाउँबाट शहरमा बसोबास सर्नु हो।", en: "Urbanisation is growth of cities." },
          d: { ne: "विविधीकरण भिन्नता फैलाउनु हो।", en: "Diversification spreads activities across sectors." },
        }),
        explanation: {
          ne: [p("उच्च दक्ष जनशक्ति विदेश पलायन हुनु **प्रतिभा पलायन (Brain Drain)** हो।")],
          en: [p("**Brain Drain** refers to losing skilled doctors, engineers, and scholars abroad.")],
        },
      },
    },
  },
  {
    parentCode: "soc-02-development",
    code: "soc-t2-sustainable-development-provinces",
    titleNe: "दिगो विकास, पूर्वाधार र नेपालका राष्ट्रिय गौरवका आयोजना",
    titleEn: "Sustainable Development & National Pride Projects of Nepal",
    prefix: "SEE Social 2: Sustainable Development",
    lessonNe: [
      p(
        "भावी पुस्ताको आवश्यकतामा सम्झौता नगरी वर्तमान आवश्यकता पूरा गर्नु **दिगो विकास (Brundtland, 1987)** हो — यसका ३ स्तम्भ: आर्थिक वृद्धि, सामाजिक न्याय, वातावरण संरक्षण।",
      ),
      p(
        "**राष्ट्रिय गौरवका आयोजना:** **गौतम बुद्ध अन्तर्राष्ट्रिय विमानस्थल**, **पोखरा विमानस्थल**, **माथिल्लो तामाकोशी (४५६ MW)**, **मेलम्ची खानेपानी**, **पुष्पलाल मध्यपहाडी लोकमार्ग**, **काठमाडौँ–तराई द्रुतमार्ग (Fast Track)**।",
      ),
    ],
    lessonEn: [
      p(
        "**Sustainable Development** balances **Economy, Society, and Environment** without compromising future generations. Major Nepal infrastructure drivers include **Upper Tamakoshi (456 MW)**, **Pushpalal Mid-Hill Highway**, **East-West Railway**, and **Melamchi Drinking Water**.",
      ),
    ],
    noteNe: [
      p(
        "सन्तुलित प्रादेशिक विकासका लागि ७ प्रदेशले आ–आफ्नो तुलनात्मक लाभ (जस्तै कोशी/गण्डकी पर्यटन–जलविद्युत, मधेस कृषि–उद्योग, कर्णाली जडीबुटी) प्रवर्द्धन गर्नुपर्छ।",
      ),
    ],
    noteEn: [p("**4 Rs of Sustainability:** Reduce, Reuse, Recycle, and Recover.")],
    exampleNe: [
      p("सडक बनाउँदा वातावरण प्रभाव मूल्याङ्कन (EIA) किन अनिवार्य गरिन्छ ?"),
      step(1, "जथाभावी डोजर चलाउँदा पहिरो र पानीका मुहान सुक्ने खतरा रोकी दिगो र सुरक्षित निर्माण गर्न।"),
    ],
    exampleEn: [
      p("Name the 456 MW national pride hydropower plant located in Dolakha District."),
      step(1, "**Upper Tamakoshi Hydropower Project** (built predominantly with domestic Nepali capital)."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("भावी पुस्ताको आवश्यकता पूरा गर्ने क्षमतामा सम्झौता नगरी वर्तमान आवश्यकता पूरा गर्ने विकास अवधारणा कुन हो ?")],
      en: [
        p(
          "Meeting present human needs without compromising the ability of future generations to meet theirs defines:",
        ),
      ],
      options: [
        opt("a", "द्रुत औद्योगिकीकरण", "Rapid unregulated industrialisation"),
        opt("b", "दिगो विकास (Sustainable Development)", "Sustainable Development"),
        opt("c", "एकात्मक केन्द्रीकरण", "Unitarian centralisation"),
        opt("d", "अल्पकालीन उपभोग", "Short-term consumption"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "अनियन्त्रित उद्योगले प्रदूषण निम्त्याउँछ।", en: "Unregulated industry harms future ecosystems." },
          c: {
            ne: "प्रशासनिक ढाँचा हो, विकास पारिस्थितिकी होइन।",
            en: "Administrative model, not development sustainability.",
          },
          d: { ne: "अल्पकालीन उपभोगले स्रोत रित्याउँछ।", en: "Depletes resources." },
        }),
        explanation: {
          ne: [
            p(
              "१९८७ को ब्रुन्टल्यान्ड आयोगले **दिगो विकास (Sustainable Development)** लाई यही रूपमा परिभाषित गरेको हो।",
            ),
          ],
          en: [p("The classic 1987 Brundtland definition defines **Sustainable Development**.")],
        },
      },
    },
  },
  {
    parentCode: "soc-03-tradition-values",
    code: "soc-t3-folk-culture-heritage-nepal",
    titleNe: "नेपालको लोकसंस्कृति, बाजागाजा, पर्व र धार्मिक सहिष्णुता",
    titleEn: "Nepali Folk Music, Dances, Traditional Instruments & Heritage",
    prefix: "SEE Social 3: Nepali Culture & Heritage",
    lessonNe: [
      list([
        "**पञ्चेबाजा:** दमाहा, ट्याम्को, झ्याली, नरसिंहा र सहनाई — नेपाली शुभकार्यको मौलिक लोकबाजा। **सारङ्गी:** गन्धर्व समुदायको तार बाजा; **मादल / धिमे / टुङ्ना / च्याब्रुङ**।",
        "**लोकनाच र पर्व:** थारु **झुम्रा/लठ्ठी**, गुरुङ–मगर **सोरोठी/कौरा/घाँटु**, लिम्बू **धाननाच/च्याब्रुङ**, मैथिली **झिझिया**, नेवार **लाखे र इन्द्रजात्रा**, हिमाली **ल्होसार**।",
        "**धार्मिक सहिष्णुता:** पशुपतिनाथ, स्वयम्भूनाथ, मुक्तिनाथ, जानकी मन्दिर, लुम्बिनी — अनेकतामा एकता नेपाली पहिचान।",
      ]),
    ],
    lessonEn: [
      p(
        "Nepal's living intangible heritage spans **Panche Baja** (5 folk instruments), **Sarangi**, **Madal**, **Chyabrung** (Kirat), **Deuda** (Sudurpashchim/Karnali), **Sorathi/Ghatu** (Gandaki), and **Mithila Painting**—held together by deep **religious tolerance** across Hindu, Buddhist, Kirat, Islam, and Christian traditions.",
      ),
    ],
    noteNe: [
      p(
        "**पञ्चैबाजा (५ बाजा):** दमाहा, ट्याम्को, सहनाई, झ्याली (झ्याम्टा), नरसिंहा (र कर्नाल पनि)। **नौमती बाजा** मा ९ ओटा बाजा हुन्छन्।",
      ),
    ],
    noteEn: [
      p(
        "Match region to folk dance: **Deuda** (Far/Mid-West), **Dhaan Naach** (Eastern hills), **Mithila Art** (Janakpur/Madhesh), **Sakela** (Kirat).",
      ),
    ],
    exampleNe: [
      p("लिम्बू समुदायको च्याब्रुङ नाच र सुदूरपश्चिमको देउडा नाच कुन–कुन क्षेत्रका पहिचान हुन् ?"),
      step(1, "**च्याब्रुङ / धाननाच:** कोशी (पूर्वी पहाडी क्षेत्र); **देउडा:** कर्णाली र सुदूरपश्चिम प्रदेश।"),
    ],
    exampleEn: [
      p("Name the 5 traditional instruments making up the Panche Baja."),
      step(1, "Damaha, Tyamko, Jhyali (cymbals), Sahanai (wind pipe), and Narsinha."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "नेपालको सुदूरपश्चिम र कर्णाली प्रदेशमा सामूहिक रूपमा हात जोडी गोलो घेरामा गाइने र नाचिने प्रसिद्ध लोकनृत्य कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which traditional circle song-and-dance belongs authentically to Sudurpashchim and Karnali provinces of Nepal?",
        ),
      ],
      options: [
        opt("a", "सकेला (Sakela)", "Sakela"),
        opt("b", "देउडा (Deuda)", "Deuda"),
        opt("c", "चर्या नृत्य (Charya)", "Charya"),
        opt("d", "झिझिया (Jhijhiya)", "Jhijhiya"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "सकेला पूर्वी किराँत समुदायको हो।", en: "Sakela is eastern Kirat heritage." },
          c: {
            ne: "चर्या नृत्य काठमाडौँ उपत्यकाको नेवार बौद्ध परम्परा हो।",
            en: "Charya belongs to Kathmandu Valley.",
          },
          d: { ne: "झिझिया तराई/मधेसको प्रसिद्ध नृत्य हो।", en: "Jhijhiya belongs to Mithila/Madhesh." },
        }),
        explanation: {
          ne: [p("**देउडा** कर्णाली र सुदूरपश्चिम प्रदेशको जीवन्त लोकसंस्कृति हो।")],
          en: [p("**Deuda** is the iconic communal folk dance/song of Sudurpashchim and Karnali.")],
        },
      },
    },
  },
  {
    parentCode: "soc-04-social-problems",
    code: "soc-t4-social-evils-trafficking-drugs-dowry",
    titleNe: "सामाजिक समस्या (मानव बेचबिखन, लागूऔषध, दाइजो, छाउपडी) र समाधान",
    titleEn: "Eradicating Social Evils: Human Trafficking, Drugs, Dowry & Chhaupadi",
    prefix: "SEE Social 4: Social Problems & Reform",
    lessonNe: [
      p(
        "समाजको प्रगतिमा बाधक कुरीति र अपराधहरू: **मानव बेचबिखन** (आकर्षक जागिरको प्रलोभन — माइती नेपाल जस्ता संस्था र प्रहरीद्वारा रोकथाम), **लागूऔषध दुर्व्यसन** (साथीसङ्गतको दबाब/कौतुहल), **दाइजो प्रथा**, **छाउपडी** (मुलुकी अपराध संहिता २०७४ द्वारा दण्डनीय), र **जातीय छुवाछूत**।",
      ),
    ],
    lessonEn: [
      p(
        "Under Nepal's **National Penal Code 2074 BS**, practices like **Chhaupadi** (menstrual isolation), **untouchability**, **dowry compulsion**, and **child marriage (below 20)** are criminal offences. Prevention pairs strict enforcement with girls' education, youth counselling, and border vigilance (**Maiti Nepal**).",
      ),
    ],
    noteNe: [p("नेपालको कानुनअनुसार केटा र केटी दुवैको **विवाह गर्ने न्यूनतम कानुनी उमेर २० वर्ष** पूरा भएको हुनुपर्छ।")],
    noteEn: [
      p(
        "Legal marriage age in Nepal for both men and women is **20 years**—marriages below 20 are legally voidable and punishable.",
      ),
    ],
    exampleNe: [
      p("किशोर–किशोरीलाई लागूऔषध दुर्व्यसनबाट जोगाउने ३ प्रभावकारी उपाय लेख्नुहोस्।"),
      step(
        1,
        "(१) नकारात्मक साथी दबाबलाई स्पष्ट *'नाइँ'* भन्न सिकाउने, (२) खेलकुद/कला र सिर्जनात्मक क्लबमा संलग्न गराउने, (३) परिवार र विद्यालयबिच खुला संवाद कायम राख्ने।",
      ),
    ],
    exampleEn: [
      p(
        "State two legal provisions protecting Nepali citizens against caste discrimination & untouchability.",
      ),
      step(
        1,
        "Constitution Article 24 (Right against Untouchability and Discrimination) + Caste-based Discrimination and Untouchability Act 2068 BS.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p("नेपालको विद्यमान कानुनअनुसार विवाह गर्नका लागि महिला र पुरुष दुवैको न्यूनतम कति वर्ष उमेर पूरा भएको हुनुपर्छ ?"),
      ],
      en: [
        p(
          "Under current Nepali law, what is the minimum legal age (in years) to marry for both women and men?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 20,
        tolerance: 0,
        unit: "years",
        explanation: {
          ne: [p("मुलुकी देवानी संहिता २०७४ अनुसार विवाहका लागि न्यूनतम उमेर २० वर्ष तोकिएको छ।")],
          en: [p("Muluki Civil Code 2074 sets the legal minimum marriage age at 20 years.")],
        },
      },
    },
  },
  {
    parentCode: "soc-05-civic-sense",
    code: "soc-t5-legislature-executive-judiciary-election",
    titleNe: "राज्यका ३ अङ्ग (व्यवस्थापिका, कार्यपालिका, न्यायपालिका) र निर्वाचन प्रणाली",
    titleEn: "Legislature, Executive, Judiciary & Nepal Election Commission",
    prefix: "SEE Social 5: Civic Sense & State Organs",
    lessonNe: [
      table(
        ["राज्यको अङ्ग", "संवैधानिक निकाय", "प्रमुख कार्य"],
        [
          [
            "**व्यवस्थापिका**",
            "सङ्घीय संसद् (प्रतिनिधि सभा + राष्ट्रिय सभा)",
            "कानुन निर्माण, बजेट पारित, सरकार गठन र निगरानी",
          ],
          [
            "**कार्यपालिका**",
            "राष्ट्रपति र प्रधानमन्त्री नेतृत्वको मन्त्रिपरिषद्",
            "कानुन कार्यान्वयन, शान्ति–सुरक्षा र दैनिक प्रशासन",
          ],
          [
            "**न्यायपालिका**",
            "सर्वोच्च, उच्च (७), जिल्ला (७७) अदालत",
            "न्याय निरूपण, संविधान व्याख्या र मौलिक हक संरक्षण",
          ],
        ],
        "शक्ति सन्तुलन र नियन्त्रण प्रणाली",
      ),
      p(
        "**मतदान अधिकार:** १८ वर्ष पूरा नेपाली नागरिक; निर्वाचन आयोगले प्रत्यक्ष (FPTP) र समानुपातिक (PR) दुवै प्रणालीबाट चुनाव सञ्चालन गर्छ।",
      ),
    ],
    lessonEn: [
      p(
        "**Separation of Powers** distributes authority across **Legislature** (enacts laws/budgets), **Executive** (Cabinet led by PM enforces laws), and an **Independent Judiciary** (Supreme, 7 High, and 77 District Courts guaranteeing Fundamental Rights). Voting eligibility begins at age **18**.",
      ),
    ],
    noteNe: [
      p(
        "संविधानको अन्तिम व्याख्याता र रक्षक **सर्वोच्च अदालत** हो; असंवैधानिक कानुन बदर गर्ने अधिकार (**Judicial Review**) सर्वोच्चसँग हुन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Nepal's federal cabinet is capped by the Constitution (Art. 76) at **a maximum of 25 ministers** (including PM and Ministers of State).",
      ),
    ],
    exampleNe: [
      p("यदि संसद्ले बनाएको कानुन संविधानसँग बाझिएमा कसले खारेज (अमान्य) घोषणा गर्न सक्छ ?"),
      step(
        1,
        "**सर्वोच्च अदालतको संवैधानिक इजलास (Supreme Court Constitutional Bench)** ले न्यायिक पुनरावलोकन मार्फत खारेज गर्न सक्छ।",
      ),
    ],
    exampleEn: [
      p("What is the constitutional cap on total members in Nepal's Federal Council of Ministers?"),
      step(1, "Maximum **25 ministers** (Constitution Article 76(9))."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("नेपालमा मतदाता सूचीमा नाम दर्ता गरी आम निर्वाचनमा भोट हाल्न पाउने न्यूनतम उमेर कति वर्ष हो ?")],
      en: [
        p("What is the minimum voting age (in years) for Nepali citizens in national and local elections?"),
      ],
      answer: {
        type: "numeric",
        value: 18,
        tolerance: 0,
        unit: "years",
        explanation: {
          ne: [p("नेपालको संविधानअनुसार १८ वर्ष पूरा भएको नेपाली नागरिकले मतदान गर्न पाउँछन्।")],
          en: [p("Nepali citizens aged 18 years and above are eligible to vote.")],
        },
      },
    },
  },
  {
    parentCode: "soc-06-our-earth",
    code: "soc-t6-climatic-regions-continents-time-calc",
    titleNe: "विश्वका प्रमुख हावापानी क्षेत्र, महादेश र देशान्तर–समय गणना",
    titleEn: "World Climatic Zones, Continents & Longitude-Time Calculations",
    prefix: "SEE Social 6: World Geography & Time Calc",
    lessonNe: [
      p(
        "पृथ्वीमा २४ घण्टामा $360^\\circ$ घुम्ने भएकाले **$15^\\circ$ देशान्तर = १ घण्टा** र **$1^\\circ$ देशान्तर = ४ मिनेट** हुन्छ। ग्रिनविच ($0^\\circ$) भन्दा **पूर्वतिर जाँदा समय जोडिन्छ (+)** र **पश्चिमतिर जाँदा घटाइन्छ (-)**।",
      ),
      list([
        "**प्रमुख हावापानी क्षेत्र:** **भूमध्यरेखीय** (दैनिक मुसलधारे वर्षा — अमेजन/कङ्गो), **सवाना** (अग्ला घाँस — 'विश्वको चिडियाखाना'), **मरुभूमि** (सहारा/गोभी), **भूमध्यसागरीय** (जाडोमा वर्षा — वाइन/फलफूल), **तुन्द्रा** (अत्यन्त चिसो ध्रुवीय)।",
      ]),
    ],
    lessonEn: [
      p(
        "Compute local time worldwide effortlessly: Earth rotates $360^\\circ$ in $24\\text{ hours} \\implies$ **$15^\\circ = 1\\text{ hour}$** and **$1^\\circ = 4\\text{ minutes}$**. Move **East $\\to$ Add time** (`E.G.A.`); move **West $\\to$ Subtract time** (`W.L.S.`). Nepal sits at $86^\\circ 15'\\text{ E} = \\text{GMT} + 5\\text{ hr } 45\\text{ min}$.",
      ),
    ],
    noteNe: [
      p(
        "**पाम्पास (अर्जेन्टिना)**, **प्रेयरी (उत्तर अमेरिका)** र **स्टेप्स (युरेसिया)** विश्वका प्रमुख शीतोष्ण घाँसे मैदान ('अन्न भण्डार') हुन्।",
      ),
    ],
    noteEn: [
      p("Mediterranean climate features **wet winters and dry summers** (citrus fruits, olives, grapes)."),
    ],
    exampleNe: [
      p(
        "लन्डन ($0^\\circ$) मा मध्याह्न १२:०० बज्दा काठमाडौँ ($\\text{GMT} + 5:45$) मा कति बज्छ ? र $45^\\circ$ पूर्व देशान्तरमा कति बज्छ ?",
      ),
      step(1, "काठमाडौँमा $12:00 + 5:45 = \\text{साँझ } 5:45$ PM।"),
      step(2, "$45^\\circ \\div 15 = +3$ घण्टा पूर्व $\\implies 12:00 + 3 = \\text{दिउँसो } 3:00$ PM।"),
    ],
    exampleEn: [
      p(
        "When it is 12:00 Noon at Greenwich ($0^\\circ$), what is the local solar time at $30^\\circ\\text{ W}$?",
      ),
      step(
        1,
        "$30^\\circ / 15 = 2\\text{ hours}$ West $\\implies 12:00 - 2:00 = \\mathbf{10:00\\text{ AM}}$. ",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि ग्रिनविच ($0^\\circ$) मा दिउँसो **१२:०० बजे** छ भने **$60^\\circ$ पूर्वी देशान्तर** मा दिउँसो कति बजेको (घण्टा एकाइमा, १२–घण्टे पिएम समय) हुन्छ ?",
        ),
      ],
      en: [
        p(
          "When it is 12:00 Noon at Greenwich ($0^\\circ$), what PM hour (1–12) is it at $60^\\circ\\text{ East}$ longitude?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 4,
        tolerance: 0,
        unit: "PM",
        explanation: {
          ne: [p("$60^\\circ \\div 15^\\circ = +4$ घण्टा पूर्व $\\implies 12 + 4 = 4:00\\text{ PM}$।")],
          en: [p("$60 / 15 = 4$ hours ahead (East) $\\implies$ 4 PM.")],
        },
      },
    },
  },
  {
    parentCode: "soc-07-our-past",
    code: "soc-t7-modern-nepal-democracy-timeline",
    titleNe: "नेपालको आधुनिक इतिहास: २००७ देखि २०७२ संविधानसम्मको समयरेखा",
    titleEn: "Modern History of Nepal: 1951 Revolution to 2015 Republic Constitution",
    prefix: "SEE Social 7: Modern Nepal History",
    lessonNe: [
      table(
        ["वि.सं. मिति", "ऐतिहासिक घटना"],
        [
          ["**२००७ फागुन ७**", "१०४ वर्षे राणा शासन अन्त्य र प्रजातन्त्र घोषणा (त्रिभुवन घोषणा)"],
          ["**२०१७ पुस १ / २०३६**", "बहुदलीय संसद् विघटन भई पञ्चायती व्यवस्था; २०३७ जनमत सङ्ग्रह"],
          ["**२०४६ चैत्र २६**", "प्रथम जनआन्दोलनको विजय र बहुदलीय प्रजातन्त्र पुनःस्थापना"],
          ["**२०६२/६३ (वैशाख ११)**", "दोस्रो जनआन्दोलन सफल; २०६५ जेठ १५ मा **सङ्घीय लोकतान्त्रिक गणतन्त्र** स्थापना"],
          ["**२०७२ असोज ३**", "संविधान सभाबाट ऐतिहासिक **नेपालको संविधान** जारी"],
        ],
        "नेपालका राजनीतिक परिवर्तनका मुख्य कोसेढुङ्गा",
      ),
    ],
    lessonEn: [
      p(
        "Trace Nepal's modern democratic timeline cleanly from **Falgun 7, 2007 BS (end of Rana autocracy)** $\\to$ **2017 BS Panchayat** $\\to$ **2046 BS Jana Andolan I (Multiparty Democracy)** $\\to$ **2062/63 BS Jana Andolan II & 2065 BS Republic** $\\to$ **Ashwin 3, 2072 BS Federal Democratic Republican Constitution**.",
      ),
    ],
    noteNe: [
      p(
        "नेपालका प्रथम निर्वाचित प्रधानमन्त्री **विश्वेश्वरप्रसाद कोइराला** (२०१६) र राणा शासन अन्त्यपछिका अन्तिम राणा प्र.म. **मोहनशमशेर** हुन्।",
      ),
    ],
    noteEn: [
      p(
        "Also in world history: **World War I (1914–1918)** triggered by Sarajevo assassination; **World War II (1939–1945)** ended with UN formation (Nepali Gurkha soldiers fought bravely in both!).",
      ),
    ],
    exampleNe: [
      p("वि.सं. २०४६ को जनआन्दोलन र २०६२/६३ को जनआन्दोलन बिच मुख्य राजनीतिक उपलब्धि भिन्नता लेख्नुहोस्।"),
      step(
        1,
        "२०४६ ले संवैधानिक राजतन्त्रसहित **बहुदलीय प्रजातन्त्र** पुनःस्थापना गर्‍यो; २०६२/६३ ले **सङ्घीय लोकतान्त्रिक गणतन्त्र** र संविधानसभा सुनिश्चित गर्‍यो।",
      ),
    ],
    exampleEn: [
      p("When was Nepal officially declared a Federal Democratic Republic by the Constituent Assembly?"),
      step(1, "**Jestha 15, 2065 BS (28 May 2008)**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नेपालमा १०४ वर्षे जहाँनिया राणा शासनको अन्त्य भई प्रजातन्त्र स्थापना भएको दिन कुन हो ?")],
      en: [
        p(
          "On which historic Bikram Sambat date did the 104-year Rana autocracy end and democracy begin in Nepal?",
        ),
      ],
      options: [
        opt("a", "२००७ फागुन ७", "Falgun 7, 2007 BS"),
        opt("b", "२०१७ पुस १", "Poush 1, 2017 BS"),
        opt("c", "२०४६ चैत्र २६", "Chaitra 26, 2046 BS"),
        opt("d", "२०७२ असोज ३", "Ashwin 3, 2072 BS"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: { ne: "२०१७ पुस १ मा पञ्चायत सुरु भएको हो।", en: "Marked the start of Panchayat." },
          c: {
            ne: "२०४६ चैत्र २६ मा बहुदल पुनःस्थापना भएको हो।",
            en: "Restored multiparty democracy from Panchayat.",
          },
          d: { ne: "२०७२ असोज ३ मा नयाँ संविधान जारी भएको हो।", en: "Promulgated the 2015 Constitution." },
        }),
        explanation: {
          ne: [p("वि.सं. २००७ फागुन ७ गते राजा त्रिभुवनको शाही घोषणासँगै राणा शासन समाप्त भई प्रजातन्त्र आयो।")],
          en: [p("**Falgun 7, 2007 BS (18 Feb 1951)** ended Rana rule and inaugurated Nepali democracy.")],
        },
      },
    },
  },
  {
    parentCode: "soc-08-economic-activities",
    code: "soc-t8-cooperatives-insurance-trade-plan",
    titleNe: "सहकारी प्रणाली, बिमा (Insurance) र पञ्चवर्षीय आर्थिक योजना",
    titleEn: "Cooperatives, Life/Non-Life Insurance & Economic Planning",
    prefix: "SEE Social 8: Cooperatives & Insurance",
    lessonNe: [
      list([
        "**सहकारी (Cooperative):** *'एकका लागि सबै र सबैका लागि एक'* — नेपालको संविधानले सार्वजनिक, निजी र **सहकारी** लाई अर्थतन्त्रका तीन खम्बा मानेको छ।",
        "**बिमा (Insurance):** जीवन बिमा (सुरक्षा + बचत) र निर्जीवन बिमा (आगलागी, सवारी दुर्घटना, कृषि/बाली बिमा) ले अनपेक्षित क्षतिबाट आर्थिक सुरक्षा दिन्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "Nepal's Constitution recognises **Public, Private, and Cooperative** sectors as three economic pillars. **Cooperatives** pool local savings for small farmers/entrepreneurs (`one for all, all for one`), while **Insurance** (Life, Vehicle, Crop/Livestock) transfers catastrophic financial risk.",
      ),
    ],
    noteNe: [
      p(
        "बिमा गर्दा नियमित तिर्नुपर्ने किस्ता **प्रिमियम (Premium)** हो र प्रिमियम तिर्ने करार पत्र **बिमा पोलिसी (Policy)** हो।",
      ),
    ],
    noteEn: [
      p(
        "Agricultural & Livestock Insurance carries government premium subsidy in Nepal to protect farmers from flood, hail, or livestock loss.",
      ),
    ],
    exampleNe: [
      p("किसानका लागि बाली तथा पशुपक्षी बिमा किन महत्त्वपूर्ण छ ?"),
      step(
        1,
        "असिना, बाढी वा रोगले बाली/गाईभैँसी नष्ट हुँदा बिमा कम्पनीबाट क्षतिपूर्ति पाइने हुँदा किसानको ऋण डुब्ने जोखिम टर्छ।",
      ),
    ],
    exampleEn: [
      p("State the core founding principle behind Cooperatives (Sahakari)."),
      step(
        1,
        "**Democratic member control & mutual self-help** (*Each for all and all for each*) rather than pure shareholder profit maximisation.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नेपालको संविधान २०७२ ले राष्ट्रिय अर्थतन्त्रका तीन मुख्य खम्बाका रूपमा कुन–कुन क्षेत्रलाई स्वीकार गरेको छ ?")],
      en: [p("What are the three economic pillars recognised in Nepal's Constitution 2072?")],
      options: [
        opt("a", "सार्वजनिक, निजी र सहकारी", "Public, Private, and Cooperative"),
        opt("b", "कृषि, खानी र सैन्य", "Agriculture, Mining, and Military"),
        opt("c", "केवल सरकारी उद्योग मात्र", "State-owned enterprises only"),
        opt("d", "विदेशी दाता र बैंक मात्र", "Foreign Aid and Commercial Banks only"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: { ne: "संविधानमा सैन्य आर्थिक खम्बा होइन।", en: "Military is not a constitutional economic pillar." },
          c: {
            ne: "नेपालमा मिश्रित तीन-खम्बे अर्थनीति छ।",
            en: "Nepal explicitly adopts a three-pillar mixed economy.",
          },
          d: { ne: "गलत वर्गीकरण।", en: "Incorrect classification." },
        }),
        explanation: {
          ne: [p("संविधानको धारा ५०(३) अनुसार **सार्वजनिक, निजी र सहकारी** तीन खम्बा हुन्।")],
          en: [p("Nepal adopts the three-pillar economy: **Public, Private, and Cooperative**.")],
        },
      },
    },
  },
  {
    parentCode: "soc-09-international-relations",
    code: "soc-t9-nepal-foreign-policy-un-peacekeeping",
    titleNe: "नेपालको परराष्ट्र नीति, पञ्चशील सिद्धान्त र UN शान्ति सेना",
    titleEn: "Nepal Foreign Policy, Panchasheel Principles & UN Peacekeeping",
    prefix: "SEE Social 9: Foreign Policy & UN Peace",
    lessonNe: [
      p(
        "नेपालको परराष्ट्र नीतिको मूल आधार **असंलग्नता (Non-Alignment)**, संयुक्त राष्ट्रसंघको बडापत्र, अन्तर्राष्ट्रिय कानुन र **पञ्चशीलका ५ सिद्धान्त** हुन्:",
      ),
      list([
        "(१) पारस्परिक अखण्डता र सार्वभौमिकताको सम्मान,",
        "(२) अनाक्रमण (कुनै देशमाथि आक्रमण नगर्ने),",
        "(३) आन्तरिक मामिलामा अहस्तक्षेप,",
        "(४) समानता र पारस्परिक लाभ,",
        "(५) शान्तिपूर्ण सहअस्तित्व।",
      ]),
      p(
        "नेपाल सन् **१९५८ (लेबनान मिसन)** देखि संयुक्त राष्ट्रसंघीय **शान्ति सेना (Blue Helmets)** मा विश्वकै अग्रणी योगदानकर्ता राष्ट्र हो।",
      ),
    ],
    lessonEn: [
      p(
        "Land-linked between India and China, Nepal conducts an independent foreign policy anchored on **Non-Alignment**, the UN Charter, and the **Five Principles of Peaceful Coexistence (Panchasheel)**. Since **1958**, Nepal has ranked among the world's top contributors to **UN Peacekeeping Operations**.",
      ),
    ],
    noteNe: [
      p("नेपालको संविधानको धारा ५१(ड) मा **विश्व शान्ति** र **सन्तुलित कूटनीति** को स्पष्ट निर्देशक सिद्धान्त राखिएको छ।"),
    ],
    noteEn: [
      p(
        "**BIMSTEC** connects South & Southeast Asian Bay of Bengal states (Nepal, India, Bhutan, Bangladesh, Sri Lanka, Myanmar, Thailand).",
      ),
    ],
    exampleNe: [
      p("नेपाली सेनाले शान्ति स्थापनामा विश्वमै उच्च सम्मान पाउनुको मुख्य कारण के हो ?"),
      step(1, "अनुशासन, कठिन भूगोलमा काम गर्ने क्षमता, निष्पक्ष व्यवहार र सन् १९५८ देखिको निरन्तर योगदान।"),
    ],
    exampleEn: [
      p("List the 5 principles of Panchasheel concisely."),
      step(
        1,
        "Mutual respect for sovereignty/territory; Non-aggression; Non-interference in internal affairs; Equality & mutual benefit; Peaceful coexistence.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "शान्तिपूर्ण सहअस्तित्वमा आधारित 'पञ्चशील' (Panchasheel) सिद्धान्तमा जम्मा कति ओटा आधारभूत सिद्धान्त समेटिएका छन् ?",
        ),
      ],
      en: [
        p(
          "How many core principles make up the **Panchasheel** doctrine of peaceful international coexistence?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 5,
        tolerance: 0,
        explanation: {
          ne: [p("नाम 'पञ्चशील' ले नै ५ ओटा शान्तिपूर्ण सहअस्तित्वका सिद्धान्त जनाउँछ।")],
          en: [p("Panchasheel literally means **Five Principles** of Peaceful Coexistence.")],
        },
      },
    },
  },

  // ── Compulsory Nepali (4 High-Search SEE Modules) ──────────────────────────
  {
    parentCode: "nep-16-aayam",
    code: "nep-t1-padabarga-shabda-nirmaan",
    titleNe: "पदवर्ग पहिचान (नाम, सर्वनाम, विशेषण, क्रिया, अव्यय) र शब्द निर्माण",
    titleEn: "Nepali Grammar: Parts of Speech (Padabarga) & Samas/Upasarga",
    prefix: "SEE Nepali 1: Padabarga & Word Formation",
    lessonNe: [
      p(
        "SEE नेपाली व्याकरणमा वाक्यका रेखांकित शब्दको **पदवर्ग** र **उपसर्ग/प्रत्यय/समास** बाट शब्द निर्माण अनिवार्य सोधिन्छ:",
      ),
      table(
        ["पदवर्ग / प्रक्रिया", "पहिचान सूत्र", "उदाहरण"],
        [
          ["नाम / सर्वनाम", "कुनै वस्तु/भावको नाम; नामको सट्टा आउने शब्द", "*हिमाल, मित्रता* / *उनी, जो, त्यो*"],
          ["विशेषण", "नाम/सर्वनामको गुण, संख्या वा परिमाण (`कस्तो/कति?`)", "*अग्लो पहाड, तीन किताब, मिहिनेती*"],
          [
            "क्रियाविशेषण र निपात",
            "क्रियाको समय/रीति (`कहिले/कसरी?`); जोड दिने *पो, त, नि, नै*",
            "*हिजो, छिट्टै, तल* / *म **त** जान्छु* (**निपात**)",
          ],
          [
            "उपसर्ग / प्रत्यय / समास",
            "सुरुमा जोडिने (`अ, प्र, सु, बे`), अन्त्यमा (`ता, ई, आली`), दुई शब्द जोडिने (`द्वन्द्व, तत्पुरुष`)",
            "*अ+ज्ञान = अज्ञान*; *माया+आलु = मायालु*; *दाजुभाइ (द्वन्द्व)*",
          ],
        ],
        "SEE नेपाली व्याकरण पदवर्ग तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Master SEE Nepali Grammar **Padabarga (9 parts of speech)** cleanly by testing the underlined word's question role in context: Does it modify a noun (*Visheshan* — Adjective), modify a verb (*Kriyavisheshan* — Adverb), link two clauses (*Samyojak* — Conjunction), or add emotional emphasis (*Nipat*: `नै, त, पो, नि, रे, खै`)?",
      ),
    ],
    noteNe: [
      p(
        "**निपात (`पो, त, नि, रे, नै, खै`)** र **संयोजक (`र, तर, किनभने, अनि`)** नझुक्किनुहोस्: दुई वाक्य जोड्ने शब्द *संयोजक* र अर्थमा बल/भाव थप्ने शब्द *निपात* हो!",
      ),
    ],
    noteEn: [
      p(
        "Sandhi vs Samas: **Sandhi** joins adjacent sounds (*विद्या + आलय = विद्यालय*), whereas **Samas** drops case endings (*विभक्ति*) to merge whole words (*राजाको पुत्र = राजपुत्र — तत्पुरुष समास*).",
      ),
    ],
    exampleNe: [
      p("वाक्यमा रेखांकित शब्द चिन्नुहोस्: *'ऊ **हिजो** **अग्लो** डाँडामा चढ्यो **र** **पो** रमायो।'*"),
      step(1, "**हिजो** = समय बुझाउने क्रियाविशेषण; **अग्लो** = डाँडाको गुण बुझाउने विशेषण।"),
      step(2, "**र** = दुई वाक्य जोड्ने संयोजक; **पो** = भाव जोड्ने निपात।"),
    ],
    exampleEn: [
      p("Identify the word-formation type in *असफल* and *हिमालय*."),
      step(1, "*अ + सफल* = **उपसर्ग** (prefix `अ`); *हिम + आलय* = **सन्धि / समास** (Hima's abode)."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("वाक्य *'तिमी **त** साह्रै मिहिनेती रहेछौ!'* मा रेखांकित शब्द **'त'** कुन पदवर्गमा पर्दछ ?")],
      en: [
        p("In the Nepali sentence *'तिमी **त** साह्रै मिहिनेती रहेछौ!'*, what grammatical category is **'त'**?"),
      ],
      options: [
        opt("a", "संयोजक (Conjunction)", "Samyojak (Conjunction)"),
        opt("b", "निपात (Emphatic particle)", "Nipat (Particle)"),
        opt("c", "नामयोगी (Postposition)", "Namyogi (Postposition)"),
        opt("d", "सर्वनाम (Pronoun)", "Sarvanam (Pronoun)"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "'त' ले दुई उपवाक्य जोडेको छैन।", en: "It does not link two clauses." },
          c: {
            ne: "'सँग, भित्र, पछाडि' जस्ता शब्द नामयोगी हुन्।",
            en: "Namyogi attaches after nouns like 'भित्र / सँग'.",
          },
          d: { ne: "'तिमी' सर्वनाम हो, 'त' होइन।", en: "'तिमी' is the pronoun." },
        }),
        explanation: {
          ne: [p("**निपात** (`त, पो, नि, नै, रे`) ले वाक्यमा अतिरिक्त भाव वा जोड दिन्छ।")],
          en: [p("Particles (`त, पो, नि, नै, रे`) add emphasis and are classified as **Nipat**.")],
        },
      },
    },
  },
  {
    parentCode: "nep-16-aayam",
    code: "nep-t2-kaal-paksha-vachya-kathan",
    titleNe: "नेपाली काल–पक्ष, वाच्य (कर्तृ/कर्म/भाव), करण–अकरण र वाक्य संश्लेषण",
    titleEn: "Nepali Tense/Aspect, Voice (Vachya) & Sentence Transformation",
    prefix: "SEE Nepali 2: Kaal, Paksha & Vachya",
    lessonNe: [
      list([
        "**तीन काल, ५ पक्ष:** सामान्य (*लेख्छ*), अपूर्ण (*लेख्दै छ*), पूर्ण (*लेखेको छ*), अभ्यस्त भूत (*लेख्थ्यो*), अज्ञात भूत (*लेखेछ*)!",
        "**वाच्य (Vachya):** **कर्तृवाच्य** (कर्ताप्रधान — *रामले भात खायो*), **कर्मवाच्य** (सकर्मक क्रिया + 'द्वारा/बाट' — *रामद्वारा भात खाइयो*), **भाववाच्य** (अकर्मक क्रिया + तृतीय एकवचन पुल्लिङ्ग — *आफू त मज्जाले हाँसियो*)।",
        "**करण–अकरण (सकारात्मक↔नकारात्मक):** क्रियामा *न* थपेर/हटाएर अर्थ नबिगारी बनाउने (*सबैले मद्दत गरे $\\to$ कसैले मद्दत गरेनन् / कोही असहयोगी बनेनन्*)।",
      ]),
    ],
    lessonEn: [
      p(
        "SEE Nepali Grade 10 tests clean transformations across **Vachya** (using `-इयो / -इन्छ` passive inflection with optional `द्वारा/बाट`), **Agyat Bhoot** (`-एछ / -इछ` sudden discovery past!), **Abhyasta Bhoot** (`-थ्यो / -थिन्` past habit), and **Preranakriya** (causative `-आउ`) without altering intended meaning.",
      ),
    ],
    noteNe: [
      p(
        "कर्म नहुने **अकर्मक क्रिया** (सुत्नु, हाँस्नु, हिँड्नु) को वाच्य परिवर्तन सधैँ **भाववाच्य** हुन्छ जहाँ कर्ता नदेखिए पनि क्रिया एकवचन तटस्थ (*सुतियो, हाँसियो*) हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "Notice *'ले'* case marker disappears in Karmavachya/Bhavavachya (`भाइले किताब पढ्यो → भाइद्वारा किताब पढियो`).",
      ),
    ],
    exampleNe: [
      p("रूपान्तरण गर्नुहोस्: (क) *म बाल्यकालमा कथा सुन्थेँ।* (सामान्य भूत) (ख) *बहिनीले चिठी लेखिन्।* (कर्मवाच्य)"),
      step(1, "(क) सामान्य भूत: **मैले बाल्यकालमा कथा सुनेँ।**"),
      step(2, "(ख) कर्मवाच्य: **बहिनीद्वारा चिठी लेखियो।**"),
    ],
    exampleEn: [
      p("Identify the aspect of *'पानी परेछ!'* (said upon stepping outside and seeing wet streets)."),
      step(1, "**अज्ञात भूतकाल (Agyat Bhoot)** — discovering an unseen past action through present evidence."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("अभिव्यक्ति *'ऊ साँझपख घर पुगेछ'* नेपाली व्याकरणको कुन काल र पक्षमा पर्दछ ?")],
      en: [p("Which Nepali tense and aspect does *'ऊ साँझपख घर पुगेछ'* represent?")],
      options: [
        opt("a", "अभ्यस्त भूत (Past habitual)", "Abhyasta Bhoot"),
        opt("b", "अज्ञात भूत (Mirative/Unknown past)", "Agyat Bhoot"),
        opt("c", "अपूर्ण वर्तमान (Present continuous)", "Apurna Vartaman"),
        opt("d", "सम्भाव्य भविष्यत्", "Sambhavya Bhavishyat"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "अभ्यस्त भूतमा '-थ्यो' प्रत्यय ('पुग्थ्यो') लाग्छ।", en: "Abhyasta Bhoot ends with '-थ्यो'." },
          c: { ne: "अपूर्ण वर्तमानमा 'पुग्दै छ' हुन्छ।", en: "Apurna Vartaman uses '-दै छ'." },
          d: { ne: "भविष्यत्‌मा 'पुग्ला' हुन्छ।", en: "Sambhavya ends with '-ला'." },
        }),
        explanation: {
          ne: [p("प्रत्यक्ष नदेखी पछि थाहा पाउँदा **अज्ञात भूत (`-एछ`)** प्रयोग हुन्छ।")],
          en: [p("`-एछ` expresses **अज्ञात भूत (Agyat Bhoot)**—discovering a completed past event later.")],
        },
      },
    },
  },
  {
    parentCode: "nep-10-byabasayik-chithi",
    code: "nep-t3-nibedan-byabasayik-chithi-samiksha",
    titleNe: "व्यावहारिक लेखन: निवेदन, व्यावसायिक चिठी, वादविवाद र प्रतिवेदन",
    titleEn: "Nepali Functional Writing: Application, Business Letter & Report",
    prefix: "SEE Nepali 3: Functional Writing",
    lessonNe: [
      list([
        "**आधिकारिक निवेदन / व्यावसायिक चिठी:** (१) दायाँ माथि **मिति**, (२) बायाँ **श्रीमान् प्रधानाध्यापक/अध्यक्ष ज्यू, ठेगाना**, (३) **विषय:** (छोटो स्पष्ट), (४) **महोदय**, (५) सभ्य अनुरोध र कारण, (६) अन्त्यमा **भवदीय / निवेदक** र नाम–सम्पर्क।",
        "**प्रतिवेदन (Report):** शीर्षक, कार्यक्रमको मिति–स्थान–सहभागी, उद्देश्य, मुख्य गतिविधि र अन्त्यमा **सुझाव/निष्कर्ष** सहित तयार गरिन्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "High-scoring Nepali writing avoids overly flowery filler: keep **date top-right**, polite salutation (**श्रीमान् ..., विषय, महोदय**), 2 concise purpose paragraphs, and proper **शुद्ध हिज्जे (ह्रस्व–दीर्घ, पञ्चम वर्ण, हलन्त)**.",
      ),
    ],
    noteNe: [
      p(
        "व्यावहारिक चिठी र निवेदनमा **अनावश्यक भावनात्मक गफ नलेखी** ठ्याक्कै कारण, आवश्यक कागजात वा मिति र समाधान अनुरोध स्पष्ट लेख्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Never confuse **निवेदक** (applicant asking for leave/service) with **भवदीय / आज्ञाकारी** in business/school letters.",
      ),
    ],
    exampleNe: [
      p("विद्यालय पुस्तकालयमा विज्ञान पुस्तक थप्न प्रधानाध्यापकलाई निवेदन लेख्दा विषय पंक्ति कस्तो हुनुपर्छ ?"),
      step(1, "**विषय: पुस्तकालयमा विज्ञान तथा गणित सन्दर्भ पुस्तक थपिदिने सम्बन्धमा।**"),
    ],
    exampleEn: [
      p("Order the standard sections of a Nepali formal application (निवेदन)."),
      step(
        1,
        "Date (top-right) $\\to$ Recipient & Address $\\to$ Subject (`विषय:`) $\\to$ Salutation (`महोदय,`) $\\to$ Body & Closing (`निवेदक`).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नेपाली औपचारिक निवेदनमा मिति र प्रापकको ठेगाना पछि मुख्य विषय प्रस्ट पार्न अनिवार्य राखिने खण्ड कुन हो ?")],
      en: [
        p(
          "In a standard Nepali formal application (निवेदन), which line immediately follows the recipient's address to summarise intent?",
        ),
      ],
      options: [
        opt("a", "सन्दर्भ सामग्री सूची", "Bibliography"),
        opt("b", "विषय (Subject)", "विषय (Subject line)"),
        opt("c", "अन्तर्वार्ता प्रश्न", "Interview dialogue"),
        opt("d", "कविता श्लोक", "Poem stanza"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "निवेदनमा सन्दर्भ ग्रन्थ सूची राखिँदैन।", en: "No bibliography is included." },
          c: { ne: "अन्तर्वार्ता प्रश्न अर्कै विधा हो।", en: "Belongs to interview writing." },
          d: { ne: "निवेदन औपचारिक गद्य हो।", en: "Formal prose, not poetry." },
        }),
        explanation: {
          ne: [p("निवेदनमा प्रापकको ठेगाना पछि **`विषय:`** स्पष्ट रूपमा लेखिन्छ।")],
          en: [
            p("Every Nepali official application states a concise **`विषय:`** right after the addressee."),
          ],
        },
      },
    },
  },
  {
    parentCode: "nep-01-ujyalo-yatra",
    code: "nep-t4-nibandha-jiwani-samiksha-alankar",
    titleNe: "नेपाली निबन्ध, जीवनी, समीक्षा र साहित्यिक सौन्दर्य (रस/अलंकार)",
    titleEn: "Nepali Essay, Biography, Literary Appreciation & Grammar Polishing",
    prefix: "SEE Nepali 4: Essay, Biography & Appreciation",
    lessonNe: [
      list([
        "**निबन्ध लेखन (आदि–मध्य–अन्त्य):** आकर्षक उठान + उद्धरण, ३ बुँदागत मध्य अनुच्छेद (प्रमाण/उदाहरण सहित), र मौलिक निष्कर्ष।",
        "**जीवनी (Biography):** जन्म स्थान/मिति, मातापिता, शिक्षा, प्रमुख योगदान र कीर्तिहरू **तथ्यपरक भूतकाल** मा क्रमिक रूपले लेख्ने।",
        "**सप्रसङ्ग व्याख्या र समीक्षा:** (१) **सन्दर्भ** (कवि/लेखक र पाठको नाम), (२) **मूल आशय**, (३) **विशेषता/सन्देश**।",
      ]),
    ],
    lessonEn: [
      p(
        "When writing SEE Nepali **सप्रसङ्ग व्याख्या** (*Contextual explanation*), never jump straight into paraphrase: open by naming the text & author/poet, unpack both literal meaning and deeper moral/patriotic symbol, and praise the stylistic tone cleanly.",
      ),
    ],
    noteNe: [
      p(
        "हिज्जे (शुद्ध लेखन): पदयोग र पदवियोग ध्यान दिनुहोस् (*नाम + सँग/मा/बाट* जोडिन्छ; *सर्वनाम बाहेक अलग शब्द* छुट्याइन्छ)।",
      ),
    ],
    noteEn: [
      p(
        "Always cite accurate author names when reviewing texts like *उज्यालो यात्रा*, *लक्ष्मीप्रसाद देवकोटा*, and *पाब्लो पिकासो*.",
      ),
    ],
    exampleNe: [
      p("'सप्रसङ्ग व्याख्या' को पहिलो परिचय हरफ कसरी सुरु गर्ने ?"),
      step(
        1,
        "*प्रस्तुत गद्यांश/पद्यांश कक्षा १० को अनिवार्य नेपाली पाठ्यपुस्तकको '...' पाठबाट साभार गरिएको हो, जसका रचयिता '...' हुनुहुन्छ।*",
      ),
    ],
    exampleEn: [
      p("Compare **आत्मपरक (Subjective/Reflective)** vs **वस्तुपरक (Objective/Informative)** Nepali essays."),
      step(
        1,
        "**आत्मपरक** uses personal voice and emotional imagery (*मेरो गाउँ*); **वस्तुपरक** relies on facts and logical analysis (*नेपालमा पर्यटन*).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("नेपाली व्याकरणको शुद्ध हिज्जे र लेखन शैलीअनुसार तलकामध्ये कुन वाक्य **शुद्ध** छ ?")],
      en: [p("Which Nepali sentence follows accurate standard spelling and case-marker joining (पदयोग)?")],
      options: [
        opt("a", "उ घर बाट स्कुल गयौ।", "उ घर बाट स्कुल गयौ।"),
        opt("b", "ऊ घरबाट विद्यालय गयो।", "ऊ घरबाट विद्यालय गयो।"),
        opt("c", "उह घर बाट विद्यालय गए।", "उह घर बाट विद्यालय गए।"),
        opt("d", "ऊँ घर बाट बिद्यालय गयो।", "ऊँ घर बाट बिद्यालय गयो।"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "तृतीय एकवचन 'उ' दीर्घ 'ऊ' हुनुपर्छ र 'बाट' नाममा जोडिन्छ ('घरबाट') र क्रिया 'गयो' हुन्छ।",
            en: "Incorrect vowel length, split 'बाट', and wrong verb agreement.",
          },
          c: { ne: "अशुद्ध सर्वनाम र 'बाट' अलग लेखिएको छ।", en: "Wrong pronoun and split case marker." },
          d: { ne: "'ऊ' मा चन्द्रबिन्दु हुँदैन र 'बाट' जोडिन्छ।", en: "Spurious nasal mark and split postposition." },
        }),
        explanation: {
          ne: [p("तेस्रो पुरुष एकवचन सर्वनाम **ऊ** (दीर्घ), विभक्ति जोड्दा **घरबाट**, र शुद्ध **विद्यालय गयो** हुन्छ।")],
          en: [p("Standard Nepali spells singular `ऊ`, joins case `घरबाट`, and writes `विद्यालय गयो`.")],
        },
      },
    },
  },

  // ── Compulsory English SEE Topics (3 Exam Modules) ─────────────────────────
  {
    parentCode: "eng-01-current-affairs",
    code: "eng-see-t1-free-writing-news-brochure-bio",
    titleNe: "SEE Free Writing: समाचार (News), ब्रोसर/पम्प्लेट, सूचना र जीवनी",
    titleEn: "SEE English Free Writing: News Reports, Notices, Brochures & Biographies",
    prefix: "SEE English 1: News, Brochure & Biography",
    lessonNe: [
      p("SEE अङ्ग्रेजी लेखन खण्डमा पूर्ण अङ्क ल्याउन हरेक विधाको ठ्याक्कै ढाँचा (Layout) पालना गर्नुहोस्:"),
      list([
        "**News Report:** Capitalised Headline $\\to$ *Byline & Dateline (Kathmandu, Date:)* $\\to$ Lead paragraph (**Who, What, When, Where**) $\\to$ Details + Eyewitness quote.",
        "**Notice (सूचना बक्स भित्र):** संस्थाको नाम शीर्षक $\\to$ **NOTICE** $\\to$ मिति $\\to$ स्पष्ट सन्देश (कार्यक्रम, समय, स्थान) $\\to$ हस्ताक्षरकर्ता।",
        "**Leaflet / Travel Brochure:** आकर्षक नाम, स्थान/पहुँच, प्रमुख आकर्षण बुँदा, खर्च/सम्पर्क विवरण।",
      ]),
    ],
    lessonEn: [
      p(
        "Never lose formatting marks on SEE Group C/D writing: enclose every **Notice** inside a neat rectangular box, keep **News Stories** in crisp past-tense journalistic prose starting with *Place, Date:*, and turn prompt bullet notes into smooth third-person paragraphs in **Biographies**.",
      ),
    ],
    noteNe: [
      p(
        "जीवनी (Biography) वा कथा लेख्दा दिइएका सबै संकेत शब्द (Clues) अनिवार्य समेट्नुहोस् र भूतकाल ($V_2$) कायम राख्नुहोस्।",
      ),
    ],
    noteEn: [
      p(
        "When writing a **Newspaper Editorial**, avoid personal attacks—maintain a formal, constructive civic tone proposing realistic solutions.",
      ),
    ],
    exampleNe: [
      p("विद्यालय वार्षिक खेलकुद दिवसको सूचना (Notice) का ४ अनिवार्य भाग लेख्नुहोस्।"),
      step(
        1,
        "School Header + **`NOTICE`** + Date + Event/Time/Venue body + Principal/Coordinator signature (all inside a bordered box).",
      ),
    ],
    exampleEn: [
      p(
        "Turn clue *'Parijat – born 1937 Darjeeling – Shirish Ko Phool – Madan Puraskar 2022 BS'* into 2 biography lines.",
      ),
      step(
        1,
        "**Bishnu Kumari Waiba**, popularly known as Parijat, was born in Darjeeling in 1937. Her landmark novel *Shirish Ko Phool* won the prestigious Madan Puraskar in 2022 BS.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("अङ्ग्रेजी समाचार प्रतिवेदन (News Story) को पहिलो अनुच्छेदमा सामान्यतः के समेट्नै पर्छ ?")],
      en: [p("What should the opening lead paragraph of an English news report always answer?")],
      options: [
        opt("a", "कविताको छन्द र अलंकार", "Poetic rhyme scheme"),
        opt("b", "मुख्य तथ्यहरू: को, के, कहिले र कहाँ (5 Ws)", "Core facts: Who, What, When, and Where"),
        opt("c", "लेखकको व्यक्तिगत गोप्य डायरी", "Author's private feelings"),
        opt("d", "बायोडाटा र तलब अपेक्षा", "CV and salary expectations"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "समाचार गद्यमा हुन्छ, कविता होइन।", en: "News is objective prose." },
          c: { ne: "समाचार निष्पक्ष तथ्यमा आधारित हुन्छ।", en: "News avoids private bias." },
          d: { ne: "यो जागिर निवेदनको भाग हो।", en: "Belongs to job applications." },
        }),
        explanation: {
          ne: [p("समाचारको पहिलो अनुच्छेद (Lead) मा नै **Who, What, When, Where** स्पष्ट हुनुपर्छ।")],
          en: [p("Journalistic leads summarise **Who, What, When, Where** immediately.")],
        },
      },
    },
  },
  {
    parentCode: "eng-07-cyber-security",
    code: "eng-see-t2-grammar-transformation-drills",
    titleNe: "SEE व्याकरण रूपान्तरण (Voice, Speech, Tag, Connectives, Conditional)",
    titleEn: "SEE English Exam Grammar: Integrated Transformation Drills",
    prefix: "SEE English 2: Grammar Drills",
    lessonNe: [
      p(
        "SEE प्रश्न नं. ९ र १० मा प्रायः एकैचोटि ५–६ व्याकरण क्षेत्र जाँचिन्छ: **Tag, Voice, Speech, Tense, Relative Pronouns, Causative, Conditional, Prepositions**:",
      ),
      list([
        "**Tense check:** *since/for + time* $\\to$ `has/have been + V₄`; *by next month* $\\to$ `will have + V₃`.",
        "**Tag check:** *Let's* $\\to$ `shall we?`; *Open/Don't* $\\to$ `will you?`; *Nothing* $\\to$ `is it?`; *Hardly* $\\to$ positive tag.",
        "**Conditional check:** `had + V₃` pairs strictly with `would have + V₃`.",
      ]),
    ],
    lessonEn: [
      p(
        "Spot SEE Question 9/10 grammar triggers in 2 seconds: look for **`since`/`yet`** (Perfect), **`seldom`/`nobody`** (Positive Tag), **`get` + person** (`to V₁`), **`have` + thing** (`V₃`), **`made` + person** (bare `V₁`), and **`had + V₃`** (`would have + V₃`).",
      ),
    ],
    noteNe: [
      p(
        "Cloze test (खाली ठाउँ भर्ने) मा पहिले पूरै अनुच्छेद १ पटक पढेर **काल (Present/Past)** यकिन गरेपछि मात्र विकल्प छान्नुहोस्!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Remember bare infinitive after `let`, `make` (active), and `help`: *She made me **cry*** (NEVER *to cry*), whereas passive keeps *to*: *I was made **to cry***.",
      ),
    ],
    exampleNe: [
      p("SEE प्रश्न अभ्यास: (क) *He got his shoes ______ (polish).* (ख) *Nothing can stop us, ______?*"),
      step(1, "(क) `shoes` निर्जीव वस्तु भएकाले `got + thing + V₃` $\\implies$ **polished**।"),
      step(2, "(ख) `Nothing` नकारात्मक र सर्वनाम `it` $\\implies$ **can it?**"),
    ],
    exampleEn: [
      p("Convert into Indirect Speech: *The doctor said to the patient, 'Take this medicine twice daily.'*"),
      step(1, "**The doctor advised the patient to take that medicine twice daily.**"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("सही Causative रूप छान्नुहोस्: *The teacher made the whole class ______ the poem aloud.*")],
      en: [
        p(
          "Select the correct causative verb form: *The teacher made the whole class ______ the poem aloud.*",
        ),
      ],
      options: [
        opt("a", "to read", "to read"),
        opt("b", "read", "read"),
        opt("c", "reading", "reading"),
        opt("d", "reads", "reads"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'made + व्यक्ति' पछि सक्रिय वाक्यमा 'to' राखिँदैन।",
            en: "Active 'make + person' takes bare infinitive without 'to'.",
          },
          c: { ne: "यहाँ कृदन्त (-ing) मिल्दैन।", en: "Gerund/participle is incorrect here." },
          d: { ne: "अन्त्यमा एकवचन '-s' लाग्दैन।", en: "Infinitive has no '-s'." },
        }),
        explanation: {
          ne: [p("सक्रिय `make + person + V₁` सूत्रअनुसार शुद्ध रूप **read** (bare infinitive) हुन्छ।")],
          en: [p("Active causative `make + person` takes bare infinitive **read**.")],
        },
      },
    },
  },
  {
    parentCode: "eng-12-nature-development",
    code: "eng-see-t3-poetry-seen-unseen-passages",
    titleNe: "कविता विश्लेषण (Poetry) र Seen/Unseen गद्यांश उत्तर कौशल",
    titleEn: "SEE Poetry Analysis (Rhymes/Figures) & Comprehension Answers",
    prefix: "SEE English 3: Poetry & Passages",
    lessonNe: [
      p("कविता प्रश्न र पठन बोध (Comprehension) मा प्रयोग हुने प्रमुख साहित्यिक अलंकार र उत्तर रणनीति:"),
      list([
        "**Simile (`like / as` तुलना):** *brave as a lion*; **Metaphor (प्रत्यक्ष रूपक):** *Time is a thief*; **Personification:** निर्जीवमा मानवीय गुण (*The wind whispered*); **Alliteration:** सुरुको व्यञ्जन ध्वनि पुनरावृत्ति (*Peter Piper*)।",
        "**Rhyme Scheme:** प्रत्येक हरफको अन्त्यको ध्वनिअनुसार `AABB`, `ABAB`, वा `ABCB` क्रम चिन्ने।",
      ]),
    ],
    lessonEn: [
      p(
        "Answer SEE seen/unseen comprehension and poem questions crisply: match the tense of the prompt question, paraphrase in clear sentences without lifting unrelated clauses, and identify poetic devices accurately (**Simile** uses `like/as`; **Metaphor** equates directly; **Personification** gives human traits to nature).",
      ),
    ],
    noteNe: [
      p(
        "शब्दार्थ मिलाउने (Word Meaning Matching) प्रश्नमा यदि खोजिएको शब्द बहुवचन वा भूतकालमा छ भने अर्थ पनि सोही व्याकरणिक रूपमा खोज्नुहोस्।",
      ),
    ],
    noteEn: [
      p(
        "When writing a poem summary/theme, identify the **central message**, **speaker's tone**, and **2 concrete images**.",
      ),
    ],
    exampleNe: [
      p(
        "पंक्ति *'The golden daffodils danced cheerfully in the morning breeze'* मा कुन अलंकार (Figure of speech) छ ?",
      ),
      step(1, "फूलले मान्छेझैँ नाचेको (*danced cheerfully*) वर्णन गरिएको हुँदा **Personification** छ।"),
    ],
    exampleEn: [
      p("Determine the rhyme scheme of a 4-line stanza ending in `night / snow / bright / go`."),
      step(1, "`night (A) / snow (B) / bright (A) / go (B)` $\\implies$ **ABAB**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("पंक्ति *'The lonely mountain stood watching the valley sleep'* मा कुन काव्यिक अलंकार प्रयोग भएको छ ?"),
      ],
      en: [
        p(
          "Which figure of speech is illustrated in: *'The lonely mountain stood watching the valley sleep'*?",
        ),
      ],
      options: [
        opt("a", "Simile", "Simile"),
        opt("b", "Personification", "Personification"),
        opt("c", "Onomatopoeia", "Onomatopoeia"),
        opt("d", "Oxymoron", "Oxymoron"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'like' वा 'as' प्रयोग गरी तुलना गरिएको छैन।",
            en: "Simile compares explicitly with 'like' or 'as'.",
          },
          c: { ne: "यहाँ आवाज नक्कल शब्द (buzz, splash) छैन।", en: "Onomatopoeia imitates sound." },
          d: { ne: "विरोधी शब्द जोडी (living dead) होइन।", en: "Oxymoron pairs contradictory terms." },
        }),
        explanation: {
          ne: [
            p(
              "निर्जीव पहाड र उपत्यकालाई 'एक्लो, हेरिरहने, सुत्ने' जस्ता मानवीय गुण दिइएको हुँदा **Personification** हो।",
            ),
          ],
          en: [
            p("Attributing human actions ('watching', 'sleep') to non-human nature is **Personification**."),
          ],
        },
      },
    },
  },
];

/** Populates remaining 22 SEE topics (Economics, Social Studies, Nepali, English). */
export async function seedSeeRemainingTopics(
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
    SEE_REMAINING_TOPICS,
    stats,
    existingTitles,
  );
}

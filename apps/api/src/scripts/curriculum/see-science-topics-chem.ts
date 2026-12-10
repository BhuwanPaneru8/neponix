import {
  callout,
  type DigitalTopicSpec,
  diagram,
  formulaCard,
  list,
  opt,
  p,
  quickCheck,
  step,
  table,
  whyWrong,
} from "./helpers.js";

/**
 * SEE Grade 10 Science & Technology — Units 14–19 (Chemistry).
 * 12 granular, CDC-aligned bilingual topic pages (2 per official unit).
 */
export const SEE_SCIENCE_TOPICS_CHEM: DigitalTopicSpec[] = [
  // ── Unit 14: Classification of Elements ────────────────────────────────────
  {
    parentCode: "sci-14-elements",
    code: "sci-14-t1-modern-periodic-table-trends",
    titleNe: "आधुनिक आवर्त तालिका, पिरियड, ग्रुप र ब्लक",
    titleEn: "Modern Periodic Table: Groups, Periods & s/p/d/f Blocks",
    prefix: "SEE Science Unit 14: Periodic Table Structure",
    lessonNe: [
      p(
        "**हेनरी मोज्लेको आधुनिक आवर्त नियम:** तत्वहरूको भौतिक र रासायनिक गुण तिनीहरूको **परमाणु संख्या (Atomic Number)** को आवधिक फलन (Periodic function) हुन्छ। आधुनिक तालिकामा **७ पिरियड (तेर्सो लहर)** र **१८ ग्रुप (ठाडो स्तम्भ)** छन्:",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "s-Block (Groups 1–2)", detail: "अति सक्रिय धातु (Na, Ca)", tone: "primary" },
            { label: "d-Block (Groups 3–12)", detail: "संक्रमण धातु (Fe, Cu, Zn)", tone: "warning" },
            { label: "p-Block (Groups 13–18)", detail: "अधातु, उपधातु, हेलोजन, निष्क्रिय ग्यास", tone: "success" },
            { label: "f-Block (तलको पङ्क्ति)", detail: "ल्यान्थानाइड र एक्टिनाइड", tone: "neutral" },
          ],
        },
        "आधुनिक आवर्त तालिकाका ४ उपकक्ष ब्लक (s, p, d, f Blocks)",
        "अन्तिम इलेक्ट्रोन जुन उपकक्ष (subshell) मा भरिन्छ, तत्व त्यही ब्लकमा पर्दछ।",
      ),
      list([
        "**ग्रुप I (अल्काली धातु):** बाहिरी कक्षमा १ इलेक्ट्रोन, अत्यन्त क्रियाशील ($Li, Na, K$) — पानीसँग $H_2$ र क्षार बनाउँछन्।",
        "**ग्रुप II (अल्कलाइन अर्थ धातु):** संयोजकता २ ($Be, Mg, Ca$)।",
        "**ग्रुप XVII (ह्यालोजन):** बाहिरी कक्षमा ७ इलेक्ट्रोन, संयोजकता १, अत्यन्त क्रियाशील अधातु ($F, Cl, Br, I$)।",
        "**ग्रुप XVIII (निष्क्रिय ग्यास):** अष्टक पूरा ($2$ वा $8$), संयोजकता $0$ ($He, Ne, Ar$)।",
      ]),
      quickCheck(
        "निम्नमध्ये **ग्रुप XVII (17)** मा पर्ने अत्यन्त सक्रिय अधातु परिवार (Halogens) कुन हो ?",
        [
          { id: "a", text: "$Li, Na, K$" },
          { id: "b", text: "$F, Cl, Br, I$" },
          { id: "c", text: "$He, Ne, Ar$" },
          { id: "d", text: "$Be, Mg, Ca$" },
        ],
        "b",
        "**$F, Cl, Br, I$** हेलोजन (नून बनाउने) अधातु परिवार हुन् जसमा ७ संयोजक इलेक्ट्रोन हुन्छन्।",
      ),
    ],
    lessonEn: [
      p(
        "Moseley's **Modern Periodic Law** arranges all elements by increasing **Atomic Number ($Z$)** across **7 horizontal Periods** (number of electron shells) and **18 vertical Groups** (valence properties):",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "s-Block (Gp 1–2)", detail: "Reactive alkali/alkaline metals", tone: "primary" },
            { label: "d-Block (Gp 3–12)", detail: "Transition metals (Fe, Cu)", tone: "warning" },
            { label: "p-Block (Gp 13–18)", detail: "Non-metals, Halogens & Noble gases", tone: "success" },
            { label: "f-Block (Bottom rows)", detail: "Lanthanides & Actinides", tone: "neutral" },
          ],
        },
        "Four Blocks of the Modern Periodic Table",
        "An element's block matches the subshell receiving its highest-energy valence electron.",
      ),
      table(
        ["Group", "Family Name", "Valence e- / Valency", "Examples"],
        [
          ["Group 1 (IA)", "Alkali Metals", "$1$ / Valency $1$", "$Li, Na, K$"],
          ["Group 2 (IIA)", "Alkaline Earth Metals", "$2$ / Valency $2$", "$Mg, Ca$"],
          ["Group 17 (VIIA)", "Halogens (Salt formers)", "$7$ / Valency $1$", "$F, Cl, Br, I$"],
          ["Group 18 (0)", "Noble / Inert Gases", "$8$ ($2$ in $He$) / Valency $0$", "$He, Ne, Ar$"],
        ],
        "Key Families of the Modern Periodic Table",
      ),
      quickCheck(
        "Which set belongs strictly to the **Halogen** family (Group 17 / VIIA)?",
        [
          { id: "a", text: "$Li, Na, K$" },
          { id: "b", text: "$F, Cl, Br, I$" },
          { id: "c", text: "$He, Ne, Ar$" },
          { id: "d", text: "$Be, Mg, Ca$" },
        ],
        "b",
        "**Fluorine, Chlorine, Bromine, Iodine** have 7 valence electrons and valency 1.",
      ),
    ],
    noteNe: [
      p(
        "पिरियड संख्या = कक्ष (Shell) संख्या; र बाहिरी उपकक्ष (Aufbau नियम: $1s, 2s, 2p, 3s, 3p, 4s, 3d\\dots$) का आधारमा **s, p, d, f ब्लक** छुट्याइन्छ।",
      ),
    ],
    noteEn: [
      p(
        "**s-block:** Groups 1–2 ($ns^{1-2}$); **p-block:** Groups 13–18 ($np^{1-6}$); **d-block:** Transition metals Groups 3–12.",
      ),
    ],
    exampleNe: [
      p("पोटासियम ($K, Z=19$) को इलेक्ट्रोन विन्यास र आधुनिक तालिकामा स्थान (पिरियड, ग्रुप, ब्लक) लेख्नुहोस्।"),
      step(1, "कक्ष विन्यास: $2, 8, 8, 1$ (उपकक्ष: $1s^2 2s^2 2p^6 3s^2 3p^6 4s^1$)।"),
      step(
        2,
        "४ कक्ष भएकाले **पिरियड ४**, बाहिरी १ इलेक्ट्रोन भएकाले **ग्रुप I (IA)** र अन्तिम इलेक्ट्रोन $s$-उपकक्षमा भएकाले **s-ब्लक**।",
      ),
    ],
    exampleEn: [
      p("Locate Chlorine ($Z = 17$) in the modern periodic table using its subshell configuration."),
      step(1, "$1s^2 2s^2 2p^6 3s^2 3p^5$ (Shells: $2, 8, 7$)."),
      step(
        2,
        "**Period 3** (3 shells), **Group 17 / VIIA** (Halogen), **p-block** (last electron enters $3p$).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("हेनरी मोज्लेको आधुनिक आवर्त तालिकामा तत्वहरूलाई केको बढ्दो क्रममा मिलाइएको छ ?")],
      en: [p("In the Modern Periodic Table, elements are arranged strictly in increasing order of:")],
      options: [
        opt("a", "परमाणु भार (Atomic mass)", "Atomic mass"),
        opt("b", "परमाणु संख्या (Atomic number)", "Atomic number"),
        opt("c", "न्युट्रोन संख्या (Neutron number)", "Neutron number"),
        opt("d", "संयोजकता (Valency)", "Valency"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "मेन्डेलिफको पुरानो तालिका मात्र परमाणु भारमा आधारित थियो।",
            en: "Mendeleev's early table used atomic mass.",
          },
          c: { ne: "न्युट्रोन संख्याले स्थान तोक्दैन।", en: "Neutron number varies across isotopes." },
          d: { ne: "संयोजकता पिरियडमा १–४–० दोहोरिन्छ।", en: "Valency rises and falls across each period." },
        }),
        explanation: {
          ne: [p("प्रोटोन संख्या अर्थात् परमाणु संख्या ($Z$) का आधारमा आधुनिक तालिका बनाइएको छ।")],
          en: [p("Properties of elements are periodic functions of their atomic numbers ($Z$).")],
        },
      },
    },
  },
  {
    parentCode: "sci-14-elements",
    code: "sci-14-t2-reactivity-trends-metals-nonmetals",
    titleNe: "धातु र अधातुको क्रियाशीलता र परमाणु आकारको क्रम",
    titleEn: "Reactivity Trends & Atomic Size Across Periods & Groups",
    prefix: "SEE Science Unit 14: Reactivity & Atomic Size",
    lessonNe: [
      p("आवर्त तालिकामा **माथिबाट तल** (Group) र **बायाँबाट दायाँ** (Period) जाँदा हुने नियमित परिवर्तन:"),
      table(
        ["गुण", "ग्रुपमा माथि $\\to$ तल", "पिरियडमा बायाँ $\\to$ दायाँ"],
        [
          ["परमाणु आकार (Radius)", "**बढ्छ** (नयाँ कक्ष थपिने हुँदा)", "**घट्छ** (प्रोटोन बढेर इलेक्ट्रोन भित्र तानिँदा)"],
          ["धातु क्रियाशीलता ($Na < K$)", "**बढ्छ** (बाहिरी इलेक्ट्रोन छोड्न सजिलो)", "**घट्छ**"],
          [
            "अधातु क्रियाशीलता ($F > Cl > Br$)",
            "**घट्छ** (ठुलो परमाणुले इलेक्ट्रोन तान्न गाह्रो)",
            "**बढ्छ** (समूह XVII सम्म)",
          ],
        ],
        "आवर्त तालिकाका आवधिक प्रवृतिहरू",
      ),
    ],
    lessonEn: [
      p("How **atomic radius** controls **chemical reactivity** down a group and across a period:"),
      table(
        ["Trend", "Down a Group (Top $\\to$ Bottom)", "Across a Period (Left $\\to$ Right)"],
        [
          [
            "Atomic Size",
            "**Increases** (extra electron shell added)",
            "**Decreases** (stronger nuclear pull on same shell)",
          ],
          [
            "Metal Reactivity",
            "**Increases** ($Li < Na < K$ — easier to lose $e^-$)",
            "**Decreases** ($Na > Mg > Al$)",
          ],
          [
            "Non-metal Reactivity",
            "**Decreases** ($F > Cl > Br > I$ — weaker pull)",
            "**Increases** toward Group 17",
          ],
        ],
        "Periodic Trends Comparison",
      ),
    ],
    noteNe: [
      p(
        "पोटासियम ($K$) सोडियम ($Na$) भन्दा बढी क्रियाशील हुन्छ किनकि $K$ मा ४ कक्ष भई बाहिरी इलेक्ट्रोन न्युक्लियसबाट टाढा हुँदा छिटो गुमाउँछ; तर फ्लोरिन ($F$) क्लोरिन ($Cl$) भन्दा बढी क्रियाशील अधातु हो।",
      ),
    ],
    noteEn: [
      p(
        "Remember the symmetry: **Metals react by losing $e^-$** (larger atom = more reactive: $K > Na$), while **Non-metals react by gaining $e^-$** (smaller atom = more reactive: $F > Cl$).",
      ),
    ],
    exampleNe: [
      p("किन एउटै पिरियडमा सोडियम ($Na$) भन्दा क्लोरिन ($Cl$) को परमाणु आकार सानो हुन्छ ?"),
      step(1, "$Na$ र $Cl$ दुवैमा ३ ओटा कक्ष मात्र छन् ($3$rd Period)।"),
      step(
        2,
        "$Cl$ को न्युक्लियसमा १७ प्रोटोन (र $Na$ मा ११ मात्र) हुने हुँदा बलियो आकर्षणले बाहिरी कक्ष भित्र तानेर आकार सानो बनाउँछ।",
      ),
    ],
    exampleEn: [
      p("Arrange $Li, Na, K$ in ascending order of metallic reactivity and explain why."),
      step(1, "Order: **$Li < Na < K$**."),
      step(
        2,
        "Atomic radius increases down Group 1, reducing nuclear attraction on the single valence electron so $K$ loses it most easily.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("ह्यालोजन समूह (Group 17: $F, Cl, Br, I$) मा सबैभन्दा बढी क्रियाशील अधातु कुन हो ?")],
      en: [p("Which halogen in Group 17 ($F, Cl, Br, I$) is the most chemically reactive non-metal?")],
      options: [
        opt("a", "आयोडिन ($I$)", "Iodine (I)"),
        opt("b", "ब्रोमिन ($Br$)", "Bromine (Br)"),
        opt("c", "क्लोरिन ($Cl$)", "Chlorine (Cl)"),
        opt("d", "फ्लोरिन ($F$)", "Fluorine (F)"),
      ],
      answer: {
        type: "mcq",
        correct: "d",
        whyWrong: whyWrong({
          a: {
            ne: "आयोडिन सबैभन्दा ठुलो परमाणु भएकाले सबैभन्दा कम क्रियाशील छ।",
            en: "Iodine is largest in Group 17 and least reactive.",
          },
          b: {
            ne: "ब्रोमिन $Cl$ र $F$ भन्दा कम क्रियाशील छ।",
            en: "Bromine is less reactive than $Cl$ and $F$.",
          },
          c: {
            ne: "क्लोरिन $F$ भन्दा तल पर्छ, त्यसैले आकार ठुलो छ।",
            en: "Chlorine has an extra shell compared to Fluorine.",
          },
        }),
        explanation: {
          ne: [p("फ्लोरिन ($F$) को आकार सबैभन्दा सानो भएकाले बाहिरी इलेक्ट्रोन तान्ने क्षमता सबैभन्दा बढी हुन्छ।")],
          en: [
            p(
              "Fluorine has the smallest atomic radius in Group 17, giving its nucleus the strongest pull to gain an electron.",
            ),
          ],
        },
      },
    },
  },

  // ── Unit 15: Chemical Reactions ────────────────────────────────────────────
  {
    parentCode: "sci-15-chemical-reactions",
    code: "sci-15-t1-types-of-chemical-reactions",
    titleNe: "रासायनिक प्रतिक्रियाका प्रकार र सन्तुलन",
    titleEn: "Four Reaction Types & Balancing Chemical Equations",
    prefix: "SEE Science Unit 15: Chemical Reaction Types",
    lessonNe: [
      p("प्रतिकारकबाट नयाँ गुण भएका उत्पादक बन्ने प्रक्रियाका ४ मुख्य प्रकार:"),
      list([
        "**संयोजन (Combination):** $2\\text{Mg} + \\text{O}_2 \\to 2\\text{MgO}$",
        "**विच्छेदन (Decomposition):** $2\\text{KClO}_3 \\xrightarrow{\\Delta, \\text{MnO}_2} 2\\text{KCl} + 3\\text{O}_2$",
        "**एकल विस्थापन (Single Displacement):** $\\text{Zn} + \\text{H}_2\\text{SO}_4 \\to \\text{ZnSO}_4 + \\text{H}_2\\uparrow$",
        "**दोहोरो विस्थापन / अम्ल–क्षार उदासीनीकरण:** $\\text{NaOH} + \\text{HCl} \\to \\text{NaCl} + \\text{H}_2\\text{O}$ र $\\text{AgNO}_3 + \\text{NaCl} \\to \\text{AgCl}\\downarrow + \\text{NaNO}_3$",
      ]),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "संयोजन (A + B → AB)", detail: "२ पदार्थ जोडिन्छन्", tone: "primary" },
            { label: "विच्छेदन (AB → A + B)", detail: "ताप/विद्युतले टुट्छ", tone: "warning" },
            { label: "एकल विस्थापन", detail: "सक्रिय धातुले अर्को हटाउँछ", tone: "success" },
            { label: "दोहोरो विस्थापन", detail: "आयन साटासाट हुन्छन्", tone: "neutral" },
          ],
        },
        "४ मुख्य रासायनिक प्रतिक्रिया पहिचान गर्ने सजिलो चार्ट",
      ),
      quickCheck(
        "प्रतिक्रिया $\\text{CaCO}_3 \\xrightarrow{\\Delta} \\text{CaO} + \\text{CO}_2$ कुन प्रकारको प्रतिक्रिया हो ?",
        [
          { id: "a", text: "संयोजन (Combination)" },
          { id: "b", text: "विच्छेदन (Decomposition)" },
          { id: "c", text: "एकल विस्थापन" },
        ],
        "b",
        "एउटै यौगिक तापको कारण दुई सरल यौगिकमा टुक्रिएकाले यो विच्छेदन प्रतिक्रिया हो।",
      ),
    ],
    lessonEn: [
      p("Classify and balance every SEE equation into one of four core reaction types:"),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Combination", detail: "A + B → AB", tone: "primary" },
            { label: "Decomposition", detail: "AB → A + B", tone: "warning" },
            { label: "Single Displacement", detail: "A + BC → AC + B", tone: "success" },
            { label: "Double Displacement", detail: "AB + CD → AD + CB", tone: "neutral" },
          ],
        },
        "Visual Guide to Identifying the 4 Reaction Types",
      ),
      table(
        ["Reaction Type", "General Pattern", "Balanced SEE Example"],
        [
          [
            "Combination / Synthesis",
            "$A + B \\to AB$",
            "$2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$",
          ],
          [
            "Decomposition",
            "$AB \\to A + B$",
            "$\\text{CaCO}_3 \\xrightarrow{\\Delta} \\text{CaO} + \\text{CO}_2\\uparrow$",
          ],
          [
            "Single Displacement",
            "$A + BC \\to AC + B$",
            "$\\text{Fe} + \\text{CuSO}_4 \\to \\text{FeSO}_4 + \\text{Cu}$",
          ],
          [
            "Double Displacement / Neutralisation",
            "$AB + CD \\to AD + CB$",
            "$\\text{H}_2\\text{SO}_4 + 2\\text{NaOH} \\to \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$",
          ],
        ],
        "Major Types of Chemical Reactions",
      ),
      quickCheck(
        "Which type of reaction is $\\text{Fe} + \\text{CuSO}_4 \\to \\text{FeSO}_4 + \\text{Cu}$?",
        [
          { id: "a", text: "Combination" },
          { id: "b", text: "Single Displacement" },
          { id: "c", text: "Double Displacement" },
        ],
        "b",
        "More reactive Iron (Fe) displaces Copper (Cu) from its salt solution.",
      ),
    ],
    noteNe: [
      p(
        "**सन्तुलन नियम:** परमाणु संख्या बराबर गर्न सूत्रको पछाडिको सानो अंक (Subscript) कहिल्यै नफेर्नुहोस् — सधैँ अगाडि गुणक (Coefficient) मात्र थप्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Never alter chemical subscripts (e.g., turning $H_2O$ into $H_2O_2$) while balancing—adjust **leading coefficients** only.",
      ),
    ],
    exampleNe: [
      p("रासायनिक समीकरण सन्तुलन गर्नुहोस्: $\\text{Al} + \\text{HCl} \\to \\text{AlCl}_3 + \\text{H}_2$"),
      step(
        1,
        "दुवैपट्टि $\\text{Cl}$ ($3$) र $\\text{H}$ ($2$) जोर मिलाउन $\\text{HCl}$ अगाडि $6$ र $\\text{AlCl}_3$ अगाडि $2$ राख्दा: $\\text{Al} + 6\\text{HCl} \\to 2\\text{AlCl}_3 + 3\\text{H}_2$।",
      ),
      step(
        2,
        "अब $\\text{Al}$ बराबर गर्न बायाँ $2$ राख्नुहोस्: **$2\\text{Al} + 6\\text{HCl} \\to 2\\text{AlCl}_3 + 3\\text{H}_2$**।",
      ),
    ],
    exampleEn: [
      p("Balance: $\\text{KClO}_3 \\to \\text{KCl} + \\text{O}_2$ and identify its reaction type."),
      step(
        1,
        "Equalise Oxygen atoms (LCM of $3$ and $2$ is $6$): $2\\text{KClO}_3 \\to 2\\text{KCl} + 3\\text{O}_2$.",
      ),
      step(2, "Reaction type: **Thermal Decomposition**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "प्रतिक्रिया $\\text{CaCO}_3 \\xrightarrow{\\Delta} \\text{CaO} + \\text{CO}_2$ कुन प्रकारको रासायनिक प्रतिक्रिया हो ?",
        ),
      ],
      en: [
        p(
          "What type of chemical reaction is $\\text{CaCO}_3 \\xrightarrow{\\text{heat}} \\text{CaO} + \\text{CO}_2$?",
        ),
      ],
      options: [
        opt("a", "संयोजन प्रतिक्रिया (Combination)", "Combination reaction"),
        opt("b", "विच्छेदन प्रतिक्रिया (Decomposition)", "Decomposition reaction"),
        opt("c", "एकल विस्थापन (Single displacement)", "Single displacement"),
        opt("d", "उदासीनीकरण (Neutralisation)", "Neutralisation reaction"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "संयोजनमा दुई वा बढी पदार्थ जोडिएर एक बन्छन्।",
            en: "Combination joins reactants into a single product.",
          },
          c: { ne: "यहाँ एक तत्वले अर्कोलाई विस्थापन गरेको छैन।", en: "No element replaces another here." },
          d: {
            ne: "यहाँ अम्ल र क्षारबिच नुन–पानी बनेको होइन।",
            en: "Neutralisation occurs between an acid and a base.",
          },
        }),
        explanation: {
          ne: [
            p(
              "एउटै यौगिक $\\text{CaCO}_3$ तापको कारण टुक्रिएर $\\text{CaO}$ र $\\text{CO}_2$ बनेकाले यो विच्छेदन प्रतिक्रिया हो।",
            ),
          ],
          en: [
            p("A single compound breaks down under heat into two simpler products—thermal decomposition."),
          ],
        },
      },
    },
  },
  {
    parentCode: "sci-15-chemical-reactions",
    code: "sci-15-t2-rate-of-reaction-catalysts",
    titleNe: "रासायनिक प्रतिक्रियाको गति, उत्प्रेरक र तापमापी असर",
    titleEn: "Factors Affecting Rate of Reaction & Catalysts",
    prefix: "SEE Science Unit 15: Rate of Reaction & Catalysts",
    lessonNe: [
      p("प्रतिक्रियाको गति बढाउन वा घटाउन **४ प्रमुख कारक** ले भूमिका खेल्छन्:"),
      list([
        "**तापक्रम:** ताप बढाउँदा अणुहरूको ठक्कर (Collision) बढ्ने हुँदा प्रतिक्रिया छिटो हुन्छ।",
        "**साद्रता (Concentration):** गाढा घोलमा धेरै अणु ठोक्किने हुँदा गति बढ्छ।",
        "**सतह क्षेत्रफल (Surface area):** ढिक्काभन्दा धुलो (Powder) रूपको सतह धेरै हुने हुँदा छिटो प्रतिक्रिया हुन्छ (जस्तै: $\\text{CaCO}_3$ धुलो)।",
        "**उत्प्रेरक (Catalyst):** रासायनिक रूपमा खर्च नभई गति बदल्ने पदार्थ: **सकारात्मक ($\\text{MnO}_2$ ले $\\text{H}_2\\text{O}_2$ छिटो टुक्र्याउँछ)** र **नकारात्मक (ग्लिसरिनले $\\text{H}_2\\text{O}_2$ को विच्छेदन ढिलो गर्छ)**।",
      ]),
    ],
    lessonEn: [
      p(
        "By **collision theory**, any factor that increases the frequency or energy of reactant collisions speeds up a chemical reaction:",
      ),
      table(
        ["Factor", "Effect on Reaction Rate", "Everyday / Lab Example"],
        [
          ["Temperature", "Higher $T \\implies$ faster collisions", "Food cooks faster in a pressure cooker"],
          [
            "Concentration",
            "Higher concentration $\\implies$ more particles/volume",
            "Conc. $\\text{HCl}$ dissolves $\\text{Zn}$ faster than dilute $\\text{HCl}$",
          ],
          [
            "Surface Area",
            "Powdered solid $\\implies$ larger exposed area",
            "Crushed marble chips bubble faster with acid",
          ],
          [
            "Positive Catalyst",
            "Lowers activation energy without being consumed",
            "$\\text{MnO}_2$ accelerates $\\text{H}_2\\text{O}_2 \\to \\text{H}_2\\text{O} + \\text{O}_2$",
          ],
        ],
        "Factors Controlling Chemical Reaction Rate",
      ),
    ],
    noteNe: [
      p(
        "**उष्माक्षेपी (Exothermic):** ताप निस्कने (जस्तै: कोइला बल्दा, $C + O_2 \\to CO_2 + \\text{ताप}$)। **उष्माशोषी (Endothermic):** ताप सोस्ने ($N_2 + O_2 + \\text{ताप} \\to 2NO$)।",
      ),
    ],
    noteEn: [
      p(
        "**Catalysts do not start impossible reactions** and are recovered chemically unchanged at the end of the reaction.",
      ),
    ],
    exampleNe: [
      p(
        "प्रयोगशालामा चुनढुङ्गा ($\\text{CaCO}_3$) र $\\text{HCl}$ बाट $\\text{CO}_2$ बनाउँदा ठुला टुक्राभन्दा धुलो किन छिटो फिज आउँछ ?",
      ),
      step(1, "धुलो बनाउँदा अम्लसँग सम्पर्कमा आउने कुल सतह क्षेत्रफल धेरै गुणा बढ्छ।"),
      step(2, "अधिक अणुहरू एकैसाथ ठोक्किने हुँदा $\\text{CO}_2$ ग्यास छिटो निस्कन्छ।"),
    ],
    exampleEn: [
      p("Contrast a positive catalyst with a negative catalyst (inhibitor) with one example each."),
      step(
        1,
        "**Positive catalyst:** $\\text{MnO}_2$ speeds up decomposition of $\\text{KClO}_3$ and $\\text{H}_2\\text{O}_2$.",
      ),
      step(
        2,
        "**Negative catalyst:** Glycerine slows down the natural decomposition of hydrogen peroxide ($\\text{H}_2\\text{O}_2$) during storage.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "हाइड्रोजन पेरोक्साइड ($\\text{H}_2\\text{O}_2$) को विच्छेदनमा सकारात्मक उत्प्रेरक (Positive catalyst) का रूपमा कुन पदार्थ प्रयोग गरिन्छ ?",
        ),
      ],
      en: [
        p(
          "Which substance acts as a positive catalyst during the decomposition of hydrogen peroxide ($\\text{H}_2\\text{O}_2$)?",
        ),
      ],
      options: [
        opt("a", "म्याङ्गानिज डाइअक्साइड ($\\text{MnO}_2$)", "Manganese dioxide (MnO2)"),
        opt("b", "ग्लिसरिन (Glycerine)", "Glycerine"),
        opt("c", "क्याल्सियम क्लोराइड ($\\text{CaCl}_2$)", "Calcium chloride"),
        opt("d", "फस्फोरिक अम्ल ($\\text{H}_3\\text{PO}_4$)", "Phosphoric acid"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "ग्लिसरिन त नकारात्मक उत्प्रेरक (ढिलो पार्ने) हो।",
            en: "Glycerine is a negative catalyst (inhibitor) for $H_2O_2$.",
          },
          c: {
            ne: "$\\text{CaCl}_2$ प्रायः सुकाउने (Drying agent) पदार्थ हो।",
            en: "$\\text{CaCl}_2$ is mainly a drying agent.",
          },
          d: {
            ne: "यो अम्लले भीषण विघटन रोक्ने काम मात्र गर्छ।",
            en: "Phosphoric acid acts as an inhibitor/stabiliser.",
          },
        }),
        explanation: {
          ne: [
            p("$\\text{MnO}_2$ ले $\\text{H}_2\\text{O}_2$ बाट पानी र अक्सिजन ग्यास छिटो उत्पन्न गर्न मद्दत गर्छ।"),
          ],
          en: [
            p(
              "$\\text{MnO}_2$ strongly accelerates $2\\text{H}_2\\text{O}_2 \\to 2\\text{H}_2\\text{O} + \\text{O}_2$ without getting consumed.",
            ),
          ],
        },
      },
    },
  },

  // ── Unit 16: Gases ─────────────────────────────────────────────────────────
  {
    parentCode: "sci-16-gases",
    code: "sci-16-t1-co2-lab-prep-properties",
    titleNe: "कार्बन डाइअक्साइड (CO₂) को प्रयोगशाला तयारी र गुण",
    titleEn: "Laboratory Preparation & Uses of Carbon Dioxide (CO2)",
    prefix: "SEE Science Unit 16: Carbon Dioxide Gas",
    lessonNe: [
      p(
        "**प्रतिक्रिया:** चुनढुङ्गा ($\\text{CaCO}_3$) र फितलो हाइड्रोक्लोरिक अम्ल ($\\text{HCl}$) बीचको प्रतिक्रियाबाट $\\text{CO}_2$ बनाइन्छ:",
      ),
      p(
        "$\\text{CaCO}_3(s) + 2\\text{HCl}(aq) \\longrightarrow \\text{CaCl}_2(aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\uparrow$",
      ),
      list([
        "**सङ्कलन:** हावाभन्दा गरुङ्गो ($1.5\\times$) र पानीमा अलि घुल्ने भएकाले **हावाको उर्ध्व विस्थापन (Upward displacement of air)** द्वारा जम्मा गरिन्छ।",
        "**परीक्षण (Lime water test):** चुनपानी $\\text{Ca(OH)}_2$ मा पठाउँदा अघुलनशील **$\\text{CaCO}_3$** बनी **दूध जस्तै सेतो** हुन्छ।",
        "**प्रमुख उपयोग:** अग्निशामक यन्त्र, कार्बोनेटेड पेय पदार्थ, र सुक्खा बरफ (Dry ice = ठोस $\\text{CO}_2$) शीतकका रूपमा।",
      ]),
    ],
    lessonEn: [
      p(
        "**Laboratory Preparation:** Marble chips ($\\text{CaCO}_3$) react at room temperature with dilute $\\text{HCl}$:",
      ),
      p(
        "$\\text{CaCO}_3(s) + 2\\text{HCl}(aq) \\longrightarrow \\text{CaCl}_2(aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\uparrow$",
      ),
      list([
        "**Collection:** Collected by **upward displacement of air** (denser than air; fairly soluble in water so water displacement wastes gas).",
        "**Identity Test:** Bubbling $\\text{CO}_2$ through clear lime water $\\text{Ca(OH)}_2$ forms milky white insoluble **$CaCO_3$**; excess $\\text{CO}_2$ clears it back into soluble $\\text{Ca(HCO}_3)_2$.",
        "**Dry Ice:** Solid $\\text{CO}_2$ sublimates directly to gas without wetting items—used for cold storage.",
      ]),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "$\\text{CO}_2$ बनाउँदा $\\text{H}_2\\text{SO}_4$ अम्ल प्रयोग **गरिँदैन** किनकि अघुलनशील $\\text{CaSO}_4$ ले चुनढुङ्गालाई ढाकेर प्रतिक्रिया छिट्टै रोक्छ।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Never substitute dilute $\\text{H}_2\\text{SO}_4$ for $\\text{HCl}$ with marble chips: insoluble $\\text{CaSO}_4$ coats $\\text{CaCO}_3$ and halts the reaction immediately.",
      ),
    ],
    exampleNe: [
      p(
        "बलिरहेको म्याग्नेसियम ($\\text{Mg}$) को रिबन $\\text{CO}_2$ ग्यास भएको जारमा राख्दा किन अझै चम्किलो भई बल्छ ?",
      ),
      step(1, "बलेको म्याग्नेसियमको उच्च तापले $\\text{CO}_2$ लाई कार्बन र अक्सिजनमा टुक्र्याउँछ।"),
      step(
        2,
        "त्यही अक्सिजनसँग म्याग्नेसियम बलेर **सेतो $\\text{MgO}$** र **कालो कार्बनको धुलो** बन्छ: $2\\text{Mg} + \\text{CO}_2 \\to 2\\text{MgO} + \\text{C}$।",
      ),
    ],
    exampleEn: [
      p(
        "Write balanced equations showing what happens when $\\text{CO}_2$ is bubbled into lime water (a) briefly, (b) in excess.",
      ),
      step(
        1,
        "Briefly (turns milky): $\\text{Ca(OH)}_2 + \\text{CO}_2 \\to \\text{CaCO}_3\\downarrow + \\text{H}_2\\text{O}$.",
      ),
      step(
        2,
        "In excess (turns clear): $\\text{CaCO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2 \\to \\text{Ca(HCO}_3)_2$ (soluble calcium bicarbonate).",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("चुनपानीमा $\\text{CO}_2$ ग्यास पठाउँदा सेतो दूध जस्तै धमिलो बन्नु कुन अघुलनशील पदार्थको निर्माणले हो ?")],
      en: [
        p(
          "Passing $\\text{CO}_2$ through clear lime water turns it milky due to the formation of insoluble:",
        ),
      ],
      options: [
        opt("a", "$\\text{CaO}$", "Calcium oxide (CaO)"),
        opt("b", "$\\text{CaCO}_3$", "Calcium carbonate (CaCO3)"),
        opt("c", "$\\text{CaCl}_2$", "Calcium chloride (CaCl2)"),
        opt("d", "$\\text{Ca(HCO}_3)_2$", "Calcium bicarbonate (Ca(HCO3)2)"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "$\\text{CaO}$ पोलेको चुन हो, पानीमा राख्दा चुनपानी बन्छ।",
            en: "CaO reacts with water to make lime water.",
          },
          c: { ne: "क्लोरिन नभएको हुँदा $\\text{CaCl}_2$ बन्दैन।", en: "No chloride is involved here." },
          d: {
            ne: "बाइकार्बोनेट घुलनशील हुने हुँदा तरल सफा पार्छ।",
            en: "Calcium bicarbonate dissolves clear rather than milky.",
          },
        }),
        explanation: {
          ne: [
            p(
              "$\\text{Ca(OH)}_2 + \\text{CO}_2 \\to \\text{CaCO}_3\\downarrow + \\text{H}_2\\text{O}$ ले सेतो घोल बनाउँछ।",
            ),
          ],
          en: [p("White precipitate of calcium carbonate ($\\text{CaCO}_3$) turns the solution milky.")],
        },
      },
    },
  },
  {
    parentCode: "sci-16-gases",
    code: "sci-16-t2-ammonia-haber-process",
    titleNe: "अमोनिया (NH₃) को प्रयोगशाला तयारी र ह्याबर विधि",
    titleEn: "Laboratory Ammonia Preparation & Haber Process",
    prefix: "SEE Science Unit 16: Ammonia Gas",
    lessonNe: [
      p(
        "**प्रयोगशाला विधि:** एमोनियम क्लोराइड ($\\text{NH}_4\\text{Cl}$) र चुन ($\\text{Ca(OH)}_2$) को मिश्रण ($2:1$) लाई तताएर अमोनिया बनाइन्छ:",
      ),
      p(
        "$2\\text{NH}_4\\text{Cl} + \\text{Ca(OH)}_2 \\xrightarrow{\\Delta} \\text{CaCl}_2 + 2\\text{H}_2\\text{O} + 2\\text{NH}_3\\uparrow$",
      ),
      list([
        "**सुकाउने र सङ्कलन:** **चुन ($\\text{CaO}$) टावर** बाट सुकाएर (अम्लसँग प्रतिक्रिया गर्ने भएकाले $H_2SO_4$ प्रयोग हुँदैन), हावाभन्दा हलुका भएकाले **उल्टो ग्यास जार (Downward displacement of air)** मा जम्मा गरिन्छ।",
        "**औद्योगिक ह्याबर विधि:** $\\text{N}_2 + 3\\text{H}_2 \\xrightleftharpoons[200\\text{–}900\\text{ atm},\\; 500^\\circ\\text{C}]{\\text{Fe/Mo}} 2\\text{NH}_3$ (युरिया मल बनाउन)।",
      ]),
      formulaCard(
        "ह्याबर विधि (Haber Process) का आदर्श अवस्था",
        "\\text{N}_2 + 3\\text{H}_2 \\xrightleftharpoons[200\\text{ atm},\\; 450\\text{–}500^\\circ\\text{C}]{\\text{Fe + Mo}} 2\\text{NH}_3",
        [
          { symbol: "\\text{Fe + Mo}", meaning: "फलाम उत्प्रेरक र मोलिब्डेनम प्रवर्धक" },
          { symbol: "1:3", meaning: "नाइट्रोजन र हाइड्रोजनको आयतन अनुपात" },
        ],
        "युरिया र एमोनियम सल्फेट जस्ता रासायनिक मल उत्पादनमा।",
      ),
      quickCheck(
        "भिजेको रातो लिटमस कागजलाई एमोनिया ग्यासको जारमा लैजाँदा के रङ्गमा बदलिन्छ ?",
        [
          { id: "a", text: "निलो (Blue)" },
          { id: "b", text: "पहेंलो (Yellow)" },
          { id: "c", text: "रङ्गहीन (Colourless)" },
        ],
        "a",
        "एमोनिया पानीमा घुलेर क्षारीय $\\text{NH}_4\\text{OH}$ बनाउने भएकाले रातो लिटमस निलो हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "**Lab Preparation:** Gently heating powdered ammonium chloride and slaked lime ($2:1$ ratio) inside a tilted hard-glass test tube:",
      ),
      p(
        "$2\\text{NH}_4\\text{Cl}(s) + \\text{Ca(OH)}_2(s) \\xrightarrow{\\Delta} \\text{CaCl}_2 + 2\\text{H}_2\\text{O} + 2\\text{NH}_3\\uparrow$",
      ),
      list([
        "**Drying & Collection:** Dried through a **Quicklime ($\\text{CaO}$) tower** (basic gas reacts with $\\text{H}_2\\text{SO}_4$ or $\\text{CaCl}_2$) and collected by **downward displacement of air** (lighter than air; hyper-soluble in water).",
        "**Test:** Pungent smell; turns **moist red litmus blue**; forms dense white fumes of **$NH_4Cl$** with HCl rod.",
        "**Haber Process:** Industrial synthesis from $\\text{N}_2 + 3\\text{H}_2$ using Iron catalyst (Molybdenum promoter) at $500^\\circ\\text{C}, 200–900\\text{ atm}$ for urea fertilisers.",
      ]),
      formulaCard(
        "Industrial Haber Process Conditions",
        "\\text{N}_2 + 3\\text{H}_2 \\xrightleftharpoons[200\\text{ atm},\\; 450\\text{–}500^\\circ\\text{C}]{\\text{Fe + Mo}} 2\\text{NH}_3",
        [
          { symbol: "\\text{Fe / Mo}", meaning: "Iron catalyst with Molybdenum promoter" },
          { symbol: "1 : 3", meaning: "Molar volume ratio of N₂ to H₂" },
        ],
        "Essential industrial synthesis used to manufacture urea fertiliser.",
      ),
      quickCheck(
        "Why is ammonia collected by downward displacement of air rather than over water?",
        [
          { id: "a", text: "It is heavier than air" },
          { id: "b", text: "It is lighter than air and extremely soluble in water" },
          { id: "c", text: "It freezes in water" },
        ],
        "b",
        "Ammonia is lighter than air (vapour density 8.5 vs 14.4) and dissolves readily in water.",
      ),
    ],
    noteNe: [
      p(
        "परीक्षण नली अलि भिरालो (Slanted downward) राखिन्छ ताकि बनेको पानीको वाष्प चिसिएर तातो फेदमा खसी नली नफुटोस्।",
      ),
    ],
    noteEn: [
      p(
        "The hard-glass test tube is clamped slightly **slanted downward** at the mouth so condensed water runs out instead of cracking the hot bottom.",
      ),
    ],
    exampleNe: [
      p(
        "अमोनिया ग्यास सुकाउन सान्द्र सल्फ्युरिक अम्ल ($\\text{H}_2\\text{SO}_4$) र फुस्रिएको $\\text{CaCl}_2$ किन प्रयोग गरिँदैन ?",
      ),
      step(1, "अमोनिया क्षारीय ग्यास भएकाले अम्लसँग प्रतिक्रिया गरी अमोनियम सल्फेट लवण बनाउँछ।"),
      step(2, "त्यसैले उस्तै क्षारीय स्वभाव भएको **पोलेको चुन ($\\text{CaO}$)** मात्र सुकाउन प्रयोग हुन्छ।"),
    ],
    exampleEn: [
      p("How do you prepare Liquor Ammonia and why is ammonia gas NOT collected over water?"),
      step(
        1,
        "Ammonia dissolves rapidly in water ($\\approx 700$ volumes per $1$ volume water), forming ammonium hydroxide ($\\text{NH}_4\\text{OH}$, liquor ammonia).",
      ),
      step(
        2,
        "Being lighter than air, dry $\\text{NH}_3$ is collected in an inverted dry gas jar by downward displacement of air.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("प्रयोगशालामा अमोनिया ($\\text{NH}_3$) ग्यासलाई सुकाउन (Dry गर्न) कुन पदार्थ भएको टावरबाट पठाइन्छ ?")],
      en: [
        p(
          "Which drying agent is used in the drying tower during laboratory preparation of dry ammonia ($\\text{NH}_3$) gas?",
        ),
      ],
      options: [
        opt("a", "सान्द्र सल्फ्युरिक अम्ल ($\\text{H}_2\\text{SO}_4$)", "Conc. H2SO4"),
        opt("b", "पोलेको चुन / क्याल्सियम अक्साइड ($\\text{CaO}$)", "Quicklime (CaO)"),
        opt("c", "क्याल्सियम क्लोराइड ($\\text{CaCl}_2$)", "Anhydrous CaCl2"),
        opt("d", "सिरका (Acetic acid)", "Acetic acid"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "क्षारीय अमोनियाले $\\text{H}_2\\text{SO}_4$ सँग प्रतिक्रिया गरी $(NH_4)_2SO_4$ बनाउँछ।",
            en: "Acid reacts with alkaline ammonia.",
          },
          c: {
            ne: "$\\text{CaCl}_2$ ले अमोनियासँग जोडिएर संकर यौगिक $\\text{CaCl}_2\\cdot 8\\text{NH}_3$ बनाउँछ।",
            en: "$\\text{CaCl}_2$ forms an adduct with ammonia.",
          },
          d: { ne: "अम्लले अमोनियालाई उदासीन बनाउँछ।", en: "Acids neutralise ammonia." },
        }),
        explanation: {
          ne: [p("$\\text{CaO}$ क्षारीय स्वभावको हुने हुँदा अमोनियासँग प्रतिक्रिया नगरी चिस्यान मात्र सोस्छ।")],
          en: [
            p(
              "Quicklime ($\\text{CaO}$) is basic, so it absorbs water vapour without reacting with alkaline $\\text{NH}_3$.",
            ),
          ],
        },
      },
    },
  },

  // ── Unit 17: Metals ────────────────────────────────────────────────────────
  {
    parentCode: "sci-17-metals",
    code: "sci-17-t1-ores-of-iron-copper-aluminium-silver",
    titleNe: "धातुका प्रमुख धाउहरू (Fe, Al, Cu, Ag) र निष्कासन चरणहरू",
    titleEn: "Ores of Iron, Aluminium, Copper & Silver and Metallurgy",
    prefix: "SEE Science Unit 17: Ores & Metallurgy Steps",
    lessonNe: [
      p(
        "कच्चा खनिज (Mineral) बाट नाफामूलक तरिकाले शुद्ध धातु निकाल्न मिल्ने खनिज नै **धाउ (Ore)** हो। SEE परीक्षामा सोधिने प्रमुख धाउहरू:",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "१. चूर्ण बनाउने (Crushing)", detail: "धाउ धुलो पार्ने", tone: "neutral" },
            {
              label: "२. सङ्केन्द्रण (Concentration)",
              detail: "माटो/ग्याङ्ग हटाउने (Froth/Gravity)",
              tone: "primary",
            },
            { label: "३. अक्साइड रूपान्तरण", detail: "Roasting / Calcination", tone: "warning" },
            { label: "४. अपचयन र शुद्धीकरण", detail: "Smelting / Electrolysis", tone: "success" },
          ],
        },
        "धातु निष्कासन (Metallurgy) का ४ मुख्य चरण",
        "सल्फाइड धाउका लागि अक्सिजनमा Roasting र कार्बोनेट धाउका लागि अक्सिजन बिना Calcination गरिन्छ।",
      ),
      table(
        ["धातु", "प्रमुख धाउहरू", "नेपालमा पाइने स्थान"],
        [
          [
            "फलाम (Iron, Fe)",
            "**हेमाटाइट ($\\text{Fe}_2\\text{O}_3$)**, म्याग्नेटाइट ($\\text{Fe}_3\\text{O}_4$), साइडराइट",
            "फुलचोकी, थोसे (रामेछाप), लबदीखोला",
          ],
          [
            "तामा (Copper, Cu)",
            "**चाल्कोपाइराइट ($\\text{CuFeS}_2$)**, क्युप्राइट, मालाकाइट",
            "कालीमाटी/बुदीखोला, वाम्सा, ग्याजिखर्क",
          ],
          [
            "एल्युमिनियम (Al)",
            "**बक्साइट ($\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O}$)**, क्रायोलाइट",
            "औद्योगिक कच्चा पदार्थ (आयातित प्रशोधन)",
          ],
          [
            "चाँदी (Silver, Ag)",
            "**आर्जेन्टाइट ($\\text{Ag}_2\\text{S}$)**, हर्न सिल्भर ($\\text{AgCl}$)",
            "बाग्लुङ, तामाकोशी क्षेत्रका खनिज निक्षेप",
          ],
        ],
        "प्रमुख धातु र तिनका धाउहरू",
      ),
      quickCheck(
        "**चाल्कोपाइराइट ($\\text{CuFeS}_2$)** र **बक्साइट ($\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O}$)** क्रमशः कुन-कुन धातुका मुख्य धाउ हुन् ?",
        [
          { id: "a", text: "फलाम र चाँदी" },
          { id: "b", text: "तामा र एल्युमिनियम" },
          { id: "c", text: "चाँदी र फलाम" },
          { id: "d", text: "एल्युमिनियम र तामा" },
        ],
        "b",
        "चाल्कोपाइराइट **तामा (Copper)** को र बक्साइट **एल्युमिनियम (Aluminium)** को मुख्य धाउ हो।",
      ),
    ],
    lessonEn: [
      p(
        "An **ore** is a mineral from which a metal can be extracted profitably. Memorise the four essential SEE metals and their chief ores:",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "1. Crushing", detail: "Pulverize mined ore", tone: "neutral" },
            { label: "2. Concentration", detail: "Remove gangue (Gravity / Froth)", tone: "primary" },
            { label: "3. Conversion to Oxide", detail: "Roasting (O₂) / Calcination", tone: "warning" },
            { label: "4. Reduction & Refining", detail: "Smelting / Electrolysis", tone: "success" },
          ],
        },
        "General Metallurgy Extraction Workflow",
        "Froth flotation specifically concentrates sulfide ores like Chalcopyrite (CuFeS₂).",
      ),
      table(
        ["Metal", "Chief Ore(s) & Formula", "Industrial Extraction Method"],
        [
          [
            "Iron (Fe)",
            "**Haematite ($\\text{Fe}_2\\text{O}_3$)**, Magnetite ($\\text{Fe}_3\\text{O}_4$)",
            "Carbon monoxide reduction in Blast Furnace",
          ],
          [
            "Copper (Cu)",
            "**Chalcopyrite ($\\text{CuFeS}_2$)**, Cuprite ($\\text{Cu}_2\\text{O}$)",
            "Froth flotation $\\to$ Roasting $\\to$ Bessemerisation",
          ],
          [
            "Aluminium (Al)",
            "**Bauxite ($\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O}$)**",
            "Hall-Héroult electrolysis (reactive metal)",
          ],
          [
            "Silver (Ag)",
            "**Argentite ($\\text{Ag}_2\\text{S}$)**, Horn silver ($\\text{AgCl}$)",
            "Cyanide leaching & zinc displacement",
          ],
        ],
        "Key Ores & Extraction Methods for SEE",
      ),
      quickCheck(
        "Which method concentrates sulfide ores like **Chalcopyrite ($\\text{CuFeS}_2$)** by wetting gangue with water and ore with pine oil?",
        [
          { id: "a", text: "Magnetic separation" },
          { id: "b", text: "Froth flotation" },
          { id: "c", text: "Fractional distillation" },
          { id: "d", text: "Electroplating" },
        ],
        "b",
        "**Froth flotation** buoys hydrophobic sulfide particles up in frothy oil bubbles.",
      ),
    ],
    noteNe: [
      p(
        "**ग्याङ्ग (Gangue):** धाउमा मिसिएको माटो, बालुवा जस्ता अशुद्धता। **सङ्केन्द्रण (Concentration):** हल्का ग्याङ्ग पखाल्ने (Gravity separation), **Froth flotation** (सल्फाइड धाउ जस्तै तामाका लागि), वा चुम्बकीय पृथक्कीकरण।",
      ),
    ],
    noteEn: [
      p(
        "**Metallurgy sequence:** Crushing/Grinding $\\to$ Concentration (Gravity / Froth Flotation / Magnetic) $\\to$ Roasting or Calcination $\\to$ Reduction $\\to$ Refining.",
      ),
    ],
    exampleNe: [
      p("भर्जन (Roasting) र क्याल्सिनेसन (Calcination) बिचको मुख्य भिन्नता लेख्नुहोस्।"),
      step(
        1,
        "**भर्जन (Roasting):** सल्फाइड धाउ ($\\text{CuFeS}_2$) लाई **पर्याप्त हावा/अक्सिजनको उपस्थितिमा** तताएर अक्साइड बनाउनु।",
      ),
      step(
        2,
        "**क्याल्सिनेसन (Calcination):** कार्बोनेट वा हाइड्रेट धाउ ($\\text{CaCO}_3$, बक्साइट) लाई **हावाको अनुपस्थिति वा सीमित हावामा** तताएर अक्साइड बनाउनु।",
      ),
    ],
    exampleEn: [
      p("Why can Iron be extracted by Carbon reduction while Aluminium requires Electrolysis?"),
      step(1, "Iron is moderately reactive; hot carbon / CO easily reduces $\\text{Fe}_2\\text{O}_3$."),
      step(
        2,
        "Aluminium has a much stronger affinity for oxygen, so carbon cannot reduce $\\text{Al}_2\\text{O}_3$; electrolytic reduction is mandatory.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("एल्युमिनियम (Aluminium) धातुको प्रमुख धाउ कुन हो ?")],
      en: [p("Which mineral is the chief commercial ore of Aluminium?")],
      options: [
        opt("a", "हेमाटाइट (Haematite)", "Haematite"),
        opt("b", "बक्साइट (Bauxite)", "Bauxite"),
        opt("c", "चाल्कोपाइराइट (Chalcopyrite)", "Chalcopyrite"),
        opt("d", "आर्जेन्टाइट (Argentite)", "Argentite"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "हेमाटाइट फलामको धाउ हो।", en: "Haematite is an iron ore." },
          c: { ne: "चाल्कोपाइराइट तामाको धाउ हो।", en: "Chalcopyrite is a copper ore." },
          d: { ne: "आर्जेन्टाइट चाँदीको धाउ हो।", en: "Argentite is a silver ore." },
        }),
        explanation: {
          ne: [
            p("बक्साइट ($\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O}$) बाट एल्युमिनियम निष्कासन गरिन्छ।"),
          ],
          en: [
            p(
              "Aluminium is extracted industrially from purified bauxite ($\\text{Al}_2\\text{O}_3\\cdot 2\\text{H}_2\\text{O}$).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "sci-17-metals",
    code: "sci-17-t2-refining-alloy-properties",
    titleNe: "विद्युतीय शुद्धीकरण र मिश्रधातु (Electrorefining & Alloys)",
    titleEn: "Electrolytic Refining of Metals & Properties",
    prefix: "SEE Science Unit 17: Refining & Metal Properties",
    lessonNe: [
      p(
        "निष्कासनपछिको अशुद्ध धातु (जस्तै तामा वा चाँदी) लाई $99.9\\%$ शुद्ध पार्न **विद्युतीय शुद्धीकरण (Electrorefining)** गरिन्छ:",
      ),
      list([
        "**एनोड ($+$):** अशुद्ध धातुको मोटो पाता (यहाँबाट धातु आयन बनेर घोलमा जान्छ; सुन/चाँदी जस्ता अशुद्धि फेदमा **Anode mud** का रूपमा बस्छन्)।",
        "**क्याथोड ($-$):** शुद्ध धातुको पातलो पाता (यहाँ शुद्ध धातु जम्मा हुन्छ)।",
        "**इलेक्ट्रोलाइट:** सोही धातुको लवण घोल (तामाका लागि अम्लीय $\\text{CuSO}_4$)।",
      ]),
    ],
    lessonEn: [
      p(
        "**Electrolytic Refining (Electrorefining)** purifies copper or silver to $99.99\\%$ electrical grade:",
      ),
      list([
        "**Anode ($+$):** Thick slab of impure metal (dissolves into $Cu^{2+}$ ions; insoluble impurities settle below as **anode mud** containing trace Au/Ag).",
        "**Cathode ($-$):** Thin sheet of pure metal (pure copper plates onto it).",
        "**Electrolyte:** Acidified aqueous salt solution of the metal (e.g., $\\text{CuSO}_4 + \\text{H}_2\\text{SO}_4$).",
      ]),
    ],
    noteNe: [
      p(
        "खिया लाग्न नदिन फलाममा जस्ताको लेप लगाउनु **ग्याल्भानाइजेसन (Galvanisation)** र तामा–जस्ता मिलाउनु **पित्तल (Brass)** बनाउनु हो।",
      ),
    ],
    noteEn: [
      p(
        "Connective properties: Copper's tiny electrical resistance fits wiring; Aluminium's low density ($2.7\\text{ g/cm}^3$) and passive oxide coat suit aircraft & kitchen utensils.",
      ),
    ],
    exampleNe: [
      p("धाउ सङ्केन्द्रणमा सल्फाइड धाउ (चाल्कोपाइराइट) का लागि **फ्रथ फ्लोटेसन (Froth flotation)** किन प्रयोग गरिन्छ ?"),
      step(1, "तामाको सल्फाइड कण पाइनको तेल (Pine oil) बाट भिज्दछन् तर ढुङ्गा–माटो (Gangue) पानीबाट भिज्दछन्।"),
      step(2, "हावा फुक्दा तेलको फिँजसँगै धाउ माथि तैरिन्छ र भारी अशुद्धि फेदमा बस्छ।"),
    ],
    exampleEn: [
      p("State what happens at the Anode and Cathode during electrorefining of copper."),
      step(1, "At Anode ($+$): $\\text{Cu}(s) \\to \\text{Cu}^{2+}(aq) + 2e^-$ (impure anode shrinks)."),
      step(2, "At Cathode ($-$): $\\text{Cu}^{2+}(aq) + 2e^- \\to \\text{Cu}(s)$ (pure copper thickens)."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("तामाको विद्युतीय शुद्धीकरण (Electrorefining) गर्दा **शुद्ध तामा** कहाँ जम्मा हुन्छ ?")],
      en: [p("During the electrolytic refining of impure copper, pure copper deposits onto the:")],
      options: [
        opt("a", "एनोड ($+$) मा", "Anode (+)"),
        opt("b", "क्याथोड ($-$) मा", "Cathode (-)"),
        opt("c", "भाँडोको फेदमा (Anode mud)", "Bottom as anode mud"),
        opt("d", "इलेक्ट्रोलाइटको सतहमा", "Electrolyte surface"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "एनोडबाट त अशुद्ध तामा घुलेर जान्छ।", en: "Impure copper dissolves away from the anode." },
          c: {
            ne: "फेदमा जम्मा हुने त अशुद्धि (Anode mud) हो।",
            en: "Anode mud consists of undissolved impurities.",
          },
          d: { ne: "धनायन क्याथोडतिर आकर्षित हुन्छ।", en: "Positive Cu2+ ions migrate to the negative cathode." },
        }),
        explanation: {
          ne: [
            p(
              "$\\text{Cu}^{2+}$ आयनहरू ऋणात्मक क्याथोड ($-$) तर्फ गई इलेक्ट्रोन प्राप्त गरेर शुद्ध तामाका रूपमा टाँसिन्छन्।",
            ),
          ],
          en: [
            p(
              "$\\text{Cu}^{2+}$ ions migrate to the cathode ($-$) and gain electrons to deposit as pure copper.",
            ),
          ],
        },
      },
    },
  },

  // ── Unit 18: Hydrocarbons and their Compounds ──────────────────────────────
  {
    parentCode: "sci-18-hydrocarbons",
    code: "sci-18-t1-alkane-alkene-alkyne-homologous",
    titleNe: "अल्केन, अल्किन र अल्काइन (सन्तृप्त र असन्तृप्त हाइड्रोकार्बन)",
    titleEn: "Saturated vs Unsaturated Hydrocarbons: Alkane, Alkene & Alkyne",
    prefix: "SEE Science Unit 18: Alkane, Alkene & Alkyne",
    lessonNe: [
      p(
        "कार्बन र हाइड्रोजन मात्र मिलेर बनेका यौगिक **हाइड्रोकार्बन** हुन्। कार्बन–कार्बन बन्धनका आधारमा ३ समजातीय श्रेणी (Homologous series) हुन्छन्:",
      ),
      formulaCard(
        "हाइड्रोकार्बन समजातीय श्रेणी सामान्य सूत्र",
        "\\text{Alkane: } C_nH_{2n+2}, \\qquad \\text{Alkene: } C_nH_{2n}, \\qquad \\text{Alkyne: } C_nH_{2n-2}",
        [
          { symbol: "सन्तृप्त (Alkane)", meaning: "एकल बन्धन (C–C), जस्तै CH₄, C₂H₆" },
          { symbol: "असन्तृप्त (Alkene/Alkyne)", meaning: "C=C वा C≡C (ब्रोमिन पानी रङ्गहीन बनाउँछन्)" },
        ],
        "हरेक क्रमिक सदस्यबीच -CH₂- (परमाणु भार 14) को अन्तर हुन्छ।",
      ),
      table(
        ["श्रेणी", "सामान्य सूत्र", "बन्धन प्रकार", "प्रमुख उदाहरण"],
        [
          [
            "अल्केन (सन्तृप्त)",
            "$\\text{C}_n\\text{H}_{2n+2}$",
            "एकल बन्धन ($C-C$)",
            "मिथेन ($\\text{CH}_4$), इथेन ($\\text{C}_2\\text{H}_6$), प्रोपेन ($\\text{C}_3\\text{H}_8$)",
          ],
          [
            "अल्किन (असन्तृप्त)",
            "$\\text{C}_n\\text{H}_{2n}$",
            "दोहोरो बन्धन ($C=C$)",
            "इथिन ($\\text{C}_2\\text{H}_4$), प्रोपिन ($\\text{C}_3\\text{H}_6$)",
          ],
          [
            "अल्काइन (असन्तृप्त)",
            "$\\text{C}_n\\text{H}_{2n-2}$",
            "तेहेरो बन्धन ($C\\equiv C$)",
            "इथाइन / एसिटिलिन ($\\text{C}_2\\text{H}_2$), प्रोपाइन ($\\text{C}_3\\text{H}_4$)",
          ],
        ],
        "हाइड्रोकार्बन समजातीय श्रेणी तालिका",
      ),
      quickCheck(
        "कुन हाइड्रोकार्बन ग्यासले रातो-खैरो **ब्रोमिन पानी (Bromine water)** लाई तुरुन्तै रङ्गहीन बनाउँछ ?",
        [
          { id: "a", text: "मिथेन ($\\text{CH}_4$)" },
          { id: "b", text: "इथेन ($\\text{C}_2\\text{H}_6$)" },
          { id: "c", text: "इथिन ($\\text{C}_2\\text{H}_4$ — असन्तृप्त)" },
          { id: "d", text: "प्रोपेन ($\\text{C}_3\\text{H}_8$)" },
        ],
        "c",
        "**इथिन ($\\text{C}_2\\text{H}_4$)** मा $C=C$ द्विबन्ध हुने भएकाले यो असन्तृप्त हो र ब्रोमिन पानी रङ्गहीन बनाउँछ।",
      ),
    ],
    lessonEn: [
      p(
        "Hydrocarbons form **homologous series** where successive members differ by a **$-\\text{CH}_2-$** unit:",
      ),
      formulaCard(
        "Hydrocarbon General Formulas",
        "\\text{Alkane: } C_nH_{2n+2}, \\qquad \\text{Alkene: } C_nH_{2n}, \\qquad \\text{Alkyne: } C_nH_{2n-2}",
        [
          { symbol: "Alkanes (Paraffins)", meaning: "Saturated single C–C bonds (low reactivity)" },
          { symbol: "Alkenes / Alkynes", meaning: "Unsaturated double/triple bonds (decolorize Br₂ water)" },
        ],
        "Note n = 1 exists only for Methane (CH₄); Alkenes and Alkynes start at n = 2.",
      ),
      table(
        ["Series", "General Formula", "Bonding & Nature", "Examples ($n=2, 3$)"],
        [
          [
            "Alkanes",
            "$\\text{C}_n\\text{H}_{2n+2}$",
            "Single $C-C$ (**Saturated**)",
            "Ethane ($\\text{C}_2\\text{H}_6$), Propane ($\\text{C}_3\\text{H}_8$)",
          ],
          [
            "Alkenes",
            "$\\text{C}_n\\text{H}_{2n}$",
            "At least one $C=C$ (**Unsaturated**)",
            "Ethene ($\\text{C}_2\\text{H}_4$), Propene ($\\text{C}_3\\text{H}_6$)",
          ],
          [
            "Alkynes",
            "$\\text{C}_n\\text{H}_{2n-2}$",
            "At least one $C\\equiv C$ (**Unsaturated**)",
            "Ethyne ($\\text{C}_2\\text{H}_2$), Propyne ($\\text{C}_3\\text{H}_4$)",
          ],
        ],
        "SEE Hydrocarbon Formulas & Bonding",
      ),
      quickCheck(
        "Which gas decolorizes reddish-brown **bromine water**, proving unsaturation ($C=C$)?",
        [
          { id: "a", text: "Methane ($\\text{CH}_4$)" },
          { id: "b", text: "Ethane ($\\text{C}_2\\text{H}_6$)" },
          { id: "c", text: "Ethene ($\\text{C}_2\\text{H}_4$)" },
          { id: "d", text: "Propane ($\\text{C}_3\\text{H}_8$)" },
        ],
        "c",
        "**Ethene ($\\text{C}_2\\text{H}_4$)** undergoes addition across its $C=C$ double bond, turning bromine water colourless.",
      ),
    ],
    noteNe: [
      p(
        "**प्याराफिन vs ओलेफिन:** अल्केन कम क्रियाशील भएकाले 'प्याराफिन' र अल्किन तेल जस्तो उत्पाद बनाउने भएकाले 'ओलेफिन' भनिन्छ; **ब्रोमिन पानी** लाई रङ्गहीन बनाउने ग्यास असन्तृप्त (अल्किन/अल्काइन) हो।",
      ),
    ],
    noteEn: [
      p(
        "Because alkenes ($n\\ge 2$) and alkynes ($n\\ge 2$) need two carbons to form a double/triple bond, $n=1$ exists **only for Methane ($\\text{CH}_4$)**.",
      ),
    ],
    exampleNe: [
      p(
        "मिथेन ($\\text{CH}_4$), इथिन ($\\text{C}_2\\text{H}_4$) र ब्युटेन ($\\text{C}_4\\text{H}_{10}$) को १/१ प्रमुख उपयोग लेख्नुहोस्।",
      ),
      step(1, "**मिथेन:** गोबर ग्यासको मुख्य इन्धन। **इथिन:** पोलिथिन र काँचो फलफूल कृत्रिम रूपमा पकाउन।"),
      step(2, "**ब्युटेन / प्रोपेन:** भान्साको एल.पी.जी. (LPG) ग्यास सिलिन्डरमा इन्धनका रूपमा।"),
    ],
    exampleEn: [
      p("Identify which series $\\text{C}_4\\text{H}_8$ belongs to and draw its condensed structure."),
      step(1, "Matching $\\text{C}_n\\text{H}_{2n}$ with $n = 4$ gives an **Alkene (Butene)**."),
      step(2, "Condensed structure of But-1-ene: $\\text{CH}_2=\\text{CH}-\\text{CH}_2-\\text{CH}_3$."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("तेहेरो सहसंयोजक बन्धन ($-C \\equiv C-$) भएको असन्तृप्त हाइड्रोकार्बन श्रेणी 'अल्काइन' को सामान्य सूत्र कुन हो ?"),
      ],
      en: [
        p(
          "Which general formula represents the unsaturated Alkyne series containing a carbon-carbon triple bond?",
        ),
      ],
      options: [
        opt("a", "$\\text{C}_n\\text{H}_{2n+2}$", "CnH2n+2"),
        opt("b", "$\\text{C}_n\\text{H}_{2n}$", "CnH2n"),
        opt("c", "$\\text{C}_n\\text{H}_{2n-2}$", "CnH2n-2"),
        opt("d", "$\\text{C}_n\\text{H}_{2n+1}\\text{OH}$", "CnH2n+1OH"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "यो सन्तृप्त अल्केनको सूत्र हो।", en: "$\\text{C}_n\\text{H}_{2n+2}$ is the Alkane formula." },
          b: {
            ne: "यो दोहोरो बन्धन भएको अल्किनको सूत्र हो।",
            en: "$\\text{C}_n\\text{H}_{2n}$ is the Alkene formula.",
          },
          d: { ne: "यो अल्कोहलको सामान्य सूत्र हो।", en: "$\\text{C}_n\\text{H}_{2n+1}\\text{OH}$ is Alcohol." },
        }),
        explanation: {
          ne: [
            p(
              "अल्काइन ($n \\ge 2$) मा $n$ कार्बनका लागि $2n-2$ हाइड्रोजन हुन्छन्, जस्तै इथाइन $\\text{C}_2\\text{H}_2$।",
            ),
          ],
          en: [
            p(
              "Alkynes follow $\\text{C}_n\\text{H}_{2n-2}$, starting with Ethyne ($\\text{C}_2\\text{H}_2$).",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "sci-18-hydrocarbons",
    code: "sci-18-t2-alcohols-glycerol-functional-groups",
    titleNe: "अल्कोहल (इथेनोल र ग्लिसरोल) तथा क्रोयात्मक समूह",
    titleEn: "Alcohols: Ethanol vs Glycerol & Functional Groups",
    prefix: "SEE Science Unit 18: Alcohols & Glycerol",
    lessonNe: [
      p(
        "हाइड्रोकार्बनमा एक वा बढी हाइड्रोजन परमाणु हटाई **हाइड्रोक्सिल ($-\\text{OH}$)** समूह जोडिँदा **अल्कोहल** बन्दछ:",
      ),
      table(
        ["यौगिक", "सूत्र र प्रकार", "प्रमुख उपयोग"],
        [
          [
            "मिथाइल अल्कोहल (Methanol)",
            "$\\text{CH}_3\\text{OH}$ (मोनोहाइड्रिक)",
            "रङ, भार्निसको घोलक; **अत्यन्त विषालु (अन्धोपन)**",
          ],
          [
            "इथाइल अल्कोहल (Ethanol)",
            "$\\text{C}_2\\text{H}_5\\text{OH}$ (मोनोहाइड्रिक)",
            "ह्यान्ड सेनिटाइजर, टिन्चर आयोडिन, स्पिरिट ल्याम्प, पेय",
          ],
          [
            "ग्लिसरोल (Glycerol)",
            "$\\text{C}_3\\text{H}_5(\\text{OH})_3$ (**ट्राइहाइड्रिक**)",
            "छाला फुटेको क्रिम/लोसन (मीठो, आर्द्रता कायम राख्ने)",
          ],
        ],
        "प्रमुख अल्कोहल र यिनको तुलना",
      ),
    ],
    lessonEn: [
      p(
        "Replacing hydrogen atoms in an alkane with **Hydroxyl ($-\\text{OH}$)** groups yields mono-, di-, or trihydric alcohols:",
      ),
      table(
        ["Alcohol", "Formula & Class", "Key Properties & Uses"],
        [
          [
            "Ethanol",
            "$\\text{C}_2\\text{H}_5\\text{OH}$ (Monohydric)",
            "Volatile antiseptic/solvent, hand sanitiser, tincture of iodine, biofuel",
          ],
          [
            "Glycerol (Propane-1,2,3-triol)",
            "$\\text{CH}_2(\\text{OH})-\\text{CH}(\\text{OH})-\\text{CH}_2(\\text{OH})$ (Trihydric)",
            "Viscous, sweet, hygroscopic; prevents dry chapped skin in lotions & soaps",
          ],
        ],
        "Ethanol vs Glycerol Comparison",
      ),
    ],
    noteNe: [
      p(
        "अल्कोहल समूहमा जति धेरै $-\\text{OH}$ समूह हुन्छन् (जस्तै ग्लिसरोलमा ३ ओटा), त्यति नै बाक्लो र पानी सोस्ने (Hygroscopic) र मीठो हुन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Know the suffix rule: **$-\\text{OH}$** turns alkane root $\\to$ **-anol** (Methane $\\to$ Methanol, Ethane $\\to$ Ethanol).",
      ),
    ],
    exampleNe: [
      p("जाडो याममा हातखुट्टा फुट्न नदिन लोसनमा **ग्लिसरोल** किन मिसाइन्छ ?"),
      step(
        1,
        "ग्लिसरोलमा तीनओटा $-\\text{OH}$ समूह हुने भएकाले यो हावाबाट चिस्यान तान्ने (**आर्द्रताग्राही / Hygroscopic**) गुणको हुन्छ।",
      ),
      step(2, "यसले छालामा पानीको मात्रा जोगाई नरम र फुटेको निको पार्न मद्दत गर्छ।"),
    ],
    exampleEn: [
      p("Write the structural formula and IUPAC name of Glycerol."),
      step(
        1,
        "Structure: $\\text{CH}_2\\text{OH}-\\text{CHOH}-\\text{CH}_2\\text{OH}$ (Molecular: $\\text{C}_3\\text{H}_8\\text{O}_3$).",
      ),
      step(2, "IUPAC name: **Propane-1,2,3-triol**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("तीनओटा हाइड्रोक्सिल ($-\\text{OH}$) समूह भएको 'ट्राइहाइड्रिक अल्कोहल' तलकामध्ये कुन हो ?")],
      en: [p("Which compound is a trihydric alcohol containing three $-\\text{OH}$ groups per molecule?")],
      options: [
        opt("a", "इथेनोल ($\\text{C}_2\\text{H}_5\\text{OH}$)", "Ethanol"),
        opt("b", "मिथेनोल ($\\text{CH}_3\\text{OH}$)", "Methanol"),
        opt("c", "ग्लिसरोल ($\\text{C}_3\\text{H}_5(\\text{OH})_3$)", "Glycerol"),
        opt("d", "इथिलिन ग्लाइकोल ($\\text{C}_2\\text{H}_4(\\text{OH})_2$)", "Ethylene glycol"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "इथेनोलमा एउटै मात्र $-\\text{OH}$ (मोनोहाइड्रिक) हुन्छ।",
            en: "Ethanol has only one $-\\text{OH}$ group.",
          },
          b: { ne: "मिथेनोल मोनोहाइड्रिक अल्कोहल हो।", en: "Methanol has only one $-\\text{OH}$ group." },
          d: {
            ne: "इथिलिन ग्लाइकोल डाइहाइड्रिक (२ ओटा $-\\text{OH}$) हो।",
            en: "Glycol has two $-\\text{OH}$ groups (dihydric).",
          },
        }),
        explanation: {
          ne: [
            p(
              "ग्लिसरोल ($\\text{C}_3\\text{H}_5(\\text{OH})_3$) तीन हाइड्रोक्सिल समूह भएको ट्राइहाइड्रिक अल्कोहल हो।",
            ),
          ],
          en: [p("Glycerol carries three $-\\text{OH}$ groups on a 3-carbon chain (Propane-1,2,3-triol).")],
        },
      },
    },
  },

  // ── Unit 19: Chemicals Used in Daily Life ──────────────────────────────────
  {
    parentCode: "sci-19-daily-chemicals",
    code: "sci-19-t1-food-preservatives-soaps-detergents",
    titleNe: "खाद्य परिरक्षक, साबुन र डिटर्जेन्ट",
    titleEn: "Food Preservatives, Soap vs Synthetic Detergents",
    prefix: "SEE Science Unit 19: Preservatives, Soap & Detergent",
    lessonNe: [
      p(
        "**खाद्य परिरक्षक (Preservatives):** खाद्य पदार्थ सड्न नदिन प्रयोग गरिने **प्राकृतिक** (नुन, चिनी, तोरीको तेल, बेसार, घाममा सुकाउने) र **रासायनिक** (**सोडियम बेन्जोएट**, पोटासियम मेटाबाइसल्फाइट) परिरक्षकहरू हुन्छन्।",
      ),
      table(
        ["विशेषता", "साबुन (Soap)", "डिटर्जेन्ट (Detergent)"],
        [
          [
            "स्रोत / रासायनिक रूप",
            "वनस्पति तेल/बोसो र NaOH (**सोडियम स्टेयरेट**)",
            "पेट्रोलियम सल्फोनिक अम्लको लवण (**अल्काइल बेन्जिन सल्फोनेट**)",
          ],
          ["कडा पानी (Hard water)", "अघुलनशील स्كم बनाउँछ — सफा गर्दैन", "कडा पानीमा पनि मज्जाले फिँज आउँछ"],
          [
            "जैविक विच्छेदन",
            "सजिलै **जैव–विघटनशील (Biodegradable)**",
            "केही प्रकार पानी प्रदूषण गर्ने (Non-biodegradable)",
          ],
        ],
        "साबुन र डिटर्जेन्टको तुलना",
      ),
    ],
    lessonEn: [
      p(
        "**Food Preservatives** halt spoilage by inhibiting bacteria/fungi: **First-generation natural** (salt, sugar, vinegar, turmeric, sun-drying) vs **Chemical** (**Sodium benzoate** in juices/pickles, Calcium propionate in bread).",
      ),
      table(
        ["Feature", "Soap", "Synthetic Detergent"],
        [
          [
            "Raw Materials",
            "Plant oil / fat + $\\text{NaOH}$ (Saponification)",
            "Petroleum hydrocarbons + $\\text{H}_2\\text{SO}_4$ + Alkali",
          ],
          [
            "In Hard Water ($Ca^{2+}/Mg^{2+}$)",
            "Forms insoluble scum; poor lather",
            "**Works cleanly**; produces rich lather",
          ],
          ["Environment", "Readily **biodegradable**", "Slower biodegradation; may cause foam pollution"],
        ],
        "Soap vs Synthetic Detergent",
      ),
    ],
    noteNe: [
      p(
        "**अत्यधिक नुन/चिनी:** परासरण (Osmosis) द्वारा सूक्ष्मजीवको पानी सोसेर ब्याक्टेरिया मर्ने हुँदा अचार/मुरब्बा लामो समय टिक्छ।",
      ),
    ],
    noteEn: [
      p(
        "Soaps fail in hard water because $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$ ions precipitate fatty-acid anions as sticky **soap scum**.",
      ),
    ],
    exampleNe: [
      p("जुस वा अचार कारखानामा प्रयोग गरिने १ रासायनिक र २ प्राकृतिक खाद्य परिरक्षकका नाम लेख्नुहोस्।"),
      step(1, "**रासायनिक परिरक्षक:** सोडियम बेन्जोएट (Sodium benzoate)।"),
      step(2, "**प्राकृतिक परिरक्षक:** खाने नुन ($\\text{NaCl}$) र भिनेगर / तोरीको तेल।"),
    ],
    exampleEn: [
      p(
        "Why do detergents clean clothes effectively even in hard well water while traditional soaps leave scum?",
      ),
      step(1, "Calcium and magnesium salts of soap are **insoluble**, precipitating as grey scum."),
      step(
        2,
        "Calcium and magnesium salts of synthetic detergents remain **soluble**, allowing micelle cleaning to proceed freely.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("अचार, जाम र प्याकेटका जुस लामो समयसम्म नबिग्रियोस् भनी प्रयोग गरिने मुख्य रासायनिक खाद्य परिरक्षक कुन हो ?"),
      ],
      en: [
        p(
          "Which chemical is widely used as a synthetic food preservative in packaged fruit juices, jams, and pickles?",
        ),
      ],
      options: [
        opt("a", "सोडियम बेन्जोएट (Sodium benzoate)", "Sodium benzoate"),
        opt("b", "सोडियम हाइड्रोक्साइड ($\\text{NaOH}$)", "Sodium hydroxide"),
        opt("c", "डि.डि.टी. (DDT)", "DDT"),
        opt("d", "बोरिक अम्ल", "Boric acid"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "कास्टिक सोडा विषालु क्षार हो, खानामा राखिँदैन।",
            en: "NaOH is corrosive lye used for soap making.",
          },
          c: { ne: "डीडीटी प्रतिबन्धित कीटनाशक हो।", en: "DDT is a banned persistent insecticide." },
          d: {
            ne: "बोरिक अम्ल खाद्य परिरक्षक होइन।",
            en: "Boric acid is unsafe as a general food preservative.",
          },
        }),
        explanation: {
          ne: [p("सोडियम बेन्जोएटले ढुसी र ब्याक्टेरियाको वृद्धि रोकी अमिला खाद्य वस्तु सुरक्षित राख्छ।")],
          en: [p("Sodium benzoate inhibits yeasts, moulds, and bacteria in acidic foods.")],
        },
      },
    },
  },
  {
    parentCode: "sci-19-daily-chemicals",
    code: "sci-19-t2-pesticides-chemical-pollution",
    titleNe: "कीटनाशक विषादी र रासायनिक प्रदूषणको नियन्त्रण",
    titleEn: "Pesticides, Chemical Pollution & Sustainable Farming",
    prefix: "SEE Science Unit 19: Pesticides & Chemical Safety",
    lessonNe: [
      p(
        "बालीनाली जोगाउन **कीटनाशक (Insecticides - मेलाथियन)**, **ढुसीनाशक (Fungicides)** र **झारनाशक (Herbicides)** प्रयोग गरिन्छ; तर असन्तुलित प्रयोगले गम्भीर **रासायनिक प्रदूषण** निम्त्याउँछ:",
      ),
      list([
        "**प्रभाव:** **डी.डि.टी. (DDT)** जस्ता विषादी खाद्य शृङ्खलामा जम्मा भई (**जैविक आवर्धन / Biomagnification**) चरा र मानव स्नायु प्रणालीमा हानि गर्छन्।",
        "**नियन्त्रण:** प्राङ्गारिक मल, **एकीकृत शत्रुजीव व्यवस्थापन (IPM)**, जैविक कीटनाशक (नीम, तितेपाती, गाईको गहुँत), र विषादी छरेपछि निर्धारित **प्रतीक्षा अवधि (Waiting period)** पूरा भएपछि मात्र तरकारी बेच्ने।",
      ]),
    ],
    lessonEn: [
      p(
        "Improper pesticide and detergent disposal creates persistent soil/water toxicity (**biomagnification** along food chains):",
      ),
      list([
        "**Pesticide Categories:** Insecticides (Malathion, Cypermethrin), Fungicides (Copper oxychloride, Carbendazim), Rodenticides (Zinc phosphide).",
        "**Harm of Persistent Chemicals:** Non-biodegradable pesticides (like DDT) and heavy metals accumulate in fish/milk and cause hormonal/nervous disorders.",
        "**Safer Alternatives:** **Integrated Pest Management (IPM)** combining botanical sprays (neem oil, mugwort), crop rotation, organic compost, and strict pre-harvest waiting periods.",
      ]),
    ],
    noteNe: [
      p(
        "विषादी छर्दा नाक–मुख छोप्ने मास्क, पञ्जा प्रयोग गर्ने, हावा चलेको विपरीत दिशातिर नछर्ने र खाली बट्टा पानीको मुहानमा नफाल्ने बानी अनिवार्य छ।",
      ),
    ],
    noteEn: [
      p(
        "Always use PPE (mask, gloves, goggles) when spraying and wait the recommended pre-harvest interval before consuming sprayed produce.",
      ),
    ],
    exampleNe: [
      p("रासायनिक कीटनाशकको सट्टा एकीकृत शत्रुजीव व्यवस्थापन (IPM) अपनाउँदा हुने ३ फाइदा लेख्नुहोस्।"),
      step(1, "माटोको उर्वरा शक्ति र मित्रु कीरा (मौरी, गँड्यौला) सुरक्षित रहन्छन्।"),
      step(2, "तरकारी र पानीमा विषको अवशेष नहुने हुँदा मानव स्वास्थ्य जोगिन्छ र किसानको खर्च घट्छ।"),
    ],
    exampleEn: [
      p("Explain **Biomagnification** with a short aquatic food-chain example."),
      step(1, "Trace DDT washed from farms enters plankton in low concentrations."),
      step(
        2,
        "Small fish eat many plankton, large fish eat many small fish, and fish-eating birds accumulate toxic DDT levels thinning their eggshells.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("खाद्य शृङ्खलाको माथिल्लो तहमा पुग्दै जाँदा नजल्ने रासायनिक विषादीको साद्रता बढ्दै जाने प्रक्रियालाई के भनिन्छ ?"),
      ],
      en: [
        p(
          "What is the progressive buildup of persistent, non-biodegradable pesticides at higher levels of a food chain called?",
        ),
      ],
      options: [
        opt("a", "जैविक आवर्धन (Biomagnification)", "Biomagnification"),
        opt("b", "साबुनीकरण (Saponification)", "Saponification"),
        opt("c", "परागसेचन (Pollination)", "Pollination"),
        opt("d", "अवसादन (Sedimentation)", "Sedimentation"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "साबुनीकरण तेल र क्षारबाट साबुन बनाउने प्रतिक्रिया हो।",
            en: "Saponification makes soap from fats and alkali.",
          },
          c: { ne: "परागसेचन फूलको प्रजनन प्रक्रिया हो।", en: "Pollination transfers plant pollen." },
          d: {
            ne: "अवसादन तरलबाट कण फेदमा थिग्रने प्रक्रिया हो।",
            en: "Sedimentation settles suspended particles.",
          },
        }),
        explanation: {
          ne: [
            p(
              "नकुहिने विषादी बोसोमा घुलेर माथिल्ला उपभोक्ता (माछा, चरा, मानव) मा थुप्रिँदै जाने प्रक्रिया जैविक आवर्धन (Biomagnification) हो।",
            ),
          ],
          en: [
            p(
              "Biomagnification concentrates persistent toxins like DDT at successively higher trophic levels.",
            ),
          ],
        },
      },
    },
  },
];

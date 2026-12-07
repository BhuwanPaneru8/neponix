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
 * Wave 14 (Part A) — 3 NEB Class 11 Chemistry topics (Bonding/MOT, Periodic Trends & Industrial Acids).
 */
export const NEB11_WAVE14_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c11-che-atomic-bonding",
    code: "c11-che-t9-hybridization-mot-molecular-orbitals-bond-order",
    titleNe: "NEB कक्षा ११ रसायनशास्त्र: Hybridization (sp, sp2, sp3) र Molecular Orbital Theory (MOT)",
    titleEn: "NEB Class 11 Chemistry: Hybridization Shapes & Molecular Orbital Theory (Bond Order)",
    prefix: "NEB 11 Chemistry 9: Hybridization & MOT",
    lessonNe: [
      p(
        "अणुहरूको वास्तविक ज्यामिति (**Shape & Bond Angle**) बुझ्न **Hybridization ($sp, sp^2, sp^3$)** र अणु किन बन्छ / चुम्बकीय गुण (**Paramagnetic vs Diamagnetic**) कस्तो हुन्छ भनी जान्न **Molecular Orbital Theory (MOT)** अत्यावश्यक छ!",
      ),
      m(
        "\\text{Bond Order (MOT)} = \\frac{N_b - N_a}{2}, \\qquad \\text{Steric Number } H = \\frac{1}{2}(V + M - C + A)",
      ),
      table(
        ["Hybridization / अणु", "ज्यामिति र कोण", "मुख्य NEB / IOE–CEE उदाहरण"],
        [
          [
            "**$sp$ ($H = 2$)**",
            "Linear ($180^\\circ$)",
            "$\\text{BeCl}_2$, $\\text{CO}_2$, Acetylene ($\\text{C}_2\\text{H}_2$)",
          ],
          [
            "**$sp^2$ ($H = 3$)**",
            "Trigonal Planar ($120^\\circ$)",
            "$\\text{BF}_3$, Ethene ($\\text{C}_2\\text{H}_4$), Graphite",
          ],
          [
            "**$sp^3$ ($H = 4$)**",
            "Tetrahedral ($109.5^\\circ$)",
            "$\\text{CH}_4$, तर Lone Pair ले कोणात्मक घटाउँछ: $\\text{NH}_3$ ($107^\\circ$), $\\text{H}_2\\text{O}$ ($104.5^\\circ$)!",
          ],
          [
            "**MOT चुम्बकीय गुण**",
            "**Unpaired $e^-$** भए **Paramagnetic**",
            "**$\\text{O}_2$ ($BO = 2$, २ unpaired $e^-$ in $\\pi^*$)** Paramagnetic हो (VBT ले व्याख्या गर्न सकेन!)",
          ],
        ],
        "Hybridization र MOT मुख्य निष्कर्ष तालिका",
      ),
    ],
    lessonEn: [
      p(
        "**MOT Bond Order Speed Ladder (`10` to `20` total electrons):**\nTotal $14\\text{ e}^-$ (**$\\text{N}_2, \\text{CO}, \\text{CN}^-$**) sits at the peak **Bond Order $= 3.0$**! Every electron you add or remove shifts Bond Order down by **$0.5$** ($13 \\rightarrow 2.5$, $15 \\rightarrow 2.5$, $16\\ (\\text{O}_2) \\rightarrow 2.0$, $12 \\rightarrow 2.0$, $10\\ (\\text{B}_2) \\rightarrow 1.0$). Higher Bond Order = **shorter bond length & higher bond dissociation energy**!",
      ),
      callout(
        "keyPoint",
        "**Why Does $\\text{He}_2$ Not Exist?** In MOT, $\\sigma_{1s}^2$ ($N_b = 2$) and $\\sigma^*_{1s}{}^2$ ($N_a = 2$) give **Bond Order $= (2 - 2)/2 = 0$**, whereas **$\\text{H}_2^+$** has $BO = 0.5$ and is stable in gas phase!",
      ),
    ],
    noteNe: [
      p(
        "**सुपर ट्रिक ($14\\text{ e}^-$ शिखर):** जहिले कुल इलेक्ट्रोन **$14$** आउँछ (जस्तै $\\text{N}_2, \\text{CO}$), Bond Order **$3.0$** हुन्छ; प्रत्येक $\\pm 1$ इलेक्ट्रोनमा Bond Order **$0.5$** ले घट्छ — $\\text{O}_2$ ($16\\text{ e}^-$) को $BO = 2.0$ र $\\text{O}_2^+$ ($15\\text{ e}^-$) को $BO = 2.5$!",
      ),
    ],
    noteEn: [
      p(
        "**Lone-pair repulsion rule:** $\\text{CH}_4$, $\\text{NH}_3$, and $\\text{H}_2\\text{O}$ all share **$sp^3$** hybridization, yet bond angles drop **$109.5^\\circ \\rightarrow 107^\\circ \\rightarrow 104.5^\\circ$** because `lp–lp > lp–bp > bp–bp` repulsion.",
      ),
    ],
    exampleNe: [
      p(
        "**$\\text{O}_2$, $\\text{O}_2^+$ र $\\text{O}_2^-$** मध्ये कुनको **Bond Order** सबैभन्दा बढी र बन्ध लम्बाइ सबैभन्दा छोटो हुन्छ ?",
      ),
      step(
        1,
        "$\\text{O}_2^+$ ($15\\text{ e}^-$, $BO = 2.5$) > $\\text{O}_2$ ($16\\text{ e}^-$, $BO = 2.0$) > $\\text{O}_2^-$ ($17\\text{ e}^-$, $BO = 1.5$), त्यसैले **$\\text{O}_2^+$** को Bond Order अधिकतम छ।",
      ),
    ],
    exampleEn: [
      p(
        "Compute Steric Number $H$ and hybridization of Sulfur in **$\\text{SF}_4$** ($S$ has $6$ valence electrons, $4$ monovalent Fluorines).",
      ),
      step(
        1,
        "$H = \\frac{1}{2}(6 + 4) = 5 \\implies$ **$sp^3d$ hybridization** (Seesaw shape due to 1 lone pair).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "Molecular Orbital Theory (MOT) अनुसार अक्सिजन अणु (**$\\text{O}_2$**) किन **अनुचुम्बकीय (Paramagnetic)** हुन्छ र यसको **Bond Order** कति हो ?",
        ),
      ],
      en: [
        p(
          "According to Molecular Orbital Theory, why is **$\\text{O}_2$** paramagnetic and what is its **Bond Order**?",
        ),
      ],
      options: [
        opt("a", "सबै इलेक्ट्रोन जोडी मिलेका हुन्छन्; BO = 2", "All electrons paired; BO = 2"),
        opt(
          "b",
          "antibonding pi* कक्षकमा २ अयुग्मित (unpaired) इलेक्ट्रोन हुन्छन्; BO = 2",
          "Two unpaired electrons in antibonding pi* orbitals; BO = 2",
        ),
        opt(
          "c",
          "bonding कक्षकमा १ अयुग्मित इलेक्ट्रोन; BO = 1.5",
          "One unpaired electron in bonding orbital; BO = 1.5",
        ),
        opt("d", "कुनै अयुग्मित इलेक्ट्रोन हुँदैन; BO = 3", "No unpaired electrons; BO = 3"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "यदि सबै इलेक्ट्रोन जोडी मिलेका भए $\\text{O}_2$ Diamagnetic हुन्थ्यो (Paramagnetic होइन)।",
            en: "Paired electrons would make O2 diamagnetic rather than paramagnetic.",
          },
          c: {
            ne: "$\\text{O}_2$ मा कुल $16$ इलेक्ट्रोन र $N_b = 10, N_a = 6$ भएकाले $BO = (10-6)/2 = 2$ हुन्छ।",
            en: "O2 has 16 electrons giving BO = (10 - 6)/2 = 2, not 1.5.",
          },
          d: {
            ne: "$BO = 3$ त $\\text{N}_2$ ($14$ इलेक्ट्रोन) को हुन्छ।",
            en: "BO = 3 belongs to N2 (14 electrons).",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-che-periodic-redox",
    code: "c11-che-t10-periodic-trends-ionization-electronegativity-electron-affinity",
    titleNe: "आधुनिक आवर्त तालिका: आयनीकरण ऊर्जा (IE), Electron Affinity र Electronegativity अपवाद",
    titleEn: "NEB Class 11 Periodic Trends: Ionization Enthalpy, Electron Gain & Key Exceptions",
    prefix: "NEB 11 Chemistry 10: Periodic Trends",
    lessonNe: [
      p(
        "आवर्त तालिकामा **बायाँबाट दायाँ (Period)** जाँदा प्रभावकारी नाभिकीय आवेश ($Z_{\\text{eff}}$) बढ्छ र परमाणु आकार घट्छ; **माथिबाट तल (Group)** झर्दा नयाँ कोष थपिने हुनाले परमाणु त्रिज्या बढ्छ। तर NEB र CEE/IOE मा **तीनै मुख्य अपवाद** बाट प्रश्न आउँछन्!",
      ),
      table(
        ["गुण (Property)", "सामान्य आवर्त प्रवृत्ति", "NEB / CEE अनिवार्य अपवाद"],
        [
          [
            "**Atomic Radius**",
            "Period मा घट्छ, Group मा बढ्छ",
            "**Noble gases** को Van der Waals त्रिज्या तुलनात्मक रूपमा ठूलो मानिन्छ; **Isoelectronic**: $\\text{N}^{3-} > \\text{O}^{2-} > \\text{F}^- > \\text{Na}^+ > \\text{Mg}^{2+}$",
          ],
          [
            "**First Ionization Energy ($IE_1$)**",
            "Period मा बायाँ $\\rightarrow$ दायाँ बढ्छ",
            "**$\\text{Be} > \\text{B}$** (पूर्ण $2s^2$) र **$\\text{N} > \\text{O}$** (**अर्ध–पूर्ण स्थिर $2p^3$** विन्यास!)",
          ],
          [
            "**Electron Affinity ($|\\Delta_{eg}H|$)**",
            "ह्यालोजेनको अधिकतम",
            "**$\\text{Cl} > \\text{F}$** (सानो $2p$ कोषमा इलेक्ट्रोन–इलेक्ट्रोन विकर्षणका कारण क्लोरिन अगाडि!)",
          ],
          [
            "**Electronegativity**",
            "F > O > N ≈ Cl > Br",
            "**Fluorine ($4.0$)** समग्र आवर्त तालिकाको सर्वाधिक विद्युत्–ऋणात्मक तत्व हो",
          ],
        ],
        "आवर्त प्रवृत्ति र अपवाद कुञ्जी तालिका",
      ),
    ],
    lessonEn: [
      p(
        "**Three Classic Entrance Traps Explained:**\n1. **Why is $IE_1(\\text{N}) > IE_1(\\text{O})$?** Nitrogen ($1s^2 2s^2 2p^3$) has an extra-stable **half-filled $2p$ subshell** ($p^3$), whereas Oxygen ($2p^4$) readily loses one electron to reach half-filled stability!\n2. **Why is Electron Affinity of Cl higher than F?** Fluorine's compact $n=2$ shell creates strong inter-electronic repulsion for an incoming electron compared with Chlorine's roomier $3p$ subshell (**$\\text{Cl} > \\text{F} > \\text{Br} > \\text{I}$**).\n3. **Second Ionization Energy jump:** Removing the second electron from $\\text{Na}^+$ breaks a stable Neon octet, causing a massive jump in $IE_2$!",
      ),
    ],
    noteNe: [
      p(
        "**याद राख्ने सजिलो सूत्र:** आवर्त तालिकाको **सबैभन्दा बढी Electronegativity = Fluorine ($\text{F}$)**, **सबैभन्दा बढी Electron Affinity = Chlorine ($\text{Cl}$)**, र **सबैभन्दा बढी $IE_1$ = Helium ($\text{He}$)**!",
      ),
    ],
    noteEn: [
      p(
        "In **Isoelectronic ions** (all having $10$ electrons like $\\text{N}^{3-}, \\text{O}^{2-}, \\text{F}^-, \\text{Na}^+, \\text{Mg}^{2+}, \\text{Al}^{3+}$), **more nuclear protons = smaller radius**!",
      ),
    ],
    exampleNe: [
      p(
        "यी चार आइसोइलेक्ट्रोनिक आयनलाई **त्रिज्याको घट्दो क्रममा** मिलाउनुहोस्: $\\text{Na}^+, \\text{F}^-, \\text{O}^{2-}, \\text{Mg}^{2+}$।",
      ),
      step(
        1,
        "सबैमा $10$ इलेक्ट्रोन छन्; प्रोटोन संख्या बढ्दा ($8 < 9 < 11 < 12$) आकार घट्छ: **$\\text{O}^{2-} > \\text{F}^- > \\text{Na}^+ > \\text{Mg}^{2+}$**।",
      ),
    ],
    exampleEn: [
      p("Arrange **B, Be, C, N, O** in strictly increasing order of **First Ionization Enthalpy ($IE_1$)**."),
      step(
        1,
        "Recall $\\text{Be} > \\text{B}$ and $\\text{N} > \\text{O}$: **$\\text{B} < \\text{Be} < \\text{C} < \\text{O} < \\text{N}$**!",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("ह्यालोजेन समुहमा कुन तत्वको **Electron Affinity (इलेक्ट्रोन ग्रहण एन्थाल्पी परिमाण)** सबैभन्दा उच्च हुन्छ ?")],
      en: [
        p(
          "Which halogen element possesses the highest negative **Electron Affinity** magnitude in the entire periodic table?",
        ),
      ],
      options: [
        opt("a", "Fluorine (F)", "Fluorine (F)"),
        opt("b", "Chlorine (Cl)", "Chlorine (Cl)"),
        opt("c", "Bromine (Br)", "Bromine (Br)"),
        opt("d", "Iodine (I)", "Iodine (I)"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Fluorine को अत्यन्त सानो $2p$ कक्षकमा इलेक्ट्रोन विकर्षण बढी हुने हुँदा EA Chlorine भन्दा कम हुन्छ (F Electronegativity मा मात्र प्रथम हो)।",
            en: "Fluorine suffers strong repulsion in its compact 2p shell; it tops electronegativity, not electron affinity.",
          },
          c: {
            ne: "Bromine को आकार ठूलो भएकाले नाभिकीय आकर्षण घट्छ।",
            en: "Bromine has lower electron affinity than Chlorine.",
          },
          d: {
            ne: "Iodine ह्यालोजेन मध्ये सबैभन्दा कम EA भएको तत्व हो।",
            en: "Iodine has the smallest electron affinity among stable halogens.",
          },
        }),
      },
    },
  },
  {
    parentCode: "c11-che-inorganic",
    code: "c11-che-t11-oxides-acids-nitric-sulphuric-contact-ostwald",
    titleNe: "NEB कक्षा ११ अकार्बनिक रसायन: Ostwald विधि (HNO3), Contact विधि (H2SO4) र अक्साइडहरू",
    titleEn: "NEB Class 11 Inorganic Chemistry: Industrial Manufacture of HNO3 (Ostwald) & H2SO4 (Contact)",
    prefix: "NEB 11 Chemistry 11: Contact & Ostwald Acids",
    lessonNe: [
      p(
        "उद्योगमा विश्वको सर्वाधिक उपयोग हुने दुई खनिज अम्ल — **नाइट्रिक अम्ल ($\\text{HNO}_3$)** र **सल्फ्यूरिक अम्ल ($\\text{H}_2\\text{SO}_4$, King of Chemicals)** — क्रमशः **Ostwald Process** र **Contact Process** द्वारा उत्पादन गरिन्छन्।",
      ),
      table(
        ["औद्योगिक प्रक्रिया", "प्रमुख उत्प्रेरक र ताप/चाप", "महत्त्वपूर्ण रासायनिक चरण (NEB Board)"],
        [
          [
            "**Ostwald Process ($\\text{HNO}_3$)**",
            "**Pt–Rh gauze**, $800^\\circ\\text{C}$ ($1073\\text{ K}$), $9\\text{ bar}$",
            "$4\\text{NH}_3 + 5\\text{O}_2 \\xrightarrow{\\text{Pt}} 4\\text{NO} + 6\\text{H}_2\\text{O} \\rightarrow \\text{NO}_2 \\xrightarrow{+\\text{H}_2\\text{O}+\\text{O}_2} \\text{HNO}_3$",
          ],
          [
            "**Contact Process ($\\text{H}_2\\text{SO}_4$)**",
            "**$\\text{V}_2\\text{O}_5$** (Vanadium pentoxide), $450^\\circ\\text{C}$, $2\\text{ atm}$",
            "$2\\text{SO}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{SO}_3$ $\\xrightarrow{\\text{conc. }\\text{H}_2\\text{SO}_4}$ **Oleum ($\\text{H}_2\\text{S}_2\\text{O}_7$)** $\\xrightarrow{+\\text{H}_2\\text{O}} 2\\text{H}_2\\text{SO}_4$",
          ],
          [
            "**अक्साइड वर्गीकरण**",
            "Acidic, Basic, Amphoteric, Neutral",
            "**Amphoteric (दोहोरो गुण):** $\\text{Al}_2\\text{O}_3, \\text{ZnO}, \\text{PbO}, \\text{SnO}$; **Neutral:** $\\text{CO}, \\text{NO}, \\text{N}_2\\text{O}$",
          ],
        ],
        "Ostwald र Contact औद्योगिक विधि सारांश (NEB Class 11)",
      ),
    ],
    lessonEn: [
      p(
        "**Why Does Contact Process NOT Dissolve $\\text{SO}_3$ Directly in Water?** Direct absorption of $\\text{SO}_3$ into pure water is violently exothermic and produces a dense corrosive **sulphuric acid mist/fog** that resists condensation! Absorbing $\\text{SO}_3$ into **$98\\%$ conc. $\\text{H}_2\\text{SO}_4$** yields smooth liquid **Oleum ($\\text{H}_2\\text{S}_2\\text{O}_7$)**, which is safely diluted with water to exact strength!",
      ),
      callout(
        "note",
        "**Aqua Regia & Brown Ring Test:** A $3:1$ volume mixture of **conc. $\\text{HCl}$ : conc. $\\text{HNO}_3$** is **Aqua Regia** (dissolves noble metals $\\text{Au}$ & $\\text{Pt}$!). Nitrate ions ($\\text{NO}_3^-$) give a brown ring $[\\text{Fe(H}_2\\text{O)}_5(\\text{NO})]^{2+}$ with freshly prepared $\\text{FeSO}_4$ + conc. $\\text{H}_2\\text{SO}_4$.",
      ),
    ],
    noteNe: [
      p(
        "**निर्जलकारक गुण:** गाढा सल्फ्यूरिक अम्ल (**conc. $\\text{H}_2\\text{SO}_4$**) प्रबल निर्जलकारक (Dehydrating agent) हो — यसले चिनी ($\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$) बाट पानी सोसेर कालो कार्बन (*Sugar charcoal*) बनाउँछ!",
      ),
    ],
    noteEn: [
      p(
        "**NEB Viva Favorite:** **Aluminium, Iron, and Chromium** turn **passive** when dipped in cold conc. $\\text{HNO}_3$ due to a thin protective surface **oxide film**!",
      ),
    ],
    exampleNe: [
      p(
        "Contact Process मा $\\text{SO}_3$ लाई सीधै पानीमा नघुलाइ किन पहिले $98\\%$ $\\text{H}_2\\text{SO}_4$ मा घुलाएर **Oleum** बनाइन्छ ?",
      ),
      step(
        1,
        "पानीसँग सोझो अभिक्रिया अत्यधिक ऊष्माक्षेपी हुँदा सल्फ्यूरिक अम्लको बाक्लो **कुहिरो (Acid Mist)** बन्छ जुन संकलन गर्न कठिन हुन्छ।",
      ),
    ],
    exampleEn: [
      p(
        "Name three **amphoteric oxides** and three **neutral oxides** frequently tested in NEB Class 11 Chemistry.",
      ),
      step(
        1,
        "Amphoteric: **$\\text{Al}_2\\text{O}_3, \\text{ZnO}, \\text{PbO}$** (react with both acids & bases); Neutral: **$\\text{CO}, \\text{NO}, \\text{N}_2\\text{O}$**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "सल्फ्यूरिक अम्ल उत्पादन गर्ने आधुनिक **Contact Process** मा $\\text{SO}_2$ लाई $\\text{SO}_3$ मा ऑक्सीकरण गर्न कुन उत्प्रेरक (**Catalyst**) प्रयोग गरिन्छ र मध्यवर्ती यौगिक **Oleum** को सूत्र के हो ?",
        ),
      ],
      en: [
        p(
          "Which catalyst is used in the **Contact Process**, and what is the chemical formula of **Oleum**?",
        ),
      ],
      options: [
        opt("a", "Fe उत्प्रेरक र Oleum = H2SO3", "Fe catalyst; Oleum = H2SO3"),
        opt("b", "V2O5 (Vanadium pentoxide) र Oleum = H2S2O7", "V2O5 catalyst; Oleum = H2S2O7"),
        opt("c", "Pt–Rh gauze र Oleum = H2S2O8", "Pt-Rh gauze; Oleum = H2S2O8"),
        opt("d", "Ni उत्प्रेरक र Oleum = H2SO5", "Ni catalyst; Oleum = H2SO5"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "आइरन ($\\text{Fe}$) अमोनिया बनाउने **Haber Process** को उत्प्रेरक हो।",
            en: "Iron catalyzes the Haber process for ammonia, not Contact process.",
          },
          c: {
            ne: "Pt-Rh उत्प्रेरक Ostwald ($\\text{HNO}_3$) विधिमा प्रयोग हुन्छ र Oleum $\\text{H}_2\\text{S}_2\\text{O}_7$ हो।",
            en: "Pt-Rh gauze is for Ostwald HNO3 manufacture, and Oleum is H2S2O7.",
          },
          d: {
            ne: "Nickel हाइड्रोजनेसन उत्प्रेरक हो र $\\text{H}_2\\text{SO}_5$ Caro's acid हो।",
            en: "Nickel is for hydrogenation and H2SO5 is peroxymonosulphuric acid.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 14 (Part B) — 3 NEB Class 12 Physics (Nuclear/Semiconductors & Carnot/Entropy) & Maths (Complex Numbers).
 */
export const NEB12_WAVE14_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "c12-phy-modern",
    code: "c12-phy-t10-nuclear-binding-energy-fission-fusion-semiconductors",
    titleNe: "NEB कक्षा १२ भौतिकशास्त्र: न्यूक्लियर Binding Energy, Fission/Fusion र Logic Gates–Diode",
    titleEn: "NEB Class 12 Modern Physics: Nuclear Binding Energy, Fission/Fusion & Semiconductors",
    prefix: "NEB 12 Physics 10: Nuclear Energy & Semiconductors",
    lessonNe: [
      p(
        "परमाणु केन्द्रक (Nucleus) को वास्तविक द्रव्यमान त्यसमा रहेका प्रोटोन र न्यूट्रोनहरूको कुल द्रव्यमानभन्दा सधैँ केही कम हुन्छ — त्यो गायब भएको **Mass Defect ($\\Delta m$)** नै आइन्स्टाइनको समीकरण अनुसार विशाल **Binding Energy** मा बदलिन्छ!",
      ),
      m(
        "\\Delta m = [Z m_p + (A - Z) m_n] - M_{\\text{nucleus}}, \\qquad 1\\text{ amu (u)} \\equiv 931.5\\text{ MeV}",
      ),
      table(
        ["विषय / उपकरण", "मुख्य सिद्धान्त / अवस्था", "NEB परीक्षा निष्कर्ष"],
        [
          [
            "**Binding Energy per Nucleon**",
            "$\\text{BE} / A$ (**$^{56}\\text{Fe}$ मा अधिकतम $\\approx 8.8\\text{ MeV}$**)",
            "हल्का नाभिक जोडिने **Fusion** र गह्रौँ टुक्रिने **Fission** दुवैमा ऊर्जा निस्कन्छ!",
          ],
          [
            "**p–n Junction Diode**",
            "**Forward Bias** मा सानो प्रतिरोध ($R \\approx 0$); **Reverse Bias** मा उच्च प्रतिरोध",
            "**Half-Wave** मा $1$ डायोड, **Full-Wave / Bridge Rectifier** मा क्रमशः $2$ वा $4$ डायोड",
          ],
          [
            "**Zener Diode & Transistor**",
            "Zener **Breakdown (Reverse Bias)** मा स्थिर भोल्टेज नियामक",
            "**Transistor** (NPN/PNP) भोल्टेज Amplifier वा डिजिटल Switch को रूपमा चल्छ",
          ],
          [
            "**Universal Logic Gates**",
            "**NAND** र **NOR** गेटहरू",
            "NAND वा NOR बाट सबै आधारभूत AND, OR, NOT गेट बनाउन सकिन्छ!",
          ],
        ],
        "न्यूक्लियर भौतिकी र सेमीकन्डक्टर सारांश (NEB Class 12)",
      ),
    ],
    lessonEn: [
      p(
        "**Nuclear Size & Energy Calculations:**\n- **Nuclear Radius Law:** $R = R_0 A^{1/3}$ ($R_0 \\approx 1.2 \\times 10^{-15}\\text{ m}$), so **nuclear density is constant and independent of mass number $A$** across all nuclei from Carbon to Uranium!\n- **Doping Semiconductors:** Pure Silicon ($Si$) doped with **pentavalent** P/As gives **$n$-type** (majority electrons); doped with **trivalent** B/Al/In gives **$p$-type** (majority holes) — yet BOTH remain **electrically neutral** as bulk crystals!",
      ),
    ],
    noteNe: [
      p(
        "**अर्धचालक तापक्रम नियम:** तामा जस्ता **धातु** तात्दा प्रतिरोध **बढ्छ**, तर Silicon/Germanium **अर्धचालक** तात्दा सहसंयोजक बन्ध टुटेर मुक्त आवेश बढ्ने हुनाले प्रतिरोध **घट्छ** ($\u03B1 < 0$)!",
      ),
    ],
    noteEn: [
      p(
        "**De Morgan Laws for NEB Gate Problems:** $\\overline{A + B} = \\bar{A}\\cdot\\bar{B}$ (bubbled AND = **NOR**) and $\\overline{A\\cdot B} = \\bar{A} + \\bar{B}$ (bubbled OR = **NAND**).",
      ),
    ],
    exampleNe: [
      p(
        "यदि कुनै नाभिकीय अभिक्रियामा **$0.02\\text{ amu}$** द्रव्यमान क्षति ($\u0394m$) भयो भने कति ऊर्जा ($\text{MeV}$ मा) निस्कन्छ ?",
      ),
      step(
        1,
        "$1\\text{ amu} = 931.5\\text{ MeV} \\implies E = 0.02 \\times 931.5 = \\mathbf{18.63\\text{ MeV}}$।",
      ),
    ],
    exampleEn: [
      p("Find the radius ratio $R_1 : R_2$ of two nuclei with mass numbers $A_1 = 27$ and $A_2 = 125$."),
      step(1, "$R \\propto A^{1/3} \\implies R_1 : R_2 = 27^{1/3} : 125^{1/3} = \\mathbf{3 : 5}$."),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "सबै आधारभूत लजिक गेटहरू (AND, OR, NOT) निर्माण गर्न सकिने हुनाले तलका कुन गेटहरूलाई **Universal Logic Gates** भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "Which pair of gates are called **Universal Logic Gates** because any Boolean function can be built from them alone?",
        ),
      ],
      options: [
        opt("a", "AND र OR गेट", "AND and OR"),
        opt("b", "XOR र XNOR गेट", "XOR and XNOR"),
        opt("c", "NAND र NOR गेट", "NAND and NOR"),
        opt("d", "NOT र Buffer गेट", "NOT and Buffer"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "AND र OR बाट मात्र NOT (Inverter) बनाउन सकिँदैन।",
            en: "AND and OR alone cannot invert a signal without NOT.",
          },
          b: {
            ne: "XOR/XNOR तुलनात्मक कार्यका लागि हुन्, universal होइनन्।",
            en: "XOR/XNOR are not functionally complete on their own.",
          },
          d: { ne: "NOT र Buffer एकल–इनपुट गेट मात्र हुन्।", en: "NOT and Buffer are single-input gates only." },
        }),
      },
    },
  },
  {
    parentCode: "c12-phy-thermo-waves",
    code: "c12-phy-t11-carnot-engine-entropy-heat-pump-thermodynamics",
    titleNe: "NEB कक्षा १२ थर्मोडायनामिक्स: Carnot Engine, दक्षता (Efficiency), Refrigerator र Entropy",
    titleEn: "NEB Class 12 Physics: Carnot Cycle, Second Law, Refrigerator COP & Entropy",
    prefix: "NEB 12 Physics 11: Carnot Engine & Entropy",
    lessonNe: [
      p(
        "**ऊष्मागतिकीको दोस्रो नियम (Second Law of Thermodynamics)** अनुसार कुनै पनि ताप इन्जिनले तातो स्रोत ($T_1$) बाट लिएको **$100\\%$ ऊष्मालाई कार्यमा बदल्न सक्दैन** — केही ऊष्मा चिसो सिङ्क ($T_2$) मा फ्याँक्नै पर्छ (**Carnot Theorem** अधिकतम सैद्धान्तिक दक्षता हो)! याद राख्नुहोला: सूत्रमा **$T_1$ र $T_2$ सधैँ Kelvin ($\\text{K} = ^\\circ\\text{C} + 273$) मा** हाल्नुपर्छ!",
      ),
      m(
        "\\eta_{\\text{Carnot}} = 1 - \\frac{T_2}{T_1} = \\frac{W}{Q_1}, \\qquad \\text{COP (Refrigerator } \\beta) = \\frac{Q_2}{W} = \\frac{T_2}{T_1 - T_2} = \\frac{1 - \\eta}{\\eta}",
      ),
      table(
        ["अवस्था / प्रणाली", "४ प्रक्रमको क्रम / सूत्र", "परीक्षा मुख्य तथ्य"],
        [
          [
            "**Carnot Cycle (४ चरण)**",
            "Isothermal Expansion $\\rightarrow$ Adiabatic Expansion $\\rightarrow$ Isothermal Compression $\\rightarrow$ Adiabatic Compression",
            "आदर्श **Reversible** इन्जिन; दक्षता कार्यशील ग्यासमा नभई **$T_1, T_2$ मा मात्र निर्भर**!",
          ],
          [
            "**Entropy ($\u0394S$)**",
            "$\\Delta S = \\frac{\\Delta Q_{\\text{rev}}}{T}$ (इकाई: $\\text{J/K}$)",
            "प्रकृतिमा स्वत: हुने (**Irreversible**) प्रक्रियामा ब्रह्माण्डको Entropy सधैँ **बढ्छ**!",
          ],
          [
            "**Adiabatic vs Isothermal**",
            "$PV^\\gamma = \\text{const}$ vs $PV = \\text{const}$",
            "Adiabatic ढलान **$1.4\\times$ बढी ठाडो** हुन्छ; विस्तारमा ग्यास चिसो हुन्छ",
          ],
        ],
        "Carnot Engine, Refrigerator र Entropy मुख्य सूत्र सार",
      ),
    ],
    lessonEn: [
      p(
        "**Avoid the Degree Celsius Trap!** If a NEB problem states Source $= 127^\\circ\\text{C}$ and Sink $= 27^\\circ\\text{C}$, NEVER compute $1 - 27/127$! Convert immediately to absolute Kelvin: $T_1 = 127 + 273 = \\mathbf{400\\text{ K}}$ and $T_2 = 27 + 273 = \\mathbf{300\\text{ K}}$, yielding $\\eta = 1 - \\frac{300}{400} = 0.25 = \\mathbf{25\\%}$!",
      ),
      p(
        "**Which Raises Efficiency Faster?** Decreasing sink temperature $T_2$ by $\\Delta T$ always increases $\\eta = 1 - T_2/T_1$ **more** than increasing source temperature $T_1$ by the same $\\Delta T$!",
      ),
    ],
    noteNe: [
      p(
        "**फ्रिजको ढोका खोलेमा कोठा तात्छ कि चिसो हुन्छ ?** बन्द कोठामा फ्रिजको ढोका खुला राख्दा कोठा **तात्छ** — किनकि कम्प्रेसरको विद्युतीय कार्य $W$ सहित अतिरिक्त ऊष्मा ($Q_1 = Q_2 + W$) कोठाभित्रै फ्याँकिन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Carnot efficiency = $100\\%$** is physically impossible because it requires either $T_2 = 0\\text{ K}$ (Third Law forbids reaching absolute zero!) or $T_1 = \\infty$.",
      ),
    ],
    exampleNe: [
      p(
        "एउटा Carnot रेफ्रिजिरेटर $T_2 = 260\\text{ K}$ बाट ऊष्मा तानेर $T_1 = 300\\text{ K}$ मा फ्याँक्छ। यसको **Coefficient of Performance ($\u03B2$)** निकाल्नुहोस्।",
      ),
      step(
        1,
        "$\\beta = \\frac{T_2}{T_1 - T_2} = \\frac{260}{300 - 260} = \\frac{260}{40} = \\mathbf{6.5}$।",
      ),
    ],
    exampleEn: [
      p(
        "Compute work delivered by a Carnot engine taking $2,000\\text{ J}$ from a reservoir at $600\\text{ K}$ and rejecting heat to a sink at $450\\text{ K}$.",
      ),
      step(
        1,
        "$\\eta = 1 - \\frac{450}{600} = 0.25 \\implies W = 0.25 \\times 2,000 = \\mathbf{500\\text{ J}}$.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 2,
      ne: [
        p(
          "एउटा आदर्श Carnot Engine ले **$327^\\circ\\text{C}$** तातो स्रोत र **$27^\\circ\\text{C}$** चिसो सिङ्क बीच काम गर्छ भने इन्जिनको **प्रतिशत दक्षता (Efficiency % मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "An ideal Carnot heat engine operates between a hot source at **$327^\\circ\\text{C}$** and a cold sink at **$27^\\circ\\text{C}$**. Calculate its **efficiency (in %)**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 50,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$T_1 = 327 + 273 = 600\\text{ K}$, $T_2 = 27 + 273 = 300\\text{ K} \\implies \\eta = (1 - \\frac{300}{600}) \\times 100\\% = 50\\%$।",
            ),
          ],
          en: [
            p(
              "$T_1 = 600\\text{ K}$, $T_2 = 300\\text{ K} \\implies \\eta = (1 - 300/600) \\times 100\\% = 50\\%$.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-mat-algebra",
    code: "c12-mat-t8-complex-numbers-de-moivre-roots-of-unity",
    titleNe: "NEB कक्षा १२ गणित: Complex Numbers, De Moivre's Theorem र Cube Roots of Unity",
    titleEn: "NEB Class 12 Maths: Complex Numbers Polar Form, De Moivre's Theorem & Roots of Unity",
    prefix: "NEB 12 Maths 8: Complex Numbers & De Moivre",
    lessonNe: [
      p(
        "काल्पनिक एकाइ $i = \\sqrt{-1}$ ($i^2 = -1, i^4 = 1$) बाट बनेको सम्मिश्र सङ्ख्या $z = x + iy$ को Polar रूप **$z = r(\\cos\\theta + i\\sin\\theta)$** प्रयोग गरी घात र मूल निकाल्न **De Moivre's Theorem** प्रयोग गरिन्छ।",
      ),
      m(
        "(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta), \\qquad r = |z| = \\sqrt{x^2 + y^2}, \\qquad 1 + \\omega + \\omega^2 = 0, \\quad \\omega^3 = 1",
      ),
      table(
        ["अवधारणा", "मुख्य सूत्र", "NEB परीक्षा / IOE सर्टकट"],
        [
          [
            "**Modulus र Conjugate**",
            "$z\\bar{z} = |z|^2 = x^2 + y^2$",
            "$|\\frac{z_1}{z_2}| = \\frac{|z_1|}{|z_2|}$ — सीधा परिमाण लिने!",
          ],
          [
            "**Cube Roots of Unity ($1, \\omega, \\omega^2$)**",
            "$\\omega = \\frac{-1 + i\\sqrt{3}}{2}$, $\\omega^2 = \\frac{-1 - i\\sqrt{3}}{2}$",
            "$1 + \\omega + \\omega^2 = 0$ र $\\omega^3 = 1$",
          ],
          [
            "**Quadrant Argument ($\\theta$)**",
            "Q1: $\\alpha$, Q2: $\\pi - \\alpha$, Q3: $-(\\pi - \\alpha)$, Q4: $-\\alpha$",
            "जहाँ $\\alpha = \\tan^{-1}\\left|\\frac{y}{x}\\right|$",
          ],
        ],
        "Complex Numbers र De Moivre's Theorem सार",
      ),
    ],
    lessonEn: [
      p(
        "**Three Instant Complex-Number Shortcuts for NEB & IOE:**\n1. **Powers of $i$:** Divide exponent by $4$ and take the remainder! Sum of any **$4$ consecutive powers of $i$ is $0$** ($i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0$).\n2. **Identity $(1 + i)^2 = 2i$ and $(1 - i)^2 = -2i$:** Computes $(1+i)^8 = [(1+i)^2]^4 = (2i)^4 = \\mathbf{16}$ in $5$ seconds!\n3. **Using $\\omega$ Identities:** Replace $(1 + \\omega)$ with **$-\\omega^2$**, and $(1 + \\omega^2)$ with **$-\\omega$**; reduce $\\omega^{3k+r} = \\omega^r$ immediately!",
      ),
    ],
    noteNe: [
      p(
        "**चतुर्थांश जाल (Argument Trap):** $z = -1 + i\\sqrt{3}$ दोस्रो चतुर्थांश (**Q2**, $x<0, y>0$) मा पर्छ, त्यसैले कोण $60^\\circ$ होइन, **$180^\\circ - 60^\\circ = 120^\\circ$ ($\\frac{2\\pi}{3}$)** हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Euler identity bridge:** $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ immediately proves why **De Moivre's Theorem** holds for every rational exponent!",
      ),
    ],
    exampleNe: [
      p(
        "मान निकाल्नुहोस्: $(1 + \\omega - \\omega^2)^3 - (1 - \\omega + \\omega^2)^3$ जहाँ $\\omega$ एकाइको घनमूल हो।",
      ),
      step(
        1,
        "$1+\\omega = -\\omega^2 \\implies (-2\\omega^2)^3 = -8\\omega^6 = -8$; अर्को पदमा $1+\\omega^2 = -\\omega \\implies (-2\\omega)^3 = -8\\omega^3 = -8$। तसर्थ $-8 - (-8) = \\mathbf{0}$!",
      ),
    ],
    exampleEn: [
      p(
        "Compute the modulus of $z = \\frac{(3 + 4i)(1 - i)}{1 + i}$ without multiplying out numerator and denominator!",
      ),
      step(
        1,
        "$|z| = \\frac{|3+4i|\\cdot|1-i|}{|1+i|} = \\frac{5 \\times \\sqrt{2}}{\\sqrt{2}} = \\mathbf{5}$!",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि $1, \\omega, \\omega^2$ एकाइका तीन घनमूल (Cube roots of unity) हुन् भने **$(1 + \\omega - \\omega^2)(1 - \\omega + \\omega^2)$** को मान कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "If $1, \\omega, \\omega^2$ are the cube roots of unity, calculate the exact numeric value of **$(1 + \\omega - \\omega^2)(1 - \\omega + \\omega^2)$**.",
        ),
      ],
      answer: {
        type: "numeric",
        value: 4,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$(-\\omega^2 - \\omega^2)(-\\omega - \\omega) = (-2\\omega^2)(-2\\omega) = 4\\omega^3 = 4(1) = 4$।",
            ),
          ],
          en: [
            p(
              "Using $1+\\omega = -\\omega^2$ and $1+\\omega^2 = -\\omega$: $(-2\\omega^2)(-2\\omega) = 4\\omega^3 = 4$.",
            ),
          ],
        },
      },
    },
  },
];

/**
 * Wave 14 (Part C) — 4 Primary & Basic School (Grades 1–5) interactive lessons.
 */
export const PRIMARY_WAVE14_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "pri-math-core",
    code: "pri-math-t6-basic-geometry-angles-symmetry-data-pictograph",
    titleNe: "आधारभूत ज्यामिति (कोण, सममिति) र चित्र–लेखाचित्र Pictograph पढ्ने तरिका (कक्षा १–५)",
    titleEn: "Primary Geometry: Angles, Lines of Symmetry & Reading Pictographs / Bar Charts",
    prefix: "Primary Math 6: Angles, Symmetry & Pictographs",
    lessonNe: [
      p(
        "हाम्रो वरपर घरको झ्याल, घडीको सुई र पुतलीको पखेटामा ज्यामितिका आकार, **कोण (Angles)** र **सममिति (Symmetry)** लुकेका हुन्छन्!",
      ),
      table(
        ["अवधारणा", "सरल पहिचान", "उदाहरण"],
        [
          ["**न्यून कोण (Acute)**", "$90^\\circ$ भन्दा **सानो** (तिखो)", "खुलेको कैँची, $45^\\circ, 60^\\circ$"],
          ["**समकोण (Right Angle)**", "ठ्याक्कै **$90^\\circ$** ('L' आकार)", "कापीको कुना, ३ बजे घडीको सुई"],
          [
            "**अधिक कोण (Obtuse) / सरल**",
            "$90^\\circ$–$180^\\circ$ बीच = अधिक; **$180^\\circ$** = सरल कोण (सीधा रेखा)",
            "$120^\\circ$ (अधिक), ६ बजे घडीको सुई ($180^\\circ$)",
          ],
          [
            "**सममिति रेखा (Line of Symmetry)**",
            "पट्ट्याउँदा ठ्याक्कै आधा मिल्ने रेखा",
            "पुतली, अक्षर **A, M** मा $1$; वर्ग (Square) मा **$4$** सममिति रेखा",
          ],
        ],
        "कक्षा ३–५ कोण र सममिति सारांश",
      ),
    ],
    lessonEn: [
      p(
        "**How to Read a Pictograph Without Making the #1 Mistake:**\nAlways check the **KEY / SCALE** at the bottom of the pictograph first! For example, if `1 smiley = 5 students` and Class 4 shows `4 smileys`, Class 4 does NOT have $4$ students — it has **$4 \\times 5 = 20\\text{ students}$**!",
      ),
      callout(
        "tip",
        "**Polygon Corner Check:** Triangle = **$3$ sides, $3$ vertices**; Square & Rectangle = **$4$ sides, $4$ right-angle corners**; Circle = **$0$ corners**, smooth curved boundary!",
      ),
    ],
    noteNe: [
      p(
        "**Pictograph सुनौलो नियम:** चित्र गन्ती गरेर मात्र पुग्दैन — तल लेखिएको **संकेत (जस्तै १ स्याउ चित्र = १० किलो)** सँग **गुणन** गर्न नबिर्सनुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "At **$3:00$** or **$9:00$**, the hour and minute hands on a clock form a perfect **$90^\\circ$ Right Angle**!",
      ),
    ],
    exampleNe: [
      p(
        "एउटा चित्र–तालिका (Pictograph) मा **१ पुस्तक चित्र = १० विद्यार्थी** दिइएको छ। यदि कक्षा ५ को अगाडि **३ पूर्ण र १ आधा पुस्तक** चित्र छ भने जम्मा कति विद्यार्थी छन् ?",
      ),
      step(1, "$(3 \\times 10) + 5 = 30 + 5 = \\mathbf{35\\text{ विद्यार्थी}}$।"),
    ],
    exampleEn: [
      p("Classify each angle: (i) $35^\\circ$, (ii) $90^\\circ$, (iii) $135^\\circ$, (iv) $180^\\circ$."),
      step(1, "(i) **Acute**, (ii) **Right**, (iii) **Obtuse**, (iv) **Straight** angle."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "एउटा चित्र–लेखाचित्र (Pictograph) मा **१ तारा चित्र = ४ पुस्तक** मानिएको छ। यदि पुस्तकालय दराजमा **६ वटा तारा चित्र** देखाइएको छ भने कुल कति **पुस्तक** छन् ?",
        ),
      ],
      en: [
        p(
          "In a pictograph, **1 star symbol represents 4 books**. If a shelf shows **6 star symbols**, how many **books** are on the shelf?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 24,
        tolerance: 0,
        explanation: {
          ne: [p("कुल पुस्तक $= 6 \\times 4 = 24$ पुस्तक।")],
          en: [p("Total books $= 6 \\times 4 = 24$.")],
        },
      },
    },
  },
  {
    parentCode: "pri-science-core",
    code: "pri-sci-t6-rocks-soil-natural-resources-conservation",
    titleNe: "चट्टान, माटोका प्रकार, प्राकृतिक स्रोत र वन–पानी संरक्षण (कक्षा ३–५ विज्ञान)",
    titleEn: "Rocks, Types of Soil, Renewable Natural Resources & Environmental Care (Grades 3–5)",
    prefix: "Primary Science 6: Rocks, Soil & Conservation",
    lessonNe: [
      p(
        "हाम्रो पृथ्वी चट्टान र माटोले बनेको छ। हजारौँ वर्षसम्म घाम, पानी र हावाले ठूला चट्टान खियाएर (**Weathering**) सानो कण र मरेका बोटबिरुवाको **Humus (प्राङ्गारिक मल)** मिसिएर खेतीयोग्य **माटो (Soil)** बन्छ!",
      ),
      table(
        ["माटो / स्रोत प्रकार", "मुख्य विशेषता", "नेपालमा उपयोग / संरक्षण"],
        [
          ["**बलौटे माटो (Sandy)**", "ठूला कण, पानी **तुरुन्तै चुहिने**", "तरबुजा, बदाम खेती; थोरै पानी अड्छ"],
          [
            "**चिम्टाइलो माटो (Clayey)**",
            "अति मसिना कण, **धेरै पानी अड्ने** र चिसो",
            "माटोका भाँडा (भक्तपुरका कुमाले!) र धान रोपाइँ",
          ],
          [
            "**दोमट माटो (Loamy)**",
            "बालुवा + चिम्टाइलो माटो + **Humus** को सन्तुलित मिश्रण",
            "**खेतीका लागि सर्वोत्तम माटो** (तरकारी, अन्न)",
          ],
          [
            "**नवीकरणीय vs अनवीकरणीय**",
            "**Renewable** (घाम, हावा, पानी, वन) vs **Non-renewable** (कोइला, पेट्रोल, डिजेल)",
            "३R नियम: **Reduce, Reuse, Recycle** अपनाउने!",
          ],
        ],
        "माटोका ३ प्रकार र प्राकृतिक स्रोत संरक्षण (कक्षा ३–५)",
      ),
    ],
    lessonEn: [
      p(
        "**Three Rocks & Soil Care Habits for Nepal:**\n- **Igneous Rocks** form from cooled magma/lava; **Sedimentary Rocks** form in river/sea layers (containing fossils and Nepal's limestone for cement!); **Metamorphic Rocks** transform under deep heat and pressure (Slate, Marble).\n- **Protecting Mountain Slopes:** Planting trees (**Afforestation**) holds hillside soil tight with roots and prevents Nepal's monsoon **landslides** and floods!",
      ),
    ],
    noteNe: [
      p(
        "**सर्वोत्तम खेती माटो:** **दोमट माटो (Loam / Loamy soil)** मा हावा पनि खेल्न पाउँछ र पानी तथा **Humus** पनि ठिक्क अड्ने हुँदा बाली सबैभन्दा राम्रो सप्रन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**The 3 R's of Conservation:** **Reduce** plastic use (carry a cloth bag), **Reuse** glass bottles/jars, and **Recycle** old paper, metal, and bottles.",
      ),
    ],
    exampleNe: [
      p("यदि किसानले पहाडको भिरालो बारीमा पहिरो रोक्न र माटो बग्न नदिन चाहन्छन् भने कुन २ उपाय उत्तम हुन्छन् ?"),
      step(1, "**वृक्षारोपण (Afforestation)** गर्ने र भिरालो पाखोमा **गरा (Terrace farming)** बनाएर खेती गर्ने।"),
    ],
    exampleEn: [
      p("Classify **Solar Sunlight** and **Petrol/Diesel** into Renewable or Non-renewable resources."),
      step(
        1,
        "**Sunlight** is **Renewable** (naturally replenished every day); **Petrol/Diesel** is **Non-renewable** (takes millions of years to form).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "बालुवा, मसिना कण (Clay) र **Humus** बराबर मात्रामा मिसिएको हुनाले **बालीनाली र तरकारी खेतीका लागि सबैभन्दा उत्तम** मानिने माटो कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which type of soil contains a balanced mix of sand, clay, silt, and rich humus, making it **best for growing crops**?",
        ),
      ],
      options: [
        opt("a", "केवल बलौटे माटो (Pure Sandy Soil)", "Pure Sandy Soil"),
        opt("b", "कङ्क्रिट र ढुङ्गा मात्र (Gravel)", "Pure Gravel"),
        opt("c", "दोमट माटो (Loamy Soil)", "Loamy Soil"),
        opt("d", "जमेको बरफ", "Frozen Ice"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "बलौटे माटोले पानी अड्याउनै नसक्ने हुनाले धेरैजसो बाली सुक्छन्।",
            en: "Sandy soil drains water too rapidly for most crops.",
          },
          b: {
            ne: "ढुङ्गामा जरा र पोषक तत्व अड्दैनन्।",
            en: "Gravel lacks organic humus and water-holding capacity.",
          },
          d: { ne: "बरफ माटोको प्रकार होइन।", en: "Ice is not a type of soil." },
        }),
      },
    },
  },
  {
    parentCode: "pri-english-core",
    code: "pri-eng-t6-opposites-synonyms-comprehension-picture-story",
    titleNe: "समानार्थी (Synonyms), विपरीतार्थी (Antonyms) र कथा पढेर उत्तर दिने अभ्यास (कक्षा ३–५)",
    titleEn: "Primary English Vocabulary: Synonyms, Antonyms, Homophones & Short Story Reading",
    prefix: "Primary English 6: Synonyms, Antonyms & Reading",
    lessonNe: [
      p(
        "अङ्ग्रेजी शब्दभण्डार छिटो बढाउन उही अर्थ दिने शब्द (**Synonyms**), उल्टो अर्थ दिने शब्द (**Antonyms**) र उस्तै उच्चारण तर फरक हिज्जे भएका शब्द (**Homophones**) सँगै पढ्नुपर्छ!",
      ),
      table(
        ["अङ्ग्रेजी शब्द", "समानार्थी (Synonym)", "विपरीतार्थी (Antonym)"],
        [
          ["**Happy** (खुसी)", "*Glad / Joyful*", "**Sad / Unhappy**"],
          ["**Brave** (बहादुर)", "*Courageous / Bold*", "**Coward / Fearful**"],
          ["**Ancient** (प्राचीन)", "*Old / Antique*", "**Modern / New**"],
          ["**Generous** (दयालु/दानी)", "*Kind / Helpful*", "**Selfish / Miserly**"],
        ],
        "कक्षा ३–५ का उपयोगी Synonyms र Antonyms",
      ),
    ],
    lessonEn: [
      p(
        "**Homophones (Same Sound, Different Spelling & Meaning!):**\n- **`two` / `too` / `to`:** *I have **two** pencils, and my sister wants one **too**!*\n- **`sea` / `see`:** *We **see** fish swimming in the blue **sea**.*\n- **`right` / `write`:** ***Write** the **right** answer cleanly.*\n- **`sun` / `son`:** *The bright **sun** shines on the farmer's **son**.*",
      ),
      callout(
        "note",
        "**Prefixes Make Fast Antonyms:** Put **`un-`**, **`dis-`**, or **`im-`** in front to flip meaning: *happy $\\rightarrow$ **un**happy*, *honest $\\rightarrow$ **dis**honest*, *polite $\\rightarrow$ **im**polite*, *kind $\\rightarrow$ **un**kind*!",
      ),
    ],
    noteNe: [
      p(
        "**कथाबाट उत्तर खोज्ने नियम:** छोटो अनुच्छेद पढेपछि प्रश्नको शब्द (*Who? Where? Why?*) कथामा औँलाले खोजेर पूरा सफा वाक्यमा उत्तर लेख्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "**Spelling memory trick:** **`their`** shows ownership (*their bags*), **`there`** points to place (*over there*), and **`they're`** means *they are*!",
      ),
    ],
    exampleNe: [
      p(
        "'The brave soldier saved the lost puppy.' यस वाक्यमा **`brave`** को **विपरीतार्थी (Antonym)** र **`puppy`** को अर्थ के हो ?",
      ),
      step(1, "`brave` को उल्टो **coward / timid** हुन्छ र `puppy` भनेको **कुकुरको छाउरो** हो।"),
    ],
    exampleEn: [
      p("Pick the right homophone: *Please ______ (`write` / `right`) your name on the top corner.*"),
      step(1, "Action with a pen = **`write`** (`right` means correct or opposite of left)."),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("अङ्ग्रेजी शब्द **`Ancient`** (प्राचीन / धेरै पुरानो) को सही **विपरीतार्थी (Antonym)** कुन हो ?")],
      en: [p("Which word is the correct **antonym (opposite)** of **`Ancient`**?")],
      options: [
        opt("a", "Very Old", "Very Old"),
        opt("b", "Modern", "Modern"),
        opt("c", "Broken", "Broken"),
        opt("d", "Small", "Small"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'Very Old' त 'Ancient' को समानार्थी (Synonym) पो हो!",
            en: "'Very Old' is a synonym of Ancient, not its opposite.",
          },
          c: {
            ne: "'Broken' को उल्टो 'Whole / Intact' हुन्छ।",
            en: "'Broken' means damaged, opposite of intact.",
          },
          d: { ne: "'Small' को उल्टो 'Big / Large' हुन्छ।", en: "'Small' is the opposite of big, not ancient." },
        }),
      },
    },
  },
  {
    parentCode: "pri-nepali-social-core",
    code: "pri-nep-t6-paryaywachi-biparitarthak-ukhan-tukka",
    titleNe: "नेपाली पर्यायवाची, विपरीतार्थक र प्रचलित उखान–तुक्काको अर्थ (कक्षा ३–५)",
    titleEn: "Primary Nepali Vocabulary: Synonyms (Paryaywachi), Antonyms & Nepali Idioms (Ukhan)",
    prefix: "Primary Nepali 6: Paryaywachi & Ukhan-Tukka",
    lessonNe: [
      p(
        "नेपाली भाषालाई मीठो, रमाइलो र अर्थपूर्ण बनाउन **पर्यायवाची (उही अर्थ)**, **विपरीतार्थक (उल्टो अर्थ)** र पुर्खाको बुद्धि बोकेका **उखान–तुक्का** जान्नु पर्छ!",
      ),
      table(
        ["शब्द", "पर्यायवाची शब्द", "विपरीतार्थक (उल्टो)"],
        [
          ["**आमा**", "माता, जननी, मुमा", "बाबु / पिता"],
          ["**पानी**", "जल, नीर, अम्बु, सलिल", "आगो (भावार्थमा सुख्खा)"],
          ["**सूर्य**", "रवि, दिनकर, भानु, भास्कर", "चन्द्रमा (रातको ग्रह/उपग्रह रूपक)"],
          ["**अँध्यारो**", "अन्धकार, तम", "**उज्यालो / प्रकाश**"],
          ["**मेहनती**", "परिश्रमी, उद्यमी", "**अल्छी**"],
        ],
        "कक्षा ३–५ उपयोगी नेपाली पर्यायवाची र विपरीतार्थक शब्द",
      ),
      callout(
        "keyPoint",
        "**रमाइला नेपाली उखान–तुक्का:**\n- *'नाच्न नजान्ने आँगन टेढो'* = **आफ्नो कमजोरी लुकाउन अरूलाई दोष दिनु**।\n- *'काग कराउँदै गर्छ पिना सुक्दै गर्छ'* = अरूको फजुल कुराको वास्ता नगरी **आफ्नो असल काम निरन्तर गर्नु**।\n- *'अकबरी सुनलाई कसी लाउनु पर्दैन'* = वास्तविक असल मान्छे वा गुणलाई **देखावटी प्रमाण चाहिँदैन**!",
      ),
    ],
    lessonEn: [
      p(
        "**Three Everyday Nepali Phrases & Synonyms to Master:**\n1. **पर्यायवाची (Synonyms):** *आकाश = गगन / व्योम*, *पहाड = पर्वत / गिरी*, *फूल = पुष्प / कुसुम*, *साथी = मित्र / सखा*.\n2. **विपरीतार्थक (Antonyms):** *सत्य ↔ असत्य*, *धनी ↔ गरिब*, *अमृत ↔ विष*, *आकाश ↔ पाताल*, *स्वतन्त्र ↔ परतन्त्र*.\n3. **तुक्का (Idioms in sentences):** *'टाउको दुखाउनु'* = चिन्ता लिनु; *'हात धुनु'* = आस मार्नु / पूरै छोड्नु; *'कानमा तेल हाल्नु'* = सुनेको नसुन्यै गर्नु!",
      ),
    ],
    noteNe: [
      p(
        "**परिश्रम र सफलता सूत्र:** *'काम कुरो एकातिर कुम्लो बोकी ठिमीतिर'* भन्ने उखानले **गर्नुपर्ने मुख्य काम छोडेर असम्बन्धित कुरामा समय खेर फाल्ने** बानीलाई व्यङ्ग्य गर्छ!",
      ),
    ],
    noteEn: [
      p(
        "Remember: **उखान** is a full standalone proverb (*'जस्तालाई तस्तै ढिँडालाई निस्तै'*), whereas **तुक्का** conjugates like a verb phrase inside a sentence (*'ऊ परीक्षामा **जिल्ल पर्यो**'*).",
      ),
    ],
    exampleNe: [
      p("*'पहाड'* र *'सूर्य'* शब्दका दुई–दुईवटा पर्यायवाची शब्द लेख्नुहोस्।"),
      step(1, "**पहाड:** पर्वत, अचल (वा गिरी); **सूर्य:** रवि, भानु (वा दिनकर)।"),
    ],
    exampleEn: [
      p("Explain the meaning of the popular Nepali proverb *'नाच्न नजान्ने आँगन टेढो'* in English."),
      step(
        1,
        "Literally *'A bad dancer blames the crooked courtyard'* — meaning **blaming others/external excuses to hide one's own lack of skill**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [p("प्रचलित नेपाली उखान **'नाच्न नजान्ने आँगन टेढो'** को सही अर्थ कुन हो ?")],
      en: [p("What is the true meaning of the Nepali proverb **'नाच्न नजान्ने आँगन टेढो'**?")],
      options: [
        opt("a", "आँगन सधैँ सम्म र सफा राख्नुपर्छ", "Courtyards must always be kept flat and clean"),
        opt(
          "b",
          "आफ्नो कमजोरी वा सीप अभाव लुकाउन अरू र परिस्थितिलाई दोष दिनु",
          "Blaming external excuses or others to hide one's own lack of skill",
        ),
        opt("c", "बिहान–बेलुका नाचगान गर्नु स्वास्थ्यका लागि राम्रो हो", "Dancing daily is good exercise"),
        opt("d", "मिहिनेती मान्छेलाई सधैँ पुरस्कार मिल्छ", "Hardworking people always win prizes"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "यो शाब्दिक भनाइ मात्र हो, उखानको लाक्षणिक अर्थ होइन।",
            en: "This takes the proverb literally rather than understanding its figurative lesson.",
          },
          c: {
            ne: "उखानले नाचको फाइदा होइन, बहाना बनाउने स्वभावलाई व्यङ्ग्य गर्छ।",
            en: "The proverb satirizes making excuses, not dancing health.",
          },
          d: {
            ne: "मिहिनेतीलाई पुरस्कार मिल्ने अर्थ यस उखानसँग मिल्दैन।",
            en: "Hard work rewards are expressed in other proverbs, not this one.",
          },
        }),
      },
    },
  },
];

/**
 * Wave 14 (Part D) — 3 Open Entrance / Loksewa / Citizen Life Skills topics
 * + 1 Python Applied Testing & Clean Code topic.
 */
export const OPEN_ENTRANCE_WAVE14_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "ent-lok-core",
    code: "ent-lok-t11-nepal-current-affairs-sports-awards-census-2078",
    titleNe: "लोकसेवा विशेष: नेपाल जनगणना २०७८ (Census 2078), ७ प्रदेश तथ्य र प्रमुख पुरस्कार",
    titleEn: "Loksewa GK High-Yield: Nepal National Census 2078, Provincial Stats & National Awards",
    prefix: "Loksewa GK 11: Census 2078 & National Facts",
    lessonNe: [
      p(
        "खरिदार, नासु, अधिकृत र बैंकिङ प्रथम पत्रमा **राष्ट्रिय जनगणना २०७८ (१२औँ जनगणना)**, ७ प्रदेशका राजधानी र प्रमुख साहित्य/साहस पुरस्कारबाट प्रत्येक वर्ष ३–५ प्रश्न दोहोरिन्छन्!",
      ),
      table(
        ["राष्ट्रिय जनगणना २०७८ तथ्य", "आधिकारिक अङ्क / नाम", "विशेष परीक्षा टिपोट"],
        [
          [
            "**कुल जनसंख्या (नेपाल)**",
            "**$2,91,64,578$** ($2$ करोड $91$ लाख)",
            "पुरुष $48.87\\%$, महिला **$51.13\\%$** (लैङ्गिक अनुपात $95.59$)",
          ],
          [
            "**वार्षिक वृद्धिदर र जनघनत्व**",
            "वृद्धिदर **$0.92\\%$**; जनघनत्व **$198$ जना/वर्ग कि.मि.**",
            "सबैभन्दा बढी जनसंख्या जिल्ला **काठमाडौं**, सबैभन्दा कम **मनाङ** ($5,658$)",
          ],
          [
            "**साक्षरता दर (५ वर्ष+)**",
            "**$76.2\\%$** (पुरुष $83.6\\%$, महिला $69.4\\%$)",
            "सबैभन्दा धेरै जनसंख्या प्रदेश **बागमती**, थोरै **कर्णाली**",
          ],
          [
            "**राष्ट्रिय जनगणना नारा**",
            "*'मेरो गणना, मेरो सहभागिता'*",
            "२०७८ कात्तिक २५ – मंसिर ९ (हरेक १० वर्षमा वि.सं. १९६८ देखि सुरु!)",
          ],
        ],
        "राष्ट्रिय जनगणना २०७८ — लोकसेवा सर्वाधिक सोधिने तथ्याङ्क",
      ),
    ],
    lessonEn: [
      p(
        "**7 Provinces & Capitals QuickLoksewa Checklist:**\n1. **Koshi Province** — Biratnagar (largest population growth corridor east)\n2. **Madhesh Province** — Janakpurdham (highest population density, $8$ districts)\n3. **Bagmati Province** — Hetauda ($13$ districts, highest total population & literacy)\n4. **Gandaki Province** — Pokhara (deepest river gorge & tourism hub)\n5. **Lumbini Province** — Deukhuri / Rapti Valley (Dang)\n6. **Karnali Province** — Birendranagar (largest area, $10$ districts)\n7. **Sudurpashchim Province** — Godawari ($9$ districts)",
      ),
    ],
    noteNe: [
      p(
        "**सबैभन्दा ठूलो र सानो जिल्ला तथ्य:** क्षेत्रफलमा सबैभन्दा ठूलो जिल्ला **डोल्पा ($7,889\\text{ वर्ग कि.मि.}$)** र सबैभन्दा सानो **भक्तपुर ($119\\text{ वर्ग कि.मि.}$)**; स्थानीय तह संख्या **$753$** (६ महानगर, ११ उपमहानगर, २७६ नगरपालिका, ४६० गाउँपालिका)!",
      ),
    ],
    noteEn: [
      p(
        "**Nepal Local Level Counts:** **$77$ Districts**, **$6$ Metropolitan Cities** (Kathmandu, Pokhara, Lalitpur, Bharatpur, Birgunj, Biratnagar), **$11$ Sub-metros**, **$276$ Municipalities**, and **$460$ Rural Municipalities** = **$753$ Local Levels**.",
      ),
    ],
    exampleNe: [
      p(
        "वि.सं. २०६८ को तुलनामा २०७८ जनगणनामा नेपालको वार्षिक जनसंख्या वृद्धिदर $1.35\\%$ बाट घटेर कति प्रतिशत कायम भयो र कुन प्रदेश क्षेत्रफलमा सबैभन्दा ठूलो छ ?",
      ),
      step(1, "जनसंख्या वृद्धिदर **$0.92\\%$** र क्षेत्रफलको हिसाबले सबैभन्दा ठूलो प्रदेश **कर्णाली प्रदेश** हो।"),
    ],
    exampleEn: [
      p(
        "Name Nepal's **6 Metropolitan Cities (महानगरपालिका)** and the total number of Local Levels ($753$).",
      ),
      step(
        1,
        "**Kathmandu, Lalitpur, Pokhara, Bharatpur, Biratnagar, and Birgunj** ($6$ metros inside $753$ local governments).",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "राष्ट्रिय जनगणना २०७८ को अन्तिम नतिजा अनुसार **नेपालको समग्र साक्षरता दर (५ वर्ष र सोभन्दा माथि)** तथा क्षेत्रफलका हिसाबले **सबैभन्दा ठूलो प्रदेश** क्रमशः कुन हुन् ?",
        ),
      ],
      en: [
        p(
          "According to **Nepal National Census 2078**, what is the national literacy rate ($5+$ yrs) and which province is largest by land area?",
        ),
      ],
      options: [
        opt("a", "६५.९% र मधेश प्रदेश", "65.9% and Madhesh Province"),
        opt("b", "७६.२% र कर्णाली प्रदेश", "76.2% and Karnali Province"),
        opt("c", "८२.५% र बागमती प्रदेश", "82.5% and Bagmati Province"),
        opt("d", "७०.१% र कोशी प्रदेश", "70.1% and Koshi Province"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "$65.9\\%$ त वि.सं. २०६८ जनगणनाको साक्षरता दर थियो र मधेश क्षेत्रफलमा सबैभन्दा सानो प्रदेश हो।",
            en: "65.9% was the 2068 Census literacy rate, and Madhesh is the smallest province by area.",
          },
          c: {
            ne: "बागमती जनसंख्यामा सबैभन्दा ठूलो प्रदेश हो, क्षेत्रफलमा कर्णाली ठूलो हो।",
            en: "Bagmati is largest by population, whereas Karnali is largest by area.",
          },
          d: {
            ne: "कोशी प्रदेश जनसंख्या वृद्धिमा प्रमुख रहे पनि क्षेत्रफलमा कर्णाली प्रथम र साक्षरता $76.2\\%$ हो।",
            en: "Official 2078 Census literacy is 76.2% and Karnali is largest by area.",
          },
        }),
      },
    },
  },
  {
    parentCode: "ent-ioe-cee-core",
    code: "ent-ioe-t6-optics-electricity-power-equivalent-resistance-tricks",
    titleNe: "IOE / CEE प्रवेश गति ट्रिक: समतुल्य प्रतिरोध, Lens Power र Wheatstone Bridge",
    titleEn: "IOE & CEE Speed Tricks: Equivalent Resistance Symmetry, Lens Combination & Power",
    prefix: "IOE/CEE Speed 6: Optics & Electricity Tricks",
    lessonNe: [
      p(
        "IOE र CEE प्रवेश परीक्षामा एक प्रश्नको लागि केवल **$45$–$60$ सेकेन्ड** मात्र समय हुन्छ! **सममित सर्किट (Symmetry / Balanced Wheatstone Bridge)**, **Power–Voltage बल्ब नियम**, र **सम्पर्कित लेन्स संयोजन ($P = P_1 + P_2$)** का सर्टकट जानेमा हिसाब तुरुन्तै मिल्छ।",
      ),
      m(
        "P = P_1 + P_2 - d P_1 P_2, \\qquad P_{\\text{bulb}} = \\frac{V^2}{R}, \\qquad \\text{Balanced Bridge: } \\frac{R_1}{R_2} = \\frac{R_3}{R_4}",
      ),
      table(
        ["IOE / CEE उच्च–गति ट्रिक", "सर्टकट सूत्र", "कहिले लागू हुन्छ ?"],
        [
          [
            "**नमुना तार तान्ने (Wire Stretching)**",
            "लम्बाइ $n$ गुणा तान्दा: **$R' = n^2 R$**!",
            "आयतन स्थिर रहँदा ($R \\propto L^2 / V$, व्यास आधा = $R$ १६ गुणा!)",
          ],
          [
            "**समान बल्ब Series vs Parallel**",
            "सबैभन्दा कम Wattage को बल्ब **Series मा चम्किलो**; बढी Wattage **Parallel मा चम्किलो**!",
            "रेटेड भोल्टेज समान हुँदा ($R = V^2/P_{\\text{rated}}$)",
          ],
          [
            "**लेन्स आधा काट्दा (Lens Cut)**",
            "ठाडो ($\\perp$ axis) काट्दा **$f' = 2f$**; तेर्सो (along axis) काट्दा **$f' = f$** (उज्यालो घट्छ!)",
            "Planoconvex संयोजन वा तरलमा डुबाउँदा",
          ],
          [
            "**Balanced Wheatstone Bridge**",
            "मध्य प्रतिरोध $R_5$ मा करेन्ट $= 0$ $\\implies$ हटाएर सीधा $(R_1+R_3)\\parallel(R_2+R_4)$",
            "जहिले $R_1 R_4 = R_2 R_3$ मिल्छ",
          ],
        ],
        "IOE / CEE ६०–सेकेन्ड भौतिकशास्त्र सर्टकट",
      ),
    ],
    lessonEn: [
      p(
        "**Three Instant IOE/CEE Traps Eliminated:**\n1. **$10\\%$ Wire Length Increase Trap:** For small stretches ($\\le 10\\%$), use $\\frac{\\Delta R}{R} \\approx 2\\frac{\\Delta L}{L} = 20\\%$; for exact $10\\%$ stretch ($L' = 1.1L$), **$R' = (1.1)^2 R = 1.21 R \\implies +21\\%$**!\n2. **Submerged Lens Power Trap:** Dipping a glass convex lens ($n_g = 1.5$) into Carbon Disulphide ($n_m = 1.63 > n_g$) flips its converging nature into a **Diverging (Concave) lens**!\n3. **Fuse Wire Property:** High resistivity $\\rho$ + **Low melting point** ($I_{\\text{safe}}^2 \\propto r^3$, independent of fuse wire length!).",
      ),
    ],
    noteNe: [
      p(
        "**लेन्स कटाइ नियम (सबैभन्दा धेरै सोधिने):** एक समउत्तल लेन्स ($f = 20\\text{ cm}$) लाई मुख्य अक्षको लम्बवत आधा चिरेर समतलोत्तल बनाउँदा फोकस दूरी दोब्बर (**$40\\text{ cm}$**) र क्षमता आधा (**$P/2$**) हुन्छ!",
      ),
    ],
    noteEn: [
      p(
        "**Maximum Power Transfer Theorem:** A cell of emf $E$ and internal resistance $r$ delivers **maximum power** to an external load when **$R = r$**, with $P_{\\max} = \\frac{E^2}{4r}$ at **$50\\%$ efficiency**.",
      ),
    ],
    exampleNe: [
      p(
        "यदि **$40\\text{ W}, 220\\text{ V}$** र **$100\\text{ W}, 220\\text{ V}$** का दुई बल्ब **$220\\text{ V}$** मा **Series** जोडिए भने कुन बल्ब बढी चम्किलो बल्छ ?",
      ),
      step(
        1,
        "कम Wattage भएको (**$40\\text{ W}$**) को प्रतिरोध बढी ($R \\propto 1/P$) हुन्छ र Series मा समान धारा $I$ बग्ने हुँदा $P_{\\text{actual}} = I^2 R$ अनुसार **$40\\text{ W}$ बल्ब** चम्किलो बल्छ!",
      ),
    ],
    exampleEn: [
      p(
        "A convex lens ($f_1 = +20\\text{ cm}$) is placed in direct contact with a concave lens ($f_2 = -50\\text{ cm}$). Find combined **Power (in Diopters)**.",
      ),
      step(
        1,
        "$P_1 = \\frac{100}{20} = +5\\text{ D}$, $P_2 = \\frac{100}{-50} = -2\\text{ D} \\implies P = 5 - 2 = \\mathbf{+3\\text{ D}}$ ($f = +33.3\\text{ cm}$).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि **$10\\,\\Omega$** प्रतिरोध भएको एक तामाको तारलाई आयतन स्थिर राखी **लम्बाइ ३ गुणा** बनाइयो भने तारको **नयाँ प्रतिरोध (ओम $\\Omega$ मा)** कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "A uniform copper wire of resistance **$10\\,\\Omega$** is stretched uniformly (volume constant) to **$3$ times** its original length. What is its **new resistance (in ohms)**?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 90,
        tolerance: 0,
        explanation: {
          ne: [
            p(
              "$R' = n^2 R = 3^2 \\times 10 = 9 \\times 10 = 90\\,\\Omega$ (किनकि $L$ ३ गुणा हुँदा क्षेत्रफल $A$ १/३ हुन्छ)।",
            ),
          ],
          en: [p("$R' = n^2 R = 3^2 \\times 10 = 90\\,\\Omega$.")],
        },
      },
    },
  },
  {
    parentCode: "ent-life-core",
    code: "ent-life-t11-passport-national-id-citizenship-nepal-guide",
    titleNe: "नेपाल नागरिक गाइड: नागरिकता, राष्ट्रिय परिचयपत्र (NID), e-Passport र Birth/Vital दर्ता",
    titleEn: "Smart Citizen Nepal Guide: Citizenship, National ID (NID), e-Passport & Civil Registration",
    prefix: "Life Skills 11: NID, Citizenship & e-Passport",
    lessonNe: [
      p(
        "नेपालमा $16$ वर्ष उमेर पुगेपछि वा उच्च शिक्षा, बैंक खाता, ड्राइभिङ लाइसेन्स, सरकारी जागिर र विदेश अध्ययनका लागि **नागरिकता प्रमाणपत्र**, **राष्ट्रिय परिचयपत्र (NID)** र **विद्युतीय राहदानी (e-Passport)** बनाउने क्रम र आवश्यक कागजात जानेमा कार्यालयमा अनावश्यक सास्ती र बिचौलिया खर्च जोगिन्छ!",
      ),
      list([
        "**१. जन्म दर्ता र नागरिकता (Ward Office + CDO Office):** बच्चा जन्मेको ३५ दिनभित्र वडा कार्यालयमा **जन्म दर्ता** निःशुल्क हुन्छ; १६ वर्ष पूरा भएपछि बुबा वा आमाको नागरिकता, जन्म दर्ता र वडा सिफारिससहित **जिल्ला प्रशासन कार्यालय (CDO)** बाट नेपाली नागरिकता बन्छ।",
        "**२. राष्ट्रिय परिचयपत्र (NID — `donidcr.gov.np`):** नागरिकता बनेपछि e-Passport आवेदनका लागि **अगावै अनिवार्य** हुने १०–अङ्के Biometric परिचयपत्र (CDO कार्यालय वा तोकिएका स्थानीय संकलन केन्द्रबाट फोटो/औँठाछाप दिएर NIN नम्बर तुरुन्तै पाइन्छ)।",
        "**३. विद्युतीय राहदानी (e-Passport — `nepalpassport.gov.np`):** अनलाइन Pre-enrollment फारम भरेर मिति बुक गरेपछि मूल नागरिकता र **NID नम्बर** सहित जिल्ला प्रशासन वा त्रिपुरेश्वर राहदानी विभागमा बायोमेट्रिक दिइन्छ (**३४–पेज साधारण = रु. ५,०००** जिला स्तरमा र छिटो द्रुत सेवा काठमाडौँ विभागमा)।",
      ]),
    ],
    lessonEn: [
      p(
        "**Step-by-Step Sequence for Young Nepali Citizens (Save Time & Avoid Touts!):**\n1. Verify **exact spelling** across **Birth Certificate, SEE/NEB Marksheets, and Citizenship** BEFORE applying for NID or e-Passport — a single letter mismatch (*e.g., `Bhuwan` vs `Bhuvan`*) blocks scholarship and visa verification later!\n2. Register for **NID (National Identity Number)** right after Citizenship — **e-Passport portal rejects applications without a valid NIN**.\n3. Book **e-Passport slot only via official `.gov.np` portal** (`nepalpassport.gov.np`); always keep PDF copies synced cleanly inside **Nagarik App**!",
      ),
      callout(
        "warning",
        "**Anti-Scam & Document Safety:** Never pay middlemen inside cyber cafes triple fees for forms you can fill yourself on official **`.gov.np`** portals, and never share scanned photos of your Citizenship or NID on unverified WhatsApp/Telegram job groups (identity theft risk!).",
      ),
    ],
    noteNe: [
      p(
        "**हिज्जे मिलान नियम:** SEE/NEB प्रमाणपत्र, नागरिकता र राहदानीमा **जन्ममिति (वि.सं. र ई.सं. रूपान्तरण) र अङ्ग्रेजी नामको अक्षर** ठ्याक्कै एउटै हुनुपर्छ — नागरिकता बनाउँदा नै अङ्ग्रेजी हिज्जे ड्राफ्ट ध्यानले जाँच्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Notice the **35-day vital registration window** in Nepal (Birth, Marriage, Migration, Death): registering at your **Ward Office** within $35$ days is completely **free** without late fee!",
      ),
    ],
    exampleNe: [
      p(
        "१८ वर्षकी छात्रा विदेश अध्ययनको **IELTS र e-Passport** बनाउने तयारीमा छिन् र उनीसँग नागरिकता छ तर NID छैन। पहिलो चरण के हुनुपर्छ ?",
      ),
      step(
        1,
        "सबै प्रमाणपत्र र नागरिकतामा नाम/जन्ममिति मिलेको यकिन गरी पहिले **राष्ट्रिय परिचयपत्र (NID / NIN)** को बायोमेट्रिक दर्ता पूरा गर्ने, अनि मात्र **e-Passport** को अनलाइन मिति बुक गर्ने।",
      ),
    ],
    exampleEn: [
      p(
        "Why is keeping one exact English spelling across SEE Marksheet, Citizenship, and e-Passport critical?",
      ),
      step(
        1,
        "Universities, NOC (No Objection Certificate), bank KYC, and foreign embassies reject mismatched document identities until legally corrected at CDO/NEB.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "नेपालमा **विद्युतीय राहदानी (e-Passport)** को अनलाइन आवेदन (Pre-enrollment) गर्नुअघि नागरिकतासँगै कुन सरकारी बायोमेट्रिक नम्बर अनिवार्य चाहिन्छ ?",
        ),
      ],
      en: [
        p(
          "Besides an original Nepali Citizenship certificate, which biometric ID/number is mandatory before applying for an **e-Passport** in Nepal?",
        ),
      ],
      options: [
        opt("a", "सवारी चालक अनुमतिपत्र (Driving License)", "Driving License"),
        opt("b", "राष्ट्रिय परिचयपत्र नम्बर (National ID / NIN)", "National Identity Card Number (NID / NIN)"),
        opt("c", "डिजिटल वालेट प्रोमो कोड", "Digital wallet promo code"),
        opt("d", "विद्युत् मिटर ग्राहक नं.", "Electricity meter consumer ID"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "ड्राइभिङ लाइसेन्स सवारी चलाउन मात्र हो, पासपोर्ट आवेदनमा अनिवार्य हुँदैन।",
            en: "A driving license is not required for passport issuance.",
          },
          c: {
            ne: "वालेट कोड सरकारी परिचय प्रणाली होइन।",
            en: "Wallet codes are commercial, not civil identity documents.",
          },
          d: {
            ne: "बिजुली मिटर नम्बर उपयोगिता बिलको हो, व्यक्तिगत पासपोर्ट पहिचान होइन।",
            en: "Utility meter numbers do not verify national identity.",
          },
        }),
      },
    },
  },
];

export const PROG_WAVE14_TOPICS: readonly DigitalTopicSpec[] = [
  {
    parentCode: "prog-py-applied",
    code: "prog-py-t8-python-testing-virtualenv-git-clean-code",
    titleNe: "Python पेसागत अभ्यास: Virtual Environment (`venv`), `pytest` टेस्टिङ र Clean Code",
    titleEn:
      "Professional Python Engineering: Virtual Environments (`venv`), Unit Testing (`pytest`) & Type Hints",
    prefix: "Python Applied 8: venv, pytest & Clean Code",
    lessonNe: [
      p(
        "शौखिया स्क्रिप्ट लेख्नु र व्यावसायिक टिममा **Production Python प्रोजेक्ट** चलाउनु बीच तीन मुख्य सीपको फरक हुन्छ — प्रोजेक्ट अलग राख्ने **`venv`**, कोड नटुटोस् भनी जाँच्ने **`pytest`**, र पढ्न सजिलो **Type Hints + Clean Code**!",
      ),
      table(
        ["अभ्यास / कमाण्ड", "काम र महत्त्व", "वास्तविक प्रयोग"],
        [
          [
            "**`python -m venv .venv`**",
            "हरेक प्रोजेक्टका लागि छुट्टै प्याकेज वातावरण बनाउँछ",
            "प्रोजेक्ट A को Django 4 ले प्रोजेक्ट B को Django 5 नबिगारोस्!",
          ],
          [
            "**`pip freeze > requirements.txt`**",
            "प्रयोग भएका लाइब्रेरी र संस्करण रेकर्ड गर्छ",
            "अर्को कम्प्युटरमा `pip install -r requirements.txt` चलाउँदा ठ्याक्कै उही चल्छ",
          ],
          [
            "**`pytest` Unit Testing**",
            "फङ्सनको सानो भाग स्वचालित रूपमा जाँच्छ (`assert`)",
            "`def test_discount(): assert calc(100, 10) == 90`",
          ],
          ["**Type Hints (`str`, `int`)**", "इनपुट र रिटर्न टाइप स्पष्ट लेख्छ", "`def greet(name: str) -> str:`"],
        ],
        "व्यावसायिक Python विकासका ४ आधारस्तम्भ",
      ),
    ],
    lessonEn: [
      p(
        "**Why Real Nepali & Global Tech Companies Test Pull Requests with `pytest`:**\nSuppose you edit a tax/discount helper on Friday afternoon. Running **`pytest`** executes dozens of fast `assert` checks in $200\\text{ ms}$ — catching off-by-one or negative-price edge cases *before* broken code ever reaches students or paying bank customers!",
      ),
      callout(
        "tip",
        "**Never Commit `.venv/` or `.env` Secrets to Git:** Add both `.venv/` and `.env` inside **`.gitignore`**, committing only `.env.example` and `requirements.txt`!",
      ),
    ],
    noteNe: [
      p(
        '**`assert` जाँच बानी:** हरेक नयाँ फङ्सन लेख्दा सामान्य मान मात्र होइन, **Edge Case (`0`, खाली स्ट्रिङ `""`, ऋणात्मक संख्या `-5`)** का लागि पनि एउटा `test_...` लेख्नुहोस्!',
      ),
    ],
    noteEn: [
      p(
        "**`venv` Activation Recap:** On macOS/Linux run **`source .venv/bin/activate`**; on Windows PowerShell run **`.venv\\Scripts\\Activate.ps1`**.",
      ),
    ],
    exampleNe: [
      p("यदि `def add_vat(price: float) -> float:` फङ्सनले $13\\%$ VAT जोड्छ भने `pytest` टेस्ट कसरी लेखिन्छ ?"),
      step(1, "`def test_add_vat(): assert add_vat(100.0) == 113.0` (`pytest` चलाउँदा पास/फेल तुरुन्त देखिन्छ)।"),
    ],
    exampleEn: [
      p(
        "Your FastAPI app needs `pydantic==2.9` while an older data script on the same laptop needs `pydantic==1.10`. How do you run both cleanly?",
      ),
      step(
        1,
        "Create a **separate virtual environment (`python -m venv .venv`)** inside each project folder so dependencies never clash.",
      ),
    ],
    practice: {
      questionType: "mcq",
      ne: [
        p(
          "Python प्रोजेक्टमा भिन्न–भिन्न प्रोजेक्टका लाइब्रेरी संस्करण आपसमा नजुधून् भनी **छुट्टै पृथक वातावरण (Isolated Environment)** बनाउन कुन मानक आदेश प्रयोग गरिन्छ ?",
        ),
      ],
      en: [
        p(
          "Which built-in Python command creates an **isolated virtual environment** so package versions never conflict across projects?",
        ),
      ],
      options: [
        opt("a", "pip install --global everything", "pip install --global everything"),
        opt("b", "python -m venv .venv", "python -m venv .venv"),
        opt("c", "rm -rf /usr/bin/python", "rm -rf /usr/bin/python"),
        opt("d", "git commit --amend", "git commit --amend"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "विश्वव्यापी (`global`) इन्स्टल गर्दा झन् सबै प्रोजेक्टका प्याकेज आपसमा जुध्छन्!",
            en: "Global installation causes dependency version conflicts across projects.",
          },
          c: {
            ne: "प्रणालीको Python हटाउँदा अपरेटिङ सिस्टम नै बिग्रिन सक्छ!",
            en: "Deleting system Python can break OS utilities.",
          },
          d: {
            ne: "`git commit --amend` गिट कमिट सच्याउने कमाण्ड हो, Python वातावरण होइन।",
            en: "`git commit --amend` rewrites Git history rather than creating Python environments.",
          },
        }),
      },
    },
  },
];

export async function seedNeb11Wave14Topics(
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
    NEB11_WAVE14_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedNeb12Wave14Topics(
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
    NEB12_WAVE14_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedPrimaryWave14Topics(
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
    PRIMARY_WAVE14_TOPICS,
    stats,
    existingTitles,
  );
}

export async function seedOpenWave14Topics(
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
    openSyllabi.entrance.curriculumId,
    openSyllabi.entrance.nodes,
    OPEN_ENTRANCE_WAVE14_TOPICS,
    stats,
    existingTitles,
  );
  await publishDigitalTopics(
    academics,
    content,
    people,
    openSyllabi.programming.curriculumId,
    openSyllabi.programming.nodes,
    PROG_WAVE14_TOPICS,
    stats,
    existingTitles,
  );
}

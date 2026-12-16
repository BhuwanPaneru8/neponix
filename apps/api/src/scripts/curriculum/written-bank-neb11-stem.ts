import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { laq, saq, seedWrittenBankList, vsaq, type WrittenBankSpec } from "./written-bank-helper.js";

type Row = [
  nodeCode: string,
  tier: "vsaq" | "saq" | "laq",
  diff: 1 | 2 | 3 | 4 | 5,
  promptEn: string,
  promptNe: string,
  answerEn: string,
  answerNe: string,
];

function buildSpecs(prefix: string, rows: readonly Row[]): WrittenBankSpec[] {
  return rows.map(([nodeCode, tier, diff, pEn, pNe, aEn, aNe], idx) => {
    const code = `${prefix}-${idx + 1}`;
    if (tier === "vsaq") return vsaq(nodeCode, code, diff, pEn, pNe, aEn, aNe, 2);
    if (tier === "saq") {
      return saq(
        nodeCode,
        code,
        diff,
        pEn,
        pNe,
        aEn,
        aNe,
        [
          { en: "Statement / diagram / formula setup", ne: "सिद्धान्त / चित्र / सूत्र", marks: 2 },
          { en: "Derivation / calculation / reasoning", ne: "व्युत्पत्ति / गणना / तर्क", marks: 3 },
        ],
        5,
      );
    }
    return laq(
      nodeCode,
      code,
      diff,
      pEn,
      pNe,
      aEn,
      aNe,
      [
        { en: "Concept / diagram / labelled setup", ne: "अवधारणा / चित्र / आधार", marks: 2 },
        { en: "Complete derivation / structured analysis", ne: "पूर्ण व्युत्पत्ति / विश्लेषण", marks: 4 },
        { en: "Numerical / application / conclusion", ne: "गणना / प्रयोग / निष्कर्ष", marks: 2 },
      ],
      8,
    );
  });
}

const ROWS: Row[] = [
  // ── Physics (NEB Class 11) ───────────────────────────────────────────────────
  [
    "c11-phy-units-vectors",
    "vsaq",
    1,
    "Write the dimensional formula of Planck's constant h and Universal Gravitational constant G.",
    "प्लाङ्क स्थिरांक h र विश्वव्यापी गुरुत्वाकर्षण स्थिरांक G को आयामिक सूत्र लेख्नुहोस्।",
    "[h] = [M L² T⁻¹], [G] = [M⁻¹ L³ T⁻²].",
    "[h] = [M L² T⁻¹], [G] = [M⁻¹ L³ T⁻²]।",
  ],
  [
    "c11-phy-units-vectors",
    "saq",
    3,
    "State the parallelogram law of vector addition and derive the expression for the magnitude and direction of the resultant vector.",
    "भेक्टर योगको समानान्तर चतुर्भुज नियम लेखी परिणामी भेक्टरको परिमाण र दिशाको सूत्र व्युत्पन्न गर्नुहोस्।",
    "R = √(A² + B² + 2AB cos θ) and tan α = (B sin θ)/(A + B cos θ).",
    "R = √(A² + B² + 2AB cos θ) र tan α = (B sin θ)/(A + B cos θ)।",
  ],
  [
    "c11-phy-kinematics",
    "saq",
    3,
    "Show that the trajectory of a projectile fired horizontally from height h is parabolic, and derive its time of flight.",
    "h उचाइबाट क्षितिजीय रूपमा प्रक्षेपित प्रक्षेप्यको मार्ग परवलयाकार हुन्छ भनी प्रमाणित गरी उडान समय निकाल्नुहोस्।",
    "x = ut, y = (1/2)gt² ⇒ y = (g / 2u²)x² (parabola). Time of flight T = √(2h/g).",
    "y = (g / 2u²)x² (परवलय) र उडान समय T = √(2h/g)।",
  ],
  [
    "c11-phy-kinematics",
    "laq",
    4,
    "Derive expressions for time of flight, maximum height, and horizontal range of an oblique projectile. Show that the horizontal range is same for angles θ and (90° − θ).",
    "छड्के प्रक्षेप्यको उडान समय, अधिकतम उचाइ र क्षितिजीय दूरीको सूत्र व्युत्पन्न गर्नुहोस्। θ र (90° − θ) कोणका लागि क्षितिजीय दूरी समान हुन्छ भनी देखाउनुहोस्।",
    "T = 2u sin θ / g, H = u² sin²θ / (2g), R = u² sin 2θ / g. Replacing θ by 90° − θ gives sin(180° − 2θ) = sin 2θ, so R is unchanged.",
    "T = 2u sin θ / g, H = u² sin²θ / (2g), R = u² sin 2θ / g।",
  ],
  [
    "c11-phy-dynamics",
    "vsaq",
    2,
    "Why does a cricketer lower his hands while catching a fast-moving ball?",
    "क्रिकेटरले तीव्र गतिको बल समात्दा हात पछाडि तान्छन्, किन?",
    "To increase the time of impact Δt, thereby reducing the impulsive force F = Δp/Δt on the hands.",
    "प्रभाव समय Δt बढाएर हातमा लाग्ने आवेग बल F = Δp/Δt घटाउन।",
  ],
  [
    "c11-phy-work-energy",
    "saq",
    3,
    "State and prove the Work-Energy Theorem for a variable force.",
    "परिवर्तनशील बलका लागि कार्य–ऊर्जा साध्य लेखी प्रमाणित गर्नुहोस्।",
    "W = ∫ F dx = ∫ m(dv/dt) dx = ∫ mv dv = (1/2)mv² − (1/2)mu² = ΔKE.",
    "W = ΔKE = (1/2)mv² − (1/2)mu²।",
  ],
  [
    "c11-phy-work-energy",
    "laq",
    4,
    "Distinguish between elastic and inelastic collisions. Derive expressions for final velocities after a one-dimensional head-on elastic collision.",
    "प्रत्यास्थ र अप्रत्यास्थ टक्करबीच भिन्नता लेखी एक–आयामिक प्रत्यास्थ टक्करपछिका अन्तिम वेगहरूको सूत्र व्युत्पन्न गर्नुहोस्।",
    "In elastic collision both momentum and KE are conserved; v₁ = [(m₁−m₂)u₁ + 2m₂u₂]/(m₁+m₂) and v₂ = [(m₂−m₁)u₂ + 2m₁u₁]/(m₁+m₂).",
    "संवेग र गतिज ऊर्जा संरक्षणबाट v₁ र v₂ का सूत्र।",
  ],
  [
    "c11-phy-heat-optics",
    "vsaq",
    2,
    "Define critical angle and total internal reflection.",
    "क्रान्तिक कोण र पूर्ण आन्तरिक परावर्तन परिभाषित गर्नुहोस्।",
    "Critical angle is the angle of incidence in the denser medium for which the angle of refraction in the rarer medium is 90°; when i > C, light reflects completely back into the denser medium.",
    "सघन माध्यममा बनेको आपतन कोण जसका लागि विरल माध्यममा आवर्तन कोण ९०° हुन्छ, क्रान्तिक कोण हो।",
  ],
  [
    "c11-phy-heat-optics",
    "laq",
    4,
    "Derive the lens maker's formula 1/f = (μ − 1)(1/R₁ − 1/R₂) for a thin convex lens in air.",
    "हावामा रहेको पातलो उत्तल लेन्सका लागि लेन्स निर्माता सूत्र 1/f = (μ − 1)(1/R₁ − 1/R₂) व्युत्पन्न गर्नुहोस्।",
    "Applying refraction at first spherical surface μ/v' − 1/u = (μ−1)/R₁ and second surface 1/v − μ/v' = (1−μ)/R₂, adding gives 1/v − 1/u = (μ−1)(1/R₁ − 1/R₂) = 1/f.",
    "दुवै गोलाकार सतहमा आवर्तन सूत्र जोडी 1/f = (μ − 1)(1/R₁ − 1/R₂) व्युत्पन्न गर्ने।",
  ],

  // ── Chemistry (NEB Class 11) ─────────────────────────────────────────────────
  [
    "c11-che-stoichiometry",
    "saq",
    3,
    "State Dalton's law of partial pressures. A 2 L flask contains 4 g of O₂ and 2 g of H₂ at 27°C. Calculate total pressure (R = 0.0821 L·atm·mol⁻¹·K⁻¹).",
    "डाल्टनको आंशिक चाप नियम लेख्नुहोस्। २ लि. फ्लास्कमा २७°C मा ४ ग्रा. O₂ र २ ग्रा. H₂ भए कुल चाप निकाल्नुहोस्।",
    "n(O₂) = 4/32 = 0.125 mol, n(H₂) = 2/2 = 1 mol; n_total = 1.125 mol. P = nRT/V = 1.125×0.0821×300/2 = 13.85 atm.",
    "कुल मोल = १.१२५; कुल चाप P = १३.८५ atm।",
  ],
  [
    "c11-che-atomic-bonding",
    "vsaq",
    2,
    "Why does NH₃ have a smaller bond angle (107°) than CH₄ (109.5°) though both are sp³ hybridized?",
    "दुवै sp³ संकरित भए पनि NH₃ को बन्ध कोण (107°) CH₄ (109.5°) भन्दा कम हुन्छ, किन?",
    "NH₃ has one lone pair on N; lone pair–bond pair repulsion is stronger than bond pair–bond pair repulsion, compressing the H–N–H angle.",
    "N मा रहेको एक लोन पेयरको बलियो प्रतिकर्षणका कारण बन्ध कोण १०७° मा खुम्चन्छ।",
  ],
  [
    "c11-che-atomic-bonding",
    "laq",
    4,
    "State the postulates of Bohr's atomic model and derive the radius of the nth orbit of a hydrogen atom. Mention two limitations of Bohr's model.",
    "बोरको परमाणु मोडेलका मान्यताहरू लेखी हाइड्रोजन परमाणुको n औँ कक्षको अर्धव्यासको सूत्र व्युत्पन्न गर्नुहोस्। दुई सीमाहरू लेख्नुहोस्।",
    "mvr = nh/(2π) and mv²/r = ke²/r² ⇒ r_n = (n²h²)/(4π²mke²) = 0.529 n² Å. Limitations: fails for multi-electron atoms and Zeeman/Stark splitting.",
    "r_n = 0.529 n² Å र बहु–इलेक्ट्रोन परमाणुमा असफलता।",
  ],
  [
    "c11-che-periodic-redox",
    "saq",
    3,
    "State Le Chatelier's principle and predict the effect of temperature and pressure on Haber's synthesis: N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92 kJ.",
    "ला च्याटेलियरको सिद्धान्त लेखी हेबर प्रक्रियामा तापक्रम र चापको प्रभाव व्याख्या गर्नुहोस्।",
    "Forward reaction is exothermic (favoured by moderately low temperature) and reduces moles from 4 to 2 (favoured by high pressure).",
    "अग्रगामी प्रतिक्रिया ऊष्माक्षेपी भएकाले कम तापक्रम र कम मोल बन्ने भएकाले उच्च चाप अनुकूल हुन्छ।",
  ],
  [
    "c11-che-inorganic",
    "saq",
    3,
    "Describe the manufacture of nitric acid by Ostwald's process with balanced chemical equations.",
    "ओस्टवाल्ड विधिद्वारा नाइट्रिक एसिड बनाउने प्रक्रिया सन्तुलित समीकरणसहित वर्णन गर्नुहोस्।",
    "1. 4NH₃ + 5O₂ → 4NO + 6H₂O (Pt/Rh catalyst, 800°C), 2. 2NO + O₂ → 2NO₂, 3. 3NO₂ + H₂O → 2HNO₃ + NO.",
    "तीन चरणका सन्तुलित रासायनिक समीकरणसहित ओस्टवाल्ड प्रक्रिया।",
  ],
  [
    "c11-che-organic",
    "vsaq",
    2,
    "Define homologous series and functional group with one example.",
    "समजात श्रेणी (Homologous series) र क्रियात्मक समूह उदाहरणसहित परिभाषित गर्नुहोस्।",
    "A family of organic compounds having the same functional group and general formula where successive members differ by –CH₂– (e.g., alcohols –OH).",
    "एउटै क्रियात्मक समूह भएका र –CH₂– ले फरक पर्ने जैविक यौगिकको श्रेणी।",
  ],
  [
    "c11-che-organic",
    "laq",
    4,
    "Describe Lassaigne's test for the detection of nitrogen, sulphur, and halogens in an organic compound with chemical equations.",
    "जैविक यौगिकमा नाइट्रोजन, सल्फर र ह्यालोजेन पहिचान गर्ने लसाइन परीक्षण समीकरणसहित वर्णन गर्नुहोस्।",
    "Fuse with Na metal to form NaCN, Na₂S, NaX. N: Prussian blue Fe₄[Fe(CN)₆]₃; S: violet with sodium nitroprusside or black PbS; Halogens: AgX precipitate with AgNO₃.",
    "सोडियम फ्युजन रस बनाई N (प्रुसियन निलो), S (कालो PbS) र X (AgX अवक्षेप) परीक्षण।",
  ],

  // ── Mathematics (NEB Class 11) ───────────────────────────────────────────────
  [
    "c11-mat-algebra",
    "saq",
    3,
    "Prove by mathematical induction that 1 + 3 + 5 + ... + (2n − 1) = n² for all natural numbers n ≥ 1.",
    "गणितीय आगमन विधिबाट प्रमाणित गर्नुहोस्: 1 + 3 + 5 + ... + (2n − 1) = n²।",
    "Base case n=1: 1=1². Assume for k: sum = k². For k+1: k² + (2k+1) = (k+1)². True for all n ≥ 1.",
    "n=1 र n=k+1 का लागि (k+1)² प्रमाणित।",
  ],
  [
    "c11-mat-algebra",
    "laq",
    4,
    "Find the cube roots of unity and prove that 1 + ω + ω² = 0 and ω³ = 1.",
    "एकाइका घनमूलहरू (Cube roots of unity) पत्ता लगाई 1 + ω + ω² = 0 र ω³ = 1 प्रमाणित गर्नुहोस्।",
    "x³ − 1 = (x−1)(x²+x+1) = 0 ⇒ x = 1, (−1 ± i√3)/2. Direct addition gives 1 + ω + ω² = 0 and multiplication gives ω³ = 1.",
    "1, (−1+i√3)/2, (−1−i√3)/2 निकाली योग ० र घन १ प्रमाणित गर्ने।",
  ],
  [
    "c11-mat-trig-geo",
    "vsaq",
    2,
    "Find the angle between the lines 3x − y + 5 = 0 and x + 3y − 2 = 0.",
    "रेखाहरू 3x − y + 5 = 0 र x + 3y − 2 = 0 बीचको कोण पत्ता लगाउनुहोस्।",
    "m₁ = 3, m₂ = −1/3. m₁ m₂ = −1 ⇒ lines are perpendicular (90°).",
    "m₁ m₂ = −1 भएकाले रेखाहरू लम्ब (९०°) छन्।",
  ],
  [
    "c11-mat-vectors-stats",
    "saq",
    3,
    "If a = 2i − j + 2k and b = 3i + 4j − k, find a · b and the angle between a and b.",
    "यदि a = 2i − j + 2k र b = 3i + 4j − k भए a · b र तिनीहरूबीचको कोण निकाल्नुहोस्।",
    "a · b = 6 − 4 − 2 = 0 ⇒ vectors are perpendicular (θ = 90°).",
    "a · b = 0 भएकाले कोण ९०°।",
  ],
  [
    "c11-mat-calculus",
    "vsaq",
    2,
    "Evaluate: lim_{x→2} (x³ − 8) / (x² − 4).",
    "मान निकाल्नुहोस्: lim_{x→2} (x³ − 8) / (x² − 4)।",
    "Factorizing: (x−2)(x²+2x+4) / [(x−2)(x+2)] ⇒ (4+4+4)/4 = 3.",
    "सीमा मान = ३।",
  ],
  [
    "c11-mat-calculus",
    "saq",
    4,
    "Evaluate: ∫ (2x + 3) / √(x² + 3x + 5) dx.",
    "समाकलन गर्नुहोस्: ∫ (2x + 3) / √(x² + 3x + 5) dx।",
    "Let u = x² + 3x + 5 ⇒ du = (2x + 3) dx. Integral = ∫ u^(−1/2) du = 2√(x² + 3x + 5) + C.",
    "2√(x² + 3x + 5) + C।",
  ],

  // ── Biology (NEB Class 11) ───────────────────────────────────────────────────
  [
    "c11-bio-botany",
    "saq",
    3,
    "Draw a neat labelled diagram of a prokaryotic bacterial cell and list three differences from a eukaryotic cell.",
    "प्रोक्यारियोटिक ब्याक्टेरिया कोषको सफा चित्र बनाई युक्यारियोटिक कोषसँगका तीन भिन्नता लेख्नुहोस्।",
    "No nuclear membrane, 70S ribosomes, no membrane-bound organelles, circular naked DNA.",
    "केन्द्रक झिल्ली नहुनु, 70S राइबोसोम र झिल्लीयुक्त कोषांगको अभाव।",
  ],
  [
    "c11-bio-zoology",
    "vsaq",
    1,
    "What is binomial nomenclature? Who proposed it?",
    "द्विनाम पद्धति (Binomial nomenclature) के हो र कसले प्रतिपादन गरे?",
    "Naming organisms with two Latinized words (Genus and species), proposed by Carolus Linnaeus.",
    "जीवलाई वंश र जाति गरी दुई नामले चिनाउने पद्धति, प्रतिपादक क्यारोलस लिनियस।",
  ],
  [
    "c11-bio-zoology",
    "saq",
    3,
    "Describe the structure of a nephridia or explain cutaneous vs pulmonary respiration in a frog.",
    "भ्यागुतामा हुने छाला र फोक्सोद्वारा श्वसन प्रक्रियाको तुलनात्मक वर्णन गर्नुहोस्।",
    "Cutaneous respiration occurs continuously in water, land, and hibernation via moist vascular skin; pulmonary respiration occurs on land via buccal pumping into simple sac-like lungs.",
    "चिसो छालाबाट सधैँ र सुषुप्त अवस्थामा, तथा जमिनमा फोक्सोबाट श्वसन।",
  ],

  // ── Computer Science (NEB Class 11) ──────────────────────────────────────────
  [
    "c11-comp-system-logic",
    "saq",
    3,
    "State and prove De Morgan's theorems using truth tables.",
    "डी मोर्गनका प्रमेयहरू लेखी सत्य तालिकाद्वारा प्रमाणित गर्नुहोस्।",
    "(A + B)' = A' · B' and (A · B)' = A' + B', verified across all 4 input combinations (00, 01, 10, 11).",
    "दुवै प्रमेय सत्य तालिकाबाट प्रमाणित।",
  ],
  [
    "c11-comp-system-logic",
    "laq",
    4,
    "Explain the functions of an Operating System and differentiate between multiprogramming, multitasking, and real-time operating systems.",
    "अपरेटिङ सिस्टमका कार्यहरू व्याख्या गरी मल्टिप्रोग्रामिङ, मल्टिटास्किङ र रियल–टाइम अपरेटिङ सिस्टमबीच भिन्नता लेख्नुहोस्।",
    "Functions: process, memory, file, device management, UI, security. Comparison of concurrent CPU sharing vs time-sharing vs deterministic deadline-bound RTOS.",
    "प्रोसेस, मेमोरी, फाइल र डिभाइस व्यवस्थापन तथा तीन OS प्रकारको तुलना।",
  ],
  [
    "c11-comp-c-web",
    "vsaq",
    2,
    "Differentiate between 'break' and 'continue' statements in C.",
    "C भाषामा 'break' र 'continue' स्टेटमेन्टबीच भिन्नता लेख्नुहोस्।",
    "'break' exits the enclosing loop immediately; 'continue' skips the remaining body of the current iteration and jumps to the next iteration.",
    "break ले लुप तुरुन्त समाप्त गर्छ; continue ले हालको चक्र छोडी अर्को चक्रमा जान्छ।",
  ],
  [
    "c11-comp-c-web",
    "laq",
    4,
    "Write a C program to input marks of N students in an array, calculate the average, and find the highest and lowest marks.",
    "C भाषामा array प्रयोग गरी N विद्यार्थीको अंक इनपुट लिई औसत, अधिकतम र न्यूनतम अंक पत्ता लगाउने प्रोग्राम लेख्नुहोस्।",
    "Complete C program reading array a[100], summing for float avg = sum/n, and tracking max and min in a single pass.",
    "Array, loop, औसत, max र min निकाल्ने पूर्ण C प्रोग्राम।",
  ],
];

export const NEB11_STEM_WRITTEN_SPECS: WrittenBankSpec[] = buildSpecs("n11-stem", ROWS);

export async function seedWrittenBankNeb11Stem(
  content: ContentService,
  people: StaffPool,
  nodeByCode: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedWrittenBankList(NEB11_STEM_WRITTEN_SPECS, content, people, nodeByCode, stats, existingTitles);
}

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
  // ── Physics (NEB Class 12) ───────────────────────────────────────────────────
  [
    "c12-phy-mechanics",
    "saq",
    3,
    "State and prove the principle of conservation of angular momentum with an example.",
    "कोणीय संवेग संरक्षणको सिद्धान्त लेखी उदाहरणसहित प्रमाणित गर्नुहोस्।",
    "When external torque τ_ext = 0, dL/dt = 0 ⇒ L = Iω = constant. Example: a skater spinning faster when pulling arms inward.",
    "τ_ext = 0 हुँदा Iω = स्थिर रहन्छ।",
  ],
  [
    "c12-phy-mechanics",
    "laq",
    4,
    "Show that the motion of a simple pendulum for small oscillations is simple harmonic, and derive the expression for its time period T = 2π√(l/g).",
    "ससाना दोलनका लागि सरल लोलकको गति सरल आवर्त गति (SHM) हुन्छ भनी प्रमाणित गरी आवर्तकाल T = 2π√(l/g) निकाल्नुहोस्।",
    "Restoring torque τ = −mgl sin θ ≈ −mgl θ ⇒ α = −(g/l)θ = −ω²θ ⇒ ω = √(g/l) ⇒ T = 2π√(l/g).",
    "α = −(g/l)θ प्रमाणित गरी T = 2π√(l/g) व्युत्पन्न गर्ने।",
  ],
  [
    "c12-phy-thermo-waves",
    "vsaq",
    2,
    "Why is Cp greater than Cv for an ideal gas?",
    "आदर्श ग्यासका लागि Cp को मान Cv भन्दा बढी हुन्छ, किन?",
    "At constant pressure, part of the supplied heat does external work in expanding the gas (Cp − Cv = R).",
    "स्थिर चापमा दिइएको तापको केही भाग ग्यास विस्तारको बाह्य कार्यमा खर्च हुने भएकाले।",
  ],
  [
    "c12-phy-thermo-waves",
    "saq",
    3,
    "Derive the relation between fringe width β, wavelength λ, slit separation d, and screen distance D in Young's double-slit experiment.",
    "यङको दोहोरो चिरा प्रयोगमा फ्रिन्ज चौडाइ β, तरङ्ग लम्बाइ λ, चिरा दूरी d र पर्दा दूरी D बीचको सम्बन्ध β = λD/d व्युत्पन्न गर्नुहोस्।",
    "Path difference Δ = yd/D; bright fringes at y_n = nλD/d ⇒ β = y_{n+1} − y_n = λD/d.",
    "पथांतर yd/D बाट β = λD/d।",
  ],
  [
    "c12-phy-em-ac",
    "vsaq",
    2,
    "Define wattless current in an AC circuit.",
    "AC परिपथमा वाटलेस करेन्ट (Wattless current) परिभाषित गर्नुहोस्।",
    "An alternating current in a pure inductive or capacitive circuit where phase difference is 90° and average power consumed is zero (P = VI cos 90° = 0).",
    "९०° फेज अन्तर हुँदा औसत शक्ति खपत शून्य हुने AC करेन्ट।",
  ],
  [
    "c12-phy-em-ac",
    "laq",
    4,
    "Derive an expression for the impedance Z and phase angle φ of a series LCR AC circuit using a phasor diagram. State the condition for resonance.",
    "फेजर चित्रको सहायताले श्रेणी LCR AC परिपथको प्रतिबाधा Z र फेज कोण φ को सूत्र व्युत्पन्न गर्नुहोस्। अनुनाद (Resonance) को सर्त लेख्नुहोस्।",
    "V = √[V_R² + (V_L − V_C)²] ⇒ Z = √[R² + (X_L − X_C)²], tan φ = (X_L − X_C)/R. Resonance occurs when X_L = X_C ⇒ f_r = 1/(2π√(LC)).",
    "Z = √[R² + (X_L − X_C)²] र अनुनाद f_r = 1/(2π√(LC))।",
  ],
  [
    "c12-phy-modern",
    "saq",
    3,
    "Explain nuclear binding energy and sketch the binding energy per nucleon curve versus mass number A.",
    "नाभिकीय बन्धन ऊर्जा व्याख्या गरी प्रति–न्युक्लियन बन्धन ऊर्जा र पिण्ड संख्या A बीचको वक्र बनाउनुहोस्।",
    "Mass defect Δm converts to binding energy E_b = Δm c². Curve peaks near Fe-56 (~8.8 MeV), explaining fusion of light nuclei and fission of heavy nuclei.",
    "Fe-56 नजिक शिखर भएको वक्र, जसले फ्युजन र फिसन व्याख्या गर्छ।",
  ],

  // ── Chemistry (NEB Class 12) ─────────────────────────────────────────────────
  [
    "c12-che-physical",
    "saq",
    3,
    "Derive the integrated rate equation for a first-order reaction and show that its half-life is independent of initial concentration.",
    "प्रथम क्रमको प्रतिक्रियाको समाकलित वेग समीकरण व्युत्पन्न गरी यसको अर्ध–आयु सुरुको सान्द्रताबाट स्वतन्त्र हुन्छ भनी प्रमाणित गर्नुहोस्।",
    "k = (2.303/t) log([A]₀/[A]); at t = t_{1/2}, [A] = [A]₀/2 ⇒ t_{1/2} = 0.693/k.",
    "k = (2.303/t) log([A]₀/[A]) र t_{1/2} = 0.693/k।",
  ],
  [
    "c12-che-electro-thermo",
    "vsaq",
    2,
    "State Hess's law of constant heat summation.",
    "हेसको स्थिर ताप योग नियम लेख्नुहोस्।",
    "The total enthalpy change of a chemical reaction is independent of the pathway taken, provided initial and final states are identical.",
    "प्रारम्भिक र अन्तिम अवस्था समान भए प्रतिक्रियाको कुल एन्थाल्पी परिवर्तन मार्गमा निर्भर हुँदैन।",
  ],
  [
    "c12-che-electro-thermo",
    "saq",
    4,
    "State Faraday's two laws of electrolysis. How many grams of copper are deposited when 2 A current flows through CuSO₄ solution for 30 minutes? (Cu = 63.5)",
    "फ्याराडेका विद्युत अपघटनका दुई नियम लेख्नुहोस्। CuSO₄ घोलमा २ A करेन्ट ३० मिनेट प्रवाहित गर्दा कति ग्राम तामा जम्मा हुन्छ?",
    "Q = It = 2 × 1800 = 3600 C. Equivalent wt of Cu = 63.5/2 = 31.75. Mass = (31.75 × 3600) / 96500 = 1.184 g.",
    "जम्मा तामा = १.१८४ ग्राम।",
  ],
  [
    "c12-che-inorganic",
    "saq",
    3,
    "Why do transition metals exhibit variable oxidation states and form coloured complexes?",
    "संक्रमण धातुहरूले किन परिवर्तनशील अक्सिडेसन अवस्था र रंगीन यौगिकहरू बनाउँछन्?",
    "Small energy gap between (n−1)d and ns orbitals allows both to participate in bonding; partially filled d-orbitals undergo d–d electronic transitions absorbing visible light.",
    "(n−1)d र ns कक्षबीच थोरै ऊर्जा अन्तर र आंशिक भरिएका d-कक्षमा d–d संक्रमण।",
  ],
  [
    "c12-che-organic",
    "vsaq",
    2,
    "Write the chemical equation for Hoffmann bromamide degradation reaction.",
    "हफम्यान ब्रोमामाइड डिग्रेडेसन प्रतिक्रियाको रासायनिक समीकरण लेख्नुहोस्।",
    "R–CONH₂ + Br₂ + 4NaOH → R–NH₂ + Na₂CO₃ + 2NaBr + 2H₂O.",
    "R–CONH₂ + Br₂ + 4NaOH → R–NH₂ + Na₂CO₃ + 2NaBr + 2H₂O।",
  ],
  [
    "c12-che-organic",
    "saq",
    3,
    "Explain the SN1 and SN2 mechanisms of nucleophilic substitution in haloalkanes with one example each.",
    "ह्यालोएल्केनमा SN1 र SN2 न्यूक्लियोफिलिक प्रतिस्थापन प्रक्रिया उदाहरणसहित व्याख्या गर्नुहोस्।",
    "SN1: two-step via planar carbocation, first-order kinetics, racemization (e.g., (CH₃)₃CBr). SN2: single concerted backside-attack step, second-order, Walden inversion (e.g., CH₃Br).",
    "SN1 दुई चरण (कार्बोक्याटायन) र SN2 एक चरण (पछाडिबाट आक्रमण, उल्टो विन्यास)।",
  ],

  // ── Mathematics (NEB Class 12) ───────────────────────────────────────────────
  [
    "c12-mat-algebra",
    "saq",
    3,
    "In how many ways can the letters of the word 'KATHMANDU' be arranged so that the vowels always stay together?",
    "'KATHMANDU' शब्दका अक्षरहरूलाई स्वर वर्णहरू सधैँ सँगै रहने गरी कति तरिकाले मिलाउन सकिन्छ?",
    "Consonants (6): K,T,H,M,N,D; Vowels (3): A,A,U. Treat vowels as 1 unit ⇒ 7! arrangements × (3!/2!) internal vowel arrangements = 5040 × 3 = 15,120.",
    "7! × (3!/2!) = १५,१२० तरिका।",
  ],
  [
    "c12-mat-algebra",
    "laq",
    4,
    "State De Moivre's theorem and use it to find all cube roots of unity or solve z⁴ + 1 = 0.",
    "डी मोइभ्रेको प्रमेय लेखी यसको प्रयोगबाट समीकरण z⁴ + 1 = 0 हल गर्नुहोस्।",
    "(cos θ + i sin θ)^n = cos(nθ) + i sin(nθ). z⁴ = −1 = cos(π + 2kπ) + i sin(π + 2kπ) ⇒ z = cos((2k+1)π/4) + i sin((2k+1)π/4) for k = 0,1,2,3: (±1 ± i)/√2.",
    "z = (±1 ± i)/√2।",
  ],
  [
    "c12-mat-geo-vectors",
    "vsaq",
    2,
    "Find the eccentricity and foci of the ellipse x²/25 + y²/9 = 1.",
    "दीर्घवृत्त x²/25 + y²/9 = 1 को उत्केन्द्रता र नाभिहरू निकाल्नुहोस्।",
    "a = 5, b = 3 ⇒ c = √(25−9) = 4. Eccentricity e = c/a = 4/5; foci (±4, 0).",
    "e = 4/5 र नाभि (±4, 0)।",
  ],
  [
    "c12-mat-calculus",
    "saq",
    3,
    "Evaluate: ∫₀^(π/2) [√sin x / (√sin x + √cos x)] dx.",
    "मान निकाल्नुहोस्: ∫₀^(π/2) [√sin x / (√sin x + √cos x)] dx।",
    "Using property ∫₀^a f(x)dx = ∫₀^a f(a−x)dx, 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4.",
    "I = π/4।",
  ],
  [
    "c12-mat-calculus",
    "laq",
    5,
    "Find the local maxima and local minima of f(x) = x³ − 6x² + 9x + 15.",
    "f(x) = x³ − 6x² + 9x + 15 को स्थानीय अधिकतम र स्थानीय न्यूनतम मान पत्ता लगाउनुहोस्।",
    "f'(x) = 3x² − 12x + 9 = 3(x−1)(x−3) = 0 ⇒ x = 1, 3. f''(x) = 6x − 12. At x=1, f''(1)=−6 < 0 ⇒ local max f(1)=19. At x=3, f''(3)=6 > 0 ⇒ local min f(3)=15.",
    "x = 1 मा अधिकतम मान १९ र x = 3 मा न्यूनतम मान १५।",
  ],

  // ── Biology (NEB Class 12) ───────────────────────────────────────────────────
  [
    "c12-bio-botany",
    "vsaq",
    2,
    "Distinguish between transpiration and guttation.",
    "वाष्पोत्सर्जन (Transpiration) र गुट्टेसन (Guttation) बीच भिन्नता लेख्नुहोस्।",
    "Transpiration is loss of water as vapour through stomata/cuticle during day; guttation is exudation of liquid water droplets through hydathodes at night/early morning.",
    "वाष्पोत्सर्जन रन्ध्रबाट वाष्पको रूपमा र गुट्टेसन हाइडाथोडबाट पानीको थोपाको रूपमा बाहिर निस्कन्छ।",
  ],
  [
    "c12-bio-botany",
    "laq",
    4,
    "Describe the light-dependent and light-independent (Calvin cycle) reactions of photosynthesis in C3 plants.",
    "C3 बिरुवामा प्रकाश–निर्भर र प्रकाश–स्वतन्त्र (क्याल्भिन चक्र) प्रकाश संश्लेषण प्रक्रियाको वर्णन गर्नुहोस्।",
    "Light reaction in thylakoid grana produces ATP, NADPH, and O₂ via PSII & PSI. Calvin cycle in stroma fixes CO₂ via RuBisCO (carboxylation, reduction, RuBP regeneration) into glucose.",
    "थायलाकोइडमा ATP/NADPH उत्पादन र स्ट्रोमामा RuBisCO द्वारा क्याल्भिन चक्र।",
  ],
  [
    "c12-bio-zoology",
    "saq",
    3,
    "Describe the conduction system of the human heart (SA node to Purkinje fibres).",
    "मानव मुटुको आवेग संवहन प्रणाली (SA node देखि Purkinje fibres सम्म) वर्णन गर्नुहोस्।",
    "SA node (pacemaker in RA) → internodal pathways → AV node → Bundle of His → Left/Right bundle branches → Purkinje fibres causing coordinated ventricular contraction.",
    "SA नोड → AV नोड → बण्डल अफ हिस → पर्किन्जे तन्तु।",
  ],

  // ── Computer Science (NEB Class 12) ──────────────────────────────────────────
  [
    "c12-comp-dbms-net",
    "saq",
    3,
    "Explain 1NF, 2NF, and 3NF database normalization with a brief example.",
    "डेटाबेस सामान्यीकरण (1NF, 2NF र 3NF) छोटो उदाहरणसहित व्याख्या गर्नुहोस्।",
    "1NF: atomic values, no repeating groups. 2NF: in 1NF + no partial dependency on composite key. 3NF: in 2NF + no transitive dependency among non-key attributes.",
    "1NF (अविभाज्य मान), 2NF (आंशिक निर्भरता मुक्त), 3NF (पारगम्य निर्भरता मुक्त)।",
  ],
  [
    "c12-comp-dbms-net",
    "laq",
    4,
    "Compare the OSI 7-layer model with the TCP/IP 4-layer model and explain the roles of Router, Switch, and Gateway.",
    "OSI ७-तह मोडेल र TCP/IP ४-तह मोडेलको तुलना गरी Router, Switch र Gateway को कार्य लेख्नुहोस्।",
    "OSI layers (Physical..Application) mapped to TCP/IP (Network Interface, Internet, Transport, Application). Switch (MAC/Layer 2), Router (IP/Layer 3), Gateway (protocol translation).",
    "दुवै मोडेलको तह मिलान र नेटवर्क उपकरणहरूको कार्य।",
  ],
  [
    "c12-comp-c-oop",
    "vsaq",
    2,
    "What is a pointer in C? Write the syntax to declare and initialize an integer pointer.",
    "C भाषामा Pointer भन्नाले के बुझिन्छ? Integer pointer घोषणा र मान राख्ने वाक्य लेख्नुहोस्।",
    "A variable that stores the memory address of another variable. Syntax: int x = 10; int *p = &x;",
    "अर्को चलको मेमोरी ठेगाना राख्ने चल। int *p = &x;।",
  ],
  [
    "c12-comp-c-oop",
    "laq",
    4,
    "Write a C program using structure and file handling to store Roll No., Name, and Marks of N students into 'result.txt' and display records of students scoring >= 40.",
    "C भाषामा structure र file handling प्रयोग गरी N विद्यार्थीको रोल नं., नाम र अंक 'result.txt' मा सुरक्षित गरी ४० वा सोभन्दा बढी अंक ल्याउनेको विवरण देखाउने प्रोग्राम लेख्नुहोस्।",
    "Define struct Student { int roll; char name[40]; float marks; }; write via fprintf/fwrite and read back filtering s.marks >= 40.",
    "struct र file handling प्रयोग गरी >= 40 अंक फिल्टर गर्ने पूर्ण C प्रोग्राम।",
  ],
];

export const NEB12_STEM_WRITTEN_SPECS: WrittenBankSpec[] = buildSpecs("n12-stem", ROWS);

export async function seedWrittenBankNeb12Stem(
  content: ContentService,
  people: StaffPool,
  nodeByCode: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedWrittenBankList(NEB12_STEM_WRITTEN_SPECS, content, people, nodeByCode, stats, existingTitles);
}

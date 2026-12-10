import type { ContentService } from "../../modules/content/service.js";
import type { SeedStats, StaffPool } from "./helpers.js";
import { type BankQuestionSpec, seedQuestionBank } from "./question-bank-helper.js";

const optText = (id: "a" | "b" | "c" | "d", ne: string, en: string) => ({ id, ne, en });

/**
 * Wave 42 Part A: SEE Grade 10 Health & Physical Education (10) + Population Education (10) = 20 MCQs.
 * Distribution: 4 Easy, 8 Medium, 8 Hard | exact 5a / 5b / 5c / 5d.
 */
export const WAVE42_SEE_HPE_POP_QUESTIONS: BankQuestionSpec[] = [
  // ── Health & Physical Education (1–10: a,b,c,d,a,b,c,d,a,b) ──────────────────────────────
  {
    nodeCode: "hpe-01-body-fitness",
    title: "Wave 42 SEE HPE/Pop #1 — Blood platelets (Thrombocytes) clotting function",
    difficulty: 2,
    marks: 1,
    tags: ["see", "hpe", "circulatory-system"],
    ne: "मानव रगतमा चोट लाग्दा रगत जम्न (Blood Clotting) मद्दत गर्ने रक्तकोष कुन हो?",
    en: "Which blood component initiates clotting to stop bleeding at a wound site?",
    options: [
      optText("a", "प्लेटलेट्स (Thrombocytes)", "Platelets (Thrombocytes)"),
      optText("b", "रातो रक्तकोष (RBC / Erythrocytes)", "Red Blood Cells (Erythrocytes)"),
      optText("c", "सेतो रक्तकोष (WBC / Leukocytes)", "White Blood Cells (Leukocytes)"),
      optText("d", "हेमोग्लोबिन मात्र", "Hemoglobin pigment alone"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "RBC ले हेमोग्लोबिनमार्फत अक्सिजन ढुवानी गर्छ, रगत जम्ने कार्य होइन।",
        en: "RBCs transport oxygen via hemoglobin rather than forming clots.",
      },
      c: { ne: "WBC ले रोगाणुसँग लडेर रोग प्रतिरक्षा प्रणाली चलाउँछ।", en: "WBCs fight pathogens in immunity." },
      d: { ne: "हेमोग्लोबिन फलामयुक्त श्वासप्रश्वास रङ्गक हो।", en: "Hemoglobin binds oxygen inside RBCs." },
    },
    explanation: {
      ne: "**प्लेटलेट्स (Thrombocytes)** ले फाइब्रिनोजेनसँग मिलेर घाउमा जालो बनाई अत्यधिक रक्तस्राव रोक्छन्।",
      en: "**Platelets (Thrombocytes)** trigger fibrin mesh formation to seal injured vessels and halt bleeding.",
    },
  },
  {
    nodeCode: "hpe-01-body-fitness",
    title: "Wave 42 SEE HPE/Pop #2 — BMI underweight threshold calculation",
    difficulty: 3,
    marks: 1,
    tags: ["see", "hpe", "fitness", "bmi"],
    ne: "$45\\text{ kg}$ तौल र $1.5\\text{ m}$ उचाइ भएको व्यक्तिको BMI कति हुन्छ र यो कुन वर्गमा पर्छ?",
    en: "What is the BMI of a person weighing $45\\text{ kg}$ at height $1.5\\text{ m}$, and how is it classified?",
    options: [
      optText("a", "$15.0\\text{ kg/m}^2$ (कम तौल)", "$15.0\\text{ kg/m}^2$ (Underweight)"),
      optText("b", "$20.0\\text{ kg/m}^2$ (सामान्य स्वस्थ तौल)", "$20.0\\text{ kg/m}^2$ (Normal healthy range)"),
      optText("c", "$25.5\\text{ kg/m}^2$ (अधिक तौल)", "$25.5\\text{ kg/m}^2$ (Overweight)"),
      optText("d", "$30.0\\text{ kg/m}^2$ (मोटोपना)", "$30.0\\text{ kg/m}^2$ (Obese)"),
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "$45 / (1.5)^2 = 45 / 2.25 = 20$ आउँछ, १५ होइन।", en: "$45 / 2.25 = 20.0$, not $15.0$." },
      c: {
        ne: "$25.5$ अधिक तौल सीमाभन्दा माथि पर्छ तर यहाँ मान २० छ।",
        en: "$25.5$ exceeds the normal cutoff of $24.9$.",
      },
      d: {
        ne: "$30.0$ तब मात्र आउँछ जब $45$ लाई उचाइको वर्ग नगरी सिधै $1.5$ ले भाग गरिन्छ।",
        en: "$30.0$ forgets to square $1.5$.",
      },
    },
    explanation: {
      ne: "$\\text{BMI} = \\frac{45}{(1.5)^2} = \\frac{45}{2.25} = \\mathbf{20.0\\text{ kg/m}^2}$, जुन $18.5\\text{–}24.9$ भित्र **सामान्य स्वस्थ तौल** हो।",
      en: "$\\text{BMI} = 45 / 2.25 = \\mathbf{20.0\\text{ kg/m}^2}$, comfortably within the healthy **$18.5\\text{–}24.9$** band.",
    },
  },
  {
    nodeCode: "hpe-01-body-fitness",
    title: "Wave 42 SEE HPE/Pop #3 — Oxygen exchange alveoli in human respiratory system",
    difficulty: 4,
    marks: 1,
    tags: ["see", "hpe", "respiratory-system"],
    ne: "फोक्सोभित्र अक्सिजन र कार्बन डाइअक्साइड ($\\text{O}_2/\\text{CO}_2$) को प्रत्यक्ष विसरण (Gaseous Exchange) हुने सूक्ष्म थैलीदार संरचना कुन हो?",
    en: "In the human lungs, which microscopic air sacs carry out direct $\\text{O}_2/\\text{CO}_2$ gas exchange with blood capillaries?",
    options: [
      optText("a", "श्वासप्रश्वास नली (Trachea)", "Trachea (Windpipe)"),
      optText("b", "स्वरयन्त्र (Larynx)", "Larynx (Voice box)"),
      optText("c", "वायुकोष (Alveoli)", "Alveoli"),
      optText("d", "डायाफ्राम (Diaphragm)", "Diaphragm"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "Trachea ले हावा फोक्सोसम्म पुर्‍याउने मार्ग मात्र दिन्छ, रगतसँग ग्याँस साटासाट गर्दैन।",
        en: "The trachea is a conducting airway, not an exchange membrane.",
      },
      b: { ne: "Larynx ध्वनि उत्पादन गर्ने अङ्ग हो।", en: "The larynx houses vocal cords." },
      d: {
        ne: "Diaphragm श्वास तान्ने/फाल्ने मांसपेशीय पर्दा हो।",
        en: "The diaphragm drives chest volume changes mechanically.",
      },
    },
    explanation: {
      ne: "अति पातलो केशिकाहरूले घेरिएका लाखों **वायुकोष (Alveoli)** ले रगतमा $\\text{O}_2$ पठाई $\\text{CO}_2$ बाहिर निकाल्छन्।",
      en: "Thin-walled **Alveoli** provide huge surface area surrounded by capillaries for diffusion of $\\text{O}_2$ and $\\text{CO}_2$.",
    },
  },
  {
    nodeCode: "hpe-02-nutrition-diseases",
    title: "Wave 42 SEE HPE/Pop #4 — Vitamin D sunlight synthesis and Rickets prevention",
    difficulty: 3,
    marks: 1,
    tags: ["see", "hpe", "nutrition", "vitamins"],
    ne: "बिहानको घामको किरणबाट छालामा कुन भिटामिन बन्छ जसले बालबालिकाको हड्डी कमजोर भई बाङ्गिने रोग **रिकेट्स (Rickets)** बाट जोगाउँछ?",
    en: "Which vitamin is synthesized in human skin upon moderate morning sunlight exposure and prevents **Rickets** in children?",
    options: [
      optText("a", "भिटामिन B1 (Thiamine)", "Vitamin B1 (Thiamine)"),
      optText("b", "भिटामिन K", "Vitamin K"),
      optText("c", "भिटामिन A", "Vitamin A"),
      optText("d", "भिटामिन D (Calciferol)", "Vitamin D (Calciferol)"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "भिटामिन B1 को कमीले स्नायु रोग बेरीबेरी (Beriberi) लाग्छ।",
        en: "Vitamin B1 deficiency causes Beriberi.",
      },
      b: { ne: "भिटामिन K रगत जम्ने प्रक्रियाका लागि आवश्यक हुन्छ।", en: "Vitamin K supports blood coagulation." },
      c: {
        ne: "भिटामिन A को कमीले आँखाको रतन्धो (Night blindness) हुन्छ।",
        en: "Vitamin A deficiency impairs night vision.",
      },
    },
    explanation: {
      ne: "**भिटामिन D** ले आन्द्राबाट क्याल्सियम र फस्फोरस सोस्न मद्दत गरी बालबालिकामा **रिकेट्स** र वयस्कमा अस्टियोम्यालेसिया रोक्छ।",
      en: "**Vitamin D** promotes intestinal calcium absorption, keeping bones strong and preventing **Rickets**.",
    },
  },
  {
    nodeCode: "hpe-02-nutrition-diseases",
    title: "Wave 42 SEE HPE/Pop #5 — Dengue mosquito vector Aedes aegypti",
    difficulty: 2,
    marks: 1,
    tags: ["see", "hpe", "diseases", "dengue"],
    ne: "नेपालमा बर्खायाममा महामारी बन्ने 'डेङ्गी (Dengue)' ज्वरो कुन लामखुट्टेको टोकाइबाट सर्छ?",
    en: "Which mosquito vector transmits the **Dengue** virus during daytime bites?",
    options: [
      optText("a", "एडिस एजिप्टाइ (Aedes aegypti)", "Aedes aegypti mosquito"),
      optText("b", "एनोफिलिस (Anopheles)", "Female Anopheles mosquito"),
      optText("c", "क्युलेक्स (Culex)", "Culex mosquito"),
      optText("d", "बालुवा माखी (Sandfly)", "Sandfly"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "पोथी एनोफिलिस लामखुट्टेले औलो (Malaria) सार्छ, डेङ्गी होइन।",
        en: "Female Anopheles transmits Malaria.",
      },
      c: {
        ne: "क्युलेक्सले हात्तीपाइले (Filariasis) र जापानी इन्सेफलाइटिस सार्छ।",
        en: "Culex transmits Japanese Encephalitis and Filariasis.",
      },
      d: { ne: "बालुवा माखी (Sandfly) ले कालाजार (Leishmaniasis) सार्छ।", en: "Sandflies transmit Kala-azar." },
    },
    explanation: {
      ne: "जमेको सफा पानीमा अण्डा पार्ने कालो–सेतो धर्के **एडिस एजिप्टाइ (Aedes aegypti)** लामखुट्टे डेङ्गी र चिकनगुनियाको वाहक हो।",
      en: "**Aedes aegypti** breeds in clean stagnant household containers and transmits **Dengue** primarily during daytime.",
    },
  },
  {
    nodeCode: "hpe-02-nutrition-diseases",
    title: "Wave 42 SEE HPE/Pop #6 — BCG & Polio immunization schedule importance",
    difficulty: 3,
    marks: 1,
    tags: ["see", "hpe", "immunization"],
    ne: "नवजात शिशुलाई जन्मिने बित्तिकै दिइने **BCG (Bacillus Calmette-Guérin)** खोपले मुख्यतः कुन घातक रोगबाट बचाउँछ?",
    en: "Which infectious disease is primarily targeted by the **BCG** vaccine administered at birth under Nepal's immunization schedule?",
    options: [
      optText("a", "धनुष्टङ्कार (Tetanus)", "Tetanus"),
      optText("b", "क्षयरोग (Tuberculosis)", "Tuberculosis (TB)"),
      optText("c", "दादुरा (Measles)", "Measles"),
      optText("d", "हेपाटाइटिस B", "Hepatitis B"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "धनुष्टङ्कार र भ्यागुते रोगका लागि DPT/Td खोप दिइन्छ।",
        en: "Tetanus is covered by DPT/Pentavalent/Td vaccines.",
      },
      c: {
        ne: "दादुरा–रुबेला (MR) खोप ९ र १५ महिनामा लगाइन्छ।",
        en: "Measles-Rubella (MR) vaccine is given at 9 and 15 months.",
      },
      d: {
        ne: "हेपाटाइटिस B पेन्टाभ्यालेन्ट खोपमार्फत दिइन्छ।",
        en: "Hepatitis B is covered separately in Pentavalent/HepB.",
      },
    },
    explanation: {
      ne: "**BCG खोप** ले शिशुमा गम्भीर प्रकारको **क्षयरोग (TB meningitis र miliary TB)** विरुद्ध रोगप्रतिरोधी क्षमता निर्माण गर्छ।",
      en: "The **BCG** vaccine shields newborns against severe **Tuberculosis**.",
    },
  },
  {
    nodeCode: "hpe-03-first-aid-safety",
    title: "Wave 42 SEE HPE/Pop #7 — Shock casualty positioning and warmth management",
    difficulty: 4,
    marks: 1,
    tags: ["see", "hpe", "first-aid", "shock"],
    ne: "रक्तस्राव वा आघातका कारण बेहोस हुन लागेको 'सक (Shock)' अवस्थाको बिरामीलाई (मेरुदण्ड/टाउकोमा चोट नभए) प्राथमिक उपचारमा कसरी सुताउनुपर्छ?",
    en: "When assisting a casualty showing signs of medical Shock (pale, cold sweat, rapid weak pulse) without head/spine injury, how should they be positioned?",
    options: [
      optText("a", "सिधा उभ्याएर दौडाउनुपर्छ", "Have them stand upright and walk around"),
      optText("b", "तुरुन्तै ठुलो मात्रामा चिसो पानी पिलाउनुपर्छ", "Force them to drink iced water quickly"),
      optText(
        "c",
        "उत्तानो सुताई खुट्टा करिब २०–३० से.मि. माथि उठाउने (Shock Position) र कम्बलले न्यानो राख्ने",
        "Lay them flat with legs elevated ~20–30 cm to aid brain blood flow and keep them warm",
      ),
      optText(
        "d",
        "टाउकोमुनि ३ वटा सिरानी राखेर खुट्टा तल झुन्ड्याउनुपर्छ",
        "Prop head high on three pillows with legs lowered",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "उभ्याउँदा रगत तल खुट्टातिर जम्मा भई मस्तिष्कमा रक्तप्रवाह कम भई बेहोस हुन्छ।",
        en: "Standing pools blood in the legs and worsens cerebral hypoxia.",
      },
      b: {
        ne: "बेहोस उन्मुख बिरामीलाई पानी खुवाउँदा श्वासनलीमा सर्किने (Choking) जोखिम हुन्छ।",
        en: "Giving fluids to a semi-conscious shock casualty risks aspiration.",
      },
      d: {
        ne: "टाउको उच्च पार्दा रक्तचाप झन् घट्छ।",
        en: "Raising the head lowers blood perfusion to the brain.",
      },
    },
    explanation: {
      ne: "**Shock Position** ले खुट्टाबाट मुटु र मस्तिष्कतर्फ रगत फर्काउन सघाउँछ र कम्बलले हाइपोथर्मिया (चिसो) रोक्छ।",
      en: "Elevating legs ~20–30 cm returns venous blood toward vital organs while maintaining body warmth.",
    },
  },
  {
    nodeCode: "hpe-03-first-aid-safety",
    title: "Wave 42 SEE HPE/Pop #8 — Safe clean water disinfection methods at home",
    difficulty: 4,
    marks: 1,
    tags: ["see", "hpe", "community-health", "water-safety"],
    ne: "विपद् वा हैजाको जोखिम हुँदा पिउने पानीलाई सूक्ष्म जीवमुक्त (Disinfection) बनाउन विश्वसनीय घरेलु तथा सामुदायिक विधि कुन हो?",
    en: "Which reliable household/community method effectively disinfects drinking water against cholera and typhoid pathogens?",
    options: [
      optText("a", "कपडाले छानेर मात्र पिउने", "Straining through cotton cloth alone"),
      optText("b", "बाल्टिनमा १० मिनेट थिग्राएर मात्र प्रयोग गर्ने", "Letting sediment settle for 10 minutes alone"),
      optText("c", "पानीमा अलिअलि नुन र कागती मिसाउने", "Mixing table salt and lemon juice"),
      optText(
        "d",
        "भलभली उमाल्ने (Boiling) वा क्लोरिनेसन (Piyush/Chlorine drop) वा SODIS सौर्य विसंक्रमण",
        "Rolling boil, calibrated Chlorination (e.g., Piyush), or SODIS solar disinfection",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "कपडाले हिलो र ठुला कण रोक्छ तर सूक्ष्म ब्याक्टेरिया र भाइरस छिर्छन्।",
        en: "Cloth filtration removes visible silt, not microscopic bacteria/viruses.",
      },
      b: {
        ne: "सादा सेडिमेन्टेसनले रोगजनक कीटाणु मार्दैन।",
        en: "Plain settling does not neutralize microbial pathogens.",
      },
      c: {
        ne: "कागती–नुन पानी विसंक्रमण गर्ने मानक विधि होइन।",
        en: "Salt/lemon does not safely sterilize contaminated water.",
      },
    },
    explanation: {
      ne: "**उमाल्ने (Boiling)**, **क्लोरिन थोपा (Piyush/Chlorination)** र सफा PET बोतलमा घाममा राख्ने **SODIS** ले जलजन्य रोगजनक नष्ट गर्छन्।",
      en: "**Boiling**, **Chlorination**, and **SODIS** reliably destroy bacteria and viruses causing waterborne disease.",
    },
  },
  {
    nodeCode: "hpe-04-sports-yoga",
    title: "Wave 42 SEE HPE/Pop #9 — Kapalbhati & Anulom-Vilom respiratory benefits",
    difficulty: 3,
    marks: 1,
    tags: ["see", "hpe", "yoga", "pranayama"],
    ne: "योग विज्ञानमा **अनुलोम–विलोम (Alternate Nostril Breathing)** प्राणायामको नियमित अभ्यासले मुख्यतः के लाभ पुर्‍याउँछ?",
    en: "Regular practice of **Anulom-Vilom (Alternate Nostril Pranayama)** primarily provides which physiological and mental benefit?",
    options: [
      optText(
        "a",
        "स्नायु प्रणाली सन्तुलन, तनाव न्यूनीकरण र फोक्सोको श्वास क्षमता वृद्धि",
        "Balances the autonomic nervous system, reduces stress, and enhances lung vital capacity",
      ),
      optText("b", "मांसपेशीको तौल एक दिनमै दोब्बर बढाउँछ", "Doubles skeletal muscle weight overnight"),
      optText("c", "रक्तचाप अनियन्त्रित रूपमा अत्यधिक उच्च बनाउँछ", "Causes dangerously high blood pressure spikes"),
      optText("d", "केवल खुट्टाको हड्डी बलियो बनाउँछ", "Strengthens only lower-leg bones"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "प्राणायाम श्वास–प्रश्वास नियमन अभ्यास हो, तौल भारोत्तोलन होइन।",
        en: "Pranayama targets breath control, not muscle hypertrophy.",
      },
      c: {
        ne: "अनुलोम–विलोमले उच्च रक्तचाप घटाउन र शान्त राख्न सघाउँछ।",
        en: "Slow alternate breathing calms sympathetic stress and helps lower high BP.",
      },
      d: {
        ne: "हड्डी भारोत्तोलन र सूर्य नमस्कार/आसनबाट बलियो हुन्छ।",
        en: "Bone density improves with weight-bearing movement, not pranayama alone.",
      },
    },
    explanation: {
      ne: "**अनुलोम–विलोम** ले इडा/पिङ्गला नाडी सन्तुलन गरी अक्सिजन विनिमय, एकाग्रता र मानसिक शान्ति सुधार्छ।",
      en: "**Anulom-Vilom** steadies vagal tone, lowers anxiety, and optimizes alveolar ventilation.",
    },
  },
  {
    nodeCode: "hpe-04-sports-yoga",
    title: "Wave 42 SEE HPE/Pop #10 — Athletics relay baton exchange zone rules",
    difficulty: 4,
    marks: 1,
    tags: ["see", "hpe", "athletics", "track-events"],
    ne: "$4 \\times 100\\text{ m}$ रिले दौडमा प्रत्येक टिमका धावकले **ब्याटन (Baton)** कहाँ हस्तान्तरण गर्नैपर्छ?",
    en: "In a $4 \\times 100\\text{ m}$ track relay race, where must teammates legally pass the **Baton**?",
    options: [
      optText("a", "ट्र्याकको जुनसुकै स्थानमा फ्याँकेर दिन पाइन्छ", "Thrown across to the teammate anywhere on track"),
      optText(
        "b",
        "तोकिएको 'ब्याटन एक्सचेन्ज जोन (Baton Exchange Zone)' भित्र हातबाट हातमा",
        "Hand-to-hand strictly inside the designated Baton Exchange Zone",
      ),
      optText("c", "अन्तिम फिनिस लाइन पार गरिसकेपछि मात्र", "Only after crossing the final finish line"),
      optText("d", "प्रत्येक कुनामा दर्शकबाट साट्न पाइन्छ", "Swapped from spectators at corners"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "ब्याटन फ्याँक्न वा एक्सचेन्ज जोन बाहिर पास गर्न पूर्णतः निषेध छ (Disqualification हुन्छ)।",
        en: "Throwing the baton or passing outside the zone leads to immediate disqualification.",
      },
      c: {
        ne: "चौथो धावकले ब्याटन बोकेर फिनिस लाइन काट्छ; तेस्रोसँगको एक्सचेन्ज ३०० मी. जोनभित्र हुन्छ।",
        en: "Baton passes happen between legs 1-2, 2-3, and 3-4 before the anchor crosses finish.",
      },
      d: { ne: "दर्शक वा बाहिरी सहायता नियमविपरीत हो।", en: "External assistance is illegal." },
    },
    explanation: {
      ne: "विश्व एथलेटिक्स नियम अनुसार रिलेमा **Baton Exchange Zone** (३० मिटर मानक) भित्रै ब्याटन हातैबाट हस्तान्तरण गरिनुपर्छ।",
      en: "Track rules mandate hand-to-hand transfer of the **Baton** strictly inside the **Exchange Zone**.",
    },
  },

  // ── Population Education (11–20: c,d,a,b,c,d,a,b,c,d) ───────────────────────────────────
  {
    nodeCode: "pop-01-demography-indicators",
    title: "Wave 42 SEE HPE/Pop #11 — Doubling time Rule of 70 with 3.5% annual growth",
    difficulty: 2,
    marks: 1,
    tags: ["see", "population", "demography", "rule-of-70"],
    ne: "यदि कुनै क्षेत्रको वार्षिक जनसङ्ख्या वृद्धिदर **$3.5\\%$** छ भने Rule of 70 अनुसार उक्त जनसङ्ख्या कति वर्षमा दोब्बर हुन्छ?",
    en: "If a region's annual population growth rate is **$3.5\\%$**, how many years will it take to double under the Rule of 70?",
    options: [
      optText("a", "$35$ वर्ष", "$35$ years"),
      optText("b", "$14$ वर्ष", "$14$ years"),
      optText("c", "$20$ वर्ष", "$20$ years"),
      optText("d", "$70$ वर्ष", "$70$ years"),
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "$35$ वर्ष त $2\\%$ वृद्धिदरमा आउने मान हो।", en: "$35$ years corresponds to $2\\%$ growth." },
      b: { ne: "$70 / 3.5 = 20$ हुन्छ, १४ होइन।", en: "$70 / 3.5 = 20$, not $14$." },
      d: { ne: "$70$ वर्ष $1\\%$ वृद्धिदर हुँदा मात्र आउँछ।", en: "$70$ years corresponds to $1\\%$ growth." },
    },
    explanation: {
      ne: "$T_d = \\frac{70}{3.5} = \\frac{700}{35} = \\mathbf{20}$ वर्ष।",
      en: "Doubling time $T_d = 70 / 3.5 = \\mathbf{20\\text{ years}}$.",
    },
  },
  {
    nodeCode: "pop-01-demography-indicators",
    title: "Wave 42 SEE HPE/Pop #12 — Dependency Ratio active 15–59 cohort denominator",
    difficulty: 3,
    marks: 1,
    tags: ["see", "population", "demography", "dependency-ratio"],
    ne: "कुल आश्रित अनुपात (Total Dependency Ratio) निकाल्दा हर (Denominator) मा कुन उमेर समूहको सक्रिय जनसङ्ख्या राखिन्छ?",
    en: "When calculating the Total Demographic Dependency Ratio, which working-age cohort forms the denominator?",
    options: [
      optText("a", "$0\\text{–}14$ वर्षको बाल जनसङ्ख्या", "Child population ($0\\text{–}14$ years)"),
      optText("b", "$60$ वर्षमाथिको ज्येष्ठ जनसङ्ख्या", "Elderly population ($60+$ years)"),
      optText("c", "केवल कुल जनसङ्ख्या", "Total aggregate population"),
      optText(
        "d",
        "$15\\text{–}59$ वर्षको आर्थिक रूपले सक्रिय जनसङ्ख्या",
        "Economically active working population ($15\\text{–}59$ years)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$0\\text{–}14$ वर्ष र $60+$ वर्ष अंश (Numerator) मा आश्रित समूहका रूपमा जोडिन्छन्।",
        en: "$0\\text{–}14$ and $60+$ together form the numerator of dependents.",
      },
      b: { ne: "$60+$ वर्ष ज्येष्ठ आश्रित अंश हो।", en: "$60+$ is the aged dependency numerator component." },
      c: {
        ne: "हरमा आश्रित नपर्ने सक्रिय $15\\text{–}59$ वर्ग मात्र राखिन्छ।",
        en: "Only the productive $15\\text{–}59$ bracket goes in the denominator.",
      },
    },
    explanation: {
      ne: "$\\text{Dependency Ratio} = \\frac{P_{0\\text{–}14} + P_{60+}}{P_{15\\text{–}59}} \\times 100$, जहाँ **$15\\text{–}59$ वर्ष** हर हुन्छ।",
      en: "$\\text{DR} = \\frac{P_{0\\text{–}14} + P_{60+}}{P_{15\\text{–}59}} \\times 100$, dividing dependents by the **$15\\text{–}59$** working cohort.",
    },
  },
  {
    nodeCode: "pop-01-demography-indicators",
    title: "Wave 42 SEE HPE/Pop #13 — Crude Birth Rate numerical per 1,000",
    difficulty: 4,
    marks: 1,
    tags: ["see", "population", "demography", "cbr"],
    ne: "कुनै गाउँपालिकाको मध्य–वर्षीय जनसङ्ख्या $50,000$ र सोही वर्ष जीवित जन्म सङ्ख्या $1,250$ छ भने अशोधित जन्मदर (CBR) प्रति हजार कति हुन्छ?",
    en: "A rural municipality has a mid-year population of $50,000$ and recorded $1,250$ live births in one year. Compute its Crude Birth Rate (CBR).",
    options: [
      optText("a", "$25$ प्रति हजार", "$25$ per $1,000$"),
      optText("b", "$2.5$ प्रति हजार", "$2.5$ per $1,000$"),
      optText("c", "$40$ प्रति हजार", "$40$ per $1,000$"),
      optText("d", "$12.5$ प्रति हजार", "$12.5$ per $1,000$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$2.5$ प्रतिशत दर हो, सूत्रमा $\\times 1,000$ गर्दा २५ आउँछ।",
        en: "$2.5$ is percent; CBR is expressed per $1,000$ ($25$).",
      },
      c: {
        ne: "५०,००० लाई १,२५० ले उल्टो भाग गर्दा ४० आउँछ।",
        en: "$40$ divides population by births upside down.",
      },
      d: { ne: "$(1250/50000) \\times 1000 = 25$ हुन्छ, १२.५ होइन।", en: "$1,250 / 50 = 25$, not $12.5$." },
    },
    explanation: {
      ne: "$\\text{CBR} = \\frac{1,250}{50,000} \\times 1,000 = \\frac{1,250}{50} = \\mathbf{25}$ प्रति हजार।",
      en: "$\\text{CBR} = (1,250 / 50,000) \\times 1,000 = \\mathbf{25}$ live births per $1,000$.",
    },
  },
  {
    nodeCode: "pop-02-population-environment",
    title: "Wave 42 SEE HPE/Pop #14 — Ex-situ vs In-situ biodiversity examples",
    difficulty: 3,
    marks: 1,
    tags: ["see", "population", "environment", "biodiversity"],
    ne: "जैविक विविधता संरक्षणमा चिडियाखाना (Zoo), वनस्पति उद्यान र बीउ बैंक (Seed Bank) कुन विधि अन्तर्गत पर्दछन्?",
    en: "Under which biodiversity conservation strategy do Zoological Gardens, Botanical Gardens, and Cryogenic Seed Banks fall?",
    options: [
      optText("a", "स्व–स्थाने संरक्षण (In-situ Conservation)", "In-situ Conservation"),
      optText("b", "पर–स्थाने संरक्षण (Ex-situ Conservation)", "Ex-situ Conservation"),
      optText("c", "अनियन्त्रित वन फँडानी", "Unregulated deforestation"),
      optText("d", "रासायनिक कीटनाशक छर्ने विधि", "Synthetic pesticide spraying"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "प्राकृतिक वासस्थान (निकुञ्ज, आरक्ष) भित्रको संरक्षण मात्र In-situ हो।",
        en: "Protected wild habitats like National Parks are In-situ.",
      },
      c: { ne: "फँडानी जैविक विनाशको कारण हो, संरक्षण होइन।", en: "Deforestation destroys biodiversity." },
      d: {
        ne: "कीटनाशकले सूक्ष्म जीव र परागसेचक (Pollinators) नाश गर्छ।",
        en: "Pesticides harm pollinators and soil life.",
      },
    },
    explanation: {
      ne: "सङ्कटापन्न प्रजातिलाई प्राकृतिक वासस्थान बाहिर सुरक्षित कृत्रिम वा विशेष केन्द्रमा जोगाउनु **पर–स्थाने संरक्षण (Ex-situ Conservation)** हो।",
      en: "Safeguarding threatened species outside wild ecosystems in zoos, gardens, or gene banks is **Ex-situ Conservation**.",
    },
  },
  {
    nodeCode: "pop-02-population-environment",
    title: "Wave 42 SEE HPE/Pop #15 — Carrying Capacity exceedance consequences",
    difficulty: 2,
    marks: 1,
    tags: ["see", "population", "environment", "carrying-capacity"],
    ne: "कुनै पारिस्थितिक प्रणालीको 'वहन क्षमता (Carrying Capacity)' भन्दा जनसङ्ख्या चाप अत्यधिक बढी हुँदा के असर देखा पर्छ?",
    en: "What happens when a settlement's population exceeds its surrounding ecosystem's Carrying Capacity?",
    options: [
      optText(
        "a",
        "प्राकृतिक स्रोत स्वतः दोब्बर भई प्रदूषण शून्य हुन्छ",
        "Natural resources double automatically and pollution vanishes",
      ),
      optText(
        "b",
        "जङ्गल र भूमिगत पानी कहिल्यै घट्दैनन्",
        "Forests and groundwater tables remain untouched forever",
      ),
      optText(
        "c",
        "अति–दोहन, भूमिगत जलस्तर गिरावट, फोहोर/प्रदूषण र खाद्य असुरक्षा बढ्छ",
        "Resource depletion, falling water tables, pollution spikes, and food insecurity emerge",
      ),
      optText("d", "भूक्षय र पहिरो पूर्ण रूपमा रोकिन्छ", "Erosion and landslides stop completely"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "प्रकृतिको पुनर्भरण सीमा नाघ्दा ह्रास र प्रदूषण तीव्र हुन्छ।",
        en: "Overshooting capacity accelerates depletion and pollution.",
      },
      b: {
        ne: "काठमाडौँजस्ता सहरमा अति–जनघनत्वले भूमिगत पानी र हावा दुवै प्रभावित पारेको छ।",
        en: "Dense urban demand strains aquifers and forests heavily.",
      },
      d: { ne: "वन फँडानी र भिरालो अतिक्रमणले भूक्षय अझ बढाउँछ।", en: "Encroachment worsens erosion." },
    },
    explanation: {
      ne: "**Carrying Capacity** नाघ्दा पानी, ऊर्जा, उर्वर भूमि र फोहोर प्रशोधन प्रणालीमा असन्तुलन पैदा हुन्छ।",
      en: "Exceeding ecological **Carrying Capacity** degrades water aquifers, soil fertility, and waste absorption.",
    },
  },
  {
    nodeCode: "pop-03-reproductive-health",
    title: "Wave 42 SEE HPE/Pop #16 — Safe Motherhood iron-folic and ANC goal",
    difficulty: 3,
    marks: 1,
    tags: ["see", "population", "reproductive-health"],
    ne: "सुरक्षित मातृत्व (Safe Motherhood) प्रवर्द्धनमा गर्भवती महिलालाई नियमित **आइरन र फोलिक एसिड** चक्की दिइनुको मुख्य कारण के हो?",
    en: "Why are regular **Iron and Folic Acid** tablets provided to pregnant mothers in Safe Motherhood programs?",
    options: [
      optText("a", "गर्भधारण समय घटाएर ५ महिना बनाउन", "To shorten gestation to 5 months"),
      optText("b", "प्रसूतिमा सिधै शल्यक्रिया अनिवार्य गराउन", "To require surgical delivery in all cases"),
      optText("c", "गर्भवती जाँच कहिल्यै जान नपर्ने बनाउन", "To avoid clinical checkups completely"),
      optText(
        "d",
        "रक्तअल्पता (Anemia) रोकथाम गरी मातृ र नवजात शिशुको स्वास्थ्य सुरक्षित राख्न",
        "To prevent maternal anemia and protect both maternal and fetal health",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "सामान्य पूर्ण गर्भावधि करिब ९ महिना (४० हप्ता) रहन्छ।",
        en: "Full-term gestation remains ~40 weeks.",
      },
      b: {
        ne: "सन्तुलित पोषणले जटिलता घटाई सामान्य सुरक्षित प्रसूतिमा सघाउँछ।",
        en: "Adequate nutrition lowers obstetric risk.",
      },
      c: {
        ne: "नियमित गर्भवती जाँच (ANC) अत्यावश्यक हुन्छ।",
        en: "Routine ANC checkups remain vital throughout pregnancy.",
      },
    },
    explanation: {
      ne: "**आइरन–फोलिक एसिड**, नियमित **ANC जाँच** र दक्ष प्रसूतिकर्मीको सेवा **सुरक्षित मातृत्व** का आधारस्तम्भ हुन्।",
      en: "**Iron-Folic Acid** prevents maternal anemia and fetal neural-tube defects alongside regular **ANC** visits.",
    },
  },
  {
    nodeCode: "pop-03-reproductive-health",
    title: "Wave 42 SEE HPE/Pop #17 — HIV/AIDS transmission truth vs myths",
    difficulty: 4,
    marks: 1,
    tags: ["see", "population", "reproductive-health", "hiv"],
    ne: "HIV/AIDS सर्ने माध्यमबारे कुन वैज्ञानिक तथ्य सही हो?",
    en: "Which scientific statement accurately identifies **HIV** transmission vs everyday myth?",
    options: [
      optText(
        "a",
        "असुरक्षित यौन सम्पर्क, सङ्क्रमित रगत/सुई र सङ्क्रमित आमाबाट शिशुमा मात्र सर्छ; हात मिलाउँदा वा सँगै खाँदा सर्दैन",
        "Transmits via unprotected sex, infected blood/needles, or mother-to-child—never via handshakes or sharing meals",
      ),
      optText(
        "b",
        "लामखुट्टेको टोकाइ र एउटै कक्षामा बस्दा सजिलै सर्छ",
        "Spreads easily via mosquito bites and sitting in the same classroom",
      ),
      optText(
        "c",
        "संक्रमित व्यक्तिसँग फोनमा बोल्दा र किताब साट्दा सर्छ",
        "Spreads through sharing textbooks or speaking on the phone",
      ),
      optText("d", "खोक्दा र हाच्छिउँ गर्दा हावाबाट सर्छ", "Airborne transmission via coughing or sneezing"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "HIV लामखुट्टे वा सामान्य सामाजिक स्पर्शबाट कहिल्यै सर्दैन।",
        en: "HIV does not survive or replicate in mosquitoes nor pass through casual touch.",
      },
      c: { ne: "दैनिक सरसामान बाँड्दा HIV सर्दैन।", en: "Everyday social contact poses zero risk." },
      d: { ne: "यो क्षयरोग वा रुघाखोकीजस्तो हावाजन्य (Airborne) रोग होइन।", en: "HIV is not airborne." },
    },
    explanation: {
      ne: "HIV रगत/शारीरिक तरल पदार्थ (असुरक्षित सम्पर्क, साझा सुई, अप्रमाणित रगत, आमा–शिशु) बाट मात्र सर्छ; सामाजिक सद्भाव र भेदभावमुक्त व्यवहार आवश्यक छ।",
      en: "HIV passes strictly via specific blood/bodily fluid routes—casual social interaction is 100% safe.",
    },
  },
  {
    nodeCode: "pop-04-population-management",
    title: "Wave 42 SEE HPE/Pop #18 — Direct vs Indirect population control measures",
    difficulty: 4,
    marks: 1,
    tags: ["see", "population", "population-management"],
    ne: "तलका मध्ये कुन–कुन जनसङ्ख्या व्यवस्थापनका **प्रत्यक्ष उपाय (Direct Measures)** हुन्?",
    en: "Which set lists solely **Direct Measures** of population management?",
    options: [
      optText(
        "a",
        "महिला शिक्षा, सडक निर्माण र पञ्चवर्षीय योजना",
        "Girls' schooling, highway construction, and five-year plans",
      ),
      optText(
        "b",
        "परिवार नियोजनका साधन, कानुनी विवाह उमेर पालना र सन्तुलित बसाइँसराइ नीति",
        "Contraceptive family planning, legal marriage age enforcement, and balanced migration policy",
      ),
      optText("c", "औद्योगिक क्रान्ति र बिजुली निर्यात मात्र", "Industrialization and electricity export alone"),
      optText("d", "कृषि यान्त्रिकीकरण र बैङ्किङ सेवा", "Farm mechanization and banking alone"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "शिक्षा र सामाजिक विकास प्रत्यक्ष नभई **अप्रत्यक्ष उपाय (Indirect)** हुन्।",
        en: "Education and infrastructure work indirectly.",
      },
      c: {
        ne: "विद्युत् निर्यात जनसङ्ख्या नियन्त्रणको प्रत्यक्ष उपाय होइन।",
        en: "Power exports are macroeconomic, not direct demographic interventions.",
      },
      d: {
        ne: "बैङ्किङ र यान्त्रिकीकरण अप्रत्यक्ष/आर्थिक कारक हुन्।",
        en: "Banking is indirect socioeconomic development.",
      },
    },
    explanation: {
      ne: "**प्रत्यक्ष उपाय** ले सीधा जन्मदर, विवाह उमेर र बसाइँसराइ प्रवाहमा तत्काल असर पार्छन्; शिक्षा र रोजगारी **अप्रत्यक्ष उपाय** हुन्।",
      en: "**Direct measures** (family planning, legal marriage age, migration rules) regulate fertility/movement directly, whereas education/jobs act indirectly.",
    },
  },
  {
    nodeCode: "pop-04-population-management",
    title: "Wave 42 SEE HPE/Pop #19 — Quality of Life core pillars",
    difficulty: 3,
    marks: 1,
    tags: ["see", "population", "quality-of-life"],
    ne: "सानो र सुखी परिवारको अवधारणासँग जोडिएको **गुणस्तरीय जीवन (Quality of Life)** का मुख्य आधारभूत तत्वहरू कुन–कुन हुन्?",
    en: "Which essential elements collectively determine a family's **Quality of Life**?",
    options: [
      optText("a", "केवल महँगो गाडी र सुनका गहना", "Solely luxury cars and gold ornaments"),
      optText("b", "अत्यधिक सन्तान सङ्ख्या मात्र", "Solely having a large number of children"),
      optText(
        "c",
        "पौष्टिक आहार, गुणस्तरीय शिक्षा, स्वच्छ स्वास्थ्य/पानी, सुरक्षित आवास र लैङ्गिक समानता",
        "Nutritious food, quality education, healthcare/clean water, safe shelter, and gender dignity",
      ),
      optText("d", "अनियन्त्रित ऋण र दिखावटी खर्च", "High debt and ostentatious spending"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "केवल विलासितापूर्ण वस्तुले स्वास्थ्य, शिक्षा र पारिवारिक शान्ति दिँदैन।",
        en: "Luxury status goods alone do not equate to well-being.",
      },
      b: {
        ne: "स्रोतभन्दा बढी सन्तान हुँदा पोषण र शिक्षा विभाजित भई गुणस्तर घट्न सक्छ।",
        en: "Large family size beyond resources strains health and schooling.",
      },
      d: { ne: "ऋण र फजुल खर्चले आर्थिक सुरक्षा बिगार्छ।", en: "Unchecked debt harms household security." },
    },
    explanation: {
      ne: "भौतिक सुरक्षा (**खाना, आवास, स्वास्थ्य, शिक्षा**) र मानवीय मूल्य (**आत्मसम्मान, लैङ्गिक समानता**) मिल्दा मात्र **गुणस्तरीय जीवन** बन्छ।",
      en: "**Quality of Life** integrates nutritious food, education, healthcare, safe housing, income security, and mutual dignity.",
    },
  },
  {
    nodeCode: "pop-04-population-management",
    title: "Wave 42 SEE HPE/Pop #20 — Pull Factor example for urban Kathmandu/Pokhara",
    difficulty: 4,
    marks: 1,
    tags: ["see", "population", "migration"],
    ne: "काठमाडौँ, पोखरा र बुटवलजस्ता सहरहरूमा उच्च शिक्षा, आधुनिक अस्पताल र रोजगारी अवसर उपलब्ध हुनु बसाइँसराइको कुन तत्व हो?",
    en: "Availability of universities, specialized hospitals, and diverse jobs in cities like Kathmandu and Pokhara acts as which migration factor?",
    options: [
      optText("a", "धकेल्ने तत्व (Push Factor)", "Push Factor"),
      optText("b", "शिशु मृत्युदर (IMR)", "Infant Mortality Rate (IMR)"),
      optText("c", "कुल प्रजनन दर (TFR)", "Total Fertility Rate (TFR)"),
      optText("d", "तान्ने तत्व (Pull Factor)", "Pull Factor"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "बेरोजगारी र पहिरोले गाउँ छोड्न बाध्य पार्नु Push Factor हो; सहरका आकर्षण त Pull Factor हुन्।",
        en: "Hardships pushing people away from villages are Push factors; destination opportunities are Pull factors.",
      },
      b: { ne: "IMR शिशु मृत्युदर सूचक हो।", en: "IMR measures infant deaths." },
      c: { ne: "TFR औसत जन्मदर सूचक हो।", en: "TFR measures average births per woman." },
    },
    explanation: {
      ne: "गन्तव्य स्थानका सकारात्मक आकर्षणहरू (अस्पताल, विश्वविद्यालय, रोजगारी, सुरक्षा) **तान्ने तत्व (Pull Factors)** हुन्।",
      en: "Positive opportunities drawing migrants toward cities constitute **Pull Factors**.",
    },
  },
];

/**
 * Wave 42 Part B: Primary Basic School Bank (16 bilingual MCQs).
 * Distribution: 4 Math, 4 Science, 4 English, 4 Nepali/Social | 5 Easy, 7 Medium, 4 Hard | exact 4a / 4b / 4c / 4d.
 */
export const WAVE42_PRIMARY_QUESTIONS: BankQuestionSpec[] = [
  // 1-4 (a,b,c,d | diffs 1,2,3,4)
  {
    nodeCode: "pri-math-core",
    title: "Wave 42 Primary #1 — Place value of 7 in 47,825",
    difficulty: 1,
    marks: 1,
    tags: ["primary", "math", "place-value"],
    ne: "सङ्ख्या $47,825$ मा अङ्क $7$ को स्थानीय मान (Place Value) कति हुन्छ?",
    en: "What is the place value of the digit $7$ in $47,825$?",
    options: [
      optText("a", "$7,000$ (सात हजार)", "$7,000$ (Seven thousand)"),
      optText("b", "$700$ (सात सय)", "$700$"),
      optText("c", "$70$", "$70$"),
      optText("d", "$7$", "$7$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "८ सयको स्थानमा छ ($800$), ७ हजारको स्थानमा छ।",
        en: "$8$ is in the hundreds place; $7$ is in the thousands place.",
      },
      c: { ne: "दशको स्थानमा २ ($20$) छ।", en: "$2$ occupies the tens place." },
      d: {
        ne: "$7$ अङ्कको अङ्कित मान (Face Value) मात्र हो, स्थानीय मान होइन।",
        en: "$7$ is the face value, not place value.",
      },
    },
    explanation: {
      ne: "दायाँबाट एकाइ (5), दश (2), सय (8), **हजार (7)** भएकोले $7 \\times 1000 = \\mathbf{7,000}$ हुन्छ।",
      en: "The digit $7$ sits in the thousands column: $7 \\times 1000 = \\mathbf{7,000}$.",
    },
  },
  {
    nodeCode: "pri-math-core",
    title: "Wave 42 Primary #2 — Adding like fractions 2/7 + 3/7",
    difficulty: 2,
    marks: 1,
    tags: ["primary", "math", "fractions"],
    ne: "जोड़ निकाल्नुहोस्: $\\frac{2}{7} + \\frac{3}{7} = ?$",
    en: "Add the like fractions: $\\frac{2}{7} + \\frac{3}{7} = ?$",
    options: [
      optText("a", "$\\frac{5}{14}$", "$\\frac{5}{14}$"),
      optText("b", "$\\frac{5}{7}$", "$\\frac{5}{7}$"),
      optText("c", "$\\frac{6}{7}$", "$\\frac{6}{7}$"),
      optText("d", "$\\frac{1}{7}$", "$\\frac{1}{7}$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "समान हर $7$ राख्दा हरहरू आपसमा जोडिँदैनन् ($7+7=14$ गलत)।",
        en: "Keep the common denominator $7$; do not add $7 + 7$.",
      },
      c: { ne: "$2 + 3 = 5$ हुन्छ, ६ होइन।", en: "$2 + 3 = 5$, not $6$." },
      d: { ne: "यहाँ जोड्नुपर्ने छ, घटाउने होइन।", en: "We add numerators ($2+3$), not subtract." },
    },
    explanation: {
      ne: "हर समान हुँदा अंश मात्र जोडिन्छ: $\\frac{2+3}{7} = \\mathbf{\\frac{5}{7}}$।",
      en: "With equal denominators, add numerators only: $\\frac{2+3}{7} = \\mathbf{\\frac{5}{7}}$.",
    },
  },
  {
    nodeCode: "pri-math-core",
    title: "Wave 42 Primary #3 — Perimeter of rectangular playground",
    difficulty: 3,
    marks: 1,
    tags: ["primary", "math", "perimeter"],
    ne: "एउटा आयताकार खेल मैदानको लम्बाइ $15\\text{ m}$ र चौडाइ $10\\text{ m}$ भए चारैतिरको परिमिति (Perimeter) कति हुन्छ?",
    en: "A rectangular playground is $15\\text{ m}$ long and $10\\text{ m}$ wide. Find its perimeter.",
    options: [
      optText("a", "$25\\text{ m}$", "$25\\text{ m}$"),
      optText("b", "$150\\text{ m}$", "$150\\text{ m}$"),
      optText("c", "$50\\text{ m}$", "$50\\text{ m}$"),
      optText("d", "$30\\text{ m}$", "$30\\text{ m}$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$25\\text{ m}$ केवल लम्बाइ र चौडाइ एकपटक जोड्दा आउँछ; आयतमा चारै भुजा गनिन्छ।",
        en: "$25\\text{ m}$ counts only two sides instead of all four.",
      },
      b: {
        ne: "$150\\text{ m}^2$ त क्षेत्रफल (Area) हो, परिमिति होइन।",
        en: "$150$ is the Area ($15 \\times 10$), not the perimeter.",
      },
      d: {
        ne: "$2(15 + 10) = 50\\text{ m}$ हुन्छ, ३० होइन।",
        en: "$2(15 + 10) = 50\\text{ m}$, not $30\\text{ m}$.",
      },
    },
    explanation: {
      ne: "परिमिति $P = 2(l + b) = 2(15 + 10) = 2 \\times 25 = \\mathbf{50\\text{ m}}$।",
      en: "Perimeter $= 2(15 + 10) = \\mathbf{50\\text{ m}}$.",
    },
  },
  {
    nodeCode: "pri-math-core",
    title: "Wave 42 Primary #4 — Nepali Rupee note shopping change calculation",
    difficulty: 4,
    marks: 1,
    tags: ["primary", "math", "money"],
    ne: "आशाले पसलमा रु. ५०० को नोट दिएर रु. १२५ को कापी र रु. ७५ को कलम किनिन् भने पसलेबाट कति रुपैयाँ फिर्ता पाउँछिन्?",
    en: "Asha buys a notebook for Rs. 125 and a pen for Rs. 75, handing over a Rs. 500 note. How much change should she receive?",
    options: [
      optText("a", "रु. २००", "Rs. 200"),
      optText("b", "रु. २५०", "Rs. 250"),
      optText("c", "रु. ३२५", "Rs. 325"),
      optText("d", "रु. ३००", "Rs. 300"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "रु. २०० त कुल किनेको सामानको खर्च ($125 + 75$) मात्र हो।",
        en: "Rs. 200 is the total bill, not the change returned.",
      },
      b: { ne: "$500 - 200 = 300$ फिर्ता हुन्छ, २५० होइन।", en: "$500 - 200 = 300$, not $250$." },
      c: { ne: "कलमको रु. ७५ घटाउन छुटेको छ।", en: "Rs. 325 forgets to subtract the Rs. 75 pen." },
    },
    explanation: {
      ne: "कुल खर्च $= 125 + 75 = रु.\\ 200$; फिर्ता रकम $= 500 - 200 = \\mathbf{रु.\\ 300}$।",
      en: "Total spent $= 125 + 75 = \\text{Rs. } 200$; change $= 500 - 200 = \\mathbf{\\text{Rs. } 300}$.",
    },
  },

  // 5-8 (b,c,d,a | diffs 2,3,3,4)
  {
    nodeCode: "pri-science-core",
    title: "Wave 42 Primary #5 — Leaf photosynthesis chlorophyll green pigment",
    difficulty: 2,
    marks: 1,
    tags: ["primary", "science", "plants"],
    ne: "बिरुवाका पातमा पाइने कुन हरियो रङ्गक (Pigment) ले सूर्यको प्रकाश सोसेर खाना बनाउने प्रक्रिया (Photosynthesis) पूरा गर्छ?",
    en: "Which green pigment inside plant leaves captures sunlight to carry out Photosynthesis?",
    options: [
      optText("a", "हेमोग्लोबिन", "Hemoglobin"),
      optText("b", "क्लोरोफिल (हरितकण / Chlorophyll)", "Chlorophyll"),
      optText("c", "क्याल्सियम", "Calcium"),
      optText("d", "फलाम", "Iron mineral"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "हेमोग्लोबिन रगतमा रातो रङ्ग र अक्सिजन बोक्ने पदार्थ हो।",
        en: "Hemoglobin is the red protein in blood.",
      },
      c: { ne: "क्याल्सियम हड्डी र दाँत बलियो बनाउने खनिज हो।", en: "Calcium strengthens bones and teeth." },
      d: { ne: "फलाम रगत बन्न चाहिने खनिज हो, हरियो पातको रङ्गक होइन।", en: "Iron is a blood mineral." },
    },
    explanation: {
      ne: "**क्लोरोफिल (Chlorophyll)** ले पातलाई हरियो बनाउँछ र सूर्यको प्रकाशमा पानी तथा $\\text{CO}_2$ बाट ग्लुकोज बनाउँछ।",
      en: "**Chlorophyll** gives leaves their green color and absorbs solar energy for food synthesis.",
    },
  },
  {
    nodeCode: "pri-science-core",
    title: "Wave 42 Primary #6 — Water cycle evaporation to condensation",
    difficulty: 3,
    marks: 1,
    tags: ["primary", "science", "water-cycle"],
    ne: "सूर्यको तापले नदी/सागरको पानी बाफ भई आकाशमा चिसिएर बादल बन्ने प्रक्रियालाई के भनिन्छ?",
    en: "In the water cycle, what process turns rising warm water vapor into tiny cloud droplets high in the cool sky?",
    options: [
      optText("a", "उमाल्ने (Boiling)", "Boiling"),
      optText("b", "थिग्राउने (Sedimentation)", "Sedimentation"),
      optText("c", "सङ्घनन (Condensation)", "Condensation"),
      optText("d", "पग्लने (Melting)", "Melting"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "उमाल्ने क्रिया तीव्र तताउँदा मात्र हुन्छ, बादल बन्दा बाफ चिसिन्छ।",
        en: "Boiling occurs upon intense heating, whereas clouds form by cooling.",
      },
      b: {
        ne: "थिग्राउने माटो वा बालुवा तल बसाउने विधि हो।",
        en: "Sedimentation settles heavy particles in water.",
      },
      d: { ne: "पग्लनु भनेको ठोस बरफ तरल पानी बन्नु हो।", en: "Melting turns solid ice to liquid." },
    },
    explanation: {
      ne: "बाफ माथि चिसिएर पुनः ससाना पानीका थोपा/बादल बन्नुलाई **सङ्घनन (Condensation)** भनिन्छ।",
      en: "Cooling water vapor into liquid cloud droplets is **Condensation**.",
    },
  },
  {
    nodeCode: "pri-science-core",
    title: "Wave 42 Primary #7 — Simple machine wheel-barrow Class 2 lever",
    difficulty: 3,
    marks: 1,
    tags: ["primary", "science", "simple-machines"],
    ne: "भारी वस्तु बोक्ने ह्विलब्यारो (Wheelbarrow — एकपाङ्ग्रे गाडा) वा सुपारी काट्ने सरोता (Nutcracker) मा कुन भाग बीचमा रहन्छ?",
    en: "In a wheelbarrow or nutcracker (Second-Class Lever), which element lies in the middle between the other two?",
    options: [
      optText("a", "केवल बल (Effort)", "Effort"),
      optText("b", "केवल आलम्ब (Fulcrum)", "Fulcrum"),
      optText("c", "कुनै भाग हुँदैन", "None"),
      optText("d", "भार / बोझ (Load)", "Load"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "बल (Effort) बीचमा भएको त तेस्रो वर्गको उत्तोलक (जस्तै चिम्टा) हो।",
        en: "Effort in the middle defines a Class 3 lever (tongs).",
      },
      b: {
        ne: "आलम्ब (Fulcrum) बीचमा भएको त प्रथम वर्गको उत्तोलक (जस्तै कैँची, सि–स) हो।",
        en: "Fulcrum in the middle defines a Class 1 lever (scissors).",
      },
      c: {
        ne: "उत्तोलकमा आलम्ब, भार र बल तीनै अङ्ग हुन्छन्।",
        en: "Every lever features Fulcrum, Load, and Effort.",
      },
    },
    explanation: {
      ne: "दोस्रो वर्गको उत्तोलक (ह्विलब्यारो) मा अगाडि पाङ्ग्रा (Fulcrum), **बीचमा भार (Load)** र पछाडि ह्यान्डलमा बल (Effort) हुन्छ।",
      en: "In Class 2 levers, the **Load** sits between the Fulcrum (wheel) and Effort (handles).",
    },
  },
  {
    nodeCode: "pri-science-core",
    title: "Wave 42 Primary #8 — Solid, liquid & gas molecular spacing",
    difficulty: 4,
    marks: 1,
    tags: ["primary", "science", "matter"],
    ne: "कुन पदार्थको अवस्थाको निश्चित आयतन (Fixed Volume) हुन्छ तर निश्चित आकार (Fixed Shape) नभई राखिएको भाँडाकै आकार लिन्छ?",
    en: "Which state of matter has a definite volume but takes the shape of whichever container holds it?",
    options: [
      optText("a", "तरल पदार्थ (Liquid — जस्तै पानी, दुध)", "Liquid (e.g., water, milk)"),
      optText("b", "ठोस पदार्थ (Solid — जस्तै ढुङ्गा)", "Solid (e.g., stone)"),
      optText("c", "ग्याँस पदार्थ (Gas — जस्तै अक्सिजन)", "Gas (e.g., oxygen)"),
      optText("d", "प्लाज्मा मात्र", "Plasma only"),
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "ठोसको आयतन र आकार दुवै निश्चित हुन्छन्।", en: "Solids retain both fixed shape and fixed volume." },
      c: {
        ne: "ग्याँसको न निश्चित आकार हुन्छ, न त निश्चित आयतन नै।",
        en: "Gases expand to alter both shape and volume.",
      },
      d: {
        ne: "साधारण भाँडामा तरल पानीले नै निश्चित आयतनसहित भाँडाको आकार लिन्छ।",
        en: "Liquid is the classic state with fixed volume and flexible shape.",
      },
    },
    explanation: {
      ne: "**तरल (Liquid)** कणहरू एकअर्कामाथि चिप्लन सक्ने हुनाले भाँडाको आकार लिन्छ तर आयतन स्थिर रहन्छ।",
      en: "**Liquids** flow to match any container shape while keeping fixed volume.",
    },
  },

  // 9-12 (c,d,a,b | diffs 2,3,3,4)
  {
    nodeCode: "pri-english-core",
    title: "Wave 42 Primary #9 — Irregular plural noun ('children' & 'teeth')",
    difficulty: 2,
    marks: 1,
    tags: ["primary", "english", "nouns"],
    ne: "निम्न शब्दहरूमध्ये **'Child'** र **'Tooth'** का शुद्ध बहुवचन (Plural) रूप कुन जोडी हो?",
    en: "Choose the correct irregular plural forms of **Child** and **Tooth**:",
    options: [
      optText("a", "`childs` and `tooths`", "`childs` and `tooths`"),
      optText("b", "`childrens` and `teeths`", "`childrens` and `teeths`"),
      optText("c", "`children` and `teeth`", "`children` and `teeth`"),
      optText("d", "`child` and `tooth`", "`child` and `tooth`"),
    ],
    correct: "c",
    whyWrong: {
      a: { ne: "यी अनियमित संज्ञा भएकाले पछाडि `-s` थपिँदैन।", en: "Irregular nouns do not add `-s`." },
      b: {
        ne: "`children` र `teeth` आफैँ बहुवचन हुन्, फेरि `-s` जोडिँदैन।",
        en: "Double plurals (`childrens`, `teeths`) are invalid.",
      },
      d: { ne: "यी एकवचन (Singular) रूप नै हुन्।", en: "Those remain singular." },
    },
    explanation: {
      ne: "`child` $\\to$ **`children`** र `tooth` $\\to$ **`teeth`** शुद्ध अनियमित बहुवचन रूप हुन्।",
      en: "Standard irregular plurals are **`children`** and **`teeth`**.",
    },
  },
  {
    nodeCode: "pri-english-core",
    title: "Wave 42 Primary #10 — Indefinite article 'an' before vowel-sound 'honest'",
    difficulty: 3,
    marks: 1,
    tags: ["primary", "english", "articles"],
    ne: 'खाली ठाउँमा सही उपपद (Article) भर्नुहोस्: "Raju is ________ honest boy in our class."',
    en: 'Fill in the right article: "Raju is ________ honest boy in our class."',
    options: [
      optText("a", "a", "a"),
      optText("b", "any", "any"),
      optText("c", "these", "these"),
      optText("d", "an", "an"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`honest` मा `h` मौन रहन्छ र उच्चारण स्वर ध्वनि (`अनेस्ट`) बाट सुरु हुन्छ, त्यसैले `a` मिल्दैन।",
        en: "The silent `h` in `honest` starts with a vowel sound (/ɒ/), requiring `an`.",
      },
      b: {
        ne: "एकवचन गणनीय संज्ञा (`boy`) अगाडि `any` मिल्दैन।",
        en: "`any` does not fit singular countable affirmations.",
      },
      c: { ne: "`these` बहुवचनका लागि आउँछ।", en: "`these` is plural." },
    },
    explanation: {
      ne: "अक्षर होइन **उच्चारण ध्वनि** हेरिन्छ: `honest` को उच्चारण स्वर (`अ`) बाट हुने हुँदा **`an`** आउँछ।",
      en: "Article choice follows initial sound: silent-h **`honest`** takes **`an`**.",
    },
  },
  {
    nodeCode: "pri-english-core",
    title: "Wave 42 Primary #11 — Time preposition 'at' vs 'on' for clock times and days",
    difficulty: 3,
    marks: 1,
    tags: ["primary", "english", "prepositions"],
    ne: 'सही Preposition जोडी छान्नुहोस्: "Our school assembly begins ________ 10 o\'clock ________ Sunday."',
    en: 'Choose the accurate preposition pair: "Our school assembly begins ________ 10 o\'clock ________ Sunday."',
    options: [
      optText("a", "at, on", "at, on"),
      optText("b", "on, in", "on, in"),
      optText("c", "in, at", "in, at"),
      optText("d", "by, to", "by, to"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "घडीको ठीक समयमा `on` होइन `at`, र बारमा `in` होइन `on` आउँछ।",
        en: "Exact times take `at`; weekdays take `on`.",
      },
      c: {
        ne: "`in` महिना/वर्षका लागि र `at` घडी समयका लागि हुन्छ।",
        en: "Reversed: clock time needs `at`, not `in`.",
      },
      d: { ne: "`to Sunday` असम्भव प्रयोग हो।", en: "`to Sunday` is incorrect here." },
    },
    explanation: {
      ne: "घडीको ठीक समयका लागि **`at`** (`at 10 o'clock`) र बार/मितिका लागि **`on`** (`on Sunday`) प्रयोग हुन्छ।",
      en: "Use **`at`** for clock times and **`on`** for days of the week.",
    },
  },
  {
    nodeCode: "pri-english-core",
    title: "Wave 42 Primary #12 — Antonym and synonym pairing in reading comprehension",
    difficulty: 4,
    marks: 1,
    tags: ["primary", "english", "vocabulary"],
    ne: "शब्द जोडी `Generous : Kind` (समानार्थी) जस्तै **Brave** को समानार्थी र **Ancient** को विपरीतार्थी क्रमशः कुन हुन्?",
    en: "Choose the correct Synonym of **Brave** and Antonym of **Ancient**:",
    options: [
      optText("a", "`Timid` and `Old`", "`Timid` and `Old`"),
      optText("b", "`Courageous` and `Modern`", "`Courageous` and `Modern`"),
      optText("c", "`Afraid` and `Historic`", "`Afraid` and `Historic`"),
      optText("d", "`Cruel` and `Past`", "`Cruel` and `Past`"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`Timid` कातर/डरपोक (विपरीत) हो र `Old` त `Ancient` को समानार्थी हो।",
        en: "`Timid` is opposite of `brave`, and `old` means `ancient`.",
      },
      c: { ne: "`Afraid` डराएको र `Historic` पुरानो अर्थमा छन्।", en: "`Afraid` contrasts with `brave`." },
      d: { ne: "`Cruel` (निर्दयी) र `Past` सही जोडी होइनन्।", en: "`Cruel` does not mean `brave`." },
    },
    explanation: {
      ne: "**Brave** = **Courageous** (साहसी); **Ancient** (प्राचीन) को ठीक विपरीत **Modern** (आधुनिक) हो।",
      en: "**Courageous** matches **Brave**, while **Modern** is the direct opposite of **Ancient**.",
    },
  },

  // 13-16 (d,a,b,c | diffs 1,3,3,4)
  {
    nodeCode: "pri-nepali-social-core",
    title: "Wave 42 Primary #13 — नेपालको राष्ट्रिय फूल र राष्ट्रिय पन्छी",
    difficulty: 1,
    marks: 1,
    tags: ["primary", "nepali", "national-symbols"],
    ne: "नेपालको राष्ट्रिय फूल र राष्ट्रिय पन्छी क्रमशः कुन–कुन हुन्?",
    en: "Which pair correctly names the National Flower and National Bird of Nepal?",
    options: [
      optText("a", "सयपत्री र कोइली", "Marigold and Cuckoo"),
      optText("b", "कमल र मयूर", "Lotus and Peacock"),
      optText("c", "गुलाब र सुगा", "Rose and Parrot"),
      optText("d", "लालीगुराँस र डाँफे", "Lali Gurans (Rhododendron) and Danphe (Himalayan Monal)"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "सयपत्री तिहारमा प्रसिद्ध भए पनि राष्ट्रिय फूल लालीगुराँस हो।",
        en: "Nepal's national flower is Lali Gurans.",
      },
      b: {
        ne: "कमल र मयूर नेपालका राष्ट्रिय चिह्न होइनन्।",
        en: "Lotus and Peacock are national symbols of India, not Nepal.",
      },
      c: { ne: "गुलाब र सुगा राष्ट्रिय चिह्न होइनन्।", en: "Rose and Parrot are not Nepal's national emblems." },
    },
    explanation: {
      ne: "नेपालको राष्ट्रिय फूल **लालीगुराँस**, पन्छी **डाँफे**, जनावर **गाई** र रङ्ग **सिम्रिक** हो।",
      en: "Nepal's National Flower is **Lali Gurans (Rhododendron)** and National Bird is **Danphe (Himalayan Monal)**.",
    },
  },
  {
    nodeCode: "pri-nepali-social-core",
    title: "Wave 42 Primary #14 — बहुवचन र लिङ्ग परिवर्तन ('दाजु–भाउजू / गुरु–गुरुआमा')",
    difficulty: 3,
    marks: 1,
    tags: ["primary", "nepali", "vyakaran"],
    ne: "'केटो', 'काका' र 'छोरा' का शुद्ध स्त्रीलिङ्गी रूप क्रमशः कुन विकल्पमा छन्?",
    en: "Choose the exact feminine counterparts for 'केटो', 'काका', and 'छोरा':",
    options: [
      optText("a", "केटी, काकी, छोरी", "केटी, काकी, छोरी"),
      optText("b", "केटोहरू, काकाज्यू, छोरो", "केटोहरू, काकाज्यू, छोरो"),
      optText("c", "बालिका, मामा, नानी", "बालिका, मामा, नानी"),
      optText("d", "केटी, माइजू, बहिनी", "केटी, माइजू, बहिनी"),
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "'केटोहरू' बहुवचन हो र 'छोरो' पुल्लिङ्ग नै हो।", en: "'केटोहरू' changes number, not gender." },
      c: { ne: "'मामा' पुल्लिङ्ग हो, स्त्रीलिङ्ग होइन।", en: "'मामा' is masculine." },
      d: {
        ne: "'काका' को स्त्रीलिङ्ग 'काकी' हुन्छ ('माइजू' त 'मामा' को हो)।",
        en: "'माइजू' pairs with 'मामा', not 'काका'.",
      },
    },
    explanation: {
      ne: "ई–कारान्त प्रत्यय लाग्दा **केटो $\\to$ केटी**, **काका $\\to$ काकी** र **छोरा $\\to$ छोरी** बन्छ।",
      en: "Feminine pairs in Nepali are **केटी**, **काकी**, and **छोरी**.",
    },
  },
  {
    nodeCode: "pri-nepali-social-core",
    title: "Wave 42 Primary #15 — नेपाली चाडपर्व र समुदाय मिलान (माघी, ल्होसार, छठ)",
    difficulty: 3,
    marks: 1,
    tags: ["primary", "social", "festivals"],
    ne: "नेपालको बहुसांस्कृतिक समाजमा **माघी**, **छठ** र **ल्होसार** क्रमशः कुन परम्पराका प्रमुख पर्व हुन्?",
    en: "In Nepal's cultural mosaic, what are **Maghi**, **Chhath**, and **Lhosar** celebrated for?",
    options: [
      optText("a", "विदेशमा मात्र मनाइने खेल प्रतियोगिता", "Foreign sporting tournaments"),
      optText(
        "b",
        "थारू/मगर समुदायको नववर्ष–मेला माघी, तराई–मधेसको सूर्य उपासना छठ र हिमाली–तामाङ–गुरुङ–शेर्पा नयाँ वर्ष ल्होसार",
        "Tharu/Magar New Year festival (Maghi), Sun-worship festival (Chhath), and Himalayan/Tamang/Gurung/Sherpa New Year (Lhosar)",
      ),
      optText("c", "केवल सरकारी बजेट भाषण दिवस", "Government budget speech days"),
      optText("d", "केवल एकै दिनमा पर्ने एउटै पर्व", "Identical festival falling on the exact same date"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "यी नेपालका मौलिक राष्ट्रिय चाडपर्व हुन्, खेल होइनन्।",
        en: "They are authentic Nepalese festivals, not sporting events.",
      },
      c: { ne: "यी सांस्कृतिक पर्व हुन्, आर्थिक भाषण होइनन्।", en: "They are cultural celebrations." },
      d: {
        ne: "तीनवटै फरक ऋतु र तिथि (माघ १, कार्तिक शुक्ल षष्ठी र ल्होसार तिथि) मा पर्दछन्।",
        en: "Each falls on its own distinct cultural calendar date.",
      },
    },
    explanation: {
      ne: "**माघी, छठ र ल्होसार** नेपालको विविध जातीय र क्षेत्रीय सद्भाव तथा प्रकृति–सूर्य पूजाका अनुपम प्रतीक हुन्।",
      en: "**Maghi**, **Chhath**, and **Lhosar** highlight Nepal's diverse New Year and solar-gratitude traditions.",
    },
  },
  {
    nodeCode: "pri-nepali-social-core",
    title: "Wave 42 Primary #16 — Traffic Zebra Crossing & pedestrian road safety",
    difficulty: 4,
    marks: 1,
    tags: ["primary", "social", "civic-safety"],
    ne: "पैदल यात्रीले व्यस्त सडक पार गर्दा सुरक्षित नियम कुन हो?",
    en: "What is the safest traffic rule for pedestrians crossing a busy urban road?",
    options: [
      optText(
        "a",
        "रातो बत्ती बलेको बेला दगुर्दै गाडीको बीचबाट काट्ने",
        "Dashing between moving cars during green traffic flow",
      ),
      optText("b", "आँखा चिम्लेर सडकको बीच भागमै उभिने", "Standing still in the center lane"),
      optText(
        "c",
        "जेब्रा क्रसिङ वा आकाशे पुल प्रयोग गर्ने, पहिले दायाँ–बायाँ हेर्ने र हरियो पैदल सङ्केत पर्खने",
        "Use the Zebra Crossing or overhead bridge, look both ways, and wait for the green pedestrian signal",
      ),
      optText(
        "d",
        "हेडफोनमा ठुलो स्वरको गीत सुन्दै मोबाइल हेरेर बाटो काट्ने",
        "Watching a phone screen with loud headphones while crossing",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "चल्ती सवारी अगाडि दौडिनु दुर्घटनाको मुख्य कारण हो।",
        en: "Running into oncoming traffic causes severe accidents.",
      },
      b: { ne: "सडकको बीचमा उभिनु अत्यन्त जोखिमपूर्ण हुन्छ।", en: "Stopping in live traffic lanes is hazardous." },
      d: {
        ne: "हेडफोन र मोबाइलले हर्न र आउँदै गरेको सवारीबाट ध्यान भङ्ग गर्छ।",
        en: "Distracted walking prevents hearing oncoming vehicles.",
      },
    },
    explanation: {
      ne: "**जेब्रा क्रसिङ / आकाशे पुल** बाट दायाँ–बायाँ यकिन गरी हरियो सङ्केतमा पार गर्नु नै सुरक्षित नागरिक बानी हो।",
      en: "Crossing attentively at **Zebra Crossings** or footbridges after checking both directions ensures pedestrian safety.",
    },
  },
];

/**
 * Wave 42 Part C: Foundations & BLE Readiness Bank (16 bilingual MCQs).
 * Distribution: 6 Math, 6 Science, 4 BLE | 4 Easy, 6 Medium, 6 Hard | exact 4a / 4b / 4c / 4d.
 */
export const WAVE42_FOUNDATIONS_QUESTIONS: BankQuestionSpec[] = [
  // 1-4 (a,b,c,d | diffs 2,3,4,3)
  {
    nodeCode: "fnd-math-numbers",
    title: "Wave 42 Foundations #1 — Highest Common Factor (HCF) of 24 and 36",
    difficulty: 2,
    marks: 1,
    tags: ["foundations", "math", "hcf-lcm"],
    ne: "सङ्ख्याहरू $24$ र $36$ को महत्तम समापवर्तक (HCF) कति हुन्छ?",
    en: "Find the Highest Common Factor (HCF) of $24$ and $36$.",
    options: [
      optText("a", "$12$", "$12$"),
      optText("b", "$72$", "$72$"),
      optText("c", "$6$", "$6$"),
      optText("d", "$24$", "$24$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$72$ त ल.स. (LCM) हो, म.स. (HCF) होइन।",
        en: "$72$ is the Least Common Multiple (LCM), not HCF.",
      },
      c: {
        ne: "$6$ साझा गुणनखण्ड भए पनि सबैभन्दा ठुलो होइन ($12$ ठुलो छ)।",
        en: "$6$ divides both, yet $12$ is greater.",
      },
      d: { ne: "$24$ ले $36$ लाई निःशेष भाग गर्दैन।", en: "$24$ does not divide $36$." },
    },
    explanation: {
      ne: "$24 = 2^3 \\times 3$ र $36 = 2^2 \\times 3^2 \\implies \\text{HCF} = 2^2 \\times 3 = \\mathbf{12}$।",
      en: "Common prime powers give $\\text{HCF} = 2^2 \\times 3 = \\mathbf{12}$.",
    },
  },
  {
    nodeCode: "fnd-math-numbers",
    title: "Wave 42 Foundations #2 — Unitary cost percentage discount problem",
    difficulty: 3,
    marks: 1,
    tags: ["foundations", "math", "percentage"],
    ne: "यदि ८ वटा कलमको मूल्य रु. २४० पर्छ भने १५\\% छुटपछि १ दर्जन (१२ वटा) कलमको मूल्य कति पर्छ?",
    en: "If 8 pens cost Rs. 240, how much do 1 dozen (12) pens cost after a $15\\%$ discount?",
    options: [
      optText("a", "रु. ३६०", "Rs. 360"),
      optText("b", "रु. ३०६", "Rs. 306"),
      optText("c", "रु. ३४५", "Rs. 345"),
      optText("d", "रु. २८८", "Rs. 288"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "रु. ३६० त छुट दिनुअघिको १२ कलमको अङ्कित मूल्य मात्र हो।",
        en: "Rs. 360 is the pre-discount cost of 12 pens.",
      },
      c: {
        ne: "$360$ बाट १५ घटाउँदा ३४५ आउँछ, १५% त $54$ रुपैयाँ हो।",
        en: "$15\\%$ of $360$ is Rs. $54$, not Rs. $15$.",
      },
      d: {
        ne: "२०% छुट दिँदा २८८ आउँथ्यो, १५% मा ३०६ आउँछ।",
        en: "Rs. 288 applies a $20\\%$ discount instead of $15\\%$.",
      },
    },
    explanation: {
      ne: "१ कलम $= 240/8 = रु.\\ 30$; १२ कलम $= 360$; १५% छुट ($54$) घटाउँदा $360 - 54 = \\mathbf{रु.\\ 306}$।",
      en: "Unit cost $= \\text{Rs. } 30$; 12 pens $= \\text{Rs. } 360$; less $15\\%$ (Rs. 54) $= \\mathbf{\\text{Rs. } 306}$.",
    },
  },
  {
    nodeCode: "fnd-math-algebra",
    title: "Wave 42 Foundations #3 — Binomial identity (a-b)^2 expansion at numbers",
    difficulty: 4,
    marks: 1,
    tags: ["foundations", "math", "algebra"],
    ne: "यदि $x + \\frac{1}{x} = 5$ छ भने $x^2 + \\frac{1}{x^2}$ को मान कति हुन्छ?",
    en: "If $x + \\frac{1}{x} = 5$, what is the value of $x^2 + \\frac{1}{x^2}$?",
    options: [
      optText("a", "$25$", "$25$"),
      optText("b", "$27$", "$27$"),
      optText("c", "$23$", "$23$"),
      optText("d", "$21$", "$21$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$(x + 1/x)^2 = x^2 + 2 + 1/x^2 = 25$ हुने हुँदा मध्यपद $2$ घटाउनुपर्छ।",
        en: "Squaring gives $+2$ in the middle, which must be subtracted from $25$.",
      },
      b: {
        ne: "$25 + 2 = 27$ त $(x - 1/x) = 5$ हुँदा आउँछ, यहाँ जोड छ।",
        en: "$27$ applies when $x - 1/x = 5$, not $x + 1/x = 5$.",
      },
      d: { ne: "$25 - 2 = 23$ हुन्छ, २१ होइन।", en: "$25 - 2 = 23$, not $21$." },
    },
    explanation: {
      ne: "दुवैतिर वर्ग गर्दा $x^2 + 2(x)\\left(\\frac{1}{x}\\right) + \\frac{1}{x^2} = 25 \\implies x^2 + \\frac{1}{x^2} = 25 - 2 = \\mathbf{23}$।",
      en: "Squaring both sides gives $x^2 + 2 + 1/x^2 = 25 \\implies x^2 + 1/x^2 = \\mathbf{23}$.",
    },
  },
  {
    nodeCode: "fnd-math-algebra",
    title: "Wave 42 Foundations #4 — Linear equation with parenthesis 3(2x-1)=21",
    difficulty: 3,
    marks: 1,
    tags: ["foundations", "math", "linear-equations"],
    ne: "समीकरण $3(2x - 1) = 21$ हल गर्दा $x$ को मान कति हुन्छ?",
    en: "Solve $3(2x - 1) = 21$ for $x$.",
    options: [
      optText("a", "$3$", "$3$"),
      optText("b", "$5$", "$5$"),
      optText("c", "$3.5$", "$3.5$"),
      optText("d", "$4$", "$4$"),
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "$3(2(3)-1) = 15 \\neq 21$।", en: "$3(6-1) = 15 \\neq 21$." },
      b: { ne: "$3(10-1) = 27 \\neq 21$।", en: "$3(9) = 27 \\neq 21$." },
      c: { ne: "$2x - 1 = 7 \\implies 2x = 8 \\implies x = 4$।", en: "$2x = 8$ divides to $4$, not $3.5$." },
    },
    explanation: {
      ne: "$2x - 1 = \\frac{21}{3} = 7 \\implies 2x = 8 \\implies x = \\mathbf{4}$।",
      en: "Dividing by $3$ gives $2x - 1 = 7 \\implies 2x = 8 \\implies x = \\mathbf{4}$.",
    },
  },

  // 5-8 (b,c,d,a | diffs 2,3,4,4)
  {
    nodeCode: "fnd-math-geometry",
    title: "Wave 42 Foundations #5 — Alternate interior angles on parallel lines",
    difficulty: 2,
    marks: 1,
    tags: ["foundations", "math", "geometry", "parallel-lines"],
    ne: "दुई समानान्तर रेखा $AB \\parallel CD$ लाई एक छेदक रेखाले काट्दा बन्ने एकान्तर भित्री कोणहरू (Alternate Interior Angles) मध्ये एउटा $65^\\circ$ छ भने अर्को कति हुन्छ?",
    en: "When a transversal cuts two parallel lines $AB \\parallel CD$, if one alternate interior angle is $65^\\circ$, what is the other?",
    options: [
      optText("a", "$115^\\circ$", "$115^\\circ$"),
      optText("b", "$65^\\circ$", "$65^\\circ$"),
      optText("c", "$25^\\circ$", "$25^\\circ$"),
      optText("d", "$130^\\circ$", "$130^\\circ$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$115^\\circ$ त क्रमागत भित्री (Co-interior) कोण हो; एकान्तर कोण आपसमा बराबर हुन्छन्।",
        en: "$115^\\circ$ is the co-interior angle ($180^\\circ - 65^\\circ$); alternate interior angles are equal.",
      },
      c: { ne: "$25^\\circ$ समपूरक कोण हो।", en: "$25^\\circ$ is complementary ($90^\\circ - 65^\\circ$)." },
      d: {
        ne: "एकाल्तर कोण दोब्बर हुँदैनन्, समान हुन्छन्।",
        en: "Alternate interior angles are congruent, not doubled.",
      },
    },
    explanation: {
      ne: "समानान्तर रेखामा **एकान्तर कोण (Alternate Angles)** सधैं बराबर (**$\\mathbf{65^\\circ}$**) हुन्छन्।",
      en: "Alternate interior angles formed between parallel lines are strictly equal (**$\\mathbf{65^\\circ}$**).",
    },
  },
  {
    nodeCode: "fnd-math-geometry",
    title: "Wave 42 Foundations #6 — Right triangle Pythagoras 5-12-13 hypotenuse",
    difficulty: 3,
    marks: 1,
    tags: ["foundations", "math", "pythagoras"],
    ne: "समकोण त्रिभुजको आधार $12\\text{ cm}$ र लम्ब $5\\text{ cm}$ भए कर्ण (Hypotenuse) को लम्बाइ कति हुन्छ?",
    en: "Find the hypotenuse of a right triangle with legs $12\\text{ cm}$ and $5\\text{ cm}$.",
    options: [
      optText("a", "$17\\text{ cm}$", "$17\\text{ cm}$"),
      optText("b", "$7\\text{ cm}$", "$7\\text{ cm}$"),
      optText("c", "$13\\text{ cm}$", "$13\\text{ cm}$"),
      optText("d", "$169\\text{ cm}$", "$169\\text{ cm}$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "कर्ण कहिल्यै अन्य दुई भुजाको योग $12+5=17$ सँग बराबर हुँदैन।",
        en: "By triangle inequality, hypotenuse $< 12 + 5$.",
      },
      b: { ne: "$12 - 5 = 7\\text{ cm}$ ले कर्ण दिँदैन।", en: "Subtracting legs cannot yield the longest side." },
      d: {
        ne: "$169$ त $h^2$ मात्र हो, वर्गमूल $\\sqrt{169} = 13$ लिनुपर्छ।",
        en: "$169$ is $h^2$; $\\sqrt{169} = 13\\text{ cm}$.",
      },
    },
    explanation: {
      ne: "$h = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = \\sqrt{169} = \\mathbf{13\\text{ cm}}$।",
      en: "By Pythagoras, $h = \\sqrt{12^2 + 5^2} = \\sqrt{169} = \\mathbf{13\\text{ cm}}$.",
    },
  },
  {
    nodeCode: "fnd-sci-matter",
    title: "Wave 42 Foundations #7 — Chemical vs physical change rusting of iron",
    difficulty: 4,
    marks: 1,
    tags: ["foundations", "science", "chemistry"],
    ne: "निम्नमध्ये कुन प्रक्रिया **रासायनिक परिवर्तन (Chemical Change)** हो जहाँ नयाँ पदार्थ बन्छ?",
    en: "Which process represents a **Chemical Change** producing a new substance?",
    options: [
      optText("a", "बरफ पग्लेर पानी बन्नु", "Melting of ice into liquid water"),
      optText("b", "पानीमा नुन घुल्नु", "Dissolving common salt in water"),
      optText("c", "फलामको तार बङ्ग्याउनु", "Bending an iron rod mechanically"),
      optText(
        "d",
        "चिस्यानमा फलाममा खिया (Rust — $\\text{Fe}_2\\text{O}_3\\cdot x\\text{H}_2\\text{O}$) लाग्नु",
        "Rusting of iron in moist air",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "अवस्था परिवर्तन भौतिक परिवर्तन हो; पानी $\\text{H}_2\\text{O}$ नै रहन्छ।",
        en: "Phase change from ice to water is physical.",
      },
      b: {
        ne: "बाष्पीकरण गर्दा नुन पुनः जस्ताको तस्तै फिर्ता आउँछ (भौतिक)।",
        en: "Salt can be recovered intact by evaporation (physical).",
      },
      c: { ne: "आकार मात्र बदलिएको भौतिक परिवर्तन हो।", en: "Bending alters shape only." },
    },
    explanation: {
      ne: "**खिया लाग्नु (Rusting)** मा फलाम, अक्सिजन र पानी मिली नयाँ रासायनिक यौगिक आइरन अक्साइड बन्छ।",
      en: "**Rusting** oxidizes iron into hydrated iron oxide—an irreversible chemical change.",
    },
  },
  {
    nodeCode: "fnd-sci-matter",
    title: "Wave 42 Foundations #8 — Acids turn blue litmus red & sour taste",
    difficulty: 4,
    marks: 1,
    tags: ["foundations", "science", "acids-bases"],
    ne: "रासायनिक परीक्षणमा **अम्ल (Acid)** ले लिटमस कागज (Litmus Paper) र pH स्केलमा कस्तो सङ्केत देखाउँछ?",
    en: "How does an aqueous **Acid** affect litmus indicator paper and the pH scale?",
    options: [
      optText(
        "a",
        "नीलो लिटमसलाई रातो (Blue $\\to$ Red) बनाउँछ र $\\text{pH} < 7$ हुन्छ",
        "Turns Blue litmus Red and has $\\text{pH} < 7$",
      ),
      optText(
        "b",
        "रातो लिटमसलाई नीलो बनाउँछ र $\\text{pH} > 7$ हुन्छ",
        "Turns Red litmus Blue and has $\\text{pH} > 7$",
      ),
      optText(
        "c",
        "लिटमसको रङ्ग नबदली ठीक $\\text{pH} = 7$ रहन्छ",
        "Leaves litmus unchanged at $\\text{pH} = 7$",
      ),
      optText("d", "फिनोलफ्थालिनलाई गाढा गुलाबी बनाउँछ", "Turns phenolphthalein deep pink"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "रातोबाट नीलो र $\\text{pH} > 7$ क्षार (Base) को गुण हो।",
        en: "Turning red litmus blue ($\text{pH} > 7$) characterizes Bases.",
      },
      c: { ne: "$\\text{pH} = 7$ तटस्थ (Neutral, शुद्ध पानी) अवस्था हो।", en: "$\\text{pH} = 7$ is neutral." },
      d: {
        ne: "फिनोलफ्थालिन क्षारमा मात्र गुलाबी हुन्छ, अम्लमा रङ्गहीन रहन्छ।",
        en: "Phenolphthalein stays colorless in acids and turns pink in bases.",
      },
    },
    explanation: {
      ne: "**अम्ल (Acid)** ले नीलो लिटमसलाई रातो बनाउँछ र जलीय घोलमा $\\text{H}^+$ आयन दिई **$\\text{pH} < 7$** राख्छ।",
      en: "**Acids** release $\\text{H}^+$ ions, yield **$\\text{pH} < 7$**, and turn **Blue litmus Red**.",
    },
  },

  // 9-12 (c,d,a,b | diffs 2,3,4,3)
  {
    nodeCode: "fnd-sci-physics",
    title: "Wave 42 Foundations #9 — Average speed 150 km in 3 hours",
    difficulty: 2,
    marks: 1,
    tags: ["foundations", "science", "motion"],
    ne: "एउटा बसले काठमाडौँबाट चितवनतर्फको $150\\text{ km}$ दूरी $3$ घण्टामा पार गर्‍यो भने बसको औसत गति (Average Speed) कति हुन्छ?",
    en: "A bus covers $150\\text{ km}$ from Kathmandu to Chitwan in $3$ hours. What is its average speed?",
    options: [
      optText("a", "$450\\text{ km/h}$", "$450\\text{ km/h}$"),
      optText("b", "$30\\text{ km/h}$", "$30\\text{ km/h}$"),
      optText("c", "$50\\text{ km/h}$", "$50\\text{ km/h}$"),
      optText("d", "$75\\text{ km/h}$", "$75\\text{ km/h}$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "दूरी र समय गुणन होइन, दूरीलाई समयले भाग गर्नुपर्छ।",
        en: "Divide distance by time rather than multiplying.",
      },
      b: { ne: "$150 / 3 = 50\\text{ km/h}$ हुन्छ, ३० होइन।", en: "$150 / 3 = 50$, not $30$." },
      d: { ne: "$75$ त २ घण्टामा पार गर्दाको गति हो।", en: "$75\\text{ km/h}$ would correspond to $2$ hours." },
    },
    explanation: {
      ne: "$\\text{Speed} = \\frac{\\text{Distance}}{\\text{Time}} = \\frac{150}{3} = \\mathbf{50\\text{ km/h}}$।",
      en: "Average speed $= 150 / 3 = \\mathbf{50\\text{ km/h}}$.",
    },
  },
  {
    nodeCode: "fnd-sci-physics",
    title: "Wave 42 Foundations #10 — Liquid pressure increases with depth h",
    difficulty: 3,
    marks: 1,
    tags: ["foundations", "science", "pressure"],
    ne: "बाँध (Dam) को तल्लो भाग किन माथिल्लो भागभन्दा निकै बाक्लो र बलियो बनाइन्छ?",
    en: "Why are concrete dams constructed much thicker at the bottom base than near the top water surface?",
    options: [
      optText("a", "माथि हावाको चाप धेरै हुने भएकाले", "Because air pressure is much stronger at the top"),
      optText("b", "पिँधमा पानीको घनत्व शून्य हुने भएकाले", "Because water density drops to zero at the bottom"),
      optText("c", "सजावट र सौन्दर्यका लागि मात्र", "Purely for architectural aesthetics"),
      optText(
        "d",
        "तरल पदार्थको चाप गहिराइ ($P = hdg$) सँगै बढ्दै जाने भएकाले पिँधमा अत्यधिक पार्श्व चाप पर्छ",
        "Because liquid pressure increases directly with depth ($P = hdg$), exerting maximum sideways force at the base",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "हावाभन्दा पानीको स्तम्भको चाप धेरै ठुलो हुन्छ।",
        en: "Hydrostatic water head far exceeds air pressure changes.",
      },
      b: { ne: "पानी असङ्कुचनीय तरल भएकोले घनत्व उही रहन्छ।", en: "Water density stays nearly uniform." },
      c: { ne: "यो शुद्ध अभियान्त्रिक सुरक्षा कारण हो।", en: "Thick bases prevent structural shear failure." },
    },
    explanation: {
      ne: "$P = hdg$ सूत्र अनुसार गहिराइ ($h$) जति बढ्छ, पानीको चाप पनि त्यति नै बढ्छ।",
      en: "Hydrostatic pressure $P = h\\rho g$ grows linearly with depth $h$, requiring thicker reinforcement at the base.",
    },
  },
  {
    nodeCode: "fnd-sci-biology",
    title: "Wave 42 Foundations #11 — Mitochondria ATP cellular respiration powerhouse",
    difficulty: 4,
    marks: 1,
    tags: ["foundations", "science", "cell-biology"],
    ne: "युक्यारियोटिक कोषभित्र कोषीय श्वासप्रश्वासद्वारा ATP ऊर्जा उत्पादन गर्ने कुन अङ्गाणु (Organelle) लाई 'कोषको ऊर्जागृह (Powerhouse of the Cell)' भनिन्छ?",
    en: "Which organelle conducts aerobic cellular respiration to produce ATP, earning the name 'Powerhouse of the Cell'?",
    options: [
      optText("a", "माइटोकन्ड्रिया (Mitochondria)", "Mitochondria"),
      optText("b", "राइबोजोम (Ribosome)", "Ribosome"),
      optText("c", "गल्गी बडी (Golgi Body)", "Golgi Apparatus"),
      optText("d", "लाइसोजोम (Lysosome)", "Lysosome"),
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "राइबोजोम प्रोटिन संश्लेषण कारखाना हो।", en: "Ribosomes synthesize proteins." },
      c: { ne: "गल्गी बडीले स्राव प्याकेजिङ र ढुवानी गर्छ।", en: "Golgi packages and ships proteins/lipids." },
      d: {
        ne: "लाइसोजोम पाचन इन्जाइमयुक्त 'आत्मघाती थैली' (Suicidal bag) हो।",
        en: "Lysosomes digest worn organelles.",
      },
    },
    explanation: {
      ne: "**माइटोकन्ड्रिया** ले ग्लुकोज अक्सिडाइज गरी **ATP** ऊर्जा बनाउने हुँदा कोषको ऊर्जागृह कहलाउँछ।",
      en: "**Mitochondria** convert glucose into **ATP** energy molecules for cellular work.",
    },
  },
  {
    nodeCode: "fnd-sci-biology",
    title: "Wave 42 Foundations #12 — Plant vs Animal cell wall & chloroplast check",
    difficulty: 3,
    marks: 1,
    tags: ["foundations", "science", "cell-biology"],
    ne: "वनस्पति कोष (Plant Cell) मा पाइने तर प्राणी कोष (Animal Cell) मा **नपाइने** संरचना जोडी कुन हो?",
    en: "Which pair of cellular structures is present in Plant Cells yet absent in typical Animal Cells?",
    options: [
      optText("a", "कोष झिल्ली र न्युक्लियस", "Cell membrane and Nucleus"),
      optText("b", "कोष भित्ति (Cell Wall) र क्लोरोप्लास्ट (Plastids)", "Cell Wall and Chloroplasts (Plastids)"),
      optText("c", "माइटोकन्ड्रिया र साइटोप्लाज्म", "Mitochondria and Cytoplasm"),
      optText("d", "राइबोजोम र न्युक्लियोलस", "Ribosomes and Nucleolus"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "कोष झिल्ली र न्युक्लियस वनस्पति र प्राणी दुवैमा हुन्छन्।",
        en: "Both cell membrane and nucleus exist in animal and plant cells.",
      },
      c: {
        ne: "माइटोकन्ड्रिया र कोषद्रव्य दुवै कोषमा साझा हुन्छन्।",
        en: "Mitochondria and cytoplasm are common to all eukaryotes.",
      },
      d: { ne: "राइबोजोम दुवैमा प्रोटिन बनाउन आवश्यक हुन्छ।", en: "Ribosomes exist in both." },
    },
    explanation: {
      ne: "सेलुलोजयुक्त **कोषभित्ति (Cell Wall)** र प्रकाश–संश्लेषक **क्लोरोप्लास्ट (Chloroplast)** केवल वनस्पति कोषमा हुन्छन्।",
      en: "A rigid cellulose **Cell Wall** and photosynthetic **Chloroplasts** distinguish Plant Cells from Animal Cells.",
    },
  },

  // 13-16 (d,a,b,c | diffs 2,3,4,4)
  {
    nodeCode: "fnd-ble-core",
    title: "Wave 42 Foundations #13 — BLE Grade 8 Simple Interest formula PTR/100",
    difficulty: 2,
    marks: 1,
    tags: ["foundations", "ble", "simple-interest"],
    ne: "रु. ४,००० साँवामा वार्षिक ५\\% ब्याजदरले ३ वर्षको साधारण ब्याज (Simple Interest) कति हुन्छ?",
    en: "Find the Simple Interest on Rs. 4,000 at $5\\%$ p.a. for 3 years.",
    options: [
      optText("a", "रु. २००", "Rs. 200"),
      optText("b", "रु. ४,६००", "Rs. 4,600"),
      optText("c", "रु. ४००", "Rs. 400"),
      optText("d", "रु. ६००", "Rs. 600"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "रु. २०० त १ वर्षको ब्याज मात्र हो, ३ वर्षको तीन गुणा ६०० हुन्छ।",
        en: "Rs. 200 is only 1 year's interest.",
      },
      b: {
        ne: "रु. ४,६०० त मिश्रधन (Amount = P + I) हो, ब्याज मात्र रु. ६०० हो।",
        en: "Rs. 4,600 is the total Amount ($P+I$).",
      },
      c: { ne: "$4000 \\times 3 \\times 5 / 100 = 600$ हुन्छ।", en: "$40 \\times 15 = 600$, not $400$." },
    },
    explanation: {
      ne: "$I = \\frac{P \\times T \\times R}{100} = \\frac{4000 \\times 3 \\times 5}{100} = \\mathbf{रु.\\ 600}$।",
      en: "$I = (4000 \\times 3 \\times 5)/100 = \\mathbf{\\text{Rs. } 600}$.",
    },
  },
  {
    nodeCode: "fnd-ble-core",
    title: "Wave 42 Foundations #14 — BLE Grade 8 Profit percentage from CP and SP",
    difficulty: 3,
    marks: 1,
    tags: ["foundations", "ble", "profit-loss"],
    ne: "एक पसलेले रु. ८०० मा किनेको ज्याकेट रु. १,००० मा बेच्दा कति प्रतिशत नाफा हुन्छ?",
    en: "A shopkeeper buys a jacket for Rs. 800 and sells it for Rs. 1,000. What is the profit percentage?",
    options: [
      optText("a", "$25\\%$", "$25\\%$"),
      optText("b", "$20\\%$", "$20\\%$"),
      optText("c", "$200\\%$", "$200\\%$"),
      optText("d", "$15\\%$", "$15\\%$"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$20\\%$ त विक्रयमूल्य १,००० मा भाग गर्दा आउँछ; नाफा सधैं क्रयमूल्य (CP = ८००) मा गनिन्छ।",
        en: "$20\\%$ mistakenly divides profit by SP ($1,000$) instead of CP ($800$).",
      },
      c: { ne: "रु. २०० नाफा रकम हो, प्रतिशत होइन।", en: "Rs. 200 is absolute profit, not percent." },
      d: {
        ne: "$200/800 \\times 100 = 25\\%$ हुन्छ, १५% होइन।",
        en: "$200/800 \\times 100 = 25\\%$, not $15\\%$.",
      },
    },
    explanation: {
      ne: "$\\text{Profit} = 200$; $\\text{Profit \\%} = \\frac{200}{800} \\times 100\\% = \\mathbf{25\\%}$।",
      en: "$\\text{Profit\\%} = \\frac{200}{800} \\times 100\\% = \\mathbf{25\\%}$.",
    },
  },
  {
    nodeCode: "fnd-ble-core",
    title: "Wave 42 Foundations #15 — BLE Grade 8 Bearing & Set Union basics",
    difficulty: 4,
    marks: 1,
    tags: ["foundations", "ble", "sets"],
    ne: "यदि $A = \\{2, 4, 6, 8\\}$ र $B = \\{4, 8, 12\\}$ छ भने $A \\cap B$ (सर्वनिष्ठ समूह) कुन हुन्छ?",
    en: "Given sets $A = \\{2, 4, 6, 8\\}$ and $B = \\{4, 8, 12\\}$, find their intersection $A \\cap B$.",
    options: [
      optText("a", "$\\{2, 4, 6, 8, 12\\}$", "$\\{2, 4, 6, 8, 12\\}$"),
      optText("b", "$\\{4, 8\\}$", "$\\{4, 8\\}$"),
      optText("c", "$\\{2, 6\\}$", "$\\{2, 6\\}$"),
      optText("d", "$\\{12\\}$", "$\\{12\\}$"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "$\\{2,4,6,8,12\\}$ त संयोजन $A \\cup B$ हो, सर्वनिष्ठ होइन।",
        en: "$\\{2,4,6,8,12\\}$ is the union $A \\cup B$.",
      },
      c: {
        ne: "$\\{2, 6\\}$ त $A - B$ (केवल A मा भएका सदस्य) हो।",
        en: "$\\{2, 6\\}$ is set difference $A - B$.",
      },
      d: { ne: "$\\{12\\}$ त $B - A$ हो।", en: "$\\{12\\}$ is $B - A$." },
    },
    explanation: {
      ne: "दुवै समूह $A$ र $B$ मा साझा (Common) सदस्य **$\\mathbf{\\{4, 8\\}}$** हुन्।",
      en: "Elements shared by both $A$ and $B$ form the intersection **$\\mathbf{\\{4, 8\\}}$**.",
    },
  },
  {
    nodeCode: "fnd-ble-core",
    title: "Wave 42 Foundations #16 — BLE Grade 8 Atmospheric Nitrogen share 78%",
    difficulty: 4,
    marks: 1,
    tags: ["foundations", "ble", "atmosphere"],
    ne: "पृथ्वीको वायुमण्डलमा आयतनको हिसाबले सबैभन्दा बढी मात्रामा (~७८\\%) र दोस्रो स्थानमा (~२१\\%) पाइने ग्याँस जोडी कुन हो?",
    en: "By volume, which pair forms the two most abundant gases in Earth's atmosphere (~78% and ~21%)?",
    options: [
      optText("a", "अक्सिजन (७८%) र कार्बन डाइअक्साइड (२१%)", "Oxygen (78%) and Carbon dioxide (21%)"),
      optText("b", "हाइड्रोजन (७८%) र हिलियम (२१%)", "Hydrogen (78%) and Helium (21%)"),
      optText("c", "नाइट्रोजन (~७८%) र अक्सिजन (~२१%)", "Nitrogen (~78%) and Oxygen (~21%)"),
      optText("d", "आर्गन (७८%) र मिथेन (२१%)", "Argon (78%) and Methane (21%)"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "वायुमण्डलमा अक्सिजन २१% र $\\text{CO}_2$ करिब $0.04\\%$ मात्र हुन्छ।",
        en: "Oxygen is ~21% and $\\text{CO}_2$ is only ~0.04%.",
      },
      b: {
        ne: "हाइड्रोजन र हिलियम सूर्य/ताराहरूमा प्रमुख हुन्छन्, पृथ्वीको तल्लो वायुमण्डलमा होइन।",
        en: "Hydrogen and helium dominate stars, not Earth's dry air.",
      },
      d: { ne: "आर्गन करिब ०.९३% मात्र पाइन्छ।", en: "Argon accounts for under 1%." },
    },
    explanation: {
      ne: "सुख्खा वायुमण्डलमा **नाइट्रोजन ७८%**, **अक्सिजन २१%** र आर्गन/$\\text{CO}_2$ बाँकी करिब १% रहन्छ।",
      en: "Dry air consists of **~78% Nitrogen**, **~21% Oxygen**, and ~1% Argon, $\\text{CO}_2$, and trace gases.",
    },
  },
];

/**
 * Wave 42 Part D: English Communication Bank (16 bilingual MCQs).
 * Distribution across `eng-g-*` and `eng-w-*`: 4 Easy, 6 Medium, 6 Hard | exact 4a / 4b / 4c / 4d.
 */
export const WAVE42_ENGLISH_QUESTIONS: BankQuestionSpec[] = [
  // 1-4 (a,b,c,d | diffs 2,3,4,3)
  {
    nodeCode: "eng-g-tenses-verbs",
    title: "Wave 42 English #1 — Present Perfect vs Simple Past with 'for / since'",
    difficulty: 2,
    marks: 1,
    tags: ["english-track", "tenses"],
    ne: 'सही काल छान्नुहोस्: "Dr. Rai ________ at Patan Hospital since 2018."',
    en: 'Select the accurate tense: "Dr. Rai ________ at Patan Hospital since 2018."',
    options: [
      optText("a", "has worked", "has worked"),
      optText("b", "worked", "worked"),
      optText("c", "is work", "is work"),
      optText("d", "will working", "will working"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`since 2018` ले विगतबाट वर्तमानसम्म निरन्तरता देखाउने हुँदा `has worked` / `has been working` आउँछ।",
        en: "`since 2018` connects past start to the present, needing Present Perfect.",
      },
      c: { ne: "`is work` व्याकरणिक रूपले गलत क्रिया संरचना हो।", en: "`is work` is ungrammatical." },
      d: {
        ne: "`will working` मा `be` छुटेको छ र `since` सँग मिल्दैन।",
        en: "`will working` is ungrammatical and mismatches `since`.",
      },
    },
    explanation: {
      ne: "बिन्दु समय `since 2018` सँग वर्तमानसम्म जारी अवस्था जनाउन **Present Perfect (`has worked`)** प्रयोग हुन्छ।",
      en: "Time marker `since + year` pairs with Present Perfect (**`has worked`**).",
    },
  },
  {
    nodeCode: "eng-g-tenses-verbs",
    title: "Wave 42 English #2 — Collective noun singular vs individual agreement",
    difficulty: 3,
    marks: 1,
    tags: ["english-track", "agreement"],
    ne: 'उचित क्रिया छान्नुहोस्: "A bouquet of fresh rhododendrons ________ placed on the podium every morning."',
    en: 'Choose the right verb: "A bouquet of fresh rhododendrons ________ placed on the podium every morning."',
    options: [
      optText("a", "are", "are"),
      optText("b", "is", "is"),
      optText("c", "were", "were"),
      optText("d", "have been", "have been"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "मुख्य कर्ता एकवचन `A bouquet` हो, प्रीपोजिसन `of` पछि आउने `rhododendrons` होइन।",
        en: "The head noun is singular `A bouquet`, not plural `rhododendrons`.",
      },
      c: {
        ne: "`every morning` र एकवचन कर्तासँग बहुवचन भूतकाल `were` मिल्दैन।",
        en: "`every morning` signals habitual present and singular agreement.",
      },
      d: {
        ne: "बहुवचन सहायक क्रिया `have` एकवचन `bouquet` सँग असंगत छ।",
        en: "`have been` requires a plural subject.",
      },
    },
    explanation: {
      ne: "मुख्य एकवचन कर्ता **`A bouquet`** अनुसार क्रिया **`is`** एकवचन हुन्छ।",
      en: "Agreement tracks the singular head noun **`bouquet`** $\\to$ **`is`**.",
    },
  },
  {
    nodeCode: "eng-g-tenses-verbs",
    title: "Wave 42 English #3 — Bare infinitive after sensory verb & causative 'make'",
    difficulty: 4,
    marks: 1,
    tags: ["english-track", "causative"],
    ne: 'वाक्य पूरा गर्नुहोस्: "Strict traffic fines have made drivers ________ down near school zones."',
    en: 'Complete accurately: "Strict traffic fines have made drivers ________ down near school zones."',
    options: [
      optText("a", "to slow", "to slow"),
      optText("b", "slowed", "slowed"),
      optText("c", "slow", "slow"),
      optText("d", "slowing", "slowing"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "Active Causative `make + object` पछि `to` बिनाको आधार क्रिया (Bare infinitive) आउँछ।",
        en: "Active `make someone do` takes bare infinitive without `to`.",
      },
      b: {
        ne: "प्रत्यक्ष कर्ता `drivers` ले कार्य गर्ने हुँदा V3 `slowed` मिल्दैन।",
        en: "`slowed` breaks active causative syntax.",
      },
      d: { ne: "`made + object + V-ing` प्रयोग हुँदैन।", en: "Causative `make` does not take `-ing`." },
    },
    explanation: {
      ne: "सक्रिय वाक्यमा **`make + [Agent] + Bare Infinitive (V1)`** प्रयोग हुन्छ; अतः **`slow`** सही हुन्छ।",
      en: "Active causative `make + object` always governs bare **`slow`** (no `to`).",
    },
  },
  {
    nodeCode: "eng-g-voice-speech",
    title: "Wave 42 English #4 — Wh-question Passive voice conversion",
    difficulty: 3,
    marks: 1,
    tags: ["english-track", "passive-voice"],
    ne: 'Passive मा रूपान्तरण गर्नुहोस्: "Who composed Nepal\'s current national anthem *Sayaun Thunga Phoolka*?"',
    en: 'Transform into Passive Voice: "Who composed Nepal\'s current national anthem *Sayaun Thunga Phoolka*?"',
    options: [
      optText("a", "Who was Nepal's national anthem composed?", "Who was Nepal's national anthem composed?"),
      optText(
        "b",
        "By whom Nepal's current national anthem was composed?",
        "By whom Nepal's current national anthem was composed?",
      ),
      optText(
        "c",
        "Whom did Nepal's current national anthem compose?",
        "Whom did Nepal's current national anthem compose?",
      ),
      optText(
        "d",
        "By whom was Nepal's current national anthem *Sayaun Thunga Phoolka* composed?",
        "By whom was Nepal's current national anthem *Sayaun Thunga Phoolka* composed?",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "एजेन्ट प्रीपोजिसन `by` छुटेको छ।", en: "Passive agent marker `by` is missing." },
      b: {
        ne: "प्रश्नवाचक वाक्यमा `was` कर्ताभन्दा अगाडि आउनुपर्छ।",
        en: "Interrogatives invert auxiliary `was` before the subject.",
      },
      c: { ne: "अर्थ र Passive क्रिया संरचना दुवै मिलेनन्।", en: "Structure stays active and distorts meaning." },
    },
    explanation: {
      ne: "`Who + V2` प्रश्नको मानक Passive रूप **`By whom + was + Subject + V3?`** हुन्छ।",
      en: "Past active `Who + V2` converts to **`By whom was [subject] [V3]?`**.",
    },
  },

  // 5-8 (b,c,d,a | diffs 2,3,4,4)
  {
    nodeCode: "eng-g-voice-speech",
    title: "Wave 42 English #5 — Reporting imperatives with 'advised / requested to'",
    difficulty: 2,
    marks: 1,
    tags: ["english-track", "reported-speech"],
    ne: 'Indirect Speech छान्नुहोस्: The doctor told Maya, "Do not skip your breakfast."',
    en: 'Convert into Indirect Speech: The doctor told Maya, "Do not skip your breakfast."',
    options: [
      optText(
        "a",
        "The doctor advised Maya not skip her breakfast.",
        "The doctor advised Maya not skip her breakfast.",
      ),
      optText(
        "b",
        "The doctor advised Maya not to skip her breakfast.",
        "The doctor advised Maya not to skip her breakfast.",
      ),
      optText(
        "c",
        "The doctor advised Maya to not skipped her breakfast.",
        "The doctor advised Maya to not skipped her breakfast.",
      ),
      optText(
        "d",
        "The doctor asked Maya didn't skip her breakfast.",
        "The doctor asked Maya didn't skip her breakfast.",
      ),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "सल्लाह जनाउँदा `to`-infinitive (`not to skip`) आवश्यक पर्छ, `to` छुटेको छ।",
        en: "Negative infinitive requires `to` (`not to skip`).",
      },
      c: {
        ne: "`to` पछि V2 `skipped` राखिँदैन।",
        en: "Infinitive `to` must pair with base `skip`, not `skipped`.",
      },
      d: {
        ne: "`didn't skip` आज्ञार्थक रिपोर्टिङमा अशुद्ध छ।",
        en: "Finite auxiliary `didn't` cannot report imperatives.",
      },
    },
    explanation: {
      ne: "नकारात्मक सल्लाह/आदेश (`Do not + V1`) अप्रत्यक्ष कथनमा **`not to + V1`** (`not to skip`) मा बदलिन्छ।",
      en: "Negative imperatives convert using **`reporting verb + object + not to + V1`**.",
    },
  },
  {
    nodeCode: "eng-g-voice-speech",
    title: "Wave 42 English #6 — Future Continuous Passive impossibility awareness (be + V3)",
    difficulty: 3,
    marks: 1,
    tags: ["english-track", "passive-voice"],
    ne: 'Passive पूरा गर्नुहोस्: "All scholarship applications must ________ by the department before Monday."',
    en: 'Complete the modal passive: "All scholarship applications must ________ by the department before Monday."',
    options: [
      optText("a", "review", "review"),
      optText("b", "be reviewing", "be reviewing"),
      optText("c", "be reviewed", "be reviewed"),
      optText("d", "been reviewed", "been reviewed"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`must review` सक्रिय हो, यहाँ `applications` निर्जीव कर्म हो जुन समीक्षा गरिन्छ।",
        en: "Applications cannot actively review; passive voice is needed.",
      },
      b: { ne: "`be reviewing` सक्रिय अपूर्ण रूप हो।", en: "`be reviewing` is active continuous, not passive." },
      d: {
        ne: "मोडल `must` पछि सोझै `been` आउँदैन (`must be` वा `must have been`)।",
        en: "Modal `must` cannot take bare `been` directly.",
      },
    },
    explanation: {
      ne: "Modal + Passive ढाँचा सधैं **`must be + V3`** (`be reviewed`) हुन्छ।",
      en: "Modal passive requires **`modal + be + past participle`** (`be reviewed`).",
    },
  },
  {
    nodeCode: "eng-g-clauses-tags",
    title: "Wave 42 English #7 — Tag question with 'Everyone / Someone' positive plural",
    difficulty: 4,
    marks: 1,
    tags: ["english-track", "question-tag"],
    ne: 'सही Question Tag छान्नुहोस्: "Everyone attended the morning workshop on time, ________?"',
    en: 'Pick the accurate Question Tag: "Everyone attended the morning workshop on time, ________?"',
    options: [
      optText("a", "didn't he", "didn't he"),
      optText("b", "wasn't it", "wasn't it"),
      optText("c", "did they", "did they"),
      optText("d", "didn't they", "didn't they"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`Everyone/Somebody` को ट्यागमा लिङ्ग–तटस्थ बहुवचन सर्वनाम `they` राखिन्छ।",
        en: "Indefinite pronouns like `everyone` require plural pronoun `they` in tags.",
      },
      b: {
        ne: "`attended` सामान्य भूत `V2` भएकोले `didn't` चाहिन्छ, `wasn't` होइन।",
        en: "Past main verb `attended` takes `didn't`, not `wasn't`.",
      },
      c: {
        ne: "मुख्य वाक्य सकारात्मक हुँदा ट्याग नकारात्मक (`didn't they`) हुनैपर्छ।",
        en: "Positive statement must take a negative tag.",
      },
    },
    explanation: {
      ne: "`Everyone + V2` सकारात्मक वाक्यको मानक ट्याग **`didn't they`** हुन्छ।",
      en: "Positive past statements with `Everyone` use **`didn't they`**.",
    },
  },
  {
    nodeCode: "eng-g-clauses-tags",
    title: "Wave 42 English #8 — 'Unless' negative conditional syntax without 'not'",
    difficulty: 4,
    marks: 1,
    tags: ["english-track", "conditionals"],
    ne: 'शुद्ध वाक्य छान्नुहोस्: "________ you verify the API key, the client request will fail."',
    en: 'Select the accurate conditional word: "________ you verify the API key, the client request will fail."',
    options: [
      optText("a", "Unless", "Unless"),
      optText("b", "Unless not", "Unless not"),
      optText("c", "If you won't", "If you won't"),
      optText("d", "Without you", "Without you"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`Unless` को अर्थ नै `If ... not` हुने भएकाले फेरि `not` थप्दा दोहोरो नकारात्मक त्रुटि हुन्छ।",
        en: "`Unless` already contains negation (`if not`).",
      },
      c: {
        ne: "`If`-उपवाक्यमा भविष्य `won't` प्रयोग गरिँदैन।",
        en: "`If` condition clauses avoid future `won't`.",
      },
      d: {
        ne: "`Without` प्रीपोजिसन हो, कर्ता+क्रिया उपवाक्य जोड्ने संयोजक होइन।",
        en: "`Without` takes a noun phrase, not a finite clause `you verify`.",
      },
    },
    explanation: {
      ne: "`Unless` (`= यदि ... न-भएमा`) सकारात्मक क्रियासँगै नकारात्मक शर्त प्रकट गर्छ: **`Unless you verify ...`**।",
      en: "**`Unless`** (`if not`) takes an affirmative present clause to state a negative condition.",
    },
  },

  // 9-12 (c,d,a,b | diffs 2,3,4,3)
  {
    nodeCode: "eng-w-academic-pro",
    title: "Wave 42 English #9 — Formal email closing with named recipient",
    difficulty: 2,
    marks: 1,
    tags: ["english-track", "writing", "emails"],
    ne: "जब औपचारिक इमेल/पत्र **`Dear Ms. Gurung,`** (नाम सहित) बाट सुरु गरिन्छ, तब बेलायती/मानक अङ्ग्रेजी अनुसार अन्त्यमा कुन अभिवादन राखिन्छ?",
    en: "When a formal letter opens with a named salutation (`Dear Ms. Gurung,`), which complimentary close is standard?",
    options: [
      optText("a", "Yours lovingly,", "Yours lovingly,"),
      optText("b", "Your's truly,", "Your's truly,"),
      optText("c", "Yours sincerely,", "Yours sincerely,"),
      optText("d", "Catch you later!", "Catch you later!"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`Yours lovingly` आत्मीय पारिवारिक पत्रमा मात्र प्रयोग हुन्छ।",
        en: "`Yours lovingly` is reserved for close family/personal letters.",
      },
      b: {
        ne: "`Your's` मा एपोस्ट्रोफी (`'`) लेख्नु ठुलो विरामचिह्न गल्ती हो (`Yours` लेखिन्छ)।",
        en: "Possessive pronouns (`Yours`) never take an apostrophe.",
      },
      d: {
        ne: "`Catch you later` अनौपचारिक बोलीचाली हो।",
        en: "Too casual for professional correspondence.",
      },
    },
    explanation: {
      ne: "नाम थाहा भएर `Dear Mr./Ms. [Name]` लेख्दा **`Yours sincerely,`** र `Dear Sir/Madam` लेख्दा `Yours faithfully,` राखिन्छ।",
      en: "Named recipients pair with **`Yours sincerely,`** (unnamed `Dear Sir/Madam` pairs with `Yours faithfully,`).",
    },
  },
  {
    nodeCode: "eng-w-academic-pro",
    title: "Wave 42 English #10 — Comma Splice error detection and semicolon fix",
    difficulty: 3,
    marks: 1,
    tags: ["english-track", "writing", "punctuation"],
    ne: "निम्नमध्ये कुन वाक्यले दुई स्वतन्त्र उपवाक्य जोड्दा हुने 'Comma Splice' त्रुटिबाट जोगिएको शुद्ध विरामचिह्न प्रयोग गरेको छ?",
    en: "Which sentence avoids a 'Comma Splice' error by joining two independent clauses cleanly?",
    options: [
      optText(
        "a",
        "The data arrived late, we analyzed it immediately.",
        "The data arrived late, we analyzed it immediately.",
      ),
      optText(
        "b",
        "The data arrived late however we analyzed it immediately.",
        "The data arrived late however we analyzed it immediately.",
      ),
      optText(
        "c",
        "The data arrived late, however, we analyzed it immediately.",
        "The data arrived late, however, we analyzed it immediately.",
      ),
      optText(
        "d",
        "The data arrived late; however, we analyzed it immediately.",
        "The data arrived late; however, we analyzed it immediately.",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "केवल अल्पविराम (Comma) ले दुई स्वतन्त्र वाक्य जोड्नु 'Comma Splice' गल्ती हो।",
        en: "Joining two complete clauses with only a comma is a Comma Splice.",
      },
      b: {
        ne: "दुई पूर्ण वाक्यबीच विरामचिह्न शून्य हुँदा 'Run-on sentence' हुन्छ।",
        en: "Omitting punctuation creates a run-on fused sentence.",
      },
      c: {
        ne: "`however` Conjunctive Adverb भएकाले अगाडि अल्पविराम होइन अर्धविराम (`;`) वा पूर्णविराम चाहिन्छ।",
        en: "Conjunctive adverb `however` cannot splice two clauses with a comma before it.",
      },
    },
    explanation: {
      ne: "`however`, `therefore`, `moreover` जस्ता संयोजक क्रियाविशेषण अगाडि **अर्धविराम (`;`)** र पछाडि अल्पविराम (`,`) राख्नु मानक नियम हो।",
      en: "Use a **semicolon (`;`)** before a conjunctive adverb joining two independent clauses (`; however,`).",
    },
  },
  {
    nodeCode: "eng-w-academic-pro",
    title: "Wave 42 English #11 — Topic sentence function in paragraph structure",
    difficulty: 4,
    marks: 1,
    tags: ["english-track", "writing", "paragraphs"],
    ne: "शैक्षिक अनुच्छेद (Academic Paragraph) मा **Topic Sentence** को मुख्य कार्य के हो?",
    en: "In academic paragraph structure, what is the primary role of a **Topic Sentence**?",
    options: [
      optText(
        "a",
        "सम्पूर्ण अनुच्छेदको मुख्य विचार (Controlling Idea) स्पष्ट रूपमा प्रस्तुत गर्नु",
        "Stating the paragraph's central topic and controlling idea clearly",
      ),
      optText("b", "केवल सन्दर्भ ग्रन्थसूची (Bibliography) को URL राख्नु", "Listing external bibliography URLs only"),
      optText("c", "कुनै नयाँ असम्बन्धित कथा सुरु गर्नु", "Introducing an unrelated tangent"),
      optText("d", "अनुच्छेदको निष्कर्ष र हस्ताक्षर अन्त्यमा राख्नु", "Serving as the final sign-off signature"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "सन्दर्भ सूची निबन्धको अन्त्यमा अलग खण्डमा राखिन्छ।",
        en: "Citations and references appear in body evidence and the bibliography.",
      },
      c: {
        ne: "अनुच्छेदमा एकता (Unity) राख्न एकमात्र मुख्य विचारमा केन्द्रित रहनुपर्छ।",
        en: "Tangents violate paragraph unity.",
      },
      d: {
        ne: "अन्तिम सारांश वाक्य Concluding Sentence हो।",
        en: "Closing synthesis belongs to the concluding sentence.",
      },
    },
    explanation: {
      ne: "**Topic Sentence** (प्रायः अनुच्छेदको पहिलो वाक्य) ले अनुच्छेदले प्रमाणित वा व्याख्या गर्ने **Controlling Idea** तय गर्छ।",
      en: "The **Topic Sentence** establishes the central claim that all supporting sentences develop.",
    },
  },
  {
    nodeCode: "eng-w-academic-pro",
    title: "Wave 42 English #12 — Academic vs colloquial register contrast",
    difficulty: 3,
    marks: 1,
    tags: ["english-track", "writing", "register"],
    ne: "शैक्षिक प्रतिवेदन (Formal Academic Report) लेख्दा कुन वाक्यांश सर्वाधिक उपयुक्त छ?",
    en: "Which phrasing reflects formal **Academic Register** best for a policy research paper?",
    options: [
      optText(
        "a",
        "Loads of folks think the new rule is kinda messed up.",
        "Loads of folks think the new rule is kinda messed up.",
      ),
      optText(
        "b",
        "Empirical surveys indicate significant public concern regarding the revised regulation.",
        "Empirical surveys indicate significant public concern regarding the revised regulation.",
      ),
      optText(
        "c",
        "Tons of people got super mad about the rule lol.",
        "Tons of people got super mad about the rule lol.",
      ),
      optText(
        "d",
        "Nobody really digs the new policy stuff anymore.",
        "Nobody really digs the new policy stuff anymore.",
      ),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "`Loads of folks`, `kinda`, `messed up` अनौपचारिक स्ल्याङ शब्द हुन्।",
        en: "`Loads of folks` and `kinda` are colloquial slang.",
      },
      c: {
        ne: "`super mad`, `lol` सामाजिक सञ्जालको अनौपचारिक भाषा हो।",
        en: "`super mad` and `lol` violate academic register.",
      },
      d: {
        ne: "`digs`, `stuff` शैक्षिक लेखनमा वर्जित अनौपचारिक प्रयोग हुन्।",
        en: "`digs` and `stuff` are overly vague and informal.",
      },
    },
    explanation: {
      ne: "औपचारिक लेखनमा सटीक शब्द (**Empirical surveys**, **significant concern**) र तटस्थ स्वर प्रयोग गरिन्छ।",
      en: "Academic register favors precise, objective vocabulary over slang and contractions.",
    },
  },

  // 13-16 (d,a,b,c | diffs 2,3,4,4)
  {
    nodeCode: "eng-w-speaking-vocab",
    title: "Wave 42 English #13 — Idiom meaning 'Break the ice'",
    difficulty: 2,
    marks: 1,
    tags: ["english-track", "idioms", "speaking"],
    ne: "बैठक वा नयाँ भेटघाटमा 'Break the ice' अङ्ग्रेजी मुहावरा (Idiom) प्रयोग गर्दा के अर्थ बुझिन्छ?",
    en: "In spoken English, what does the idiom **'Break the ice'** mean at the start of a meeting?",
    options: [
      optText("a", "हिउँ वा बरफ फुटाएर चिसो पानी पिउनु", "Physically shattering frozen ice cubes"),
      optText("b", "झगडा सुरु गरेर बैठक भताभुङ्ग पार्नु", "Starting a heated argument to end talks"),
      optText("c", "सभा हलको एसी तुरुन्त बन्द गर्नु", "Switching off air conditioning"),
      optText(
        "d",
        "अपरिचित वा संकोचपूर्ण माहौल सहज बनाएर मित्रवत् संवाद थालनी गर्नु",
        "Relieving initial awkward tension to start comfortable conversation",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "यो शाब्दिक अर्थ होइन, लाक्षणिक मुहावरा हो।",
        en: "Idioms carry figurative rather than literal meaning.",
      },
      b: {
        ne: "यसले विवाद बढाउने होइन, अप्ठ्यारोपन तोडेर सहज संवाद थाल्ने जनाउँछ।",
        en: "Breaking the ice eases discomfort rather than provoking conflict.",
      },
      c: { ne: "यसको तापक्रम नियन्त्रणसँग सम्बन्ध छैन।", en: "Unrelated to climate control." },
    },
    explanation: {
      ne: "**Break the ice** को अर्थ नयाँ समूहमा संकोच र मौनता तोडी **सहज परिचय/संवाद सुरु गर्नु** हो।",
      en: "**To break the ice** means easing awkward shyness so people converse freely.",
    },
  },
  {
    nodeCode: "eng-w-speaking-vocab",
    title: "Wave 42 English #14 — Hedging language in diplomatic disagreement",
    difficulty: 3,
    marks: 1,
    tags: ["english-track", "speaking", "pragmatics"],
    ne: "टिम बैठकमा सहकर्मीको प्रस्तावप्रति विनम्र र व्यावसायिक असहमति (Diplomatic Disagreement) जनाउन कुन वाक्य सबैभन्दा शिष्ट हुन्छ?",
    en: "Which expression models polite, professional **diplomatic disagreement** in a workplace discussion?",
    options: [
      optText(
        "a",
        "I see your point about speed, though we might also want to double-check the security trade-offs.",
        "I see your point about speed, though we might also want to double-check the security trade-offs.",
      ),
      optText(
        "b",
        "That idea makes zero sense—obviously you didn't think it through.",
        "That idea makes zero sense—obviously you didn't think it through.",
      ),
      optText("c", "Shut up and listen to my plan instead.", "Shut up and listen to my plan instead."),
      optText(
        "d",
        "Wrong! Everything you just said is useless.",
        "Wrong! Everything you just said is useless.",
      ),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "सीधा व्यक्तिगत आक्षेप (`makes zero sense`) ले सहकार्य बिगार्छ।",
        en: "Blunt dismissal escalates defensiveness.",
      },
      c: { ne: "`Shut up` आक्रामक र अशिष्ट भाषा हो।", en: "Aggressive commands breach workplace etiquette." },
      d: { ne: "सबै विचारलाई व्यर्थ भन्नु व्यावसायिक संस्कारविपरीत छ।", en: "Total invalidation harms team trust." },
    },
    explanation: {
      ne: "पहिले अर्काको बुँदा स्वीकार गरी (**I see your point...**) अनि `though / might` प्रयोग गर्नु परिपक्व **Hedging & Diplomacy** हो।",
      en: "Acknowledging merit first before hedging a counter-concern (**`I see your point..., though we might...`**) keeps discussions constructive.",
    },
  },
  {
    nodeCode: "eng-w-speaking-vocab",
    title: "Wave 42 English #15 — Silent letters ('k' in knight, 'b' in subtle)",
    difficulty: 4,
    marks: 1,
    tags: ["english-track", "pronunciation", "phonics"],
    ne: "उच्चारणका दृष्टिले **मौन व्यञ्जन (Silent Letters)** जोडी `subtle` र `psychology` मा उच्चारण नहुने अक्षरहरू क्रमशः कुन हुन्?",
    en: "Which letters remain silent when pronouncing **subtle** and **psychology** in standard English?",
    options: [
      optText("a", "`s` and `h`", "`s` and `h`"),
      optText(
        "b",
        "`b` (in *subtle*) and `p` (in *psychology*)",
        "`b` (in *subtle*) and `p` (in *psychology*)",
      ),
      optText("c", "`t` and `c`", "`t` and `c`"),
      optText("d", "`l` and `y`", "`l` and `y`"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "दुवै शब्दको सुरु र बीचमा `s` र `ch` ध्वनि उच्चारण हुन्छ।",
        en: "Both `s` and `/k/` (`ch`) are clearly pronounced.",
      },
      c: {
        ne: "`subtle` (/ˈsʌt.əl/) मा `t` उच्चारण हुन्छ; `b` मौन रहन्छ।",
        en: "`t` is sounded in *subtle*; `b` is silent.",
      },
      d: { ne: "अन्तिम `l` र `y` दुवै उच्चारण गरिन्छ।", en: "Both `l` and `y` are pronounced." },
    },
    explanation: {
      ne: "*subtle* (/ˈsʌt.əl/) मा **`b`** र *psychology* (/saɪˈkɒl.ə.dʒi/) मा सुरुको **`p`** उच्चारण गरिँदैनन्।",
      en: "Standard pronunciation drops **`b`** in *subtle* and **`p`** in *psychology*.",
    },
  },
  {
    nodeCode: "eng-w-speaking-vocab",
    title: "Wave 42 English #16 — Root word prefix 'bene-' vs 'mal-' semantic contrast",
    difficulty: 4,
    marks: 1,
    tags: ["english-track", "vocabulary", "etymology"],
    ne: "ल्याटिन मूल उपसर्ग `bene-` (राम्रो/हितकारी) र `mal-` (खराब/हानिकारक) अनुसार **Benevolent** र **Malicious** को अर्थभेद कुन हो?",
    en: "Using Latin roots `bene-` and `mal-`, what do **Benevolent** and **Malicious** mean respectively?",
    options: [
      optText("a", "दुवैको अर्थ 'क्रूर/खराब' हुन्छ", "Both mean cruel and harmful"),
      optText("b", "पहिले 'कन्जुस', दोस्रो 'उदार'", "Stingy and generous respectively"),
      optText(
        "c",
        "पहिले 'दयालु/परोपकारी (Kind & well-meaning)' र दोस्रो 'दुर्भावनापूर्ण/हानि पुर्‍याउन खोज्ने (Intending harm)'",
        "Well-meaning/charitable vs intending harm/spiteful",
      ),
      optText("d", "केवल 'अत्यन्त पुरानो'", "Both mean ancient"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`bene-` (benefit, benediction, benevolent) ले सधैं शुभ र भलाइ जनाउँछ।",
        en: "Root `bene-` means good/well.",
      },
      b: { ne: "उदार/परोपकारी गुण `benevolent` हो, कन्जुस होइन।", en: "Meaning is reversed." },
      d: { ne: "यी नैतिक नियत जनाउने शब्द हुन्, समय होइन।", en: "Neither relates to antiquity." },
    },
    explanation: {
      ne: "`bene` = भलाइ (**Benevolent** = परोपकारी/दयालु) र `mal` = खराब (**Malicious** = दुर्भावनायुक्त)।",
      en: "Latin **`bene-`** ('good') yields **Benevolent**, while **`mal-`** ('bad') yields **Malicious**.",
    },
  },
];

/**
 * Wave 42 Part E: Programming & Digital Skills Bank (16 bilingual MCQs).
 * Distribution across `prog-*`: 4 Easy, 6 Medium, 6 Hard | exact 4a / 4b / 4c / 4d.
 */
export const WAVE42_PROGRAMMING_QUESTIONS: BankQuestionSpec[] = [
  // 1-4 (a,b,c,d | diffs 2,3,4,3)
  {
    nodeCode: "prog-py-basics",
    title: "Wave 42 Programming #1 — Python list mutability vs tuple immutability",
    difficulty: 2,
    marks: 1,
    tags: ["programming", "python", "data-structures"],
    ne: "Python मा `items = (10, 20, 30)` टपल (Tuple) बनाइएपछि `items[0] = 99` चलाउँदा किन `TypeError` आउँछ?",
    en: "Why does Python raise a `TypeError` if you run `items[0] = 99` on `items = (10, 20, 30)`?",
    options: [
      optText(
        "a",
        "Python मा Tuple अपरिवर्तनीय (Immutable) हुने भएकाले तत्त्व साट्न मिल्दैन",
        "Tuples in Python are immutable and do not support item assignment",
      ),
      optText("b", "Tuple मा पूर्णसङ्ख्या राख्न नपाइने भएकाले", "Tuples cannot hold integers"),
      optText("c", "इन्डिक्सिङ `0` बाट होइन `1` बाट सुरु हुने भएकाले", "Tuple indexing starts at `1`"),
      optText("d", "Python ३ मा टपल हटाइसकिएकोले", "Tuples were removed from Python 3"),
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "Tuple ले जस्तोसुकै डेटा टाइप राख्न सक्छ।", en: "Tuples store heterogeneous types freely." },
      c: { ne: "Python अनुक्रमहरूको इन्डेक्स सधैं `0` बाट सुरु हुन्छ।", en: "Python uses 0-based indexing." },
      d: { ne: "Tuple Python को आधारभूत निर्मित प्रकार हो।", en: "Tuples remain a core built-in type." },
    },
    explanation: {
      ne: "`list` परिवर्तनशील (**Mutable**) हुन्छ भने `tuple` **Immutable** हुने भएकाले निर्माणपछि भित्री मान बदल्न मिल्दैन।",
      en: "Unlike mutable `list`, a Python `tuple` is **immutable**, rejecting in-place item reassignment.",
    },
  },
  {
    nodeCode: "prog-py-basics",
    title: "Wave 42 Programming #2 — Python list slicing behavior items[1:4]",
    difficulty: 3,
    marks: 1,
    tags: ["programming", "python", "slicing"],
    ne: "Python कोड `nums = [10, 20, 30, 40, 50]; print(nums[1:4])` चलाउँदा आउटपुट के आउँछ?",
    en: "What does `nums = [10, 20, 30, 40, 50]; print(nums[1:4])` print in Python?",
    options: [
      optText("a", "`[10, 20, 30, 40]`", "`[10, 20, 30, 40]`"),
      optText("b", "`[20, 30, 40]`", "`[20, 30, 40]`"),
      optText("c", "`[20, 30, 40, 50]`", "`[20, 30, 40, 50]`"),
      optText("d", "`[10, 20, 30]`", "`[10, 20, 30]`"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "सुरुवाती इन्डेक्स `1` (`20`) हो, `0` (`10`) होइन।",
        en: "Slice starts at index `1` (`20`), not `0`.",
      },
      c: {
        ne: "Python स्लाइस `[start:stop]` मा `stop` इन्डेक्स `4` (`50`) समावेश हुँदैन।",
        en: "End index `4` (`50`) is exclusive in Python slicing.",
      },
      d: { ne: "यो `nums[0:3]` को नतिजा हो।", en: "`[10, 20, 30]` corresponds to `nums[0:3]`." },
    },
    explanation: {
      ne: "स्लाइस `nums[1:4]` ले इन्डेक्स `1, 2, 3` (`[20, 30, 40]`) समेट्छ (अन्तिम `4` बाहेक)।",
      en: "Half-open slice `[1:4]` extracts indices `1, 2, 3`: **`[20, 30, 40]`**.",
    },
  },
  {
    nodeCode: "prog-py-applied",
    title: "Wave 42 Programming #3 — Dictionary get() safe key lookup without KeyError",
    difficulty: 4,
    marks: 1,
    tags: ["programming", "python", "dictionaries"],
    ne: "Python शब्दकोश `scores = {'Sita': 92}` बाट `'Hari'` खोज्दा प्रोग्राम क्र्यास (`KeyError`) नहोस् भनी पूर्वनिर्धारित मान `0` पाउन कुन तरिका सुरक्षित छ?",
    en: "In Python, given `scores = {'Sita': 92}`, which expression safely retrieves `'Hari'` returning default `0` without raising `KeyError`?",
    options: [
      optText("a", "`scores['Hari']`", "`scores['Hari']`"),
      optText("b", "`scores.pop('Hari')`", "`scores.pop('Hari')`"),
      optText("c", "`scores.get('Hari', 0)`", "`scores.get('Hari', 0)`"),
      optText("d", "`scores('Hari')`", "`scores('Hari')`"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`scores['Hari']` की नभेटिएमा सिधै `KeyError` फाल्छ।",
        en: "Bracket lookup raises `KeyError` on missing keys.",
      },
      b: {
        ne: "`pop('Hari')` मा पनि डिफल्ट नदिँदा `KeyError` आउँछ र भएमा डिलिट गर्छ।",
        en: "`pop` without fallback also raises `KeyError` and mutates the dict.",
      },
      d: { ne: "`dict` फंक्सन होइन, `()` बाट कल गर्न मिल्दैन।", en: "Dictionaries are not callable with `()`." },
    },
    explanation: {
      ne: "`dict.get(key, default)` ले की भए मान फर्काउँछ र नभए क्र्यास नगरी **`default` (`0`)** फर्काउँछ।",
      en: "**`scores.get('Hari', 0)`** returns `0` cleanly when `'Hari'` is absent.",
    },
  },
  {
    nodeCode: "prog-py-applied",
    title: "Wave 42 Programming #4 — Context manager 'with open(...)' automatic file closing",
    difficulty: 3,
    marks: 1,
    tags: ["programming", "python", "file-io"],
    ne: "Python मा फाइल पढ्दा वा लेख्दा `with open('data.txt', 'r') as f:` (Context Manager) प्रयोग गर्नुको मुख्य फाइदा के हो?",
    en: "What is the main advantage of opening files with Python's `with open('data.txt', 'r') as f:` block?",
    options: [
      optText("a", "फाइल स्वतः इन्क्रिप्ट हुन्छ", "Automatically encrypts the file contents"),
      optText("b", "केवल बाइनरी छवि मात्र खुल्छ", "Allows reading binary images only"),
      optText("c", "फाइलको साइज १० गुणाले घट्छ", "Compresses file size by 10x"),
      optText(
        "d",
        "ब्लक सकिँदा वा बीचैमा त्रुटि आए पनि फाइल ह्यान्डल स्वतः सुरक्षित रूपमा बन्द (`close()`) हुन्छ",
        "Automatically closes the file handle cleanly when exiting the block, even if an exception occurs",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: { ne: "`with` ले इन्क्रिप्सन गर्दैन।", en: "`with` manages resource cleanup, not encryption." },
      b: { ne: "`'r'` टेक्स्ट रिड मोड हो।", en: "`'r'` reads plain text by default." },
      c: { ne: "फाइल कम्प्रेसन हुँदैन।", en: "It performs zero compression." },
    },
    explanation: {
      ne: "`with` कन्टेक्स्ट म्यानेजरले संसाधन चुहावट (Resource leak) रोकी स्वचालित `f.close()` सुनिश्चित गर्छ।",
      en: "The `with` statement guarantees deterministic cleanup (`close()`) regardless of normal exit or exceptions.",
    },
  },

  // 5-8 (b,c,d,a | diffs 2,3,4,4)
  {
    nodeCode: "prog-web-core",
    title: "Wave 42 Programming #5 — Semantic HTML nav, main, article accessibility benefits",
    difficulty: 2,
    marks: 1,
    tags: ["programming", "web", "html"],
    ne: "आधुनिक HTML5 मा जताततै `<div>` मात्र राख्नुको सट्टा `<header>`, `<nav>`, `<main>` र `<footer>` जस्ता Semantic ट्याग प्रयोग गर्दा के फाइदा हुन्छ?",
    en: "Why should modern web apps prefer semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) over generic `<div>` tags everywhere?",
    options: [
      optText("a", "इन्टरनेट स्पीड स्वतः १०० Mbps बढ्छ", "Increases Wi-Fi router bandwidth"),
      optText(
        "b",
        "स्क्रिन–रिडर पहुँचयोग्यता (Accessibility) र सर्च इन्जिन SEO दुवैमा संरचना स्पष्ट हुन्छ",
        "Improves screen-reader accessibility and search-engine (SEO) document understanding",
      ),
      optText("c", "JavaScript बिना डेटाबेस चल्छ", "Connects straight to Postgres without JavaScript or APIs"),
      optText("d", "CSS लेख्नै पर्दैन", "Eliminates the need for CSS stylesheets"),
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "HTML मार्कअपले नेटवर्क राउटर गति बदल्दैन।", en: "Semantic tags do not alter ISP bandwidth." },
      c: {
        ne: "HTML मार्कअप भाषा हो, सर्भर/डेटाबेस इन्जिन होइन।",
        en: "HTML provides document structure, not DB transport.",
      },
      d: { ne: "लेआउट र दृश्य डिजाइनका लागि CSS अझै आवश्यक पर्छ।", en: "Styling still relies on CSS." },
    },
    explanation: {
      ne: "**Semantic HTML5** ले दृष्टिविहीन प्रयोगकर्ताका स्क्रिन–रिडर र गुगल क्रलरलाई पृष्ठको वास्तविक भूमिका बुझाउँछ।",
      en: "**Semantic HTML5** communicates clear landmark hierarchy to assistive technologies and search crawlers.",
    },
  },
  {
    nodeCode: "prog-web-core",
    title: "Wave 42 Programming #6 — CSS Flexbox main vs cross axis alignment",
    difficulty: 3,
    marks: 1,
    tags: ["programming", "web", "css", "flexbox"],
    ne: "CSS Flexbox कन्टेनरमा (`display: flex; flex-direction: row;`) आइटमहरूलाई तेर्सो मुख्य अक्ष (Main Axis) मा बराबर दूरीमा सजाउन कुन प्रॉपर्टी प्रयोग गरिन्छ?",
    en: "In a horizontal Flexbox container (`display: flex; flex-direction: row`), which property distributes child items along the Main Axis?",
    options: [
      optText("a", "`align-items`", "`align-items`"),
      optText("b", "`text-decoration`", "`text-decoration`"),
      optText("c", "`justify-content`", "`justify-content`"),
      optText("d", "`z-index`", "`z-index`"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "`align-items` ले Cross Axis (ठाडो अक्ष) मा पङ्क्तिबद्ध गर्छ।",
        en: "`align-items` aligns items perpendicular to the main axis (Cross Axis).",
      },
      b: {
        ne: "`text-decoration` ले अक्षरमा अन्डरलाइन आदि सजाउँछ।",
        en: "`text-decoration` styles underlines/strikes.",
      },
      d: {
        ne: "`z-index` ले स्ट्याकिङ तह (Stacking order) नियन्त्रण गर्छ।",
        en: "`z-index` controls 3D overlap order.",
      },
    },
    explanation: {
      ne: "**`justify-content`** ले Main Axis (`space-between`, `center`) र **`align-items`** ले Cross Axis मा तत्व मिलाउँछ।",
      en: "**`justify-content`** aligns items along the primary Flexbox axis.",
    },
  },
  {
    nodeCode: "prog-web-core",
    title: "Wave 42 Programming #7 — JavaScript strict equality === vs loose equality ==",
    difficulty: 4,
    marks: 1,
    tags: ["programming", "web", "javascript"],
    ne: "JavaScript मा `'5' == 5` र `'5' === 5` अभिव्यक्तिको नतिजा क्रमशः के हुन्छ?",
    en: "What do `'5' == 5` and `'5' === 5` evaluate to in JavaScript?",
    options: [
      optText("a", "`true, true`", "`true, true`"),
      optText("b", "`false, false`", "`false, false`"),
      optText("c", "`false, true`", "`false, true`"),
      optText(
        "d",
        "`true, false` — `===` ले मानसँगै डेटा टाइप पनि जाँच्ने भएकाले",
        "`true, false` because `===` checks both value and type without coercion",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`===` ले string `'5'` र number `5` को टाइप फरक भएकाले `false` दिन्छ।",
        en: "Strict `===` rejects matching a string with a number.",
      },
      b: {
        ne: "`==` ले अटो टाइप रूपान्तरण (Type coercion) गरी `'5'` लाई `5` मा बदल्ने हुँदा `true` हुन्छ।",
        en: "Loose `==` coerces `'5'` to `5`, returning `true`.",
      },
      c: { ne: "क्रम उल्टो पारिएको छ।", en: "Results are swapped." },
    },
    explanation: {
      ne: "`==` ले टाइप कन्भर्ट गर्छ (`true`); तर बगबाट बच्न सधैं टाइप–सुरक्षित **`===`** प्रयोग गरिन्छ जसले `'5' === 5` लाई **`false`** दिन्छ।",
      en: "`==` performs type coercion (`true`), whereas strict **`===`** requires matching type and value (**`false`**).",
    },
  },
  {
    nodeCode: "prog-core-dev",
    title: "Wave 42 Programming #8 — Git feature branch workflow vs force-pushing",
    difficulty: 4,
    marks: 1,
    tags: ["programming", "git", "version-control"],
    ne: "सफ्टवेयर टिममा नयाँ फिचर विकास गर्दा सुरक्षित र व्यवस्थित Git कार्यप्रवाह कुन हो?",
    en: "What is the recommended Git collaborative workflow when developing a new feature?",
    options: [
      optText(
        "a",
        "`main` बाट अलग फिचर ब्रान्च बनाई साना परमाणविक कमिट गर्ने, टेस्ट पास भएपछि Pull Request मार्फत मर्ज गर्ने",
        "Create a dedicated feature branch off `main`, commit atomic tested changes, and merge via reviewed Pull Request",
      ),
      optText(
        "b",
        "टेस्ट नचलाईकन सिधै `git push --force origin main` चलाउने",
        "Force-push untested edits straight to `main`",
      ),
      optText(
        "c",
        "`.env` पासवर्ड र `node_modules` पनि कमिटमा हाल्ने",
        "Commit `.env` secrets and `node_modules`",
      ),
      optText(
        "d",
        "एउटै commit भित्र सम्पूर्ण वर्षको कोड परिवर्तन हालेर सन्देश 'update' लेख्ने",
        "Bundle months of changes in one commit labeled 'update'",
      ),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "`main` मा बलपूर्वक पुस गर्दा सहकर्मीको इतिहास मेटिन्छ र प्रोडक्सन भत्किन्छ।",
        en: "Force-pushing `main` overwrites teammates' commits and breaks stability.",
      },
      c: {
        ne: "गोप्य `.env` साँचोहरू सार्वजनिक रिपोमा कहिल्यै हालिँदैनन्।",
        en: "Never commit secret credentials or generated artifacts.",
      },
      d: {
        ne: "अस्पष्ट विशाल कमिटले बग खोज्न र रोलब्याक गर्न कठिन बनाउँछ।",
        en: "Monolithic commits prevent clean code review and `git bisect`.",
      },
    },
    explanation: {
      ne: "**Feature Branch + Atomic Commits + Automated Checks + Code Review** ले प्रोडक्सन `main` सधैं डिप्लोय–योग्य राख्छ।",
      en: "Isolated **feature branches** + passing CI + **Pull Request review** keep `main` clean and deployable.",
    },
  },

  // 9-12 (c,d,a,b | diffs 2,3,4,3)
  {
    nodeCode: "prog-core-dev",
    title: "Wave 42 Programming #9 — HTTP status codes 200, 401, 404, 500 meaning",
    difficulty: 2,
    marks: 1,
    tags: ["programming", "http", "apis"],
    ne: "REST API प्रतिक्रियामा HTTP स्टेटस कोड **404** र **500** ले क्रमशः के जनाउँछन्?",
    en: "In REST API responses, what do HTTP status codes **404** and **500** indicate respectively?",
    options: [
      optText("a", "सफल अनुरोध र नया डेटा निर्माण", "Success and Created"),
      optText("b", "स्थायी रिडाइरेक्ट र अनधिकृत पहुँच", "Permanent Redirect and Unauthorized"),
      optText(
        "c",
        "मागिएको स्रोत फेला परेन (`Not Found`) र आन्तरिक सर्भर त्रुटि (`Internal Server Error`)",
        "`Not Found` (missing resource) and `Internal Server Error` (unhandled server failure)",
      ),
      optText("d", "ब्राउजर क्यास पूर्ण र इन्टरनेट बन्द", "Browser cache full and offline"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "सफल (`200 OK`) र निर्माण (`201 Created`) `2xx` शृङ्खलामा पर्दछन्।",
        en: "Success codes belong to the `2xx` range.",
      },
      b: {
        ne: "स्थायी रिडाइरेक्ट `301` र अनधिकृत `401` हो।",
        en: "Redirect is `3xx` and Unauthorized is `401`.",
      },
      d: { ne: "यी मानक IETF HTTP स्टेटस परिभाषा होइनन्।", en: "Not standard HTTP semantics." },
    },
    explanation: {
      ne: "`4xx` क्लाइन्ट त्रुटि (**`404 Not Found`**) र `5xx` सर्भर–पक्षीय असफलता (**`500 Internal Server Error`**) का सङ्केत हुन्।",
      en: "**`404`** signals missing route/resource on client query; **`500`** signals an unhandled server crash.",
    },
  },
  {
    nodeCode: "prog-core-dev",
    title: "Wave 42 Programming #10 — Binary search O(log n) sorted prerequisite",
    difficulty: 3,
    marks: 1,
    tags: ["programming", "algorithms", "binary-search"],
    ne: "एरे (Array) मा $O(\\log n)$ समय जटिलतामा चल्ने **Binary Search** एल्गोरिदम लागू गर्न अनिवार्य पूर्वशर्त के हो?",
    en: "What strict precondition must an array satisfy before **Binary Search** ($O(\\log n)$) can run accurately on it?",
    options: [
      optText("a", "सबै तत्त्व ऋणात्मक हुनुपर्छ", "All numbers must be negative"),
      optText("b", "एरेको लम्बाइ अभाज्य सङ्ख्या हुनुपर्छ", "Array length must be prime"),
      optText("c", "तत्त्वहरू पूर्ण रूपमा अनियमित (Unsorted) हुनुपर्छ", "Elements must be shuffled randomly"),
      optText(
        "d",
        "एरे पहिले नै क्रमबद्ध (Sorted — आरोही वा अवरोही) हुनुपर्छ",
        "The array must already be Sorted (monotonic order)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "Binary Search जुनसुकै तुलनीय मानमा चल्छ, ऋणात्मक हुनैपर्दैन।",
        en: "Values can be positive, negative, or alphabetical.",
      },
      b: { ne: "जुनसुकै साइजको क्रमबद्ध एरेमा काम गर्छ।", en: "Works on any array length $n$." },
      c: {
        ne: "अव्यवस्थित (Unsorted) एरेमा मध्यविन्दु तुलना गरेर आधा भाग फाल्न मिल्दैन।",
        en: "Unsorted arrays require $O(n)$ Linear Search.",
      },
    },
    explanation: {
      ne: "**Sorted (क्रमबद्ध)** डेटामा मात्र मध्यतत्त्व तुलना गरी प्रत्येक चरणमा खोज क्षेत्र आधा ($n/2$) घटाउन सकिन्छ।",
      en: "Halving the search window relies entirely on **monotonic sorted ordering**.",
    },
  },
  {
    nodeCode: "prog-core-dev",
    title: "Wave 42 Programming #11 — Parameterized SQL queries prevent SQL Injection",
    difficulty: 4,
    marks: 1,
    tags: ["programming", "security", "sql-injection"],
    ne: "ब्याकएन्ड API बाट PostgreSQL/MySQL क्वेरी चलाउँदा **SQL Injection (SQLi)** आक्रमण रोक्ने सबैभन्दा भरपर्दो प्रविधि कुन हो?",
    en: "What is the definitive engineering defense against **SQL Injection (SQLi)** vulnerabilities in backend database queries?",
    options: [
      optText(
        "a",
        "प्यारामिटराइज्ड क्वेरी / Prepared Statements प्रयोग गरी डेटा र SQL आदेश अलग राख्नु",
        "Using Parameterized Queries (Prepared Statements) so user input never executes as SQL syntax",
      ),
      optText(
        "b",
        'प्रयोगकर्ताको इनपुट सिधै स्ट्रिङ जोडेर (`"SELECT ... " + user`) पठाउने',
        "Concatenating raw user strings directly into SQL queries",
      ),
      optText("c", "वेबपेजमा दायाँ–क्लिक (Right-click) बन्द गर्ने", "Disabling right-click in frontend CSS/JS"),
      optText("d", "डेटाबेस पासवर्ड सादा टेक्स्टमा फ्रन्टएन्डमा राख्ने", "Storing DB passwords in client-side JS"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "सिधा String Concatenation नै SQL Injection उत्पन्न गर्ने मुख्य कमजोरी हो।",
        en: "Direct string interpolation creates SQLi vulnerabilities.",
      },
      c: {
        ne: "UI बाट दायाँ–क्लिक रोक्दा API अनुरोधमा कुनै सुरक्षा मिल्दैन।",
        en: "UI restrictions never stop direct HTTP payloads.",
      },
      d: {
        ne: "क्लाइन्ट कोडमा पासवर्ड राख्नु गम्भीर सुरक्षा जोखिम हो।",
        en: "Exposing secrets client-side destroys all security.",
      },
    },
    explanation: {
      ne: "**Parameterized Queries** (वा Drizzle/ORM बाइन्डिङ) ले प्रयोगकर्ताको इनपुटलाई कोड होइन केवल लिटरल डेटा का रूपमा मात्र लिन्छ।",
      en: "**Prepared Statements** bind parameters safely as inert data rather than executable SQL commands.",
    },
  },
  {
    nodeCode: "prog-office-core",
    title: "Wave 42 Programming #12 — Spreadsheet Excel VLOOKUP / XLOOKUP lookup function",
    difficulty: 3,
    marks: 1,
    tags: ["programming", "office-tools", "spreadsheets"],
    ne: "Excel वा Google Sheets मा विद्यार्थीको Roll No. का आधारमा अर्को तालिकाबाट उसको अङ्क स्वचालित तानेर राख्न कुन फंक्सन प्रयोग गरिन्छ?",
    en: "Which spreadsheet formula automatically searches for a student's Roll No. in a table and retrieves their matching score?",
    options: [
      optText("a", "`=SUM(A1:A10)`", "`=SUM(A1:A10)`"),
      optText(
        "b",
        "`=VLOOKUP(roll, table_range, col_index, FALSE)` (वा `XLOOKUP`)",
        "`=VLOOKUP(roll, table_range, col_index, FALSE)` (or `XLOOKUP`)",
      ),
      optText("c", "`=UPPER(A1)`", "`=UPPER(A1)`"),
      optText("d", "`=TODAY()`", "`=TODAY()`"),
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "`SUM` ले सङ्ख्याहरू जोड्छ, तालिका खोज्दैन।", en: "`SUM` totals numeric ranges." },
      c: { ne: "`UPPER` ले अक्षरलाई ठुलो (Capital) बनाउँछ।", en: "`UPPER` transforms text casing." },
      d: { ne: "`TODAY()` ले आजको मिति दिन्छ।", en: "`TODAY()` outputs the current system date." },
    },
    explanation: {
      ne: "**`VLOOKUP(..., FALSE)`** वा आधुनिक **`XLOOKUP`** ले मुख्य की मिलाई exact मिल्ने सम्बन्धित कोलम मान तान्छ।",
      en: "**`VLOOKUP(..., FALSE)`** (exact match) and **`XLOOKUP`** fetch related columns dynamically by lookup key.",
    },
  },

  // 13-16 (d,a,b,c | diffs 2,3,4,4)
  {
    nodeCode: "prog-office-core",
    title: "Wave 42 Programming #13 — Absolute cell reference $A$1 when dragging formulas",
    difficulty: 2,
    marks: 1,
    tags: ["programming", "office-tools", "spreadsheets"],
    ne: "Excel सूत्र तल तान्दा (Auto-fill / Drag) कर दर रहेको कोठा `B1` सरेर `B2, B3` नबनोस् भनी स्थिर राख्न कुन 'Absolute Reference' प्रयोग गरिन्छ?",
    en: "When dragging an Excel formula downward, how do you lock tax-rate cell `B1` so it does NOT shift to `B2, B3`?",
    options: [
      optText("a", "`#B#1`", "`#B#1`"),
      optText("b", "`@B@1`", "`@B@1`"),
      optText("c", "`&B&1`", "`&B&1`"),
      optText("d", "`$B$1`", "`$B$1`"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "`#` त्रुटि र स्पिल सन्दर्भ चिह्न हो, Absolute कोठा लक होइन।",
        en: "`#` is not Excel's absolute cell anchor.",
      },
      b: { ne: "`@` इम्प्लिसिट इन्टरसेक्सन चिह्न हो।", en: "`@` denotes implicit intersection." },
      c: { ne: "`&` पाठ जोड्ने अपरेटर हो।", en: "`&` concatenates text strings." },
    },
    explanation: {
      ne: "कोलम र पङ्क्ति दुवै अगाडि डलर चिह्न (**`$B$1`**) राख्दा **Absolute Cell Reference** बनेर सूत्र तान्दा पनि सन्दर्भ स्थिर रहन्छ।",
      en: "Prefixing **`$`** before column and row (**`$B$1`**) creates an Absolute Reference fixed across copies.",
    },
  },
  {
    nodeCode: "prog-office-core",
    title: "Wave 42 Programming #14 — Keyboard shortcuts Ctrl+Shift+V paste values & Ctrl+Z undo",
    difficulty: 3,
    marks: 1,
    tags: ["programming", "office-tools", "productivity"],
    ne: "Word/Google Docs र स्प्रेडसिटमा बाहिरी वेबसाइटको रङ्ग/फन्ट नल्याई **केवल सादा पाठ वा मान (Plain Text / Values)** मात्र पेस्ट गर्ने मानक सर्टकट कुन हो?",
    en: "Which keyboard shortcut pastes copied content as **Plain Text / Unformatted Values**, stripping external web fonts and colors?",
    options: [
      optText(
        "a",
        "`Ctrl + Shift + V` (`Cmd + Shift + V` Mac मा)",
        "`Ctrl + Shift + V` (`Cmd + Shift + V` on Mac)",
      ),
      optText("b", "`Ctrl + P`", "`Ctrl + P`"),
      optText("c", "`Ctrl + W`", "`Ctrl + W`"),
      optText("d", "`Ctrl + A`", "`Ctrl + A`"),
    ],
    correct: "a",
    whyWrong: {
      b: { ne: "`Ctrl + P` प्रिन्ट आदेश हो।", en: "`Ctrl + P` opens Print." },
      c: { ne: "`Ctrl + W` हालको ट्याब वा कागजात बन्द गर्छ।", en: "`Ctrl + W` closes the active tab/document." },
      d: { ne: "`Ctrl + A` सम्पूर्ण सामग्री छनोट (`Select All`) गर्छ।", en: "`Ctrl + A` selects all text." },
    },
    explanation: {
      ne: "**`Ctrl + Shift + V`** ले मूल रङ्ग, आकार र HTML ढाँचा हटाई सफा सादा पाठ/मान मात्र पेस्ट गर्छ।",
      en: "**`Ctrl/Cmd + Shift + V`** pastes plain unformatted text cleanly.",
    },
  },
  {
    nodeCode: "prog-office-core",
    title: "Wave 42 Programming #15 — Slide design 6x6 rule for clear presentations",
    difficulty: 4,
    marks: 1,
    tags: ["programming", "office-tools", "presentations"],
    ne: "प्रभावकारी PowerPoint / Google Slides प्रस्तुतीकरण निर्माणमा **'6×6 Rule'** ले के सुझाउँछ?",
    en: "In professional slide design (PowerPoint / Google Slides), what does the **'6×6 Rule'** recommend?",
    options: [
      optText(
        "a",
        "हरेक स्लाइडमा छवटा फरक चम्किला रङ्ग र छवटा अलग फन्ट राख्ने",
        "Using 6 bright backgrounds and 6 distinct fonts per slide",
      ),
      optText(
        "b",
        "प्रति स्लाइड अधिकतम ६ बुँदा र प्रति बुँदा करिब ६ शब्द मात्र राखी दृश्य र श्रोता ध्यान स्पष्ट राख्ने",
        "Limiting each slide to ~6 bullet points with ~6 words per bullet to keep audiences focused",
      ),
      optText("c", "हरेक वाक्य पूरा प्याराग्राफमा कपी–पेस्ट गर्ने", "Pasting 6 full paragraphs per slide"),
      optText("d", "केवल ६ सेकेन्डमा पूरै प्रस्तुति सिध्याउने", "Finishing the entire deck in 6 seconds"),
    ],
    correct: "b",
    whyWrong: {
      a: { ne: "धेरै रङ्ग र फन्टले स्लाइड भद्दा र पढ्न कठिन बनाउँछ।", en: "Visual clutter breaks readability." },
      c: {
        ne: "स्लाइड भरि पाठ कोचेमा दर्शक पढ्न अल्मलिन्छन् र वक्ताको कुरा सुन्दैनन्।",
        en: "Walls of text split audience attention.",
      },
      d: { ne: "यो समय सीमा होइन, पठनीयताको नियम हो।", en: "It governs visual density, not duration." },
    },
    explanation: {
      ne: "कम शब्द, स्पष्ट दृश्य/चार्ट र पर्याप्त खाली स्थान (Whitespace) ले स्लाइड आकर्षक र स्मरणयोग्य बनाउँछ।",
      en: "The **6×6 Rule** prevents overcrowded text walls so slides support spoken delivery visually.",
    },
  },
  {
    nodeCode: "prog-office-core",
    title: "Wave 42 Programming #16 — Two-Factor Authentication (2FA) defense benefit",
    difficulty: 4,
    marks: 1,
    tags: ["programming", "cybersecurity", "2fa"],
    ne: "इमेल, बैंकिङ र क्लाउड खातामा पासवर्डसँगै **Two-Factor Authentication (2FA — Authenticator / Passkey)** अन गर्दा के सुरक्षा मिल्छ?",
    en: "How does enabling **Two-Factor Authentication (2FA)** significantly strengthen cloud, banking, and email security?",
    options: [
      optText("a", "पासवर्ड जतिसुकै कमजोर '123456' राखे पनि पुग्छ", "Makes weak passwords safe without updating"),
      optText("b", "कम्प्युटरको RAM साइज दोब्बर बढाउँछ", "Doubles physical RAM memory"),
      optText(
        "c",
        "पासवर्ड चुहावट भए पनि दोस्रो भौतिक प्रमाण (OTP वा हार्डवेयर साँचो) बिना ह्याकरले खाता खोल्न सक्दैन",
        "Even if a password is leaked, attackers cannot log in without the second possession/biometric factor",
      ),
      optText("d", "इन्टरनेट बिना नै सबै वेबसाइट डाउनलोड गरिदिन्छ", "Downloads websites offline automatically"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "अद्वितीय बलियो पासवर्ड + 2FA दुवै तह सँगै प्रयोग गर्नुपर्छ।",
        en: "Strong unique passwords + 2FA work as defense-in-depth.",
      },
      b: {
        ne: "प्रमाणिकरण सुरक्षा र हार्डवेयर मेमोरी फरक विषय हुन्।",
        en: "Authentication does not modify hardware RAM.",
      },
      d: {
        ne: "2FA ले खाता पहुँच प्रमाणित गर्छ, अफलाइन क्यासिङ होइन।",
        en: "2FA protects login access, not offline caching.",
      },
    },
    explanation: {
      ne: "**2FA** ले 'केही थाहा भएको' (पासवर्ड) सँगै 'केही आफूसँग भएको' (फोन/Authenticator/Passkey) जोडेर फिसिङ जोखिम ९९%+ घटाउँछ।",
      en: "**2FA** pairs knowledge (password) with possession/biometrics, neutralizing most credential-stuffing attacks.",
    },
  },
];

/**
 * Wave 42 Part F: Bachelor & Career Readiness Bank (16 bilingual MCQs).
 * Distribution across `bac-cs-core`, `bac-mgmt-core`, `bac-career-core`: 4E, 6M, 6H | 4a/4b/4c/4d.
 */
export const WAVE42_BACHELOR_QUESTIONS: BankQuestionSpec[] = [
  // 1-4 (a,b,c,d | diffs 2,3,4,3)
  {
    nodeCode: "bac-cs-core",
    title: "Wave 42 Bachelor #1 — Hash table O(1) average lookup & Stack LIFO",
    difficulty: 2,
    marks: 1,
    tags: ["bachelor", "cs", "dsa"],
    ne: "डेटा संरचना (Data Structures) मा **Stack (LIFO)** ले कुन क्रममा तत्त्व निकाल्छ र कुन डेटा संरचनाले की–भ्यालु खोजमा औसत $O(1)$ समय दिन्छ?",
    en: "In Data Structures, which order does a **Stack** enforce, and which structure delivers $O(1)$ average-case key lookup?",
    options: [
      optText(
        "a",
        "LIFO (Last-In First-Out) र Hash Table / Hash Map",
        "LIFO (Last-In First-Out) and Hash Table",
      ),
      optText("b", "FIFO र Linked List", "FIFO and Linked List"),
      optText("c", "FIFO र Binary Search Tree", "FIFO and Binary Search Tree"),
      optText("d", "यादृच्छिक र Bubble Sort", "Random order and Bubble Sort"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "FIFO (First-In First-Out) Queue को नियम हो र Linked List मा खोजी $O(n)$ लाग्छ।",
        en: "FIFO belongs to Queues, and Linked List lookup takes $O(n)$.",
      },
      c: {
        ne: "सन्तुलित BST मा खोज $O(\\log n)$ हुन्छ, $O(1)$ होइन।",
        en: "Balanced BST lookup runs in $O(\\log n)$.",
      },
      d: {
        ne: "Bubble Sort सर्टिङ एल्गोरिदम हो, की–भ्यालु भण्डार होइन।",
        en: "Bubble Sort is a sorting algorithm, not a map structure.",
      },
    },
    explanation: {
      ne: "**Stack** (Function Call Stack, Undo) **LIFO** मा चल्छ र **Hash Table** ले ह्यासिङमार्फत औसत **$O(1)$** खोज दिन्छ।",
      en: "**Stacks** follow **LIFO**, while **Hash Tables** achieve **$O(1)$** average-time lookup.",
    },
  },
  {
    nodeCode: "bac-cs-core",
    title: "Wave 42 Bachelor #2 — Deadlock Coffman's four necessary conditions",
    difficulty: 3,
    marks: 1,
    tags: ["bachelor", "cs", "operating-systems", "deadlock"],
    ne: "अपरेटिङ सिस्टममा प्रक्रियाहरूबीच **Deadlock** उत्पन्न हुन आवश्यक चार Coffman सर्तहरूमा तलका मध्ये कुन पर्दछ?",
    en: "Which condition is one of Coffman's four necessary conditions for **Deadlock** in Operating Systems?",
    options: [
      optText("a", "असीमित मेमोरी (Infinite RAM)", "Infinite virtual memory"),
      optText(
        "b",
        "Mutual Exclusion, Hold and Wait, No Preemption, र Circular Wait",
        "Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait",
      ),
      optText("c", "CPU मल्टी–कोर क्लक स्पिड टर्बो", "Dynamic CPU turbo-boost clocking"),
      optText("d", "स्वचालित प्रिएम्प्टिभ राउन्ड–रोबिन प्रिइम्पसन", "Automatic full resource preemption"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "Deadlock सीमित संसाधन (प्रिन्टर, लक/म्युटेक्स) प्रतीक्षा चक्रका कारण आउँछ।",
        en: "Deadlocks arise over contended finite locks/resources.",
      },
      c: { ne: "घडी गतिले Deadlock तय गर्दैन।", en: "Clock speed is unrelated to lock cycles." },
      d: {
        ne: "Preemption अनुमति भएमा Deadlock सर्त भङ्ग भई टर्छ, सिर्जना हुँदैन।",
        en: "Preemption breaks deadlock rather than causing it.",
      },
    },
    explanation: {
      ne: "यी चारैवटा सर्त (**Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait**) एकैसाथ पूरा भए मात्र Deadlock हुन्छ।",
      en: "Deadlock requires all four Coffman conditions simultaneously; breaking any one prevents it.",
    },
  },
  {
    nodeCode: "bac-cs-core",
    title: "Wave 42 Bachelor #3 — ACID database Transaction Isolation & Atomicity",
    difficulty: 4,
    marks: 1,
    tags: ["bachelor", "cs", "dbms", "acid"],
    ne: "बैंक खाता स्थानान्तरणमा डेबिट सफल तर क्रेडिट असफल भएमा सम्पूर्ण कारोबार पूर्ववत् (Rollback) गरी आंशिक भ्रष्टाचार रोक्ने **ACID** गुण कुन हो?",
    en: "In a bank transfer where debit succeeds and credit fails, which **ACID** property rolls back the entire transaction ('All or Nothing')?",
    options: [
      optText("a", "Availability (उपलब्धता)", "Availability"),
      optText("b", "Compression (संकुचन)", "Compression"),
      optText("c", "Atomicity (परमाणविकता — All or Nothing)", "Atomicity (All or Nothing)"),
      optText("d", "Partitioning", "Horizontal Partitioning"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "Availability CAP प्रमेयको वितरण गुण हो, ACID को चार अक्षरभित्र पर्दैन।",
        en: "Availability is part of the CAP theorem, not ACID.",
      },
      b: { ne: "Compression भण्डारण अनुकूलन हो।", en: "Compression shrinks storage volume." },
      d: {
        ne: "Partitioning तालिका विभाजन प्रविधि हो।",
        en: "Partitioning splits tables across shards/ranges.",
      },
    },
    explanation: {
      ne: "**Atomicity** ले कारोबार कि त शतप्रतिशत सम्पन्न (**Commit**) हुन्छ कि त शून्य (**Rollback**) हुन्छ भन्ने सुनिश्चित गर्छ।",
      en: "**Atomicity** guarantees all operations commit together or abort cleanly via rollback.",
    },
  },
  {
    nodeCode: "bac-cs-core",
    title: "Wave 42 Bachelor #4 — DNS resolution vs HTTPS TLS handshake latency",
    difficulty: 3,
    marks: 1,
    tags: ["bachelor", "cs", "networking"],
    ne: "ब्राउजरमा `neponix.com` टाइप गर्दा डोमेन नामलाई सर्भरको IP ठेगानामा रूपान्तरण गर्ने प्रोटोकल कुन हो र सुरक्षित HTTP सञ्चार कुन पोर्ट/लेयरमा हुन्छ?",
    en: "Which protocol maps human domain names (`neponix.com`) to IP addresses, and which default TCP port serves HTTPS encrypted traffic?",
    options: [
      optText("a", "DHCP र पोर्ट 21", "DHCP and port 21"),
      optText("b", "SMTP र पोर्ट 25", "SMTP and port 25"),
      optText("c", "ARP र पोर्ट 22", "ARP and port 22"),
      optText("d", "DNS (Domain Name System) र पोर्ट 443", "DNS (Domain Name System) and port 443"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "DHCP ले LAN मा IP ठेगाना बाँड्छ र पोर्ट 21 FTP हो।",
        en: "DHCP assigns local IPs and port 21 is FTP.",
      },
      b: { ne: "SMTP (port 25) इमेल पठाउने प्रोटोकल हो।", en: "SMTP sends email on port 25." },
      c: {
        ne: "ARP ले स्थानीय सञ्जालमा IP बाट MAC ठेगाना खोज्छ र पोर्ट 22 SSH हो।",
        en: "ARP resolves local MACs and port 22 is SSH.",
      },
    },
    explanation: {
      ne: "**DNS** ले डोमेन नामको IP खोज्छ र **HTTPS** ले TLS मार्फत पोर्ट **443** मा सुरक्षित वेब संवाद गर्छ।",
      en: "**DNS** resolves domain names to IP addresses, and **HTTPS** serves TLS-encrypted HTTP on port **443**.",
    },
  },

  // 5-8 (b,c,d,a | diffs 2,3,4,4)
  {
    nodeCode: "bac-cs-core",
    title: "Wave 42 Bachelor #5 — Docker container vs full Virtual Machine isolation",
    difficulty: 2,
    marks: 1,
    tags: ["bachelor", "cs", "devops", "docker"],
    ne: "परम्परागत भर्चुअल मेसिन (VM) को तुलनामा **Docker Container** किन अत्यन्त छिटो स्टार्ट हुने र कम मेमोरी खपत गर्ने हुन्छ?",
    en: "Why do **Docker Containers** boot in milliseconds with far lower RAM overhead than traditional full Virtual Machines?",
    options: [
      optText(
        "a",
        "प्रत्येक कन्टेनरले अलग–अलग ४ GB को Guest OS कर्नेल चलाउने भएकाले",
        "Each container boots a full separate 4 GB Guest OS kernel",
      ),
      optText(
        "b",
        "कन्टेनरहरूले होस्ट Linux कर्नेल साझा गर्दै namespaces र cgroups मार्फत एप र लाइब्रेरी मात्र अलग (Isolate) गर्ने भएकाले",
        "Containers share the host OS kernel while isolating user-space dependencies via namespaces & cgroups",
      ),
      optText("c", "कन्टेनर CPU र RAM बिना नै चल्ने भएकाले", "Containers run without CPU or RAM"),
      optText(
        "d",
        "Docker ले केवल स्ट्याटिक HTML मात्र चलाउन मिल्ने भएकाले",
        "Docker executes only static HTML files",
      ),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "पूर्ण Guest OS कर्नेल बूट गर्ने काम त VM (Hypervisor) को हो, कन्टेनरको होइन।",
        en: "Booting separate guest OS kernels is what VMs do.",
      },
      c: {
        ne: "कन्टेनरले होस्ट संसाधन cgroups सीमाभित्र प्रयोग गर्छ।",
        en: "Containers consume host CPU/RAM within cgroup quotas.",
      },
      d: {
        ne: "Docker ले Node API, Python, Postgres, Caddy आदि सबै चलाउँछ।",
        en: "Containers run arbitrary backend services and databases.",
      },
    },
    explanation: {
      ne: "**Docker** ले हाइपरभाइजर र Guest OS हटाएर होस्ट कर्नेल साझा गर्ने हुनाले हल्का, पोर्टेबल र तीव्र हुन्छ।",
      en: "**Containers** share the host kernel using OS namespaces/cgroups, eliminating hypervisor and guest-OS bloat.",
    },
  },
  {
    nodeCode: "bac-mgmt-core",
    title: "Wave 42 Bachelor #6 — Financial Current Ratio liquidity computation",
    difficulty: 3,
    marks: 1,
    tags: ["bachelor", "management", "finance", "ratios"],
    ne: "एक कम्पनीको चालु सम्पत्ति (Current Assets) रु. ४,००,००० र चालु दायित्व (Current Liabilities) रु. २,००,००० छ भने **Current Ratio** कति हुन्छ?",
    en: "A company reports Current Assets of Rs. 400,000 and Current Liabilities of Rs. 200,000. Compute its **Current Ratio**.",
    options: [
      optText("a", "$0.5 : 1$", "$0.5 : 1$"),
      optText("b", "$1.5 : 1$", "$1.5 : 1$"),
      optText("c", "$2 : 1$", "$2 : 1$"),
      optText("d", "$4 : 1$", "$4 : 1$"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "$0.5:1$ दायित्वलाई सम्पत्तिले उल्टो भाग गर्दा आउँछ।",
        en: "$0.5:1$ flips numerator and denominator.",
      },
      b: { ne: "$400,000 / 200,000 = 2.0$ हुन्छ, १.५ होइन।", en: "$400,000 / 200,000 = 2.0$, not $1.5$." },
      d: {
        ne: "$4:1$ त रु. १,००,००० दायित्व हुँदा मात्र आउँछ।",
        en: "$4:1$ corresponds to liabilities of Rs. 100,000.",
      },
    },
    explanation: {
      ne: "$\\text{Current Ratio} = \\frac{\\text{Current Assets}}{\\text{Current Liabilities}} = \\frac{4,00,000}{2,00,000} = \\mathbf{2 : 1}$ (मानक स्वस्थ तरलता)।",
      en: "$\\text{Current Ratio} = 400,000 / 200,000 = \\mathbf{2 : 1}$.",
    },
  },
  {
    nodeCode: "bac-mgmt-core",
    title: "Wave 42 Bachelor #7 — Capital Budgeting Net Present Value (NPV > 0) rule",
    difficulty: 4,
    marks: 1,
    tags: ["bachelor", "management", "corporate-finance", "npv"],
    ne: "पुँजीगत बजेटिङ (Capital Budgeting) मा कुनै परियोजना स्वीकार गर्न **Net Present Value (NPV)** निर्णय नियम के हो?",
    en: "Under the Net Present Value (NPV) capital budgeting criterion, when should a standalone investment project be accepted?",
    options: [
      optText("a", "$\\text{NPV} < 0$ हुँदा मात्र", "Only when $\\text{NPV} < 0$"),
      optText(
        "b",
        "जब प्रारम्भिक लगानी (Outflow) भविष्यको नगद प्रवाहको वर्तमान मूल्यभन्दा दोब्बर हुन्छ",
        "When initial cash outlay is double PV of inflows",
      ),
      optText("c", "पेब्याक अवधि १०० वर्ष नाघ्दा", "Whenever payback exceeds 100 years"),
      optText(
        "d",
        "जब $\\text{NPV} > 0$ हुन्छ (अर्थात् $\\text{PV(Inflows)} > \\text{Initial Outlay}$, जसले सेयरधनीको सम्पत्ति बढाउँछ)",
        "Whenever $\\text{NPV} > 0$ ($\text{PV of inflows} > \\text{initial outlay}$, adding shareholder wealth)",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$\\text{NPV} < 0$ भएको परियोजनाले पुँजी लागत (WACC) समेत उठाउन नसकी मूल्य घटाउँछ।",
        en: "Negative NPV destroys firm value.",
      },
      b: {
        ne: "Outflow दोब्बर भएमा $\\text{NPV}$ ऋणात्मक हुन्छ।",
        en: "Excessive outlay produces negative NPV.",
      },
      c: {
        ne: "अत्यधिक लामो पेब्याक जोखिमपूर्ण र अस्वीकार्य हुन्छ।",
        en: "Unbounded payback ignores liquidity and time value.",
      },
    },
    explanation: {
      ne: "$\\text{IRR} > \\text{Cost of Capital}$ सँग मिल्ने **$\\text{NPV} > 0$** परियोजनाले व्यवसायको वास्तविक शुद्ध मूल्य वृद्धि गर्छ।",
      en: "A positive **$\\text{NPV} > 0$** confirms discounted cash inflows exceed cost, increasing firm value.",
    },
  },
  {
    nodeCode: "bac-mgmt-core",
    title: "Wave 42 Bachelor #8 — Break-Even Point (BEP) units from fixed cost & CM",
    difficulty: 4,
    marks: 1,
    tags: ["bachelor", "management", "cost-volume-profit", "bep"],
    ne: "एक स्टार्टअपको स्थिर लागत (Fixed Cost) रु. २,००,०००, प्रति एकाइ बिक्री मूल्य रु. ५०० र प्रति एकाइ परिवर्तनशील लागत रु. ३०० छ भने **Break-Even Point (BEP)** कति एकाइ हुन्छ?",
    en: "A startup has Fixed Costs of Rs. 200,000, Selling Price of Rs. 500/unit, and Variable Cost of Rs. 300/unit. Calculate its Break-Even Point (BEP) in units.",
    options: [
      optText("a", "$1,000$ एकाइ", "$1,000$ units"),
      optText("b", "$400$ एकाइ", "$400$ units"),
      optText("c", "$2,000$ एकाइ", "$2,000$ units"),
      optText("d", "$250$ एकाइ", "$250$ units"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "$400$ त बिक्री मूल्य ५०० ले भाग गर्दा आउँछ; परिवर्तनशील लागत घटाएर Contribution Margin (२००) ले भाग गर्नुपर्छ।",
        en: "$400$ divides by Price ($500$) instead of Contribution Margin ($500 - 300 = 200$).",
      },
      c: {
        ne: "$2,000$ तब आउँछ जब CM १०० मात्र हुन्छ।",
        en: "$2,000$ assumes a contribution margin of Rs. 100.",
      },
      d: { ne: "$2,00,000 / (500 + 300) = 250$ होइन, $P - V$ गरिन्छ।", en: "Do not add $P + V$." },
    },
    explanation: {
      ne: "$\\text{CM/unit} = 500 - 300 = रु.\\ 200 \\implies \\text{BEP} = \\frac{2,00,000}{200} = \\mathbf{1,000}$ एकाइ।",
      en: "Contribution Margin $= 500 - 300 = \\text{Rs. } 200/\\text{unit}$; $\\text{BEP} = 200,000 / 200 = \\mathbf{1,000\\text{ units}}$.",
    },
  },

  // 9-12 (c,d,a,b | diffs 2,3,4,3)
  {
    nodeCode: "bac-mgmt-core",
    title: "Wave 42 Bachelor #9 — Marketing 4Ps McCarthy core mix",
    difficulty: 2,
    marks: 1,
    tags: ["bachelor", "management", "marketing"],
    ne: "ई. जेरोम म्याकार्थीद्वारा प्रतिपादित परम्परागत मार्केटिङ मिश्रण (**Marketing Mix 4Ps**) भित्र कुन चार तत्व पर्दछन्?",
    en: "Which four variables comprise E. Jerome McCarthy's classic **Marketing Mix (4Ps)**?",
    options: [
      optText("a", "Profit, Payroll, Politics, Paperwork", "Profit, Payroll, Politics, Paperwork"),
      optText("b", "Plan, Produce, Pay, Pause", "Plan, Produce, Pay, Pause"),
      optText(
        "c",
        "Product, Price, Place (Distribution), र Promotion",
        "Product, Price, Place, and Promotion",
      ),
      optText("d", "Patent, Tax, Audit, Export", "Patent, Tax, Audit, Export"),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "यी आन्तरिक प्रशासनिक शब्द हुन्, मार्केटिङ 4Ps होइनन्।",
        en: "Internal admin items are not the Marketing 4Ps.",
      },
      b: { ne: "यस्तो मानक मार्केटिङ फ्रेमवर्क छैन।", en: "Not McCarthy's 4Ps." },
      d: { ne: "कर र अडिट वित्त/कानुन कार्य हुन्।", en: "Tax/audit are legal-accounting functions." },
    },
    explanation: {
      ne: "**Product (उत्पादन), Price (मूल्य), Place (वितरण स्थान) र Promotion (प्रवर्द्धन)** बजार रणनीतिका आधारभूत **4Ps** हुन्।",
      en: "**Product, Price, Place, and Promotion** constitute the foundational **4Ps** of marketing.",
    },
  },
  {
    nodeCode: "bac-mgmt-core",
    title: "Wave 42 Bachelor #10 — Pearson correlation coefficient r bounds [-1, +1]",
    difficulty: 3,
    marks: 1,
    tags: ["bachelor", "management", "statistics", "correlation"],
    ne: "दुई चरहरूबीचको रैखिक सम्बन्ध नाप्ने कार्ल पियरसन सहसम्बन्ध गुणांक (Correlation Coefficient $r$) को सम्भावित दायरा सधैं कति भित्र रहन्छ?",
    en: "Within what exact mathematical bounds does Pearson's linear correlation coefficient $r$ always lie?",
    options: [
      optText("a", "$0$ देखि $+100$ सम्म", "$0$ to $+100$"),
      optText("b", "$-\\infty$ देखि $+\\infty$ सम्म", "$-\\infty$ to $+\\infty$"),
      optText("c", "केवल $0$ देखि $+1$ सम्म", "$0$ to $+1$ only"),
      optText("d", "$-1$ देखि $+1$ सम्म ($-1 \\le r \\le +1$)", "$-1$ to $+1$ inclusive ($-1 \\le r \\le +1$)"),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "$r$ एक मानकीकृत शुद्ध अङ्क हो, प्रतिशत होइन।",
        en: "$r$ is normalized within unit bounds, not percentages.",
      },
      b: {
        ne: "सहप्रसरण (Covariance) असीमित भए पनि $r$ मानक विचलनले भाग गरी $-1\\text{–}+1$ मा राखिन्छ।",
        en: "Covariance is unbounded, whereas $r$ is standardized between $-1$ and $+1$.",
      },
      c: {
        ne: "विपरीत/ऋणात्मक सहसम्बन्ध (जस्तै मूल्य बढ्दा माग घट्नु) मा $r$ ऋणात्मक ($-1$ सम्म) हुन्छ।",
        en: "Inverse relationships produce negative values down to $-1$.",
      },
    },
    explanation: {
      ne: "$r = +1$ पूर्ण धनात्मक, $r = 0$ रैखिक सम्बन्ध नभएको, र $r = -1$ पूर्ण ऋणात्मक सहसम्बन्ध हो; अतः **$-1 \\le r \\le +1$**।",
      en: "Correlation **$r$** spans **$-1$** (perfect inverse) through **$0$** (none) to **$+1$** (perfect direct).",
    },
  },
  {
    nodeCode: "bac-career-core",
    title: "Wave 42 Bachelor #11 — STAR framework for behavioral job interviews",
    difficulty: 4,
    marks: 1,
    tags: ["bachelor", "career", "interviews"],
    ne: "टेक वा म्यानेजमेन्ट जागिरको व्यवहारगत अन्तर्वार्ता (Behavioral Interview) मा उत्तर व्यवस्थित गर्न प्रयोग गरिने **STAR** विधिको पूरा रूप के हो?",
    en: "What does the **STAR** framework stand for when structuring compelling answers in behavioral job interviews?",
    options: [
      optText(
        "a",
        "Situation (परिस्थिति), Task (जिम्मेवारी), Action (आफ्नो कदम), Result (मापनयोग्य नतिजा)",
        "Situation, Task, Action, Result",
      ),
      optText("b", "Salary, Title, Allowance, Retirement", "Salary, Title, Allowance, Retirement"),
      optText("c", "Study, Test, Apply, Repeat", "Study, Test, Apply, Repeat"),
      optText("d", "Skill, Typing, Age, Resume", "Skill, Typing, Age, Resume"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "पारिश्रमिक/पद तलब वार्तामा आउँछ, अनुभव कथामा होइन।",
        en: "Compensation terms do not structure behavioral stories.",
      },
      c: {
        ne: "यो परीक्षा अध्ययन चक्र हो, अन्तर्वार्ता कथाढाँचा होइन।",
        en: "This is not the behavioral interview STAR method.",
      },
      d: {
        ne: "STAR ले विगतका वास्तविक समस्या–समाधान अनुभव बयान गर्छ।",
        en: "STAR highlights past problem-solving impact.",
      },
    },
    explanation: {
      ne: "**Situation $\\to$ Task $\\to$ Action $\\to$ Result** (खासगरी 'मैले के कदम चालेँ र कति % सुधार भयो') ले अन्तर्वार्ताकारलाई स्पष्ट प्रमाण दिन्छ।",
      en: "**Situation, Task, Action, Result** anchors interview stories in concrete individual actions and measurable outcomes.",
    },
  },
  {
    nodeCode: "bac-career-core",
    title: "Wave 42 Bachelor #12 — IELTS Writing Task 1 & 2 vs Academic integrity citation",
    difficulty: 3,
    marks: 1,
    tags: ["bachelor", "career", "research", "plagiarism"],
    ne: "स्नातक अनुसन्धान पत्र वा SOP लेख्दा अरूको विचार वा वाक्य स्रोत उल्लेख नगरी आफ्नै भनी प्रस्तुत गर्ने गम्भीर प्राज्ञिक त्रुटिलाई के भनिन्छ र त्यसबाट कसरी बचिन्छ?",
    en: "Presenting another author's words or ideas without attribution in academic research is called what, and how is it prevented?",
    options: [
      optText("a", "ब्रेइनस्टर्मिङ; बिनासन्दर्भ कपी गरेर", "Brainstorming; by copying without references"),
      optText(
        "b",
        "साहित्यिक चोरी (Plagiarism); सही पाराफ्रेजिङ तथा APA/IEEE मानक उद्धरण (Citation) प्रयोग गरेर",
        "Plagiarism; prevented via accurate paraphrasing and APA/IEEE in-text citations",
      ),
      optText("c", "सारसंक्षेप (Proofreading); फन्ट बदलेर", "Proofreading; by changing font family"),
      optText("d", "सूचीकरण (Indexing); मिति हटाएर", "Indexing; by omitting dates"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "बिनासन्दर्भ कपी गर्नु प्राज्ञिक अनुशासन उल्लङ्घन हो।",
        en: "Uncited copying violates academic integrity.",
      },
      c: {
        ne: "फन्ट बदल्दैमा वा हिज्जे जाँच्दैमा स्रोत चोरी माफ हुँदैन।",
        en: "Reformatting fonts does not cure missing citations.",
      },
      d: {
        ne: "स्रोत मिति र लेखक नाम स्पष्ट उल्लेख गर्नैपर्छ।",
        en: "Author/year metadata are mandatory in citations.",
      },
    },
    explanation: {
      ne: "**Plagiarism** बाट जोगिन मूल अर्थ बुझेर आफ्नै शब्दमा लेख्नु (Paraphrasing) र **APA/MLA/IEEE Citation** दिनु अनिवार्य छ।",
      en: "Avoid **Plagiarism** through genuine synthesis/paraphrasing paired with proper **APA/IEEE citations**.",
    },
  },

  // 13-16 (d,a,b,c | diffs 2,3,4,4)
  {
    nodeCode: "bac-career-core",
    title: "Wave 42 Bachelor #13 — Active Recall + Spaced Repetition memory science",
    difficulty: 2,
    marks: 1,
    tags: ["bachelor", "career", "study-skills"],
    ne: "एबिङहाउस बिर्सने वक्र (Forgetting Curve) विरुद्ध दीर्घकालीन स्मरणशक्ति बनाउन कुन दुई सिकाइ प्रविधि वैज्ञानिक रूपमा सर्वाधिक प्रभावी मानिन्छन्?",
    en: "Which pair of cognitive study strategies is scientifically proven most effective against Ebbinghaus's Forgetting Curve?",
    options: [
      optText(
        "a",
        "निरन्तर १० घण्टा एउटै पाना हाईलाइट गर्ने मात्र",
        "Highlighting the same textbook page for 10 straight hours",
      ),
      optText("b", "परीक्षाको अघिल्लो रात मात्र रट्ने (Cramming)", "All-night cramming only before the exam"),
      optText(
        "c",
        "भिडियो २x गतिमा हेरेर प्रश्न अभ्यास नगरी बन्द गर्ने",
        "Watching lectures passively without any self-testing",
      ),
      optText(
        "d",
        "सक्रिय स्मरण (Active Recall — पुस्तिका नहेरी प्रश्न हल) र अन्तराल पुनरावृत्ति (Spaced Repetition)",
        "Active Recall (self-testing without notes) and Spaced Repetition over growing intervals",
      ),
    ],
    correct: "d",
    whyWrong: {
      a: {
        ne: "केवल हाईलाइट र पुनःपठनले 'परिचितताको भ्रम' (Illusion of Competence) मात्र दिन्छ।",
        en: "Passive re-reading and highlighting create only a false illusion of fluency.",
      },
      b: {
        ne: "अघिल्लो रात रटेको सामग्री केही दिनमै तीव्र गतिमा बिर्सिन्छ।",
        en: "Cramming fails to consolidate long-term memory traces.",
      },
      c: {
        ne: "अभ्यास परीक्षा बिना निष्क्रिय सुनुवाइले अवधारणा धारण कमजोर बनाउँछ।",
        en: "Passive viewing yields weak recall on exam day.",
      },
    },
    explanation: {
      ne: "Neponix स्मार्ट अभ्यास प्रणालीजस्तै **Active Recall** + **Spaced Repetition** ले मस्तिष्कका सिन्याप्टिक मार्ग बलियो बनाउँछ।",
      en: "Combining retrieval practice (**Active Recall**) with **Spaced Repetition** sharply flattens the forgetting curve.",
    },
  },
  {
    nodeCode: "bac-career-core",
    title: "Wave 42 Bachelor #14 — Nepal OCR company registration & PAN/VAT compliance",
    difficulty: 3,
    marks: 1,
    tags: ["bachelor", "career", "nepal-business"],
    ne: "नेपालमा प्राइभेट लिमिटेड कम्पनी कानुनी रूपमा दर्ता गर्ने मुख्य निकाय र कर दर्ता प्रमाणपत्र क्रमशः कुन हुन्?",
    en: "In Nepal, which government authority legally incorporates a Private Limited Company, and what tax registration follows at IRD?",
    options: [
      optText(
        "a",
        "कम्पनी रजिष्ट्रारको कार्यालय (OCR) मा कम्पनी दर्ता र आन्तरिक राजस्व विभाग (IRD) बाट PAN/VAT दर्ता",
        "Office of the Company Registrar (OCR) incorporation followed by IRD PAN/VAT registration",
      ),
      optText("b", "केवल वडा कार्यालयमा मौखिक जानकारी", "Verbal notice to ward office only"),
      optText("c", "नेपाल दूरसञ्चार प्राधिकरण", "Nepal Telecommunications Authority"),
      optText("d", "केवल यातायात व्यवस्था कार्यालय", "Department of Transport Management"),
    ],
    correct: "a",
    whyWrong: {
      b: {
        ne: "पब्लिक वा प्राइभेट लिमिटेड कम्पनी कम्पनी ऐन २०६३ बमोजिम OCR मा दर्ता हुनैपर्छ।",
        en: "Corporate incorporation falls under the Companies Act at OCR.",
      },
      c: {
        ne: "NTA टेलिकम नियामक हो, कम्पनी दर्ता निकाय होइन।",
        en: "NTA regulates telecom spectrum, not general company incorporation.",
      },
      d: { ne: "यातायात कार्यालयले सवारी अनुमतिपत्र हेर्छ।", en: "DOTM handles driver licenses and vehicles." },
    },
    explanation: {
      ne: "कम्पनी ऐन अनुसार **OCR (Tripureshwor / online)** मा दर्तापछि स्थानीय वडा व्यवसाय दर्ता र **IRD (PAN / थ्रेसहोल्ड नाघेमा VAT)** अनिवार्य हुन्छ।",
      en: "Incorporation proceeds at the **Office of the Company Registrar (OCR)** before tax registration (**PAN/VAT**) at the **Inland Revenue Department (IRD)**.",
    },
  },
  {
    nodeCode: "bac-cs-core",
    title: "Wave 42 Bachelor #15 — Overfitting in Machine Learning training vs validation",
    difficulty: 4,
    marks: 1,
    tags: ["bachelor", "cs", "ai-ml"],
    ne: "मेसिन लर्निङ मोडेलले ट्रेनिङ डेटामा ९९\\% शुद्धता देखाए पनि नयाँ अनदेखा परीक्षण डेटा (Validation/Test Set) मा अत्यन्त कमजोर नतिजा दिन्छ भने त्यस समस्यालाई के भनिन्छ?",
    en: "When a Machine Learning model achieves $99\\%$ accuracy on training data yet fails badly on unseen test data, what phenomenon has occurred?",
    options: [
      optText("a", "अन्डरफिटिङ (Underfitting)", "Underfitting (High Bias)"),
      optText("b", "ओभरफिटिङ (Overfitting — High Variance)", "Overfitting (High Variance)"),
      optText("c", "डेटा नर्मलाइजेसन (Data Normalization)", "Feature Scaling"),
      optText("d", "शून्य ग्रेडिएन्ट कन्भर्जेन्स (Ideal Generalization)", "Ideal Generalization"),
    ],
    correct: "b",
    whyWrong: {
      a: {
        ne: "Underfitting मा मोडेल ट्रेनिङ र टेस्ट **दुवै** मा कमजोर हुन्छ।",
        en: "Underfitting performs poorly on BOTH training and test sets.",
      },
      c: {
        ne: "Feature scaling ले इनपुट दायरा मिलाउँछ, ओभरफिट त्रुटि होइन।",
        en: "Normalization preprocesses inputs cleanly.",
      },
      d: {
        ne: "Ideal generalization मा ट्रेनिङ र टेस्ट दुवैमा उच्च सटीकता रहन्छ।",
        en: "Good generalization closes the train–test accuracy gap.",
      },
    },
    explanation: {
      ne: "मोडेलले मूल ढाँचाभन्दा ट्रेनिङ डेटाको आवाज (Noise) कण्ठ पार्दा **Overfitting (High Variance)** हुन्छ; यसलाई Regularization/Dropout/बढी डेटाले रोक्छ।",
      en: "**Overfitting** memorizes training noise rather than generalizing—mitigated via regularization, cross-validation, or more data.",
    },
  },
  {
    nodeCode: "bac-career-core",
    title: "Wave 42 Bachelor #16 — Loksewa & Banking preparation balanced strategy",
    difficulty: 4,
    marks: 1,
    tags: ["bachelor", "career", "loksewa"],
    ne: "नेपालका लोकसेवा (प्रशासन/इन्जिनियरिङ) वा वाणिज्य बैंक परीक्षाको तयारीमा वस्तुगत प्रथम पत्र (IQ + GK) र विषयगत लिखित पत्र सन्तुलन गर्ने उत्तम तरिका कुन हो?",
    en: "What is the strongest preparation strategy for Nepal's Loksewa and public-bank competitive exams combining objective Phase 1 and subjective Phase 2 papers?",
    options: [
      optText(
        "a",
        "केवल सामान्य ज्ञान घोकेर लिखित उत्तर लेख्ने अभ्यास पूरै छाड्ने",
        "Memorizing GK facts alone while skipping timed essay writing",
      ),
      optText(
        "b",
        "प्रथम पत्र पास भएपछि मात्र मुख्य पाठ्यक्रम किताब खोल्ने",
        "Ignoring syllabus papers until after Phase 1 results release",
      ),
      optText(
        "c",
        "आधिकारिक पाठ्यक्रम अनुसार दैनिक समय–तालिका, समसामयिक अद्यावधिक, समयबद्ध लेखन अभ्यास (Outline + Facts) र मक टेस्ट विश्लेषण गर्ने",
        "Following the official syllabus timetable daily with current-affairs logs, timed analytical writing drills, and mock error analysis",
      ),
      optText(
        "d",
        "दैनिक १५ वटा फरक–फरक किताब बदलेर सर्फसरी पाना पल्टाउने",
        "Skimming 15 uncoordinated guides without practice mocks",
      ),
    ],
    correct: "c",
    whyWrong: {
      a: {
        ne: "प्रथम पत्र उत्तीर्ण भए पनि लिखित पत्रको समय–व्यवस्थापन र संवैधानिक–नीति विश्लेषणबिना अन्तिम छनोट असम्भव हुन्छ।",
        en: "Phase 2 descriptive papers decide final merit ranking and demand timed structure practice.",
      },
      b: {
        ne: "प्रथम र द्वितीय पत्र बीचको छोटो समयमा विशाल पाठ्यक्रम भ्याउन कठिन हुन्छ।",
        en: "Waiting until Phase 1 results leaves insufficient time for written mastery.",
      },
      d: {
        ne: "धेरै स्रोतभन्दा सीमित मानक किताब + बारम्बार लेखन र त्रुटि विश्लेषण (Mock review) प्रभावी हुन्छ।",
        en: "Deep mastery of core texts plus error logs beats scattered skimming.",
      },
    },
    explanation: {
      ne: "**आधिकारिक पाठ्यक्रम, सीमित विश्वसनीय सामग्री, समयबद्ध उत्तर–लेखन र `whyWrong` समीक्षा** प्रतिस्पर्धात्मक सफलताको कुञ्जी हो।",
      en: "**Official syllabus alignment, focused core notes, timed writing practice, and mistake analysis** drive competitive selection.",
    },
  },
];

/** Publishes all 100 Wave 42 Completion MCQs across all remaining platform subjects & tracks. */
export async function seedWave42PlatformCompletionBank(
  content: ContentService,
  people: StaffPool,
  seeNodes: Map<string, string>,
  primaryNodes: Map<string, string>,
  foundationsNodes: Map<string, string>,
  englishNodes: Map<string, string>,
  programmingNodes: Map<string, string>,
  bachelorNodes: Map<string, string>,
  stats: SeedStats,
  existingTitles: Map<string, string>,
): Promise<void> {
  await seedQuestionBank(content, people, seeNodes, WAVE42_SEE_HPE_POP_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(content, people, primaryNodes, WAVE42_PRIMARY_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(
    content,
    people,
    foundationsNodes,
    WAVE42_FOUNDATIONS_QUESTIONS,
    stats,
    existingTitles,
  );
  await seedQuestionBank(content, people, englishNodes, WAVE42_ENGLISH_QUESTIONS, stats, existingTitles);
  await seedQuestionBank(
    content,
    people,
    programmingNodes,
    WAVE42_PROGRAMMING_QUESTIONS,
    stats,
    existingTitles,
  );
  await seedQuestionBank(content, people, bachelorNodes, WAVE42_BACHELOR_QUESTIONS, stats, existingTitles);
}

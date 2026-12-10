import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  type DigitalTopicSpec,
  formulaCard,
  opt,
  p,
  publishDigitalTopics,
  quickCheck,
  type SeedStats,
  type StaffPool,
  step,
  table,
  whyWrong,
} from "./helpers.js";

/**
 * SEE Grade 10 Health & Physical Education (4 chapters) + Population Education (4 chapters)
 * complete interactive study kits (D-152), leaving all existing PDF documents untouched.
 */
export const SEE_HPE_POP_TOPICS: DigitalTopicSpec[] = [
  // ── Health & Physical Education (4 units) ────────────────────────────────────────────────
  {
    parentCode: "hpe-01-body-fitness",
    code: "hpe-01-t1",
    titleNe: "मानव शरीर प्रणाली र शारीरिक तन्दुरुस्तीका आधारहरू",
    titleEn: "Human Body Systems & Components of Physical Fitness",
    prefix: "SEE HPE Unit 1",
    lessonNe: [
      p(
        "{{शारीरिक तन्दुरुस्ती|Physical Fitness}} भन्नाले थकानबिना दैनिक कार्य सम्पन्न गर्दै आकस्मिक परिस्थितिका लागि अतिरिक्त ऊर्जा राख्ने क्षमता हो। मुटु–फोक्सो (Cardiorespiratory) सहनशीलता, मांसपेशी शक्ति, लचकता र शरीर संरचना (BMI) यसका मुख्य आधार हुन्।",
      ),
      formulaCard(
        "शारीरिक पिण्ड सूचकाङ्क (BMI)",
        "\\text{BMI} = \\frac{\\text{Weight (kg)}}{(\\text{Height in m})^2}",
        [
          { symbol: "< 18.5", meaning: "कम तौल (Underweight)" },
          { symbol: "18.5\\text{–}24.9", meaning: "स्वस्थ सामान्य तौल (Normal)" },
          { symbol: "\\ge 25.0", meaning: "अधिक तौल / मोटोपना जोखिम (Overweight / Obese)" },
        ],
        "SEE परीक्षामा तौल (kg) र उचाइ (cm बाट m मा बदल्ने) दिएर BMI गणना र स्वास्थ्य अवस्था वर्गीकरण सोधिन्छ।",
      ),
      quickCheck(
        "दैनिक दौड, पौडी र साइकल चलाउँदा कुन शारीरिक क्षमता सबैभन्दा बढी विकास हुन्छ ?",
        [
          { id: "a", text: "मुटु–फोक्सो सहनशीलता (Cardiorespiratory Endurance)" },
          { id: "b", text: "केवल हातको औँलाको लचकता" },
          { id: "c", text: "हड्डीको लम्बाइ वृद्धि मात्र" },
        ],
        "a",
        "निरन्तर एरोबिक व्यायामले अक्सिजन आपूर्ति गर्ने मुटु र फोक्सोको क्षमता (**Cardiorespiratory Endurance**) बढाउँछ।",
        "अक्सिजन प्रयोग हुने लामो अवधिको व्यायाम (Aerobic exercise) सम्झनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Physical Fitness|शारीरिक तन्दुरुस्ती}} is the capacity to perform daily tasks energetically with reserve stamina for emergencies. Core health-related components include **cardiorespiratory endurance**, **muscular strength**, **flexibility**, and **healthy body composition (BMI)**.",
      ),
      formulaCard(
        "Body Mass Index (BMI)",
        "\\text{BMI} = \\frac{\\text{Weight (kg)}}{(\\text{Height in m})^2}",
        [
          { symbol: "< 18.5", meaning: "Underweight" },
          { symbol: "18.5\\text{–}24.9", meaning: "Normal healthy range" },
          { symbol: "\\ge 25.0", meaning: "Overweight / Obesity risk" },
        ],
        "Always convert height from cm to meters before squaring in SEE numerical questions.",
      ),
      quickCheck(
        "Which fitness component is primarily developed by sustained jogging, swimming, or cycling?",
        [
          { id: "a", text: "Cardiorespiratory Endurance" },
          { id: "b", text: "Static finger flexibility only" },
          { id: "c", text: "Bone length elongation only" },
        ],
        "a",
        "Continuous aerobic exercise strengthens the heart and lungs to deliver oxygen efficiently (**Cardiorespiratory Endurance**).",
        "Think about sustained oxygen-dependent aerobic workouts.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**Warm-up** ले रक्तसञ्चार र मांसपेशी तापक्रम बिस्तारै बढाउँछ भने **Cool-down** ले व्यायामपछि धड्कन सामान्य बनाउँछ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Warm-ups** prepare muscles and prevent tears, while **cool-downs** safely return heart rate to baseline.",
      ),
    ],
    exampleNe: [
      p("यदि एक विद्यार्थीको तौल $60\\text{ kg}$ र उचाइ $1.6\\text{ m}$ छ भने BMI गणना गर्नुहोस्।"),
      step(1, "**उचाइको वर्ग:** $(1.6)^2 = 2.56\\text{ m}^2$।"),
      step(
        2,
        "**भाग र वर्गीकरण:** $\\text{BMI} = \\frac{60}{2.56} \\approx \\mathbf{23.44\\text{ kg/m}^2}$ ($18.5\\text{–}24.9$ भित्र सामान्य स्वस्थ तौल)।",
      ),
    ],
    exampleEn: [
      p(
        "Compute the BMI and health category for a student weighing $60\\text{ kg}$ with height $1.6\\text{ m}$.",
      ),
      step(1, "**Square height:** $(1.6)^2 = 2.56\\text{ m}^2$."),
      step(
        2,
        "**Divide and classify:** $\\text{BMI} = 60 / 2.56 \\approx \\mathbf{23.44\\text{ kg/m}^2}$ (Normal healthy weight).",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("एरोबिक व्यायाम सुरु गर्नुअघि शरीर तताउने **Warm-up** को मुख्य वैज्ञानिक लाभ के हो?")],
      en: [
        p(
          "What is the primary physiological benefit of performing a proper **Warm-up** before vigorous exercise?",
        ),
      ],
      options: [
        opt(
          "a",
          "मांसपेशीमा रक्तसञ्चार र तापक्रम बिस्तारै बढाई चोटपटक र मर्काइ जोखिम घटाउँछ",
          "Gradually raises muscle temperature and blood flow, preventing strains and injuries",
        ),
        opt("b", "तत्कालै मुटुको धड्कन शून्यमा झार्छ", "Drops resting heart rate to zero immediately"),
        opt("c", "शरीरबाट सबै पानी र खनिज हटाउँछ", "Eliminates body water and electrolytes"),
        opt("d", "जोर्नीको लचकता पूर्ण रूपमा घटाउँछ", "Eliminates joint mobility permanently"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "वार्मअपले धड्कन शून्य होइन बिस्तारै सुरक्षित व्यायाम स्तरमा पुर्‍याउँछ।",
            en: "Warm-ups smoothly elevate heart rate rather than dropping it.",
          },
          c: {
            ne: "जलयोजन (Hydration) व्यायामभरि कायम राख्नुपर्छ।",
            en: "Hydration must be preserved before and during workouts.",
          },
          d: {
            ne: "वार्मअप र हल्का स्ट्रेचिङले जोर्नीको लचकता बढाउँछ।",
            en: "Warm-ups enhance flexibility and joint lubrication.",
          },
        }),
        explanation: {
          ne: [p("**Warm-up** ले मांसपेशी लचिलो बनाई चोटपटक र मांसपेशी तन्किने (Muscle tear) जोखिम रोक्छ।")],
          en: [
            p(
              "A gradual **warm-up** primes blood circulation and muscle elasticity, sharply reducing sprains and muscle tears.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "hpe-02-nutrition-diseases",
    code: "hpe-02-t1",
    titleNe: "सन्तुलित आहार, सूक्ष्म पोषकतत्व र रोग नियन्त्रण",
    titleEn: "Balanced Diet, Micronutrients & Communicable vs Non-Communicable Diseases",
    prefix: "SEE HPE Unit 2",
    lessonNe: [
      p(
        "{{सन्तुलित आहार|Balanced Diet}} ले उमेर, लिङ्ग र शारीरिक श्रम अनुसार कार्बोहाइड्रेट, प्रोटिन, चिल्लो, भिटामिन, खनिज र पानी उचित अनुपातमा दिन्छ। सूक्ष्म पोषकतत्वको कमीले **कुपोषण (Malnutrition)** — जस्तै आइरन कमीले रक्तअल्पता र आयोडिन कमीले गलगाँड — निम्त्याउँछ।",
      ),
      table(
        ["पोषकतत्व / रोग वर्ग", "प्रमुख स्रोत / कारक", "कमीको रोग वा रोकथाम"],
        [
          ["भिटामिन A", "गाजर, हरियो सागपात, पाकेको फर्सी", "रतन्धो (Night Blindness) रोकथाम"],
          ["आयोडिन (Iodine)", "आयोडिनयुक्त नुन (दुई बालबालिका चिह्न)", "गलगाँड (Goitre) र सुस्त मनस्थिति रोकथाम"],
          ["सर्ने रोग (Communicable)", "जीवाणु/विषाणु — क्षयरोग (TB), हैजा, डेङ्गी", "खोप, स्वच्छ पानी, झुल र सरसफाइ"],
          ["नसर्ने रोग (NCDs)", "अस्वस्थ जीवनशैली — मधुमेह, उच्च रक्तचाप", "दैनिक व्यायाम, कम नुन/चिनी र धूम्रपान त्याग"],
        ],
        "पोषण र रोग रोकथाम तालिका",
      ),
      quickCheck(
        "शरीरमा **भिटामिन C** को दीर्घकालीन कमीले गिजाबाट रगत बग्ने कुन रोग लाग्छ ?",
        [
          { id: "a", text: "स्कर्भी (Scurvy)" },
          { id: "b", text: "रिकेट्स (Rickets)" },
          { id: "c", text: "बेरीबेरी (Beriberi)" },
        ],
        "a",
        "**भिटामिन C (Ascorbic Acid)** को कमीले **स्कर्भी (Scurvy)** हुन्छ; रिकेट्स भिटामिन D र बेरीबेरी भिटामिन B1 को कमीले हुन्छ।",
        "अमला, कागती र सुन्तलामा पाइने भिटामिन सम्झनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "A {{Balanced Diet|सन्तुलित आहार}} supplies carbohydrates, proteins, healthy fats, vitamins, minerals, and water in right proportions. Micronutrient deficiencies trigger disorders like **anemia (iron)**, **goitre (iodine)**, and **night blindness (vitamin A)**.",
      ),
      table(
        ["Nutrient / Disease Class", "Sources / Causes", "Deficiency or Prevention"],
        [
          ["Vitamin A", "Carrots, spinach, ripe pumpkin", "Prevents Night Blindness"],
          ["Iodine", "Iodized salt ('Two Children' logo)", "Prevents Goitre & cretinism"],
          ["Communicable Diseases", "Pathogens — TB, Cholera, Dengue", "Vaccination, safe water, sanitation"],
          [
            "Non-Communicable (NCDs)",
            "Lifestyle — Diabetes, Hypertension",
            "Exercise, low salt/sugar, zero tobacco",
          ],
        ],
        "Nutrition & Disease Prevention Summary",
      ),
      quickCheck(
        "Chronic deficiency of **Vitamin C** causes bleeding gums and slow wound healing, known as:",
        [
          { id: "a", text: "Scurvy" },
          { id: "b", text: "Rickets" },
          { id: "c", text: "Beriberi" },
        ],
        "a",
        "**Vitamin C** deficiency causes **Scurvy**; Vitamin D deficiency causes Rickets and Vitamin B1 causes Beriberi.",
        "Think of citrus fruits and amla.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "आयोडिनयुक्त नुनको 'दुई बालबालिका चिह्न', स्वच्छ खानेपानी र पूर्ण खोप बाल स्वास्थ्यका मुख्य सुरक्षा कवच हुन्।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Iodized salt, full childhood vaccination, clean water, and active daily living protect against both malnutrition and NCDs.",
      ),
    ],
    exampleNe: [
      p("क्षयरोग (TB) र मधुमेह (Diabetes) बीचको मुख्य कारणगत फरक छुट्याउनुहोस्।"),
      step(
        1,
        "**क्षयरोग (सर्ने रोग):** जीवाणु (*Mycobacterium tuberculosis*) बाट हावाको थोपामार्फत सर्छ; DOTS उपचारबाट पूर्ण निको हुन्छ।",
      ),
      step(
        2,
        "**मधुमेह (नसर्ने रोग):** इन्सुलिन अभाव र अस्वस्थ जीवनशैलीका कारण उत्पन्न हुन्छ; सन्तुलित आहार र व्यायामबाट नियन्त्रण गरिन्छ।",
      ),
    ],
    exampleEn: [
      p("Contrast Tuberculosis (TB) and Diabetes Mellitus by cause and control."),
      step(
        1,
        "**Tuberculosis (Communicable):** Airborne bacterial infection cured via DOTS therapy and prevented with BCG.",
      ),
      step(
        2,
        "**Diabetes (Non-communicable):** Metabolic condition managed via balanced nutrition, physical activity, and medical care.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "झाडापखालाबाट हुने जलवियोजन (Dehydration) रोक्न विश्व स्वास्थ्य सङ्गठन (WHO) ले सिफारिस गरेको सर्वोत्तम उपाय कुन हो?",
        ),
      ],
      en: [
        p(
          "What is the WHO-recommended first-line treatment to prevent deadly dehydration from acute diarrhea?",
        ),
      ],
      options: [
        opt(
          "a",
          "सफा उमालेको पानीमा जीवनजल (ORS — नुन, चिनी र सफा पानीको सन्तुलित झोल) नियमित खुवाउने",
          "Oral Rehydration Solution (ORS) mixed in clean boiled water given frequently",
        ),
        opt("b", "बिरामीलाई पूरै पानी र झोलिलो खाना बन्द गर्ने", "Withholding all fluids and water completely"),
        opt("c", "अत्यधिक पिरो र चिल्लो तारेको खाना खुवाउने", "Feeding spicy deep-fried food"),
        opt(
          "d",
          "डाक्टरको सल्लाहबिना जथाभावी एन्टिबायोटिक खुवाउने",
          "Taking arbitrary antibiotics without diagnosis",
        ),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: { ne: "पानी रोक्नाले जलवियोजन झन् घातक बन्छ।", en: "Restricting fluids worsens fatal dehydration." },
          c: {
            ne: "पिरो/चिल्लो खानाले आन्द्रामा झन् जलन र पखाला बढाउँछ।",
            en: "Oily spicy food aggravates intestinal irritation.",
          },
          d: {
            ne: "भाइरल झाडापखालामा अनावश्यक एन्टिबायोटिकले काम गर्दैन।",
            en: "Unnecessary antibiotics fail against viral diarrhea and drive antimicrobial resistance.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**जीवनजल (ORS)** मा रहेको ग्लुकोज र सोडियमले आन्द्राबाट पानी छिटो सोसी शरीरको इलेक्ट्रोलाइट सन्तुलन जोगाउँछ।",
            ),
          ],
          en: [
            p(
              "**ORS** uses sodium–glucose co-transport in the small intestine to rapidly restore lost water and electrolytes.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "hpe-03-first-aid-safety",
    code: "hpe-03-t1",
    titleNe: "प्राथमिक उपचार (First Aid), ABC सिद्धान्त र सामुदायिक स्वास्थ्य",
    titleEn: "First Aid Principles, ABC Assessment & Community Health",
    prefix: "SEE HPE Unit 3",
    lessonNe: [
      p(
        "{{प्राथमिक उपचार|First Aid}} दुर्घटना वा आकस्मिक बिरामी पर्दा चिकित्सक आइपुग्नुअघि उपलब्ध साधनबाट जीवन बचाउन, अवस्था बिग्रन नदिन र छिटो स्वास्थ्य लाभ गराउन दिइने तत्काल सेवा हो। गम्भीर दुर्घटनामा **ABC** (Airway, Breathing, Circulation) जाँच प्राथमिकतामा रहन्छ।",
      ),
      callout(
        "tip",
        "प्राथमिक उपचारको स्वर्ण नियम (Golden Rules): १. घटनास्थल सुरक्षित पार्नुहोस्। २. Airway, Breathing र Circulation (ABC) जाँच्नुहोस्। ३. अधिक रक्तस्राव रोक्न सफा कपडाले सीधा थिच्नुहोस्। ४. जलेको घाउमा सफा चिसो बग्ने पानी हाल्नुहोस् (टुथपेस्ट वा मसी नलगाउनुहोस्)।",
      ),
      quickCheck(
        "आगो वा तातो पानीले सामान्य जलेको घाउमा प्राथमिक उपचारका रूपमा तुरुन्तै के गर्नुपर्छ ?",
        [
          { id: "a", text: "१५–२० मिनेट सफा चिसो बग्ने पानीले सेक्ने र सफा कपडाले ढाक्ने" },
          { id: "b", text: "घाउमा टुथपेस्ट, घिउ वा गोबर दल्ने" },
          { id: "c", text: "पानीका फोका (Blisters) सियोले फुटाइदिने" },
        ],
        "a",
        "चिसो बग्ने पानीले छालाको भित्री ताप घटाउँछ; टुथपेस्ट वा फोका फुटाउँदा सङ्क्रमण (Infection) फैलिन्छ।",
        "घाउमा सङ्क्रमण रोक्ने सुरक्षित विधि छान्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{First Aid|प्राथमिक उपचार}} is immediate emergency care given before professional medical help arrives to **preserve life**, **prevent worsening**, and **promote recovery**. Severe trauma triage starts with **ABC**: Airway, Breathing, and Circulation.",
      ),
      callout(
        "tip",
        "Essential First Aid Protocol: 1. Ensure scene safety. 2. Assess ABC (Airway, Breathing, Circulation). 3. Apply firm direct pressure with clean cloth for bleeding. 4. Cool minor burns under clean running water for 15–20 minutes (never apply oil or toothpaste).",
      ),
      quickCheck(
        "What is the medically approved immediate first aid for a minor thermal burn?",
        [
          { id: "a", text: "Cool under clean running water for 15–20 minutes and cover loosely" },
          { id: "b", text: "Rub toothpaste, butter, or ink onto the burn" },
          { id: "c", text: "Pop all blisters immediately with a pin" },
        ],
        "a",
        "Cool running water dissipates tissue heat safely, while pastes or popping blisters cause severe bacterial infection.",
        "Prioritize cooling and sterility.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "हाड भाँचिएको शङ्का लागे अङ्ग नबटारी **काठको पट्टी (Splint)** ले जोर्नीसहित स्थिर बनाएर अस्पताल लैजानुपर्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "For suspected limb fractures, immobilize across the joints above and below with a padded **splint** without forcing realignment.",
      ),
    ],
    exampleNe: [
      p("खेल मैदानमा साथीको खुट्टाको हाड भाँचिएको शङ्का लागे प्राथमिक उपचार कसरी गर्नुहुन्छ?"),
      step(
        1,
        "**स्थिर बनाउनुहोस् (Immobilize):** भाँचिएको अङ्ग नचलाई नरम कपडा र काठको पट्टी (Splint) ले बाँधेर स्थिर राख्नुहोस्।",
      ),
      step(2, "**अस्पताल लैजानुहोस्:** कपडामा बेरेको चिसो सेकाइ गर्दै तुरुन्त नजिकको स्वास्थ्य संस्था पुर्‍याउनुहोस्।"),
    ],
    exampleEn: [
      p("How should you assist a teammate with a suspected leg fracture on the school field?"),
      step(
        1,
        "**Immobilize:** Pad and splint the limb across both adjacent joints without attempting to force the bone straight.",
      ),
      step(
        2,
        "**Evacuate safely:** Apply a wrapped cold pack for swelling and transport promptly to hospital.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("सडक दुर्घटनामा बेहोस घाइतेको प्राथमिक उपचारमा **ABC** अक्षरहरूले क्रमशः के जनाउँछन्?")],
      en: [p("In emergency first aid assessment of an unconscious casualty, what does **ABC** stand for?")],
      options: [
        opt(
          "a",
          "Airway (श्वासमार्ग), Breathing (श्वासप्रश्वास), Circulation (रक्तसञ्चार)",
          "Airway, Breathing, Circulation",
        ),
        opt("b", "Ambulance, Bandage, Clinic", "Ambulance, Bandage, Clinic"),
        opt("c", "Acid, Base, Calcium", "Acid, Base, Calcium"),
        opt("d", "Antibiotic, Blood test, Checkup", "Antibiotic, Blood test, Checkup"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "ABC जीवन रक्षाको प्राथमिक शारीरिक परीक्षण क्रम हो।",
            en: "ABC refers to vital physiological checks, not transport logistics.",
          },
          c: {
            ne: "रसायनशास्त्रका शब्द प्राथमिक उपचारमा पर्दैनन्।",
            en: "Chemical terms are unrelated to trauma triage.",
          },
          d: {
            ne: "औषधि र प्रयोगशाला परीक्षण अस्पतालको कार्य हो।",
            en: "Medications and lab tests occur in clinics, not first-aid ABC.",
          },
        }),
        explanation: {
          ne: [
            p(
              "आकस्मिक प्राथमिक उपचारमा **Airway, Breathing, Circulation (ABC)** जाँच गरी मस्तिष्कमा अक्सिजन आपूर्ति सुरक्षित गरिन्छ।",
            ),
          ],
          en: [
            p(
              "**Airway, Breathing, Circulation (ABC)** prioritizes oxygen delivery to the brain and control of catastrophic bleeding.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "hpe-04-sports-yoga",
    code: "hpe-04-t1",
    titleNe: "एथलेटिक्स, प्रमुख खेल नियम र अष्टाङ्ग योग",
    titleEn: "Athletics, Team Sports Rules & Ashtanga Yoga",
    prefix: "SEE HPE Unit 4",
    lessonNe: [
      p(
        "{{एथलेटिक्स|Athletics}} लाई खेलकुदकी जननी भनिन्छ जसमा ट्र्याक इभेन्ट (दौड, रिले) र फिल्ड इभेन्ट (जम्प र थ्रो) पर्दछन्। यस्तै पतञ्जलिद्वारा प्रतिपादित **अष्टाङ्ग योग** (यम, नियम, आसन, प्राणायाम, प्रत्याहार, धारणा, ध्यान र समाधि) ले शरीर र मनको एकीकृत विकास गर्छ।",
      ),
      table(
        ["खेल / योग विधा", "मानक खेलाडी / पक्ष", "मुख्य नियम वा लाभ"],
        [
          ["भलिबल (नेपालको राष्ट्रिय खेल)", "कोर्टमा ६ जना प्रति टिम", "अधिकतम ३ टचमा बल विपक्षी कोर्टमा कटाउने"],
          ["फुटबल (Football)", "मैदानमा ११ जना प्रति टिम", "९० मिनेट (४५+४५) खेल, गोलकिपरबाहेक हात प्रयोग निषेध"],
          ["प्राणायाम (Pranayama)", "अनुलोम–विलोम, कपालभाती", "फोक्सो क्षमता र मानसिक एकाग्रता वृद्धि"],
          ["रिले दौड (4×100 m Relay)", "४ धावक प्रति टिम", "तोकिएको एक्सचेन्ज जोनभित्र ब्याटन हस्तान्तरण"],
        ],
        "प्रमुख खेलकुद र योगाभ्यास सार",
      ),
      quickCheck(
        "नेपाल सरकारले वि.सं. २०७४ जेठ ८ गते कुन खेललाई **नेपालको राष्ट्रिय खेल** घोषणा गरेको हो ?",
        [
          { id: "a", text: "भलिबल (Volleyball)" },
          { id: "b", text: "बास्केटबल (Basketball)" },
          { id: "c", text: "टेनिस (Tennis)" },
        ],
        "a",
        "पहाड, हिमाल र तराई सर्वत्र कम खर्चमै खेल्न सकिने **भलिबल** लाई वि.सं. २०७४ जेठ ८ मा नेपालको राष्ट्रिय खेल घोषणा गरिएको हो।",
        "प्रति टिम ६ खेलाडी हुने खेल सम्झनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Athletics|एथलेटिक्स}} spans Track events (sprints, relays, distance) and Field events (jumps, throws). Alongside team sports such as Volleyball (Nepal's national sport) and Football, Patanjali's **Ashtanga Yoga** integrates posture (*Asana*), breath (*Pranayama*), and mindfulness (*Dhyana*).",
      ),
      table(
        ["Sport / Yoga Practice", "Team Size / Key Element", "Core Rule or Benefit"],
        [
          [
            "Volleyball (Nepal's National Sport)",
            "6 players per side on court",
            "Max 3 touches per side before crossing net",
          ],
          ["Football (Soccer)", "11 players per side", "90 min (2×45 min), no handling by outfield players"],
          ["Pranayama", "Anulom-Vilom, Bhramari", "Enhances lung capacity and stress regulation"],
          ["4×100 m Relay", "4 sprinters per team", "Baton exchange inside designated exchange zone"],
        ],
        "Core Sports & Yoga Reference",
      ),
      quickCheck(
        "Which sport was officially declared the **National Sport of Nepal** in Jestha 2074 BS (May 2017)?",
        [
          { id: "a", text: "Volleyball" },
          { id: "b", text: "Basketball" },
          { id: "c", text: "Tennis" },
        ],
        "a",
        "**Volleyball** was named Nepal's national sport because it is accessible across Himalayan, Hill, and Terai communities.",
        "Played with 6 players per side across a net.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "अष्टाङ्ग योगको ८-चरणीय क्रम: **यम $\\to$ नियम $\\to$ आसन $\\to$ प्राणायाम $\\to$ प्रत्याहार $\\to$ धारणा $\\to$ ध्यान $\\to$ समाधि**।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Patanjali's eight-fold path follows: **Yama $\\to$ Niyama $\\to$ Asana $\\to$ Pranayama $\\to$ Pratyahara $\\to$ Dharana $\\to$ Dhyana $\\to$ Samadhi**.",
      ),
    ],
    exampleNe: [
      p("महर्षि पतञ्जलिको अष्टाङ्ग योगका पहिलो ४ अङ्ग क्रमशः व्याख्या गर्नुहोस्।"),
      step(1, "**यम र नियम:** अहिंसा, सत्य जस्ता सामाजिक अनुशासन र व्यक्तिगत स्वच्छता/स्वाध्याय।"),
      step(2, "**आसन र प्राणायाम:** स्थिर शारीरिक मुद्रा र सचेत श्वास नियमन अभ्यास।"),
    ],
    exampleEn: [
      p("Summarize the first four foundational limbs of Ashtanga Yoga."),
      step(1, "**Yama & Niyama:** Social ethics (non-violence, truthfulness) and personal self-discipline."),
      step(2, "**Asana & Pranayama:** Steady physical postures and controlled breath regulation."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "भलिबल खेलमा एउटा टिमका कति जना खेलाडी एकैपटक कोर्टभित्र खेल्छन् र नेट कटाउनुअघि अधिकतम कति टच (Touches) गर्न पाइन्छ?",
        ),
      ],
      en: [
        p(
          "In standard Volleyball, how many players per team are on court simultaneously, and what is the maximum number of touches allowed before returning the ball over the net?",
        ),
      ],
      options: [
        opt("a", "६ खेलाडी, अधिकतम ३ टच (ब्लक बाहेक)", "6 players, maximum 3 touches (excluding block)"),
        opt("b", "११ खेलाडी, अधिकतम ५ टच", "11 players, maximum 5 touches"),
        opt("c", "५ खेलाडी, अधिकतम २ टच", "5 players, maximum 2 touches"),
        opt("d", "७ खेलाडी, असीमित टच", "7 players, unlimited touches"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "११ खेलाडी फुटबल वा क्रिकेटमा हुन्छन्, भलिबलमा होइन।",
            en: "11 players per side applies to Football/Cricket.",
          },
          c: { ne: "५ खेलाडी बास्केटबल कोर्टमा हुन्छन्।", en: "5 players on court is Basketball." },
          d: {
            ne: "भलिबलमा ३ टचभन्दा बढी हुँदा 'Four Hits' फल्ट हुन्छ।",
            en: "Exceeding 3 hits commits a four-hits fault.",
          },
        }),
        explanation: {
          ne: [p("भलिबलमा प्रति टिम **६ खेलाडी** र नेट कटाउन **अधिकतम ३ टच** (पास, सेट, स्पाइक) को नियम हुन्छ।")],
          en: [
            p(
              "Volleyball puts **6 players** per side on court with up to **3 touches** (bump, set, spike) to return the ball.",
            ),
          ],
        },
      },
    },
  },

  // ── Population Education (4 units) ───────────────────────────────────────────────────────
  {
    parentCode: "pop-01-demography-indicators",
    code: "pop-01-t1",
    titleNe: "जनसाङ्ख्यिक सूचकहरू (CBR, CDR, PGR र दोब्बर हुने समय)",
    titleEn: "Demographic Indicators (CBR, CDR, PGR & Doubling Time)",
    prefix: "SEE Population Unit 1",
    lessonNe: [
      p(
        "{{जनसाङ्ख्यिकी|Demography}} जनसङ्ख्याको आकार, बनावट र परिवर्तनको वैज्ञानिक अध्ययन हो। जन्म (Fertility), मृत्यु (Mortality) र बसाइँसराइ (Migration) जनसङ्ख्या परिवर्तनका तीन प्रमुख तत्व हुन्।",
      ),
      formulaCard(
        "मुख्य जनसाङ्ख्यिक सूत्रहरू",
        "\\text{CBR} = \\frac{B}{P}\\times 1000,\\quad \\text{PGR (\\%)} = \\frac{\\text{CBR} - \\text{CDR} + \\text{NMR}}{10},\\quad T_d \\approx \\frac{70}{\\text{PGR (\\%)}}",
        [
          { symbol: "\\text{CBR / CDR}", meaning: "प्रति १,००० मध्य–वर्षीय जनसङ्ख्यामा जीवित जन्म / मृत्यु सङ्ख्या" },
          { symbol: "\\text{NMR}", meaning: "खुद बसाइँसराइ दर (Immigration − Emigration per 1,000)" },
          { symbol: "T_d", meaning: "जनसङ्ख्या दोब्बर हुने समय (Rule of 70, वर्षमा)" },
        ],
        "SEE मा CBR, CDR र NMR दिएर PGR (%) र जनसङ्ख्या दोब्बर हुने वर्ष ($70/r$) निकाल्ने गणितीय प्रश्न नियमित आउँछ।",
      ),
      quickCheck(
        "यदि कुनै देशको वार्षिक जनसङ्ख्या वृद्धिदर (PGR) **$2\\%$** छ भने 'Rule of 70' अनुसार जनसङ्ख्या कति वर्षमा दोब्बर हुन्छ ?",
        [
          { id: "a", text: "$35$ वर्षमा" },
          { id: "b", text: "$70$ वर्षमा" },
          { id: "c", text: "$140$ वर्षमा" },
        ],
        "a",
        "$T_d = \\frac{70}{2} = \\mathbf{35}$ वर्षमा जनसङ्ख्या दोब्बर हुन्छ।",
        "$70$ लाई वार्षिक वृद्धिदर प्रतिशतले भाग गर्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Demography|जनसाङ्ख्यिकी}} is the statistical study of human population size, composition, and dynamics driven by three primary determinants: **Birth (Fertility)**, **Death (Mortality)**, and **Migration**.",
      ),
      formulaCard(
        "Core Demographic Equations",
        "\\text{CBR} = \\frac{B}{P}\\times 1000,\\quad \\text{PGR (\\%)} = \\frac{\\text{CBR} - \\text{CDR} + \\text{NMR}}{10},\\quad T_d \\approx \\frac{70}{\\text{PGR (\\%)}}",
        [
          { symbol: "\\text{CBR / CDR}", meaning: "Live births / deaths per 1,000 mid-year population" },
          { symbol: "\\text{NMR}", meaning: "Net Migration Rate per 1,000 mid-year population" },
          { symbol: "T_d", meaning: "Population Doubling Time in years (Rule of 70)" },
        ],
        "Remember to divide per-thousand rates by 10 to convert them into percentages.",
      ),
      quickCheck(
        "Using the Rule of 70, how many years does a population growing at **$2\\%$ per year** take to double?",
        [
          { id: "a", text: "$35$ years" },
          { id: "b", text: "$70$ years" },
          { id: "c", text: "$140$ years" },
        ],
        "a",
        "Doubling time $T_d = 70 / 2 = \\mathbf{35\\text{ years}}$.",
        "Divide 70 by the annual percentage growth rate.",
      ),
    ],
    noteNe: [
      callout("keyPoint", "जन्म र बसाइँसराइ (आप्रवासन) ले जनसङ्ख्या बढाउँछन् भने मृत्यु र उत्प्रवासनले जनसङ्ख्या घटाउँछन्।"),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Divide per-thousand CBR/CDR/NMR balances by 10 to obtain percentage PGR before dividing into 70.",
      ),
    ],
    exampleNe: [
      p(
        "कुनै नगरको $\\text{CBR} = 24$, $\\text{CDR} = 8$ र $\\text{NMR} = +4$ (प्रति हजार) भए PGR (%) र दोब्बर हुने समय निकाल्नुहोस्।",
      ),
      step(1, "**वृद्धिदर:** $\\text{PGR} = \\frac{24 - 8 + 4}{10} = \\frac{20}{10} = \\mathbf{2\\%}$।"),
      step(2, "**दोब्बर समय:** $T_d = \\frac{70}{2} = \\mathbf{35}$ वर्ष।"),
    ],
    exampleEn: [
      p(
        "Given $\\text{CBR} = 24$, $\\text{CDR} = 8$, and $\\text{NMR} = +4$ per 1,000, find PGR (%) and doubling time.",
      ),
      step(1, "**Calculate PGR (%):** $(24 - 8 + 4)/10 = \\mathbf{2\\%}$."),
      step(2, "**Rule of 70:** $T_d = 70 / 2 = \\mathbf{35\\text{ years}}$."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "कुनै क्षेत्रको वार्षिक अशोधित जन्मदर $\\text{CBR} = 20$ र अशोधित मृत्युदर $\\text{CDR} = 10$ (प्रति हजार) छ भने प्राकृतिक वृद्धिदर (RNI) कति प्रतिशत हुन्छ?",
        ),
      ],
      en: [
        p(
          "If a region has $\\text{CBR} = 20$ and $\\text{CDR} = 10$ per 1,000, what is its Rate of Natural Increase (RNI) in percent?",
        ),
      ],
      options: [
        opt("a", "$1.0\\%$", "$1.0\\%$"),
        opt("b", "$10.0\\%$", "$10.0\\%$"),
        opt("c", "$3.0\\%$", "$3.0\\%$"),
        opt("d", "$0.5\\%$", "$0.5\\%$"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "$10$ प्रति हजार हो; प्रतिशतमा बदल्न $10$ ले भाग गर्नुपर्छ ($10/10 = 1\\%$)।",
            en: "$10$ is per 1,000; divide by $10$ to convert to percent ($1\\%$).",
          },
          c: {
            ne: "जन्मदर र मृत्युदर जोडिँदैन, घटाइन्छ ($20 - 10$)।",
            en: "Subtract CDR from CBR rather than adding them.",
          },
          d: { ne: "$(20-10)/10 = 1.0\\%$ हुन्छ, $0.5\\%$ होइन।", en: "$(20-10)/10 = 1.0\\%$, not $0.5\\%$." },
        }),
        explanation: {
          ne: [
            p(
              "$\\text{RNI (\\%)} = \\frac{\\text{CBR} - \\text{CDR}}{10} = \\frac{20 - 10}{10} = \\mathbf{1.0\\%}$।",
            ),
          ],
          en: [p("$\\text{RNI (\\%)} = \\frac{20 - 10}{10} = \\mathbf{1.0\\%}$.")],
        },
      },
    },
  },
  {
    parentCode: "pop-02-population-environment",
    code: "pop-02-t1",
    titleNe: "जनसङ्ख्या, वातावरण र दिगो विकास (Sustainable Development)",
    titleEn: "Population, Environment, Carrying Capacity & Sustainable Development",
    prefix: "SEE Population Unit 2",
    lessonNe: [
      p(
        "{{दिगो विकास|Sustainable Development}} (ब्रुन्टल्यान्ड आयोग, १९८७) भनेको भावी पुस्ताको आवश्यकता पूरा गर्ने क्षमतामा सम्झौता नगरी वर्तमान पुस्ताको आवश्यकता पूरा गर्ने विकास हो। प्राकृतिक स्रोतको **वहन क्षमता (Carrying Capacity)** भन्दा बढी जनसङ्ख्या चाप हुँदा वन विनाश, भूक्षय र प्रदूषण बढ्छ।",
      ),
      table(
        ["अवधारणा", "मुख्य अर्थ", "नेपालमा व्यवहारिक उदाहरण"],
        [
          [
            "वहन क्षमता (Carrying Capacity)",
            "वातावरणले ह्रास नआई धान्न सक्ने अधिकतम जनसङ्ख्या",
            "काठमाडौँ उपत्यकाको खानेपानी र वायु सीमा",
          ],
          ["3R सिद्धान्त", "Reduce, Reuse, Recycle", "प्लास्टिक न्यूनीकरण र कम्पोस्ट मल निर्माण"],
          [
            "जैविक विविधता संरक्षण",
            "स्व–स्थाने (In-situ) र पर–स्थाने (Ex-situ) संरक्षण",
            "सामुदायिक वन, चितवन/सगरमाथा निकुञ्ज र चिडियाखाना",
          ],
        ],
        "वातावरण संरक्षण र दिगो विकास",
      ),
      quickCheck(
        "कुनै वन्यजन्तु वा वनस्पतिलाई उसकै **प्राकृतिक वासस्थानमै** (जस्तै राष्ट्रिय निकुञ्ज वा आरक्षमा) संरक्षण गर्ने विधिलाई के भनिन्छ ?",
        [
          { id: "a", text: "स्व–स्थाने संरक्षण (In-situ Conservation)" },
          { id: "b", text: "पर–स्थाने संरक्षण (Ex-situ Conservation)" },
          { id: "c", text: "रासायनिक संरक्षण" },
        ],
        "a",
        "राष्ट्रिय निकुञ्ज, वन्यजन्तु आरक्ष र संरक्षण क्षेत्र **स्व–स्थाने (In-situ)** हुन् भने चिडियाखाना र बीउ बैंक **पर–स्थाने (Ex-situ)** हुन्।",
        "'In-situ' को अर्थ 'आफ्नै मूल स्थानमा' भन्ने हुन्छ।",
      ),
    ],
    lessonEn: [
      p(
        "{{Sustainable Development|दिगो विकास}} (Brundtland Report, 1987) meets present needs without compromising future generations. Exceeding ecological **Carrying Capacity** triggers deforestation, erosion, and urban air/water degradation.",
      ),
      table(
        ["Concept", "Definition", "Nepalese Context"],
        [
          [
            "Carrying Capacity",
            "Maximum population an ecosystem sustains without degradation",
            "Kathmandu Valley groundwater & air limits",
          ],
          ["3R Principle", "Reduce, Reuse, Recycle", "Plastic reduction & municipal composting"],
          [
            "Biodiversity Protection",
            "In-situ (natural habitat) & Ex-situ (zoos, seed banks)",
            "Community forestry, National Parks, Central Zoo",
          ],
        ],
        "Environment & Sustainable Development",
      ),
      quickCheck(
        "Protecting endangered wildlife inside its **own natural habitat** (e.g., Chitwan National Park) is called:",
        [
          { id: "a", text: "In-situ Conservation" },
          { id: "b", text: "Ex-situ Conservation" },
          { id: "c", text: "Chemical Conservation" },
        ],
        "a",
        "National parks and reserves represent **In-situ** conservation; botanical gardens and zoos are **Ex-situ**.",
        "Latin *in situ* means 'in its original place'.",
      ),
    ],
    noteNe: [
      callout("keyPoint", "दिगो विकासका तीन स्तम्भ: **आर्थिक वृद्धि**, **सामाजिक समता** र **वातावरणीय सन्तुलन**।"),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Sustainable Development requires balancing **Economic growth**, **Social equity**, and **Environmental stewardship** together.",
      ),
    ],
    exampleNe: [
      p("नेपालको सामुदायिक वन (Community Forestry) कार्यक्रमले जनसङ्ख्या र वातावरण सन्तुलनमा कसरी योगदान पुर्‍याएको छ?"),
      step(1, "**स्थानीय स्वामित्व:** उपभोक्ता समूहले वन जोगाउँदा नाङ्गा पहाड हरियालीमा बदलिए र पहिरो घट्यो।"),
      step(2, "**दिगो जीविकोपार्जन:** दाउरा, घाँस, जडीबुटी र इको–पर्यटनबाट दिगो ग्रामीण आय वृद्धि भयो।"),
    ],
    exampleEn: [
      p("How does Nepal's Community Forestry model balance population needs with forest ecology?"),
      step(
        1,
        "**Local stewardship:** User groups patrol forests, reversing hill deforestation and cutting landslide risk.",
      ),
      step(
        2,
        "**Sustainable livelihoods:** Regulated fodder, herbs, and eco-tourism generate rural income cleanly.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "सन् १९८७ को ब्रुन्टल्यान्ड प्रतिवेदन (*Our Common Future*) अनुसार **दिगो विकास** का तीन परस्पर निर्भर स्तम्भहरू कुन–कुन हुन्?",
        ),
      ],
      en: [p("Which three interdependent pillars form the foundation of **Sustainable Development**?")],
      options: [
        opt(
          "a",
          "आर्थिक वृद्धि, सामाजिक समता र वातावरणीय संरक्षण",
          "Economic growth, Social equity, and Environmental protection",
        ),
        opt(
          "b",
          "केवल औद्योगिक नाफा, वन फँडानी र सहर विस्तार",
          "Industrial profit, deforestation, and urban sprawl",
        ),
        opt("c", "सैन्य खर्च, कोइला उत्खनन र प्लास्टिक उत्पादन", "Military buildup, coal mining, and plastics"),
        opt("d", "असीमित उपभोग र प्राकृतिक स्रोतको तीव्र दोहन", "Unchecked consumption and resource exhaustion"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "वन फँडानी दिगो विकासको ठीक विपरीत हो।",
            en: "Deforestation undermines ecological sustainability.",
          },
          c: {
            ne: "कोइला र प्लास्टिकले जलवायु सङ्कट बढाउँछन्।",
            en: "Fossil-fuel and plastic expansion intensify climate harm.",
          },
          d: {
            ne: "तीव्र दोहनले भावी पुस्ताको अधिकार खोस्छ।",
            en: "Resource exhaustion compromises future generations.",
          },
        }),
        explanation: {
          ne: [p("**आर्थिक समृद्धि, सामाजिक न्याय र पर्यावरणीय सन्तुलन** तीनै पक्षको समन्वय नै **दिगो विकास** हो।")],
          en: [
            p(
              "**Sustainable Development** balances **Economic**, **Social**, and **Environmental** pillars together.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "pop-03-reproductive-health",
    code: "pop-03-t1",
    titleNe: "किशोरावस्था, प्रजनन स्वास्थ्य र सुरक्षित मातृत्व",
    titleEn: "Adolescence, Reproductive Health & Safe Motherhood",
    prefix: "SEE Population Unit 3",
    lessonNe: [
      p(
        "विश्व स्वास्थ्य सङ्गठन (WHO) अनुसार **१० देखि १९ वर्ष** को उमेरलाई {{किशोरावस्था|Adolescence}} भनिन्छ। यस अवधिमा हुने शारीरिक, मानसिक र संवेगात्मक परिवर्तन बुझ्नु, बालविवाह रोक्नु (नेपालमा विवाहको कानुनी न्यूनतम उमेर **२० वर्ष**), र **सुरक्षित मातृत्व (Safe Motherhood)** सुनिश्चित गर्नु प्रजनन स्वास्थ्यका मुख्य लक्ष्य हुन्।",
      ),
      callout(
        "tip",
        "नेपालमा सुरक्षित मातृत्व र कानुनी प्रावधान: मुलुकी देवानी संहिता, २०७४ अनुसार महिला र पुरुष दुवैको न्यूनतम विवाह उमेर पूरा २० वर्ष हो; नियमित ANC गर्भवती जाँच र दक्ष प्रसूतिकर्मीबाट प्रसूति गराउँदा मातृ–शिशु जोखिम घट्छ।",
      ),
      quickCheck(
        "नेपालको वर्तमान प्रचलित कानुन (मुलुकी देवानी संहिता, २०७४) अनुसार विवाह गर्न महिला र पुरुष दुवैको न्यूनतम उमेर कति वर्ष पूरा भएको हुनुपर्छ ?",
        [
          { id: "a", text: "२० वर्ष" },
          { id: "b", text: "१६ वर्ष" },
          { id: "c", text: "१८ वर्ष" },
        ],
        "a",
        "नेपालमा २० वर्षभन्दा कम उमेरको विवाह कानुनी रूपमा **बालविवाह** मानी स्वतः बदर र दण्डनीय हुन्छ।",
        "किशोरावस्था (१०–१९ वर्ष) पार गरेपछिको उमेर सम्झनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "The WHO defines {{Adolescence|किशोरावस्था}} as ages **10 to 19 years**. Reproductive health education equips youth to navigate pubertal changes safely, prevent child marriage (legal minimum marriage age in Nepal is **20 years** for all), and champion **Safe Motherhood**.",
      ),
      callout(
        "tip",
        "Safe Motherhood & Nepal Legal Standards: Completed **20 years** is the legal marriage age for both men and women (*Muluki Civil Code 2074 BS*), while regular ANC checkups and skilled birth attendance protect maternal and infant survival.",
      ),
      quickCheck(
        "Under Nepal's *Muluki Civil Code 2074 BS*, what is the legal minimum age of marriage for both men and women?",
        [
          { id: "a", text: "20 years" },
          { id: "b", text: "16 years" },
          { id: "c", text: "18 years" },
        ],
        "a",
        "Marriage below **20 years** is legally prohibited as child marriage in Nepal.",
        "Immediately after the WHO adolescent window (10–19).",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "२० वर्षपछि विवाह र गर्भधारण गर्नाले आमा र नवजात शिशु दुवैको शारीरिक तथा शैक्षिक सुरक्षा बलियो हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Delaying marriage and childbirth beyond 20 lowers obstetric risks and safeguards adolescent education.",
      ),
    ],
    exampleNe: [
      p("कम उमेर (२० वर्षमुनि) मा विवाह र गर्भाधारण हुँदा आमा र शिशुमा के जोखिम आउँछ?"),
      step(
        1,
        "**शारीरिक जोखिम:** परिपक्वता नपुग्दै गर्भ बस्दा रक्तअल्पता, जटिल प्रसूति र कम तौलको शिशु जन्मिने खतरा उच्च हुन्छ।",
      ),
      step(2, "**सामाजिक असर:** किशोरीको शिक्षा र सीप विकास बीचमै अवरुद्ध भई परिवार गरिबीको चक्रमा पर्न सक्छ।"),
    ],
    exampleEn: [
      p("Why does early marriage (under 20) heighten health and socioeconomic risks?"),
      step(
        1,
        "**Maternal & infant risk:** Physiological immaturity raises risks of anemia, obstructed labor, and low birth weight.",
      ),
      step(
        2,
        "**Educational loss:** Adolescents drop out of school, restricting career autonomy and family income.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p("विश्व स्वास्थ्य सङ्गठन (WHO) को मानक परिभाषा अनुसार **किशोरावस्था (Adolescence)** कुन उमेर समूहलाई जनाउँछ?"),
      ],
      en: [
        p(
          "Which age bracket is officially defined as **Adolescence** by the World Health Organization (WHO)?",
        ),
      ],
      options: [
        opt("a", "१० देखि १९ वर्ष", "10 to 19 years"),
        opt("b", "० देखि ५ वर्ष", "0 to 5 years"),
        opt("c", "२५ देखि ४० वर्ष", "25 to 40 years"),
        opt("d", "६० वर्षभन्दा माथि", "60 years and above"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: { ne: "०–५ वर्ष प्रारम्भिक बाल्यावस्था (Early Childhood) हो।", en: "0–5 years is early childhood." },
          c: { ne: "२५–४० वर्ष युवा तथा वयस्क अवस्था हो।", en: "25–40 years is adulthood." },
          d: { ne: "६० वर्षमाथि ज्येष्ठ नागरिक उमेर समूह हो।", en: "60+ represents senior citizens." },
        }),
        explanation: {
          ne: [p("WHO अनुसार **१०–१९ वर्ष** किशोरावस्था (बाल्यावस्थाबाट वयस्कतामा रूपान्तरण हुने संवेदनशील चरण) हो।")],
          en: [
            p(
              "WHO defines **10–19 years** as adolescence—the pivotal transition from childhood to adulthood.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "pop-04-population-management",
    code: "pop-04-t1",
    titleNe: "जनसङ्ख्या व्यवस्थापन, बसाइँसराइ र गुणस्तरीय जीवन",
    titleEn: "Population Management, Migration & Quality of Life",
    prefix: "SEE Population Unit 4",
    lessonNe: [
      p(
        "{{जनसङ्ख्या व्यवस्थापन|Population Management}} भन्नाले देशको उपलब्ध स्रोत–साधनसँग जनसङ्ख्याको आकार, वृद्धि र वितरणलाई सन्तुलित राखी **गुणस्तरीय जीवन (Quality of Life)** प्रवर्द्धन गर्नु हो। यसका प्रत्यक्ष (परिवार नियोजन, उमेर पुगेर विवाह) र अप्रत्यक्ष (महिला शिक्षा, रोजगारी, लैङ्गिक समानता) उपायहरू हुन्छन्।",
      ),
      table(
        ["बसाइँसराइ कारक", "परिभाषा", "नेपालका प्रमुख उदाहरण"],
        [
          [
            "धकेल्ने तत्व (Push Factors)",
            "मूल थलो छोड्न बाध्य पार्ने प्रतिकूल कारण",
            "बेरोजगारी, बाढी–पहिरो, शिक्षा/स्वास्थ्य सेवा अभाव",
          ],
          [
            "तान्ने तत्व (Pull Factors)",
            "गन्तव्य स्थानतर्फ आकर्षित गर्ने अवसर",
            "रोजगारी, उच्च शिक्षा, यातायात र सुरक्षित सहर",
          ],
        ],
        "बसाइँसराइका धकेल्ने र तान्ने तत्व",
      ),
      quickCheck(
        "जनसङ्ख्या व्यवस्थापनको कुन उपाय **अप्रत्यक्ष उपाय (Indirect Measure)** अन्तर्गत पर्छ ?",
        [
          { id: "a", text: "महिला शिक्षा, सीपमूलक रोजगारी र लैङ्गिक समानता प्रवर्द्धन" },
          { id: "b", text: "अस्थायी गर्भनिरोधक साधन प्रयोग" },
          { id: "c", text: "स्थायी बन्ध्याकरण (Minilap / Vasectomy)" },
        ],
        "a",
        "महिला सशक्तीकरण र शिक्षाले सचेत ढङ्गले सानो र स्वस्थ परिवार छान्न प्रेरित गर्ने हुँदा यो **अप्रत्यक्ष उपाय** हो।",
        "प्रत्यक्ष जैविक/चिकित्सकीय उपायभन्दा फरक सामाजिक रूपान्तरण छान्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Population Management|जनसङ्ख्या व्यवस्थापन}} aligns population size, growth, and spatial distribution with available resources to elevate **Quality of Life**. It combines **direct measures** (family planning, legal marriage age) with **indirect measures** (girls' education, women's employment, and gender equality).",
      ),
      table(
        ["Migration Driver", "Meaning", "Examples in Nepal"],
        [
          [
            "Push Factors",
            "Pressures forcing people out of origin areas",
            "Job scarcity, landslides, limited hospitals/schools",
          ],
          [
            "Pull Factors",
            "Opportunities attracting migrants to destinations",
            "Employment, universities, roads, healthcare hubs",
          ],
        ],
        "Push vs Pull Factors of Migration",
      ),
      quickCheck(
        "Which intervention is classified as an **Indirect Measure** of population management?",
        [
          { id: "a", text: "Expanding girls' higher education and women's economic empowerment" },
          { id: "b", text: "Temporary contraceptive methods" },
          { id: "c", text: "Permanent voluntary sterilization" },
        ],
        "a",
        "Educating and empowering women shifts fertility norms organically as an **indirect socio-economic measure**.",
        "Distinguish social empowerment from direct clinical family planning.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "दुर्गम क्षेत्रमै विद्यालय, अस्पताल र रोजगारी विस्तार गरे अनियन्त्रित बसाइँसराइ स्वतः सन्तुलित हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Balanced regional development weakens rural Push factors and curbs overcrowded urban slums.",
      ),
    ],
    exampleNe: [
      p("पहाडबाट तराई र काठमाडौँतर्फ भइरहेको अनियन्त्रित बसाइँसराइ कसरी सन्तुलित गर्न सकिन्छ?"),
      step(1, "**सेवा विक्रेन्द्रीकरण:** ग्रामीण स्थानीय तहमा गुणस्तरीय विद्यालय, अस्पताल, सडक र कृषि बजार विस्तार गर्ने।"),
      step(2, "**स्थानीय उद्यम:** पर्यटन, जडीबुटी प्रशोधन र साना उद्योग प्रवर्द्धन गरी स्थानीयमै रोजगारी सिर्जना गर्ने।"),
    ],
    exampleEn: [
      p("How can Nepal reduce overcrowded urban migration from hills to Terai cities?"),
      step(
        1,
        "**Decentralize services:** Upgrade hospitals, technical colleges, and roads across rural municipalities.",
      ),
      step(
        2,
        "**Create local jobs:** Promote agri-processing, hydro/tourism enterprises, and digital remote work locally.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("जनसङ्ख्या अध्ययनमा गाउँमा रोजगारी अभाव र पहिरोको जोखिमका कारण मानिस सहर सर्नु कुन कारक तत्व हो?")],
      en: [
        p(
          "In migration studies, leaving a village due to lack of local jobs and landslide hazards represents which driver?",
        ),
      ],
      options: [
        opt("a", "धकेल्ने तत्व (Push Factor)", "Push Factor"),
        opt("b", "तान्ने तत्व (Pull Factor)", "Pull Factor"),
        opt("c", "अशोधित जन्मदर (CBR)", "Crude Birth Rate (CBR)"),
        opt("d", "शिशु मृत्युदर (IMR)", "Infant Mortality Rate (IMR)"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "तान्ने तत्व (Pull Factor) गन्तव्य सहरका आकर्षण (रोजगारी, कलेज, अस्पताल) हुन्।",
            en: "Pull factors are destination attractions, not origin hardships.",
          },
          c: {
            ne: "CBR जन्म दर नाप्ने सूचक हो, बसाइँसराइको कारण होइन।",
            en: "CBR measures fertility rather than migration.",
          },
          d: { ne: "IMR एक वर्षमुनिको शिशु मृत्युदर हो।", en: "IMR measures infant mortality, not migration." },
        }),
        explanation: {
          ne: [
            p(
              "मूल बसोबास स्थानको प्रतिकूल परिस्थिति (बेरोजगारी, विपद्, सेवा अभाव) ले बाहिर धकेल्ने भएकाले यसलाई **Push Factor** भनिन्छ।",
            ),
          ],
          en: [p("Adverse conditions at the place of origin that compel departure are **Push Factors**.")],
        },
      },
    },
  },
];

/** Publishes all 8 SEE Health & Physical Education (4) + Population Education (4) interactive topics. */
export async function seedSeeHpePopTopics(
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
    SEE_HPE_POP_TOPICS,
    stats,
    existingTitles,
  );
}

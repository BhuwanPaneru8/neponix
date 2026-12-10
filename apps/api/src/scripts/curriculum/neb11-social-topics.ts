import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import {
  callout,
  type DigitalTopicSpec,
  diagram,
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
 * NEB Class 11 Social Studies and Life Skills Education (all 13 textbook units under `c11-social`, D-146).
 * Every unit carries bilingual lesson + visual/formula + worked example + quickCheck + whyWrong MCQ.
 */
export const NEB11_SOCIAL_TOPICS: DigitalTopicSpec[] = [
  {
    parentCode: "c11-soc-01-parichay",
    code: "c11-soc-01-t1",
    titleNe: "सामाजिक अध्ययन र जीवनोपयोगी शिक्षाको अवधारणा",
    titleEn: "Concept & Scope of Social Studies & Life Skills Education",
    prefix: "NEB 11 Social Studies Ch1",
    lessonNe: [
      p(
        "{{सामाजिक अध्ययन|Social Studies}} ले समाज, इतिहास, भूगोल, नागरिकशास्त्र र अर्थशास्त्रको एकीकृत अध्ययनमार्फत सचेत नागरिक तयार पार्दछ भने {{जीवनोपयोगी शिक्षा|Life Skills Education}} ले दैनिक जीवनका चुनौती सामना गर्ने व्यावहारिक सिप विकास गर्दछ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "इतिहास र संस्कृति", detail: "विगतबाट पाठ र पहिचान", tone: "primary" },
            { label: "नागरिक र अर्थशास्त्र", detail: "संविधान, हक र दिगो विकास", tone: "neutral" },
            { label: "जीवनोपयोगी सिप", detail: "तर्क, सञ्चार र निर्णय क्षमता", tone: "warning" },
            { label: "सक्रिय नागरिक", detail: "सहिष्णु, नैतिक र उत्पादनशील समाज", tone: "success" },
          ],
        },
        "सामाजिक अध्ययन र जीवनोपयोगी शिक्षाको एकीकृत ढाँचा",
        "नेपालको राष्ट्रिय पाठ्यक्रम प्रारूप २०७६ अनुसार कक्षा ११–१२ मा यो विषय अनिवार्य गरिएको छ।",
      ),
      table(
        ["आधार", "सामाजिक अध्ययन (Social Studies)", "जीवनोपयोगी शिक्षा (Life Skills)"],
        [
          ["मुख्य उद्देश्य", "समाज र मानवीय सम्बन्धको बोध", "व्यावहारिक अनुकूलन र सकारात्मक व्यवहार"],
          ["केन्द्रविन्दु", "इतिहास, भूगोल, समाज र राज्य", "निर्णय, संवेग र पारस्परिक सिप"],
          ["नेपाली सन्दर्भ", "संघीय लोकतान्त्रिक गणतन्त्र र बहुलता", "स्वावलम्बन, नैतिकता र डिजिटल साक्षरता"],
        ],
        "सामाजिक अध्ययन र जीवनोपयोगी शिक्षाबीचको पूरक सम्बन्ध",
      ),
      quickCheck(
        "नेपालको विद्यालय पाठ्यक्रममा **सामाजिक अध्ययन तथा जीवनोपयोगी शिक्षा** लाई अनिवार्य बनाइनुको प्रमुख उद्देश्य के हो ?",
        [
          { id: "a", text: "केवल ऐतिहासिक मिति र राजधानी कण्ठ गराउनु" },
          { id: "b", text: "सचेत, नैतिक, समालोचनात्मक र व्यावहारिक नागरिक तयार पार्नु" },
          { id: "c", text: "विदेशी भाषाको मात्र अध्ययन गराउनु" },
        ],
        "b",
        "यो विषयको लक्ष्य समाजको बहुआयामिक बुझाइसँगै दैनिक जीवनका निर्णय र नागरिक कर्तव्य निभाउन सक्ने सचेत नागरिक निर्माण गर्नु हो।",
        "राष्ट्रिय पाठ्यक्रम प्रारूप २०७६ को मूल मर्म सम्झनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Social Studies|सामाजिक अध्ययन}} integrates history, geography, civics, sociology, and economics to examine human society, while {{Life Skills Education|जीवनोपयोगी शिक्षा}} builds adaptive psychosocial competencies needed for everyday citizenship.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "History & Culture", detail: "Identity, heritage & evolution", tone: "primary" },
            { label: "Civics & Economics", detail: "Constitution, rights & resources", tone: "neutral" },
            { label: "Life Skills", detail: "Critical thinking, empathy & choice", tone: "warning" },
            { label: "Active Citizenship", detail: "Ethical & productive engagement", tone: "success" },
          ],
        },
        "Integrated Curriculum Model (NCF Nepal 2076 BS)",
        "Theory of society connects directly to personal habits, problem solving, and civic responsibility.",
      ),
      table(
        ["Dimension", "Social Studies", "Life Skills Education"],
        [
          [
            "Core Focus",
            "Human interactions, institutions & heritage",
            "Adaptive & positive personal behavior",
          ],
          [
            "Key Inquiry",
            "How societies govern, produce & coexist",
            "How individuals communicate, cope & decide",
          ],
          [
            "Civic Outcome",
            "Constitutional awareness & inclusivity",
            "Resilience, ethics & lifelong learning",
          ],
        ],
        "Complementary Pillars of the Course",
      ),
      quickCheck(
        "What is the overarching goal of combining **Social Studies with Life Skills Education** in NEB Grade 11?",
        [
          { id: "a", text: "Memorising isolated royal dates without context" },
          { id: "b", text: "Developing critical, empathetic, and responsible real-world citizens" },
          { id: "c", text: "Replacing practical community observation with rote drills" },
        ],
        "b",
        "The compulsory curriculum joins social inquiry with life competencies to build resilient, ethical citizens.",
        "Think about both civic awareness and behavioral competence.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "सामाजिक अध्ययन बहु–विषयक (Multidisciplinary) ज्ञान हो जसले 'सचेत सोच' दिन्छ भने जीवनोपयोगी शिक्षाले 'सही व्यवहार' सिकाउँछ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Social Studies provides **interdisciplinary civic knowledge**, while Life Skills translate knowledge into **healthy, constructive action**.",
      ),
    ],
    exampleNe: [
      p("तपाईंको टोलमा फोहोर व्यवस्थापनको समस्या देखियो। सामाजिक अध्ययन र जीवनोपयोगी शिक्षाको प्रयोग कसरी गर्नुहुन्छ ?"),
      step(
        1,
        "**सामाजिक अध्ययनको प्रयोग:** वडा कार्यालयको भूमिका, स्थानीय सरकार सञ्चालन ऐन २०७४ र फोहोरको वातावरणीय प्रभाव विश्लेषण गर्ने।",
      ),
      step(
        2,
        "**जीवनोपयोगी सिपको प्रयोग:** टोलवासीसँग प्रभावकारी सञ्चार, सहकार्य र कुहिने/नकुहिने फोहोर छुट्याउने अभियान नेतृत्व गर्ने।",
      ),
    ],
    exampleEn: [
      p(
        "How would you address recurring solid-waste dumping in your neighbourhood using both pillars of this subject?",
      ),
      step(
        1,
        "**Social Studies analysis:** Examine municipal waste bylaws under Nepal's Local Government Operation Act and community behavior.",
      ),
      step(
        2,
        "**Life Skills action:** Apply persuasive communication, teamwork, and practical segregation drives with local youth clubs.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 1,
      ne: [p("सामाजिक अध्ययनको मुख्य विशेषता कुन हो जसले यसलाई एकल विषयभन्दा फरक बनाउँछ ?")],
      en: [
        p(
          "Which feature distinctly characterizes **Social Studies** compared with single-discipline subjects?",
        ),
      ],
      options: [
        opt(
          "a",
          "बहु–विषयक र एकीकृत दृष्टिकोण (Interdisciplinary approach)",
          "Interdisciplinary and integrated perspective",
        ),
        opt("b", "केवल गणितीय सूत्रको प्रयोग", "Exclusive focus on algebraic proofs"),
        opt("c", "समाजबाट अलग प्रयोगशाला अध्ययन", "Purely laboratory work isolated from society"),
        opt("d", "अतीतका कथामात्र समेट्नु", "Covering mythology without modern civics"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "गणितीय सूत्र विशुद्ध गणितका अङ्ग हुन्; सामाजिक अध्ययनले इतिहास, भूगोल, अर्थशास्त्र र नागरिकशास्त्र जोड्छ।",
            en: "Pure formulas belong to mathematics; Social Studies weaves history, geography, civics, and economics.",
          },
          c: {
            ne: "समाज नै सामाजिक अध्ययनको मुख्य प्रयोगशाला हो।",
            en: "Human society itself serves as the living field of Social Studies.",
          },
          d: {
            ne: "यसमा इतिहाससँगै वर्तमान संविधान, अर्थतन्त्र र मानव अधिकार समावेश हुन्छन्।",
            en: "Modern constitutional governance, economy, and human rights are central to the subject.",
          },
        }),
        explanation: {
          ne: [
            p(
              "सामाजिक अध्ययनले इतिहास, भूगोल, समाजशास्त्र, नागरिकशास्त्र र अर्थशास्त्रलाई एकीकृत (Interdisciplinary) रूपमा अध्ययन गर्छ।",
            ),
          ],
          en: [
            p(
              "**Social Studies** unifies multiple social sciences to explain real-world human societies and civic life.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-soc-02-jivanopayogi-sip",
    code: "c11-soc-02-t1",
    titleNe: "विश्व स्वास्थ्य सङ्गठनका १० जीवनोपयोगी सिपहरू",
    titleEn: "WHO 10 Core Life Skills & Decision Competence",
    prefix: "NEB 11 Social Studies Ch2",
    lessonNe: [
      p(
        "{{विश्व स्वास्थ्य सङ्गठन|WHO}} ले सकारात्मक र अनुकूल व्यवहारका लागि **१० वटा मूल जीवनोपयोगी सिप** पहिचान गरेको छ, जसलाई संज्ञानात्मक (Thinking), सामाजिक (Social) र संवेगात्मक (Emotional) गरी तीन समूहमा वर्गीकरण गरिन्छ।",
      ),
      table(
        ["समूह", "मूल जीवनोपयोगी सिपहरू", "दैनिक जीवनमा प्रयोग"],
        [
          [
            "संज्ञानात्मक सिप (Thinking)",
            "निर्णय क्षमता, समस्या समाधान, सिर्जनात्मक र समालोचनात्मक चिन्तन",
            "करियर छनोट, तथ्य र अफवाह छुट्याउने",
          ],
          [
            "सामाजिक सिप (Social)",
            "प्रभावकारी सञ्चार, पारस्परिक सम्बन्ध, सहानुभूति (Empathy)",
            "टिमवर्क, साथीभाइको दबाब (Peer Pressure) बाट बच्ने",
          ],
          [
            "संवेगात्मक सिप (Emotional)",
            "आत्म–बोध (Self-awareness), तनाव र संवेग व्यवस्थापन",
            "परीक्षाको डर र क्रोध सन्तुलन राख्ने",
          ],
        ],
        "WHO का १० जीवनोपयोगी सिपको वर्गीकरण",
      ),
      callout(
        "tip",
        "**Sympathy vs Empathy:** सहानुभूति (Sympathy) ले अरूको दुःखमा दया देखाउँछ, तर **समानुभूति (Empathy)** ले आफूलाई अरूको स्थानमा राखेर भावना बुझ्दछ।",
      ),
      quickCheck(
        "अरूको दृष्टिकोण र पीडालाई **आफ्नै स्थानमा उभिएर महसुस गर्ने सिप** लाई के भनिन्छ ?",
        [
          { id: "a", text: "ईर्ष्या (Envy)" },
          { id: "b", text: "समानुभूति (Empathy)" },
          { id: "c", text: "आक्रामकता (Aggression)" },
        ],
        "b",
        "**समानुभूति (Empathy)** सामाजिक तथा पारस्परिक सम्बन्धको आधारशिला हो जसले अरूको भावना साँचो रूपमा बुझ्न सिकाउँछ।",
        "अरूको जुत्तामा खुट्टा राखेर हेर्नु भन्नाले कुन सिप बुझिन्छ ?",
      ),
    ],
    lessonEn: [
      p(
        "The {{World Health Organization|WHO}} defines **10 core life skills** grouped across cognitive (thinking), interpersonal (social), and emotional self-regulation domains for healthy decision-making.",
      ),
      table(
        ["Domain", "WHO Core Life Skills", "Everyday Application"],
        [
          [
            "Cognitive / Thinking",
            "Decision making, Problem solving, Critical & Creative thinking",
            "Evaluating fake news & academic choices",
          ],
          [
            "Social / Interpersonal",
            "Effective communication, Interpersonal relationships, Empathy",
            "Resisting negative peer pressure with respect",
          ],
          [
            "Emotional Coping",
            "Self-awareness, Coping with stress, Coping with emotions",
            "Staying calm before NEB board exams",
          ],
        ],
        "Classification of WHO 10 Core Life Skills",
      ),
      callout(
        "tip",
        "**Assertive communication** ('saying no politely and firmly') protects personal values without violating others' dignity—unlike passive or aggressive behavior.",
      ),
      quickCheck(
        "Which WHO life skill involves understanding another person's feelings from **their own perspective**?",
        [
          { id: "a", text: "Conformity" },
          { id: "b", text: "Empathy" },
          { id: "c", text: "Prejudice" },
        ],
        "b",
        "**Empathy** enables compassionate listening, reduces bullying, and deepens constructive social bonds.",
        "Which skill bridges emotional understanding between two people?",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "WHO का १० जीवनोपयोगी सिपमध्ये समालोचनात्मक चिन्तन (Critical Thinking) र आत्म–बोध (Self-awareness) सबै सिपको आधार मानिन्छन्।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Self-awareness** (knowing strengths, triggers, and values) underpins every other WHO life skill.",
      ),
    ],
    exampleNe: [
      p(
        "साथीहरूको समूहले परीक्षा अघि पढाइ छाडेर अस्वस्थ लतमा लाग्न दबाब दिइरहेका छन्। कुन जीवनोपयोगी सिपले सही समाधान दिन्छ ?",
      ),
      step(1, "**समालोचनात्मक चिन्तन:** दीर्घकालीन असर (स्वास्थ्य, भविष्य र परिवार) को वस्तुनिष्ठ मूल्याङ्कन गर्ने।"),
      step(
        2,
        "**दृढ सञ्चार (Assertive Communication) र निर्णय क्षमता:** सम्बन्ध नबिगारी स्पष्ट र आत्मविश्वासपूर्वक 'नाइँ' भनी सुरक्षित विकल्प रोज्ने।",
      ),
    ],
    exampleEn: [
      p("Peers pressure a student to skip classes for an unsafe habit. Apply two WHO life skills."),
      step(
        1,
        "**Critical Thinking & Decision Making:** Weigh short-term peer approval against long-term health and study goals.",
      ),
      step(
        2,
        "**Effective Assertive Communication:** Decline firmly and politely without aggression while preserving self-respect.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("समस्या समाधान (Problem Solving) को पहिलो वैज्ञानिक चरण कुन हो ?")],
      en: [p("What is the logical **first step** in structured Problem Solving?")],
      options: [
        opt("a", "सङ्कट टार्न तुरुन्त अरूलाई दोष दिनु", "Blaming external factors immediately"),
        opt(
          "b",
          "समस्याको वास्तविक स्वरूप र जड कारण स्पष्ट पहिचान गर्नु",
          "Clearly identifying and defining the problem",
        ),
        opt("c", "एउटै पुरानो उपाय बिना सोच लागू गर्नु", "Applying an old habit blindly"),
        opt("d", "नतिजा समीक्षा नगरी समाधान छाड्नु", "Skipping evaluation altogether"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "दोषारोपणले मूल कारण सुल्झाउँदैन।", en: "Blame shifts focus away from root causes." },
          c: {
            ne: "प्रत्येक समस्याको सन्दर्भ फरक हुने भएकाले विकल्प विश्लेषण जरुरी छ।",
            en: "Effective problem solving explores multiple alternatives first.",
          },
          d: { ne: "मूल्याङ्कन अन्तिम चरण हो, पहिलो होइन।", en: "Evaluation is the closing feedback step." },
        }),
        explanation: {
          ne: [p("समस्याको सही पहिचान र परिभाषा नै विकल्प खोज्ने र उपयुक्त समाधान छान्ने पहिलो आधार हो।")],
          en: [
            p(
              "Accurate **problem identification** precedes brainstorming options, selecting the best solution, and evaluating outcomes.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-soc-03-tanav-dvandva",
    code: "c11-soc-03-t1",
    titleNe: "तनाव र द्वन्द्व व्यवस्थापन (Stress & Conflict Management)",
    titleEn: "Managing Stress & Constructive Conflict Resolution",
    prefix: "NEB 11 Social Studies Ch3",
    lessonNe: [
      p(
        "{{तनाव|Stress}} भन्नाले मानसिक वा शारीरिक दबाबप्रति शरीरले दिने प्रतिक्रिया हो। सन्तुलित तनाव ({{Eustress|सकारात्मक तनाव}}) ले काममा ऊर्जा दिन्छ भने अत्यधिक तनाव ({{Distress|नकारात्मक तनाव}}) ले स्वास्थ्य र निर्णय क्षमतामा ह्रास ल्याउँछ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "सक्रिय श्रवण", detail: "दुवै पक्षको कुरा ध्यानपूर्वक सुन्ने", tone: "primary" },
            { label: "मूल कारण पहिचान", detail: "व्यक्ति होइन समस्यामा केन्द्रित", tone: "neutral" },
            { label: "वार्ता र मध्यस्थता", detail: "Negotiation / Mediation उपाय", tone: "warning" },
            { label: "Win–Win सहमति", detail: "दुवै पक्षको हित र दिगो मेलमिलाप", tone: "success" },
          ],
        },
        "रचनात्मक द्वन्द्व रूपान्तरण प्रक्रिया (Conflict Resolution Cycle)",
        "हिंसा होइन संवाद, सहमति र Win–Win दृष्टिकोणले द्वन्द्वलाई सकारात्मक परिवर्तनमा बदल्छ।",
      ),
      table(
        ["द्वन्द्व शैली", "परिणाम", "व्यावहारिक उदाहरण"],
        [
          ["सहकार्य (Collaborating)", "Win–Win (दुवैलाई लाभ)", "पारस्परिक संवादबाट साझा सहमति"],
          ["सम्झौता (Compromising)", "दुवैले थोरै त्याग गर्ने", "समय र बजेट बाँडफाँड सहमति"],
          ["प्रतिस्पर्धा (Competing)", "Win–Lose (एकपक्षीय जित)", "अधिकृत संकट आदेश वा आपतकालीन नियम"],
          ["पन्छिने (Avoiding)", "तत्काल समाधान नहुने", "छोटो समय शान्त हुन विषय स्थगित"],
        ],
        "द्वन्द्व व्यवस्थापनका प्रमुख शैलीहरू",
      ),
      quickCheck(
        "दुवै पक्षको स्वार्थ र सम्बन्ध दुवै जोगिने **सर्वोत्तम द्वन्द्व समाधान परिणाम** कुन हो ?",
        [
          { id: "a", text: "Lose–Lose (दुवै पक्षलाई हानि)" },
          { id: "b", text: "Win–Lose (एउटाको मात्र जित)" },
          { id: "c", text: "Win–Win (सहकार्यबाट दुवै पक्षको हित)" },
        ],
        "c",
        "**सहकार्य (Collaborating)** बाट निस्कने Win–Win सहमति दिगो शान्ति र विश्वासका लागि सर्वोत्तम हुन्छ।",
        "शान्तिपूर्ण सहअस्तित्वका लागि कस्तो सहमति दिगो हुन्छ ?",
      ),
    ],
    lessonEn: [
      p(
        "{{Stress|तनाव}} is the body's psychophysical response to demanding situations: mild {{Eustress|सकारात्मक तनाव}} sharpens focus before deadlines, whereas chronic {{Distress|नकारात्मक तनाव}} impairs immunity and judgment. Constructive {{Conflict Resolution|द्वन्द्व व्यवस्थापन}} turns disagreement into mutual problem solving.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Active Listening", detail: "Hear concerns without interruption", tone: "primary" },
            { label: "Separate People", detail: "Focus on issues, not ego attacks", tone: "neutral" },
            { label: "Mediate / Negotiate", detail: "Brainstorm fair joint options", tone: "warning" },
            { label: "Win–Win Accord", detail: "Sustainable trust & harmony", tone: "success" },
          ],
        },
        "Constructive Conflict Transformation Cycle",
        "Dialogue and mediation prevent interpersonal friction from escalating into hostility.",
      ),
      table(
        ["Conflict Style", "Outcome", "Best Used When"],
        [
          ["Collaborating", "Win–Win", "Both relationship and issue are crucial"],
          ["Compromising", "Balanced give-and-take", "Quick fair settlement is needed"],
          ["Competing", "Win–Lose", "Urgent safety rules leave zero debate"],
          ["Accommodating", "Lose–Win", "Maintaining harmony outweighs trivial stakes"],
        ],
        "Thomas–Kilmann Conflict Resolution Modes",
      ),
      quickCheck(
        "Which conflict-handling outcome resolves root causes while **preserving trust for both parties**?",
        [
          { id: "a", text: "Win–Lose domination" },
          { id: "b", text: "Lose–Lose stalemate" },
          { id: "c", text: "Win–Win collaboration" },
        ],
        "c",
        "**Win–Win collaboration** integrates both parties' underlying needs into a durable solution.",
        "Which outcome strengthens long-term cooperation?",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "तनाव व्यवस्थापनका स्वस्थ उपाय: ४–७–८ श्वासप्रश्वास, नियमित व्यायाम, समय तालिका, सकारात्मक चिन्तन र विश्वसनीय व्यक्तिसँग संवाद।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Healthy stress coping uses deep breathing, time prioritization, exercise, adequate sleep, and seeking counsel rather than substance abuse.",
      ),
    ],
    exampleNe: [
      p(
        "दुई कक्षा सहपाठीबिच सामुदायिक परियोजनाको विषय छनोटमा चर्को विवाद भयो। सहजकर्ता (Mediator) को रूपमा कसरी मिलाउनुहुन्छ ?",
      ),
      step(1, "दुवैलाई आलोपालो बोल्न दिई भावना शान्त पार्ने र साझा लक्ष्य ('उत्कृष्ट रिपोर्ट तयार पार्ने') स्मरण गराउने।"),
      step(2, "दुवैका राम्रा विचार समेटिएको संयुक्त उप–विषय वा कार्यविभाजन तयार पारी Win–Win सहमति गराउने।"),
    ],
    exampleEn: [
      p("Two classmates clash over picking a community survey topic. Act as a neutral peer mediator."),
      step(1, "Use turn-taking and active listening to separate personal ego from the shared goal."),
      step(
        2,
        "Blend elements of both proposals into one joint project plan achieving a **Win–Win** agreement.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("अध्ययन वा काममा सकारात्मक ऊर्जा, उत्साह र सिर्जनात्मक एकाग्रता जगाउने हल्का तनावलाई के भनिन्छ ?")],
      en: [
        p(
          "What term describes mild, motivating stress that **boosts focus and performance** before an important challenge?",
        ),
      ],
      options: [
        opt("a", "डिस्ट्रेस (Distress)", "Distress"),
        opt("b", "बर्नआउट (Burnout)", "Burnout"),
        opt("c", "युस्ट्रेस (Eustress)", "Eustress"),
        opt("d", "एङ्जाइटी डिसअर्डर", "Chronic panic"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "Distress नकारात्मक र हानिकारक तनाव हो।",
            en: "Distress refers to overwhelming, harmful stress.",
          },
          b: {
            ne: "Burnout दीर्घकालीन अत्यधिक थकान र उदासीनता हो।",
            en: "Burnout marks chronic exhaustion and detachment.",
          },
          d: {
            ne: "यो मानसिक स्वास्थ्य समस्याको अवस्था हो।",
            en: "Panic reflects severe acute anxiety, not healthy activation.",
          },
        }),
        explanation: {
          ne: [p("**Eustress** (*Eu* = राम्रो) ले कार्यक्षमता र तयारीमा सकारात्मक प्रेरणा प्रदान गर्छ।")],
          en: [
            p(
              "**Eustress** provides optimal arousal that sharpens attention, motivation, and goal performance.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-soc-04-pariyojana-karya",
    code: "c11-soc-04-t1",
    titleNe: "परियोजना कार्य, सामुदायिक अध्ययन र प्रतिवेदन लेखन",
    titleEn: "Project Work, Field Observation & Report Writing",
    prefix: "NEB 11 Social Studies Ch4",
    lessonNe: [
      p(
        "{{परियोजना कार्य|Project Work}} कक्षाकोठाको ज्ञानलाई वास्तविक समाजसँग जोड्ने प्रयोगात्मक विधि हो। सामुदायिक अध्ययनमा विद्यार्थीले **प्रत्यक्ष अवलोकन, अन्तर्वार्ता र प्रश्नावली** मार्फत प्राथमिक तथ्याङ्क सङ्कलन गरी निष्कर्ष निकाल्दछन्।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "शीर्षक र उद्देश्य", detail: "समस्या पहिचान र कार्ययोजना", tone: "primary" },
            { label: "तथ्याङ्क सङ्कलन", detail: "अवलोकन, प्रश्नावली, अन्तर्वार्ता", tone: "neutral" },
            { label: "विश्लेषण", detail: "तालिका, चार्ट र व्याख्या", tone: "warning" },
            { label: "प्रतिवेदन प्रस्तुति", detail: "निष्कर्ष, सुझाव र सन्दर्भसूची", tone: "success" },
          ],
        },
        "सामुदायिक परियोजना कार्यका ४ प्रमुख चरण",
        "अनुसन्धान नैतिकता अनुसार उत्तरदाताको गोपनीयता र पूर्वसहमति अनिवार्य राखिन्छ।",
      ),
      table(
        ["तथ्याङ्क स्रोत", "सङ्कलन विधि", "उदाहरण"],
        [
          [
            "प्राथमिक स्रोत (Primary Data)",
            "अवलोकन, अन्तर्वार्ता, प्रश्नावली, FGD",
            "किसानसँग प्रत्यक्ष भेटेर उत्पादकत्व सोध्नु",
          ],
          [
            "द्वितीयक स्रोत (Secondary Data)",
            "पुस्तक, जनगणना रिपोर्ट, जर्नल, वेबसाइट",
            "राष्ट्रिय तथ्याङ्क कार्यालय २०७८ को जनगणना हेर्नु",
          ],
        ],
        "प्राथमिक र द्वितीयक तथ्याङ्कबिचको भिन्नता",
      ),
      quickCheck(
        "राष्ट्रिय तथ्याङ्क कार्यालयको प्रकाशित **जनगणना २०७८ को पुस्तक** प्रयोग गरी गरिएको अध्ययन कुन स्रोतमा पर्छ ?",
        [
          { id: "a", text: "प्राथमिक स्रोत (Primary Source)" },
          { id: "b", text: "द्वितीयक स्रोत (Secondary Source)" },
          { id: "c", text: "काल्पनिक अनुमान" },
        ],
        "b",
        "पहिले नै सङ्कलित तथा प्रकाशित प्रतिवेदन, पुस्तक वा सरकारी अभिलेख **द्वितीयक स्रोत (Secondary Source)** हुन्।",
        "आफैँ फिल्डमा गएर सङ्कलन गरेको र अरूले प्रकाशित गरेकोबिच फरक छुट्याउनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Project Work|परियोजना कार्य}} connects classroom theories to community realities through **field observation, interviews, questionnaires, and data interpretation**.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Topic & Plan", detail: "Scope, objectives & tools", tone: "primary" },
            { label: "Field Collection", detail: "Survey, observation & interview", tone: "neutral" },
            { label: "Analysis", detail: "Tables, charts & key patterns", tone: "warning" },
            { label: "Report & Viva", detail: "Findings, ethics & bibliography", tone: "success" },
          ],
        },
        "Stages of Community Study & Project Reporting",
        "Ethical fieldwork requires informed consent, honesty, and respect for local customs.",
      ),
      table(
        ["Data Type", "Collection Method", "Example"],
        [
          [
            "Primary Data",
            "Observation, Questionnaire, Interview",
            "Conducting a household waste survey yourself",
          ],
          [
            "Secondary Data",
            "Census reports, Books, Archives, Journals",
            "Using Nepal National Census 2078 BS tables",
          ],
        ],
        "Primary vs Secondary Data in Field Research",
      ),
      quickCheck(
        "Which source is used when a student cites tables already published in **Nepal's Population Census 2078 BS**?",
        [
          { id: "a", text: "Primary field observation" },
          { id: "b", text: "Secondary data source" },
          { id: "c", text: "Unverified rumour" },
        ],
        "b",
        "Previously compiled and published records constitute **secondary data**.",
        "Who originally collected the Census figures?",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "मानक परियोजना प्रतिवेदनमा शीर्षक पृष्ठ, प्राक्कथन, परिचय/उद्देश्य, अध्ययन विधि, तथ्याङ्क प्रस्तुति, निष्कर्ष/सुझाव र सन्दर्भ सामग्री रहन्छन्।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "A standard project report includes Title Page, Introduction & Objectives, Methodology, Data Presentation & Analysis, Conclusion/Recommendations, and References.",
      ),
    ],
    exampleNe: [
      p("तपाईं स्थानीय सहकारी संस्थाको बचत बानी अध्ययन गर्दै हुनुहुन्छ। कस्ता प्रश्न र नैतिकता अपनाउनु पर्छ ?"),
      step(1, "अन्तर्वार्ता अघि संस्था र सदस्यलाई अध्ययनको उद्देश्य बताई **स्वैच्छिक सहमति (Informed Consent)** लिने।"),
      step(2, "व्यक्तिगत खाता विवरण गोप्य राखी समग्र बचत दरलाई स्तम्भचित्र (Bar Chart) मा प्रस्तुत गर्ने।"),
    ],
    exampleEn: [
      p("Outline ethical safeguards when surveying members of a local saving-and-credit cooperative."),
      step(1, "Disclose academic purpose clearly and obtain voluntary informed consent from respondents."),
      step(2, "Anonymize personal balances and report only aggregated percentages in your final tables."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 1,
      ne: [
        p(
          "परियोजना कार्यको तथ्याङ्क सङ्कलनमा **अन्य व्यक्तिबाट पहिले नै सङ्कलित नभएको, अनुसन्धानकर्ताले फिल्डमै गएर पहिलो पटक जुटाउने तथ्याङ्क** कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which type of data is gathered **first-hand by the researcher directly from the field** for a specific project?",
        ),
      ],
      options: [
        opt("a", "द्वितीयक तथ्याङ्क", "Secondary data"),
        opt("b", "प्रकाशित पत्रिकाको लेख", "Magazine editorial"),
        opt("c", "अनुमानित कथा", "Fictional narrative"),
        opt("d", "प्राथमिक तथ्याङ्क (Primary Data)", "Primary data"),
      ],
      answer: {
        type: "mcq",
        correct: "d",
        whyWrong: whyWrong({
          a: {
            ne: "द्वितीयक तथ्याङ्क अरूले पहिले नै तयार पारेको सामग्री हो।",
            en: "Secondary data already exists from prior collectors.",
          },
          b: {
            ne: "पत्रिकाको लेख प्रकाशित द्वितीयक सामग्री हो।",
            en: "Published articles are secondary sources.",
          },
          c: {
            ne: "वैज्ञानिक अध्ययनमा काल्पनिक विवरण अमान्य हुन्छ।",
            en: "Scientific reports rely on verifiable evidence, not fiction.",
          },
        }),
        explanation: {
          ne: [
            p("प्रत्यक्ष अवलोकन, अन्तर्वार्ता र प्रश्नावलीबाट आफैँ जुटाइने तथ्याङ्क **प्राथमिक तथ्याङ्क (Primary Data)** हो।"),
          ],
          en: [
            p(
              "**Primary data** is collected directly at the source via surveys, interviews, or observations.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-soc-05-suchana-prabidhi",
    code: "c11-soc-05-t1",
    titleNe: "सूचना तथा सञ्चार प्रविधिको प्रयोग र साइबर सुरक्षा",
    titleEn: "ICT Applications, Digital Citizenship & Cyber Safety in Nepal",
    prefix: "NEB 11 Social Studies Ch5",
    lessonNe: [
      p(
        "{{सूचना तथा सञ्चार प्रविधि|ICT}} ले इन्टरनेट, इ–गभर्नेन्स, इ–कमर्स र डिजिटल सिकाइमार्फत सेवा प्रवाहलाई छिटो र पारदर्शी बनाएको छ। नेपालमा साइबर अपराध नियन्त्रणका लागि **विद्युतीय कारोबार ऐन, २०६३** लागू छ।",
      ),
      table(
        ["अवधारणा", "व्याख्या र नेपाली उदाहरण", "सुरक्षा वा नैतिक अभ्यास"],
        [
          [
            "इ–गभर्नेन्स (e-Governance)",
            "नागरिक एप, अनलाइन कर/लोकसेवा फारम",
            "आधिकारिक `.gov.np` डोमेनमात्र प्रयोग गर्ने",
          ],
          ["फिसिङ (Phishing)", "झुटा लिंक पठाई OTP र पासवर्ड चोर्ने ठगी", "अपरिचित लिंक नखोल्ने र OTP कसैलाई नदिने"],
          [
            "साइबर बुलिङ / मानहानि",
            "अनलाइन धम्की, चरित्रहत्या वा अश्लील प्रचार",
            "विद्युतीय कारोबार ऐन २०६३ को दफा ४७ अनुसार सजाय",
          ],
          [
            "बौद्धिक चोरी (Plagiarism)",
            "अरूको सामग्री श्रेय नदिई कपी गर्नु",
            "स्रोत उद्धरण (Citation) र कपिराइट सम्मान",
          ],
        ],
        "डिजिटल नागरिकता, अवसर र साइबर कानुन",
      ),
      callout(
        "warning",
        "डिजिटल फुटप्रिन्ट (Digital Footprint) स्थायी हुन्छ: सामाजिक सञ्जालमा पोस्ट, शेयर वा कमेन्ट गर्नुअघि **THINK** (True, Helpful, Inspiring, Necessary, Kind) सिद्धान्त जाँच्नुहोस्।",
      ),
      quickCheck(
        "नेपालमा अनलाइन चरित्रहत्या, ह्याकिङ र डिजिटल ठगीविरुद्ध कारबाही गर्ने मुख्य कानुन कुन हो ?",
        [
          { id: "a", text: "विद्युतीय कारोबार ऐन, २०६३ (Electronic Transactions Act 2063 BS)" },
          { id: "b", text: "यातायात व्यवस्था ऐन" },
          { id: "c", text: "वन ऐन" },
        ],
        "a",
        "**विद्युतीय कारोबार ऐन, २०६३** (विशेषतः दफा ४७ र ह्याकिङसम्बन्धी दफाहरू) नेपालको प्रमुख साइबर कानुनी आधार हो।",
        "डिजिटल हस्ताक्षर र साइबर कसुरसमेट्ने २०६३ को ऐन सम्झनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Information and Communication Technology|ICT}} transforms education, e-commerce, and public services (such as Nepal's **Nagarik App**), while requiring strong **cyber hygiene** governed by Nepal's **Electronic Transactions Act, 2063 BS**.",
      ),
      table(
        ["Concept", "Nepal Context & Example", "Responsible Practice"],
        [
          [
            "e-Governance",
            "Nagarik App, online tax/PAN & passport forms",
            "Verify official `.gov.np` portals",
          ],
          [
            "Phishing Attack",
            "Fake bank/lottery SMS seeking eSewa/bank OTP",
            "Never share OTPs or click suspicious links",
          ],
          [
            "Cyber Crime (Sec 47)",
            "Online harassment, fake profiles & hacking",
            "Report to Nepal Police Cyber Bureau",
          ],
          ["Digital Ethics", "Avoiding plagiarism & hate speech online", "Cite sources & protect privacy"],
        ],
        "Digital Citizenship & Cyber Safety Essentials",
      ),
      callout(
        "warning",
        "Always enable **Two-Factor Authentication (2FA)** and think before posting—your **digital footprint** cannot easily be erased.",
      ),
      quickCheck(
        "Which primary Nepalese statute prosecutes hacking, digital forgery, and online defamation?",
        [
          { id: "a", text: "Electronic Transactions Act, 2063 BS (2008)" },
          { id: "b", text: "Forest and Wildlife Act" },
          { id: "c", text: "Public Roads Act" },
        ],
        "a",
        "Nepal's **Electronic Transactions Act, 2063 BS** provides legal recognition for digital signatures and penalizes cyber offences.",
        "Recall the 2063 BS statute covering electronic records.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "बलियो पासवर्ड + 2FA (Two-Factor Authentication) + स्रोत प्रमाणीकरण (Fact-check) असल डिजिटल नागरिकका मुख्य गुण हुन्।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Strong unique passwords, 2FA, source verification, and respectful online behavior define **responsible digital citizenship**.",
      ),
    ],
    exampleNe: [
      p(
        "तपाईंको मोबाइलमा 'तपाईंले रु. १,००,००० चिठ्ठा जित्नुभयो, वालेट PIN र OTP पठाउनुहोस्' भन्ने सन्देश आयो। के गर्नुहुन्छ ?",
      ),
      step(
        1,
        "यो **फिसिङ (Phishing / Social Engineering)** ठगी हो भनी चिन्ने; कुनै लिंक नखोल्ने र OTP/PIN कहिल्यै नपठाउने।",
      ),
      step(2, "नम्बर ब्लक गरी नजिकको प्रहरी वा **नेपाल प्रहरी साइबर ब्युरो** मा स्क्रिनसटसहित उजुरी गर्ने।"),
    ],
    exampleEn: [
      p("An unknown SMS claims you won NPR 1,00,000 and asks for your digital wallet OTP. Respond safely."),
      step(
        1,
        "Recognize it as **phishing / social engineering**; never click unknown links or disclose OTPs.",
      ),
      step(
        2,
        "Block the sender and alert Nepal Police Cyber Bureau or your service provider's official helpline.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("झुटो इमेल वा SMS मार्फत बैंक/वालेटको **पासवर्ड वा OTP चोर्ने साइबर ठगी** लाई के भनिन्छ ?")],
      en: [
        p(
          "What is the term for cyber fraud that tricks users via fake messages or lookalike pages into **revealing passwords or OTPs**?",
        ),
      ],
      options: [
        opt("a", "क्लाउड ब्याकअप", "Cloud backup"),
        opt("b", "फिसिङ (Phishing)", "Phishing"),
        opt("c", "फायरवाल (Firewall)", "Firewall filtering"),
        opt("d", "डेटा इन्क्रिप्सन", "Data encryption"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "ब्याकअप डेटा सुरक्षित राख्ने उपाय हो।",
            en: "Backups protect data recovery, not steal credentials.",
          },
          c: { ne: "फायरवालले अनधिकृत नेटवर्क पहुँच रोक्छ।", en: "A firewall is a defensive security barrier." },
          d: { ne: "इन्क्रिप्सनले डेटालाई गोप्य कोडमा सुरक्षित गर्छ।", en: "Encryption safeguards confidentiality." },
        }),
        explanation: {
          ne: [p("**फिसिङ (Phishing)** मा ठगहरूले विश्वसनीय संस्थाको नक्कल गरी गोप्य OTP वा पासवर्ड हात पार्छन्।")],
          en: [
            p(
              "**Phishing** impersonates trusted banks or portals to harvest sensitive login credentials or OTPs.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-soc-06-manav-vikas-sabhyata",
    code: "c11-soc-06-t1",
    titleNe: "मानव विकास र प्राचीन नदी किनारका सभ्यताहरू",
    titleEn: "Human Evolution & Ancient River-Valley Civilisations",
    prefix: "NEB 11 Social Studies Ch6",
    lessonNe: [
      p(
        "{{मानव विकास|Human Evolution}} *Australopithecus* हुँदै *Homo habilis* (औजार निर्माता), *Homo erectus* (सिधा उभिने र आगो प्रयोग), *Neanderthal* र आधुनिक *Homo sapiens* सम्म पुग्यो। नवपाषाण युग (Neolithic Age) को **कृषि क्रान्ति** ले मानवलाई स्थायी बस्ती र प्राचीन सभ्यतामा पुर्‍यायो।",
      ),
      table(
        ["प्राचीन सभ्यता", "नदी", "अद्वितीय योगदान"],
        [
          ["मेसोपोटामिया (सुमेर/बेबिलोन)", "टाइग्रिस र युफ्रेटस", "पहिलो लिपि (Cuneiform), पाङ्ग्रा, हम्मुराबीको कानुन"],
          ["मिश्र (Egypt)", "नाइल नदी", "पिरामिड, हाइरोग्लिफिक्स लिपि, ३६५ दिने सौर्य पात्रो"],
          ["सिन्धु घाँटी (हडप्पा/मोहेन्जोदारो)", "सिन्धु नदी", "सुव्यवस्थित सहरी नाला, इँटाका घर र स्नानगार"],
          ["चीन (ह्वाङ्हो)", "ह्वाङ्हो (पहेंलो नदी)", "कागज, रेशम, छापाखाना, कम्पास र बारुद"],
          ["नेपाल (काठमाडौँ उपत्यका)", "बागमती", "किरात संस्कृति, लिच्छवि वास्तुकला र स्वर्णयुग"],
        ],
        "प्राचीन विश्व र नेपालका प्रमुख सभ्यताहरू",
      ),
      quickCheck(
        "**हम्मुराबीको लिखित कानुन संहिता र Cuneiform लिपि** कुन प्राचीन नदी–सभ्यताको देन हो ?",
        [
          { id: "a", text: "मिश्रको नाइल सभ्यता" },
          { id: "b", text: "सिन्धु घाँटी सभ्यता" },
          { id: "c", text: "मेसोपोटामिया सभ्यता (टाइग्रिस–युफ्रेटस)" },
        ],
        "c",
        "**मेसोपोटामिया** (आधुनिक इराक क्षेत्र) ले किलाकार (Cuneiform) लिपि, ६० को गणना र हम्मुराबीको संहिता विश्वलाई दियो।",
        "दुई नदीबिचको भूमि कुन सभ्यता थियो ?",
      ),
    ],
    lessonEn: [
      p(
        "{{Human evolution|मानव विकास}} progressed from bipedal hominids through tool-making (*Homo habilis*), upright fire-users (*Homo erectus*), and modern thinking humans (*Homo sapiens*). The **Neolithic Agricultural Revolution** enabled settled villages beside fertile rivers.",
      ),
      table(
        ["Ancient Civilisation", "River System", "Landmark Contributions"],
        [
          ["Mesopotamia", "Tigris & Euphrates", "Cuneiform script, wheel, Code of Hammurabi"],
          ["Ancient Egypt", "Nile River", "Pyramids, hieroglyphics, 365-day solar calendar"],
          ["Indus Valley (Harappa)", "Indus River", "Grid town planning, covered drainage & Granary"],
          ["Ancient China", "Huang He (Yellow)", "Silk, paper, printing, compass & gunpowder"],
          ["Kathmandu Valley", "Bagmati Basin", "Early Kirat settlement & Lichhavi golden heritage"],
        ],
        "Cradles of River-Valley Civilisation",
      ),
      quickCheck(
        "Which ancient river-valley civilisation pioneered **Cuneiform writing and the Code of Hammurabi**?",
        [
          { id: "a", text: "Egyptian Civilisation" },
          { id: "b", text: "Indus Valley Civilisation" },
          { id: "c", text: "Mesopotamian Civilisation" },
        ],
        "c",
        "**Mesopotamia** ('land between the Tigris and Euphrates') produced cuneiform clay tablets and early codified laws.",
        "Match Cuneiform writing to its river basin.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "प्राचीन सबै सभ्यता नदी किनारमा विकसित हुनुको मुख्य कारण उर्वर पाँगो माटो, सिँचाइ, पिउने पानी र जल यातायातको सहजता थियो।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Early civilisations flourished in **river valleys** thanks to alluvial soil, steady irrigation, drinking water, and trade transport.",
      ),
    ],
    exampleNe: [
      p("सिन्धु घाँटी (हडप्पा) सभ्यताको नगर योजनाले आजको सहरी नेपाललाई के पाठ सिकाउँछ ?"),
      step(1, "सडकहरू ९० डिग्रीमा काटिएका (Grid Pattern) र घरघरमा पक्की ढल निकास प्रणाली थियो।"),
      step(2, "नेपालका आधुनिक सहरहरूमा पनि पहिले ढल, सडक र खुला स्थान योजनाबद्ध बनाएर मात्र बस्ती बसाउनु आवश्यक छ।"),
    ],
    exampleEn: [
      p(
        "What urban-planning lesson can modern Nepali cities draw from the Indus Valley sites of Harappa and Mohenjo-daro?",
      ),
      step(
        1,
        "Indus towns featured perpendicular grid streets, baked-brick homes, and covered street drainage.",
      ),
      step(
        2,
        "Proactive drainage, zoning, and public spaces prevent seasonal flooding and chaotic urban sprawl.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 1,
      ne: [p("मानव इतिहासमा घुमन्ते सिकारी जीवनबाट स्थायी गाउँ र कृषितर्फको रूपान्तरण कुन युगमा भयो ?")],
      en: [
        p(
          "During which prehistoric era did humans shift from nomadic hunting-gathering to **settled farming and villages**?",
        ),
      ],
      options: [
        opt("a", "नवपाषाण युग (Neolithic Age)", "Neolithic Age"),
        opt("b", "पुरापाषाण युग (Palaeolithic Age)", "Palaeolithic Age"),
        opt("c", "अन्तरिक्ष युग", "Space Age"),
        opt("d", "डिजिटल युग", "Digital Age"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "पुरापाषाण युगमा मानव ढुङ्गाका खस्रा औजार र सिकारमा निर्भर थियो।",
            en: "Palaeolithic people lived as nomadic hunter-gatherers.",
          },
          c: {
            ne: "अन्तरिक्ष युग बीसौँ शताब्दीको आधुनिक काल हो।",
            en: "The Space Age began only in the 20th century.",
          },
          d: { ne: "डिजिटल युग हालको सूचना प्रविधि काल हो।", en: "The Digital Age is contemporary." },
        }),
        explanation: {
          ne: [p("**नवपाषाण युग (Neolithic Age)** मा खेतीपाती र पशुपालन सुरु भई मानव स्थायी बस्तीमा बस्न थाल्यो।")],
          en: [
            p(
              "The **Neolithic Revolution** introduced plant cultivation, animal domestication, and permanent settlements.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-soc-07-madhyakalin-bishwa",
    code: "c11-soc-07-t1",
    titleNe: "मध्यकालीन एसिया, पुनर्जागरण र औद्योगिक क्रान्ति",
    titleEn: "Medieval Asia (Malla Nepal), Renaissance & Industrial Revolution",
    prefix: "NEB 11 Social Studies Ch7",
    lessonNe: [
      p(
        "{{मध्यकालीन युग|Medieval Period}} मा युरोपमा सामन्तवाद चल्दा एसिया र नेपालको **मल्लकाल** कला, वास्तुकला (पाटन, भक्तपुर, काठमाडौँ दरबार) र तिब्बत व्यापारमा शिखरमा थियो। युरोपमा चौधौँ शताब्दीको **पुनर्जागरण (Renaissance)** ले तर्क, विज्ञान र मानवतावाद जगायो।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "पुनर्जागरण (Renaissance)", detail: "विज्ञान, कला र छापाखानाको प्रसार", tone: "primary" },
            { label: "भौगोलिक खोज", detail: "कोलम्बस र भास्को दा गामाको यात्रा", tone: "neutral" },
            { label: "औद्योगिक क्रान्ति (१७६०+)", detail: "बाफ इन्जिन र कारखाना उत्पादन", tone: "warning" },
            { label: "आधुनिक विश्व", detail: "सहरीकरण, लोकतन्त्र र व्यापार विस्तार", tone: "success" },
          ],
        },
        "मध्यकालबाट आधुनिक विश्वमा रूपान्तरणको शृङ्खला",
        "पुनर्जागरणको वैज्ञानिक सोचले नै १८औँ शताब्दीको औद्योगिक क्रान्ति सम्भव बनायो।",
      ),
      quickCheck(
        "सन् १७६० तिर **बेलायतबाट सुरु भएको औद्योगिक क्रान्ति** को मुख्य इन्धन र इन्जिन आधार के थियो ?",
        [
          { id: "a", text: "सौर्य प्यानल र फाइबर अप्टिक्स" },
          { id: "b", text: "कोइला, फलाम र जेम्स वाटको बाफ इन्जिन (Steam Engine)" },
          { id: "c", text: "केवल काठको हलो" },
        ],
        "b",
        "कोइला, फलाम र बाफ इन्जिनले हस्तशिल्प उत्पादनलाई विशाल कारखाना प्रणालीमा रूपान्तरण गर्‍यो।",
        "औद्योगिक क्रान्तिको १८औँ शताब्दीको मुख्य यान्त्रिक खोज सम्झनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "While feudalism shaped medieval Europe, medieval Asia witnessed vibrant trade along the Silk Road and Nepal's **Malla Golden Age** of pagoda architecture, woodcarving, and trans-Himalayan commerce. Later, the European **Renaissance** ignited humanist science and paved the way for the **Industrial Revolution**.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Renaissance (14th–16th c.)", detail: "Humanism, Galileo & printing", tone: "primary" },
            { label: "Age of Discovery", detail: "Global maritime trade routes", tone: "neutral" },
            { label: "Industrial Revolution", detail: "Steam engine & mechanized mills", tone: "warning" },
            { label: "Modern Economy", detail: "Urbanization & factory labor", tone: "success" },
          ],
        },
        "Transition from the Medieval to the Modern World",
        "Scientific inquiry unlocked industrial mechanization in 18th-century Britain.",
      ),
      quickCheck(
        "Which country initiated the **first Industrial Revolution** around 1760 using coal, iron, and steam power?",
        [
          { id: "a", text: "Britain (Great Britain)" },
          { id: "b", text: "Australia" },
          { id: "c", text: "Brazil" },
        ],
        "a",
        "**Great Britain** led the Industrial Revolution thanks to abundant coal/iron, textile inventions, maritime trade, and capital.",
        "Where did James Watt's improved steam engine power textile mills?",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "पुनर्जागरण (Renaissance = पुनर्जन्म) इटालीको फ्लोरेन्स सहरबाट सुरु भयो जहाँ लियोनार्दो दा भिन्ची, माइकलएन्जेलो र ग्यालिलियो जस्ता प्रतिभा जन्मिए।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "The **Renaissance** began in Florence, Italy, reviving Greco-Roman learning alongside modern empirical science.",
      ),
    ],
    exampleNe: [
      p("नेपालको मध्यकालीन **मल्ल शासनकाल (१२०१–१७६९ ई.)** लाई किन कला र संस्कृतिको स्वर्णयुग मानिन्छ ?"),
      step(
        1,
        "काठमाडौँ, पाटन र भक्तपुरका विश्वसम्पदा दरबार क्षेत्र, न्यातपोल, पचपन्न झ्याले दरबार र काष्ठमण्डप निर्माण भए।",
      ),
      step(2, "नेपाल–तिब्बत व्यापार विस्तारसँगै नेपाली कालिगढ (जस्तै अरनिकोको परम्परा) ले दक्षिण एसियामा ख्याति कमाए।"),
    ],
    exampleEn: [
      p(
        "Why is Nepal's **Malla period** acclaimed for cultural brilliance despite political division into three kingdoms?",
      ),
      step(
        1,
        "Healthy artistic rivalry built UNESCO-listed Durbar Squares, Nyatapola Temple, and exquisite Newari metalwork.",
      ),
      step(
        2,
        "Trans-Himalayan trade with Tibet flourished alongside civic irrigation, guthi trusts, and vibrant festivals.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("युरोपमा पुनर्जागरण (Renaissance) को जन्मस्थान मानिने सहर र देश कुन हो ?")],
      en: [p("Which city and country is recognized as the **cradle of the European Renaissance**?")],
      options: [
        opt("a", "लन्डन, बेलायत", "London, Britain"),
        opt("b", "फ्लोरेन्स, इटाली", "Florence, Italy"),
        opt("c", "टोकियो, जापान", "Tokyo, Japan"),
        opt("d", "बर्लिन, जर्मनी", "Berlin, Germany"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "बेलायत औद्योगिक क्रान्तिको जन्मस्थल हो।",
            en: "Britain sparked the Industrial Revolution later.",
          },
          c: { ne: "जापान एसियामा पर्छ।", en: "Tokyo is in East Asia." },
          d: {
            ne: "जर्मनीमा गुटेनबर्गको छापाखाना र धर्मसुधार प्रमुख थिए तर पुनर्जागरण इटालीबाट थालनी भयो।",
            en: "The Renaissance began in Italian city-states led by Florence.",
          },
        }),
        explanation: {
          ne: [p("**इटालीको फ्लोरेन्स** १४औँ शताब्दीमा कला, साहित्य र मानवतावादी पुनर्जागरणको केन्द्र थियो।")],
          en: [
            p(
              "**Florence, Italy** sparked the Renaissance through wealthy patronage, classical manuscripts, and realist art.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-soc-08-manav-vatavaran",
    code: "c11-soc-08-t1",
    titleNe: "मानव, नेपालको भौगोलिक विविधता, जलवायु परिवर्तन र दिगो विकास",
    titleEn: "People, Nepal's Ecological Belts, Climate Change & SDGs",
    prefix: "NEB 11 Social Studies Ch8",
    lessonNe: [
      p(
        "नेपाल उत्तर–दक्षिणको सानो दूरीमै तराई ($60$ मि.) देखि विश्वको सर्वोच्च शिखर सगरमाथा ($8{,}848.86$ मि.) सम्म फैलिएकाले हिमाल, पहाड र तराई तीनै **भौगोलिक प्रदेश** र जैविक विविधताको खानी हो।",
      ),
      table(
        ["भौगोलिक प्रदेश", "कुल भूभाग %", "जलवायु र मुख्य आर्थिक क्रियाकलाप"],
        [
          ["हिमाली प्रदेश", "करिब १५%", "शीत र टुन्ड्रा; याक/भेडा पालन, जडीबुटी, पर्वतारोहण र पर्यटन"],
          ["पहाडी प्रदेश", "करिब ६८%", "समशीतोष्ण; गरा खेत, चिया/कफी/अलैँची, फलफूल र जलविद्युत"],
          ["तराई प्रदेश", "करिब १७%", "उष्ण मनसुनी; नेपालको अन्नभण्डार (धान, गहुँ, उखु) र उद्योग"],
        ],
        "नेपालका तीन भौगोलिक प्रदेश र मानव अनुकूलन",
      ),
      callout(
        "tip",
        "संयुक्त राष्ट्रसङ्घीय **दिगो विकास लक्ष्य (SDGs 2016–2030)** का **१७ लक्ष्यहरू** ले वातावरण संरक्षण र भावी पुस्ताको अधिकार सुरक्षित गर्दै विकास गर्ने नीति लिन्छन्।",
      ),
      quickCheck(
        "विश्वव्यापी कार्बन उत्सर्जनमा नेपालको योगदान $0.1\\%$ भन्दा कम भए तापनि हिमाल पग्लने र **हिमताल विस्फोट (GLOF)** को उच्च जोखिम किन छ ?",
        [
          { id: "a", text: "नेपालको कमजोर हिमाली भू–बनोट र तीव्र तापक्रम वृद्धिका कारण" },
          { id: "b", text: "नेपालमा समुद्री तट लामो भएकाले" },
          { id: "c", text: "नेपालमा एकै प्रकारको मरुभूमि मात्र भएकाले" },
        ],
        "a",
        "उच्च हिमाली क्षेत्रमा विश्व औसतभन्दा छिटो तापक्रम बढ्ने हुँदा हिमनदी पग्लेर इम्जा वा च्छो रोल्पा जस्ता हिमताल फुट्ने जोखिम उच्च रहन्छ।",
        "भूपरिवेष्ठित हिमाली राष्ट्रको विशिष्ट संवेदनशीलता विचार गर्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "Within a narrow north–south span rising from Jhapa ($60\\text{ m}$) to Mount Everest ($8{,}848.86\\text{ m}$), Nepal hosts **Mountain, Hill, and Terai ecological belts**, making human adaptation inseparable from **climate change** resilience and the **UN Sustainable Development Goals (SDGs)**.",
      ),
      table(
        ["Ecological Belt", "Land Area Share", "Climate & Human Livelihoods"],
        [
          [
            "Himalayan (Mountain)",
            "~15%",
            "Alpine/Tundra; yak herding, medicinal herbs (Yarsagumba), mountaineering",
          ],
          ["Hilly Region", "~68%", "Temperate monsoon; terrace farming, tea/cardamom, hydropower"],
          [
            "Terai Plains",
            "~17%",
            "Subtropical; Nepal's grain basket (rice, wheat, sugarcane) & manufacturing",
          ],
        ],
        "Human Adaptation Across Nepal's Three Geographical Regions",
      ),
      callout(
        "tip",
        "**Sustainable Development** meets present needs without compromising the ability of future generations to meet theirs (*Brundtland Report*, **17 UN SDGs by 2030**).",
      ),
      quickCheck(
        "Why does Nepal face severe **Glacial Lake Outburst Flood (GLOF)** hazards despite emitting under $0.1\\%$ of global greenhouse gases?",
        [
          { id: "a", text: "Rapid Himalayan warming and steep, fragile mountain topography" },
          { id: "b", text: "Long oceanic coastlines vulnerable to cyclones" },
          { id: "c", text: "Absence of river drainage systems" },
        ],
        "a",
        "High-altitude mountains warm faster than the global average, rapidly melting glaciers and swelling glacial lakes.",
        "Consider Nepal's high-elevation topography.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "वातावरणीय न्याय र नेपाल: नेपाल जस्तो कम कार्बन उत्सर्जन गर्ने हिमाली राष्ट्रका लागि हरित ऊर्जा, अनुकूलन (Adaptation) र हानि–नोक्सानी कोष (Loss & Damage Fund) प्रमुख मुद्दा हुन्।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "For Nepal, climate justice centers on mountain adaptation, clean hydropower exports, forest stewardship (over 44% forest cover), and global Loss & Damage financing.",
      ),
    ],
    exampleNe: [
      p("हरित विकास (Green Economy) अन्तर्गत नेपालले कसरी ३ वटा दिगो विकास लक्ष्य एकैसाथ हासिल गर्न सक्छ ?"),
      step(1, "**लक्ष्य ७ र १३:** पेट्रोलियम आयात घटाई स्वच्छ **जलविद्युत (EV, इन्डक्सन चुल्हो)** प्रवर्द्धन गर्ने।"),
      step(2, "**लक्ष्य १५:** सामुदायिक वन संरक्षणमार्फत जैविक विविधता र इको–टुरिजमबाट स्थानीय रोजगारी सिर्जना गर्ने।"),
    ],
    exampleEn: [
      p("Show how Nepal's hydropower + community forestry advances multiple **UN SDGs** at once."),
      step(
        1,
        "**SDG 7 & 13 (Clean Energy & Climate Action):** Replace imported fossil fuels with hydro-powered EVs and electric cooking.",
      ),
      step(
        2,
        "**SDG 15 (Life on Land):** Community forest user groups preserve biodiversity while generating ecotourism income.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("नेपालको **सबैभन्दा ठुलो भूभाग (करिब ६८%)** कुन भौगोलिक प्रदेशले ओगटेको छ ?")],
      en: [p("Which ecological belt covers the **largest share (~68%) of Nepal's total land area**?")],
      options: [
        opt("a", "तराई प्रदेश", "Terai Region"),
        opt("b", "हिमाली प्रदेश", "Himalayan Region"),
        opt("c", "पहाडी प्रदेश (Hilly Region)", "Hilly Region"),
        opt("d", "भित्री मधेस मात्र", "Inner Terai alone"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "तराईले करिब १७% भूभाग ओगटे पनि सर्वाधिक जनसङ्ख्या (५३%+) यहाँ छ।",
            en: "Terai occupies ~17% of land area though holding over half the population.",
          },
          b: { ne: "हिमाली प्रदेशले करिब १५% भूभाग ओगट्छ।", en: "Mountains occupy roughly 15% of Nepal's area." },
          d: {
            ne: "भित्री मधेस पहाडी र चुरेबिचको उपत्यका भाग हो।",
            en: "Inner Terai valleys represent only a small belt.",
          },
        }),
        explanation: {
          ne: [
            p("नेपालको कुल क्षेत्रफलमध्ये पहाडी प्रदेशले सर्वाधिक **करिब ६८%**, तराईले **१७%** र हिमालले **१५%** ओगट्छन्।"),
          ],
          en: [
            p(
              "By area, Nepal's **Hilly region covers ~68%**, compared with ~17% for the Terai and ~15% for the Mountains.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-soc-09-samajik-samasya",
    code: "c11-soc-09-t1",
    titleNe: "सामाजिक समस्या, विभेद र संवैधानिक उपचार",
    titleEn: "Social Problems, Discrimination & Constitutional Safeguards",
    prefix: "NEB 11 Social Studies Ch9",
    lessonNe: [
      p(
        "{{सामाजिक समस्या|Social Problems}} भन्नाले समाजको ठुलो हिस्सालाई असर पार्ने अवाञ्छनीय अवस्था हुन् जस्तै लागूऔषध दुर्व्यसन, मानव बेचबिखन, दाइजो, छाउपडी, बालविवाह र जातीय छुवाछूत। नेपालको **संविधान २०७२** ले कानुनद्वारा यी कुरीति दण्डनीय बनाएको छ।",
      ),
      table(
        ["संवैधानिक धारा", "मौलिक हक", "सामाजिक समस्यामा संरक्षण"],
        [
          ["धारा १८", "समानताको हक", "लिङ्ग, जात, धर्म वा क्षेत्रका आधारमा भेदभाव निषेध"],
          ["धारा २४", "छुवाछूत तथा भेदभावविरुद्धको हक", "सार्वजनिक वा निजी स्थानमा जातीय छुवाछूत दण्डनीय अपराध"],
          ["धारा २९", "शोषणविरुद्धको हक", "मानव बेचबिखन, बँधुवा श्रम र बालश्रम पूर्ण प्रतिबन्ध"],
          ["धारा ३८ र ३९", "महिला तथा बालबालिकाको हक", "बालविवाह, हिंसा र दाइजो जस्ता कुप्रथाबाट कानुनी सुरक्षा"],
        ],
        "सामाजिक कुरीति र विभेद अन्त्य गर्ने प्रमुख संवैधानिक हकहरू",
      ),
      quickCheck(
        "नेपालको संविधान २०७२ को कुन धाराले **कुनै पनि व्यक्तिलाई निजको उत्पत्ति, जात, जाति, समुदाय वा पेसाका आधारमा छुवाछूत गर्न निषेध** गरेको छ ?",
        [
          { id: "a", text: "धारा २४ (छुवाछूत तथा भेदभावविरुद्धको हक)" },
          { id: "b", text: "धारा ४० (सम्पत्ति विवरणमात्र)" },
          { id: "c", text: "धारा ३२ मात्र" },
        ],
        "a",
        "**धारा २४** र जातीय भेदभाव तथा छुवाछूत (कसुर र सजाय) ऐन २०६८ ले छुवाछूतलाई फौजदारी अपराध र क्षतिपूर्तियोग्य कसुर मानेको छ।",
        "मौलिक हकको धारा २४ स्मरण गर्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Social problems|सामाजिक समस्या}}—including drug abuse, human trafficking, child marriage, dowry (*Daijo*), *Chhaupadi*, and caste untouchability—harm human dignity and national cohesion. Nepal's **Constitution of Nepal 2072 BS (2015)** establishes enforceable fundamental rights against them.",
      ),
      table(
        ["Article (2072 BS)", "Fundamental Right", "Protection Against Social Evils"],
        [
          [
            "Article 18",
            "Right to Equality",
            "Prohibits discrimination on gender, caste, religion, or origin",
          ],
          [
            "Article 24",
            "Right against Untouchability",
            "Criminalizes caste-based exclusion in public & private spheres",
          ],
          [
            "Article 29",
            "Right against Exploitation",
            "Bans human trafficking, forced labor, and harmful traditions",
          ],
          [
            "Articles 38–39",
            "Women & Child Rights",
            "Criminalizes child marriage, dowry violence, and abuse",
          ],
        ],
        "Key Constitutional Remedies Against Social Discrimination",
      ),
      quickCheck(
        "Which Article of Nepal's Constitution 2072 BS explicitly guarantees the **Right against Untouchability and Discrimination**?",
        [
          { id: "a", text: "Article 24" },
          { id: "b", text: "Article 36" },
          { id: "c", text: "Article 44" },
        ],
        "a",
        "**Article 24** makes untouchability a punishable offence entitling victims to legal compensation.",
        "Recall Articles 18–29 of Part 3 (Fundamental Rights).",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "कानुन मात्र पर्याप्त हुँदैन: सामाजिक समस्या उन्मूलनका लागि **सचेतना + शिक्षा + आर्थिक सशक्तीकरण + कडा कानुनी कार्यान्वयन** चारै स्तम्भ आवश्यक छन्।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Legal reform succeeds only when paired with community awareness, universal schooling, women's economic empowerment, and strict law enforcement.",
      ),
    ],
    exampleNe: [
      p(
        "गाउँमा १७ वर्षीया किशोरीको बालविवाह हुन लागेको जानकारी मिल्यो। नेपालको कानुन र सामाजिक उपायअनुसार के कदम चाल्नुपर्छ ?",
      ),
      step(
        1,
        "**कानुनी आधार:** मुलुकी अपराध संहिता २०७४ अनुसार नेपालमा विवाहको न्यूनतम उमेर **२० वर्ष** हो; बालविवाह स्वतः बदर र दण्डनीय हुन्छ।",
      ),
      step(
        2,
        "**व्यावहारिक कदम:** बाल हेल्पलाइन (**१०९८**), प्रहरी वा वडा बालअधिकार समितिलाई खबर गरी परिवारलाई स्वास्थ्य र शिक्षाको परामर्श दिने।",
      ),
    ],
    exampleEn: [
      p("A community youth group learns of a planned marriage for a 17-year-old girl. How should they act?"),
      step(
        1,
        "**Law:** Under Nepal's National Penal Code 2074 BS, the legal minimum marriage age is **20 years** regardless of gender.",
      ),
      step(
        2,
        "**Action:** Notify Child Helpline **1098**, local police, or the ward committee to halt the ceremony and counsel the family.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("मुलुकी अपराध संहिता, २०७४ अनुसार नेपालमा **विवाह गर्ने न्यूनतम कानुनी उमेर** कति वर्ष तोकिएको छ ?")],
      en: [p("Under Nepal's National Penal Code 2074 BS, what is the **legal minimum age for marriage**?")],
      options: [
        opt("a", "१८ वर्ष", "18 years"),
        opt("b", "१९ वर्ष", "19 years"),
        opt("c", "२१ वर्ष", "21 years"),
        opt("d", "२० वर्ष (महिला र पुरुष दुवैका लागि)", "20 years for both men and women"),
      ],
      answer: {
        type: "mcq",
        correct: "d",
        whyWrong: whyWrong({
          a: {
            ne: "१८ वर्ष पहिलेको पुरानो कानुनी सीमा थियो (अभिभावकको सहमतिमा), हाल २० वर्ष पुगेको छ।",
            en: "18 is outdated; current law uniformly mandates 20.",
          },
          b: {
            ne: "१९ वर्षमा विवाह कानुनी रूपमा बालविवाह मानिन्छ।",
            en: "Marriage at 19 remains illegal under Nepal law.",
          },
          c: { ne: "नेपालमा २१ होइन २० वर्ष नै न्यूनतम उमेर हो।", en: "Nepal sets 20 years, not 21." },
        }),
        explanation: {
          ne: [
            p(
              "नेपालको प्रचलित कानुनअनुसार महिला र पुरुष दुवैको **२० वर्ष** उमेर पूरा नभई गरिएको विवाह बालविवाह मानी स्वतः बदर र दण्डनीय हुन्छ।",
            ),
          ],
          en: [
            p(
              "Both partners must complete **20 years of age** under Nepal's Penal Code 2074 BS; violations void the marriage and carry penalties.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-soc-10-loktantra-nirvachan",
    code: "c11-soc-10-t1",
    titleNe: "लोकतन्त्र र नेपालको मिश्रित निर्वाचन प्रणाली",
    titleEn: "Democracy & Nepal's Mixed Electoral System (Constitution 2072 BS)",
    prefix: "NEB 11 Social Studies Ch10",
    lessonNe: [
      p(
        "{{लोकतन्त्र|Democracy}} जनताद्वारा, जनताका लागि, जनताको शासन प्रणाली हो। नेपालको संविधान २०७२ ले **प्रतिनिधिसभा ($275$ सदस्य)** मा पहिलो हुने निर्वाचित हुने (FPTP) र समानुपातिक (PR) गरी **मिश्रित निर्वाचन प्रणाली** अवलम्बन गरेको छ।",
      ),
      formulaCard(
        "नेपालको प्रतिनिधिसभा संरचना (HoR = 275)",
        "Total HoR = 165 (FPTP) + 110 (PR) = 275",
        [
          { symbol: "165 (FPTP)", meaning: "प्रत्यक्ष निर्वाचन क्षेत्रबाट सर्वाधिक मत ल्याउने विजयी (60%)" },
          {
            symbol: "110 (PR)",
            meaning: "समानुपातिक बन्दसूचीबाट पार्टी मतको आधारमा समावेशी प्रतिनिधित्व (40%)",
          },
          {
            symbol: "3% Threshold",
            meaning: "राष्ट्रिय दल बन्न PR मा कम्तीमा ३% मत र FPTP मा कम्तीमा १ सिट आवश्यक",
          },
        ],
        "संघीय संसद्मा कम्तीमा ३३% महिला प्रतिनिधित्व संवैधानिक अनिवार्य व्यवस्था छ।",
      ),
      table(
        ["प्रणाली", "मुख्य लाभ", "मुख्य सीमा"],
        [
          ["प्रत्यक्ष निर्वाचन (FPTP)", "मतदातासँग सिधा जवाफदेहिता र स्पष्ट बहुमत", "कम मत ल्याउने समूहको मत खेर जान सक्ने"],
          [
            "समानुपातिक प्रणाली (PR)",
            "महिला, दलित, जनजाति, मधेसी आदिको समावेशी हिस्सा",
            "कहिलेकाहीँ गठबन्धन र अस्थिर सरकार बन्ने जोखिम",
          ],
        ],
        "नेपालको मिश्रित निर्वाचन प्रणालीको सन्तुलन",
      ),
      quickCheck(
        "नेपालको प्रतिनिधिसभामा प्रत्यक्ष (FPTP) तर्फ $165$ सिट छन् भने **समानुपातिक (PR)** तर्फ कति सिट निर्धारण गरिएको छ ?",
        [
          { id: "a", text: "११० सिट" },
          { id: "b", text: "७५ सिट" },
          { id: "c", text: "५९ सिट" },
        ],
        "a",
        "$165$ (प्रत्यक्ष) + $110$ (समानुपातिक) = **$275$** सदस्यीय प्रतिनिधिसभा हुन्छ ($59$ चाहिँ राष्ट्रियसभाका सदस्य हुन्)।",
        "$275 - 165$ गणना गर्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Democracy|लोकतन्त्र}} vests ultimate sovereignty in citizens through periodic, free, and fair elections. Nepal's **Constitution 2072 BS** combines First-Past-The-Post (**FPTP**) and Proportional Representation (**PR**) in a **mixed parallel electoral system**.",
      ),
      formulaCard(
        "Nepal House of Representatives (275 Members)",
        "275 Seats = 165 (FPTP, 60%) + 110 (PR, 40%)",
        [
          { symbol: "165 FPTP", meaning: "Single-member territorial constituencies (plurality winner)" },
          {
            symbol: "110 PR",
            meaning: "Closed party-list proportional seats ensuring constitutional inclusion",
          },
          {
            symbol: "33% Floor",
            meaning: "At least one-third of each party's federal parliamentarians must be women",
          },
        ],
        "The Upper House (National Assembly / राष्ट्रियसभा) consists of 59 members.",
      ),
      table(
        ["Electoral Model", "Core Strength", "Potential Limitation"],
        [
          [
            "FPTP (Plurality)",
            "Direct constituency accountability",
            "Smaller groups may win fewer seats than vote share",
          ],
          [
            "PR (Party List)",
            "Proportional diversity & minority voice",
            "Higher likelihood of coalition fragmentation",
          ],
        ],
        "Why Nepal Chose a Mixed Parallel System",
      ),
      quickCheck(
        "In Nepal's $275$-seat House of Representatives, how many seats are elected via **Proportional Representation (PR)**?",
        [
          { id: "a", text: "110 seats" },
          { id: "b", text: "165 seats" },
          { id: "c", text: "59 seats" },
        ],
        "a",
        "$110$ seats are allocated proportionally from closed party lists alongside $165$ direct FPTP seats ($59$ is the National Assembly).",
        "Subtract $165$ direct seats from $275$.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "निर्वाचन आयोग (संवैधानिक अङ्ग) ले १८ वर्ष पूरा भएका नेपाली नागरिकको मतदाता नामावली संकलन र निष्पक्ष निर्वाचन सञ्चालन गर्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "The independent **Election Commission of Nepal** administers voting for citizens aged **18 years or older** across local, provincial, and federal tiers.",
      ),
    ],
    exampleNe: [
      p(
        "यदि कुनै दलले आम निर्वाचनमा समानुपातिकतर्फ देशभर $2.8\\%$ मत ल्यायो तर प्रत्यक्षमा $2$ सिट जित्यो भने त्यो दलले समानुपातिक सिट पाउँछ कि पाउँदैन ?",
      ),
      step(
        1,
        "प्रतिनिधिसभा सदस्य निर्वाचन ऐनअनुसार समानुपातिक सिट र 'राष्ट्रिय दल' मान्यताका लागि कुल सदर मतको **कम्तीमा ३%** चाहिन्छ।",
      ),
      step(2, "यहाँ $2.8\\% < 3\\%$ भएकाले प्रत्यक्षमा जितेका २ सांसद रहनेछन् तर दलले **समानुपातिक सिट पाउँदैन**।"),
    ],
    exampleEn: [
      p(
        "A party wins $2$ FPTP constituency seats and $2.8\\%$ of the national PR vote. Does it qualify for PR seats?",
      ),
      step(
        1,
        "Nepal's federal election law enforces a **$3\\%$ minimum PR vote threshold** (plus $\\ge 1$ FPTP seat for national party status).",
      ),
      step(
        2,
        "Because $2.8\\% < 3\\%$, its $2$ FPTP winners sit as independents and the party receives **zero PR seats**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "नेपालको प्रतिनिधिसभा र प्रदेशसभाको निर्वाचनमा मतदान गर्न नेपाली नागरिकको **न्यूनतम उमेर** कति वर्ष पूरा भएको हुनुपर्छ ?",
        ),
      ],
      en: [
        p(
          "What is the **minimum voting age** for Nepalese citizens in local, provincial, and federal elections?",
        ),
      ],
      options: [
        opt("a", "१८ वर्ष (18 years)", "18 years"),
        opt("b", "१६ वर्ष (नागरिकता बन्ने उमेर)", "16 years"),
        opt("c", "२० वर्ष", "20 years"),
        opt("d", "२१ वर्ष", "21 years"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "१६ वर्षमा नागरिकता बने पनि मताधिकार १८ वर्ष पूरा भएपछि मात्र प्राप्त हुन्छ।",
            en: "Citizenship is issued at 16, whereas voting begins at 18.",
          },
          c: {
            ne: "२० वर्ष विवाह र धेरै पदको सीमा होइन, मताधिकार १८ नै हो।",
            en: "18—not 20—is the universal adult suffrage age.",
          },
          d: {
            ne: "पञ्चायतकालमा २१ थियो, बहुदल र संविधान २०७२ पछि १८ वर्ष छ।",
            en: "21 was the historical threshold prior to 1990.",
          },
        }),
        explanation: {
          ne: [
            p(
              "नेपालको संविधानको धारा ८४(५) बमोजिम **१८ वर्ष पूरा भएको प्रत्येक नेपाली नागरिक** लाई मतदान गर्ने अधिकार छ।",
            ),
          ],
          en: [
            p(
              "Article 84(5) of Nepal's Constitution grants voting rights to every citizen aged **18 years or above**.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-soc-11-arthik-niti",
    code: "c11-soc-11-t1",
    titleNe: "आर्थिक नीति, तीन–खम्बे अर्थतन्त्र र नेपालको विकास",
    titleEn: "Economic Policy, Nepal's Three-Pillar Economy & Monetary Role",
    prefix: "NEB 11 Social Studies Ch11",
    lessonNe: [
      p(
        "नेपालको संविधानले सार्वजनिक (सरकारी), निजी र सहकारी क्षेत्रको सहभागितामा आधारित **तीन–खम्बे आर्थिक नीति (Three-Pillar Economy)** मार्फत समाजवाद उन्मुख स्वतन्त्र अर्थतन्त्र निर्माण गर्ने लक्ष्य राखेको छ।",
      ),
      table(
        ["नीति प्रकार", "निर्माता निकाय", "प्रमुख उपकरण र उद्देश्य"],
        [
          [
            "वित्तीय नीति (Fiscal Policy)",
            "नेपाल सरकार (अर्थ मन्त्रालय)",
            "बजेट, कर दर, सार्वजनिक खर्च र ऋण; आर्थिक वृद्धि र रोजगारी",
          ],
          [
            "मौद्रिक नीति (Monetary Policy)",
            "नेपाल राष्ट्र बैंक (NRB)",
            "ब्याजदर, CRR, रेपो दर, मुद्रास्फीति नियन्त्रण र विदेशी मुद्रा सञ्चिति",
          ],
          [
            "तीन खम्बा (Three Pillars)",
            "सार्वजनिक + निजी + सहकारी",
            "पूर्वाधार (राज्य), उद्यम/उद्योग (निजी), ग्रामीण बचत/उत्पादन (सहकारी)",
          ],
        ],
        "आर्थिक नीतिका दुई प्रमुख स्तम्भ र नेपालको आर्थिक मोडल",
      ),
      quickCheck(
        "नेपालमा **मुद्रास्फीति (महँगी) नियन्त्रण र बैंकहरूको ब्याजदर/तरलता सन्तुलन** राख्न वार्षिक मौद्रिक नीति कसले जारी गर्छ ?",
        [
          { id: "a", text: "नेपाल राष्ट्र बैंक (NRB)" },
          { id: "b", text: "निर्वाचन आयोग" },
          { id: "c", text: "सर्वोच्च अदालत" },
        ],
        "a",
        "केन्द्रीय बैंकको रूपमा **नेपाल राष्ट्र बैंक** ले मौद्रिक नीति जारी गर्छ भने अर्थ मन्त्रालयले वार्षिक बजेट (Fiscal Policy) ल्याउँछ।",
        "नेपालको केन्द्रीय बैंक कुन हो ?",
      ),
    ],
    lessonEn: [
      p(
        "Nepal's Constitution adopts a **Three-Pillar Economic Policy** coordinating the **Public, Private, and Cooperative** sectors, steered jointly by the government's **Fiscal Policy** and **Nepal Rastra Bank's Monetary Policy**.",
      ),
      table(
        ["Policy Tool", "Issuing Authority", "Core Instruments & Mandate"],
        [
          [
            "Fiscal Policy",
            "Ministry of Finance (Annual Budget)",
            "Taxes, capital spending, subsidies & social security",
          ],
          [
            "Monetary Policy",
            "Nepal Rastra Bank (Central Bank)",
            "Interest rates, CRR, price stability & FX reserves",
          ],
          [
            "Three-Pillar Model",
            "Public + Private + Cooperative",
            "Equitable infrastructure, industry & rural financial access",
          ],
        ],
        "Macroeconomic Policy Architecture of Nepal",
      ),
      quickCheck(
        "Which institution formulates **Monetary Policy** to manage inflation, liquidity, and banking stability in Nepal?",
        [
          { id: "a", text: "Nepal Rastra Bank (NRB)" },
          { id: "b", text: "Commission for Investigation of Abuse of Authority" },
          { id: "c", text: "Department of Roads" },
        ],
        "a",
        "**Nepal Rastra Bank (NRB)** issues Monetary Policy, whereas the Ministry of Finance tables the national Fiscal Budget.",
        "Which institution serves as Nepal's central bank?",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "वित्तीय नीति (बजेट/कर = सरकार) र मौद्रिक नीति (ब्याजदर/मुद्रा = राष्ट्र बैंक) एक–अर्काका पूरक भए मात्र उच्च आर्थिक वृद्धि र न्यून महँगी सम्भव हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Coordinated **Fiscal Policy** (Ministry of Finance) and **Monetary Policy** (NRB) sustain growth while curbing inflation.",
      ),
    ],
    exampleNe: [
      p("यदि बजारमा महँगी (मुद्रास्फीति) अत्यधिक बढ्यो भने केन्द्रीय बैंक र सरकारले कस्तो कदम चाल्न सक्छन् ?"),
      step(1, "**मौद्रिक नीति (NRB):** बैंक ब्याजदर र CRR बढाएर बजारमा अतिरिक्त पैसाको प्रवाह घटाउने।"),
      step(2, "**वित्तीय नीति (सरकार):** कालोबजारी नियन्त्रण गर्ने र कृषि/आयात आपूर्ति सहज बनाउने।"),
    ],
    exampleEn: [
      p(
        "How do fiscal and monetary authorities respond together if consumer price inflation surges sharply?",
      ),
      step(
        1,
        "**NRB Monetary tightening:** Raise policy interest rates and reserve ratios to slow excess credit.",
      ),
      step(
        2,
        "**Government Fiscal action:** Improve farm supply chains, curb hoarding, and prioritize productive capital expenditure.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "नेपालको संविधानअनुसार राष्ट्रिय अर्थतन्त्र निर्माणका **'तीन खम्बा' (Three Pillars)** भन्नाले कुन–कुन क्षेत्र बुझिन्छ ?",
        ),
      ],
      en: [
        p(
          "According to Nepal's Constitution, which three sectors form the **Three-Pillar National Economy**?",
        ),
      ],
      options: [
        opt("a", "कृषि, उद्योग र पर्यटन मात्र", "Agriculture, industry, and tourism only"),
        opt("b", "सार्वजनिक (सरकारी), निजी र सहकारी क्षेत्र", "Public, Private, and Cooperative sectors"),
        opt("c", "केवल विदेशी अनुदान, ऋण र रेमिट्यान्स", "Foreign aid, loans, and remittances only"),
        opt("d", "शिक्षा, स्वास्थ्य र सुरक्षामात्र", "Education, health, and defense only"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "कृषि, उद्योग र पर्यटन आर्थिक क्षेत्र (Sectors) हुन्, स्वामित्वका खम्बा होइनन्।",
            en: "Those are output industries, not the constitutional ownership pillars.",
          },
          c: {
            ne: "रेमिट्यान्स र ऋण वित्तीय स्रोत हुन्, संवैधानिक खम्बा होइनन्।",
            en: "Remittances and borrowing are funding inflows, not institutional pillars.",
          },
          d: { ne: "यी सामाजिक र प्रशासनिक सेवा क्षेत्र हुन्।", en: "Those are public service ministries." },
        }),
        explanation: {
          ne: [
            p(
              "संविधानको धारा ५०(३) ले **सार्वजनिक, निजी र सहकारी** तीन क्षेत्रको सहभागिता र स्वतन्त्र विकासमा आधारित अर्थतन्त्र तय गरेको छ।",
            ),
          ],
          en: [
            p(
              "Article 50(3) directs Nepal to build a vibrant economy led by **Public, Private, and Cooperative** participation.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-soc-12-vipad-vyavasthapan",
    code: "c11-soc-12-t1",
    titleNe: "विपद् जोखिम व्यवस्थापन चक्र (Disaster Risk Management)",
    titleEn: "Disaster Risk Management Cycle & Nepal's Vulnerability",
    prefix: "NEB 11 Social Studies Ch12",
    lessonNe: [
      p(
        "{{विपद् जोखिम व्यवस्थापन|Disaster Risk Management}} भन्नाले भूकम्प, पहिरो, बाढी, आगलागी वा महामारीबाट हुने मानवीय तथा भौतिक क्षति घटाउन **विपद् अघि, विपद्का बेला र विपद् पछि** गरिने योजनाबद्ध कार्य हो।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "१. न्यूनीकरण (Mitigation)", detail: "भूकम्प प्रतिरोधी भवन संहिता, वृक्षरोपण", tone: "primary" },
            { label: "२. पूर्वतयारी (Preparedness)", detail: "झटपट झोला, ड्रिल र पूर्वचेतावनी", tone: "neutral" },
            { label: "३. प्रतिकार्य (Response)", detail: "खोज, उद्धार, प्राथमिक उपचार र राहत", tone: "warning" },
            { label: "४. पुनर्लाभ (Recovery)", detail: "पुनर्निर्माण (Build Back Better)", tone: "success" },
          ],
        },
        "विपद् जोखिम व्यवस्थापनका ४ चक्र चरणहरू",
        "नेपालमा विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन ऐन, २०७४ र राष्ट्रिय प्राधिकरण (NDRRMA) कार्यरत छन्।",
      ),
      quickCheck(
        "भूकम्प आउनुअघि नै **भूकम्प प्रतिरोधी भवन निर्माण संहिता लागू गर्नु र 'झटपट झोला (Go-Bag)' तयार पार्नु** कुन चरणमा पर्दछन् ?",
        [
          { id: "a", text: "विपद् पछिको पुनर्निर्माण" },
          { id: "b", text: "प्रतिकार्य र खोज–उद्धार" },
          { id: "c", text: "विपद् अघिको न्यूनीकरण र पूर्वतयारी (Pre-disaster Mitigation & Preparedness)" },
        ],
        "c",
        "क्षति रोक्ने संरचनागत मापदण्ड **न्यूनीकरण** हो भने अभ्यास र झटपट झोला **पूर्वतयारी** हुन्—दुवै विपद् आउनुअघिका सक्रिय चरण हुन्।",
        "घटना हुनुअघिको रोकथाम कुन चरण हो ?",
      ),
    ],
    lessonEn: [
      p(
        "{{Disaster Risk Management|विपद् जोखिम व्यवस्थापन}} reduces human and economic losses from earthquakes, landslides, floods, and fires across **four continuous phases** coordinated in Nepal by the **NDRRMA** under the Disaster Risk Reduction and Management Act, 2074 BS.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "1. Mitigation", detail: "Building codes & slope bio-engineering", tone: "primary" },
            { label: "2. Preparedness", detail: "Go-bags, drills & early warning", tone: "neutral" },
            { label: "3. Response", detail: "Search, rescue, triage & shelter", tone: "warning" },
            { label: "4. Recovery", detail: "Build Back Better reconstruction", tone: "success" },
          ],
        },
        "Four Phases of the Disaster Management Cycle",
        "Investing 1 rupee in pre-disaster mitigation saves many rupees in post-disaster relief.",
      ),
      quickCheck(
        "Enforcing **seismic building codes and keeping a household Go-Bag ready** belong to which disaster phase?",
        [
          { id: "a", text: "Post-disaster recovery" },
          { id: "b", text: "Emergency rescue response" },
          { id: "c", text: "Pre-disaster mitigation and preparedness" },
        ],
        "c",
        "Seismic building codes (**mitigation**) and family Go-Bags (**preparedness**) protect lives before hazards strike.",
        "Do building codes happen before or after an earthquake?",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "विपद् जोखिम समीकरण: **जोखिम (Risk) = प्रकोप (Hazard) × संवेदनशीलता (Vulnerability) ÷ क्षमता (Capacity)** — स्थानीय क्षमता बढाउँदा जोखिम घट्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Risk = (Hazard × Vulnerability) / Capacity**: strengthening community preparedness directly lowers disaster risk.",
      ),
    ],
    exampleNe: [
      p("२०७२ को गोरखा भूकम्पपछि विद्यालय तहमा कस्तो सुरक्षा नियम अपनाइएको छ ?"),
      step(1, "**'झुक, छोप, समाउ' (Drop, Cover, Hold On)** अभ्यास प्रत्येक सत्रमा गराइन्छ।"),
      step(2, "कक्षाकोठाबाट सुरक्षित खुला चौरतर्फ जाने खाली मार्ग (Evacuation Route) चिन्हित राखिन्छ।"),
    ],
    exampleEn: [
      p(
        "State the essential school earthquake protocol practiced across Nepal following the 2072 BS Gorkha Earthquake.",
      ),
      step(
        1,
        "During shaking inside class, practice **Drop, Cover, and Hold On** away from glass windows and heavy shelves.",
      ),
      step(2, "Once shaking stops, evacuate calmly along marked paths to an open assembly ground."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 1,
      ne: [
        p(
          "नेपालमा **बाढी, पहिरो र भूकम्प** जस्ता प्रकोपहरू मध्ये 'विपद् पछिको क्षतिबाट अझ बलियो र सुरक्षित पुनर्निर्माण गर्ने' सिद्धान्तलाई के भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "Which recovery principle emphasizes rebuilding damaged homes and schools **stronger and safer than before**?",
        ),
      ],
      options: [
        opt("a", "अस्थायी टहरा नीतिको निरन्तरता", "Permanent temporary sheltering"),
        opt("b", "आकस्मिक पलायन", "Unplanned relocation"),
        opt("c", "बिल्ड ब्याक बेटर (Build Back Better)", "Build Back Better"),
        opt("d", "जोखिम अनदेखी", "Hazard denial"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "अस्थायी टहरा दीर्घकालीन सुरक्षित आवास होइन।",
            en: "Temporary shelters do not provide long-term resilience.",
          },
          b: {
            ne: "पुनर्निर्माण योजनाबद्ध र सुरक्षित हुनुपर्छ।",
            en: "Recovery relies on planned safer engineering.",
          },
          d: {
            ne: "जोखिम अस्वीकार गर्दा अर्को विपद्मा पुनः उही क्षति दोहोरिन्छ।",
            en: "Ignoring hazards repeats future destruction.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**Build Back Better** सेन्डाइ फ्रेमवर्क (Sendai Framework) र नेपालको पुनर्निर्माण नीति दुवैको मूल मन्त्र हो।",
            ),
          ],
          en: [
            p(
              "**Build Back Better** ensures post-disaster reconstruction incorporates stronger seismic and flood resilience.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c11-soc-13-swasthya-mitavyayi",
    code: "c11-soc-13-t1",
    titleNe: "स्वास्थ्य, सन्तुलित पोषण र मितव्ययी जीवनशैली",
    titleEn: "Health, Balanced Nutrition (BMI) & Thrifty Lifestyle",
    prefix: "NEB 11 Social Studies Ch13",
    lessonNe: [
      p(
        "{{सन्तुलित आहार|Balanced Diet}} ले शरीरलाई आवश्यक कार्बोहाइड्रेट, प्रोटिन, चिल्लो, भिटामिन, खनिज र पानी सही अनुपातमा प्रदान गर्दछ। साथमा **मितव्ययी जीवनशैली** ले फजुल खर्च रोकी बचत र दिगो उपभोगको संस्कृति विकास गर्दछ।",
      ),
      formulaCard(
        "बॉडी मास इन्डेक्स (BMI — Body Mass Index)",
        "BMI = Weight (kg) / [Height (m)]²",
        [
          { symbol: "Normal", meaning: "18.5 – 24.9 kg/m² (स्वस्थ वयस्क दायरा)" },
          { symbol: "Underweight", meaning: "< 18.5 kg/m² (कुपोषण वा न्यून तौल जोखिम)" },
          { symbol: "Overweight+", meaning: ">= 25.0 kg/m² (मोटोपना र नसर्ने रोगको जोखिम)" },
        ],
        "नेपालका स्थानीय अनाज (कोदो, फापर, जौ, दाल–भात, सागपात) पोषणयुक्त र किफायती हुन्छन्।",
      ),
      callout(
        "tip",
        "**आवश्यकता (Needs) बनाम चाहना (Wants):** आधारभूत खाना, शिक्षा र स्वास्थ्य *आवश्यकता* हुन्; ब्रान्डेड देखासिकी र आवेगपूर्ण किनमेल *चाहना* हुन्। मितव्ययी व्यक्तिले पहिले आवश्यकता र बचतमा ध्यान दिन्छ।",
      ),
      quickCheck(
        "कुनै वयस्क व्यक्तिको तौल $64\\text{ kg}$ र उचाइ $1.6\\text{ m}$ छ भने निजको **BMI** कति हुन्छ र कुन श्रेणीमा पर्छ ?",
        [
          { id: "a", text: "25.0 kg/m² — Overweight सीमाको सुरुवात" },
          { id: "b", text: "20.0 kg/m² — पूर्णतः न्यून तौल" },
          { id: "c", text: "15.0 kg/m² — कम तौल" },
        ],
        "a",
        "$\\text{BMI} = 64 / (1.6)^2 = 64 / 2.56 = 25.0\\text{ kg/m}^2$।",
        "सूत्र $W / H^2$ प्रयोग गरी $64 \\div 2.56$ गणना गर्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "A {{balanced diet|सन्तुलित आहार}} combines energy-giving carbohydrates/fats, body-building proteins, and protective vitamins/minerals from affordable local Nepali foods (millet, buckwheat, lentils, greens). Alongside nutrition, a **thrifty lifestyle** prioritizes essentials and long-term savings over wasteful consumption.",
      ),
      formulaCard(
        "Body Mass Index (BMI) Health Metric",
        "BMI = Weight (kg) / [Height (m)]²",
        [
          { symbol: "< 18.5", meaning: "Underweight (undernutrition risk)" },
          { symbol: "18.5 – 24.9", meaning: "Healthy adult weight range" },
          { symbol: ">= 25.0", meaning: "Overweight / higher NCD risk" },
        ],
        "Combine balanced local diets with 30+ minutes of daily physical activity.",
      ),
      callout(
        "tip",
        "**50–30–20 Budgeting Habit:** Cover essential needs (~50%), moderate personal wants (~30%), and protect at least ~20% in disciplined savings or insurance.",
      ),
      quickCheck(
        "Calculate the **BMI** of an adult weighing $64\\text{ kg}$ with a height of $1.6\\text{ m}$.",
        [
          { id: "a", text: "25.0 kg/m²" },
          { id: "b", text: "20.0 kg/m²" },
          { id: "c", text: "40.0 kg/m²" },
        ],
        "a",
        "$\\text{BMI} = 64 / (1.6)^2 = 64 / 2.56 = 25.0\\text{ kg/m}^2$.",
        "Square the height in metres first: $1.6^2 = 2.56$.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "प्रशोधित जङ्क फुड (चाउचाउ/कोल्ड ड्रिङ्क्स) भन्दा घरको ताजा दाल–भात, रोटी, कोदो, दही र मौसमी तरकारी सस्तो र स्वास्थ्यवर्द्धक हुन्छन्।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Traditional whole foods (millet *kodo*, lentils, seasonal greens) deliver far better nutrition per rupee than ultra-processed junk food.",
      ),
    ],
    exampleNe: [
      p("मासिक रु. १२,००० पकेट खर्च/बजेट पाउने विद्यार्थीले मितव्ययी योजना कसरी बनाउने ?"),
      step(1, "**पहिलो प्राथमिकता:** होस्टेल/पुस्तक/यातायात जस्ता *आवश्यकता* रु. ७,००० मा सीमित गर्ने।"),
      step(
        2,
        "**बचत (कम्तीमा २०%):** महिनाको सुरुमै रु. २,५०० छुट्टै बचत खातामा राखी बाँकी रु. २,५०० आकस्मिक तथा वैकल्पिक खर्चमा चलाउने।",
      ),
    ],
    exampleEn: [
      p("Design a monthly thrifty student budget on NPR 12,000."),
      step(1, "**Essentials (~60%):** Allocate NPR 7,000 to study materials, transit, and nutritious meals."),
      step(
        2,
        "**Pay Yourself First (~20%):** Set aside NPR 2,500 at month start in savings, leaving NPR 2,500 for flexible needs.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 1,
      ne: [
        p(
          "नियमित **कोदो, फापर, साग र सिजनल फलफूल** छाडी अति–प्रशोधित जङ्क फुड मात्र खाँदा कुन समूहका रोगको जोखिम तीव्र रूपमा बढ्छ ?",
        ),
      ],
      en: [
        p(
          "Replacing whole grains and greens with ultra-processed junk food sharply increases which category of health risks?",
        ),
      ],
      options: [
        opt(
          "a",
          "मधुमेह, उच्च रक्तचाप जस्ता नसर्ने रोग (NCDs)",
          "Non-communicable diseases (diabetes, hypertension)",
        ),
        opt("b", "तत्काल हड्डी बलियो हुने", "Stronger bone density"),
        opt("c", "फजुल खर्च पूर्ण शून्य हुने", "Zero household waste"),
        opt("d", "प्रतिरोधात्मक क्षमता दोब्बर हुने", "Doubled immunity"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "जङ्क फुडमा क्याल्सियम र सूक्ष्म पोषक तत्व कम हुन्छन्।",
            en: "Ultra-processed foods lack vital calcium and micronutrients.",
          },
          c: {
            ne: "प्याकेट खानेकुरा घरको खानाभन्दा महँगो र मितव्ययीविपरीत हुन्छ।",
            en: "Packaged foods cost more per nutrient than whole local foods.",
          },
          d: {
            ne: "उच्च नुन, चिनी र ट्रान्स फ्याटले प्रतिरक्षा प्रणाली कमजोर पार्छन्।",
            en: "Excess salt, sugar, and trans fats weaken long-term immunity.",
          },
        }),
        explanation: {
          ne: [
            p(
              "असन्तुलित प्रशोधित आहार र निष्क्रिय जीवनशैली **नसर्ने रोग (NCDs)**—मधुमेह, उच्च रक्तचाप र मुटुरोग—को मुख्य कारण हो।",
            ),
          ],
          en: [
            p(
              "Excess sugar, sodium, and trans fats from junk food drive obesity and **non-communicable diseases (NCDs)**.",
            ),
          ],
        },
      },
    },
  },
];

/** Publishes all 13 NEB Class 11 Social Studies & Life Skills topics (idempotent across reruns). */
export async function seedNeb11SocialTopics(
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
    NEB11_SOCIAL_TOPICS,
    stats,
    existingTitles,
  );
}

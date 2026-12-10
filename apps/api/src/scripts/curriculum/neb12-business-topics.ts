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
 * NEB Class 12 Business Studies (all 13 textbook units under `c12-business`, D-145).
 * Every unit carries bilingual lesson + visual/formula + worked example + quickCheck + whyWrong MCQ.
 */
export const NEB12_BUSINESS_TOPICS: DigitalTopicSpec[] = [
  {
    parentCode: "c12-bus-01-nature-of-management",
    code: "c12-bus-01-t1",
    titleNe: "व्यवस्थापनको प्रकृति, तहहरू र कार्यहरू (PODSC)",
    titleEn: "Nature, Levels & Functions of Management (PODSC)",
    prefix: "NEB 12 Business Studies Ch1",
    lessonNe: [
      p(
        "{{व्यवस्थापन|Management}} भनेको संगठनात्मक लक्ष्य प्रभावकारी (अर्थात् सही काम समयमै) र दक्षतापूर्वक (न्यूनतम लागतमा) हासिल गर्न योजना, संगठन, नियुक्ति, निर्देशन र नियन्त्रण गर्ने अविच्छिन्न प्रक्रिया हो।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Planning (योजना)", detail: "लक्ष्य र रणनीति तय गर्ने", tone: "primary" },
            { label: "Organising (संगठन)", detail: "काम, विभाग र अधिकार बाँडफाँड", tone: "neutral" },
            { label: "Staffing & Directing", detail: "दक्ष नियुक्ति, नेतृत्व र उत्प्रेरणा", tone: "warning" },
            { label: "Controlling (नियन्त्रण)", detail: "मापन र सुधारात्मक कदम", tone: "success" },
          ],
        },
        "व्यवस्थापनका ५ प्रमुख कार्यहरू (Management Process Cycle)",
        "नियन्त्रणबाट प्राप्त पृष्ठपोषण (Feedback) ले पुनः अर्को योजना चक्रलाई सुधार्छ।",
      ),
      table(
        ["व्यवस्थापन तह", "पदनाम उदाहरण", "मुख्य भूमिका"],
        [
          ["शीर्ष तह (Top Level)", "सञ्चालक समिति, CEO, MD", "दीर्घकालीन नीति, लक्ष्य र बाह्य समन्वय"],
          ["मध्यम तह (Middle Level)", "विभागीय प्रमुख (HR/Finance Manager)", "नीतिको व्याख्या र विभाग बीच समन्वय"],
          ["तल्लो/सुपरिवेक्षण (Lower Level)", "सुपरभाइजर, फोरम्यान, शाखा प्रमुख", "दैनिक कार्य निर्देशन र गुणस्तर जाँच"],
        ],
        "व्यवस्थापनका ३ तह र जिम्मेवारी",
      ),
      quickCheck(
        "संस्थाको **दीर्घकालीन नीति, दृष्टि (Vision) र कुल बजेट स्वीकृति** व्यवस्थापनको कुन तहको प्रमुख जिम्मेवारी हो ?",
        [
          { id: "a", text: "तल्लो / पर्यवेक्षण तह (Supervisory Level)" },
          { id: "b", text: "शीर्ष तह (Top-Level Management / CEO & Board)" },
          { id: "c", text: "मध्यम तह (Departmental Level)" },
        ],
        "b",
        "रणनीतिक लक्ष्य, नीति निर्माण र बाह्य वातावरणसँगको समन्वय **शीर्ष व्यवस्थापन (Top Level)** को मुख्य कार्य हो।",
        "CEO र सञ्चालक समिति कुन तहमा पर्दछन् ?",
      ),
    ],
    lessonEn: [
      p(
        "{{Management|व्यवस्थापन}} is the continuous process of Planning, Organising, Staffing, Directing, and Controlling (**PODSC**) organizational resources both **effectively** (achieving goals) and **efficiently** (minimizing waste/cost).",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Planning", detail: "Set objectives & action roadmap", tone: "primary" },
            { label: "Organising", detail: "Group tasks & allocate authority", tone: "neutral" },
            { label: "Staffing & Directing", detail: "Hire talent, lead & motivate", tone: "warning" },
            { label: "Controlling", detail: "Compare actuals & correct deviations", tone: "success" },
          ],
        },
        "The Continuous PODSC Management Cycle",
        "Feedback from Controlling loops directly back into the next Planning cycle.",
      ),
      table(
        ["Management Tier", "Sample Roles", "Primary Skills & Scope"],
        [
          [
            "Top-Level Management",
            "Board of Directors, CEO, MD",
            "Conceptual skills; policy, mission & long-term strategy",
          ],
          [
            "Middle-Level Management",
            "HR/Marketing/Finance Heads",
            "Human & tactical translation of policies into plans",
          ],
          [
            "Lower / Supervisory Level",
            "Foreman, Section Officer",
            "Technical skills; daily scheduling, safety & morale",
          ],
        ],
        "Three Levels of Management",
      ),
      quickCheck(
        "Which management tier holds primary responsibility for **overall corporate policy, vision, and long-term survival**?",
        [
          { id: "a", text: "Lower / First-line supervision" },
          { id: "b", text: "Top-level management (Board & CEO)" },
          { id: "c", text: "Middle-level functional managers" },
        ],
        "b",
        "**Top-level management** focuses heavily on conceptual strategy, overall mission, and corporate-wide policies.",
        "Who owns conceptual corporate strategy?",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "प्रभावकारिता (Effectiveness = सही लक्ष्य समयमै पूरा गर्नु) र दक्षता (Efficiency = कम लागत/स्रोतमा उत्पादन गर्नु) दुवै सन्तुलित हुँदा मात्र उत्कृष्ट व्यवस्थापन हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Effectiveness** is 'doing the right things' (goal attainment), while **Efficiency** is 'doing things right' (optimal input-to-output ratio).",
      ),
    ],
    exampleNe: [
      p(
        "कुनै गार्मेन्ट कारखानाले $10{,}000$ ज्याकेटको अर्डर ठीक समयमा डेलिभरी गर्‍यो तर ओभरटाइम र कपडा बर्बादीले लागत २५% बढायो। व्यवस्थापनको मूल्याङ्कन गर्नुहोस्।",
      ),
      step(1, "तोकिएको लक्ष्य र समय पूरा भएकाले व्यवस्थापन **प्रभावकारी (Effective)** रह्यो।"),
      step(2, "तर संसाधन बर्बादी भई लागत बढेको हुनाले **अदक्ष (Inefficient)** मानिन्छ।"),
    ],
    exampleEn: [
      p(
        "A factory delivered $10{,}000$ jackets on schedule, yet high fabric scrap and overtime drove unit cost up by $25\\%$. Assess management.",
      ),
      step(1, "Management was **Effective** because the target output and deadline were met."),
      step(2, "Management was **Inefficient** due to excessive input waste and inflated cost."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("लक्ष्य तय नगरी गरिएको नियन्त्रण असम्भव हुने हुनाले कुन कार्यलाई **व्यवस्थापनको प्राथमिक आधारशिला** भनिन्छ ?")],
      en: [
        p(
          "Which management function is called the **primary foundation** upon which organizing, directing, and controlling depend?",
        ),
      ],
      options: [
        opt("a", "नियन्त्रण (Controlling)", "Controlling"),
        opt("b", "योजना (Planning)", "Planning"),
        opt("c", "नियुक्ति (Staffing)", "Staffing"),
        opt("d", "बजेट समीक्षा", "Auditing"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "नियन्त्रणले योजनामा तोकिएका मापदण्डसँग तुलना गर्ने हुँदा योजनाबिना नियन्त्रण शून्य हुन्छ।",
            en: "Controlling checks actuals against standards set during Planning.",
          },
          c: {
            ne: "कति र कस्ता कर्मचारी चाहिन्छन् भन्ने कुरा पनि पहिले योजनाबाटै तय हुन्छ।",
            en: "Staffing depends on role structures decided after planning.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**योजना (Planning)** ले लक्ष्य, नीति र कार्यविधि निर्धारण गर्ने हुँदा बाँकी सबै व्यवस्थापकीय कार्यहरू यसैमा आधारित हुन्छन्।",
            ),
          ],
          en: [
            p(
              "**Planning** comes first in management and establishes the targets needed before organizing, staffing, and controlling can occur.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-bus-02-management-thought",
    code: "c12-bus-02-t1",
    titleNe: "टेलरको वैज्ञानिक व्यवस्थापन र फेयोलका १४ प्रशासनिक सिद्धान्त",
    titleEn: "Taylor's Scientific Management vs Fayol's 14 Administrative Principles",
    prefix: "NEB 12 Business Studies Ch2",
    lessonNe: [
      p(
        "{{एफ.डब्लु. टेलर|F.W. Taylor}} (वैज्ञानिक व्यवस्थापनका पिता) ले कारखानाको तल्लो तहको श्रम उत्पादकत्व बढाउन समय–गति अध्ययनमा जोड दिए भने {{हेनरी फेयोल|Henri Fayol}} (आधुनिक प्रशासनिक व्यवस्थापनका पिता) ले शीर्ष–तह संगठनका लागि **१४ सिद्धान्त** प्रतिपादन गरे।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            {
              label: "टेलर: Shop-Floor",
              detail: "Time & Motion Study, Differential Piece Rate",
              tone: "primary",
            },
            {
              label: "फेयोल: Top Management",
              detail: "१४ प्रशासनिक सिद्धान्त (Esprit de Corps)",
              tone: "neutral",
            },
            { label: "आदेशको एकता", detail: "१ कर्मचारी = १ मात्र प्रमुख (फेयोल)", tone: "warning" },
            { label: "मानसिक क्रान्ति", detail: "मजदुर र मालिक बीच सहकार्य (टेलर)", tone: "success" },
          ],
        },
        "टेलर र फेयोलका दृष्टिकोणको समन्वय",
        "टेलरको 'Functional Foremanship' मा ८ विशेषज्ञ बोस हुन्छन्, जुन फेयोलको 'आदेशको एकता' भन्दा भिन्न छ।",
      ),
      table(
        ["तुलना आधार", "F.W. Taylor (वैज्ञानिक)", "Henri Fayol (प्रशासनिक)"],
        [
          ["केन्द्रबिन्दु", "कारखाना तह (Shop floor / Workers)", "शीर्ष प्रशासनिक तह (Executives)"],
          [
            "मुख्य औजार/नियम",
            "Science not rule of thumb, Differential wage",
            "१४ सिद्धान्त: श्रम विभाजन, आदेश एकता, Scalar Chain",
          ],
          ["मुख्य भिन्नता", "८ जना Functional bosses (एकता विरुद्ध)", "कठोर 'Unity of Command' (१ प्रमुख मात्र)"],
        ],
        "टेलर र फेयोल तुलनात्मक तालिका",
      ),
      quickCheck(
        "फेयोलको कुन सिद्धान्तले **'एउटा अधीनस्थ कर्मचारीले एक समयमा एक जना मात्र हाकिमबाट आदेश लिनुपर्छ'** भनी जोड दिन्छ ?",
        [
          { id: "a", text: "निर्देशनको एकता (Unity of Direction)" },
          { id: "b", text: "आदेशको एकता (Unity of Command)" },
          { id: "c", text: "सोपान शृङ्खला (Scalar Chain)" },
        ],
        "b",
        "**आदेशको एकता (Unity of Command)** ले दोहोरो आदेश र भ्रम हटाउन 'एक कर्मचारी, एक प्रमुख' नियम लागू गर्छ।",
        "'कमान्ड' -> कसबाट आदेश पाउने; 'डाइरेक्सन' -> साझा योजना।",
      ),
    ],
    lessonEn: [
      p(
        "{{F.W. Taylor|टेलर}} (*Father of Scientific Management*) engineered shop-floor productivity through time/motion studies, whereas {{Henri Fayol|हेनरी फेयोल}} (*Father of Modern Management*) framed **14 Administrative Principles** for top-down executive governance.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Taylor (Bottom-Up)", detail: "Time/Motion study, Mental Revolution", tone: "primary" },
            { label: "Fayol (Top-Down)", detail: "14 Universal Executive Principles", tone: "neutral" },
            {
              label: "Gang Plank Shortcut",
              detail: "Same-level lateral communication under Scalar Chain",
              tone: "warning",
            },
            { label: "Shared Goal", detail: "Division of Work & Organizational Harmony", tone: "success" },
          ],
        },
        "Scientific Management vs Administrative Theory",
        "Note the classic clash: Taylor's 8-boss Functional Foremanship conflicts with Fayol's strict Unity of Command.",
      ),
      table(
        ["Comparison", "F.W. Taylor", "Henri Fayol"],
        [
          ["Focus Level", "Shop-floor workers & factory tools", "Top-level administration & executives"],
          [
            "Core Idea",
            "Replace Rule of Thumb with scientific work study",
            "14 Principles: Division of Work, Authority, Equity",
          ],
          [
            "Command Rule",
            "8 specialized functional foremen per worker",
            "Strict Unity of Command (1 boss per subordinate)",
          ],
        ],
        "Taylor vs Fayol Key Exam Comparison",
      ),
      quickCheck(
        "Which Fayol principle prevents confusion by ensuring each employee reports to **only one superior**?",
        [
          { id: "a", text: "Unity of Direction" },
          { id: "b", text: "Unity of Command" },
          { id: "c", text: "Esprit de Corps" },
        ],
        "b",
        "**Unity of Command** dictates 'one boss for one subordinate', whereas Unity of Direction means 'one head, one plan' per activity group.",
        "Distinguish reporting lines (Command) from departmental goals (Direction).",
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**Gang Plank**: फेयोलको Scalar Chain (माथिदेखि तलसम्मको सोपान) मा आकस्मिक बेला समान तहका कर्मचारीले सिधै सञ्चार गर्न पाउने तेर्सो पुल हो।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "Fayol's **Gang Plank** creates an emergency horizontal bridge between peers at equal hierarchy levels so urgent coordination isn't delayed up and down the Scalar Chain.",
      ),
    ],
    exampleNe: [
      p(
        "यदि एउटै अकाउन्टेन्टलाई फाइनान्स म्यानेजर र अपरेसन म्यानेजर दुवैले फरक–फरक कामको प्राथमिकता दिएमा फेयोलको कुन सिद्धान्त उल्लङ्घन भयो ?",
      ),
      step(1, "दुई हाकिमबाट परस्पर विरोधी आदेश आउँदा कर्मचारी द्विविधामा पर्छन्।"),
      step(2, "यहाँ **आदेशको एकता (Unity of Command)** उल्लङ्घन भएको छ।"),
    ],
    exampleEn: [
      p(
        "An executive assistant receives conflicting urgent tasks from both the Finance VP and Operations VP. Which principle is violated?",
      ),
      step(1, "Having two bosses issuing competing directives creates dual subordination."),
      step(2, "This directly breaches Fayol's **Unity of Command**."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 3,
      ne: [
        p("'सङ्घमा शक्ति हुन्छ (Union is Strength / Team Spirit)' भन्ने भावना जनाउने फेयोलको १४ औँ सिद्धान्त कुन हो ?"),
      ],
      en: [p("Which of Fayol's 14 principles stands for team harmony and 'Union is Strength'?")],
      options: [
        opt("a", "अनुशासन (Discipline)", "Discipline"),
        opt("b", "समानता (Equity)", "Equity"),
        opt("c", "समूह भावना (Esprit de Corps)", "Esprit de Corps"),
        opt("d", "केन्द्रीकरण (Centralisation)", "Centralisation"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "अनुशासनले नियम र सम्झौताको पालना जनाउँछ।",
            en: "Discipline relates to obedience and respect for agreements.",
          },
          b: {
            ne: "Equity ले सबै कर्मचारीप्रति निष्पक्ष र दयालु व्यवहार बुझाउँछ।",
            en: "Equity means fair, unbiased treatment across staff.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**Esprit de Corps** (सहकार्य र समूह भावना) ले व्यवस्थापनलाई 'म' को सट्टा 'हामी' संस्कृति प्रवर्द्धन गर्न सिकाउँछ।",
            ),
          ],
          en: [p("**Esprit de Corps** fosters mutual trust, morale, and team unity ('we' over 'I').")],
        },
      },
    },
  },
  {
    parentCode: "c12-bus-03-planning",
    code: "c12-bus-03-t1",
    titleNe: "योजना (Planning): चरणबद्ध प्रक्रिया, रणनीतिक बनाम सञ्चालन योजना र MBO",
    titleEn: "Planning: Stepwise Process, Strategic vs Operational Plans & MBO",
    prefix: "NEB 12 Business Studies Ch3",
    lessonNe: [
      p(
        "{{योजना|Planning}} भनेको 'के गर्ने, कहिले गर्ने, कसरी गर्ने र कसले गर्ने' भन्ने विषयको अग्रिम निर्णय हो। योजना बिना व्यवस्थापकीय निर्णय अँध्यारोमा तीर चलाउनु जस्तै हुन्छ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "लक्ष्य निर्धारण", detail: "SMART उद्देश्‍य स्पष्ट पार्नु", tone: "primary" },
            { label: "Planning Premises", detail: "भविष्यको बजार/नीतिको पूर्वानुमान", tone: "neutral" },
            { label: "विकल्प मूल्याङ्कन", detail: "लागत–लाभ र जोखिम तुलना", tone: "warning" },
            { label: "छनोट र कार्यान्वयन", detail: "सहायक योजना (बजेट/कार्यतालिका)", tone: "success" },
          ],
        },
        "तार्किक योजना प्रक्रियाका प्रमुख चरणहरू",
        "योजना तयार भएपछि नीति (Standing Plan) र बजेट/कार्यक्रम (Single-use Plan) बनाइन्छन्।",
      ),
      table(
        ["आधार", "रणनीतिक योजना (Strategic)", "सञ्चालन योजना (Operational)"],
        [
          ["तह र अवधि", "शीर्ष व्यवस्थापन; दीर्घकालीन (३–५+ वर्ष)", "सुपरिवेक्षण तह; अल्पकालीन (दैनिक/मासिक)"],
          ["दायरा", "सम्पूर्ण संस्था र बाह्य प्रतिस्पर्धा", "विभाग/शाखाको दैनिक कार्यतालिका"],
        ],
        "रणनीतिक र सञ्चालन योजना तुलना",
      ),
      quickCheck(
        "एकपटक मात्र प्रयोग हुने विशेष लक्ष्य (जस्तै नयाँ कारखाना भवन निर्माण बजेट वा वार्षिक प्रदर्शनी कार्यक्रम) कुन प्रकारको योजना हो ?",
        [
          { id: "a", text: "स्थायी योजना (Standing Plan: नीति, नियम, विधि)" },
          { id: "b", text: "एकल–प्रयोग योजना (Single-Use Plan: बजेट र कार्यक्रम)" },
          { id: "c", text: "अनौपचारिक सञ्जाल" },
        ],
        "b",
        "विशिष्ट अस्थायी परियोजना पूरा भएपछि समाप्त हुने बजेट वा कार्यक्रम **एकल–प्रयोग योजना (Single-Use Plan)** हुन्; नीति र नियम स्थायी योजना हुन्।",
        "दोहोरिने परिस्थिति = Standing; एक पटकको परियोजना = Single-use।",
      ),
    ],
    lessonEn: [
      p(
        "{{Planning|योजना}} decides in advance *what to do, when, how, and by whom*. It bridges the gap between where an organization stands today and where it aims to go tomorrow.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "1. Set Objectives", detail: "Measurable SMART goals", tone: "primary" },
            {
              label: "2. Planning Premises",
              detail: "Forecast economic & market assumptions",
              tone: "neutral",
            },
            { label: "3. Evaluate Options", detail: "Weigh risk, cost & payoff", tone: "warning" },
            {
              label: "4. Select & Derivative Plans",
              detail: "Budgets, policies & action follow-up",
              tone: "success",
            },
          ],
        },
        "Systematic Organizational Planning Sequence",
        "**MBO (Management by Objectives)** popularized by Peter Drucker aligns boss and subordinate targets collaboratively.",
      ),
      table(
        ["Plan Dimension", "Strategic Plan", "Tactical Plan", "Operational Plan"],
        [
          [
            "Owner & Horizon",
            "Top execs; 3–5+ years",
            "Middle heads; 1–2 years",
            "Supervisors; days to months",
          ],
          [
            "Plan Form",
            "Mission, corporate growth",
            "Division quotas & marketing",
            "Schedules, Single-use Budgets vs Standing Rules",
          ],
        ],
        "Hierarchy of Organizational Plans",
      ),
      quickCheck(
        "A project budget created exclusively for launching a **one-time annual tech expo** belongs to which category?",
        [
          { id: "a", text: "Standing Plan (like Policies & Rules)" },
          { id: "b", text: "Single-Use Plan (Programme / Budget)" },
          { id: "c", text: "Perpetual Contingency Policy" },
        ],
        "b",
        "Projects and budgets built for non-recurring events are **Single-Use Plans**, whereas Policies, Rules, and SOPs are Standing Plans.",
        "Is a one-off event schedule reused indefinitely?",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "पीटर ड्रकरद्वारा प्रतिपादित **MBO (Management by Objectives)** मा हाकिम र अधीनस्थ कर्मचारीले संयुक्त रूपमा SMART लक्ष्य तय गर्छन्।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**SMART Goals** = Specific, Measurable, Achievable, Relevant, and Time-bound targets.",
      ),
    ],
    exampleNe: [
      p(
        "'सबै कर्मचारीले कार्यालय समयमा परिचयपत्र अनिवार्य लगाउनुपर्नेछ' र 'कम्पनीले अर्को ३ वर्षमा २०% बजार हिस्सा बढाउनेछ' कुन-कुन योजना हुन् ?",
      ),
      step(1, "परिचयपत्र लगाउने अनिवार्य निर्देशन **स्थायी नियम (Rule / Standing Plan)** हो।"),
      step(2, "३ वर्षमा २०% बजार विस्तार **रणनीतिक उद्देश्य/योजना (Strategic Plan)** हो।"),
    ],
    exampleEn: [
      p(
        "Classify: (i) 'No smoking on factory premises' and (ii) 'Capture 20% EV market share over 5 years.'",
      ),
      step(1, "(i) Strict behavioral mandate = **Rule (Standing Plan)**."),
      step(2, "(ii) Multi-year competitive positioning = **Strategic Plan**."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p("योजना बनाउँदा भविष्यको मुद्रास्फीति, कर दर र मागसम्बन्धी आधारभूत पूर्वानुमान स्थापित गर्ने चरणलाई के भनिन्छ ?"),
      ],
      en: [
        p(
          "What is the planning step that establishes key forecasts and future assumptions (inflation, demand, laws) called?",
        ),
      ],
      options: [
        opt("a", "योजनाको आधारशिला निर्धारण (Developing Planning Premises)", "Developing Planning Premises"),
        opt("b", "भर्ना र छनोट", "Recruitment & Selection"),
        opt("c", "अधिकार प्रत्यायोजन", "Delegation of Authority"),
        opt("d", "ब्रेक-इभन विच्छेदन", "Variance Auditing"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "भर्ना Staffing कार्य हो, योजना चरण होइन।",
            en: "Recruitment falls under Staffing, not Planning premises.",
          },
          c: {
            ne: "अधिकार प्रत्यायोजन Organising को अङ्ग हो।",
            en: "Delegation occurs during Organising.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**Planning Premises** भन्नाले योजना कार्यान्वयन हुने भविष्यको आन्तरिक तथा बाह्य वातावरणबारे गरिने तार्किक पूर्वानुमान हो।",
            ),
          ],
          en: [
            p(
              "**Planning Premises** represent the expected future external and internal conditions assumed across all plans.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-bus-04-decision-making",
    code: "c12-bus-04-t1",
    titleNe: "निर्णय प्रक्रिया: प्रोग्राम्ड बनाम नन-प्रोग्राम्ड र अनिश्चितता अवस्था",
    titleEn: "Decision Making: Rational Process, Programmed vs Non-Programmed & Conditions",
    prefix: "NEB 12 Business Studies Ch4",
    lessonNe: [
      p(
        "{{निर्णय प्रक्रिया|Decision Making}} भन्नाले समस्या समाधानका लागि उपलब्ध विभिन्न विकल्पहरूमध्ये सर्वोत्तम विकल्प छनोट गर्ने बौद्धिक कार्य हो। व्यवस्थापनलाई अक्सर 'निर्णय प्रक्रियाको पर्याय' भनिन्छ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "समस्या पहिचान", detail: "लक्षण र वास्तविक कारण छुट्याउनु", tone: "primary" },
            { label: "विकल्प विकास", detail: "रचनात्मक सम्भावित उपाय खोज्नु", tone: "neutral" },
            { label: "विश्लेषण र छनोट", detail: "Certainty, Risk वा Uncertainty मा तौल", tone: "warning" },
            { label: "कार्यान्वयन र समीक्षा", detail: "परिणाम मूल्याङ्कन (Feedback)", tone: "success" },
          ],
        },
        "तार्किक निर्णय प्रक्रियाका चरणहरू",
        "हर्बर्ट साइमनका अनुसार वास्तविक प्रबन्धकहरू 'Bounded Rationality' (सीमित सूचना/समय) भित्र 'Satisficing' निर्णय गर्छन्।",
      ),
      table(
        ["प्रकार", "प्रकृति र दोहोरिने क्रम", "उदाहरण र तह"],
        [
          [
            "Programmed (नियमित)",
            "दोहोरिने दैनिक समस्या, नियम/SOP तयार",
            "बिदा स्वीकृति, रि–अर्डर लेभल (तल्लो/मध्यम तह)",
          ],
          [
            "Non-Programmed (गैर-नियमित)",
            "अद्वितीय, जटिल र नयाँ परिस्थिति",
            "नयाँ कारखाना स्थापना, विलय (शीर्ष तह)",
          ],
        ],
        "Programmed vs Non-Programmed निर्णय",
      ),
      quickCheck(
        "कम्पनीले पहिलो पटक नयाँ देशमा शाखा खोल्ने वा अर्को बैंकसँग **मर्जर (Merger)** गर्ने निर्णय कुन श्रेणीमा पर्दछ ?",
        [
          { id: "a", text: "Programmed (दैनिक नियमित) निर्णय" },
          { id: "b", text: "Non-Programmed (जटिल र रणनीतिक) निर्णय" },
          { id: "c", text: "केवल यान्त्रिक निर्णय" },
        ],
        "b",
        "पहिले नियम नबनेको, उच्च लगानी र अद्वितीय प्रकृतिको निर्णय **Non-Programmed Decision** हो जुन शीर्ष व्यवस्थापनले लिन्छ।",
        "के मर्जर हरेक दिन दोहोरिने नियमित काम हो?",
      ),
    ],
    lessonEn: [
      p(
        "{{Decision Making|निर्णय प्रक्रिया}} is choosing the best course of action from feasible alternatives to solve problems or capture opportunities. Management scholar Herbert Simon equated management with decision making under **Bounded Rationality**.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "1. Diagnose Problem", detail: "Distinguish root cause from symptoms", tone: "primary" },
            { label: "2. Generate Alternatives", detail: "Brainstorm viable options", tone: "neutral" },
            { label: "3. Evaluate Payoffs", detail: "Certainty / Risk (EMV) / Uncertainty", tone: "warning" },
            { label: "4. Choose & Follow Up", detail: "Execute & monitor real outcomes", tone: "success" },
          ],
        },
        "Rational Decision-Making Sequence",
        "Under **Risk**, outcome probabilities are known (use Expected Monetary Value); under **Uncertainty**, probabilities are unknown (use Maximax/Maximin).",
      ),
      table(
        ["Decision Type", "Frequency & Structure", "Typical Level & Example"],
        [
          [
            "Programmed Decision",
            "Routine, repetitive, governed by SOP/rules",
            "Lower/Middle: Reorder inventory at EOQ, payroll leave",
          ],
          [
            "Non-Programmed Decision",
            "Novel, unstructured, high uncertainty",
            "Top Executives: Mergers, new factory, crisis turnaround",
          ],
        ],
        "Programmed vs Non-Programmed Decisions",
      ),
      quickCheck(
        "Deciding whether to acquire a rival firm or enter a brand-new export country is a classic example of:",
        [
          { id: "a", text: "Routine programmed decision" },
          { id: "b", text: "Strategic non-programmed decision" },
          { id: "c", text: "Standard clerical procedure" },
        ],
        "b",
        "Unstructured, high-stakes, one-off executive moves have no pre-written SOP and are **Non-Programmed Decisions**.",
        "Repetitive rules handle programmed decisions; unique strategy calls for judgment.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "३ निर्णय अवस्था: **Certainty** (१००% नतिजा निश्चित), **Risk** (नतिजाको सम्भाव्यता थाहा भएको), र **Uncertainty** (सम्भाव्यता समेत अज्ञात)।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "Three decision environments: **Certainty** (known outcomes), **Risk** (known outcome probabilities), and **Uncertainty** (unknown probabilities).",
      ),
    ],
    exampleNe: [
      p(
        "यदि कुनै परियोजनामा ६०% सम्भावनामा रु १० लाख नाफा र ४०% सम्भावनामा रु २ लाख नोक्सान हुने भए अपेक्षित मौद्रिक मूल्य ($EMV$) कति हुन्छ ?",
      ),
      step(1, "$EMV = (0.6 \\times 10{,}00{,}000) + (0.4 \\times (-2{,}00{,}000))$।"),
      step(2, "$6{,}00{,}000 - 80{,}000 = +\\text{रु } 5{,}20{,}000$ (धनात्मक भएकाले जोखिम अन्तर्गत स्वीकार्य)।"),
    ],
    exampleEn: [
      p(
        "Under Risk, a product launch has a $60\\%$ chance of Rs. $1{,}000{,}000$ gain and $40\\%$ chance of Rs. $200{,}000$ loss. Compute Expected Monetary Value ($EMV$).",
      ),
      step(1, "$EMV = 0.6(1{,}000{,}000) + 0.4(-200{,}000)$."),
      step(2, "$600{,}000 - 80{,}000 = +\\text{Rs. } 520{,}000$."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 3,
      ne: [
        p(
          "विकल्पहरूबारे सम्भाव्य नतिजाको **प्रतिशत सम्भाव्यता (Probability)** समेत थाहा भएको तर पूर्ण निश्चित नभएको निर्णय अवस्थालाई के भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "When a manager does not know the outcome with 100% certainty, yet knows objective **probabilities** of each state, the condition is:",
        ),
      ],
      options: [
        opt("a", "निश्चितता (Condition of Certainty)", "Condition of Certainty"),
        opt("b", "पूर्ण अज्ञानता (Blind Uncertainty)", "Condition of Pure Uncertainty"),
        opt("c", "जोखिम अवस्था (Condition of Risk)", "Condition of Risk"),
        opt("d", "यान्त्रिक अवस्था", "Programmed Certainty"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "Certainty मा नतिजा एकमात्र र १००% निश्चित हुन्छ, सम्भाव्यता आउँदैन।",
            en: "Under Certainty, every action leads deterministically to one known payoff.",
          },
          b: {
            ne: "Uncertainty मा विकल्पका नतिजाको सम्भाव्यता (Probability) समेत अज्ञात हुन्छ।",
            en: "Uncertainty lacks reliable probability distributions.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**जोखिम अवस्था (Risk)** मा सम्भावित परिस्थितिहरूको सम्भाव्यता ($p_i$) थाहा हुने हुँदा Expected Value गणना गर्न सकिन्छ।",
            ),
          ],
          en: [
            p(
              "Under a **Condition of Risk**, decision makers assign probabilities to each state of nature to compute expected payoffs.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-bus-05-organizing",
    code: "c12-bus-05-t1",
    titleNe: "सङ्गठन कार्य: रेखा, कार्यात्मक र म्याट्रिक्स सङ्गठन तथा नियन्त्रण क्षेत्र",
    titleEn: "Organising: Line, Functional, Matrix Structures & Span of Control",
    prefix: "NEB 12 Business Studies Ch5",
    lessonNe: [
      p(
        "{{सङ्गठन कार्य|Organising}} भन्नाले समान कार्यहरूलाई विभागहरूमा विभाजन (Departmentalisation) गरी अधिकार र उत्तरदायित्वको ढाँचा निर्माण गर्नु हो। प्रमुख संरचनामा **रेखा (Line)**, **रेखा तथा कर्मचारी (Line & Staff)**, **कार्यात्मक (Functional)** र **म्याट्रिक्स (Matrix)** पर्दछन्।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "रेखा (Line)", detail: "सिधा माथि–तल आदेश, स्पष्ट उत्तरदायित्व", tone: "primary" },
            { label: "Line & Staff", detail: "Line सँग निर्णय + Staff (HR/Legal) सल्लाह", tone: "neutral" },
            { label: "म्याट्रिक्स (Matrix)", detail: "परियोजना + कार्यात्मक (Dual Boss)", tone: "warning" },
            { label: "Span of Control", detail: "साँघुरो (अग्लो) vs फराकिलो (चेप्टो) ढाँचा", tone: "success" },
          ],
        },
        "आधुनिक संगठनात्मक संरचनाका प्रकारहरू",
        "नियन्त्रण क्षेत्र (Span of Control) फराकिलो हुँदा संस्थामा तह कम (Flat structure) र साँघुरो हुँदा धेरै तह (Tall) बन्छन्।",
      ),
      table(
        ["संरचना", "मुख्य बलियो पक्ष", "कमजोरी"],
        [
          [
            "Line Organization",
            "आदेशको एकता (१ बोस), छिटो निर्णय, कम खर्च",
            "विशेषज्ञताको कमी, शीर्ष प्रबन्धकमा अत्यधिक भार",
          ],
          ["Line & Staff", "विशेषज्ञ सल्लाह (Legal/R&D) + स्पष्ट लाइन कमान्ड", "Line र Staff प्रबन्धक बीच अहम् द्वन्द्व"],
          ["Matrix Structure", "स्रोतको अधिकतम उपयोग र परियोजना लचकता", "दोहोरो बोस भई आदेश एकता भङ्ग हुने जोखिम"],
        ],
        "संगठनात्मक संरचनाहरूको तुलना",
      ),
      quickCheck(
        "कार्यात्मक विभाग प्रमुख र परियोजना प्रबन्धक दुवैको मातहतमा कर्मचारी रहने **द्वि–आदेश (Dual-Command)** प्रणाली कुन संरचनामा हुन्छ ?",
        [
          { id: "a", text: "रेखा सङ्गठन (Line Structure)" },
          { id: "b", text: "म्याट्रिक्स सङ्गठन (Matrix Structure)" },
          { id: "c", text: "सरल एकल स्वामित्व" },
        ],
        "b",
        "**म्याट्रिक्स सङ्गठन** ले कार्यात्मक विशेषज्ञता र परियोजना लक्ष्य मिलाउन दोहोरो रिपोर्टिङ (Functional + Project Manager) प्रयोग गर्छ।",
        "ग्रिड वा जालो आकारमा दुई बोस कहाँ हुन्छन् ?",
      ),
    ],
    lessonEn: [
      p(
        "{{Organising|सङ्गठन कार्य}} groups tasks into departments (**Departmentalisation**) and defines formal reporting chains. Major designs include **Line**, **Line & Staff**, **Functional**, and **Matrix** structures, shaped by the manager's **Span of Control**.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            {
              label: "Line Structure",
              detail: "Direct vertical chain; crisp accountability",
              tone: "primary",
            },
            { label: "Line & Staff", detail: "Line executes + Staff advises (Legal/HR)", tone: "neutral" },
            {
              label: "Matrix Structure",
              detail: "Functional + Project dual authority grid",
              tone: "warning",
            },
            { label: "Span of Control", detail: "Wide span -> Flat; Narrow span -> Tall", tone: "success" },
          ],
        },
        "Organizational Design Trade-Offs",
        "Wide Span of Control cuts management layers and overhead costs; Narrow Span allows closer mentoring of complex work.",
      ),
      table(
        ["Structure", "Best Suited For", "Primary Advantage / Risk"],
        [
          ["Line", "Small firms, military chains", "Simple, unified command / lacks functional experts"],
          [
            "Line & Staff",
            "Mid-to-large corporations",
            "Expert advisory input / potential Line–Staff friction",
          ],
          [
            "Matrix",
            "IT, aerospace & engineering projects",
            "Resource sharing / violates Unity of Command (dual bosses)",
          ],
        ],
        "Comparison of Organisational Structures",
      ),
      quickCheck(
        "Which organizational structure combines **functional departments** with **project teams**, intentionally creating **dual reporting**?",
        [
          { id: "a", text: "Pure Line organization" },
          { id: "b", text: "Matrix organization" },
          { id: "c", text: "Simple committee" },
        ],
        "b",
        "A **Matrix organization** overlays horizontal project managers onto vertical functional managers, creating a dual-authority grid.",
        "Which structure looks like a two-dimensional grid?",
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**Line & Staff** मा सल्लाहकार विशेषज्ञहरू (जस्तै कानुनी सल्लाहकार, आन्तरिक लेखापरीक्षक) सँग सल्लाह दिने अधिकार मात्र हुन्छ, कार्यसञ्चालन आदेश दिने होइन।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "In a **Line & Staff** system, Staff specialists possess **advisory authority** only—final operational command stays strictly with Line managers.",
      ),
    ],
    exampleNe: [
      p(
        "यदि ३६ जना तल्लो तहका कामदारलाई (क) प्रति सुपरभाइजर ६ जना (Narrow Span) र (ख) प्रति सुपरभाइजर १८ जना (Wide Span) राख्दा कति सुपरभाइजर चाहिन्छन् ?",
      ),
      step(1, "साँघुरो नियन्त्रण ($6$ जना): $36 \\div 6 = 6$ सुपरभाइजर (अग्लो र महँगो तह)।"),
      step(2, "फराकिलो नियन्त्रण ($18$ जना): $36 \\div 18 = 2$ सुपरभाइजर मात्र (चेप्टो र मितव्ययी संरचना)।"),
    ],
    exampleEn: [
      p(
        "Compare supervisor count for $36$ shop-floor staff under (a) Narrow Span $= 6$ vs (b) Wide Span $= 18$.",
      ),
      step(1, "Narrow Span ($6$): $36 \\div 6 = 6$ supervisors -> taller hierarchy, higher salary overhead."),
      step(
        2,
        "Wide Span ($18$): $36 \\div 18 = 2$ supervisors -> flatter hierarchy, faster top-to-bottom communication.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p("कुनै एक प्रबन्धकले प्रत्यक्ष रूपमा प्रभावकारी निरीक्षण गर्न सक्ने **अधीनस्थ कर्मचारीहरूको सङ्ख्या** लाई के भनिन्छ ?"),
      ],
      en: [p("The number of subordinates a manager can effectively and directly supervise is called:")],
      options: [
        opt("a", "नियन्त्रण क्षेत्र (Span of Control / Management)", "Span of Control"),
        opt("b", "कार्य विभाजन", "Job Enlargement"),
        opt("c", "अधिकार केन्द्रीकरण", "Centralisation"),
        opt("d", "अनौपचारिक सङ्गठन", "Informal Group"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          c: {
            ne: "केन्द्रीकरणले निर्णय अधिकार शीर्ष तहमै राख्ने प्रवृति जनाउँछ।",
            en: "Centralisation refers to retaining authority at top executive levels.",
          },
          d: {
            ne: "अनौपचारिक सङ्गठन सामाजिक सम्बन्धबाट स्वतः बन्छ।",
            en: "Informal organizations arise from social camaraderie among staff.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**Span of Control** (नियन्त्रण दायरा) ले एउटै सुपरभाइजर/प्रबन्धकअन्तर्गत प्रत्यक्ष रिपोर्ट गर्ने अधीनस्थ सङ्ख्या तोक्छ।",
            ),
          ],
          en: [p("**Span of Control** defines how many direct reports sit cleanly beneath one manager.")],
        },
      },
    },
  },
  {
    parentCode: "c12-bus-06-delegation",
    code: "c12-bus-06-t1",
    titleNe: "अधिकार प्रत्यायोजन (Delegation), विकेन्द्रीकरण र समतुल्यताको सिद्धान्त",
    titleEn: "Delegation of Authority, Decentralisation & Parity Principle",
    prefix: "NEB 12 Business Studies Ch6",
    lessonNe: [
      p(
        "{{अधिकार प्रत्यायोजन|Delegation of Authority}} भन्नाले प्रबन्धकले आफ्नो कार्यभार कम गर्न र अधीनस्थको क्षमता विकास गर्न काम (**Responsibility**), निर्णय शक्ति (**Authority**) र जवाफदेहिता (**Accountability**) तल हस्तान्तरण गर्नु हो।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "१. कर्तव्य तोक्ने", detail: "Assigning Responsibility (काम)", tone: "primary" },
            { label: "२. अधिकार प्रदान", detail: "Granting Authority (अधिकार = कर्तव्य)", tone: "warning" },
            { label: "३. उत्तरदायित्व", detail: "Accountability सिर्जना (तल सर्न नसक्ने)", tone: "neutral" },
            { label: "अन्तिम जवाफदेहिता", detail: "बोसो (Delegator) नै अन्तिम उत्तरदायी", tone: "success" },
          ],
        },
        "अधिकार प्रत्यायोजनका ३ तन्तु र अन्तिम जवाफदेहिता",
        "अधिकार र दायित्व हस्तान्तरण हुन्छ तर प्रबन्धकको अन्तिम जवाफदेहिता (Ultimate Accountability) कहिल्यै प्रत्यायोजन हुँदैन।",
      ),
      table(
        ["आधार", "प्रत्यायोजन (Delegation)", "विकेन्द्रीकरण (Decentralisation)"],
        [
          [
            "प्रकृति",
            "दैनिक कार्य सञ्चालनका लागि अनिवार्य (१ हाकिम -> १ कर्मचारी)",
            "शीर्ष नीतिको ऐच्छिक रणनीतिक विस्तार (सम्पूर्ण संस्था)",
          ],
          [
            "नियन्त्रण र दायरा",
            "व्यक्तिगत प्रबन्धकको नजिकको नियन्त्रण रहन्छ",
            "शाखा/विभाग प्रमुखलाई व्यापक स्वायत्त निर्णय शक्ति",
          ],
        ],
        "प्रत्यायोजन बनाम विकेन्द्रीकरण",
      ),
      quickCheck(
        "कुनै प्रबन्धकले काम र अधिकार अधीनस्थ कर्मचारीलाई सुम्पिए पछि पनि यदि कार्य असफल भएमा **अन्तिम जवाफदेहिता (Ultimate Accountability)** कसको रहन्छ ?",
        [
          { id: "a", text: "केवल तल्लो अधीनस्थ कर्मचारीको मात्र" },
          {
            id: "b",
            text: "प्रत्यायोजन गर्ने प्रबन्धक (Delegator) को पनि कायम रहन्छ — Accountability माथि सर्न सक्दैन",
          },
          { id: "c", text: "बाहिरी लेखापरीक्षकको" },
        ],
        "b",
        "अधिकार (Authority) तल प्रत्यायोजन गर्न सकिन्छ तर **अन्तिम जवाफदेहिता (Absolute Accountability)** प्रबन्धकले माथि पन्छाउन सक्दैन।",
        "जिम्मेवारी बाँडे पनि बोसको अन्तिम उत्तरदायित्व समाप्त हुँदैन।",
      ),
    ],
    lessonEn: [
      p(
        "{{Delegation of Authority|अधिकार प्रत्यायोजन}} empowers managers to focus on strategic priorities by passing downward **Duties (Responsibility)** and matching **Power (Authority)** while creating upward **Accountability**.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "1. Responsibility", detail: "Assign task & obligation to perform", tone: "primary" },
            { label: "2. Authority", detail: "Grant decision/spending power (Parity!)", tone: "warning" },
            { label: "3. Accountability", detail: "Obligation to report outcomes upward", tone: "neutral" },
            { label: "Absolute Rule", detail: "Superior remains ultimately accountable", tone: "success" },
          ],
        },
        "The Three Elements of Delegation & Principle of Absoluteness",
        "**Parity of Authority & Responsibility**: matching authority with responsibility avoids paralysis or abuse.",
      ),
      table(
        ["Dimension", "Delegation", "Decentralisation"],
        [
          [
            "Scope",
            "Individual manager-to-subordinate workflow",
            "Organization-wide philosophy across branches/units",
          ],
          [
            "Necessity",
            "Essential in every firm (one boss cannot do all tasks)",
            "Optional policy choice by top executives",
          ],
        ],
        "Delegation vs Decentralisation",
      ),
      quickCheck(
        "Can a manager escape final blame when a delegated task fails under **Absoluteness of Accountability**?",
        [
          { id: "a", text: "Yes—accountability passes completely to the clerk" },
          { id: "b", text: "No—accountability can never be delegated away by the superior" },
          { id: "c", text: "Yes—if documented in writing" },
        ],
        "b",
        "Authority flows downward; **Accountability flows upward** and remains absolute with the delegating manager.",
        "Authority can be delegated; ultimate accountability cannot.",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "**Parity Principle**: कर्तव्य (Responsibility) दिएर खर्च गर्ने वा निर्णय लिने अधिकार (Authority) नदिए काम ठप्प हुन्छ; उल्टै अधिकार बढी दिए दुरुपयोग हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Giving high responsibility without matching authority violates **Parity of Authority & Responsibility**, leaving employees unable to deliver.",
      ),
    ],
    exampleNe: [
      p(
        "बिक्री प्रबन्धकले क्षेत्रीय सहायकलाई रु ५० लाखको लक्ष्य दिए तर ग्राहकलाई २% छूट दिने अधिकारसमेत आफैँ राखे भने यहाँ कुन सिद्धान्त भङ्ग भयो ?",
      ),
      step(1, "लक्ष्य (Responsibility) दिइयो तर लक्ष्य पूरा गर्न चाहिने निर्णय शक्ति (Authority) दिइएन।"),
      step(
        2,
        "यहाँ **अधिकार र दायित्वको समतुल्यता सिद्धान्त (Parity of Authority and Responsibility)** उल्लङ्घन भयो।",
      ),
    ],
    exampleEn: [
      p(
        "A Sales VP holds a branch head responsible for Rs. 5M targets yet forbids them from approving minor $2\\%$ client discounts. Name the breached principle.",
      ),
      step(1, "Responsibility was assigned without matching decision-making power."),
      step(2, "This violates **Parity of Authority and Responsibility**."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "निर्णय गर्ने अधिकारलाई शीर्ष तहबाट तल्लो शाखा र विभागहरूमा **व्यवस्थित र संस्थागत रूपमा वितरण गर्ने नीति** लाई के भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "The systematic policy of dispersing decision-making authority across lower branches throughout an organization is:",
        ),
      ],
      options: [
        opt("a", "केन्द्रीकरण (Centralisation)", "Centralisation"),
        opt("b", "विकेन्द्रीकरण (Decentralisation)", "Decentralisation"),
        opt("c", "पदच्युती (Demotion)", "Demotion"),
        opt("d", "कार्यविभाजन मात्र", "Horizontal Job Rotation"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "केन्द्रीकरणमा अधिकार शीर्ष तहमा थुप्रिन्छ, तल वितरित हुँदैन।",
            en: "Centralisation concentrates authority tightly at the top.",
          },
          d: {
            ne: "कार्यविभाजनले अधिकार वितरण होइन, कामको बाँडफाँड मात्र जनाउँछ।",
            en: "Job rotation moves staff across roles without dispersing executive authority.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**विकेन्द्रीकरण (Decentralisation)** ले संस्थाभरिका मध्यम र तल्लो तहका प्रबन्धकहरूलाई व्यापक निर्णय स्वायत्तता प्रदान गर्छ।",
            ),
          ],
          en: [
            p(
              "**Decentralisation** pushes decision-making authority systematically down to middle and branch managers across the enterprise.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-bus-07-staffing",
    code: "c12-bus-07-t1",
    titleNe: "कर्मचारी व्यवस्थापन: भर्ना बनाम छनोट, तालिम र कार्यसम्पादन मूल्याङ्कन",
    titleEn: "Staffing: Recruitment vs Selection, Training & Appraisal",
    prefix: "NEB 12 Business Studies Ch7",
    lessonNe: [
      p(
        "{{कर्मचारी व्यवस्थापन|Staffing}} ले 'सही काममा सही व्यक्ति' राख्न मानव संसाधन योजना (HRP), **भर्ना (सकारात्मक खोज)**, **छनोट (नकारात्मक छानबिन)**, अभिमुखीकरण, तालिम (Training vs Development) र मूल्याङ्कन समेट्दछ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "HRP र कार्य विश्लेषण", detail: "Job Description & Specification", tone: "primary" },
            { label: "भर्ना (Recruitment)", detail: "आवेदन बढाउने (Positive Process)", tone: "neutral" },
            {
              label: "छनोट (Selection)",
              detail: "परीक्षा/अन्तर्वार्ताबाट अयोग्य हटाउने (Negative)",
              tone: "warning",
            },
            {
              label: "नियुक्ति, तालिम र मूल्याङ्कन",
              detail: "On-the-job / Off-the-job + ३६०° समीक्षा",
              tone: "success",
            },
          ],
        },
        "मानव संसाधन (Staffing) चक्र",
        "आन्तरिक भर्ना (पदोन्नति/सरुवा) छिटो र सस्तो हुन्छ; बाह्य भर्ना (विज्ञापन/क्याम्पस) ले नयाँ सोच भित्र्याउँछ।",
      ),
      table(
        ["अवधारणा", "भर्ना (Recruitment)", "छनोट (Selection)"],
        [
          [
            "प्रकृति",
            "**सकारात्मक (Positive)** — धेरै उम्मेदवार आकर्षित गर्ने",
            "**नकारात्मक (Negative)** — अनुपयुक्त उम्मेदवार छाँट्दै जाने",
          ],
          ["परिणाम", "योग्य आवेदकहरूको समूह (Pool) बन्छ", "अन्तिम उपयुक्त उम्मेदवारलाई नियुक्तिपत्र दिइन्छ"],
        ],
        "भर्ना र छनोट बीच प्रमुख भिन्नता",
      ),
      quickCheck(
        "धेरै आवेदकहरू मध्ये परीक्षा र अन्तर्वार्तामार्फत अनुपयुक्त आवेदकलाई अस्वीकार गर्दै उत्कृष्ट व्यक्ति छान्ने **छनोट (Selection)** कस्तो प्रक्रिया हो ?",
        [
          { id: "a", text: "सकारात्मक प्रक्रिया (Positive Process)" },
          { id: "b", text: "नकारात्मक प्रक्रिया (Negative / Rejection Process)" },
          { id: "c", text: "केवल आन्तरिक सरुवा" },
        ],
        "b",
        "भर्नाले आवेदक सङ्ख्या बढाउँछ (Positive) भने छनोटले क्रमशः अनुपयुक्त आवेदक हटाउँदै अन्तिम १ छान्ने हुँदा **नकारात्मक प्रक्रिया (Negative Process)** भनिन्छ।",
        "भर्ना = जोडिन बोलाउने, छनोट = हटाउँदै उत्कृष्ट राख्ने।",
      ),
    ],
    lessonEn: [
      p(
        "{{Staffing|कर्मचारी व्यवस्थापन}} fills organizational roles with the right talent through HR Planning, **Recruitment** (positive pool creation), **Selection** (negative screening), Onboarding, Training vs Development, and Performance Appraisal.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "HRP & Job Specs", detail: "Identify skill & headcount needs", tone: "primary" },
            {
              label: "Recruitment (Positive)",
              detail: "Internal promotion vs external ads",
              tone: "neutral",
            },
            {
              label: "Selection (Negative)",
              detail: "Tests, interviews & background checks",
              tone: "warning",
            },
            {
              label: "Training & Appraisal",
              detail: "Skill building + 360-degree feedback",
              tone: "success",
            },
          ],
        },
        "End-to-End Staffing & Talent Management Pipeline",
        "**Training** improves current job skills (short-term, technical); **Development** builds executive leadership potential (long-term).",
      ),
      table(
        ["Basis", "Recruitment", "Selection"],
        [
          [
            "Nature",
            "Positive process (widens applicant pool)",
            "Negative process (eliminates unsuitable candidates)",
          ],
          ["Order", "Precedes selection", "Follows recruitment; ends in Job Offer"],
        ],
        "Recruitment vs Selection",
      ),
      quickCheck(
        "Why is **Selection** classically categorized in HRM as a **negative process**?",
        [
          { id: "a", text: "Because it lowers employee morale" },
          { id: "b", text: "Because at every stage more applicants are screened out/rejected than hired" },
          { id: "c", text: "Because only external candidates can apply" },
        ],
        "b",
        "Recruitment attracts candidates (**positive**), whereas Selection progressively filters and rejects applicants (**negative**) until the best fit remains.",
        "Compare building an applicant pool vs filtering candidates out.",
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**Job Description** मा कामको कर्तव्य र जिम्मेवारी लेखिन्छ भने **Job Specification** मा कर्मचारीको शैक्षिक योग्यता, अनुभव र सीप उल्लेख हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Job Description** details duties, title, and reporting lines; **Job Specification** states the candidate's qualifications, skills, and experience.",
      ),
    ],
    exampleNe: [
      p("बैंकका नयाँ टेलरलाई वास्तविक काउन्टर सँगै बसाएर सिकाउनु र कार्यशालामा सिमुलेसन सिकाउनु कुन-कुन तालिम विधि हुन् ?"),
      step(1, "वास्तविक काउन्टरमा सँगै काम गर्दै सिकाउनु **On-the-Job Training (Coaching/Apprenticeship)** हो।"),
      step(2, "कार्यशाला वा नमुना प्रयोगशालामा सिकाउनु **Off-the-Job Training (Vestibule/Simulation)** हो।"),
    ],
    exampleEn: [
      p("Distinguish training a new teller at an active counter vs in a mock software training lab."),
      step(
        1,
        "Learning under a senior at the real desk is **On-the-Job Training (Job Instruction / Coaching)**.",
      ),
      step(
        2,
        "Practicing inside a simulated mock counter away from live clients is **Off-the-Job Training (Vestibule Training)**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p("उम्मेदवारले आवश्यक **शैक्षिक योग्यता, अनुभव, उमेर र प्राविधिक सीप** कस्तो हुनुपर्छ भनी खुलाउने दस्तावेज कुन हो ?"),
      ],
      en: [
        p(
          "Which document specifies the required **qualifications, skills, experience, and competencies** of a job holder?",
        ),
      ],
      options: [
        opt("a", "कार्य विवरण (Job Description)", "Job Description"),
        opt("b", "कार्य विशिष्टीकरण (Job Specification)", "Job Specification"),
        opt("c", "अवकाश योजना", "Succession Retirement Notice"),
        opt("d", "कार्यतालिका चार्ट", "Gantt Schedule"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "कार्य विवरण (Job Description) ले पदको काम र जिम्मेवारी देखाउँछ, व्यक्तिको योग्यता होइन।",
            en: "Job Description describes the job tasks and duties, not human qualifications.",
          },
          d: {
            ne: "Gantt चार्ट परियोजना समयतालिका औजार हो।",
            en: "Gantt charts track project schedules.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**Job Specification** ले उक्त पदका लागि योग्य उम्मेदवारमा हुनुपर्ने मानवीय योग्यता, शिक्षा र अनुभव स्पष्ट गर्छ।",
            ),
          ],
          en: [
            p(
              "**Job Specification** translates a Job Description into concrete human qualifications, education, and skills.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-bus-08-leadership-motivation",
    code: "c12-bus-08-t1",
    titleNe: "नेतृत्व शैली र उत्प्रेरणा: मस्लोको आवश्यकता श्रेणी र हर्जबर्ग सिद्धान्त",
    titleEn: "Leadership Styles & Motivation: Maslow's Hierarchy & Herzberg's Theory",
    prefix: "NEB 12 Business Studies Ch8",
    lessonNe: [
      p(
        "{{नेतृत्व|Leadership}} ले कर्मचारीलाई स्वेच्छिक रूपमा साझा लक्ष्यतर्फ प्रेरित गर्छ (निरङ्कुश, प्रजातान्त्रिक र स्वतन्त्र शैली)। {{उत्प्रेरणा|Motivation}} का प्रमुख सिद्धान्तहरू **अब्राहम मस्लोको ५-तह आवश्यकता** र **फ्रेडरिक हर्जबर्गको दुई-तत्व सिद्धान्त** हुन्।",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "तह",
          bars: [
            { label: "१. शारीरिक (रोटी/कपडा/बास)", value: 20, tone: "neutral" },
            { label: "२. सुरक्षा (स्थायी जागिर/बीमा)", value: 40, tone: "primary" },
            { label: "३. सामाजिक (स्नेह र समूह)", value: 60, tone: "warning" },
            { label: "४. सम्मान र ५. आत्म-साक्षात्कार", value: 100, tone: "success" },
          ],
        },
        "मस्लोको आवश्यकता क्रम (Maslow's Hierarchy Pyramid: तलबाट माथि)",
        "तल्लो तहको आवश्यकता सन्तुष्ट भएपछि मात्र माथिल्लो तहको आवश्यकताले व्यक्तिलाई उत्प्रेरित गर्छ।",
      ),
      table(
        ["हर्जबर्ग सिद्धान्त कारक", "उदाहरण", "प्रभाव"],
        [
          [
            "Hygiene Factors (निवारक कारक)",
            "तलब, कार्यस्थल सुरक्षा, कम्पनी नीति, सुपरिवेक्षण",
            "नभए असन्तुष्टि आउँछ तर हुँदैमा दीर्घ उत्प्रेरणा दिँदैन",
          ],
          [
            "Motivators (उत्प्रेरक कारक)",
            "प्रशंसा (Recognition), पदोन्नति, चुनौतीपूर्ण काम",
            "सकारात्मक सन्तुष्टि र उच्च कार्यसम्पादन जगाउँछ",
          ],
        ],
        "हर्जबर्गको दुई–तत्व सिद्धान्त (Two-Factor Theory)",
      ),
      quickCheck(
        "हर्जबर्गको दुई–तत्व सिद्धान्तअनुसार **कर्मचारीको उचित तलब र सफा कार्यकक्ष** ले असन्तुष्टि रोक्ने तर उच्च प्रेरणा सिर्जना नगर्ने कुन वर्गमा पर्दछन् ?",
        [
          { id: "a", text: "उत्प्रेरक कारक (Motivators)" },
          { id: "b", text: "स्वास्थ्य / निवारक कारक (Hygiene / Maintenance Factors)" },
          { id: "c", text: "आत्म–साक्षात्कार (Self-Actualization)" },
        ],
        "b",
        "तलब, कार्य नीति र भौतिक अवस्था **Hygiene Factors** हुन् — यिनको अभावले असन्तुष्टि ल्याउँछ, तर वास्तविक उत्प्रेरणा **Recognition र Achievement** (Motivators) बाट आउँछ।",
        "केवल आधारभूत असन्तुष्टि रोक्ने बाह्य कारकहरू सम्झनुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Leadership|नेतृत्व}} guides teams willingly toward shared targets (**Autocratic**, **Democratic/Participative**, **Laissez-faire**), while {{Motivation|उत्प्रेरणा}} is explained by **Maslow's 5-Tier Hierarchy** and **Herzberg's Two-Factor Theory**.",
      ),
      diagram(
        {
          kind: "barChart",
          unit: "tier",
          bars: [
            { label: "1. Physiological (Pay/Food)", value: 20, tone: "neutral" },
            { label: "2. Safety (Job Security)", value: 40, tone: "primary" },
            { label: "3. Social (Belongingness)", value: 60, tone: "warning" },
            { label: "4. Esteem & 5. Self-Actualisation", value: 100, tone: "success" },
          ],
        },
        "Maslow's Need Hierarchy (Bottom-Up Satisfaction)",
        "Once a lower-order need is substantially satisfied, the next higher level activates as a motivator.",
      ),
      table(
        ["Herzberg Category", "Concrete Examples", "Workplace Effect"],
        [
          [
            "Hygiene Factors (Extrinsic)",
            "Base salary, job security, company rules, physical lighting",
            "Prevent dissatisfaction; alone do NOT strongly motivate",
          ],
          [
            "Motivators (Intrinsic)",
            "Achievement, recognition, growth, meaningful work",
            "Actively build satisfaction and peak performance",
          ],
        ],
        "Herzberg's Two-Factor Theory",
      ),
      quickCheck(
        "Under Herzberg's Two-Factor Theory, **base pay and clean working conditions** prevent dissatisfaction but do not drive true motivation. They are:",
        [
          { id: "a", text: "Intrinsic motivators" },
          { id: "b", text: "Hygiene / Maintenance factors" },
          { id: "c", text: "Self-actualization rewards" },
        ],
        "b",
        "Extrinsic context items like salary, company policy, and physical safety are **Hygiene Factors**; true motivation stems from growth and recognition.",
        "Extrinsic maintenance conditions vs intrinsic job satisfaction.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**प्रजातान्त्रिक (Democratic)** नेतृत्वमा कर्मचारी सहभागिता उच्च रहन्छ; **Laissez-faire (स्वतन्त्र)** नेतृत्व उच्च दक्ष अनुसन्धान/रचनात्मक टोलीमा मात्र सफल हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Autocratic** fits crisis speed; **Democratic** boosts morale and quality; **Laissez-faire** works best for highly skilled R&D specialists.",
      ),
    ],
    exampleNe: [
      p(
        "एक सफ्टवेयर इन्जिनियरले राम्रो तलब हुँदाहुँदै पनि 'मेरो सिपको कदर र चुनौतीपूर्ण प्रोजेक्ट नभएको' भनी काम छोडिन्। मस्लो र हर्जबर्गबाट व्याख्या गर्नुहोस्।",
      ),
      step(
        1,
        "मस्लोअनुसार तल्लो तह (शारीरिक र सुरक्षा) पूरा भइसकेको छ; उनी **सम्मान र आत्म–साक्षात्कार (Esteem/Self-actualisation)** चाहन्छिन्।",
      ),
      step(2, "हर्जबर्गअनुसार तलब (Hygiene) पर्याप्त भए पनि **Motivators (Achievement/Growth)** अभाव रहेको छ।"),
    ],
    exampleEn: [
      p(
        "A well-paid engineer resigns citing boring repetitive tasks and lack of recognition. Explain using Maslow & Herzberg.",
      ),
      step(
        1,
        "Under **Maslow**, lower needs (Pay/Security) are met; she seeks **Esteem & Self-Actualisation**.",
      ),
      step(
        2,
        "Under **Herzberg**, Hygiene is satisfied while **Intrinsic Motivators** (advancement, recognition) are missing.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("मस्लोको आवश्यकता क्रम सिद्धान्तको **सबैभन्दा उच्चतम शिखर (५ औँ तह)** मा कुन आवश्यकता पर्दछ ?")],
      en: [p("What sits at the **highest apex (5th level)** of Maslow's Hierarchy of Needs?")],
      options: [
        opt("a", "आत्म–साक्षात्कार / स्व-पूर्ति (Self-Actualisation)", "Self-Actualisation"),
        opt("b", "सामाजिक अपनत्व (Social Need)", "Social Belongingness"),
        opt("c", "जागिर सुरक्षा (Safety Need)", "Job Security"),
        opt("d", "शारीरिक आवश्यकता", "Physiological Need"),
      ],
      answer: {
        type: "mcq",
        correct: "a",
        whyWrong: whyWrong({
          b: {
            ne: "सामाजिक अपनत्व बीचको (तेस्रो) तह हो।",
            en: "Social needs sit at the third tier.",
          },
          c: {
            ne: "सुरक्षा आवश्यकता दोस्रो तह हो।",
            en: "Safety needs are the second level above physiological survival.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**Self-Actualisation (आत्म–साक्षात्कार)** — आफ्नो पूर्ण आन्तरिक क्षमता र सिर्जनात्मकता प्राप्त गर्ने चाहना — मस्लोको शीर्ष तह हो।",
            ),
          ],
          en: [
            p(
              "**Self-Actualisation**—realizing one's fullest potential and creativity—is the pinnacle of Maslow's pyramid.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-bus-09-communication-supervision",
    code: "c12-bus-09-t1",
    titleNe: "सञ्चार प्रक्रिया, अवरोधहरू, सुपरिवेक्षण र द्वन्द्व व्यवस्थापन",
    titleEn: "Communication Process, Barriers, Supervision & Conflict Resolution",
    prefix: "NEB 12 Business Studies Ch9",
    lessonNe: [
      p(
        "{{सञ्चार|Communication}} भनेको प्रेषक (Sender) बाट सन्देश कोड (Encode) गरी माध्यममार्फत प्रापक (Receiver) समक्ष पुर्‍याई **पृष्ठपोषण (Feedback)** प्राप्त गर्ने द्वि–मार्गी प्रक्रिया हो। पृष्ठपोषण बिना सञ्चार अधुरो रहन्छ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Sender -> Encode", detail: "विचारलाई शब्द/सङ्केतमा ढाल्नु", tone: "primary" },
            { label: "Channel / Medium", detail: "इमेल, बैठक, सूचना (Noise जोखिम)", tone: "warning" },
            { label: "Decode -> Receiver", detail: "अर्थ ग्रहण र व्याख्या", tone: "neutral" },
            { label: "Feedback Loop", detail: "सञ्चार पूर्ण भएको प्रमाण", tone: "success" },
          ],
        },
        "प्रभावकारी व्यावसायिक सञ्चार चक्र",
        "अस्पष्ट शब्द र अनुवाद त्रुटि 'Semantic Barriers' हुन्; अनौपचारिक हल्लालाई 'Grapevine Communication' भनिन्छ।",
      ),
      table(
        ["अवरोध / द्वन्द्व शैली", "व्याख्या", "उपयोग"],
        [
          [
            "Semantic Barriers (भाषिक)",
            "एउटै शब्दको फरक अर्थ, प्राविधिक जार्गन",
            "सरल स्पष्ट भाषा र सक्रिय श्रवणबाट समाधान",
          ],
          [
            "Grapevine (अनौपचारिक सञ्जाल)",
            "सामाजिक भेटघाटबाट छिटो फैलिने हल्ला",
            "अफवाह रोक्न व्यवस्थापनले सत्य सूचना छिटो दिनुपर्छ",
          ],
          ["Collaborating (Win–Win)", "दुवै पक्षको चासो पूरा गर्ने संयुक्त समाधान", "दीर्घकालीन महत्वपूर्ण विवादमा उत्तम"],
        ],
        "सञ्चार अवरोध र द्वन्द्व समाधान शैली",
      ),
      quickCheck(
        "औपचारिक च्यानल बाहिर कर्मचारीहरू बीच सामाजिक सम्बन्धमार्फत **अति तीव्र गतिमा फैलिने अनौपचारिक सञ्चार** लाई के भनिन्छ ?",
        [
          { id: "a", text: "ठाडो सञ्चार (Vertical Memo)" },
          { id: "b", text: "ग्रेपभाइन सञ्चार (Grapevine Communication)" },
          { id: "c", text: "वैधानिक राजपत्र सूचना" },
        ],
        "b",
        "अनौपचारिक सञ्जाल वा हल्लामार्फत फैलिने सञ्चारलाई **Grapevine Communication** भनिन्छ।",
        "लता (अङ्गुरको लहरो) झैँ सबै दिशामा फैलने सञ्जाल।",
      ),
    ],
    lessonEn: [
      p(
        "{{Communication|सञ्चार}} is a two-way process of Encoding ideas by a Sender, transmitting via a Channel, Decoding by a Receiver, and confirming understanding through **Feedback**.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Sender -> Encode", detail: "Translate thought into symbols/words", tone: "primary" },
            { label: "Media Channel", detail: "Memo, call, meeting (subject to Noise)", tone: "warning" },
            { label: "Decode -> Receiver", detail: "Interpret intended meaning", tone: "neutral" },
            { label: "Feedback", detail: "Closes & validates two-way loop", tone: "success" },
          ],
        },
        "Two-Way Business Communication Cycle",
        "Watch out for **Semantic Barriers** (jargon/ambiguous wording) and **Psychological Barriers** (distrust/premature judgment).",
      ),
      table(
        ["Conflict Strategy", "Outcome Balance", "When to Use"],
        [
          [
            "Collaborating (Problem-Solving)",
            "Win–Win (high assertiveness & cooperation)",
            "High-stakes issues where consensus matters",
          ],
          ["Compromising", "Give-and-take middle ground", "Temporary settlements under time pressure"],
          [
            "Avoiding / Competing",
            "Withdraw vs Win–Lose",
            "Trivial delays (Avoid) or urgent safety enforcement (Compete)",
          ],
        ],
        "Thomas–Kilmann Conflict Management Modes",
      ),
      quickCheck(
        "Which fast, informal communication network operates outside official authority chains—often carrying workplace rumors?",
        [
          { id: "a", text: "Downward official circular" },
          { id: "b", text: "Grapevine communication" },
          { id: "c", text: "Upward audit report" },
        ],
        "b",
        "The **Grapevine** spreads news informally along social clusters—much faster than official memos, though prone to distortion without transparent management updates.",
        "Named after tangling vines running in every direction.",
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "द्वन्द्व व्यवस्थापनका ५ शैली: **Avoiding**, **Accommodating**, **Competing**, **Compromising** र **Collaborating (Win–Win सर्वोत्कृष्ट)**।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "Active listening, simple terminology, and two-way feedback eliminate most semantic and organizational barriers.",
      ),
    ],
    exampleNe: [
      p(
        "व्यवस्थापनले बोनस घोषणा गर्नुअघि नै 'यसपालि बोनस रोकिँदैछ' भन्ने हल्ला कारखानामा फैलियो। सुपरभाइजरले के कदम चाल्नुपर्छ ?",
      ),
      step(1, "यो **Grapevine (अनौपचारिक हल्ला)** को उदाहरण हो।"),
      step(
        2,
        "तुरुन्त **खुला औपचारिक बैठक/नोटिस** मार्फत तथ्य सार्वजनिक गरी **Feedback** लिनुपर्छ ताकि उत्पादकत्व नघटोस्।",
      ),
    ],
    exampleEn: [
      p(
        "Rumor spreads on the shop floor that bonuses are canceled, causing slowdown. What should supervision do?",
      ),
      step(1, "Identify this as **Grapevine distortion** filled in an information vacuum."),
      step(
        2,
        "Counter immediately with transparent official town-hall briefing and active Q&A **feedback**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("प्रापकले सन्देश बुझ्यो कि बुझेन भनी प्रमाणित गर्ने सञ्चार प्रक्रियाको **अन्तिम र अनिवार्य तत्व** कुन हो ?")],
      en: [
        p(
          "Which element closes the communication cycle by confirming that the receiver understood the intended message?",
        ),
      ],
      options: [
        opt("a", "शोरगुल (Noise)", "Noise"),
        opt("b", "पृष्ठपोषण (Feedback)", "Feedback"),
        opt("c", "कोडिङ मात्र", "Encoding alone"),
        opt("d", "पदानुक्रमिक दूरी", "Status Barrier"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Noise ले सन्देशमा बाधा पुर्‍याउँछ, पूरा गर्दैन।",
            en: "Noise distorts or disrupts transmission rather than verifying comprehension.",
          },
          d: {
            ne: "Status barrier ले त सञ्चार अवरुद्ध गर्छ।",
            en: "Status differences block candid communication.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**Feedback (पृष्ठपोषण)** बिना सञ्चार एकतर्फी रहन्छ; प्रापकको प्रतिक्रियाले मात्र सञ्चार चक्र सफल र पूर्ण बनाउँछ।",
            ),
          ],
          en: [p("**Feedback** turns one-way transmission into effective two-way understanding.")],
        },
      },
    },
  },
  {
    parentCode: "c12-bus-10-controlling",
    code: "c12-bus-10-t1",
    titleNe: "नियन्त्रण: चरणबद्ध प्रक्रिया, पूर्व-नियन्त्रण र ब्रेक–इभन विश्लेषण (BEP)",
    titleEn: "Controlling: Process, Feedforward/Feedback Controls & Break-Even Analysis",
    prefix: "NEB 12 Business Studies Ch10",
    lessonNe: [
      p(
        "{{नियन्त्रण|Controlling}} भनेको वास्तविक कार्यसम्पादनलाई योजनामा तय गरिएका मापदण्ड (Standards) सँग दाँजेर विचलन पत्ता लगाउनु र सच्याउनु हो। वित्तीय नियन्त्रणमा **ब्रेक–इभन विन्दु (BEP — नोक्सान न नाफा विन्दु)** मुख्य औजार हो।",
      ),
      formulaCard(
        "ब्रेक–इभन विन्दु (BEP — Units & Sales) सूत्र",
        "\\text{BEP}_{\\text{units}} = \\frac{\\text{Fixed Cost (FC)}}{P - \\text{VC}}, \\qquad \\text{CM Ratio} = \\frac{P - \\text{VC}}{P}",
        [
          { symbol: "\\text{FC}", meaning: "कुल स्थिर लागत (भाडा, स्थायी तलब)" },
          { symbol: "P - \\text{VC}", meaning: "प्रति एकाइ योगदान मार्जिन (Selling Price − Variable Cost)" },
        ],
        "BEP भन्दा कम बिक्रीमा नोक्सान र BEP भन्दा माथि बिक्रीमा नाफा हुन्छ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "१. मापदण्ड निर्धारण", detail: "स्पष्ट र मापनयोग्य लक्ष्य (Standards)", tone: "primary" },
            { label: "२. वास्तविक मापन", detail: "अवलोकन, प्रतिवेदन र KPI सङ्कलन", tone: "neutral" },
            { label: "३. विचलन तुलना", detail: "Management by Exception (मुख्य त्रुटि)", tone: "warning" },
            { label: "४. सुधारात्मक कदम", detail: "तालिम, मर्मत वा योजना संशोधन", tone: "success" },
          ],
        },
        "नियन्त्रण प्रक्रियाका ४ आधारभूत चरण",
        "साना र नगण्य विचलन छाडेर महत्वपूर्ण सीमाभन्दा बाहिरको विचलन मात्र शीर्ष तहमा पठाउनुलाई **Management by Exception** भनिन्छ।",
      ),
      quickCheck(
        "यदि एक उद्योगको वार्षिक स्थिर लागत **रु ८०,०००**, प्रति एकाइ बिक्री मूल्य **रु १००** र प्रति एकाइ परिवर्त्य लागत **रु ६०** भए **BEP (एकाइ)** कति हुन्छ ?",
        [
          { id: "a", text: "$800$ एकाइ" },
          { id: "b", text: "$2{,}000$ एकाइ" },
          { id: "c", text: "$1{,}333$ एकाइ" },
        ],
        "b",
        "प्रति एकाइ योगदान मार्जिन $= 100 - 60 = \\text{रु } 40$। तसर्थ $\\text{BEP} = \\frac{80{,}000}{40} = 2{,}000$ एकाइ।",
        "स्थिर लागतलाई $(P - \\text{VC})$ ले भाग गर्नुहोस्।",
      ),
    ],
    lessonEn: [
      p(
        "{{Controlling|नियन्त्रण}} ensures operations remain faithful to plans by measuring actual performance, comparing against standards, and taking corrective action. A staple quantitative control tool is **Break-Even Analysis (BEP)**.",
      ),
      formulaCard(
        "Break-Even Point (Zero Profit / Zero Loss Volume)",
        "\\text{BEP}_{\\text{units}} = \\frac{\\text{Fixed Cost (FC)}}{\\text{Selling Price (P)} - \\text{Variable Cost (VC)}}",
        [
          { symbol: "P - \\text{VC}", meaning: "Unit Contribution Margin covering fixed overhead" },
          { symbol: "\\text{Target Sales Units}", meaning: "(FC + Target Profit) ÷ (P − VC)" },
        ],
        "Sales below BEP incur loss; sales above BEP contribute pure net profit per unit of (P - VC).",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "1. Set Standards", detail: "Quantitative & qualitative benchmarks", tone: "primary" },
            { label: "2. Measure Actuals", detail: "Budgets, audits, ratios & inspections", tone: "neutral" },
            { label: "3. Compare Variances", detail: "Management by Exception threshold", tone: "warning" },
            { label: "4. Corrective Action", detail: "Fix bottlenecks or revise standard", tone: "success" },
          ],
        },
        "The Four-Step Management Control Loop",
        "Three control timings: **Feedforward** (prevent problems before inputs enter), **Concurrent** (monitor live), and **Feedback** (correct after completion).",
      ),
      quickCheck(
        "A firm incurs Fixed Costs of **Rs. $80{,}000$**, sells widgets at **Rs. $100$**, with Variable Cost of **Rs. $60$** per widget. Find **BEP in units**.",
        [
          { id: "a", text: "$800$ units" },
          { id: "b", text: "$2{,}000$ units" },
          { id: "c", text: "$1{,}333$ units" },
        ],
        "b",
        "Contribution Margin $= 100 - 60 = 40$. $\\text{BEP} = 80{,}000 \\div 40 = 2{,}000$ units.",
        "Divide Fixed Cost by the Contribution Margin per unit.",
      ),
    ],
    noteNe: [
      callout(
        "keyPoint",
        "**Feedforward Control** (इनपुट जाँच: कच्चा पदार्थ परीक्षण), **Concurrent Control** (चलिरहेकै काम निरीक्षण), र **Feedback Control** (उत्पादनपछिको लेखापरीक्षण)।",
      ),
    ],
    noteEn: [
      callout(
        "keyPoint",
        "**Management by Exception**: managers conserve executive time by focusing strictly on significant deviations beyond tolerance bands.",
      ),
    ],
    exampleNe: [
      p("यदि स्थिर लागत रु १,२०,०००, प्रति एकाइ बिक्री मूल्य रु ५० र परिवर्त्य लागत रु ३० भए BEP एकाइ निकाल्नुहोस्।"),
      step(1, "योगदान मार्जिन $= 50 - 30 = \\text{रु } 20$।"),
      step(
        2,
        "$\\text{BEP}_{\\text{units}} = \\frac{1{,}20{,}000}{20} = 6{,}000$ एकाइ (वा रु ३,००,००० बिक्री)।",
      ),
    ],
    exampleEn: [
      p(
        "Given $FC = \\text{Rs. } 120{,}000$, Selling Price $= \\text{Rs. } 50$, Variable Cost $= \\text{Rs. } 30$, calculate BEP units.",
      ),
      step(1, "Unit Contribution $= 50 - 30 = \\text{Rs. } 20$."),
      step(
        2,
        "$\\text{BEP}_{\\text{units}} = 120{,}000 \\div 20 = 6{,}000$ units (or Rs. $300{,}000$ sales revenue).",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 3,
      ne: [p("उत्पादन सुरु गर्नुअघि नै खराब कच्चा माल वा अयोग्य कामदार प्रवेश रोक्ने सक्रिय नियन्त्रणलाई के भनिन्छ ?")],
      en: [
        p(
          "Which proactive control checks inputs *before* operations begin so defective raw materials never enter production?",
        ),
      ],
      options: [
        opt("a", "पृष्ठपोषण नियन्त्रण (Feedback Control)", "Feedback Control"),
        opt("b", "सक्रिय / पूर्व-नियन्त्रण (Feedforward Control)", "Feedforward Control"),
        opt("c", "पश्चात्-मृत्यु लेखापरीक्षण", "Post-audit Inspection"),
        opt("d", "यादृच्छिक अवलोकन", "Random Inspection"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Feedback control काम सकिएपछि मात्र गल्ती देखाउँछ।",
            en: "Feedback control acts after the activity is already finished.",
          },
          c: {
            ne: "Post-audit काम समाप्त भइसकेपछिको समीक्षा हो।",
            en: "Post-audit reviews past results retrospectively.",
          },
        }),
        explanation: {
          ne: [p("**Feedforward Control** ले गल्ती हुनुअघि नै कच्चा माल, बजेट र दक्षता जाँचेर त्रुटि रोक्दछ।")],
          en: [
            p(
              "**Feedforward Control** prevents deviations proactively before inputs are converted into defects.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-bus-11-contemporary-issues",
    code: "c12-bus-11-t1",
    titleNe: "समसामयिक व्यवस्थापन: TQM, ज्ञान व्यवस्थापन, ई–बिजनेस र कार्यबल विविधता",
    titleEn: "Contemporary Management: TQM, E-Business, Knowledge Management & Diversity",
    prefix: "NEB 12 Business Studies Ch11",
    lessonNe: [
      p(
        "आधुनिक विश्वव्यापी प्रतिस्पर्धामा कम्पनीहरूले {{संपूर्ण गुणस्तर व्यवस्थापन|Total Quality Management (TQM)}}, ज्ञान व्यवस्थापन (Tacit बनाम Explicit Knowledge), ई–कमर्स मोडेल (B2B, B2C, C2C), र समावेशी **कार्यबल विविधता (Workforce Diversity)** अपनाउँछन्।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "TQM र Kaizen", detail: "निरन्तर सुधार (Zero Defects र ग्राहक केन्द्र)", tone: "success" },
            { label: "ज्ञान व्यवस्थापन (KM)", detail: "Explicit (कागज) + Tacit (अनुभव) बाँड्नु", tone: "primary" },
            { label: "E-Business", detail: "डिजिटल प्लेटफर्म र क्लाउड आपूर्ति शृङ्खला", tone: "neutral" },
            { label: "कार्यबल विविधता", detail: "विविध लिङ्ग/संस्कृतिबाट सिर्जनात्मक शक्ति", tone: "warning" },
          ],
        },
        "२१औँ शताब्दीका समसामयिक व्यवस्थापकीय स्तम्भहरू",
        "जापानी शब्द **Kaizen** को अर्थ 'सबै तहमा निरन्तर सानो–सानो सुधार' (Continuous Improvement) हो।",
      ),
      table(
        ["अवधारणा", "मुख्य विचार", "व्यावहारिक उदाहरण"],
        [
          ["TQM & Six Sigma", "संस्थाभरिका सबै कर्मचारीद्वारा गुणस्तर र ग्राहक सन्तुष्टि", "ISO 9001 प्रमाणित गुणस्तर चक्र"],
          [
            "Tacit vs Explicit ज्ञान",
            "Tacit (मन/सीप भित्रको अनुभव) vs Explicit (म्यानुअल/डेटाबेस)",
            "वरिष्ठ कर्मचारीको सल्लाह र SOP म्यानुअल",
          ],
          [
            "ई–व्यवसाय (B2B / B2C)",
            "कम्पनी–कम्पनी वा कम्पनी–उपभोक्ता अनलाइन व्यापार",
            "Daraz (B2C), थोक आपूर्ति पोर्टल (B2B)",
          ],
        ],
        "समसामयिक व्यवस्थापकीय अवधारणा",
      ),
      quickCheck(
        "कम्पनीको नीति नियम र प्रयोगकर्ता म्यानुअलमा **लिखित रूपमा सङ्ग्रहित** ज्ञान बनाम व्यक्तिको **मन र अनुभवभित्र रहने सीप** क्रमशः कुन ज्ञान हुन् ?",
        [
          { id: "a", text: "Tacit Knowledge र Explicit Knowledge" },
          { id: "b", text: "Explicit Knowledge (लिखित) र Tacit Knowledge (अव्यक्त/अनुभवी)" },
          { id: "c", text: "दुवै केवल हार्डवेयर डेटा हुन्" },
        ],
        "b",
        "सजिलै लेखेर/कम्प्युटरमा बाँड्न मिल्ने ज्ञान **Explicit** हो भने अनुभव र अन्तर्ज्ञानमा रहने ज्ञान **Tacit** हो।",
        "Explicit = स्पष्ट/लिखित; Tacit = व्यक्तिभित्रै निहित।",
      ),
    ],
    lessonEn: [
      p(
        "Modern enterprises stay competitive through {{Total Quality Management|TQM}}, **Kaizen** (continuous improvement), **Knowledge Management** (converting Tacit know-how into Explicit manuals), **E-Business** models, and inclusive **Workforce Diversity**.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "TQM & Kaizen", detail: "Company-wide continuous quality improvement", tone: "success" },
            {
              label: "Knowledge Mgmt",
              detail: "Convert Tacit expertise into Explicit SOPs",
              tone: "primary",
            },
            { label: "E-Business", detail: "B2B, B2C, C2C & digital ERP automation", tone: "neutral" },
            {
              label: "Workforce Diversity",
              detail: "Inclusive gender, age & cultural talent",
              tone: "warning",
            },
          ],
        },
        "Four Pillars of Contemporary Management",
        "Diverse teams reduce groupthink and design better solutions for varied consumer segments.",
      ),
      table(
        ["Concept", "Core Essence", "Real-World Example"],
        [
          [
            "TQM & Benchmarking",
            "Total employee commitment to zero-defect client value",
            "ISO 9001 audits & Six Sigma quality checks",
          ],
          [
            "Knowledge Mgmt (KM)",
            "Capture, share & apply Explicit + Tacit knowledge",
            "Wiki SOP portals & mentorship handover",
          ],
          [
            "Supply Chain / E-Biz",
            "Real-time digital procurement & B2C/B2B commerce",
            "Online QR payments & marketplace logistics",
          ],
        ],
        "Contemporary Management Concepts",
      ),
      quickCheck(
        "Documented manuals and SOP databases represent **Explicit Knowledge**, whereas a veteran mechanic's unprinted intuition represents:",
        [
          { id: "a", text: "Static software code" },
          { id: "b", text: "Tacit Knowledge" },
          { id: "c", text: "Benchmarking ratio" },
        ],
        "b",
        "Personal know-how gained through experience that is difficult to codify on paper is **Tacit Knowledge**.",
        "Written/codified = Explicit; experiential/personal = Tacit.",
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**Benchmarking**: आफ्नो व्यवसायको कार्यसम्पादन र प्रक्रियालाई उद्योगकै सर्वोत्कृष्ट प्रतिस्पर्धी (Industry Best-in-class) सँग तुलना गरी सुधार्ने प्रविधि हो।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "**Benchmarking** compares a company's metrics and workflows against industry leaders to adopt proven best practices.",
      ),
    ],
    exampleNe: [
      p(
        "एउटा उत्पादन उद्योगले ग्राहकको प्रतिक्रियाबाट गुणस्तर सुधार्दै अनलाइन बिक्रीमार्फत सिधै उपभोक्तालाई पठाउँछ भने यहाँ कुन-कुन आधुनिक अवधारणा लागू भए ?",
      ),
      step(1, "ग्राहक-केन्द्रित निरन्तर गुणस्तर सुधार **TQM** हो।"),
      step(2, "सिधै अनलाइन पोर्टलबाट अन्तिम ग्राहकलाई बेच्नु **B2C (Business-to-Consumer) E-Commerce** हो।"),
    ],
    exampleEn: [
      p(
        "A firm continuously cuts defect rates from client reviews while selling online straight to households. Name the two practices.",
      ),
      step(1, "Customer-driven quality improvement across staff = **Total Quality Management (TQM)**."),
      step(2, "Selling directly to household buyers over digital platforms = **B2C E-Commerce**."),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "उत्पादन र सेवाको गुणस्तरमा संस्थाका सबै तहका कर्मचारी संलग्न भई **साना–साना तर निरन्तर सुधार** गर्ने जापानी व्यवस्थापन दर्शनलाई के भनिन्छ ?",
        ),
      ],
      en: [
        p(
          "What is the Japanese management philosophy meaning **continuous incremental improvement** across all workers?",
        ),
      ],
      options: [
        opt("a", "लाइसेंस–फेयर", "Laissez-faire"),
        opt("b", "काइजेन (Kaizen)", "Kaizen"),
        opt("c", "एकाधिकार नियन्त्रण", "Monopoly Lock-in"),
        opt("d", "अस्थायी छँटनी", "Layoff Restructuring"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Laissez-faire स्वतन्त्र/हस्तक्षेपरहित नेतृत्व शैली हो।",
            en: "Laissez-faire is a hands-off leadership style.",
          },
          d: {
            ne: "छँटनी जनशक्ति कटौती हो, निरन्तर गुणस्तर सुधार होइन।",
            en: "Downsizing cuts headcount rather than improving daily work quality.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**Kaizen** (*Kai* = परिवर्तन, *Zen* = अझ राम्रोका लागि) TQM को मेरुदण्ड हो जसले निरन्तर सुधारमा जोड दिन्छ।",
            ),
          ],
          en: [
            p(
              "**Kaizen** (*change for the better*) builds employee-led, ongoing incremental gains central to TQM.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "c12-bus-12-business-letters",
    code: "c12-bus-12-t1",
    titleNe: "व्यावसायिक पत्र लेखन: सोधपुछ, आदेश, उजुरी, समायोजन र आवेदन पत्र",
    titleEn: "Business Letters: Inquiry, Order, Complaint, Adjustment & Job Application",
    prefix: "NEB 12 Business Studies Ch12",
    lessonNe: [
      p(
        "{{व्यावसायिक पत्र|Business Letter}} संस्था–संस्था वा ग्राहक बीच लिखित संवाद गर्ने औपचारिक माध्यम हो। NEB कक्षा १२ मा **Letterhead -> Date -> Reference No -> Inside Address -> Subject -> Salutation -> Body (7 Cs पालना) -> Complimentary Close & Signature** मानक **Full-Block** ढाँचामा लेख्नुपर्छ।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "१. Inquiry Letter", detail: "मूल्य, छूट र डेलिभरी शर्त सोधपुछ", tone: "primary" },
            { label: "२. Quotation & Order", detail: "दररेट तुलना गरी खरिद आदेश पठाउनु", tone: "neutral" },
            { label: "३. Complaint (Claim)", detail: "कम/टुटफुट मालबारे विनम्र दावा", tone: "warning" },
            { label: "४. Adjustment Letter", detail: "क्षतिपूर्ति, साटासाट वा सफाइ पत्र", tone: "success" },
          ],
        },
        "व्यापारिक पत्राचारको क्रमिक शृङ्खला",
        "ग्राहक रिसाए पनि **Adjustment Letter** मा विनम्र क्षमा, स्पष्ट समाधान र भविष्यको विश्वास दिलाउनुपर्छ।",
      ),
      table(
        ["पत्रको प्रकार", "प्रयोजन", "सुरुवाती / मुख्य बुँदा"],
        [
          [
            "सोधपुछ र आदेश (Inquiry & Order)",
            "क्याटलग/मूल्य माग्नु र परिमाण, कोड, ठेगाना सहित किन्नु",
            "Clear item specs, delivery deadline & payment mode",
          ],
          [
            "उजुरी र समायोजन (Complaint & Adjustment)",
            "त्रुटिपूर्ण आपूर्ति सूचित गर्नु र बदलामा साटासाट/क्रेडिट दिनु",
            "Courteous factual claim (Order #, Invoice #)",
          ],
          [
            "नोकरी आवेदन (Job Application)",
            "विज्ञापनअनुसार पदमा सीप/योग्यता प्रस्तुत गर्नु (CV सहित)",
            "Position applied for + Enclosure: Curriculum Vitae",
          ],
        ],
        "व्यावसायिक पत्रका प्रमुख प्रकार र विशेषता",
      ),
      quickCheck(
        "आपूर्तिकर्ताबाट प्राप्त सामानमा टुटफुट वा घटी परिमाण भेटिएपछि खरिदकर्ताले पठाउने पत्र र त्यसको उत्तरमा विक्रेताले क्षतिपूर्ति सहित पठाउने पत्र क्रमशः कुन हुन् ?",
        [
          { id: "a", text: "सोधपुछ र धन्यवाद पत्र" },
          { id: "b", text: "उजुरी/दावा (Complaint/Claim) र समायोजन (Adjustment) पत्र" },
          { id: "c", text: "गोप्य तमसुक र निन्दा पत्र" },
        ],
        "b",
        "खरिदकर्ताले त्रुटि औँल्याई पठाउने **Complaint / Claim Letter** हो भने विक्रेताले त्यसको समाधान/प्रतिस्थापन गरी सम्बन्ध सुधार्ने **Adjustment Letter** हो।",
        "Claim ले त्रुटि जनाउँछ; Adjustment ले सच्याउँछ।",
      ),
    ],
    lessonEn: [
      p(
        "{{Business Letters|व्यावसायिक पत्र}} form the legal written record of trade and employment. NEB Grade 12 uses the modern **Full-Block Format** (all elements left-aligned) guided by the **7 Cs of Communication** (*Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous*).",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            {
              label: "1. Inquiry Letter",
              detail: "Request catalog, pricing & trade discount",
              tone: "primary",
            },
            { label: "2. Order Letter", detail: "Exact qty, SKU, rate, delivery & payment", tone: "neutral" },
            {
              label: "3. Complaint (Claim)",
              detail: "Factual report of damaged/short supply",
              tone: "warning",
            },
            {
              label: "4. Adjustment Reply",
              detail: "Apology + credit note/replacement action",
              tone: "success",
            },
          ],
        },
        "Standard Commercial Correspondence Cycle",
        "Even when rejecting an invalid claim, an **Adjustment Letter** must remain polite, objective, and focused on retaining goodwill.",
      ),
      table(
        ["Letter Category", "Must-Include Essentials"],
        [
          ["Order Letter", "Order date, item table (Code, Qty, Unit Price), delivery mode, payment terms"],
          [
            "Complaint / Claim",
            "Invoice/Order reference, exact discrepancy (e.g., 5 broken cartons), polite expected remedy",
          ],
          [
            "Job Application",
            "Targeted vacancy title, key qualifications, enclosed CV/Bio-data (`Encl: Resume`)",
          ],
        ],
        "Essential Elements by Business Letter Type",
      ),
      quickCheck(
        "When a buyer reports $10$ damaged printers and the supplier replies granting free replacement to preserve goodwill, what is the supplier's reply called?",
        [
          { id: "a", text: "Quotation reply" },
          { id: "b", text: "Adjustment letter" },
          { id: "c", text: "Inquiry letter" },
        ],
        "b",
        "A buyer writes a **Complaint / Claim Letter**, and the seller's corrective settlement reply is an **Adjustment Letter**.",
        "Adjusting a complaint resolves the customer claim.",
      ),
    ],
    noteNe: [
      callout(
        "tip",
        "**7 Cs** सम्झने सूत्र: **C**lear, **C**oncise, **C**oncrete, **C**orrect, **C**oherent, **C**omplete र **C**ourteous। पत्र लेख्दा Full-Block मा सबै बायाँ किनारामा राख्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "tip",
        "In **Full-Block** layout, every section (Date, Inside Address, Subject, Salutation, Body, Signature block) starts flush at the left margin without indentation.",
      ),
    ],
    exampleNe: [
      p("कुनै कलेजले २० वटा कम्प्युटर मगाउँदा पठाउने **Order Letter** मा कस्ता अनिवार्य विवरण राख्नुपर्छ ?"),
      step(1, "Reference/Order No., प्रापक बिक्रेताको ठेगाना, र विषय (`Purchase Order for Desktop Computers`)।"),
      step(
        2,
        "तालिकामा: मोडल/कोड, परिमाण ($20$ थान), सहमति भएको मूल्य, डेलिभरी मिति/स्थान, वारेन्टी र भुक्तानी शर्त।",
      ),
    ],
    exampleEn: [
      p("List key items inside a college's **Order Letter** purchasing $20$ desktop PCs."),
      step(1, "Full-block header, inside address, Order Reference No., and clear Subject line."),
      step(
        2,
        "Itemized specs table (quantity $20$, agreed quotation price, warranty), delivery deadline, and payment terms (e.g., bank transfer on inspection).",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [p("सञ्चारको **'7 Cs'** अन्तर्गत भावनात्मक विनम्रता र सम्मानजनक भाषा प्रयोगलाई कुन गुण भनिन्छ ?")],
      en: [
        p(
          "Within the **7 Cs of Business Communication**, using respectful, tactful, and empathetic tone is:",
        ),
      ],
      options: [
        opt("a", "संक्षिप्तता (Conciseness)", "Conciseness"),
        opt("b", "सौहार्दता / विनम्रता (Courtesy)", "Courtesy"),
        opt("c", "मूर्तता (Concreteness)", "Concreteness"),
        opt("d", "सङ्गतता (Coherence)", "Coherence"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "Conciseness ले थोरै शब्दमा छरितो सन्देश दिनु जनाउँछ।",
            en: "Conciseness means brevity without filler words.",
          },
          c: {
            ne: "Concreteness ले अस्पष्टता हटाई सटीक अङ्क र तथ्य दिनु जनाउँछ।",
            en: "Concreteness provides specific figures and clear facts.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**Courtesy (विनम्रता/सौहार्दता)** ले उजुरी वा असहमतिको पत्रमा समेत पाठकको सम्मान राख्दै व्यावसायिक सम्बन्ध बलियो बनाउँछ।",
            ),
          ],
          en: [p("**Courtesy** ensures every letter sounds respectful, constructive, and customer-focused.")],
        },
      },
    },
  },
  {
    parentCode: "c12-bus-13-business-plan",
    code: "c12-bus-13-t1",
    titleNe: "व्यावसायिक योजना (Business Plan): संरचना, कार्यकारी सारांश र वित्तीय योजना",
    titleEn: "Business Plan: Executive Summary, Marketing, Operations & Financial Plan",
    prefix: "NEB 12 Business Studies Ch13",
    lessonNe: [
      p(
        "{{व्यावसायिक योजना|Business Plan}} नयाँ उद्यम सुरु गर्दा वा बैंक ऋण/लगानीकर्ता आकर्षित गर्दा तयार पारिने विस्तृत लिखित मार्गचित्र हो। जतिसुकै विस्तृत भए पनि लगानीकर्ताले पहिले **कार्यकारी सारांश (Executive Summary)** मात्र पढ्ने हुँदा यो सबैभन्दा महत्वपूर्ण भाग हो।",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Executive Summary", detail: "सबैभन्दा पहिले राखिने (तर अन्त्यमा लेखिने!)", tone: "primary" },
            { label: "Market & 4Ps Plan", detail: "लक्षित ग्राहक, मूल्य, वितरण र प्रतिस्पर्धा", tone: "neutral" },
            { label: "Operations & Org", detail: "स्थान, कच्चा माल, मेसिन र जनशक्ति", tone: "warning" },
            { label: "Financial Projections", detail: "सुरुवाती पुँजी, Cash Flow, P&L र BEP", tone: "success" },
          ],
        },
        "मानक व्यावसायिक योजना (Business Plan) का प्रमुख खण्डहरू",
        "Executive Summary डकुमेन्टको सुरुमा बसिन्छ तर पूरै योजना तयार भएपछि **अन्त्यमा लेखिन्छ** ताकि मुख्य अङ्कहरू समेटियोस्।",
      ),
      table(
        ["व्यावसायिक योजना खण्ड", "लगानीकर्ता / बैंकले हेर्ने मुख्य प्रश्न"],
        [
          ["Executive Summary", "यो व्यवसायले कुन समस्या हल गर्छ र कति नाफा/ब्रेक-इभन दिन्छ ?"],
          ["Marketing Plan (4Ps)", "Product, Price, Place, Promotion रणनीति र लक्षित बजार आकार कति छ ?"],
          ["Financial Plan", "प्रारम्भिक पुँजी, Break-Even समय, प्रक्षेपित आय–व्यय र नगद प्रवाह (Cash Flow) कति छ ?"],
        ],
        "व्यावसायिक योजना मूल्याङ्कन बुँदाहरू",
      ),
      quickCheck(
        "व्यावसायिक योजनामा **सुरुवाती पृष्ठमा राखिने तर सम्पूर्ण खण्ड तयार भइसकेपछि मात्र अन्त्यमा लेखिने** अत्यन्त महत्वपूर्ण खण्ड कुन हो ?",
        [
          { id: "a", text: "परिशिष्ट (Appendix)" },
          { id: "b", text: "कार्यकारी सारांश (Executive Summary)" },
          { id: "c", text: "नियमावली ढाँचा" },
        ],
        "b",
        "**Executive Summary (कार्यकारी सारांश)** योजनाको सबैभन्दा अगाडि प्रस्तुत गरिन्छ तर वास्तविक अङ्कहरू समेट्न पूरै योजना तयार भएपछि अन्त्यमा लेखिन्छ।",
        "बैंक म्यानेजरले सबैभन्दा पहिले के पढ्छन् ?",
      ),
    ],
    lessonEn: [
      p(
        "A {{Business Plan|व्यावसायिक योजना}} serves as an entrepreneur's blueprint for launch and bank/investor financing. Although placed at Page 1, the **Executive Summary** is written *last* so it accurately distills marketing, operations, and financial forecasts.",
      ),
      diagram(
        {
          kind: "flowchart",
          direction: "horizontal",
          steps: [
            { label: "Executive Summary", detail: "Concise 1–2 page hook (written last!)", tone: "primary" },
            { label: "Marketing Plan", detail: "Target segment, 4Ps & competitor moat", tone: "neutral" },
            { label: "Operations & HR", detail: "Supply chain, plant location & key team", tone: "warning" },
            { label: "Financial Forecast", detail: "Startup capex, Cash Flow, P&L & BEP", tone: "success" },
          ],
        },
        "Core Sections of an Investor-Ready Business Plan",
        "Always include an **Appendix** with land leases, licenses, market survey sheets, and promoter CVs.",
      ),
      table(
        ["Section", "What Investors / Banks Check First"],
        [
          ["Executive Summary", "Problem-solution clarity, funding requested, & payback summary"],
          ["Market Analysis", "Realistic market size, customer need & 4Ps differentiation"],
          ["Financial Plan", "Projected Income Statement, Cash Flow solvency, & Break-Even Point"],
        ],
        "Business Plan Inspection Checklist",
      ),
      quickCheck(
        "Which section appears at the **beginning** of a business plan yet should always be **written last**?",
        [
          { id: "a", text: "Table of Contents Appendix" },
          { id: "b", text: "Executive Summary" },
          { id: "c", text: "Daily Cleaning SOP" },
        ],
        "b",
        "The **Executive Summary** sits upfront for busy investors and bankers, yet is drafted last after market numbers and break-even finances are finalized.",
        "Which 1–2 page overview summarizes every later section?",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "वित्तीय योजनामा **Income Statement (नाफा-नोक्सान)** मात्र देखाएर पुग्दैन; धेरै नयाँ स्टार्टअप नाफामा हुँदाहुँदै पनि नगद अभावले टाट पल्टिने हुँदा **Cash Flow Statement** अनिवार्य हुन्छ।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Never skip the **Cash Flow Forecast** in a business plan: profitable startups still fail if receivables lag behind supplier and payroll cash outflows.",
      ),
    ],
    exampleNe: [
      p("नेपालमा स्थानीय कफी रोस्टरी स्टार्टअपको लागि वित्तीय योजनामा समावेश गर्नुपर्ने ३ मुख्य विवरण लेख्नुहोस्।"),
      step(1, "**सुरुवाती पुँजी लागत (Startup Cost)**: रोस्टर मेसिन, भाडा धरौटी, दर्ता र चालु पुँजी।"),
      step(
        2,
        "**प्रक्षेपित Income Statement र Cash Flow Statement** (मासिक १२ महिनाको आम्दानी–खर्च र नगद मौज्दात) र **Break-Even विश्लेषण**।",
      ),
    ],
    exampleEn: [
      p(
        "Name three core statements required inside the Financial Plan of a Nepali specialty coffee startup.",
      ),
      step(
        1,
        "**Startup Capital Schedule**: roaster capex, shop deposit, legal fees, and initial working capital.",
      ),
      step(
        2,
        "**Projected Income Statement, Cash Flow Budget (12 months), and Break-Even Volume Calculation**.",
      ),
    ],
    practice: {
      questionType: "mcq",
      difficulty: 2,
      ne: [
        p(
          "लगानीकर्ता र बैंकलाई व्यवसायको संक्षिप्त सार र लगानी आवश्यकता **२ पृष्ठमै स्पष्ट देखाउने** व्यावसायिक योजनाको खण्ड कुन हो ?",
        ),
      ],
      en: [
        p(
          "Which brief 1–2 page business plan section hooks investors by summarizing the opportunity, team, and capital need upfront?",
        ),
      ],
      options: [
        opt("a", "आपूर्तिकर्ता सूची (Vendor Appendix)", "Vendor Appendix"),
        opt("b", "कर्मचारी बिदा नियम", "Leave Policy Register"),
        opt("c", "कार्यकारी सारांश (Executive Summary)", "Executive Summary"),
        opt("d", "कर रसिद अभिलेख", "Tax Receipt Archive"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "आपूर्तिकर्ता सूची त अन्त्यको Appendix खण्डमा राखिन्छ।",
            en: "Vendor lists and supporting documents go in the Appendix at the back.",
          },
          b: {
            ne: "बिदा नियम आन्तरिक HR नीति मात्र हो, मुख्य लगानी सारांश होइन।",
            en: "Leave policies are internal HR rules, not the upfront investor overview.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**Executive Summary (कार्यकारी सारांश)** ले १–२ पृष्ठमै व्यवसायको उद्देश्य, बजार क्षमता, टोली र वित्तीय आकर्षण प्रस्तुत गर्छ।",
            ),
          ],
          en: [
            p(
              "The **Executive Summary** distills the entire business concept, market edge, and financial outlook into a persuasive opening brief.",
            ),
          ],
        },
      },
    },
  },
];

/**
 * Seeds all 13 units of NEB Class 12 Business Studies digital lessons under `c12-business`.
 */
export async function seedNeb12BusinessTopics(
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
    NEB12_BUSINESS_TOPICS,
    stats,
    existingTitles,
  );
}

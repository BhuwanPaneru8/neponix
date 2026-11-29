import type { Locale } from "@elearning/contracts";
import { usePrefs } from "./prefs.js";

/**
 * Every interface string in Nepali and English (product rule: one choice applies everywhere).
 * TypeScript checks that both languages have every key.
 */
const STRINGS = {
  appName: { ne: "Neponix", en: "Neponix" },
  tagline: { ne: "पाठ्यक्रम अनुसारको सजिलो पढाइ, नि:शुल्क", en: "Clear, syllabus-based learning, free" },

  navHome: { ne: "गृह", en: "Home" },
  navSubjects: { ne: "विषय", en: "Subjects" },
  navMe: { ne: "म", en: "Me" },
  back: { ne: "पछाडि", en: "Back" },
  program: { ne: "कक्षा र कार्यक्रम", en: "Class & Program" },
  programHint: { ne: "आफ्नो कक्षा छान्नुहोस्।", en: "Choose your class." },

  // Onboarding (S-05: at most three steps)
  stepOf: { ne: "चरण {n} / {total}", en: "Step {n} of {total}" },
  chooseLanguage: { ne: "कुन भाषामा पढ्न चाहनुहुन्छ?", en: "Which language do you want to learn in?" },
  chooseLanguageHint: {
    ne: "पछि जुनसुकै बेला परिवर्तन गर्न सकिन्छ। हरेक पाठमा अर्को भाषा पनि हेर्न सकिन्छ।",
    en: "You can change this any time, and switch any lesson to the other language.",
  },
  chooseSubjects: { ne: "कुन विषय पढ्नुहुन्छ?", en: "Which subjects are you studying?" },
  chooseSubjectsHint: { ne: "एक वा बढी छान्नुहोस्।", en: "Pick one or more." },
  aboutYou: { ne: "तपाईंको विद्यालय (ऐच्छिक)", en: "Your school (optional)" },
  aboutYouHint: {
    ne: "यो जानकारी तपाईंको फोनमा मात्र रहन्छ। चाहनुहुन्न भने छोड्नुहोस्।",
    en: "This stays on your phone only. Skip it if you prefer.",
  },
  school: { ne: "विद्यालयको नाम", en: "School name" },
  district: { ne: "जिल्ला", en: "District" },
  chooseDistrict: { ne: "जिल्ला छान्नुहोस्", en: "Choose a district" },
  continue: { ne: "अगाडि बढ्नुहोस्", en: "Continue" },
  skip: { ne: "छोड्नुहोस्", en: "Skip" },
  startLearning: { ne: "पढ्न सुरु गर्नुहोस्", en: "Start learning" },
  noAccountNeeded: { ne: "खाता बनाउनु पर्दैन।", en: "No account needed." },

  // Home
  greetingMorning: { ne: "शुभ प्रभात", en: "Good morning" },
  greetingDay: { ne: "नमस्ते", en: "Hello" },
  greetingEvening: { ne: "शुभ सन्ध्या", en: "Good evening" },
  homeIntro: { ne: "आजको पढाइ यहाँबाट सुरु गर्नुहोस्।", en: "Pick up today's learning here." },
  openLesson: { ne: "पाठ खोल्नुहोस्", en: "Open lesson" },
  upNext: { ne: "त्यसपछि", en: "Up next" },
  allTopicsDone: {
    ne: "शाबास! अहिले उपलब्ध सबै शीर्षक पूरा गर्नुभयो। नयाँ पाठ थपिँदै छन्।",
    en: "Well done! You have finished every topic available so far. New lessons are being added.",
  },
  continueLearning: { ne: "पढाइ जारी राख्नुहोस्", en: "Continue learning" },
  startHere: { ne: "यहाँबाट सुरु गर्नुहोस्", en: "Start here" },
  yourSubjects: { ne: "तपाईंका विषयहरू", en: "Your subjects" },
  allSubjects: { ne: "सबै विषय", en: "All subjects" },
  topicsDone: { ne: "{done}/{total} शीर्षक पूरा", en: "{done} of {total} topics done" },

  // Syllabus
  subjectsTitle: { ne: "विषयहरू", en: "Subjects" },
  subjectsIntro: { ne: "पाठ्यक्रम विकास केन्द्रको पाठ्यक्रम अनुसार", en: "Following the official CDC syllabus" },
  lessons: { ne: "{n} पाठ", en: "{n} lessons" },
  lesson1: { ne: "{n} पाठ", en: "{n} lesson" },
  practiceCount: { ne: "{n} अभ्यास प्रश्न", en: "{n} practice questions" },
  practiceCount1: { ne: "{n} अभ्यास प्रश्न", en: "{n} practice question" },
  comingSoon: { ne: "चाँडै आउँदैछ", en: "Coming soon" },
  topics: { ne: "{n} शीर्षक", en: "{n} topics" },
  topic1: { ne: "{n} शीर्षक", en: "{n} topic" },
  done: { ne: "पूरा", en: "Done" },

  // Topic page
  lessonLabel: { ne: "पाठ", en: "Lesson" },
  workedExample: { ne: "हल गरिएको उदाहरण", en: "Worked example" },
  showSolution: { ne: "हल हेर्नुहोस्", en: "Show the solution" },
  hideSolution: { ne: "हल लुकाउनुहोस्", en: "Hide the solution" },
  tryFirst: {
    ne: "हल हेर्नु अघि आफैं कापीमा गरेर हेर्नुहोस्।",
    en: "Try it on paper before you look at the solution.",
  },
  markingScheme: { ne: "अंक विभाजन", en: "How marks are given" },
  marks: { ne: "{n} अंक", en: "{n} marks" },
  mark1: { ne: "{n} अंक", en: "{n} mark" },
  notesLabel: { ne: "मुख्य कुराहरू", en: "Key points" },
  printNotes: { ne: "छाप्नुहोस् / PDF बनाउनुहोस्", en: "Print or save as PDF" },
  readIn: { ne: "पढ्ने भाषा", en: "Read in" },
  onlyIn: { ne: "{lang} मा मात्र उपलब्ध", en: "Only available in {lang}" },
  nepali: { ne: "नेपाली", en: "Nepali" },
  english: { ne: "अंग्रेजी", en: "English" },
  markDone: { ne: "यो शीर्षक पूरा भयो", en: "I've finished this topic" },
  markedDone: { ne: "पूरा भयो", en: "Finished" },
  nextTopic: { ne: "अर्को शीर्षक", en: "Next topic" },
  previousTopic: { ne: "अघिल्लो शीर्षक", en: "Previous topic" },
  noLessonYet: {
    ne: "यो शीर्षकको पाठ तयार हुँदैछ। शिक्षकहरूले जाँच गरेपछि मात्र यहाँ देखिन्छ।",
    en: "The lesson for this topic is being prepared. It appears here only after teachers have checked it.",
  },

  // Practice (P-01–P-05)
  navPractice: { ne: "अभ्यास", en: "Practice" },
  practiceTitle: { ne: "अभ्यास", en: "Practice" },
  practiceIntro: {
    ne: "प्रश्न हल गर्नुहोस्, आफ्ना गल्ती हेर्नुहोस् र फेरि प्रयास गर्नुहोस्।",
    en: "Answer questions, review your mistakes and try them again.",
  },
  practiceTopic: { ne: "अभ्यास गर्नुहोस्", en: "Practise" },
  practiceTopicSub: { ne: "{n} प्रश्न · करिब {m} मिनेट", en: "{n} questions · about {m} min" },
  practiceTopicSub1: { ne: "{n} प्रश्न · करिब {m} मिनेट", en: "{n} question · about {m} min" },
  practiceChapter: { ne: "पूरै अध्यायको अभ्यास", en: "Practise the whole chapter" },
  questionOf: { ne: "प्रश्न {n} / {total}", en: "Question {n} of {total}" },
  check: { ne: "जाँच गर्नुहोस्", en: "Check" },
  next: { ne: "अर्को प्रश्न", en: "Next question" },
  seeResults: { ne: "नतिजा हेर्नुहोस्", en: "See results" },
  yourAnswer: { ne: "तपाईंको उत्तर", en: "Your answer" },
  typeNumber: { ne: "संख्या लेख्नुहोस्", en: "Type a number" },
  typeAnswer: { ne: "उत्तर लेख्नुहोस्", en: "Type your answer" },
  correctTitle: { ne: "सही!", en: "Correct!" },
  incorrectTitle: { ne: "यो ठीक भएन", en: "Not quite" },
  correctAnswerIs: { ne: "सही उत्तर: {answer}", en: "Correct answer: {answer}" },
  acceptedAnswers: { ne: "स्वीकार्य उत्तर: {answer}", en: "Accepted answers: {answer}" },
  whyWrong: { ne: "यो किन मिलेन", en: "Why this isn't right" },
  explanation: { ne: "व्याख्या", en: "Explanation" },
  writeOnPaper: {
    ne: "यो लेख्ने प्रश्न हो। कापीमा पूरा उत्तर लेख्नुहोस्, त्यसपछि नमुना उत्तरसँग दाँज्नुहोस्।",
    en: "This is a written question. Write your full answer on paper, then compare it with the model answer.",
  },
  showModelAnswer: { ne: "नमुना उत्तर हेर्नुहोस्", en: "Show the model answer" },
  modelAnswer: { ne: "नमुना उत्तर", en: "Model answer" },
  tickSteps: {
    ne: "तपाईंको उत्तरमा भएका चरणहरूमा चिन्ह लगाउनुहोस्।",
    en: "Tick each step your answer included.",
  },
  saveMarks: { ne: "मेरो अंक सुरक्षित गर्नुहोस् ({score}/{max})", en: "Save my marks ({score}/{max})" },
  editMarks: { ne: "अंक सच्याउनुहोस्", en: "Edit marks" },
  selfMarked: { ne: "आफैंले जाँचेको", en: "Self-marked" },
  autoMarked: { ne: "स्वतः जाँचिएको", en: "Marked automatically" },
  leavePractice: { ne: "अभ्यास छोड्ने हो?", en: "Leave this practice?" },
  leavePracticeText: {
    ne: "जाँच गरिसकेका उत्तरहरू सुरक्षित छन्।",
    en: "The answers you have already checked are saved.",
  },
  leave: { ne: "छोड्नुहोस्", en: "Leave" },
  stay: { ne: "जारी राख्नुहोस्", en: "Keep going" },
  close: { ne: "बन्द गर्नुहोस्", en: "Close" },
  noPracticeYet: {
    ne: "यहाँ अहिले अभ्यास प्रश्न छैनन्। शिक्षकहरूले जाँचेपछि थपिनेछन्।",
    en: "There are no practice questions here yet. They are added once teachers have checked them.",
  },
  checkFailed: {
    ne: "जाँच गर्न सकिएन। इन्टरनेट जाँचेर फेरि प्रयास गर्नुहोस्।",
    en: "Couldn't check. Check your connection and try again.",
  },

  // Results
  resultsTitle: { ne: "अभ्यास सकियो", en: "Practice complete" },
  resultsGreat: { ne: "उत्कृष्ट! यो शीर्षक राम्रोसँग बुझ्नुभएको छ।", en: "Excellent! You know this topic well." },
  resultsGood: {
    ne: "राम्रो प्रयास! गल्तीहरू एक पटक फेरि हेर्नुहोस्।",
    en: "Good effort! Look over your mistakes once more.",
  },
  resultsLow: {
    ne: "पाठ फेरि पढेर गल्तीहरूको अभ्यास गर्नुहोस्।",
    en: "Read the lesson again, then practise your mistakes.",
  },
  scoreOf: { ne: "{score}/{max} अंक", en: "{score} of {max} marks" },
  correctCount: { ne: "{n}/{total} सही", en: "{n} of {total} correct" },
  practiceMistakes: { ne: "गल्ती भएका प्रश्न फेरि गर्नुहोस्", en: "Try my mistakes again" },
  practiceAgain: { ne: "फेरि अभ्यास गर्नुहोस्", en: "Practise again" },
  backToTopic: { ne: "शीर्षकमा फर्कनुहोस्", en: "Back to the topic" },
  backToSubject: { ne: "विषयमा फर्कनुहोस्", en: "Back to the subject" },
  backToPractice: { ne: "अभ्यासमा फर्कनुहोस्", en: "Back to practice" },
  reviewAnswers: { ne: "उत्तरहरू", en: "Your answers" },

  // Practice tab
  mistakesTitle: { ne: "गल्तीहरू", en: "Mistakes" },
  mistakesCount: { ne: "{n} प्रश्न फेरि गर्नुपर्ने", en: "{n} questions to try again" },
  mistakesCount1: { ne: "{n} प्रश्न फेरि गर्नुपर्ने", en: "{n} question to try again" },
  mistakesEmpty: {
    ne: "गल्ती भएका प्रश्न यहाँ देखिन्छन्, ताकि तपाईं फेरि अभ्यास गर्न सक्नुहुन्छ।",
    en: "Questions you get wrong appear here, so you can practise them again.",
  },
  noMistakes: { ne: "अहिले कुनै गल्ती बाँकी छैन। शाबास!", en: "No mistakes left to fix. Well done!" },
  history: { ne: "हालका अभ्यास", en: "Recent practice" },
  historyEmpty: { ne: "अहिलेसम्म कुनै अभ्यास गर्नुभएको छैन।", en: "You haven't practised yet." },
  startPracticeHint: {
    ne: "कुनै विषयको शीर्षक खोलेर “अभ्यास गर्नुहोस्” थिच्नुहोस्।",
    en: "Open a topic in any subject and tap “Practise”.",
  },
  browseTopics: { ne: "शीर्षकहरू हेर्नुहोस्", en: "Browse topics" },
  retrySession: { ne: "गल्तीहरूको अभ्यास", en: "Mistakes practice" },

  // Mastery, revision & progress (M4: P-06, P-07, G-02)
  revisionTitle: { ne: "पुनरावृत्ति", en: "Revision" },
  revisionSession: { ne: "पुनरावृत्ति अभ्यास", en: "Revision session" },
  revisionDueCount: { ne: "{n} शीर्षक पुनरावृत्तिका लागि तयार", en: "{n} topics due for revision" },
  revisionDueCount1: { ne: "{n} शीर्षक पुनरावृत्तिका लागि तयार", en: "{n} topic due for revision" },
  revisionStart: { ne: "पुनरावृत्ति सुरु गर्नुहोस्", en: "Start revision" },
  revisionEmpty: {
    ne: "अहिले पुनरावृत्ति गर्नुपर्ने प्रश्न छैनन्।",
    en: "No revision questions are due right now.",
  },
  progressEmptyTitle: { ne: "अहिलेसम्म अभ्यास गरिएको छैन", en: "No practice yet" },
  progressTitle: { ne: "मेरो प्रगति", en: "My progress" },
  progressIntro: {
    ne: "शीर्षक अनुसार दक्षता र आगामी पुनरावृत्ति तालिका",
    en: "Topic mastery and spaced revision schedule",
  },
  seeProgress: { ne: "प्रगति हेर्नुहोस्", en: "See progress" },
  masteryWeak: { ne: "अभ्यास चाहिने", en: "Needs work" },
  masteryBuilding: { ne: "सिक्दै", en: "Building" },
  masteryStrong: { ne: "बलियो", en: "Strong" },
  masteryUnpractised: { ne: "बाँकी", en: "Not started" },
  weakTopics: { ne: "सुधार गर्नुपर्ने शीर्षक", en: "Topics to focus on" },
  strongTopics: { ne: "बलिया शीर्षकहरू", en: "Strong topics" },
  bySubject: { ne: "विषय अनुसार", en: "By subject" },
  dueNow: { ne: "पुनरावृत्ति समय भयो", en: "Due for revision" },
  reviewInDays: { ne: "{n} दिनमा पुनरावृत्ति", en: "Revise in {n} days" },
  reviewInDay1: { ne: "{n} दिनमा पुनरावृत्ति", en: "Revise in {n} day" },
  progressEmpty: {
    ne: "तपाईंको प्रगति हेर्न कुनै शीर्षकको अभ्यास सुरु गर्नुहोस्।",
    en: "Practise a topic to see your mastery and revision plan here.",
  },
  topicMasterySummary: {
    ne: "{strong} बलियो · {building} सिक्दै · {weak} अभ्यास चाहिने",
    en: "{strong} strong · {building} building · {weak} needs work",
  },

  // Mock exams (M4 Slice 2: P-08)
  mockExamsTitle: { ne: "नमुना परीक्षाहरू", en: "Mock exams" },
  mockStart: { ne: "नमुना परीक्षा सुरु गर्नुहोस्", en: "Start mock exam" },
  mockDurationMin: { ne: "{n} मिनेट", en: "{n} min" },
  mockQuestionsCount: { ne: "{n} प्रश्न", en: "{n} questions" },
  mockBegin: { ne: "परीक्षा सुरु गर्नुहोस्", en: "Begin exam" },
  mockRulesTitle: { ne: "सुरु गर्नुअघि", en: "Before you begin" },
  mockRuleTimer: {
    ne: '"सुरु गर्नुहोस्" थिचेपछि समय चल्न थाल्छ, र एप बन्द गरे पनि चलिरहन्छ।',
    en: "The timer starts when you press Begin and keeps running, even if you leave the app.",
  },
  mockRuleMove: {
    ne: "प्रश्न नम्बर थिचेर जुनसुकै प्रश्नमा जानुहोस्। बुझाउनुअघि जति पनि उत्तर बदल्न सकिन्छ।",
    en: "Use the question numbers to move around. You can change any answer until you submit.",
  },
  mockRuleSaved: {
    ne: "उत्तरहरू यही फोनमा सुरक्षित हुँदै जान्छन्, त्यसैले एप बन्द भए पनि फेरि जारी राख्न सकिन्छ।",
    en: "Your answers are saved on this phone as you go, so you can continue if the app closes.",
  },
  mockResumeTitle: { ne: "तपाईंको अधुरो परीक्षा छ", en: "You have an unfinished attempt" },
  mockResumeTime: { ne: "{time} बाँकी छ। समय चलिरहेको छ।", en: "{time} left. The timer is still running." },
  mockResumeTimeUp: {
    ne: "समय सकियो। अंक हेर्न आफ्नो पेपर बुझाउनुहोस्।",
    en: "Time is up. Submit your paper to see your marks.",
  },
  mockResume: { ne: "जारी राख्नुहोस्", en: "Continue" },
  mockStartAgain: { ne: "फेरि सुरुबाट", en: "Start again" },
  mockLeaveSaved: {
    ne: "उत्तरहरू यही फोनमा सुरक्षित छन्, तर समय चलिरहन्छ।",
    en: "Your answers stay saved on this phone, but the timer keeps running.",
  },
  mockIntroNote: {
    ne: "पूरा पेपर बुझाएपछि मात्र सही उत्तर र अंक विभाजन देखिन्छ। लेख्ने प्रश्न कापीमा हल गर्नुहोस्।",
    en: "Answers and marking schemes stay hidden until you submit the full paper. Solve written questions on paper.",
  },
  mockWrittenDone: { ne: "मैले कापीमा उत्तर लेखिसकें", en: "I wrote my answer on paper" },
  mockPrevious: { ne: "अघिल्लो", en: "Previous" },
  mockSubmit: { ne: "पेपर बुझाउनुहोस्", en: "Submit paper" },
  mockSubmitTitle: { ne: "नमुना परीक्षा बुझाउने हो?", en: "Submit mock paper?" },
  mockAnsweredOf: {
    ne: "{total} मध्ये {n} प्रश्नको उत्तर दिइएको छ।",
    en: "You have answered {n} of {total} questions.",
  },
  mockTimeLeft: { ne: "बाँकी समय", en: "Time left" },
  mockTimeUp: {
    ne: "समय सकियो। अब आफ्नो पेपर बुझाउनुहोस्।",
    en: "Time is up. Please submit your paper now.",
  },
  mockSubmitFailed: {
    ne: "पेपर बुझाउन सकिएन। इन्टरनेट जाँच गरेर फेरि प्रयास गर्नुहोस्।",
    en: "Couldn't submit paper. Check your connection and try again.",
  },
  mockResultsTitle: { ne: "नमुना परीक्षाको नतिजा", en: "Mock exam results" },
  mockGradeEstimate: { ne: "अनुमानित SEE ग्रेड: {grade}", en: "Estimated SEE grade: {grade}" },
  mockGradeCaveat: {
    ne: "यो अनुमान तपाईंले आफैं जाँचेका लेख्ने अंकमा आधारित छ।",
    en: "Estimate includes your self-marked written scores.",
  },
  mockTopicBreakdown: { ne: "शीर्षक अनुसार नतिजा", en: "Topic breakdown" },
  mockSelfMarkPrompt: {
    ne: "तलका लेख्ने प्रश्नहरू नमुना उत्तरसँग दाँजेर आफैं अंक दिनुहोस्।",
    en: "Mark your written answers below against the official marking scheme.",
  },
  mockReviewPaper: { ne: "उत्तर र व्याख्या", en: "Answers & marking schemes" },
  mockSkipped: { ne: "उत्तर नलेखिएको", en: "Not answered" },

  // Report a mistake (H-01)
  reportMistake: { ne: "गल्ती रिपोर्ट गर्नुहोस्", en: "Report a mistake" },
  reportTitle: { ne: "के गल्ती भेट्टाउनुभयो?", en: "What's wrong?" },
  reasonWrongAnswer: { ne: "उत्तर गलत छ", en: "The answer is wrong" },
  reasonUnclear: { ne: "बुझ्न गाह्रो छ", en: "It's hard to understand" },
  reasonTypo: { ne: "टाइपको गल्ती", en: "There's a typo" },
  reasonBrokenMedia: { ne: "चित्र वा भिडियो देखिँदैन", en: "An image or video doesn't show" },
  reasonOther: { ne: "अरू केही", en: "Something else" },
  reportNote: { ne: "थप जानकारी (ऐच्छिक)", en: "More detail (optional)" },
  reportNoteHint: {
    ne: "आफ्नो नाम, फोन नम्बर वा अन्य व्यक्तिगत जानकारी नलेख्नुहोस्।",
    en: "Please don't include your name, phone number or other personal details.",
  },
  send: { ne: "पठाउनुहोस्", en: "Send" },
  cancel: { ne: "रद्द गर्नुहोस्", en: "Cancel" },
  reportThanks: {
    ne: "धन्यवाद! शिक्षकहरूले यो जाँच गरेर सच्याउनेछन्।",
    en: "Thank you! Our teachers will check this and fix it.",
  },
  reportFailed: { ne: "पठाउन सकिएन। फेरि प्रयास गर्नुहोस्।", en: "Couldn't send. Please try again." },

  // Me
  meTitle: { ne: "म", en: "Me" },
  language: { ne: "भाषा", en: "Language" },
  appearance: { ne: "रूप", en: "Appearance" },
  themeAuto: { ne: "स्वतः", en: "Auto" },
  themeLight: { ne: "उज्यालो", en: "Light" },
  themeDark: { ne: "अँध्यारो", en: "Dark" },
  profile: { ne: "प्रोफाइल", en: "Profile" },
  mySubjects: { ne: "मेरा विषय", en: "My subjects" },
  help: { ne: "सहायता", en: "Help" },
  privacy: { ne: "गोपनीयता", en: "Privacy" },
  privacyText: {
    ne: 'खाता नबनाई पढ्दा तपाईंको प्रगति यही फोनमा मात्र रहन्छ। खाता बनाए मात्र प्रगति हाम्रो सर्भरमा ब्याकअप हुन्छ, र "तपाईंको डाटा" बाट जुनसुकै बेला डाउनलोड वा मेटाउन सकिन्छ।',
    en: 'Without an account, your progress stays on this phone only. If you create an account, your progress is backed up to our servers, and you can download or delete it any time under "Your data".',
  },
  resetDevice: { ne: "यस फोनबाट सबै डाटा हटाउनुहोस्", en: "Clear all data on this phone" },
  resetConfirm: {
    ne: "तपाईंको प्रगति र प्रोफाइल यस फोनबाट हट्नेछ। पक्का हो?",
    en: "Your progress and profile will be removed from this phone. Are you sure?",
  },
  saved: { ne: "सुरक्षित गरियो", en: "Saved" },
  save: { ne: "सुरक्षित गर्नुहोस्", en: "Save" },

  // Help (H-02)
  helpTitle: { ne: "सहायता", en: "Help" },
  faq1q: { ne: "के यो नि:शुल्क हो?", en: "Is it free?" },
  faq1a: {
    ne: "हो। पाठ र अभ्यास नि:शुल्क छन् र सधैं नि:शुल्क रहनेछन्।",
    en: "Yes. Lessons and practice are free, and they will stay free.",
  },
  faq2q: { ne: "सामग्री कसले बनाउँछ?", en: "Who makes the lessons?" },
  faq2a: {
    ne: "अनुभवी शिक्षकहरूले लेख्छन् र अर्को शिक्षकले जाँच गरेपछि मात्र प्रकाशित हुन्छ।",
    en: "Experienced teachers write them, and every lesson is checked by a second teacher before it is published.",
  },
  faq3q: { ne: "गल्ती भेटें भने के गर्ने?", en: "What if I find a mistake?" },
  faq3a: {
    ne: "पाठ वा प्रश्नमुनि रहेको “गल्ती रिपोर्ट गर्नुहोस्” थिच्नुहोस्। हामी छिटो सच्याउँछौं।",
    en: "Tap “Report a mistake” under the lesson or question. We fix mistakes quickly.",
  },
  faq4q: { ne: "इन्टरनेट नभए पनि चल्छ?", en: "Does it work without internet?" },
  faq4a: {
    ne: "एक पटक खोलेका पृष्ठ फोनमै राखिन्छन्। विषयको पृष्ठबाट पूरा अध्याय सुरक्षित गरेर इन्टरनेट बिना पनि पढ्न सकिन्छ।",
    en: "Pages you have opened are kept on your phone. You can also save whole chapters from a subject page and read them without internet.",
  },

  // States
  offline: {
    ne: "तपाईं अफलाइन हुनुहुन्छ। पहिले खोलेका पृष्ठ मात्र देखिन्छन्।",
    en: "You're offline. Only pages you've opened before are available.",
  },
  offlineDownload: { ne: "अफलाइन सुरक्षित", en: "Save offline" },
  offlineDownloading: { ne: "डाउनलोड हुँदैछ...", en: "Downloading..." },
  offlineSavedSize: { ne: "अफलाइन · {kb} KB", en: "Offline · {kb} KB" },
  offlineDownloadFailed: {
    ne: "डाउनलोड हुन सकेन। फेरि प्रयास गर्नुहोस्।",
    en: "Could not download. Please try again.",
  },
  offlineRemove: { ne: "हटाउनुहोस्", en: "Remove" },
  offlineDownloadsTitle: { ne: "डाउनलोड गरिएका अध्याय", en: "Downloaded chapters" },
  offlineDownloadsEmpty: {
    ne: "अहिले कुनै अध्याय डाउनलोड गरिएको छैन। इन्टरनेट नभएको बेला पढ्न विषय पृष्ठबाट अध्याय सुरक्षित गर्नुहोस्।",
    en: "No chapters downloaded yet. Save any chapter from a subject page to read without internet.",
  },
  offlineDownloadsTotal: { ne: "{n} अध्याय · {kb} KB", en: "{n} chapters · {kb} KB" },
  offlineDownloadsTotal1: { ne: "{n} अध्याय · {kb} KB", en: "{n} chapter · {kb} KB" },
  yourData: { ne: "तपाईंको डाटा", en: "Your data" },
  yourDataText: {
    ne: "तपाईंको खातामा Neponix ले राखेका सबै कुराको प्रति डाउनलोड गर्नुहोस्, वा खाता नै मेटाउनुहोस्।",
    en: "Download a copy of everything Neponix keeps on your account, or delete the account.",
  },
  downloadMyData: { ne: "मेरो डाटा डाउनलोड गर्नुहोस्", en: "Download my data" },
  preparingDownload: { ne: "तयार हुँदैछ...", en: "Preparing..." },
  downloadFailed: {
    ne: "डाउनलोड गर्न सकिएन। इन्टरनेट जाँच गरेर फेरि प्रयास गर्नुहोस्।",
    en: "Couldn't download. Check your internet and try again.",
  },
  deleteAccount: { ne: "खाता मेटाउनुहोस्", en: "Delete my account" },
  deleteAccountText: {
    ne: "यसले तपाईंको खाता र हाम्रो सर्भरमा भएका सबै प्रगति (अभ्यासको इतिहास, पूरा भएका शीर्षक, कक्षा र अनुमति) सधैंका लागि मेटाउँछ। यो फिर्ता गर्न सकिँदैन।",
    en: "This permanently deletes your account and everything saved on our servers: practice history, finished topics, classes and consents. It can't be undone.",
  },
  deleteAccountPassword: { ne: "पुष्टि गर्न आफ्नो पासवर्ड लेख्नुहोस्", en: "Enter your password to confirm" },
  deleteAlsoDevice: {
    ne: "यो फोनमा सुरक्षित प्रगति पनि मेटाउनुहोस्",
    en: "Also clear progress saved on this phone",
  },
  deleteAccountConfirm: { ne: "सधैंका लागि मेटाउनुहोस्", en: "Delete permanently" },
  deletingAccount: { ne: "मेटाउँदैछ...", en: "Deleting..." },
  deleteWrongPassword: { ne: "पासवर्ड मिलेन।", en: "That password isn't right." },
  deleteFailed: {
    ne: "खाता मेटाउन सकिएन। इन्टरनेट जाँच गरेर फेरि प्रयास गर्नुहोस्।",
    en: "Couldn't delete the account. Check your internet and try again.",
  },
  accountDeleted: { ne: "तपाईंको खाता मेटाइयो।", en: "Your account has been deleted." },
  cloudSyncTitle: { ne: "क्लाउड ब्याकअप र सिंक", en: "Cloud backup & sync" },
  cloudSyncGuest: {
    ne: "तपाईंको प्रगति यही फोनमा सुरक्षित छ। खाता नबनाई सबै पाठ र अभ्यास प्रयोग गर्न सकिन्छ।",
    en: "Your progress is saved safely on this phone. You can use all lessons and practice without an account.",
  },
  cloudSyncSignedIn: { ne: "{name} को रूपमा साइन इन", en: "Signed in as {name}" },
  cloudSyncNow: { ne: "अहिले सिंक गर्नुहोस्", en: "Sync now" },
  cloudSyncing: { ne: "सिंक हुँदैछ...", en: "Syncing..." },
  cloudSyncDone: { ne: "प्रगति सिंक भयो।", en: "Progress synced." },
  cloudSyncFailed: {
    ne: "सिंक हुन सकेन। इन्टरनेट जाँच गरेर फेरि प्रयास गर्नुहोस्।",
    en: "Could not sync. Check your connection and try again.",
  },
  switchLearner: { ne: "साइन आउट / अर्को विद्यार्थी", en: "Sign out / switch learner" },
  switchLearnerConfirm: {
    ne: "साइन आउट गर्दा यो फोनको स्थानीय प्रगति सफा हुनेछ ताकि अर्को विद्यार्थीको अभ्यास नमिसाओस्। तपाईंको खाताको प्रगति क्लाउडमा सुरक्षित रहन्छ।",
    en: "Signing out clears local progress on this phone so another student's work stays separate. Your account progress remains safe in the cloud.",
  },
  accountTitle: { ne: "विद्यार्थी खाता", en: "Learner account" },
  signIn: { ne: "साइन इन", en: "Sign in" },
  createAccount: { ne: "खाता बनाउनुहोस्", en: "Create account" },
  signInOrCreate: { ne: "साइन इन वा खाता बनाउनुहोस्", en: "Sign in or create account" },
  fullName: { ne: "पूरा नाम", en: "Full name" },
  email: { ne: "इमेल", en: "Email" },
  password: { ne: "पासवर्ड", en: "Password" },
  passwordHint: { ne: "कम्तीमा १२ अक्षरको पासवर्ड राख्नुहोस्।", en: "Use at least 12 characters." },
  birthYear: { ne: "जन्म वर्ष (ई.सं.)", en: "Birth year (AD)" },
  birthYearWhy: {
    ne: "१६ वर्षमुनिका विद्यार्थीलाई अभिभावकको अनुमति चाहिन्छ। यो वर्ष पछि आफैँ बदल्न मिल्दैन।",
    en: "Learners under 16 need a parent or guardian to agree. You can't change this year yourself later.",
  },
  birthYearRequired: { ne: "आफ्नो जन्म वर्ष लेख्नुहोस्।", en: "Enter your birth year." },
  guardianConsentLabel: {
    ne: "म १६ वर्षमुनिको विद्यार्थीको अभिभावक हुँ र खाता सुरक्षित गर्न अनुमति दिन्छु।",
    en: "I am this under-16 learner's parent/guardian and consent to cloud progress backup.",
  },
  guardianConsentRequired: {
    ne: "१६ वर्षमुनिका विद्यार्थीका लागि अभिभावकको अनुमति आवश्यक छ।",
    en: "Parent or guardian consent is required for learners under 16.",
  },
  lastSyncedOn: { ne: "अन्तिम सिंक: {date}", en: "Last synced: {date}" },
  authFailed: {
    ne: "साइन इन वा खाता बनाउन सकिएन। विवरण जाँच गरेर फेरि प्रयास गर्नुहोस्।",
    en: "Could not sign in or create account. Check your details and try again.",
  },
  streakDays: { ne: "{n} दिनको निरन्तरता", en: "{n}-day streak" },
  streakDay1: { ne: "{n} दिनको निरन्तरता", en: "{n}-day streak" },
  todayQuestions: { ne: "आज {n} प्रश्न", en: "{n} questions today" },
  todayQuestion1: { ne: "आज {n} प्रश्न", en: "{n} question today" },
  recentSessions: { ne: "हालैका अभ्यास सत्र", en: "Recent sessions" },
  weekdaysShort: { ne: "आइ,सो,मं,बु,बि,शु,श", en: "S,M,T,W,T,F,S" },
  errorTitle: { ne: "केही गडबड भयो", en: "Something went wrong" },
  errorText: { ne: "इन्टरनेट जडान जाँच गरेर फेरि प्रयास गर्नुहोस्।", en: "Check your connection and try again." },
  retry: { ne: "फेरि प्रयास गर्नुहोस्", en: "Try again" },
  notFound: { ne: "यो पृष्ठ भेटिएन", en: "We couldn't find this page" },
  goHome: { ne: "गृहपृष्ठमा जानुहोस्", en: "Go to Home" },
  nothingYet: {
    ne: "अहिले कुनै पाठ्यक्रम उपलब्ध छैन। चाँडै फर्केर हेर्नुहोस्।",
    en: "No course is available yet. Please check back soon.",
  },
  // ── Site frame, navigation and public pages (D-067) ──────────────────────
  practiseByChapter: { ne: "अध्याय अनुसार अभ्यास", en: "Practise by chapter" },
  metaSubject: {
    ne: "{class} को {subject}: अध्याय, पाठ, हल गरिएका उदाहरण र अभ्यास प्रश्न, नि:शुल्क।",
    en: "{subject} for {class}: chapters, lessons, worked examples and practice questions, free.",
  },
  metaTopic: {
    ne: "{topic} ({subject}): पाठ, हल गरिएका उदाहरण र अभ्यास, नेपाली र अंग्रेजीमा।",
    en: "{topic} ({subject}): lesson, worked examples and practice, in Nepali and English.",
  },
  inThisChapter: { ne: "यो अध्यायमा", en: "In this chapter" },
  seeAll: { ne: "सबै हेर्नुहोस्", en: "See all" },
  breadcrumb: { ne: "तपाईं यहाँ हुनुहुन्छ", en: "You are here" },
  skipToContent: { ne: "मुख्य सामग्रीमा जानुहोस्", en: "Skip to main content" },
  mainNav: { ne: "मुख्य मेनु", en: "Main menu" },
  navExams: { ne: "मोडेल परीक्षा", en: "Mock exams" },
  navProgress: { ne: "प्रगति", en: "Progress" },
  navSearch: { ne: "खोज्नुहोस्", en: "Search" },
  switchLanguage: { ne: "भाषा बदल्नुहोस्", en: "Change language" },
  searchPlaceholder: { ne: "विषय, अध्याय वा शीर्षक खोज्नुहोस्", en: "Search subjects, chapters, topics" },
  searchTitle: { ne: "खोज", en: "Search" },
  searchHint: {
    ne: "विषय, अध्याय वा शीर्षकको नाम नेपाली वा अंग्रेजीमा लेख्नुहोस्।",
    en: "Type the name of a subject, chapter or topic, in Nepali or English.",
  },
  searchResultsFor: { ne: '"{q}" का लागि {n} नतिजा', en: '{n} results for "{q}"' },
  searchResultsFor1: { ne: '"{q}" का लागि १ नतिजा', en: '1 result for "{q}"' },
  searchNoResults: { ne: '"{q}" भेटिएन।', en: 'Nothing found for "{q}".' },
  searchNoResultsHint: {
    ne: "अर्को शब्द प्रयोग गर्नुहोस्, वा तल विषय हेर्नुहोस्।",
    en: "Try another word, or browse the subjects below.",
  },
  searchGroupSubjects: { ne: "विषय", en: "Subjects" },
  searchGroupChapters: { ne: "अध्याय", en: "Chapters" },
  searchGroupTopics: { ne: "शीर्षक", en: "Topics" },
  footerTagline: {
    ne: "नेपालका विद्यार्थीका लागि पाठ्यक्रम अनुसारको पढाइ, अभ्यास र परीक्षा तयारी। नि:शुल्क।",
    en: "Syllabus-based lessons, practice and exam preparation for students in Nepal. Free.",
  },
  footerLearn: { ne: "पढाइ", en: "Learn" },
  footerSupport: { ne: "सहयोग", en: "Support" },
  footerAbout: { ne: "Neponix बारे", en: "About Neponix" },
  footerPrivacy: { ne: "गोपनीयता", en: "Privacy" },
  footerMadeFor: { ne: "नेपालका विद्यार्थीका लागि बनाइएको", en: "Made for students in Nepal" },
  classPicker: { ne: "कक्षा", en: "Class" },

  landingEyebrow: {
    ne: "नि:शुल्क · नेपाली र अंग्रेजी · कम डाटामा चल्ने",
    en: "Free · Nepali & English · Light on data",
  },
  landingTitleA: { ne: "राम्रोसँग सिक्नुहोस्।", en: "Learn better." },
  landingTitleB: { ne: "अझ धेरै हासिल गर्नुहोस्।", en: "Achieve more." },
  landingSubjectsTitle: { ne: "विषयबाट सुरु गर्नुहोस्", en: "Start with a subject" },
  landingSubjectsIn: { ne: "{class} का विषयहरू", en: "Subjects in {class}" },
  landingTopicsCount: { ne: "{n} शीर्षक", en: "{n} topics" },
  homeEyebrow: { ne: "नेपालका सबै विद्यार्थीका लागि नि:शुल्क", en: "Free for every student in Nepal" },
  homeClassesSub: {
    ne: "पाठ र अभ्यास पाठ्यक्रम अनुसार, अध्याय अध्याय मिलाइएका।",
    en: "Lessons and practice arranged by your syllabus, chapter by chapter.",
  },
  homeSubjectMeta: { ne: "{chapters} अध्याय · {topics} शीर्षक", en: "{chapters} chapters · {topics} topics" },
  homeAllSubjectsIn: {
    ne: "{class}: विषय, अभ्यास र मोडेल परीक्षा",
    en: "Everything in {class}: subjects, practice and mock exams",
  },
  hubSyllabus: { ne: "पाठ्यक्रम {label}", en: "Syllabus {label}" },
  hubStats: {
    ne: "{subjects} विषय · {chapters} अध्याय · {topics} शीर्षक",
    en: "{subjects} subjects · {chapters} chapters · {topics} topics",
  },
  hubExamsStat: { ne: "{n} मोडेल पेपर", en: "{n} mock papers" },
  hubSetMine: { ne: "यो मेरो कक्षा बनाउनुहोस्", en: "Make this my class" },
  hubIsMine: { ne: "तपाईंको कक्षा", en: "Your class" },
  hubSections: { ne: "यस कक्षाका खण्ड", en: "Sections of this class" },
  hubSubjectsIntro: {
    ne: "हरेक विषयका अध्याय, पाठ, हल गरिएका उदाहरण र अभ्यास।",
    en: "Every subject's chapters, lessons, worked examples and practice.",
  },
  hubPracticeIntro: {
    ne: "प्रश्न भएका अध्याय। एक थिचाइमा अभ्यास सुरु गर्नुहोस्।",
    en: "Chapters with questions. Start practising in one tap.",
  },
  hubNoPractice: {
    ne: "यो कक्षाका अभ्यास प्रश्न छिट्टै आउँदैछन्।",
    en: "Practice questions for this class are coming soon.",
  },
  hubExamsIntro: {
    ne: "समय तोकिएका, बोर्डको ढाँचाका पेपर। बुझाएपछि मात्र उत्तर देखिन्छ।",
    en: "Timed papers in the board's format. Answers appear only after you submit.",
  },
  hubOpenClass: { ne: "{class} को पूरा पृष्ठ खोल्नुहोस्", en: "Open the full {class} page" },
  metaClass: {
    ne: "{class}: हरेक विषय, पाठ, अभ्यास प्रश्न र मोडेल परीक्षा एकै ठाउँमा, नि:शुल्क।",
    en: "{class}: every subject, lesson, practice question and mock exam in one place, free.",
  },
  // Classes and teachers' work (D-081).
  classesTitle: { ne: "मेरा कक्षा", en: "My classes" },
  classesSignIn: {
    ne: "शिक्षकले दिएको कोडले कक्षामा जोडिन खाता चाहिन्छ, ताकि शिक्षकले तपाईंको नाम चिनून्।",
    en: "To join your teacher's class with a code, you need an account, so your teacher knows it's you.",
  },
  classTeacher: { ne: "शिक्षक: {teacher}", en: "Teacher: {teacher}" },
  classNoWork: { ne: "अहिले कुनै काम दिइएको छैन।", en: "No work set yet." },
  classDue: { ne: "{date} सम्म", en: "Due {date}" },
  classOverdue: { ne: "म्याद नाघेको", en: "Overdue" },
  classJoinLabel: { ne: "कक्षाको कोड", en: "Class code" },
  classJoinHint: { ne: "शिक्षकले दिएको ६–८ अक्षरको कोड।", en: "The 6–8 letter code your teacher gave you." },
  classJoin: { ne: "कक्षामा जोडिनुहोस्", en: "Join class" },
  classJoinNotFound: {
    ne: "यो कोडको कुनै कक्षा भेटिएन। अक्षर जाँच्नुहोस्।",
    en: "No class has that code. Check the letters.",
  },
  classJoinSetup: {
    ne: "पहिले खाता सेटअप पूरा गर्नुहोस् (जन्म वर्ष, र १६ वर्षमुनि भए अभिभावकको सहमति)।",
    en: "Finish setting up your account first (birth year, and a guardian's consent if you are under 16).",
  },
  classJoinTooMany: {
    ne: "धेरै पटक प्रयास भयो। एक मिनेटपछि फेरि गर्नुहोस्।",
    en: "Too many tries. Wait a minute, then try again.",
  },
  classJoinFailed: {
    ne: "जोडिन सकिएन। इन्टरनेट जाँचेर फेरि प्रयास गर्नुहोस्।",
    en: "Couldn't join. Check your connection and try again.",
  },
  classLeave: { ne: "छोड्नुहोस्", en: "Leave" },
  classLeaveConfirm: { ne: "{name} कक्षा छोड्ने?", en: "Leave {name}?" },
  homeTeacherWork: { ne: "शिक्षकले दिएको काम", en: "From your teacher" },
  // Saved topics and chapters (D-080).
  bookmarkSave: { ne: "सुरक्षित गर्नुहोस्", en: "Save" },
  bookmarkSaved: { ne: "सुरक्षित गरिएको", en: "Saved" },
  saveLabel: { ne: "{title} सुरक्षित गर्नुहोस्", en: "Save {title}" },
  savedLabel: { ne: "{title} सुरक्षित गरिएको छ", en: "{title} is saved" },
  savedTitle: { ne: "सुरक्षित गरिएका", en: "Saved" },
  savedEmpty: {
    ne: "कुनै पाठ वा अध्यायमा “सुरक्षित गर्नुहोस्” थिच्नुहोस्, अनि यहीँ भेटिन्छ।",
    en: "Tap Save on a lesson or chapter to find it here later.",
  },
  savedTopic: { ne: "पाठ", en: "Lesson" },
  savedChapter: { ne: "अध्याय", en: "Chapter" },
  // Today's practice (D-078): one short daily set chosen for the learner.
  todayTitle: { ne: "आजको अभ्यास", en: "Today's practice" },
  todayLength: { ne: "करिब १० मिनेट", en: "About 10 minutes" },
  todayMistakes: { ne: "{n} प्रश्न फेरि प्रयास", en: "{n} questions to try again" },
  todayMistakes1: { ne: "{n} प्रश्न फेरि प्रयास", en: "{n} question to try again" },
  todayDue: { ne: "{n} शीर्षक दोहोर्याउने", en: "{n} topics to revise" },
  todayDue1: { ne: "{n} शीर्षक दोहोर्याउने", en: "{n} topic to revise" },
  todayCurrent: { ne: "अहिले पढ्दै गरेको", en: "What you're learning now" },
  todayStart: { ne: "सुरु गर्नुहोस्", en: "Start" },
  todayDoneTitle: { ne: "आजको अभ्यास सकियो", en: "Today's practice is done" },
  todayDoneText: {
    ne: "भोलि नयाँ प्रश्न आउँछन्। अझै गर्न चाहनुहुन्छ भने तल छान्नुहोस्।",
    en: "A new set comes tomorrow. Want more? Pick something below.",
  },
  todayEmpty: {
    ne: "अहिले अभ्यास गर्ने प्रश्न छैनन्। पहिले एउटा पाठ पढ्नुहोस्, अनि फेरि आउनुहोस्।",
    en: "There's nothing to practise yet. Read a lesson first, then come back.",
  },
  backToHome: { ne: "गृहमा फर्कनुहोस्", en: "Back to home" },
  // Document files (D-076): notes, papers and solutions as PDFs.
  docType_notes: { ne: "नोट्स", en: "Notes" },
  docType_formula_sheet: { ne: "सूत्र पाना", en: "Formula sheet" },
  docType_model_paper: { ne: "मोडेल प्रश्नपत्र", en: "Model question paper" },
  docType_past_paper: { ne: "विगतको प्रश्नपत्र", en: "Past exam paper" },
  docType_solutions: { ne: "समाधान", en: "Solutions" },
  docType_worksheet: { ne: "अभ्यास पाना", en: "Worksheet" },
  docType_syllabus: { ne: "पाठ्यक्रम", en: "Syllabus" },
  docType_other: { ne: "फाइल", en: "File" },
  docLang_ne: { ne: "नेपालीमा", en: "In Nepali" },
  docLang_en: { ne: "अंग्रेजीमा", en: "In English" },
  docLang_both: { ne: "नेपाली र अंग्रेजीमा", en: "In Nepali and English" },
  docPages: { ne: "{n} पृष्ठ", en: "{n} pages" },
  docPages1: { ne: "{n} पृष्ठ", en: "{n} page" },
  docSizeMb: { ne: "{n} MB", en: "{n} MB" },
  docSizeKb: { ne: "{n} KB", en: "{n} KB" },
  docOpen: { ne: "खोल्नुहोस्", en: "Open" },
  docDownload: { ne: "डाउनलोड", en: "Download" },
  docOpenLabel: { ne: "{title} खोल्नुहोस् (PDF, {size})", en: "Open {title} (PDF, {size})" },
  docDownloadLabel: { ne: "{title} डाउनलोड गर्नुहोस् (PDF, {size})", en: "Download {title} (PDF, {size})" },
  filesTitle: { ne: "फाइलहरू", en: "Files" },
  chapterFilesIntro: {
    ne: "नोट्स, प्रश्नपत्र र समाधान PDF मा। डाउनलोड गर्नुअघि नै साइज देखिन्छ।",
    en: "Notes, papers and solutions as PDFs. The size is shown before you download.",
  },
  chapterFiles: { ne: "{n} फाइल", en: "{n} files" },
  chapterFiles1: { ne: "{n} फाइल", en: "{n} file" },
  subjectFilesTitle: { ne: "पूरै विषयका फाइल", en: "Files for the whole subject" },
  hubFilesIntro: {
    ne: "पाठ्यक्रम, मोडेल प्रश्नपत्र र विषयभरिका अन्य फाइल। अध्यायका फाइल अध्यायकै पृष्ठमा छन्।",
    en: "Syllabus, model papers and other files for whole subjects. Chapter files are on each chapter's page.",
  },
  // Chapter page (D-075): everything for one chapter in one place.
  chapterTopics: { ne: "{n} शीर्षक", en: "{n} topics" },
  chapterTopics1: { ne: "{n} शीर्षक", en: "{n} topic" },
  chapterNotes: { ne: "{n} नोट", en: "{n} key-point notes" },
  chapterNotes1: { ne: "{n} नोट", en: "{n} key-point note" },
  chapterExamples: { ne: "{n} हल गरिएका उदाहरण", en: "{n} worked examples" },
  chapterExamples1: { ne: "{n} हल गरिएको उदाहरण", en: "{n} worked example" },
  chapterSections: { ne: "यस अध्यायका खण्ड", en: "Sections of this chapter" },
  chapterTopicsTitle: { ne: "शीर्षकहरू", en: "Topics" },
  chapterNotesTitle: { ne: "मुख्य कुराहरू", en: "Key points" },
  chapterNotesIntro: {
    ne: "यस अध्यायका सबै मुख्य कुराहरू एउटै पानामा। परीक्षाअघि पढ्नुहोस् वा छापेर राख्नुहोस्।",
    en: "Every key point in this chapter on one sheet. Read it before a test, or print it.",
  },
  printSheet: { ne: "पाना छाप्नुहोस् / PDF", en: "Print or save as PDF" },
  chapterExamplesTitle: { ne: "हल गरिएका उदाहरणहरू", en: "Worked examples" },
  chapterExamplesIntro: {
    ne: "परीक्षकले अपेक्षा गरेजस्तै हल गरिएका। समाधान खोल्नुअघि आफैँ प्रयास गर्नुहोस्।",
    en: "Solved the way examiners expect. Try each one before you open the solution.",
  },
  chapterPracticeIntro: {
    ne: "यस अध्यायका सबै शीर्षकका प्रश्न। हरेक उत्तर तुरुन्तै जाँचिन्छ र व्याख्या देखिन्छ।",
    en: "Questions from every topic in this chapter. Each answer is checked at once and explained.",
  },
  chapterPastPaper: { ne: "{n} प्रश्न विगतका परीक्षामा सोधिएका", en: "{n} asked in past exams" },
  chapterPastPaper1: { ne: "{n} प्रश्न विगतको परीक्षामा सोधिएको", en: "{n} asked in a past exam" },
  chapterStart: { ne: "अध्याय सुरु गर्नुहोस्", en: "Start the chapter" },
  chapterContinue: { ne: "जारी राख्नुहोस्: {topic}", en: "Continue: {topic}" },
  chapterAllDone: {
    ne: "सबै शीर्षक पूरा भए। अब अभ्यासले पक्का गर्नुहोस्।",
    en: "All topics done. Now make it stick with practice.",
  },
  backToChapter: { ne: "अध्यायमा फर्कनुहोस्", en: "Back to chapter" },
  chapterOpen: { ne: "यस अध्यायमा भएका सबै", en: "Everything in this chapter" },
  chapterOverview: { ne: "अध्यायको पूरा पृष्ठ", en: "Whole chapter page" },
  chapterInSubject: { ne: "{subject} को अध्याय", en: "A chapter of {subject}" },
  metaChapter: {
    ne: "{chapter} ({subject}): मुख्य कुराहरू, हल गरिएका उदाहरण र अभ्यास प्रश्न, नेपाली र अंग्रेजीमा नि:शुल्क।",
    en: "{chapter} ({subject}): key points, worked examples and practice questions, free in Nepali and English.",
  },
  homeLearnEyebrow: { ne: "पढ्नुहोस्", en: "Learn" },
  homeLearnTitle: { ne: "तपाईंको पाठ्यक्रम अनुसारका पाठ", en: "Lessons that follow your syllabus" },
  homeLearnB1: {
    ne: "पाठ्यक्रमकै क्रममा, अध्याय अध्याय मिलाइएको",
    en: "Arranged chapter by chapter, as in your syllabus",
  },
  homeLearnB2: { ne: "चरणबद्ध रूपमा हल गरिएका उदाहरण", en: "Worked examples, solved step by step" },
  homeLearnB3: { ne: "हरेक पाठ नेपाली वा अंग्रेजीमा पढ्नुहोस्", en: "Read every lesson in Nepali or English" },
  homePracticeEyebrow: { ne: "अभ्यास गर्नुहोस्", en: "Practise" },
  homePracticeTitle: { ne: "के गलत भयो, तुरुन्तै थाहा पाउनुहोस्", en: "Know at once what you got wrong" },
  homePracticeB1: { ne: "हरेक उत्तर तुरुन्तै जाँचिन्छ", en: "Every answer is checked instantly" },
  homePracticeB2: { ne: "गलत विकल्प किन गलत हो, त्यो पनि हेर्नुहोस्", en: "See why a wrong option is wrong" },
  homePracticeB3: { ne: "लेख्ने प्रश्नमा अंक दिने तरिकासहित", en: "Written questions come with the marking scheme" },
  homeReviseEyebrow: { ne: "दोहोर्याउनुहोस्", en: "Revise" },
  homeReviseTitle: { ne: "कमजोर ठाउँमा फेरि फर्कनुहोस्", en: "Come back to what's weak" },
  homeReviseB1: { ne: "गल्ती भएका प्रश्न फेरि प्रयासका लागि राखिन्छन्", en: "Mistakes are kept for another try" },
  homeReviseB2: {
    ne: "शीर्षक दोहोर्याउने समय भएपछि फेरि आउँछन्",
    en: "Topics come back when it's time to revise them",
  },
  homeReviseB3: { ne: "शीर्षक अनुसार आफ्नो प्रगति हेर्नुहोस्", en: "See your progress topic by topic" },
  homeExamEyebrow: { ne: "परीक्षाको तयारी", en: "Exam preparation" },
  homeExamTitle: { ne: "वास्तविक परीक्षा जस्तै अभ्यास गर्नुहोस्", en: "Practise like it's the real exam" },
  homeExamText: {
    ne: "बोर्डकै ढाँचाका समय तोकिएका मोडेल पेपर। बुझाउनुअघि उत्तर देखिँदैन; बुझाएपछि शीर्षक अनुसारको अंक र अनुमानित ग्रेड हेर्नुहोस्।",
    en: "Timed mock papers in the board's format. Answers stay hidden until you submit; then you see marks by topic and an estimated grade.",
  },
  homeExamCount: { ne: "{n} मोडेल पेपर तयार", en: "{n} mock papers ready" },
  homeExamCta: { ne: "मोडेल परीक्षा हेर्नुहोस्", en: "Open mock exams" },
  homeFreeTitle: { ne: "सधैं नि:शुल्क", en: "Free, always" },
  homeFreeText: {
    ne: "पाठ र अभ्यासमा कुनै शुल्क लाग्दैन, र लाग्ने छैन।",
    en: "Lessons and practice cost nothing, and they will stay free.",
  },
  homeLangTitle: { ne: "दुई भाषा", en: "Two languages" },
  homeLangText: {
    ne: "हरेक स्क्रिन नेपाली वा अंग्रेजीमा, जुनसुकै बेला बदल्न सकिने।",
    en: "Every screen in Nepali or English, switch any time.",
  },
  homeDataTitle: { ne: "कम डाटा", en: "Light on data" },
  homeDataText: {
    ne: "सामान्य एन्ड्रोइड फोन र ढिलो इन्टरनेटका लागि बनाइएको।",
    en: "Built for ordinary Android phones and slow connections.",
  },
  homeOfflineTitle: { ne: "इन्टरनेट बिना पनि", en: "Works offline" },
  homeOfflineText: {
    ne: "अध्याय सुरक्षित गर्नुहोस् र इन्टरनेट बिना पढ्नुहोस्।",
    en: "Save a chapter and read it without internet.",
  },
  homeFaqTitle: { ne: "विद्यार्थीले सोध्ने प्रश्न", en: "Questions students ask" },
  faqAccountQ: { ne: "खाता बनाउनै पर्छ?", en: "Do I need an account?" },
  faqAccountA: {
    ne: "पर्दैन। खाता बिना नै पाठ पढ्न र अभ्यास गर्न सकिन्छ। खाताले प्रगतिलाई अर्को फोनमा पनि प्रयोग गर्न ब्याकअप मात्र गर्छ।",
    en: "No. You can read lessons and practise without one. An account only backs up your progress so you can use it on another phone.",
  },
  faqClassesQ: { ne: "कुन कुन कक्षा समेटिएका छन्?", en: "Which classes are covered?" },
  faqClassesA: {
    ne: "SEE (कक्षा १०), कक्षा ११ र कक्षा १२। शिक्षकले लेखेर अर्को शिक्षकले जाँचेपछि नयाँ पाठ थपिँदै जान्छन्।",
    en: "SEE (Class 10), Class 11 and Class 12. New lessons are added as teachers write them and a second teacher checks them.",
  },
  landingShowcaseSub: {
    ne: "यी वास्तविक Neponix का स्क्रिनहरू हुन्, जस्ताको तस्तै।",
    en: "These are real Neponix screens, exactly as students see them.",
  },
  showcaseLessonAlt: {
    ne: "स्क्रिन: सूत्रसहितको भेन चित्रको पाठ",
    en: "Screenshot: a Venn diagrams lesson with its formulas",
  },
  showcasePracticeAlt: {
    ne: "स्क्रिन: गलत उत्तरमा किन मिलेन भन्ने व्याख्या र सही उत्तर",
    en: "Screenshot: practice feedback explaining why an answer is wrong, with the right one marked",
  },
  showcaseHomeAlt: {
    ne: "स्क्रिन: अर्को पाठ, पुनरावृत्ति र गल्तीहरू देखाउने गृहपृष्ठ",
    en: "Screenshot: the learner's home with the next lesson, revision and mistakes",
  },
  landingStep: { ne: "चरण {n}", en: "Step {n}" },
  searchShortcut: { ne: "खोज्न / थिच्नुहोस्", en: "Press / to search" },
  footerClasses: { ne: "कक्षा", en: "Classes" },
  footerLanguage: { ne: "भाषा", en: "Language" },
  landingSub: {
    ne: "SEE र कक्षा ११–१२ का पाठ, हल गरिएका उदाहरण, तुरुन्तै जाँचिने अभ्यास र मोडेल परीक्षा, एकै ठाउँमा।",
    en: "Lessons, worked examples, instantly checked practice and mock exams for SEE and Classes 11–12, all in one place.",
  },
  landingStart: { ne: "पढ्न सुरु गर्नुहोस्", en: "Start learning" },
  landingBrowse: { ne: "विषयहरू हेर्नुहोस्", en: "Browse subjects" },
  landingNoAccount: {
    ne: "खाता चाहिँदैन। सिधै पढ्न सक्नुहुन्छ।",
    en: "No account needed. Start reading right away.",
  },
  landingClassesTitle: { ne: "आफ्नो कक्षा छान्नुहोस्", en: "Choose your class" },
  landingSubjectsCount: { ne: "{n} विषय", en: "{n} subjects" },
  landingSubjectsCount1: { ne: "१ विषय", en: "1 subject" },
  landingHowTitle: { ne: "Neponix ले कसरी मद्दत गर्छ", en: "How Neponix helps you" },
  landingLearnTitle: { ne: "बुझेर पढ्नुहोस्", en: "Understand the lesson" },
  landingLearnText: {
    ne: "पाठ्यक्रम अनुसारका छोटा पाठ र चरणबद्ध हल गरिएका उदाहरण।",
    en: "Short, syllabus-based lessons with step-by-step worked examples.",
  },
  landingPracticeTitle: { ne: "अभ्यास गर्नुहोस्", en: "Practise with feedback" },
  landingPracticeText: {
    ne: "हरेक उत्तर तुरुन्तै जाँचिन्छ, र गलत भए किन गलत भयो भनेर बुझाइन्छ।",
    en: "Every answer is checked at once, with an explanation when it's wrong.",
  },
  landingReviseTitle: { ne: "कमजोर ठाउँ दोहोर्याउनुहोस्", en: "Revise what's weak" },
  landingReviseText: {
    ne: "गल्ती भएका प्रश्न र कमजोर शीर्षक सही समयमा फेरि अभ्यासका लागि आउँछन्।",
    en: "Mistakes and weak topics come back for practice at the right time.",
  },
  landingMockTitle: { ne: "परीक्षाको तयारी गर्नुहोस्", en: "Prepare for the exam" },
  landingMockText: {
    ne: "SEE ढाँचाका समय तोकिएका मोडेल परीक्षा, र कुन शीर्षकमा कति अंक आयो भन्ने विवरण।",
    en: "Timed mock exams in the SEE format, with marks broken down by topic.",
  },
  landingNepalTitle: { ne: "नेपालका विद्यार्थीका लागि बनाइएको", en: "Built for students in Nepal" },
  landingNepalFree: { ne: "मुख्य पढाइ सधैं नि:शुल्क", en: "Core learning is always free" },
  landingNepalLang: { ne: "हरेक पाठ नेपाली वा अंग्रेजीमा", en: "Every lesson in Nepali or English" },
  landingNepalData: {
    ne: "सामान्य एन्ड्रोइड फोन र कम डाटामा चल्छ",
    en: "Works on ordinary Android phones and little data",
  },
  landingNepalOffline: {
    ne: "डाउनलोड गरेका अध्याय इन्टरनेट बिना पनि पढ्न मिल्छ",
    en: "Downloaded chapters open without internet",
  },
  landingCtaTitle: { ne: "आजै पहिलो पाठ सुरु गर्नुहोस्", en: "Start your first lesson today" },
  landingCtaText: {
    ne: "भाषा र विषय छान्नुहोस्। एक मिनेट पनि लाग्दैन।",
    en: "Pick your language and subjects. It takes less than a minute.",
  },

  examsTitle: { ne: "मोडेल परीक्षा", en: "Mock exams" },
  examsIntro: {
    ne: "वास्तविक परीक्षा जस्तै समय तोकेर अभ्यास गर्नुहोस्। उत्तर बुझाएपछि मात्र अंक र सही उत्तर देखिन्छ।",
    en: "Practise under real exam timing. Marks and answers appear only after you submit.",
  },
  examsEmpty: {
    ne: "यो कक्षाका लागि मोडेल परीक्षा छिट्टै आउँदैछ।",
    en: "Mock exams for this class are coming soon.",
  },
  examsPracticeLink: { ne: "अभ्यासबाट पनि मोडेल परीक्षा खोल्न सकिन्छ", en: "Mock exams" },

  aboutTitle: { ne: "Neponix बारे", en: "About Neponix" },
  aboutLead: {
    ne: "Neponix नेपालका विद्यार्थीका लागि बनाइएको सिकाइ प्लेटफर्म हो। हाम्रो लक्ष्य: जुनसुकै ठाउँ र आर्थिक अवस्थाका विद्यार्थीले पनि राम्रो पढाइ पाऊन्।",
    en: "Neponix is a learning platform built for students in Nepal. Our goal: good learning for every student, wherever they live and whatever their family can afford.",
  },
  aboutHowTitle: { ne: "हामी कसरी काम गर्छौं", en: "How we work" },
  aboutHow1: {
    ne: "पाठ र प्रश्न राष्ट्रिय पाठ्यक्रम अनुसार तयार गरिन्छन्।",
    en: "Lessons and questions follow the national curriculum.",
  },
  aboutHow2: {
    ne: "हरेक पाठ र प्रश्न प्रकाशित हुनुअघि लेखकबाहेक अर्को शिक्षकले जाँच्छन्।",
    en: "Every lesson and question is checked by a second teacher before it is published.",
  },
  aboutHow3: {
    ne: "गल्ती भेटिए जुनसुकै पाठबाट रिपोर्ट गर्न सकिन्छ, र हामी त्यही संस्करण सच्याउँछौं।",
    en: "Anyone can report a mistake from any lesson, and we fix that exact version.",
  },
  aboutHow4: {
    ne: "मुख्य पढाइ नि:शुल्क छ, र रहनेछ।",
    en: "Core learning is free, and will stay free.",
  },

  privacyTitle: { ne: "गोपनीयता", en: "Privacy" },
  privacyLead: {
    ne: "हामी तपाईंको जानकारी कसरी राख्छौं, सरल भाषामा।",
    en: "How we handle your information, in plain language.",
  },
  privacyDeviceTitle: { ne: "खाता बिना", en: "Without an account" },
  privacyDeviceText: {
    ne: 'भाषा, विषय, पूरा गरेका शीर्षक र अभ्यासको इतिहास तपाईंकै फोनमा मात्र रहन्छ। हामीलाई केही पठाइँदैन। "म" पृष्ठबाट जुनसुकै बेला मेटाउन सकिन्छ।',
    en: "Your language, subjects, finished topics and practice history stay on your phone only. Nothing is sent to us. You can clear it any time from the Me page.",
  },
  privacyAccountTitle: { ne: "खाता बनाएमा", en: "With an account" },
  privacyAccountText: {
    ne: "नाम, इमेल, जन्म वर्ष र प्रगति अर्को फोनमा पनि काम गरोस् भनेर हाम्रो सर्भरमा राखिन्छ। १६ वर्षमुनिका विद्यार्थीको प्रगति अभिभावकको अनुमति पछि मात्र राखिन्छ।",
    en: "Your name, email, birth year and progress are kept on our servers so they work on another phone too. For learners under 16, progress is saved only after a parent or guardian agrees.",
  },
  privacyControlTitle: { ne: "तपाईंको नियन्त्रण", en: "You stay in control" },
  privacyControlText: {
    ne: '"म" → "तपाईंको डाटा" बाट आफ्नो सबै डाटा डाउनलोड गर्न वा खाता मेटाउन सकिन्छ। मेटाइएको खाता ब्याकअपबाट १४ दिनभित्र हट्छ।',
    en: "From Me → Your data you can download everything we hold or delete your account. A deleted account leaves our backups within 14 days.",
  },
  privacyTeachersTitle: { ne: "शिक्षक र कक्षा", en: "Teachers and classes" },
  privacyTeachersText: {
    ne: "कक्षामा जोडिनुभयो भने तपाईंको शिक्षकले नाम र अभ्यासको सारांश मात्र देख्नुहुन्छ, इमेल वा जन्म वर्ष देख्नुहुन्न।",
    en: "If you join a class, your teacher sees only your name and a summary of your practice, never your email or birth year.",
  },
  privacyNoSale: {
    ne: "हामी तपाईंको जानकारी बेच्दैनौं, र विज्ञापनका लागि प्रयोग गर्दैनौं।",
    en: "We never sell your information or use it for advertising.",
  },
} satisfies Record<string, Record<Locale, string>>;

export type StringKey = keyof typeof STRINGS;

const NEPALI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

/** Numbers follow the interface language: ५ in Nepali, 5 in English. */
export const formatNumber = (n: number, locale: Locale): string =>
  locale === "ne" ? String(n).replace(/\d/g, (d) => NEPALI_DIGITS[Number(d)] ?? d) : String(n);

export function translate(
  locale: Locale,
  key: StringKey,
  vars: Record<string, string | number> = {},
): string {
  let text: string = STRINGS[key][locale];
  for (const [name, value] of Object.entries(vars)) {
    text = text.replaceAll(`{${name}}`, typeof value === "number" ? formatNumber(value, locale) : value);
  }
  return text;
}

/** Translator bound to the learner's language. */
export function useT() {
  const { locale } = usePrefs();
  const t = (key: StringKey, vars?: Record<string, string | number>) => translate(locale, key, vars);
  return { t, locale, n: (value: number) => formatNumber(value, locale) };
}

/** Title in the learner's language, falling back to the other one. */
export const titleOf = (node: { titleNe: string; titleEn: string }, locale: Locale) =>
  locale === "ne" ? node.titleNe || node.titleEn : node.titleEn || node.titleNe;
/** The same title in the other language, shown smaller so subject terms appear in both (L-03). */
export const otherTitleOf = (node: { titleNe: string; titleEn: string }, locale: Locale) =>
  locale === "ne" ? node.titleEn : node.titleNe;

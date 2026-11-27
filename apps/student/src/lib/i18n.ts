import type { Locale } from "@elearning/contracts";
import { usePrefs } from "./prefs.js";

/**
 * Every interface string in Nepali and English (product rule: one choice applies everywhere).
 * TypeScript checks that both languages have every key.
 */
const STRINGS = {
  appName: { ne: "SEE तयारी", en: "SEE Prep" },
  tagline: { ne: "पाठ्यक्रम अनुसारको सजिलो पढाइ, नि:शुल्क", en: "Clear, syllabus-based learning, free" },

  navHome: { ne: "गृह", en: "Home" },
  navSubjects: { ne: "विषय", en: "Subjects" },
  navMe: { ne: "म", en: "Me" },
  back: { ne: "पछाडि", en: "Back" },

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
    ne: "अहिले तपाईंको प्रगति र प्रोफाइल यही फोनमा मात्र सुरक्षित छ। हामीले कुनै व्यक्तिगत जानकारी लिएका छैनौं। खाता बनाएर अर्को फोनमा पनि प्रगति राख्ने सुविधा पछि आउनेछ।",
    en: "For now, your progress and profile are saved on this phone only. We have not collected any personal information. Accounts that keep your progress across phones are coming later.",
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
    ne: "एक पटक खोलेका पृष्ठ केही समय राखिन्छन्। पूरा अध्याय डाउनलोड गरेर अफलाइन पढ्ने सुविधा चाँडै आउँदैछ।",
    en: "Pages you have opened are kept for a while. Downloading whole chapters to study offline is coming soon.",
  },

  // States
  offline: {
    ne: "तपाईं अफलाइन हुनुहुन्छ। पहिले खोलेका पृष्ठ मात्र देखिन्छन्।",
    en: "You're offline. Only pages you've opened before are available.",
  },
  errorTitle: { ne: "केही गडबड भयो", en: "Something went wrong" },
  errorText: { ne: "इन्टरनेट जडान जाँच गरेर फेरि प्रयास गर्नुहोस्।", en: "Check your connection and try again." },
  retry: { ne: "फेरि प्रयास गर्नुहोस्", en: "Try again" },
  notFound: { ne: "यो पृष्ठ भेटिएन", en: "We couldn't find this page" },
  goHome: { ne: "गृहपृष्ठमा जानुहोस्", en: "Go to Home" },
  nothingYet: {
    ne: "अहिले कुनै पाठ्यक्रम उपलब्ध छैन। चाँडै फर्केर हेर्नुहोस्।",
    en: "No course is available yet. Please check back soon.",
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

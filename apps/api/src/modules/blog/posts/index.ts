import type { BlogPostSource } from "../authoring.js";
import { post as allModelPapers } from "./all-subjects-model-papers-see-neb-nepal.js";
import { post as science } from "./class-10-science-revision-guide.js";
import { post as seeNotesGuide } from "./class-10-see-all-subjects-notes-guide.js";
import { post as neb11NotesGuide } from "./class-11-neb-all-subjects-notes-guide.js";
import { post as streams } from "./class-11-science-vs-management.js";
import { post as neb12NotesGuide } from "./class-12-neb-all-subjects-notes-guide.js";
import { post as aPlus } from "./how-to-get-a-plus-in-see.js";
import { post as boardExams } from "./how-to-study-for-board-exams.js";
import { post as entranceGuide } from "./ioe-cee-cmat-loksewa-entrance-guide.js";
import { post as neb11ImpQs } from "./neb-class-11-all-subjects-important-questions.js";
import { post as neb12ImpQs } from "./neb-class-12-all-subjects-important-questions.js";
import { post as neb12MgmtImpQs } from "./neb-class-12-management-most-important-questions.js";
import { post as nebModels } from "./neb-class-12-model-questions-guide.js";
import { post as nebPhysicsChem } from "./neb-class-12-physics-chemistry-notes-guide.js";
import { post as neb12SciImpQs } from "./neb-class-12-science-most-important-questions.js";
import { post as seeImpQs } from "./see-class-10-all-subjects-important-questions.js";
import { post as maths } from "./see-compulsory-maths-revision-guide.js";
import { post as english } from "./see-english-writing-tips.js";
import { post as seeMathsSciImpQs } from "./see-maths-science-most-important-questions.js";
import { post as examCalendar } from "./see-neb-exam-routine-and-bs-calendar-guide.js";
import { post as gpaGuide } from "./see-neb-gpa-calculation-guide.js";
import { post as studyPlan } from "./see-preparation-study-plan.js";

/** Every published post (D-162, D-166). A post appears on the site once it is listed here. */
export const POSTS: readonly BlogPostSource[] = [
  allModelPapers,
  seeNotesGuide,
  neb11NotesGuide,
  neb12NotesGuide,
  seeImpQs,
  neb11ImpQs,
  neb12ImpQs,
  seeMathsSciImpQs,
  neb12SciImpQs,
  neb12MgmtImpQs,
  gpaGuide,
  nebPhysicsChem,
  entranceGuide,
  examCalendar,
  studyPlan,
  aPlus,
  maths,
  science,
  english,
  nebModels,
  streams,
  boardExams,
];

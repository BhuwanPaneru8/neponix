import type { BlogPostSource } from "../authoring.js";
import { post as science } from "./class-10-science-revision-guide.js";
import { post as streams } from "./class-11-science-vs-management.js";
import { post as aPlus } from "./how-to-get-a-plus-in-see.js";
import { post as boardExams } from "./how-to-study-for-board-exams.js";
import { post as nebModels } from "./neb-class-12-model-questions-guide.js";
import { post as maths } from "./see-compulsory-maths-revision-guide.js";
import { post as english } from "./see-english-writing-tips.js";
import { post as studyPlan } from "./see-preparation-study-plan.js";

/** Every published post (D-162). A post appears on the site once it is listed here. */
export const POSTS: readonly BlogPostSource[] = [
  studyPlan,
  aPlus,
  maths,
  science,
  english,
  nebModels,
  streams,
  boardExams,
];

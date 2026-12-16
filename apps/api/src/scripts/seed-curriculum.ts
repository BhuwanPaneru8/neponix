import { loadConfig } from "../config/env.js";
import { createDatabase } from "../db/client.js";
import { createAcademicsService } from "../modules/academics/service.js";
import { createAssessmentService } from "../modules/assessment/service.js";
import { createContentService } from "../modules/content/service.js";
import { createIdentityService } from "../modules/identity/service.js";
import { seedBachelorCareerTrack } from "./curriculum/bachelor-career-topics.js";
import {
  cleanupSeedStaffInProduction,
  createSeedStats,
  getDevStaff,
  loadExistingItemTitles,
} from "./curriculum/helpers.js";
import { seedNebClass11 } from "./curriculum/neb-class11.js";
import { seedNebClass12 } from "./curriculum/neb-class12.js";
import { seedNeb11Wave5Topics, seedNeb12Wave5Topics } from "./curriculum/neb-deep-wave5.js";
import { ensureNebClass11Syllabus, ensureNebClass12Syllabus } from "./curriculum/neb-syllabus.js";
import { seedNeb11Wave6Topics, seedNeb12Wave6Topics } from "./curriculum/neb-wave6-complete.js";
import { seedNeb11BusinessTopics } from "./curriculum/neb11-business-topics.js";
import { seedNeb11CoreTopics } from "./curriculum/neb11-core-topics.js";
import { seedNeb11RemainingTopics } from "./curriculum/neb11-remaining-topics.js";
import { seedNeb11SocialTopics } from "./curriculum/neb11-social-topics.js";
import { seedNeb12BusinessTopics } from "./curriculum/neb12-business-topics.js";
import { seedNeb12CoreTopics } from "./curriculum/neb12-core-topics.js";
import { seedNeb12RemainingTopics } from "./curriculum/neb12-remaining-topics.js";
import { seedNeb12SocialTopics } from "./curriculum/neb12-social-topics.js";
import {
  seedNebWave11ExtraMocks,
  seedNebWave12LanguageMocks,
  seedOpenMocks,
  seedWave10ExtraMocks,
  seedWave13ExtraMocks,
  seedWave14ExtraMocks,
  seedWave15ExtraMocks,
  seedWave16ExtraMocks,
  seedWave17ExtraMocks,
  seedWave18ExtraMocks,
  seedWave19ExtraMocks,
  seedWave20ExtraMocks,
  seedWave21ExtraMocks,
  seedWave22ExtraMocks,
  seedWave23ExtraMocks,
} from "./curriculum/open-mocks.js";
import { seedOpenLearningTracks } from "./curriculum/open-tracks-topics.js";
import { seedPrimaryBasicTrack } from "./curriculum/primary-basic-topics.js";
import { seedSeeAccountComplete } from "./curriculum/see-account-complete.js";
import { seedSeeAccountEcon } from "./curriculum/see-account-econ.js";
import { seedSeeCompAccTopics } from "./curriculum/see-comp-acc-topics.js";
import { seedSeeComputer } from "./curriculum/see-computer.js";
import { seedSeeEnglishComplete } from "./curriculum/see-english-complete.js";
import { seedSeeHpePopTopics } from "./curriculum/see-hpe-pop-topics.js";
import { seedSeeLanguagesSocial } from "./curriculum/see-languages-social.js";
import { seedSeeMaths } from "./curriculum/see-maths.js";
import { seedSeeMathsTopics } from "./curriculum/see-maths-topics.js";
import { seedNeb11Mocks, seedNebMocks, seedSeeMocks } from "./curriculum/see-mocks.js";
import { seedSeeNepaliComplete } from "./curriculum/see-nepali-complete.js";
import { seedSeeOptMaths } from "./curriculum/see-opt-maths.js";
import { seedSeeOptMathTopics } from "./curriculum/see-optmath-topics.js";
import { seedSeeRemainingTopics } from "./curriculum/see-remaining-topics.js";
import { seedSeeScience } from "./curriculum/see-science.js";
import { seedSeeScienceTopics } from "./curriculum/see-science-topics.js";
import { ensureSeeSyllabus } from "./curriculum/see-syllabus.js";
import { seedNeb11Wave10Topics, seedNeb12Wave10Topics } from "./curriculum/wave10-milestone.js";
import {
  seedNeb11Wave11Topics,
  seedNeb12Wave11Topics,
  seedOpenWave11Topics,
} from "./curriculum/wave11-nepal-depth.js";
import {
  seedNeb11Wave12Topics,
  seedNeb12Wave12Topics,
  seedPrimaryWave12Topics,
} from "./curriculum/wave12-core-depth.js";
import {
  seedBachelorWave13Topics,
  seedNeb11Wave13Topics,
  seedNeb12Wave13Topics,
  seedProgWave13Topics,
  seedSeeWave13Topics,
} from "./curriculum/wave13-depth-and-mocks.js";
import {
  seedNeb11Wave14Topics,
  seedNeb12Wave14Topics,
  seedOpenWave14Topics,
  seedPrimaryWave14Topics,
} from "./curriculum/wave14-complete-coverage.js";
import {
  seedNeb11Wave15Topics,
  seedNeb12Wave15Topics,
  seedOpenWave15Topics,
} from "./curriculum/wave15-stem-and-writing.js";
import {
  seedBachelorWave16Topics,
  seedFoundationsWave16Topics,
  seedOpenIqWave16Topics,
  seedSeeWave16Topics,
} from "./curriculum/wave16-see-iq-csit.js";
import {
  seedBachelorWave17Topics,
  seedNeb11Wave17Topics,
  seedNeb12Wave17Topics,
  seedPrimaryWave17Topics,
  seedProgWave17Topics,
} from "./curriculum/wave17-milestone-500.js";
import {
  seedBachelorWave18Topics,
  seedEnglishWave18Topics,
  seedNeb11Wave18Topics,
  seedNeb12Wave18Topics,
} from "./curriculum/wave18-management-languages.js";
import {
  seedNeb11Wave19Topics,
  seedNeb12Wave19Topics,
  seedPrimaryWave19Topics,
  seedProgWave19Topics,
  seedSeeWave19Topics,
} from "./curriculum/wave19-languages-web-mocks.js";
import {
  seedEnglishWave20Topics,
  seedEntranceWave20Topics,
  seedNeb11Wave20Topics,
  seedNeb12Wave20Topics,
  seedProgWave20Topics,
  seedSeeWave20Topics,
} from "./curriculum/wave20-milestone-550.js";
import {
  seedNeb11Wave21Topics,
  seedNeb12Wave21Topics,
  seedSeeWave21Topics,
} from "./curriculum/wave21-stem-depth-50mocks.js";
import {
  seedBachelorWave22Topics,
  seedNeb12Wave22Topics,
  seedSeeWave22Topics,
} from "./curriculum/wave22-board-depth-55mocks.js";
import {
  seedBachelorWave23Topics,
  seedEntranceWave23Topics,
  seedFoundationsWave23Topics,
  seedNeb12Wave23Topics,
  seedSeeWave23Topics,
} from "./curriculum/wave23-launch-600.js";
import { seedWave24SeeQuestionBank } from "./curriculum/wave24-see-question-bank.js";
import { seedWave25EntranceQuestionBank } from "./curriculum/wave25-entrance-question-bank.js";
import { seedWave26NebQuestionBank } from "./curriculum/wave26-neb-question-bank.js";
import { seedWave27SeeElectivesQuestionBank } from "./curriculum/wave27-see-electives-question-bank.js";
import { seedWave28EntranceDeepBank } from "./curriculum/wave28-entrance-deep-bank.js";
import { seedWave29NebDeepBank } from "./curriculum/wave29-neb-deep-bank.js";
import { seedWave30SeeCoreDeepBank } from "./curriculum/wave30-see-core-deep-bank.js";
import { seedWave31EntranceMasteryBank } from "./curriculum/wave31-entrance-mastery-bank.js";
import { seedWave32CapstoneBank } from "./curriculum/wave32-master-capstone-bank.js";
import { seedWave33MediumHardCoreBank } from "./curriculum/wave33-medium-hard-core-bank.js";
import { seedWave34EntranceHardBank } from "./curriculum/wave34-entrance-hard-bank.js";
import { seedWave35NebStemHardBank } from "./curriculum/wave35-neb-stem-hard-bank.js";
import { seedWave36FullMocks } from "./curriculum/wave36-full-mocks.js";
import { seedWave37NebMgmtBioCsBank } from "./curriculum/wave37-neb-management-bio-cs-bank.js";
import { seedWave37SeeNebFullMocks } from "./curriculum/wave37-see-neb-full-mocks.js";
import { seedWave38HumEntranceMocks } from "./curriculum/wave38-humanities-entrance-mocks.js";
import { seedWave38SeeNebHumMgmtBank } from "./curriculum/wave38-see-neb-humanities-mgmt-bank.js";
import { seedWave39EntranceSet2Bank } from "./curriculum/wave39-entrance-set2-bank.js";
import { seedWave39EntranceSet2Mocks } from "./curriculum/wave39-entrance-set2-mocks.js";
import { seedWave40BoardSet2Mocks } from "./curriculum/wave40-board-set2-mocks.js";
import { seedWave40SeeNebDeep100Bank } from "./curriculum/wave40-see-neb-deep-100-bank.js";
import { seedWave41Milestone100Mocks } from "./curriculum/wave41-milestone-100-mocks.js";
import { seedWave41Milestone1000Bank } from "./curriculum/wave41-milestone-1000-bank.js";
import { seedWave42PlatformCompletionBank } from "./curriculum/wave42-platform-completion-bank.js";
import { seedWave42PlatformCompletionMocks } from "./curriculum/wave42-platform-completion-mocks.js";
import { seedWrittenBankNeb11 } from "./curriculum/written-bank-neb11.js";
import { seedWrittenBankNeb11Mgmt } from "./curriculum/written-bank-neb11-mgmt.js";
import { seedWrittenBankNeb11Stem } from "./curriculum/written-bank-neb11-stem.js";
import { seedWrittenBankNeb12 } from "./curriculum/written-bank-neb12.js";
import { seedWrittenBankNeb12Mgmt } from "./curriculum/written-bank-neb12-mgmt.js";
import { seedWrittenBankNeb12Stem } from "./curriculum/written-bank-neb12-stem.js";
import { seedWrittenBankSee } from "./curriculum/written-bank-see.js";
import { seedWrittenBankSeeHum } from "./curriculum/written-bank-see-hum.js";
import { seedWrittenBankSeeStem } from "./curriculum/written-bank-see-stem.js";

/**
 * Seeds all 3 official Nepal secondary programs (SEE Grade 10, NEB Class 11, NEB Class 12) along
 * with recreated bilingual lessons, formula sheets, worked examples, interactive practice items,
 * and timed board/SEE mock papers.
 *
 * Safe to run repeatedly (100% idempotent). Refuses to run when `NODE_ENV=production` unless
 * `ALLOW_PROD_SEED=1` is explicitly provided (in which case synthetic seed staff accounts are stripped
 * of roles/credentials and suspended in `finally`).
 */
const config = loadConfig();
if (config.NODE_ENV === "production" && process.env.ALLOW_PROD_SEED !== "1") {
  console.error(
    "seed-curriculum refuses to run with NODE_ENV=production (set ALLOW_PROD_SEED=1 to override)",
  );
  process.exit(1);
}

const db = createDatabase(config.DATABASE_URL);
const identity = createIdentityService(db);
const academics = createAcademicsService(db);
const content = createContentService(db, {
  resolveNodeCodes: academics.resolveNodeCodes,
  usersByIds: identity.usersByIds,
});
const assessment = createAssessmentService(db, { academics, content });

try {
  const stats = createSeedStats();
  const people = await getDevStaff(db);
  const existingTitles = await loadExistingItemTitles(db);

  // 1. SEE Grade 10 (9 subjects + 4 mocks)
  const seeSyllabus = await ensureSeeSyllabus(academics, people.admin, stats);
  const maths = await seedSeeMaths(content, people, seeSyllabus.nodes, stats, existingTitles);
  await seedSeeMathsTopics(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  const science = await seedSeeScience(content, people, seeSyllabus.nodes, stats, existingTitles);
  await seedSeeScienceTopics(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  const optMaths = await seedSeeOptMaths(content, people, seeSyllabus.nodes, stats, existingTitles);
  await seedSeeOptMathTopics(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  const computer = await seedSeeComputer(content, people, seeSyllabus.nodes, stats, existingTitles);
  await seedSeeAccountEcon(content, people, seeSyllabus.nodes, stats, existingTitles);
  await seedSeeCompAccTopics(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  await seedSeeLanguagesSocial(content, people, seeSyllabus.nodes, stats, existingTitles);
  await seedSeeRemainingTopics(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  await seedSeeAccountComplete(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  await seedSeeEnglishComplete(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  await seedSeeNepaliComplete(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  await seedSeeHpePopTopics(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  await seedSeeWave13Topics(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  await seedSeeWave16Topics(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  await seedSeeWave19Topics(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  await seedSeeWave20Topics(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  await seedSeeWave21Topics(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  await seedSeeWave22Topics(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  await seedSeeWave23Topics(
    academics,
    content,
    people,
    seeSyllabus.curriculumId,
    seeSyllabus.nodes,
    stats,
    existingTitles,
  );
  await seedSeeMocks(
    academics,
    assessment,
    people,
    seeSyllabus.programId,
    seeSyllabus.nodes,
    maths.mockItemIds,
    science.mockItemIds,
    optMaths.mockItemIds,
    computer.mockItemIds,
    stats,
    existingTitles,
  );

  // 2. NEB Class 11 (9 subjects + 2 practice mocks)
  const class11 = await ensureNebClass11Syllabus(academics, people.admin, stats);
  const neb11 = await seedNebClass11(content, people, class11.nodes, stats, existingTitles);
  await seedNeb11CoreTopics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11RemainingTopics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11Wave5Topics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11Wave6Topics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11Wave10Topics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11Wave11Topics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11Wave12Topics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11Wave13Topics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11Wave14Topics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11Wave15Topics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11Wave17Topics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11Wave18Topics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11Wave19Topics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11Wave20Topics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11Wave21Topics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11BusinessTopics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11SocialTopics(
    academics,
    content,
    people,
    class11.curriculumId,
    class11.nodes,
    stats,
    existingTitles,
  );
  await seedNeb11Mocks(
    academics,
    assessment,
    people,
    class11.programId,
    class11.nodes,
    neb11.physicsMock,
    neb11.mathsMock,
    stats,
    existingTitles,
  );

  // 3. NEB Class 12 (9 subjects + 4 board mocks)
  const class12 = await ensureNebClass12Syllabus(academics, people.admin, stats);
  const neb12 = await seedNebClass12(content, people, class12.nodes, stats, existingTitles);
  await seedNeb12CoreTopics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12RemainingTopics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave5Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave6Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave10Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave11Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave12Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave13Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave14Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave15Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave17Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave18Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave19Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave20Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave21Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave22Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12Wave23Topics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12BusinessTopics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNeb12SocialTopics(
    academics,
    content,
    people,
    class12.curriculumId,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedNebMocks(
    academics,
    assessment,
    people,
    class12.programId,
    class12.nodes,
    neb12.physicsMock,
    neb12.chemistryMock,
    neb12.mathsMock,
    neb12.computerMock,
    stats,
    existingTitles,
  );

  // 4. Universal Open Learning & Basic School Tracks (Grades 1–5, Grades 6–9/BLE, English, Programming, Entrance/Loksewa & Life Skills + Bachelor/Career)
  const primaryTrack = await seedPrimaryBasicTrack(academics, content, people, stats, existingTitles);
  await seedPrimaryWave12Topics(
    academics,
    content,
    people,
    primaryTrack.curriculumId,
    primaryTrack.nodes,
    stats,
    existingTitles,
  );
  await seedPrimaryWave14Topics(
    academics,
    content,
    people,
    primaryTrack.curriculumId,
    primaryTrack.nodes,
    stats,
    existingTitles,
  );
  await seedPrimaryWave17Topics(
    academics,
    content,
    people,
    primaryTrack.curriculumId,
    primaryTrack.nodes,
    stats,
    existingTitles,
  );
  await seedPrimaryWave19Topics(
    academics,
    content,
    people,
    primaryTrack.curriculumId,
    primaryTrack.nodes,
    stats,
    existingTitles,
  );
  const openSyllabi = await seedOpenLearningTracks(academics, content, people, stats, existingTitles);
  await seedOpenWave11Topics(academics, content, people, openSyllabi, stats, existingTitles);
  await seedProgWave13Topics(
    academics,
    content,
    people,
    openSyllabi.programming.curriculumId,
    openSyllabi.programming.nodes,
    stats,
    existingTitles,
  );
  await seedOpenWave14Topics(academics, content, people, openSyllabi, stats, existingTitles);
  await seedOpenWave15Topics(academics, content, people, openSyllabi, stats, existingTitles);
  await seedFoundationsWave16Topics(
    academics,
    content,
    people,
    openSyllabi.foundations.curriculumId,
    openSyllabi.foundations.nodes,
    stats,
    existingTitles,
  );
  await seedOpenIqWave16Topics(
    academics,
    content,
    people,
    openSyllabi.entrance.curriculumId,
    openSyllabi.entrance.nodes,
    stats,
    existingTitles,
  );
  await seedEntranceWave20Topics(
    academics,
    content,
    people,
    openSyllabi.entrance.curriculumId,
    openSyllabi.entrance.nodes,
    stats,
    existingTitles,
  );
  await seedFoundationsWave23Topics(
    academics,
    content,
    people,
    openSyllabi.foundations.curriculumId,
    openSyllabi.foundations.nodes,
    stats,
    existingTitles,
  );
  await seedEntranceWave23Topics(
    academics,
    content,
    people,
    openSyllabi.entrance.curriculumId,
    openSyllabi.entrance.nodes,
    stats,
    existingTitles,
  );
  await seedProgWave17Topics(
    academics,
    content,
    people,
    openSyllabi.programming.curriculumId,
    openSyllabi.programming.nodes,
    stats,
    existingTitles,
  );
  await seedProgWave19Topics(
    academics,
    content,
    people,
    openSyllabi.programming.curriculumId,
    openSyllabi.programming.nodes,
    stats,
    existingTitles,
  );
  await seedProgWave20Topics(
    academics,
    content,
    people,
    openSyllabi.programming.curriculumId,
    openSyllabi.programming.nodes,
    stats,
    existingTitles,
  );
  await seedEnglishWave18Topics(
    academics,
    content,
    people,
    openSyllabi.english.curriculumId,
    openSyllabi.english.nodes,
    stats,
    existingTitles,
  );
  await seedEnglishWave20Topics(
    academics,
    content,
    people,
    openSyllabi.english.curriculumId,
    openSyllabi.english.nodes,
    stats,
    existingTitles,
  );
  await seedWave24SeeQuestionBank(content, people, seeSyllabus.nodes, stats, existingTitles);
  await seedWave27SeeElectivesQuestionBank(content, people, seeSyllabus.nodes, stats, existingTitles);
  await seedWave30SeeCoreDeepBank(content, people, seeSyllabus.nodes, stats, existingTitles);
  await seedWave26NebQuestionBank(content, people, class11.nodes, class12.nodes, stats, existingTitles);
  await seedWave29NebDeepBank(content, people, class11.nodes, class12.nodes, stats, existingTitles);
  await seedWave25EntranceQuestionBank(content, people, openSyllabi.entrance.nodes, stats, existingTitles);
  await seedWave28EntranceDeepBank(content, people, openSyllabi.entrance.nodes, stats, existingTitles);
  await seedWave31EntranceMasteryBank(content, people, openSyllabi.entrance.nodes, stats, existingTitles);
  await seedWave32CapstoneBank(
    content,
    people,
    seeSyllabus.nodes,
    class11.nodes,
    class12.nodes,
    openSyllabi.entrance.nodes,
    stats,
    existingTitles,
  );
  await seedWave33MediumHardCoreBank(
    content,
    people,
    seeSyllabus.nodes,
    class11.nodes,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedWave34EntranceHardBank(content, people, openSyllabi.entrance.nodes, stats, existingTitles);
  await seedWave35NebStemHardBank(content, people, class11.nodes, class12.nodes, stats, existingTitles);
  await seedWave37NebMgmtBioCsBank(content, people, class11.nodes, class12.nodes, stats, existingTitles);
  await seedWave38SeeNebHumMgmtBank(
    content,
    people,
    seeSyllabus.nodes,
    class11.nodes,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedWave39EntranceSet2Bank(content, people, openSyllabi.entrance.nodes, stats, existingTitles);
  await seedWave40SeeNebDeep100Bank(
    content,
    people,
    seeSyllabus.nodes,
    class11.nodes,
    class12.nodes,
    stats,
    existingTitles,
  );
  await seedWave41Milestone1000Bank(
    content,
    people,
    seeSyllabus.nodes,
    class11.nodes,
    class12.nodes,
    openSyllabi.entrance.nodes,
    stats,
    existingTitles,
  );
  await seedOpenMocks(academics, assessment, people, openSyllabi, stats, existingTitles);
  const bachelorTrack = await seedBachelorCareerTrack(academics, content, people, stats, existingTitles);
  await seedBachelorWave13Topics(
    academics,
    content,
    people,
    bachelorTrack.curriculumId,
    bachelorTrack.nodes,
    stats,
    existingTitles,
  );
  await seedBachelorWave16Topics(
    academics,
    content,
    people,
    bachelorTrack.curriculumId,
    bachelorTrack.nodes,
    stats,
    existingTitles,
  );
  await seedBachelorWave17Topics(
    academics,
    content,
    people,
    bachelorTrack.curriculumId,
    bachelorTrack.nodes,
    stats,
    existingTitles,
  );
  await seedBachelorWave18Topics(
    academics,
    content,
    people,
    bachelorTrack.curriculumId,
    bachelorTrack.nodes,
    stats,
    existingTitles,
  );
  await seedBachelorWave22Topics(
    academics,
    content,
    people,
    bachelorTrack.curriculumId,
    bachelorTrack.nodes,
    stats,
    existingTitles,
  );
  await seedBachelorWave23Topics(
    academics,
    content,
    people,
    bachelorTrack.curriculumId,
    bachelorTrack.nodes,
    stats,
    existingTitles,
  );
  await seedWave42PlatformCompletionBank(
    content,
    people,
    seeSyllabus.nodes,
    primaryTrack.nodes,
    openSyllabi.foundations.nodes,
    openSyllabi.english.nodes,
    openSyllabi.programming.nodes,
    bachelorTrack.nodes,
    stats,
    existingTitles,
  );
  await seedWave10ExtraMocks(
    academics,
    assessment,
    people,
    primaryTrack,
    bachelorTrack,
    seeSyllabus,
    stats,
    existingTitles,
  );
  await seedNebWave11ExtraMocks(academics, assessment, people, class11, class12, stats, existingTitles);
  await seedNebWave12LanguageMocks(academics, assessment, people, class11, class12, stats, existingTitles);
  await seedWave13ExtraMocks(academics, assessment, people, seeSyllabus, class11, stats, existingTitles);
  await seedWave14ExtraMocks(academics, assessment, people, class11, openSyllabi, stats, existingTitles);
  await seedWave15ExtraMocks(academics, assessment, people, class11, class12, stats, existingTitles);
  await seedWave16ExtraMocks(academics, assessment, people, seeSyllabus, openSyllabi, stats, existingTitles);
  await seedWave17ExtraMocks(academics, assessment, people, primaryTrack, openSyllabi, stats, existingTitles);
  await seedWave18ExtraMocks(academics, assessment, people, class11, class12, stats, existingTitles);
  await seedWave19ExtraMocks(
    academics,
    assessment,
    people,
    seeSyllabus,
    bachelorTrack,
    openSyllabi,
    stats,
    existingTitles,
  );
  await seedWave20ExtraMocks(
    academics,
    assessment,
    people,
    class11,
    class12,
    primaryTrack,
    bachelorTrack,
    openSyllabi,
    stats,
    existingTitles,
  );
  await seedWave21ExtraMocks(academics, assessment, people, class11, openSyllabi, stats, existingTitles);
  await seedWave22ExtraMocks(academics, assessment, people, seeSyllabus, class12, stats, existingTitles);
  await seedWave23ExtraMocks(
    academics,
    assessment,
    people,
    seeSyllabus,
    class12,
    openSyllabi,
    stats,
    existingTitles,
  );
  await seedWave36FullMocks(
    academics,
    assessment,
    people,
    class11,
    class12,
    openSyllabi,
    stats,
    existingTitles,
  );
  await seedWave37SeeNebFullMocks(
    academics,
    assessment,
    people,
    seeSyllabus,
    class11,
    class12,
    stats,
    existingTitles,
  );
  await seedWave38HumEntranceMocks(
    academics,
    assessment,
    people,
    seeSyllabus,
    class11,
    class12,
    openSyllabi,
    stats,
    existingTitles,
  );
  await seedWave39EntranceSet2Mocks(academics, assessment, people, openSyllabi, stats, existingTitles);
  await seedWave40BoardSet2Mocks(
    academics,
    assessment,
    people,
    seeSyllabus,
    class11,
    class12,
    openSyllabi,
    stats,
    existingTitles,
  );
  await seedWave41Milestone100Mocks(
    academics,
    assessment,
    people,
    seeSyllabus,
    class11,
    class12,
    openSyllabi,
    stats,
    existingTitles,
  );
  await seedWave42PlatformCompletionMocks(
    academics,
    assessment,
    people,
    seeSyllabus,
    primaryTrack,
    openSyllabi,
    bachelorTrack,
    stats,
    existingTitles,
  );
  await seedWrittenBankSee(content, people, seeSyllabus.nodes, stats, existingTitles);
  await seedWrittenBankSeeStem(content, people, seeSyllabus.nodes, stats, existingTitles);
  await seedWrittenBankSeeHum(content, people, seeSyllabus.nodes, stats, existingTitles);
  await seedWrittenBankNeb11(content, people, class11.nodes, stats, existingTitles);
  await seedWrittenBankNeb11Stem(content, people, class11.nodes, stats, existingTitles);
  await seedWrittenBankNeb11Mgmt(content, people, class11.nodes, stats, existingTitles);
  await seedWrittenBankNeb12(content, people, class12.nodes, stats, existingTitles);
  await seedWrittenBankNeb12Stem(content, people, class12.nodes, stats, existingTitles);
  await seedWrittenBankNeb12Mgmt(content, people, class12.nodes, stats, existingTitles);

  console.log(
    `Nepal Learning Hub (SEE 10, NEB 11/12 & Open Learning Tracks) ready — nodes (+${stats.nodesCreated} created, ${stats.nodesExisting} existing), items (+${stats.itemsCreated} published, ${stats.itemsUpdated} updated, ${stats.itemsSkipped} existing), mocks (+${stats.mocksCreated} published, ${stats.mocksSkipped} existing)`,
  );
} finally {
  if (config.NODE_ENV === "production") {
    await cleanupSeedStaffInProduction(db);
  }
  await db.close();
}

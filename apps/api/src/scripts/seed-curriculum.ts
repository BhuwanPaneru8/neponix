import { loadConfig } from "../config/env.js";
import { createDatabase } from "../db/client.js";
import { createAcademicsService } from "../modules/academics/service.js";
import { createAssessmentService } from "../modules/assessment/service.js";
import { createContentService } from "../modules/content/service.js";
import { createIdentityService } from "../modules/identity/service.js";
import { seedBachelorCareerTrack } from "./curriculum/bachelor-career-topics.js";
import { createSeedStats, getDevStaff, loadExistingItemTitles } from "./curriculum/helpers.js";
import { seedNebClass11 } from "./curriculum/neb-class11.js";
import { seedNebClass12 } from "./curriculum/neb-class12.js";
import { seedNeb11Wave5Topics, seedNeb12Wave5Topics } from "./curriculum/neb-deep-wave5.js";
import { ensureNebClass11Syllabus, ensureNebClass12Syllabus } from "./curriculum/neb-syllabus.js";
import { seedNeb11CoreTopics } from "./curriculum/neb11-core-topics.js";
import { seedNeb11RemainingTopics } from "./curriculum/neb11-remaining-topics.js";
import { seedNeb12CoreTopics } from "./curriculum/neb12-core-topics.js";
import { seedNeb12RemainingTopics } from "./curriculum/neb12-remaining-topics.js";
import { seedOpenLearningTracks } from "./curriculum/open-tracks-topics.js";
import { seedSeeAccountEcon } from "./curriculum/see-account-econ.js";
import { seedSeeCompAccTopics } from "./curriculum/see-comp-acc-topics.js";
import { seedSeeComputer } from "./curriculum/see-computer.js";
import { seedSeeLanguagesSocial } from "./curriculum/see-languages-social.js";
import { seedSeeMaths } from "./curriculum/see-maths.js";
import { seedSeeMathsTopics } from "./curriculum/see-maths-topics.js";
import { seedNeb11Mocks, seedNebMocks, seedSeeMocks } from "./curriculum/see-mocks.js";
import { seedSeeOptMaths } from "./curriculum/see-opt-maths.js";
import { seedSeeOptMathTopics } from "./curriculum/see-optmath-topics.js";
import { seedSeeRemainingTopics } from "./curriculum/see-remaining-topics.js";
import { seedSeeScience } from "./curriculum/see-science.js";
import { seedSeeScienceTopics } from "./curriculum/see-science-topics.js";
import { ensureSeeSyllabus } from "./curriculum/see-syllabus.js";

/**
 * Seeds all 3 official Nepal secondary programs (SEE Grade 10, NEB Class 11, NEB Class 12) along
 * with recreated bilingual lessons, formula sheets, worked examples, interactive practice items,
 * and timed board/SEE mock papers.
 *
 * Safe to run repeatedly (100% idempotent). Refuses to run when `NODE_ENV=production`.
 */
const config = loadConfig();
if (config.NODE_ENV === "production") {
  console.error("seed-curriculum refuses to run with NODE_ENV=production");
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

  // 4. Universal Open Learning Tracks (Grades 6–9/BLE, English, Programming, Entrance/Loksewa & Life Skills + Bachelor/Career)
  await seedOpenLearningTracks(academics, content, people, stats, existingTitles);
  await seedBachelorCareerTrack(academics, content, people, stats, existingTitles);

  console.log(
    `Nepal Learning Hub (SEE 10, NEB 11/12 & Open Learning Tracks) ready — nodes (+${stats.nodesCreated} created, ${stats.nodesExisting} existing), items (+${stats.itemsCreated} published, ${stats.itemsSkipped} existing), mocks (+${stats.mocksCreated} published, ${stats.mocksSkipped} existing)`,
  );
} finally {
  await db.close();
}

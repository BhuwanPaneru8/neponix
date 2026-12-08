import type { CatalogProgram, Outline } from "@elearning/contracts";
import { subjectPath } from "@elearning/contracts/paths";
import { programInfo, programLabel, shortName } from "@elearning/contracts/programs";

/**
 * `/llms.txt` (llmstxt.org, D-137): what Neponix is and where its main pages are, in plain
 * Markdown, so AI assistants and answer engines describe and link the site correctly.
 */
export function llmsTxt(
  siteUrl: string,
  programs: readonly CatalogProgram[],
  outlines: ReadonlyMap<string, Outline>,
): string {
  const base = siteUrl.replace(/\/+$/, "");
  const lines = [
    "# Neponix",
    "",
    "> Free study website for students in Nepal: chapter-wise notes, model papers with solutions, practice questions and timed mock tests for Class 10 (SEE), Class 11 and Class 12 (NEB), following the CDC syllabus. Notes are written and checked by Neponix; lessons are in Nepali and English.",
    "",
    "Everything is free to read without an account. Each class has its own page; each subject lists its chapters, and each chapter its topics and PDF notes.",
    "",
    "## Main pages",
    "",
    `- [Model papers with solutions](${base}/model-papers): board-style model question papers by class and subject`,
    `- [Practice tests](${base}/tests): chapter-wise practice and tests students build`,
    `- [Mock tests](${base}/exams): timed papers on the board's pattern`,
    `- [Help](${base}/help): common questions`,
    "",
  ];
  const sorted = [...programs].sort((a, b) => Number(programInfo(b).main) - Number(programInfo(a).main));
  for (const program of sorted) {
    const subjects = (outlines.get(program.curriculumId)?.subjects ?? []).filter(
      (s) => s.children.length > 0 || s.counts.resources > 0,
    );
    if (subjects.length === 0) continue;
    lines.push(`## ${programLabel(program)}`, "");
    lines.push(
      `- [${programInfo(program).name}: all subjects](${base}/classes/${encodeURIComponent(program.code)})`,
    );
    for (const s of subjects)
      lines.push(`- [${shortName(s.titleEn || s.titleNe)}](${base}${subjectPath(s)})`);
    lines.push("");
  }
  return lines.join("\n");
}

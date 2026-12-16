import "../lib/strings/load-pages.js";
import "katex/dist/katex.min.css";
import "./paper-generator.css";
import type {
  DifficultyBand,
  GeneratePaperResponse,
  Locale,
  OutlineNode,
  PaperDifficultyMix,
  PaperQuestion,
  PaperSectionSpec,
  PaperTier,
} from "@elearning/contracts";
import { BlocksView, InlinesView } from "@elearning/renderer";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  Plus,
  Printer,
  RefreshCw,
  Shuffle,
  Trash2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Breadcrumbs, Skeleton } from "../components/ui.js";
import { api } from "../lib/api.js";
import { pick } from "../lib/content.js";
import { useAllOutlines } from "../lib/data.js";
import { titleOf, useT } from "../lib/i18n.js";
import { mainClassesFirst, programInfo, shortName } from "../lib/programs.js";
import { usePageMeta } from "../lib/title.js";

type PaperLanguage = "en" | "ne" | "both";
type PrintMode = "paper" | "key" | "both";

interface ExamHeaderMeta {
  schoolName: string;
  schoolAddress: string;
  examTitle: string;
  className: string;
  subjectName: string;
  timeAllowed: string;
  fullMarks: string;
  passMarks: string;
  examDate: string;
  setLabel: string;
  instructions: string;
}

const STORAGE_KEY = "neponix:paper-generator:school";

const BANDS: readonly DifficultyBand[] = ["easy", "medium", "hard"];

const PRESETS: Record<
  "see" | "neb" | "unit" | "mcq" | "written",
  { time: string; sections: PaperSectionSpec[] }
> = {
  see: {
    time: "3 Hours",
    sections: [
      {
        id: "grp-a",
        title: "Group 'A' — Very Short Answer Questions",
        instruction: "Attempt all questions.",
        tier: "very_short",
        count: 10,
        marksPerQuestion: 1,
      },
      {
        id: "grp-b",
        title: "Group 'B' — Short Answer Questions",
        instruction: "Attempt all questions.",
        tier: "short",
        count: 9,
        marksPerQuestion: 4,
      },
      {
        id: "grp-c",
        title: "Group 'C' — Long Answer Questions",
        instruction: "Attempt all questions.",
        tier: "long",
        count: 3,
        marksPerQuestion: 8,
      },
      {
        id: "grp-d",
        title: "Group 'D' — Multiple Choice Questions",
        instruction: "Choose the correct alternative.",
        tier: "mcq",
        count: 5,
        marksPerQuestion: 1,
      },
    ],
  },
  neb: {
    time: "3 Hours",
    sections: [
      {
        id: "grp-a",
        title: "Group 'A' — Multiple Choice Questions",
        instruction: "Circle or write the correct option.",
        tier: "mcq",
        count: 11,
        marksPerQuestion: 1,
      },
      {
        id: "grp-b",
        title: "Group 'B' — Short Answer Questions",
        instruction: "Attempt all questions.",
        tier: "short",
        count: 8,
        marksPerQuestion: 5,
      },
      {
        id: "grp-c",
        title: "Group 'C' — Long Answer Questions",
        instruction: "Attempt all questions.",
        tier: "long",
        count: 3,
        marksPerQuestion: 8,
      },
    ],
  },
  unit: {
    time: "1 Hour",
    sections: [
      {
        id: "grp-a",
        title: "Group 'A' — Multiple Choice Questions",
        tier: "mcq",
        count: 5,
        marksPerQuestion: 1,
      },
      {
        id: "grp-b",
        title: "Group 'B' — Very Short Questions",
        tier: "very_short",
        count: 4,
        marksPerQuestion: 1,
      },
      {
        id: "grp-c",
        title: "Group 'C' — Short Answer Questions",
        tier: "short",
        count: 4,
        marksPerQuestion: 4,
      },
    ],
  },
  mcq: {
    time: "45 Minutes",
    sections: [
      {
        id: "grp-a",
        title: "Objective Examination — Multiple Choice Questions",
        instruction: "Each question carries 1 mark. Choose the best alternative.",
        tier: "mcq",
        count: 30,
        marksPerQuestion: 1,
      },
    ],
  },
  written: {
    time: "2 Hours",
    sections: [
      {
        id: "grp-a",
        title: "Group 'A' — Very Short Questions",
        tier: "very_short",
        count: 10,
        marksPerQuestion: 1,
      },
      {
        id: "grp-b",
        title: "Group 'B' — Short Answer Questions",
        tier: "short",
        count: 6,
        marksPerQuestion: 4,
      },
      {
        id: "grp-c",
        title: "Group 'C' — Long Answer Questions",
        tier: "long",
        count: 2,
        marksPerQuestion: 8,
      },
    ],
  },
};

function chaptersOf(subject: OutlineNode): OutlineNode[] {
  return subject.children.length > 0 ? subject.children : [subject];
}

function loadSavedSchool(): { schoolName: string; schoolAddress: string; examTitle: string } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ExamHeaderMeta>;
      return {
        schoolName: parsed.schoolName || "Shree Nepal Secondary School",
        schoolAddress: parsed.schoolAddress || "Kathmandu, Nepal",
        examTitle: parsed.examTitle || "First Terminal Examination — 2083",
      };
    }
  } catch {
    // Ignore storage errors.
  }
  return {
    schoolName: "Shree Nepal Secondary School",
    schoolAddress: "Kathmandu, Nepal",
    examTitle: "First Terminal Examination — 2083",
  };
}

/**
 * Smart Question Paper Generator (D-163): `/paper-generator`.
 * Lets teachers customize Class -> Subject -> Chapter/Topic scope, exam groups (MCQ, Very Short,
 * Short, Long), difficulty mix, and school header, and print/save authentic A4 PDF exam papers
 * and answer keys.
 */
export function PaperGenerator() {
  const { t, locale } = useT();
  const { entries, isLoading } = useAllOutlines();
  usePageMeta({ title: t("pgTitle"), description: t("pgLead") });

  const classes = useMemo(
    () =>
      mainClassesFirst(entries.map((e) => e.program))
        .map((program) => ({
          program,
          subjects: (entries.find((e) => e.program.code === program.code)?.outline?.subjects ?? []).filter(
            (s) => s.counts.practice > 0,
          ),
        }))
        .filter((c) => c.subjects.length > 0),
    [entries],
  );

  const [mobileTab, setMobileTab] = useState<"config" | "preview">("config");
  const [programCode, setProgramCode] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [selectedNodes, setSelectedNodes] = useState<Set<string>>(new Set());
  const [expandedChapters, setExpandedChapters] = useState<Set<string>>(new Set());

  const [sections, setSections] = useState<PaperSectionSpec[]>(PRESETS.see.sections);
  const [allowedBands, setAllowedBands] = useState<Set<DifficultyBand>>(new Set(BANDS));
  const [mix, setMix] = useState<PaperDifficultyMix>({ easy: 30, medium: 50, hard: 20 });

  const savedSchool = useMemo(loadSavedSchool, []);
  const [header, setHeader] = useState<ExamHeaderMeta>({
    schoolName: savedSchool.schoolName,
    schoolAddress: savedSchool.schoolAddress,
    examTitle: savedSchool.examTitle,
    className: "",
    subjectName: "",
    timeAllowed: "3 Hours",
    fullMarks: "",
    passMarks: "",
    examDate: "",
    setLabel: "Set A",
    instructions:
      "Candidates are required to give their answers in their own words as far as practicable. Figures in the margin indicate full marks.",
  });
  const [paperLang, setPaperLang] = useState<PaperLanguage>("en");

  const [paper, setPaper] = useState<GeneratePaperResponse | null>(null);
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [showKey, setShowKey] = useState(false);
  const [printMode, setPrintMode] = useState<PrintMode>("paper");
  const [swappingId, setSwappingId] = useState<string | null>(null);

  // Persist school defaults for convenience.
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          schoolName: header.schoolName,
          schoolAddress: header.schoolAddress,
          examTitle: header.examTitle,
        }),
      );
    } catch {
      // Ignore quota errors.
    }
  }, [header.schoolName, header.schoolAddress, header.examTitle]);

  // Initialize default class, subject, and chapters once outlines arrive.
  useEffect(() => {
    if (programCode || classes.length === 0) return;
    const first = classes[0];
    if (!first) return;
    setProgramCode(first.program.code);
    const subj = first.subjects[0];
    if (subj) {
      setSubjectId(subj.id);
      setSelectedNodes(new Set(chaptersOf(subj).map((c) => c.id)));
      setHeader((prev) => ({
        ...prev,
        className: programInfo(first.program).name,
        subjectName: shortName(titleOf(subj, locale)),
      }));
    }
  }, [classes, programCode, locale]);

  const currentClass = classes.find((c) => c.program.code === programCode) ?? classes[0];
  const currentSubject = currentClass?.subjects.find((s) => s.id === subjectId) ?? currentClass?.subjects[0];
  const chapters = currentSubject ? chaptersOf(currentSubject) : [];

  // Active selected leaf/chapter IDs to send to the API.
  const activeScopeIds = useMemo(() => {
    const out: string[] = [];
    for (const ch of chapters) {
      if (selectedNodes.has(ch.id)) {
        out.push(ch.id);
      } else if (ch.children.length > 0) {
        for (const tp of ch.children) {
          if (selectedNodes.has(tp.id)) out.push(tp.id);
        }
      }
    }
    return out;
  }, [chapters, selectedNodes]);

  // Live pool counts for the subject (per chapter/topic) + current selection.
  const allSubjectNodeIds = useMemo(() => {
    const ids: string[] = [];
    for (const ch of chapters) {
      ids.push(ch.id);
      for (const tp of ch.children) ids.push(tp.id);
    }
    return ids;
  }, [chapters]);

  const subjectPool = useQuery({
    queryKey: ["pg-pool-subject", currentSubject?.id ?? ""],
    enabled: allSubjectNodeIds.length > 0,
    queryFn: ({ signal }) => api.paperPool({ nodes: allSubjectNodeIds }, signal),
    staleTime: 60_000,
    retry: false,
  });

  const activePool = useQuery({
    queryKey: ["pg-pool-active", activeScopeIds.join(",")],
    enabled: activeScopeIds.length > 0,
    queryFn: ({ signal }) => api.paperPool({ nodes: activeScopeIds }, signal),
    staleTime: 30_000,
    retry: false,
  });

  const nodeCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const row of subjectPool.data?.byNode ?? []) {
      map.set(row.nodeId, row.total);
    }
    return map;
  }, [subjectPool.data]);

  const blueprintFullMarks = useMemo(
    () =>
      sections.reduce((sum, s) => {
        const eff = s.attemptCount ? Math.min(s.attemptCount, s.count) : s.count;
        return sum + eff * s.marksPerQuestion;
      }, 0),
    [sections],
  );

  function selectClass(code: string) {
    const cls = classes.find((c) => c.program.code === code);
    if (!cls) return;
    setProgramCode(code);
    const subj = cls.subjects[0];
    if (subj) {
      setSubjectId(subj.id);
      setSelectedNodes(new Set(chaptersOf(subj).map((c) => c.id)));
      setHeader((prev) => ({
        ...prev,
        className: programInfo(cls.program).name,
        subjectName: shortName(titleOf(subj, locale)),
      }));
    }
    if (code === "see-grade-10") applyPreset("see");
    else if (code === "neb-grade-11" || code === "neb-grade-12") applyPreset("neb");
  }

  function selectSubject(id: string) {
    const subj = currentClass?.subjects.find((s) => s.id === id);
    if (!subj) return;
    setSubjectId(id);
    setSelectedNodes(new Set(chaptersOf(subj).map((c) => c.id)));
    setHeader((prev) => ({
      ...prev,
      subjectName: shortName(titleOf(subj, locale)),
    }));
  }

  function toggleChapter(ch: OutlineNode) {
    setSelectedNodes((prev) => {
      const next = new Set(prev);
      const isChecked = next.has(ch.id);
      if (isChecked) {
        next.delete(ch.id);
        for (const tp of ch.children) next.delete(tp.id);
      } else {
        next.add(ch.id);
        for (const tp of ch.children) next.add(tp.id);
      }
      return next;
    });
  }

  function toggleTopic(ch: OutlineNode, topicId: string) {
    setSelectedNodes((prev) => {
      const next = new Set(prev);
      if (next.has(ch.id)) {
        // Chapter was checked as a whole; expand into all topics minus this one.
        next.delete(ch.id);
        for (const tp of ch.children) {
          if (tp.id !== topicId) next.add(tp.id);
        }
      } else if (next.has(topicId)) {
        next.delete(topicId);
      } else {
        next.add(topicId);
        if (ch.children.length > 0 && ch.children.every((tp) => next.has(tp.id))) {
          next.add(ch.id);
        }
      }
      return next;
    });
  }

  function applyPreset(key: keyof typeof PRESETS) {
    const preset = PRESETS[key];
    setSections(preset.sections.map((s) => ({ ...s })));
    setHeader((prev) => ({ ...prev, timeAllowed: preset.time }));
  }

  function updateSection(idx: number, patch: Partial<PaperSectionSpec>) {
    setSections((prev) => prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  }

  function addSection() {
    const id = `grp-${Date.now().toString(36)}`;
    setSections((prev) => [
      ...prev,
      {
        id,
        title: `Group '${String.fromCharCode(65 + prev.length)}'`,
        tier: "short",
        count: 5,
        marksPerQuestion: 4,
      },
    ]);
  }

  function removeSection(idx: number) {
    setSections((prev) => prev.filter((_, i) => i !== idx));
  }

  function toggleBand(band: DifficultyBand) {
    setAllowedBands((prev) => {
      const next = new Set(prev);
      if (next.has(band)) {
        if (next.size > 1) next.delete(band);
      } else {
        next.add(band);
      }
      return next;
    });
  }

  async function handleGenerate(options?: { excludeItemIds?: string[]; setLabel?: string }) {
    if (activeScopeIds.length === 0 || sections.length === 0) return;
    setGenerating(true);
    setGenError(null);
    try {
      const res = await api.generatePaper({
        nodes: activeScopeIds,
        sections,
        difficulty: BANDS.filter((b) => allowedBands.has(b)),
        difficultyMix: mix,
        excludeItemIds: options?.excludeItemIds ?? [],
      });
      setPaper(res);
      if (options?.setLabel) {
        setHeader((prev) => ({ ...prev, setLabel: options.setLabel ?? prev.setLabel }));
      }
      setMobileTab("preview");
    } catch (err) {
      setGenError(err instanceof Error ? err.message : "Failed to generate paper");
    } finally {
      setGenerating(false);
    }
  }

  async function handleGenerateSetB() {
    if (!paper) return;
    const usedIds = paper.sections.flatMap((s) => s.questions.map((q) => q.itemId));
    await handleGenerate({ excludeItemIds: usedIds, setLabel: "Set B" });
  }

  async function handleSwapQuestion(secIdx: number, qIdx: number, q: PaperQuestion) {
    if (!paper || activeScopeIds.length === 0) return;
    setSwappingId(q.itemId);
    try {
      const usedIds = paper.sections.flatMap((s) => s.questions.map((item) => item.itemId));
      const res = await api.swapPaperQuestion({
        nodes: activeScopeIds,
        tier: q.tier,
        difficulty: BANDS.filter((b) => allowedBands.has(b)),
        excludeItemIds: usedIds,
        preferredChapterId: q.chapterId,
        preferredDifficulty: q.difficulty,
        marksPerQuestion: q.marks,
      });
      if (!res.question) return;
      const replacement = res.question;
      setPaper((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          sections: prev.sections.map((sec, sIdx) =>
            sIdx === secIdx
              ? {
                  ...sec,
                  questions: sec.questions.map((item, idx) => (idx === qIdx ? replacement : item)),
                }
              : sec,
          ),
        };
      });
    } finally {
      setSwappingId(null);
    }
  }

  function moveQuestion(secIdx: number, qIdx: number, delta: -1 | 1) {
    setPaper((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        sections: prev.sections.map((sec, sIdx) => {
          if (sIdx !== secIdx) return sec;
          const target = qIdx + delta;
          if (target < 0 || target >= sec.questions.length) return sec;
          const list = [...sec.questions];
          const [moved] = list.splice(qIdx, 1);
          if (moved) list.splice(target, 0, moved);
          return { ...sec, questions: list };
        }),
      };
    });
  }

  function removeQuestion(secIdx: number, qIdx: number) {
    setPaper((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        sections: prev.sections.map((sec, sIdx) => {
          if (sIdx !== secIdx) return sec;
          const nextQs = sec.questions.filter((_, idx) => idx !== qIdx);
          const eff = sec.attemptCount ? Math.min(sec.attemptCount, nextQs.length) : nextQs.length;
          return { ...sec, questions: nextQs, sectionMarks: eff * sec.marksPerQuestion };
        }),
      };
    });
  }

  function triggerPrint(mode: PrintMode) {
    setPrintMode(mode);
    if (mode === "key" && !showKey) setShowKey(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.print();
      });
    });
  }

  if (isLoading && classes.length === 0) {
    return (
      <div className="container page-body">
        <Skeleton lines={10} />
      </div>
    );
  }

  const displayedFullMarks =
    header.fullMarks.trim() || String(paper?.summary.totalMarks ?? blueprintFullMarks);
  const displayedPassMarks = header.passMarks.trim() || String(Math.ceil(Number(displayedFullMarks) * 0.35));

  const poolSummary = activePool.data ?? subjectPool.data;

  // Running question numbering across all groups.
  let runningQNum = 0;
  const numberedSections = (paper?.sections ?? []).map((sec) => ({
    ...sec,
    numberedQuestions: sec.questions.map((q) => {
      runningQNum += 1;
      return { num: runningQNum, q };
    }),
  }));

  return (
    <>
      <div className="page-band no-print">
        <div className="container page-head">
          <Breadcrumbs items={[{ label: t("navHome"), to: "/" }, { label: t("pgTitle") }]} />
          <h1 className="page-head__title">{t("pgTitle")}</h1>
          <p className="page-head__lead">{t("pgLead")}</p>
        </div>
      </div>

      <div className="container">
        <div className="pg-mobile-tabs no-print">
          <button
            type="button"
            className={`button ${mobileTab === "config" ? "button--primary" : "button--secondary"}`}
            onClick={() => setMobileTab("config")}
          >
            {t("pgTabConfig")}
          </button>
          <button
            type="button"
            className={`button ${mobileTab === "preview" ? "button--primary" : "button--secondary"}`}
            onClick={() => setMobileTab("preview")}
          >
            {t("pgTabPreview")}
          </button>
        </div>

        <div className="pg-studio" data-mobile-tab={mobileTab}>
          {/* ── Left Configuration Sidebar ──────────────────────────────── */}
          <aside className="pg-sidebar no-print">
            {/* 1. Scope */}
            <section className="pg-card">
              <h2 className="pg-card__title">
                <span>{t("pgStepScope")}</span>
                {poolSummary ? (
                  <span className="pg-tree__count">{t("pgAvailablePool", { n: poolSummary.total })}</span>
                ) : null}
              </h2>

              <div className="pg-pills">
                {classes.map((c) => (
                  <button
                    key={c.program.code}
                    type="button"
                    className={`pg-pill${currentClass?.program.code === c.program.code ? " is-active" : ""}`}
                    onClick={() => selectClass(c.program.code)}
                  >
                    {programInfo(c.program).name}
                  </button>
                ))}
              </div>

              <div className="pg-field">
                <label htmlFor="pg-subject">{t("pgSubjectLabel")}</label>
                <select
                  id="pg-subject"
                  value={currentSubject?.id ?? ""}
                  onChange={(e) => selectSubject(e.target.value)}
                >
                  {(currentClass?.subjects ?? []).map((s) => (
                    <option key={s.id} value={s.id}>
                      {shortName(titleOf(s, locale))}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pg-pills">
                <button
                  type="button"
                  className="button button--ghost button--sm"
                  onClick={() => setSelectedNodes(new Set(chapters.map((c) => c.id)))}
                >
                  {t("pgSelectAll")}
                </button>
                <button
                  type="button"
                  className="button button--ghost button--sm"
                  onClick={() => setSelectedNodes(new Set())}
                >
                  {t("pgClearAll")}
                </button>
              </div>

              <div className="pg-tree">
                {chapters.map((ch) => {
                  const hasChildren = ch.children.length > 0;
                  const expanded = expandedChapters.has(ch.id);
                  const chChecked =
                    selectedNodes.has(ch.id) ||
                    (hasChildren && ch.children.every((tp) => selectedNodes.has(tp.id)));
                  const chCount = nodeCounts.get(ch.id) ?? ch.counts.practice;

                  return (
                    <div key={ch.id} className="pg-tree__chapter">
                      <div className="pg-tree__row">
                        {hasChildren ? (
                          <button
                            type="button"
                            className="pg-tree__toggle"
                            aria-label={titleOf(ch, locale)}
                            onClick={() =>
                              setExpandedChapters((prev) => {
                                const next = new Set(prev);
                                if (next.has(ch.id)) next.delete(ch.id);
                                else next.add(ch.id);
                                return next;
                              })
                            }
                          >
                            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                          </button>
                        ) : (
                          <span style={{ width: 18 }} />
                        )}
                        <label className="pg-tree__label">
                          <input type="checkbox" checked={chChecked} onChange={() => toggleChapter(ch)} />
                          <span>{titleOf(ch, locale)}</span>
                        </label>
                        <span className="pg-tree__count">{chCount}</span>
                      </div>

                      {hasChildren && expanded ? (
                        <div className="pg-tree__topics">
                          {ch.children.map((tp) => {
                            const tpChecked = selectedNodes.has(ch.id) || selectedNodes.has(tp.id);
                            const tpCount = nodeCounts.get(tp.id) ?? tp.counts.practice;
                            return (
                              <div key={tp.id} className="pg-tree__row">
                                <label className="pg-tree__label">
                                  <input
                                    type="checkbox"
                                    checked={tpChecked}
                                    onChange={() => toggleTopic(ch, tp.id)}
                                  />
                                  <span>{titleOf(tp, locale)}</span>
                                </label>
                                <span className="pg-tree__count">{tpCount}</span>
                              </div>
                            );
                          })}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 2. Exam Pattern & Groups */}
            <section className="pg-card">
              <h2 className="pg-card__title">{t("pgStepBlueprint")}</h2>

              {poolSummary ? (
                <div className="pg-pool-strip">
                  <div className="pg-pool-badge">
                    <strong>{poolSummary.byTier.mcq}</strong>
                    MCQ
                  </div>
                  <div className="pg-pool-badge">
                    <strong>{poolSummary.byTier.very_short}</strong>
                    VSAQ
                  </div>
                  <div className="pg-pool-badge">
                    <strong>{poolSummary.byTier.short}</strong>
                    SAQ
                  </div>
                  <div className="pg-pool-badge">
                    <strong>{poolSummary.byTier.long}</strong>
                    LAQ
                  </div>
                </div>
              ) : null}

              <div className="pg-pills">
                <button type="button" className="pg-pill" onClick={() => applyPreset("see")}>
                  {t("pgPresetSee")}
                </button>
                <button type="button" className="pg-pill" onClick={() => applyPreset("neb")}>
                  {t("pgPresetNeb")}
                </button>
                <button type="button" className="pg-pill" onClick={() => applyPreset("unit")}>
                  {t("pgPresetUnit")}
                </button>
                <button type="button" className="pg-pill" onClick={() => applyPreset("mcq")}>
                  {t("pgPresetMcq")}
                </button>
                <button type="button" className="pg-pill" onClick={() => applyPreset("written")}>
                  {t("pgPresetWritten")}
                </button>
              </div>

              {sections.map((sec, idx) => (
                <div key={sec.id} className="pg-section-box">
                  <div className="pg-section-box__head">
                    <strong>
                      #{idx + 1} · {sec.count} × {sec.marksPerQuestion} = {sec.count * sec.marksPerQuestion}m
                    </strong>
                    {sections.length > 1 ? (
                      <button
                        type="button"
                        className="button button--ghost button--sm"
                        onClick={() => removeSection(idx)}
                      >
                        <Trash2 size={14} aria-hidden /> {t("pgRemoveGroup")}
                      </button>
                    ) : null}
                  </div>
                  <div className="pg-field">
                    <label htmlFor={`pg-sec-title-${sec.id}`}>{t("pgGroupTitle")}</label>
                    <input
                      id={`pg-sec-title-${sec.id}`}
                      type="text"
                      value={sec.title}
                      onChange={(e) => updateSection(idx, { title: e.target.value })}
                    />
                  </div>
                  <div className="pg-grid-2">
                    <div className="pg-field">
                      <label htmlFor={`pg-sec-tier-${sec.id}`}>{t("pgGroupTier")}</label>
                      <select
                        id={`pg-sec-tier-${sec.id}`}
                        value={sec.tier}
                        onChange={(e) => updateSection(idx, { tier: e.target.value as PaperTier })}
                      >
                        <option value="mcq">{t("pgTierMcq")}</option>
                        <option value="very_short">{t("pgTierVeryShort")}</option>
                        <option value="short">{t("pgTierShort")}</option>
                        <option value="long">{t("pgTierLong")}</option>
                      </select>
                    </div>
                    <div className="pg-grid-2">
                      <div className="pg-field">
                        <label htmlFor={`pg-sec-count-${sec.id}`}>{t("pgGroupCount")}</label>
                        <input
                          id={`pg-sec-count-${sec.id}`}
                          type="number"
                          min={0}
                          max={60}
                          value={sec.count}
                          onChange={(e) =>
                            updateSection(idx, { count: Math.max(0, Number(e.target.value) || 0) })
                          }
                        />
                      </div>
                      <div className="pg-field">
                        <label htmlFor={`pg-sec-marks-${sec.id}`}>{t("pgGroupMarks")}</label>
                        <input
                          id={`pg-sec-marks-${sec.id}`}
                          type="number"
                          min={0.5}
                          max={20}
                          step={0.5}
                          value={sec.marksPerQuestion}
                          onChange={(e) =>
                            updateSection(idx, {
                              marksPerQuestion: Math.max(0.5, Number(e.target.value) || 1),
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>
                  <div className="pg-field">
                    <label htmlFor={`pg-sec-inst-${sec.id}`}>{t("pgGroupInstruction")}</label>
                    <input
                      id={`pg-sec-inst-${sec.id}`}
                      type="text"
                      value={sec.instruction ?? ""}
                      onChange={(e) => updateSection(idx, { instruction: e.target.value })}
                    />
                  </div>
                </div>
              ))}

              <button type="button" className="button button--secondary button--sm" onClick={addSection}>
                <Plus size={15} aria-hidden /> {t("pgAddGroup")}
              </button>
            </section>

            {/* 3. Difficulty Mix */}
            <section className="pg-card">
              <h2 className="pg-card__title">{t("pgStepDifficulty")}</h2>
              <div className="pg-pills">
                <button
                  type="button"
                  className="pg-pill"
                  onClick={() => setMix({ easy: 30, medium: 50, hard: 20 })}
                >
                  {t("pgMixBalanced")}
                </button>
                <button
                  type="button"
                  className="pg-pill"
                  onClick={() => setMix({ easy: 50, medium: 40, hard: 10 })}
                >
                  {t("pgMixFoundation")}
                </button>
                <button
                  type="button"
                  className="pg-pill"
                  onClick={() => setMix({ easy: 20, medium: 45, hard: 35 })}
                >
                  {t("pgMixChallenge")}
                </button>
              </div>
              <div className="pg-pills">
                {BANDS.map((band) => (
                  <button
                    key={band}
                    type="button"
                    className={`pg-pill${allowedBands.has(band) ? " is-active" : ""}`}
                    onClick={() => toggleBand(band)}
                  >
                    {band.toUpperCase()} {poolSummary ? `(${poolSummary.byDifficulty[band]})` : ""}
                  </button>
                ))}
              </div>
              {(["easy", "medium", "hard"] as const).map((band) => (
                <div key={band} className="pg-slider-row">
                  <span>{band.toUpperCase()}</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={mix[band]}
                    onChange={(e) => setMix((prev) => ({ ...prev, [band]: Number(e.target.value) }))}
                  />
                  <span>{mix[band]}%</span>
                </div>
              ))}
            </section>

            {/* 4. School & Exam Header */}
            <section className="pg-card">
              <h2 className="pg-card__title">{t("pgStepHeader")}</h2>
              <div className="pg-field">
                <label htmlFor="pg-school">{t("pgSchoolName")}</label>
                <input
                  id="pg-school"
                  type="text"
                  value={header.schoolName}
                  onChange={(e) => setHeader((p) => ({ ...p, schoolName: e.target.value }))}
                />
              </div>
              <div className="pg-field">
                <label htmlFor="pg-addr">{t("pgSchoolAddress")}</label>
                <input
                  id="pg-addr"
                  type="text"
                  value={header.schoolAddress}
                  onChange={(e) => setHeader((p) => ({ ...p, schoolAddress: e.target.value }))}
                />
              </div>
              <div className="pg-field">
                <label htmlFor="pg-exam-title">{t("pgExamTitle")}</label>
                <input
                  id="pg-exam-title"
                  type="text"
                  value={header.examTitle}
                  onChange={(e) => setHeader((p) => ({ ...p, examTitle: e.target.value }))}
                />
              </div>
              <div className="pg-grid-2">
                <div className="pg-field">
                  <label htmlFor="pg-class">{t("pgClassLabel")}</label>
                  <input
                    id="pg-class"
                    type="text"
                    value={header.className}
                    onChange={(e) => setHeader((p) => ({ ...p, className: e.target.value }))}
                  />
                </div>
                <div className="pg-field">
                  <label htmlFor="pg-subj">{t("pgSubjectLabel")}</label>
                  <input
                    id="pg-subj"
                    type="text"
                    value={header.subjectName}
                    onChange={(e) => setHeader((p) => ({ ...p, subjectName: e.target.value }))}
                  />
                </div>
              </div>
              <div className="pg-grid-2">
                <div className="pg-field">
                  <label htmlFor="pg-time">{t("pgTimeAllowed")}</label>
                  <input
                    id="pg-time"
                    type="text"
                    value={header.timeAllowed}
                    onChange={(e) => setHeader((p) => ({ ...p, timeAllowed: e.target.value }))}
                  />
                </div>
                <div className="pg-field">
                  <label htmlFor="pg-set">{t("pgSetLabel")}</label>
                  <input
                    id="pg-set"
                    type="text"
                    value={header.setLabel}
                    onChange={(e) => setHeader((p) => ({ ...p, setLabel: e.target.value }))}
                  />
                </div>
              </div>
              <div className="pg-grid-2">
                <div className="pg-field">
                  <label htmlFor="pg-fm">{t("pgFullMarks")}</label>
                  <input
                    id="pg-fm"
                    type="text"
                    placeholder={String(blueprintFullMarks)}
                    value={header.fullMarks}
                    onChange={(e) => setHeader((p) => ({ ...p, fullMarks: e.target.value }))}
                  />
                </div>
                <div className="pg-field">
                  <label htmlFor="pg-pm">{t("pgPassMarks")}</label>
                  <input
                    id="pg-pm"
                    type="text"
                    placeholder={String(Math.ceil(blueprintFullMarks * 0.35))}
                    value={header.passMarks}
                    onChange={(e) => setHeader((p) => ({ ...p, passMarks: e.target.value }))}
                  />
                </div>
              </div>
              <div className="pg-grid-2">
                <div className="pg-field">
                  <label htmlFor="pg-date">{t("pgExamDate")}</label>
                  <input
                    id="pg-date"
                    type="text"
                    placeholder="2083-01-15"
                    value={header.examDate}
                    onChange={(e) => setHeader((p) => ({ ...p, examDate: e.target.value }))}
                  />
                </div>
                <div className="pg-field">
                  <label htmlFor="pg-lang">{t("pgLanguage")}</label>
                  <select
                    id="pg-lang"
                    value={paperLang}
                    onChange={(e) => setPaperLang(e.target.value as PaperLanguage)}
                  >
                    <option value="en">{t("pgLangEn")}</option>
                    <option value="ne">{t("pgLangNe")}</option>
                    <option value="both">{t("pgLangBoth")}</option>
                  </select>
                </div>
              </div>
              <div className="pg-field">
                <label htmlFor="pg-inst">{t("pgInstructions")}</label>
                <textarea
                  id="pg-inst"
                  rows={2}
                  value={header.instructions}
                  onChange={(e) => setHeader((p) => ({ ...p, instructions: e.target.value }))}
                />
              </div>
            </section>

            <button
              type="button"
              className="button button--primary"
              disabled={generating || activeScopeIds.length === 0 || sections.length === 0}
              onClick={() => void handleGenerate()}
            >
              <FileText size={18} aria-hidden /> {paper ? t("pgRegenerateBtn") : t("pgGenerateBtn")}
            </button>
          </aside>

          {/* ── Right Preview & Printable A4 Sheet ──────────────────────── */}
          <div className="pg-preview-col">
            <div className="pg-toolbar no-print">
              <button
                type="button"
                className="button button--primary button--sm"
                disabled={generating || activeScopeIds.length === 0}
                onClick={() => void handleGenerate()}
              >
                <RefreshCw size={15} aria-hidden /> {paper ? t("pgRegenerateBtn") : t("pgGenerateBtn")}
              </button>
              {paper ? (
                <>
                  <button
                    type="button"
                    className="button button--secondary button--sm"
                    disabled={generating}
                    onClick={() => void handleGenerateSetB()}
                  >
                    <Shuffle size={15} aria-hidden /> {t("pgSetBBtn")}
                  </button>
                  <button
                    type="button"
                    className="button button--ghost button--sm"
                    onClick={() => setShowKey((v) => !v)}
                  >
                    {showKey ? <EyeOff size={15} aria-hidden /> : <Eye size={15} aria-hidden />}{" "}
                    {showKey ? t("pgHideKeyBtn") : t("pgShowKeyBtn")}
                  </button>
                  <span className="pg-toolbar__spacer" />
                  <button
                    type="button"
                    className="button button--secondary button--sm"
                    onClick={() => triggerPrint("paper")}
                  >
                    <Printer size={15} aria-hidden /> {t("pgPrintPaperBtn")}
                  </button>
                  <button
                    type="button"
                    className="button button--secondary button--sm"
                    onClick={() => triggerPrint("key")}
                  >
                    <Printer size={15} aria-hidden /> {t("pgPrintKeyBtn")}
                  </button>
                </>
              ) : null}
            </div>

            {genError ? <p className="error no-print">{genError}</p> : null}

            {paper ? (
              <>
                <div className="pg-analytics no-print">
                  <span>
                    <strong>{paper.summary.totalQuestions}</strong> Questions
                  </span>
                  <span>
                    <strong>{displayedFullMarks}</strong> Full Marks
                  </span>
                  <span>
                    Easy <strong>{paper.summary.difficultyBreakdown.easy}</strong> · Medium{" "}
                    <strong>{paper.summary.difficultyBreakdown.medium}</strong> · Hard{" "}
                    <strong>{paper.summary.difficultyBreakdown.hard}</strong>
                  </span>
                  <span>
                    Chapters covered: <strong>{paper.summary.chapterCoverage.length}</strong>
                  </span>
                </div>

                {paper.summary.shortfalls.length > 0 ? (
                  <div className="pg-shortfall no-print" role="status">
                    {t("pgShortfallNote", {
                      details: paper.summary.shortfalls
                        .map((s) => `${s.tier}: ${s.fulfilled}/${s.requested}`)
                        .join(", "),
                    })}
                  </div>
                ) : null}

                <div className="exam-sheet-wrap" data-print-mode={printMode}>
                  {/* ── Official A4 Exam Paper ─────────────────────────── */}
                  <article className="exam-paper" aria-label="Printable exam paper">
                    <header className="exam-header">
                      <h2 className="exam-header__school">{header.schoolName}</h2>
                      {header.schoolAddress ? (
                        <p className="exam-header__address">{header.schoolAddress}</p>
                      ) : null}
                      <p className="exam-header__exam">{header.examTitle}</p>
                      <div className="exam-meta-grid">
                        <span>
                          <strong>Class:</strong> {header.className}
                        </span>
                        <span className="exam-meta-grid__right">
                          <strong>Full Marks:</strong> {displayedFullMarks}
                        </span>
                        <span>
                          <strong>Subject:</strong> {header.subjectName}
                        </span>
                        <span className="exam-meta-grid__right">
                          <strong>Pass Marks:</strong> {displayedPassMarks}
                        </span>
                        <span>
                          <strong>Time:</strong> {header.timeAllowed}
                        </span>
                        <span className="exam-meta-grid__right">
                          {header.setLabel ? (
                            <>
                              <strong>{header.setLabel}</strong>
                              {header.examDate ? ` · ${header.examDate}` : ""}
                            </>
                          ) : (
                            header.examDate
                          )}
                        </span>
                      </div>
                    </header>

                    {header.instructions.trim() ? (
                      <p className="exam-instructions">
                        <em>{header.instructions}</em>
                      </p>
                    ) : null}

                    {numberedSections.map((sec) => {
                      if (sec.numberedQuestions.length === 0) return null;
                      const effCount = sec.attemptCount
                        ? Math.min(sec.attemptCount, sec.numberedQuestions.length)
                        : sec.numberedQuestions.length;
                      return (
                        <section key={sec.id} className="exam-group">
                          <div className="exam-group__head">
                            <h3 className="exam-group__title">{sec.title}</h3>
                            <span className="exam-group__marks">
                              [{effCount} × {sec.marksPerQuestion} = {effCount * sec.marksPerQuestion}]
                            </span>
                          </div>
                          {sec.instruction ? (
                            <p className="exam-group__instruction">{sec.instruction}</p>
                          ) : null}

                          {sec.numberedQuestions.map(({ num, q }, qIdx) => {
                            const primaryLocale: Locale = paperLang === "ne" ? "ne" : "en";
                            const primary = pick(q.body, primaryLocale);
                            const secondary = paperLang === "both" ? pick(q.body, "ne") : null;
                            const secIdx = paper.sections.findIndex((s) => s.id === sec.id);

                            return (
                              <div key={q.itemId} className="exam-q">
                                <span className="exam-q__num">{num}.</span>
                                <div className="exam-q__body">
                                  <div lang={primary.shown}>
                                    <BlocksView blocks={primary.content ?? []} locale={primary.shown} />
                                  </div>
                                  {secondary &&
                                  secondary.shown === "ne" &&
                                  primary.shown !== "ne" &&
                                  (secondary.content?.length ?? 0) > 0 ? (
                                    <div className="exam-q__bilingual" lang="ne">
                                      <BlocksView blocks={secondary.content ?? []} locale="ne" />
                                    </div>
                                  ) : null}

                                  {q.body.options?.length ? (
                                    <ol className="exam-q__options">
                                      {q.body.options.map((opt, optIdx) => {
                                        const optContent = pick(opt, primary.shown);
                                        const label = String.fromCharCode(97 + optIdx);
                                        return (
                                          <li key={opt.id}>
                                            ({label}) <InlinesView inlines={optContent.content ?? []} />
                                          </li>
                                        );
                                      })}
                                    </ol>
                                  ) : null}
                                </div>
                                <span className="exam-q__marks">[{q.marks}]</span>

                                <div className="exam-q__actions no-print">
                                  <button
                                    type="button"
                                    className="exam-q__btn"
                                    disabled={swappingId === q.itemId}
                                    onClick={() => void handleSwapQuestion(secIdx, qIdx, q)}
                                  >
                                    <RefreshCw size={11} aria-hidden /> {t("pgSwapQuestion")}
                                  </button>
                                  <button
                                    type="button"
                                    className="exam-q__btn"
                                    disabled={qIdx === 0}
                                    onClick={() => moveQuestion(secIdx, qIdx, -1)}
                                  >
                                    <ArrowUp size={11} aria-hidden /> {t("pgMoveUp")}
                                  </button>
                                  <button
                                    type="button"
                                    className="exam-q__btn"
                                    disabled={qIdx === sec.numberedQuestions.length - 1}
                                    onClick={() => moveQuestion(secIdx, qIdx, 1)}
                                  >
                                    <ArrowDown size={11} aria-hidden /> {t("pgMoveDown")}
                                  </button>
                                  <button
                                    type="button"
                                    className="exam-q__btn"
                                    onClick={() => removeQuestion(secIdx, qIdx)}
                                  >
                                    <Trash2 size={11} aria-hidden /> {t("pgRemoveQuestion")}
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </section>
                      );
                    })}

                    <p className="exam-end">✦ {t("pgTheEnd")} ✦</p>
                  </article>

                  {/* ── Teacher Answer Key & Marking Scheme ────────────── */}
                  {showKey ? (
                    <article className="exam-answer-key" aria-label={t("pgAnswerKeyTitle")}>
                      <header className="exam-header">
                        <span className="exam-key-badge">{t("pgAnswerKeyTitle")}</span>
                        <h2 className="exam-header__school">{header.schoolName}</h2>
                        <p className="exam-header__exam">
                          {header.examTitle} · {header.className} · {header.subjectName}{" "}
                          {header.setLabel ? `(${header.setLabel})` : ""}
                        </p>
                      </header>

                      <table className="exam-key-table">
                        <thead>
                          <tr>
                            <th style={{ width: 44 }}>Q.No.</th>
                            <th style={{ width: 140 }}>Chapter / Topic</th>
                            <th>Model Answer & Step-wise Marking Scheme</th>
                            <th style={{ width: 56 }}>Marks</th>
                          </tr>
                        </thead>
                        <tbody>
                          {numberedSections.flatMap((sec) =>
                            sec.numberedQuestions.map(({ num, q }) => (
                              <tr key={`key-${q.itemId}`}>
                                <td>
                                  <strong>{num}.</strong>
                                </td>
                                <td>{q.chapterTitleEn}</td>
                                <td>
                                  <AnswerKeyCell q={q} locale={paperLang === "ne" ? "ne" : "en"} />
                                </td>
                                <td>
                                  <strong>[{q.marks}]</strong>
                                </td>
                              </tr>
                            )),
                          )}
                        </tbody>
                      </table>
                    </article>
                  ) : null}
                </div>
              </>
            ) : (
              <div className="pg-card">
                <p>{t("pgEmptyState")}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function AnswerKeyCell({ q, locale }: { q: PaperQuestion; locale: Locale }) {
  const ans = q.answer;
  if (ans.type === "mcq") {
    const idx = (q.body.options ?? []).findIndex((o) => o.id === ans.correct);
    const letter = idx >= 0 ? `(${String.fromCharCode(97 + idx)})` : ans.correct;
    const exp = ans.explanation ? pick(ans.explanation, locale) : null;
    return (
      <div>
        <strong>Correct Option: {letter}</strong>
        {exp && (exp.content?.length ?? 0) > 0 ? (
          <BlocksView blocks={exp.content ?? []} locale={exp.shown} />
        ) : null}
      </div>
    );
  }
  if (ans.type === "numeric") {
    const exp = ans.explanation ? pick(ans.explanation, locale) : null;
    return (
      <div>
        <strong>
          Answer: {ans.value}
          {ans.unit ? ` ${ans.unit}` : ""}
        </strong>
        {exp && (exp.content?.length ?? 0) > 0 ? (
          <BlocksView blocks={exp.content ?? []} locale={exp.shown} />
        ) : null}
      </div>
    );
  }
  if (ans.type === "short_exact") {
    return <strong>Accepted: {ans.accepted.join(" / ")}</strong>;
  }
  const model = pick(ans.modelAnswer, locale);
  return (
    <div>
      <BlocksView blocks={model.content ?? []} locale={model.shown} />
      {ans.scheme.length > 0 ? (
        <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
          {ans.scheme.map((st) => {
            const stepText = pick(st.step, locale);
            return (
              <li key={`${q.itemId}-${st.marks}-${JSON.stringify(st.step).slice(0, 32)}`}>
                <em>[{st.marks}m]</em> <BlocksView blocks={stepText.content ?? []} locale={stepText.shown} />
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

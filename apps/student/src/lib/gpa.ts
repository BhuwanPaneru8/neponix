export type GpaPresetId = "see" | "neb_science" | "neb_management";

export type CdcLetterGrade = "A+" | "A" | "B+" | "B" | "C+" | "C" | "D" | "NG";

export interface CdcGradeBand {
  minPercent: number;
  grade: CdcLetterGrade;
  gradePoint: number | null;
  label: string;
}

export const NG_BAND: CdcGradeBand = {
  minPercent: 0,
  grade: "NG",
  gradePoint: null,
  label: "Not Graded",
};

/** Official Nepal CDC Letter Grading Directive 2078 (amended 2080) grading scale. */
export const CDC_GRADE_BANDS: readonly CdcGradeBand[] = [
  { minPercent: 90, grade: "A+", gradePoint: 4.0, label: "Outstanding" },
  { minPercent: 80, grade: "A", gradePoint: 3.6, label: "Excellent" },
  { minPercent: 70, grade: "B+", gradePoint: 3.2, label: "Very Good" },
  { minPercent: 60, grade: "B", gradePoint: 2.8, label: "Good" },
  { minPercent: 50, grade: "C+", gradePoint: 2.4, label: "Satisfactory" },
  { minPercent: 40, grade: "C", gradePoint: 2.0, label: "Acceptable" },
  { minPercent: 35, grade: "D", gradePoint: 1.6, label: "Basic" },
  NG_BAND,
];

export interface SubjectMarkInput {
  id: string;
  name: string;
  creditHour: number;
  theory: number;
  theoryFull: number;
  practical: number;
  practicalFull: number;
}

export type NgReason = "theory" | "practical" | "both" | null;

export interface SubjectGradeResult {
  id: string;
  name: string;
  creditHour: number;
  theoryPct: number;
  practicalPct: number | null;
  total: number;
  totalFull: number;
  totalPct: number;
  grade: CdcLetterGrade;
  gradePoint: number | null;
  label: string;
  ngReason: NgReason;
}

export interface GpaSummary {
  rows: SubjectGradeResult[];
  totalCreditHours: number;
  totalObtained: number;
  totalFullMarks: number;
  overallPct: number;
  gpa: number | null;
  overallGrade: CdcLetterGrade;
  ngCount: number;
  supplementaryEligible: boolean;
}

const clamp = (value: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.min(Math.max(value, min), max) : min;

function bandForPercent(percent: number): CdcGradeBand {
  for (const band of CDC_GRADE_BANDS) {
    if (percent >= band.minPercent) return band;
  }
  return NG_BAND;
}

/**
 * Evaluates a single subject under CDC 2078 rules:
 * students must score >= 35% in Theory AND >= 40% in Practical/Internal (when practicalFull > 0),
 * otherwise the subject receives `NG` (Not Graded) regardless of combined percentage.
 */
export function evaluateSubject(input: SubjectMarkInput): SubjectGradeResult {
  const theoryFull = Math.max(1, Number.isFinite(input.theoryFull) ? input.theoryFull : 75);
  const practicalFull = Math.max(0, Number.isFinite(input.practicalFull) ? input.practicalFull : 0);
  const creditHour = clamp(input.creditHour, 0.5, 16);
  const theory = clamp(input.theory, 0, theoryFull);
  const practical = clamp(input.practical, 0, practicalFull);

  const theoryPct = (theory / theoryFull) * 100;
  const practicalPct = practicalFull > 0 ? (practical / practicalFull) * 100 : null;
  const total = theory + practical;
  const totalFull = theoryFull + practicalFull;
  const totalPct = (total / totalFull) * 100;

  const theoryFailed = theoryPct < 35;
  const practicalFailed = practicalPct !== null && practicalPct < 40;
  const ngReason: NgReason =
    theoryFailed && practicalFailed ? "both" : theoryFailed ? "theory" : practicalFailed ? "practical" : null;

  const band = ngReason ? NG_BAND : bandForPercent(totalPct);

  return {
    id: input.id,
    name: input.name,
    creditHour,
    theoryPct,
    practicalPct,
    total,
    totalFull,
    totalPct,
    grade: band.grade,
    gradePoint: band.gradePoint,
    label: band.label,
    ngReason,
  };
}

/** Calculates credit-hour weighted GPA across all entered subjects using CDC 2078 rules. */
export function calculateGpa(subjects: readonly SubjectMarkInput[]): GpaSummary {
  const rows = subjects.map(evaluateSubject);
  const totalCreditHours = rows.reduce((sum, r) => sum + r.creditHour, 0);
  const totalObtained = rows.reduce((sum, r) => sum + r.total, 0);
  const totalFullMarks = rows.reduce((sum, r) => sum + r.totalFull, 0);
  const overallPct = totalFullMarks > 0 ? (totalObtained / totalFullMarks) * 100 : 0;
  const ngCount = rows.filter((r) => r.grade === "NG").length;

  if (rows.length === 0 || totalCreditHours === 0 || ngCount > 0) {
    return {
      rows,
      totalCreditHours,
      totalObtained,
      totalFullMarks,
      overallPct,
      gpa: null,
      overallGrade: "NG",
      ngCount,
      supplementaryEligible: ngCount > 0 && ngCount <= 2,
    };
  }

  const weightedSum = rows.reduce((sum, r) => sum + r.creditHour * (r.gradePoint ?? 0), 0);
  const gpa = Math.round((weightedSum / totalCreditHours) * 100) / 100;
  const overallBand = bandForPercent((gpa / 4) * 100);

  return {
    rows,
    totalCreditHours,
    totalObtained,
    totalFullMarks,
    overallPct,
    gpa,
    overallGrade: overallBand.grade === "NG" ? "D" : overallBand.grade,
    ngCount: 0,
    supplementaryEligible: false,
  };
}

const s = (
  id: string,
  name: string,
  creditHour: number,
  theory: number,
  theoryFull: number,
  practical: number,
  practicalFull: number,
): SubjectMarkInput => ({ id, name, creditHour, theory, theoryFull, practical, practicalFull });

export const GPA_PRESETS: Record<
  GpaPresetId,
  { label: string; subtitle: string; subjects: readonly SubjectMarkInput[] }
> = {
  see: {
    label: "SEE Grade 10",
    subtitle: "CDC Class 10 · 7 subjects (75 Theory + 25 Internal/Practical)",
    subjects: [
      s("see-eng", "Compulsory English", 5, 62, 75, 24, 25),
      s("see-nep", "Compulsory Nepali", 5, 58, 75, 24, 25),
      s("see-mat", "Compulsory Mathematics", 5, 68, 75, 24, 25),
      s("see-sci", "Science and Technology", 5, 65, 75, 25, 25),
      s("see-soc", "Social Studies", 4, 56, 75, 24, 25),
      s("see-opt1", "Optional I (Opt. Maths / Econ)", 4, 66, 75, 24, 25),
      s("see-opt2", "Optional II (Computer / Account)", 4, 45, 50, 48, 50),
    ],
  },
  neb_science: {
    label: "NEB 11/12 Science",
    subtitle: "NEB Grade 11 & 12 Science stream · 6 subjects",
    subjects: [
      s("sc-eng", "Compulsory English", 4, 62, 75, 24, 25),
      s("sc-nep", "Compulsory Nepali", 3, 56, 75, 23, 25),
      s("sc-phy", "Physics", 5, 64, 75, 24, 25),
      s("sc-che", "Chemistry", 5, 61, 75, 24, 25),
      s("sc-mat", "Mathematics", 5, 66, 75, 24, 25),
      s("sc-opt", "Biology / Computer Science", 5, 63, 75, 24, 25),
    ],
  },
  neb_management: {
    label: "NEB 11/12 Management",
    subtitle: "NEB Grade 11 & 12 Management stream · 6 subjects",
    subjects: [
      s("mg-eng", "Compulsory English", 4, 60, 75, 24, 25),
      s("mg-nep", "Compulsory Nepali", 3, 55, 75, 23, 25),
      s("mg-soc", "Social Studies & Life Skills", 5, 58, 75, 24, 25),
      s("mg-acc", "Accounting", 5, 66, 75, 24, 25),
      s("mg-eco", "Economics", 5, 62, 75, 24, 25),
      s("mg-bus", "Business Studies / Computer", 5, 61, 75, 24, 25),
    ],
  },
};

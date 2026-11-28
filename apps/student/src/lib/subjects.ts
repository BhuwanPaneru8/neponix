import {
  Atom,
  BookText,
  Calculator,
  Globe2,
  HeartPulse,
  Landmark,
  Languages,
  type LucideIcon,
  Monitor,
  PenLine,
  Sigma,
} from "lucide-react";

export type SubjectTone = "blue" | "teal" | "violet" | "amber" | "rose" | "green";

const RULES: { match: RegExp; icon: LucideIcon; tone: SubjectTone }[] = [
  { match: /optional.*math|opt-math/, icon: Calculator, tone: "violet" },
  { match: /math|ganit/, icon: Sigma, tone: "blue" },
  { match: /science|vigyan|physics|chemistry/, icon: Atom, tone: "teal" },
  { match: /english/, icon: Languages, tone: "rose" },
  { match: /nepali/, icon: PenLine, tone: "amber" },
  { match: /social|samajik/, icon: Globe2, tone: "green" },
  { match: /health|physical|biology|bio/, icon: HeartPulse, tone: "rose" },
  { match: /computer|ict/, icon: Monitor, tone: "violet" },
  { match: /account|economics|business/, icon: Landmark, tone: "amber" },
];
const FALLBACK_TONES: SubjectTone[] = ["blue", "teal", "violet", "amber", "rose", "green"];

/** A stable icon and colour per subject, so subjects are recognisable at a glance. */
export function subjectStyle(code: string): { icon: LucideIcon; tone: SubjectTone } {
  const rule = RULES.find((r) => r.match.test(code));
  if (rule) return { icon: rule.icon, tone: rule.tone };
  let hash = 0;
  for (const ch of code) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return { icon: BookText, tone: FALLBACK_TONES[hash % FALLBACK_TONES.length] ?? "blue" };
}

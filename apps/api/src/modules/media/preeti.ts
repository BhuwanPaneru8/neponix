/**
 * Converts text extracted from PDFs typed in legacy Preeti font into Unicode Devanagari
 * for search matching (D-105). It is never displayed to students; it only feeds document search.
 */

const PRE_I = "\uE001";
const REPH = "\uE002";

const MULTI: readonly [string, string][] = [
  ["cf]", "ओ"],
  ["cf}", "औ"],
  ["cf", "आ"],
  ["O{", "ई"],
  ["P]", "ऐ"],
  ["If", "क्ष"],
  ["if", "ष"],
  ["km", "फ"],
  ["pm", "ऊ"],
];

const SINGLE: Record<string, string> = {
  // Independent vowels
  c: "अ",
  O: "इ",
  p: "उ",
  C: "ऋ",
  P: "ए",
  // Full consonants
  s: "क",
  v: "ख",
  u: "ग",
  "3": "घ",
  ª: "ङ",
  r: "च",
  "5": "छ",
  h: "ज",
  "´": "झ",
  "`": "ञ",
  "6": "ट",
  "7": "ठ",
  "8": "ड",
  "9": "ढ",
  "0": "ण्",
  t: "त",
  y: "थ",
  b: "द",
  w: "ध",
  g: "न",
  k: "प",
  a: "ब",
  e: "भ",
  d: "म",
  o: "य",
  "/": "र",
  n: "ल",
  j: "व",
  z: "श",
  ";": "स",
  x: "ह",
  q: "त्र",
  "1": "ज्ञ",
  // Half consonants & conjuncts
  S: "क्",
  V: "ख्",
  U: "ग्",
  "£": "घ्",
  R: "च्",
  H: "ज्",
  T: "त्",
  Y: "थ्",
  W: "ध्",
  G: "न्",
  K: "प्",
  ˆ: "फ्",
  A: "ब्",
  E: "भ्",
  D: "म्",
  N: "ल्",
  J: "व्",
  Z: "श्",
  i: "ष्",
  ":": "स्",
  I: "क्ष्",
  Q: "त्त",
  B: "द्य",
  "¢": "द्ध",
  å: "द्व",
  Ù: "ट्ट",
  Ú: "ठ्ठ",
  Û: "ड्ड",
  Ü: "ढ्ढ",
  "§": "ट्ट",
  "?": "रु",
  "¿": "रू",
  // Matras & modifiers
  f: "ा",
  l: PRE_I,
  L: "ी",
  "'": "ु",
  '"': "ू",
  "]": "े",
  "}": "ै",
  "+": "ं",
  F: "ँ",
  M: "ः",
  "{": REPH,
  "|": "्र",
  "\\": "्",
  // Digits
  ")": "०",
  "!": "१",
  "@": "२",
  "#": "३",
  $: "४",
  "%": "५",
  "^": "६",
  "&": "७",
  "*": "८",
  "(": "९",
  // Punctuation
  ".": "।",
  "÷": "/",
};

// Plain ASCII acronyms, 4-digit years, or separators that often sit inline in Nepali exam headers (e.g. "NEB - XII", "2081").
// Single digits like "5" (छ) or "1" (ज्ञ) are Preeti characters and must still be converted.
const PLAIN_ASCII_TOKEN = /^(?:[A-Z]{2,}(?:-[A-Z0-9]+)?|(?:19|20)\d{2}|[-–—]+)$/;

// Base Devanagari consonant range (क..ह) covers decomposed क्ष (क्‍ष), त्र (त्‍र), ज्ञ (ज्‍ञ) too.
const PRE_I_RE = new RegExp(`${PRE_I}((?:[क-ह]्)*[क-ह](?:्र)?)`, "g");
const REPH_RE = new RegExp(`((?:[क-ह]्)*[क-ह](?:्र)?(?:[ािीुूृेैोौ])*[ंँः]?)${REPH}`, "g");

function convertToken(token: string): string {
  if (!token || PLAIN_ASCII_TOKEN.test(token)) return token;
  let out = "";
  let idx = 0;
  while (idx < token.length) {
    let matched = false;
    for (const [pat, rep] of MULTI) {
      if (token.startsWith(pat, idx)) {
        out += rep;
        idx += pat.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;
    const ch = token[idx] ?? "";
    out += SINGLE[ch] ?? ch;
    idx += 1;
  }

  // Collapse half-consonant + ा (e.g. ष + ा -> ष, ण + ा -> ण) and compose ो / ौ.
  out = out.replace(/्ा/g, "").replace(/ाे/g, "ो").replace(/ाै/g, "ौ");
  // Move pre-posed short-i (l) after its consonant cluster, then move reph ({) before its syllable.
  out = out.replace(PRE_I_RE, "$1ि").replaceAll(PRE_I, "ि");
  out = out.replace(REPH_RE, "र्$1").replaceAll(REPH, "");
  return out;
}

/** Converts Preeti-encoded text into Unicode Devanagari, leaving plain acronyms/numbers intact. */
export function preetiToUnicode(input: string): string {
  return input
    .split(/(\s+)/)
    .map((part) => (/^\s+$/.test(part) ? part : convertToken(part)))
    .join("")
    .trim();
}

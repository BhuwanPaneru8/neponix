// Fair option order (D-133). Authors tend to put the right answer in the same few slots, so learners
// see the options of a multiple-choice question in a shuffled order. The order is seeded by the session
// and the question, so it stays put while a learner works (and when a mock is resumed) but changes the
// next time they practise. Answers are marked by option id, so the order never affects marking.

// Options that point at other options ("All of the above", "Both A and B", "माथिका सबै") only make
// sense in the order the author wrote, so a question with one keeps its order.
const REFERS_TO_OTHERS =
  /\b(above|below|both|neither|none of these|all of these)\b|\b[a-d]\s*(and|&|or)\s*[a-d]\b|माथि|सबै|दुवै|कुनै पनि होइन|उल्लिखित/i;

type InlineLike = { t: string; v?: string };
type OptionLike = {
  id: string;
  en?: readonly InlineLike[] | null | undefined;
  ne?: readonly InlineLike[] | null | undefined;
};

function plainText(inlines: readonly InlineLike[] | null | undefined): string {
  return (inlines ?? []).map((i) => (typeof i.v === "string" ? i.v : "")).join(" ");
}

export function refersToOthers(option: OptionLike): boolean {
  return REFERS_TO_OTHERS.test(`${plainText(option.en)} ${plainText(option.ne)}`);
}

// FNV-1a then mulberry32: small, fast and well spread for short string seeds.
function seededRandom(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function fairOrder<T extends OptionLike>(options: readonly T[] | null | undefined, seed: string): T[] {
  const list = [...(options ?? [])];
  if (list.length < 2 || list.some(refersToOthers)) return list;
  const random = seededRandom(seed);
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j] as T, list[i] as T];
  }
  return list;
}

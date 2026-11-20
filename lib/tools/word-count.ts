/**
 * Text statistics for the Word Counter.
 *
 * Conventions:
 * - Words are found with Intl.Segmenter, which understands Unicode word
 *   boundaries (including languages written without spaces). Hyphenated
 *   words and contractions such as "well-known" or "don't" follow the
 *   Unicode rules: "don't" is one word, "well-known" counts as two.
 * - Characters are counted as user-perceived characters (grapheme clusters),
 *   so an emoji or an accented letter counts as one.
 * - A paragraph is any non-empty line or block of lines separated by a line break.
 */

export interface TextStats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  /** Estimated minutes to read silently. */
  readingMinutes: number;
  /** Estimated minutes to read aloud. */
  speakingMinutes: number;
}

/** Average adult silent reading speed for non-fiction (Brysbaert, 2019). */
export const READING_WPM = 238;
/** Typical conversational speaking pace. */
export const SPEAKING_WPM = 140;

const hasSegmenter = typeof Intl !== "undefined" && "Segmenter" in Intl;

function countWords(text: string): number {
  if (hasSegmenter) {
    let n = 0;
    for (const seg of new Intl.Segmenter(undefined, { granularity: "word" }).segment(text)) {
      if (seg.isWordLike) n++;
    }
    return n;
  }
  return text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)?.length ?? 0;
}

function graphemes(text: string): string[] {
  if (hasSegmenter) {
    return Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

function countSentences(text: string): number {
  if (hasSegmenter) {
    let n = 0;
    for (const seg of new Intl.Segmenter(undefined, { granularity: "sentence" }).segment(text)) {
      if (/[\p{L}\p{N}]/u.test(seg.segment)) n++;
    }
    return n;
  }
  return text.split(/[.!?…]+(?=\s|$)/u).filter((s) => /[\p{L}\p{N}]/u.test(s)).length;
}

export function analyzeText(text: string): TextStats {
  const chars = graphemes(text);
  const words = countWords(text);
  return {
    words,
    characters: chars.length,
    charactersNoSpaces: chars.filter((c) => !/^\s+$/u.test(c)).length,
    sentences: countSentences(text),
    paragraphs: text.split(/\r?\n/).filter((line) => line.trim().length > 0).length,
    readingMinutes: words / READING_WPM,
    speakingMinutes: words / SPEAKING_WPM,
  };
}

/** Formats minutes as "Under 1 min", "3 min" or "1 hr 5 min". */
export function formatDuration(minutes: number): string {
  if (minutes === 0) return "0 min";
  if (minutes < 1) return "Under 1 min";
  const total = Math.round(minutes);
  if (total < 60) return `${total} min`;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return m ? `${h} hr ${m} min` : `${h} hr`;
}

/* ------------------------------------------------------------------------ */
/* Excluding bracketed text                                                  */
/* ------------------------------------------------------------------------ */

export type BracketKind = "round" | "square" | "curly";

export const BRACKETS: Record<BracketKind, { open: string; close: string; label: string }> = {
  round: { open: "(", close: ")", label: "(parentheses)" },
  square: { open: "[", close: "]", label: "[square brackets]" },
  curly: { open: "{", close: "}", label: "{curly braces}" },
};

export interface StripResult {
  /** The text with every matched bracketed passage removed. */
  text: string;
  /** How many top-level bracketed passages were removed. */
  removed: number;
}

/**
 * Removes text inside the chosen kinds of brackets, brackets included.
 *
 * Only matched pairs are removed: a stray "(" with no closing ")" is left
 * alone, so one typo can't silently delete the rest of a document. Nested
 * brackets are handled ("a (b (c) d) e" becomes "a e"). Each kind is matched
 * on its own, so "( [ ) ]" removes the round pair and the square pair.
 * Where a removal would leave two spaces, one is dropped; where it would join
 * two words ("word(note)next"), a space is kept between them.
 */
export function stripBracketed(text: string, kinds: readonly BracketKind[]): StripResult {
  if (kinds.length === 0 || text.length === 0) return { text, removed: 0 };

  // Find matched pairs for each kind independently.
  const ranges: [number, number][] = [];
  for (const kind of kinds) {
    const { open, close } = BRACKETS[kind];
    const stack: number[] = [];
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (c === open) stack.push(i);
      else if (c === close && stack.length > 0) {
        const start = stack.pop()!;
        ranges.push([start, i + 1]);
      }
    }
  }
  if (ranges.length === 0) return { text, removed: 0 };

  // Merge overlapping and nested ranges into top-level passages.
  ranges.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const merged: [number, number][] = [];
  for (const r of ranges) {
    const last = merged[merged.length - 1];
    if (last && r[0] < last[1]) last[1] = Math.max(last[1], r[1]);
    else merged.push([r[0], r[1]]);
  }

  const isSpace = (c: string | undefined) => c === " " || c === "\t";
  const isWordChar = (c: string | undefined) => c !== undefined && /[\p{L}\p{N}]/u.test(c);

  let out = "";
  let pos = 0;
  for (const [start, end] of merged) {
    out += text.slice(pos, start);
    const before = out[out.length - 1];
    let after = text[end];
    const lineEdge = (c: string | undefined) => c === undefined || c === "\n" || c === "\r";
    if (isSpace(before) && isSpace(after)) {
      pos = end + 1; // drop the second of the two spaces
      after = text[pos];
    } else if (lineEdge(before) && isSpace(after)) {
      pos = end + 1; // no leading space at the start of a line
      after = text[pos];
    } else {
      pos = end;
      // No trailing space at the end of a line, or before punctuation: "memory [1]." becomes "memory.".
      if (isSpace(before) && (lineEdge(after) || /[.,;:!?)\]}…]/.test(after ?? ""))) out = out.slice(0, -1);
    }
    if (isWordChar(before) && isWordChar(after)) out += " ";
  }
  out += text.slice(pos);
  return { text: out, removed: merged.length };
}

/* ------------------------------------------------------------------------ */
/* Word frequency                                                            */
/* ------------------------------------------------------------------------ */

/**
 * Common English function words, hidden when "Ignore common words" is on.
 * Short and deliberately conservative: it covers articles, pronouns,
 * auxiliary verbs, conjunctions and prepositions, not content words.
 */
export const STOP_WORDS: ReadonlySet<string> = new Set(
  (
    "a about above after again against all am an and any are as at be because been before being below between both " +
    "but by can could did do does doing down during each few for from further had has have having he her here hers " +
    "herself him himself his how i if in into is it it's its itself just me more most my myself no nor not now of off " +
    "on once only or other our ours ourselves out over own same she should so some such than that the their theirs " +
    "them themselves then there these they this those through to too under until up very was we were what when where " +
    "which while who whom why will with would you your yours yourself yourselves i'm you're he's she's we're they're " +
    "i've you've we've they've i'd you'd he'd she'd we'd they'd i'll you'll he'll she'll we'll they'll isn't aren't " +
    "wasn't weren't hasn't haven't hadn't doesn't don't didn't won't wouldn't can't cannot couldn't shouldn't let's " +
    "that's there's what's also may might must shall upon"
  ).split(" "),
);

export interface WordFrequency {
  word: string;
  count: number;
  /** Share of all counted words, 0–100. */
  percent: number;
}

export interface FrequencyResult {
  /** Most frequent first; ties are broken alphabetically. */
  rows: WordFrequency[];
  /** Number of different words (after any stop-word filtering). */
  unique: number;
  /** Total words the percentages are based on (after any stop-word filtering). */
  total: number;
}

function wordTokens(text: string): string[] {
  if (hasSegmenter) {
    const out: string[] = [];
    for (const seg of new Intl.Segmenter(undefined, { granularity: "word" }).segment(text)) {
      if (seg.isWordLike) out.push(seg.segment);
    }
    return out;
  }
  return text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? [];
}

/**
 * Counts how often each word appears. Words are found with the same rules as
 * the word count and compared without regard to capitalisation, so "The" and
 * "the" are one entry. Curly apostrophes are treated as straight ones.
 */
export function wordFrequency(text: string, { ignoreStopWords = false } = {}): FrequencyResult {
  const counts = new Map<string, number>();
  let total = 0;
  for (const token of wordTokens(text)) {
    const word = token.toLocaleLowerCase().replace(/’/g, "'");
    if (ignoreStopWords && STOP_WORDS.has(word)) continue;
    counts.set(word, (counts.get(word) ?? 0) + 1);
    total++;
  }
  const rows = Array.from(counts, ([word, count]) => ({ word, count, percent: total ? (count / total) * 100 : 0 }));
  rows.sort((a, b) => b.count - a.count || a.word.localeCompare(b.word));
  return { rows, unique: counts.size, total };
}

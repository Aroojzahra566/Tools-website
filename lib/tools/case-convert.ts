/**
 * Text case transformations for the Case Converter.
 *
 * Title Case follows a simplified headline style: every word is capitalized
 * except short articles, conjunctions and prepositions (unless they start or
 * end the text). Words already written in capitals, such as "NASA", and words
 * with capitals inside them, such as "iPhone" or "YouTube", are kept as typed
 * unless the whole input is in capitals.
 */

export type CaseMode = "upper" | "lower" | "title" | "sentence" | "capitalized" | "camel" | "snake" | "kebab";

const MINOR_WORDS = new Set([
  "a", "an", "and", "as", "at", "but", "by", "for", "from", "if", "in", "into", "nor",
  "of", "off", "on", "onto", "or", "per", "so", "than", "the", "to", "up", "via", "vs", "with", "yet",
]);

const WORD = /[\p{L}\p{N}]+(?:['’][\p{L}]+)*/gu;

function capitalize(word: string): string {
  const [first = "", ...rest] = Array.from(word);
  return first.toLocaleUpperCase() + rest.join("");
}

function isAllCaps(text: string): boolean {
  const letters = text.replace(/[^\p{L}]/gu, "");
  return letters.length > 0 && letters === letters.toLocaleUpperCase() && letters !== letters.toLocaleLowerCase();
}

/** True for words such as "iPhone", "eBay" or "YouTube" that have a capital after the first letter. */
function hasInnerCapital(word: string): boolean {
  return /\p{Lu}/u.test(Array.from(word).slice(1).join("")) && word !== word.toLocaleUpperCase();
}

/** Words to leave exactly as typed in Title Case and Capitalize Every Word. */
function keepAsTyped(word: string, keepCaps: boolean): boolean {
  return keepCaps && word.length > 1 && (isAllCaps(word) || hasInnerCapital(word));
}

function toTitleCase(text: string): string {
  const keepCaps = !isAllCaps(text);
  const lastIndex = (text.match(WORD)?.length ?? 0) - 1;
  let i = -1;

  return text.replace(WORD, (word: string, offset: number) => {
    i++;
    // Keep acronyms like "NASA" and names like "iPhone" when the input is not entirely uppercase.
    if (keepAsTyped(word, keepCaps)) return word;
    const lower = word.toLocaleLowerCase();
    // Capitalize the first word of the text and the first word after a colon or line break.
    const before = text.slice(0, offset);
    const startsPhrase = i === 0 || /[:.!?—–]\s*$|\n\s*$/u.test(before);
    // The last word of the text, or of a line, is always capitalized ("What to Look For").
    const after = text.slice(offset + word.length);
    const endsPhrase = i === lastIndex || /^[^\p{L}\p{N}\n]*\n/u.test(after);
    if (!startsPhrase && !endsPhrase && MINOR_WORDS.has(lower)) return lower;
    return capitalize(lower);
  });
}

function toSentenceCase(text: string): string {
  // Lowercase everything except acronyms ("NASA") and names with inner capitals ("iPhone"), unless the whole
  // text is in capitals, as it is when Caps Lock was left on.
  const keepCaps = !isAllCaps(text);
  const lower = text.replace(WORD, (word: string) => (keepAsTyped(word, keepCaps) ? word : word.toLocaleLowerCase()));
  // Capitalize the first letter of the text and of each sentence or line.
  // Names such as "eBay" keep their lowercase first letter even at the start of a sentence.
  let result = lower.replace(
    /(^|[.!?…]\s+|\n\s*)(["'“‘(\[]*)(\p{L}[\p{L}\p{N}]*)/gu,
    (_m, lead: string, quote: string, word: string) =>
      lead + quote + (keepAsTyped(word, keepCaps) ? word : capitalize(word)),
  );
  // The pronoun "I" and its contractions.
  result = result.replace(/(?<![\p{L}\p{N}])i(?=(?:['’](?:m|ll|d|ve|s))?(?![\p{L}\p{N}]|\.\p{L}))/gu, "I");
  return result;
}

/** Capitalizes every word, including short words such as "of" and "the". Acronyms are kept as in Title Case. */
function toCapitalizedCase(text: string): string {
  const keepCaps = !isAllCaps(text);
  return text.replace(WORD, (word: string) => (keepAsTyped(word, keepCaps) ? word : capitalize(word.toLocaleLowerCase())));
}

/**
 * Splits a line into words for programming-style names: on spaces and punctuation, and between a lowercase
 * letter or digit and an uppercase letter ("userID" → "user", "ID"). Apostrophes are dropped ("don't" → "dont").
 */
function identifierWords(line: string): string[] {
  return line
    .replace(/['’]/g, "")
    .replace(/(\p{Ll}|\p{N})(\p{Lu})/gu, "$1 $2")
    .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .map((w) => w.toLocaleLowerCase());
}

/** Applies a programming-style case to each line separately, so a list of names converts line by line. */
function perLine(text: string, join: (words: string[]) => string): string {
  return text
    .split("\n")
    .map((line) => join(identifierWords(line)))
    .join("\n");
}

export function convertCase(text: string, mode: CaseMode): string {
  switch (mode) {
    case "upper":
      return text.toLocaleUpperCase();
    case "lower":
      return text.toLocaleLowerCase();
    case "title":
      return toTitleCase(text);
    case "sentence":
      return toSentenceCase(text);
    case "capitalized":
      return toCapitalizedCase(text);
    case "camel":
      return perLine(text, (w) => w.map((x, i) => (i === 0 ? x : capitalize(x))).join(""));
    case "snake":
      return perLine(text, (w) => w.join("_"));
    case "kebab":
      return perLine(text, (w) => w.join("-"));
  }
}

import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { WordCounter } from "@/components/tools/word-counter";
import { toolMetadata } from "@/lib/metadata";
import { READING_WPM, SPEAKING_WPM } from "@/lib/tools/word-count";

export const metadata = toolMetadata("word-counter");

export default function Page() {
  return (
    <ToolPage
      slug="word-counter"
      intro="Paste or type any text to count its words, characters, sentences and paragraphs instantly, with an estimate of how long it takes to read."
      tool={<WordCounter />}
      faqs={[
        {
          question: "How long does it take to read 1,000 words?",
          answer: `About ${Math.round(1000 / READING_WPM)} minutes reading silently at ${READING_WPM} words per minute, and about ${Math.round(1000 / SPEAKING_WPM)} minutes reading aloud at ${SPEAKING_WPM} words per minute. Paste your own text above to see the estimate for its exact length.`,
        },
        {
          question: "How many words is a page?",
          answer:
            "As a rough guide, about 500 words for a single-spaced page and about 250 words for a double-spaced page, using a 12-point font and standard margins. The real figure depends on the font, spacing and layout, so check the page count in your word processor when a limit is set in pages.",
        },
        {
          question: "Does it count words in Urdu, Hindi, Arabic or Chinese?",
          answer:
            "Yes. Word boundaries come from your browser’s built-in language rules, so text in Urdu, Hindi, Arabic and most other languages that separate words with spaces is counted accurately, along with sentences ending in marks such as ۔ or ।. Chinese and Japanese don’t use spaces, so the browser splits them into dictionary words, and the result is an estimate. For those languages, the character count is often the more useful figure.",
        },
        {
          question: "Is there a limit on how much text I can paste?",
          answer:
            "There is no fixed limit. Very long documents (several hundred thousand words) may take a moment to count on slower devices, but typing stays responsive.",
        },
        {
          question: "Is my text saved or sent anywhere?",
          answer:
            "No. Counting happens in your browser. The text is not uploaded, stored or logged, and it disappears when you close or reload the page.",
        },
      ]}
    >
      <h2>How to use the word counter</h2>
      <ol>
        <li>Type in the text box, or paste text from a document, email or website.</li>
        <li>Read the live totals next to the editor. They update with every change.</li>
        <li>Use <strong>Copy text</strong> to copy your edited text, or <strong>Clear</strong> to start again.</li>
      </ol>

      <h2>What each number means</h2>
      <ul>
        <li>
          <strong>Words</strong> are found with your browser’s built-in Unicode word rules (<code>Intl.Segmenter</code>).
          Runs of letters or numbers count as words; punctuation, spaces and emoji don’t. A contraction such as
          “don’t” is one word, while a hyphenated word such as “well-known” is two.
        </li>
        <li>
          <strong>Characters</strong> include every letter, digit, punctuation mark, space, tab and line break. Emoji
          and accented letters count as one character each, matching what you see on screen.
        </li>
        <li>
          <strong>Characters (no spaces)</strong> is the same count with all whitespace removed. Some publishers and
          translators price work using this number.
        </li>
        <li>
          <strong>Sentences</strong> use your browser’s sentence rules, so a sentence usually ends at a full stop,
          question mark or exclamation mark, including marks such as ۔ or । in other scripts. A line on its own, such
          as a heading, also counts as a sentence.
        </li>
        <li>
          <strong>Paragraphs</strong> are non-empty lines, so blank lines between paragraphs don’t change the total.
        </li>
        <li>
          <strong>Reading and speaking time</strong> divide the word count by {READING_WPM} words per minute, a commonly
          cited average for adults reading non-fiction silently, and by {SPEAKING_WPM} words per minute for speaking.
          Real speed depends on the reader and the text.
        </li>
      </ul>

      <h2>Limitations</h2>
      <ul>
        <li>
          Word processors and websites use slightly different word rules, so counts can differ by a few words on long
          documents, mostly because of hyphens, numbers and symbols.
        </li>
        <li>
          Abbreviations such as “e.g.” or “Dr.” can occasionally be read as the end of a sentence, so treat the
          sentence count as a close estimate.
        </li>
        <li>
          Chinese and Japanese are written without spaces, so the browser splits them into dictionary words and the
          word count is an estimate. The character count is often more useful for those languages.
        </li>
      </ul>

      <h2>Common length limits</h2>
      <p>
        Word and character counts matter whenever a platform or assignment sets a limit. A few examples:
      </p>
      <ul>
        <li>Search result titles are often shortened after about 50–60 characters, and meta descriptions after about 150–160.</li>
        <li>Posts on X are limited to 280 characters for standard accounts.</li>
        <li>School and university essays usually set a word range, such as 1,500–2,000 words. Check whether your instructor counts headings and references.</li>
      </ul>
      <p>
        If you need to change capitalisation after editing, the <Link href="/case-converter">Case Converter</Link>{" "}
        converts text to uppercase, lowercase, title case or sentence case.
      </p>

      <h2>Example</h2>
      <p>
        The sentence <code>It’s a well-known fact: tools save time.</code> contains 8 words (“It’s” is one word,
        “well-known” is two), 40 characters including spaces, 34 without spaces, and 1 sentence.
      </p>
    </ToolPage>
  );
}

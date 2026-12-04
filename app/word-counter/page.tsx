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
      intro="Count words and characters in any text as you type, or open a PDF to count its words. See sentences, paragraphs, reading time and your most-used words, and leave bracketed text out of the count when you need to."
      guideOrder={[
        "pdf-word-counter",
        "word-counter-for-books",
        "word-counter-without-brackets",
        "how-to-count-words-and-characters",
        "online-character-counter",
        "how-to-check-word-count-on-google-docs",
      ]}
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
          question: "Can I count the words in a PDF?",
          answer:
            "Yes, if the PDF contains selectable text. Select Open PDF or text file and choose the file (up to 50 MB). Your browser extracts the text without uploading it. Scanned PDFs are images of pages, so they need OCR (text recognition) first. Headers, footers and page numbers are extracted too, so delete them if your limit leaves them out.",
        },
        {
          question: "Can I exclude text in brackets from the word count?",
          answer:
            "Yes. Under the text box, tick (parentheses), [square brackets] or {curly braces}. Text inside complete pairs of those brackets is left out of every count, and a note shows how many words were excluded. Your text itself isn’t changed.",
        },
        {
          question: "How do I find repeated words in my text?",
          answer:
            "Paste your text and scroll to the Word frequency table below the counter. It ranks every word by how often it appears. Tick Ignore common words to hide words such as “the” and “and”, so the content words you repeat most rise to the top.",
        },
        {
          question: "Can I use it to count the words in a book manuscript?",
          answer:
            "Yes. There is no length limit, so you can paste a whole manuscript or open it as a text-based PDF. Counting one chapter at a time is more useful for tracking progress and pacing. Leave out the title page, contents and acknowledgments, which publishers usually don’t include in a word count.",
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
        <li>
          Type in the text box, paste text from a document, email or website, or select{" "}
          <strong>Open PDF or text file</strong> to load a file from your device.
        </li>
        <li>Read the live totals next to the editor. They update with every change.</li>
        <li>
          Optionally, tick a bracket type under <strong>Don’t count text in</strong> to leave citations, notes or stage
          directions out of the count.
        </li>
        <li>
          Scroll down to the <strong>Word frequency</strong> table to see the words you use most.
        </li>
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
          and accented letters count as one character each, matching what you see on screen. Some platforms count
          them differently; our <Link href="/blog/online-character-counter">character counting guide</Link> explains
          why.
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
          <strong>Unique words</strong> is the number of different words, ignoring capitalisation. A higher share of
          unique words usually means more varied vocabulary.
        </li>
        <li>
          <strong>Reading and speaking time</strong> divide the word count by {READING_WPM} words per minute, a commonly
          cited average for adults reading non-fiction silently, and by {SPEAKING_WPM} words per minute for speaking.
          Real speed depends on the reader and the text.
        </li>
      </ul>

      <h2>Opening a PDF or text file</h2>
      <p>
        The <strong>Open PDF or text file</strong> button accepts PDFs and plain-text files (.txt and .md). PDFs are
        read with PDF.js, Mozilla’s open-source PDF library, which runs inside your browser, so the file is never
        uploaded. A message reports how many pages were read and warns you if any page had no selectable text.
        Headers, footers and hyphenated line breaks are extracted too; in{" "}
        <Link href="/blog/pdf-word-counter#test">our PDF test</Link> they added 3% and 30% to the count respectively.
      </p>
      <ul>
        <li>
          <strong>Scanned PDFs</strong> are pictures of pages and contain no text to count. Convert them with OCR first.
        </li>
        <li>
          <strong>Headers, footers, page numbers and footnotes</strong> are extracted as ordinary text, so a PDF often
          counts slightly higher than the original document.
        </li>
        <li>
          <strong>Password-protected PDFs</strong> can’t be opened. Open them in a PDF reader and paste the text
          instead. For Word documents, copy and paste the text.
        </li>
      </ul>
      <p>
        Our <Link href="/blog/pdf-word-counter">PDF word counter guide</Link> explains how to tidy extracted text so
        the total matches what you need to count.
      </p>

      <h2>Leaving bracketed text out of the count</h2>
      <p>
        Tick <strong>(parentheses)</strong>, <strong>[square brackets]</strong> or <strong>{"{curly braces}"}</strong>{" "}
        under the text box to exclude text inside those brackets, brackets included, from every figure. Only complete
        pairs are excluded, so an unclosed bracket can’t remove the rest of your text, and nested brackets are handled.
        This is useful for in-text citations, numbered references, stage directions and draft notes, but check whether
        your school, publisher or competition actually allows them to be excluded. See{" "}
        <Link href="/blog/word-counter-without-brackets">counting words without brackets</Link> for worked examples.
      </p>

      <h2 id="word-frequency">Word frequency counter: find your most repeated words</h2>
      <p>
        Where the word count tells you <em>how much</em> you have written, the frequency table below the counter shows{" "}
        <em>what</em> you have written: every word ranked by how often it appears, with its count and its share of all
        counted words. Capitalisation is ignored, so “The” and “the” are combined, and you can show the top 10, 25 or 50
        words. The <strong>Unique words</strong> figure shows how many different words you used.
      </p>
      <p>Here is a short paragraph with a repetition problem, and what the table shows for it:</p>
      <blockquote>
        <p>
          Our team reviewed the draft. The draft was clear, but the draft repeated the word really. Really, the team
          really liked the ending, and the team agreed the ending worked.
        </p>
      </blockquote>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Word</th>
              <th scope="col">Count</th>
              <th scope="col">All words</th>
              <th scope="col">Ignoring common words</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>the</td>
              <td>8</td>
              <td>26.7%</td>
              <td>hidden</td>
            </tr>
            <tr>
              <td>draft</td>
              <td>3</td>
              <td>10.0%</td>
              <td>16.7%</td>
            </tr>
            <tr>
              <td>really</td>
              <td>3</td>
              <td>10.0%</td>
              <td>16.7%</td>
            </tr>
            <tr>
              <td>team</td>
              <td>3</td>
              <td>10.0%</td>
              <td>16.7%</td>
            </tr>
            <tr>
              <td>ending</td>
              <td>2</td>
              <td>6.7%</td>
              <td>11.1%</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The paragraph has 30 words but only 16 different ones. “The” comes first, as it does in almost any English
        text: small function words such as <em>the</em>, <em>of</em> and <em>and</em> (called stop words) hold sentences
        together but say little. Tick <strong>Ignore common words</strong> to hide them; the percentages are then
        worked out from the 18 remaining words, and the real problem stands out: “draft”, “really” and “team” each
        appear three times in two sentences. A revision could replace one “draft” with “it”, cut “really”, and combine
        the mentions of the team.
      </p>
      <p>Ways to use it:</p>
      <ul>
        <li>
          <strong>Find habit words</strong> such as “just”, “very”, “really” or “actually”, and character names or
          filler words that appear more than you intended in fiction.
        </li>
        <li>
          <strong>Check variety in an essay.</strong> A key term used 40 times in 1,500 words may be essential or may be
          repetition; the number prompts the question, and you decide.
        </li>
        <li>
          <strong>Review web copy</strong> for accidental repetition. Don’t aim for a keyword percentage: Google’s{" "}
          <a href="https://developers.google.com/search/docs/essentials/spam-policies" rel="noopener">
            spam policies
          </a>{" "}
          name keyword stuffing as a practice that can harm a page.
        </li>
        <li>
          <strong>Study a text</strong>, such as finding the vocabulary that appears most in something you are learning
          to read in another language.
        </li>
      </ul>
      <p>
        Its limits: different forms of a word (“write”, “writes”, “writing”) are listed separately; phrases such as “in
        order to” appear only as separate words; the stop-word list is English only; and in short texts the
        percentages are noisy, since a word used twice in 50 words is already 4%. Frequency is most useful on a few
        hundred words or more. To track lengths across chapters instead, see our guide to{" "}
        <Link href="/blog/word-counter-for-books">word counts for books and manuscripts</Link>.
      </p>

      <h2>Limitations</h2>
      <ul>
        <li>
          Word processors and websites use slightly different word rules, so counts can differ by a few words on long
          documents, mostly because of hyphens, numbers and symbols. Google Docs, for example, also leaves out
          headers, footers and footnotes, as explained in our guide to{" "}
          <Link href="/blog/how-to-check-word-count-on-google-docs">checking word count in Google Docs</Link>.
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

      <h2>Examples</h2>
      <ul>
        <li>
          <strong>How words are counted:</strong> the sentence <code>It’s a well-known fact: tools save time.</code>{" "}
          contains 8 words (“It’s” is one word, “well-known” is two), 40 characters including spaces, 34 without
          spaces, and 1 sentence.
        </li>
        <li>
          <strong>An essay with citations:</strong> the passage{" "}
          <code>Recent studies (Smith, 2021; Lee &amp; Park, 2023) show that sleep affects memory [1].</code> has 13
          words. With <strong>(parentheses)</strong> and <strong>[square brackets]</strong> excluded, it has 7.
        </li>
        <li>
          <strong>A report saved as a PDF:</strong> open it with <strong>Open PDF or text file</strong>, then delete the
          repeated page headers and the reference list if your limit leaves them out. The counts update as you edit.
        </li>
        <li>
          <strong>A book chapter:</strong> paste one chapter at a time to compare chapter lengths, and check the
          frequency table for a character name or filler word that appears more often than you intended.
        </li>
      </ul>
    </ToolPage>
  );
}

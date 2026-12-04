import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { CaseConverter } from "@/components/tools/case-converter";
import { toolMetadata } from "@/lib/metadata";

export const metadata = toolMetadata("case-converter");

export default function Page() {
  return (
    <ToolPage
      slug="case-converter"
      intro="Change the capitalization of any text in one click: Title Case, Sentence case, UPPERCASE, lowercase or Capitalize Every Word, plus camelCase, snake_case and kebab-case for code, file names and URLs."
      tool={<CaseConverter />}
      faqs={[
        {
          question: "Does it work with multiple lines and paragraphs?",
          answer:
            "Yes. Line breaks and blank lines are kept. In Sentence case and Title Case, the first word of each new line is capitalized, so lists and headings on separate lines convert correctly.",
        },
        {
          question: "What is the difference between Title Case and Sentence case?",
          answer:
            "Title Case capitalizes the main words, as in “The Lord of the Rings”. Sentence case capitalizes only the first word of each sentence (and the word “I”), as in “The lord of the rings”. Sentence case is common for web headings and is how ordinary prose is written.",
        },
        {
          question: "Is Title Case the same as “proper case”?",
          answer:
            "Not quite. “Proper case”, such as Excel’s PROPER function, capitalizes every word, including “of” and “the”. This converter’s Title Case keeps short words like those lowercase in the middle of a title, which is what most style guides expect.",
        },
        {
          question: "Will it keep names and abbreviations correct?",
          answer:
            "Partly. In Title Case, words already written in capitals, such as “NASA” or “PDF”, are kept as they are unless your whole text is in capitals. Sentence case cannot know which words are names, so “london” or “nasa” will stay lowercase and need correcting by hand.",
        },
        {
          question: "Does it work with languages other than English?",
          answer:
            "UPPERCASE and lowercase work with any language that has capital letters, including accented and Cyrillic characters. The Title Case rules for small words are designed for English.",
        },
        {
          question: "Is my text stored?",
          answer: "No. Conversion happens in your browser and your text is never sent to a server.",
        },
      ]}
    >
      <h2>How to convert text case</h2>
      <ol>
        <li>Type or paste your text into the <strong>Original text</strong> box.</li>
        <li>Choose a style. The result updates instantly, and your original text is never changed.</li>
        <li>Select <strong>Copy result</strong>. To apply another conversion on top, select <strong>Use as input</strong>.</li>
      </ol>

      <h2>The styles</h2>
      <ul>
        <li>
          <strong>UPPERCASE</strong> makes every letter a capital. Useful for short labels and acronyms; long passages
          in capitals are harder to read.
        </li>
        <li>
          <strong>lowercase</strong> makes every letter small. Handy for tags, email addresses and text typed with
          Caps Lock on.
        </li>
        <li>
          <strong>Title Case</strong> capitalizes the main words. Used for headlines, book titles and headings.
        </li>
        <li>
          <strong>Sentence case</strong> capitalizes the first word of each sentence and the word “I”. This is how
          ordinary prose is written, and many websites use it for headings.
        </li>
        <li>
          <strong>Capitalize Every Word</strong> capitalizes every word, including “of” and “the”, like Excel’s{" "}
          <code>PROPER</code> function.
        </li>
        <li>
          <strong>camelCase, snake_case and kebab-case</strong> join words without spaces for variable names, database
          columns, file names and URL slugs. Each line is converted separately, so you can paste a list of names.
        </li>
      </ul>

      <h2>Before and after examples</h2>
      <p>These are the converter’s actual results for three typical inputs:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Style</th>
              <th scope="col">
                <code>THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG.</code>
              </th>
              <th scope="col">
                <code>hello world. this is a test! is it working?</code>
              </th>
              <th scope="col">
                <code>how to set up a NASA account in 5 steps</code>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Title Case</th>
              <td>The Quick Brown Fox Jumps Over the Lazy Dog.</td>
              <td>Hello World. This Is a Test! Is It Working?</td>
              <td>How to Set up a NASA Account in 5 Steps</td>
            </tr>
            <tr>
              <th scope="row">Sentence case</th>
              <td>The quick brown fox jumps over the lazy dog.</td>
              <td>Hello world. This is a test! Is it working?</td>
              <td>How to set up a NASA account in 5 steps</td>
            </tr>
            <tr>
              <th scope="row">lowercase</th>
              <td>the quick brown fox jumps over the lazy dog.</td>
              <td>hello world. this is a test! is it working?</td>
              <td>how to set up a nasa account in 5 steps</td>
            </tr>
            <tr>
              <th scope="row">kebab-case</th>
              <td>the-quick-brown-fox-jumps-over-the-lazy-dog</td>
              <td>hello-world-this-is-a-test-is-it-working</td>
              <td>how-to-set-up-a-nasa-account-in-5-steps</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The third example shows what the converter can and can’t judge. Title Case and Sentence case keep “NASA”
        because it was typed in capitals, but Title Case writes “Set up” where many style guides would capitalize
        “Up”, because “up” is on the list of small words and the converter can’t tell it is part of the verb “set
        up”. In the first example, the whole text is in capitals, so nothing can be kept as an acronym.
      </p>

      <h2>How Title Case decides which words to capitalize</h2>
      <ul>
        <li>
          The first and last words of each line are always capitalized, as is the first word after a colon, a full
          stop, a question or exclamation mark, or a dash.
        </li>
        <li>
          These short words stay lowercase anywhere else: a, an, and, as, at, but, by, for, from, if, in, into, nor,
          of, off, on, onto, or, per, so, than, the, to, up, via, vs, with and yet.
        </li>
        <li>
          Words already written entirely in capitals, such as “PDF” or “UK”, and names with capitals inside them, such as
          “iPhone”, “eBay” or “YouTube”, are kept as typed, unless your whole text is in capitals. In that case
          everything is converted, because the tool can’t tell acronyms from shouting.
        </li>
      </ul>
      <p>
        This is a simplified headline style. AP, Chicago, APA and MLA each have their own rules for short words, so
        check the guide you follow for important titles. Our guide to{" "}
        <Link href="/blog/what-words-not-to-capitalize-in-a-title">words not to capitalize in a title</Link> compares
        them, and the <Link href="/blog/what-is-a-capitalization-converter#limits">capitalization converter guide</Link> lists the words worth
        checking after you convert.
      </p>

      <h2>Limitations of automatic conversion</h2>
      <p>
        Software can’t reliably tell whether a word is a name, a brand or an abbreviation. Expect to review the result
        for proper nouns typed in lowercase (people, places, days and months), brand names typed without their
        capitals (“iphone” can’t be recognised, although “iPhone” typed correctly is kept), and abbreviations followed by full stops, such as “e.g.”, which Sentence case can mistake for the end of a
        sentence.
      </p>
      <p>
        Your original text is never changed by switching styles, so you can compare styles before copying. To check
        the length of your text, use the <Link href="/word-counter">Word Counter</Link>.
      </p>
      <p>
        For examples of each style, how title case rules differ between APA, AP and Chicago, and how to change case in
        Word, Google Docs and Excel, read{" "}
        <Link href="/blog/what-is-a-capitalization-converter">what a capitalization converter does</Link>.
      </p>
    </ToolPage>
  );
}

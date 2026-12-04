import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { WordCounter } from "@/components/tools/word-counter";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "word-counter-without-brackets";
export const metadata = postMetadata(SLUG);

const s = {
  why: "Why exclude bracketed text from a word count?",
  types: "Parentheses, square brackets and curly braces",
  example: "How much difference it makes: a worked example",
  how: "How to count words without brackets",
  rules: "How the exclusion works",
  manual: "Doing it manually in Word or Google Docs",
  check: "Check the rules before you exclude anything",
  faq: "Frequently asked questions",
};

const sample =
  "Recent studies (Smith, 2021; Lee & Park, 2023) show that sleep affects memory [1]. Students who slept eight hours (compared with five) recalled more words.";
const script = "ANNA: (quietly) I didn’t think you’d come. [Pause.] Why now?\nBEN: (sitting) Because I owe you an answer.";

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)} tool={<WordCounter />}>
      <p>
        A word counter without brackets counts only the main text and leaves out anything inside parentheses ( ),
        square brackets [ ] or curly braces {"{ }"}. Writers use it when a limit applies to their own words but not to
        citations, stage directions, translator’s notes or placeholders.
      </p>
      <p>
        The counter above has this built in, as does the{" "}
        <Link href="/word-counter">QuickToolsWorld Word Counter</Link> page. Paste your text, then tick the bracket
        types you want to leave out under <strong>Don’t count text in</strong>. Every count updates to
        reflect the remaining text, and a note tells you how many passages and words were excluded. This guide
        explains when excluding bracketed text makes sense, how it changes the count, and how to do it by hand if you
        prefer.
      </p>

      <h2 id="why">{s.why}</h2>
      <p>Bracketed text is often material that sits outside the writing being measured:</p>
      <ul>
        <li>
          <strong>In-text citations.</strong> Academic styles such as APA and Harvard put author and year in
          parentheses, for example “(Smith, 2021)”. Some instructors and journals exclude citations from the word
          limit; many don’t.
        </li>
        <li>
          <strong>Numbered references</strong> such as “[1]” or “[4–6]”, common in science and engineering.
        </li>
        <li>
          <strong>Scripts and screenplays,</strong> where stage directions in parentheses or brackets, such as
          “(quietly)” or “[Pause.]”, aren’t spoken lines.
        </li>
        <li>
          <strong>Transcripts,</strong> which use notes such as “[inaudible]” or “[laughs]”.
        </li>
        <li>
          <strong>Editorial and draft notes,</strong> such as “[sic]”, “[TK]” or “[check this date]”.
        </li>
        <li>
          <strong>Templates and placeholders,</strong> such as “Dear {"{first_name}"}”, where the final wording isn’t
          known yet.
        </li>
      </ul>

      <h2 id="types">{s.types}</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Bracket</th>
              <th scope="col">Also called</th>
              <th scope="col">Typical content</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>( )</code></td>
              <td>Parentheses, round brackets</td>
              <td>Citations, asides, stage directions, abbreviations being defined</td>
            </tr>
            <tr>
              <td><code>[ ]</code></td>
              <td>Square brackets</td>
              <td>Numbered references, editorial insertions, transcript notes, draft notes</td>
            </tr>
            <tr>
              <td><code>{"{ }"}</code></td>
              <td>Curly braces</td>
              <td>Template placeholders, code, variables</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Choose only the types that match your situation. Parentheses are also used for ordinary asides that are part
        of your writing, so excluding them removes those words too.
      </p>

      <h2 id="example">{s.example}</h2>
      <p>Take this short passage from a student essay:</p>
      <blockquote>
        <p>{sample}</p>
      </blockquote>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Setting</th>
              <th scope="col">Words counted</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Count everything</td>
              <td>24</td>
            </tr>
            <tr>
              <td>Exclude [square brackets] only</td>
              <td>23</td>
            </tr>
            <tr>
              <td>Exclude (parentheses) only</td>
              <td>16</td>
            </tr>
            <tr>
              <td>Exclude both</td>
              <td>15</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Excluding both leaves: “Recent studies show that sleep affects memory. Students who slept eight hours recalled
        more words.” Notice that the parentheses removed two different things: a citation and an aside, “(compared
        with five)”, that is part of the writer’s own argument. If only citations are excluded under your rules, you
        would need to count that aside back in.
      </p>
      <p>Here is a second example, a few lines from a script:</p>
      <pre>
        <code>{script}</code>
      </pre>
      <p>
        Counting everything gives 18 words. Excluding parentheses and square brackets gives 15, the spoken dialogue
        plus the two character names. Character names in capitals are outside the brackets, so they still count.
      </p>


      <h2 id="how">{s.how}</h2>
      <ol>
        <li>
          Paste your text into the counter at the top of this page, or open a PDF or text file.
        </li>
        <li>
          Under the text box, find <strong>Don’t count text in</strong>.
        </li>
        <li>
          Tick <strong>(parentheses)</strong>, <strong>[square brackets]</strong>, <strong>{"{curly braces}"}</strong>,
          or any combination.
        </li>
        <li>
          Read the updated totals. The note under the options says, for example, “Leaving out 3 bracketed passages (9
          words).”
        </li>
        <li>Untick the options at any time to return to the full count. Your text itself is never changed.</li>
      </ol>
      <p>
        The exclusion applies to every figure: words, characters, sentences, reading time, unique words and the{" "}
        <Link href="/word-counter#word-frequency">word frequency table</Link>.
      </p>

      <h2 id="rules">{s.rules}</h2>
      <ul>
        <li>
          <strong>The brackets are removed along with their contents.</strong> Spacing is tidied so that removing a
          passage doesn’t leave double spaces or join two words together.
        </li>
        <li>
          <strong>Only complete pairs are excluded.</strong> A stray “(” without a matching “)” is left alone, so a
          typo can’t wipe out the rest of your document. If the count doesn’t change as expected, look for a missing
          closing bracket.
        </li>
        <li>
          <strong>Nested brackets are handled.</strong> In “a (b (c) d) e”, everything from the first “(” to the last
          “)” is excluded.
        </li>
        <li>
          <strong>Each bracket type is matched separately.</strong> Ticking parentheses has no effect on square
          brackets, and the other way around.
        </li>
        <li>
          <strong>Brackets across paragraphs are included.</strong> If a parenthesis opens in one paragraph and closes
          in the next, everything between them is excluded, which is usually a sign of a missing bracket worth fixing.
        </li>
      </ul>
      <p>We ran each rule through the counter’s own code to show exactly what happens:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Text (option ticked)</th>
              <th scope="col">Text that is counted</th>
              <th scope="col">Words</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                The results (see Table 2 were clear and the trend continued. <em>(parentheses)</em>
              </td>
              <td>Unchanged: the “(” has no partner</td>
              <td>11 → 11</td>
            </tr>
            <tr>
              <td>
                Sales rose (mainly in March (after the launch) and April) overall. <em>(parentheses)</em>
              </td>
              <td>Sales rose overall.</td>
              <td>11 → 3</td>
            </tr>
            <tr>
              <td>
                Use the [draft] figures (not the final ones). <em>[square brackets]</em>
              </td>
              <td>Use the figures (not the final ones).</td>
              <td>8 → 7</td>
            </tr>
            <tr>
              <td>
                The project began (as planned ⏎⏎ in May) and finished early. <em>(parentheses)</em>
              </td>
              <td>The project began and finished early.</td>
              <td>10 → 6</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The first row is the safety rule at work: a missing “)” means nothing is removed, so the count doesn’t
        suddenly drop. The last row shows why a bracket that spans a paragraph break deserves a second look: four words
        across two paragraphs disappeared, which is right only if the bracket really was meant to close there.
      </p>

      <h2 id="manual">{s.manual}</h2>
      <p>
        Microsoft Word and Google Docs count everything, including bracketed text. To exclude it there, remove the
        bracketed text from a <strong>copy</strong> of your document with Find and Replace, then check the word count.
        Never do this on your only copy.
      </p>
      <ul>
        <li>
          <strong>Microsoft Word:</strong> open Replace, select <strong>More</strong>, tick{" "}
          <strong>Use wildcards</strong>, enter <code>\(*\)</code> in “Find what” and leave “Replace with” empty. Use{" "}
          <code>\[*\]</code> for square brackets. Wildcards don’t handle nested brackets, so check the result.
        </li>
        <li>
          <strong>Google Docs:</strong> open <strong>Edit › Find and replace</strong>, tick{" "}
          <strong>Match using regular expressions</strong>, and search for <code>\([^)]*\)</code> (or{" "}
          <code>\[[^\]]*\]</code> for square brackets), replacing it with nothing.
        </li>
      </ul>
      <p>
        The built-in option in the Word Counter is quicker and leaves your text untouched, but these methods are
        handy if your text has to stay in a word processor. For more on how Google Docs counts words, see our{" "}
        <Link href="/blog/how-to-check-word-count-on-google-docs">Google Docs word count guide</Link>.
      </p>

      <h2 id="check">{s.check}</h2>
      <p>
        Excluding text is only legitimate when the person setting the limit allows it. Before relying on a reduced
        count:
      </p>
      <ul>
        <li>Read the assignment, journal or competition guidelines for what counts toward the limit.</li>
        <li>
          Ask if it isn’t stated. Policies on in-text citations, footnotes and quotations vary between institutions
          and even between courses.
        </li>
        <li>Report the count the way the guidelines ask, and be ready to show how you arrived at it.</li>
      </ul>
      <p>
        If you are writing a book manuscript, draft notes in brackets are a good candidate for exclusion while you
        track progress. Our <Link href="/blog/word-counter-for-books">word counter for books</Link> guide covers
        manuscript counts in more detail.
      </p>

      <ArticleFaq
        items={[
          {
            q: "How do I count words without the text in brackets?",
            a: "Paste your text into the QuickToolsWorld Word Counter and tick (parentheses), [square brackets] or {curly braces} under Don’t count text in. All counts update to exclude that text, and your original text is not changed.",
          },
          {
            q: "Do in-text citations count toward a word limit?",
            a: "It depends on your institution or publisher. Some exclude citations in parentheses, while many include them. Check your guidelines or ask before excluding them.",
          },
          {
            q: "Does Microsoft Word count words in parentheses?",
            a: "Yes. Word counts all text, including text in brackets. To leave it out, remove it from a copy of the document with a wildcard Find and Replace, or use a counter with a bracket-exclusion option.",
          },
          {
            q: "What happens if a bracket isn’t closed?",
            a: "The QuickToolsWorld Word Counter only excludes complete pairs. A bracket without a partner is left in the count, so an accidental typo can’t remove the rest of your text.",
          },
          {
            q: "Can I exclude only square brackets and keep parentheses?",
            a: "Yes. Each bracket type has its own option, so you can exclude any combination of parentheses, square brackets and curly braces.",
          },
        ]}
      />

      <p>
        Try it with your own text in the <Link href="/word-counter">free Word Counter</Link>, or explore{" "}
        <Link href="/tools">all of our tools</Link>.
      </p>
    </ArticleLayout>
  );
}

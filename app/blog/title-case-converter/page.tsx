import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { ToolCallout } from "@/components/blog/tool-callout";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "title-case-converter";
export const metadata = postMetadata(SLUG);

const s = {
  what: "What title case means",
  compare: "Title case compared with other styles",
  how: "How a title case converter decides",
  steps: "How to convert a heading",
  examples: "Before-and-after examples",
  styles: "Title case styles don’t all agree",
  fix: "Words to check after converting",
  choose: "Title case or sentence case?",
  faq: "Frequently asked questions",
};

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)}>
      <p>
        A title case converter capitalizes the main words of a heading and leaves short words such as “a”, “of” and
        “the” in lowercase. Paste <code>a guide to the best apps for remote work</code> and you get{" "}
        <code>A Guide to the Best Apps for Remote Work</code>. You then copy the result and check the few words a
        converter can’t judge, such as brand names.
      </p>
      <p>
        This guide shows how converters make their decisions, gives before-and-after examples, explains where AP,
        Chicago, APA and MLA disagree, and lists the words worth checking before you publish.
      </p>

      <ToolCallout tool="case-converter">
        Paste one heading or a whole list, select Title Case and copy the result. Your text isn’t uploaded.
      </ToolCallout>

      <h2 id="what">{s.what}</h2>
      <p>
        Title case is the capitalization style used for many book titles, headlines and headings. The important words,
        such as nouns, verbs, adjectives, adverbs and pronouns, start with a capital letter. Minor words, usually
        articles, short conjunctions and short prepositions, stay lowercase unless they are the first or last word.
      </p>
      <p>
        Capitalizing every word is a different style, sometimes called “start case”. It is what
        Excel’s <code>PROPER</code> function and the Title Case option in Google Docs produce. Compare “The Lord Of The
        Rings” with the title-case “The Lord of the Rings”.
      </p>

      <h2 id="compare">{s.compare}</h2>
      <p>One heading, converted into each style:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Style</th>
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Title case</td>
              <td>
                <code>A Guide to the Best Apps for Remote Work</code>
              </td>
            </tr>
            <tr>
              <td>Every word capitalized</td>
              <td>
                <code>A Guide To The Best Apps For Remote Work</code>
              </td>
            </tr>
            <tr>
              <td>Sentence case</td>
              <td>
                <code>A guide to the best apps for remote work</code>
              </td>
            </tr>
            <tr>
              <td>Uppercase</td>
              <td>
                <code>A GUIDE TO THE BEST APPS FOR REMOTE WORK</code>
              </td>
            </tr>
            <tr>
              <td>Lowercase</td>
              <td>
                <code>a guide to the best apps for remote work</code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        For when to use each style, and how to change case in Word, Google Docs and Excel, see{" "}
        <Link href="/blog/what-is-a-capitalization-converter">what a capitalization converter does</Link>.
      </p>

      <h2 id="how">{s.how}</h2>
      <p>
        A converter can’t understand grammar the way an editor does, so it follows a set of rules. The{" "}
        <Link href="/case-converter">QuickToolsWorld Case Converter</Link> works like this:
      </p>
      <ol>
        <li>It splits the text into words. Hyphens separate words, so each part of “state-of-the-art” is checked.</li>
        <li>It lowercases every word, except words already written entirely in capitals, such as “NASA” or “PDF”.</li>
        <li>
          It capitalizes the first letter of each word, unless the word is on its list of minor words: a, an, and, as,
          at, but, by, for, from, if, in, into, nor, of, off, on, onto, or, per, so, than, the, to, up, via, vs, with
          and yet.
        </li>
        <li>
          It always capitalizes the first and last word of each line, and the first word after a colon, full stop,
          question mark, exclamation mark or dash, even if it is a minor word.
        </li>
      </ol>
      <p>
        If your whole text is in capitals, the converter can’t tell acronyms from ordinary words, so it converts every
        word. Check acronyms afterwards.
      </p>

      <h2 id="steps">{s.steps}</h2>
      <ol>
        <li>
          Open the <Link href="/case-converter">Case Converter</Link>.
        </li>
        <li>
          Paste your heading into the <strong>Original text</strong> box. To convert several headings at once, put each
          one on its own line.
        </li>
        <li>
          Select <strong>Title Case</strong>. The result appears immediately.
        </li>
        <li>Check proper nouns, brand names and phrasal verbs (see below).</li>
        <li>
          Select <strong>Copy result</strong> and paste the heading where you need it.
        </li>
      </ol>
      <p>
        Line breaks are kept, and each line is treated as a separate title. For example, these three lines:
      </p>
      <pre>
        <code>{"what to look for\nwhere to go from here\nthe best tools to work with"}</code>
      </pre>
      <p>become:</p>
      <pre>
        <code>{"What to Look For\nWhere to Go from Here\nThe Best Tools to Work With"}</code>
      </pre>
      <p>
        “For” and “With” are capitalized because they end their lines, while “from” stays lowercase in the middle of
        one.
      </p>

      <h2 id="examples">{s.examples}</h2>
      <p>These are the converter’s actual results:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Original</th>
              <th scope="col">Title Case result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>10 tips for writing better email subject lines</code>
              </td>
              <td>
                <code>10 Tips for Writing Better Email Subject Lines</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>the beginner&apos;s guide to investing in index funds</code>
              </td>
              <td>
                <code>The Beginner&apos;s Guide to Investing in Index Funds</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>HOW TO WRITE A COVER LETTER THAT GETS NOTICED</code>
              </td>
              <td>
                <code>How to Write a Cover Letter That Gets Noticed</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>results: what we learned from the 2026 survey</code>
              </td>
              <td>
                <code>Results: What We Learned from the 2026 Survey</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>state-of-the-art tools for small teams</code>
              </td>
              <td>
                <code>State-of-the-Art Tools for Small Teams</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>learning to code over the summer</code>
              </td>
              <td>
                <code>Learning to Code Over the Summer</code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Notice that short verbs and pronouns such as “Is”, “It” and “We” are capitalized: they are major words even
        though they are short. “That” is capitalized too, as most styles expect for a word of four letters.
      </p>

      <h2 id="styles">{s.styles}</h2>
      <p>
        Style guides agree on the basics: capitalize the first and last words and all major words, and lowercase
        articles. They disagree mostly about prepositions:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Style guide</th>
              <th scope="col">Prepositions in the middle of a title</th>
              <th scope="col">“walking through the city with a camera”</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>AP and APA</td>
              <td>Lowercase if three letters or fewer; capitalize if four or more</td>
              <td>Walking Through the City With a Camera</td>
            </tr>
            <tr>
              <td>Chicago (18th edition)</td>
              <td>Lowercase if four letters or fewer; capitalize if five or more</td>
              <td>Walking Through the City with a Camera</td>
            </tr>
            <tr>
              <td>MLA</td>
              <td>Lowercase, whatever their length</td>
              <td>Walking through the City with a Camera</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Our converter gives “Walking Through the City with a Camera”, which matches Chicago here. Its list of minor words
        is a simplified, general-purpose set, so it doesn’t follow any one guide exactly. If you must follow AP or APA,
        capitalize “from”, “into”, “onto” and “with” after converting. For MLA, lowercase longer prepositions such as
        “through” and “about”.
      </p>
      <p>
        For the full rules, including conjunctions, “to” and “as”, and hyphenated words, read{" "}
        <Link href="/blog/what-words-not-to-capitalize-in-a-title">which words not to capitalize in a title</Link>.
      </p>

      <h2 id="fix">{s.fix}</h2>
      <ul>
        <li>
          <strong>Phrasal verbs.</strong> In “How to Set up a Home Office”, the converter lowercases “up” because it is
          usually a preposition. Here it is part of the verb “set up”, and most styles write “Set Up”. The same applies
          to “Log In”, “Turn Off” and “Back Up”.
        </li>
        <li>
          <strong>Brand names with unusual capitals.</strong> “my new iphone” becomes “My New Iphone”. Correct it to
          “iPhone”. The same goes for names such as “eBay” or “YouTube”.
        </li>
        <li>
          <strong>Short words used as adverbs.</strong> In “Why Is It so Hard to Say No?”, “so” is an adverb, and
          most styles would capitalize it.
        </li>
        <li>
          <strong>Acronyms in all-caps input.</strong> When the whole text is in capitals, “NASA” becomes “Nasa”.
        </li>
        <li>
          <strong>Words after an abbreviation.</strong> A full stop in “vs.” or “e.g.” is treated like the end of a
          sentence, so the next word is capitalized.
        </li>
      </ul>

      <h2 id="choose">{s.choose}</h2>
      <p>
        Title case is traditional for book, film and article titles, and many publications use it for headlines. Many
        websites and apps use sentence case for headings instead, because it is easier to read and to apply
        consistently: the Microsoft and Google developer style guides both recommend it. Either is fine for a blog or
        website. What matters is choosing one and using it for every heading.
      </p>

      <ArticleFaq
        items={[
          {
            q: "What is a title case converter?",
            a: "It is a tool that rewrites text in title case: it capitalizes the main words and keeps short words such as “a”, “and”, “of” and “the” lowercase, except at the start or end. You paste a heading, choose Title Case and copy the result.",
          },
          {
            q: "Does the converter follow AP or Chicago style?",
            a: "Neither exactly. It uses a general-purpose list of minor words. For prepositions its results usually match Chicago’s 18th edition. For AP or APA, capitalize four-letter prepositions such as “from” and “with” after converting.",
          },
          {
            q: "Should prepositions be capitalized in a title?",
            a: "It depends on the style guide. AP and APA capitalize prepositions of four letters or more. Chicago’s 18th edition capitalizes them from five letters. MLA lowercases all prepositions in the middle of a title.",
          },
          {
            q: "Can I convert several headings at once?",
            a: "Yes. Put each heading on its own line. The converter treats each line as a separate title, so the first and last word of every line is capitalized.",
          },
          {
            q: "Why did my brand name come out wrong?",
            a: "A converter only knows general rules, not names. Brand names with unusual capitals, such as iPhone or eBay, need correcting by hand after conversion. Acronyms are kept as long as the rest of the text isn’t in capitals.",
          },
        ]}
      />

      <p>
        Ready to convert a heading? Open the <Link href="/case-converter">title case converter</Link>, or find more
        writing tools on the <Link href="/tools">tools page</Link>.
      </p>
    </ArticleLayout>
  );
}

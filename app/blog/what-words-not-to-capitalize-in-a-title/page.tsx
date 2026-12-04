import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { ToolCallout } from "@/components/blog/tool-callout";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "what-words-not-to-capitalize-in-a-title";
export const metadata = postMetadata(SLUG);

const s = {
  summary: "The words usually left lowercase",
  articles: "Articles: a, an and the",
  conjunctions: "Conjunctions",
  prepositions: "Prepositions: where style guides differ",
  special: "Special cases: to, as and short major words",
  positions: "First words, last words and subtitles",
  hyphens: "Hyphenated words",
  table: "Style guide comparison",
  examples: "Before-and-after examples",
  converter: "We ran eight titles through a converter: what each style still needs",
  checklist: "A quick checklist",
  faq: "Frequently asked questions",
};

/**
 * Case Converter output (Title Case) on December 1, 2026, and the words each style guide would change.
 * [input, converter output, AP fix, APA fix, Chicago fix, MLA fix]; "—" means no change.
 */
const converterRows: [string, string, string, string, string, string][] = [
  ["how to set up a home office", "How to Set up a Home Office", "Up", "Up", "Up", "Up"],
  ["a guide to living with less", "A Guide to Living with Less", "With", "With", "—", "—"],
  ["walking through the city with a camera", "Walking Through the City with a Camera", "With", "With", "—", "through"],
  ["what to do if your laptop won’t start", "What to Do if Your Laptop Won’t Start", "—", "—", "If", "If"],
  ["lessons from a year without social media", "Lessons from a Year Without Social Media", "From", "From", "—", "without"],
  ["the story behind the songs from the album", "The Story Behind the Songs from the Album", "From", "From", "—", "behind"],
  ["notes on cooking over an open fire", "Notes on Cooking Over an Open Fire", "—", "—", "over", "over"],
  ["why we like stories", "Why We Like Stories", "—", "—", "—", "—"],
];

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)}>
      <p>
        In title case, the words normally left lowercase are <strong>articles</strong> (a, an, the),{" "}
        <strong>coordinating conjunctions</strong> such as and, but and or, and <strong>short prepositions</strong> such
        as at, by, in, of, on and to. They are capitalized when they are the first or last word of the title. Everything
        else, including short verbs like “Is” and pronouns like “It”, is capitalized.
      </p>
      <p>
        That is the common core, but it is not a universal rule. AP, APA, Chicago and MLA disagree mainly about longer
        prepositions. This guide explains each group of words, the exceptions, and how the four main style guides
        differ, with examples you can compare.
      </p>

      <h2 id="summary">{s.summary}</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Word type</th>
              <th scope="col">Examples</th>
              <th scope="col">In the middle of a title</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Articles</td>
              <td>a, an, the</td>
              <td>Lowercase in all major styles</td>
            </tr>
            <tr>
              <td>Coordinating conjunctions</td>
              <td>and, but, or, nor</td>
              <td>Lowercase in all major styles</td>
            </tr>
            <tr>
              <td>Short prepositions</td>
              <td>at, by, for, in, of, off, on, to, up</td>
              <td>Lowercase in all major styles (unless used as an adverb)</td>
            </tr>
            <tr>
              <td>Longer prepositions</td>
              <td>from, into, with, about, between, through</td>
              <td>Depends on the style guide</td>
            </tr>
            <tr>
              <td>Verbs, nouns, pronouns, adjectives, adverbs</td>
              <td>is, be, go, it, his, now, very</td>
              <td>Capitalized, however short</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="articles">{s.articles}</h2>
      <p>
        Every major style lowercases “a”, “an” and “the” inside a title: “The Catcher in the Rye”, “A Tale of Two
        Cities”. They are capitalized only as the first word, the last word or, in most styles, the first word of a
        subtitle after a colon.
      </p>

      <h2 id="conjunctions">{s.conjunctions}</h2>
      <p>
        <strong>Coordinating conjunctions</strong> join words or clauses of equal weight. “And”, “but”, “or” and “nor”
        are lowercase in every major style: “Pride and Prejudice”, “War and Peace”. “For”, “so” and “yet” are also
        usually lowercase when they act as conjunctions, although guides treat them slightly differently.
      </p>
      <p>
        <strong>Subordinating conjunctions</strong>, such as because, although, when, while, that and unless, introduce a
        dependent clause. Most styles capitalize them: “What Happens When You Stop Trying”. Short ones are where the
        guides differ: APA lowercases conjunctions of three letters or fewer, so it writes “if” and “as” in lowercase,
        while Chicago capitalizes “If”.
      </p>

      <h2 id="prepositions">{s.prepositions}</h2>
      <p>
        Prepositions, such as in, on, with, from, about and through, cause the most disagreement. The deciding factor is
        usually length:
      </p>
      <ul>
        <li>
          <strong>AP:</strong> capitalizes words of four or more letters, so prepositions such as “With”, “From”,
          “Into” and “About” take a capital. Prepositions of three letters or fewer stay lowercase.
        </li>
        <li>
          <strong>APA:</strong> the same threshold. Words of four letters or more are capitalized, and short
          prepositions stay lowercase. See{" "}
          <a href="https://apastyle.apa.org/style-grammar-guidelines/capitalization/title-case" rel="noopener">
            APA’s title case guidelines
          </a>
          .
        </li>
        <li>
          <strong>Chicago:</strong> the 18th edition of <em>The Chicago Manual of Style</em> (2024) lowercases
          prepositions of four letters or fewer and capitalizes those of five or more. So “with” and “from” are
          lowercase, but “About”, “Among” and “Through” are capitalized. Earlier editions lowercased prepositions of any
          length, so older Chicago-style titles may look different.
        </li>
        <li>
          <strong>MLA:</strong> lowercases prepositions in the middle of a title, whatever their length, so even
          “between” and “through” stay lowercase.
        </li>
      </ul>
      <p>
        There is one exception in every style. If a word that is normally a preposition works as an adverb or as part
        of a phrasal verb, it is capitalized: “How to Set Up a Router”, “Logging In”, “Turn Off the Lights”. Compare
        “Up the River”, where “up” is a preposition, with “Speak Up”, where it is part of the verb.
      </p>

      <h2 id="special">{s.special}</h2>
      <ul>
        <li>
          <strong>“To”</strong> is lowercase in the middle of a title in all four styles, whether it is a preposition
          (“Back to School”) or part of a verb (“How to Cook Rice”).
        </li>
        <li>
          <strong>“As”</strong> is lowercase in AP, APA and Chicago because of its length or function.
        </li>
        <li>
          <strong>Short major words</strong> are capitalized even though they look minor. Writers often lowercase “Is”,
          “Be”, “Are”, “It”, “Its”, “His” and “Our” by mistake. Correct: “What Is Title Case?” and “Why It Matters”.
        </li>
        <li>
          <strong>Words that change role.</strong> “Like” is a preposition in “Live Like a Local”, where Chicago and
          MLA would lowercase it, but a verb in “Why We Like Stories”, where it is always capitalized.
        </li>
      </ul>

      <h2 id="positions">{s.positions}</h2>
      <p>All four styles agree on positions:</p>
      <ul>
        <li>
          <strong>The first word</strong> is always capitalized: “A Room of One’s Own”.
        </li>
        <li>
          <strong>The last word</strong> is always capitalized, even if it is a minor word: “What Dreams Are Made Of”.
        </li>
        <li>
          <strong>The first word of a subtitle</strong>, after a colon, is capitalized: “Grit: The Power of Passion and
          Perseverance”. APA also capitalizes the first word after a dash.
        </li>
      </ul>

      <h2 id="hyphens">{s.hyphens}</h2>
      <p>
        Styles differ here too. APA capitalizes both parts of a hyphenated major word, as in “Self-Report”. Chicago
        capitalizes the first part and any later parts except articles, prepositions and coordinating conjunctions, so
        it writes “State-of-the-Art Design”. When in doubt, check your style guide’s own examples.
      </p>

      <h2 id="table">{s.table}</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Words</th>
              <th scope="col">AP</th>
              <th scope="col">APA</th>
              <th scope="col">Chicago (18th ed.)</th>
              <th scope="col">MLA</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">a, an, the</th>
              <td>lower</td>
              <td>lower</td>
              <td>lower</td>
              <td>lower</td>
            </tr>
            <tr>
              <th scope="row">and, but, or, nor</th>
              <td>lower</td>
              <td>lower</td>
              <td>lower</td>
              <td>lower</td>
            </tr>
            <tr>
              <th scope="row">at, by, in, of, on, to</th>
              <td>lower</td>
              <td>lower</td>
              <td>lower</td>
              <td>lower</td>
            </tr>
            <tr>
              <th scope="row">from, into, onto, over, with</th>
              <td>Capital</td>
              <td>Capital</td>
              <td>lower</td>
              <td>lower</td>
            </tr>
            <tr>
              <th scope="row">about, after, among, under, through</th>
              <td>Capital</td>
              <td>Capital</td>
              <td>Capital</td>
              <td>lower</td>
            </tr>
            <tr>
              <th scope="row">because, although, when, that</th>
              <td>Capital</td>
              <td>Capital</td>
              <td>Capital</td>
              <td>Capital</td>
            </tr>
            <tr>
              <th scope="row">is, be, it, his, our</th>
              <td>Capital</td>
              <td>Capital</td>
              <td>Capital</td>
              <td>Capital</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        This table covers the general rules for titles of works and headings. AP uses a different approach for news
        headlines, which are written in sentence case. Each guide also has exceptions and edge cases, so check the
        current edition you are required to follow for anything important.
      </p>

      <h2 id="examples">{s.examples}</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Style</th>
              <th scope="col">“the story behind the songs from the album”</th>
              <th scope="col">“a guide to living with less”</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>AP and APA</td>
              <td>The Story Behind the Songs From the Album</td>
              <td>A Guide to Living With Less</td>
            </tr>
            <tr>
              <td>Chicago (18th ed.)</td>
              <td>The Story Behind the Songs from the Album</td>
              <td>A Guide to Living with Less</td>
            </tr>
            <tr>
              <td>MLA</td>
              <td>The Story behind the Songs from the Album</td>
              <td>A Guide to Living with Less</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        In every style, “the”, “to” and the other short words stay lowercase, and the major words are capitalized. Only
        the prepositions “behind”, “from” and “with” change.
      </p>

      <h2 id="converter">{s.converter}</h2>
      <p>
        Automatic converters can only apply one set of rules. To see how much hand-correction each style needs, we
        converted eight everyday titles with our <Link href="/case-converter">Case Converter</Link> and listed the words
        each guide would still change, using the rules in the table above:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Converter result</th>
              <th scope="col">AP</th>
              <th scope="col">APA</th>
              <th scope="col">Chicago</th>
              <th scope="col">MLA</th>
            </tr>
          </thead>
          <tbody>
            {converterRows.map(([input, output, ap, apa, chicago, mla]) => (
              <tr key={input}>
                <td>{output}</td>
                <td>{ap}</td>
                <td>{apa}</td>
                <td>{chicago}</td>
                <td>{mla}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul>
        <li>
          <strong>Chicago needed the fewest changes</strong> (3 words in 8 titles), because the converter lowercases
          from, into, onto and with, as Chicago does. AP and APA needed 5, almost all of them “From” or “With”. MLA needed
          the most, 6, because it lowercases long prepositions such as through and behind.
        </li>
        <li>
          <strong>One correction applies to every style:</strong> “Set Up”. A converter can’t tell that “up” belongs to
          the verb, so phrasal verbs always need checking.
        </li>
        <li>
          <strong>The converter’s list isn’t a strict length rule.</strong> It capitalizes some short prepositions, such
          as “over”, “like” and “near”, which Chicago and MLA lowercase, while lowercasing four-letter “from” and
          “with”, which AP and APA capitalize.
        </li>
        <li>
          <strong>“Like” is a verb in the last title,</strong> so every style capitalizes it, and the converter got that
          title right for all four.
        </li>
      </ul>

      <h2 id="checklist">{s.checklist}</h2>
      <ol>
        <li>Capitalize the first word, the last word and the first word after a colon.</li>
        <li>Lowercase a, an and the, and the conjunctions and, but, or and nor.</li>
        <li>Lowercase short prepositions such as at, by, in, of, on and to.</li>
        <li>Decide on longer prepositions using your style guide’s rule.</li>
        <li>Capitalize every other word, including short verbs and pronouns such as Is and It.</li>
        <li>Capitalize words that look like prepositions but belong to a verb, such as Set Up.</li>
      </ol>
      <p>
        To apply the basic rules automatically, paste your title into the{" "}
        <Link href="/case-converter">Case Converter</Link> and select Title Case. Its list of minor words is a
        simplified, general-purpose set that lowercases articles, short conjunctions and common short prepositions,
        including from, into, onto and with, but not over, like or near. The test above shows the corrections each
        style still needs. Our{" "}
        <Link href="/blog/what-is-a-capitalization-converter#limits">capitalization converter guide</Link> lists the other words to
        check after converting.
      </p>

      <ToolCallout tool="case-converter">
        Convert a title, or a list of headings on separate lines, to Title Case, then adjust any words your style guide
        treats differently.
      </ToolCallout>

      <ArticleFaq
        items={[
          {
            q: "Which words are not capitalized in title case?",
            a: "Usually articles (a, an, the), coordinating conjunctions (and, but, or, nor) and short prepositions (such as at, by, in, of, on and to), unless they are the first or last word. Longer prepositions depend on the style guide.",
          },
          {
            q: "Are articles lowercase in titles?",
            a: "Yes. “A”, “an” and “the” are lowercase in the middle of a title in AP, APA, Chicago and MLA. Capitalize them when they are the first word of the title or of a subtitle.",
          },
          {
            q: "Should the first and last words of a title always be capitalized?",
            a: "Yes, in all the major styles, even when the word is normally minor. “What Dreams Are Made Of” ends with a capitalized preposition for that reason.",
          },
          {
            q: "Is “with” capitalized in a title?",
            a: "In AP and APA style, yes, because it has four letters. In Chicago and MLA, no: “with” stays lowercase in the middle of a title.",
          },
          {
            q: "Is “is” capitalized in a title?",
            a: "Yes. “Is” is a verb, and verbs are always capitalized in title case, however short. The same goes for “Be”, “Are” and “Am”.",
          },
          {
            q: "Should “to” be capitalized in a title?",
            a: "Not in the middle of a title. The major styles lowercase “to”, both as a preposition (“Back to Work”) and before a verb (“How to Write”). It is capitalized only as the first or last word.",
          },
        ]}
      />

      <p>
        Find more writing helpers, including a word counter, on the <Link href="/tools">tools page</Link>.
      </p>
    </ArticleLayout>
  );
}

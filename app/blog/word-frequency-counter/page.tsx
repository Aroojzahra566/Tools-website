import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { WordCounter } from "@/components/tools/word-counter";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "word-frequency-counter";
export const metadata = postMetadata(SLUG);

const s = {
  what: "What word frequency means",
  how: "How word frequency analysis works",
  example: "A worked example",
  stop: "Stop words and why they dominate the list",
  uses: "Why writers, students and researchers use it",
  versus: "Word frequency versus word count",
  limits: "Limits to keep in mind",
  use: "How to check word frequency on QuickToolsWorld",
  faq: "Frequently asked questions",
};

const sample =
  "Our team reviewed the draft. The draft was clear, but the draft repeated the word really. Really, the team really liked the ending, and the team agreed the ending worked.";

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)} tool={<WordCounter />}>
      <p>
        A word frequency counter lists the words in a text and shows how many times each one appears, from most to
        least common. Where a word count tells you <em>how much</em> you have written, a frequency count tells you{" "}
        <em>what</em> you have written: which words you lean on, which ones you repeat without noticing, and what a
        document is really about.
      </p>
      <p>
        Paste your text into the counter above and scroll to its <strong>Word frequency</strong> table to try it now.
        The same table is part of the <Link href="/word-counter">QuickToolsWorld Word Counter</Link>. This guide explains how frequency analysis works, why common words such as “the” always come
        first, and how to use the results to improve your writing.
      </p>

      <h2 id="what">{s.what}</h2>
      <p>
        The frequency of a word is the number of times it occurs in a text. It is often shown alongside a percentage
        (its share of all words), so a word that appears 15 times in a 500-word essay has a frequency of 15 and a share
        of 3%.
      </p>
      <p>
        A related figure is the number of <strong>unique words</strong>: how many different words the text contains.
        A 500-word text that uses 250 different words has a more varied vocabulary than one that uses 150. The Word
        Counter shows this figure as “Unique words”.
      </p>

      <h2 id="how">{s.how}</h2>
      <p>A frequency counter works in four steps:</p>
      <ol>
        <li>
          <strong>Split the text into words</strong> using the same rules as an ordinary word count.
        </li>
        <li>
          <strong>Normalise each word</strong> so that variations in capitalisation don’t create separate entries.
          “The” at the start of a sentence and “the” in the middle are the same word.
        </li>
        <li>
          <strong>Tally</strong> how many times each normalised word appears.
        </li>
        <li>
          <strong>Sort</strong> the list from most to least frequent and work out each word’s share of the total.
        </li>
      </ol>
      <p>
        Some advanced tools go further and merge different forms of the same word, such as “run”, “runs” and
        “running”. That process, called stemming or lemmatisation, is common in research software. The QuickToolsWorld
        counter keeps each form separate, which is usually what you want when editing, because it shows the exact
        words on the page.
      </p>

      <h2 id="example">{s.example}</h2>
      <p>Here is a short paragraph with an obvious repetition problem:</p>
      <blockquote>
        <p>{sample}</p>
      </blockquote>
      <p>
        It contains 30 words, but only 16 different ones. The Word Counter’s frequency table shows the top entries:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Word</th>
              <th scope="col">Count</th>
              <th scope="col">Share of all words</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>the</td>
              <td>8</td>
              <td>26.7%</td>
            </tr>
            <tr>
              <td>draft</td>
              <td>3</td>
              <td>10.0%</td>
            </tr>
            <tr>
              <td>really</td>
              <td>3</td>
              <td>10.0%</td>
            </tr>
            <tr>
              <td>team</td>
              <td>3</td>
              <td>10.0%</td>
            </tr>
            <tr>
              <td>ending</td>
              <td>2</td>
              <td>6.7%</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Three content words, “draft”, “really” and “team”, each appear three times in two sentences. A reader would
        notice that. A revision could replace one “draft” with “it”, cut “really” entirely, and combine the two
        mentions of the team.
      </p>

      <h2 id="stop">{s.stop}</h2>
      <p>
        In almost any English text, the most frequent words are small function words: <em>the</em>, <em>of</em>,{" "}
        <em>and</em>, <em>to</em>, <em>a</em>, <em>in</em>. They hold sentences together but say little about the
        topic. In text analysis these are called <strong>stop words</strong>, and they are often filtered out so that
        meaningful words rise to the top.
      </p>
      <p>
        In the Word Counter, tick <strong>Ignore common words</strong> to hide a list of common English function
        words: articles, pronouns, auxiliary verbs, conjunctions and prepositions. For the paragraph above, the
        filtered list drops “the”, “and”, “but” and similar words. The percentages are then calculated from the 18
        remaining words, so “draft”, “really” and “team” each make up about 16.7%.
      </p>
      <p>
        Keep stop words visible when you want to see the true make-up of your text, and hide them when you want to
        find repeated <em>content</em> words. The stop-word list is English only, so leave the option off for other
        languages.
      </p>

      <h2 id="uses">{s.uses}</h2>
      <ul>
        <li>
          <strong>Editing your own writing.</strong> Many writers have habit words such as “just”, “very”, “really”
          or “actually”. A frequency list makes them easy to find and cut.
        </li>
        <li>
          <strong>Checking variety in essays.</strong> If a key term appears 40 times in 1,500 words, you may be
          repeating yourself, or the term may simply be essential. The number prompts the question; you decide.
        </li>
        <li>
          <strong>Reviewing web content.</strong> Frequency shows whether a page actually discusses its subject.
          Don’t aim for a particular percentage, though. Google’s{" "}
          <a href="https://developers.google.com/search/docs/essentials/spam-policies" rel="noopener">
            spam policies
          </a>{" "}
          list keyword stuffing, repeating words unnaturally in an attempt to rank, as a practice that can harm a
          page. Write for readers, then use frequency to catch accidental repetition.
        </li>
        <li>
          <strong>Research and language study.</strong> Linguists, historians and social scientists count word
          frequencies to compare authors, track how language changes, and summarise large collections of text such as
          survey answers.
        </li>
        <li>
          <strong>Learning a language.</strong> Counting the words in a text you are studying shows which vocabulary
          appears most and is worth learning first.
        </li>
      </ul>


      <h2 id="versus">{s.versus}</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">Word count</th>
              <th scope="col">Word frequency</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Question it answers</th>
              <td>How long is this text?</td>
              <td>Which words does this text use, and how often?</td>
            </tr>
            <tr>
              <th scope="row">Output</th>
              <td>A single number</td>
              <td>A ranked list of words with counts and percentages</td>
            </tr>
            <tr>
              <th scope="row">Typical use</th>
              <td>Meeting a length limit</td>
              <td>Spotting repetition, analysing content</td>
            </tr>
            <tr>
              <th scope="row">Affected by stop words?</th>
              <td>No, every word counts</td>
              <td>Yes, unless you filter them out</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="limits">{s.limits}</h2>
      <ul>
        <li>
          <strong>Frequency doesn’t measure quality.</strong> A technical report should repeat its key terms
          consistently. Repetition is only a problem when it distracts the reader.
        </li>
        <li>
          <strong>Word forms are counted separately.</strong> “Write”, “writes” and “writing” appear as three entries.
        </li>
        <li>
          <strong>Phrases aren’t counted.</strong> The table counts single words, so a repeated phrase such as “in
          order to” shows up only as its separate words.
        </li>
        <li>
          <strong>Short texts give noisy results.</strong> In a 50-word paragraph, a word that appears twice already
          makes up 4%. Frequency is most informative on texts of a few hundred words or more.
        </li>
      </ul>

      <h2 id="use">{s.use}</h2>
      <ol>
        <li>
          Paste your text into the counter at the top of this page or on the{" "}
          <Link href="/word-counter">Word Counter</Link> page, or open a PDF or text file.
        </li>
        <li>
          Scroll to the <strong>Word frequency</strong> table below the editor.
        </li>
        <li>
          Choose whether to show the top 10, 25 or 50 words.
        </li>
        <li>
          Tick <strong>Ignore common words</strong> to focus on content words.
        </li>
        <li>
          Edit your text in the box; the table updates as you type, so you can watch a repeated word drop down the
          list.
        </li>
      </ol>
      <p>
        If you want to leave citations or notes out of the analysis, the bracket options below the editor apply to the
        frequency table as well. See <Link href="/blog/word-counter-without-brackets">counting words without brackets</Link>.
      </p>

      <ArticleFaq
        items={[
          {
            q: "What is a word frequency counter?",
            a: "It is a tool that lists the words in a text with the number of times each appears, sorted from most to least frequent, often with each word’s percentage of the total.",
          },
          {
            q: "How do I find repeated words in my writing?",
            a: "Paste your text into a word frequency counter and turn on the option to ignore common words. Content words that appear near the top of the list are the ones you repeat most.",
          },
          {
            q: "Why is “the” always the most frequent word?",
            a: "Function words such as the, of, and, to and a are needed in almost every English sentence, so they dominate any frequency list. Hide them with a stop-word filter to see the words that carry meaning.",
          },
          {
            q: "Is there an ideal keyword density for SEO?",
            a: "No fixed percentage is recommended. Google treats unnatural repetition of keywords as spam. Write naturally for readers and use a frequency count to catch repetition you didn’t intend.",
          },
          {
            q: "Does the QuickToolsWorld word frequency counter ignore capital letters?",
            a: "Yes. Words are compared without regard to capitalisation, so “The” and “the” are counted together.",
          },
        ]}
      />

      <p>
        Find your most-used words with the <Link href="/word-counter">free Word Counter</Link>, or browse{" "}
        <Link href="/tools">all of our tools</Link>.
      </p>
    </ArticleLayout>
  );
}

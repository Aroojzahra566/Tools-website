import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { ToolCallout } from "@/components/blog/tool-callout";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "word-counter-for-books";
export const metadata = postMetadata(SLUG);

/**
 * Counted on December 1, 2026 with the Word Counter's own counting code, from Project Gutenberg plain-text
 * editions (text between the "START" and "END" markers, so title pages and contents are included).
 * [title, Gutenberg ebook number, words, whitespace-split words, chapters, Nebula category]
 */
const classics: [string, number, number, number, string, string][] = [
  ["The Metamorphosis (Kafka, English translation)", 5200, 22048, 21935, "3 parts", "Novella"],
  ["Alice’s Adventures in Wonderland", 11, 26775, 26525, "12", "Novella"],
  ["A Christmas Carol", 46, 28849, 28541, "5 staves", "Novella"],
  ["The Great Gatsby", 64317, 48710, 48208, "9", "Novel"],
  ["Treasure Island", 120, 69113, 68637, "34", "Novel"],
  ["Frankenstein (1818 text)", 84, 75266, 75042, "24, plus 4 letters", "Novel"],
  ["Pride and Prejudice", 1342, 127998, 127360, "61", "Novel"],
  ["A Tale of Two Cities", 98, 137433, 135886, "45", "Novel"],
  ["Dracula", 345, 162522, 161321, "27", "Novel"],
  ["Moby-Dick", 2701, 216930, 212796, "135, plus epilogue", "Novel"],
];

const fmt = new Intl.NumberFormat("en-US");

const s = {
  why: "Why authors track word count",
  categories: "Novel, novella, short story: length categories",
  genre: "Typical book lengths by genre",
  classics: "How long are famous books? We counted ten",
  count: "How to count the words in a manuscript",
  matter: "Front matter and back matter",
  chapters: "Tracking chapters and manuscript progress",
  planning: "Planning the length of a novel or nonfiction book",
  faq: "Frequently asked questions",
};

const wd = "https://www.writersdigest.com/whats-new/word-count-for-novels-and-childrens-books-the-definitive-post";
const sfwa = "https://nebulas.sfwa.org/nebula-rules/";

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)}>
      <p>
        A word counter for books helps authors measure a manuscript: the total length of a novel, the size of each
        chapter, and how far a draft has come toward its target. Word count is the standard way the publishing world
        talks about book length, because page counts change with font, trim size and layout, while the number of
        words stays the same.
      </p>
      <p>
        This guide covers the length categories used for fiction, commonly quoted ranges for different genres, how to
        count a manuscript accurately (including chapter by chapter), and how to plan a book to a target length. You
        can count any chapter or full manuscript with the free{" "}
        <Link href="/word-counter">QuickToolsWorld Word Counter</Link>.
      </p>

      <h2 id="why">{s.why}</h2>
      <ul>
        <li>
          <strong>Submissions.</strong> Literary agents and publishers usually ask for the word count in a query
          letter, and many have length guidelines for the categories they publish.
        </li>
        <li>
          <strong>Production cost.</strong> Length affects page count, printing costs and the cover price, which is
          one reason very long debut novels can be a harder sell.
        </li>
        <li>
          <strong>Pacing.</strong> Comparing chapter lengths reveals sections that drag or feel rushed.
        </li>
        <li>
          <strong>Motivation.</strong> A daily or weekly word target turns “write a book” into manageable steps.
        </li>
        <li>
          <strong>Contests and awards,</strong> which often define categories by word count.
        </li>
      </ul>

      <h2 id="categories">{s.categories}</h2>
      <p>
        There is no single legal definition of a novel, but the categories used by the Science Fiction and Fantasy
        Writers Association for the{" "}
        <a href={sfwa} rel="noopener">
          Nebula Awards
        </a>{" "}
        are among the most widely referenced:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Category</th>
              <th scope="col">Word count (Nebula rules)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Short story</td>
              <td>Fewer than 7,500 words</td>
            </tr>
            <tr>
              <td>Novelette</td>
              <td>7,500 to 17,499 words</td>
            </tr>
            <tr>
              <td>Novella</td>
              <td>17,500 to 39,999 words</td>
            </tr>
            <tr>
              <td>Novel</td>
              <td>40,000 words or more</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Other contests and publishers draw the lines a little differently, so always check the rules of the
        competition or imprint you are targeting.
      </p>

      <h2 id="genre">{s.genre}</h2>
      <p>
        Genre ranges are guidelines drawn from industry experience, not rules. The figures below are commonly quoted
        from{" "}
        <a href={wd} rel="noopener">
          Writer’s Digest’s guide to word counts
        </a>{" "}
        and similar advice for writers seeking a traditional publisher. Published books regularly fall outside them,
        and self-published authors have more freedom still.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Type of book</th>
              <th scope="col">Commonly suggested range</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Adult mainstream, literary, romance, mystery, thriller, horror</td>
              <td>About 80,000 to 90,000 words is often called a safe range; 70,000–100,000 is common</td>
            </tr>
            <tr>
              <td>Science fiction and fantasy</td>
              <td>Often longer, commonly around 90,000 to 120,000 words, especially epic fantasy</td>
            </tr>
            <tr>
              <td>Young adult (YA)</td>
              <td>Roughly 55,000 to 80,000 words</td>
            </tr>
            <tr>
              <td>Middle grade</td>
              <td>Roughly 20,000 to 55,000 words, depending on the age group</td>
            </tr>
            <tr>
              <td>Picture books</td>
              <td>Usually well under 1,000 words</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Nonfiction varies even more, because a memoir, a cookbook and a history book have little in common. The best
        guide for nonfiction is to look at recently published books similar to yours and at the guidelines of the
        publishers you are considering.
      </p>

      <h2 id="classics">{s.classics}</h2>
      <p>
        Genre ranges are easier to judge against books you know. We counted ten well-known books with the same code
        our <Link href="/word-counter">Word Counter</Link> uses, using the free plain-text editions published by
        Project Gutenberg (downloaded from the official mirror run by the{" "}
        <a href="https://www.pglaf.org/" rel="noopener">
          Project Gutenberg Literary Archive Foundation
        </a>
        ). Each count covers the whole edition between Gutenberg’s start and end markers, so it includes the title page
        and contents and runs a few hundred words higher than the story alone.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Book</th>
              <th scope="col">Words (Word Counter)</th>
              <th scope="col">Words (split at spaces)</th>
              <th scope="col">Chapters</th>
              <th scope="col">Nebula category</th>
            </tr>
          </thead>
          <tbody>
            {classics.map(([title, id, words, spaces, chapters, category]) => (
              <tr key={id}>
                <td>{title}</td>
                <td>{fmt.format(words)}</td>
                <td>{fmt.format(spaces)}</td>
                <td>{chapters}</td>
                <td>{category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Three things stand out:</p>
      <ul>
        <li>
          <strong>Famous “novels” can be novellas.</strong> By the Nebula Awards’ definition (40,000 words or more),{" "}
          <em>Alice’s Adventures in Wonderland</em> and <em>A Christmas Carol</em> are novellas, and{" "}
          <em>The Great Gatsby</em> clears the line by under 9,000 words. A debut adult novel of Gatsby’s length would
          be at the short end of what many publishers expect today.
        </li>
        <li>
          <strong>Chapter length varies more than you might think.</strong> <em>Moby-Dick</em> averages about 1,600
          words per chapter and <em>Pride and Prejudice</em> about 2,100, while <em>Dracula</em> averages about 6,000
          and <em>Gatsby</em> about 5,400. There is no standard chapter length; consistency within your own book matters
          more.
        </li>
        <li>
          <strong>Hyphen-heavy prose counts differently between tools.</strong> Our counter, which treats each part of a
          hyphenated word as a word, found 4,134 more words in <em>Moby-Dick</em> (1.9%) than a simple split at spaces.
          For the other nine books the gap was 0.3% to 1.1%, which still means two tools can disagree by hundreds of
          words on a long manuscript.
        </li>
      </ul>

      <h2 id="count">{s.count}</h2>
      <p>You can count a manuscript in several ways:</p>
      <ol>
        <li>
          <strong>Your writing software.</strong> Word, Google Docs, Scrivener and most writing apps show a running
          total. This is the easiest option while drafting.
        </li>
        <li>
          <strong>An online word counter.</strong> Paste a chapter, or open a text-based PDF of the manuscript, in the{" "}
          <Link href="/word-counter">Word Counter</Link>. This is useful for checking an exported file, a single scene,
          or text written in different apps. Long manuscripts are fine; there is no length limit.
        </li>
        <li>
          <strong>A PDF of the final layout.</strong> If you only have a PDF, see our{" "}
          <Link href="/blog/pdf-word-counter">PDF word counter guide</Link> for removing running headers and page
          numbers before trusting the total.
        </li>
      </ol>
      <p>
        Expect small differences between tools. Hyphenated words and numbers are counted differently by different
        software, as explained in <Link href="/blog/how-to-count-words-and-characters#rules">how word counters decide what a word is</Link>. Across a
        90,000-word novel, a difference of a few hundred words doesn’t matter, and query letters commonly round the
        total to the nearest thousand anyway.
      </p>

      <ToolCallout tool="word-counter">
        Paste a chapter or open a manuscript PDF to see its word count, reading time and most-used words. Your
        unpublished text stays in your browser.
      </ToolCallout>

      <h2 id="matter">{s.matter}</h2>
      <p>
        <strong>Front matter</strong> is everything before the story or main text begins: title page, copyright page,
        dedication, table of contents, epigraph and foreword. <strong>Back matter</strong> comes after it:
        acknowledgments, author’s note, notes, bibliography, index and the author biography.
      </p>
      <p>
        When an agent or publisher asks for a word count, they generally mean the manuscript text itself, so exclude
        these sections unless their guidelines say otherwise. In nonfiction, notes and a bibliography can add many
        thousands of words, which is worth knowing when you compare your book with a publisher’s length guideline.
      </p>
      <p>
        Draft notes are another source of extra words. If you mark gaps with notes such as “[check date]” or “[TK]”,
        tick <strong>Don’t count text in [square brackets]</strong> in the Word Counter to see the count without them.
        Our guide to <Link href="/blog/word-counter-without-brackets">counting words without brackets</Link> explains
        how this works.
      </p>

      <h2 id="chapters">{s.chapters}</h2>
      <p>
        Counting each chapter separately gives you far more insight than one grand total. A simple log, in a
        spreadsheet or notebook, might look like this:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Chapter</th>
              <th scope="col">Words</th>
              <th scope="col">Running total</th>
              <th scope="col">Note</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>3,200</td>
              <td>3,200</td>
              <td>Opening scene</td>
            </tr>
            <tr>
              <td>2</td>
              <td>2,850</td>
              <td>6,050</td>
              <td></td>
            </tr>
            <tr>
              <td>3</td>
              <td>6,900</td>
              <td>12,950</td>
              <td>Twice the average: split?</td>
            </tr>
            <tr>
              <td>4</td>
              <td>3,100</td>
              <td>16,050</td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>To fill it in with the Word Counter:</p>
      <ol>
        <li>Copy one chapter from your manuscript and paste it into the counter.</li>
        <li>Record the word count, and the reading time if you want to know how long the chapter takes to read.</li>
        <li>Select <strong>Clear</strong> and repeat for the next chapter.</li>
      </ol>
      <p>
        There is no correct chapter length, but a chapter that is far longer or shorter than its neighbours is worth a
        second look. The <strong>Word frequency</strong> table is useful at this stage too: it shows if a character’s
        name, a filler word such as “just”, or a favourite description appears far more often than you thought. See
        the <Link href="/word-counter#word-frequency">word frequency section of the Word Counter</Link> for tips.
      </p>

      <h2 id="planning">{s.planning}</h2>
      <p>A target word count turns a large project into a schedule:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Target length</th>
              <th scope="col">At 500 words a day</th>
              <th scope="col">At 1,000 words a day</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>50,000 words</td>
              <td>100 days</td>
              <td>50 days</td>
            </tr>
            <tr>
              <td>80,000 words</td>
              <td>160 days</td>
              <td>80 days</td>
            </tr>
            <tr>
              <td>100,000 words</td>
              <td>200 days</td>
              <td>100 days</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Dividing the target by your planned number of chapters gives a rough length per chapter: an 80,000-word novel
        in 25 chapters averages 3,200 words each. Treat this as a guide rather than a quota. First drafts often run
        long or short, and revision usually changes the total.
      </p>

      <ArticleFaq
        items={[
          {
            q: "How many words are in a typical novel?",
            a: "Many adult novels fall roughly between 70,000 and 100,000 words, with about 80,000 to 90,000 often cited as a comfortable range for a debut. Fantasy and science fiction are frequently longer, and young adult and middle-grade books shorter. These are guidelines, not rules.",
          },
          {
            q: "What is the minimum word count for a novel?",
            a: "Definitions vary. The Nebula Awards treat 40,000 words or more as a novel, and 17,500 to 39,999 as a novella. Publishers set their own expectations for each genre.",
          },
          {
            q: "Should I include front matter in my word count?",
            a: "Usually not. When agents and publishers ask for a word count, they generally mean the text of the book itself, without the title page, contents, acknowledgments and similar pages. Follow the specific guidelines if they say otherwise.",
          },
          {
            q: "How many pages is 80,000 words?",
            a: "It depends on the layout. A standard double-spaced manuscript page holds roughly 250 words, so 80,000 words is around 320 manuscript pages. A printed book usually has more words per page, so the finished book will be shorter.",
          },
          {
            q: "Can I count the words in a whole manuscript at once?",
            a: "Yes. Paste the full manuscript or open a text-based PDF in the Word Counter; there is no length limit. Counting chapter by chapter gives more useful information for revising.",
          },
        ]}
      />

      <p>
        Check your manuscript with the <Link href="/word-counter">free Word Counter</Link>, and explore our{" "}
        <Link href="/tools">other free tools</Link> for writers and everyday tasks.
      </p>
    </ArticleLayout>
  );
}

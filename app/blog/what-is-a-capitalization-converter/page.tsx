import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { ToolCallout } from "@/components/blog/tool-callout";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "what-is-a-capitalization-converter";
export const metadata = postMetadata(SLUG);

const s = {
  what: "What is a capitalization converter?",
  compare: "Every style compared on one heading",
  lower: "How to convert uppercase to lowercase",
  upper: "How to convert lowercase to uppercase",
  title: "Title case: how a converter decides",
  examples: "Title case before and after",
  styles: "AP, APA, Chicago and MLA don’t agree",
  every: "Title case vs Capitalize Every Word",
  sentence: "What is sentence case?",
  code: "camelCase, snake_case and kebab-case",
  apps: "Changing case in Word, Google Docs and Excel",
  test: "Our test: four headings in Google Docs, Google Sheets and our converter",
  limits: "Words to check after converting",
  choose: "Title case or sentence case for headings?",
  faq: "Frequently asked questions",
};

const compareRows: [string, string, string][] = [
  ["UPPERCASE", "THE QUICK GUIDE TO WRITING BETTER EMAIL SUBJECT LINES", "Short labels, warnings, acronyms"],
  ["lowercase", "the quick guide to writing better email subject lines", "Tags, cleaning up text"],
  ["Title Case", "The Quick Guide to Writing Better Email Subject Lines", "Headlines, book and article titles"],
  ["Capitalize Every Word", "The Quick Guide To Writing Better Email Subject Lines", "Some product names and labels"],
  ["Sentence case", "The quick guide to writing better email subject lines", "Body text, many web and app headings"],
  ["camelCase", "theQuickGuideToWritingBetterEmailSubjectLines", "JavaScript and Java variable names"],
  ["snake_case", "the_quick_guide_to_writing_better_email_subject_lines", "Python names, database columns"],
  ["kebab-case", "the-quick-guide-to-writing-better-email-subject-lines", "URLs, file names, CSS classes"],
];

const titleExamples: [string, string][] = [
  ["10 tips for writing better email subject lines", "10 Tips for Writing Better Email Subject Lines"],
  ["the beginner's guide to investing in index funds", "The Beginner's Guide to Investing in Index Funds"],
  ["HOW TO WRITE A COVER LETTER THAT GETS NOTICED", "How to Write a Cover Letter That Gets Noticed"],
  ["results: what we learned from the 2026 survey", "Results: What We Learned from the 2026 Survey"],
  ["state-of-the-art tools for small teams", "State-of-the-Art Tools for Small Teams"],
  ["learning to code over the summer", "Learning to Code Over the Summer"],
  ["my new iPhone and eBay account on YouTube", "My New iPhone and eBay Account on YouTube"],
];

const codeExamples: [string, string, string, string][] = [
  ["Monthly Sales Report (Q3)", "monthlySalesReportQ3", "monthly_sales_report_q3", "monthly-sales-report-q3"],
  ["user ID", "userId", "user_id", "user-id"],
  ["HTMLParser config file", "htmlParserConfigFile", "html_parser_config_file", "html-parser-config-file"],
  ["the beginner's guide", "theBeginnersGuide", "the_beginners_guide", "the-beginners-guide"],
];

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)}>
      <p>
        A capitalization converter changes which letters in your text are capitals without retyping anything. You
        paste text, choose a style such as UPPERCASE, lowercase, Title Case or Sentence case, and copy the result. It
        is the quickest way to fix text typed with Caps Lock on, make a set of headings consistent, or turn a phrase
        into a variable name or URL slug.
      </p>
      <p>
        This guide shows every style on the same heading, explains exactly how our converter decides which words to
        capitalize in title case, where the AP, APA, Chicago and MLA styles disagree, and which words you should always
        check by hand. Every example below is the converter’s actual output.
      </p>

      <ToolCallout tool="case-converter">
        Paste your text and switch between eight styles, from Title Case to snake_case. Your original text stays
        unchanged, and nothing is uploaded.
      </ToolCallout>

      <h2 id="what">{s.what}</h2>
      <p>
        A capitalization converter, also called a case converter, applies capitalization rules to a block of text.
        UPPERCASE and lowercase change every letter. Title case and sentence case follow writing conventions. The
        programming styles (camelCase, snake_case and kebab-case) also remove spaces and punctuation to make names that
        code, file systems and web addresses accept.
      </p>
      <p>
        In the writing styles, only capitalization changes: punctuation, spaces, numbers and line breaks stay exactly
        as you wrote them. The <Link href="/case-converter">QuickToolsWorld Case Converter</Link> runs in your browser,
        so your text isn’t sent to a server.
      </p>

      <h2 id="compare">{s.compare}</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Style</th>
              <th scope="col">Result</th>
              <th scope="col">Typical use</th>
            </tr>
          </thead>
          <tbody>
            {compareRows.map(([style, result, use]) => (
              <tr key={style}>
                <td>{style}</td>
                <td>
                  <code>{result}</code>
                </td>
                <td>{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="lower">{s.lower}</h2>
      <ol>
        <li>
          Open the <Link href="/case-converter">Case Converter</Link> and paste your text into{" "}
          <strong>Original text</strong>.
        </li>
        <li>
          Select <strong>lowercase</strong>. The result appears instantly.
        </li>
        <li>
          Select <strong>Copy result</strong>.
        </li>
      </ol>
      <p>
        For text typed with Caps Lock on, <strong>Sentence case</strong> is usually better than lowercase, because it
        restores the capital at the start of each sentence:
      </p>
      <pre>
        <code>
          {"Original:      PLEASE SUBMIT YOUR TIMESHEET BY FRIDAY. THANKS!\nlowercase:     please submit your timesheet by friday. thanks!\nSentence case: Please submit your timesheet by friday. Thanks!"}
        </code>
      </pre>
      <p>“Friday” still needs fixing by hand: when everything is in capitals, a converter can’t tell names apart.</p>

      <h2 id="upper">{s.upper}</h2>
      <p>
        Paste the text, select <strong>UPPERCASE</strong> and copy the result. It works with any language that has
        capital letters, including accented and Cyrillic characters. Capitals suit acronyms and codes (NASA, a booking
        reference), short labels and warnings (DRAFT), and forms that require block capitals. Long passages in capitals
        are harder to read, because every word has the same rectangular outline, and in messages they read as
        shouting.
      </p>

      <h2 id="title">{s.title}</h2>
      <p>
        Title case capitalizes the main words of a title (nouns, verbs, adjectives, adverbs, pronouns) and keeps minor
        words lowercase. A converter can’t understand grammar, so it follows rules. Ours works like this:
      </p>
      <ol>
        <li>It splits the text into words. Hyphens separate words, so each part of “state-of-the-art” is checked.</li>
        <li>
          It keeps acronyms such as “NASA” and names with capitals inside them, such as “iPhone”, “eBay” or “YouTube”,
          exactly as typed, unless the whole text is in capitals.
        </li>
        <li>
          It capitalizes every other word, except these minor words: a, an, and, as, at, but, by, for, from, if, in,
          into, nor, of, off, on, onto, or, per, so, than, the, to, up, via, vs, with and yet.
        </li>
        <li>
          It always capitalizes the first and last word of each line, and the first word after a colon, full stop,
          question mark, exclamation mark or dash, even when that word is minor.
        </li>
      </ol>
      <p>Each line is treated as a separate title, so you can convert a list of headings at once:</p>
      <pre>
        <code>{"what to look for\nwhere to go from here\nthe best tools to work with"}</code>
      </pre>
      <p>becomes:</p>
      <pre>
        <code>{"What to Look For\nWhere to Go from Here\nThe Best Tools to Work With"}</code>
      </pre>
      <p>“For” and “With” are capitalized because they end their lines; “from” stays lowercase in the middle of one.</p>

      <h2 id="examples">{s.examples}</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Original</th>
              <th scope="col">Title Case result</th>
            </tr>
          </thead>
          <tbody>
            {titleExamples.map(([from, to]) => (
              <tr key={from}>
                <td>
                  <code>{from}</code>
                </td>
                <td>
                  <code>{to}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Short verbs and pronouns such as “Is”, “It” and “We” are capitalized, because they are major words even though
        they are short. “That” is capitalized as most styles expect for a four-letter word. The all-capitals heading is
        fully converted, because when everything is in capitals there is no way to tell acronyms from ordinary words.
      </p>

      <h2 id="styles">{s.styles}</h2>
      <p>
        Style guides agree on the basics (capitalize the first, last and major words; lowercase articles) and disagree
        mostly about prepositions. AP and APA capitalize words of four or more letters, so they write “With” and
        “From”. Chicago’s 18th edition capitalizes prepositions only from five letters (“Through”, “About”), and MLA
        lowercases prepositions of any length. Our converter’s minor-word list lowercases from, into, onto and with,
        so it usually matches Chicago and needs adjusting for the others.
      </p>
      <p>
        Our guide to{" "}
        <Link href="/blog/what-words-not-to-capitalize-in-a-title">which words not to capitalize in a title</Link>{" "}
        goes through the rules word by word, and shows a test of eight titles with the exact corrections each style
        needs after converting.
      </p>

      <h2 id="every">{s.every}</h2>
      <p>
        Capitalizing every word is a different style from title case, sometimes called start case. It is what Excel’s{" "}
        <code>PROPER</code> function and Google Docs’ “Title Case” option produce: “The Lord Of The Rings” instead of
        “The Lord of the Rings”. Our converter offers both, as <strong>Title Case</strong> and{" "}
        <strong>Capitalize Every Word</strong>. Use the second only when you specifically want every word capitalized,
        such as for some product names or form labels.
      </p>

      <h2 id="sentence">{s.sentence}</h2>
      <p>
        Sentence case capitalizes only the first word of each sentence, plus proper nouns and the pronoun “I”. It is
        how ordinary prose is written, and many organizations use it for headings: the{" "}
        <a href="https://learn.microsoft.com/en-us/style-guide/capitalization" rel="noopener">
          Microsoft Writing Style Guide
        </a>{" "}
        and{" "}
        <a href="https://developers.google.com/style/capitalization" rel="noopener">
          Google’s developer documentation style guide
        </a>{" "}
        both recommend it. APA uses{" "}
        <a href="https://apastyle.apa.org/style-grammar-guidelines/capitalization/sentence-case" rel="noopener">
          sentence case
        </a>{" "}
        for article and book titles in reference lists.
      </p>
      <p>
        Our converter capitalizes the first letter of the text, of each sentence and of each line, and “I” with its
        contractions (“I’m”, “I’ll”). Acronyms and names with inner capitals are kept unless the text is all capitals,
        so “NASA and the ESA” stays as it is rather than becoming “Nasa and the esa”. Other words become lowercase:
      </p>
      <pre>
        <code>
          {"Original:      i think we should meet on monday. what do you think?\nSentence case: I think we should meet on monday. What do you think?"}
        </code>
      </pre>

      <h2 id="code">{s.code}</h2>
      <p>
        Programming languages, file systems and web addresses don’t allow spaces in names, so developers join words with
        a convention instead. The converter splits your text into words at spaces, punctuation and changes from
        lowercase to capitals (“userID” becomes “user” + “ID”), drops apostrophes, then joins the words. Each line is
        converted separately, so you can paste a whole list of column names.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Original</th>
              <th scope="col">camelCase</th>
              <th scope="col">snake_case</th>
              <th scope="col">kebab-case</th>
            </tr>
          </thead>
          <tbody>
            {codeExamples.map(([from, camel, snake, kebab]) => (
              <tr key={from}>
                <td>
                  <code>{from}</code>
                </td>
                <td>
                  <code>{camel}</code>
                </td>
                <td>
                  <code>{snake}</code>
                </td>
                <td>
                  <code>{kebab}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul>
        <li>
          <strong>camelCase</strong> is the usual convention for variables and functions in JavaScript and Java.
        </li>
        <li>
          <strong>snake_case</strong> is standard for variables and functions in Python (PEP 8) and common for database
          column names.
        </li>
        <li>
          <strong>kebab-case</strong> suits URL slugs, file names and CSS class names. Search engines read hyphens as
          word separators, which is why hyphens are generally preferred over underscores in URLs.
        </li>
      </ul>
      <p>
        Accented letters are kept (“café menu” becomes <code>café_menu</code>). Some systems accept only plain ASCII
        letters in names, so check before using accented results in code.
      </p>

      <h2 id="apps">{s.apps}</h2>
      <ul>
        <li>
          <strong>Microsoft Word:</strong> select the text and press Shift + F3 (on a Mac, add Fn if needed) to cycle
          through lowercase, UPPERCASE and Capitalize Each Word. Home › Change Case also offers Sentence case.
        </li>
        <li>
          <strong>Google Docs:</strong> Format › Text › Capitalization offers lowercase, UPPERCASE and Title Case, which
          capitalizes every word.
        </li>
        <li>
          <strong>Excel and Google Sheets:</strong> <code>=UPPER(A1)</code>, <code>=LOWER(A1)</code> and{" "}
          <code>=PROPER(A1)</code>. <code>PROPER</code> capitalizes every word, including “of” and “the”.
        </li>
      </ul>
      <p>
        None of these offer title case that keeps minor words lowercase, sentence case for pasted text, or programming
        cases, which is where an online converter helps.
      </p>

      <h2 id="test">{s.test}</h2>
      <p>
        To see how the built-in options compare in practice, on December 7, 2026 we typed four awkward headings into
        Google Docs and applied <strong>Format › Text › Capitalization › Title Case</strong>, wrapped the same headings
        in <code>=PROPER()</code> in Google Sheets, and converted them with our Case Converter’s Title Case. Each
        heading targets a known problem: minor words, a brand name and an acronym, apostrophes, and text typed in
        capitals.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Typed</th>
              <th scope="col">Google Docs Title Case</th>
              <th scope="col">
                Google Sheets <code>PROPER</code>
              </th>
              <th scope="col">Our Title Case</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>the lord of the rings: the return of the king</td>
              <td>The Lord Of The Rings: The Return Of The King</td>
              <td>The Lord Of The Rings: The Return Of The King</td>
              <td>The Lord of the Rings: The Return of the King</td>
            </tr>
            <tr>
              <td>how to use an iPhone for NASA research</td>
              <td>How To Use An Iphone For Nasa Research</td>
              <td>How To Use An Iphone For Nasa Research</td>
              <td>How to Use an iPhone for NASA Research</td>
            </tr>
            <tr>
              <td>don’t stop: o’brien’s e-mail guide</td>
              <td>Don’t Stop: O’brien’s E-Mail Guide</td>
              <td>Don’T Stop: O’Brien’S E-Mail Guide</td>
              <td>Don’t Stop: O’brien’s E-Mail Guide</td>
            </tr>
            <tr>
              <td>WHY 10 TIPS ARE BETTER THAN 5</td>
              <td>Why 10 Tips Are Better Than 5</td>
              <td>Why 10 Tips Are Better Than 5</td>
              <td>Why 10 Tips Are Better than 5</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>What the test showed:</p>
      <ul>
        <li>
          <strong>Docs’ “Title Case” and Sheets’ PROPER both capitalize every word.</strong> Neither keeps “of”, “the”
          or “to” lowercase, so neither produces title case in the AP, APA, Chicago or MLA sense.
        </li>
        <li>
          <strong>Both lowercase the rest of every word.</strong> “iPhone” became “Iphone” and “NASA” became “Nasa”
          in Docs and in Sheets, even though they were typed correctly. Our converter kept both.
        </li>
        <li>
          <strong>PROPER capitalizes after every apostrophe.</strong> It produced “Don’T” and “O’Brien’S”. Docs got
          “Don’t” right.
        </li>
        <li>
          <strong>Names with an apostrophe need a manual fix in every tool.</strong> Docs and our converter both wrote
          “O’brien’s”; only PROPER produced the correct “O’Brien”, and only because it capitalizes after every
          apostrophe.
        </li>
        <li>
          <strong>Our converter treats “than” as a minor word.</strong> Some style guides capitalize it, so check
          comparisons such as “Better than” against the style you follow.
        </li>
      </ul>
      <p>
        Docs also changed the text as we typed: it capitalized the first letter of each line and turned straight
        apostrophes into curly ones. Neither affected the comparison.
      </p>

      <h2 id="limits">{s.limits}</h2>
      <p>Capitalization depends on meaning, which software can only guess. Check:</p>
      <ul>
        <li>
          <strong>Proper nouns in sentence case.</strong> Names, days and places typed in lowercase stay lowercase
          (“monday”), and in all-capitals text they all become lowercase.
        </li>
        <li>
          <strong>Brand names typed in lowercase.</strong> “iPhone” typed correctly is kept, but “iphone” becomes
          “Iphone” in title case. The converter keeps names; it can’t invent them.
        </li>
        <li>
          <strong>Phrasal verbs.</strong> “How to set up a home office” becomes “How to Set up a Home Office”, because
          “up” is usually a preposition. In “set up” it is part of the verb, and most styles write “Set Up”. The same
          applies to “Log In”, “Turn Off” and “Back Up”.
        </li>
        <li>
          <strong>Short adverbs.</strong> “Why Is It so Hard to Say No?” lowercases “so”, which here is an adverb that
          most styles capitalize.
        </li>
        <li>
          <strong>Names with an apostrophe.</strong> “o’brien” becomes “O’brien”, not “O’Brien”. Fix names like this
          by hand.
        </li>
        <li>
          <strong>Abbreviations with full stops.</strong> A full stop in “vs.” or “e.g.” looks like the end of a
          sentence, so the next word is capitalized.
        </li>
      </ul>

      <h2 id="choose">{s.choose}</h2>
      <p>
        Title case is traditional for book, film and article titles, and many publications use it for headlines. Many
        websites and apps use sentence case, which is easier to read and apply consistently. Either is fine for a blog
        or website: what matters is choosing one and using it for every heading. Mixing styles, or capitalizing ordinary
        nouns to make them seem important (“our Customers value Quality”), is the most common mistake.
      </p>

      <ArticleFaq
        items={[
          {
            q: "What is a capitalization converter?",
            a: "A tool that changes the capitalization of text without retyping it. You paste text, choose a style such as UPPERCASE, lowercase, Title Case or Sentence case, and copy the converted version. In the writing styles, punctuation, spacing and line breaks stay the same.",
          },
          {
            q: "How do I convert lowercase to uppercase?",
            a: (
              <>
                Paste your text into the <Link href="/case-converter">Case Converter</Link>, select UPPERCASE and then
                Copy result. In Word, select the text and press Shift + F3 until it is in capitals. In Excel or Google
                Sheets, use <code>=UPPER(A1)</code>.
              </>
            ),
          },
          {
            q: "What is title case?",
            a: "Title case capitalizes the main words of a title and keeps short words like “a”, “the”, “and” and “of” lowercase unless they come first or last, as in “The Lord of the Rings”. AP, APA, Chicago and MLA differ on which prepositions stay lowercase.",
          },
          {
            q: "Does the converter follow AP or Chicago style?",
            a: "Neither exactly. It uses a general-purpose list of minor words, and for prepositions its results usually match Chicago’s 18th edition. For AP or APA, capitalize four-letter prepositions such as “from” and “with” after converting.",
          },
          {
            q: "Will it change brand names like iPhone or YouTube?",
            a: "Not if you type them correctly. Words with capitals inside them and acronyms are kept as typed in Title Case, Capitalize Every Word and Sentence case, unless the whole text is in capitals. A name typed in lowercase, such as “iphone”, can’t be recognised and needs correcting by hand.",
          },
          {
            q: "Can I convert several headings at once?",
            a: "Yes. Put each heading on its own line. Every line is treated separately, so the first and last word of each is capitalized, and the programming styles convert each line into its own name.",
          },
          {
            q: "What is the difference between camelCase, snake_case and kebab-case?",
            a: "They are ways of joining words without spaces. camelCase capitalizes each word after the first (monthlyReport), snake_case joins lowercase words with underscores (monthly_report), and kebab-case joins them with hyphens (monthly-report), which is common in URLs and file names.",
          },
        ]}
      />
    </ArticleLayout>
  );
}

import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { ToolCallout } from "@/components/blog/tool-callout";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "online-character-counter";
export const metadata = postMetadata(SLUG);

const s = {
  what: "What a character counter counts",
  words: "Character count versus word count",
  spaces: "With spaces and without spaces",
  letters: "Characters, letters and numbers",
  emoji: "How emoji and accented letters are counted",
  platforms: "Limits that count characters their own way",
  test: "Six real messages, measured five ways",
  differ: "Why tools report different totals",
  apps: "Counting characters in Word, Google Docs and Excel",
  use: "Using the Word Counter as a character counter",
  faq: "Frequently asked questions",
};

/**
 * Measured on December 1, 2026: [message, Word Counter characters, UTF-16 units, UTF-8 bytes, SMS, X weighted count].
 * SMS uses the GSM 03.38 alphabet (extension characters such as € and [ ] count as 2) and UCS-2 otherwise;
 * X uses the weighting published in X's character-counting documentation.
 */
const measured: [string, string, number, number, number, string, number][] = [
  ["Appointment reminder", "Hi Sara, your appointment is on Tue 3 Dec at 10:30. Reply YES to confirm or call 0300 1234567 to change it.", 107, 107, 107, "1 part (GSM-7, 107 of 160)", 107],
  ["The same reminder with 🙂 added", "… to change it. 🙂", 109, 110, 112, "2 parts (UCS-2, 110 units; limit 70)", 110],
  ["Sale text with € and brackets", "Sale [today only]: jackets €40 {was €60}.", 41, 41, 45, "1 part (GSM-7, 47 of 160)", 43],
  ["Urdu delivery message", "السلام علیکم! آپ کا آرڈر کل پہنچ جائے گا۔", 41, 41, 73, "1 part (UCS-2, 41 of 70)", 41],
  ["Post with a link and 👇", "New guide: … 👇 https://www.quicktoolsworld.com/blog/how-to-create-a-qr-code", 114, 115, 117, "2 parts (UCS-2)", 78],
  ["Family and flag emoji", "👨‍👩‍👧 🇵🇰", 3, 13, 27, "1 part (UCS-2, 13 units)", 5],
];

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)}>
      <p>
        A character counter counts every letter, digit, punctuation mark, symbol and space in a piece of text. Paste
        your text in and it shows two totals: characters <em>with</em> spaces, which most limits use, and characters{" "}
        <em>without</em> spaces. The sentence <code>Hello, world! 2026</code> has 18 characters with spaces and 16
        without.
      </p>
      <p>
        Most of the time that is all you need. This guide explains the cases where counts get less obvious, such as line
        breaks, emoji, accented letters and invisible characters, and why a platform like X or a text message can
        disagree with your counter.
      </p>

      <ToolCallout tool="word-counter">
        See characters with and without spaces as you type, alongside words, sentences and paragraphs. Your text stays
        in your browser.
      </ToolCallout>

      <h2 id="what">{s.what}</h2>
      <p>Here is how a typical character counter treats each kind of character:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Type</th>
              <th scope="col">Examples</th>
              <th scope="col">Counted?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Letters</td>
              <td>a, Z, é, ß, ж</td>
              <td>Yes, one each</td>
            </tr>
            <tr>
              <td>Digits</td>
              <td>0–9</td>
              <td>Yes, one each</td>
            </tr>
            <tr>
              <td>Punctuation and symbols</td>
              <td>. , ! ? ’ @ # $ % &amp;</td>
              <td>Yes, one each</td>
            </tr>
            <tr>
              <td>Spaces</td>
              <td>The space bar, tabs, non-breaking spaces</td>
              <td>Yes, in the “with spaces” total</td>
            </tr>
            <tr>
              <td>Line breaks</td>
              <td>Pressing Enter</td>
              <td>Usually yes, as one character</td>
            </tr>
            <tr>
              <td>Emoji</td>
              <td>🙂 👍🏽 🇵🇰</td>
              <td>Depends on the tool (see below)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="words">{s.words}</h2>
      <p>
        A word count tells you how many words there are; a character count tells you how long the text physically is.
        You can’t convert reliably from one to the other, because word length varies. “I saw it” is three words and 8
        characters, while “Unquestionably extraordinary” is two words and 28 characters.
      </p>
      <p>
        Use whichever unit the limit is set in. Essays and articles are usually limited in words. Social media posts,
        text messages, page titles and many form fields are limited in characters. If you need both, a counter that shows
        them side by side saves switching tools.
      </p>

      <h2 id="spaces">{s.spaces}</h2>
      <p>
        Take this short note, written on two lines:
      </p>
      <pre>
        <code>{"Café opens at 8.\nSee you there!"}</code>
      </pre>
      <ul>
        <li>
          <strong>31 characters with spaces:</strong> 22 letters, 1 digit, 2 punctuation marks, 5 spaces and 1 line
          break.
        </li>
        <li>
          <strong>25 characters without spaces:</strong> the same total minus the 5 spaces and the line break, because
          line breaks and tabs count as whitespace.
        </li>
      </ul>
      <p>
        When instructions don’t say which figure to use, assume spaces count. Our guide to{" "}
        <Link href="/blog/how-to-count-words-and-characters">counting words and characters</Link> lists common limits
        and when each figure applies.
      </p>

      <h2 id="letters">{s.letters}</h2>
      <p>
        A character count is not the same as a letter count. In <code>Hello, world! 2026</code>, there are 18
        characters, but only 10 letters. The rest are 4 digits, 2 punctuation marks and 2 spaces.
      </p>
      <p>
        Most limits count every character, so a letter count is rarely what you need. It does come up in word games,
        puzzles and some handwriting or typing exercises. Our Word Counter doesn’t show letters on their own, so for a
        short phrase the simplest method is to take the count without spaces and subtract the digits and punctuation
        marks you can see.
      </p>

      <h2 id="emoji">{s.emoji}</h2>
      <p>
        What you see as one character is sometimes stored as several pieces. Computers can count text in three main
        ways:
      </p>
      <ul>
        <li>
          <strong>Visible characters</strong> (Unicode calls them grapheme clusters): what a reader sees as one
          character.
        </li>
        <li>
          <strong>Code points:</strong> the individual Unicode values. An emoji with a skin tone is two code points: the
          emoji and the skin-tone modifier.
        </li>
        <li>
          <strong>UTF-16 code units:</strong> the storage units used inside many programming languages and web
          browsers. Most emoji take two.
        </li>
      </ul>
      <p>The same characters give quite different totals depending on the method:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Character</th>
              <th scope="col">Visible characters</th>
              <th scope="col">Code points</th>
              <th scope="col">UTF-16 units</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>é (typed as one letter)</td>
              <td>1</td>
              <td>1</td>
              <td>1</td>
            </tr>
            <tr>
              <td>é (e plus a combining accent)</td>
              <td>1</td>
              <td>2</td>
              <td>2</td>
            </tr>
            <tr>
              <td>👍 thumbs up</td>
              <td>1</td>
              <td>1</td>
              <td>2</td>
            </tr>
            <tr>
              <td>👍🏽 thumbs up with skin tone</td>
              <td>1</td>
              <td>2</td>
              <td>4</td>
            </tr>
            <tr>
              <td>🇵🇰 flag</td>
              <td>1</td>
              <td>2</td>
              <td>4</td>
            </tr>
            <tr>
              <td>👨‍👩‍👧 family</td>
              <td>1</td>
              <td>5</td>
              <td>8</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The two forms of “é” look identical. Which one you get depends on the keyboard, the app or where the text was
        copied from, so the same word can have different counts in some tools.
      </p>
      <p>
        The <Link href="/word-counter">Word Counter</Link> counts visible characters, so every row in the table counts
        as one. That matches what you see on screen, but it means a tool that counts UTF-16 units can report a higher
        number for text with emoji.
      </p>

      <h2 id="platforms">{s.platforms}</h2>
      <h3>Posts on X</h3>
      <p>
        X doesn’t count every character equally. According to{" "}
        <a href="https://docs.x.com/fundamentals/counting-characters" rel="noopener">
          X’s developer documentation
        </a>
        , most Latin letters, digits and punctuation count as 1 toward the 280 limit, while Chinese, Japanese and Korean
        characters and every emoji count as 2. Every link counts as 23 characters, however long or short it is. A post
        with several emoji or links can therefore be rejected even though a plain counter shows it under 280.
      </p>
      <h3>Text messages (SMS)</h3>
      <p>
        A single SMS holds 160 characters when it uses only the basic GSM character set, which covers English letters,
        digits and common punctuation. If the message contains even one character outside that set, such as an emoji or
        many non-Latin letters, the phone switches to a different encoding and one message holds only 70 characters.
        Longer messages are split into parts, and each part holds slightly less (153 or 67 characters) to make room for
        the information that joins them back together.
      </p>
      <h3>Web forms</h3>
      <p>
        A form field with a character limit usually counts characters the way the browser stores them, in UTF-16 units.
        An emoji can therefore use two of the allowed characters. If a field rejects text that your counter says fits,
        emoji or other symbols are a likely cause.
      </p>

      <h2 id="test">{s.test}</h2>
      <p>
        To show how far apart the methods can be, we measured six realistic messages on December 1, 2026: once with our
        Word Counter’s code, and once each with the counting rules of browsers, file storage, text messages and X.
        The SMS and X columns apply the published rules (the GSM 03.38 alphabet for SMS, and X’s weighting) with our
        own script; carriers and apps can differ slightly in edge cases.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Message</th>
              <th scope="col">Word Counter</th>
              <th scope="col">Browser (UTF-16)</th>
              <th scope="col">Bytes (UTF-8)</th>
              <th scope="col">As a text message</th>
              <th scope="col">X weighted</th>
            </tr>
          </thead>
          <tbody>
            {measured.map(([name, text, ours, utf16, bytes, sms, x]) => (
              <tr key={name}>
                <th scope="row">
                  {name}
                  <span className="mt-1 block font-mono text-xs font-normal text-ink-600">{text}</span>
                </th>
                <td>{ours}</td>
                <td>{utf16}</td>
                <td>{bytes}</td>
                <td>{sms}</td>
                <td>{x}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>What the measurements show:</p>
      <ul>
        <li>
          <strong>One emoji can double the cost of a text message.</strong> The plain reminder fits in one 160-character
          message. Adding a single 🙂 switches the whole message to the larger encoding, where the limit is 70, so the
          same reminder becomes two parts. If you pay per message, check for emoji before sending in bulk.
        </li>
        <li>
          <strong>Some ordinary symbols count double in SMS.</strong> €, [ ], {"{ }"}, ^, ~, | and \ are in the GSM
          extension table and take two places each, which is why the 41-character sale text uses 47 of its 160.
        </li>
        <li>
          <strong>Non-Latin scripts are not “heavier” on X, but they are in SMS.</strong> The Urdu message counts as 41 on
          X, the same as its visible length, because Arabic script is weighted 1. As a text message it must use the
          70-character encoding.
        </li>
        <li>
          <strong>Links are fixed-length on X.</strong> The post’s 60-character address counts as 23, so the post scores
          78 even though it is 114 characters long.
        </li>
        <li>
          <strong>Bytes matter for storage, not for reading.</strong> The Urdu text is 41 characters but 73 bytes,
          because each Arabic letter takes two bytes in UTF-8. Databases and some QR code limits count bytes, which is
          why our QR Code Generator shows a byte counter rather than a character counter.
        </li>
      </ul>

      <h2 id="differ">{s.differ}</h2>
      <ul>
        <li>
          <strong>Emoji and combined characters,</strong> counted as visible characters by some tools and as several
          units by others.
        </li>
        <li>
          <strong>Line breaks.</strong> Windows can store a line break as two characters (carriage return and line feed).
          Some tools count them as two, others as one.
        </li>
        <li>
          <strong>Invisible characters.</strong> Text copied from web pages or documents can contain zero-width spaces
          or non-breaking spaces. You can’t see them, but they are counted. A zero-width space even counts toward the
          “without spaces” total in many tools, because it isn’t treated as whitespace.
        </li>
        <li>
          <strong>Trailing spaces and blank lines</strong> at the end of pasted text.
        </li>
        <li>
          <strong>Smart punctuation.</strong> Curly quotes and dashes are single characters, but some systems convert
          them to plain characters or to codes, which can change the total.
        </li>
      </ul>
      <p>
        If an exact count decides whether your text is accepted, trust the count of the place you are submitting to and
        leave a small margin.
      </p>

      <h2 id="apps">{s.apps}</h2>
      <ul>
        <li>
          <strong>Microsoft Word:</strong> select <strong>Review › Word Count</strong>, or click the word count in the
          status bar. The window shows characters with and without spaces.
        </li>
        <li>
          <strong>Google Docs:</strong> select <strong>Tools › Word count</strong> or press Ctrl + Shift + C (⌘ + Shift
          + C on a Mac). See our step-by-step guide to{" "}
          <Link href="/blog/how-to-check-word-count-on-google-docs">checking the word count in Google Docs</Link>,
          including on a phone.
        </li>
        <li>
          <strong>Excel and Google Sheets:</strong> <code>=LEN(A1)</code> counts the characters in cell A1, including
          spaces. <code>=LEN(SUBSTITUTE(A1,&quot; &quot;,&quot;&quot;))</code> counts them without ordinary spaces. Emoji
          may count as more than one character in spreadsheet formulas, so check them separately if they matter.
        </li>
      </ul>

      <h2 id="use">{s.use}</h2>
      <p>
        QuickToolsWorld doesn’t have a separate character counter, because the{" "}
        <Link href="/word-counter">Word Counter</Link> already shows character totals:
      </p>
      <ol>
        <li>Open the Word Counter and type or paste your text.</li>
        <li>
          Read <strong>Characters</strong> for the total with spaces, line breaks included, and{" "}
          <strong>Characters (no spaces)</strong> for the total without them.
        </li>
        <li>Edit the text in the box until it fits. The totals update with every change.</li>
        <li>
          Select <strong>Copy text</strong> to copy the edited version back to where you need it.
        </li>
      </ol>
      <p>
        Emoji and accented letters count as one character each, matching what you see. Your text is counted in your
        browser and isn’t uploaded or stored.
      </p>

      <ArticleFaq
        items={[
          {
            q: "Do spaces count as characters?",
            a: "Yes, in most character limits. Spaces, tabs and usually line breaks are included in the standard character count. Some counters also show a total without spaces, which you should use only when the instructions ask for it.",
          },
          {
            q: "How do I count characters without spaces?",
            a: "Use a counter that shows both totals, such as our Word Counter’s “Characters (no spaces)” figure, or Word’s Word Count window. In Excel or Google Sheets, =LEN(SUBSTITUTE(A1,\" \",\"\")) counts a cell without its ordinary spaces.",
          },
          {
            q: "Are emojis counted as one character?",
            a: "It depends on the tool. Counters that measure visible characters, like ours, count each emoji as one. Many systems count the stored units instead, so a simple emoji counts as 2 and a family or flag emoji can count as 4 or more. X counts every emoji as 2.",
          },
          {
            q: "Does punctuation count as characters?",
            a: "Yes. Full stops, commas, quotation marks, apostrophes and symbols such as @ and # each count as one character, both with and without spaces.",
          },
          {
            q: "Do line breaks count as characters?",
            a: "Usually yes, as one character each, and they count as whitespace in a total without spaces. Some programs count a Windows line break as two characters, so very tight limits are worth checking in the system you will submit to.",
          },
          {
            q: "Why does X say my post is too long when my counter shows less than 280?",
            a: "X weights some characters more heavily. Emoji and Chinese, Japanese and Korean characters count as 2, and every link counts as 23 characters. A standard counter counts each of these differently, so trust the counter in the X app when you are close to the limit.",
          },
        ]}
      />

      <p>
        For other quick text jobs, such as fixing capitalization, see the <Link href="/tools">full list of tools</Link>.
      </p>
    </ArticleLayout>
  );
}

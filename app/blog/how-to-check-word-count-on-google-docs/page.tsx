import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "how-to-check-word-count-on-google-docs";
export const metadata = postMetadata(SLUG);

const s = {
  desktop: "On a computer: use the Tools menu",
  shortcut: "The keyboard shortcut",
  selection: "Count only part of a document",
  live: "Keep the word count on screen while you type",
  mobile: "On an Android phone, iPhone or iPad",
  numbers: "What the numbers mean",
  excluded: "What Google Docs doesn’t count",
  test: "Our test: eight tricky lines in Google Docs and our Word Counter",
  trouble: "Word count missing or wrong? Causes and fixes",
  report: "Which number to report for a word limit",
  compare: "Google Docs versus a standalone word counter",
  when: "When a separate counter is useful",
  faq: "Frequently asked questions",
};

const help = "https://support.google.com/docs/answer/39003";

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)}>
      <p>
        To check the word count in Google Docs on a computer, open your document and select{" "}
        <strong>Tools › Word count</strong>, or press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd> (
        <kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd> on a Mac). A window shows the number of pages, words,
        characters and characters excluding spaces. In the Google Docs app on a phone or tablet, tap{" "}
        <strong>More</strong> (the three-dot menu) and then <strong>Word count</strong>.
      </p>
      <p>
        The steps below cover each method, how to count a selection, how to keep a live count on screen, and what
        Google Docs leaves out of its totals. The instructions follow{" "}
        <a href={help} rel="noopener">
          Google’s own help page on word count
        </a>
        . QuickToolsWorld is not affiliated with Google.
      </p>

      <h2 id="desktop">{s.desktop}</h2>
      <ol>
        <li>Open the document in Google Docs in your web browser.</li>
        <li>
          In the menu bar at the top, select <strong>Tools</strong>.
        </li>
        <li>
          Select <strong>Word count</strong>.
        </li>
        <li>Read the totals in the window that opens, then close it when you are done.</li>
      </ol>
      <p>
        The count applies to the whole document unless you have selected some text first. Google notes that word count is
        only available in Google Docs, not in its other editors such as Sheets and Slides.
      </p>

      <h2 id="shortcut">{s.shortcut}</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Computer</th>
              <th scope="col">Shortcut</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Windows or ChromeOS</td>
              <td>
                <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd>
              </td>
            </tr>
            <tr>
              <td>Mac</td>
              <td>
                <kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        This opens the same Word count window as the Tools menu. The shortcut is listed in{" "}
        <a href="https://support.google.com/docs/answer/179738" rel="noopener">
          Google’s list of Docs keyboard shortcuts
        </a>
        . If it does nothing, click inside the document first so that Google Docs, not another part of the browser, has
        the keyboard focus. A browser extension that uses the same shortcut can also block it.
      </p>

      <h2 id="selection">{s.selection}</h2>
      <p>
        To count one section, such as a single answer, an abstract or the introduction of an essay:
      </p>
      <ol>
        <li>Select the text by dragging across it, or click at the start and Shift-click at the end.</li>
        <li>
          Open <strong>Tools › Word count</strong> or press the shortcut.
        </li>
        <li>The window now reports the counts for the text you selected.</li>
      </ol>
      <p>
        This is the easiest way to check one part of a longer document against its own limit, for example each question
        on an application form drafted in a single doc.
      </p>

      <h2 id="live">{s.live}</h2>
      <p>If you are writing to a limit, you can keep a running count visible on a computer:</p>
      <ol>
        <li>
          Open <strong>Tools › Word count</strong>.
        </li>
        <li>
          Tick <strong>Display word count while typing</strong> and select <strong>OK</strong>.
        </li>
        <li>
          A small box appears in the bottom-left corner of the document and updates as you write. Click it to choose
          whether it shows pages, words, characters or characters without spaces.
        </li>
        <li>
          To remove it, click the box and choose <strong>Hide word count</strong>.
        </li>
      </ol>

      <h2 id="mobile">{s.mobile}</h2>
      <p>The Google Docs app for Android, iPhone and iPad has a word count too:</p>
      <ol>
        <li>Open the document in the Google Docs app.</li>
        <li>
          Tap <strong>More</strong>, the three-dot menu at the top of the screen.
        </li>
        <li>
          Tap <strong>Word count</strong>.
        </li>
      </ol>
      <p>
        The app shows words, characters and characters excluding spaces. To count part of the document, select the text
        first. According to Google’s help page, word count isn’t available in the app for documents opened in Microsoft Office
        compatibility mode (for example, a .docx file you haven’t converted to Google Docs format). If you open a document in a phone’s web browser instead of the app, the menu layout may differ, so the
        app is the more reliable option.
      </p>

      <h2 id="numbers">{s.numbers}</h2>
      <ul>
        <li>
          <strong>Pages</strong> depends on the page size, margins, font and spacing, so it changes if you change the
          formatting even when the text stays the same.
        </li>
        <li>
          <strong>Words</strong> is the figure most essay and article limits use.
        </li>
        <li>
          <strong>Characters</strong> includes spaces. Use it for limits such as social media posts and many online
          forms.
        </li>
        <li>
          <strong>Characters excluding spaces</strong> leaves out the spaces. Use it only when the instructions ask for
          it.
        </li>
      </ul>
      <p>
        Not sure which character figure a limit uses? Our{" "}
        <Link href="/blog/online-character-counter">guide to counting characters</Link> explains how spaces, line breaks
        and emoji are counted.
      </p>

      <h2 id="excluded">{s.excluded}</h2>
      <p>
        According to Google, the word count covers everything in the document except <strong>headers, footers and
        footnotes</strong>, unless you select some text yourself. This matters if your limit includes footnotes, as some
        academic limits do. In that case, count the footnotes separately, for example by copying their text into a word
        counter, and add the two totals.
      </p>
      <p>
        If your document is split into several tabs, check which part of it the count covers before relying on the
        total. Google’s help page doesn’t describe how tabs are counted, so the simplest check is to select the text you
        need and count the selection.
      </p>
      <p>
        Also remember that word counters don’t all split words the same way. Hyphenated words, numbers such as “9:30”,
        web addresses and symbols can be counted differently by different tools. Our test below shows how large the
        difference can be.
      </p>

      <h2 id="test">{s.test}</h2>
      <p>
        On December 7, 2026 we typed eight lines into a new Google Doc in Chrome. Each line targets one thing word
        counters disagree about. We read Docs’ count for each line by selecting it and pressing <kbd>⌘</kbd> +{" "}
        <kbd>Shift</kbd> + <kbd>C</kbd>, then typed the same lines into our{" "}
        <Link href="/word-counter">Word Counter</Link> in the same browser.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Test line</th>
              <th scope="col">Google Docs</th>
              <th scope="col">Our Word Counter</th>
              <th scope="col">Why they differ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>The quick brown fox jumps over the lazy dog.</td>
              <td>9</td>
              <td>9</td>
              <td>Plain prose: no difference</td>
            </tr>
            <tr>
              <td>A well-known, state-of-the-art, up-to-date tool.</td>
              <td>5</td>
              <td>11</td>
              <td>Docs keeps each hyphenated word whole; we count each part</td>
            </tr>
            <tr>
              <td>Meet at 9:30 or 10.45 and bring $1,250.50 for 3 people.</td>
              <td>15</td>
              <td>12</td>
              <td>
                Docs split all three numbers at the colon, point and comma (9 + 30, 10 + 45, 1 + 250 + 50); we split
                only “9:30”
              </td>
            </tr>
            <tr>
              <td>Visit https://www.quicktoolsworld.com/word-counter or email support@quicktoolsworld.com today.</td>
              <td>12</td>
              <td>13</td>
              <td>Both tools break the web address and email address into several words</td>
            </tr>
            <tr>
              <td>One word—another word – a third - a fourth.</td>
              <td>7</td>
              <td>8</td>
              <td>Docs read “word—another” (an em dash with no spaces) as one word</td>
            </tr>
            <tr>
              <td>I’m sure it’s the students’ choice, isn’t it?</td>
              <td>8</td>
              <td>8</td>
              <td>Contractions count as one word in both</td>
            </tr>
            <tr>
              <td>Emoji test 👍 🎉 done.</td>
              <td>5</td>
              <td>3</td>
              <td>Docs counted each emoji as a word; we don’t</td>
            </tr>
            <tr>
              <td>C++ and C# / Node.js &amp; React (v19) are listed.</td>
              <td>9</td>
              <td>9</td>
              <td>Same total</td>
            </tr>
            <tr>
              <th scope="row">Whole document</th>
              <td>
                <strong>70</strong>
              </td>
              <td>
                <strong>73</strong>
              </td>
              <td>The line differences partly cancel out</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>What the test showed:</p>
      <ul>
        <li>
          <strong>Ordinary sentences gave identical counts.</strong> Every difference came from hyphens, numbers with
          punctuation, dashes, emoji or links.
        </li>
        <li>
          <strong>Hyphens made the biggest single difference.</strong> One line of hyphenated words was 5 words in Docs
          and 11 in our counter. Text full of compounds such as “long-term” or “evidence-based” will count higher in
          our tool than in Docs.
        </li>
        <li>
          <strong>Docs splits numbers that contain punctuation.</strong> “$1,250.50” counted as three words in Docs. A
          report with many figures, times or prices can therefore count higher in Docs.
        </li>
        <li>
          <strong>Characters differed for two exact reasons.</strong> Docs showed 397 characters and our counter 402.
          We count each of the seven line breaks as a character and Docs doesn’t (402 − 7 = 395); Docs counts each of
          the two emoji as two characters and we count them as one (395 + 2 = 397). Without spaces, the figures were
          342 in Docs and 340 in our counter: the same two emoji.
        </li>
        <li>
          <strong>Docs changed the text as we typed.</strong> It turned straight apostrophes into curly ones and made
          “Node.js” into a link. Neither changed the count, but text copied out of Docs isn’t always exactly what you
          typed.
        </li>
      </ul>
      <p>
        The practical rule: for normal prose the two counts match, so use whichever is convenient. For text with many
        hyphens, figures or emoji, check the count in the tool your limit is measured with.
      </p>

      <h2 id="trouble">{s.trouble}</h2>
      <p>
        Most problems people report have a cause that Google’s own documentation explains. Work down this table
        before assuming the count is broken:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">What you see</th>
              <th scope="col">Likely cause</th>
              <th scope="col">What to do</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>The total is lower than you expected</td>
              <td>Headers, footers and footnotes are left out of the whole-document count</td>
              <td>Count footnotes separately and add them, if your limit includes them</td>
            </tr>
            <tr>
              <td>The total suddenly dropped to a few words</td>
              <td>Some text is selected, so only the selection is counted</td>
              <td>Click once in the text to clear the selection, then count again</td>
            </tr>
            <tr>
              <td>Word count is missing from the menu in the app</td>
              <td>The file is open in Microsoft Office compatibility mode</td>
              <td>Convert it to Google Docs format, or use a computer</td>
            </tr>
            <tr>
              <td>There is no Word count option at all</td>
              <td>You are in Google Sheets or Slides, which don’t have one</td>
              <td>Paste the text into a Doc or a standalone counter</td>
            </tr>
            <tr>
              <td>The shortcut does nothing</td>
              <td>The document doesn’t have keyboard focus, or an extension uses the same keys</td>
              <td>Click inside the document, or use Tools › Word count</td>
            </tr>
            <tr>
              <td>Another counter shows a different number</td>
              <td>Counters split hyphenated words, numbers and links differently</td>
              <td>Use the count of whoever sets the limit, and leave a small margin</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="report">{s.report}</h2>
      <p>
        Google Docs gives you a number; your instructions decide whether it is the right one. Before you submit,
        check three things against the brief:
      </p>
      <ol>
        <li>
          <strong>What is included?</strong> If footnotes, the reference list, headings or appendices are excluded,
          select only the counted text and use the selection count. If footnotes are included, add them, because Docs
          leaves them out.
        </li>
        <li>
          <strong>Whose count is official?</strong> If you submit through a portal that counts words itself, its number
          is the one that applies. Paste a copy into the portal early to see whether it agrees with Docs.
        </li>
        <li>
          <strong>How strict is the limit?</strong> If the limit is a maximum, aim a little under it, because different
          counters can disagree by a few words on the same text (3 words on our 70-word test document above). Our{" "}
          <Link href="/blog/how-to-count-words-and-characters#test">test of four real texts</Link> shows how large that
          gap can be for technical writing.
        </li>
      </ol>

      <h2 id="compare">{s.compare}</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">Google Docs word count</th>
              <th scope="col">QuickToolsWorld Word Counter</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Where it works</th>
              <td>Text inside a Google Docs document</td>
              <td>Any text you can paste into a web page</td>
            </tr>
            <tr>
              <th scope="row">Words and characters</th>
              <td>Yes, with and without spaces</td>
              <td>Yes, with and without spaces</td>
            </tr>
            <tr>
              <th scope="row">Pages</th>
              <td>Yes</td>
              <td>No</td>
            </tr>
            <tr>
              <th scope="row">Sentences and paragraphs</th>
              <td>No</td>
              <td>Yes</td>
            </tr>
            <tr>
              <th scope="row">Reading and speaking time</th>
              <td>No</td>
              <td>Yes, estimates</td>
            </tr>
            <tr>
              <th scope="row">Headers, footers, footnotes</th>
              <td>Left out unless selected</td>
              <td>Counted if you paste them in</td>
            </tr>
            <tr>
              <th scope="row">Account needed</th>
              <td>A Google account to use Docs</td>
              <td>No; text stays in your browser</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        If your document is already in Google Docs, its built-in count is the quickest option. A separate counter is
        useful when the text lives somewhere else.
      </p>

      <h2 id="when">{s.when}</h2>
      <ul>
        <li>
          <strong>Text outside Google Docs,</strong> such as an email, a form field, a content management system or a
          social media draft.
        </li>
        <li>
          <strong>Checking the exact text you will submit.</strong> Pasting it into a counter shows the count for exactly
          what will be sent, including any footnotes you paste with it.
        </li>
        <li>
          <strong>Speeches and presentations,</strong> where a speaking-time estimate helps you fit a time slot.
        </li>
        <li>
          <strong>Sentence and paragraph counts,</strong> which help you spot paragraphs that have grown too long.
        </li>
        <li>
          <strong>PDF files,</strong> which Google Docs can only count after converting them. Our guide to{" "}
          <Link href="/blog/pdf-word-counter">counting words in a PDF</Link> covers the options.
        </li>
      </ul>
      <p>
        The <Link href="/word-counter">QuickToolsWorld Word Counter</Link> shows words, characters with and without
        spaces, sentences, paragraphs, and reading and speaking time as you type. For more on how counts are made and
        why they vary, read{" "}
        <Link href="/blog/how-to-count-words-and-characters">how to count words and characters</Link>.
      </p>

      <ArticleFaq
        items={[
          {
            q: "How do I see the word count in Google Docs?",
            a: "On a computer, open the document and select Tools, then Word count. The window shows pages, words, characters and characters excluding spaces. In the mobile app, tap More (three dots), then Word count.",
          },
          {
            q: "Is there a keyboard shortcut for word count in Google Docs?",
            a: "Yes. Press Ctrl + Shift + C on Windows or ChromeOS, or ⌘ + Shift + C on a Mac. It opens the same Word count window as the Tools menu.",
          },
          {
            q: "Can I check the word count of selected text?",
            a: "Yes. Select the text first, then open Tools › Word count or press the shortcut. The Word count window then reports the counts for the selected text instead of the whole document.",
          },
          {
            q: "Does Google Docs include footnotes in the word count?",
            a: "No. Google says the word count covers everything except headers, footers and footnotes, unless you select that text. If your limit includes footnotes, count them separately and add them to the total.",
          },
          {
            q: "How do I keep the word count visible in Google Docs?",
            a: "Open Tools › Word count, tick Display word count while typing and select OK. A box in the bottom-left corner then shows a live count. Click it to switch between words, characters and pages, or to hide it.",
          },
          {
            q: "Why is my Google Docs word count different from another counter?",
            a: "Tools follow different rules for hyphenated words, numbers, web addresses and symbols, and Google Docs leaves out headers, footers and footnotes. The difference is usually small. For a strict limit, use the count from the system you are submitting to.",
          },
        ]}
      />

      <p>
        Looking for other writing tools? The <Link href="/tools">full list of free tools</Link> includes a case
        converter for fixing capitalization.
      </p>
    </ArticleLayout>
  );
}

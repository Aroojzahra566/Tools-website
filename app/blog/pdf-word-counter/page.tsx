import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { WordCounter } from "@/components/tools/word-counter";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "pdf-word-counter";
export const metadata = postMetadata(SLUG);

const s = {
  how: "How to count the words in a PDF",
  types: "Text-based PDFs versus scanned PDFs",
  differ: "Why PDF word counts can differ",
  test: "We tested three common PDF problems",
  clean: "Cleaning up extracted text before you trust the total",
  other: "Other ways to get a PDF word count",
  examples: "Practical examples",
  faq: "Frequently asked questions",
};

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)} tool={<WordCounter />}>
      <p>
        A PDF word counter reads the text stored inside a PDF file and counts its words, characters and sentences. To
        count the words in a PDF, select <strong>Open PDF or text file</strong> in the counter above and choose your
        file. It is the same word counter for PDF and plain text that runs on our{" "}
        <Link href="/word-counter">Word Counter</Link> page: the file is read by your own browser, not uploaded, and
        the counts appear as soon as the text loads.
      </p>
      <p>
        There is one important catch: a PDF only has words to count if it contains real text. Many PDFs are scans,
        which are pictures of pages, and no word counter can read those without first converting them with optical
        character recognition (OCR). This guide explains how to tell the difference, why PDF word counts sometimes
        disagree with Microsoft Word or Google Docs, and how to tidy the text so the total reflects what you actually
        need to count.
      </p>

      <h2 id="how">{s.how}</h2>
      <ol>
        <li>
          In the counter at the top of this page (or on the <Link href="/word-counter">Word Counter</Link> page),
          select <strong>Open PDF or text file</strong> and choose your PDF. Files up to 50 MB are accepted.
        </li>
        <li>
          Wait a moment while your browser extracts the text. A message tells you how many pages were read and whether
          any page had no selectable text.
        </li>
        <li>
          Review the text in the editor. Delete anything your limit doesn’t include, such as a title page, a reference
          list or repeated page headers. The counts update as you edit.
        </li>
        <li>
          Read the totals: words, characters with and without spaces, sentences, paragraphs, unique words, and reading
          and speaking time.
        </li>
      </ol>
      <p>
        If you only need one section, such as an abstract or a single chapter, it is often faster to select that
        passage in your PDF reader, copy it, and paste it into the counter instead of opening the whole file.
      </p>


      <h2 id="types">{s.types}</h2>
      <p>
        Two PDFs can look identical on screen and still be completely different inside. What matters is how the PDF
        was made.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">Text-based PDF</th>
              <th scope="col">Scanned (image) PDF</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">How it is made</th>
              <td>Exported or “printed” from Word, Google Docs, a website or design software</td>
              <td>Created by a scanner, a phone scanning app, or by photographing pages</td>
            </tr>
            <tr>
              <th scope="row">Can you select a word?</th>
              <td>Yes, you can highlight and copy text</td>
              <td>No, dragging selects the whole page as a picture, or nothing</td>
            </tr>
            <tr>
              <th scope="row">Can it be word-counted?</th>
              <td>Yes, directly</td>
              <td>Only after OCR converts the images to text</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The quickest test is to try to select a single word in your PDF reader. If you can, the document has a text
        layer. If the Word Counter reports that no selectable text was found, or says that some pages had none, those
        pages are images. Mixed files are common too: a typed report with a scanned, signed form attached at the end.
      </p>
      <p>
        To count a scanned PDF, run it through OCR first. Many PDF editors include OCR, and Google Drive can convert
        PDFs and images to editable text by opening them with Google Docs, as described in{" "}
        <a href="https://support.google.com/drive/answer/176692" rel="noopener">
          Google’s help page on converting PDF and photo files to text
        </a>
        . OCR makes mistakes on faint, handwritten or unusual text, so skim the result before relying on its count.
      </p>

      <h2 id="differ">{s.differ}</h2>
      <p>
        If you count the same document as a PDF and as the original Word file, the totals often differ slightly. That
        is normal, and the reasons are predictable:
      </p>
      <ul>
        <li>
          <strong>Headers, footers and page numbers repeat on every page.</strong> In the original file they are stored
          once and many word processors leave them out of the count. In a PDF they are ordinary text on each page (our
          test below measured 10 extra words per page).
        </li>
        <li>
          <strong>Hyphenated line breaks.</strong> If the PDF hyphenates long words at the end of a line, the extracted
          text can contain “infor-” on one line and “mation” on the next. Counters see two words instead of one.
        </li>
        <li>
          <strong>Columns, tables and text boxes.</strong> PDF stores text as positioned pieces. Extraction usually
          keeps the right words, but they can come out in an unexpected order, and table cells may run together or be
          split apart.
        </li>
        <li>
          <strong>Footnotes and captions.</strong> These are part of the page in a PDF, so they are counted unless you
          remove them. Some word processors handle footnotes separately.
        </li>
        <li>
          <strong>Text inside images.</strong> Words in charts, logos and screenshots are pixels, not text, so they are
          not counted.
        </li>
        <li>
          <strong>Different word rules.</strong> Every counter makes its own decisions about hyphens, numbers and
          symbols. The QuickToolsWorld counter, for example, counts “well-known” as two words. Our guide to{" "}
          <Link href="/blog/how-to-count-words-and-characters#rules">how word counters decide what a word is</Link> compares these rules in detail.
        </li>
      </ul>

      <h2 id="test">{s.test}</h2>
      <p>
        To put numbers on these effects, we created three PDFs from text whose word count we already knew, using
        Chrome’s “Save as PDF”, and opened each one in our Word Counter on December 1, 2026:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">PDF</th>
              <th scope="col">Words in the original text</th>
              <th scope="col">Words counted from the PDF</th>
              <th scope="col">Difference</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Two-page report with a running header and “Page 1 of 2” footer</td>
              <td>585</td>
              <td>605</td>
              <td>+20 (+3.4%)</td>
            </tr>
            <tr>
              <td>Justified, automatically hyphenated narrow column</td>
              <td>80</td>
              <td>104</td>
              <td>+24 (+30%)</td>
            </tr>
            <tr>
              <td>Simple two-column page</td>
              <td>195</td>
              <td>195</td>
              <td>0</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>
          <strong>Headers and footers add up page by page.</strong> The header “Riverside Community Garden – Annual
          Report 2026” and the footer “Page 1 of 2” added 10 words to every page. Over a 30-page report, that would be
          about 300 words that the original document’s word count never included.
        </li>
        <li>
          <strong>Hyphenation had the biggest effect.</strong> Words broken across lines came out as two pieces, such as
          “telecommunica-” and “tions”, and each piece was counted. Long words in a narrow, justified column made this
          sample 30% longer. Ordinary documents have far fewer breaks, but technical and academic text with long words
          is affected most.
        </li>
        <li>
          <strong>The columns were read in the right order.</strong> The two-column page came out in reading order
          with an identical count. More complex layouts, such as magazine pages with sidebars and captions, can still
          come out scrambled, so skim the extracted text before trusting it.
        </li>
      </ul>
      <p>
        These PDFs were made in one program; files from other software can behave differently, but the same three
        checks apply to any PDF.
      </p>

      <h2 id="clean">{s.clean}</h2>
      <p>
        Once the text is in the editor, a few minutes of tidying makes the count much more accurate:
      </p>
      <ol>
        <li>
          <strong>Remove repeated headers and page numbers.</strong> Look at the line breaks between pages. A title or
          “Page 4 of 30” that appears at every break is usually a header or footer.
        </li>
        <li>
          <strong>Delete sections your limit excludes.</strong> Universities and journals often leave out the title
          page, reference list and appendices. Check your instructions.
        </li>
        <li>
          <strong>Decide what to do with citations and notes.</strong> If in-text citations such as “(Smith, 2021)” or
          numbered references such as “[4]” don’t count toward your limit, tick the matching{" "}
          <strong>Don’t count text in</strong> options below the editor rather than deleting them by hand. Our guide to{" "}
          <Link href="/blog/word-counter-without-brackets">counting words without brackets</Link> explains when that is
          appropriate.
        </li>
        <li>
          <strong>Rejoin hyphenated words</strong> if precision matters, for example when you are a few words from a
          strict limit.
        </li>
      </ol>

      <h2 id="other">{s.other}</h2>
      <p>
        Most PDF readers, including the free Adobe Acrobat Reader, don’t display a word count. If you prefer not to use
        an online counter, these alternatives work too:
      </p>
      <ul>
        <li>
          <strong>Use the original document.</strong> If you created the PDF yourself, the source file in Word or
          Google Docs has a built-in word count and avoids extraction problems altogether. See{" "}
          <Link href="/blog/how-to-check-word-count-on-google-docs">how to check word count in Google Docs</Link>.
        </li>
        <li>
          <strong>Convert the PDF in a word processor.</strong> Recent versions of Microsoft Word can open a PDF and
          convert it into an editable document. The layout may shift, but the word count is usually close.
        </li>
        <li>
          <strong>Copy and paste.</strong> Select all the text in your PDF reader, copy it, and paste it into any word
          counter. This is the most universal method and also works on phones.
        </li>
      </ul>
      <p>
        Whichever method you use, confidential documents deserve care. Some online PDF tools upload your file to their
        servers. The QuickToolsWorld Word Counter reads the PDF in your browser, so the file and its text stay on your
        device.
      </p>

      <h2 id="examples">{s.examples}</h2>
      <ul>
        <li>
          <strong>A student checking a dissertation PDF.</strong> The limit is 10,000 words, excluding references and
          appendices. Open the PDF, delete everything from the reference list onward, remove the running header, and
          check the remaining total.
        </li>
        <li>
          <strong>A translator quoting for a client’s brochure.</strong> Translators often price by word or by
          character. Open the PDF, check that no page was reported as having no selectable text, and use the word
          count or the character count (no spaces), depending on how you quote. If parts are scanned, ask the client
          for the source file.
        </li>
        <li>
          <strong>A job applicant with a PDF cover letter.</strong> An application form limits the letter to 400
          words. Paste just the body of the letter, without the address block and signature, to see exactly what will
          be judged.
        </li>
      </ul>

      <ArticleFaq
        items={[
          {
            q: "How do I count words in a PDF for free?",
            a: "Open the PDF in the QuickToolsWorld Word Counter with the Open PDF or text file button, or copy the text from your PDF reader and paste it in. Both are free and need no account. The file is read in your browser rather than uploaded.",
          },
          {
            q: "Why can’t a word counter read my PDF?",
            a: "The PDF is probably scanned, which means each page is an image with no text layer. Run it through OCR (optical character recognition) first, then count the resulting text. A password-protected PDF also needs to be opened in a PDF reader first.",
          },
          {
            q: "Is a PDF word count accurate?",
            a: "For text-based PDFs it is close, but not always identical to the original document. Headers, footers, page numbers, footnotes and hyphenated line breaks are extracted as ordinary text, so remove them if your limit leaves them out.",
          },
          {
            q: "Does Adobe Acrobat Reader show a word count?",
            a: "No. The free Adobe Acrobat Reader doesn’t include a word count. Copy the text into a word counter, open the PDF in an online counter, or check the count in the original document if you have it.",
          },
          {
            q: "Is it safe to count words in a confidential PDF online?",
            a: "It depends on the tool. Some services upload files to their servers. The QuickToolsWorld Word Counter extracts the text in your own browser, so the PDF is not uploaded or stored.",
          },
        ]}
      />

      <p>
        Ready to check your document? Open the <Link href="/word-counter">free Word Counter</Link>, or browse{" "}
        <Link href="/tools">all of our tools</Link>.
      </p>
    </ArticleLayout>
  );
}

import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { ToolCallout } from "@/components/blog/tool-callout";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "how-to-create-a-qr-code";
export const metadata = postMetadata(SLUG);

const s = {
  how: "How QR codes store information",
  url: "How to create a QR code from a link",
  text: "QR codes for text, email, phone numbers and documents",
  wifi: "How to create a QR code for Wi-Fi",
  static: "Free codes that never expire: static vs dynamic",
  check: "How to check whether any code is static",
  tests: "What we found when we stress-tested QR codes",
  size: "Choosing the print size",
  download: "PNG or SVG?",
  test: "How to test a QR code before printing",
  features: "What our QR code generator can and can’t do",
  uses: "Where QR codes work well",
  safety: "Privacy and safety",
  mistakes: "Common mistakes",
  faq: "Frequently asked questions",
};

/** Measured on November 28, 2026: does the code still decode with a central square of this share covered? */
const levelRows: [string, string[]][] = [
  ["L (7%)", ["Yes", "No", "No", "No", "No"]],
  ["M (15%)", ["Yes", "Yes", "No", "No", "No"]],
  ["Q (25%)", ["Yes", "Yes", "Yes", "Yes", "No"]],
  ["H (30%)", ["Yes", "Yes", "Yes", "Yes", "Yes"]],
];

/** Measured in Chrome with the generator’s scan check on November 29, 2026. */
const colorRows: [string, string, string][] = [
  ["Black on white", "21:1", "Passed"],
  ["Dark navy on white (our default)", "17.4:1", "Passed"],
  ["Dark grey (#777) on white", "4.5:1", "Passed"],
  ["Mid grey (#808080) on white", "3.95:1", "Passed at 512 px, failed at 1024 px"],
  ["Grey (#888) on white", "3.5:1", "Failed"],
  ["Light grey (#999) on white", "2.8:1", "Failed"],
  ["Yellow on white", "1.4:1", "Failed"],
  ["Red on green", "1.0:1", "Failed"],
  ["White on black (inverted)", "21:1", "Only when inverted"],
];

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)}>
      <p>
        To create a QR code, paste your link or text into a QR code generator, generate the code, scan it with your
        phone, and download it. For a code that never expires, use a generator that makes <strong>static</strong>{" "}
        codes, which store your link in the pattern itself, and check that the scanned code shows your own address.
        For printing, keep dark squares on a light background, leave the blank margin untouched, and print it large
        enough for the scanning distance.
      </p>
      <p>
        That takes under a minute. The rest of this guide covers what decides whether a code works for years: why some
        free codes stop working, how to make Wi-Fi codes, and the results of our own tests on contrast, damage and
        content length, so you know where the limits really are.
      </p>

      <ToolCallout tool="qr-code-generator">
        Create a static QR code for a link, text or Wi-Fi network, choose the error correction and colors, and download
        a PNG or SVG. Each code is checked with a QR decoder before you download it. No sign-up and no redirects.
      </ToolCallout>

      <h2 id="how">{s.how}</h2>
      <p>
        A QR (“Quick Response”) code is a square barcode invented in 1994 by Denso Wave to track car parts. QR Code is a
        registered trademark of DENSO WAVE INCORPORATED. It is made of small squares called <strong>modules</strong>.
        Three large squares in the corners, the finder patterns, let a scanner locate the code and work out its angle.
        The other modules hold your content plus extra <strong>error-correction</strong> data, which lets a scanner
        rebuild the content when part of the code is dirty, scratched or covered.
      </p>
      <p>
        There are four error-correction levels, rated to recover roughly 7% (L), 15% (M), 25% (Q) or 30% (H) of the
        data. More content or a higher level means more modules, so the code gets denser and needs to be printed larger.
        Our <Link href="/qr-code-generator">QR Code Generator</Link> uses M by default and lets you choose any level.
      </p>

      <h2 id="url">{s.url}</h2>
      <ol>
        <li>
          Copy the full address of the page from your browser’s address bar, including <code>https://</code>.
        </li>
        <li>
          Open the <Link href="/qr-code-generator">QR Code Generator</Link>, keep <strong>Link or text</strong>{" "}
          selected and paste the address.
        </li>
        <li>
          Leave error correction on <strong>Medium</strong> for screens and normal prints. Choose{" "}
          <strong>Quartile</strong> or <strong>High</strong> for codes on packaging, outdoor signs or anything that may
          get scuffed.
        </li>
        <li>
          Optionally choose colors. Keep the foreground dark and the background light; the tool warns you if the
          contrast is too low.
        </li>
        <li>
          Select <strong>Generate QR code</strong>. The tool reads the finished code back with a QR decoder and shows
          “Scan check passed” when it decodes to exactly what you entered.
        </li>
        <li>Scan the preview with your own phone too, and check it opens the right page.</li>
        <li>
          Download a <strong>PNG</strong> for screens and documents, or an <strong>SVG</strong> for print.
        </li>
      </ol>
      <p>
        Including <code>https://</code> matters: without it, some scanners show the address as plain text rather than a
        tappable link. The generator encodes exactly what you type and never shortens or redirects your link, so the
        code works for as long as the page exists.
      </p>

      <h2 id="text">{s.text}</h2>
      <p>
        A QR code can hold any text, such as a serial number, short instructions or an event code. When scanned, the
        phone shows the text. A few formats trigger actions on most phones: <code>mailto:hello@example.com</code> starts
        an email, and <code>tel:+15551234567</code> offers to call the number. Support varies, so test on the phones
        your audience uses.
      </p>
      <p>
        A QR code can’t hold a file. To share a <strong>PDF</strong>, upload it somewhere with a public link, such as
        your website or a cloud storage share link, and encode the link. To share a <strong>location</strong>, copy the
        Share link from Google Maps or Apple Maps.
      </p>
      <p>
        Capacity depends on the error-correction level: up to 2,953 bytes at L, 2,331 at M, 1,663 at Q and 1,273 at H.
        Most English letters take one byte; accented letters, other alphabets and emoji take two to four. The tool
        shows a live byte count against the limit for the level you chose.
      </p>

      <h2 id="wifi">{s.wifi}</h2>
      <p>
        Phones recognise a special text format for Wi-Fi details, and scanning it offers to join the network without
        typing the password. In our generator, choose <strong>Wi-Fi network</strong>, then enter:
      </p>
      <ul>
        <li>
          <strong>Network name (SSID)</strong>, exactly as it appears on your devices, including capital letters.
        </li>
        <li>
          <strong>Security</strong>: “WPA, WPA2 or WPA3” for almost every home and office network, WEP for very old
          routers, or “No password” for an open network.
        </li>
        <li>
          <strong>Wi-Fi password</strong>, and whether the network is hidden.
        </li>
      </ul>
      <p>The tool builds the text for you. For a network called “Cafe Guest”, the code contains:</p>
      <pre>
        <code>WIFI:T:WPA;S:Cafe Guest;P:violin-crater-ember-41;;</code>
      </pre>
      <p>
        If the name or password contains <code>;</code>, <code>,</code>, <code>:</code>, <code>\</code> or{" "}
        <code>&quot;</code>, the format needs a backslash before that character (for example <code>Cafe\;Guest</code>).
        The tool adds these automatically, which is easy to get wrong when typing the format by hand. Anyone who can
        see the code can join the network, so print codes only for a guest network you are happy to share.
      </p>

      <h2 id="static">{s.static}</h2>
      <p>
        “Free QR code generator no expiration” is a common search, and the cause is almost always a{" "}
        <strong>dynamic</strong> code. A dynamic code doesn’t contain your link. It contains a short link to the
        provider’s server, which forwards people to your page. If a code made during a free trial is printed on flyers
        and the trial ends, scanning it may show a sign-up page or an error. The code didn’t expire; the redirect
        service behind it stopped, because a trial or subscription ended, a free plan hit a scan limit, or the service
        closed.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Comparison</span>
              </th>
              <th scope="col">Static code</th>
              <th scope="col">Dynamic code</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">What the pattern holds</th>
              <td>Your link or text itself</td>
              <td>A short link to the provider’s server</td>
            </tr>
            <tr>
              <th scope="row">Expires?</th>
              <td>No. It works as long as your link works</td>
              <td>Depends on the provider and your plan</td>
            </tr>
            <tr>
              <th scope="row">Change the destination later?</th>
              <td>No, you make a new code</td>
              <td>Yes</td>
            </tr>
            <tr>
              <th scope="row">Scan statistics</th>
              <td>No (your website analytics still work)</td>
              <td>Usually</td>
            </tr>
            <tr>
              <th scope="row">Account needed?</th>
              <td>Usually not</td>
              <td>Usually</td>
            </tr>
            <tr>
              <th scope="row">Who sees each scan?</th>
              <td>Only the website you link to</td>
              <td>The provider as well as your website</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Dynamic codes have real uses, such as large print runs where the destination will change. A free alternative
        that you can still edit: point a static code at a page on your own website, then update or redirect that page
        whenever you like. Our generator makes static codes only.
      </p>

      <h2 id="check">{s.check}</h2>
      <ol>
        <li>Point your phone’s camera at the code without tapping the link yet.</li>
        <li>Read the address shown in the preview.</li>
        <li>
          If it is your own address, such as <code>https://www.example.com/menu</code>, the code is static. A short link
          on someone else’s domain means it is dynamic and depends on that service.
        </li>
      </ol>
      <p>This works on codes you have already printed, and on any generator’s preview before you download.</p>

      <h2 id="tests">{s.tests}</h2>
      <p>
        Advice about QR codes is often vague (“use enough contrast”, “logos are fine”). We wanted numbers, so we
        generated codes with the same library our tool uses (<code>qrcode</code> for JavaScript) and tried to read each
        one back with <code>jsQR</code>, the open-source decoder our scan check uses. Tests 1 and 2 ran in Node.js on
        November 28, 2026; test 3 used the generator itself in Chrome on November 29. All are software tests on clean
        digital images. Phone cameras deal with blur, glare and angles, so treat
        the results as best-case limits and always test printed codes with real phones.
      </p>

      <h3>Test 1: how content changes the size of the code</h3>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Content</th>
              <th scope="col">Bytes</th>
              <th scope="col">Modules at L</th>
              <th scope="col">Modules at M</th>
              <th scope="col">Modules at H</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>A short page link</td>
              <td>44</td>
              <td>29 × 29</td>
              <td>33 × 33</td>
              <td>37 × 37</td>
            </tr>
            <tr>
              <td>Wi-Fi details (example above)</td>
              <td>50</td>
              <td>29 × 29</td>
              <td>33 × 33</td>
              <td>41 × 41</td>
            </tr>
            <tr>
              <td>The same link with three campaign tags</td>
              <td>112</td>
              <td>41 × 41</td>
              <td>45 × 45</td>
              <td>57 × 57</td>
            </tr>
            <tr>
              <td>300 characters of opening-hours text</td>
              <td>300</td>
              <td>61 × 61</td>
              <td>69 × 69</td>
              <td>89 × 89</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Adding campaign tags to a link made its code 36% wider in modules at level M (33 to 45). At the same printed
        size, each module is then about 27% smaller and harder for a camera to resolve. Keep links short, and if you
        need tracking tags, print the code a little larger.
      </p>

      <h3>Test 2: how much of a code can be covered</h3>
      <p>
        We covered a square in the middle of a 60-byte link’s code, first in white and then in black, roughly what a
        logo or a sticker does, and checked whether it still decoded both ways:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Error correction</th>
              <th scope="col">3% covered</th>
              <th scope="col">6%</th>
              <th scope="col">9%</th>
              <th scope="col">12%</th>
              <th scope="col">15%</th>
            </tr>
          </thead>
          <tbody>
            {levelRows.map(([level, cells]) => (
              <tr key={level}>
                <th scope="row">{level}</th>
                {cells.map((c, i) => (
                  <td key={i}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        At H the code still decoded with 20% covered, and failed at 25%. In every case the code survived well under its
        rated percentage, because a covered area also damages modules around its edges and the rating assumes the damage
        is spread evenly. In practice: if you add a logo, choose level H and keep the logo well inside that limit, around a
        tenth of the code’s area, because a phone camera has less margin than a clean digital image. At M, keep anything
        covering the code very small.
      </p>

      <h3>Test 3: which colors decode</h3>
      <p>
        For this test we used the generator itself in Chrome: we generated a code for a short link in each color pair,
        at 512 and 1024 pixels, and recorded what the built-in scan check reported.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Colors</th>
              <th scope="col">Contrast ratio</th>
              <th scope="col">Scan check</th>
            </tr>
          </thead>
          <tbody>
            {colorRows.map(([colors, ratio, result]) => (
              <tr key={colors}>
                <td>{colors}</td>
                <td>{ratio}</td>
                <td>{result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        The decoder stopped reading codes at a contrast of about 4:1: mid grey (3.95:1) passed at one size and failed at
        the other, which is exactly the kind of borderline result you don’t want on a printed flyer. Red on green is a
        useful warning: two strong colors can look very different to people and yet have almost identical brightness,
        which is all a scanner sees. The inverted code had perfect contrast but only decoded when the decoder was told
        to try inverting the image, and many camera apps don’t. That is why our tool warns below 4:1 and for
        light-on-dark codes, and why it checks every code before you download it.
      </p>

      <h2 id="size">{s.size}</h2>
      <p>
        To estimate printed size from a PNG, divide its pixel width by the printer resolution. At 300 dots per inch, a
        512-pixel image prints sharply at about 4.3 cm (1.7 in) and a 1024-pixel image at about 8.7 cm (3.4 in). An SVG
        has no such limit.
      </p>
      <p>
        A widely used rule of thumb is that a code scans from up to about ten times its width, so a 3 cm code works at
        arm’s length while a poster across a room needs a much larger one. Dense codes (test 1) need extra size. Treat
        this as a starting point and test in the real location.
      </p>

      <h2 id="download">{s.download}</h2>
      <ul>
        <li>
          <strong>PNG</strong> (128 to 1024 pixels square) suits web pages, slides, Word documents and small prints. PNG
          is lossless, so module edges stay sharp. Don’t convert it to JPEG, which blurs edges; our guide to{" "}
          <Link href="/blog/how-to-compress-images-online">JPEG, PNG and WebP</Link> explains why.
        </li>
        <li>
          <strong>SVG</strong> is a vector file that scales to any size without blurring, so it is the best choice for
          posters, packaging and anything sent to a printer or designer. Canva, Illustrator, Inkscape, Figma and
          recent versions of Word and PowerPoint can insert SVG files.
        </li>
      </ul>
      <p>
        If you change any setting after generating, the downloads are disabled until you generate again, so the file
        always matches what you see.
      </p>

      <h2 id="test">{s.test}</h2>
      <p>
        The built-in scan check confirms the image itself decodes correctly. It can’t test your print, lighting or
        distance, so before printing many copies:
      </p>
      <ul>
        <li>Scan it with at least two phones, ideally an iPhone and an Android phone.</li>
        <li>Check that the link opens the right page and that the page works well on a phone.</li>
        <li>Print one copy at the final size and scan it from the distance people will use, in the real lighting.</li>
        <li>Glossy laminates and dim rooms cause glare and blur; test those conditions if they apply.</li>
        <li>Rescan after any design change, such as new colors, a logo or a different size.</li>
      </ul>

      <h2 id="features">{s.features}</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Feature</th>
              <th scope="col">Our generator</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Static codes that don’t expire, no account</td>
              <td>Yes</td>
            </tr>
            <tr>
              <td>Links and any text</td>
              <td>Yes, up to the capacity of the chosen level</td>
            </tr>
            <tr>
              <td>Wi-Fi codes with automatic escaping</td>
              <td>Yes</td>
            </tr>
            <tr>
              <td>Error-correction level</td>
              <td>L, M, Q or H</td>
            </tr>
            <tr>
              <td>Colors</td>
              <td>Custom, with low-contrast and inverted-color warnings</td>
            </tr>
            <tr>
              <td>Scan check before download</td>
              <td>Yes, decoded in your browser with jsQR</td>
            </tr>
            <tr>
              <td>Downloads</td>
              <td>PNG (128–1024 px) and SVG, no watermark, 4-module quiet zone</td>
            </tr>
            <tr>
              <td>Where the code is made</td>
              <td>In your browser; your text and Wi-Fi password aren’t uploaded</td>
            </tr>
            <tr>
              <td>Logo in the code, custom shapes</td>
              <td>No</td>
            </tr>
            <tr>
              <td>Editable destination, scan tracking</td>
              <td>No (these need a dynamic code)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="uses">{s.uses}</h2>
      <ul>
        <li>
          <strong>Menus and table cards:</strong> link to a mobile-friendly menu page, not a large PDF.
        </li>
        <li>
          <strong>Business cards:</strong> keep the code at least about 2 cm wide and test it on the printed card.
        </li>
        <li>
          <strong>Posters and flyers:</strong> add a line saying what people get, such as “Scan to book a place”.
        </li>
        <li>
          <strong>Packaging and labels:</strong> link to instructions or a warranty page; use Q or H for surfaces that
          get handled.
        </li>
        <li>
          <strong>Presentations:</strong> let people open a link on their phone instead of typing it from a slide.
        </li>
        <li>
          <strong>Guest Wi-Fi:</strong> a framed Wi-Fi code saves reading out a long password. Our{" "}
          <Link href="/blog/how-to-create-strong-passwords">password guide</Link> covers choosing one that is strong but
          easy to read aloud.
        </li>
      </ul>

      <h2 id="safety">{s.safety}</h2>
      <p>
        Anyone who scans a QR code can read its content, so never put private passwords or notes in one (a guest Wi-Fi
        password is the exception). A static code has no expiry, so anything you print stays readable for as long as
        the paper survives.
      </p>
      <p>
        QR codes are also used in phishing, sometimes called “quishing”: fake codes stuck over real ones on parking
        meters or posters, or sent by email. Check the address your phone shows before opening a link, and be wary of
        any page asking for passwords or payment. See{" "}
        <a href="https://www.cisa.gov/secure-our-world/recognize-and-report-phishing" rel="noopener">
          CISA’s guide to phishing
        </a>
        .
      </p>

      <h2 id="mistakes">{s.mistakes}</h2>
      <ul>
        <li>
          <strong>Printing a trial code</strong> from a service you haven’t paid for, without checking the scanned
          address.
        </li>
        <li>
          <strong>Not testing before printing.</strong> One typo in a URL makes every copy useless.
        </li>
        <li>
          <strong>Printing too small</strong>, especially long links or text, which make dense codes.
        </li>
        <li>
          <strong>Low contrast or inverted colors</strong>, the most common cause of codes that won’t scan.
        </li>
        <li>
          <strong>Cropping the margin.</strong> The quiet zone lets scanners find the code’s edges.
        </li>
        <li>
          <strong>Linking to a page that may move.</strong> If it is renamed or deleted, a static code breaks.
        </li>
        <li>
          <strong>Saving as JPEG or stretching the image.</strong> Keep PNG or SVG and scale evenly.
        </li>
      </ul>

      <ArticleFaq
        items={[
          {
            q: "Can I generate a QR code for free, without it expiring?",
            a: "Yes. A static code stores your link or text in the pattern itself, so it has no expiry date and needs no account. The QuickToolsWorld QR Code Generator makes static codes only. Codes that stop working are usually dynamic codes whose trial or subscription ended.",
          },
          {
            q: "How do I make a QR code for Wi-Fi?",
            a: (
              <>
                In the <Link href="/qr-code-generator">QR Code Generator</Link>, choose Wi-Fi network, enter the network
                name, security type and password, then generate and download the code. Most current phone cameras offer
                to join the network when they scan it. Only share codes for a network you are happy for anyone who sees
                the code to use.
              </>
            ),
          },
          {
            q: "Which error-correction level should I choose?",
            a: "Medium (M) suits screens and most prints. Choose Quartile (Q) or High (H) for packaging, outdoor signs, or if you plan to put a logo over part of the code. Higher levels make the code denser, so print it a little larger.",
          },
          {
            q: "How do I create a dynamic QR code?",
            a: "You need a dynamic QR code service, which encodes a short link it controls so you can change the destination and count scans, usually with an account or subscription. QuickToolsWorld makes static codes only. For a free alternative you can still edit, encode a link on your own website and redirect it wherever you need.",
          },
          {
            q: "How do I add a QR code to Word, Canva or PowerPoint?",
            a: "Download the PNG or SVG and insert it like any other picture: Insert → Pictures in Word or PowerPoint, or Uploads in Canva. Resize by dragging a corner so it stays square, keep the white margin, and scan the final document or printout before sharing it.",
          },
          {
            q: "Can I track how many people scan my QR code?",
            a: "Not with a static code, because no server is involved when it is scanned. You can measure visits to the linked page with your website analytics, for example by adding campaign parameters to the URL. Our tests show these make the code denser, so print it slightly larger.",
          },
          {
            q: "How do I scan a QR code?",
            a: "Open your phone’s camera app, point it at the code and tap the link or text that appears. To scan a code in a saved photo or screenshot, use Google Lens on Android or the Photos app on iPhone.",
          },
        ]}
      />
    </ArticleLayout>
  );
}

import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { ToolCallout } from "@/components/blog/tool-callout";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "free-qr-code-generator";
export const metadata = postMetadata(SLUG);

const s = {
  what: "What a QR code is, in brief",
  expire: "Why some “free” QR codes stop working",
  compare: "Static and dynamic codes compared",
  check: "How to check that a code is static",
  choose: "What to look for in a free generator",
  ours: "How our generator compares",
  url: "Create a free QR code from a URL",
  text: "Create a QR code from text",
  test: "Download and test your code",
  when: "When a free static code is enough",
  mistakes: "Mistakes to avoid",
  faq: "Frequently asked questions",
};

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)}>
      <p>
        Making a QR code doesn’t have to cost anything. A code that stores your link directly keeps working for as long
        as the link does. What some services charge for, or switch off after a trial,
        is a <strong>dynamic</strong> code that sends people through the service’s own short link. To get a free code
        that never expires, use a generator that creates <strong>static</strong> codes, and check that the scanned code
        shows your own address.
      </p>
      <p>
        This guide explains how to tell the two kinds apart, what to look for in a free generator, and how to create,
        download and test a code without signing up. For the technical details of size, contrast and Wi-Fi codes, see
        our complete guide to <Link href="/blog/how-to-create-a-qr-code">creating a QR code</Link>.
      </p>

      <h2 id="what">{s.what}</h2>
      <p>
        A QR code is a square barcode that phone cameras can read. Its pattern of dark and light squares stores text:
        usually a web address, but it can also be plain text, an email address, a phone number or Wi-Fi details. When
        someone scans it, the phone decodes the text and offers to open the link or shows the message.
      </p>
      <p>
        The important point for choosing a generator is <em>where</em> the content lives. In a static code it is inside
        the pattern itself. In a dynamic code, the pattern holds a link to someone else’s server.
      </p>

      <h2 id="expire">{s.expire}</h2>
      <p>
        “Free QR code generator no expiration” is a common search, and the cause of the problem is usually a dynamic
        code. For example, if a code made during a free trial is printed on flyers and the trial then ends, scanning it
        may show a sign-up page or an error instead of the website.
      </p>
      <p>
        The code itself didn’t expire; a static code can’t. What stopped was the redirect service behind a dynamic code.
        Common reasons include:
      </p>
      <ul>
        <li>A free trial or subscription ended.</li>
        <li>The free plan has a limit on scans or on the number of active codes.</li>
        <li>The account was closed, or the service shut down.</li>
      </ul>
      <p>
        Not every dynamic code service works like this, and dynamic codes have real advantages. The point is to know
        which kind you are making before you print anything.
      </p>

      <h2 id="compare">{s.compare}</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col"></th>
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
              <th scope="row">Scan counts and statistics</th>
              <td>No</td>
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

      <h2 id="check">{s.check}</h2>
      <p>You can check any code in a few seconds, including one you have already printed:</p>
      <ol>
        <li>Open your phone’s camera and point it at the code, without tapping the link yet.</li>
        <li>Look at the address the phone shows in the preview.</li>
        <li>
          If it is your own address, such as <code>https://www.example.com/menu</code>, the code is static. If it is a
          short link on a different domain, the code is dynamic and depends on that service.
        </li>
      </ol>
      <p>
        You can do the same check on a code shown on screen before you download it, by scanning the preview with your
        phone.
      </p>

      <h2 id="choose">{s.choose}</h2>
      <ul>
        <li>
          <strong>Static codes by default,</strong> so the code doesn’t depend on the generator’s servers.
        </li>
        <li>
          <strong>No sign-up</strong> needed just to download a code.
        </li>
        <li>
          <strong>A clear download,</strong> such as a high-resolution PNG, with no watermark on the code.
        </li>
        <li>
          <strong>Size options</strong> large enough for print.
        </li>
        <li>
          <strong>Color choices with a contrast warning,</strong> because pale or inverted codes may not scan.
        </li>
        <li>
          <strong>The standard margin</strong> (quiet zone) included around the code.
        </li>
        <li>
          <strong>Privacy:</strong> ideally the code is made in your browser, so the content you type isn’t sent to a
          server.
        </li>
        <li>
          <strong>Honest limits:</strong> the generator should say which features it doesn’t offer, rather than revealing
          them after you have made the code.
        </li>
      </ul>

      <h2 id="ours">{s.ours}</h2>
      <p>
        The <Link href="/qr-code-generator">QuickToolsWorld QR Code Generator</Link> is free, makes static codes only, and
        doesn’t need an account. Here is exactly what it does and doesn’t do:
      </p>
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
              <td>Static codes that don’t expire</td>
              <td>Yes</td>
            </tr>
            <tr>
              <td>Sign-up or account</td>
              <td>Not needed</td>
            </tr>
            <tr>
              <td>Content</td>
              <td>Any link or text up to 2,331 bytes</td>
            </tr>
            <tr>
              <td>Download</td>
              <td>PNG, 128 to 1024 pixels square, no watermark</td>
            </tr>
            <tr>
              <td>Colors</td>
              <td>Custom foreground and background, with a low-contrast warning</td>
            </tr>
            <tr>
              <td>Quiet zone</td>
              <td>Included (4 modules)</td>
            </tr>
            <tr>
              <td>Where the code is made</td>
              <td>In your browser; your text isn’t uploaded</td>
            </tr>
            <tr>
              <td>SVG or PDF download</td>
              <td>No</td>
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

      <h2 id="url">{s.url}</h2>
      <ol>
        <li>
          Open the page you want to share and copy its full address, including <code>https://</code>.
        </li>
        <li>
          Open the <Link href="/qr-code-generator">QR Code Generator</Link> and paste the address into the{" "}
          <strong>Text or URL</strong> box.
        </li>
        <li>
          Choose a <strong>Size</strong>. 512 pixels is enough for screens and small prints; choose 1024 for posters.
        </li>
        <li>Keep the default black and white, or choose a dark foreground on a light background.</li>
        <li>
          Select <strong>Generate QR code</strong> and scan the preview with your phone.
        </li>
        <li>
          Select <strong>Download PNG</strong>.
        </li>
      </ol>
      <p>
        The generator encodes exactly what you paste. It doesn’t shorten your link or add a redirect, so the code will
        work for as long as that page exists.
      </p>

      <ToolCallout tool="qr-code-generator">
        Paste a link or text, generate the code and download a PNG. Free, static and with no sign-up.
      </ToolCallout>

      <h2 id="text">{s.text}</h2>
      <p>
        Type or paste any text instead of a link, such as a serial number, a short instruction or an event code. When
        someone scans it, their phone shows the text. Longer text makes a denser code, so keep it short and print the
        code larger if it contains more than a sentence or two.
      </p>
      <p>
        A few text formats make phones take an action. <code>mailto:</code> followed by an email address starts a new
        email, <code>tel:</code> followed by a number offers to call it, and a <code>WIFI:</code> code offers to join a
        network. The <Link href="/blog/how-to-create-a-qr-code">QR code guide</Link> shows the exact Wi-Fi format.
      </p>

      <h2 id="test">{s.test}</h2>
      <p>
        The download is saved as <code>qr-code.png</code>. PNG keeps the edges of the squares sharp, which is what
        scanners need, so avoid converting it to JPEG. Before you share or print the code:
      </p>
      <ul>
        <li>Scan it with at least two phones, ideally an iPhone and an Android phone.</li>
        <li>Make sure the link opens the intended page, and that the page is easy to use on a small screen.</li>
        <li>Print one copy at the final size and scan it from the distance people will use.</li>
        <li>If you change the text, size or colors, generate the code again and retest it.</li>
      </ul>

      <h2 id="when">{s.when}</h2>
      <p>A free static code is a good fit when:</p>
      <ul>
        <li>The link is unlikely to change, such as your website’s home page or a permanent menu page.</li>
        <li>You don’t need scan statistics, or your own website analytics are enough.</li>
        <li>You want the code to keep working without an account or subscription.</li>
      </ul>
      <p>
        A dynamic code may be worth paying for if you will print large runs and expect the destination to change, or
        need scan statistics from the code itself. A free alternative is to point a static code at a page on your own
        website. You can then update or redirect that page whenever you like, and the printed code keeps working.
      </p>

      <h2 id="mistakes">{s.mistakes}</h2>
      <ul>
        <li>
          <strong>Printing a trial code.</strong> Check the scanned address before printing anything from a service you
          haven’t paid for.
        </li>
        <li>
          <strong>Linking to a page that may move.</strong> If the page is renamed or deleted, a static code breaks.
        </li>
        <li>
          <strong>Skipping the test.</strong> A typo in the link makes every printed copy useless.
        </li>
        <li>
          <strong>Low contrast or a cropped margin,</strong> both common reasons for codes that won’t scan.
        </li>
        <li>
          <strong>Putting private information in a code.</strong> Anyone who scans it can read it.
        </li>
      </ul>

      <ArticleFaq
        items={[
          {
            q: "Can I generate a QR code for free?",
            a: "Yes. Free generators such as the QuickToolsWorld QR Code Generator create static codes you can download and use without an account.",
          },
          {
            q: "Do free QR codes expire?",
            a: "Static codes don’t expire, because the content is stored in the code itself. Codes that stop working are usually dynamic codes, which depend on a provider’s redirect service, trial or plan. A static code only stops working if the page it links to is removed.",
          },
          {
            q: "Do I need to sign up to make a QR code?",
            a: "Not for a static code. You need an account only for services that manage dynamic codes, track scans or store your codes for you.",
          },
          {
            q: "How do I create a QR code from a URL?",
            a: "Copy the full address, including https://, paste it into a QR code generator, generate the code, scan the preview to check it, and download it as a PNG.",
          },
          {
            q: "Can I add a logo to a free QR code?",
            a: "Some generators offer logos, which rely on error correction to keep the code readable. Our generator doesn’t add logos. If you add one in a design tool, keep it small and central, and test the final design on several phones.",
          },
          {
            q: "Is it safe to use a free QR code generator?",
            a: "It can be. Prefer one that makes static codes, so scans don’t pass through someone else’s server, and one that creates the code in your browser. Always scan the finished code and check that it opens your own address.",
          },
        ]}
      />

      <p>
        Need to make an image smaller before adding it to a flyer, or count the words on a poster? See all the{" "}
        <Link href="/tools">free tools</Link>.
      </p>
    </ArticleLayout>
  );
}

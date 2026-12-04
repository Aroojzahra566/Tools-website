import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { QrCodeGenerator } from "@/components/tools/qr-code-generator";
import { toolMetadata } from "@/lib/metadata";

export const metadata = toolMetadata("qr-code-generator");

export default function Page() {
  return (
    <ToolPage
      slug="qr-code-generator"
      intro="Create a static QR code for a website link, any text or your Wi-Fi network. Choose the error correction and colors, check that it scans, and download it as a PNG or SVG."
      tool={<QrCodeGenerator />}
      faqs={[
        {
          question: "How do I create a QR code for a link?",
          answer:
            "Copy the full web address, including “https://”, and paste it into the box. Select Generate QR code, check the preview, then download it. Scan the downloaded image with your phone to confirm it opens the right page before you print or share it.",
        },
        {
          question: "How much text can a QR code hold?",
          answer:
            "It depends on the error-correction level: up to 2,953 bytes at Low, 2,331 at Medium, 1,663 at Quartile and 1,273 at High. Most English letters use one byte, while accented letters and emoji use two to four. In practice, keep links and messages short: a long link makes a dense pattern that is harder to scan when printed small.",
        },
        {
          question: "Do these QR codes expire?",
          answer:
            "No. The text or link is stored in the pattern itself, so the code keeps working for as long as the content it points to exists. The trade-off is that you can’t change the destination after printing; you would need to generate a new code.",
        },
        {
          question: "Can I use the QR codes commercially?",
          answer:
            "Yes. The images you generate are yours to use on packaging, menus, flyers, business cards or anywhere else.",
        },
        {
          question: "Is the text I enter sent anywhere?",
          answer:
            "No. The code is drawn in your browser, so the link or text you enter, including a Wi-Fi password, is not sent to our servers or stored.",
        },
      ]}
    >
      <h2>How to create a QR code</h2>
      <ol>
        <li>
          Choose <strong>Link or text</strong> and enter a full link (such as <code>https://example.com</code>) or any
          text, or choose <strong>Wi-Fi network</strong> and fill in the network name, security type and password.
        </li>
        <li>
          Pick an error-correction level. Medium suits screens and most prints; Quartile or High suit packaging,
          outdoor signs and codes that may get scuffed. The byte counter shows how much of that level’s capacity you
          have used.
        </li>
        <li>
          Choose the PNG size, from 128 to 1,024 pixels, and optionally the colors. The tool warns you if they don’t
          contrast enough or are inverted.
        </li>
        <li>
          Select <strong>Generate QR code</strong>. The tool reads the finished code back with a QR decoder and confirms
          it contains exactly your content, or tells you what is wrong.
        </li>
        <li>
          Download a <strong>PNG</strong> for screens and documents, or an <strong>SVG</strong> that scales to any size
          for print. If you change a setting, generate again; the downloads stay disabled until the preview matches.
        </li>
      </ol>

      <h2>What you can put in a QR code</h2>
      <p>
        The code contains exactly the text you enter. Phones decide what to do with it from its format:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Content</th>
              <th scope="col">What to enter</th>
              <th scope="col">What a phone does</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Website link</td>
              <td>
                <code>https://www.example.com/menu</code>
              </td>
              <td>Offers to open the page</td>
            </tr>
            <tr>
              <td>Email address</td>
              <td>
                <code>mailto:hello@example.com</code>
              </td>
              <td>Starts a new email on most phones</td>
            </tr>
            <tr>
              <td>Phone number</td>
              <td>
                <code>tel:+15551234567</code>
              </td>
              <td>Offers to call the number</td>
            </tr>
            <tr>
              <td>Wi-Fi network</td>
              <td>Choose Wi-Fi network and fill in the form</td>
              <td>Offers to join the network</td>
            </tr>
            <tr>
              <td>Plain text</td>
              <td>A reference number or short note</td>
              <td>Shows the text</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        For Wi-Fi, the tool builds the standard <code>WIFI:</code> text for you and adds the backslashes needed when a
        network name or password contains <code>;</code>, <code>,</code>, <code>:</code>, <code>\</code> or{" "}
        <code>&quot;</code>, which is easy to get wrong by hand. A map location or a
        document works through a link: copy the place’s share link from Google Maps or Apple Maps, or upload the
        file somewhere that gives it a public link, then encode that link. A QR code can point to a file but can’t
        contain one.
      </p>
      <p>
        Shorter content makes a simpler pattern with larger squares, which scans more easily from a distance. In our
        tests, adding three campaign tags to a short link made its code 36% wider in squares. The error-correction
        levels are rated to recover about 7%, 15%, 25% or 30% of a damaged code; our tests of how much a code can
        really lose are in the <Link href="/blog/how-to-create-a-qr-code#tests">QR code guide</Link>.
      </p>

      <h2>How to scan and test your code</h2>
      <p>
        The built-in scan check proves the image decodes correctly, but not that it works in print, in poor light or at
        a distance. Test it the way people will use it:
      </p>
      <ol>
        <li>Open the downloaded file on your computer screen, or print a test copy at the size you plan to use.</li>
        <li>
          Point your phone’s camera app at it. Most current iPhone and Android cameras recognise QR codes without a
          separate app, and show a banner with the link or text.
        </li>
        <li>Check that it opens the exact page, starts the right email or joins the right network.</li>
        <li>Try a second phone, ideally a different brand, and scan from the distance people will actually use.</li>
      </ol>
      <p>
        If it won’t scan, the usual causes are low contrast, a light pattern on a dark background, a code printed too
        small, or a link typed without <code>https://</code>.
      </p>

      <h2>Static code limitations</h2>
      <p>
        Codes made here are <strong>static</strong>: the content is stored in the pattern itself. That has
        advantages and limits:
      </p>
      <ul>
        <li>
          <strong>They don’t expire</strong> and don’t depend on any service, so the code works for as long as the
          page or details it contains are valid.
        </li>
        <li>
          <strong>They can’t be edited.</strong> To change the destination, create a new code and replace the
          printed one. If you may need to change it later, encode a page you control and update that page instead.
          Our guide to <Link href="/blog/how-to-create-a-qr-code#static">choosing a free QR code that never expires</Link> explains
          how to tell static and dynamic codes apart.
        </li>
        <li>
          <strong>There is no scan tracking.</strong> No redirect is added, so neither we nor you can count scans.
        </li>
        <li>
          <strong>No logos or custom shapes.</strong> The tool creates standard square codes in the colors you choose.
          If you add a logo in a design tool, choose High error correction and keep the logo small.
        </li>
      </ul>

      <h2>Printing tips</h2>
      <ul>
        <li>Use the SVG for print, or a PNG of 768 px or larger, and print the code at least 2 cm (about 0.8 inches) wide.</li>
        <li>
          Keep the plain margin around the code. Scanners need this quiet zone to find the edges, so the generator
          adds one four squares (modules) wide, as the QR code standard recommends.
        </li>
        <li>Use a dark foreground on a light background. Light-on-dark codes fail on many phones.</li>
      </ul>
      <p>
        Our guide to <Link href="/blog/how-to-create-a-qr-code">creating a QR code</Link> covers sizes for print, free
        codes that expire, and our tests of contrast, logos and long links. To create a strong Wi-Fi password
        first, use the <Link href="/password-generator">Password Generator</Link>.
      </p>
    </ToolPage>
  );
}

import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { QrCodeGenerator } from "@/components/tools/qr-code-generator";
import { toolMetadata } from "@/lib/metadata";

export const metadata = toolMetadata("qr-code-generator");

export default function Page() {
  return (
    <ToolPage
      slug="qr-code-generator"
      intro="Create a QR code for a website link, a short message or any other text. Choose the size and colors, then download it as a PNG image."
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
            "This generator accepts up to 2,331 bytes. Most English letters use one byte, while accented letters and emoji use two to four. In practice, keep links and messages as short as you can: a long link makes a dense pattern that is harder to scan when printed small.",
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
          Enter a full link (such as <code>https://example.com</code>) or any text in the box. The counter shows how
          many of the 2,331 available bytes you have used.
        </li>
        <li>
          Choose the image size, from 128 to 1,024 pixels, and optionally the foreground and background colors. The
          tool warns you if the two colors don’t contrast enough to scan reliably.
        </li>
        <li>
          Select <strong>Generate QR code</strong> and check the preview. If you change the text, size or colors
          afterwards, generate it again so the preview and download match.
        </li>
        <li>
          Select <strong>Download PNG</strong>. The image is saved as <code>qr-code.png</code> at the size you chose.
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
              <td>
                <code>WIFI:T:WPA;S:MyNetwork;P:MyPassword;;</code>
              </td>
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
        For Wi-Fi, replace <code>MyNetwork</code> and <code>MyPassword</code> with your network name and password,
        exactly as they are written, and use <code>T:nopass</code> for an open network. A map location or a
        document works through a link: copy the place’s share link from Google Maps or Apple Maps, or upload the
        file somewhere that gives it a public link, then encode that link. A QR code can point to a file but can’t
        contain one.
      </p>
      <p>
        Shorter content makes a simpler pattern with larger squares, which scans more easily from a distance. This
        generator uses error-correction level M, which lets a code be read with roughly 15% of it damaged or dirty.
      </p>

      <h2>How to scan and test your code</h2>
      <ol>
        <li>Open the downloaded PNG on your computer screen, or print a test copy at the size you plan to use.</li>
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
          Our guide to <Link href="/blog/free-qr-code-generator">choosing a free QR code generator</Link> explains
          how to tell static and dynamic codes apart.
        </li>
        <li>
          <strong>There is no scan tracking.</strong> No redirect is added, so neither we nor you can count scans.
        </li>
        <li>
          <strong>No logos or custom shapes.</strong> The tool creates standard square codes in the colors you choose,
          as PNG images.
        </li>
      </ul>

      <h2>Printing tips</h2>
      <ul>
        <li>Download 768 px or larger for print, and print the code at least 2 cm (about 0.8 inches) wide.</li>
        <li>
          Keep the plain margin around the code. Scanners need this quiet zone to find the edges, so the generator
          adds one four squares (modules) wide, as the QR code standard recommends.
        </li>
        <li>Use a dark foreground on a light background. Light-on-dark codes fail on many phones.</li>
      </ul>
      <p>
        Our guide to <Link href="/blog/how-to-create-a-qr-code">creating a QR code</Link> covers sizes for print,
        Wi-Fi codes in more detail and when a dynamic code is worth paying for. To create a strong Wi-Fi password
        first, use the <Link href="/password-generator">Password Generator</Link>.
      </p>
    </ToolPage>
  );
}

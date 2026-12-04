import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { ImageCompressor } from "@/components/tools/image-compressor";
import { toolMetadata } from "@/lib/metadata";
import { formatBytes, MAX_FILE_BYTES } from "@/lib/tools/image";

export const metadata = toolMetadata("image-compressor");

export default function Page() {
  return (
    <ToolPage
      slug="image-compressor"
      intro="Make JPEG, PNG and WebP images smaller for websites, email and messaging. Adjust the quality, compare the result with the original, and download it."
      tool={<ImageCompressor />}
      faqs={[
        {
          question: "How do I compress an image to 100 KB?",
          answer:
            "Choose your image, select JPEG output, and set Target size to “Under 100 KB”. The tool picks the highest quality that fits and, if necessary, reduces the dimensions. Check the result in the preview, then download it. The same steps work for 20 KB, 50 KB, 200 KB, 500 KB and 1 MB.",
        },
        {
          question: "Why does a file “under 100 KB” show as 97.7 KB?",
          answer:
            "Targets use 1 KB = 1,000 bytes, so “under 100 KB” means at most 100,000 bytes. The size display counts 1 KB as 1,024 bytes, so 100,000 bytes appears as 97.7 KB. This way the file is accepted by forms that use either definition.",
        },
        {
          question: "Does compressing an image reduce its quality?",
          answer:
            "JPEG and WebP compression removes some fine detail, but at quality settings around 70–85% the difference is usually hard to see. PNG output is lossless, so quality is unchanged and only resizing makes it smaller. After compressing, drag the before-and-after slider over the preview to check the result at full size before you download.",
        },
        {
          question: "Are my images uploaded to a server?",
          answer:
            "No. Your browser decodes and re-encodes the image on your device using the Canvas API. The file never leaves your computer or phone.",
        },
        {
          question: "Why did my compressed image get bigger?",
          answer:
            "Images that are already heavily compressed, very small, or simple graphics saved as PNG can grow when they are re-encoded. The tool tells you when this happens and lets you keep the original. Lowering the quality, resizing, or switching to WebP usually helps.",
        },
        {
          question: "Does compressing remove photo metadata?",
          answer:
            "Yes. Re-encoding through a canvas does not copy EXIF metadata such as camera details or GPS location into the new file. The image is rotated correctly before saving, so photos stay the right way up.",
        },
      ]}
    >
      <h2>How to compress an image</h2>
      <ol>
        <li>Drag an image onto the upload area, or select <strong>Choose an image</strong>.</li>
        <li>Pick an output format and move the <strong>Quality</strong> slider. The preview and file size update automatically.</li>
        <li>Need the file under a limit, such as 100 KB for an online form? Choose it under <strong>Target size</strong> instead of setting the quality yourself.</li>
        <li>Optionally choose a maximum size under <strong>Resize</strong>. Reducing pixel dimensions often saves more space than lowering quality.</li>
        <li>Drag the comparison slider to check the result against the original, then select <strong>Download</strong>.</li>
      </ol>

      <h2>Compress an image to 100 KB, 200 KB or another size limit</h2>
      <p>
        Job applications, admission forms, exam registrations and government portals often reject images above a fixed
        size, commonly 20 KB, 50 KB, 100 KB or 200 KB. Choose the limit under <strong>Target size</strong> and the tool
        does the rest:
      </p>
      <ol>
        <li>It tries a high quality first. If the file is already small enough, you get the best-looking version.</li>
        <li>Otherwise, it searches for the highest JPEG or WebP quality that still fits under the limit.</li>
        <li>
          If even a low quality is too large, it reduces the image’s dimensions step by step until the file fits, and
          tells you the new size in pixels. Nothing is resized without a message.
        </li>
      </ol>
      <p>
        Targets use 1 KB = 1,000 bytes, so a file made “under 100 KB” is at most 100,000 bytes. That passes forms that
        count 1 KB as 1,000 bytes and those that count it as 1,024 bytes. The result shows the exact byte count. Very
        small targets, such as 20 KB, work best for small images like passport-style photos and signatures. For larger
        photos, start by choosing a smaller size under <strong>Resize</strong>, such as 800 px. Some forms also set
        required pixel dimensions or a file type (usually JPEG), so check the form’s instructions.
      </p>

      <h2>How the compression works</h2>
      <p>
        The tool draws your image onto an HTML canvas inside the browser and exports it again with the format and
        quality you choose. JPEG and WebP are <em>lossy</em> formats: at lower quality settings they discard fine detail
        that is hard to notice, which can shrink files dramatically. The size you see is the exact size of the file you
        will download.
      </p>
      <p>
        Because the image is re-encoded, metadata such as camera details and location is not carried over. Results vary
        between browsers, as each uses its own encoder.
      </p>

      <h2>Settings and limits</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Setting</th>
              <th scope="col">Options</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Input files</th>
              <td>
                JPEG (.jpg, .jpeg), PNG and WebP, up to {formatBytes(MAX_FILE_BYTES)}. HEIC photos and GIFs aren’t
                supported; animated WebP files are saved as a single still frame.
              </td>
            </tr>
            <tr>
              <th scope="row">Output format</th>
              <td>
                JPEG and PNG in every modern browser, and WebP where your browser can save it (the option is disabled
                if not).
              </td>
            </tr>
            <tr>
              <th scope="row">Quality</th>
              <td>10% to 100%, starting at 75%. Applies to JPEG and WebP only, because PNG is lossless.</td>
            </tr>
            <tr>
              <th scope="row">Target size</th>
              <td>Under 20 KB, 50 KB, 100 KB, 200 KB, 500 KB or 1 MB</td>
            </tr>
            <tr>
              <th scope="row">Resize</th>
              <td>Keep the original, or limit the longest side to 3840, 2560, 1920, 1280 or 800 pixels</td>
            </tr>
            <tr>
              <th scope="row">Very large images</th>
              <td>
                Above about 16.7 megapixels, images are scaled down to stay within browser memory limits, and the tool
                tells you
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Quality, dimensions and file size</h2>
      <p>
        Two things decide the file size: the number of pixels and how heavily they are compressed. Halving the width
        and height leaves a quarter of the pixels, which usually saves more space than any quality setting, so resize
        first if the image is bigger than it will be displayed. Then lower the quality until you can see a difference
        in the comparison view, and go back up a step.
      </p>
      <p>
        Choosing a format matters too. Use JPEG for photos that must open everywhere, WebP for the smallest files on
        websites (it also keeps transparency), and PNG when you need an exact, lossless copy, for example a screenshot
        with sharp text. A PNG can only get smaller here by being resized or converted.
      </p>
      <p>
        Results differ from image to image. A detailed photo of leaves compresses less than a plain sky, and an image
        that was already compressed may barely shrink, or even grow. The tool shows the exact size before you download,
        and tells you when the new file is larger than the original. In{" "}
        <Link href="/blog/how-to-compress-images-online#test">our test of a screenshot and a graphic</Link>, WebP was 43%
        smaller than JPEG for the screenshot, while JPEG was slightly smaller for the graphic.
      </p>

      <h2>Tips for smaller files</h2>
      <ul>
        <li>For photos on a website, a quality of 70–85% usually looks almost identical to the original at normal viewing size.</li>
        <li>Phone photos are often 4000 pixels wide or more. Resizing to 1920 or 1280 pixels is plenty for most web pages and email.</li>
        <li>Screenshots and logos with flat colors often compress better as WebP than as JPEG, without the blurry edges JPEG can create.</li>
      </ul>
      <p>
        Our guide to <Link href="/blog/how-to-compress-images-online">compressing images online</Link> explains lossy
        and lossless compression, the right dimensions for websites, and how to reduce photo size on a phone.
      </p>
    </ToolPage>
  );
}

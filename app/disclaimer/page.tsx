import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Disclaimer: Tool Accuracy and Intended Use",
  description: `Read the ${siteConfig.name} disclaimer on the accuracy of our tools and guides, their intended use, and why to check important results.`,
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  const name = siteConfig.name;
  return (
    <InfoPage title="Disclaimer" path="/disclaimer" updated={siteConfig.legalLastUpdated}>
      <p>
        {name} provides free tools and guides for everyday tasks. We aim to make them accurate, and each tool page
        explains how its results are produced and where its limits are. This page sets out what the tools and guides
        are, and are not, intended for.
      </p>

      <h2>Intended use</h2>
      <p>
        The tools are for general, everyday tasks: checking the length of a text, preparing an image, creating a QR
        code or password, changing capitalization and doing percentage arithmetic. They are not designed or tested
        for purposes where an error could cause serious harm, such as medical, legal, engineering or safety-critical
        work.
      </p>

      <h2>Check important results</h2>
      <p>
        Results are produced automatically and can be wrong in some situations, for example because of unusual input
        or differences between browsers. Before relying on a result for something that matters, such as a submission
        deadline, an invoice, a grade or a printed product, check it independently:
      </p>
      <ul>
        <li>
          <strong>Word Counter:</strong> other software may count words and sentences slightly differently. If a limit
          is set by a school, publisher or platform, use their counting method as the final word. Text extracted from
          a PDF can include headers, footers and page numbers, and scanned pages can’t be read at all. Excluding
          bracketed text is only appropriate when whoever sets the limit allows it.
        </li>
        <li>
          <strong>Percentage Calculator:</strong> results are rounded for display. It applies standard formulas but is
          not a substitute for professional financial, tax or academic advice.
        </li>
        <li>
          <strong>Case Converter:</strong> it follows general rules and can’t reliably recognise names, brands and
          abbreviations. Review converted text before publishing it.
        </li>
        <li>
          <strong>Image Compressor:</strong> results depend on the image and your browser’s encoder, and a compressed
          file is not always smaller. Keep your original images, and check that the result meets any form’s size,
          dimension and format rules.
        </li>
        <li>
          <strong>QR Code Generator:</strong> codes are static and can’t be edited after you create them. Always scan
          a code on more than one phone before printing or sharing it.
        </li>
      </ul>

      <h2>Passwords and security</h2>
      <p>
        The Password Generator uses your browser’s cryptographically secure random number generator, and its strength
        rating is an estimate based on length and character variety. No password is guaranteed to be safe from every
        attack. How well an account is protected also depends on how the password is stored, whether it is reused,
        and whether two-step sign-in is turned on. Security advice in our guides is general and can’t account for
        your particular situation or your employer’s policies.
      </p>

      <h2>Guides and other information</h2>
      <p>
        Our guides explain general methods and are checked against the sources they cite at the time of writing.
        Software, browsers, style guides and security recommendations change, so information can become out of date.
        Each guide shows when it was published and last updated. If a decision depends on the information, confirm it
        with the original source or a qualified professional.
      </p>

      <h2>External links and advertising</h2>
      <p>
        Links to other websites, such as official guidance, are provided for reference. We don’t control those sites
        and don’t endorse their products or services. Advertisements shown on the site come from third parties
        through Google AdSense and are not endorsements by {name}.
      </p>

      <h2>Reporting a mistake</h2>
      <p>
        If you find an error in a tool or guide, please tell us through the <Link href="/contact">contact page</Link>,
        including the input you used and the result you expected, so we can check and correct it.
      </p>

      <p>
        For the terms that apply to your use of the site, see our <Link href="/terms">Terms &amp; Conditions</Link>.
      </p>
    </InfoPage>
  );
}

import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import { adsConfig } from "@/lib/ads";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} handles information: browser-based tools, contact form messages, hosting logs, Google AdSense and cookies.`,
  path: "/privacy-policy",
});

/*
 * This policy describes what the code actually does. Parts of it follow the configuration,
 * so the page never describes something that isn't set up:
 *  - Brevo is named only when BREVO_API_KEY is configured (read at build time; only a
 *    true/false value reaches the page, never the key).
 *  - The advertising section depends on lib/ads.ts: whether the AdSense script loads, and
 *    whether ad units are switched on.
 * Update privacyLastUpdated in lib/site.ts whenever this text changes, and review the
 * advertising section before ads start showing.
 */

const ext = { rel: "noopener noreferrer", target: "_blank" } as const;

function Email() {
  return <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>;
}

export default function PrivacyPolicyPage() {
  const scriptLoaded = adsConfig.scriptLoaded;
  const adsShown = adsConfig.enabled;
  const brevo = Boolean(process.env.BREVO_API_KEY);

  return (
    <InfoPage
      title="Privacy Policy"
      path="/privacy-policy"
      updated={siteConfig.privacyLastUpdated}
      lead={`This policy explains what information ${siteConfig.name} handles, which services process it, and the choices you have.`}
    >
      <h2 id="who">Who is responsible</h2>
      <p>
        {siteConfig.name} is an independently run website. This policy is published by the operator of{" "}
        {siteConfig.name}, who is responsible for the site and for the personal information described here. The
        operator publishes under the {siteConfig.name} name rather than a personal name. You can reach the operator at{" "}
        <Email /> for any privacy question or request.
      </p>

      <h2 id="summary">In brief</h2>
      <ul>
        <li>The six tools process what you enter in your browser. It is not sent to us or stored.</li>
        <li>If you send us a message, we receive the details you enter and use them to reply.</li>
        <li>
          Our hosting provider processes technical request data, such as your IP address, to deliver the site.
        </li>
        <li>
          Every page loads Google’s AdSense script, which lets Google receive information about your visit and use
          cookies.
        </li>
        <li>We don’t use analytics, we don’t set cookies of our own, and we don’t sell personal information.</li>
      </ul>

      <h2 id="tools">The tools</h2>
      <p>
        The Word Counter, Case Converter, Password Generator, Percentage Calculator, QR Code Generator and Image
        Compressor all run as code in your browser:
      </p>
      <ul>
        <li>Text you type or paste, and the numbers you calculate with, are processed on the page itself.</li>
        <li>
          PDFs and text files you open in the Word Counter are read from your device by your browser. PDF text is
          extracted on the page with PDF.js, an open-source library served from our own domain. The file is not
          uploaded.
        </li>
        <li>
          Images you choose are read from your device and re-encoded by your browser. They are not uploaded, and the
          compressed file is created on your device.
        </li>
        <li>
          Passwords are generated with your browser’s secure random number generator and exist only on the page until
          you leave it or generate another.
        </li>
        <li>QR codes are drawn in your browser from the text you enter, including any Wi-Fi password.</li>
      </ul>
      <p>
        None of this input is sent to our servers or saved in your browser’s storage. Reloading or closing the page
        clears it. No account is needed to use any part of the site.
      </p>

      <h2 id="contact-form">Messages you send us</h2>
      <p>
        If you use the <Link href="/contact">contact form</Link>, we receive your name, email address, chosen subject
        and message. The form sends them to our server, which passes them on as an email to our support inbox
        {brevo ? (
          <>
            {" "}
            through our email delivery provider,{" "}
            <a href="https://www.brevo.com/legal/privacypolicy/" {...ext}>
              Brevo
            </a>
          </>
        ) : null}
        . The email is stored by our email hosting provider. If you email <Email /> directly, we receive whatever you
        include in that email.
      </p>
      <p>
        To limit spam, our server briefly keeps a count of submissions per IP address in memory, for about ten
        minutes. It is not written to a database, and the server does not log the contents of messages.
      </p>
      <p>
        We use your message only to reply and to deal with the question or problem you raise. We do not add you to a
        mailing list.
      </p>

      <h2 id="hosting">Hosting and technical data</h2>
      <p>
        The site is hosted by{" "}
        <a href="https://vercel.com/legal/privacy-policy" {...ext}>
          Vercel
        </a>
        . Like any web server, Vercel’s systems process technical information about each request, such as your IP
        address, browser type, the page requested and the time, in order to deliver the site, keep it secure and
        prevent abuse. These records are kept by Vercel under its own retention rules. We do not use them to identify
        visitors.
      </p>
      <p>
        The site’s fonts are served from our own domain, so loading a page doesn’t contact a font service.
      </p>

      <h2 id="advertising">Advertising and cookies</h2>
      {scriptLoaded ? (
        <>
          <p>
            {siteConfig.name} uses Google AdSense, an advertising service from Google.{" "}
            {adsShown
              ? "Ads are shown on some pages and are labelled “Advertisement”."
              : "The AdSense script loads on every page so that Google can review the site for advertising; ad units are not currently displayed."}{" "}
            When the script loads, Google receives information such as your IP address, browser details and the page
            you are viewing, and Google and its partners may set or read cookies or similar technologies to serve and
            measure ads, including personalised ads where permitted.
          </p>
          <p>
            Before personalised ads are shown to visitors in the European Economic Area, the United Kingdom and
            Switzerland, Google requires those visitors to be asked for consent through a Google-certified consent
            message. We will use one before ads are shown in those regions.
          </p>
          <p>
            Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this
            website or other websites. Google’s use of advertising cookies enables it and its partners to serve ads
            based on those visits. Google may also allow other certified ad vendors to serve ads through AdSense,
            and those vendors may use cookies in the same way.
          </p>
          <p>
            You can opt out of personalised advertising from Google in{" "}
            <a href="https://adssettings.google.com/" {...ext}>
              Google’s ad settings
            </a>
            , and opt out of personalised advertising from many other vendors at{" "}
            <a href="https://www.aboutads.info/choices/" {...ext}>
              aboutads.info
            </a>{" "}
            or, in Europe,{" "}
            <a href="https://www.youronlinechoices.eu/" {...ext}>
              youronlinechoices.eu
            </a>
            . You can also read{" "}
            <a href="https://policies.google.com/technologies/partner-sites" {...ext}>
              how Google uses information from sites that use its services
            </a>
            . You can also block or delete cookies in your browser settings; the tools keep working without them.
          </p>
        </>
      ) : (
        <p>
          The site does not currently use advertising. If we introduce Google AdSense, this section will be updated
          before it is turned on.
        </p>
      )}
      <p>
        Apart from any cookies set by Google’s advertising services, {siteConfig.name} does not set cookies and does not
        use analytics or tracking tools.
      </p>

      <h2 id="sharing">Sharing and retention</h2>
      <p>
        We do not sell or rent personal information. Information is processed by the service providers named above
        only as needed to run the site and answer messages. We may also disclose information if the law requires it.
        We keep contact messages only as long as needed to handle your request and any follow-up.
      </p>

      <h2 id="rights">Your choices and rights</h2>
      <p>
        You can ask us what personal information we hold about you, and ask us to correct or delete it. Depending on
        where you live, for example in the European Economic Area, the United Kingdom or California, you may also have
        rights to object to or restrict processing and to complain to your data protection authority. Email <Email />{" "}
        with the subject “Privacy request”. We may need to confirm that the request comes from you.
      </p>

      <h2 id="children">Children</h2>
      <p>
        The site is intended for a general audience and is not directed at children under 13. If you believe a child
        has sent us personal information, contact us and we will delete it.
      </p>

      <h2 id="changes">Changes to this policy</h2>
      <p>
        We update this policy when the site or the services it uses change, and change the “Last updated” date at the
        top of the page.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        Questions about this policy can be sent to <Email /> or through the <Link href="/contact">contact page</Link>.
        See also our <Link href="/terms">Terms &amp; Conditions</Link> and <Link href="/disclaimer">Disclaimer</Link>.
      </p>
    </InfoPage>
  );
}

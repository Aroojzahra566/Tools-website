import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ToolFinder } from "@/components/tool-finder";
import { PostCard } from "@/components/blog/post-card";
import { latestPostPerTool } from "@/lib/blog";
import { Faq, type FaqItem } from "@/components/ui/faq";
import { JsonLd } from "@/components/ui/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { faqPageData } from "@/lib/structured-data";
import { absoluteUrl, siteConfig } from "@/lib/site";

// The homepage title already contains the brand, so it skips the "| Brand" suffix.
export const metadata: Metadata = pageMetadata({
  title: `${siteConfig.name} — Free Online Tools for Everyday Tasks`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

const inlineLink = "font-medium text-brand-600 underline decoration-brand-200 underline-offset-2 hover:decoration-brand-600";

const principles = [
  {
    title: "Your input stays on your device",
    text: (
      <>
        Text, images, passwords and numbers are processed by your browser and are not uploaded. The only information
        sent to us is a message you choose to send through the contact form. The{" "}
        <Link href="/privacy-policy" className={inlineLink}>
          Privacy Policy
        </Link>{" "}
        lists every service the site uses.
      </>
    ),
  },
  {
    title: "Free, with no account",
    text: "There is no sign-up, no usage limit and no paid version. Open a tool and use it straight away, on a computer or a phone.",
  },
  {
    title: "Methods and limits explained",
    text: "Each tool page explains how its results are worked out and where they can be wrong, such as names in title case, sentence counts around abbreviations, or images that won’t compress further.",
  },
];

/** Concrete tasks and the exact tool and setting to use. */
const tasks: { task: string; href: string; tool: string; how: string }[] = [
  { task: "Keep an essay or statement within a word limit", href: "/word-counter", tool: "Word Counter", how: "Words; tick bracket options if citations don’t count" },
  { task: "Count the words in a PDF without uploading it", href: "/word-counter", tool: "Word Counter", how: "Open PDF or text file (text-based PDFs up to 50 MB)" },
  { task: "Get a photo under a form’s size limit", href: "/image-compressor", tool: "Image Compressor", how: "JPEG with a target size, such as Under 100 KB" },
  { task: "Make website images load faster", href: "/image-compressor", tool: "Image Compressor", how: "WebP, quality 70–85%, longest side 1920 px or less" },
  { task: "Let guests join your Wi-Fi without typing the password", href: "/qr-code-generator", tool: "QR Code Generator", how: "Wi-Fi network, then download PNG or SVG" },
  { task: "Create a password for a new account", href: "/password-generator", tool: "Password Generator", how: "16+ characters; avoid look-alikes if you’ll type it" },
  { task: "Fix text typed with Caps Lock on", href: "/case-converter", tool: "Case Converter", how: "Sentence case, then check names" },
  { task: "Turn column names into code-friendly names", href: "/case-converter", tool: "Case Converter", how: "camelCase, snake_case or kebab-case, one per line" },
  { task: "Find a price before VAT or before a discount", href: "/percentage-calculator", tool: "Percentage Calculator", how: "Original value before a change of X%" },
  { task: "Report growth between two periods", href: "/percentage-calculator", tool: "Percentage Calculator", how: "Percentage increase from X to Y" },
];

/** What happens to your input in each tool, taken from the code. */
const dataFlow: { tool: string; text: string }[] = [
  { tool: "Word Counter", text: "Counts with your browser’s built-in language rules. PDFs are read on your device by PDF.js, served from our own domain." },
  { tool: "Image Compressor", text: "Decodes and re-encodes the image in the browser’s canvas. The file is never sent anywhere; the download is created in the page." },
  { tool: "QR Code Generator", text: "Draws the code in the page, then reads it back with an open-source decoder to confirm it scans as exactly what you typed." },
  { tool: "Password Generator", text: "Uses crypto.getRandomValues, the browser’s cryptographic random source, with unbiased selection. Passwords are never stored or sent." },
  { tool: "Case Converter and Percentage Calculator", text: "Plain calculations in the page. Results update as you type and disappear when you close the tab." },
];

const limits = [
  "No batch processing: images are compressed one at a time.",
  "No accounts or history: nothing is saved between visits, so copy or download results before closing the page.",
  "QR codes are static: you can’t change the link after printing or count scans.",
  "Scanned PDFs need OCR (text recognition) first; the Word Counter reads text-based PDFs only.",
  "Title case follows a general headline style, not one style guide exactly.",
];

const faqs: FaqItem[] = [
  {
    question: "Are my files uploaded to a server?",
    answer: (
      <>
        No. The tools run in your browser, so the text you type, the images you compress and the passwords you generate
        stay on your device. See the{" "}
        <Link href="/privacy-policy" className={inlineLink}>
          Privacy Policy
        </Link>{" "}
        for details.
      </>
    ),
  },
  {
    question: "Can I use the tools on my phone?",
    answer:
      "Yes. Every page adapts to phones and tablets. The Image Compressor can open photos from your gallery or camera roll, and downloads are saved by your phone’s browser.",
  },
  {
    question: "Which browsers are supported?",
    answer:
      "Current versions of Chrome, Edge, Firefox and Safari. Some options, such as WebP output in the Image Compressor, depend on your browser, and the tool tells you when one is unavailable.",
  },
  {
    question: "How do I report a problem or suggest a new tool?",
    answer: (
      <>
        Use the{" "}
        <Link href="/contact" className={inlineLink}>
          contact page
        </Link>
        . For a problem, tell us which tool you were using, your browser and device, and what happened.
      </>
    ),
  },
];

function HeroIntro() {
  return (
    <>
      <h1 className="max-w-3xl text-4xl leading-tight font-bold tracking-tight text-balance text-ink-900 sm:text-5xl">
        Free online tools for everyday tasks
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-ink-600">
        Six focused tools for jobs that come up at school, at work and at home: count the words in an essay or PDF,
        shrink a photo to an upload limit, make a QR code for your Wi-Fi, generate a password, fix capitalization and
        work out percentages. Every tool runs in your browser, with no account and no uploads.
      </p>
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteConfig.name,
          url: absoluteUrl("/"),
          description: siteConfig.description,
          inLanguage: "en",
          publisher: { "@id": absoluteUrl("/#organization") },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": absoluteUrl("/#organization"),
          name: siteConfig.name,
          url: absoluteUrl("/"),
          logo: absoluteUrl("/apple-icon"),
          email: siteConfig.contactEmail,
          contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: siteConfig.contactEmail },
        }}
      />
      <JsonLd data={faqPageData(faqs)} />

      <ToolFinder intro={<HeroIntro />} />

      <section aria-labelledby="tasks-heading" className="container-page mt-20 sm:mt-24">
        <div className="max-w-2xl">
          <h2 id="tasks-heading" className="text-2xl font-semibold tracking-tight text-ink-900">
            What you can do here
          </h2>
          <p className="mt-2 text-ink-600">
            Common tasks, the tool that handles each one, and the setting to choose. Students, writers, office workers,
            teachers and small businesses use the same few tools for different jobs.
          </p>
        </div>
        <div className="mt-6 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-surface text-ink-900">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Task
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Tool
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  What to use
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {tasks.map((t) => (
                <tr key={t.task}>
                  <td className="px-4 py-3 text-ink-800">{t.task}</td>
                  <td className="px-4 py-3">
                    <Link href={t.href} className={inlineLink}>
                      {t.tool}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-ink-600">{t.how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="how-heading" className="container-page mt-20 sm:mt-24">
        <h2 id="how-heading" className="text-2xl font-semibold tracking-tight text-ink-900">
          About QuickToolsWorld
        </h2>
        <p className="mt-2 max-w-3xl text-ink-600">
          QuickToolsWorld is an independently run site: six browser-based tools and a set of guides that explain the
          tasks behind them, each ending with a note on how it was checked.{" "}
          <Link href="/about" className={inlineLink}>
            Who runs it and how guides are checked
          </Link>
          .
        </p>
        <ul className="mt-6 grid gap-6 border-t border-line pt-6 md:grid-cols-3 md:gap-10">
          {principles.map(({ title, text }) => (
            <li key={title}>
              <h3 className="font-semibold text-ink-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{text}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-semibold text-ink-900">What happens to your input in each tool</h3>
        <dl className="mt-4 grid gap-x-10 gap-y-4 md:grid-cols-2">
          {dataFlow.map(({ tool, text }) => (
            <div key={tool}>
              <dt className="text-sm font-semibold text-ink-800">{tool}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink-600">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink-600">
          The site does load Google AdSense, which uses cookies to show and measure ads, and our host keeps standard
          server logs. Neither receives what you type or the files you open in a tool. The{" "}
          <Link href="/privacy-policy" className={inlineLink}>
            Privacy Policy
          </Link>{" "}
          explains both.
        </p>

        <h3 className="mt-10 font-semibold text-ink-900">What the tools don’t do</h3>
        <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-600">
          {limits.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="guides-heading" className="container-page mt-20 sm:mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id="guides-heading" className="text-2xl font-semibold tracking-tight text-ink-900">
              Guides
            </h2>
            <p className="mt-2 text-ink-600">
              In-depth guides to the tasks behind each tool, with worked examples and the details the tool pages leave out.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            All guides
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {latestPostPerTool().map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <div className="container-page mx-auto max-w-3xl py-20 sm:py-24">
        <Faq items={faqs} />
      </div>
    </>
  );
}

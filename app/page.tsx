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
        Count words, compress images, create QR codes, generate passwords, change text case and work out percentages.
        Every tool runs in your browser, with no account and no uploads.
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

      <section aria-labelledby="how-heading" className="container-page mt-20 sm:mt-24">
        <h2 id="how-heading" className="text-2xl font-semibold tracking-tight text-ink-900">
          How the tools work
        </h2>
        <ul className="mt-6 grid gap-6 border-t border-line pt-6 md:grid-cols-3 md:gap-10">
          {principles.map(({ title, text }) => (
            <li key={title}>
              <h3 className="font-semibold text-ink-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{text}</p>
            </li>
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
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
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

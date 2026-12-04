import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ToolLogo } from "@/components/tool-logo";
import { pageMetadata } from "@/lib/metadata";
import { postPath, postsForTool } from "@/lib/blog";
import { getTool, toolPath, tools, type ToolSlug } from "@/lib/tools";

export const metadata = pageMetadata({
  title: "All Free Online Tools for Text, Images, QR Codes & More",
  description:
    "Compare all six free tools: what each one does, its options and limits, and the guide that explains it. Word counter, image compressor, QR codes and more.",
  path: "/tools",
  absoluteTitle: true,
});

/** What each tool is for and what it can't do, so visitors can pick the right one. */
const details: Record<ToolSlug, { useFor: string; limits: string }> = {
  "word-counter": {
    useFor:
      "Checking essays, posts, manuscripts and form answers against a word or character limit. Works with pasted text, text files and text-based PDFs. Shows words, characters with and without spaces, sentences, paragraphs, unique words, reading and speaking time, and a word frequency table, and can leave bracketed text out of the count.",
    limits:
      "Counts can differ slightly from word processors around hyphens and abbreviations. Scanned PDFs need OCR first, and text extracted from a PDF includes headers and page numbers.",
  },
  "case-converter": {
    useFor:
      "Fixing text typed with Caps Lock on, formatting headings, or turning phrases into code and URL names. Converts to Title Case, Sentence case, UPPERCASE, lowercase, Capitalize Every Word, camelCase, snake_case and kebab-case.",
    limits: "Keeps acronyms and names typed with their capitals, but can’t recognise names typed in lowercase, so check proper nouns after converting.",
  },
  "image-compressor": {
    useFor:
      "Getting a photo under an upload limit such as 100 KB, or making images smaller for a website or email. Works with JPEG, PNG and WebP, with a quality slider, target sizes and resizing.",
    limits: "No HEIC or GIF input. Some images are already as small as they can get.",
  },
  "qr-code-generator": {
    useFor:
      "Turning a link, email address, phone number or short text into a QR code, or filling in a form for a Wi-Fi code. Choose the error correction and colors; each code is checked with a QR decoder before you download a PNG or SVG.",
    limits: "Codes are static: they can’t be edited or tracked after you create them. No logos.",
  },
  "password-generator": {
    useFor:
      "Creating a random password of 4 to 128 characters from the character types you choose, optionally without look-alike characters, with an estimate of its strength.",
    limits: "It doesn’t store passwords. Save each one in a password manager.",
  },
  "percentage-calculator": {
    useFor:
      "Finding a percentage of a number, what percent one number is of another, percentage increase, decrease and difference, adding or subtracting a percentage, and the original value before a change (such as a price before tax), with the formula shown.",
    limits: "Results show up to six decimal places; round them for money and grades.",
  },
};

const groups: { title: string; tools: ToolSlug[] }[] = [
  { title: "Writing and text", tools: ["word-counter", "case-converter"] },
  { title: "Images and sharing", tools: ["image-compressor", "qr-code-generator"] },
  { title: "Security", tools: ["password-generator"] },
  { title: "Numbers", tools: ["percentage-calculator"] },
];

export default function ToolsPage() {
  return (
    <>
      <div className="border-b border-line bg-surface">
        <div className="container-page pt-6 pb-10 sm:pt-8 sm:pb-12">
          <Breadcrumbs items={[{ name: "All Tools", path: "/tools" }]} />
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">All Free Online Tools</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-600">
            {tools.length} free tools for writing, images, security and everyday math. Each one runs in your browser,
            with no account and no uploads. Here is what each tool does, where its limits are, and which guide
            explains it.
          </p>
        </div>
      </div>

      <div className="container-page space-y-14 py-12 sm:py-16">
        {groups.map((group) => (
          <section key={group.title} aria-labelledby={`group-${group.tools[0]}`}>
            <h2 id={`group-${group.tools[0]}`} className="text-xl font-semibold tracking-tight text-ink-900">
              {group.title}
            </h2>
            <ul className="mt-4 grid gap-5 lg:grid-cols-2">
              {group.tools.map((slug) => {
                const tool = getTool(slug);
                const guides = postsForTool(slug);
                return (
                  <li key={slug} className="card flex flex-col p-6">
                    <div className="flex items-center gap-3">
                      <ToolLogo slug={slug} className="size-10 rounded-xl" />
                      <h3 className="text-lg font-semibold text-ink-900">
                        <Link href={toolPath(slug)} className="hover:text-brand-700">
                          {tool.name}
                        </Link>
                      </h3>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-ink-700">{details[slug].useFor}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">
                      <span className="font-medium text-ink-800">Limits:</span> {details[slug].limits}
                    </p>
                    {guides.length > 0 && (
                      <p className="mt-2 text-sm leading-relaxed text-ink-600">
                        <span className="font-medium text-ink-800">{guides.length === 1 ? "Guide:" : "Guides:"}</span>{" "}
                        {guides.map((g, i) => (
                          <span key={g.slug}>
                            {i > 0 && "; "}
                            <Link
                              href={postPath(g.slug)}
                              className="text-brand-600 underline decoration-brand-200 underline-offset-2 hover:decoration-brand-600"
                            >
                              {g.title}
                            </Link>
                          </span>
                        ))}
                      </p>
                    )}
                    <div className="mt-5 pt-1">
                      <Link href={toolPath(slug)} className="btn btn-primary">
                        Open the {tool.name}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

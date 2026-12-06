/**
 * Registry of blog posts. The blog listing, sitemap, homepage guides section
 * and the "guide" links on tool pages all read from this list. The article
 * text itself lives in app/blog/<slug>/page.tsx.
 */
import type { ToolSlug } from "./tools";

export interface Post {
  slug: string;
  /** Visible headline (H1). */
  title: string;
  /** <title> tag, used exactly as written (no automatic brand suffix). Keep it under about 60 characters. */
  metaTitle: string;
  /** Meta description and listing summary. Aim for 120–160 characters. */
  description: string;
  /** ISO dates (YYYY-MM-DD). Change `updated` only when the article meaningfully changes. */
  published: string;
  updated: string;
  /** Rounded estimate at 238 words per minute. */
  readingMinutes: number;
  /** The tool this article explains. Leave it out for overview articles that cover all the tools. */
  tool?: ToolSlug;
  /**
   * What was actually verified for this guide, shown in its "How we checked this guide" box. List only checks
   * that were really done, with the method, so readers can judge the evidence.
   */
  checks: string[];
}

export const posts: readonly Post[] = [
  {
    slug: "pdf-word-counter",
    title: "PDF Word Counter: How to Count Words in a PDF Accurately",
    metaTitle: "PDF Word Counter: Count Words in a PDF Online, Free",
    description:
      "Count the words in a PDF in your browser without uploading it, and see our test of how headers, hyphenation and columns change a PDF word count.",
    published: "2026-11-20",
    updated: "2026-12-01",
    readingMinutes: 8,
    tool: "word-counter",
    checks: ["Opened three PDFs made from text with a known word count (header and footer, hyphenated column, two columns) in the Word Counter and compared the totals.", "Confirmed that a file that isn’t a valid PDF gets a clear error message and that reading a PDF makes no network requests.", "Checked the Google Drive OCR instructions against Google’s help page."],
  },
  {
    slug: "word-counter-for-books",
    title: "Word Counter for Books: Manuscript Length, Chapters and Genre Ranges",
    metaTitle: "Word Counter for Books: Novel and Manuscript Word Counts",
    description:
      "Count a manuscript’s words, track chapters, and compare your draft with genre ranges and the word counts of ten classic books we counted ourselves.",
    published: "2026-11-20",
    updated: "2026-12-01",
    readingMinutes: 8,
    tool: "word-counter",
    checks: ["Counted ten Project Gutenberg books with the Word Counter’s own counting code, and with a simple split at spaces for comparison.", "Checked the length categories against the Nebula Awards rules published by SFWA.", "Genre ranges are commonly quoted guidance, cited to Writer’s Digest, not measurements of our own."],
  },
  {
    slug: "word-counter-without-brackets",
    title: "Word Counter Without Brackets: Exclude Text in Parentheses",
    metaTitle: "Word Counter Without Brackets or Parentheses",
    description:
      "Count words while leaving out text in parentheses, square brackets or curly braces, such as citations and stage directions, with worked examples and manual methods.",
    published: "2026-11-20",
    updated: "2026-12-01",
    readingMinutes: 6,
    tool: "word-counter",
    checks: ["Recalculated every count in the examples with the Word Counter’s own code.", "Ran the unclosed, nested, separate-type and cross-paragraph bracket rules through the code and recorded the results.", "Find-and-replace patterns for Word and Google Docs are standard wildcard and regular-expression syntax; check them on a copy."],
  },
  {
    slug: "how-to-calculate-percentage-increases",
    title: "How to Calculate Percentage Increase: Formula, Examples and Calculator",
    metaTitle: "How to Calculate Percentage Increase, With Calculator",
    description:
      "Work out a percentage increase in three steps, with price, pay and sales examples, yearly growth, and five spreadsheet formulas we tested in Google Sheets.",
    published: "2026-11-06",
    updated: "2026-12-07",
    readingMinutes: 8,
    tool: "percentage-calculator",
    checks: ["Recalculated all worked examples, practice answers and the CAGR example independently in Python.", "Typed five correct and incorrect percentage-increase formulas into Google Sheets on December 7, 2026 and recorded what each one displayed.", "Tested the embedded calculator with normal values, a zero starting value and text input."],
  },
  {
    slug: "how-to-check-word-count-on-google-docs",
    title: "How to Check Word Count on Google Docs (Computer, Phone and Tablet)",
    metaTitle: "How to Check Word Count on Google Docs: Shortcut and Steps",
    description:
      "Find the word count in Google Docs on a computer or phone, count a selection, fix a wrong count, and see our test of where Docs and other counters disagree.",
    published: "2026-11-06",
    updated: "2026-12-07",
    readingMinutes: 10,
    tool: "word-counter",
    checks: ["Typed eight test lines into a new Google Doc on December 7, 2026 and recorded Docs’ word and character counts for the whole document and for each line selected on its own.", "Typed the same lines into our Word Counter in Chrome and compared the results line by line.", "Checked every step against Google’s Docs word count and keyboard shortcut help pages. Behaviour we didn’t test and Google doesn’t document, such as document tabs, isn’t described as fact."],
  },
  {
    slug: "online-character-counter",
    title: "Character Counter Guide: What Counts as a Character, Including Emoji",
    metaTitle: "Character Counter: What Counts, Spaces, Emoji and Limits",
    description:
      "How spaces, line breaks, accents and emoji are counted, with six real messages measured five ways: characters, browser units, bytes, SMS parts and X’s count.",
    published: "2026-11-06",
    updated: "2026-12-01",
    readingMinutes: 9,
    tool: "word-counter",
    checks: ["Measured six messages with the Word Counter’s code and computed UTF-16 length, UTF-8 bytes, SMS parts (GSM 03.38 rules) and X’s weighted count with our own script.", "Checked X’s weighting and link length against X’s character-counting documentation."],
  },
  {
    slug: "what-words-not-to-capitalize-in-a-title",
    title: "What Words Should Not Be Capitalized in a Title?",
    metaTitle: "Words Not to Capitalize in a Title: AP, APA, Chicago, MLA",
    description:
      "Which words stay lowercase in AP, APA, Chicago and MLA titles, with eight titles converted automatically and the corrections each style still needs.",
    published: "2026-11-06",
    updated: "2026-12-01",
    readingMinutes: 8,
    tool: "case-converter",
    checks: ["Checked the preposition rules against Chicago’s own Q&A on its 18th edition, APA’s minor-word definition and MLA’s style guidance.", "Converted eight titles with our Case Converter and listed the words each style would still change, using those rules."],
  },
  {
    slug: "how-to-compress-images-online",
    title: "How to Compress Images Online Without Losing Too Much Quality",
    metaTitle: "How to Compress Images Online Without Losing Quality",
    description:
      "Learn how to compress JPG, PNG and WebP images online, reduce photo file size, choose the right dimensions for websites, and check quality.",
    published: "2026-10-22",
    updated: "2026-10-25",
    readingMinutes: 11,
    tool: "image-compressor",
    checks: ["Compressed a screenshot and a graphic with six settings each in the Image Compressor in Chrome; all twelve downloads matched the size shown.", "Made the before-and-after crops from those downloaded files.", "No camera photograph was tested; photo advice is general guidance."],
  },
  {
    slug: "how-to-create-a-qr-code",
    title: "How to Create a QR Code That Never Expires: Links, Text and Wi-Fi",
    metaTitle: "How to Create a Free QR Code That Never Expires",
    description:
      "Create a static QR code for a link, text or Wi-Fi, avoid free codes that expire, and see our tests of how contrast, logos and long links affect scanning.",
    published: "2026-10-22",
    updated: "2026-11-29",
    readingMinutes: 11,
    tool: "qr-code-generator",
    checks: ["Measured code size and damage tolerance with the same QR library the tool uses and the jsQR decoder.", "Tested colour pairs with the generator’s own scan check in Chrome at 512 and 1024 px.", "Not tested: scanning with several phone models. Test printed codes with your own phones."],
  },
  {
    slug: "how-to-create-strong-passwords",
    title: "How to Create a Strong Password and Keep It Secure",
    metaTitle: "How to Create a Strong, Secure Password, With Examples",
    description:
      "Create a strong password or passphrase, see exactly how our generator picks characters, then keep accounts safe with a password manager, MFA and breach checks.",
    published: "2026-10-22",
    updated: "2026-12-01",
    readingMinutes: 14,
    tool: "password-generator",
    checks: ["Described the generator’s method from its source code and checked 5,000 generated passwords for look-alike characters and all four character types.", "Entropy figures are calculated (length × log₂ of the pool size); length guidance is cited to CISA and NIST."],
  },
  {
    slug: "how-to-calculate-percentages",
    title: "How to Calculate Percentages: Simple Formulas and Examples",
    metaTitle: "How to Calculate Percentages: Formulas and Examples",
    description:
      "Learn how to calculate a percentage of a number, exam marks, increases, decreases and percentage points, with simple formulas and worked examples.",
    published: "2026-10-22",
    updated: "2026-12-07",
    readingMinutes: 10,
    tool: "percentage-calculator",
    checks: ["Recalculated every worked example, including the weighted-percentage examples, independently in Python.", "Typed “200 + 10%” into Google Search’s calculator, Google Sheets and our Percentage Calculator on December 7, 2026 and recorded each result.", "Checked that each calculator panel named in the guide exists and gives the stated result."],
  },
  {
    slug: "how-to-count-words-and-characters",
    title: "How to Count Words and Characters, and Why Counters Disagree",
    metaTitle: "How to Count Words and Characters, With and Without Spaces",
    description:
      "What counts as a word or character, how spaces, hyphens, links and emoji change the total, common limits, and a test of four real texts counted two ways.",
    published: "2026-10-25",
    updated: "2026-11-29",
    readingMinutes: 10,
    tool: "word-counter",
    checks: ["Counted four real texts with the Word Counter’s code and with a whitespace split, checked with the wc command.", "Recalculated every example in the guide with the counter’s code."],
  },
  {
    slug: "what-is-a-capitalization-converter",
    title: "Capitalization Converter Guide: Title Case, Sentence Case and More",
    metaTitle: "Capitalization and Title Case Converter: How It Works",
    description:
      "How title case, sentence case and camelCase converters work, and our test of Google Docs, Google Sheets and our converter on four tricky headings.",
    published: "2026-10-31",
    updated: "2026-12-07",
    readingMinutes: 9,
    tool: "case-converter",
    checks: ["Applied Google Docs’ Title Case and Google Sheets’ PROPER function to four test headings on December 7, 2026 and compared them with our Case Converter.", "Generated every before-and-after example with the Case Converter’s own code, including acronyms, iPhone-style names and programming cases.", "Style-guide differences are summarised here and checked in detail in our title capitalization guide."],
  },
];

export function getPost(slug: string): Post {
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unknown post: ${slug}`);
  return post;
}

export function postPath(slug: string): string {
  return `/blog/${slug}`;
}

/** Newest first, for listings. Posts published on the same day keep their registry order. */
export function postsByDate(): Post[] {
  return [...posts].sort((a, b) => b.published.localeCompare(a.published));
}

/** The newest guide for each tool, for compact listings such as the homepage. */
export function latestPostPerTool(): Post[] {
  const seen = new Set<ToolSlug>();
  return postsByDate().filter((p) => p.tool !== undefined && !seen.has(p.tool) && (seen.add(p.tool), true));
}

/**
 * Related articles: other guides for the same tool first, then the newest
 * guides for other tools, up to `limit`.
 */
export function relatedPosts(slug: string, limit = 3): Post[] {
  const post = getPost(slug);
  const others = postsByDate().filter((p) => p.slug !== slug);
  const sameTool = others.filter((p) => p.tool === post.tool);
  const rest = others.filter((p) => p.tool !== post.tool);
  return [...sameTool, ...rest].slice(0, limit);
}

/** Guides that explain a given tool (used for links from tool pages). */
export function postsForTool(tool: ToolSlug): Post[] {
  return posts.filter((p) => p.tool === tool);
}

/** Formats an ISO date as e.g. "October 22, 2026" without depending on the server clock. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(
    Date.UTC(y, m - 1, d),
  );
}

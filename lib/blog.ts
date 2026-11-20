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
}

export const posts: readonly Post[] = [
  {
    slug: "pdf-word-counter",
    title: "PDF Word Counter: How to Count Words in a PDF Accurately",
    metaTitle: "PDF Word Counter: Count Words in a PDF Online, Free",
    description:
      "Count the words in a PDF in your browser, without uploading it. Learn why scanned PDFs need OCR and why PDF word counts can differ from Word or Google Docs.",
    published: "2026-11-20",
    updated: "2026-11-20",
    readingMinutes: 6,
    tool: "word-counter",
  },
  {
    slug: "how-word-counters-work",
    title: "How Word Counters Work: What Counts as a Word and Why Totals Differ",
    metaTitle: "How Word Counters Work, and Why Word Counts Differ",
    description:
      "How word counters decide what a word is, why hyphens, numbers and links change the total between tools, and how to choose a counter you can trust for strict limits.",
    published: "2026-11-20",
    updated: "2026-11-20",
    readingMinutes: 6,
    tool: "word-counter",
  },
  {
    slug: "word-frequency-counter",
    title: "Word Frequency Counter: Find Your Most Repeated Words",
    metaTitle: "Word Frequency Counter: Find Repeated Words in Text",
    description:
      "See how often each word appears in your text, why “the” always comes first, how stop words change the results, and how to use frequency to cut repetition.",
    published: "2026-11-20",
    updated: "2026-11-20",
    readingMinutes: 5,
    tool: "word-counter",
  },
  {
    slug: "word-counter-for-books",
    title: "Word Counter for Books: Manuscript Length, Chapters and Genre Ranges",
    metaTitle: "Word Counter for Books: Novel and Manuscript Word Counts",
    description:
      "Count the words in a book manuscript, track chapter lengths and progress, and compare your draft with commonly quoted novel lengths by genre.",
    published: "2026-11-20",
    updated: "2026-11-20",
    readingMinutes: 6,
    tool: "word-counter",
  },
  {
    slug: "word-counter-without-brackets",
    title: "Word Counter Without Brackets: Exclude Text in Parentheses",
    metaTitle: "Word Counter Without Brackets or Parentheses",
    description:
      "Count words while leaving out text in parentheses, square brackets or curly braces, such as citations and stage directions, with worked examples and manual methods.",
    published: "2026-11-20",
    updated: "2026-11-20",
    readingMinutes: 5,
    tool: "word-counter",
  },
  {
    slug: "percentage-increase-calculator",
    title: "Percentage Increase Calculator: Find the Increase Between Two Numbers",
    metaTitle: "Percentage Increase Calculator, With Formula and Examples",
    description:
      "Find the percentage increase between two numbers with a free calculator, then check the formula, worked examples for prices, pay and sales, and Excel formulas.",
    published: "2026-11-06",
    updated: "2026-11-06",
    readingMinutes: 7,
    tool: "percentage-calculator",
  },
  {
    slug: "how-to-calculate-percentage-increases",
    title: "How to Calculate Percentage Increases, Step by Step",
    metaTitle: "How to Calculate Percentage Increases: A Step-by-Step Guide",
    description:
      "Learn to work out a percentage increase by hand in three steps, check your answer, and solve price, salary and exam-mark problems, including working backwards.",
    published: "2026-11-06",
    updated: "2026-11-06",
    readingMinutes: 7,
    tool: "percentage-calculator",
  },
  {
    slug: "how-to-check-word-count-on-google-docs",
    title: "How to Check Word Count on Google Docs (Computer, Phone and Tablet)",
    metaTitle: "How to Check Word Count on Google Docs: Shortcut and Steps",
    description:
      "Find the word count in Google Docs from the Tools menu or with Ctrl + Shift + C, count selected text, keep a live count on screen, and check it on your phone.",
    published: "2026-11-06",
    updated: "2026-11-06",
    readingMinutes: 6,
    tool: "word-counter",
  },
  {
    slug: "online-character-counter",
    title: "Character Counter Guide: What Counts as a Character, Including Emoji",
    metaTitle: "Character Counter: What Counts, Spaces, Emoji and Limits",
    description:
      "How an online character counter treats spaces, punctuation, line breaks, accented letters and emoji, why X and SMS count differently, and how to count in Excel.",
    published: "2026-11-06",
    updated: "2026-11-06",
    readingMinutes: 7,
    tool: "word-counter",
  },
  {
    slug: "title-case-converter",
    title: "Title Case Converter: How to Convert Headings to Title Case",
    metaTitle: "Title Case Converter: Convert Headings, With Examples",
    description:
      "How a title case converter decides which words to capitalize, with before-and-after examples, the words it can get wrong, and how AP and Chicago differ.",
    published: "2026-11-06",
    updated: "2026-11-06",
    readingMinutes: 6,
    tool: "case-converter",
  },
  {
    slug: "what-words-not-to-capitalize-in-a-title",
    title: "What Words Should Not Be Capitalized in a Title?",
    metaTitle: "Words Not to Capitalize in a Title: AP, APA, Chicago, MLA",
    description:
      "Articles, short conjunctions and short prepositions usually stay lowercase in titles, but AP, APA, Chicago and MLA differ. See the rules, exceptions and examples.",
    published: "2026-11-06",
    updated: "2026-11-06",
    readingMinutes: 6,
    tool: "case-converter",
  },
  {
    slug: "free-qr-code-generator",
    title: "How to Choose a Free QR Code Generator (and Avoid Codes That Expire)",
    metaTitle: "Free QR Code Generator Guide: Avoid Codes That Expire",
    description:
      "What “free” means on QR code generators, why some free codes stop working, how to check a code is static, and how to create and download one without signing up.",
    published: "2026-11-06",
    updated: "2026-11-06",
    readingMinutes: 7,
    tool: "qr-code-generator",
  },
  {
    slug: "easy-to-use-online-tools-for-everyday-tasks",
    title: "Easy-to-Use Online Tools for Everyday Tasks: A Practical Guide to QuickToolsWorld",
    metaTitle: "Easy-to-Use Online Tools: A Guide to QuickToolsWorld",
    description:
      "What QuickToolsWorld’s six free online tools do, how to use each one step by step, and how students, writers and professionals can save time with them.",
    published: "2026-11-04",
    updated: "2026-11-04",
    readingMinutes: 15,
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
  },
  {
    slug: "how-to-create-a-qr-code",
    title: "How to Create a QR Code from a Link or Text",
    metaTitle: "How to Create a QR Code from a Link, Text or Wi-Fi",
    description:
      "Create a QR code from a link, text or Wi-Fi details, choose the size and colors, test it before printing, and learn when you need a dynamic code.",
    published: "2026-10-22",
    updated: "2026-10-25",
    readingMinutes: 10,
    tool: "qr-code-generator",
  },
  {
    slug: "how-to-create-strong-passwords",
    title: "How to Create a Strong Password, With Examples",
    metaTitle: "How to Create a Strong Password, With Examples",
    description:
      "See what strong and weak passwords look like, how long a password should be, and how to create one with a generator, your browser or random words.",
    published: "2026-10-22",
    updated: "2026-11-04",
    readingMinutes: 8,
    tool: "password-generator",
  },
  {
    slug: "how-to-calculate-percentages",
    title: "How to Calculate Percentages: Simple Formulas and Examples",
    metaTitle: "How to Calculate Percentages: Formulas and Examples",
    description:
      "Learn how to calculate a percentage of a number, exam marks, increases, decreases and percentage points, with simple formulas and worked examples.",
    published: "2026-10-22",
    updated: "2026-10-25",
    readingMinutes: 8,
    tool: "percentage-calculator",
  },
  {
    slug: "how-to-count-words-and-characters",
    title: "How to Count Words and Characters, With and Without Spaces",
    metaTitle: "How to Count Words and Characters, With and Without Spaces",
    description:
      "How word, character, sentence and paragraph counts work, when spaces count, common word and character limits, and how to check your text online.",
    published: "2026-10-25",
    updated: "2026-10-25",
    readingMinutes: 8,
    tool: "word-counter",
  },
  {
    slug: "how-to-create-a-secure-password",
    title: "How to Create a Secure Password and Protect Your Accounts",
    metaTitle: "How to Create a Secure Password and Protect Your Accounts",
    description:
      "A secure password is strong, unique and well protected. Learn how passwords get stolen and how password managers, MFA and breach checks keep accounts safe.",
    published: "2026-10-31",
    updated: "2026-11-04",
    readingMinutes: 7,
    tool: "password-generator",
  },
  {
    slug: "what-is-a-capitalization-converter",
    title: "What Is a Capitalization Converter? Uppercase, Lowercase, Title and Sentence Case",
    metaTitle: "Capitalization Converter: Uppercase, Lowercase, Title Case",
    description:
      "What a capitalization converter does, how to convert uppercase to lowercase and back, and when to use title case or sentence case, with real examples.",
    published: "2026-10-31",
    updated: "2026-11-06",
    readingMinutes: 7,
    tool: "case-converter",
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

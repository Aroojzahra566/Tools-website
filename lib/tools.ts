/**
 * Registry of every tool on the site. The homepage, the All Tools page,
 * the sitemap, navigation and related-tool links all read from this list,
 * so adding a tool here is the first step to publishing a new one.
 */

export type ToolSlug =
  | "word-counter"
  | "image-compressor"
  | "qr-code-generator"
  | "password-generator"
  | "case-converter"
  | "percentage-calculator";

export interface Tool {
  slug: ToolSlug;
  name: string;
  /** One-line description used on cards. */
  summary: string;
  /** <title> for the tool page (the brand name is appended automatically). */
  metaTitle: string;
  /** Descriptive H1 shown on the tool page. `name` stays the short label used in navigation. */
  h1: string;
  metaDescription: string;
  /** Extra words that help the homepage search match this tool. */
  keywords: string[];
  related: ToolSlug[];
}

export const tools: readonly Tool[] = [
  {
    slug: "word-counter",
    name: "Word Counter",
    summary:
      "Count words, characters, sentences, and paragraphs in text or PDFs.",
    metaTitle: "Word Counter – Free Word Count & Character Counter Online",
    h1: "Free Online Word Counter",
    metaDescription:
      "Free online word counter: paste text or open a PDF to count words, characters and sentences, find repeated words, and leave out bracketed text.",
    keywords: ["word count", "character count", "characters", "letters", "length", "essay", "reading time", "text", "writing", "words", "pdf", "word frequency", "repeated words", "brackets", "parentheses", "manuscript", "book"],
    related: ["case-converter", "password-generator", "percentage-calculator"],
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    summary:
      "Shrink JPG, PNG or WebP images to a size limit such as 100 KB, without uploading them.",
    metaTitle: "Image Compressor – Compress JPG & PNG to 100KB or 200KB",
    h1: "Compress Images Online for Smaller File Sizes",
    metaDescription:
      "Compress JPG, PNG and WebP images with a quality slider or a target size like 100 KB. Images are processed in your browser, not uploaded.",
    keywords: ["compress", "shrink", "optimize", "reduce", "smaller", "jpg", "jpeg", "png", "webp", "photo", "picture", "resize", "image size", "file size", "kb", "mb", "100kb", "200kb", "50kb", "20kb", "target size", "form upload"],
    related: ["qr-code-generator", "word-counter", "case-converter"],
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    summary:
      "Create static QR codes for links, text or Wi-Fi, checked to scan, as PNG or SVG.",
    metaTitle: "Free QR Code Generator – No Sign-Up, Codes Never Expire",
    h1: "Create and Download QR Codes Online",
    metaDescription:
      "Create a free QR code for a link, text or Wi-Fi network, check that it scans, and download a PNG or SVG. Static codes never expire and have no tracking.",
    keywords: ["qr", "qr code", "barcode", "code", "link", "url", "website", "scan", "wifi", "wi-fi", "menu", "svg", "print"],
    related: ["image-compressor", "password-generator", "word-counter"],
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    summary:
      "Generate strong random passwords securely in your browser.",
    metaTitle: "Random Password Generator – Strong & Secure Passwords",
    h1: "Generate Strong Random Passwords",
    metaDescription:
      "Generate strong random passwords up to 128 characters, with an option to avoid look-alike characters. Created in your browser and never sent.",
    keywords: ["password", "passcode", "secure", "strong", "random", "security", "login", "pin", "generator"],
    related: ["qr-code-generator", "word-counter", "case-converter"],
  },
  {
    slug: "case-converter",
    name: "Case Converter",
    summary:
      "Convert text to title case, sentence case, uppercase, lowercase, camelCase and more.",
    metaTitle: "Case Converter – Upper, Lower, Title & Sentence Case",
    h1: "Convert Text to Uppercase, Lowercase and More",
    metaDescription:
      "Convert text to Title Case, Sentence case, UPPERCASE, lowercase, camelCase, snake_case or kebab-case. Keeps names like iPhone intact. Free, in your browser.",
    keywords: ["uppercase", "lowercase", "upper", "lower", "caps", "capital", "capitalize", "title case", "sentence case", "text", "convert", "camelcase", "camel case", "snake case", "kebab case", "slug", "variable"],
    related: ["word-counter", "password-generator", "percentage-calculator"],
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    summary:
      "Percentages, increases, decreases, adding a percentage and reverse percentages.",
    metaTitle: "Percentage Calculator – Increase, Decrease & Difference",
    h1: "Calculate Percentages Online",
    metaDescription:
      "Calculate X% of Y, marks, percentage increase or decrease, difference, adding a percentage and the original value before a change. Formulas shown.",
    keywords: ["percent", "percentage", "%", "math", "calculator", "calculate", "increase", "decrease", "discount", "change", "growth", "sale", "tax", "tip", "grade", "marks", "difference", "between two numbers", "reverse", "original price", "vat", "before tax", "add percentage"],
    related: ["word-counter", "case-converter", "image-compressor"],
  },
];

export function getTool(slug: ToolSlug): Tool {
  const tool = tools.find((t) => t.slug === slug);
  if (!tool) throw new Error(`Unknown tool: ${slug}`);
  return tool;
}

export function toolPath(slug: ToolSlug): `/${ToolSlug}` {
  return `/${slug}`;
}

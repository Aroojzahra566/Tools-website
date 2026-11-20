# Audit and changes: Word Counter content, features and branding (November 20, 2026)

Scope: seven requested Word Counter keywords, Word Counter features, legal pages, navigation, branding,
technical SEO. Code at commit `8081f70` plus the uncommitted work already in the tree (seven articles and
edits from November 6), which was preserved unchanged except where noted below.

## 1. What was checked

- Git: branch `main`, remote `origin` (GitHub `Aroojzahra566/Tools-website`). Working tree had 14 modified and
  7 new article directories, uncommitted. None of that work was reverted.
- Every page component, the six tools, all blog articles, the contact API, AdSense setup, sitemap, robots, redirects.
- Baseline before changes: `tsc` passed, `eslint` passed, `next build` passed.
- Live site (read-only): HTTPS, redirects, security headers, robots.txt, ads.txt, sitemap.

## 2. Findings before changes

| Area | Finding |
| --- | --- |
| Word Counter | Counted words, characters, sentences, paragraphs, reading and speaking time. **No PDF support, no word frequency, no bracket exclusion.** Articles for four of the seven keywords would have described features that didn't exist. |
| Keyword overlap | `pdf word counter` / `word counter pdf` show the same results and the same intent (a tool that counts a PDF). `word counter for books` / `word counter books` likewise. Two pages each would compete with each other. |
| Existing overlap | `word count counter` overlaps `how-to-count-words-and-characters` unless given a different angle. |
| Legal pages | All five exist and match the code (Brevo only named when configured, AdSense described accurately). Footer label read “Terms of Use”, not “Terms & Conditions”. |
| Navigation | Header (Home, Tools menu, Blog, About, Contact) and footer (all pages incl. legal) already match the requested structure; keyboard and Escape handling present; breadcrumbs on tools, articles and info pages. |
| Branding | Logo was a generic 2×2 tile grid, unrelated to the new artwork. |
| HTTPS (live) | `http://` → `https://` (308); apex → `www` (308); HSTS `max-age=63072000`; `nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` present. No mixed content found on the homepage. |
| robots / ads.txt | robots allows all and points to the sitemap; ads.txt lists `pub-1544968719280843`. Correct. |
| Secrets | `BREVO_API_KEY` is server-only (no `NEXT_PUBLIC_` prefix), `.env.local` is git-ignored. AdSense ID is public by design. |
| Dependency | `next build`/`eslint` print a Next.js security advisory for 16.4.2 (see Remaining issues). |

## 3. Decisions

### Features built (so the articles describe real functionality)

1. **Open PDF or text file.** PDF.js (`pdfjs-dist` 6.5.438, Mozilla) extracts the text layer in a Web Worker in the
   browser. Loaded only when a PDF is opened (dynamic import), so other pages and the initial Word Counter load
   don't carry it. 50 MB limit; clear messages for scanned (no text), password-protected and invalid files; pages
   with no text are reported. No network requests are made while reading a PDF (verified in a browser test).
2. **Don't count text in (parentheses) / [square brackets] / {curly braces}.** `stripBracketed()` in
   `lib/tools/word-count.ts`. Only matched pairs are removed (a stray bracket can't delete the rest of a document),
   nesting is handled, spacing is tidied. Applies to every figure. The original text is never changed.
3. **Word frequency table and Unique words.** `wordFrequency()`; case-insensitive; optional English stop-word
   filter; top 10/25/50.

### Articles: seven keywords → five pages

| Keyword | Final URL | Notes |
| --- | --- | --- |
| pdf word counter | `/blog/pdf-word-counter` | Primary |
| word counter pdf | `/blog/pdf-word-counter` | **Consolidated.** Same intent; `/blog/word-counter-pdf` 308-redirects here. |
| word count counter | `/word-counter` | Tool intent, so the tool page is the target (updated later the same day, see `docs/seo-word-count-strategy.md`). The supporting article became `/blog/how-word-counters-work`; `/blog/word-count-counter` 308-redirects to `/word-counter`. |
| word frequency counter | `/blog/word-frequency-counter` | Describes the new frequency table |
| word counter for books | `/blog/word-counter-for-books` | Primary |
| word counter books | `/blog/word-counter-for-books` | **Consolidated.** Same intent; the chapter-tracking and progress angle is a section of the main article. `/blog/word-counter-books` 308-redirects here. |
| word counter without brackets | `/blog/word-counter-without-brackets` | Describes the new exclusion option |

## 4. Keyword research

**No Search Console, Keyword Planner or other volume data was available.** No volumes, difficulty scores or
rankings are claimed. The notes below come from US web search results checked on November 20, 2026, and are
suggestions, not measured demand.

| Article | Primary | Secondary / long-tail (suggestions) | Intent observed in results |
| --- | --- | --- | --- |
| PDF word counter | pdf word counter | word counter pdf, count words in pdf, pdf word count online, how to count words in a pdf, scanned pdf word count | Transactional: upload-style tools (MiniWebtool, Aspose, Iron Software) plus “how to” guides (WPS, PDFgear, SwifDoo). Recurring concerns: scanned PDFs, privacy of uploads, Acrobat having no count. |
| Word count counter | word count counter | online word count counter, free word counter, word and character counter, why word counts differ | Transactional, tool homepages. |
| Word frequency counter | word frequency counter | count repeated words, most frequently used words, word frequency analysis, stop words | Transactional: browser tools; stop-word filtering and phrase counts are common features. |
| Word counter for books | word counter for books | word counter books, novel word count, book word count by genre, manuscript word count | Informational: genre-length guides (Reedsy, Writer's Digest, Jerry Jenkins, Kindlepreneur). |
| Word counter without brackets | word counter without brackets | exclude parentheses from word count, count words without citations | Mixed: Word workarounds (DataNumen), a Google Docs add-on, LibreOffice feature requests. Few online counters offer it. |

People Also Ask data was not available to this audit. Questions in each FAQ come from the recurring concerns in
these results.

## 5. Other changes

- Word Counter page: new sections (PDF, bracket exclusion, word frequency), two new FAQs, links to all new guides;
  updated meta description and summary.
- All Tools page, About page: Word Counter description updated to match the new features.
- Privacy Policy: states that PDFs and text files are read in the browser with PDF.js from our own domain.
  Disclaimer: PDF extraction limits and when bracket exclusion is appropriate. Terms: “files” added to “your
  content”. Legal dates set to November 20, 2026.
- Terms page renamed “Terms & Conditions” (URL `/terms` unchanged) in the footer, title and cross-links.
- Branding: new vector mark based on the supplied artwork (`components/layout/logo.tsx`, `app/icon.svg`,
  `app/favicon.ico` 16/32/48 px, `app/apple-icon.tsx`, `app/opengraph-image.tsx`). The glow and orbit ring
  were left out because they blur at favicon size. The source PNG is kept at
  `docs/brand/quicktoolsworld-logo-source.png`; the mark as a standalone SVG is `docs/brand/quicktoolsworld-mark.svg`.

## 6. Validation (local production build)

- `tsc --noEmit`, `eslint`, `next build`: pass.
- Crawl of all 34 sitemap URLs and every internal link found on them: all 200, no broken links, no duplicate
  titles or descriptions, one H1 per page, self-referencing `https://www.quicktoolsworld.com` canonicals.
- Redirects: `/blog/word-counter-pdf` and `/blog/word-counter-books` return 308 to the consolidated articles.
- Browser tests (Chrome, headless): bracket exclusion, word frequency, text PDF (exact expected count), scanned
  PDF message, invalid PDF message; case converter, password generator, percentage calculator, QR generator and
  image compressor smoke tests; contact form client and server validation (no real message sent); no horizontal
  overflow at 390 px; no console errors.
- External citations (Writer's Digest, SFWA Nebula rules, Google Drive help, Google spam policies) return 200.

## 7. Remaining issues and recommendations

1. **Next.js security advisory.** `next build` reports that 16.4.2 is affected by a known vulnerability. Upgrade
   Next.js (and `eslint-config-next`) in a separate change and re-test.
2. **Overlapping articles from earlier work** (not changed here): `percentage-increase-calculator` vs
   `how-to-calculate-percentage-increases`; `how-to-create-strong-passwords` vs `how-to-create-a-secure-password`;
   `title-case-converter` vs `what-is-a-capitalization-converter`. Watch Search Console for both URLs appearing for
   the same queries; if they do, merge and redirect.
3. **Word Counter now lists eight guides** in its “Read the guides” box. Consider showing the three or four most
   relevant if it feels long.
4. **Apex HTTP takes two hops** (`http://quicktoolsworld.com` → `https://quicktoolsworld.com` → `https://www…`).
   Harmless; it can be made a single hop in the Vercel domain settings if desired.
5. **Consent message** (Google-certified CMP) is still required before personalised ads are shown in the
   EEA, UK and Switzerland, as the Privacy Policy states.
6. **No Content-Security-Policy header.** Adding one needs care because of AdSense; not changed.
7. After 4–8 weeks, replace the keyword suggestions above with real Search Console queries.

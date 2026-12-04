# QuickToolsWorld – SEO audit and keyword map

Last reviewed: October 22, 2026. **Detailed keyword research, with autocomplete evidence for the US and Pakistan, is in `docs/keyword-research.md`.** Titles in the tables below were superseded on the same day by the research-based titles in `lib/tools.ts`, which is the source of truth.

## How this was researched

- **No search-volume data was available.** Google Keyword Planner, Google Trends and Search Console were not connected, so this document contains **no search volumes, difficulty scores or CPC values**. Every keyword below is a *candidate* chosen for relevance to what the tool actually does, not a verified opportunity.
- **Search results were checked by hand** (October 22, 2026, US results) for the main query of each tool. Every head term is dominated by long-established tool sites, large brands and calculator portals. Realistic early opportunities are therefore:
  1. long-tail queries that match a specific feature (for example "compress image without uploading", "QR code generator no sign up"),
  2. the privacy angle (everything runs in the browser), which many competing tools cannot claim, and
  3. helpful guides that answer the question behind the tool.
- **Next step for the owner:** after 4–8 weeks of Search Console data, replace these candidates with the queries that actually bring impressions. Keyword Planner (free with a Google Ads account) can add volume ranges.

## Audit summary (before the October 22 changes)

| Area | Finding | Action taken |
| --- | --- | --- |
| Status codes | All 13 public pages returned 200; unknown URLs returned 404 | No change needed |
| Broken links | None found by a full crawl | Re-checked after changes |
| Canonicals | Absolute, self-referencing, on `https://www.quicktoolsworld.com` | Kept; added for blog pages |
| Duplicate titles or descriptions | None | Kept unique for new pages |
| Homepage H1 | Slogan only ("Less hassle. More done."), no description of the site | H1 is now "Free Online Tools for Everyday Tasks"; the slogan stays as large display text |
| Title length | Homepage title 81 characters, several tool titles truncated | Shortened; key words come before the brand |
| Descriptions | Several 170–204 characters | Rewritten to roughly 140–160 characters |
| Tool H1s | Just the tool name | Descriptive H1s (see map below) |
| Content depth | Tool pages already had original how-to, examples and FAQs (550–770 words) | Kept; added links to the matching guide |
| Blog | None | Blog listing and four full articles added |
| Structured data | WebSite and BreadcrumbList | Added BlogPosting (articles) and Blog (listing) |
| Sitemap / robots | Valid; correct domain | Blog URLs added; each article uses its own `lastmod` |
| Rendering | All pages statically prerendered; content is in the HTML without interaction | Blog pages are also static |
| QR quiet zone | 2 modules, below the 4-module standard | Changed to 4 modules |

## Keyword map

Intent key: **T** = transactional (wants to use a tool now), **I** = informational (wants to learn how).

### Homepage `/`

| Field | Value |
| --- | --- |
| Primary | free online tools |
| Secondary | online tools for everyday tasks, free web tools no sign up, browser-based tools |
| Intent | T (navigational once the brand is known) |
| Title | QuickToolsWorld — Free Online Tools for Everyday Tasks |
| H1 | Free Online Tools for Everyday Tasks |
| Internal links | All six tools, the blog and all four articles |
| Gaps | Brand is new, so branded searches will grow slowly. Focus on the tool pages. |

### Word Counter `/word-counter`

| Field | Value |
| --- | --- |
| Primary | word counter online |
| Secondary | free word counter, character counter online, count words in text, characters without spaces, reading time calculator |
| Long-tail candidates | word counter that doesn't save text, how many words is my essay, character count with and without spaces |
| Intent | T |
| Title | Word Counter – Free Online Word & Character Counter |
| H1 | Free Online Word and Character Counter |
| Internal links | Guide: How to Count Words and Characters…; Case Converter, Password Generator, Percentage Calculator |
| Gaps | The guide (October 25, 2026) covers length limits and spaces. Keep the tool page focused on the transactional query "word counter online" so the two don't compete. Competitors offer platform presets (tweet/SMS/meta description limits), a possible feature idea. |

### Image Compressor `/image-compressor`

| Field | Value |
| --- | --- |
| Primary | image compressor online |
| Secondary | compress image online, reduce image file size, compress JPG image, compress PNG, compress WebP |
| Long-tail candidates | compress image without uploading, reduce image size for email, compress photo under 200 KB, reduce image size without losing quality |
| Intent | T |
| Title | Image Compressor – Compress JPG, PNG & WebP Online |
| H1 | Compress Images Online for Smaller File Sizes |
| Internal links | Guide: How to Compress Images Online…; QR Code Generator, Word Counter, Case Converter |
| Gaps | A "target file size" mode (e.g. under 200 KB) matches a common need seen in search results. Batch compression is offered by many competitors. |

### QR Code Generator `/qr-code-generator`

| Field | Value |
| --- | --- |
| Primary | free QR code generator |
| Secondary | QR code generator from URL, create QR code online, text to QR code, download QR code PNG |
| Long-tail candidates | QR code generator no sign up, QR code that never expires, static QR code generator, QR code without tracking |
| Intent | T |
| Title | Free QR Code Generator – Create QR Codes from a Link or Text |
| H1 | Create and Download QR Codes Online |
| Internal links | Guide: How to Create a QR Code…; Image Compressor, Password Generator, Word Counter |
| Gaps | SVG download and Wi-Fi QR codes are common competitor features. "Never expires / no tracking" is a genuine differentiator to keep emphasizing. |

### Password Generator `/password-generator`

| Field | Value |
| --- | --- |
| Primary | secure password generator |
| Secondary | random password generator, strong password generator, password generator online |
| Long-tail candidates | password generator that runs offline in the browser, 16 character password generator, password generator without symbols |
| Intent | T |
| Title | Password Generator – Strong, Secure Random Passwords |
| H1 | Generate Strong Random Passwords |
| Internal links | Guide: How to Create Strong Passwords…; QR Code Generator, Word Counter, Case Converter |
| Gaps | A passphrase (random words) mode would match the guide's advice and a real search need. |

### Case Converter `/case-converter`

| Field | Value |
| --- | --- |
| Primary | case converter online |
| Secondary | uppercase to lowercase converter, lowercase to uppercase, title case converter, sentence case converter |
| Long-tail candidates | convert all caps to normal text, capitalize first letter of each sentence |
| Intent | T |
| Title | Case Converter – Uppercase, Lowercase, Title & Sentence Case |
| H1 | Convert Text to Uppercase, Lowercase and More |
| Internal links | Word Counter, Password Generator, Percentage Calculator |
| Gaps | Competitors add camelCase, snake_case and kebab-case for developers. No guide planned unless search data shows demand. |

### Percentage Calculator `/percentage-calculator`

| Field | Value |
| --- | --- |
| Primary | percentage calculator online |
| Secondary | calculate percentage, percentage increase calculator, percentage decrease calculator, what is X percent of Y calculator |
| Long-tail candidates | discount calculator percent off, how to work out percentage change, reverse percentage calculator |
| Intent | T |
| Title | Percentage Calculator – Percent of, Increase & Decrease |
| H1 | Calculate Percentages Online |
| Internal links | Guide: How to Calculate Percentages…; Word Counter, Case Converter, Image Compressor |
| Gaps | A reverse-percentage panel ("$64 is the price after 20% off – what was the original?") would match the guide and a common query. |

### Blog `/blog` and articles

| Page | Primary (candidate) | Intent | Links to |
| --- | --- | --- | --- |
| `/blog` | QuickToolsWorld guides | I | All fifteen articles (newest first), tools |
| `/blog/how-to-compress-images-online` | how to compress images online | I | Image Compressor (callout, steps, FAQ, conclusion) |
| `/blog/how-to-create-a-qr-code` | how to create a QR code | I | QR Code Generator |
| `/blog/how-to-create-strong-passwords` | create strong password | I (examples, length, generator, passphrase) | Password Generator, secure-password article, QR article (Wi-Fi) |
| `/blog/how-to-create-a-secure-password` | create secure password | I (account protection) | Password Generator, strong-password article |
| `/blog/what-is-a-capitalization-converter` | capitalization converter | I | Case Converter, Word Counter, `/tools` |
| `/blog/how-to-calculate-percentages` | how to calculate percentage | I | Percentage Calculator, `/tools` |
| `/blog/how-to-count-words-and-characters` | how to count words and characters | I | Word Counter, Case Converter, `/tools`, `/blog` |
| `/blog/easy-to-use-online-tools-for-everyday-tasks` | easy-to-use online tools (secondary: QuickToolsWorld, online productivity tools, tools for students, free tools online) | I/C (which tool for which task, who the site suits) | All six tools, all seven tool guides, `/tools`, Privacy Policy. Overview article with no `tool` in `lib/blog.ts`, so it stays off the homepage's one-guide-per-tool cards. "free online tools" stays the homepage's primary keyword. |

### Article keyword mapping (updated October 25, 2026)

SC = query seen in Google Search Console (URL-prefix property, October 20–22, 2026, 0 clicks). SS = query from the owner's Search Console screenshot (impressions, not search volume). AC = Google autocomplete suggestion (US, English). No search volumes or difficulty scores were available.

| Article | Primary | Secondary | Evidence |
| --- | --- | --- | --- |
| Percentages | how to calculate percentage | percentage of a number, percentage of marks (6 subjects), percentage increase/decrease, percentage difference, percentage points vs percent | SC: "how to calculate percentage of a number", "how to calculate percentage increase between two numbers", "percent increase and decrease problems". AC: the rest |
| Words and characters | how to count words and characters | character count with/without spaces, do spaces count as characters, sentence and paragraph counter, word limits | AC only. The tool page keeps "word counter online" so the article doesn't compete with it |
| Strong password | how to create a strong password | create complex password, generate strong password, create secure password, suggest strong password, create a password | SS: create complex password (13), generate strong password (11), create a password (7), create secure password (5), create password, suggest strong password, suggest new password (4 each). SC: "how to let google generate a strong password" |
| QR code | how to create a QR code | QR code from a link/text, Wi-Fi QR code, static vs dynamic, how to scan, test before printing | SC: "how do i make a qr code", "how to create a dynamic qr code", "qr code for text", "make qr code for link". AC: Wi-Fi, static vs dynamic, test |
| Images | compress images online | compress JPG/PNG/WebP, reduce photo size, image size for website, lossy vs lossless | AC only |

The suggested new URLs `/blog/how-to-calculate-percentage` and `/blog/how-to-create-a-strong-password` were not created, because they would duplicate the existing articles above and split their ranking signals.

Secondary topics each article covers are listed in its table of contents. Do not create separate pages for small keyword variations (for example "compress JPG" vs "compress JPEG"). They belong on the existing page.

### Password and capitalization articles (October 31, 2026; consolidated November 4, 2026)

Evidence: Search Console URL-prefix property, last 28 days to October 28, 2026 (988 impressions, 1 click, 262 queries). Figures are impressions, not search volume. AC = Google autocomplete (US, English), October 31, 2026. `/blog/how-to-create-strong-passwords` received 525 of the 988 impressions, mostly for the password queries below.

On October 31, four password articles were published, one per query variation. After the AdSense low-value-content rejection, the November 4 audit (`docs/site-audit-2026-11.md`) found that three of them answered the same question. They were merged:

| Old URL | Now | Status |
| --- | --- | --- |
| `/blog/how-to-generate-a-strong-password` | `/blog/how-to-create-strong-passwords` | 308 redirect (next.config.ts) |
| `/blog/strong-password-examples-and-suggestions` | `/blog/how-to-create-strong-passwords` | 308 redirect (next.config.ts) |

| Article | Primary | Secondary and long-tail | Evidence |
| --- | --- | --- | --- |
| How to Create a Strong Password, With Examples | create strong password | generate strong password, suggest strong password, strong password examples, password length, passphrase, Chrome/iPhone suggestions, generate password based on word | SC: generate strong password (59), suggest strong password (39), create strong password (37), create a strong password (35), generate password based on word (35), create complex password (27), suggested passwords (24) |
| How to Create a Secure Password and Protect Your Accounts | create secure password | password manager, password reuse, MFA, passkeys, phishing, breach, change passwords | SC: create secure password (39), secure password (4), how to make a secure password (3). AC: "secure password manager" |
| What Is a Capitalization Converter? | capitalization converter | convert uppercase to lowercase, lowercase to uppercase, title case, sentence case, APA | SC: capitalization converter (29), title case converter uk (5). AC: "title case vs sentence case", "what is title case in apa" |

Rule: one article per user need, not per keyword variation. Variations such as "generate", "suggest" and "create" strong password are sections of the same article. The secure-password article is kept because it answers a different question (protecting accounts after the password exists).

### Seven keyword articles (November 6, 2026)

Evidence: Search Console URL-prefix property, all data available (October 20 – November 3, 2026; 1,460 impressions, 1 click, 311 queries). Figures are impressions, not search volume. AC = Google autocomplete (US, English), November 6, 2026. No search volumes or difficulty scores were available.

| Article | Primary | Secondary and long-tail | Evidence | Kept distinct from |
| --- | --- | --- | --- | --- |
| ~~`/blog/percentage-increase-calculator`~~ | — | — | SC as before: "how to calculate percentage increase between two numbers" (2), "percent increase and decrease problems" (2) | **Merged into `/blog/how-to-calculate-percentage-increases` on November 28, 2026** (308 redirect). Both pages answered the same question; the transactional query "percentage increase calculator" belongs to `/percentage-calculator`. |
| `/blog/how-to-calculate-percentage-increases` | how to calculate percentage increase | percentage increase formula, between two numbers, examples, salary, year over year, over several years (CAGR), Excel formula, without a calculator, reverse percentage | AC: "how to calculate percentage increase", "…in salary", "…from one number to another" | Single percentage-increase guide since November 28, with the increase calculator embedded; the general guide `/blog/how-to-calculate-percentages` links to it |
| `/blog/how-to-check-word-count-on-google-docs` | how to check word count on Google Docs | Google Docs word count shortcut, selected text, display while typing, mobile/app, footnotes, Mac | AC: mobile, shortcut, mac, app, ipad, phone, including footnotes, all tabs. No SC queries yet. Facts from support.google.com/docs/answer/39003 and /179738 | Google Docs instructions only; character rules live in the character article |
| `/blog/online-character-counter` | character counter | with/without spaces, count characters online, letter counter, emoji, X and SMS counting, Excel LEN | SC: "character counting in word" (1), "count space" (1). AC: with spaces, including spaces, in word, excel | Existing words-and-characters article keeps limits and word rules; this one covers what counts as a character (Unicode, emoji, platform weighting). No new tool page |
| `/blog/title-case-converter` | title case converter | convert to title case, title case examples, AP/Chicago, headings on separate lines | SC: "title case converter uk" (5), "capitalization converter" (43). AC: ap, chicago, online, excel | How conversion works and what to fix after converting; style rules are summarized and linked |
| `/blog/what-words-not-to-capitalize-in-a-title` | what words not to capitalize in a title | title case small words, prepositions, AP/APA/Chicago/MLA, is/with/to in titles | AC: mla, apa, apa 7, chicago, ap style, bluebook (not covered) | Rules by style guide; no conversion walkthrough |
| `/blog/free-qr-code-generator` | free QR code generator | no expiration, no sign up, static vs dynamic, check if a code is static, URL/text, download | SC: "free qr code generator no expiration" (10), "qr code generator free no sign up" (7), "qr code generator free no expiration" (6), "free qr code generator no sign up" (5). AC: no sign up, no expiration, that doesn't expire | Informational (how to choose, why codes expire). The tool page title already targets the transactional query, so the article links to it with that anchor. Watch both URLs in Search Console for cannibalization |

Facts checked for these articles: Chicago 18th edition capitalizes prepositions of five or more letters; X weights emoji and CJK characters as 2 and URLs as 23 (docs.x.com); Google Docs word count excludes headers, footers and footnotes. Google does not document how word count treats document tabs, so the article doesn't claim a behaviour.

## Internal linking rules

- Homepage → all tools, `/blog` and each article.
- Each tool page → breadcrumb, related tools, "Browse all tools" (`/tools`), and its guides (one "Read the guides" box listing all of them) plus contextual links in the body.
- Each article → its tool in the body where the reader uses it, in the FAQ where useful, and in the closing tool box; plus "More guides".
- "More guides" under each article → other guides for the same tool first, then the newest guides for other tools (three cards).
- Homepage → the newest guide for each tool (six cards) and "All guides".
- `/tools` → every tool grouped by task, with its limits and its guides.
- Header → Home, Tools (menu listing all six tools and `/tools`), Blog, About, Contact. Footer → Home, All Tools, Blog, About Us, Contact Us, every tool and the three legal pages.
- Don't add links only to reach a page (for example a closing "browse our other tools" sentence). Link when the reader needs the other page.
- Use normal `<a href>` links with short, descriptive anchor text. No keyword-stuffed anchors.

## Word counting cluster: seven target keywords (November 20, 2026)

Full strategy, research notes and the Search Console plan: `docs/seo-word-count-strategy.md`.

| Keyword | Target page | Notes |
| --- | --- | --- |
| word count counter | `/word-counter` | Tool intent, so the tool page is the target. `/blog/word-count-counter` redirects here. |
| pdf word counter | `/blog/pdf-word-counter` | Live counter embedded at the top |
| word counter pdf | `/blog/pdf-word-counter` | Same intent; `/blog/word-counter-pdf` redirects here |
| word frequency counter | `/blog/word-frequency-counter` | Live counter embedded at the top |
| word counter for books | `/blog/word-counter-for-books` | Informational: lengths, chapters, progress |
| word counter books | `/blog/word-counter-for-books` | Same intent; `/blog/word-counter-books` redirects here |
| word counter without brackets | `/blog/word-counter-without-brackets` | Live counter embedded at the top |

`/blog/how-word-counters-work` supports the cluster with an informational angle (why counts differ) and
deliberately does not target "word count counter".

## Consolidation after the low-value-content rejection (November 29, 2026)

Six more articles were merged or retired, with 308 redirects. Full table, reasons and tests:
`docs/content-consolidation-2026-11-29.md`. Keyword targets that moved:

| Keyword | Target page now |
| --- | --- |
| word frequency counter | `/word-counter` (section `#word-frequency`) |
| how word counters work / why word counts differ | `/blog/how-to-count-words-and-characters` |
| create secure password, password manager, MFA | `/blog/how-to-create-strong-passwords` |
| free QR code generator no expiration / no sign up | `/blog/how-to-create-a-qr-code` (tool page keeps the transactional query) |
| title case converter | `/case-converter` (tool) and `/blog/what-is-a-capitalization-converter` |
| easy-to-use online tools | `/` and `/tools` |

# AdSense readiness audit: November 28, 2026

Scope: the whole site at branch `nextjs-security-upgrade` (Next.js 16.4.6), checked against Google's current
AdSense documentation. Earlier audits: `docs/site-audit-2026-11.md` (November 4) and
`docs/audit-2026-11-20-word-counter.md` (November 20).

**No approval can be guaranteed.** Google's actual rejection message was not available for this audit, so the
issues below are separated into *confirmed problems* (seen in the code or site) and *potential risks*.

## Google sources read (November 28, 2026)

| Page | Key requirements used in this audit |
| --- | --- |
| [Make sure your site's pages are ready](https://support.google.com/adsense/answer/7299563) | Unique, original, relevant content; working navigation |
| [Your account wasn't approved](https://support.google.com/adsense/answer/81904) | Insufficient content, under construction, pages with little original content, broken links, pop-ups, unsupported language |
| [Connect your site](https://support.google.com/adsense/answer/7584263) | Whole site is reviewed; site must be live; don't block the crawler; CMP choice |
| [AdSense Program policies](https://support.google.com/publisherpolicies/answer/48182) | No click encouragement; ads not mistaken for navigation or downloads; no pop-ups or unwanted redirects |
| [Google Publisher Policies](https://support.google.com/adsense/answer/10502938) | No ads on screens without publisher content; privacy policy must disclose third-party cookies; EU user consent policy |
| [Consent requirements, EEA/UK/CH](https://support.google.com/adsense/answer/13554116) | Google-certified, TCF-integrated CMP required for personalised ads |
| [EU user consent policy](https://www.google.com/about/company/user-consent-policy/) | Valid consent, records, revocation, disclosure of each party |

## How it was checked

- Crawl of every sitemap URL and every internal link: status codes, titles, descriptions, canonicals, robots meta,
  Open Graph, H1 count, heading order, image alt text, JSON-LD validity, server-rendered text.
- Duplicate text: 8-word shingle overlap between all pages, and sentences repeated on 3+ pages.
- Article outlines compared for duplicate search intent; factual claims spot-checked.
- Every page at 390, 768 and 1280 px in Chrome: horizontal overflow, console errors, failed requests, layout shift.
- Lighthouse (mobile) on the homepage, Word Counter, a guide and the Image Compressor.
- Scripted tests of every tool mode, edge case and download (24 checks).
- Live site: HTTPS, redirects, headers, ads.txt, ad units.

## Findings

| # | Problem | URL | Severity | Type | Why it matters | Correction | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Two articles answered the same question (“how to calculate a percentage increase”) with the same formula, examples and mistakes | `/blog/percentage-increase-calculator`, `/blog/how-to-calculate-percentage-increases` | High | Confirmed | Keyword-variant pages are what Google describes as low-value / little original content | Merged into one guide with the calculator embedded and the unique sections (business figures, CAGR, Excel, increase vs difference) kept; 308 redirect; internal links updated | **Fixed** |
| 2 | Production runs Next.js 16.4.2, affected by 7 moderate advisories | whole site | High | Confirmed | Security; not an AdSense rule, but a site-quality and trust issue | Upgraded to 16.4.6 (`npm audit`: 0 vulnerabilities) | **Fixed on branch, not deployed** |
| 3 | No Google-certified consent message for EEA, UK and Switzerland | whole site | High (before ads serve) | Confirmed | Required for personalised ads in those regions; Google asks for a CMP choice when connecting a site | Must be set in the AdSense account (Privacy & messaging). Not a code change; no arbitrary banner was added | **Manual** |
| 4 | Contact page had little to help visitors beyond the form | `/contact` | Low | Confirmed | Thin page; visitors with common questions had no self-help | Added “Quick answers” linking to the guides that answer common problems | **Fixed** |
| 5 | Auto ads, if switched on in AdSense, could place ads on non-content screens (contact, legal, 404) | `/contact`, `/privacy-policy`, `/terms`, `/disclaimer`, 404 | Medium | Potential | Ads on screens without publisher content are not allowed | Check Auto ads in the AdSense account; exclude these pages or keep using manual units (the code only renders units on tool pages) | **Manual** |
| 6 | Contact form delivery in production can’t be verified from code | `/contact` | Medium | Potential | A broken contact method weakens trust | Validation (browser and server) tested and working; send one real test message on the live site | **Manual** |
| 7 | Eight guides support one tool (Word Counter) | `/blog/*word*` | Low | Potential | Could read as keyword targeting if angles overlapped | Angles checked as distinct (PDF, books, frequency, brackets, how counters work, characters, Google Docs, basics); each embeds or links the tool. Monitor in Search Console | Accepted, monitor |
| 8 | Three capitalization guides overlap moderately | `/blog/what-is-a-capitalization-converter`, `/blog/title-case-converter`, `/blog/what-words-not-to-capitalize-in-a-title` | Low | Potential | Overlapping intent | Distinct purposes (all four styles; how conversion works; style-guide rules). Cross-linked. Merge only if Search Console shows them competing | Accepted, monitor |
| 9 | Heading jumped H1 → H3 on the merged guide (introduced by fix 1) | `/blog/how-to-calculate-percentage-increases` | Low | Confirmed | Heading order | Hidden H2 above embedded tools | **Fixed** |
| 10 | Apex HTTP takes two redirects to reach `https://www` | `http://quicktoolsworld.com` | Low | Confirmed | Minor; no loop | Optional Vercel domain setting | Optional |
| 11 | No Content-Security-Policy header | whole site | Low | Confirmed | Best practice only | Needs care with AdSense; not changed | Optional |

Totals: 11 identified. 4 fixed in code (1 of them awaiting deployment), 3 need action in Google or Vercel accounts,
2 accepted with monitoring, 2 optional.

## What was verified and passed

### Content and trust
- 33 public pages; 19 guides, each with an intro, descriptive headings, worked examples, FAQs and links to its tool.
- No scraped or copied text found: overlap between pages comes from shared navigation, listing cards and the
  embedded counter, not article text.
- Fact checks: style-guide capitalization rules, SMS (160/70, 153/67) and X (280, weighted characters) limits,
  spreadsheet formulas, CAGR, SFWA length categories, Google Docs and Drive behaviour.
- About, Contact, Privacy Policy, Terms & Conditions and Disclaimer exist, are linked from the footer, and match the
  code. No invented address, phone number, team or credentials.
- Privacy Policy discloses Google AdSense, that Google and partners may set and read cookies, IP addresses,
  personalised ads, Google’s ad settings and the “How Google uses data from partner sites” page, Vercel hosting
  logs, Brevo for contact messages, and local processing of tool input. A separate Cookie Policy isn’t required;
  the Privacy Policy’s cookie section covers it.
- Google affiliation: the Google Docs guide states QuickToolsWorld is not affiliated with Google.

### Tools (all six, in Chrome, production build)
| Tool | Checks |
| --- | --- |
| Word Counter | Words, characters, no-space characters, sentences, paragraphs; PDF (text, scanned, invalid); bracket exclusion; word frequency |
| Image Compressor | JPG, PNG and WebP inputs compressed (e.g. 533 KB → 260 KB); shown size equals downloaded size; non-image rejected with a clear message |
| QR Code Generator | PNG download decodes back to the exact input text; over-capacity text rejected |
| Password Generator | `crypto.getRandomValues` only; 20 generations unique; length 4–64 honoured; character options honoured; no options → buttons disabled with a message; nothing stored or sent |
| Case Converter | UPPERCASE, lowercase, Title Case, Sentence case; empty input |
| Percentage Calculator | X% of Y, X as % of Y, increase, decrease, difference; zero start value and non-numeric input give clear errors |

### Technical
- All sitemap URLs return 200; no broken internal links; unknown URLs return 404 with `noindex`.
- No accidental `noindex`; robots.txt allows all crawlers, including the AdSense crawler.
- One H1 per page, no heading skips, every image has alt text, valid JSON-LD (WebSite, Organization, WebApplication,
  BlogPosting, FAQPage, BreadcrumbList; no ratings or reviews).
- Canonicals and `og:url` are self-referencing `https://www.quicktoolsworld.com` URLs; Open Graph complete.
- All article and tool text is in the server-rendered HTML (no JavaScript needed to read it).
- No horizontal overflow, console errors, failed requests or layout shift at 390, 768 or 1280 px (99 page views).
- Lighthouse (mobile, warm): performance 92–97, accessibility 100, best practices 100, SEO 100; CLS 0.
- Ads: the AdSense script and verification tag load on every page; `ads.txt` lists the real publisher ID
  (`pub-1544968719280843`). No ad units render until enabled; when enabled they are labelled “Advertisement” and
  placed below the tool and before related tools, away from buttons, downloads and navigation. No pop-ups, no
  redirects, no click encouragement.

## Readiness checklist

### Google policy requirements
| Item | Status | Evidence |
| --- | --- | --- |
| Original, useful content on every page | PASS | Overlap analysis, outline review, fix 1 |
| No duplicate keyword-variant pages | PASS | Percentage pair merged; others have distinct intent |
| Site complete; no “under construction” pages | PASS | Crawl: 33 pages, all with content |
| Working navigation, no broken links | PASS | Crawl and browser tests |
| No pop-ups, unwanted redirects or dialers | PASS | Code review; browser tests |
| Supported language (English) | PASS | All content English |
| Ads not adjacent to navigation, buttons or downloads | PASS | `components/ui/ad-slot.tsx`, `components/tool-page.tsx` |
| No click encouragement | PASS | Text search; ad label is “Advertisement” |
| No ads on non-content screens | NEEDS MANUAL VERIFICATION | Code: units only on tool pages. Check Auto ads in AdSense |
| Privacy policy discloses cookies, third parties, IPs | PASS | `/privacy-policy` |
| Certified CMP for EEA/UK/CH | FAIL until set up in AdSense | Manual step 2 |
| ads.txt authorises the publisher ID | PASS (code) / NEEDS MANUAL VERIFICATION (AdSense status) | `/ads.txt` |
| AdSense crawler not blocked | PASS | robots.txt |
| Site live and reachable over HTTPS | PASS | Live checks |

### SEO and quality recommendations
| Item | Status | Evidence |
| --- | --- | --- |
| Unique titles and descriptions | PASS | Crawl |
| Canonicals, sitemap, robots | PASS | Crawl |
| Structured data valid and honest | PASS | Crawl |
| Mobile, tablet, desktop layout | PASS | 99 page views |
| All six tools work | PASS | 24 scripted checks plus Word Counter suite |
| Contact form validation | PASS | Browser and API tests |
| Contact form delivery in production | NEEDS MANUAL VERIFICATION | Send a test message |
| Production on a patched Next.js | FAIL until deployed | Branch `nextjs-security-upgrade` |
| Search Console indexing of new and merged URLs | NEEDS MANUAL VERIFICATION | After deployment |

### Optional best practices
| Item | Status |
| --- | --- |
| Single-hop apex redirect | Optional (Vercel domains) |
| Content-Security-Policy header | Optional |

## Manual steps for the site owner

1. **Deploy** the `nextjs-security-upgrade` branch (merge to `main`).
2. **Consent message:** AdSense → Privacy & messaging → create a European regulations message with Google’s CMP
   (or use another Google-certified CMP). Publish it for the site.
3. **Auto ads:** AdSense → Ads → By site → check whether Auto ads are on. If they are, exclude `/contact`,
   `/privacy-policy`, `/terms`, `/disclaimer` and the 404 page, or turn Auto ads off and use manual units.
4. **ads.txt:** AdSense → Sites → confirm the ads.txt status shows “Authorized”.
5. **Contact form:** send one message through https://www.quicktoolsworld.com/contact and confirm it arrives.
6. **Search Console:** resubmit the sitemap; inspect `/blog/how-to-calculate-percentage-increases` and request
   indexing; check that `/blog/percentage-increase-calculator` is reported as a redirect over the next weeks;
   check the Pages report for “Crawled – currently not indexed”.
7. **Rejection reason:** AdSense → Policy center (or the rejection email) shows the reason Google gave. Share it so
   any specific issue can be addressed.
8. **Timing:** give Google time to recrawl and index the updated pages before requesting another review. Google
   says reviews usually take a few days and sometimes 2–4 weeks.

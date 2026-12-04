# Low-value-content remediation: November 28–29, 2026

Trigger: AdSense rejection, reason confirmed by the owner as **low value content**. Branch:
`nextjs-security-upgrade`, not deployed, not committed at the time of writing. No AdSense application was submitted.

Approval can't be guaranteed. The aim was to remove pages that repeated each other, add evidence that only
this site has (tests run with its own tools), and make the tools themselves more useful.

## 1. Guides: 20 → 13

| Retired URL | Now (308) | Why | What was kept |
| --- | --- | --- | --- |
| `/blog/percentage-increase-calculator` (Nov 28) | `/blog/how-to-calculate-percentage-increases` | Same question, same examples | Business, CAGR, Excel, increase-vs-difference sections |
| `/blog/how-to-create-a-secure-password` | `/blog/how-to-create-strong-passwords` | Two password articles; reviewers see one topic split in two | Attack table, reuse, managers, MFA/passkeys, phishing, breach steps, NIST rotation advice, action plan, 5 FAQs |
| `/blog/free-qr-code-generator` | `/blog/how-to-create-a-qr-code` | Both explained creating, downloading, static vs dynamic | Why free codes expire, static/dynamic table, how to check a code |
| `/blog/title-case-converter` | `/blog/what-is-a-capitalization-converter` | Both explained the converter’s title-case rules and examples | Algorithm, multi-line example, before/after table, AP/APA/Chicago/MLA table, words to check |
| `/blog/how-word-counters-work` | `/blog/how-to-count-words-and-characters` | Both explained what counts as a word and why tools differ | Tricky-cases table, how segmentation works, how to choose a counter |
| `/blog/word-frequency-counter` | `/word-counter` (section `#word-frequency`) | A guide embedding the same tool as the tool page, for a tool-intent keyword | Worked example (verified), stop words, uses, limits |
| `/blog/easy-to-use-online-tools-for-everyday-tasks` | `/tools` | 4,000-word overview restating every tool page | Task table, who-it’s-for and limits moved to the homepage |

All old URLs return 308 (checked locally). Every internal link was updated; no page links to a retired URL.

## 2. First-hand evidence added (all run, none invented)

| Where | What was tested | How |
| --- | --- | --- |
| QR guide, “What we found when we stress-tested QR codes” | Code size vs content (4 contents × 3 levels); how much of a code can be covered at L/M/Q/H; which colours decode | `qrcode` (same library as the tool) + `jsQR` in Node (Nov 28); colours re-measured with the live tool’s scan check in Chrome at 512 and 1024 px (Nov 29) |
| Image guide, “Our test” | A 2880×1800 screenshot and the 1536×1024 logo artwork, 6 settings each | The Image Compressor in Chrome; all 12 downloads matched the displayed size; two 2× before/after crop figures in `public/images/blog/` |
| Word counting guide, “We counted four real texts two ways” | US Constitution preamble, a technical note, a social post, an essay paragraph | Tool code vs whitespace split, checked with `wc -w` |
| Password guide, “How our Password Generator creates a password” | Method taken from the source; 5,000 generated passwords checked for look-alike characters and all four types | Node, using `lib/tools/password.ts` |
| Percentage guides and tool page | 53 worked examples | Recalculated independently in Python; 0 mismatches |
| Capitalization guide | Every example | Generated with `lib/tools/case-convert.ts` |

Not tested, and stated as such in the articles: scanning with several phone models; compressing a camera
photograph (no owner photo was available to publish).

## 3. Tool improvements

| Tool | Added | Why it helps |
| --- | --- | --- |
| QR Code Generator | Wi-Fi form with automatic escaping; error-correction level L/M/Q/H with matching capacity; SVG download; scan check that decodes the finished code with jsQR and reports inverted/unreadable codes; downloads disabled while settings are stale | Wi-Fi codes were the most common reason to hand-type a format; SVG is what printers need; the scan check catches unusable colours before printing |
| Case Converter | Capitalize Every Word, camelCase, snake_case, kebab-case (line by line); acronyms and names with inner capitals (iPhone, eBay, YouTube, HTMLParser) are kept in Title, Capitalize and Sentence case | Fixes the documented “nasa”/“Iphone” problem; developer and URL-slug use |
| Password Generator | Avoid look-alike characters (I O l 0 1) | For passwords read from a screen or card, at ~1 bit cost |
| Percentage Calculator | Add or subtract X%; original value before a change (reverse percentage), with a clear error for −100% | Prices with VAT or after a discount: a common mistake the guides already explained |

Bug found and fixed during testing: the Wi-Fi escaping regex had lost its backslash, so `\` in a network name or
password wasn’t escaped. Now verified by decoding the downloaded PNG.

## 4. Homepage and About

- Homepage: specific description of the six jobs; a 10-row task → tool → setting table; “What happens to your
  input in each tool” (taken from the code, and it mentions AdSense cookies and hosting logs honestly); “What the
  tools don’t do”.
- About: added how claims are tested and checked independently. **Owner identity was not added**: it needs
  real information from the owner (see section 7).

## 5. Quality review of the 13 remaining guides

Questions: solves a real problem · beyond common information · original examples · accurate · practical
knowledge · distinct from other pages · useful without search traffic.

| Guide | Verdict | Notes |
| --- | --- | --- |
| how-to-count-words-and-characters | Strong | Merged; original 4-text test |
| online-character-counter | Keep | Distinct (emoji, X weighting, SMS encoding, Excel LEN); some overlap with the spaces section of the counting guide, which links to it |
| pdf-word-counter | Keep | Distinct (scanned PDFs, extraction limits), embeds the tool |
| word-counter-for-books | Keep, could improve | Genre ranges are common knowledge; value is chapter tracking with the tool. Could add an original worked example from a public-domain novel |
| word-counter-without-brackets | Strong | Feature few counters have; verified examples; manual Word/Docs methods |
| how-to-check-word-count-on-google-docs | Keep, monitor | Accurate and practical, but mostly information Google also publishes |
| how-to-calculate-percentages | Keep | Verified examples; links to the increase guide for depth |
| how-to-calculate-percentage-increases | Strong | Merged; verified examples, CAGR, Excel |
| how-to-compress-images-online | Strong | Original test with figures |
| how-to-create-a-qr-code | Strong | Merged; original tests |
| how-to-create-strong-passwords | Strong | Merged; generator methodology |
| what-is-a-capitalization-converter | Strong | Merged; all examples from the tool |
| what-words-not-to-capitalize-in-a-title | Keep | Style-guide comparison; distinct from the converter guide |

Word Counter cluster is now 6 guides (was 8) plus the frequency section on the tool page.

## 6. Verification (local production build)

- `eslint`, `tsc --noEmit`, `next build`: pass (38 routes).
- Crawl: 27 sitemap URLs, all 200, no broken internal links, every fragment link resolves, unique titles and
  descriptions, valid JSON-LD; unknown URLs 404 with `noindex`.
- Redirects: all 12 redirect rules return 308 in a single hop to a page that returns 200; no chains or loops.
  A trailing-slash variant (for example `/blog/free-qr-code-generator/`) takes two hops, because Next.js removes
  the slash first; the site never published slashed URLs.
- New-feature browser tests: 24/24 pass (QR PNG and SVG decode back to the input, Wi-Fi escaping, levels,
  inverted and low-contrast detection; case modes; look-alike-free passwords; new percentage panels).
- Word Counter browser tests: 9/9 pass (counts, unique words, frequency, stop words, brackets, PDF extraction,
  invalid PDF message, no third-party requests).
- Earlier suite: 22 of 23 checks pass; the one failure was the old script looking for the renamed “Download PNG” button,
  covered by the new QR tests.
- Layout: 81 page views (27 pages at 390, 768, 1280 px): no horizontal overflow, console errors, failed requests or
  layout shift.
- Lighthouse (mobile): homepage, image guide, QR tool: performance 97, accessibility/best practices/SEO 100, CLS 0.

## 7. Remaining, needs the owner

1. **Owner identity for About and article bylines**: real name or business name, background, why the site was
   created, how the tools are built and maintained. Not invented.
2. **Phone scan test**: scan a printed and an on-screen code with an iPhone and an Android phone; results can be
   added to the QR guide.
3. **A camera photo you own**, if you want a photograph added to the compression test.
4. Review, then approve deployment. After deploying: resubmit the sitemap in Search Console and request indexing
   for the merged guides; the consent message and Auto ads checks from `docs/adsense-readiness-2026-11-28.md` still
   apply. Allow several weeks of recrawling before requesting another review.

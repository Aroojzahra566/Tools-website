# AdSense readiness: December 1, 2026 (local branch, not deployed)

Branch `nextjs-security-upgrade`, uncommitted. Nothing was committed, pushed, merged or deployed, and the
AdSense account was not touched. No approval can be guaranteed.

**Verdict: TECHNICALLY READY FOR OWNER REVIEW.** Every check in scope passed locally. It is not yet
"ready for resubmission" because the live site still serves the old version and several owner-only steps remain
(section 8).

## 1. Google documentation read (December 1, 2026)

| Page | Requirement used | Type | Status here |
| --- | --- | --- | --- |
| 81904 (not approved) | Original, rich content of value; Google may review all pages; check the Ad Experience Report | Mandatory / advice | Local: content improved. **Live site is still the old version** |
| 7299563 (pages ready) | Unique, relevant content; clear navigation | Mandatory | Pass (local) |
| 12176698 (not ready) | Site live, reachable without login, valid HTTPS, crawler allowed | Mandatory | Pass (live and local) |
| 48182 (Program policies) | No click encouragement; honest ad labels; no ads on non-content pages; no pop-ups or unwanted redirects or downloads | Mandatory | Pass in code; Auto ads setting must be checked by the owner |
| 10502938 (Publisher Policies) | Privacy disclosure of cookies; EU consent policy; no ads on low-value screens; ads.txt accurate | Mandatory | Pass in code; consent message is an account setting |
| 9724 (eligibility) | Own, high-quality original content; 18+; access to HTML | Mandatory | Owner confirms age; content pass |
| 7584263 (connect site) | Snippet in `<head>` of every page; CMP choice optional at review | Mandatory / optional | Pass (snippet once per page, all 27 pages) |
| 12131223 / 12170222 (site status) | Don’t remove and resubmit a site under review | Advice | Owner |
| 7679060 (ads.txt) | `google.com, pub-…, DIRECT` on the root domain, HTTP 200, http and https | Mandatory | Pass: all host variants reach the file with 200 |
| 1348695 (required content) | Privacy policy must say third-party vendors including Google use cookies, and name opt-outs (Google Ads Settings, aboutads.info) | Mandatory | **Was missing aboutads.info and the vendor sentence: fixed** |
| 13554116 (consent requirements) | Google-certified TCF CMP required for personalised ads in EEA, UK, Switzerland | Mandatory for personalised ads | Owner: publish the European regulations message |
| 7402256 (account setup) | Site live with enough content; identity verification may be requested | Mandatory | Owner |
| Search spam policies | No scaled content, doorways, keyword stuffing, misleading functionality | Mandatory for Search | Pass: 13 distinct guides, every tool does what its title says |

## 2. Issues found this round and fixed

1. Privacy Policy lacked the required third-party vendor cookie sentence and the aboutads.info opt-out (also added
   youronlinechoices.eu). Added “Who is responsible” (brand-level operator statement).
2. No brand-level ownership statement anywhere. Added “Who runs QuickToolsWorld”, “Advertising and independence”
   and “Reporting a mistake” to About; “Who provides the site” to Terms; who reads messages to Contact.
3. Contact page said “our support team”, implying a team. Changed to “Write to us”.
4. Guides had no visible evidence trail. Added a “How we checked this guide” box to all 13 (only checks actually
   performed), and the byline now links to who runs the site.
5. Broken external link: the NCSC password-managers page no longer exists. Replaced with the NCSC’s current
   “Top tips for staying secure online”.
6. Title-capitalization guide described the converter as lowercasing every preposition of up to four letters;
   testing showed it capitalizes over, like and near. Corrected.
7. Two capitalization guides repeated the same style comparison. The converter guide now summarises and links.
8. Password guide could be read as if the tool makes passphrases. Clarified that it doesn’t.
9. Image Compressor card summary was generic. Rewritten with what it actually does.

## 3. The 13 guides (all kept, same URLs)

| Guide | New this round | Evidence |
| --- | --- | --- |
| how-to-count-words-and-characters | Checks box; examples re-verified | Four-text test (Nov 29) |
| online-character-counter | **Six real messages measured five ways** (Word Counter, UTF-16, UTF-8 bytes, SMS parts, X weighting) and findings (one emoji doubles an SMS) | Own script + tool code |
| pdf-word-counter | **Three-PDF test** through the real tool: header/footer +3.4%, hyphenation +30%, two columns 0% | Chrome-made PDFs, Word Counter in Chrome |
| word-counter-for-books | **Ten Project Gutenberg books counted** with the tool’s code; Alice and A Christmas Carol are novellas by Nebula rules; chapters average about 1,600 to 6,000 words | Tool code, Gutenberg mirror |
| word-counter-without-brackets | **Edge-case table** (unclosed, nested, per-type, across paragraphs) from the code | Tool code |
| how-to-check-word-count-on-google-docs | Re-verified against Google help; compatibility-mode limit; troubleshooting table; “which number to report” | Google help pages; no own Docs test (stated) |
| how-to-calculate-percentages | **Weighted percentages** section with verified examples | Python |
| how-to-calculate-percentage-increases | Checks box; examples verified earlier | Python |
| how-to-compress-images-online | Checks box; tool page links to the test | Real test (Nov 29) |
| how-to-create-a-qr-code | Checks box | Decoder tests (Nov 28–29) |
| how-to-create-strong-passwords | Passphrase clarification; NCSC link fixed | Source-code method, 5,000-password check |
| what-is-a-capitalization-converter | Overlap with #13 removed | Tool output |
| what-words-not-to-capitalize-in-a-title | **Eight-title converter test** with corrections per style; style rules re-checked (Chicago FAQ, APA, MLA) | Tool output + style sources |

Remaining weaker guide: Google Docs (accurate, but no first-hand test is possible without the owner running one).

## 4. Tools (no new features this round)

All six tested in Chrome: new-feature suite 24/24, Word Counter 9/9 (counts, frequency, brackets, PDF, invalid PDF,
no third-party requests), earlier suite 22/23 (the failing check looks for a button renamed earlier; covered by the
new suite), QR accessibility 8/8. Tool pages now link to the PDF and compression tests.

## 5. Technical results (local production build)

- `eslint`, `tsc --noEmit`, `next build` (38 routes): pass.
- Crawl: 27 sitemap URLs, all 200; unique titles and descriptions; one H1; no heading skips; valid JSON-LD;
  canonicals correct; 404s `noindex`.
- 31 external links: 28 return 200 to a script; aboutads.info (429 to scripts) loads in a browser; Gutenberg is
  temporarily down for maintenance (503); NCSC broken link replaced.
- AdSense: script and verification meta exactly once on all 27 pages; no ad units rendered; live and local
  ads.txt identical.
- Layout: 81 page views (390/768/1280 px), 0 overflow, console errors, failed requests or layout shift.
- Keyboard: 25 tab stops on four page types, all with a visible focus style.
- Lighthouse (mobile) on About, character guide, books guide, Privacy: 97 / 100 / 100 / 100, CLS 0.

## 6. Ownership and editorial transparency

Brand-level only, as instructed: QuickToolsWorld is described as an independently run website whose operator
publishes under the brand name. No name, company, team, address or credentials were added. Not stated because
unknown: whether a business is registered, the operator’s country (Terms has no governing-law clause; Privacy has
no jurisdiction).

## 7. Remaining issues

1. Live site still serves the old version (20 guides, Next.js 16.4.2). Highest priority.
2. EU consent message and Auto ads exclusions are unverified account settings.
3. Contact form delivery in production not tested (a real send would use the live Brevo key).
4. Google Docs guide has no first-hand test; QR guide has no phone test; image guide has no camera photo.
5. Governing law / jurisdiction absent from Terms and Privacy (needs owner input, optional).

## 8. Owner actions before resubmission

1. Review this branch, then approve commit, merge and deployment.
2. After deployment: confirm the live sitemap lists 27 URLs and retired URLs redirect.
3. AdSense: Privacy & messaging → publish the European regulations message; Ads → exclude /contact, /privacy-policy,
   /terms, /disclaimer and 404 from Auto ads (or keep manual units only); Sites → ads.txt “Authorized”.
4. Search Console: resubmit the sitemap, request indexing for changed guides, check the Ad Experience Report and the
   Pages report.
5. Send one contact-form message on the live site; confirm support@quicktoolsworld.com receives it.
6. Optional: test a printed QR code on an iPhone and an Android phone; supply a photo you own for the compression
   test; decide whether to state a jurisdiction.
7. Wait until the new pages are indexed (usually 2–4 weeks), then request review.

# Site audit: November 4, 2026

Audit carried out after the first AdSense rejection for low-value content. It covers the code at
commit `42e43a4` (working tree clean) and the live site at https://www.quicktoolsworld.com.

## How it was checked

- Read every page component, the tool logic in `lib/tools/`, the contact API and the AdSense setup.
- Built the site and crawled every sitemap URL locally: status, title, description, canonical, H1 count.
- Compared the main text of all 23 public pages for repeated sentences and overlapping 6-word phrases.
- Ran the tool examples quoted on pages through the real tool code (word counter, case converter).
- Searched the code for every network request, image, cookie and storage call.
- Checked the live site for ad units, a consent script and the hosting provider.

## Confirmed problems

### Content

1. **Four articles about making a password.** `how-to-create-strong-passwords`, `how-to-generate-a-strong-password`,
   `strong-password-examples-and-suggestions` and `how-to-create-a-secure-password` were written for slight keyword
   variations. The first three answer the same question (how do I make a strong password). This is the clearest
   case of keyword-variation content on the site.
2. **Formulaic article template.** All nine articles open with a bold “The short answer:” label and close with a
   “Summary” section that repeats the article and adds a forced link to `/tools`. Most also end with a
   “Common mistakes” list.
3. **Generic homepage copy.** “Less hassle. More done.”, a five-item “Why us” list and a four-step “How it works”
   section contain no information about the tools. The six tools are listed three times (hero tiles, grid and a
   “Jump straight in” list).
4. **Thin pages.** `/tools` has about 107 words and adds nothing beyond the homepage grid. The Disclaimer has 262
   words and does not cover informational content or the need to verify results in detail.
5. **Tool pages missing some explanations.** The QR page has no section on scanning and testing, no Wi-Fi format
   and no explanation of static-code limits outside the FAQ. The Case Converter page has no before-and-after
   examples. The Password Generator page links to two articles that overlap.

Repeated text inside articles is low. Apart from titles and summaries on listing cards, only one formula appears
on two pages.

### Legal and privacy accuracy

6. **Terms of Use say advertising may come “in the future”**, but the AdSense script already loads on every page.
7. **The Privacy Policy does not name the hosting provider (Vercel)**, does not say that the AdSense script loads on
   every page before any ad is shown, and contains an awkward hedge (“provided the tools operate as currently
   implemented”).
8. **The Privacy Policy states that a consent message is shown where the law requires it.** This can't be verified from
   the code: no consent script appears in the page HTML, and Google's consent message is configured in the
   AdSense account, not in this codebase. Ad units are not rendered on any live page.

Verified as accurate: the six tools make no network requests. Images are read locally with object URLs. Fonts
are self-hosted by `next/font`. The only data sent from the browser is the contact form, which goes to
`/api/contact` and then to Brevo. The contact API keeps visitor IP addresses in memory briefly for rate limiting
and logs only error codes.

### Design and navigation

9. **No tool links in the desktop header.** The six tools can be reached from the header only on mobile.
10. **The homepage H1 is a small pill label**, while the largest heading on the page is a `<p>`.
11. **Decorative effects:** a dotted background pattern in the hero, gradient bars on cards, rotating icons on
    hover, and a gradient band at the top of every article card.
12. **Each article lists six related articles**, which repeats the same card titles and descriptions across
    every article.

### Not problems

- **Images:** there are no photographs or stock images on the site, and no `public/` folder. The only images are
  the logo, the tool icons (inline SVG), the favicon, the generated social image, and images the tools produce
  from the visitor's own files.
- **Technical SEO:** all 23 sitemap URLs return 200. Each page has one H1, a correct `www` canonical, Open Graph
  and Twitter tags, and no duplicate titles or descriptions. There are no broken internal links.
- **AdSense:** `ads.txt`, the verification meta tag and the publisher ID are present and correct.

## Article classification

| Article | Decision | Reason |
|---|---|---|
| How to compress images online | Keep, trim template | Original, detailed, matches the tool |
| How to create a QR code | Keep, trim template | Original; covers Wi-Fi and testing |
| How to calculate percentages | Keep, trim template | Formulas and worked examples |
| How to count words and characters | Keep, trim template | Explains counting rules and limits |
| What is a capitalization converter | Keep, trim template | Style-guide differences, app instructions |
| How to create strong passwords | Improve and absorb two articles | Oldest password URL and most impressions |
| How to generate a strong password | Consolidate (308 redirect) | Same intent as the strong-password article |
| Strong password examples and suggestions | Consolidate (308 redirect) | Same intent; examples and browser steps moved |
| How to create a secure password | Improve | Distinct topic (account protection); remove sections that repeat the main article |

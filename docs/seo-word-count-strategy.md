# Word counting SEO strategy: seven target keywords

Prepared November 20, 2026. Companion to `docs/audit-2026-11-20-word-counter.md` (features, validation).

**Data note.** No Search Console, Keyword Planner or rank-tracking data was available when this was written. The
intent notes below come from US web search results checked on November 20, 2026. There are no search volumes,
difficulty scores or ranking predictions in this document. Replace the suggestions with real Search Console
queries once they exist (section 6).

## 1. Keyword-to-page mapping

| # | Keyword | Intent seen in results | Target page | Tool supports it? | Pages that could compete | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | pdf word counter | Transactional (tools that accept a PDF), plus how-to guides | `/blog/pdf-word-counter` | Yes, for text-based PDFs (built Nov 20); scanned PDFs need OCR | `/word-counter` (mentions PDF as a feature) | Guide with the live counter embedded at the top, so visitors can count straight away. |
| 2 | word count counter | Transactional (tool homepages) | `/word-counter` | Yes | Earlier draft `/blog/word-count-counter`, `/blog/how-to-count-words-and-characters` | Tool page is the target. The draft article was re-angled to `/blog/how-word-counters-work` and the old URL 308-redirects to `/word-counter`. |
| 3 | word counter pdf | Same results and intent as #1 | `/blog/pdf-word-counter` | Yes | #1 | **Consolidated** with #1. `/blog/word-counter-pdf` 308-redirects. The variant appears naturally in the text. |
| 4 | word frequency counter | Transactional (browser tools; stop-word filters common) | `/blog/word-frequency-counter` | Yes (built Nov 20) | `/word-counter` | Guide with the live counter embedded. |
| 5 | word counter for books | Informational (genre lengths, manuscript counts) | `/blog/word-counter-for-books` | Yes (no length limit, PDF, chapter-by-chapter) | none | Guide; tool callout rather than embed, because readers want the length guidance first. |
| 6 | word counter without brackets | Mixed: Word workarounds, a Docs add-on, few online tools | `/blog/word-counter-without-brackets` | Yes (built Nov 20) | `/word-counter` | Guide with the live counter embedded. |
| 7 | word counter books | Same intent as #5 | `/blog/word-counter-for-books` | Yes | #5 | **Consolidated** with #5. `/blog/word-counter-books` 308-redirects. The chapter-tracking and progress angle is a section of #5. |

### Secondary and long-tail keywords (suggestions, not measured)

| Target page | Secondary / long-tail |
| --- | --- |
| `/word-counter` | word counter, online word counter, free word counter, word and character counter, character count with and without spaces, reading time calculator |
| `/blog/pdf-word-counter` | count words in pdf, pdf word count online, how to count words in a pdf, word counter for pdf files, scanned pdf word count, adobe reader word count |
| `/blog/word-frequency-counter` | count repeated words, most frequently used words, word frequency analysis, stop words, find overused words |
| `/blog/word-counter-for-books` | book word counter, novel word count, manuscript word count, how many words in a novel, word count by genre, chapter length |
| `/blog/word-counter-without-brackets` | exclude parentheses from word count, count words without citations, word count without references, remove bracketed text |
| `/blog/how-word-counters-work` (support) | why word counts differ, how does word count work, are hyphenated words one word |

## 2. On-page changes to the target pages

### `/word-counter` (hub)

- Title: “Word Counter – Free Word Count & Character Counter Online” (was “Word Counter – Words & Characters With or Without Spaces”).
- Meta description leads with “Free word count counter” and names PDF, repeated words and brackets.
- H1: “Free Online Word Counter”. The tool stays directly under the intro.
- Intro rewritten. Sections: how to use, what each number means, opening a PDF, excluding brackets, word frequency,
  limitations, length limits, four practical examples (verified with the tool code).
- FAQs: nine, including PDF, brackets, repeated words and manuscripts.
- “Read the guides” box ordered by cluster: PDF → books → frequency → brackets → how counters work → basics → characters → Google Docs.

### Supporting articles

Each has a unique title, meta description and H1, a direct answer in the first paragraph, an FAQ with
FAQPage structured data, and BlogPosting structured data. The PDF, frequency and brackets articles embed the
working counter between the headline and the article.

## 3. Internal linking structure

```
                        /word-counter  (hub, all keywords' tool)
        ┌──────────────┬──────┴───────┬───────────────┬──────────────┐
  pdf-word-counter  word-counter-  word-frequency-  word-counter-   how-word-
   (#1, #3)         for-books      counter (#4)     without-        counters-work
                    (#5, #7)                        brackets (#6)   (support)
```

- Every cluster article links to `/word-counter` in the text and in the closing callout, and to `/tools`.
- `/word-counter` links to every cluster article in its body text and in the ordered guide box.
- Cross-links only where topics meet: PDF ↔ brackets (citations), PDF → how counters work, PDF → Google Docs;
  books → PDF, brackets, frequency, how counters work; frequency → brackets; brackets → frequency, books, Google Docs;
  how counters work → basics, characters, frequency, books.
- Existing guides now point into the cluster: `how-to-count-words-and-characters` → `how-word-counters-work`;
  `how-to-check-word-count-on-google-docs` → `pdf-word-counter`.
- Anchors are descriptive and varied (“counting words in a PDF”, “word counts for books”, “free word count counter”).

## 4. Tool functionality gaps

Closed on November 20: PDF text extraction, bracket exclusion, word frequency, unique words.

Remaining ideas, worth building only if Search Console shows demand:
- Two- and three-word phrase frequency (competitors offer it; useful for “repeated phrases”).
- Opening .docx files directly (today: copy and paste).
- OCR for scanned PDFs. Feasible in the browser (for example Tesseract.js) but adds megabytes of
  downloads and is slow and imperfect; not recommended now.
- Per-chapter totals (split on headings) for manuscripts.

## 5. Sitemap and indexing

The sitemap is generated from `lib/blog.ts`, so the five articles are included automatically with their own
`lastmod`; redirected URLs are not listed. After deployment:

1. In Search Console, open **Sitemaps** and resubmit `https://www.quicktoolsworld.com/sitemap.xml`.
2. Use **URL Inspection → Request indexing** for `/word-counter` and the five articles.

## 6. Search Console monitoring plan

### Filters to save (Performance → Search results → Query → Custom (regex))

In the raw Markdown, `\|` is just `|` (escaped for the table). Type `|` in Search Console.

| Keyword group | Regex |
| --- | --- |
| #1, #3 PDF | `pdf.*word ?count\|word ?count.*pdf` |
| #2 general | `^(free |online )?word count(er)?( counter)?( online)?$` |
| #4 frequency | `frequen\|repeated words\|overused words` |
| #5, #7 books | `(book\|novel\|manuscript\|chapter).*word\|word.*(book\|novel\|manuscript)` |
| #6 brackets | `bracket\|parenthes` |

For each group, record weekly or every two weeks: impressions, clicks, CTR, average position, and the **Pages**
tab (which URL is shown). Compare 28-day periods; daily figures are too noisy for a new site.

### Tracking sheet

| Date | Group | Query | Expected page | Page actually shown | Impressions | Clicks | CTR | Avg position | Action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

### How to read the results

| What you see | Likely meaning | What to try |
| --- | --- | --- |
| No impressions after 4–6 weeks | Not indexed, or not yet trusted for the topic | Check URL Inspection; confirm indexed; keep building links from relevant pages |
| Impressions, position 11–30 | Relevant but not competitive yet | Improve the answer to the exact query, add examples, strengthen internal links |
| Position 1–10, low CTR | Title or snippet doesn’t match the query | Rewrite the title and meta description around the query’s wording |
| Two of our URLs alternate for one query | Cannibalization | Make the intended page the clear match (anchors, headings), differentiate the other, or merge and 308-redirect |
| `/word-counter` shows for PDF, frequency or bracket queries instead of the guide | Google prefers the tool page | Acceptable if it ranks; otherwise reduce the overlap in the tool page section and link to the guide more prominently |
| Guides stall beyond page 3 after ~12 weeks while results are all tool pages | Google wants a tool page for that query | Consider moving that guide to a root URL (for example `/pdf-word-counter`) as a tool-first page, with a 308 redirect |

Review at 4, 8 and 12 weeks after indexing. Change one thing at a time and note the date, so the effect can be seen.

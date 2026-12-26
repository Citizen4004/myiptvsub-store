# Weekly Publishing & Maintenance Routine — My IPTV Subs (`myiptvsub.store`)

This document governs all post-launch editorial work following Week 1 launch (`9` core/policy pages, `1` blog index, `4` category hubs, and the top `20` researched launch posts). Never publish future queued posts early, and never publish `BUILD-PROMPT.md`, `BUILD-REPORT.md`, `BLOG-QUEUE.md`, or `WEEKLY-ROUTINE.md` as web pages.

---

## 1. Release Cadence Rules (Section 6D & Section 6G)
- **Week 1 (Completed at Launch — `2026-12-26`):** All core/policy pages, category hubs, and Priorities `1–20` in `BLOG-QUEUE.md`.
- **Week 2 (`2027-01-02`):** Publish the **Mirrored Posts** section of `BLOG-QUEUE.md` first (up to 20 maximum). Because the reference website (`myiptvsubs.com`) had **1** eligible blog post (`what-is-iptv-usa`, re-angled to `what are iptv services` at `/blog/what-are-iptv-services-explained/` so it never overlaps Homepage `/`), publish that rewritten post in Week 2 after verifying **under 20% 3-gram and 4-gram text overlap** against the reference post.
- **Week 3 Onward (`2027-01-09+`):** Publish **up to 7 posts per week** from the `Queued` rows of `BLOG-QUEUE.md` (Priorities `21–33` and future keyword gap additions). Seven is a ceiling, never a quota—skip or merge any topic that cannot add concrete value over live results.

---

## 2. Pre-Draft Verification Checklist (Every Weekly Batch)
Before writing a single paragraph for a queued row in `BLOG-QUEUE.md`:
1. **Zero Keyword Cannibalization Check (Section 2):** Confirm no existing core page, category hub, mirrored post, or published blog post already targets the same search intent. If live Google/Bing top-10 results overlap an existing URL on `myiptvsub.store` by 6+ shared ranking URLs, merge the new facts into the existing page and update its `dateModified` instead of creating a new URL.
2. **Live SERP & Gap Audit (Sections 0D & 6G):** Search the primary keyword live, inspect the top 5 to 10 results, and confirm the *"What this post adds"* column in `BLOG-QUEUE.md` still addresses a real technical, statutory, or comparative gap. If top results already cover the topic completely and nothing original can be added, mark the row `Dropped (6G)` in `BLOG-QUEUE.md`.
3. **Source & Citation Verification (Section 6C):** Collect **3 to 4 authoritative external sources** (IETF RFCs, ITU/HDMI/ATSC standards, federal statutes/eCFR, official Apple/Google/Amazon/Roku/Samsung/LG documentation, or vetted open-source repositories) and verify each URL returns `HTTP 200` with `curl` before linking it. Cut any claim that cannot be backed by a live primary source.

---

## 3. Drafting & On-Page Requirements
Every new post added to `src/data/postsBatch*.ts` (and exported via `src/data/blogPosts.ts`) must satisfy:
- **Title:** Unique, `50–60` characters exact.
- **Meta Description:** Unique, `140–160` characters exact.
- **H1 & Takeaway:** Single `<h1>` sharing the title's topic without copying it, followed immediately by a `1–2` sentence takeaway stating what the article covers and who it is for.
- **Depth:** `800+` substantive words on competitive topics without filler (shorter complete answers must be justified in `BUILD-REPORT.md`).
- **Schema:** `BlogPosting` JSON-LD with `My IPTV Subs` (`Organization`, never a `Person`) as both `author` and `publisher`, `BreadcrumbList`, and `FAQPage` only when visible `<details>` FAQs are rendered.
- **Internal Linking:** Link to its parent `/blog/category/[slug]/` hub and at least one relevant core page (`/`, `/usa-iptv-channels-list/`, `/usa-iptv-player-setup-guide/`, `/iptv-usa-faqs/`, or `/contact-us/`) using descriptive anchor text.
- **Section 7C & 7D Compliance:**
  - All pricing mentions match Section 7C fixed Standard/Premium USD rates (`1 to 5` devices max) and route exclusively to `https://wa.me/12097559199?text=...` (zero forms, zero `mailto:` links).
  - Zero banned AI phrasing (`delve`, `leverage`, `robust`, `seamless`, `elevate`, `unlock`, `game-changer`, `"in conclusion"`, `"it's worth noting"`, `"navigate the landscape"`), zero `"not X, but Y"` contrasts, zero dramatic one-line closers, zero frequent em-dashes, and zero invented personal tests, ratings, reviews, or screenshots.

---

## 4. Build, QA & Post-Batch Pruning
1. Run `npm run build` so Astro regenerates static HTML, `/sitemap.xml`, and `/llms.txt` with `trailingSlash: 'always'`.
2. Run the automated audit check across `dist/` verifying title/description lengths, word counts, zero broken links, zero Section 7D violations, and (< 20% n-gram overlap for Week 2 mirrored posts).
3. Verify local `200` status codes via `npx astro preview` + `curl` and confirm mobile Lighthouse scores remain **90+** across Performance, Accessibility, Best Practices, and SEO.
4. **Post-Batch Quality Review (Section 6G.4):** Review the newly built batch alongside earlier posts; rewrite or cut any post that merely repeats common online summaries, then update `Status` and `Publish date` in `BLOG-QUEUE.md` and `BUILD-REPORT.md`.

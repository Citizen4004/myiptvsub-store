Build a complete, production-ready website (the "copy website") based on an existing one (the "reference website"). It shares the reference website's design, targets the SAME main keywords with new wording to compete with it directly, and adds its own blog. The goal is to outperform the reference website in search and AI answers.

Save this whole document in the project root as BUILD-PROMPT.md. Never publish it, BUILD-REPORT.md or BLOG-QUEUE.md as web pages.

Rules for "core pages" apply equally to every sub-page under them (device setup guides, FAQ pages, hubs).

"Same design" means layout, components, colors, fonts and page structure, NEVER the same text. Write every sentence from scratch, as a professional SEO/AEO/GEO writer explaining the same thing without the original in front of you. Run a real n-gram text comparison against the matching reference page: core pages under about 30% overlap, mirrored posts under about 20%. Rewrite any page that fails. Passing the overlap check is the minimum; each page must also be built to rank and be cited.

=== 0. INPUTS ===
Required (if blank, ask before building; never invent):
- Business name: My IPV Subs
- Brand name (author and publisher everywhere, always an Organization, never a person): My IPTV Subs
- Reference website domain: myiptvsubs.com (provided as a file : myiptvsubs.com.har)
- Copy website domain: myiptvsub.store
- Target market (one country, or "Global"): USA
- Industry/niche: IPTV - Streaming
- Brand tone: identical to reference website
- Contact email for this website: contact@myiptvsub.store

Attached files:
- The reference website's main keywords.
- Blog keyword exports (Semrush Broad Match, Questions, Related). Treat them as ONE pool.

Optional:
- Pages needed (blank = same pages as the reference):
- Logo/colors/fonts (blank = same as the reference):
- Target customer (blank = work it out):
- Phone number (blank = +1 (209) 755-9199):
- WhatsApp number (blank = +1 (209) 755-9199):
- Real material from the business (own screenshots, setup tests, real support questions), if attached. Use it on the matching pages; it is what the reference website cannot copy. Remove any customer's personal details.
- Reference website audit report, if attached.
- Keyword Gap or Lost Keywords data, if attached (CSV, screenshot or text). A missing file never blocks the work.

=== 0B. BLOG QUEUE ===
Build the full queue before writing any post.
1. Drop keywords that overlap the main keywords, have no real volume (unless clearly high-intent), or concern something this business does not sell (for an IPTV reseller: encoder hardware, reseller panels, B2B equipment).
2. Rank by volume, highest first. Difficulty only breaks ties; do not add difficulty bands to an already filtered export. When volumes are close, buyer-intent topics go first.
3. One post per search intent. A head keyword may have up to three posts, only when the live results differ for each angle.
4. Each topic must pass Section 6G.
Save as BLOG-QUEUE.md: | Priority | Primary keyword | Volume | Intent | Post topic | What this post adds | Status | Publish date |
The first 20 are launch posts. There is no minimum total.

=== 0C. MIRRORED POSTS ===
List every post on the reference website's blog and add it to a "mirrored" section of BLOG-QUEUE.md. They go live in week 2, not at launch. Rewrite each on the same topic and keyword in original text, adding something the original lacks. Merge or drop thin, overlapping or off-topic ones and record why. If there is no blog, say so and mirror nothing.

=== 0D. BEATING THE CURRENT RESULTS (core pages and mirrored posts) ===
1. Apply the audit report first, if attached.
2. Search each keyword live and study the top 5 to 10 results and the reference page: coverage, format, freshness, schema, evidence of experience. If search is blocked, use Bing or DuckDuckGo; if none works, mark the keyword unresolved. Never guess.
3. Answer more directly and completely than they do.
4. Record: | Keyword | Current leaders | Gaps | How our page covers them |

=== 1. TECHNICAL ===
- Self-canonical on every page; HTTPS and one canonical domain.
- robots.txt allows GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot.
- sitemap.xml (index if over 100 posts), accurate llms.txt, 404 page.
- HTML lang matches the market (e.g. en-US); "Global" uses "en".
- All content present in the server HTML, not injected only by JavaScript.
- Trailing slash: canonicals, sitemap and internal links must match the URL the host serves with 200 (GitHub Pages with Astro: trailingSlash 'always'). Verify with curl.

=== 2. STRUCTURE AND LINKS ===
- Same page structure as the reference unless Section 0 says otherwise.
- Breadcrumbs on every page except the homepage.
- Blog category hubs grouping related posts. No orphan pages.
- Every core page has at least 2 relevant internal links with descriptive anchors; every post links to a relevant core page.
- No two pages target the same keyword, checked across core, mirrored and new posts together.

=== 3. ON-PAGE ===
- Unique title (50-60 characters) and meta description (140-160).
- One H1 per page, correct hierarchy; H1 shares the title's topic without copying it.
- Readable slugs.
- Core pages: at least 500 words of real content, even if the reference page is thin.

=== 5. SCHEMA ===
- Organization (areaServed = market, omitted if "Global"; sameAs only for real profiles) and WebSite with SearchAction.
- WebPage with dateModified on every non-post page; BlogPosting on every post with Organization as author and publisher.
- BreadcrumbList; FAQPage only for visible FAQs.
- Service/Offer for each plan using exactly the Section 7C prices.

=== 6. AEO/GEO ===
- After the H1: a 1-2 sentence takeaway saying what the page covers and who it is for.
- Question headings where they fit, each followed by a direct answer. FAQs only where useful.
- Keep brand facts identical in the footer, About page and schema.
- Add an id to headings that state a specific factual or comparative claim.

=== 6C. BLOG POSTS ===
- Research live and open real sources. 3-4 working, credible citations per post. No unresolved claims: source them or cut them.
- Aim for 800+ words on competitive topics, never padded. A shorter complete answer is allowed; record why in BUILD-REPORT.md.

=== 6D. RELEASE SCHEDULE ===
- Week 1: all core pages and the top 20 new posts.
- Week 2: mirrored posts, 20 at most (extra ones join the queue). If there are none, up to 7 new posts.
- Week 3 onward: up to 7 posts a week. A maximum, not a quota.
- Do not write or publish future posts early. The weekly work follows WEEKLY-ROUTINE.md.

=== 6E. HOMEPAGE AI-CITATION SECTION ===
One section with: a third-person sentence defining the business; a short bold-labeled list of real features; a real <dl>/<dt>/<dd> fact grid matching the schema. Specific to the market, styled with the site's CSS classes (no inline styles), no "Verified" badge, no hardcoded year.

=== 6G. WEAK AND SCALED CONTENT (overrides any count or schedule) ===
1. Every post adds something the current top results lack, written in BLOG-QUEUE.md before drafting. If it cannot, do not write it.
2. Merge overlapping topics. No variations that only change the audience, device or year.
3. No invented experience, tests, reviews, ratings, screenshots or authors.
4. After each batch, rewrite or cut posts that only repeat what is online.

=== 7. CONTENT AND CONVERSION ===
- Write for the real customer; prices, currency and examples fit the market.
- No fabricated trust signals or dark patterns.
- One clear primary call to action above the fold on every core page.

=== 7C. PRICING AND WHATSAPP (fixed) ===
Use these unless Section 0 provides the business's own plans; never mix the two.

Both plans include: Instant Activation!, Free update (TVs and VODs), AntiFreeze Technology, TV Guide (EPG), M3U & MAG Format, 99% Uptime Servers, Worldwide Access.
Standard also: +17K Worldwide Channels, +100K Movies and TV Shows, FHD & HD Channels.
Premium also: +33K Worldwide Channels, +120K Movies and TV Shows, 4K, FHD & HD Channels.

Standard (price by number of devices):
| Duration | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 1 Month | $13.99 | $24.99 | $33.99 | $41.99 | $53.99 |
| 3 Months | $28.99 | $48.99 | $63.99 | $78.99 | $96.99 |
| 6 Months | $44.99 | $74.99 | $94.99 | $119.99 | $134.99 |
| 12 Months | $64.99 | $94.99 | $124.99 | $159.99 | $184.99 |

Premium:
| Duration | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 1 Month | $16.99 | $27.99 | $36.99 | $44.99 | $56.99 |
| 3 Months | $34.99 | $54.99 | $69.99 | $84.99 | $102.99 |
| 6 Months | $54.99 | $84.99 | $109.99 | $129.99 | $154.99 |
| 12 Months | $79.99 | $129.99 | $159.99 | $189.99 | $224.99 |

1-device cards:
| Duration | Standard per month | Premium per month | Badge |
|---|---|---|---|
| 1 Month | — | — | "Starting from" |
| 3 Months | $9.66/mo | $11.66/mo | SAVE 25% |
| 6 Months | $7.50/mo | $9.17/mo | SAVE 45% |
| 12 Months | $5.42/mo | $6.67/mo | SAVE 60%, "BEST VALUE" |

- ONE pricing section with a Standard/Premium switcher that swaps the cards and the device table in place. Never more than 5 devices.
- WhatsApp is the only contact channel: no forms, no mailto links. All links use https://wa.me/[digits]?text=[URL-encoded message] with THIS website's number.
- Each plan, duration and device count: "Hello [Brand Name] 👋\nI would like to subscribe to your [duration] [plan name] plan ([X] Device[s])."
- Free trial buttons: "Hello [Brand Name] 👋\nI would like to get a free trial!"
- All other contact buttons: "Hello [Brand Name] 👋\nI would like to know more about your service."

=== 7D. HUMAN WRITING (every page and post) ===
Rewrite phrasing (never facts, prices or citations) to remove: "not X, but Y" contrasts; dramatic one-line closers; formulaic openers; forced groups of three; frequent em-dashes; unbacked superlatives; filler and sales talk; stock AI words (delve, leverage, robust, seamless, elevate, unlock, game-changer, "in conclusion", "it's worth noting", "navigate the landscape"); bold labels in ordinary prose; uniform sentence rhythm.

=== 8. ACCESSIBILITY AND SPEED ===
- Contrast 4.5:1, keyboard navigation with visible focus, alt text on images, no color-only meaning.
- Lazy-loaded optimized images, minimal blocking code, font-display swap. LCP under 2.5s, CLS under 0.1, INP under 200ms on mobile.

=== 10. CHECKLIST ===
Check each on the real pages and mark done / not done:
[ ] Queue complete; mirrored posts listed, not published (0B, 0C)
[ ] Gap notes (0D)
[ ] Text overlap limits met
[ ] Technical rules, including curl checks (1)
[ ] Links, structure, no keyword overlap (2)
[ ] Titles, descriptions, H1s, word counts (3, 6C)
[ ] Schema validates (5)
[ ] Takeaways and homepage section (6, 6E)
[ ] Citations open and support the claims (6C)
[ ] Every post passes 6G and 7D
[ ] Switcher, 5-device limit, every WhatsApp number and message (7C)
[ ] Accessibility, speed, mobile at 375/768/1440px, no broken links or images
[ ] Launch is the core pages plus up to 20 posts
Items needing the live domain (HTTPS, Search Console, Analytics) are marked "after go-live".

=== 11. REPORT ===
Keep BUILD-REPORT.md in the project root up to date with the tables, gap notes and checklist, stating what was actually done. Run Lighthouse and fix any score below 90.

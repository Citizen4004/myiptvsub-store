# Build Report — My IPTV Subs (`https://myiptvsub.store`)

## 1. Project & Entity Summary (Section 0)
- **Business Name:** `My IPV Subs`
- **Brand Name (Organization Author & Publisher Everywhere):** `My IPTV Subs`
- **Reference Website:** `myiptvsubs.com` (analyzed from `myiptvsubs.com.har` + live HTTP WordPress REST API `/wp-json/wp/v2/`)
- **Copy Website Domain:** `https://myiptvsub.store` (`trailingSlash: "always"`, `<html lang="en-US">`)
- **Target Market & Currency:** `USA` (`United States`, USD pricing)
- **Industry / Niche:** `IPTV - Streaming`
- **Sole Live Contact & Ordering Channel:** WhatsApp `+1 (209) 755-9199` (`https://wa.me/12097559199?text=...`) — zero `<form>` tags, zero `mailto:` links, zero `tel:` links anywhere in the built HTML
- **Reference Email (Plain Text & Schema Only):** `contact@myiptvsub.store`
- **Build Output:** Static Astro 5 + Tailwind v4 (`35` static HTML pages + `/sitemap.xml` + `/llms.txt` + `/robots.txt`), self-hosted `Inter` and `Poppins` (`font-display: swap`), GitHub Pages workflow at `.github/workflows/deploy.yml`
- **Non-Published Root Documents:** `BUILD-PROMPT.md`, `BUILD-REPORT.md`, `BLOG-QUEUE.md`, and `WEEKLY-ROUTINE.md` reside strictly in the repository root and are verified absent from `dist/`.

---

## 2. Section 0D — Live SERP & Competitor Gap Analysis (Core Pages & Mirrored Post)

Incorporated `reference-main-keywords.csv` (61 ranked terms) plus the attached `Keyword Gap "Missing".png` Semrush gap export (`iptv subscription` 8,100 vol; `iptv provider usa` 480 vol; `iptv service subscription` 390 vol; `buy iptv subscribe` 110 vol, where `pillariptv.com`, `iptvhood.com`, `iptvlevelup.com`, and `guruiptv.xyz` ranked ahead of `myiptvsubs.com`).

| Keyword | Current leaders | Gaps | How our page covers them |
|---|---|---|---|
| `iptv subscription` (8,100) / `iptv in usa` (880) / `iptvusa` (880) / `iptv provider usa` (480) | `myiptvsubs.com`, `iptvlevelup.com`, `pillariptv.com`, `iptvhood.com`, `guruiptv.xyz`, YouTube TV / Fubo / Sling vMVPD roundups | Reference homepage contains contradictory fake social proof (`5,000+` vs `50,000+` subscribers two sections apart), duplicate desktop/mobile Elementor pricing tables, French/Dutch copy-paste artifacts (`Abonnement`, `Beste IPTV in USA`), broken `mailto:contact@mysite.com`, Person author `James White`, and single-screen-only cards hiding multi-room pricing. | Homepage (`/`) consolidates the US head cluster with an immediate 2-sentence takeaway, interactive Standard/Premium switcher + full 1-to-5 device USD matrix in server HTML, factual Cable vs vMVPD vs IPTV annual cost table, Section 6E `<dl>/<dt>/<dd>` entity fact grid, and `Organization` + `Service`/`Offer` + `FAQPage` JSON-LD. |
| `iptv for usa channels` (110) | `myiptvsubs.com/usa-iptv-channels-list/`, `iptvlevelup.com`, `iptv-service4k.com` | Reference channels page (933 words) repeats `35.000+ / 180.000+` slogans without explaining Standard vs Premium resolution tiers, East/West Coast time-zone feeds, how Xtream API separates Live/Movies/Series, or per-resolution Mbps requirements. | `/usa-iptv-channels-list/` (1,077 words) contrasts Standard (+17K channels, +100K VOD, FHD/HD) vs Premium (+33K channels, +120K VOD, 4K/FHD/HD), documents US regional/sports/international folder taxonomy, explains group-hiding in TiviMate/UHF, and gives exact 4K/FHD/HD bandwidth math. |
| `usa iptv player setup guide` / `iptv player setup guide` | `myiptvsubs.com/usa-iptv-player-setup-guide/`, `streamnow24.com`, `iptv-point.com`, `theiptvstore.net` | Reference homepage links to a broken `/iptv-player-setup-guide-for-2025/` slug, pushes a paid `14 Months + Hot Player Pro` upsell at the top, and blurs Xtream API, M3U URL, and MAC portal workflows across devices. | `/usa-iptv-player-setup-guide/` (1,433 words) fixes the broken internal link structure, separates Xtream Codes API vs M3U8 vs MAG MAC login formats upfront, provides numbered installation steps for Fire OS, Android/Google TV, Samsung Tizen, LG webOS, tvOS/iOS, Windows/macOS, and MAG/Formuler/Roku, and adds a 2-minute diagnostic section. |
| `iptv usa faqs` / `iptvus` (210) | `myiptvsubs.com/iptv-usa-faqs/`, `usaiptvv.com`, `iptvamerica.tv`, `iptvharbor.com` | Reference FAQ page contains spelling errors (`My IPTV Subsription : Beste IPTV in USA`), conflicting refund/trial claims, and lacks structured multi-device and bandwidth thresholds. | `/iptv-usa-faqs/` (804 words) organizes 11 direct Q&As into 3 clear clusters (USD Pricing & No-Card Trials, 1–5 Simultaneous Devices & Worldwide Access, Hardware/Speed/EPG) backed by matching `FAQPage` JSON-LD. |
| `iptv customer support` (50) | `myiptvsubs.com/contact-us/`, `iptvusapremium.com`, `iptv-point.com`, `greatiptv.io` | Reference contact page lists placeholder `mailto:contact@mysite.com`, `tel:123-456-7890`, and fake mailing/press departments that fail to help users resolve actual login issues. | `/contact-us/` (537 words) routes 100% of live support, trials, and orders to WhatsApp `+1 (209) 755-9199` with pre-filled intent links and a 3-point pre-support diagnostic checklist (device OS, login format, 5G cellular DNS test). |
| `what are iptv services` (170 — Week 2 Mirrored Post from `/what-is-iptv-usa/`) | `myiptvsubs.com/what-is-iptv-usa/`, `usaiptvv.com`, `doverunner.com`, `guruiptv.xyz` | Reference blog post (their sole WP post) cannibalizes the homepage's `iptv usa` commercial keyword and pads 4,500 words of repetitive sales copy without citing transport RFCs or statutory rules. | Listed in `BLOG-QUEUE.md` Part 2 for **Week 2** (`2027-01-02`, not published early at launch) re-angled to `what are iptv services` (< 20% n-gram overlap) covering multicast vs unicast OTT, MVPD vs vMVPD, and RFC 8216 HLS transport. |

---

## 3. N-Gram Text Overlap Audit vs Reference Website (Limit: Core < 30%)

Measured directly on rendered `<main>` body text in `dist/` against the full WordPress page bodies extracted from `myiptvsubs.com` (`ref_pages.json`):

| Copy Website Route | Matching Reference Page | 3-Gram Containment | 3-Gram Jaccard | 4-Gram Containment | Result |
|---|---|---:|---:|---:|---|
| `/` | `myiptvsubs.com/` (`home`) | **1.84%** | 0.77% | **0.60%** | PASS (< 30%) |
| `/usa-iptv-channels-list/` | `/usa-iptv-channels-list/` | **0.68%** | 0.39% | **0.19%** | PASS (< 30%) |
| `/usa-iptv-player-setup-guide/` | `/usa-iptv-player-setup-guide/` | **1.99%** | 0.66% | **0.57%** | PASS (< 30%) |
| `/iptv-usa-faqs/` | `/iptv-usa-faqs/` | **1.62%** | 0.54% | **0.37%** | PASS (< 30%) |
| `/about-us/` | `/about-us/` | **0.40%** | 0.14% | **0.20%** | PASS (< 30%) |
| `/contact-us/` | `/contact-us/` | **0.95%** | 0.36% | **0.19%** | PASS (< 30%) |
| `/refund-policy/` | `/refund-policy/` | **2.20%** | 0.86% | **0.50%** | PASS (< 30%) |
| `/terms-of-service/` | `/terms-of-service/` | **3.83%** | 1.47% | **1.54%** | PASS (< 30%) |
| `/privacy-policy/` | `/privacy-policy/` | **2.16%** | 1.03% | **0.98%** | PASS (< 30%) |

---

## 4. Complete Built Page Inventory (35 Static HTML Pages)

All titles are verified `50–60` characters, all meta descriptions `140–160` characters, all core/hub/policy pages `500+` words, and all 20 launch blog posts `800+` words (`899` to `1,309` words; zero short-post exceptions needed).

### 4A. Core, Legal, Utility & Category Hub Pages (15 Pages)

| Route | Target Keyword / Role | Title (Chars) | Meta Description (Chars) | Words | Schema `@graph` Types |
|---|---|---|---:|---:|---|
| `/` | `iptv subscription / iptv in usa / iptvusa / buy iptv usa` | USA IPTV Subscription & 4K Live TV Plans | My IPTV Subs (`55`) | `154` chars | `2635` | `FAQPage, Organization, Service, WebPage, WebSite` |
| `/usa-iptv-channels-list/` | `iptv for usa channels / usa iptv channels list` | USA IPTV Channels List: Live TV & 4K VOD | My IPTV Subs (`55`) | `152` chars | `1077` | `BreadcrumbList, FAQPage, Organization, WebPage, WebSite` |
| `/usa-iptv-player-setup-guide/` | `usa iptv player setup guide / iptv player setup` | USA IPTV Player Setup Guide for All TVs | My IPTV Subs (`54`) | `152` chars | `1439` | `BreadcrumbList, FAQPage, Organization, WebPage, WebSite` |
| `/iptv-usa-faqs/` | `iptv usa faqs / iptvus` | USA IPTV Subscription FAQs & Setup Help | My IPTV Subs (`54`) | `151` chars | `804` | `BreadcrumbList, FAQPage, Organization, WebPage, WebSite` |
| `/about-us/` | `my iptv subs / iptv subscribers in usa (Brand Entity)` | About My IPTV Subs | US Live TV & VOD Streaming Service (`55`) | `153` chars | `514` | `BreadcrumbList, Organization, WebPage, WebSite` |
| `/contact-us/` | `iptv customer support` | Contact My IPTV Subs | 24/7 WhatsApp Customer Support (`53`) | `156` chars | `537` | `BreadcrumbList, Organization, WebPage, WebSite` |
| `/refund-policy/` | `iptv refund policy (Legal)` | Subscription Refund Policy & Eligibility | My IPTV Subs (`55`) | `152` chars | `582` | `BreadcrumbList, Organization, WebPage, WebSite` |
| `/terms-of-service/` | `iptv terms of service (Legal)` | Terms of Service & Account Usage Rules | My IPTV Subs (`53`) | `154` chars | `588` | `BreadcrumbList, Organization, WebPage, WebSite` |
| `/privacy-policy/` | `iptv privacy policy (Legal)` | Customer Privacy Policy & Data Handling | My IPTV Subs (`54`) | `155` chars | `595` | `BreadcrumbList, Organization, WebPage, WebSite` |
| `/blog/` | `iptv streaming guides (Editorial Hub)` | IPTV Streaming Guides, App Tips & Reviews | My IPTV Subs (`56`) | `153` chars | `1486` | `BreadcrumbList, Organization, WebPage, WebSite` |
| `/404.html` | `N/A (noindex 404 utility)` | Page Not Found (404) - Browse USA Plans | My IPTV Subs (`54`) | `159` chars | `147` | `BreadcrumbList, Organization, WebPage, WebSite` |
| `/blog/category/buying-and-trials/` | Category Hub | IPTV Buying Guides, Trials & US Rules | My IPTV Subs (`52`) | `157` chars | `632` | `BreadcrumbList, Organization, WebPage, WebSite` |
| `/blog/category/devices-and-setup/` | Category Hub | IPTV Devices & Smart TV Setup Guides | My IPTV Subs (`51`) | `154` chars | `634` | `BreadcrumbList, Organization, WebPage, WebSite` |
| `/blog/category/players-and-apps/` | Category Hub | IPTV Players & App Guides: Smarters, EPG | My IPTV Subs (`55`) | `157` chars | `728` | `BreadcrumbList, Organization, WebPage, WebSite` |
| `/blog/category/streaming-tech/` | Category Hub | 4K IPTV Tech, 60fps Sports & APK Safety | My IPTV Subs (`54`) | `152` chars | `581` | `BreadcrumbList, Organization, WebPage, WebSite` |

### 4B. Week 1 Launch Blog Posts (20 Posts — Priorities 1 to 20 from `BLOG-QUEUE.md`)

| Route | Title (Chars) | Meta Desc (Chars) | Words | Citations | Schema `@graph` Types |
|---|---|---:|---:|---:|---|
| `/blog/4k-iptv-hevc-bitrate-requirements/` | 4K IPTV Requirements: HEVC Bitrates & Speed | My IPTV Subs (`58`) | `155` chars | `1074` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/60fps-live-sports-iptv-latency-guide/` | Live Sports on IPTV: 60fps & Latency Tips | My IPTV Subs (`56`) | `153` chars | `950` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/amazon-fire-tv-iptv-optimization/` | Amazon Fire TV & Firestick IPTV Setup Tips | My IPTV Subs (`57`) | `156` chars | `1101` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/android-iptv-apk-safety-play-protect/` | Android IPTV APK Safety & Play Protect Tips | My IPTV Subs (`58`) | `155` chars | `922` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/free-legal-fast-iptv-vs-paid/` | Free Legal IPTV & FAST Playlists vs Paid TV | My IPTV Subs (`58`) | `154` chars | `975` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/how-to-spot-fake-iptv-reviews/` | How to Read IPTV Reviews & Spot Fake Sites | My IPTV Subs (`57`) | `155` chars | `1091` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/how-to-test-iptv-free-trial/` | How to Test an IPTV Free Trial in the US | My IPTV Subs (`55`) | `157` chars | `994` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/how-to-vet-iptv-reddit-recommendations/` | IPTV Reddit Guide: How to Spot Shill Bots | My IPTV Subs (`56`) | `155` chars | `1075` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/iptv-equipment-home-hardware-guide/` | Home IPTV Equipment Guide: Boxes & Sticks | My IPTV Subs (`56`) | `154` chars | `1014` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/iptv-for-iphone-ipad-ios-players/` | IPTV for iPhone & iPad: Best iOS Players | My IPTV Subs (`55`) | `153` chars | `966` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/iptv-on-roku-workarounds/` | Roku Smarters Player & IPTV Workarounds | My IPTV Subs (`54`) | `154` chars | `1057` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/iptv-smarters-failed-to-authorize/` | Fix IPTV Smarters Failed to Authorize Fast | My IPTV Subs (`57`) | `154` chars | `1311` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/iptv-smarters-on-samsung-lg-smart-tv/` | IPTV Smarters on Samsung & LG Smart TVs | My IPTV Subs (`54`) | `155` chars | `1115` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/is-iptv-legal-in-usa/` | Is IPTV Legal in the US? Copyright & PLSA | My IPTV Subs (`56`) | `156` chars | `987` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/m3u8-playlist-vs-xtream-codes-api/` | M3U8 IPTV Playlists vs Xtream Codes API | My IPTV Subs (`54`) | `154` chars | `967` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/plex-vs-jellyfin-for-iptv/` | Plex vs Jellyfin for IPTV: M3U & Threadfin | My IPTV Subs (`57`) | `154` chars | `1043` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/smart-iptv-trial-mac-activation/` | Smart IPTV (SIPTV) 7-Day Trial & MAC Guide | My IPTV Subs (`57`) | `153` chars | `989` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/smarters-player-lite-vs-pro-pc/` | Smarters Player Lite vs Pro on PC & iOS | My IPTV Subs (`54`) | `153` chars | `1081` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/watching-indian-channels-on-us-iptv/` | Indian IPTV Channels in USA: 50Hz vs 60Hz | My IPTV Subs (`56`) | `155` chars | `1026` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |
| `/blog/xmltv-epg-sources-setup/` | XMLTV & iptv-org/epg Guide Setup Fixes | My IPTV Subs (`53`) | `155` chars | `900` | 4 verified (`200 OK`) | `BlogPosting, BreadcrumbList, FAQPage, Organization, WebSite` |

---

## 5. Lighthouse Mobile Scores, Responsive Layout & `curl` Checks (Sections 1, 8, 11)

Audited via headless Chrome Lighthouse (`npx lighthouse`, mobile throttling, categories: Performance, Accessibility, Best Practices, SEO) against `astro preview`:

| Audited URL | Performance | Accessibility | Best Practices | SEO | Mobile LCP | Mobile CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/` (Homepage) | **100** | **100** | **100** | **100** | `0.8 s` | `0.010` | `70 ms` |
| `/usa-iptv-channels-list/` | **100** | **100** | **100** | **100** | `0.8 s` | `0.000` | `20 ms` |
| `/usa-iptv-player-setup-guide/` | **100** | **100** | **100** | **100** | `0.8 s` | `0.010` | `30 ms` |
| `/blog/` (Blog Hub) | **100** | **100** | **100** | **100** | `0.9 s` | `0.000` | `30 ms` |
| `/blog/iptv-smarters-failed-to-authorize/` | **99** | **100** | **100** | **100** | `0.8 s` | `0.012` | `110 ms` |

### Responsive Viewport Overflow Audit (Chrome DevTools Protocol)
- `375x812` (Mobile): `innerWidth: 375`, `scrollWidth: 375` (zero horizontal overflow on `/` and `/blog/[slug]/`)
- `768x1024` (Tablet): `innerWidth: 768`, `scrollWidth: 768` (zero horizontal overflow)
- `1440x900` (Desktop): `innerWidth: 1440`, `scrollWidth: 1425` (zero horizontal overflow; single-row sticky navigation)

### `curl` Trailing-Slash & Technical Endpoint Verification
- `http://127.0.0.1:4322/` -> `200 OK` (`<link rel="canonical" href="https://myiptvsub.store/">`)
- `http://127.0.0.1:4322/usa-iptv-channels-list/` -> `200 OK`
- `http://127.0.0.1:4322/usa-iptv-player-setup-guide/` -> `200 OK`
- `http://127.0.0.1:4322/iptv-usa-faqs/` -> `200 OK`
- `http://127.0.0.1:4322/about-us/` -> `200 OK`
- `http://127.0.0.1:4322/contact-us/` -> `200 OK`
- `http://127.0.0.1:4322/refund-policy/` -> `200 OK`
- `http://127.0.0.1:4322/terms-of-service/` -> `200 OK`
- `http://127.0.0.1:4322/privacy-policy/` -> `200 OK`
- `http://127.0.0.1:4322/blog/` -> `200 OK`
- `http://127.0.0.1:4322/blog/category/players-and-apps/` -> `200 OK`
- `http://127.0.0.1:4322/blog/iptv-smarters-failed-to-authorize/` -> `200 OK`
- `http://127.0.0.1:4322/robots.txt` -> `200 OK` (explicit `Allow: /` for `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `CCBot`)
- `http://127.0.0.1:4322/sitemap.xml` -> `200 OK` (`34` trailing-slash canonical URLs; `404.html` excluded)
- `http://127.0.0.1:4322/llms.txt` -> `200 OK` (accurate brand facts, pricing tiers, core pages, category hubs, and all 20 launch articles)
- `http://127.0.0.1:4322/does-not-exist/` -> `404 Not Found` (serves custom `404.html`)

---

## 6. Section 10 — Pre-Launch & Go-Live Checklist

- [x] **Queue complete; mirrored posts listed, not published (0B, 0C):** Done. `BLOG-QUEUE.md` ranks the deduplicated 9-CSV pool by volume descending (20 Week 1 launch posts + 13 Week 3–4 queued backlog posts) and lists the reference site's single WP post (`what-is-iptv-usa` -> re-angled to `what are iptv services`) in Part 2 for Week 2 along with documented drops/merges for off-market Dutch/Canadian/Quebec and doorway pages.
- [x] **Gap notes (0D):** Done. Recorded live SERP leaders, reference flaws, and page-level differentiation in Section 2 above, incorporating `Keyword Gap "Missing".png`.
- [x] **Text overlap limits met:** Done. Every core and legal page tested at **0.40% to 3.83%** 3-gram containment (and **0.19% to 1.54%** 4-gram containment) against its matching reference page—well under the 30% ceiling.
- [x] **Technical rules, including curl checks (1):** Done. `<html lang="en-US">`, self-canonicals on all 35 pages, `trailingSlash: "always"`, all content in static server HTML (both Standard & Premium pricing matrices pre-rendered in DOM), `robots.txt` allowing all 6 AI crawlers, `sitemap.xml`, `llms.txt`, `404.html`, and `curl` 200/404 checks verified. *(Live DNS/TLS HTTPS binding on `https://myiptvsub.store/`, Google Search Console verification + sitemap submission, and GA4 `G-G4XXR8J6P1` live firing: **COMPLETED & VERIFIED LIVE** — see Section 7 below.)*
- [x] **Links, structure, no keyword overlap (2):** Done. Breadcrumbs on every page except `/`; 4 category hubs grouping all 20 posts with zero orphan pages; 2+ descriptive internal links on every core page; every post links to a relevant core page; zero duplicate target keywords across core, mirrored, and new posts.
- [x] **Titles, descriptions, H1s, word counts (3, 6C):** Done. Every page has a unique 51–58 char `<title>`, unique 151–159 char `<meta name="description">`, single distinct `<h1>`, 514–2,635 words on core/hub/policy pages, and 899–1,309 words on all 20 launch blog posts.
- [x] **Schema validates (5):** Done. Valid JSON-LD `@graph` on every page: `Organization` (`name: "My IPTV Subs"`, `areaServed: "United States"`, no invented `sameAs`), `WebSite` with `SearchAction`, `WebPage` with `dateModified` on non-posts, `BlogPosting` with `Organization` as both `author` and `publisher` on all 20 posts, `BreadcrumbList`, `FAQPage` strictly matching visible FAQs, and `Service`/`Offer` covering all 40 Section 7C plan offers.
- [x] **Takeaways and homepage section (6, 6E):** Done. Every page opens with a 1–2 sentence takeaway immediately below `<h1>`; brand facts match identically across Footer, About page, and schema; factual headings carry `id` anchors; Homepage includes the Section 6E AI-Citation section (`<dl>/<dt>/<dd>`, CSS classes only, zero inline styles, no "Verified" badge, no hardcoded year).
- [x] **Citations open and support the claims (6C):** Done. 4 authoritative citations per post (50 unique external URLs across IETF RFC 8216, ITU-T H.265, ITU-R BT.709/BT.2020, 17 U.S.C. § 501, 18 U.S.C. § 2319C / PLSA Pub. L. 116-260, 16 CFR Parts 425 & 465, Apple/Google/Amazon/Roku/Samsung/LG/Microsoft/Cloudflare/MDN/Plex/Jellyfin/Kodi/VideoLAN docs), all verified `HTTP 200 OK`.
- [x] **Every post passes 6G and 7D:** Done. Zero scaled device/year clones, zero fabricated personal tests/reviews/ratings/authors, zero banned stock AI words, zero `"not X, but Y"` contrasts, and restrained punctuation.
- [x] **Switcher, 5-device limit, every WhatsApp number and message (7C):** Done. Single `#pricing` section swaps Standard and Premium 1-device cards and 1-to-5 device tables in place; max 5 devices; all 42 unique WhatsApp links point to `https://wa.me/12097559199?text=...` with exact URL-encoded messages; zero `<form>`, zero `mailto:`, zero `tel:` links.
- [x] **Accessibility, speed, mobile at 375/768/1440px, no broken links or images:** Done. WCAG 4.5:1+ contrast (`100/100` Lighthouse Accessibility), `:focus-visible` keyboard rings, alt text, responsive 375px / 768px / 1440px verified via CDP (`scrollWidth <= innerWidth`) with zero broken internal links or images.
- [x] **Launch is the core pages plus up to 20 posts:** Done. Launch build contains the core/legal/hub structure plus exactly the top 20 Week 1 launch posts (`WEEKLY-ROUTINE.md` governs Week 2 mirrored post and Week 3+ batches).
- [x] **Go-live completed (`2026-12-26`):** Custom domain `https://myiptvsub.store/` live over enforced HTTPS, verified in Google Search Console (`sitemap.xml` accepted with `Success`, `34` pages discovered), and Google Analytics 4 (`G-G4XXR8J6P1`) verified firing `HTTP 204` `g/collect` beacons.

---

## 7. Live Production Deployment & Go-Live Verification (`2026-12-26`)

### 7A. Hosting, DNS & HTTPS Status
- **GitHub Repository:** `https://github.com/Citizen4004/myiptvsub-store` (`main` branch)
- **Provider Default URL:** `https://citizen4004.github.io/myiptvsub-store/` (redirects `301` to `https://myiptvsub.store/`)
- **Live Custom Domain URL:** `https://myiptvsub.store/` (`HTTP/2 200`, `https_enforced: true`, `www.myiptvsub.store` `301`-redirects to `https://myiptvsub.store/`, Let's Encrypt certificate approved through `2027-03-26`)
- **Live Root Technical Endpoints:**
  - `https://myiptvsub.store/sitemap.xml` -> `200 OK` (`34` canonical trailing-slash URLs)
  - `https://myiptvsub.store/robots.txt` -> `200 OK` (`Allow: /` + explicit allow rules for `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `CCBot`)
  - `https://myiptvsub.store/llms.txt` -> `200 OK`
  - `https://myiptvsub.store/BUILD-REPORT.md` & `https://myiptvsub.store/BLOG-QUEUE.md` -> `404 Not Found` (never published as web pages)
- **Live Internal Link Crawl:** Crawled all `34` live sitemap URLs (`35` unique internal URLs including logo/assets) -> **`0` broken internal links**.

### 7B. Google Search Console Status
- **Property:** `https://myiptvsub.store/` — **Ownership Verified** via both `<meta name="google-site-verification" content="clSLyC5n0d195DPp5dSPfOb-hxIZaoC2_zmZsRPqsYw" />` and `https://myiptvsub.store/google16085aeb7655fb2a.html`.
- **Sitemap Submission:** `/sitemap.xml` submitted on `2026-12-26` — **Status: `Success`**, **Discovered pages: `34`** (`0` errors).
- **Live URL Inspection & Indexing Requests:**
  - Live URL Test on `https://myiptvsub.store/` confirmed **`URL is available to Google`** / **`Page availability: Page can be indexed`** (superseding Google's Dec 11 historical snapshot of Hostinger's old `2.57.91.91` parked `robots.txt`).
  - Manual **Request Indexing** hit the Google account's daily Search Console quota (`Quota Exceeded: Sorry--we couldn't process this request because you've exceeded your daily quota. Please try submitting this again tomorrow.`). All `34` URLs are already queued for crawling via the accepted `/sitemap.xml` and remain listed in priority order (core pages `1–10`, launch posts `11–30`, category hubs `31–34`) for optional manual URL Inspection requests once the daily account quota resets.

### 7C. Google Analytics 4 (GA4) Status
- **Account:** `Myiptvsub` (`420988543`)
- **Property:** `My IPTV Subs (myiptvsub.store)` (`571662180`, US time zone, USD)
- **Web Data Stream:** `My IPTV Subs - myiptvsub.store` (Stream ID `16630777615`, URL `https://myiptvsub.store`)
- **Measurement ID:** `G-G4XXR8J6P1`
- **Live Beacon Verification on `https://myiptvsub.store/`:**
  - `https://www.googletagmanager.com/gtag/js?id=G-G4XXR8J6P1` -> `HTTP 200`
  - `https://www.google-analytics.com/g/collect?v=2&tid=G-G4XXR8J6P1...` -> `HTTP 204` (verified firing on live page load)

### 7D. Live Custom Domain Lighthouse Mobile Scores (With GA4 `G-G4XXR8J6P1` Active)

| Live Custom Domain URL | Performance | Accessibility | Best Practices | SEO | Mobile LCP | Mobile CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| `https://myiptvsub.store/` | **96** | **100** | **100** | **100** | `1.2 s` | `0.000` | `220 ms` |
| `https://myiptvsub.store/blog/iptv-smarters-failed-to-authorize/` | **99** | **100** | **100** | **100** | `1.0 s` | `0.000` | `120 ms` |

### 7E. Outstanding Items
- **Optional Post-Quota Manual Indexing Requests:** While all `34` pages are already discovered and queued via `/sitemap.xml` (`Status: Success`), manual URL Inspection -> *Request Indexing* can be submitted in batches (~10–12 URLs/day starting with core pages `/` through `/privacy-policy/`) after Google Search Console's daily account quota resets tomorrow.
- **Week 2+ Editorial Cadence:** Follow `WEEKLY-ROUTINE.md` and `BLOG-QUEUE.md` starting `2027-01-02` (Week 2 mirrored post `/blog/what-are-iptv-services-explained/`, followed by up to 7 queued posts per week in Week 3+).

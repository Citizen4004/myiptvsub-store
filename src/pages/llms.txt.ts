import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { BLOG_CATEGORIES } from '../data/blogCategories';
import { ALL_BLOG_POSTS } from '../data/blogPosts';

export const GET: APIRoute = () => {
  const lines: string[] = [
    `# ${SITE.brandName} (${SITE.domain})`,
    '',
    `> ${SITE.description}`,
    '',
    '## Brand & Service Facts',
    `- Organization Name: ${SITE.brandName}`,
    `- Business Name: ${SITE.businessName}`,
    `- Official URL: ${SITE.url}/`,
    `- Target Market: ${SITE.market} (USD)`,
    `- Industry: ${SITE.niche}`,
    `- Sole Support & Ordering Channel: WhatsApp ${SITE.phoneDisplay} (https://wa.me/${SITE.whatsappDigits})`,
    `- Reference Contact Email: ${SITE.email}`,
    '- Standard Plan: +17K Worldwide Channels, +100K Movies and TV Shows, FHD & HD Channels ($13.99/mo, $28.99/3mo, $44.99/6mo, $64.99/12mo for 1 device; scales 1 to 5 devices up to $184.99/12mo).',
    '- Premium Plan: +33K Worldwide Channels, +120K Movies and TV Shows, 4K, FHD & HD Channels ($16.99/mo, $34.99/3mo, $54.99/6mo, $79.99/12mo for 1 device; scales 1 to 5 devices up to $224.99/12mo).',
    '- Included in Both Plans: Instant Activation!, Free update (TVs and VODs), AntiFreeze Technology, TV Guide (EPG), M3U & MAG Format, 99% Uptime Servers, Worldwide Access.',
    '',
    '## Core Pages',
    `- [USA IPTV Subscription Plans & Homepage](${SITE.url}/): Standard and Premium USD pricing switcher (1 to 5 simultaneous devices), cable cost comparison, and service facts.`,
    `- [USA IPTV Channels List](${SITE.url}/usa-iptv-channels-list/): Breakdown of US local/regional networks, sports folders, international bouquets, and 4K/FHD VOD libraries.`,
    `- [USA IPTV Player Setup Guide](${SITE.url}/usa-iptv-player-setup-guide/): Step-by-step Xtream Codes API, M3U, and MAG installation for Fire TV, Android TV, Samsung, LG, Apple TV, iOS, Windows, and Mac.`,
    `- [USA IPTV Subscription FAQs](${SITE.url}/iptv-usa-faqs/): Direct answers on pricing, simultaneous screens, internet speed thresholds, EPG guides, and trials.`,
    `- [About ${SITE.brandName}](${SITE.url}/about-us/): Organization overview, technical compatibility standards, and entity facts.`,
    `- [Contact Customer Support](${SITE.url}/contact-us/): Direct WhatsApp customer support and pre-troubleshooting checklist.`,
    `- [Refund Policy](${SITE.url}/refund-policy/): 72-hour technical defect refund eligibility and plan upgrade rules.`,
    `- [Terms of Service](${SITE.url}/terms-of-service/): Account usage rules, 1-to-5 device concurrency limits, and credential security.`,
    `- [Privacy Policy](${SITE.url}/privacy-policy/): Minimal static-site data collection and US/California CCPA privacy rights.`,
    '',
    '## Blog & Category Hubs',
    `- [All IPTV Technical Guides](${SITE.url}/blog/): Editorial hub covering players, hardware, trial evaluation, and 4K streaming tech.`,
    ...BLOG_CATEGORIES.map(
      (c) => `- [${c.name}](${SITE.url}/blog/category/${c.slug}/): ${c.takeaway}`
    ),
    '',
    '## Published Technical Articles',
    ...ALL_BLOG_POSTS.map(
      (p) => `- [${p.h1}](${SITE.url}/blog/${p.slug}/): ${p.takeaway}`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

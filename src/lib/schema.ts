import { SITE, getPlanWhatsAppUrl } from '../data/site';
import {
  PRICING_MATRIX,
  DEVICE_COUNTS,
  DURATION_CARDS,
  SHARED_FEATURES,
  TIER_SPECIFIC_FEATURES,
  type PlanTier,
} from '../data/pricing';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.brandName,
    url: `${SITE.url}/`,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE.url}/#logo`,
      url: `${SITE.url}${SITE.logoPath}`,
      contentUrl: `${SITE.url}${SITE.logoPath}`,
      caption: SITE.brandName,
    },
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phoneDisplay,
    areaServed: {
      '@type': 'Country',
      name: SITE.market,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: SITE.phoneDisplay,
        email: SITE.email,
        url: `https://wa.me/${SITE.whatsappDigits}`,
        areaServed: 'US',
        availableLanguage: ['en-US'],
      },
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: `${SITE.url}/`,
    name: SITE.brandName,
    inLanguage: SITE.lang,
    publisher: { '@id': `${SITE.url}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/blog/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildWebPageSchema(opts: {
  path: string;
  title: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const fullUrl = `${SITE.url}${opts.path}`;
  return {
    '@type': 'WebPage',
    '@id': `${fullUrl}#webpage`,
    url: fullUrl,
    name: opts.title,
    description: opts.description,
    inLanguage: SITE.lang,
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#organization` },
    publisher: { '@id': `${SITE.url}/#organization` },
    datePublished: opts.datePublished ?? SITE.datePublished,
    dateModified: opts.dateModified ?? SITE.dateModified,
  };
}

export function buildBreadcrumbSchema(path: string, items: BreadcrumbItem[]) {
  const fullUrl = `${SITE.url}${path}`;
  return {
    '@type': 'BreadcrumbList',
    '@id': `${fullUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}

export function buildFAQSchema(path: string, faqs: FAQItem[]) {
  const fullUrl = `${SITE.url}${path}`;
  return {
    '@type': 'FAQPage',
    '@id': `${fullUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function buildPricingServicesSchema() {
  const tiers: PlanTier[] = ['Standard', 'Premium'];
  return tiers.map((tier) => {
    const offers: Record<string, unknown>[] = [];
    for (const card of DURATION_CARDS) {
      for (const devices of DEVICE_COUNTS) {
        const price = PRICING_MATRIX[tier][card.duration][devices];
        const unitLabel = devices === 1 ? '1 Device' : `${devices} Devices`;
        offers.push({
          '@type': 'Offer',
          name: `${SITE.brandName} ${tier} Plan — ${card.duration} (${unitLabel})`,
          price: price.toFixed(2),
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          areaServed: { '@type': 'Country', name: SITE.market },
          seller: { '@id': `${SITE.url}/#organization` },
          url: getPlanWhatsAppUrl(card.duration, tier, devices),
        });
      }
    }
    return {
      '@type': 'Service',
      '@id': `${SITE.url}/#service-${tier.toLowerCase()}`,
      name: `${SITE.brandName} ${tier} IPTV Subscription`,
      serviceType: 'IPTV Streaming Subscription',
      provider: { '@id': `${SITE.url}/#organization` },
      areaServed: { '@type': 'Country', name: SITE.market },
      description: `${tier} IPTV plan including ${[
        ...TIER_SPECIFIC_FEATURES[tier],
        ...SHARED_FEATURES,
      ].join(', ')} across 1 to 5 simultaneous devices.`,
      offers,
    };
  });
}

export function buildBlogPostingSchema(opts: {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  categoryName: string;
  wordCount: number;
  citations: { title: string; url: string }[];
}) {
  const fullUrl = `${SITE.url}/blog/${opts.slug}/`;
  return {
    '@type': 'BlogPosting',
    '@id': `${fullUrl}#blogposting`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': fullUrl,
    },
    headline: opts.title,
    description: opts.description,
    url: fullUrl,
    inLanguage: SITE.lang,
    articleSection: opts.categoryName,
    wordCount: opts.wordCount,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    // Always Organization, NEVER a Person (Sections 0 & 5)
    author: {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.brandName,
      url: `${SITE.url}/`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.brandName,
      logo: { '@id': `${SITE.url}/#logo` },
    },
    citation: opts.citations.map((c) => ({
      '@type': 'CreativeWork',
      name: c.title,
      url: c.url,
    })),
  };
}

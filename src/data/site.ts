// Central site & brand configuration — kept 100% identical across Header, Footer, About page, and JSON-LD Schema (Sections 0, 5, 6, 7C)

export const SITE = {
  businessName: 'My IPV Subs',
  brandName: 'My IPTV Subs',
  domain: 'myiptvsub.store',
  url: 'https://myiptvsub.store',
  lang: 'en-US',
  locale: 'en_US',
  market: 'United States',
  marketCode: 'US',
  niche: 'IPTV - Streaming',
  email: 'contact@myiptvsub.store', // Plain text & schema only — NEVER rendered as a mailto: link (Section 7C)
  phoneDisplay: '+1 (209) 755-9199',
  whatsappDigits: '12097559199',
  datePublished: '2026-12-26',
  dateModified: '2026-12-26',
  logoPath: '/images/logo.webp',
  faviconPath: '/images/favicon.webp',
  description:
    'My IPTV Subs is a US-focused IPTV streaming subscription provider delivering live television channels, electronic program guides (EPG), and on-demand movies and series in 4K, FHD, and HD across 1 to 5 simultaneous devices.',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function getPlanWhatsAppUrl(
  durationLabel: string,
  planName: 'Standard' | 'Premium',
  devices: number
): string {
  const unit = devices === 1 ? 'Device' : 'Devices';
  const msg = `Hello ${SITE.brandName} 👋\nI would like to subscribe to your ${durationLabel} ${planName} plan (${devices} ${unit}).`;
  return buildWhatsAppUrl(msg);
}

export function getTrialWhatsAppUrl(): string {
  return buildWhatsAppUrl(`Hello ${SITE.brandName} 👋\nI would like to get a free trial!`);
}

export function getGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    `Hello ${SITE.brandName} 👋\nI would like to know more about your service.`
  );
}

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Channels List', href: '/usa-iptv-channels-list/' },
  { label: 'Setup Guide', href: '/usa-iptv-player-setup-guide/' },
  { label: 'FAQs', href: '/iptv-usa-faqs/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'About Us', href: '/about-us/' },
  { label: 'Contact Us', href: '/contact-us/' },
] as const;

export const LEGAL_LINKS = [
  { label: 'Refund Policy', href: '/refund-policy/' },
  { label: 'Terms of Service', href: '/terms-of-service/' },
  { label: 'Privacy Policy', href: '/privacy-policy/' },
] as const;

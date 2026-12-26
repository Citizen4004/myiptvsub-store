// Fixed Section 7C Pricing & Feature Configuration — never modified or mixed

export type PlanTier = 'Standard' | 'Premium';
export type DeviceCount = 1 | 2 | 3 | 4 | 5;

export interface DurationCardConfig {
  duration: '1 Month' | '3 Months' | '6 Months' | '12 Months';
  months: number;
  standardPerMonth: string | null;
  premiumPerMonth: string | null;
  badge: string;
  highlightBadge?: string;
  featured?: boolean;
}

export const SHARED_FEATURES = [
  'Instant Activation!',
  'Free update (TVs and VODs)',
  'AntiFreeze Technology',
  'TV Guide (EPG)',
  'M3U & MAG Format',
  '99% Uptime Servers',
  'Worldwide Access',
] as const;

export const TIER_SPECIFIC_FEATURES: Record<PlanTier, readonly string[]> = {
  Standard: [
    '+17K Worldwide Channels',
    '+100K Movies and TV Shows',
    'FHD & HD Channels',
  ],
  Premium: [
    '+33K Worldwide Channels',
    '+120K Movies and TV Shows',
    '4K, FHD & HD Channels',
  ],
};

export const DURATION_CARDS: readonly DurationCardConfig[] = [
  {
    duration: '1 Month',
    months: 1,
    standardPerMonth: null,
    premiumPerMonth: null,
    badge: 'Starting from',
  },
  {
    duration: '3 Months',
    months: 3,
    standardPerMonth: '$9.66/mo',
    premiumPerMonth: '$11.66/mo',
    badge: 'SAVE 25%',
  },
  {
    duration: '6 Months',
    months: 6,
    standardPerMonth: '$7.50/mo',
    premiumPerMonth: '$9.17/mo',
    badge: 'SAVE 45%',
  },
  {
    duration: '12 Months',
    months: 12,
    standardPerMonth: '$5.42/mo',
    premiumPerMonth: '$6.67/mo',
    badge: 'SAVE 60%',
    highlightBadge: 'BEST VALUE',
    featured: true,
  },
];

export const PRICING_MATRIX: Record<
  PlanTier,
  Record<'1 Month' | '3 Months' | '6 Months' | '12 Months', Record<DeviceCount, number>>
> = {
  Standard: {
    '1 Month': { 1: 13.99, 2: 24.99, 3: 33.99, 4: 41.99, 5: 53.99 },
    '3 Months': { 1: 28.99, 2: 48.99, 3: 63.99, 4: 78.99, 5: 96.99 },
    '6 Months': { 1: 44.99, 2: 74.99, 3: 94.99, 4: 119.99, 5: 134.99 },
    '12 Months': { 1: 64.99, 2: 94.99, 3: 124.99, 4: 159.99, 5: 184.99 },
  },
  Premium: {
    '1 Month': { 1: 16.99, 2: 27.99, 3: 36.99, 4: 44.99, 5: 56.99 },
    '3 Months': { 1: 34.99, 2: 54.99, 3: 69.99, 4: 84.99, 5: 102.99 },
    '6 Months': { 1: 54.99, 2: 84.99, 3: 109.99, 4: 129.99, 5: 154.99 },
    '12 Months': { 1: 79.99, 2: 129.99, 3: 159.99, 4: 189.99, 5: 224.99 },
  },
};

export const DEVICE_COUNTS: readonly DeviceCount[] = [1, 2, 3, 4, 5];

export function formatUSD(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

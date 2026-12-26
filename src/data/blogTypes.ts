import type { FAQItem } from '../lib/schema';

export interface BlogCitation {
  title: string;
  publisher: string;
  url: string;
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[]; // HTML strings (verified links, code spans, no banned AI phrasing)
  listItems?: string[]; // HTML strings
  orderedList?: boolean;
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface BlogPost {
  priority: number;
  slug: string;
  primaryKeyword: string;
  volume: number;
  categorySlug: 'players-and-apps' | 'devices-and-setup' | 'buying-and-trials' | 'streaming-tech';
  title: string; // Strictly 50-60 chars
  metaDescription: string; // Strictly 140-160 chars
  h1: string; // Shares topic without copying title
  takeaway: string; // 1-2 sentences right after H1
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  sections: BlogSection[];
  faqs: FAQItem[];
  citations: BlogCitation[]; // 3-4 working, credible external sources
  coreCta: {
    heading: string;
    body: string;
    linkLabel: string;
    linkHref: string;
  };
}

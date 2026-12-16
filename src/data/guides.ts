import type { Locale } from '../i18n/config';
import { guidesEn } from './guides-en';
import { guidesEs } from './guides-es';

export interface GuideTable {
  headers: string[];
  rows: string[][];
  note?: string;
}

export interface GuideCallout {
  title: string;
  text: string;
}

export interface GuidePerspective {
  title: string;
  text: string;
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: GuideTable;
  callout?: GuideCallout;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingTime: string;
  published: string;
  updated: string;
  image: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  perspectives?: GuidePerspective[];
  faqs: GuideFaq[];
  sourceIds: string[];
  relatedLocations: string[];
  relatedCategories: string[];
  relatedGuideSlugs: string[];
}

export const guidesByLocale: Record<Locale, Guide[]> = {
  en: guidesEn,
  es: guidesEs,
};

export function getGuides(locale: Locale): Guide[] {
  return guidesByLocale[locale];
}

export function getGuideBySlug(slug: string, locale: Locale): Guide | undefined {
  return guidesByLocale[locale].find((guide) => guide.slug === slug);
}

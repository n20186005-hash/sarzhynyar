import data from '@/data/nearby.json';
import { categories } from '@/data/nearby-ui';
import { routing, type Locale } from '@/i18n/routing';
import { SITE } from './site';

type Attraction = {
  slug: string;
  kind: keyof typeof categories;
  address: string;
  source: string;
  photoSource: string;
  official?: string;
  copy: Record<Locale, { name: string; description: string }>;
};

export const nearbyAttractions = data as Attraction[];
export const attractionPath = (locale: Locale, slug: string) => `/${locale}/parks/${slug}/`;
export const attractionUrl = (locale: Locale, slug: string) => `${SITE.url}${attractionPath(locale, slug)}`;

export function attractionLanguages(slug: string) {
  return {
    ...Object.fromEntries(routing.locales.map(locale => [locale, attractionUrl(locale, slug)])),
    'x-default': attractionUrl(routing.defaultLocale, slug),
  };
}

export function attractionMap(place: Attraction) {
  const location = place.slug === 'feldman-ecopark' ? 'Лісне, Харківська область' : 'Харків';
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.copy.uk.name}, ${place.address}, ${location}, Україна`)}`;
}

export const attractionImage = (slug: string) => `/images/nearby/${slug}.webp`;

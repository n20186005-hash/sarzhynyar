import data from '@/data/nearby.json';
import { categories } from '@/data/nearby-ui';
import { routing, type Locale } from '@/i18n/routing';
import { SITE } from './site';

export type AttractionKind = keyof typeof categories;

type Attraction = {
  slug: string;
  kind: AttractionKind;
  address: string;
  source: string;
  photoSource: string;
  additionalPhoto?: { path: string; source: string };
  official?: string;
  geo?: { latitude: number; longitude: number };
  copy: Record<Locale, { name: string; description: string; history: string; look: string }>;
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

function mapDestination(place: Attraction) {
  const location = place.slug === 'feldman-ecopark' ? 'Лісне, Харківська область' : 'Харків';
  return encodeURIComponent([place.copy.uk.name, place.address, location, 'Україна'].join(', '));
}

export function attractionMap(place: Attraction) {
  return 'https://www.google.com/maps/search/?api=1&query=' + mapDestination(place);
}

export function attractionDirections(place: Attraction, walking = false) {
  return 'https://www.google.com/maps/dir/?api=1&destination=' + mapDestination(place) + (walking ? '&travelmode=walking' : '');
}

export const attractionImage = (slug: string) => `/images/nearby/${slug}.webp`;

import { editorialUi } from '@/data/nearby-editorial';
import type { Locale } from '@/i18n/routing';
import { attractionPath, nearbyAttractions } from '@/lib/nearby';

const featured = [
  'karazin-botanical-garden', 'central-park', 'lisopark',
  'shevchenko-garden', 'derzhprom', 'freedom-square',
];

export default function NearbySection({ locale }: { locale: Locale }) {
  const labels = editorialUi[locale];
  const places = featured.flatMap(slug => nearbyAttractions.filter(place => place.slug === slug));

  return (
    <section id="nearby" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-6">{labels.title}</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {places.map(place => (
            <li key={place.slug} className="rounded-xl p-6" style={{ background: 'var(--card-bg)', boxShadow: 'var(--card-shadow)' }}>
              <h3 className="font-display text-xl font-semibold mb-2">
                <a className="underline" href={attractionPath(locale, place.slug)}>{place.copy[locale].name}</a>
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{place.copy[locale].description}</p>
            </li>
          ))}
        </ul>
        <a href={'/' + locale + '/parks/'} className="inline-block mt-6 underline font-semibold">{labels.all}</a>
      </div>
    </section>
  );
}

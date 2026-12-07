import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { guideExtras, neighbourhood, operators, transitLandmarks } from '@/data/nearby-context';
import { practicalGuide, visitorLabels, visitorPlanning } from '@/data/visitor-guide';
import { editorialUi } from '@/data/nearby-editorial';
import { categoryText, nearbyUi } from '@/data/nearby-ui';
import { routing, type Locale } from '@/i18n/routing';
import { SITE } from '@/lib/site';
import {
  attractionDirections, attractionImage, attractionLanguages, attractionMap, attractionPath, attractionUrl, nearbyAttractions,
} from '@/lib/nearby';

type PageProps = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return nearbyAttractions.map(({ slug }) => ({ slug }));
}

async function resolveAttraction(params: PageProps['params']) {
  const { locale, slug } = await params;
  const place = nearbyAttractions.find(candidate => candidate.slug === slug);
  if (!place || !routing.locales.includes(locale)) notFound();
  return { locale, place };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, place } = await resolveAttraction(params);
  const { name, description } = place.copy[locale];
  const url = attractionUrl(locale, place.slug);
  const image = SITE.url + attractionImage(place.slug);
  return {
    title: name,
    description,
    alternates: { canonical: url, languages: attractionLanguages(place.slug) },
    openGraph: { title: name, description, url, images: [{ url: image, alt: name }] },
  };
}

export default async function AttractionPage({ params }: PageProps) {
  const { locale, place } = await resolveAttraction(params);
  setRequestLocale(locale);
  const ui = nearbyUi[locale];
  const copy = place.copy[locale];
  const type = categoryText(place.kind, locale);
  const map = attractionMap(place);
  const edit = editorialUi[locale];
  const infoType = { park: 'public', square: 'public', worship: 'worship', museum: 'venue', venue: 'venue', monument: 'building', memorial: 'memorial' } as const;
  const management = edit[infoType[place.kind]];
  const img = attractionImage(place.slug);
  const url = attractionUrl(locale, place.slug);
  const directory = `/${locale}/parks/`;
  const extra = guideExtras[locale];
  const neighbours = neighbourhood(place.slug);
  const related = [...nearbyAttractions]
    .filter(other => other.slug !== place.slug && (neighbours.includes(other.slug) || other.kind === place.kind))
    .sort((first, second) => Number(neighbours.includes(second.slug)) - Number(neighbours.includes(first.slug)))
    .slice(0, 3);
  const operator = operators[place.slug]?.[locale];
  const transit = transitLandmarks[place.slug];
  const labels = visitorLabels[locale];
  const practical = practicalGuide(place.slug);
  const exteriorOnly = ['sumtsov-historical-museum', 'kharkiv-planetarium'].includes(place.slug);
  const plan = visitorPlanning(exteriorOnly ? 'monument' : place.kind, locale);
  const access = practical.access?.copy[locale];
  const hours = access?.hours ?? type.access;
  const tickets = access?.tickets ?? type.ticket;
  const accessSource = practical.access?.source ?? place.official;
  const walkNext = related.find(other => neighbours.includes(other.slug));
  const area = place.slug === 'feldman-ecopark' ? labels.lisne : labels.district;
  const structured = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${url}#place`,
    url,
    name: copy.name,
    alternateName: place.copy.uk.name,
    description: copy.description,
    image: [SITE.url + img, ...(place.additionalPhoto ? [SITE.url + place.additionalPhoto.path] : [])],
    address: {
      '@type': 'PostalAddress',
      streetAddress: place.address,
      addressLocality: place.slug === 'feldman-ecopark' ? 'Лісне' : 'Харків',
      addressCountry: 'UA',
    },
    ...(place.geo && { geo: { '@type': 'GeoCoordinates', ...place.geo } }),
    hasMap: map,
  };

  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-32 pb-20">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }} />
        <nav aria-label={ui.directory} className="mb-8 text-sm">
          <a className="underline" href={directory}>{ui.directory}</a>
        </nav>
        <p className="font-semibold text-sm mb-2" style={{ color: 'var(--accent)' }}>{type.name}</p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl mb-4">{copy.name}</h1>
        <p className="text-lg leading-relaxed mb-4">{copy.description}</p>
        <p className="mb-4 text-sm"><strong>{ui.hours}</strong> · {hours}</p>
        <div className="flex flex-wrap gap-4 mb-6 text-sm">
          <a href={map} className="underline">{ui.map} · {copy.name}</a>
          <a href={attractionDirections(place)} className="underline">{edit.directions}</a>
          <a href={map} className="underline">{labels.ratings}</a>
          <a href="#visitor-reviews" className="underline">{ui.reviews}</a>
        </div>
        <figure className="mb-10">
          {/* A local, pre-sized WebP keeps the static export independent of a remote image loader. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt={copy.name} className="aspect-video w-full rounded-xl object-cover" fetchPriority="high" />
          <figcaption className="mt-2 text-sm">
            {copy.name} · <a href={place.photoSource} className="underline">{ui.photoSource}</a>
          </figcaption>
        </figure>
        <div className="space-y-8 leading-relaxed">
          <section id="explore">
            <h2 className="font-display text-2xl font-semibold mb-3">{labels.explore} · {copy.name}</h2>
            <p>{copy.history}</p>
          </section>
          <section id="visit-tips">
            <h2 className="font-display text-2xl font-semibold mb-3">{edit.tips}</h2>
            <p>{plan.tip}</p>
            <p className="mt-2"><strong>{labels.duration}</strong> · {plan.duration}</p>
          </section>
          <section id="highlights">
            <h2 className="font-display text-2xl font-semibold mb-3">{labels.highlights}</h2>
            <p>{copy.description}</p>
          </section>
          <section id="about" className="rounded-xl border-l-4 p-6" style={{ background: 'var(--card-bg)', borderColor: 'var(--accent)' }}>
            <h2 className="font-display text-2xl font-semibold mb-3">{ui.about} · {copy.name}</h2>
            <p className="mb-3">
              {operator ? <><strong>{edit.managed}</strong> · {operator}</> : management}
              {place.official && <> · <a href={place.official} className="underline">{ui.sources}</a></>}
            </p>
          </section>
          <section className="rounded-xl border p-6" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
            <h2 className="font-display text-2xl font-semibold mb-4">{ui.info}</h2>
            <dl className="grid gap-y-4 gap-x-5 sm:grid-cols-[auto_1fr]">
              <dt className="font-semibold">{labels.name}</dt><dd lang="uk">{place.copy.uk.name}</dd>
              <dt className="font-semibold">{labels.kind}</dt><dd>{type.name}</dd>
              <dt className="font-semibold">{labels.locality}</dt><dd>{area}</dd>
              <dt className="font-semibold">{ui.address}</dt><dd lang="uk">{place.address}</dd>
              <dt className="font-semibold">{labels.duration}</dt><dd>{plan.duration}</dd>
              <dt className="font-semibold">{labels.management}</dt><dd>{operator ?? management}</dd>
            </dl>
          </section>
          <section id="hours">
            <h2 className="font-display text-2xl font-semibold mb-3">{ui.hours}</h2>
            <p>{hours}</p>
            {accessSource && <a className="underline" href={accessSource}>{labels.schedule}</a>}
          </section>
          <section id="admission">
            <h2 className="font-display text-2xl font-semibold mb-3">{ui.tickets}</h2>
            <p>{tickets}</p>
            {practical.access && <a className="underline" href={practical.access.source}>{labels.tickets}</a>}
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{ui.transit}</h2>
            <p>{type.transit}</p>
            {transit && <p className="mt-2"><strong>{extra.context}</strong> · <span lang="uk">{transit}</span></p>}
            <div className="flex flex-wrap gap-4 mt-2">
              <a href={attractionDirections(place)} className="underline">{edit.directions}</a>
              <a href={attractionDirections(place, true)} className="underline">{edit.walk}</a>
            </div>
          </section>
          <section id="discover">
            <h2 className="font-display text-2xl font-semibold mb-3">{labels.discover}</h2>
            <h3 className="font-display text-lg font-semibold mb-1">{labels.focus}</h3>
            <p>{copy.look}</p>
          </section>
          <section id="walking-route">
            <h2 className="font-display text-2xl font-semibold mb-3">{ui.route}</h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li>{ui.start} <span lang="uk">{place.address}</span></li>
              <li>{practical.faq[locale].answer}</li>
              <li>{walkNext ? <>{labels.next} · <a href={attractionPath(locale, walkNext.slug)} className="underline">{walkNext.copy[locale].name}</a></> : plan.tip}</li>
            </ol>
          </section>
          <section id="visitor-notes">
            <h2 className="font-display text-2xl font-semibold mb-3">{labels.notices}</h2>
            <p>{plan.notice}</p>
            <p className="mt-2">{ui.safety} <a href={SITE.kharkivOdaUrl} className="underline">{ui.advisory}</a></p>
          </section>
          <section id="photo-spots">
            <h2 className="font-display text-2xl font-semibold mb-3">{ui.photos}</h2>
            <p>{type.photo}</p>
            {place.additionalPhoto && (
              <figure className="mt-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={place.additionalPhoto.path} alt={copy.name} loading="lazy" className="rounded-xl max-h-[32rem] w-auto max-w-full" />
                <figcaption className="mt-2 text-sm">
                  {copy.name}{place.slug === 'kharkiv-zoo' && <> · {edit.archive}</>} · <a className="underline" href={place.additionalPhoto.source}>{ui.photoSource}</a>
                </figcaption>
              </figure>
            )}

          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{extra.lodging}</h2>
            <p>{neighbours.length && ['square', 'worship', 'venue', 'monument', 'museum'].includes(place.kind) ? extra.centre : extra.other}</p>
          </section>
          <section id="visitor-reviews" className="scroll-mt-28">
            <h2 className="font-display text-2xl font-semibold mb-3">{ui.reviews}</h2>
            <a href={map} className="underline">{ui.readReviews}</a>
          </section>
          <section id="directions">
            <h2 className="font-display text-2xl font-semibold mb-3">{labels.transport}</h2>
            <p><strong>{ui.address}</strong> · <span lang="uk">{place.address}</span></p>
            <div className="flex flex-wrap gap-4 mt-2">
              <a href={map} className="underline">{ui.map} · {copy.name}</a>
              <a href={attractionDirections(place, true)} className="underline">{edit.walk}</a>
            </div>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{ui.faq}</h2>
            <dl className="space-y-1">
              <dt className="font-semibold">{ui.mapQuestion}</dt><dd lang="uk">{place.copy.uk.name}, {place.address}</dd>
              <dt className="font-semibold pt-2">{ui.accessQuestion}</dt><dd>{hours}</dd>
              <dt className="font-semibold pt-2">{ui.feeQuestion}</dt><dd>{tickets}</dd>
              <dt className="font-semibold pt-2">{practical.faq[locale].question}</dt><dd>{practical.faq[locale].answer}</dd>
              <dt className="font-semibold pt-2">{labels.booking}</dt><dd>{plan.tip}</dd>
              <dt className="font-semibold pt-2">{edit.photography}</dt><dd>{copy.look}</dd>
              {neighbours.length > 0 && <>
                <dt className="font-semibold pt-2">{extra.combine}</dt>
                <dd>{related.filter(other => neighbours.includes(other.slug)).map(other => (
                  <a key={other.slug} className="underline mr-4" href={attractionPath(locale, other.slug)}>{other.copy[locale].name}</a>
                ))}</dd>
              </>}
            </dl>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{ui.related}</h2>
            <ul className="list-disc pl-6 space-y-2">
              {related.map(other => <li key={other.slug}><a className="underline" href={attractionPath(locale, other.slug)}>{other.copy[locale].name}</a></li>)}
              <li><a className="underline" href={directory}>{ui.directory}</a></li>
            </ul>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{ui.sources}</h2>
            <a href={place.source} className="underline">{copy.name}</a>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

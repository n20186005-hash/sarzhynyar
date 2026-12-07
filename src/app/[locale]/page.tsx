import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildAttractionJsonLd } from '@/lib/site';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BreadcrumbBar from '@/components/BreadcrumbBar';
import SafetySection from '@/components/SafetySection';
import Intro from '@/components/Intro';
import HistorySection from '@/components/HistorySection';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import SeasonsSection from '@/components/SeasonsSection';
import WeatherSection from '@/components/WeatherSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import RouteSection from '@/components/RouteSection';
import VisitRoutesSection from '@/components/VisitRoutesSection';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import ResponsibilitySection from '@/components/ResponsibilitySection';
import MapEmbed from '@/components/MapEmbed';
import FaqSection from '@/components/FaqSection';
import SourcesSection from '@/components/SourcesSection';
import Footer from '@/components/Footer';
import NearbySection from '@/components/NearbySection';
import type { Locale } from '@/i18n/routing';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'meta' });
  const structured = buildAttractionJsonLd(t('description'));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }} />
      <Header />
      <main>
        <Hero />
        <BreadcrumbBar />
        <SafetySection />
        <Intro />
        <HistorySection />
        <BasicInfo />
        <HoursSection />
        <SeasonsSection />
        <WeatherSection />
        <FacilitiesSection />
        <TicketsSection />
        <TransportSection />
        <RouteSection />
        <VisitRoutesSection />
        <PhotoSpotsSection />
        <Gallery />
        <Reviews />
        <ResponsibilitySection />
        <MapEmbed />
        <NearbySection locale={locale} />
        <FaqSection />
        <SourcesSection />
      </main>
      <Footer />
    </>
  );
}

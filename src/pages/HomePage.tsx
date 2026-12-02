import { lazy, Suspense } from 'react';
import { HeroSection } from '../components/HeroSection';

// Lazy-load below-the-fold homepage sections so initial Hero paints immediately
const AboutBanner = lazy(() =>
  import('../components/AboutBanner').then((m) => ({ default: m.AboutBanner }))
);
const ServicesAccordion = lazy(() =>
  import('../components/ServicesAccordion').then((m) => ({ default: m.ServicesAccordion }))
);
const SpecialistsCarousel = lazy(() =>
  import('../components/SpecialistsCarousel').then((m) => ({ default: m.SpecialistsCarousel }))
);
const TreatmentCalculator = lazy(() =>
  import('../components/TreatmentCalculator').then((m) => ({ default: m.TreatmentCalculator }))
);
const TestimonialsSlider = lazy(() =>
  import('../components/TestimonialsSlider').then((m) => ({ default: m.TestimonialsSlider }))
);
const ConsultationSection = lazy(() =>
  import('../components/ConsultationSection').then((m) => ({ default: m.ConsultationSection }))
);

function SectionPlaceholder({ height }: { height: string }) {
  return <div style={{ minHeight: height }} className="w-full" aria-hidden="true" />;
}

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <Suspense fallback={<SectionPlaceholder height="420px" />}>
        <AboutBanner />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder height="560px" />}>
        <ServicesAccordion />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder height="480px" />}>
        <SpecialistsCarousel />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder height="620px" />}>
        <TreatmentCalculator />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder height="540px" />}>
        <TestimonialsSlider />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder height="520px" />}>
        <ConsultationSection />
      </Suspense>
    </div>
  );
}

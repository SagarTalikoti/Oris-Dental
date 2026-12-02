import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { HeroSection } from '../components/HeroSection';

// Lazy-load below-the-fold homepage sections only when approaching the viewport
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

function DeferredSection({
  id,
  height,
  rootMargin = '320px 0px',
  children,
}: {
  id: string;
  height: string;
  rootMargin?: string;
  children: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mounted) return;
    const forceMount = () => setMounted(true);
    window.addEventListener('oris:force-mount-sections', forceMount);

    const node = hostRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setMounted(true);
      return () => window.removeEventListener('oris:force-mount-sections', forceMount);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      window.removeEventListener('oris:force-mount-sections', forceMount);
    };
  }, [mounted, rootMargin]);

  return (
    <div ref={hostRef} id={mounted ? undefined : id}>
      {mounted ? (
        <Suspense fallback={<SectionPlaceholder height={height} />}>{children}</Suspense>
      ) : (
        <SectionPlaceholder height={height} />
      )}
    </div>
  );
}

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <DeferredSection id="about" height="420px" rootMargin="40px 0px">
        <AboutBanner />
      </DeferredSection>
      <DeferredSection id="services" height="560px">
        <ServicesAccordion />
      </DeferredSection>
      <DeferredSection id="specialists" height="480px">
        <SpecialistsCarousel />
      </DeferredSection>
      <DeferredSection id="calculator" height="620px">
        <TreatmentCalculator />
      </DeferredSection>
      <DeferredSection id="results" height="540px">
        <TestimonialsSlider />
      </DeferredSection>
      <DeferredSection id="consultation" height="520px">
        <ConsultationSection />
      </DeferredSection>
    </div>
  );
}

import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ClinicProvider } from './context/ClinicContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { StickyMobileBar } from './components/StickyMobileBar';
import { HomePage } from './pages/HomePage';

// Lazy-load all secondary routes so initial homepage bundle stays minimal
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const SpecialistsPage = lazy(() =>
  import('./pages/SpecialistsPage').then((m) => ({ default: m.SpecialistsPage }))
);
const CalculatorPage = lazy(() =>
  import('./pages/CalculatorPage').then((m) => ({ default: m.CalculatorPage }))
);
const PricingPage = lazy(() =>
  import('./pages/PricingPage').then((m) => ({ default: m.PricingPage }))
);
const ResultsPage = lazy(() =>
  import('./pages/ResultsPage').then((m) => ({ default: m.ResultsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

function RouteFallback() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[1400px] items-center justify-center px-6 pt-32">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#144685]/20 border-t-[#144685]" />
    </div>
  );
}

function DesktopSmoothScroll() {
  const [lenisInstance, setLenisInstance] = useState<{
    scrollTo: (target: number, opts?: { immediate?: boolean }) => void;
    destroy: () => void;
  } | null>(null);
  const { pathname, hash } = useLocation();

  // Enable Lenis ONLY on fine-pointer desktop screens after idle; keep native touch scrolling on mobile
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isDesktopFine =
      window.innerWidth >= 1024 && window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktopFine || reduced) return;

    let rafId = 0;
    let instance: {
      raf: (time: number) => void;
      scrollTo: (target: number, opts?: { immediate?: boolean }) => void;
      destroy: () => void;
    } | null = null;
    let cancelled = false;

    const init = () => {
      import('lenis').then(({ default: Lenis }) => {
        if (cancelled) return;
        instance = new Lenis({ lerp: 0.09, duration: 1.1, smoothWheel: true });
        setLenisInstance(instance);
        const loop = (time: number) => {
          if (cancelled || !instance) return;
          instance.raf(time);
          rafId = requestAnimationFrame(loop);
        };
        rafId = requestAnimationFrame(loop);
      });
    };

    const timer = window.setTimeout(init, 200);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
      instance?.destroy();
    };
  }, []);

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, lenisInstance]);

  return null;
}

export function App() {
  return (
    <ClinicProvider>
      <BrowserRouter>
        <DesktopSmoothScroll />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/services/:slug" element={<ServicesPage />} />
                <Route path="/specialists" element={<SpecialistsPage />} />
                <Route path="/calculator" element={<CalculatorPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/results" element={<ResultsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <StickyMobileBar />
        </div>
      </BrowserRouter>
    </ClinicProvider>
  );
}

export default App;

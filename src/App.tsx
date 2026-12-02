import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ReactLenis, useLenis } from 'lenis/react';
import { ClinicProvider } from './context/ClinicContext';
import { CurtainPreloader } from './components/CurtainPreloader';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { StickyMobileBar } from './components/StickyMobileBar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { SpecialistsPage } from './pages/SpecialistsPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { PricingPage } from './pages/PricingPage';
import { ResultsPage } from './pages/ResultsPage';
import { ContactPage } from './pages/ContactPage';

function ScrollHandler() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, lenis]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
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
    </AnimatePresence>
  );
}

export function App() {
  return (
    <ClinicProvider>
      <ReactLenis root options={{ lerp: 0.09, duration: 1.15, smoothWheel: true }}>
        <BrowserRouter>
          <ScrollHandler />
          <CurtainPreloader />
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
              <AnimatedRoutes />
            </main>
            <Footer />
            <StickyMobileBar />
          </div>
        </BrowserRouter>
      </ReactLenis>
    </ClinicProvider>
  );
}

export default App;

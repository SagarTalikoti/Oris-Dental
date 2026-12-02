import { motion } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { AboutBanner } from '../components/AboutBanner';
import { ServicesAccordion } from '../components/ServicesAccordion';
import { SpecialistsCarousel } from '../components/SpecialistsCarousel';
import { TreatmentCalculator } from '../components/TreatmentCalculator';
import { TestimonialsSlider } from '../components/TestimonialsSlider';
import { ConsultationSection } from '../components/ConsultationSection';

export function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <HeroSection />
      <AboutBanner />
      <ServicesAccordion />
      <SpecialistsCarousel />
      <TreatmentCalculator />
      <TestimonialsSlider />
      <ConsultationSection />
    </motion.div>
  );
}

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Scan, Smile, Microscope, ArrowRight } from 'lucide-react';
import { AboutBanner } from '../components/AboutBanner';
import { ConsultationSection } from '../components/ConsultationSection';
import { clinicConfig } from '../config/clinicConfig';

const TECHNOLOGIES = [
  {
    icon: Scan,
    title: 'Low-Dose 3D CBCT Imaging',
    description:
      'Sub-millimeter cone-beam tomography maps nerve pathways and bone architecture before every implant or root therapy.',
  },
  {
    icon: Smile,
    title: 'Digital Smile Design (DSD)',
    description:
      'Test-drive your bespoke porcelain proportions in 3D and in-mouth before a single micron of enamel is touched.',
  },
  {
    icon: Microscope,
    title: 'Painless Laser & Piezo Dentistry',
    description:
      'Ultrasonic micro-instruments and buffered laser activation eliminate vibration, sutures, and post-op downtime.',
  },
];

const ACCREDITATIONS = [
  'American Academy of Cosmetic Dentistry (AACD)',
  'International Team for Implantology (ITI Fellow)',
  'British Academy of Cosmetic Dentistry (BACD)',
  'European Society of Esthetic Dentistry',
];

export function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="pt-28 sm:pt-32"
    >
      {/* Hero Intro */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold tracking-[0.2em] text-[#1E5CA8] uppercase">
            ABOUT {clinicConfig.brand.name}
          </span>
          <h1 className="font-display mt-3 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#0F2442] sm:text-6xl">
            Where clinical precision meets serene architectural luxury.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#4B607F] sm:text-lg">
            {clinicConfig.brand.aboutCopy} Across every {clinicConfig.brand.name} studio, each suite is engineered for calm, transparency, and biomimetic preservation.
          </p>
        </div>
      </section>

      <div className="mt-6">
        <AboutBanner />
      </div>

      {/* Technology Showcase */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#1E5CA8] uppercase">
              CLINICAL TECHNOLOGY
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#0F2442] sm:text-4xl">
              Next-generation diagnostic suite
            </h2>
          </div>
          <Link
            to="/calculator"
            className="inline-flex items-center gap-2 rounded-full bg-[#144685] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E5CA8]"
          >
            <span>Try 3D Smile Planner</span>
            <ArrowRight className="h-4 w-4 text-[#E1FC69]" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TECHNOLOGIES.map((tech) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.title}
                className="rounded-[28px] border border-[#144685]/12 bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E1FC69] text-[#111827]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display mt-5 text-xl font-bold text-[#0F2442]">{tech.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B607F]">{tech.description}</p>
              </div>
            );
          })}
        </div>

        {/* Accreditations & Studio Gallery */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-[28px] lg:col-span-7">
            <img
              src="/images/about-clinic-bg-1280.webp"
              srcSet="/images/about-clinic-bg-640.webp 640w, /images/about-clinic-bg-1280.webp 1280w"
              sizes="(max-width: 768px) 94vw, 800px"
              width={1280}
              height={714}
              loading="lazy"
              decoding="async"
              alt={`${clinicConfig.brand.name} private clinical suite`}
              className="h-80 w-full object-cover sm:h-96"
            />
          </div>
          <div className="flex flex-col justify-between rounded-[28px] bg-gradient-to-br from-[#184C8F] to-[#144685] p-8 text-white lg:col-span-5">
            <div>
              <span className="text-xs font-bold tracking-[0.18em] text-[#E1FC69] uppercase">
                GLOBAL ACCREDITATIONS
              </span>
              <h3 className="font-display mt-3 text-2xl font-bold">
                International board standards
              </h3>
              <ul className="mt-6 space-y-3">
                {ACCREDITATIONS.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-sky-100/90">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-[#E1FC69]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/specialists"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#E1FC69] px-5 py-2.5 text-xs font-bold text-[#111827]"
            >
              <span>Meet all {clinicConfig.specialists.length} specialists</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <ConsultationSection />
    </motion.div>
  );
}

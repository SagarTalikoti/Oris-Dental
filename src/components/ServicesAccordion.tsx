import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { clinicConfig, getResponsiveWebpSrcSet } from '../config/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { useIsDesktop } from '../hooks/useIsDesktop';

const ACCORDION_SPRING = {
  type: 'spring' as const,
  stiffness: 220,
  damping: 28,
};

export function ServicesAccordion() {
  const { scrollToConsultation, formatPrice } = useClinic();
  const isDesktop = useIsDesktop(1024);
  const [activeIndex, setActiveIndex] = useState(2); // Default: Implantology

  return (
    <section id="services" className="section-lazy mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
      {/* Header */}
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#1E5CA8] uppercase">
          SERVICES
        </span>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F2442] sm:text-5xl">
          Expert care for every smile
        </h2>
        <p className="mt-4 text-base text-[#4B607F] sm:text-lg">
          Precision treatments crafted around facial harmony, pain-free recovery, and long-term durability.
        </p>
      </div>

      {isDesktop ? (
        /* Desktop 5-Card Horizontal Spring-Expanding Accordion */
        <div className="mt-12 flex h-[440px] gap-3.5">
        {clinicConfig.services.map((service, idx) => {
          const isActive = activeIndex === idx;
          return (
            <motion.div
              key={service.id}
              layout
              transition={ACCORDION_SPRING}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              className={`relative cursor-pointer overflow-hidden rounded-[28px] bg-gradient-to-b from-[#184C8F] via-[#144685] to-[#1E5CA8] text-white shadow-[0_18px_48px_rgba(20,70,133,0.16)] ${
                isActive ? 'flex-[2.4]' : 'flex-1'
              }`}
            >
              {/* Soft internal radial glow */}
              <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[#38BDF8]/18 blur-3xl" />

              <div className="relative flex h-full w-full flex-col justify-between p-6">
                {/* Top Title */}
                <motion.div layout="position" className="flex items-start justify-between gap-3">
                  <span className="font-display text-xl font-bold tracking-tight text-white">
                    {service.title}
                  </span>
                  {isActive && (
                    <span className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#E1FC69] backdrop-blur-md">
                      From {formatPrice(service.startingPriceUsd)}
                    </span>
                  )}
                </motion.div>

                {/* Middle Content: Image left + Text right when expanded */}
                <div className="my-auto flex items-center gap-5">
                  <motion.div
                    layout
                    transition={ACCORDION_SPRING}
                    className={`flex items-center justify-center ${
                      isActive ? 'w-[48%]' : 'w-full'
                    }`}
                  >
                    <img
                      src={service.image}
                      srcSet={getResponsiveWebpSrcSet(service.image)}
                      sizes="(max-width: 1023px) 144px, 224px"
                      width={640}
                      height={640}
                      alt={service.title}
                      loading="lazy"
                      decoding="async"
                      className={`object-contain transition-transform duration-500 [mask-image:radial-gradient(ellipse_88%_88%_at_50%_50%,#000_68%,transparent_100%)] ${
                        isActive ? 'h-56 w-56 scale-105' : 'h-40 w-40'
                      }`}
                    />
                  </motion.div>

                  <AnimatePresence mode="popLayout">
                    {isActive && (
                      <motion.div
                        key={`${service.id}-details`}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 8 }}
                        transition={{ duration: 0.25, delay: 0.06 }}
                        className="flex w-[52%] flex-col justify-center pr-2"
                      >
                        <h3 className="font-display text-2xl leading-snug font-bold text-white">
                          {service.headline}
                        </h3>
                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-sky-100/85">
                          {service.shortDescription}
                        </p>
                        <div className="mt-6 flex items-center gap-3">
                          <Link
                            to={`/services/${service.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 py-2 pr-2 pl-4 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#144685]"
                          >
                            <span>Explore treatment</span>
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E1FC69] text-[#111827] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                              <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.4]" />
                            </span>
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom subtle indicator */}
                <div className="flex items-center justify-between text-xs text-sky-200/70">
                  <span>{service.durationLabel}</span>
                  {!isActive && (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
        </div>
      ) : (
        /* Mobile & Tablet Vertical Expanding Accordion */
        <div className="mt-10 flex flex-col gap-3">
        {clinicConfig.services.map((service, idx) => {
          const isActive = activeIndex === idx;
          return (
            <div
              key={service.id}
              className="overflow-hidden rounded-[24px] bg-gradient-to-br from-[#184C8F] to-[#1E5CA8] text-white shadow-md"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="flex w-full cursor-pointer items-center justify-between px-5 py-4 text-left"
              >
                <span className="font-display text-lg font-bold">{service.title}</span>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#E1FC69]">
                  From {formatPrice(service.startingPriceUsd)}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col items-center gap-4 px-5 pb-6 sm:flex-row">
                      <img
                        src={service.image}
                        srcSet={getResponsiveWebpSrcSet(service.image)}
                        sizes="144px"
                        width={380}
                        height={380}
                        alt={service.title}
                        loading="lazy"
                        decoding="async"
                        className="h-36 w-36 shrink-0 object-contain [mask-image:radial-gradient(ellipse_88%_88%_at_50%_50%,#000_68%,transparent_100%)]"
                      />
                      <div>
                        <h3 className="font-display text-xl font-bold">{service.headline}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-sky-100/85">
                          {service.shortDescription}
                        </p>
                        <Link
                          to={`/services/${service.slug}`}
                          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#E1FC69] px-4 py-2 text-xs font-bold text-[#111827]"
                        >
                          <span>View details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
        </div>
      )}

      {/* Centered Royal-Blue Pill CTA */}
      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={() => scrollToConsultation({ service: clinicConfig.services[activeIndex].title })}
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#144685] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(20,70,133,0.22)] transition-all hover:bg-[#1E5CA8] hover:shadow-[0_16px_36px_rgba(20,70,133,0.3)]"
        >
          <Calendar className="h-4 w-4 text-[#E1FC69]" />
          <span>Schedule a visit</span>
        </button>
      </div>
    </section>
  );
}

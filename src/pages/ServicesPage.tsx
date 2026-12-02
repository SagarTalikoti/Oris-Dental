import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Clock } from 'lucide-react';
import { clinicConfig, getResponsiveWebpSrcSet } from '../config/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { ConsultationSection } from '../components/ConsultationSection';

export function ServicesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { formatPrice, scrollToConsultation } = useClinic();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeService = slug
    ? clinicConfig.services.find((s) => s.slug === slug) ?? clinicConfig.services[0]
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="pt-28 sm:pt-32"
    >
      {activeService ? (
        /* Individual Service Detail Page */
        <section className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#4B607F]">
            <Link to="/services" className="hover:text-[#144685]">
              Services
            </Link>
            <span>/</span>
            <span className="text-[#144685]">{activeService.title}</span>
          </div>

          <div className="mt-6 grid items-center gap-8 rounded-[34px] bg-gradient-to-br from-[#184C8F] via-[#144685] to-[#1E5CA8] p-7 text-white sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold text-[#E1FC69]">
                <Clock className="h-3.5 w-3.5" />
                {activeService.durationLabel} · From {formatPrice(activeService.startingPriceUsd)}
              </span>
              <h1 className="font-display mt-5 text-4xl leading-[1.08] font-extrabold sm:text-5xl">
                {activeService.title}: {activeService.headline}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-sky-100/85 sm:text-lg">
                {activeService.fullDescription}
              </p>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {activeService.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm text-white/95">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E1FC69] text-[#111827]">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => scrollToConsultation({ service: activeService.title })}
                  className="cursor-pointer rounded-full bg-[#E1FC69] px-7 py-3.5 text-sm font-bold text-[#111827] transition-transform hover:scale-[1.02]"
                >
                  Book {activeService.title} Consult
                </button>
                <Link
                  to="/calculator"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20"
                >
                  <span>Estimate in 3D Calculator</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5">
              <img
                src={activeService.image}
                srcSet={getResponsiveWebpSrcSet(activeService.image)}
                sizes="(max-width: 640px) 288px, 352px"
                width={640}
                height={640}
                decoding="async"
                alt={activeService.title}
                className="h-72 w-72 object-contain [mask-image:radial-gradient(ellipse_88%_88%_at_50%_50%,#000_68%,transparent_100%)] sm:h-88 sm:w-88"
              />
            </div>
          </div>

          {/* Step-by-Step Clinical Timeline */}
          <div className="mt-16">
            <h2 className="font-display text-3xl font-bold text-[#0F2442]">
              Clinical treatment journey
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {activeService.timeline.map((step) => (
                <div
                  key={step.step}
                  className="rounded-[24px] border border-[#144685]/12 bg-white p-6 shadow-xs"
                >
                  <span className="font-display text-2xl font-extrabold text-[#1E5CA8]">
                    {step.step}
                  </span>
                  <h3 className="font-display mt-3 text-lg font-bold text-[#0F2442]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B607F]">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="mt-16 max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-[#0F2442]">
              Frequently asked questions
            </h2>
            <div className="mt-6 space-y-3">
              {activeService.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-[#144685]/12 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between px-6 py-4 text-left font-semibold text-[#0F2442]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#144685] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-sm leading-relaxed text-[#4B607F]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Other Services Quick Switcher */}
          <div className="mt-16 border-t border-[#144685]/10 pt-10">
            <h3 className="text-xs font-bold tracking-[0.18em] text-[#1E5CA8] uppercase">
              Explore Other Specialties
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {clinicConfig.services.map((s) => (
                <Link
                  key={s.id}
                  to={`/services/${s.slug}`}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    s.slug === activeService.slug
                      ? 'bg-[#144685] text-white'
                      : 'border border-[#144685]/20 bg-white text-[#0F2442] hover:bg-[#F4F8FD]'
                  }`}
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : (
        /* Services Hub Overview */
        <section className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-[0.2em] text-[#1E5CA8] uppercase">
              SERVICES HUB
            </span>
            <h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.03em] text-[#0F2442] sm:text-6xl">
              Specialized treatments designed for lasting beauty.
            </h1>
            <p className="mt-4 text-base text-[#4B607F] sm:text-lg">
              Select a clinical discipline to explore protocols, timelines, FAQs, and transparent starting fees.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {clinicConfig.services.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#184C8F] to-[#144685] p-7 text-white shadow-lg transition-transform hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#E1FC69]">
                      From {formatPrice(service.startingPriceUsd)}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition-colors group-hover:bg-[#E1FC69] group-hover:text-[#111827]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="my-6 flex justify-center">
                    <img
                      src={service.image}
                      srcSet={getResponsiveWebpSrcSet(service.image)}
                      sizes="176px"
                      width={380}
                      height={380}
                      alt={service.title}
                      loading="lazy"
                      decoding="async"
                      className="h-44 w-44 object-contain transition-transform duration-300 group-hover:scale-105 [mask-image:radial-gradient(ellipse_88%_88%_at_50%_50%,#000_68%,transparent_100%)]"
                    />
                  </div>

                  <h2 className="font-display text-2xl font-bold">{service.title}</h2>
                  <p className="mt-1 text-sm font-semibold text-[#E1FC69]">{service.headline}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-sky-100/85">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/15 pt-4 text-xs font-medium text-sky-200">
                  {service.durationLabel}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <ConsultationSection />
    </motion.div>
  );
}

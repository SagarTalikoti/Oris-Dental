import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { clinicConfig, Specialist } from '../config/clinicConfig';

export function SpecialistsCarousel() {
  const specialists = clinicConfig.specialists;
  const total = specialists.length;
  const [index, setIndex] = useState(0);
  const [selectedDoctor, setSelectedDoctor] = useState<Specialist | null>(null);

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  // Visible 3 cards wrapping smoothly
  const visibleCards = [
    specialists[index % total],
    specialists[(index + 1) % total],
    specialists[(index + 2) % total],
  ];

  const formattedIndex = String(index + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <section id="specialists" className="section-lazy mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
      <div className="grid items-stretch gap-10 lg:grid-cols-12">
        {/* Left 4 Cols */}
        <div className="flex flex-col justify-between lg:col-span-4">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#1E5CA8] uppercase">
              SPECIALISTS
            </span>
            <h2 className="font-display mt-3 text-3xl leading-[1.12] font-bold tracking-[-0.03em] text-[#0F2442] sm:text-4xl">
              Meet the minds{' '}
              <span className="inline-flex -space-x-2.5 align-middle">
                {specialists.slice(0, 3).map((doc) => (
                  <img
                    key={doc.id}
                    src={doc.image}
                    alt={doc.name}
                    width={36}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    className="inline-block h-9 w-9 rounded-full border-2 border-white object-cover shadow-xs"
                  />
                ))}
              </span>{' '}
              behind your smile
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B607F]">
              Seventeen internationally trained prosthodontists, implantologists, and orthodontists collaborating under one digital roof.
            </p>

            <Link
              to="/specialists"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#144685]/25 px-5 py-2.5 text-sm font-semibold text-[#144685] transition-colors hover:bg-[#144685] hover:text-white"
            >
              <span>View all specialists</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Bottom Carousel Controls */}
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous specialist"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#144685]/20 bg-white text-[#144685] transition-colors hover:bg-[#F4F8FD]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[58px] text-center font-display text-sm font-bold text-[#0F2442]">
              {formattedIndex}/{formattedTotal}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label="Next specialist"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#144685] text-white shadow-sm transition-colors hover:bg-[#1E5CA8]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right 8 Cols: 3-card Track */}
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleCards.map((doc) => (
                <motion.article
                  key={doc.id}
                  layout
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedDoctor(doc)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-[26px] border-2 border-[#144685]/15 bg-white shadow-[0_12px_32px_rgba(15,36,66,0.06)] transition-all hover:-translate-y-1 hover:border-[#144685]/40 hover:shadow-[0_20px_42px_rgba(20,70,133,0.14)]"
                >
                  {/* Portrait container */}
                  <div className="relative h-72 overflow-hidden bg-[#EEF4FB]">
                    <span className="absolute top-3.5 left-3.5 z-10 rounded-full border border-[#144685]/12 bg-white/95 px-3 py-1 text-xs font-semibold text-[#144685] lg:bg-white/90 lg:backdrop-blur-md">
                      {doc.role}
                    </span>
                    <img
                      src={doc.image}
                      alt={doc.name}
                      width={480}
                      height={560}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[50%_14%] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Deep royal-blue lower info block */}
                  <div className="flex flex-1 flex-col justify-between bg-gradient-to-b from-[#184C8F] to-[#144685] p-5 text-white">
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-tight">{doc.name}</h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-sky-100/85">
                        {doc.bio}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-xs font-medium text-[#E1FC69]">
                      <span>Practicing since {doc.practicingSince}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Quick Specialist Detail Modal */}
      {selectedDoctor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2442]/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedDoctor(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-[28px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-72 bg-[#EEF4FB]">
              <img
                src={selectedDoctor.image}
                alt={selectedDoctor.name}
                width={480}
                height={560}
                decoding="async"
                className="h-full w-full object-cover object-[50%_14%]"
              />
              <span className="absolute top-4 left-4 rounded-full bg-[#144685] px-3.5 py-1 text-xs font-semibold text-white">
                {selectedDoctor.role}
              </span>
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl font-bold text-[#0F2442]">{selectedDoctor.name}</h3>
              <p className="mt-1 text-xs font-semibold text-[#1E5CA8]">
                {selectedDoctor.education} · Practicing since {selectedDoctor.practicingSince}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4B607F]">{selectedDoctor.bio}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedDoctor.credentials.map((cred) => (
                  <span
                    key={cred}
                    className="rounded-full bg-[#F4F8FD] px-3 py-1 text-xs font-medium text-[#144685]"
                  >
                    {cred}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="text-xs text-[#4B607F]">
                  Languages: {selectedDoctor.languages.join(', ')}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedDoctor(null)}
                  className="cursor-pointer rounded-full bg-[#144685] px-5 py-2 text-xs font-semibold text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

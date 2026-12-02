import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Calendar, Globe, GraduationCap, X } from 'lucide-react';
import { clinicConfig, Specialist } from '../config/clinicConfig';
import { useClinic } from '../context/ClinicContext';

const FILTER_CATEGORIES: ('All' | Specialist['category'])[] = [
  'All',
  'Implantology',
  'Orthodontics',
  'Endodontics',
  'Aesthetic',
  'Surgery',
];

export function SpecialistsPage() {
  const [filter, setFilter] = useState<'All' | Specialist['category']>('All');
  const [activeDoc, setActiveDoc] = useState<Specialist | null>(null);
  const { setBookingPrefill } = useClinic();
  const navigate = useNavigate();

  const filtered =
    filter === 'All'
      ? clinicConfig.specialists
      : clinicConfig.specialists.filter((d) => d.category === filter);

  const handleBookWithDoctor = (doc: Specialist) => {
    const mappedService =
      doc.category === 'Implantology'
        ? 'Implantology'
        : doc.category === 'Orthodontics'
          ? 'Orthodontics'
          : doc.category === 'Surgery'
            ? 'Surgical dentistry'
            : 'Aesthetic dentistry';

    setBookingPrefill({
      service: mappedService,
      doctorName: doc.name,
      estimateSummary: `Requested consultation with ${doc.name} (${doc.role})`,
    });
    setActiveDoc(null);
    navigate('/contact');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="pt-28 pb-16 sm:pt-32"
    >
      <section className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold tracking-[0.2em] text-[#1E5CA8] uppercase">
            MEDICAL DIRECTORY ({clinicConfig.specialists.length} SPECIALISTS)
          </span>
          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.03em] text-[#0F2442] sm:text-6xl">
            Meet our international clinical board.
          </h1>
          <p className="mt-4 text-base text-[#4B607F] sm:text-lg">
            Click any specialist to review academic credentials, spoken languages, and request a private appointment.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FILTER_CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-[#144685] text-white shadow-sm'
                    : 'border border-[#144685]/15 bg-white text-[#4B607F] hover:bg-[#F4F8FD] hover:text-[#0F2442]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((doc) => (
            <article
              key={doc.id}
              onClick={() => setActiveDoc(doc)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-[26px] border border-[#144685]/15 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-72 overflow-hidden bg-[#EEF4FB]">
                <span className="absolute top-3.5 left-3.5 z-10 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#144685] lg:bg-white/90 lg:backdrop-blur-md">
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
              <div className="flex flex-1 flex-col justify-between bg-gradient-to-b from-[#184C8F] to-[#144685] p-5 text-white">
                <div>
                  <h2 className="font-display text-lg font-bold">{doc.name}</h2>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-sky-100/85">
                    {doc.bio}
                  </p>
                </div>
                <div className="mt-4 border-t border-white/15 pt-3 text-xs font-semibold text-[#E1FC69]">
                  Practicing since {doc.practicingSince}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Specialist Detail Modal */}
      {activeDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2442]/65 p-4 backdrop-blur-sm"
          onClick={() => setActiveDoc(null)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-[30px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-80 bg-[#EEF4FB]">
              <img
                src={activeDoc.image}
                alt={activeDoc.name}
                width={480}
                height={560}
                decoding="async"
                className="h-full w-full object-cover object-[50%_14%]"
              />
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label="Close specialist details"
                className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#0F2442] shadow-md"
              >
                <X className="h-5 w-5" />
              </button>
              <span className="absolute bottom-4 left-4 rounded-full bg-[#144685] px-4 py-1 text-xs font-semibold text-white">
                {activeDoc.role}
              </span>
            </div>

            <div className="p-7">
              <h3 className="font-display text-2xl font-bold text-[#0F2442]">{activeDoc.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#1E5CA8]">
                <GraduationCap className="h-4 w-4" />
                <span>{activeDoc.education} · Practicing since {activeDoc.practicingSince}</span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#4B607F]">{activeDoc.bio}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeDoc.credentials.map((cred) => (
                  <span
                    key={cred}
                    className="rounded-full bg-[#F4F8FD] px-3 py-1 text-xs font-semibold text-[#144685]"
                  >
                    {cred}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs font-medium text-[#4B607F]">
                <Globe className="h-4 w-4 text-[#1E5CA8]" />
                <span>Languages: {activeDoc.languages.join(', ')}</span>
              </div>

              <button
                type="button"
                onClick={() => handleBookWithDoctor(activeDoc)}
                className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#144685] py-3.5 text-sm font-semibold text-white hover:bg-[#1E5CA8]"
              >
                <Calendar className="h-4 w-4 text-[#E1FC69]" />
                <span>Book with {activeDoc.name}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

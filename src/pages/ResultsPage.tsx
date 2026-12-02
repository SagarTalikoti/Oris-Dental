import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Check } from 'lucide-react';
import { clinicConfig, TestimonialCase } from '../config/clinicConfig';
import { BeforeAfterSlider } from '../components/TestimonialsSlider';
import { ConsultationSection } from '../components/ConsultationSection';

const FILTERS: ('All' | TestimonialCase['category'])[] = [
  'All',
  'Aesthetic dentistry',
  'Orthodontics',
  'Implantology',
  'Whitening',
];

export function ResultsPage() {
  const [filter, setFilter] = useState<'All' | TestimonialCase['category']>('All');

  const items =
    filter === 'All'
      ? clinicConfig.testimonials
      : clinicConfig.testimonials.filter((c) => c.category === filter);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="pt-28 sm:pt-32"
    >
      <section className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.2em] text-[#1E5CA8] uppercase">
              SMILE GALLERY & REVIEWS
            </span>
            <h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.03em] text-[#0F2442] sm:text-6xl">
              Before & After transformations.
            </h1>
            <p className="mt-4 text-base text-[#4B607F] sm:text-lg">
              Inspect real, unretouched clinical results using our interactive drag sliders.
            </p>
          </div>

          {/* Verified Google Reviews Widget */}
          <div className="flex items-center gap-4 rounded-[24px] border border-[#144685]/12 bg-white px-6 py-4 shadow-sm">
            <div>
              <div className="font-display text-3xl font-extrabold text-[#0F2442]">
                {clinicConfig.reviewsSummary.rating}
                <span className="text-base font-medium text-[#4B607F]">/5</span>
              </div>
              <div className="text-xs font-semibold text-[#1E5CA8]">
                {clinicConfig.reviewsSummary.totalReviews}+ reviews
              </div>
            </div>
            <div className="border-l border-[#144685]/12 pl-4">
              <div className="flex gap-1 text-[#F59E0B]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <div className="mt-1 text-xs font-medium text-[#4B607F]">
                {clinicConfig.reviewsSummary.platform}
              </div>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-10 flex flex-wrap gap-2">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                filter === cat
                  ? 'bg-[#144685] text-white'
                  : 'border border-[#144685]/15 bg-white text-[#4B607F] hover:bg-[#F4F8FD]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Gallery Grid */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-[30px] border border-[#144685]/12 bg-white p-6 shadow-sm"
            >
              <BeforeAfterSlider
                beforeImage={item.beforeImage}
                afterImage={item.afterImage}
                label={item.patientName}
              />

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-[#0F2442]">{item.title}</h2>
                <span className="rounded-full bg-[#E1FC69] px-3 py-1 text-xs font-bold text-[#111827]">
                  {item.duration}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B607F]">{item.story}</p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {item.whatWeDid.map((w) => (
                  <li
                    key={w}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F8FD] px-3 py-1 text-xs font-medium text-[#144685]"
                  >
                    <Check className="h-3 w-3" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Verified Patient Reviews */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {clinicConfig.reviewsSummary.highlights.map((rev) => (
            <div
              key={rev.author}
              className="rounded-[26px] border border-[#144685]/12 bg-[#F4F8FD] p-6"
            >
              <div className="flex gap-1 text-[#F59E0B]">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#0F2442]">“{rev.text}”</p>
              <div className="mt-4 text-xs font-bold text-[#144685]">
                {rev.author} · <span className="font-normal text-[#4B607F]">{rev.city} ({rev.treatment})</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ConsultationSection />
    </motion.div>
  );
}

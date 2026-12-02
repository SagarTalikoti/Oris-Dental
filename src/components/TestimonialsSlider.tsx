import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { clinicConfig, getResponsiveWebpSrcSet, TestimonialCase } from '../config/clinicConfig';

const CATEGORIES: TestimonialCase['category'][] = [
  'Aesthetic dentistry',
  'Orthodontics',
  'Implantology',
  'Whitening',
];

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  label,
}: {
  beforeImage: string;
  afterImage: string;
  label: string;
}) {
  const [sliderPos, setSliderPos] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, pct)));
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        draggingRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        draggingRef.current = false;
        e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      className="relative h-[340px] w-full cursor-ew-resize overflow-hidden rounded-[26px] bg-[#E8F1FA] shadow-[0_18px_42px_rgba(15,36,66,0.12)] select-none touch-none sm:h-[390px]"
      role="slider"
      aria-label={`Before and after comparison for ${label}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(sliderPos)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(4, p - 4));
        if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(96, p + 4));
      }}
    >
      {/* After Image (Full Background) */}
      <img
        src={afterImage}
        srcSet={getResponsiveWebpSrcSet(afterImage)}
        sizes="(max-width: 1023px) 92vw, 520px"
        width={760}
        height={600}
        alt={`${label} after treatment`}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Before Image (Clipped to left side via GPU-composited clip-path) */}
      <img
        src={beforeImage}
        srcSet={getResponsiveWebpSrcSet(beforeImage)}
        sizes="(max-width: 1023px) 92vw, 520px"
        width={760}
        height={600}
        alt={`${label} before treatment`}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Top Labels */}
      <span className="pointer-events-none absolute top-4 left-4 rounded-full border border-white/35 bg-[#0F2442]/45 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
        Before
      </span>
      <span className="pointer-events-none absolute top-4 right-4 rounded-full border border-white/40 bg-white/80 px-3.5 py-1 text-xs font-semibold text-[#0F2442] backdrop-blur-md">
        After
      </span>

      {/* Divider + Circular Frosted Drag Handle */}
      <div
        style={{ left: `${sliderPos}%` }}
        className="pointer-events-none absolute top-0 bottom-0 -ml-px w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.25)]"
      >
        <div className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/60 bg-white/75 text-[#0F2442] shadow-lg backdrop-blur-md">
          <div className="flex items-center gap-1">
            <ArrowLeft className="h-3 w-3" />
            <ArrowRight className="h-3 w-3" />
          </div>
          <span className="text-[9px] font-bold tracking-wider uppercase">Drag</span>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSlider() {
  const cases = clinicConfig.testimonials;
  const [activeIdx, setActiveIdx] = useState(0);
  const current = cases[activeIdx];

  const prev = () => setActiveIdx((i) => (i - 1 + cases.length) % cases.length);
  const next = () => setActiveIdx((i) => (i + 1) % cases.length);

  return (
    <section id="results" className="section-lazy mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">
      {/* Header */}
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-bold tracking-[0.2em] text-[#1E5CA8] uppercase">
          TESTIMONIALS
        </span>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F2442] sm:text-5xl">
          Real stories. Real smiles.
        </h2>
        <p className="mt-4 text-base text-[#4B607F] sm:text-lg">
          Drag across real clinical transformations to inspect enamel texture, alignment, and natural shade matching.
        </p>
      </div>

      {/* Category Filter Tabs with layoutId underline */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2 border-b border-[#144685]/10 pb-3">
        {CATEGORIES.map((category, idx) => {
          const isActive = current.category === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative cursor-pointer px-4 py-2 text-sm font-semibold transition-colors ${
                isActive ? 'text-[#144685]' : 'text-[#4B607F] hover:text-[#0F2442]'
              }`}
            >
              <span>{category}</span>
              {isActive && (
                <motion.span
                  layoutId="testimonial-tab-underline"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute right-2 -bottom-3 left-2 h-0.5 rounded-full bg-[#144685]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* 3-Column Case Study Layout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28 }}
          className="mt-10 grid items-center gap-8 lg:grid-cols-12"
        >
          {/* Left: Story + What we did */}
          <div className="lg:col-span-4">
            <span className="inline-block rounded-full bg-[#E1FC69] px-3 py-1 text-xs font-bold text-[#111827]">
              {current.duration}
            </span>
            <h3 className="font-display mt-4 text-2xl font-bold tracking-[-0.02em] text-[#0F2442] sm:text-3xl">
              {current.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4B607F] sm:text-base">
              {current.story}
            </p>

            <div className="mt-6 rounded-2xl bg-[#F4F8FD] p-5">
              <div className="text-xs font-bold tracking-[0.15em] text-[#1E5CA8] uppercase">
                What we did
              </div>
              <ul className="mt-3 space-y-2.5">
                {current.whatWeDid.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#0F2442]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#144685] text-[#E1FC69]">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Center: Interactive Before/After Comparison Slider */}
          <div className="lg:col-span-5">
            <BeforeAfterSlider
              beforeImage={current.beforeImage}
              afterImage={current.afterImage}
              label={current.patientName}
            />
          </div>

          {/* Right: Patient Lifestyle Portrait + Quote + Pagination */}
          <div className="flex flex-col justify-between lg:col-span-3">
            <div className="overflow-hidden rounded-[26px] border border-[#144685]/10 bg-white shadow-sm">
              <img
                src={current.patientImage}
                srcSet={getResponsiveWebpSrcSet(current.patientImage)}
                sizes="(max-width: 1023px) 92vw, 340px"
                width={760}
                height={520}
                alt={current.patientName}
                loading="lazy"
                decoding="async"
                className="h-64 w-full object-cover object-top"
              />
              <div className="p-5">
                <p className="text-sm leading-relaxed italic text-[#0F2442]">{current.quote}</p>
                <div className="mt-2 text-xs font-bold text-[#1E5CA8]">— {current.patientName}</div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous case study"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#144685]/20 bg-white text-[#144685] hover:bg-[#F4F8FD]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="font-display text-sm font-bold text-[#0F2442]">
                  {String(activeIdx + 1).padStart(2, '0')}/{String(cases.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next case study"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#144685] text-white hover:bg-[#1E5CA8]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { clinicConfig } from '../config/clinicConfig';

function OdometerStat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const duration = 900;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(value * eased));
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          }
        };
        rafId = requestAnimationFrame(tick);
      },
      { rootMargin: '-40px 0px' }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, prefersReduced]);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/15 bg-white/12 p-5 transition-colors hover:bg-white/16 lg:bg-white/10 lg:backdrop-blur-md sm:p-6"
    >
      <div className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
        {display.toLocaleString('en-US')}
        <span className="text-[#E1FC69]">{suffix}</span>
      </div>
      <div className="mt-2 text-sm font-medium text-sky-100/85">{label}</div>
    </div>
  );
}

export function AboutBanner() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-8 sm:px-8 sm:py-12">
      <div className="relative overflow-hidden rounded-[32px] bg-[#12417D] text-white shadow-[0_24px_70px_rgba(18,65,125,0.2)]">
        {/* Clinic operatory interior under rich royal-blue duotone gradient overlay */}
        <img
          src="/images/about-clinic-bg-1280.webp"
          srcSet="/images/about-clinic-bg-640.webp 640w, /images/about-clinic-bg-1280.webp 1280w"
          sizes="(max-width: 768px) 94vw, 1280px"
          width={1280}
          height={714}
          alt={`${clinicConfig.brand.name} luxury clinical suite interior`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#12417D]/92 via-[#144685]/88 to-[#1E5CA8]/82" />

        <div className="relative flex flex-col justify-between gap-12 p-7 sm:p-12 lg:p-14">
          {/* Top Row */}
          <div className="flex flex-col-reverse justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[46px]">
                {clinicConfig.brand.aboutHeading}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-sky-100/85 sm:text-lg">
                {clinicConfig.brand.aboutCopy}
              </p>
            </div>

            <div className="shrink-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#E1FC69] uppercase lg:backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E1FC69]" />
                ABOUT US
              </span>
            </div>
          </div>

          {/* Bottom 4-Column Rolling Odometer Stat Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {clinicConfig.stats.map((stat) => (
              <OdometerStat
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

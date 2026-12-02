import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Heart,
  Microscope,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { BrandMark } from './BrandMark';

const DesktopHero = lazy(() => import('./DesktopHero'));

function MobileHero() {
  const { scrollToConsultation } = useClinic();

  return (
    <section className="relative px-2.5 pt-2.5 pb-8 sm:px-6 sm:pt-5">
      <div className="mx-auto max-w-[540px]">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-b from-[#2F6DC0] via-[#539AE4] to-[#76B5F0] pt-20 text-white shadow-[0_18px_42px_rgba(20,70,133,0.18)]">
          <div className="relative px-5">
            {/* Top Kicker Pill */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#144685]/55 px-3.5 py-1.5 text-[11px] font-semibold text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-[#E1FC69]" />
              <span>Advanced Dental Care</span>
            </div>

            {/* Display Headline + Inline Smile Underline & Social Proof Pill */}
            <h1 className="font-display mt-4 text-[34px] leading-[1.06] font-extrabold tracking-[-0.03em] text-white sm:text-[42px]">
              Restore Your
              <br />
              <span className="inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-2">
                <span>True</span>
                <span className="relative inline-block text-[#67E8F9]">
                  Smile
                  <svg
                    viewBox="0 0 120 14"
                    fill="none"
                    className="absolute -bottom-1.5 left-0 w-full text-[#67E8F9]"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10C34 3 82 2 117 7"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="inline-flex items-center rounded-full border border-white/30 bg-white/20 p-1">
                  <span className="flex -space-x-2">
                    {clinicConfig.avatars.map((src, idx) => (
                      <img
                        key={src}
                        src={src}
                        alt={`Verified patient ${idx + 1}`}
                        width={24}
                        height={24}
                        decoding="async"
                        className="h-6 w-6 rounded-full border-[1.5px] border-[#5CA0E6] object-cover"
                      />
                    ))}
                  </span>
                  <span className="ml-1.5 rounded-full bg-white px-2 py-0.5 text-[10px] font-extrabold text-[#0F2442]">
                    {clinicConfig.brand.socialProofCount}
                  </span>
                </span>
              </span>
            </h1>

            {/* Subcopy */}
            <p className="mt-4 max-w-[330px] text-sm leading-relaxed text-white/95">
              {clinicConfig.brand.heroSubcopy}
            </p>

            {/* Dual CTA Pills */}
            <div className="mt-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollToConsultation()}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-xs font-bold text-[#0F2442] shadow-md transition-transform active:scale-95"
              >
                <Calendar className="h-3.5 w-3.5 text-[#144685]" />
                <span>Book Visit</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <Link
                to="/services"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/45 bg-white/15 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/25"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#144685]">
                  <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                </span>
                <span>Our Treatments</span>
              </Link>
            </div>
          </div>

          {/* Side-by-Side Layered Visual Stage + Soft White Ground Wave */}
          <div className="relative mt-6 pt-3">
            <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-28 rounded-t-[48%] bg-gradient-to-b from-[#EDF5FC] to-[#F7FBFF]" />

            <div className="relative flex items-end justify-between px-3">
              {/* Left: Celebrating Patient Cutout (Primary Mobile LCP) */}
              <div className="relative z-10 w-[52%] shrink-0">
                <img
                  src="/images/hero-happy-patient-420.webp"
                  srcSet="/images/hero-happy-patient-420.webp 420w, /images/hero-happy-patient-720.webp 720w"
                  sizes="(max-width: 640px) 52vw, 270px"
                  width={420}
                  height={495}
                  fetchPriority="high"
                  decoding="async"
                  alt={`Happy ${clinicConfig.brand.name} patient celebrating her new smile`}
                  className="h-[225px] w-full object-contain object-bottom"
                />
              </div>

              {/* Right: Floating 98% Card + Miniature Implant Crew */}
              <div className="relative z-20 -ml-6 flex w-[54%] flex-col items-end">
                <div className="mr-1 mb-2 rounded-[18px] border border-white/80 bg-white/96 px-3 py-2 text-[#0F2442] shadow-md">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E1FC69] text-[#111827]">
                      <BrandMark className="h-4 w-4" strokeColor="#144685" accentColor="#E1FC69" />
                    </div>
                    <div>
                      <div className="font-display text-base leading-none font-extrabold text-[#144685]">
                        {clinicConfig.brand.heroBadgeStat}
                      </div>
                      <div className="mt-0.5 text-[9.5px] leading-tight font-semibold text-[#4B607F]">
                        {clinicConfig.brand.heroBadgeLabel}
                      </div>
                    </div>
                  </div>
                </div>

                <img
                  src="/images/hero-implant-crew-340.webp"
                  srcSet="/images/hero-implant-crew-340.webp 340w, /images/hero-implant-crew-440.webp 440w, /images/hero-implant-crew-880.webp 880w"
                  sizes="(max-width: 640px) 52vw, 280px"
                  width={340}
                  height={277}
                  decoding="async"
                  alt="Luxury 3D dental implant crown maintained by miniature precision technicians"
                  className="h-[170px] w-full object-contain object-bottom"
                />
              </div>
            </div>

            {/* 3-Column Trust Strip inside bottom white surface */}
            <div className="relative z-30 border-t border-[#144685]/8 bg-[#F4F8FD] px-4 py-4 text-[#0F2442]">
              <div className="grid grid-cols-3 gap-2">
                <div className="flex items-center justify-center gap-1.5 border-r border-[#144685]/10 pr-1">
                  <BrandMark className="h-5 w-5 shrink-0" strokeColor="#144685" accentColor="#E1FC69" />
                  <span className="text-[10.5px] leading-tight font-semibold text-[#0F2442]">
                    Expert Dentists
                  </span>
                </div>
                <div className="flex items-center justify-center gap-1.5 border-r border-[#144685]/10 px-1">
                  <Microscope className="h-4 w-4 shrink-0 text-[#144685]" />
                  <span className="text-[10.5px] leading-tight font-semibold text-[#0F2442]">
                    Modern Technology
                  </span>
                </div>
                <div className="flex items-center justify-center gap-1.5 pl-1">
                  <Heart className="h-4 w-4 shrink-0 text-[#144685]" />
                  <span className="text-[10.5px] leading-tight font-semibold text-[#0F2442]">
                    Personalized Care
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Primary Royal-Blue CTA Button */}
        <div className="mt-3.5 px-1">
          <button
            type="button"
            onClick={() => scrollToConsultation()}
            className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#144685] py-4 text-sm font-bold text-white shadow-[0_12px_26px_rgba(20,70,133,0.22)] transition-transform active:scale-[0.99]"
          >
            <Calendar className="h-4 w-4 text-[#E1FC69]" />
            <span>Book Visit</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export function HeroSection() {
  const isDesktop = useIsDesktop(1024);
  if (!isDesktop) return <MobileHero />;
  return (
    <Suspense fallback={<div className="h-[680px] px-6 pt-5 pb-16" aria-hidden="true" />}>
      <DesktopHero />
    </Suspense>
  );
}

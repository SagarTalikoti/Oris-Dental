import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Heart,
  Microscope,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { BrandMark } from './BrandMark';

export function HeroSection() {
  const { scrollToConsultation } = useClinic();
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const imgTranslateX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const imgTranslateY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const badgeParallaxY = useTransform(scrollYProgress, [0, 1], [0, -34]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative px-2.5 pt-2.5 pb-8 sm:px-6 sm:pt-5 sm:pb-16"
    >
      {/* ===================== MOBILE HERO (< lg) ===================== */}
      <div className="mx-auto max-w-[540px] lg:hidden">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-b from-[#2F6DC0] via-[#539AE4] to-[#76B5F0] pt-20 text-white shadow-[0_22px_60px_rgba(20,70,133,0.2)]">
          {/* Ambient glow */}
          <div className="pointer-events-none absolute -top-16 right-0 h-56 w-56 rounded-full bg-[#38BDF8]/25 blur-3xl" />

          <div className="relative px-5">
            {/* Top Kicker Pill */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#144685]/45 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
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
                <span className="inline-flex items-center rounded-full border border-white/30 bg-white/18 p-1 backdrop-blur-md">
                  <span className="flex -space-x-2">
                    {clinicConfig.avatars.map((src, idx) => (
                      <img
                        key={src}
                        src={src}
                        alt={`Verified patient ${idx + 1}`}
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
            <p className="mt-4 max-w-[330px] text-sm leading-relaxed text-white/90">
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
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/45 bg-white/12 px-4 py-3 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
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
            {/* Soft curved ice-white ground stage at bottom */}
            <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-28 rounded-t-[48%] bg-gradient-to-b from-[#EDF5FC]/95 to-[#F7FBFF]" />

            <div className="relative flex items-end justify-between px-3">
              {/* Left: Celebrating Patient Cutout */}
              <div className="relative z-10 w-[52%] shrink-0">
                <img
                  src="/images/hero-happy-patient.png"
                  alt={`Happy ${clinicConfig.brand.name} patient celebrating her new smile`}
                  className="h-[225px] w-full object-contain object-bottom drop-shadow-[0_10px_24px_rgba(20,70,133,0.18)]"
                />
              </div>

              {/* Right: Floating 98% Card + Miniature Implant Crew */}
              <div className="relative z-20 -ml-6 flex w-[54%] flex-col items-end">
                {/* 98% Badge Card */}
                <div className="mr-1 mb-2 rounded-[18px] border border-white/80 bg-white/95 px-3 py-2 text-[#0F2442] shadow-[0_12px_28px_rgba(15,36,66,0.14)] backdrop-blur-md">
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
                  src="/images/hero-implant-crew.png"
                  alt="Luxury 3D dental implant crown maintained by miniature precision technicians"
                  className="h-[170px] w-full object-contain object-bottom drop-shadow-[0_12px_24px_rgba(20,70,133,0.16)]"
                />
              </div>
            </div>

            {/* 3-Column Trust Strip inside bottom white surface */}
            <div className="relative z-30 border-t border-[#144685]/8 bg-[#F4F8FD]/95 px-4 py-4 text-[#0F2442] backdrop-blur-md">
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
            className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#144685] py-4 text-sm font-bold text-white shadow-[0_14px_32px_rgba(20,70,133,0.24)] transition-transform active:scale-[0.99]"
          >
            <Calendar className="h-4 w-4 text-[#E1FC69]" />
            <span>Book Visit</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* ===================== DESKTOP HERO (lg+) ===================== */}
      <div className="relative mx-auto hidden max-w-[1400px] overflow-visible lg:block">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#6CA6E8] via-[#71AEEC] to-[#76B5F0] pt-32 text-white shadow-[0_28px_80px_rgba(20,70,133,0.18)]">
          {/* Subtle ambient radial light inside hero */}
          <div className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
          <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#38BDF8]/25 blur-3xl" />

          {/* Organic inward top-center subtle architectural curve */}
          <svg
            viewBox="0 0 360 32"
            fill="none"
            className="pointer-events-none absolute top-0 left-1/2 h-7 w-72 -translate-x-1/2 text-[#F2FAF9]"
            aria-hidden="true"
          >
            <path
              d="M0 0C72 0 110 26 180 26C250 26 288 0 360 0H0Z"
              fill="currentColor"
              fillOpacity="0.22"
            />
          </svg>

          <div className="relative grid grid-cols-12 items-end gap-4 px-14">
            {/* LEFT COLUMN */}
            <div className="col-span-6 flex flex-col justify-between pb-0">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="font-display text-[58px] leading-[1.04] font-extrabold tracking-[-0.03em] text-white xl:text-[68px]">
                  Restore Your
                  <br />
                  <span className="inline-flex max-w-full flex-wrap items-center gap-x-4 gap-y-2.5">
                    <span>True Smile</span>
                    {/* Inline overlapping real patient avatars + +2k pill */}
                    <span className="inline-flex max-w-full items-center rounded-full border border-white/35 bg-white/18 p-1.5 backdrop-blur-md">
                      <span className="flex -space-x-2.5">
                        {clinicConfig.avatars.map((src, idx) => (
                          <img
                            key={src}
                            src={src}
                            alt={`Verified patient ${idx + 1}`}
                            className="h-10 w-10 rounded-full border-2 border-[#72AFEC] object-cover"
                          />
                        ))}
                      </span>
                      <span className="ml-2 rounded-full bg-white px-2.5 py-1 text-sm font-bold tracking-tight text-[#0F2442]">
                        {clinicConfig.brand.socialProofCount}
                      </span>
                    </span>
                  </span>
                </h1>

                <p className="mt-5 max-w-md text-lg leading-relaxed text-white/90">
                  {clinicConfig.brand.heroSubcopy}
                </p>
              </motion.div>

              {/* Bottom-left anchor: Joyful woman cutout + 98% tooth floating stat card */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative mt-10 flex items-end justify-start"
              >
                <div className="relative h-[295px] w-[285px] shrink-0">
                  <img
                    src="/images/hero-happy-patient.png"
                    alt={`Happy ${clinicConfig.brand.name} patient celebrating her new smile`}
                    className="h-full w-full object-contain object-bottom drop-shadow-[0_12px_28px_rgba(20,70,133,0.18)]"
                  />
                </div>

                {/* Floating white tooth-silhouette stat card */}
                <motion.div
                  style={{ y: prefersReduced ? 0 : badgeParallaxY }}
                  className="relative -ml-6 mb-12 rounded-[24px] border border-white/70 bg-white/95 px-5 py-4 text-[#0F2442] shadow-[0_18px_40px_rgba(15,36,66,0.16)] backdrop-blur-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E1FC69] text-[#111827]">
                      <BrandMark className="h-6 w-6" strokeColor="#144685" accentColor="#E1FC69" />
                    </div>
                    <div>
                      <div className="font-display text-2xl leading-none font-extrabold tracking-tight text-[#144685]">
                        {clinicConfig.brand.heroBadgeStat}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[#4B607F]">
                        {clinicConfig.brand.heroBadgeLabel}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* RIGHT COLUMN: Giant glossy dental implant & miniature technicians */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative col-span-6 flex items-end justify-end"
            >
              <motion.div
                style={
                  prefersReduced
                    ? undefined
                    : {
                        rotateX: tiltRotateX,
                        rotateY: tiltRotateY,
                        x: imgTranslateX,
                        y: imgTranslateY,
                        transformPerspective: 1000,
                      }
                }
                className="relative -mr-6 w-full max-w-[620px]"
              >
                <img
                  src="/images/hero-implant-crew.png"
                  alt="Luxury 3D dental implant crown maintained by miniature precision technicians"
                  className="h-[500px] w-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(20,70,133,0.2)]"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom-Center Overlapping Circular Chartreuse CTA Badge */}
        <div className="relative z-20 -mt-[58px] flex justify-center">
          <button
            type="button"
            onClick={() => scrollToConsultation()}
            aria-label="Book your consultation"
            className="group relative flex h-[116px] w-[116px] cursor-pointer items-center justify-center rounded-full bg-[#E1FC69] text-[#111827] shadow-[0_18px_40px_rgba(20,70,133,0.24)] ring-4 ring-[#F2FAF9] transition-transform duration-300 hover:scale-[1.08] focus:outline-none focus-visible:ring-[#144685]"
          >
            {/* Continuously rotating circular SVG text */}
            <svg
              viewBox="0 0 120 120"
              className="h-full w-full animate-[spin_14s_linear_infinite] group-hover:animate-[spin_6s_linear_infinite]"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="hero-cta-circle-path"
                  d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
                />
              </defs>
              <text
                fill="#111827"
                fontSize="6.4"
                fontWeight="700"
                letterSpacing="1.05"
                className="uppercase"
              >
                <textPath href="#hero-cta-circle-path" startOffset="0%">
                  BOOK YOUR CONSULTATION • BOOK YOUR CONSULTATION •
                </textPath>
              </text>
            </svg>
            <span className="absolute flex h-10 w-10 items-center justify-center rounded-full bg-[#111827] text-[#E1FC69] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-5 w-5 stroke-[2.4]" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

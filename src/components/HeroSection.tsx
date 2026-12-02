import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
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
      className="relative px-3 pt-3 pb-14 sm:px-6 sm:pt-5 sm:pb-16"
    >
      {/* Curved Sky-Blue Hero Frame */}
      <div className="relative mx-auto max-w-[1400px] overflow-visible">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#6CA6E8] via-[#71AEEC] to-[#76B5F0] pt-24 text-white shadow-[0_28px_80px_rgba(20,70,133,0.18)] sm:pt-28 lg:pt-32">
          {/* Subtle ambient radial light inside hero */}
          <div className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
          <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#38BDF8]/25 blur-3xl" />

          {/* Organic inward top-center subtle architectural curve */}
          <svg
            viewBox="0 0 360 32"
            fill="none"
            className="pointer-events-none absolute top-0 left-1/2 hidden h-7 w-72 -translate-x-1/2 text-[#F2FAF9] lg:block"
            aria-hidden="true"
          >
            <path d="M0 0C72 0 110 26 180 26C250 26 288 0 360 0H0Z" fill="currentColor" fillOpacity="0.22" />
          </svg>

          <div className="relative grid items-end gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:gap-4 lg:px-14">
            {/* LEFT COLUMN */}
            <div className="flex flex-col justify-between lg:col-span-6 lg:pb-0">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="font-display text-[38px] leading-[1.04] font-extrabold tracking-[-0.03em] text-white sm:text-[58px] xl:text-[68px]">
                  Restore Your
                  <br />
                  <span className="inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-2.5 sm:gap-x-4">
                    <span>True Smile</span>
                    {/* Inline overlapping real patient avatars + +2k pill */}
                    <span className="inline-flex max-w-full items-center rounded-full border border-white/35 bg-white/18 p-1 backdrop-blur-md sm:p-1.5">
                      <span className="flex -space-x-2 sm:-space-x-2.5">
                        {clinicConfig.avatars.map((src, idx) => (
                          <img
                            key={src}
                            src={src}
                            alt={`Verified patient ${idx + 1}`}
                            className="h-7 w-7 rounded-full border-2 border-[#72AFEC] object-cover sm:h-10 sm:w-10"
                          />
                        ))}
                      </span>
                      <span className="ml-1.5 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold tracking-tight text-[#0F2442] sm:ml-2 sm:px-2.5 sm:py-1 sm:text-sm">
                        {clinicConfig.brand.socialProofCount}
                      </span>
                    </span>
                  </span>
                </h1>

                <p className="mt-5 max-w-md text-base leading-relaxed text-white/90 sm:text-lg">
                  {clinicConfig.brand.heroSubcopy}
                </p>
              </motion.div>

              {/* Bottom-left anchor: Joyful woman cutout + 98% tooth floating stat card */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative mt-8 flex items-end justify-start sm:mt-10"
              >
                <div className="relative h-[230px] w-[240px] shrink-0 sm:h-[295px] sm:w-[285px]">
                  <img
                    src="/images/hero-happy-patient.png"
                    alt={`Happy ${clinicConfig.brand.name} patient celebrating her new smile`}
                    className="h-full w-full object-contain object-bottom drop-shadow-[0_12px_28px_rgba(20,70,133,0.18)]"
                  />
                </div>

                {/* Floating white tooth-silhouette stat card */}
                <motion.div
                  style={{ y: prefersReduced ? 0 : badgeParallaxY }}
                  className="relative -ml-10 mb-6 max-w-[185px] rounded-[22px] border border-white/70 bg-white/95 px-4 py-3 text-[#0F2442] shadow-[0_18px_40px_rgba(15,36,66,0.16)] backdrop-blur-md sm:-ml-6 sm:mb-12 sm:max-w-none sm:rounded-[24px] sm:px-5 sm:py-4"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E1FC69] text-[#111827] sm:h-11 sm:w-11 sm:rounded-2xl">
                      <BrandMark className="h-5 w-5 sm:h-6 sm:w-6" strokeColor="#144685" accentColor="#E1FC69" />
                    </div>
                    <div>
                      <div className="font-display text-xl leading-none font-extrabold tracking-tight text-[#144685] sm:text-2xl">
                        {clinicConfig.brand.heroBadgeStat}
                      </div>
                      <div className="mt-1 text-[11px] leading-tight font-semibold text-[#4B607F] sm:text-xs">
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
              className="relative flex items-end justify-center lg:col-span-6 lg:justify-end"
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
                className="relative w-full max-w-[620px] lg:-mr-6"
              >
                <img
                  src="/images/hero-implant-crew.png"
                  alt="Luxury 3D dental implant crown maintained by miniature precision technicians"
                  className="h-[300px] w-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(20,70,133,0.2)] sm:h-[420px] lg:h-[500px]"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom-Center Overlapping Circular Chartreuse CTA Badge */}
        <div className="relative z-20 -mt-14 flex justify-center sm:-mt-[58px]">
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

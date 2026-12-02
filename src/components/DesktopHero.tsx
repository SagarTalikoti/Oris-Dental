import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { BrandMark } from './BrandMark';

export default function DesktopHero() {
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
      className="relative px-6 pt-5 pb-16"
    >
      <div className="relative mx-auto max-w-[1400px] overflow-visible">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#6CA6E8] via-[#71AEEC] to-[#76B5F0] pt-32 text-white shadow-[0_28px_80px_rgba(20,70,133,0.18)]">
          <div className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
          <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#38BDF8]/25 blur-3xl" />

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
              <div>
                <h1 className="font-display text-[58px] leading-[1.04] font-extrabold tracking-[-0.03em] text-white xl:text-[68px]">
                  Restore Your
                  <br />
                  <span className="inline-flex max-w-full flex-wrap items-center gap-x-4 gap-y-2.5">
                    <span>True Smile</span>
                    <span className="inline-flex max-w-full items-center rounded-full border border-white/35 bg-white/18 p-1.5 backdrop-blur-md">
                      <span className="flex -space-x-2.5">
                        {clinicConfig.avatars.map((src, idx) => (
                          <img
                            key={src}
                            src={src}
                            alt={`Verified patient ${idx + 1}`}
                            width={40}
                            height={40}
                            decoding="async"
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
              </div>

              {/* Bottom-left anchor */}
              <div className="relative mt-10 flex items-end justify-start">
                <div className="relative h-[295px] w-[285px] shrink-0">
                  <img
                    src="/images/hero-happy-patient-720.webp"
                    srcSet="/images/hero-happy-patient-420.webp 420w, /images/hero-happy-patient-720.webp 720w"
                    sizes="285px"
                    width={720}
                    height={848}
                    decoding="async"
                    alt={`Happy ${clinicConfig.brand.name} patient celebrating her new smile`}
                    className="h-full w-full object-contain object-bottom drop-shadow-[0_12px_28px_rgba(20,70,133,0.18)]"
                  />
                </div>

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
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="relative col-span-6 flex items-end justify-end">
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
                  src="/images/hero-implant-crew-880.webp"
                  srcSet="/images/hero-implant-crew-440.webp 440w, /images/hero-implant-crew-880.webp 880w"
                  sizes="620px"
                  width={880}
                  height={716}
                  fetchPriority="high"
                  decoding="async"
                  alt="Luxury 3D dental implant crown maintained by miniature precision technicians"
                  className="h-[500px] w-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(20,70,133,0.2)]"
                />
              </motion.div>
            </div>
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
            <svg
              viewBox="0 0 120 120"
              className="animate-spin-slow h-full w-full"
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

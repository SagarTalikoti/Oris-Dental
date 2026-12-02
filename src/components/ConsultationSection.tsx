import { useEffect, useRef, useState, type RefObject } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { useIsDesktop } from '../hooks/useIsDesktop';

function DesktopFloatingRenders({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const leftFloatY = useTransform(scrollYProgress, [0, 1], [35, -45]);
  const rightFloatY = useTransform(scrollYProgress, [0, 1], [-30, 40]);

  return (
    <>
      <motion.img
        src="/images/float-aligners.webp"
        alt=""
        aria-hidden="true"
        width={480}
        height={480}
        loading="lazy"
        decoding="async"
        style={{ y: prefersReduced ? 0 : leftFloatY }}
        className="absolute top-6 -left-10 h-56 w-56 object-contain opacity-90 [mask-image:radial-gradient(closest-side_at_50%_50%,#000_55%,transparent_96%)] xl:left-4 xl:h-64 xl:w-64"
      />
      <motion.img
        src="/images/float-crystal-tooth.webp"
        alt=""
        aria-hidden="true"
        width={480}
        height={480}
        loading="lazy"
        decoding="async"
        style={{ y: prefersReduced ? 0 : rightFloatY }}
        className="absolute right-2 bottom-6 h-56 w-56 object-contain opacity-90 [mask-image:radial-gradient(closest-side_at_50%_50%,#000_55%,transparent_96%)] xl:right-8 xl:h-64 xl:w-64"
      />
    </>
  );
}

export function ConsultationSection() {
  const { bookingPrefill } = useClinic();
  const isDesktop = useIsDesktop(1024);
  const sectionRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(clinicConfig.services[0].title);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [preferredDate, setPreferredDate] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (bookingPrefill.service) {
      setService(bookingPrefill.service);
    }
  }, [bookingPrefill]);

  useEffect(() => {
    if (!serviceOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServiceOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServiceOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [serviceOpen]);

  const estimatedCost = bookingPrefill.estimateSummary || 'Standard consultation';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || submitting) return;

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: clinicConfig.web3formsAccessKey,
          subject: `New Consultation Request - ${clinicConfig.name}`,
          name: name.trim(),
          phone: phone.trim(),
          service,
          preferredDate: preferredDate || 'Flexible',
          estimatedCost,
        }),
      });

      const result = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message || 'Unable to submit your request right now. Please try again or confirm via WhatsApp.'
        );
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Network error while sending your request. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummaryUrl = `https://wa.me/${clinicConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${clinicConfig.name}, I would like to confirm my consultation request:\n` +
      `• Name: ${name.trim() || 'Patient'}\n` +
      `• Phone: ${phone.trim() || 'N/A'}\n` +
      `• Service: ${service}\n` +
      `• Preferred Date: ${preferredDate || 'Flexible'}\n` +
      `• Estimated Cost: ${estimatedCost}`
  )}`;

  return (
    <section
      id="consultation"
      ref={sectionRef}
      className="section-lazy relative bg-white py-20 sm:py-28"
    >
      {/* Decorative background & floating parallax renders clipped safely without clipping dropdown */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Subtle radial ice-blue ambient glows (desktop only to reduce mobile overdraw) */}
        <div className="hidden lg:block absolute top-10 -left-24 h-80 w-80 rounded-full bg-[#38BDF8]/12 blur-3xl" />
        <div className="hidden lg:block absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#6CA6E8]/15 blur-3xl" />

        {/* Floating Parallax 3D Renders (desktop only) */}
        {isDesktop && <DesktopFloatingRenders sectionRef={sectionRef} />}
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-8">
        <div className="text-center">
          <span className="text-xs font-bold tracking-[0.2em] text-[#1E5CA8] uppercase">
            CONSULTATION
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F2442] sm:text-5xl">
            Book your first step
          </h2>
          <p className="mt-4 text-base text-[#4B607F] sm:text-lg">
            Reserve a private 3D diagnostic consultation at {clinicConfig.name}.
          </p>

          {bookingPrefill.estimateSummary && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#E1FC69] px-4 py-1.5 text-xs font-bold text-[#111827]">
              <span>Pre-filled estimate: {bookingPrefill.estimateSummary}</span>
            </div>
          )}
        </div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-12 rounded-[28px] border border-[#144685]/15 bg-[#F4F8FD] p-7 text-center shadow-sm sm:p-9"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E1FC69] text-[#111827]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="font-display mt-4 text-2xl font-bold text-[#0F2442]">
              Private consultation requested
            </h3>
            <p className="mt-2 text-sm text-[#4B607F]">
              We received your request and our clinical concierge will follow up shortly.
            </p>

            {/* Booking Summary */}
            <div className="mx-auto mt-6 max-w-lg rounded-2xl border border-[#144685]/10 bg-white p-5 text-left text-sm shadow-xs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <div className="text-[11px] font-bold tracking-wider text-[#4B607F] uppercase">Patient</div>
                  <div className="mt-0.5 font-semibold text-[#0F2442]">{name}</div>
                </div>
                <div>
                  <div className="text-[11px] font-bold tracking-wider text-[#4B607F] uppercase">Phone</div>
                  <div className="mt-0.5 font-semibold text-[#0F2442]">{phone}</div>
                </div>
                <div>
                  <div className="text-[11px] font-bold tracking-wider text-[#4B607F] uppercase">Service</div>
                  <div className="mt-0.5 font-semibold text-[#144685]">{service}</div>
                </div>
                <div>
                  <div className="text-[11px] font-bold tracking-wider text-[#4B607F] uppercase">Preferred Date</div>
                  <div className="mt-0.5 font-semibold text-[#0F2442]">{preferredDate || 'Flexible'}</div>
                </div>
              </div>
              {bookingPrefill.estimateSummary && (
                <div className="mt-3 border-t border-[#144685]/10 pt-3">
                  <div className="text-[11px] font-bold tracking-wider text-[#4B607F] uppercase">
                    Estimated Cost
                  </div>
                  <div className="mt-0.5 font-semibold text-[#144685]">{bookingPrefill.estimateSummary}</div>
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappSummaryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(22,163,74,0.28)] transition-all hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Confirm faster on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setErrorMsg(null);
                }}
                className="cursor-pointer rounded-full border border-[#144685]/20 bg-white px-5 py-3.5 text-sm font-semibold text-[#144685] hover:bg-[#E8F1FA]"
              >
                Edit details
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-12">
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
              <div>
                <label htmlFor="consult-name" className="block text-xs font-semibold text-[#4B607F]">
                  Your name
                </label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  disabled={submitting}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-2 w-full border-b-2 border-[#DCE7F4] bg-transparent py-3 text-base font-medium text-[#0F2442] placeholder:text-[#94A3B8] focus:border-[#144685] focus:outline-none disabled:opacity-60"
                />
              </div>

              <div>
                <label htmlFor="consult-phone" className="block text-xs font-semibold text-[#4B607F]">
                  Phone number
                </label>
                <input
                  id="consult-phone"
                  type="tel"
                  required
                  disabled={submitting}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your phone number"
                  className="mt-2 w-full border-b-2 border-[#DCE7F4] bg-transparent py-3 text-base font-medium text-[#0F2442] placeholder:text-[#94A3B8] focus:border-[#144685] focus:outline-none disabled:opacity-60"
                />
              </div>

              {/* Custom Luxury Service Dropdown (names only) */}
              <div ref={dropdownRef} className="relative">
                <label id="consult-service-label" className="block text-xs font-semibold text-[#4B607F]">
                  Service
                </label>
                <button
                  type="button"
                  disabled={submitting}
                  aria-labelledby="consult-service-label"
                  aria-haspopup="listbox"
                  aria-expanded={serviceOpen}
                  onClick={() => setServiceOpen((prev) => !prev)}
                  className={`mt-2 flex w-full cursor-pointer items-center justify-between border-b-2 bg-transparent py-3 text-left transition-colors focus:outline-none disabled:opacity-60 ${
                    serviceOpen ? 'border-[#144685]' : 'border-[#DCE7F4] hover:border-[#93C5FD]'
                  }`}
                >
                  <span className="text-base font-medium text-[#0F2442]">{service}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#144685] transition-transform duration-200 ${
                      serviceOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {serviceOpen && (
                    <motion.div
                      role="listbox"
                      aria-labelledby="consult-service-label"
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-[20px] border border-[#144685]/12 bg-white/98 p-1.5 shadow-[0_24px_60px_rgba(15,36,66,0.16)] backdrop-blur-xl"
                    >
                      {clinicConfig.services.map((s) => {
                        const selected = s.title === service;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => {
                              setService(s.title);
                              setServiceOpen(false);
                            }}
                            className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                              selected
                                ? 'bg-[#144685] text-white shadow-xs'
                                : 'text-[#0F2442] hover:bg-[#F4F8FD]'
                            }`}
                          >
                            <span className="text-sm font-semibold">{s.title}</span>
                            {selected && (
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E1FC69] text-[#111827]">
                                <Check className="h-3 w-3 stroke-[3]" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div>
                <label htmlFor="consult-date" className="block text-xs font-semibold text-[#4B607F]">
                  Preferred date
                </label>
                <div className="relative mt-2">
                  <input
                    id="consult-date"
                    type="date"
                    disabled={submitting}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full border-b-2 border-[#DCE7F4] bg-transparent py-3 text-base font-medium text-[#0F2442] focus:border-[#144685] focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                <div className="flex items-center gap-2.5">
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                  <span>{errorMsg}</span>
                </div>
                <a
                  href={whatsappSummaryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Book on WhatsApp instead</span>
                </a>
              </div>
            )}

            <div className="mt-10 flex flex-col items-center gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#144685] px-9 py-4 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(20,70,133,0.22)] transition-all hover:bg-[#1E5CA8] disabled:cursor-not-allowed disabled:opacity-75"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-[#E1FC69]" />
                    <span>Sending request...</span>
                  </>
                ) : (
                  <>
                    <Calendar className="h-4 w-4 text-[#E1FC69]" />
                    <span>Send request</span>
                  </>
                )}
              </button>
              <p className="text-center text-xs text-[#4B607F]">
                By submitting, you agree to our Privacy Policy & encrypted clinical scheduling terms.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

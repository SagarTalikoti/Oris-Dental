import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle, Car, Clock } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { ConsultationSection } from '../components/ConsultationSection';

export function ContactPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="pt-28 sm:pt-32"
    >
      <section className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold tracking-[0.2em] text-[#1E5CA8] uppercase">
            CONTACT & LOCATIONS
          </span>
          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.03em] text-[#0F2442] sm:text-6xl">
            Private clinical studios built for calm precision.
          </h1>
          <p className="mt-4 text-base text-[#4B607F] sm:text-lg">
            Reach our clinical concierge by phone, WhatsApp, or schedule directly below.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={clinicConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#144685] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E5CA8]"
            >
              <Phone className="h-4 w-4 text-[#E1FC69]" />
              <span>Call {clinicConfig.contact.phone}</span>
            </a>
            <a
              href={clinicConfig.contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#E1FC69] px-6 py-3 text-sm font-bold text-[#111827]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>

        {/* Locations Grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {clinicConfig.locations.map((loc) => (
            <div
              key={loc.city}
              className="flex flex-col justify-between rounded-[28px] border border-[#144685]/12 bg-white p-7 shadow-sm"
            >
              <div>
                <span className="rounded-full bg-[#F4F8FD] px-3 py-1 text-xs font-bold text-[#144685]">
                  {loc.country}
                </span>
                <h2 className="font-display mt-4 text-2xl font-bold text-[#0F2442]">{loc.city}</h2>
                <div className="mt-4 space-y-3 text-sm text-[#4B607F]">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5CA8]" />
                    <span>{loc.address}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5CA8]" />
                    <span>{loc.hours}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Car className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5CA8]" />
                    <span>{loc.parking}</span>
                  </p>
                </div>
              </div>

              {/* Styled Studio Card Footer */}
              <div className="mt-6 overflow-hidden rounded-2xl bg-gradient-to-br from-[#6CA6E8]/25 via-[#F4F8FD] to-[#E1FC69]/20 p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-[#144685]">
                  <span>{loc.phone}</span>
                  <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-[#0F2442]">
                    By Appointment
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ConsultationSection />
    </motion.div>
  );
}

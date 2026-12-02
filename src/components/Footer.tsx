import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, X } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { BrandMark } from './BrandMark';

const LEGAL_DOCS: Record<string, { title: string; body: string }> = {
  privacy: {
    title: 'Privacy Policy',
    body: `${clinicConfig.brand.name} protects your personal and clinical data under HIPAA, UK GDPR, and UAE Federal Decree-Law standards. Digital 3D scans, photographs, and consultation inquiries are encrypted in transit and at rest, and never shared with third-party marketers.`,
  },
  terms: {
    title: 'Terms of Service',
    body: `Online estimates provided by the ${clinicConfig.brand.name} Interactive Treatment Calculator are indicative ranges based on standard clinical protocols. Final treatment plans and pricing are confirmed following an in-person 3D CBCT & intraoral evaluation.`,
  },
  cookies: {
    title: 'Cookie Policy',
    body: `We use essential session storage strictly for currency preferences and single-visit intro playback. No invasive cross-site advertising trackers are loaded.`,
  },
  consent: {
    title: 'Patient Consent & Clinical Disclaimer',
    body: `Before/After clinical photography depicts real ${clinicConfig.brand.name} restorative workflows. Individual outcomes vary depending on bone density, periodontal health, and adherence to clinical follow-up schedules.`,
  },
};

export function Footer() {
  const [activeLegal, setActiveLegal] = useState<string | null>(null);

  return (
    <footer className="relative mt-16 overflow-hidden rounded-t-[36px] bg-gradient-to-br from-[#184C8F] via-[#144685] to-[#0F3568] text-white">
      {/* Oversized translucent tooth watermark on bottom-left */}
      <div className="pointer-events-none absolute -bottom-16 -left-12 text-white/[0.06] select-none">
        <BrandMark variant="watermark" className="h-[340px] w-[340px] sm:h-[420px] sm:w-[420px]" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 pt-16 pb-10 sm:px-10 lg:px-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-9 w-9" strokeColor="#FFFFFF" accentColor="#E1FC69" />
              <span className="font-display text-2xl font-bold tracking-[-0.03em] text-white">
                {clinicConfig.brand.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-sky-100/80">
              {clinicConfig.brand.aboutCopy}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-sky-100 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#E1FC69]" />
              {clinicConfig.reviewsSummary.rating}/5 · {clinicConfig.reviewsSummary.totalReviews}+ Verified Patients
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-sky-200/75 uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/90">
              <li>
                <Link to="/about" className="transition-colors hover:text-[#E1FC69]">
                  About us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#E1FC69]">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/specialists" className="transition-colors hover:text-[#E1FC69]">
                  Specialists
                </Link>
              </li>
              <li>
                <Link to="/calculator" className="transition-colors hover:text-[#E1FC69]">
                  Calculator
                </Link>
              </li>
              <li>
                <Link to="/results" className="transition-colors hover:text-[#E1FC69]">
                  Results
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-sky-200/75 uppercase">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/90">
              <li>
                <a
                  href={clinicConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#E1FC69]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#E1FC69]" />
                  <span>{clinicConfig.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${clinicConfig.contact.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#E1FC69]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#E1FC69]" />
                  <span>{clinicConfig.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sky-100/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E1FC69]" />
                <span>
                  {clinicConfig.contact.primaryAddress}
                  <br />
                  <span className="text-xs text-sky-200/70">{clinicConfig.contact.secondaryAddress}</span>
                </span>
              </li>
            </ul>
          </div>

          {/* Visit Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-sky-200/75 uppercase">
              Visit Hours
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/90">
              {clinicConfig.contact.visitHours.map((row) => (
                <li key={row.day} className="flex items-center justify-between gap-4 border-b border-white/10 pb-1.5">
                  <span className="text-sky-100/75">{row.day}</span>
                  <span className="font-medium">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-sky-100/70 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {clinicConfig.brand.name}. All clinical rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {[
              { id: 'privacy', label: 'Privacy policy' },
              { id: 'terms', label: 'Terms of Service' },
              { id: 'cookies', label: 'Cookie policy' },
              { id: 'consent', label: 'Patient consent & disclaimer' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveLegal(item.id)}
                className="cursor-pointer transition-colors hover:text-[#E1FC69]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Legal Modal */}
      {activeLegal && LEGAL_DOCS[activeLegal] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2442]/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveLegal(null)}
        >
          <div
            className="w-full max-w-lg rounded-[28px] bg-white p-7 text-[#0F2442] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h4 className="font-display text-xl font-bold">{LEGAL_DOCS[activeLegal].title}</h4>
              <button
                type="button"
                onClick={() => setActiveLegal(null)}
                aria-label="Close legal dialog"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F4F8FD] text-[#0F2442] hover:bg-[#E6EFFA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#4B607F]">
              {LEGAL_DOCS[activeLegal].body}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}

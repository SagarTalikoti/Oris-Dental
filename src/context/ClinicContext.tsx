import React, { createContext, useContext, useState, useCallback } from 'react';
import { clinicConfig, CurrencyCode, formatCurrency } from '../config/clinicConfig';

export interface BookingPrefill {
  service?: string;
  doctorName?: string;
  estimateSummary?: string;
  notes?: string;
}

interface ClinicContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (amountUsd: number) => string;
  bookingPrefill: BookingPrefill;
  setBookingPrefill: (prefill: BookingPrefill) => void;
  scrollToConsultation: (prefill?: BookingPrefill) => void;
}

const ClinicContext = createContext<ClinicContextValue | null>(null);

export function ClinicProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});

  const formatPrice = useCallback(
    (amountUsd: number) => formatCurrency(amountUsd, currency),
    [currency]
  );

  const scrollToConsultation = useCallback((prefill?: BookingPrefill) => {
    if (prefill) {
      setBookingPrefill(prefill);
    }
    window.dispatchEvent(new CustomEvent('oris:force-mount-sections'));
    const el = document.getElementById('consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <ClinicContext.Provider
      value={{
        currency,
        setCurrency,
        formatPrice,
        bookingPrefill,
        setBookingPrefill,
        scrollToConsultation,
      }}
    >
      {children}
    </ClinicContext.Provider>
  );
}

export function useClinic() {
  const ctx = useContext(ClinicContext);
  if (!ctx) {
    throw new Error('useClinic must be used within ClinicProvider');
  }
  return ctx;
}

export function getServiceTitles(): string[] {
  return clinicConfig.services.map((s) => s.title);
}

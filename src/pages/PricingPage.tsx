import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Check } from 'lucide-react';
import { clinicConfig, CURRENCIES, CurrencyCode } from '../config/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { ConsultationSection } from '../components/ConsultationSection';

export function PricingPage() {
  const { currency, setCurrency, formatPrice, scrollToConsultation } = useClinic();
  const [emiMonths, setEmiMonths] = useState<6 | 12 | 24>(12);
  const [planBaseUsd, setPlanBaseUsd] = useState(3800);

  const monthlyUsd = planBaseUsd / emiMonths;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="pt-28 sm:pt-32"
    >
      <section className="mx-auto max-w-[1400px] px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-[0.2em] text-[#1E5CA8] uppercase">
            TRANSPARENT PRICING & 0% FINANCING
          </span>
          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.03em] text-[#0F2442] sm:text-6xl">
            Clear investment tiers
          </h1>
          <p className="mt-4 text-base text-[#4B607F] sm:text-lg">
            Flexible 0% APR installment plans available alongside personalized 3D treatment planning.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-1 rounded-full border border-[#144685]/12 bg-white p-1 shadow-xs">
              {(['USD', 'GBP', 'EUR', 'AED'] as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    currency === code
                      ? 'bg-[#144685] text-white'
                      : 'text-[#4B607F] hover:text-[#0F2442]'
                  }`}
                >
                  {CURRENCIES[code].label}
                </button>
              ))}
            </div>

            <Link
              to="/calculator"
              className="inline-flex items-center gap-2 rounded-full border border-[#144685]/20 bg-white px-5 py-2.5 text-xs font-bold text-[#144685] transition-colors hover:bg-[#F4F8FD]"
            >
              <span>Open 3D Smile Calculator</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {clinicConfig.pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative flex flex-col justify-between rounded-[30px] p-8 ${
                tier.popular
                  ? 'bg-gradient-to-b from-[#184C8F] to-[#144685] text-white shadow-xl'
                  : 'border border-[#144685]/12 bg-white text-[#0F2442] shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold tracking-wider uppercase ${
                      tier.popular ? 'text-[#E1FC69]' : 'text-[#1E5CA8]'
                    }`}
                  >
                    {tier.turnaround}
                  </span>
                  {tier.popular && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E1FC69] px-3 py-1 text-[11px] font-bold text-[#111827]">
                      <Award className="h-3.5 w-3.5" />
                      Most Popular
                    </span>
                  )}
                </div>

                <h2 className="font-display mt-4 text-2xl font-bold">{tier.name}</h2>
                <p className={`mt-1 text-sm ${tier.popular ? 'text-sky-100/80' : 'text-[#4B607F]'}`}>
                  {tier.subtitle}
                </p>

                <div className="font-display mt-6 text-4xl font-extrabold tracking-tight">
                  {formatPrice(tier.priceUsd)}
                </div>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          tier.popular
                            ? 'bg-[#E1FC69] text-[#111827]'
                            : 'bg-[#144685]/10 text-[#144685]'
                        }`}
                      >
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setPlanBaseUsd(tier.priceUsd);
                  scrollToConsultation({
                    estimateSummary: `${tier.name} package (${formatPrice(tier.priceUsd)})`,
                  });
                }}
                className={`mt-8 w-full cursor-pointer rounded-full py-3.5 text-sm font-bold transition-transform hover:scale-[1.01] ${
                  tier.popular
                    ? 'bg-[#E1FC69] text-[#111827]'
                    : 'bg-[#144685] text-white hover:bg-[#1E5CA8]'
                }`}
              >
                Select {tier.name}
              </button>
            </div>
          ))}
        </div>

        {/* 0% APR Monthly Installment Estimator */}
        <div className="mt-10 rounded-[28px] border border-[#144685]/12 bg-[#F4F8FD] p-6 sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold tracking-wider text-[#1E5CA8] uppercase">
                0% APR MONTHLY FINANCING
              </span>
              <h3 className="font-display mt-2 text-2xl font-bold text-[#0F2442]">
                Split your smile investment
              </h3>
              <p className="mt-2 text-sm text-[#4B607F]">
                Instant soft-check pre-qualification with zero interest over 6, 12, or 24 monthly installments.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-4">
              <div className="flex-1">
                <label htmlFor="pricing-emi-amount" className="text-xs font-semibold text-[#4B607F]">
                  Treatment total ({formatPrice(planBaseUsd)})
                </label>
                <input
                  id="pricing-emi-amount"
                  type="range"
                  min={590}
                  max={18000}
                  step={100}
                  value={planBaseUsd}
                  onChange={(e) => setPlanBaseUsd(Number(e.target.value))}
                  className="mt-2 w-full accent-[#144685]"
                />
              </div>

              <div className="flex gap-1.5 rounded-full bg-white p-1">
                {([6, 12, 24] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setEmiMonths(m)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold ${
                      emiMonths === m ? 'bg-[#144685] text-white' : 'text-[#4B607F]'
                    }`}
                  >
                    {m}m
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-5 text-center shadow-xs lg:col-span-3">
              <div className="text-xs font-semibold text-[#4B607F]">Estimated monthly</div>
              <div className="font-display mt-1 text-3xl font-extrabold text-[#144685]">
                {formatPrice(monthlyUsd)}
                <span className="text-sm font-medium text-[#4B607F]">/mo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConsultationSection />
    </motion.div>
  );
}

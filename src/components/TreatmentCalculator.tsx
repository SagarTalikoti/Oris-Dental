import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Rotate3d, Check, BadgeCheck, ArrowRight } from 'lucide-react';
import { clinicConfig, GoalOption, MethodOption } from '../config/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import type { ToothSpec } from './DentalArch3D';

const DentalArch3D = lazy(() => import('./DentalArch3D'));

function ComplexityGauge({ percentage }: { percentage: number }) {
  const clamped = Math.max(8, Math.min(100, percentage));
  const radius = 58;
  const circumference = Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;

  const level = clamped < 38 ? 'Low' : clamped < 70 ? 'Mid' : 'High';
  const strokeColor = clamped < 38 ? '#38BDF8' : clamped < 70 ? '#1E5CA8' : '#144685';

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-20 w-36 overflow-hidden">
        <svg viewBox="0 0 140 80" className="h-full w-full">
          <path
            d="M 12 72 A 58 58 0 0 1 128 72"
            fill="none"
            stroke="#E5EEF8"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <motion.path
            d="M 12 72 A 58 58 0 0 1 128 72"
            fill="none"
            stroke={strokeColor}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          />
        </svg>
        <div className="absolute inset-x-0 bottom-0 text-center">
          <span className="font-display text-lg font-extrabold text-[#0F2442]">{level}</span>
          <span className="ml-1 text-xs font-semibold text-[#4B607F]">({Math.round(clamped)}%)</span>
        </div>
      </div>
    </div>
  );
}

export function TreatmentCalculator({ compact = false }: { compact?: boolean }) {
  const { formatPrice, scrollToConsultation } = useClinic();
  const [goalId, setGoalId] = useState<GoalOption['id']>('replace');
  const [methodId, setMethodId] = useState<MethodOption['id']>('implants');
  const [isLoyaltyMember, setIsLoyaltyMember] = useState(true);
  const [selectedTeeth, setSelectedTeeth] = useState<number[]>([6, 11]);
  const [openBite, setOpenBite] = useState(false);
  const [hoveredTooth, setHoveredTooth] = useState<ToothSpec | null>(null);
  const [shouldLoad3D, setShouldLoad3D] = useState(compact);
  const archContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldLoad3D) return;
    const node = archContainerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldLoad3D(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad3D]);

  const selectedGoal = clinicConfig.calculator.goals.find((g) => g.id === goalId) ?? clinicConfig.calculator.goals[0];
  const selectedMethod = clinicConfig.calculator.methods.find((m) => m.id === methodId) ?? clinicConfig.calculator.methods[0];

  const handleGoalChange = (goal: GoalOption) => {
    setGoalId(goal.id);
    setMethodId(goal.defaultMethod);
  };

  const toggleTooth = (id: number) => {
    setSelectedTeeth((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const allSelected = selectedTeeth.length === 28;
  const toggleAllTeeth = () => {
    if (allSelected) {
      setSelectedTeeth([]);
    } else {
      setSelectedTeeth(Array.from({ length: 28 }, (_, i) => i + 1));
    }
  };

  const calculation = useMemo(() => {
    const count = Math.max(1, selectedTeeth.length);
    const rawMin = Math.min(selectedMethod.maxArchCapUsd, count * selectedMethod.baseCostPerToothUsd);
    const rawMax = Math.min(selectedMethod.maxArchCapUsd * 1.18, rawMin * 1.35 + 450);

    const discountMultiplier = isLoyaltyMember ? 1 - clinicConfig.brand.loyaltyDiscountRate : 1;
    const minCostUsd = rawMin * discountMultiplier;
    const maxCostUsd = rawMax * discountMultiplier;

    const complexity = Math.min(
      98,
      selectedGoal.complexityBase + selectedMethod.complexityBonus + Math.min(28, count * 2.5)
    );

    const estWeeksMin = Math.max(1, Math.round(selectedMethod.minWeeks + count * 0.35));
    const estWeeksMax = Math.max(estWeeksMin + 2, Math.round(selectedMethod.maxWeeks + count * 0.45));
    const durationText =
      estWeeksMax <= 6
        ? `${estWeeksMin}–${estWeeksMax} weeks`
        : `${Math.max(1, Math.round(estWeeksMin / 4))}–${Math.max(2, Math.round(estWeeksMax / 4))} months`;

    const durationRatio = Math.min(100, Math.round((estWeeksMax / 38) * 100));

    // Match 2 specialists dynamically based on method
    const preferredCat =
      methodId === 'implants'
        ? 'Implantology'
        : methodId === 'aligners'
          ? 'Orthodontics'
          : 'Aesthetic';
    const matchedDocs = clinicConfig.specialists
      .filter((d) => d.category === preferredCat)
      .slice(0, 2);

    const steps = selectedMethod.stepsTemplate(selectedTeeth.length || 1);

    return {
      minCostUsd,
      maxCostUsd,
      complexity,
      durationText,
      durationRatio,
      matchedDocs,
      steps,
    };
  }, [selectedTeeth.length, selectedMethod, selectedGoal, isLoyaltyMember, methodId]);

  const handleLockEstimate = () => {
    const serviceMatch =
      methodId === 'implants'
        ? 'Implantology'
        : methodId === 'aligners'
          ? 'Orthodontics'
          : 'Aesthetic dentistry';

    scrollToConsultation({
      service: serviceMatch,
      estimateSummary: `${selectedGoal.label} (${selectedMethod.label}, ${selectedTeeth.length || 1} teeth): ${formatPrice(
        calculation.minCostUsd
      )} – ${formatPrice(calculation.maxCostUsd)}`,
    });
  };

  return (
    <section
      id="calculator"
      className={`section-lazy mx-auto max-w-[1400px] px-4 sm:px-8 ${compact ? 'py-6' : 'py-16 sm:py-24'}`}
    >
      {/* Header */}
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-bold tracking-[0.2em] text-[#1E5CA8] uppercase">
          TREATMENT CALCULATOR
        </span>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F2442] sm:text-5xl">
          Plan your smile journey
        </h2>
        <p className="mt-4 text-base text-[#4B607F] sm:text-lg">
          Estimate costs and treatment time based on your smile goals. Interactive. Free. Personalized.
        </p>
      </div>

      {/* 3-Column Interactive Dashboard */}
      <div className="mt-12 grid gap-5 rounded-[34px] bg-[#1B5294] p-4 text-white shadow-[0_28px_72px_rgba(20,70,133,0.24)] sm:p-6 lg:grid-cols-12">
        {/* COLUMN 1: Controls */}
        <div className="flex flex-col gap-5 rounded-[26px] bg-white/8 p-5 lg:backdrop-blur-md lg:col-span-4">
          {/* 01. Select goals */}
          <div>
            <div className="text-xs font-bold tracking-[0.15em] text-sky-200 uppercase">
              01. Select goals
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {clinicConfig.calculator.goals.map((goal) => {
                const active = goal.id === goalId;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => handleGoalChange(goal)}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                      active
                        ? 'border-[#E1FC69] bg-white text-[#0F2442] shadow-md'
                        : 'border-white/15 bg-white/8 text-white hover:bg-white/14'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold">{goal.label}</div>
                      <div
                        className={`text-xs ${
                          active ? 'text-[#4B607F]' : 'text-sky-100/75'
                        }`}
                      >
                        {goal.description}
                      </div>
                    </div>
                    <span
                      className={`ml-3 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        active
                          ? 'border-[#144685] bg-[#144685] text-[#E1FC69]'
                          : 'border-white/40'
                      }`}
                    >
                      {active && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 02. Preferred method */}
          <div>
            <div className="text-xs font-bold tracking-[0.15em] text-sky-200 uppercase">
              02. Preferred method
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5 rounded-full bg-[#123D73] p-1">
              {clinicConfig.calculator.methods.map((method) => {
                const active = method.id === methodId;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setMethodId(method.id)}
                    className={`relative cursor-pointer rounded-full py-2 text-xs font-bold transition-colors ${
                      active ? 'text-[#111827]' : 'text-sky-100/85 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="calc-method-pill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#E1FC69]"
                      />
                    )}
                    <span className="relative z-10">{method.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 03. Loyalty program */}
          <div>
            <div className="text-xs font-bold tracking-[0.15em] text-sky-200 uppercase">
              03. Loyalty program
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIsLoyaltyMember(true)}
                className={`cursor-pointer rounded-2xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                  isLoyaltyMember
                    ? 'border-[#E1FC69] bg-[#E1FC69] text-[#111827]'
                    : 'border-white/15 bg-white/8 text-white hover:bg-white/14'
                }`}
              >
                <div>{clinicConfig.brand.loyaltyProgramName}</div>
                <div className="mt-0.5 text-[11px] opacity-80">Save 10% live</div>
              </button>
              <button
                type="button"
                onClick={() => setIsLoyaltyMember(false)}
                className={`cursor-pointer rounded-2xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                  !isLoyaltyMember
                    ? 'border-white bg-white text-[#0F2442]'
                    : 'border-white/15 bg-white/8 text-white hover:bg-white/14'
                }`}
              >
                <div>Not enrolled</div>
                <div className="mt-0.5 text-[11px] opacity-75">Standard rate</div>
              </button>
            </div>
          </div>
        </div>

        {/* COLUMN 2: 04. Select tooth — Live 3D Interactive Jaw */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-white/15 bg-gradient-to-b from-[#133D74] to-[#0E2F5C] p-5 lg:col-span-4">
          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold tracking-[0.15em] text-sky-200 uppercase">
                04. Select tooth
              </div>
              <div className="mt-1 text-xs text-sky-100/80">
                {selectedTeeth.length} {selectedTeeth.length === 1 ? 'tooth' : 'teeth'} selected
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-sky-100">
                <Rotate3d className="h-3.5 w-3.5 text-[#E1FC69]" />
                360°
              </span>
              <button
                type="button"
                onClick={toggleAllTeeth}
                className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all ${
                  allSelected
                    ? 'border-[#E1FC69] bg-[#E1FC69] text-[#111827]'
                    : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <span
                  className={`h-3 w-3 rounded-sm border ${
                    allSelected ? 'border-[#111827] bg-[#111827]' : 'border-white/60'
                  }`}
                />
                All
              </button>
            </div>
          </div>

          {/* Hover Tooltip */}
          <div className="relative z-10 mt-2 h-6 text-center">
            {hoveredTooth ? (
              <span className="inline-block rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-medium text-[#E1FC69] backdrop-blur-md">
                {hoveredTooth.label}
              </span>
            ) : (
              <span className="text-[11px] text-sky-200/65">
                Drag to rotate 360° · Click any tooth to select
              </span>
            )}
          </div>

          {/* 3D Canvas (mounts near viewport so initial load doesn't pay Three.js boot cost) */}
          <div ref={archContainerRef} className="relative h-[290px] w-full sm:h-[330px]">
            {shouldLoad3D ? (
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center rounded-2xl bg-white/5 text-xs text-sky-100/75">
                    Loading 3D Dental Arch...
                  </div>
                }
              >
                <DentalArch3D
                  selectedTeeth={selectedTeeth}
                  onToggleTooth={toggleTooth}
                  openBite={openBite}
                  onHoverTooth={setHoveredTooth}
                />
              </Suspense>
            ) : (
              <button
                type="button"
                onClick={() => setShouldLoad3D(true)}
                className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 text-xs font-medium text-sky-100/80 transition-colors hover:bg-white/10"
              >
                <Rotate3d className="h-6 w-6 text-[#E1FC69]" />
                <span>Interactive 3D Dental Arch</span>
                <span className="text-[11px] text-sky-200/70">Tap or scroll to activate</span>
              </button>
            )}
          </div>

          {/* Bottom View Toggles */}
          <div className="relative z-10 mt-2 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setOpenBite(false)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                !openBite
                  ? 'bg-[#E1FC69] text-[#111827]'
                  : 'border border-white/20 bg-white/10 text-white hover:bg-white/18'
              }`}
            >
              Full Arch
            </button>
            <button
              type="button"
              onClick={() => setOpenBite(true)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                openBite
                  ? 'bg-[#E1FC69] text-[#111827]'
                  : 'border border-white/20 bg-white/10 text-white hover:bg-white/18'
              }`}
            >
              Open Bite
            </button>
          </div>
        </div>

        {/* COLUMN 3: Result — Live Reactive Calculation Engine */}
        <div className="flex flex-col justify-between gap-4 rounded-[26px] bg-white p-5 text-[#0F2442] lg:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-[0.15em] text-[#1E5CA8] uppercase">
                Result
              </span>
              {isLoyaltyMember && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E1FC69] px-2.5 py-0.5 text-[11px] font-bold text-[#111827]">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  10% Loyalty Applied
                </span>
              )}
            </div>

            {/* 1. Complexity & 2. Time */}
            <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-[#F4F8FD] p-3.5">
              <div>
                <div className="text-[11px] font-semibold text-[#4B607F]">Treatment complexity</div>
                <ComplexityGauge percentage={calculation.complexity} />
              </div>

              <div className="flex flex-col justify-between">
                <div className="text-[11px] font-semibold text-[#4B607F]">Treatment time (est.)</div>
                <div>
                  <div className="font-display text-lg font-extrabold text-[#0F2442]">
                    {calculation.durationText}
                  </div>
                  <div className="mt-2 flex gap-1">
                    {[20, 40, 60, 80, 100].map((step) => (
                      <div
                        key={step}
                        className={`h-2 flex-1 rounded-full transition-colors ${
                          calculation.durationRatio >= step - 15
                            ? 'bg-[#144685]'
                            : 'bg-[#DCE7F4]'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="mt-1 text-[10px] text-[#4B607F]">Depends on case</div>
                </div>
              </div>
            </div>

            {/* 3. Recommended Specialists */}
            <div className="mt-4">
              <div className="text-[11px] font-bold tracking-wider text-[#4B607F] uppercase">
                Recommended specialists
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {calculation.matchedDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center gap-2.5 rounded-2xl border border-[#144685]/10 bg-[#F4F8FD] p-2"
                  >
                    <img
                      src={doc.image}
                      alt={doc.name}
                      width={40}
                      height={40}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-10 shrink-0 rounded-full object-cover object-top"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-[#0F2442]">{doc.name}</div>
                      <div className="truncate text-[11px] text-[#1E5CA8]">{doc.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Recommended Plan */}
            <div className="mt-4">
              <div className="text-[11px] font-bold tracking-wider text-[#4B607F] uppercase">
                Recommended plan
              </div>
              <ul className="mt-2 grid grid-cols-1 gap-1.5">
                {calculation.steps.map((step) => (
                  <li key={step} className="flex items-center gap-2 text-xs font-medium text-[#0F2442]">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#144685]/10 text-[#144685]">
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 5. Estimated Cost Range + CTA */}
          <div className="rounded-2xl bg-gradient-to-r from-[#144685] to-[#1E5CA8] p-4 text-white">
            <div className="text-[11px] font-medium text-sky-100/80">Estimated cost range</div>
            <motion.div
              key={`${calculation.minCostUsd}-${calculation.maxCostUsd}`}
              initial={{ opacity: 0.5, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display mt-0.5 text-2xl font-extrabold tracking-tight text-white"
            >
              {formatPrice(calculation.minCostUsd)} – {formatPrice(calculation.maxCostUsd)}*
            </motion.div>

            <button
              type="button"
              onClick={handleLockEstimate}
              className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#E1FC69] py-2.5 text-xs font-bold text-[#111827] transition-transform hover:scale-[1.01]"
            >
              <span>Lock in this estimate</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

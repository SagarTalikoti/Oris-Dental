import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { clinicConfig } from '../config/clinicConfig';
import { BrandMark } from './BrandMark';

interface CurtainPreloaderProps {
  onComplete?: () => void;
}

export function CurtainPreloader({ onComplete }: CurtainPreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('orisdental_intro_seen');
  });

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const delay = prefersReduced ? 150 : 1100;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem('orisdental_intro_seen', '1');
      setVisible(false);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [visible, prefersReduced, onComplete]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="curtain-preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: {
              duration: prefersReduced ? 0.15 : 0.85,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1B4D8E] text-white select-none"
          aria-label={`${clinicConfig.brand.name} loading`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative flex flex-col items-center gap-4"
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute -inset-6 rounded-full bg-[#38BDF8]/25 blur-2xl" />
              <BrandMark className="relative h-16 w-16 drop-shadow-[0_0_24px_rgba(225,252,105,0.45)]" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                {clinicConfig.brand.name}
              </span>
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#E1FC69]" />
            </div>
            <p className="text-xs font-medium tracking-[0.22em] text-sky-200/80 uppercase">
              {clinicConfig.brand.tagline}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

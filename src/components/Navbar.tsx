import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Specialists', to: '/specialists' },
  { label: 'Calculator', to: '/calculator' },
  { label: 'Results', to: '/results' },
  { label: 'Pricing', to: '/pricing' },
];

export function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 70;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const isHeroTransparent = isHome && !scrolled;

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isHeroTransparent ? 'pt-5 sm:pt-7' : 'pt-3 sm:pt-4'
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div
          className={`flex items-center justify-between rounded-full transition-colors duration-200 ${
            isHeroTransparent
              ? 'bg-transparent px-4 py-2 text-white sm:px-6'
              : 'border border-[#144685]/12 bg-white/95 px-4 py-2.5 text-[#0F2442] shadow-[0_8px_24px_rgba(15,36,66,0.08)] sm:px-6 lg:bg-white/88 lg:backdrop-blur-xl'
          }`}
        >
          {/* Logo */}
          <Link
            to="/"
            className="group flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E1FC69]"
          >
            <BrandMark
              className="h-8 w-8 transition-transform duration-300 group-hover:scale-105"
              strokeColor={isHeroTransparent ? '#FFFFFF' : '#144685'}
              accentColor="#E1FC69"
            />
            <span
              className={`font-display text-lg font-bold tracking-[-0.03em] sm:text-xl ${
                isHeroTransparent ? 'text-white' : 'text-[#0F2442]'
              }`}
            >
              {clinicConfig.brand.name}
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isHeroTransparent
                      ? isActive
                        ? 'bg-white/20 text-white'
                        : 'text-white/90 hover:bg-white/12 hover:text-white'
                      : isActive
                        ? 'bg-[#144685]/10 text-[#144685]'
                        : 'text-[#4B607F] hover:bg-[#F4F8FD] hover:text-[#0F2442]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls: Contacts Pill */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/contact"
              className={`group hidden items-center gap-2.5 rounded-full py-1.5 pr-1.5 pl-4 text-sm font-semibold transition-all duration-200 sm:inline-flex ${
                isHeroTransparent
                  ? 'bg-white text-[#0F2442] shadow-md hover:bg-[#F4F8FD]'
                  : 'bg-[#144685] text-white shadow-sm hover:bg-[#1E5CA8]'
              }`}
            >
              <span>Contacts</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E1FC69] text-[#111827] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4 stroke-[2.4]" />
              </span>
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors lg:hidden ${
                isHeroTransparent
                  ? 'bg-white/20 text-white backdrop-blur-md hover:bg-white/30'
                  : 'bg-[#F4F8FD] text-[#0F2442] hover:bg-[#E6EFFA]'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mx-4 mt-2 rounded-[28px] border border-[#144685]/12 bg-white/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-2xl px-4 py-3 text-base font-semibold text-[#0F2442] transition-colors hover:bg-[#F4F8FD]"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-end border-t border-[#144685]/10 pt-4">
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#144685] py-2.5 pr-2.5 pl-4 text-sm font-semibold text-white"
              >
                <span>Contacts</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E1FC69] text-[#111827]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

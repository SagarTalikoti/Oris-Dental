import { useEffect, useState } from 'react';
import { Calendar, PhoneCall } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { clinicConfig } from '../config/clinicConfig';
import { useClinic } from '../context/ClinicContext';

export function StickyMobileBar() {
  const { scrollToConsultation } = useClinic();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const [visible, setVisible] = useState(!isHome);

  useEffect(() => {
    const update = () => {
      if (!isHome) {
        setVisible(true);
      } else {
        setVisible(window.scrollY > 560);
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [isHome]);

  if (!visible) return null;

  const handleBook = () => {
    if (isHome) {
      scrollToConsultation();
    } else {
      navigate('/contact');
    }
  };

  return (
    <div className="fixed right-3 bottom-3 left-3 z-40 flex items-center gap-2 rounded-full border border-[#144685]/15 bg-white/92 p-1.5 shadow-[0_12px_36px_rgba(15,36,66,0.18)] backdrop-blur-xl md:hidden">
      <a
        href={clinicConfig.contact.phoneHref}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F4F8FD] text-[#144685]"
        aria-label="Call clinic"
      >
        <PhoneCall className="h-4 w-4" />
      </a>
      <button
        type="button"
        onClick={handleBook}
        className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#144685] py-3 text-sm font-semibold text-white"
      >
        <Calendar className="h-4 w-4 text-[#E1FC69]" />
        <span>Book Visit</span>
      </button>
    </div>
  );
}

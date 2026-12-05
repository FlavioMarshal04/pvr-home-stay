import { ArrowUp, Compass, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useProperty } from '../context/PropertyContext';
import { buildWhatsAppBookingUrl } from '../utils/whatsapp';

export function FloatingActions() {
  const { t, propertyData, bookingDraft, conciergeOpen, setConciergeOpen } = useProperty();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const { url: whatsappUrl } = buildWhatsAppBookingUrl({
    whatsappNumber: propertyData.info.whatsappNumber,
    checkIn: bookingDraft.checkIn,
    checkOut: bookingDraft.checkOut,
    adults: bookingDraft.adults,
    children: bookingDraft.children,
    roomsCount: bookingDraft.roomsCount,
    selectedRoom: bookingDraft.selectedRoomName,
  });

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5">
      {showTop && (
        <button
          type="button"
          aria-label={t.footer.backToTop}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-11 h-11 rounded-full bg-[#FFFDF9] hover:bg-[#EDE6D8] text-[#1E1D1B] border border-[#DFD5C3] shadow-lg flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      <button
        type="button"
        aria-label={t.concierge.title}
        aria-expanded={conciergeOpen}
        onClick={() => setConciergeOpen(!conciergeOpen)}
        className="h-11 px-4 rounded-full bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] border border-[#C4A265]/40 shadow-lg inline-flex items-center gap-2 text-xs font-medium transition-colors cursor-pointer"
      >
        <Compass className="w-4 h-4 text-[#C4A265]" aria-hidden="true" />
        <span className="hidden sm:inline">{t.concierge.title}</span>
      </button>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Booking"
        className="h-11 px-4 rounded-full bg-[#1E6B47] hover:bg-[#175538] text-[#FFFDF9] shadow-lg inline-flex items-center gap-2 text-xs font-medium transition-colors"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

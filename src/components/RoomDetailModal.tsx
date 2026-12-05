import { Check, MessageCircle, Maximize2, Users, X } from 'lucide-react';
import { useEffect } from 'react';
import { useProperty } from '../context/PropertyContext';
import { buildWhatsAppBookingUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

export function RoomDetailModal() {
  const {
    language,
    t,
    propertyData,
    selectedRoomForModal,
    setSelectedRoomForModal,
    bookingDraft,
  } = useProperty();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRoomForModal(null);
    };
    if (selectedRoomForModal) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedRoomForModal, setSelectedRoomForModal]);

  if (!selectedRoomForModal) return null;

  const { url } = buildWhatsAppBookingUrl({
    whatsappNumber: propertyData.info.whatsappNumber,
    checkIn: bookingDraft.checkIn,
    checkOut: bookingDraft.checkOut,
    adults: bookingDraft.adults,
    children: bookingDraft.children,
    roomsCount: bookingDraft.roomsCount,
    selectedRoom: selectedRoomForModal.name.en,
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={selectedRoomForModal.name[language]}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1D1B]/70 backdrop-blur-xs"
      onClick={() => setSelectedRoomForModal(null)}
    >
      <div
        className="bg-[#FFFDF9] border border-[#DFD5C3] rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/10] bg-[#EDE6D8]">
          <ResilientImage
            src={selectedRoomForModal.image}
            alt={selectedRoomForModal.name[language]}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            aria-label={t.gallery.closeLightbox}
            onClick={() => setSelectedRoomForModal(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#1E1D1B]/80 text-[#FFFDF9] hover:bg-[#1E1D1B] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#57524A]">
            <span>{selectedRoomForModal.category[language]}</span>
            <span className="font-medium text-[#A58347] tabular-nums">
              {selectedRoomForModal.samplePricePerNight}
            </span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E1D1B] mt-2">
            {selectedRoomForModal.name[language]}
          </h3>

          <p className="mt-3 text-sm sm:text-base text-[#57524A] leading-relaxed">
            {selectedRoomForModal.description[language]}
          </p>

          <div className="mt-5 flex flex-wrap gap-6 py-4 border-y border-[#EDE6D8] text-sm text-[#1E1D1B]">
            <span className="inline-flex items-center gap-2 tabular-nums">
              <Users className="w-4 h-4 text-[#A58347]" aria-hidden="true" />
              {selectedRoomForModal.capacityAdults} {t.rooms.adultsShort}
              {selectedRoomForModal.capacityChildren > 0
                ? `, ${selectedRoomForModal.capacityChildren} ${t.rooms.childrenShort}`
                : ''}
            </span>
            <span className="inline-flex items-center gap-2 tabular-nums">
              <Maximize2 className="w-4 h-4 text-[#A58347]" aria-hidden="true" />
              {selectedRoomForModal.roomSizeSqFt} {t.rooms.sizeUnit}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-medium uppercase tracking-wider text-[#57524A] mb-3">
                {t.rooms.highlightsLabel}
              </h4>
              <ul className="space-y-2 text-sm text-[#1E1D1B]">
                {selectedRoomForModal.highlights.map((hl, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#A58347] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{hl[language]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-medium uppercase tracking-wider text-[#57524A] mb-3">
                {t.rooms.facilitiesLabel}
              </h4>
              <ul className="space-y-2 text-sm text-[#1E1D1B]">
                {selectedRoomForModal.facilities.map((fac, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#A58347] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{fac}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#EDE6D8] flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[#57524A] max-w-sm">
              {t.booking.availabilityDisclaimer}
            </p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] text-sm font-medium rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#C4A265]" aria-hidden="true" />
              <span>{t.rooms.bookNow}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

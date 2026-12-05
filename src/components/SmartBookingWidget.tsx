import { Calendar, MessageCircle, Users, BedDouble, AlertCircle } from 'lucide-react';
import { useMemo } from 'react';
import { useProperty } from '../context/PropertyContext';
import { buildWhatsAppBookingUrl } from '../utils/whatsapp';

export function SmartBookingWidget() {
  const { language, t, propertyData, bookingDraft, setBookingDraft } = useProperty();

  const todayStr = new Date().toISOString().split('T')[0];

  const validation = useMemo(() => {
    if (!bookingDraft.checkIn || !bookingDraft.checkOut) {
      return { valid: false, error: t.booking.validationMissingDates, nights: 0 };
    }
    if (bookingDraft.checkIn < todayStr) {
      return { valid: false, error: t.booking.validationPastCheckIn, nights: 0 };
    }
    if (bookingDraft.checkOut <= bookingDraft.checkIn) {
      return { valid: false, error: t.booking.validationCheckOutOrder, nights: 0 };
    }
    const start = new Date(bookingDraft.checkIn).getTime();
    const end = new Date(bookingDraft.checkOut).getTime();
    const nights = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
    return { valid: true, error: null, nights };
  }, [bookingDraft.checkIn, bookingDraft.checkOut, todayStr, t.booking]);

  const { url: whatsappUrl, message: whatsappMessage } = useMemo(
    () =>
      buildWhatsAppBookingUrl({
        whatsappNumber: propertyData.info.whatsappNumber,
        checkIn: bookingDraft.checkIn,
        checkOut: bookingDraft.checkOut,
        adults: bookingDraft.adults,
        children: bookingDraft.children,
        roomsCount: bookingDraft.roomsCount,
        selectedRoom: bookingDraft.selectedRoomName,
      }),
    [propertyData.info.whatsappNumber, bookingDraft]
  );

  return (
    <section id="booking" className="relative z-20 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-16 pb-16">
      <div className="bg-[#FFFDF9] border border-[#DFD5C3] rounded-xl shadow-lg p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#EDE6D8]">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#A58347]">
              {t.booking.eyebrow}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E1D1B] mt-1">
              {t.booking.title}
            </h2>
            <p className="text-sm text-[#57524A] mt-1.5 max-w-2xl">
              {t.booking.subtitle}
            </p>
          </div>
          <p className="text-xs text-[#57524A] lg:text-right max-w-xs">
            {t.booking.availabilityDisclaimer}
          </p>
        </div>

        {/* Interactive Form Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mt-6">
          {/* Check-in */}
          <div>
            <label htmlFor="booking-checkin" className="block text-xs font-medium text-[#57524A] mb-1.5">
              {t.booking.checkIn}
            </label>
            <div className="relative">
              <input
                id="booking-checkin"
                type="date"
                min={todayStr}
                value={bookingDraft.checkIn}
                onChange={(e) => setBookingDraft((prev) => ({ ...prev, checkIn: e.target.value }))}
                className="w-full h-11 px-3 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-sm text-[#1E1D1B] focus:outline-none focus:border-[#C4A265] tabular-nums"
              />
            </div>
          </div>

          {/* Check-out */}
          <div>
            <label htmlFor="booking-checkout" className="block text-xs font-medium text-[#57524A] mb-1.5">
              {t.booking.checkOut}
            </label>
            <div className="relative">
              <input
                id="booking-checkout"
                type="date"
                min={bookingDraft.checkIn || todayStr}
                value={bookingDraft.checkOut}
                onChange={(e) => setBookingDraft((prev) => ({ ...prev, checkOut: e.target.value }))}
                className="w-full h-11 px-3 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-sm text-[#1E1D1B] focus:outline-none focus:border-[#C4A265] tabular-nums"
              />
            </div>
          </div>

          {/* Adults */}
          <div>
            <label htmlFor="booking-adults" className="block text-xs font-medium text-[#57524A] mb-1.5">
              {t.booking.adults}
            </label>
            <select
              id="booking-adults"
              value={bookingDraft.adults}
              onChange={(e) => setBookingDraft((prev) => ({ ...prev, adults: Number(e.target.value) }))}
              className="w-full h-11 px-3 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-sm text-[#1E1D1B] focus:outline-none focus:border-[#C4A265] tabular-nums"
            >
              {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>

          {/* Children */}
          <div>
            <label htmlFor="booking-children" className="block text-xs font-medium text-[#57524A] mb-1.5">
              {t.booking.children}
            </label>
            <select
              id="booking-children"
              value={bookingDraft.children}
              onChange={(e) => setBookingDraft((prev) => ({ ...prev, children: Number(e.target.value) }))}
              className="w-full h-11 px-3 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-sm text-[#1E1D1B] focus:outline-none focus:border-[#C4A265] tabular-nums"
            >
              {[0, 1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>

          {/* Rooms Count */}
          <div>
            <label htmlFor="booking-rooms" className="block text-xs font-medium text-[#57524A] mb-1.5">
              {t.booking.roomsCount}
            </label>
            <select
              id="booking-rooms"
              value={bookingDraft.roomsCount}
              onChange={(e) => setBookingDraft((prev) => ({ ...prev, roomsCount: Number(e.target.value) }))}
              className="w-full h-11 px-3 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-sm text-[#1E1D1B] focus:outline-none focus:border-[#C4A265] tabular-nums"
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>

          {/* Preferred Room */}
          <div>
            <label htmlFor="booking-room-select" className="block text-xs font-medium text-[#57524A] mb-1.5">
              {t.booking.selectedRoom}
            </label>
            <select
              id="booking-room-select"
              value={bookingDraft.selectedRoomName}
              onChange={(e) => setBookingDraft((prev) => ({ ...prev, selectedRoomName: e.target.value }))}
              className="w-full h-11 px-3 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-sm text-[#1E1D1B] focus:outline-none focus:border-[#C4A265] truncate"
            >
              <option value="Any Available Room">{t.booking.anyRoom}</option>
              {propertyData.rooms.map((room) => (
                <option key={room.id} value={room.name.en}>
                  {room.name[language]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Validation Error or Summary Strip */}
        {!validation.valid ? (
          <div
            role="alert"
            className="mt-5 flex items-center gap-2.5 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg px-4 py-3"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{validation.error}</span>
          </div>
        ) : (
          <div className="mt-6 pt-6 border-t border-[#EDE6D8] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#1E1D1B]">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Calendar className="w-4 h-4 text-[#A58347]" aria-hidden="true" />
                  <span className="tabular-nums">
                    {bookingDraft.checkIn} → {bookingDraft.checkOut} ({validation.nights} {t.booking.nightsLabel})
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#A58347]" aria-hidden="true" />
                  <span className="tabular-nums">
                    {bookingDraft.adults} {t.booking.adults} · {bookingDraft.children} {t.booking.children}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble className="w-4 h-4 text-[#A58347]" aria-hidden="true" />
                  <span className="tabular-nums">
                    {bookingDraft.roomsCount} {t.booking.roomsCount} · {bookingDraft.selectedRoomName}
                  </span>
                </span>
              </div>

              <details className="text-xs text-[#57524A]">
                <summary className="cursor-pointer hover:text-[#1E1D1B] font-medium select-none">
                  {t.booking.messagePreviewLabel}
                </summary>
                <pre className="mt-2 p-3 bg-[#FAF7F2] border border-[#EDE6D8] rounded-md whitespace-pre-wrap font-sans text-xs text-[#1E1D1B] leading-relaxed">
                  {whatsappMessage}
                </pre>
              </details>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] font-medium text-sm rounded-md transition-colors whitespace-nowrap shrink-0 shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-[#C4A265]" aria-hidden="true" />
                <span>{t.booking.whatsappCta}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

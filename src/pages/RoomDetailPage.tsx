import { ArrowLeft, Check, Maximize2, MessageCircle, Users } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useProperty } from '../context/PropertyContext';
import { buildWhatsAppBookingUrl } from '../utils/whatsapp';
import { ResilientImage } from '../components/ResilientImage';

export function RoomDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t, propertyData, bookingDraft } = useProperty();

  const room = propertyData.rooms.find((r) => r.slug === slug) || propertyData.rooms[0];

  const { url } = buildWhatsAppBookingUrl({
    whatsappNumber: propertyData.info.whatsappNumber,
    checkIn: bookingDraft.checkIn,
    checkOut: bookingDraft.checkOut,
    adults: bookingDraft.adults,
    children: bookingDraft.children,
    roomsCount: bookingDraft.roomsCount,
    selectedRoom: room.name.en,
  });

  return (
    <main className="py-12 sm:py-16 bg-[#FAF7F2] min-h-[75vh]">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#57524A] hover:text-[#1E1D1B] mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.nav.home}</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#DFD5C3] bg-[#EDE6D8]">
              <ResilientImage
                src={room.image}
                alt={room.name[language]}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FFFDF9] border border-[#DFD5C3] rounded-xl p-6 sm:p-8">
            <div className="text-xs text-[#57524A]">{room.category[language]}</div>
            <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E1D1B] mt-1">
              {room.name[language]}
            </h1>
            <div className="mt-2 text-sm font-medium text-[#A58347] tabular-nums">
              {room.samplePricePerNight}
            </div>

            <p className="mt-4 text-sm text-[#57524A] leading-relaxed">
              {room.description[language]}
            </p>

            <div className="mt-5 py-4 border-y border-[#EDE6D8] flex flex-wrap gap-5 text-sm text-[#1E1D1B]">
              <span className="inline-flex items-center gap-2 tabular-nums">
                <Users className="w-4 h-4 text-[#A58347]" aria-hidden="true" />
                {room.capacityAdults} {t.rooms.adultsShort}
                {room.capacityChildren > 0 ? `, ${room.capacityChildren} ${t.rooms.childrenShort}` : ''}
              </span>
              <span className="inline-flex items-center gap-2 tabular-nums">
                <Maximize2 className="w-4 h-4 text-[#A58347]" aria-hidden="true" />
                {room.roomSizeSqFt} {t.rooms.sizeUnit}
              </span>
            </div>

            <div className="mt-5">
              <h2 className="text-xs font-medium uppercase tracking-wider text-[#57524A] mb-2.5">
                {t.rooms.facilitiesLabel}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#1E1D1B]">
                {room.facilities.map((fac, idx) => (
                  <li key={idx} className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#A58347] shrink-0" aria-hidden="true" />
                    <span>{fac}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] text-sm font-medium rounded-md transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#C4A265]" aria-hidden="true" />
              <span>{t.rooms.bookNow}</span>
            </a>

            <p className="mt-3 text-[11px] text-[#57524A] leading-relaxed">
              {t.booking.availabilityDisclaimer}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

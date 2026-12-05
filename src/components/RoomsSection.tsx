import { Check, Edit3, Eye, MessageCircle, Scale, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProperty } from '../context/PropertyContext';
import { buildWhatsAppBookingUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

export function RoomsSection() {
  const {
    language,
    t,
    propertyData,
    bookingDraft,
    setSelectedRoomForModal,
    compareIds,
    toggleCompareId,
    setOwnerStudioOpen,
  } = useProperty();

  return (
    <section id="rooms" className="py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DFD5C3]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A58347]">
              {t.rooms.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1D1B] mt-2 text-balance">
              {t.rooms.title}
            </h2>
            <p className="text-sm sm:text-base text-[#57524A] mt-3 leading-relaxed">
              {t.rooms.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOwnerStudioOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#1E1D1B] bg-[#FFFDF9] border border-[#DFD5C3] hover:border-[#C4A265] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#A58347]" aria-hidden="true" />
            <span>{t.rooms.editInStudio}</span>
          </button>
        </div>

        <p className="mt-4 text-xs text-[#57524A]">{t.rooms.sampleNotice}</p>

        {/* Room Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {propertyData.rooms.map((room) => {
            const isCompared = compareIds.includes(room.id);
            const { url: roomWhatsappUrl } = buildWhatsAppBookingUrl({
              whatsappNumber: propertyData.info.whatsappNumber,
              checkIn: bookingDraft.checkIn,
              checkOut: bookingDraft.checkOut,
              adults: bookingDraft.adults,
              children: bookingDraft.children,
              roomsCount: bookingDraft.roomsCount,
              selectedRoom: room.name.en,
            });

            return (
              <article
                key={room.id}
                className="group bg-[#FFFDF9] border border-[#DFD5C3] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EDE6D8] relative">
                  <ResilientImage
                    src={room.image}
                    alt={room.name[language]}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  {/* Quiet unboxed metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57524A]">
                    <span>{room.category[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {room.roomSizeSqFt} {t.rooms.sizeUnit}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-medium text-[#1E1D1B] mt-2 leading-snug">
                    {room.name[language]}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#57524A] leading-relaxed line-clamp-3">
                    {room.description[language]}
                  </p>

                  {/* Capacity & Price Baseline */}
                  <div className="mt-5 pt-4 border-t border-[#EDE6D8] flex items-center justify-between gap-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#1E1D1B] font-medium tabular-nums">
                      <Users className="w-3.5 h-3.5 text-[#A58347]" aria-hidden="true" />
                      {t.rooms.guestsUpTo} {room.capacityAdults} {t.rooms.adultsShort}
                      {room.capacityChildren > 0
                        ? `, ${room.capacityChildren} ${t.rooms.childrenShort}`
                        : ''}
                    </span>
                    <span className="font-medium text-[#A58347] tabular-nums text-right">
                      {room.samplePricePerNight}
                    </span>
                  </div>

                  {/* Clean Facilities Line */}
                  <div className="mt-3 text-xs text-[#57524A] leading-relaxed">
                    {room.facilities.slice(0, 5).join(' · ')}
                  </div>

                  {/* Actions */}
                  <div className="mt-auto pt-6 flex flex-col gap-2.5">
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedRoomForModal(room)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#1E1D1B] bg-[#FAF7F2] hover:bg-[#EDE6D8] border border-[#DFD5C3] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.rooms.viewDetails}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleCompareId(room.id)}
                        className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                          isCompared
                            ? 'bg-[#C4A265]/15 border-[#C4A265] text-[#1E1D1B]'
                            : 'bg-[#FFFDF9] border-[#DFD5C3] text-[#57524A] hover:text-[#1E1D1B]'
                        }`}
                      >
                        {isCompared ? (
                          <Check className="w-3.5 h-3.5 text-[#A58347]" aria-hidden="true" />
                        ) : (
                          <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{isCompared ? t.rooms.compareAdded : t.rooms.compareAdd}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <a
                        href={roomWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] text-xs font-medium rounded-md transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
                        <span>{t.rooms.bookNow}</span>
                      </a>
                      <Link
                        to={`/rooms/${room.slug}`}
                        className="px-3 py-2.5 text-xs font-medium text-[#57524A] hover:text-[#1E1D1B] underline underline-offset-4 whitespace-nowrap"
                      >
                        Page
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

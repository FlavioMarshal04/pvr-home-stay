import { Check, MessageCircle, RotateCcw, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useProperty } from '../context/PropertyContext';
import { buildWhatsAppBookingUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

export function RoomComparisonSection() {
  const {
    language,
    t,
    propertyData,
    compareIds,
    toggleCompareId,
    clearCompareIds,
    bookingDraft,
  } = useProperty();
  const [highlightDiffs, setHighlightDiffs] = useState(true);

  const selectedRooms = propertyData.rooms.filter((r) => compareIds.includes(r.id));

  const capacityValues = selectedRooms.map((r) => `${r.capacityAdults}-${r.capacityChildren}`);
  const sizeValues = selectedRooms.map((r) => r.roomSizeSqFt);
  const priceValues = selectedRooms.map((r) => r.samplePricePerNight);
  const facilitiesValues = selectedRooms.map((r) => r.facilities.slice().sort().join('|'));

  const hasDiff = (arr: (string | number)[]) =>
    arr.length > 1 && new Set(arr).size > 1;

  const capacityDiffers = highlightDiffs && hasDiff(capacityValues);
  const sizeDiffers = highlightDiffs && hasDiff(sizeValues);
  const rateDiffers = highlightDiffs && hasDiff(priceValues);
  const facilitiesDiffers = highlightDiffs && hasDiff(facilitiesValues);

  return (
    <section id="compare" className="py-16 sm:py-20 bg-[#FFFDF9] border-y border-[#DFD5C3]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A58347]">
              {t.comparison.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1D1B] mt-2">
              {t.comparison.title}
            </h2>
            <p className="text-sm sm:text-base text-[#57524A] mt-2.5">
              {t.comparison.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setHighlightDiffs((prev) => !prev)}
              aria-pressed={highlightDiffs}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                highlightDiffs
                  ? 'bg-[#C4A265]/15 border-[#C4A265] text-[#1E1D1B]'
                  : 'bg-[#FAF7F2] border-[#DFD5C3] text-[#57524A]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#A58347]" aria-hidden="true" />
              <span>{t.comparison.highlightDiffs}</span>
            </button>

            <button
              type="button"
              onClick={clearCompareIds}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#57524A] hover:text-[#1E1D1B] bg-[#FAF7F2] border border-[#DFD5C3] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.comparison.clearAll}</span>
            </button>
          </div>
        </div>

        {/* Room Selector Checkboxes */}
        <div className="flex flex-wrap items-center gap-3 pb-8">
          <span className="text-xs font-medium text-[#57524A] mr-1">
            {t.comparison.selectPrompt}
          </span>
          {propertyData.rooms.map((room) => {
            const active = compareIds.includes(room.id);
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => toggleCompareId(room.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1E1D1B] text-[#FFFDF9] border-[#1E1D1B]'
                    : 'bg-[#FAF7F2] text-[#1E1D1B] border-[#DFD5C3] hover:border-[#C4A265]'
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-xs flex items-center justify-center border ${
                    active ? 'bg-[#C4A265] border-[#C4A265] text-[#1E1D1B]' : 'border-[#A58347]'
                  }`}
                >
                  {active && <Check className="w-2.5 h-2.5" aria-hidden="true" />}
                </span>
                <span>{room.name[language]}</span>
              </button>
            );
          })}
        </div>

        {selectedRooms.length === 0 ? (
          <div className="bg-[#FAF7F2] border border-[#DFD5C3] rounded-xl p-10 text-center text-sm text-[#57524A]">
            {t.comparison.selectPrompt}
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#DFD5C3] rounded-xl bg-[#FAF7F2]">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DFD5C3] bg-[#FFFDF9]">
                  <th className="p-5 text-xs font-medium uppercase tracking-wider text-[#57524A] w-48 align-top">
                    {t.comparison.attributeCol}
                  </th>
                  {selectedRooms.map((room) => (
                    <th key={room.id} className="p-5 align-top border-l border-[#EDE6D8]">
                      <div className="aspect-[4/3] max-h-36 w-full rounded-lg overflow-hidden mb-3 bg-[#EDE6D8]">
                        <ResilientImage
                          src={room.image}
                          alt={room.name[language]}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="font-serif text-base font-medium text-[#1E1D1B]">
                        {room.name[language]}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE6D8] text-sm">
                {/* Capacity */}
                <tr className={capacityDiffers ? 'bg-[#C4A265]/10' : ''}>
                  <td className="p-4 font-medium text-[#1E1D1B]">
                    <div>{t.comparison.capacityRow}</div>
                    {capacityDiffers && (
                      <span className="text-[11px] font-medium text-[#A58347]">
                        {t.comparison.differentTag}
                      </span>
                    )}
                  </td>
                  {selectedRooms.map((room) => (
                    <td key={room.id} className="p-4 border-l border-[#EDE6D8] text-[#57524A] tabular-nums">
                      {room.capacityAdults} {t.rooms.adultsShort}
                      {room.capacityChildren > 0
                        ? ` · ${room.capacityChildren} ${t.rooms.childrenShort}`
                        : ''}
                    </td>
                  ))}
                </tr>

                {/* Size */}
                <tr className={sizeDiffers ? 'bg-[#C4A265]/10' : ''}>
                  <td className="p-4 font-medium text-[#1E1D1B]">
                    <div>{t.comparison.sizeRow}</div>
                    {sizeDiffers && (
                      <span className="text-[11px] font-medium text-[#A58347]">
                        {t.comparison.differentTag}
                      </span>
                    )}
                  </td>
                  {selectedRooms.map((room) => (
                    <td key={room.id} className="p-4 border-l border-[#EDE6D8] text-[#57524A] tabular-nums">
                      {room.roomSizeSqFt} {t.rooms.sizeUnit}
                    </td>
                  ))}
                </tr>

                {/* Price */}
                <tr className={rateDiffers ? 'bg-[#C4A265]/10' : ''}>
                  <td className="p-4 font-medium text-[#1E1D1B]">
                    <div>{t.comparison.rateRow}</div>
                    {rateDiffers && (
                      <span className="text-[11px] font-medium text-[#A58347]">
                        {t.comparison.differentTag}
                      </span>
                    )}
                  </td>
                  {selectedRooms.map((room) => (
                    <td key={room.id} className="p-4 border-l border-[#EDE6D8] font-medium text-[#A58347] tabular-nums">
                      {room.samplePricePerNight}
                    </td>
                  ))}
                </tr>

                {/* Highlights */}
                <tr>
                  <td className="p-4 font-medium text-[#1E1D1B] align-top">
                    {t.comparison.highlightsRow}
                  </td>
                  {selectedRooms.map((room) => (
                    <td key={room.id} className="p-4 border-l border-[#EDE6D8] text-[#57524A] align-top">
                      <ul className="space-y-1.5 text-xs">
                        {room.highlights.map((hl, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-[#A58347]" aria-hidden="true">•</span>
                            <span>{hl[language]}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                {/* Facilities */}
                <tr className={facilitiesDiffers ? 'bg-[#C4A265]/10' : ''}>
                  <td className="p-4 font-medium text-[#1E1D1B] align-top">
                    <div>{t.comparison.facilitiesRow}</div>
                    {facilitiesDiffers && (
                      <span className="text-[11px] font-medium text-[#A58347]">
                        {t.comparison.differentTag}
                      </span>
                    )}
                  </td>
                  {selectedRooms.map((room) => (
                    <td key={room.id} className="p-4 border-l border-[#EDE6D8] text-[#57524A] align-top">
                      <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs leading-relaxed">
                        {room.facilities.join(' · ')}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Direct WhatsApp */}
                <tr className="bg-[#FFFDF9]">
                  <td className="p-4 font-medium text-[#1E1D1B]">{t.comparison.actionRow}</td>
                  {selectedRooms.map((room) => {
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
                      <td key={room.id} className="p-4 border-l border-[#EDE6D8]">
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] text-xs font-medium rounded-md transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
                          <span>{t.comparison.enquireWhatsapp}</span>
                        </a>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

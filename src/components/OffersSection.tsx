import { Check, Edit3, MessageCircle } from 'lucide-react';
import { useProperty } from '../context/PropertyContext';
import { buildWhatsAppBookingUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

export function OffersSection() {
  const { language, t, propertyData, bookingDraft, setOwnerStudioOpen } = useProperty();

  return (
    <section id="offers" className="py-16 sm:py-24 bg-[#FAF7F2] border-t border-[#DFD5C3]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DFD5C3]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A58347]">
              {t.offers.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1D1B] mt-2 text-balance">
              {t.offers.title}
            </h2>
            <p className="text-sm sm:text-base text-[#57524A] mt-3 leading-relaxed">
              {t.offers.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOwnerStudioOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#1E1D1B] bg-[#FFFDF9] border border-[#DFD5C3] hover:border-[#C4A265] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#A58347]" aria-hidden="true" />
            <span>{t.ownerStudio.tabs.packages}</span>
          </button>
        </div>

        <p className="mt-4 text-xs text-[#57524A]">{t.offers.editableNote}</p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {propertyData.packages.map((pkg) => {
            const { url } = buildWhatsAppBookingUrl({
              whatsappNumber: propertyData.info.whatsappNumber,
              checkIn: bookingDraft.checkIn,
              checkOut: bookingDraft.checkOut,
              adults: bookingDraft.adults,
              children: bookingDraft.children,
              roomsCount: bookingDraft.roomsCount,
              selectedRoom: bookingDraft.selectedRoomName,
              packageName: pkg.title.en,
            });

            return (
              <article
                key={pkg.id}
                className="bg-[#FFFDF9] border border-[#DFD5C3] rounded-xl overflow-hidden flex flex-col sm:flex-row"
              >
                <div className="sm:w-2/5 aspect-[4/3] sm:aspect-auto bg-[#EDE6D8] shrink-0">
                  <ResilientImage
                    src={pkg.image}
                    alt={pkg.title[language]}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs font-medium text-[#A58347]">
                    {pkg.badge[language]}
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1E1D1B] mt-1">
                    {pkg.title[language]}
                  </h3>
                  <p className="mt-2 text-sm text-[#57524A] leading-relaxed">
                    {pkg.description[language]}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#EDE6D8]">
                    <div className="text-[11px] font-medium uppercase tracking-wider text-[#57524A] mb-2">
                      {t.offers.includedLabel}
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#1E1D1B]">
                      {pkg.includedFacilities.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#A58347] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{inc[language]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#A58347] tabular-nums">
                      {pkg.samplePrice}
                    </span>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] text-xs font-medium rounded-md transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
                      <span>{t.offers.bookPackageBtn}</span>
                    </a>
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

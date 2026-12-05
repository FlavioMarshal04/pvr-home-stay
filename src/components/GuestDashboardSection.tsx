import { CalendarCheck2, CheckCircle2, Compass, Info, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import { useProperty } from '../context/PropertyContext';
import { PONDICHERRY_ATTRACTIONS } from '../data/defaultPropertyData';
import { buildWhatsAppDirectUrl } from '../utils/whatsapp';

export function GuestDashboardSection() {
  const { language, t, propertyData, bookingDraft } = useProperty();
  const [selectedAssistance, setSelectedAssistance] = useState(0);
  const [requestPrepared, setRequestPrepared] = useState(false);

  const assistanceTopic =
    t.dashboard.assistanceOptions[selectedAssistance] || t.dashboard.assistanceOptions[0];

  const assistanceWhatsappUrl = buildWhatsAppDirectUrl(
    propertyData.info.whatsappNumber,
    `Hello PVR Home Stay! Guest Assistance Request (${assistanceTopic}). Check-in: ${bookingDraft.checkIn}, Check-out: ${bookingDraft.checkOut}.`
  );

  return (
    <section id="guest-portal" className="py-16 sm:py-24 bg-[#FFFDF9] border-t border-[#DFD5C3]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-8">
          <p className="text-xs font-medium tracking-wider uppercase text-[#A58347]">
            {t.dashboard.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1D1B] mt-2">
            {t.dashboard.title}
          </h2>
          <p className="text-sm sm:text-base text-[#57524A] mt-2.5">
            {t.dashboard.subtitle}
          </p>
        </div>

        {/* Transparent Demonstration Data Notice */}
        <div className="mb-8 flex items-start gap-3 bg-[#FAF7F2] border border-[#DFD5C3] rounded-xl p-4 text-xs sm:text-sm text-[#57524A]">
          <Info className="w-4 h-4 text-[#A58347] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t.dashboard.demoNotice}</span>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Status + Check-in / Check-out */}
          <div className="lg:col-span-7 bg-[#FAF7F2] border border-[#DFD5C3] rounded-xl p-6 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#DFD5C3]">
              <div>
                <div className="text-xs font-medium text-[#57524A]">
                  {t.dashboard.statusCardTitle}
                </div>
                <div className="font-serif text-xl font-medium text-[#1E1D1B] mt-1">
                  {t.dashboard.statusValue}
                </div>
              </div>
              <span className="text-xs font-medium text-[#A58347] tabular-nums">
                {bookingDraft.adults} {t.booking.adults} · {bookingDraft.roomsCount}{' '}
                {t.booking.roomsCount}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-[#FFFDF9] border border-[#EDE6D8] rounded-lg p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#A58347]">
                  <CalendarCheck2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t.booking.checkIn}</span>
                </div>
                <div className="mt-2 font-medium text-base text-[#1E1D1B] tabular-nums">
                  {bookingDraft.checkIn}
                </div>
                <p className="mt-1.5 text-xs text-[#57524A] leading-relaxed">
                  {t.dashboard.checkInInfo}
                </p>
              </div>

              <div className="bg-[#FFFDF9] border border-[#EDE6D8] rounded-lg p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#A58347]">
                  <CalendarCheck2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t.booking.checkOut}</span>
                </div>
                <div className="mt-2 font-medium text-base text-[#1E1D1B] tabular-nums">
                  {bookingDraft.checkOut}
                </div>
                <p className="mt-1.5 text-xs text-[#57524A] leading-relaxed">
                  {t.dashboard.checkOutInfo}
                </p>
              </div>
            </div>

            {/* Guest Assistance Interactive Module */}
            <div className="pt-4 border-t border-[#DFD5C3]">
              <h3 className="text-sm font-medium text-[#1E1D1B] mb-3">
                {t.dashboard.assistanceTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {t.dashboard.assistanceOptions.map((option, idx) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setSelectedAssistance(idx);
                      setRequestPrepared(false);
                    }}
                    className={`text-left px-3.5 py-2.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                      selectedAssistance === idx
                        ? 'bg-[#1E1D1B] text-[#FFFDF9] border-[#1E1D1B]'
                        : 'bg-[#FFFDF9] text-[#57524A] border-[#DFD5C3] hover:text-[#1E1D1B]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={assistanceWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setRequestPrepared(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] text-xs font-medium rounded-md transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
                  <span>{t.dashboard.sendAssistanceBtn}</span>
                </a>
                {requestPrepared && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#1E1D1B]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A58347]" aria-hidden="true" />
                    <span>{t.dashboard.assistanceSentMsg}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Homestay Quick Contact + Nearby Highlights */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#FAF7F2] border border-[#DFD5C3] rounded-xl p-6">
              <div className="text-xs font-medium text-[#A58347] mb-2">
                {t.dashboard.contactCardTitle}
              </div>
              <div className="font-serif text-lg font-medium text-[#1E1D1B]">
                {propertyData.info.businessName}
              </div>
              <p className="text-xs text-[#57524A] mt-1 leading-relaxed">
                {propertyData.info.address}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={propertyData.info.phoneHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FFFDF9] border border-[#DFD5C3] hover:border-[#C4A265] text-xs font-medium text-[#1E1D1B] rounded-md tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#A58347]" aria-hidden="true" />
                  <span>{propertyData.info.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppDirectUrl(
                    propertyData.info.whatsappNumber,
                    'Hello PVR Home Stay! Reaching out from the Guest Portal.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1E1D1B] text-[#FFFDF9] text-xs font-medium rounded-md"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="bg-[#FAF7F2] border border-[#DFD5C3] rounded-xl p-6 flex-1">
              <div className="flex items-center gap-2 text-xs font-medium text-[#A58347] mb-3">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>{t.dashboard.attractionsCardTitle}</span>
              </div>
              <ul className="divide-y divide-[#EDE6D8] text-xs">
                {PONDICHERRY_ATTRACTIONS.slice(0, 5).map((item) => (
                  <li key={item.id} className="py-2.5 flex items-center justify-between gap-2">
                    <span className="font-medium text-[#1E1D1B]">{item.name[language]}</span>
                    <span className="text-[#57524A] truncate max-w-[160px]">
                      {item.area[language]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

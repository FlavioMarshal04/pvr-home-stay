import { Check, MessageCircle } from 'lucide-react';
import { useProperty } from '../context/PropertyContext';
import { INTERIOR_LOUNGE_IMAGE } from '../data/defaultPropertyData';
import { buildWhatsAppDirectUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  const { t, propertyData } = useProperty();

  const whatsappUrl = buildWhatsAppDirectUrl(
    propertyData.info.whatsappNumber,
    'Hello PVR Home Stay! I would like to know more about staying at your homestay in Muthialpet, Pondicherry.'
  );

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FFFDF9] border-t border-[#DFD5C3]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Photograph */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[340px] rounded-xl overflow-hidden border border-[#DFD5C3] bg-[#EDE6D8]">
              <ResilientImage
                src={INTERIOR_LOUNGE_IMAGE}
                alt="Warm sunlit living lounge at PVR Home Stay in Pondicherry"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A58347]">
              {t.about.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1D1B] mt-2 leading-tight text-balance">
              {t.about.heading}
            </h2>

            <p className="mt-5 text-sm sm:text-base text-[#57524A] leading-relaxed">
              {t.about.p1}
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#57524A] leading-relaxed">
              {t.about.p2}
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-[#EDE6D8] pt-6">
              {t.about.highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[#1E1D1B]">
                  <span className="w-5 h-5 rounded-full bg-[#C4A265]/20 text-[#A58347] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] text-sm font-medium rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#C4A265]" aria-hidden="true" />
                <span>{t.about.cta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

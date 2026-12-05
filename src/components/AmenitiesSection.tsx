import {
  BedDouble,
  Car,
  Clock,
  Fan,
  HeartHandshake,
  Snowflake,
  Sparkles,
  Wifi,
} from 'lucide-react';
import { useProperty } from '../context/PropertyContext';
import { FacilityItem } from '../types/property';

function getFacilityIcon(key: FacilityItem['iconKey']) {
  switch (key) {
    case 'ac':
      return Snowflake;
    case 'bed':
      return BedDouble;
    case 'fan':
      return Fan;
    case 'clean':
      return Sparkles;
    case 'hospitality':
      return HeartHandshake;
    case 'wifi':
      return Wifi;
    case 'parking':
      return Car;
    case 'assistance':
      return Clock;
  }
}

export function AmenitiesSection() {
  const { language, t, propertyData } = useProperty();

  return (
    <section id="amenities" className="py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DFD5C3]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A58347]">
              {t.amenities.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1D1B] mt-2 text-balance">
              {t.amenities.title}
            </h2>
            <p className="text-sm sm:text-base text-[#57524A] mt-3 leading-relaxed">
              {t.amenities.subtitle}
            </p>
          </div>
          <p className="text-xs text-[#57524A]">{t.amenities.confirmedNote}</p>
        </div>

        {/* 8 Confirmed Facilities Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {propertyData.facilities.map((item) => {
            const Icon = getFacilityIcon(item.iconKey);
            return (
              <div
                key={item.id}
                className="bg-[#FFFDF9] border border-[#DFD5C3] rounded-xl p-6 transition-colors hover:border-[#C4A265]"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FAF7F2] border border-[#EDE6D8] flex items-center justify-center text-[#A58347] mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-lg font-medium text-[#1E1D1B]">
                  {item.title[language]}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#57524A] leading-relaxed">
                  {item.description[language]}
                </p>
              </div>
            );
          })}
        </div>

        {/* 5 Guest Value Pillars Strip */}
        <div className="mt-12 bg-[#FFFDF9] border border-[#DFD5C3] rounded-xl p-6 sm:p-8">
          <h3 className="font-serif text-xl font-medium text-[#1E1D1B] mb-6">
            {t.amenities.pillarsTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {t.amenities.pillars.map((pillar, index) => (
              <div key={pillar.title} className="space-y-1.5">
                <div className="text-xs font-medium text-[#A58347] tabular-nums">
                  0{index + 1}.
                </div>
                <div className="font-medium text-sm text-[#1E1D1B]">{pillar.title}</div>
                <p className="text-xs text-[#57524A] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

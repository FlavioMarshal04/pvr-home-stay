import { Compass, MapPin, MessageSquare } from 'lucide-react';
import { useProperty } from '../context/PropertyContext';
import { PONDICHERRY_ATTRACTIONS } from '../data/defaultPropertyData';
import { ResilientImage } from './ResilientImage';

export function TouristGuideSection() {
  const { language, t, setFocusedMapQuery, askConciergeTopic } = useProperty();

  const handleLocateOnMap = (query: string) => {
    setFocusedMapQuery(query);
    document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="guide" className="py-16 sm:py-24 bg-[#FFFDF9] border-t border-[#DFD5C3]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DFD5C3]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A58347]">
              {t.guide.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1D1B] mt-2 text-balance">
              {t.guide.title}
            </h2>
            <p className="text-sm sm:text-base text-[#57524A] mt-3 leading-relaxed">
              {t.guide.subtitle}
            </p>
          </div>
          <p className="text-xs text-[#57524A] max-w-xs lg:text-right">
            {t.guide.noDistanceNote}
          </p>
        </div>

        {/* 7 Iconic Pondicherry Attractions */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PONDICHERRY_ATTRACTIONS.map((place, idx) => (
            <article
              key={place.id}
              className={`bg-[#FAF7F2] border border-[#DFD5C3] rounded-xl overflow-hidden flex flex-col ${
                idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {place.image ? (
                <div className="aspect-[16/10] overflow-hidden bg-[#EDE6D8]">
                  <ResilientImage
                    src={place.image}
                    alt={place.name[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-[16/10] bg-gradient-to-br from-[#EDE6D8] via-[#FAF7F2] to-[#DFD5C3] p-6 flex flex-col justify-between border-b border-[#DFD5C3]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#A58347] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <Compass className="w-5 h-5 text-[#A58347]" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#57524A]">
                      {place.area[language]}
                    </div>
                    <div className="font-serif text-2xl font-medium text-[#1E1D1B] mt-1">
                      {place.name[language]}
                    </div>
                  </div>
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs text-[#A58347] font-medium">{place.area[language]}</div>
                <h3 className="font-serif text-xl font-medium text-[#1E1D1B] mt-1">
                  {place.name[language]}
                </h3>
                <p className="mt-2.5 text-sm text-[#57524A] leading-relaxed flex-1">
                  {place.description[language]}
                </p>

                <div className="mt-6 pt-4 border-t border-[#DFD5C3] flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleLocateOnMap(place.mapQuery)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
                    <span>{t.guide.exploreBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => askConciergeTopic(place.name.en)}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-[#FFFDF9] hover:bg-[#EDE6D8] border border-[#DFD5C3] text-[#1E1D1B] text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#A58347]" aria-hidden="true" />
                    <span>{t.guide.askConciergeBtn}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

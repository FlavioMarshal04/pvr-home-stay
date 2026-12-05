import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useProperty } from '../context/PropertyContext';
import { GalleryCategory } from '../types/property';
import { ResilientImage } from './ResilientImage';

const CATEGORIES: GalleryCategory[] = ['all', 'rooms', 'interior', 'exterior', 'facilities'];

export function PhotoGallerySection() {
  const { language, t, propertyData } = useProperty();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === 'all'
      ? propertyData.gallery
      : propertyData.gallery.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filtered.length]);

  const activeItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FFFDF9] border-t border-[#DFD5C3]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A58347]">
              {t.gallery.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1D1B] mt-2">
              {t.gallery.title}
            </h2>
            <p className="text-sm sm:text-base text-[#57524A] mt-2.5">
              {t.gallery.subtitle}
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Photo gallery categories"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#FAF7F2] border border-[#DFD5C3] rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#1E1D1B] text-[#FFFDF9]'
                    : 'text-[#57524A] hover:text-[#1E1D1B]'
                }`}
              >
                {t.gallery.categories[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-[#DFD5C3] bg-[#EDE6D8] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C4A265]"
            >
              <ResilientImage
                src={item.image}
                alt={item.title[language]}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1E1D1B]/80 via-[#1E1D1B]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3 text-[#FFFDF9]">
                <div>
                  <div className="text-[11px] text-[#EDE6D8]">
                    {t.gallery.categories[item.category]}
                  </div>
                  <div className="font-serif text-lg font-medium leading-snug mt-0.5">
                    {item.title[language]}
                  </div>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#FFFDF9]/15 backdrop-blur-xs flex items-center justify-center shrink-0">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title[language]}
          className="fixed inset-0 z-50 bg-[#1E1D1B]/95 flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-[#FFFDF9] mb-4">
              <div>
                <span className="text-xs text-[#C4A265]">
                  {t.gallery.categories[activeItem.category]} · {lightboxIndex + 1} / {filtered.length}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-medium">
                  {activeItem.title[language]}
                </h3>
              </div>
              <button
                type="button"
                aria-label={t.gallery.closeLightbox}
                onClick={() => setLightboxIndex(null)}
                className="w-10 h-10 rounded-full bg-[#FFFDF9]/10 hover:bg-[#FFFDF9]/20 text-[#FFFDF9] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full aspect-[16/10] max-h-[70vh] rounded-xl overflow-hidden bg-[#1E1D1B] border border-[#FFFDF9]/15">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.title[language]}
                className="w-full h-full object-contain"
              />

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1E1D1B]/75 hover:bg-[#1E1D1B] text-[#FFFDF9] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1E1D1B]/75 hover:bg-[#1E1D1B] text-[#FFFDF9] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <p className="mt-4 text-sm text-[#EDE6D8] text-center max-w-2xl">
              {activeItem.caption[language]}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

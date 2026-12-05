import { Compass, Info, Maximize2, Minimize2, MoveHorizontal, Upload } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { useProperty } from '../context/PropertyContext';
import { ResilientImage } from './ResilientImage';

export function VirtualExperienceSection() {
  const { language, t, propertyData, setOwnerStudioOpen } = useProperty();
  const [selectedType, setSelectedType] = useState<'exterior' | 'interior' | 'rooms'>('exterior');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [panPercent, setPanPercent] = useState(50);
  const isDraggingRef = useRef(false);
  const lastXRef = useRef(0);

  const activeSpace =
    propertyData.virtualSpaces.find((s) => s.type === selectedType) ||
    propertyData.virtualSpaces[0];

  const hasReal360 = Boolean(activeSpace?.panorama360Url && activeSpace.panorama360Url.trim().length > 0);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasReal360) return;
    isDraggingRef.current = true;
    lastXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasReal360 || !isDraggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    setPanPercent((prev) => {
      let next = prev - dx * 0.15;
      if (next < 0) next += 100;
      if (next > 100) next -= 100;
      return next;
    });
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const renderViewport = (fullScreenMode: boolean) => (
    <div
      className={`relative overflow-hidden rounded-xl border border-[#DFD5C3] bg-[#1E1D1B] ${
        fullScreenMode ? 'w-full h-[78vh]' : 'aspect-[16/9] min-h-[320px]'
      }`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ cursor: hasReal360 ? 'grab' : 'default' }}
    >
      {hasReal360 ? (
        <div
          role="img"
          aria-label={`${activeSpace.title[language]} 360 panorama`}
          className="w-full h-full select-none"
          style={{
            backgroundImage: `url("${activeSpace.panorama360Url}")`,
            backgroundSize: 'cover',
            backgroundRepeat: 'repeat-x',
            backgroundPosition: `${panPercent}% center`,
          }}
        />
      ) : (
        <ResilientImage
          src={activeSpace.previewImage}
          alt={activeSpace.title[language]}
          className="w-full h-full object-cover"
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1E1D1B]/80 via-transparent to-[#1E1D1B]/25 pointer-events-none"
      />

      {/* Top Controls */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#1E1D1B]/75 backdrop-blur-xs text-[#FFFDF9] text-xs">
          <Compass className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
          <span>{activeSpace.subtitle[language]}</span>
        </div>

        <button
          type="button"
          onClick={() => setIsFullscreen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#FFFDF9] hover:bg-[#FAF7F2] text-[#1E1D1B] text-xs font-medium shadow-sm transition-colors cursor-pointer"
        >
          {fullScreenMode ? (
            <>
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.virtualExp.exitFullScreen}</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.virtualExp.fullScreen}</span>
            </>
          )}
        </button>
      </div>

      {/* Bottom Info & Honest 360 Status */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-[#FFFDF9]">
        <div className="max-w-xl">
          <h3 className="font-serif text-xl sm:text-2xl font-medium">
            {activeSpace.title[language]}
          </h3>
          <p className="text-xs sm:text-sm text-[#EDE6D8] mt-1 leading-relaxed">
            {activeSpace.description[language]}
          </p>
        </div>

        {hasReal360 && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#C4A265] text-[#1E1D1B] rounded-md text-xs font-medium shrink-0">
            <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
            <span>{t.virtualExp.panHint}</span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <section id="experiences" className="py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A58347]">
              {t.virtualExp.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1D1B] mt-2">
              {t.virtualExp.title}
            </h2>
            <p className="text-sm sm:text-base text-[#57524A] mt-2.5">
              {t.virtualExp.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Virtual space tabs"
            className="flex items-center gap-1 p-1 bg-[#FFFDF9] border border-[#DFD5C3] rounded-lg self-start lg:self-auto"
          >
            {(['exterior', 'interior', 'rooms'] as const).map((type) => (
              <button
                key={type}
                role="tab"
                aria-selected={selectedType === type}
                type="button"
                onClick={() => {
                  setSelectedType(type);
                  setPanPercent(50);
                }}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedType === type
                    ? 'bg-[#1E1D1B] text-[#FFFDF9]'
                    : 'text-[#57524A] hover:text-[#1E1D1B]'
                }`}
              >
                {t.virtualExp.tabs[type]}
              </button>
            ))}
          </div>
        </div>

        {/* Viewport */}
        {renderViewport(false)}

        {/* Transparent 360 Status Notice + Owner Upload Action */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FFFDF9] border border-[#DFD5C3] rounded-xl p-4 sm:p-5">
          <div className="flex items-start gap-3 text-xs sm:text-sm text-[#57524A]">
            <Info className="w-4 h-4 text-[#A58347] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{hasReal360 ? t.virtualExp.active360Notice : t.virtualExp.staticNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setOwnerStudioOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#1E1D1B] bg-[#FAF7F2] hover:bg-[#EDE6D8] border border-[#DFD5C3] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#A58347]" aria-hidden="true" />
            <span>{t.virtualExp.upload360Btn}</span>
          </button>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeSpace.title[language]}
          className="fixed inset-0 z-50 bg-[#1E1D1B]/95 p-4 sm:p-8 flex flex-col justify-center"
        >
          <div className="max-w-6xl w-full mx-auto">{renderViewport(true)}</div>
        </div>
      )}
    </section>
  );
}

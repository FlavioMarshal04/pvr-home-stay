import { ArrowDown, ArrowRight, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { useProperty } from '../context/PropertyContext';
import { HERO_IMAGE } from '../data/defaultPropertyData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const { t, propertyData } = useProperty();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[82vh] lg:min-h-[88vh] flex items-center justify-center overflow-hidden bg-[#1E1D1B]"
    >
      {/* Background Architectural Photograph */}
      <div className="absolute inset-0">
        <ResilientImage
          src={HERO_IMAGE}
          alt="PVR Home Stay sunlit courtyard and boutique Pondicherry facade"
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1E1D1B]/85 via-[#1E1D1B]/45 to-[#1E1D1B]/30"
        />
      </div>

      {/* Hero Editorial Foreground */}
      <div className="relative z-10 max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center text-[#FFFDF9]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-wide text-[#EDE6D8] mb-5"
        >
          <Star className="w-3.5 h-3.5 fill-[#C4A265] text-[#C4A265]" aria-hidden="true" />
          <span>{t.hero.kicker}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif font-medium text-[#FFFDF9] leading-[1.12] tracking-tight mx-auto max-w-3xl text-balance"
          style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)' }}
        >
          {t.hero.heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-base sm:text-lg text-[#FAF7F2]/90 max-w-2xl mx-auto leading-relaxed font-light"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollTo('booking')}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C4A265] hover:bg-[#B39053] text-[#1E1D1B] font-medium text-sm rounded-md transition-colors whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
          >
            <span>{t.hero.primaryCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo('rooms')}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#FFFDF9]/12 hover:bg-[#FFFDF9]/20 text-[#FFFDF9] border border-[#FFFDF9]/40 font-medium text-sm rounded-md backdrop-blur-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.hero.secondaryCta}</span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.36 }}
          className="mt-12 flex flex-col items-center gap-2 text-xs text-[#EDE6D8]/80"
        >
          <span className="tabular-nums">
            {propertyData.info.address}
          </span>
          <button
            type="button"
            onClick={() => scrollTo('booking')}
            aria-label={t.hero.scrollLabel}
            className="mt-3 inline-flex flex-col items-center gap-1.5 text-[#EDE6D8] hover:text-[#FFFDF9] transition-colors cursor-pointer"
          >
            <span className="text-[11px] tracking-wider uppercase">{t.hero.scrollLabel}</span>
            <ArrowDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

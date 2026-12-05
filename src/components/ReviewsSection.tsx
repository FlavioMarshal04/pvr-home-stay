import { ExternalLink, Star } from 'lucide-react';
import { useProperty } from '../context/PropertyContext';

export function ReviewsSection() {
  const { t, propertyData } = useProperty();

  const googleReviewsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    propertyData.info.mapsSearchQuery
  )}`;

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-[#FAF7F2] border-t border-[#DFD5C3]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Verified Score Summary */}
          <div className="lg:col-span-4 bg-[#FFFDF9] border border-[#DFD5C3] rounded-xl p-7 sm:p-8">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A58347]">
              {t.reviews.eyebrow}
            </p>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-serif text-5xl font-medium text-[#1E1D1B] tabular-nums">
                {propertyData.info.googleRating}
              </span>
            </div>

            <div className="mt-3 flex items-center gap-1" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((starIdx) => (
                <Star
                  key={starIdx}
                  className="w-5 h-5 fill-[#C4A265] text-[#C4A265]"
                  aria-hidden="true"
                />
              ))}
            </div>

            <div className="mt-2 text-sm font-medium text-[#1E1D1B] tabular-nums">
              {propertyData.info.totalReviews} {t.reviews.reviewCountSuffix}
            </div>

            <p className="mt-4 text-xs text-[#57524A] leading-relaxed">
              {t.reviews.verifiedNote}
            </p>

            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] text-xs font-medium rounded-md transition-colors"
            >
              <span>{t.reviews.viewGoogleReviews}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
            </a>
          </div>

          {/* Verified Highlight Themes (No Fabricated Customer Names) */}
          <div className="lg:col-span-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1D1B] text-balance">
              {t.reviews.title}
            </h2>
            <p className="mt-2 text-sm text-[#57524A]">{t.reviews.themesTitle}</p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {t.reviews.themes.map((theme, idx) => (
                <div
                  key={theme.title}
                  className={`bg-[#FFFDF9] border border-[#DFD5C3] rounded-xl p-6 ${
                    idx === 4 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-medium text-[#A58347] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <div className="flex items-center gap-0.5" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star key={s} className="w-3 h-3 fill-[#C4A265] text-[#C4A265]" />
                      ))}
                    </div>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-[#1E1D1B]">
                    {theme.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#57524A] leading-relaxed">
                    {theme.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

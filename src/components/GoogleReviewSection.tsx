import React, { useState } from 'react';
import { Language } from '../types/menu';
import { translations } from '../data/translations';
import { Star, ExternalLink, Copy, Check } from 'lucide-react';
import { VITTA_ASSETS } from '../data/assets';

interface GoogleReviewSectionProps {
  currentLanguage: Language;
}

export const GoogleReviewSection: React.FC<GoogleReviewSectionProps> = ({ currentLanguage }) => {
  const t = translations[currentLanguage];
  const [selectedStars, setSelectedStars] = useState<number>(5);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopyReview = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  const handleOpenGoogle = () => {
    window.open(VITTA_ASSETS.location.googleMapsUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="google-reviews"
      className="py-16 px-5 sm:px-8 lg:px-10 bg-[#fcf8eb] border-t border-[#e4dcc2] scroll-mt-20"
    >
      <div id="localizacao" className="max-w-[1320px] mx-auto scroll-mt-24">
        <div className="bg-[#f7f1df] rounded-2xl border border-[#e4dcc2] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT: Video Showcase */}
          <div className="lg:col-span-5 relative bg-[#0e331a] min-h-[300px] lg:min-h-full flex flex-col justify-end p-6 sm:p-8 text-white overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-85"
            >
              <source src={VITTA_ASSETS.googleReviewVideo} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e331a] via-[#0e331a]/45 to-transparent" />

            <div className="relative z-10 space-y-1.5">
              <p className="text-xs font-semibold text-[#c9a15a] tracking-wide">
                Experiência real na orla
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold leading-tight">
                Sucos coloridos &amp; gelados na Praia do Francês
              </h3>
              <p className="text-xs text-[#e6dfd1]">{VITTA_ASSETS.location.spot}</p>
            </div>
          </div>

          {/* RIGHT: Review Controls & Copyable Templates */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#c9a15a] tracking-wide mb-2">
                {t.googleReview.badge} · Google Maps
              </p>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e331a] mb-2">
                {t.googleReview.title}
              </h2>
              <p className="text-sm text-[#425a49] mb-6 leading-relaxed">
                {t.googleReview.subtitle}
              </p>

              {/* Star Selector & CTA */}
              <div className="pb-6 mb-6 border-b border-[#e4dcc2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-[#425a49] block mb-1.5">
                    {t.googleReview.starsLabel}
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setSelectedStars(star)}
                        className="p-0.5 hover:scale-110 transition-transform cursor-pointer"
                        title={`${star} estrelas`}
                        aria-label={`${star} estrelas`}
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            star <= selectedStars
                              ? 'fill-[#c9a15a] text-[#c9a15a]'
                              : 'text-[#d6c5a3]'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="font-extrabold text-lg text-[#0e331a] ml-2 tabular-nums">
                      {selectedStars}.0
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleOpenGoogle}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0e331a] hover:bg-[#164726] text-[#f7f1df] font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.googleReview.ctaButton}</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-[#425a49] mb-5 leading-relaxed">
                <strong className="text-[#0e331a]">Dica: </strong>
                {t.googleReview.instruction}
              </p>

              {/* Quick Review Templates */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-[#0e331a]">
                  {t.googleReview.quickTemplatesTitle}
                </p>

                {t.googleReview.sampleReviews.map((reviewText, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#fcf8eb] border border-[#e4dcc2] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <p className="text-xs sm:text-sm text-[#0e331a] leading-relaxed italic">
                      “{reviewText}”
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopyReview(reviewText, idx)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f7f1df] hover:bg-[#e4dcc2] text-[#0e331a] font-semibold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedIndex === idx ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#0e331a]" />
                          <span>{t.googleReview.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.googleReview.copyTemplate}</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

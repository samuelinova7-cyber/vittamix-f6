import React from 'react';
import { Language } from '../types/menu';
import { translations } from '../data/translations';
import { Clock, MapPin, Instagram, Star, Globe, UtensilsCrossed, MessageCircle } from 'lucide-react';
import { VITTA_ASSETS } from '../data/assets';

interface FooterProps {
  currentLanguage: Language;
  onSelectLanguage: (lang: Language) => void;
  onOpenReviews: () => void;
  onOpenFruitGuide: () => void;
  onScrollToIfood?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentLanguage,
  onSelectLanguage,
  onOpenReviews,
  onOpenFruitGuide,
  onScrollToIfood,
}) => {
  const t = translations[currentLanguage];

  const langs: { code: Language; name: string; flag: string }[] = [
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
  ];

  return (
    <footer id="contato" className="bg-[#0e331a] text-[#e6dfd1] pt-14 pb-12 border-t border-[#164726] scroll-mt-16">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <div className="font-script text-[2.4rem] font-bold text-[#f7f1df] leading-none">
              Vitta Mix
            </div>
            <p className="text-sm text-[#e6dfd1]/90 max-w-md leading-relaxed">
              {t.footer.motto}
            </p>
            <div className="flex items-start gap-2.5 text-sm text-[#e6dfd1]">
              <MapPin className="w-4 h-4 text-[#c9a15a] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-white">{VITTA_ASSETS.location.spot}</p>
                <p className="text-xs text-[#e6dfd1]/75">{VITTA_ASSETS.location.city}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={VITTA_ASSETS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f7f1df] hover:bg-white text-[#0e331a] text-xs font-bold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#16a34a]" />
                <span>WhatsApp (82) 9935-0362</span>
              </a>

              <a
                href={VITTA_ASSETS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#164726] hover:bg-[#2a5733] text-[#f7f1df] text-xs font-semibold transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#c9a15a]" />
                <span>{VITTA_ASSETS.instagramHandle}</span>
              </a>

              <button
                type="button"
                onClick={onOpenReviews}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#164726] hover:bg-[#2a5733] text-[#f7f1df] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Star className="w-3.5 h-3.5 text-[#c9a15a] fill-[#c9a15a]" />
                <span>Avaliar no Google</span>
              </button>

              {onScrollToIfood && (
                <button
                  type="button"
                  onClick={onScrollToIfood}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#164726] hover:bg-[#2a5733] text-[#f7f1df] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <UtensilsCrossed className="w-3.5 h-3.5 text-[#c9a15a]" />
                  <span>iFood</span>
                </button>
              )}
            </div>
          </div>

          {/* Hours & links */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Clock className="w-4 h-4 text-[#c9a15a]" />
              <span>{t.footer.openingHours}</span>
            </div>
            <p className="text-xs text-[#e6dfd1]/85 leading-relaxed">
              {t.footer.hoursDetails}
            </p>
            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={onOpenFruitGuide}
                className="text-xs text-[#c9a15a] hover:text-white underline underline-offset-2 font-semibold block cursor-pointer"
              >
                Guia de Frutas Brasileiras
              </button>
              <a
                href={VITTA_ASSETS.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#e6dfd1] hover:text-[#c9a15a] underline underline-offset-2 font-semibold inline-flex items-center gap-1"
              >
                <MapPin className="w-3.5 h-3.5 text-[#c9a15a]" />
                <span>Ver no Google Maps</span>
              </a>
            </div>
          </div>

          {/* Languages */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Globe className="w-4 h-4 text-[#c9a15a]" />
              <span>Idiomas / Languages</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {langs.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => onSelectLanguage(l.code)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                    currentLanguage === l.code
                      ? 'bg-[#c9a15a] text-[#0e331a]'
                      : 'bg-[#164726] text-[#e6dfd1] hover:bg-[#2a5733] hover:text-white'
                  }`}
                >
                  <span>{l.flag}</span>
                  <span>{l.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#e6dfd1]/70 gap-3">
          <div>
            © {new Date().getFullYear()} Vitta Mix — Praia do Francês. {t.footer.rights}
          </div>
          <div>O sabor que te faz bem · 100% Natural</div>
        </div>
      </div>
    </footer>
  );
};

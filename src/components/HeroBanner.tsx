import React from 'react';
import { Currency, Language } from '../types/menu';
import { translations } from '../data/translations';
import { LanguageSelector } from './LanguageSelector';
import { CurrencySelector } from './CurrencySelector';
import { VITTA_ASSETS } from '../data/assets';
import {
  Search,
  Leaf,
  Clock,
  Sun,
  Globe,
  BookOpen,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';

interface HeroBannerProps {
  currentLanguage: Language;
  onSelectLanguage: (lang: Language) => void;
  currentCurrency: Currency;
  onSelectCurrency: (curr: Currency) => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  onScrollToCategory: (categoryId: string) => void;
  onOpenFruitGuide: () => void;
  onScrollToIfood?: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  currentLanguage,
  onSelectLanguage,
  currentCurrency,
  onSelectCurrency,
  searchTerm,
  onSearchChange,
  onScrollToCategory,
  onOpenFruitGuide,
}) => {
  const t = translations[currentLanguage];

  const heroFeatures = [
    { icon: Leaf, label: t.badgeNatural },
    { icon: Clock, label: t.badgeFresh },
    {
      icon: Sun,
      label:
        currentLanguage === 'pt'
          ? 'Copos 500 ml'
          : currentLanguage === 'en'
          ? '500 ml Cups'
          : currentLanguage === 'es'
          ? 'Vasos 500 ml'
          : currentLanguage === 'fr'
          ? 'Verres 500 ml'
          : '500mlサイズ',
    },
    {
      icon: Globe,
      label:
        currentLanguage === 'pt'
          ? '5 Idiomas'
          : currentLanguage === 'en'
          ? '5 Languages'
          : currentLanguage === 'es'
          ? '5 Idiomas'
          : currentLanguage === 'fr'
          ? '5 Langues'
          : '5言語対応',
    },
  ];

  const heroHeadingLead: Record<Language, string> = {
    pt: 'Cardápio Digital',
    en: 'Digital Menu',
    es: 'Menú Digital',
    fr: 'Menu Numérique',
    ja: 'デジタルメニュー',
  };

  const spotLabel: Record<Language, string> = {
    pt: 'O último quiosque da orla',
    en: 'The last kiosk on the shore',
    es: 'El último quiosco de la orilla',
    fr: 'Le dernier kiosque du bord de mer',
    ja: '海辺の最後のキオスク',
  };

  const fruitGuideLabel: Record<Language, string> = {
    pt: 'Guia das Frutas',
    en: 'Fruit Guide',
    es: 'Guía de Frutas',
    fr: 'Guide des Fruits',
    ja: 'フルーツ図鑑',
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#e4dcc2] min-h-[440px] sm:min-h-[480px] flex items-center scroll-mt-16 bg-[#0e331a]"
    >
      {/* Restored Hero Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={VITTA_ASSETS.heroImageBg}
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      >
        <source src={VITTA_ASSETS.heroVideo} type="video/mp4" />
      </video>

      {/* Warm cream coastal scrim on left for legibility while keeping the video clear on the right */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(100deg, rgba(247,241,223,0.95) 0%, rgba(247,241,223,0.82) 44%, rgba(14,51,26,0.12) 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left column: Headline, subtitle, search, utilities, features */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <h1 className="text-[#0e331a] leading-[1.08] text-balance">
                <span className="block text-xl sm:text-2xl font-semibold text-[#164726] mb-1">
                  {heroHeadingLead[currentLanguage] || heroHeadingLead.pt}
                </span>
                <span className="block text-5xl sm:text-6xl font-extrabold tracking-[-0.02em]">
                  Vitta Mix
                </span>
              </h1>
              <p className="mt-3 text-base text-[#0e331a] font-medium flex items-start gap-2 max-w-md leading-relaxed">
                <Sparkles className="w-4 h-4 text-[#c9a15a] shrink-0 mt-1" />
                <span>{t.brandSubtitle}</span>
              </p>
            </div>

            {/* Search bar */}
            <div className="max-w-md">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-[#425a49] absolute left-4 pointer-events-none" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchPlaceholder}
                  className="w-full pl-11 pr-10 py-2.5 rounded-xl bg-[#fcf8eb]/95 text-[#0e331a] placeholder-[#425a49]/75 border border-[#e4dcc2] focus:border-[#0e331a] focus:bg-white shadow-xs outline-none transition-colors text-sm font-medium"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Limpar busca"
                    className="absolute right-3 p-1 rounded-full text-[#425a49] hover:text-[#0e331a] hover:bg-[#e4dcc2]/60 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <LanguageSelector
                  currentLanguage={currentLanguage}
                  onSelectLanguage={onSelectLanguage}
                />
                <CurrencySelector
                  currentCurrency={currentCurrency}
                  onSelectCurrency={onSelectCurrency}
                />
                <button
                  type="button"
                  onClick={onOpenFruitGuide}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#fcf8eb] hover:bg-white border border-[#e4dcc2] hover:border-[#c9a15a] text-[#0e331a] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#c9a15a]" />
                  <span>{fruitGuideLabel[currentLanguage] || fruitGuideLabel.pt}</span>
                </button>
              </div>
            </div>

            {/* Compact 4-item feature strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-md pt-2 border-t border-[#0e331a]/15">
              {heroFeatures.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onScrollToCategory('special_juices')}
                    className="flex flex-col items-center text-center gap-1 py-1.5 group cursor-pointer"
                  >
                    <Icon className="w-4 h-4 text-[#0e331a] group-hover:text-[#c9a15a] transition-colors" />
                    <span className="text-[11px] font-bold text-[#0e331a] leading-tight">
                      {feat.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column: Open space over the video + Orla badge */}
          <div className="lg:col-span-6 flex justify-start lg:justify-end">
            <div className="bg-[#0e331a]/95 text-white px-4 py-3 rounded-2xl flex items-center gap-2.5 shadow-lg backdrop-blur-xs">
              <MapPin className="w-5 h-5 text-[#c9a15a] shrink-0" />
              <div className="leading-tight">
                <div className="text-xs sm:text-sm font-bold">
                  {spotLabel[currentLanguage] || spotLabel.pt}
                </div>
                <div className="text-[11px] text-[#e6dfd1] font-medium">
                  Praia do Francês · AL
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

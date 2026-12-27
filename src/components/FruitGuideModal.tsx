import React, { useState } from 'react';
import { Language, PulpFruit } from '../types/menu';
import { translations } from '../data/translations';
import { brazilianPulpFruits } from '../data/fruitData';
import { X, MapPin } from 'lucide-react';

interface FruitGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: Language;
  onSelectFruitJuice?: (fruitName: string) => void;
}

export const FruitGuideModal: React.FC<FruitGuideModalProps> = ({
  isOpen,
  onClose,
  currentLanguage,
  onSelectFruitJuice,
}) => {
  const t = translations[currentLanguage];
  const [activeFruit, setActiveFruit] = useState<PulpFruit>(brazilianPulpFruits[0]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0e331a]/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-[#fcf8eb] rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#e4dcc2] flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-6 bg-[#0e331a] text-[#f7f1df] relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar guia"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <p className="text-xs font-semibold text-[#c9a15a] mb-1">
            {t.fruitGuide.badge}
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight mb-1 pr-8">
            {t.fruitGuide.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#e6dfd1] max-w-xl">
            {t.fruitGuide.subtitle}
          </p>
        </div>

        {/* Content */}
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          {/* Selector list */}
          <div className="md:w-1/3 bg-[#f7f1df] border-b md:border-b-0 md:border-r border-[#e4dcc2] p-3 sm:p-4 overflow-y-auto space-y-1 max-h-52 md:max-h-none">
            <div className="text-[11px] font-bold text-[#425a49] px-2 py-1">
              Frutas Nativas
            </div>
            {brazilianPulpFruits.map((fruit) => {
              const isSelected = activeFruit.id === fruit.id;
              const name = fruit.name[currentLanguage] || fruit.name.pt;
              return (
                <button
                  key={fruit.id}
                  type="button"
                  onClick={() => setActiveFruit(fruit)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors flex items-center gap-2.5 text-xs sm:text-sm font-semibold cursor-pointer ${
                    isSelected
                      ? 'bg-[#0e331a] text-[#f7f1df]'
                      : 'text-[#0e331a] hover:bg-[#e4dcc2]/60'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: fruit.color }}
                  />
                  <span className="truncate">{name}</span>
                </button>
              );
            })}
          </div>

          {/* Detail view */}
          <div className="md:w-2/3 p-6 overflow-y-auto space-y-5 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-[#e4dcc2] pb-4">
              <div>
                <h3 className="text-2xl font-extrabold text-[#0e331a]">
                  {activeFruit.name[currentLanguage] || activeFruit.name.pt}
                </h3>
                {activeFruit.scientificName && (
                  <p className="text-xs text-[#425a49] italic">
                    {activeFruit.scientificName}
                  </p>
                )}
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#425a49]">
                <MapPin className="w-3.5 h-3.5 text-[#c9a15a] shrink-0" />
                <span>{activeFruit.origin}</span>
              </div>
            </div>

            {/* Taste bars */}
            <div className="grid grid-cols-2 gap-4 py-1">
              <div>
                <div className="flex justify-between text-xs font-semibold text-[#0e331a] mb-1.5 tabular-nums">
                  <span>{t.fruitGuide.sweetness}</span>
                  <span className="text-[#0e331a]">{activeFruit.sweetness}/5</span>
                </div>
                <div className="h-2 w-full bg-[#e4dcc2] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#c9a15a] rounded-full transition-all duration-300"
                    style={{ width: `${(activeFruit.sweetness / 5) * 100}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-[#0e331a] mb-1.5 tabular-nums">
                  <span>{t.fruitGuide.tartness}</span>
                  <span className="text-[#0e331a]">{activeFruit.tartness}/5</span>
                </div>
                <div className="h-2 w-full bg-[#e4dcc2] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0e331a] rounded-full transition-all duration-300"
                    style={{ width: `${(activeFruit.tartness / 5) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-[#0e331a] mb-1">
                {t.fruitGuide.flavor}
              </h4>
              <p className="text-sm text-[#425a49] leading-relaxed">
                {activeFruit.flavorProfile[currentLanguage] || activeFruit.flavorProfile.pt}
              </p>
            </div>

            <div className="border-t border-[#e4dcc2] pt-4">
              <h4 className="text-xs font-bold text-[#0e331a] mb-1">
                {t.fruitGuide.benefits}
              </h4>
              <p className="text-sm text-[#425a49] leading-relaxed">
                {activeFruit.benefits[currentLanguage] || activeFruit.benefits.pt}
              </p>
            </div>

            {onSelectFruitJuice && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onSelectFruitJuice(activeFruit.name.pt);
                    onClose();
                  }}
                  className="w-full py-3 px-5 rounded-full bg-[#0e331a] hover:bg-[#164726] text-[#f7f1df] font-bold text-sm transition-colors cursor-pointer"
                >
                  Pedir suco de {activeFruit.name[currentLanguage] || activeFruit.name.pt}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

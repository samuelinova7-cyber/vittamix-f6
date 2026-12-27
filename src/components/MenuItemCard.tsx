import React, { useState } from 'react';
import { Currency, Language, MenuItem, MenuItemSize } from '../types/menu';
import { currencyConfigs } from '../data/menuData';
import { Plus, Heart } from 'lucide-react';

interface MenuItemCardProps {
  item: MenuItem;
  currentLanguage: Language;
  currentCurrency: Currency;
  onCustomize: (item: MenuItem, preselectedSize?: MenuItemSize) => void;
  isFavorite: boolean;
  onToggleFavorite: (itemId: string) => void;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  currentLanguage,
  currentCurrency,
  onCustomize,
  isFavorite,
  onToggleFavorite,
}) => {
  const currency = currencyConfigs[currentCurrency] || currencyConfigs.BRL;
  const [imgError, setImgError] = useState(false);

  const [selectedSize, setSelectedSize] = useState<MenuItemSize | undefined>(
    item.sizes ? item.sizes.find((s) => s.isDefault) || item.sizes[0] : undefined
  );

  const priceDelta = selectedSize ? selectedSize.priceDelta : 0;
  const currentPriceBRL = item.basePrice + priceDelta;

  const localizedName = item.name[currentLanguage] || item.name.pt;
  const localizedDesc = item.description[currentLanguage] || item.description.pt;
  const isPopsicle = item.id === 'picoles';

  return (
    <article className="bg-[#fcf8eb] rounded-xl border border-[#e4dcc2] hover:border-[#c9a15a] transition-colors p-3 sm:p-3.5 flex items-center gap-3.5">
      {/* Compact square thumbnail when photo is available */}
      {item.photoUrl && !imgError && (
        <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-lg overflow-hidden bg-[#f7f1df] border border-[#e4dcc2] shrink-0">
          <img
            src={item.photoUrl}
            alt={localizedName}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-sm sm:text-[15px] font-bold text-[#0e331a] leading-snug truncate">
            {localizedName}
          </h4>
          <button
            type="button"
            onClick={() => onToggleFavorite(item.id)}
            aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
            className="p-0.5 text-[#b8aa90] hover:text-[#0e331a] transition-colors shrink-0 cursor-pointer"
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                isFavorite ? 'fill-[#b83b3b] text-[#b83b3b]' : ''
              }`}
            />
          </button>
        </div>

        <p className="text-xs text-[#425a49] leading-snug mt-0.5 line-clamp-2">
          {localizedDesc}
        </p>

        {/* Compact inline option buttons when item has variants (e.g. Água 1un/3un, Cascão 1/2 bolas) */}
        {item.sizes && item.sizes.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            {item.sizes.map((s, idx) => {
              const isSelected = selectedSize?.name.pt === s.name.pt;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedSize(s)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer tabular-nums ${
                    isSelected
                      ? 'bg-[#0e331a] text-[#f7f1df] border-[#0e331a]'
                      : 'bg-[#f7f1df] text-[#0e331a] border-[#e4dcc2] hover:border-[#c9a15a]'
                  }`}
                >
                  {s.name[currentLanguage] || s.name.pt}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Price & compact Add button */}
      <div className="flex flex-col items-end justify-between gap-2 shrink-0 pl-1">
        <div className="text-right leading-none">
          {isPopsicle && (
            <span className="block text-[10px] text-[#425a49] font-medium mb-0.5">
              a partir de
            </span>
          )}
          <span className="text-sm sm:text-base font-extrabold text-[#0e331a] tabular-nums whitespace-nowrap">
            {currency.format(currentPriceBRL, currency.rateFromBRL)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onCustomize(item, selectedSize)}
          aria-label={`Adicionar ${localizedName}`}
          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0e331a] hover:bg-[#164726] text-[#f7f1df] transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};

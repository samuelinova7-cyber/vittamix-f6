import React, { useState, useEffect } from 'react';
import { AddonOption, Currency, Language, MenuItem, MenuItemSize } from '../types/menu';
import { translations } from '../data/translations';
import { addonsList, currencyConfigs } from '../data/menuData';
import { X, Check, Plus, Minus } from 'lucide-react';

interface ItemCustomizerModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: Language;
  currentCurrency: Currency;
  preselectedSize?: MenuItemSize;
  onAddToCart: (
    item: MenuItem,
    size: MenuItemSize | undefined,
    selectedAddons: AddonOption[],
    condensedMilkChoice: 'yes' | 'no' | 'none',
    customNotes: string,
    quantity: number,
    itemTotalBRL: number
  ) => void;
}

export const ItemCustomizerModal: React.FC<ItemCustomizerModalProps> = ({
  item,
  isOpen,
  onClose,
  currentLanguage,
  currentCurrency,
  preselectedSize,
  onAddToCart,
}) => {
  const t = translations[currentLanguage];
  const currency = currencyConfigs[currentCurrency] || currencyConfigs.BRL;

  const [selectedSize, setSelectedSize] = useState<MenuItemSize | undefined>(preselectedSize);
  const [selectedAddons, setSelectedAddons] = useState<AddonOption[]>([]);
  const [condensedMilk, setCondensedMilk] = useState<'yes' | 'no' | 'none'>('none');
  const [customNotes, setCustomNotes] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (item) {
      if (preselectedSize) {
        setSelectedSize(preselectedSize);
      } else if (item.sizes && item.sizes.length > 0) {
        setSelectedSize(item.sizes.find((s) => s.isDefault) || item.sizes[0]);
      } else {
        setSelectedSize(undefined);
      }
      setSelectedAddons([]);
      setCondensedMilk(item.id === 'antestresse' ? 'yes' : 'none');
      setCustomNotes('');
      setQuantity(1);
    }
  }, [item, preselectedSize]);

  if (!isOpen || !item) return null;

  const toggleAddon = (addon: AddonOption) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const basePrice = item.basePrice;
  const sizeDelta = selectedSize ? selectedSize.priceDelta : 0;
  const addonsTotal = selectedAddons.reduce((acc, curr) => acc + curr.price, 0);
  const unitTotalBRL = basePrice + sizeDelta + addonsTotal;
  const grandTotalBRL = unitTotalBRL * quantity;

  const handleConfirm = () => {
    onAddToCart(
      item,
      selectedSize,
      selectedAddons,
      condensedMilk,
      customNotes.trim(),
      quantity,
      grandTotalBRL
    );
    onClose();
  };

  const localizedName = item.name[currentLanguage] || item.name.pt;
  const localizedDesc = item.description[currentLanguage] || item.description.pt;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0e331a]/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-[#f7f1df] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#e4dcc2] flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-6 bg-[#0e331a] text-[#f7f1df] relative overflow-hidden">
          {item.photoUrl && (
            <div className="absolute inset-0 z-0 opacity-25">
              <img
                src={item.photoUrl}
                alt={localizedName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0e331a]/70" />
            </div>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="relative z-10 pr-8">
            <p className="text-xs font-semibold text-[#c9a15a] mb-1">Vitta Mix</p>
            <h2 className="text-xl sm:text-2xl font-extrabold leading-tight text-white mb-1">
              {localizedName}
            </h2>
            {item.slogan && (
              <p className="text-xs font-medium text-[#c9a15a] italic mb-1">
                “{item.slogan[currentLanguage] || item.slogan.pt}”
              </p>
            )}
            <p className="text-xs sm:text-sm text-[#e6dfd1] line-clamp-2">
              {localizedDesc}
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-[#0e331a] text-sm flex-1">
          {item.sizes && item.sizes.length > 0 && (
            <div>
              <label className="block text-xs font-bold text-[#0e331a] mb-2">
                {t.customizer.chooseSize}
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {item.sizes.map((s, idx) => {
                  const isSelected = selectedSize?.volumeOrLabel === s.volumeOrLabel;
                  const sizePriceBRL = item.basePrice + s.priceDelta;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedSize(s)}
                      className={`p-3 rounded-xl border text-left transition-colors flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'border-[#0e331a] bg-[#0e331a] text-[#f7f1df]'
                          : 'border-[#e4dcc2] hover:border-[#c9a15a] bg-[#fcf8eb] text-[#0e331a]'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-xs">
                          {s.name[currentLanguage] || s.name.pt}
                        </div>
                        <div
                          className={`text-[11px] tabular-nums ${
                            isSelected ? 'text-[#e6dfd1]' : 'text-[#425a49]'
                          }`}
                        >
                          {s.volumeOrLabel}
                        </div>
                        <div
                          className={`text-xs font-bold tabular-nums mt-1 ${
                            isSelected ? 'text-[#c9a15a]' : 'text-[#0e331a]'
                          }`}
                        >
                          {currency.format(sizePriceBRL, currency.rateFromBRL)}
                        </div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-[#c9a15a] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {(item.id === 'antestresse' || item.categoryId === 'acai_mix') && (
            <div className="pt-4 border-t border-[#e4dcc2]">
              <label className="block text-xs font-bold text-[#0e331a] mb-2">
                {t.customizer.condensedMilkPrompt}
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setCondensedMilk('yes')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors text-left cursor-pointer ${
                    condensedMilk === 'yes'
                      ? 'bg-[#0e331a] text-[#f7f1df] border-[#0e331a]'
                      : 'bg-[#fcf8eb] text-[#0e331a] border-[#e4dcc2] hover:border-[#c9a15a]'
                  }`}
                >
                  {t.customizer.condensedMilkYes}
                </button>
                <button
                  type="button"
                  onClick={() => setCondensedMilk('no')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors text-left cursor-pointer ${
                    condensedMilk === 'no'
                      ? 'bg-[#0e331a] text-[#f7f1df] border-[#0e331a]'
                      : 'bg-[#fcf8eb] text-[#0e331a] border-[#e4dcc2] hover:border-[#c9a15a]'
                  }`}
                >
                  {t.customizer.condensedMilkNo}
                </button>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-[#e4dcc2]">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-[#0e331a]">
                {t.customizer.chooseAddons}
              </label>
              <span className="text-[11px] text-[#425a49]">Opcional</span>
            </div>
            <div className="space-y-2">
              {addonsList.map((addon) => {
                const isSelected = selectedAddons.some((a) => a.id === addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon)}
                    className={`w-full p-3 rounded-xl border text-left transition-colors flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'border-[#0e331a] bg-[#fcf8eb]'
                        : 'border-[#e4dcc2] hover:border-[#c9a15a] bg-[#fcf8eb]/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'border-[#0e331a] bg-[#0e331a] text-[#f7f1df]'
                            : 'border-[#d6c5a3] bg-white'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <div>
                        <div className="font-bold text-[#0e331a] text-xs sm:text-sm">
                          {addon.name[currentLanguage] || addon.name.pt}
                        </div>
                        {addon.highlight && (
                          <div className="text-[11px] text-[#425a49]">
                            {addon.highlight[currentLanguage] || addon.highlight.pt}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-xs font-bold text-[#0e331a] tabular-nums">
                      +{currency.format(addon.price, currency.rateFromBRL)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-[#e4dcc2]">
            <label className="block text-xs font-bold text-[#0e331a] mb-1.5">
              {t.customizer.specialNotesPrompt}
            </label>
            <input
              type="text"
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder={t.customizer.specialNotesPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#fcf8eb] border border-[#e4dcc2] focus:border-[#0e331a] text-xs sm:text-sm outline-none text-[#0e331a] placeholder-[#425a49]/70"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs font-bold text-[#0e331a]">
              {t.customizer.quantity}
            </span>
            <div className="flex items-center gap-3 bg-[#fcf8eb] p-1 rounded-full border border-[#e4dcc2]">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Diminuir"
                className="w-8 h-8 rounded-full text-[#0e331a] hover:bg-[#e4dcc2]/60 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-extrabold text-sm w-6 text-center tabular-nums text-[#0e331a]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Aumentar"
                className="w-8 h-8 rounded-full bg-[#0e331a] text-[#f7f1df] hover:bg-[#164726] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 bg-[#fcf8eb] border-t border-[#e4dcc2] flex items-center justify-between gap-4">
          <div className="tabular-nums">
            <div className="text-[11px] text-[#425a49] font-semibold">Total</div>
            <div className="text-xl sm:text-2xl font-extrabold text-[#0e331a]">
              {currency.format(grandTotalBRL, currency.rateFromBRL)}
            </div>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="flex-1 max-w-xs py-3 px-5 rounded-full bg-[#0e331a] hover:bg-[#164726] text-[#f7f1df] font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t.customizer.addToOrder}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

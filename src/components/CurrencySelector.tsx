import React, { useState, useRef, useEffect } from 'react';
import { Currency } from '../types/menu';
import { Coins, ChevronDown, Check } from 'lucide-react';
import { currencyConfigs } from '../data/menuData';

interface CurrencySelectorProps {
  currentCurrency: Currency;
  onSelectCurrency: (curr: Currency) => void;
}

const currencies: { code: Currency; symbol: string; label: string }[] = [
  { code: 'BRL', symbol: 'R$', label: 'Real Brasileiro' },
  { code: 'USD', symbol: '$', label: 'US Dollar' },
  { code: 'EUR', symbol: '€', label: 'Euro' },
  { code: 'JPY', symbol: '¥', label: 'Japanese Yen' },
];

export const CurrencySelector: React.FC<CurrencySelectorProps> = ({
  currentCurrency,
  onSelectCurrency,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const active = currencyConfigs[currentCurrency] || currencyConfigs.BRL;

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#fcf8eb] hover:bg-white border border-[#e4dcc2] hover:border-[#c9a15a] text-[#0e331a] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a15a] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        title="Moeda / Currency"
      >
        <span className="font-bold text-[#0e331a]">{active.symbol}</span>
        <span>{currentCurrency}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#425a49] transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-2 w-48 rounded-2xl bg-[#fcf8eb] shadow-xl border border-[#e4dcc2] py-1.5 z-50">
          <div className="px-3.5 py-2 text-[11px] font-bold text-[#0e331a] border-b border-[#e4dcc2] flex items-center gap-1.5">
            <Coins className="w-3.5 h-3.5 text-[#c9a15a]" />
            <span>Moeda / Currency</span>
          </div>
          {currencies.map((c) => {
            const isSelected = c.code === currentCurrency;
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => {
                  onSelectCurrency(c.code);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2 flex items-center justify-between text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#f7f1df] text-[#0e331a] font-bold'
                    : 'text-[#0e331a] hover:bg-[#f7f1df]/60 font-medium'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-6 text-center font-bold text-[#0e331a]">
                    {c.symbol}
                  </span>
                  <div>
                    <div className="leading-tight">{c.code}</div>
                    <div className="text-[10px] text-[#425a49] font-normal">{c.label}</div>
                  </div>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#0e331a]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

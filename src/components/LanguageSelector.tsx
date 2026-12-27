import React, { useState, useRef, useEffect } from 'react';
import { Language } from '../types/menu';
import { Globe, ChevronDown, Check } from 'lucide-react';

interface LanguageSelectorProps {
  currentLanguage: Language;
  onSelectLanguage: (lang: Language) => void;
}

const languages: { code: Language; label: string; nativeName: string; flag: string }[] = [
  { code: 'pt', label: 'Português', nativeName: 'Português (BR)', flag: '🇧🇷' },
  { code: 'en', label: 'English', nativeName: 'English (US/UK)', flag: '🇬🇧' },
  { code: 'es', label: 'Español', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'ja', label: '日本語', nativeName: '日本語 (Japanese)', flag: '🇯🇵' },
];

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  currentLanguage,
  onSelectLanguage,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeLang = languages.find((l) => l.code === currentLanguage) || languages[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#fcf8eb] hover:bg-white border border-[#e4dcc2] hover:border-[#c9a15a] text-[#0e331a] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a15a] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        title="Alterar idioma / Switch language"
      >
        <span className="text-sm leading-none">{activeLang.flag}</span>
        <span>{activeLang.label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#425a49] transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-2 w-52 rounded-2xl bg-[#fcf8eb] shadow-xl border border-[#e4dcc2] py-1.5 z-50">
          <div className="px-3.5 py-2 text-[11px] font-bold text-[#0e331a] border-b border-[#e4dcc2] flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-[#c9a15a]" />
            <span>Idiomas / Languages</span>
          </div>
          {languages.map((lang) => {
            const isSelected = lang.code === currentLanguage;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  onSelectLanguage(lang.code);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#f7f1df] text-[#0e331a] font-bold'
                    : 'text-[#0e331a] hover:bg-[#f7f1df]/60 font-medium'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-base leading-none">{lang.flag}</span>
                  <div>
                    <div className="leading-tight">{lang.label}</div>
                    <div className="text-[10px] text-[#425a49] font-normal">
                      {lang.nativeName}
                    </div>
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

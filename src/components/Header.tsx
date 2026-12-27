import React, { useState } from 'react';
import { Currency, Language } from '../types/menu';
import { currencyConfigs } from '../data/menuData';
import { VITTA_ASSETS } from '../data/assets';
import { MessageCircle, ShoppingBag, Menu, X } from 'lucide-react';

interface HeaderProps {
  currentLanguage: Language;
  currentCurrency: Currency;
  cartItemCount: number;
  cartTotalBRL: number;
  onOpenCart: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const navLabels: Record<
  Language,
  {
    home: string;
    menu: string;
    about: string;
    location: string;
    contact: string;
    whatsapp: string;
  }
> = {
  pt: {
    home: 'Início',
    menu: 'Cardápio',
    about: 'Sobre',
    location: 'Localização',
    contact: 'Contato',
    whatsapp: 'WhatsApp',
  },
  en: {
    home: 'Home',
    menu: 'Menu',
    about: 'About',
    location: 'Location',
    contact: 'Contact',
    whatsapp: 'WhatsApp',
  },
  es: {
    home: 'Inicio',
    menu: 'Menú',
    about: 'Nosotros',
    location: 'Ubicación',
    contact: 'Contacto',
    whatsapp: 'WhatsApp',
  },
  fr: {
    home: 'Accueil',
    menu: 'Carte',
    about: 'À propos',
    location: 'Lieu',
    contact: 'Contact',
    whatsapp: 'WhatsApp',
  },
  ja: {
    home: 'ホーム',
    menu: 'メニュー',
    about: '概要',
    location: '場所',
    contact: '連絡先',
    whatsapp: 'WhatsApp',
  },
};

export const Header: React.FC<HeaderProps> = ({
  currentLanguage,
  currentCurrency,
  cartItemCount,
  cartTotalBRL,
  onOpenCart,
  onScrollToSection,
}) => {
  const currency = currencyConfigs[currentCurrency] || currencyConfigs.BRL;
  const labels = navLabels[currentLanguage] || navLabels.pt;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('cardapio');
  const [logoError, setLogoError] = useState(false);

  const navItems = [
    { id: 'inicio', label: labels.home },
    { id: 'cardapio', label: labels.menu },
    { id: 'sobre', label: labels.about },
    { id: 'localizacao', label: labels.location },
    { id: 'contato', label: labels.contact },
  ];

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    if (sectionId === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    onScrollToSection(sectionId);
  };

  return (
    <header className="bg-[#0e331a] text-[#f7f1df] sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Circular Vitta Mix Logo */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('inicio');
          }}
          className="flex items-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a15a] rounded-full"
          aria-label="Vitta Mix"
        >
          {!logoError ? (
            <img
              src={VITTA_ASSETS.logo}
              alt="Vitta Mix"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-11 w-11 rounded-full bg-[#f7f1df] p-0.5 object-cover"
            />
          ) : (
            <span className="h-11 w-11 rounded-full bg-[#f7f1df] text-[#0e331a] font-script font-bold text-xl flex items-center justify-center">
              VM
            </span>
          )}
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 text-sm font-semibold"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`pb-0.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  isActive
                    ? 'border-[#c9a15a] text-[#c9a15a]'
                    : 'border-transparent text-[#f7f1df] hover:text-[#c9a15a]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: WhatsApp / Cart Order button */}
        <div className="flex items-center gap-2 shrink-0">
          {cartItemCount > 0 ? (
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 bg-[#f7f1df] hover:bg-white text-[#0e331a] font-bold text-xs sm:text-sm px-4 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              <ShoppingBag className="w-4 h-4 text-[#0e331a] shrink-0" />
              <span>
                {currency.format(cartTotalBRL, currency.rateFromBRL)} ({cartItemCount})
              </span>
            </button>
          ) : (
            <a
              href={VITTA_ASSETS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#f7f1df] hover:bg-white text-[#0e331a] font-bold text-xs sm:text-sm px-4 py-2 rounded-full transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#16a34a] shrink-0" />
              <span>{labels.whatsapp}</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full text-[#f7f1df] hover:bg-[#164726] transition-colors shrink-0 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navegação móvel"
          className="md:hidden bg-[#164726] border-t border-white/10 px-4 py-3 flex flex-col gap-1"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left py-2.5 px-3 text-sm font-semibold rounded-lg transition-colors ${
                  isActive
                    ? 'bg-[#0e331a] text-[#c9a15a]'
                    : 'text-[#f7f1df] hover:bg-[#0e331a]/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};

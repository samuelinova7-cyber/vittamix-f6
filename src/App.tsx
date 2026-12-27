import React, { useState, useEffect, useMemo } from 'react';
import {
  AddonOption,
  CartItem,
  Currency,
  Language,
  MenuItem,
  MenuItemSize,
} from './types/menu';
import {
  specialJuices,
  acaiMixes,
  pulpJuiceItems,
  drinksAndSnacks,
  currencyConfigs,
} from './data/menuData';
import { translations } from './data/translations';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { MenuItemCard } from './components/MenuItemCard';
import { ItemCustomizerModal } from './components/ItemCustomizerModal';
import { CartDrawer } from './components/CartDrawer';
import { FruitGuideModal } from './components/FruitGuideModal';
import { GoogleReviewSection } from './components/GoogleReviewSection';
import { IfoodSection } from './components/IfoodSection';
import { InstagramSection } from './components/InstagramSection';
import { Footer } from './components/Footer';
import { ArrowRight, Search } from 'lucide-react';

export default function App() {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('vittamix_lang');
    return (saved as Language) || 'pt';
  });

  const [currentCurrency, setCurrentCurrency] = useState<Currency>(() => {
    const saved = localStorage.getItem('vittamix_curr');
    return (saved as Currency) || 'BRL';
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('vittamix_favs');
      return saved ? JSON.parse(saved) : ['vitta_sunset', 'mix_power'];
    } catch {
      return ['vitta_sunset', 'mix_power'];
    }
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('vittamix_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [customizingSize, setCustomizingSize] = useState<MenuItemSize | undefined>(undefined);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFruitGuideOpen, setIsFruitGuideOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('vittamix_lang', currentLanguage);
  }, [currentLanguage]);

  useEffect(() => {
    localStorage.setItem('vittamix_curr', currentCurrency);
  }, [currentCurrency]);

  useEffect(() => {
    localStorage.setItem('vittamix_favs', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('vittamix_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const t = translations[currentLanguage];
  const currency = currencyConfigs[currentCurrency] || currencyConfigs.BRL;

  const handleToggleFavorite = (itemId: string) => {
    setFavorites((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const handleOpenCustomize = (item: MenuItem, preselectedSize?: MenuItemSize) => {
    setCustomizingItem(item);
    setCustomizingSize(preselectedSize);
    setIsCustomizerOpen(true);
  };

  const handleAddToCart = (
    item: MenuItem,
    size: MenuItemSize | undefined,
    selectedAddons: AddonOption[],
    condensedMilkChoice: 'yes' | 'no' | 'none',
    customNotes: string,
    quantity: number,
    itemTotalBRL: number
  ) => {
    const newItem: CartItem = {
      cartItemId: `${item.id}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      menuItem: item,
      size,
      selectedAddons,
      condensedMilkChoice,
      customNotes,
      quantity,
      itemTotalBRL,
    };
    setCartItems((prev) => [newItem, ...prev]);
  };

  const handleUpdateCartQuantity = (cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.cartItemId === cartItemId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            const singleUnitPrice = item.itemTotalBRL / item.quantity;
            return {
              ...item,
              quantity: newQty,
              itemTotalBRL: singleUnitPrice * newQty,
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filterItem = (item: MenuItem) => {
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const name = (item.name[currentLanguage] || item.name.pt).toLowerCase();
      const origName = item.name.pt.toLowerCase();
      const desc = (item.description[currentLanguage] || item.description.pt).toLowerCase();
      const ingr = (item.ingredients[currentLanguage] || item.ingredients.pt).toLowerCase();
      const matchesSearch =
        name.includes(q) || origName.includes(q) || desc.includes(q) || ingr.includes(q);
      if (!matchesSearch) return false;
    }

    if (activeFilter === 'all') return true;
    if (activeFilter === 'popular') return item.popular || favorites.includes(item.id);
    if (activeFilter === 'energy') return item.tags.includes('energy');
    if (activeFilter === 'detox') return item.tags.includes('detox');
    if (activeFilter === 'citrus') return item.tags.includes('citrus');
    if (activeFilter === 'vegan') return item.tags.includes('vegan');

    return true;
  };

  const filteredSpecialJuices = useMemo(
    () => specialJuices.filter(filterItem),
    [searchTerm, activeFilter, currentLanguage, favorites]
  );

  const filteredAcaiMixes = useMemo(
    () => acaiMixes.filter(filterItem),
    [searchTerm, activeFilter, currentLanguage, favorites]
  );

  const filteredPulpJuiceItems = useMemo(
    () => pulpJuiceItems.filter(filterItem),
    [searchTerm, activeFilter, currentLanguage, favorites]
  );

  const filteredDrinksAndSnacks = useMemo(
    () => drinksAndSnacks.filter(filterItem),
    [searchTerm, activeFilter, currentLanguage, favorites]
  );

  const totalMatchesCount =
    filteredSpecialJuices.length +
    filteredAcaiMixes.length +
    filteredPulpJuiceItems.length +
    filteredDrinksAndSnacks.length;

  const cartTotalBRL = cartItems.reduce((acc, curr) => acc + curr.itemTotalBRL, 0);
  const cartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  const filterTabs = [
    { id: 'all', label: t.filters.all },
    { id: 'popular', label: t.filters.favorites },
    { id: 'energy', label: t.filters.energy },
    { id: 'detox', label: t.filters.detox },
    { id: 'citrus', label: t.filters.citrus },
    { id: 'vegan', label: t.filters.vegan },
  ];

  const menuTitle: Record<Language, string> = {
    pt: 'Cardápio',
    en: 'Our Menu',
    es: 'Menú',
    fr: 'La Carte',
    ja: 'メニュー',
  };

  const cupNote: Record<Language, string> = {
    pt: 'Observação: todos os copos de suco e mix são de 500 ml.',
    en: 'Note: all juice and mix cups are 500 ml.',
    es: 'Nota: todos los vasos de jugo y mix son de 500 ml.',
    fr: 'Remarque : tous les verres de jus et mix font 500 ml.',
    ja: '※ジュースとミックスはすべて500 mlカップです。',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f1df] text-[#0e331a] font-sans selection:bg-[#0e331a] selection:text-[#f7f1df]">
      <Header
        currentLanguage={currentLanguage}
        currentCurrency={currentCurrency}
        cartItemCount={cartCount}
        cartTotalBRL={cartTotalBRL}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      <HeroBanner
        currentLanguage={currentLanguage}
        onSelectLanguage={setCurrentLanguage}
        currentCurrency={currentCurrency}
        onSelectCurrency={setCurrentCurrency}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        onScrollToCategory={handleScrollToSection}
        onOpenFruitGuide={() => setIsFruitGuideOpen(true)}
        onScrollToIfood={() => handleScrollToSection('ifood-delivery')}
      />

      <main
        id="cardapio"
        className="flex-1 w-full max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 scroll-mt-16"
      >
        {/* Title, 500ml note & Filters */}
        <div className="text-center space-y-4">
          <h2 className="section-heading-rule text-2xl sm:text-3xl font-extrabold text-[#0e331a] tracking-[0.08em] uppercase">
            {menuTitle[currentLanguage] || menuTitle.pt}
          </h2>

          <p className="text-xs sm:text-sm font-semibold text-[#425a49]">
            {cupNote[currentLanguage] || cupNote.pt}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'bg-[#0e331a] text-[#f7f1df] border-[#0e331a]'
                      : 'bg-[#fcf8eb] text-[#0e331a] border-[#e4dcc2] hover:border-[#c9a15a]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {(searchTerm || activeFilter !== 'all') && (
            <div className="inline-flex items-center gap-3 text-xs text-[#425a49]">
              <span>
                <strong className="text-[#0e331a] tabular-nums">{totalMatchesCount}</strong> itens
                {searchTerm && ` para "${searchTerm}"`}
              </span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setActiveFilter('all');
                }}
                className="font-semibold text-[#0e331a] underline underline-offset-2 hover:text-[#c9a15a] cursor-pointer"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>

        {/* 1. SUCOS ESPECIAIS (500 ml) */}
        {filteredSpecialJuices.length > 0 && (
          <section id="special_juices" className="scroll-mt-24">
            <div className="flex items-baseline justify-between gap-2 mb-4 border-b border-[#e4dcc2] pb-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0e331a]">
                Sucos Especiais <span className="text-xs font-semibold text-[#425a49]">· 500 ml</span>
              </h3>
              <span className="text-xs text-[#425a49] tabular-nums">
                {filteredSpecialJuices.length} itens
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredSpecialJuices.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  currentLanguage={currentLanguage}
                  currentCurrency={currentCurrency}
                  onCustomize={handleOpenCustomize}
                  isFavorite={favorites.includes(item.id)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          </section>
        )}

        {/* 2. MIXES DE AÇAÍ (500 ml) */}
        {filteredAcaiMixes.length > 0 && (
          <section id="acai_mix" className="scroll-mt-24">
            <div className="flex items-baseline justify-between gap-2 mb-4 border-b border-[#e4dcc2] pb-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0e331a]">
                Mixes <span className="text-xs font-semibold text-[#425a49]">· 500 ml</span>
              </h3>
              <span className="text-xs text-[#425a49] tabular-nums">
                {filteredAcaiMixes.length} itens
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredAcaiMixes.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  currentLanguage={currentLanguage}
                  currentCurrency={currentCurrency}
                  onCustomize={handleOpenCustomize}
                  isFavorite={favorites.includes(item.id)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          </section>
        )}

        {/* 3. SUCOS DA POLPA (500 ml) */}
        {filteredPulpJuiceItems.length > 0 && (
          <section id="pulp_juices" className="scroll-mt-24">
            <div className="flex items-baseline justify-between gap-2 mb-4 border-b border-[#e4dcc2] pb-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0e331a]">
                Sucos da Polpa <span className="text-xs font-semibold text-[#425a49]">· 500 ml</span>
              </h3>
              <span className="text-xs text-[#425a49] tabular-nums">
                {filteredPulpJuiceItems.length} sabores
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredPulpJuiceItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  currentLanguage={currentLanguage}
                  currentCurrency={currentCurrency}
                  onCustomize={handleOpenCustomize}
                  isFavorite={favorites.includes(item.id)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          </section>
        )}

        {/* 4. BEBIDAS & LANCHES */}
        {filteredDrinksAndSnacks.length > 0 && (
          <section id="drinks_snacks" className="scroll-mt-24">
            <div className="flex items-baseline justify-between gap-2 mb-4 border-b border-[#e4dcc2] pb-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0e331a]">
                Bebidas, Lanches &amp; Sorvetes
              </h3>
              <span className="text-xs text-[#425a49] tabular-nums">
                {filteredDrinksAndSnacks.length} itens
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredDrinksAndSnacks.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  currentLanguage={currentLanguage}
                  currentCurrency={currentCurrency}
                  onCustomize={handleOpenCustomize}
                  isFavorite={favorites.includes(item.id)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          </section>
        )}

        {/* Empty state */}
        {totalMatchesCount === 0 && (
          <div className="py-12 text-center bg-[#fcf8eb] rounded-2xl border border-[#e4dcc2] px-6">
            <div className="w-10 h-10 rounded-full bg-[#f7f1df] text-[#0e331a] flex items-center justify-center mx-auto mb-2.5">
              <Search className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-[#0e331a] mb-1">
              Nenhum item encontrado
            </h3>
            <p className="text-xs sm:text-sm text-[#425a49] mb-4">
              Tente buscar por outro ingrediente ou limpe os filtros.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setActiveFilter('all');
              }}
              className="px-4 py-2 rounded-full bg-[#0e331a] text-[#f7f1df] text-xs font-bold hover:bg-[#164726] transition-colors cursor-pointer"
            >
              Ver Cardápio Completo
            </button>
          </div>
        )}
      </main>

      <IfoodSection currentLanguage={currentLanguage} />
      <GoogleReviewSection currentLanguage={currentLanguage} />
      <InstagramSection currentLanguage={currentLanguage} />

      <Footer
        currentLanguage={currentLanguage}
        onSelectLanguage={setCurrentLanguage}
        onOpenReviews={() => handleScrollToSection('google-reviews')}
        onOpenFruitGuide={() => setIsFruitGuideOpen(true)}
        onScrollToIfood={() => handleScrollToSection('ifood-delivery')}
      />

      {/* Mobile Floating Cart Bar */}
      {cartCount > 0 && !isCartOpen && (
        <div className="fixed bottom-4 left-4 right-4 z-40 sm:hidden">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full py-3 px-5 rounded-full bg-[#0e331a] text-[#f7f1df] font-bold text-sm shadow-xl flex items-center justify-between border border-[#c9a15a]/40 cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-[#c9a15a] text-[#0e331a] text-xs font-extrabold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
              <span>Ver Pedido</span>
            </div>
            <div className="flex items-center gap-2 tabular-nums">
              <span className="text-base font-extrabold">
                {currency.format(cartTotalBRL, currency.rateFromBRL)}
              </span>
              <ArrowRight className="w-4 h-4 text-[#c9a15a]" />
            </div>
          </button>
        </div>
      )}

      <ItemCustomizerModal
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        item={customizingItem}
        preselectedSize={customizingSize}
        currentLanguage={currentLanguage}
        currentCurrency={currentCurrency}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        currentLanguage={currentLanguage}
        currentCurrency={currentCurrency}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      <FruitGuideModal
        isOpen={isFruitGuideOpen}
        onClose={() => setIsFruitGuideOpen(false)}
        currentLanguage={currentLanguage}
        onSelectFruitJuice={(fruitPt) => {
          setSearchTerm(fruitPt);
          handleScrollToSection('cardapio');
        }}
      />
    </div>
  );
}

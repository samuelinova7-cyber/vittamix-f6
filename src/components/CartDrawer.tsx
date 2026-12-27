import React, { useState } from 'react';
import { CartItem, Currency, Language } from '../types/menu';
import { translations } from '../data/translations';
import { currencyConfigs } from '../data/menuData';
import { X, Trash2, ShoppingBag, Plus, Minus, MessageCircle, Copy, Check } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  currentLanguage: Language;
  currentCurrency: Currency;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  currentLanguage,
  currentCurrency,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const t = translations[currentLanguage];
  const currency = currencyConfigs[currentCurrency] || currencyConfigs.BRL;
  const [copiedToast, setCopiedToast] = useState(false);

  if (!isOpen) return null;

  const totalBRL = cartItems.reduce((acc, item) => acc + item.itemTotalBRL, 0);

  const generateOrderText = () => {
    let message = `🌿 *PEDIDO — VITTA MIX*\n`;
    message += `📅 Data: ${new Date().toLocaleDateString()}\n`;
    message += `--------------------------------\n`;

    cartItems.forEach((item, index) => {
      const name = item.menuItem.name[currentLanguage] || item.menuItem.name.pt;
      const sizeStr = item.size ? ` (${item.size.volumeOrLabel})` : '';
      message += `*${index + 1}. ${item.quantity}x ${name}${sizeStr}*\n`;

      if (item.condensedMilkChoice === 'yes') {
        message += `   • Leite condensado: Sim\n`;
      } else if (item.condensedMilkChoice === 'no') {
        message += `   • Leite condensado: Não (versão leve)\n`;
      }

      if (item.selectedAddons.length > 0) {
        const addonsNames = item.selectedAddons
          .map((a) => a.name[currentLanguage] || a.name.pt)
          .join(', ');
        message += `   • Adicionais: ${addonsNames}\n`;
      }

      if (item.customNotes) {
        message += `   • Obs: "${item.customNotes}"\n`;
      }

      message += `   • Subtotal: R$ ${item.itemTotalBRL.toFixed(2)}\n\n`;
    });

    message += `--------------------------------\n`;
    message += `*TOTAL ESTIMADO: R$ ${totalBRL.toFixed(2)}*\n`;
    if (currentCurrency !== 'BRL') {
      message += `(Aprox. ${currency.format(totalBRL, currency.rateFromBRL)})\n`;
    }
    message += `\nOlá Vitta Mix! Gostaria de confirmar a disponibilidade e o tempo estimado para este pedido.`;

    return message;
  };

  const handleCopyOrder = () => {
    navigator.clipboard.writeText(generateOrderText());
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2500);
  };

  const handleSendWhatsApp = () => {
    const encoded = encodeURIComponent(generateOrderText());
    window.open(
      `https://wa.me/558299350362?text=${encoded}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#0e331a]/55 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-[#f7f1df] h-full shadow-2xl flex flex-col justify-between border-l border-[#e4dcc2]">
        {/* Header */}
        <div className="p-5 bg-[#0e331a] text-[#f7f1df] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-[#c9a15a]" />
            <div>
              <h2 className="font-bold text-base sm:text-lg leading-tight">
                {t.cart.title}
              </h2>
              <span className="text-xs text-[#e6dfd1]/80 tabular-nums">
                {cartItems.length} {t.cart.itemsCount}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="p-2 rounded-full hover:bg-[#164726] text-[#e6dfd1] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-3">
          {cartItems.length === 0 ? (
            <div className="py-16 text-center text-[#425a49]">
              <div className="w-14 h-14 rounded-full bg-[#fcf8eb] border border-[#e4dcc2] text-[#0e331a] flex items-center justify-center mx-auto mb-3">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-[#0e331a] text-base mb-1">
                {t.cart.emptyTitle}
              </h3>
              <p className="text-xs sm:text-sm max-w-xs mx-auto leading-relaxed">
                {t.cart.emptySubtitle}
              </p>
            </div>
          ) : (
            cartItems.map((item) => {
              const name = item.menuItem.name[currentLanguage] || item.menuItem.name.pt;
              return (
                <div
                  key={item.cartItemId}
                  className="p-4 rounded-xl bg-[#fcf8eb] border border-[#e4dcc2] flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-[#0e331a] text-sm leading-snug">
                        {name}
                      </h4>
                      {item.size && (
                        <p className="text-xs text-[#425a49] tabular-nums mt-0.5">
                          {item.size.name[currentLanguage] || item.size.name.pt} · {item.size.volumeOrLabel}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.cartItemId)}
                      className="text-[#425a49]/60 hover:text-[#b83b3b] p-1 rounded-md transition-colors cursor-pointer"
                      aria-label="Remover item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {item.selectedAddons.length > 0 && (
                    <div className="text-xs text-[#425a49] border-t border-[#e4dcc2]/80 pt-2">
                      <span className="font-semibold text-[#0e331a] block mb-0.5">
                        {t.cart.addonsIncluded}
                      </span>
                      <ul className="space-y-0.5">
                        {item.selectedAddons.map((addon) => (
                          <li key={addon.id} className="tabular-nums">
                            + {addon.name[currentLanguage] || addon.name.pt} ({currency.format(addon.price, currency.rateFromBRL)})
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.condensedMilkChoice === 'yes' && (
                    <p className="text-xs text-[#164726] font-medium">
                      Com leite condensado
                    </p>
                  )}
                  {item.condensedMilkChoice === 'no' && (
                    <p className="text-xs text-[#425a49] font-medium">
                      Sem leite condensado (versão leve)
                    </p>
                  )}

                  {item.customNotes && (
                    <p className="text-xs text-[#425a49] italic">
                      “{item.customNotes}”
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-2.5 border-t border-[#e4dcc2]/80 mt-1">
                    <div className="flex items-center gap-2 bg-[#f7f1df] px-2 py-1 rounded-full border border-[#e4dcc2]">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                        aria-label="Diminuir quantidade"
                        className="text-[#0e331a] hover:text-[#c9a15a] p-1 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-bold text-xs min-w-4 text-center tabular-nums text-[#0e331a]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                        aria-label="Aumentar quantidade"
                        className="text-[#0e331a] hover:text-[#c9a15a] p-1 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="font-extrabold text-[#0e331a] text-sm tabular-nums">
                      {currency.format(item.itemTotalBRL, currency.rateFromBRL)}
                    </div>
                  </div>
                </div>
              );
            })
          )}

          {cartItems.length > 0 && (
            <div className="text-right pt-1">
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs text-[#425a49] hover:text-[#b83b3b] font-semibold underline underline-offset-2 cursor-pointer"
              >
                {t.cart.clearCart}
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-[#e4dcc2] bg-[#fcf8eb] space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-bold text-[#425a49] uppercase tracking-wide">
                {t.cart.subtotal}
              </span>
              <div className="text-right tabular-nums">
                <span className="text-2xl font-extrabold text-[#0e331a]">
                  {currency.format(totalBRL, currency.rateFromBRL)}
                </span>
                {currentCurrency !== 'BRL' && (
                  <div className="text-xs text-[#425a49]">
                    R$ {totalBRL.toFixed(2)}
                  </div>
                )}
              </div>
            </div>

            <p className="text-xs text-[#425a49] leading-relaxed">
              {t.cart.deliveryOrPickupNote}
            </p>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="w-full py-3 px-4 rounded-full bg-[#0e331a] hover:bg-[#164726] text-[#f7f1df] font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#25d366]" />
                <span>{t.cart.whatsappOrderButton}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyOrder}
                className="w-full py-2.5 px-4 rounded-full bg-[#f7f1df] hover:bg-[#e4dcc2] text-[#0e331a] border border-[#e4dcc2] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {copiedToast ? (
                  <>
                    <Check className="w-4 h-4 text-[#0e331a]" />
                    <span>{t.cart.orderCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{t.cart.copyOrderButton}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

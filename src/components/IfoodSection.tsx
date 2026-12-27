import React from 'react';
import { Language } from '../types/menu';
import { UtensilsCrossed, ExternalLink, ShieldCheck, ThermometerSnowflake, Clock, MapPin } from 'lucide-react';
import { VITTA_ASSETS } from '../data/assets';

interface IfoodSectionProps {
  currentLanguage: Language;
}

export const IfoodSection: React.FC<IfoodSectionProps> = () => {
  const handleOpenIfood = () => {
    window.open(VITTA_ASSETS.ifoodSearchUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="ifood-delivery"
      className="py-16 px-5 sm:px-8 lg:px-10 bg-[#f7f1df] border-t border-[#e4dcc2] scroll-mt-20"
    >
      <div id="sobre" className="max-w-[1320px] mx-auto scroll-mt-24">
        <div className="bg-[#0e331a] rounded-2xl overflow-hidden shadow-[0_12px_32px_rgba(14,51,26,0.16)] text-[#f7f1df] grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT: Video Delivery Showcase */}
          <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-full flex flex-col justify-end p-6 sm:p-8 overflow-hidden bg-[#164726]">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-85"
            >
              <source src={VITTA_ASSETS.ifoodVideo} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e331a] via-[#0e331a]/45 to-transparent" />

            <div className="relative z-10 space-y-2">
              <p className="text-xs font-semibold text-[#c9a15a] tracking-wide">
                Delivery Oficial iFood · Praia do Francês
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Vitta Mix na sua porta ou na praia
              </h3>
              <p className="text-sm text-[#e6dfd1] max-w-md leading-relaxed">
                Receba seu açaí e sucos bem geladinhos sem sair da sua cadeira ou pousada.
              </p>
            </div>
          </div>

          {/* RIGHT: Ordering Details & CTA */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
                Peça pelo iFood
              </h2>
              <p className="text-sm text-[#e6dfd1] leading-relaxed mb-8">
                Todos os nossos sucos especiais, mixes de açaí com superalimentos, pão de queijo quentinho e adicionais disponíveis com entrega rápida.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6">
                <div className="flex items-start gap-3">
                  <ThermometerSnowflake className="w-5 h-5 text-[#c9a15a] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-white">Chega trincando</h4>
                    <p className="text-xs text-[#e6dfd1]/85">Embalagens térmicas vedadas.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#c9a15a] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-white">Entrega ágil</h4>
                    <p className="text-xs text-[#e6dfd1]/85">Preparo fresco e saída rápida.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#c9a15a] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-white">Orla ou pousada</h4>
                    <p className="text-xs text-[#e6dfd1]/85">Atendemos toda a região do Francês.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#c9a15a] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-white">100% garantido</h4>
                    <p className="text-xs text-[#e6dfd1]/85">Qualidade padrão Vitta Mix.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={handleOpenIfood}
                className="w-full py-3.5 px-6 rounded-full bg-[#c9a15a] hover:bg-[#d8ad5f] text-[#0e331a] font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
              >
                <UtensilsCrossed className="w-4 h-4" />
                <span>Pedir agora no iFood</span>
                <ExternalLink className="w-4 h-4" />
              </button>
              <p className="text-xs text-center text-[#e6dfd1]/75">
                Abre a busca oficial da Vitta Mix no iFood.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

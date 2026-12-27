import React from 'react';
import { Language } from '../types/menu';
import { translations } from '../data/translations';
import { Instagram, ExternalLink } from 'lucide-react';
import { VITTA_ASSETS } from '../data/assets';

interface InstagramSectionProps {
  currentLanguage: Language;
}

export const InstagramSection: React.FC<InstagramSectionProps> = ({ currentLanguage }) => {
  const t = translations[currentLanguage];

  const instagramPosts = [
    {
      title: 'Vitta Sunset',
      desc: 'Camada de laranja pura com frozen cremoso de morango.',
      category: 'Sucos Especiais',
      bg: '#164726',
    },
    {
      title: 'Mix Power Açaí',
      desc: 'Ginseng, guaraná da Amazônia, castanha de caju e leite em pó.',
      category: 'Açaí Funcional',
      bg: '#0e331a',
    },
    {
      title: 'Frutas Nativas',
      desc: 'Cupuaçu, jenipapo, cajá, umbu e ciriguela selecionadas diariamente.',
      category: 'Polpas Regionais',
      bg: '#264b2d',
    },
    {
      title: 'Pão de Queijo Kidelícia',
      desc: 'Assado na hora para acompanhar seu suco natural na orla.',
      category: 'Lanches',
      bg: '#1d3922',
    },
  ];

  return (
    <section className="py-16 px-5 sm:px-8 lg:px-10 bg-[#f7f1df] border-t border-[#e4dcc2]">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#c9a15a] tracking-wide mb-1">
              Instagram Oficial · {VITTA_ASSETS.instagramHandle}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e331a]">
              {t.instagram.title}
            </h2>
            <p className="text-sm text-[#425a49] max-w-xl mt-1">
              {t.instagram.subtitle}
            </p>
          </div>

          <a
            href={VITTA_ASSETS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0e331a] hover:bg-[#164726] text-[#f7f1df] font-bold text-sm transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-4 h-4 text-[#c9a15a]" />
            <span>{t.instagram.ctaFollow}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {instagramPosts.map((post, idx) => (
            <a
              key={idx}
              href={VITTA_ASSETS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl p-6 text-[#f7f1df] flex flex-col justify-between min-h-[200px] border border-[#0e331a]/20 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
              style={{ backgroundColor: post.bg }}
            >
              <span className="text-xs font-semibold text-[#c9a15a]">
                {post.category}
              </span>

              <div className="mt-8">
                <h3 className="font-bold text-lg text-white leading-snug mb-1.5">
                  {post.title}
                </h3>
                <p className="text-xs text-[#e6dfd1] leading-relaxed">
                  {post.desc}
                </p>
                <span className="mt-4 text-xs font-semibold text-[#c9a15a] group-hover:underline inline-flex items-center gap-1">
                  <span>Ver no Instagram</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </a>
          ))}
        </div>

        <p className="text-center text-xs text-[#425a49]">
          {t.instagram.tagUsNotice}
        </p>
      </div>
    </section>
  );
};

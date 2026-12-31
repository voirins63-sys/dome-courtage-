import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import { GOOGLE_REVIEWS_URL, HERO_IMAGE } from '../data/brokerageData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onScrollTo3D: () => void;
  onOpenArtisan: () => void;
}

const TRUST_CUES = [
  '100 % gratuit pour les particuliers',
  'Artisans assurés décennale & RGE',
  'Auvergne · 63, 03, 15, 43',
];

export function Hero({ onScrollTo3D, onOpenArtisan }: HeroProps) {
  return (
    <section
      id="accueil"
      className="border-b border-[#DCE3D8] bg-[#F9FAF7]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 pt-6 pb-7 sm:pt-8 sm:pb-8 lg:pt-11 lg:pb-11">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#2A6B4A] mb-2.5">
              Experts en habitat qualifiés · Auvergne
            </p>

            <h1 className="font-display text-[clamp(2rem,4.3vw,3.55rem)] leading-[1.07] tracking-[-0.03em] text-[#182C22] font-bold text-balance">
              Le bon artisan au juste prix, sans perdre de temps.
            </h1>

            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#4D5F55] max-w-[46ch]">
              Un seul interlocuteur expert pour vos travaux extérieurs et
              intérieurs — sélectionnez votre projet directement sur notre
              maison 3D.
            </p>

            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm text-[#182C22] font-medium">
              {TRUST_CUES.map((cue) => (
                <li key={cue} className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#2A6B4A] shrink-0" aria-hidden="true" />
                  <span>{cue}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={onScrollTo3D}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2A6B4A] hover:bg-[#1F5338] rounded-xl shadow-[0_8px_20px_rgba(42,107,74,0.22)] transition-all duration-150 shrink-0"
              >
                Choisir mes travaux en 3D
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenArtisan}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#182C22] bg-white hover:bg-[#EEF2EB] border border-[#182C22]/15 hover:border-[#182C22]/35 rounded-xl transition-colors duration-150 shrink-0"
              >
                Je suis artisan
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-[205px] sm:h-[290px] lg:h-[345px] overflow-hidden bg-[#E3EAE0] rounded-2xl shadow-[0_16px_42px_rgba(24,44,34,0.12)] border border-[#DCE3D8]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Corps de ferme auvergnat restauré en pierre de Volvic avec toiture ardoise face au puy de Dôme"
                fallbackTitle="Corps de ferme en pierre de Volvic — Auvergne"
                priority
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent px-4 py-3 flex items-center justify-between gap-3">
                <p className="text-xs text-white/95 font-medium">
                  Maison en pierre de Volvic &amp; corps de ferme · Auvergne
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* High-converting reassurance & real reviews bar */}
      <div className="border-t border-[#DCE3D8] bg-[#EEF2EB]/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-[#DCE3D8] lg:divide-x">
            <div className="py-3.5 pr-4 lg:pr-6">
              <p className="font-display text-lg sm:text-xl text-[#182C22] tabular-nums">
                Sous 24 h
              </p>
              <p className="text-xs text-[#4D5F55]">
                Rappel par un expert dédié
              </p>
            </div>
            <div className="py-3.5 pl-4 lg:px-6 border-l border-[#DCE3D8] lg:border-l-0">
              <p className="font-display text-lg sm:text-xl text-[#182C22] tabular-nums">
                12 lots
              </p>
              <p className="text-xs text-[#4D5F55]">
                Extérieur, énergie &amp; intérieur
              </p>
            </div>
            <div className="py-3.5 pr-4 lg:px-6">
              <p className="font-display text-lg sm:text-xl text-[#182C22] tabular-nums">
                0 € client
              </p>
              <p className="text-xs text-[#4D5F55]">
                Étude et devis sans engagement
              </p>
            </div>
            <div className="py-3.5 pl-4 lg:pl-6 border-l border-[#DCE3D8] lg:border-l-0 flex items-center">
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-col gap-0.5 text-left"
              >
                <span className="inline-flex items-center gap-1.5 font-display text-lg sm:text-xl text-[#2A6B4A] group-hover:underline underline-offset-4">
                  Avis Google
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
                <span className="text-xs text-[#4D5F55]">
                  Consulter les retours clients
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

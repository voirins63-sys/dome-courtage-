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
    <section id="accueil" className="bg-[#F9FAF7]">
      <div className="p-2 sm:p-3">
        <div className="relative isolate overflow-hidden rounded-[28px] min-h-[min(780px,calc(100svh-6rem))] flex items-end bg-[#182C22]">
          <div className="absolute inset-0 -z-10 hero-zoom">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Corps de ferme auvergnat restauré en pierre de Volvic avec toiture ardoise face au puy de Dôme"
              fallbackTitle="Corps de ferme en pierre de Volvic — Auvergne"
              priority
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1c13]/95 via-[#0b1c13]/55 to-[#0b1c13]/10" />

          <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 pt-24 pb-8 sm:pb-12 text-white">
            <h1 className="font-display font-extrabold text-[clamp(2.5rem,7vw,5.75rem)] leading-[1] tracking-[-0.045em] max-w-[13ch] text-balance">
              Le bon artisan au juste prix, sans perdre de temps.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/90 max-w-[52ch]">
              Courtier en travaux en Auvergne : un seul interlocuteur pour vos travaux
              extérieurs et intérieurs. Sélectionnez votre projet sur notre maison 3D.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onScrollTo3D}
                className="min-h-[54px] inline-flex items-center justify-center gap-2 px-8 text-base font-bold text-[#182C22] bg-[#D7EBB0] hover:bg-white rounded-full transition-colors"
              >
                Choisir mes travaux en 3D
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenArtisan}
                className="min-h-[54px] px-8 text-base font-semibold text-white bg-white/10 backdrop-blur-md border border-white/35 hover:bg-white/20 rounded-full transition-colors"
              >
                Je suis artisan
              </button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2 text-sm font-medium">
              {TRUST_CUES.map((cue) => (
                <li key={cue} className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2">
                  <Check className="w-4 h-4 text-[#D7EBB0] shrink-0" aria-hidden="true" />
                  {cue}
                </li>
              ))}
            </ul>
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

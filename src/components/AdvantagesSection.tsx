import { ArrowRight, Check, Hammer, Home } from 'lucide-react';
import { ContactAudience, PROCESS_STEPS } from '../data/brokerageData';

interface AdvantagesSectionProps {
  onSelectAudience: (audience: ContactAudience) => void;
  showProcess?: boolean;
}

const CLIENT_POINTS = [
  {
    title: 'La bonne entreprise',
    detail: 'Assurances décennale, RGE et sérieux vérifiés avant tout devis.',
  },
  {
    title: 'Le prix juste',
    detail: 'Devis cadrés au réel, sans surcoût ni mauvaise surprise.',
  },
  {
    title: 'Conseil d’expert neutre',
    detail: 'On défend votre intérêt sur les matériaux, normes et aides.',
  },
  {
    title: '100 % gratuit & sans stress',
    detail: 'Un seul interlocuteur de la visite jusqu’au démarrage.',
  },
];

const ARTISAN_POINTS = [
  {
    title: 'Zéro temps perdu en devis',
    detail: 'Fini les soirées à chiffrer des demandes qui n’aboutissent pas.',
  },
  {
    title: 'Plus de vente à gérer',
    detail: 'On qualifie le client et on prépare le terrain commercial.',
  },
  {
    title: 'Administratif allégé',
    detail: 'Dossiers techniques et aides structurés en amont.',
  },
  {
    title: 'Chantiers rentables locaux',
    detail: 'Des projets sérieux dans votre zone en Auvergne.',
  },
];

export function ProcessStepsBand() {
  return (
    <section className="py-14 lg:py-20 border-b border-[#DCE3D8] bg-[#EEF2EB]/60">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <p className="text-xs font-medium text-[#2A6B4A] mb-3">
          Méthode d’accompagnement
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#182C22] mb-10">
          Comment nous travaillons ensemble
        </h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step) => (
            <li key={step.index} className="flex flex-col">
              <p className="text-xs text-[#4D5F55] mb-2">
                {step.audienceTag}
              </p>
              <h3 className="font-display text-lg font-normal text-[#182C22]">
                {step.index} {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4D5F55]">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AdvantagesSection({
  onSelectAudience,
  showProcess = false,
}: AdvantagesSectionProps) {
  return (
    <section
      id="avantages"
      className="py-10 lg:py-14 border-b border-[#DCE3D8] bg-[#EEF2EB]/50"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 sm:mb-7">
          <h2 className="font-display text-[clamp(1.55rem,2.8vw,2.2rem)] leading-tight tracking-tight font-normal text-[#182C22]">
            Gagnant pour les clients. Gagnant pour les artisans.
          </h2>
          <p className="text-xs sm:text-sm font-medium text-[#4D5F55]">
            Notre modèle en un coup d’œil
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 items-stretch">
          <article className="bg-white border border-[#DCE3D8] rounded-2xl shadow-[0_8px_28px_rgba(24,44,34,0.06)] p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-xl bg-[#EEF2EB] text-[#2A6B4A] inline-flex items-center justify-center shrink-0">
                  <Home className="w-5 h-5" aria-hidden="true" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#2A6B4A]">
                  Pour vous, particulier
                </p>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#182C22] leading-snug">
                Sécurisez vos travaux et votre budget.
              </h3>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
                {CLIENT_POINTS.map((point) => (
                  <li key={point.title} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#2A6B4A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#182C22] leading-tight">
                        {point.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4D5F55]">
                        {point.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[#DCE3D8]/80">
              <button
                type="button"
                onClick={() => onSelectAudience('particulier')}
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2A6B4A] hover:bg-[#1F5338] rounded-xl shadow-[0_6px_16px_rgba(42,107,74,0.22)] transition-all duration-150"
              >
                Demander mon devis gratuit
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          <article className="bg-[#182C22] text-[#F9FAF7] border border-[#182C22] rounded-2xl shadow-[0_12px_32px_rgba(24,44,34,0.16)] p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-xl bg-white/10 text-[#A8D0B6] inline-flex items-center justify-center shrink-0">
                  <Hammer className="w-5 h-5" aria-hidden="true" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#A8D0B6]">
                  Pour vous, artisan
                </p>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white leading-snug">
                Concentrez-vous sur vos chantiers.
              </h3>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
                {ARTISAN_POINTS.map((point) => (
                  <li key={point.title} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#A8D0B6] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white leading-tight">
                        {point.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-white/75">
                        {point.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15">
              <button
                type="button"
                onClick={() => onSelectAudience('artisan')}
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#182C22] bg-white hover:bg-[#EEF2EB] rounded-xl transition-colors duration-150"
              >
                Devenir artisan partenaire
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>

        {showProcess && (
          <div className="mt-10 pt-8 border-t border-[#DCE3D8]">
            <p className="text-xs font-medium text-[#4D5F55] mb-6">
              Comment nous travaillons ensemble
            </p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROCESS_STEPS.map((step) => (
                <li key={step.index} className="flex flex-col">
                  <p className="text-xs text-[#4D5F55] mb-2">
                    {step.audienceTag}
                  </p>
                  <h3 className="font-display text-lg font-normal text-[#182C22]">
                    {step.index} {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4D5F55]">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}

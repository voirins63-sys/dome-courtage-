import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import {
  DepartmentCode,
  DEPARTMENTS,
  GOOGLE_REVIEWS_URL,
  LOCAL_SECTORS,
  TESTIMONIALS,
  SHOW_PROOF,
  VETTING_POINTS,
} from '../data/brokerageData';

interface CoverageAndProofSectionProps {
  onSelectCityForQuote: (cityLabel: string) => void;
}

export function CoverageAndProofSection({
  onSelectCityForQuote,
}: CoverageAndProofSectionProps) {
  const [selectedDept, setSelectedDept] = useState<DepartmentCode>('63');

  const activeDepartment =
    DEPARTMENTS.find((d) => d.code === selectedDept) || DEPARTMENTS[0];

  return (
    <section
      id="zone"
      className="py-16 lg:py-24 border-b border-[#DCE3D8] bg-[#EEF2EB]/60"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] tracking-tight font-normal text-[#182C22] text-balance">
              Des artisans locaux retenus sur pièces, pas sur annuaire.
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#4D5F55]">
              Chaque entreprise partenaire signe une charte d’engagement et fait
              l’objet d’une vérification documentaire annuelle avant de pouvoir
              chiffrer un projet.
            </p>

            <dl className="mt-8 divide-y divide-[#DCE3D8] border-t border-b border-[#DCE3D8]">
              {VETTING_POINTS.map((point) => (
                <div key={point.title} className="py-5">
                  <dt className="text-sm sm:text-base font-semibold text-[#182C22]">
                    {point.title}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#4D5F55]">
                    {point.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#DCE3D8] rounded-sm p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DCE3D8]">
              <div>
                <h3 className="font-display text-2xl font-normal text-[#182C22]">
                  Zone d’intervention
                </h3>
                <p className="text-sm text-[#4D5F55] mt-1">
                  Sélectionnez un département auvergnat pour voir le maillage.
                </p>
              </div>
              <span className="text-sm font-semibold text-[#182C22] tabular-nums whitespace-nowrap">
                45 artisans actifs
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-1.5 p-1 bg-[#EEF2EB] rounded-sm">
              {DEPARTMENTS.map((dept) => {
                const isSelected = dept.code === selectedDept;
                return (
                  <button
                    key={dept.code}
                    type="button"
                    onClick={() => setSelectedDept(dept.code)}
                    className={`min-h-[44px] py-2.5 px-2 sm:px-3 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 ${
                      isSelected
                        ? 'bg-white text-[#182C22] shadow-xs'
                        : 'text-[#4D5F55] hover:text-[#182C22]'
                    }`}
                  >
                    {dept.code} · {dept.name}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 flex items-center justify-center bg-[#F9FAF7] border border-[#DCE3D8] rounded-sm p-4">
                <svg
                  viewBox="0 0 220 240"
                  className="w-full max-w-[190px] h-auto"
                  role="img"
                  aria-label="Carte schématique des quatre départements de l’Auvergne"
                >
                  <g className="cursor-pointer">
                    <path
                      d="M52,18 L128,12 L168,28 L158,76 L112,86 L62,82 L44,54 Z"
                      onClick={() => setSelectedDept('03')}
                      fill={selectedDept === '03' ? '#2A6B4A' : '#DFE6DC'}
                      stroke="#FFFFFF"
                      strokeWidth="3"
                      className="transition-colors duration-150 hover:opacity-90"
                    />
                    <text
                      x="108"
                      y="52"
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="600"
                      fill={selectedDept === '03' ? '#FFFFFF' : '#182C22'}
                      className="select-none pointer-events-none"
                    >
                      03
                    </text>
                  </g>

                  <g className="cursor-pointer">
                    <path
                      d="M44,82 L112,86 L158,76 L176,108 L154,146 L94,154 L46,136 L34,106 Z"
                      onClick={() => setSelectedDept('63')}
                      fill={selectedDept === '63' ? '#2A6B4A' : '#DFE6DC'}
                      stroke="#FFFFFF"
                      strokeWidth="3"
                      className="transition-colors duration-150 hover:opacity-90"
                    />
                    <text
                      x="104"
                      y="120"
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="600"
                      fill={selectedDept === '63' ? '#FFFFFF' : '#182C22'}
                      className="select-none pointer-events-none"
                    >
                      63
                    </text>
                  </g>

                  <g className="cursor-pointer">
                    <path
                      d="M36,136 L94,154 L106,204 L76,226 L28,214 L20,174 Z"
                      onClick={() => setSelectedDept('15')}
                      fill={selectedDept === '15' ? '#2A6B4A' : '#DFE6DC'}
                      stroke="#FFFFFF"
                      strokeWidth="3"
                      className="transition-colors duration-150 hover:opacity-90"
                    />
                    <text
                      x="64"
                      y="186"
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="600"
                      fill={selectedDept === '15' ? '#FFFFFF' : '#182C22'}
                      className="select-none pointer-events-none"
                    >
                      15
                    </text>
                  </g>

                  <g className="cursor-pointer">
                    <path
                      d="M94,154 L154,146 L192,162 L198,208 L152,222 L106,204 Z"
                      onClick={() => setSelectedDept('43')}
                      fill={selectedDept === '43' ? '#2A6B4A' : '#DFE6DC'}
                      stroke="#FFFFFF"
                      strokeWidth="3"
                      className="transition-colors duration-150 hover:opacity-90"
                    />
                    <text
                      x="150"
                      y="188"
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="600"
                      fill={selectedDept === '43' ? '#FFFFFF' : '#182C22'}
                      className="select-none pointer-events-none"
                    >
                      43
                    </text>
                  </g>
                </svg>
              </div>

              <div className="sm:col-span-7">
                <p className="text-xs font-medium text-[#4D5F55]">
                  {activeDepartment.code} · {activeDepartment.travelFee}
                </p>
                <h4 className="font-display text-2xl font-normal text-[#182C22] mt-1">
                  {activeDepartment.name}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4D5F55]">
                  {activeDepartment.summary}
                </p>

                <dl className="mt-5 pt-4 border-t border-[#DCE3D8] grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-xs text-[#4D5F55]">Artisans référencés</dt>
                    <dd className="text-lg font-semibold text-[#182C22] tabular-nums mt-0.5">
                      {activeDepartment.activeArtisans}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4D5F55]">Pôle principal</dt>
                    <dd className="text-sm font-semibold text-[#182C22] mt-1">
                      {activeDepartment.hqCity}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 text-xs text-[#4D5F55] leading-relaxed">
                  Principales communes : {activeDepartment.cities.join(', ')}.
                </p>
              </div>
            </div>
          </div>
        </div>

        {SHOW_PROOF && (<div className="mt-14 pt-12 border-t border-[#DCE3D8]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl sm:text-[1.75rem] font-normal text-[#182C22] leading-tight">
                Nos secteurs d’intervention et recherches fréquentes
              </h3>
              <p className="mt-2 text-sm text-[#4D5F55] leading-relaxed">
                Des équipes locales connaissant le bâti auvergnat (corps de ferme,
                maisons en pierre de Volvic, granges et pavillons) autour des
                sept bassins principaux.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LOCAL_SECTORS.map((sector, idx) => {
              const spanLast = idx === LOCAL_SECTORS.length - 1;
              return (
                <article
                  key={sector.id}
                  className={`${spanLast ? 'md:col-span-2 lg:col-span-3' : ''} bg-white border border-[#DCE3D8] rounded-sm p-5 sm:p-6 flex flex-col justify-between`}
                >
                  <div>
                    <p className="text-xs text-[#4D5F55] font-medium">
                      {sector.postalCode} · {sector.departmentName}
                    </p>
                    <h4 className="mt-1.5 font-display text-lg font-normal text-[#182C22] leading-snug">
                      {sector.searchHeading}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#4D5F55]">
                      {sector.localSummary}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#DCE3D8] flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#4D5F55]">
                      {sector.keywordsLine}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectCityForQuote(`${sector.postalCode} ${sector.city}`)
                      }
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#2A6B4A] hover:text-[#1F5338] underline decoration-[#2A6B4A]/40 underline-offset-4 hover:decoration-[#2A6B4A] transition-colors whitespace-nowrap shrink-0"
                    >
                      Devis à {sector.city}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>)}

        <div className="mt-14 pt-12 border-t border-[#DCE3D8]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-2xl font-normal text-[#182C22]">
                Retours de clients et d’artisans partenaires
              </h3>
              <p className="mt-1.5 text-sm text-[#4D5F55]">
                Retrouvez également les retours vérifiés publiés sur notre fiche Google.
              </p>
            </div>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#182C22] bg-white border border-[#DCE3D8] hover:border-[#182C22] rounded-sm transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              Voir nos avis sur Google
              <ExternalLink className="w-4 h-4 text-[#2A6B4A]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="bg-white border border-[#DCE3D8] rounded-sm p-6 sm:p-8 flex flex-col justify-between"
              >
                <blockquote className="text-sm sm:text-[15px] leading-[1.7] text-[#182C22]">
                  « {item.quote} »
                </blockquote>
                <figcaption className="mt-6 pt-5 border-t border-[#DCE3D8] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#182C22]">
                      {item.author}
                    </p>
                    <p className="text-xs text-[#4D5F55] mt-0.5">
                      {item.role} · {item.location}
                    </p>
                  </div>
                  <p className="text-xs text-[#2A6B4A] font-medium sm:text-right">
                    {item.outcome}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

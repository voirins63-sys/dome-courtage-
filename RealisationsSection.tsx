import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  Realisation,
  REALISATIONS,
  RealisationFilter,
} from '../data/brokerageData';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { ResilientImage } from './ResilientImage';

interface RealisationsSectionProps {
  onSelectProject: (project: Realisation) => void;
}

const FILTER_TABS: { value: RealisationFilter; label: string }[] = [
  { value: 'toutes', label: 'Toutes' },
  { value: 'exterieur', label: 'Extérieur' },
  { value: 'interieur', label: 'Intérieur' },
  { value: 'energetique', label: 'Énergie & PAC' },
];

export function RealisationsSection({
  onSelectProject,
}: RealisationsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<RealisationFilter>('toutes');

  const filtered =
    activeFilter === 'toutes'
      ? REALISATIONS
      : REALISATIONS.filter((item) => item.filter === activeFilter);

  return (
    <section
      id="realisations"
      className="py-16 lg:py-24 border-b border-[#DCE3D8] bg-[#F9FAF7]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#2A6B4A] mb-2">
              Comparatif avant / après
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em] font-bold text-[#182C22] text-balance">
              Faites glisser pour comparer avant et après (visuels d’illustration).
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer les réalisations"
            className="flex flex-wrap sm:inline-flex items-center gap-1 p-1 bg-[#EEF2EB] rounded-xl w-full sm:w-auto self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.value;
              const count =
                tab.value === 'toutes'
                  ? REALISATIONS.length
                  : REALISATIONS.filter((item) => item.filter === tab.value).length;
              return (
                <button
                  key={tab.value}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveFilter(tab.value)}
                  className={`flex-1 sm:flex-initial min-h-[40px] px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-white text-[#182C22] shadow-xs'
                      : 'text-[#4D5F55] hover:text-[#182C22]'
                  }`}
                >
                  {tab.label}
                  <span
                    className={`ml-1.5 text-xs tabular-nums ${
                      isSelected ? 'text-[#2A6B4A] font-semibold' : 'text-[#4D5F55]/75'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group border border-[#DCE3D8] bg-white rounded-2xl shadow-[0_8px_28px_rgba(24,44,34,0.06)] overflow-hidden flex flex-col"
            >
              {project.beforeImage && project.image ? (
                <BeforeAfterSlider
                  beforeSrc={project.beforeImage}
                  afterSrc={project.image}
                  beforeAlt={project.beforeImageAlt || `Avant — ${project.title}`}
                  afterAlt={project.imageAlt || `Après — ${project.title}`}
                  title={project.title}
                />
              ) : project.image ? (
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E3EAE0]">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] w-full bg-[#182C22] text-[#F9FAF7] p-8 sm:p-10 flex flex-col justify-between">
                  <p className="text-xs sm:text-sm text-white/75 tracking-wide">
                    {project.categoryLabel} · {project.location}
                  </p>
                  <div>
                    <p className="font-display text-5xl sm:text-6xl font-normal tracking-tight tabular-nums text-white">
                      {project.typographicAccent || project.surface}
                    </p>
                    <p className="mt-3 text-sm sm:text-base text-white/80 max-w-sm leading-relaxed">
                      Gain énergétique certifié par audit avant et après travaux
                      sur {project.surface} habitables.
                    </p>
                  </div>
                </div>
              )}

              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4D5F55]">
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl sm:text-[1.35rem] leading-snug font-bold tracking-[-0.015em] text-[#182C22]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#4D5F55] leading-relaxed">
                    {project.keyOutcome}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DCE3D8] flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <div className="flex items-center gap-x-3 text-xs sm:text-sm text-[#182C22] tabular-nums font-medium">
                    <span>{project.surface}</span>
                    <span aria-hidden="true" className="text-[#DCE3D8]">
                      /
                    </span>
                    <span>{project.duration}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#2A6B4A] hover:text-[#1F5338] underline decoration-[#2A6B4A]/40 underline-offset-4 hover:decoration-[#2A6B4A] transition-colors whitespace-nowrap shrink-0 py-1.5"
                  >
                    Consulter la fiche
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

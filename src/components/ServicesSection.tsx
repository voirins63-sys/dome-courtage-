import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ServiceFilter,
  ServiceItem,
  SERVICES,
} from '../data/brokerageData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onRequestQuoteForLots: (lotIds: string[]) => void;
}

const FILTER_OPTIONS: { value: ServiceFilter; label: string }[] = [
  { value: 'tous', label: 'Tous les lots' },
  { value: 'exterieur', label: 'Extérieur & énergie' },
  { value: 'interieur', label: 'Rénovation intérieure' },
];

function ServiceGroup({
  title,
  subtitle,
  items,
  onRequestQuoteForLots,
}: {
  title: string;
  subtitle: string;
  items: ServiceItem[];
  onRequestQuoteForLots: (lotIds: string[]) => void;
}) {
  const [featured, ...rest] = items;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#DCE3D8] mb-6">
        <h3 className="font-display text-2xl font-normal text-[#182C22]">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-[#4D5F55]">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <article className="lg:col-span-12 border border-[#DCE3D8] bg-white rounded-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 h-full">
            <div className="md:col-span-7 p-5 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#4D5F55] font-medium mb-2.5">
                  {featured.deliverables}
                </p>
                <h4 className="font-display text-2xl leading-snug text-[#182C22] font-normal">
                  {featured.index} {featured.title}
                </h4>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4D5F55] max-w-2xl">
                  {featured.summary}
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-[#DCE3D8] flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <p className="text-xs sm:text-sm text-[#4D5F55]">
                  Entreprise locale sélectionnée et devis adapté sur visite
                </p>
                <button
                  type="button"
                  onClick={() => onRequestQuoteForLots(featured.lotIds)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2A6B4A] hover:text-[#1F5338] underline decoration-[#2A6B4A]/40 underline-offset-4 hover:decoration-[#2A6B4A] transition-colors whitespace-nowrap shrink-0 py-2"
                >
                  Demander un devis
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="md:col-span-5 min-h-[210px] md:min-h-[240px] bg-[#E3EAE0]">
              <ResilientImage
                src={featured.image}
                alt={featured.imageAlt || featured.title}
                fallbackTitle={featured.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </article>

        {rest.map((service) => (
          <article
            key={service.id}
            className={`${rest.length === 4 ? 'lg:col-span-6' : 'lg:col-span-4'} border border-[#DCE3D8] bg-white rounded-sm p-6 flex flex-col justify-between`}
          >
            <div>
              <p className="text-xs text-[#4D5F55] font-medium mb-2.5">
                {service.deliverables}
              </p>
              <h4 className="font-display text-xl leading-snug text-[#182C22] font-normal">
                {service.index} {service.title}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-[#4D5F55]">
                {service.summary}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#DCE3D8] flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="text-xs text-[#4D5F55]">Devis personnalisé</p>
              <button
                type="button"
                onClick={() => onRequestQuoteForLots(service.lotIds)}
                className="inline-flex items-center gap-1 text-sm font-medium text-[#2A6B4A] hover:text-[#1F5338] underline decoration-[#2A6B4A]/40 underline-offset-4 hover:decoration-[#2A6B4A] transition-colors whitespace-nowrap shrink-0 py-1.5"
              >
                Demander un devis
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ServicesSection({
  onRequestQuoteForLots,
}: ServicesSectionProps) {
  const [filter, setFilter] = useState<ServiceFilter>('tous');

  const exteriorServices = SERVICES.filter((s) => s.group === 'exterieur');
  const interiorServices = SERVICES.filter((s) => s.group === 'interieur');

  return (
    <section
      id="services"
      className="py-16 lg:py-24 border-b border-[#DCE3D8] bg-[#F9FAF7]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-14">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] leading-[1.15] tracking-tight font-normal text-[#182C22] text-balance">
              Tous les métiers de l’extérieur, de l’énergie et de l’intérieur.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer les corps de métiers"
            className="flex flex-wrap sm:inline-flex items-center gap-1 p-1 bg-[#EEF2EB] rounded-sm w-full sm:w-auto self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(option.value)}
                  className={`flex-1 sm:flex-initial min-h-[40px] px-3 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#182C22] shadow-xs'
                      : 'text-[#4D5F55] hover:text-[#182C22]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-14">
          {(filter === 'tous' || filter === 'exterieur') && (
            <ServiceGroup
              title="Travaux extérieurs, menuiserie et énergie"
              subtitle="Toiture · Habillage & gouttières alu · Façade · Isolation · PAC · Menuiserie"
              items={exteriorServices}
              onRequestQuoteForLots={onRequestQuoteForLots}
            />
          )}

          {(filter === 'tous' || filter === 'interieur') && (
            <ServiceGroup
              title="Rénovation intérieure et lots techniques"
              subtitle="Sol · Mur · Plafond · Chauffage · Plomberie · Électricité"
              items={interiorServices}
              onRequestQuoteForLots={onRequestQuoteForLots}
            />
          )}
        </div>
      </div>
    </section>
  );
}

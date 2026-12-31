import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { Realisation } from '../data/brokerageData';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: Realisation | null;
  onClose: () => void;
  onRequestSimilar: (project: Realisation) => void;
}

export function ProjectModal({
  project,
  onClose,
  onRequestSimilar,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#DCE3D8] shadow-[0_20px_50px_rgba(24,44,34,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        {project.image && (
          <div className="relative bg-[#E3EAE0]">
            {project.beforeImage ? (
              <BeforeAfterSlider
                beforeSrc={project.beforeImage}
                afterSrc={project.image}
                beforeAlt={project.beforeImageAlt || `Avant — ${project.title}`}
                afterAlt={project.imageAlt || `Après — ${project.title}`}
                title={project.title}
                aspectClassName="aspect-[16/10]"
                afterLabelRightClass="right-16"
              />
            ) : (
              <div className="aspect-[16/9]">
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt || project.title}
                  fallbackTitle={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fiche chantier"
              className="absolute top-3 right-3 z-30 inline-flex items-center justify-center w-10 h-10 bg-white/95 text-[#182C22] hover:bg-white rounded-xl border border-[#DCE3D8] shadow-sm transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="p-6 sm:p-8">
          {!project.image && (
            <div className="flex items-start justify-between gap-4 mb-4">
              <p className="text-xs font-medium text-[#4D5F55]">
                {project.categoryLabel} · {project.location} · {project.year}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la fiche chantier"
                className="inline-flex items-center justify-center w-9 h-9 text-[#182C22] hover:bg-[#EEF2EB] rounded-sm transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          )}

          {project.image && (
            <p className="text-xs font-medium text-[#4D5F55]">
              {project.categoryLabel} · {project.location} · {project.year}
            </p>
          )}

          <h3
            id="project-modal-title"
            className="mt-2 font-display text-2xl sm:text-3xl font-normal text-[#182C22] leading-tight"
          >
            {project.title}
          </h3>

          <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#DCE3D8] text-sm">
            <div>
              <dt className="text-xs text-[#4D5F55]">Surface</dt>
              <dd className="font-semibold text-[#182C22] tabular-nums mt-0.5">
                {project.surface}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#4D5F55]">Durée</dt>
              <dd className="font-semibold text-[#182C22] tabular-nums mt-0.5">
                {project.duration}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#4D5F55]">Corps d’état</dt>
              <dd className="font-semibold text-[#182C22] tabular-nums mt-0.5">
                {project.artisansCount} artisans
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#4D5F55]">Année</dt>
              <dd className="font-semibold text-[#182C22] tabular-nums mt-0.5">
                {project.year}
              </dd>
            </div>
          </dl>

          <p className="mt-6 text-sm leading-relaxed text-[#4D5F55]">
            {project.context}
          </p>

          <div className="mt-6">
            <h4 className="text-sm font-semibold text-[#182C22]">
              Travaux coordonnés
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#4D5F55] list-disc pl-5">
              {project.scope.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-5 border-t border-[#DCE3D8] flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-medium text-[#2A6B4A]">
              {project.keyOutcome}
            </p>
            <button
              type="button"
              onClick={() => onRequestSimilar(project)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2A6B4A] hover:bg-[#1F5338] rounded-sm transition-colors whitespace-nowrap"
            >
              Un projet similaire
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export type LegalTopic = 'mentions' | 'confidentialite';

interface LegalModalProps {
  topic: LegalTopic | null;
  onClose: () => void;
}

export function LegalModal({ topic, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!topic) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [topic, onClose]);

  if (!topic) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-sm border border-[#DCE3D8] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DCE3D8]">
          <h3
            id="legal-modal-title"
            className="font-display text-2xl font-normal text-[#182C22]"
          >
            {topic === 'mentions'
              ? 'Mentions légales'
              : 'Politique de confidentialité'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="inline-flex items-center justify-center w-9 h-9 text-[#182C22] hover:bg-[#EEF2EB] rounded-sm transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {topic === 'mentions' ? (
          <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#4D5F55]">
            <p>
              <strong className="text-[#182C22]">Éditeur :</strong> Courtage des
              Dômes, cabinet indépendant de courtage en travaux — 18 avenue
              Julien, 63000 Clermont-Ferrand.
            </p>
            <p>
              <strong className="text-[#182C22]">Activité :</strong> Mise en
              relation entre particuliers ou professionnels et entreprises du
              bâtiment locales. Le courtier n’est pas maître d’œuvre et ne signe
              pas les marchés de travaux.
            </p>
            <p>
              <strong className="text-[#182C22]">Contact :</strong> 04 73 19 42
              80 · contact@courtage-des-domes.fr
            </p>
            <p className="text-xs pt-2">
              Informations légales d’exemple à remplacer par votre numéro SIREN,
              RCS Clermont-Ferrand et coordonnées d’hébergement définitives.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#4D5F55]">
            <p>
              Les données saisies dans le formulaire de demande de devis (nom,
              coordonnées, commune, nature du chantier) sont utilisées
              exclusivement pour préparer la visite technique et solliciter des
              devis d’entreprises adaptées.
            </p>
            <p>
              Elles ne sont jamais vendues ni cédées à des plateformes de
              prospection tierces. Conformément au RGPD, vous pouvez demander
              l’accès, la rectification ou la suppression de vos informations par
              e-mail à contact@courtage-des-domes.fr.
            </p>
            <p className="text-xs pt-2">
              Dans cette version de démonstration, la confirmation du formulaire
              est mémorisée localement dans votre navigateur.
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#182C22] border border-[#DCE3D8] hover:border-[#182C22] rounded-sm transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}

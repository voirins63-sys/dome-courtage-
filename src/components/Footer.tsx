import { LegalTopic } from './ProjectModal';
import type { PageId } from './Header';

interface FooterProps {
  onOpenLegal: (topic: LegalTopic) => void;
  onNavigate: (page: PageId, anchorId?: string) => void;
}

const FOOTER_LINKS: { page: PageId; anchorId?: string; href: string; label: string }[] = [
  { page: 'accueil', href: '#accueil', label: 'Accueil' },
  { page: 'accueil', anchorId: 'maquette-3d', href: '#maquette-3d', label: 'Maison 3D' },
  { page: 'metiers', href: '#metiers', label: 'Métiers' },
  { page: 'realisations', href: '#realisations', label: 'Réalisations' },
  { page: 'zone', href: '#zone', label: 'Zone & avis' },
  { page: 'zone', anchorId: 'faq', href: '#faq', label: 'FAQ' },
  { page: 'contact', href: '#contact', label: 'Contact' },
];

export function Footer({ onOpenLegal, onNavigate }: FooterProps) {
  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageId,
    anchorId?: string
  ) => {
    e.preventDefault();
    onNavigate(page, anchorId);
  };

  return (
    <footer className="border-t border-[#DCE3D8] bg-[#EEF2EB]/70">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <a
              href="#accueil"
              onClick={(e) => handleLink(e, 'accueil')}
              className="font-display text-xl font-semibold tracking-tight text-[#182C22]"
            >
              Courtage des Dômes
            </a>
            <p className="mt-3 text-sm text-[#4D5F55] max-w-sm leading-relaxed">
              Experts en habitat qualifiés en Auvergne : toiture, habillage et
              gouttières alu, façade, isolation, menuiserie, pompe à chaleur et
              rénovation intérieure (sols, murs, plafonds, chauffage, plomberie,
              électricité).
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#182C22] mb-3">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2 text-sm text-[#4D5F55]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLink(e, link.page, link.anchorId)}
                    className="hover:text-[#182C22] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#182C22] mb-3">
              Contact
            </p>
            <div className="space-y-1.5 text-sm text-[#4D5F55]">
              <p className="tabular-nums text-[#182C22] font-medium">
                04 73 19 42 80
              </p>
              <p>contact@courtage-des-domes.fr</p>
              <p>18 avenue Julien, 63000 Clermont-Ferrand</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#DCE3D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#4D5F55]">
          <p>© {new Date().getFullYear()} Courtage des Dômes — Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('mentions')}
              className="hover:text-[#182C22] underline-offset-4 hover:underline transition-colors whitespace-nowrap"
            >
              Mentions légales
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('confidentialite')}
              className="hover:text-[#182C22] underline-offset-4 hover:underline transition-colors whitespace-nowrap"
            >
              Confidentialité
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

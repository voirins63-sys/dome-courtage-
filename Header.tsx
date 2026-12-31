import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PageId =
  | 'accueil'
  | 'metiers'
  | 'realisations'
  | 'zone'
  | 'contact';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId, anchorId?: string) => void;
}

const NAV_LINKS: { page: PageId; href: string; label: string }[] = [
  { page: 'accueil', href: '#accueil', label: 'Accueil' },
  { page: 'metiers', href: '#metiers', label: 'Métiers' },
  { page: 'realisations', href: '#realisations', label: 'Réalisations' },
  { page: 'zone', href: '#zone', label: 'Zone & FAQ' },
  { page: 'contact', href: '#contact', label: 'Contact' },
];

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageId,
    anchorId?: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(page, anchorId);
  };

  return (
    <header className="sticky top-0 z-40 px-2 sm:px-3 pt-2">
      <div className="max-w-[1200px] mx-auto px-4 sm:pl-7 sm:pr-3 h-16 rounded-full bg-white/80 backdrop-blur-xl border border-[#DCE3D8] shadow-[0_8px_30px_rgba(24,44,34,0.08)] flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#accueil"
          onClick={(e) => handleNavClick(e, 'accueil')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#182C22] whitespace-nowrap shrink-0"
        >
          Courtage des Dômes
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4D5F55]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.page;
            return (
              <a
                key={link.page}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, link.page)}
                className={`transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-8 ${
                  isActive
                    ? 'text-[#182C22] underline decoration-[#2A6B4A] decoration-2'
                    : 'hover:text-[#182C22] hover:underline decoration-[#182C22]/30'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#rendez-vous"
            onClick={(e) => handleNavClick(e, 'accueil', 'rendez-vous')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#2A6B4A] hover:bg-[#1F5338] rounded-full shadow-[0_4px_12px_rgba(42,107,74,0.2)] transition-all duration-150 whitespace-nowrap shrink-0"
          >
            Prendre rendez-vous
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#182C22] hover:bg-[#EEF2EB] rounded-sm transition-colors"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-2 rounded-3xl border border-[#DCE3D8] bg-[#F9FAF7] shadow-xl overflow-hidden">
          <nav
            aria-label="Navigation mobile"
            className="px-5 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.page;
              return (
                <a
                  key={link.page}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, link.page)}
                  className={`py-3 text-base font-medium border-b border-[#DCE3D8]/60 last:border-b-0 ${
                    isActive ? 'text-[#2A6B4A]' : 'text-[#182C22]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#rendez-vous"
              onClick={(e) => handleNavClick(e, 'accueil', 'rendez-vous')}
              className="mt-3 inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[#2A6B4A] hover:bg-[#1F5338] rounded-sm transition-colors whitespace-nowrap"
            >
              Prendre rendez-vous
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

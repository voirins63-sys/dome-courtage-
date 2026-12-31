import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AppointmentSection } from './components/AppointmentSection';
import { TrustSection } from './components/TrustSection';
import { ArrowRight } from 'lucide-react';
import { ContactAudience, Realisation } from './data/brokerageData';
import { Header, PageId } from './components/Header';
import { Hero } from './components/Hero';
import {
  AdvantagesSection,
  ProcessStepsBand,
} from './components/AdvantagesSection';
import { ServicesSection } from './components/ServicesSection';
import { RealisationsSection } from './components/RealisationsSection';
import { CoverageAndProofSection } from './components/CoverageAndProofSection';
import { FaqSection } from './components/FaqSection';
import { QuoteSection } from './components/QuoteSection';
import { Footer } from './components/Footer';
import { LegalModal, LegalTopic, ProjectModal } from './components/ProjectModal';

const HouseConfigurator3D = lazy(() =>
  import('./components/HouseConfigurator3D').then((m) => ({ default: m.HouseConfigurator3D }))
);

function resolveHashToRoute(rawHash: string): { page: PageId; anchorId?: string } {
  const hash = rawHash.replace(/^#/, '').toLowerCase();
  if (hash === 'metiers' || hash === 'services') {
    return { page: 'metiers', anchorId: hash === 'services' ? 'services' : undefined };
  }
  if (hash === 'realisations') {
    return { page: 'realisations' };
  }
  if (hash === 'zone' || hash === 'faq') {
    return { page: 'zone', anchorId: hash === 'faq' ? 'faq' : undefined };
  }
  if (hash === 'contact') {
    return { page: 'contact' };
  }
  if (hash === 'maquette-3d' || hash === 'rendez-vous' || hash === 'avantages') {
    return { page: 'accueil', anchorId: hash };
  }
  return { page: 'accueil' };
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    resolveHashToRoute(window.location.hash).page
  );
  const [pendingAnchor, setPendingAnchor] = useState<string | undefined>(() =>
    resolveHashToRoute(window.location.hash).anchorId
  );

  const [contactAudience, setContactAudience] =
    useState<ContactAudience>('particulier');
  const [preselectedLots, setPreselectedLots] = useState<string[]>([]);
  const [preselectedCity, setPreselectedCity] = useState<string>('');
  const [activeProject, setActiveProject] = useState<Realisation | null>(null);
  const [legalTopic, setLegalTopic] = useState<LegalTopic | null>(null);

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonicalUrl);
  }, []);

  const shownPage = useRef(activePage);

  // Scroll to target anchor after page renders, or top on page switch
  useEffect(() => {
    if (pendingAnchor) {
      const id = window.requestAnimationFrame(() => {
        const el = document.getElementById(pendingAnchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        shownPage.current = activePage;
        setPendingAnchor(undefined);
      });
      return () => window.cancelAnimationFrame(id);
    }
    if (shownPage.current !== activePage) window.scrollTo({ top: 0, behavior: 'auto' });
    shownPage.current = activePage;
  }, [activePage, pendingAnchor]);

  // Listen to browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const route = resolveHashToRoute(window.location.hash);
      setActivePage(route.page);
      setPendingAnchor(route.anchorId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((page: PageId, anchorId?: string) => {
    const targetHash = anchorId ? `#${anchorId}` : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    if (page === activePage && anchorId) {
      const el = document.getElementById(anchorId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    const update = () => {
      setActivePage(page);
      setPendingAnchor(anchorId);
    };
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(() => flushSync(update));
    } else {
      update();
    }
  }, [activePage]);

  const handleSelectAudience = (audience: ContactAudience) => {
    setContactAudience(audience);
    navigate('contact');
  };

  const handleRequestQuoteForLots = (lotIds: string[]) => {
    setContactAudience('particulier');
    setPreselectedLots(lotIds);
    navigate('contact');
  };

  const handleSelectCityForQuote = (cityLabel: string) => {
    setContactAudience('particulier');
    setPreselectedCity(cityLabel);
    navigate('contact');
  };

  const handleRequestSimilarProject = (project: Realisation) => {
    const lotIds =
      project.filter === 'exterieur'
        ? ['toiture', 'alu', 'facade']
        : project.filter === 'energetique'
          ? ['isolation', 'pompe-a-chaleur']
          : ['sols', 'murs', 'plafonds'];

    setActiveProject(null);
    handleRequestQuoteForLots(lotIds);
  };

  const clearPreselectedLots = useCallback(() => {
    setPreselectedLots([]);
  }, []);

  const clearPreselectedCity = useCallback(() => {
    setPreselectedCity('');
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAF7] text-[#182C22] overflow-x-clip">
      <Header activePage={activePage} onNavigate={navigate} />

      <main className="flex-1">
        {activePage === 'accueil' && (
          <>
            <Hero
              onBook={() => navigate('accueil', 'rendez-vous')}
              onScrollTo3D={() => navigate('accueil', 'maquette-3d')}
              onOpenArtisan={() => handleSelectAudience('artisan')}
            />

            <TrustSection />

            <AppointmentSection />

            <AdvantagesSection
              onSelectAudience={handleSelectAudience}
              showProcess={false}
            />

            <Suspense fallback={<div id="maquette-3d" className="min-h-[80vh] grid place-items-center text-sm">Chargement de la maison 3D…</div>}>
              <HouseConfigurator3D onApplySelection={handleRequestQuoteForLots} />
            </Suspense>

            <section className="py-8 border-t border-[#DCE3D8] bg-[#EEF2EB]/60">
              <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm font-medium text-[#182C22]">
                  Aller plus loin :
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
                  <button
                    type="button"
                    onClick={() => navigate('metiers')}
                    className="inline-flex items-center gap-1 text-[#2A6B4A] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    Nos 12 métiers
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('realisations')}
                    className="inline-flex items-center gap-1 text-[#2A6B4A] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    Réalisations en Auvergne
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('zone')}
                    className="inline-flex items-center gap-1 text-[#2A6B4A] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    Communes couvertes &amp; FAQ
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'metiers' && (
          <>
            <ServicesSection onRequestQuoteForLots={handleRequestQuoteForLots} />
            <ProcessStepsBand />
            <section className="py-12 lg:py-16 bg-[#F9FAF7]">
              <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <h2 className="font-display text-2xl font-normal text-[#182C22]">
                    Envie de visualiser vos travaux directement sur la maison ?
                  </h2>
                  <p className="mt-1.5 text-sm text-[#4D5F55]">
                    Sélectionnez vos lots extérieurs et intérieurs sur notre
                    maquette 3D pour pré-remplir votre demande.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => navigate('accueil', 'maquette-3d')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2A6B4A] hover:bg-[#1F5338] rounded-sm transition-colors whitespace-nowrap"
                  >
                    Ouvrir la maison 3D
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('contact')}
                    className="px-5 py-3 text-sm font-medium text-[#182C22] border border-[#DCE3D8] hover:bg-[#EEF2EB] rounded-sm transition-colors whitespace-nowrap"
                  >
                    Demander un devis
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'realisations' && (
          <>
            <RealisationsSection onSelectProject={setActiveProject} />
            <section className="py-12 lg:py-16 bg-[#EEF2EB]/60">
              <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <h2 className="font-display text-2xl font-normal text-[#182C22]">
                    Un projet similaire en Auvergne ?
                  </h2>
                  <p className="mt-1.5 text-sm text-[#4D5F55]">
                    Composez votre sélection de travaux sur la maison 3D ou
                    parlez-nous directement de votre bien.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => navigate('accueil', 'maquette-3d')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2A6B4A] hover:bg-[#1F5338] rounded-sm transition-colors whitespace-nowrap"
                  >
                    Configurer en 3D
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('contact')}
                    className="px-5 py-3 text-sm font-medium text-[#182C22] border border-[#DCE3D8] bg-white hover:bg-[#F9FAF7] rounded-sm transition-colors whitespace-nowrap"
                  >
                    Nous contacter
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'zone' && (
          <>
            <CoverageAndProofSection onSelectCityForQuote={handleSelectCityForQuote} />
            <FaqSection />
          </>
        )}

        {activePage === 'contact' && (
          <QuoteSection
            audience={contactAudience}
            onAudienceChange={setContactAudience}
            preselectedLots={preselectedLots}
            onClearPreselectedLots={clearPreselectedLots}
            preselectedCity={preselectedCity}
            onClearPreselectedCity={clearPreselectedCity}
          />
        )}
      </main>

      <Footer onOpenLegal={setLegalTopic} onNavigate={navigate} />

      {activePage !== 'contact' && (
        <div className="sm:hidden fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-30 flex gap-2 rounded-full bg-white/90 backdrop-blur-xl p-2 shadow-2xl border border-[#DCE3D8]">
          <a href="tel:+33473194280" className="flex-1 rounded-full py-3 text-center text-sm font-bold border border-[#182C22]/20">Appeler</a>
          <button type="button" onClick={() => navigate('accueil', 'rendez-vous')} className="flex-1 rounded-full py-3 text-sm font-bold text-white bg-[#2A6B4A]">Prendre RDV</button>
        </div>
      )}
      <div className="scroll-progress" aria-hidden="true" />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onRequestSimilar={handleRequestSimilarProject}
      />

      <LegalModal topic={legalTopic} onClose={() => setLegalTopic(null)} />
    </div>
  );
}

export type ProjectScopeGroup = 'exterieur' | 'interieur';

export type ProjectCategory =
  | 'toiture'
  | 'facade'
  | 'isolation'
  | 'pompe-a-chaleur'
  | 'menuiserie'
  | 'sol-mur-plafond'
  | 'chauffage'
  | 'plomberie'
  | 'electricite';

export type ServiceFilter = 'tous' | 'exterieur' | 'interieur';

export type RealisationFilter = 'toutes' | 'exterieur' | 'interieur' | 'energetique';

export type DepartmentCode = '63' | '03' | '15' | '43';

export type ContactAudience = 'particulier' | 'artisan';

export interface BenefitItem {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: ProjectCategory;
  lotIds: string[];
  group: ProjectScopeGroup;
  index: string;
  title: string;
  shortLabel: string;
  summary: string;
  deliverables: string;
  image?: string;
  imageAlt?: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  detail: string;
  audienceTag: string;
}

export interface Realisation {
  id: string;
  filter: Exclude<RealisationFilter, 'toutes'>;
  categoryLabel: string;
  title: string;
  location: string;
  department: DepartmentCode;
  year: string;
  surface: string;
  duration: string;
  keyOutcome: string;
  context: string;
  scope: string[];
  artisansCount: number;
  image?: string;
  imageAlt?: string;
  beforeImage?: string;
  beforeImageAlt?: string;
  typographicAccent?: string;
}

export interface DepartmentInfo {
  code: DepartmentCode;
  name: string;
  hqCity: string;
  cities: string[];
  activeArtisans: number;
  travelFee: string;
  summary: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  projectLabel: string;
  outcome: string;
}

export interface QuoteLotOption {
  id: string;
  label: string;
  group: ProjectScopeGroup;
}

export interface LocalSector {
  id: string;
  city: string;
  postalCode: string;
  department: DepartmentCode;
  departmentName: string;
  searchHeading: string;
  localSummary: string;
  keywordsLine: string;
}

export interface FaqItem {
  id: string;
  audience: 'Client' | 'Artisan' | 'Habitat';
  question: string;
  answer: string;
}

export const HERO_IMAGE = '/src/assets/images/auvergne_hero_volvic_farmhouse_1798684287096.webp';

// À remplacer par le lien exact de votre fiche Google Business Profile
export const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/search/?api=1&query=Courtage+en+travaux+Clermont-Ferrand+Auvergne';

// Ne passez à true qu’avec des avis réels, autorisés, et le vrai lien de votre fiche Google.
export const SHOW_PROOF: boolean = false;

export const PROOF_METRICS = [
  {
    value: '380+',
    label: 'projets accompagnés en Auvergne depuis 2018',
  },
  {
    value: '45',
    label: 'artisans locaux RGE et tous corps d’état',
  },
  {
    value: '100 %',
    label: 'décennales vérifiées avant toute mise en relation',
  },
  {
    value: '0 €',
    label: 'frais de courtage pour le particulier',
  },
];

export const CLIENT_BENEFITS: BenefitItem[] = [
  {
    title: 'L’entreprise vraiment adaptée à votre chantier',
    description:
      'Nous sélectionnons l’artisan local dont le savoir-faire, la disponibilité et les assurances correspondent exactement à la nature de vos travaux.',
  },
  {
    title: 'Un prix juste et cohérent avec votre projet',
    description:
      'Grâce à un cahier des charges précis, chaque poste est cadré dès le départ pour obtenir une proposition claire, réaliste et sans mauvaise surprise.',
  },
  {
    title: 'Un regard sur vos devis avant de signer',
    description:
      'Nous établissons un conseil technique neutre pour prioriser les bons travaux dans le bon ordre (toiture avant façade, isolation avant chauffage) sans pousser à la dépense.',
  },
  {
    title: 'Un interlocuteur unique et disponible',
    description:
      'Plus besoin d’appeler dix entreprises ni de démêler des devis incomplets : nous centralisons les échanges de la visite jusqu’au démarrage du chantier.',
  },
  {
    title: 'Les assurances contrôlées avant le chantier',
    description:
      'Décennales, RC Pro, santé administrative et qualifications RGE sont contrôlées en amont pour protéger durablement votre logement.',
  },
  {
    title: 'Aides mobilisées et gain de temps réel',
    description:
      'Nous facilitons le montage de vos dossiers (MaPrimeRénov’, CEE, Éco-PTZ, TVA réduite) et sécurisons un enchaînement fluide des corps de métier.',
  },
];

export const ARTISAN_BENEFITS: BenefitItem[] = [
  {
    title: 'Fini le temps perdu à chiffrer des devis',
    description:
      'Nous prenons en charge le relevé initial et le descriptif technique : vous n’intervenez plus dans le vide sur des demandes non qualifiées.',
  },
  {
    title: 'La vente et le commercial déjà assurés',
    description:
      'Nous rencontrons les clients, qualifions leur budget réel et défendons votre travail : vous signez sans devoir faire de prospection.',
  },
  {
    title: 'Beaucoup moins de gestion administrative',
    description:
      'Préparation des dossiers clients, centralisation des pièces et aide sur les démarches d’aides : votre charge de bureau diminue nettement.',
  },
  {
    title: 'Un planning lissé et une meilleure trésorerie',
    description:
      'Des chantiers sérieux et validés en amont vous permettent d’anticiper vos achats matériaux et de remplir vos créneaux creux.',
  },
  {
    title: 'Votre savoir-faire défendu face au low-cost',
    description:
      'Nous expliquons la vraie valeur de vos matériaux et de votre pose pour éviter la guerre des prix.',
  },
  {
    title: 'Liberté totale sur votre secteur auvergnat',
    description:
      'Vous gardez la maîtrise de vos disponibilités et ne recevez que des projets ciblés correspondant à votre métier et à votre zone.',
  },
];

export const QUOTE_LOTS: QuoteLotOption[] = [
  { id: 'toiture', label: 'Toiture & charpente', group: 'exterieur' },
  { id: 'alu', label: 'Habillage & gouttières alu', group: 'exterieur' },
  { id: 'facade', label: 'Façade & ravalement', group: 'exterieur' },
  { id: 'isolation', label: 'Isolation thermique', group: 'exterieur' },
  { id: 'pompe-a-chaleur', label: 'Pompe à chaleur / énergie', group: 'exterieur' },
  { id: 'menuiserie', label: 'Menuiserie & fermetures', group: 'exterieur' },
  { id: 'sols', label: 'Sols', group: 'interieur' },
  { id: 'murs', label: 'Murs', group: 'interieur' },
  { id: 'plafonds', label: 'Plafonds', group: 'interieur' },
  { id: 'chauffage', label: 'Chauffage', group: 'interieur' },
  { id: 'plomberie', label: 'Plomberie', group: 'interieur' },
  { id: 'electricite', label: 'Électricité', group: 'interieur' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'toiture',
    lotIds: ['toiture', 'alu'],
    group: 'exterieur',
    index: '01.',
    title: 'Toiture, charpente, habillage et gouttières alu',
    shortLabel: 'Toiture & alu',
    summary:
      'Réfection en ardoise d’Auvergne, lauze ou tuiles, charpente sur corps de ferme et granges, zinguerie, habillage de bandeaux / sous-faces et gouttières en aluminium laqué sur mesure.',
    deliverables: 'Ardoise · Lauze · Habillage alu · Gouttières alu',
    image: '/src/assets/images/auvergne_ferme_facade_toiture_1798684287839.webp',
    imageAlt:
      'Corps de ferme auvergnat en pierre de Volvic avec toiture en ardoise, habillage et gouttières restaurés face aux monts d’Auvergne',
  },
  {
    id: 'facade',
    lotIds: ['facade'],
    group: 'exterieur',
    index: '02.',
    title: 'Façade et ravalement extérieur',
    shortLabel: 'Façade',
    summary:
      'Piquage et rejointoiement à la chaux sur pierre de Volvic, basalte ou granit, traitement des fissures et enduits minéraux adaptés au bâti du coin.',
    deliverables: 'Pierre de Volvic · Enduit chaux · Ravalement',
  },
  {
    id: 'isolation',
    lotIds: ['isolation'],
    group: 'exterieur',
    index: '03.',
    title: 'Isolation thermique et performance',
    shortLabel: 'Isolation',
    summary:
      'Isolation par l’extérieur (ITE), isolation des combles perdus ou aménagés, murs intérieurs et planchers bas avec matériaux performants ou biosourcés.',
    deliverables: 'ITE · Combles · Fibre de bois · RGE',
  },
  {
    id: 'pompe-a-chaleur',
    lotIds: ['pompe-a-chaleur'],
    group: 'exterieur',
    index: '04.',
    title: 'Énergie et pompe à chaleur',
    shortLabel: 'Pompe à chaleur',
    summary:
      'Installation de pompes à chaleur air-eau ou air-air, ballons thermodynamiques et optimisation énergétique globale avec artisans qualifiés RGE QualiPAC.',
    deliverables: 'PAC air-eau · PAC air-air · RGE QualiPAC',
  },
  {
    id: 'menuiserie',
    lotIds: ['menuiserie'],
    group: 'exterieur',
    index: '05.',
    title: 'Menuiserie extérieure et intérieure',
    shortLabel: 'Menuiserie',
    summary:
      'Fenêtres bois, aluminium ou PVC sur mesure, volets traditionnels, portes d’entrée et de grange en chêne, portails, escaliers et aménagements intérieurs.',
    deliverables: 'Fenêtres · Volets · Portes · Bois / Alu',
  },
  {
    id: 'sol-mur-plafond',
    lotIds: ['sols', 'murs', 'plafonds'],
    group: 'interieur',
    index: '06.',
    title: 'Sols, murs et plafonds',
    shortLabel: 'Sol, mur, plafond',
    summary:
      'Pose de parquet, carrelage grand format ou sols souples, plâtrerie, cloisons, faux plafonds isolants, enduits lissés et peintures de finition.',
    deliverables: 'Parquet · Carrelage · Placo · Peinture',
    image: '/src/assets/images/auvergne_interieur_corps_ferme_1798684288605.webp',
    imageAlt:
      'Intérieur rénové d’un corps de ferme auvergnat avec cheminée cantou en pierre de Volvic, poutres en chêne, murs à la chaux et plancher massif',
  },
  {
    id: 'chauffage',
    lotIds: ['chauffage'],
    group: 'interieur',
    index: '07.',
    title: 'Chauffage et confort thermique',
    shortLabel: 'Chauffage',
    summary:
      'Plancher chauffant hydraulique, remplacement de radiateurs haute performance, chaudières à condensation, régulation connectée et désembouage.',
    deliverables: 'Plancher chauffant · Radiateurs · Chaudière',
  },
  {
    id: 'plomberie',
    lotIds: ['plomberie'],
    group: 'interieur',
    index: '08.',
    title: 'Plomberie et réseaux sanitaires',
    shortLabel: 'Plomberie',
    summary:
      'Reprise complète d’alimentation et d’évacuation, création de salles de bain, douches à l’italienne, adoucisseurs et équipements sanitaires durables.',
    deliverables: 'Réseaux · Salle de bain · Cuisine · Sanitaires',
  },
  {
    id: 'electricite',
    lotIds: ['electricite'],
    group: 'interieur',
    index: '09.',
    title: 'Électricité et mise aux normes',
    shortLabel: 'Électricité',
    summary:
      'Remplacement de tableaux électriques, mise en conformité NF C 15-100, éclairages intégrés, prises réseau, VMC et bornes de recharge véhicule électrique.',
    deliverables: 'NF C 15-100 · Tableau · Éclairage · VMC',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01.',
    title: 'Échange et visite sur place',
    detail:
      'Nous nous déplaçons chez vous pour comprendre vos besoins exacts (toiture, façade, isolation, énergie ou intérieur), vos priorités et votre budget.',
    audienceTag: 'Client',
  },
  {
    index: '02.',
    title: 'Qualification complète du dossier',
    detail:
      'Nous rédigeons un descriptif précis et structuré afin que l’artisan reçoive directement un projet clair, chiffrable et sérieux, sans aller-retour inutile.',
    audienceTag: 'Courtier',
  },
  {
    index: '03.',
    title: 'Sélection de l’entreprise et du juste prix',
    detail:
      'Nous présentons une proposition adaptée à votre projet et à votre budget, portée par un professionnel local vérifié (décennale, RC Pro, RGE).',
    audienceTag: 'Client & Artisan',
  },
  {
    index: '04.',
    title: 'Signature sereine et gain de temps',
    detail:
      'Le client signe en confiance avec un interlocuteur dédié ; l’artisan démarre son chantier sans avoir perdu d’heures en vente ni en administratif.',
    audienceTag: 'Démarrage',
  },
];

export const REALISATIONS: Realisation[] = [
  {
    id: 'pavillon-facade-gouttieres-cournon',
    filter: 'exterieur',
    categoryLabel: 'Maison de lotissement · Façade & alu',
    title: 'Ravalement d’enduit, gouttières alu et menuiseries d’un pavillon',
    location: 'Cournon-d’Auvergne (63)',
    department: '63',
    year: '2026',
    surface: '95 m² de façade',
    duration: '3 semaines',
    keyOutcome: 'Façade protégée · Habillage alu sans entretien',
    context:
      'Rafraîchissement complet d’un pavillon des années 1980 : nettoyage du toit, reprise de l’enduit gratté clair avec soubassement gris, remplacement des gouttières PVC par de l’aluminium laqué anthracite et pose de nouvelles menuiseries.',
    scope: [
      'Démoussage de la toiture tuiles et traitement hydrofuge',
      'Enduit minéral gratté ton pierre claire et bande de soubassement grise',
      'Bandeaux de rive, gouttières rectangulaires et descentes en aluminium RAL 7016',
      'Remplacement des fenêtres avec volets roulants et porte d’entrée isolante',
    ],
    artisansCount: 3,
    beforeImage: '/src/assets/images/simple_facade_avant_1798728358237.webp',
    beforeImageAlt:
      'Pavillon de lotissement avant travaux : façade tachée, vieux volets bois écaillés et gouttières PVC fatiguées',
    image: '/src/assets/images/simple_facade_apres_1798728358119.webp',
    imageAlt:
      'Même pavillon rénové : enduit clair neuf, gouttières et bandeaux alu gris anthracite, volets roulants et porte moderne',
  },
  {
    id: 'salle-de-bain-simple-riom',
    filter: 'interieur',
    categoryLabel: 'Salle d’eau · Plomberie & carrelage',
    title: 'Remplacement d’une baignoire par une douche à l’italienne simple',
    location: 'Riom (63)',
    department: '63',
    year: '2026',
    surface: '6,5 m²',
    duration: '2 semaines',
    keyOutcome: 'Douche accessible · Pièce facile d’entretien',
    context:
      'Rénovation pratique d’une salle de bain des années 1990 : dépose de la baignoire et du carrelage beige, pose d’une douche à l’italienne avec paroi vitrée, carrelage gris clair grand format et meuble vasque chêne suspendu.',
    scope: [
      'Dépose baignoire, faïence existante et reprise de la plomberie cuivre/multicouche',
      'Étanchéité sous carrelage et pose d’un receveur extra-plat avec paroi fixe',
      'Carrelage sol et murs gris clair mat facile à nettoyer',
      'Meuble vasque suspendu, miroir et éclairage LED au plafond',
    ],
    artisansCount: 2,
    beforeImage: '/src/assets/images/simple_sdb_avant_1798728358343.webp',
    beforeImageAlt:
      'Ancienne salle de bain avant travaux : carrelage beige jauni, baignoire avec rideau plastique et lavabo sur colonne',
    image: '/src/assets/images/simple_sdb_apres_1798728358889.webp',
    imageAlt:
      'Même salle de bain rénovée : douche à l’italienne vitrée, carrelage gris mat, meuble vasque bois et spots LED',
  },
  {
    id: 'rafraichissement-piece-issoire',
    filter: 'interieur',
    categoryLabel: 'Sols, murs, plafonds & fenêtre',
    title: 'Rafraîchissement d’une pièce de vie : peinture, parquet et menuiserie',
    location: 'Issoire (63)',
    department: '63',
    year: '2025',
    surface: '24 m²',
    duration: '10 jours',
    keyOutcome: 'Pièce lumineuse et saine · Chantier propre et rapide',
    context:
      'Remise au goût du jour d’une pièce vieillissante : dépose du papier peint jauni et de l’ancien sol abîmé, remplacement de la fenêtre bois simple vitrage, enduits lissés, peinture mate et pose d’un parquet chêne clair.',
    scope: [
      'Dépose papier peint, rebouchage, ratissage et peinture mate murs/plafonds',
      'Pose d’un sol stratifié effet chêne clair avec plinthes blanches assorties',
      'Remplacement de la fenêtre en PVC blanc double vitrage performant',
      'Remplacement du radiateur fonte par un modèle basse température et spots LED',
    ],
    artisansCount: 3,
    beforeImage: '/src/assets/images/simple_salon_avant_1798728359335.webp',
    beforeImageAlt:
      'Pièce avant rénovation : papier peint fleuri jauni, ancien sol rayé, fenêtre bois et radiateur ancien',
    image: '/src/assets/images/simple_salon_apres_1798728359337.webp',
    imageAlt:
      'Même pièce rafraîchie : murs blancs mats, parquet chêne clair neuf, fenêtre double vitrage, radiateur blanc et spots',
  },
  {
    id: 'pac-pignon-beaumont',
    filter: 'energetique',
    categoryLabel: 'Pompe à chaleur · Enduit pignon',
    title: 'Pose d’une pompe à chaleur air-eau et reprise du pignon',
    location: 'Beaumont (63)',
    department: '63',
    year: '2026',
    surface: '108 m² chauffés',
    duration: '1 semaine',
    keyOutcome: 'Sortie du fioul · Installation RGE QualiPAC',
    context:
      'Remplacement d’une ancienne chaudière fioul sur un pavillon de lotissement : dépose de l’évacuation murale, rafraîchissement du pignon, pose d’une PAC air-eau sur dalle béton et bande gravillonnée propre.',
    scope: [
      'Dépose de l’ancien conduit fioul et remise en état de l’enduit du pignon',
      'Coulage d’une dalle béton anti-vibrations et pose de la PAC air-eau RGE',
      'Goulotte technique discrète et raccordement hydraulique au chauffage existant',
      'Mise en service, équilibrage des radiateurs et lit de graviers drainage',
    ],
    artisansCount: 2,
    beforeImage: '/src/assets/images/simple_pac_avant_1798728468346.webp',
    beforeImageAlt:
      'Pignon de pavillon avant travaux : enduit taché, ancien conduit fioul et pied de mur envahi par les herbes',
    image: '/src/assets/images/simple_pac_apres_1798728471021.webp',
    imageAlt:
      'Même pignon rénové : façade claire propre, pompe à chaleur air-eau sur dalle béton, goulotte blanche et graviers nets',
    typographicAccent: 'PAC RGE',
  },
  {
    id: 'toiture-gouttieres-aubiere',
    filter: 'exterieur',
    categoryLabel: 'Toiture tuiles & gouttières alu',
    title: 'Remplacement de couverture en tuiles plates et habillage alu',
    location: 'Aubière (63)',
    department: '63',
    year: '2026',
    surface: '115 m² de toiture',
    duration: '2 semaines',
    keyOutcome: 'Étanchéité garantie décennale · Bandeaux sans entretien',
    context:
      'Rénovation d’une toiture de pavillon envahie par la mousse : dépose des anciennes tuiles béton poreuses, pose d’un écran sous-toiture, nouvelles tuiles plates anthracite et habillage complet en aluminium laqué.',
    scope: [
      'Dépose des anciennes tuiles, contrôle des liteaux et écran sous-toiture HPV',
      'Pose de tuiles plates gris anthracite et faîtage ventilé à sec',
      'Habillage de bandeau de rive et sous-face en aluminium laqué RAL 7016',
      'Gouttières rectangulaires alu sans soudure et descente pluviale neuve',
    ],
    artisansCount: 2,
    beforeImage: '/src/assets/images/simple_toit_avant_1798728471445.webp',
    beforeImageAlt:
      'Toiture de pavillon avant travaux : tuiles moussues, planche de rive écaillée et gouttière PVC déformée',
    image: '/src/assets/images/simple_toit_apres_1798728472210.webp',
    imageAlt:
      'Même toiture refaite : tuiles plates gris anthracite neuves, bandeau et gouttière aluminium laqué RAL 7016',
  },
  {
    id: 'cuisine-simple-moulins',
    filter: 'interieur',
    categoryLabel: 'Cuisine · Plomberie & sol',
    title: 'Modernisation d’une cuisine familiale : meubles, faïence et sol',
    location: 'Moulins (03)',
    department: '03',
    year: '2025',
    surface: '12 m²',
    duration: '2 semaines',
    keyOutcome: 'Cuisine lumineuse et pratique · Budget maîtrisé',
    context:
      'Remise à neuf d’une cuisine rustique des années 1990 sans modifier les murs porteurs : dépose de l’ancien carrelage mural, peinture claire, pose de meubles bas vert sauge, plan de travail chêne et sol effet bois.',
    scope: [
      'Dépose des anciens meubles, de la crédence fleurie et mise en peinture',
      'Adaptation plomberie, pose de l’évier noir et du mitigeur col de cygne',
      'Pose des meubles bas contemporains, plan stratifié chêne et crédence métro',
      'Fenêtre PVC neuve, sol stratifié chêne clair et 3 spots LED encastrés',
    ],
    artisansCount: 3,
    beforeImage: '/src/assets/images/simple_cuisine_avant_1798728473021.webp',
    beforeImageAlt:
      'Ancienne cuisine avant travaux : meubles chêne foncé, crédence fleurie jaunie et sol carrelé daté',
    image: '/src/assets/images/simple_cuisine_apres_1798728472547.webp',
    imageAlt:
      'Même cuisine modernisée : meubles vert sauge, plan chêne clair, carrelage métro blanc, fenêtre PVC et spots LED',
  },
  {
    id: 'corps-ferme-combrailles',
    filter: 'interieur',
    categoryLabel: 'Corps de ferme · Intérieur',
    title: 'Sols, murs à la chaux, cantou, plomberie et électricité d’un corps de ferme',
    location: 'Orcines (63)',
    department: '63',
    year: '2025',
    surface: '165 m²',
    duration: '5 mois',
    keyOutcome: '6 corps d’état coordonnés · Prix ferme respecté',
    context:
      'Réhabilitation complète d’un corps de ferme en pierre de Volvic : mise en valeur du cantou d’origine, reprise des sols en chêne, plafonds à poutres et réseaux techniques neufs.',
    scope: [
      'Plancher chêne massif et chauffage hydraulique basse température',
      'Enduits chaux respirants sur murs en basalte et plafonds isolés',
      'Réseau plomberie complet et création de deux salles d’eau',
      'Tableau électrique neuf et mise aux normes NF C 15-100',
    ],
    artisansCount: 6,
    beforeImage: '/src/assets/images/avant_interieur_ferme_1798728071826.webp',
    beforeImageAlt:
      'Même pièce du corps de ferme avant rénovation : enduits abîmés, cantou noirci et plancher brut usé',
    image: '/src/assets/images/auvergne_interieur_corps_ferme_1798684288605.webp',
    imageAlt:
      'Salon d’un corps de ferme auvergnat rénové avec cheminée cantou en pierre volcanique, poutres anciennes et plancher chêne',
  },
  {
    id: 'toiture-facade-volvic',
    filter: 'exterieur',
    categoryLabel: 'Maison en pierre de Volvic',
    title: 'Toiture ardoise, zinguerie et façade en pierre de Volvic',
    location: 'Volvic (63)',
    department: '63',
    year: '2025',
    surface: '140 m² de façade & toit',
    duration: '2,5 mois',
    keyOutcome: 'Patrimoine local respecté · Travaux livrés avant l’hiver',
    context:
      'Restauration d’une maison de bourg typique en pierre de Volvic : réfection de couverture en ardoise, gouttières cuivre/zinc et rejointoiement soigné des encadrements taillés.',
    scope: [
      'Réfection complète de la couverture en ardoise d’Auvergne',
      'Gouttières et habillage aluminium laqué ou zinc naturel sur mesure',
      'Rejointoiement des murs en pierre volcanique au mortier de chaux',
      'Révision des volets bois traditionnels et étanchéité des appuis',
    ],
    artisansCount: 4,
    beforeImage: '/src/assets/images/avant_maison_volvic_1798728073058.webp',
    beforeImageAlt:
      'Même maison en pierre de Volvic avant travaux : toiture moussue, gouttières vieillissantes, joints érodés et volets défraîchis',
    image: '/src/assets/images/auvergne_maison_volvic_cour_1798684288216.webp',
    imageAlt:
      'Maison de bourg auvergnate en pierre de Volvic restaurée avec toiture en ardoise, gouttières cuivre et volets bois gris sauge',
  },
  {
    id: 'ferme-grange-combrailles',
    filter: 'exterieur',
    categoryLabel: 'Corps de ferme · Toiture & façade',
    title: 'Rénovation d’une grange et corps de ferme en pierre des Combrailles',
    location: 'Saint-Gervais-d’Auvergne (63)',
    department: '63',
    year: '2026',
    surface: '260 m² d’enveloppe',
    duration: '4 mois',
    keyOutcome: 'Charpente renforcée · Étanchéité complète garantie décennale',
    context:
      'Reprise de l’ensemble toiture, charpente et façades sur un grand corps de ferme typique des Combrailles comprenant habitation, grange et muret de cour en pierre sèche.',
    scope: [
      'Remplacement des ardoises et reprise partielle des pannes en chêne',
      'Noues cuivre et zinguerie adaptée aux fortes neiges hivernales',
      'Nettoyage et rejointoiement chaux sur façade pierre de Volvic et granit',
      'Pose de volets bois neufs en chêne naturel et isolation des combles',
    ],
    artisansCount: 5,
    beforeImage: '/src/assets/images/avant_ferme_grange_1798728074589.webp',
    beforeImageAlt:
      'Même corps de ferme et grange avant travaux : couverture recouverte de lichen, zinguerie ternie et menuiseries usées',
    image: '/src/assets/images/auvergne_ferme_facade_toiture_1798684287839.webp',
    imageAlt:
      'Grand corps de ferme et grange en pierre des Combrailles restaurés avec toiture en ardoise neuve et cour en pierre sèche',
  },
  {
    id: 'renovation-energetique-vichy',
    filter: 'energetique',
    categoryLabel: 'Isolation & pompe à chaleur',
    title: 'Isolation toiture biosourcée, façade et pompe à chaleur air-eau',
    location: 'Besse-et-Saint-Anastaise (63)',
    department: '63',
    year: '2025',
    surface: '116 m²',
    duration: '7 semaines',
    keyOutcome: 'Aides publiques sécurisées · Facture chauffage divisée par 2,4',
    context:
      'Propriétaires d’une maison de montagne classée F souhaitant isoler les rampants et façades tout en remplaçant la chaudière fioul par une pompe à chaleur RGE.',
    scope: [
      'Isolation thermique des façades par l’extérieur et finition minérale',
      'Isolation des combles et rampants en laine de bois certifiée',
      'Installation d’une pompe à chaleur air-eau couplée au chauffage central',
      'Réglage hydraulique, désembouage et VMC hygro B',
    ],
    artisansCount: 4,
    beforeImage: '/src/assets/images/avant_isolation_combles_1798728074263.webp',
    beforeImageAlt:
      'Mêmes combles avant travaux : charpente brute non isolée avec ardoises apparentes et plancher poussiéreux',
    image: '/src/assets/images/service_isolation_charpente_1798683085208.webp',
    imageAlt:
      'Mêmes combles isolés en fibre de bois biosourcée avec fenêtre de toit Velux et charpente saine',
    typographicAccent: 'F → B',
  },
  {
    id: 'extension-bois-aurillac',
    filter: 'exterieur',
    categoryLabel: 'Extension bois & menuiserie alu',
    title: 'Extension ossature bois, grandes baies vitrées et terrasse pierre',
    location: 'Aurillac (15)',
    department: '15',
    year: '2026',
    surface: '+38 m² créés',
    duration: '3,5 mois',
    keyOutcome: 'Pièce de vie lumineuse · Isolation RE 2020 performante',
    context:
      'Agrandissement contemporain d’une maison en pierre du Cantal avec création d’un pignon vitré en ossature bois, baies aluminium coulissantes gris anthracite et terrasse minérale.',
    scope: [
      'Structure et bardage mélèze naturel sur fondations isolées',
      'Menuiseries aluminium RAL 7016 triple vitrage et coulissants panoramiques',
      'Raccordement couverture ardoise et zinguerie sur mesure',
      'Terrasse pierre claire, drainage périphérique et aménagement paysager',
    ],
    artisansCount: 5,
    beforeImage: '/src/assets/images/avant_extension_bois_1798728222420.webp',
    beforeImageAlt:
      'Même maison en pierre avant extension : pignon brut sans agrandissement ni terrasse',
    image: '/src/assets/images/realisation_extension_bois_1798683085422.webp',
    imageAlt:
      'Maison en pierre agrandie d’une extension contemporaine en ossature bois avec baies vitrées aluminium et terrasse',
  },
  {
    id: 'cuisine-clermont-haussmann',
    filter: 'interieur',
    categoryLabel: 'Appartement · Cuisine & réseaux',
    title: 'Création de cuisine ouverte, parquet point de Hongrie et plomberie',
    location: 'Clermont-Ferrand (63)',
    department: '63',
    year: '2025',
    surface: '52 m² rénovés',
    duration: '6 semaines',
    keyOutcome: 'Réseaux remis à neuf · Livré clé en main',
    context:
      'Transformation d’un appartement ancien face à la cathédrale de Clermont-Ferrand : reprise intégrale des arrivées d’eau et circuits électriques, pose de parquet chêne et cuisine sur mesure.',
    scope: [
      'Dépose complète, création des réseaux plomberie cuivre et évacuations',
      'Tableau électrique neuf et circuits dédiés électroménager NF C 15-100',
      'Pose de parquet chêne point de Hongrie, enduits lissés et crédence zellige',
      'Menuiseries rénovées, îlot central et agencement sur mesure',
    ],
    artisansCount: 4,
    beforeImage: '/src/assets/images/avant_cuisine_clermont_1798728220849.webp',
    beforeImageAlt:
      'Même pièce avant rénovation : papier peint jauni, sol abîmé, tuyaux et ancien boîtier électrique apparents',
    image: '/src/assets/images/realisation_renovation_cuisine_1798683086323.webp',
    imageAlt:
      'Cuisine ouverte rénovée face à la cathédrale de Clermont-Ferrand avec façades mates, plan sombre et étagères chêne',
  },
  {
    id: 'salon-verriere-vichy',
    filter: 'interieur',
    categoryLabel: 'Rénovation intérieure · Allier',
    title: 'Ouverture sur verrière atelier, murs à la chaux et sols chêne',
    location: 'Vichy (03)',
    department: '03',
    year: '2025',
    surface: '112 m²',
    duration: '3 mois',
    keyOutcome: 'Luminosité doublée · Finitions artisanales coordonnées',
    context:
      'Rénovation complète des pièces de vie d’une demeure en pierre près de Vichy : création d’une cloison vitrée style verrière, mise en valeur de la cheminée, électricité encastrée et sols neufs.',
    scope: [
      'Ouverture de cloison et pose d’une verrière métallique sur mesure',
      'Enduits respirants à la chaux, reprise des joints du mur pierre et peinture',
      'Parquet chêne massif sur lambourdes isolées thermiquement',
      'Mise aux normes électrique complète et éclairages encastrés',
    ],
    artisansCount: 5,
    beforeImage: '/src/assets/images/avant_salon_verriere_1798728221282.webp',
    beforeImageAlt:
      'Même salon avant travaux : cloison fermée jaunie, parquet usé et fenêtre sombre',
    image: '/src/assets/images/realisation_maison_pierre_1798683085494.webp',
    imageAlt:
      'Salon lumineux rénové avec verrière atelier acier noir, mur en pierre restauré, cheminée et parquet chêne clair',
  },
  {
    id: 'maison-volcans-energetique',
    filter: 'energetique',
    categoryLabel: 'Rénovation globale · Énergie',
    title: 'Extension bioclimatique verre & acier, menuiseries alu et isolation',
    location: 'Le Puy-en-Velay (43)',
    department: '43',
    year: '2026',
    surface: '195 m²',
    duration: '5,5 mois',
    keyOutcome: 'Confort hiver / été · Apports solaires passifs maximisés',
    context:
      'Restructuration thermique et architecturale d’une maison en basalte face aux reliefs volcaniques : création d’un volume vitré orienté sud, toiture ardoise neuve et pompe à chaleur air-eau.',
    scope: [
      'Agrandissement vitré ossature acier-bois à rupture de pont thermique',
      'Couverture ardoise neuve, isolation performante et reprise des joints pierre',
      'Pompe à chaleur air-eau couplée au poêle bois et plancher chauffant',
      'Terrasse mixte bois/béton et gestion intégrée des eaux pluviales',
    ],
    artisansCount: 6,
    beforeImage: '/src/assets/images/avant_maison_puy_domes_1798728223098.webp',
    beforeImageAlt:
      'Même maison en pierre avant travaux : dépendance en ruine et terrain brut sans extension vitrée',
    image: '/src/assets/images/hero_auvergne_renovation_1798683084630.webp',
    imageAlt:
      'Maison en pierre rénovée avec extension vitrée contemporaine acier et bois face aux monts d’Auvergne',
    typographicAccent: 'E → A',
  },
];

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    code: '63',
    name: 'Puy-de-Dôme',
    hqCity: 'Clermont-Ferrand',
    cities: ['Clermont-Ferrand', 'Chamalières', 'Riom', 'Issoire', 'Courpière', 'Volvic'],
    activeArtisans: 24,
    travelFee: 'Visite gratuite',
    summary:
      'Bassin principal avec intervention rapide sur Clermont-Ferrand, les Combrailles, la Limagne et le Livradois pour tous lots extérieurs et intérieurs.',
  },
  {
    code: '03',
    name: 'Allier',
    hqCity: 'Vichy',
    cities: ['Vichy', 'Moulins', 'Montluçon', 'Cusset', 'Gannat'],
    activeArtisans: 9,
    travelFee: 'Visite gratuite',
    summary:
      'Couverture dédiée au ravalement de façade, à l’isolation, aux pompes à chaleur et à la rénovation intérieure dans le Bourbonnais.',
  },
  {
    code: '15',
    name: 'Cantal',
    hqCity: 'Aurillac',
    cities: ['Aurillac', 'Saint-Flour', 'Mauriac', 'Murat'],
    activeArtisans: 6,
    travelFee: 'Visite sur rendez-vous',
    summary:
      'Artisans spécialisés en toitures ardoise et lauze, isolation grand froid, systèmes de chauffage performants et second œuvre.',
  },
  {
    code: '43',
    name: 'Haute-Loire',
    hqCity: 'Le Puy-en-Velay',
    cities: ['Le Puy-en-Velay', 'Brioude', 'Yssingeaux', 'Monistrol-sur-Loire'],
    activeArtisans: 6,
    travelFee: 'Visite sur rendez-vous',
    summary:
      'Accompagnement complet des façades, toitures, réseaux plomberie / électricité et rénovations énergétiques globales.',
  },
];

export const VETTING_POINTS = [
  {
    title: 'Assurances décennale et RC Pro contrôlées',
    description:
      'Attestations nominatives à jour vérifiées pour chaque lot (toiture, façade, électricité, plomberie, chauffage) avant toute mise en relation.',
  },
  {
    title: 'Solidité administrative et financière',
    description:
      'Contrôle des extraits Kbis, ancienneté d’activité et absence de procédure collective en cours.',
  },
  {
    title: 'Qualifications RGE, QualiPAC et Qualibat',
    description:
      'Indispensables pour l’isolation, la pompe à chaleur et l’accès aux aides MaPrimeRénov’, CEE et Éco-PTZ.',
  },
  {
    title: 'Relation équilibrée client / artisan',
    description:
      'Nous veillons à la satisfaction finale des propriétaires autant qu’au confort de travail et aux délais de nos entreprises partenaires.',
  },
];

export const LOCAL_SECTORS: LocalSector[] = [
  {
    id: 'clermont-ferrand',
    city: 'Clermont-Ferrand',
    postalCode: '63000',
    department: '63',
    departmentName: 'Puy-de-Dôme',
    searchHeading: 'Rénovation maison et appartement à Clermont-Ferrand',
    localSummary:
      'Intervention autour de Clermont-Ferrand, Chamalières, Beaumont, Aubière et Royat pour la rénovation intérieure (sols, murs, plafonds, plomberie, électricité), la menuiserie, la façade et la pompe à chaleur.',
    keywordsLine: 'Courtage travaux Clermont-Ferrand · Rénovation intérieure · Façade · PAC',
  },
  {
    id: 'riom',
    city: 'Riom',
    postalCode: '63200',
    department: '63',
    departmentName: 'Puy-de-Dôme',
    searchHeading: 'Toiture, isolation et corps de ferme autour de Riom',
    localSummary:
      'Accompagnement des maisons en pierre de Limagne et pavillons autour de Riom, Châtel-Guyon et Mozac : réfection de toiture, habillage et gouttières alu, isolation thermique et chauffage.',
    keywordsLine: 'Courtage travaux Riom · Toiture & gouttières alu · Isolation RGE',
  },
  {
    id: 'volvic',
    city: 'Volvic',
    postalCode: '63530',
    department: '63',
    departmentName: 'Puy-de-Dôme',
    searchHeading: 'Maison en pierre de Volvic : façade, toiture et menuiserie',
    localSummary:
      'Savoir-faire local autour de Volvic, Orcines et Sayat pour le rejointoiement à la chaux sur pierre de Volvic, la couverture ardoise, les gouttières aluminium, la menuiserie bois/alu et les intérieurs.',
    keywordsLine: 'Rénovation pierre de Volvic · Façade chaux · Menuiserie · Couverture',
  },
  {
    id: 'issoire',
    city: 'Issoire',
    postalCode: '63500',
    department: '63',
    departmentName: 'Puy-de-Dôme',
    searchHeading: 'Travaux extérieurs et énergie sur le secteur d’Issoire',
    localSummary:
      'Chantiers suivis à Issoire, Parentignat, Brassac-les-Mines et Sauxillanges : isolation des combles et façades, pose de pompe à chaleur air-eau, habillage alu, plomberie et électricité.',
    keywordsLine: 'Courtage travaux Issoire · Pompe à chaleur · Isolation · Façade',
  },
  {
    id: 'vichy',
    city: 'Vichy',
    postalCode: '03200',
    department: '03',
    departmentName: 'Allier',
    searchHeading: 'Rénovation complète et ravalement de façade à Vichy',
    localSummary:
      'Artisans locaux disponibles à Vichy, Cusset, Bellerive-sur-Allier et Gannat pour le ravalement de façade, l’ITE, les pompes à chaleur, la menuiserie et la remise à neuf intérieure.',
    keywordsLine: 'Courtage travaux Vichy · Ravalement façade · Chauffage & PAC',
  },
  {
    id: 'aurillac',
    city: 'Aurillac',
    postalCode: '15000',
    department: '15',
    departmentName: 'Cantal',
    searchHeading: 'Corps de ferme, toiture et isolation autour d’Aurillac',
    localSummary:
      'Entreprises habituées au bâti du Cantal à Aurillac, Arpajon-sur-Cère, Saint-Flour et Mauriac : couvertures ardoise et lauze, gouttières alu, isolation grand froid, poêles et pompes à chaleur.',
    keywordsLine: 'Courtage travaux Aurillac · Toiture montagne · Isolation · Corps de ferme',
  },
  {
    id: 'le-puy-en-velay',
    city: 'Le Puy-en-Velay',
    postalCode: '43000',
    department: '43',
    departmentName: 'Haute-Loire',
    searchHeading: 'Rénovation pierre et énergie au Puy-en-Velay',
    localSummary:
      'Accompagnement des propriétaires au Puy-en-Velay, Brives-Charensac, Brioude et Yssingeaux : façades en pierre, charpente et toiture, menuiserie, sols, murs, plafonds, plomberie et électricité.',
    keywordsLine: 'Courtage travaux Le Puy-en-Velay · Pierre & façade · Rénovation globale',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-gratuit',
    audience: 'Client',
    question: 'Vos services de courtage en travaux sont-ils vraiment gratuits pour les particuliers ?',
    answer:
      'Oui. Le particulier ne paie aucuns frais de courtage supplémentaires : notre rémunération est assurée par une commission d’apporteur intégrée aux frais commerciaux des artisans retenus, comme un budget publicitaire déjà prévu par l’entreprise.',
  },
  {
    id: 'faq-pierre-volvic',
    audience: 'Habitat',
    question: 'Savez-vous accompagner la rénovation d’un corps de ferme ou d’une maison en pierre de Volvic ?',
    answer:
      'Oui, c’est l’une de nos spécialités en Auvergne. Nous orientons vers des maçons, couvreurs et façadiers qui maîtrisent le mortier de chaux respirant, l’ardoise d’Auvergne, la lauze et le bâti ancien autour de Clermont-Ferrand, Volvic, Riom, des Combrailles et du Cantal.',
  },
  {
    id: 'faq-aides',
    audience: 'Client',
    question: 'Quelles aides financières mobiliser pour l’isolation, la pompe à chaleur ou la menuiserie ?',
    answer:
      'Selon votre situation et la nature du projet (isolation thermique, pompe à chaleur air-eau ou air-air, remplacement de fenêtres), vous pouvez prétendre à MaPrimeRénov’, aux primes CEE, à l’Éco-PTZ et à la TVA réduite à 5,5 %. Nous sélectionnons des entreprises RGE et QualiPAC pour sécuriser votre dossier.',
  },
  {
    id: 'faq-alu-toiture',
    audience: 'Habitat',
    question: 'Intervenez-vous uniquement pour un habillage alu, des gouttières ou une petite rénovation intérieure ?',
    answer:
      'Bien sûr. Nous intervenons aussi bien sur un lot unique (habillage de bandeaux et gouttières en aluminium laqué, menuiserie, salle de bain, plomberie, électricité, sols, murs, plafonds) que sur une rénovation complète réunissant plusieurs corps de métier.',
  },
  {
    id: 'faq-artisans',
    audience: 'Artisan',
    question: 'Qu’est-ce que votre cabinet apporte concrètement aux artisans du bâtiment en Auvergne ?',
    answer:
      'Nous prenons en charge la qualification client, le premier relevé, la préparation du dossier technique, l’accompagnement commercial et le suivi administratif. L’artisan gagne du temps sur les devis non signés et reçoit des chantiers sérieux, ciblés sur son secteur (63, 03, 15, 43).',
  },
  {
    id: 'faq-garanties',
    audience: 'Client',
    question: 'Qui réalise les travaux et comment sont vérifiées les assurances décennales ?',
    answer:
      'Vous contractualisez directement avec les entreprises sélectionnées. Avant toute mise en relation, nous vérifions systématiquement les attestations d’assurance décennale et RC Pro à jour, la santé administrative (Kbis) et les qualifications métier (Qualibat, RGE, QualiPAC).',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Nous voulions refaire nos sols, nos murs, l’électricité et la plomberie sans nous tromper d’entreprise. Nous avons eu des artisans sérieux, un prix cohérent avec notre budget et un seul interlocuteur du début à la fin.',
    author: 'Camille et Laurent Besson',
    role: 'Clients particuliers',
    location: 'Chamalières (63)',
    projectLabel: 'Rénovation intérieure · 142 m²',
    outcome: 'Délais et budget respectés',
  },
  {
    id: 't2',
    quote:
      'Avant, je passais mes soirées à rédiger des devis qui n’aboutissaient pas et à gérer les relances. Aujourd’hui, je reçois des dossiers prêts, des clients déjà informés et je peux enfin me concentrer sur mes chantiers d’isolation et de PAC.',
    author: 'Stéphane Gauthier',
    role: 'Artisan chauffagiste & isolation RGE',
    location: 'Riom (63)',
    projectLabel: 'Partenaire réseau depuis 3 ans',
    outcome: 'Gain de 8 h par semaine sur la vente et l’administratif',
  },
];

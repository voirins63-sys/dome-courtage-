import { FORM_ENDPOINT, sendRequest } from '../data/send';
import { FormEvent, useEffect, useState } from 'react';
import { Check, MapPin, Mail, Phone } from 'lucide-react';
import {
  ContactAudience,
  DEPARTMENTS,
  QUOTE_LOTS,
} from '../data/brokerageData';

interface QuoteSectionProps {
  audience: ContactAudience;
  onAudienceChange: (audience: ContactAudience) => void;
  preselectedLots: string[];
  onClearPreselectedLots: () => void;
  preselectedCity: string;
  onClearPreselectedCity: () => void;
}

interface SubmittedDossier {
  reference: string;
  audience: ContactAudience;
  submittedAt: string;
  fullName: string;
  companyName?: string;
  email: string;
  phone: string;
  city: string;
  selectedLotsLabels: string[];
  extraLine: string;
  description: string;
}

interface FormErrors {
  fullName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  city?: string;
  lots?: string;
  description?: string;
}

const STORAGE_KEY = 'courtage_domes_last_request_v3';

export function QuoteSection({
  audience,
  onAudienceChange,
  preselectedLots,
  onClearPreselectedLots,
  preselectedCity,
  onClearPreselectedCity,
}: QuoteSectionProps) {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [selectedLots, setSelectedLots] = useState<string[]>([]);
  const [timeline, setTimeline] = useState('Sous 3 à 6 mois');
  const [departmentScope, setDepartmentScope] = useState('63 — Puy-de-Dôme');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [lastDossier, setLastDossier] = useState<SubmittedDossier | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as SubmittedDossier;
        if (parsed && parsed.reference) {
          setLastDossier(parsed);
        }
      }
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, []);

  useEffect(() => {
    if (preselectedLots.length === 0) return;
    setSelectedLots(preselectedLots);
    setLastDossier(null);
    onClearPreselectedLots();
  }, [preselectedLots, onClearPreselectedLots]);

  useEffect(() => {
    if (!preselectedCity) return;
    setCity(preselectedCity);
    setLastDossier(null);
    onClearPreselectedCity();
  }, [preselectedCity, onClearPreselectedCity]);

  const handleTabSwitch = (nextAudience: ContactAudience) => {
    onAudienceChange(nextAudience);
    setErrors({});
    setLastDossier(null);
  };

  const toggleLot = (lotId: string) => {
    setSelectedLots((prev) =>
      prev.includes(lotId) ? prev.filter((id) => id !== lotId) : [...prev, lotId]
    );
    if (errors.lots) {
      setErrors((prev) => ({ ...prev, lots: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Veuillez indiquer votre nom et prénom.';
    }
    if (audience === 'artisan' && companyName.trim().length < 2) {
      next.companyName = 'Indiquez le nom de votre entreprise.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Adresse e-mail invalide (ex. nom@domaine.fr).';
    }
    const digits = phone.replace(/[\s.-]/g, '');
    const phonePattern = /^(0[1-9]\d{8}|\+33[1-9]\d{8})$/;
    if (!phonePattern.test(digits)) {
      next.phone = 'Numéro de téléphone français requis (10 chiffres).';
    }
    if (city.trim().length < 2) {
      next.city =
        audience === 'particulier'
          ? 'Précisez la commune ou le code postal du chantier.'
          : 'Indiquez la commune où est basée votre entreprise.';
    }
    if (selectedLots.length === 0) {
      next.lots =
        audience === 'particulier'
          ? 'Sélectionnez au moins un type de travaux.'
          : 'Sélectionnez au moins un corps de métier.';
    }
    if (description.trim().length < 10) {
      next.description =
        audience === 'particulier'
          ? 'Précisez brièvement votre projet (10 caractères minimum).'
          : 'Présentez brièvement votre activité et vos disponibilités.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const now = new Date();
    const prefix = audience === 'particulier' ? 'DV' : 'AR';
    const refNumber = `${prefix}-${now.getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const selectedLotsLabels = QUOTE_LOTS.filter((lot) =>
      selectedLots.includes(lot.id)
    ).map((lot) => lot.label);

    const dossier: SubmittedDossier = {
      reference: refNumber,
      audience,
      submittedAt: new Intl.DateTimeFormat('fr-FR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(now),
      fullName: fullName.trim(),
      companyName: audience === 'artisan' ? companyName.trim() : undefined,
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      selectedLotsLabels,
      extraLine:
        audience === 'particulier'
          ? `Horizon : ${timeline}`
          : `Secteur principal : ${departmentScope}`,
      description: description.trim(),
    };

    setLastDossier(dossier);
    void sendRequest(`Demande ${dossier.reference}`, { ...dossier });

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(dossier));
    } catch {
      // Ignore storage errors
    }
  };

  const handleNewRequest = () => {
    setLastDossier(null);
    setFullName('');
    setCompanyName('');
    setPhone('');
    setEmail('');
    setCity('');
    setDescription('');
    setErrors({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const exteriorLots = QUOTE_LOTS.filter((l) => l.group === 'exterieur');
  const interiorLots = QUOTE_LOTS.filter((l) => l.group === 'interieur');

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-[#F9FAF7]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.15] tracking-tight font-normal text-[#182C22] text-balance">
              {audience === 'particulier'
                ? 'Parlez-nous de votre projet pour obtenir un devis adapté.'
                : 'Rejoignez un réseau qui vous apporte des chantiers prêts à démarrer.'}
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#4D5F55]">
              {audience === 'particulier'
                ? 'Cochez les lots souhaités (toiture, habillage et gouttières alu, façade, isolation, pompe à chaleur, menuiserie, sols, murs, plafonds, chauffage, plomberie, électricité). Nous vous rappelons sous 12 heures.'
                : 'Plus besoin de passer vos soirées à chiffrer des devis ou à gérer la prospection et l’administratif. Présentez votre activité pour échanger avec notre cabinet.'}
            </p>

            <dl className="mt-10 divide-y divide-[#DCE3D8] border-t border-b border-[#DCE3D8] text-sm">
              <div className="py-4 flex items-start gap-3.5">
                <Phone
                  className="w-4 h-4 text-[#2A6B4A] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs text-[#4D5F55]">Téléphone direct</dt>
                  <dd className="font-semibold text-[#182C22] tabular-nums mt-0.5">
                    04 73 19 42 80
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Mail
                  className="w-4 h-4 text-[#2A6B4A] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs text-[#4D5F55]">Courriel</dt>
                  <dd className="font-semibold text-[#182C22] mt-0.5">
                    contact@courtage-des-domes.fr
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <MapPin
                  className="w-4 h-4 text-[#2A6B4A] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs text-[#4D5F55]">Cabinet</dt>
                  <dd className="font-medium text-[#182C22] mt-0.5">
                    18 avenue Julien, 63000 Clermont-Ferrand
                  </dd>
                  <dd className="text-xs text-[#4D5F55] mt-1">
                    Du lundi au vendredi, 8 h 30 – 18 h 30 · Samedi matin sur rendez-vous
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DCE3D8] rounded-sm p-4 sm:p-8 lg:p-10">
            <div
              role="tablist"
              aria-label="Choisir votre profil"
              className="grid grid-cols-2 gap-1 p-1 bg-[#EEF2EB] rounded-sm mb-6 sm:mb-7"
            >
              <button
                type="button"
                role="tab"
                aria-selected={audience === 'particulier'}
                onClick={() => handleTabSwitch('particulier')}
                className={`min-h-[44px] py-2.5 px-2 sm:px-3 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 ${
                  audience === 'particulier'
                    ? 'bg-white text-[#182C22] shadow-xs'
                    : 'text-[#4D5F55] hover:text-[#182C22]'
                }`}
              >
                <span className="sm:hidden">Particulier</span>
                <span className="hidden sm:inline">Particulier · Devis</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={audience === 'artisan'}
                onClick={() => handleTabSwitch('artisan')}
                className={`min-h-[44px] py-2.5 px-2 sm:px-3 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 ${
                  audience === 'artisan'
                    ? 'bg-white text-[#182C22] shadow-xs'
                    : 'text-[#4D5F55] hover:text-[#182C22]'
                }`}
              >
                <span className="sm:hidden">Artisan</span>
                <span className="hidden sm:inline">Artisan · Partenariat</span>
              </button>
            </div>

            {lastDossier ? (
              <div>
                <div className="flex items-start gap-3 pb-6 border-b border-[#DCE3D8]">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-[#2A6B4A] text-white shrink-0 mt-0.5">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-normal text-[#182C22]">
                      {lastDossier.audience === 'particulier'
                        ? (FORM_ENDPOINT ? 'Votre demande de devis' : 'Envoyez l’e-mail préparé pour finaliser votre demande')
                        : (FORM_ENDPOINT ? 'Votre demande de partenariat' : 'Envoyez l’e-mail préparé pour finaliser votre demande')}
                    </h3>
                    <p className="mt-1 text-sm text-[#4D5F55]">
                      Référence{' '}
                      <span className="font-semibold text-[#182C22] tabular-nums">
                        {lastDossier.reference}
                      </span>{' '}
                      · Reçue le {lastDossier.submittedAt}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#4D5F55]">Contact</dt>
                    <dd className="font-medium text-[#182C22] mt-0.5">
                      {lastDossier.fullName}
                      {lastDossier.companyName ? ` — ${lastDossier.companyName}` : ''}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4D5F55]">Commune</dt>
                    <dd className="font-medium text-[#182C22] mt-0.5">
                      {lastDossier.city}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#4D5F55]">
                      {lastDossier.audience === 'particulier'
                        ? 'Travaux demandés'
                        : 'Corps de métier exercés'}
                    </dt>
                    <dd className="font-medium text-[#182C22] mt-0.5">
                      {lastDossier.selectedLotsLabels.join(' · ')}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#4D5F55]">Informations</dt>
                    <dd className="font-medium text-[#182C22] mt-0.5">
                      {lastDossier.extraLine}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#4D5F55]">Message</dt>
                    <dd className="text-[#182C22] mt-1 leading-relaxed">
                      {lastDossier.description}
                    </dd>
                  </div>
                </dl>

                <p className="mt-6 pt-5 border-t border-[#DCE3D8] text-xs leading-relaxed text-[#4D5F55]">
                  Confirmation mémorisée dans ce navigateur. Ce site vitrine ne
                  transmet pas encore d’e-mail externe ; vous pouvez nous
                  joindre directement au 04 73 19 42 80.
                </p>

                <button
                  type="button"
                  onClick={handleNewRequest}
                  className="mt-6 inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#182C22] border border-[#DCE3D8] hover:border-[#182C22] rounded-sm transition-colors whitespace-nowrap"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <fieldset>
                  <legend className="text-sm font-medium text-[#182C22] mb-3">
                    {audience === 'particulier'
                      ? 'Travaux souhaités (plusieurs choix possibles)'
                      : 'Votre ou vos corps de métier'}
                  </legend>

                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-[#4D5F55] mb-2">
                        Extérieur et énergie
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {exteriorLots.map((lot, idx) => {
                          const checked = selectedLots.includes(lot.id);
                          const spanFull =
                            exteriorLots.length % 2 === 1 &&
                            idx === exteriorLots.length - 1;
                          return (
                            <label
                              key={lot.id}
                              className={`${spanFull ? 'sm:col-span-2' : ''} min-h-[44px] flex items-center gap-2.5 px-3 py-2.5 text-sm rounded-sm border cursor-pointer transition-colors duration-150 ${
                                checked
                                  ? 'border-[#2A6B4A] bg-[#2A6B4A]/5 text-[#182C22] font-medium'
                                  : 'border-[#DCE3D8] bg-[#F9FAF7] text-[#4D5F55] hover:border-[#182C22]/40 hover:text-[#182C22]'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleLot(lot.id)}
                                className="w-4 h-4 accent-[#2A6B4A] rounded-sm shrink-0"
                              />
                              <span className="truncate">{lot.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-[#4D5F55] mb-2">
                        Rénovation intérieure et réseaux
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {interiorLots.map((lot) => {
                          const checked = selectedLots.includes(lot.id);
                          return (
                            <label
                              key={lot.id}
                              className={`min-h-[44px] flex items-center gap-2 px-3 py-2.5 text-sm rounded-sm border cursor-pointer transition-colors duration-150 ${
                                checked
                                  ? 'border-[#2A6B4A] bg-[#2A6B4A]/5 text-[#182C22] font-medium'
                                  : 'border-[#DCE3D8] bg-[#F9FAF7] text-[#4D5F55] hover:border-[#182C22]/40 hover:text-[#182C22]'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleLot(lot.id)}
                                className="w-4 h-4 accent-[#2A6B4A] rounded-sm shrink-0"
                              />
                              <span className="truncate">{lot.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {errors.lots && (
                    <p className="mt-2 text-xs text-[#9B2C2C] font-medium">
                      {errors.lots}
                    </p>
                  )}
                </fieldset>

                {audience === 'artisan' && (
                  <div>
                    <label
                      htmlFor="quote-company"
                      className="block text-sm font-medium text-[#182C22] mb-1.5"
                    >
                      Nom de l’entreprise
                    </label>
                    <input
                      id="quote-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Ex. SARL Auvergne Confort"
                      aria-invalid={Boolean(errors.companyName)}
                      aria-describedby={errors.companyName ? 'error-company' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9FAF7] border border-[#DCE3D8] rounded-sm text-[#182C22] placeholder:text-[#4D5F55]/60 focus:border-[#2A6B4A]"
                    />
                    {errors.companyName && (
                      <p id="error-company" className="mt-1.5 text-xs text-[#9B2C2C] font-medium">
                        {errors.companyName}
                      </p>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-medium text-[#182C22] mb-1.5"
                    >
                      Nom et prénom
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      autoComplete="name"
                      placeholder={
                        audience === 'particulier'
                          ? 'Ex. Claire Martin'
                          : 'Ex. Stéphane Gauthier'
                      }
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-name' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9FAF7] border border-[#DCE3D8] rounded-sm text-[#182C22] placeholder:text-[#4D5F55]/60 focus:border-[#2A6B4A]"
                    />
                    {errors.fullName && (
                      <p id="error-name" className="mt-1.5 text-xs text-[#9B2C2C] font-medium">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-medium text-[#182C22] mb-1.5"
                    >
                      Téléphone
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      autoComplete="tel"
                      placeholder="06 12 34 56 78"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9FAF7] border border-[#DCE3D8] rounded-sm text-[#182C22] placeholder:text-[#4D5F55]/60 focus:border-[#2A6B4A] tabular-nums"
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-xs text-[#9B2C2C] font-medium">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-sm font-medium text-[#182C22] mb-1.5"
                    >
                      Adresse e-mail
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                      placeholder="nom@exemple.fr"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9FAF7] border border-[#DCE3D8] rounded-sm text-[#182C22] placeholder:text-[#4D5F55]/60 focus:border-[#2A6B4A]"
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs text-[#9B2C2C] font-medium">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-city"
                      className="block text-sm font-medium text-[#182C22] mb-1.5"
                    >
                      {audience === 'particulier'
                        ? 'Commune du chantier'
                        : 'Commune de l’entreprise'}
                    </label>
                    <input
                      id="quote-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Ex. 63200 Riom"
                      aria-invalid={Boolean(errors.city)}
                      aria-describedby={errors.city ? 'error-city' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9FAF7] border border-[#DCE3D8] rounded-sm text-[#182C22] placeholder:text-[#4D5F55]/60 focus:border-[#2A6B4A]"
                    />
                    {errors.city && (
                      <p id="error-city" className="mt-1.5 text-xs text-[#9B2C2C] font-medium">
                        {errors.city}
                      </p>
                    )}
                  </div>
                </div>

                {audience === 'particulier' ? (
                  <div>
                    <label
                      htmlFor="quote-timeline"
                      className="block text-sm font-medium text-[#182C22] mb-1.5"
                    >
                      Horizon souhaité
                    </label>
                    <select
                      id="quote-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9FAF7] border border-[#DCE3D8] rounded-sm text-[#182C22] focus:border-[#2A6B4A]"
                    >
                      <option value="Dès que possible (1 à 2 mois)">
                        Dès que possible (1 à 2 mois)
                      </option>
                      <option value="Sous 3 à 6 mois">Sous 3 à 6 mois</option>
                      <option value="D’ici 6 à 12 mois">D’ici 6 à 12 mois</option>
                      <option value="Étude avant achat immobilier">
                        Étude avant achat immobilier
                      </option>
                    </select>
                  </div>
                ) : (
                  <div>
                    <label
                      htmlFor="quote-dept"
                      className="block text-sm font-medium text-[#182C22] mb-1.5"
                    >
                      Département principal d’intervention
                    </label>
                    <select
                      id="quote-dept"
                      value={departmentScope}
                      onChange={(e) => setDepartmentScope(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9FAF7] border border-[#DCE3D8] rounded-sm text-[#182C22] focus:border-[#2A6B4A]"
                    >
                      {DEPARTMENTS.map((dept) => {
                        const label = `${dept.code} — ${dept.name}`;
                        return (
                          <option key={dept.code} value={label}>
                            {label}
                          </option>
                        );
                      })}
                      <option value="Toute l’Auvergne (63, 03, 15, 43)">
                        Toute l’Auvergne (63, 03, 15, 43)
                      </option>
                    </select>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="quote-description"
                    className="block text-sm font-medium text-[#182C22] mb-1.5"
                  >
                    {audience === 'particulier'
                      ? 'Décrivez votre projet'
                      : 'Votre activité et vos disponibilités'}
                  </label>
                  <textarea
                    id="quote-description"
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={
                      audience === 'particulier'
                        ? 'Type de maison ou appartement, travaux envisagés (toiture, façade, isolation, pompe à chaleur, intérieur), surface approximative...'
                        : 'Labels éventuels (RGE, QualiPAC, Qualibat), taille d’équipe, zones couvertes et types de chantiers recherchés...'
                    }
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'error-desc' : undefined}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F9FAF7] border border-[#DCE3D8] rounded-sm text-[#182C22] placeholder:text-[#4D5F55]/60 focus:border-[#2A6B4A] resize-y"
                  />
                  {errors.description && (
                    <p id="error-desc" className="mt-1.5 text-xs text-[#9B2C2C] font-medium">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#4D5F55] max-w-xs leading-relaxed">
                    {audience === 'particulier'
                      ? 'Échange gratuit et sans engagement pour votre devis.'
                      : 'Premier échange confidentiel pour valider votre zone et vos qualifications.'}
                  </p>
                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#2A6B4A] hover:bg-[#1F5338] rounded-sm transition-colors duration-150 shrink-0"
                  >
                    {audience === 'particulier'
                      ? 'Demander mon devis'
                      : 'Proposer mon entreprise'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

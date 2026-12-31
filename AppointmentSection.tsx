import { FormEvent, useState } from 'react';
import { sendRequest } from '../data/send';

const SLOTS = ['8 h 30 – 10 h', '10 h – 12 h', '14 h – 16 h', '16 h – 18 h 30'];

function nextWorkingDays(count: number) {
  const days: string[] = [];
  const d = new Date();
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) {
      days.push(new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' }).format(d));
    }
  }
  return days;
}

export function AppointmentSection() {
  const [days] = useState(() => nextWorkingDays(6));
  const [day, setDay] = useState('');
  const [slot, setSlot] = useState('');
  const [status, setStatus] = useState<'' | 'sent' | 'mail'>('');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus(await sendRequest('Demande de rendez-vous', { Jour: day, Créneau: slot, ...data }));
  };

  const [callback, setCallback] = useState<'' | 'sent' | 'mail'>('');
  const callMe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCallback(await sendRequest('Demande de rappel', Object.fromEntries(new FormData(e.currentTarget))));
  };

  const choice = (value: string, selected: string, select: (v: string) => void) => (
    <button key={value} type="button" aria-pressed={selected === value} onClick={() => { select(value); setStatus(''); }}
      className={`min-h-[48px] px-4 text-sm font-semibold border ${selected === value ? 'bg-[#D7EBB0] text-[#182C22] border-[#D7EBB0]' : 'border-white/30 text-white hover:bg-white/10'}`}>
      {value}
    </button>
  );

  return (
    <section id="rendez-vous" className="scroll-mt-20 px-2 sm:px-3 py-6">
      <div className="max-w-[1200px] mx-auto rounded-[28px] bg-[#182C22] text-white p-6 sm:p-12 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold">Prenez rendez-vous pour parler de vos travaux</h2>
          <p className="mt-4 text-white/85 max-w-[46ch]">Gratuit pour les particuliers et sans engagement. Choisissez le moment qui vous arrange, nous vous rappelons sous 12 h pour le confirmer.</p>
          <p className="mt-6 text-sm">Vous préférez appeler ? <a className="font-bold underline" href="tel:+33473194280">04 73 19 42 80</a></p>
          <form onSubmit={callMe} className="mt-8 grid gap-3 rounded-3xl bg-white/10 p-5">
            <p className="font-bold text-lg">Ou faites-vous rappeler sous 12 h</p>
            <input name="Prénom" aria-label="Prénom" placeholder="Prénom" autoComplete="given-name" required className="min-h-[48px] rounded-xl bg-white text-[#182C22] px-4" />
            <input name="Téléphone" type="tel" aria-label="Téléphone" placeholder="Téléphone" autoComplete="tel" required className="min-h-[48px] rounded-xl bg-white text-[#182C22] px-4" />
            <button type="submit" className="min-h-[50px] bg-[#D7EBB0] text-[#182C22] font-bold">Rappelez-moi</button>
            <p className="text-xs text-white/75">Vos informations sont envoyées seulement quand vous validez, et servent à vous recontacter.</p>
            <p role="status" className="text-sm font-semibold">
              {callback === 'sent' && 'Demande envoyée. Nous vous rappelons sous 12 h.'}
              {callback === 'mail' && 'Dernière étape : envoyez l’e-mail qui vient d’être préparé.'}
            </p>
          </form>
        </div>
        <form onSubmit={submit} className="space-y-5">
          <fieldset><legend className="mb-2 font-bold">1. Le jour</legend><div className="grid grid-cols-3 gap-2">{days.map((d) => choice(d, day, setDay))}</div></fieldset>
          <fieldset><legend className="mb-2 font-bold">2. Le créneau</legend><div className="grid grid-cols-2 gap-2">{SLOTS.map((s) => choice(s, slot, setSlot))}</div></fieldset>
          {day && slot && (
            <div className="grid gap-3">
              <p className="font-bold">3. Vos coordonnées</p>
              {[['Nom', 'text', 'name'], ['Téléphone', 'tel', 'tel'], ['Commune', 'text', 'address-level2']].map(([label, type, auto]) => (
                <label key={label} className="grid gap-1 text-sm">{label}
                  <input name={label} type={type} autoComplete={auto} required className="min-h-[48px] rounded-xl bg-white text-[#182C22] px-4" />
                </label>
              ))}
              <p className="text-xs text-white/75">Ces informations servent uniquement à vous recontacter.</p>
              <button type="submit" className="min-h-[54px] bg-[#D7EBB0] text-[#182C22] font-bold">Demander ce rendez-vous</button>
            </div>
          )}
          <p role="status" className="text-sm font-semibold">
            {status === 'sent' && 'Demande envoyée. Nous vous appelons sous 12 h pour confirmer.'}
            {status === 'mail' && 'Dernière étape : envoyez l’e-mail qui vient d’être préparé.'}
          </p>
        </form>
      </div>
    </section>
  );
}

import { FileCheck2, Handshake, ShieldCheck, Wallet } from 'lucide-react';

const ITEMS = [
  { icon: ShieldCheck, title: 'Des assurances vérifiées', text: 'Avant toute mise en relation, nous contrôlons les attestations de décennale et de RC Pro à jour.', style: 'sm:col-span-2 bg-[#182C22] text-white' },
  { icon: Wallet, title: 'Gratuit pour les particuliers', text: 'Aucuns frais de courtage pour vous : notre commission est intégrée aux frais commerciaux des artisans retenus.', style: 'bg-[#D7EBB0] text-[#182C22]' },
  { icon: FileCheck2, title: 'Des entreprises contrôlées', text: 'Kbis et qualifications métier sont vérifiés.', style: 'bg-white text-[#182C22] border border-[#DCE3D8]' },
  { icon: Handshake, title: 'Vous gardez la main', text: 'Vous signez directement avec les entreprises sélectionnées.', style: 'sm:col-span-2 bg-[#EEF2EB] text-[#182C22]' },
];

export function TrustSection() {
  return (
    <section aria-labelledby="confiance" className="py-14 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <h2 id="confiance" className="font-display text-3xl sm:text-5xl font-extrabold max-w-[18ch] text-balance">
          Pourquoi vous pouvez nous confier vos travaux
        </h2>
        <ul className="mt-9 grid gap-3 sm:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, text, style }) => (
            <li key={title} className={`rounded-3xl p-7 lg:p-9 ${style}`}>
              <Icon className="w-9 h-9 mb-8" aria-hidden="true" />
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-90 max-w-[48ch]">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

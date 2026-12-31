const ITEMS = [
  { title: 'Des assurances vérifiées', text: 'Avant toute mise en relation, nous contrôlons les attestations de décennale et de RC Pro à jour.' },
  { title: 'Gratuit pour les particuliers', text: 'Aucuns frais de courtage pour vous : notre commission est intégrée aux frais commerciaux des artisans retenus.' },
  { title: 'Des entreprises contrôlées', text: 'Kbis et qualifications métier sont vérifiés.' },
  { title: 'Vous gardez la main', text: 'Vous signez directement avec les entreprises sélectionnées.' },
];

export function TrustSection() {
  return (
    <section aria-labelledby="confiance" className="py-14 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <h2 id="confiance" className="font-display text-3xl sm:text-5xl font-extrabold max-w-[18ch] text-balance">
          Pourquoi vous pouvez nous confier vos travaux
        </h2>
        <dl className="mt-10 border-t border-[#182C22]">
          {ITEMS.map(({ title, text }) => (
            <div key={title} className="grid gap-2 md:grid-cols-[2fr_3fr] md:gap-10 py-6 border-b border-[#DCE3D8]">
              <dt className="font-display text-xl sm:text-2xl font-bold">{title}</dt>
              <dd className="text-base leading-relaxed text-[#4D5F55] max-w-[60ch]">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

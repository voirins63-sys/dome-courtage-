import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/brokerageData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 lg:py-24 border-b border-[#DCE3D8] bg-[#F9FAF7]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] tracking-tight font-normal text-[#182C22] text-balance">
              Questions fréquentes
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#4D5F55]">
              Les réponses claires aux questions que se posent les particuliers
              et les artisans avant de travailler avec un expert en habitat en
              Auvergne.
            </p>
          </div>

          <div className="lg:col-span-8">
            <dl className="divide-y divide-[#DCE3D8] border-t border-b border-[#DCE3D8]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="py-1">
                    <dt>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        onClick={() => toggle(item.id)}
                        className="w-full py-5 flex items-start justify-between gap-6 text-left group"
                      >
                        <div>
                          <span className="block text-xs text-[#4D5F55] font-medium mb-1">
                            {item.audience}
                          </span>
                          <span className="font-display text-lg sm:text-xl font-normal text-[#182C22] group-hover:text-[#2A6B4A] transition-colors leading-snug">
                            {item.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-[#4D5F55] shrink-0 mt-4 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-[#2A6B4A]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </dt>
                    <dd
                      id={`faq-panel-${item.id}`}
                      hidden={!isOpen}
                      className="pb-6 pr-8 text-sm sm:text-[15px] leading-relaxed text-[#4D5F55]"
                    >
                      {item.answer}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

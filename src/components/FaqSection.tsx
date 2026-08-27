import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-[#E4E3E0]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1B4332]/5 text-[#1B4332] font-heading font-semibold text-xs rounded-full border border-[#1B4332]/10">
            <HelpCircle className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#D4AF37]">Tire Suas Dúvidas</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1B4332]">
            Perguntas Frequentes sobre Projetos e Crédito
          </h2>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto rounded-full" />
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className="rounded-2xl border border-[#E4E3E0] bg-[#F5F5F0] overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-heading font-bold text-sm sm:text-base text-[#1B4332] hover:text-[#1B4332] focus:outline-none"
                >
                  <span>{item.q}</span>
                  <div
                    className={`w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 border border-[#E4E3E0] transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#1B4332] text-white' : 'text-gray-500'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 text-sm sm:text-base text-gray-600 leading-relaxed border-t border-[#E4E3E0] pt-4 bg-white">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

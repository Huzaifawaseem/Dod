import React, { useState } from 'react';
import { useContent } from '../context/ContentContext.tsx';
import { ChevronDown } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const { content } = useContent();
  const { faq } = content;
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id || null);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 bg-white text-[#1e2924]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-[#3e6856] font-semibold">
            {faq.kicker}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-normal text-[#172d25] mt-2 mb-4 leading-tight">
            {faq.title}
          </h2>
          <p className="text-base text-[#52665c] font-light leading-relaxed max-w-2xl mx-auto">
            {faq.subtitle}
          </p>
        </div>

        {/* Accordion Items */}
        <div className="space-y-3">
          {faq.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-xl transition-all duration-200 overflow-hidden border ${
                  isOpen
                    ? 'border-[#203a31] bg-[#fafbfb] shadow-sm'
                    : 'border-[#e4eae6] bg-white hover:border-[#ccd7d0]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  className={`w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                    isOpen ? 'bg-[#203a31] text-white' : 'text-[#1c382f]'
                  }`}
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-base sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-white' : 'text-[#52665c]'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="p-5 sm:p-6 text-sm text-[#445b50] leading-relaxed font-light border-t border-[#203a31]/10 bg-white animate-in fade-in duration-200">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

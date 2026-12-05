import React from 'react';
import { useContent } from '../context/ContentContext.tsx';

export const WhyChooseUs: React.FC = () => {
  const { content } = useContent();
  const { whyChooseUs } = content;

  const icons = [
    (
      <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-8 h-8 text-white">
        <path d="M3 13h18M3 17h18M5 13V8a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v5M3 17v3M21 17v3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    (
      <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-8 h-8 text-white">
        <ellipse cx="12" cy="7" rx="6" ry="3" />
        <path d="M5 10c0 1.66 3.13 3 7 3s7-1.34 7-3" />
        <path d="M4 14c0 2 3.58 3.5 8 3.5s8-1.5 8-3.5" />
        <path d="M12 2v2" strokeLinecap="round" />
      </svg>
    ),
    (
      <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-8 h-8 text-white">
        <circle cx="12" cy="6" r="3" />
        <path d="M6 18c0-3.3 2.7-6 6-6s6 2.7 6 6v3H6v-3z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 2v1" strokeLinecap="round" />
      </svg>
    ),
    (
      <svg key="4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-8 h-8 text-white">
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        <rect x="3" y="11" width="18" height="11" rx="3" />
        <path d="M12 15v3" />
      </svg>
    ),
  ];

  return (
    <section className="py-20 bg-[#fafbfa] text-[#1e2924] border-t border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-[#3e6856] font-semibold">
            {whyChooseUs.kicker}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-normal text-[#172d25] mt-2 mb-4 leading-tight">
            {whyChooseUs.title}
          </h2>
          <p className="text-base sm:text-lg text-[#52665c] font-light leading-relaxed">
            {whyChooseUs.subtitle}
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.items.map((feature, idx) => (
            <div
              key={idx}
              className="bg-[#203a31] text-white p-7 rounded-2xl flex flex-col justify-between shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                  {icons[idx % icons.length]}
                </div>
                <h3 className="text-xl font-display font-medium text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-white/80 font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

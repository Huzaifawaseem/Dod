import React from 'react';
import { useContent } from '../context/ContentContext.tsx';

export const HowItWorks: React.FC = () => {
  const { content } = useContent();
  const { howItWorks } = content;

  return (
    <section className="py-20 bg-[#fafbfa] text-[#1e2924] border-t border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-[#3e6856] font-semibold">
            {howItWorks.kicker}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-normal text-[#172d25] mt-2 mb-4 leading-tight">
            {howItWorks.title}
          </h2>
          <p className="text-base sm:text-lg text-[#52665c] font-light leading-relaxed">
            {howItWorks.subtitle}
          </p>
        </div>

        {/* 4 Steps Grid matching video */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {howItWorks.steps.map((step) => (
            <div
              key={step.number}
              className="bg-white p-8 rounded-2xl border border-[#e2eae4] shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              <div>
                <div className="text-4xl font-display font-light text-[#8baea0] mb-6">
                  {step.number}
                </div>
                <h3 className="text-xl font-display font-medium text-[#172d25] mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[#546a5f] font-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { useContent } from '../context/ContentContext.tsx';

interface AboutSectionProps {
  onLearnMore?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onLearnMore }) => {
  const { content } = useContent();
  const { about } = content;

  return (
    <section id="about" className="py-20 bg-white text-[#1f2924]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial text & stats */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-[#3e6856] font-semibold">
              {about.kicker}
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-normal text-[#172d25] leading-tight">
              {about.title}
            </h2>

            <p className="text-base sm:text-lg text-[#4a5f55] leading-relaxed font-light">
              {about.description}
            </p>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {about.stats.map((s, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#f5f8f6] border border-[#e2eae5]">
                  <div className="text-2xl font-display font-semibold text-[#1c382f]">
                    {s.value}
                  </div>
                  <div className="text-xs text-[#526a5e] font-medium mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Image with stat card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-neutral-200">
              <img
                src={about.image || '/images/service_about.jpg'}
                alt="Professional massage therapist caring for guest at Saba Massage Center"
                className="w-full h-[380px] sm:h-[440px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            {/* Overlapping Stat Card as seen in video */}
            <div className="mt-6 sm:mt-0 sm:absolute sm:-bottom-8 sm:-left-8 bg-white p-6 rounded-xl shadow-lg border border-neutral-100 max-w-sm">
              <div className="text-3xl font-display font-bold text-[#1c382f] tracking-tight">
                {about.badgeNumber}
              </div>
              <div className="text-base font-display font-medium text-[#1c382f] mt-1">
                {about.badgeTitle}
              </div>
              <p className="text-xs text-[#5c6e65] mt-2 leading-relaxed font-light">
                {about.badgeDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

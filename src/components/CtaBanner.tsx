import React from 'react';
import { useContent } from '../context/ContentContext.tsx';

interface CtaBannerProps {
  onOpenBooking: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenBooking }) => {
  const { content } = useContent();
  const { cta } = content;

  return (
    <section className="relative py-24 bg-[#142620] text-white overflow-hidden text-center">
      {/* Background with Ambient Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={cta.backgroundImage || '/images/spa_room.jpg'}
          alt="Saba Massage Center DHA Karachi serene treatment suite"
          className="w-full h-full object-cover opacity-35 filter brightness-75"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#142620] via-[#142620]/80 to-[#142620]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <span className="text-xs uppercase tracking-[0.25em] text-[#a4c7b6] font-semibold mb-3">
          {cta.kicker}
        </span>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-normal text-white mb-6 leading-tight">
          {cta.title}
        </h2>

        <p className="text-base sm:text-lg text-white/85 font-light leading-relaxed mb-8 max-w-2xl">
          {cta.subtitle}
        </p>

        <button
          onClick={onOpenBooking}
          className="px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#26493d] hover:bg-[#325c4e] border border-[#487363]/60 rounded-lg shadow-xl shadow-black/20 transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap"
        >
          {cta.buttonText || 'Book Your Massage'}
        </button>
      </div>
    </section>
  );
};

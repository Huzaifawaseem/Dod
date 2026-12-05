import React from 'react';
import { useContent } from '../context/ContentContext.tsx';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onExploreServices }) => {
  const { content } = useContent();
  const { hero, therapists } = content;

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center bg-[#142620] text-white pt-24 pb-16 overflow-hidden">
      {/* Background Image with Ambient Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={hero.backgroundImage || '/images/hero_spa_back.jpg'}
          alt="Saba Massage Center Karachi relaxing spa interior"
          className="w-full h-full object-cover object-center opacity-45 scale-105 filter brightness-90 contrast-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#142620]/80 via-[#142620]/60 to-[#142620]/95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#142620_90%)]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Subtle kicker */}
        <span className="inline-block text-xs uppercase tracking-[0.25em] text-[#a4c7b6] font-medium mb-3">
          {hero.kicker}
        </span>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-normal tracking-tight text-white mb-6 max-w-3xl leading-[1.15] text-balance">
          {hero.title}
        </h1>

        {/* Hero Subtitle */}
        <p className="text-base sm:text-lg text-white/85 max-w-2xl font-light leading-relaxed mb-8">
          {hero.subtitle}
        </p>

        {/* Primary CTA */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-10 w-full sm:w-auto">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white bg-[#26493d] hover:bg-[#325c4e] border border-[#487363]/60 rounded-lg shadow-xl shadow-black/20 transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap"
          >
            {hero.ctaText || 'Book Your Massage'}
          </button>
          <button
            onClick={onExploreServices}
            className="w-full sm:w-auto px-6 py-3.5 text-sm font-medium text-white/90 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            {hero.secondaryCtaText || 'View Our Services'}
          </button>
        </div>

        {/* Social Proof Avatars */}
        <div className="flex flex-col items-center gap-2 mb-6">
          <div className="flex -space-x-2.5">
            {therapists.slice(0, 4).map((t) => (
              <img
                key={t.id}
                src={t.photo}
                alt={t.name}
                className="w-10 h-10 rounded-full border-2 border-[#142620] object-cover shadow-sm"
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
          <p className="text-xs sm:text-sm text-white/80 font-light">
            {hero.socialProofText}
          </p>
        </div>

        {/* Social Media Links */}
        <div className="flex items-center gap-4 text-white/70">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:text-white hover:border-white/50 transition-colors"
            aria-label="Facebook"
          >
            <span className="text-xs font-bold">f</span>
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:text-white hover:border-white/50 transition-colors"
            aria-label="X (Twitter)"
          >
            <span className="text-xs font-bold">𝕏</span>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:text-white hover:border-white/50 transition-colors"
            aria-label="LinkedIn"
          >
            <span className="text-xs font-bold">in</span>
          </a>
        </div>
      </div>
    </section>
  );
};

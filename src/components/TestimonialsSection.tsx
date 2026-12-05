import React, { useState } from 'react';
import { useContent } from '../context/ContentContext.tsx';
import { Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

interface TestimonialsSectionProps {
  onExploreServices?: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onExploreServices }) => {
  const { content } = useContent();
  const { testimonials, therapists } = content;
  const items = testimonials.items;

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const current = items[currentIndex] || items[0];

  if (!current) return null;

  return (
    <section className="py-20 bg-white text-[#1e2924]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#3e6856] font-semibold">
              {testimonials.kicker}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-normal text-[#172d25] mt-2 leading-tight">
              {testimonials.title}
            </h2>
          </div>

          {onExploreServices && (
            <button
              onClick={onExploreServices}
              className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#203a31] hover:bg-[#2b4c40] rounded-lg shadow-sm transition-all duration-200 self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              Explore All Services
            </button>
          )}
        </div>

        {/* Testimonial Feature Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Authentic image from video */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-lg border border-neutral-100">
            <img
              src={testimonials.image || '/images/testimonial_clients.jpg'}
              alt="Relaxed guests enjoying hospitality at Saba Massage Center"
              className="w-full h-[380px] sm:h-[420px] object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>

          {/* Testimonial Speech Card matching the exact video aesthetic */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#435e53] text-white p-8 sm:p-12 rounded-2xl shadow-xl min-h-[380px]">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-1.5 text-xs text-[#b8d4c7] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#a3cbba]" />
                  Verified Guest Feedback
                </div>
                <Quote className="w-12 h-12 text-white/30 rotate-180" />
              </div>

              <p className="text-lg sm:text-xl font-light leading-relaxed mb-8 text-white/95 italic">
                "{current.quote}"
              </p>
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-xl font-display font-medium text-white">
                  {current.author}
                </h4>
                <div className="flex items-center gap-2 text-xs text-[#b8d4c7] mt-0.5">
                  <span>Verified Guest</span>
                  <span>·</span>
                  <span>{current.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Trust banner underneath as seen in video */}
        <div className="mt-14 pt-8 border-t border-neutral-100 flex flex-col items-center text-center">
          <div className="flex -space-x-2.5 mb-3">
            {therapists.slice(0, 4).map((t) => (
              <img
                key={t.id}
                src={t.photo}
                alt={t.name}
                className="w-9 h-9 rounded-full border-2 border-white object-cover shadow-sm"
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
          <p className="text-sm font-medium text-[#2d4d3f]">
            {testimonials.tagline}
          </p>
        </div>
      </div>
    </section>
  );
};

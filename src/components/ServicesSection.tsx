import React, { useState } from 'react';
import { useContent } from '../context/ContentContext.tsx';
import { Clock, Flower, User, ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (service: any) => void;
  onBookService: (service: any) => void;
  onExploreAll?: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onBookService,
  onExploreAll,
}) => {
  const { content } = useContent();
  const services = content.services;
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredServices = activeCategory === 'all'
    ? services
    : services.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="py-20 bg-white text-[#1e2924]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#3e6856] font-semibold">
              OUR SERVICES
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-normal text-[#172d25] mt-2 leading-tight">
              Experience Professional Massage Care in Karachi
            </h2>
          </div>

          {onExploreAll && (
            <button
              onClick={onExploreAll}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#203a31] hover:bg-[#2b4c40] rounded-lg shadow-sm transition-all duration-200 self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              Explore All Services
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'relaxation', label: 'Relaxation' },
            { id: 'therapeutic', label: 'Therapeutic & Deep' },
            { id: 'specialty', label: 'Hot Stone & Special' },
            { id: 'couples', label: 'Couples Massage' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-4 py-2 rounded-lg text-xs font-medium tracking-wide transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-[#203a31] text-white shadow-sm'
                  : 'bg-[#f4f7f5] text-[#52665c] hover:bg-[#e9eee9] hover:text-[#172d25]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#e5ebe7] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image header */}
                <div className="relative h-60 overflow-hidden bg-neutral-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Icon badge as shown in video */}
                  <div className="absolute bottom-3 left-3 w-10 h-10 rounded-lg bg-[#203a31]/90 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white shadow-md">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                      <path d="M12 2v4M8 6h8M9 10h6M7 14h10M6 18h12M12 18v4" strokeLinecap="round" />
                    </svg>
                  </div>

                  <div className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[11px] font-semibold text-[#1c382f] shadow-sm">
                    {service.priceFormatted || `PKR ${service.price.toLocaleString()}`}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-display font-medium text-[#172d25] mb-2 group-hover:text-[#2d5547] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#54685e] font-light leading-relaxed mb-5 line-clamp-2">
                    {service.shortDesc}
                  </p>

                  {/* Service Meta Specs */}
                  <div className="space-y-2.5 text-xs text-[#40544a] pt-3 border-t border-[#edf2ee]">
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-[#203a31] shrink-0" />
                      <span>
                        <strong className="font-medium text-[#1c382f]">Duration:</strong> {service.duration}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Flower className="w-4 h-4 text-[#203a31] shrink-0" />
                      <span>
                        <strong className="font-medium text-[#1c382f]">Type:</strong> {service.type}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <User className="w-4 h-4 text-[#203a31] shrink-0" />
                      <span>
                        <strong className="font-medium text-[#1c382f]">Focus Area:</strong> {service.focusArea}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-serif font-bold text-[#203a31] w-4 text-center">Rs</span>
                      <span>
                        <strong className="font-medium text-[#1c382f]">Price:</strong>{' '}
                        {service.priceFormatted || `PKR ${service.price.toLocaleString()}`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Actions */}
              <div className="p-6 pt-0 flex items-center gap-3">
                <button
                  onClick={() => onSelectService(service)}
                  className="flex-1 py-2.5 px-4 text-xs font-semibold tracking-wider uppercase text-white bg-[#203a31] hover:bg-[#2c4e42] rounded-lg transition-colors cursor-pointer text-center"
                >
                  Learn More
                </button>
                <button
                  onClick={() => onBookService(service)}
                  className="py-2.5 px-4 text-xs font-medium text-[#203a31] hover:bg-[#f2f6f4] border border-[#203a31]/30 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

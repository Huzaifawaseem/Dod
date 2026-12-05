import React from 'react';
import { useContent } from '../context/ContentContext.tsx';
import { Clock, Flower, User, MapPin, Phone, Mail, Check, ArrowRight } from 'lucide-react';

interface ServiceDetailViewProps {
  service: any;
  onNavigateHome: () => void;
  onSelectService: (service: any) => void;
  onBookService: (service: any) => void;
}

export const ServiceDetailView: React.FC<ServiceDetailViewProps> = ({
  service,
  onNavigateHome,
  onSelectService,
  onBookService,
}) => {
  const { content } = useContent();
  const { contact, services } = content;

  // Make sure we get the latest version of this service from context
  const currentService = services.find((s) => s.id === service.id || s.slug === service.slug) || service;
  const otherServices = services.filter((s) => s.id !== currentService.id);

  return (
    <div className="pt-20 pb-20 bg-white text-[#1e2924]">
      {/* Header Banner with Breadcrumbs as shown in video */}
      <div className="relative bg-[#1c382f] text-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden text-center">
        <div className="absolute inset-0 opacity-25">
          <img
            src={currentService.image}
            alt={currentService.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#1c382f]/80" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-display font-medium text-white mb-3">
            {currentService.title}
          </h1>

          {/* Breadcrumb matching video */}
          <div className="flex items-center justify-center gap-2 text-sm text-white/80 font-light">
            <button
              onClick={onNavigateHome}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="text-white/40">»</span>
            <span className="text-white">{currentService.title}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Content (Left 8 cols) */}
          <div className="lg:col-span-8 space-y-10">
            {/* Featured Image */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-neutral-100 h-80 sm:h-[420px]">
              <img
                src={currentService.image}
                alt={currentService.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Title & Overview */}
            <div>
              <h2 className="text-3xl font-display font-medium text-[#172d25] mb-4">
                {currentService.title}
              </h2>
              <p className="text-base text-[#4a5f55] leading-relaxed font-light">
                {currentService.fullDesc}
              </p>
            </div>

            {/* Benefits List matching video */}
            <div>
              <h3 className="text-2xl font-display font-medium text-[#172d25] mb-5">
                Benefits
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {(currentService.benefits || []).map((benefit: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-3 text-sm text-[#354c41]">
                    <div className="w-5 h-5 rounded-full bg-[#eef5f1] text-[#203a31] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* What to Expect */}
            <div>
              <h3 className="text-2xl font-display font-medium text-[#172d25] mb-4">
                What to Expect
              </h3>
              <p className="text-base text-[#4a5f55] leading-relaxed font-light bg-[#fafbfa] p-6 rounded-2xl border border-[#e4ece7]">
                {currentService.whatToExpect}
              </p>
            </div>
          </div>

          {/* Sidebar (Right 4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Service Info Box */}
            <div className="bg-[#203a31] text-white p-6 sm:p-7 rounded-2xl shadow-lg">
              <h3 className="text-xl font-display font-medium text-white mb-6 pb-3 border-b border-white/15">
                Service Info
              </h3>

              <div className="space-y-4 text-sm text-white/90 font-light">
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#8db19f] shrink-0" />
                  <span>
                    <strong className="font-medium text-white">Duration:</strong> {currentService.duration}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Flower className="w-4 h-4 text-[#8db19f] shrink-0" />
                  <span>
                    <strong className="font-medium text-white">Type:</strong> {currentService.type}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-[#8db19f] shrink-0" />
                  <span>
                    <strong className="font-medium text-white">Focus Area:</strong> {currentService.focusArea}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#8db19f] shrink-0" />
                  <span>
                    <strong className="font-medium text-white">Location:</strong> DHA Karachi
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <span className="text-xs font-serif font-bold text-[#8db19f] w-4 text-center">Rs</span>
                  <span className="text-lg font-semibold text-white">
                    Price: {currentService.priceFormatted || `PKR ${currentService.price?.toLocaleString()}`}
                  </span>
                </div>
              </div>

              <button
                onClick={() => onBookService(currentService)}
                className="w-full mt-6 py-3 px-4 text-xs font-semibold uppercase tracking-wider text-[#1c382f] bg-white hover:bg-neutral-100 rounded-lg shadow-md transition-colors cursor-pointer text-center"
              >
                Book This Massage
              </button>
            </div>

            {/* Other Services */}
            <div className="bg-[#203a31] text-white p-6 sm:p-7 rounded-2xl shadow-lg">
              <h3 className="text-xl font-display font-medium text-white mb-4 pb-3 border-b border-white/15">
                Other Services
              </h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                {otherServices.map((other: any) => (
                  <li key={other.id}>
                    <button
                      onClick={() => onSelectService(other)}
                      className="flex items-center justify-between w-full py-1 text-left hover:text-white transition-colors cursor-pointer group"
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8db19f]" />
                        {other.title}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Contact Box matching video */}
            <div className="bg-[#203a31] text-white p-6 sm:p-7 rounded-2xl shadow-lg">
              <h3 className="text-xl font-display font-medium text-white mb-4 pb-3 border-b border-white/15">
                Our Contact
              </h3>
              <div className="space-y-3.5 text-xs text-white/85 font-light">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#8db19f] mt-0.5 shrink-0" />
                  <a href={`tel:${contact.phone}`} className="hover:text-white">
                    {contact.displayPhone}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#8db19f] mt-0.5 shrink-0" />
                  <a href={`mailto:${contact.email}`} className="hover:text-white break-all">
                    {contact.email}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8db19f] mt-0.5 shrink-0" />
                  <span>{contact.address}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

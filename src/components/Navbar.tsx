import React, { useState, useEffect } from 'react';
import { SabaLogo } from './SabaLogo.tsx';
import { Menu, X, Phone, MessageSquare, Clock, MapPin, ShieldCheck, Lock } from 'lucide-react';
import { useContent } from '../context/ContentContext.tsx';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, serviceSlug?: string) => void;
  onOpenBooking: (serviceName?: string) => void;
  onOpenAdminLogin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onOpenBooking,
  onOpenAdminLogin,
}) => {
  const { content, isAdmin } = useContent();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', view: 'home' },
    { label: 'About Us', view: 'about' },
    { label: 'Services', view: 'services' },
    { label: 'Our Team', view: 'team' },
    { label: 'Contact Us', view: 'contact' },
  ];

  const handleLinkClick = (view: string) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-300 ${
          isAdmin ? 'top-8' : 'top-0'
        } ${
          isScrolled
            ? 'bg-[#1c382f]/95 backdrop-blur-md shadow-lg py-3'
            : 'bg-gradient-to-b from-black/70 via-black/40 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-8">
            {/* Zone 1: Single brand wordmark */}
            <button
              onClick={() => handleLinkClick('home')}
              className="text-left cursor-pointer focus:outline-none shrink-0"
              aria-label="Saba Massage Center Karachi Home"
            >
              <SabaLogo variant="light" size="md" />
            </button>

            {/* Zone 2: 4-5 concise single-line nav links */}
            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/90">
              {navLinks.map((link) => (
                <button
                  key={link.view}
                  onClick={() => handleLinkClick(link.view)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors py-1 ${
                    currentView === link.view
                      ? 'text-white border-b-2 border-[#8db19f] font-semibold'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Zone 3: 1 primary action + admin indicator + mobile toggle */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => onOpenBooking()}
                className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#26493d] hover:bg-[#325c4e] border border-[#487363]/50 rounded-lg shadow-sm transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {content.hero.ctaText || 'Book Your Massage'}
              </button>

              {/* Admin key button */}
              <button
                onClick={onOpenAdminLogin}
                className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                title={isAdmin ? 'Admin Dashboard' : 'Admin Login (huzaifa123)'}
                aria-label="Admin Portal"
              >
                <Lock className="w-4 h-4 text-[#8db19f]" />
              </button>

              {/* Mobile hamburger menu button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex flex-col bg-[#162e26] text-white animate-in fade-in duration-200">
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <SabaLogo variant="light" size="sm" />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-medium uppercase tracking-widest text-[#8db19f]">
                Navigation
              </span>
              <nav className="flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <button
                    key={link.view}
                    onClick={() => handleLinkClick(link.view)}
                    className={`text-left text-lg font-serif py-2 border-b border-white/5 transition-colors cursor-pointer ${
                      currentView === link.view
                        ? 'text-white font-semibold pl-2 border-l-2 border-[#8db19f]'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              <div className="pt-4 space-y-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-3.5 px-4 text-center text-xs font-semibold uppercase tracking-wider text-white bg-[#26493d] hover:bg-[#325c4e] rounded-lg shadow-md transition-colors cursor-pointer"
                >
                  {content.hero.ctaText || 'Book Your Massage'}
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAdminLogin();
                  }}
                  className="w-full py-2.5 px-4 text-center text-xs text-white/70 hover:text-white border border-white/15 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Admin Login</span>
                </button>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 space-y-3 text-xs text-white/70">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#8db19f] shrink-0" />
                <span>{content.contact.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#8db19f] shrink-0" />
                <span>{content.contact.workingHours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#8db19f] shrink-0" />
                <a href={`tel:${content.contact.phone}`} className="hover:text-white">
                  {content.contact.displayPhone}
                </a>
              </div>
              <div className="pt-2">
                <a
                  href={content.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-[#25D366] text-white font-medium rounded-lg text-xs hover:bg-[#20ba5a] transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

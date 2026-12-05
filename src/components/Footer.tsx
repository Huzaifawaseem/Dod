import React, { useState } from 'react';
import { SabaLogo } from './SabaLogo.tsx';
import { useContent } from '../context/ContentContext.tsx';
import { Phone, Mail, MapPin, Clock, ArrowRight, Check, Lock, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string, serviceSlug?: string) => void;
  onOpenAdminLogin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdminLogin }) => {
  const { content, isAdmin } = useContent();
  const { contact, services } = content;

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setLoading(true);
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setSubscribed(true);
      setEmail('');
    } catch {
      setSubscribed(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-[#162e26] text-white pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand & Newsletter Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between pb-12 border-b border-white/10 gap-8">
          <div>
            <SabaLogo variant="light" size="lg" />
            <p className="text-sm text-white/70 max-w-sm mt-3 font-light">
              {contact.tagline}
            </p>
          </div>

          <div className="w-full lg:w-auto min-w-[320px] max-w-md">
            <h3 className="text-xl font-display font-medium text-white mb-3">
              Stay Connected With {contact.name.split(' ')[0]} Massage
            </h3>

            {subscribed ? (
              <div className="flex items-center gap-2 p-3 bg-white/10 text-[#a3cbba] rounded-lg text-xs font-medium">
                <Check className="w-4 h-4 text-[#8db19f]" />
                Thank you for subscribing! We'll keep you updated on wellness offers.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Email"
                  required
                  className="w-full py-3 pl-4 pr-12 text-sm bg-white text-[#162e26] rounded-lg placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#8db19f]"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="absolute right-1.5 p-2 bg-[#203a31] text-white rounded-md hover:bg-[#2c4e42] transition-colors cursor-pointer"
                  aria-label="Subscribe to newsletter"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 3 Columns: Quick Links, Services, Contact */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-12 border-b border-white/10 text-sm">
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-medium text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-white/75 font-light">
              <li>
                <button
                  onClick={() => {
                    onNavigate('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('services');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('team');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Our Team
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-display font-medium text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-white/75 font-light">
              {services.map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => {
                      onNavigate('services', service.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details matching video */}
          <div>
            <h4 className="text-lg font-display font-medium text-white mb-4">
              Contact
            </h4>
            <div className="space-y-3.5 text-white/75 font-light">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#8db19f] mt-1 shrink-0" />
                <a href={`tel:${contact.phone}`} className="hover:text-white transition-colors">
                  {contact.phone}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#8db19f] mt-1 shrink-0" />
                <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors break-all">
                  {contact.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8db19f] mt-1 shrink-0" />
                <span>{contact.address}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#8db19f] mt-1 shrink-0" />
                <span>{contact.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright & Admin Portal Access */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>© 2026 {contact.name}. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>

            {/* Admin Login Button in Footer */}
            <button
              onClick={onOpenAdminLogin}
              className="inline-flex items-center gap-1.5 text-[#a4c7b6] hover:text-white transition-colors cursor-pointer border border-white/10 px-2.5 py-1 rounded-md"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{isAdmin ? 'Admin Dashboard (Active)' : 'Admin Login (huzaifa123)'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

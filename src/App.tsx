import React, { useState } from 'react';
import { ContentProvider, useContent } from './context/ContentContext.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Hero } from './components/Hero.tsx';
import { AboutSection } from './components/AboutSection.tsx';
import { WhyChooseUs } from './components/WhyChooseUs.tsx';
import { ServicesSection } from './components/ServicesSection.tsx';
import { TeamSection } from './components/TeamSection.tsx';
import { TestimonialsSection } from './components/TestimonialsSection.tsx';
import { HowItWorks } from './components/HowItWorks.tsx';
import { FaqSection } from './components/FaqSection.tsx';
import { CtaBanner } from './components/CtaBanner.tsx';
import { Footer } from './components/Footer.tsx';
import { BookingModal } from './components/BookingModal.tsx';
import { ServiceDetailView } from './components/ServiceDetailView.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { WhatsAppFloatingWidget } from './components/WhatsAppFloatingWidget.tsx';
import { AiChatWidget } from './components/AiChatWidget.tsx';
import { AdminBar } from './components/AdminBar.tsx';
import { AdminLoginModal } from './components/AdminLoginModal.tsx';
import { AdminDashboard } from './components/AdminDashboard.tsx';

function MainApp() {
  const { content, isAdmin } = useContent();

  const [currentView, setCurrentView] = useState<'home' | 'about' | 'services' | 'team' | 'contact' | 'service-detail'>('home');
  const [selectedService, setSelectedService] = useState<any>(content.services[0]);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>();
  const [bookingTherapistId, setBookingTherapistId] = useState<string | undefined>();

  // Admin Modals state
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);
  const [adminDashboardTab, setAdminDashboardTab] = useState('services');

  const handleOpenBooking = (serviceId?: string, therapistId?: string) => {
    setBookingServiceId(serviceId);
    setBookingTherapistId(therapistId);
    setBookingModalOpen(true);
  };

  const handleSelectService = (service: any) => {
    setSelectedService(service);
    setCurrentView('service-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTherapist = (therapist: any) => {
    handleOpenBooking(undefined, therapist.id);
  };

  const handleNavigate = (view: string, serviceSlug?: string) => {
    if (view === 'services' && serviceSlug) {
      const match = content.services.find((s) => s.slug === serviceSlug);
      if (match) {
        setSelectedService(match);
        setCurrentView('service-detail');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }
    setCurrentView(view as any);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAdminDashboard = (tab = 'services') => {
    setAdminDashboardTab(tab);
    setAdminDashboardOpen(true);
  };

  return (
    <div className={`min-h-screen bg-white text-[#1e2924] flex flex-col font-sans selection:bg-[#203a31] selection:text-white ${isAdmin ? 'pt-8' : ''}`}>
      {/* Sticky Top Admin Bar for Huzaifa */}
      <AdminBar onOpenDashboard={handleOpenAdminDashboard} />

      {/* Navigation Top Bar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
        onOpenAdminLogin={() => {
          if (isAdmin) {
            handleOpenAdminDashboard('services');
          } else {
            setAdminLoginOpen(true);
          }
        }}
      />

      {/* Main Views */}
      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <Hero
              onOpenBooking={() => handleOpenBooking()}
              onExploreServices={() => handleNavigate('services')}
            />
            <AboutSection
              onLearnMore={() => handleNavigate('about')}
            />
            <WhyChooseUs />
            <ServicesSection
              onSelectService={handleSelectService}
              onBookService={(s) => handleOpenBooking(s.id)}
              onExploreAll={() => handleNavigate('services')}
            />
            <TeamSection
              onSelectTherapist={handleSelectTherapist}
            />
            <TestimonialsSection
              onExploreServices={() => handleNavigate('services')}
            />
            <HowItWorks />
            <FaqSection />
            <CtaBanner
              onOpenBooking={() => handleOpenBooking()}
            />
          </>
        )}

        {currentView === 'services' && (
          <div className="pt-20">
            {/* Services Page Header */}
            <div className="bg-[#1c382f] text-white py-14 px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-4xl sm:text-5xl font-display font-medium text-white mb-2">
                Our Services
              </h1>
              <div className="flex items-center justify-center gap-2 text-sm text-white/80 font-light">
                <button
                  onClick={() => handleNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
                <span className="text-white/40">»</span>
                <span className="text-white">Services</span>
              </div>
            </div>

            <ServicesSection
              onSelectService={handleSelectService}
              onBookService={(s) => handleOpenBooking(s.id)}
            />
            <WhyChooseUs />
            <CtaBanner onOpenBooking={() => handleOpenBooking()} />
          </div>
        )}

        {currentView === 'service-detail' && (
          <ServiceDetailView
            service={selectedService}
            onNavigateHome={() => handleNavigate('home')}
            onSelectService={handleSelectService}
            onBookService={(s) => handleOpenBooking(s.id)}
          />
        )}

        {currentView === 'about' && (
          <div className="pt-20">
            {/* About Page Header */}
            <div className="bg-[#1c382f] text-white py-14 px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-4xl sm:text-5xl font-display font-medium text-white mb-2">
                About Us
              </h1>
              <div className="flex items-center justify-center gap-2 text-sm text-white/80 font-light">
                <button
                  onClick={() => handleNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
                <span className="text-white/40">»</span>
                <span className="text-white">About Us</span>
              </div>
            </div>

            <AboutSection />
            <WhyChooseUs />
            <TeamSection onSelectTherapist={handleSelectTherapist} />
            <HowItWorks />
            <CtaBanner onOpenBooking={() => handleOpenBooking()} />
          </div>
        )}

        {currentView === 'team' && (
          <div className="pt-20">
            {/* Team Page Header */}
            <div className="bg-[#1c382f] text-white py-14 px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-4xl sm:text-5xl font-display font-medium text-white mb-2">
                Our Professional Team
              </h1>
              <div className="flex items-center justify-center gap-2 text-sm text-white/80 font-light">
                <button
                  onClick={() => handleNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
                <span className="text-white/40">»</span>
                <span className="text-white">Our Team</span>
              </div>
            </div>

            <TeamSection onSelectTherapist={handleSelectTherapist} />
            <WhyChooseUs />
            <CtaBanner onOpenBooking={() => handleOpenBooking()} />
          </div>
        )}

        {currentView === 'contact' && (
          <ContactSection onNavigateHome={() => handleNavigate('home')} />
        )}
      </main>

      {/* Global Footer with Admin Login Link */}
      <Footer
        onNavigate={handleNavigate}
        onOpenAdminLogin={() => {
          if (isAdmin) {
            handleOpenAdminDashboard('services');
          } else {
            setAdminLoginOpen(true);
          }
        }}
      />

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialServiceId={bookingServiceId}
        initialTherapistId={bookingTherapistId}
      />

      {/* Floating Bottom Left: WhatsApp & Quick Contact */}
      <WhatsAppFloatingWidget
        onContactClick={() => handleNavigate('contact')}
      />

      {/* Floating Bottom Right: Saba Massage, AI Concierge */}
      <AiChatWidget
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Admin Login Modal (Fixed password huzaifa123) */}
      <AdminLoginModal
        isOpen={adminLoginOpen}
        onClose={() => setAdminLoginOpen(false)}
        onSuccess={() => handleOpenAdminDashboard('services')}
      />

      {/* Full Admin CMS Dashboard */}
      <AdminDashboard
        isOpen={adminDashboardOpen}
        onClose={() => setAdminDashboardOpen(false)}
        initialTab={adminDashboardTab}
      />
    </div>
  );
}

export default function App() {
  return (
    <ContentProvider>
      <MainApp />
    </ContentProvider>
  );
}

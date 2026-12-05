import React, { useState, useEffect } from 'react';
import { useContent } from '../context/ContentContext.tsx';
import { SiteContent } from '../data/defaultContent.ts';
import {
  X, Save, RotateCcw, Upload, Trash2, Plus, Image as ImageIcon,
  CheckCircle2, DollarSign, Calendar, MessageSquare, Phone, MapPin,
  Clock, Mail, Layers, Users, HelpCircle, Star, Sparkles
} from 'lucide-react';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  initialTab = 'services',
}) => {
  const { content, updateContent, uploadImage, refreshBookings } = useContent();

  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [draft, setDraft] = useState<SiteContent>(JSON.parse(JSON.stringify(content)));
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saving, setSaving] = useState(false);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [uploadedMedia, setUploadedMedia] = useState<string[]>([]);

  useEffect(() => {
    setDraft(JSON.parse(JSON.stringify(content)));
  }, [content, isOpen]);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  useEffect(() => {
    if (activeTab === 'bookings') {
      setLoadingBookings(true);
      refreshBookings().then((data) => {
        setBookings(data);
        setLoadingBookings(false);
      });
    }
  }, [activeTab]);

  if (!isOpen) return null;

  const handleSave = async () => {
    setSaving(true);
    const success = await updateContent(draft);
    setSaving(false);
    if (success) {
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  // Generic File Upload Handler
  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    onSuccess: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64Data = reader.result as string;
      const uploadedUrl = await uploadImage(base64Data, file.name);
      if (uploadedUrl) {
        onSuccess(uploadedUrl);
        setUploadedMedia((prev) => [uploadedUrl, ...prev]);
      }
    };
    reader.readAsDataURL(file);
  };

  // Service Management helpers
  const handleServiceChange = (index: number, field: string, value: any) => {
    const updated = [...draft.services];
    if (field === 'price') {
      const numVal = parseInt(value, 10) || 0;
      updated[index] = {
        ...updated[index],
        price: numVal,
        priceFormatted: `PKR ${numVal.toLocaleString()}`,
      };
    } else {
      updated[index] = { ...updated[index], [field]: value };
    }
    setDraft({ ...draft, services: updated });
  };

  const handleAddService = () => {
    const newService = {
      id: 'service-' + Date.now(),
      title: 'New Luxury Massage',
      slug: 'new-luxury-massage-' + Date.now(),
      shortDesc: 'A deeply soothing massage experience tailored to your wellness needs.',
      fullDesc: 'Experience exceptional relaxation with customized massage techniques in DHA Karachi.',
      duration: '60 min',
      type: 'Relaxation Massage',
      focusArea: 'Full Body',
      price: 7000,
      priceFormatted: 'PKR 7,000',
      image: '/images/service_about.jpg',
      category: 'relaxation' as const,
      benefits: ['Relieves tension', 'Improves circulation', 'Customized comfort'],
      whatToExpect: 'Arrive at our calm DHA location and relax on our heated massage table.',
    };
    setDraft({ ...draft, services: [...draft.services, newService] });
  };

  const handleDeleteService = (index: number) => {
    if (window.confirm('Delete this service?')) {
      const updated = draft.services.filter((_, idx) => idx !== index);
      setDraft({ ...draft, services: updated });
    }
  };

  // Therapist Management helpers
  const handleTherapistChange = (index: number, field: string, value: any) => {
    const updated = [...draft.therapists];
    updated[index] = { ...updated[index], [field]: value };
    setDraft({ ...draft, therapists: updated });
  };

  const handleAddTherapist = () => {
    const newTherapist = {
      id: 'therapist-' + Date.now(),
      name: 'New Therapist',
      role: 'Massage Therapist',
      specialty: 'Swedish & Relaxation',
      experience: '5+ Years',
      photo: '/images/therapist_dania.jpg',
      bio: 'Dedicated massage specialist trained in holistic relaxation therapies.',
    };
    setDraft({ ...draft, therapists: [...draft.therapists, newTherapist] });
  };

  const handleDeleteTherapist = (index: number) => {
    if (window.confirm('Delete this therapist?')) {
      const updated = draft.therapists.filter((_, idx) => idx !== index);
      setDraft({ ...draft, therapists: updated });
    }
  };

  // FAQ helpers
  const handleFaqChange = (index: number, field: string, value: string) => {
    const updated = [...draft.faq.items];
    updated[index] = { ...updated[index], [field]: value };
    setDraft({ ...draft, faq: { ...draft.faq, items: updated } });
  };

  const handleAddFaq = () => {
    const updated = [
      ...draft.faq.items,
      { id: 'faq-' + Date.now(), question: 'New Question?', answer: 'Helpful answer here.' },
    ];
    setDraft({ ...draft, faq: { ...draft.faq, items: updated } });
  };

  const handleDeleteFaq = (index: number) => {
    const updated = draft.faq.items.filter((_, idx) => idx !== index);
    setDraft({ ...draft, faq: { ...draft.faq, items: updated } });
  };

  // Testimonial helpers
  const handleTestimonialChange = (index: number, field: string, value: any) => {
    const updated = [...draft.testimonials.items];
    updated[index] = { ...updated[index], [field]: value };
    setDraft({ ...draft, testimonials: { ...draft.testimonials, items: updated } });
  };

  const handleAddTestimonial = () => {
    const updated = [
      ...draft.testimonials.items,
      {
        id: 'test-' + Date.now(),
        quote: 'Wonderful massage experience in DHA Karachi!',
        author: 'Guest Name',
        location: 'DHA Karachi',
        verified: true,
      },
    ];
    setDraft({ ...draft, testimonials: { ...draft.testimonials, items: updated } });
  };

  const handleDeleteTestimonial = (index: number) => {
    const updated = draft.testimonials.items.filter((_, idx) => idx !== index);
    setDraft({ ...draft, testimonials: { ...draft.testimonials, items: updated } });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md overflow-hidden animate-in fade-in">
      <div className="w-full h-full max-w-7xl max-h-[96vh] m-2 sm:m-4 bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-neutral-200">
        {/* Top Header Bar */}
        <div className="bg-[#142620] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#2d5547]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              CMS
            </div>
            <div>
              <h2 className="text-lg font-display font-medium text-white">
                Saba Massage Admin Management Console
              </h2>
              <span className="text-[11px] text-emerald-300">
                Logged in as Huzaifa · Edit All Text, Prices, Media &amp; Bookings
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {saveSuccess && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-lg text-xs font-medium animate-in fade-in">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Changes Saved to Live Site!
              </span>
            )}

            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              aria-label="Close dashboard"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="bg-[#1c382f] px-6 flex items-center gap-1 overflow-x-auto border-b border-[#2d5547] text-xs font-medium no-scrollbar">
          {[
            { id: 'services', label: 'Services & Prices', icon: DollarSign },
            { id: 'general', label: 'Contact & General', icon: Phone },
            { id: 'hero_about', label: 'Hero & About', icon: Layers },
            { id: 'therapists', label: 'Therapist Team', icon: Users },
            { id: 'features', label: 'Why Choose Us & Steps', icon: Sparkles },
            { id: 'faq_testimonials', label: 'FAQs & Reviews', icon: HelpCircle },
            { id: 'bookings', label: 'Customer Bookings', icon: Calendar },
            { id: 'media', label: 'Upload Images', icon: ImageIcon },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-3 px-4 transition-colors whitespace-nowrap cursor-pointer border-b-2 ${
                  isActive
                    ? 'border-emerald-400 text-white bg-white/5 font-semibold'
                    : 'border-transparent text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-300' : 'text-white/60'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Body Content Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#f8faf9] text-[#1e2924]">
          {/* TAB 1: SERVICES & PRICES */}
          {activeTab === 'services' && (
            <div className="space-y-6 max-w-5xl mx-auto">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                <div>
                  <h3 className="text-xl font-display font-medium text-[#1c382f]">
                    Massage Services &amp; Pricing Management
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Edit pricing in PKR, session duration, focus areas, descriptions, and upload custom images for each service.
                  </p>
                </div>
                <button
                  onClick={handleAddService}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#203a31] hover:bg-[#2c4e42] text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Service</span>
                </button>
              </div>

              <div className="space-y-6">
                {draft.services.map((service, idx) => (
                  <div
                    key={service.id || idx}
                    className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-neutral-100">
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-[#203a31] text-white text-xs flex items-center justify-center font-bold">
                          {idx + 1}
                        </span>
                        <h4 className="text-lg font-display font-semibold text-[#1c382f]">
                          {service.title}
                        </h4>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                          {service.priceFormatted}
                        </span>
                        <button
                          onClick={() => handleDeleteService(idx)}
                          className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete Service"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-600 mb-1">
                          Service Title
                        </label>
                        <input
                          type="text"
                          value={service.title}
                          onChange={(e) => handleServiceChange(idx, 'title', e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-1 focus:ring-[#203a31]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-emerald-700 mb-1">
                          Price in PKR (e.g. 7000) *
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            value={service.price}
                            onChange={(e) => handleServiceChange(idx, 'price', e.target.value)}
                            className="w-full px-3 py-2 text-sm bg-emerald-50/50 border border-emerald-300 rounded-lg font-semibold text-emerald-900 focus:ring-1 focus:ring-emerald-600"
                          />
                          <span className="absolute right-3 top-2 text-xs font-bold text-emerald-600">PKR</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-600 mb-1">
                          Duration (e.g. 60 – 90 min)
                        </label>
                        <input
                          type="text"
                          value={service.duration}
                          onChange={(e) => handleServiceChange(idx, 'duration', e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-1 focus:ring-[#203a31]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-600 mb-1">
                          Focus Area
                        </label>
                        <input
                          type="text"
                          value={service.focusArea}
                          onChange={(e) => handleServiceChange(idx, 'focusArea', e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-1 focus:ring-[#203a31]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-600 mb-1">
                          Category
                        </label>
                        <select
                          value={service.category}
                          onChange={(e) => handleServiceChange(idx, 'category', e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-1 focus:ring-[#203a31]"
                        >
                          <option value="relaxation">Relaxation</option>
                          <option value="therapeutic">Therapeutic</option>
                          <option value="specialty">Specialty</option>
                          <option value="couples">Couples</option>
                        </select>
                      </div>

                      {/* Image Upload for this service */}
                      <div>
                        <label className="block text-xs font-semibold text-neutral-600 mb-1">
                          Service Photo
                        </label>
                        <div className="flex items-center gap-3">
                          <img
                            src={service.image}
                            alt={service.title}
                            className="w-10 h-10 rounded-lg object-cover border border-neutral-200 shrink-0"
                          />
                          <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded-lg text-xs font-medium cursor-pointer transition-colors">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload Image</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(e, (url) => handleServiceChange(idx, 'image', url))
                              }
                            />
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Short Description
                      </label>
                      <textarea
                        rows={2}
                        value={service.shortDesc}
                        onChange={(e) => handleServiceChange(idx, 'shortDesc', e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-1 focus:ring-[#203a31]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Full Description (for Service Detail View)
                      </label>
                      <textarea
                        rows={3}
                        value={service.fullDesc}
                        onChange={(e) => handleServiceChange(idx, 'fullDesc', e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-1 focus:ring-[#203a31]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        What to Expect (Detailed session info)
                      </label>
                      <textarea
                        rows={2}
                        value={service.whatToExpect}
                        onChange={(e) => handleServiceChange(idx, 'whatToExpect', e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-1 focus:ring-[#203a31]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: GENERAL & CONTACT */}
          {activeTab === 'general' && (
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="pb-4 border-b border-neutral-200">
                <h3 className="text-xl font-display font-medium text-[#1c382f]">
                  Contact &amp; Location Settings
                </h3>
                <p className="text-xs text-neutral-500">
                  Update your contact phone, email, DHA Phase 5 address, and WhatsApp booking number.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 mb-1">
                      Business Name
                    </label>
                    <input
                      type="text"
                      value={draft.contact.name}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, name: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 mb-1">
                      Tagline
                    </label>
                    <input
                      type="text"
                      value={draft.contact.tagline}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, tagline: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 mb-1">
                      Phone Number (International: +92 322 2368393)
                    </label>
                    <input
                      type="text"
                      value={draft.contact.phone}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, phone: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 mb-1">
                      Display Phone (Local: 0322 2368393)
                    </label>
                    <input
                      type="text"
                      value={draft.contact.displayPhone}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, displayPhone: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={draft.contact.email}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, email: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 mb-1">
                      WhatsApp URL Link
                    </label>
                    <input
                      type="text"
                      value={draft.contact.whatsappUrl}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, whatsappUrl: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    DHA Karachi Address
                  </label>
                  <input
                    type="text"
                    value={draft.contact.address}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contact: { ...draft.contact, address: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Operating / Working Hours
                  </label>
                  <input
                    type="text"
                    value={draft.contact.workingHours}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contact: { ...draft.contact, workingHours: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: HERO & ABOUT */}
          {activeTab === 'hero_about' && (
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="pb-4 border-b border-neutral-200">
                <h3 className="text-xl font-display font-medium text-[#1c382f]">
                  Hero Section &amp; About Us Section
                </h3>
                <p className="text-xs text-neutral-500">
                  Edit main headlines, subtexts, and replace hero background or about us imagery.
                </p>
              </div>

              {/* Hero Settings */}
              <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-4">
                <h4 className="text-base font-display font-semibold text-[#1c382f] border-b pb-2">
                  Hero Banner
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 mb-1">
                      Kicker (Location Pill)
                    </label>
                    <input
                      type="text"
                      value={draft.hero.kicker}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          hero: { ...draft.hero, kicker: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 mb-1">
                      Button CTA Label
                    </label>
                    <input
                      type="text"
                      value={draft.hero.ctaText}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          hero: { ...draft.hero, ctaText: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Main Hero Headline
                  </label>
                  <input
                    type="text"
                    value={draft.hero.title}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, title: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Hero Subtitle Description
                  </label>
                  <textarea
                    rows={3}
                    value={draft.hero.subtitle}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, subtitle: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                  />
                </div>

                {/* Hero Background Image Upload */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Hero Background Image
                  </label>
                  <div className="flex items-center gap-4 p-3 bg-neutral-50 rounded-xl border border-neutral-200">
                    <img
                      src={draft.hero.backgroundImage}
                      alt="Hero background"
                      className="w-20 h-14 rounded-lg object-cover border shrink-0"
                    />
                    <div className="flex-1">
                      <p className="text-xs text-neutral-500 mb-2 truncate">
                        Current: {draft.hero.backgroundImage}
                      </p>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#203a31] hover:bg-[#2c4e42] text-white rounded-lg text-xs font-medium cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload New Hero Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e, (url) =>
                              setDraft({
                                ...draft,
                                hero: { ...draft.hero, backgroundImage: url },
                              })
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* About Us Settings */}
              <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-4">
                <h4 className="text-base font-display font-semibold text-[#1c382f] border-b pb-2">
                  About Us Section
                </h4>

                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    About Section Title
                  </label>
                  <input
                    type="text"
                    value={draft.about.title}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        about: { ...draft.about, title: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    About Description Paragraph
                  </label>
                  <textarea
                    rows={3}
                    value={draft.about.description}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        about: { ...draft.about, description: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                  />
                </div>

                {/* About Image Upload */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    About Us Photo
                  </label>
                  <div className="flex items-center gap-4 p-3 bg-neutral-50 rounded-xl border border-neutral-200">
                    <img
                      src={draft.about.image}
                      alt="About section"
                      className="w-20 h-14 rounded-lg object-cover border shrink-0"
                    />
                    <div className="flex-1">
                      <p className="text-xs text-neutral-500 mb-2 truncate">
                        Current: {draft.about.image}
                      </p>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#203a31] hover:bg-[#2c4e42] text-white rounded-lg text-xs font-medium cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload New About Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e, (url) =>
                              setDraft({
                                ...draft,
                                about: { ...draft.about, image: url },
                              })
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 mb-1">
                      Stat Badge Number (e.g. 7+)
                    </label>
                    <input
                      type="text"
                      value={draft.about.badgeNumber}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          about: { ...draft.about, badgeNumber: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 mb-1">
                      Stat Badge Title
                    </label>
                    <input
                      type="text"
                      value={draft.about.badgeTitle}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          about: { ...draft.about, badgeTitle: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: THERAPISTS */}
          {activeTab === 'therapists' && (
            <div className="space-y-6 max-w-5xl mx-auto">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                <div>
                  <h3 className="text-xl font-display font-medium text-[#1c382f]">
                    Therapist Team Profiles
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Add, edit, or upload photos for each certified therapist.
                  </p>
                </div>
                <button
                  onClick={handleAddTherapist}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#203a31] hover:bg-[#2c4e42] text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Therapist</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {draft.therapists.map((therapist, idx) => (
                  <div
                    key={therapist.id || idx}
                    className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm space-y-4"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                      <div className="flex items-center gap-3">
                        <img
                          src={therapist.photo}
                          alt={therapist.name}
                          className="w-12 h-12 rounded-full object-cover border border-neutral-200"
                        />
                        <div>
                          <h4 className="text-base font-display font-semibold text-[#1c382f]">
                            {therapist.name}
                          </h4>
                          <span className="text-[11px] text-neutral-500">{therapist.experience}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteTherapist(idx)}
                        className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg"
                        title="Delete Therapist"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-600 mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={therapist.name}
                          onChange={(e) => handleTherapistChange(idx, 'name', e.target.value)}
                          className="w-full px-3 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-600 mb-1">
                          Experience
                        </label>
                        <input
                          type="text"
                          value={therapist.experience}
                          onChange={(e) => handleTherapistChange(idx, 'experience', e.target.value)}
                          className="w-full px-3 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-600 mb-1">
                          Role Title
                        </label>
                        <input
                          type="text"
                          value={therapist.role}
                          onChange={(e) => handleTherapistChange(idx, 'role', e.target.value)}
                          className="w-full px-3 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-600 mb-1">
                          Specialty
                        </label>
                        <input
                          type="text"
                          value={therapist.specialty}
                          onChange={(e) => handleTherapistChange(idx, 'specialty', e.target.value)}
                          className="w-full px-3 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Therapist Photo
                      </label>
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded-lg text-xs font-medium cursor-pointer transition-colors w-full justify-center">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload New Photo for {therapist.name}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e, (url) => handleTherapistChange(idx, 'photo', url))
                          }
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Bio Description
                      </label>
                      <textarea
                        rows={2}
                        value={therapist.bio}
                        onChange={(e) => handleTherapistChange(idx, 'bio', e.target.value)}
                        className="w-full px-3 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: FEATURES & PROCESS */}
          {activeTab === 'features' && (
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="pb-4 border-b border-neutral-200">
                <h3 className="text-xl font-display font-medium text-[#1c382f]">
                  Why Choose Us &amp; 4-Step Process
                </h3>
              </div>

              {/* Why Choose Us Cards */}
              <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-4">
                <h4 className="text-base font-display font-semibold text-[#1c382f] border-b pb-2">
                  Why Choose Saba Massage Cards (4 items)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {draft.whyChooseUs.items.map((item, idx) => (
                    <div key={idx} className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2">
                      <label className="block text-xs font-semibold text-neutral-600">
                        Card #{idx + 1} Title
                      </label>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => {
                          const updated = [...draft.whyChooseUs.items];
                          updated[idx].title = e.target.value;
                          setDraft({
                            ...draft,
                            whyChooseUs: { ...draft.whyChooseUs, items: updated },
                          });
                        }}
                        className="w-full px-3 py-1.5 text-sm bg-white border border-neutral-200 rounded-lg"
                      />

                      <label className="block text-xs font-semibold text-neutral-600 mt-2">
                        Description
                      </label>
                      <textarea
                        rows={2}
                        value={item.description}
                        onChange={(e) => {
                          const updated = [...draft.whyChooseUs.items];
                          updated[idx].description = e.target.value;
                          setDraft({
                            ...draft,
                            whyChooseUs: { ...draft.whyChooseUs, items: updated },
                          });
                        }}
                        className="w-full px-3 py-1.5 text-xs bg-white border border-neutral-200 rounded-lg"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* How It Works Steps */}
              <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-4">
                <h4 className="text-base font-display font-semibold text-[#1c382f] border-b pb-2">
                  4-Step Relaxation Journey (How It Works)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {draft.howItWorks.steps.map((step, idx) => (
                    <div key={idx} className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2">
                      <span className="text-xs font-bold text-emerald-800">Step {step.number}</span>
                      <input
                        type="text"
                        value={step.title}
                        onChange={(e) => {
                          const updated = [...draft.howItWorks.steps];
                          updated[idx].title = e.target.value;
                          setDraft({
                            ...draft,
                            howItWorks: { ...draft.howItWorks, steps: updated },
                          });
                        }}
                        className="w-full px-3 py-1.5 text-sm bg-white border border-neutral-200 rounded-lg font-medium"
                      />
                      <textarea
                        rows={2}
                        value={step.description}
                        onChange={(e) => {
                          const updated = [...draft.howItWorks.steps];
                          updated[idx].description = e.target.value;
                          setDraft({
                            ...draft,
                            howItWorks: { ...draft.howItWorks, steps: updated },
                          });
                        }}
                        className="w-full px-3 py-1.5 text-xs bg-white border border-neutral-200 rounded-lg"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: FAQS & TESTIMONIALS */}
          {activeTab === 'faq_testimonials' && (
            <div className="space-y-6 max-w-4xl mx-auto">
              {/* FAQ Management */}
              <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b">
                  <h4 className="text-base font-display font-semibold text-[#1c382f]">
                    Frequently Asked Questions (FAQ)
                  </h4>
                  <button
                    onClick={handleAddFaq}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#203a31] text-white rounded-lg text-xs font-semibold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Question</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {draft.faq.items.map((item, idx) => (
                    <div key={item.id || idx} className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <input
                          type="text"
                          value={item.question}
                          onChange={(e) => handleFaqChange(idx, 'question', e.target.value)}
                          className="flex-1 px-3 py-1.5 text-sm font-medium bg-white border rounded-lg"
                        />
                        <button
                          onClick={() => handleDeleteFaq(idx)}
                          className="p-1 text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={item.answer}
                        onChange={(e) => handleFaqChange(idx, 'answer', e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-white border rounded-lg"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonials */}
              <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b">
                  <h4 className="text-base font-display font-semibold text-[#1c382f]">
                    Guest Testimonials &amp; Reviews
                  </h4>
                  <button
                    onClick={handleAddTestimonial}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#203a31] text-white rounded-lg text-xs font-semibold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Review</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {draft.testimonials.items.map((item, idx) => (
                    <div key={item.id || idx} className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex gap-3 flex-1">
                          <input
                            type="text"
                            placeholder="Author Name"
                            value={item.author}
                            onChange={(e) => handleTestimonialChange(idx, 'author', e.target.value)}
                            className="w-1/2 px-3 py-1.5 text-sm font-medium bg-white border rounded-lg"
                          />
                          <input
                            type="text"
                            placeholder="Location (e.g. DHA Karachi)"
                            value={item.location}
                            onChange={(e) => handleTestimonialChange(idx, 'location', e.target.value)}
                            className="w-1/2 px-3 py-1.5 text-xs bg-white border rounded-lg"
                          />
                        </div>
                        <button
                          onClick={() => handleDeleteTestimonial(idx)}
                          className="p-1 text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={item.quote}
                        onChange={(e) => handleTestimonialChange(idx, 'quote', e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-white border rounded-lg"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: CUSTOMER BOOKINGS */}
          {activeTab === 'bookings' && (
            <div className="space-y-6 max-w-5xl mx-auto">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                <div>
                  <h3 className="text-xl font-display font-medium text-[#1c382f]">
                    Customer Appointment Requests ({bookings.length})
                  </h3>
                  <p className="text-xs text-neutral-500">
                    All online reservations received from customers in DHA Karachi.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setLoadingBookings(true);
                    refreshBookings().then((b) => {
                      setBookings(b);
                      setLoadingBookings(false);
                    });
                  }}
                  className="px-3 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-xs font-medium rounded-lg text-neutral-700 cursor-pointer"
                >
                  Refresh List
                </button>
              </div>

              {loadingBookings ? (
                <div className="p-8 text-center text-xs text-neutral-500">Loading bookings...</div>
              ) : bookings.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-2xl border border-neutral-200 space-y-2">
                  <Calendar className="w-12 h-12 text-neutral-300 mx-auto" />
                  <h4 className="text-base font-medium text-neutral-700">No Bookings Yet</h4>
                  <p className="text-xs text-neutral-500">
                    When guests book through the website, their appointment details and contact info will appear here.
                  </p>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#fafbfa] text-neutral-500 border-b uppercase tracking-wider text-[10px]">
                        <tr>
                          <th className="p-3.5">ID / Date</th>
                          <th className="p-3.5">Customer</th>
                          <th className="p-3.5">Phone</th>
                          <th className="p-3.5">Service</th>
                          <th className="p-3.5">Therapist</th>
                          <th className="p-3.5">Slot</th>
                          <th className="p-3.5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100">
                        {bookings.map((b) => (
                          <tr key={b.id} className="hover:bg-neutral-50">
                            <td className="p-3.5">
                              <span className="font-semibold text-[#1c382f] block">{b.id}</span>
                              <span className="text-[10px] text-neutral-400">
                                {new Date(b.createdAt).toLocaleDateString()}
                              </span>
                            </td>
                            <td className="p-3.5 font-medium text-neutral-800">
                              {b.name}
                              {b.email && <span className="block text-[10px] text-neutral-400">{b.email}</span>}
                            </td>
                            <td className="p-3.5 font-semibold text-emerald-800">{b.phone}</td>
                            <td className="p-3.5">{b.service}</td>
                            <td className="p-3.5 text-neutral-600">{b.therapist || 'Any'}</td>
                            <td className="p-3.5 whitespace-nowrap">
                              <span className="font-medium text-neutral-800">{b.date}</span>
                              <span className="block text-[10px] text-neutral-500">{b.time}</span>
                            </td>
                            <td className="p-3.5 text-right">
                              <a
                                href={`https://wa.me/${b.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                                  `Hello ${b.name}, this is Saba Massage Center DHA Karachi regarding your appointment #${b.id} for ${b.service}.`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#25D366] text-white rounded-lg text-[11px] font-medium hover:bg-[#20ba5a]"
                              >
                                <MessageSquare className="w-3 h-3" />
                                <span>WhatsApp</span>
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 8: MEDIA & IMAGE UPLOAD */}
          {activeTab === 'media' && (
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="pb-4 border-b border-neutral-200">
                <h3 className="text-xl font-display font-medium text-[#1c382f]">
                  Media &amp; Image Uploader
                </h3>
                <p className="text-xs text-neutral-500">
                  Upload photos from your computer or phone. They will be stored directly on the website for instant display.
                </p>
              </div>

              {/* Upload Drop Zone */}
              <div className="bg-white p-8 rounded-2xl border-2 border-dashed border-[#8db19f] text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#f2f7f4] text-[#203a31] flex items-center justify-center mx-auto">
                  <Upload className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-[#1c382f]">
                    Upload Photos to Saba Massage Center
                  </h4>
                  <p className="text-xs text-neutral-500 mt-1">
                    Supports JPG, PNG, WEBP. Upload high-res images for Hero, Services, or Therapists.
                  </p>
                </div>

                <label className="inline-flex items-center gap-2 px-6 py-3 bg-[#203a31] hover:bg-[#2c4e42] text-white rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer shadow-md transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>Choose Image File</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileUpload(e, (url) => {
                        alert(`Image uploaded successfully! Path: ${url}`);
                      })
                    }
                  />
                </label>
              </div>

              {/* Uploaded Gallery */}
              {uploadedMedia.length > 0 && (
                <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-4">
                  <h4 className="text-sm font-semibold text-[#1c382f]">
                    Recently Uploaded Media in this session
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {uploadedMedia.map((url, i) => (
                      <div key={i} className="group relative rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50">
                        <img src={url} alt="Uploaded" className="w-full h-28 object-cover" />
                        <div className="p-2 text-[10px] text-neutral-600 truncate bg-white">
                          {url}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Save Bar */}
        <div className="bg-white px-6 py-4 border-t border-neutral-200 flex items-center justify-between">
          <div className="text-xs text-neutral-500">
            {saveSuccess ? (
              <span className="text-emerald-700 font-medium">✓ All updates are live!</span>
            ) : (
              <span>Remember to click "Save All Changes" when done.</span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="py-2.5 px-4 text-xs font-medium text-neutral-600 hover:text-neutral-900 border rounded-lg cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-[#203a31] hover:bg-[#2b4d41] text-white rounded-lg text-xs font-semibold uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

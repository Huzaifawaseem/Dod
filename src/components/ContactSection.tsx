import React, { useState } from 'react';
import { useContent } from '../context/ContentContext.tsx';
import { Phone, Mail, MapPin, Clock, CheckCircle2, MessageSquare } from 'lucide-react';

interface ContactSectionProps {
  onNavigateHome: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavigateHome }) => {
  const { content, saveBooking } = useContent();
  const { contact, services } = content;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [service, setService] = useState(services[0]?.title || 'Full Body Massage');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !date) return;

    setLoading(true);
    const fallbackId = 'SMC-' + Math.floor(100000 + Math.random() * 900000);
    const cleanPhone = (contact.phone || '+92 322 2368393').replace(/[^0-9]/g, '');
    const fallbackWhatsappUrl = `https://wa.me/${cleanPhone || '923222368393'}?text=${encodeURIComponent(
      `Hi ${contact.name}, I would like to book ${service} on ${date} for ${name} (${phone}). Booking ID: ${fallbackId}`
    )}`;

    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          service,
          date,
          message,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        if (data.success) {
          saveBooking(
            data.booking || {
              id: data.bookingId,
              name,
              phone,
              email,
              service,
              date,
              message,
              status: 'Pending',
              createdAt: new Date().toISOString(),
            }
          );
          setSuccessData(data);
          return;
        }
      }
    } catch {
      // Pure Vite client fallback below
    } finally {
      setLoading(false);
    }

    const localBooking = {
      id: fallbackId,
      name,
      phone,
      email,
      service,
      date,
      message,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    saveBooking(localBooking);
    setSuccessData({
      success: true,
      bookingId: fallbackId,
      whatsappUrl: fallbackWhatsappUrl,
    });
  };

  return (
    <div className="pt-20 pb-20 bg-white text-[#1e2924]">
      {/* Header Banner matching video */}
      <div className="relative bg-[#1c382f] text-white py-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-display font-medium text-white mb-3">
            Contact Us
          </h1>
          <div className="flex items-center justify-center gap-2 text-sm text-white/80 font-light">
            <button
              onClick={onNavigateHome}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="text-white/40">»</span>
            <span className="text-white">Contact Us</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-[#3e6856] font-semibold">
            CONTACT US
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-normal text-[#172d25] mt-2 mb-3">
            Get In Touch With Us
          </h2>
          <p className="text-sm sm:text-base text-[#52665c] font-light leading-relaxed">
            Have questions about our massage services or want to book an appointment? Get in touch with {contact.name} and our team will be happy to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Info Cards (Left 5 cols) matching video */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-2xl font-display font-medium text-[#172d25] mb-6">
              Contact Info
            </h3>

            {/* Phone */}
            <div className="p-5 rounded-2xl border border-[#e2eae4] bg-[#fafbfa] flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#203a31] text-white flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">
                  Phone
                </span>
                <a
                  href={`tel:${contact.phone}`}
                  className="text-base font-semibold text-[#1c382f] hover:text-[#2d5547] transition-colors"
                >
                  {contact.displayPhone}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="p-5 rounded-2xl border border-[#e2eae4] bg-[#fafbfa] flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#203a31] text-white flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="overflow-hidden">
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">
                  Email
                </span>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sm sm:text-base font-semibold text-[#1c382f] hover:text-[#2d5547] transition-colors truncate block"
                >
                  {contact.email}
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="p-5 rounded-2xl border border-[#e2eae4] bg-[#fafbfa] flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#203a31] text-white flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">
                  Address
                </span>
                <span className="text-sm font-semibold text-[#1c382f]">
                  {contact.address}
                </span>
              </div>
            </div>

            {/* Working Hours */}
            <div className="p-5 rounded-2xl border border-[#e2eae4] bg-[#fafbfa] flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#203a31] text-white flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">
                  Working Hours
                </span>
                <span className="text-sm font-semibold text-[#1c382f]">
                  {contact.workingHours}
                </span>
              </div>
            </div>
          </div>

          {/* Appointment Form (Right 7 cols) matching video layout */}
          <div className="lg:col-span-7 bg-[#fafbfa] p-8 sm:p-10 rounded-3xl border border-[#e2eae4] shadow-sm">
            {successData ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-14 h-14 text-[#203a31] mx-auto" />
                <h4 className="text-2xl font-display font-medium text-[#1c382f]">
                  Thank You, {name}!
                </h4>
                <p className="text-sm text-[#52665c] font-light max-w-md mx-auto">
                  Your appointment booking for <strong>{service}</strong> on <strong>{date}</strong> has been registered with ID <strong>#{successData.bookingId}</strong>.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={successData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-3 px-6 bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider rounded-lg shadow-md hover:bg-[#20ba5a] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Confirm on WhatsApp
                  </a>
                  <button
                    onClick={() => {
                      setSuccessData(null);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="py-3 px-6 text-xs font-semibold uppercase tracking-wider text-[#1c382f] bg-white border border-[#ccd8d1] rounded-lg hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    Book Another Service
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
                    NAME
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-[#d6e0da] rounded-xl text-[#1c382f] placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#203a31]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
                    PHONE
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Enter Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-[#d6e0da] rounded-xl text-[#1c382f] placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#203a31]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-[#d6e0da] rounded-xl text-[#1c382f] placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#203a31]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
                    DATE
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-[#d6e0da] rounded-xl text-[#1c382f] focus:outline-none focus:ring-2 focus:ring-[#203a31]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
                    SERVICES
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-[#d6e0da] rounded-xl text-[#1c382f] focus:outline-none focus:ring-2 focus:ring-[#203a31]"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title} ({s.priceFormatted || `PKR ${s.price?.toLocaleString()}`})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
                    MESSAGE
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Write Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-[#d6e0da] rounded-xl text-[#1c382f] placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#203a31]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 text-xs font-semibold uppercase tracking-wider text-white bg-[#203a31] hover:bg-[#2c4e42] rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  {loading ? 'Submitting Appointment...' : 'Book Appointment'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

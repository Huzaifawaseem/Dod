import React, { useState, useEffect } from 'react';
import { useContent } from '../context/ContentContext.tsx';
import { X, Calendar, Clock, User, CheckCircle2, MessageSquare, Phone, ShieldCheck } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
  initialTherapistId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialServiceId,
  initialTherapistId,
}) => {
  const { content, saveBooking } = useContent();
  const { services, therapists, contact } = content;

  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || services[0]?.id || ''
  );
  const [selectedTherapistId, setSelectedTherapistId] = useState<string>(
    initialTherapistId || 'any'
  );
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('14:00');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [bookingSuccess, setBookingSuccess] = useState<any>(null);

  useEffect(() => {
    if (initialServiceId) {
      setSelectedServiceId(initialServiceId);
    } else if (services.length > 0 && !selectedServiceId) {
      setSelectedServiceId(services[0].id);
    }
  }, [initialServiceId, services]);

  useEffect(() => {
    if (initialTherapistId) {
      setSelectedTherapistId(initialTherapistId);
    }
  }, [initialTherapistId]);

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    setSelectedDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  if (!isOpen) return null;

  const currentService = services.find((s) => s.id === selectedServiceId) || services[0];
  const currentTherapist = therapists.find((t) => t.id === selectedTherapistId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !selectedDate || !currentService) return;

    setLoading(true);
    const therapistName = currentTherapist ? currentTherapist.name : 'Any Available Specialist';
    const fallbackId = 'SMC-' + Math.floor(100000 + Math.random() * 900000);
    const cleanPhone = (contact.phone || '+92 322 2368393').replace(/[^0-9]/g, '');
    const whatsAppText = encodeURIComponent(
      `Hello ${contact.name}! I booked an appointment via your website:\n` +
      `• Booking ID: ${fallbackId}\n` +
      `• Name: ${name}\n` +
      `• Service: ${currentService.title}\n` +
      `• Therapist: ${therapistName}\n` +
      `• Date & Time: ${selectedDate} at ${selectedTime}\n` +
      `• Phone: ${phone}\n` +
      (message ? `• Note: ${message}\n` : '') +
      `Please confirm my slot. Thank you!`
    );
    const fallbackWhatsappUrl = `https://wa.me/${cleanPhone || '923222368393'}?text=${whatsAppText}`;

    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          service: currentService.title,
          therapist: therapistName,
          date: selectedDate,
          time: selectedTime,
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
              service: currentService.title,
              therapist: therapistName,
              date: selectedDate,
              time: selectedTime,
              message,
              status: 'Pending',
              createdAt: new Date().toISOString(),
            }
          );
          setBookingSuccess(data);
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
      service: currentService.title,
      therapist: therapistName,
      date: selectedDate,
      time: selectedTime,
      message,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    saveBooking(localBooking);
    setBookingSuccess({
      success: true,
      bookingId: fallbackId,
      booking: localBooking,
      whatsappUrl: fallbackWhatsappUrl,
    });
  };

  const timeSlots = [
    '12:00 PM',
    '01:30 PM',
    '03:00 PM',
    '04:30 PM',
    '06:00 PM',
    '07:30 PM',
    '09:00 PM',
    '10:00 PM',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-xl w-full my-8 overflow-hidden shadow-2xl border border-neutral-100 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-[#1c382f] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#8db19f]">
              {contact.name} · DHA Karachi
            </span>
            <h3 className="text-xl font-display font-medium text-white">
              {bookingSuccess ? 'Booking Confirmed' : 'Book Your Massage Appointment'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {bookingSuccess ? (
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#eef7f2] text-[#203a31] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 text-[#203a31]" />
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#3e6856]">
                  Appointment Request Received
                </span>
                <h4 className="text-2xl font-display font-semibold text-[#172d25] mt-1">
                  Reference #{bookingSuccess.bookingId}
                </h4>
                <p className="text-sm text-[#52665c] font-light mt-2 max-w-md mx-auto">
                  Thank you, <strong className="font-semibold text-[#1c382f]">{name}</strong>. We have registered your reservation for <strong className="font-semibold text-[#1c382f]">{currentService?.title}</strong> on <strong className="font-semibold text-[#1c382f]">{selectedDate}</strong> at <strong className="font-semibold text-[#1c382f]">{selectedTime}</strong>.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-[#fafbfa] p-4 rounded-xl border border-[#e2eae4] text-left text-xs space-y-2 max-w-md mx-auto">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Service:</span>
                  <span className="font-medium text-[#1c382f]">{currentService?.title} ({currentService?.duration})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Therapist:</span>
                  <span className="font-medium text-[#1c382f]">{currentTherapist?.name || 'Any Available Specialist'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Location:</span>
                  <span className="font-medium text-[#1c382f]">{contact.address}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#e2eae4] font-semibold text-sm text-[#1c382f]">
                  <span>Total Due at Spa:</span>
                  <span>{currentService?.priceFormatted || `PKR ${currentService?.price?.toLocaleString()}`}</span>
                </div>
              </div>

              {/* WhatsApp Confirm Button */}
              <div className="pt-2 space-y-3 max-w-md mx-auto">
                <a
                  href={bookingSuccess.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#25D366] hover:bg-[#20ba5a] text-white font-medium rounded-lg text-sm shadow-md transition-colors"
                >
                  <MessageSquare className="w-5 h-5" />
                  Instant WhatsApp Confirmation
                </a>
                <button
                  onClick={onClose}
                  className="w-full py-2.5 px-4 text-xs font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  Done &amp; Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Service Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
                  Select Massage Service
                </label>
                <select
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#fafbfa] border border-[#d6e0da] rounded-lg text-[#1c382f] focus:outline-none focus:ring-2 focus:ring-[#203a31]"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} — {s.duration} ({s.priceFormatted || `PKR ${s.price?.toLocaleString()}`})
                    </option>
                  ))}
                </select>
              </div>

              {/* Therapist Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
                  Preferred Therapist
                </label>
                <select
                  value={selectedTherapistId}
                  onChange={(e) => setSelectedTherapistId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#fafbfa] border border-[#d6e0da] rounded-lg text-[#1c382f] focus:outline-none focus:ring-2 focus:ring-[#203a31]"
                >
                  <option value="any">Any Available Professional Therapist</option>
                  {therapists.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.specialty})
                    </option>
                  ))}
                </select>
              </div>

              {/* Date & Time Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
                    Appointment Date
                  </label>
                  <input
                    type="date"
                    required
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#fafbfa] border border-[#d6e0da] rounded-lg text-[#1c382f] focus:outline-none focus:ring-2 focus:ring-[#203a31]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
                    Preferred Time Slot
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#fafbfa] border border-[#d6e0da] rounded-lg text-[#1c382f] focus:outline-none focus:ring-2 focus:ring-[#203a31]"
                  >
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Client Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#fafbfa] border border-[#d6e0da] rounded-lg text-[#1c382f] placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#203a31]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="0322 xxxxxxx"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#fafbfa] border border-[#d6e0da] rounded-lg text-[#1c382f] placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#203a31]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#fafbfa] border border-[#d6e0da] rounded-lg text-[#1c382f] placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#203a31]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
                  Special Notes or Health Focus
                </label>
                <textarea
                  rows={2}
                  placeholder="Any particular areas of muscle tension or pressure preferences?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#fafbfa] border border-[#d6e0da] rounded-lg text-[#1c382f] placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#203a31]"
                />
              </div>

              {/* Price Callout */}
              <div className="flex items-center justify-between p-3.5 bg-[#f5f8f6] rounded-xl border border-[#dfe8e2]">
                <div className="flex items-center gap-2 text-xs text-[#325a4b]">
                  <ShieldCheck className="w-4 h-4 text-[#203a31]" />
                  <span>No prepayment required. Pay upon arrival.</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-neutral-500 block">Total:</span>
                  <span className="text-base font-semibold text-[#1c382f]">
                    {currentService?.priceFormatted || `PKR ${currentService?.price?.toLocaleString()}`}
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 text-xs font-semibold uppercase tracking-wider text-white bg-[#203a31] hover:bg-[#2c4e42] rounded-lg shadow-md transition-all active:scale-[0.99] cursor-pointer"
              >
                {loading ? 'Confirming Appointment...' : 'Confirm Appointment Reservation'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

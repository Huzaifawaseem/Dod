import React, { useState } from 'react';
import { MessageSquare, Phone, X } from 'lucide-react';
import { useContent } from '../context/ContentContext.tsx';

interface WhatsAppFloatingWidgetProps {
  onContactClick: () => void;
}

export const WhatsAppFloatingWidget: React.FC<WhatsAppFloatingWidgetProps> = ({
  onContactClick,
}) => {
  const { content } = useContent();
  const { contact } = content;
  const [showQuickCard, setShowQuickCard] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center gap-2">
      {/* WhatsApp Action Button with pulse ring */}
      <div className="relative">
        <a
          href={contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:bg-[#20ba5a] hover:scale-105 transition-all duration-200 cursor-pointer"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 fill-current" />
        </a>
      </div>

      {/* "Contact Us" Pill Button as shown in the video */}
      <button
        type="button"
        onClick={() => setShowQuickCard(!showQuickCard)}
        className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 bg-white text-[#1c382f] text-xs font-semibold rounded-full shadow-lg border border-neutral-200 hover:bg-neutral-50 transition-colors cursor-pointer"
      >
        <span>Contact Us</span>
      </button>

      {/* Quick Contact Card Popup */}
      {showQuickCard && (
        <div className="absolute bottom-16 left-0 w-72 bg-white rounded-2xl p-5 shadow-2xl border border-neutral-200 text-[#1e2924] animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-100 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#325a4b]">
              Quick Connect
            </span>
            <button
              onClick={() => setShowQuickCard(false)}
              className="p-1 text-neutral-400 hover:text-neutral-700 rounded cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3 text-xs">
            <a
              href={`tel:${contact.phone}`}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-[#fafbfa] hover:bg-[#f2f6f4] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#203a31]" />
              <div>
                <span className="font-semibold block text-[#1c382f]">Call Direct</span>
                <span className="text-neutral-500">{contact.displayPhone}</span>
              </div>
            </a>

            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2.5 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              <div>
                <span className="font-semibold block text-[#1c382f]">WhatsApp Chat</span>
                <span className="text-[#25D366] font-medium">Instant Response</span>
              </div>
            </a>

            <button
              onClick={() => {
                setShowQuickCard(false);
                onContactClick();
              }}
              className="w-full py-2 px-3 text-center text-xs font-semibold text-[#1c382f] bg-[#eef5f1] hover:bg-[#e2ece6] rounded-lg transition-colors cursor-pointer"
            >
              Open Contact Form &amp; Location
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

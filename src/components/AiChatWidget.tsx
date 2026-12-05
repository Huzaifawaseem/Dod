import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, Sparkles, MessageSquare } from 'lucide-react';
import { SabaLogo } from './SabaLogo.tsx';

import { useContent } from '../context/ContentContext.tsx';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

interface AiChatWidgetProps {
  onOpenBooking: () => void;
}

export const AiChatWidget: React.FC<AiChatWidgetProps> = ({ onOpenBooking }) => {
  const { content } = useContent();
  const [isOpen, setIsOpen] = useState(false);
  const [showBalloon, setShowBalloon] = useState(true);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: 'Welcome! How can I help?',
      time: 'Just now',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const buildLocalReply = (text: string) => {
    const lower = text.toLowerCase();
    const { contact, services, therapists } = content;

    if (lower.includes('price') || lower.includes('cost') || lower.includes('rate') || lower.includes('pkr') || lower.includes('service')) {
      const list = services.map((s) => `${s.title} (${s.priceFormatted || `PKR ${s.price.toLocaleString()}`})`).join(', ');
      return `Our current massage treatments & rates: ${list}. Would you like to book an appointment?`;
    }
    if (lower.includes('where') || lower.includes('location') || lower.includes('address') || lower.includes('dha')) {
      return `We are located at ${contact.address}. Operating hours: ${contact.workingHours}.`;
    }
    if (lower.includes('hour') || lower.includes('time') || lower.includes('open')) {
      return `We are open ${contact.workingHours}. Call or WhatsApp us at ${contact.displayPhone}.`;
    }
    if (lower.includes('couple') || lower.includes('couples')) {
      const coupleSvc = services.find((s) => s.id === 'couples' || s.title.toLowerCase().includes('couple'));
      return coupleSvc
        ? `Our ${coupleSvc.title} is ${coupleSvc.priceFormatted} for ${coupleSvc.duration} in a calm private suite with two therapists.`
        : `We offer Couples Massage in a private suite! Contact us on WhatsApp at ${contact.displayPhone} to reserve.`;
    }
    if (lower.includes('therapist') || lower.includes('team') || lower.includes('staff')) {
      const names = therapists.map((t) => t.name).join(', ');
      return `Our certified team includes ${names}. You can select your preferred therapist when booking!`;
    }
    if (lower.includes('book') || lower.includes('appointment')) {
      return `You can book directly by clicking "Book Your Massage", or message us on WhatsApp at ${contact.displayPhone}.`;
    }
    return `Welcome to ${contact.name}! We offer ${services.length} professional massage therapies at ${contact.address}. Call or WhatsApp us at ${contact.displayPhone} or click "Book Your Massage" to schedule.`;
  };

  const handleSendMessage = async (userText?: string) => {
    const textToSend = userText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!userText) setInput('');
    setLoading(true);

    let replyText = '';
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        if (data?.reply) {
          replyText = data.reply;
        }
      }
    } catch {
      // Fallback to dynamic local concierge
    }

    if (!replyText) {
      replyText = buildLocalReply(textToSend);
    }

    const aiReply: ChatMessage = {
      id: 'ai-' + Date.now(),
      sender: 'ai',
      text: replyText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, aiReply]);
    setLoading(false);
  };

  const quickPrompts = [
    'What are your services and prices in PKR?',
    'Where in DHA Karachi are you located?',
    'How do I book a Couples Massage?',
    'What are your opening hours?',
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Balloon Notification prompt matching video */}
      {!isOpen && showBalloon && (
        <div className="mb-3 max-w-[280px] sm:max-w-xs bg-white rounded-2xl p-3.5 shadow-xl border border-neutral-200 text-xs text-[#1e2924] relative animate-in fade-in slide-in-from-bottom-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowBalloon(false);
            }}
            className="absolute top-2 right-2 text-neutral-400 hover:text-neutral-700 p-0.5 cursor-pointer"
            aria-label="Dismiss balloon"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div
            onClick={() => {
              setShowBalloon(false);
              setIsOpen(true);
            }}
            className="cursor-pointer pr-4"
          >
            <p className="font-normal text-neutral-800 leading-snug">
              Still there? 👋 I'm here if you need anything.
            </p>
            <span className="text-[10px] text-[#3e6856] font-medium mt-1 block">
              Saba Massage, AI
            </span>
          </div>
        </div>
      )}

      {/* Floating Chat Icon Button */}
      {!isOpen && (
        <button
          onClick={() => {
            setShowBalloon(false);
            setIsOpen(true);
          }}
          className="w-14 h-14 rounded-full bg-[#1c382f] text-white flex items-center justify-center shadow-2xl hover:bg-[#25473c] hover:scale-105 transition-all duration-200 cursor-pointer border-2 border-white/20"
          aria-label="Open Saba Massage AI"
        >
          <SabaLogo variant="light" size="sm" showText={false} />
        </button>
      )}

      {/* Full Live Chat Window matching video at 02:12 */}
      {isOpen && (
        <div className="w-[92vw] sm:w-[380px] h-[520px] max-h-[85vh] bg-white rounded-2xl shadow-2xl border border-neutral-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          {/* Header */}
          <div className="bg-[#1c382f] text-white px-4 py-3 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2.5">
              <SabaLogo variant="light" size="sm" showText={false} />
              <div>
                <h4 className="text-sm font-semibold tracking-wide">
                  Saba Massage, AI
                </h4>
                <span className="text-[10px] text-[#9dc2b1] flex items-center gap-1 font-light">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Online · DHA Karachi Concierge
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#fafbfa]">
            {messages.map((msg) => {
              const isAi = msg.sender === 'ai';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isAi ? 'items-start' : 'items-end'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                      isAi
                        ? 'bg-white text-[#1c382f] border border-[#e4ece7] rounded-tl-sm'
                        : 'bg-[#203a31] text-white rounded-tr-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-neutral-400 mt-1 px-1">
                    {msg.time}
                  </span>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-[#436456] bg-white p-3 rounded-2xl border border-neutral-200 self-start animate-pulse">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Saba Massage AI is typing...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="px-3 py-2 bg-white border-t border-neutral-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                className="px-2.5 py-1 text-[11px] bg-[#f1f5f3] hover:bg-[#e4ece8] text-[#203a31] rounded-full whitespace-nowrap transition-colors cursor-pointer shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input & Footer */}
          <div className="p-3 bg-white border-t border-neutral-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Type a message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                className="flex-1 py-2 px-3.5 text-xs sm:text-sm bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#203a31] text-neutral-800 placeholder-neutral-400"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="p-2.5 bg-[#203a31] text-white rounded-xl hover:bg-[#2b4d41] disabled:opacity-50 transition-colors cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-2 text-center text-[10px] text-neutral-400">
              Powered by Saba Massage AI · DHA Karachi
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

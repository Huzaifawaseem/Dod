import React, { useState } from 'react';
import { useContent } from '../context/ContentContext.tsx';
import { Lock, Eye, EyeOff, X, ShieldCheck } from 'lucide-react';
import { SabaLogo } from './SabaLogo.tsx';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { login } = useContent();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(password);
      if (result.success) {
        setPassword('');
        onSuccess();
        onClose();
      } else {
        setError(result.error || 'Incorrect password.');
      }
    } catch {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-neutral-100">
        {/* Header */}
        <div className="bg-[#1c382f] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#8db19f]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-display font-medium text-white">
                Admin Portal Login
              </h3>
              <span className="text-[10px] text-white/60 tracking-wider uppercase font-medium">
                Saba Massage Center Karachi
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="p-3.5 bg-[#f4f7f5] rounded-xl border border-[#dce6df] text-xs text-[#203a31] space-y-1">
            <div className="flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#203a31]" />
              <span>Owner / Admin Authentication</span>
            </div>
            <p className="text-neutral-600 font-light">
              Enter your admin password to edit all texts, prices, services, therapists, contact details, and upload photos.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1.5">
              Admin Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoFocus
                placeholder="Enter password (huzaifa123)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-4 pr-11 py-3 text-sm bg-[#fafbfa] border border-[#d6e0da] rounded-xl text-[#1c382f] focus:outline-none focus:ring-2 focus:ring-[#203a31]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 p-1 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
              {error}
            </div>
          )}

          <div className="pt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 text-xs font-medium text-neutral-600 hover:text-neutral-900 border border-neutral-300 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !password}
              className="flex-1 py-3 px-4 text-xs font-semibold uppercase tracking-wider text-white bg-[#203a31] hover:bg-[#2b4d41] rounded-xl shadow-md transition-all active:scale-[0.98] disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Verifying...' : 'Login to Admin'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

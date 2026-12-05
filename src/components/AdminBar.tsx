import React from 'react';
import { useContent } from '../context/ContentContext.tsx';
import { Edit3, Settings, Calendar, LogOut, Image, Check, RotateCcw } from 'lucide-react';

interface AdminBarProps {
  onOpenDashboard: (tab?: string) => void;
}

export const AdminBar: React.FC<AdminBarProps> = ({ onOpenDashboard }) => {
  const { isAdmin, logout, resetToDefault } = useContent();

  if (!isAdmin) return null;

  const handleReset = async () => {
    if (window.confirm('Are you sure you want to reset all texts, prices, and images back to default?')) {
      await resetToDefault();
      window.location.reload();
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#0e1d18] text-white border-b border-[#2d5547] px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-3 shadow-xl">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
        <span className="font-semibold text-emerald-300">Admin Mode Active:</span>
        <span className="text-white/80">Huzaifa (Full Control)</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onOpenDashboard('services')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#203a31] hover:bg-[#2b4c40] text-white font-medium rounded-md transition-colors cursor-pointer border border-[#3e6856]"
        >
          <Edit3 className="w-3.5 h-3.5 text-emerald-300" />
          <span>Edit Text &amp; Prices</span>
        </button>

        <button
          onClick={() => onOpenDashboard('media')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#203a31] hover:bg-[#2b4c40] text-white font-medium rounded-md transition-colors cursor-pointer border border-[#3e6856]"
        >
          <Image className="w-3.5 h-3.5 text-emerald-300" />
          <span>Upload Images</span>
        </button>

        <button
          onClick={() => onOpenDashboard('bookings')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#203a31] hover:bg-[#2b4c40] text-white font-medium rounded-md transition-colors cursor-pointer border border-[#3e6856]"
        >
          <Calendar className="w-3.5 h-3.5 text-emerald-300" />
          <span>Bookings</span>
        </button>

        <button
          onClick={() => onOpenDashboard('general')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white font-medium rounded-md transition-colors cursor-pointer"
        >
          <Settings className="w-3.5 h-3.5" />
          <span>Full CMS</span>
        </button>

        <button
          onClick={handleReset}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          title="Reset site to original defaults"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>

        <button
          onClick={logout}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-red-950/60 hover:bg-red-900/80 text-red-200 rounded-md transition-colors cursor-pointer ml-1"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

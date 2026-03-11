import React from 'react';

interface TrialEndedViewProps {
  onLogout?: () => void;
  title?: string;
  subtitle?: string;
}

export const TrialEndedView: React.FC<TrialEndedViewProps> = ({ 
  onLogout,
  title = "Your 24-hour trial has ended.",
  subtitle = "Your menu and settings are safely saved, but editing and QR ordering are currently disabled. Upgrade your account to continue using MyMenu."
}) => {
  return (
    <div className="min-h-screen bg-[#FBFBFD] flex flex-col font-jakarta items-center justify-center p-6 text-center">
      <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <i className="fa-solid fa-clock text-3xl text-indigo-600"></i>
      </div>
      <div className="space-y-2 mb-8">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h2>
        <p className="text-slate-500 font-medium leading-relaxed max-w-sm">{subtitle}</p>
      </div>
      <div className="flex flex-col gap-4 w-full max-w-xs">
        <button 
          onClick={() => window.location.href = '/upgrade'}
          className="w-full py-4 bg-indigo-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-700 transition-all active:scale-95"
        >
          Upgrade Now
        </button>
        {onLogout && (
          <button 
            onClick={onLogout}
            className="w-full py-4 bg-slate-100 text-slate-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all active:scale-95"
          >
            Sign Out
          </button>
        )}
      </div>
    </div>
  );
};

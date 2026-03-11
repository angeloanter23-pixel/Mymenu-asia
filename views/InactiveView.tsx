import React from 'react';

interface InactiveViewProps {
  onLogout?: () => void;
  title?: string;
  subtitle?: string;
}

export const InactiveView: React.FC<InactiveViewProps> = ({ 
  onLogout,
  title = "Digital menu currently unavailable",
  subtitle = "This digital menu is currently inactive. Please contact the restaurant management for further assistance."
}) => {
  return (
    <div className="min-h-screen bg-[#FBFBFD] flex flex-col font-jakarta items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-[2rem] p-10 shadow-xl border border-slate-100 text-center space-y-6">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
          <i className="fa-solid fa-utensils text-3xl text-slate-400"></i>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h2>
          <p className="text-slate-500 font-medium leading-relaxed">{subtitle}</p>
        </div>
        {onLogout && (
          <button 
            onClick={onLogout}
            className="w-full py-4 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95"
          >
            Sign Out
          </button>
        )}
      </div>
    </div>
  );
};

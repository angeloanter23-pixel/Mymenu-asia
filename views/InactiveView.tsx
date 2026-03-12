import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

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
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAuthenticated(!!session);
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#FBFBFD] flex flex-col font-jakarta items-center justify-center p-6 text-center">
      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <i className="fa-solid fa-utensils text-3xl text-slate-400"></i>
      </div>
      <div className="space-y-2 mb-8">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h2>
        <p className="text-slate-500 font-medium leading-relaxed max-w-sm">{subtitle}</p>
      </div>
      {isAuthenticated && onLogout ? (
        <button 
          onClick={onLogout}
          className="px-8 py-4 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95"
        >
          Sign Out
        </button>
      ) : (
        <button 
          onClick={() => window.location.href = '/'}
          className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-200"
        >
          Go to Home
        </button>
      )}
    </div>
  );
};

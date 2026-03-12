import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface InactiveViewProps {
  onLogout?: () => void;
  title?: string;
  subtitle?: string;
}

export const InactiveView: React.FC<InactiveViewProps> = ({ 
  onLogout,
  title = "Digital Menu Inactive",
  subtitle = "This restaurant’s digital menu is not currently available.\nIt may have been temporarily disabled or is not active at this time."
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
        <p className="text-slate-500 font-medium leading-relaxed max-w-sm whitespace-pre-line">{subtitle}</p>
      </div>
    </div>
  );
};

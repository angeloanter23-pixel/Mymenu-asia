
import React, { useEffect, useState } from 'react';

interface LandingMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (view: string) => void;
}

export const LandingMenu: React.FC<LandingMenuProps> = ({ isOpen, onClose, onSelect }) => {
  const [shouldRender, setShouldRender] = useState(isOpen);

  useEffect(() => {
    if (isOpen) setShouldRender(true);
    else {
      const timer = setTimeout(() => setShouldRender(false), 500);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!shouldRender) return null;

  const links = [
    { id: 'pricing', label: 'Pricing', icon: 'fa-tag' },
    { id: 'about', label: 'About Us', icon: 'fa-circle-info' },
    { id: 'contact', label: 'Contact', icon: 'fa-envelope' },
    { id: 'login', label: 'Merchant Login', icon: 'fa-user-tie' },
    { id: 'terms', label: 'Terms', icon: 'fa-file-contract' },
    { id: 'privacy', label: 'Privacy', icon: 'fa-shield-halved' }
  ];

  return (
    <div className={`fixed inset-0 z-[2000] font-jakarta transition-all duration-500 ${isOpen ? 'visible' : 'invisible delay-500'}`}>
      {/* Backdrop */}
      <div 
        onClick={onClose} 
        className={`absolute inset-0 bg-slate-900/20 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`} 
      />

      {/* Full Width Top Drawer */}
      <div className="absolute inset-x-0 top-0 pointer-events-none">
        <div 
          className={`w-full bg-white shadow-[0_30px_100px_rgba(15,23,42,0.15)] p-6 pointer-events-auto transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}
        >
          <header className="flex justify-end items-center mb-8 px-2 max-w-lg mx-auto w-full">
            <button 
              onClick={onClose} 
              className="text-slate-400 hover:text-slate-900 transition-all"
            >
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
          </header>

          <div className="max-w-lg mx-auto w-full">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-1">Navigation</h2>
              <div className="w-8 h-1 bg-orange-500"></div>
              <p className="text-slate-500 text-sm mt-2">Explore our platform features and access your account.</p>
            </div>

            <div className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100">
              {links.map((link, index) => (
                <button 
                  key={link.id}
                  onClick={() => { onSelect(link.id as any); onClose(); }} 
                  className={`group flex items-center justify-between w-full p-4 transition-all duration-300 text-left ${index !== links.length - 1 ? 'border-b border-slate-100' : ''} hover:bg-white`}
                >
                  <div className="flex items-center gap-4">
                    <i className={`fa-solid ${link.icon} text-slate-400 group-hover:text-slate-900 w-5 text-center`}></i>
                    <span className="text-[16px] font-medium text-slate-900">
                      {link.label}
                    </span>
                  </div>
                  <i className="fa-solid fa-chevron-right text-slate-300 text-sm"></i>
                </button>
              ))}
            </div>
          </div>
          
          <div className="pt-8 max-w-lg mx-auto w-full flex justify-center items-center">
            <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">mymenu.asia v2.3</p>
          </div>
        </div>
      </div>
    </div>
  );
};

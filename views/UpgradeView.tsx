import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { supabase } from '../lib/supabase';
import LoginView from './LoginView';

interface UpgradeViewProps {
  onLogout: () => void;
  onBack?: () => void;
  isExpired?: boolean;
  title?: string;
  subtitle?: string;
}

export const UpgradeView: React.FC<UpgradeViewProps> = ({ 
  onLogout, 
  onBack, 
  isExpired = true,
  title = "Your 24-hour trial has ended.",
  subtitle = "Your menu and settings are safely saved, but editing and QR ordering are currently disabled. Upgrade your account to continue using MyMenu."
}) => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showProofModal, setShowProofModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<'gcash' | 'maya' | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<'pro' | 'enterprise'>('pro');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAuthenticated(!!session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (showPaymentModal || showProofModal || showLoginModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showPaymentModal, showProofModal, showLoginModal]);

  const handlePaymentSelect = (method: 'gcash' | 'maya') => {
    setSelectedPayment(method);
    setShowPaymentModal(false);
    setShowProofModal(true);
  };

  return (
    <div className="min-h-screen bg-[#FBFBFD] flex flex-col font-jakarta selection:bg-indigo-100 overflow-x-hidden">
      {/* Header */}
      <header className="w-full h-20 px-6 md:px-12 flex items-center justify-between bg-white/70 backdrop-blur-2xl border-b border-slate-200/40 sticky top-0 z-50">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.location.href = '/'}>
          <div className="w-9 h-9 rounded-xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.05)] flex items-center justify-center p-1.5 border border-slate-100">
            <img src="https://tjfqlutqsxhdraoraoyb.supabase.co/storage/v1/object/public/Menu-images/platform/logo/logo.png" alt="MyMenu.asia Logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="font-bold text-[18px] text-slate-900 tracking-tight">mymenu.asia</h1>
        </div>
        <div className="flex items-center gap-3">
          {!isExpired && onBack && (
            <button 
              onClick={onBack}
              className="px-5 py-2 text-slate-500 rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-slate-100 transition-all active:scale-95"
            >
              Back
            </button>
          )}
          {isAuthenticated ? (
            <button 
              onClick={onLogout}
              className="px-5 py-2 bg-slate-900 text-white rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-900/10"
            >
              Sign Out
            </button>
          ) : (
            <button 
              onClick={() => setShowLoginModal(true)}
              className="px-5 py-2 bg-indigo-600 text-white rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-600/20"
            >
              Sign In
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center">
        {/* Hero Section */}
        <section className="w-full py-20 px-6 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-left space-y-6 animate-fade-in">
              <div className="space-y-4">
                <div className="inline-block">
                  <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                    {title}
                  </h2>
                  <div className="h-1.5 w-20 bg-indigo-600 rounded-full mt-4" />
                </div>
                <div className="space-y-2">
                  <p className="text-slate-400 font-medium text-sm leading-snug max-w-2xl">
                    {subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-32 px-6 bg-slate-50">
          <div className="max-w-4xl mx-auto">
            <header className="mb-20 text-left">
              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em]">Investment</h3>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 leading-none">Flexible for every kitchen.</h2>
              </div>
            </header>

            <div className="flex flex-col gap-8">
              {/* Horizontal Scrollable Container */}
              <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar">
                {/* Professional Plan */}
                <div 
                  className={`p-10 rounded-[2.5rem] border-2 cursor-pointer transition-all flex flex-col justify-between min-w-[320px] md:min-w-[400px] snap-center ${selectedPlan === 'pro' ? 'bg-slate-900 text-white border-slate-900 shadow-2xl' : 'bg-white text-slate-900 border-slate-100 shadow-sm hover:shadow-lg'}`}
                  onClick={() => setSelectedPlan('pro')}
                >
                  <div>
                    <h4 className={`text-[11px] font-black uppercase tracking-[0.3em] mb-8 ${selectedPlan === 'pro' ? 'text-indigo-400' : 'text-slate-400'}`}>Professional</h4>
                    <div className="mb-8">
                      <span className="text-5xl font-black tracking-tighter">₱499</span>
                      <span className="text-xs font-bold opacity-40 ml-2">/ one-time</span>
                    </div>
                    <p className={`text-sm font-medium mb-10 leading-relaxed ${selectedPlan === 'pro' ? 'text-slate-400' : 'text-slate-500'}`}>
                      Our most popular lifetime license for individual venues.
                    </p>
                    <ul className="space-y-5">
                      {[
                        "AI Concierge Access",
                        "50 qr code for tables",
                        "Priority Staff Messaging",
                        "Sales Insights Hub"
                      ].map((f, j) => (
                        <li key={j} className="flex items-center gap-3 text-[13px] font-bold">
                          <i className={`fa-solid fa-circle-check ${selectedPlan === 'pro' ? 'text-indigo-400' : 'text-emerald-500'}`}></i>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Enterprise Plan */}
                <div 
                  className={`p-10 rounded-[2.5rem] border-2 cursor-pointer transition-all flex flex-col justify-between min-w-[320px] md:min-w-[400px] snap-center ${selectedPlan === 'enterprise' ? 'bg-slate-900 text-white border-slate-900 shadow-2xl' : 'bg-white text-slate-900 border-slate-100 shadow-sm hover:shadow-lg'}`}
                  onClick={() => setSelectedPlan('enterprise')}
                >
                  <div>
                    <h4 className={`text-[11px] font-black uppercase tracking-[0.3em] mb-8 ${selectedPlan === 'enterprise' ? 'text-indigo-400' : 'text-slate-400'}`}>Enterprise</h4>
                    <div className="mb-8">
                      <span className="text-5xl font-black tracking-tighter">Custom</span>
                    </div>
                    <p className={`text-sm font-medium mb-10 leading-relaxed ${selectedPlan === 'enterprise' ? 'text-slate-400' : 'text-slate-500'}`}>
                      For chains, franchises, and luxury hospitality groups.
                    </p>
                    <ul className="space-y-5">
                      {[
                        "Custom Domain",
                        "Custom Designer",
                        "Dedicated Support Node"
                      ].map((f, j) => (
                        <li key={j} className="flex items-center gap-3 text-[13px] font-bold">
                          <i className={`fa-solid fa-circle-check ${selectedPlan === 'enterprise' ? 'text-indigo-400' : 'text-emerald-500'}`}></i>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* CTA based on selection */}
              <div className="flex justify-center">
                {selectedPlan === 'pro' ? (
                  <button 
                    onClick={() => setShowPaymentModal(true)}
                    className="w-full md:w-auto px-16 py-6 bg-slate-900 text-white rounded-2xl font-black uppercase text-[11px] tracking-widest hover:bg-black transition-all active:scale-95 shadow-xl shadow-slate-200"
                  >
                    Get Lifetime Access
                  </button>
                ) : (
                  <button 
                    onClick={() => window.location.href = 'mailto:geloelolo@gmail.com?subject=Enterprise%20Inquiry'}
                    className="w-full md:w-auto px-16 py-6 bg-slate-900 text-white rounded-2xl font-black uppercase text-[11px] tracking-widest hover:bg-black transition-all active:scale-95 shadow-xl shadow-slate-200"
                  >
                    Contact Us Now
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Support Hub / FAQ */}
        <section className="w-full py-24 px-6 bg-white">
          <div className="max-w-4xl mx-auto space-y-16">
            <div className="p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 text-center space-y-6">
              <h5 className="text-xl font-bold text-slate-900">Still have questions?</h5>
              <p className="text-slate-500 text-sm">Our specialists are here to help you get started.</p>
              <button 
                onClick={() => window.location.href = 'mailto:support@mymenu.asia'}
                className="px-8 py-4 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-slate-200 hover:bg-black transition-colors"
              >
                Contact Support
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Payment Modal */}
      {showPaymentModal && !showProofModal && createPortal(
        <div className="fixed inset-0 z-[3000] flex items-end justify-center font-jakarta">
          <div onClick={() => setShowPaymentModal(false)} className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in" />
          <div className="w-full max-w-md bg-[#F2F2F7] rounded-t-[2rem] animate-slide-up relative shadow-2xl max-h-[90vh] overflow-y-auto no-scrollbar pb-8">
            <div className="sticky top-0 bg-[#F2F2F7] z-10 pt-4 pb-2 px-4 flex flex-col items-center">
              <div className="w-10 h-1.5 bg-slate-300 rounded-full mb-4" />
              <h3 className="text-[17px] font-semibold text-slate-900 tracking-tight">Payment Method</h3>
              <p className="text-slate-500 text-[13px] mt-1">Select your preferred payment channel</p>
            </div>
            
            <div className="px-4 mt-4">
              <div className="bg-white rounded-2xl overflow-hidden divide-y divide-slate-100">
                <button 
                  onClick={() => handlePaymentSelect('gcash')}
                  className="w-full px-4 py-3.5 flex items-center gap-4 hover:bg-slate-50 transition-colors text-left active:bg-slate-100"
                >
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white text-lg font-bold shrink-0">G</div>
                  <div className="flex-1">
                    <p className="text-[15px] font-semibold text-slate-900 leading-tight">GCash</p>
                    <p className="text-[13px] text-slate-500 mt-0.5">Angelo Anter • 0929 375 9739</p>
                  </div>
                  <i className="fa-solid fa-chevron-right text-slate-300 text-sm"></i>
                </button>
                <button 
                  onClick={() => handlePaymentSelect('maya')}
                  className="w-full px-4 py-3.5 flex items-center gap-4 hover:bg-slate-50 transition-colors text-left active:bg-slate-100"
                >
                  <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white text-lg font-bold shrink-0">M</div>
                  <div className="flex-1">
                    <p className="text-[15px] font-semibold text-slate-900 leading-tight">Maya</p>
                    <p className="text-[13px] text-slate-500 mt-0.5">Angelo Anter • 0929 375 9739</p>
                  </div>
                  <i className="fa-solid fa-chevron-right text-slate-300 text-sm"></i>
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Proof of Payment Modal */}
      {showProofModal && createPortal(
        <div className="fixed inset-0 z-[3000] flex items-end justify-center font-jakarta">
          <div onClick={() => setShowProofModal(false)} className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in" />
          <div className="w-full max-w-md bg-[#F2F2F7] rounded-t-[2rem] animate-slide-up relative shadow-2xl max-h-[90vh] overflow-y-auto no-scrollbar pb-8">
            <div className="sticky top-0 bg-[#F2F2F7] z-10 pt-4 pb-2 px-4 flex flex-col items-center">
              <div className="w-10 h-1.5 bg-slate-300 rounded-full mb-4" />
              <h3 className="text-[17px] font-semibold text-slate-900 tracking-tight">Send Proof</h3>
              <p className="text-slate-500 text-[13px] mt-1">Please send your receipt to activate</p>
            </div>
            
            <div className="px-4 mt-4 space-y-4">
              <div className="bg-white rounded-2xl overflow-hidden divide-y divide-slate-100">
                <div className="px-4 py-3.5 flex items-center justify-between">
                  <span className="text-[15px] text-slate-500">Method</span>
                  <span className="text-[15px] font-semibold text-slate-900 capitalize">{selectedPayment}</span>
                </div>
                <div className="px-4 py-3.5 flex items-center justify-between">
                  <span className="text-[15px] text-slate-500">Account Name</span>
                  <span className="text-[15px] font-semibold text-slate-900">Angelo Anter</span>
                </div>
                <div className="px-4 py-3.5 flex items-center justify-between">
                  <span className="text-[15px] text-slate-500">Account Number</span>
                  <span className="text-[15px] font-semibold text-slate-900">0929 375 9739</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl overflow-hidden divide-y divide-slate-100">
                <button 
                  onClick={() => window.open('https://m.me/940288252493266', '_blank')}
                  className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 transition-colors active:bg-slate-100"
                >
                  <div className="flex items-center gap-3">
                    <i className="fa-brands fa-facebook-messenger text-slate-900 text-lg w-6 text-center"></i>
                    <span className="text-[15px] font-semibold text-slate-900">Send via Messenger</span>
                  </div>
                  <i className="fa-solid fa-chevron-right text-slate-300 text-sm"></i>
                </button>
                <button 
                  onClick={() => window.location.href = 'mailto:support@mymenu.asia?subject=Pro%20Upgrade%20Receipt'}
                  className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 transition-colors active:bg-slate-100"
                >
                  <div className="flex items-center gap-3">
                    <i className="fa-solid fa-envelope text-slate-900 text-lg w-6 text-center"></i>
                    <span className="text-[15px] font-semibold text-slate-900">Send via Email</span>
                  </div>
                  <i className="fa-solid fa-chevron-right text-slate-300 text-sm"></i>
                </button>
              </div>
              
              <button 
                onClick={() => { setShowProofModal(false); setShowPaymentModal(true); }}
                className="w-full py-3.5 bg-white rounded-2xl text-[15px] font-semibold text-slate-900 hover:bg-slate-50 active:bg-slate-100 transition-colors"
              >
                Back to Payment Methods
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {showLoginModal && (
        <LoginView 
          onBack={() => setShowLoginModal(false)}
          onLoginSuccess={() => {
            setShowLoginModal(false);
            window.location.href = '/admin';
          }}
          onShowTerms={() => window.location.href = '/terms'}
          onShowPrivacy={() => window.location.href = '/privacy'}
        />
      )}
      
      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.6s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        @keyframes slide-up { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-slide-up { animation: slide-up 0.8s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

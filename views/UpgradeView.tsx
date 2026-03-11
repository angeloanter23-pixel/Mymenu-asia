import React, { useState } from 'react';

interface UpgradeViewProps {
  onLogout: () => void;
  onBack?: () => void;
  isExpired?: boolean;
}

export const UpgradeView: React.FC<UpgradeViewProps> = ({ onLogout, onBack, isExpired = true }) => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showProofModal, setShowProofModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<'gcash' | 'maya' | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<'pro' | 'enterprise'>('pro');

  const handlePaymentSelect = (method: 'gcash' | 'maya') => {
    setSelectedPayment(method);
    setShowPaymentModal(false);
    setShowProofModal(true);
  };

  return (
    <div className="min-h-screen bg-[#FBFBFD] flex flex-col font-jakarta selection:bg-indigo-100">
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
          <button 
            onClick={onLogout}
            className="px-5 py-2 bg-slate-900 text-white rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-900/10"
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center py-12 md:py-20 px-6">
        <div className="max-w-4xl w-full space-y-12">
          
          {/* Hero Section */}
          <div className="text-left space-y-4 animate-fade-in">
            <div className="space-y-3">
              <div className="inline-block">
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                  Your 24-hour trial has ended.
                </h2>
                <div className="h-1 w-16 bg-indigo-600 rounded-full mt-2" />
              </div>
              <div className="space-y-1">
                <p className="text-slate-400 font-medium text-sm leading-relaxed">
                  Your menu and settings are safely saved, but editing and QR ordering are currently disabled.
                </p>
                <p className="text-slate-900 font-medium text-base tracking-tight">
                  Upgrade your account to continue using MyMenu.
                </p>
              </div>
            </div>
          </div>

          {/* Horizontal Plans */}
          <div className="relative animate-slide-up">
            <div className="flex overflow-x-auto no-scrollbar gap-6 pb-8 px-4 -mx-4 snap-x snap-mandatory">
              {/* Pro Plan */}
              <div 
                onClick={() => setSelectedPlan('pro')}
                className={`flex-none w-[300px] md:w-[380px] snap-center p-10 rounded-[2.5rem] cursor-pointer transition-all duration-500 border-2 min-h-[480px] flex flex-col justify-between ${selectedPlan === 'pro' ? 'bg-slate-900 text-white border-slate-900 shadow-2xl scale-[1.02]' : 'bg-white text-slate-900 border-slate-100 hover:border-slate-200'}`}
              >
                <div className="space-y-8">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <p className={`text-[10px] font-black uppercase tracking-[0.3em] ${selectedPlan === 'pro' ? 'text-indigo-400' : 'text-indigo-600'}`}>Professional • Lifetime</p>
                      <h3 className="text-4xl font-black tracking-tighter">₱1,299</h3>
                    </div>
                    {selectedPlan === 'pro' && (
                      <span className="px-3 py-1 bg-indigo-600 text-white text-[9px] font-black uppercase tracking-widest rounded-full">Recommended</span>
                    )}
                  </div>
                  <ul className={`space-y-5 text-sm font-bold ${selectedPlan === 'pro' ? 'text-slate-400' : 'text-slate-500'}`}>
                    <li className="flex items-center gap-3"><i className="fa-solid fa-circle-check text-indigo-500"></i> Unlimited Menu Items</li>
                    <li className="flex items-center gap-3"><i className="fa-solid fa-circle-check text-indigo-500"></i> Unlimited QR Nodes</li>
                    <li className="flex items-center gap-3"><i className="fa-solid fa-circle-check text-indigo-500"></i> Real-time Console</li>
                    <li className="flex items-center gap-3"><i className="fa-solid fa-circle-check text-indigo-500"></i> Lifetime Updates</li>
                    <li className="flex items-center gap-3"><i className="fa-solid fa-circle-check text-indigo-500"></i> AI Menu Assistant</li>
                  </ul>
                </div>
                <div className={`pt-6 border-t ${selectedPlan === 'pro' ? 'border-white/10' : 'border-slate-100'}`}>
                  <p className={`text-[10px] font-black uppercase tracking-widest ${selectedPlan === 'pro' ? 'text-slate-500' : 'text-slate-400'}`}>One-time payment only</p>
                </div>
              </div>

              {/* Enterprise Plan */}
              <div 
                onClick={() => setSelectedPlan('enterprise')}
                className={`flex-none w-[300px] md:w-[380px] snap-center p-10 rounded-[2.5rem] cursor-pointer transition-all duration-500 border-2 min-h-[480px] flex flex-col justify-between ${selectedPlan === 'enterprise' ? 'bg-slate-900 text-white border-slate-900 shadow-2xl scale-[1.02]' : 'bg-white text-slate-900 border-slate-100 hover:border-slate-200'}`}
              >
                <div className="space-y-8">
                  <div className="space-y-1">
                    <p className={`text-[10px] font-black uppercase tracking-[0.3em] ${selectedPlan === 'enterprise' ? 'text-slate-400' : 'text-slate-400'}`}>Enterprise • Lifetime</p>
                    <h3 className="text-4xl font-black tracking-tighter">Custom</h3>
                  </div>
                  <ul className={`space-y-5 text-sm font-bold ${selectedPlan === 'enterprise' ? 'text-slate-400' : 'text-slate-500'}`}>
                    <li className="flex items-center gap-3"><i className="fa-solid fa-circle-check text-slate-300"></i> Multi-branch Support</li>
                    <li className="flex items-center gap-3"><i className="fa-solid fa-circle-check text-slate-300"></i> Custom Domain</li>
                    <li className="flex items-center gap-3"><i className="fa-solid fa-circle-check text-slate-300"></i> Priority Support</li>
                    <li className="flex items-center gap-3"><i className="fa-solid fa-circle-check text-slate-300"></i> Dedicated Manager</li>
                    <li className="flex items-center gap-3"><i className="fa-solid fa-circle-check text-slate-300"></i> Custom Integration</li>
                  </ul>
                </div>
                <div className={`pt-6 border-t ${selectedPlan === 'enterprise' ? 'border-white/10' : 'border-slate-100'}`}>
                  <p className={`text-[10px] font-black uppercase tracking-widest ${selectedPlan === 'enterprise' ? 'text-slate-500' : 'text-slate-400'}`}>Tailored for your brand</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="flex flex-col items-start animate-slide-up delay-200">
            <button 
              onClick={() => setShowPaymentModal(true)}
              className="w-full max-w-md py-5 bg-slate-900 text-white rounded-3xl font-black text-sm uppercase tracking-[0.2em] shadow-[0_20px_40px_rgba(0,0,0,0.15)] hover:bg-slate-800 transition-all active:scale-[0.98] flex items-center justify-center gap-4 group"
            >
              <i className="fa-solid fa-rocket text-xl group-hover:rotate-12 transition-transform"></i>
              <span>Upgrade Now</span>
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-10 text-center">
        <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.4em]">© 2026 MYMENU.ASIA • ALL RIGHTS RESERVED</p>
      </footer>

      {/* Step 1: Payment Method Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-[3000] flex items-end justify-center font-jakarta">
          <div onClick={() => setShowPaymentModal(false)} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-fade-in" />
          <div className="w-full max-w-xl bg-white rounded-t-[3rem] p-10 animate-slide-up relative shadow-2xl border-t border-slate-100">
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-8" />
            
            <div className="space-y-8">
              <div className="text-left space-y-2">
                <div className="inline-block">
                  <h3 className="text-2xl font-black uppercase tracking-tight">Payment Method</h3>
                  <div className="h-1 w-12 bg-indigo-600 rounded-full mt-1" />
                </div>
                <p className="text-slate-500 text-sm font-medium">Select your preferred payment channel</p>
              </div>

              <div className="flex flex-col gap-4">
                <button 
                  onClick={() => handlePaymentSelect('gcash')}
                  className="w-full p-6 rounded-3xl border border-slate-100 bg-slate-50 flex items-center gap-6 group hover:border-blue-200 hover:bg-blue-50 transition-all text-left"
                >
                  <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-blue-100 group-hover:scale-105 transition-transform shrink-0">G</div>
                  <div className="flex-1">
                    <p className="text-[11px] font-black uppercase tracking-widest text-blue-600 mb-1">GCash</p>
                    <p className="text-lg font-black text-slate-900 tracking-tight leading-none">Angelo Anter</p>
                    <p className="text-sm font-bold text-slate-500 mt-1">0929 375 9739</p>
                  </div>
                </button>
                <button 
                  onClick={() => handlePaymentSelect('maya')}
                  className="w-full p-6 rounded-3xl border border-slate-100 bg-slate-50 flex items-center gap-6 group hover:border-emerald-200 hover:bg-emerald-50 transition-all text-left"
                >
                  <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-emerald-100 group-hover:scale-105 transition-transform shrink-0">M</div>
                  <div className="flex-1">
                    <p className="text-[11px] font-black uppercase tracking-widest text-emerald-600 mb-1">Maya</p>
                    <p className="text-lg font-black text-slate-900 tracking-tight leading-none">Angelo Anter</p>
                    <p className="text-sm font-bold text-slate-500 mt-1">0929 375 9739</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Proof of Payment Modal */}
      {showProofModal && (
        <div className="fixed inset-0 z-[3000] flex items-end justify-center font-jakarta">
          <div onClick={() => setShowProofModal(false)} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-fade-in" />
          <div className="w-full max-w-xl bg-white rounded-t-[3rem] p-10 animate-slide-up relative shadow-2xl border-t border-slate-100">
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-8" />
            
            <div className="space-y-8">
              <div className="text-left space-y-2">
                <div className="inline-block">
                  <h3 className="text-2xl font-black uppercase tracking-tight">Send Proof</h3>
                  <div className="h-1 w-12 bg-indigo-600 rounded-full mt-1" />
                </div>
                <p className="text-slate-500 text-sm font-medium">Please send your receipt to activate your account</p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <button 
                  onClick={() => window.open('https://m.me/940288252493266', '_blank')}
                  className="w-full py-5 bg-indigo-600 text-white rounded-3xl font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-100 flex items-center justify-center gap-4 hover:bg-indigo-700 transition-all"
                >
                  <i className="fa-brands fa-facebook-messenger text-xl"></i>
                  <span>Messenger</span>
                </button>
                <button 
                  onClick={() => window.location.href = 'mailto:support@mymenu.asia?subject=Pro%20Upgrade%20Receipt'}
                  className="w-full py-5 bg-slate-100 text-slate-900 rounded-3xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-4 hover:bg-slate-200 transition-all"
                >
                  <i className="fa-solid fa-envelope text-xl"></i>
                  <span>Gmail</span>
                </button>
              </div>

              <button 
                onClick={() => setShowProofModal(false)}
                className="w-full py-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest"
              >
                Close
              </button>
            </div>
          </div>
        </div>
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

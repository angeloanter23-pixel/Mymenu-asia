import React, { useState } from 'react';

interface UpgradeViewProps {
  onLogout: () => void;
  onBack?: () => void;
  isExpired?: boolean;
}

export const UpgradeView: React.FC<UpgradeViewProps> = ({ onLogout, onBack, isExpired = true }) => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<'gcash' | 'maya' | null>(null);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-jakarta selection:bg-indigo-100">
      {/* Header */}
      <header className="w-full h-24 px-6 md:px-12 flex items-center justify-between bg-white/80 backdrop-blur-xl border-b border-slate-200/50 sticky top-0 z-50">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.location.href = '/'}>
          <div className="w-10 h-10 rounded-xl bg-white shadow-[inset_2px_2px_4px_rgba(0,0,0,0.1),inset_-2px_-2px_4px_rgba(255,255,255,0.9)] flex items-center justify-center p-1.5">
            <img src="https://tjfqlutqsxhdraoraoyb.supabase.co/storage/v1/object/public/Menu-images/platform/logo/logo.png" alt="MyMenu.asia Logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="font-bold text-[20px] text-slate-900 tracking-tight">mymenu.asia</h1>
        </div>
        <div className="flex items-center gap-4">
          {!isExpired && onBack && (
            <button 
              onClick={onBack}
              className="px-6 py-2.5 bg-slate-100 text-slate-500 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all active:scale-95"
            >
              Back to Dashboard
            </button>
          )}
          <button 
            onClick={onLogout}
            className="px-6 py-2.5 bg-slate-100 text-slate-500 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-rose-50 hover:text-rose-600 transition-all active:scale-95"
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center py-12 md:py-24 px-6">
        <div className="max-w-3xl w-full space-y-20">
          
          {/* Hero Section */}
          <div className="text-center space-y-8 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-slate-900 flex items-center justify-center mx-auto text-white text-3xl shadow-2xl">
              <i className="fa-solid fa-hourglass-end"></i>
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
                Your 24-hour trial <br/> has ended.
              </h2>
              <div className="space-y-4 max-w-2xl mx-auto">
                <p className="text-slate-500 font-medium text-lg leading-relaxed">
                  Your menu and settings are safely saved, but editing and QR ordering are currently disabled.
                </p>
                <p className="text-slate-900 font-bold text-xl tracking-tight">
                  Upgrade your account to continue using MyMenu.
                </p>
              </div>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-slide-up">
            {/* Pro Plan */}
            <div className="space-y-6 text-center md:text-left p-8 rounded-[2.5rem] hover:bg-slate-50 transition-colors group">
              <div className="space-y-2">
                <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-indigo-600">Professional</h3>
                <div className="flex items-baseline justify-center md:justify-start gap-2">
                  <span className="text-5xl font-black tracking-tighter text-slate-900">₱1,299</span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">One-time</span>
                </div>
              </div>
              <ul className="space-y-3 text-sm font-bold text-slate-500">
                <li className="flex items-center justify-center md:justify-start gap-3"><i className="fa-solid fa-check text-indigo-500"></i> Unlimited Menu Items</li>
                <li className="flex items-center justify-center md:justify-start gap-3"><i className="fa-solid fa-check text-indigo-500"></i> Unlimited QR Nodes</li>
                <li className="flex items-center justify-center md:justify-start gap-3"><i className="fa-solid fa-check text-indigo-500"></i> Real-time Console</li>
                <li className="flex items-center justify-center md:justify-start gap-3"><i className="fa-solid fa-check text-indigo-500"></i> Lifetime Updates</li>
              </ul>
            </div>

            {/* Enterprise Plan */}
            <div className="space-y-6 text-center md:text-left p-8 rounded-[2.5rem] hover:bg-slate-50 transition-colors group">
              <div className="space-y-2">
                <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400">Enterprise</h3>
                <div className="flex items-baseline justify-center md:justify-start gap-2">
                  <span className="text-5xl font-black tracking-tighter text-slate-900">Custom</span>
                </div>
              </div>
              <ul className="space-y-3 text-sm font-bold text-slate-500">
                <li className="flex items-center justify-center md:justify-start gap-3"><i className="fa-solid fa-check text-slate-300"></i> Multi-branch Support</li>
                <li className="flex items-center justify-center md:justify-start gap-3"><i className="fa-solid fa-check text-slate-300"></i> Custom Domain Integration</li>
                <li className="flex items-center justify-center md:justify-start gap-3"><i className="fa-solid fa-check text-slate-300"></i> Priority 24/7 Support</li>
                <li className="flex items-center justify-center md:justify-start gap-3"><i className="fa-solid fa-check text-slate-300"></i> Dedicated Account Manager</li>
              </ul>
            </div>
          </div>

          {/* CTA Section */}
          <div className="flex flex-col items-center gap-8 animate-slide-up delay-200">
            <button 
              onClick={() => setShowPaymentModal(true)}
              className="w-full max-w-md py-6 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-slate-900/20 hover:bg-slate-800 transition-all active:scale-[0.98] flex items-center justify-center gap-4 group"
            >
              <span>Upgrade Now</span>
              <i className="fa-solid fa-arrow-right text-lg group-hover:translate-x-1 transition-transform"></i>
            </button>
            
            <div className="flex items-center gap-8">
              <button 
                onClick={() => window.open('https://m.me/940288252493266', '_blank')}
                className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors flex items-center gap-2"
              >
                <i className="fa-brands fa-facebook-messenger text-sm"></i>
                Messenger
              </button>
              <div className="w-1 h-1 bg-slate-200 rounded-full" />
              <button 
                onClick={() => window.location.href = 'mailto:support@mymenu.asia?subject=Upgrade%20to%20Pro%20Plan'}
                className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors flex items-center gap-2"
              >
                <i className="fa-solid fa-envelope text-sm"></i>
                Gmail
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-slate-200/50 bg-white/50">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">© 2026 MYMENU.ASIA • ALL RIGHTS RESERVED</p>
      </footer>

      {/* Payment Modal (Bottom Sheet) */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-[3000] flex items-end justify-center font-jakarta">
          <div onClick={() => setShowPaymentModal(false)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in" />
          <div className="w-full max-w-xl bg-white rounded-t-[3rem] p-10 animate-slide-up relative shadow-2xl border-t border-slate-100">
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-8" />
            
            <div className="space-y-8">
              <div className="text-center space-y-2">
                <h3 className="text-2xl font-black uppercase tracking-tight">Upgrade to Pro</h3>
                <p className="text-slate-500 text-sm font-medium">Select your preferred payment method</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setSelectedPayment('gcash')}
                  className={`p-8 rounded-3xl border flex flex-col items-center gap-4 group transition-all ${selectedPayment === 'gcash' ? 'bg-blue-50 border-blue-200' : 'bg-slate-50 border-slate-100 hover:border-blue-200'}`}
                >
                  <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-blue-100 group-hover:scale-110 transition-transform">
                    G
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-widest text-blue-600">GCash</span>
                </button>
                <button 
                  onClick={() => setSelectedPayment('maya')}
                  className={`p-8 rounded-3xl border flex flex-col items-center gap-4 group transition-all ${selectedPayment === 'maya' ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-100 hover:border-emerald-200'}`}
                >
                  <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-emerald-100 group-hover:scale-110 transition-transform">
                    M
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-widest text-emerald-600">Maya</span>
                </button>
              </div>

              {selectedPayment && (
                <div className="p-6 bg-indigo-50 rounded-3xl border border-indigo-100 animate-fade-in space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Account Details</p>
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${selectedPayment === 'gcash' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'}`}>
                      {selectedPayment}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xl font-black text-slate-900 tracking-tight">0929 375 9739</p>
                    <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Angelo Anter</p>
                  </div>
                  <div className="pt-4 border-t border-indigo-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">
                      Send proof of payment via messenger or Gmail
                    </p>
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <button 
                        onClick={() => window.open('https://m.me/940288252493266', '_blank')}
                        className="py-3 bg-indigo-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-indigo-100"
                      >
                        Messenger
                      </button>
                      <button 
                        onClick={() => window.location.href = 'mailto:support@mymenu.asia?subject=Pro%20Upgrade%20Payment'}
                        className="py-3 bg-white text-indigo-600 border border-indigo-100 rounded-xl font-black text-[10px] uppercase tracking-widest"
                      >
                        Gmail
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.6s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        @keyframes slide-up { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-slide-up { animation: slide-up 0.8s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
      `}</style>
    </div>
  );
};

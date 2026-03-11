import React from 'react';

interface UpgradeViewProps {
  onLogout: () => void;
  onBack?: () => void;
  isExpired?: boolean;
}

export const UpgradeView: React.FC<UpgradeViewProps> = ({ onLogout, onBack, isExpired = true }) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-jakarta selection:bg-indigo-100">
      {/* Header */}
      <header className="w-full h-24 px-6 md:px-12 flex items-center justify-between bg-white/80 backdrop-blur-xl border-b border-slate-200/50 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <i className="fa-solid fa-utensils text-sm"></i>
          </div>
          <h1 className="font-black text-2xl text-slate-900 tracking-tighter uppercase">FOODIE</h1>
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

      <main className="flex-1 flex flex-col items-center py-12 md:py-20 px-6">
        <div className="max-w-4xl w-full space-y-16">
          
          {/* Hero Section */}
          <div className="text-center space-y-6 animate-fade-in">
            <div className={`w-20 h-20 rounded-[1.5rem] flex items-center justify-center mx-auto text-3xl shadow-inner border ${isExpired ? 'bg-rose-50 text-rose-500 border-rose-100' : 'bg-indigo-50 text-indigo-600 border-indigo-100'}`}>
              <i className={`fa-solid ${isExpired ? 'fa-hourglass-end' : 'fa-rocket'}`}></i>
            </div>
            <div className="space-y-3">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight uppercase leading-none">
                {isExpired ? 'Trial Expired' : 'Upgrade to Pro'}
              </h2>
              <p className="text-slate-500 font-medium text-lg max-w-xl mx-auto leading-relaxed">
                {isExpired ? (
                  <>Your 24-hour trial period has ended. <br/> <span className="text-slate-900 font-bold">Upgrade now</span> to continue managing your restaurant and accepting orders.</>
                ) : (
                  <>Unlock the full potential of your restaurant with our <span className="text-slate-900 font-bold">Professional Plan</span>.</>
                )}
              </p>
            </div>
          </div>

          {/* Pricing & Payment Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-slide-up">
            
            {/* Professional Plan Card */}
            <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between border border-slate-800">
              <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest px-6 py-2 rounded-bl-2xl">Lifetime Access</div>
              
              <div>
                <div className="mb-8">
                  <h3 className="text-[13px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-4">Professional Plan</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black tracking-tighter">₱1,299</span>
                    <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">One-time</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-10">
                  {[
                    "Unlimited Menu Items",
                    "Unlimited Table QR Nodes",
                    "Real-time Order Console",
                    "Sales & Feedback Analytics",
                    "AI Menu Assistant Access",
                    "Lifetime Updates & Support"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-300">
                      <i className="fa-solid fa-circle-check text-emerald-400 text-xs"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={() => window.open('https://m.me/940288252493266', '_blank')}
                  className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-900/40 hover:bg-indigo-500 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
                >
                  <i className="fa-brands fa-facebook-messenger text-lg"></i>
                  <span>Upgrade via Messenger</span>
                </button>
                <button 
                  onClick={() => window.location.href = 'mailto:support@mymenu.asia?subject=Upgrade%20to%20Pro%20Plan'}
                  className="w-full py-5 bg-white/10 text-white border border-white/10 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
                >
                  <i className="fa-solid fa-envelope text-lg"></i>
                  <span>Upgrade via Gmail</span>
                </button>
              </div>
            </div>

            {/* Payment Methods Card */}
            <div className="bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-xl flex flex-col justify-between">
              <div className="space-y-8">
                <div>
                  <h3 className="text-[13px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6">Payment Options</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col items-center gap-3 group hover:border-indigo-200 transition-all">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                        <img src="https://tjfqlutqsxhdraoraoyb.supabase.co/storage/v1/object/public/Menu-images/platform/payments/gcash.png" alt="GCash" className="w-8 h-8 object-contain" referrerPolicy="no-referrer" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">GCash</span>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col items-center gap-3 group hover:border-indigo-200 transition-all">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                        <img src="https://tjfqlutqsxhdraoraoyb.supabase.co/storage/v1/object/public/Menu-images/platform/payments/maya.png" alt="Maya" className="w-8 h-8 object-contain" referrerPolicy="no-referrer" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Maya</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="p-6 bg-indigo-50/50 rounded-3xl border border-indigo-100/50 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center text-white text-xs shadow-lg shadow-indigo-200">
                        <i className="fa-solid fa-info"></i>
                      </div>
                      <p className="text-[11px] font-bold text-indigo-900 uppercase tracking-tight">How to upgrade</p>
                    </div>
                    <p className="text-xs font-medium text-indigo-700 leading-relaxed">
                      1. Choose your preferred payment method above. <br/>
                      2. Send <span className="font-black">₱1,299</span> to our official accounts. <br/>
                      3. Click one of the support buttons to send your proof of payment. <br/>
                      4. Your account will be activated within <span className="font-black">15 minutes</span>.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-8 text-center">
                <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
                  Need help? <span className="text-indigo-600 cursor-pointer hover:underline" onClick={() => window.open('https://m.me/940288252493266', '_blank')}>Chat with a human</span>
                </p>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-slate-200/50 bg-white/50">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">© 2026 MYMENU.ASIA • ALL RIGHTS RESERVED</p>
      </footer>
      
      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.6s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        @keyframes slide-up { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-slide-up { animation: slide-up 0.8s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
      `}</style>
    </div>
  );
};

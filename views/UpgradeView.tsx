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
          <button 
            onClick={onLogout}
            className="px-5 py-2 bg-slate-900 text-white rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-900/10"
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center">
        {/* Hero Section */}
        <section className="w-full py-20 px-6 bg-white">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-left space-y-6 animate-fade-in">
              <div className="space-y-4">
                <div className="inline-block">
                  <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                    Your 24-hour trial has ended.
                  </h2>
                  <div className="h-1.5 w-20 bg-indigo-600 rounded-full mt-4" />
                </div>
                <div className="space-y-4">
                  <p className="text-slate-500 font-medium text-lg leading-relaxed max-w-2xl">
                    Your menu and settings are safely saved, but editing and QR ordering are currently disabled. Upgrade your account to continue using MyMenu.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-12 border-t border-slate-100">
              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.5em]">Platform Evolution</h3>
                <h4 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]">
                  The future of <br/> dining. Simple. Seamless.
                </h4>
                <p className="text-slate-500 font-medium text-base leading-relaxed max-w-xl">
                  MyMenu lets your customers scan a QR code at the table, view the menu, and order using their phone—no app needed.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow Section */}
        <section className="w-full py-24 px-6 bg-slate-50">
          <div className="max-w-4xl mx-auto space-y-16">
            <div className="text-left space-y-4">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em]">The Workflow</h3>
              <h4 className="text-3xl font-bold tracking-tight text-slate-900">Four Steps to Success.</h4>
              <p className="text-slate-500 font-medium text-sm">Modernize your hospitality workflow with precise integration.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                { id: '01', title: 'Create Menu', desc: 'Add your dishes, prices, and categories to your digital catalog.' },
                { id: '02', title: 'Generate QR Code', desc: 'Create unique digital identifiers for every table in your venue.' },
                { id: '03', title: 'Place QR on Table', desc: 'Print your custom codes and display them at physical table locations.' },
                { id: '04', title: 'Scan and Order', desc: 'Guests scan the table code to instantly see your menu and place orders.' }
              ].map((step) => (
                <div key={step.id} className="space-y-4 group">
                  <span className="text-4xl font-black text-slate-200 group-hover:text-indigo-600 transition-colors duration-500">{step.id}</span>
                  <h5 className="text-xl font-bold text-slate-900">{step.title}</h5>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Network */}
        <section className="w-full py-24 px-6 bg-white">
          <div className="max-w-4xl mx-auto space-y-16">
            <div className="text-left space-y-4">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em]">Trust Network</h3>
              <h4 className="text-3xl font-bold tracking-tight text-slate-900">Merchant Voices.</h4>
            </div>

            <div className="p-12 bg-slate-900 rounded-[3rem] text-white space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <i className="fa-solid fa-quote-right text-9xl"></i>
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">SEOUL</p>
              <p className="text-2xl md:text-3xl font-medium leading-relaxed italic">
                “Setup took 15 minutes. Our younger guests love the digital experience and the AI Concierge.”
              </p>
              <div className="pt-8 border-t border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center font-bold">MK</div>
                <div>
                  <p className="font-bold">Min-ji Kim</p>
                  <p className="text-xs text-slate-400">Han Cafe</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global Presence */}
        <section className="w-full py-24 px-6 bg-slate-50">
          <div className="max-w-4xl mx-auto space-y-16">
            <div className="text-left space-y-4">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em]">Global Presence</h3>
              <h4 className="text-3xl font-bold tracking-tight text-slate-900">Top countries using MyMenu.</h4>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { region: 'Philippines', growth: '+124%' },
                { region: 'South Korea', growth: '+82%' },
                { region: 'Singapore', growth: '+45%' },
                { region: 'United Arab Emirates', growth: '+38%' }
              ].map((item) => (
                <div key={item.region} className="p-8 bg-white rounded-3xl border border-slate-100 space-y-2">
                  <p className="font-bold text-slate-900">{item.region}</p>
                  <p className="text-xs font-black text-emerald-500 uppercase tracking-widest">{item.growth}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Demo */}
        <section className="w-full py-24 px-6 bg-white">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-4">
              <h3 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.5em]">Experience Demo</h3>
              <h4 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900">See it in action.</h4>
            </div>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <button 
                onClick={() => window.location.href = '/demo'}
                className="w-full md:w-auto px-12 py-5 bg-slate-900 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-black transition-all active:scale-95 shadow-xl shadow-slate-200"
              >
                Launch Demo Menu
              </button>
              <button 
                onClick={() => window.location.href = '/'}
                className="w-full md:w-auto px-12 py-5 bg-white text-slate-900 border-2 border-slate-100 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:border-slate-900 transition-all active:scale-95"
              >
                Create Your Menu
              </button>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Professional Plan */}
              <div className="p-10 rounded-[2.5rem] bg-slate-900 text-white border border-slate-900 shadow-2xl flex flex-col justify-between min-h-[550px]">
                <div>
                  <h4 className="text-[11px] font-black uppercase tracking-[0.3em] mb-8 text-indigo-400">Professional</h4>
                  <div className="mb-8">
                    <span className="text-5xl font-black tracking-tighter">₱499</span>
                    <span className="text-xs font-bold opacity-40 ml-2">/ one-time</span>
                  </div>
                  <p className="text-sm font-medium mb-10 text-slate-400 leading-relaxed">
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
                        <i className="fa-solid fa-circle-check text-indigo-400"></i>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <button 
                  onClick={() => setShowPaymentModal(true)}
                  className="w-full py-5 bg-white text-slate-900 rounded-2xl font-black uppercase text-[11px] tracking-widest mt-12 hover:bg-slate-100 transition-all active:scale-95"
                >
                  Get Lifetime Access
                </button>
              </div>

              {/* Enterprise Plan */}
              <div className="p-10 rounded-[2.5rem] bg-white text-slate-900 border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between min-h-[550px]">
                <div>
                  <h4 className="text-[11px] font-black uppercase tracking-[0.3em] mb-8 text-slate-400">Enterprise</h4>
                  <div className="mb-8">
                    <span className="text-5xl font-black tracking-tighter">Custom</span>
                  </div>
                  <p className="text-sm font-medium mb-10 text-slate-500 leading-relaxed">
                    For chains, franchises, and luxury hospitality groups.
                  </p>
                  <ul className="space-y-5">
                    {[
                      "Custom Domain",
                      "Custom Designer",
                      "Dedicated Support Node"
                    ].map((f, j) => (
                      <li key={j} className="flex items-center gap-3 text-[13px] font-bold">
                        <i className="fa-solid fa-circle-check text-emerald-500"></i>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <button 
                  onClick={() => window.location.href = 'mailto:support@mymenu.asia?subject=Enterprise%20Inquiry'}
                  className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase text-[11px] tracking-widest mt-12 hover:bg-black transition-all active:scale-95"
                >
                  Contact Us Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Support Hub / FAQ */}
        <section className="w-full py-24 px-6 bg-white">
          <div className="max-w-4xl mx-auto space-y-16">
            <div className="text-left space-y-4">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em]">Support Hub</h3>
              <h4 className="text-3xl font-bold tracking-tight text-slate-900">Questions & Answers.</h4>
            </div>

            <div className="space-y-4">
              {[
                "How does the ordering process work?",
                "Can I manage multiple restaurant branches?",
                "What payment methods are supported?",
                "Is there any hardware required?",
                "Can I customize the menu design?"
              ].map((q, i) => (
                <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors">
                  <span className="font-bold text-slate-700">{q}</span>
                  <i className="fa-solid fa-chevron-right text-slate-300 text-xs"></i>
                </div>
              ))}
            </div>

            <div className="p-10 bg-indigo-50 rounded-[2.5rem] border border-indigo-100 text-center space-y-6">
              <h5 className="text-xl font-bold text-slate-900">Still have questions?</h5>
              <p className="text-slate-500 text-sm">Our specialists are here to help you get started.</p>
              <button className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-indigo-100">
                Contact Support
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row justify-between gap-12">
            <div className="space-y-6 max-w-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white p-2">
                  <img src="https://tjfqlutqsxhdraoraoyb.supabase.co/storage/v1/object/public/Menu-images/platform/logo/logo.png" alt="MyMenu.asia Logo" className="w-full h-full object-contain" />
                </div>
                <h1 className="font-bold text-xl tracking-tight">mymenu.asia</h1>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Building intelligent digital infrastructure for modern hospitality across Asia and beyond.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <h6 className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Platform</h6>
                <ul className="space-y-2 text-sm text-slate-400 font-medium">
                  <li>Sandbox</li>
                  <li>Pricing</li>
                  <li>Investment</li>
                  <li>Enterprise</li>
                  <li>Shop</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h6 className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Resources</h6>
                <ul className="space-y-2 text-sm text-slate-400 font-medium">
                  <li>Careers</li>
                  <li>Guides</li>
                  <li>Case Studies</li>
                  <li>Help Center</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h6 className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Corporate</h6>
                <ul className="space-y-2 text-sm text-slate-400 font-medium">
                  <li>Privacy</li>
                  <li>Terms</li>
                  <li>Node Registry</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">© 2025 MYMENU.ASIA • PLATINUM DIGITAL CORE</p>
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Global Status: Operational</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Step 1: Payment Method Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-[3000] flex items-end justify-center font-jakarta">
          <div onClick={() => setShowPaymentModal(false)} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-fade-in" />
          <div className="w-full max-w-xl bg-white rounded-t-2xl p-10 animate-slide-up relative shadow-2xl border-t border-slate-100">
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
                  className="w-full p-6 rounded-2xl border border-slate-100 bg-slate-50 flex items-center gap-6 group hover:border-blue-200 hover:bg-blue-50 transition-all text-left"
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
                  className="w-full p-6 rounded-2xl border border-slate-100 bg-slate-50 flex items-center gap-6 group hover:border-emerald-200 hover:bg-emerald-50 transition-all text-left"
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
          <div className="w-full max-w-xl bg-white rounded-t-2xl p-10 animate-slide-up relative shadow-2xl border-t border-slate-100">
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
                  className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-100 flex items-center justify-center gap-4 hover:bg-indigo-700 transition-all"
                >
                  <i className="fa-brands fa-facebook-messenger text-xl"></i>
                  <span>Messenger</span>
                </button>
                <button 
                  onClick={() => window.location.href = 'mailto:support@mymenu.asia?subject=Pro%20Upgrade%20Receipt'}
                  className="w-full py-5 bg-slate-100 text-slate-900 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-4 hover:bg-slate-200 transition-all"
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

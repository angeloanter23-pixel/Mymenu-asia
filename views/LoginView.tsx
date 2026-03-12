import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { User } from '@supabase/supabase-js';

const LoginView: React.FC<{ 
  onBack: () => void; 
  onLoginSuccess: () => void;
  onShowTerms: () => void;
  onShowPrivacy: () => void;
  isDemo?: boolean;
  onDemoLogin?: () => void;
}> = ({ onBack, onLoginSuccess, onShowTerms, onShowPrivacy, isDemo, onDemoLogin }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
    });
  }, []);

  const handleGoogleLogin = async () => {
    let redirectUrl = typeof window !== 'undefined' && window.location.origin && window.location.origin !== 'null' 
      ? `${window.location.origin}/auth-callback` 
      : 'https://ais-dev-vq36wkzk5myyzjspsrxtyg-10111269819.asia-east1.run.app/auth-callback';

    if (window.location.hostname.includes('mymenu.asia')) {
        redirectUrl = 'https://www.mymenu.asia/auth-callback';
    }

    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: redirectUrl,
        queryParams: { prompt: 'select_account' }
      }
    });
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="fixed inset-0 z-[200] flex flex-col justify-end">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onBack} />
      <div className="bg-white w-full rounded-t-[2rem] p-6 pb-12 animate-slide-up shadow-2xl relative">
        <header className="flex justify-end mb-6">
          <button 
            onClick={onBack}
            className="text-slate-400 hover:text-slate-900 transition-all"
          >
            <i className="fa-solid fa-xmark text-2xl"></i>
          </button>
        </header>

        <div className="w-full max-w-md mx-auto space-y-10">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              {isDemo ? 'Demo Access' : 'Merchant Login'}
            </h2>
            <div className="w-12 h-1 bg-indigo-600"></div>
            <p className="text-slate-500 font-medium text-base">
              {isDemo ? 'Explore the admin dashboard in view-only mode.' : 'Sign in to manage your restaurant.'}
            </p>
          </div>

          <div className="space-y-6">
            {isDemo ? (
              <button 
                onClick={onDemoLogin}
                className="w-full h-14 bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-colors uppercase tracking-widest flex items-center justify-center gap-4 rounded-xl"
              >
                <span>Continue to demo</span>
                <i className="fa-solid fa-arrow-right text-sm"></i>
              </button>
            ) : user ? (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-bold text-slate-900">Welcome back</h3>
                  <p className="text-slate-500 font-medium text-base">You are logged in as <br/><span className="font-bold text-slate-900">{user.email}</span></p>
                </div>
                <button 
                  onClick={onLoginSuccess} 
                  className="w-full h-14 bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-colors uppercase tracking-widest flex items-center justify-center gap-4 rounded-xl"
                >
                  <span>Continue</span>
                  <i className="fa-solid fa-arrow-right text-sm"></i>
                </button>
                <button 
                  onClick={async () => { await supabase.auth.signOut(); setUser(null); }} 
                  className="w-full text-slate-400 text-xs font-bold hover:text-slate-900 transition-colors uppercase tracking-widest"
                >
                  Log in with another account
                </button>
              </div>
            ) : (
              <button 
                onClick={handleGoogleLogin}
                className="w-full h-14 bg-white border-2 border-slate-100 text-slate-900 font-bold text-sm hover:bg-slate-50 transition-colors uppercase tracking-widest flex items-center justify-center gap-4 rounded-xl"
              >
                <i className="fa-brands fa-google text-lg"></i>
                <span>Sign in with Google</span>
              </button>
            )}
            
            <p className="text-xs text-slate-400 text-center leading-relaxed">
              By signing in, you agree to our <button onClick={onShowTerms} className="underline text-slate-600 hover:text-slate-900">Terms & Conditions</button> and <button onClick={onShowPrivacy} className="underline text-slate-600 hover:text-slate-900">Privacy Policy</button>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginView;

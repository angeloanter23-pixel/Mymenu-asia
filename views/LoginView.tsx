import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { User } from '@supabase/supabase-js';

const LoginView: React.FC<{ onBack: () => void; onLoginSuccess: () => void }> = ({ onBack, onLoginSuccess }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
    });
  }, []);

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/admin`,
        queryParams: { prompt: 'select_account' }
      }
    });
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="fixed inset-0 bg-white z-[200] flex flex-col font-jakarta selection:bg-slate-100">
      <header className="flex items-center justify-between p-6">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.href = '/'}>
          <div className="w-10 h-10 rounded-xl bg-white shadow-[inset_2px_2px_4px_rgba(0,0,0,0.1),inset_-2px_-2px_4px_rgba(255,255,255,0.9)] flex items-center justify-center p-1.5">
            <img src="https://tjfqlutqsxhdraoraoyb.supabase.co/storage/v1/object/public/Menu-images/platform/logo/logo.png" alt="MyMenu.asia Logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-bold text-[18px] tracking-tight text-slate-900">mymenu.asia</span>
        </div>
        <button 
          onClick={onBack}
          className="flex items-center gap-3 text-slate-400 hover:text-slate-900 transition-colors group"
        >
          <span className="text-sm font-bold uppercase tracking-widest">Close</span>
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 group-hover:bg-slate-100 transition-colors">
            <i className="fa-solid fa-xmark text-sm"></i>
          </div>
        </button>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md space-y-10">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              Merchant Login
            </h2>
            <div className="w-12 h-1 bg-indigo-600"></div>
            <p className="text-slate-500 font-medium text-base">
              Sign in to manage your restaurant.
            </p>
          </div>

          <div className="space-y-6">
            {user ? (
              <div className="space-y-6">
                <p className="text-slate-500 font-medium text-base">You were previously logged in as <span className="font-bold text-slate-900">{user.email}</span></p>
                <button 
                  onClick={onLoginSuccess} 
                  className="w-full h-14 bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-colors uppercase tracking-widest flex items-center justify-center gap-4"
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginView;

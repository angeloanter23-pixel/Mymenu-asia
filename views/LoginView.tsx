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
        queryParams: {
          prompt: 'select_account'
        }
      }
    });
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-jakarta">
      <div className="w-full max-w-[400px] bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center">
        {user ? (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Welcome back</h2>
            <p className="text-slate-500 text-sm">You were previously logged in as <span className="font-bold text-slate-900">{user.email}</span></p>
            <button 
              onClick={onLoginSuccess} 
              className="w-full h-[56px] bg-slate-900 text-white rounded-full font-bold text-[15px] shadow-lg hover:bg-slate-800 transition-all"
            >
              Continue
            </button>
            <button 
              onClick={async () => { await supabase.auth.signOut(); setUser(null); }} 
              className="text-slate-400 text-xs font-bold hover:text-slate-900 transition-colors uppercase tracking-widest"
            >
              Log in with another account
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Create your menu</h2>
            <button 
              onClick={handleGoogleLogin} 
              className="w-full h-[56px] bg-white border border-slate-200 rounded-full font-bold text-[15px] text-slate-900 shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-3"
            >
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" />
              Continue with Google
            </button>
          </div>
        )}
        <button onClick={onBack} className="mt-8 text-slate-300 text-[10px] font-bold hover:text-slate-900 transition-colors uppercase tracking-[0.4em]">
          Return Home
        </button>
      </div>
    </div>
  );
};

export default LoginView;

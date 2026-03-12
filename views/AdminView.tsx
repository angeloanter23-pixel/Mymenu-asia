import React, { useState, useEffect } from 'react';
import AdminDashboard from './admin/AdminDashboard';
import { RestaurantNameEditor } from '../components/RestaurantNameEditor';
import { DebugAccountView } from './DebugAccountView';
import LoginView from './LoginView';
import { MenuItem, Category, Feedback, SalesRecord } from '../types';
import * as MenuService from '../services/menuService';
import { supabase } from '../lib/supabase';

interface AdminViewProps {
  menuItems: MenuItem[];
  setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
  categories: Category[];
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
  feedbacks: Feedback[];
  setFeedbacks: React.Dispatch<React.SetStateAction<Feedback[]>>;
  salesHistory: SalesRecord[];
  setSalesHistory: React.Dispatch<React.SetStateAction<SalesRecord[]>>;
  adminCreds: any;
  setAdminCreds: React.Dispatch<React.SetStateAction<any>>;
  onExit: () => void;
  onLogoUpdate: (logo: string | null) => void;
  onThemeUpdate: (theme: any) => void;
  appTheme: any; 
  onOpenFAQ?: () => void;
  onBackToMenu?: () => void;
  onNavigateToCreateMenu: () => void;
  onNavigateToCreateRestaurant: (userId: string, email: string) => void;
  onLoginSuccess: (restaurantId: string, restaurantName: string) => void;
  isDemo?: boolean;
}

const AdminView: React.FC<AdminViewProps> = ({ 
  menuItems, setMenuItems, categories, setCategories, feedbacks, setFeedbacks, salesHistory, setSalesHistory, adminCreds, setAdminCreds, onExit, onLogoUpdate, onThemeUpdate, appTheme, onOpenFAQ, onBackToMenu, onNavigateToCreateMenu, onNavigateToCreateRestaurant, onLoginSuccess, isDemo
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(isDemo || false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [hasRestaurant, setHasRestaurant] = useState<boolean | null>(null);
  const [hasConfirmedAccount, setHasConfirmedAccount] = useState(() => {
    return sessionStorage.getItem('hasConfirmedAccount') === 'true';
  });
  const [hasCheckedSession, setHasCheckedSession] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        setUserEmail(session.user.email || null);
        setUserId(session.user.id || null);
        const restaurant = await MenuService.getRestaurantByOwnerId(session.user.id);
        setHasRestaurant(!!restaurant);
        setIsAuthenticated(true);
      }
      setHasCheckedSession(true);
    };
    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session) {
        setUserEmail(session.user.email || null);
        setUserId(session.user.id || null);
        const restaurant = await MenuService.getRestaurantByOwnerId(session.user.id);
        setHasRestaurant(!!restaurant);
        if (event === 'SIGNED_IN') {
          setIsAuthenticated(true);
        }
      } else {
        setIsAuthenticated(false);
        setUserEmail(null);
        setUserId(null);
        setHasRestaurant(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    try {
      let redirectUrl = typeof window !== 'undefined' && window.location.origin && window.location.origin !== 'null' 
        ? `${window.location.origin}/admin` 
        : 'https://ais-dev-vq36wkzk5myyzjspsrxtyg-10111269819.asia-east1.run.app/admin';

      if (window.location.hostname.includes('mymenu.asia')) {
          redirectUrl = 'https://www.mymenu.asia/admin';
      }

      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl
        }
      });
      if (error) throw error;
    } catch (e: any) {
      console.error("Login failed", e.message);
    }
  };

  const handleConfirmAccount = () => {
    setHasConfirmedAccount(true);
    sessionStorage.setItem('hasConfirmedAccount', 'true');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsAuthenticated(false);
    sessionStorage.removeItem('hasConfirmedAccount');
    window.location.href = '/';
  };

  if (!hasCheckedSession) {
    return (
      <div className="fixed inset-0 bg-white z-[200] flex flex-col items-center justify-center font-jakarta">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
        </div>
        <p className="mt-6 text-slate-400 font-bold uppercase tracking-widest text-xs animate-pulse">Initializing</p>
      </div>
    );
  }

  if (isAuthenticated) {
    if (hasRestaurant === false) {
      if (window.location.pathname !== '/create-restaurant') {
        onNavigateToCreateRestaurant(userId || '', userEmail || '');
      }
      return (
        <RestaurantNameEditor 
          userId={userId || ''}
          email={userEmail || ''}
          onComplete={() => {
            setHasRestaurant(true);
            setHasConfirmedAccount(true);
            window.history.pushState(null, '', '/admin');
          }} 
        />
      );
    }

    return (
      <AdminDashboard 
        onLogout={handleLogout} 
        menuItems={menuItems} setMenuItems={setMenuItems} 
        categories={categories} setCategories={setCategories}
        feedbacks={feedbacks} setFeedbacks={setFeedbacks}
        salesHistory={salesHistory} setSalesHistory={setSalesHistory}
        adminCreds={adminCreds} setAdminCreds={setAdminCreds}
        onLogoUpdate={onLogoUpdate}
        onThemeUpdate={onThemeUpdate}
        appTheme={appTheme} 
        onOpenFAQ={onOpenFAQ}
        onNavigateToCreateMenu={onNavigateToCreateMenu}
        onExit={onExit}
        initialUserId={userId}
        initialUserEmail={userEmail}
      />
    );
  }

  return (
    <LoginView 
      onBack={onBackToMenu || (() => window.location.href = '/')}
      onLoginSuccess={() => window.location.href = '/admin'}
      onShowTerms={() => {}}
      onShowPrivacy={() => {}}
      isDemo={isDemo}
      onDemoLogin={() => {
        setUserId('0016aebe-a2fa-4914-b7c7-83bd5f0c84d0');
        setUserEmail('demo@mymenu.asia');
        setIsAuthenticated(true); 
      }}
    />
  );
};

export { AdminView as default };
import React, { useState, useEffect } from 'react';
import AdminMenu from './AdminMenu';
import AdminAnalytics from './AdminAnalytics';
import AdminQR from './AdminQR';
import AdminSettings from './AdminSettings';
import AdminOrders from './AdminOrders';
import AdminLegal from './AdminLegal';
import AdminAbout from './AdminAbout';
import AdminApps from './AdminApps';
import DebugDataView from './DebugDataView';
import { QuickSetupWizard } from '../../components/QuickSetupWizard';
import { DemoOrderModal } from '../../components/DemoOrderModal';
import { UpgradeView } from '../UpgradeView';
import { MenuItem, Category, Feedback, SalesRecord } from '../../types';
import * as MenuService from '../../services/menuService';
import { supabase } from '../../lib/supabase';

type AdminTab = 'menu' | 'analytics' | 'qr' | 'settings' | 'orders' | 'apps' | 'setup-wizard';
type SettingsSubTab = 'general' | 'about' | 'terms' | 'privacy' | 'debug';

interface AdminDashboardProps {
  onLogout: () => void;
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
  onLogoUpdate: (logo: string | null) => void;
  onThemeUpdate: (theme: any) => void;
  appTheme: any;
  onOpenFAQ?: () => void;
  onNavigateToCreateMenu: () => void;
  onExit: () => void;
  initialUserId?: string | null;
  initialUserEmail?: string | null;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  onLogout, menuItems, setMenuItems, categories, setCategories, feedbacks, setFeedbacks, salesHistory, setSalesHistory, adminCreds, setAdminCreds, onLogoUpdate, onThemeUpdate, appTheme, onOpenFAQ, onNavigateToCreateMenu, onExit, initialUserId, initialUserEmail 
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>(() => {
    const hash = window.location.hash.replace('#', '');
    return (hash === 'menu' || hash === 'qr') ? hash as AdminTab : 'menu';
  });
  const [settingsSubTab, setSettingsSubTab] = useState<SettingsSubTab>('general');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeAlertCount, setActiveAlertCount] = useState(0);
  const [menuId, setMenuId] = useState<number | null>(null);
  const [showRestrictModal, setShowRestrictModal] = useState(false);
  const [restrictModalContent, setRestrictModalContent] = useState({ title: '', message: '' });
  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isTrialExpired, setIsTrialExpired] = useState(false);
  const [showSetupWizard, setShowSetupWizard] = useState(false);
  const [accountType, setAccountType] = useState<'demo' | 'trial' | 'pro'>('demo');
  const [trialDaysLeft, setTrialDaysLeft] = useState<number | null>(null);
  const [trialEndDate, setTrialEndDate] = useState<Date | null>(null);
  const [trialTimeLeft, setTrialTimeLeft] = useState<string>('');
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showTrialExpiredModal, setShowTrialExpiredModal] = useState(false);
  const [upgradeStep, setUpgradeStep] = useState<'pricing' | 'payment' | 'contact'>('pricing');
  
  useEffect(() => {
    if (isTrialExpired) {
        setShowUpgradeModal(true);
    }
  }, [isTrialExpired]);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'menu' || hash === 'qr') {
        window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  useEffect(() => {
    if (!trialEndDate) return;
    
    const updateCountdown = () => {
      const now = new Date();
      const diff = trialEndDate.getTime() - now.getTime();
      if (diff <= 0) {
        setTrialTimeLeft('0d 0h 0m 0s');
        setIsTrialExpired(true);
        return false;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / 1000 / 60) % 60);
      const s = Math.floor((diff / 1000) % 60);
      setTrialTimeLeft(d > 0 ? `${d}d ${h}h ${m}m ${s}s` : `${h}h ${m}m ${s}s`);
      return true;
    };

    updateCountdown(); // Run immediately
    const interval = setInterval(() => {
      if (!updateCountdown()) {
        clearInterval(interval);
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, [trialEndDate]);

  useEffect(() => {
    const fetchUserAndRestaurant = async () => {
      let userEmail = initialUserEmail;
      let userId = initialUserId;

      if (!userId) {
          const { data: { user } } = await supabase.auth.getUser();
          if (user) {
              userEmail = user.email || null;
              userId = user.id;
          }
      }

      if (userId && userEmail) {
        setCurrentUserEmail(userEmail);
        setCurrentUserId(userId);
        
        let foundRestaurantId = null;
        let userRole = 'super-admin';

        // 1. Check if user is an owner
        const ownerRestaurant = await MenuService.getRestaurantByOwnerId(userId);
        if (ownerRestaurant) {
            foundRestaurantId = ownerRestaurant.id;
            const dbAccountType = ownerRestaurant.account_type?.toLowerCase();
            setAccountType(dbAccountType === 'demo' ? 'demo' : dbAccountType === 'trial' ? 'trial' : 'pro');
            
            // Check trial status
            const trialEnd = ownerRestaurant.trial_end_at ? new Date(ownerRestaurant.trial_end_at) : null;
            const now = new Date();
            if (dbAccountType === 'trial' && trialEnd) {
                setTrialEndDate(trialEnd);
                const diffTime = trialEnd.getTime() - now.getTime();
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                setTrialDaysLeft(diffDays > 0 ? diffDays : 0);
                if (diffDays <= 0) {
                    setIsTrialExpired(true);
                }
            }
        } else {
            // 2. Check if user is staff (public.users table)
            const { data: publicUsers } = await supabase
              .from('users')
              .select('restaurant_id, role')
              .eq('email', userEmail)
              .limit(1);
            
            if (publicUsers && publicUsers.length > 0 && publicUsers[0].restaurant_id) {
                foundRestaurantId = publicUsers[0].restaurant_id;
                userRole = publicUsers[0].role;

                // Fetch the restaurant to get account_type and trial info
                const { data: restData } = await supabase.from('restaurants').select('*').eq('id', foundRestaurantId).single();
                if (restData) {
                    const dbAccountType = restData.account_type?.toLowerCase();
                    setAccountType(dbAccountType === 'demo' ? 'demo' : dbAccountType === 'trial' ? 'trial' : 'pro');
                    
                    const trialEnd = restData.trial_end_at ? new Date(restData.trial_end_at) : null;
                    const now = new Date();
                    if (dbAccountType === 'trial' && trialEnd) {
                        setTrialEndDate(trialEnd);
                        const diffTime = trialEnd.getTime() - now.getTime();
                        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                        setTrialDaysLeft(diffDays > 0 ? diffDays : 0);
                        if (diffDays <= 0) {
                            setIsTrialExpired(true);
                        }
                    }
                }
            }
        }
        
        if (foundRestaurantId) {
          setRestaurantId(foundRestaurantId);
          setAdminCreds(prev => ({ ...prev, role: userRole, email: userEmail }));
        } else {
          if (userEmail !== 'demo1@mymenu') {
            setShowSetupWizard(true);
          } else {
            setAccountType('demo');
            setRestaurantId('aeec6204-496e-46c4-adfb-ba154fa92153');
          }
        }
      }
    };
    fetchUserAndRestaurant();
  }, [initialUserId, initialUserEmail]);

  useEffect(() => {
    if (!restaurantId || restaurantId === "undefined") return;
    refreshAllData();
    
    const orderChannel = supabase.channel('admin-sidebar-sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders', filter: `restaurant_id=eq.${restaurantId}` }, () => {
        checkActiveAlerts();
      })
      .subscribe();
    
    checkActiveAlerts();
    return () => { supabase.removeChannel(orderChannel); };
  }, [restaurantId]);

  const checkActiveAlerts = async () => {
    if (!restaurantId) return;
    try {
      const { data } = await supabase
        .from('orders')
        .select('id')
        .eq('restaurant_id', restaurantId)
        .in('order_status', ['Pending', 'Preparing', 'Serving']);
      setActiveAlertCount(data?.length || 0);
    } catch (e) {}
  };

  const refreshAllData = async () => {
    if (!restaurantId || restaurantId === "undefined") return;
    try {
      const [cloudMenu, cloudFeedbacks] = await Promise.all([
        MenuService.getMenuByRestaurantId(restaurantId),
        MenuService.getFeedbacks(restaurantId)
      ]);

      if (cloudMenu) {
        setMenuId(cloudMenu.menu_id);
        setMenuItems(cloudMenu.items || []);
        setCategories(cloudMenu.categories || []);
      }
      
      setFeedbacks(cloudFeedbacks);

    } catch (err: any) {
      console.error("Refresh failed", err);
    }
  };

  const mainNav: { id: AdminTab; icon: string; label: string }[] = [
    { id: 'menu', icon: 'fa-utensils', label: 'Menu Editor' },
    { id: 'orders', icon: 'fa-message', label: 'Console' },
    { id: 'analytics', icon: 'fa-chart-pie', label: 'Stats' },
    { id: 'qr', icon: 'fa-qrcode', label: 'QR and Tables' },
  ];

  const appsNav: { id: AdminTab; icon: string; label: string }[] = [
    { id: 'apps', icon: 'fa-cubes', label: 'Apps' },
  ];

  const settingsNav: { id: AdminTab; icon: string; label: string }[] = [
    { id: 'settings', icon: 'fa-gears', label: 'Site Settings' }
  ];

  const isDemoUser = currentUserEmail === 'demo1@mymenu' || accountType === 'demo';

  const triggerRestrictModal = (title: string, message: string) => {
    setRestrictModalContent({ title, message });
    setShowRestrictModal(true);
  };

  const renderNavButton = (config: any) => (
    <button 
      key={config.id}
      onClick={() => { 
        if (config.id === 'exit-demo') {
            onLogout();
            onExit();
            return;
        }
        if (config.id === 'setup-wizard') {
            setShowSetupWizard(true);
            return;
        }
        setActiveTab(config.id); 
        setSettingsSubTab('general'); 
        setIsSidebarOpen(false); 
      }}
      className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-bold transition-all group mb-1 text-left ${activeTab === config.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
    >
      <i className={`fa-solid ${config.icon} text-base transition-colors ${activeTab === config.id ? 'text-white' : 'text-slate-500 group-hover:text-indigo-400'}`}></i> 
      <div className="flex-1 flex items-center justify-between">
        <span className="uppercase tracking-widest text-[11px] font-bold">{config.label}</span>
        {config.id === 'orders' && activeAlertCount > 0 && (
          <span className="bg-[#FF3B30] text-white text-[9px] font-black px-2 py-0.5 rounded-full animate-pulse">{activeAlertCount}</span>
        )}
      </div>
    </button>
  );

  if (isDemoUser) {
    if (!settingsNav.find(n => n.id === 'exit-demo' as any)) {
        settingsNav.push({ id: 'exit-demo' as any, icon: 'fa-door-open', label: 'Exit Demo' });
    }
  }

  const renderContent = () => {
    if (isTrialExpired && activeTab === 'menu') {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-white rounded-2xl shadow-sm border border-slate-100">
                <i className="fa-solid fa-lock text-4xl text-rose-500 mb-4"></i>
                <h2 className="text-2xl font-black text-slate-900 mb-2">Trial Expired</h2>
                <p className="text-slate-500 mb-6">Your trial period has ended. Please purchase a Pro plan to continue managing your menu.</p>
                <button 
                    onClick={() => setShowUpgradeModal(true)}
                    className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest"
                >
                    Purchase Pro Plan
                </button>
            </div>
        );
    }
    switch (activeTab) {
      case 'menu': return <AdminMenu onCreateMenu={onNavigateToCreateMenu} isDemo={isDemoUser} items={menuItems} setItems={setMenuItems} cats={categories} setCats={setCategories} menuId={menuId} restaurantId={restaurantId} onOpenFAQ={onOpenFAQ} />;
      case 'analytics': return <AdminAnalytics restaurantId={restaurantId} feedbacks={feedbacks} setFeedbacks={setFeedbacks} salesHistory={salesHistory} setSalesHistory={setSalesHistory} menuItems={menuItems} appTheme={appTheme} onThemeUpdate={onThemeUpdate} isDemo={isDemoUser} onRestrict={triggerRestrictModal} />;
      case 'qr': return <AdminQR restaurantId={restaurantId} isDemo={isDemoUser} onRestrict={triggerRestrictModal} />;
      case 'orders': return <AdminOrders restaurantId={restaurantId} isDemo={isDemoUser} onRestrict={triggerRestrictModal} />;
      case 'apps': return <AdminApps restaurantId={restaurantId} isDemo={isDemoUser} onRestrict={triggerRestrictModal} />;
      case 'settings':
        return (
          <div className="animate-fade-in space-y-6">
            {settingsSubTab === 'general' && (
              <AdminSettings 
                restaurantId={restaurantId}
                userId={currentUserId}
                userEmail={currentUserEmail}
                onLogout={onLogout} 
                adminCreds={adminCreds} 
                setAdminCreds={setAdminCreds} 
                onThemeUpdate={onThemeUpdate} 
                onSubTabChange={(sub) => setSettingsSubTab(sub as SettingsSubTab)}
                isDemo={isDemoUser}
                onRestrict={triggerRestrictModal}
              />
            )}
            {settingsSubTab === 'about' && <AdminAbout restaurantId={restaurantId} onBack={() => setSettingsSubTab('general')} isDemo={isDemoUser} onRestrict={triggerRestrictModal} />}
            {settingsSubTab === 'terms' && <AdminLegal restaurantId={restaurantId} initialDocType="terms" onBack={() => setSettingsSubTab('general')} isDemo={isDemoUser} onRestrict={triggerRestrictModal} />}
            {settingsSubTab === 'privacy' && <AdminLegal restaurantId={restaurantId} initialDocType="privacy" onBack={() => setSettingsSubTab('general')} isDemo={isDemoUser} onRestrict={triggerRestrictModal} />}
            {settingsSubTab === 'debug' && <DebugDataView restaurantId={restaurantId} userId={currentUserId} />}
          </div>
        );
      default: return null;
    }
  };

  const currentTabLabel = activeTab === 'qr' ? 'QR and Tables' : (mainNav.find(n => n.id === activeTab) || appsNav.find(n => n.id === activeTab) || settingsNav.find(n => n.id === activeTab))?.label || 'Dashboard';

  if (showSetupWizard && currentUserId && currentUserEmail) {
    return (
      <QuickSetupWizard 
        userId={currentUserId}
        email={currentUserEmail}
        onComplete={(nextAction) => {
          setShowSetupWizard(false);
          if (nextAction) {
              window.location.hash = nextAction;
          }
          window.location.reload();
        }} 
      />
    );
  }

  if (isTrialExpired) {
    return <UpgradeView onLogout={onLogout} isExpired={true} title="Your 24-hour trial has ended." subtitle="Your menu and settings are safely saved, but editing and QR ordering are currently disabled. Upgrade your account to continue using MyMenu." />;
  }

  if (showUpgradeModal) {
    return <UpgradeView onLogout={onLogout} onBack={() => setShowUpgradeModal(false)} isExpired={false} title="Upgrade your plan" subtitle="Choose the plan that fits your business needs." />;
  }

  return (
    <div className="flex h-screen w-full bg-[#F2F2F7] overflow-hidden font-jakarta">
      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="lg:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[90]" />}
      <aside className={`fixed lg:static inset-y-0 left-0 w-80 bg-[#0f172a] h-full flex flex-col z-[100] transition-transform duration-500 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-8 pb-4 shrink-0">
          <div className="flex items-center gap-3 mb-10 cursor-pointer" onClick={() => window.location.href = '/'}>
            <div className="w-10 h-10 rounded-xl bg-white shadow-[inset_2px_2px_4px_rgba(0,0,0,0.1),inset_-2px_-2px_4px_rgba(255,255,255,0.9)] flex items-center justify-center p-1.5">
              <img src="https://tjfqlutqsxhdraoraoyb.supabase.co/storage/v1/object/public/Menu-images/platform/logo/logo.png" alt="MyMenu.asia Logo" className="w-full h-full object-contain" />
            </div>
            <h1 className="font-bold text-[20px] text-white tracking-tight">mymenu.asia</h1>
          </div>
          
          <nav className="space-y-6 overflow-y-auto no-scrollbar max-h-[70vh]">
            <div>
               <p className="px-4 text-[9px] font-black text-slate-500 uppercase tracking-widest mb-3">Management</p>
               {mainNav.map(n => renderNavButton(n))}
            </div>

            <div>
               <p className="px-4 text-[9px] font-black text-slate-500 uppercase tracking-widest mb-3">Utilities</p>
               {appsNav.map(n => renderNavButton(n))}
            </div>

            <div>
               <p className="px-4 text-[9px] font-black text-slate-500 uppercase tracking-widest mb-3">Preferences</p>
               {settingsNav.map(n => renderNavButton(n))}
            </div>
          </nav>
        </div>
        <div className="mt-auto p-6 space-y-3">
            <button onClick={onLogout} className="w-full py-4 bg-slate-800 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest border border-slate-700 hover:bg-rose-600 transition-all">Sign Out</button>
        </div>
      </aside>
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/40 h-24 flex items-center justify-between px-6 md:px-12 shrink-0">
          <div className="flex items-center gap-6">
             <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden w-11 h-11 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-sm"><i className="fa-solid fa-bars-staggered text-sm"></i></button>
             <h2 className="text-lg font-black tracking-tight text-slate-900 uppercase">{currentTabLabel}</h2>
          </div>
          <div className="flex items-center gap-4">
            {accountType === 'trial' && (
               <div className="hidden md:flex bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-xl items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
                     <i className="fa-solid fa-clock text-[10px]"></i>
                  </div>
                  <div className="flex flex-col">
                     <span className="text-[9px] font-black text-rose-400 uppercase tracking-widest leading-none">Trial</span>
                     <span className="text-xs font-black text-rose-600 leading-none mt-1">{trialTimeLeft}</span>
                  </div>
               </div>
            )}
            <button 
                onClick={() => setShowUpgradeModal(true)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${
                    accountType === 'demo' ? 'bg-slate-100 text-slate-600' :
                    accountType === 'trial' ? 'bg-slate-900 text-white hover:bg-slate-800' :
                    'bg-emerald-100 text-emerald-600'
                }`}
            >
                {accountType === 'demo' ? 'Demo' : accountType === 'trial' ? `Trial: ${trialTimeLeft}` : 'Pro'}
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto no-scrollbar bg-[#F2F2F7] p-4 md:p-8">{renderContent()}</main>
      </div>

      {showRestrictModal && (
        <DemoOrderModal 
          title={restrictModalContent.title}
          message={restrictModalContent.message}
          onClose={() => setShowRestrictModal(false)}
          onUnderstand={() => setShowRestrictModal(false)}
          onCreateMenu={onNavigateToCreateMenu}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
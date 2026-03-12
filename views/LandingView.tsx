import React, { useState, useEffect, Suspense, lazy } from 'react';
import { LandingNav } from '../landing-page/LandingNav';
import { HeroSection } from '../landing-page/HeroSection';
import { LandingMenu } from '../landing-page/LandingMenu';
import { LandingOverlay } from '../landing-page/LandingOverlay';

const BlueprintStepper = lazy(() => import('../landing-page/BlueprintStepper'));
const FeedbackSection = lazy(() => import('../landing-page/FeedbackSection'));
const LibrarySection = lazy(() => import('../landing-page/LibrarySection'));
const LandingFaq = lazy(() => import('../landing-page/LandingFaq'));
const LandingFooter = lazy(() => import('../landing-page/LandingFooter'));

// Informational Content Components
const AboutSection = lazy(() => import('../landing-page/AboutSection'));
const PricingSection = lazy(() => import('../landing-page/PricingSection'));
const ContactSection = lazy(() => import('../landing-page/ContactSection'));
const TermsSection = lazy(() => import('../landing-page/TermsSection'));
const InvestmentSection = lazy(() => import('../landing-page/InvestmentSection'));
const ShopSection = lazy(() => import('../landing-page/ShopSection'));
const EnterpriseSection = lazy(() => import('../landing-page/EnterpriseSection'));
const CareersSection = lazy(() => import('../landing-page/CareersSection'));
const GuidesSection = lazy(() => import('../landing-page/GuidesSection'));
const CaseStudiesSection = lazy(() => import('../landing-page/CaseStudiesSection'));
const HelpCenterSection = lazy(() => import('../landing-page/HelpCenterSection'));
const PrivacySection = lazy(() => import('../landing-page/PrivacySection'));
const NodeRegistrySection = lazy(() => import('../landing-page/NodeRegistrySection'));
const ComplianceSection = lazy(() => import('../landing-page/ComplianceSection'));
import { ViewState } from '../types';

interface LandingViewProps {
  initialOverlay?: string | null;
  onOverlayChange?: (overlay: string | null) => void;
  onStart: () => void;
  onCreateMenu: () => void;
  onImportMenu: (config: any) => void;
  onMenuClick: () => void;
  onAffiliateAuth: () => void;
  onAdminAuth: () => void;
  navigateTo: (view: ViewState) => void;
}

const LandingView: React.FC<LandingViewProps> = ({ initialOverlay, onOverlayChange, onStart, onCreateMenu, onAffiliateAuth, onAdminAuth, navigateTo }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeOverlay, setActiveOverlay] = useState<string | null>(initialOverlay || null);

  useEffect(() => {
    setActiveOverlay(initialOverlay || null);
  }, [initialOverlay]);

  const handleOverlayChange = (overlay: string | null) => {
    setActiveOverlay(overlay);
    if (onOverlayChange) {
      onOverlayChange(overlay);
    }
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white font-jakarta text-slate-900 selection:bg-orange-100 overflow-x-hidden scroll-smooth">
      <LandingNav isScrolled={isScrolled} onOpenMenu={() => setIsMenuOpen(true)} />
      
      <LandingMenu 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        onSelect={(id) => {
          if (id === 'login') {
            onOverlayChange(null);
            navigateTo('login');
          } else {
            handleOverlayChange(id);
          }
        }}
      />

      <HeroSection onStart={onStart} onCreateMenu={onCreateMenu} onAffiliateAuth={onAffiliateAuth} />
      
      <Suspense fallback={<div className="h-64">Loading...</div>}>
        <BlueprintStepper />
        <FeedbackSection />
        <LibrarySection />
        <LandingFaq onContactClick={() => handleOverlayChange('contact')} />
        <LandingFooter 
          onStart={onStart} 
          onCreateMenu={onCreateMenu} 
          onInvestmentClick={() => handleOverlayChange('investment')}
          onCareerClick={() => handleOverlayChange('careers')}
          onShopClick={() => handleOverlayChange('shop')}
          onEnterpriseClick={() => handleOverlayChange('enterprise')}
          onGuidesClick={() => handleOverlayChange('guides')}
          onCaseStudiesClick={() => handleOverlayChange('case-studies')}
          onHelpCenterClick={() => handleOverlayChange('help-center')}
          onPrivacyClick={() => handleOverlayChange('privacy')}
          onTermsClick={() => handleOverlayChange('terms')}
          onNodeRegistryClick={() => handleOverlayChange('node-registry')}
          onComplianceClick={() => handleOverlayChange('compliance')}
        />
      </Suspense>

      {/* Detail Overlays */}
      <LandingOverlay 
        isOpen={activeOverlay === 'pricing'} 
        onClose={() => handleOverlayChange(null)} 
      >
        <PricingSection />
      </LandingOverlay>

      <LandingOverlay 
        isOpen={activeOverlay === 'shop'} 
        onClose={() => handleOverlayChange(null)} 
      >
        <ShopSection />
      </LandingOverlay>

      <LandingOverlay 
        isOpen={activeOverlay === 'about'} 
        onClose={() => handleOverlayChange(null)} 
      >
        <AboutSection />
      </LandingOverlay>

      <LandingOverlay 
        isOpen={activeOverlay === 'contact'} 
        onClose={() => handleOverlayChange(null)} 
      >
        <ContactSection />
      </LandingOverlay>

      <LandingOverlay 
        isOpen={activeOverlay === 'terms'} 
        onClose={() => handleOverlayChange(null)} 
      >
        <TermsSection />
      </LandingOverlay>

      <LandingOverlay 
        isOpen={activeOverlay === 'investment'} 
        onClose={() => handleOverlayChange(null)} 
      >
        <InvestmentSection />
      </LandingOverlay>

      <LandingOverlay 
        isOpen={activeOverlay === 'enterprise'} 
        onClose={() => handleOverlayChange(null)} 
      >
        <EnterpriseSection />
      </LandingOverlay>

      <LandingOverlay 
        isOpen={activeOverlay === 'careers'} 
        onClose={() => handleOverlayChange(null)} 
      >
        <CareersSection />
      </LandingOverlay>

      <LandingOverlay 
        isOpen={activeOverlay === 'guides'} 
        onClose={() => handleOverlayChange(null)} 
      >
        <GuidesSection />
      </LandingOverlay>

      <LandingOverlay 
        isOpen={activeOverlay === 'case-studies'} 
        onClose={() => handleOverlayChange(null)} 
      >
        <CaseStudiesSection />
      </LandingOverlay>

      <LandingOverlay 
        isOpen={activeOverlay === 'help-center'} 
        onClose={() => handleOverlayChange(null)} 
      >
        <HelpCenterSection />
      </LandingOverlay>

      <LandingOverlay 
        isOpen={activeOverlay === 'privacy'} 
        onClose={() => handleOverlayChange(null)} 
      >
        <PrivacySection />
      </LandingOverlay>

      <LandingOverlay 
        isOpen={activeOverlay === 'node-registry'} 
        onClose={() => handleOverlayChange(null)} 
      >
        <NodeRegistrySection />
      </LandingOverlay>
    </div>
  );
};

export default LandingView;
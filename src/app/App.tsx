import { useState } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { LoginScreen } from './components/LoginScreen';
import { RegisterScreen } from './components/RegisterScreen';
import { HomeScreen } from './components/HomeScreen';
import { MerchantDetailScreen } from './components/MerchantDetailScreen';
import { LiveQueueTracker } from './components/LiveQueueTracker';
import { DigitalTicketScreen } from './components/DigitalTicketScreen';
import { QueueDetailsScreen } from './components/QueueDetailsScreen';
import { ActiveQueueScreen } from './components/ActiveQueueScreen';
import { HistoryScreen } from './components/HistoryScreen';
import { HistoryDetailScreen } from './components/HistoryDetailScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { CartScreen } from './components/CartScreen';
import { MapNavigationScreen } from './components/MapNavigationScreen';
import { LibraryComponentScreen } from './components/LibraryComponentScreen';
import { PersonalInformationScreen } from './components/PersonalInformationScreen';
import { NotificationScreen } from './components/NotificationScreen';
import { LanguageScreen } from './components/LanguageScreen';
import { PrivacySecurityScreen } from './components/PrivacySecurityScreen';
import { HelpCenterScreen } from './components/HelpCenterScreen';
import { BottomNavigation } from './components/BottomNavigation';

type Screen = 
  | 'splash'
  | 'onboarding'
  | 'login'
  | 'register'
  | 'home'
  | 'merchant-detail'
  | 'live-tracker'
  | 'digital-ticket'
  | 'queue-details'
  | 'active-queue'
  | 'history'
  | 'history-detail'
  | 'profile'
  | 'cart'
  | 'map-navigation'
  | 'library-component'
  | 'personal-information'
  | 'notifications'
  | 'language'
  | 'privacy-security'
  | 'help-center';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [activeTab, setActiveTab] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleSplashComplete = () => {
    setCurrentScreen('onboarding');
  };

  const handleOnboardingComplete = () => {
    setCurrentScreen('login');
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentScreen('home');
  };

  const handleRegister = () => {
    setIsAuthenticated(true);
    setCurrentScreen('home');
  };

  const handleSelectQueue = (queueId: string) => {
    setCurrentScreen('merchant-detail');
  };

  const handleJoinQueue = () => {
    setCurrentScreen('cart');
  };

  const handleCheckout = () => {
    setCurrentScreen('digital-ticket');
    setActiveTab('active');
  };

  const handleGetDirections = () => {
    setCurrentScreen('map-navigation');
  };

  const handleOpenMaps = () => {
    // In a real app, this would open the native maps app
    alert('Opening in Maps app...');
  };

  const handleLeaveQueue = () => {
    setCurrentScreen('home');
    setActiveTab('home');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setActiveTab('home');
  };

  const handleViewMenu = () => {
    setCurrentScreen('merchant-detail');
  };

  const handleSelectHistory = (id: string) => {
    setCurrentScreen('history-detail');
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setCurrentScreen('login');
    setActiveTab('home');
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    
    switch (tab) {
      case 'home':
        setCurrentScreen('home');
        break;
      case 'active':
        setCurrentScreen('live-tracker');
        break;
      case 'history':
        setCurrentScreen('history');
        break;
      case 'profile':
        setCurrentScreen('profile');
        break;
    }
  };

  // Show auth/onboarding screens without container
  if (['splash', 'onboarding', 'login', 'register'].includes(currentScreen)) {
    return (
      <div className="min-h-screen bg-[#F8FAFC]">
        {currentScreen === 'splash' && (
          <SplashScreen onComplete={handleSplashComplete} />
        )}
        {currentScreen === 'onboarding' && (
          <OnboardingScreen onComplete={handleOnboardingComplete} />
        )}
        {currentScreen === 'login' && (
          <LoginScreen 
            onLogin={handleLogin}
            onNavigateToRegister={() => setCurrentScreen('register')}
            onBack={() => setCurrentScreen('onboarding')}
          />
        )}
        {currentScreen === 'register' && (
          <RegisterScreen 
            onRegister={handleRegister}
            onNavigateToLogin={() => setCurrentScreen('login')}
            onBack={() => setCurrentScreen('onboarding')}
          />
        )}
      </div>
    );
  }

  // Show Library Component in full desktop layout
  if (currentScreen === 'library-component') {
    return <LibraryComponentScreen onBack={() => setCurrentScreen('profile')} />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] relative">
      {/* Mobile Container */}
      <div className="max-w-md mx-auto bg-white shadow-2xl relative min-h-screen">
        {/* Screen Content */}
        <div className="relative">
          {currentScreen === 'home' && (
            <HomeScreen 
              onSelectQueue={handleSelectQueue}
              onNavigateToCart={() => setCurrentScreen('cart')}
            />
          )}
          {currentScreen === 'merchant-detail' && (
            <MerchantDetailScreen 
              onBack={handleBackToHome} 
              onJoinQueue={handleJoinQueue} 
            />
          )}
          {currentScreen === 'cart' && (
            <CartScreen
              onBack={() => setCurrentScreen('merchant-detail')}
              onCheckout={handleCheckout}
            />
          )}
          {currentScreen === 'map-navigation' && (
            <MapNavigationScreen
              merchantName="Starbucks Downtown"
              address="Main Street, 123 - Downtown District, San Francisco, CA 94102"
              travelTime={15}
              distance="3.2"
              queueEta={20}
              onBack={() => setCurrentScreen('digital-ticket')}
              onOpenMaps={handleOpenMaps}
            />
          )}
          {currentScreen === 'live-tracker' && (
            <LiveQueueTracker
              merchantName="Starbucks Downtown"
              queuePosition={4}
              totalInQueue={12}
              estimatedMinutes={12}
              onViewMenu={handleViewMenu}
              onLeaveQueue={handleLeaveQueue}
            />
          )}
          {currentScreen === 'digital-ticket' && (
            <DigitalTicketScreen
              ticketNumber="A-042"
              customerName="Fandy"
              partySize={2}
              merchantName="Starbucks Downtown"
              onGetDirections={handleGetDirections}
              onCancelQueue={handleLeaveQueue}
            />
          )}
          {currentScreen === 'queue-details' && (
            <QueueDetailsScreen 
              onBack={handleBackToHome} 
              onJoinQueue={handleJoinQueue} 
            />
          )}
          {currentScreen === 'active-queue' && (
            <ActiveQueueScreen 
              onBack={handleBackToHome}
              onLeaveQueue={handleLeaveQueue}
            />
          )}
          {currentScreen === 'history' && (
            <HistoryScreen onSelectHistory={handleSelectHistory} />
          )}
          {currentScreen === 'history-detail' && (
            <HistoryDetailScreen onBack={() => setCurrentScreen('history')} />
          )}
          {currentScreen === 'profile' && (
            <ProfileScreen 
              onNavigateToLibrary={() => setCurrentScreen('library-component')}
              onNavigateToPersonalInfo={() => setCurrentScreen('personal-information')}
              onNavigateToNotifications={() => setCurrentScreen('notifications')}
              onNavigateToLanguage={() => setCurrentScreen('language')}
              onNavigateToPrivacySecurity={() => setCurrentScreen('privacy-security')}
              onNavigateToHelpCenter={() => setCurrentScreen('help-center')}
              onSignOut={handleSignOut}
            />
          )}
          {currentScreen === 'personal-information' && (
            <PersonalInformationScreen onBack={() => setCurrentScreen('profile')} />
          )}
          {currentScreen === 'notifications' && (
            <NotificationScreen onBack={() => setCurrentScreen('profile')} />
          )}
          {currentScreen === 'language' && (
            <LanguageScreen onBack={() => setCurrentScreen('profile')} />
          )}
          {currentScreen === 'privacy-security' && (
            <PrivacySecurityScreen onBack={() => setCurrentScreen('profile')} />
          )}
          {currentScreen === 'help-center' && (
            <HelpCenterScreen onBack={() => setCurrentScreen('profile')} />
          )}
        </div>

        {/* Bottom Navigation - Hide on map screen */}
        {currentScreen !== 'map-navigation' && 
         currentScreen !== 'merchant-detail' && 
         currentScreen !== 'cart' && 
         currentScreen !== 'digital-ticket' && 
         currentScreen !== 'queue-details' && 
         currentScreen !== 'history-detail' &&
         currentScreen !== 'library-component' && (
          <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
        )}
      </div>
    </div>
  );
}
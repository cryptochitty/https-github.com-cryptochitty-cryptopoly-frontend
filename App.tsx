import React, { useState, useEffect, useCallback } from 'react';
import { Screen, User, Market } from './types';
import SplashScreen from './components/SplashScreen';
import WelcomeScreen from './components/WelcomeScreen';
import ConnectWalletScreen from './components/ConnectWalletScreen';
import DashboardScreen from './components/DashboardScreen';
import MarketDetailScreen from './components/MarketDetailScreen';
import SettingsScreen from './components/SettingsScreen';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.SPLASH);
  const [user, setUser] = useState<User | null>(null);
  const [selectedMarket, setSelectedMarket] = useState<Market | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentScreen(Screen.WELCOME);
    }, 2000); // Show splash for 2 seconds

    return () => clearTimeout(timer);
  }, []);
  
  const handleConnectWallet = useCallback((connectedUser: User) => {
    setUser(connectedUser);
    setCurrentScreen(Screen.DASHBOARD);
  }, []);

  const handleDisconnect = useCallback(() => {
    setUser(null);
    setCurrentScreen(Screen.WELCOME);
  }, []);

  const handleSelectMarket = useCallback((market: Market) => {
    setSelectedMarket(market);
    setCurrentScreen(Screen.MARKET_DETAIL);
  }, []);

  const navigateTo = useCallback((screen: Screen) => {
      setCurrentScreen(screen);
  }, [])
  
  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.SPLASH:
        return <SplashScreen />;
      case Screen.WELCOME:
        return <WelcomeScreen onConnectWallet={() => navigateTo(Screen.CONNECT_WALLET)} />;
      case Screen.CONNECT_WALLET:
        return <ConnectWalletScreen onBack={() => navigateTo(Screen.WELCOME)} onConnect={handleConnectWallet} />;
      case Screen.DASHBOARD:
        if (user) {
          return <DashboardScreen user={user} onSelectMarket={handleSelectMarket} onNavigateToSettings={() => navigateTo(Screen.SETTINGS)} />;
        }
        // Fallback if user is null
        navigateTo(Screen.WELCOME);
        return null;
      case Screen.MARKET_DETAIL:
        if (user && selectedMarket) {
          return <MarketDetailScreen user={user} market={selectedMarket} onBack={() => navigateTo(Screen.DASHBOARD)} />;
        }
        // Fallback
        navigateTo(Screen.DASHBOARD);
        return null;
      case Screen.SETTINGS:
        if (user) {
          return <SettingsScreen user={user} onBack={() => navigateTo(Screen.DASHBOARD)} onDisconnect={handleDisconnect} />;
        }
         // Fallback
        navigateTo(Screen.WELCOME);
        return null;
      default:
        return <WelcomeScreen onConnectWallet={() => navigateTo(Screen.CONNECT_WALLET)} />;
    }
  };

  return <div className="antialiased">{renderScreen()}</div>;
};

export default App;

import React, { useState } from 'react';
import type { User } from '../types';
import { ArrowLeftIcon, LogoIcon, MetaMaskIcon, WalletConnectIcon } from './icons';

interface ConnectWalletScreenProps {
  onBack: () => void;
  onConnect: (user: User) => void;
}

const ConnectWalletScreen: React.FC<ConnectWalletScreenProps> = ({ onBack, onConnect }) => {
  const [selectedWallet, setSelectedWallet] = useState<'MetaMask' | 'WalletConnect' | null>(null);

  const handleConnect = () => {
    if (selectedWallet) {
      onConnect({
        walletType: selectedWallet,
        walletAddress: '0x1234...AbCd', // Mock address
      });
    }
  };

  const WalletOption: React.FC<{ name: 'MetaMask' | 'WalletConnect'; icon: React.ReactNode; }> = ({ name, icon }) => (
    <button
      onClick={() => setSelectedWallet(name)}
      className={`flex items-center w-full p-4 space-x-4 text-left border-2 rounded-lg transition-all duration-200 ${
        selectedWallet === name ? 'border-cyan-400 bg-cyan-900/20' : 'border-gray-700 hover:border-cyan-500 hover:bg-gray-800'
      }`}
    >
      {icon}
      <span className="text-lg font-semibold text-white">{name}</span>
    </button>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-900">
      <div className="w-full max-w-md">
        <button onClick={onBack} className="flex items-center mb-8 text-sm text-gray-400 hover:text-white">
          <ArrowLeftIcon className="w-4 h-4 mr-2" />
          Back to Welcome
        </button>

        <div className="p-8 bg-gray-800 rounded-xl shadow-2xl">
          <div className="flex flex-col items-center text-center">
            <LogoIcon className="w-16 h-16 mb-4 text-cyan-400" />
            <h1 className="text-2xl font-bold text-white">Connect Your Wallet</h1>
            <p className="mt-2 text-gray-400">
              Connect your wallet to track your portfolio and interact with markets.
            </p>
          </div>

          <div className="mt-8 space-y-4">
            <WalletOption name="MetaMask" icon={<MetaMaskIcon />} />
            <WalletOption name="WalletConnect" icon={<WalletConnectIcon />} />
          </div>

          <div className="mt-8">
            <button
              onClick={handleConnect}
              disabled={!selectedWallet}
              className="w-full px-6 py-3 text-lg font-bold text-gray-900 transition-all duration-200 bg-cyan-400 rounded-lg shadow-lg disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-cyan-300"
            >
              Sign In
            </button>
          </div>
          <p className="mt-4 text-xs text-center text-gray-500">
            By connecting, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConnectWalletScreen;

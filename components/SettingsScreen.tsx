import React from 'react';
import type { User } from '../types';
import { ArrowLeftIcon, WalletIcon } from './icons';

interface SettingsScreenProps {
  user: User;
  onBack: () => void;
  onDisconnect: () => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ user, onBack, onDisconnect }) => {
  return (
    <div className="min-h-screen p-4 text-white bg-gray-900 sm:p-6 lg:p-8">
      <header className="mb-8">
        <button onClick={onBack} className="flex items-center text-sm text-gray-400 transition-colors hover:text-white">
          <ArrowLeftIcon className="w-4 h-4 mr-2" />
          Back to Dashboard
        </button>
      </header>

      <main className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold">Settings</h1>

        <div className="p-6 mt-8 bg-gray-800 rounded-xl">
          <h2 className="text-xl font-semibold">Wallet Connection</h2>
          <div className="flex items-center p-4 mt-4 space-x-4 bg-gray-700 rounded-lg">
            <div className="p-2 bg-gray-900 rounded-full">
                <WalletIcon className="text-cyan-400"/>
            </div>
            <div>
              <p className="font-mono text-sm text-gray-300">{user.walletAddress}</p>
              <p className="text-xs font-semibold text-cyan-400">{user.walletType}</p>
            </div>
          </div>
          <button
            onClick={onDisconnect}
            className="w-full py-3 mt-6 font-bold text-white transition-colors bg-red-600 rounded-lg hover:bg-red-500"
          >
            Disconnect Wallet
          </button>
        </div>
      </main>
    </div>
  );
};

export default SettingsScreen;

import React from 'react';
import { LogoIcon } from './icons';

const SplashScreen = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white animate-fadeIn">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-in-out;
        }
      `}</style>
      <LogoIcon className="w-24 h-24 text-cyan-400" />
      <h1 className="mt-6 text-4xl font-bold tracking-tight">Crypto Insight</h1>
      <p className="mt-2 text-lg text-gray-400">Your AI-Powered Market Edge</p>
    </div>
  );
};

export default SplashScreen;

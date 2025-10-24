import React from 'react';
import { LogoIcon, SparklesIcon } from './icons';

interface WelcomeScreenProps {
  onConnectWallet: () => void;
}

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="flex flex-col items-center p-6 text-center bg-gray-800/50 rounded-lg">
        <div className="flex items-center justify-center w-12 h-12 mb-4 text-cyan-400 bg-gray-900 rounded-full">
            {icon}
        </div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-1 text-gray-400">{description}</p>
    </div>
);

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onConnectWallet }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-white bg-gray-900">
      <div className="w-full max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-6">
            <LogoIcon className="w-20 h-20 text-cyan-400" />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
            Welcome to Crypto Insight
        </h1>
        <p className="max-w-2xl mx-auto mt-4 text-lg text-gray-300">
            Gain a competitive edge in prediction markets with AI-driven analysis, real-time data, and seamless portfolio tracking.
        </p>

        <div className="grid grid-cols-1 gap-8 mt-12 md:grid-cols-3">
            <FeatureCard
                icon={<SparklesIcon className="w-6 h-6" />}
                title="AI-Powered Insights"
                description="Leverage Gemini to analyze market trends and get personalized trading suggestions."
            />
            <FeatureCard
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
                title="Real-Time Data"
                description="Stay ahead with live data from Polymarket, visualized for clarity and quick decisions."
            />
            <FeatureCard
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.002 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.002 0M18 7l3 9m-3-9l-6-2" /></svg>}
                title="Portfolio Tracking"
                description="Connect your wallet to monitor your assets, track performance, and manage your positions."
            />
        </div>

        <div className="mt-12">
            <button
                onClick={onConnectWallet}
                className="px-8 py-4 text-lg font-bold text-gray-900 transition-transform duration-200 bg-cyan-400 rounded-lg shadow-lg hover:bg-cyan-300 transform hover:scale-105"
            >
                Connect Wallet to Get Started
            </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;

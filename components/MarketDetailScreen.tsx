import React from 'react';
import type { Market, User } from '../types';
import { ArrowLeftIcon } from './icons';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface MarketDetailScreenProps {
  market: Market;
  user: User;
  onBack: () => void;
}

const MarketDetailScreen: React.FC<MarketDetailScreenProps> = ({ market, onBack }) => {
    const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

    return (
        <div className="min-h-screen p-4 text-white bg-gray-900 sm:p-6 lg:p-8">
            <header className="mb-8">
                <button onClick={onBack} className="flex items-center text-sm text-gray-400 transition-colors hover:text-white">
                    <ArrowLeftIcon className="w-4 h-4 mr-2" />
                    Back to Dashboard
                </button>
            </header>

            <main className="max-w-4xl mx-auto">
                <div className="mb-6">
                    <p className="text-sm font-semibold text-cyan-400">{market.category}</p>
                    <h1 className="mt-1 text-3xl font-bold md:text-4xl">{market.title}</h1>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div className="p-6 bg-gray-800 rounded-xl">
                        <p className="text-sm text-gray-400">Market Volume</p>
                        <p className="text-3xl font-bold">{formatCurrency(market.volume)}</p>
                    </div>
                    <div className="p-6 bg-green-900/50 border-2 border-green-500 rounded-xl">
                        <p className="text-sm text-gray-300">"YES" Price</p>
                        <p className="text-3xl font-bold text-green-400">${market.outcomes[0].price.toFixed(2)}</p>
                    </div>
                    <div className="p-6 bg-red-900/50 border-2 border-red-500 rounded-xl">
                        <p className="text-sm text-gray-300">"NO" Price</p>
                        <p className="text-3xl font-bold text-red-400">${market.outcomes[1].price.toFixed(2)}</p>
                    </div>
                </div>

                <div className="p-6 mt-6 bg-gray-800 rounded-xl h-96">
                    <h2 className="mb-4 text-xl font-semibold">Price History ("YES")</h2>
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={market.history} margin={{ top: 5, right: 20, left: -10, bottom: 40 }}>
                            <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                            <XAxis dataKey="date" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" domain={['auto', 'auto']} />
                            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}/>
                            <Area type="monotone" dataKey="value" stroke="#22d3ee" fillOpacity={1} fill="url(#colorValue)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-1 gap-6 mt-6 sm:grid-cols-2">
                    <button className="w-full py-4 text-lg font-bold text-white transition-transform duration-200 bg-green-600 rounded-lg hover:bg-green-500 transform hover:scale-105">
                        Predict YES
                    </button>
                    <button className="w-full py-4 text-lg font-bold text-white transition-transform duration-200 bg-red-600 rounded-lg hover:bg-red-500 transform hover:scale-105">
                        Predict NO
                    </button>
                </div>
            </main>
        </div>
    );
};

export default MarketDetailScreen;

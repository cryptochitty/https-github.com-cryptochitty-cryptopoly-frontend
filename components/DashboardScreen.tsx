import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import type { Market, Portfolio, User } from '../types';
import { getMarketInsights } from '../services/geminiService';
import { useMockData } from '../hooks/useMockData';
import { SettingsIcon, SparklesIcon, TrendingDownIcon, TrendingUpIcon, WalletIcon } from './icons';

interface DashboardScreenProps {
  user: User;
  onSelectMarket: (market: Market) => void;
  onNavigateToSettings: () => void;
}

const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

const DashboardScreen: React.FC<DashboardScreenProps> = ({ user, onSelectMarket, onNavigateToSettings }) => {
  const { markets, portfolio } = useMockData();
  const [insights, setInsights] = useState<string>('');
  const [isLoadingInsights, setIsLoadingInsights] = useState<boolean>(true);

  useEffect(() => {
    const fetchInsights = async () => {
      setIsLoadingInsights(true);
      const result = await getMarketInsights(markets, portfolio);
      setInsights(result);
      setIsLoadingInsights(false);
    };

    fetchInsights();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const overallMarketHistory = markets[1].history.map((h, index) => ({
    date: h.date,
    value: h.value + (markets[0].history[index].value / 2)
  }))

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8">
      <header className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-300">{user.walletAddress.substring(0,6)}...{user.walletAddress.substring(user.walletAddress.length - 4)}</p>
            <p className="text-xs text-cyan-400">{user.walletType}</p>
          </div>
          <button onClick={onNavigateToSettings} className="p-2 text-gray-400 transition-colors bg-gray-800 rounded-full hover:bg-gray-700 hover:text-white">
            <SettingsIcon />
          </button>
        </div>
      </header>

      <main className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main content - Left column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Portfolio Overview */}
          <div className="p-6 bg-gray-800 rounded-xl">
            <h2 className="flex items-center mb-4 text-xl font-semibold"><WalletIcon className="mr-3 text-cyan-400"/> Portfolio Overview</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-gray-400">Total Value</p>
                <p className="text-3xl font-bold">{formatCurrency(portfolio.totalValue)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">24h P&L</p>
                <div className={`flex items-center text-3xl font-bold ${portfolio.totalPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {portfolio.totalPnl >= 0 ? <TrendingUpIcon className="mr-2"/> : <TrendingDownIcon className="mr-2"/>}
                  {formatCurrency(portfolio.totalPnl)}
                </div>
              </div>
            </div>
          </div>
          
          {/* Market Chart */}
          <div className="p-6 bg-gray-800 rounded-xl h-96">
             <h2 className="mb-4 text-xl font-semibold">Market Trend</h2>
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={overallMarketHistory} margin={{ top: 5, right: 20, left: -10, bottom: 40 }}>
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                    <XAxis dataKey="date" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" domain={[0.4, 1]}/>
                    <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}/>
                    <Area type="monotone" dataKey="value" stroke="#22d3ee" fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
            </ResponsiveContainer>
          </div>
          
          {/* Market List */}
          <div className="p-6 bg-gray-800 rounded-xl">
             <h2 className="mb-4 text-xl font-semibold">Active Markets</h2>
             <div className="space-y-4">
                {markets.map(market => (
                    <div key={market.id} onClick={() => onSelectMarket(market)} className="grid grid-cols-3 gap-4 p-4 transition-all duration-200 bg-gray-900/50 rounded-lg cursor-pointer md:grid-cols-4 hover:bg-gray-700">
                        <div className="col-span-2 md:col-span-3">
                            <p className="font-semibold">{market.title}</p>
                            <p className="text-sm text-gray-400">{market.category}</p>
                        </div>
                        <div className="flex items-center justify-end space-x-4 text-right">
                           <div className="text-center">
                               <p className="text-lg font-bold text-green-400">{market.outcomes[0].price.toFixed(2)}</p>
                               <p className="text-xs text-gray-500">YES</p>
                           </div>
                           <div className="text-center">
                               <p className="text-lg font-bold text-red-400">{market.outcomes[1].price.toFixed(2)}</p>
                               <p className="text-xs text-gray-500">NO</p>
                           </div>
                        </div>
                    </div>
                ))}
             </div>
          </div>
        </div>

        {/* AI Insights - Right column */}
        <div className="p-6 space-y-6 bg-gray-800 rounded-xl lg:col-span-1">
          <h2 className="flex items-center text-xl font-semibold"><SparklesIcon className="mr-3 text-cyan-400"/> AI-Powered Insights</h2>
          {isLoadingInsights ? (
             <div className="flex items-center justify-center h-full">
                <div className="w-8 h-8 border-4 border-t-transparent border-cyan-400 rounded-full animate-spin"></div>
             </div>
          ) : (
            <div className="prose prose-invert prose-sm text-gray-300" dangerouslySetInnerHTML={{ __html: insights.replace(/\\n/g, '<br />').replace(/\* \*\*(.*?)\*\*/g, '<div class="font-bold my-2">$&</div>').replace(/\*/g, '') }}></div>
          )}
        </div>
      </main>
    </div>
  );
};

export default DashboardScreen;

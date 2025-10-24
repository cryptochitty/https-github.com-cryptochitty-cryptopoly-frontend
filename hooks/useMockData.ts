import { Market, Portfolio } from '../types';

const mockMarkets: Market[] = [
  {
    id: '1',
    title: 'Will the Fed raise interest rates by June 2025?',
    category: 'Finance',
    volume: 1250000,
    outcomes: [{ name: 'Yes', price: 0.65 }, { name: 'No', price: 0.35 }],
    history: [
      { date: 'Jan', value: 0.55 }, { date: 'Feb', value: 0.60 },
      { date: 'Mar', value: 0.58 }, { date: 'Apr', value: 0.62 },
      { date: 'May', value: 0.65 },
    ],
  },
  {
    id: '2',
    title: 'Will ETH surpass $5,000 by the end of Q3 2024?',
    category: 'Crypto',
    volume: 3450000,
    outcomes: [{ name: 'Yes', price: 0.42 }, { name: 'No', price: 0.58 }],
    history: [
        { date: 'Jan', value: 0.50 }, { date: 'Feb', value: 0.45 },
        { date: 'Mar', value: 0.48 }, { date: 'Apr', value: 0.40 },
        { date: 'May', value: 0.42 },
    ],
  },
  {
    id: '3',
    title: 'Will AI discover a new antibiotic in 2024?',
    category: 'Technology',
    volume: 875000,
    outcomes: [{ name: 'Yes', price: 0.78 }, { name: 'No', price: 0.22 }],
    history: [
        { date: 'Jan', value: 0.70 }, { date: 'Feb', value: 0.72 },
        { date: 'Mar', value: 0.75 }, { date: 'Apr', value: 0.79 },
        { date: 'May', value: 0.78 },
    ],
  },
];

const mockPortfolio: Portfolio = {
  totalValue: 12540.50,
  totalPnl: 1850.75,
  assets: [
    {
      marketId: '1',
      marketTitle: 'Fed interest rates',
      shares: 1000,
      avgPrice: 0.55,
      currentValue: 650,
      pnl: 100,
    },
    {
      marketId: '2',
      marketTitle: 'ETH to $5k',
      shares: 2000,
      avgPrice: 0.50,
      currentValue: 840,
      pnl: -160,
    },
     {
      marketId: '3',
      marketTitle: 'AI antibiotic discovery',
      shares: 500,
      avgPrice: 0.70,
      currentValue: 390,
      pnl: 40,
    },
  ],
};

export const useMockData = () => {
  return {
    markets: mockMarkets,
    portfolio: mockPortfolio,
  };
};

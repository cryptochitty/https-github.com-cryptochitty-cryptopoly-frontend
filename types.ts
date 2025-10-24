export enum Screen {
  SPLASH,
  WELCOME,
  CONNECT_WALLET,
  DASHBOARD,
  MARKET_DETAIL,
  SETTINGS,
}

export interface Market {
  id: string;
  title: string;
  category: string;
  volume: number;
  outcomes: [
    { name: 'Yes'; price: number },
    { name: 'No'; price: number }
  ];
  history: { date: string; value: number }[];
}

export interface PortfolioAsset {
    marketId: string;
    marketTitle: string;
    shares: number;
    avgPrice: number;
    currentValue: number;
    pnl: number;
}

export interface Portfolio {
    totalValue: number;
    totalPnl: number;
    assets: PortfolioAsset[];
}

export interface User {
    walletAddress: string;
    walletType: 'MetaMask' | 'WalletConnect';
}

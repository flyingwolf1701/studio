import type { TradingPair, SystemState } from './types';

export const tradingPairs: TradingPair[] = [
  { id: 'BTC/USDT', name: 'BTC/USDT', isFavorite: true },
  { id: 'ETH/USDT', name: 'ETH/USDT', isFavorite: true },
  { id: 'SOL/USDT', name: 'SOL/USDT', isFavorite: false },
  { id: 'DOGE/USDT', name: 'DOGE/USDT', isFavorite: false },
  { id: 'XRP/USDT', name: 'XRP/USDT', isFavorite: true },
  { id: 'ADA/USDT', name: 'ADA/USDT', isFavorite: false },
  { id: 'AVAX/USDT', name: 'AVAX/USDT', isFavorite: false },
  { id: 'LTC/USDT', name: 'LTC/USDT', isFavorite: false },
  { id: 'LINK/USDT', name: 'LINK/USDT', isFavorite: true },
  { id: 'DOT/USDT', name: 'DOT/USDT', isFavorite: false },
];

export const initialSystemState: SystemState = {
  symbol: 'BTC/USDT',
  isTrading: true,
  currentPhase: 'ADVANCE',
  currentPrice: 68000.50,
  entryPrice: 65000.00,
  longInvested: 7500.00,
  shortInvested: 2500.00,
  totalAllocation: 15000.00,
  pnl: 500.75,
  pnlPercent: 3.34,
  unitValue: 1.0334,
};

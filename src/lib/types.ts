
export type TradingPhase = 'ADVANCE' | 'RETRACEMENT' | 'DECLINE' | 'RECOVERY' | 'IDLE';

export interface SystemState {
  id: string; // id should match a TradingPair id
  symbol: string;
  isTrading: boolean;
  currentPhase: TradingPhase;
  currentPrice: number;
  entryPrice: number;
  
  // Allocations
  longInvested: number;
  longCash: number;
  hedgeLong: number;
  hedgeShort: number;

  // PnL
  pnl: number;
  pnlPercent: number;
  
  // Unit Tracking
  currentUnit: number;
  peakUnit: number | null;
  valleyUnit: number | null;
  unitValue: number; // This might be deprecated or need clarification from docs
}

export interface TradingPair {
  id: string;
  name: string;
  isFavorite: boolean;
}

export interface AiSuggestion {
  suggestedPairs: string[];
  parameters?: string;
  rationale?: string;
}

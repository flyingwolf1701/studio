
export type TradingPhase = 'ADVANCE' | 'RETRACEMENT' | 'DECLINE' | 'RECOVERY' | 'IDLE';

export interface SystemState {
  id: string; // id should match a TradingPair id
  symbol: string;
  isTrading: boolean;
  currentPhase: TradingPhase;
  currentPrice: number;
  entryPrice: number;
  longInvested: number;
  shortInvested: number;
  totalAllocation: number;
  pnl: number;
  pnlPercent: number;
  unitValue: number;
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

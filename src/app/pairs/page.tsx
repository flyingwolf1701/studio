
'use client';

import { useState } from 'react';
import { PairManagement } from '@/components/dashboard/pair-management';
import { initialSystemStates, tradingPairs as initialTradingPairs } from '@/lib/mock-data';
import type { SystemState, TradingPair } from '@/lib/types';

export default function PairsPage() {
  const [systemStates, setSystemStates] = useState<SystemState[]>(initialSystemStates);
  const [tradingPairs, setTradingPairs] = useState<TradingPair[]>(initialTradingPairs);

  const handleFavoriteToggle = (pairId: string) => {
    setTradingPairs(prevPairs => {
      const newPairs = prevPairs.map(p => p.id === pairId ? { ...p, isFavorite: !p.isFavorite } : p);
      const targetPair = newPairs.find(p => p.id === pairId);

      // In a real app, you'd send this preference to the backend.
      // The backend would then determine the `isTrading` state.
      // For this mock, we'll just toggle it based on favorite status.
      setSystemStates(prevStates => 
        prevStates.map(state => 
          state.id === pairId ? { ...state, isTrading: !!targetPair?.isFavorite } : state
        )
      );
      
      return newPairs;
    });
  };

  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
      <PairManagement 
        pairs={tradingPairs}
        systemStates={systemStates}
        onFavoriteToggle={handleFavoriteToggle}
      />
    </main>
  );
}



'use client';

import { useState, useEffect } from 'react';
import { DashboardHeader } from '@/components/dashboard/header';
import { SystemStateDisplay, GlobalStatsDisplay } from '@/components/dashboard/system-state-card';
import { AllocationChart } from '@/components/dashboard/allocation-chart';
import { PairManagement } from '@/components/dashboard/pair-management';
import { TradeControls } from '@/components/dashboard/trade-controls';
import { AiRecommendations } from '@/components/dashboard/ai-recommendations';
import { initialSystemStates, tradingPairs as initialTradingPairs } from '@/lib/mock-data';
import type { SystemState, TradingPhase, TradingPair } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const phases: TradingPhase[] = ['ADVANCE', 'RETRACEMENT', 'DECLINE', 'RECOVERY'];

export default function Home() {
  const [systemStates, setSystemStates] = useState<SystemState[]>(initialSystemStates);
  const [tradingPairs, setTradingPairs] = useState<TradingPair[]>(initialTradingPairs);
  const [selectedPairId, setSelectedPairId] = useState<string>('BTC/USDT');
  const [isTradingGlobally, setIsTradingGlobally] = useState(true);

  const activeSystemState = systemStates.find(s => s.id === selectedPairId) || systemStates[0];
  const activeTradingStates = systemStates.filter(s => s.isTrading);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isTradingGlobally) return;

      setSystemStates(prevStates => {
        return prevStates.map(prevState => {
          if (!prevState.isTrading) return prevState;

          const priceChange = (Math.random() - 0.5) * (prevState.currentPrice * 0.005);
          const newPrice = Math.max(0, prevState.currentPrice + priceChange);
          
          let newCurrentUnit = prevState.currentUnit;
          const unitSize = prevState.entryPrice * 0.005; 
          const priceDiff = newPrice - prevState.entryPrice;
          newCurrentUnit = Math.floor(priceDiff / unitSize);

          let newPhase = prevState.currentPhase;
          if(prevState.peakUnit !== null && newCurrentUnit < prevState.peakUnit) {
            newPhase = 'RETRACEMENT';
            if (prevState.peakUnit - newCurrentUnit >= 4) newPhase = 'DECLINE';
          } else if (prevState.valleyUnit !== null && newCurrentUnit > prevState.valleyUnit) {
            newPhase = 'RECOVERY';
            if (newCurrentUnit - prevState.valleyUnit >= 5) newPhase = 'ADVANCE';
          } else if (prevState.peakUnit !== null && newCurrentUnit > prevState.peakUnit) {
            prevState.peakUnit = newCurrentUnit;
            newPhase = 'ADVANCE';
          }


          const pnl = (prevState.longInvested + prevState.hedgeLong - prevState.hedgeShort) * (newPrice / prevState.entryPrice - 1);
          const totalAllocation = prevState.longInvested + prevState.longCash + prevState.hedgeLong + prevState.hedgeShort;
          const pnlPercent = totalAllocation > 0 ? (pnl / totalAllocation) * 100 : 0;
          
          return {
            ...prevState,
            currentPrice: newPrice,
            pnl,
            pnlPercent,
            currentUnit: newCurrentUnit,
            currentPhase: newPhase,
          };
        });
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [isTradingGlobally]);
  
  const handleToggleTrading = (isTrading: boolean) => {
    setIsTradingGlobally(isTrading);
    setSystemStates(prevStates => 
      prevStates.map(state => {
        const pair = tradingPairs.find(p => p.id === state.id);
        if (pair?.isFavorite) {
          return { ...state, isTrading };
        }
        return state;
      })
    );
  };
  
  const handleFavoriteToggle = (pairId: string) => {
    setTradingPairs(prevPairs => {
      const newPairs = prevPairs.map(p => p.id === pairId ? { ...p, isFavorite: !p.isFavorite } : p);
      const targetPair = newPairs.find(p => p.id === pairId);

      setSystemStates(prevStates => 
        prevStates.map(state => 
          state.id === pairId ? { ...state, isTrading: targetPair?.isFavorite && isTradingGlobally } : state
        )
      );
      
      return newPairs;
    });
  };
  
  const globalStats = systemStates.reduce((acc, state) => {
    if (state.isTrading) {
      acc.totalPnl += state.pnl;
      const pairTotalCapital = state.longInvested + state.longCash + state.hedgeLong + state.hedgeShort;
      acc.totalCapital += pairTotalCapital;
      acc.totalInvested += state.longInvested + state.hedgeLong + state.hedgeShort;
      acc.totalCash += state.longCash; // Note: hedge cash isn't explicitly tracked in mock data
    }
    return acc;
  }, { totalPnl: 0, totalCapital: 0, totalInvested: 0, totalCash: 0 });

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <DashboardHeader />
      <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-6">
        <GlobalStatsDisplay stats={globalStats} />
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Active Positions</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-1">
                        {activeTradingStates.map(state => (
                            <SystemStateDisplay key={state.id} state={state} />
                        ))}
                         {activeTradingStates.length === 0 && (
                            <p className="text-muted-foreground col-span-full text-center">No pairs are actively trading.</p>
                        )}
                    </CardContent>
                </Card>
                <TradeControls isTrading={isTradingGlobally} onToggleTrading={handleToggleTrading} />
                <AiRecommendations />
            </div>
            <div className="lg:col-span-2 space-y-6 flex flex-col">
                <AllocationChart state={activeSystemState} />
                <PairManagement 
                  pairs={tradingPairs}
                  selectedPairId={selectedPairId}
                  onSelectPair={setSelectedPairId}
                  onFavoriteToggle={handleFavoriteToggle}
                />
            </div>
        </div>
      </main>
    </div>
  );
}

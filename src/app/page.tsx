
'use client';

import { useState, useEffect } from 'react';
import { SystemStateDisplay, GlobalStatsDisplay } from '@/components/dashboard/system-state-card';
import { TradeControls } from '@/components/dashboard/trade-controls';
import { initialSystemStates } from '@/lib/mock-data';
import type { SystemState } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

type HistoryPoint = { time: number; value: number };

export default function Home() {
  const [systemStates, setSystemStates] = useState<SystemState[]>(initialSystemStates);
  const [isTradingGlobally, setIsTradingGlobally] = useState(true);
  const [history, setHistory] = useState<HistoryPoint[]>([]);


  const globalStats = systemStates.reduce((acc, state) => {
    if (state.isTrading) {
      acc.totalPnl += state.pnl;
      const pairTotalCapital = state.longInvested + state.longCash + state.hedgeLong + state.hedgeShort;
      acc.totalCapital += pairTotalCapital;
      acc.totalInvested += state.longInvested + state.hedgeLong + state.hedgeShort;
      acc.totalCash += state.longCash;
    }
    return acc;
  }, { totalPnl: 0, totalCapital: 0, totalInvested: 0, totalCash: 0 });

  useEffect(() => {
    // Initialize history with current market value
    if (history.length === 0 && globalStats.totalCapital > 0) {
       setHistory([{ time: Date.now(), value: globalStats.totalCapital }]);
    }

    const interval = setInterval(() => {
      if (!isTradingGlobally) return;

      let nextTotalCapital = 0;

      const updatedStates = systemStates.map(prevState => {
        if (!prevState.isTrading) {
            const pairCapital = prevState.longInvested + prevState.longCash + prevState.hedgeLong + prevState.hedgeShort;
            nextTotalCapital += pairCapital;
            return prevState;
        };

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
        
        nextTotalCapital += totalAllocation;

        return {
          ...prevState,
          currentPrice: newPrice,
          pnl,
          pnlPercent,
          currentUnit: newCurrentUnit,
          currentPhase: newPhase,
        };
      });
      setSystemStates(updatedStates);
      
      setHistory(prevHistory => {
        const newHistory = [...prevHistory, { time: Date.now(), value: nextTotalCapital }];
        // Keep history to a reasonable length, e.g., last 100 points
        return newHistory.slice(-100);
      });

    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [isTradingGlobally, systemStates, globalStats.totalCapital, history.length]);
  
  const handleToggleTrading = (isTrading: boolean) => {
    setIsTradingGlobally(isTrading);
    // In a real app, this would likely trigger an API call to start/stop all bots.
    // Here, we just toggle the global flag which affects the simulation.
    // The individual `isTrading` state is now managed on the pairs page.
  };
  
  const activeTradingStates = systemStates.filter(s => s.isTrading);

  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-6">
      <GlobalStatsDisplay stats={globalStats} history={history} />
      
      <div className="space-y-6">
          <Card>
              <CardHeader>
                  <CardTitle>Active Positions</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {activeTradingStates.map(state => (
                      <SystemStateDisplay key={state.id} state={state} />
                  ))}
                   {activeTradingStates.length === 0 && (
                      <p className="text-muted-foreground col-span-full text-center">No pairs are actively trading.</p>
                  )}
              </CardContent>
          </Card>

          <TradeControls isTrading={isTradingGlobally} onToggleTrading={handleToggleTrading} />
      </div>
    </main>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { DashboardHeader } from '@/components/dashboard/header';
import { SystemStateDisplay } from '@/components/dashboard/system-state-card';
import { AllocationChart } from '@/components/dashboard/allocation-chart';
import { PairManagement } from '@/components/dashboard/pair-management';
import { TradeControls } from '@/components/dashboard/trade-controls';
import { AiRecommendations } from '@/components/dashboard/ai-recommendations';
import { initialSystemState, tradingPairs as initialTradingPairs } from '@/lib/mock-data';
import type { SystemState, TradingPhase } from '@/lib/types';

const phases: TradingPhase[] = ['ADVANCE', 'RETRACEMENT', 'DECLINE', 'RECOVERY'];

export default function Home() {
  const [systemState, setSystemState] = useState<SystemState>(initialSystemState);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!systemState.isTrading) return;

      setSystemState(prevState => {
        // Simulate price fluctuation
        const priceChange = (Math.random() - 0.5) * 500;
        const newPrice = Math.max(0, prevState.currentPrice + priceChange);

        // Simulate PNL change based on price movement and long position size
        const pnlChange = (newPrice - prevState.currentPrice) * (prevState.longInvested / prevState.currentPrice);
        const newPnl = prevState.pnl + pnlChange;
        const newPnlPercent = (newPnl / prevState.totalAllocation) * 100;

        // Randomly cycle through phases to demonstrate UI changes
        const currentPhaseIndex = phases.indexOf(prevState.currentPhase);
        const nextPhaseIndex = (currentPhaseIndex + (Math.random() > 0.95 ? 1: 0)) % phases.length;
        const newPhase = phases[nextPhaseIndex];

        return {
          ...prevState,
          currentPrice: newPrice,
          pnl: newPnl,
          pnlPercent: newPnlPercent,
          unitValue: prevState.unitValue + pnlChange / prevState.totalAllocation,
          currentPhase: newPhase,
        };
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [systemState.isTrading]);
  
  const handleToggleTrading = (isTrading: boolean) => {
      setSystemState(prevState => ({ ...prevState, isTrading }));
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <DashboardHeader />
      <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-6">
        <SystemStateDisplay state={systemState} />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 space-y-6">
                 <TradeControls isTrading={systemState.isTrading} onToggleTrading={handleToggleTrading} />
                 <AiRecommendations />
            </div>
            <div className="lg:col-span-2 space-y-6 flex flex-col">
                <AllocationChart state={systemState} />
                <PairManagement initialPairs={initialTradingPairs} />
            </div>
        </div>
      </main>
    </div>
  );
}

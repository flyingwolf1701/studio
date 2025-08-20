
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SystemState } from "@/lib/types";
import { TrendingUp, TrendingDown, DollarSign, Percent, BarChart2 } from 'lucide-react';
import { PhaseIndicator } from "./phase-indicator";
import { cn } from "@/lib/utils";

function StatCard({ title, value, icon, description, valueClassName }: { title: string, value: string, icon: React.ReactNode, description?: string, valueClassName?: string }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className={cn("text-2xl font-bold", valueClassName)}>{value}</div>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </CardContent>
    </Card>
  );
}

export function SystemStateDisplay({ state }: { state: SystemState }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium flex items-center justify-between">
          <span>{state.symbol}</span>
          <PhaseIndicator phase={state.currentPhase} />
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 pt-2">
        <div className="text-3xl font-bold">
          ${state.currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
        <div className="flex flex-col text-xs text-muted-foreground">
           <span>Entry: ${state.entryPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
           <span className={cn(state.isTrading ? 'text-[hsl(var(--chart-2))]' : 'text-destructive')}>
              {state.isTrading ? 'Trading Active' : 'Trading Stopped'}
           </span>
        </div>
      </CardContent>
    </Card>
  );
}

export function GlobalStatsDisplay({ stats }: { stats: { totalPnl: number; totalAllocation: number; longInvested: number; shortInvested: number; } }) {
  const { totalPnl, totalAllocation, longInvested, shortInvested } = stats;
  const invested = longInvested + shortInvested;
  const pnlPercent = totalAllocation > 0 ? (totalPnl / totalAllocation) * 100 : 0;
  const investedPercent = totalAllocation > 0 ? (invested / totalAllocation * 100).toFixed(0) : '0';

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <StatCard
        title="Global P&L"
        value={`${totalPnl >= 0 ? '+' : ''}$${totalPnl.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        valueClassName={totalPnl >= 0 ? 'text-[hsl(var(--chart-2))]' : 'text-destructive'}
        icon={totalPnl >= 0 ? <TrendingUp className="h-4 w-4 text-muted-foreground" /> : <TrendingDown className="h-4 w-4 text-muted-foreground" />}
        description={`${pnlPercent >= 0 ? '+' : ''}${pnlPercent.toFixed(2)}%`}
      />

      <StatCard
        title="Total Capital"
        value={`$${totalAllocation.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        icon={<BarChart2 className="h-4 w-4 text-muted-foreground" />}
        description="Across all active pairs"
      />
      
      <StatCard
        title="Total Allocation"
        value={`${investedPercent}%`}
        icon={<Percent className="h-4 w-4 text-muted-foreground" />}
        description={`$${invested.toLocaleString()} of $${totalAllocation.toLocaleString()}`}
      />
    </div>
  );
}



import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import type { SystemState } from "@/lib/types";
import { TrendingUp, TrendingDown, DollarSign, Percent, BarChart2, Briefcase, Minus, GitCommitVertical, GitBranch, ArrowDown, ArrowUp } from 'lucide-react';
import { PhaseIndicator } from "./phase-indicator";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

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

const AllocationBar = ({ invested, cash }: { invested: number, cash: number }) => {
  const total = invested + cash;
  const investedPercent = total > 0 ? (invested / total) * 100 : 0;
  const cashPercent = total > 0 ? (cash / total) * 100 : 0;
  return (
    <div>
        <div className="flex justify-between items-center mb-1 text-xs font-semibold">
           <span>${invested.toLocaleString()}</span>
           <span>${cash.toLocaleString()}</span>
        </div>
        <div className="flex h-2 w-full rounded-full overflow-hidden bg-muted">
           <div style={{ width: `${investedPercent}%`}} className="bg-[hsl(120,60%,30%)]"></div>
           <div style={{ width: `${cashPercent}%`}} className="bg-[hsl(var(--chart-4))]"></div>
        </div>
        <div className="flex justify-between items-center mt-1">
            <span className="text-xs text-muted-foreground">Long</span>
            <span className="text-xs text-muted-foreground">Cash</span>
        </div>
    </div>
  )
};

const HedgeAllocationBar = ({ long, short }: { long: number, short: number }) => {
  const total = long + short;
  const longPercent = total > 0 ? (long / total) * 100 : 0;
  const shortPercent = total > 0 ? (short / total) * 100 : 0;

  return (
    <div>
      <div className="flex justify-between items-center mb-1 text-xs font-semibold">
        <span>${long.toLocaleString()}</span>
        <span>${short.toLocaleString()}</span>
      </div>
      <div className="flex h-2 w-full rounded-full overflow-hidden bg-muted">
          <div style={{ width: `${longPercent}%`}} className="bg-[hsl(120,60%,30%)]"></div>
          <div style={{ width: `${shortPercent}%`}} className="bg-[hsl(260,60%,55%)]"></div>
      </div>
      <div className="flex justify-between items-center mt-1 text-xs text-muted-foreground">
        <span>Long</span>
        <span>Short</span>
      </div>
    </div>
  );
};

const UnitTracker = ({ peak, valley, current }: { peak: number | null, valley: number | null, current: number }) => {
    let content;
    if (peak !== null) {
        const distance = peak - current;
        content = (
            <div className="flex items-center gap-2">
                <GitCommitVertical className="h-4 w-4 text-muted-foreground" />
                <span className="font-semibold">{peak}</span>
                <span className="text-sm text-muted-foreground">Peak</span>
                <div className="flex items-center gap-1 text-destructive">
                    <ArrowDown className="h-3 w-3" />
                    <span className="text-xs font-mono">{distance} unit{distance === 1 ? '' : 's'}</span>
                </div>
            </div>
        );
    } else if (valley !== null) {
        const distance = current - valley;
        content = (
            <div className="flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-muted-foreground" />
                <span className="font-semibold">{valley}</span>
                <span className="text-sm text-muted-foreground">Valley</span>
                 <div className="flex items-center gap-1 text-[hsl(var(--chart-2))]">
                    <ArrowUp className="h-3 w-3" />
                    <span className="text-xs font-mono">{distance} unit{distance === 1 ? '' : 's'}</span>
                </div>
            </div>
        );
    } else {
        content = (
             <div className="flex items-center gap-2">
                <Minus className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">No active peak or valley.</span>
            </div>
        );
    }

    return <div className="text-sm flex items-center justify-center bg-muted/50 p-2 rounded-md">{content}</div>
}


export function SystemStateDisplay({ state }: { state: SystemState }) {
  const totalLongAllocation = state.longInvested + state.longCash;
  const totalHedgeAllocation = state.hedgeLong + state.hedgeShort;

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                 <CardTitle className="text-xl font-bold flex items-center gap-2">
                    <span>{state.symbol}</span>
                </CardTitle>
                <PhaseIndicator phase={state.currentPhase} />
            </div>
            <div className="text-right">
                <div className="text-2xl font-bold">
                    ${state.currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className={cn("text-xs font-medium", state.pnl >= 0 ? 'text-[hsl(var(--chart-2))]' : 'text-destructive')}>
                    {state.pnl >= 0 ? '+' : ''}${state.pnl.toFixed(2)} ({state.pnlPercent.toFixed(2)}%)
                </div>
            </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <UnitTracker peak={state.peakUnit} valley={state.valleyUnit} current={state.currentUnit} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-center">Long Allocation</h4>
            <AllocationBar invested={state.longInvested} cash={state.longCash} />
          </div>
          <div className="space-y-3">
             <h4 className="text-sm font-semibold text-center">Hedge Allocation</h4>
             <HedgeAllocationBar long={state.hedgeLong} short={state.hedgeShort} />
          </div>
        </div>
      </CardContent>
       <CardFooter className="text-xs text-muted-foreground pt-4">
          <div className="flex w-full justify-between">
            <span>Entry Price: ${state.entryPrice.toLocaleString()}</span>
             <span>Current Unit: {state.currentUnit}</span>
          </div>
        </CardFooter>
    </Card>
  );
}

export function GlobalStatsDisplay({ stats }: { stats: { totalPnl: number; totalCapital: number; totalInvested: number; totalCash: number; } }) {
  const { totalPnl, totalCapital, totalInvested, totalCash } = stats;
  const pnlPercent = totalCapital > 0 ? (totalPnl / totalCapital) * 100 : 0;
  const investedPercent = totalCapital > 0 ? (totalInvested / totalCapital * 100) : 0;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
      <StatCard
        title="Global P&L"
        value={`${totalPnl >= 0 ? '+' : ''}$${totalPnl.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        valueClassName={totalPnl >= 0 ? 'text-[hsl(var(--chart-2))]' : 'text-destructive'}
        icon={totalPnl >= 0 ? <TrendingUp className="h-4 w-4 text-muted-foreground" /> : <TrendingDown className="h-4 w-4 text-muted-foreground" />}
        description={`${pnlPercent >= 0 ? '+' : ''}${pnlPercent.toFixed(2)}%`}
      />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Capital</CardTitle>
            <BarChart2 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">${totalCapital.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            <p className="text-xs text-muted-foreground">Across all active pairs</p>
            <Progress value={investedPercent} className="h-2 mt-2" />
            <div className="flex justify-between items-center mt-1">
                <span className="text-xs text-[hsl(var(--chart-2))]">Invested: ${totalInvested.toLocaleString()}</span>
                <span className="text-xs text-muted-foreground">Cash: ${totalCash.toLocaleString()}</span>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}

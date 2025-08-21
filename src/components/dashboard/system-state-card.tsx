

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import type { SystemState } from "@/lib/types";
import { TrendingUp, TrendingDown, DollarSign, BarChart2, Briefcase, Minus, GitCommitVertical, GitBranch, ArrowDown, ArrowUp, Landmark, LineChart } from 'lucide-react';
import { PhaseIndicator } from "./phase-indicator";
import { cn } from "@/lib/utils";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

function StatCard({ title, value, icon, description, valueClassName, cardClassName }: { title: string, value: string, icon: React.ReactNode, description?: string, valueClassName?: string, cardClassName?: string }) {
  return (
    <Card className={cn("border-0 text-primary-foreground", cardClassName)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-primary-foreground/80">{title}</CardTitle>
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
    <div className="text-center">
        <div className="grid grid-cols-2 gap-2 mb-1 text-base font-semibold">
           <span>${invested.toLocaleString()}</span>
           <span>${cash.toLocaleString()}</span>
        </div>
        <div className="flex h-2 w-full rounded-full overflow-hidden bg-muted">
           <div style={{ width: `${investedPercent}%`}} className="bg-[hsl(140,60%,45%)]"></div>
           <div style={{ width: `${cashPercent}%`}} className="bg-[hsl(260,60%,55%)]"></div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-1 text-xs text-muted-foreground">
            <span>Long</span>
            <span>Cash</span>
        </div>
    </div>
  )
};

const HedgeAllocationBar = ({ long, short }: { long: number, short: number }) => {
  const total = long + short;
  const longPercent = total > 0 ? (long / total) * 100 : 0;
  const shortPercent = total > 0 ? (short / total) * 100 : 0;

  return (
    <div className="text-center">
      <div className="grid grid-cols-2 gap-2 mb-1 text-base font-semibold">
        <span>${long.toLocaleString()}</span>
        <span>${short.toLocaleString()}</span>
      </div>
      <div className="flex h-2 w-full rounded-full overflow-hidden bg-muted">
          <div style={{ width: `${longPercent}%`}} className="bg-[hsl(140,60%,45%)]"></div>
          <div style={{ width: `${shortPercent}%`}} className="bg-red-500"></div>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-1 text-xs text-muted-foreground">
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
      <CardHeader className="pb-4 space-y-2">
        <div className="flex items-center gap-3">
             <CardTitle className="text-xl font-bold flex items-center gap-2">
                <span>{state.symbol}</span>
            </CardTitle>
            <PhaseIndicator phase={state.currentPhase} />
        </div>
        <div className="text-left">
            <div className="text-2xl font-bold">
                ${state.currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className={cn("text-xs font-medium", state.pnl >= 0 ? 'text-[hsl(var(--chart-2))]' : 'text-destructive')}>
                {state.pnl >= 0 ? '+' : ''}${state.pnl.toFixed(2)} ({state.pnlPercent.toFixed(2)}%)
            </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <UnitTracker peak={state.peakUnit} valley={state.valleyUnit} current={state.currentUnit} />
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-center">Long Allocation</h4>
            <AllocationBar invested={state.longInvested} cash={state.longCash} />
          </div>
          <div className="space-y-2">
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

export function GlobalStatsDisplay({ stats, history }: { stats: { totalPnl: number; totalCapital: number; totalInvested: number; totalCash: number; }, history: { time: number; value: number }[] }) {
  const { totalPnl, totalCapital } = stats;
  const netPrincipal = totalCapital - totalPnl;

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-2 space-y-6">
          <StatCard
            title="Profit"
            value={`$${totalPnl.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            icon={<DollarSign className="h-5 w-5 text-primary-foreground/60" />}
            cardClassName="bg-primary"
            valueClassName="text-primary-foreground"
          />
          <StatCard
            title="Net Principal"
            value={`$${netPrincipal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            icon={<Landmark className="h-5 w-5 text-primary-foreground/60" />}
            cardClassName="bg-[hsl(var(--chart-2))]"
            valueClassName="text-primary-foreground"
          />
          <StatCard
            title="Market Value"
            value={`$${totalCapital.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            icon={<LineChart className="h-5 w-5 text-primary-foreground/60" />}
            cardClassName="bg-[hsl(var(--chart-4))]"
            valueClassName="text-primary-foreground"
          />
      </div>
      <div className="lg:col-span-3">
          <Card className="h-full">
              <CardHeader>
                  <CardTitle>Equity Curve</CardTitle>
              </CardHeader>
              <CardContent className="h-[280px] p-2">
                 <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={history} margin={{ top: 5, right: 20, left: 10, bottom: 0 }}>
                          <defs>
                              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                              </linearGradient>
                          </defs>
                          <Tooltip
                              content={({ active, payload, label }) => {
                                  if (active && payload && payload.length) {
                                      return (
                                          <div className="rounded-lg border bg-background p-2 shadow-sm">
                                              <div className="grid grid-cols-1 gap-2">
                                                  <div className="flex flex-col">
                                                      <span className="text-[0.70rem] uppercase text-muted-foreground">
                                                          Market Value
                                                      </span>
                                                      <span className="font-bold text-foreground">
                                                          ${payload[0].value.toLocaleString()}
                                                      </span>
                                                  </div>
                                              </div>
                                          </div>
                                      );
                                  }
                                  return null;
                              }}
                          />
                          <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" fill="url(#colorValue)" strokeWidth={2} />
                      </AreaChart>
                  </ResponsiveContainer>
              </CardContent>
          </Card>
      </div>
    </div>
  );
}

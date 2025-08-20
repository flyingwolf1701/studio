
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
  const invested = state.longInvested + state.shortInvested;
  const investedPercent = state.totalAllocation > 0 ? (invested / state.totalAllocation * 100).toFixed(0) : '0';

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="lg:col-span-1">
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

      <StatCard
        title="P&L"
        value={`${state.pnl >= 0 ? '+' : ''}$${state.pnl.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        valueClassName={state.pnl >= 0 ? 'text-[hsl(var(--chart-2))]' : 'text-destructive'}
        icon={state.pnl >= 0 ? <TrendingUp className="h-4 w-4 text-muted-foreground" /> : <TrendingDown className="h-4 w-4 text-muted-foreground" />}
        description={`${state.pnlPercent >= 0 ? '+' : ''}${state.pnlPercent.toFixed(2)}%`}
      />

      <StatCard
        title="Total Capital"
        value={`$${state.totalAllocation.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        icon={<BarChart2 className="h-4 w-4 text-muted-foreground" />}
        description={`Unit Value: ${state.unitValue.toFixed(4)}`}
      />
      
      <StatCard
        title="Allocation"
        value={`${investedPercent}%`}
        icon={<Percent className="h-4 w-4 text-muted-foreground" />}
        description={`$${invested.toLocaleString()} of $${state.totalAllocation.toLocaleString()}`}
      />
    </div>
  );
}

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
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      <Card className="xl:col-span-1">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">{state.symbol} Status</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 pt-2">
            <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Current Phase</span>
                <PhaseIndicator phase={state.currentPhase} />
            </div>
            <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Trading</span>
                <span className={cn("text-sm font-semibold", state.isTrading ? 'text-[hsl(var(--chart-2))]' : 'text-destructive')}>
                    {state.isTrading ? 'ACTIVE' : 'STOPPED'}
                </span>
            </div>
        </CardContent>
      </Card>

      <StatCard 
        title="Current Price"
        value={`$${state.currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
        description={`Entry: $${state.entryPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
      />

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

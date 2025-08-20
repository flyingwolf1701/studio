'use client';

import { DonutChart, ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { SystemState } from '@/lib/types';
import type { ChartConfig } from '@/components/ui/chart';

export function AllocationChart({ state }: { state: SystemState }) {
  const cash = state.totalAllocation - state.longInvested - state.shortInvested;
  
  const chartData = [
    { position: 'Long', amount: state.longInvested, fill: 'var(--color-long)' },
    { position: 'Short', amount: state.shortInvested, fill: 'var(--color-short)' },
    { position: 'Cash', amount: cash > 0 ? cash : 0, fill: 'var(--color-cash)' },
  ];

  const chartConfig = {
    amount: {
      label: 'Amount (USD)',
    },
    long: {
      label: 'Long',
      color: 'hsl(var(--chart-2))',
    },
    short: {
      label: 'Short',
      color: 'hsl(var(--chart-5))',
    },
    cash: {
      label: 'Cash',
      color: 'hsl(var(--muted))',
    },
  } satisfies ChartConfig;

  return (
    <Card className="flex flex-col flex-1">
      <CardHeader className="items-center pb-0">
        <CardTitle>Asset Allocation</CardTitle>
        <CardDescription>{state.symbol} Positions</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0 flex items-center justify-center">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <DonutChart
            data={chartData}
            dataKey="amount"
            nameKey="position"
            innerRadius={50}
            strokeWidth={3}
          >
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel 
                formatter={(value, name) => `$${Number(value).toLocaleString()}`}
              />}
            />
            <ChartLegend content={<ChartLegendContent nameKey="position" />} />
          </DonutChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm pt-4">
        <div className="flex w-full justify-between font-medium leading-none text-muted-foreground">
          <span>Total Invested:</span>
          <span>${(state.longInvested + state.shortInvested).toLocaleString()}</span>
        </div>
      </CardFooter>
    </Card>
  );
}

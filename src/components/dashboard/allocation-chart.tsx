
'use client';

import { DonutChart, ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { SystemState } from '@/lib/types';
import type { ChartConfig } from '@/components/ui/chart';

export function AllocationChart({ state }: { state: SystemState }) {
  // The cash for hedge is not explicitly tracked in the same way as longCash.
  // Assuming hedge allocation is always fully invested in either long or short positions.
  const totalAllocation = state.longInvested + state.longCash + state.hedgeLong + state.hedgeShort;
  
  const chartData = [
    { position: 'Long', amount: state.longInvested, fill: 'var(--color-long-invested)' },
    { position: 'Long Cash', amount: state.longCash, fill: 'var(--color-long-cash)' },
    { position: 'Hedge Long', amount: state.hedgeLong, fill: 'var(--color-hedge-long)' },
    { position: 'Hedge Short', amount: state.hedgeShort, fill: 'var(--color-hedge-short)' },
  ];

  const chartConfig = {
    amount: {
      label: 'Amount (USD)',
    },
    'long-invested': {
      label: 'Long',
      color: 'hsl(var(--chart-2))',
    },
    'long-cash': {
      label: 'Long Cash',
      color: 'hsl(var(--chart-2) / 0.5)',
    },
    'hedge-long': {
      label: 'Hedge Long',
      color: 'hsl(var(--chart-1))',
    },
    'hedge-short': {
      label: 'Hedge Short',
      color: 'hsl(var(--chart-5))',
    },
  } satisfies ChartConfig;

  return (
    <Card className="flex flex-col flex-1">
      <CardHeader className="items-center pb-0">
        <CardTitle>Detailed Allocation</CardTitle>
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
        <div className="flex w-full justify-between font-medium leading-none">
          <span>Total Allocation:</span>
          <span>${totalAllocation.toLocaleString()}</span>
        </div>
        <div className="flex w-full justify-between font-medium leading-none text-muted-foreground">
          <span>Total Invested:</span>
          <span>${(state.longInvested + state.hedgeLong + state.hedgeShort).toLocaleString()}</span>
        </div>
      </CardFooter>
    </Card>
  );
}

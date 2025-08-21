
'use client';

import { DonutChart, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import type { SystemState } from '@/lib/types';
import type { ChartConfig } from '@/components/ui/chart';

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

export function AllocationChart({ state }: { state: SystemState }) {
  const chartData = [
    { name: 'Long Invested', value: state.longInvested, fill: 'var(--color-long-invested)' },
    { name: 'Long Cash', value: state.longCash, fill: 'var(--color-long-cash)' },
    { name: 'Hedge Long', value: state.hedgeLong, fill: 'var(--color-hedge-long)' },
    { name: 'Hedge Short', value: state.hedgeShort, fill: 'var(--color-hedge-short)' },
  ];

  return (
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <DonutChart
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={60}
            strokeWidth={5}
          >
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel 
                formatter={(value) => `$${Number(value).toLocaleString()}`}
              />}
            />
          </DonutChart>
        </ChartContainer>
  );
}

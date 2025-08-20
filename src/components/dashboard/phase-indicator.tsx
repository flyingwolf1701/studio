import type { TradingPhase } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const phaseConfig: Record<TradingPhase, { className: string; name: string }> = {
  IDLE: { className: 'bg-muted text-muted-foreground hover:bg-muted', name: 'Idle' },
  ADVANCE: { className: 'bg-[hsl(var(--chart-2))] text-primary-foreground hover:bg-[hsl(var(--chart-2))]', name: 'Advance' },
  RETRACEMENT: { className: 'bg-[hsl(var(--chart-4))] text-primary-foreground hover:bg-[hsl(var(--chart-4))]', name: 'Retracement' },
  DECLINE: { className: 'bg-destructive text-destructive-foreground hover:bg-destructive', name: 'Decline' },
  RECOVERY: { className: 'bg-primary text-primary-foreground hover:bg-primary', name: 'Recovery' },
};

export function PhaseIndicator({ phase }: { phase: TradingPhase }) {
  const config = phaseConfig[phase] || phaseConfig['IDLE'];
  const pingColor = config.className.split(' ')[0];

  return (
    <Badge variant="outline" className={cn("px-2 py-1 text-xs border-0", config.className)}>
        <span className="relative flex h-2 w-2 mr-2">
            <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", pingColor)}></span>
            <span className={cn("relative inline-flex rounded-full h-2 w-2", pingColor)}></span>
        </span>
        {config.name}
    </Badge>
  );
}

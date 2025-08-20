
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Square } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function TradeControls({ isTrading, onToggleTrading }: { isTrading: boolean, onToggleTrading: (isTrading: boolean) => void }) {
  const { toast } = useToast();

  const handleStart = () => {
    onToggleTrading(true);
    toast({
      title: "Trading Started",
      description: "AlgoPulse is now actively trading all favorited pairs.",
      variant: "default",
    });
  };

  const handleStop = () => {
    onToggleTrading(false);
    toast({
      title: "Trading Stopped",
      description: "AlgoPulse has paused trading for all pairs.",
      variant: "destructive",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Global Trade Control</CardTitle>
        <CardDescription>Start or stop the trading bot for all favorited pairs.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <span className="font-medium">Global Status</span>
            <div className={cn("flex items-center gap-2 text-sm font-semibold", isTrading ? 'text-[hsl(var(--chart-2))]' : 'text-destructive')}>
                <span className={cn("h-2 w-2 rounded-full", isTrading ? 'bg-[hsl(var(--chart-2))]' : 'bg-destructive')} />
                {isTrading ? 'Running' : 'Stopped'}
            </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Button onClick={handleStart} disabled={isTrading}>
            <Play className="mr-2 h-4 w-4" />
            Start All
          </Button>
          <Button variant="destructive" onClick={handleStop} disabled={!isTrading}>
            <Square className="mr-2 h-4 w-4" />
            Stop All
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

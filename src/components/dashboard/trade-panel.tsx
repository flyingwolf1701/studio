
'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import type { TradingPair, SystemState } from '@/lib/types';

interface TradePanelProps {
  pair: TradingPair;
  state: SystemState;
}

export function TradePanel({ pair, state }: TradePanelProps) {
  const [side, setSide] = React.useState<'buy' | 'sell'>('buy');
  const [orderType, setOrderType] = React.useState('market');
  const [size, setSize] = React.useState('');
  const [sizePercent, setSizePercent] = React.useState(0);
  const [reduceOnly, setReduceOnly] = React.useState(false);
  const [tpSl, setTpSl] = React.useState(false);

  const availableToTrade = state.longCash + state.hedgeLong;

  const handleSliderChange = (value: number[]) => {
    setSizePercent(value[0]);
    const newSize = (availableToTrade * (value[0] / 100)) / state.currentPrice;
    setSize(newSize.toFixed(4));
  };

  const handleSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSize = e.target.value;
    setSize(newSize);
    const newSizePercent = (parseFloat(newSize) * state.currentPrice / availableToTrade) * 100;
    setSizePercent(Math.min(100, Math.max(0, newSizePercent || 0)));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trade {pair.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-2">
            <Button variant="outline" size="sm">Cross</Button>
            <Button variant="outline" size="sm">20x</Button>
            <Button variant="outline" size="sm">One-Way</Button>
        </div>

        <Tabs value={orderType} onValueChange={setOrderType} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="market">Market</TabsTrigger>
            <TabsTrigger value="limit">Limit</TabsTrigger>
            <TabsTrigger value="pro">Pro</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="grid grid-cols-2 gap-2">
          <Button onClick={() => setSide('buy')} variant={side === 'buy' ? 'default' : 'outline'} className={cn(side === 'buy' && 'bg-[hsl(var(--chart-2))] hover:bg-[hsl(var(--chart-2))] text-white')}>Buy / Long</Button>
          <Button onClick={() => setSide('sell')} variant={side === 'sell' ? 'destructive' : 'outline'} >Sell / Short</Button>
        </div>

        <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
                <span>Available to Trade</span>
                <span>${availableToTrade.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
                <span>Current Position</span>
                <span>0.0000 {pair.name.split('/')[0]}</span>
            </div>
        </div>
        
        <div className="space-y-2">
            <Label htmlFor="size">Size</Label>
            <div className="flex gap-2">
                <Input id="size" placeholder="0.0000" value={size} onChange={handleSizeChange} />
                <Button variant="ghost" className="w-24">{pair.name.split('/')[0]}</Button>
            </div>
        </div>

        <div className="flex items-center gap-4">
            <Slider value={[sizePercent]} onValueChange={handleSliderChange} max={100} step={1} className="w-full" />
            <span className="text-sm font-medium w-16 text-right">{sizePercent.toFixed(0)}%</span>
        </div>

        <div className="space-y-2">
            <div className="flex items-center space-x-2">
                <Checkbox id="reduce-only" checked={reduceOnly} onCheckedChange={(c) => setReduceOnly(!!c)} />
                <Label htmlFor="reduce-only" className="text-sm font-normal">Reduce Only</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox id="tp-sl" checked={tpSl} onCheckedChange={(c) => setTpSl(!!c)} />
                <Label htmlFor="tp-sl" className="text-sm font-normal">Take Profit / Stop Loss</Label>
            </div>
        </div>

        <Button className="w-full" size="lg">Enable Trading</Button>

      </CardContent>
    </Card>
  );
}

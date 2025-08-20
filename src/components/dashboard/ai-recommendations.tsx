'use client';

import { useState } from 'react';
import { Bot, Loader2, Sparkles } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { getAiTradingSuggestions } from '@/app/actions';
import type { AiSuggestion } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';

export function AiRecommendations() {
  const [isLoading, setIsLoading] = useState(false);
  const [marketConditions, setMarketConditions] = useState('Slightly bullish with medium volatility.');
  const [userPreferences, setUserPreferences] = useState('Moderate risk tolerance, prefer major pairs on Binance.');
  const [suggestion, setSuggestion] = useState<AiSuggestion | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSuggestion(null);

    const result = await getAiTradingSuggestions({
        marketConditions,
        userPreferences,
        backtestingData: 'Simulated backtesting shows strength in trends for BTC and ETH, but weakness in sideways markets for XRP.'
    });

    setIsLoading(false);

    if (result.success && result.data) {
        setSuggestion(result.data);
    } else {
        toast({
            title: 'Error',
            description: result.error,
            variant: 'destructive',
        });
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <CardTitle>AI Recommendations</CardTitle>
        </div>
        <CardDescription>Get optimal trading pairs and parameters from our AI assistant.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4">
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <Label htmlFor="marketConditions" className="text-sm font-medium">Market Conditions</Label>
                <Textarea 
                    id="marketConditions"
                    value={marketConditions}
                    onChange={(e) => setMarketConditions(e.target.value)}
                    placeholder="e.g., bullish, bearish, volatile"
                    className="mt-1"
                />
            </div>
             <div>
                <Label htmlFor="userPreferences" className="text-sm font-medium">User Preferences</Label>
                <Input
                    id="userPreferences"
                    value={userPreferences}
                    onChange={(e) => setUserPreferences(e.target.value)}
                    placeholder="e.g., risk tolerance, preferred exchanges"
                    className="mt-1"
                />
            </div>
            <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Generate Suggestions
            </Button>
        </form>

        {(isLoading || suggestion) && <div className="border-t pt-4 space-y-4">
            {isLoading && <div className="flex justify-center items-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>}

            {suggestion && (
            <div className="space-y-4 animate-in fade-in">
                <h3 className="font-semibold">AI Suggestion:</h3>
                <div>
                    <h4 className="font-medium text-sm mb-2">Suggested Pairs</h4>
                    <div className="flex flex-wrap gap-2">
                        {suggestion.suggestedPairs.map(pair => <Badge key={pair}>{pair}</Badge>)}
                    </div>
                </div>
                {suggestion.rationale && (
                    <div>
                        <h4 className="font-medium text-sm mb-1">Rationale</h4>
                        <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md whitespace-pre-wrap">{suggestion.rationale}</p>
                    </div>
                )}
                {suggestion.parameters && (
                    <div>
                        <h4 className="font-medium text-sm mb-1">Parameters</h4>
                        <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md whitespace-pre-wrap">{suggestion.parameters}</p>
                    </div>
                )}
            </div>
            )}
        </div>}
      </CardContent>
    </Card>
  );
}

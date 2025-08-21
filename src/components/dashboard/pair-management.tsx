
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from '@/components/ui/button';
import { Star, Search, SlidersHorizontal } from "lucide-react";
import type { TradingPair } from "@/lib/types";
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AllocationChart } from './allocation-chart';
import type { SystemState } from '@/lib/types';
import { TradePanel } from './trade-panel';


interface PairManagementProps {
  pairs: TradingPair[];
  systemStates: SystemState[];
  onFavoriteToggle: (id: string) => void;
}

export function PairManagement({ pairs, systemStates, onFavoriteToggle }: PairManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPairId, setSelectedPairId] = useState<string | null>(pairs.find(p => p.isFavorite)?.id || (pairs.length > 0 ? pairs[0].id : null));

  const filteredPairs = pairs.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  const favoritedPairs = pairs.filter(p => p.isFavorite);
  const selectedSystemState = systemStates.find(s => s.id === selectedPairId);
  const selectedPair = pairs.find(p => p.id === selectedPairId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 h-full">
        <div className="lg:col-span-3">
            <Card className="h-full flex flex-col">
                <CardHeader>
                    <CardTitle>Pair Management</CardTitle>
                    <CardDescription>Select a pair to view details. Favorited pairs are actively traded.</CardDescription>
                    <div className="relative mt-2">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search pairs..."
                            className="pl-8"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </CardHeader>
                <CardContent className="flex-1 p-0">
                    <ScrollArea className="h-[calc(100vh-220px)]">
                    <Table>
                        <TableHeader className="sticky top-0 bg-card">
                        <TableRow>
                            <TableHead>Pair</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead className="text-right w-[80px]">Favorite</TableHead>
                        </TableRow>
                        </TableHeader>
                        <TableBody>
                        {filteredPairs.length > 0 ? filteredPairs.map(pair => {
                            const state = systemStates.find(s => s.id === pair.id);
                            return (
                                <TableRow 
                                key={pair.id} 
                                onClick={() => setSelectedPairId(pair.id)}
                                className={cn("cursor-pointer", selectedPairId === pair.id && "bg-muted/50")}
                                >
                                <TableCell className="font-medium">{pair.name}</TableCell>
                                <TableCell>${state?.currentPrice.toLocaleString() || 'N/A'}</TableCell>
                                <TableCell className="text-right">
                                    <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    onClick={(e) => {
                                        e.stopPropagation(); // prevent row click from firing
                                        onFavoriteToggle(pair.id);
                                    }}
                                    >
                                    <Star className={cn("h-4 w-4", pair.isFavorite ? "text-[hsl(var(--chart-4))] fill-current" : "text-muted-foreground")} />
                                    </Button>
                                </TableCell>
                                </TableRow>
                            )
                        }) : (
                            <TableRow>
                            <TableCell colSpan={3} className="text-center text-muted-foreground">
                                No pairs found.
                            </TableCell>
                            </TableRow>
                        )}
                        </TableBody>
                    </Table>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-2">
            {selectedSystemState && selectedPair ? (
                <div className="space-y-6">
                    <TradePanel 
                        pair={selectedPair} 
                        state={selectedSystemState} 
                        favoritedPairs={favoritedPairs}
                        onSelectPair={setSelectedPairId}
                    />
                    <Card>
                        <CardHeader>
                           <CardTitle className="flex items-center justify-between">
                             <span>Detailed Allocation</span>
                             <Button variant="ghost" size="icon">
                                <SlidersHorizontal className="h-4 w-4" />
                             </Button>
                           </CardTitle>
                           <CardDescription>{selectedSystemState.symbol} Positions</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <AllocationChart state={selectedSystemState} />
                        </CardContent>
                    </Card>
                </div>
            ) : (
                <Card className="flex items-center justify-center h-full">
                    <CardContent>
                        <p className="text-muted-foreground">Select a pair to see details.</p>
                    </CardContent>
                </Card>
            )}
        </div>
    </div>
  );
}

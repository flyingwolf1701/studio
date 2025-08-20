
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from '@/components/ui/button';
import { Star, Search } from "lucide-react";
import type { TradingPair } from "@/lib/types";
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

interface PairManagementProps {
  pairs: TradingPair[];
  selectedPairId: string;
  onSelectPair: (id: string) => void;
  onFavoriteToggle: (id: string) => void;
}

export function PairManagement({ pairs, selectedPairId, onSelectPair, onFavoriteToggle }: PairManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPairs = pairs.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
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
        <ScrollArea className="h-[300px]">
          <Table>
            <TableHeader className="sticky top-0 bg-card">
              <TableRow>
                <TableHead>Pair</TableHead>
                <TableHead className="text-right w-[80px]">Favorite</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPairs.length > 0 ? filteredPairs.map(pair => (
                <TableRow 
                  key={pair.id} 
                  onClick={() => onSelectPair(pair.id)}
                  className={cn("cursor-pointer", selectedPairId === pair.id && "bg-muted/50")}
                >
                  <TableCell className="font-medium">{pair.name}</TableCell>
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
              )) : (
                <TableRow>
                  <TableCell colSpan={2} className="text-center text-muted-foreground">
                    No pairs found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

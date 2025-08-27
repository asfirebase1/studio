"use client";

import type { FC } from 'react';
import { useState, useEffect, useMemo } from 'react';
import type { StateData, PriceRecord } from '@/types';
import { flagAnomalousData, type FlagAnomalousDataOutput } from '@/ai/flows/flag-anomalous-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle, MapPin, TrendingDown, TrendingUp, ArrowRight } from "lucide-react";
import { ScrollArea } from '@/components/ui/scroll-area';

type AnomalyData = Record<string, { isAnomalous: boolean; deviationPercentage?: number }>;

interface DashboardProps {
  initialData: StateData[];
}

const Dashboard: FC<DashboardProps> = ({ initialData }) => {
  const allStateIds = useMemo(() => initialData.map(s => s.id), [initialData]);
  const [selectedStateIds, setSelectedStateIds] = useState<string[]>(() => allStateIds.slice(0, 5));
  const [anomalyData, setAnomalyData] = useState<AnomalyData>({});
  const [isLoadingAnomalies, setIsLoadingAnomalies] = useState(true);

  useEffect(() => {
    const detectAnomalies = async () => {
      setIsLoadingAnomalies(true);
      
      const statesToProcess = initialData
        .filter(state => state.prices.length >= 2)
        .map(state => ({
            id: state.id,
            latestPrice: state.prices[0].price,
            recentPrices: state.prices.slice(1, 5).map(p => p.price),
        }));

      try {
        const result = await flagAnomalousData({ states: statesToProcess });
        
        const newAnomalyData = initialData.reduce((acc, state) => {
          const anomalyResult = result.results.find(r => r.id === state.id);
          acc[state.id] = anomalyResult || { isAnomalous: false, deviationPercentage: 0 };
          return acc;
        }, {} as AnomalyData);

        setAnomalyData(newAnomalyData);
      } catch (error) {
        console.error('Error flagging anomaly data:', error);
        // In case of a bulk API error, mark all as normal
        const newAnomalyData = initialData.reduce((acc, state) => {
          acc[state.id] = { isAnomalous: false, deviationPercentage: 0 };
          return acc;
        }, {} as AnomalyData);
        setAnomalyData(newAnomalyData);
      } finally {
        setIsLoadingAnomalies(false);
      }
    };

    if (initialData.length > 0) {
      detectAnomalies();
    }
  }, [initialData]);

  const handleStateSelection = (stateId: string, checked: boolean) => {
    setSelectedStateIds(prev =>
      checked ? [...prev, stateId] : prev.filter(id => id !== stateId)
    );
  };

  const filteredData = useMemo(() => {
    return initialData.filter(state => selectedStateIds.includes(state.id));
  }, [initialData, selectedStateIds]);

  const getPriceChange = (prices: PriceRecord[]) => {
    if (prices.length < 2) return { change: 0, percentage: 0 };
    const latest = prices[0].price;
    const previous = prices[1].price;
    const change = latest - previous;
    const percentage = (change / previous) * 100;
    return { change, percentage };
  };

  return (
    <TooltipProvider>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Select States</CardTitle>
              <CardDescription>Choose states to track.</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96 pr-4">
                <div className="grid gap-4">
                  {initialData.map(state => (
                    <div key={state.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={state.id}
                        checked={selectedStateIds.includes(state.id)}
                        onCheckedChange={(checked) => handleStateSelection(state.id, !!checked)}
                      />
                      <Label htmlFor={state.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer">
                        {state.name}
                      </Label>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Diesel Prices Overview</CardTitle>
              <CardDescription>Latest prices and anomaly detection for selected states.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>State</TableHead>
                    <TableHead className="text-right">Current Price (₹)</TableHead>
                    <TableHead className="text-right">Change</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoadingAnomalies ? (
                    Array.from({ length: selectedStateIds.length || 5 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-28 ml-auto" /></TableCell>
                        <TableCell className="text-center"><Skeleton className="h-5 w-10 mx-auto" /></TableCell>
                      </TableRow>
                    ))
                  ) : filteredData.length > 0 ? (
                    filteredData.map(state => {
                      const { change } = getPriceChange(state.prices);
                      const anomaly = anomalyData[state.id];
                      return (
                        <TableRow key={state.id}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              {state.name}
                            </div>
                          </TableCell>
                          <TableCell className="text-right font-mono text-lg">{state.prices[0].price.toFixed(2)}</TableCell>
                          <TableCell className="text-right">
                            <div className={`flex items-center justify-end gap-1 font-medium ${change > 0 ? 'text-red-500' : change < 0 ? 'text-green-600' : 'text-muted-foreground'}`}>
                              {change !== 0 && (change > 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />)}
                              {change === 0 && <ArrowRight className="h-4 w-4" />}
                              <span>{change.toFixed(2)}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            {anomaly?.isAnomalous ? (
                              <Tooltip>
                                <TooltipTrigger>
                                  <Badge variant="destructive" className="flex items-center gap-1">
                                    <AlertTriangle className="h-3 w-3" />
                                    Anomaly
                                  </Badge>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Price deviates by {anomaly.deviationPercentage?.toFixed(2)}% from recent average.</p>
                                </TooltipContent>
                              </Tooltip>
                            ) : (
                              <Badge variant="secondary" className="text-green-700 bg-green-100">Normal</Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })
                  ) : (
                     <TableRow>
                        <TableCell colSpan={4} className="text-center h-24">
                            No states selected. Please choose a state to view its price data.
                        </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default Dashboard;

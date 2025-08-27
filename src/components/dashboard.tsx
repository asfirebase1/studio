"use client";

import type { FC } from 'react';
import { useState, useEffect, useMemo } from 'react';
import type { CityData, PriceRecord } from '@/types';
import { flagAnomalousData, type FlagAnomalousDataOutput } from '@/ai/flows/flag-anomalous-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle, MapPin, TrendingDown, TrendingUp, ArrowRight } from "lucide-react";

type AnomalyData = Record<string, FlagAnomalousDataOutput>;

interface DashboardProps {
  initialData: CityData[];
}

const Dashboard: FC<DashboardProps> = ({ initialData }) => {
  const allCityIds = useMemo(() => initialData.map(c => c.id), [initialData]);
  const [selectedCityIds, setSelectedCityIds] = useState<string[]>(() => allCityIds.slice(0, 4));
  const [anomalyData, setAnomalyData] = useState<AnomalyData>({});
  const [isLoadingAnomalies, setIsLoadingAnomalies] = useState(true);

  useEffect(() => {
    const detectAnomalies = async () => {
      setIsLoadingAnomalies(true);
      const anomalyChecks = initialData.map(async (city) => {
        if (city.prices.length < 2) {
          return { cityId: city.id, result: { isAnomalous: false } };
        }
        const latestPrice = city.prices[0].price;
        const recentPrices = city.prices.slice(1, 5).map(p => p.price);
        try {
          const result = await flagAnomalousData({ latestPrice, recentPrices });
          return { cityId: city.id, result };
        } catch (error) {
          console.error(`Error flagging data for ${city.name}:`, error);
          return { cityId: city.id, result: { isAnomalous: false, deviationPercentage: 0 } };
        }
      });

      const results = await Promise.all(anomalyChecks);
      const newAnomalyData = results.reduce((acc, { cityId, result }) => {
        acc[cityId] = result;
        return acc;
      }, {} as AnomalyData);

      setAnomalyData(newAnomalyData);
      setIsLoadingAnomalies(false);
    };

    if (initialData.length > 0) {
      detectAnomalies();
    }
  }, [initialData]);

  const handleCitySelection = (cityId: string, checked: boolean) => {
    setSelectedCityIds(prev =>
      checked ? [...prev, cityId] : prev.filter(id => id !== cityId)
    );
  };

  const filteredData = useMemo(() => {
    return initialData.filter(city => selectedCityIds.includes(city.id));
  }, [initialData, selectedCityIds]);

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
              <CardTitle>Select Cities</CardTitle>
              <CardDescription>Choose cities to track.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              {initialData.map(city => (
                <div key={city.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={city.id}
                    checked={selectedCityIds.includes(city.id)}
                    onCheckedChange={(checked) => handleCitySelection(city.id, !!checked)}
                  />
                  <Label htmlFor={city.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer">
                    {city.name}
                  </Label>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Diesel Prices Overview</CardTitle>
              <CardDescription>Latest prices and anomaly detection for selected cities.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>City</TableHead>
                    <TableHead className="text-right">Current Price (₹)</TableHead>
                    <TableHead className="text-right">Change</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoadingAnomalies ? (
                    Array.from({ length: selectedCityIds.length || 4 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-28 ml-auto" /></TableCell>
                        <TableCell className="text-center"><Skeleton className="h-5 w-10 mx-auto" /></TableCell>
                      </TableRow>
                    ))
                  ) : filteredData.length > 0 ? (
                    filteredData.map(city => {
                      const { change } = getPriceChange(city.prices);
                      const anomaly = anomalyData[city.id];
                      return (
                        <TableRow key={city.id}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              {city.name}
                            </div>
                          </TableCell>
                          <TableCell className="text-right font-mono text-lg">{city.prices[0].price.toFixed(2)}</TableCell>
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
                            No cities selected. Please choose a city to view its price data.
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

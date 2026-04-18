"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AlertCircle, ShieldAlert, ShieldCheck, MapPin, Activity, Search } from 'lucide-react';

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

// Using Karnataka, India specific locations
const generateMockData = () => {
  return [
    { id: '1', locationName: 'Bangalore (Koramangala)', historicalCrimeRate: 3, recentIncidents: 2, modelRiskScore: 30, category: 'Moderate Risk', date: '2026-04-06' },
    { id: '2', locationName: 'Bangalore (Majestic Area)', historicalCrimeRate: 8, recentIncidents: 15, modelRiskScore: 89, category: 'High Risk', date: '2026-04-06' },
    { id: '3', locationName: 'Mysore (Devaraja Mohalla)', historicalCrimeRate: 4, recentIncidents: 3, modelRiskScore: 40, category: 'Moderate Risk', date: '2026-04-06' },
    { id: '4', locationName: 'Hubli-Dharwad Center', historicalCrimeRate: 7, recentIncidents: 9, modelRiskScore: 76, category: 'High Risk', date: '2026-04-06' },
    { id: '5', locationName: 'Mangalore (Panambur Zone)', historicalCrimeRate: 2, recentIncidents: 1, modelRiskScore: 18, category: 'Safe', date: '2026-04-06' },
    { id: '6', locationName: 'Belagavi (Camp Area)', historicalCrimeRate: 6, recentIncidents: 5, modelRiskScore: 65, category: 'Moderate Risk', date: '2026-04-06' },
    { id: '7', locationName: 'Gulbarga City Zone', historicalCrimeRate: 8, recentIncidents: 12, modelRiskScore: 84, category: 'High Risk', date: '2026-04-06' },
    { id: '8', locationName: 'Udupi (Malpe Beach Road)', historicalCrimeRate: 1, recentIncidents: 0, modelRiskScore: 8, category: 'Safe', date: '2026-04-06' },
    { id: '9', locationName: 'Davangere South', historicalCrimeRate: 4, recentIncidents: 2, modelRiskScore: 35, category: 'Moderate Risk', date: '2026-04-06' },
    { id: '10', locationName: 'Bellary (Cantonment)', historicalCrimeRate: 2, recentIncidents: 0, modelRiskScore: 12, category: 'Safe', date: '2026-04-06' },
  ];
};

const mockData = generateMockData();

export default function AnalyticsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter data based on search input
  const displayData = mockData.filter(d => 
    d.locationName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const distributionData = [
    { name: 'Safe Zones', value: displayData.filter(d => d.category === 'Safe').length },
    { name: 'Moderate Risk', value: displayData.filter(d => d.category === 'Moderate Risk').length },
    { name: 'High Risk', value: displayData.filter(d => d.category === 'High Risk').length },
  ];

  const correlationData = displayData.map(d => ({
    name: d.locationName,
    incidents: d.recentIncidents,
    riskScore: d.modelRiskScore,
  }));

  return (
    <DashboardLayout>
      <div className="space-y-8 p-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight text-foreground flex items-center gap-3">
              <Activity className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
              Karnataka Regional Risk Analysis
            </h2>
            <p className="text-muted-foreground mt-2 max-w-2xl text-lg">
              Insights powered by our Regional Location ML Model. Mapping safe versus high-risk areas across Karnataka, India automatically.
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex flex-col items-end gap-3">
             <Badge variant="outline" className="px-3 py-1 text-sm bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/30 dark:border-indigo-800 dark:text-indigo-300">
                Karnataka Location Filter Active
             </Badge>
          </div>
        </div>

        {/* Global Search Bar */}
        <Card className="border-none shadow-md bg-gradient-to-r from-indigo-50 to-white dark:from-indigo-950/20 dark:to-zinc-900">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="bg-indigo-100 dark:bg-indigo-900/50 p-3 rounded-full text-indigo-600 dark:text-indigo-400 shrink-0">
              <Search className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <label htmlFor="location-search" className="text-sm font-bold text-indigo-900 dark:text-indigo-300 mb-1 block">
                Verify Region Safety
              </label>
              <Input 
                id="location-search"
                type="text" 
                placeholder="Search for a location (e.g. Bangalore, Mysore, Hubli...)" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-lg placeholder:text-muted-foreground/60 border-indigo-200 focus-visible:ring-indigo-500 bg-white dark:bg-zinc-950"
              />
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full max-w-[400px] grid-cols-2 bg-muted/60 p-1 rounded-xl">
            <TabsTrigger value="overview" className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm">Regional Overview</TabsTrigger>
            <TabsTrigger value="data" className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm">Zonal Database</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="mt-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="hover:shadow-lg transition-shadow duration-200 border-none bg-gradient-to-br from-white to-gray-50 dark:from-zinc-900 dark:to-zinc-950 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Matching Areas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900 dark:text-gray-100">{displayData.length}</div>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow duration-200 border-none bg-gradient-to-br from-red-50 to-white dark:from-red-950/30 dark:to-zinc-900 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-red-800 dark:text-red-400">High Risk Areas</CardTitle>
                  <ShieldAlert className="h-4 w-4 text-red-600 dark:text-red-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-red-600 dark:text-red-400">
                    {displayData.filter(d => d.category === "High Risk").length}
                  </div>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow duration-200 border-none bg-gradient-to-br from-amber-50 to-white dark:from-amber-950/30 dark:to-zinc-900 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-amber-800 dark:text-amber-400">Moderate Cautions</CardTitle>
                  <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">
                    {displayData.filter(d => d.category === "Moderate Risk").length}
                  </div>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow duration-200 border-none bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-950/30 dark:to-zinc-900 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-emerald-800 dark:text-emerald-400">Safe Zones</CardTitle>
                  <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                    {displayData.filter(d => d.category === "Safe").length}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-none shadow-sm dark:bg-zinc-900/50">
                <CardHeader>
                  <CardTitle className="text-xl">Safety Distribution in Searched Area</CardTitle>
                  <CardDescription>Visual map of categorized risks for selected regions</CardDescription>
                </CardHeader>
                <CardContent className="h-[350px] flex justify-center items-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={distributionData}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {distributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="drop-shadow-sm" />
                        ))}
                      </Pie>
                      <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Legend verticalAlign="bottom" height={36}/>
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm dark:bg-zinc-900/50">
                <CardHeader>
                  <CardTitle className="text-xl">Recent Incidents vs Risk Score</CardTitle>
                  <CardDescription>Filtering location metrics mapped to the AI Prediction</CardDescription>
                </CardHeader>
                <CardContent className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={correlationData} margin={{ top: 20, right: 30, left: -20, bottom: 50 }}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} vertical={false} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} className="text-xs" tick={{fontSize: 10}} height={80} angle={-45} textAnchor="end" />
                      <YAxis yAxisId="left" orientation="left" stroke="#8884d8" axisLine={false} tickLine={false} className="text-xs" />
                      <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" axisLine={false} tickLine={false} className="text-xs" />
                      <RechartsTooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Legend verticalAlign="top" wrapperStyle={{ paddingBottom: '20px' }}/>
                      <Bar yAxisId="left" dataKey="riskScore" name="Risk Score (0-100)" fill="#6366f1" radius={[4, 4, 0, 0]} />
                      <Bar yAxisId="right" dataKey="incidents" name="Recent Incidents" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="data" className="mt-6">
            <Card className="border-none shadow-sm dark:bg-zinc-900/40">
              <CardHeader>
                <CardTitle className="text-2xl font-bold flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-indigo-500" />
                  Karnataka Zonal Safety Database
                </CardTitle>
                <CardDescription>
                  Tabular view of locations based on your search query
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-xl border overflow-hidden">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="font-semibold text-foreground">Karnataka Location</TableHead>
                        <TableHead className="font-semibold text-foreground hidden md:table-cell text-center">Historical Crime Rate</TableHead>
                        <TableHead className="font-semibold text-foreground text-center">Recent Incidents</TableHead>
                        <TableHead className="font-semibold text-foreground text-right w-[180px]">Predicted Risk Score</TableHead>
                        <TableHead className="font-semibold text-foreground text-right">Caution Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {displayData.length > 0 ? displayData.map((record) => (
                        <TableRow key={record.id} className="cursor-pointer hover:bg-muted/50 transition-colors">
                          <TableCell className="font-medium">{record.locationName}</TableCell>
                          <TableCell className="hidden md:table-cell text-center text-muted-foreground">{record.historicalCrimeRate}/10</TableCell>
                          <TableCell className="text-center">{record.recentIncidents}</TableCell>
                          <TableCell className="text-right font-medium">
                            <span className={`px-2 py-1 rounded-md text-xs font-bold ${
                              record.modelRiskScore > 75 ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                              record.modelRiskScore > 35 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                              'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                            }`}>
                              {record.modelRiskScore.toFixed(1)}%
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                             <Badge variant="outline" className={`
                              ${record.category === 'High Risk' ? 'border-red-200 text-red-600 dark:border-red-800' : ''}
                              ${record.category === 'Moderate Risk' ? 'border-amber-200 text-amber-600 dark:border-amber-800' : ''}
                              ${record.category === 'Safe' ? 'border-emerald-200 text-emerald-600 dark:border-emerald-800' : ''}
                             `}>
                               {record.category}
                             </Badge>
                          </TableCell>
                        </TableRow>
                      )) : (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                            No locations matched your search query in Karnataka.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}

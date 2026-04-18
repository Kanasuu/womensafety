'use client'

import { AlertTriangle, TrendingUp, Eye, MapPin, Clock, Shield, Zap, BarChart3 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export function ThreatDetection() {
  const riskData = [
    { location: 'Your Area', risk: 45, incidents: 2 },
    { location: 'Nearby', risk: 62, incidents: 5 },
    { location: 'City Average', risk: 55, incidents: 8 },
  ]

  const threatTrends = [
    { time: 'Mon', incidents: 3, reports: 2 },
    { time: 'Tue', incidents: 2, reports: 3 },
    { time: 'Wed', incidents: 4, reports: 5 },
    { time: 'Thu', incidents: 2, reports: 2 },
    { time: 'Fri', incidents: 5, reports: 6 },
    { time: 'Sat', incidents: 3, reports: 4 },
    { time: 'Sun', incidents: 1, reports: 1 },
  ]

  const threats = [
    { id: 1, type: 'Street Harassment', level: 'medium', locations: '2 blocks away', frequency: '3x this week', trend: 'up' },
    { id: 2, type: 'Package Theft', level: 'low', locations: '5 blocks away', frequency: '1x this week', trend: 'stable' },
    { id: 3, type: 'Loitering Concerns', level: 'low', locations: 'Your area', frequency: '2x this week', trend: 'down' },
  ]

  const getLevelColor = (level: string) => {
    switch(level) {
      case 'high': return 'text-destructive bg-destructive/10'
      case 'medium': return 'text-accent bg-accent/10'
      default: return 'text-primary bg-primary/10'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-foreground">Threat Detection & Analytics</h2>
        <p className="text-muted-foreground">Real-time risk assessment and area safety monitoring</p>
      </div>

      {/* Risk Overview Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Current Risk Level</CardTitle>
            <AlertTriangle className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Medium</div>
            <p className="text-xs text-muted-foreground mt-1">2 active threats nearby</p>
            <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-1/2 bg-accent" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Incidents This Week</CardTitle>
            <BarChart3 className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18</div>
            <p className="text-xs text-muted-foreground mt-1">+40% from last week</p>
            <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Area Safety Rank</CardTitle>
            <Shield className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4th / 10</div>
            <p className="text-xs text-muted-foreground mt-1">Safer than 60% of city</p>
            <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Threat Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Threat Trends</CardTitle>
            <CardDescription>Incidents vs Community Reports</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={threatTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="incidents" stroke="var(--color-accent)" strokeWidth={2} name="Incidents" />
                <Line type="monotone" dataKey="reports" stroke="var(--color-primary)" strokeWidth={2} name="Reports" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Risk Comparison */}
        <Card>
          <CardHeader>
            <CardTitle>Area Risk Comparison</CardTitle>
            <CardDescription>Your area vs nearby & city average</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={riskData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis type="number" />
                <YAxis dataKey="location" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="risk" fill="var(--color-primary)" name="Risk Level" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Active Threats */}
      <Card>
        <CardHeader>
          <CardTitle>Active Threats in Your Area</CardTitle>
          <CardDescription>Ongoing safety concerns to be aware of</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {threats.map(threat => (
            <div key={threat.id} className="p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <p className="font-semibold text-sm text-foreground">{threat.type}</p>
                  <div className="flex gap-3 mt-2 flex-wrap">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      {threat.locations}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {threat.frequency}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={`${getLevelColor(threat.level)} border`}>
                    {threat.level}
                  </Badge>
                  <p className="text-xs mt-2 flex items-center gap-1">
                    {threat.trend === 'up' && <TrendingUp className="h-3 w-3 text-destructive" />}
                    Trend: {threat.trend}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="border-primary/30 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Safety Recommendations
          </CardTitle>
          <CardDescription>AI-powered suggestions based on local threats</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { icon: Clock, title: 'Avoid late evening commutes', desc: 'Street harassment peaks 8-10 PM' },
            { icon: MapPin, title: 'Use well-lit main roads', desc: 'Avoid shortcuts near 5th & Park area' },
            { icon: Eye, title: 'Increase awareness on weekends', desc: 'Higher incident rate Fridays-Sundays' },
          ].map((rec, idx) => {
            const Icon = rec.icon
            return (
              <div key={idx} className="flex gap-3 p-3 rounded-lg bg-card border border-border">
                <Icon className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">{rec.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{rec.desc}</p>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Report a Threat */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Report a Threat</CardTitle>
          <CardDescription>Help the community stay safe by reporting incidents</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">Report Incident to Community</Button>
        </CardContent>
      </Card>
    </div>
  )
}

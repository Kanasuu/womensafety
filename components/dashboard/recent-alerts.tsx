'use client'

import { AlertTriangle, Eye, TrendingUp, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export function RecentAlerts() {
  const alerts = [
    {
      id: 1,
      type: 'Suspicious Activity',
      location: '2 blocks away',
      severity: 'medium',
      time: '3 hours ago',
      description: 'Multiple reports in your area',
    },
    {
      id: 2,
      type: 'Safety Reminder',
      location: 'Home area',
      severity: 'low',
      time: 'Yesterday',
      description: 'Routine evening safety check',
    },
    {
      id: 3,
      type: 'Community Alert',
      location: '5 blocks away',
      severity: 'low',
      time: '2 days ago',
      description: 'Community members reported feeling unsafe',
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-destructive/10 text-destructive border-destructive/20'
      case 'medium':
        return 'bg-accent/10 text-accent border-accent/20'
      default:
        return 'bg-primary/10 text-primary border-primary/20'
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return AlertTriangle
      case 'medium':
        return Eye
      default:
        return TrendingUp
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Recent Alerts & Warnings</CardTitle>
          <CardDescription>Stay informed about safety concerns in your area</CardDescription>
        </div>
        <Button variant="ghost" size="sm">View All</Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {alerts.length > 0 ? (
            alerts.map((alert) => {
              const SeverityIcon = getSeverityIcon(alert.severity)
              return (
                <div
                  key={alert.id}
                  className="flex gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div className="pt-1">
                    <SeverityIcon className={`h-5 w-5 ${
                      alert.severity === 'high' ? 'text-destructive' :
                      alert.severity === 'medium' ? 'text-accent' :
                      'text-primary'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-sm">{alert.type}</p>
                        <p className="text-xs text-muted-foreground mt-1">{alert.description}</p>
                        <div className="flex gap-2 mt-2">
                          <Badge variant="secondary" className="text-xs">
                            {alert.location}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {alert.time}
                          </Badge>
                        </div>
                      </div>
                      <Badge className={`${getSeverityColor(alert.severity)} border`}>
                        {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                      </Badge>
                    </div>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="text-center py-8">
              <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-foreground">All Clear</p>
              <p className="text-xs text-muted-foreground">No active alerts in your area</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

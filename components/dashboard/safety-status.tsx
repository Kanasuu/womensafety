'use client'

import { Clock, MapPin, Eye, Navigation } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export function SafetyStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Location & Status</CardTitle>
        <CardDescription>Real-time safety monitoring</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Location Info */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-primary mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">Current Location</p>
              <p className="text-sm text-muted-foreground">Downtown Central District</p>
              <p className="text-xs text-muted-foreground mt-1">Coordinates: 40.7128° N, 74.0060° W</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-primary mt-0.5" />
            <div className="flex-1">
              <p className="font-medium text-sm">Last Updated</p>
              <p className="text-sm text-muted-foreground">2 minutes ago (Auto-tracking enabled)</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Eye className="h-5 w-5 text-primary mt-0.5" />
            <div className="flex-1">
              <p className="font-medium text-sm">Visibility Status</p>
              <p className="text-sm text-muted-foreground">Active in 3 trusted networks</p>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="bg-muted rounded-lg h-48 flex items-center justify-center border border-border">
          <div className="text-center">
            <Navigation className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Map View</p>
            <p className="text-xs text-muted-foreground mt-1">Location tracking active</p>
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="space-y-3">
          <p className="font-medium text-sm">Recent Activity</p>
          <div className="space-y-2">
            {[
              { time: '2 min ago', action: 'Location updated', status: 'safe' },
              { time: '15 min ago', action: 'Entered Safe Zone: Home', status: 'safe' },
              { time: '1 hour ago', action: 'Left Safe Zone: Office', status: 'safe' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="text-sm text-foreground">{item.action}</p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  Safe
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-4">
          <Button variant="outline" className="flex-1">
            Share Location
          </Button>
          <Button variant="outline" className="flex-1">
            Manage Safe Zones
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

'use client'

import { TrendingUp, Shield, CheckCircle2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'

export function SafetyScore() {
  const score = 82
  const scoreColor = score >= 80 ? 'text-green-600' : score >= 60 ? 'text-accent' : 'text-destructive'
  
  const metrics = [
    { label: 'Emergency Contacts', value: 5, max: 5, percentage: 100 },
    { label: 'Safe Zones Mapped', value: 3, max: 5, percentage: 60 },
    { label: 'Location Tracking', value: true, percentage: 100 },
    { label: 'Document Security', value: 4, max: 5, percentage: 80 },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Safety Score</CardTitle>
        <CardDescription>Preparedness & readiness level</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Score Circle */}
        <div className="flex flex-col items-center justify-center space-y-2">
          <div className="relative w-24 h-24 rounded-full border-8 border-muted flex items-center justify-center bg-muted/30">
            <div className="text-center">
              <div className={`text-3xl font-bold ${scoreColor}`}>{score}</div>
              <div className="text-xs text-muted-foreground">/ 100</div>
            </div>
          </div>
          <p className="text-sm font-medium text-center">Excellent</p>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={`h-1 w-2 rounded-full ${i < Math.round(score / 20) ? 'bg-primary' : 'bg-muted'}`}
              />
            ))}
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="space-y-3 pt-4 border-t border-border">
          <p className="text-sm font-semibold">Key Metrics</p>
          {metrics.map((metric, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{metric.label}</span>
                <span className="font-medium">
                  {typeof metric.value === 'boolean' ? (metric.value ? '✓' : '✗') : `${metric.value}/${metric.max}`}
                </span>
              </div>
              <Progress value={metric.percentage} className="h-1" />
            </div>
          ))}
        </div>

        {/* Improvement Tips */}
        <div className="bg-primary/10 rounded-lg p-3 space-y-2 border border-primary/20">
          <div className="flex gap-2 items-start">
            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-medium text-foreground">Next Step</p>
              <p className="text-xs text-muted-foreground mt-1">Add 2 more safe zones for better coverage</p>
            </div>
          </div>
        </div>

        <Button variant="outline" className="w-full">
          Improve Your Score
        </Button>
      </CardContent>
    </Card>
  )
}

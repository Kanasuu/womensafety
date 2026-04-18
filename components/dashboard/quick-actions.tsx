'use client'

import { AlertTriangle, Phone, Send, Lock, Shield, MapPin } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Fast access to critical functions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Emergency SOS - Prominent */}
        <Button
          size="lg"
          className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground font-semibold h-12"
        >
          <AlertTriangle className="mr-2 h-5 w-5" />
          Emergency SOS
        </Button>

        {/* Quick Alert */}
        <Button
          variant="outline"
          className="w-full border-accent text-accent hover:bg-accent/10"
        >
          <Send className="mr-2 h-4 w-4" />
          Send Quick Alert
        </Button>

        {/* Call Emergency Contact */}
        <Button
          variant="outline"
          className="w-full"
        >
          <Phone className="mr-2 h-4 w-4" />
          Call Primary Contact
        </Button>

        {/* Add Emergency Contacts */}
        <Button
          variant="outline"
          className="w-full"
        >
          <Shield className="mr-2 h-4 w-4" />
          Manage Contacts
        </Button>

        {/* Create Safe Zone */}
        <Button
          variant="outline"
          className="w-full"
        >
          <MapPin className="mr-2 h-4 w-4" />
          Create Safe Zone
        </Button>

        {/* Panic Button Lock */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-sm">
            <Lock className="h-4 w-4 text-muted-foreground" />
            <label className="flex items-center gap-2 cursor-pointer flex-1">
              <input
                type="checkbox"
                className="rounded w-4 h-4 border-border"
                defaultChecked
              />
              <span className="text-muted-foreground">Lock emergency buttons</span>
            </label>
          </div>
          <p className="text-xs text-muted-foreground mt-2 ml-6">
            Prevents accidental activation
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

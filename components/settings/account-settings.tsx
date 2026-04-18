'use client'

import { useState } from 'react'
import { Bell, Lock, Globe, Eye, Accessibility, Save, X, Plus, Trash2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'

export function AccountSettings() {
  const [isEditing, setIsEditing] = useState(false)
  const [emergencyContacts, setEmergencyContacts] = useState([
    { id: 1, name: 'Mom', phone: '+1-555-0001', relation: 'Mother' },
    { id: 2, name: 'Sarah', phone: '+1-555-0002', relation: 'Friend' },
  ])

  const [safeZones, setSafeZones] = useState([
    { id: 1, name: 'Home', address: '123 Main St', radius: 100 },
    { id: 2, name: 'Office', address: '456 Work Ave', radius: 150 },
    { id: 3, name: 'Campus', address: '789 University Rd', radius: 200 },
  ])

  const [notifications, setNotifications] = useState({
    alertsEnabled: true,
    emailNotifications: true,
    smsAlerts: true,
    communityUpdates: true,
    weeklyReport: true,
  })

  const [accessibility, setAccessibility] = useState({
    highContrast: false,
    largeText: false,
    screenReaderOptimized: true,
    reduceMotion: false,
    soundAlerts: true,
    vibrationAlerts: true,
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-foreground">Settings & Preferences</h2>
        <p className="text-muted-foreground">Manage your account, safety settings, and preferences</p>
      </div>

      <Tabs defaultValue="account" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="safety">Safety</TabsTrigger>
          <TabsTrigger value="accessibility">Accessibility</TabsTrigger>
        </TabsList>

        {/* Account Tab */}
        <TabsContent value="account" className="space-y-6">
          {/* Profile Information */}
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Manage your personal information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <Input placeholder="Your name" defaultValue="Jane Smith" disabled={!isEditing} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input placeholder="your@email.com" defaultValue="jane@example.com" disabled={!isEditing} type="email" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <Input placeholder="+1-XXX-XXX-XXXX" defaultValue="+1-555-0000" disabled={!isEditing} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Location</label>
                <Input placeholder="City, State" defaultValue="San Francisco, CA" disabled={!isEditing} />
              </div>
              <Button
                onClick={() => setIsEditing(!isEditing)}
                variant={isEditing ? "outline" : "default"}
                className="w-full"
              >
                {isEditing ? (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </>
                ) : (
                  'Edit Profile'
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Account Security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Account Security
              </CardTitle>
              <CardDescription>Protect your account and data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Lock className="h-4 w-4 mr-2" />
                Change Password
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Enable Two-Factor Authentication
              </Button>
              <Button variant="outline" className="w-full justify-start">
                View Login Activity
              </Button>
              <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive">
                Delete Account
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Preferences
              </CardTitle>
              <CardDescription>Control how you receive alerts and updates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <label key={key} className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) => setNotifications(prev => ({ ...prev, [key]: e.target.checked }))}
                    className="w-4 h-4 border-border rounded cursor-pointer"
                  />
                  <span className="font-medium text-sm capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                </label>
              ))}
            </CardContent>
          </Card>

          {/* Notification Channels */}
          <Card>
            <CardHeader>
              <CardTitle>Notification Channels</CardTitle>
              <CardDescription>Choose how to receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <span className="font-medium text-sm">Push Notifications</span>
                <Badge variant="default">Enabled</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <span className="font-medium text-sm">Email Notifications</span>
                <Badge variant="secondary">Enabled</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <span className="font-medium text-sm">SMS Alerts</span>
                <Badge variant="secondary">Enabled</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Safety Tab */}
        <TabsContent value="safety" className="space-y-6">
          {/* Emergency Contacts */}
          <Card>
            <CardHeader>
              <CardTitle>Emergency Contacts</CardTitle>
              <CardDescription>People to notify in emergency situations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {emergencyContacts.map(contact => (
                <div key={contact.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{contact.name}</p>
                    <p className="text-xs text-muted-foreground">{contact.relation} • {contact.phone}</p>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setEmergencyContacts(prev => prev.filter(c => c.id !== contact.id))}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Emergency Contact
              </Button>
            </CardContent>
          </Card>

          {/* Safe Zones */}
          <Card>
            <CardHeader>
              <CardTitle>Safe Zones</CardTitle>
              <CardDescription>Areas where you feel secure</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {safeZones.map(zone => (
                <div key={zone.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{zone.name}</p>
                    <p className="text-xs text-muted-foreground">{zone.address} • {zone.radius}m radius</p>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setSafeZones(prev => prev.filter(z => z.id !== zone.id))}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Safe Zone
              </Button>
            </CardContent>
          </Card>

          {/* Privacy Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Privacy Settings
              </CardTitle>
              <CardDescription>Control who can see your information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                <input type="checkbox" defaultChecked className="w-4 h-4 border-border rounded" />
                <span className="font-medium text-sm">Profile visible to community members</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                <input type="checkbox" className="w-4 h-4 border-border rounded" />
                <span className="font-medium text-sm">Show my activity in community</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                <input type="checkbox" defaultChecked className="w-4 h-4 border-border rounded" />
                <span className="font-medium text-sm">Allow emergency alert sharing with authorities</span>
              </label>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Accessibility Tab */}
        <TabsContent value="accessibility" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Accessibility className="h-5 w-5" />
                Accessibility Options
              </CardTitle>
              <CardDescription>Customize the interface for your needs</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {Object.entries(accessibility).map(([key, value]) => (
                <label key={key} className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) => setAccessibility(prev => ({ ...prev, [key]: e.target.checked }))}
                    className="w-4 h-4 border-border rounded cursor-pointer"
                  />
                  <span className="font-medium text-sm capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                </label>
              ))}
            </CardContent>
          </Card>

          {/* Display Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Display Settings</CardTitle>
              <CardDescription>Customize how content is displayed</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-2">Text Size</label>
                <div className="flex gap-2">
                  {['Small', 'Normal', 'Large', 'Extra Large'].map(size => (
                    <Button key={size} variant={size === 'Normal' ? 'default' : 'outline'} size="sm">
                      {size}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Color Scheme</label>
                <div className="flex gap-2">
                  {['Light', 'Dark', 'Auto'].map(scheme => (
                    <Button key={scheme} variant={scheme === 'Auto' ? 'default' : 'outline'} size="sm">
                      {scheme}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Alert Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>Alert Preferences</CardTitle>
              <CardDescription>Customize how alerts are delivered</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                <input type="checkbox" defaultChecked className="w-4 h-4 border-border rounded" />
                <span className="font-medium text-sm">Sound notifications</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                <input type="checkbox" defaultChecked className="w-4 h-4 border-border rounded" />
                <span className="font-medium text-sm">Vibration alerts</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                <input type="checkbox" className="w-4 h-4 border-border rounded" />
                <span className="font-medium text-sm">Flash alerts on screen</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                <input type="checkbox" defaultChecked className="w-4 h-4 border-border rounded" />
                <span className="font-medium text-sm">High contrast alerts</span>
              </label>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Save Button */}
      <div className="flex justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button className="bg-primary">Save All Changes</Button>
      </div>
    </div>
  )
}

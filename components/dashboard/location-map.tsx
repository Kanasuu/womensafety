'use client'

import { useState, useEffect } from 'react'
import { MapPin, Loader, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { QuickActions } from './quick-actions'

interface Location {
  latitude: number
  longitude: number
  accuracy: number
}

export function LocationMap() {
  const [location, setLocation] = useState<Location | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    // Get current location
    if ('geolocation' in navigator) {
      const watchId = navigator.geolocation.watchPosition(
        position => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          })
          setLoading(false)
          setError(null)
        },
        err => {
          setError(err.message)
          setLoading(false)
        },
        {
          enableHighAccuracy: true,
          maximumAge: 0,
          timeout: 10000,
        }
      )

      return () => navigator.geolocation.clearWatch(watchId)
    } else {
      setError('Geolocation not supported')
      setLoading(false)
    }
  }, [])

  // Load Leaflet map library dynamically
  useEffect(() => {
    if (!location || mapLoaded) return

    const script = document.createElement('script')
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
    script.async = true
    script.onload = () => {
      const link = document.createElement('link')
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
      link.rel = 'stylesheet'
      document.head.appendChild(link)
      setMapLoaded(true)
    }
    document.head.appendChild(script)
  }, [location, mapLoaded])

  // Initialize map
  useEffect(() => {
    if (!mapLoaded || !location) return

    const mapElement = document.getElementById('location-map')
    if (!mapElement) return

    // @ts-ignore - Leaflet is loaded dynamically
    if (window.L && !mapElement._leafletMap) {
      // @ts-ignore
      const map = window.L.map('location-map').setView(
        [location.latitude, location.longitude],
        16
      )

      // @ts-ignore
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map)

      // Add marker for current location
      // @ts-ignore
      window.L.circleMarker([location.latitude, location.longitude], {
        color: '#0891b2',
        fillColor: '#06b6d4',
        fillOpacity: 0.7,
        weight: 2,
        opacity: 1,
        radius: 8,
      })
        .addTo(map)
        // @ts-ignore
        .bindPopup(`<div class="text-sm"><strong>Current Location</strong><br/>Accuracy: ±${Math.round(location.accuracy)}m</div>`)

      // @ts-ignore
      mapElement._leafletMap = map
    }
  }, [mapLoaded, location])

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Current Location
            </CardTitle>
            <CardDescription>Real-time location tracking</CardDescription>
          </div>
          {loading && <Loader className="h-4 w-4 animate-spin text-primary" />}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {error ? (
          <div className="flex items-center gap-3 p-3 bg-destructive/10 border border-destructive/30 rounded-lg">
            <AlertCircle className="h-5 w-5 text-destructive" />
            <div className="text-sm text-destructive">{error}</div>
          </div>
        ) : location ? (
          <>
            <div
              id="location-map"
              className="w-full h-64 rounded-lg border border-border bg-muted overflow-hidden"
              style={{ position: 'relative' }}
            />
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Latitude</p>
                <p className="font-mono text-sm font-semibold">{location.latitude.toFixed(6)}</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Longitude</p>
                <p className="font-mono text-sm font-semibold">{location.longitude.toFixed(6)}</p>
              </div>
              <div className="col-span-2 p-3 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Accuracy</p>
                <p className="font-mono text-sm font-semibold">±{Math.round(location.accuracy)} meters</p>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                const mapsUrl = `https://maps.google.com/?q=${location.latitude},${location.longitude}`
                window.open(mapsUrl, '_blank')
              }}
            >
              Open in Google Maps
            </Button>
          </>
        ) : (
          <div className="flex items-center justify-center h-64">
            <Loader className="h-6 w-6 animate-spin text-primary" />
          </div>
        )}
      </CardContent>
    </Card>
  )
}

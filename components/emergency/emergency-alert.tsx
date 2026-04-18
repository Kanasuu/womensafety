'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { AlertTriangle, Phone, Volume2, PhoneOff, Mic, MicOff, Plus, Trash2, X, PhoneCall, PhoneIncoming } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'

interface Contact {
  id: number
  name: string
  phone: string
  email: string
  relation: string
}

export function EmergencyAlert() {
  const [isSOSActive, setIsSOSActive] = useState(false)
  const [sosCountdown, setSosCountdown] = useState(0)
  const sosIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Loud Alarm State
  const [isAlarmActive, setIsAlarmActive] = useState(false)

  // Fake Call State
  const [isFakeCallActive, setIsFakeCallActive] = useState(false)
  const [fakeCallName, setFakeCallName] = useState('')
  const fakeCallAudioRef = useRef<AudioContext | null>(null)
  const fakeCallOscRef = useRef<OscillatorNode | null>(null)

  // Voice Activation State
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [customKeyword, setCustomKeyword] = useState('help')
  const [isListening, setIsListening] = useState(false)
  const [keywordCount, setKeywordCount] = useState(0)
  const recognitionRef = useRef<any>(null)
  const isListeningRef = useRef(false)
  const keywordCountRef = useRef(0)

  // Add Contact State
  const [showAddContact, setShowAddContact] = useState(false)
  const [newContactName, setNewContactName] = useState('')
  const [newContactPhone, setNewContactPhone] = useState('')
  const [newContactEmail, setNewContactEmail] = useState('')
  const [newContactRelation, setNewContactRelation] = useState('')

  // Emergency Contacts (editable)
  const [contacts, setContacts] = useState<Contact[]>([
    { id: 1, name: 'Mom', phone: '6363232558', email: '', relation: 'Mother' },
    { id: 2, name: 'Karan', phone: '9740849067', email: '', relation: 'Best Friend' },
    { id: 3, name: 'Police', phone: '100', email: '', relation: 'Police' },
  ])

  // Track sent alerts
  const [alertsSent, setAlertsSent] = useState<string[]>([])

  // Siren refs
  const sirenContextRef = useRef<AudioContext | null>(null)
  const sirenIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // ==================== CONTACT MANAGEMENT ====================
  const addContact = () => {
    if (!newContactName.trim() || !newContactPhone.trim()) return
    const newId = contacts.length > 0 ? Math.max(...contacts.map(c => c.id)) + 1 : 1
    setContacts(prev => [...prev, {
      id: newId,
      name: newContactName.trim(),
      phone: newContactPhone.trim(),
      email: newContactEmail.trim(),
      relation: newContactRelation.trim() || 'Other',
    }])
    setNewContactName('')
    setNewContactPhone('')
    setNewContactEmail('')
    setNewContactRelation('')
    setShowAddContact(false)
  }

  const deleteContact = (id: number) => {
    setContacts(prev => prev.filter(c => c.id !== id))
  }

  // ==================== SOS — REAL ALERTS ====================
  const locationRef = useRef<{ lat: number; lng: number } | null>(null)

  // Continuously track location so it's ready when SOS fires
  useEffect(() => {
    if ('geolocation' in navigator) {
      const watchId = navigator.geolocation.watchPosition(
        (pos) => {
          locationRef.current = { lat: pos.coords.latitude, lng: pos.coords.longitude }
        },
        () => { },
        { enableHighAccuracy: true, maximumAge: 5000 }
      )
      return () => navigator.geolocation.clearWatch(watchId)
    }
  }, [])

  const getEmergencyMessage = useCallback(() => {
    const loc = locationRef.current
    let msg = `🚨 EMERGENCY SOS! I need help immediately! This is an automated alert from SafeGuard app. Please call me or come to my location right away!`
    if (loc) {
      msg += `\n\n📍 My Live Location:\nhttps://maps.google.com/?q=${loc.lat},${loc.lng}`
      msg += `\n\nCoordinates: ${loc.lat.toFixed(6)}, ${loc.lng.toFixed(6)}`
    } else {
      msg += `\n\n(Location unavailable — please call me immediately)`
    }
    return msg
  }, [])

  const sendSMSAlert = useCallback((targetContacts: Contact[]) => {
    const msg = getEmergencyMessage()
    const logs: string[] = []
    targetContacts.forEach(contact => {
      const cleanPhone = contact.phone.replace(/[^0-9+]/g, '')
      const smsUrl = `sms:${cleanPhone}?body=${encodeURIComponent(msg)}`
      window.open(smsUrl, '_blank')
      logs.push(`📩 SMS opened for ${contact.name} (${cleanPhone})`)
    })
    setAlertsSent(prev => [...prev, ...logs])
  }, [getEmergencyMessage])

  const sendWhatsAppAlert = useCallback((targetContacts: Contact[]) => {
    const msg = getEmergencyMessage()
    const logs: string[] = []
    targetContacts.forEach(contact => {
      const cleanPhone = contact.phone.replace(/[^0-9]/g, '')
      // Add country code if not present (assume India)
      const waPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone
      const waUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`
      window.open(waUrl, '_blank')
      logs.push(`💬 WhatsApp opened for ${contact.name} (+${waPhone})`)
    })
    setAlertsSent(prev => [...prev, ...logs])
  }, [getEmergencyMessage])

  const sendEmailAlert = useCallback((targetContacts: Contact[]) => {
    const msg = getEmergencyMessage()
    const logs: string[] = []
    targetContacts.forEach(contact => {
      if (contact.email) {
        const emailUrl = `mailto:${contact.email}?subject=${encodeURIComponent('🚨 EMERGENCY SOS Alert')}&body=${encodeURIComponent(msg)}`
        window.open(emailUrl, '_blank')
        logs.push(`📧 Email opened for ${contact.name} (${contact.email})`)
      }
    })
    setAlertsSent(prev => [...prev, ...logs])
  }, [getEmergencyMessage])

  const sendCallAlert = useCallback((targetContacts: Contact[]) => {
    const logs: string[] = []
    if (targetContacts.length > 0) {
      const firstContact = targetContacts[0]
      const cleanPhone = firstContact.phone.replace(/[^0-9+]/g, '')
      // Open phone dialer for the first contact
      window.open(`tel:${cleanPhone}`, '_self')
      logs.push(`📞 Calling ${firstContact.name} (${cleanPhone})`)
    }
    setAlertsSent(prev => [...prev, ...logs])
  }, [])

  const triggerAllAlerts = useCallback((targetContacts: Contact[]) => {
    const timestamp = new Date().toLocaleTimeString()
    setAlertsSent(prev => [...prev, `\n--- SOS Triggered at ${timestamp} ---`])
    // Send SMS to all contacts
    sendSMSAlert(targetContacts)
    // Send WhatsApp to all contacts
    sendWhatsAppAlert(targetContacts)
    // Send Email to contacts with email
    sendEmailAlert(targetContacts)
    // Call the first contact
    sendCallAlert(targetContacts)
  }, [sendSMSAlert, sendWhatsAppAlert, sendEmailAlert, sendCallAlert])

  const handleSOSActivation = useCallback(() => {
    setIsSOSActive(true)
    setSosCountdown(5)
    setAlertsSent([])

    // After 5 seconds, send ALL alerts to ALL contacts
    const interval = setInterval(() => {
      setSosCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          triggerAllAlerts(contacts)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    sosIntervalRef.current = interval
  }, [contacts, triggerAllAlerts])

  const cancelSOS = () => {
    setIsSOSActive(false)
    setSosCountdown(0)
    if (sosIntervalRef.current) {
      clearInterval(sosIntervalRef.current)
      sosIntervalRef.current = null
    }
  }

  // ==================== VOICE ACTIVATION ====================
  useEffect(() => {
    keywordCountRef.current = keywordCount
  }, [keywordCount])

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognition) return

    if (!recognitionRef.current) {
      const recognition = new SpeechRecognition()
      recognition.continuous = true
      recognition.interimResults = false  // Only final results for reliability
      recognition.lang = 'en-US'
      recognitionRef.current = recognition
    }

    const recognition = recognitionRef.current

    recognition.onresult = (event: any) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          const transcript = event.results[i][0].transcript.toLowerCase().trim()
          console.log('[Voice] Heard:', transcript)

          const kw = customKeyword.toLowerCase().trim()
          if (!kw) return

          // Only count 1 per spoken phrase — user must say keyword in 3 SEPARATE utterances
          if (transcript.includes(kw)) {
            const newTotal = keywordCountRef.current + 1
            console.log(`[Voice] Keyword "${kw}" detected, total: ${newTotal}/3`)

            if (newTotal >= 3) {
              // Immediately trigger all alerts to the FIRST contact
              console.log('[Voice] 🚨 THRESHOLD REACHED — Triggering emergency alert!')
              if (contacts.length > 0) {
                triggerAllAlerts([contacts[0]])
              }
              setKeywordCount(0)
              keywordCountRef.current = 0
              // also trigger SOS visually
              setIsSOSActive(true)
              setSosCountdown(0)
            } else {
              setKeywordCount(newTotal)
              keywordCountRef.current = newTotal
            }
          }
        }
      }
    }

    recognition.onerror = (event: any) => {
      console.error('[Voice] Error:', event.error)
      if (event.error === 'not-allowed') {
        alert('Microphone access denied. Please allow microphone permissions in your browser settings.')
        isListeningRef.current = false
        setIsListening(false)
        setVoiceEnabled(false)
      }
    }

    recognition.onend = () => {
      // Auto-restart if still supposed to be listening
      if (isListeningRef.current) {
        try {
          setTimeout(() => {
            if (isListeningRef.current) {
              recognition.start()
            }
          }, 100)
        } catch (e) { }
      } else {
        setIsListening(false)
        setVoiceEnabled(false)
      }
    }

    return () => { }
  }, [customKeyword, contacts, triggerAllAlerts])

  const toggleVoiceActivation = () => {
    if (!recognitionRef.current) {
      alert("Voice recognition is not supported in this browser. Please use Chrome.")
      return
    }

    if (!voiceEnabled) {
      isListeningRef.current = true
      setIsListening(true)
      setVoiceEnabled(true)
      setKeywordCount(0)
      keywordCountRef.current = 0
      try {
        recognitionRef.current.start()
      } catch (e) { }
    } else {
      isListeningRef.current = false
      setIsListening(false)
      setVoiceEnabled(false)
      setKeywordCount(0)
      keywordCountRef.current = 0
      try {
        recognitionRef.current.stop()
      } catch (e) { }
    }
  }

  // ==================== SIREN ALARM ====================
  const playLoudAlarm = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    sirenContextRef.current = audioContext

    const osc1 = audioContext.createOscillator()
    const osc2 = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    const distortion = audioContext.createWaveShaper()

    const makeDistortionCurve = (amount: number) => {
      const samples = 44100
      const curve = new Float32Array(samples)
      const deg = Math.PI / 180
      for (let i = 0; i < samples; i++) {
        const x = (i * 2) / samples - 1
        curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x))
      }
      return curve
    }
    distortion.curve = makeDistortionCurve(50)
    distortion.oversample = '4x'

    osc1.type = 'sawtooth'
    osc2.type = 'square'
    osc1.connect(distortion)
    osc2.connect(distortion)
    distortion.connect(gainNode)
    gainNode.connect(audioContext.destination)
    gainNode.gain.setValueAtTime(0.9, audioContext.currentTime)

    const lowFreq = 600, highFreq = 1400, sweepDuration = 0.8
    osc1.frequency.setValueAtTime(lowFreq, audioContext.currentTime)
    osc2.frequency.setValueAtTime(lowFreq + 5, audioContext.currentTime)

    const scheduleSweeps = () => {
      const now = audioContext.currentTime
      for (let i = 0; i < 60; i++) {
        const t = now + i * sweepDuration
        if (i % 2 === 0) {
          osc1.frequency.linearRampToValueAtTime(highFreq, t + sweepDuration)
          osc2.frequency.linearRampToValueAtTime(highFreq + 5, t + sweepDuration)
        } else {
          osc1.frequency.linearRampToValueAtTime(lowFreq, t + sweepDuration)
          osc2.frequency.linearRampToValueAtTime(lowFreq + 5, t + sweepDuration)
        }
      }
    }
    scheduleSweeps()
    osc1.start()
    osc2.start()

    sirenIntervalRef.current = setInterval(() => { scheduleSweeps() }, 30000)
  }

  const stopLoudAlarm = () => {
    if (sirenIntervalRef.current) { clearInterval(sirenIntervalRef.current); sirenIntervalRef.current = null }
    if (sirenContextRef.current) { sirenContextRef.current.close(); sirenContextRef.current = null }
  }

  // ==================== FAKE CALL ====================
  const startFakeCallRingtone = () => {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
    fakeCallAudioRef.current = ctx

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.type = 'sine'

    // Classic phone ring pattern: ring for 1s, silence for 2s, repeat
    const now = ctx.currentTime
    gain.gain.setValueAtTime(0, now)
    for (let cycle = 0; cycle < 10; cycle++) {
      const ringStart = now + cycle * 3
      // Ring on
      gain.gain.setValueAtTime(0.4, ringStart)
      osc.frequency.setValueAtTime(440, ringStart)
      osc.frequency.setValueAtTime(480, ringStart + 0.25)
      osc.frequency.setValueAtTime(440, ringStart + 0.5)
      osc.frequency.setValueAtTime(480, ringStart + 0.75)
      // Ring off
      gain.gain.setValueAtTime(0, ringStart + 1)
    }

    osc.start(now)
    fakeCallOscRef.current = osc
  }

  const stopFakeCallRingtone = () => {
    if (fakeCallOscRef.current) { try { fakeCallOscRef.current.stop() } catch (e) { } fakeCallOscRef.current = null }
    if (fakeCallAudioRef.current) { fakeCallAudioRef.current.close(); fakeCallAudioRef.current = null }
  }

  const triggerFakeCall = () => {
    startFakeCallRingtone()
    setIsFakeCallActive(true)
  }

  const answerFakeCall = () => {
    stopFakeCallRingtone()
    // Stay on the "call" for a moment then close
    setTimeout(() => setIsFakeCallActive(false), 100)
  }

  const declineFakeCall = () => {
    stopFakeCallRingtone()
    setIsFakeCallActive(false)
  }

  // ==================== RENDER ====================
  return (
    <>
      {/* ===== FAKE CALL FULL-SCREEN OVERLAY ===== */}
      {isFakeCallActive && (
        <div className="fixed inset-0 z-[9999] bg-gradient-to-b from-zinc-900 via-zinc-950 to-black flex flex-col items-center justify-between py-16 px-6">
          {/* Top area */}
          <div className="text-center mt-8">
            <p className="text-zinc-400 text-sm mb-2 tracking-widest uppercase">Incoming Call</p>
            <h2 className="text-white text-4xl font-bold mt-2">{fakeCallName}</h2>
            <p className="text-zinc-500 text-sm mt-2">Mobile</p>
          </div>

          {/* Caller avatar / animation */}
          <div className="flex-1 flex items-center justify-center">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-zinc-800 flex items-center justify-center border-4 border-zinc-700">
                <PhoneIncoming className="w-16 h-16 text-green-400 animate-pulse" />
              </div>
              <div className="absolute inset-0 w-32 h-32 rounded-full border-4 border-green-500/30 animate-ping" />
              <div className="absolute -inset-4 w-40 h-40 rounded-full border-2 border-green-500/10 animate-ping" style={{ animationDelay: '0.5s' }} />
            </div>
          </div>

          {/* Bottom buttons */}
          <div className="flex items-center justify-center gap-16 mb-8">
            {/* Decline */}
            <button
              onClick={declineFakeCall}
              className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-900/50 active:scale-95 transition-transform"
            >
              <PhoneOff className="w-9 h-9 text-white" />
            </button>
            {/* Accept */}
            <button
              onClick={answerFakeCall}
              className="w-20 h-20 rounded-full bg-green-600 flex items-center justify-center shadow-lg shadow-green-900/50 active:scale-95 transition-transform"
            >
              <Phone className="w-9 h-9 text-white" />
            </button>
          </div>

          <div className="flex gap-8 text-zinc-500 text-xs">
            <span>Decline</span>
            <span className="w-16" />
            <span>Accept</span>
          </div>
        </div>
      )}

      {/* ===== MAIN PAGE ===== */}
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-foreground">Emergency Alert System</h2>
          <p className="text-muted-foreground">Activate emergency alerts and notify trusted contacts</p>
        </div>

        {/* Emergency SOS Button */}
        <Card className="border-destructive/30 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-destructive">Emergency SOS</CardTitle>
            <CardDescription>Immediate help activation with 5-second countdown</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isSOSActive ? (
              <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-6 text-center space-y-3">
                <div className="flex justify-center">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 bg-destructive/20 rounded-full animate-pulse" />
                    <div className="absolute inset-2 bg-destructive/40 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                    <AlertTriangle className="w-full h-full text-destructive p-3" />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-destructive">SOS ACTIVATED</p>
                  {sosCountdown > 0 ? (
                    <>
                      <p className="text-2xl font-bold text-destructive mt-2">{sosCountdown}s</p>
                      <p className="text-xs text-muted-foreground mt-1">Sending alerts when countdown reaches 0...</p>
                    </>
                  ) : (
                    <>
                      <p className="text-lg font-bold text-green-600 mt-2">✅ Alerts Sent!</p>
                      <p className="text-xs text-muted-foreground mt-1">SMS, WhatsApp, Email & Call dispatched to your emergency contacts</p>
                    </>
                  )}
                </div>

                {/* Show dispatched alerts log */}
                {alertsSent.length > 0 && sosCountdown === 0 && (
                  <div className="bg-muted rounded-lg p-3 text-left max-h-40 overflow-y-auto">
                    <p className="text-xs font-semibold text-muted-foreground mb-1">Alert Dispatch Log:</p>
                    {alertsSent.map((log, idx) => (
                      <p key={idx} className="text-xs text-foreground font-mono">{log}</p>
                    ))}
                  </div>
                )}
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={cancelSOS}
                >
                  {sosCountdown > 0 ? 'Cancel SOS' : 'Dismiss'}
                </Button>
              </div>
            ) : (
              <Button
                size="lg"
                className="w-full h-20 bg-destructive hover:bg-destructive/90 text-destructive-foreground text-lg font-bold"
                onClick={handleSOSActivation}
              >
                <AlertTriangle className="mr-3 h-6 w-6" />
                ACTIVATE SOS NOW
              </Button>
            )}
            <p className="text-xs text-muted-foreground text-center">
              After 5-second countdown, calls and texts all your emergency contacts with your location
            </p>
          </CardContent>
        </Card>

        {/* Loud Alarm & Fake Call Buttons */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Loud Alarm Button */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="h-5 w-5 text-accent" />
                Loud Siren Alarm
              </CardTitle>
              <CardDescription>Alert people around you</CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                size="lg"
                className={`w-full ${isAlarmActive ? 'bg-red-600 hover:bg-red-700 animate-pulse' : 'bg-muted hover:bg-muted'} text-foreground`}
                onClick={() => {
                  if (isAlarmActive) {
                    stopLoudAlarm()
                    setIsAlarmActive(false)
                  } else {
                    playLoudAlarm()
                    setIsAlarmActive(true)
                  }
                }}
              >
                <Volume2 className="mr-2 h-5 w-5" />
                {isAlarmActive ? '🔊 SIREN ACTIVE — TAP TO STOP' : 'Activate Siren Alarm'}
              </Button>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                {isAlarmActive ? 'Siren is blasting! Tap above to silence.' : 'Emits a loud police-style siren to attract attention'}
              </p>
            </CardContent>
          </Card>

          {/* Fake Call Button */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                Fake Call
              </CardTitle>
              <CardDescription>Simulate an incoming call</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <select
                value={fakeCallName}
                onChange={(e) => setFakeCallName(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm"
              >
                {contacts.map(contact => (
                  <option key={contact.id} value={contact.name}>
                    {contact.name}
                  </option>
                ))}
              </select>
              <Button
                size="lg"
                className="w-full bg-primary hover:bg-primary/90"
                onClick={triggerFakeCall}
              >
                <Phone className="mr-2 h-5 w-5" />
                Trigger Fake Call
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Opens a full-screen incoming call from {fakeCallName} with ringtone
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Voice Activation */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Mic className="h-5 w-5 text-primary" />
                  Voice Activation
                </CardTitle>
                <CardDescription>Say your keyword 3 times to auto-trigger emergency alert to first contact</CardDescription>
              </div>
              <Switch checked={voiceEnabled} onCheckedChange={toggleVoiceActivation} />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium">Custom Keyword</label>
              <Input
                type="text"
                placeholder="e.g., 'help', 'emergency'"
                value={customKeyword}
                onChange={(e) => setCustomKeyword(e.target.value.toLowerCase())}
                disabled={voiceEnabled}
                className="font-mono"
              />
            </div>

            {voiceEnabled && (
              <div className="space-y-3">
                <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 text-center">
                  <div className="flex justify-center mb-2">
                    {isListening ? (
                      <div className="relative">
                        <Mic className="h-8 w-8 text-primary animate-pulse" />
                        <div className="absolute -inset-2 border-2 border-primary/30 rounded-full animate-ping" />
                      </div>
                    ) : (
                      <MicOff className="h-8 w-8 text-muted-foreground" />
                    )}
                  </div>
                  <p className="text-sm font-semibold">
                    {isListening ? `🎤 Listening for "${customKeyword}"...` : 'Voice activation inactive'}
                  </p>
                  {contacts.length > 0 && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Will alert: <span className="font-semibold">{contacts[0].name}</span> ({contacts[0].phone})
                    </p>
                  )}
                </div>

                <div className="bg-muted rounded-lg p-4">
                  <p className="text-xs font-medium text-muted-foreground mb-2">HOW IT WORKS:</p>
                  <ol className="text-xs space-y-1 text-muted-foreground list-decimal list-inside">
                    <li>Speak clearly into your microphone</li>
                    <li>Say "<span className="font-bold text-foreground">{customKeyword}</span>" loudly</li>
                    <li>Repeat 3 times to trigger an emergency call + text to your first contact</li>
                  </ol>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`h-10 rounded-lg border-2 flex items-center justify-center text-sm font-bold transition-all duration-300 ${keywordCount >= i
                        ? 'border-primary bg-primary/20 text-primary scale-105'
                        : 'border-muted bg-muted text-muted-foreground'
                        }`}
                    >
                      {keywordCount >= i ? '✓' : i}
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={toggleVoiceActivation}
                >
                  <MicOff className="mr-2 h-4 w-4" />
                  Disable Voice Activation
                </Button>
              </div>
            )}

            {!voiceEnabled && (
              <p className="text-xs text-muted-foreground text-center bg-muted rounded-lg p-3">
                Enable voice activation to trigger SOS by saying your custom keyword 3 times. Works best in Chrome.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Emergency Contacts — Add / Delete */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Emergency Contacts</CardTitle>
                <CardDescription>Manage contacts who will be alerted in an emergency</CardDescription>
              </div>
              <Button
                size="sm"
                variant={showAddContact ? "destructive" : "default"}
                onClick={() => setShowAddContact(!showAddContact)}
              >
                {showAddContact ? <X className="mr-1 h-4 w-4" /> : <Plus className="mr-1 h-4 w-4" />}
                {showAddContact ? 'Cancel' : 'Add Contact'}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Add Contact Form */}
            {showAddContact && (
              <div className="border border-primary/30 bg-primary/5 rounded-lg p-4 space-y-3">
                <p className="text-sm font-semibold text-primary">Add New Emergency Contact</p>
                <Input
                  placeholder="Name (e.g. Mom)"
                  value={newContactName}
                  onChange={(e) => setNewContactName(e.target.value)}
                />
                <Input
                  placeholder="Phone (e.g. +919876543210)"
                  value={newContactPhone}
                  onChange={(e) => setNewContactPhone(e.target.value)}
                />
                <Input
                  placeholder="Email (optional, e.g. mom@gmail.com)"
                  type="email"
                  value={newContactEmail}
                  onChange={(e) => setNewContactEmail(e.target.value)}
                />
                <Input
                  placeholder="Relation (e.g. Mother, Friend)"
                  value={newContactRelation}
                  onChange={(e) => setNewContactRelation(e.target.value)}
                />
                <Button className="w-full" onClick={addContact} disabled={!newContactName.trim() || !newContactPhone.trim()}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Contact
                </Button>
              </div>
            )}

            {/* Contact List */}
            {contacts.length === 0 ? (
              <div className="text-center py-6 text-muted-foreground text-sm">
                No emergency contacts added. Add at least one contact to use SOS features.
              </div>
            ) : (
              contacts.map(contact => (
                <div key={contact.id} className="flex items-center gap-3 p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{contact.name}</p>
                    <p className="text-xs text-muted-foreground">{contact.relation}</p>
                    <p className="text-xs text-muted-foreground font-mono mt-0.5">📞 {contact.phone}</p>
                    {contact.email && <p className="text-xs text-muted-foreground font-mono">✉️ {contact.email}</p>}
                  </div>
                  {contact === contacts[0] && (
                    <Badge variant="outline" className="border-primary/50 text-primary text-xs shrink-0">
                      Voice Primary
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive hover:bg-destructive/10 shrink-0"
                    onClick={() => deleteContact(contact.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </>
  )
}


"use client"

import * as React from "react"
import { Camera, RefreshCcw, AlertCircle, Scan, X, CheckCircle2 } from "lucide-react"
import { aiTicketScanTroubleshooter } from "@/ai/flows/ai-ticket-scan-troubleshooter"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"

export function TicketScanner() {
  const videoRef = React.useRef<HTMLVideoElement>(null)
  const [stream, setStream] = React.useState<MediaStream | null>(null)
  const [scanning, setScanning] = React.useState(false)
  const [progress, setProgress] = React.useState(0)
  const [error, setError] = React.useState<string | null>(null)
  const [troubleshooting, setTroubleshooting] = React.useState<any>(null)
  const [isAiLoading, setIsAiLoading] = React.useState(false)

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment" } 
      })
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
      setError(null)
    } catch (err) {
      setError("Unable to access camera. Please ensure permissions are granted.")
    }
  }

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
    }
  }

  const captureAndScan = async () => {
    if (!videoRef.current) return
    
    setScanning(true)
    setProgress(0)

    // Simulate scanning progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 200)

    // Capture frame (simulated)
    const canvas = document.createElement('canvas')
    canvas.width = videoRef.current.videoWidth
    canvas.height = videoRef.current.videoHeight
    const ctx = canvas.getContext('2d')
    ctx?.drawImage(videoRef.current, 0, 0)
    const dataUri = canvas.toDataURL('image/jpeg')

    // Wait for simulation
    setTimeout(async () => {
      // Randomly fail to show AI troubleshooting
      const shouldFail = Math.random() > 0.5
      
      if (shouldFail) {
        setIsAiLoading(true)
        try {
          const result = await aiTicketScanTroubleshooter({ ticketImageUri: dataUri })
          setTroubleshooting(result)
        } catch (e) {
          setError("AI analysis failed. Please try again with better lighting.")
        } finally {
          setIsAiLoading(false)
        }
      } else {
        setError("success") // Mock success
      }
      setScanning(false)
    }, 2500)
  }

  return (
    <Card className="max-w-2xl mx-auto border-none shadow-2xl overflow-hidden bg-white">
      <CardHeader className="bg-primary/5 pb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary rounded-lg">
            <Scan className="w-6 h-6 text-white" />
          </div>
          <div>
            <CardTitle className="text-xl">Smart Scanner</CardTitle>
            <CardDescription>Instant ticket verification via AI</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {!stream ? (
          <div className="p-12 text-center space-y-6">
            <div className="mx-auto w-24 h-24 rounded-full bg-muted flex items-center justify-center">
              <Camera className="w-10 h-10 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Ready to scan?</h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                Align your ticket within the frame. Our AI will automatically detect numbers and barcodes.
              </p>
            </div>
            <Button onClick={startCamera} className="w-full sm:w-auto px-12 py-6 text-lg font-bold shadow-lg shadow-primary/20">
              Open Camera
            </Button>
          </div>
        ) : (
          <div className="relative">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full aspect-[4/3] object-cover bg-black"
            />
            
            {/* Viewfinder overlay */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="w-64 h-64 border-2 border-white/50 rounded-2xl relative">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-secondary rounded-tl-xl -translate-x-1 -translate-y-1" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-secondary rounded-tr-xl translate-x-1 -translate-y-1" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-secondary rounded-bl-xl -translate-x-1 translate-y-1" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-secondary rounded-br-xl translate-x-1 translate-y-1" />
              </div>
            </div>

            <div className="absolute bottom-6 inset-x-0 flex justify-center gap-4 px-6">
              <Button 
                variant="destructive" 
                size="icon" 
                className="rounded-full w-14 h-14 shadow-xl"
                onClick={stopCamera}
              >
                <X className="w-6 h-6" />
              </Button>
              <Button 
                className="rounded-full w-20 h-20 bg-primary hover:bg-primary/90 shadow-2xl border-4 border-white"
                onClick={captureAndScan}
                disabled={scanning}
              >
                {scanning ? <RefreshCcw className="w-8 h-8 animate-spin" /> : <Camera className="w-8 h-8" />}
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                className="rounded-full w-14 h-14 shadow-xl bg-white"
                onClick={() => {}}
              >
                <RefreshCcw className="w-6 h-6" />
              </Button>
            </div>

            {scanning && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-8">
                <div className="w-full space-y-4 max-w-xs text-center text-white">
                  <Scan className="w-12 h-12 mx-auto animate-pulse text-secondary" />
                  <p className="font-bold text-lg">Analyzing Ticket...</p>
                  <Progress value={progress} className="h-2 bg-white/20" />
                </div>
              </div>
            )}
          </div>
        )}

        <div className="p-6 space-y-4">
          {error === "success" && (
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <AlertTitle className="text-green-800 font-bold">Scan Successful!</AlertTitle>
              <AlertDescription className="text-green-700">
                Ticket #4829 has been verified and added to your wallet.
              </AlertDescription>
            </Alert>
          )}

          {error && error !== "success" && (
            <Alert variant="destructive">
              <AlertCircle className="h-5 w-5" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {isAiLoading && (
            <div className="flex items-center gap-3 p-4 rounded-lg bg-primary/5 animate-pulse">
              <RefreshCcw className="w-5 h-5 text-primary animate-spin" />
              <span className="text-sm font-medium text-primary">AI Troubleshooter at work...</span>
            </div>
          )}

          {troubleshooting && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="p-4 rounded-xl border-2 border-amber-100 bg-amber-50">
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                  <h4 className="font-bold text-amber-900">Interpretation Issues Detected</h4>
                </div>
                <ul className="space-y-2 mb-4">
                  {troubleshooting.issues.map((issue: string, i: number) => (
                    <li key={i} className="text-sm text-amber-800 flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                      {issue}
                    </li>
                  ))}
                </ul>
                <div className="bg-white/50 p-3 rounded-lg border border-amber-200 mb-4">
                  <p className="text-xs text-amber-900 leading-relaxed italic">
                    "{troubleshooting.explanation}"
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-bold text-amber-900 uppercase tracking-wider">Try this:</p>
                  <div className="flex flex-wrap gap-2">
                    {troubleshooting.suggestions.map((s: string, i: number) => (
                      <span key={i} className="px-2 py-1 rounded bg-white border border-amber-200 text-[10px] font-bold text-amber-700 uppercase">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <Button variant="outline" className="w-full" onClick={() => setTroubleshooting(null)}>
                Try Scanning Again
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

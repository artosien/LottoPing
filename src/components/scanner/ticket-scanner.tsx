
"use client"

import * as React from "react"
import { Camera, RefreshCcw, AlertCircle, Scan, X, CheckCircle2 } from "lucide-react"
import { aiTicketScanTroubleshooter } from "@/ai/flows/ai-ticket-scan-troubleshooter"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"

interface TicketScannerProps {
  onClose?: () => void;
}

export function TicketScanner({ onClose }: TicketScannerProps) {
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

  const stopCamera = React.useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
    }
  }, [stream])

  // Auto-start camera when the component mounts (when the sheet slides up)
  React.useEffect(() => {
    startCamera()
    return () => stopCamera()
  }, [])

  const captureAndScan = async () => {
    if (!videoRef.current) return
    
    setScanning(true)
    setProgress(0)

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 200)

    const canvas = document.createElement('canvas')
    canvas.width = videoRef.current.videoWidth
    canvas.height = videoRef.current.videoHeight
    const ctx = canvas.getContext('2d')
    ctx?.drawImage(videoRef.current, 0, 0)
    const dataUri = canvas.toDataURL('image/jpeg')

    setTimeout(async () => {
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
        setError("success")
      }
      setScanning(false)
    }, 2500)
  }

  return (
    <Card className="max-w-2xl mx-auto border-none shadow-none overflow-hidden bg-transparent">
      <CardHeader className="text-center pb-8">
        <div className="flex flex-col items-center gap-3">
          <div className="p-3 bg-primary rounded-2xl shadow-lg">
            <Scan className="w-8 h-8 text-white" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold">Smart Scanner</CardTitle>
            <CardDescription>Align your ticket to verify instantly</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0 space-y-6">
        {stream ? (
          <div className="relative rounded-3xl overflow-hidden shadow-2xl mx-auto max-w-sm border-4 border-white">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full aspect-[3/4] object-cover bg-black"
            />
            
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="w-56 h-72 border-2 border-white/40 rounded-3xl relative">
                <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-secondary rounded-tl-2xl -translate-x-1 -translate-y-1" />
                <div className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-secondary rounded-tr-2xl translate-x-1 -translate-y-1" />
                <div className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-secondary rounded-bl-2xl -translate-x-1 translate-y-1" />
                <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-secondary rounded-br-2xl translate-x-1 translate-y-1" />
                
                {/* Scanning line animation */}
                <div className="absolute top-0 inset-x-0 h-1 bg-secondary shadow-[0_0_15px_rgba(0,255,255,0.8)] animate-[scan_3s_ease-in-out_infinite] opacity-50" />
              </div>
            </div>

            <div className="absolute bottom-6 inset-x-0 flex justify-center gap-6 px-6">
              <Button 
                variant="destructive" 
                size="icon" 
                className="rounded-full w-14 h-14 shadow-xl hover:scale-110 transition-transform"
                onClick={() => {
                  stopCamera();
                  onClose?.();
                }}
              >
                <X className="w-6 h-6" />
              </Button>
              <Button 
                className="rounded-full w-20 h-20 bg-primary hover:bg-primary/90 shadow-2xl border-4 border-white hover:scale-105 transition-all"
                onClick={captureAndScan}
                disabled={scanning}
              >
                {scanning ? <RefreshCw className="w-8 h-8 animate-spin" /> : <Camera className="w-10 h-10" />}
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                className="rounded-full w-14 h-14 shadow-xl bg-white hover:scale-110 transition-transform"
                onClick={() => {
                  stopCamera();
                  startCamera();
                }}
              >
                <RefreshCcw className="w-6 h-6" />
              </Button>
            </div>

            {scanning && (
              <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-8">
                <div className="w-full space-y-4 max-w-xs text-center text-white">
                  <div className="relative">
                    <Scan className="w-16 h-16 mx-auto text-secondary animate-pulse" />
                    <div className="absolute inset-0 bg-secondary/20 blur-xl animate-pulse rounded-full" />
                  </div>
                  <p className="font-bold text-xl tracking-tight">Analyzing Ticket...</p>
                  <Progress value={progress} className="h-2 bg-white/20" />
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="p-12 text-center space-y-6">
            <div className="mx-auto w-24 h-24 rounded-full bg-muted flex items-center justify-center">
              <Camera className="w-10 h-10 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Camera Access Required</h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                Please allow camera access to scan your physical lottery tickets.
              </p>
            </div>
            <Button onClick={startCamera} className="w-full sm:w-auto px-12 py-6 text-lg font-bold shadow-lg shadow-primary/20">
              Open Camera
            </Button>
          </div>
        )}

        <div className="max-w-sm mx-auto space-y-4 px-4 pb-12">
          {error === "success" && (
            <Alert className="bg-green-50 border-green-200 animate-in fade-in zoom-in duration-300">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <AlertTitle className="text-green-800 font-bold">Scan Successful!</AlertTitle>
              <AlertDescription className="text-green-700">
                Ticket #4829 has been verified and added to your wallet.
              </AlertDescription>
            </Alert>
          )}

          {error && error !== "success" && (
            <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="h-5 w-5" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {isAiLoading && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-primary/5 animate-pulse border border-primary/10">
              <RefreshCcw className="w-5 h-5 text-primary animate-spin" />
              <span className="text-sm font-bold text-primary uppercase tracking-tight">AI Analysis in Progress...</span>
            </div>
          )}

          {troubleshooting && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="p-5 rounded-[2rem] border-2 border-amber-100 bg-amber-50 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-1.5 bg-amber-200 rounded-full">
                    <AlertCircle className="w-4 h-4 text-amber-700" />
                  </div>
                  <h4 className="font-bold text-amber-900 uppercase text-xs tracking-wider">Troubleshooting</h4>
                </div>
                <ul className="space-y-3 mb-5">
                  {troubleshooting.issues.map((issue: string, i: number) => (
                    <li key={i} className="text-sm text-amber-800 flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                      {issue}
                    </li>
                  ))}
                </ul>
                <div className="bg-white/60 p-4 rounded-2xl border border-amber-200 mb-5 shadow-inner">
                  <p className="text-xs text-amber-900 leading-relaxed italic">
                    "{troubleshooting.explanation}"
                  </p>
                </div>
                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-amber-900/60 uppercase tracking-widest">Recommended Actions:</p>
                  <div className="flex flex-wrap gap-2">
                    {troubleshooting.suggestions.map((s: string, i: number) => (
                      <span key={i} className="px-3 py-1.5 rounded-full bg-white border border-amber-200 text-[10px] font-bold text-amber-700 uppercase shadow-sm">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <Button variant="outline" className="w-full rounded-2xl py-6 font-bold" onClick={() => setTroubleshooting(null)}>
                Try Scanning Again
              </Button>
            </div>
          )}
        </div>
      </CardContent>

      <style jsx global>{`
        @keyframes scan {
          0%, 100% { top: 0%; }
          50% { top: 100%; }
        }
      `}</style>
    </Card>
  )
}

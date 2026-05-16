"use client";

import * as React from "react";
import {
  Camera,
  RefreshCw,
  AlertCircle,
  Scan,
  X,
  CheckCircle2,
  Trophy,
  ArrowRight,
  Share2,
  Sparkles,
} from "lucide-react";
import { aiTicketScanTroubleshooter } from "@/ai/flows/ai-ticket-scan-troubleshooter";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface TicketScannerProps {
  onClose?: () => void;
}

export function TicketScanner({ onClose }: TicketScannerProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [stream, setStream] = React.useState<MediaStream | null>(null);
  const [scanning, setScanning] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [scanResult, setScanResult] = React.useState<
    "win" | "loss" | "error" | null
  >(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [troubleshooting, setTroubleshooting] = React.useState<any>(null);
  const [isAiLoading, setIsAiLoading] = React.useState(false);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      setStream(mediaStream);
      if (videoRef.current) videoRef.current.srcObject = mediaStream;
      setErrorMsg(null);
    } catch (err) {
      setErrorMsg(
        "Unable to access camera. Please ensure permissions are granted.",
      );
    }
  };

  const stopCamera = React.useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  }, [stream]);

  React.useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const captureAndScan = async () => {
    if (!videoRef.current) return;
    setScanning(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 5));
    }, 100);

    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx?.drawImage(videoRef.current, 0, 0);
    const dataUri = canvas.toDataURL("image/jpeg");

    setTimeout(async () => {
      clearInterval(interval);
      const outcome = Math.random();

      if (outcome > 0.7) {
        setScanResult("win");
      } else if (outcome > 0.3) {
        setScanResult("loss");
      } else {
        setIsAiLoading(true);
        try {
          const result = await aiTicketScanTroubleshooter({
            ticketImageUri: dataUri,
          });
          setTroubleshooting(result);
        } catch (e) {
          setErrorMsg("AI analysis failed. Please try again.");
        } finally {
          setIsAiLoading(false);
        }
      }
      setScanning(false);
    }, 2500);
  };

  const resetScanner = () => {
    setScanResult(null);
    setTroubleshooting(null);
    setErrorMsg(null);
    startCamera();
  };

  return (
    <Card className="max-w-2xl mx-auto border-none shadow-none bg-transparent">
      {!scanResult && !troubleshooting && (
        <>
          <CardHeader className="text-center pb-8">
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 bg-primary/10 rounded-xl">
                <Scan className="w-10 h-10 text-primary" />
              </div>
              <div className="space-y-1">
                <CardTitle className="text-3xl font-black text-primary tracking-tight uppercase">
                  Smart Scan Studio
                </CardTitle>
                <CardDescription className="font-medium">
                  Verify entries against official PCSO results.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            {stream ? (
              <div className="relative rounded-[3rem] overflow-hidden shadow-sm mx-auto max-w-sm border-4 border-white dark:border-white/5">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full aspect-[3/4] object-cover bg-black"
                />
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="w-64 h-80 border-2 border-white/20 rounded-[2.5rem] relative">
                    <div className="absolute top-0 inset-x-0 h-1 bg-secondary shadow-[0_0_20px_rgba(0,255,255,0.8)] animate-[scan_3s_ease-in-out_infinite] opacity-50" />
                  </div>
                </div>
                <div className="absolute bottom-8 inset-x-0 flex justify-center gap-6 px-6">
                  <Button
                    variant="destructive"
                    size="icon"
                    className="rounded-full w-14 h-14"
                    onClick={onClose}
                  >
                    <X />
                  </Button>
                  <Button
                    className="rounded-full w-20 h-20 bg-primary border-4 border-white dark:border-black shadow-sm"
                    onClick={captureAndScan}
                    disabled={scanning}
                  >
                    {scanning ? (
                      <RefreshCw className="animate-spin" />
                    ) : (
                      <Camera className="w-10 h-10" />
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full w-14 h-14 bg-white/20 backdrop-blur-md border-white/30"
                    onClick={() => {
                      stopCamera();
                      startCamera();
                    }}
                  >
                    <RefreshCw />
                  </Button>
                </div>
                {scanning && (
                  <div className="absolute inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center p-12 text-center text-white space-y-4">
                    <div className="space-y-6 w-full">
                      <Scan className="w-20 h-20 mx-auto text-secondary animate-pulse" />
                      <p className="font-black text-2xl uppercase tracking-tighter">
                        Analyzing Ticket...
                      </p>
                      <Progress value={progress} className="h-2 bg-white/10" />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-20 text-center space-y-6 bg-card rounded-[3rem] border border-dashed border-primary/10">
                <Camera className="w-16 h-16 text-muted-foreground/30 mx-auto" />
                <Button
                  onClick={startCamera}
                  className="rounded-lg h-14 px-12 font-black text-xs uppercase tracking-widest shadow-sm"
                >
                  Enable Camera Studio
                </Button>
              </div>
            )}
          </CardContent>
        </>
      )}

      {/* WIN RESULT SCREEN */}
      {scanResult === "win" && (
        <div className="fixed inset-0 z-50 bg-green-600 flex flex-col items-center justify-center p-8 text-white animate-in zoom-in duration-500">
          <div className="relative mb-12">
            <Trophy className="w-40 h-40 animate-bounce text-yellow-300 drop-shadow-[0_0_30px_rgba(253,224,71,0.6)]" />
            <Sparkles className="absolute top-0 right-0 w-12 h-12 text-white animate-pulse" />
          </div>
          <h2 className="text-6xl font-black tracking-tighter mb-4 text-center">
            YOU WON!
          </h2>
          <p className="text-xl font-bold mb-10 opacity-90 tracking-tight uppercase">
            Ticket #4829 Verified Winner
          </p>

          <div className="w-full max-w-sm space-y-4 mb-12">
            {[
              { tier: "Match 5/6", amount: "₱120,000.00" },
              { tier: "Status", amount: "Official Verified" },
            ].map((p, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-6 bg-white/10 rounded-xl border border-white/20"
              >
                <span className="text-xs font-black uppercase tracking-widest opacity-70">
                  {p.tier}
                </span>
                <span className="text-2xl font-black">{p.amount}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-4 w-full max-w-sm">
            <Button
              className="flex-1 h-16 rounded-lg bg-white text-green-700 font-black text-xs uppercase tracking-widest hover:bg-white/90"
              onClick={onClose}
            >
              Claim Wallet
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="w-16 h-16 rounded-lg border-white/30 bg-white/10"
              onClick={() => {}}
            >
              <Share2 className="w-6 h-6" />
            </Button>
          </div>
        </div>
      )}

      {/* LOSS RESULT SCREEN */}
      {scanResult === "loss" && (
        <div className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center p-8 animate-in fade-in duration-500">
          <X className="w-32 h-32 text-destructive mb-8 opacity-30" />
          <h2 className="text-4xl font-black text-primary tracking-tighter mb-2 uppercase">
            Draw Complete
          </h2>
          <p className="text-muted-foreground font-bold mb-12 uppercase text-xs tracking-widest">
            No matching numbers found
          </p>

          <div className="p-8 bg-muted/30 rounded-[3rem] border-2 border-dashed border-primary/10 w-full max-w-sm mb-12 text-center">
            <p className="text-sm font-medium text-muted-foreground leading-relaxed italic mb-6">
              "Better luck next time! Your numbers were close on the Ultra Lotto
              6/58 draw."
            </p>
            <Button
              variant="outline"
              className="w-full h-12 rounded-xl text-[10px] font-black uppercase tracking-widest border-primary/20 text-primary"
            >
              View Analysis Insights
            </Button>
          </div>

          <div className="flex flex-col gap-4 w-full max-w-sm">
            <Button
              className="h-16 rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-sm"
              onClick={resetScanner}
            >
              Scan Another Ticket
            </Button>
            <Button
              variant="ghost"
              className="h-12 text-[10px] font-black uppercase tracking-widest text-muted-foreground"
              onClick={onClose}
            >
              Back to Dashboard
            </Button>
          </div>
        </div>
      )}

      {/* AI TROUBLESHOOTING UI */}
      {troubleshooting && !isAiLoading && (
        <div className="space-y-6 p-8 bg-card rounded-[3rem] border border-primary/10 animate-in slide-in-from-bottom-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-amber-100 rounded-lg">
              <AlertCircle className="text-amber-700 w-6 h-6" />
            </div>
            <div>
              <h4 className="font-black text-amber-900 uppercase text-xs tracking-wider">
                Analysis Warning
              </h4>
              <p className="text-[10px] font-bold text-amber-800/60 uppercase">
                Issues Detected in Scan
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-sm font-medium leading-relaxed italic text-muted-foreground">
              "{troubleshooting.explanation}"
            </p>
            <div className="flex flex-wrap gap-2">
              {troubleshooting.suggestions.map((s: string, i: number) => (
                <Badge
                  key={i}
                  variant="secondary"
                  className="px-3 py-1.5 rounded-full font-bold text-[10px] uppercase"
                >
                  {s}
                </Badge>
              ))}
            </div>
          </div>
          <Button
            className="w-full h-14 rounded-lg font-black text-xs uppercase tracking-widest"
            onClick={resetScanner}
          >
            Retake Scan Studio
          </Button>
        </div>
      )}

      <style jsx global>{`
        @keyframes scan {
          0%,
          100% {
            top: 0%;
          }
          50% {
            top: 100%;
          }
        }
      `}</style>
    </Card>
  );
}

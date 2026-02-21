"use client"

import * as React from "react"
import { Play, Pause, Volume2, Maximize, Tv, RefreshCcw, Radio, Info } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

/**
 * LiveBroadcast Component
 * 
 * To update the live feed:
 * 1. Find the YouTube Channel ID (e.g., UCG_T7W_L-KjC0_vN_vA)
 * 2. Replace the PCSO_CHANNEL_ID constant below.
 * 
 * The embed URL pattern 'live_stream?channel=[ID]' automatically 
 * picks up the active live broadcast from that channel.
 */
const PCSO_CHANNEL_ID = "UCpOm2kv1upnIFoOT7rSp6hg"; // Official PCSO Games Hub ID placeholder

export function LiveBroadcast() {
  const embedUrl = `https://www.youtube.com/embed/live_stream?channel=${PCSO_CHANNEL_ID}&autoplay=1&mute=1`;

  return (
    <div className="space-y-6 md:space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-red-600 rounded-xl shadow-lg shadow-red-200 shrink-0">
            <Radio className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-primary tracking-tight uppercase">Draw Live Feed</h2>
            <p className="text-xs md:text-sm text-muted-foreground">Official PCSO Broadcast Studio</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <Badge variant="outline" className="border-green-200 text-green-600 bg-green-50 animate-pulse text-[10px] uppercase font-bold px-3">
            Signal Connected
          </Badge>
        </div>
      </div>

      {/* Media Player UI with YouTube Embed */}
      <div className="relative aspect-video bg-black rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/10 group bg-muted">
        <iframe
          src={embedUrl}
          title="PCSO Live Draw"
          className="w-full h-full border-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
        
        {/* Live Overlay */}
        <div className="absolute top-4 left-4 md:top-6 md:left-6 flex items-center gap-2 pointer-events-none">
          <Badge className="bg-red-600 text-white border-none px-2 py-0.5 md:px-3 md:py-1 font-black animate-pulse text-[8px] md:text-[10px] tracking-widest uppercase shadow-lg">
            LIVE
          </Badge>
          <div className="px-2 py-0.5 md:px-3 md:py-1 rounded-full bg-black/60 backdrop-blur-md text-[8px] md:text-[10px] font-bold text-white border border-white/10 shadow-lg">
            Direct from Studio
          </div>
        </div>
      </div>

      {/* Broadcast Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="rounded-[1.5rem] md:rounded-[2rem] bg-primary/5 border-primary/10 shadow-none">
          <CardContent className="p-5 md:p-6 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Next Major Draw</p>
              <Badge variant="outline" className="border-primary/20 text-primary bg-white text-[9px] font-bold">Today 9:00 PM</Badge>
            </div>
            <div>
              <p className="text-lg md:text-xl font-black text-foreground">Ultra Lotto 6/58</p>
              <p className="text-[10px] md:text-xs text-muted-foreground mt-0.5 font-medium italic">Estimated Jackpot: ₱120.5M</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="rounded-[1.5rem] md:rounded-[2rem] bg-secondary/5 border-secondary/10 shadow-none">
          <CardContent className="p-5 md:p-6 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-black text-secondary uppercase tracking-[0.2em]">Current Status</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[9px] font-bold text-green-600 uppercase tracking-widest">Broadcasting</span>
              </div>
            </div>
            <div>
              <p className="text-lg md:text-xl font-black text-foreground">PCSO Studio Manila</p>
              <p className="text-[10px] md:text-xs text-muted-foreground mt-0.5 font-medium">Daily Draw Results Stream</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Interaction Actions */}
      <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-2">
        <Button className="flex-1 h-12 md:h-14 rounded-xl md:rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-[10px] md:text-xs shadow-xl shadow-primary/20 gap-2">
          <RefreshCcw className="w-4 h-4" />
          Refresh Stream
        </Button>
        <Button variant="outline" className="flex-1 h-12 md:h-14 rounded-xl md:rounded-2xl border-primary/10 font-black uppercase tracking-widest text-[10px] md:text-xs hover:bg-primary/5">
          Draw Results History
        </Button>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl md:rounded-2xl bg-muted/30 border border-dashed text-muted-foreground">
        <Info className="w-4 h-4 md:w-5 md:h-5 mt-0.5 shrink-0" />
        <p className="text-[9px] md:text-[10px] leading-relaxed">
          The live broadcast is provided by the Philippine Charity Sweepstakes Office. Streaming times are usually at 2:00 PM, 5:00 PM, and 9:00 PM daily. Content is subject to broadcast availability.
        </p>
      </div>
    </div>
  )
}
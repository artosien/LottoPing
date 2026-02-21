"use client"

import * as React from "react"
import { Play, Pause, Volume2, Maximize, Tv, RefreshCcw, Radio } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function LiveBroadcast() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-red-600 rounded-xl shadow-lg shadow-red-200">
            <Radio className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-primary tracking-tight uppercase">Draw Live Feed</h2>
            <p className="text-sm text-muted-foreground">Official PCSO Broadcast Studio</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/5">
          <Tv className="w-5 h-5 text-muted-foreground" />
        </Button>
      </div>

      {/* Media Player UI */}
      <div className="relative aspect-video bg-black rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/10 group">
        <img 
          src="https://picsum.photos/seed/pcso-live-broadcast/1280/720" 
          alt="Live PCSO Broadcast"
          className="w-full h-full object-cover opacity-60"
        />
        
        {/* Live Indicator Overlay */}
        <div className="absolute top-6 left-6 flex items-center gap-2">
          <Badge className="bg-red-600 text-white border-none px-3 py-1 font-black animate-pulse text-[10px] tracking-widest uppercase">LIVE</Badge>
          <div className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-[10px] font-bold text-white/80 border border-white/10">
            12,482 Watching
          </div>
        </div>

        {/* Central Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Button variant="ghost" size="icon" className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 transition-all hover:scale-110 active:scale-95 shadow-2xl group-hover:bg-white/30">
            <Play className="w-10 h-10 fill-white ml-1.5" />
          </Button>
        </div>

        {/* Player Controls Bar */}
        <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end pb-4 px-8 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-6 text-white">
               <Pause className="w-5 h-5 cursor-pointer hover:text-red-400 transition-colors" />
               <Volume2 className="w-5 h-5 cursor-pointer hover:text-red-400 transition-colors" />
               <span className="text-[10px] font-black font-code tracking-widest text-white/70">DRAW_SESSION_2026_02_21</span>
            </div>
            <Maximize className="w-5 h-5 text-white cursor-pointer hover:scale-110 transition-transform" />
          </div>
        </div>
      </div>

      {/* Broadcast Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-6 rounded-[2rem] bg-primary/5 border border-primary/10 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Next Major Draw</p>
            <Badge variant="outline" className="border-primary/20 text-primary bg-white text-[9px] font-bold">In 3h 12m</Badge>
          </div>
          <div>
            <p className="text-xl font-black text-foreground">Ultra Lotto 6/58</p>
            <p className="text-xs text-muted-foreground mt-0.5 font-medium italic">Estimated Jackpot: ₱120.5M</p>
          </div>
        </div>
        
        <div className="p-6 rounded-[2rem] bg-secondary/5 border border-secondary/10 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-black text-secondary uppercase tracking-[0.2em]">Broadcast Status</p>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[9px] font-bold text-green-600 uppercase">Signal Strong</span>
            </div>
          </div>
          <div>
            <p className="text-xl font-black text-foreground">Studio Manila 7</p>
            <p className="text-xs text-muted-foreground mt-0.5 font-medium">Synced with PCSO Central Data</p>
          </div>
        </div>
      </div>

      {/* Interaction Actions */}
      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button className="flex-1 h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20 gap-2">
          <RefreshCcw className="w-4 h-4" />
          Reconnect Signal
        </Button>
        <Button variant="outline" className="flex-1 h-14 rounded-2xl border-primary/10 font-black uppercase tracking-widest text-xs">
          View Previous Broadcasts
        </Button>
      </div>
    </div>
  )
}

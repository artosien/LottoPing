"use client"

import * as React from "react"
import { Play, Pause, Volume2, Maximize, Tv, RefreshCcw, Radio, Info, History, PlayCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

/**
 * LiveBroadcast Component
 * 
 * Integrated with the official PCSO Games Hub YouTube channel.
 * Note: Video IDs for recent draws are updated manually or via API integration.
 */

// Official PCSO Games Hub Channel ID
const PCSO_CHANNEL_ID = "UCpOm2kv1upnIFoOT7rSp6hg"; 

const RECENT_DRAWS = [
  { 
    id: "live", 
    title: "Official PCSO Live Draw", 
    date: "Live Now", 
    isLive: true,
    videoId: `live_stream?channel=${PCSO_CHANNEL_ID}`,
    thumbnail: "https://images.unsplash.com/photo-1596742572447-9121d234d5e8?auto=format&fit=crop&q=80&w=320&h=180"
  },
  { 
    id: "d1", 
    title: "Ultra Lotto 6/58 & 6/49 Draw Results", 
    date: "February 23, 2024", 
    isLive: false,
    videoId: "m2UvV6U9V8k", // Replace with actual PCSO video ID
    thumbnail: "https://img.youtube.com/vi/m2UvV6U9V8k/mqdefault.jpg"
  },
  { 
    id: "d2", 
    title: "Grand Lotto 6/55 & 6/45 Draw Results", 
    date: "February 22, 2024", 
    isLive: false,
    videoId: "j9p6V-z8Uq0", // Replace with actual PCSO video ID
    thumbnail: "https://img.youtube.com/vi/j9p6V-z8Uq0/mqdefault.jpg"
  },
  { 
    id: "d3", 
    title: "Super Lotto 6/49 Draw Results", 
    date: "February 21, 2024", 
    isLive: false,
    videoId: "a7_X3n9kLpM", // Replace with actual PCSO video ID
    thumbnail: "https://img.youtube.com/vi/a7_X3n9kLpM/mqdefault.jpg"
  },
  { 
    id: "d4", 
    title: "Mega Lotto 6/45 Draw Results", 
    date: "February 20, 2024", 
    isLive: false,
    videoId: "k8L2n1o9PpX", // Replace with actual PCSO video ID
    thumbnail: "https://img.youtube.com/vi/k8L2n1o9PpX/mqdefault.jpg"
  }
];

export function LiveBroadcast() {
  const [activeVideo, setActiveVideo] = React.useState(RECENT_DRAWS[0]);

  // Generate the correct embed URL based on whether it's a live stream or a specific video
  const getEmbedUrl = (video: typeof RECENT_DRAWS[0]) => {
    if (video.isLive) {
      return `https://www.youtube.com/embed/live_stream?channel=${PCSO_CHANNEL_ID}&autoplay=1&mute=1&rel=0`;
    }
    return `https://www.youtube.com/embed/${video.videoId}?autoplay=1&rel=0`;
  };

  return (
    <div className="space-y-6 md:space-y-8 pb-12">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-red-600 rounded-2xl shadow-lg shadow-red-200 shrink-0">
            {activeVideo.isLive ? (
              <Radio className="w-5 h-5 text-white animate-pulse" />
            ) : (
              <History className="w-5 h-5 text-white" />
            )}
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-primary tracking-tight uppercase">
              {activeVideo.isLive ? "Official Live Feed" : "PCSO Draw Replay"}
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground">
              PCSO Games Hub • Official Broadcast
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <Badge variant="outline" className={cn(
             "text-[10px] uppercase font-bold px-3 py-1",
             activeVideo.isLive ? "border-red-200 text-red-600 bg-red-50 animate-pulse" : "border-primary/20 text-primary bg-primary/5"
           )}>
            {activeVideo.isLive ? "Broadcasting Live" : "Viewing Archive"}
          </Badge>
        </div>
      </div>

      {/* Media Player Window */}
      <div className="relative aspect-video bg-black rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/10 group">
        <iframe
          key={activeVideo.id}
          src={getEmbedUrl(activeVideo)}
          title="Official PCSO Broadcast"
          className="w-full h-full border-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
        
        {/* Quality Overlay for Visual Polish */}
        <div className="absolute top-4 left-4 md:top-6 md:left-6 flex items-center gap-2 pointer-events-none">
          {activeVideo.isLive && (
            <Badge className="bg-red-600 text-white border-none px-2 py-0.5 md:px-3 md:py-1 font-black animate-pulse text-[8px] md:text-[10px] tracking-widest uppercase shadow-lg">
              LIVE
            </Badge>
          )}
          <div className="px-2 py-0.5 md:px-3 md:py-1 rounded-full bg-black/60 backdrop-blur-md text-[8px] md:text-[10px] font-bold text-white border border-white/10 shadow-lg flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            PCSO Official
          </div>
        </div>
      </div>

      {/* Selection Playlist */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
            <Tv className="w-3.5 h-3.5" />
            Official Channel Playlist
          </h3>
          <p className="text-[10px] font-bold text-primary/60 uppercase">Tap to Switch Stream</p>
        </div>
        
        <ScrollArea className="w-full whitespace-nowrap pb-4">
          <div className="flex gap-4 px-1">
            {RECENT_DRAWS.map((video) => (
              <button
                key={video.id}
                onClick={() => setActiveVideo(video)}
                className={cn(
                  "flex flex-col gap-2 group shrink-0 w-48 transition-all",
                  activeVideo.id === video.id ? "scale-105" : "opacity-70 hover:opacity-100"
                )}
              >
                <div className={cn(
                  "relative aspect-video rounded-xl overflow-hidden border-2 transition-all duration-300",
                  activeVideo.id === video.id ? "border-primary shadow-xl ring-2 ring-primary/20" : "border-transparent"
                )}>
                  <img 
                    src={video.thumbnail} 
                    alt={video.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors flex items-center justify-center">
                    <div className={cn(
                      "w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center text-white drop-shadow-lg transition-all",
                      activeVideo.id === video.id ? "scale-100 opacity-100" : "scale-0 opacity-0 group-hover:scale-90 group-hover:opacity-100"
                    )}>
                      <PlayCircle className="w-6 h-6 fill-white/20" />
                    </div>
                  </div>
                  {video.isLive && (
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  )}
                </div>
                <div className="text-left space-y-0.5 px-1">
                  <p className={cn(
                    "text-[10px] font-black uppercase tracking-tight truncate leading-tight",
                    activeVideo.id === video.id ? "text-primary" : "text-foreground"
                  )}>
                    {video.title}
                  </p>
                  <p className="text-[9px] text-muted-foreground font-bold">{video.date}</p>
                </div>
              </button>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>

      {/* Channel Info Banner */}
      <div className="flex items-start gap-4 p-5 rounded-[1.5rem] bg-primary/5 border border-dashed border-primary/20 text-muted-foreground">
        <div className="p-2 bg-white rounded-xl shadow-sm border border-primary/10">
          <Info className="w-5 h-5 text-primary" />
        </div>
        <div className="space-y-1">
          <p className="text-[10px] md:text-[11px] leading-relaxed font-medium">
            This stream is provided directly by the <strong className="text-primary">PCSO Games Hub</strong> official channel. Standard draw times are daily at 2:00 PM, 5:00 PM, and 9:00 PM. If the live feed is unavailable, please check your network connection or visit the official PCSO social media pages.
          </p>
          <div className="flex gap-4 pt-1">
            <span className="text-[9px] font-black uppercase tracking-widest text-primary/60 flex items-center gap-1">
              <RefreshCcw className="w-2.5 h-2.5" /> Auto-Sync Active
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

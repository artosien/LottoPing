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
 * Integrated with a playlist for recent draws.
 */
const PCSO_CHANNEL_ID = "UCpOm2kv1upnIFoOT7rSp6hg"; 

const RECENT_DRAWS = [
  { 
    id: "live", 
    title: "Official Live Stream", 
    date: "Live Now", 
    isLive: true,
    videoId: `live_stream?channel=${PCSO_CHANNEL_ID}` 
  },
  { 
    id: "d1", 
    title: "Ultra Lotto 6/58 Draw", 
    date: "Oct 25, 2023", 
    isLive: false,
    videoId: "dQw4w9WgXcQ", // Replace with actual YouTube Video ID
    thumbnail: "https://picsum.photos/seed/draw1/320/180"
  },
  { 
    id: "d2", 
    title: "Grand Lotto 6/55 Draw", 
    date: "Oct 24, 2023", 
    isLive: false,
    videoId: "dQw4w9WgXcQ",
    thumbnail: "https://picsum.photos/seed/draw2/320/180"
  },
  { 
    id: "d3", 
    title: "Super Lotto 6/49 Draw", 
    date: "Oct 23, 2023", 
    isLive: false,
    videoId: "dQw4w9WgXcQ",
    thumbnail: "https://picsum.photos/seed/draw3/320/180"
  },
  { 
    id: "d4", 
    title: "Mega Lotto 6/45 Draw", 
    date: "Oct 22, 2023", 
    isLive: false,
    videoId: "dQw4w9WgXcQ",
    thumbnail: "https://picsum.photos/seed/draw4/320/180"
  }
];

export function LiveBroadcast() {
  const [activeVideo, setActiveVideo] = React.useState(RECENT_DRAWS[0]);

  const embedUrl = activeVideo.isLive 
    ? `https://www.youtube.com/embed/${activeVideo.videoId}&autoplay=1&mute=1`
    : `https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1`;

  return (
    <div className="space-y-6 md:space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-red-600 rounded-xl shadow-lg shadow-red-200 shrink-0">
            {activeVideo.isLive ? (
              <Radio className="w-5 h-5 text-white animate-pulse" />
            ) : (
              <History className="w-5 h-5 text-white" />
            )}
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-primary tracking-tight uppercase">
              {activeVideo.isLive ? "Draw Live Feed" : "Draw Archive"}
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground">
              {activeVideo.isLive ? "Official PCSO Broadcast Studio" : activeVideo.title}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <Badge variant="outline" className={cn(
             "text-[10px] uppercase font-bold px-3",
             activeVideo.isLive ? "border-green-200 text-green-600 bg-green-50 animate-pulse" : "border-primary/20 text-primary bg-primary/5"
           )}>
            {activeVideo.isLive ? "Signal Connected" : "Replay Mode"}
          </Badge>
        </div>
      </div>

      {/* Media Player UI with YouTube Embed */}
      <div className="relative aspect-video bg-black rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/10 group bg-muted">
        <iframe
          key={activeVideo.id}
          src={embedUrl}
          title="PCSO Draw Broadcast"
          className="w-full h-full border-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
        
        {/* Live Overlay */}
        <div className="absolute top-4 left-4 md:top-6 md:left-6 flex items-center gap-2 pointer-events-none">
          {activeVideo.isLive ? (
            <Badge className="bg-red-600 text-white border-none px-2 py-0.5 md:px-3 md:py-1 font-black animate-pulse text-[8px] md:text-[10px] tracking-widest uppercase shadow-lg">
              LIVE
            </Badge>
          ) : (
            <Badge className="bg-primary text-white border-none px-2 py-0.5 md:px-3 md:py-1 font-black text-[8px] md:text-[10px] tracking-widest uppercase shadow-lg">
              REPLAY
            </Badge>
          )}
          <div className="px-2 py-0.5 md:px-3 md:py-1 rounded-full bg-black/60 backdrop-blur-md text-[8px] md:text-[10px] font-bold text-white border border-white/10 shadow-lg">
            {activeVideo.isLive ? "Direct from Studio" : activeVideo.date}
          </div>
        </div>
      </div>

      {/* Recent Draws Playlist Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
            <Tv className="w-3.5 h-3.5" />
            Recent Draw Archive
          </h3>
          <p className="text-[10px] font-bold text-primary/60 uppercase">Select to Watch</p>
        </div>
        
        <ScrollArea className="w-full whitespace-nowrap pb-4">
          <div className="flex gap-4">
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
                  "relative aspect-video rounded-xl overflow-hidden border-2 transition-all",
                  activeVideo.id === video.id ? "border-primary shadow-lg" : "border-transparent"
                )}>
                  {video.isLive ? (
                    <div className="w-full h-full bg-gradient-to-br from-red-600 to-primary flex flex-col items-center justify-center p-4">
                      <Radio className="w-8 h-8 text-white mb-2 animate-pulse" />
                      <span className="text-[10px] font-black text-white uppercase tracking-widest">LIVE FEED</span>
                    </div>
                  ) : (
                    <img 
                      src={video.thumbnail} 
                      alt={video.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors flex items-center justify-center">
                    <PlayCircle className={cn(
                      "w-8 h-8 text-white drop-shadow-lg transition-all",
                      activeVideo.id === video.id ? "opacity-100 scale-110" : "opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100"
                    )} />
                  </div>
                  {video.isLive && (
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  )}
                </div>
                <div className="text-left space-y-0.5 px-1">
                  <p className={cn(
                    "text-[10px] font-black uppercase tracking-tight truncate",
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

      <div className="flex items-start gap-3 p-4 rounded-xl md:rounded-2xl bg-muted/30 border border-dashed text-muted-foreground">
        <Info className="w-4 h-4 md:w-5 md:h-5 mt-0.5 shrink-0" />
        <p className="text-[9px] md:text-[10px] leading-relaxed">
          The archive includes the most recent major draws. Official PCSO streaming schedules are usually at 2:00 PM, 5:00 PM, and 9:00 PM daily. Replay content is updated shortly after each live broadcast.
        </p>
      </div>
    </div>
  )
}

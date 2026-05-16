"use client";

import * as React from "react";
import { Radio, Info, RefreshCcw, Youtube } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/**
 * Official PCSO Broadcast Studio
 *
 * Integrated with the official PCSO Games Hub YouTube channel and official playlist series.
 */

export function LiveBroadcast() {
  const PCSO_CHANNEL_ID = "UCpOm2kv1upnIFoOT7rSp6hg";
  const LIVE_URL = `https://www.youtube.com/embed/live_stream?channel=${PCSO_CHANNEL_ID}&autoplay=1&mute=1&rel=0&modestbranding=1&showinfo=0`;
  const PLAYLIST_URL =
    "https://www.youtube.com/embed/videoseries?si=Jy3A72padWaMNglG&list=PLUj-0BAlrv4btd-9a_bDxriYfTj-ohDFF";

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-red-600 rounded-lg shadow-sm shadow-red-200 shrink-0">
            <Radio className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-primary tracking-tight uppercase">
              PCSO Broadcast Studio
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground">
              Official PCSO Games Hub • Professional Feed
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="text-[10px] uppercase font-bold px-3 py-1 border-red-200 text-red-600 bg-red-50 animate-pulse"
          >
            Broadcasting Live
          </Badge>
        </div>
      </div>

      {/* Main Live Stream Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 px-1">
          <Radio className="w-3.5 h-3.5 text-red-600" />
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">
            Current Live Draw
          </h3>
        </div>
        <div className="relative aspect-video bg-black rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-sm border-4 border-white/10 group">
          <iframe
            src={LIVE_URL}
            title="Official PCSO Live Broadcast"
            className="w-full h-full border-none"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>

          <div className="absolute top-4 left-4 md:top-6 md:left-6 flex items-center gap-2 pointer-events-none">
            <Badge className="bg-red-600 text-white border-none px-2 py-0.5 md:px-3 md:py-1 font-black animate-pulse text-[8px] md:text-[10px] tracking-widest uppercase shadow-sm">
              LIVE
            </Badge>
            <div className="px-2 py-0.5 md:px-3 md:py-1 rounded-full bg-black/60 backdrop-blur-md text-[8px] md:text-[10px] font-bold text-white border border-white/10 shadow-sm flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              PCSO Official
            </div>
          </div>
        </div>
      </section>

      {/* Official Playlist Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
            <Youtube className="w-4 h-4 text-red-600" />
            Recent Draws Archive
          </h3>
          <p className="text-[10px] font-bold text-primary/60 uppercase">
            Official PCSO Playlist
          </p>
        </div>

        <div className="relative aspect-video bg-black rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-sm border-4 border-white/5">
          <iframe
            width="100%"
            height="100%"
            src={PLAYLIST_URL}
            title="Official PCSO Playlist"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
      </section>

      <div className="flex items-start gap-4 p-5 rounded-[1.5rem] bg-primary/5 border border-dashed border-primary/20 text-muted-foreground">
        <div className="p-2 bg-white rounded-xl shadow-sm border border-primary/10">
          <Info className="w-5 h-5 text-primary" />
        </div>
        <div className="space-y-1">
          <p className="text-[10px] md:text-[11px] leading-relaxed font-medium">
            This broadcast studio is directly integrated with the{" "}
            <strong className="text-primary">PCSO Games Hub</strong> official
            channel. The playlist above provides access to the most recent draw
            recordings. Standard draw times occur daily at 2:00 PM, 5:00 PM, and
            9:00 PM.
          </p>
          <div className="flex gap-4 pt-1">
            <span className="text-[9px] font-black uppercase tracking-widest text-primary/60 flex items-center gap-1">
              <RefreshCcw className="w-2.5 h-2.5" /> Official Data Stream
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

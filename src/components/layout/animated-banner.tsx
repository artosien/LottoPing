"use client";

import * as React from "react";
import { Zap } from "lucide-react";

export function AnimatedBanner() {
  const jackpots = [
    "Ultra Lotto 6/58: ₱120.5M",
    "Grand Lotto 6/55: ₱49.8M",
    "Super Lotto 6/49: ₱15.2M",
    "Mega Lotto 6/45: ₱8.9M",
    "Lotto 6/42: ₱5.5M",
    "Next Draw: Today 9:00 PM",
    "Instant Verification Ready",
  ];

  return (
    <div className="w-full bg-primary/5 border-b border-primary/10 overflow-hidden py-2 whitespace-nowrap select-none">
      <div className="flex animate-marquee items-center gap-12">
        {/* Loop content twice for seamless marquee */}
        {[...jackpots, ...jackpots].map((text, i) => (
          <div key={i} className="flex items-center gap-2.5 shrink-0">
            <Zap className="w-3 h-3 text-secondary fill-secondary animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/80">
              {text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

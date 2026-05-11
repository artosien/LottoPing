"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

/**
 * A compact version of the lottery heatmap designed for the sidebar.
 * Visualizes number frequencies in a small 7x7 grid.
 */
export function MiniHeatmap() {
  const [numbers, setNumbers] = React.useState<
    { num: number; frequency: number }[]
  >([]);

  React.useEffect(() => {
    // Generate mock data only on the client to prevent hydration errors
    const generated = Array.from({ length: 49 }, (_, i) => ({
      num: i + 1,
      frequency: Math.floor(Math.random() * 100),
    }));
    setNumbers(generated);
  }, []);

  const maxFreq =
    numbers.length > 0 ? Math.max(...numbers.map((n) => n.frequency)) : 0;

  const getColor = (freq: number) => {
    if (maxFreq === 0) return "bg-primary/10";
    const ratio = freq / maxFreq;
    if (ratio > 0.8) return "bg-primary";
    if (ratio > 0.6) return "bg-primary/80";
    if (ratio > 0.4) return "bg-primary/60";
    if (ratio > 0.2) return "bg-primary/40";
    return "bg-primary/10";
  };

  // Placeholder data for initial render (server and client match)
  const displayNumbers =
    numbers.length > 0
      ? numbers
      : Array.from({ length: 49 }, (_, i) => ({ num: i + 1, frequency: 0 }));

  return (
    <TooltipProvider>
      <div className="grid grid-cols-7 gap-1">
        {displayNumbers.map((item) => (
          <Tooltip key={item.num} delayDuration={0}>
            <TooltipTrigger asChild>
              <div
                className={cn(
                  "w-full aspect-square rounded-[2px] transition-all duration-300 hover:scale-125 cursor-help",
                  getColor(item.frequency),
                )}
              />
            </TooltipTrigger>
            <TooltipContent
              side="right"
              className="text-[10px] py-1 px-2 border-none shadow-sm bg-card"
            >
              <p className="font-bold">Number {item.num}</p>
              <p className="text-muted-foreground">{item.frequency} hits</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}

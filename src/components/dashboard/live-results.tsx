"use client";

import * as React from "react";
import {
  RefreshCw,
  Zap,
  TrendingUp,
  Info,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const INITIAL_RESULTS = [
  {
    id: 1,
    name: "Ultra Lotto 6/58",
    nextDraw: "Tue, Fri, Sun • 9:00 PM",
    jackpot: "₱120.5M",
    numbers: [8, 15, 22, 39, 45, 52],
    prizes: [
      { tier: "6 Numbers", winners: 0, amount: "₱120,542,108.00" },
      { tier: "5 Numbers", winners: 12, amount: "₱120,000.00" },
      { tier: "4 Numbers", winners: 842, amount: "₱2,000.00" },
    ],
  },
  {
    id: 2,
    name: "Grand Lotto 6/55",
    nextDraw: "Mon, Wed, Sat • 9:00 PM",
    jackpot: "₱49.8M",
    numbers: [3, 11, 28, 33, 41, 54],
    prizes: [
      { tier: "6 Numbers", winners: 1, amount: "₱49,829,144.00" },
      { tier: "5 Numbers", winners: 45, amount: "₱100,000.00" },
    ],
  },
  {
    id: 3,
    name: "Super Lotto 6/49",
    nextDraw: "Tue, Thu, Sun • 9:00 PM",
    jackpot: "₱15.2M",
    numbers: [5, 12, 21, 30, 38, 44],
    prizes: [{ tier: "6 Numbers", winners: 0, amount: "₱15,200,000.00" }],
  },
];

export function LiveResults() {
  const [results, setResults] = React.useState(INITIAL_RESULTS);
  const [isUpdating, setIsUpdating] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const [openPrizes, setOpenPrizes] = React.useState<number | null>(null);

  React.useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setIsUpdating(true);
      setTimeout(() => {
        setResults((prev) =>
          prev.map((res) => {
            let maxNum = 49;
            if (res.name.includes("58")) maxNum = 58;
            else if (res.name.includes("55")) maxNum = 55;

            return {
              ...res,
              numbers: Array.from(
                { length: 6 },
                () => Math.floor(Math.random() * maxNum) + 1,
              ).sort((a, b) => a - b),
            };
          }),
        );
        setIsUpdating(false);
      }, 1000);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {results.map((lottery) => (
        <Card
          key={lottery.id}
          className="overflow-hidden border-none shadow-sm hover:shadow-sm transition-all duration-500 group bg-card rounded-[2.5rem] border border-primary/5"
        >
          <CardHeader className="flex flex-row items-center justify-between pb-4 space-y-0 bg-primary/5 p-6">
            <div className="space-y-1">
              <CardTitle className="text-xl font-black text-primary tracking-tight">
                {lottery.name}
              </CardTitle>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">
                  {lottery.nextDraw}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6 md:p-8 pt-10">
            {/* 3D Styled Ball Display */}
            <div className="flex flex-wrap gap-3 justify-center mb-8">
              {lottery.numbers.map((num, i) => (
                <div
                  key={i}
                  className={cn(
                    "lotto-ball-3d w-12 h-12 md:w-14 md:h-14 text-lg md:text-xl",
                    "bg-gradient-to-br from-white via-white/90 to-muted dark:from-white/10 dark:via-white/5 dark:to-transparent text-primary dark:text-white",
                    isUpdating ? "animate-bounce" : "group-hover:scale-110",
                  )}
                >
                  <span className="relative z-10 drop-shadow-sm">{num}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between bg-secondary/10 p-4 rounded-lg border border-secondary/20">
                <span className="text-[10px] font-black uppercase tracking-widest text-secondary">
                  Current Jackpot
                </span>
                <span className="text-2xl font-black text-secondary tracking-tighter">
                  {lottery.jackpot}
                </span>
              </div>

              {/* Prize Breakdown Collapsible */}
              <Collapsible
                open={openPrizes === lottery.id}
                onOpenChange={() =>
                  setOpenPrizes(openPrizes === lottery.id ? null : lottery.id)
                }
              >
                <CollapsibleTrigger asChild>
                  <Button
                    variant="ghost"
                    className="w-full h-12 rounded-xl text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary/5"
                  >
                    {openPrizes === lottery.id ? (
                      <>
                        Hide Prize Tiers <ChevronUp className="ml-2 w-4 h-4" />
                      </>
                    ) : (
                      <>
                        View Prize Breakdown{" "}
                        <ChevronDown className="ml-2 w-4 h-4" />
                      </>
                    )}
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="pt-4 space-y-2">
                  {lottery.prizes.map((p, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-3 bg-muted/30 rounded-xl text-[10px] font-bold"
                    >
                      <span className="text-muted-foreground uppercase">
                        {p.tier}
                      </span>
                      <div className="text-right">
                        <p className="text-foreground">{p.amount}</p>
                        <p className="text-[8px] text-muted-foreground">
                          {p.winners} Winners
                        </p>
                      </div>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>

              <div className="flex items-center justify-between pt-4 mt-2 border-t border-dashed border-primary/10">
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em]">
                  <RefreshCw
                    className={cn(
                      "w-3 h-3 text-secondary",
                      isUpdating && "animate-spin",
                    )}
                  />
                  Live Feed
                </div>
                <Button
                  variant="ghost"
                  className="h-8 px-4 rounded-full text-[9px] font-black text-primary hover:bg-primary/10 transition-colors uppercase tracking-widest"
                >
                  History <TrendingUp className="ml-2 w-3 h-3" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

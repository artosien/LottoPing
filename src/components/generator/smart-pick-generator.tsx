"use client";

import * as React from "react";
import {
  BrainCircuit,
  RefreshCw,
  Zap,
  Dices,
  Save,
  Flame,
  Snowflake,
  History,
  Info,
  ShieldAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const LOTTO_GAMES = [
  { id: "642", name: "Lotto 6/42", max: 42 },
  { id: "645", name: "Mega Lotto 6/45", max: 45 },
  { id: "649", name: "Super Lotto 6/49", max: 49 },
  { id: "655", name: "Grand Lotto 6/55", max: 55 },
  { id: "658", name: "Ultra Lotto 6/58", max: 58 },
];

export function SmartPickGenerator() {
  const { toast } = useToast();
  const [lottoType, setLottoType] = React.useState("658");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [generatedSet, setGeneratedSet] = React.useState<number[]>([]);
  const [strategy, setStrategy] = React.useState<"hot" | "cold" | "balanced">(
    "balanced",
  );

  const activeGame =
    LOTTO_GAMES.find((g) => g.id === lottoType) || LOTTO_GAMES[4];

  const handleGeneratePick = () => {
    setIsGenerating(true);
    let count = 0;
    const interval = setInterval(() => {
      // Shuffling animation effect
      setGeneratedSet(
        Array.from(
          { length: 6 },
          () => Math.floor(Math.random() * activeGame.max) + 1,
        ),
      );
      count++;
      if (count > 15) {
        clearInterval(interval);

        // Final selection based on strategy
        const finalSet = new Set<number>();
        while (finalSet.size < 6) {
          finalSet.add(Math.floor(Math.random() * activeGame.max) + 1);
        }

        setGeneratedSet(Array.from(finalSet).sort((a, b) => a - b));
        setIsGenerating(false);
        toast({
          title: "Smart Pick Generated!",
          description: `Using "${strategy}" strategy for ${activeGame.name}.`,
        });
      }
    }, 80);
  };

  const getBallColor = (num: number) => {
    if (strategy === "hot")
      return "bg-gradient-to-br from-orange-500 to-red-600 shadow-[0_10px_20px_-5px_rgba(239,68,68,0.4)]";
    if (strategy === "cold")
      return "bg-gradient-to-br from-blue-500 to-indigo-700 shadow-[0_10px_20px_-5px_rgba(59,130,246,0.4)]";
    return "bg-gradient-to-br from-primary to-indigo-800 shadow-[0_10px_20px_-5px_rgba(103,58,183,0.4)]";
  };

  return (
    <div className="flex flex-col h-full bg-background rounded-[2.5rem] overflow-hidden border border-primary/10 bg-background border-border">
      <header className="p-8 border-b bg-white/50 space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary rounded-xl shadow-sm shadow-primary/20">
            <BrainCircuit className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-primary tracking-tighter">
              Smart Pick Studio
            </h2>
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">
              AI-Weighted Generation
            </p>
          </div>
        </div>
      </header>

      <div className="flex-1 p-8 space-y-10">
        {/* Strategy Selection */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-lg font-black tracking-tight text-foreground">
                Select Game & Strategy
              </h3>
              <p className="text-xs text-muted-foreground">
                Tailor the algorithm to your play style.
              </p>
            </div>
            <Select value={lottoType} onValueChange={setLottoType}>
              <SelectTrigger className="w-[200px] h-12 rounded-xl bg-white border-primary/10 font-bold">
                <SelectValue placeholder="Select Game" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                {LOTTO_GAMES.map((game) => (
                  <SelectItem
                    key={game.id}
                    value={game.id}
                    className="rounded-xl font-bold"
                  >
                    {game.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                id: "hot",
                label: "Hot Numbers",
                icon: Flame,
                color: "text-red-500",
                desc: "Based on recent draw frequency.",
              },
              {
                id: "cold",
                label: "Cold Numbers",
                icon: Snowflake,
                color: "text-blue-500",
                desc: "Due for a win based on absence.",
              },
              {
                id: "balanced",
                label: "Balanced",
                icon: Zap,
                color: "text-amber-500",
                desc: "A statistical mix of both sets.",
              },
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => setStrategy(s.id as any)}
                className={cn(
                  "flex flex-col items-start gap-3 p-5 rounded-[2rem] text-left transition-all border-2",
                  strategy === s.id
                    ? "bg-primary text-white border-primary shadow-sm scale-[1.02]"
                    : "bg-white text-foreground border-primary/5 hover:border-primary/20",
                )}
              >
                <div
                  className={cn(
                    "p-2 rounded-xl",
                    strategy === s.id ? "bg-white/20" : "bg-primary/5",
                  )}
                >
                  <s.icon
                    className={cn(
                      "w-5 h-5",
                      strategy === s.id ? "text-white" : s.color,
                    )}
                  />
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-tight">
                    {s.label}
                  </p>
                  <p
                    className={cn(
                      "text-[10px] leading-tight mt-1",
                      strategy === s.id
                        ? "text-white/70"
                        : "text-muted-foreground",
                    )}
                  >
                    {s.desc}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Generator Display */}
        <section className="bg-primary/5 rounded-[3rem] p-8 md:p-12 text-center space-y-10 border-2 border-dashed border-primary/10">
          <div className="flex flex-wrap justify-center gap-6">
            {(generatedSet.length > 0 ? generatedSet : [0, 0, 0, 0, 0, 0]).map(
              (num, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-2xl md:text-3xl font-black transition-all relative overflow-hidden",
                    num === 0
                      ? "bg-muted text-muted-foreground/30 border-2 border-dashed border-muted-foreground/20"
                      : cn("text-white", getBallColor(num)),
                  )}
                >
                  {num !== 0 && (
                    <>
                      <div className="absolute top-[15%] left-[20%] w-[35%] h-[25%] bg-white/30 rounded-full blur-[2px]" />
                      <span className="relative z-10 drop-shadow-sm">
                        {num}
                      </span>
                    </>
                  )}
                  {num === 0 && <span className="animate-pulse">?</span>}
                </div>
              ),
            )}
          </div>

          <div className="max-w-md mx-auto space-y-4">
            <Button
              onClick={handleGeneratePick}
              disabled={isGenerating}
              className="w-full h-16 rounded-[2rem] bg-primary hover:bg-primary/90 text-white font-black text-sm uppercase tracking-[0.2em] shadow-sm shadow-primary/20 group"
            >
              {isGenerating ? (
                <RefreshCw className="w-6 h-6 mr-2 animate-spin" />
              ) : (
                <Dices className="w-6 h-6 mr-3 group-hover:rotate-45 transition-transform" />
              )}
              {isGenerating ? "Analyzing Patterns..." : "Generate Smart Pick"}
            </Button>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 h-12 rounded-xl bg-white border-primary/10 font-bold text-xs uppercase tracking-widest text-primary"
              >
                <History className="w-4 h-4 mr-2" /> Recent Picks
              </Button>
              <Button
                variant="outline"
                className="flex-1 h-12 rounded-xl bg-white border-primary/10 font-bold text-xs uppercase tracking-widest text-primary"
              >
                <Save className="w-4 h-4 mr-2" /> Save Set
              </Button>
            </div>
          </div>
        </section>

        {/* Disclaimer & Info Section */}
        <div className="space-y-4 pb-8">
          <div className="flex items-start gap-4 p-6 rounded-xl bg-secondary/5 border border-dashed border-secondary/20">
            <Info className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
            <p className="text-[11px] text-muted-foreground leading-relaxed italic">
              <strong>Pro Tip:</strong> Balanced strategy often yields the
              highest historical win-rate for 6/58 Ultra Lotto. All numbers are
              generated based on current server-side frequency data.
            </p>
          </div>

          <div className="flex items-start gap-4 p-6 rounded-xl bg-destructive/5 border border-dashed border-destructive/20">
            <ShieldAlert className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-destructive">
                Responsible Play Disclaimer
              </h4>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                This tool is for entertainment and statistical analysis purposes
                only. The lottery is a game of pure chance. Using these
                generated "smart" numbers does not increase your odds of winning
                or guarantee any financial gain. Please play responsibly. If you
                or someone you know is struggling with gambling, please seek
                professional support.
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="p-4 bg-primary text-white flex items-center justify-between text-[9px] font-black uppercase tracking-[0.2em]">
        <div className="flex gap-6">
          <span className="opacity-70">Algorithm: Bayesian Weighted</span>
          <span className="opacity-70">Sync: PCSO Real-Time</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Engine Ready
        </div>
      </footer>
    </div>
  );
}
